/* Kiểm tra dữ liệu mục "Bài tập mẫu" (data/de-thi/deK.js, deK-video.js).
   Chạy: node .claude/skills/giai-de/scripts/check-exams.js [K]   (bỏ trống = mọi đề)
   Báo: số câu, tổng điểm = 10, đủ 6 chương 0..5, kb trỏ đúng mục giáo trình, thang điểm khớp điểm câu,
   mọi công thức biên dịch được bằng KaTeX, video: say không chứa LaTeX, đủ phần "Câu k", thời lượng ≥ 20 phút. */
const path = require("path");
const fs = require("fs");
const root = path.resolve(__dirname, "../../../..");
const only = process.argv[2];
const katex = require(path.join(root, "vendor/katex/katex.min.js"));
console.warn = () => {};
global.window = {};
const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
[...idx.matchAll(/src="(data\/c\d-content\.js)(\?[^"]*)?"/g)].forEach((m) => require(path.join(root, m[1])));
const dir = path.join(root, "data/de-thi");
const files = fs.readdirSync(dir).filter((f) => /^de\d+(-video)?\.js$/.test(f))
  .sort((a, b) => parseInt(a.slice(2)) - parseInt(b.slice(2)) || a.length - b.length);
files.forEach((f) => require(path.join(dir, f)));
const D = window.DSTT, exams = (D.exams || []).filter((e) => !only || String(e.id) === only);
const err = [], warn = []; let nTex = 0;
const KINDS = ["intro", "hook", "recall", "concept", "proof", "summary", "practice", "recap"];
const stepSec = (st) => Math.max(2.5, (st.say || "").length / 15) + 0.8 + (st.wait || 0);
function tex(str, where) {
  if (typeof str !== "string") return;
  const s = str.replace(/<[^>]+>/g, " ");
  if (/\$\{/.test(str)) err.push(`${where}: có chuỗi "\${" (nội suy JS)`);
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m;
  while ((m = re.exec(s))) {
    nTex++;
    const t = (m[1] || m[2]).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    if (/<[a-zA-Z]/.test(m[1] || m[2])) err.push(`${where}: dấu < trong công thức, dùng \\lt`);
    try { katex.renderToString(t, { displayMode: !!m[1], throwOnError: true, strict: false }); }
    catch (e) { err.push(`${where}: ${e.message.slice(0, 110)}`); }
  }
}
function walk(o, where) {
  if (typeof o === "string") return tex(o, where);
  if (Array.isArray(o)) return o.forEach((x, i) => walk(x, `${where}[${i}]`));
  if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) if (!k.startsWith("_") && k !== "say") walk(v, `${where}.${k}`);
}
const grid = [];
exams.forEach((E) => {
  const W = `Đề ${E.id}`;
  // E.goc = đề thi thật chép nguyên văn: giữ số câu / chương / thời gian của bản gốc, không xếp vào bảng Latin
  if (!E.q || (E.goc ? E.q.length < 1 : E.q.length !== 6)) err.push(`${W}: cần đúng 6 câu (có ${E.q && E.q.length})`);
  if (E.goc && !E.time) err.push(`${W}: đề gốc cần ghi time (phút)`);
  const pts = E.q.reduce((a, q) => a + q.pts, 0);
  if (Math.abs(pts - 10) > 1e-9) err.push(`${W}: tổng điểm ${pts} ≠ 10`);
  const chs = E.q.map((q) => q.ch); if (!E.goc) grid.push([E.id, chs]);
  if (E.goc) chs.forEach((c) => { if (!D.chapters[c]) err.push(`${W}: chương ${c} không tồn tại`); });
  else if ([...new Set(chs)].sort().join() !== "0,1,2,3,4,5") err.push(`${W}: các câu phải phủ đủ Chương 0..5 (đang có ${chs})`);
  E.q.forEach((q, i) => {
    const w = `${W} câu ${i + 1}`, C = D.chapters[q.ch];
    if (q.n !== i + 1) err.push(`${w}: n=${q.n}`);
    ["q", "idea", "sol", "topic"].forEach((k) => { if (!q[k]) err.push(`${w}: thiếu ${k}`); });
    (q.kb || []).forEach((k) => { if (!C || !C.sections[k]) err.push(`${w}: kb "${k}" không có trong Chương ${q.ch}`); });
    if (!q.kb || !q.kb.length) warn.push(`${w}: chưa có kb`);
    const rs = (q.rubric || []).reduce((a, r) => a + r[1], 0);
    if (Math.abs(rs - q.pts) > 1e-9) err.push(`${w}: thang điểm cộng ${rs} ≠ ${q.pts}`);
  });
  walk({ q: E.q }, W);
  const V = E.video;
  if (!V) { warn.push(`${W}: chưa có video`); return; }
  walk(V, `${W}.video`);
  let sec = 0, steps = 0;
  const secs = V.parts.map((p) => p.sec);
  E.q.forEach((q) => { if (!secs.includes("Câu " + q.n)) err.push(`${W}.video: thiếu phần "Câu ${q.n}"`); });
  V.parts.forEach((p, pi) => p.scenes.forEach((sc, si) => {
    if (!KINDS.includes(sc.kind)) err.push(`${W}.video parts[${pi}].scenes[${si}]: kind "${sc.kind}" lạ`);
    sc.steps.forEach((st, k) => {
      steps++; sec += stepSec(st);
      const w = `${W}.video ${p.sec} / ${sc.title} / bước ${k + 1}`;
      if (!st.say) err.push(`${w}: thiếu say`);
      else if (/[$\\]/.test(st.say)) err.push(`${w}: say chứa $ hoặc \\`);
      if (!st.html) err.push(`${w}: thiếu html`);
    });
  }));
  console.log(`${W}: video ${V.parts.length} phần · ${steps} bước · ≈ ${(sec / 60).toFixed(1)} phút`);
  if (sec < 20 * 60) err.push(`${W}.video: chỉ ≈ ${(sec / 60).toFixed(1)} phút (< 20)`);
});
if (grid.length > 1) {
  console.log("Bảng chương theo vị trí câu (dòng = đề, cột = câu 1..6):");
  grid.forEach(([id, r]) => console.log(`  Đề ${id}: ${r.join(" ")}`));
  for (let c = 0; c < 6; c++) { const col = grid.map((r) => r[1][c]); if (new Set(col).size < col.length) warn.push(`Câu ${c + 1}: có chương lặp lại cùng vị trí giữa các đề (${col.join(",")})`); }
}
console.log(`Đã kiểm ${exams.length} đề, biên dịch ${nTex} công thức.`);
if (warn.length) console.log("Cảnh báo:\n- " + warn.join("\n- "));
console.log(err.length ? "LỖI:\n- " + err.slice(0, 40).join("\n- ") : "KHÔNG CÓ LỖI ✔");
process.exit(err.length ? 1 : 0);
