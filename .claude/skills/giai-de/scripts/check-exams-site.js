/* Kiểm tra giao diện mục "Bài tập mẫu" trên máy tính (1366×900) và ĐIỆN THOẠI (360×780).
   Chạy (puppeteer-core cài trong thư mục tạm):
     MSYS_NO_PATHCONV=1 NODE_PATH=<tạm>/node_modules node check-exams-site.js "<dự án dạng D:/...>" "<thư mục ảnh>" [K1,K2,...]
   Yêu cầu: KHÔNG CÓ LỖI JS; mọi trang "tràn ngang: 0", "khung cắt công thức: 0", "katex-errors: 0". */
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CHROMES = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"];
(async () => {
  const root = process.argv[2].split(String.fromCharCode(92)).join("/"), out = process.argv[3] || path.join(process.cwd(), "shots-de");
  fs.mkdirSync(out, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: CHROMES.find((p) => fs.existsSync(p)), headless: "new", args: ["--allow-file-access-from-files"] });
  const errs = [];
  for (const [name, vp] of [["pc", { width: 1366, height: 900 }], ["m", { width: 360, height: 780, deviceScaleFactor: 3, isMobile: true, hasTouch: true }]]) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    page.on("console", (m) => { if (m.type() === "error") errs.push(`${name} console: ${m.text()}`); });
    page.on("pageerror", (e) => errs.push(`${name} PAGEERROR: ${e.message}`));
    page.on("dialog", (d) => d.accept());
    await page.goto("file:///" + root + "/index.html", { waitUntil: "load" });
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await page.reload({ waitUntil: "load" });
    const ids = process.argv[4] ? process.argv[4].split(",") : await page.evaluate(() => (DSTT.exams || []).map((e) => String(e.id)));
    const probe = () => page.evaluate(() => {
      const W = document.documentElement.clientWidth;
      const wide = [...document.querySelectorAll("#app *")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > W + 1 && !e.closest(".glow,.katex,.katex-display,.q-text,.detail-body,.de-pq,.side,.frags,table,.steps-table"); }).slice(0, 5).map((e) => e.className || e.tagName);
      const clip = [...document.querySelectorAll(".katex")].map((k) => {
        let a = k.parentElement;
        while (a && a.id !== "app") { const cs = getComputedStyle(a); if (cs.overflowY !== "visible" && !a.classList.contains("frags")) break; a = a.parentElement; }
        if (!a || a.id === "app") return null;
        const r = k.getBoundingClientRect(), b = a.getBoundingClientRect();
        return r.height > 0 && (r.top < b.top - 1 || r.bottom > b.bottom + 1) && a.scrollHeight > a.clientHeight + 1 ? (a.className || a.tagName) : null;
      }).filter(Boolean);
      const unr = [...document.querySelectorAll("#app .q-text,#app .detail-body,#app .de-pq")].filter((e) => /\$[^$\s][^$]*\$/.test(e.textContent)).length;
      return { hscroll: document.documentElement.scrollWidth - W, wide, clip: clip.length, clipWhere: [...new Set(clip)].slice(0, 3), kerr: document.querySelectorAll(".katex-error").length, unr };
    });
    const log = (r, p) => console.log(`${name} ${r}`.padEnd(30), `tràn ngang: ${p.hscroll}${p.wide.length ? " " + JSON.stringify(p.wide) : ""} · khung cắt công thức: ${p.clip}${p.clipWhere.length ? " " + JSON.stringify(p.clipWhere) : ""} · katex-errors: ${p.kerr} · $ chưa render: ${p.unr}`);
    const shot = (r) => page.screenshot({ path: path.join(out, name + r.replace(/[#\/%]/g, "_") + ".png") });
    for (const r of ["#/", "#/de"]) { await page.evaluate((h) => (location.hash = h), r); await sleep(900); log(r, await probe()); await shot(r); }
    for (const k of ids) {
      let r = `#/de/${k}`;
      await page.evaluate((h) => (location.hash = h), r); await sleep(900);
      await page.evaluate(() => { document.querySelectorAll("details").forEach((d) => (d.open = true)); }); await sleep(500);
      log(r, await probe()); await shot(r);
      r = `#/de/${k}/thi`;
      await page.evaluate((h) => (location.hash = h), r); await sleep(500);
      await page.evaluate(() => document.querySelector("#de-start").click()); await sleep(800);
      log(r + " (làm)", await probe()); await shot(r + "_lam");
      await page.evaluate(() => document.querySelector("#de-sub").click()); await sleep(900);
      await page.evaluate(() => document.querySelectorAll(".de-grade select").forEach((s, i) => { s.value = i % 3 ? "1" : "0.5"; s.dispatchEvent(new Event("change")); }));
      await page.evaluate(() => document.querySelector("#de-save").click()); await sleep(400);
      log(r + " (chấm)", await probe()); await shot(r + "_cham");
      const has = await page.evaluate((id) => !!DSTT.exams.find((e) => String(e.id) === id).video, k);
      if (has) {
        r = `#/de/${k}/video/${encodeURIComponent("Câu 2")}`;
        await page.evaluate((h) => (location.hash = h), r); await sleep(1200);
        for (let i = 0; i < 6; i++) { await page.click('[data-a="next"]'); await sleep(250); }
        await sleep(500);
        log(`#/de/${k}/video`, await probe()); await shot(`#/de/${k}/video`);
      } else console.log(`${name} #/de/${k}/video`.padEnd(30), "CHƯA CÓ VIDEO");
    }
    await page.close();
  }
  console.log(errs.length ? "LỖI:\n" + errs.join("\n") : "KHÔNG CÓ LỖI JS");
  await browser.close();
})();
