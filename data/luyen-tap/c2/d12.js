/* Video giải bài — Chương 2, d12: Dạng 12 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d12"] = {
    id: "g-d12", title: "Dạng 12 — tìm ma trận ngược cấp 3, cấp 4: Gauss–Jordan, phụ hợp, giải hệ và quy tắc chọn cách theo cấp", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của Dạng 12", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 12 — Ma trận ngược</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Tìm ma trận ngược của $A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&1\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là video về dạng mười hai của chương hai: tìm ma trận ngược của ma trận cấp ba, cấp bốn bằng phương pháp Gauss Jordan. Ví dụ mẫu là ma trận A cấp ba: dòng một là một, một, không. Dòng hai là không, một, một. Dòng ba là một, không, một. Video dạy cả dạng bài, không chỉ riêng ma trận này." },
          { html: R`<div class="callout">Video này trả lời 3 câu hỏi:<br>① <b>Nhận ra</b> khi nào dùng cách nào?<br>② Mỗi cách làm <b>thế nào</b>, mất bao lâu?<br>③ Quy tắc <b>chọn cách nhanh nhất</b> khi thi.</div><div class="chips"><span class="chip c1">Gauss–Jordan</span><span class="chip c2">Phụ hợp</span><span class="chip c3">Giải hệ Ax = y</span></div>`,
            say: "Video này trả lời ba câu hỏi. Một: nhìn đề, làm sao nhận ra nên dùng cách nào. Hai: mỗi cách làm thế nào và mất bao lâu. Ba: quy tắc chọn cách nhanh nhất khi đi thi. Thầy sẽ giải ví dụ này bằng ba cách: Gauss Jordan, phụ hợp, và giải hệ phương trình. Các bài cùng dạng như Bài ba mươi bốn, ba mươi lăm sẽ có video riêng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Quy tắc chọn cách theo cấp ma trận", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Ma trận</b></td><td><b>Nên dùng</b></td></tr><tr><td>Cấp $2$</td><td>Công thức $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$</td></tr><tr><td>Cấp $3$ số nhỏ</td><td>Gauss–Jordan hoặc phụ hợp</td></tr><tr><td>Cấp $\ge4$</td><td>Gauss–Jordan</td></tr><tr><td>Có cấu trúc, nhiều $\pm1$</td><td>Giải $Ax=y$</td></tr></table>`,
            say: "Đây là quy tắc chọn cách theo cấp của ma trận, em chép lại. Cấp hai: dùng ngay công thức, đổi chỗ, đổi dấu, chia định thức. Cấp ba số nhỏ: Gauss Jordan hoặc phụ hợp, cách nào tay em quen hơn. Cấp bốn trở lên: Gauss Jordan, vì phụ hợp phải tính quá nhiều định thức. Ma trận có cấu trúc, nhiều số một và trừ một: giải hệ A x bằng y bằng cách cộng trừ phương trình." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Gauss–Jordan — Ch. II §3.7</span><span class="chip c2">Cách 2: phụ hợp — Ch. V §4.1</span><span class="chip c3">Cách 3: giải $Ax=y$ — Ch. II §3</span></div><div class="callout">Ma trận $A$ của ví dụ: cấp $3$, toàn số $0,1$, <b>mỗi dòng đúng hai số $1$</b> — có cấu trúc!</div>`,
            say: "Ba cách thầy sẽ minh họa. Cách một, Gauss Jordan, chương hai mục ba chấm bảy. Cách hai, phụ hợp, chương năm mục bốn chấm một. Cách ba, giải hệ A x bằng y, chương hai mục ba. Hãy nhìn ma trận A của ví dụ: cấp ba, toàn số không và một, mỗi dòng có đúng hai số một. Đó là dấu hiệu của ma trận có cấu trúc, cách ba có thể rất nhanh." },
          { html: R`<div class="box def"><span class="lbl">Các bước chung của dạng</span><div class="step"><b class="n">1</b><span>Lập $(A\mid I_n)$ (mục 3.7).</span></div><div class="step"><b class="n">2</b><span>Gauss xuống: có dòng $0$ ở nửa trái ⇒ không khả nghịch; ngược lại chia cho trụ để đường chéo bằng $1$.</span></div><div class="step"><b class="n">3</b><span>Khử ngược lên; đọc $A^{-1}$ ở nửa phải; thử lại.</span></div></div>`,
            say: "Ba bước chung của dạng này. Bước một: lập ma trận A cạnh ma trận đơn vị I. Bước hai: khử Gauss đi xuống. Nếu nửa trái xuất hiện một dòng toàn số không thì ma trận không khả nghịch và dừng. Nếu không, chia mỗi dòng cho trụ để đường chéo bằng một. Bước ba: khử ngược lên trên, đọc ma trận nghịch đảo ở nửa phải, rồi thử lại." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho ba cách", scenes: [
        { title: "Gauss–Jordan: vì sao (A | I) → (I | A⁻¹)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.7 — nhận xét</span>Tìm $A^{-1}$ ⇔ giải đồng thời $n$ hệ $AX_i=e_i$ ($e_i$ là cột $i$ của $I_n$). Các hệ có chung ma trận $A$ nên khử <b>một lần</b> trên $(A\mid I_n)$.</div><div class="callout">Khử xong $(A\mid I)\to(I\mid X)$ thì $X=A^{-1}$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục ba chấm bảy. Tìm ma trận nghịch đảo của A chính là giải đồng thời n hệ phương trình: A nhân X i bằng e i, trong đó e i là cột thứ i của ma trận đơn vị. Vì các hệ này có chung ma trận A, ta chỉ cần khử một lần trên ma trận A cạnh I. Khi bên trái thành I thì bên phải chính là ma trận nghịch đảo." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.7 — biến đổi sơ cấp trên <u>dòng</u></span>① $D_i\leftrightarrow D_j$ (đổi chỗ).<br>② $D_i\leftarrow\lambda D_i$, $\lambda\neq0$.<br>③ $D_i\leftarrow D_i+\lambda D_j$.</div><div class="box warn"><span class="lbl">Dòng 0 ở nửa trái</span>$\operatorname{rank}A\lt n$ ⇒ $A$ <b>không khả nghịch</b>.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm bảy: ba phép biến đổi sơ cấp, chỉ trên dòng. Một, đổi chỗ hai dòng. Hai, nhân một dòng với số khác không. Ba, cộng vào một dòng một bội của dòng khác. Mỗi phép tác động lên cả hai vế, trái và phải. Nếu nửa trái xuất hiện dòng toàn số không thì hạng của A nhỏ hơn n, và A không khả nghịch." }
        ]},
        { title: "Phụ hợp và giải hệ", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1 — công thức phụ hợp</span>$\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$, $\ \operatorname{adj}A={}^t(\tilde a_{ij})$$$A^{-1}=\frac1{\det A}\operatorname{adj}A\quad(\det A\neq0)$$</div>`,
            say: "Lý thuyết thứ ba, chương năm mục bốn chấm một. Phần phụ đại số a ngã i j bằng trừ một mũ i cộng j nhân định thức con bỏ dòng i cột j. Ma trận phụ hợp adj A là ma trận chuyển vị của bảng các phần phụ đại số. Khi định thức của A khác không, ma trận nghịch đảo bằng một chia định thức, nhân adj A. Nhớ phải chuyển vị." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.2 — giải hệ $Ax=y$</span>Nếu $A$ khả nghịch thì $x=A^{-1}y$. Giải $x$ theo $y$ thì hệ số của $y_1,y_2,y_3$ trong $x_i$ chính là <b>dòng $i$ của $A^{-1}$</b>.</div>`,
            say: "Lý thuyết thứ tư, chương hai mục ba chấm hai. Nếu A khả nghịch thì hệ A x bằng y có nghiệm duy nhất x bằng A mũ trừ một nhân y. Do đó, nếu ta giải được x theo y, thì hệ số của y một, y hai, y ba trong x một chính là dòng một của ma trận nghịch đảo, và tương tự cho các dòng còn lại. Đây là cơ sở của Cách ba." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gauss–Jordan (≈ 5 phút)", title: "(A | I) → (I | A⁻¹) — cách vạn năng", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Lập $(A\mid I_3)$ rồi biến đổi dòng đưa về $(I_3\mid A^{-1})$.</div>`,
            say: "Cách một, Gauss Jordan. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận A cạnh ma trận đơn vị I ba, rồi dùng biến đổi sơ cấp trên dòng để đưa bên trái thành I. Khi bên trái là I thì bên phải là ma trận nghịch đảo. Làm xong, em bấm tiếp để so với lời giải.", wait: 120 },
          { html: R`Lập $(A\mid I_3)$, viết từng dòng:<div class="callout">$D_1=(1,1,0\mid1,0,0)$<br>$D_2=(0,1,1\mid0,1,0)$<br>$D_3=(1,0,1\mid0,0,1)$</div>Cột $1$: trụ $a_{11}=1$ rồi; $a_{21}=0$ rồi; chỉ cần khử $a_{31}=1$.`,
            say: "Lập A cạnh I ba. Dòng một là một, một, không, gạch đứng, một, không, không. Dòng hai là không, một, một, gạch đứng, không, một, không. Dòng ba là một, không, một, gạch đứng, không, không, một. Nhìn cột một: số một ở góc đã là trụ, phần tử dòng hai đã bằng không, chỉ còn phần tử dòng ba bằng một cần khử." },
          { html: R`$D_3\leftarrow D_3-D_1$: lấy $(1,0,1\mid0,0,1)$ trừ $(1,1,0\mid1,0,0)$$$D_3=(0,-1,1\mid-1,0,1)$$`,
            say: "Khử phần tử dòng ba cột một: lấy dòng ba trừ dòng một. Từng ô: một trừ một bằng không. Không trừ một bằng trừ một. Một trừ không bằng một. Bên phải: không trừ một bằng trừ một, không trừ không bằng không, một trừ không bằng một. Dòng ba mới là không, trừ một, một, gạch đứng, trừ một, không, một." },
          { html: R`Cột $2$: trụ là $a_{22}=1$ ($D_2$). Khử $-1$ ở $D_3$: $D_3\leftarrow D_3+D_2$$$D_3=(0,0,2\mid-1,1,1)$$`,
            say: "Sang cột hai. Trụ là phần tử dòng hai cột hai, bằng một. Để khử số trừ một ở dòng ba, ta cộng dòng ba với dòng hai. Từng ô: không cộng không bằng không. Trừ một cộng một bằng không. Một cộng một bằng hai. Bên phải: trừ một cộng không bằng trừ một, không cộng một bằng một, một cộng không bằng một. Dòng ba là không, không, hai, gạch đứng, trừ một, một, một." },
          { html: R`Nửa trái đã bậc thang, $3$ trụ $1,1,2$ đều $\neq0$ ⇒ <b>khả nghịch</b>.<br>Chia $D_3$ cho $2$: $D_3\leftarrow\tfrac12D_3$$$D_3=\left(0,0,1\mid-\tfrac12,\tfrac12,\tfrac12\right)$$`,
            say: "Nửa trái đã có dạng bậc thang, ba trụ là một, một, hai, đều khác không, không có dòng không, nên ma trận A khả nghịch. Bây giờ chia dòng ba cho hai để trụ thành một. Trừ một chia hai là trừ một phần hai, một chia hai là một phần hai, một chia hai là một phần hai. Dòng ba là không, không, một, gạch đứng, trừ một nửa, một nửa, một nửa." },
          { html: R`Khử ngược cột $3$: $D_2\leftarrow D_2-D_3$$$D_2=\left(0,1,0\mid\tfrac12,\tfrac12,-\tfrac12\right)$$<div class="callout">$D_1$ có $a_{13}=0$ nên không đổi.</div>`,
            say: "Bắt đầu khử ngược. Cột ba có trụ ở dòng ba. Dòng một đã có số không ở cột ba nên giữ nguyên. Dòng hai: lấy dòng hai trừ dòng ba. Một trừ một bằng không. Bên phải: không trừ trừ một phần hai bằng một phần hai, một trừ một phần hai bằng một phần hai, không trừ một phần hai bằng trừ một phần hai. Dòng hai là không, một, không, gạch đứng, một nửa, một nửa, trừ một nửa." },
          { html: R`Khử ngược cột $2$: $D_1\leftarrow D_1-D_2$: lấy $(1,1,0\mid1,0,0)$ trừ $D_2$$$D_1=\left(1,0,0\mid\tfrac12,-\tfrac12,\tfrac12\right)$$`,
            say: "Khử ngược cột hai: lấy dòng một trừ dòng hai. Một trừ không bằng một. Một trừ một bằng không. Không trừ không bằng không. Bên phải: một trừ một phần hai bằng một phần hai, không trừ một phần hai bằng trừ một phần hai, không trừ trừ một phần hai bằng một phần hai. Dòng một là một, không, không, gạch đứng, một nửa, trừ một nửa, một nửa." },
          { html: R`Nửa trái đã là $I_3$. Đọc nửa phải:$$A^{-1}=\frac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$$`,
            say: "Nửa trái đã thành ma trận đơn vị. Nửa phải chính là ma trận nghịch đảo: một nửa nhân ma trận có dòng một là một, trừ một, một. Dòng hai là một, một, trừ một. Dòng ba là trừ một, một, một. Tổng cộng năm phép biến đổi: trừ dòng, cộng dòng, chia hai, và hai phép khử ngược." },
          { html: R`<div class="box ok"><span class="lbl">Thử lại (20 giây)</span>Dòng $1$ của $A$ $(1,1,0)$ × cột $1$ của $A^{-1}$ $\tfrac12(1,1,-1)$: $\tfrac12(1+1+0)=1$ ✔.<br>Dòng $1$ × cột $2$ $\tfrac12(-1,1,1)$: $\tfrac12(-1+1+0)=0$ ✔.</div>`,
            say: "Thử lại. Dòng một của A là một, một, không. Cột một của ma trận nghịch đảo là một nửa nhân một, một, trừ một. Nhân vô hướng: một nửa nhân một cộng một cộng không, bằng một nửa nhân hai, bằng một. Đúng. Dòng một nhân cột hai, cột hai là một nửa nhân trừ một, một, một: một nửa nhân trừ một cộng một cộng không, bằng không. Đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Phụ hợp (≈ 5 phút)", title: "A⁻¹ = (1/det A)·adj A", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $\det A$ bằng Sarrus, $9$ phần phụ đại số, rồi $A^{-1}=\dfrac1{\det A}\operatorname{adj}A$.</div>`,
            say: "Cách hai, phụ hợp, kiến thức chương năm. Em hãy dừng video và thử làm theo cách này trước: tính định thức của A bằng quy tắc Sarrus, tính chín phần phụ đại số, chuyển vị thành adj A, rồi chia cho định thức. Cách này dùng khi ma trận cấp ba và em nhớ kỹ quy tắc dấu bàn cờ.", wait: 90 },
          { html: R`Sarrus: $\det A=(1\cdot1\cdot1+1\cdot1\cdot1+0)-(0+0+0)$$$\det A=2\neq0$$`,
            say: "Định thức theo Sarrus. Các tích theo đường chéo chính: một nhân một nhân một bằng một, một nhân một nhân một bằng một, không nhân không nhân không bằng không. Tổng là hai. Các tích theo đường chéo phụ đều bằng không. Vậy định thức bằng hai, khác không, nên A khả nghịch và mẫu số của đáp số sẽ là hai." },
          { html: R`Dòng $1$ của bảng phần phụ:$$\tilde a_{11}=\begin{vmatrix}1&1\\0&1\end{vmatrix}=1,\quad\tilde a_{12}=-\begin{vmatrix}0&1\\1&1\end{vmatrix}=1$$$$\tilde a_{13}=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1$$`,
            say: "Phần phụ đại số dòng một. A ngã một một: bỏ dòng một cột một, còn định thức một, một; không, một, bằng một trừ không, bằng một. A ngã một hai mang dấu trừ: bỏ dòng một cột hai, định thức không, một; một, một, bằng không trừ một, bằng trừ một, nhân dấu trừ ra một. A ngã một ba: định thức không, một; một, không, bằng trừ một." },
          { html: R`Dòng $2$:$$\tilde a_{21}=-\begin{vmatrix}1&0\\0&1\end{vmatrix}=-1,\quad\tilde a_{22}=\begin{vmatrix}1&0\\1&1\end{vmatrix}=1$$$$\tilde a_{23}=-\begin{vmatrix}1&1\\1&0\end{vmatrix}=1$$`,
            say: "Phần phụ đại số dòng hai. A ngã hai một: dấu trừ, bỏ dòng hai cột một, định thức một, không; không, một, bằng một, nên bằng trừ một. A ngã hai hai: dấu cộng, định thức một, không; một, một, bằng một. A ngã hai ba: dấu trừ, định thức một, một; một, không, bằng trừ một, nhân dấu trừ ra một." },
          { html: R`Dòng $3$:$$\tilde a_{31}=\begin{vmatrix}1&0\\1&1\end{vmatrix}=1,\quad\tilde a_{32}=-\begin{vmatrix}1&0\\0&1\end{vmatrix}=-1$$$$\tilde a_{33}=\begin{vmatrix}1&1\\0&1\end{vmatrix}=1$$`,
            say: "Phần phụ đại số dòng ba. A ngã ba một: dấu cộng, bỏ dòng ba cột một, định thức một, không; một, một, bằng một. A ngã ba hai: dấu trừ, định thức một, không; không, một, bằng một, nên bằng trừ một. A ngã ba ba: dấu cộng, định thức một, một; không, một, bằng một." },
          { html: R`Bảng phần phụ rồi <b>chuyển vị</b> (dòng thành cột):$$(\tilde a_{ij})=\begin{pmatrix}1&1&-1\\-1&1&1\\1&-1&1\end{pmatrix}\ \Rightarrow\ \operatorname{adj}A=\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$$`,
            say: "Ghép chín phần phụ đại số thành bảng. Dòng một là một, một, trừ một. Dòng hai là trừ một, một, một. Dòng ba là một, trừ một, một. Bây giờ chuyển vị: dòng một thành cột một, dòng hai thành cột hai, dòng ba thành cột ba. Ta được adj A có dòng một là một, trừ một, một, dòng hai là một, một, trừ một, dòng ba là trừ một, một, một." },
          { html: R`$$A^{-1}=\frac1{\det A}\operatorname{adj}A=\frac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$$<div class="callout">Trùng Cách 1 ✔. Phải tính $9$ định thức cấp $2$ ⇒ ≈ 5 phút.</div>`,
            say: "Chia cho định thức bằng hai: ma trận nghịch đảo là một nửa nhân adj A, trùng hoàn toàn với Cách một. Cách này đúng nhưng phải tính chín định thức cấp hai, nhớ chín dấu bàn cờ, rồi còn chuyển vị, nên cũng mất khoảng năm phút. Điểm mạnh của phụ hợp là ra công thức tường minh khi ma trận có tham số." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Giải hệ Ax = y (≈ 2 phút)", title: "Mẹo “cộng cả ba phương trình”", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Viết hệ $Ax=y$, giải $x_1,x_2,x_3$ theo $y_1,y_2,y_3$, rồi đọc $A^{-1}$.</div>`,
            say: "Cách ba, giải hệ. Em hãy dừng video và thử làm theo cách này trước: viết hệ A x bằng y với ma trận A ở trên, giải x một, x hai, x ba theo y một, y hai, y ba, rồi đọc ra ma trận nghịch đảo. Gợi ý: mỗi phương trình chỉ có hai ẩn, hãy thử cộng cả ba phương trình lại.", wait: 90 },
          { html: R`$Ax=y$ cho hệ:$$x_1+x_2=y_1$$$$x_2+x_3=y_2$$$$x_1+x_3=y_3$$`,
            say: "Viết hệ A x bằng y. Dòng một của A là một, một, không, nên phương trình một là x một cộng x hai bằng y một. Dòng hai là không, một, một, nên phương trình hai là x hai cộng x ba bằng y hai. Dòng ba là một, không, một, nên phương trình ba là x một cộng x ba bằng y ba. Mỗi phương trình thiếu đúng một ẩn." },
          { html: R`Cộng ba phương trình: mỗi ẩn xuất hiện <b>hai lần</b>$$2(x_1+x_2+x_3)=y_1+y_2+y_3$$$$x_1+x_2+x_3=\tfrac12(y_1+y_2+y_3)$$`,
            say: "Cộng cả ba phương trình vế theo vế. Vế trái: x một xuất hiện ở phương trình một và ba, x hai ở phương trình một và hai, x ba ở phương trình hai và ba, nên mỗi ẩn xuất hiện hai lần. Vậy hai nhân tổng ba ẩn bằng tổng y một, y hai, y ba. Chia hai, tổng ba ẩn bằng một nửa nhân tổng ba số y." },
          { html: R`Lấy tổng trừ phương trình <b>thiếu</b> ẩn đó:$$x_3=\tfrac12(y_1+y_2+y_3)-y_1=\tfrac12(-y_1+y_2+y_3)$$`,
            say: "Muốn có x ba: lấy tổng ba ẩn trừ phương trình một, vì phương trình một là x một cộng x hai bằng y một, chính là phần còn lại. Ta được x ba bằng một nửa tổng các y trừ y một. Quy đổi về mẫu hai: một nửa nhân trừ y một cộng y hai cộng y ba." },
          { html: R`Tương tự, trừ phương trình hai và ba:$$x_1=\tfrac12(y_1-y_2+y_3)$$$$x_2=\tfrac12(y_1+y_2-y_3)$$`,
            say: "Làm tương tự. Muốn x một: lấy tổng ba ẩn trừ phương trình hai, được một nửa nhân y một trừ y hai cộng y ba. Muốn x hai: lấy tổng ba ẩn trừ phương trình ba, được một nửa nhân y một cộng y hai trừ y ba. Vậy ta đã giải xong x theo y chỉ bằng vài phép cộng trừ." },
          { html: R`Vì $x=A^{-1}y$, hệ số của $y$ là các dòng của $A^{-1}$:$$A^{-1}=\frac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$$<div class="callout">Trùng Cách 1, 2 ✔ — chỉ ≈ 2 phút.</div>`,
            say: "Vì x bằng A nghịch đảo nhân y, nên hệ số của y trong x một là dòng một của ma trận nghịch đảo: một nửa nhân một, trừ một, một. Dòng hai từ x hai: một nửa nhân một, một, trừ một. Dòng ba từ x ba: một nửa nhân trừ một, một, một. Trùng với hai cách trước, mà chỉ mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Gauss–Jordan</td><td>Ch. II §3.7</td><td>≈ 5 phút</td></tr><tr><td>2. Phụ hợp</td><td>Ch. V §4.1</td><td>≈ 5 phút</td></tr><tr><td>3. Giải hệ</td><td>Ch. II §3</td><td>≈ 2 phút</td></tr></table>`,
            say: "Bảng so sánh ba cách cho ví dụ này. Cách một, Gauss Jordan, khoảng năm phút, chạy đều tay nhưng phải tính sáu ô cho mỗi dòng. Cách hai, phụ hợp, khoảng năm phút, phải tính chín định thức cấp hai và nhớ dấu. Cách ba, giải hệ, khoảng hai phút, vì ma trận có cấu trúc: mỗi phương trình thiếu đúng một ẩn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span>$A$ có cấu trúc (hoán vị vòng, mỗi dòng hai số $1$) ⇒ <b>Cách 3</b>, ≈ 2 phút. Cách 1 hoặc 2 chỉ để kiểm tra.<br><b>Ngoại lệ:</b> đề ghi “bằng Gauss–Jordan” ⇒ trình bày Cách 1.</div>`,
            say: "Cách tối ưu cho ví dụ này là cách ba, giải hệ bằng cách cộng các phương trình, vì ma trận có cấu trúc. Chỉ khoảng hai phút và rất ít chỗ sai. Hai cách còn lại dùng để kiểm tra nếu còn thời gian. Có một ngoại lệ: nếu đề ghi rõ là dùng phương pháp Gauss Jordan thì em phải trình bày Cách một, vì giám khảo chấm theo yêu cầu của đề." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung theo cấp</span>① Cấp $2$ ⇒ công thức.<br>② Cấp $3$ số nhỏ ⇒ Gauss–Jordan hoặc phụ hợp (<b>Ch. V §4</b>).<br>③ Cấp $\ge4$ ⇒ Gauss–Jordan.<br>④ Ma trận có cấu trúc ⇒ giải $Ax=y$ bằng cộng/trừ phương trình.</div>`,
            say: "Quy tắc chung thầy dặn em, theo cấp. Một: cấp hai thì dùng công thức. Hai: cấp ba số nhỏ thì Gauss Jordan hoặc phụ hợp ở chương năm mục bốn, chọn cách tay quen, phụ hợp có ưu điểm là không phải chọn trụ. Ba: từ cấp bốn trở lên thì Gauss Jordan, vì phụ hợp cấp bốn phải tính mười sáu định thức cấp ba. Bốn: ma trận có cấu trúc thì giải hệ bằng cộng trừ phương trình." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>Hệ số toàn $\pm1$ hoặc $0$ ⇒ thử <b>cộng/trừ các phương trình</b> trước khi nghĩ tới Gauss–Jordan.<br>$\det A=2$ ⇒ mẫu số $2$ xuất hiện trong $A^{-1}$ là hợp lý; $\det=\pm1$ ⇒ $A^{-1}$ nguyên.</div>`,
            say: "Mẹo nhìn nhanh. Khi hệ số của ma trận toàn là một, trừ một và không, hãy thử cộng trừ các phương trình trước, đừng vội dùng Gauss Jordan. Ngoài ra, định thức cho em biết trước mẫu số: ở ví dụ này định thức bằng hai nên mẫu số hai xuất hiện là hợp lý. Nếu định thức bằng một hoặc trừ một thì ma trận nghịch đảo có toàn phần tử nguyên." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Mỗi dòng của $A$ có tổng $2$ ⇒ mỗi dòng của $A^{-1}$ có tổng $\tfrac12$: $\tfrac12(1-1+1)=\tfrac12$ ✔.<br>Hoặc nhân một dòng của $A$ với một cột của $A^{-1}$ (kết quả $1$ hoặc $0$).</div>`,
            say: "Mẹo thử lại hai mươi giây. Mỗi dòng của A có tổng bằng hai, nên mỗi dòng của ma trận nghịch đảo phải có tổng bằng một nửa. Dòng một: một nửa nhân một trừ một cộng một, bằng một nửa, đúng. Hoặc nhân một dòng của A với một cột của ma trận nghịch đảo, kết quả phải là một hoặc không. Thử một ô là đủ để phát hiện sai dấu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Biến đổi <b>cột</b> trong $(A\mid I)$ — chỉ được biến đổi <b>dòng</b>.<br>② Quên biến đổi nửa phải, hoặc tính sai một ô trong $6$ ô.<br>③ Phụ hợp: quên <b>chuyển vị</b> hoặc sai dấu bàn cờ.<br>④ Không kiểm khả nghịch trước: dòng $0$ ở nửa trái thì phải dừng.</div>`,
            say: "Các bẫy hay gặp. Một: biến đổi cột trong ma trận A cạnh I, chỉ được biến đổi dòng. Hai: quên biến đổi nửa phải, hoặc tính sai một ô trong sáu ô của mỗi dòng. Ba: ở phụ hợp, quên chuyển vị bảng phần phụ hoặc sai dấu bàn cờ. Bốn: không kiểm khả nghịch trước. Nếu nửa trái xuất hiện dòng không thì phải dừng và kết luận ma trận không có nghịch đảo, như Bài ba mươi lăm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 12", scenes: [
        { title: "Tóm tắt dạng bài", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Ma trận</b></td><td><b>Dùng</b></td></tr><tr><td>Cấp $2$</td><td>Công thức $\frac1{ad-bc}(\dots)$</td></tr><tr><td>Cấp $3$ số nhỏ</td><td>Gauss–Jordan / phụ hợp</td></tr><tr><td>Cấp $\ge4$</td><td>Gauss–Jordan</td></tr><tr><td>Có cấu trúc</td><td>Giải $Ax=y$</td></tr></table><div class="callout">Ví dụ: $A^{-1}=\frac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$.</div>`,
            say: "Tóm tắt dạng mười hai. Cấp hai thì dùng công thức. Cấp ba số nhỏ thì Gauss Jordan hoặc phụ hợp. Cấp bốn trở lên thì Gauss Jordan. Ma trận có cấu trúc thì giải hệ A x bằng y bằng cộng trừ phương trình. Với ví dụ mẫu, ma trận nghịch đảo là một nửa nhân ma trận có dòng một là một, trừ một, một; dòng hai là một, một, trừ một; dòng ba là trừ một, một, một." },
          { html: R`<div class="callout">🎯 Đề thi: <b>kiểm khả nghịch trước</b> (tổng dòng, dòng tỉ lệ, $\det$), rồi chọn cách theo cấp và hình dạng. Cuối cùng <b>thử một ô</b> của $AA^{-1}$.</div>`,
            say: "Chiến lược thi cho dạng này. Việc đầu tiên là kiểm xem ma trận có khả nghịch không: nhìn tổng các dòng, dòng tỉ lệ, hoặc tính nhanh định thức. Sau đó chọn cách theo cấp và hình dạng ma trận. Cuối cùng luôn thử một ô của tích A nhân A nghịch đảo. Các bài cùng dạng như Bài ba mươi bốn, ba mươi lăm và bài bổ sung có video riêng. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
