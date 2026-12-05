/* Biên dịch thử MỌI công thức ($...$, $$...$$) trong dữ liệu một chương bằng KaTeX (kể cả các slide video chưa hiển thị).
   Chạy: node .claude/skills/dai-so-tt/scripts/check-katex.js N */
const path = require("path");
const fs = require("fs");
const N = process.argv[2] || "0";
const root = path.resolve(__dirname, "../../../..");
const katex = require(path.join(root, "vendor/katex/katex.min.js"));
console.warn = () => {}; // bỏ cảnh báo “No character metrics” cho chữ tiếng Việt trong \text{}
const idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
global.window = {};
[...idx.matchAll(new RegExp(`src="(data/c${N}-[^"?]+\\.js)(\\?[^"]*)?"`, "g"))].forEach((m) => require(path.join(root, m[1])));
const C = window.DSTT.chapters[N];
const bad = []; let count = 0;
function scan(str, where) {
  if (typeof str !== "string") return;
  const s = str.replace(/<[^>]+>/g, " ");
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m;
  while ((m = re.exec(s))) {
    const tex = m[1] || m[2], display = !!m[1]; count++;
    try { katex.renderToString(tex.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"), { displayMode: display, throwOnError: true, strict: false }); }
    catch (e) { bad.push(`${where}: ${e.message.slice(0, 120)}`); }
  }
}
function walk(o, where) {
  if (typeof o === "string") return scan(o, where);
  if (Array.isArray(o)) return o.forEach((x, i) => walk(x, where + "[" + i + "]"));
  if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) if (!k.startsWith("_") && k !== "say") walk(v, where + "." + k);
}
walk(C, "C" + N);
console.log(`Đã biên dịch ${count} công thức.`);
console.log(bad.length ? "LỖI KaTeX:\n- " + bad.slice(0, 30).join("\n- ") : "KHÔNG CÓ LỖI KaTeX ✔");
process.exit(bad.length ? 1 : 0);
