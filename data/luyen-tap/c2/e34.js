/* Video giải bài — Chương 2, e34: Bài 34 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e34"] = {
    id: "g-e34", title: "Bài 34 — ma trận ngược cấp hai bằng cách giải hệ AX = I, và vì sao có công thức đổi chỗ, đổi dấu", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 34 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm ma trận ngược của $A$ ($2\times2$) bằng cách giải hệ $AX=I_2$, $X$ là ma trận $2\times2$. Với $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$, $\begin{pmatrix}2&1\\4&1\end{pmatrix}$, $\begin{pmatrix}a&b\\c&d\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là Bài ba mươi bốn của chương hai, thuộc dạng mười hai. Đề yêu cầu tìm ma trận nghịch đảo của ma trận cấp hai bằng cách giải hệ phương trình A nhân X bằng I hai, trong đó X là ma trận cấp hai chưa biết. Có ba ma trận: hai, một; năm, ba. Rồi hai, một; bốn, một. Và ma trận tổng quát a, b; c, d." },
          { html: R`<div class="callout">Gạch chân: <b>giải hệ $AX=I_2$</b> ⇒ ẩn là <b>$4$ phần tử</b> của $X$.<br>Ma trận thứ ba là <b>chữ</b> ⇒ kết quả là một <b>công thức</b>.</div><div class="chips"><span class="chip c1">Cách 1: Gauss–Jordan $(A\mid I_2)$</span><span class="chip c2">Cách 2: công thức cấp $2$</span><span class="chip c3">Cách 3: hệ $4$ ẩn</span></div>`,
            say: "Gạch chân hai điều. Thứ nhất, đề bắt giải hệ A X bằng I hai, tức ẩn là bốn phần tử của ma trận X. Thứ hai, ma trận cuối là ma trận chữ, nên kết quả sẽ là một công thức, chính là công thức ma trận nghịch đảo cấp hai mà ta vẫn dùng. Thầy giải bằng ba cách: Gauss Jordan, công thức, và giải thẳng hệ bốn ẩn. Lý thuyết chung của dạng ở video Dạng mười hai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 và các cách", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td></tr><tr><td>1. Gauss–Jordan $(A\mid I_2)$</td><td>Ch. II §3.7</td></tr><tr><td>2. Công thức cấp $2$</td><td>Ch. II Bài 18 · Ch. V</td></tr><tr><td>3. Giải hệ $4$ ẩn $AX=I_2$</td><td>Ch. II §3</td></tr></table>`,
            say: "Bài này có ba cách. Cách một, Gauss Jordan trên ma trận A cạnh I hai, giải đồng thời hai hệ, chương hai mục ba chấm bảy. Cách hai, dùng ngay công thức cấp hai, rút ra từ Bài mười tám của chương hai, và cũng là trường hợp riêng của phụ hợp ở chương năm. Cách ba, giải thẳng hệ bốn ẩn, đúng như câu chữ của đề." },
          { html: R`<div class="box def"><span class="lbl">Tách hệ $AX=I_2$ theo cột</span>$X=(X_1\ X_2)$ ⇒ $AX_1=e_1$, $AX_2=e_2$: <b>hai hệ $2$ ẩn</b> cùng ma trận $A$ (Ch. II §3.7).</div>`,
            say: "Điểm mấu chốt của bài. Viết X gồm hai cột X một và X hai. Khi đó A nhân X bằng I hai nghĩa là A nhân X một bằng e một, và A nhân X hai bằng e hai, trong đó e một, e hai là hai cột của ma trận đơn vị. Đó là hai hệ hai ẩn có cùng ma trận A, chỉ khác vế phải, nên giải đồng thời được bằng một lần khử." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho ba cách", scenes: [
        { title: "Ma trận ngược và công thức cấp 2", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4, §3.7</span>Nếu hệ $AX=I$ có nghiệm duy nhất thì $X=A^{-1}$. Khử $(A\mid I)\to(I\mid X)$ cho đúng nghiệm đó.</div><div class="box thm"><span class="lbl">Ch. II Bài 18</span>$\det A=ad-bc\neq0$:$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$</div>`,
            say: "Lý thuyết cần nhớ. Một: nếu hệ A X bằng I có nghiệm duy nhất thì nghiệm đó chính là ma trận nghịch đảo, chương hai mục hai chấm bốn và ba chấm bảy. Khử A cạnh I thành I cạnh X cho đúng nghiệm này. Hai: công thức cấp hai, Bài mười tám. Nếu a d trừ b c khác không thì ma trận nghịch đảo bằng một chia a d trừ b c, nhân ma trận d, trừ b; trừ c, a." },
          { html: R`<div class="callout">Nhớ công thức: <b>đổi chỗ</b> đường chéo chính ($a\leftrightarrow d$), <b>đổi dấu</b> đường chéo phụ ($b,c\to-b,-c$), <b>chia</b> định thức.</div><div class="box warn"><span class="lbl">Điều kiện</span>$ad-bc=0$ ⇒ hai dòng tỉ lệ ⇒ $A$ <b>không</b> khả nghịch.</div>`,
            say: "Cách nhớ công thức: đổi chỗ hai phần tử đường chéo chính, a và d. Đổi dấu hai phần tử đường chéo phụ, b và c. Rồi chia cho định thức a d trừ b c. Điều kiện bắt buộc là định thức khác không. Nếu định thức bằng không thì hai dòng của ma trận tỉ lệ nhau, hạng nhỏ hơn hai, và ma trận không có nghịch đảo." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gauss–Jordan (≈ 4 phút)", title: "(A | I₂) → (I₂ | A⁻¹), hai ma trận số", scenes: [
        { title: "Ma trận thứ nhất", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Với $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$, lập $(A\mid I_2)$ và đưa về $(I_2\mid A^{-1})$.</div>`,
            say: "Cách một, Gauss Jordan, cho hai ma trận số. Em hãy dừng video và thử làm theo cách này trước với ma trận thứ nhất: hai, một; năm, ba. Lập A cạnh I hai rồi biến đổi dòng để bên trái thành I hai. Gợi ý: có thể dùng dòng hai trừ hai lần dòng một để tránh phân số.", wait: 90 },
          { html: R`Lập $(A\mid I_2)$:<div class="callout">$D_1=(2,1\mid1,0)$<br>$D_2=(5,3\mid0,1)$</div>$D_2\leftarrow D_2-2D_1$:$$D_2=(1,1\mid-2,1)$$`,
            say: "Lập A cạnh I hai. Dòng một là hai, một, gạch đứng, một, không. Dòng hai là năm, ba, gạch đứng, không, một. Lấy dòng hai trừ hai lần dòng một. Hai lần dòng một là bốn, hai, gạch đứng, hai, không. Từng ô: năm trừ bốn bằng một. Ba trừ hai bằng một. Bên phải: không trừ hai bằng trừ hai, một trừ không bằng một. Dòng hai mới là một, một, trừ hai, một." },
          { html: R`$D_1\leftarrow D_1-D_2$: $(2,1\mid1,0)-(1,1\mid-2,1)$$$D_1=(1,0\mid3,-1)$$`,
            say: "Bây giờ dòng hai có số một ở góc đầu, ta dùng nó khử dòng một. Lấy dòng một trừ dòng hai. Từng ô: hai trừ một bằng một. Một trừ một bằng không. Bên phải: một trừ trừ hai bằng ba, không trừ một bằng trừ một. Dòng một là một, không, gạch đứng, ba, trừ một. Dòng một đã xong, không có phân số nào." },
          { html: R`$D_2\leftarrow D_2-D_1$: $(1,1\mid-2,1)-(1,0\mid3,-1)$$$D_2=(0,1\mid-5,2)$$`,
            say: "Cuối cùng khử phần tử còn lại ở dòng hai: lấy dòng hai trừ dòng một. Từng ô: một trừ một bằng không. Một trừ không bằng một. Bên phải: trừ hai trừ ba bằng trừ năm, một trừ trừ một bằng hai. Dòng hai là không, một, gạch đứng, trừ năm, hai. Nửa trái đã là ma trận đơn vị, đọc nửa phải." },
          { html: R`$$A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$$<div class="box ok"><span class="lbl">Thử lại</span>$2\cdot3+1\cdot(-5)=1$ ✔; $2\cdot(-1)+1\cdot2=0$ ✔.</div>`,
            say: "Ma trận nghịch đảo của ma trận thứ nhất là ba, trừ một; trừ năm, hai. Thử lại bằng cách nhân dòng một của A với hai cột. Hai nhân ba cộng một nhân trừ năm bằng sáu trừ năm, bằng một, đúng. Hai nhân trừ một cộng một nhân hai bằng trừ hai cộng hai, bằng không, đúng. Chỉ ba phép biến đổi." }
        ]},
        { title: "Ma trận thứ hai", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Với $A=\begin{pmatrix}2&1\\4&1\end{pmatrix}$, làm tương tự. Chú ý $D_2-2D_1$ cho trụ $-1$.</div>`,
            say: "Ma trận thứ hai: hai, một; bốn, một. Em hãy dừng video và thử làm tương tự. Gợi ý: lấy dòng hai trừ hai lần dòng một sẽ cho phần tử không và trừ một. Kết quả có phân số, vì định thức khác một.", wait: 75 },
          { html: R`$D_1=(2,1\mid1,0)$, $D_2=(4,1\mid0,1)$.<br>$D_2\leftarrow D_2-2D_1$, rồi $D_2\leftarrow-D_2$:$$D_2=(0,-1\mid-2,1)\ \to\ (0,1\mid2,-1)$$`,
            say: "Dòng một là hai, một, gạch đứng, một, không. Dòng hai là bốn, một, gạch đứng, không, một. Lấy dòng hai trừ hai lần dòng một: bốn trừ bốn bằng không, một trừ hai bằng trừ một, bên phải không trừ hai bằng trừ hai, một trừ không bằng một. Rồi đổi dấu dòng hai: dòng hai là không, một, gạch đứng, hai, trừ một." },
          { html: R`$D_1\leftarrow D_1-D_2$: $(2,1\mid1,0)-(0,1\mid2,-1)$$$D_1=(2,0\mid-1,1)$$`,
            say: "Khử phần tử một ở dòng một cột hai: lấy dòng một trừ dòng hai. Hai trừ không bằng hai. Một trừ một bằng không. Bên phải: một trừ hai bằng trừ một, không trừ trừ một bằng một. Dòng một là hai, không, gạch đứng, trừ một, một. Trụ của dòng một bằng hai nên còn phải chia hai." },
          { html: R`$D_1\leftarrow\tfrac12D_1$:$$D_1=\left(1,0\mid-\tfrac12,\tfrac12\right)\ \Rightarrow\ A^{-1}=\begin{pmatrix}-\frac12&\frac12\\2&-1\end{pmatrix}$$<div class="box ok"><span class="lbl">Thử lại</span>$2\cdot(-\tfrac12)+1\cdot2=1$ ✔; $2\cdot\tfrac12+1\cdot(-1)=0$ ✔.</div>`,
            say: "Chia dòng một cho hai: dòng một là một, không, gạch đứng, trừ một phần hai, một phần hai. Ma trận nghịch đảo là trừ một nửa, một nửa; hai, trừ một. Thử lại: hai nhân trừ một nửa cộng một nhân hai bằng trừ một cộng hai, bằng một, đúng. Hai nhân một nửa cộng một nhân trừ một bằng một trừ một, bằng không, đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Công thức cấp 2 (≈ 1 phút)", title: "Đổi chỗ, đổi dấu, chia định thức", scenes: [
        { title: "Ba ma trận trong một phút", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Dùng công thức $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ cho hai ma trận số.</div>`,
            say: "Cách hai, công thức cấp hai. Em hãy dừng video và thử làm theo cách này trước cho hai ma trận số: tính định thức, đổi chỗ, đổi dấu, chia định thức. Em sẽ thấy cách này ngắn hơn Gauss Jordan rất nhiều.", wait: 60 },
          { html: R`$A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$: $\det=2\cdot3-1\cdot5=1$.$$A^{-1}=\frac11\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$$`,
            say: "Ma trận thứ nhất: định thức bằng hai nhân ba trừ một nhân năm, bằng sáu trừ năm, bằng một. Đổi chỗ hai và ba thành ba và hai. Đổi dấu một và năm thành trừ một và trừ năm. Chia cho một. Ta được ba, trừ một; trừ năm, hai. Trùng với Cách một, mà chỉ mất ba mươi giây." },
          { html: R`$A=\begin{pmatrix}2&1\\4&1\end{pmatrix}$: $\det=2\cdot1-1\cdot4=-2$.$$A^{-1}=\frac1{-2}\begin{pmatrix}1&-1\\-4&2\end{pmatrix}=\begin{pmatrix}-\frac12&\frac12\\2&-1\end{pmatrix}$$`,
            say: "Ma trận thứ hai: định thức bằng hai nhân một trừ một nhân bốn, bằng hai trừ bốn, bằng trừ hai. Đổi chỗ hai và một thành một và hai. Đổi dấu một và bốn thành trừ một và trừ bốn. Chia cho trừ hai: một chia trừ hai là trừ một nửa, trừ một chia trừ hai là một nửa, trừ bốn chia trừ hai là hai, hai chia trừ hai là trừ một. Trùng với Cách một." },
          { html: R`Ma trận chữ: nếu $ad-bc\neq0$,$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$<div class="callout">Đây chính là đáp số của ý thứ ba. Ở Cách 3, ta sẽ <b>chứng minh</b> nó từ hệ $AX=I_2$.</div>`,
            say: "Với ma trận chữ, nếu a d trừ b c khác không thì áp dụng ngay công thức: ma trận nghịch đảo bằng một chia a d trừ b c, nhân d, trừ b; trừ c, a. Đây là đáp số của ý thứ ba. Nhưng đề yêu cầu giải hệ, nên để được trọn điểm ý này, em nên chứng minh công thức từ hệ A X bằng I hai, như ở Cách ba." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Giải hệ 4 ẩn AX = I₂ (≈ 5 phút)", title: "Đúng yêu cầu đề, ra công thức tổng quát", scenes: [
        { title: "Ma trận thứ nhất bằng hệ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đặt $X=\begin{pmatrix}x&y\\z&t\end{pmatrix}$, viết $AX=I_2$ với $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$ thành hai hệ và giải.</div>`,
            say: "Cách ba, giải trực tiếp hệ bốn ẩn. Em hãy dừng video và thử làm theo cách này trước với ma trận thứ nhất. Đặt X là ma trận x, y; z, t. Nhân A với X rồi cho bằng I hai, em sẽ được hai hệ, mỗi hệ hai ẩn. Giải từng hệ bằng phép cộng đại số.", wait: 90 },
          { html: R`$AX=\begin{pmatrix}2x+z&2y+t\\5x+3z&5y+3t\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$<div class="callout">Cột $1$: $2x+z=1$, $5x+3z=0$.<br>Cột $2$: $2y+t=0$, $5y+3t=1$.</div>`,
            say: "Nhân A với X, mỗi phần tử là dòng của A nhân cột của X. Phần tử dòng một cột một: hai x cộng z, phải bằng một. Dòng hai cột một: năm x cộng ba z, bằng không. Đó là hệ của cột một. Phần tử dòng một cột hai: hai y cộng t bằng không. Dòng hai cột hai: năm y cộng ba t bằng một. Đó là hệ của cột hai." },
          { html: R`Hệ cột $1$: $3\cdot(2x+z)-(5x+3z)=3\cdot1-0$$$x=3,\qquad z=1-2x=-5$$`,
            say: "Giải hệ cột một. Nhân phương trình đầu với ba rồi trừ phương trình sau để khử z. Sáu x trừ năm x bằng x. Ba z trừ ba z bằng không. Vế phải: ba nhân một trừ không bằng ba. Vậy x bằng ba. Từ phương trình đầu, z bằng một trừ hai x, bằng một trừ sáu, bằng trừ năm." },
          { html: R`Hệ cột $2$: $3\cdot(2y+t)-(5y+3t)=3\cdot0-1$$$y=-1,\qquad t=-2y=2$$$$X=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=A^{-1}\ \checkmark$$`,
            say: "Giải hệ cột hai cũng nhân phương trình đầu với ba rồi trừ phương trình sau. Sáu y trừ năm y bằng y. Vế phải: ba nhân không trừ một bằng trừ một. Vậy y bằng trừ một. Từ phương trình đầu, t bằng trừ hai y, bằng hai. Ma trận X là ba, trừ một; trừ năm, hai, trùng với hai cách trước." }
        ]},
        { title: "Ma trận chữ: chứng minh công thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ma trận chữ</span>Với $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, viết hai hệ của $AX=I_2$ và khử để tìm $x,y,z,t$.</div>`,
            say: "Bây giờ ma trận chữ, đây là ý khó nhất của bài. Em hãy dừng video và thử làm: viết hai hệ của A X bằng I hai với A là a, b; c, d, rồi khử ẩn để tìm x, y, z, t theo a, b, c, d. Gợi ý: nhân chéo các phương trình giống như ma trận số, chỉ thay số bằng chữ.", wait: 120 },
          { html: R`$AX=\begin{pmatrix}ax+bz&ay+bt\\cx+dz&cy+dt\end{pmatrix}=I_2$<div class="callout">Cột $1$: $ax+bz=1$ (1), $cx+dz=0$ (2).<br>Cột $2$: $ay+bt=0$ (3), $cy+dt=1$ (4).</div>`,
            say: "Nhân A với X: phần tử dòng một cột một là a x cộng b z, bằng một. Dòng hai cột một là c x cộng d z, bằng không. Hai phương trình này đánh số một và hai. Dòng một cột hai là a y cộng b t, bằng không. Dòng hai cột hai là c y cộng d t, bằng một. Hai phương trình này đánh số ba và bốn." },
          { html: R`Khử $z$: $d\cdot(1)-b\cdot(2)$$$(ad-bc)\,x=d$$Khử $x$: $a\cdot(2)-c\cdot(1)$$$(ad-bc)\,z=-c$$`,
            say: "Hệ cột một. Muốn khử z, nhân phương trình một với d, nhân phương trình hai với b, rồi trừ. a d x trừ b c x, hệ số của z triệt tiêu, vế phải d. Vậy a d trừ b c, nhân x, bằng d. Muốn khử x, nhân phương trình hai với a, nhân phương trình một với c, rồi trừ. Ta được a d trừ b c, nhân z, bằng trừ c." },
          { html: R`Hệ cột $2$: $d\cdot(3)-b\cdot(4)$ và $a\cdot(4)-c\cdot(3)$$$(ad-bc)\,y=-b$$$$(ad-bc)\,t=a$$`,
            say: "Hệ cột hai làm tương tự. Nhân phương trình ba với d, nhân phương trình bốn với b, trừ: a d trừ b c, nhân y, bằng trừ b. Nhân phương trình bốn với a, nhân phương trình ba với c, trừ: a d trừ b c, nhân t, bằng a. Đến đây ta có bốn hệ thức, cả bốn đều có chung nhân tử a d trừ b c ở vế trái." },
          { html: R`Nếu $ad-bc\neq0$: chia hai vế$$x=\frac d{ad-bc},\ y=\frac{-b}{ad-bc},\ z=\frac{-c}{ad-bc},\ t=\frac a{ad-bc}$$`,
            say: "Trường hợp một: a d trừ b c khác không. Chia hai vế của bốn hệ thức cho a d trừ b c. Ta được x bằng d chia a d trừ b c. y bằng trừ b chia a d trừ b c. z bằng trừ c chia a d trừ b c. Và t bằng a chia a d trừ b c. Nghiệm duy nhất, nên ma trận X chính là ma trận nghịch đảo." },
          { html: R`$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$<div class="box warn"><span class="lbl">Nếu $ad-bc=0$</span>Vế trái cả $4$ hệ thức bằng $0$ ⇒ $d=c=b=a=0$ ⇒ $A=O$, nhưng $AX=O\neq I_2$ ⇒ vô nghiệm ⇒ $A$ không khả nghịch.</div>`,
            say: "Xếp bốn nghiệm thành ma trận ta được đúng công thức đổi chỗ, đổi dấu, chia định thức. Trường hợp hai: a d trừ b c bằng không. Khi đó vế trái cả bốn hệ thức bằng không, nên d, c, b, a đều bằng không, tức A là ma trận không. Nhưng A nhân X lúc đó bằng ma trận không, khác I hai, nên hệ vô nghiệm. Vậy A không khả nghịch." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Gauss–Jordan</td><td>Ch. II §3.7</td><td>≈ 4 phút</td></tr><tr><td>2. Công thức cấp $2$</td><td>Ch. II Bài 18</td><td>≈ 1 phút</td></tr><tr><td>3. Hệ $4$ ẩn</td><td>Ch. II §3</td><td>≈ 5 phút</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, Gauss Jordan, khoảng bốn phút cho hai ma trận số. Cách hai, công thức cấp hai, khoảng một phút cho cả hai ma trận, nhanh nhất. Cách ba, giải hệ bốn ẩn, khoảng năm phút kể cả ma trận chữ, nhưng đây là cách chứng minh công thức và đúng với câu chữ của đề." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho Bài 34</span>Đề bắt “giải hệ $AX=I_2$” ⇒ trình bày <b>Cách 1</b> (hai hệ cùng lúc) hoặc <b>Cách 3</b>; dùng <b>Cách 2</b> kiểm trong $10$ giây.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Đề <b>không</b> bắt cách làm và ma trận cấp $2$ ⇒ luôn dùng công thức.</div>`,
            say: "Cách tối ưu cho Bài ba mươi bốn. Vì đề bắt giải hệ A X bằng I hai, em phải trình bày Cách một hoặc Cách ba. Cách một ngắn hơn cho ma trận số, Cách ba cần cho ma trận chữ. Sau đó dùng công thức, Cách hai, để kiểm tra trong mười giây. Quy tắc chung: khi đề không bắt cách làm và ma trận cấp hai, em luôn dùng công thức, mất chưa đến một phút." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>“Đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia định thức.”<br>$\det=\pm1$ ⇒ $A^{-1}$ có phần tử <b>nguyên</b>: $\det=1$ ở ma trận $1$, $\det=-2$ ở ma trận $2$ ⇒ mẫu số $2$.</div>`,
            say: "Mẹo nhìn nhanh. Một câu thần chú: đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia định thức. Định thức cũng cho em biết trước dạng đáp số. Ma trận thứ nhất có định thức bằng một nên ma trận nghịch đảo toàn số nguyên. Ma trận thứ hai có định thức bằng trừ hai nên các phần tử có mẫu số hai. Nếu em ra phân số khác mẫu, em đã tính sai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Chỉ nhân <b>dòng $1$ × cột $1$</b> (phải ra $1$) và <b>dòng $1$ × cột $2$</b> (phải ra $0$).</div><div class="box warn"><span class="lbl">Bẫy</span>① Đổi dấu nhầm đường chéo chính.<br>② Quên chia định thức.<br>③ Ma trận chữ: quên xét $ad-bc=0$.<br>④ Nhầm vị trí $b,c$ ở ma trận nghịch đảo.</div>`,
            say: "Mẹo thử lại mười giây: chỉ cần nhân dòng một của A với cột một và cột hai của kết quả, phải ra một và không. Các bẫy hay gặp. Một: đổi dấu nhầm đường chéo chính thay vì đường chéo phụ. Hai: quên chia cho định thức. Ba: ở ma trận chữ, quên xét trường hợp a d trừ b c bằng không, khi đó ma trận không khả nghịch. Bốn: đặt nhầm vị trí của b và c ở ma trận nghịch đảo." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 34", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Ma trận</b></td><td><b>$A^{-1}$</b></td></tr><tr><td>$\begin{pmatrix}2&1\\5&3\end{pmatrix}$</td><td>$\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$</td></tr><tr><td>$\begin{pmatrix}2&1\\4&1\end{pmatrix}$</td><td>$\begin{pmatrix}-\frac12&\frac12\\2&-1\end{pmatrix}$</td></tr><tr><td>$\begin{pmatrix}a&b\\c&d\end{pmatrix}$</td><td>$\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$</td></tr></table>`,
            say: "Tóm tắt Bài ba mươi bốn. Ma trận hai, một; năm, ba có nghịch đảo là ba, trừ một; trừ năm, hai. Ma trận hai, một; bốn, một có nghịch đảo là trừ một nửa, một nửa; hai, trừ một. Ma trận chữ a, b; c, d có nghịch đảo là một chia a d trừ b c, nhân d, trừ b; trừ c, a, với điều kiện a d trừ b c khác không." },
          { html: R`<div class="callout">🎯 Đề thi: đề bắt giải hệ ⇒ tách $AX=I_2$ thành <b>hai hệ theo cột</b> (hoặc $(A\mid I_2)$); ma trận chữ ⇒ <b>nhân chéo</b>, nhớ xét $ad-bc=0$; luôn kiểm bằng công thức.</div>`,
            say: "Chiến lược thi. Khi đề bắt giải hệ A X bằng I hai, tách thành hai hệ theo cột, hoặc dùng ma trận A cạnh I hai. Với ma trận chữ, nhân chéo để khử ẩn, và nhớ xét trường hợp a d trừ b c bằng không. Cuối cùng dùng công thức đổi chỗ, đổi dấu, chia định thức để kiểm tra. Dạng mười hai nói về cấp ba, cấp bốn, em xem tiếp video Dạng mười hai và Bài ba mươi lăm. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
