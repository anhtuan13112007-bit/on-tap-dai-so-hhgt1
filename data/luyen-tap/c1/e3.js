/* Video giải bài — Chương 1, e3: Bài 3 — Giáo trình (điểm và chỉ phương của đường thẳng cho bởi hai mặt phẳng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e3"] = {
    id: "g-e3", title: "Bài 3 — Tìm điểm và chỉ phương của đường thẳng cho bởi hai mặt phẳng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 3 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm một điểm $M_0$ và một vector chỉ phương $\vec v$ của đường thẳng $D:\ \begin{cases}2x-y+3z-1=0\\x+y-4z-6=0\end{cases}$</div>`,
            say: "Chào em. Đây là video bài ba, chương một. Đề cho một đường thẳng D ở dạng giao của hai mặt phẳng: hai x trừ y cộng ba z trừ một bằng không, và x cộng y trừ bốn z trừ sáu bằng không. Yêu cầu là tìm một điểm M không thuộc D và một vector chỉ phương v của D. Chú ý chữ một: đề chỉ cần một điểm và một vector, đáp án không duy nhất." },
          { html: R`<div class="chips"><span class="chip c1">$\vec n_1=(2,-1,3)$</span><span class="chip c2">$\vec n_2=(1,1,-4)$</span><span class="chip c3">cần: 1 điểm + 1 chỉ phương</span></div><div class="callout">Ngược với bài 2: bài 2 cho (điểm, chỉ phương) rồi viết phương trình; bài 3 cho phương trình rồi <b>tìm</b> (điểm, chỉ phương).</div>`,
            say: "Thầy gạch chân ba điều. Một: hai vector pháp của hai mặt phẳng là n một bằng hai, trừ một, ba, và n hai bằng một, một, trừ bốn. Hai: ta cần tìm đúng hai thứ, một điểm và một chỉ phương. Ba: bài này ngược với bài hai. Bài hai cho điểm và chỉ phương rồi viết phương trình. Bài ba cho phương trình rồi đi tìm điểm và chỉ phương, tức đổi dạng tổng quát sang dạng tham số." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 — đổi giao hai mặt phẳng sang điểm + chỉ phương", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — Đường thẳng</span>Giao hai mặt phẳng ⇒ <b>chỉ phương</b> $\vec v=\vec n_1\times\vec n_2$; <b>điểm</b> = một nghiệm riêng của hệ (cho một ẩn một giá trị).</div>`,
            say: "Nhận diện. Vẫn là dạng bảy, đường thẳng, nhưng chiều ngược lại. Với đường thẳng cho bởi hai mặt phẳng, chỉ phương là tích hữu hướng của hai vector pháp, vì chỉ phương nằm trong cả hai mặt phẳng nên vuông góc với cả hai vector pháp. Còn điểm là một nghiệm riêng của hệ hai phương trình ba ẩn: cho một ẩn một giá trị rồi giải hai ẩn còn lại." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $\vec n_1\times\vec n_2$ + nghiệm riêng — Ch. I §3.6, §4.3</span><span class="chip c2">Cách 2: giải hệ, ẩn tự do — Ch. II §3.5, §3.6</span><span class="chip c3">Cách 3: hai điểm, lấy hiệu — Ch. I §4.1</span></div>`,
            say: "Bài này có ba cách. Cách một: tích hữu hướng của hai vector pháp để lấy chỉ phương, kèm một nghiệm riêng để lấy điểm, kiến thức chương một. Cách hai: giải hệ phương trình với một ẩn tự do bằng phương pháp khử Gauss, chương hai, ra điểm và chỉ phương cùng lúc. Cách ba: tìm hai điểm của đường rồi lấy hiệu, chỉ cần nhớ chỉ phương là vector nối hai điểm, không cần tích hữu hướng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Giao tuyến, tích hữu hướng, hệ phương trình", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2, §4.3 Bài toán 1 — Giao hai mặt phẳng</span>Hai mặt phẳng $A_ix+B_iy+C_iz+D_i=0$ cắt nhau theo đường thẳng $\iff\vec n_1\nparallel\vec n_2$ (không tỉ lệ). Khi đó $\vec v=\vec n_1\times\vec n_2$.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục bốn chấm hai và bài toán một. Hai mặt phẳng cắt nhau theo một đường thẳng khi và chỉ khi hai vector pháp không tỉ lệ. Nếu tỉ lệ thì hai mặt phẳng song song hoặc trùng, không có đường thẳng. Khi chúng cắt nhau, đường giao nằm trong cả hai mặt nên vuông góc với cả hai vector pháp, và chỉ phương là tích hữu hướng n một nhân n hai." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §3.6 — Che cột</span>Hai hàng $\begin{matrix}n_{11}&n_{12}&n_{13}\\n_{21}&n_{22}&n_{23}\end{matrix}$: che cột 1, che cột 2 (<b>đổi dấu</b>), che cột 3 — mỗi lần lấy định thức cấp 2 còn lại.</div><div class="callout">Thử: $\langle\vec v,\vec n_1\rangle=\langle\vec v,\vec n_2\rangle=0$.</div>`,
            say: "Lý thuyết thứ hai, nhắc lại mẹo che cột ở mục ba chấm sáu. Viết hai hàng tọa độ hai vector pháp thẳng cột. Che cột một, che cột ba, lấy định thức cấp hai phần còn lại. Che cột hai thì lấy định thức rồi đổi dấu. Cuối cùng thử lại: chỉ phương phải có tích vô hướng bằng không với cả hai vector pháp." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5, §3.6 — Hệ có vô số nghiệm</span>Hệ $2$ phương trình, $3$ ẩn, hạng $2$: có <b>một ẩn tự do</b>; nghiệm có dạng <b>nghiệm riêng $+\,t\cdot$ vector cố định</b>. Dùng phép khử (cộng, trừ phương trình).</div>`,
            say: "Lý thuyết thứ ba, chương hai, mục ba chấm năm và ba chấm sáu. Hệ hai phương trình ba ẩn có hạng hai thì còn đúng một ẩn tự do. Ta chọn ẩn đó làm tham số, rồi khử các ẩn kia để biểu diễn theo tham số. Tập nghiệm có dạng một nghiệm riêng cộng tham số nhân một vector cố định, và vector đó chính là chỉ phương của đường thẳng." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §4.1 — Đường qua hai điểm</span>Đường thẳng qua $M_1\neq M_2$ có chỉ phương $\overrightarrow{M_1M_2}=M_2-M_1$.</div>`,
            say: "Lý thuyết thứ tư, chương một, mục bốn chấm một. Đường thẳng đi qua hai điểm phân biệt M một và M hai có vector chỉ phương là vector M một M hai, bằng tọa độ M hai trừ tọa độ M một. Ta dùng ở cách ba: tìm hai điểm của D rồi lấy hiệu, thay cho tích hữu hướng." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tích hữu hướng + nghiệm riêng", title: "Chỉ phương bằng che cột, điểm bằng cho z bằng trừ 1 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Kiểm $\vec n_1,\vec n_2$ không tỉ lệ; tính $\vec v=\vec n_1\times\vec n_2$ bằng che cột; cho $z=-1$ tìm điểm; thử lại.</div>`,
            say: "Cách một: tích hữu hướng cộng nghiệm riêng. Em hãy dừng video và thử làm theo cách này trước. Kiểm tra hai vector pháp không tỉ lệ, tính chỉ phương bằng che cột, rồi cho z bằng trừ một và giải hệ hai ẩn để tìm điểm. Cuối cùng thử lại cả hai kết quả. Xong em bấm tiếp để đối chiếu với thầy.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n_1=(2,-1,3)$, $\vec n_2=(1,1,-4)$</span></div><div class="step"><b class="n">2</b><span>$2:1\neq-1:1$ ⇒ <b>không tỉ lệ</b> ⇒ hai mặt phẳng cắt nhau theo một đường thẳng.</span></div>`,
            say: "Bước một: đọc vector pháp từ hệ số của x, y, z. Mặt phẳng thứ nhất có hệ số hai, trừ một, ba. Mặt phẳng thứ hai có hệ số một, một, trừ bốn. Bước hai: hai vector này có tỉ lệ không? Tỉ số hai thành phần đầu là hai chia một bằng hai, còn tỉ số hai thành phần thứ hai là trừ một chia một bằng trừ một. Hai tỉ số khác nhau, nên không tỉ lệ, đây đúng là một đường thẳng." },
          { html: R`$$\begin{matrix}2&-1&3\\1&1&-4\end{matrix}$$$$v_1=\begin{vmatrix}-1&3\\1&-4\end{vmatrix}$$$$=(-1)(-4)-3\cdot1=4-3=1$$`,
            say: "Tính chỉ phương bằng che cột. Hàng trên là hai, trừ một, ba. Hàng dưới là một, một, trừ bốn. Che cột một: còn trừ một, ba ở trên và một, trừ bốn ở dưới. Định thức bằng trừ một nhân trừ bốn, trừ ba nhân một. Trừ một nhân trừ bốn bằng bốn; bốn trừ ba bằng một. Vậy v một bằng một." },
          { html: R`$$v_2=-\begin{vmatrix}2&3\\1&-4\end{vmatrix}$$$$=-\bigl(2\cdot(-4)-3\cdot1\bigr)=-(-8-3)=11$$`,
            say: "Che cột hai, giữ cột một và cột ba: hàng trên hai, ba; hàng dưới một, trừ bốn. Định thức bằng hai nhân trừ bốn, trừ ba nhân một. Hai nhân trừ bốn bằng trừ tám; trừ tám trừ ba bằng trừ mười một. Đây là thành phần giữa nên đổi dấu: v hai bằng cộng mười một. Em để ý định thức ra trừ mười một, đổi dấu thành mười một." },
          { html: R`$$v_3=\begin{vmatrix}2&-1\\1&1\end{vmatrix}$$$$=2\cdot1-(-1)\cdot1=2+1=3$$$$\vec v=(1,11,3)$$`,
            say: "Che cột ba: hàng trên hai, trừ một; hàng dưới một, một. Định thức bằng hai nhân một, trừ trừ một nhân một. Hai cộng một bằng ba. Vậy v ba bằng ba, và vector chỉ phương là v bằng một, mười một, ba." },
          { html: R`<div class="box ex"><span class="lbl">Thử 10 giây</span>$\langle\vec v,\vec n_1\rangle=2-11+9=0$ ✔<br>$\langle\vec v,\vec n_2\rangle=1+11-12=0$ ✔</div>`,
            say: "Thử lại ngay. v nhân n một: một nhân hai bằng hai, mười một nhân trừ một bằng trừ mười một, ba nhân ba bằng chín; hai trừ mười một cộng chín bằng không. v nhân n hai: một nhân một bằng một, mười một nhân một bằng mười một, ba nhân trừ bốn bằng trừ mười hai; một cộng mười một trừ mười hai bằng không. Cả hai bằng không, chỉ phương đúng." },
          { html: R`<div class="step"><b class="n">3</b><span>Cho $z=-1$:</span></div>$$\begin{cases}2x-y=4\\x+y=2\end{cases}$$`,
            say: "Bây giờ tìm điểm. Cho z bằng trừ một, thay vào hai phương trình. Phương trình đầu: hai x trừ y cộng ba nhân trừ một, trừ một bằng không, tức hai x trừ y trừ ba trừ một bằng không, hay hai x trừ y bằng bốn. Phương trình sau: x cộng y trừ bốn nhân trừ một, trừ sáu bằng không, tức x cộng y cộng bốn trừ sáu bằng không, hay x cộng y bằng hai." },
          { html: R`$$3x=6\implies x=2$$$$y=2-x=0$$<div class="box ex"><span class="lbl">Thử $M_0(2,0,-1)$</span>$4-0-3-1=0$ ✔ &nbsp; $2+0+4-6=0$ ✔</div>`,
            say: "Cộng hai phương trình vế theo vế: y và trừ y triệt tiêu, hai x cộng x bằng ba x, bốn cộng hai bằng sáu. Vậy ba x bằng sáu, x bằng hai. Rồi y bằng hai trừ x bằng không. Điểm M không là hai, không, trừ một. Thử vào phương trình đầu: bốn trừ không trừ ba trừ một bằng không. Phương trình sau: hai cộng không cộng bốn trừ sáu bằng không. Cách một mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giải hệ, ẩn tự do", title: "Khử để đọc cả điểm và chỉ phương (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cộng hai phương trình để khử $y$, rút $x$ theo $z$, rồi rút $y$ theo $z$. Viết nghiệm dạng điểm $+\,z\cdot$ vector.</div>`,
            say: "Cách hai: giải hệ với z là ẩn tự do. Em hãy dừng video và thử làm theo cách này trước. Cộng hai phương trình để khử y, rút x theo z, rồi rút y theo z. Cuối cùng viết nghiệm dưới dạng một điểm cộng z nhân một vector. Xong em bấm tiếp để đối chiếu với thầy.", wait: 60 },
          { html: R`$$(2x-y+3z-1)+(x+y-4z-6)=0$$$$3x-z-7=0\implies x=\frac{7+z}{3}$$`,
            say: "Cộng hai phương trình vế theo vế để khử y. Hai x cộng x bằng ba x. Trừ y cộng y bằng không. Ba z trừ bốn z bằng trừ z. Trừ một trừ sáu bằng trừ bảy. Ta được ba x trừ z trừ bảy bằng không, suy ra x bằng bảy cộng z, tất cả chia ba. Đây là chỗ cần nhớ: x bằng bảy cộng z chia ba, sẽ dùng ở cách ba và ở mẹo cuối video." },
          { html: R`$$y=6-x+4z=6-\frac{7+z}{3}+4z=\frac{18-7-z+12z}{3}=\frac{11+11z}{3}$$`,
            say: "Rút y từ phương trình sau: y bằng sáu trừ x cộng bốn z. Thay x bằng bảy cộng z chia ba. Quy đồng mẫu ba: mười tám trừ bảy trừ z cộng mười hai z, tất cả chia ba. Mười tám trừ bảy bằng mười một; trừ z cộng mười hai z bằng mười một z. Vậy y bằng mười một cộng mười một z, chia ba." },
          { html: R`$$(x,y,z)=\left(\tfrac73,\tfrac{11}3,0\right)$$$$+\,z\left(\tfrac13,\tfrac{11}3,1\right)$$<div class="callout">Tách phần hằng số và phần hệ số của $z$: điểm $M_0=\left(\frac73,\frac{11}3,0\right)$.</div>`,
            say: "Viết nghiệm dưới dạng vector. Phần không có z: x bằng bảy phần ba, y bằng mười một phần ba, z bằng không, đó là một điểm. Phần hệ số của z: một phần ba, mười một phần ba, một, đó là vector chỉ phương. Vậy điểm M không là bảy phần ba, mười một phần ba, không. Tham số z chạy khắp tập số thực, nên mọi nghiệm đều có dạng này." },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân $3$: $\vec v=(1,11,3)$ — cùng phương, cùng đúng.</span></div><div class="box ex"><span class="lbl">Thử $M_0$</span>$\frac{14}3-\frac{11}3-1=0$ ✔ &nbsp; $\frac73+\frac{11}3-6=0$ ✔</div>`,
            say: "Vector một phần ba, mười một phần ba, một nhân với ba cho một, mười một, ba, giống kết quả cách một. Thử điểm M không vào phương trình đầu: hai nhân bảy phần ba bằng mười bốn phần ba, trừ mười một phần ba, trừ một, bằng ba phần ba trừ một, bằng không. Phương trình sau: bảy phần ba cộng mười một phần ba bằng sáu, trừ sáu bằng không. Cách hai mất khoảng ba phút, và điểm ra phân số." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hai điểm rồi lấy hiệu", title: "Chọn z cho ra số nguyên (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng $x=\dfrac{7+z}3$: chọn $z$ để $x$ nguyên, tìm hai điểm của $D$, rồi lấy hiệu hai điểm làm chỉ phương.</div>`,
            say: "Cách ba: tìm hai điểm của D rồi lấy hiệu. Em hãy dừng video và thử làm theo cách này trước. Dùng công thức x bằng bảy cộng z chia ba. Hãy chọn hai giá trị của z sao cho x là số nguyên, tìm hai điểm của D, rồi lấy hiệu hai điểm làm vector chỉ phương. Xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="box warn"><span class="lbl">Chọn $z$ thông minh</span>$x=\dfrac{7+z}{3}$ nguyên $\iff 7+z$ chia hết cho $3$ $\iff z=-1,\ 2,\ 5,\ -4,\dots$</div><div class="callout">$z=0$ cũng được nhưng ra $x=\frac73$ — phân số.</div>`,
            say: "Mẹo chọn giá trị. Muốn x nguyên thì bảy cộng z phải chia hết cho ba. Thử z bằng không: bảy chia ba không nguyên. Thử z bằng một: tám chia ba không nguyên. Thử z bằng hai: chín chia ba bằng ba, nguyên. Thử z bằng trừ một: sáu chia ba bằng hai, nguyên. Vậy chọn z bằng trừ một hoặc z bằng hai, cách nhau đúng ba đơn vị, rồi mới tính y, sẽ không bị phân số." },
          { html: R`<div class="step"><b class="n">1</b><span>$z=-1$: $x=\dfrac{7-1}{3}=2$, $\ y=\dfrac{11+11(-1)}{3}=0$ ⇒ $M_1(2,0,-1)$</span></div><div class="step"><b class="n">2</b><span>$z=2$: $x=\dfrac{7+2}{3}=3$, $\ y=\dfrac{11+22}{3}=11$ ⇒ $M_2(3,11,2)$</span></div>`,
            say: "Với z bằng trừ một: x bằng bảy trừ một chia ba, bằng sáu chia ba, bằng hai. y bằng mười một cộng mười một nhân trừ một, chia ba, bằng mười một trừ mười một, chia ba, bằng không. Được điểm M một là hai, không, trừ một. Với z bằng hai: x bằng chín chia ba bằng ba; y bằng mười một cộng hai mươi hai, chia ba, bằng ba mươi ba chia ba bằng mười một. Được điểm M hai là ba, mười một, hai." },
          { html: R`$$\overrightarrow{M_1M_2}=(3-2,\ 11-0,\ 2-(-1))=(1,11,3)$$<div class="box ex"><span class="lbl">Thử $M_2$</span>$6-11+6-1=0$ ✔ &nbsp; $3+11-8-6=0$ ✔</div>`,
            say: "Chỉ phương bằng vector M một M hai, lấy tọa độ M hai trừ M một. Ba trừ hai bằng một. Mười một trừ không bằng mười một. Hai trừ trừ một bằng ba. Vậy chỉ phương là một, mười một, ba, đúng như hai cách trước. Thử điểm M hai vào hai phương trình: sáu trừ mười một cộng sáu trừ một bằng không; ba cộng mười một trừ tám trừ sáu bằng không. Cả hai đúng. Cách ba mất khoảng ba phút, không cần tích hữu hướng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>$\vec n_1\times\vec n_2$ + nghiệm riêng</td><td>Ch. I §3.6, §4.3</td><td>3 phút</td><td>mặc định, có bước thử</td></tr><tr><td>Giải hệ, ẩn tự do</td><td>Ch. II §3.5, §3.6</td><td>3 phút</td><td>cần cả công thức nghiệm</td></tr><tr><td>Hai điểm, lấy hiệu</td><td>Ch. I §4.1</td><td>3 phút</td><td>quên tích hữu hướng</td></tr></table>`,
            say: "Chọn cách nào? Cả ba cách đều mất khoảng ba phút, nên khác biệt không nằm ở thời gian mà ở độ chắc tay. Cách một dùng tích hữu hướng cộng nghiệm riêng, có hai bước thử lại nhanh nên an toàn nhất. Cách hai giải hệ với ẩn tự do, cho ra cả điểm và chỉ phương một lượt, nhưng điểm thường ra phân số. Cách ba hợp với bạn nào chưa nhớ công thức tích hữu hướng." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span><b>Cách 1</b>, kèm mẹo chọn giá trị ẩn tự do cho ra số nguyên ($z=-1$ hoặc $z=2$ vì $x=\frac{7+z}3$).</div><div class="callout">Quy tắc chung: đường cho bởi hai mặt phẳng ⇒ $\vec v=\vec n_1\times\vec n_2$; điểm = một nghiệm riêng, chọn ẩn cho <b>hệ số đơn giản</b>.</div>`,
            say: "Kết luận cho bài này. Chọn cách một, và dùng mẹo chọn giá trị ẩn tự do sao cho ra số nguyên: z bằng trừ một hoặc z bằng hai, vì x bằng bảy cộng z chia ba. Quy tắc chung với bài tương tự: đường thẳng cho bởi hai mặt phẳng thì chỉ phương là tích hữu hướng của hai vector pháp, còn điểm là một nghiệm riêng, và em chọn ẩn tự do sao cho các hệ số đơn giản nhất." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo: đặt $x=t$ làm ẩn tự do</span>$3x-z-7=0\Rightarrow z=3x-7$; $\ y=6-x+4z=11x-22$.</div>$$(x,y,z)=(0,-22,-7)+x\,(1,11,3)$$<div class="callout">Đọc ngay $\vec v=(1,11,3)$ từ hệ số — <b>không cần</b> tích hữu hướng.</div>`,
            say: "Mẹo mạnh nhất của bài này. Thay vì lấy z làm ẩn tự do, ta lấy x làm ẩn tự do. Từ ba x trừ z trừ bảy bằng không, suy ra z bằng ba x trừ bảy, không có mẫu số. Thay vào y bằng sáu trừ x cộng bốn z, ta được y bằng mười một x trừ hai mươi hai. Mọi tọa độ đều là hàm bậc nhất của x với hệ số nguyên, nên chỉ phương đọc thẳng là một, mười một, ba, không cần tính gì." },
          { html: R`<div class="box ex"><span class="lbl">Vì sao chọn $x$ đẹp?</span>Hệ số của $y,z$ lập thành $\begin{vmatrix}-1&3\\1&-4\end{vmatrix}=1$ — định thức bằng $1$ ⇒ giải ra luôn nguyên (Ch. V).</div><div class="callout">Thử: $x=2\Rightarrow(2,0,-1)$; $x=3\Rightarrow(3,11,2)$ — hai điểm đã tìm ở trên.</div>`,
            say: "Vì sao chọn x lại đẹp? Khi x là ẩn tự do, ta phải giải hệ cho y và z, với ma trận hệ số trừ một, ba, một, trừ bốn. Định thức của ma trận này bằng trừ một nhân trừ bốn, trừ ba nhân một, bằng một. Theo chương năm, định thức bằng một thì nghiệm luôn là số nguyên nếu vế phải nguyên. Em thử: x bằng hai cho điểm hai, không, trừ một. x bằng ba cho điểm ba, mười một, hai. Trùng hai điểm ở cách ba." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên kiểm $\vec n_1\nparallel\vec n_2$.<br>• Quên đổi dấu thành phần giữa khi che cột.<br>• Nhầm dấu khi thay $z=-1$: $3z=-3$, $-4z=+4$.<br>• Cho rằng đáp án duy nhất: $\left(\frac73,\frac{11}3,0\right)$ hay $(3,11,2)$ đều đúng.</div>`,
            say: "Bốn bẫy. Một: không kiểm tra hai vector pháp có tỉ lệ hay không; nếu tỉ lệ thì hệ không cho đường thẳng. Hai: quên đổi dấu thành phần giữa khi che cột. Ba: nhầm dấu khi thay z bằng trừ một: ba z bằng trừ ba, nhưng trừ bốn z bằng cộng bốn. Bốn: tưởng đáp án duy nhất. Điểm bảy phần ba, mười một phần ba, không hay điểm ba, mười một, hai, chỉ phương nào tỉ lệ với một, mười một, ba đều đúng, chỉ cần thử lại." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Kiểm $\vec n_1\nparallel\vec n_2$ trước.<br>② $\vec v=\vec n_1\times\vec n_2$ (che cột, đổi dấu giữa).<br>③ Điểm: cho một ẩn một giá trị đẹp, giải hai ẩn còn lại.<br>④ Thử: $\langle\vec v,\vec n_i\rangle=0$ và thay điểm vào cả hai phương trình.</div>`,
            say: "Tổng kết bốn điều. Một: kiểm tra hai vector pháp không tỉ lệ trước tiên. Hai: chỉ phương là tích hữu hướng của hai vector pháp, che cột và đổi dấu thành phần giữa. Ba: điểm là một nghiệm riêng, cho một ẩn một giá trị đẹp rồi giải hai ẩn còn lại. Bốn: thử bằng tích vô hướng của chỉ phương với từng vector pháp, và thay điểm vào cả hai phương trình." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span>$M_0(2,0,-1)$, $\ \vec v=(1,11,3)$.<br>Cũng đúng: $M_0\left(\frac73,\frac{11}3,0\right)$; $(3,11,2)$; chỉ phương $k(1,11,3)$, $k\neq0$.</div>`,
            say: "Đáp số. Một điểm là M không bằng hai, không, trừ một, và vector chỉ phương là v bằng một, mười một, ba. Các đáp án khác cũng đúng: điểm bảy phần ba, mười một phần ba, không; điểm ba, mười một, hai; chỉ phương là bội khác không bất kỳ của một, mười một, ba. Cảm ơn em đã xem, hẹn gặp ở video bài bốn." }
        ]}
      ]}
    ]
  };
})();
