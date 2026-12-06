/* =========================================================
   CHƯƠNG 2 — VIDEO BÀI GIẢNG 2: CÁC PHÉP TOÁN TRÊN MA TRẬN (mục 2.1 – 2.10)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[2];
  C.videos.push({
    id: "bg2", title: "2. Các phép toán trên ma trận", icon: "✖️",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Tính toán với bảng số", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>2. Các phép toán trên ma trận</h3><div class="chips"><span class="chip c1">2.1 Cộng</span><span class="chip c1">2.2 Nhân số</span><span class="chip c2">2.3 Nhân ma trận</span><span class="chip c2">2.4 Ma trận ngược</span><span class="chip c3">2.5 Chuyển vị</span><span class="chip c3">2.6 Lũy thừa</span><span class="chip c4">2.7 Biến đổi sơ cấp</span><span class="chip c5">2.8 Bậc thang</span><span class="chip c5">2.9 Gauss – hạng</span><span class="chip c5">2.10 Dạng chuẩn</span></div>`,
            say: "Chào em, đây là bài giảng thứ hai của chương hai, cũng là bài dài nhất. Ta sẽ học mười mục nhỏ: hai chấm một cộng ma trận; hai chấm hai nhân một số với ma trận; hai chấm ba nhân ma trận, phép toán quan trọng nhất; hai chấm bốn ma trận ngược; hai chấm năm chuyển vị; hai chấm sáu lũy thừa; hai chấm bảy biến đổi sơ cấp; hai chấm tám ma trận dạng bậc thang; hai chấm chín thuật toán Gauss và hạng; và hai chấm mười định lý dạng chuẩn. Em có thể dùng mục lục để nhảy tới từng phần và học dần trong vài buổi." },
          { html: R`<div class="callout">🧭 Cách học: mỗi mục đi qua <b>ví dụ quen thuộc → khái niệm → (chứng minh) → tóm tắt → luyện tập</b>. Khi thấy đồng hồ đếm ngược, hãy dừng lại tự làm!</div>`,
            say: "Mỗi mục đều theo cùng một trình tự: một ví dụ quen thuộc, rồi khái niệm mới, chứng minh nếu giáo trình có, tóm tắt cần nhớ, và cuối cùng là bài luyện tập. Khi thấy đồng hồ đếm ngược, em hãy cầm bút tự làm trước, rồi mới bấm tiếp để xem lời giải." }
        ]}
      ]},

      /* ================= 2.1 CỘNG ================= */
      { sec: "2.1", title: "Cộng ma trận", scenes: [
        { title: "Cộng hai bảng doanh thu", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Doanh thu (triệu đồng) của 2 cửa hàng, 3 mặt hàng:<br>Tháng 1: $\begin{pmatrix}5&2&7\\3&4&1\end{pmatrix}$, Tháng 2: $\begin{pmatrix}6&1&8\\2&5&3\end{pmatrix}$ ⇒ Cả hai tháng: $\begin{pmatrix}11&3&15\\5&9&4\end{pmatrix}$.</div>`,
            say: "Ví dụ mở đầu. Hai cửa hàng bán ba mặt hàng. Doanh thu tháng một ghi trong bảng năm, hai, bảy; ba, bốn, một. Tháng hai là sáu, một, tám; hai, năm, ba. Doanh thu cả hai tháng? Em chỉ việc cộng từng ô cùng vị trí: năm cộng sáu bằng mười một, hai cộng một bằng ba, và cứ thế. Đó chính là phép cộng ma trận." }
        ]},
        { title: "Gợi nhớ: cộng vector", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương I</span>$\vec u+\vec v=(u_1+v_1,u_2+v_2,u_3+v_3)$ — cộng <b>từng tọa độ</b>. Phép cộng vector giao hoán, kết hợp, có vector không và vector đối (nhóm Abel).</div>`,
            say: "Gợi nhớ chương một: cộng hai vectơ thì cộng từng tọa độ tương ứng, và phép cộng vectơ có tính giao hoán, kết hợp, có vectơ không và vectơ đối, nên tạo thành một nhóm Abel. Ma trận chỉ là nhiều tọa độ xếp thành bảng, nên phép cộng hoàn toàn tương tự." }
        ]},
        { title: "Định nghĩa 2.1", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.1 Cộng ma trận</span>Cho $A=(a_{ij}),\ B=(b_{ij})\in Mat_K(m,n)$: $$A+B=(a_{ij}+b_{ij})\in Mat_K(m,n).$$</div><div class="box thm"><span class="lbl">Tính chất</span>(i) $A+B=B+A$; (ii) $(A+B)+C=A+(B+C)$; (iii) $A+O=O+A=A$.</div>`,
            say: "Định nghĩa hai chấm một. Với hai ma trận A, B cùng cấp m nhân n, tổng A cộng B là ma trận cùng cấp có phần tử a i j cộng b i j. Từ định nghĩa, phép cộng ma trận có ba tính chất: giao hoán, kết hợp, và ma trận không là phần tử trung hòa. Ngoài ra ma trận đối trừ A, gồm các phần tử trừ a i j, cho A cộng trừ A bằng O. Lý do rất đơn giản: các tính chất này đúng cho từng phần tử, vì phép cộng số có các tính chất đó." }
        ]},
        { title: "Tóm tắt mục 2.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.1</span>Chỉ cộng hai ma trận <b>cùng cấp</b>; cộng <b>từng vị trí</b>. $(Mat_K(m,n),+)$ là nhóm Abel.</div>`,
            say: "Tóm tắt: chỉ cộng được hai ma trận cùng cấp, và cộng từng vị trí. Tập các ma trận cùng cấp với phép cộng là một nhóm Abel, giống tập vectơ." }
        ]},
        { title: "Luyện tập mục 2.1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (dạng 1)</span>a) $\begin{pmatrix}1&-2\\0&3\end{pmatrix}+\begin{pmatrix}4&2\\-1&0\end{pmatrix}$. b) $\begin{pmatrix}1&2\end{pmatrix}+\begin{pmatrix}1\\2\end{pmatrix}$ có nghĩa không?</div>`,
            say: "Bài luyện tập. Câu a: tính tổng hai ma trận hai nhân hai trên màn hình. Câu b: cộng một ma trận dòng một, hai với một ma trận cột một, hai có nghĩa không?", wait: 20 },
          { html: R`<div class="step"><b class="n">a</b><span>$\begin{pmatrix}1+4&-2+2\\0-1&3+0\end{pmatrix}=\begin{pmatrix}5&0\\-1&3\end{pmatrix}$.</span></div><div class="step"><b class="n">b</b><span>$1\times2$ và $2\times1$ khác cấp ⇒ <b>không cộng được</b> (dù cùng chứa số 1, 2).</span></div>`,
            say: "Lời giải. Câu a: cộng từng vị trí: một cộng bốn bằng năm, trừ hai cộng hai bằng không, không trừ một bằng trừ một, ba cộng không bằng ba. Câu b: ma trận dòng cấp một nhân hai và ma trận cột cấp hai nhân một khác cấp nên không cộng được, dù chúng cùng chứa các số một và hai." }
        ]}
      ]},

      /* ================= 2.2 NHÂN SỐ ================= */
      { sec: "2.2", title: "Nhân một số với ma trận", scenes: [
        { title: "Tăng giá 10%", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Bảng giá $\begin{pmatrix}20&50\\30&40\end{pmatrix}$ (nghìn đồng). Tăng giá $10\%$ ⇒ nhân <b>mọi</b> ô với $1{,}1$: $\begin{pmatrix}22&55\\33&44\end{pmatrix}$.</div>`,
            say: "Ví dụ mở đầu. Một bảng giá hai mươi, năm mươi, ba mươi, bốn mươi nghìn đồng. Nếu cửa hàng tăng giá mười phần trăm cho tất cả mặt hàng, ta nhân mọi ô với một phẩy một, được hai mươi hai, năm mươi lăm, ba mươi ba, bốn mươi bốn. Đó là phép nhân một số với ma trận." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương I</span>$\alpha\vec v=(\alpha v_1,\alpha v_2,\alpha v_3)$; $\alpha(\beta\vec v)=(\alpha\beta)\vec v$, $(\alpha+\beta)\vec v=\alpha\vec v+\beta\vec v$, $\alpha(\vec u+\vec v)=\alpha\vec u+\alpha\vec v$.</div>`,
            say: "Gợi nhớ: nhân vectơ với số alpha thì nhân alpha vào mọi tọa độ, và có các tính chất kết hợp, phân phối quen thuộc. Ma trận cũng y như vậy." }
        ]},
        { title: "Định nghĩa 2.2", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.2 Nhân một số với ma trận</span>$A=(a_{ij})\in Mat_K(m,n)$, $\alpha\in K$: $\ \alpha A=(\alpha a_{ij})$.</div><div class="box thm"><span class="lbl">Tính chất</span>(i) $\alpha(\beta A)=(\alpha\beta)A$; (ii) $(\alpha+\beta)A=\alpha A+\beta A$; (iii) $\alpha(A+B)=\alpha A+\alpha B$.</div><div class="box ex"><span class="lbl">Ví dụ giáo trình</span>$3\begin{pmatrix}1&2&x\\0&-1&-2\end{pmatrix}-2\begin{pmatrix}1&1&y\\1&0&1\end{pmatrix}=\begin{pmatrix}1&4&3x-2y\\-2&-3&-8\end{pmatrix}$</div>`,
            say: "Định nghĩa hai chấm hai: alpha nhân A là ma trận có phần tử alpha nhân a i j. Ba tính chất: alpha nhân beta A bằng alpha beta nhân A; alpha cộng beta nhân A bằng alpha A cộng beta A; alpha nhân A cộng B bằng alpha A cộng alpha B. Ví dụ trong giáo trình: ba nhân ma trận thứ nhất trừ hai nhân ma trận thứ hai. Vị trí một ba là ba x trừ hai y; vị trí hai ba là ba nhân trừ hai trừ hai nhân một, bằng trừ tám. Cùng với phép cộng, tập ma trận thỏa đủ tám tiên đề, và ở chương ba ta sẽ gọi nó là một không gian vectơ." }
        ]},
        { title: "Tóm tắt mục 2.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.2</span>$\alpha A$: nhân $\alpha$ vào <b>mọi</b> phần tử. Đẳng thức $\alpha A+\beta B=C$ ⇒ so sánh từng vị trí ⇒ hệ phương trình.</div>`,
            say: "Tóm tắt: nhân số với ma trận là nhân vào mọi phần tử. Khi gặp đẳng thức chứa ẩn, so sánh từng vị trí để được hệ phương trình." }
        ]},
        { title: "Luyện tập mục 2.2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (dạng 1 — Bổ sung x7)</span>Tìm $x,y,z,t$: $\ 2\begin{pmatrix}x&1\\0&y\end{pmatrix}-\begin{pmatrix}1&z\\t&3\end{pmatrix}=\begin{pmatrix}5&4\\-2&1\end{pmatrix}$.</div>`,
            say: "Bài luyện tập dạng một. Tìm x, y, z, t sao cho hai nhân ma trận x, một, không, y trừ ma trận một, z, t, ba bằng ma trận năm, bốn, trừ hai, một.", wait: 35 },
          { html: R`<div class="step"><b class="n">B1</b><span>Vế trái $=\begin{pmatrix}2x-1&2-z\\-t&2y-3\end{pmatrix}$.</span></div><div class="step"><b class="n">B2</b><span>$2x-1=5\Rightarrow x=3$; $2-z=4\Rightarrow z=-2$; $-t=-2\Rightarrow t=2$; $2y-3=1\Rightarrow y=2$.</span></div><div class="ans-line">$(x,y,z,t)=(3,2,-2,2)$.</div>`,
            say: "Lời giải. Bước một: tính vế trái. Hai nhân ma trận đầu được hai x, hai, không, hai y; trừ ma trận thứ hai được hai x trừ một, hai trừ z, trừ t, hai y trừ ba. Bước hai: so sánh với vế phải. Hai x trừ một bằng năm nên x bằng ba. Hai trừ z bằng bốn nên z bằng trừ hai. Trừ t bằng trừ hai nên t bằng hai. Hai y trừ ba bằng một nên y bằng hai." }
        ]}
      ]},

      /* ================= 2.3 NHÂN MA TRẬN ================= */
      { sec: "2.3", title: "Nhân ma trận", scenes: [
        { title: "Tính tiền hóa đơn", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: hóa đơn</h3><div class="box ex">An mua 2 bút, 3 vở; Bình mua 1 bút, 4 vở. Giá: bút 5, vở 8 (nghìn đồng).<br>$\begin{pmatrix}2&3\\1&4\end{pmatrix}\begin{pmatrix}5\\8\end{pmatrix}=\begin{pmatrix}2\cdot5+3\cdot8\\1\cdot5+4\cdot8\end{pmatrix}=\begin{pmatrix}34\\37\end{pmatrix}$</div>`,
            say: "Ví dụ mở đầu về hóa đơn. An mua hai bút, ba vở; Bình mua một bút, bốn vở. Bút giá năm nghìn, vở giá tám nghìn. An phải trả hai nhân năm cộng ba nhân tám bằng ba mươi bốn nghìn; Bình trả một nhân năm cộng bốn nhân tám bằng ba mươi bảy nghìn. Ta vừa lấy mỗi dòng của bảng số lượng nhân với cột giá: nhân từng cặp rồi cộng. Đó chính là quy tắc nhân ma trận: dòng nhân cột." }
        ]},
        { title: "Gợi nhớ: tích vô hướng", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương I</span>$\langle\vec u,\vec v\rangle=u_1v_1+u_2v_2+u_3v_3$ — “nhân tương ứng rồi cộng”. Phần tử $c_{ik}$ của tích $AB$ chính là “tích vô hướng” của <b>dòng $i$ của $A$</b> với <b>cột $k$ của $B$</b>.</div>`,
            say: "Gợi nhớ chương một: tích vô hướng của hai vectơ là nhân các tọa độ tương ứng rồi cộng. Phép nhân ma trận dùng đúng ý tưởng đó: phần tử ở dòng i, cột k của tích A B là tích vô hướng của dòng i của A với cột k của B." }
        ]},
        { title: "Định nghĩa 2.3", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.3 Nhân ma trận</span>$A=(a_{ij})\in Mat_K(m,n)$, $B=(b_{jk})\in Mat_K(n,p)$: $AB=(c_{ik})\in Mat_K(m,p)$,
            $$c_{ik}=a_{i1}b_{1k}+a_{i2}b_{2k}+\cdots+a_{in}b_{nk}=\sum_{j=1}^na_{ij}b_{jk}.$$<b>Chú ý:</b> chỉ định nghĩa $AB$ khi <b>số cột của $A$ = số dòng của $B$</b>.</div><div class="big">$(m\times n)(n\times p)\to m\times p$</div>`,
            say: "Định nghĩa hai chấm ba. Cho A cấp m nhân n và B cấp n nhân p. Tích A B là ma trận cấp m nhân p có phần tử c i k bằng a i một nhân b một k cộng a i hai nhân b hai k, cộng cho đến a i n nhân b n k, viết gọn là tổng theo j của a i j b j k. Chú ý quan trọng: chỉ nhân được khi số cột của A bằng số dòng của B. Mẹo nhớ: viết cấp m nhân n, rồi n nhân p; hai số ở giữa phải bằng nhau, hai số ở ngoài cho cấp của tích." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ giáo trình</span>$\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}\begin{pmatrix}0&1\\3&4\\x&y\end{pmatrix}=\begin{pmatrix}6+3x&9+3y\\15+6x&24+6y\end{pmatrix}$<br>$\begin{pmatrix}a_1&\cdots&a_n\end{pmatrix}\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}=a_1x_1+\cdots+a_nx_n$; $\quad I_mA=A=AI_n$.</div>`,
            say: "Ví dụ trong giáo trình. Ma trận hai nhân ba nhân với ma trận ba nhân hai cho ma trận hai nhân hai. Phần tử đầu là một nhân không cộng hai nhân ba cộng ba nhân x, bằng sáu cộng ba x. Một ma trận dòng nhân một ma trận cột cho một số: a một x một cộng đến a n x n, đây chính là vế trái của một phương trình tuyến tính. Ngoài ra, nhân với ma trận đơn vị không làm thay đổi ma trận: I m nhân A bằng A, A nhân I n bằng A." },
          { html: R`<div class="box thm"><span class="lbl">Tính chất</span>(i) $A(BC)=(AB)C$; (ii) $(A+A')B=AB+A'B$; (iii) $A(B+B')=AB+AB'$; (iv) nói chung $AB\neq BA$.<br>Ví dụ: $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$: $AB=A$, $BA=O$.</div>`,
            say: "Bốn tính chất của phép nhân ma trận: một, tính kết hợp A nhân B C bằng A B nhân C; hai và ba, tính phân phối hai phía; bốn, và đây là điều mới: nói chung A B khác B A. Giáo trình cho ví dụ A bằng không, một, không, không và B bằng không, không, không, một: A B bằng A, còn B A bằng ma trận không. Ví dụ này còn cho thấy tích hai ma trận khác không có thể bằng không." }
        ]},
        { title: "Chứng minh tính kết hợp", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh (i)</span>$A=(a_{ij})$, $B=(b_{jk})$, $C=(c_{kl})$. So sánh $A(BC)=(d_{il})$ và $(AB)C=(d'_{il})$:
            $$d_{il}=\sum_ja_{ij}\Big(\sum_kb_{jk}c_{kl}\Big)=\sum_j\sum_ka_{ij}b_{jk}c_{kl},\qquad d'_{il}=\sum_k\Big(\sum_ja_{ij}b_{jk}\Big)c_{kl}=\sum_k\sum_ja_{ij}b_{jk}c_{kl}.$$
            Hai tổng hữu hạn đổi thứ tự được ⇒ $d_{il}=d'_{il}$. $\square$</div>`,
            say: "Chứng minh tính kết hợp như trong giáo trình. Gọi phần tử của A B C theo cách nhóm thứ nhất là d i l, theo cách nhóm thứ hai là d phẩy i l. Viết theo định nghĩa: d i l là tổng theo j của a i j nhân với tổng theo k của b j k c k l, phân phối ra thành tổng kép theo j và k của a i j b j k c k l. Còn d phẩy i l là tổng theo k của tổng theo j của a i j b j k, nhân c k l, cũng là tổng kép của đúng các số hạng đó nhưng cộng theo thứ tự khác. Tổng hữu hạn thì đổi thứ tự cộng được, nên hai kết quả bằng nhau. Tính phân phối chứng minh tương tự, còn tính chất bốn chỉ cần một phản ví dụ." }
        ]},
        { title: "Tóm tắt mục 2.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.3</span><ul><li>Nhân được ⇔ cột trái = dòng phải; cấp tích = “hai số ngoài”.</li><li>$c_{ik}$ = dòng $i$ × cột $k$.</li><li>Kết hợp, phân phối ✔; giao hoán ✘; có ước của 0 ($AB=O$ mà $A,B\neq O$); không giản ước được.</li><li>Dòng $i$ của $AB$ = (dòng $i$ của $A$)$B$; cột $k$ của $AB$ = $A$(cột $k$ của $B$).</li></ul></div>`,
            say: "Tóm tắt mục hai chấm ba. Nhân được khi số cột bên trái bằng số dòng bên phải; cấp của tích là hai số ở ngoài. Phần tử c i k là dòng i nhân cột k. Phép nhân có tính kết hợp, phân phối, nhưng không giao hoán, có ước của không, và không được giản ước. Thêm một nhận xét rất hữu ích: dòng i của A B bằng dòng i của A nhân B, cột k của A B bằng A nhân cột k của B." }
        ]},
        { title: "Luyện tập mục 2.3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 1 — Giáo trình (một phần)</span>$A=\begin{pmatrix}2&3\\1&4\end{pmatrix}$, $B=\begin{pmatrix}1&2\\1&4\end{pmatrix}$, $u=\begin{pmatrix}1\\3\end{pmatrix}$, $v=\begin{pmatrix}2&4\end{pmatrix}$, $C\in Mat(4,2)$, $D\in Mat(4,4)$. Tính $AB$, $BA$, $uv$, $vu$. Tích $CD$ có nghĩa không?</div>`,
            say: "Bài luyện tập là một phần của bài một trong giáo trình. Cho A bằng hai, ba, một, bốn; B bằng một, hai, một, bốn; u là cột một, ba; v là dòng hai, bốn. Tính A B, B A, u v, v u. Ngoài ra C có cấp bốn nhân hai, D có cấp bốn nhân bốn; hỏi tích C D có nghĩa không?", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$AB=\begin{pmatrix}2+3&4+12\\1+4&2+16\end{pmatrix}=\begin{pmatrix}5&16\\5&18\end{pmatrix}$; $\ BA=\begin{pmatrix}2+2&3+8\\2+4&3+16\end{pmatrix}=\begin{pmatrix}4&11\\6&19\end{pmatrix}\neq AB$.</span></div><div class="step"><b class="n">2</b><span>$uv$: $(2\times1)(1\times2)\to2\times2$: $\begin{pmatrix}2&4\\6&12\end{pmatrix}$; $\ vu$: $(1\times2)(2\times1)\to1\times1$: $(2+12)=(14)$.</span></div><div class="step"><b class="n">3</b><span>$CD$: $(4\times2)(4\times4)$, $2\neq4$ ⇒ <b>không xác định</b>. (Còn $DC$ thì xác định, cấp $4\times2$.)</span></div>`,
            say: "Lời giải. Một: A B có phần tử đầu là hai nhân một cộng ba nhân một bằng năm; phần tử một hai là hai nhân hai cộng ba nhân bốn bằng mười sáu; dòng hai là năm và mười tám. B A lại bằng bốn, mười một, sáu, mười chín, khác A B. Hai: u v là cột nhân dòng, cấp hai nhân hai, bằng hai, bốn, sáu, mười hai. Còn v u là dòng nhân cột, cấp một nhân một, bằng hai cộng mười hai bằng mười bốn. Thấy chưa, đổi thứ tự là đổi cả cấp của kết quả. Ba: C có hai cột, D có bốn dòng, hai khác bốn nên C D không xác định; nhưng D C thì nhân được và có cấp bốn nhân hai." },
          { html: R`<div class="box q"><span class="lbl">Bài 2 — Giáo trình</span>Trong $Mat_K(2)$ tìm ví dụ: a) $A\neq O$, $A^2=O$; b) $A\neq I$, $A^2=I$; c) $B\neq C$ mà $AB=AC$.</div>`,
            say: "Bài luyện tập thứ hai là bài hai trong giáo trình, thuộc dạng ba: tìm phản ví dụ. Câu a: ma trận khác không có bình phương bằng không. Câu b: ma trận khác I có bình phương bằng I. Câu c: B khác C mà A B bằng A C. Gợi ý: thử các ma trận có nhiều số không.", wait: 45 },
          { html: R`<div class="step"><b class="n">a</b><span>$\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=O$.</span></div><div class="step"><b class="n">b</b><span>$\begin{pmatrix}0&1\\1&0\end{pmatrix}^2=I$ (đổi chỗ hai lần thì về như cũ).</span></div><div class="step"><b class="n">c</b><span>$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $B=I$, $C=\begin{pmatrix}1&0\\0&2\end{pmatrix}$: $AB=AC=A$.</span></div>`,
            say: "Lời giải. Câu a: ma trận không, một, không, không có bình phương bằng không. Câu b: ma trận đổi chỗ không, một, một, không; nhân với chính nó là đổi chỗ hai lần, trở về ma trận đơn vị. Câu c: lấy A bằng một, không, không, không. Ma trận này xóa dòng hai của bất cứ ma trận nào đứng sau nó. Nên với B bằng I và C bằng một, không, không, hai, ta có A B bằng A C bằng A, nhưng B khác C. Bài học: không được giản ước A ở hai vế." }
        ]}
      ]},

      /* ================= 2.4 MA TRẬN NGƯỢC ================= */
      { sec: "2.4", title: "Ma trận ngược", scenes: [
        { title: "Phép “chia” cho ma trận?", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Với số: $3x=6$ ⇒ nhân hai vế với $3^{-1}=\frac13$ ⇒ $x=2$.<br>Với ma trận: $\begin{pmatrix}2&1\\3&2\end{pmatrix}X=B$ ⇒ cần một ma trận $A^{-1}$ để “nhân hai vế”.</div>`,
            say: "Ví dụ mở đầu. Giải phương trình ba x bằng sáu, em nhân hai vế với nghịch đảo của ba là một phần ba, được x bằng hai. Với ma trận, nếu A nhân X bằng B, ta cũng muốn nhân hai vế với một ma trận nghịch đảo của A. Nhưng ma trận nào có nghịch đảo, và vì phép nhân không giao hoán, ta phải nhân bên nào?" }
        ]},
        { title: "Gợi nhớ: phần tử khả nghịch", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương 0</span>Trong vành, phần tử $a$ <b>khả nghịch</b> nếu có $b$ với $ab=ba=1$. Trong $\mathbb Z$ chỉ $\pm1$ khả nghịch; trong trường $\mathbb R$ mọi số $\neq0$ khả nghịch. $Mat_K(n)$ là một vành <b>không giao hoán</b> — nên đòi hỏi cả $XA=I$ lẫn $AX=I$.</div>`,
            say: "Gợi nhớ chương không: trong một vành, phần tử a khả nghịch nếu có b sao cho a b bằng b a bằng một. Trong tập số nguyên chỉ có một và trừ một khả nghịch, còn trong trường số thực mọi số khác không đều khả nghịch. Tập ma trận vuông cấp n với phép cộng và nhân là một vành không giao hoán, vì vậy định nghĩa khả nghịch đòi hỏi cả hai phía." }
        ]},
        { title: "Định nghĩa 2.4", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.4 Ma trận ngược</span>$A\in Mat_K(n)$ <b>khả nghịch</b> nếu tồn tại $X\in Mat_K(n)$: $XA=AX=I_n$. $X$ <b>duy nhất</b>, gọi là ma trận ngược $A^{-1}$. $Gl_K(n)$: tập các ma trận vuông cấp $n$ khả nghịch.</div><div class="box"><span class="lbl">Vì sao duy nhất?</span>Nếu $X,Y$ đều thỏa thì $X=XI=X(AY)=(XA)Y=IY=Y$.</div>`,
            say: "Định nghĩa hai chấm bốn. Ma trận vuông A gọi là khả nghịch nếu tồn tại X vuông cùng cấp sao cho X A bằng A X bằng I n. Khi đó X là duy nhất, gọi là ma trận ngược của A, ký hiệu A mũ trừ một. Vì sao duy nhất? Giả sử X và Y đều thỏa. Khi đó X bằng X nhân I, bằng X nhân A Y, nhờ kết hợp bằng X A nhân Y, bằng I nhân Y, bằng Y. Tập các ma trận vuông cấp n khả nghịch ký hiệu là G l K của n." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ giáo trình</span>$A=\begin{pmatrix}2&1\\3&2\end{pmatrix}$: giải $AX=I_2$ ⇒ $A^{-1}=\begin{pmatrix}2&-1\\-3&2\end{pmatrix}$. Thử: $\begin{pmatrix}2&1\\3&2\end{pmatrix}\begin{pmatrix}2&-1\\-3&2\end{pmatrix}=\begin{pmatrix}4-3&-2+2\\6-6&-3+4\end{pmatrix}=I$.<br>Không khả nghịch: $O$, $\begin{pmatrix}1&1\\2&2\end{pmatrix}$.</div>`,
            say: "Ví dụ giáo trình: ma trận hai, một, ba, hai có ma trận ngược hai, trừ một, trừ ba, hai. Nhân thử: dòng một nhân cột một bằng bốn trừ ba bằng một, dòng một nhân cột hai bằng trừ hai cộng hai bằng không, và cứ thế ra ma trận đơn vị. Ma trận không và ma trận một, một, hai, hai thì không khả nghịch. Ví dụ ma trận một một hai hai: dòng hai gấp đôi dòng một, nên dòng hai của A X luôn gấp đôi dòng một, không thể bằng I." }
        ]},
        { title: "Chứng minh tính chất", kind: "proof", steps: [
          { html: R`<div class="box thm"><span class="lbl">Tính chất</span>$A,B\in Gl_K(n)$ ⇒ $A^{-1},B^{-1},AB\in Gl_K(n)$ và (i) $(A^{-1})^{-1}=A$; (ii) $(AB)^{-1}=B^{-1}A^{-1}$.</div><div class="box pf"><span class="lbl">Chứng minh (giáo trình)</span>(i) $AA^{-1}=A^{-1}A=I$ ⇒ $A^{-1}$ có ma trận ngược là $A$.<br>(ii) $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I$; tương tự $(B^{-1}A^{-1})(AB)=I$. $\square$</div>`,
            say: "Tính chất và chứng minh trong giáo trình. Nếu A, B khả nghịch thì A nghịch đảo, B nghịch đảo và A B cũng khả nghịch, với một: nghịch đảo của A nghịch đảo là A, vì đẳng thức A A trừ một bằng A trừ một A bằng I đọc theo chiều ngược lại nói rằng A là nghịch đảo của A trừ một. Hai: nghịch đảo của A B bằng B trừ một A trừ một. Chứng minh: nhân A B với B trừ một A trừ một, nhờ tính kết hợp gom B B trừ một ở giữa thành I, còn lại A A trừ một bằng I. Nhân theo thứ tự ngược lại cũng được I. Em nhớ hình ảnh mặc áo: mặc sơ mi rồi áo khoác, thì cởi áo khoác trước." }
        ]},
        { title: "Tóm tắt mục 2.4", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.4</span>$A^{-1}$: $AA^{-1}=A^{-1}A=I$, duy nhất. $(AB)^{-1}=B^{-1}A^{-1}$. Cấp 2: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (Bài 18). Không có phép chia: $AX=B\Rightarrow X=A^{-1}B$.</div>`,
            say: "Tóm tắt: ma trận ngược thỏa hai đẳng thức và là duy nhất. Nghịch đảo của tích đảo thứ tự. Với cấp hai có công thức nhanh: đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia cho a d trừ b c; ta sẽ chứng minh ở bài mười tám. Và không có phép chia ma trận: A X bằng B thì X bằng A trừ một nhân B, nhân bên trái." }
        ]},
        { title: "Luyện tập mục 2.4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 14 và Bài 16 — Giáo trình</span>a) $P,Q,R$ khả nghịch, $PQR=I$. Biểu diễn $Q^{-1}$ qua $P,R$.<br>b) $A^k=O$. Chứng minh $(I-A)^{-1}=I+A+\cdots+A^{k-1}$.</div>`,
            say: "Bài luyện tập dạng năm, gồm bài mười bốn và bài mười sáu. Câu a: P, Q, R khả nghịch và P Q R bằng I; hãy biểu diễn Q nghịch đảo qua P và R. Câu b: A mũ k bằng không; chứng minh nghịch đảo của I trừ A bằng I cộng A cộng đến A mũ k trừ một.", wait: 50 },
          { html: R`<div class="step"><b class="n">a</b><span>Nhân trái với $P^{-1}$: $QR=P^{-1}$; nhân phải với $P$: $QRP=I$ ⇒ $Q^{-1}=RP$.</span></div><div class="step"><b class="n">b</b><span>$(I-A)(I+A+\cdots+A^{k-1})=I+A+\cdots+A^{k-1}-A-\cdots-A^k=I-A^k=I$; nhân phía kia cũng vậy ⇒ đpcm.</span></div>`,
            say: "Lời giải. Câu a: nhân bên trái hai vế với P trừ một được Q R bằng P trừ một. Nhân bên phải với P được Q R P bằng I. Vậy Q nghịch đảo bằng R P. Câu b: nhân I trừ A với tổng I cộng A cộng đến A mũ k trừ một. Phân phối ra, các số hạng A, A bình phương, đến A mũ k trừ một xuất hiện một lần dấu cộng và một lần dấu trừ nên triệt tiêu, còn lại I trừ A mũ k, mà A mũ k bằng không nên bằng I. Đây chính là hằng đẳng thức cấp số nhân một trừ q mũ k ở lớp mười một." }
        ]}
      ]},

      /* ================= 2.5 CHUYỂN VỊ ================= */
      { sec: "2.5", title: "Phép chuyển vị ma trận", scenes: [
        { title: "Xoay bảng", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Bảng điểm (dòng = học sinh, cột = môn) ⟶ thầy cô muốn xem theo môn (dòng = môn, cột = học sinh): $\begin{pmatrix}8&7&9\\6&9&8\end{pmatrix}\longrightarrow\begin{pmatrix}8&6\\7&9\\9&8\end{pmatrix}$.</div>`,
            say: "Ví dụ mở đầu. Bảng điểm có dòng là học sinh, cột là môn học. Nếu thầy cô muốn xem theo môn, tức dòng là môn, cột là học sinh, thì phải đổi dòng thành cột. Trong Excel đó là chức năng Transpose, trong toán học là phép chuyển vị." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 1.1</span>Vector có thể viết dạng <b>dòng</b> $(x_1\ \cdots\ x_n)$ hoặc dạng <b>cột</b>. Chuyển vị chuyển qua lại giữa hai cách viết: $\,{}^tx$.</div>`,
            say: "Gợi nhớ mục một chấm một: một vectơ có thể viết thành ma trận dòng hoặc ma trận cột. Phép chuyển vị chuyển qua lại giữa hai cách viết đó. Giáo trình đã dùng ký hiệu t e i cho dòng đơn vị ở mục hai chấm ba." }
        ]},
        { title: "Định nghĩa 2.5", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.5 Chuyển vị</span>$A=(a_{ij})\in Mat_K(m,n)$ ⇒ $\,{}^tA=({}^ta_{ji})\in Mat_K(n,m)$, $\,{}^ta_{ji}=a_{ij}$: <b>dòng của $A$ thành cột của $\,{}^tA$</b>.<br>Ví dụ: $\,{}^t\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$.</div><div class="box thm"><span class="lbl">Tính chất</span>(i) $\,{}^t(A+B)={}^tA+{}^tB$; (ii) $\,{}^t(\alpha A)=\alpha\,{}^tA$; (iii) $\,{}^t(AC)={}^tC\,{}^tA$; (iv) $\,{}^t(D^{-1})=({}^tD)^{-1}$.</div>`,
            say: "Định nghĩa hai chấm năm. Ma trận chuyển vị của A cấp m nhân n là ma trận t A cấp n nhân m có phần tử ở vị trí j i bằng a i j: dòng của A thành cột của t A. Ví dụ ma trận một, hai, ba; bốn, năm, sáu chuyển vị thành ba dòng một, bốn; hai, năm; ba, sáu. Bốn tính chất: chuyển vị của tổng bằng tổng các chuyển vị; chuyển vị của alpha A bằng alpha nhân chuyển vị; chuyển vị của tích A C bằng t C nhân t A, đảo thứ tự; và chuyển vị của nghịch đảo bằng nghịch đảo của chuyển vị." }
        ]},
        { title: "Chứng minh (iii) và (iv)", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh</span>(iii) Phần tử $(k,i)$ của $\,{}^t(AC)$ = phần tử $(i,k)$ của $AC$ $=\sum_ja_{ij}c_{jk}=\sum_j({}^tC)_{kj}({}^tA)_{ji}$ = phần tử $(k,i)$ của $\,{}^tC\,{}^tA$.<br>(iv) (giáo trình) Từ (iii): $\,{}^tD\,{}^t(D^{-1})={}^t(D^{-1}D)={}^tI_n=I_n$; tương tự $\,{}^t(D^{-1})\,{}^tD=I_n$ ⇒ $\,{}^t(D^{-1})$ là ma trận ngược của $\,{}^tD$. $\square$</div>`,
            say: "Chứng minh. Giáo trình nói ba tính chất đầu dễ kiểm chứng; ta kiểm tính chất ba: phần tử k i của chuyển vị A C bằng phần tử i k của A C, bằng tổng theo j của a i j c j k. Viết lại thành tổng theo j của phần tử k j của t C nhân phần tử j i của t A, đó đúng là phần tử k i của t C nhân t A. Tính chất bốn, chứng minh trong giáo trình: dùng tính chất ba, t D nhân chuyển vị của D trừ một bằng chuyển vị của D trừ một nhân D, tức chuyển vị của I, bằng I. Tương tự ở phía kia. Vậy chuyển vị của D trừ một chính là nghịch đảo của t D." }
        ]},
        { title: "Tóm tắt mục 2.5", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.5</span>Chuyển vị = lật qua đường chéo; cấp $m\times n\to n\times m$. $\,{}^t(AC)={}^tC\,{}^tA$ (<b>đảo thứ tự</b>), $\,{}^t(D^{-1})=({}^tD)^{-1}$, $\,{}^t({}^tA)=A$.</div>`,
            say: "Tóm tắt: chuyển vị là lật bảng qua đường chéo chính, cấp m nhân n thành n nhân m. Chuyển vị của tích đảo thứ tự, giống như nghịch đảo của tích. Chuyển vị và nghịch đảo đổi chỗ cho nhau được. Và chuyển vị hai lần thì về như cũ." }
        ]},
        { title: "Luyện tập mục 2.5", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (dạng 6)</span>a) Với $A,B$ của Bài 1, tính $\,{}^t(A+B)$. b) Chứng minh $A+{}^tA$ và $A\,{}^tA$ là ma trận đối xứng ($\,{}^tM=M$).</div>`,
            say: "Bài luyện tập dạng sáu. Câu a: với A và B của bài một, tính chuyển vị của A cộng B. Câu b: chứng minh với mọi ma trận vuông A, A cộng t A và A nhân t A là các ma trận đối xứng, nghĩa là bằng chuyển vị của chính nó.", wait: 40 },
          { html: R`<div class="step"><b class="n">a</b><span>$A+B=\begin{pmatrix}3&5\\2&8\end{pmatrix}$ ⇒ $\,{}^t(A+B)=\begin{pmatrix}3&2\\5&8\end{pmatrix}$.</span></div><div class="step"><b class="n">b</b><span>$\,{}^t(A+{}^tA)={}^tA+A$ ✔; $\ {}^t(A\,{}^tA)={}^t({}^tA)\,{}^tA=A\,{}^tA$ ✔ (tính chất i, iii).</span></div>`,
            say: "Lời giải. Câu a: A cộng B bằng ba, năm, hai, tám; chuyển vị bằng ba, hai, năm, tám. Câu b: chuyển vị của A cộng t A bằng t A cộng chuyển vị của t A, tức t A cộng A, đúng bằng chính nó. Chuyển vị của A nhân t A, theo tính chất ba đảo thứ tự, bằng chuyển vị của t A nhân t A, tức A nhân t A. Vậy cả hai đều đối xứng." }
        ]}
      ]},

      /* ================= 2.6 LŨY THỪA ================= */
      { sec: "2.6", title: "Lũy thừa ma trận", scenes: [
        { title: "Quay nhiều lần", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Kim giây quay mỗi lần $6^\circ$. Quay $10$ lần = quay $60^\circ$. Với ma trận quay $R(\varphi)$: $R(\varphi)^{10}=R(10\varphi)$.</div>`,
            say: "Ví dụ mở đầu. Kim giây đồng hồ mỗi giây quay sáu độ. Quay mười lần liên tiếp thì được sáu mươi độ. Trong mặt phẳng, phép quay góc phi được cho bởi một ma trận hai nhân hai. Làm phép quay mười lần chính là lấy lũy thừa mười của ma trận đó." }
        ]},
        { title: "Gợi nhớ Moivre", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương 0</span>Công thức Moivre: $(\cos\varphi+i\sin\varphi)^k=\cos k\varphi+i\sin k\varphi$ — nhân số phức có modul 1 là quay.</div>`,
            say: "Gợi nhớ chương không: công thức Moivre, cos phi cộng i sin phi mũ k bằng cos k phi cộng i sin k phi. Nhân với số phức có modul một là quay một góc. Ma trận quay là phiên bản ma trận của điều này." }
        ]},
        { title: "Định nghĩa 2.6", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.6 Lũy thừa</span>$A$ vuông cấp $n$, $k\in\mathbb N$: $A^0=I_n$, $A^1=A$, $A^k=\underbrace{AA\cdots A}_{k}$.</div><div class="box ex"><span class="lbl">Ví dụ giáo trình (quy nạp)</span>$\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}^k=\begin{pmatrix}\cos k\varphi&-\sin k\varphi\\\sin k\varphi&\cos k\varphi\end{pmatrix}$, $\ \operatorname{diag}(\lambda_1,\dots,\lambda_n)^k=\operatorname{diag}(\lambda_1^k,\dots,\lambda_n^k)$.</div><div class="callout">Kỹ thuật: tính $A^2,A^3$ ⇒ đoán ⇒ quy nạp $A^{k+1}=A^kA$. Hoặc tách $A=\lambda I+N$ với $N^p=O$ rồi dùng Newton.</div>`,
            say: "Định nghĩa hai chấm sáu: với A vuông, A mũ không bằng I, A mũ một bằng A, A mũ k là tích k lần A. Nhờ tính kết hợp, cách nhóm không quan trọng. Giáo trình cho hai công thức chứng minh bằng quy nạp: ma trận quay góc phi mũ k là ma trận quay góc k phi; và ma trận đường chéo mũ k thì nâng lũy thừa từng phần tử trên đường chéo. Kỹ thuật chung để tính A mũ n: tính vài lũy thừa đầu, đoán công thức, rồi chứng minh quy nạp. Hoặc tách A thành lambda I cộng N với N lũy thừa nào đó bằng không, rồi dùng nhị thức Newton, được phép vì lambda I giao hoán với mọi ma trận." }
        ]},
        { title: "Tóm tắt mục 2.6", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.6</span>$A^0=I$; $A^jA^k=A^{j+k}$. Nhưng $(AB)^k\neq A^kB^k$ khi $AB\neq BA$. $\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}^n=\begin{pmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{pmatrix}$, $\begin{pmatrix}1&1\\1&1\end{pmatrix}^n=2^{n-1}\begin{pmatrix}1&1\\1&1\end{pmatrix}$.</div>`,
            say: "Tóm tắt: A mũ không bằng I, A mũ j nhân A mũ k bằng A mũ j cộng k. Nhưng A B mũ k khác A mũ k B mũ k khi A B khác B A. Hai công thức hay dùng: ma trận lambda, một, không, lambda mũ n có góc trên phải là n lambda mũ n trừ một; ma trận toàn số một cấp hai mũ n bằng hai mũ n trừ một nhân chính nó." }
        ]},
        { title: "Luyện tập mục 2.6", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 5 — Giáo trình</span>$A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $B=\begin{pmatrix}0&1\\-1&-1\end{pmatrix}$. Chứng minh $A^4=I$, $B^3=I$ nhưng $(AB)^{12}\neq I$. Giải thích.</div>`,
            say: "Bài luyện tập là bài năm trong giáo trình, dạng bốn. Cho A bằng không, một, trừ một, không và B bằng không, một, trừ một, trừ một. Chứng minh A mũ bốn bằng I, B mũ ba bằng I, nhưng A B mũ mười hai khác I. Giải thích tại sao. Em hãy dừng lại tính A bình phương, B bình phương và A B.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$A^2=-I$ ⇒ $A^4=I$. $\ B^2=\begin{pmatrix}-1&-1\\1&0\end{pmatrix}$, $B^3=B^2B=I$.</span></div><div class="step"><b class="n">2</b><span>$AB=\begin{pmatrix}-1&-1\\0&-1\end{pmatrix}=-\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ⇒ $(AB)^{12}=\begin{pmatrix}1&12\\0&1\end{pmatrix}\neq I$.</span></div><div class="step"><b class="n">3</b><span>Nếu giao hoán thì $(AB)^{12}=A^{12}B^{12}=I$. Nhưng $BA=\begin{pmatrix}-1&0\\1&-1\end{pmatrix}\neq AB$.</span></div>`,
            say: "Lời giải. Một: A bình phương bằng trừ I, nên A mũ bốn bằng trừ I bình phương bằng I. B bình phương bằng trừ một, trừ một, một, không, nhân thêm B được I. Hai: A B bằng trừ một, trừ một, không, trừ một, tức trừ của ma trận một, một, không, một. Lũy thừa mười hai của ma trận một, một, không, một là một, mười hai, không, một, theo công thức vừa học. Dấu trừ mũ mười hai thành dương. Vậy A B mũ mười hai khác I. Ba: nếu A, B giao hoán thì A B mũ mười hai bằng A mũ mười hai nhân B mũ mười hai bằng I. Nhưng B A khác A B, nên không thể gom như vậy." }
        ]}
      ]},

      /* ================= 2.7 BIẾN ĐỔI SƠ CẤP ================= */
      { sec: "2.7", title: "Biến đổi sơ cấp trên ma trận", scenes: [
        { title: "Ba thao tác khi giải hệ", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Giải hệ lớp 10, em thường: ① <b>đổi chỗ</b> hai phương trình; ② <b>nhân</b> một phương trình với một số khác 0; ③ <b>cộng</b> vào một phương trình bội của phương trình khác. Làm trên bảng hệ số ⇒ ba <b>biến đổi sơ cấp</b>.</div>`,
            say: "Ví dụ mở đầu. Khi giải hệ phương trình ở lớp mười, em thường làm ba thao tác: đổi chỗ hai phương trình cho tiện; nhân một phương trình với một số khác không; và cộng vào một phương trình một bội của phương trình khác để khử ẩn. Làm ba thao tác đó trên các dòng của bảng hệ số, ta được ba biến đổi sơ cấp." }
        ]},
        { title: "Gợi nhớ: dòng của tích", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.3</span>Dòng $i$ của $AB$ = (dòng $i$ của $A$)$\cdot B$; cột $k$ của $AB$ = $A\cdot$(cột $k$ của $B$). Nhân trái tác động lên <b>dòng</b>, nhân phải tác động lên <b>cột</b>.</div>`,
            say: "Gợi nhớ nhận xét ở mục hai chấm ba: dòng i của A B bằng dòng i của A nhân B, cột k của A B bằng A nhân cột k của B. Nói cách khác, nhân bên trái tác động lên các dòng, nhân bên phải tác động lên các cột. Nhận xét này là chìa khóa của mục hôm nay." }
        ]},
        { title: "Định nghĩa và mệnh đề 2.7", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.7 Biến đổi sơ cấp</span><b>1.</b> $D_i\leftrightarrow D_j$ (đổi chỗ hai dòng); <b>2.</b> $\alpha D_i$, $\alpha\neq0$; <b>3.</b> $D_i+\alpha D_j$ ($i\neq j$). Tương tự trên cột: $C_i\leftrightarrow C_j$, $\alpha C_i$, $C_i+\alpha C_j$.<br>$A\to B$ (<b>tương đương sơ cấp</b>): $B$ nhận từ $A$ qua hữu hạn biến đổi sơ cấp.</div>`,
            say: "Mục hai chấm bảy. Ba biến đổi sơ cấp trên dòng: biến đổi một, đổi chỗ dòng i và dòng j, ký hiệu D i mũi tên hai chiều D j; biến đổi hai, nhân dòng i với số alpha khác không; biến đổi ba, cộng vào dòng i alpha lần dòng j khác. Tương tự với cột, ký hiệu C. Ta nói B tương đương sơ cấp với A nếu B nhận được từ A qua hữu hạn biến đổi sơ cấp." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề</span>$A\in Mat_K(m,n)$. (i) $d$ biến đổi dòng ⇒ $d(A)=d(I_m)A$. (ii) $c$ biến đổi cột ⇒ $c(A)=A\,c(I_n)$.<br><b>Ma trận sơ cấp</b>: nhận từ $I$ bằng một biến đổi sơ cấp.</div><div class="box ex">$\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&a&b&c\\2&d&e&f\\3&g&h&i\end{pmatrix}=\begin{pmatrix}2&d&e&f\\1&a&b&c\\3&g&h&i\end{pmatrix}$ ($D_1\leftrightarrow D_2$)</div>`,
            say: "Mệnh đề quan trọng: nếu d là một biến đổi sơ cấp trên dòng thì d của A bằng d của I m nhân A, nhân bên trái. Nếu c là biến đổi trên cột thì c của A bằng A nhân c của I n, nhân bên phải. Ma trận d của I, tức ma trận đơn vị đã chịu một biến đổi sơ cấp, gọi là ma trận sơ cấp. Ví dụ trên màn hình: ma trận đơn vị đổi chỗ hai dòng đầu, nhân bên trái một ma trận ba dòng thì đổi chỗ hai dòng đầu của ma trận đó." }
        ]},
        { title: "Vì sao mệnh đề đúng?", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Giải thích (từ Nhận xét trang 32)</span>Dòng $i$ của $EA$ = (dòng $i$ của $E$)$\cdot A$. Nếu $E=d(I)$ với $d=D_i+\alpha D_j$ thì dòng $i$ của $E$ là $e_i+\alpha e_j$ (dạng dòng), nên dòng $i$ của $EA$ là $(e_i+\alpha e_j)A$ = dòng $i$ của $A$ + $\alpha\cdot$ dòng $j$ của $A$; các dòng khác của $E$ là $e_k$ ⇒ giữ nguyên dòng $k$ của $A$. Hai loại biến đổi kia tương tự. Biến đổi cột: chuyển vị cả hai vế. $\square$</div>`,
            say: "Vì sao mệnh đề đúng? Dùng nhận xét ở trang ba mươi hai: dòng i của E A bằng dòng i của E nhân A. Giả sử E là ma trận đơn vị sau phép cộng alpha lần dòng j vào dòng i. Dòng i của E là dòng đơn vị e i cộng alpha e j, nhân với A cho dòng i của A cộng alpha lần dòng j của A. Các dòng khác của E là dòng đơn vị e k, nhân với A cho đúng dòng k của A, giữ nguyên. Hai loại biến đổi còn lại kiểm tra tương tự. Với biến đổi cột, chỉ việc lấy chuyển vị cả hai vế, dòng thành cột và nhân trái thành nhân phải." }
        ]},
        { title: "Tóm tắt mục 2.7", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.7</span>3 biến đổi: đổi chỗ, nhân $\alpha\neq0$, cộng bội. Dòng ↔ nhân <b>trái</b>; cột ↔ nhân <b>phải</b>. Ma trận sơ cấp khả nghịch: ngược của $D_i\leftrightarrow D_j$ là chính nó, của $\alpha D_i$ là $\frac1\alpha D_i$, của $D_i+\alpha D_j$ là $D_i-\alpha D_j$ (Bài 13).</div>`,
            say: "Tóm tắt: ba biến đổi sơ cấp là đổi chỗ, nhân với số khác không, và cộng bội của dòng khác. Biến đổi dòng ứng với nhân bên trái, biến đổi cột ứng với nhân bên phải. Mọi ma trận sơ cấp đều khả nghịch, và ma trận ngược ứng với phép biến đổi ngược: đổi chỗ lần nữa, chia cho alpha, hoặc trừ đi alpha lần." }
        ]},
        { title: "Luyện tập mục 2.7", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (dạng 7)</span>a) Viết ma trận sơ cấp cấp 3 của $D_2-2D_1$ và ma trận ngược. b) (Bài 20) $A=\begin{pmatrix}1&b\\c&d\end{pmatrix}$, $d-bc\neq0$: đưa $A$ về $I$ bằng biến đổi dòng.</div>`,
            say: "Bài luyện tập dạng bảy. Câu a: viết ma trận sơ cấp cấp ba ứng với phép trừ hai lần dòng một khỏi dòng hai, và ma trận ngược của nó. Câu b, bài hai mươi: cho A bằng một, b, c, d với d trừ b c khác không; hãy đưa A về ma trận đơn vị bằng các biến đổi dòng.", wait: 50 },
          { html: R`<div class="step"><b class="n">a</b><span>$E=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}$, $E^{-1}=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}$ ($D_2+2D_1$).</span></div><div class="step"><b class="n">b</b><span>$D_2-cD_1$: $\begin{pmatrix}1&b\\0&d-bc\end{pmatrix}$; $\frac1{d-bc}D_2$: $\begin{pmatrix}1&b\\0&1\end{pmatrix}$; $D_1-bD_2$: $I$.</span></div>`,
            say: "Lời giải. Câu a: làm phép trừ hai lần dòng một khỏi dòng hai trên ma trận đơn vị, dòng hai thành trừ hai, một, không. Phép ngược là cộng lại hai lần dòng một, nên ma trận ngược có số hai ở vị trí đó. Câu b: trừ c lần dòng một khỏi dòng hai, dòng hai thành không, d trừ b c. Vì d trừ b c khác không, ta được phép chia dòng hai cho nó, được không, một. Cuối cùng trừ b lần dòng hai khỏi dòng một, được ma trận đơn vị. Chú ý giả thiết d trừ b c khác không dùng đúng ở bước chia." }
        ]}
      ]},

      /* ================= 2.8 BẬC THANG ================= */
      { sec: "2.8", title: "Ma trận dạng bậc thang", scenes: [
        { title: "Cầu thang", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">$\begin{pmatrix}\mathbf{2}&1&3&0\\0&0&\mathbf{5}&1\\0&0&0&\mathbf{4}\\0&0&0&0\end{pmatrix}$ — kẻ đường gấp khúc dưới các số in đậm: giống một <b>cầu thang</b> đi xuống bên phải.</div>`,
            say: "Ví dụ mở đầu. Nhìn ma trận trên màn hình. Mỗi dòng có một số khác không đầu tiên, in đậm: hai ở cột một, năm ở cột ba, bốn ở cột bốn, còn dòng cuối toàn không. Nếu kẻ một đường gấp khúc ngay dưới các số in đậm, em thấy một chiếc cầu thang đi xuống từ trái sang phải. Ma trận có hình dạng như vậy gọi là ma trận dạng bậc thang." }
        ]},
        { title: "Gợi nhớ: tam giác trên", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 1.2</span>Tam giác trên: $a_{ij}=0$ khi $i>j$. Dạng bậc thang là <b>mở rộng</b> của tam giác trên cho ma trận bất kỳ (không cần vuông, bậc có thể “rộng” hơn một cột).</div>`,
            say: "Gợi nhớ mục một chấm hai: ma trận tam giác trên có mọi phần tử dưới đường chéo bằng không. Dạng bậc thang là sự mở rộng của tam giác trên cho ma trận bất kỳ, không cần vuông, và mỗi bậc có thể rộng hơn một cột." }
        ]},
        { title: "Định nghĩa 2.8", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.8 Dạng bậc thang</span>$A$ có dạng bậc thang nếu: <i>trên dòng $i$, các phần tử bên trái $a_{ij}$ đều bằng 0 ⇒ trên cột $j$, mọi phần tử phía dưới $a_{ij}$ đều bằng 0.</i>
            $$\begin{pmatrix}*&\times&\times&\times&\times&\times&\times\\0&0&*&\times&\times&\times&\times\\0&0&0&*&\times&\times&\times\\0&0&0&0&0&*&\times\\0&0&0&0&0&0&0\end{pmatrix}\quad(*\neq0)$$</div><div class="callout">Phần tử $*$ = <b>trụ</b>: phần tử khác 0 đầu tiên của dòng. Trụ dòng dưới nằm <b>bên phải</b> trụ dòng trên; dòng 0 ở dưới cùng.</div>`,
            say: "Định nghĩa hai chấm tám. A có dạng bậc thang nếu: hễ trên dòng i các phần tử bên trái a i j đều bằng không, thì trên cột j mọi phần tử phía dưới a i j cũng bằng không. Nói dễ hiểu: phần tử khác không đầu tiên của mỗi dòng, gọi là phần tử trụ, phải nằm lùi về bên phải so với trụ của dòng trên; và các dòng toàn số không phải nằm ở dưới cùng. Trên màn hình là hình dạng tổng quát, dấu sao là các trụ khác không, dấu nhân là số tùy ý." }
        ]},
        { title: "Tóm tắt mục 2.8", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.8</span>Bậc thang ⇔ (1) dòng 0 ở dưới cùng; (2) trụ lùi dần sang phải; (3) dưới mỗi trụ toàn 0.</div>`,
            say: "Tóm tắt: ma trận bậc thang có dòng không ở dưới cùng, các trụ lùi dần sang phải, và phía dưới mỗi trụ toàn số không." }
        ]},
        { title: "Luyện tập mục 2.8", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (nhận dạng)</span>Ma trận nào có dạng bậc thang? $P=\begin{pmatrix}1&2&3\\0&0&1\\0&1&0\end{pmatrix}$, $Q=\begin{pmatrix}0&0&0\\1&2&3\end{pmatrix}$, $S=\begin{pmatrix}1&2&3\\0&2&1\\0&0&0\end{pmatrix}$, $T=\begin{pmatrix}0&3&1&2\\0&0&0&5\end{pmatrix}$.</div>`,
            say: "Bài luyện tập nhận dạng. Trong bốn ma trận P, Q, S, T trên màn hình, ma trận nào có dạng bậc thang? Hãy tìm trụ của từng dòng.", wait: 35 },
          { html: R`<div class="step"><b class="n">P</b><span>trụ ở cột 1, 3, 2 — trụ dòng 3 nằm bên trái trụ dòng 2 ⇒ <b>không</b>.</span></div><div class="step"><b class="n">Q</b><span>dòng 0 nằm trên ⇒ <b>không</b>.</span></div><div class="step"><b class="n">S</b><span>trụ cột 1, 2; dòng 0 cuối ⇒ <b>có</b>.</span></div><div class="step"><b class="n">T</b><span>trụ cột 2, 4 (dòng đầu bắt đầu bằng 0 vẫn được) ⇒ <b>có</b>.</span></div>`,
            say: "Lời giải. P có trụ ở cột một, cột ba rồi lùi lại cột hai, nên không phải bậc thang; chỉ cần đổi chỗ hai dòng cuối là được. Q có dòng không nằm phía trên, không phải bậc thang. S có trụ ở cột một, cột hai và dòng không ở cuối, đúng là bậc thang. T có trụ ở cột hai và cột bốn; dòng đầu bắt đầu bằng số không vẫn được, miễn là cả cột một toàn không. Vậy T cũng là bậc thang." }
        ]}
      ]},

      /* ================= 2.9 GAUSS - HẠNG ================= */
      { sec: "2.9", title: "Thuật toán Gauss và hạng của ma trận", scenes: [
        { title: "Dọn dẹp từng cột", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Dọn phòng: dọn sạch <b>góc trái</b> trước, rồi không đụng tới nữa, chuyển sang phần còn lại. Thuật toán Gauss làm sạch từng <b>cột</b> từ trái sang phải: dưới mỗi trụ đều thành 0.</div>`,
            say: "Ví dụ mở đầu: dọn một căn phòng bừa bộn. Cách thông minh là dọn sạch hẳn góc bên trái trước, rồi không đụng tới nữa, chuyển sang phần còn lại. Thuật toán Gauss làm đúng như vậy với ma trận: làm sạch từng cột từ trái sang phải, biến mọi phần tử phía dưới trụ thành không, rồi chuyển sang ma trận con còn lại." }
        ]},
        { title: "Gợi nhớ: khử ẩn", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10</span>Khử $x$ ở phương trình 2: lấy (pt 2) $-\frac{a_{21}}{a_{11}}\cdot$(pt 1). Đó chính là biến đổi $D_2-\alpha D_1$ với $\alpha=\frac{a_{21}}{a_{11}}$.</div>`,
            say: "Gợi nhớ lớp mười: để khử ẩn x ở phương trình thứ hai, em lấy phương trình hai trừ đi a hai một chia a một một lần phương trình một. Đó chính là biến đổi sơ cấp loại ba, D hai trừ alpha D một, với alpha bằng a hai một chia a một một." }
        ]},
        { title: "Mệnh đề 2.9 và thuật toán Gauss", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">2.9 Mệnh đề</span>Mọi ma trận đều đưa được về dạng bậc thang bằng hữu hạn biến đổi sơ cấp trên dòng.</div><div class="box"><span class="lbl">Thuật toán Gauss (vòng $k$)</span>TH1: mọi phần tử dòng $i\ge k$ bằng 0 ⇒ xong. TH2: $j(k)=\min\{j: a_{ij}\neq0,\ i\ge k\}$ (cột trái nhất).<br><b>Bước 1:</b> $D_i\leftrightarrow D_k$ để $a_{kj(k)}\neq0$. <b>Bước 2:</b> $D_i-\alpha_iD_k$, $\alpha_i=\dfrac{a_{ij(k)}}{a_{kj(k)}}$ ($i>k$). <b>Bước 3:</b> $k \lt m$ ⇒ tăng $k$.</div>`,
            say: "Mệnh đề hai chấm chín: mọi ma trận đều đưa được về dạng bậc thang bằng hữu hạn biến đổi sơ cấp trên dòng. Chứng minh chính là thuật toán Gauss. Giả sử sau vòng k trừ một, k trừ một dòng đầu đã có dạng bậc thang. Nếu mọi phần tử ở các dòng từ k trở xuống đều bằng không thì xong. Nếu không, tìm cột j của k là cột trái nhất có phần tử khác không ở các dòng từ k trở xuống. Bước một: đổi dòng để phần tử ở dòng k, cột j k khác không, đó là trụ. Bước hai: với mỗi dòng i bên dưới, trừ đi alpha i lần dòng k, alpha i bằng a i j k chia trụ, để khử phần tử dưới trụ. Bước ba: tăng k lên một và lặp lại. Sau tối đa m vòng ta được dạng bậc thang." },
          { html: R`<div data-widget="gauss" data-m="1 0 2 2;1 -1 3 -2;2 -1 5 0"></div>`,
            say: "Em hãy bấm nút bước tiếp để xem thuật toán chạy trên ví dụ của giáo trình, ma trận một, không, hai, hai; một, trừ một, ba, trừ hai; hai, trừ một, năm, không. Bước một khử cột một bằng hai phép D hai trừ D một và D ba trừ hai D một. Bước hai khử cột hai bằng D ba trừ D hai. Kết quả có hai dòng khác không." },
          { html: R`<div class="box def"><span class="lbl">Hạng của ma trận</span>$\operatorname{rank}A=r$ nếu biến đổi sơ cấp đưa được $A$ về dạng bậc thang có $r$ dòng khác 0. (Không phụ thuộc cách biến đổi — chứng minh ở các chương sau.)</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (trang 34)</span>Ví dụ in ma trận trung gian $\begin{pmatrix}1&0&2&2\\0&1&1&4\\0&1&-1&4\end{pmatrix}$ — sai dấu. Đúng: hai dòng dưới đều là $(0,-1,1,-4)$; sau $D_3-D_2$ còn $\begin{pmatrix}1&0&2&2\\0&-1&1&-4\\0&0&0&0\end{pmatrix}$, $\operatorname{rank}A=2$.</div>`,
            say: "Định nghĩa hạng: hạng của A bằng r nếu ta đưa được A về dạng bậc thang có r dòng khác không. Một điều sâu sắc là r không phụ thuộc cách biến đổi, giáo trình sẽ chứng minh ở các chương sau. Ở ví dụ trang ba mươi tư, hạng bằng hai. Lưu ý: giáo trình in sai dấu ma trận trung gian. Đúng ra D hai trừ D một và D ba trừ hai D một đều cho dòng không, trừ một, một, trừ bốn. Hai dòng bằng nhau nên trừ nhau được dòng không. Kết luận hạng bằng hai vẫn đúng." }
        ]},
        { title: "Chứng minh: thuật toán dừng và cho bậc thang", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Vì sao thuật toán đúng?</span>Sau vòng $k$: cột $j(k)$ chỉ có trụ $a_{kj(k)}\neq0$, phía dưới toàn 0; các cột trước $j(k)$ ở dòng $\ge k$ đã toàn 0 (do chọn $j(k)$ trái nhất). Vậy $k$ dòng đầu có dạng bậc thang, và các dòng $\ge k$ không bị “làm bẩn” các cột bên trái. Mỗi vòng tăng $k$ ⇒ tối đa $m$ vòng. $\square$</div>`,
            say: "Vì sao thuật toán đúng? Sau vòng k, trong cột j của k chỉ còn trụ khác không, mọi phần tử phía dưới đã bằng không. Còn các cột bên trái j của k, ở những dòng từ k trở xuống, đã toàn không ngay từ đầu vòng, vì ta chọn j của k là cột trái nhất có phần tử khác không. Phép trừ dòng không làm hỏng các số không đó. Vậy k dòng đầu có dạng bậc thang. Mỗi vòng k tăng một, nên sau tối đa m vòng thuật toán dừng." }
        ]},
        { title: "Tóm tắt mục 2.9", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.9</span>Gauss: chọn trụ ở cột trái nhất (ưu tiên $\pm1$), khử dưới trụ, sang ma trận con. $\operatorname{rank}A$ = số dòng khác 0 = số trụ $\le\min(m,n)$. Có tham số: không chia cho biểu thức có thể bằng 0.</div>`,
            say: "Tóm tắt mục hai chấm chín. Thuật toán Gauss: chọn trụ ở cột trái nhất, ưu tiên số một hoặc trừ một để tránh phân số, khử hết phía dưới trụ, rồi chuyển sang ma trận con còn lại. Hạng bằng số dòng khác không, cũng là số trụ, và không vượt quá số dòng hay số cột. Khi ma trận có tham số, tuyệt đối không chia cho biểu thức có thể bằng không." }
        ]},
        { title: "Luyện tập mục 2.9", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 22 — Giáo trình (hai ma trận)</span>Tính hạng: a) $\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$; b) $\begin{pmatrix}1&1&1&1\\1&2&3&4\\2&3&4&m\end{pmatrix}$ theo $m$.</div>`,
            say: "Bài luyện tập dạng tám và dạng chín. Câu a là ma trận đầu tiên của bài hai mươi hai. Câu b là ma trận có tham số m, hãy biện luận hạng theo m.", wait: 60 },
          { html: R`<div class="step"><b class="n">a</b><span>$D_2+D_1=(0,0,2)$, $D_3+D_1=(0,2,0)$; $D_2\leftrightarrow D_3$ ⇒ $\begin{pmatrix}-1&1&1\\0&2&0\\0&0&2\end{pmatrix}$ ⇒ rank $=3$.</span></div><div class="step"><b class="n">b</b><span>$D_2-D_1=(0,1,2,3)$, $D_3-2D_1=(0,1,2,m-2)$, $D_3-D_2=(0,0,0,m-5)$ ⇒ $m=5$: rank 2; $m\neq5$: rank 3.</span></div>`,
            say: "Lời giải. Câu a: trụ là trừ một. Cộng dòng một vào dòng hai được không, không, hai; cộng dòng một vào dòng ba được không, hai, không. Cột hai ở dòng hai bằng không nên đổi chỗ dòng hai và dòng ba. Được bậc thang với ba trụ, hạng bằng ba. Câu b: trừ dòng một khỏi dòng hai được không, một, hai, ba; trừ hai lần dòng một khỏi dòng ba được không, một, hai, m trừ hai. Trừ dòng hai khỏi dòng ba được không, không, không, m trừ năm. Nếu m bằng năm, dòng ba bằng không và hạng là hai. Nếu m khác năm, hạng là ba." }
        ]}
      ]},

      /* ================= 2.10 ĐỊNH LÝ PAQ ================= */
      { sec: "2.10", title: "Định lý dạng chuẩn", scenes: [
        { title: "Gọn hơn nữa", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">$\begin{pmatrix}1&0&2&2\\0&1&-1&4\\0&0&0&0\end{pmatrix}\xrightarrow{C_3-2C_1,\ C_4-2C_1,\ C_3+C_2,\ C_4-4C_2}\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&0\end{pmatrix}$</div>`,
            say: "Ví dụ mở đầu. Sau khi khử Gauss trên dòng và chia cho trụ, ma trận ví dụ thành một, không, hai, hai; không, một, trừ một, bốn; và dòng không. Nếu cho phép thêm biến đổi trên cột, ta còn khử được các số hai, hai, trừ một, bốn: trừ hai lần cột một khỏi cột ba và cột bốn, cộng cột hai vào cột ba, trừ bốn lần cột hai khỏi cột bốn. Kết quả là một ma trận cực gọn: khối đơn vị I hai ở góc, còn lại toàn không." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.7</span>Biến đổi dòng = nhân <b>trái</b> với ma trận sơ cấp; biến đổi cột = nhân <b>phải</b>. Tích các ma trận sơ cấp khả nghịch là khả nghịch.</div>`,
            say: "Gợi nhớ mục hai chấm bảy: biến đổi dòng là nhân bên trái với ma trận sơ cấp, biến đổi cột là nhân bên phải. Mỗi ma trận sơ cấp khả nghịch, và tích các ma trận khả nghịch cũng khả nghịch theo mục hai chấm bốn." }
        ]},
        { title: "Định lý 2.10", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">2.10 Định lý</span>$A\in Mat_K(m,n)$. $\operatorname{rank}A=r$ ⇔ tồn tại hữu hạn biến đổi sơ cấp trên dòng và cột để $A\to\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$ ⇔ tồn tại $P\in Gl_K(m)$, $Q\in Gl_K(n)$: $$PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}.$$</div>`,
            say: "Định lý hai chấm mười. Cho A cấp m nhân n. Hạng của A bằng r khi và chỉ khi bằng hữu hạn biến đổi sơ cấp trên dòng và trên cột, ta đưa được A về ma trận có khối I r ở góc trên trái, còn lại bằng không. Nói cách khác, tồn tại ma trận khả nghịch P cấp m và Q cấp n sao cho P A Q bằng ma trận đó. Đây gọi là dạng chuẩn của A, và nó chỉ phụ thuộc vào một con số duy nhất: hạng r." }
        ]},
        { title: "Hướng dẫn chứng minh", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Hướng dẫn (giáo trình)</span>Thuật toán Gauss trên dòng (= nhân trái các ma trận sơ cấp) đưa $A$ về bậc thang; chia các dòng cho trụ. Tiếp theo biến đổi cột (= nhân phải ma trận sơ cấp): $C_j-\alpha C_k$ khử mọi phần tử còn lại trên dòng trụ, đổi cột đưa các cột trụ lên đầu ⇒ $\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$. $P$ = tích các ma trận sơ cấp dòng, $Q$ = tích các ma trận sơ cấp cột — khả nghịch. $\square$</div><div class="box ex"><span class="lbl">Ví dụ (bài tập trong lý thuyết)</span>$P=\begin{pmatrix}1&0&0\\1&-1&0\\-1&-1&1\end{pmatrix}$, $Q=\begin{pmatrix}1&0&-2&-2\\0&1&1&-4\\0&0&1&0\\0&0&0&1\end{pmatrix}$ ⇒ $PAQ=\begin{pmatrix}I_2&0\\0&0\end{pmatrix}$.</div>`,
            say: "Hướng dẫn chứng minh theo giáo trình. Dùng thuật toán Gauss trên dòng, tức là nhân bên trái với các ma trận sơ cấp, để đưa A về bậc thang, rồi chia mỗi dòng cho trụ. Sau đó dùng biến đổi cột, tức là nhân bên phải với các ma trận sơ cấp, để khử hết các phần tử còn lại trên mỗi dòng trụ, và đổi cột để các cột trụ lên đầu. Ta được khối I r. Gọi P là tích các ma trận sơ cấp dòng, Q là tích các ma trận sơ cấp cột. Vì ma trận sơ cấp khả nghịch nên P, Q khả nghịch. Với ví dụ của giáo trình, ma trận P và Q cụ thể ghi trên màn hình; đây chính là bài tập trong phần lý thuyết, có lời giải chi tiết ở mục tự luận." }
        ]},
        { title: "Tóm tắt mục 2.10", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.10</span>Mọi ma trận hạng $r$ đều “tương đương” với $\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$: $PAQ$ với $P,Q$ khả nghịch. Mẹo tìm $P$: làm Gauss–Jordan trên $(A\mid I_m)$, nửa phải là $P$.</div>`,
            say: "Tóm tắt: mọi ma trận hạng r đều đưa được về dạng chuẩn I r, không, không, không bằng cách nhân hai phía với ma trận khả nghịch. Mẹo tìm P: làm các biến đổi dòng trên ma trận A ghép với I m, nửa phải cuối cùng chính là P. Tìm Q tương tự với các biến đổi cột ghi trên I n." }
        ]},
        { title: "Luyện tập mục 2.10", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (dạng 8)</span>Tìm dạng chuẩn $\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$ của $A=\begin{pmatrix}1&2&3\\2&4&6\end{pmatrix}$ và một cặp $P,Q$.</div>`,
            say: "Bài luyện tập. Tìm dạng chuẩn của ma trận một, hai, ba; hai, bốn, sáu và một cặp P, Q tương ứng.", wait: 45 },
          { html: R`<div class="step"><b class="n">B1</b><span>Dòng: $D_2-2D_1$ ⇒ $\begin{pmatrix}1&2&3\\0&0&0\end{pmatrix}$, $P=\begin{pmatrix}1&0\\-2&1\end{pmatrix}$, $r=1$.</span></div><div class="step"><b class="n">B2</b><span>Cột: $C_2-2C_1$, $C_3-3C_1$ ⇒ $\begin{pmatrix}1&0&0\\0&0&0\end{pmatrix}$, $Q=\begin{pmatrix}1&-2&-3\\0&1&0\\0&0&1\end{pmatrix}$.</span></div><div class="ans-line">$PAQ=\begin{pmatrix}1&0&0\\0&0&0\end{pmatrix}$, hạng 1.</div>`,
            say: "Lời giải. Bước một, biến đổi dòng: trừ hai lần dòng một khỏi dòng hai được dòng không. Ma trận sơ cấp tương ứng là P bằng một, không, trừ hai, một. Hạng bằng một. Bước hai, biến đổi cột: trừ hai lần cột một khỏi cột hai, trừ ba lần cột một khỏi cột ba, dòng một thành một, không, không. Làm các phép cột đó trên I ba được Q bằng một, trừ hai, trừ ba; không, một, không; không, không, một. Vậy P A Q là ma trận một, không, không; không, không, không." }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn bài 2", scenes: [
        { title: "Bảng tổng hợp", kind: "recap", steps: [
          { html: R`<table class="grid-t"><tr><th>Mục</th><th>Nội dung</th><th>Ghi nhớ</th></tr><tr><td>2.1–2.2</td><td>$A+B$, $\alpha A$</td><td>cùng cấp, từng vị trí</td></tr><tr><td>2.3</td><td>$AB$</td><td>dòng × cột; $AB\neq BA$</td></tr><tr><td>2.4</td><td>$A^{-1}$</td><td>$(AB)^{-1}=B^{-1}A^{-1}$</td></tr><tr><td>2.5–2.6</td><td>$\,{}^tA$, $A^k$</td><td>$\,{}^t(AB)={}^tB\,{}^tA$</td></tr><tr><td>2.7</td><td>biến đổi sơ cấp</td><td>dòng ↔ nhân trái</td></tr><tr><td>2.8–2.10</td><td>bậc thang, Gauss, hạng</td><td>rank = số trụ; $PAQ$</td></tr></table>`,
            say: "Tổng ôn bài hai. Cộng và nhân số: cùng cấp, tính từng vị trí. Nhân ma trận: dòng nhân cột, không giao hoán. Ma trận ngược: nghịch đảo của tích đảo thứ tự. Chuyển vị và lũy thừa: chuyển vị của tích cũng đảo thứ tự. Biến đổi sơ cấp: biến đổi dòng là nhân bên trái với ma trận sơ cấp. Bậc thang, thuật toán Gauss và hạng: hạng bằng số trụ, và mọi ma trận đều có dạng chuẩn P A Q." },
          { html: R`<div class="box warn"><span class="lbl">5 bẫy</span><ol><li>Nhân khi cột trái ≠ dòng phải.</li><li>$(A+B)^2=A^2+2AB+B^2$ — sai.</li><li>$AB=O\Rightarrow A=O$ hoặc $B=O$ — sai.</li><li>$(AB)^{-1}=A^{-1}B^{-1}$ — sai.</li><li>Đếm hạng khi chưa thật sự bậc thang; chia cho biểu thức chứa tham số.</li></ol></div>`,
            say: "Năm bẫy cần tránh: nhân khi số cột bên trái khác số dòng bên phải; viết bình phương của tổng như với số; suy ra một thừa số bằng không từ tích bằng không; viết nghịch đảo của tích không đảo thứ tự; và đếm hạng khi chưa thật sự đưa về bậc thang, hoặc chia cho biểu thức chứa tham số mà không xét trường hợp." },
          { html: R`<div style="text-align:center"><div style="font-size:54px">🎉</div><h3>Hoàn thành bài 2!</h3><p>Tiếp theo: <b>Video 3 — Phương pháp khử Gauss</b>: giải và biện luận hệ phương trình, Gauss–Jordan tìm ma trận ngược.</p></div>`,
            say: "Chúc mừng em đã hoàn thành bài giảng dài nhất của chương. Hãy vào phòng thí nghiệm, dùng máy tính ma trận và công cụ khử Gauss từng bước để tự kiểm tra các bài vừa làm. Ở video cuối, ta dùng thuật toán Gauss để giải và biện luận hệ phương trình tuyến tính, và tìm ma trận ngược bằng phương pháp Gauss Jordan. Hẹn gặp lại em!" }
        ]}
      ]}
    ]
  });
})();
