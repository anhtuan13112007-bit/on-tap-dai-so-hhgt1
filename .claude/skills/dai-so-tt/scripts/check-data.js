/* Kiểm tra tính toàn vẹn dữ liệu một chương. Chạy từ thư mục dự án: node .claude/skills/dai-so-tt/scripts/check-data.js N
   Nạp đúng các file data/cN-*.js theo thứ tự trong index.html (content, exercises, solutions, solutions-essay, video-1..k). */
const path = require("path");
const fs = require("fs");
const N = process.argv[2] || "0";
const root = path.resolve(__dirname, "../../../..");
const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
global.window = {};
const files = [...idx.matchAll(new RegExp(`src="(data/c${N}-[^"?]+\\.js)(\\?[^"]*)?"`, "g"))].map((m) => m[1]);
const problems = [];
if (!files.length) { console.log("index.html chưa nạp file dữ liệu nào của chương " + N); process.exit(1); }
files.forEach((f) => require(path.join(root, f)));
const C = window.DSTT.chapters[N];
const need = ["id", "title", "goals", "mindmap", "lab", "theory", "methods", "videos", "flashcards", "match", "mcq", "tf", "short", "essay", "sections"];
need.forEach((k) => { if (C[k] === undefined) problems.push("thiếu trường: " + k); });
const len = (k) => (C[k] || []).length;
const CPS = 15, stepSec = (st) => Math.max(2.5, (st.say || "").length / CPS) + 0.8 + (st.wait || 0);
console.log(`Chương ${N}: ${C.title}   (file: ${files.join(", ")})`);
console.log(`lý thuyết ${len("theory")} · dạng ${len("methods")} · lab ${len("lab")} · flashcard ${len("flashcards")} · ghép ${len("match")}`);
console.log(`TN ${len("mcq")} · Đ/S ${len("tf")} · TLN ${len("short")} · tự luận ${len("essay")}`);

/* ----- video ----- */
const secs = C.sections || {};
(C.videos || []).forEach((v) => {
  const parts = v.parts || [{ sec: "", scenes: v.scenes }];
  let t = 0, n = 0;
  parts.forEach((p) => p.scenes.forEach((s) => s.steps.forEach((st) => {
    t += stepSec(st); n++;
    if (/[\\$]/.test(st.say)) problems.push(`lời đọc chứa ký hiệu LaTeX (${v.id}/${p.sec}/${s.title})`);
    if (!st.html || !st.say) problems.push(`bước thiếu html/say (${v.id}/${s.title})`);
  })));
  const missing = Object.keys(secs).filter((k) => secs[k].v === v.id && !parts.some((p) => p.sec === k));
  if (missing.length) problems.push(`video ${v.id} thiếu mục: ${missing.join(", ")}`);
  const kinds = new Set(parts.flatMap((p) => p.scenes.map((s) => s.kind)));
  if (v.parts) ["hook", "concept", "summary", "practice", "recap"].forEach((k) => { if (!kinds.has(k)) problems.push(`video ${v.id} không có cảnh loại "${k}"`); });
  console.log(`video ${v.id} “${v.title}”: ${parts.length} mục · ${n} bước · ≈ ${Math.round(t / 60)} phút`);
  if (v.parts && t < 20 * 60) problems.push(`video ${v.id} chỉ ≈ ${Math.round(t / 60)} phút (< 20 phút)`);
});
(C.quickVideos || []).forEach((v) => v.scenes.forEach((s) => s.steps.forEach((st) => { if (/[\\$]/.test(st.say)) problems.push(`lời đọc chứa ký hiệu LaTeX (${v.id}/${s.title})`); })));
Object.entries(secs).forEach(([k, s]) => { if (s.v && !(C.videos || []).some((v) => v.id === s.v)) problems.push(`sections[${k}].v trỏ tới video không có: ${s.v}`); });

/* ----- câu hỏi ----- */
const all = [...(C.mcq || []), ...(C.tf || []), ...(C.short || []), ...(C.essay || [])];
const ids = all.map((q) => q.id);
const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) problems.push("id trùng: " + dup.join(", "));
const ms = new Set((C.methods || []).map((m) => m.id));
const badT = all.filter((q) => !ms.has(q.t)).map((q) => q.id);
if (badT.length) problems.push("t không khớp methods: " + badT.join(", "));
const badRel = (C.methods || []).flatMap((m) => m.related || []).filter((r) => !(C.essay || []).some((e) => e.id === r));
if (badRel.length) problems.push("related không có trong essay: " + badRel.join(", "));
(C.mcq || []).forEach((q) => { if (!(q.a >= 0 && q.a < q.o.length)) problems.push("mcq a sai: " + q.id); if (q.o.length !== 4) problems.push("mcq không đủ 4 phương án: " + q.id); });
(C.tf || []).forEach((q) => { if (q.items.length !== 4) problems.push("tf không đủ 4 ý: " + q.id); });
const tfAll = (C.tf || []).flatMap((q) => q.items.map((i) => i.a)); if (tfAll.length && (tfAll.every(Boolean) || !tfAll.some(Boolean))) problems.push("đúng/sai toàn một loại");
(C.short || []).forEach((q) => { if (typeof q.ans !== "number" || isNaN(q.ans)) problems.push("short ans không phải số: " + q.id); });

/* ----- lời giải chi tiết + kiến thức sử dụng ----- */
const th = new Set((C.theory || []).map((t) => t.id));
Object.entries(secs).forEach(([k, s]) => { if (!th.has(s.t)) problems.push(`sections[${k}].t trỏ sai: ${s.t}`); });
(C.methods || []).forEach((m) => {
  if (!m.kb || !m.kb.length) problems.push("dạng bài thiếu kb (mục kiến thức): " + m.id);
  (m.kb || []).forEach((k) => { if (!secs[k]) problems.push(`kb "${k}" của ${m.id} không có trong sections`); });
  if (!m.example.d) problems.push("dạng bài thiếu lời giải ví dụ chi tiết (example.d): " + m.id);
});
all.forEach((q) => (q.kb || []).forEach((k) => { if (!secs[k]) problems.push(`kb "${k}" của ${q.id} không có trong sections`); }));
const noD = [...(C.mcq || []), ...(C.tf || []), ...(C.short || [])].filter((q) => !q.d).map((q) => q.id);
if (noD.length) problems.push("thiếu lời giải chi tiết d: " + noD.join(", "));
const noIdea = (C.essay || []).filter((q) => !q.idea).map((q) => q.id);
if (noIdea.length) problems.push("tự luận thiếu idea (hướng suy nghĩ): " + noIdea.join(", "));

const right = (C.match || []).map((m) => m[1]); const dm = right.filter((x, i) => right.indexOf(x) !== i); if (dm.length) problems.push("ghép cặp trùng vế phải: " + dm.join(", "));
((C.mindmap || {}).branches || []).forEach((b) => { if (b.t && !th.has(b.t)) problems.push("mindmap nhánh trỏ sai: " + b.name); });
const wsrc = fs.readFileSync(path.join(root, "assets/js/widgets.js"), "utf8");
(C.lab || []).forEach((l) => { if (!new RegExp("W\\." + l.widget + "\\s*=").test(wsrc)) problems.push("widget chưa có trong widgets.js: " + l.widget); });
const css = fs.readFileSync(path.join(root, "assets/css/style.css"), "utf8");
if (/(^|[\s,}])\.vlist\b/m.test(css.replace(/\.katex \.vlist[^{]*\{[^}]*\}/g, ""))) problems.push("style.css dùng class .vlist — trùng class nội bộ của KaTeX (làm mất chỉ số/phân số trên điện thoại)");
console.log(problems.length ? "VẤN ĐỀ:\n- " + problems.join("\n- ") : "DỮ LIỆU HỢP LỆ ✔");
process.exit(problems.length ? 1 : 0);
