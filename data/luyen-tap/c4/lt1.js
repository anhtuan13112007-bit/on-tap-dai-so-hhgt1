/* Video giải bài — Chương 4, lt1: Bài tập tr. 54 — Lý thuyết */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/lt1"] = {
    id: "g-lt1", title: "Bài tập tr. 54 — Phép đối xứng qua đường thẳng ax₁ + bx₂ = 0 (công thức và ma trận tổng quát)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài tập tr. 54 — Lý thuyết</span>Xác định phép đối xứng qua đường thẳng $ax_1+bx_2=0$ (với $a^2+b^2\neq0$) trong $\mathbb R^2$: viết <b>công thức</b> và <b>ma trận chuẩn</b>.</div>`,
            say: "Chào em. Đây là bài tập ở trang năm mươi bốn của giáo trình. Xác định phép đối xứng qua đường thẳng a x một cộng b x hai bằng không, với a bình cộng b bình khác không, trong mặt phẳng R hai. Yêu cầu hai việc: viết công thức của phép đối xứng và viết ma trận chuẩn. Khác với bài chín, ở đây đường thẳng cho bằng chữ a, b chứ không phải số cụ thể." },
          { html: R`<div class="chips"><span class="chip c1">đường thẳng $d:\ ax_1+bx_2=0$ <b>qua gốc</b></span><span class="chip c2">$a^2+b^2\neq0$ ⇒ có <b>pháp tuyến</b> $(a,b)\neq O$</span><span class="chip c3">2 việc: <b>công thức</b> + <b>ma trận</b></span></div><div class="callout">Kết quả là một <b>công thức tổng quát</b>: thay số $a,b$ nào cũng ra ma trận ngay.</div>`,
            say: "Gạch chân ba điều. Một: đường thẳng đi qua gốc, nên phép đối xứng là tuyến tính. Hai: điều kiện a bình cộng b bình khác không nghĩa là hai hệ số không đồng thời bằng không, nên vectơ a, b khác vectơ không và là pháp tuyến của đường thẳng. Ba: phải làm hai việc, công thức và ma trận. Kết quả cuối cùng là công thức tổng quát, thay số a, b nào vào cũng ra ma trận." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra Dạng 3 — dạng tổng quát", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 3 — ma trận phép biến đổi hình học</span>Bài 9d là trường hợp $a=\sqrt3$, $b=-1$. Bài này là <b>công thức chung</b> cho mọi đường thẳng qua gốc. Việc chung: tìm $f(e_1)$, $f(e_2)$, xếp cột (Ch. IV §2.2).</div>`,
            say: "Bài này thuộc dạng ba: ma trận phép biến đổi hình học. Nó là phiên bản tổng quát của bài chín d: bài chín d là trường hợp a bằng căn ba, b bằng trừ một. Việc chung vẫn là tìm ảnh của e một và e hai rồi xếp thành hai cột, theo mục hai chấm hai chương bốn." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1 · trừ hai lần hình chiếu lên pháp tuyến</span><span class="chip c2">Cách 2 · công thức góc $2\theta$</span><span class="chip c3">Cách 3 · trung điểm và vuông góc</span></div><div class="callout">Cách 1 và 3 thực chất <b>cùng phép tính</b>, ≈ 3 phút. Cách 2 dài hơn vì phải biến đổi tang.</div>`,
            say: "Bài này giải được bằng ba cách. Cách một: điểm đối xứng bằng x trừ hai lần hình chiếu lên pháp tuyến. Cách hai: công thức góc hai théta, rồi biểu diễn cô sin và sin qua a, b. Cách ba: viết theo kiểu lớp mười, dùng trung điểm và điều kiện vuông góc. Cách một và ba thực chất cùng một phép tính, khoảng ba phút. Cách hai dài hơn vì phải biến đổi tang." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho từng cách", scenes: [
        { title: "Pháp tuyến, hình chiếu, ma trận chuẩn", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Vector lớp 10 · Ch. I — pháp tuyến</span>$d:\ ax_1+bx_2=0\iff n\cdot x=0$ với $n=(a,b)$. Vậy $n\perp d$: $n$ là <b>pháp tuyến</b>, $n\cdot n=a^2+b^2\neq0$.</div>`,
            say: "Lý thuyết thứ nhất, vectơ lớp mười và chương một. Phương trình a x một cộng b x hai bằng không viết lại là tích vô hướng của n với x bằng không, với n bằng a, b. Nghĩa là mọi điểm của đường thẳng vuông góc với n. Vậy n là pháp tuyến, và tích vô hướng n với n bằng a bình cộng b bình, khác không theo giả thiết." },
          { html: R`<div class="box def"><span class="lbl">Hình chiếu</span>Hình chiếu của $x$ lên phương $n$: $$p=\frac{n\cdot x}{n\cdot n}\,n.$$ Khi đó $x-p\perp n$, tức $x-p\in d$ và $x-p$ là hình chiếu của $x$ lên $d$.</div>`,
            say: "Lý thuyết thứ hai: hình chiếu của x lên phương n là p bằng tích vô hướng n x chia n n, nhân n. Phần còn lại x trừ p vuông góc với n, nghĩa là nằm trên đường thẳng d. Do đó x trừ p chính là hình chiếu vuông góc của x lên đường thẳng d." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2</span>Ma trận chuẩn $A=\big(f(e_1)\ \big|\ f(e_2)\big)$; $f$ tuyến tính ⇒ $f(x)=Ax$. Ánh xạ $x\mapsto n\cdot x=ax_1+bx_2$ là <b>tuyến tính</b> (phiếm hàm).</div>`,
            say: "Lý thuyết thứ ba, mục hai chấm hai: ma trận chuẩn có cột một là f của e một, cột hai là f của e hai. Cần chú ý thêm rằng ánh xạ biến x thành a x một cộng b x hai là một phiếm hàm tuyến tính, vì tọa độ thứ nhất và thứ hai xuất hiện bậc nhất, không có hằng số." }
        ]},
        { title: "Lượng giác và vector song song", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Lượng giác lớp 10–11</span>Với $t=\tan\theta$: $$\cos2\theta=\frac{1-t^2}{1+t^2}$$$$\sin2\theta=\frac{2t}{1+t^2}$$ Đối xứng qua đường góc $\theta$: $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$.</div>`,
            say: "Lý thuyết thứ tư, lượng giác, cho cách hai. Đặt t bằng tang théta. Cô sin hai théta bằng một trừ t bình, chia một cộng t bình. Sin hai théta bằng hai t chia một cộng t bình. Ma trận phép đối xứng qua đường thẳng tạo góc théta với Ox có dòng một là cô sin hai théta, sin hai théta, dòng hai là sin hai théta, trừ cô sin hai théta." },
          { html: R`<div class="box def"><span class="lbl">Cách 3 — Ch. I, tọa độ lớp 10</span>$x'$ đối xứng với $x$ qua $d$ ⇔ ① trung điểm $\frac{x+x'}2\in d$; ② $x'-x\parallel n$ (vuông góc với $d$). Vector song song: $x'-x=t\,n$.</div>`,
            say: "Lý thuyết thứ năm, cho cách ba. Điểm x phẩy đối xứng với x qua đường thẳng d khi và chỉ khi có hai điều kiện: trung điểm của x và x phẩy nằm trên d, và đoạn nối x với x phẩy vuông góc với d, tức cùng phương với pháp tuyến n. Cùng phương nghĩa là x phẩy trừ x bằng t nhân n, với t là một số." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Trừ hai lần hình chiếu lên pháp tuyến", title: "Cách chính: công thức rồi ma trận", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Gọi $p$ là hình chiếu của $x$ lên $n=(a,b)$. Tìm điểm đối xứng $x'$ theo $x$ và $p$, rồi viết công thức theo $x_1,x_2$.</div>`,
            say: "Cách một. Em dừng video và thử làm: gọi p là hình chiếu của x lên pháp tuyến n bằng a, b. Tìm điểm đối xứng x phẩy theo x và p, rồi viết công thức theo x một và x hai. Sau đó tính ảnh của e một, e hai.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Hình chiếu $p$ của $x$ lên phương $n=(a,b)$.</span></div>$$p=\frac{n\cdot x}{n\cdot n}\,n=\frac{ax_1+bx_2}{a^2+b^2}\,(a,b)$$`,
            say: "Bước một: hình chiếu p của x lên phương pháp tuyến n bằng tích vô hướng n x chia n n, nhân n. Tích vô hướng n x bằng a x một cộng b x hai. N n bằng a bình cộng b bình. Vậy p bằng a x một cộng b x hai chia a bình cộng b bình, nhân vectơ a, b." },
          { html: R`<div class="step"><b class="n">2</b><span>$x-p\perp n$ ⇒ $x-p\in d$: đó là <b>hình chiếu của $x$ lên $d$</b>, gọi là $H$.</span></div>$$H=x-p$$`,
            say: "Bước hai: phần x trừ p vuông góc với n, nên nằm trên đường thẳng d. Do đó chân đường vuông góc hạ từ x xuống d chính là H bằng x trừ p. Điểm đối xứng x phẩy nhận H làm trung điểm của đoạn x x phẩy." },
          { html: R`<div class="step"><b class="n">3</b><span>$H$ là trung điểm của $x$ và $x'$.</span></div>$$\frac{x+x'}2=x-p\ \Rightarrow\ x'=2(x-p)-x=x-2p$$`,
            say: "Bước ba: H là trung điểm, nên x cộng x phẩy chia hai bằng x trừ p. Nhân hai, x phẩy bằng hai nhân x trừ p, trừ x, bằng x trừ hai p. Đúng như tên gọi: điểm đối xứng bằng điểm ban đầu trừ hai lần hình chiếu lên pháp tuyến." },
          { html: R`<div class="step"><b class="n">4</b><span>Công thức của phép đối xứng.</span></div>$$f(x)=x-\frac{2(ax_1+bx_2)}{a^2+b^2}\,(a,b)$$`,
            say: "Bước bốn: ta có công thức. F của x bằng x trừ hai nhân a x một cộng b x hai, chia a bình cộng b bình, nhân vectơ a, b. Đây là câu trả lời cho việc thứ nhất của đề. F tuyến tính vì tích vô hướng n x tuyến tính theo x." },
          { html: R`<div class="step"><b class="n">5</b><span>Ảnh của $e_1=(1,0)$: $n\cdot e_1=a$.</span></div>$$f(e_1)=(1,0)-\frac{2a}{a^2+b^2}(a,b)=\frac1{a^2+b^2}\big(a^2+b^2-2a^2,\ -2ab\big)$$$$f(e_1)=\frac{1}{a^2+b^2}\,(b^2-a^2,\ -2ab)$$`,
            say: "Bước năm: tính ảnh của e một. Tích vô hướng n với e một bằng a. Vậy f của e một bằng một, không trừ hai a chia a bình cộng b bình nhân a, b. Quy đồng: tọa độ thứ nhất là a bình cộng b bình trừ hai a bình, bằng b bình trừ a bình. Tọa độ thứ hai là trừ hai a b. Tất cả chia a bình cộng b bình." },
          { html: R`<div class="step"><b class="n">6</b><span>Ảnh của $e_2=(0,1)$: $n\cdot e_2=b$.</span></div>$$f(e_2)=(0,1)-\frac{2b}{a^2+b^2}(a,b)=\frac1{a^2+b^2}\big(-2ab,\ a^2+b^2-2b^2\big)$$$$f(e_2)=\frac1{a^2+b^2}\,(-2ab,\ a^2-b^2)$$`,
            say: "Bước sáu: ảnh của e hai. Tích vô hướng n với e hai bằng b. Vậy f của e hai bằng không, một trừ hai b chia a bình cộng b bình nhân a, b. Tọa độ thứ nhất là trừ hai a b. Tọa độ thứ hai là a bình cộng b bình trừ hai b bình, bằng a bình trừ b bình. Tất cả chia a bình cộng b bình." },
          { html: R`<div class="step"><b class="n">7</b><span>Xếp hai cột (Ch. IV §2.2).</span></div>$$A=\frac1{a^2+b^2}\begin{pmatrix}b^2-a^2&-2ab\\-2ab&a^2-b^2\end{pmatrix}$$`,
            say: "Bước bảy: xếp hai ảnh thành hai cột. Ma trận bằng một chia a bình cộng b bình, nhân ma trận có dòng một là b bình trừ a bình, trừ hai a b, dòng hai là trừ hai a b, a bình trừ b bình. Đây là ma trận chuẩn, đáp số của bài." },
          { html: R`<div class="box ok"><span class="lbl">Thử lại bằng các trường hợp đã biết</span>$a=0,b=1$ ($Ox$): $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ ✔ &nbsp;·&nbsp; $a=1,b=0$ ($Oy$): $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$ ✔ &nbsp;·&nbsp; $a=1,b=-1$ ($y=x$): $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ✔</div>`,
            say: "Thử lại bằng các trường hợp đã biết. A bằng không, b bằng một là trục Ox: ma trận đường chéo một, trừ một, đúng. A bằng một, b bằng không là trục Oy: đường chéo trừ một, một, đúng. A bằng một, b bằng trừ một là đường y bằng x: ma trận đổi chỗ, đúng. Ba trường hợp đều khớp với bài chín." },
          { html: R`<div class="box ok"><span class="lbl">Trường hợp Bài 9d</span>$a=\sqrt3$, $b=-1$, $a^2+b^2=4$: $$A=\frac14\begin{pmatrix}-2&2\sqrt3\\2\sqrt3&2\end{pmatrix}=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}\ ✔$$</div>`,
            say: "Trường hợp bài chín d: a bằng căn ba, b bằng trừ một, a bình cộng b bình bằng bốn. B bình trừ a bình bằng một trừ ba, bằng trừ hai. Trừ hai a b bằng trừ hai nhân căn ba nhân trừ một, bằng hai căn ba. A bình trừ b bình bằng hai. Chia bốn, ta được trừ một phần hai, căn ba phần hai, căn ba phần hai, một phần hai. Khớp với kết quả đã biết." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Công thức góc 2θ", title: "Biểu diễn cos 2θ, sin 2θ qua a và b", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Tìm vector chỉ phương của $d$, tính $\tan\theta$ theo $a,b$, rồi $\cos2\theta$, $\sin2\theta$.</div>`,
            say: "Cách hai. Em dừng video và thử: tìm vectơ chỉ phương của đường thẳng, tính tang théta theo a và b, rồi tính cô sin hai théta và sin hai théta bằng công thức theo tang. Giả sử b khác không cho đơn giản.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Chỉ phương vuông góc $n=(a,b)$.</span></div>$$u=(b,-a)\quad\big(a\cdot b+b\cdot(-a)=0\big)$$`,
            say: "Bước một: vectơ chỉ phương của đường thẳng là vectơ vuông góc với pháp tuyến. Lấy u bằng b, trừ a: tích vô hướng với n bằng a b cộng b nhân trừ a, bằng không. Đúng." },
          { html: R`<div class="step"><b class="n">2</b><span>Tang của góc $=$ tung độ chia hoành độ của chỉ phương ($b\neq0$).</span></div>$$t=\tan\theta=\frac{-a}{b}$$`,
            say: "Bước hai: góc théta mà đường thẳng tạo với Ox có tang bằng tung độ chia hoành độ của vectơ chỉ phương. Vậy t bằng trừ a chia b, giả sử b khác không. Trường hợp b bằng không thì đường thẳng là trục Oy, kiểm tra trực tiếp." },
          { html: R`<div class="step"><b class="n">3</b><span>$1+t^2=1+\frac{a^2}{b^2}=\frac{a^2+b^2}{b^2}$.</span></div>$$\cos2\theta=\frac{1-t^2}{1+t^2}=\frac{(b^2-a^2)/b^2}{(a^2+b^2)/b^2}=\frac{b^2-a^2}{a^2+b^2}$$`,
            say: "Bước ba: tính cô sin hai théta. Một cộng t bình bằng một cộng a bình chia b bình, bằng a bình cộng b bình chia b bình. Tử số một trừ t bình bằng b bình trừ a bình chia b bình. Chia hai phân số, b bình triệt tiêu, cô sin hai théta bằng b bình trừ a bình chia a bình cộng b bình." },
          { html: R`<div class="step"><b class="n">4</b><span>Tử số: $2t=-\frac{2a}b$.</span></div>$$\sin2\theta=\frac{2t}{1+t^2}=\frac{-2a/b}{(a^2+b^2)/b^2}=\frac{-2ab}{a^2+b^2}$$`,
            say: "Bước bốn: tính sin hai théta. Hai t bằng trừ hai a chia b. Chia cho a bình cộng b bình chia b bình, tức nhân b bình chia a bình cộng b bình. Trừ hai a chia b nhân b bình bằng trừ hai a b. Vậy sin hai théta bằng trừ hai a b chia a bình cộng b bình." },
          { html: R`<div class="step"><b class="n">5</b><span>Thay vào ma trận của phép đối xứng.</span></div>$$A=\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}=\frac1{a^2+b^2}\begin{pmatrix}b^2-a^2&-2ab\\-2ab&a^2-b^2\end{pmatrix}$$`,
            say: "Bước năm: thay vào ma trận đối xứng. Phần tử một một là cô sin hai théta, bằng b bình trừ a bình chia a bình cộng b bình. Hai phần tử chéo là sin hai théta, trừ hai a b chia a bình cộng b bình. Phần tử hai hai là trừ cô sin hai théta, bằng a bình trừ b bình chia a bình cộng b bình. Cùng ma trận với cách một." },
          { html: R`<div class="box warn"><span class="lbl">Trường hợp $b=0$</span>$d$ là trục $Oy$ ($ax_1=0$), $\theta=90^\circ$, $2\theta=180^\circ$ ⇒ $\operatorname{diag}(-1,1)$ — đúng với công thức $b^2-a^2=-a^2$, $a^2-b^2=a^2$, chia $a^2$.</div>`,
            say: "Trường hợp b bằng không bị loại khi chia cho b. Lúc đó đường thẳng là a x một bằng không, tức trục Oy, góc théta bằng chín mươi độ, hai théta bằng một trăm tám mươi độ, ma trận là đường chéo trừ một, một. Thay b bằng không vào công thức: b bình trừ a bình bằng trừ a bình, a bình trừ b bình bằng a bình, chia a bình ra đúng đường chéo trừ một, một. Công thức vẫn đúng. Cách này mất bốn phút vì phải biến đổi phân số." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Trung điểm và vuông góc", title: "Viết theo kiểu lớp 10", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Đặt $x'=x+t\,n$. Dùng điều kiện "trung điểm thuộc $d$" để tìm $t$.</div>`,
            say: "Cách ba. Em dừng video và thử: đặt x phẩy bằng x cộng t nhân n, vì đoạn nối cùng phương với pháp tuyến. Rồi cho trung điểm của x và x phẩy thỏa phương trình đường thẳng, từ đó tìm t.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$x'-x\parallel n$ ⇒ $x'=x+t\,n$ ($t\in\mathbb R$).</span></div><div class="step"><b class="n">2</b><span>Trung điểm: $m=\dfrac{x+x'}2=x+\dfrac t2\,n$.</span></div>`,
            say: "Bước một: vì đoạn nối x và x phẩy vuông góc với d nên cùng phương với n, suy ra x phẩy bằng x cộng t n với t là số thực. Bước hai: trung điểm m của hai điểm bằng x cộng x phẩy chia hai, bằng x cộng t chia hai nhân n." },
          { html: R`<div class="step"><b class="n">3</b><span>$m\in d\iff n\cdot m=0$.</span></div>$$n\cdot x+\frac t2\,(n\cdot n)=0$$`,
            say: "Bước ba: m nằm trên đường thẳng khi tích vô hướng n với m bằng không. Khai triển: n x cộng t chia hai nhân n n bằng không. Đây là phương trình một ẩn t." },
          { html: R`<div class="step"><b class="n">4</b><span>Giải ra $t$.</span></div>$$t=-\frac{2\,(n\cdot x)}{n\cdot n}=-\frac{2(ax_1+bx_2)}{a^2+b^2}$$`,
            say: "Bước bốn: chuyển vế, t chia hai nhân n n bằng trừ n x, suy ra t bằng trừ hai nhân n x chia n n. Thay n x bằng a x một cộng b x hai và n n bằng a bình cộng b bình." },
          { html: R`<div class="step"><b class="n">5</b><span>Thế $t$ vào $x'=x+t\,n$.</span></div>$$f(x)=x-\frac{2(ax_1+bx_2)}{a^2+b^2}\,(a,b)$$`,
            say: "Bước năm: thế t vào, ta được f của x bằng x trừ hai nhân a x một cộng b x hai chia a bình cộng b bình, nhân a, b. Đúng là công thức ở cách một. Từ đây tính ảnh của e một, e hai như cách một." },
          { html: R`<div class="step"><b class="n">6</b><span>$n\cdot e_1=a$, $n\cdot e_2=b$ ⇒ hai cột:</span></div>$$f(e_1)=\frac{(b^2-a^2,\,-2ab)}{a^2+b^2}$$$$f(e_2)=\frac{(-2ab,\,a^2-b^2)}{a^2+b^2}$$`,
            say: "Bước sáu: tích vô hướng n với e một bằng a, với e hai bằng b. Thay vào công thức, được f của e một bằng b bình trừ a bình, trừ hai a b, tất cả chia a bình cộng b bình. F của e hai bằng trừ hai a b, a bình trừ b bình, chia a bình cộng b bình. Xếp cột ra đúng ma trận ở cách một. Cách ba chỉ mất ba phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1 · trừ 2 lần chiếu</td><td>Vector, Ch. I; Ch. IV §2.2</td><td>≈ 3 phút</td><td>mặc định</td></tr><tr><td>2 · góc $2\theta$</td><td>Lượng giác</td><td>≈ 4 phút</td><td>đề cho số, góc đẹp</td></tr><tr><td>3 · trung điểm</td><td>Tọa độ lớp 10</td><td>≈ 3 phút</td><td>muốn giải thích hình học</td></tr></table>`,
            say: "So sánh ba cách. Cách một, trừ hai lần hình chiếu, ba phút, là cách mặc định. Cách hai, góc hai théta, bốn phút khi làm với chữ a b, nhưng chỉ ba mươi giây nếu đề cho số với góc đẹp. Cách ba, trung điểm và vuông góc, ba phút, thực chất cùng phép tính cách một nhưng viết theo kiểu lớp mười." },
          { html: R`<div class="box warn"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 1</b> (hoặc Cách 3, cùng phép tính).<br>Thi cho <b>chữ $a,b$</b> ⇒ Cách 1. Thi cho <b>số</b> ($y=\sqrt3x$, $3x-4y=0$) ⇒ thay $a,b$ vào công thức này hoặc dùng $2\theta$ khi góc đẹp.</div>`,
            say: "Cách nên chọn cho bài này là cách một, hoặc cách ba vì cùng phép tính. Quy tắc chung: gặp đề cho chữ a, b thì dùng cách một. Gặp đề cho đường thẳng cụ thể thì thay thẳng a, b vào công thức vừa chứng minh, hoặc dùng góc hai théta nếu góc đẹp. Cách hai với chữ a b dài hơn vì phải biến đổi phân số." },
          { html: R`<div class="box sum"><span class="lbl">Áp dụng công thức vừa chứng minh</span>Đường $3x-4y=0$: $a=3$, $b=-4$, $a^2+b^2=25$. $$A=\frac1{25}\begin{pmatrix}7&24\\24&-7\end{pmatrix}$$ Thử: $A\binom43=\frac1{25}\binom{100}{75}=\binom43$ ✔ (chỉ phương $(4,3)$).</div>`,
            say: "Áp dụng ngay công thức vừa chứng minh. Đường thẳng ba x trừ bốn y bằng không có a bằng ba, b bằng trừ bốn, a bình cộng b bình bằng hai mươi lăm. B bình trừ a bình bằng mười sáu trừ chín, bằng bảy. Trừ hai a b bằng trừ hai nhân ba nhân trừ bốn, bằng hai mươi bốn. A bình trừ b bình bằng trừ bảy. Thử: nhân với vectơ chỉ phương bốn, ba ra một trăm và bảy mươi lăm, chia hai mươi lăm bằng bốn, ba. Đứng yên, đúng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử nhanh, tránh lỗi hay gặp", scenes: [
        { title: "Phép thử và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ok"><span class="lbl">⚡ Thử trong 10–30 giây</span>① Trường hợp đã biết: $a=0,b=1$ ⇒ $\operatorname{diag}(1,-1)$.<br>② Vết $A=0$ và $\det A=-1$.<br>③ $A\,(b,-a)^T=(b,-a)^T$ (chỉ phương đứng yên); $A\,(a,b)^T=-(a,b)^T$ (pháp tuyến đổi dấu).</div>`,
            say: "Mẹo thử lại. Một: cho a, b là các trường hợp đã biết, ví dụ a bằng không, b bằng một phải ra đường chéo một, trừ một. Hai: vết bằng không và định thức bằng trừ một. Ba: chỉ phương b, trừ a phải đứng yên, còn pháp tuyến a, b phải đổi dấu. Chỉ cần làm một trong ba phép thử là phát hiện được hầu hết lỗi." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao $\det A=-1$?</span>$$\det A=\frac{(b^2-a^2)(a^2-b^2)-4a^2b^2}{(a^2+b^2)^2}=-\frac{(a^2-b^2)^2+4a^2b^2}{(a^2+b^2)^2}=-1$$</div>`,
            say: "Chứng minh định thức bằng trừ một. Định thức bằng tích hai phần tử chéo chính trừ bình phương phần tử phụ, chia a bình cộng b bình, bình phương. Tử số bằng b bình trừ a bình nhân a bình trừ b bình, trừ bốn a bình b bình, bằng trừ a bình trừ b bình, bình phương. Vì a bình trừ b bình, bình phương, cộng bốn a bình b bình, bằng a bình cộng b bình, bình phương. Vậy định thức bằng trừ một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Nhầm $(a,b)$ với <b>chỉ phương</b> ⇒ ma trận ngược dấu (đối xứng qua đường vuông góc).<br>② Quên <b>chia $a^2+b^2$</b> hoặc chia cho $\sqrt{a^2+b^2}$ (phải là bình phương).<br>③ Quên <b>hệ số 2</b> ⇒ ra phép chiếu.<br>④ Hai phần tử chéo phụ <b>cùng</b> bằng $-2ab$ (ma trận đối xứng).</div>`,
            say: "Bốn bẫy. Một: nhầm a, b là chỉ phương, trong khi đó là pháp tuyến, kết quả bị đổi dấu toàn bộ. Hai: quên chia cho a bình cộng b bình, hoặc chỉ chia cho căn của nó, phải chia cho chính a bình cộng b bình. Ba: quên hệ số hai, kết quả ra phép chiếu chứ không phải phép đối xứng. Bốn: hai phần tử phụ cùng bằng trừ hai a b, vì ma trận đối xứng, nếu hai số khác nhau thì em đã sai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Công thức cần nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$f(x)=x-\frac{2(ax_1+bx_2)}{a^2+b^2}\,(a,b)$$$$A=\frac1{a^2+b^2}\begin{pmatrix}b^2-a^2&-2ab\\-2ab&a^2-b^2\end{pmatrix}$$</div>`,
            say: "Tổng kết. Công thức của phép đối xứng qua đường thẳng a x một cộng b x hai bằng không: f của x bằng x trừ hai lần a x một cộng b x hai chia a bình cộng b bình, nhân a, b. Ma trận chuẩn là một chia a bình cộng b bình, nhân ma trận có dòng một b bình trừ a bình, trừ hai a b, dòng hai trừ hai a b, a bình trừ b bình." },
          { html: R`<div class="box sum"><span class="lbl">Ba điều phải nhớ</span><ul><li>Điểm đối xứng $=x-2\,\operatorname{proj}_n x$ (<b>trừ hai lần</b> hình chiếu lên <b>pháp tuyến</b>).</li><li>Ma trận chuẩn: cột $j$ = $f(e_j)$, ở đây có mẫu $a^2+b^2$.</li><li>Thử: $a=0,b=1$ ra $\operatorname{diag}(1,-1)$; $\det=-1$, vết $=0$.</li></ul></div>`,
            say: "Ba điều phải nhớ. Một: điểm đối xứng bằng x trừ hai lần hình chiếu lên pháp tuyến, nhớ hai lần và pháp tuyến. Hai: ma trận chuẩn có cột thứ j là f của e j, ở đây có mẫu là a bình cộng b bình. Ba: luôn thử lại bằng trường hợp a bằng không b bằng một, định thức trừ một, vết bằng không. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
