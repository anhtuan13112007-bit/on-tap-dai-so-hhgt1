/* Video giải bài — Chương 2, e25: Bài 25 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e25"] = {
    id: "g-e25", title: "Bài 25 — phương trình ma trận khi ma trận không vuông: giải đồng thời các hệ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 25 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A=\begin{pmatrix}1&-1&3\\2&-1&4\end{pmatrix}$, $C=\begin{pmatrix}1&2\\3&1\end{pmatrix}$. Bằng cách giải đồng thời các hệ phương trình, tìm ma trận $X$ sao cho $AX=C$.</div>`,
            say: "Chào em. Đây là video giải Bài hai mươi lăm của giáo trình, chương hai. Đề cho hai ma trận: A có hai dòng ba cột, C có hai dòng hai cột. Yêu cầu: bằng cách giải đồng thời các hệ phương trình, tìm ma trận X sao cho A nhân X bằng C. Bài này có một điểm khác với các bài phương trình ma trận quen thuộc, và thầy sẽ chỉ ra ngay ở phần đầu. Em xem thật chậm nhé." },
          { html: R`<div class="chips"><span class="chip c1">$A$ cấp $2\times3$ — <b>không vuông</b></span><span class="chip c2">$C$ cấp $2\times2$</span><span class="chip c3">“giải đồng thời các hệ”</span></div><div class="callout">Thầy gạch chân: <b>$A$ không vuông</b> ⇒ không có $A^{-1}$ ⇒ <b>không được viết $X=A^{-1}C$</b>.</div>`,
            say: "Thầy gạch chân ba chỗ. Một: A có hai dòng ba cột, ma trận không vuông. Hai: cụm từ giải đồng thời các hệ phương trình, đây là gợi ý về phương pháp. Ba, quan trọng nhất: vì A không vuông nên không có ma trận nghịch đảo, em tuyệt đối không được viết X bằng A mũ trừ một nhân C. Đó là bẫy lớn nhất của bài này, và rất nhiều bạn mắc phải." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 13 và ba cách cho cả bài", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 13 — phương trình ma trận $AX=C$</span><table class="mini"><tr><td><b>Tình huống</b></td><td><b>Cách</b></td></tr><tr><td>$A$ vuông, khả nghịch</td><td>$X=A^{-1}C$</td></tr><tr><td>$A$ không vuông / suy biến</td><td>Giải theo cột</td></tr></table></div>`,
            say: "Bài này thuộc dạng mười ba của chương hai: giải phương trình ma trận A X bằng C. Có hai tình huống. Nếu A vuông và khả nghịch, ta nhân hai vế với A mũ trừ một về bên trái, được X bằng A mũ trừ một nhân C. Nếu A không vuông hoặc không khả nghịch, không có A mũ trừ một, ta phải giải theo từng cột của X. Bài hai mươi lăm thuộc tình huống thứ hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: giải đồng thời trên $(A\mid C)$ — Ch. II §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: giải riêng từng cột — Ch. II §3.5</span></div><div class="chips"><span class="chip c3">Cách 3: nghiệm riêng + Ker, Ker = tích có hướng — Ch. I §3.6, Ch. IV</span></div>`,
            say: "Bài này có ba cách. Cách một, đúng như đề yêu cầu: giải đồng thời trên ma trận mở rộng A gạch đứng C, kiến thức chương hai mục ba chấm năm. Cách hai: giải riêng từng cột của X, cùng kiến thức nhưng làm hai lần. Cách ba, liên chương: nghiệm riêng cộng với hạch của A, trong đó hạch được sinh ra bởi tích có hướng của hai dòng, kiến thức chương một mục ba chấm sáu và chương bốn. Cuối video thầy so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho ba cách", scenes: [
        { title: "Nhân theo cột và hệ phương trình", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — nhân ma trận theo cột</span>Cột $j$ của $AX$ bằng $A\cdot(\text{cột }j\text{ của }X)$. Vậy với $X=(X_1\ X_2)$, $C=(C_1\ C_2)$:$$AX=C\iff AX_1=C_1\ \text{ và }\ AX_2=C_2.$$</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục hai chấm ba. Khi nhân A với X, cột thứ j của tích bằng A nhân cột thứ j của X. Vì vậy nếu viết X gồm hai cột X một và X hai, C gồm hai cột C một và C hai, thì phương trình A X bằng C tương đương với hai hệ phương trình độc lập: A X một bằng C một, và A X hai bằng C hai. Hai hệ này có cùng ma trận hệ số A." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5–3.6 — Gauss và biện luận</span>Khử Gauss trên $(A\mid C)$ <b>một lần</b> cho cả hai vế phải. Nếu $\operatorname{rank}A=r$ bằng số dòng thì <b>không có $0=b\neq0$</b> ⇒ luôn có nghiệm, bậc tự do $n-r$.</div>`,
            say: "Lý thuyết thứ hai, chương hai mục ba chấm năm và ba chấm sáu. Hai hệ cùng ma trận hệ số nên ta khử Gauss một lần trên ma trận mở rộng A gạch đứng C, với hai cột bên phải. Nếu hạng của A bằng số dòng, thì khi khử không bao giờ xuất hiện dòng không bằng số khác không, tức hệ luôn có nghiệm. Số tham số tự do là số ẩn trừ hạng. Với bài này là ba trừ hai, bằng một cho mỗi cột." }
        ]},
        { title: "Công cụ cho Cách 3 (liên chương)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV — nghiệm tổng quát</span>Nghiệm của $Ax=b$ = <b>một nghiệm riêng</b> $+$ <b>nghiệm tổng quát của $Ax=0$</b> (chính là $\operatorname{Ker}A$).</div><div class="box thm"><span class="lbl">Ch. I §3.6 — tích có hướng</span>$\vec a\times\vec b$ vuông góc với cả $\vec a$ và $\vec b$.</div>`,
            say: "Công cụ cho cách ba. Thứ nhất, chương bốn: nghiệm tổng quát của hệ A x bằng b bằng một nghiệm riêng cộng với nghiệm tổng quát của hệ thuần nhất A x bằng không, mà tập đó chính là hạch của A, ký hiệu Ker A. Thứ hai, chương một mục ba chấm sáu: tích có hướng của hai vectơ vuông góc với cả hai vectơ đó." },
          { html: R`$x\in\operatorname{Ker}A\iff$ mỗi dòng của $A$ nhân vô hướng với $x$ bằng $0$ $\iff x\perp$ cả hai dòng. Hai dòng độc lập trong $\mathbb R^3$ ⇒ $\operatorname{Ker}A$ là <b>một đường thẳng</b>, sinh bởi tích có hướng của hai dòng.`,
            say: "Nối hai ý trên. Vectơ x thuộc hạch của A khi và chỉ khi mỗi dòng của A nhân vô hướng với x bằng không, tức x vuông góc với cả hai dòng. Trong không gian ba chiều, hai dòng không cùng phương thì tập các vectơ vuông góc với cả hai là một đường thẳng, và tích có hướng của hai dòng là một vectơ chỉ phương của đường thẳng đó. Đây là cách đọc hạch mà không cần khử Gauss." }
        ]}
      ]},

      /* ================= BƯỚC 0 ================= */
      { sec: "Bước 0 — Cấp của X", title: "Ghi cấp trước khi làm", scenes: [
        { title: "Cấp của X và vì sao không có A⁻¹", kind: "practice", steps: [
          { html: R`$A$ cấp $2\times3$, $C$ cấp $2\times2$, $AX=C$ ⇒ $X$ cấp $3\times2$ ($3$ dòng vì $A$ có $3$ cột; $2$ cột vì $C$ có $2$ cột).$$X=\begin{pmatrix}x_1&y_1\\x_2&y_2\\x_3&y_3\end{pmatrix}=(X_1\ X_2)$$`,
            say: "Bước không: ghi cấp của X trước khi làm. A có hai dòng ba cột, nhân với X được C có hai dòng hai cột. Số dòng của X bằng số cột của A, là ba. Số cột của X bằng số cột của C, là hai. Vậy X có ba dòng hai cột, gồm sáu ẩn. Em viết cột một là x một, x hai, x ba, cột hai là y một, y hai, y ba." },
          { html: R`<div class="box warn"><span class="lbl">Không có $A^{-1}$</span>$A$ có $2$ dòng, $3$ cột ⇒ không vuông ⇒ không tồn tại $A^{-1}$ ⇒ <b>cấm</b> viết $X=A^{-1}C$.</div>`,
            say: "Nhắc lại cho chắc: ma trận nghịch đảo chỉ định nghĩa cho ma trận vuông. A có hai dòng, ba cột, không vuông, nên A mũ trừ một không tồn tại. Viết X bằng A mũ trừ một nhân C là sai ngay từ dòng đầu, và sẽ mất điểm. Thay vào đó, ta dùng lý thuyết nhân theo cột và giải hai hệ phương trình." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Giải đồng thời trên (A | C) (≈ 4 phút)", title: "Một lần khử Gauss cho cả hai cột", scenes: [
        { title: "Khử Gauss ma trận mở rộng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Lập $(A\mid C)$, khử Gauss–Jordan, rồi đọc nghiệm của <b>từng cột</b>. Chú ý: mỗi cột có <b>một biến tự do</b>.</div>`,
            say: "Cách một, cách thầy khuyên dùng. Em hãy dừng video và thử làm: lập ma trận mở rộng A gạch đứng C, khử Gauss Jordan, rồi đọc nghiệm của từng cột. Chú ý: hạng của A là hai nhưng có ba ẩn, nên mỗi cột của X có một biến tự do. Em thử làm rồi hãy xem lời giải.", wait: 90 },
          { html: R`Mở rộng $(A\mid C)$, mỗi dòng viết (trái | phải):<div class="callout">$D_1=(1,-1,3\mid1,2)$<br>$D_2=(2,-1,4\mid3,1)$</div>`,
            say: "Lập ma trận mở rộng. Dòng một: một, trừ một, ba, gạch đứng, một, hai. Dòng hai: hai, trừ một, bốn, gạch đứng, ba, một. Ba cột đầu là ma trận A, hai cột sau là hai cột của C. Từ giờ mọi phép biến đổi dòng làm đồng thời lên cả hai vế phải." },
          { html: R`$D_2\leftarrow D_2-2D_1$:<div class="callout">$D_2=(2-2,\ -1+2,\ 4-6\mid3-2,\ 1-4)$<br>$D_2=(0,\ 1,\ -2\mid1,\ -3)$</div>`,
            say: "Bước một: lấy dòng hai trừ hai lần dòng một, để khử số hai ở cột một. Từng ô: hai trừ hai bằng không. Trừ một cộng hai bằng một. Bốn trừ sáu bằng trừ hai. Bên phải: ba trừ hai bằng một, một trừ bốn bằng trừ ba. Dòng hai mới là không, một, trừ hai, gạch đứng, một, trừ ba." },
          { html: R`$D_1\leftarrow D_1+D_2$ (khử số $-1$ ở cột 2):<div class="callout">$D_1=(1,\ -1+1,\ 3-2\mid1+1,\ 2-3)$<br>$D_1=(1,\ 0,\ 1\mid2,\ -1)$</div>`,
            say: "Bước hai: lấy dòng một cộng dòng hai, để khử số trừ một ở cột hai. Từng ô: một cộng không bằng một. Trừ một cộng một bằng không. Ba trừ hai bằng một. Bên phải: một cộng một bằng hai, hai trừ ba bằng trừ một. Dòng một mới là một, không, một, gạch đứng, hai, trừ một. Ma trận đã ở dạng Gauss Jordan." },
          { html: R`$$\left(\begin{array}{rrr|rr}1&0&1&2&-1\\0&1&-2&1&-3\end{array}\right)$$Trụ ở cột $1,2$ ⇒ $\operatorname{rank}A=2\lt3$ ⇒ cột 3 là <b>biến tự do</b> cho mỗi hệ.`,
            say: "Kết quả của khử Gauss Jordan. Hai dòng, hai trụ ở cột một và cột hai, nên hạng của A bằng hai. Có ba ẩn mà chỉ hai trụ, nên biến thứ ba là biến tự do, cho cả hai hệ. Và vì hạng bằng số dòng, không có dòng nào dạng không bằng số khác không, nên cả hai hệ đều có nghiệm. Giờ ta đọc nghiệm từng cột." },
          { html: R`<b>Cột 1</b> (vế phải $2,\ 1$), đặt $x_3=s$:<div class="callout">$x_1+x_3=2\Rightarrow x_1=2-s$<br>$x_2-2x_3=1\Rightarrow x_2=1+2s$</div>`,
            say: "Đọc nghiệm cột một. Dòng một cho x một cộng x ba bằng hai. Đặt x ba bằng s, tham số tự do, suy ra x một bằng hai trừ s. Dòng hai cho x hai trừ hai x ba bằng một, suy ra x hai bằng một cộng hai s. Vậy cột một của X là hai trừ s, một cộng hai s, s." },
          { html: R`<b>Cột 2</b> (vế phải $-1,\ -3$), đặt $y_3=t$:<div class="callout">$y_1+y_3=-1\Rightarrow y_1=-1-t$<br>$y_2-2y_3=-3\Rightarrow y_2=-3+2t$</div>`,
            say: "Đọc nghiệm cột hai. Dòng một cho y một cộng y ba bằng trừ một. Đặt y ba bằng t, suy ra y một bằng trừ một trừ t. Dòng hai cho y hai trừ hai y ba bằng trừ ba, suy ra y hai bằng trừ ba cộng hai t. Chú ý: t là tham số độc lập với s, vì hai hệ độc lập nhau, em không dùng lại chữ s." },
          { html: R`$$X=\begin{pmatrix}2-s&-1-t\\1+2s&-3+2t\\s&t\end{pmatrix},\qquad s,t\in\mathbb R$$`,
            say: "Ghép hai cột lại, ta được ma trận X có dòng một là hai trừ s, trừ một trừ t. Dòng hai là một cộng hai s, trừ ba cộng hai t. Dòng ba là s, t. Với s và t là hai số thực tùy ý. Vậy phương trình có vô số nghiệm, phụ thuộc hai tham số." },
          { html: R`Thử với $s=t=0$: $X_0=\begin{pmatrix}2&-1\\1&-3\\0&0\end{pmatrix}$.<div class="callout">$AX_0$: dòng 1 $(1,-1,3)$: $2-1+0=1$ và $-1+3+0=2$ ✔<br>dòng 2 $(2,-1,4)$: $4-1=3$ và $-2+3=1$ ✔</div>`,
            say: "Thử lại với s và t bằng không, X không là ma trận hai, trừ một; một, trừ ba; không, không. Dòng một của A nhân cột một: một nhân hai, trừ một nhân một, ba nhân không, bằng một, đúng. Dòng một nhân cột hai: trừ một cộng ba bằng hai, đúng. Dòng hai của A nhân cột một: bốn trừ một bằng ba, đúng. Dòng hai nhân cột hai: trừ hai cộng ba bằng một, đúng. Vậy A X bằng C." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giải riêng từng cột (≈ 7 phút)", title: "Cùng đáp số, nhưng làm hai lần", scenes: [
        { title: "Hai hệ riêng biệt", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Giải hệ $AX_1=C_1$ rồi giải hệ $AX_2=C_2$ <b>độc lập</b>, mỗi hệ một lần khử Gauss. So sánh số phép biến đổi với Cách 1.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm: giải hệ A X một bằng C một, rồi giải hệ A X hai bằng C hai, mỗi hệ khử Gauss riêng. Em đếm xem tổng số phép biến đổi là bao nhiêu và so sánh với cách một. Cách này đúng, nhưng thầy muốn em thấy rõ nó chậm hơn bao nhiêu.", wait: 75 },
          { html: R`<b>Hệ 1:</b> $\begin{cases}x_1-x_2+3x_3=1\\2x_1-x_2+4x_3=3\end{cases}$<div class="callout">$D_2-2D_1$: $x_2-2x_3=1$<br>$D_1+D_2$: $x_1+x_3=2$</div>`,
            say: "Hệ thứ nhất, từ cột một của C. Phương trình một: x một trừ x hai cộng ba x ba bằng một. Phương trình hai: hai x một trừ x hai cộng bốn x ba bằng ba. Lấy phương trình hai trừ hai lần phương trình một: x hai trừ hai x ba bằng ba trừ hai, bằng một. Rồi cộng phương trình một với kết quả đó: x một cộng x ba bằng hai." },
          { html: R`Đặt $x_3=s$ ⇒ $x_1=2-s$, $x_2=1+2s$.<br><b>Hệ 2:</b> $\begin{cases}y_1-y_2+3y_3=2\\2y_1-y_2+4y_3=1\end{cases}$<div class="callout">$D_2-2D_1$: $y_2-2y_3=1-4=-3$<br>$D_1+D_2$: $y_1+y_3=2-3=-1$</div>`,
            say: "Từ hệ một, đặt x ba bằng s, ta được x một bằng hai trừ s, x hai bằng một cộng hai s. Sang hệ thứ hai, vế phải là hai và một. Lặp lại đúng các phép biến đổi cũ: phương trình hai trừ hai lần phương trình một, vế phải là một trừ bốn, bằng trừ ba, nên y hai trừ hai y ba bằng trừ ba. Rồi cộng phương trình một: y một cộng y ba bằng hai trừ ba, bằng trừ một." },
          { html: R`Đặt $y_3=t$ ⇒ $y_1=-1-t$, $y_2=-3+2t$:$$X=\begin{pmatrix}2-s&-1-t\\1+2s&-3+2t\\s&t\end{pmatrix}$$<div class="callout">Trùng Cách 1, nhưng <b>lặp lại hai phép biến đổi</b> ở hai hệ ⇒ chậm gấp đôi.</div>`,
            say: "Đặt y ba bằng t, ta được y một bằng trừ một trừ t, y hai bằng trừ ba cộng hai t. Ghép lại, đáp số trùng khớp hoàn toàn với cách một. Nhưng em thấy hai phép biến đổi dòng đã bị lặp lại ở cả hai hệ. Cách một làm hai phép cho cả hai cột cùng lúc, cách hai làm bốn phép. Với bài có nhiều cột vế phải hơn, sự chênh lệch còn lớn hơn nữa." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Nghiệm riêng + Ker, Ker = tích có hướng (≈ 4 phút)", title: "Liên chương: hình học giúp đọc ngay hạch của A", scenes: [
        { title: "Tìm Ker A bằng tích có hướng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tính tích có hướng của hai dòng của $A$ (xem như hai vectơ trong $\mathbb R^3$). Kiểm bằng tích vô hướng rằng nó thuộc $\operatorname{Ker}A$. Sau đó tìm nghiệm riêng với $x_3=0$.</div>`,
            say: "Cách ba, cách liên chương. Em hãy dừng video và thử làm: coi hai dòng của A là hai vectơ trong không gian ba chiều, tính tích có hướng của chúng. Kiểm bằng tích vô hướng rằng kết quả thuộc hạch của A. Rồi tìm một nghiệm riêng bằng cách cho biến thứ ba bằng không. Nếu em làm được, em sẽ thấy cách này tiện để kiểm tra.", wait: 90 },
          { html: R`$\vec a=(1,-1,3)$, $\vec b=(2,-1,4)$:$$\vec a\times\vec b=\left(\begin{vmatrix}-1&3\\-1&4\end{vmatrix},\ -\begin{vmatrix}1&3\\2&4\end{vmatrix},\ \begin{vmatrix}1&-1\\2&-1\end{vmatrix}\right)$$`,
            say: "Tính tích có hướng theo công thức ba định thức cấp hai, chương một mục ba chấm sáu. Thành phần thứ nhất: định thức của trừ một, ba; trừ một, bốn. Thành phần thứ hai: trừ đi định thức của một, ba; hai, bốn. Thành phần thứ ba: định thức của một, trừ một; hai, trừ một. Thầy tính từng cái ở bước sau." },
          { html: R`<div class="callout">$(-1)\cdot4-3\cdot(-1)=-4+3=-1$<br>$-(1\cdot4-3\cdot2)=-(4-6)=2$<br>$1\cdot(-1)-(-1)\cdot2=-1+2=1$</div>$$\vec a\times\vec b=(-1,\ 2,\ 1)=:\vec v$$`,
            say: "Thành phần thứ nhất: trừ một nhân bốn là trừ bốn, trừ ba nhân trừ một là cộng ba, tổng là trừ một. Thành phần thứ hai: một nhân bốn trừ ba nhân hai là bốn trừ sáu, bằng trừ hai, lấy đối là hai. Thành phần thứ ba: một nhân trừ một trừ trừ một nhân hai, bằng trừ một cộng hai, bằng một. Vậy tích có hướng là trừ một, hai, một. Gọi là vectơ v." },
          { html: R`Kiểm bằng tích vô hướng:<div class="callout">$(1,-1,3)\cdot(-1,2,1)=-1-2+3=0$<br>$(2,-1,4)\cdot(-1,2,1)=-2-2+4=0$</div>$\vec v\in\operatorname{Ker}A$, và $\operatorname{rank}A=2$ ⇒ $\operatorname{Ker}A=\{\lambda\vec v\}$.`,
            say: "Kiểm tra bằng tích vô hướng. Dòng một nhân v: một nhân trừ một, trừ một nhân hai, ba nhân một, bằng trừ một, trừ hai, cộng ba, bằng không. Dòng hai nhân v: hai nhân trừ một, trừ một nhân hai, bốn nhân một, bằng trừ hai trừ hai cộng bốn, bằng không. Vậy v thuộc hạch của A, và vì hạng bằng hai nên hạch chỉ có một chiều, gồm các vectơ lambda nhân v." },
          { html: R`Nghiệm riêng, đặt $x_3=0$: hệ $\begin{cases}x_1-x_2=c_1\\2x_1-x_2=c_2\end{cases}$ ⇒ $x_1=c_2-c_1$, $x_2=c_2-2c_1$.<div class="callout">Cột 1 $(c_1,c_2)=(1,3)$: $x_1=2$, $x_2=1$<br>Cột 2 $(c_1,c_2)=(2,1)$: $x_1=-1$, $x_2=-3$</div>`,
            say: "Tìm nghiệm riêng bằng cách cho biến thứ ba bằng không. Hệ còn lại hai ẩn: x một trừ x hai bằng c một, hai x một trừ x hai bằng c hai. Trừ hai phương trình, x một bằng c hai trừ c một, rồi x hai bằng x một trừ c một. Với cột một, c một bằng một, c hai bằng ba, ta được x một bằng hai, x hai bằng một. Với cột hai, c một bằng hai, c hai bằng một, ta được x một bằng trừ một, x hai bằng trừ ba." },
          { html: R`$$X=\begin{pmatrix}2&-1\\1&-3\\0&0\end{pmatrix}+\begin{pmatrix}-1\\2\\1\end{pmatrix}\begin{pmatrix}s&t\end{pmatrix}=\begin{pmatrix}2-s&-1-t\\1+2s&-3+2t\\s&t\end{pmatrix}$$<div class="callout">Trùng Cách 1, Cách 2 ✔</div>`,
            say: "Nghiệm tổng quát là nghiệm riêng cộng với bội của vectơ v, ở mỗi cột. Viết gọn thành tích của cột v và dòng s, t. Cột một là hai, một, không, cộng s nhân trừ một, hai, một. Cột hai là trừ một, trừ ba, không, cộng t nhân trừ một, hai, một. Kết quả giống hệt hai cách trước. Cách này đặc biệt hữu ích để kiểm tra vectơ chỉ phương nhanh chỉ trong ba mươi giây." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Đồng thời $(A\mid C)$</td><td>Ch. II §3.5</td><td>≈ 4 phút</td></tr><tr><td>2. Riêng từng cột</td><td>Ch. II §3.5</td><td>≈ 7 phút</td></tr><tr><td>3. Nghiệm riêng + Ker</td><td>Ch. I, IV</td><td>≈ 4 phút</td></tr></table>`,
            say: "Bảng so sánh ba cách cho bài này. Cách một, giải đồng thời, chương hai mục ba chấm năm, khoảng bốn phút. Cách hai, giải riêng từng cột, cùng kiến thức, khoảng bảy phút, vì lặp lại các phép biến đổi. Cách ba, nghiệm riêng cộng hạch, dùng kiến thức chương một và chương bốn, khoảng bốn phút, nhưng chỉ tiện khi ma trận A có đúng hai dòng và ba cột." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> — đúng yêu cầu “giải đồng thời”, chỉ khử một lần. <b>Cách 3</b> để kiểm vectơ chỉ phương $(-1,2,1)$ trong 30 giây.</div>`,
            say: "Cho bài này: cách một là cách nên chọn khi thi, vì đề nói rõ giải đồng thời, và chỉ khử Gauss một lần cho cả hai cột. Cách ba không thay thế được cách một, nhưng rất hữu ích để kiểm tra: em tính tích có hướng hai dòng của A rồi so với hệ số của biến tự do trong đáp số, nếu là trừ một, hai, một thì đúng." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① $A$ vuông khả nghịch ⇒ $X=A^{-1}C$ ($AX=C$) hoặc $X=CA^{-1}$ ($XA=C$).<br>② $A$ không vuông / suy biến ⇒ <b>giải đồng thời trên $(A\mid C)$</b>.<br>③ $XA=C$ không khả nghịch ⇒ chuyển vị: $\,{}^tA\,{}^tX=\,{}^tC$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: A vuông và khả nghịch thì dùng ngay nghịch đảo, nhân đúng phía: A X bằng C thì X bằng A mũ trừ một nhân C, còn X A bằng C thì X bằng C nhân A mũ trừ một. Hai: A không vuông hoặc suy biến thì giải đồng thời trên ma trận mở rộng. Ba: nếu ẩn đứng bên trái, X A bằng C mà A không khả nghịch, hãy chuyển vị hai vế để đưa về dạng A X bằng C." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Ghi cấp trước</span>$A$: $2\times3$, $C$: $2\times2$ ⇒ $X$: $3\times2$. Số ẩn $=6$; số phương trình $=4$ ⇒ <b>luôn có tham số</b>: $6-4=2$ tham số $s,t$.</div>`,
            say: "Mẹo thứ nhất: ghi cấp trước khi làm. A là hai nhân ba, C là hai nhân hai, nên X là ba nhân hai. Có sáu ẩn và chỉ bốn phương trình, nên chắc chắn sẽ có tham số, và số tham số là sáu trừ bốn bằng hai nếu hạng đủ. Nếu em tính ra một đáp số duy nhất không có tham số, em biết ngay là mình đang sai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Nhân $A$ với <b>một cột bất kỳ</b>, ví dụ dòng 1 $(1,-1,3)$ × cột 1 $(2-s,\ 1+2s,\ s)$:<br>$2-s-1-2s+3s=1$ ✔ — các $s$ triệt tiêu nhau.</div>`,
            say: "Mẹo thứ hai, thử lại mười giây. Lấy dòng một của A nhân cột một của X với tham số s. Một nhân hai trừ s, trừ một nhân một cộng hai s, cộng ba nhân s. Gom lại: hai trừ s trừ một trừ hai s cộng ba s, hệ số của s là trừ một trừ hai cộng ba, bằng không, còn hằng số hai trừ một bằng một. Kết quả bằng một, đúng với phần tử của C. Tham số s phải triệt tiêu, đó là dấu hiệu đáp số đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Hệ số của tham số</span>Hệ số của $s$ ở mọi dòng của $X$ phải là $(-1,2,1)$ — luôn là <b>cùng một vectơ</b> cho cả hai cột (đó là $\operatorname{Ker}A$).</div>`,
            say: "Mẹo thứ ba. Trong đáp số, hệ số của tham số ở cột một là trừ một, hai, một, và ở cột hai cũng là trừ một, hai, một, cùng một vectơ. Đó là vì tham số luôn đi cùng hạch của A. Nếu hai cột ra hai vectơ khác nhau, em đã tính sai ở đâu đó. Em kiểm bằng tích vô hướng với hai dòng của A: phải ra không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Viết $X=A^{-1}C$ — $A$ không vuông!<br>② Dùng <b>cùng một tham số</b> $s$ cho cả hai cột (phải là $s$ và $t$ độc lập).<br>③ Chỉ làm cho một cột vế phải.<br>④ Khử ở $A$ mà quên vế phải ($C$).<br>⑤ Viết $X$ cấp $2\times3$ hoặc $2\times2$.</div>`,
            say: "Các bẫy hay gặp. Một: viết X bằng A mũ trừ một nhân C, trong khi A không vuông. Hai: dùng cùng một tham số s cho cả hai cột, trong khi hai hệ độc lập nhau nên phải là s và t. Ba: chỉ làm một cột vế phải. Bốn: khử Gauss ở phần A mà quên thực hiện cùng phép biến đổi trên C. Năm: ghi sai cấp của X, ví dụ hai nhân ba hoặc hai nhân hai, thay vì ba nhân hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 25", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Bước</b></td><td><b>Kết quả</b></td></tr><tr><td>Cấp</td><td>$X$ cấp $3\times2$</td></tr><tr><td>Khử Gauss–Jordan</td><td>$\left(\begin{array}{rrr|rr}1&0&1&2&-1\\0&1&-2&1&-3\end{array}\right)$</td></tr><tr><td>Hạng, tự do</td><td>$\operatorname{rank}A=2$, 1 tự do/cột</td></tr><tr><td>Ker $A$</td><td>$(-1,2,1)$</td></tr></table><div class="callout">$X=\begin{pmatrix}2-s&-1-t\\1+2s&-3+2t\\s&t\end{pmatrix}$, $\ s,t\in\mathbb R$.</div>`,
            say: "Tóm tắt đáp số Bài hai mươi lăm. X có cấp ba nhân hai. Khử Gauss Jordan ma trận mở rộng cho ma trận một, không, một, hai, trừ một; không, một, trừ hai, một, trừ ba. Hạng của A bằng hai, mỗi cột có một biến tự do. Hạch của A sinh bởi vectơ trừ một, hai, một. Nghiệm tổng quát: X bằng ma trận hai, trừ s, một cộng hai s, s ở cột một, và trừ một trừ t, trừ ba cộng hai t, t ở cột hai." },
          { html: R`<div class="callout">🎯 Đề thi: <b>ghi cấp của $X$</b> → <b>khử Gauss trên $(A\mid C)$ một lần</b> → mỗi cột một tham số riêng → thử lại bằng <b>các tham số triệt tiêu</b> và <b>hệ số tham số $=\operatorname{Ker}A$</b>. Tuyệt đối không dùng $A^{-1}$ khi $A$ không vuông.</div>`,
            say: "Chiến lược thi cho dạng này. Một, ghi cấp của X. Hai, khử Gauss một lần trên ma trận mở rộng A gạch đứng C. Ba, mỗi cột của X có một bộ tham số riêng, không dùng chung. Bốn, thử lại bằng cách nhân một dòng của A với một cột của X, các tham số phải triệt tiêu, và hệ số của tham số phải là một vectơ vuông góc với hai dòng của A. Tuyệt đối không viết A mũ trừ một khi A không vuông. Chúc em học tốt và thi thật tốt." }
        ]}
      ]}
    ]
  };
})();
