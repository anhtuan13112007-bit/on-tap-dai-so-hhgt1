/* =========================================================
   PHÒNG THÍ NGHIỆM — các công cụ tương tác (Chương 0, Chương 1)
   ========================================================= */
(function () {
  const D = window.DSTT, { h, $, Cx, P, Fr } = D;
  const W = (D.widgets = {});
  const NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

  /* ---------- nền mặt phẳng phức ---------- */
  function planeBase(svg, R, S, dark) {
    const col = dark ? { grid: "#1b2541", axis: "#5b6b92", txt: "#7f8db0" } : { grid: "var(--line)", axis: "var(--muted)", txt: "var(--muted)" };
    const g = svgEl("g", {});
    for (let i = -R; i <= R; i++) {
      g.appendChild(svgEl("line", { x1: i * S, y1: -R * S, x2: i * S, y2: R * S, style: `stroke:${col.grid};stroke-width:1` }));
      g.appendChild(svgEl("line", { x1: -R * S, y1: i * S, x2: R * S, y2: i * S, style: `stroke:${col.grid};stroke-width:1` }));
    }
    g.appendChild(svgEl("line", { x1: -R * S, y1: 0, x2: R * S, y2: 0, style: `stroke:${col.axis};stroke-width:1.6` }));
    g.appendChild(svgEl("line", { x1: 0, y1: -R * S, x2: 0, y2: R * S, style: `stroke:${col.axis};stroke-width:1.6` }));
    const t1 = svgEl("text", { x: R * S - 22, y: -8, style: `fill:${col.txt};font-size:13px;font-family:monospace` }); t1.textContent = "Re"; g.appendChild(t1);
    const t2 = svgEl("text", { x: 8, y: -R * S + 16, style: `fill:${col.txt};font-size:13px;font-family:monospace` }); t2.textContent = "Im"; g.appendChild(t2);
    for (let i = -R + 1; i < R; i++) if (i) {
      const a = svgEl("text", { x: i * S - 4, y: 15, style: `fill:${col.txt};font-size:10px;font-family:monospace` }); a.textContent = i; g.appendChild(a);
      const b = svgEl("text", { x: 5, y: -i * S + 4, style: `fill:${col.txt};font-size:10px;font-family:monospace` }); b.textContent = i + "i"; g.appendChild(b);
    }
    svg.appendChild(g);
  }
  function makeSvg(R, S) { const w = 2 * R * S; return svgEl("svg", { viewBox: `${-R * S} ${-R * S} ${w} ${w}`, width: w, height: w }); }

  /* ---------- 1. Mặt phẳng phức tương tác ---------- */
  W.plane = function (host, opt = {}) {
    const dark = !!opt.dark, R = opt.R || 4, S = opt.S || 50;
    let z = Cx(opt.a ?? 2, opt.b ?? 1.5), n = 1, snap = true;
    const wrap = h(`<div></div>`);
    const svg = makeSvg(R, S); planeBase(svg, R, S, dark);
    const layer = svgEl("g", {}); svg.appendChild(layer);
    wrap.appendChild(svg);
    let ctrl = null, out = null;
    if (!opt.mini) {
      ctrl = h(`<div class="field"><label>Lũy thừa $z^n$, n =</label><input type="number" class="w60" min="1" max="12" value="1">
        <label><input type="checkbox" checked> bám lưới 0.5</label><label><input type="checkbox" class="cj" checked> hiện $\\bar z$</label>
        <span class="muted">— kéo điểm z hoặc nhập:</span><input type="text" class="w100" placeholder="vd: -1+i"></div>`);
      out = h(`<div class="readout"></div>`);
      wrap.appendChild(ctrl); wrap.appendChild(out); D.math(ctrl);
    }
    const C = dark ? { z: "#22d3ee", c: "#f472b6", p: "#fbbf24", arc: "#34d399", txt: "#e5ecff" } : { z: "var(--cyan)", c: "var(--pink)", p: "var(--amber)", arc: "var(--green)", txt: "var(--text)" };
    function draw() {
      layer.innerHTML = "";
      const X = z.re * S, Y = -z.im * S, r = Cx.abs(z), t = Cx.arg(z);
      layer.appendChild(svgEl("circle", { cx: 0, cy: 0, r: S, style: `fill:none;stroke:${C.arc};stroke-dasharray:4 4;opacity:.5` }));
      layer.appendChild(svgEl("line", { x1: X, y1: 0, x2: X, y2: Y, style: `stroke:${C.z};stroke-dasharray:4 4;opacity:.7` }));
      layer.appendChild(svgEl("line", { x1: 0, y1: Y, x2: X, y2: Y, style: `stroke:${C.z};stroke-dasharray:4 4;opacity:.7` }));
      if (r > 1e-9) {
        const ar = Math.min(28, r * S * 0.5), large = Math.abs(t) > Math.PI ? 1 : 0, sweep = t > 0 ? 0 : 1;
        layer.appendChild(svgEl("path", { d: `M ${ar} 0 A ${ar} ${ar} 0 ${large} ${sweep} ${ar * Math.cos(t)} ${-ar * Math.sin(t)}`, style: `fill:none;stroke:${C.arc};stroke-width:2.5` }));
      }
      if (ctrl && ctrl.querySelector(".cj").checked) {
        layer.appendChild(svgEl("line", { x1: 0, y1: 0, x2: X, y2: -Y, style: `stroke:${C.c};stroke-width:2;opacity:.8` }));
        layer.appendChild(svgEl("circle", { cx: X, cy: -Y, r: 5, style: `fill:${C.c}` }));
        const tt = svgEl("text", { x: X + 8, y: -Y + 16, style: `fill:${C.c};font-size:13px;font-weight:700` }); tt.textContent = "z̄"; layer.appendChild(tt);
      }
      if (n > 1) {
        let w = Cx(1, 0), pts = [];
        for (let k = 1; k <= n; k++) { w = Cx.mul(w, z); pts.push(w); }
        let d = "M 0 0"; pts.forEach((p) => { d += ` L ${p.re * S} ${-p.im * S}`; });
        layer.appendChild(svgEl("path", { d, style: `fill:none;stroke:${C.p};stroke-width:1.5;opacity:.75` }));
        pts.forEach((p, k) => {
          if (Math.abs(p.re) > R || Math.abs(p.im) > R) return;
          layer.appendChild(svgEl("circle", { cx: p.re * S, cy: -p.im * S, r: 4, style: `fill:${C.p}` }));
          const tx = svgEl("text", { x: p.re * S + 6, y: -p.im * S - 6, style: `fill:${C.p};font-size:11px;font-family:monospace` }); tx.textContent = "z" + (k + 1 > 1 ? "^" + (k + 1) : ""); layer.appendChild(tx);
        });
      }
      layer.appendChild(svgEl("line", { x1: 0, y1: 0, x2: X, y2: Y, style: `stroke:${C.z};stroke-width:3` }));
      const dot = svgEl("circle", { cx: X, cy: Y, r: opt.mini ? 7 : 9, style: `fill:${C.z};cursor:grab;stroke:#fff;stroke-width:2` });
      layer.appendChild(dot);
      const lb = svgEl("text", { x: X + 10, y: Y - 10, style: `fill:${C.txt};font-size:${opt.mini ? 18 : 14}px;font-weight:800` }); lb.textContent = "z"; layer.appendChild(lb);
      if (out) {
        const a = z.re, b = z.im, rr = Math.hypot(a, b);
        const zt = `${D.niceTex(a)} ${b < 0 ? "-" : "+"} ${D.niceTex(Math.abs(b))}i`;
        let s = `$z=${zt}$ &nbsp;·&nbsp; $|z|=\\sqrt{${D.niceTex(a)}^2+${D.niceTex(Math.abs(b))}^2}=${D.niceTex(rr)}$`;
        if (rr > 1e-9) {
          const at = D.angleTex(t);
          s += `<br>$\\arg z=${at}$ $\\ (${(t * 180 / Math.PI).toFixed(2)}^\\circ)$ &nbsp;·&nbsp; dạng lượng giác: $z=${D.niceTex(rr)}\\left(\\cos ${at.includes("pi") ? "\\left(" + at + "\\right)" : at}+i\\sin ${at.includes("pi") ? "\\left(" + at + "\\right)" : at}\\right)$`;
          s += `<br>$\\bar z=${D.niceTex(a)} ${b < 0 ? "+" : "-"} ${D.niceTex(Math.abs(b))}i$ &nbsp;·&nbsp; $z\\bar z=${D.niceTex(rr * rr)}$`;
          if (n > 1) { let w = Cx(1, 0); for (let k = 0; k < n; k++) w = Cx.mul(w, z); s += `<br>De Moivre: $z^{${n}}=${D.niceTex(rr)}^{${n}}\\left(\\cos ${n}\\varphi+i\\sin ${n}\\varphi\\right)\\approx ${Cx.fmt(w, 4)}$`; }
          const q = t >= 0 ? (a >= 0 ? "I" : "II") : (a < 0 ? "III" : "IV");
          s += `<br><span class="muted">Góc phần tư: ${a === 0 || b === 0 ? "trên trục" : q}</span>`;
        }
        out.innerHTML = s; D.math(out);
      }
    }
    if (!opt.mini) {
      let drag = false;
      const toZ = (ev) => {
        const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        let a = p.x / S, b = -p.y / S;
        if (snap) { a = Math.round(a * 2) / 2; b = Math.round(b * 2) / 2; }
        a = Math.max(-R, Math.min(R, a)); b = Math.max(-R, Math.min(R, b));
        z = Cx(a, b); draw();
      };
      svg.addEventListener("pointerdown", (e) => { drag = true; svg.setPointerCapture(e.pointerId); toZ(e); });
      svg.addEventListener("pointermove", (e) => { if (drag) toZ(e); });
      svg.addEventListener("pointerup", () => { drag = false; });
      const [nI, snapI, cjI, zI] = ctrl.querySelectorAll("input");
      nI.oninput = () => { n = Math.max(1, Math.min(12, +nI.value || 1)); draw(); };
      snapI.onchange = () => { snap = snapI.checked; };
      cjI.onchange = draw;
      zI.onchange = () => {
        const m = zI.value.replace(/\s/g, "").replace(",", ".").match(/^([+-]?\d*\.?\d+)?([+-]\d*\.?\d*)?i?$/);
        try {
          let s = zI.value.replace(/\s/g, "").replace(/,/g, ".");
          let re = 0, im = 0;
          const parts = s.match(/[+-]?[^+-]+/g) || [];
          parts.forEach((p) => { if (p.endsWith("i")) { const c = p.slice(0, -1); im += c === "" || c === "+" ? 1 : c === "-" ? -1 : parseFloat(c); } else re += parseFloat(p); });
          if (isNaN(re) || isNaN(im)) throw 0; z = Cx(re, im); draw();
        } catch (e) { D.toast("Nhập dạng a+bi, ví dụ -1+2i"); }
        void m;
      };
    }
    draw(); host.appendChild(wrap);
  };

  /* ---------- 2. Căn bậc n ---------- */
  W.roots = function (host, opt = {}) {
    const dark = !!opt.dark;
    const wrap = h(`<div></div>`);
    let ctrl = null, out = null;
    if (!opt.mini) {
      ctrl = h(`<div class="field"><label>Giải $z^n=w$: n =</label><input type="number" class="w60" min="1" max="16" value="${opt.n || 6}">
        <label>w = a + bi: a =</label><input type="number" class="w60" step="any" value="${opt.a ?? -27}"><label>b =</label><input type="number" class="w60" step="any" value="${opt.b ?? 0}"></div>`);
      wrap.appendChild(ctrl); D.math(ctrl);
    }
    const box = h(`<div></div>`); wrap.appendChild(box);
    if (!opt.mini) { out = h(`<div class="readout"></div>`); wrap.appendChild(out); }
    function draw() {
      let n = opt.n || 3, a = opt.a ?? -1, b = opt.b ?? 0;
      if (ctrl) { const I = ctrl.querySelectorAll("input"); n = Math.max(1, Math.min(16, +I[0].value || 1)); a = +I[1].value || 0; b = +I[2].value || 0; }
      const w = Cx(a, b), r = Cx.abs(w), phi = Cx.arg(w), rho = Math.pow(r, 1 / n);
      const Rr = Math.max(1, Math.ceil(rho + 0.5)), S = Math.floor(190 / Rr);
      const svg = makeSvg(Rr, S); planeBase(svg, Rr, S, dark);
      const col = dark ? "#22d3ee" : "var(--cyan)", col2 = dark ? "#a78bfa" : "var(--violet)";
      svg.appendChild(svgEl("circle", { cx: 0, cy: 0, r: rho * S, style: `fill:none;stroke:${col2};stroke-dasharray:5 4` }));
      const pts = []; for (let k = 0; k < n; k++) pts.push(Cx.polar(rho, (phi + 2 * k * Math.PI) / n));
      if (r > 0 && n > 1) svg.appendChild(svgEl("polygon", { points: pts.map((p) => `${p.re * S},${-p.im * S}`).join(" "), style: `fill:${dark ? "rgba(34,211,238,.12)" : "color-mix(in srgb, var(--cyan) 14%, transparent)"};stroke:${col};stroke-width:2` }));
      pts.forEach((p, k) => {
        const c = svgEl("circle", { cx: p.re * S, cy: -p.im * S, r: 6, style: `fill:${col};stroke:#fff;stroke-width:1.5` });
        c.style.animation = `fragIn .5s ${k * 0.12}s both`; svg.appendChild(c);
        const t = svgEl("text", { x: p.re * S * 1.13 - 8, y: -p.im * S * 1.13 + 4, style: `fill:${dark ? "#e5ecff" : "var(--text)"};font-size:12px;font-family:monospace;font-weight:700` }); t.textContent = "w" + k; svg.appendChild(t);
      });
      box.innerHTML = ""; box.appendChild(svg);
      if (out) {
        if (r === 0) { out.innerHTML = "w = 0 ⇒ nghiệm duy nhất z = 0"; return; }
        let s = `$w=${D.niceTex(r)}\\left(\\cos ${D.angleTex(phi)}+i\\sin ${D.angleTex(phi)}\\right)$ ⇒ modul các nghiệm $\\sqrt[${n}]{${D.niceTex(r)}}=${D.niceTex(rho)}$, góc $\\dfrac{${D.angleTex(phi)}+2k\\pi}{${n}}$<br>`;
        pts.forEach((p, k) => { const ang = (phi + 2 * k * Math.PI) / n; s += `$w_{${k}}$: góc $${D.angleTex(ang)}$ $\\ \\approx ${Cx.fmt(p, 4)}$<br>`; });
        s += `<span class="muted">Tổng các nghiệm ≈ ${Cx.fmt(pts.reduce((x, y) => Cx.add(x, y), Cx(0, 0)), 6)} (= 0 khi n ≥ 2 — Viète!)</span>`;
        out.innerHTML = s; D.math(out);
      }
    }
    if (ctrl) ctrl.querySelectorAll("input").forEach((i) => (i.oninput = draw));
    draw(); host.appendChild(wrap);
  };

  /* ---------- 3. Chia đa thức + Horner ---------- */
  W.division = function (host) {
    const wrap = h(`<div>
      <div class="field"><label>P(X) =</label><input type="text" class="wfull" value="2X^4-3X^3+4X^2-5X+6"></div>
      <div class="field"><label>D(X) =</label><input type="text" class="wfull" value="X^2-3X+1"></div>
      <button class="btn primary sm">Chia từng bước</button><div class="out"></div></div>`);
    const [pi, di] = wrap.querySelectorAll("input"), out = wrap.querySelector(".out");
    function run() {
      try {
        const A = P.parse(pi.value), B = P.parse(di.value), steps = [];
        const { q, r } = P.divmod(A, B, steps);
        let s = `<table class="steps-table"><tr><th>Bước</th><th>Số bị chia hiện tại</th><th>Chia hạng tử cao nhất</th><th>Trừ đi</th><th>Còn lại</th></tr>`;
        steps.forEach((st, i) => { s += `<tr><td>${i + 1}</td><td>$${P.tex(st.r)}$</td><td>$${P.tex(st.t)}$</td><td>$${P.tex(st.sub)}$</td><td>$${P.tex(st.nr)}$</td></tr>`; });
        s += `</table><div class="readout">Thương $Q=${P.tex(q)}$ &nbsp;·&nbsp; Dư $R=${P.tex(r)}$<br>$${P.tex(A)}=\\left(${P.tex(B)}\\right)\\left(${P.tex(q)}\\right)${r.length ? (r[r.length - 1].n < 0n ? "" : "+") + P.tex(r) : ""}$</div>`;
        if (P.deg(B) === 1 && B[1].eq(1)) {
          const c = B[0].neg(); const co = []; for (let e = P.deg(A); e >= 0; e--) co.push(A[e] || new Fr(0n));
          const row = []; let acc = new Fr(0n); co.forEach((x, i) => { acc = i === 0 ? x : acc.mul(c).add(x); row.push(acc); });
          s += `<p><b>Sơ đồ Horner</b> với $c=${c.tex()}$:</p><table class="steps-table" style="width:auto"><tr><td></td>${co.map((x) => `<td>$${x.tex()}$</td>`).join("")}</tr><tr><td>$c=${c.tex()}$</td>${row.map((x, i) => `<td ${i === row.length - 1 ? 'style="color:var(--green);font-weight:800"' : ""}>$${x.tex()}$</td>`).join("")}</tr></table><p class="muted">Số cuối là dư $=P(${c.tex()})$; các số trước là hệ số của thương.</p>`;
        }
        out.innerHTML = s; D.math(out);
      } catch (e) { out.innerHTML = `<p style="color:var(--red)">⚠ ${D.esc(e.message)} — nhập dạng 2X^4-3X^3+1/2X-6</p>`; }
    }
    wrap.querySelector("button").onclick = run; run(); host.appendChild(wrap);
  };

  /* ---------- 4. Euclid mở rộng ---------- */
  W.euclid = function (host) {
    const wrap = h(`<div>
      <div class="field"><label>P₀ =</label><input type="text" class="wfull" value="X^4-2X^3-6X^2+12X+15"></div>
      <div class="field"><label>P₁ =</label><input type="text" class="wfull" value="X^3+X^2-4X-4"></div>
      <button class="btn primary sm">Chạy thuật toán</button><div class="out"></div></div>`);
    const [ai, bi] = wrap.querySelectorAll("input"), out = wrap.querySelector(".out");
    function run() {
      try {
        const P0 = P.parse(ai.value), P1 = P.parse(bi.value);
        if (!P0.length || !P1.length) throw new Error("Cần hai đa thức khác 0");
        const Ps = [P0, P1], Us = [[new Fr(1n)], []], Vs = [[], [new Fr(1n)]], Qs = [];
        let guard = 0;
        while (Ps[Ps.length - 1].length && guard++ < 40) {
          const k = Ps.length; const { q, r } = P.divmod(Ps[k - 2], Ps[k - 1]);
          Qs.push(q); Ps.push(r);
          Us.push(P.sub(Us[k - 2], P.mul(q, Us[k - 1]))); Vs.push(P.sub(Vs[k - 2], P.mul(q, Vs[k - 1])));
        }
        const m = Ps.length - 2; // chỉ số phần dư khác 0 cuối
        let s = `<table class="steps-table"><tr><th>k</th><th>$P_{k-2}$</th><th>$P_{k-1}$</th><th>$Q_{k-1}$</th><th>$P_k$</th><th>$U_k$</th><th>$V_k$</th></tr>`;
        for (let k = 2; k < Ps.length; k++) s += `<tr><td>${k}</td><td>$${P.tex(Ps[k - 2])}$</td><td>$${P.tex(Ps[k - 1])}$</td><td>$${P.tex(Qs[k - 2])}$</td><td>$${P.tex(Ps[k])}$</td><td>$${k < Ps.length - 1 ? P.tex(Us[k]) : "\\cdot"}$</td><td>$${k < Ps.length - 1 ? P.tex(Vs[k]) : "\\cdot"}$</td></tr>`;
        s += `</table>`;
        const g = Ps[m], lc = g[g.length - 1], inv = new Fr(1n).div(lc);
        const U = P.scale(Us[m], inv), V = P.scale(Vs[m], inv), G = P.monic(g);
        const check = P.sub(P.add(P.mul(U, P0), P.mul(V, P1)), G);
        s += `<div class="readout">Phần dư khác 0 cuối: $P_{${m}}=${P.tex(g)}$ ⇒ $\\gcd(P_0,P_1)=${P.tex(G)}$ (đơn hệ)<br>
          $U=${P.tex(U)}$<br>$V=${P.tex(V)}$<br>Kiểm tra $UP_0+VP_1-\\gcd=${P.tex(check)}$ ${check.length ? "❌" : "✅"}</div>`;
        out.innerHTML = s; D.math(out);
      } catch (e) { out.innerHTML = `<p style="color:var(--red)">⚠ ${D.esc(e.message)}</p>`; }
    }
    wrap.querySelector("button").onclick = run; run(); host.appendChild(wrap);
  };

  /* ---------- 5. Nghiệm hữu tỉ ---------- */
  W.rational = function (host) {
    const wrap = h(`<div><div class="field"><label>P(X) =</label><input type="text" class="wfull" value="3X^4+5X^3+X^2+5X-2"></div>
      <button class="btn primary sm">Tìm nghiệm hữu tỉ</button><div class="out"></div></div>`);
    const inp = wrap.querySelector("input"), out = wrap.querySelector(".out");
    const divisors = (n) => { n = n < 0n ? -n : n; const r = []; for (let i = 1n; i * i <= n; i++) if (n % i === 0n) { r.push(i); if (i * i !== n) r.push(n / i); } return r.sort((a, b) => (a < b ? -1 : 1)); };
    function run() {
      try {
        let A = P.parse(inp.value); if (!A.length) throw new Error("Đa thức 0");
        let L = 1n; A.forEach((c) => { const g = (function g(a, b) { return b ? g(b, a % b) : a; })(L, c.d); L = (L / g) * c.d; });
        A = A.map((c) => c.mul(L));
        let z = 0; while (z < A.length && A[z].isZero()) z++;
        const B = A.slice(z); const a0 = B[0].n, an = B[B.length - 1].n;
        const ps = divisors(a0), qs = divisors(an), cands = new Map();
        ps.forEach((p) => qs.forEach((q) => { [1n, -1n].forEach((sg) => { const f = new Fr(sg * p, q); cands.set(f.toString(), f); }); }));
        const list = [...cands.values()].sort((x, y) => x.num() - y.num());
        let s = `<p>${z ? `$X=0$ là nghiệm bội ${z}. ` : ""}Hệ số tự do $a_0=${a0}$, hệ số cao nhất $a_n=${an}$ ⇒ ${list.length} ứng viên $\\pm\\dfrac{p}{q}$:</p><div class="readout">`;
        const roots = [];
        list.forEach((c) => { const v = P.evalAt(B, c); const ok = v.isZero(); if (ok) roots.push(c); s += `<span style="display:inline-block;margin:2px 8px 2px 0;${ok ? "color:var(--green);font-weight:800" : "opacity:.7"}">$P(${c.tex()})=${v.tex()}$${ok ? " ✔" : ""}</span>`; });
        s += `</div>`;
        let rest = B; const fac = []; if (z) fac.push(`X${z > 1 ? "^{" + z + "}" : ""}`);
        roots.forEach((c) => { let mult = 0; for (;;) { const { q, r } = P.divmod(rest, [c.neg(), new Fr(1n)]); if (r.length) break; rest = q; mult++; } fac.push(`\\left(X${c.n < 0n ? "+" : "-"}${(c.n < 0n ? c.neg() : c).tex()}\\right)${mult > 1 ? "^{" + mult + "}" : ""}`); });
        s += `<div class="readout">Nghiệm hữu tỉ: ${roots.length || z ? [z ? "0" : null, ...roots.map((r) => r.tex())].filter(Boolean).map((t) => "$" + t + "$").join(", ") : "<b>không có</b>"}<br>`;
        if (roots.length || z) s += `Phân tích: $${L !== 1n ? "\\frac{1}{" + L + "}" : ""}${fac.join("")}\\left(${P.tex(rest)}\\right)$`;
        s += `</div>`;
        out.innerHTML = s; D.math(out);
      } catch (e) { out.innerHTML = `<p style="color:var(--red)">⚠ ${D.esc(e.message)}</p>`; }
    }
    wrap.querySelector("button").onclick = run; run(); host.appendChild(wrap);
  };

  /* ---------- 6. Cardano ---------- */
  W.cardano = function (host) {
    const wrap = h(`<div><div class="field"><label>$ax^3+bx^2+cx+d=0$:</label>
      a<input type="number" class="w60" value="1" step="any"> b<input type="number" class="w60" value="0" step="any"> c<input type="number" class="w60" value="-15" step="any"> d<input type="number" class="w60" value="-4" step="any">
      <button class="btn primary sm">Giải</button></div><div class="out"></div></div>`);
    D.math(wrap);
    const I = wrap.querySelectorAll("input"), out = wrap.querySelector(".out");
    function run() {
      const [a, b, c, d] = [...I].map((x) => +x.value || 0);
      if (!a) { out.innerHTML = `<p style="color:var(--red)">a phải khác 0</p>`; return; }
      const B = b / a, Cc = c / a, Dd = d / a, sh = -B / 3;
      const p = Cc - B * B / 3, q = 2 * B * B * B / 27 - B * Cc / 3 + Dd;
      const disc = q * q / 4 + p * p * p / 27;
      const sq = Cx.sqrt(Cx(disc, 0));
      const U3 = Cx.add(Cx(-q / 2, 0), sq), V3 = Cx.sub(Cx(-q / 2, 0), sq);
      let u0 = Cx.cbrt(Cx.abs(U3) > 1e-12 ? U3 : V3), v0;
      if (Cx.abs(u0) < 1e-12) { u0 = Cx(0, 0); v0 = Cx(0, 0); } else v0 = Cx.div(Cx(-p / 3, 0), u0);
      const j = Cx.polar(1, 2 * Math.PI / 3), j2 = Cx.mul(j, j);
      const Xs = [Cx.add(u0, v0), Cx.add(Cx.mul(j, u0), Cx.mul(j2, v0)), Cx.add(Cx.mul(j2, u0), Cx.mul(j, v0))];
      const xs = Xs.map((x) => Cx.add(x, Cx(sh, 0)));
      const f = (x) => +x.toFixed(4);
      out.innerHTML = `<div class="readout">① Tịnh tiến $x=X${sh >= 0 ? "+" : "-"}${f(Math.abs(sh))}$ ⇒ $X^3+pX+q=0$ với $p=${f(p)},\\ q=${f(q)}$<br>
        ② $\\dfrac{q^2}{4}+\\dfrac{p^3}{27}=${f(disc)}$ ${disc < -1e-12 ? "&lt; 0 ⇒ phải đi qua số phức (3 nghiệm thực)!" : disc > 1e-12 ? "&gt; 0 ⇒ 1 nghiệm thực, 2 nghiệm phức" : "= 0 ⇒ có nghiệm bội"}<br>
        ③ $u^3=${Cx.fmt(U3)}$, $\\ v^3=${Cx.fmt(V3)}$ ⇒ chọn $u_0=${Cx.fmt(u0)}$, $v_0=-\\dfrac{p}{3u_0}=${Cx.fmt(v0)}$<br>
        ④ Nghiệm: ${xs.map((x, k) => `$x_${k + 1}\\approx ${Cx.fmt(x)}$`).join(", &nbsp;")}</div>`;
      D.math(out);
    }
    wrap.querySelector("button").onclick = run; run(); host.appendChild(wrap);
  };

  /* =========================================================
     CHƯƠNG 1 — KHÔNG GIAN VECTOR HÌNH HỌC (tính chính xác bằng D.Fr)
     ========================================================= */
  const V3 = {};
  V3.parse = (s) => {
    const p = String(s).replace(/[()\[\]\s]/g, "").replace(/;/g, ",").split(",").filter((x) => x !== "");
    if (p.length !== 3) throw new Error("Cần đúng 3 tọa độ, ví dụ 1,-2,3 (đang có: " + s + ")");
    return p.map((x) => Fr.parse(x));
  };
  V3.parse4 = (s) => {
    const p = String(s).replace(/[()\[\]\s]/g, "").replace(/;/g, ",").split(",").filter((x) => x !== "");
    if (p.length !== 4) throw new Error("Cần 4 hệ số A,B,C,D (đang có: " + s + ")");
    return p.map((x) => Fr.parse(x));
  };
  V3.add = (a, b) => a.map((x, i) => x.add(b[i]));
  V3.sub = (a, b) => a.map((x, i) => x.sub(b[i]));
  V3.scale = (a, k) => a.map((x) => x.mul(k));
  V3.dot = (a, b) => a[0].mul(b[0]).add(a[1].mul(b[1])).add(a[2].mul(b[2]));
  V3.cross = (a, b) => [a[1].mul(b[2]).sub(a[2].mul(b[1])), a[2].mul(b[0]).sub(a[0].mul(b[2])), a[0].mul(b[1]).sub(a[1].mul(b[0]))];
  V3.det = (a, b, c) => V3.dot(V3.cross(a, b), c);
  V3.n2 = (a) => V3.dot(a, a);
  V3.isZero = (a) => a.every((x) => x.isZero());
  V3.tex = (a) => `(${a.map((x) => x.tex()).join(",\\,")})`;
  V3.num = (a) => a.map((x) => x.num());
  const pt = (x) => (x.n < 0n ? `(${x.tex()})` : x.tex()); // số trong phép nhân: bọc ngoặc nếu âm
  const big = (x) => (x < 0n ? -x : x);
  const bgcd = (a, b) => { a = big(a); b = big(b); while (b) [a, b] = [b, a % b]; return a; };
  /* √(r) rút gọn, r là Fr ≥ 0 → TeX */
  function sqEq(fr) { const a = "\\sqrt{" + fr.tex() + "}", b = sqrtTex(fr); return a === b ? a : a + "=" + b; }
  function sqrtTex(r) {
    if (r.n < 0n) return "\\text{(âm)}";
    if (r.n === 0n) return "0";
    let m = r.n * r.d, k = 1n;
    if (m > 10n ** 14n) return (+Math.sqrt(r.num()).toFixed(4)).toString();
    for (let p = 2n; p * p <= m; p++) while (m % (p * p) === 0n) { m /= p * p; k *= p; }
    const c = new Fr(k, r.d);
    if (m === 1n) return c.tex();
    const rt = `\\sqrt{${m}}`;
    if (c.d === 1n) return (c.n === 1n ? "" : c.n.toString()) + rt;
    return `\\frac{${c.n === 1n ? "" : c.n}${rt}}{${c.d}}`;
  }
  const approx = (x) => { const v = +x.toFixed(4); return (Object.is(v, -0) ? 0 : v).toString().replace(".", "{,}"); };
  /* vector nguyên cùng phương (bỏ mẫu, chia ƯCLN, hệ số khác 0 đầu tiên dương nếu sign) */
  function intVec(a, sign = true) {
    let L = 1n; a.forEach((x) => { L = (L * x.d) / bgcd(L, x.d); });
    let v = a.map((x) => (x.n * L) / x.d), g = 0n; v.forEach((x) => { g = bgcd(g, x); });
    if (g > 1n) v = v.map((x) => x / g);
    if (sign) { const f = v.find((x) => x !== 0n); if (f !== undefined && f < 0n) v = v.map((x) => -x); }
    return v.map((x) => new Fr(x));
  }
  function linTex(co, vars) { // co: Fr[], vars: ["x","y","z",""] → "2x - y + 3 "
    let s = "";
    co.forEach((c, i) => {
      if (c.isZero()) return;
      const neg = c.n < 0n, ab = neg ? c.neg() : c, v = vars[i];
      const cs = v && ab.eq(1) ? "" : ab.tex();
      s += (s ? (neg ? " - " : " + ") : neg ? "-" : "") + cs + v;
    });
    return s || "0";
  }
  const planeTex = (n, d) => linTex([...n, d], ["x", "y", "z", ""]) + "=0";
  const lineTex = (M, v) => `\\begin{cases}x=${linTex([M[0], v[0]], ["", "t"])}\\\\y=${linTex([M[1], v[1]], ["", "t"])}\\\\z=${linTex([M[2], v[2]], ["", "t"])}\\end{cases}`;
  const crossSteps = (u, v) => `\\left(\\begin{vmatrix}${pt(u[1])}&${pt(u[2])}\\\\${pt(v[1])}&${pt(v[2])}\\end{vmatrix},\\ -\\begin{vmatrix}${pt(u[0])}&${pt(u[2])}\\\\${pt(v[0])}&${pt(v[2])}\\end{vmatrix},\\ \\begin{vmatrix}${pt(u[0])}&${pt(u[1])}\\\\${pt(v[0])}&${pt(v[1])}\\end{vmatrix}\\right)=${V3.tex(V3.cross(u, v))}`;
  const dotSteps = (u, v) => `${u.map((x, i) => pt(x) + "\\cdot" + pt(v[i])).join("+")}=${V3.dot(u, v).tex()}`;
  const err = (out, e, hint) => { out.innerHTML = `<p style="color:var(--red)">⚠ ${D.esc(e.message)}${hint ? " — " + hint : ""}</p>`; };
  /* giải hệ 2 ẩn a1 x + b1 y = c1, a2 x + b2 y = c2 */
  function solve2(a1, b1, c1, a2, b2, c2) {
    const d = a1.mul(b2).sub(a2.mul(b1)); if (d.isZero()) return null;
    return [c1.mul(b2).sub(c2.mul(b1)).div(d), a1.mul(c2).sub(a2.mul(c1)).div(d)];
  }
  /* một điểm trên giao tuyến hai mặt phẳng (n1·X + d1 = 0, n2·X + d2 = 0) */
  function pointOn2Planes(n1, d1, n2, d2) {
    for (const k of [2, 1, 0]) { // cho tọa độ thứ k bằng 0
      const [i, j] = [0, 1, 2].filter((t) => t !== k);
      const s = solve2(n1[i], n1[j], d1.neg(), n2[i], n2[j], d2.neg());
      if (s) { const P = [new Fr(0n), new Fr(0n), new Fr(0n)]; P[i] = s[0]; P[j] = s[1]; return { P, k }; }
    }
    return null;
  }
  const NAMES = ["x", "y", "z"];

  /* ---------- 7. Vector 3D (xoay được) ---------- */
  W.vec3d = function (host, opt = {}) {
    const dark = !!opt.dark, mini = !!opt.mini;
    const col = dark ? { ax: "#5b6b92", txt: "#9fb0d6", u: "#22d3ee", v: "#f472b6", w: "#fbbf24", s: "#34d399", c: "#a78bfa", p: "#fb923c", fill: "rgba(52,211,153,.16)", box: "rgba(251,191,36,.10)" }
      : { ax: "var(--muted)", txt: "var(--muted)", u: "var(--cyan)", v: "var(--pink)", w: "var(--amber)", s: "var(--green)", c: "#a78bfa", p: "#fb923c", fill: "rgba(52,211,153,.16)", box: "rgba(251,191,36,.12)" };
    const wrap = h(`<div></div>`);
    const svg = svgEl("svg", { viewBox: "-150 -150 300 300", width: "100%", style: "max-width:" + (mini ? "240px" : "460px") + ";display:block;margin:0 auto;touch-action:none;cursor:grab" });
    wrap.appendChild(svg);
    let show = new Set(String(opt.show || "sum,cross").split(/[,| ]+/));
    let az = 0.62, el = 0.38, U, Vv, Wv;
    let ctrl = null, out = null;
    if (!mini) {
      ctrl = h(`<div><div class="field"><label>$\\vec u$ =</label><input type="text" class="w100" value="${opt.u || "2,1,0"}"><label>$\\vec v$ =</label><input type="text" class="w100" value="${opt.v || "0,1,2"}"><label>$\\vec w$ =</label><input type="text" class="w100" value="${opt.w || "1,1,1"}"></div>
        <div class="field">${[["sum", "u + v (hình bình hành)"], ["cross", "u × v"], ["proj", "hình chiếu u lên v"], ["box", "hình hộp (u, v, w)"]].map(([k, t]) => `<label><input type="checkbox" data-k="${k}" ${show.has(k) ? "checked" : ""}> ${t}</label>`).join("")}</div>
        <p class="muted" style="font-size:12.5px;margin:4px 0">🖱️ Kéo trên hình để xoay. Nhập phân số dạng 1/2.</p></div>`);
      out = h(`<div class="readout"></div>`);
      wrap.appendChild(ctrl); wrap.appendChild(out); D.math(ctrl);
    }
    function read() {
      if (ctrl) { const ins = ctrl.querySelectorAll("input[type=text]"); U = V3.parse(ins[0].value); Vv = V3.parse(ins[1].value); Wv = V3.parse(ins[2].value); show = new Set([...ctrl.querySelectorAll("input[type=checkbox]")].filter((c) => c.checked).map((c) => c.dataset.k)); }
      else { U = V3.parse(opt.u || "2,1,0"); Vv = V3.parse(opt.v || "0,1,2"); Wv = V3.parse(opt.w || "1,1,1"); }
    }
    function proj(p, sc) {
      const ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
      const r = [-sa, ca, 0], up = [-se * ca, -se * sa, ce];
      return [sc * (p[0] * r[0] + p[1] * r[1]), -sc * (p[0] * up[0] + p[1] * up[1] + p[2] * up[2])];
    }
    const line = (a, b, st) => svg.appendChild(svgEl("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], style: st }));
    function arrow(a, b, c, label, wd = 3) {
      line(a, b, `stroke:${c};stroke-width:${wd};stroke-linecap:round`);
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
      if (L > 4) {
        const ux = dx / L, uy = dy / L, s = mini ? 12 : 10;
        svg.appendChild(svgEl("polygon", { points: `${b[0]},${b[1]} ${b[0] - s * ux + s * 0.45 * uy},${b[1] - s * uy - s * 0.45 * ux} ${b[0] - s * ux - s * 0.45 * uy},${b[1] - s * uy + s * 0.45 * ux}`, style: `fill:${c}` }));
      }
      if (label) { const t = svgEl("text", { x: b[0] + 6, y: b[1] - 6, style: `fill:${c};font-size:${mini ? 17 : 13}px;font-weight:800;font-family:serif;font-style:italic` }); t.textContent = label; svg.appendChild(t); }
    }
    function draw() {
      svg.innerHTML = "";
      const u = V3.num(U), v = V3.num(Vv), w = V3.num(Wv);
      const s = u.map((x, i) => x + v[i]), c = V3.num(V3.cross(U, Vv));
      const pts = [u, v];
      if (show.has("sum")) pts.push(s);
      if (show.has("cross")) pts.push(c);
      if (show.has("box")) pts.push(w, s, u.map((x, i) => x + v[i] + w[i]));
      const M = Math.max(1, ...pts.flatMap((p) => p.map(Math.abs)));
      const sc = 105 / M, O = [0, 0, 0];
      const P = (p) => proj(p, sc);
      // trục
      [[1, 0, 0, "x"], [0, 1, 0, "y"], [0, 0, 1, "z"]].forEach(([a, b, cc, nm]) => {
        const e = [a * M * 1.2, b * M * 1.2, cc * M * 1.2], e2 = [-a * M * 0.35, -b * M * 0.35, -cc * M * 0.35];
        line(P(e2), P(e), `stroke:${col.ax};stroke-width:1.2;stroke-dasharray:${nm === "z" ? "0" : "0"}`);
        const t = svgEl("text", { x: P(e)[0] + 4, y: P(e)[1] + 4, style: `fill:${col.txt};font-size:${mini ? 15 : 12}px;font-family:monospace` }); t.textContent = nm; svg.appendChild(t);
      });
      if (show.has("box")) {
        const q = (a, b, cc) => [0, 1, 2].map((i) => a * u[i] + b * v[i] + cc * w[i]);
        const V8 = []; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let cc = 0; cc < 2; cc++) V8.push([a, b, cc]);
        svg.appendChild(svgEl("polygon", { points: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]].map((k) => P(q(...k)).join(",")).join(" "), style: `fill:${col.box};stroke:none` }));
        V8.forEach((a) => V8.forEach((b) => { const d = a.reduce((x, y, i) => x + Math.abs(y - b[i]), 0); if (d === 1 && a.join() < b.join()) line(P(q(...a)), P(q(...b)), `stroke:${col.w};stroke-width:1.3;opacity:.75`); }));
        arrow(P(O), P(w), col.w, "w");
      }
      if (show.has("sum")) {
        svg.appendChild(svgEl("polygon", { points: [O, u, s, v].map((p) => P(p).join(",")).join(" "), style: `fill:${col.fill};stroke:${col.s};stroke-width:1;stroke-dasharray:4 4` }));
        arrow(P(O), P(s), col.s, "u+v", 2.5);
      }
      if (show.has("proj")) {
        const vv = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
        if (vv > 1e-12) { const k = (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / vv, pr = v.map((x) => k * x); line(P(u), P(pr), `stroke:${col.p};stroke-width:1.5;stroke-dasharray:5 4`); arrow(P(O), P(pr), col.p, "pr", 2.5); }
      }
      if (u.some((x) => x)) arrow(P(O), P(u), col.u, "u");
      if (v.some((x) => x)) arrow(P(O), P(v), col.v, "v");
      if (show.has("cross")) arrow(P(O), P(c), col.c, "u×v", 3);
      svg.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 3, style: `fill:${col.txt}` }));
    }
    function info() {
      if (!out) return;
      const d = V3.dot(U, Vv), c = V3.cross(U, Vv), m = V3.det(U, Vv, Wv), nu = V3.n2(U), nv = V3.n2(Vv);
      let ang = "";
      if (!nu.isZero() && !nv.isZero()) { const cs = d.num() / Math.sqrt(nu.num() * nv.num()); ang = `, góc $(\\vec u,\\vec v)\\approx${approx(Math.acos(Math.max(-1, Math.min(1, cs))) * 180 / Math.PI)}^\\circ$`; }
      out.innerHTML = `$\\vec u+\\vec v=${V3.tex(V3.add(U, Vv))}$ · $\\langle\\vec u,\\vec v\\rangle=${d.tex()}$${ang}<br>$\\vec u\\times\\vec v=${V3.tex(c)}$ · diện tích hình bình hành $=\\|\\vec u\\times\\vec v\\|=${sqrtTex(V3.n2(c))}$<br>$(\\vec u,\\vec v,\\vec w)=${m.tex()}$ · thể tích hình hộp $=${(m.n < 0n ? m.neg() : m).tex()}$ ${m.isZero() ? "(đồng phẳng)" : m.n > 0n ? "(hệ thuận)" : "(hệ nghịch)"}`;
      D.math(out);
    }
    function all() { try { read(); draw(); info(); } catch (e) { if (out) err(out, e); } }
    let drag = null;
    svg.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY, az, el]; svg.setPointerCapture(e.pointerId); svg.style.cursor = "grabbing"; });
    svg.addEventListener("pointermove", (e) => { if (!drag) return; az = drag[2] - (e.clientX - drag[0]) * 0.012; el = Math.max(-1.2, Math.min(1.45, drag[3] + (e.clientY - drag[1]) * 0.012)); draw(); });
    const end = () => { drag = null; svg.style.cursor = "grab"; };
    svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
    if (ctrl) ctrl.querySelectorAll("input").forEach((i) => (i.oninput = all));
    all(); host.appendChild(wrap);
    if (mini) { // video: tự xoay chậm
      let last = 0;
      const spin = (t) => { if (!svg.isConnected) { if (last) return; } else { if (!drag && last) { az += Math.min(50, t - last) * 0.00035; draw(); } } last = t; requestAnimationFrame(spin); };
      requestAnimationFrame(spin);
    }
  };

  /* ---------- 8. Máy tính ba phép nhân ---------- */
  W.vecops = function (host) {
    const wrap = h(`<div>
      <div class="field"><label>$\\vec u$ =</label><input type="text" class="w100" value="1,2,3"><label>$\\vec v$ =</label><input type="text" class="w100" value="0,1,-1"><label>$\\vec w$ =</label><input type="text" class="w100" value="2,1,1"></div>
      <button class="btn primary sm">Tính từng bước</button><div class="out"></div></div>`);
    const ins = wrap.querySelectorAll("input"), out = wrap.querySelector(".out"); D.math(wrap.querySelector(".field"));
    function run() {
      try {
        const [u, v, w] = [...ins].map((i) => V3.parse(i.value));
        const d = V3.dot(u, v), c = V3.cross(u, v), nu = V3.n2(u), nv = V3.n2(v), m = V3.dot(c, w);
        let s = `<table class="steps-table"><tr><th>Phép tính</th><th>Từng bước</th></tr>`;
        s += `<tr><td>Tích vô hướng (3.5)</td><td>$\\langle\\vec u,\\vec v\\rangle=${dotSteps(u, v)}$ ${d.isZero() ? "⇒ <b>vuông góc</b>" : d.n > 0n ? "⇒ góc nhọn" : "⇒ góc tù"}</td></tr>`;
        s += `<tr><td>Độ dài (3.3)</td><td>$\\|\\vec u\\|=${sqEq(nu)}$, $\\ \\|\\vec v\\|=${sqEq(nv)}$</td></tr>`;
        if (!nu.isZero() && !nv.isZero()) {
          const c2 = d.mul(d).div(nu.mul(nv)), cs = d.num() / Math.sqrt(nu.num() * nv.num());
          s += `<tr><td>Góc</td><td>$\\cos\\varphi=\\dfrac{${d.tex()}}{${sqrtTex(nu)}\\cdot${sqrtTex(nv)}}=${d.n < 0n ? "-" : ""}${sqrtTex(c2)}$ ⇒ $\\varphi\\approx${approx(Math.acos(Math.max(-1, Math.min(1, cs))) * 180 / Math.PI)}^\\circ$</td></tr>`;
          const k = d.div(nv);
          s += `<tr><td>Hình chiếu $\\vec u$ lên $\\vec v$</td><td>$\\dfrac{${d.tex()}}{${nv.tex()}}\\vec v=${V3.tex(V3.scale(v, k))}$</td></tr>`;
        }
        s += `<tr><td>Tích hữu hướng (3.6)</td><td>$\\vec u\\times\\vec v=${crossSteps(u, v)}$<br>Kiểm tra: $\\langle\\vec u\\times\\vec v,\\vec u\\rangle=${V3.dot(c, u).tex()}$, $\\langle\\vec u\\times\\vec v,\\vec v\\rangle=${V3.dot(c, v).tex()}$ ✔ ${V3.isZero(c) ? "<br>⇒ $\\vec u\\parallel\\vec v$ (cùng phương)" : ""}</td></tr>`;
        s += `<tr><td>Diện tích</td><td>hình bình hành $=\\|\\vec u\\times\\vec v\\|=${sqEq(V3.n2(c))}$; tam giác $=${sqrtTex(V3.n2(c).div(4))}$</td></tr>`;
        s += `<tr><td>Tích hỗn hợp (3.7)</td><td>$(\\vec u,\\vec v,\\vec w)=\\langle\\vec u\\times\\vec v,\\vec w\\rangle=${dotSteps(c, w)}$ ${m.isZero() ? "⇒ <b>đồng phẳng</b>" : m.n > 0n ? "⇒ hệ <b>thuận</b>" : "⇒ hệ <b>nghịch</b>"}</td></tr>`;
        const am = m.n < 0n ? m.neg() : m;
        s += `<tr><td>Thể tích</td><td>hình hộp $=${am.tex()}$; tứ diện $=\\dfrac16\\cdot${am.tex()}=${am.div(6).tex()}$</td></tr></table>`;
        out.innerHTML = s; D.math(out);
      } catch (e) { err(out, e, "nhập dạng 1,-2,3 hoặc 1/2,0,3"); }
    }
    wrap.querySelector("button").onclick = run; run(); host.appendChild(wrap);
  };

  /* ---------- 9. Lập phương trình mặt phẳng / đường thẳng ---------- */
  W.planeline = function (host) {
    const wrap = h(`<div>
      <div class="field"><label>Dạng bài:</label><select class="inp"><option value="3p">Mặt phẳng qua 3 điểm</option><option value="pv">Mặt phẳng qua 1 điểm, 2 vector chỉ phương</option><option value="2pl">Đường thẳng = giao 2 mặt phẳng</option></select></div>
      <div class="field"><label class="l1">A =</label><input type="text" class="w100" value="4,-1,3"><label class="l2">B =</label><input type="text" class="w100" value="3,2,1"><label class="l3">C =</label><input type="text" class="w100" value="-1,3,2"></div>
      <button class="btn primary sm">Lập phương trình</button><div class="out"></div></div>`);
    const sel = wrap.querySelector("select"), ins = wrap.querySelectorAll("input"), out = wrap.querySelector(".out");
    const lb = [".l1", ".l2", ".l3"].map((c) => wrap.querySelector(c));
    const PRE = { "3p": [["A =", "4,-1,3"], ["B =", "3,2,1"], ["C =", "-1,3,2"]], pv: [["M₀ =", "3,-1,4"], ["u =", "1,3,-1"], ["v =", "-1,2,2"]], "2pl": [["P₁: A,B,C,D =", "2,-1,3,-1"], ["P₂: A,B,C,D =", "1,1,-4,-6"], ["", ""]] };
    sel.onchange = () => { PRE[sel.value].forEach(([l, v], i) => { lb[i].textContent = l; ins[i].value = v; ins[i].style.display = lb[i].style.display = l ? "" : "none"; }); run(); };
    function run() {
      try {
        let s = "";
        if (sel.value !== "2pl") {
          const [a, b, c] = [0, 1, 2].map((i) => V3.parse(ins[i].value));
          const M0 = a, u = sel.value === "3p" ? V3.sub(b, a) : b, v = sel.value === "3p" ? V3.sub(c, a) : c;
          const n = V3.cross(u, v);
          s += `<div class="step-list">`;
          if (sel.value === "3p") s += `<p>① Hai vector chỉ phương: $\\overrightarrow{AB}=${V3.tex(u)}$, $\\overrightarrow{AC}=${V3.tex(v)}$.</p>`;
          else s += `<p>① Hai vector chỉ phương $\\vec u=${V3.tex(u)}$, $\\vec v=${V3.tex(v)}$.</p>`;
          if (V3.isZero(n)) { out.innerHTML = s + `<p style="color:var(--red)">② $\\vec u\\times\\vec v=\\vec O$: hai vector cùng phương (ba điểm thẳng hàng) ⇒ không xác định duy nhất một mặt phẳng.</p></div>`; D.math(out); return; }
          const ni = intVec(n), D0 = V3.dot(ni, M0).neg();
          s += `<p>② Vector pháp (mục 4.2): $\\vec n=${crossSteps(u, v)}$${ni.every((x, i) => x.eq(n[i])) ? "" : ` $\\parallel ${V3.tex(ni)}$`}.</p>`;
          s += `<p>③ Qua $M_0${V3.tex(M0)}$: $${ni[0].tex()}(x-${pt(M0[0])})+${pt(ni[1])}(y-${pt(M0[1])})+${pt(ni[2])}(z-${pt(M0[2])})=0$.</p>`;
          s += `</div><div class="readout">Phương trình tổng quát: $${planeTex(ni, D0)}$<br>Tham số: $x=${linTex([M0[0], u[0], v[0]], ["", "s", "t"])},\\ y=${linTex([M0[1], u[1], v[1]], ["", "s", "t"])},\\ z=${linTex([M0[2], u[2], v[2]], ["", "s", "t"])}$</div>`;
        } else {
          const p1 = V3.parse4(ins[0].value), p2 = V3.parse4(ins[1].value);
          const n1 = p1.slice(0, 3), n2 = p2.slice(0, 3), v = V3.cross(n1, n2);
          s += `<p>① $P_1: ${planeTex(n1, p1[3])}$, $\\ P_2: ${planeTex(n2, p2[3])}$; $\\vec n_1=${V3.tex(n1)}$, $\\vec n_2=${V3.tex(n2)}$.</p>`;
          if (V3.isZero(v)) { out.innerHTML = s + `<p style="color:var(--red)">② $\\vec n_1\\times\\vec n_2=\\vec O$ ⇒ hai mặt song song hoặc trùng nhau (Bài toán 1), không có giao tuyến.</p>`; D.math(out); return; }
          const vi = intVec(v), r = pointOn2Planes(n1, p1[3], n2, p2[3]);
          s += `<p>② Chỉ phương $\\vec v=\\vec n_1\\times\\vec n_2=${crossSteps(n1, n2)}$${vi.every((x, i) => x.eq(v[i])) ? "" : ` $\\parallel${V3.tex(vi)}$`}.</p>`;
          s += `<p>③ Tìm một điểm: cho $${NAMES[r.k]}=0$, giải hệ hai ẩn còn lại ⇒ $M_0${V3.tex(r.P)}$.</p>`;
          s += `<div class="readout">Giao tuyến: $${lineTex(r.P, vi)}$ $\\ (t\\in\\mathbb R)$</div>`;
        }
        out.innerHTML = s; D.math(out);
      } catch (e) { err(out, e, "điểm/vector nhập 3 số; mặt phẳng nhập 4 hệ số A,B,C,D"); }
    }
    wrap.querySelector("button").onclick = run; run(); host.appendChild(wrap);
  };

  /* ---------- 10. Vị trí tương đối ---------- */
  W.relpos = function (host) {
    const wrap = h(`<div>
      <div class="field"><label>Xét:</label><select class="inp"><option value="pp">Hai mặt phẳng</option><option value="lp">Đường thẳng – mặt phẳng</option><option value="ll">Hai đường thẳng</option></select></div>
      <div class="field f1"></div><div class="field f2"></div>
      <button class="btn primary sm">Xét vị trí</button><div class="out"></div></div>`);
    const sel = wrap.querySelector("select"), f1 = wrap.querySelector(".f1"), f2 = wrap.querySelector(".f2"), out = wrap.querySelector(".out");
    const LINE = (n, M, v) => `<label>${n}: điểm</label><input type="text" class="w100" value="${M}"><label>chỉ phương</label><input type="text" class="w100" value="${v}">`;
    const PL = (n, p) => `<label>${n}: A,B,C,D =</label><input type="text" class="w100" value="${p}">`;
    const set = () => {
      if (sel.value === "pp") { f1.innerHTML = PL("P₁", "1,2,-1,1"); f2.innerHTML = PL("P₂", "2,4,-2,5"); }
      if (sel.value === "lp") { f1.innerHTML = LINE("Δ", "1,2,3", "1,-1,2"); f2.innerHTML = PL("P", "1,3,1,-5"); }
      if (sel.value === "ll") { f1.innerHTML = LINE("Δ₁", "1,2,-1", "2,-1,3"); f2.innerHTML = LINE("Δ₂", "-1,0,3", "1,-1,-1"); }
      run();
    };
    sel.onchange = set;
    function run() {
      try {
        const I = [...wrap.querySelectorAll(".f1 input, .f2 input")].map((i) => i.value);
        let s = "", res = "";
        if (sel.value === "pp") {
          const p1 = V3.parse4(I[0]), p2 = V3.parse4(I[1]), c = V3.cross(p1.slice(0, 3), p2.slice(0, 3));
          s += `<p>① $\\vec n_1\\times\\vec n_2=${V3.tex(c)}$ (các số $B_1C_2-B_2C_1,\\ C_1A_2-C_2A_1,\\ A_1B_2-A_2B_1$).</p>`;
          if (!V3.isZero(c)) res = "Hai mặt phẳng <b>cắt nhau</b> theo một đường thẳng có chỉ phương $" + V3.tex(intVec(c)) + "$.";
          else {
            const i = [0, 1, 2].find((k) => !p1[k].isZero()), k = p2[i].div(p1[i]), same = p2[3].eq(p1[3].mul(k));
            s += `<p>② $A:B:C$ tỉ lệ (hệ số $k=${k.tex()}$); so sánh $D$: $D_2=${p2[3].tex()}$, $kD_1=${p1[3].mul(k).tex()}$.</p>`;
            res = same ? "Hai mặt phẳng <b>trùng nhau</b>." : "Hai mặt phẳng <b>song song</b>.";
          }
          const nn = V3.dot(p1.slice(0, 3), p2.slice(0, 3)); if (nn.isZero() && !V3.isZero(c)) res += " Ngoài ra $\\langle\\vec n_1,\\vec n_2\\rangle=0$ nên chúng <b>vuông góc</b>.";
        } else if (sel.value === "lp") {
          const M = V3.parse(I[0]), v = V3.parse(I[1]), p = V3.parse4(I[2]), n = p.slice(0, 3);
          const a = V3.dot(n, v), b = V3.dot(n, M).add(p[3]);
          s += `<p>① Thay $M=M_0+t\\vec v$ vào $P$ (Bài toán 2): $(Aa+Bb+Cc)\\,t+(Ax_0+By_0+Cz_0+D)=0$ với $Aa+Bb+Cc=${dotSteps(n, v)}$, $\\ Ax_0+By_0+Cz_0+D=${b.tex()}$.</p>`;
          if (!a.isZero()) { const t = b.neg().div(a), X = V3.add(M, V3.scale(v, t)); res = `<b>Cắt nhau</b> tại $t=${t.tex()}$: giao điểm $${V3.tex(X)}$.`; if (V3.isZero(V3.cross(v, n))) res += " (Đường thẳng <b>vuông góc</b> với mặt phẳng.)"; }
          else res = b.isZero() ? "Đường thẳng <b>nằm trong</b> mặt phẳng." : "Đường thẳng <b>song song</b> với mặt phẳng.";
        } else {
          const M1 = V3.parse(I[0]), v1 = V3.parse(I[1]), M2 = V3.parse(I[2]), v2 = V3.parse(I[3]);
          const c = V3.cross(v1, v2), MM = V3.sub(M2, M1), m = V3.dot(c, MM);
          s += `<p>① $\\vec v_1\\times\\vec v_2=${V3.tex(c)}$; $\\overrightarrow{M_1M_2}=${V3.tex(MM)}$; $(\\vec v_1,\\vec v_2,\\overrightarrow{M_1M_2})=${m.tex()}$.</p>`;
          if (!m.isZero()) res = "$(\\vec v_1,\\vec v_2,\\overrightarrow{M_1M_2})\\neq0$ ⇒ hai đường thẳng <b>chéo nhau</b>.";
          else if (!V3.isZero(c)) {
            // giải M1 + s v1 = M2 + t v2
            let sol = null; for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) { sol = solve2(v1[i], v2[i].neg(), MM[i], v1[j], v2[j].neg(), MM[j]); if (sol) break; }
            const X = V3.add(M1, V3.scale(v1, sol[0]));
            res = `Đồng phẳng và $\\vec v_1\\times\\vec v_2\\neq\\vec O$ ⇒ <b>cắt nhau</b> tại $${V3.tex(X)}$.`;
          } else res = V3.isZero(V3.cross(MM, v1)) ? "Chỉ phương cùng phương và $M_2\\in\\Delta_1$ ⇒ hai đường <b>trùng nhau</b>." : "Chỉ phương cùng phương, $M_2\\notin\\Delta_1$ ⇒ hai đường <b>song song</b>.";
          if (V3.dot(v1, v2).isZero()) res += " Ngoài ra $\\langle\\vec v_1,\\vec v_2\\rangle=0$: hai đường <b>vuông góc</b>.";
        }
        out.innerHTML = s + `<div class="readout">${res}</div>`; D.math(out);
      } catch (e) { err(out, e, "điểm/vector nhập 3 số; mặt phẳng nhập A,B,C,D"); }
    }
    wrap.querySelector("button").onclick = run; set(); host.appendChild(wrap);
  };

  /* ---------- 11. Khoảng cách, góc, đường vuông góc chung ---------- */
  W.dist3 = function (host) {
    const wrap = h(`<div>
      <div class="field"><label>Bài toán:</label><select class="inp"><option value="mp">Điểm – mặt phẳng (Bài toán 4)</option><option value="ml">Điểm – đường thẳng (Bài toán 5)</option><option value="ll">Hai đường thẳng (Bài toán 6, 7)</option></select></div>
      <div class="field f1"></div><div class="field f2"></div>
      <button class="btn primary sm">Tính</button><div class="out"></div></div>`);
    const sel = wrap.querySelector("select"), f1 = wrap.querySelector(".f1"), f2 = wrap.querySelector(".f2"), out = wrap.querySelector(".out");
    const set = () => {
      if (sel.value === "mp") { f1.innerHTML = `<label>Điểm $M_0$ =</label><input type="text" class="w100" value="3,-1,2">`; f2.innerHTML = `<label>$P$: A,B,C,D =</label><input type="text" class="w100" value="2,6,-1,-7">`; }
      if (sel.value === "ml") { f1.innerHTML = `<label>Điểm $M$ =</label><input type="text" class="w100" value="4,-3,2">`; f2.innerHTML = `<label>$\\Delta$: điểm</label><input type="text" class="w100" value="1,0,-1"><label>chỉ phương</label><input type="text" class="w100" value="2,-1,3">`; }
      if (sel.value === "ll") { f1.innerHTML = `<label>$\\Delta_1$: điểm</label><input type="text" class="w100" value="2,3,-1"><label>chỉ phương</label><input type="text" class="w100" value="-1,6,2">`; f2.innerHTML = `<label>$\\Delta_2$: điểm</label><input type="text" class="w100" value="1,1,-2"><label>chỉ phương</label><input type="text" class="w100" value="2,1,-4">`; }
      D.math(f1); D.math(f2); run();
    };
    sel.onchange = set;
    const dTex = (num2, den2) => { const r = num2.div(den2); return `${sqrtTex(r)}\\approx${approx(Math.sqrt(r.num()))}`; };
    function run() {
      try {
        const I = [...wrap.querySelectorAll(".f1 input, .f2 input")].map((i) => i.value);
        let s = "";
        if (sel.value === "mp") {
          const M = V3.parse(I[0]), p = V3.parse4(I[1]), n = p.slice(0, 3), val = V3.dot(n, M).add(p[3]), nn = V3.n2(n);
          if (nn.isZero()) throw new Error("Vector pháp phải khác 0");
          const H = V3.sub(M, V3.scale(n, val.div(nn)));
          s += `<p>① Thay $M_0$ vào $P$: $Ax_0+By_0+Cz_0+D=${val.tex()}$; $\\ \\|\\vec n\\|^2=${nn.tex()}$.</p>`;
          s += `<p>② $d=\\dfrac{|${val.tex()}|}{\\sqrt{${nn.tex()}}}=${dTex(val.mul(val), nn)}$.</p>`;
          s += `<p>③ Hình chiếu $H=M_0-\\dfrac{${val.tex()}}{${nn.tex()}}\\vec n=${V3.tex(H)}$; điểm đối xứng $M_0'=2H-M_0=${V3.tex(V3.sub(V3.scale(H, 2), M))}$.</p>`;
        } else if (sel.value === "ml") {
          const M = V3.parse(I[0]), M0 = V3.parse(I[1]), v = V3.parse(I[2]), w = V3.sub(M, M0), c = V3.cross(w, v), vv = V3.n2(v);
          if (vv.isZero()) throw new Error("Chỉ phương phải khác 0");
          const t = V3.dot(w, v).div(vv), H = V3.add(M0, V3.scale(v, t));
          s += `<p>① $\\overrightarrow{M_0M}=${V3.tex(w)}$, $\\ \\overrightarrow{M_0M}\\times\\vec v=${V3.tex(c)}$.</p>`;
          s += `<p>② $d=\\dfrac{\\|\\overrightarrow{M_0M}\\times\\vec v\\|}{\\|\\vec v\\|}=\\dfrac{\\sqrt{${V3.n2(c).tex()}}}{\\sqrt{${vv.tex()}}}=${dTex(V3.n2(c), vv)}$.</p>`;
          s += `<p>③ Hình chiếu của $M$: $H=M_0+t\\vec v$ với $t=\\dfrac{\\langle\\overrightarrow{M_0M},\\vec v\\rangle}{\\|\\vec v\\|^2}=${t.tex()}$ ⇒ $H=${V3.tex(H)}$.</p>`;
        } else {
          const M1 = V3.parse(I[0]), v1 = V3.parse(I[1]), M2 = V3.parse(I[2]), v2 = V3.parse(I[3]);
          const c = V3.cross(v1, v2), MM = V3.sub(M2, M1), m = V3.dot(c, MM), cc = V3.n2(c);
          const cosA = V3.dot(v1, v2), c2 = cosA.mul(cosA).div(V3.n2(v1).mul(V3.n2(v2)));
          s += `<p>Góc: $\\cos(\\Delta_1,\\Delta_2)=\\dfrac{|\\langle\\vec v_1,\\vec v_2\\rangle|}{\\|\\vec v_1\\|\\|\\vec v_2\\|}=${sqrtTex(c2)}$ ⇒ $\\approx${approx(Math.acos(Math.min(1, Math.sqrt(c2.num()))) * 180 / Math.PI)}^\\circ$.</p>`;
          if (cc.isZero()) {
            const w = V3.cross(MM, v1);
            s += `<p>$\\vec v_1\\times\\vec v_2=\\vec O$: hai đường <b>song song</b> (hoặc trùng) ⇒ $d=d(M_2,\\Delta_1)=\\dfrac{\\|\\overrightarrow{M_1M_2}\\times\\vec v_1\\|}{\\|\\vec v_1\\|}=${dTex(V3.n2(w), V3.n2(v1))}$.</p>`;
          } else {
            s += `<p>① $\\vec v_1\\times\\vec v_2=${V3.tex(c)}$, $\\ \\overrightarrow{M_1M_2}=${V3.tex(MM)}$, $\\ (\\vec v_1,\\vec v_2,\\overrightarrow{M_1M_2})=${m.tex()}$ ${m.isZero() ? "⇒ hai đường <b>cắt nhau</b>, $d=0$" : "⇒ <b>chéo nhau</b>"}.</p>`;
            s += `<p>② $d=\\dfrac{|${m.tex()}|}{\\sqrt{${cc.tex()}}}=${dTex(m.mul(m), cc)}$.</p>`;
            // Bài toán 7: ||v1||² x − <v1,v2> y = <M1M2,v1>;  <v1,v2> x − ||v2||² y = <M1M2,v2>
            const a = V3.n2(v1), b = V3.dot(v1, v2), e = V3.n2(v2), sol = solve2(a, b.neg(), V3.dot(MM, v1), b, e.neg(), V3.dot(MM, v2));
            const A1 = V3.add(M1, V3.scale(v1, sol[0])), A2 = V3.add(M2, V3.scale(v2, sol[1]));
            s += `<p>③ Bài toán 7: $\\begin{cases}${a.tex()}x ${b.n <= 0n ? "+" : "-"} ${(b.n < 0n ? b.neg() : b).tex()}y=${V3.dot(MM, v1).tex()}\\\\${b.tex()}x-${e.tex()}y=${V3.dot(MM, v2).tex()}\\end{cases}$ ⇒ $x=${sol[0].tex()},\\ y=${sol[1].tex()}$.</p>`;
            s += `<p>Chân đường vuông góc chung: $A_1=${V3.tex(A1)}\\in\\Delta_1$, $A_2=${V3.tex(A2)}\\in\\Delta_2$.</p>`;
            if (!m.isZero()) s += `<div class="readout">Đường vuông góc chung: $${lineTex(A1, intVec(c))}$</div>`;
          }
        }
        out.innerHTML = s; D.math(out);
      } catch (e) { err(out, e, "nhập 3 số cho điểm/vector, 4 số A,B,C,D cho mặt phẳng"); }
    }
    wrap.querySelector("button").onclick = run; set(); host.appendChild(wrap);
  };
})();
