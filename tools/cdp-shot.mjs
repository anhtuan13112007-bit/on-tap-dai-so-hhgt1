// Chụp ảnh màn hình web bằng Chrome headless + CDP (kiểm tra giao diện, mobile 360 px, chế độ sáng/tối).
// Cần máy chủ tĩnh đang chạy ở cổng 8765:  python -m http.server 8765 --bind 127.0.0.1  (chạy trong thư mục dự án)
// Dùng: node tools/cdp-shot.mjs <thư-mục-ra> <file-jobs.json>
// job: {name, w, h, hash, theme:"dark"|"light", mobile:true, js:"mã chạy sau khi tải", full:true}
import { spawn } from "node:child_process";
import fs from "node:fs";

const out = process.argv[2];
const jobs = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9333;
const prof = out + "/profile";
const ch = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let ver;
for (let i = 0; i < 50; i++) { try { ver = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); break; } catch { await sleep(200); } }
const targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

for (const j of jobs) {
  await send("Emulation.setDeviceMetricsOverride", { width: j.w, height: j.h || 900, deviceScaleFactor: 1, mobile: !!j.mobile });
  await send("Page.navigate", { url: "http://127.0.0.1:8765/index.html" });
  await sleep(1800);
  await ev(`localStorage.setItem('x','1')`);
  if (j.theme) await ev(`(()=>{const k=Object.keys(localStorage).find(k=>/dstt/i.test(k)&&k!=='x');try{const s=JSON.parse(localStorage.getItem(k)||'{}');s.theme='${j.theme}';localStorage.setItem(k,JSON.stringify(s));}catch(e){} })()`);
  await send("Page.navigate", { url: "http://127.0.0.1:8765/index.html" + (j.hash || "#/") });
  await sleep(2500);
  if (j.theme) await ev(`(()=>{ if(document.documentElement.dataset.theme!=='${j.theme}') document.getElementById('btn-theme').click(); })()`);
  if (j.js) { await ev(j.js); await sleep(700); }
  const info = await ev(`JSON.stringify({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,sh:document.documentElement.scrollHeight,theme:document.documentElement.dataset.theme, over:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>document.documentElement.clientWidth+1&&r.width>0&&getComputedStyle(e).position!=='fixed'&&!e.closest('.side,.katex-display,pre,.stage,.controls,table,.timeline')}).slice(0,6).map(e=>e.tagName+'.'+e.className)})`);
  let clip;
  if (j.full) { const h = JSON.parse(info).sh; await send("Emulation.setDeviceMetricsOverride", { width: j.w, height: Math.min(h, 6000), deviceScaleFactor: 1, mobile: !!j.mobile }); await sleep(400); }
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(`${out}/${j.name}.png`, Buffer.from(shot.result.data, "base64"));
  console.log(j.name, info);
}
ws.close(); ch.kill();
process.exit(0);
