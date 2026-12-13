/* Video giải bài — Chương 4, d6: Dạng 6 — ví dụ mẫu (đơn ánh, toàn ánh, đẳng cấu — định lý số chiều; mệnh đề đúng/sai) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d6"] = {
    id: "g-d6", title: "Dạng 6 — Đơn ánh, toàn ánh, đẳng cấu: dùng định lý số chiều (ví dụ Bài 13)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ mẫu — Dạng 6 (Bài 13)</span>$f:\mathbb R_3[X]\to\mathbb R_2[X]$, $f(P)=P(X+h)-P(X+k)$, $h\neq k$.<br>Chứng minh $f$ <b>toàn ánh</b> và tìm $\operatorname{Ker}f$.</div>`,
            say: "Chào em, hôm nay thầy và em học dạng bài thứ sáu của chương bốn: đơn ánh, toàn ánh, đẳng cấu, và công cụ chính là định lý số chiều. Ví dụ mẫu là Bài mười ba. Cho ánh xạ f từ R ba X vào R hai X, f của P bằng P của X cộng h trừ P của X cộng k, với h khác k. Hãy chứng minh f toàn ánh và tìm nhân của f." },
          { html: R`<div class="chips"><span class="chip c1">Nguồn: $\dim\mathbb R_3[X]=4$</span><span class="chip c2">Đích: $\dim\mathbb R_2[X]=3$</span><span class="chip c3">Hỏi: <b>toàn ánh</b> + <b>Ker</b></span><span class="chip c4">$h\neq k$</span></div><div class="callout">Giả thiết: $f$ tuyến tính và $f(P)\in\mathbb R_2[X]$ (hệ số $X^3$ triệt tiêu) — đã kiểm ở Bài 13a.</div>`,
            say: "Thầy gạch chân dữ kiện. Nguồn R ba X có số chiều bằng bốn, đích R hai X có số chiều bằng ba. Đề hỏi hai điều: f có toàn ánh không, và tìm nhân của f. Điều kiện h khác k là điều kiện sống còn. Ở ví dụ này ta dùng sẵn hai điều đã chứng minh ở ý a của Bài mười ba: f tuyến tính, và f của P luôn có bậc không quá hai vì hạng tử bậc ba triệt tiêu." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>① Nhận diện <b>cả dạng</b>: khi nào, các bước chung, mọi công cụ.<br>② Giải ví dụ bằng <b>3 cách</b>: Ker trước · ma trận $3\times4$ · ảnh bậc $0,1,2$.<br>③ <b>Mệnh đề đúng/sai</b>: phản ví dụ vạn năng.<br>④ Cách nào nhanh nhất khi thi?</div>`,
            say: "Mục tiêu video. Thứ nhất, nhận diện cả dạng bài: khi nào gặp, các bước chung, và mọi công cụ có thể dùng. Thứ hai, giải ví dụ bằng ba cách: tìm nhân trước, dùng ma trận ba nhân bốn, và xét ảnh có bậc không, một, hai. Thứ ba, học cách xử lý các mệnh đề đúng sai trong dạng này với phản ví dụ vạn năng. Thứ tư, so sánh để biết cách nào nhanh nhất khi đi thi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Khi nào là Dạng 6 và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Khi nào là Dạng 6?</span>Hỏi $f$ có <b>đơn ánh / toàn ánh / song ánh / đẳng cấu</b> không; tìm $\operatorname{Ker}f$, $\operatorname{rank}f$; các phát biểu tổng quát về ảnh của hệ ĐLTT, so sánh $\dim V$ với $\dim V'$.</div>`,
            say: "Khi nào em biết đang gặp dạng sáu? Khi đề hỏi f có đơn ánh không, có toàn ánh không, có song ánh hay đẳng cấu không. Khi đề yêu cầu tìm nhân hoặc hạng của f. Hoặc khi đề đưa ra những phát biểu tổng quát về ảnh của hệ độc lập tuyến tính, hay so sánh số chiều của nguồn và đích. Bài mười ba có cả hai yêu cầu đầu tiên." },
          { html: R`<div class="step"><b class="n">B1</b><span>Đơn ánh $\iff\operatorname{Ker}f=\{O\}$; toàn ánh $\iff\operatorname{rank}f=\dim V'$ (§1.3).</span></div><div class="step"><b class="n">B2</b><span>$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$: biết một đại lượng ⇒ suy ra đại lượng kia. $\dim V=\dim V'$ ⇒ đơn ⇔ toàn ánh (Hệ quả 1).</span></div><div class="step"><b class="n">B3</b><span>Phát biểu sai ⇒ phản ví dụ nhỏ (ánh xạ $0$, phép chiếu).</span></div>`,
            say: "Ba bước chung của dạng này. Bước một: đơn ánh khi và chỉ khi nhân chỉ có vectơ không; toàn ánh khi và chỉ khi hạng của f bằng số chiều của đích, theo mục một chấm ba. Bước hai: dùng định lý số chiều, biết đại lượng này suy ra đại lượng kia; và nếu nguồn và đích cùng số chiều thì đơn ánh tương đương toàn ánh. Bước ba: phát biểu sai thì đưa phản ví dụ nhỏ như ánh xạ không hay phép chiếu." },
          { html: R`<table class="mini"><tr><td><b>So sánh</b></td><td><b>Kết luận ngay</b></td></tr><tr><td>$\dim V\gt\dim V'$</td><td>không đơn ánh</td></tr><tr><td>$\dim V\lt\dim V'$</td><td>không toàn ánh</td></tr><tr><td>$\dim V=\dim V'$</td><td>đơn ⇔ toàn ⇔ song ánh</td></tr></table>`,
            say: "Bảng nhìn nhanh số chiều, mất năm giây. Nếu số chiều nguồn lớn hơn số chiều đích thì f chắc chắn không đơn ánh. Nếu số chiều nguồn nhỏ hơn số chiều đích thì f chắc chắn không toàn ánh. Nếu hai số chiều bằng nhau thì đơn ánh, toàn ánh và song ánh là ba điều tương đương, chỉ cần kiểm một điều. Ở ví dụ này, nguồn bốn chiều, đích ba chiều, nên f không thể đơn ánh, và câu hỏi có ý nghĩa nhất là toàn ánh." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Ker trước + số chiều</span><span class="chip c2">Cách 2: ma trận $3\times4$ + hạng</span><span class="chip c3">Cách 3: ảnh bậc $0,1,2$</span></div><div class="callout">Ví dụ này có 3 cách. Cả dạng còn có: giải $f(x)=y$ (toàn ánh), $\det M\neq0$ (đẳng cấu), phản ví dụ (mệnh đề sai).</div>`,
            say: "Vậy ví dụ này có ba cách: cách một, tìm nhân trước rồi dùng định lý số chiều; cách hai, lập ma trận ba nhân bốn rồi tính hạng; cách ba, xét ảnh của các đơn thức có bậc không, một, hai. Với cả dạng, em còn có thêm công cụ: giải phương trình f của x bằng y để kiểm toàn ánh, kiểm định thức của ma trận khác không để kết luận đẳng cấu, và phản ví dụ cho phát biểu sai. Ta nhắc lại lý thuyết trước khi làm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho cả ba cách", scenes: [
        { title: "Ker, Im, định lý số chiều (Ch. IV §1.3)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.3</span>$\operatorname{Ker}f=\{x:f(x)=O\}$, $\operatorname{Im}f=f(V)$, $\operatorname{rank}f=\dim\operatorname{Im}f$.<br>Đơn ánh $\iff\operatorname{Ker}f=\{O\}$; toàn ánh $\iff\operatorname{Im}f=V'$.</div>`,
            say: "Lý thuyết thứ nhất, mục một chấm ba chương bốn. Nhân của f là tập các x với f của x bằng vectơ không. Ảnh của f là tập các giá trị f của x. Hạng của f là số chiều của ảnh. Đơn ánh khi và chỉ khi nhân chỉ có vectơ không, và toàn ánh khi và chỉ khi ảnh bằng cả không gian đích. Phần chứng minh mệnh đề này có một video riêng, bài lý thuyết về mệnh đề mục một chấm ba." },
          { html: R`<div class="box thm"><span class="lbl">Định lý số chiều &amp; Hệ quả 1</span>$$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V\ (\text{nguồn}).$$ Nếu $\dim V=\dim V'$: đơn ánh $\iff$ toàn ánh $\iff$ song ánh $\iff\operatorname{Ker}f=\{O\}$.</div>`,
            say: "Lý thuyết thứ hai, định lý số chiều: số chiều của ảnh cộng số chiều của nhân bằng số chiều của không gian nguồn. Chú ý là không gian nguồn, ở ví dụ này là bốn. Và hệ quả: nếu nguồn và đích cùng số chiều hữu hạn thì đơn ánh, toàn ánh, song ánh, và nhân bằng vectơ không là bốn điều tương đương nhau." }
        ]},
        { title: "Các kiến thức chương khác", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III</span>$\dim\mathbb R_n[X]=n+1$. Đa thức khác 0 có <b>bậc đôi một khác nhau</b> ⇒ ĐLTT. Không gian con cùng số chiều với không gian chứa nó thì <b>bằng</b> nó.</div>`,
            say: "Lý thuyết thứ ba, chương ba. Số chiều của R n X là n cộng một. Một hệ đa thức khác không có bậc đôi một khác nhau thì độc lập tuyến tính. Và không gian con có cùng số chiều với không gian chứa nó thì hai không gian bằng nhau. Cách một và cách ba của ví dụ dùng ba điều này." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0</span>Đa thức khác 0 bậc $\le n$ có tối đa $n$ nghiệm ⇒ đa thức có <b>vô số nghiệm</b> thì bằng $0$.</div><div class="box def"><span class="lbl">Ch. IV §2.2 + Ch. II</span>Cột $j$ của $M$ = tọa độ của $f(\text{vector }j\text{ của cơ sở nguồn})$; $\operatorname{rank}f=\operatorname{rank}M$ = số dòng khác 0 của dạng bậc thang.</div>`,
            say: "Lý thuyết thứ tư, chương không: đa thức khác không bậc không quá n có tối đa n nghiệm, nên đa thức có vô số nghiệm thì bằng không. Lý thuyết thứ năm, dành cho cách hai, mục hai chấm hai và chương hai: ma trận M của f có cột thứ j là tọa độ ảnh của vectơ thứ j của cơ sở nguồn, và hạng của f bằng hạng của M, tức số dòng khác không của dạng bậc thang." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ker trước + định lý số chiều", title: "Tìm Ker bằng lập luận đa thức, suy ra toàn ánh (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Giải $P(X+h)=P(X+k)$ để tìm $\operatorname{Ker}f$. Gợi ý: đặt $d=h-k$ và để ý chu kỳ; kết hợp “vô số nghiệm”.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tìm nhân của f bằng cách giải P của X cộng h bằng P của X cộng k. Gợi ý: đặt d bằng h trừ k, và để ý rằng đẳng thức nói P không đổi khi dịch biến đi d, nên P mang tính tuần hoàn. Kết hợp với kiến thức đa thức có vô số nghiệm.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$P\in\operatorname{Ker}f\iff P(X+h)=P(X+k)$. Đặt $Y=X+k$, $d=h-k\neq0$ ⇒ $X+h=Y+d$.</span></div><div class="step"><b class="n">B2</b><span>Điều kiện: $P(Y+d)=P(Y)$ với mọi số thực $Y$.</span></div>`,
            say: "Bước một. P thuộc nhân khi và chỉ khi P của X cộng h bằng P của X cộng k. Đặt Y bằng X cộng k, và d bằng h trừ k, khác không. Khi đó X cộng h bằng Y cộng d. Bước hai. Điều kiện trở thành P của Y cộng d bằng P của Y, đúng với mọi số thực Y, vì hai đa thức bằng nhau thì bằng nhau tại mọi điểm." },
          { html: R`<div class="step"><b class="n">B3</b><span>$Y=0,d,2d,\dots$ ⇒ $P(d)=P(0)$, $P(2d)=P(d)=P(0)$, … quy nạp: $$P(nd)=P(0)\ \ \forall n\in\mathbb N.$$</span></div>`,
            say: "Bước ba. Cho Y bằng không, ta được P của d bằng P của không. Cho Y bằng d, ta được P của hai d bằng P của d, mà P của d bằng P của không, nên P của hai d cũng bằng P của không. Quy nạp, P của n d bằng P của không với mọi số tự nhiên n." },
          { html: R`<div class="step"><b class="n">B4</b><span>$Q=P-P(0)$ có nghiệm $0,d,2d,\dots$ đôi một khác nhau ($d\neq0$) ⇒ vô số nghiệm ⇒ $Q=0$ ⇒ $P$ <b>hằng</b>.</span></div><div class="ans-line">Ngược lại $f(c)=0$: $\operatorname{Ker}f$ = đa thức hằng, $\dim=1$.</div>`,
            say: "Bước bốn. Đặt Q bằng P trừ P của không. Q có các nghiệm không, d, hai d, và cứ thế, đôi một khác nhau vì d khác không, nên Q có vô số nghiệm, suy ra Q bằng không, vậy P là đa thức hằng. Ngược lại, đa thức hằng c có f của c bằng c trừ c bằng không. Vậy nhân của f là tập các đa thức hằng, số chiều bằng một." },
          { html: R`<div class="step"><b class="n">B5</b><span>$\dim\operatorname{Im}f=4-1=3=\dim\mathbb R_2[X]$ ⇒ $\operatorname{Im}f=\mathbb R_2[X]$.</span></div><div class="ans-line">$f$ toàn ánh; $\operatorname{Ker}f=\{\text{hằng}\}$.</div>`,
            say: "Bước năm. Theo định lý số chiều, số chiều của ảnh bằng bốn trừ một, bằng ba, đúng bằng số chiều của R hai X. Ảnh là không gian con của R hai X có cùng số chiều, nên ảnh bằng R hai X. Vậy f toàn ánh. Cách một mất khoảng ba phút, dùng định lý số chiều và kiến thức về nghiệm đa thức." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ma trận 3×4 và hạng", title: "Lập ma trận theo cơ sở chính tắc (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $f(1),f(X),f(X^2),f(X^3)$ rồi xếp tọa độ (theo $1,X,X^2$) thành cột. Dùng $h\neq k$ để tính hạng.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Tính f của một, f của X, f của X bình phương, f của X lập phương, viết tọa độ theo cơ sở một, X, X bình phương của đích, rồi xếp thành cột. Sau đó dùng điều kiện h khác k để tính hạng.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(1)=0$; $f(X)=h-k$.</span></div><div class="step"><b class="n">B2</b><span>$f(X^2)=(X+h)^2-(X+k)^2=2(h-k)X+(h^2-k^2)$.</span></div><div class="step"><b class="n">B3</b><span>$f(X^3)=3(h-k)X^2+3(h^2-k^2)X+(h^3-k^3)$.</span></div>`,
            say: "Bước một. f của một bằng một trừ một bằng không. f của X bằng X cộng h trừ X cộng k, bằng h trừ k. Bước hai. f của X bình phương bằng X cộng h bình phương trừ X cộng k bình phương, các X bình phương triệt tiêu, còn hai nhân h trừ k nhân X, cộng h bình phương trừ k bình phương. Bước ba. f của X lập phương: X lập phương triệt tiêu, còn ba nhân h trừ k nhân X bình phương, cộng ba nhân h bình phương trừ k bình phương nhân X, cộng h lập phương trừ k lập phương." },
          { html: R`$$M=\begin{pmatrix}0&h-k&h^2-k^2&h^3-k^3\\0&0&2(h-k)&3(h^2-k^2)\\0&0&0&3(h-k)\end{pmatrix}$$<div class="callout">Dòng 1: hằng số · dòng 2: $X$ · dòng 3: $X^2$.</div>`,
            say: "Bước bốn. Xếp bốn cột lại, ta có ma trận M cỡ ba nhân bốn. Dòng thứ nhất là hệ số tự do, dòng thứ hai là hệ số của X, dòng thứ ba là hệ số của X bình phương. Ma trận đã có sẵn dạng bậc thang, không cần khử Gauss thêm." },
          { html: R`<div class="step"><b class="n">B5</b><span>Các phần tử đầu dòng: $h-k$, $2(h-k)$, $3(h-k)$, đều $\neq0$ ⇒ 3 dòng khác 0 ⇒ $\operatorname{rank}M=3$.</span></div><div class="step"><b class="n">B6</b><span>$\operatorname{rank}f=3=\dim\mathbb R_2[X]$ ⇒ <b>toàn ánh</b>; $\dim\operatorname{Ker}f=4-3=1$.</span></div>`,
            say: "Bước năm. Phần tử khác không đầu tiên của ba dòng lần lượt là h trừ k, hai nhân h trừ k, ba nhân h trừ k. Cả ba khác không vì h khác k, nên ma trận bậc thang có ba dòng khác không, hạng bằng ba. Bước sáu. Hạng của f bằng ba, bằng số chiều của đích, nên f toàn ánh. Số chiều của nhân bằng bốn trừ ba bằng một." },
          { html: R`<div class="step"><b class="n">B7</b><span>$M\,a=0$ giải từ dòng cuối: $a_3=0$, rồi $a_2=0$, rồi $a_1=0$; $a_0$ tự do.</span></div><div class="ans-line">$\operatorname{Ker}f=\{a_0\}$ = đa thức hằng.</div>`,
            say: "Bước bảy. Giải hệ M nhân a bằng không từ dưới lên. Dòng ba cho a ba bằng không. Dòng hai, với a ba bằng không, cho a hai bằng không. Dòng một cho a một bằng không. Còn a không không xuất hiện trong hệ, nên tự do. Vậy nhân của f là các đa thức hằng. Cách hai mất khoảng năm phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Ảnh có bậc 0, 1, 2 (cách nhanh nhất)", title: "Đếm số chiều của ảnh trước, Ker sau (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Chỉ tính <b>bậc</b> của $f(X),f(X^2),f(X^3)$. Rồi dùng ĐLTT và số chiều để kết luận toàn ánh, sau đó tìm Ker.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Chỉ cần tính bậc của f của X, f của X bình phương, f của X lập phương. Rồi dùng kiến thức độc lập tuyến tính và số chiều để kết luận f toàn ánh, và sau đó tìm nhân.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\operatorname{Im}f=L\big(f(1),f(X),f(X^2),f(X^3)\big)=L\big(f(X),f(X^2),f(X^3)\big)$ vì $f(1)=0$.</span></div><div class="step"><b class="n">B2</b><span>$f(X)=h-k$ (bậc 0); $f(X^2)=2(h-k)X+\dots$ (bậc 1); $f(X^3)=3(h-k)X^2+\dots$ (bậc 2).</span></div>`,
            say: "Bước một. Ảnh của f được sinh bởi ảnh của các vectơ cơ sở, và vì f của một bằng không, ta chỉ còn ba đa thức. Bước hai. f của X bằng h trừ k, hằng số khác không, bậc không. f của X bình phương có hạng tử cao nhất hai nhân h trừ k nhân X, bậc một. f của X lập phương có hạng tử cao nhất ba nhân h trừ k nhân X bình phương, bậc hai." },
          { html: R`<div class="step"><b class="n">B3</b><span>Bậc $0,1,2$ đôi một khác nhau ⇒ ba đa thức ĐLTT (Ch. III). Chúng nằm trong $\mathbb R_2[X]$ ($\dim=3$) ⇒ là một cơ sở.</span></div><div class="ans-line">$\operatorname{Im}f=\mathbb R_2[X]$ ⇒ $f$ toàn ánh, $\operatorname{rank}f=3$.</div>`,
            say: "Bước ba. Ba đa thức có bậc không, một, hai đôi một khác nhau nên độc lập tuyến tính theo chương ba. Ba vectơ độc lập tuyến tính trong không gian ba chiều là một cơ sở. Vậy ảnh của f chứa một cơ sở của R hai X, nên ảnh bằng R hai X. Suy ra f toàn ánh và hạng của f bằng ba." },
          { html: R`<div class="step"><b class="n">B4</b><span>$\dim\operatorname{Ker}f=4-3=1$ và $f(1)=0$, $1\neq0$ ⇒ $1\in\operatorname{Ker}f$.</span></div><div class="ans-line">$\operatorname{Ker}f=L(1)=\{\text{đa thức hằng}\}$.</div>`,
            say: "Bước bốn. Theo định lý số chiều, số chiều của nhân bằng bốn trừ ba bằng một. Ta có sẵn một phần tử hiển nhiên thuộc nhân: đa thức một, vì f của một bằng không và một khác không. Không gian sinh bởi đa thức một có số chiều một, nằm trong nhân có số chiều một, nên nhân bằng đúng không gian đó. Cách ba chỉ mất khoảng hai phút." },
          { html: R`<div class="box"><span class="lbl">⚡ Thử lại với $h=2$, $k=1$</span>$f(X^2)=(X+2)^2-(X+1)^2=2X+3$; $f(X^3)=3X^2+9X+7$; $f(5)=5-5=0$. Ba ảnh $1,\ 2X+3,\ 3X^2+9X+7$ bậc $0,1,2$ ✔.</div>`,
            say: "Thử lại bằng số cụ thể, với h bằng hai và k bằng một. f của X bình phương bằng X cộng hai bình phương trừ X cộng một bình phương, bằng hai X cộng ba. f của X lập phương bằng ba X bình phương cộng chín X cộng bảy. Còn f của đa thức hằng năm bằng năm trừ năm bằng không. Ba ảnh, một, hai X cộng ba, và ba X bình phương cộng chín X cộng bảy, có bậc không, một, hai. Khớp với lý thuyết." }
        ]}
      ]},

      /* ================= CẢ DẠNG: mệnh đề đúng/sai ================= */
      { sec: "Cả dạng — Mệnh đề đúng/sai", title: "Phản ví dụ vạn năng và bảng số chiều (≈ 3 phút)", scenes: [
        { title: "Ba mệnh đề thử tay", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đúng hay sai ($f:V\to V'$ tuyến tính)?<br>① $\dim V\gt\dim V'$ ⇒ $f$ không đơn ánh.<br>② $\operatorname{Ker}f=\{O\}$ ⇒ $f$ toàn ánh.<br>③ $f$ biến hệ ĐLTT thành hệ ĐLTT.</div>`,
            say: "Phần mở rộng cho cả dạng bài. Em hãy dừng video và thử làm theo cách này trước. Ba mệnh đề về ánh xạ tuyến tính f từ V vào V phẩy. Một: số chiều V lớn hơn số chiều V phẩy thì f không đơn ánh. Hai: nhân bằng vectơ không thì f toàn ánh. Ba: f biến hệ độc lập tuyến tính thành hệ độc lập tuyến tính. Hãy xác định đúng sai và nêu công cụ.", wait: 60 },
          { html: R`<div class="step"><b class="n">①</b><span><b>ĐÚNG.</b> $\dim\operatorname{Ker}f=\dim V-\dim\operatorname{Im}f\ge\dim V-\dim V'\gt0$ ⇒ $\operatorname{Ker}f\neq\{O\}$ (định lý số chiều).</span></div>`,
            say: "Mệnh đề một đúng. Theo định lý số chiều, số chiều của nhân bằng số chiều của V trừ số chiều của ảnh, và số chiều của ảnh không quá số chiều của V phẩy, nên số chiều của nhân không nhỏ hơn số chiều của V trừ số chiều của V phẩy. Hiệu này dương nên nhân khác không, f không đơn ánh." },
          { html: R`<div class="step"><b class="n">②</b><span><b>SAI.</b> Phản ví dụ: $f:\mathbb R^2\to\mathbb R^3$, $f(x,y)=(x,y,0)$: $\operatorname{Ker}f=\{O\}$ nhưng $\operatorname{Im}f\neq\mathbb R^3$.</span></div><div class="step"><b class="n">③</b><span><b>SAI.</b> Phản ví dụ: $f=0$ (hoặc phép chiếu $(x,y)\mapsto(x,0)$).</span></div>`,
            say: "Mệnh đề hai sai. Phản ví dụ: f của x, y bằng x, y, không từ R hai vào R ba. Nhân chỉ có vectơ không, nhưng ảnh là một mặt phẳng, không phải R ba. Mệnh đề ba sai. Phản ví dụ: ánh xạ không, hoặc phép chiếu x, y thành x, không. Hệ ảnh chứa vectơ không nên phụ thuộc tuyến tính. Em thấy: một phản ví dụ nhỏ là đủ để bác bỏ." },
          { html: R`<table class="mini"><tr><td><b>Muốn</b></td><td><b>Công cụ</b></td><td><b>Mục</b></td></tr><tr><td>Đơn ánh</td><td>$\operatorname{Ker}=\{O\}$; $\operatorname{rank}=\dim V$</td><td>§1.3</td></tr><tr><td>Toàn ánh</td><td>$\operatorname{rank}=\dim V'$; giải $f(x)=y$</td><td>§1.3</td></tr><tr><td>Đẳng cấu</td><td>$\dim V=\dim V'$ và $\operatorname{Ker}=\{O\}$; $\det M\neq0$</td><td>§1.5, §2.3</td></tr></table>`,
            say: "Bảng công cụ cho cả dạng. Muốn chứng minh đơn ánh: nhân chỉ có vectơ không, hoặc hạng bằng số chiều của nguồn. Muốn chứng minh toàn ánh: hạng bằng số chiều của đích, hoặc giải f của x bằng y với y tùy ý. Muốn chứng minh đẳng cấu: hai không gian cùng số chiều và nhân chỉ có vectơ không, hoặc ma trận biểu diễn có định thức khác không. Nhớ bảng này, em sẽ giải được hầu hết bài thuộc dạng sáu." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Ker trước</td><td>Ch. IV §1.3, Ch. 0</td><td>≈ 3 phút</td><td>Cần chứng minh $P$ hằng</td></tr><tr><td>2. Ma trận</td><td>Ch. IV §2.2, Ch. II</td><td>≈ 5 phút</td><td>Cần ma trận, $K^n$</td></tr><tr><td>3. Bậc 0,1,2</td><td>Ch. III, Ch. IV §1.3</td><td>≈ 2 phút</td><td>Đa thức</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng mục một chấm ba và chương không, khoảng ba phút. Cách hai dùng ma trận ở mục hai chấm hai và phép khử chương hai, khoảng năm phút vì phải tính đủ bốn cột. Cách ba dùng chương ba và định lý số chiều, chỉ khoảng hai phút. Cột cuối cho em biết cách nào hợp với tình huống nào." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 3</b>: toàn ánh trước (3 ảnh bậc $0,1,2$ ĐLTT), rồi $\dim\operatorname{Ker}=4-3=1$, rồi $1\in\operatorname{Ker}$. Không cần lập luận “tuần hoàn”, không cần tính hết hệ số.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách ba. Chứng minh toàn ánh trước bằng ba ảnh có bậc không, một, hai độc lập tuyến tính. Rồi số chiều của nhân bằng bốn trừ ba bằng một. Rồi chỉ ra đa thức một thuộc nhân. Em không phải lập luận tuần hoàn, cũng không phải tính hết các hệ số của ma trận." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho dạng này</span>① Nhìn $\dim V$ so với $\dim V'$ <b>trước</b> (5 giây).<br>② Ánh xạ trên <b>đa thức</b> ⇒ xem bậc của ảnh các đơn thức (Cách 3).<br>③ Ánh xạ $K^n\to K^m$ ⇒ ma trận + Gauss (Cách 2).<br>④ Cần Ker cụ thể ⇒ <b>một phần tử hiển nhiên</b> + số chiều.<br>⑤ Phát biểu sai ⇒ phản ví dụ.</div>`,
            say: "Quy tắc chung cho cả dạng. Một: luôn so sánh số chiều của nguồn và đích trước, mất năm giây. Hai: ánh xạ trên không gian đa thức, nhìn bậc của ảnh các đơn thức. Ba: ánh xạ từ K n vào K m, lập ma trận và khử Gauss. Bốn: cần nhân cụ thể, tìm một phần tử hiển nhiên thuộc nhân rồi dùng số chiều. Năm: phát biểu sai thì đưa phản ví dụ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo — phần tử hiển nhiên thuộc Ker + đếm số chiều</span>Biết $\dim\operatorname{Ker}f=1$ và một vector $\neq O$ thuộc Ker (ở đây là $1$, vì $f(1)=0$) ⇒ <b>xong</b>, không cần giải hệ.</div>`,
            say: "Mẹo thứ nhất, rất đáng nhớ. Nếu em biết số chiều của nhân bằng một và tìm được một vectơ khác không thuộc nhân thì nhân đã xác định xong. Ở đây vectơ hiển nhiên là đa thức một. Với ánh xạ trên đa thức liên quan đến đạo hàm hay hiệu của hai phép thế biến, hằng số thường thuộc nhân, nên em hãy thử trước." },
          { html: R`<div class="box"><span class="lbl">⚡ Phản ví dụ vạn năng</span>Ánh xạ $0$: Ker $=V$, Im $=\{O\}$.<br>Phép chiếu $(x,y)\mapsto(x,0)$: không đơn, không toàn ánh.<br>Mọi mệnh đề “luôn luôn” sai ⇒ thử hai ánh xạ này trước.</div><div class="callout">Hệ đa thức bậc đôi một khác nhau ⇒ ĐLTT.</div>`,
            say: "Mẹo thứ hai, hai phản ví dụ vạn năng. Ánh xạ không có nhân là cả không gian, ảnh chỉ có vectơ không. Phép chiếu từ R hai lên trục hoành không đơn ánh và cũng không toàn ánh. Gặp mệnh đề nói luôn luôn đúng, hãy thử hai ánh xạ này trước. Và nhắc lại, hệ đa thức có bậc đôi một khác nhau thì độc lập tuyến tính." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — số chiều</span>$\dim\mathbb R_3[X]=\mathbf4$, $\dim\mathbb R_2[X]=3$. Quên “$+1$” là sai cả bài.</div><div class="box warn"><span class="lbl">Bẫy 2 — Ker khác $\{O\}$ ở bài này</span>$f(1)=0$ ⇒ $f$ <b>không</b> đơn ánh. Đừng viết $\operatorname{Ker}f=\{0\}$.</div><div class="box warn"><span class="lbl">Bẫy 3 — nguồn, không phải đích</span>Định lý số chiều dùng $\dim V$ (nguồn).</div>`,
            say: "Cuối cùng là ba bẫy. Bẫy một: số chiều. R ba X có bốn chiều, R hai X có ba chiều, quên cộng một là sai cả bài. Bẫy hai: ở bài này nhân của f khác tập chỉ có vectơ không vì f của một bằng không, nên f không đơn ánh, đừng viết nhân bằng không. Bẫy ba: định lý số chiều dùng số chiều của không gian nguồn, không phải của đích. Hãy dùng bốn, không dùng ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ</span>$f$ <b>toàn ánh</b>; $\operatorname{Ker}f$ = đa thức hằng ($\dim=1$); $\operatorname{rank}f=3$.</div><div class="callout">Dạng 6: đơn ánh ⇔ $\operatorname{Ker}=\{O\}$ · toàn ánh ⇔ $\operatorname{rank}=\dim V'$ · $\dim\operatorname{Im}+\dim\operatorname{Ker}=\dim V$.</div>`,
            say: "Tóm tắt dạng sáu. Đáp số của ví dụ: f toàn ánh, nhân của f là tập các đa thức hằng có số chiều một, hạng của f bằng ba. Công thức cần nhớ: đơn ánh khi nhân chỉ có vectơ không, toàn ánh khi hạng bằng số chiều của đích, và số chiều của ảnh cộng số chiều của nhân bằng số chiều của nguồn." },
          { html: R`<div class="callout">🎯 Đề thi: nhìn $\dim V$ và $\dim V'$ trước · ánh xạ trên đa thức ⇒ <b>Cách 3</b> · $K^n$ ⇒ ma trận · phát biểu sai ⇒ phản ví dụ $f=0$ / phép chiếu.</div>`,
            say: "Chiến lược khi thi. Nhìn số chiều của nguồn và đích trước. Ánh xạ trên đa thức thì dùng cách ba: bậc của ảnh các đơn thức. Ánh xạ trên K n thì lập ma trận và khử Gauss. Phát biểu sai thì đưa phản ví dụ là ánh xạ không hoặc phép chiếu. Chúc em làm bài tốt, hẹn gặp em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
