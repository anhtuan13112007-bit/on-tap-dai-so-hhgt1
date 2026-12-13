/* Video giải bài — Chương 4, e1: Bài 1 — Giáo trình (các ánh xạ nào là tuyến tính, ý a–f) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e1"] = {
    id: "g-e1", title: "Bài 1 — Ánh xạ nào là tuyến tính (tịnh tiến, đối xứng, vị tự, quay, hàm phi tuyến)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 1 — các ý a), b), c)</span>a) $f:\mathbb R^n\to\mathbb R^n$, $f(x)=x+a$ (tịnh tiến theo $a$).<br>b) $f(x)=-x$ (đối xứng qua tâm).<br>c) $f:\mathbb R^2\to\mathbb R^2$, $f(x_1,x_2)=(x_2,x_1)$ (đối xứng qua phân giác thứ I).</div>`,
            say: "Chào em. Bài một của giáo trình hỏi: các ánh xạ sau, ánh xạ nào là tuyến tính. Ý a: phép tịnh tiến, f của x bằng x cộng a, vectơ a thuộc R n. Ý b: phép đối xứng qua tâm, f của x bằng trừ x. Ý c: phép đối xứng qua phân giác thứ nhất, f của x một, x hai bằng x hai, x một. Mình đọc chậm để em gạch chân dữ kiện." },
          { html: R`<div class="box q"><span class="lbl">Bài 1 — các ý d), e), f)</span>d) $f(x)=kx$, $k>0$ (vị tự tỉ số $k$).<br>e) $f(x,y)=(x\cos\varphi-y\sin\varphi,\ x\sin\varphi+y\cos\varphi)$ (quay góc $\varphi$).<br>f) $f(x,y)=xy$, $g(x,y)=\sin x$, $h(x,y)=e^x\ln(1+|y|)$ trên $\mathbb R^2\to\mathbb R$.</div>`,
            say: "Tiếp theo. Ý d: phép vị tự tỉ số k, f của x bằng k x, với k dương. Ý e: phép quay góc phi, f của x, y bằng x cos phi trừ y sin phi, và x sin phi cộng y cos phi. Ý f: ba hàm hai biến lấy giá trị thực. f của x, y bằng x nhân y. g của x, y bằng sin x. h của x, y bằng e mũ x nhân logarit tự nhiên của một cộng giá trị tuyệt đối của y." },
          { html: R`<div class="chips"><span class="chip c1">a): có hằng số $a$</span><span class="chip c2">b), c), d), e): bậc nhất thuần nhất</span><span class="chip c3">f): tích, $\sin$, $e^x$, $\ln|\cdot|$</span></div><div class="callout">6 ý, nhưng chỉ có <b>3 kiểu</b> công thức. Biết nhận kiểu là làm xong bài trong vài phút.</div>`,
            say: "Gạch chân dữ kiện. Sáu ý nhưng chỉ có ba kiểu công thức. Ý a có hằng số cộng thêm. Các ý b, c, d, e đều là biểu thức bậc nhất thuần nhất theo tọa độ, vì đều là phép biến đổi hình học giữ gốc. Ý f là các hàm có tích, sin, mũ và giá trị tuyệt đối, rõ ràng không bậc nhất. Biết nhận ra kiểu công thức là em làm xong cả bài chỉ trong vài phút." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1 — kiểm tra tính tuyến tính", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dạng 1 — Tuyến tính?</span>Đề cho công thức $f(x)$, hỏi có tuyến tính không.<br><b>Ba cách:</b> ① định nghĩa (L) &nbsp; ② nhận dạng $f=L_A$ &nbsp; ③ phép thử / phản ví dụ.</div>`,
            say: "Bài này thuộc dạng một: kiểm tra tính tuyến tính. Đề cho công thức, hỏi có tuyến tính không. Dạng này có ba cách. Cách một: dùng định nghĩa, chứng minh f của alpha x cộng beta y bằng alpha f của x cộng beta f của y. Cách hai: nhận dạng bậc nhất thuần nhất rồi viết f bằng L A. Cách ba: phép thử và phản ví dụ bằng số." },
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách tối ưu</b></td></tr><tr><td>a)</td><td>③ thử $f(O)$</td></tr><tr><td>b) c) d) e)</td><td>② viết ma trận $A$</td></tr><tr><td>f)</td><td>③ phản ví dụ số</td></tr></table>`,
            say: "Kế hoạch cho sáu ý. Ý a: dùng cách ba, thử f của O. Các ý b, c, d, e: dùng cách hai, viết ma trận A, mỗi ý khoảng mười lăm giây. Ý f: dùng cách ba, mỗi hàm một phản ví dụ bằng số. Sau đó mình làm lại các ý b, c, d, e bằng cách một để em thấy rõ cách hai nhanh hơn bao nhiêu. Em cứ yên tâm, mình đi thật chậm." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo hình học</span>Mọi phép biến đổi <b>giữ gốc $O$</b> (đối xứng qua tâm $O$, đối xứng qua đường thẳng đi qua $O$, vị tự tâm $O$, quay quanh $O$) đều tuyến tính; phép <b>tịnh tiến</b> thì không.</div>`,
            say: "Có một mẹo hình học để dự đoán nhanh. Các phép biến đổi giữ nguyên gốc tọa độ O, như đối xứng qua tâm O, đối xứng qua đường thẳng đi qua O, vị tự tâm O, quay quanh O, đều là tuyến tính. Còn phép tịnh tiến làm dịch gốc đi nơi khác, nên không tuyến tính. Dự đoán này khớp đúng với phân loại bốn ý b đến e và ý a mà mình vừa lập." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại lý thuyết cho cả ba cách", scenes: [
        { title: "Định nghĩa và f(O)=O", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV, 1.1 — Định nghĩa</span>$f$ tuyến tính $\iff f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$ với mọi $x,y,\alpha,\beta$ (gộp (L1) $f(x+y)=f(x)+f(y)$ và (L2) $f(\alpha x)=\alpha f(x)$).</div>`,
            say: "Nhắc lại lý thuyết. Mục một chấm một: ánh xạ f là tuyến tính khi f của alpha x cộng beta y bằng alpha f của x cộng beta f của y, với mọi x, y và mọi alpha, beta. Điều kiện này gộp hai điều kiện: L một, ảnh của tổng bằng tổng các ảnh, và L hai, ảnh của alpha x bằng alpha nhân ảnh của x. Cách một sẽ dùng thẳng định nghĩa này." },
          { html: R`<div class="box thm"><span class="lbl">Tính chất</span>$f$ tuyến tính ⇒ $f(O)=O$, vì $f(O)=f(0\cdot O)=0\cdot f(O)=O$.</div><div class="callout">Phản đảo: $f(O)\neq O$ ⇒ <b>không</b> tuyến tính. Đây là cơ sở của Cách 3.</div>`,
            say: "Tính chất thứ hai: ánh xạ tuyến tính thì f của O bằng O. Chứng minh: O bằng không nhân O, nên f của O bằng f của không nhân O, bằng không nhân f của O, bằng O. Lấy phản đảo: nếu f của O khác O thì f chắc chắn không tuyến tính. Đây là phép thử mười giây của cách ba. Nhưng nhớ nhé, f của O bằng O chưa đủ để kết luận tuyến tính." }
        ]},
        { title: "L_A và nhận dạng", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Ch. IV, ví dụ 1.2b · Ch. II</span>$L_A(x)=Ax$ tuyến tính, vì $A(\alpha x+\beta y)=\alpha Ax+\beta Ay$.</div><div class="box thm"><span class="lbl">Ch. IV, 2.2 (Bài 3)</span>Mọi ánh xạ tuyến tính $K^n\to K^m$ có dạng $Ax$ ⇒ mỗi tọa độ của ảnh là <b>bậc nhất, không hằng số tự do</b>.</div>`,
            say: "Cách hai dựa vào hai kết quả. Thứ nhất, ví dụ một chấm hai b: ánh xạ L A, biến x thành A nhân x, luôn tuyến tính, vì phép nhân ma trận có tính chất phân phối của chương hai. Thứ hai, mục hai chấm hai và bài ba: mọi ánh xạ tuyến tính từ K n vào K m đều có dạng A nhân x. Vậy ánh xạ tuyến tính trên K n chính là ánh xạ có mỗi tọa độ là bậc nhất thuần nhất." },
          { html: R`<div class="box warn"><span class="lbl">Logic phản ví dụ</span>Kết luận <b>“có”</b>: chứng minh với <b>mọi</b> $x,y,\alpha,\beta$.<br>Kết luận <b>“không”</b>: <b>một</b> cặp số cụ thể làm hỏng (L1) hoặc (L2) là đủ.</div>`,
            say: "Một điểm logic cuối: muốn kết luận có tuyến tính phải chứng minh với mọi x, y, alpha, beta, thử vài số chưa đủ. Muốn kết luận không tuyến tính, chỉ cần một cặp số cụ thể làm hỏng điều kiện L một hoặc L hai. Mình sẽ dùng triệt để điều này ở ý f, nơi mỗi hàm chỉ cần một phản ví dụ." }
        ]}
      ]},

      /* ================= Ý a) ================= */
      { sec: "Ý a) — Cách 3: thử f(O)", title: "Phép tịnh tiến $f(x)=x+a$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — ý a)</span>Tính $f(O)$. Phép tịnh tiến theo $a\neq O$ có tuyến tính không?</div>`,
            say: "Ý a. Em hãy dừng video một phút, thử tính f của O và cho biết phép tịnh tiến có tuyến tính không. Nhớ kiểm tra cả trường hợp a bằng vectơ không. Xong thì bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Thay $x=O$ vào công thức:</span></div>$$f(O)=O+a=a$$`,
            say: "Bước một: thay x bằng vectơ không vào công thức f của x bằng x cộng a. Ta được f của O bằng O cộng a, bằng a. Rất nhanh, chỉ vài giây." },
          { html: R`<div class="step"><b class="n">2</b><span>Nếu $a\neq O$ thì $f(O)=a\neq O$. Mà ánh xạ tuyến tính phải có $f(O)=O$ (Ch. IV, 1.1).</span></div><div class="box bad"><span class="lbl">Kết luận a)</span>$a\neq O$ ⇒ $f$ <b>không</b> tuyến tính.</div>`,
            say: "Bước hai: nếu a khác vectơ không thì f của O bằng a khác O. Nhưng ánh xạ tuyến tính bắt buộc f của O bằng O, theo mục một chấm một. Vậy phép tịnh tiến theo vectơ a khác không không phải ánh xạ tuyến tính. Đây là kết luận của ý a." },
          { html: R`<div class="box pf"><span class="lbl">Kiểm lại bằng (L1)</span>$f(x+y)=x+y+a$ nhưng $f(x)+f(y)=x+y+2a$ ⇒ lệch nhau đúng $a$.</div><div class="callout">Nếu $a=O$ thì $f=\mathrm{id}$, tuyến tính. Ghi rõ điều kiện $a\neq O$ trong bài làm!</div>`,
            say: "Kiểm lại bằng điều kiện L một cho chắc. f của x cộng y bằng x cộng y cộng a. Còn f của x cộng f của y bằng x cộng y cộng hai a. Hai vế lệch nhau đúng một vectơ a, khác không. Chú ý: nếu a bằng vectơ không thì f là ánh xạ đồng nhất và tuyến tính, nên trong bài làm em phải ghi rõ điều kiện a khác vectơ không, kẻo bị trừ điểm." }
        ]}
      ]},

      /* ================= Ý b)-e) CÁCH 2 ================= */
      { sec: "Ý b), c), d), e) — Cách 2: nhận dạng bậc nhất", title: "Viết ma trận $A$ cho bốn phép biến đổi hình học", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — b), c), d), e)</span>Với mỗi ý: viết từng tọa độ của ảnh dạng $c_1x_1+c_2x_2$, rồi xếp hệ số thành ma trận $A$.</div>`,
            say: "Bây giờ bốn ý b, c, d, e bằng cách hai. Em hãy dừng video hai phút. Với mỗi ý, viết từng tọa độ của ảnh dưới dạng c một x một cộng c hai x hai, rồi xếp các hệ số thành ma trận A. Với ý b và d, ma trận cỡ n nhân n nên chỉ cần viết gọn. Xong thì bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>b) $f(x)=-x$: tọa độ $i$ của ảnh là $-x_i=0\cdot x_1+\cdots+(-1)\cdot x_i+\cdots+0\cdot x_n$.</span></div>$$A=-I_n,\qquad f(x)=(-I_n)\,x$$`,
            say: "Ý b, f của x bằng trừ x. Tọa độ thứ i của ảnh là trừ x i, tức là các hệ số đều bằng không, trừ hệ số của x i bằng trừ một. Xếp lại, mỗi dòng có đúng một số trừ một trên đường chéo. Đó là ma trận trừ I n, với I n là ma trận đơn vị. Vậy f của x bằng trừ I n nhân x, là L A, nên tuyến tính." },
          { html: R`<div class="step"><b class="n">2</b><span>c) $f(x_1,x_2)=(x_2,x_1)$: tọa độ 1 là $0\cdot x_1+1\cdot x_2$, tọa độ 2 là $1\cdot x_1+0\cdot x_2$.</span></div>$$A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$`,
            say: "Ý c, đổi chỗ hai tọa độ. Tọa độ thứ nhất của ảnh là x hai, bằng không nhân x một cộng một nhân x hai, nên dòng một là không, một. Tọa độ thứ hai là x một, bằng một nhân x một cộng không nhân x hai, nên dòng hai là một, không. Ma trận A là không, một, một, không, nên f tuyến tính." },
          { html: R`<div class="step"><b class="n">3</b><span>d) $f(x)=kx$: tọa độ $i$ là $kx_i$, hệ số $k$ trên đường chéo, $0$ ở nơi khác.</span></div>$$A=kI_n,\qquad f(x)=(kI_n)\,x$$`,
            say: "Ý d, phép vị tự tỉ số k. Tọa độ thứ i của ảnh là k x i, nên hệ số k nằm trên đường chéo và các chỗ khác bằng không. Ma trận là k nhân I n. Vậy f bằng L A, tuyến tính. Em để ý: ý b chính là trường hợp k bằng trừ một của ý d. Và điều kiện k dương của đề không cần thiết, k bằng số thực nào thì f cũng tuyến tính." },
          { html: R`<div class="step"><b class="n">4</b><span>e) Quay: $\varphi$ là <b>hằng số</b>, nên $x\cos\varphi-y\sin\varphi$ là bậc nhất theo $x,y$ với hệ số $\cos\varphi,-\sin\varphi$.</span></div>$$A=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$$`,
            say: "Ý e, phép quay. Em đừng hoảng vì thấy cos và sin. Góc phi là hằng số cố định, nên cos phi và sin phi chỉ là các số. Tọa độ thứ nhất, x cos phi trừ y sin phi, là bậc nhất theo x và y, với hệ số cos phi và trừ sin phi. Tọa độ thứ hai, x sin phi cộng y cos phi, có hệ số sin phi và cos phi. Xếp lại thành ma trận quay." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại e) với $\varphi=90^\circ$</span>$A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, $f(1,0)=(0,1)$: $e_1$ quay $90^\circ$ thành $e_2$. ✔</div><div class="box ok"><span class="lbl">Kết luận b), c), d), e)</span>Đều có dạng $f=L_A$ ⇒ <b>tuyến tính</b> (Ch. IV, ví dụ 1.2b). Mỗi ý ≈ 15 giây.</div>`,
            say: "Thử lại ý e bằng một góc quen thuộc. Với phi bằng chín mươi độ, cos bằng không, sin bằng một, ma trận là không, trừ một, một, không. Vectơ một, không biến thành không, một: vectơ e một quay chín mươi độ thành e hai. Đúng với hình học. Kết luận: cả bốn ý b, c, d, e đều có dạng L A nên đều tuyến tính. Mỗi ý mất khoảng mười lăm giây." }
        ]}
      ]},

      /* ================= CÁCH 1 CHO b-e ================= */
      { sec: "Cách 1 — Định nghĩa (L) cho b), c), d), e)", title: "Làm lại bằng định nghĩa để thấy vì sao dài hơn", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 1</span>Chứng minh trực tiếp (L) cho ý d) $f(x)=kx$ và ý c) $f(x_1,x_2)=(x_2,x_1)$.</div>`,
            say: "Cách một: chứng minh bằng định nghĩa. Em hãy dừng video và tự chứng minh điều kiện L cho ý d, rồi cho ý c. Đây là cách làm chắc chắn nhất, không phụ thuộc kiến thức về ma trận, nhưng dài hơn. Em thử một phút rưỡi.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>d) Với $x,y$, $\alpha,\beta$ bất kỳ:</span></div>$$f(\alpha x+\beta y)=k(\alpha x+\beta y)=\alpha(kx)+\beta(ky)=\alpha f(x)+\beta f(y)$$`,
            say: "Ý d. Lấy x, y bất kỳ và alpha, beta bất kỳ. f của alpha x cộng beta y bằng k nhân alpha x cộng beta y. Dùng tính chất phân phối và giao hoán của phép nhân với số, tức tiên đề V sáu và V bảy của chương ba, ta được alpha nhân k x cộng beta nhân k y. Đó chính là alpha f của x cộng beta f của y. Vậy f tuyến tính. Ý b là trường hợp k bằng trừ một." },
          { html: R`<div class="step"><b class="n">2</b><span>c) $\alpha x+\beta y=(\alpha x_1+\beta y_1,\ \alpha x_2+\beta y_2)$; đổi chỗ hai tọa độ:</span></div>$$f(\alpha x+\beta y)=(\alpha x_2+\beta y_2,\ \alpha x_1+\beta y_1)=\alpha(x_2,x_1)+\beta(y_2,y_1)$$`,
            say: "Ý c. Vectơ alpha x cộng beta y có tọa độ là alpha x một cộng beta y một, và alpha x hai cộng beta y hai. Áp dụng f là đổi chỗ hai tọa độ, ta được alpha x hai cộng beta y hai, rồi alpha x một cộng beta y một. Tách thành phần alpha và phần beta: alpha nhân x hai, x một, cộng beta nhân y hai, y một. Đó là alpha f của x cộng beta f của y." },
          { html: R`<div class="step"><b class="n">3</b><span>e) Tọa độ thứ nhất của $f(\alpha u+\beta v)$, với $u=(x,y)$, $v=(x',y')$:</span></div>$$(\alpha x+\beta x')\cos\varphi-(\alpha y+\beta y')\sin\varphi=\alpha(x\cos\varphi-y\sin\varphi)+\beta(x'\cos\varphi-y'\sin\varphi)$$`,
            say: "Ý e, dài nhất. Lấy hai vectơ u bằng x, y và v bằng x phẩy, y phẩy. Tọa độ thứ nhất của f của alpha u cộng beta v là alpha x cộng beta x phẩy nhân cos phi, trừ alpha y cộng beta y phẩy nhân sin phi. Nhóm các số hạng theo alpha và theo beta: alpha nhân x cos phi trừ y sin phi, cộng beta nhân x phẩy cos phi trừ y phẩy sin phi. Đó là alpha lần tọa độ thứ nhất của f của u, cộng beta lần tọa độ thứ nhất của f của v." },
          { html: R`<div class="step"><b class="n">4</b><span>Tọa độ thứ hai tương tự:</span></div>$$(\alpha x+\beta x')\sin\varphi+(\alpha y+\beta y')\cos\varphi=\alpha(x\sin\varphi+y\cos\varphi)+\beta(x'\sin\varphi+y'\cos\varphi)$$`,
            say: "Tọa độ thứ hai làm hoàn toàn tương tự: alpha x cộng beta x phẩy nhân sin phi, cộng alpha y cộng beta y phẩy nhân cos phi. Nhóm lại thành alpha nhân x sin phi cộng y cos phi, cộng beta nhân x phẩy sin phi cộng y phẩy cos phi. Vậy cả hai tọa độ đều thỏa, suy ra f của alpha u cộng beta v bằng alpha f của u cộng beta f của v. Phép quay tuyến tính." },
          { html: R`<table class="mini"><tr><td>Ý</td><td>Cách 2</td><td>Cách 1</td></tr><tr><td>b), d)</td><td>≈ 15 giây</td><td>≈ 1 phút</td></tr><tr><td>c)</td><td>≈ 15 giây</td><td>≈ 1 phút</td></tr><tr><td>e)</td><td>≈ 20 giây</td><td>≈ 3 phút</td></tr></table><div class="callout">Cách 1 chặt chẽ nhưng dài. Ở ý e, ma trận ngắn hơn nhiều lần.</div>`,
            say: "So sánh thời gian. Với ý b và d, cách hai mất khoảng mười lăm giây, cách một mất một phút. Ý c cũng vậy. Còn ý e, phép quay, cách hai mất hai mươi giây nhưng cách một mất cả ba phút vì phải viết hai tọa độ với sin và cos. Cách một chắc chắn hơn nhưng dài. Vì vậy trong bài thi, em dùng cách hai làm chính, chỉ thêm một dòng cách một khi muốn làm bài thật chặt." }
        ]}
      ]},

      /* ================= Ý f) ================= */
      { sec: "Ý f) — Cách 3: phản ví dụ bằng số", title: R`Ba hàm $f=xy$, $g=\sin x$, $h=e^x\ln(1+|y|)$`, scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — ý f)</span>Với mỗi hàm: tính giá trị tại $O$; rồi tìm <b>một</b> cặp số làm hỏng (L1) hoặc (L2).</div>`,
            say: "Ý f, ba hàm hai biến. Em hãy dừng video hai phút. Với mỗi hàm, tính giá trị tại điểm O trước, rồi tìm một cặp số cụ thể làm hỏng điều kiện L một hoặc L hai. Gợi ý: với f thử alpha bằng hai, với g thử cộng hai vectơ, với h thử alpha bằng trừ một. Xong thì bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Giá trị tại gốc:</span></div>$$f(0,0)=0,\quad g(0,0)=\sin0=0,\quad h(0,0)=e^0\ln1=0$$<div class="callout">Cả ba đều $=0=O$ ⇒ phép thử $f(O)$ <b>không giúp được</b>. Phải đưa phản ví dụ.</div>`,
            say: "Bước một: giá trị tại gốc. f của không, không bằng không. g của không, không bằng sin không, bằng không. h của không, không bằng e mũ không nhân logarit của một, bằng một nhân không, bằng không. Cả ba đều bằng không, nên phép thử f của O không loại được hàm nào. Đây là chỗ nhiều bạn kẹt, vì tưởng qua phép thử là tuyến tính. Ta phải đưa phản ví dụ cụ thể." },
          { html: R`<div class="step"><b class="n">2</b><span>$f(x,y)=xy$, thử (L2) với $\alpha=2$, vector $(1,1)$:</span></div>$$f\big(2\cdot(1,1)\big)=f(2,2)=4$$$$2f(1,1)=2\cdot1=2$$`,
            say: "Bước hai, hàm f của x, y bằng x nhân y. Thử điều kiện L hai với alpha bằng hai và vectơ một, một. f của hai nhân một, một, tức f của hai, hai, bằng hai nhân hai bằng bốn. Hai nhân f của một, một bằng hai nhân một nhân một bằng hai. Bốn khác hai." },
          { html: R`<div class="box bad"><span class="lbl">Kết luận $f$</span>$f(2x)=4\neq2f(x)=2$ ⇒ vi phạm (L2) ⇒ $f=xy$ <b>không</b> tuyến tính.</div>`,
            say: "Vậy f của hai x khác hai f của x, điều kiện L hai bị vi phạm, hàm x nhân y không tuyến tính. Em nhớ: tích hai biến, bậc hai, nên nhân vectơ với hai thì giá trị nhân với bốn, chứ không phải với hai. Đó là lý do alpha bằng hai làm lộ ra ngay." },
          { html: R`<div class="step"><b class="n">3</b><span>$g(x,y)=\sin x$, thử (L1) với $x=y=(\tfrac\pi2,0)$:</span></div>$$g(\tfrac\pi2,0)+g(\tfrac\pi2,0)=1+1=2$$$$g\big((\tfrac\pi2,0)+(\tfrac\pi2,0)\big)=g(\pi,0)=\sin\pi=0$$`,
            say: "Bước ba, hàm g của x, y bằng sin x. Thử điều kiện L một, lấy hai vectơ cùng bằng pi trên hai, không. g của pi trên hai, không bằng sin pi trên hai bằng một. Cộng hai lần được hai. Còn tổng hai vectơ là pi, không, và g của pi, không bằng sin pi bằng không. Hai khác không." },
          { html: R`<div class="box bad"><span class="lbl">Kết luận $g$</span>$g(u+v)=0\neq2=g(u)+g(v)$ ⇒ vi phạm (L1) ⇒ $g=\sin x$ <b>không</b> tuyến tính.</div><div class="callout">Lưu ý: $\sin(\alpha+\beta)\neq\sin\alpha+\sin\beta$ nói chung (lượng giác lớp 11).</div>`,
            say: "Vậy g của tổng không bằng tổng các g, điều kiện L một bị vi phạm. Hàm sin x không tuyến tính. Đây cũng là kiến thức lượng giác lớp mười một: sin của tổng khác tổng các sin, ví dụ sin pi bằng không nhưng sin pi trên hai cộng sin pi trên hai bằng hai. Một phản ví dụ là đủ điểm." },
          { html: R`<div class="step"><b class="n">4</b><span>$h(x,y)=e^x\ln(1+|y|)$, thử (L2) với $\alpha=-1$, vector $(0,1)$:</span></div>$$h(0,-1)=e^0\ln(1+|-1|)=\ln2$$$$-h(0,1)=-e^0\ln(1+1)=-\ln2$$`,
            say: "Bước bốn, hàm h. Giá trị tuyệt đối làm ta nghĩ ngay đến alpha bằng trừ một. Lấy vectơ không, một. h của không, trừ một bằng e mũ không nhân logarit của một cộng giá trị tuyệt đối của trừ một, bằng một nhân logarit hai, tức logarit hai. Còn trừ một nhân h của không, một bằng trừ một nhân logarit hai, tức trừ logarit hai." },
          { html: R`<div class="box bad"><span class="lbl">Kết luận $h$</span>$\ln2\neq-\ln2$ (vì $\ln2>0$) ⇒ vi phạm (L2) với $\alpha=-1$ ⇒ $h$ <b>không</b> tuyến tính.</div><div class="callout">Cách khác: $h(0,2)=\ln3$ nhưng $2h(0,1)=2\ln2=\ln4$.</div>`,
            say: "Logarit hai dương nên khác trừ logarit hai. Điều kiện L hai bị vi phạm với alpha bằng trừ một, h không tuyến tính. Nếu em không nghĩ ra giá trị tuyệt đối, còn một phản ví dụ khác với alpha bằng hai: h của không, hai bằng logarit ba, còn hai h của không, một bằng hai logarit hai, bằng logarit bốn. Logarit ba khác logarit bốn. Cả hai cách đều được." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td>Kiến thức</td><td>Thời gian</td><td>Dùng cho</td></tr><tr><td>① (L)</td><td>Ch. IV §1.1</td><td>1–3 phút / ý</td><td>chốt “có”</td></tr><tr><td>② $Ax$</td><td>Ch. IV §1.2, Ch. II</td><td>≈ 15 giây / ý</td><td>b) c) d) e)</td></tr><tr><td>③ thử</td><td>Ch. IV §1.1</td><td>5 giây – 1 phút</td><td>a), f)</td></tr></table>`,
            say: "Bảng so sánh. Cách một, định nghĩa, từ một đến ba phút cho mỗi ý. Cách hai, viết ma trận, khoảng mười lăm giây cho mỗi ý, dùng cho các ý b, c, d, e. Cách ba, phép thử và phản ví dụ, từ năm giây đến một phút, dùng cho ý a và ý f. Nếu làm hết bằng định nghĩa, cả bài mất khoảng mười lăm phút. Kết hợp ba cách như trên, chỉ còn khoảng năm đến sáu phút." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span>Quét nhanh cả 6 ý:<br>a) thử $f(O)=a\neq O$ ⇒ loại.<br>b)–e) viết ma trận $-I_n$, $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $kI_n$, ma trận quay.<br>f) mỗi hàm một phản ví dụ số ($\alpha=2$; $x=y=(\frac\pi2,0)$; $\alpha=-1$).</div>`,
            say: "Cách làm tối ưu khi thi: quét nhanh cả sáu ý. Ý a, thử f của O bằng a khác O, loại. Ý b đến e, viết ma trận trừ I n, ma trận không, một, một, không, ma trận k I n và ma trận quay, mỗi ý một dòng. Ý f, mỗi hàm đưa một phản ví dụ bằng số: alpha bằng hai cho x nhân y, hai vectơ pi trên hai cho sin x, alpha bằng trừ một cho h. Cả bài chỉ cần trình bày khoảng mười dòng." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc cho bài tương tự</span>• Phép biến đổi hình học <b>giữ gốc</b> ⇒ tuyến tính ⇒ viết ma trận.<br>• Có <b>hằng số cộng thêm</b> ⇒ $f(O)\neq O$.<br>• Có <b>tích, $\sin$, $e^x$, $\ln$, $|\cdot|$</b> ⇒ phản ví dụ số.</div>`,
            say: "Quy tắc chung để áp dụng cho các bài tương tự. Phép biến đổi hình học giữ nguyên gốc thì tuyến tính, viết ma trận bằng cách tìm ảnh của e một và e hai. Có hằng số cộng thêm thì chắc chắn f của O khác O. Có tích hai biến, sin, mũ, logarit hay giá trị tuyệt đối thì đưa phản ví dụ số. Ba quy tắc này bao phủ gần như mọi bài kiểu này trong đề thi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, cách thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo 1 — phép quay</span>$\varphi$ là <b>hằng số</b>, nên $x\cos\varphi-y\sin\varphi$ vẫn là bậc nhất theo $x,y$ — đừng thấy $\cos,\sin$ mà tưởng phi tuyến.</div><div class="box warn"><span class="lbl">Mẹo 2 — giá trị tuyệt đối</span>Thấy $|y|$ thì thử ngay $\alpha=-1$; thấy $\sin$ thì thử cộng hai vector.</div>`,
            say: "Các mẹo nhìn nhanh. Mẹo một: ở phép quay, góc phi là hằng số, nên cos phi và sin phi chỉ là hệ số. Em đừng thấy cos, sin mà vội kết luận phi tuyến. Mẹo hai: thấy giá trị tuyệt đối thì thử ngay alpha bằng trừ một, vì giá trị tuyệt đối không đổi dấu. Thấy sin thì thử cộng hai vectơ. Hai mẹo này giúp em tìm phản ví dụ trong chưa đến một phút." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại 20 giây — ý c)</span>$A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $A\begin{pmatrix}3\\5\end{pmatrix}=\begin{pmatrix}5\\3\end{pmatrix}=f(3,5)$ ✔. Ý e) $\varphi=90^\circ$: $f(1,0)=(0,1)$ ✔.</div>`,
            say: "Thử lại đáp số trong hai mươi giây. Với ý c, nhân ma trận không, một, một, không với cột ba, năm được năm, ba, đúng bằng f của ba, năm. Với ý e, chọn phi bằng chín mươi độ, f của một, không phải bằng không, một. Em thử lại đúng một vectơ cụ thể là bắt được hầu hết các lỗi viết sai ma trận, ví dụ viết nhầm dấu hoặc nhầm hàng với cột." },
          { html: R`<div class="box bad"><span class="lbl">Bẫy</span>① Tịnh tiến theo $a=O$ thì lại tuyến tính ($f=\mathrm{id}$) — ghi rõ điều kiện $a\neq O$.<br>② $f(O)=O$ <b>không</b> đủ: cả ba hàm ở ý f đều có giá trị $0$ tại $O$.<br>③ Chọn $\alpha=1$ làm phản ví dụ: luôn đúng, vô nghĩa.<br>④ Kết luận “tuyến tính” sau vài lần thử số.</div>`,
            say: "Các bẫy hay gặp. Một: phép tịnh tiến theo vectơ không lại là ánh xạ đồng nhất, tuyến tính, nên phải ghi rõ a khác vectơ không. Hai: f của O bằng O không đủ để kết luận tuyến tính, cả ba hàm ở ý f đều bằng không tại gốc mà không hàm nào tuyến tính. Ba: chọn alpha bằng một làm phản ví dụ thì vô nghĩa. Bốn: thử vài số thấy đúng rồi kết luận có tuyến tính, đó là sai logic." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box ok"><span class="lbl">Đáp số Bài 1</span><b>Tuyến tính:</b> b), c), d), e).<br><b>Không tuyến tính:</b> a) (khi $a\neq O$) và cả ba hàm $f,g,h$ ở f).</div>`,
            say: "Tổng kết đáp số bài một. Các ánh xạ tuyến tính là ý b, đối xứng qua tâm, ý c, đối xứng qua phân giác thứ nhất, ý d, vị tự, và ý e, phép quay. Các ánh xạ không tuyến tính là ý a, phép tịnh tiến, khi a khác vectơ không, và cả ba hàm f, g, h ở ý f." },
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>① Giữ gốc ⇒ tuyến tính; dịch gốc ⇒ không.<br>② “Có”: viết $A$ hoặc chứng minh với mọi $x,y,\alpha,\beta$. “Không”: một phản ví dụ số.<br>③ Bắt đầu bằng $f(O)$, nhưng $f(O)=O$ chưa đủ.<br>④ Kết quả Bài 1 dùng lại ở Bài 2 (ma trận).</div>`,
            say: "Bốn điều cần nhớ. Một: phép biến đổi giữ gốc là tuyến tính, phép làm dịch gốc thì không. Hai: để nói có, viết ma trận A hoặc chứng minh với mọi x, y, alpha, beta; để nói không, một phản ví dụ bằng số là đủ. Ba: luôn bắt đầu bằng f của O, nhưng f của O bằng O chưa đủ. Bốn: kết quả bài một được dùng lại ở bài hai, khi viết các ánh xạ tuyến tính này dưới dạng ma trận. Chúc em làm tốt." }
        ]}
      ]}
    ]
  };
})();
