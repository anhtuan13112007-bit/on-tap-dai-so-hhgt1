/* =========================================================
   VIDEO BÀI GIẢNG — slide động + giọng đọc tiếng Việt (Web Speech API) + phụ đề
   ========================================================= */
(function () {
  const D = window.DSTT, { h } = D;
  const synth = window.speechSynthesis;
  let voices = [];
  function loadVoices() { voices = synth ? synth.getVoices() : []; }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
  D.viVoices = () => voices.filter((v) => /^vi/i.test(v.lang));

  D.player = function (host, ch, video, onDone) {
    const steps = []; // phẳng hóa: {scene, si, step}
    video.scenes.forEach((sc, si) => sc.steps.forEach((st, k) => steps.push({ sc, si, k, st })));
    let idx = -1, playing = false, rate = 1, timer = null, token = 0, muted = false, voiceName = localStorage.getItem("dstt-voice") || "";

    const el = h(`<div class="player">
      <div class="stage"><div class="scene-title"></div><div class="wm">AT ĐSTT — ${D.esc(video.title)}</div><div class="frags"></div></div>
      <div class="subtitle"><span class="spk">💬</span><span class="sub">Nhấn ▶ để bắt đầu bài giảng.</span></div>
      <div class="controls">
        <button class="btn sm" data-a="prev" title="Bước trước (←)">⏮</button>
        <button class="btn sm" data-a="play" title="Phát / tạm dừng (Space)">▶ Phát</button>
        <button class="btn sm" data-a="next" title="Bước sau (→)">⏭</button>
        <div class="timeline"></div>
        <select data-a="rate" title="Tốc độ"><option value="0.8">0.8×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option><option value="1.5">1.5×</option></select>
        <button class="btn sm" data-a="mute" title="Bật/tắt giọng đọc">🔊</button>
        <select data-a="voice" title="Giọng đọc" style="max-width:170px"></select>
        <button class="btn sm" data-a="full" title="Toàn màn hình">⛶</button>
      </div></div>`);
    const stage = el.querySelector(".stage"), frags = el.querySelector(".frags"), sub = el.querySelector(".sub"), tl = el.querySelector(".timeline");
    const playBtn = el.querySelector('[data-a="play"]'), muteBtn = el.querySelector('[data-a="mute"]'), voiceSel = el.querySelector('[data-a="voice"]');
    frags.style.cssText = "display:flex;flex-direction:column;gap:14px;max-height:100%;overflow:auto";

    steps.forEach((_, i) => { const t = document.createElement("i"); t.title = "Bước " + (i + 1); t.onclick = () => go(i, playing); tl.appendChild(t); });

    function fillVoices() {
      const vi = D.viVoices();
      voiceSel.innerHTML = vi.length ? vi.map((v) => `<option value="${D.esc(v.name)}">${D.esc(v.name.replace("Microsoft ", "").replace(" - Vietnamese (Vietnam)", ""))}</option>`).join("") : `<option value="">(không có giọng Việt)</option>`;
      if (voiceName && vi.some((v) => v.name === voiceName)) voiceSel.value = voiceName;
      else { const pref = vi.find((v) => /HoaiMy|Natural|Online/i.test(v.name)) || vi[0]; if (pref) { voiceSel.value = pref.name; voiceName = pref.name; } }
      const warn = host.querySelector(".voice-warn");
      if (warn) warn.classList.toggle("hidden", vi.length > 0);
    }
    fillVoices(); if (synth) synth.addEventListener?.("voiceschanged", fillVoices);

    function renderUpTo(i, animateLast) {
      const cur = steps[i];
      el.querySelector(".scene-title").textContent = `CẢNH ${cur.si + 1}/${video.scenes.length} · ${cur.sc.title.toUpperCase()}`;
      frags.innerHTML = "";
      steps.forEach((s, j) => {
        if (s.si === cur.si && j <= i) {
          const f = h(`<div class="frag">${s.st.html}</div>`);
          if (!(animateLast && j === i)) f.style.animation = "none";
          frags.appendChild(f);
          f.querySelectorAll("[data-widget]").forEach((w) => {
            const t = w.dataset.widget;
            // mọi thuộc tính data-* (trừ data-widget) được chuyển thành tùy chọn; số thì đổi sang Number
            const o = { dark: true, mini: true, R: 2, S: 60, n: 3 };
            for (const [k, v] of Object.entries(w.dataset)) if (k !== "widget") o[k] = v !== "" && !isNaN(+v) ? +v : v;
            w.style.cssText = "max-width:240px;margin:0 auto";
            if (D.widgets[t]) D.widgets[t](w, o);
          });
        }
      });
      D.math(frags);
      frags.scrollTop = frags.scrollHeight;
      sub.textContent = cur.st.say;
      [...tl.children].forEach((t, j) => { t.className = j < i ? "done" : j === i ? "cur" : ""; });
    }

    function speak(text, done) {
      const my = ++token;
      if (muted || !synth || !D.viVoices().length) {
        timer = setTimeout(() => my === token && done(), Math.max(2500, text.length * 62 / rate));
        return;
      }
      synth.cancel();
      const parts = text.match(/[^.!?;:]+[.!?;:]?/g) || [text];
      let k = 0;
      const next = () => {
        if (my !== token || !document.body.contains(el)) return;
        if (k >= parts.length) { done(); return; }
        const u = new SpeechSynthesisUtterance(parts[k++].trim());
        const v = voices.find((x) => x.name === voiceName) || D.viVoices()[0];
        if (v) u.voice = v; u.lang = "vi-VN"; u.rate = rate;
        u.onend = () => setTimeout(next, 120);
        u.onerror = () => setTimeout(next, 120);
        synth.speak(u);
      };
      next();
    }

    function stopAudio() { token++; clearTimeout(timer); if (synth) synth.cancel(); }

    function go(i, autoplay) {
      stopAudio();
      if (!document.body.contains(el)) return; // đã rời trang
      if (i < 0) i = 0;
      if (i >= steps.length) { finish(); return; }
      idx = i; renderUpTo(i, true);
      if (autoplay) { playing = true; playBtn.textContent = "⏸ Dừng"; speak(steps[i].st.say, () => { timer = setTimeout(() => go(idx + 1, true), 700); }); }
    }
    function finish() {
      playing = false; playBtn.textContent = "↻ Xem lại"; idx = steps.length;
      [...tl.children].forEach((t) => (t.className = "done"));
      sub.textContent = "🎉 Hoàn thành bài giảng! Hãy chuyển sang Flashcard hoặc Luyện tập để ghi nhớ.";
      const k = ch + ":" + video.id;
      if (!D.S.videos[k]) { D.S.videos[k] = D.today(); D.save(); D.addXP(30); D.toast("🎬 +30 XP — đã xem xong video!"); D.confetti(40); }
      onDone && onDone();
    }
    function toggle() {
      if (playing) { playing = false; stopAudio(); playBtn.textContent = "▶ Tiếp tục"; return; }
      if (idx >= steps.length || idx < 0) go(0, true); else go(idx, true);
    }

    el.addEventListener("click", (e) => {
      const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return;
      if (a === "play") toggle();
      if (a === "next") go(Math.min(idx + 1, steps.length), playing);
      if (a === "prev") go(Math.max(idx - 1, 0), playing);
      if (a === "mute") { muted = !muted; muteBtn.textContent = muted ? "🔇" : "🔊"; if (playing) go(idx, true); }
      if (a === "full") { const s = el; (document.fullscreenElement ? document.exitFullscreen() : s.requestFullscreen?.()); }
    });
    el.querySelector('[data-a="rate"]').onchange = (e) => { rate = +e.target.value; if (playing) go(idx, true); };
    voiceSel.onchange = () => { voiceName = voiceSel.value; localStorage.setItem("dstt-voice", voiceName); if (playing) go(idx, true); };

    const key = (e) => {
      if (!document.body.contains(el)) { document.removeEventListener("keydown", key); stopAudio(); return; }
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.code === "Space") { e.preventDefault(); toggle(); }
      if (e.key === "ArrowRight") go(Math.min(idx + 1, steps.length), playing);
      if (e.key === "ArrowLeft") go(Math.max(idx - 1, 0), playing);
    };
    document.addEventListener("keydown", key);

    // màn hình mở đầu
    frags.innerHTML = `<div style="text-align:center"><div style="font-size:64px">${video.icon || "🎬"}</div><h3>${D.esc(video.title)}</h3>
      <p style="color:#9fb0d6">${video.scenes.length} cảnh · ${steps.length} bước · nhấn ▶ hoặc phím Space</p></div>`;
    host.appendChild(el);
    return { stop: stopAudio };
  };
  D.stopAllAudio = () => { try { synth && synth.cancel(); } catch (e) { } };
})();
