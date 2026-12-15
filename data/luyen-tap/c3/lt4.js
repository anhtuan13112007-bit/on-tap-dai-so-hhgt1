/* Video giải bài — Chương 3, lt4: Bài tập trong lý thuyết — tr. 46 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/lt4"] = {
    id: "g-lt4", title: "Bài tập lý thuyết tr. 46 — chứng minh các cơ sở chính tắc của Kn, Kn[X] và K[X]", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập lý thuyết — tr. 46</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh các hệ sau là cơ sở:<br>a) cơ sở chính tắc $e_1,\dots,e_n$ của $K^n$;<br>b) $\{1,X,\dots,X^n\}$ của $K_n[X]$;<br>c) $\{1,X,X^2,\dots\}$ của $K[X]$.</div>`,
            say: "Chào em. Đây là video bài tập trong phần lý thuyết, trang bốn mươi sáu, chương ba. Đề bảo chứng minh ba hệ là cơ sở. Ý a: cơ sở chính tắc e một đến e n của K mũ n. Ý b: hệ một, X, đến X mũ n của không gian đa thức bậc không quá n. Ý c: hệ vô hạn một, X, X bình, và cứ thế, của không gian tất cả các đa thức." },
          { html: R`<div class="chips"><span class="chip c1">Cơ sở $=$ hệ sinh $+$ ĐLTT</span><span class="chip c2">a), b): hệ <b>hữu hạn</b></span><span class="chip c3">c): hệ <b>vô hạn</b></span></div><div class="callout">Ý c) là chỗ dễ viết sai: không có “tổng vô hạn”, và “ĐLTT” của hệ vô hạn có nghĩa riêng.</div>`,
            say: "Thầy gạch chân. Một: chứng minh là cơ sở nghĩa là chứng minh hai điều, hệ sinh và độc lập tuyến tính. Hai: ý a và b có hệ hữu hạn, làm theo cùng một mẫu. Ba: ý c có hệ vô hạn, và đây là chỗ dễ viết sai: đa thức chỉ là tổng hữu hạn, và độc lập tuyến tính của hệ vô hạn có định nghĩa riêng. Thầy sẽ nói kỹ phần này." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Bài lý thuyết một hướng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: chứng minh là cơ sở</span><span class="chip c2">Chương 3 §2.1–2.2</span><span class="chip c3">Bài chứng minh, không có số</span></div><div class="callout">Hệ <b>chưa biết số chiều</b> (hoặc vô hạn) ⇒ phải chứng minh <b>hệ sinh + ĐLTT</b> trực tiếp.</div>`,
            say: "Nhận diện. Bài này thuộc dạng tám, nhưng là phiên bản lý thuyết thuần túy: không có số liệu, chỉ có chứng minh. Vì ở ý c hệ vô hạn nên không thể dùng số chiều, ở ý a và b thì giáo trình cũng đang dùng chính các hệ này để định nghĩa số chiều. Cho nên ta phải chứng minh trực tiếp hệ sinh và độc lập tuyến tính." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hệ sinh rồi ĐLTT — định nghĩa, Ch. III §2.1–2.2</span></div><div class="chips"><span class="chip c2">Cách 2: tiêu chuẩn biểu diễn duy nhất — Ch. III §2.5</span></div><div class="box warn"><span class="lbl">Lưu ý</span>Đây là bài lý thuyết một hướng: có <b>hai cách trình bày</b>, không phải nhiều cách giải.</div>`,
            say: "Bài này chỉ có hai cách trình bày, vì là bài lý thuyết một hướng. Cách một: dùng thẳng định nghĩa, chứng minh hệ sinh rồi chứng minh độc lập. Cách hai: dùng tiêu chuẩn ở mục hai chấm năm, hệ là cơ sở khi và chỉ khi mỗi vector biểu diễn được một cách duy nhất, nên một lập luận thay cho hai. Thầy sẽ không bịa thêm cách nào khác." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại định nghĩa, ghi rõ mục", scenes: [
        { title: "Hệ sinh, ĐLTT, hệ vô hạn, biểu diễn duy nhất", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.1 — hệ sinh</span>$A$ sinh ra $V$ nếu mọi $x\in V$ là một <b>tổ hợp tuyến tính (hữu hạn)</b> của các phần tử của $A$, tức $L(A)=V$.</div><div class="box def"><span class="lbl">Ch. III §2.2 — ĐLTT</span>$e_1,\dots,e_n$ ĐLTT nếu $\sum x_ie_i=O\Rightarrow$ mọi $x_i=0$.</div>`,
            say: "Lý thuyết thứ nhất, định nghĩa. Mục hai chấm một: một hệ sinh ra không gian V nếu mọi vector của V là một tổ hợp tuyến tính, nhớ là tổ hợp hữu hạn, của các phần tử trong hệ. Mục hai chấm hai: hệ e một đến e n độc lập tuyến tính nếu từ tổng x i nhân e i bằng vector không suy ra mọi x i bằng không. Cơ sở là hệ vừa sinh vừa độc lập." },
          { html: R`<div class="box thm"><span class="lbl">Hệ vô hạn (Ch. III §1.3, §2.2)</span>$L(A)$ = tập các tổ hợp tuyến tính <b>hữu hạn</b>. Hệ vô hạn là ĐLTT nếu <b>mọi hệ con hữu hạn</b> của nó ĐLTT.</div>`,
            say: "Lý thuyết thứ hai, dành cho hệ vô hạn như ý c. Không gian sinh L của A, với A vô hạn, vẫn là tập các tổ hợp tuyến tính hữu hạn, mục một chấm ba. Và một hệ vô hạn gọi là độc lập tuyến tính nếu mọi hệ con hữu hạn của nó độc lập tuyến tính. Em phải thuộc câu này để làm ý c." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.1 · Ch. III §2.5</span>• Đa thức $0\iff$ mọi hệ số bằng $0$ (đồng nhất hệ số).<br>• $\{e_i\}$ là cơ sở $\iff$ mỗi vector biểu diễn <b>duy nhất</b> thành tổ hợp tuyến tính.</div>`,
            say: "Lý thuyết thứ ba. Chương không, mục ba chấm một: một đa thức bằng đa thức không khi và chỉ khi mọi hệ số của nó bằng không, hai đa thức bằng nhau khi và chỉ khi hệ số cùng bậc bằng nhau. Mục hai chấm năm chương ba: một hệ là cơ sở khi và chỉ khi mỗi vector của không gian viết được một cách duy nhất thành tổ hợp tuyến tính của hệ. Đó là công cụ của cách hai." }
        ]}
      ]},

      /* ================= CÁCH 1 — Ý A ================= */
      { sec: "Cách 1 — Ý a) cơ sở chính tắc của Kⁿ", title: "Hệ sinh rồi ĐLTT (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $e_i=(0,\dots,1,\dots,0)$ ($1$ ở vị trí $i$): viết $x=(x_1,\dots,x_n)$ theo $e_i$; rồi giải $\sum x_ie_i=O$.</div>`,
            say: "Cách một, ý a. Em hãy dừng video và thử làm theo cách này trước. Với e i là vector có số một ở vị trí thứ i và các vị trí khác bằng không: viết vector x bằng x một, đến x n theo các e i để chứng minh hệ sinh; rồi giải tổng x i nhân e i bằng vector không để chứng minh độc lập.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Hệ sinh</b>: mọi $x=(x_1,\dots,x_n)\in K^n$ viết được</span></div>$$x=x_1e_1+x_2e_2+\cdots+x_ne_n$$`,
            say: "Hệ sinh. Lấy một vector x bất kỳ trong K mũ n, có tọa độ x một, x hai, đến x n. Khi đó x bằng x một nhân e một, cộng x hai nhân e hai, đến cộng x n nhân e n. Vì nhân x i với e i chỉ giữ lại tọa độ thứ i, còn các tọa độ khác bằng không. Vậy x là tổ hợp tuyến tính của hệ, hệ sinh ra K mũ n." },
          { html: R`<div class="step"><b class="n">2</b><span><b>ĐLTT</b>: $\ x_1e_1+\cdots+x_ne_n=O$</span></div>$$(x_1,\dots,x_n)=(0,\dots,0)\iff x_1=\cdots=x_n=0$$<div class="box sum"><span class="lbl">Kết luận a)</span>Hệ sinh $+$ ĐLTT ⇒ <b>cơ sở</b> (và $\dim K^n=n$).</div>`,
            say: "Độc lập. Giả sử tổng x một e một đến x n e n bằng vector không. Theo công thức ở trên, vế trái chính là vector có tọa độ x một, đến x n. Vector này bằng vector không khi và chỉ khi mọi tọa độ bằng không, tức x một bằng đến bằng x n bằng không. Vậy hệ độc lập. Hệ sinh và độc lập nên là cơ sở, và có n phần tử nên số chiều của K mũ n bằng n." }
        ]}
      ]},

      /* ================= CÁCH 1 — Ý B ================= */
      { sec: "Cách 1 — Ý b) hệ {1, X, …, Xⁿ}", title: "Hệ sinh rồi ĐLTT (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $p\in K_n[X]$ theo hệ; rồi dùng “đa thức $0\iff$ mọi hệ số $0$” để chứng minh ĐLTT.</div>`,
            say: "Cách một, ý b. Em hãy dừng video và thử làm theo cách này trước. Viết một đa thức p bất kỳ trong không gian đa thức bậc không quá n theo hệ một, X, đến X mũ n để chứng minh hệ sinh; rồi dùng điều đa thức không có mọi hệ số bằng không để chứng minh độc lập.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Hệ sinh</b>: mọi $p\in K_n[X]$ có dạng</span></div>$$p=a_0\cdot1+a_1X+\cdots+a_nX^n$$`,
            say: "Hệ sinh. Một đa thức p bất kỳ có bậc không quá n thì có dạng a không cộng a một X, đến cộng a n X mũ n, với các hệ số a k thuộc K, có thể có hệ số bằng không. Đó chính là một tổ hợp tuyến tính của một, X, đến X mũ n với hệ số a không đến a n. Vậy hệ sinh ra K n của X." },
          { html: R`<div class="step"><b class="n">2</b><span><b>ĐLTT</b>: $\ a_0+a_1X+\cdots+a_nX^n=0$ (đa thức $0$)</span></div><div class="step"><b class="n">3</b><span>Đồng nhất hệ số (Ch. 0 §3.1) ⇒ $a_0=a_1=\cdots=a_n=0$.</span></div><div class="box sum"><span class="lbl">Kết luận b)</span>Cơ sở; $n+1$ phần tử ⇒ $\dim K_n[X]=n+1$.</div>`,
            say: "Độc lập. Giả sử tổ hợp a không cộng a một X, đến a n X mũ n bằng đa thức không. Theo chương không, mục ba chấm một, hai đa thức bằng nhau thì các hệ số cùng bậc bằng nhau. Đa thức không có mọi hệ số bằng không, nên a không bằng a một bằng đến bằng a n bằng không. Hệ độc lập. Vậy là cơ sở, có n cộng một phần tử, nên số chiều của K n của X là n cộng một." }
        ]}
      ]},

      /* ================= CÁCH 1 — Ý C ================= */
      { sec: "Cách 1 — Ý c) hệ vô hạn {1, X, X², …}", title: "Hệ vô hạn: mọi hệ con hữu hạn ĐLTT (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng minh hệ sinh (chú ý: mọi đa thức là tổng <b>hữu hạn</b>). Rồi chứng minh <b>mọi hệ con hữu hạn</b> $X^{k_1},\dots,X^{k_r}$ ĐLTT.</div>`,
            say: "Cách một, ý c, hệ vô hạn. Em hãy dừng video và thử làm theo cách này trước. Chứng minh hệ sinh, chú ý rằng mọi đa thức là một tổng hữu hạn. Rồi chứng minh độc lập tuyến tính theo nghĩa của hệ vô hạn: mọi hệ con hữu hạn, gồm các lũy thừa X mũ k một, đến X mũ k r, đều độc lập.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Hệ sinh</b>: mọi $p\in K[X]$ có bậc $d$ nào đó, nên là tổng <b>hữu hạn</b></span></div>$$p=a_0+a_1X+\cdots+a_dX^d$$`,
            say: "Hệ sinh. Mọi đa thức p trong K của X đều có một bậc d nào đó, nên p là tổng hữu hạn a không cộng a một X, đến a d X mũ d. Đây là một tổ hợp tuyến tính hữu hạn của các phần tử một, X, đến X mũ d của hệ. Theo định nghĩa ở mục một chấm ba cho hệ vô hạn, hệ sinh ra K của X. Lưu ý: không viết tổng vô hạn." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy hệ con hữu hạn bất kỳ $X^{k_1},\dots,X^{k_r}$ ($k_1\lt\cdots\lt k_r$).</span></div><div class="step"><b class="n">3</b><span>$c_1X^{k_1}+\cdots+c_rX^{k_r}=0$ ⇒ (đồng nhất hệ số, các mũ khác nhau) $c_1=\cdots=c_r=0$.</span></div>`,
            say: "Độc lập. Lấy một hệ con hữu hạn bất kỳ gồm r lũy thừa với các số mũ khác nhau đôi một. Giả sử tổ hợp c một X mũ k một, đến c r X mũ k r bằng đa thức không. Vì các số mũ đôi một khác nhau, nên đây chính là một đa thức với các hệ số c một đến c r nằm ở các bậc khác nhau. Đồng nhất hệ số với đa thức không, ta được mọi c bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận c)</span>Mọi hệ con hữu hạn ĐLTT ⇒ hệ vô hạn ĐLTT. Hệ sinh $+$ ĐLTT ⇒ <b>cơ sở</b> của $K[X]$ (nên $K[X]$ <b>vô hạn chiều</b>, Bài lt3).</div>`,
            say: "Kết luận ý c. Mọi hệ con hữu hạn độc lập, nên theo định nghĩa hệ vô hạn là độc lập. Hệ sinh và độc lập nên là cơ sở của K của X. Vì cơ sở có vô hạn phần tử, nên K của X là không gian vô hạn chiều, đúng như bài lý thuyết trang bốn mươi lăm đã chứng minh. Cách một giải trọn ba ý trong khoảng bốn phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tiêu chuẩn biểu diễn duy nhất", title: "Một lập luận thay cho hai (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng: hệ là cơ sở $\iff$ mỗi vector viết <b>duy nhất</b> thành tổ hợp tuyến tính. Chứng minh cho a), b), c) bằng một lập luận.</div>`,
            say: "Cách hai, tiêu chuẩn biểu diễn duy nhất. Em hãy dừng video và thử làm theo cách này trước. Dùng tiêu chuẩn: hệ là cơ sở khi và chỉ khi mỗi vector viết được một cách duy nhất thành tổ hợp tuyến tính của hệ. Chứng minh cho cả ba ý bằng cùng một lập luận: giả sử có hai cách viết rồi so sánh.", wait: 90 },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.5</span>Hệ $A$ là cơ sở $\iff$ mỗi $x\in V$ có <b>đúng một</b> cách viết $x=\sum c_ie_i$ (tồn tại $\Rightarrow$ sinh; duy nhất $\Rightarrow$ ĐLTT).</div>`,
            say: "Tiêu chuẩn ở mục hai chấm năm: tồn tại cách viết nghĩa là hệ sinh, và duy nhất nghĩa là hệ độc lập. Gộp lại, hệ là cơ sở khi và chỉ khi mỗi vector có đúng một cách viết. Ta sẽ chứng minh cho từng ý có đúng một cách viết." },
          { html: R`<div class="step"><b class="n">1</b><span>a) $x=(x_1,\dots,x_n)=\sum c_ie_i=(c_1,\dots,c_n)$ ⇒ <b>buộc</b> $c_i=x_i$.</span></div><div class="step"><b class="n">2</b><span>b) $p=\sum c_kX^k$ ⇒ đồng nhất hệ số: <b>buộc</b> $c_k$ = hệ số của $X^k$ trong $p$.</span></div>`,
            say: "Ý a: viết x bằng tổng c i nhân e i thì vế phải là vector có tọa độ c một đến c n, so với tọa độ x một đến x n của x, buộc c i bằng x i. Cách viết tồn tại và duy nhất. Ý b: viết p bằng tổng c k X mũ k, đồng nhất hệ số hai vế, buộc c k bằng đúng hệ số của X mũ k trong p. Cũng tồn tại và duy nhất." },
          { html: R`<div class="step"><b class="n">3</b><span>c) Mọi $p\in K[X]$ viết duy nhất là tổ hợp <b>hữu hạn</b> các $X^k$ (các hệ số khác $0$ xác định duy nhất).</span></div><div class="box sum"><span class="lbl">Kết luận Cách 2</span>Cả ba ý: mỗi vector có đúng một cách viết ⇒ cơ sở. Một lập luận thay cho hai. ≈ 3 phút.</div>`,
            say: "Ý c: mỗi đa thức viết được một cách duy nhất thành tổ hợp hữu hạn của các lũy thừa X mũ k, vì các hệ số khác không được xác định duy nhất theo đồng nhất hệ số, còn các hệ số còn lại bằng không. Kết luận: ở cả ba ý mỗi vector có đúng một cách viết, nên hệ là cơ sở. Cách hai gọn hơn vì một lập luận thay cho hai, nhưng cần nắm vững tiêu chuẩn mục hai chấm năm." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 hệ sinh + ĐLTT</td><td>Ch. III §2.1–2.2</td><td>≈ 4 phút</td><td>🏆 bài lý thuyết</td></tr><tr><td>2 biểu diễn duy nhất</td><td>Ch. III §2.5</td><td>≈ 3 phút</td><td>Gọn, một lập luận</td></tr></table>`,
            say: "Bảng so sánh. Cách một, hệ sinh và độc lập, khoảng bốn phút, dùng định nghĩa ở mục hai chấm một và hai chấm hai. Cách hai, biểu diễn duy nhất, khoảng ba phút, dùng mục hai chấm năm. Hai cách chênh lệch ít về thời gian, vì bài chỉ có hai cách trình bày chứ không có hướng giải khác." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>, mỗi ý 2 dòng. Ý c) phải nói rõ: hệ vô hạn ĐLTT $\iff$ <b>mọi hệ con hữu hạn</b> ĐLTT.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Bài “chứng minh là cơ sở” chưa biết $\dim$: <b>sinh + ĐLTT</b> từ định nghĩa, ghi rõ từng vế.</div>`,
            say: "Cho bài này, trình bày cách một vì nó theo sát định nghĩa nên giám khảo dễ chấm, mỗi ý khoảng hai dòng. Ở ý c nhớ nói rõ hệ vô hạn độc lập nghĩa là mọi hệ con hữu hạn độc lập. Quy tắc chung: gặp bài chứng minh một hệ là cơ sở mà chưa biết số chiều, hãy chứng minh hệ sinh và độc lập tuyến tính từ định nghĩa, ghi rõ từng vế." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo</span>Đây là các <b>cơ sở chính tắc</b>: nhớ chúng để đọc <b>tọa độ ngay</b> trong mọi bài sau: tọa độ của $x\in K^n$ chính là $(x_1,\dots,x_n)$; của $p$ là các hệ số $a_0,\dots,a_n$.</div>`,
            say: "Mẹo thứ nhất. Đây là các cơ sở chính tắc, em hãy nhớ kỹ, vì trong mọi bài sau bạn sẽ đọc tọa độ ngay từ chúng. Tọa độ của một vector x trong K mũ n theo cơ sở chính tắc chính là các tọa độ x một đến x n. Tọa độ của đa thức theo cơ sở một, X, đến X mũ n chính là các hệ số a không đến a n, theo thứ tự tăng dần của bậc." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy ý c)</span>Không viết tổng vô hạn $\sum_{k=0}^{\infty}a_kX^k$: một đa thức chỉ có <b>hữu hạn</b> hệ số khác $0$. Đó là <b>chuỗi lũy thừa</b>, không phải đa thức.</div>`,
            say: "Bẫy ở ý c. Đừng viết đa thức dưới dạng tổng vô hạn, a k X mũ k với k chạy đến vô cực. Một đa thức chỉ có hữu hạn hệ số khác không. Tổng vô hạn là chuỗi lũy thừa, thuộc môn Giải tích, không phải phần tử của không gian đa thức. Viết tổng vô hạn là sai khái niệm và bị trừ điểm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khác</span>• Chỉ chứng minh <b>một trong hai</b> điều (sinh hoặc ĐLTT).<br>• Ý b) có <b>$n+1$</b> phần tử (không phải $n$).<br>• Ý c) vô hạn ⇒ không so được với số chiều.</div>`,
            say: "Các bẫy còn lại. Một: chỉ chứng minh một trong hai điều, hệ sinh hoặc độc lập, thiếu nửa bài. Hai: ở ý b hệ có n cộng một phần tử, vì có thêm đa thức hằng số một, đừng đếm thành n. Ba: ở ý c hệ vô hạn nên không thể so sánh với số chiều, phải chứng minh trực tiếp hệ sinh và độc lập." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài tập tr. 46", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>a) $e_1,\dots,e_n$ cơ sở của $K^n$. b) $\{1,\dots,X^n\}$ cơ sở của $K_n[X]$ ($\dim=n+1$). c) $\{1,X,X^2,\dots\}$ cơ sở của $K[X]$ (vô hạn chiều).</div><div class="chips"><span class="chip c1">Sinh: viết thành tổ hợp</span><span class="chip c2">ĐLTT: tổng $=0\Rightarrow$ hệ số $0$</span><span class="chip c3">Hệ vô hạn: hệ con hữu hạn</span></div>`,
            say: "Tóm tắt bài. Ý a: cơ sở chính tắc của K mũ n. Ý b: một, X, đến X mũ n là cơ sở của K n của X, số chiều n cộng một. Ý c: một, X, X bình, và cứ thế là cơ sở của K của X, và không gian này vô hạn chiều. Phương pháp chung: chứng minh hệ sinh bằng cách viết vector thành tổ hợp tuyến tính, độc lập bằng cách cho tổng bằng không rồi suy ra mọi hệ số bằng không, và với hệ vô hạn thì xét mọi hệ con hữu hạn." },
          { html: R`<div class="callout">🎯 Đề thi: ghi rõ hai vế <b>sinh</b> và <b>ĐLTT</b> · đồng nhất hệ số cho đa thức · hệ vô hạn: mọi hệ con hữu hạn · không viết tổng vô hạn.</div>`,
            say: "Chiến lược thi. Ghi rõ hai vế: hệ sinh và độc lập tuyến tính. Với đa thức dùng đồng nhất hệ số. Với hệ vô hạn nói rõ mọi hệ con hữu hạn độc lập, và không viết tổng vô hạn. Em hãy tự viết lại lời giải ba ý, mỗi ý hai dòng, rồi đối chiếu với video." }
        ]}
      ]}
    ]
  };
})();
