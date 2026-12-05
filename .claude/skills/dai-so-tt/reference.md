# Schema dữ liệu một chương (AT ĐSTT)

Mỗi chương có 2 file, nạp theo thứ tự trong `index.html`:

## `data/cN-content.js`

```js
(function () {
  const R = String.raw;                       // giữ nguyên dấu \ của LaTeX
  window.DSTT = window.DSTT || { chapters: {} };
  window.DSTT.chapters[N] = {
    id: N, code: "CN", title: "Tên chương", subtitle: "Ý 1 · Ý 2 · Ý 3",
    color: "#a78bfa",                         // màu chương (C1 #a78bfa, C2 #34d399, C3 #fbbf24, C4 #f472b6, C5 #60a5fa)
    sourcePdf: "Chương N.pdf",                // PDF lý thuyết gốc (ở thư mục gốc)
    lecturePdf: "bai-giang/chuongN.pdf",
    goals: [R`...`],                          // HTML + LaTeX
    mindmap: { center: "Chương N", branches: [ { name, t: "t1", color, items: ["...", ...] } ] },
    lab: [ { icon: "🧮", title: "...", desc: R`...`, widget: "tenWidget", opts: { ... } } ],
    theory: [ { id: "t1", icon: "🧱", title: "...", blocks: [ { type, title, html } ] } ],
      // type ∈ def | thm | formula | ex | tip | warn | note
      // title bắt đầu bằng đúng chữ của loại (vd "Mẹo nhớ: ...", "Ví dụ") thì web tự bỏ nhãn trùng
    methods: [ { id: "d1", tag: "Ma trận", title: R`...`, when: R`...`, steps: [R`...`],
                 example: { q: R`...`, a: R`...` }, related: ["e3", "x1"] } ],
    videos: [ { id: "v1", title: "...", icon: "🎬", scenes: [
                { title: "Tên cảnh", steps: [ { html: R`<h3>..</h3><div class="big">$...$</div>`, say: "Lời đọc tiếng Việt." } ] } ] } ],
      // class dùng được trong html: h3, .big, .callout, .chips > .chip.c1..c5, table.mini (td.yes/.no),
      // ul.reveal, .ladder > span, .cycle > span, table.horner (td.hl), <div data-widget="ten" data-a=".."></div>
    flashcards: [ { f: R`mặt trước`, b: R`mặt sau` } ],
    match: [ [R`vế trái`, R`vế phải`] ]     // vế phải phải khác nhau đôi một
  };
})();
```

## `data/cN-exercises.js`

```js
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[N];
  C.mcq   = [ { id: "m1", t: "d1", q: R`...`, o: [R`A`, R`B`, R`C`, R`D`], a: 1, e: R`giải thích` } ];   // a = chỉ số phương án đúng (0-3)
  C.tf    = [ { id: "tf1", t: "d2", stem: R`...`, items: [ { s: R`...`, a: true, e: R`...` } ×4 ] } ];
  C.short = [ { id: "s1", t: "d3", q: R`...`, ans: -1323, tol: 0.006, e: R`...` } ];                  // tol tùy chọn
  C.essay = [ { id: "e1", src: "Bài 1 — Giáo trình", t: "d1", q: R`...`, hints: [R`...`], sol: R`<p>...</p>` } ];
    // id: e1..ek (bài tập giáo trình, đúng số thứ tự), lt1.. (bài tập trong phần lý thuyết), x1.. (bổ sung)
})();
```

`id` phải **duy nhất trong chương** (tiến độ lưu theo `"N:id"`). `t` của mọi câu phải là id có trong `methods`.

## Widget (assets/js/widgets.js)

```js
W.tenWidget = function (host, opt = {}) {
  const wrap = h(`<div> ...input... <button class="btn primary sm">Tính</button><div class="out"></div></div>`);
  function run() { /* tính bằng D.Fr / D.P / D.Cx ... */ out.innerHTML = `...$LaTeX$...`; D.math(out); }
  wrap.querySelector("button").onclick = run; run(); host.appendChild(wrap);
};
```

Lớp CSS có sẵn: `.field`, `.readout`, `.steps-table`, `input.w60/.w100/.wfull`, `.btn.primary.sm`. Ảnh SVG dùng `style="stroke:var(--cyan)"` (biến CSS không dùng được trong thuộc tính trình bày) và màu cố định khi `opt.dark`.

## Kiểm tra dữ liệu

```bash
node ".claude/skills/dai-so-tt/scripts/check-data.js" N
```

In ra số lượng từng phần và báo lỗi: id trùng, `t` sai, `related` sai, `a` ngoài phạm vi, vế phải ghép cặp trùng, nhánh mindmap trỏ sai, widget không tồn tại.
