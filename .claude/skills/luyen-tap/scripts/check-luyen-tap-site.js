/* Kiểm tra giao diện "Video giải bài" của một chương trên máy tính (1366×900) và ĐIỆN THOẠI (360×780).
   Chạy (puppeteer-core cài trong thư mục tạm):
     MSYS_NO_PATHCONV=1 NODE_PATH=<tạm>/node_modules node check-luyen-tap-site.js "<dự án dạng D:/...>" "<thư mục ảnh>" N [id1,id2,...]
   Với mỗi video: mở #/c/N/giai/<id>, bấm ⏭ qua TỪNG bước, đo slide có công thức/bảng bị tràn khỏi khung không.
   Kiểm thêm trang Luyện tập → Tự luận (mở mọi lời giải) và Dạng bài (mở mọi ví dụ) để xem hộp "Các cách giải".
   Yêu cầu: KHÔNG CÓ LỖI JS; mọi trang "tràn ngang: 0", "katex-errors: 0", "$ chưa render: 0"; mọi video "slide tràn: 0". */
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CHROMES = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"];
(async () => {
  const root = process.argv[2].split(String.fromCharCode(92)).join("/"), out = process.argv[3] || path.join(process.cwd(), "shots-lt");
  const N = +process.argv[4];
  fs.mkdirSync(out, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: CHROMES.find((p) => fs.existsSync(p)), headless: "new", args: ["--allow-file-access-from-files"] });
  const errs = [], bad = [];
  for (const [name, vp] of [["pc", { width: 1366, height: 900 }], ["m", { width: 360, height: 780, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]].filter(([n]) => !process.env.ONLY || process.env.ONLY === n)) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    page.on("console", (m) => { if (m.type() === "error") errs.push(`${name} console: ${m.text()}`); });
    page.on("pageerror", (e) => errs.push(`${name} PAGEERROR: ${e.message}`));
    page.on("dialog", (d) => d.accept());
    await page.goto("file:///" + root + "/index.html", { waitUntil: "load" });
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await page.reload({ waitUntil: "load" });
    const ids = process.argv[5] ? process.argv[5].split(",") : await page.evaluate((n) => Object.keys(DSTT.chapters[n].giaiIdx || {}), N);
    const probe = () => page.evaluate(() => {
      const W = document.documentElement.clientWidth;
      const wide = [...document.querySelectorAll("#app *")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > W + 1 && !e.closest(".glow,.katex,.katex-display,.q-text,.detail-body,.sol,.cg-box,.side,.frags,table,.example"); }).slice(0, 5).map((e) => e.className || e.tagName);
      const unr = [...document.querySelectorAll("#app .q-text,#app .sol,#app .cg-box,#app .example")].filter((e) => /\$[^$\s][^$]*\$/.test(e.textContent)).length;
      return { hscroll: document.documentElement.scrollWidth - W, wide, kerr: document.querySelectorAll(".katex-error").length, unr };
    });
    const log = (r, p) => console.log(`${name} ${r}`.padEnd(34), `tràn ngang: ${p.hscroll}${p.wide.length ? " " + JSON.stringify(p.wide) : ""} · katex-errors: ${p.kerr} · $ chưa render: ${p.unr}`);
    const shot = (r) => page.screenshot({ path: path.join(out, name + r.replace(/[#\/%]/g, "_") + ".png") });
    const go = async (h, ms) => { await page.evaluate((x) => (location.hash = x), h); await sleep(ms || 900); };
    // trang danh sách, tự luận (mở mọi lời giải), dạng bài (mở mọi ví dụ)
    await go(`#/c/${N}/giai`); log(`#/c/${N}/giai`, await probe()); await shot(`#/c/${N}/giai`);
    await go(`#/c/${N}/practice/essay`, 1200);
    await page.evaluate(() => document.querySelectorAll(".showsol").forEach((b) => b.click())); await sleep(1500);
    log(`#/c/${N}/practice/essay (mở lời giải)`, await probe()); await shot(`#/c/${N}/practice_essay`);
    await go(`#/c/${N}/methods`, 1000);
    await page.evaluate(() => document.querySelectorAll(".reveal-btn").forEach((b) => b.click())); await sleep(1200);
    log(`#/c/${N}/methods (mở ví dụ)`, await probe()); await shot(`#/c/${N}/methods`);
    // từng video: đi qua mọi bước
    for (const id of ids) {
      await go(`#/c/${N}/giai/${id}`, 1300);
      const total = await page.evaluate(() => { const t = document.querySelector(".vtime"); return t ? t.textContent : ""; });
      const nSteps = await page.evaluate((n, i) => { const v = DSTT.giaiVideos && DSTT.giaiVideos[n + "/" + i]; return v ? DSTT.flatVideo(v).steps.length : 0; }, N, id);
      if (!nSteps) { bad.push(`${name} ${id}: video không tải được`); console.log(`${name} ${id}`.padEnd(34), "KHÔNG TẢI ĐƯỢC"); continue; }
      let over = [], worst = 0;
      for (let k = 0; k < nSteps; k++) {
        await page.evaluate(() => document.querySelector('[data-a="next"]').click()); await sleep(110);
        const o = await page.evaluate(() => {
          const st = document.querySelector(".stage"), fr = document.querySelector(".frags"); if (!st || !fr) return 0;
          const b = st.getBoundingClientRect(); let w = 0;
          fr.querySelectorAll(".katex-display,.katex,table,img,pre").forEach((e) => { const r = e.getBoundingClientRect(); if (r.width) w = Math.max(w, r.right - b.right, b.left - r.left); });
          return Math.max(w, fr.scrollWidth - fr.clientWidth);
        });
        if (o > 2) { over.push(k + 1); worst = Math.max(worst, o); }
        if (k === Math.min(8, nSteps - 1)) await shot(`#/c/${N}/giai/${id}`);
      }
      const p = await probe();
      console.log(`${name} giai/${id}`.padEnd(34), `${nSteps} bước ${total} · slide tràn: ${over.length}${over.length ? ` (bước ${over.slice(0, 8).join(",")}; ${Math.round(worst)}px)` : ""} · katex-errors: ${p.kerr} · tràn ngang: ${p.hscroll}`);
      if (over.length || p.kerr || p.hscroll > 0) bad.push(`${name} ${id}: slide tràn ${over.length} [${over.slice(0, 12).join(",")}] katex ${p.kerr} hscroll ${p.hscroll}`);
    }
    await page.close();
  }
  if (bad.length) console.log("CẦN SỬA:\n- " + bad.join("\n- "));
  console.log(errs.length ? "LỖI:\n" + errs.join("\n") : "KHÔNG CÓ LỖI JS");
  await browser.close();
})();
