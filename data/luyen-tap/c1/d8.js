/* Video giải bài — Chương 1, d8: Dạng 8 — ví dụ mẫu (Bài 5: D song song P — vị trí tương đối, điều kiện tham số) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d8"] = {
    id: "g-d8", title: "Dạng 8 — Vị trí tương đối, điều kiện tham số và điều kiện bằng định thức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu và việc cần làm", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 8 — Vị trí tương đối</h3><div class="box q"><span class="lbl">Ví dụ mẫu (Bài 5)</span>Tìm $a$ để $D:\ x=2z-3,\ y=az+1$ song song với $P:\ x+2y-4z+5=0$.</div>`,
            say: "Chào em. Đây là video về cả dạng tám của chương một: vị trí tương đối, điều kiện tham số và điều kiện bằng định thức. Ví dụ mẫu là bài năm. Tìm a để đường thẳng D: x bằng hai z trừ ba, y bằng a z cộng một, song song với mặt phẳng P: x cộng hai y trừ bốn z cộng năm bằng không. Thầy sẽ dạy cả dạng trước, rồi mới giải ví dụ này." },
          { html: R`<div class="chips"><span class="chip c1">Hai mặt phẳng</span><span class="chip c2">Đường và mặt</span><span class="chip c3">Hai đường</span><span class="chip c4">Thẳng hàng / đồng quy</span></div><div class="callout">Bốn tình huống, mỗi tình huống một công cụ nhanh nhất. Video này dạy cả bốn, rồi giải ví dụ mẫu.</div>`,
            say: "Thầy gạch chân điều cần làm. Dạng tám có bốn tình huống: vị trí hai mặt phẳng, vị trí đường và mặt, vị trí hai đường, và điều kiện thẳng hàng hay đồng quy. Mỗi tình huống có một công cụ nhanh nhất. Em sẽ học cả bốn bằng các ví dụ ngắn, mỗi ví dụ có một khoảng dừng để em tự làm. Sau đó ví dụ mẫu thuộc tình huống thứ hai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Nhận ra dạng 8 và các bước chung", scenes: [
        { title: "Khi nào là dạng 8? Các bước chung", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">“Song song”</span><span class="chip c2">“Cắt nhau”, “đồng phẳng”</span><span class="chip c3">“Thẳng hàng”, “đồng quy”</span></div><div class="callout">Nhận biết: đề hỏi <b>vị trí</b> của đường, mặt và có <b>tham số</b> cần tìm.</div>`,
            say: "Nhận diện dạng tám. Đề hỏi vị trí tương đối của đường và mặt: song song, cắt nhau, đồng phẳng, nằm trong, hoặc ba điểm thẳng hàng, ba đường đồng quy. Thường có một hay hai tham số cần tìm, như a và b. Thấy các từ khóa này em nghĩ ngay tới dạng tám." },
          { html: R`<div class="step"><b class="n">①</b><span>Viết đủ: <b>điểm + chỉ phương</b> cho đường, <b>pháp tuyến</b> cho mặt.</span></div><div class="step"><b class="n">②</b><span>Chọn công cụ theo tình huống (hai mặt / đường–mặt / hai đường).</span></div><div class="step"><b class="n">③</b><span>Có tham số: lập điều kiện, giải, rồi <b>kiểm trường hợp trùng, nằm trong</b>.</span></div>`,
            say: "Ba bước chung của dạng này. Bước một: viết đủ dữ kiện, đường thì cần một điểm và một vector chỉ phương, mặt thì cần vector pháp tuyến. Bước hai: chọn công cụ tùy tình huống. Bước ba: khi có tham số, lập điều kiện rồi giải, và đừng quên kiểm tra trường hợp trùng hoặc nằm trong, vì đây là chỗ hay mất điểm." },
          { html: R`<table class="mini"><tr><td><b>Tình huống</b></td><td><b>Công cụ</b></td></tr><tr><td>Hai mặt</td><td>Tỉ lệ $A:B:C:D$</td></tr><tr><td>Đường–mặt</td><td>Thế tham số / $\langle\vec v,\vec n\rangle$</td></tr><tr><td>Hai đường</td><td>$\vec v_1\times\vec v_2$, tích hỗn hợp</td></tr><tr><td>Thẳng hàng, đồng quy</td><td>Định thức $=0$</td></tr></table>`,
            say: "Bảng tóm tắt công cụ. Hai mặt phẳng: so sánh tỉ lệ các hệ số A, B, C, D. Đường và mặt: thế tham số của đường vào mặt, hoặc tích vô hướng của chỉ phương với pháp tuyến. Hai đường: tích hữu hướng của hai chỉ phương, rồi tích hỗn hợp. Thẳng hàng hoặc đồng quy: một định thức bằng không. Mỗi tình huống ta sẽ làm một ví dụ nhỏ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Bài toán 1, 2, hai đường, định thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — Bài toán 1: hai mặt phẳng</span>$\vec n_1\times\vec n_2\neq\vec O$ ⇒ <b>cắt</b>.<br>$A_1:B_1:C_1=A_2:B_2:C_2\neq D_1:D_2$ ⇒ <b>song song</b>.<br>Cả bốn tỉ lệ bằng nhau ⇒ <b>trùng</b>.</div>`,
            say: "Lý thuyết thứ nhất, bài toán một, mục bốn chấm ba. Hai mặt phẳng cắt nhau khi tích hữu hướng của hai pháp tuyến khác vector không. Song song khi ba tỉ lệ A, B, C bằng nhau nhưng tỉ lệ của D khác. Trùng khi cả bốn tỉ lệ A, B, C, D đều bằng nhau. Nhớ rằng D cũng phải so tỉ lệ, đây là điểm phân biệt song song và trùng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — Bài toán 2: đường và mặt</span>Thế $M_0+t\vec v$ vào $P$: $(Aa+Bb+Cc)t+(Ax_0+By_0+Cz_0+D)=0$.<br>Hệ số $t\neq0$ ⇒ <b>cắt</b>. Hệ số $=0$, hằng $\neq0$ ⇒ <b>song song</b>. Cả hai $=0$ ⇒ <b>nằm trong</b>.</div>`,
            say: "Lý thuyết thứ hai, bài toán hai. Thế điểm tổng quát M không cộng t v vào phương trình mặt, ta được một phương trình bậc nhất theo t. Hệ số của t khác không thì cắt. Hệ số bằng không, hằng số khác không thì vô nghiệm, song song. Cả hai bằng không thì đúng với mọi t, đường nằm trong mặt. Hệ số của t chính là tích vô hướng của chỉ phương với pháp tuyến." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6, §3.7, §4.3 — hai đường</span>• $\vec v_1\times\vec v_2\neq\vec O$: không song song.<br>• Đồng phẳng $\iff(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})=0$ ⇒ <b>cắt</b>.<br>• $(\cdot)\neq0$ ⇒ <b>chéo nhau</b>.<br>• $\vec v_1\times\vec v_2=\vec O$: song song hoặc trùng.</div>`,
            say: "Lý thuyết thứ ba, hai đường thẳng, dùng tích hữu hướng mục ba chấm sáu và tích hỗn hợp mục ba chấm bảy. Nếu tích hữu hướng của hai chỉ phương khác không, hai đường không song song. Khi đó nếu tích hỗn hợp bằng không thì hai đường đồng phẳng, tức cắt nhau; nếu khác không thì chéo nhau. Nếu tích hữu hướng bằng không thì song song hoặc trùng, phải thử một điểm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.5, §3.2, §4.2 — điều kiện bằng định thức</span>• $A,B,C$ trong mặt phẳng <b>thẳng hàng</b> $\iff\begin{vmatrix}x_A&y_A&1\\x_B&y_B&1\\x_C&y_C&1\end{vmatrix}=0$.<br>• Ba đường $a_ix+b_iy+c_i=0$ <b>đồng quy</b> $\iff\det(a_i,b_i,c_i)=0$ (và không có hai đường song song).</div>`,
            say: "Lý thuyết thứ tư, chương năm, các điều kiện bằng định thức. Ba điểm trong mặt phẳng thẳng hàng khi và chỉ khi định thức có ba dòng là x, y, một của từng điểm bằng không. Ba đường thẳng trong mặt phẳng đồng quy khi định thức ba dòng là các hệ số a, b, c bằng không, với điều kiện không có hai đường song song. Tương tự, ba mặt phẳng có đúng một điểm chung khi định thức ba pháp tuyến khác không." }
        ]}
      ]},

      /* ================= MINH HỌA 1 ================= */
      { sec: "Minh họa 1 — Hai mặt phẳng", title: "So tỉ lệ các hệ số A, B, C, D (≈ 1 phút)", scenes: [
        { title: "Hai mặt phẳng song song hay trùng?", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$P:\ x+2y-z+3=0$ và $Q:\ 2x+4y-2z+m=0$. Tìm $m$ để $P\parallel Q$, và để $P\equiv Q$.</div>`,
            say: "Minh họa thứ nhất, hai mặt phẳng. Em hãy dừng video và thử làm theo cách này trước. Mặt P: x cộng hai y trừ z cộng ba bằng không. Mặt Q: hai x cộng bốn y trừ hai z cộng m bằng không. Tìm m để hai mặt song song, và tìm m để hai mặt trùng nhau. Chỉ cần so sánh các tỉ lệ hệ số, không cần tính gì phức tạp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\dfrac{A_1}{A_2}=\dfrac12,\ \dfrac{B_1}{B_2}=\dfrac24=\dfrac12,\ \dfrac{C_1}{C_2}=\dfrac{-1}{-2}=\dfrac12$ — ba tỉ lệ bằng nhau.</span></div>`,
            say: "Bước một, so ba hệ số đầu. Một chia hai bằng một phần hai. Hai chia bốn bằng một phần hai. Trừ một chia trừ hai bằng một phần hai. Ba tỉ lệ bằng nhau, nên hai mặt hoặc song song hoặc trùng, chắc chắn không cắt nhau, với mọi m." },
          { html: R`<div class="step"><b class="n">2</b><span>So $D$: $\dfrac{D_1}{D_2}=\dfrac3m$. $\ \dfrac3m=\dfrac12\iff m=6$.</span></div><div class="callout">$m=6$: <b>trùng</b>. $m\neq6$: <b>song song</b>.</div>`,
            say: "Bước hai, so hệ số tự do. Ba chia m so với một phần hai. Ba chia m bằng một phần hai khi m bằng sáu. Khi m bằng sáu cả bốn tỉ lệ bằng nhau, hai mặt trùng. Khi m khác sáu, ba tỉ lệ đầu bằng nhau nhưng tỉ lệ của hệ số tự do khác, hai mặt song song. Em để ý: không có giá trị m nào cho hai mặt cắt nhau." }
        ]}
      ]},

      /* ================= MINH HỌA 2 ================= */
      { sec: "Minh họa 2 — Đường và mặt", title: "Thế tham số vào mặt (≈ 1 phút)", scenes: [
        { title: "Đường và mặt có tham số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$D$ qua $M_0(1,0,2)$, chỉ phương $\vec v=(1,2,-1)$; $P:\ x+y+3z+m=0$. Tìm $m$ để $D\parallel P$ và để $D\subset P$.</div>`,
            say: "Minh họa thứ hai, đường và mặt. Em hãy dừng video và thử làm theo cách này trước. Đường D đi qua điểm một, không, hai với chỉ phương một, hai, trừ một. Mặt P: x cộng y cộng ba z cộng m bằng không. Tìm m để D song song với P, và tìm m để D nằm trong P. Hãy thế tham số của D vào P.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$x=1+t,\ y=2t,\ z=2-t$. Thế vào $P$: $(1+t)+2t+3(2-t)+m=0$.</span></div>`,
            say: "Phương trình tham số của D: x bằng một cộng t, y bằng hai t, z bằng hai trừ t. Thế vào P: một cộng t, cộng hai t, cộng ba nhân hai trừ t, cộng m, bằng không. Đây là phương trình một ẩn t." },
          { html: R`<div class="step"><b class="n">2</b><span>Hệ số $t$: $1+2-3=0$. Hằng số: $1+6+m=m+7$.</span></div>$$0\cdot t+(m+7)=0$$`,
            say: "Gom hệ số của t: một cộng hai trừ ba bằng không. Gom hằng số: một cộng sáu cộng m bằng m cộng bảy. Phương trình thành không nhân t cộng m cộng bảy bằng không. Hệ số của t luôn bằng không, nên với mọi m, đường D không bao giờ cắt mặt P." },
          { html: R`<div class="callout">$m+7\neq0\iff m\neq-7$: vô nghiệm ⇒ <b>song song</b>.<br>$m+7=0\iff m=-7$: đúng mọi $t$ ⇒ <b>$D\subset P$</b>.</div>`,
            say: "Nếu m cộng bảy khác không, tức m khác trừ bảy, phương trình vô nghiệm, đường song song với mặt. Nếu m cộng bảy bằng không, tức m bằng trừ bảy, phương trình đúng với mọi t, đường nằm trong mặt. Ví dụ này khác ví dụ mẫu ở chỗ cả hai trường hợp song song và nằm trong đều xảy ra." }
        ]}
      ]},

      /* ================= MINH HỌA 3 ================= */
      { sec: "Minh họa 3 — Hai đường", title: "Tích hữu hướng rồi tích hỗn hợp (≈ 2 phút)", scenes: [
        { title: "Cắt nhau hay chéo nhau?", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$D_1$ qua $M_1(0,0,0)$, $\vec v_1=(1,1,0)$; $D_2$ qua $M_2(1,0,m)$, $\vec v_2=(0,1,1)$. Tìm $m$ để $D_1,D_2$ cắt nhau.</div>`,
            say: "Minh họa thứ ba, hai đường. Em hãy dừng video và thử làm theo cách này trước. Đường D một qua gốc tọa độ với chỉ phương một, một, không. Đường D hai qua điểm một, không, m với chỉ phương không, một, một. Tìm m để hai đường cắt nhau. Gợi ý: kiểm tra chỉ phương có tỉ lệ không, rồi tính tích hỗn hợp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec v_1\times\vec v_2=(1\cdot1-0\cdot1,\ 0\cdot0-1\cdot1,\ 1\cdot1-1\cdot0)=(1,-1,1)\neq\vec O$</span></div>`,
            say: "Bước một, tích hữu hướng. Thành phần thứ nhất: một nhân một trừ không nhân một, bằng một. Thành phần thứ hai: không nhân không trừ một nhân một, bằng trừ một. Thành phần thứ ba: một nhân một trừ một nhân không, bằng một. Kết quả khác vector không, nên hai chỉ phương không cùng phương, hai đường không song song. Vậy chỉ còn cắt nhau hoặc chéo nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>$\overrightarrow{M_1M_2}=(1,0,m)$.</span></div>$$(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})=\begin{vmatrix}1&1&0\\0&1&1\\1&0&m\end{vmatrix}$$`,
            say: "Bước hai. Vector M một M hai bằng một, không, m. Lập tích hỗn hợp bằng định thức: dòng một là v một bằng một, một, không; dòng hai là v hai bằng không, một, một; dòng ba là M một M hai bằng một, không, m. Hai đường đồng phẳng khi và chỉ khi định thức này bằng không." },
          { html: R`$$=1\cdot(m-0)-1\cdot(0\cdot m-1\cdot1)+0=m+1$$<div class="callout">Khai triển dòng 1: $+\,-\,+$. Số hạng cuối nhân với $0$.</div>`,
            say: "Khai triển theo dòng một. Số hạng thứ nhất: một nhân định thức con một, một, không, m, bằng một nhân m trừ không, bằng m. Số hạng thứ hai: dấu trừ, một nhân định thức con không, một, một, m, bằng không nhân m trừ một nhân một, bằng trừ một, nên số hạng bằng cộng một. Số hạng thứ ba bằng không. Tổng bằng m cộng một." },
          { html: R`<div class="callout"><b>$m=-1$</b>: tích hỗn hợp $=0$ ⇒ đồng phẳng ⇒ <b>cắt nhau</b>. <b>$m\neq-1$</b>: khác $0$ ⇒ <b>chéo nhau</b>.</div><div class="step"><b class="n">3</b><span>Thử $m=-1$: $D_1=(s,s,0)$, $D_2=(1,u,u-1)$ ⇒ $u=1,\ s=1$ ⇒ giao tại $(1,1,0)$.</span></div>`,
            say: "Kết luận: m bằng trừ một thì tích hỗn hợp bằng không, hai đường đồng phẳng, mà chỉ phương không tỉ lệ nên chúng cắt nhau. M khác trừ một thì tích hỗn hợp khác không, hai đường chéo nhau. Thử m bằng trừ một: D một có điểm s, s, không. D hai có điểm một, u, u trừ một. Cho cao độ bằng nhau: u trừ một bằng không, u bằng một. Rồi hoành độ s bằng một. Giao điểm là một, một, không." }
        ]}
      ]},

      /* ================= MINH HỌA 4 ================= */
      { sec: "Minh họa 4 — Thẳng hàng và đồng quy", title: "Điều kiện bằng định thức (≈ 3 phút)", scenes: [
        { title: "Ba điểm thẳng hàng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$A(1,1)$, $B(2,3)$, $C(3,m)$. Tìm $m$ để $A,B,C$ thẳng hàng, bằng định thức cấp 3.</div>`,
            say: "Minh họa thứ tư, điều kiện bằng định thức. Phần đầu: ba điểm thẳng hàng. Em hãy dừng video và thử làm theo cách này trước. Ba điểm A một, một; B hai, ba; C ba, m. Lập định thức cấp ba với ba dòng là x, y, một của mỗi điểm, rồi khai triển theo dòng một. Hãy thử xem m bằng bao nhiêu.", wait: 60 },
          { html: R`$$\Delta=\begin{vmatrix}1&1&1\\2&3&1\\3&m&1\end{vmatrix}$$<div class="callout">Mỗi dòng $=(x,\ y,\ 1)$ của một điểm.</div>`,
            say: "Lập định thức. Dòng một là A: một, một, một. Dòng hai là B: hai, ba, một. Dòng ba là C: ba, m, một. Cột cuối luôn là một. Định thức này bằng không khi và chỉ khi ba điểm thẳng hàng, vì khi đó hai vector A B và A C cùng phương." },
          { html: R`$$\Delta=1\begin{vmatrix}3&1\\m&1\end{vmatrix}-1\begin{vmatrix}2&1\\3&1\end{vmatrix}+1\begin{vmatrix}2&3\\3&m\end{vmatrix}$$`,
            say: "Khai triển theo dòng một, dấu cộng, trừ, cộng, các phần tử đều bằng một. Định thức con thứ nhất: bỏ cột một, còn ba, một, m, một. Định thức con thứ hai: bỏ cột hai, còn hai, một, ba, một. Định thức con thứ ba: bỏ cột ba, còn hai, ba, ba, m." },
          { html: R`<div class="step"><b class="n">1</b><span>$\begin{vmatrix}3&1\\m&1\end{vmatrix}=3-m$; $\ \begin{vmatrix}2&1\\3&1\end{vmatrix}=2-3=-1$; $\ \begin{vmatrix}2&3\\3&m\end{vmatrix}=2m-9$.</span></div>$$\Delta=(3-m)+1+(2m-9)=m-5$$`,
            say: "Tính từng định thức con. Cái thứ nhất: ba nhân một trừ m nhân một, bằng ba trừ m. Cái thứ hai: hai nhân một trừ một nhân ba, bằng trừ một. Cái thứ ba: hai nhân m trừ ba nhân ba, bằng hai m trừ chín. Ghép lại: ba trừ m, trừ trừ một tức cộng một, cộng hai m trừ chín. Gom lại bằng m trừ năm." },
          { html: R`<div class="callout">$\Delta=0\iff m=5$. Kiểm bằng hệ số góc: $AB$ có hệ số góc $\dfrac{3-1}{2-1}=2$; $C(3,5)$: $\dfrac{5-1}{3-1}=2$ ✔</div>`,
            say: "Ba điểm thẳng hàng khi m bằng năm. Thử lại bằng hệ số góc: đường A B có hệ số góc ba trừ một chia hai trừ một, bằng hai. Từ A đến C với m bằng năm, hệ số góc là năm trừ một chia ba trừ một, bằng hai. Hai hệ số góc bằng nhau, đúng là thẳng hàng." }
        ]},
        { title: "Ba đường thẳng đồng quy", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$d_1:\ x+y-3=0$, $d_2:\ 2x-y=0$, $d_3:\ x+3y-m=0$. Tìm $m$ để ba đường đồng quy.</div>`,
            say: "Phần hai: ba đường thẳng đồng quy. Em hãy dừng video và thử làm theo cách này trước. Đường d một: x cộng y trừ ba bằng không. Đường d hai: hai x trừ y bằng không. Đường d ba: x cộng ba y trừ m bằng không. Tìm m để ba đường đồng quy, bằng định thức các hệ số. Chọn dòng nào để khai triển cho nhanh?", wait: 60 },
          { html: R`$$\Delta=\begin{vmatrix}1&1&-3\\2&-1&0\\1&3&-m\end{vmatrix}$$<div class="callout">Mỗi dòng $=(a,\ b,\ c)$ của một đường. Dòng 2 có số $0$ ⇒ khai triển dòng 2.</div>`,
            say: "Lập định thức. Dòng một: một, một, trừ ba. Dòng hai: hai, trừ một, không. Dòng ba: một, ba, trừ m. Dòng hai có một số không, nên ta khai triển theo dòng hai. Dấu bàn cờ dòng hai là trừ, cộng, trừ." },
          { html: R`$$\Delta=-2\begin{vmatrix}1&-3\\3&-m\end{vmatrix}-1\begin{vmatrix}1&-3\\1&-m\end{vmatrix}$$`,
            say: "Số hạng thứ nhất: dấu trừ, phần tử hai, nhân định thức con bỏ dòng hai cột một, gồm một, trừ ba, ba, trừ m. Số hạng thứ hai: dấu cộng, phần tử trừ một, nhân định thức con bỏ dòng hai cột hai, gồm một, trừ ba, một, trừ m. Số hạng thứ ba nhân với không nên bỏ." },
          { html: R`<div class="step"><b class="n">1</b><span>$\begin{vmatrix}1&-3\\3&-m\end{vmatrix}=-m+9$; $\ \begin{vmatrix}1&-3\\1&-m\end{vmatrix}=-m+3$.</span></div>$$\Delta=-2(9-m)-(3-m)=3m-21$$`,
            say: "Định thức con thứ nhất: một nhân trừ m trừ trừ ba nhân ba, bằng trừ m cộng chín. Định thức con thứ hai: một nhân trừ m trừ trừ ba nhân một, bằng trừ m cộng ba. Thế vào: trừ hai nhân chín trừ m, trừ ba trừ m. Mở ngoặc: trừ mười tám cộng hai m, trừ ba cộng m. Gom lại bằng ba m trừ hai mươi mốt." },
          { html: R`<div class="callout">$\Delta=0\iff m=7$. Giao của $d_1,d_2$: $(1,2)$; $d_3$: $1+3\cdot2-7=0$ ✔. Hai đường đầu <b>không song song</b> nên đồng quy thật.</div>`,
            say: "Ba đường đồng quy khi ba m trừ hai mươi mốt bằng không, tức m bằng bảy. Thử lại: giao của d một và d hai là điểm một, hai, vì một cộng hai bằng ba và hai nhân một trừ hai bằng không. Thế vào d ba: một cộng ba nhân hai trừ bảy bằng không, đúng. Chú ý: định thức bằng không còn xảy ra khi có hai đường song song, nên phải kiểm hai đường đầu không song song, như ở đây." }
        ]}
      ]},

      /* ================= VÍ DỤ MẪU - CÁCH 1 ================= */
      { sec: "Cách 1 — Ví dụ mẫu: tích vô hướng bằng 0 và thử điểm", title: "Bám Bài toán 2 (≈ 2 phút)", scenes: [
        { title: "Giải ví dụ mẫu bằng Cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ví dụ mẫu: đọc $M_0,\vec v$ của $D$, $\vec n$ của $P$. Giải $\langle\vec v,\vec n\rangle=0$ rồi thử $M_0$ vào $P$.</div>`,
            say: "Bây giờ ta giải ví dụ mẫu, với ba cách. Cách một. Em hãy dừng video và thử làm theo cách này trước. Đọc điểm M không và chỉ phương v của D, pháp tuyến n của P. Giải tích vô hướng của v và n bằng không, rồi thử điểm M không vào phương trình mặt phẳng.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$M_0(-3,1,0)$, $\vec v=(2,a,1)$; $\ \vec n=(1,2,-4)$.</span></div><div class="step"><b class="n">2</b><span>$\langle\vec v,\vec n\rangle=2+2a-4=2a-2=0\iff a=1$.</span></div>`,
            say: "Đặt z bằng t: điểm M không là trừ ba, một, không, chỉ phương v là hai, a, một. Pháp tuyến n của P là một, hai, trừ bốn. Tích vô hướng: hai nhân một cộng a nhân hai cộng một nhân trừ bốn, bằng hai a trừ hai. Cho bằng không, được a bằng một." },
          { html: R`<div class="step"><b class="n">3</b><span>$M_0\in P$? $-3+2+0+5=4\neq0$ ⇒ $M_0\notin P$ ⇒ $D\not\subset P$.</span></div><div class="box sum"><span class="lbl">Cách 1</span>$D\parallel P\iff a=1$. ≈ 2 phút.</div>`,
            say: "Thử điểm M không vào P: trừ ba cộng hai nhân một, cộng trừ bốn nhân không, cộng năm, bằng bốn, khác không. Vậy M không không thuộc P, đường D không nằm trong P. Kết luận: D song song P khi và chỉ khi a bằng một. Cách một mất khoảng hai phút, và nó dùng đúng bài toán hai của giáo trình." }
        ]}
      ]},

      /* ================= VÍ DỤ MẪU - CÁCH 2 ================= */
      { sec: "Cách 2 — Ví dụ mẫu: thế tham số vào P", title: "Một phương trình ẩn t (≈ 1 phút)", scenes: [
        { title: "Giải ví dụ mẫu bằng Cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Thế $x=2t-3$, $y=at+1$, $z=t$ vào $P$, rút gọn về $(\dots)t+\dots=0$ và xét hệ số $t$, hằng số.</div>`,
            say: "Cách hai, cách nhanh nhất. Em hãy dừng video và thử làm theo cách này trước. Thế x bằng hai t trừ ba, y bằng a t cộng một, z bằng t vào mặt phẳng P. Rút gọn về dạng biểu thức nhân t cộng hằng số bằng không. Rồi xét hệ số của t và hằng số, theo ba trường hợp đã học.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$(2t-3)+2(at+1)-4t+5=0$</span></div><div class="step"><b class="n">2</b><span>$(2+2a-4)t+(-3+2+5)=0\iff(2a-2)t+4=0$</span></div>`,
            say: "Thế vào: hai t trừ ba, cộng hai nhân a t cộng một, trừ bốn t, cộng năm, bằng không. Mở ngoặc và gom. Hệ số của t: hai cộng hai a trừ bốn, bằng hai a trừ hai. Hằng số: trừ ba cộng hai cộng năm, bằng bốn. Vậy hai a trừ hai nhân t cộng bốn bằng không." },
          { html: R`<div class="callout">Hằng số $4\neq0$ ⇒ <b>không bao giờ nằm trong</b> $P$. $2a-2=0$ ⇒ vô nghiệm ⇒ <b>song song</b>.</div><div class="box sum"><span class="lbl">Cách 2</span>$a=1$. ≈ 1 phút. Với $a\neq1$: cắt.</div>`,
            say: "Hằng số bốn khác không, nên đường không bao giờ nằm trong mặt. Khi hai a trừ hai bằng không, tức a bằng một, phương trình thành bốn bằng không, vô nghiệm, đường song song. Khi a khác một, có đúng một giá trị t, đường cắt mặt. Kết luận: a bằng một. Cách hai chỉ mất một phút, và gói cả điều kiện vuông góc lẫn điều kiện không nằm trong." }
        ]}
      ]},

      /* ================= VÍ DỤ MẪU - CÁCH 3 ================= */
      { sec: "Cách 3 — Ví dụ mẫu: hệ 3 phương trình, định thức, Kronecker–Capelli", title: "Giao của đường D và mặt P là nghiệm của một hệ (≈ 4 phút)", scenes: [
        { title: "Giải ví dụ mẫu bằng Cách 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập hệ 3 phương trình 3 ẩn, tính $\det$ hệ số theo $a$. Khi $\det=0$, thay $a$ và xét hệ có nghiệm không.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Lập hệ ba phương trình ba ẩn gồm hai phương trình của D và phương trình của P. Tính định thức hệ số theo a. Khi định thức bằng không, thay a vào và xét xem hệ còn nghiệm hay vô nghiệm.", wait: 60 },
          { html: R`$$\begin{vmatrix}1&0&-2\\0&1&-a\\1&2&-4\end{vmatrix}=2a-2$$<div class="callout">Hệ: $x-2z=-3$, $y-az=1$, $x+2y-4z=-5$.</div>`,
            say: "Hệ gồm x trừ hai z bằng trừ ba, y trừ a z bằng một, và x cộng hai y trừ bốn z bằng trừ năm. Định thức hệ số khai triển theo cột một bằng một nhân trừ bốn cộng hai a, cộng một nhân hai. Tức là trừ bốn cộng hai a cộng hai, bằng hai a trừ hai. Định thức khác không, tức a khác một, thì hệ có nghiệm duy nhất, đường cắt mặt." },
          { html: R`<div class="step"><b class="n">1</b><span>$a=1$: $x=2z-3$, $y=z+1$. Thế vào pt 3: $(2z-3)+2(z+1)-4z=-1$.</span></div><div class="box sum"><span class="lbl">Cách 3</span>$-1=-5$ vô lý ⇒ vô nghiệm ⇒ song song. $a=1$. ≈ 4 phút.</div>`,
            say: "Với a bằng một, rút x bằng hai z trừ ba, y bằng z cộng một, thế vào phương trình thứ ba. Vế trái bằng hai z trừ ba cộng hai z cộng hai trừ bốn z, bằng trừ một, mà vế phải là trừ năm. Trừ một bằng trừ năm vô lý, hệ vô nghiệm, theo Kronecker Capelli. Đường và mặt không có điểm chung, song song. Cách ba mất khoảng bốn phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Tình huống</b></td><td><b>Công cụ nhanh nhất</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>Hai mặt</td><td>Tỉ lệ $A:B:C:D$</td><td>Ch. I §4.3</td><td>≈ 0,5 phút</td></tr><tr><td>Đường–mặt</td><td>Thế tham số</td><td>Ch. I §4.3</td><td>≈ 1 phút</td></tr><tr><td>Hai đường</td><td>$\vec v_1\times\vec v_2$, rồi tích hỗn hợp</td><td>Ch. I §3.6–3.7</td><td>≈ 2–4 phút</td></tr><tr><td>Thẳng hàng, đồng quy</td><td>Định thức $=0$</td><td>Ch. V</td><td>≈ 2 phút</td></tr></table>`,
            say: "Bảng so sánh cả dạng. Hai mặt phẳng: so tỉ lệ A, B, C, D, khoảng nửa phút. Đường và mặt: thế tham số, khoảng một phút. Hai đường: tích hữu hướng rồi tích hỗn hợp, hai đến bốn phút; nếu hai đường cùng tham số theo một biến thì chỉ một phút. Thẳng hàng hoặc đồng quy: một định thức bằng không, khoảng hai phút." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ mẫu</span><b>Cách 2</b> (thế tham số, 1 phút): $(2a-2)t+4=0$. Cách 1 (≈ 2 phút) bám giáo trình; Cách 3 (≈ 4 phút) cho cả 3 trường hợp.</div>`,
            say: "Cho ví dụ mẫu, cách nên chọn là cách hai: một phương trình hai a trừ hai nhân t cộng bốn bằng không, khoảng một phút. Cách một khoảng hai phút, bám sát giáo trình, dễ trình bày. Cách ba khoảng bốn phút, dài nhất, nhưng cho em cả ba trường hợp cắt, song song, nằm trong cùng lúc." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung của dạng 8</span><b>Hai mặt</b> ⇒ so tỉ lệ. <b>Đường–mặt</b> ⇒ thế tham số vào mặt. <b>Hai đường</b> ⇒ $\vec v_1\times\vec v_2$ (song song/trùng?) rồi $(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})$ (đồng phẳng?). <b>Thẳng hàng, đồng quy</b> ⇒ định thức.</div>`,
            say: "Quy tắc chung của cả dạng. Hai mặt phẳng: so tỉ lệ hệ số. Đường và mặt: thế tham số của đường vào phương trình mặt. Hai đường: tích hữu hướng hai chỉ phương để biết có song song không, rồi tích hỗn hợp để biết có đồng phẳng không. Thẳng hàng hay đồng quy: định thức bằng không. Học thuộc bốn dòng này là em xử lý được hầu hết bài dạng tám." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: đường viết theo $z$</span>$\vec v=(\text{hệ số }z\text{ của }x,\ \text{hệ số }z\text{ của }y,\ 1)$; điểm $=(\text{hằng số},\ \text{hằng số},\ 0)$. Đọc thẳng từ đề.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Đường viết dạng x bằng một số nhân z cộng một số, y bằng một số nhân z cộng một số, thì chỉ phương là hai hệ số của z và một. Điểm là hai hằng số và không. Em đọc thẳng từ đề, không viết lại tham số, tiết kiệm được nửa phút mỗi bài." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Tóm tắt $(\dots)t+\dots=0$</span>Hệ số $t\neq0$: <b>cắt</b>. Hệ số $=0$, hằng $\neq0$: <b>song song</b>. Cả hai $=0$: <b>nằm trong</b>.</div>`,
            say: "Mẹo thứ hai, bảng ba trường hợp. Sau khi thế tham số vào mặt, em chỉ nhìn hai số: hệ số của t và hằng số. Hệ số t khác không thì cắt. Hệ số t bằng không, hằng số khác không thì song song. Cả hai bằng không thì nằm trong. Thuộc ba dòng này, em không cần học riêng ba công thức." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Ví dụ mẫu, $a=1$: $D=(2z-3,\ z+1,\ z)$. Thế vào $P$: $(2z-3)+2(z+1)-4z+5=4\neq0$ với mọi $z$ ✔</div>`,
            say: "Mẹo thứ ba, thử lại hai mươi giây. Thay giá trị tìm được vào lại đề. Với a bằng một, đường D có x bằng hai z trừ ba, y bằng z cộng một. Thế vào vế trái của P, các z triệt tiêu, còn lại hằng số bốn. Bốn khác không với mọi z, nên không điểm nào của D thuộc P. Đúng là song song, không cắt, không nằm trong." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Giải điều kiện xong <b>không kiểm “trùng / nằm trong”</b>.<br>• Hai mặt: chỉ so $A:B:C$, quên so $D$.<br>• Hai đường: song song nhưng không thử điểm ⇒ có thể là <b>trùng</b>.<br>• Đồng quy: $\det=0$ nhưng hai đường song song.</div>`,
            say: "Các bẫy hay gặp trong dạng tám. Một: giải điều kiện xong mà không kiểm trường hợp trùng hay nằm trong. Hai: với hai mặt phẳng, chỉ so ba tỉ lệ A, B, C mà quên so tỉ lệ của D, nên nhầm song song với trùng. Ba: với hai đường, chỉ phương cùng phương mà không thử điểm thì có thể là trùng. Bốn: ba đường đồng quy thì định thức bằng không, nhưng chiều ngược lại cần thêm điều kiện không có hai đường song song." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ví dụ mẫu</span>$D\parallel P\iff a=1$ (và $D\not\subset P$ vì hằng số $4\neq0$).</div><div class="chips"><span class="chip c1">Hai mặt: tỉ lệ</span><span class="chip c2">Đường–mặt: thế $t$</span><span class="chip c3">Hai đường: $\times$, $(\cdot,\cdot,\cdot)$</span><span class="chip c4">Định thức $=0$</span></div>`,
            say: "Tóm tắt dạng tám. Ví dụ mẫu: đường D song song với mặt P khi và chỉ khi a bằng một, và đường không nằm trong mặt vì hằng số bốn khác không. Bốn công cụ: hai mặt thì so tỉ lệ, đường và mặt thì thế tham số, hai đường thì tích hữu hướng rồi tích hỗn hợp, thẳng hàng hay đồng quy thì định thức bằng không." },
          { html: R`<div class="callout">🎯 Đề thi: nhận tình huống ⇒ chọn công cụ ⇒ lập điều kiện ⇒ <b>kiểm trùng / nằm trong</b> ⇒ thử lại bằng cách thay giá trị tìm được. Xem thêm các video Bài 4, 5, 6 để luyện từng tình huống.</div>`,
            say: "Chiến lược thi cho cả dạng. Nhận ra tình huống, chọn công cụ tương ứng, lập điều kiện, giải, rồi luôn kiểm trường hợp trùng hay nằm trong, và thử lại bằng cách thay giá trị tìm được. Em nên xem tiếp các video bài bốn, bài năm, bài sáu để luyện từng tình huống kỹ hơn. Hãy tự làm lại các ví dụ nhỏ trong video này, không nhìn đáp số." }
        ]}
      ]}
    ]
  };
})();
