/* =========================================================
   PHÒNG THÍ NGHIỆM — các công cụ tương tác cho Chương 0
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
})();
