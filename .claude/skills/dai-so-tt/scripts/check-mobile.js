/* Kiểm tra giao diện ĐIỆN THOẠI (360×780, màn hình mật độ cao) — phát hiện công thức bị cắt, trang tràn ngang.
   Cách chạy giống check-site.js:
     MSYS_NO_PATHCONV=1 NODE_PATH=<thư-mục-tạm>/node_modules node check-mobile.js "<đường-dẫn-dự-án>" <số-chương> "<thư-mục-lưu-ảnh>"
   Yêu cầu đạt: mọi trang "tràn ngang: 0", "khung cắt công thức: 0", "katex-errors: 0", và KHÔNG CÓ LỖI JS. */
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CHROMES = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"];
(async () => {
  const root = process.argv[2].split(String.fromCharCode(92)).join("/"), ch = process.argv[3] || "0", out = process.argv[4] || path.join(process.cwd(), "shots-mobile");
  fs.mkdirSync(out, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: CHROMES.find((p) => fs.existsSync(p)), headless: "new", args: ["--allow-file-access-from-files"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 360, height: 780, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await page.setUserAgent("Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0 Mobile Safari/537.36");
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text()); });
  page.on("pageerror", (e) => errs.push("PAGEERROR: " + e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto("file:///" + root + "/index.html", { waitUntil: "load" });
  await page.evaluate(() => localStorage.clear()); await page.reload({ waitUntil: "load" });
  const probe = () => page.evaluate(() => {
    const W = document.documentElement.clientWidth;
    const wide = [...document.querySelectorAll("#app *")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > W + 1 && !e.closest(".katex,.katex-display,.opt span,.q-text,.explain,.sol,.blk,.detail-body,.example,.side,.video-list,.frags,table,.readout,.tf-exp,.tf-row"); }).slice(0, 5).map((e) => e.className || e.tagName);
    // phần tử có overflow khác visible chứa công thức và đang bị cắt theo chiều dọc
    const clip = [...document.querySelectorAll(".katex")].map((k) => {
      let a = k.parentElement;
      while (a && a.id !== "app") { const cs = getComputedStyle(a); if (cs.overflowY !== "visible" && !a.classList.contains("frags")) break; a = a.parentElement; }
      if (!a || a.id === "app") return null;
      const r = k.getBoundingClientRect(), b = a.getBoundingClientRect();
      return r.height > 0 && (r.top < b.top - 1 || r.bottom > b.bottom + 1) && a.scrollHeight > a.clientHeight + 1 ? (a.className || a.tagName) : null;
    }).filter(Boolean);
    const vlistBad = [...document.querySelectorAll(".katex .vlist")].filter((v) => getComputedStyle(v).overflowX !== "visible" || getComputedStyle(v).display !== "table-cell").length;
    return { hscroll: document.documentElement.scrollWidth - W, wide, clip: clip.length, clipWhere: [...new Set(clip)].slice(0, 3), vlistBad, kerr: document.querySelectorAll(".katex-error").length };
  });
  const routes = [`#/c/${ch}/theory`, `#/c/${ch}/methods`, `#/c/${ch}/practice/mcq`, `#/c/${ch}/practice/tf`, `#/c/${ch}/practice/short`, `#/c/${ch}/practice/essay`, `#/c/${ch}/video`, `#/c/${ch}/flash`];
  for (const r of routes) {
    await page.evaluate((h) => { location.hash = h; }, r); await sleep(1000);
    await page.evaluate(() => {
      document.querySelectorAll("details").forEach((d) => (d.open = true));
      document.querySelectorAll(".reveal-btn").forEach((b) => b.click());
      document.querySelectorAll(".showsol").forEach((b) => b.click());
      document.querySelectorAll(".q-card").forEach((c) => { c.querySelector(".opt")?.click(); c.querySelectorAll(".tf-row").forEach((row) => row.querySelector("button")?.click()); c.querySelector(".chk:not([disabled])")?.click(); c.querySelector(".giveup")?.click(); });
    });
    await sleep(700);
    const p = await probe();
    console.log(r.padEnd(24), `tràn ngang: ${p.hscroll}${p.wide.length ? " " + JSON.stringify(p.wide) : ""} · khung cắt công thức: ${p.clip}${p.clipWhere.length ? " " + JSON.stringify(p.clipWhere) : ""} · .vlist hỏng: ${p.vlistBad} · katex-errors: ${p.kerr}`);
    await page.screenshot({ path: path.join(out, "m" + r.replace(/[#\/]/g, "_") + ".png") });
  }
  // đề thi + video ở một mục giữa
  await page.evaluate((c) => (location.hash = `#/c/${c}/exam`), ch); await sleep(500);
  await page.click('[data-e="full"]'); await sleep(900);
  let p = await probe(); console.log("exam (đang làm)".padEnd(24), `tràn ngang: ${p.hscroll} · khung cắt công thức: ${p.clip} · katex-errors: ${p.kerr}`);
  await page.screenshot({ path: path.join(out, "m_exam.png") });
  const vid = await page.evaluate((c) => { const v = DSTT.chapters[c].videos[0]; const s = (v.parts || []).map((x) => x.sec).find((x) => /^\d/.test(x)); return v.id + (s ? "/" + s : ""); }, ch);
  await page.evaluate((c, v) => (location.hash = `#/c/${c}/video/${v}`), ch, vid); await sleep(1200);
  for (let i = 0; i < 4; i++) { await page.click('[data-a="next"]'); await sleep(200); }
  await sleep(600);
  p = await probe(); console.log(("video " + vid).padEnd(24), `tràn ngang: ${p.hscroll} · katex-errors: ${p.kerr}`);
  await page.screenshot({ path: path.join(out, "m_video_step.png") });
  console.log(errs.length ? "LỖI:\n" + errs.join("\n") : "KHÔNG CÓ LỖI JS");
  await browser.close();
})();
