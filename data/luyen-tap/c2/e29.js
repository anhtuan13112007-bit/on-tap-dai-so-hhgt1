/* Video giải bài — Chương 2, e29: Bài 29 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e29"] = {
    id: "g-e29", title: "Bài 29 — giải hệ bằng quy tắc Cramer, kể cả hệ Vandermonde có tham số", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 29 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài — ý a)</span>Giải bằng <b>phương pháp Cramer</b>:</div>$$\begin{cases}2x_1+3x_2-5x_3=7\\3x_1+x_2+3x_3=3\\x_1-2x_2+x_3=0\end{cases}$$`,
            say: "Chào em. Đây là video giải Bài hai mươi chín của giáo trình, chương hai. Đề yêu cầu giải ba hệ phương trình bằng phương pháp Cramer. Ý a là một hệ ba phương trình, ba ẩn với số cụ thể: hai x một cộng ba x hai trừ năm x ba bằng bảy, và hai phương trình còn lại như trên màn hình." },
          { html: R`<div class="box q"><span class="lbl">Ý b) và c) — $a,b,c,d$ là các chữ</span>b)$$\begin{cases}x_1+x_2+x_3=1\\ax_1+bx_2+cx_3=d\\a^2x_1+b^2x_2+c^2x_3=d^2\end{cases}$$c)$$\begin{cases}ax_1+bx_2+cx_3=d\\a^2x_1+b^2x_2+c^2x_3=d^2\\a^3x_1+b^3x_2+c^3x_3=d^3\end{cases}$$</div>`,
            say: "Ý b và ý c là hai hệ có chữ. Ý b: hàng đầu toàn số một, hàng hai là a, b, c, hàng ba là a bình phương, b bình phương, c bình phương, vế phải là một, d, d bình phương. Ý c: hàng đầu là a, b, c, hàng hai là các bình phương, hàng ba là các lập phương, vế phải là d, d bình phương, d lập phương." },
          { html: R`<div class="chips"><span class="chip c1">Hệ <b>vuông</b> $3\times3$</span><span class="chip c2">Yêu cầu: <b>Cramer</b> — Ch. V §4.2</span><span class="chip c3">b), c): hệ số là <b>lũy thừa</b> $1,a,a^2$</span><span class="chip c4">b), c): $a,b,c$ phải <b>khác nhau</b></span></div><div class="callout">Thấy $a,\ a^2,\ a^3$ xếp theo dòng ⇒ nghĩ ngay đến <b>định thức Vandermonde</b>.</div>`,
            say: "Thầy gạch chân bốn điều. Một: cả ba hệ đều vuông, ba phương trình ba ẩn. Hai: đề bắt buộc dùng Cramer, định thức thuộc chương năm, mục bốn chấm hai. Ba: ở ý b và c, hệ số là các lũy thừa liên tiếp của a, b, c. Bốn: muốn giải được thì a, b, c phải khác nhau. Hễ thấy lũy thừa xếp theo dòng, em nghĩ ngay đến định thức Vandermonde." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Hệ vuông giải bằng định thức", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng — hệ vuông, nghiệm duy nhất</span>$\det A\neq0$ ⇒ $x_i=\dfrac{\det A_i}{\det A}$ (Cramer), hoặc khử Gauss.</div><div class="chips"><span class="chip c1">a) Cramer — Ch. V §4.2</span><span class="chip c2">a) Gauss — Ch. II §3.5</span></div><div class="chips"><span class="chip c3">b) Cramer + Vandermonde</span><span class="chip c4">b) Lagrange (ngoài giáo trình)</span></div><div class="chips"><span class="chip c5">c) Cramer, rút $a,b,c$</span><span class="chip c1">c) Đổi ẩn về ý b)</span></div>`,
            say: "Bài này là hệ vuông có nghiệm duy nhất. Ý a có hai cách: Cramer, đúng yêu cầu của đề, và khử Gauss của chương hai để kiểm. Ý b cũng hai cách: Cramer với định thức Vandermonde, và cách nhìn đa thức nội suy Lagrange, cách này nằm ngoài giáo trình. Ý c: Cramer bằng cách rút a, b, c ra khỏi từng cột, hoặc đổi ẩn để đưa về ý b." },
          { html: R`<div class="callout">🎯 <b>Quy tắc trọng tâm:</b> tính <b>định thức trước</b> (Ch. V) — nó cho biết ngay khi nào hệ có nghiệm duy nhất. Rồi mới tính từng $\det A_i$.</div><div class="box warn"><span class="lbl">Ý c)</span>Tính $\det A$ ra $abc\cdot(\dots)$ ⇒ cần thêm điều kiện $a,b,c\neq0$.</div>`,
            say: "Quy tắc trọng tâm cho dạng này: tính định thức của ma trận hệ số trước. Nó cho em biết ngay khi nào hệ có nghiệm duy nhất, và là mẫu số chung của cả ba nghiệm. Riêng ý c, em sẽ thấy định thức có thừa số a b c, nên ngoài điều kiện a, b, c khác nhau, còn phải có a, b, c khác không." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Cramer, khai triển định thức, Vandermonde", scenes: [
        { title: "Cramer và khai triển theo dòng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — công thức Cramer</span>$Ax=b$, $A$ vuông cấp $n$, $\det A\neq0$:$$x_i=\frac{\det A_i}{\det A}$$<br>$A_i$ = $A$ với <b>cột $i$ thay bằng cột $b$</b>.</div><div class="box warn"><span class="lbl">Lưu ý giáo trình tr. 74</span>Giáo trình in ngược tử và mẫu; đúng là $\det A_i$ chia cho $\det A$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm mục bốn chấm hai: công thức Cramer. Hệ A x bằng b, A vuông, định thức khác không, thì x i bằng định thức A i chia cho định thức A, trong đó A i là ma trận A với cột thứ i được thay bằng cột vế phải b. Thầy lưu ý, giáo trình trang bảy mươi bốn in ngược tử và mẫu, em nhớ là định thức A i ở trên." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo dòng</span>$\det A=\sum_j a_{ij}\,(-1)^{i+j}\det A_{ij}$. Chọn dòng có <b>nhiều số 0</b>. Dấu bàn cờ: $\begin{smallmatrix}+&-&+\\-&+&-\\+&-&+\end{smallmatrix}$.</div><div class="callout">Cấp 3: có thể dùng <b>Sarrus</b> (ba đường chéo xuôi trừ ba đường chéo ngược).</div>`,
            say: "Lý thuyết thứ hai, chương năm mục ba chấm hai: khai triển định thức theo một dòng. Mỗi phần tử nhân với dấu bàn cờ cộng, trừ, cộng, rồi nhân với định thức con. Em nên chọn dòng có nhiều số không. Định thức cấp ba còn tính được bằng quy tắc Sarrus, nhưng khai triển theo dòng ít nhầm dấu hơn." }
        ]},
        { title: "Định thức Vandermonde", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V — định thức Vandermonde cấp 3</span>$$\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(b-a)(c-a)(c-b)$$Khác 0 ⇔ $a,b,c$ <b>đôi một khác nhau</b>.</div>`,
            say: "Lý thuyết thứ ba, định thức Vandermonde cấp ba. Định thức có hàng đầu toàn số một, hàng hai là a, b, c, hàng ba là a bình phương, b bình phương, c bình phương, bằng b trừ a, nhân c trừ a, nhân c trừ b. Tích của các hiệu, số đứng sau trừ số đứng trước. Nó khác không khi và chỉ khi a, b, c đôi một khác nhau. Lát nữa thầy chứng minh nhanh bằng khử dòng." },
          { html: R`<div class="box def"><span class="lbl">Ch. V §4.2 — đa thức nội suy</span>Hệ Vandermonde chính là bài toán: tìm hệ số để một tổ hợp của các giá trị tại $a,b,c$ bằng giá trị tại $d$. Công thức Lagrange: $P(x)=\sum y_i\prod_{k\neq i}\frac{x-x_k}{x_i-x_k}$.</div>`,
            say: "Lý thuyết thứ tư, cũng ở mục bốn chấm hai: đa thức nội suy. Hệ Vandermonde chính là bài toán nội suy, nên có thể nhìn nó bằng con mắt đa thức. Giáo trình có công thức Lagrange tổng quát. Cách chọn đa thức riêng cho từng ẩn mà ta dùng ở ý b là mẹo nằm ngoài giáo trình, thầy sẽ nói rõ khi tới đó." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1 — Cramer (≈ 7 phút)", title: "Tính $\\det A$, $\\det A_1$, $\\det A_2$, $\\det A_3$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 1</span>Tính $\det A$, rồi $\det A_1,\det A_2,\det A_3$ và chia.</div>`,
            say: "Ý a, cách một: Cramer. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận hệ số, tính định thức của nó, rồi lần lượt thay từng cột bằng cột vế phải và tính ba định thức nữa. Xong thì chia, và thử lại vào phương trình.", wait: 60 },
          { html: R`$$\det A=\begin{vmatrix}2&3&-5\\3&1&3\\1&-2&1\end{vmatrix}$$Khai triển theo dòng 1: $\det A=2\begin{vmatrix}1&3\\-2&1\end{vmatrix}-3\begin{vmatrix}3&3\\1&1\end{vmatrix}-5\begin{vmatrix}3&1\\1&-2\end{vmatrix}$`,
            say: "Bước một, lập định thức của A và khai triển theo dòng một, dấu cộng, trừ, cộng. Phần tử hai nhân định thức con một, ba, trừ hai, một. Phần tử ba, dấu trừ, nhân định thức con ba, ba, một, một. Phần tử trừ năm, dấu cộng, nhân định thức con ba, một, một, trừ hai." },
          { html: R`$\begin{vmatrix}1&3\\-2&1\end{vmatrix}=1+6=7$, $\ \begin{vmatrix}3&3\\1&1\end{vmatrix}=3-3=0$, $\ \begin{vmatrix}3&1\\1&-2\end{vmatrix}=-6-1=-7$.$$\det A=2\cdot7-3\cdot0-5\cdot(-7)=14+35=49$$`,
            say: "Tính ba định thức con. Một nhân một trừ ba nhân trừ hai, bằng một cộng sáu, bằng bảy. Ba nhân một trừ ba nhân một, bằng không. Ba nhân trừ hai trừ một nhân một, bằng trừ sáu trừ một, bằng trừ bảy. Vậy định thức A bằng hai nhân bảy, trừ ba nhân không, trừ năm nhân trừ bảy, bằng mười bốn cộng ba mươi lăm, bằng bốn mươi chín. Khác không, nên hệ có nghiệm duy nhất." },
          { html: R`$A_1$: thay cột 1 bởi $(7,3,0)$. Khai triển theo <b>dòng 3</b> (có số 0):$$\det A_1=\begin{vmatrix}7&3&-5\\3&1&3\\0&-2&1\end{vmatrix}=2\begin{vmatrix}7&-5\\3&3\end{vmatrix}+\begin{vmatrix}7&3\\3&1\end{vmatrix}$$`,
            say: "Định thức A một: thay cột một bằng cột vế phải, bảy, ba, không. Chọn khai triển theo dòng ba vì có số không. Phần tử trừ hai ở vị trí ba hai, dấu trừ, nên trừ hai nhân trừ một, thành cộng hai nhân định thức con bảy, trừ năm, ba, ba. Phần tử một ở vị trí ba ba, dấu cộng, nhân định thức con bảy, ba, ba, một." },
          { html: R`$\begin{vmatrix}7&-5\\3&3\end{vmatrix}=21+15=36$, $\ \begin{vmatrix}7&3\\3&1\end{vmatrix}=7-9=-2$.$$\det A_1=2\cdot36-2=70$$`,
            say: "Bảy nhân ba trừ trừ năm nhân ba, bằng hai mươi mốt cộng mười lăm, bằng ba mươi sáu. Bảy nhân một trừ ba nhân ba, bằng bảy trừ chín, bằng trừ hai. Vậy định thức A một bằng hai nhân ba mươi sáu, trừ hai, bằng bảy mươi hai trừ hai, bằng bảy mươi." },
          { html: R`$A_2$: thay cột 2 bởi $(7,3,0)$, khai triển dòng 3:$$\det A_2=\begin{vmatrix}2&7&-5\\3&3&3\\1&0&1\end{vmatrix}=1\begin{vmatrix}7&-5\\3&3\end{vmatrix}+1\begin{vmatrix}2&7\\3&3\end{vmatrix}$$$$\det A_2=36+(6-21)=21$$`,
            say: "Định thức A hai: thay cột hai bằng bảy, ba, không. Khai triển theo dòng ba, có một số không ở giữa. Phần tử một ở vị trí ba một, dấu cộng, nhân định thức con ba mươi sáu như vừa tính. Phần tử một ở vị trí ba ba, dấu cộng, nhân hai nhân ba trừ bảy nhân ba, bằng sáu trừ hai mươi mốt, bằng trừ mười lăm. Cộng lại, ba mươi sáu trừ mười lăm, bằng hai mươi mốt." },
          { html: R`$A_3$: thay cột 3 bởi $(7,3,0)$, khai triển dòng 3:$$\det A_3=\begin{vmatrix}2&3&7\\3&1&3\\1&-2&0\end{vmatrix}=1\begin{vmatrix}3&7\\1&3\end{vmatrix}+2\begin{vmatrix}2&7\\3&3\end{vmatrix}$$$$\det A_3=2+2\cdot(-15)=-28$$`,
            say: "Định thức A ba: thay cột ba bằng bảy, ba, không. Khai triển theo dòng ba. Phần tử một ở vị trí ba một, dấu cộng, nhân ba nhân ba trừ bảy nhân một, bằng chín trừ bảy, bằng hai. Phần tử trừ hai ở vị trí ba hai, dấu trừ, thành cộng hai, nhân hai, ba, ba, bảy, bằng trừ mười lăm. Hai nhân trừ mười lăm là trừ ba mươi. Tổng bằng hai trừ ba mươi, bằng trừ hai mươi tám." },
          { html: R`$$x_1=\frac{70}{49}=\frac{10}{7},\qquad x_2=\frac{21}{49}=\frac37,\qquad x_3=\frac{-28}{49}=-\frac47$$`,
            say: "Chia từng định thức cho bốn mươi chín. X một bằng bảy mươi chia bốn mươi chín, rút gọn cho bảy, bằng mười phần bảy. X hai bằng hai mươi mốt chia bốn mươi chín, bằng ba phần bảy. X ba bằng trừ hai mươi tám chia bốn mươi chín, bằng trừ bốn phần bảy." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 20 giây</span>Phương trình 3: $\frac{10}7-2\cdot\frac37+\left(-\frac47\right)=\frac{10-6-4}{7}=0$ ✔.<br>Phương trình 1: $\frac{20}7+\frac97+\frac{20}7=\frac{49}7=7$ ✔.</div>`,
            say: "Thử lại vào hai phương trình. Phương trình ba: mười phần bảy, trừ hai nhân ba phần bảy, cộng trừ bốn phần bảy, bằng mười trừ sáu trừ bốn, trên bảy, bằng không, đúng. Phương trình một: hai mươi phần bảy, cộng chín phần bảy, cộng hai mươi phần bảy, bằng bốn mươi chín phần bảy, bằng bảy, đúng. Nghiệm đúng rồi." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2 — khử Gauss để kiểm (≈ 5 phút)", title: "Đưa phương trình 3 (hệ số 1) lên đầu", scenes: [
        { title: "Khử Gauss", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 2</span>Khử Gauss: chọn phương trình có <b>hệ số đầu bằng 1</b> làm trụ.</div>`,
            say: "Ý a, cách hai: khử Gauss của chương hai, để kiểm lại. Em hãy dừng video và thử làm. Gợi ý: phương trình thứ ba có hệ số của x một bằng một, rất đẹp, hãy đưa nó lên đầu làm trụ.", wait: 60 },
          { html: R`$\ D_1\leftrightarrow D_3$, rồi $D_2-3D_1$, $D_3-2D_1$:$$\left(\begin{array}{ccc|c}1&-2&1&0\\0&7&0&3\\0&7&-7&7\end{array}\right)$$`,
            say: "Đổi chỗ dòng một và dòng ba. Dòng hai trừ ba lần dòng một: ba trừ ba bằng không, một cộng sáu bằng bảy, ba trừ ba bằng không, ba trừ không bằng ba. Dòng ba, là dòng cũ có hai, ba, trừ năm, bảy, trừ hai lần dòng một: không, bảy, trừ bảy, bảy. Em để ý hai dòng này đều có số bảy." },
          { html: R`Dòng 2: $7x_2=3$ ⇒ $x_2=\frac37$. Dòng 3: $7x_2-7x_3=7$ ⇒ $3-7x_3=7$ ⇒ $x_3=-\frac47$.`,
            say: "Giải ngược từ dưới lên. Dòng hai cho bảy x hai bằng ba, nên x hai bằng ba phần bảy. Dòng ba: bảy x hai trừ bảy x ba bằng bảy. Thay bảy x hai bằng ba, ta có ba trừ bảy x ba bằng bảy, suy ra bảy x ba bằng trừ bốn, x ba bằng trừ bốn phần bảy." },
          { html: R`Dòng 1: $x_1-2x_2+x_3=0$ ⇒ $x_1=2\cdot\frac37+\frac47=\frac{10}7$.$$\left(\tfrac{10}7,\ \tfrac37,\ -\tfrac47\right)$$`,
            say: "Cuối cùng dòng một: x một trừ hai x hai cộng x ba bằng không, nên x một bằng hai nhân ba phần bảy, cộng bốn phần bảy, bằng sáu cộng bốn phần bảy, bằng mười phần bảy. Kết quả trùng với Cramer. Em thấy ở ý a, Gauss ngắn hơn, nhưng đề bắt Cramer nên khi thi em vẫn phải trình bày Cramer." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1 — Cramer + Vandermonde (≈ 6 phút)", title: "Chứng minh nhanh định thức Vandermonde rồi thay cột", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 1</span>Tính $\det A$ (khử dòng), rồi $\det A_1$ bằng cách thay $a$ bởi $d$.</div>`,
            say: "Ý b, cách một: Cramer kết hợp Vandermonde. Em hãy dừng video và thử làm. Ma trận hệ số chính là ma trận Vandermonde của a, b, c. Hãy thử tính nó bằng khử dòng, rồi nhận xét ma trận thay cột một khác ma trận ban đầu chỗ nào.", wait: 60 },
          { html: R`$\det A=\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}$. Làm $D_3\to D_3-aD_2$:$$D_3:\ (a^2-a^2,\ b^2-ab,\ c^2-ac)=(0,\ b(b-a),\ c(c-a))$$`,
            say: "Chứng minh Vandermonde bằng khử dòng, định thức không đổi khi cộng bội của dòng khác. Trước hết dòng ba trừ a lần dòng hai. Phần tử đầu: a bình phương trừ a nhân a, bằng không. Phần tử hai: b bình phương trừ a b, bằng b nhân b trừ a. Phần tử ba: c bình phương trừ a c, bằng c nhân c trừ a." },
          { html: R`Rồi $D_2\to D_2-aD_1$: $D_2=(0,\ b-a,\ c-a)$.$$\det A=\begin{vmatrix}1&1&1\\0&b-a&c-a\\0&b(b-a)&c(c-a)\end{vmatrix}$$`,
            say: "Tiếp theo dòng hai trừ a lần dòng một: a trừ a bằng không, b trừ a, c trừ a. Ta được ma trận có cột một là một, không, không. Đây là bước đẹp, vì bây giờ khai triển theo cột một chỉ còn một phần tử." },
          { html: R`Khai triển cột 1, rồi rút $(b-a)$ khỏi cột 1 và $(c-a)$ khỏi cột 2:$$\det A=(b-a)(c-a)\begin{vmatrix}1&1\\b&c\end{vmatrix}=(b-a)(c-a)(c-b)$$`,
            say: "Khai triển theo cột một, còn định thức con hai nhân hai. Cột một có nhân tử chung b trừ a, cột hai có nhân tử chung c trừ a, rút ra ngoài. Còn lại định thức một, một, b, c, bằng c trừ b. Vậy định thức A bằng b trừ a, nhân c trừ a, nhân c trừ b. Đúng công thức Vandermonde." },
          { html: R`$A_1$: thay cột 1 bởi $(1,d,d^2)$ — chính là ma trận Vandermonde với $a$ thay bằng $d$:$$\det A_1=\begin{vmatrix}1&1&1\\d&b&c\\d^2&b^2&c^2\end{vmatrix}=(b-d)(c-d)(c-b)$$`,
            say: "Bây giờ định thức A một. Thay cột một bằng một, d, d bình phương. Em nhìn thấy ngay: đó vẫn là ma trận Vandermonde, chỉ là chữ a được thay bằng chữ d. Nên không cần tính lại, thay a bằng d vào công thức: b trừ d, nhân c trừ d, nhân c trừ b." },
          { html: R`$$x_1=\frac{(b-d)(c-d)(c-b)}{(b-a)(c-a)(c-b)}=\frac{(b-d)(c-d)}{(b-a)(c-a)}=\frac{(d-b)(d-c)}{(a-b)(a-c)}$$`,
            say: "Chia cho định thức A. Thừa số c trừ b ở tử và mẫu triệt tiêu. Còn b trừ d nhân c trừ d, trên b trừ a nhân c trừ a. Đổi dấu cả hai thừa số ở tử và cả hai thừa số ở mẫu, hai lần đổi dấu bù nhau, ta được d trừ b nhân d trừ c, trên a trừ b nhân a trừ c. Dạng này đối xứng, dễ nhớ hơn." },
          { html: R`$A_2$: thay $b$ bởi $d$ ⇒ $\det A_2=(d-a)(c-a)(c-d)$.$$x_2=\frac{(d-a)(d-c)}{(b-a)(b-c)}$$`,
            say: "Tương tự x hai: thay cột hai bằng một, d, d bình phương, tức là thay b bằng d trong Vandermonde của a, b, c, được d trừ a, nhân c trừ a, nhân c trừ d. Chia cho định thức A, triệt tiêu c trừ a, đổi dấu hai lần ở thừa số có c và d, ta được d trừ a nhân d trừ c, trên b trừ a nhân b trừ c." },
          { html: R`$A_3$: thay $c$ bởi $d$ ⇒ $\det A_3=(b-a)(d-a)(d-b)$.$$x_3=\frac{(d-a)(d-b)}{(c-a)(c-b)}$$`,
            say: "Với x ba, thay c bằng d: Vandermonde của a, b, d bằng b trừ a, nhân d trừ a, nhân d trừ b. Chia cho định thức A, triệt tiêu b trừ a, còn d trừ a nhân d trừ b, trên c trừ a nhân c trừ b. Ba nghiệm có cùng một quy luật, em để ý: mỗi nghiệm là tích các hiệu của d với hai số kia, chia cho tích các hiệu của chính số đó với hai số kia." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10 giây</span>Cho $d=a$: $x_1=\frac{(a-b)(a-c)}{(a-b)(a-c)}=1$, $x_2=0$, $x_3=0$ ⇒ hệ có nghiệm $(1,0,0)$ ✔ (phương trình đầu $1=1$, hai phương trình sau $a=d$, $a^2=d^2$).<br>Điều kiện: $a,b,c$ đôi một khác nhau.</div>`,
            say: "Thử lại bằng cách cho d bằng a. Khi đó x một bằng một, x hai và x ba có thừa số d trừ a bằng không. Nghiệm là một, không, không, và dễ thấy nó thỏa hệ: phương trình đầu một bằng một, hai phương trình sau là a bằng d và a bình phương bằng d bình phương. Đúng. Nhớ ghi điều kiện a, b, c đôi một khác nhau, để định thức A khác không." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2 — nhìn bằng đa thức, Lagrange (≈ 3 phút)", title: "Chọn $p=(X-b)(X-c)$ (ngoài giáo trình)", scenes: [
        { title: "Đọc hệ như tổ hợp giá trị đa thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 2</span>Nhân ba phương trình lần lượt với $\alpha,\beta,\gamma$ rồi cộng lại. Vế trái thành gì?</div>`,
            say: "Ý b, cách hai: nhìn bằng đa thức. Cách này nằm ngoài giáo trình, nhưng rất nhanh. Em hãy dừng video và thử: nhân phương trình một với số anpha, phương trình hai với bê ta, phương trình ba với gam ma, rồi cộng lại. Hãy xem vế trái và vế phải biến thành biểu thức gì.", wait: 60 },
          { html: R`Với $p(X)=\alpha+\beta X+\gamma X^2$: $\ \alpha(\text{pt }1)+\beta(\text{pt }2)+\gamma(\text{pt }3)$ cho$$x_1\,p(a)+x_2\,p(b)+x_3\,p(c)=p(d)$$`,
            say: "Phương trình một có hệ số là một, phương trình hai là a, b, c, phương trình ba là các bình phương. Cộng với hệ số anpha, bê ta, gam ma, vế trái của x một thành anpha cộng bê ta a cộng gam ma a bình phương, tức p của a, trong đó p là đa thức bậc không quá hai. Tương tự x hai là p của b, x ba là p của c, còn vế phải là p của d. Vậy đẳng thức đúng với mọi đa thức p bậc không quá hai." },
          { html: R`Chọn $p=(X-b)(X-c)$: $\ p(b)=p(c)=0$, nên$$x_1\,(a-b)(a-c)=(d-b)(d-c)$$$$x_1=\frac{(d-b)(d-c)}{(a-b)(a-c)}$$`,
            say: "Mấu chốt là chọn p sao cho hai số hạng biến mất. Chọn p bằng X trừ b, nhân X trừ c: đa thức bậc hai, tại b và tại c đều bằng không. Đẳng thức chỉ còn x một nhân a trừ b nhân a trừ c, bằng d trừ b nhân d trừ c. Chia hai vế cho a trừ b nhân a trừ c, khác không, ta có x một ngay, và trùng với kết quả của Cramer." },
          { html: R`$p=(X-a)(X-c)$ ⇒ $x_2=\dfrac{(d-a)(d-c)}{(b-a)(b-c)}$.<br>$p=(X-a)(X-b)$ ⇒ $x_3=\dfrac{(d-a)(d-b)}{(c-a)(c-b)}$.`,
            say: "Muốn x hai, chọn p bằng X trừ a nhân X trừ c, nó triệt tiêu tại a và tại c. Muốn x ba, chọn p bằng X trừ a nhân X trừ b. Mỗi nghiệm mất chưa tới một phút, và không cần tính định thức nào. Đây chính là tinh thần của công thức nội suy Lagrange, nhưng thầy nhắc lại, em nên trình bày bằng Cramer cho đúng yêu cầu, còn dùng cách này để ra đáp số nhanh và kiểm." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1 — Cramer, rút a, b, c khỏi từng cột (≈ 6 phút)", title: "$\\det A=abc\\cdot V(a,b,c)$", scenes: [
        { title: "Giải gọn nhưng đủ bước then chốt", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c), Cách 1</span>Rút $a$ khỏi cột 1, $b$ khỏi cột 2, $c$ khỏi cột 3 để đưa về Vandermonde.</div>`,
            say: "Ý c, cách một: Cramer. Em hãy dừng video và thử làm. Gợi ý: mỗi cột của ma trận hệ số có một chữ chung, cột một có a, cột hai có b, cột ba có c. Rút chúng ra ngoài định thức, phần còn lại là Vandermonde của ý b.", wait: 60 },
          { html: R`Cột 1 là $a\cdot(1,a,a^2)$, cột 2 là $b\cdot(1,b,b^2)$, cột 3 là $c\cdot(1,c,c^2)$:$$\det A=abc\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=abc\,(b-a)(c-a)(c-b)$$`,
            say: "Cột một của ma trận hệ số là a, a bình phương, a lập phương, tức là a nhân một, a, a bình phương. Cột hai là b nhân một, b, b bình phương, cột ba là c nhân một, c, c bình phương. Định thức tuyến tính theo từng cột nên rút được a, b, c ra ngoài. Phần còn lại là Vandermonde. Vậy định thức A bằng a b c nhân b trừ a, nhân c trừ a, nhân c trừ b." },
          { html: R`$A_1$: cột 1 thay bởi $(d,d^2,d^3)=d\cdot(1,d,d^2)$:$$\det A_1=d\,bc\begin{vmatrix}1&1&1\\d&b&c\\d^2&b^2&c^2\end{vmatrix}=d\,bc\,(b-d)(c-d)(c-b)$$`,
            say: "Định thức A một: cột một bây giờ là d, d bình phương, d lập phương, bằng d nhân một, d, d bình phương. Cột hai vẫn rút b, cột ba vẫn rút c. Phần còn lại là Vandermonde với a thay bằng d. Ta được d nhân b nhân c, nhân b trừ d, nhân c trừ d, nhân c trừ b." },
          { html: R`$$x_1=\frac{d\,bc\,(b-d)(c-d)(c-b)}{abc\,(b-a)(c-a)(c-b)}=\frac{d\,(d-b)(d-c)}{a\,(a-b)(a-c)}$$`,
            say: "Chia cho định thức A. Triệt tiêu b, c và c trừ b. Còn d nhân b trừ d nhân c trừ d, trên a nhân b trừ a nhân c trừ a. Đổi dấu hai lần ở tử và hai lần ở mẫu, ta được d nhân d trừ b nhân d trừ c, trên a nhân a trừ b nhân a trừ c." },
          { html: R`$$x_2=\frac{d\,(d-a)(d-c)}{b\,(b-a)(b-c)}$$$$x_3=\frac{d\,(d-a)(d-b)}{c\,(c-a)(c-b)}$$Điều kiện: $a,b,c\neq0$ và đôi một khác nhau.`,
            say: "Tương tự cho x hai và x ba, ta chỉ thay a bằng b, hoặc c, ở các chỗ cần thiết. X hai bằng d nhân d trừ a nhân d trừ c, trên b nhân b trừ a nhân b trừ c. X ba bằng d nhân d trừ a nhân d trừ b, trên c nhân c trừ a nhân c trừ b. Điều kiện: a, b, c đều khác không, và đôi một khác nhau." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 2 ================= */
      { sec: "Ý c) — Cách 2 — đổi ẩn về ý b) (≈ 2 phút)", title: "$u_1=ax_1,\\ u_2=bx_2,\\ u_3=cx_3$", scenes: [
        { title: "Đưa c) về b)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c), Cách 2</span>Đặt $u_1=ax_1$, $u_2=bx_2$, $u_3=cx_3$. Hệ c) trở thành hệ nào?</div>`,
            say: "Ý c, cách hai: đổi ẩn. Em hãy dừng video và thử. Đặt u một bằng a x một, u hai bằng b x hai, u ba bằng c x ba, rồi viết lại ba phương trình theo u. Hãy so sánh với hệ ở ý b.", wait: 60 },
          { html: R`$$\begin{cases}u_1+u_2+u_3=d\\au_1+bu_2+cu_3=d^2\\a^2u_1+b^2u_2+c^2u_3=d^3\end{cases}$$`,
            say: "Phương trình một: a x một cộng b x hai cộng c x ba bằng u một cộng u hai cộng u ba, bằng d. Phương trình hai: a bình phương x một bằng a nhân a x một, bằng a nhân u một, nên được a u một cộng b u hai cộng c u ba, bằng d bình phương. Phương trình ba tương tự: a bình phương u một cộng b bình phương u hai cộng c bình phương u ba, bằng d lập phương." },
          { html: R`Vế phải: $(d,\ d^2,\ d^3)=d\cdot(1,\ d,\ d^2)$ ⇒ $u=d\cdot(\text{nghiệm ý b})$.$$u_1=d\cdot\frac{(d-b)(d-c)}{(a-b)(a-c)}$$`,
            say: "Hệ này giống hệt hệ ở ý b, chỉ khác vế phải: d, d bình phương, d lập phương, bằng d nhân một, d, d bình phương. Hệ tuyến tính nên vế phải nhân d thì nghiệm nhân d. Vậy u bằng d nhân nghiệm của ý b. Chẳng hạn u một bằng d nhân d trừ b nhân d trừ c, trên a trừ b nhân a trừ c." },
          { html: R`$x_i=\dfrac{u_i}{a_i}$ (cần $a,b,c\neq0$):$$x_1=\frac da\cdot\frac{(d-b)(d-c)}{(a-b)(a-c)}$$Tương tự $x_2,x_3$ — trùng kết quả Cách 1.`,
            say: "Cuối cùng quay về x bằng cách chia u cho a, b, c tương ứng, nên cần a, b, c khác không. X một bằng d phần a nhân d trừ b nhân d trừ c, trên a trừ b nhân a trừ c, trùng với Cách một. Cách này chỉ mất hai phút vì tận dụng được kết quả của ý b." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>a)</td><td>Cramer</td><td>Ch. V §4.2</td><td>≈ 7 phút</td></tr><tr><td>a)</td><td>Gauss</td><td>Ch. II §3.5</td><td>≈ 5 phút</td></tr><tr><td>b)</td><td>Cramer + Vandermonde</td><td>Ch. V</td><td>≈ 6 phút</td></tr><tr><td>b)</td><td>Lagrange</td><td>ngoài GT</td><td>≈ 3 phút</td></tr><tr><td>c)</td><td>Cramer, rút cột</td><td>Ch. V</td><td>≈ 6 phút</td></tr><tr><td>c)</td><td>Đổi ẩn</td><td>Ch. II</td><td>≈ 2 phút</td></tr></table>`,
            say: "Bảng so sánh. Ý a: Cramer khoảng bảy phút, Gauss khoảng năm phút. Ý b: Cramer cộng Vandermonde khoảng sáu phút, nhìn bằng đa thức Lagrange chỉ khoảng ba phút. Ý c: Cramer rút cột khoảng sáu phút, đổi ẩn về ý b chỉ khoảng hai phút. Em thấy cách nhanh nhất ở ý b và ý c ít nhất gấp đôi cách Cramer." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề <b>bắt Cramer</b> ⇒ trình bày <b>Cramer</b> (ý a: tính 4 định thức; ý b, c: Vandermonde). Dùng Lagrange và đổi ẩn để <b>ra đáp số trong 2–3 phút rồi đối chiếu</b>.</div>`,
            say: "Cho bài này. Vì đề yêu cầu phương pháp Cramer, em phải trình bày Cramer thì mới được trọn điểm. Ý a tính bốn định thức. Ý b và c dùng Vandermonde. Nhưng em hãy nghĩ song song theo cách Lagrange và cách đổi ẩn, để ra đáp số rất nhanh, rồi đối chiếu với kết quả Cramer. Hai đường ra cùng một kết quả thì gần như chắc chắn đúng." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Hệ vuông, <b>định thức trước</b> ⇒ biết ngay có nghiệm duy nhất hay không.<br>② Hệ số là lũy thừa ⇒ <b>Vandermonde</b>, nghiệm là tỉ số các tích hiệu.<br>③ Đề không bắt Cramer, số liệu lẻ ⇒ <b>Gauss</b>.<br>④ Hệ có tham số ⇒ định thức cho biết giá trị đặc biệt (bài 30).</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: hệ vuông thì tính định thức trước, để biết ngay có nghiệm duy nhất hay không. Hai: hệ số là các lũy thừa liên tiếp thì đó là ma trận Vandermonde, nghiệm là tỉ số của các tích hiệu. Ba: nếu đề không bắt Cramer và số liệu lẻ thì dùng khử Gauss. Bốn: hệ có tham số thì định thức cho em biết ngay các giá trị đặc biệt, ta sẽ làm ở Bài ba mươi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại nhanh</span>a) Thay vào phương trình 3: $\frac{10}7-\frac67-\frac47=0$ ✔.<br>b) Cho $d=a$ ⇒ phải ra $(1,0,0)$; $d=b$ ⇒ $(0,1,0)$; $d=c$ ⇒ $(0,0,1)$.<br>c) Cho $d=a$ ⇒ $x_1=\frac aa\cdot1=1$, $x_2=x_3=0$.</div>`,
            say: "Mẹo thử lại nhanh. Ý a: thay nghiệm vào phương trình có hệ số đẹp nhất, phương trình ba, mười trừ sáu trừ bốn bằng không. Ý b: cho d bằng a thì nghiệm phải là một, không, không. Cho d bằng b thì nghiệm là không, một, không. Cho d bằng c thì không, không, một. Ý c cũng vậy: cho d bằng a thì x một bằng một, hai nghiệm kia bằng không. Mất mười giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Nghiệm của b) có <b>cấu trúc cố định</b>: tử là hiệu của $d$ với <b>hai số còn lại</b>; mẫu là hiệu của chính số đó với hai số kia. Thuộc luôn mẫu này thì khỏi tính định thức.</div>`,
            say: "Mẹo nhìn nhanh. Nghiệm của ý b có cấu trúc rất đều. Tử số là d trừ hai số còn lại, mẫu số là số đang xét trừ hai số còn lại. Em học thuộc quy luật này thì viết được nghiệm ngay, rồi kiểm lại bằng cách cho d bằng một trong ba số a, b, c." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Viết ngược $x_i=\frac{\det A}{\det A_i}$ (lỗi in trong giáo trình).<br>② Vandermonde: viết $(a-b)(a-c)(b-c)$ thay vì $(b-a)(c-a)(c-b)$ — sai dấu.<br>③ Thay <b>dòng</b> thay vì thay <b>cột</b>.<br>④ Ý c): quên điều kiện $a,b,c\neq0$.<br>⑤ Ý a): sai dấu bàn cờ khi khai triển.</div>`,
            say: "Các bẫy hay gặp. Một: viết ngược tử và mẫu của công thức Cramer, đúng là định thức A i chia định thức A. Hai: sai dấu của Vandermonde, đúng là b trừ a, c trừ a, c trừ b, số đứng sau trừ số đứng trước. Ba: thay dòng thay vì thay cột. Bốn: ý c quên điều kiện a, b, c khác không. Năm: ý a, sai dấu bàn cờ khi khai triển." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 29", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span><b>a)</b> $\left(\frac{10}7,\ \frac37,\ -\frac47\right)$ ($\det A=49$).<br><b>b)</b> $x_1=\dfrac{(d-b)(d-c)}{(a-b)(a-c)}$, $x_2=\dfrac{(d-a)(d-c)}{(b-a)(b-c)}$, $x_3=\dfrac{(d-a)(d-b)}{(c-a)(c-b)}$.<br><b>c)</b> $x_1=\dfrac da\cdot\dfrac{(d-b)(d-c)}{(a-b)(a-c)}$, và tương tự $x_2,x_3$.</div>`,
            say: "Tóm tắt đáp số Bài hai mươi chín. Ý a: x một bằng mười phần bảy, x hai bằng ba phần bảy, x ba bằng trừ bốn phần bảy, định thức A bằng bốn mươi chín. Ý b: các nghiệm theo quy luật tích hiệu như trên màn hình, với a, b, c đôi một khác nhau. Ý c: mỗi nghiệm bằng nghiệm ý b nhân d chia cho a, b, hoặc c tương ứng, thêm điều kiện a, b, c khác không." },
          { html: R`<div class="callout">🎯 Đề thi: <b>định thức trước</b>. Thấy lũy thừa theo dòng ⇒ <b>Vandermonde</b> $=\prod(\text{sau}-\text{trước})$. Trình bày theo yêu cầu đề (Cramer), kiểm nhanh bằng Lagrange hoặc cho $d=a,b,c$.</div>`,
            say: "Chiến lược thi cho dạng này. Hệ vuông thì tính định thức trước. Thấy lũy thừa xếp theo dòng thì nghĩ Vandermonde, tích của các hiệu, số sau trừ số trước. Trình bày đúng theo yêu cầu của đề, tức Cramer, và dùng cách nhìn đa thức Lagrange hoặc kiểm bằng cách cho d bằng a, b, c để thử đáp số. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
