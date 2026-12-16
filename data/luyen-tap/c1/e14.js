/* Video giải bài — Chương 1, e14: Bài 14 — Giáo trình (góc: mặt–mặt, đường–đường, đường–mặt) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e14"] = {
    id: "g-e14", title: "Bài 14 — Tính góc giữa hai mặt phẳng, hai đường thẳng, đường thẳng và mặt phẳng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 14 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tính các góc:<br>a) Của các mặt phẳng $P: x+y+z=3$, $P': 2x+y-z=4$.<br>b) Của các đường thẳng $D:\begin{cases}x-2y+z=4\\2x+y-z=0\end{cases}$, $D':\begin{cases}x+y+z=0\\2x+3y-z=0\end{cases}$.</div>`,
            say: "Chào em. Đây là video bài mười bốn, chương một. Đề hỏi ba góc. Ý a: góc giữa hai mặt phẳng P và P phẩy, cho bằng phương trình. Ý b: góc giữa hai đường thẳng D và D phẩy, mỗi đường cho dưới dạng giao của hai mặt phẳng. Em chú ý ở ý b, ta chưa có sẵn vector chỉ phương, phải tự tìm." },
          { html: R`<div class="box q"><span class="lbl">Đề bài (tiếp)</span>c) Của đường thẳng và mặt phẳng $D:\begin{cases}x+2y+z=0\\2x-y+zy=1\end{cases}$, $P: x+2z=3$.</div><div class="box warn"><span class="lbl">Lưu ý về đề ở ý c)</span>Giáo trình in “$2x-y+zy=1$”. Số hạng $zy$ làm phương trình <b>không còn bậc nhất</b> (không cho đường thẳng) ⇒ đây là <b>lỗi in</b>; đọc là $2x-y+z=1$.</div>`,
            say: "Ý c: góc giữa đường thẳng D và mặt phẳng P. Thầy phải lưu ý một lỗi in ở đề. Giáo trình in phương trình thứ hai của D là hai x trừ y cộng z y bằng một. Số hạng z nhân y làm phương trình không còn bậc nhất, nên hai phương trình sẽ không cho một đường thẳng. Vì vậy thầy đọc đó là hai x trừ y cộng z bằng một. Đây là lỗi in, không phải thầy tự sửa đề." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 — góc", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 10: góc</span><span class="chip c2">Bài toán 3 — Ch. I §4.3</span></div><table class="mini"><tr><td><b>Góc giữa</b></td><td><b>Vector dùng</b></td><td><b>Công thức</b></td></tr><tr><td>mặt – mặt</td><td>pháp tuyến</td><td>$\cos=|\cos(\vec n,\vec n')|$</td></tr><tr><td>đường – đường</td><td>chỉ phương</td><td>$\cos=|\cos(\vec v,\vec v')|$</td></tr><tr><td>đường – mặt</td><td>$\vec v$ và $\vec n$</td><td>$\sin=|\cos(\vec v,\vec n)|$</td></tr></table>`,
            say: "Nhận diện. Đây là dạng mười, các bài toán về góc, đúng Bài toán ba ở chương một mục bốn chấm ba. Ghi nhớ bảng này. Góc giữa hai mặt phẳng dùng hai vector pháp tuyến và lấy cô sin. Góc giữa hai đường thẳng dùng hai vector chỉ phương và lấy cô sin. Riêng góc giữa đường thẳng và mặt phẳng dùng vector chỉ phương và vector pháp tuyến, nhưng lấy sin, không phải cô sin." },
          { html: R`<div class="chips"><span class="chip c1">a) Cách 1: pháp tuyến</span><span class="chip c2">b) Cách 1: $\vec n_1\times\vec n_2$</span><span class="chip c3">b) Cách 2: giải hệ (Gauss)</span><span class="chip c4">c) Cách 1: $\sin$</span></div>`,
            say: "Số cách giải. Ý a có một cách, dùng hai vector pháp tuyến. Ý b có hai cách tìm chỉ phương của giao tuyến: cách một dùng tích hữu hướng của hai pháp tuyến, chương một. Cách hai giải hệ phương trình bằng khử Gauss, chương hai. Ý c chỉ có một cách, dùng công thức sin, kèm tìm chỉ phương bằng tích hữu hướng." },
          { html: R`<div class="box q"><span class="lbl">Mục tiêu video</span>Nhớ <b>đúng một câu</b>: mặt–mặt, đường–đường lấy $|\cos|$; đường–mặt lấy $\sin$. Và tính chỉ phương của giao tuyến không sai dấu.</div>`,
            say: "Mục tiêu video này là nhớ đúng một câu: mặt với mặt, đường với đường lấy trị tuyệt đối cô sin; đường với mặt lấy sin. Và tính chỉ phương của giao tuyến không sai dấu. Trước mỗi ý, em hãy dừng video và tự làm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ của Ch. I, II", scenes: [
        { title: "Bài toán 3, tích vô hướng, tích hữu hướng, khử Gauss", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — tích vô hướng</span>$\langle\vec u,\vec v\rangle=u_1v_1+u_2v_2+u_3v_3$, $\ \|\vec u\|=\sqrt{u_1^2+u_2^2+u_3^2}$, $$\cos(\vec u,\vec v)=\frac{\langle\vec u,\vec v\rangle}{\|\vec u\|\,\|\vec v\|}$$</div>`,
            say: "Lý thuyết một, chương một mục ba chấm năm, tích vô hướng. Tích vô hướng của u và v là u một v một cộng u hai v hai cộng u ba v ba. Độ dài của u là căn của tổng bình phương các thành phần. Cô sin của góc giữa hai vector bằng tích vô hướng chia tích hai độ dài." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — Bài toán 3</span>$$\cos(P,P')=|\cos(\vec n,\vec n')|,\qquad\cos(D,D')=|\cos(\vec v,\vec v')|,\qquad\sin(D,P)=|\cos(\vec v,\vec n)|$$ Mọi góc đều thuộc $[0^\circ,90^\circ]$ ⇒ có <b>trị tuyệt đối</b>.</div>`,
            say: "Lý thuyết hai, Bài toán ba, chương một mục bốn chấm ba. Cô sin góc hai mặt phẳng bằng trị tuyệt đối cô sin góc giữa hai pháp tuyến. Cô sin góc hai đường thẳng bằng trị tuyệt đối cô sin góc giữa hai chỉ phương. Sin góc giữa đường và mặt bằng trị tuyệt đối cô sin góc giữa chỉ phương và pháp tuyến. Mọi góc nằm trong khoảng không đến chín mươi độ, nên có trị tuyệt đối." },
          { html: R`<div class="box thm"><span class="lbl">Vì sao đường–mặt dùng $\sin$</span>$\vec n\perp$ mặt, nên góc $\varphi$ giữa đường và mặt cộng với góc $\theta$ giữa $\vec v$ và $\vec n$ bằng $90^\circ$ ⇒ $\sin\varphi=\cos\theta$.</div>`,
            say: "Vì sao đường và mặt dùng sin. Vector pháp tuyến vuông góc với mặt phẳng. Nếu đường thẳng nghiêng góc phi so với mặt phẳng, thì nó nghiêng góc chín mươi độ trừ phi so với pháp tuyến. Vậy sin của phi bằng cô sin của góc giữa chỉ phương và pháp tuyến. Hiểu như vậy em không bao giờ nhầm sin với cô sin." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 và Ch. II §3.5 — chỉ phương của giao tuyến</span>$D=P_1\cap P_2$ có chỉ phương $\vec v=\vec n_1\times\vec n_2$ (vuông góc cả hai pháp tuyến). Cách khác: giải hệ $\begin{cases}P_1\\P_2\end{cases}$ bằng khử Gauss, chọn ẩn tự do, đọc chỉ phương.</div>`,
            say: "Lý thuyết ba, tìm chỉ phương của đường cho dạng giao hai mặt phẳng. Đường D nằm trong cả hai mặt nên vuông góc với cả hai vector pháp tuyến, do đó chỉ phương là tích hữu hướng của hai pháp tuyến, theo chương một mục ba chấm sáu. Cách khác, chương hai mục ba chấm năm: giải hệ hai phương trình bằng khử Gauss, chọn một ẩn tự do, rồi đọc chỉ phương từ nghiệm." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: góc hai vector pháp tuyến", title: "Mặt – mặt: lấy trị tuyệt đối cô sin (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đọc $\vec n,\vec n'$, tính $\langle\vec n,\vec n'\rangle$, $\|\vec n\|$, $\|\vec n'\|$, rồi $\cos$ và góc.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Đọc vector pháp tuyến của hai mặt phẳng từ các hệ số. Tính tích vô hướng, hai độ dài, rồi cô sin của góc, cuối cùng tìm góc bằng arccos trên máy tính.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$P: x+y+z=3\Rightarrow\vec n=(1,1,1)$; $\ P': 2x+y-z=4\Rightarrow\vec n'=(2,1,-1)$</span></div><div class="step"><b class="n">2</b><span>$\langle\vec n,\vec n'\rangle=2+1-1=2$</span></div>`,
            say: "Bước một: vector pháp tuyến là các hệ số của x, y, z. Mặt phẳng P có n bằng một, một, một. Mặt phẳng P phẩy có n phẩy bằng hai, một, trừ một. Bước hai: tích vô hướng bằng một nhân hai bằng hai, cộng một nhân một bằng một, cộng một nhân trừ một bằng trừ một. Tổng hai cộng một trừ một bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$\|\vec n\|=\sqrt{1+1+1}=\sqrt3$, $\ \|\vec n'\|=\sqrt{4+1+1}=\sqrt6$, $\ \sqrt3\sqrt6=\sqrt{18}=3\sqrt2$</span></div>`,
            say: "Bước ba: độ dài. Độ dài n bằng căn của một cộng một cộng một, bằng căn ba. Độ dài n phẩy bằng căn của bốn cộng một cộng một, bằng căn sáu. Tích hai độ dài là căn ba nhân căn sáu, bằng căn mười tám. Mười tám bằng chín nhân hai, nên căn mười tám bằng ba căn hai." },
          { html: R`$$\cos(P,P')=\frac{|2|}{3\sqrt2}=\frac{2}{3\sqrt2}=\frac{\sqrt2}3,\qquad\widehat{(P,P')}=\arccos\frac{\sqrt2}3\approx61{,}87^\circ$$<div class="callout">Cách 1 ≈ 1 phút. Đáp số a): $\arccos\dfrac{\sqrt2}3\approx61{,}87^\circ$.</div>`,
            say: "Cô sin của góc bằng hai chia ba căn hai. Nhân tử và mẫu với căn hai: hai căn hai chia sáu, bằng căn hai chia ba, xấp xỉ không phẩy bốn bảy một bốn. Góc bằng arccos của căn hai chia ba, bấm máy ta được khoảng sáu mươi mốt phẩy tám bảy độ. Em nhớ chuyển máy tính sang chế độ độ. Cách này khoảng một phút." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: chỉ phương bằng tích hữu hướng", title: "Chỉ phương v = n1 × n2, rồi góc hai chỉ phương (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\vec v$ của $D$, $\vec v'$ của $D'$ bằng tích hữu hướng hai pháp tuyến, kiểm tra vuông góc, rồi tính $\cos(D,D')$.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Tính chỉ phương v của D và v phẩy của D phẩy, mỗi cái bằng tích hữu hướng của hai vector pháp tuyến. Nhớ kiểm tra vuông góc. Sau đó tính cô sin của góc giữa D và D phẩy.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$D$: $\vec n_1=(1,-2,1)$, $\vec n_2=(2,1,-1)$. $\ \vec v=\vec n_1\times\vec n_2$:</span></div>$$\begin{aligned}v_1&=(-2)(-1)-1\cdot1=1\\v_2&=1\cdot2-1\cdot(-1)=3\\v_3&=1\cdot1-(-2)\cdot2=5\end{aligned}$$`,
            say: "Bước một, chỉ phương của D. Hai pháp tuyến là một, trừ hai, một và hai, một, trừ một. Thành phần thứ nhất: trừ hai nhân trừ một bằng hai, trừ một nhân một bằng một, hai trừ một bằng một. Thành phần thứ hai: một nhân hai bằng hai, trừ một nhân trừ một bằng một, hai cộng một bằng ba. Thành phần thứ ba: một nhân một bằng một, trừ trừ hai nhân hai bằng cộng bốn, một cộng bốn bằng năm. Vậy v bằng một, ba, năm." },
          { html: R`<div class="callout">Thử: $\langle(1,3,5),(1,-2,1)\rangle=1-6+5=0$ ✔; $\ \langle(1,3,5),(2,1,-1)\rangle=2+3-5=0$ ✔.</div><div class="step"><b class="n">2</b><span>$D'$: $\vec n_3=(1,1,1)$, $\vec n_4=(2,3,-1)$ ⇒ $\vec v'=(-4,3,1)$</span></div>`,
            say: "Thử ngay v vuông góc với hai pháp tuyến. Một trừ sáu cộng năm bằng không. Hai cộng ba trừ năm bằng không. Đúng. Bước hai, chỉ phương của D phẩy: hai pháp tuyến là một, một, một và hai, ba, trừ một. Thành phần thứ nhất: một nhân trừ một trừ một nhân ba, bằng trừ một trừ ba, bằng trừ bốn. Thành phần thứ hai: một nhân hai trừ một nhân trừ một, bằng hai cộng một, bằng ba. Thành phần thứ ba: một nhân ba trừ một nhân hai, bằng một. Vậy v phẩy bằng trừ bốn, ba, một." },
          { html: R`<div class="callout">Thử: $\langle(-4,3,1),(1,1,1)\rangle=0$ ✔; $\ \langle(-4,3,1),(2,3,-1)\rangle=-8+9-1=0$ ✔.</div><div class="step"><b class="n">3</b><span>$\langle\vec v,\vec v'\rangle=-4+9+5=10$, $\ \|\vec v\|=\sqrt{35}$, $\ \|\vec v'\|=\sqrt{26}$</span></div>`,
            say: "Thử v phẩy: trừ bốn cộng ba cộng một bằng không; trừ tám cộng chín trừ một bằng không. Đúng. Bước ba: tích vô hướng của v và v phẩy là một nhân trừ bốn bằng trừ bốn, ba nhân ba bằng chín, năm nhân một bằng năm. Tổng trừ bốn cộng chín cộng năm bằng mười. Độ dài v bằng căn của một cộng chín cộng hai mươi lăm, bằng căn ba mươi lăm. Độ dài v phẩy bằng căn của mười sáu cộng chín cộng một, bằng căn hai mươi sáu." },
          { html: R`$$\cos(D,D')=\frac{|10|}{\sqrt{35}\sqrt{26}}=\frac{10}{\sqrt{910}}\ \Rightarrow\ \widehat{(D,D')}=\arccos\frac{10}{\sqrt{910}}\approx70{,}64^\circ$$<div class="callout">Cách 1 ≈ 3 phút. Đáp số b): $\arccos\dfrac{10}{\sqrt{910}}\approx70{,}64^\circ$.</div>`,
            say: "Bước bốn: cô sin bằng mười chia căn ba mươi lăm nhân căn hai mươi sáu, tức mười chia căn chín trăm mười, vì ba mươi lăm nhân hai mươi sáu bằng chín trăm mười. Căn chín trăm mười xấp xỉ ba mươi phẩy một sáu sáu, nên cô sin khoảng không phẩy ba ba một lăm. Góc bằng arccos, khoảng bảy mươi phẩy sáu bốn độ. Cách một mất khoảng ba phút." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: giải hệ để tìm chỉ phương (Gauss)", title: "Chọn ẩn tự do, đọc chỉ phương từ nghiệm (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $D$: giải hệ theo ẩn tự do $z$, đọc chỉ phương. Với $D'$ (hệ thuần nhất, đường qua gốc): cộng hai phương trình để khử $z$.</div>`,
            say: "Ý b, cách hai. Em hãy dừng video và thử làm theo cách này trước. Với D, giải hệ hai phương trình theo ẩn tự do z, rồi đọc chỉ phương từ nghiệm. Với D phẩy, hệ thuần nhất vì vế phải bằng không, nên đường đi qua gốc. Em thử cộng hai phương trình để khử z.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$D$: cộng hai phương trình: $(x-2y+z)+(2x+y-z)=4+0\Rightarrow3x-y=4$</span></div><div class="step"><b class="n">2</b><span>Từ $2x+y-z=0$: $y=z-2x$ ⇒ $3x-(z-2x)=4\Rightarrow5x=z+4$</span></div>`,
            say: "Bước một, với D. Cộng hai phương trình, z triệt tiêu: x cộng hai x là ba x, trừ hai y cộng y là trừ y, z trừ z là không, vế phải bốn cộng không. Ta được ba x trừ y bằng bốn. Bước hai: từ phương trình thứ hai, y bằng z trừ hai x. Thế vào: ba x trừ z cộng hai x bằng bốn, tức năm x bằng z cộng bốn." },
          { html: R`$$x=\frac{z+4}5,\qquad y=z-2x=\frac{5z-2z-8}5=\frac{3z-8}5$$<div class="callout">Tăng $z$ thêm $5$: $x$ tăng $1$, $y$ tăng $3$ ⇒ chỉ phương $\vec v\parallel(1,3,5)$ ✔ (khớp Cách 1).</div>`,
            say: "Vậy x bằng z cộng bốn chia năm. Còn y bằng z trừ hai x, bằng năm z trừ hai z trừ tám, chia năm, tức ba z trừ tám chia năm. Đọc chỉ phương: khi z tăng thêm năm thì x tăng thêm một, y tăng thêm ba. Vậy chỉ phương là một, ba, năm, khớp với cách một." },
          { html: R`<div class="step"><b class="n">3</b><span>$D'$: cộng $x+y+z=0$ và $2x+3y-z=0$: $3x+4y=0$</span></div>$$y=3t,\ x=-4t,\ z=-x-y=4t-3t=t\ \Rightarrow\ \vec v'\parallel(-4,3,1)$$`,
            say: "Bước ba, với D phẩy. Cộng hai phương trình, z triệt tiêu, ta được ba x cộng bốn y bằng không. Chọn y bằng ba t thì x bằng trừ bốn t. Từ phương trình đầu, z bằng trừ x trừ y, bằng bốn t trừ ba t, bằng t. Vậy chỉ phương là trừ bốn, ba, một, khớp với cách một." },
          { html: R`<div class="callout">Từ đây giống Cách 1: $\cos=\dfrac{10}{\sqrt{35}\sqrt{26}}=\dfrac{10}{\sqrt{910}}\Rightarrow\approx70{,}64^\circ$. Cách 2 ≈ 4 phút — dài hơn vì phải giải hai hệ.</div>`,
            say: "Phần còn lại giống hệt cách một: tích vô hướng bằng mười, hai độ dài căn ba mươi lăm và căn hai mươi sáu, cô sin bằng mười chia căn chín trăm mười, góc khoảng bảy mươi phẩy sáu bốn độ. Cách hai mất khoảng bốn phút, dài hơn vì phải giải hai hệ phương trình, nhưng không cần nhớ công thức tích hữu hướng." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1: sin của góc đường – mặt", title: "Dùng sin, không phải cos (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đọc $2x-y+z=1$ (lỗi in). Tính $\vec v=\vec n_1\times\vec n_2$ của $D$, đọc $\vec n$ của $P$, rồi $\sin=\dfrac{|\langle\vec v,\vec n\rangle|}{\|\vec v\|\|\vec n\|}$.</div>`,
            say: "Ý c. Em hãy dừng video và thử làm theo cách này trước. Đọc phương trình thứ hai của D là hai x trừ y cộng z bằng một. Tính chỉ phương v bằng tích hữu hướng hai pháp tuyến, đọc pháp tuyến n của P, rồi tính sin của góc. Nhớ: đường với mặt phải dùng sin.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$D$: $\vec n_1=(1,2,1)$, $\vec n_2=(2,-1,1)$; $\ \vec v=\vec n_1\times\vec n_2$:</span></div>$$\begin{aligned}v_1&=2\cdot1-1\cdot(-1)=3\\v_2&=1\cdot2-1\cdot1=1\\v_3&=1\cdot(-1)-2\cdot2=-5\end{aligned}$$`,
            say: "Bước một, chỉ phương của D. Hai pháp tuyến là một, hai, một và hai, trừ một, một. Thành phần thứ nhất: hai nhân một bằng hai, trừ một nhân trừ một bằng cộng một, hai cộng một bằng ba. Thành phần thứ hai: một nhân hai bằng hai, trừ một nhân một bằng một, hai trừ một bằng một. Thành phần thứ ba: một nhân trừ một bằng trừ một, trừ hai nhân hai bằng trừ bốn, trừ một trừ bốn bằng trừ năm. Vậy v bằng ba, một, trừ năm." },
          { html: R`<div class="callout">Thử: $\langle(3,1,-5),(1,2,1)\rangle=3+2-5=0$ ✔; $\ \langle(3,1,-5),(2,-1,1)\rangle=6-1-5=0$ ✔.</div><div class="step"><b class="n">2</b><span>$P: x+2z=3\Rightarrow\vec n=(1,0,2)$ (hệ số của $y$ bằng $0$)</span></div>`,
            say: "Thử: ba cộng hai trừ năm bằng không; sáu trừ một trừ năm bằng không. Chỉ phương đúng. Bước hai: mặt phẳng P là x cộng hai z bằng ba. Không có số hạng y, nên hệ số của y bằng không. Vector pháp tuyến n bằng một, không, hai. Đừng bỏ qua thành phần không, nếu bỏ em sẽ tính sai độ dài." },
          { html: R`<div class="step"><b class="n">3</b><span>$\langle\vec v,\vec n\rangle=3\cdot1+1\cdot0+(-5)\cdot2=-7$</span></div><div class="step"><b class="n">4</b><span>$\|\vec v\|=\sqrt{9+1+25}=\sqrt{35}$, $\ \|\vec n\|=\sqrt{1+0+4}=\sqrt5$</span></div>`,
            say: "Bước ba: tích vô hướng của v và n. Ba nhân một bằng ba, một nhân không bằng không, trừ năm nhân hai bằng trừ mười. Tổng ba cộng không trừ mười bằng trừ bảy. Bước bốn: độ dài v bằng căn của chín cộng một cộng hai mươi lăm, bằng căn ba mươi lăm. Độ dài n bằng căn của một cộng không cộng bốn, bằng căn năm." },
          { html: R`$$\sin\varphi=\frac{|-7|}{\sqrt{35}\sqrt5}=\frac7{\sqrt{175}}=\frac7{5\sqrt7}=\frac{\sqrt7}5\ \Rightarrow\ \varphi=\arcsin\frac{\sqrt7}5\approx31{,}95^\circ$$<div class="callout">Căn ba mươi lăm nhân căn năm là căn một trăm bảy mươi lăm $=5\sqrt7$.</div>`,
            say: "Bước năm: sin của góc bằng trị tuyệt đối trừ bảy chia căn ba mươi lăm nhân căn năm. Căn ba mươi lăm nhân căn năm bằng căn một trăm bảy mươi lăm, mà một trăm bảy mươi lăm bằng hai mươi lăm nhân bảy, nên bằng năm căn bảy. Vậy sin bằng bảy chia năm căn bảy, bằng căn bảy chia năm, khoảng không phẩy năm hai chín. Góc bằng arcsin, khoảng ba mươi mốt phẩy chín lăm độ." },
          { html: R`<div class="box warn"><span class="lbl">Nếu dùng nhầm $\cos$</span>$\arccos\dfrac{\sqrt7}5\approx58{,}05^\circ$ — là góc <b>phụ</b> ($31{,}95^\circ+58{,}05^\circ=90^\circ$). Đáp số đúng của c) là $31{,}95^\circ$.</div><div class="callout">Cách 1 ≈ 3 phút. Đáp số c): $\arcsin\dfrac{\sqrt7}5\approx31{,}95^\circ$.</div>`,
            say: "Bẫy lớn nhất của bài. Nếu em dùng nhầm cô sin thì ra arccos của căn bảy chia năm, khoảng năm mươi tám phẩy không năm độ. Đó là góc phụ của góc đúng, vì ba mươi mốt phẩy chín lăm cộng năm mươi tám phẩy không năm bằng chín mươi độ. Một đáp số hợp lý nhưng sai, rất dễ bị chấm sai mà không nhận ra. Đáp số đúng của ý c là khoảng ba mươi mốt phẩy chín lăm độ." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý · cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a) pháp tuyến</td><td>Ch. I §3.5, §4.3</td><td>≈ 1 phút</td><td>🏆 duy nhất</td></tr><tr><td>b) Cách 1 tích hữu hướng</td><td>Ch. I §3.6</td><td>≈ 3 phút</td><td>🏆 nhanh</td></tr><tr><td>b) Cách 2 Gauss</td><td>Ch. II §3.5</td><td>≈ 4 phút</td><td>quên tích hữu hướng</td></tr><tr><td>c) $\sin$</td><td>Ch. I §4.3</td><td>≈ 3 phút</td><td>🏆 duy nhất</td></tr></table>`,
            say: "Bảng so sánh. Ý a: chỉ một cách, khoảng một phút. Ý b: cách một dùng tích hữu hướng khoảng ba phút, nhanh hơn. Cách hai dùng khử Gauss khoảng bốn phút, dài hơn vì phải giải hai hệ, nhưng dùng được khi em quên công thức tích hữu hướng. Ý c: chỉ một cách, dùng sin, khoảng ba phút." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Tích hữu hướng</b> cho chỉ phương (Cách 1 ở b, c) — nhanh hơn giải hệ. Quy tắc: mặt–mặt, đường–đường lấy $|\cos|$; đường–mặt lấy $\sin$ .</div>`,
            say: "Cho bài này, cách nên chọn là dùng tích hữu hướng để tìm chỉ phương, ở ý b và ý c, nhanh hơn giải hệ. Quy tắc cần nhớ: mặt với mặt và đường với đường lấy trị tuyệt đối cô sin. Đường với mặt lấy sin, vì góc với pháp tuyến phụ với góc cần tìm." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Đề cho đường dạng <b>giao hai mặt</b> ⇒ chỉ phương $=\vec n_1\times\vec n_2$ (và thử vuông góc). Gặp chữ “góc” ⇒ viết ngay: <i>mặt–mặt $|\cos|$, đường–đường $|\cos|$, đường–mặt $\sin$</i> rồi mới thay số.</div>`,
            say: "Quy tắc khi gặp bài tương tự. Đề cho đường dạng giao hai mặt phẳng thì chỉ phương là tích hữu hướng hai pháp tuyến, và thử luôn vuông góc. Gặp chữ góc, việc đầu tiên là viết ra: mặt mặt trị tuyệt đối cô sin, đường đường trị tuyệt đối cô sin, đường mặt sin. Viết ra rồi mới thay số, như vậy không nhầm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử chỉ phương — 10 giây</span>Mỗi chỉ phương phải vuông góc <b>cả hai</b> pháp tuyến: $\langle(1,3,5),(1,-2,1)\rangle=0$, $\langle(1,3,5),(2,1,-1)\rangle=0$ ✔. Nếu ra khác $0$ ⇒ sai dấu tích hữu hướng.</div>`,
            say: "Mẹo thứ nhất, thử chỉ phương trong mười giây. Mỗi chỉ phương phải vuông góc với cả hai vector pháp tuyến. Hai tích vô hướng này phải cùng bằng không. Nếu ra khác không, em đã sai dấu ở tích hữu hướng, nhất là thành phần thứ hai. Phép thử này nhanh và bắt được lỗi phổ biến nhất của bài." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Phân biệt $\sin$ / $\cos$ bằng trường hợp đặc biệt</span>Đường <b>vuông góc</b> mặt ⇒ $\vec v\parallel\vec n$ ⇒ $|\cos(\vec v,\vec n)|=1$ ⇒ $\sin\varphi=1$ ⇒ $\varphi=90^\circ$ ✔. Đường <b>song song</b> mặt ⇒ $\langle\vec v,\vec n\rangle=0$ ⇒ $\sin=0$ ✔. Dùng $\cos$ thì ngược lại.</div>`,
            say: "Mẹo thứ hai, phân biệt sin và cô sin bằng hai trường hợp đặc biệt. Nếu đường vuông góc mặt thì chỉ phương song song pháp tuyến, trị tuyệt đối cô sin bằng một, và góc đường mặt là chín mươi độ, đúng với sin bằng một. Nếu đường song song mặt thì tích vô hướng bằng không, sin bằng không, góc bằng không, cũng đúng. Dùng cô sin thì cả hai trường hợp đều sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Đường–mặt dùng $\cos$ — <b>sai</b>, phải $\sin$.<br>• Quên trị tuyệt đối: góc luôn trong $[0^\circ,90^\circ]$, không ra góc tù.<br>• c) đề in “$zy$” là lỗi in — đọc $z$.<br>• Quên thành phần $0$ trong pháp tuyến ($x+2z=3$ có $\vec n=(1,0,2)$).<br>• Máy tính để chế độ radian thay vì độ.</div>`,
            say: "Các bẫy hay gặp. Một: đường với mặt dùng cô sin, sai, phải dùng sin. Hai: quên trị tuyệt đối, ra góc tù, trong khi góc giữa hai đường hay hai mặt luôn nằm trong khoảng không đến chín mươi độ. Ba: ý c đề in z y là lỗi in, đọc là z. Bốn: bỏ quên thành phần không trong vector pháp tuyến, như mặt x cộng hai z bằng ba có n bằng một, không, hai. Năm: để máy tính ở chế độ radian khi cần đổi ra độ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 14", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $\cos=\dfrac{\sqrt2}3$ ⇒ $\approx61{,}87^\circ$.<br>b) $\vec v=(1,3,5)$, $\vec v'=(-4,3,1)$, $\cos=\dfrac{10}{\sqrt{910}}$ ⇒ $\approx70{,}64^\circ$.<br>c) (đọc $2x-y+z=1$) $\vec v=(3,1,-5)$, $\vec n=(1,0,2)$, $\sin=\dfrac{\sqrt7}5$ ⇒ $\approx31{,}95^\circ$.</div>`,
            say: "Tóm tắt bài mười bốn. Ý a: cô sin bằng căn hai chia ba, góc khoảng sáu mươi mốt phẩy tám bảy độ. Ý b: chỉ phương một, ba, năm và trừ bốn, ba, một, cô sin bằng mười chia căn chín trăm mười, góc khoảng bảy mươi phẩy sáu bốn độ. Ý c, đọc đề là hai x trừ y cộng z bằng một: chỉ phương ba, một, trừ năm, pháp tuyến một, không, hai, sin bằng căn bảy chia năm, góc khoảng ba mươi mốt phẩy chín lăm độ." },
          { html: R`<div class="callout">🎯 Đề thi: <b>mặt–mặt, đường–đường: $|\cos|$; đường–mặt: $\sin$</b>. Đường dạng giao hai mặt ⇒ $\vec v=\vec n_1\times\vec n_2$, thử vuông góc 2 pháp tuyến. Góc luôn trong $[0^\circ,90^\circ]$.</div>`,
            say: "Chiến lược thi. Mặt với mặt và đường với đường dùng trị tuyệt đối cô sin; đường với mặt dùng sin. Đường cho dạng giao hai mặt thì chỉ phương là tích hữu hướng hai pháp tuyến, nhớ thử vuông góc. Góc luôn nằm trong khoảng không đến chín mươi độ. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu ba đáp số vừa rồi." }
        ]}
      ]}
    ]
  };
})();
