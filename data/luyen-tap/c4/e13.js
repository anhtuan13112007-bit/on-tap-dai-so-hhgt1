/* Video giải bài — Chương 4, e13: Bài 13 — Giáo trình (f(P) = P(X+h) − P(X+k): tuyến tính, toàn ánh, Ker) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e13"] = {
    id: "g-e13", title: "Bài 13 — f(P) = P(X+h) − P(X+k): chứng minh tuyến tính, toàn ánh và tìm Ker", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 13 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f:\mathbb R_3[X]\to\mathbb R_2[X]$, $f(P(X))=P(X+h)-P(X+k)$, trong đó $h\neq k$ là các số cho trước.<br>a) Chứng minh $f$ là tuyến tính.<br>b) Chứng minh $f$ là toàn ánh. Tìm $\operatorname{Ker}f$.</div>`,
            say: "Chào em, hôm nay thầy và em cùng giải Bài mười ba của giáo trình. Cho ánh xạ f đi từ không gian các đa thức bậc không quá ba, vào không gian các đa thức bậc không quá hai, xác định bởi: f của P bằng P của X cộng h, trừ P của X cộng k, với h và k là hai số cho trước và khác nhau. Câu a: chứng minh f là ánh xạ tuyến tính. Câu b: chứng minh f toàn ánh, và tìm nhân của f." },
          { html: R`<div class="chips"><span class="chip c1">Nguồn $\mathbb R_3[X]$: $\dim=4$</span><span class="chip c2">Đích $\mathbb R_2[X]$: $\dim=3$</span><span class="chip c3">$P\mapsto P(X+h)$: thế biến</span><span class="chip c4">$h\neq k$</span></div><div class="callout">Nhớ: $\dim\mathbb R_n[X]=n+1$ (bẫy hay quên $+1$).</div>`,
            say: "Thầy gạch chân bốn dữ kiện. Một: nguồn là R ba X, có số chiều bằng bốn, vì cơ sở gồm bốn đơn thức là một, X, X bình phương, X lập phương. Hai: đích là R hai X, có số chiều bằng ba. Ba: f lấy đa thức P, thế X bằng X cộng h, thế X bằng X cộng k rồi trừ hai kết quả cho nhau. Bốn: h khác k. Điều kiện này rất quan trọng, vì nếu h bằng k thì f chính là ánh xạ không." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>Ý a) làm bằng <b>2 cách</b> (định nghĩa; lắp ghép). Ý b) làm bằng <b>3 cách</b>:<br>① Ker trước + định lý số chiều<br>② ma trận $3\times4$<br>③ ảnh có bậc $0,1,2$ + đếm số chiều.<br>Rồi chọn cách <b>nhanh nhất</b> khi đi thi.</div>`,
            say: "Mục tiêu của video. Ý a, thầy làm hai cách: dùng định nghĩa, và lắp ghép từ các ánh xạ tuyến tính quen thuộc. Ý b, thầy làm ba cách: cách một, tìm nhân trước rồi dùng định lý số chiều; cách hai, lập ma trận ba nhân bốn; cách ba, xét ảnh của các đơn thức, có bậc không, một, hai, rồi đếm số chiều. Cuối cùng ta so sánh thời gian để em biết đi thi nên chọn cách nào. Em cứ đi chậm, chỗ nào chưa hiểu thì bấm dừng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 — đơn ánh, toàn ánh, định lý số chiều", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dấu hiệu nhận ra Dạng 6</span>Đề hỏi <b>“$f$ có đơn ánh / toàn ánh / đẳng cấu không?”</b> hoặc <b>“tìm $\operatorname{Ker}f$”</b>, cho trên không gian đa thức hoặc $K^n$. Công cụ chính: <b>định lý số chiều</b>.</div>`,
            say: "Làm sao nhận ra dạng bài này? Đề hỏi f có đơn ánh không, có toàn ánh không, có là đẳng cấu không, hoặc yêu cầu tìm nhân của f. Khi thấy những từ đó, em nhớ ngay đến công cụ chính của chương bốn: định lý số chiều, nói rằng số chiều của ảnh cộng số chiều của nhân bằng số chiều của không gian nguồn. Bài mười ba có đủ cả hai yêu cầu: toàn ánh và tìm nhân." },
          { html: R`<div class="box warn"><span class="lbl">Nhìn nhanh bằng số chiều (5 giây)</span>$\dim\mathbb R_3[X]=4\gt3=\dim\mathbb R_2[X]$ ⇒ $\dim\operatorname{Ker}f\ge4-3=1$ ⇒ $f$ <b>không thể đơn ánh</b>. Chỉ còn hy vọng <b>toàn ánh</b>.</div>`,
            say: "Một mẹo nhìn nhanh trước khi tính gì cả. Nguồn có bốn chiều, đích chỉ có ba chiều. Ảnh nằm trong đích nên số chiều của ảnh không quá ba, suy ra số chiều của nhân ít nhất là bốn trừ ba bằng một. Vậy nhân khác không, f chắc chắn không đơn ánh. Do đó câu hỏi tìm nhân sẽ cho ra một không gian khác không, và câu hỏi toàn ánh là câu duy nhất còn có thể đúng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Ker trước + số chiều</span><span class="chip c2">Cách 2: ma trận $3\times4$</span><span class="chip c3">Cách 3: ảnh bậc $0,1,2$</span></div><div class="callout">Ý a) cũng có hai cách. Mỗi cách dùng kiến thức của một chương khác nhau — phần lý thuyết ngay sau đây.</div>`,
            say: "Vậy bài này có ba cách cho ý b. Cách một dùng định lý số chiều ở mục một chấm ba chương bốn, cộng với kiến thức về đa thức ở chương không. Cách hai dùng ma trận biểu diễn ở mục hai chấm hai và phép khử Gauss ở chương hai. Cách ba dùng kiến thức về hệ vectơ độc lập tuyến tính ở chương ba. Trước khi làm, ta nhắc lại đủ lý thuyết cho cả ba cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho mọi cách", scenes: [
        { title: "Ánh xạ tuyến tính, Ker, Im, số chiều", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.1 — ánh xạ tuyến tính</span>$f:V\to V'$ tuyến tính nếu với mọi $x,y\in V$, $\alpha,\beta\in K$: $$f(\alpha x+\beta y)=\alpha f(x)+\beta f(y).$$ Muốn chứng minh còn phải chắc $f(x)\in V'$ (ánh xạ <b>xác định</b>).</div>`,
            say: "Lý thuyết thứ nhất, chương bốn mục một chấm một. Ánh xạ f từ V vào V phẩy là tuyến tính nếu với mọi x, y trong V và mọi số alpha, beta, ta có f của alpha x cộng beta y bằng alpha f của x cộng beta f của y. Với bài này còn phải kiểm tra thêm một điều: f của P thật sự nằm trong R hai X, tức có bậc không quá hai, nếu không thì f chưa là ánh xạ từ R ba X vào R hai X." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.3 — Ker, Im, hạng</span>$\operatorname{Ker}f=\{x\in V:f(x)=O\}$, $\operatorname{Im}f=f(V)$, $\operatorname{rank}f=\dim\operatorname{Im}f$.<br>$f$ toàn ánh $\iff\operatorname{Im}f=V'\iff\operatorname{rank}f=\dim V'$.</div>`,
            say: "Lý thuyết thứ hai, mục một chấm ba. Nhân của f, ký hiệu Ker f, gồm các phần tử x làm cho f của x bằng vectơ không. Ảnh của f, ký hiệu Im f, gồm mọi giá trị f của x. Hạng của f là số chiều của ảnh. Và f toàn ánh khi ảnh bằng cả không gian đích, tương đương hạng của f bằng số chiều không gian đích." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 — Định lý số chiều</span>$$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$$ Ở đây $V$ là không gian <b>nguồn</b> ($\dim V=4$).</div>`,
            say: "Lý thuyết thứ ba, định lý số chiều: số chiều của ảnh cộng số chiều của nhân bằng số chiều của không gian nguồn. Chú ý, đây là số chiều của không gian nguồn, ở bài này bằng bốn, không phải số chiều của đích. Đây là công cụ trung tâm: biết một trong hai đại lượng là suy ra đại lượng kia." }
        ]},
        { title: "Kiến thức về đa thức và hệ vectơ", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III — số chiều và độc lập tuyến tính</span>• $\dim\mathbb R_n[X]=n+1$, cơ sở $(1,X,\dots,X^n)$.<br>• Các đa thức có <b>bậc đôi một khác nhau</b> (và khác 0) thì độc lập tuyến tính.<br>• Không gian con có cùng số chiều với không gian chứa nó thì <b>bằng</b> nó.</div>`,
            say: "Lý thuyết thứ tư, chương ba. Một: không gian R n X có số chiều n cộng một, với cơ sở một, X, và cứ thế đến X mũ n. Hai: một hệ đa thức khác không mà bậc đôi một khác nhau thì độc lập tuyến tính. Ba: nếu một không gian con có cùng số chiều với không gian chứa nó thì hai không gian đó bằng nhau. Ba điều này sẽ dùng nhiều ở cách một và cách ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 — nghiệm của đa thức</span>Đa thức khác $0$ bậc $\le n$ có <b>tối đa $n$ nghiệm</b>. Do đó đa thức có <b>vô số</b> nghiệm thì là đa thức $0$.</div>`,
            say: "Lý thuyết thứ năm, chương không. Một đa thức khác không, bậc không quá n, thì có tối đa n nghiệm. Đọc ngược lại: nếu một đa thức có vô số nghiệm thì nó bắt buộc là đa thức không. Mệnh đề này là chìa khóa của cách một, để chứng minh một đa thức là hằng số." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2 + Ch. II — ma trận và hạng</span>Ma trận $M$ của $f$: <b>cột $j$</b> = tọa độ của $f(\text{vector thứ }j\text{ của cơ sở nguồn})$ trong cơ sở đích. $\operatorname{rank}f=\operatorname{rank}M$ = số dòng khác 0 của dạng bậc thang.</div>`,
            say: "Lý thuyết thứ sáu, dành cho cách hai. Ma trận biểu diễn M của f theo hai cơ sở có cột thứ j là tọa độ, trong cơ sở đích, của ảnh vectơ thứ j của cơ sở nguồn. Hạng của f bằng hạng của ma trận M, và hạng của một ma trận ở dạng bậc thang chính là số dòng khác không. Kiến thức này từ mục hai chấm hai chương bốn, và phép khử Gauss ở chương hai." }
        ]}
      ]},

      /* ================= Ý a) ================= */
      { sec: "Ý a) — Chứng minh f tuyến tính", title: "Hai cách: định nghĩa và lắp ghép", scenes: [
        { title: "Cách 1 — dùng định nghĩa (≈ 3 phút)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Chứng minh $f(P)\in\mathbb R_2[X]$ với mọi $P\in\mathbb R_3[X]$, rồi kiểm tra $f(\alpha P+\beta Q)=\alpha f(P)+\beta f(Q)$.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Có hai việc: thứ nhất, chứng tỏ f của P có bậc không quá hai với mọi P bậc không quá ba; thứ hai, kiểm tra đẳng thức tuyến tính. Gợi ý cho việc thứ nhất: hãy xem hệ số của X lập phương trong hiệu.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$P=a_0+a_1X+a_2X^2+a_3X^3$. Hệ số của $X^3$ trong $P(X+h)$ là $a_3$, trong $P(X+k)$ cũng là $a_3$.</span></div><div class="callout">Hiệu hai hệ số $=a_3-a_3=0$.</div>`,
            say: "Bước một. Viết P bằng a không cộng a một X cộng a hai X bình phương cộng a ba X lập phương. Khi thay X bằng X cộng h, chỉ số hạng a ba nhân X cộng h lập phương mới sinh ra X lập phương, và hệ số của X lập phương là a ba. Với X cộng k thì hệ số X lập phương cũng là a ba. Khi trừ hai kết quả, hệ số X lập phương bằng a ba trừ a ba, bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận bước 1</span>$f(P)$ có bậc $\le2$, tức $f(P)\in\mathbb R_2[X]$. Tường minh: $$f(P)=3a_3(h-k)X^2+\big(2a_2(h-k)+3a_3(h^2-k^2)\big)X+\dots$$ ($\dots$ là hệ số tự do).</div>`,
            say: "Vậy f của P có bậc không quá hai, tức f thật sự là ánh xạ từ R ba X vào R hai X. Nếu muốn viết tường minh thì hệ số của X bình phương là ba a ba nhân h trừ k, hệ số của X là hai a hai nhân h trừ k, cộng ba a ba nhân h bình phương trừ k bình phương. Phần còn lại là hệ số tự do, ta không cần đến nó ở ý a." },
          { html: R`<div class="step"><b class="n">B2</b><span>$f(\alpha P+\beta Q)=(\alpha P+\beta Q)(X+h)-(\alpha P+\beta Q)(X+k)$</span></div><div class="step"><b class="n">B3</b><span>$=\alpha P(X+h)+\beta Q(X+h)-\alpha P(X+k)-\beta Q(X+k)$</span></div>`,
            say: "Bước hai, kiểm tra tuyến tính. Theo định nghĩa, f của alpha P cộng beta Q bằng alpha P cộng beta Q tại X cộng h, trừ alpha P cộng beta Q tại X cộng k. Bước ba. Thế biến X thành X cộng h thì giữ nguyên phép cộng và phép nhân với hằng số, nên alpha P cộng beta Q tại X cộng h bằng alpha P tại X cộng h, cộng beta Q tại X cộng h. Với X cộng k cũng vậy." },
          { html: R`<div class="step"><b class="n">B4</b><span>$=\alpha\big(P(X+h)-P(X+k)\big)+\beta\big(Q(X+h)-Q(X+k)\big)=\alpha f(P)+\beta f(Q)$ ✔</span></div><div class="ans-line">$f$ tuyến tính.</div>`,
            say: "Bước bốn. Nhóm các số hạng chứa alpha và các số hạng chứa beta: ta được alpha nhân P tại X cộng h trừ P tại X cộng k, cộng beta nhân Q tại X cộng h trừ Q tại X cộng k. Đó chính là alpha f của P cộng beta f của Q. Vậy f thỏa định nghĩa, f là ánh xạ tuyến tính. Xong ý a bằng cách một." }
        ]},
        { title: "Cách 2 — lắp ghép từ ánh xạ quen thuộc (≈ 1 phút)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $T_h:P\mapsto P(X+h)$: vì sao $T_h$ tuyến tính? Vì sao hiệu hai ánh xạ tuyến tính vẫn tuyến tính?</div>`,
            say: "Cách hai cho ý a. Em hãy dừng video và thử làm theo cách này trước. Gọi T h là ánh xạ biến P thành P của X cộng h. Hãy nghĩ vì sao T h tuyến tính, và vì sao hiệu của hai ánh xạ tuyến tính lại tuyến tính.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$T_h(\alpha P+\beta Q)=\alpha T_h(P)+\beta T_h(Q)$ (thế biến giữ phép cộng và nhân hằng số). Tương tự $T_k$.</span></div><div class="step"><b class="n">B2</b><span>$f=T_h-T_k$: hiệu của hai ánh xạ tuyến tính là tuyến tính (Ch. IV §1.1, §2.3).</span></div>`,
            say: "Bước một: T h tuyến tính, vì thay biến giữ nguyên phép cộng và phép nhân với hằng số. Tương tự T k cũng tuyến tính. Bước hai: f bằng T h trừ T k, mà tổng hay hiệu của hai ánh xạ tuyến tính là ánh xạ tuyến tính, theo mục một chấm một và hai chấm ba. Vậy f tuyến tính, chỉ mất khoảng một phút, nhưng nhớ vẫn phải nêu rõ f của P có bậc không quá hai." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: Ker trước + định lý số chiều", title: "Tìm Ker rồi suy ra toàn ánh (≈ 3 phút)", scenes: [
        { title: "Tìm Ker bằng lập luận đa thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tìm $\operatorname{Ker}f$: giải $P(X+h)=P(X+k)$. Gợi ý: đặt $d=h-k\neq0$ và nghĩ tới đa thức “tuần hoàn”.</div>`,
            say: "Ý b, cách một: tìm nhân trước, rồi dùng định lý số chiều. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: nhân của f gồm các đa thức P thỏa P của X cộng h bằng P của X cộng k. Hãy đặt d bằng h trừ k, khác không, và nghĩ xem điều kiện này nói gì về P.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$P\in\operatorname{Ker}f\iff f(P)=0\iff P(X+h)=P(X+k)$ (là đẳng thức đa thức).</span></div><div class="step"><b class="n">B2</b><span>Đặt $Y=X+k$, $d=h-k$. Khi đó $X+h=Y+d$.</span></div>`,
            say: "Bước một. P thuộc nhân của f khi và chỉ khi f của P là đa thức không, tức P của X cộng h bằng P của X cộng k như hai đa thức. Bước hai. Đặt Y bằng X cộng k, và d bằng h trừ k. Khi đó X cộng h bằng X cộng k cộng h trừ k, tức bằng Y cộng d. Biến mới giúp ta viết đẳng thức gọn hơn." },
          { html: R`<div class="box pf"><span class="lbl">B3</span>Điều kiện trở thành $$P(Y+d)=P(Y)\quad\text{với mọi }Y.$$ Đúng với mọi số thực $Y$ (hai đa thức bằng nhau thì bằng nhau tại mọi điểm).</div>`,
            say: "Bước ba. Điều kiện trở thành: P của Y cộng d bằng P của Y, và đẳng thức này đúng với mọi số thực Y, vì hai đa thức bằng nhau thì có giá trị bằng nhau tại mọi điểm. Nói cách khác, dịch chuyển biến đi d thì giá trị không đổi: P là hàm tuần hoàn với chu kỳ d." },
          { html: R`<div class="step"><b class="n">B4</b><span>Cho $Y=0$: $P(d)=P(0)$. Cho $Y=d$: $P(2d)=P(d)=P(0)$. Quy nạp:</span></div>$$P(nd)=P(0)\quad\forall n\in\mathbb N.$$`,
            say: "Bước bốn. Cho Y bằng không, ta có P của d bằng P của không. Cho Y bằng d, ta có P của hai d bằng P của d, mà P của d bằng P của không, nên P của hai d cũng bằng P của không. Cứ tiếp tục, bằng quy nạp, P của n d bằng P của không với mọi số tự nhiên n." },
          { html: R`<div class="step"><b class="n">B5</b><span>Đặt $Q(Y)=P(Y)-P(0)$. Các số $0,d,2d,3d,\dots$ đôi một khác nhau (vì $d\neq0$) và đều là nghiệm của $Q$.</span></div><div class="callout">$Q$ có <b>vô số nghiệm</b> ⇒ $Q=0$ (Ch. 0).</div>`,
            say: "Bước năm. Đặt Q của Y bằng P của Y trừ P của không. Các số không, d, hai d, ba d, và cứ thế, đôi một khác nhau vì d khác không, và tất cả đều là nghiệm của Q. Vậy Q có vô số nghiệm. Theo chương không, đa thức có vô số nghiệm là đa thức không. Suy ra Q bằng không, tức P của Y bằng P của không với mọi Y." },
          { html: R`<div class="step"><b class="n">B6</b><span>Vậy $P$ là <b>đa thức hằng</b>. Ngược lại, $P=c$ ⇒ $f(c)=c-c=0$.</span></div><div class="ans-line">$\operatorname{Ker}f=\{c:c\in\mathbb R\}=\mathbb R\cdot1$, $\dim\operatorname{Ker}f=1$.</div>`,
            say: "Bước sáu. Vậy P là đa thức hằng. Ngược lại, mọi đa thức hằng c đều thuộc nhân, vì f của c bằng c trừ c bằng không. Do đó nhân của f chính là tập các đa thức hằng, sinh bởi đa thức một, nên có số chiều bằng một. Đây chính là đáp án cho nửa sau của câu b." }
        ]},
        { title: "Suy ra toàn ánh nhờ định lý số chiều", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B7</b><span>Định lý số chiều: $\dim\operatorname{Im}f=\dim\mathbb R_3[X]-\dim\operatorname{Ker}f=4-1=3.$</span></div>`,
            say: "Bước bảy. Áp dụng định lý số chiều: số chiều của ảnh bằng số chiều của nguồn trừ số chiều của nhân, tức bốn trừ một, bằng ba. Vậy hạng của f bằng ba, và ảnh của f là một không gian con ba chiều." },
          { html: R`<div class="step"><b class="n">B8</b><span>$\operatorname{Im}f\subset\mathbb R_2[X]$ và $\dim\operatorname{Im}f=3=\dim\mathbb R_2[X]$ ⇒ $\operatorname{Im}f=\mathbb R_2[X]$.</span></div><div class="ans-line">$f$ toàn ánh; $\operatorname{Ker}f$ = đa thức hằng.</div>`,
            say: "Bước tám. Ảnh của f là không gian con của R hai X, có số chiều bằng ba, trùng với số chiều của R hai X. Theo chương ba, không gian con cùng số chiều với không gian chứa nó thì bằng nó. Vậy ảnh của f bằng R hai X, tức f toàn ánh. Cách một kết thúc ở khoảng ba phút, dùng kiến thức chương không, chương ba và mục một chấm ba chương bốn." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: Ma trận 3×4", title: "Lập ma trận theo cơ sở chính tắc, tính hạng (≈ 5 phút)", scenes: [
        { title: "Lập ma trận của f", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Với cơ sở $(1,X,X^2,X^3)$ của nguồn và $(1,X,X^2)$ của đích, tính $f(1),f(X),f(X^2),f(X^3)$ rồi xếp thành cột.</div>`,
            say: "Cách hai: dùng ma trận. Em hãy dừng video và thử làm theo cách này trước. Dùng cơ sở một, X, X bình phương, X lập phương của nguồn và cơ sở một, X, X bình phương của đích, hãy tính ảnh của bốn đơn thức rồi xếp thành cột. Chú ý cột nào sẽ là cột không.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(1)=1-1=0$ ⇒ cột 1: $(0,0,0)$.</span></div><div class="step"><b class="n">B2</b><span>$f(X)=(X+h)-(X+k)=h-k$ ⇒ cột 2: $(h-k,\ 0,\ 0)$.</span></div>`,
            say: "Bước một. f của một bằng một trừ một bằng không, nên cột thứ nhất toàn số không. Bước hai. f của X bằng X cộng h trừ X cộng k, các X triệt tiêu, còn lại h trừ k. Đó là hằng số, nên tọa độ là h trừ k, không, không. Đây là cột thứ hai." },
          { html: R`<div class="step"><b class="n">B3</b><span>$f(X^2)=(X+h)^2-(X+k)^2=2hX+h^2-2kX-k^2$</span></div>$$=2(h-k)X+(h^2-k^2)$$<div class="callout">Cột 3: $(h^2-k^2,\ 2(h-k),\ 0)$.</div>`,
            say: "Bước ba. f của X bình phương bằng X cộng h bình phương trừ X cộng k bình phương. Khai triển: X bình phương cộng hai h X cộng h bình phương, trừ X bình phương cộng hai k X cộng k bình phương. X bình phương triệt tiêu, còn hai nhân h trừ k nhân X, cộng h bình phương trừ k bình phương. Cột thứ ba là h bình phương trừ k bình phương, hai nhân h trừ k, và không." },
          { html: R`<div class="step"><b class="n">B4</b><span>$f(X^3)=(X+h)^3-(X+k)^3$ — các số hạng $X^3$ triệt tiêu:</span></div>$$=3(h-k)X^2+3(h^2-k^2)X+(h^3-k^3)$$<div class="callout">Cột 4: $(h^3-k^3,\ 3(h^2-k^2),\ 3(h-k))$.</div>`,
            say: "Bước bốn. f của X lập phương bằng X cộng h lập phương trừ X cộng k lập phương. Số hạng X lập phương triệt tiêu. Hệ số của X bình phương là ba h trừ ba k, tức ba nhân h trừ k. Hệ số của X là ba h bình phương trừ ba k bình phương. Hệ số tự do là h lập phương trừ k lập phương. Đó là cột thứ tư, và ta thấy hệ số X bình phương đúng là hạng tử cao nhất." },
          { html: R`$$M=\begin{pmatrix}0&h-k&h^2-k^2&h^3-k^3\\0&0&2(h-k)&3(h^2-k^2)\\0&0&0&3(h-k)\end{pmatrix}$$<div class="callout">Dòng 1 ↔ hằng số, dòng 2 ↔ $X$, dòng 3 ↔ $X^2$.</div>`,
            say: "Bước năm. Xếp bốn cột lại, ta có ma trận M cỡ ba nhân bốn. Dòng thứ nhất ứng với hệ số tự do, dòng thứ hai với hệ số của X, dòng thứ ba với hệ số của X bình phương. Ma trận này có sẵn dạng bậc thang, ta không cần khử thêm gì." }
        ]},
        { title: "Tính hạng và tìm Ker từ ma trận", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B6</b><span>Ba phần tử đầu dòng (ở cột 2, 3, 4): $h-k$, $2(h-k)$, $3(h-k)$ — đều $\neq0$ vì $h\neq k$.</span></div><div class="callout">Ma trận bậc thang có <b>3 dòng khác 0</b> ⇒ $\operatorname{rank}M=3$.</div>`,
            say: "Bước sáu. Ở mỗi dòng, phần tử khác không đầu tiên lần lượt là h trừ k, hai nhân h trừ k, và ba nhân h trừ k. Cả ba đều khác không vì h khác k. Ma trận có dạng bậc thang với ba dòng khác không, nên hạng của M bằng ba. Đây là chỗ dùng điều kiện h khác k." },
          { html: R`<div class="step"><b class="n">B7</b><span>$\operatorname{rank}f=\operatorname{rank}M=3=\dim\mathbb R_2[X]$ ⇒ $f$ <b>toàn ánh</b>.</span></div><div class="step"><b class="n">B8</b><span>$\dim\operatorname{Ker}f=4-3=1$.</span></div>`,
            say: "Bước bảy. Hạng của f bằng hạng của ma trận, bằng ba, bằng số chiều của R hai X, nên f toàn ánh. Bước tám. Theo định lý số chiều, số chiều của nhân bằng bốn trừ ba bằng một. Còn phải chỉ ra nhân cụ thể là gì, ta giải hệ M nhân a bằng không." },
          { html: R`<div class="step"><b class="n">B9</b><span>Dòng 3: $3(h-k)a_3=0\Rightarrow a_3=0$.</span></div><div class="step"><b class="n">B10</b><span>Dòng 2: $2(h-k)a_2+3(h^2-k^2)a_3=0\Rightarrow a_2=0$.</span></div>`,
            say: "Bước chín. Giải ngược từ dòng cuối. Dòng ba cho ba nhân h trừ k nhân a ba bằng không, mà h khác k nên a ba bằng không. Bước mười. Dòng hai cho hai nhân h trừ k nhân a hai, cộng ba nhân h bình phương trừ k bình phương nhân a ba, bằng không. Thay a ba bằng không thì a hai cũng bằng không." },
          { html: R`<div class="step"><b class="n">B11</b><span>Dòng 1: $(h-k)a_1+(h^2-k^2)a_2+(h^3-k^3)a_3=0\Rightarrow a_1=0$. Còn $a_0$ <b>tự do</b>.</span></div><div class="ans-line">$\operatorname{Ker}f=\{a_0\}$ = đa thức hằng.</div>`,
            say: "Bước mười một. Dòng một cho h trừ k nhân a một, cộng các số hạng chứa a hai và a ba đều bằng không, nên a một bằng không. Riêng a không không xuất hiện trong hệ, nó là ẩn tự do. Vậy nhân của f gồm các đa thức có dạng a không, tức đa thức hằng. Kết quả trùng với cách một, nhưng ta mất khoảng năm phút." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: Ảnh có bậc 0, 1, 2 (cách nhanh nhất)", title: "Đếm số chiều của ảnh trước, Ker sau (≈ 2 phút)", scenes: [
        { title: "Toàn ánh từ ba ảnh có bậc khác nhau", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Chỉ tính <b>bậc và hệ số cao nhất</b> của $f(X),f(X^2),f(X^3)$. Có nhận xét gì về ba bậc đó?</div>`,
            say: "Cách ba, cách thầy khuyên dùng. Em hãy dừng video và thử làm theo cách này trước. Đừng tính hết các hệ số, chỉ cần tính bậc và hệ số cao nhất của f của X, f của X bình phương và f của X lập phương. Em sẽ nhận ra điều đặc biệt ở ba bậc đó.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\operatorname{Im}f=L\big(f(1),f(X),f(X^2),f(X^3)\big)$ — ảnh sinh bởi ảnh của cơ sở (Ch. IV §1.3).</span></div><div class="callout">$f(1)=0$ nên chỉ còn ba vector: $f(X),f(X^2),f(X^3)$.</div>`,
            say: "Bước một. Ảnh của f là không gian sinh bởi ảnh của các vectơ cơ sở. Vì f của một bằng không nên nó không đóng góp gì, ảnh của f được sinh bởi ba đa thức: f của X, f của X bình phương và f của X lập phương." },
          { html: R`<div class="step"><b class="n">B2</b><span>$p_0=f(X)=h-k$: bậc <b>0</b> (khác 0 vì $h\neq k$).</span></div><div class="step"><b class="n">B3</b><span>$p_1=f(X^2)=2(h-k)X+\dots$: bậc <b>1</b>.</span></div><div class="step"><b class="n">B4</b><span>$p_2=f(X^3)=3(h-k)X^2+\dots$: bậc <b>2</b>.</span></div>`,
            say: "Bước hai. f của X bằng h trừ k, là hằng số khác không, bậc không. Bước ba. f của X bình phương có hạng tử cao nhất là hai nhân h trừ k nhân X, hệ số khác không nên bậc một. Bước bốn. f của X lập phương có hạng tử cao nhất là ba nhân h trừ k nhân X bình phương, bậc hai. Ba bậc không, một, hai đôi một khác nhau." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III</span>Ba đa thức khác 0 có bậc đôi một khác nhau ⇒ <b>độc lập tuyến tính</b>.<br>Chứng minh nhanh: $\alpha p_0+\beta p_1+\gamma p_2=0$ ⇒ hệ số $X^2$: $3\gamma(h-k)=0\Rightarrow\gamma=0$; rồi hệ số $X$ ⇒ $\beta=0$; rồi hệ số tự do ⇒ $\alpha=0$.</div>`,
            say: "Bước năm. Theo chương ba, ba đa thức khác không có bậc đôi một khác nhau thì độc lập tuyến tính. Để chắc chắn, thầy chứng minh nhanh. Giả sử alpha p không cộng beta p một cộng gamma p hai bằng không. Hệ số X bình phương chỉ có ở p hai, bằng ba gamma nhân h trừ k, nên gamma bằng không. Tiếp theo hệ số X cho beta bằng không, rồi hệ số tự do cho alpha bằng không." },
          { html: R`<div class="step"><b class="n">B6</b><span>$p_0,p_1,p_2$ ĐLTT, thuộc $\mathbb R_2[X]$ có $\dim=3$ ⇒ chúng là <b>cơ sở</b> của $\mathbb R_2[X]$.</span></div><div class="ans-line">$\operatorname{Im}f=\mathbb R_2[X]$ ⇒ $f$ toàn ánh, $\operatorname{rank}f=3$.</div>`,
            say: "Bước sáu. Ba vectơ độc lập tuyến tính trong không gian có số chiều ba thì tạo thành một cơ sở của không gian đó. Ảnh của f chứa ba vectơ này nên chứa cả R hai X, mà ảnh nằm trong R hai X, nên ảnh của f bằng R hai X. Vậy f toàn ánh và hạng của f bằng ba. Ta chưa cần tính một hệ số nào ngoài hệ số cao nhất." }
        ]},
        { title: "Tìm Ker bằng một phần tử hiển nhiên + đếm số chiều", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B7</b><span>Định lý số chiều: $\dim\operatorname{Ker}f=4-3=1$.</span></div><div class="step"><b class="n">B8</b><span>Đa thức $1\neq0$ có $f(1)=1-1=0$ ⇒ $1\in\operatorname{Ker}f$.</span></div>`,
            say: "Bước bảy. Theo định lý số chiều, số chiều của nhân bằng bốn trừ ba bằng một. Bước tám. Có một phần tử hiển nhiên thuộc nhân: đa thức một, khác không, và f của một bằng một trừ một bằng không. Vậy đa thức một thuộc nhân của f." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$L(1)\subset\operatorname{Ker}f$ và cùng $\dim=1$ ⇒ $\operatorname{Ker}f=L(1)=\{\text{đa thức hằng}\}$.</div><div class="callout">Không cần chứng minh “tuần hoàn”, không cần giải hệ, không cần tính đủ ma trận.</div>`,
            say: "Bước chín. Không gian sinh bởi đa thức một là không gian con của nhân, và cả hai cùng có số chiều bằng một, nên chúng bằng nhau. Vậy nhân của f là tập các đa thức hằng. Cách ba cho cùng đáp số với cách một và cách hai, nhưng chỉ cần khoảng hai phút, không phải lập luận tuần hoàn và không phải tính hết ma trận." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Ker trước</td><td>Ch. IV §1.3, Ch. 0</td><td>≈ 3 phút</td><td>Cần chứng minh $P$ hằng</td></tr><tr><td>2. Ma trận</td><td>Ch. IV §2.2, Ch. II</td><td>≈ 5 phút</td><td>Đề cần ma trận</td></tr><tr><td>3. Bậc 0,1,2</td><td>Ch. III, Ch. IV §1.3</td><td>≈ 2 phút</td><td>Đa thức, đích nhỏ</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng mục một chấm ba chương bốn và chương không, khoảng ba phút. Cách hai dùng ma trận ở mục hai chấm hai và phép khử chương hai, khoảng năm phút, vì phải tính đủ bốn cột. Cách ba dùng chương ba cộng định lý số chiều, chỉ khoảng hai phút. Cột cuối cho biết khi nào mỗi cách là hợp lý." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 3</b>: toàn ánh trước (ba ảnh bậc $0,1,2$), rồi $\dim\operatorname{Ker}=4-3=1$, rồi chỉ ra $1\in\operatorname{Ker}$. Không cần lập luận tuần hoàn, không cần tính hết hệ số.</div><div class="callout">Ý a): lắp ghép (1 phút) hoặc kiểm hệ số $X^3$ triệt tiêu + (L) — khoảng 1–3 phút.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách ba: chứng minh toàn ánh trước bằng ba ảnh có bậc không, một, hai, rồi suy ra số chiều của nhân bằng một, rồi chỉ ra đa thức một thuộc nhân. Ý a, em nên kiểm tra hệ số X lập phương triệt tiêu để chắc ánh xạ xác định, rồi kiểm tra tuyến tính bằng định nghĩa hoặc nói f là hiệu của hai phép thế biến tuyến tính." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① Đề cho ánh xạ trên <b>đa thức</b>, hỏi toàn ánh/Ker: tính $f$ của các đơn thức, xem <b>bậc</b> các ảnh.<br>② Nếu ảnh có bậc đôi một khác nhau ⇒ ĐLTT ⇒ đếm số chiều.<br>③ Nếu cần $\operatorname{Ker}$ cụ thể: tìm <b>một phần tử hiển nhiên</b> rồi đếm số chiều.<br>④ Cần ma trận hoặc $K^n$ cỡ lớn ⇒ Cách 2.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: đề cho ánh xạ trên không gian đa thức và hỏi toàn ánh hoặc nhân, hãy tính f của các đơn thức và nhìn bậc của các ảnh. Hai: nếu bậc đôi một khác nhau, ảnh độc lập tuyến tính, rồi đếm số chiều. Ba: nếu cần nhân cụ thể, tìm một phần tử hiển nhiên thuộc nhân, rồi dùng định lý số chiều để biết đã đủ chưa. Bốn: nếu đề yêu cầu ma trận, hoặc ánh xạ trên K n cỡ lớn, hãy dùng cách hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 1 — phần tử hiển nhiên + đếm số chiều</span>Biết $\dim\operatorname{Ker}f=1$ và tìm được một vector khác 0 thuộc Ker (ở đây là đa thức $1$) ⇒ <b>xong</b>, không cần giải hệ.</div>`,
            say: "Mẹo thứ nhất, rất đáng nhớ. Nếu em đã biết số chiều của nhân bằng một, thì chỉ cần tìm một vectơ khác không thuộc nhân là em có ngay toàn bộ nhân, không cần giải hệ. Ở bài này vectơ hiển nhiên là đa thức một. Bài tập có đa thức, đạo hàm hay hiệu hai phép thế biến, hằng số thường thuộc nhân, nên hãy thử trước." },
          { html: R`<div class="box"><span class="lbl">⚡ Mẹo 2 — thử lại bằng số cụ thể</span>Lấy $h=2$, $k=1$: $f(X^2)=(X+2)^2-(X+1)^2=2X+3$ — khớp $2(h-k)X+(h^2-k^2)=2X+3$ ✔.<br>$f(X^3)=3X^2+9X+7$ ✔.</div>`,
            say: "Mẹo thứ hai, thử lại trong vài chục giây bằng số cụ thể. Lấy h bằng hai, k bằng một. Khi đó f của X bình phương bằng X cộng hai bình phương trừ X cộng một bình phương, bằng hai X cộng ba. Công thức hai nhân h trừ k nhân X cộng h bình phương trừ k bình phương cũng cho hai X cộng ba. Với X lập phương, kết quả là ba X bình phương cộng chín X cộng bảy. Hai bên khớp nhau." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — số chiều</span>$\dim\mathbb R_3[X]=\mathbf 4$ (không phải 3), $\dim\mathbb R_2[X]=3$. Quên “$+1$” là sai cả bài: $3-1=2\neq\dim\mathbb R_2[X]$.</div><div class="box warn"><span class="lbl">Bẫy 2 — Ker không phải $\{0\}$</span>$f(1)=0$ nên $\operatorname{Ker}f\neq\{0\}$: $f$ <b>không</b> đơn ánh (và $\dim4\gt\dim3$ đã báo trước).</div>`,
            say: "Bẫy thứ nhất: số chiều. R ba X có bốn chiều, không phải ba, R hai X có ba chiều. Nếu quên cộng một, em sẽ tính số chiều của ảnh bằng hai, không bằng số chiều của R hai X, và kết luận sai là không toàn ánh. Bẫy thứ hai: nhân của f không phải chỉ có đa thức không, vì f của một bằng không. Cũng đừng viết f đơn ánh, vì nguồn có số chiều lớn hơn đích." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — quên “xác định”</span>Phải chứng tỏ $f(P)\in\mathbb R_2[X]$ (hệ số $X^3$ triệt tiêu) <b>trước</b> khi nói $f$ toàn ánh lên $\mathbb R_2[X]$.</div><div class="callout">Mẹo: hệ đa thức bậc đôi một khác nhau ⇒ ĐLTT.</div>`,
            say: "Bẫy thứ ba: quên chứng minh ánh xạ xác định. Trước khi nói f toàn ánh lên R hai X, em phải chứng tỏ f của P luôn nằm trong R hai X, tức hạng tử bậc ba triệt tiêu. Đây là một dòng ở ý a. Và nhắc lại mẹo của cách ba: một hệ đa thức có bậc đôi một khác nhau thì luôn độc lập tuyến tính, em dùng được trong rất nhiều bài." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 13", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span><ul><li>a) $f$ tuyến tính ($f(P)\in\mathbb R_2[X]$ vì hệ số $X^3$ triệt tiêu).</li><li>b) $f$ toàn ánh; $\operatorname{Ker}f$ = các đa thức hằng, $\dim=1$.</li></ul></div><div class="callout">$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=4$ ⇒ $3+1$.</div>`,
            say: "Tóm tắt Bài mười ba. Ý a: f là ánh xạ tuyến tính, và f của P thuộc R hai X vì hệ số X lập phương triệt tiêu. Ý b: f toàn ánh, nhân của f là tập các đa thức hằng, có số chiều bằng một. Kiểm tra bằng định lý số chiều: ba cộng một bằng bốn, đúng bằng số chiều của nguồn." },
          { html: R`<div class="callout">🎯 Đề thi: Ý a) kiểm “xác định” + (L). Ý b) <b>Cách 3</b>: ảnh bậc $0,1,2$ ⇒ toàn ánh; $\dim\operatorname{Ker}=1$; $1\in\operatorname{Ker}$. Còn thời gian thì thêm một dòng thử $h=2,k=1$.</div>`,
            say: "Chiến lược khi thi. Ý a, kiểm tra ánh xạ xác định rồi kiểm tra tuyến tính. Ý b, dùng cách ba: ba ảnh có bậc không, một, hai nên toàn ánh; số chiều của nhân bằng một; đa thức một thuộc nhân. Nếu còn thời gian, thử lại bằng h bằng hai và k bằng một. Chúc em làm bài tốt, hẹn gặp em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
