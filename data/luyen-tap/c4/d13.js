/* Video giải bài — Chương 4, d13: Dạng 13 — ví dụ mẫu (hạng của tích ma trận: rank P⁻¹AP với rank A = 2) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d13"] = {
    id: "g-d13", title: "Dạng 13 — Hạng của tích ma trận: tính bất biến của hạng khi đổi cơ sở", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ mẫu — Dạng 13</span>$A$ cỡ $3\times3$ có hạng $2$, $P$ khả nghịch. Tính $\operatorname{rank}(P^{-1}AP)$.</div>`,
            say: "Chào em. Hôm nay thầy cùng em học dạng bài số mười ba của chương bốn: hạng của tích ma trận. Ví dụ mẫu: A là ma trận cỡ ba nhân ba có hạng bằng hai, P là ma trận khả nghịch. Hãy tính hạng của P mũ trừ một nhân A nhân P. Đề không cho số cụ thể, nên không có ma trận nào để khử Gauss. Ta phải dùng lý thuyết. Thầy đi thật chậm nhé." },
          { html: R`<div class="chips"><span class="chip c1">$A$: $3\times3$, hạng 2 (không khả nghịch)</span><span class="chip c2">$P$ khả nghịch</span><span class="chip c3">$P^{-1}AP$: tích ba ma trận</span></div><div class="callout">Linh cảm: $P^{-1}AP$ là “$A$ nhìn trong cơ sở khác” ⇒ hạng vẫn là <b>2</b>. Đi thi phải <b>chứng minh</b>, không chỉ đoán.</div>`,
            say: "Thầy gạch chân dữ kiện. Ma trận A cỡ ba nhân ba nhưng hạng chỉ bằng hai, nên A không khả nghịch. Ma trận P khả nghịch, tức là tồn tại P mũ trừ một. Biểu thức cần tính hạng là tích ba ma trận: P mũ trừ một, A, P. Linh cảm ban đầu: P mũ trừ một A P chính là A khi nhìn trong cơ sở khác, nên hạng vẫn bằng hai. Nhưng đi thi phải chứng minh chứ không được đoán." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>Giải bài bằng <b>ba cách</b>: ① nhân ma trận khả nghịch (Ch. IV §2.4) · ② cùng một ánh xạ, khác cơ sở (Ch. IV §2.3) · ③ bất đẳng thức hạng (bài x6). Rồi một <b>ví dụ số</b> và các <b>bất biến</b>: hạng, định thức, vết.</div>`,
            say: "Mục tiêu của video. Thầy giải bài bằng ba cách. Cách một: nhân với ma trận khả nghịch không làm đổi hạng, mục hai chấm bốn. Cách hai: P mũ trừ một A P là ma trận của cùng một ánh xạ trong cơ sở khác, mục hai chấm ba. Cách ba: dùng bất đẳng thức hạng của tích, là bài bổ sung x sáu. Sau đó có một ví dụ bằng số, và các đại lượng bất biến khi đổi cơ sở: hạng, định thức, vết." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra dạng 13 trong 5 giây", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dấu hiệu nhận ra Dạng 13</span>Đề hỏi hạng của một <b>tích</b> ma trận: $\operatorname{rank}(AB)$ so với $\operatorname{rank}A$, $\operatorname{rank}B$; hạng của <b>$P^{-1}AP$</b>; hay “vì sao biến đổi sơ cấp giữ nguyên hạng”.</div>`,
            say: "Làm sao nhận ra dạng này? Đề hỏi hạng của một tích ma trận. Có thể là so sánh hạng của A B với hạng của A và hạng của B. Có thể là hạng của P mũ trừ một A P, dạng rất hay gặp khi đổi cơ sở. Hoặc là câu hỏi lý thuyết: vì sao các biến đổi sơ cấp giữ nguyên hạng. Thấy tích ma trận cùng chữ hạng, em biết ngay là dạng mười ba." },
          { html: R`<table class="mini"><tr><td><b>Cách 1</b></td><td>Nhân ma trận khả nghịch giữ hạng</td><td>Ch. IV §2.4</td></tr><tr><td><b>Cách 2</b></td><td>Cùng ánh xạ, khác cơ sở</td><td>Ch. IV §2.3</td></tr><tr><td><b>Cách 3</b></td><td>$\operatorname{rank}XY\le\min(\cdot,\cdot)$</td><td>bài x6</td></tr></table>`,
            say: "Bài này có ba cách. Cách một: dùng mệnh đề nhân với ma trận khả nghịch không đổi hạng, áp dụng hai lần, một lần cho P bên phải và một lần cho P mũ trừ một bên trái. Cách hai: nhìn P mũ trừ một A P như ma trận của cùng một ánh xạ trong cơ sở khác. Cách ba: dùng bất đẳng thức hạng của tích, kẹp hạng từ hai phía. Thầy làm lần lượt từng cách." },
          { html: R`<table class="mini"><tr><td><b>Khi $A\to P^{-1}AP$</b></td><td></td></tr><tr><td>Hạng</td><td>không đổi ✓</td></tr><tr><td>Định thức</td><td>không đổi ✓ (Ch. V)</td></tr><tr><td>Vết (tổng đường chéo)</td><td>không đổi ✓</td></tr><tr><td>Các phần tử của ma trận</td><td>thay đổi ✗</td></tr></table>`,
            say: "Một ý rất quan trọng của dạng này là tính bất biến. Khi đổi A thành P mũ trừ một A P, các phần tử của ma trận thay đổi hết. Nhưng ba đại lượng không đổi: hạng, định thức và vết, tức là tổng các phần tử trên đường chéo. Vì sao: cùng một ánh xạ, chỉ đổi cách viết tọa độ, nên các đặc trưng của ánh xạ không thể đổi. Trong video này mình tập trung vào hạng, và minh họa cả ba bằng ví dụ số." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ lý thuyết cho cả ba cách", scenes: [
        { title: "Hạng và nhân ma trận khả nghịch", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV, 2.4 — Hạng</span>$\operatorname{rank}A=\dim\operatorname{Im}L_A$ = số cột độc lập tuyến tính; và $L_A\circ L_B=L_{AB}$ (Ch. IV §2.3).$$\operatorname{rank}AB=\dim\operatorname{Im}(L_A\circ L_B)=\dim L_A(\operatorname{Im}L_B)$$</div>`,
            say: "Lý thuyết cần dùng. Mục hai chấm bốn của chương bốn: hạng của ma trận A bằng số chiều của ảnh của L A, cũng bằng số cột độc lập tuyến tính. Tích ma trận A B ứng với hợp hai ánh xạ L A hợp L B, theo mục hai chấm ba. Vì vậy hạng của A B bằng số chiều của ảnh của hợp, và ảnh của hợp chính là L A của ảnh của L B. Công thức này là chìa khóa cho cả bài." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề (Ch. IV, 2.4)</span>$B$ khả nghịch ⇒ $\operatorname{rank}(AB)=\operatorname{rank}A$.<br>$A$ khả nghịch ⇒ $\operatorname{rank}(AB)=\operatorname{rank}B$.</div><div class="callout">Nhân với ma trận <b>khả nghịch</b>, bên nào cũng được, <b>không đổi hạng</b>.</div>`,
            say: "Mệnh đề then chốt. Nếu B khả nghịch thì hạng của A B bằng hạng của A. Nếu A khả nghịch thì hạng của A B bằng hạng của B. Nói gọn: nhân với ma trận khả nghịch, ở bên trái hay bên phải, không làm đổi hạng. Đây cũng là lý do các biến đổi sơ cấp trên dòng và cột giữ nguyên hạng, vì mỗi biến đổi sơ cấp là nhân với một ma trận khả nghịch." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao</span>$B$ khả nghịch ⇒ $\operatorname{Im}L_B=K^n$ ⇒ $L_A(K^n)=\operatorname{Im}L_A$ ⇒ $\operatorname{rank}AB=\operatorname{rank}A$.<br>$A$ khả nghịch ⇒ $L_A$ song ánh ⇒ <b>giữ số chiều</b> ⇒ $\dim L_A(\operatorname{Im}L_B)=\dim\operatorname{Im}L_B$.</div>`,
            say: "Chứng minh mệnh đề. Trường hợp B khả nghịch: L B là song ánh nên ảnh của nó là toàn bộ K n. Khi đó L A của K n chính là ảnh của L A, và hạng của A B bằng hạng của A. Trường hợp A khả nghịch: L A là song ánh, một song ánh tuyến tính giữ nguyên số chiều của mọi không gian con. Do đó số chiều của L A của ảnh L B bằng đúng số chiều của ảnh L B, tức là hạng của B." }
        ]},
        { title: "Đổi cơ sở và bất đẳng thức hạng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, 2.3 — Đổi cơ sở</span>$f\in L_K(V)$, $A=M_{\mathcal B}^{\mathcal B}(f)$, $P=M_{\mathcal C}^{\mathcal B}(\mathrm{id})$ (cột của $P$ = tọa độ các vector cơ sở mới $\mathcal C$):$$M_{\mathcal C}^{\mathcal C}(f)=P^{-1}\,A\,P$$</div><div class="callout">$\operatorname{rank}f$ = hạng ma trận biểu diễn $f$ trong <b>cơ sở bất kỳ</b> (§2.4).</div>`,
            say: "Kiến thức cho cách hai, mục hai chấm ba. Cho f là tự đồng cấu, A là ma trận của f trong cơ sở B. P là ma trận mà các cột là tọa độ của các vectơ cơ sở mới C trong cơ sở B. Khi đó ma trận của cùng ánh xạ f trong cơ sở C là P mũ trừ một A P. Ngoài ra mục hai chấm bốn cho biết hạng của f bằng hạng ma trận biểu diễn f trong cơ sở bất kỳ, nên không phụ thuộc cơ sở." },
          { html: R`<div class="box thm"><span class="lbl">Bất đẳng thức hạng (bài x6)</span>$$\operatorname{rank}(XY)\le\min\big(\operatorname{rank}X,\ \operatorname{rank}Y\big)$$</div><div class="box warn"><span class="lbl">Chú ý</span>Hạng <b>không nhân tính</b>: $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ có hạng 1 nhưng $N^2=O$ có hạng 0.</div>`,
            say: "Kiến thức cho cách ba: bất đẳng thức hạng của tích. Hạng của X Y không vượt quá hạng của X và cũng không vượt quá hạng của Y, tức là không vượt quá số nhỏ nhất trong hai hạng. Bất đẳng thức này được chứng minh ở bài bổ sung x sáu. Chú ý hạng không nhân tính. Ví dụ ma trận N có dòng một là không, một và dòng hai là không, không có hạng một, nhưng N bình phương bằng ma trận không, có hạng không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Nhân ma trận khả nghịch giữ hạng", title: "Áp dụng mệnh đề §2.4 hai lần", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 1</span>Đặt $X=AP$. Dùng mệnh đề “nhân với ma trận khả nghịch không đổi hạng” cho $\operatorname{rank}(AP)$ rồi cho $\operatorname{rank}(P^{-1}X)$.</div>`,
            say: "Cách một: nhân với ma trận khả nghịch. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: nhóm tích thành P mũ trừ một nhân, mở ngoặc, A P, rồi áp dụng mệnh đề hai lần. Một lần cho ma trận P ở bên phải, một lần cho P mũ trừ một ở bên trái. Mỗi lần ghi rõ ma trận nào khả nghịch. Em cho mình hai phút.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Nhóm tích thành hai tầng:</span></div>$$P^{-1}AP=P^{-1}\,(AP)$$<div class="callout">Phép nhân ma trận có tính kết hợp (Ch. II) nên nhóm thế nào cũng được.</div>`,
            say: "Bước một: nhóm tích. Phép nhân ma trận có tính kết hợp, theo chương hai, nên P mũ trừ một A P bằng P mũ trừ một nhân, mở ngoặc, A P. Ta xử lý từng tầng: tầng trong là A nhân P, tầng ngoài là P mũ trừ một nhân kết quả. Mỗi tầng dùng đúng một lần mệnh đề về ma trận khả nghịch." },
          { html: R`<div class="step"><b class="n">2</b><span>Tầng trong: $P$ khả nghịch, đứng <b>bên phải</b> $A$:</span></div>$$\operatorname{rank}(AP)=\operatorname{rank}A=2$$<div class="callout">Vì $B=P$ khả nghịch ⇒ $\operatorname{Im}L_P=K^3$ ⇒ $L_A(K^3)=\operatorname{Im}L_A$.</div>`,
            say: "Bước hai: tầng trong. Ma trận P khả nghịch và đứng bên phải của A. Theo mệnh đề, hạng của A P bằng hạng của A, bằng hai. Lý do: L P là song ánh nên ảnh của nó là toàn bộ K ba, rồi L A của K ba chính là ảnh của L A, có số chiều bằng hạng của A. Vậy nhân thêm P bên phải không làm đổi hạng." },
          { html: R`<div class="step"><b class="n">3</b><span>Tầng ngoài: $P^{-1}$ khả nghịch (vì $(P^{-1})^{-1}=P$), đứng <b>bên trái</b>:</span></div>$$\operatorname{rank}\big(P^{-1}(AP)\big)=\operatorname{rank}(AP)=2$$<div class="callout">$L_{P^{-1}}$ song ánh ⇒ giữ số chiều của $\operatorname{Im}L_{AP}$.</div>`,
            say: "Bước ba: tầng ngoài. Ma trận P mũ trừ một cũng khả nghịch, vì nghịch đảo của nó chính là P. Nó đứng bên trái của A P. Theo mệnh đề, hạng của P mũ trừ một nhân A P bằng hạng của A P. Lý do: L của P mũ trừ một là song ánh, giữ nguyên số chiều của ảnh. Mà ở bước hai ta đã biết hạng của A P bằng hai." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 1</span>$$\operatorname{rank}(P^{-1}AP)=\operatorname{rank}(AP)=\operatorname{rank}A=2$$Ba dòng, mỗi dòng nêu rõ ma trận nào khả nghịch. Thời gian ≈ <b>1 phút</b>.</div>`,
            say: "Kết luận cách một: hạng của P mũ trừ một A P bằng hạng của A P bằng hạng của A, bằng hai. Khi viết bài thi, em ghi ba dòng này và nhớ nêu rõ: ở dòng thứ nhất P khả nghịch, ở dòng thứ hai P mũ trừ một khả nghịch. Thiếu lý do khả nghịch là mất điểm. Cách này mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Cùng ánh xạ, khác cơ sở", title: "$P^{-1}AP$ là ma trận của $L_A$ trong cơ sở là các cột của $P$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 2</span>Xét $f=L_A$ trên $K^3$. Hỏi: $P^{-1}AP$ là ma trận của $f$ trong cơ sở nào? Hạng của ma trận biểu diễn có phụ thuộc cơ sở không?</div>`,
            say: "Cách hai: cùng một ánh xạ, khác cơ sở. Em hãy dừng video và thử làm theo cách này trước. Xét ánh xạ f bằng L A trên K ba. Hãy tự hỏi: P mũ trừ một A P là ma trận của f trong cơ sở nào? Và hạng của ma trận biểu diễn một ánh xạ có phụ thuộc cơ sở hay không? Cách này rất ngắn, em chỉ cần một phút. Mình đợi một phút.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Xét $f=L_A:K^3\to K^3$. Trong cơ sở chính tắc $\mathcal B$, ma trận của $f$ chính là $A$:</span></div>$$M_{\mathcal B}^{\mathcal B}(L_A)=A$$`,
            say: "Bước một: xét ánh xạ f bằng L A từ K ba vào K ba. Trong cơ sở chính tắc B, ma trận của L A chính là A, vì cột thứ j của A là A nhân e j, tức là ảnh của vectơ cơ sở thứ j. Đây là điểm xuất phát: A là ma trận của f trong cơ sở chính tắc." },
          { html: R`<div class="step"><b class="n">2</b><span>$P$ khả nghịch ⇒ ba cột của $P$ độc lập tuyến tính ⇒ chúng tạo cơ sở $\mathcal C$ của $K^3$.</span></div><div class="callout">Mỗi ma trận khả nghịch $\leftrightarrow$ một cơ sở mới (các cột của nó).</div>`,
            say: "Bước hai: ma trận P khả nghịch nên hạng của P bằng ba, tức là ba cột của P độc lập tuyến tính. Ba vectơ độc lập trong không gian ba chiều tạo thành một cơ sở. Gọi cơ sở đó là C. Vậy mỗi ma trận khả nghịch tương ứng với một cơ sở mới, chính là các cột của nó, và P là ma trận chuyển từ cơ sở C sang cơ sở chính tắc." },
          { html: R`<div class="step"><b class="n">3</b><span>Công thức đổi cơ sở (Ch. IV §2.3):</span></div>$$M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$$<div class="callout">$P^{-1}AP$ là ma trận của <b>cùng</b> ánh xạ $f=L_A$, chỉ đổi cách viết tọa độ.</div>`,
            say: "Bước ba: áp dụng công thức đổi cơ sở của mục hai chấm ba. Ma trận của f trong cơ sở C bằng P mũ trừ một nhân A nhân P. Nghĩa là P mũ trừ một A P không phải một ma trận nào xa lạ, nó là ma trận của cùng ánh xạ f, chỉ khác là ta viết tọa độ theo cơ sở C thay vì cơ sở chính tắc." },
          { html: R`<div class="step"><b class="n">4</b><span>Hạng ma trận biểu diễn $=\dim\operatorname{Im}f$, <b>không phụ thuộc cơ sở</b> (Ch. IV §2.4):</span></div>$$\operatorname{rank}(P^{-1}AP)=\dim\operatorname{Im}L_A=\operatorname{rank}A=2$$`,
            say: "Bước bốn: theo mục hai chấm bốn, hạng của ma trận biểu diễn f trong cơ sở bất kỳ luôn bằng số chiều của ảnh của f, nên không phụ thuộc cơ sở. Do đó hạng của P mũ trừ một A P bằng số chiều của ảnh của L A, tức là hạng của A, bằng hai. Chỉ cần một câu lập luận, không cần viết bất kỳ phép nhân ma trận nào." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 2</span>$P^{-1}AP$ và $A$ cùng biểu diễn một ánh xạ ⇒ $\operatorname{rank}(P^{-1}AP)=2$. Thời gian ≈ <b>20 giây</b>.</div><div class="callout">Cùng lý lẽ: $\det$ và vết cũng không đổi (là đặc trưng của ánh xạ).</div>`,
            say: "Kết luận cách hai: P mũ trừ một A P và A cùng biểu diễn một ánh xạ nên có cùng hạng, bằng hai. Chỉ mất khoảng hai mươi giây. Cùng lý lẽ này giải thích vì sao định thức và vết cũng không đổi: chúng là đặc trưng của ánh xạ, không phụ thuộc cách chọn cơ sở. Đây là cách ngắn nhất và cũng dễ nhớ nhất, vì em hiểu bản chất chứ không chỉ nhớ công thức." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Bất đẳng thức hạng (bài x6)", title: "Kẹp hạng từ hai phía", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 3</span>Đặt $B=P^{-1}AP$. Chứng minh $\operatorname{rank}B\le\operatorname{rank}A$. Rồi viết $A$ theo $B$ để chứng minh chiều ngược lại.</div>`,
            say: "Cách ba: bất đẳng thức hạng. Em hãy dừng video và thử làm theo cách này trước. Đặt B bằng P mũ trừ một A P. Hãy chứng minh hạng của B không vượt quá hạng của A. Sau đó thử biểu diễn A theo B để chứng minh chiều ngược lại. Em cho mình một phút rưỡi. Xong thì bấm tiếp, thầy cùng em làm từng bước.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Chiều “$\le$”: dùng $\operatorname{rank}(XY)\le\min(\operatorname{rank}X,\operatorname{rank}Y)$ hai lần.</span></div>$$\operatorname{rank}(P^{-1}AP)\le\operatorname{rank}(P^{-1}A)\le\operatorname{rank}A=2$$`,
            say: "Bước một: chứng minh hạng của B nhỏ hơn hoặc bằng hạng của A. Lần thứ nhất, nhóm P mũ trừ một A rồi nhân với P, hạng không vượt quá hạng của thừa số bên trái là P mũ trừ một A. Lần thứ hai, P mũ trừ một nhân A có hạng không vượt quá hạng của A, bằng hai. Vậy hạng của B nhỏ hơn hoặc bằng hai." },
          { html: R`<div class="box warn"><span class="lbl">Chưa đủ!</span>Mới biết $\operatorname{rank}B\le2$, tức $\operatorname{rank}B\in\{0,1,2\}$. Cần thêm chiều ngược lại $\operatorname{rank}B\ge2$.</div>`,
            say: "Nhưng chưa đủ đâu. Mới biết hạng của B nhỏ hơn hoặc bằng hai, nghĩa là hạng của B có thể là không, một hoặc hai. Ta chưa loại được khả năng B có hạng nhỏ hơn hai. Cần thêm chiều ngược lại: hạng của B lớn hơn hoặc bằng hai. Đây là chỗ nhiều bạn bỏ sót, chỉ chứng minh một chiều rồi kết luận." },
          { html: R`<div class="step"><b class="n">2</b><span>Biểu diễn $A$ qua $B$: nhân $P$ bên trái, $P^{-1}$ bên phải của $B$:</span></div>$$P\,B\,P^{-1}=P\,(P^{-1}AP)\,P^{-1}=(PP^{-1})\,A\,(PP^{-1})=A$$`,
            say: "Bước hai: biểu diễn A qua B. Lấy P nhân B nhân P mũ trừ một. Thay B bằng P mũ trừ một A P. Dùng tính kết hợp, P nhân P mũ trừ một bằng ma trận đơn vị, và P mũ trừ một nhân P cũng bằng ma trận đơn vị. Còn lại đúng A. Vậy A bằng P B P mũ trừ một, hay nói cách khác A cũng là tích của ba ma trận trong đó B ở giữa." },
          { html: R`<div class="step"><b class="n">3</b><span>Chiều “$\ge$”: áp dụng bất đẳng thức cho $A=P\,B\,P^{-1}$:</span></div>$$2=\operatorname{rank}A\le\operatorname{rank}(BP^{-1})\le\operatorname{rank}B$$`,
            say: "Bước ba: áp dụng bất đẳng thức hạng cho A bằng P nhân, mở ngoặc, B P mũ trừ một. Hạng của A không vượt quá hạng của B P mũ trừ một, và hạng này lại không vượt quá hạng của B. Vậy hai bằng hạng của A nhỏ hơn hoặc bằng hạng của B. Ta được chiều ngược lại: hạng của B lớn hơn hoặc bằng hai." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 3</span>$\operatorname{rank}B\le2$ và $\operatorname{rank}B\ge2$ ⇒ $\operatorname{rank}(P^{-1}AP)=2$. Thời gian ≈ <b>1 phút</b>.</div><div class="callout">Cách này không cần nói đến ánh xạ hay cơ sở, chỉ cần bất đẳng thức hạng của bài x6.</div>`,
            say: "Kết luận cách ba: hạng của B vừa nhỏ hơn hoặc bằng hai, vừa lớn hơn hoặc bằng hai, nên bằng đúng hai. Cách này mất khoảng một phút. Ưu điểm là chỉ cần bất đẳng thức hạng của bài x sáu, không cần nói đến ánh xạ hay cơ sở. Nhược điểm là phải chứng minh hai chiều, và phải nhớ biểu diễn A qua B." }
        ]}
      ]},

      /* ================= MINH HỌA SỐ ================= */
      { sec: "Minh họa bằng ví dụ số", title: "Kiểm chứng: hạng, định thức, vết không đổi", scenes: [
        { title: "Ví dụ số trong giáo trình (Bài 10)", kind: "practice", steps: [
          { html: R`<div class="box ex"><span class="lbl">Ví dụ số (cùng ma trận Bài 10)</span>$$A=\begin{pmatrix}1&1&0\\1&1&1\\0&0&1\end{pmatrix},\qquad P=\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$$$\operatorname{rank}A=2$: dòng 2 trừ dòng 1 ra $(0,0,1)$ = dòng 3 ⇒ chỉ 2 dòng độc lập.</div>`,
            say: "Để em tin vào kết quả, thầy minh họa bằng một ví dụ số trong giáo trình. Ma trận A có dòng một là một, một, không, dòng hai là một, một, một, dòng ba là không, không, một. Lấy dòng hai trừ dòng một được không, không, một, trùng với dòng ba. Vậy chỉ có hai dòng độc lập, hạng của A bằng hai. Ma trận P có các cột là một, một, không; không, một, một; và một, không, một." },
          { html: R`<div class="step"><b class="n">1</b><span>Tính $AP$ (dòng của $A$ nhân cột của $P$):</span></div>$$AP=\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}$$`,
            say: "Bước một: tính A nhân P bằng cách lấy từng dòng của A nhân với từng cột của P. Dòng một của A nhân ba cột của P cho hai, một, một. Dòng hai cho hai, hai, hai. Dòng ba của A là không, không, một nên chỉ lấy dòng thứ ba của P, cho không, một, một. Vậy A P là ma trận hai, một, một; hai, hai, hai; không, một, một." },
          { html: R`<div class="step"><b class="n">2</b><span>Ma trận của $L_A$ trong cơ sở $\mathcal C$ (giáo trình, Bài 10):</span></div>$$B=P^{-1}AP=\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$$<div class="callout">Hai dòng khác 0, đã bậc thang ⇒ $\operatorname{rank}B=2$ ✓.</div>`,
            say: "Bước hai: ma trận B bằng P mũ trừ một A P được giáo trình cho ở Bài mười, là hai, một, một; không, một, một; không, không, không. Ma trận này đã ở dạng bậc thang với hai dòng khác không, nên hạng bằng hai. Đúng bằng hạng của A, khớp với kết luận lý thuyết của ba cách." },
          { html: R`<div class="step"><b class="n">3</b><span>Kiểm tra $B=P^{-1}AP$ mà <b>không cần tìm $P^{-1}$</b>: nhân $P$ với $B$ phải ra $AP$.</span></div>$$PB=\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}=AP\ \checkmark$$`,
            say: "Bước ba: kiểm tra B có đúng là P mũ trừ một A P hay không mà khỏi tính P mũ trừ một. Mẹo: nhân hai vế của B bằng P mũ trừ một A P với P ở bên trái, ta được P B bằng A P. Tính P nhân B: dòng một của P là một, không, một nhân các cột của B cho hai, một, một. Dòng hai cho hai, hai, hai. Dòng ba cho không, một, một. Đúng bằng A P." },
          { html: R`<table class="mini"><tr><td></td><td>$A$</td><td>$P^{-1}AP$</td></tr><tr><td>Hạng</td><td>2</td><td>2</td></tr><tr><td>Định thức</td><td>0</td><td>0</td></tr><tr><td>Vết</td><td>$1+1+1=3$</td><td>$2+1+0=3$</td></tr></table><div class="callout">Ba đại lượng <b>bất biến</b>, còn các phần tử thì khác hẳn.</div>`,
            say: "Bước bốn: so sánh các bất biến. Hạng của A bằng hai, hạng của B bằng hai. Định thức của A bằng không, vì hạng nhỏ hơn ba, và định thức của B cũng bằng không vì có dòng cuối toàn không. Vết của A là một cộng một cộng một bằng ba. Vết của B là hai cộng một cộng không cũng bằng ba. Ba đại lượng giống nhau, trong khi các phần tử của hai ma trận khác hẳn nhau." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td>Chương</td><td>Thời gian</td><td>Khi nào dùng</td></tr><tr><td>① Nhân khả nghịch</td><td>IV §2.4</td><td>≈ 1 phút</td><td>Cần chứng minh chặt</td></tr><tr><td>② Đổi cơ sở</td><td>IV §2.3</td><td>≈ 20 giây</td><td>$P^{-1}AP$</td></tr><tr><td>③ Bất đẳng thức</td><td>bài x6</td><td>≈ 1 phút</td><td>Không có $P^{-1}AP$</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, nhân với ma trận khả nghịch, khoảng một phút, dùng khi cần một chứng minh chặt chẽ bằng đại số. Cách hai, đổi cơ sở, chỉ khoảng hai mươi giây, dùng khi biểu thức đúng dạng P mũ trừ một A P. Cách ba, bất đẳng thức hạng, khoảng một phút, dùng cho các tích tổng quát hơn, khi không có dạng P mũ trừ một A P. Cách hai là nhanh nhất cho bài này." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 2</b>: một câu là xong — “$P^{-1}AP$ là ma trận của cùng $L_A$ trong cơ sở là các cột của $P$, mà hạng không phụ thuộc cơ sở”.<br>Nếu giám khảo muốn chặt hơn, thêm <b>Cách 1</b> ba dòng.</div>`,
            say: "Cách tối ưu khi thi: cách hai. Chỉ cần viết một câu: P mũ trừ một A P là ma trận của cùng ánh xạ L A trong cơ sở là các cột của P, mà hạng không phụ thuộc cơ sở nên bằng hạng của A, bằng hai. Dễ nhớ vì hiểu bản chất. Nếu muốn chắc điểm, em thêm ba dòng của cách một. Hai cách này bổ sung cho nhau, một cách là ý nghĩa, một cách là tính toán." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung cho bài tương tự</span>• Tích có ma trận <b>khả nghịch</b> ở hai bên ($P^{-1}AP$, $PAQ$) ⇒ hạng <b>không đổi</b> (Cách 1/2).<br>• Tích với ma trận <b>không khả nghịch</b> ⇒ chỉ có $\operatorname{rank}AB\le\min$ (Cách 3).<br>• Ma trận cho bằng số ⇒ nhân ra rồi khử Gauss.</div>`,
            say: "Quy tắc chung cho bài tương tự. Một: nếu hai bên của A đều là ma trận khả nghịch, như P mũ trừ một A P hay P A Q, thì hạng không đổi. Hai: nếu nhân với ma trận không khả nghịch thì chỉ có bất đẳng thức, hạng của tích không vượt quá số nhỏ hơn trong hai hạng, và không thể kết luận bằng. Ba: nếu đề cho ma trận bằng số thì nhân ra rồi khử Gauss để đếm dòng khác không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, cách thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo 1 — nhìn nhanh</span>Gặp $P^{-1}AP$ (hoặc $PAP^{-1}$) ⇒ nghĩ ngay <b>“đổi cơ sở”</b> ⇒ hạng, định thức, vết <b>không đổi</b>.</div><div class="box pf"><span class="lbl">Mẹo 2 — thử lại 10 giây</span>Thử $P=I$ (khả nghịch): $P^{-1}AP=A$, hạng $2$ ✓. Đáp số phải đúng cả trường hợp đặc biệt này.</div>`,
            say: "Mẹo thứ nhất để nhìn nhanh: gặp P mũ trừ một A P, hoặc P A P mũ trừ một, em nghĩ ngay đến đổi cơ sở, và nhớ ba đại lượng không đổi là hạng, định thức, vết. Mẹo thứ hai để thử lại trong mười giây: chọn P bằng ma trận đơn vị, vì ma trận đơn vị khả nghịch. Khi đó P mũ trừ một A P chính là A, hạng hai. Đáp số của em phải đúng cả trong trường hợp đặc biệt này." },
          { html: R`<div class="box bad"><span class="lbl">Lỗi hay gặp</span>① Trả lời <b>3</b> vì thấy ma trận $3\times3$ (hạng $\neq$ cỡ).<br>② Dùng “nhân khả nghịch giữ hạng” cho ma trận <b>không</b> khả nghịch: $N^2$ hạng 0 còn $N$ hạng 1.<br>③ Viết $\operatorname{rank}(AB)=\operatorname{rank}A\cdot\operatorname{rank}B$ (hạng không nhân tính).<br>④ Chỉ chứng minh $\le$, quên $\ge$ (Cách 3).</div>`,
            say: "Bốn lỗi hay gặp. Một: trả lời ba vì thấy ma trận cỡ ba nhân ba, quên rằng hạng của A là hai. Hai: dùng mệnh đề nhân khả nghịch giữ hạng cho ma trận không khả nghịch. Ví dụ ma trận N có hạng một nhưng N bình phương bằng không có hạng không. Ba: viết hạng của A B bằng tích các hạng, sai vì hạng không nhân tính. Bốn: ở cách ba chỉ chứng minh một chiều nhỏ hơn hoặc bằng rồi kết luận." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và ba điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>$$\operatorname{rank}(P^{-1}AP)=\operatorname{rank}(AP)=\operatorname{rank}A=2$$$P$ và $P^{-1}$ khả nghịch nên không làm đổi hạng; $P^{-1}AP$ là $A$ trong một cơ sở khác.</div>`,
            say: "Tổng kết đáp số. Hạng của P mũ trừ một A P bằng hạng của A P, bằng hạng của A, và bằng hai. Lý do: P và P mũ trừ một khả nghịch nên nhân vào hai bên không làm đổi hạng. Hay nói theo bản chất: P mũ trừ một A P là ma trận của cùng một ánh xạ, chỉ đổi cơ sở, nên có cùng hạng với A." },
          { html: R`<div class="box sum"><span class="lbl">Ba điều cần nhớ</span>① Nhân với ma trận <b>khả nghịch</b> (bên nào cũng được) <b>không đổi hạng</b>.<br>② $P^{-1}AP$ = cùng ánh xạ, khác cơ sở ⇒ hạng, $\det$, vết <b>bất biến</b>.<br>③ Tích tổng quát: $\operatorname{rank}AB\le\min(\operatorname{rank}A,\operatorname{rank}B)$ — chỉ là $\le$, không phải $=$.</div>`,
            say: "Ba điều cần nhớ. Một: nhân với ma trận khả nghịch, ở bên nào cũng được, không làm đổi hạng. Hai: P mũ trừ một A P là cùng một ánh xạ trong cơ sở khác, nên hạng, định thức và vết đều không đổi. Ba: với tích tổng quát chỉ có bất đẳng thức, hạng của A B nhỏ hơn hoặc bằng số nhỏ hơn trong hai hạng, không phải dấu bằng. Chúc em làm tốt dạng bài này. Hẹn gặp em ở video tiếp theo, bài x sáu, chứng minh bất đẳng thức đó." }
        ]}
      ]}
    ]
  };
})();
