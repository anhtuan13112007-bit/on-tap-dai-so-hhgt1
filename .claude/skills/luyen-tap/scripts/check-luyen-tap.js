/* Kiểm tra video giải bài + hộp "Các cách giải" của một chương (skill luyen-tap).
   Chạy:  node .claude/skills/luyen-tap/scripts/check-luyen-tap.js N [id1,id2,...] [--index]
     N        = số chương (0..5)
     ids      = chỉ kiểm các video này (bỏ trống = mọi bài tự luận + mọi ví dụ dạng bài)
     --index  = ghi lại data/luyen-tap/cN-index.js (mục lục: tiêu đề, số bước, số phút) từ các video đang có
   Báo lỗi: thiếu hộp cách giải / video, cấu trúc video, say chứa LaTeX, KaTeX lỗi, "${", "<" trong công thức,
   thời lượng ngoài 10–25 phút (cảnh báo), thiếu phần "Đề bài" / "Chọn cách nào?" / "Tổng kết". */
const path = require("path");
const fs = require("fs");
const root = path.resolve(__dirname, "../../../..");
const args = process.argv.slice(2);
const N = +args[0];
const only = (args.find((a, i) => i > 0 && !a.startsWith("--")) || "").split(",").filter(Boolean);
const writeIndex = args.includes("--index");
if (!(N >= 0 && N <= 5)) { console.log("Cách dùng: node check-luyen-tap.js N [ids] [--index]"); process.exit(2); }
const katex = require(path.join(root, "vendor/katex/katex.min.js"));
console.warn = () => {};
global.window = {};
const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
[...idx.matchAll(/src="(data\/c\d-content\.js)(\?[^"]*)?"/g)].forEach((m) => require(path.join(root, m[1])));
["exercises", "solutions-essay"].forEach((k) => require(path.join(root, `data/c${N}-${k}.js`)));
const D = window.DSTT, C = D.chapters[N];
const cachFile = path.join(root, `data/luyen-tap/c${N}-cach.js`);
const err = [], warn = []; let nTex = 0;
if (fs.existsSync(cachFile)) require(cachFile); else err.push(`thiếu ${path.relative(root, cachFile)}`);
const vdir = path.join(root, `data/luyen-tap/c${N}`);
const items = [...C.methods.map((m, i) => ({ id: m.id, name: `Dạng ${i + 1} — ví dụ`, q: m.example.q })), ...C.essay.map((e) => ({ id: e.id, name: e.src, q: e.q }))];
const KINDS = ["intro", "hook", "recall", "concept", "proof", "summary", "practice", "recap"];
const stepSec = (st) => Math.max(2.5, (st.say || "").length / 15) + 0.8 + (st.wait || 0);
function tex(str, where) {
  if (typeof str !== "string") return;
  const s = str.replace(/<[^>]+>/g, " ");
  if (/\$,\{\}\^/.test(str)) err.push(`${where}: "$,{}^t" — mất dấu \\ (phải là $\\,{}^t)`);
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m;
  while ((m = re.exec(s))) {
    nTex++;
    const t = (m[1] || m[2]).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    if (/<[a-zA-Z]/.test(m[1] || m[2])) err.push(`${where}: dấu < trong công thức, dùng \\lt`);
    try { katex.renderToString(t, { displayMode: !!m[1], throwOnError: true, strict: false }); }
    catch (e) { err.push(`${where}: ${e.message.slice(0, 110)}`); }
  }
  const left = s.replace(re, "");
  if (/\\(frac|begin|end|mathbb|operatorname|cdot|times|alpha|beta|lambda|vec|sqrt)\b/.test(left)) err.push(`${where}: lệnh LaTeX nằm ngoài $…$`);
}
const index = {};
items.forEach((it) => {
  const W = `${it.id} (${it.name})`;
  if (!C.cach || !C.cach[it.id]) err.push(`${W}: thiếu hộp "Các cách giải" trong c${N}-cach.js`);
  else { tex(C.cach[it.id], `${W}.cach`); if (!/cg-best/.test(C.cach[it.id])) warn.push(`${W}: hộp cách giải thiếu "Nên chọn khi thi"`); }
  if (only.length && !only.includes(it.id)) return;
  const f = path.join(vdir, it.id + ".js");
  if (!fs.existsSync(f)) { (only.length ? err : warn).push(`${W}: chưa có video data/luyen-tap/c${N}/${it.id}.js`); return; }
  const src = fs.readFileSync(f, "utf8");
  if (src.includes("${")) err.push(`${W}: file video có "\${" (nội suy JS) — không dùng template/helper`);
  D.giaiVideos = D.giaiVideos || {};
  try { require(f); } catch (e) { err.push(`${W}: lỗi JS ${e.message.slice(0, 120)}`); return; }
  const V = D.giaiVideos[`${N}/${it.id}`];
  if (!V) { err.push(`${W}: file không gán window.DSTT.giaiVideos["${N}/${it.id}"]`); return; }
  if (V.id !== "g-" + it.id) err.push(`${W}: id video phải là "g-${it.id}"`);
  if (!V.title || !V.parts || !V.parts.length) { err.push(`${W}: thiếu title/parts`); return; }
  const secs = V.parts.map((p) => p.sec);
  ["Đề bài", "Chọn cách nào?", "Tổng kết"].forEach((s) => { if (!secs.includes(s)) err.push(`${W}: thiếu phần sec "${s}"`); });
  if (secs[0] !== "Đề bài") err.push(`${W}: phần đầu phải là "Đề bài"`);
  if (secs[secs.length - 1] !== "Tổng kết") err.push(`${W}: phần cuối phải là "Tổng kết"`);
  if (secs.filter((s) => /^Cách \d/.test(s) || /Cách \d/.test(s)).length < 1) warn.push(`${W}: không có phần nào tên "Cách k …"`);
  let sec = 0, steps = 0, waits = 0;
  V.parts.forEach((p, pi) => {
    if (!p.scenes || !p.scenes.length) err.push(`${W} parts[${pi}]: không có scene`);
    (p.scenes || []).forEach((sc, si) => {
      if (!KINDS.includes(sc.kind)) err.push(`${W} parts[${pi}].scenes[${si}]: kind "${sc.kind}" lạ`);
      (sc.steps || []).forEach((st, k) => {
        steps++; sec += stepSec(st); if (st.wait) waits++;
        const w = `${W} / ${p.sec} / ${sc.title} / bước ${k + 1}`;
        if (!st.say) err.push(`${w}: thiếu say`);
        else if (/[$\\]/.test(st.say)) err.push(`${w}: say chứa $ hoặc \\`);
        if (!st.html) err.push(`${w}: thiếu html`); else tex(st.html, w);
        if (/data-widget/.test(st.html || "")) err.push(`${w}: không dùng data-widget`);
        if ((st.html || "").length > 1400) warn.push(`${w}: slide dài ${st.html.length} ký tự — dễ tràn trên điện thoại`);
      });
    });
  });
  const min = sec / 60;
  if (!waits) err.push(`${W}: không có bước wait nào (phải dừng cho học sinh tự làm)`);
  if (min < 10 || min > 25) warn.push(`${W}: ≈ ${min.toFixed(1)} phút (yêu cầu 10–25)`);
  if (min < 7) err.push(`${W}: quá ngắn ≈ ${min.toFixed(1)} phút`);
  index[it.id] = { title: V.title, steps, min: Math.round(min) };
  console.log(`${it.id.padEnd(4)} ${String(steps).padStart(3)} bước · ${String(waits).padStart(2)} lần dừng · ≈ ${min.toFixed(1).padStart(4)} phút — ${V.title}`);
});
if (writeIndex) {
  const all = {};
  items.forEach((it) => {
    const f = path.join(vdir, it.id + ".js"); if (!fs.existsSync(f)) return;
    D.giaiVideos = D.giaiVideos || {};
    try { if (!D.giaiVideos[`${N}/${it.id}`]) require(f); } catch (e) { return; }
    const V = D.giaiVideos[`${N}/${it.id}`]; if (!V) return;
    let s = 0, n = 0; V.parts.forEach((p) => p.scenes.forEach((sc) => sc.steps.forEach((st) => { s += stepSec(st); n++; })));
    all[it.id] = { title: V.title, steps: n, min: Math.round(s / 60) };
  });
  const out = `/* Mục lục video giải bài Chương ${N} — SINH TỰ ĐỘNG bởi .claude/skills/luyen-tap/scripts/check-luyen-tap.js ${N} --index. Không sửa tay. */\n(function () {\n  window.DSTT.chapters[${N}].giaiIdx = ${JSON.stringify(all, null, 0).replace(/\},"/g, '},\n    "')};\n})();\n`;
  fs.writeFileSync(path.join(root, `data/luyen-tap/c${N}-index.js`), out);
  console.log(`Đã ghi data/luyen-tap/c${N}-index.js (${Object.keys(all).length} video).`);
}
console.log(`Chương ${N}: ${items.length} mục (dạng + tự luận), đã biên dịch ${nTex} công thức.`);
if (warn.length) console.log("Cảnh báo:\n- " + warn.join("\n- "));
console.log(err.length ? "LỖI:\n- " + err.slice(0, 60).join("\n- ") : "KHÔNG CÓ LỖI ✔");
process.exit(err.length ? 1 : 0);
