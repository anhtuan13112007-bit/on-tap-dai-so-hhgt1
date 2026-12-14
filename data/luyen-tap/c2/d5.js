/* Video giải bài — Chương 2, d5: Dạng 5 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d5"] = {
    id: "g-d5", title: "Dạng 5 — tìm ma trận ngược: định nghĩa, công thức cấp hai, đa thức ma trận, và khi nào dùng cách nào", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của Dạng 5", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 5 — Ma trận ngược</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Cho $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$. Tính $A^2$, suy ra $A^{-1}$ (Bài 17).</div>`,
            say: "Chào em. Đây là video về dạng năm của chương hai: tìm ma trận ngược. Ví dụ mẫu của dạng là Bài mười bảy, ma trận cấp ba có số không trên đường chéo và số một ở các ô còn lại. Đề yêu cầu tính A bình phương rồi suy ra A mũ trừ một. Video này dạy cả dạng bài, còn ma trận A chỉ để minh họa." },
          { html: R`<div class="callout">Video này trả lời 3 câu hỏi:<br>① <b>Nhận ra</b> khi nào dùng cách nào?<br>② Mỗi cách làm <b>thế nào</b>, mất bao lâu?<br>③ Quy tắc <b>chọn nhanh nhất</b> khi thi.</div><div class="chips"><span class="chip c1">Giải chi tiết Bài 17</span><span class="chip c2">→ video riêng “Bài 17”</span></div>`,
            say: "Video này trả lời ba câu hỏi. Một: nhìn đề, làm sao nhận ra nên dùng cách nào. Hai: mỗi cách làm thế nào và mất bao lâu. Ba: quy tắc chọn cách nhanh nhất khi đi thi. Còn việc giải thật chậm từng phép tính của Bài mười bảy, kể cả một lỗi in của giáo trình, thầy dành cho video riêng của Bài mười bảy. Ở đây thầy tập trung vào cách nghĩ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 5: nhìn đề đoán cách", scenes: [
        { title: "Dấu hiệu trong đề và cách tương ứng", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Dấu hiệu trong đề</b></td><td><b>Cách</b></td></tr><tr><td>Cho hệ thức $A^2=\dots$, $A^k=O$, $PQR=I$</td><td>Hệ thức / định nghĩa</td></tr><tr><td>Ma trận cấp $2$</td><td>Công thức $2\times2$</td></tr><tr><td>Cấp $3$ đối xứng, nhiều số $0,1$</td><td>Giải hệ hoặc phụ hợp</td></tr><tr><td>Cấp $3$ số lẻ tẻ</td><td>Gauss–Jordan</td></tr></table>`,
            say: "Bảng nhận diện. Dòng một: đề cho sẵn hệ thức như A bình phương bằng một biểu thức, A mũ k bằng không, hay tích P Q R bằng I, thì dùng hệ thức hoặc định nghĩa. Dòng hai: ma trận cấp hai thì dùng công thức cấp hai. Dòng ba: ma trận cấp ba đối xứng, nhiều số không và một, thì giải hệ hoặc dùng phụ hợp. Dòng bốn: cấp ba toàn số lẻ tẻ thì dùng Gauss Jordan." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đa thức triệt tiêu — Ch. II §2.4</span><span class="chip c2">Cách 2: công thức $2\times2$ — Ch. II Bài 18</span></div><div class="chips"><span class="chip c3">Cách 3: giải hệ $Ax=y$ — Ch. II §3</span><span class="chip c4">Cách 4: phụ hợp — Ch. V §4.1</span><span class="chip c5">Cách 5: Gauss–Jordan — Ch. II §3.7</span></div>`,
            say: "Năm cách của dạng này. Cách một, đa thức triệt tiêu, dùng hệ thức, kiến thức mục hai chấm bốn. Cách hai, công thức cho ma trận cấp hai, rút ra từ Bài mười tám. Cách ba, giải hệ A x bằng y, mục ba của chương hai. Cách bốn, phụ hợp, chương năm mục bốn chấm một. Cách năm, Gauss Jordan, chương hai mục ba chấm bảy. Thầy lần lượt minh họa từng cách, rồi so sánh thời gian." },
          { html: R`<div class="box def"><span class="lbl">Các bước chung của dạng</span>① Định nghĩa (§2.4): tìm $X$ với $AX=I$ <b>và</b> $XA=I$.<br>② Từ hệ thức, đưa về $A\cdot(\dots)=I$.<br>③ Nghịch đảo của tích: $(AB)^{-1}=B^{-1}A^{-1}$ — nhân đúng <b>phía</b> trái/phải.</div>`,
            say: "Ba bước chung của dạng này, em chép lại. Một: theo định nghĩa mục hai chấm bốn, chỉ cần tìm ma trận X thỏa A nhân X bằng I và X nhân A bằng I. Hai: từ hệ thức đề cho, đưa về dạng A nhân một biểu thức bằng I. Ba: nghịch đảo của một tích bằng tích các nghịch đảo theo thứ tự ngược, và khi nhân hai vế phải nhân đúng phía, trái hay phải." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho năm cách", scenes: [
        { title: "Định nghĩa và công thức từ hệ thức", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — định nghĩa</span>$A$ khả nghịch nếu có $X$ với $AX=XA=I$; $X=A^{-1}$ duy nhất. Với $A,B$ khả nghịch: $(AB)^{-1}=B^{-1}A^{-1}$ vì $(AB)(B^{-1}A^{-1})=AA^{-1}=I$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục hai chấm bốn. Ma trận A khả nghịch nếu có ma trận X sao cho A nhân X bằng X nhân A bằng I, và X là duy nhất, gọi là A mũ trừ một. Với A và B khả nghịch, nghịch đảo của tích A B là B mũ trừ một nhân A mũ trừ một. Kiểm: A B nhân B mũ trừ một A mũ trừ một, B nhân B nghịch đảo triệt tiêu, còn A nhân A nghịch đảo bằng I." },
          { html: R`<div class="box thm"><span class="lbl">Công thức chung từ hệ thức</span>Nếu $a_mA^m+\dots+a_1A+a_0I=O$ với $a_0\neq0$ thì$$A^{-1}=-\frac1{a_0}\left(a_mA^{m-1}+\dots+a_1I\right)$$</div>`,
            say: "Công thức chung từ hệ thức, rất hay dùng. Giả sử một đa thức của A bằng ma trận không, và hệ số tự do a không khác không. Chuyển số hạng a không I sang vế phải, đặt A ra làm nhân tử chung, rồi chia cho trừ a không. Ta được A mũ trừ một bằng trừ một chia a không, nhân tổng các lũy thừa còn lại của A. Điều kiện bắt buộc là hệ số tự do khác không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 18 — cấp 2</span>$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $ad-bc\neq0$:$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$</div><div class="callout">Nhớ: <b>đổi chỗ</b> đường chéo chính, <b>đổi dấu</b> đường chéo phụ, chia định thức.</div>`,
            say: "Công thức cho ma trận cấp hai, rút ra từ Bài mười tám. Ma trận a, b; c, d với a d trừ b c khác không thì có ma trận nghịch đảo bằng một chia a d trừ b c, nhân ma trận d, trừ b; trừ c, a. Em nhớ bằng câu: đổi chỗ hai phần tử đường chéo chính, đổi dấu hai phần tử đường chéo phụ, rồi chia cho định thức." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đa thức triệt tiêu (≈ 2 phút)", title: "Đưa hệ thức về dạng A·X = I", scenes: [
        { title: "Minh họa bằng ma trận A", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Với $A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$, hãy viết $A^2$ qua $A$ và $I$, rồi đưa về $A\cdot(\dots)=I$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Cho biết A bình phương là ma trận hai, một, một; một, hai, một; một, một, hai. Hãy viết A bình phương theo A và I, rồi đưa về dạng A nhân một ma trận bằng I và suy ra A mũ trừ một.", wait: 90 },
          { html: R`So với $A$ (đường chéo $0$, ngoài $1$): $A^2$ có đường chéo $2$, ngoài đường chéo $1$ ⇒$$A^2=A+2I$$<div class="callout">Giáo trình in $A+I$ — sai, xem video Bài 17.</div>`,
            say: "Nhìn quy luật: A có đường chéo bằng không và ngoài đường chéo bằng một, còn A bình phương có đường chéo bằng hai và ngoài đường chéo vẫn bằng một. Vậy A bình phương bằng A cộng hai I. Giáo trình in A cộng I, đó là lỗi in, thầy phân tích kỹ ở video của Bài mười bảy. Ở đây ta dùng hệ thức đúng." },
          { html: R`$$A^2-A=2I\iff A\,(A-I)=2I\iff A\cdot\Big[\tfrac12(A-I)\Big]=I$$<div class="callout">$(A-I)A=A^2-A=2I$ nên phía còn lại cũng bằng $I$ (đa thức của $A$ giao hoán với $A$).</div>`,
            say: "Chuyển vế: A bình phương trừ A bằng hai I. Đặt A ra ngoài: A nhân A trừ I bằng hai I. Nhân một phần hai: A nhân một nửa A trừ I bằng I. Phía bên kia, A trừ I nhân A cũng bằng A bình phương trừ A, bằng hai I, nên cũng ra I. Em chỉ cần nói thêm: A trừ I là đa thức của A nên giao hoán với A." },
          { html: R`$$A^{-1}=\tfrac12(A-I)=\frac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$$<div class="callout">Thử: dòng 1 của $A$ $(0,1,1)$ × cột 1 $\tfrac12(-1,1,1)$ $=\tfrac12\cdot2=1$ ✔.</div>`,
            say: "Kết luận: A mũ trừ một bằng một nửa A trừ I, tức một nửa nhân ma trận trừ một, một, một; một, trừ một, một; một, một, trừ một. Thử lại một phần tử: dòng một của A nhân cột một của kết quả bằng không nhân trừ một, cộng một nhân một, cộng một nhân một, bằng hai, nhân một nửa, bằng một. Đúng." },
          { html: R`<div class="box ex"><span class="lbl">Cùng kiểu — đa thức bậc hai khác</span>$A^2-3A+2I=O$: $a_0=2$ ⇒ $A\,(3I-A)=2I$ ⇒ $A^{-1}=\tfrac12(3I-A)$.<br><span class="lbl">Cùng kiểu — $A^k=O$</span>$(I-A)\,(I+A+\dots+A^{k-1})=I-A^k=I$.</div>`,
            say: "Cùng một ý tưởng cho nhiều đề khác. Nếu A bình phương trừ ba A cộng hai I bằng không, hệ số tự do là hai, đặt A ra ngoài ta được A nhân ba I trừ A bằng hai I, nên A mũ trừ một bằng một nửa nhân ba I trừ A. Nếu A mũ k bằng không, thì I trừ A nhân tổng I cộng A cộng đến A mũ k trừ một bằng I trừ A mũ k, bằng I, nên I trừ A khả nghịch với nghịch đảo là tổng đó." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Công thức cấp 2 (≈ 1 phút)", title: "Đổi chỗ, đổi dấu, chia định thức", scenes: [
        { title: "Minh họa bằng ma trận cấp 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tìm ma trận ngược của $B=\begin{pmatrix}2&1\\5&3\end{pmatrix}$.</div>`,
            say: "Cách hai, cho ma trận cấp hai. Em hãy dừng video và thử làm: tìm ma trận ngược của ma trận B bằng hai, một; năm, ba, bằng công thức đổi chỗ, đổi dấu, chia định thức.", wait: 60 },
          { html: R`$$\det B=2\cdot3-1\cdot5=6-5=1\neq0$$<div class="callout">$\det B\neq0$ ⇒ $B$ khả nghịch.</div>`,
            say: "Định thức bằng hai nhân ba trừ một nhân năm, tức sáu trừ năm, bằng một. Khác không, nên B khả nghịch. Luôn tính định thức trước, vì nếu bằng không thì dừng, B không có ma trận ngược." },
          { html: R`Đổi chỗ $(2,3)\to(3,2)$; đổi dấu $(1,5)\to(-1,-5)$; chia $1$:$$B^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$$<div class="callout">Thử: dòng 1 của $B$ × cột 1: $2\cdot3+1\cdot(-5)=1$ ✔; dòng 1 × cột 2: $2\cdot(-1)+1\cdot2=0$ ✔.</div>`,
            say: "Đổi chỗ hai phần tử đường chéo chính, hai và ba thành ba và hai. Đổi dấu hai phần tử đường chéo phụ, một và năm thành trừ một và trừ năm. Chia cho định thức bằng một. Ta được ba, trừ một; trừ năm, hai. Thử: hai nhân ba cộng một nhân trừ năm bằng một, và hai nhân trừ một cộng một nhân hai bằng không. Đúng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Giải hệ Ax = y (≈ 2 phút)", title: "Mẹo “cộng cả ba phương trình”", scenes: [
        { title: "Minh họa bằng ma trận A", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Giải hệ $Ax=y$ với $A$ ở trên, tìm $x$ theo $y$, rồi đọc $A^{-1}$.</div>`,
            say: "Cách ba, giải hệ. Em hãy dừng video và thử làm: viết hệ A x bằng y với ma trận A ở trên, giải x theo y, rồi đọc ra ma trận nghịch đảo. Dùng cách này khi không có hệ thức nhưng ma trận có nhiều số không và một.", wait: 90 },
          { html: R`$$x_2+x_3=y_1,\quad x_1+x_3=y_2,\quad x_1+x_2=y_3$$Cộng ba phương trình: $x_1+x_2+x_3=\tfrac12(y_1+y_2+y_3)$.`,
            say: "Hệ là x hai cộng x ba bằng y một, x một cộng x ba bằng y hai, x một cộng x hai bằng y ba. Cộng ba phương trình, mỗi ẩn xuất hiện hai lần, nên hai nhân tổng ba ẩn bằng tổng ba số y. Vậy tổng ba ẩn bằng một nửa tổng y một, y hai, y ba." },
          { html: R`Lấy tổng trừ phương trình thiếu ẩn đó:$$x_1=\tfrac12(-y_1+y_2+y_3)$$$$x_2=\tfrac12(y_1-y_2+y_3)$$$$x_3=\tfrac12(y_1+y_2-y_3)$$Hệ số của $y$ là các dòng của $A^{-1}$ (vì $x=A^{-1}y$) ✔.`,
            say: "Muốn có x một, lấy tổng ba ẩn trừ x hai cộng x ba, tức trừ y một. Ta được x một bằng một nửa nhân trừ y một, cộng y hai, cộng y ba. Tương tự cho x hai và x ba. Vì x bằng A mũ trừ một nhân y, nên hệ số của y chính là các dòng của ma trận nghịch đảo: một nửa nhân trừ một, một, một, và hai dòng còn lại, trùng với Cách một." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Phụ hợp (≈ 4 phút)", title: "A⁻¹ = (1/det A)·adj A", scenes: [
        { title: "Minh họa bằng ma trận A", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Tính $\det A$ bằng Sarrus, vài phần phụ đại số, rồi dùng $A^{-1}=\dfrac1{\det A}\operatorname{adj}A$.</div>`,
            say: "Cách bốn, phụ hợp, kiến thức chương năm. Em hãy dừng video và thử làm: tính định thức của A bằng quy tắc Sarrus, tính các phần phụ đại số, rồi dùng công thức một chia định thức nhân adj A. Cách này dùng khi ma trận cấp ba và em nhớ kỹ quy tắc dấu bàn cờ.", wait: 90 },
          { html: R`Sarrus: $\det A=(0+1+1)-(0+0+0)=2\neq0$.<br>Phần phụ đại số đầu tiên:$$\tilde a_{11}=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1,\quad\tilde a_{12}=-\begin{vmatrix}1&1\\1&0\end{vmatrix}=1$$$$\tilde a_{13}=\begin{vmatrix}1&0\\1&1\end{vmatrix}=1$$`,
            say: "Định thức theo Sarrus: không cộng một cộng một, trừ không, bằng hai, khác không. Phần phụ đại số: a ngã một một là định thức không, một; một, không, bằng trừ một. A ngã một hai là trừ định thức một, một; một, không, tức trừ trừ một, bằng một. A ngã một ba là định thức một, không; một, một, bằng một." },
          { html: R`$A$ đối xứng ⇒ bảng phần phụ đối xứng; $\tilde a_{22}=\tilde a_{33}=-1$, các ô ngoài đường chéo $=1$:$$A^{-1}=\frac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$$<div class="callout">Trùng Cách 1, 2 ✔. Tính cả 9 phần phụ ⇒ ≈ 4 phút.</div>`,
            say: "Vì A đối xứng nên bảng phần phụ cũng đối xứng. A ngã hai hai và a ngã ba ba đều bằng trừ một, các ô ngoài đường chéo đều bằng một. Chuyển vị không làm đổi gì, chia hai, ta được một nửa nhân ma trận trừ một, một, một; một, trừ một, một; một, một, trừ một. Cách này đúng nhưng phải tính chín phần phụ đại số, nên mất khoảng bốn phút." }
        ]}
      ]},

      /* ================= CÁCH 5 ================= */
      { sec: "Cách 5 — Gauss–Jordan (≈ 5 phút)", title: "(A | I) → (I | A⁻¹) — cách “vạn năng”", scenes: [
        { title: "Minh họa bằng ma trận A", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 5</span>Dùng biến đổi sơ cấp trên dòng đưa $(A\mid I)$ về $(I\mid A^{-1})$. Chú ý $a_{11}=0$.</div>`,
            say: "Cách năm, Gauss Jordan, cách vạn năng dùng được cho mọi ma trận vuông. Em hãy dừng video và thử làm: dùng biến đổi sơ cấp trên dòng đưa A cạnh I thành I cạnh A mũ trừ một. Chú ý phần tử đầu tiên bằng không nên phải đổi chỗ hai dòng.", wait: 90 },
          { html: R`Các phép biến đổi (mỗi phép tác động lên cả hai vế):<div class="callout">$D_1\leftrightarrow D_2$ (đưa trụ $1$ lên góc)<br>$D_3\leftarrow D_3-D_1$<br>$D_3\leftarrow D_3-D_2$ ⇒ $D_3=(0,0,-2\mid-1,-1,1)$</div>`,
            say: "Các phép biến đổi. Đổi chỗ dòng một và dòng hai để có số một ở góc. Lấy dòng ba trừ dòng một. Rồi lấy dòng ba trừ dòng hai. Sau ba phép này, dòng ba là không, không, trừ hai, gạch đứng, trừ một, trừ một, một. Mỗi phép biến đổi tác động lên cả hai vế, trái và phải, nên phải tính sáu ô cho mỗi dòng." },
          { html: R`$D_3\leftarrow-\tfrac12D_3$, rồi $D_1\leftarrow D_1-D_3$, $D_2\leftarrow D_2-D_3$:$$A^{-1}=\frac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$$<div class="callout">Đúng nhưng 6 phép biến đổi — chi tiết từng dòng ở video Bài 17.</div>`,
            say: "Chia dòng ba cho trừ hai, rồi lấy dòng một trừ dòng ba, dòng hai trừ dòng ba để khử ngược lên. Bên trái thành ma trận đơn vị, bên phải là một nửa nhân ma trận trừ một, một, một; một, trừ một, một; một, một, trừ một. Đúng, nhưng tốn sáu phép biến đổi. Từng dòng được tính chi tiết ở video riêng của Bài mười bảy." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Hệ thức</td><td>Ch. II §2.4</td><td>≈ 2 phút</td></tr><tr><td>2. Công thức $2\times2$</td><td>Ch. II Bài 18</td><td>≈ 1 phút</td></tr><tr><td>3. Giải hệ</td><td>Ch. II §3</td><td>≈ 2 phút</td></tr><tr><td>4. Phụ hợp</td><td>Ch. V §4.1</td><td>≈ 4 phút</td></tr><tr><td>5. Gauss–Jordan</td><td>Ch. II §3.7</td><td>≈ 5 phút</td></tr></table>`,
            say: "Bảng so sánh năm cách. Cách một, dùng hệ thức, khoảng hai phút. Cách hai, công thức cấp hai, khoảng một phút nhưng chỉ cho ma trận cấp hai. Cách ba, giải hệ, khoảng hai phút khi ma trận đẹp. Cách bốn, phụ hợp, khoảng bốn phút cho ma trận cấp ba. Cách năm, Gauss Jordan, khoảng năm phút, dùng được cho mọi ma trận nhưng dài và dễ sai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho Bài 17</span>Đề bảo “tính $A^2$, <b>suy ra</b> $A^{-1}$” ⇒ <b>Cách 1</b>, chuyển về $A\cdot(\dots)=I$. Các cách khác để <b>kiểm tra</b>.</div>`,
            say: "Cho Bài mười bảy: đề bảo tính A bình phương rồi suy ra A mũ trừ một, nên Cách một là nhanh nhất và cũng là cách đề yêu cầu. Các cách còn lại dùng để kiểm tra khi còn thời gian. Em đừng dùng Gauss Jordan cho bài có sẵn hệ thức, vì đúng đáp số nhưng không đúng ý đề." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Có <b>hệ thức</b> ⇒ dùng hệ thức.<br>② Cấp $2$ ⇒ công thức $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.<br>③ Cấp $3$ đẹp (đối xứng, nhiều $0,1$) ⇒ giải hệ / phụ hợp.<br>④ Cấp $3$ số lẻ tẻ ⇒ Gauss–Jordan.</div>`,
            say: "Quy tắc chung thầy dặn em. Một: có hệ thức thì dùng hệ thức. Hai: ma trận cấp hai thì dùng công thức, đổi chỗ, đổi dấu, chia định thức. Ba: ma trận cấp ba đẹp, đối xứng, nhiều số không và một, thì giải hệ hoặc phụ hợp. Bốn: ma trận cấp ba toàn số lẻ tẻ thì Gauss Jordan, vì nó chạy đều tay, không cần nhìn ra mẹo." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>Đề có chữ “<b>suy ra</b>” hay cho sẵn $A^2$, $A^k$, $PQR=I$ ⇒ có hệ thức, <b>đừng Gauss–Jordan</b>.<br>Hệ thức $\dots+a_0I=O$: chỉ cần $a_0\neq0$ là có $A^{-1}$.</div>`,
            say: "Mẹo nhìn nhanh. Đề có chữ suy ra, hoặc cho sẵn A bình phương, A mũ k, hay tích P Q R bằng I, nghĩa là đã có hệ thức, đừng dùng Gauss Jordan. Còn khi đã có hệ thức mà em thấy hệ số tự do, tức số hạng đứng trước I, khác không, thì chắc chắn có ma trận nghịch đảo và viết được ngay bằng công thức chung." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Mỗi dòng của $A$ có tổng $2$ ⇒ mỗi dòng của $A^{-1}$ có tổng $\tfrac12$: $\tfrac12(-1+1+1)=\tfrac12$ ✔.<br>Cấp 2: thử $AA^{-1}$ một phần tử (dòng 1 × cột 1).</div>`,
            say: "Mẹo thử lại mười giây. Với ma trận A của chúng ta, mỗi dòng có tổng bằng hai, nên mỗi dòng của ma trận nghịch đảo phải có tổng một nửa. Dòng một: một nửa nhân trừ một cộng một cộng một, bằng một nửa, đúng. Với ma trận cấp hai, chỉ cần nhân dòng một với cột một của ma trận nghịch đảo, phải ra một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Quên chia hệ số $a_0$: viết $A^{-1}=A-I$ thay vì $\tfrac12(A-I)$.<br>② Nhân sai <b>phía</b> (trái/phải) khi có tích nhiều ma trận.<br>③ Viết $(AB)^{-1}=A^{-1}B^{-1}$ — phải đảo thứ tự.<br>④ Công thức cấp 2: đổi dấu nhầm đường chéo chính.</div>`,
            say: "Các bẫy hay gặp. Một: quên chia cho hệ số tự do, viết A mũ trừ một bằng A trừ I thay vì một nửa A trừ I. Hai: nhân sai phía, trái hay phải, khi có tích nhiều ma trận, vì phép nhân ma trận không giao hoán. Ba: viết nghịch đảo của A B bằng A nghịch đảo nhân B nghịch đảo, phải đảo thứ tự. Bốn: ở công thức cấp hai, đổi dấu nhầm hai phần tử trên đường chéo chính." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 5", scenes: [
        { title: "Tóm tắt dạng bài", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Đề cho</b></td><td><b>Dùng</b></td></tr><tr><td>Hệ thức</td><td>$A\cdot(\dots)=I$</td></tr><tr><td>Ma trận cấp $2$</td><td>$\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$</td></tr><tr><td>Cấp $3$ đẹp</td><td>Giải hệ / phụ hợp</td></tr><tr><td>Cấp $3$ lẻ tẻ</td><td>Gauss–Jordan</td></tr></table><div class="callout">Bài 17: $A^2=A+2I$ ⇒ $A^{-1}=\tfrac12(A-I)$.</div>`,
            say: "Tóm tắt dạng năm. Đề cho hệ thức thì đưa về A nhân một biểu thức bằng I. Ma trận cấp hai thì dùng công thức đổi chỗ, đổi dấu, chia định thức. Cấp ba đẹp thì giải hệ hoặc phụ hợp. Cấp ba lẻ tẻ thì Gauss Jordan. Với ví dụ mẫu, A bình phương bằng A cộng hai I, nên A mũ trừ một bằng một nửa nhân A trừ I." },
          { html: R`<div class="callout">🎯 Đề thi: <b>nhìn đề có hệ thức hay không</b> trước khi tính bất cứ gì. Có ⇒ chuyển vế, đặt $A$ ra ngoài, chia hệ số tự do. Cuối cùng <b>thử 1 phần tử</b> của $AA^{-1}$.</div>`,
            say: "Chiến lược thi cho dạng này. Việc đầu tiên là nhìn đề xem có hệ thức hay không. Nếu có, chuyển vế, đặt A ra ngoài và chia cho hệ số tự do. Nếu không có, chọn cách theo cấp và hình dạng ma trận. Cuối cùng luôn thử lại một phần tử của A nhân A mũ trừ một. Em muốn xem lời giải thật chậm của ví dụ này thì xem video Bài mười bảy. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
