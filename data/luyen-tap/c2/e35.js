/* Video giải bài — Chương 2, e35: Bài 35 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e35"] = {
    id: "g-e35", title: "Bài 35 — ma trận ngược cấp ba, cấp bốn: một ma trận không khả nghịch, một cần Gauss–Jordan, một giải bằng cộng cặp phương trình", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 35 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Dùng phương pháp giải hệ phương trình tìm ma trận ngược của các ma trận:$$\begin{pmatrix}1&1&-2\\1&-2&1\\-2&1&1\end{pmatrix}$$$$\begin{pmatrix}3&4&1\\1&1&0\\2&-6&1\end{pmatrix}$$$$\begin{pmatrix}1&1&-1&1\\-1&1&1&-1\\1&-1&1&1\\-1&1&-1&1\end{pmatrix}$$</div>`,
            say: "Chào em. Đây là Bài ba mươi lăm của chương hai, thuộc dạng mười hai. Đề cho ba ma trận. Ma trận một cấp ba có dòng một là một, một, trừ hai. Ma trận hai cấp ba có dòng một là ba, bốn, một. Ma trận ba cấp bốn, toàn số một và trừ một. Yêu cầu: dùng phương pháp giải hệ phương trình để tìm ma trận nghịch đảo của từng ma trận." },
          { html: R`<div class="callout">Gạch chân: <b>giải hệ</b> ⇒ Gauss–Jordan $(A\mid I)$ hoặc giải $Ax=y$.<br>Mỗi ma trận có thể cần <b>một cách khác nhau</b>!</div><div class="chips"><span class="chip c1">Ma trận 1: không khả nghịch?</span><span class="chip c2">Ma trận 2: cấp $3$</span><span class="chip c3">Ma trận 3: cấp $4$</span></div>`,
            say: "Gạch chân hai chữ giải hệ. Có hai cách hiểu: Gauss Jordan trên A cạnh I, hoặc giải hệ A x bằng y. Điều thú vị của bài này là ba ma trận cần ba cách nghĩ khác nhau. Ma trận một có vẻ không khả nghịch, ma trận hai là cấp ba số lẻ tẻ, ma trận ba là cấp bốn có cấu trúc rất đẹp. Thầy sẽ xử lý từng ma trận, với đủ các cách, rồi so sánh." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 và các cách cho từng ma trận", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Ma trận</b></td><td><b>Cách</b></td></tr><tr><td>1 (cấp $3$, tổng dòng $0$?)</td><td>Gauss–Jordan thấy dòng $0$; hoặc tổng dòng / $\det$</td></tr><tr><td>2 (cấp $3$ lẻ tẻ)</td><td>Gauss–Jordan; phụ hợp</td></tr><tr><td>3 (cấp $4$, toàn $\pm1$)</td><td>Gauss–Jordan; cộng/trừ cặp phương trình</td></tr></table>`,
            say: "Bảng nhận diện. Ma trận một: cấp ba, và nhìn thấy tổng ba số trên mỗi cột có vẻ bằng không, nên cần kiểm khả nghịch: Gauss Jordan thấy dòng không, hoặc tổng các dòng, hoặc định thức. Ma trận hai: cấp ba số lẻ tẻ, dùng Gauss Jordan hoặc phụ hợp. Ma trận ba: cấp bốn, toàn một và trừ một, dùng Gauss Jordan hoặc, nhanh hơn nhiều, cộng trừ từng cặp phương trình." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho các cách", scenes: [
        { title: "Khả nghịch và dòng 0", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.7 · Ch. V §4.1</span>$A$ khả nghịch ⇔ $\operatorname{rank}A=n$ ⇔ $\det A\neq0$.<br>Khử $(A\mid I)$ gặp <b>dòng $0$ ở nửa trái</b> ⇒ $\operatorname{rank}A\lt n$ ⇒ <b>không khả nghịch</b>.</div><div class="box def"><span class="lbl">Ch. V (D1–D4)</span>Dòng này là tổng các dòng khác ⇒ $\det A=0$.</div>`,
            say: "Lý thuyết thứ nhất. Ma trận vuông A khả nghịch khi và chỉ khi hạng của A bằng n, khi và chỉ khi định thức khác không. Khi khử A cạnh I mà nửa trái xuất hiện dòng toàn số không thì hạng nhỏ hơn n, và A không khả nghịch. Ở chương năm, nếu một dòng là tổ hợp của các dòng khác, ví dụ tổng các dòng khác, thì định thức bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1 — phụ hợp</span>$\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$, $\operatorname{adj}A={}^t(\tilde a_{ij})$$$A^{-1}=\frac1{\det A}\operatorname{adj}A$$</div><div class="box thm"><span class="lbl">Ch. II §3.2 — hệ $Ax=y$</span>$A$ khả nghịch ⇒ $x=A^{-1}y$; hệ số của $y$ trong $x_i$ là <b>dòng $i$</b> của $A^{-1}$.</div>`,
            say: "Lý thuyết thứ hai và ba. Công thức phụ hợp: ma trận nghịch đảo bằng một chia định thức nhân adj A, trong đó adj A là chuyển vị của bảng các phần phụ đại số. Và hệ A x bằng y: nếu A khả nghịch thì x bằng A nghịch đảo nhân y, nên hệ số của y trong x i chính là dòng i của ma trận nghịch đảo. Ngược lại, nếu hệ A x bằng y vô nghiệm với một vế phải nào đó thì A không khả nghịch." }
        ]}
      ]},

      /* ================= MA TRẬN 1 — CÁCH 1 ================= */
      { sec: "Ma trận 1 — Cách 1: Gauss–Jordan", title: "Khử và gặp dòng 0 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ma trận 1, Cách 1</span>Lập $(A\mid I_3)$ với $A=\begin{pmatrix}1&1&-2\\1&-2&1\\-2&1&1\end{pmatrix}$, khử xuống và quan sát nửa trái.</div>`,
            say: "Ma trận một, Cách một, Gauss Jordan. Em hãy dừng video và thử làm theo cách này trước: lập A cạnh I ba rồi khử xuống, và quan sát xem nửa trái có xảy ra điều gì bất thường không.", wait: 60 },
          { html: R`Lập $(A\mid I_3)$:<div class="callout">$D_1=(1,1,-2\mid1,0,0)$<br>$D_2=(1,-2,1\mid0,1,0)$<br>$D_3=(-2,1,1\mid0,0,1)$</div>`,
            say: "Lập A cạnh I ba. Dòng một là một, một, trừ hai, gạch đứng, một, không, không. Dòng hai là một, trừ hai, một, gạch đứng, không, một, không. Dòng ba là trừ hai, một, một, gạch đứng, không, không, một. Trụ ở góc bằng một nên ta khử xuống ngay." },
          { html: R`$D_2\leftarrow D_2-D_1$: $(0,-3,3\mid-1,1,0)$<br>$D_3\leftarrow D_3+2D_1$: $(0,3,-3\mid2,0,1)$`,
            say: "Lấy dòng hai trừ dòng một: một trừ một bằng không, trừ hai trừ một bằng trừ ba, một trừ trừ hai bằng ba; bên phải trừ một, một, không. Lấy dòng ba cộng hai lần dòng một: trừ hai cộng hai bằng không, một cộng hai bằng ba, một cộng trừ bốn bằng trừ ba; bên phải hai, không, một. Hai dòng này là hai dòng đối nhau ở nửa trái." },
          { html: R`$D_3\leftarrow D_3+D_2$:$$D_3=(0,0,0\mid1,1,1)$$<div class="box warn"><span class="lbl">Dòng 0 ở nửa trái</span>$\operatorname{rank}A=2\lt3$ ⇒ $A$ <b>không khả nghịch</b>. Dừng, không có $A^{-1}$.</div>`,
            say: "Lấy dòng ba cộng dòng hai: không, không, không ở nửa trái, bên phải là một, một, một. Nửa trái xuất hiện dòng toàn số không, nên hạng của A bằng hai, nhỏ hơn ba. Ma trận một không khả nghịch, ta dừng lại, không cần khử tiếp. Cách rút gọn: lấy dòng ba cộng dòng một cộng dòng hai là ra ngay dòng không." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý — lỗi đề của giáo trình</span>Đề yêu cầu “tìm ma trận ngược”, nhưng ma trận $1$ <b>không khả nghịch</b> (tổng ba dòng $=0$). Ta giữ nguyên đề và <b>kết luận rõ ràng: không tồn tại $A^{-1}$</b>.</div>`,
            say: "Lưu ý quan trọng. Đề yêu cầu tìm ma trận nghịch đảo của cả ba ma trận, nhưng ma trận một thực ra không khả nghịch. Đây là lỗi đề của giáo trình mà thầy đã kiểm tra bằng phần mềm. Thầy giữ nguyên đề, và em khi làm bài phải kết luận rõ ràng: ma trận này không khả nghịch nên không tồn tại ma trận nghịch đảo, và nêu lý do. Đừng cố tìm ra một đáp số." }
        ]}
      ]},

      /* ================= MA TRẬN 1 — CÁCH 2 ================= */
      { sec: "Ma trận 1 — Cách 2: tổng dòng / định thức", title: "Nhìn ra trong 30 giây", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ma trận 1, Cách 2</span>Cộng ba dòng của $A$ lại. Có nhận xét gì về định thức? Và về hệ $AX_1=e_1$?</div>`,
            say: "Ma trận một, Cách hai. Em hãy dừng video và thử làm theo cách này trước: cộng ba dòng của A lại với nhau, xem ra kết quả gì, rồi suy ra định thức. Sau đó thử viết hệ A x bằng y và cộng ba phương trình.", wait: 60 },
          { html: R`$D_1+D_2+D_3=(1+1-2,\ 1-2+1,\ -2+1+1)=(0,0,0)$<br>⇒ $D_3=-D_1-D_2$ ⇒ $\det A=0$.<div class="callout">Sarrus: $(-2-2-2)-(-8+1+1)=-6-(-6)=0$ ✔.</div>`,
            say: "Cộng ba dòng: một cộng một cộng trừ hai bằng không. Một cộng trừ hai cộng một bằng không. Trừ hai cộng một cộng một bằng không. Tổng ba dòng bằng dòng không, nên dòng ba bằng trừ dòng một trừ dòng hai, các dòng phụ thuộc tuyến tính và định thức bằng không. Kiểm bằng Sarrus: tổng các tích chính là trừ sáu, tổng các tích phụ là trừ sáu, hiệu bằng không. Định thức bằng không nên A không khả nghịch." },
          { html: R`Hệ $Ax=y$:$$x_1+x_2-2x_3=y_1$$$$x_1-2x_2+x_3=y_2$$$$-2x_1+x_2+x_3=y_3$$Cộng ba phương trình: $0=y_1+y_2+y_3$. Với $y=e_1$: $0=1$ — <b>vô nghiệm</b> ⇒ $AX=I$ vô nghiệm.`,
            say: "Theo đúng yêu cầu của đề, giải hệ. Viết hệ A x bằng y và cộng cả ba phương trình vế theo vế. Vế trái: hệ số của mỗi ẩn đều cộng lại bằng không. Vế phải: y một cộng y hai cộng y ba. Vậy không bằng tổng các y. Với y bằng cột một của ma trận đơn vị, tức y một bằng một, y hai bằng không, y ba bằng không, ta được không bằng một, vô lý. Hệ vô nghiệm, nên A X bằng I vô nghiệm, A không khả nghịch." }
        ]}
      ]},

      /* ================= MA TRẬN 2 — CÁCH 1 ================= */
      { sec: "Ma trận 2 — Cách 1: Gauss–Jordan", title: "Đổi dòng để có trụ 1 (≈ 7 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ma trận 2, Cách 1</span>Với $A=\begin{pmatrix}3&4&1\\1&1&0\\2&-6&1\end{pmatrix}$, lập $(A\mid I_3)$. Gợi ý: đổi $D_1\leftrightarrow D_2$ để trụ đầu bằng $1$.</div>`,
            say: "Ma trận hai, Cách một, Gauss Jordan. Em hãy dừng video và thử làm theo cách này trước. Lập A cạnh I ba. Gợi ý: phần tử đầu là ba sẽ sinh phân số, nên đổi chỗ dòng một và dòng hai để trụ đầu bằng một. Kết quả cuối có mẫu số chín.", wait: 75 },
          { html: R`Lập $(A\mid I_3)$ rồi đổi $D_1\leftrightarrow D_2$:<div class="callout">$D_1=(1,1,0\mid0,1,0)$<br>$D_2=(3,4,1\mid1,0,0)$<br>$D_3=(2,-6,1\mid0,0,1)$</div>`,
            say: "Ban đầu dòng một là ba, bốn, một, dòng hai là một, một, không. Đổi chỗ hai dòng này, cả hai nửa. Bây giờ dòng một là một, một, không, gạch đứng, không, một, không. Dòng hai là ba, bốn, một, gạch đứng, một, không, không. Dòng ba là hai, trừ sáu, một, gạch đứng, không, không, một. Trụ ở góc bằng một, không có phân số." },
          { html: R`Khử cột $1$ (chỉ ghi dòng mới):<div class="callout">$D_2-3D_1$: $(0,1,1\mid1,-3,0)$<br>$D_3-2D_1$: $(0,-8,1\mid0,-2,1)$</div>`,
            say: "Khử cột một. Dòng hai trừ ba lần dòng một. Ba lần dòng một là ba, ba, không, gạch đứng, không, ba, không. Ba trừ ba bằng không, bốn trừ ba bằng một, một trừ không bằng một; bên phải một, trừ ba, không. Dòng ba trừ hai lần dòng một. Hai lần dòng một là hai, hai, không, gạch đứng, không, hai, không. Hai trừ hai bằng không, trừ sáu trừ hai bằng trừ tám, một; bên phải không, trừ hai, một." },
          { html: R`Cột $2$: trụ $a_{22}=1$. $D_3\leftarrow D_3+8D_2$, với $8D_2=(0,8,8\mid8,-24,0)$$$D_3=(0,0,9\mid8,-26,1)$$`,
            say: "Sang cột hai, trụ ở dòng hai bằng một. Để khử trừ tám ở dòng ba, cộng tám lần dòng hai. Tám lần dòng hai là không, tám, tám, gạch đứng, tám, trừ hai mươi bốn, không. Từng ô: trừ tám cộng tám bằng không. Một cộng tám bằng chín. Bên phải: không cộng tám bằng tám, trừ hai cộng trừ hai mươi bốn bằng trừ hai mươi sáu, một cộng không bằng một." },
          { html: R`Trụ $1,1,9$ đều $\neq0$ ⇒ khả nghịch. $D_3\leftarrow\tfrac19D_3$:$$D_3=\left(0,0,1\mid\tfrac89,-\tfrac{26}9,\tfrac19\right)$$`,
            say: "Ba trụ là một, một, chín, đều khác không, nên A khả nghịch. Chia dòng ba cho chín. Chín chia chín bằng một. Bên phải: tám chín, trừ hai mươi sáu phần chín, một phần chín. Dòng ba là không, không, một, gạch đứng, tám phần chín, trừ hai mươi sáu phần chín, một phần chín. Phân số xuất hiện ở đây là lý do thầy chia cho chín muộn nhất có thể." },
          { html: R`Khử ngược cột $3$: $D_2\leftarrow D_2-D_3$$$D_2=\left(0,1,0\mid\tfrac19,-\tfrac19,-\tfrac19\right)$$`,
            say: "Khử ngược. Lấy dòng hai trừ dòng ba. Một trừ một bằng không. Bên phải: một trừ tám phần chín bằng một phần chín. Trừ ba trừ trừ hai mươi sáu phần chín bằng trừ hai mươi bảy cộng hai mươi sáu, bằng trừ một phần chín. Không trừ một phần chín bằng trừ một phần chín. Dòng một có số không ở cột ba nên giữ nguyên." },
          { html: R`Khử ngược cột $2$: $D_1\leftarrow D_1-D_2$$$D_1=\left(1,0,0\mid-\tfrac19,\tfrac{10}9,\tfrac19\right)$$$$A^{-1}=\frac19\begin{pmatrix}-1&10&1\\1&-1&-1\\8&-26&1\end{pmatrix}$$`,
            say: "Lấy dòng một trừ dòng hai. Bên phải: không trừ một phần chín bằng trừ một phần chín. Một trừ trừ một phần chín bằng mười phần chín. Không trừ trừ một phần chín bằng một phần chín. Nửa trái là ma trận đơn vị. Ma trận nghịch đảo là một phần chín nhân ma trận có dòng một là trừ một, mười, một; dòng hai là một, trừ một, trừ một; dòng ba là tám, trừ hai mươi sáu, một." },
          { html: R`<div class="box ok"><span class="lbl">Thử lại</span>Dòng $1$ của $A$ $(3,4,1)$ × cột $1$ của $A^{-1}$ $\tfrac19(-1,1,8)$: $\tfrac19(-3+4+8)=1$ ✔.<br>Dòng $1$ × cột $2$ $\tfrac19(10,-1,-26)$: $\tfrac19(30-4-26)=0$ ✔.</div>`,
            say: "Thử lại. Dòng một của A là ba, bốn, một. Cột một của ma trận nghịch đảo là một phần chín nhân trừ một, một, tám. Trừ ba cộng bốn cộng tám bằng chín, chia chín bằng một, đúng. Cột hai là một phần chín nhân mười, trừ một, trừ hai mươi sáu: ba mươi trừ bốn trừ hai mươi sáu bằng không, đúng. Bảy phép biến đổi cho ma trận này." }
        ]}
      ]},

      /* ================= MA TRẬN 2 — CÁCH 2 ================= */
      { sec: "Ma trận 2 — Cách 2: Phụ hợp", title: "9 phần phụ đại số (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ma trận 2, Cách 2</span>Tính $\det A$ bằng Sarrus, $9$ phần phụ đại số, chuyển vị, rồi chia $\det A$.</div>`,
            say: "Ma trận hai, Cách hai, phụ hợp. Em hãy dừng video và thử làm theo cách này trước: tính định thức bằng Sarrus, chín phần phụ đại số, chuyển vị, rồi chia cho định thức. Chú ý quy tắc dấu bàn cờ.", wait: 60 },
          { html: R`Sarrus: $\det A=(3\cdot1\cdot1+4\cdot0\cdot2+1\cdot1\cdot(-6))-(1\cdot1\cdot2+3\cdot0\cdot(-6)+4\cdot1\cdot1)$$$=(3+0-6)-(2+0+4)=-3-6=-9$$`,
            say: "Định thức theo Sarrus. Ba tích chiều chính: ba nhân một nhân một bằng ba, bốn nhân không nhân hai bằng không, một nhân một nhân trừ sáu bằng trừ sáu; tổng trừ ba. Ba tích chiều phụ: một nhân một nhân hai bằng hai, ba nhân không nhân trừ sáu bằng không, bốn nhân một nhân một bằng bốn; tổng sáu. Hiệu trừ ba trừ sáu bằng trừ chín, khác không." },
          { html: R`Dòng $1$:$$\tilde a_{11}=\begin{vmatrix}1&0\\-6&1\end{vmatrix}=1,\quad\tilde a_{12}=-\begin{vmatrix}1&0\\2&1\end{vmatrix}=-1$$$$\tilde a_{13}=\begin{vmatrix}1&1\\2&-6\end{vmatrix}=-8$$`,
            say: "Phần phụ đại số dòng một. A ngã một một: định thức một, không; trừ sáu, một, bằng một. A ngã một hai mang dấu trừ: định thức một, không; hai, một, bằng một, nên bằng trừ một. A ngã một ba: định thức một, một; hai, trừ sáu, bằng trừ sáu trừ hai, bằng trừ tám." },
          { html: R`Dòng $2$:$$\tilde a_{21}=-\begin{vmatrix}4&1\\-6&1\end{vmatrix}=-10,\quad\tilde a_{22}=\begin{vmatrix}3&1\\2&1\end{vmatrix}=1$$$$\tilde a_{23}=-\begin{vmatrix}3&4\\2&-6\end{vmatrix}=26$$`,
            say: "Phần phụ đại số dòng hai. A ngã hai một: dấu trừ, định thức bốn, một; trừ sáu, một, bằng bốn cộng sáu bằng mười, nên bằng trừ mười. A ngã hai hai: định thức ba, một; hai, một, bằng ba trừ hai, bằng một. A ngã hai ba: dấu trừ, định thức ba, bốn; hai, trừ sáu, bằng trừ mười tám trừ tám, bằng trừ hai mươi sáu, nhân dấu trừ ra hai mươi sáu." },
          { html: R`Dòng $3$:$$\tilde a_{31}=\begin{vmatrix}4&1\\1&0\end{vmatrix}=-1,\quad\tilde a_{32}=-\begin{vmatrix}3&1\\1&0\end{vmatrix}=1$$$$\tilde a_{33}=\begin{vmatrix}3&4\\1&1\end{vmatrix}=-1$$`,
            say: "Phần phụ đại số dòng ba. A ngã ba một: định thức bốn, một; một, không, bằng không trừ một, bằng trừ một. A ngã ba hai: dấu trừ, định thức ba, một; một, không, bằng trừ một, nhân dấu trừ ra một. A ngã ba ba: định thức ba, bốn; một, một, bằng ba trừ bốn, bằng trừ một." },
          { html: R`Bảng phần phụ rồi <b>chuyển vị</b>:$$(\tilde a_{ij})=\begin{pmatrix}1&-1&-8\\-10&1&26\\-1&1&-1\end{pmatrix}\ \Rightarrow\ \operatorname{adj}A=\begin{pmatrix}1&-10&-1\\-1&1&1\\-8&26&-1\end{pmatrix}$$`,
            say: "Ghép thành bảng: dòng một là một, trừ một, trừ tám. Dòng hai là trừ mười, một, hai mươi sáu. Dòng ba là trừ một, một, trừ một. Chuyển vị, dòng thành cột: adj A có dòng một là một, trừ mười, trừ một. Dòng hai là trừ một, một, một. Dòng ba là trừ tám, hai mươi sáu, trừ một. Em chú ý chuyển vị vì ma trận này không đối xứng." },
          { html: R`$\det A=-9$ ⇒$$A^{-1}=-\frac19\operatorname{adj}A=\frac19\begin{pmatrix}-1&10&1\\1&-1&-1\\8&-26&1\end{pmatrix}$$<div class="callout">Trùng Cách 1 ✔ — ≈ 6 phút, ngang Gauss–Jordan.</div>`,
            say: "Chia cho định thức bằng trừ chín: ma trận nghịch đảo bằng trừ một phần chín nhân adj A, tức đổi dấu mọi phần tử rồi nhân một phần chín. Ta được một phần chín nhân ma trận có dòng một là trừ một, mười, một, dòng hai là một, trừ một, trừ một, dòng ba là tám, trừ hai mươi sáu, một. Trùng với Cách một, thời gian cũng ngang nhau." }
        ]}
      ]},

      /* ================= MA TRẬN 3 — CÁCH 1 ================= */
      { sec: "Ma trận 3 — Cách 1: Gauss–Jordan", title: "Ma trận cấp 4: chỉ hiện dòng thay đổi (≈ 9 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ma trận 3, Cách 1</span>Lập $(A\mid I_4)$, khử xuống (cột $1$, rồi $2$, rồi $3$), chia $2$, khử ngược. Gợi ý: $D_2+D_1$, $D_3-D_1$, $D_4+D_1$.</div>`,
            say: "Ma trận ba, cấp bốn, Cách một, Gauss Jordan. Em hãy dừng video và thử làm theo cách này trước. Lập A cạnh I bốn, tám cột. Khử cột một bằng ba phép: dòng hai cộng dòng một, dòng ba trừ dòng một, dòng bốn cộng dòng một. Sau đó khử tiếp cột hai và cột ba. Cách này dài, em cần tính cẩn thận từng ô.", wait: 75 },
          { html: R`Lập $(A\mid I_4)$ (viết từng dòng):<div class="callout">$D_1=(1,1,-1,1\mid1,0,0,0)$<br>$D_2=(-1,1,1,-1\mid0,1,0,0)$<br>$D_3=(1,-1,1,1\mid0,0,1,0)$<br>$D_4=(-1,1,-1,1\mid0,0,0,1)$</div>`,
            say: "Lập A cạnh I bốn, mỗi dòng có tám ô. Dòng một là một, một, trừ một, một, gạch đứng, một, không, không, không. Dòng hai là trừ một, một, một, trừ một, gạch đứng, không, một, không, không. Dòng ba là một, trừ một, một, một, gạch đứng, không, không, một, không. Dòng bốn là trừ một, một, trừ một, một, gạch đứng, không, không, không, một." },
          { html: R`Khử cột $1$ (chỉ ghi dòng mới):<div class="callout">$D_2+D_1$: $(0,2,0,0\mid1,1,0,0)$<br>$D_3-D_1$: $(0,-2,2,0\mid-1,0,1,0)$<br>$D_4+D_1$: $(0,2,-2,2\mid1,0,0,1)$</div>`,
            say: "Khử cột một bằng ba phép, mỗi phép dùng dòng một ban đầu. Dòng hai cộng dòng một: không, hai, không, không, gạch đứng, một, một, không, không. Dòng ba trừ dòng một: không, trừ hai, hai, không, gạch đứng, trừ một, không, một, không. Dòng bốn cộng dòng một: không, hai, trừ hai, hai, gạch đứng, một, không, không, một." },
          { html: R`Khử cột $2$, trụ $D_2=(0,2,0,0\mid\dots)$:<div class="callout">$D_3+D_2$: $(0,0,2,0\mid0,1,1,0)$<br>$D_4-D_2$: $(0,0,-2,2\mid0,-1,0,1)$</div>`,
            say: "Khử cột hai, trụ là phần tử hai ở dòng hai. Dòng ba cộng dòng hai: trừ hai cộng hai bằng không ở cột hai, hai cộng không bằng hai ở cột ba; bên phải trừ một cộng một bằng không, không cộng một bằng một, một cộng không bằng một, không. Dòng bốn trừ dòng hai: hai trừ hai bằng không, trừ hai trừ không bằng trừ hai; bên phải không, trừ một, không, một." },
          { html: R`Khử cột $3$, trụ $D_3=(0,0,2,0\mid\dots)$:<div class="callout">$D_4+D_3$: $(0,0,0,2\mid0,0,1,1)$</div>Ba trụ $2,2,2$ cùng $1$ ở $D_1$ đều $\neq0$ ⇒ khả nghịch.`,
            say: "Khử cột ba, trụ là phần tử hai ở dòng ba. Dòng bốn cộng dòng ba: trừ hai cộng hai bằng không ở cột ba, bằng hai ở cột bốn; bên phải không cộng không bằng không, trừ một cộng một bằng không, không cộng một bằng một, một cộng không bằng một. Bốn trụ là một, hai, hai, hai, đều khác không, nên A khả nghịch. Xong giai đoạn khử xuống." },
          { html: R`Chia $D_2,D_3,D_4$ cho $2$:<div class="callout">$D_2=(0,1,0,0\mid\tfrac12,\tfrac12,0,0)$<br>$D_3=(0,0,1,0\mid0,\tfrac12,\tfrac12,0)$<br>$D_4=(0,0,0,1\mid0,0,\tfrac12,\tfrac12)$</div>`,
            say: "Chia ba dòng hai, ba, bốn cho hai để trụ thành một. Dòng hai: không, một, không, không, gạch đứng, một nửa, một nửa, không, không. Dòng ba: không, không, một, không, gạch đứng, không, một nửa, một nửa, không. Dòng bốn: không, không, không, một, gạch đứng, không, không, một nửa, một nửa. Các dòng này đã rất đẹp." },
          { html: R`Khử ngược $D_1=(1,1,-1,1\mid1,0,0,0)$: các ô cột $2,3,4$ là $1,-1,1$ ⇒$$D_1\leftarrow D_1-D_2+D_3-D_4$$$$D_1=\left(1,0,0,0\mid\tfrac12,0,0,-\tfrac12\right)$$`,
            say: "Khử ngược dòng một. Các ô ở cột hai, ba, bốn của dòng một là một, trừ một, một. Nên lấy dòng một trừ dòng hai, cộng dòng ba, trừ dòng bốn. Bên phải, ô thứ nhất: một trừ một nửa cộng không trừ không bằng một nửa. Ô thứ hai: không trừ một nửa cộng một nửa trừ không bằng không. Ô thứ ba: không trừ không cộng một nửa trừ một nửa bằng không. Ô thứ tư: không trừ không cộng không trừ một nửa bằng trừ một nửa." },
          { html: R`$$A^{-1}=\frac12\begin{pmatrix}1&0&0&-1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$$<div class="box ok"><span class="lbl">Thử lại</span>Dòng $1$ của $A$ × cột $1$ $\tfrac12(1,1,0,0)$: $\tfrac12(1+1)=1$ ✔; × cột $4$ $\tfrac12(-1,0,0,1)$: $\tfrac12(-1+1)=0$ ✔.</div>`,
            say: "Nửa trái là ma trận đơn vị bốn. Nửa phải: một nửa nhân ma trận có dòng một là một, không, không, trừ một. Dòng hai là một, một, không, không. Dòng ba là không, một, một, không. Dòng bốn là không, không, một, một. Thử lại: dòng một của A nhân cột một, một nửa nhân một cộng một bằng một, đúng. Nhân cột bốn, một nửa nhân trừ một cộng một bằng không, đúng. Tổng cộng chín phép biến đổi." }
        ]}
      ]},

      /* ================= MA TRẬN 3 — CÁCH 2 ================= */
      { sec: "Ma trận 3 — Cách 2: cộng từng cặp phương trình", title: "Giải Ax = y: nhanh gấp ba (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ma trận 3, Cách 2</span>Viết hệ $Ax=y$ ($4$ phương trình). Thử cộng/trừ từng cặp để mỗi lần chỉ còn <b>một ẩn</b>.</div>`,
            say: "Ma trận ba, Cách hai, giải hệ A x bằng y bằng cộng trừ phương trình. Em hãy dừng video và thử làm theo cách này trước: viết bốn phương trình, rồi thử cộng hoặc trừ từng cặp phương trình sao cho mỗi lần chỉ còn một ẩn. Gợi ý: nhìn dấu của hệ số theo từng cột.", wait: 75 },
          { html: R`$$x_1+x_2-x_3+x_4=y_1\quad(1)$$$$-x_1+x_2+x_3-x_4=y_2\quad(2)$$$$x_1-x_2+x_3+x_4=y_3\quad(3)$$$$-x_1+x_2-x_3+x_4=y_4\quad(4)$$`,
            say: "Viết hệ A x bằng y. Phương trình một: x một cộng x hai trừ x ba cộng x bốn bằng y một. Phương trình hai: trừ x một cộng x hai cộng x ba trừ x bốn bằng y hai. Phương trình ba: x một trừ x hai cộng x ba cộng x bốn bằng y ba. Phương trình bốn: trừ x một cộng x hai trừ x ba cộng x bốn bằng y bốn. Hệ số toàn một và trừ một, nên rất hợp để cộng trừ." },
          { html: R`$(1)+(2)$: hệ số $x_1$: $1-1=0$; $x_3$: $-1+1=0$; $x_4$: $1-1=0$; $x_2$: $2$$$2x_2=y_1+y_2$$$(2)+(3)$: chỉ còn $x_3$$$2x_3=y_2+y_3$$`,
            say: "Cộng phương trình một với phương trình hai. Hệ số của x một: một cộng trừ một bằng không. Của x ba: trừ một cộng một bằng không. Của x bốn: một cộng trừ một bằng không. Của x hai: một cộng một bằng hai. Vậy hai x hai bằng y một cộng y hai. Cộng phương trình hai với ba: x một và x hai và x bốn triệt tiêu, còn hai x ba bằng y hai cộng y ba." },
          { html: R`$(3)+(4)$: chỉ còn $x_4$$$2x_4=y_3+y_4$$$(1)-(4)$: chỉ còn $x_1$ ($1-(-1)=2$)$$2x_1=y_1-y_4$$`,
            say: "Cộng phương trình ba với phương trình bốn: x một triệt tiêu vì một cộng trừ một, x hai triệt tiêu vì trừ một cộng một, x ba triệt tiêu vì một cộng trừ một, x bốn còn hai. Vậy hai x bốn bằng y ba cộng y bốn. Cuối cùng, lấy phương trình một trừ phương trình bốn: x một còn một trừ trừ một bằng hai, các ẩn khác triệt tiêu. Vậy hai x một bằng y một trừ y bốn." },
          { html: R`Chia $2$: $x_1=\tfrac12(y_1-y_4)$, $x_2=\tfrac12(y_1+y_2)$, $x_3=\tfrac12(y_2+y_3)$, $x_4=\tfrac12(y_3+y_4)$.$$A^{-1}=\frac12\begin{pmatrix}1&0&0&-1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$$<div class="callout">Trùng Cách 1 ✔ — chỉ ≈ 3 phút.</div>`,
            say: "Chia hai vế cho hai. X một bằng một nửa nhân y một trừ y bốn. X hai bằng một nửa nhân y một cộng y hai. X ba bằng một nửa nhân y hai cộng y ba. X bốn bằng một nửa nhân y ba cộng y bốn. Hệ số của y trong mỗi x là một dòng của ma trận nghịch đảo, ta được đúng ma trận ở Cách một. Cách này chỉ ba phép cộng trừ, nhanh gấp ba lần Gauss Jordan." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ma trận</b></td><td><b>Cách nhanh nhất</b></td><td><b>Thời gian</b></td></tr><tr><td>1 (cấp $3$)</td><td>Tổng dòng / $\det$ ($\to$ không khả nghịch)</td><td>≈ 30 giây</td></tr><tr><td>2 (cấp $3$)</td><td>Gauss–Jordan ≈ phụ hợp</td><td>≈ 6–7 phút</td></tr><tr><td>3 (cấp $4$)</td><td>Cộng cặp phương trình</td><td>≈ 3 phút</td></tr></table>`,
            say: "Bảng so sánh. Ma trận một: nhìn tổng các dòng hoặc định thức chỉ mất ba mươi giây, trong khi Gauss Jordan mất một phút, và Sarrus cũng nhanh. Ma trận hai: Gauss Jordan khoảng bảy phút, phụ hợp khoảng sáu phút, ngang nhau, cách nào tay em quen hơn thì dùng. Ma trận ba: cộng cặp phương trình khoảng ba phút, còn Gauss Jordan khoảng chín phút, nhanh gấp ba lần." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho Bài 35</span><b>Luôn kiểm khả nghịch trước</b> (tổng dòng, dòng tỉ lệ, $\det$): $10$ giây cứu $5$ phút ở ma trận $1$.<br>Ma trận $2$: GJ hay phụ hợp ngang nhau.<br>Ma trận $3$: <b>giải $Ax=y$</b>, nhanh gấp ba.</div>`,
            say: "Cách tối ưu cho Bài ba mươi lăm. Một: luôn kiểm khả nghịch trước. Mười giây nhìn tổng các dòng cứu em khỏi năm phút tính ma trận một, vốn không có nghịch đảo. Hai: ma trận hai là cấp ba số lẻ tẻ, Gauss Jordan hay phụ hợp ngang nhau, em chọn cách tay quen. Ba: ma trận ba có hệ số toàn một và trừ một, nên giải hệ bằng cộng trừ phương trình nhanh gấp ba lần." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung (Dạng 12)</span>① Cấp $2$ ⇒ công thức. ② Cấp $3$ ⇒ GJ hoặc phụ hợp (<b>Ch. V §4</b>). ③ Cấp $\ge4$ ⇒ GJ. ④ <b>Có cấu trúc, hệ số $\pm1$</b> ⇒ giải $Ax=y$ cộng/trừ cặp. Luôn kiểm khả nghịch trước.</div>`,
            say: "Quy tắc chung của dạng mười hai, em chép lại. Một: cấp hai dùng công thức. Hai: cấp ba dùng Gauss Jordan hoặc phụ hợp ở chương năm mục bốn. Ba: từ cấp bốn trở lên dùng Gauss Jordan. Bốn: nếu ma trận có cấu trúc, hệ số toàn một và trừ một, thì giải hệ A x bằng y bằng cộng trừ phương trình. Và trước tất cả, luôn kiểm xem ma trận có khả nghịch không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>Cộng các dòng (hoặc cột) trước: tổng $=0$ ⇒ $\det=0$. Hai dòng tỉ lệ ⇒ $\det=0$.<br>Hệ số $\pm1$ ⇒ thử cộng/trừ từng cặp phương trình.</div><div class="box sum"><span class="lbl">⚡ Thử lại ma trận 2</span>$(3,4,1)\cdot\tfrac19(-1,1,8)=\tfrac19(-3+4+8)=1$ ✔; $\det=-9$ ⇒ mẫu số $9$.</div>`,
            say: "Mẹo nhìn nhanh. Trước khi làm gì, cộng các dòng hoặc các cột của ma trận. Nếu tổng bằng không thì định thức bằng không. Nếu có hai dòng tỉ lệ thì cũng không khả nghịch. Khi hệ số toàn một và trừ một, thử cộng trừ từng cặp phương trình. Thử lại ma trận hai: dòng một nhân cột một ra một. Và định thức bằng trừ chín cho biết trước mẫu số là chín." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Cố “tìm” $A^{-1}$ của ma trận $1$ — phải kết luận <b>không tồn tại</b>.<br>② Ma trận $3$: sai dấu khi cộng cặp (kiểm cột nào triệt tiêu).<br>③ Chia cho $2$ sớm gây phân số rối.<br>④ Phụ hợp: quên <b>chuyển vị</b>.</div>`,
            say: "Các bẫy hay gặp. Một: cố tìm nghịch đảo của ma trận một, rồi ra một đáp số sai; phải kết luận không tồn tại. Hai: ở ma trận ba, cộng cặp sai dấu, em hãy kiểm từng cột có triệt tiêu thật không. Ba: chia cho hai quá sớm khi Gauss Jordan, gây phân số rối, nên chia ở cuối. Bốn: ở phụ hợp, quên chuyển vị bảng các phần phụ đại số." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 35", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Ma trận</b></td><td><b>Kết quả</b></td></tr><tr><td>1</td><td><b>không khả nghịch</b> (tổng dòng $=0$)</td></tr><tr><td>2</td><td>$\frac19\begin{pmatrix}-1&10&1\\1&-1&-1\\8&-26&1\end{pmatrix}$</td></tr><tr><td>3</td><td>$\frac12\begin{pmatrix}1&0&0&-1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$</td></tr></table>`,
            say: "Tóm tắt Bài ba mươi lăm. Ma trận một không khả nghịch vì tổng ba dòng bằng không, nên không có ma trận nghịch đảo; đề yêu cầu tìm là lỗi của giáo trình. Ma trận hai có nghịch đảo là một phần chín nhân ma trận có dòng một là trừ một, mười, một. Ma trận ba có nghịch đảo là một nửa nhân ma trận có dòng một là một, không, không, trừ một." },
          { html: R`<div class="callout">🎯 Đề thi: <b>kiểm khả nghịch trước</b> (10 giây) ⇒ chọn cách theo cấp và hình dạng ⇒ <b>thử một ô</b> của $AA^{-1}$. Gặp dòng $0$ ở nửa trái: dừng và <b>kết luận không khả nghịch</b>.</div>`,
            say: "Chiến lược thi cho bài này. Việc đầu tiên là kiểm khả nghịch trong mười giây. Sau đó chọn cách theo cấp và hình dạng: cấp ba thì Gauss Jordan hoặc phụ hợp, cấp bốn có cấu trúc thì cộng cặp phương trình. Cuối cùng thử một ô của tích A nhân A nghịch đảo. Nếu khử gặp dòng không ở nửa trái thì dừng và kết luận ma trận không khả nghịch. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
