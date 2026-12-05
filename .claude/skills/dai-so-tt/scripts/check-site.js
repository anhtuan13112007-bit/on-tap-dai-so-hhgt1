/* Kiểm tra web AT ĐSTT bằng Chrome không giao diện.
   Cách chạy (puppeteer-core cài ở thư mục tạm, KHÔNG cài vào dự án):
     cd <thư-mục-tạm> && npm i puppeteer-core@23
     MSYS_NO_PATHCONV=1 NODE_PATH=<thư-mục-tạm>/node_modules node check-site.js "<đường-dẫn-dự-án>" <số-chương> "<thư-mục-lưu-ảnh>"
   In ra: lỗi JS, số lỗi KaTeX, công thức chưa render, kết quả tương tác cơ bản. Ảnh chụp lưu vào thư mục ảnh. */
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CHROMES = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe"
];
(async () => {
  const root = process.argv[2].replace(/\\/g, "/");
  const ch = process.argv[3] || "0";
  const out = process.argv[4] || path.join(process.cwd(), "shots");
  fs.mkdirSync(out, { recursive: true });
  const exe = CHROMES.find((p) => fs.existsSync(p));
  const browser = await puppeteer.launch({ executablePath: exe, headless: "new", args: ["--allow-file-access-from-files"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 900 });
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text()); });
  page.on("pageerror", (e) => errs.push("PAGEERROR: " + e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto("file:///" + root + "/index.html", { waitUntil: "load" });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "load" });

  const routes = ["#/", `#/c/${ch}`, `#/c/${ch}/video`, `#/c/${ch}/theory`, `#/c/${ch}/methods`, `#/c/${ch}/lab`, `#/c/${ch}/flash`,
    `#/c/${ch}/practice/mcq`, `#/c/${ch}/practice/tf`, `#/c/${ch}/practice/short`, `#/c/${ch}/practice/essay`, `#/c/${ch}/games`, `#/c/${ch}/exam`, `#/c/${ch}/pdf`, "#/badges"];
  for (const r of routes) {
    await page.evaluate((h) => { location.hash = h; }, r);
    await sleep(1200);
    // mở hết lý thuyết / lời giải để KaTeX render toàn bộ
    await page.evaluate(() => { document.querySelectorAll("details").forEach((d) => (d.open = true)); document.querySelectorAll(".showsol").forEach((b) => b.click()); document.querySelectorAll(".reveal-btn").forEach((b) => b.click()); });
    await sleep(400);
    const info = await page.evaluate(() => {
      const t = document.querySelector("#app").innerText;
      const m = t.match(/\$[^$\n]{1,60}\$/g);
      return { katexErr: document.querySelectorAll(".katex-error").length, errTitles: [...document.querySelectorAll(".katex-error")].slice(0, 3).map((e) => e.title || e.textContent), unrendered: m ? m.slice(0, 5) : [] };
    });
    console.log(r.padEnd(26), "katex-errors:", info.katexErr, info.errTitles.length ? JSON.stringify(info.errTitles) : "", "unrendered:", JSON.stringify(info.unrendered));
    await page.screenshot({ path: path.join(out, (r.replace(/[#\/]/g, "_") || "home") + ".png") });
  }

  // tương tác: phát video tới hết, trả lời 1 câu mỗi loại, nộp đề nhanh, chơi game
  await page.evaluate((c) => (location.hash = `#/c/${c}/video`), ch); await sleep(800);
  await page.click('[data-a="play"]'); await sleep(300);
  const nsteps = await page.evaluate((c) => DSTT.flatVideo(DSTT.chapters[c].videos[0]).steps.length, ch);
  for (let i = 0; i < nsteps + 1; i++) { await page.click('[data-a="next"]'); await sleep(60); }
  await sleep(500);
  console.log("video 1 đánh dấu đã xem:", await page.evaluate((c) => Object.keys(DSTT.S.videos).some((k) => k.startsWith(c + ":")), ch));

  await page.evaluate((c) => (location.hash = `#/c/${c}/practice/mcq`), ch); await sleep(600);
  await page.evaluate(() => document.querySelector(".q-card .opt")?.click()); await sleep(200);
  await page.evaluate((c) => (location.hash = `#/c/${c}/practice/tf`), ch); await sleep(600);
  await page.evaluate(() => { const c = document.querySelector(".q-card"); c?.querySelectorAll(".tf-row").forEach((r) => r.querySelector("button").click()); c?.querySelector(".chk")?.click(); }); await sleep(200);
  await page.evaluate((c) => (location.hash = `#/c/${c}/practice/short`), ch); await sleep(600);
  await page.evaluate(() => { const i = document.querySelector(".q-card input"); if (i) { i.value = "1"; document.querySelector(".q-card .chk").click(); } }); await sleep(200);
  await page.evaluate((c) => (location.hash = `#/c/${c}/exam`), ch); await sleep(500);
  await page.click('[data-e="quick"]'); await sleep(700);
  await page.click("#ex-sub"); await sleep(700);
  console.log("điểm đề nhanh (đáp ngẫu nhiên):", await page.evaluate(() => document.querySelector(".exam-bar .clock")?.textContent));
  await page.evaluate((c) => (location.hash = `#/c/${c}/games`), ch); await sleep(500);
  await page.click(".game-stage .btn"); await sleep(300);
  for (let i = 0; i < 30; i++) { await page.evaluate(() => { const b = document.querySelectorAll(".game-opts button"); b[Math.floor(Math.random() * b.length)]?.click(); }); await sleep(250); }
  await page.click('.tab[data-g="match"]'); await sleep(300); await page.click(".game-stage .btn"); await sleep(500);
  await page.screenshot({ path: path.join(out, "match.png") });
  // giao diện điện thoại
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluate((c) => (location.hash = `#/c/${c}/video`), ch); await sleep(800);
  await page.screenshot({ path: path.join(out, "mobile_video.png") });

  console.log("XP sau kiểm tra:", await page.evaluate(() => DSTT.S.xp));
  console.log(errs.length ? "LỖI:\n" + errs.join("\n") : "KHÔNG CÓ LỖI JS");
  await page.evaluate(() => localStorage.clear());
  await browser.close();
})();
