/* =========================================================
   CHƯƠNG 5 — VIDEO BÀI GIẢNG 4: ỨNG DỤNG CỦA ĐỊNH THỨC (mục 4.1 – 4.6)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[5];
  C.videos.push({
    id: "bg4", title: "4. Ứng dụng — ma trận ngược, Cramer, hạng, hướng, thể tích, Wronskian", icon: "🔁",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Định thức dùng để làm gì?", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Mục 4. Một số ứng dụng của định thức</h3><div class="chips"><span class="chip c1">4.1 Ma trận ngược</span><span class="chip c2">4.2 Cramer, nội suy</span><span class="chip c3">4.3 Hạng</span><span class="chip c4">4.4 Hướng</span><span class="chip c5">4.5 Thể tích</span><span class="chip c1">4.6 Wronskian</span></div>`,
            say: "Chào em, đây là video cuối cùng của chương năm: các ứng dụng của định thức. Sáu mục nhỏ: bốn chấm một, công thức ma trận ngược và tiêu chuẩn khả nghịch; bốn chấm hai, công thức Cramer và đa thức nội suy; bốn chấm ba, tính hạng bằng tử thức; bốn chấm bốn, hướng của cơ sở; bốn chấm năm, định thức và độ dài, diện tích, thể tích; bốn chấm sáu, Wronskian để kiểm tra một hệ hàm độc lập tuyến tính. Video khá dài, em có thể dùng mục lục để nhảy tới phần cần ôn." }
        ]}
      ]},

      /* ================= 4.1 MA TRẬN NGƯỢC ================= */
      { sec: "4.1", title: "Công thức tính ma trận ngược", scenes: [
        { title: "Nghịch đảo một số và một ma trận 2×2", kind: "hook", steps: [
          { html: R`<h3>Từ $\frac1a$ đến $A^{-1}$</h3><div class="box ex">$A=\begin{pmatrix}3&1\\5&2\end{pmatrix}$: thử $B=\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$: $AB=\begin{pmatrix}6-5&-3+3\\10-10&-5+6\end{pmatrix}=I$ ⇒ $A^{-1}=B$.</div><div class="callout">Số $a$ có nghịch đảo ⇔ $a\neq0$. Ma trận thì sao? Điều kiện là một <b>số</b>: $\det A=3\cdot2-1\cdot5=1\neq0$.</div>`,
            say: "Ví dụ mở đầu. Một số thực a có nghịch đảo một chia a khi và chỉ khi a khác không. Với ma trận hai nhân hai A bằng ba, một, năm, hai, em hãy thử ma trận B bằng hai, trừ một, trừ năm, ba: nhân A với B được ma trận đơn vị. Vậy B là ma trận ngược của A. Để ý B thu được bằng cách đổi chỗ hai phần tử đường chéo chính và đổi dấu hai phần tử đường chéo phụ, rồi chia cho định thức của A bằng một. Câu hỏi: tổng quát cho cấp n thì sao?" }
        ]},
        { title: "Gợi nhớ: ma trận khả nghịch, Gauss–Jordan", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II</span>$A$ khả nghịch nếu có $A^{-1}$ với $AA^{-1}=A^{-1}A=I$. Tìm $A^{-1}$: Gauss–Jordan $(A\mid I)\to(I\mid A^{-1})$.</div><div class="box"><span class="lbl">🔁 Mục 3.2</span>$\det A=\sum_ja_{ij}\cdot(-1)^{i+j}\det A_{ij}$ — mỗi phần tử nhân với “phần phụ” của nó.</div>`,
            say: "Gợi nhớ chương hai: ma trận A khả nghịch nếu có A nghịch đảo nhân với A hai phía đều ra ma trận đơn vị, và cách tìm là Gauss Jordan trên ma trận ghép A với I. Gợi nhớ mục ba chấm hai: khai triển theo dòng i, mỗi phần tử a i j được nhân với trừ một mũ i cộng j nhân định thức con. Đại lượng này sẽ có tên riêng: phần phụ đại số." }
        ]},
        { title: "Phụ hợp và công thức ma trận ngược", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">4.1 Định nghĩa</span>Phần phụ đại số: $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$. Ma trận phụ hợp: $\operatorname{adj}(A)={}^t(\tilde a_{ij})$.</div><div class="box thm"><span class="lbl">Tính chất – Mệnh đề</span>$\operatorname{adj}(A)A=A\operatorname{adj}(A)=(\det A)I_n$. $A$ khả nghịch $\iff\det A\neq0$, và $$A^{-1}=\frac1{\det A}\operatorname{adj}(A).$$</div>`,
            say: "Định nghĩa bốn chấm một. Phần phụ đại số của phần tử a i j là trừ một mũ i cộng j nhân định thức của ma trận con bỏ dòng i cột j. Xếp các phần phụ thành một bảng rồi chuyển vị, ta được ma trận phụ hợp, ký hiệu adj A. Tính chất: A nhân adj A bằng adj A nhân A bằng định thức A nhân ma trận đơn vị. Hệ quả là mệnh đề quan trọng nhất của chương: A khả nghịch khi và chỉ khi định thức A khác không, và khi đó A nghịch đảo bằng một chia định thức A nhân ma trận phụ hợp." },
          { html: R`<div class="box ex"><span class="lbl">Cấp 2</span>$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ — bảng phần phụ $\begin{pmatrix}d&-c\\-b&a\end{pmatrix}$ rồi <b>chuyển vị</b>.</div>`,
            say: "Áp dụng cho cấp hai: phần phụ của a là d, của b là trừ c, của c là trừ b, của d là a. Bảng phần phụ là d, trừ c, trừ b, a; chuyển vị được d, trừ b, trừ c, a. Chia cho a d trừ b c, ta được đúng công thức quen thuộc: đổi chỗ đường chéo chính, đổi dấu đường chéo phụ." }
        ]},
        { title: "Chứng minh tính chất", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh</span>Phần tử $(i,j)$ của $A\operatorname{adj}A$: $c_{ij}=\sum_ka_{ik}\tilde a_{jk}$.<br>• $i=j$: $\sum_ka_{ik}\tilde a_{ik}$ = khai triển $\det A$ theo dòng $i$ $=\det A$.<br>• $i\neq j$: là khai triển theo dòng $j$ của ma trận có dòng $j$ <b>thay bằng dòng $i$</b> — có hai dòng bằng nhau ⇒ $0$.<br>Vậy $A\operatorname{adj}A=(\det A)I$; tương tự cho $\operatorname{adj}A\cdot A$ (khai triển theo cột). $\square$</div>`,
            say: "Chứng minh. Phần tử dòng i cột j của A nhân adj A bằng tổng theo k của a i k nhân phần phụ a j k, vì adj là chuyển vị. Nếu i bằng j, đây chính là khai triển định thức A theo dòng i, bằng định thức A. Nếu i khác j, tổng này là khai triển theo dòng j của một ma trận khác: ma trận A nhưng dòng j bị thay bằng dòng i. Ma trận đó có hai dòng giống nhau nên định thức bằng không. Vậy A nhân adj A bằng định thức A nhân I. Từ đó, nếu định thức khác không, chia hai vế cho định thức được công thức ma trận ngược; ngược lại nếu A khả nghịch thì định thức A nhân định thức A nghịch đảo bằng một, nên định thức khác không." }
        ]},
        { title: "Tóm tắt 4.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>① bảng $\tilde a_{ij}$ (dấu bàn cờ) → ② chuyển vị → ③ chia $\det A$. Khả nghịch ⇔ $\det\neq0$. Hợp với bài có <b>tham số</b>.</div>`,
            say: "Tóm tắt mục bốn chấm một. Ba bước tìm ma trận ngược: một, lập bảng phần phụ đại số với dấu bàn cờ; hai, chuyển vị; ba, chia cho định thức. Ma trận khả nghịch khi và chỉ khi định thức khác không. Công thức này tốn nhiều phép tính hơn Gauss Jordan, nhưng cho dạng tường minh, rất hợp với các bài có tham số." }
        ]},
        { title: "Luyện tập dạng 10 — Bài 13", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 13</span>Tìm nghịch đảo của $A=\begin{pmatrix}1&1&2\\2&-1&3\\-1&4&0\end{pmatrix}$.</div>`,
            say: "Luyện tập dạng mười, bài mười ba. Tìm ma trận nghịch đảo của ma trận một, một, hai; hai, trừ một, ba; trừ một, bốn, không bằng công thức phụ hợp. Bài này dài, em dừng lại làm cẩn thận nhé.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\det A=1(0-12)-1(0+3)+2(8-1)=-12-3+14=-1$.</span></div><div class="step"><b class="n">2</b><span>$(\tilde a_{ij})=\begin{pmatrix}-12&-3&7\\8&2&-5\\5&1&-3\end{pmatrix}$ ⇒ $\operatorname{adj}A=\begin{pmatrix}-12&8&5\\-3&2&1\\7&-5&-3\end{pmatrix}$.</span></div><div class="step"><b class="n">3</b><span>$A^{-1}=\frac1{-1}\operatorname{adj}A=\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$.</span></div>`,
            say: "Lời giải. Bước một: khai triển theo dòng một, định thức bằng một nhân trừ mười hai, trừ một nhân ba, cộng hai nhân bảy, bằng trừ một. Bước hai: tính chín phần phụ. Dòng một: trừ mười hai, trừ ba, bảy. Dòng hai: tám, hai, trừ năm. Dòng ba: năm, một, trừ ba. Chuyển vị ta được ma trận phụ hợp. Bước ba: chia cho trừ một, tức đổi dấu tất cả: mười hai, trừ tám, trừ năm; ba, trừ hai, trừ một; trừ bảy, năm, ba. Kiểm tra: dòng một của A nhân cột một của kết quả bằng mười hai cộng ba trừ mười bốn bằng một." },
          { html: R`<div data-widget="adjinv" data-m="1 1 2;2 -1 3;-1 4 0"></div>`,
            say: "Trên màn hình là bảng phần phụ, ma trận phụ hợp và ma trận ngược do máy tính, khớp với lời giải của chúng ta." }
        ]},
        { title: "Luyện tập dạng 11 — Bài 14", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 14</span>Với $x$ thực nào thì khả nghịch? Tìm ma trận ngược: a) $\begin{pmatrix}2&x\\x&2\end{pmatrix}$; b) $\begin{pmatrix}\sin x&0&\cos x\\0&1&0\\-\cos x&0&\sin x\end{pmatrix}$.</div>`,
            say: "Luyện tập dạng mười một, trích bài mười bốn. Với giá trị thực nào của x thì hai ma trận sau khả nghịch, và tìm ma trận ngược. Em dừng lại làm nhé.", wait: 60 },
          { html: R`<div class="step"><b class="n">a)</b><span>$\det=4-x^2\neq0\iff x\neq\pm2$; $A^{-1}=\frac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}$.</span></div><div class="step"><b class="n">b)</b><span>Khai triển dòng 2: $\det=\sin^2x+\cos^2x=1$ ⇒ luôn khả nghịch; các cột trực chuẩn ⇒ $A^{-1}={}^tA=\begin{pmatrix}\sin x&0&-\cos x\\0&1&0\\\cos x&0&\sin x\end{pmatrix}$.</span></div>`,
            say: "Lời giải câu a: định thức bằng bốn trừ x bình, khác không khi x khác cộng trừ hai, và ma trận ngược bằng một chia bốn trừ x bình nhân ma trận hai, trừ x, trừ x, hai. Câu b: khai triển theo dòng hai, chỉ có số một ở giữa, định thức bằng sin bình cộng cos bình bằng một, nên khả nghịch với mọi x. Hơn nữa các cột có độ dài một và vuông góc với nhau, nên ma trận ngược chính là ma trận chuyển vị." }
        ]}
      ]},

      /* ================= 4.2 CRAMER ================= */
      { sec: "4.2", title: "Công thức Cramer, đa thức nội suy", scenes: [
        { title: "Parabol qua 3 điểm", kind: "hook", steps: [
          { html: R`<h3>Tìm parabol $y=a+bx+cx^2$ qua $(1,2),(2,3),(3,6)$</h3><div class="box ex">$\begin{cases}a+b+c=2\\a+2b+4c=3\\a+3b+9c=6\end{cases}$ — hệ 3 ẩn. Có cách nào viết <b>ngay</b> nghiệm bằng một công thức?</div>`,
            say: "Ví dụ mở đầu từ giáo trình. Tìm parabol y bằng a cộng b x cộng c x bình đi qua ba điểm một hai, hai ba, ba sáu. Thay ba điểm vào, ta có hệ ba phương trình ba ẩn a, b, c. Ở lớp mười, em đã giải hệ hai ẩn bằng định thức: x bằng D x chia D. Liệu có công thức tương tự cho hệ ba ẩn, hay n ẩn?" }
        ]},
        { title: "Gợi nhớ: Cramer cấp 2", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10</span>$\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}$: $D=\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}$, $D_x=\begin{vmatrix}c_1&b_1\\c_2&b_2\end{vmatrix}$, $D_y=\begin{vmatrix}a_1&c_1\\a_2&c_2\end{vmatrix}$; $D\neq0$ ⇒ $x=\frac{D_x}D$, $y=\frac{D_y}D$.</div>`,
            say: "Gợi nhớ lớp mười. Với hệ hai ẩn, D là định thức các hệ số. D x thu được bằng cách thay cột hệ số của x bởi cột vế phải. D y thay cột hệ số của y bởi cột vế phải. Nếu D khác không, x bằng D x chia D, y bằng D y chia D. Công thức Cramer tổng quát hóa đúng ý tưởng này." }
        ]},
        { title: "Công thức Cramer", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">4.2 Công thức Cramer</span>$Ax=b$, $A$ vuông cấp $n$. Nếu $x$ là nghiệm thì $x_i\det A=\det A_i$, với $A_i$ = $A$ thay <b>cột $i$</b> bởi $b$.<br><b>Hệ Cramer</b> ($\det A\neq0$): nghiệm duy nhất $$x_i=\frac{\det A_i}{\det A}.$$</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 74)</span>In $x_i=\dfrac{\det A}{\det A_i}$ — bị đảo. Đúng là $\dfrac{\det A_i}{\det A}$.</div>`,
            say: "Công thức Cramer, mục bốn chấm hai. Xét hệ A x bằng b với A vuông cấp n. Nếu x là một nghiệm, thì x i nhân định thức A bằng định thức A i, trong đó A i là ma trận A thay cột i bởi cột vế phải b. Hệ Cramer là hệ vuông có định thức A khác không; khi đó hệ có nghiệm duy nhất, và x i bằng định thức A i chia định thức A. Lưu ý giáo trình trang bảy mươi tư in ngược phân số này; em nhớ: tử số là định thức A i, mẫu số là định thức chính." }
        ]},
        { title: "Chứng minh Cramer", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh ($i=1$)</span>$x_1a_1+\cdots+x_na_n=b$ ⇒ $$x_1\det A=\det(x_1a_1,a_2,\dots,a_n)=\det(b-x_2a_2-\cdots-x_na_n,\ a_2,\dots,a_n)$$ $$=\det(b,a_2,\dots,a_n)-\sum_{k\ge2}x_k\det(a_k,a_2,\dots,a_n)=\det A_1-0.$$ Các định thức $\det(a_k,a_2,\dots,a_n)$ có hai cột bằng nhau. Tương tự với $i>1$. $\square$</div>`,
            say: "Chứng minh cho i bằng một. Vì x là nghiệm, ta có x một a một cộng đến x n a n bằng b, với a k là các cột của A. Đưa x một vào cột một: x một nhân định thức A bằng định thức có cột một là x một a một, mà x một a một bằng b trừ x hai a hai trừ đến x n a n. Dùng tính đa tuyến tính tách ra: định thức của b, a hai, đến a n, chính là định thức A một, trừ đi các số hạng x k nhân định thức có cột một là a k. Mỗi định thức đó có hai cột a k trùng nhau nên bằng không. Vậy x một định thức A bằng định thức A một. Các chỉ số i khác làm tương tự." }
        ]},
        { title: "Đa thức nội suy", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Ví dụ (tr. 74)</span>$\det A=V(1,2,3)=2$. $a=\frac12\begin{vmatrix}2&1&1\\3&2&4\\6&3&9\end{vmatrix}=3$, $b=\frac12\begin{vmatrix}1&2&1\\1&3&4\\1&6&9\end{vmatrix}=-2$, $c=\frac12\begin{vmatrix}1&1&2\\1&2&3\\1&3&6\end{vmatrix}=1$ ⇒ $P(x)=x^2-2x+3$.</div><div class="box thm"><span class="lbl">Mệnh đề</span>$x_0,\dots,x_n$ đôi một khác nhau, $y_i$ tùy ý ⇒ tồn tại <b>duy nhất</b> $P$, $\deg P\le n$, $P(x_i)=y_i$. Lagrange: $P(x)=\sum_iy_i\prod_{k\neq i}\frac{x-x_k}{x_i-x_k}$.</div>`,
            say: "Trở lại parabol. Ma trận hệ số có các dòng một, t, t bình với t bằng một, hai, ba: đó là định thức Vandermonde, bằng hai, khác không, nên đây là hệ Cramer. Thay cột một bởi vế phải hai, ba, sáu, định thức bằng sáu, nên a bằng ba. Tương tự b bằng trừ hai, c bằng một. Parabol cần tìm là x bình trừ hai x cộng ba. Tổng quát: qua n cộng một điểm có hoành độ đôi một khác nhau luôn có đúng một đa thức bậc không quá n, vì định thức Vandermonde khác không. Đa thức đó viết tường minh bằng công thức nội suy Lagrange." },
          { html: R`<div data-widget="laplace" data-m="2 1 1;3 2 4;6 3 9" data-r="1"></div>`,
            say: "Trên màn hình, máy khai triển định thức A một theo dòng một: hai nhân sáu, trừ một nhân ba, cộng một nhân trừ ba, bằng sáu. Chia cho định thức chính bằng hai, được a bằng ba." }
        ]},
        { title: "Tóm tắt 4.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>$x_i=\dfrac{\det A_i}{\det A}$ (thay cột $i$ bởi $b$), chỉ khi $\det A\neq0$. $n+1$ điểm, hoành độ khác nhau ⇒ duy nhất đa thức bậc $\le n$.</div>`,
            say: "Tóm tắt mục bốn chấm hai. Nghiệm hệ Cramer: x i bằng định thức A i chia định thức A, với A i thay cột i bởi vế phải, và chỉ dùng được khi định thức A khác không. Qua n cộng một điểm có hoành độ khác nhau luôn có duy nhất một đa thức bậc không quá n." }
        ]},
        { title: "Luyện tập dạng 12", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 12</span>Giải bằng Cramer: $\begin{cases}2x-y+z=3\\x+y+z=6\\x-y+2z=5\end{cases}$</div>`,
            say: "Luyện tập dạng mười hai. Giải hệ hai x trừ y cộng z bằng ba, x cộng y cộng z bằng sáu, x trừ y cộng hai z bằng năm bằng công thức Cramer. Em dừng lại làm nhé.", wait: 80 },
          { html: R`<div class="step"><b class="n">1</b><span>$\det A=2(2+1)+1(2-1)+1(-1-1)=5\neq0$ ⇒ hệ Cramer.</span></div><div class="step"><b class="n">2</b><span>$\det A_1=\begin{vmatrix}3&-1&1\\6&1&1\\5&-1&2\end{vmatrix}=5$, $\det A_2=\begin{vmatrix}2&3&1\\1&6&1\\1&5&2\end{vmatrix}=10$, $\det A_3=\begin{vmatrix}2&-1&3\\1&1&6\\1&-1&5\end{vmatrix}=15$.</span></div><div class="step"><b class="n">3</b><span>$(x,y,z)=(1,2,3)$; thử lại ✔.</span></div>`,
            say: "Lời giải. Định thức chính, khai triển dòng một: hai nhân ba, cộng một nhân một, cộng một nhân trừ hai, bằng năm, khác không. Thay cột một bởi ba, sáu, năm được định thức năm; thay cột hai được mười; thay cột ba được mười lăm. Vậy x bằng một, y bằng hai, z bằng ba. Thử lại: hai trừ hai cộng ba bằng ba, một cộng hai cộng ba bằng sáu, một trừ hai cộng sáu bằng năm, đúng cả ba." }
        ]}
      ]},

      /* ================= 4.3 HẠNG ================= */
      { sec: "4.3", title: "Tính hạng bằng tử thức", scenes: [
        { title: "Hạng nhìn qua định thức", kind: "hook", steps: [
          { html: R`<h3>Ba vector có độc lập tuyến tính?</h3><div class="box ex">$(1,2,3)$, $(2,4,m)$, $(1,1,1)$: Chương III phải khử Gauss. Nhanh hơn: $\begin{vmatrix}1&2&3\\2&4&m\\1&1&1\end{vmatrix}=m-6$ — ĐLTT $\iff m\neq6$.</div>`,
            say: "Ví dụ mở đầu. Ba vectơ một hai ba, hai bốn m, một một một có độc lập tuyến tính không? Ở chương ba, em phải khử Gauss và biện luận theo m. Nhanh hơn nhiều: tính định thức của ba vectơ, bằng m trừ sáu. Ba vectơ độc lập tuyến tính khi và chỉ khi định thức khác không, tức m khác sáu. Mục này tổng quát hóa ý tưởng đó cho hạng của mọi ma trận, kể cả không vuông." }
        ]},
        { title: "Gợi nhớ: hạng", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II, IV</span>$\operatorname{rank}A$ = số dòng khác 0 sau khử Gauss = số cột ĐLTT tối đại = $\dim\operatorname{Im}L_A$.</div>`,
            say: "Gợi nhớ: hạng của ma trận bằng số dòng khác không sau khi khử Gauss, cũng bằng số tối đại các cột độc lập tuyến tính, cũng bằng số chiều ảnh của ánh xạ nhân với A." }
        ]},
        { title: "Tử thức và hạng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">4.3</span><b>Tử thức cấp $k$</b> ($k$-minor) của $A\in Mat_K(m,n)$: định thức của ma trận con tạo bởi $k$ dòng, $k$ cột.</div><div class="box thm"><span class="lbl">Mệnh đề</span>$\operatorname{rank}A=r\iff$ có một tử thức cấp $r$ khác 0 và mọi tử thức cấp $r+1$ bằng 0. <b>Hệ quả:</b> hạng = số cột ĐLTT = số dòng ĐLTT.</div>`,
            say: "Định nghĩa: một tử thức cấp k của ma trận A, hay k minor, là định thức của một ma trận con vuông tạo bởi k dòng và k cột nào đó. Mệnh đề: hạng của A bằng r khi và chỉ khi có một tử thức cấp r khác không và mọi tử thức cấp r cộng một đều bằng không. Nói cách khác, hạng là cấp cao nhất của các tử thức khác không. Hệ quả đẹp: hạng bằng số cột độc lập tuyến tính và cũng bằng số dòng độc lập tuyến tính." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ (tr. 75)</span>$\operatorname{rank}\begin{pmatrix}1&2&3&4\\5&6&7&8\\6&8&10&12\end{pmatrix}=2$: $\begin{vmatrix}1&2\\5&6\end{vmatrix}=-4\neq0$; mọi tử thức cấp 3 bằng 0 (dòng 3 = dòng 1 + dòng 2). Chỉ cần xét các tử thức cấp 3 <b>bao quanh</b> tử thức cấp 2 đã chọn.</div>`,
            say: "Ví dụ của giáo trình. Ma trận ba dòng bốn cột: một hai ba bốn, năm sáu bảy tám, sáu tám mười mười hai. Tử thức cấp hai ở góc trái trên bằng sáu trừ mười bằng trừ bốn, khác không. Dòng ba bằng tổng dòng một và dòng hai, nên mọi tử thức cấp ba đều bằng không. Vậy hạng bằng hai. Giáo trình nhắc: thật ra chỉ cần kiểm tra các tử thức cấp ba bao quanh tử thức cấp hai đã chọn." }
        ]},
        { title: "Chứng minh mệnh đề", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Ý chứng minh</span>Gọi $r=\operatorname{rank}A$, $r'$ = cấp lớn nhất của tử thức khác 0.<br>• $r\le r'$: $r$ cột ĐLTT $a_1,\dots,a_r$ bổ sung bằng các $e_j$ thành cơ sở của $K^m$ ⇒ $\det(a_1,\dots,a_r,e_{j_1},\dots)\neq0$; khai triển theo các cột $e_j$ cho một tử thức cấp $r$ của $A$ khác 0.<br>• $r'\le r$: tử thức cấp $r'$ (dòng, cột đầu) khác 0 ⇒ $\det(a_1,\dots,a_{r'},e_{r'+1},\dots)\neq0$ ⇒ $a_1,\dots,a_{r'}$ ĐLTT. $\square$</div>`,
            say: "Ý chứng minh. Gọi r là hạng, r phẩy là cấp lớn nhất của tử thức khác không. Thứ nhất, r nhỏ hơn hoặc bằng r phẩy: lấy r cột độc lập tuyến tính, bổ sung thêm các vectơ của cơ sở chính tắc để được một cơ sở; định thức của cơ sở đó khác không, và khai triển theo các cột e j ta được đúng một tử thức cấp r của A, nên tử thức đó khác không. Thứ hai, r phẩy nhỏ hơn hoặc bằng r: nếu tử thức cấp r phẩy ở các dòng và cột đầu khác không, thì định thức của a một đến a r phẩy cùng các e còn lại khác không, nên a một đến a r phẩy độc lập tuyến tính. Vậy hai số bằng nhau." }
        ]},
        { title: "Tóm tắt 4.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>Hạng = cấp lớn nhất của tử thức $\neq0$. Ma trận vuông: $\operatorname{rank}=n\iff\det\neq0$. Rất tiện khi có <b>tham số</b>.</div>`,
            say: "Tóm tắt mục bốn chấm ba. Hạng bằng cấp lớn nhất của các tử thức khác không. Với ma trận vuông cấp n, hạng bằng n khi và chỉ khi định thức khác không. Phương pháp tử thức đặc biệt tiện khi ma trận có tham số." }
        ]},
        { title: "Luyện tập dạng 13", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 13</span>Tìm hạng của $\begin{pmatrix}1&2&3\\2&4&m\\1&1&1\end{pmatrix}$ theo $m$.</div>`,
            say: "Luyện tập dạng mười ba: tìm hạng của ma trận ở ví dụ mở đầu theo tham số m. Em dừng lại làm nhé.", wait: 45 },
          { html: R`<div class="step"><b class="n">1</b><span>$\det=1(4-m)-2(2-m)+3(2-4)=m-6$.</span></div><div class="step"><b class="n">2</b><span>$m\neq6$: hạng 3. $m=6$: tử thức $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$ ⇒ hạng 2.</span></div>`,
            say: "Lời giải. Khai triển theo dòng một: một nhân bốn trừ m, trừ hai nhân hai trừ m, cộng ba nhân trừ hai, bằng m trừ sáu. Nếu m khác sáu, tử thức cấp ba khác không, hạng bằng ba. Nếu m bằng sáu, định thức bằng không nên hạng nhỏ hơn ba; tử thức cấp hai tạo bởi dòng một, dòng ba, cột một, cột hai bằng một trừ hai bằng trừ một, khác không, nên hạng bằng hai." }
        ]}
      ]},

      /* ================= 4.4 HƯỚNG ================= */
      { sec: "4.4", title: "Hướng – Định hướng", scenes: [
        { title: "Kim đồng hồ", kind: "hook", steps: [
          { html: R`<h3>Thuận hay ngược chiều kim đồng hồ?</h3><div data-widget="detarea" data-a="1 0" data-b="0 1"></div><div class="callout">Từ $e_1$ quay sang $e_2$: ngược chiều kim đồng hồ. Từ $e_2$ sang $e_1$: thuận chiều. $\det(e_1,e_2)=1$, $\det(e_2,e_1)=-1$.</div>`,
            say: "Ví dụ mở đầu. Trên mặt phẳng tọa độ, đi từ vectơ e một sang e hai là quay ngược chiều kim đồng hồ một góc vuông, chiều dương lượng giác em học ở lớp mười. Đi từ e hai sang e một thì thuận chiều kim đồng hồ. Định thức của e một, e hai bằng một, dương; định thức của e hai, e một bằng trừ một, âm. Dấu của định thức cho biết hướng." }
        ]},
        { title: "Gợi nhớ: ma trận chuyển cơ sở, tam diện thuận", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương III</span>Ma trận chuyển $P=(p_{ij})$ từ $(e_i)$ sang $(f_j)$: $f_j=\sum_ip_{ij}e_i$ (cột $j$ = tọa độ của $f_j$).</div><div class="box"><span class="lbl">🔁 Chương I</span>Tam diện thuận: quy tắc bàn tay phải; $(\vec u,\vec v,\vec w)>0$.</div>`,
            say: "Gợi nhớ chương ba: ma trận chuyển từ cơ sở e sang cơ sở f có cột j là tọa độ của f j theo cơ sở e. Gợi nhớ chương một: bộ ba vectơ lập thành tam diện thuận theo quy tắc bàn tay phải khi tích hỗn tạp dương." }
        ]},
        { title: "Định nghĩa hướng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">4.4</span>Hai cơ sở <b>cùng hướng</b> nếu $\det P>0$, <b>ngược hướng</b> nếu $\det P\lt0$. Tập các cơ sở chia thành 2 lớp. Trong $\mathbb R^n$: cùng hướng chính tắc $\iff\det(e_1,\dots,e_n)>0$. $\mathbb R^2$: ngược chiều kim đồng hồ; $\mathbb R^3$: tam diện thuận.<br>Biến đổi $T$ <b>bảo toàn hướng</b> nếu $\det T>0$, <b>đảo hướng</b> nếu $\det T\lt0$.</div>`,
            say: "Định nghĩa bốn chấm bốn. Trong không gian vectơ thực, hai cơ sở gọi là cùng hướng nếu định thức của ma trận chuyển cơ sở dương, ngược hướng nếu âm. Như vậy tập các cơ sở được chia thành đúng hai lớp. Trong R n, cơ sở chính tắc xác định hướng chính tắc: một cơ sở cùng hướng chính tắc khi định thức các vectơ của nó dương. Trong mặt phẳng đó là chiều ngược kim đồng hồ, trong không gian là tam diện thuận. Một biến đổi tuyến tính bảo toàn hướng nếu định thức dương, đảo hướng nếu định thức âm; ví dụ phép quay bảo toàn hướng, phép đối xứng qua một đường thẳng đảo hướng." }
        ]},
        { title: "Tóm tắt 4.4", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>Dấu của $\det$ = hướng. Quay: $\det=1$ (giữ hướng); đối xứng: $\det=-1$ (đảo hướng).</div>`,
            say: "Tóm tắt mục bốn chấm bốn: dấu của định thức cho biết hướng. Phép quay có định thức một, giữ hướng; phép đối xứng qua đường thẳng có định thức trừ một, đảo hướng, giống như soi gương làm chữ bị lật." }
        ]},
        { title: "Luyện tập dạng 14", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 14</span>Bộ ba $u=(1,0,1)$, $v=(1,1,0)$, $w=(0,1,1)$ thuận hay nghịch? Phép đối xứng qua $Ox$ trong $\mathbb R^2$ giữ hay đảo hướng?</div>`,
            say: "Luyện tập. Bộ ba u bằng một không một, v bằng một một không, w bằng không một một là thuận hay nghịch? Phép đối xứng qua trục hoành trong mặt phẳng giữ hay đảo hướng? Em dừng lại suy nghĩ.", wait: 40 },
          { html: R`<div class="step"><b class="n">1</b><span>$\det(u,v,w)=\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}=1-(-1)=2>0$ ⇒ <b>thuận</b>.</span></div><div class="step"><b class="n">2</b><span>Đối xứng qua $Ox$: $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, $\det=-1$ ⇒ <b>đảo hướng</b>.</span></div>`,
            say: "Lời giải. Định thức của ba vectơ, xếp thành cột, khai triển theo dòng một: một nhân một trừ một nhân trừ một bằng hai, dương, nên bộ ba thuận. Phép đối xứng qua trục hoành có ma trận một, không, không, trừ một, định thức trừ một, nên đảo hướng." }
        ]}
      ]},

      /* ================= 4.5 THỂ TÍCH ================= */
      { sec: "4.5", title: "Định thức và độ dài, diện tích, thể tích", scenes: [
        { title: "Diện tích tam giác ở lớp 10", kind: "hook", steps: [
          { html: R`<h3>Diện tích tam giác $OAB$</h3><div class="box ex">$A(3,1)$, $B(1,2)$: $S_{OAB}=\frac12|x_Ay_B-x_By_A|=\frac12|6-1|=\frac52$ ⇒ hình bình hành $OACB$ có diện tích $5=\left|\begin{vmatrix}3&1\\1&2\end{vmatrix}\right|$.</div>`,
            say: "Ví dụ mở đầu từ lớp mười. Tam giác O A B với A bằng ba một, B bằng một hai có diện tích bằng một nửa trị tuyệt đối của x A y B trừ x B y A, tức một nửa của năm. Hình bình hành dựng trên O A và O B có diện tích gấp đôi, bằng năm, đúng bằng trị tuyệt đối của định thức hai vectơ. Câu hỏi: trong không gian nhiều chiều, hay khi chỉ có hai vectơ trong không gian ba chiều, ta tính diện tích thế nào?" }
        ]},
        { title: "Gợi nhớ: tích vô hướng, tích có hướng", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10, Chương I</span>$\langle a,b\rangle=\|a\|\|b\|\cos(a,b)$; diện tích hình bình hành $=\|a\|\|b\|\sin(a,b)=\|a\times b\|$; thể tích hình hộp $=|(\vec u,\vec v,\vec w)|$.</div>`,
            say: "Gợi nhớ: tích vô hướng bằng tích hai độ dài nhân cô sin góc. Diện tích hình bình hành bằng tích hai độ dài nhân sin góc, cũng bằng độ dài tích có hướng. Thể tích hình hộp bằng trị tuyệt đối tích hỗn tạp." }
        ]},
        { title: "Công thức Gram", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">4.5</span>$$\text{dt}(a_1,a_2)=\begin{vmatrix}\langle a_1,a_1\rangle&\langle a_1,a_2\rangle\\\langle a_2,a_1\rangle&\langle a_2,a_2\rangle\end{vmatrix}^{1/2},\quad\text{tt}(a_1,a_2,a_3)=|\det(a_1,a_2,a_3)|.$$ Tổng quát $A=(a_1\cdots a_k)$, Gram $G={}^tAA$: $V_k=\sqrt{\det G}$; $k=n$: $V=|\det A|$.</div>`,
            say: "Mục bốn chấm năm. Diện tích hình bình hành tạo bởi a một, a hai bằng căn bậc hai của định thức ma trận các tích vô hướng, gọi là ma trận Gram. Thể tích khối hộp tạo bởi ba vectơ trong R ba bằng trị tuyệt đối định thức. Tổng quát, với k vectơ trong R n, xếp thành ma trận A có k cột, ma trận Gram bằng A chuyển vị nhân A, và thể tích k chiều bằng căn bậc hai định thức Gram. Khi k bằng n, nó bằng trị tuyệt đối định thức A." },
          { html: R`<div class="box thm"><span class="lbl">Hệ số co dãn</span>$T(x)=Ax$: $V(T(P))=|\det(AB)|=|\det A|\,V(P)$. Ví dụ $T(x_1,x_2,x_3)=(x_1+x_3,2x_2,2x_1+5x_3)$, $|\det A|=6$ ⇒ hình lập phương cạnh $c$ biến thành khối thể tích $6c^3$.</div>`,
            say: "Hệ quả rất đẹp: phép biến đổi tuyến tính x thành A x biến một hình hộp P thành hình hộp T của P, và thể tích được nhân với trị tuyệt đối định thức A. Ví dụ trong giáo trình: T biến x một, x hai, x ba thành x một cộng x ba, hai x hai, hai x một cộng năm x ba. Định thức ma trận bằng sáu, nên hình lập phương cạnh c biến thành khối có thể tích sáu c mũ ba. Đây chính là ý nghĩa hình học sâu sắc nhất của định thức: hệ số co dãn thể tích." }
        ]},
        { title: "Chứng minh", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Diện tích</span>$\text{dt}^2=\|a_1\|^2\|a_2\|^2(1-\cos^2)=\langle a_1,a_1\rangle\langle a_2,a_2\rangle\Big(1-\frac{\langle a_1,a_2\rangle^2}{\langle a_1,a_1\rangle\langle a_2,a_2\rangle}\Big)=\langle a_1,a_1\rangle\langle a_2,a_2\rangle-\langle a_1,a_2\rangle^2=\det G$.<br><b>Thể tích:</b> $\langle a_i,a_j\rangle={}^ta_ia_j$ ⇒ $\,{}^tAA=G$, $\det G=\det{}^tA\det A=(\det A)^2=\text{tt}^2$. $\square$</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 76–78)</span>Thiếu bình phương ở $\langle a_1,a_2\rangle^2$ và $\det(a_1,a_2,a_3)^2$; ví dụ in $\sqrt{140-60}$, đúng là $\sqrt{140-36}=2\sqrt{26}$; công thức cuối đúng là $V_k(T(P))=\sqrt{\det{}^tAA}\,V_k(P)$.</div>`,
            say: "Chứng minh. Diện tích bình phương bằng tích hai độ dài bình phương nhân một trừ cô sin bình. Thay cô sin bằng tích vô hướng chia tích độ dài, ta được tích vô hướng a một a một nhân a hai a hai trừ tích vô hướng a một a hai bình phương, đúng là định thức ma trận Gram cấp hai. Với thể tích: tích vô hướng a i a j bằng a i chuyển vị nhân a j, nên ma trận Gram bằng A chuyển vị nhân A, và định thức của nó bằng định thức A bình phương, tức thể tích bình phương. Lưu ý giáo trình có vài chỗ in thiếu bình phương, và ở ví dụ in một trăm bốn mươi trừ sáu mươi, đúng phải là một trăm bốn mươi trừ ba mươi sáu." }
        ]},
        { title: "Tóm tắt 4.5", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>$V=\sqrt{\det{}^tAA}$; $k=n$: $V=|\det A|$; $|\det A|$ = hệ số co dãn thể tích của $x\mapsto Ax$.</div>`,
            say: "Tóm tắt mục bốn chấm năm: thể tích k chiều bằng căn bậc hai định thức Gram; khi số vectơ bằng số chiều, thể tích bằng trị tuyệt đối định thức; và trị tuyệt đối định thức A là hệ số co dãn thể tích của phép biến đổi x thành A x." }
        ]},
        { title: "Luyện tập dạng 14", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ tr. 78</span>Tính diện tích hình bình hành tạo bởi $a_1=(3,1,0)$, $a_2=(1,3,2)$.</div>`,
            say: "Luyện tập: tính diện tích hình bình hành tạo bởi a một bằng ba một không và a hai bằng một ba hai trong không gian. Dùng ma trận Gram. Em dừng lại tính nhé.", wait: 50 },
          { html: R`<div class="step"><b class="n">1</b><span>$\langle a_1,a_1\rangle=10$, $\langle a_1,a_2\rangle=6$, $\langle a_2,a_2\rangle=14$.</span></div><div class="step"><b class="n">2</b><span>$\det G=10\cdot14-6^2=104$ ⇒ $\text{dt}=\sqrt{104}=2\sqrt{26}$.</span></div><div class="step"><b class="n">3</b><span>Kiểm tra: $a_1\times a_2=(2,-6,8)$, $\|a_1\times a_2\|=\sqrt{104}$ ✔.</span></div>`,
            say: "Lời giải. Tích vô hướng a một với chính nó bằng chín cộng một bằng mười; a một với a hai bằng ba cộng ba bằng sáu; a hai với chính nó bằng một cộng chín cộng bốn bằng mười bốn. Định thức Gram bằng mười nhân mười bốn trừ sáu bình phương, bằng một trăm bốn mươi trừ ba mươi sáu bằng một trăm linh bốn. Diện tích bằng căn một trăm linh bốn, bằng hai căn hai mươi sáu. Kiểm tra bằng tích có hướng ở chương một: a một nhân có hướng a hai bằng hai, trừ sáu, tám, có độ dài căn một trăm linh bốn. Khớp." }
        ]}
      ]},

      /* ================= 4.6 WRONSKIAN ================= */
      { sec: "4.6", title: "Wronskian", scenes: [
        { title: "Hàm số có độc lập?", kind: "hook", steps: [
          { html: R`<h3>$\sin x$ và $\cos x$ có “tỉ lệ” với nhau không?</h3><div class="callout">Nếu $a\sin x+b\cos x=0$ với mọi $x$ thì $a=b=0$? Lấy đạo hàm: $a\cos x-b\sin x=0$. Hệ 2 phương trình với định thức $\begin{vmatrix}\sin x&\cos x\\\cos x&-\sin x\end{vmatrix}=-1\neq0$ ⇒ $a=b=0$.</div>`,
            say: "Ví dụ mở đầu. Hai hàm sin x và cos x có độc lập tuyến tính không? Giả sử a sin x cộng b cos x bằng không với mọi x. Lấy đạo hàm hai vế, dùng kiến thức lớp mười một, được a cos x trừ b sin x bằng không. Ta có hệ hai phương trình với ẩn a, b, định thức hệ số bằng trừ sin bình trừ cos bình bằng trừ một, khác không. Hệ thuần nhất có định thức khác không chỉ có nghiệm a bằng b bằng không. Vậy hai hàm độc lập tuyến tính. Ý tưởng này chính là Wronskian." }
        ]},
        { title: "Gợi nhớ: hệ thuần nhất", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 4.1, Chương III</span>Hệ thuần nhất vuông $Ax=0$ có $\det A\neq0$ ⇒ chỉ có nghiệm $x=0$. Hệ hàm ĐLTT: $\sum a_kf_k=0$ (mọi $x$) ⇒ mọi $a_k=0$.</div>`,
            say: "Gợi nhớ: hệ thuần nhất vuông có định thức khác không thì chỉ có nghiệm tầm thường, vì ma trận khả nghịch. Và một hệ hàm gọi là độc lập tuyến tính nếu tổ hợp tuyến tính bằng không với mọi x kéo theo mọi hệ số bằng không." }
        ]},
        { title: "Định nghĩa Wronskian", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">4.6</span>$$W(f_0,\dots,f_n)(x)=\begin{pmatrix}f_0&\cdots&f_n\\f_0'&\cdots&f_n'\\\vdots&&\vdots\\f_0^{(n)}&\cdots&f_n^{(n)}\end{pmatrix}.$$ Có $x_0$ với $\det W(x_0)\neq0$ ⇒ hệ hàm <b>độc lập tuyến tính</b>.</div><div class="box warn"><span class="lbl">Chiều ngược lại sai</span>$\{\sin^2x,\ |\sin x|\sin x,\ \sin x\}$ trên $[-1,1]$: Wronskian bằng 0 nhưng vẫn ĐLTT.</div>`,
            say: "Định nghĩa bốn chấm sáu. Wronskian của hệ hàm f không đến f n là ma trận có dòng đầu là các hàm, dòng hai là đạo hàm cấp một, cho đến đạo hàm cấp n. Nếu đẳng thức tổ hợp bằng không đúng với mọi x, thì lấy đạo hàm liên tiếp ta được hệ thuần nhất với ma trận Wronskian. Vì vậy, nếu tồn tại một điểm x không mà định thức Wronskian khác không, hệ hàm độc lập tuyến tính. Chú ý chiều ngược lại sai: giáo trình nêu hệ sin bình x, trị tuyệt đối sin x nhân sin x, và sin x trên đoạn trừ một đến một, có Wronskian bằng không nhưng vẫn độc lập tuyến tính." }
        ]},
        { title: "Tóm tắt 4.6", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>$\det W(x_0)\neq0$ tại <b>một</b> điểm ⇒ ĐLTT (điều kiện đủ). $W\equiv0$ <b>không</b> kết luận được phụ thuộc.</div>`,
            say: "Tóm tắt mục bốn chấm sáu: chỉ cần định thức Wronskian khác không tại một điểm là đủ kết luận hệ hàm độc lập tuyến tính. Nhưng Wronskian bằng không khắp nơi thì chưa kết luận được hệ phụ thuộc." }
        ]},
        { title: "Luyện tập dạng 14", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 14</span>Chứng minh $\{e^x,e^{2x},e^{3x}\}$ ĐLTT bằng Wronskian. Vì sao hệ ở câu hỏi tr. 79 không mâu thuẫn?</div>`,
            say: "Luyện tập. Thứ nhất: chứng minh hệ e mũ x, e mũ hai x, e mũ ba x độc lập tuyến tính bằng Wronskian. Thứ hai: trả lời câu hỏi cuối giáo trình, vì sao hệ có Wronskian bằng không mà vẫn độc lập tuyến tính lại không mâu thuẫn? Em dừng lại suy nghĩ.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\det W=\begin{vmatrix}e^x&e^{2x}&e^{3x}\\e^x&2e^{2x}&3e^{3x}\\e^x&4e^{2x}&9e^{3x}\end{vmatrix}=e^{6x}\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}=2e^{6x}\neq0$ ⇒ ĐLTT.</span></div><div class="step"><b class="n">2</b><span>Tiêu chuẩn Wronskian chỉ là điều kiện <b>đủ</b>. Hệ $\sin^2x,|\sin x|\sin x,\sin x$: thử $x$ và $-x$ trong $a\sin^2x+b|\sin x|\sin x+c\sin x=0$ ⇒ $a=b=c=0$.</span></div>`,
            say: "Lời giải. Một: đưa e mũ x, e mũ hai x, e mũ ba x ra khỏi ba cột, còn lại định thức một một một, một hai ba, một bốn chín, là chuyển vị của Vandermonde của một, hai, ba, bằng hai. Định thức Wronskian bằng hai e mũ sáu x, luôn khác không, nên hệ độc lập tuyến tính. Hai: không có mâu thuẫn, vì định lý chỉ nói Wronskian khác không thì độc lập, không nói chiều ngược lại. Hệ của giáo trình độc lập tuyến tính có thể kiểm tra trực tiếp: thay x và trừ x vào đẳng thức, cộng lại suy ra a bằng không, rồi suy ra b và c bằng không." }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn mục 4 và cả chương", scenes: [
        { title: "Ôn tập", kind: "recap", steps: [
          { html: R`<table class="grid-t"><tr><th>Mục</th><th>Điều cần nhớ</th></tr><tr><td>4.1</td><td>$\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$, $A^{-1}=\frac1{\det A}\operatorname{adj}A$; khả nghịch ⇔ $\det\neq0$</td></tr><tr><td>4.2</td><td>$x_i=\det A_i/\det A$; nội suy duy nhất (Vandermonde)</td></tr><tr><td>4.3</td><td>Hạng = cấp lớn nhất của tử thức $\neq0$</td></tr><tr><td>4.4</td><td>Dấu $\det$ = hướng</td></tr><tr><td>4.5</td><td>$V=\sqrt{\det{}^tAA}$, $V(T(P))=|\det A|V(P)$</td></tr><tr><td>4.6</td><td>$\det W(x_0)\neq0$ ⇒ ĐLTT</td></tr></table>`,
            say: "Tổng ôn mục bốn. Bốn chấm một: phần phụ đại số, ma trận phụ hợp, và ma trận ngược bằng phụ hợp chia định thức; khả nghịch khi và chỉ khi định thức khác không. Bốn chấm hai: công thức Cramer x i bằng định thức A i chia định thức A, và đa thức nội suy duy nhất. Bốn chấm ba: hạng bằng cấp lớn nhất của tử thức khác không. Bốn chấm bốn: dấu của định thức cho hướng. Bốn chấm năm: thể tích bằng căn định thức Gram, và trị tuyệt đối định thức là hệ số co dãn thể tích. Bốn chấm sáu: Wronskian khác không tại một điểm thì hệ hàm độc lập tuyến tính." },
          { html: R`<div class="callout">🏁 Cả chương V: <b>hoán vị, ký số</b> → <b>định nghĩa</b> $n!$ hạng tử → <b>tính chất</b> đa tuyến tính, thay phiên, $\det AB$ → <b>cách tính</b> Gauss, khai triển, Laplace → <b>ứng dụng</b>: khả nghịch, Cramer, hạng, thể tích.</div><div class="chips"><span class="chip c1">det ≠ 0</span><span class="chip c2">⇔ khả nghịch</span><span class="chip c3">⇔ rank = n</span><span class="chip c4">⇔ cột ĐLTT</span><span class="chip c5">⇔ Ax = b có nghiệm duy nhất</span></div>`,
            say: "Nhìn lại toàn chương năm: từ hoán vị và ký số, ta định nghĩa định thức bằng n giai thừa hạng tử; rút ra các tính chất đa tuyến tính, thay phiên và định thức của tích; xây dựng các cách tính nhanh bằng khử Gauss, khai triển và Laplace; và cuối cùng là các ứng dụng. Điều quan trọng nhất cần mang theo: với ma trận vuông, định thức khác không tương đương với khả nghịch, tương đương hạng bằng n, tương đương các cột độc lập tuyến tính, tương đương hệ A x bằng b có nghiệm duy nhất với mọi b. Chúc mừng em đã hoàn thành toàn bộ học phần Đại số và Hình học giải tích một. Chúc em thi thật tốt!" }
        ]}
      ]}
    ]
  });
})();
