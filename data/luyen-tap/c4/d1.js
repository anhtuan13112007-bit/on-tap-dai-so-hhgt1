/* Video giải bài — Chương 4, d1: Dạng 1 — ví dụ mẫu (kiểm tra ánh xạ có tuyến tính không) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d1"] = {
    id: "g-d1", title: "Dạng 1 — Kiểm tra một ánh xạ có tuyến tính không (hoặc đưa phản ví dụ)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ mẫu — Dạng 1 (Bài 1)</span>Ánh xạ nào tuyến tính?<br>• $f(x)=x+a$ ($a\neq O$) trên $\mathbb R^n$<br>• $g(x,y)=xy$ trên $\mathbb R^2$<br>• $h(x_1,x_2)=(x_2,x_1)$ trên $\mathbb R^2$</div>`,
            say: "Chào em. Hôm nay mình học dạng bài đầu tiên của chương bốn: kiểm tra một ánh xạ có tuyến tính hay không. Đề cho ba ánh xạ. Thứ nhất, f của x bằng x cộng a, với a khác vectơ không, trên R n. Thứ hai, g của x, y bằng x nhân y trên R hai. Thứ ba, h của x một, x hai bằng x hai, x một. Câu hỏi: ánh xạ nào tuyến tính?" },
          { html: R`<div class="chips"><span class="chip c1">$f$: có hằng số $a$ cộng thêm</span><span class="chip c2">$g$: có tích $x\cdot y$</span><span class="chip c3">$h$: chỉ đổi chỗ tọa độ</span></div><div class="callout">Ba ánh xạ, ba kiểu khác nhau. Linh cảm: $f,g$ <b>không</b>, $h$ <b>có</b>. Nhưng đi thi phải <b>chứng minh</b> hoặc <b>đưa phản ví dụ</b>.</div>`,
            say: "Mình gạch chân dữ kiện. Ánh xạ f có một hằng số a cộng thêm vào. Ánh xạ g có tích x nhân y của hai biến. Ánh xạ h chỉ đổi chỗ hai tọa độ. Nhìn qua ta đã linh cảm: f và g không tuyến tính, còn h thì có. Nhưng linh cảm chưa đủ điểm. Đi thi phải chứng minh là tuyến tính, hoặc đưa ra một phản ví dụ cụ thể." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>Giải <b>cả ba ánh xạ bằng ba cách</b>:<br>① định nghĩa (L) &nbsp; ② nhận dạng bậc nhất thuần nhất &nbsp; ③ phép thử loại nhanh.<br>Rồi so sánh: cách nào <b>nhanh nhất</b> khi thi?</div>`,
            say: "Mục tiêu của video: giải cả ba ánh xạ bằng ba cách khác nhau. Cách một, dùng thẳng định nghĩa. Cách hai, nhận dạng ánh xạ bậc nhất thuần nhất rồi viết ma trận. Cách ba, dùng phép thử để loại nhanh. Sau đó mình so sánh thời gian của ba cách để em biết đi thi nên chọn cách nào. Em cứ đi thật chậm, chỗ nào chưa hiểu thì bấm dừng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra dạng 1 trong 5 giây", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dấu hiệu nhận ra Dạng 1</span>Đề cho <b>công thức</b> của $f(x)$ — trên $K^n$, trên không gian đa thức, trên không gian hàm — rồi hỏi: <b>“có tuyến tính không?”</b>, “chứng minh $f$ tuyến tính”, hoặc “ánh xạ nào tuyến tính?”.</div>`,
            say: "Làm sao nhận ra dạng này? Rất đơn giản. Đề cho em công thức của f của x. Công thức đó có thể là tọa độ trên K n, có thể là đa thức, có thể là phép toán trên hàm số như đạo hàm hay tích phân. Rồi đề hỏi: có tuyến tính không, hoặc yêu cầu chứng minh tuyến tính, hoặc hỏi ánh xạ nào trong các ánh xạ sau là tuyến tính. Thấy chữ tuyến tính là em biết đây là dạng một." },
          { html: R`<div class="two"><div class="box ok"><span class="lbl">Muốn kết luận CÓ</span>phải chứng minh với <b>mọi</b> $x,y,\alpha,\beta$.</div><div class="box bad"><span class="lbl">Muốn kết luận KHÔNG</span>chỉ cần <b>một</b> cặp số cụ thể làm hỏng (L1) hoặc (L2).</div></div>`,
            say: "Có một điểm rất quan trọng về logic. Muốn kết luận ánh xạ có tuyến tính, em phải chứng minh đẳng thức đúng với mọi x, mọi y, mọi alpha, mọi beta. Chỉ thử vài số rồi thấy đúng thì chưa phải chứng minh. Ngược lại, muốn kết luận không tuyến tính, chỉ cần tìm một cặp số cụ thể làm hỏng một trong hai tiên đề. Đó gọi là phản ví dụ, và một phản ví dụ là đủ." },
          { html: R`<table class="mini"><tr><td><b>Cách 1</b></td><td>Định nghĩa (L)</td><td>Ch. IV §1.1</td></tr><tr><td><b>Cách 2</b></td><td>Bậc nhất thuần nhất ⇒ $f=L_A$</td><td>Ch. IV §1.2, Ch. II</td></tr><tr><td><b>Cách 3</b></td><td>Phép thử $f(O)$, $\alpha=2,-1$</td><td>Ch. IV §1.1</td></tr></table>`,
            say: "Vậy bài này có ba cách. Cách một: dùng định nghĩa, kiểm tra f của alpha x cộng beta y bằng alpha f của x cộng beta f của y. Cách hai: nhận dạng ánh xạ bậc nhất thuần nhất, viết ra ma trận A rồi dùng kiến thức nhân ma trận của chương hai. Cách ba: dùng phép thử, trước hết tính f của O, rồi thử với alpha bằng hai hoặc trừ một. Mình sẽ làm lần lượt từng cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ lý thuyết cho cả ba cách", scenes: [
        { title: "Định nghĩa ánh xạ tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV, 1.1 — Định nghĩa</span>$f:V\to V'$ tuyến tính nếu với mọi $x,y\in V$, $\alpha\in K$:$$\text{(L1)}\ \ f(x+y)=f(x)+f(y)$$$$\text{(L2)}\ \ f(\alpha x)=\alpha f(x)$$</div>`,
            say: "Nhắc lại định nghĩa, mục một chấm một. Ánh xạ f từ V vào V phẩy gọi là tuyến tính nếu thỏa hai điều kiện. Điều kiện L một: f của x cộng y bằng f của x cộng f của y, tức là ảnh của tổng bằng tổng các ảnh. Điều kiện L hai: f của alpha x bằng alpha nhân f của x, tức là hằng số đi ra ngoài được. Cả hai phải đúng với mọi x, y thuộc V và mọi alpha." },
          { html: R`<div class="box thm"><span class="lbl">Dạng gộp (L)</span>$$f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)\quad\forall x,y,\alpha,\beta$$</div><div class="callout">(L1) + (L2) $\iff$ (L): lấy $\alpha=\beta=1$ ra (L1); lấy $\beta=0$ ra (L2).</div>`,
            say: "Hai điều kiện có thể gộp thành một, gọi là điều kiện L: f của alpha x cộng beta y bằng alpha f của x cộng beta f của y, với mọi x, y, alpha, beta. Vì sao tương đương? Từ L suy ra L một bằng cách lấy alpha và beta cùng bằng một. Từ L suy ra L hai bằng cách lấy beta bằng không. Ngược lại, từ L một và L hai suy ra L bằng cách tách tổng rồi kéo hằng số ra ngoài." }
        ]},
        { title: "Tính chất f(O)=O và ánh xạ L_A", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, 1.1 — Tính chất</span>$f$ tuyến tính ⇒ $f(O)=O$.</div><div class="box pf"><span class="lbl">Vì sao</span>$f(O)=f(0\cdot O)\overset{(L2)}{=}0\cdot f(O)=O$.</div><div class="callout">Phản đảo: $f(O)\neq O$ ⇒ <b>không</b> tuyến tính.</div>`,
            say: "Tính chất quan trọng nhất của mục một chấm một: nếu f tuyến tính thì f của O bằng O. Vì sao? Viết O bằng không nhân O. Dùng điều kiện L hai: f của không nhân O bằng không nhân f của O, mà không nhân bất kỳ vectơ nào cũng bằng vectơ không. Lấy phản đảo: nếu f của O khác O thì chắc chắn f không tuyến tính. Đây chính là phép thử nhanh của cách ba." },
          { html: R`<div class="box ex"><span class="lbl">Ch. IV, ví dụ 1.2b</span>$A\in Mat_K(m,n)$, $L_A:K^n\to K^m$, $L_A(x)=Ax$ <b>tuyến tính</b>, vì phép nhân ma trận phân phối (Ch. II):$$A(\alpha x+\beta y)=\alpha Ax+\beta Ay.$$</div>`,
            say: "Ví dụ rất quan trọng, một chấm hai b. Cho A là ma trận cỡ m nhân n. Ánh xạ L A, biến x thành A nhân x, là tuyến tính. Lý do là tính chất của phép nhân ma trận mà em học ở chương hai: A nhân alpha x cộng beta y bằng alpha A x cộng beta A y. Nghĩa là nếu viết được ánh xạ dưới dạng ma trận nhân vectơ thì chắc chắn nó tuyến tính." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, 2.2 (Bài 3)</span>Mọi ánh xạ tuyến tính $K^n\to K^m$ đều có dạng $x\mapsto Ax$.<br>⇒ Mỗi tọa độ của $f(x)$ là $c_1x_1+\cdots+c_nx_n$: <b>bậc nhất, không hằng số tự do</b>, không tích $x_ix_j$.</div>`,
            say: "Chiều ngược lại cũng đúng, mục hai chấm hai và bài ba: mọi ánh xạ tuyến tính từ K n vào K m đều có dạng A nhân x. Hệ quả cho cách nhận dạng: một ánh xạ tuyến tính trên K n thì mỗi tọa độ của ảnh là một biểu thức bậc nhất thuần nhất theo x một đến x n. Nghĩa là không có hằng số cộng thêm, không có tích hai tọa độ, không có bình phương, không có sin, mũ, hay giá trị tuyệt đối." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Chứng minh bằng định nghĩa (L)", title: "Kiểm tra (L) cho từng ánh xạ", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 1</span>Với $h(x_1,x_2)=(x_2,x_1)$: tính $h(\alpha x+\beta y)$ rồi so với $\alpha h(x)+\beta h(y)$. Sau đó thử với $g$ và $f$.</div>`,
            say: "Cách một: dùng định nghĩa. Em hãy dừng video và thử làm trước. Với ánh xạ h, tính h của alpha x cộng beta y, rồi so sánh với alpha h của x cộng beta h của y. Sau đó thử tìm xem định nghĩa bị vi phạm ở đâu với g và với f. Hai phút là đủ. Xong thì bấm tiếp để mình cùng đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Lấy $x=(x_1,x_2)$, $y=(y_1,y_2)$ <b>tùy ý</b>. Tính vector $\alpha x+\beta y$:</span></div>$$\alpha x+\beta y=(\alpha x_1+\beta y_1,\ \alpha x_2+\beta y_2)$$`,
            say: "Bước một, với h. Lấy x bằng x một, x hai và y bằng y một, y hai, tùy ý. Em chú ý chữ tùy ý, vì ta phải chứng minh cho mọi vectơ chứ không thử số. Vectơ alpha x cộng beta y có tọa độ thứ nhất là alpha x một cộng beta y một, tọa độ thứ hai là alpha x hai cộng beta y hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Áp dụng công thức của $h$: đổi chỗ hai tọa độ.</span></div>$$h(\alpha x+\beta y)=(\alpha x_2+\beta y_2,\ \alpha x_1+\beta y_1)$$`,
            say: "Bước hai: áp dụng công thức của h, tức là đổi chỗ hai tọa độ. Tọa độ thứ hai của vectơ vừa tìm, alpha x hai cộng beta y hai, được đưa lên đầu. Tọa độ thứ nhất, alpha x một cộng beta y một, được đưa xuống sau. Ta có h của alpha x cộng beta y bằng alpha x hai cộng beta y hai, rồi alpha x một cộng beta y một." },
          { html: R`<div class="step"><b class="n">3</b><span>Tách theo $\alpha$ và $\beta$:</span></div>$$(\alpha x_2+\beta y_2,\ \alpha x_1+\beta y_1)=\alpha(x_2,x_1)+\beta(y_2,y_1)=\alpha h(x)+\beta h(y)$$`,
            say: "Bước ba: tách vectơ thành hai phần, một phần chứa alpha, một phần chứa beta. Phần alpha là alpha nhân x hai, x một, và x hai, x một chính là h của x. Phần beta là beta nhân y hai, y một, chính là beta nhân h của y. Vậy h của alpha x cộng beta y bằng alpha h của x cộng beta h của y." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận cho $h$</span>Đẳng thức (L) đúng với mọi $x,y,\alpha,\beta$ ⇒ $h$ <b>tuyến tính</b>.</div><div class="callout">Ta chưa hề thay số: đó là lý do kết luận “có” là hợp lệ.</div>`,
            say: "Kết luận: đẳng thức L đúng với mọi x, y, alpha, beta, nên h là ánh xạ tuyến tính. Em thấy chưa, trong suốt quá trình ta không thay số nào cả, chỉ dùng chữ. Đó chính là lý do kết luận có tuyến tính ở đây là hợp lệ. Bài làm trên giấy thi chỉ cần đúng ba dòng như vậy." },
          { html: R`<div class="step"><b class="n">4</b><span>$g(x,y)=xy$. Chọn $x=(1,1)$, $\alpha=2$ và kiểm (L2):</span></div>$$g(2\cdot(1,1))=g(2,2)=2\cdot2=4$$$$2\,g(1,1)=2\cdot(1\cdot1)=2$$`,
            say: "Bước bốn, với g. Ở đây ta nghi g không tuyến tính nên tìm phản ví dụ. Chọn vectơ một, một và alpha bằng hai. Vế trái: g của hai nhân một, một, tức g của hai, hai, bằng hai nhân hai bằng bốn. Vế phải: hai nhân g của một, một, bằng hai nhân một nhân một, bằng hai. Bốn khác hai." },
          { html: R`<div class="box bad"><span class="lbl">Kết luận cho $g$</span>$g(2x)=4\neq2=2g(x)$ ⇒ vi phạm (L2) ⇒ $g$ <b>không</b> tuyến tính.</div><div class="callout">Có thể chọn (L1): $g\big((1,0)+(0,1)\big)=g(1,1)=1$ nhưng $g(1,0)+g(0,1)=0+0=0$.</div>`,
            say: "Kết luận cho g: g của hai x bằng bốn, còn hai g của x bằng hai, hai số này khác nhau, nên điều kiện L hai bị vi phạm và g không tuyến tính. Em cũng có thể dùng điều kiện L một: g của một, không cộng không, một là g của một, một, bằng một. Nhưng g của một, không cộng g của không, một bằng không cộng không bằng không. Một khác không, cũng ra phản ví dụ." },
          { html: R`<div class="step"><b class="n">5</b><span>$f(x)=x+a$. Tính hai vế của (L1) với $x,y$ tùy ý:</span></div>$$f(x+y)=x+y+a$$$$f(x)+f(y)=(x+a)+(y+a)=x+y+2a$$`,
            say: "Bước năm, với f của x bằng x cộng a. Kiểm điều kiện L một. Vế trái: f của x cộng y bằng x cộng y cộng a. Vế phải: f của x cộng f của y bằng x cộng a, cộng y cộng a, tức là x cộng y cộng hai a. Hai vế chỉ khác nhau đúng một vectơ a." },
          { html: R`<div class="box bad"><span class="lbl">Kết luận cho $f$</span>$f(x+y)-\big(f(x)+f(y)\big)=-a\neq O$ (vì $a\neq O$) ⇒ vi phạm (L1) ⇒ $f$ <b>không</b> tuyến tính.</div><div class="callout">Nếu $a=O$ thì $f=\mathrm{id}$ tuyến tính — vì thế đề phải ghi $a\neq O$.</div>`,
            say: "Hiệu của hai vế bằng trừ a, mà a khác vectơ không theo giả thiết, nên hai vế không bằng nhau với mọi x, y. Điều kiện L một bị vi phạm, f không tuyến tính. Lưu ý nhỏ: nếu a bằng vectơ không thì f chính là ánh xạ đồng nhất, và nó tuyến tính. Cho nên đề bài mới phải ghi rõ a khác vectơ không. Cách một cho ra cả ba kết luận, nhưng mất khoảng hai phút mỗi ánh xạ." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhận dạng bậc nhất thuần nhất", title: "Viết ma trận $A$ rồi kết luận $f=L_A$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 2</span>Với mỗi ánh xạ, hỏi: <b>mỗi tọa độ của ảnh có phải bậc nhất thuần nhất theo $x_1,x_2$ không?</b> Nếu có, viết ma trận $A$.</div>`,
            say: "Cách hai: nhận dạng. Em hãy dừng video một phút và thử. Với mỗi ánh xạ, hãy hỏi: mỗi tọa độ của ảnh có phải là biểu thức bậc nhất thuần nhất theo các biến không, nghĩa là không có số hạng tự do, không có tích các biến. Nếu có thì em viết ma trận A. Mình đợi một phút.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$h(x_1,x_2)=(x_2,x_1)$. Viết từng tọa độ dưới dạng $c_1x_1+c_2x_2$:</span></div>$$\text{tọa độ 1}:\ x_2=0\cdot x_1+1\cdot x_2$$$$\text{tọa độ 2}:\ x_1=1\cdot x_1+0\cdot x_2$$`,
            say: "Bước một, với h. Mình viết từng tọa độ của ảnh dưới dạng c một x một cộng c hai x hai. Tọa độ thứ nhất của ảnh là x hai, tức là không nhân x một cộng một nhân x hai. Tọa độ thứ hai là x một, tức là một nhân x một cộng không nhân x hai. Các hệ số c chính là các số trên mỗi dòng của ma trận." },
          { html: R`<div class="step"><b class="n">2</b><span>Dòng $i$ của $A$ = hệ số của tọa độ thứ $i$:</span></div>$$A=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad A\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}x_2\\x_1\end{pmatrix}=h(x)$$`,
            say: "Bước hai: xếp các hệ số thành ma trận. Dòng một là không, một. Dòng hai là một, không. Kiểm tra bằng phép nhân dòng với cột: dòng một nhân cột x một, x hai bằng không nhân x một cộng một nhân x hai bằng x hai; dòng hai cho x một. Đúng bằng h của x. Vậy h bằng L A, và theo ví dụ một chấm hai b, h tuyến tính." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận cho $h$</span>$h=L_A$ với $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ⇒ <b>tuyến tính</b> (Ch. IV, ví dụ 1.2b). Thời gian: ≈ 30 giây.</div>`,
            say: "Kết luận cho h: h bằng L A với A là ma trận không, một, một, không, nên h tuyến tính. Cách này mất khoảng ba mươi giây, nhanh hơn rất nhiều so với hai phút của cách một. Và nó cho em thêm một món quà: ma trận của phép đối xứng qua phân giác thứ nhất, hữu ích cho Bài hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$g(x,y)=xy$: là <b>tích</b> hai biến, không phải bậc nhất. Nếu $g$ tuyến tính thì $g=L_A$, với $A=\big(g(e_1)\ \ g(e_2)\big)$ (Ch. IV, 2.2):</span></div>$$g(e_1)=g(1,0)=0,\quad g(e_2)=g(0,1)=0\ \Rightarrow\ g\equiv0$$`,
            say: "Bước ba, với g. Tọa độ xy là tích hai biến, không phải bậc nhất, nên không viết được thành c một x cộng c hai y. Để chặt chẽ, giả sử g tuyến tính. Khi đó g bằng L A, với A là hai cột g của e một và g của e hai. Mà g của một, không bằng không, g của không, một cũng bằng không. Suy ra g phải bằng không với mọi điểm." },
          { html: R`<div class="box bad"><span class="lbl">Mâu thuẫn</span>Nhưng $g(1,1)=1\neq0$ ⇒ $g$ <b>không</b> tuyến tính.</div><div class="callout">Lập luận “nếu tuyến tính thì phải $=Ax$ với $A$ xác định bởi $f(e_j)$” là bản <b>chặt chẽ</b> của việc nhận dạng.</div>`,
            say: "Nhưng thực tế g của một, một bằng một nhân một bằng một, khác không. Mâu thuẫn. Vậy g không tuyến tính. Em ghi nhớ: lập luận nếu f tuyến tính thì f phải bằng A x, với A có các cột là f của e j, là cách làm chặt chẽ cho việc nhận dạng. Nó dùng được cho mọi ánh xạ có hình dạng khả nghi, và vẫn nhanh hơn cách một." },
          { html: R`<div class="step"><b class="n">4</b><span>$f(x)=x+a$: tọa độ thứ $i$ là $x_i+a_i$ — có <b>số hạng tự do</b> $a_i$.</span></div><div class="box pf"><span class="lbl">Chặt chẽ</span>Nếu $f=L_A$ thì $f(O)=A\cdot O=O$. Nhưng $f(O)=a\neq O$.</div>`,
            say: "Bước bốn, với f. Tọa độ thứ i của f của x là x i cộng a i, có số hạng tự do a i. Vì a khác vectơ không nên có ít nhất một a i khác không. Chặt chẽ hơn: nếu f bằng L A thì f của O bằng A nhân O bằng O. Nhưng f của O bằng O cộng a bằng a, khác O. Mâu thuẫn, nên f không tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Tổng kết Cách 2</span>$h$: viết ma trận $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ⇒ <b>tuyến tính</b>. $g$ (tích $xy$) và $f$ (hằng số $a$) ⇒ <b>không</b>. Mỗi ánh xạ ≈ 15–30 giây.</div>`,
            say: "Tổng kết cách hai. Ánh xạ h viết được thành ma trận không, một, một, không nên tuyến tính. Ánh xạ g có tích x y và ánh xạ f có hằng số a nên không thể viết thành A nhân x, tức là không tuyến tính. Mỗi ánh xạ chỉ mất mười lăm đến ba mươi giây, trừ khi em muốn viết thêm một dòng lập luận chặt chẽ như ở trên." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Loại nhanh bằng phép thử", title: R`Thử $f(O)$, rồi thử $\alpha=2$ hoặc $\alpha=-1$`, scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 3</span>Tính $f(O),\,g(O),\,h(O)$. Ánh xạ nào bị loại ngay? Ánh xạ nào vẫn qua được bài thử?</div>`,
            say: "Cách ba: phép thử loại nhanh. Em hãy dừng video một phút, tính f của O, g của O và h của O. Ánh xạ nào bị loại ngay? Ánh xạ nào vẫn đi qua được bài thử đầu tiên? Với những ánh xạ còn lại, em thử chọn alpha bằng hai và một vectơ đơn giản. Mình đợi một phút.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$f(O)=O+a=a\neq O$ ⇒ loại ngay. Thời gian: ≈ <b>5 giây</b>.</span></div><div class="box bad"><span class="lbl">Kết luận cho $f$</span>Ánh xạ tuyến tính phải có $f(O)=O$ ⇒ $f$ <b>không</b> tuyến tính.</div>`,
            say: "Bước một, với f. Thay x bằng vectơ không: f của O bằng O cộng a bằng a. Vì a khác O nên f của O khác O, mà ánh xạ tuyến tính bắt buộc phải có f của O bằng O. Vậy f bị loại ngay, chưa cần tính gì thêm. Chỉ mất khoảng năm giây. Đây là lý do mình luôn bắt đầu bằng phép thử này." },
          { html: R`<div class="step"><b class="n">2</b><span>$g(O)=g(0,0)=0\cdot0=0=O$ ⇒ <b>qua được</b> bài thử nhưng chưa kết luận gì.</span></div><div class="callout">$f(O)=O$ chỉ là điều kiện <b>cần</b>, không phải điều kiện đủ.</div>`,
            say: "Bước hai, với g. g của không, không bằng không nhân không bằng không, tức là bằng vectơ O của R một. Vậy g qua được bài thử. Nhưng em phải nhớ: f của O bằng O chỉ là điều kiện cần, không phải điều kiện đủ. Qua được bài thử đầu tiên không có nghĩa là tuyến tính. Ta phải thử tiếp với alpha khác." },
          { html: R`<div class="step"><b class="n">3</b><span>Thử (L2) với $\alpha=2$, $x=(1,1)$:</span></div>$$g(2,2)=4,\qquad 2g(1,1)=2\ \Rightarrow\ 4\neq2$$`,
            say: "Bước ba: thử điều kiện L hai với alpha bằng hai và vectơ một, một, là vectơ đơn giản nhất không nằm trên trục. g của hai, hai bằng bốn. Hai nhân g của một, một bằng hai nhân một bằng hai. Bốn khác hai, nên g bị loại. Tổng thời gian khoảng một phút. Em để ý: hai chính là số mà bình phương của nó khác chính nó, nên rất hay làm lộ phi tuyến." },
          { html: R`<div class="step"><b class="n">4</b><span>$h(O)=(0,0)=O$ qua được. Thử $\alpha=-1$, $x=(1,2)$:</span></div>$$h(-1,-2)=(-2,-1)=-h(1,2)\ \checkmark$$`,
            say: "Bước bốn, với h. h của O bằng không, không, qua được. Thử alpha bằng trừ một, vectơ một, hai. h của trừ một, trừ hai bằng trừ hai, trừ một. Còn trừ một nhân h của một, hai, mà h của một, hai bằng hai, một, nên bằng trừ hai, trừ một. Hai vế bằng nhau, h vẫn qua được bài thử." },
          { html: R`<div class="step"><b class="n">5</b><span>Thử (L1) với $x=(1,0)$, $y=(0,1)$:</span></div>$$h(1,1)=(1,1),\qquad h(1,0)+h(0,1)=(0,1)+(1,0)=(1,1)\ \checkmark$$`,
            say: "Bước năm: thử điều kiện L một với hai vectơ đơn vị. h của một, một bằng một, một. Còn h của một, không bằng không, một, h của không, một bằng một, không, cộng lại được một, một. Lại bằng nhau. Vậy h qua cả ba phép thử. Thế nhưng em phải rất tỉnh táo ở chỗ này." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy lớn nhất</span>Phép thử chỉ để <b>BÁC BỎ</b>. $h$ qua mọi phép thử vẫn <b>chưa</b> được kết luận “tuyến tính”. Muốn kết luận “có” phải quay lại Cách 1 hoặc Cách 2.</div>`,
            say: "Bẫy lớn nhất của cách ba: phép thử chỉ dùng để bác bỏ, không dùng để khẳng định. Nếu h qua một trăm phép thử, em vẫn chưa được kết luận h tuyến tính, vì biết đâu phản ví dụ nằm ở một cặp số khác. Muốn kết luận có tuyến tính, bắt buộc quay lại cách một hoặc cách hai. Nhiều bạn mất điểm vì thử vài số thấy đúng rồi ghi tuyến tính." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td>Kiến thức</td><td>Thời gian</td><td>Dùng khi</td></tr><tr><td>① (L)</td><td>Ch. IV §1.1</td><td>≈ 2 phút / ánh xạ</td><td>Chốt “có”</td></tr><tr><td>② $A\,x$</td><td>Ch. IV §1.2, Ch. II</td><td>≈ 30 giây</td><td>Bậc nhất thuần nhất</td></tr><tr><td>③ thử</td><td>Ch. IV §1.1</td><td>≈ 1 phút</td><td>Chốt “không”</td></tr></table>`,
            say: "Bảng so sánh. Cách một, định nghĩa, mất khoảng hai phút cho mỗi ánh xạ, dùng khi cần chốt chắc là có tuyến tính. Cách hai, viết ma trận, chỉ khoảng ba mươi giây, dùng khi công thức bậc nhất thuần nhất. Cách ba, phép thử, khoảng một phút, chuyên dùng để chốt là không tuyến tính. Với bài này, cách nhanh nhất là kết hợp: phép thử cho f, phản ví dụ số cho g, ma trận cho h." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Quy trình thi</span><b>Bước 1</b> — tính $f(O)$ (5 giây): $f(O)\neq O$ ⇒ xong, “không”.<br><b>Bước 2</b> — công thức bậc nhất thuần nhất? ⇒ viết ma trận $A$ (Cách 2) + 1 dòng Cách 1.<br><b>Bước 3</b> — còn nghi ngờ ⇒ phản ví dụ <b>bằng số cụ thể</b> ($\alpha=2$ hoặc $\alpha=-1$).</div>`,
            say: "Quy trình thi tối ưu gồm ba bước. Một: tính f của O, năm giây, nếu khác O thì kết luận không tuyến tính ngay. Hai: nếu công thức bậc nhất thuần nhất, viết ma trận A theo cách hai và thêm một dòng cách một cho chặt. Ba: nếu còn nghi ngờ thì tìm phản ví dụ bằng số cụ thể, thường chọn alpha bằng hai hoặc trừ một. Làm theo thứ tự này em sẽ không bao giờ bị kẹt." },
          { html: R`<table class="mini"><tr><td>$f=x+a$</td><td>Cách 3 · 5 giây</td></tr><tr><td>$g=xy$</td><td>Cách 3: $g(2,2)\neq2g(1,1)$ · 1 phút</td></tr><tr><td>$h=(x_2,x_1)$</td><td>Cách 2 + 1 dòng Cách 1 · 1 phút</td></tr></table><div class="callout">Tổng ≈ <b>2–3 phút</b> thay vì 6 phút nếu cả ba đều làm bằng định nghĩa.</div>`,
            say: "Áp dụng vào bài này. f: dùng cách ba, năm giây. g: f của O không giúp được, phải đưa phản ví dụ g của hai, hai khác hai g của một, một, khoảng một phút. h: dùng cách hai, viết ma trận không, một, một, không, thêm một dòng cách một cho chặt, khoảng một phút. Tổng cộng chừng hai đến ba phút, thay vì sáu phút nếu em cứ làm cả ba bằng định nghĩa." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung cho bài tương tự</span>• Có <b>hằng số cộng thêm</b> ⇒ thử $f(O)$.<br>• Có <b>tích, bình phương, $|\cdot|$, $\sin$, $e^x$, $\ln$</b> ⇒ phản ví dụ số.<br>• Toàn <b>bậc nhất, không hằng số</b> ⇒ ma trận $A$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Thấy hằng số cộng thêm thì thử f của O. Thấy tích hai biến, bình phương, giá trị tuyệt đối, sin, mũ, logarit thì tìm phản ví dụ bằng số. Thấy toàn biểu thức bậc nhất không hằng số thì viết ma trận A và kết luận tuyến tính. Chỉ cần nhìn công thức năm giây là em chọn được cách làm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, cách thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo 1</span>$f(O)=O$ chỉ là điều kiện <b>cần</b>: $g(x,y)=xy$ có $g(O)=0$ nhưng vẫn không tuyến tính.</div><div class="box warn"><span class="lbl">Mẹo 2</span>Dấu hiệu “không tuyến tính”: <b>hằng số cộng thêm, tích $xy$, bình phương, $|x|$, $\sin$, $e^x$, $\ln$</b>.</div>`,
            say: "Mẹo thứ nhất: f của O bằng O chỉ là điều kiện cần. Ví dụ g của x, y bằng x nhân y có g của O bằng không nhưng vẫn không tuyến tính. Mẹo thứ hai: học thuộc các dấu hiệu của ánh xạ không tuyến tính: hằng số cộng thêm, tích hai biến, bình phương, giá trị tuyệt đối, sin, mũ, logarit. Thấy một trong các dấu hiệu đó thì cứ nghi ngờ." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo 3 — trên không gian hàm / đa thức</span>Các ánh xạ sau đều <b>tuyến tính</b>: lấy đạo hàm $f\mapsto f'$; lấy tích phân; nhân với hàm cố định $f\mapsto a(x)f$; thế $P(X)\mapsto P(X+h)$; lấy giá trị $P\mapsto P(1)$.</div>`,
            say: "Mẹo thứ ba, khi đề cho ánh xạ trên không gian hàm hoặc đa thức: đạo hàm, tích phân, nhân với một hàm cố định, thế P của X thành P của X cộng h, hay lấy giá trị P của một, tất cả đều tuyến tính. Còn bình phương hàm, lấy giá trị tuyệt đối hay cộng thêm một hàm hằng thì không. Nhận ra nhanh các mẫu này giúp em tiết kiệm rất nhiều thời gian." }
        ]},
        { title: "Thử lại trong 30 giây và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box pf"><span class="lbl">Thử lại đáp số “$h$ tuyến tính”</span>Chọn $x=(1,2)$, $y=(3,-1)$, $\alpha=2$, $\beta=-1$:$$h(\alpha x+\beta y)=h(-1,5)=(5,-1)$$$$\alpha h(x)+\beta h(y)=2(2,1)-(-1,3)=(5,-1)$$</div>`,
            say: "Cách thử lại trong ba mươi giây. Chọn số cụ thể, chẳng hạn x bằng một, hai; y bằng ba, trừ một; alpha bằng hai; beta bằng trừ một. Vectơ alpha x cộng beta y bằng hai trừ ba, bốn cộng một, tức trừ một, năm. h của nó bằng năm, trừ một. Còn hai nhân h của x, tức hai nhân hai, một, trừ h của y, tức trừ trừ một, ba, bằng bốn, hai cộng một, trừ ba, bằng năm, trừ một. Khớp." },
          { html: R`<div class="box bad"><span class="lbl">Lỗi hay gặp</span>① Thử vài số thấy đúng rồi kết luận “tuyến tính” (sai logic).<br>② Quên điều kiện $a\neq O$ (khi $a=O$ thì $f=\mathrm{id}$ tuyến tính).<br>③ Chọn phản ví dụ mà hai vế lại bằng nhau (ví dụ $\alpha=1$).<br>④ Nhầm phép tịnh tiến ở lớp 11 (“dời hình”) với tuyến tính.</div>`,
            say: "Bốn lỗi hay gặp. Một: thử vài số thấy đúng rồi kết luận tuyến tính, sai về logic. Hai: quên điều kiện a khác vectơ không. Ba: chọn phản ví dụ nhưng hai vế lại bằng nhau, chẳng hạn chọn alpha bằng một thì điều kiện L hai luôn đúng, em nên chọn alpha bằng hai hoặc trừ một. Bốn: nhầm phép tịnh tiến ở lớp mười một, là phép dời hình, với ánh xạ tuyến tính. Tịnh tiến làm dịch gốc nên không tuyến tính." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và ba điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>$f(x)=x+a$ ($a\neq O$): <b>không</b> tuyến tính ($f(O)=a\neq O$).<br>$g(x,y)=xy$: <b>không</b> ($g(2,2)=4\neq2g(1,1)=2$).<br>$h(x_1,x_2)=(x_2,x_1)$: <b>tuyến tính</b> ($h=L_A$, $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$).</div>`,
            say: "Tổng kết đáp số. f của x bằng x cộng a, với a khác O, không tuyến tính vì f của O bằng a khác O. g của x, y bằng x nhân y không tuyến tính vì g của hai, hai bằng bốn khác hai g của một, một bằng hai. h của x một, x hai bằng x hai, x một tuyến tính, vì h bằng L A với A là ma trận không, một, một, không." },
          { html: R`<div class="box sum"><span class="lbl">Ba điều cần nhớ</span>① Muốn nói <b>“có”</b>: chứng minh với mọi $x,y,\alpha,\beta$ hoặc viết $f=L_A$.<br>② Muốn nói <b>“không”</b>: một phản ví dụ bằng số, hoặc $f(O)\neq O$.<br>③ Luôn bắt đầu bằng $f(O)$, rồi nhìn công thức: <b>bậc nhất thuần nhất</b> hay không.</div>`,
            say: "Ba điều cần nhớ. Một: muốn nói có tuyến tính, phải chứng minh với mọi x, y, alpha, beta, hoặc viết được f bằng A nhân x. Hai: muốn nói không, chỉ cần một phản ví dụ bằng số cụ thể, hoặc f của O khác O. Ba: luôn bắt đầu bằng f của O, rồi nhìn công thức xem có bậc nhất thuần nhất hay không. Chúc em làm tốt dạng bài này. Hẹn gặp lại ở các video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
