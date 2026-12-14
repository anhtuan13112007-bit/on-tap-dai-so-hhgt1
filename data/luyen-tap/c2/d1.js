/* Video giải bài — Chương 2, d1: Dạng 1 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d1"] = {
    id: "g-d1", title: "Dạng 1 — cộng, nhân số, đẳng thức ma trận: so sánh từng vị trí và giải hệ nhỏ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của Dạng 1", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 1 — Đẳng thức ma trận</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Tìm $x,y$ để $\begin{pmatrix}x+y&1\\2&x-y\end{pmatrix}=\begin{pmatrix}5&1\\2&1\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là video về dạng một của chương hai: cộng, nhân một số với ma trận và đẳng thức ma trận, tức là tìm ẩn. Ví dụ mẫu: tìm x và y để ma trận hai hàng hai cột, với x cộng y, một, hai, x trừ y, bằng ma trận năm, một, hai, một. Video này dạy cả dạng bài, ma trận cụ thể chỉ để minh họa." },
          { html: R`<div class="chips"><span class="chip c1">Hai ma trận cùng cấp $2\times2$</span><span class="chip c2">Có 4 vị trí</span><span class="chip c3">2 ẩn $x,y$</span></div><div class="callout">Video trả lời 3 câu hỏi:<br>① Khi nào nhận ra dạng này?<br>② Có mấy cách, cách nào <b>nhanh nhất</b>?<br>③ Mẹo và bẫy khi thi.</div>`,
            say: "Thầy gạch chân ba điều. Hai ma trận đều cấp hai nhân hai. Mỗi ma trận có bốn vị trí. Và đề có hai ẩn, x và y. Video trả lời ba câu hỏi: khi nào nhận ra dạng này, có mấy cách và cách nào nhanh nhất, rồi mẹo và bẫy khi đi thi. Bài tập cùng dạng, bài x bảy, có video riêng nên ở đây thầy tập trung vào cách nghĩ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 1: nhìn đề đoán cách", scenes: [
        { title: "Dấu hiệu trong đề và hai cách", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Dấu hiệu trong đề</b></td><td><b>Việc đầu tiên</b></td></tr><tr><td>“Tìm $x,y,\dots$ để hai ma trận bằng nhau”</td><td>So sánh từng vị trí</td></tr><tr><td>Vế trái có $\alpha A+\beta B$</td><td>Tính vế trái trước</td></tr><tr><td>Ẩn nằm trong ma trận ở cả hai vế</td><td>Chuyển vế rồi so sánh</td></tr></table>`,
            say: "Bảng nhận diện. Nếu đề bảo tìm x, y, và cho hai ma trận bằng nhau, việc đầu tiên là so sánh từng vị trí. Nếu vế trái có dạng anpha A cộng beta B, em tính vế trái thành một ma trận duy nhất trước. Nếu ẩn nằm trong ma trận ở cả hai vế, em chuyển vế để dồn về một phía, rồi mới so sánh. Cả ba trường hợp đều quy về cùng một ý." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: so sánh từng vị trí, giải hệ nhỏ 🏆 — Ch. II §1.1, §2.1</span></div><div class="chips"><span class="chip c2">Cách 2: viết thành hệ $2\times2$, giải Cramer — Ch. II §3 · Ch. V</span></div>`,
            say: "Dạng này có hai cách. Cách một: so sánh từng vị trí rồi giải hệ phương trình nhỏ, kiến thức chương hai mục một chấm một và hai chấm một. Cách hai: viết hai phương trình thành hệ hai nhân hai rồi giải bằng quy tắc Cramer, dùng định thức của chương năm. Thầy sẽ giải trọn cả hai để em thấy cách nào nhanh hơn." },
          { html: R`<div class="box def"><span class="lbl">Các bước chung của dạng</span><div class="step"><b class="n">1</b><span>Kiểm tra <b>cùng cấp</b> (mục 2.1).</span></div><div class="step"><b class="n">2</b><span>Tính từng phần tử: $(\alpha A+\beta B)_{ij}=\alpha a_{ij}+\beta b_{ij}$.</span></div><div class="step"><b class="n">3</b><span>Bằng nhau <b>từng vị trí</b> (mục 1.1) ⇒ giải hệ.</span></div></div>`,
            say: "Ba bước chung của dạng này, em chép lại. Một: kiểm tra hai ma trận cùng cấp, vì khác cấp thì không cộng được và cũng không thể bằng nhau. Hai: tính từng phần tử, phần tử dòng i cột j của anpha A cộng beta B bằng anpha nhân a i j cộng beta nhân b i j. Ba: hai ma trận bằng nhau khi mọi vị trí bằng nhau, từ đó ta được hệ phương trình để giải ẩn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho hai cách", scenes: [
        { title: "Ma trận bằng nhau (Ch. II §1.1)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §1.1 — hai ma trận bằng nhau</span>$A=B$ ⇔ <b>cùng cấp</b> và $a_{ij}=b_{ij}$ với <b>mọi</b> vị trí $(i,j)$.</div><div class="callout">Ví dụ: $\begin{pmatrix}1&2\\3&4\end{pmatrix}\neq\begin{pmatrix}1&2\\3&5\end{pmatrix}$ vì khác ở vị trí $(2,2)$: $4\neq5$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục một chấm một. Hai ma trận bằng nhau khi và chỉ khi chúng cùng cấp, và các phần tử ở cùng vị trí bằng nhau, với mọi dòng i và cột j. Chỉ cần sai một vị trí là hai ma trận khác nhau. Ví dụ: hai ma trận một, hai, ba, bốn và một, hai, ba, năm khác nhau, vì ở dòng hai cột hai, bốn khác năm." },
          { html: R`<div class="callout">$\begin{pmatrix}1&2\end{pmatrix}$ (cấp $1\times2$) $\neq\begin{pmatrix}1\\2\end{pmatrix}$ (cấp $2\times1$) dù cùng số $1,2$.</div><div class="box warn"><span class="lbl">Nhớ</span>Một đẳng thức ma trận cấp $m\times n$ = <b>$mn$ đẳng thức số</b>. Cấp $2\times2$ ⇒ 4 phương trình.</div>`,
            say: "Hai ma trận khác cấp thì không bao giờ bằng nhau, dù chứa cùng các con số. Ma trận một nhân hai, gồm số một và số hai nằm ngang, khác ma trận hai nhân một, gồm số một và số hai nằm dọc. Điều em cần nhớ: một đẳng thức ma trận cấp m nhân n chính là m nhân n đẳng thức số. Với cấp hai nhân hai, ta có bốn phương trình." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ minh họa</span>Tìm $a,b$: $\begin{pmatrix}a+1&2\\3&b-2\end{pmatrix}=\begin{pmatrix}4&2\\3&5\end{pmatrix}$.<br>Vị trí $(1,1)$: $a+1=4$ ⇒ $a=3$.<br>Vị trí $(2,2)$: $b-2=5$ ⇒ $b=7$.<br>Hai vị trí còn lại: $2=2$, $3=3$ ✔.</div>`,
            say: "Một ví dụ nhỏ. Tìm a và b để ma trận a cộng một, hai, ba, b trừ hai bằng ma trận bốn, hai, ba, năm. Vị trí một một: a cộng một bằng bốn, nên a bằng ba. Vị trí hai hai: b trừ hai bằng năm, nên b bằng bảy. Hai vị trí còn lại không chứa ẩn: hai bằng hai, ba bằng ba, đều đúng. Vậy a bằng ba, b bằng bảy." },
          { html: R`<div class="box warn"><span class="lbl">Khi nào vô nghiệm?</span>$\begin{pmatrix}x&1\\2&y\end{pmatrix}=\begin{pmatrix}3&0\\2&1\end{pmatrix}$<br>Vị trí $(1,2)$: $1=0$ — <b>vô lý</b> ⇒ không có $x,y$ nào thỏa.</div>`,
            say: "Một điều quan trọng: có khi đề vô nghiệm. Xét ma trận x, một, hai, y bằng ma trận ba, không, hai, một. Vị trí dòng một cột hai không chứa ẩn mà lại là một bằng không, điều này vô lý, nên dù chọn x, y thế nào cũng không thể bằng nhau. Vì vậy, em nhớ luôn kiểm tra cả những vị trí không chứa ẩn." }
        ]},
        { title: "Cộng ma trận và nhân số (Ch. II §2.1–2.2)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.1 — cộng</span>Hai ma trận <b>cùng cấp</b>: cộng <b>từng vị trí</b>.$$\begin{pmatrix}1&2\\3&4\end{pmatrix}+\begin{pmatrix}0&-1\\5&2\end{pmatrix}=\begin{pmatrix}1&1\\8&6\end{pmatrix}$$</div>`,
            say: "Lý thuyết thứ hai, chương hai mục hai chấm một: cộng ma trận. Hai ma trận phải cùng cấp, rồi ta cộng các phần tử ở cùng vị trí. Ví dụ: một cộng không bằng một, hai cộng trừ một bằng một, ba cộng năm bằng tám, bốn cộng hai bằng sáu. Ta được ma trận một, một, tám, sáu." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.2 — nhân một số</span>$\alpha A$: nhân <b>mọi</b> phần tử của $A$ với $\alpha$.$$3\begin{pmatrix}1&0\\-2&4\end{pmatrix}=\begin{pmatrix}3&0\\-6&12\end{pmatrix}$$</div><div class="callout">Kể cả phần tử $0$ và các hằng số: không bỏ sót ô nào.</div>`,
            say: "Mục hai chấm hai: nhân một số với ma trận. Số anpha nhân vào mọi phần tử của ma trận, không bỏ sót ô nào. Ví dụ: ba nhân ma trận một, không, trừ hai, bốn. Ba nhân một bằng ba, ba nhân không bằng không, ba nhân trừ hai bằng trừ sáu, ba nhân bốn bằng mười hai. Lỗi hay gặp là chỉ nhân vào ô có chữ mà quên các ô chỉ có số." },
          { html: R`<div class="box ex"><span class="lbl">Kết hợp $\alpha A+\beta B$</span>$2\begin{pmatrix}1&3\\0&-1\end{pmatrix}-\begin{pmatrix}4&1\\2&5\end{pmatrix}$<br>Vị trí $(1,1)$: $2\cdot1-4=-2$; $(1,2)$: $2\cdot3-1=5$.<br>Vị trí $(2,1)$: $2\cdot0-2=-2$; $(2,2)$: $2\cdot(-1)-5=-7$.</div>`,
            say: "Kết hợp hai phép. Tính hai nhân ma trận một, ba, không, trừ một, trừ ma trận bốn, một, hai, năm. Vị trí một một: hai nhân một trừ bốn, bằng trừ hai. Vị trí một hai: hai nhân ba trừ một, bằng năm. Vị trí hai một: hai nhân không trừ hai, bằng trừ hai. Vị trí hai hai: hai nhân trừ một trừ năm, bằng trừ bảy. Kết quả là ma trận trừ hai, năm, trừ hai, trừ bảy." }
        ]},
        { title: "Quy tắc Cramer cho hệ 2×2 (Ch. V)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V — Cramer, hệ $2\times2$</span>$\begin{cases}ax+by=p\\cx+dy=q\end{cases}$, $D=ad-bc\neq0$:$$x=\frac1D\begin{vmatrix}p&b\\q&d\end{vmatrix}$$$$y=\frac1D\begin{vmatrix}a&p\\c&q\end{vmatrix}$$</div>`,
            say: "Lý thuyết thứ ba, chỉ dành cho Cách hai, kiến thức chương năm: quy tắc Cramer. Hệ a x cộng b y bằng p, c x cộng d y bằng q, với định thức D bằng a d trừ b c khác không. Khi đó x bằng một chia D nhân định thức p, b, q, d. Còn y bằng một chia D nhân định thức a, p, c, q. Nghĩa là thay cột của ẩn đang tìm bằng cột vế phải." },
          { html: R`<div class="callout">Định thức cấp 2: $\begin{vmatrix}u&v\\s&t\end{vmatrix}=ut-vs$ — nhân chéo chính trừ nhân chéo phụ.</div><div class="callout">Nhớ: với $x$ thay <b>cột 1</b> bằng $(p,q)$; với $y$ thay <b>cột 2</b>.</div>`,
            say: "Nhắc lại định thức cấp hai: nhân hai phần tử đường chéo chính rồi trừ tích hai phần tử đường chéo phụ, u nhân t trừ v nhân s. Còn cách nhớ Cramer rất đơn giản: tìm x thì thay cột một bằng cột vế phải, tìm y thì thay cột hai bằng cột vế phải. Cách này chỉ đáng dùng khi hệ có hệ số khó nhìn, ta sẽ thấy nó dài hơn cách một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — So sánh từng vị trí (≈ 1 phút)", title: "Bốn vị trí, bốn phương trình, giải hệ nhỏ", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Liệt kê 4 vị trí của hai ma trận, viết 4 phương trình, rồi giải $x,y$.</div>`,
            say: "Cách một, so sánh từng vị trí. Em hãy dừng video và thử làm theo cách này trước. Liệt kê bốn vị trí của hai ma trận, viết bốn phương trình tương ứng, nhận ra phương trình nào đúng sẵn, rồi giải ra x và y. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Kiểm tra cấp (mục 1.1)</span></div>Vế trái $2\times2$, vế phải $2\times2$ ⇒ <b>cùng cấp</b>, được phép so sánh.`,
            say: "Bước một, kiểm tra cấp. Vế trái có hai dòng hai cột, vế phải cũng có hai dòng hai cột. Hai ma trận cùng cấp, nên được phép nói chúng bằng nhau. Theo mục một chấm một, từ đây đẳng thức ma trận biến thành bốn đẳng thức số, mỗi vị trí một đẳng thức." },
          { html: R`<div class="step"><b class="n">2</b><span>Lập bảng 4 vị trí</span></div><table class="mini"><tr><td><b>Vị trí</b></td><td><b>Vế trái</b></td><td><b>Vế phải</b></td></tr><tr><td>$(1,1)$</td><td>$x+y$</td><td>$5$</td></tr><tr><td>$(1,2)$</td><td>$1$</td><td>$1$</td></tr><tr><td>$(2,1)$</td><td>$2$</td><td>$2$</td></tr><tr><td>$(2,2)$</td><td>$x-y$</td><td>$1$</td></tr></table>`,
            say: "Bước hai, lập bảng bốn vị trí. Dòng một cột một: vế trái là x cộng y, vế phải là năm. Dòng một cột hai: vế trái là một, vế phải là một. Dòng hai cột một: vế trái là hai, vế phải là hai. Dòng hai cột hai: vế trái là x trừ y, vế phải là một. Lập bảng giúp em không bao giờ so sánh nhầm vị trí." },
          { html: R`<div class="step"><b class="n">3</b><span>Hai vị trí không chứa ẩn</span></div>$$(1,2):\ 1=1\ \checkmark$$$$(2,1):\ 2=2\ \checkmark$$<div class="callout">Đúng sẵn ⇒ <b>không</b> sinh thêm điều kiện. Nếu sai ⇒ vô nghiệm ngay.</div>`,
            say: "Bước ba, xét hai vị trí không chứa ẩn. Vị trí một hai: một bằng một, đúng. Vị trí hai một: hai bằng hai, đúng. Hai vị trí này đúng sẵn nên không cho thêm điều kiện gì. Em nhớ: nếu một trong hai vị trí này sai, ví dụ một bằng không, thì đề vô nghiệm và ta dừng ngay, khỏi giải gì nữa." },
          { html: R`<div class="step"><b class="n">4</b><span>Hệ từ hai vị trí còn lại</span></div>$$\begin{cases}x+y=5&(1)\\x-y=1&(2)\end{cases}$$`,
            say: "Bước bốn, viết hệ từ hai vị trí còn lại. Phương trình một: x cộng y bằng năm. Phương trình hai: x trừ y bằng một. Đây là hệ hai phương trình hai ẩn rất nhỏ, hệ số chỉ là một và trừ một, nên cộng hoặc trừ hai phương trình là xong, không cần thế." },
          { html: R`<div class="step"><b class="n">5</b><span>Cộng (1) và (2)</span></div>$$(x+y)+(x-y)=5+1\ \Rightarrow\ 2x=6\ \Rightarrow\ x=3$$`,
            say: "Bước năm, cộng vế theo vế hai phương trình. Vế trái: x cộng y cộng x trừ y, y và trừ y triệt tiêu, còn hai x. Vế phải: năm cộng một bằng sáu. Vậy hai x bằng sáu, suy ra x bằng ba. Cộng được vì hệ số của y là một và trừ một, đối nhau." },
          { html: R`<div class="step"><b class="n">6</b><span>Tìm $y$</span></div>Thế $x=3$ vào (1): $3+y=5$ ⇒ $y=2$.<div class="callout">Cách khác: (1) trừ (2): $2y=4$ ⇒ $y=2$.</div>`,
            say: "Bước sáu, tìm y. Thế x bằng ba vào phương trình một: ba cộng y bằng năm, nên y bằng năm trừ ba, bằng hai. Em cũng có thể lấy phương trình một trừ phương trình hai: x cộng y trừ x cộng y bằng hai y, vế phải năm trừ một bằng bốn, nên y bằng hai. Hai cách cho cùng kết quả." },
          { html: R`<div class="step"><b class="n">7</b><span>Thử lại bằng cách thay vào ma trận</span></div>$$\begin{pmatrix}3+2&1\\2&3-2\end{pmatrix}=\begin{pmatrix}5&1\\2&1\end{pmatrix}\ \checkmark$$<div class="box sum"><span class="lbl">Kết luận</span>$x=3$, $y=2$.</div>`,
            say: "Bước bảy, thử lại bằng cách thay x bằng ba, y bằng hai vào ma trận bên trái. Ba cộng hai bằng năm. Một giữ nguyên. Hai giữ nguyên. Ba trừ hai bằng một. Ta được năm, một, hai, một, đúng bằng ma trận bên phải. Kết luận: x bằng ba, y bằng hai. Cả bài mất chừng một phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hệ 2×2 và Cramer (≈ 2 phút)", title: "Viết thành hệ ma trận rồi dùng định thức", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết hệ $x+y=5$, $x-y=1$ dưới dạng $\begin{pmatrix}\cdot&\cdot\\\cdot&\cdot\end{pmatrix}\binom xy=\binom51$, tính $D$, rồi dùng Cramer.</div>`,
            say: "Cách hai, dùng Cramer. Em hãy dừng video và thử làm theo cách này. Viết hệ x cộng y bằng năm, x trừ y bằng một dưới dạng ma trận hệ số nhân cột ẩn bằng cột vế phải, tính định thức D, rồi tính x và y theo công thức Cramer. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ dạng ma trận</span></div>$$\begin{pmatrix}1&1\\1&-1\end{pmatrix}\binom xy=\binom51$$$$D=1\cdot(-1)-1\cdot1=-2\neq0$$`,
            say: "Bước một. Hệ số của x và y ở phương trình một là một và một, ở phương trình hai là một và trừ một. Vậy ma trận hệ số là một, một, một, trừ một, nhân cột x, y bằng cột năm, một. Định thức D bằng một nhân trừ một, trừ một nhân một, bằng trừ một trừ một, bằng trừ hai. Khác không, nên quy tắc Cramer dùng được." },
          { html: R`<div class="step"><b class="n">2</b><span>Tính $x$: thay cột 1 bằng $(5,1)$</span></div>$$\begin{vmatrix}5&1\\1&-1\end{vmatrix}=5\cdot(-1)-1\cdot1=-6$$$$x=\frac{-6}{-2}=3$$`,
            say: "Bước hai, tính x. Thay cột một của ma trận hệ số bằng cột vế phải năm, một. Định thức năm, một, một, trừ một bằng năm nhân trừ một, trừ một nhân một, tức là trừ năm trừ một, bằng trừ sáu. Chia cho D bằng trừ hai: trừ sáu chia trừ hai bằng ba. Vậy x bằng ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính $y$: thay cột 2 bằng $(5,1)$</span></div>$$\begin{vmatrix}1&5\\1&1\end{vmatrix}=1\cdot1-5\cdot1=-4$$$$y=\frac{-4}{-2}=2$$`,
            say: "Bước ba, tính y. Thay cột hai bằng cột năm, một. Định thức một, năm, một, một bằng một nhân một trừ năm nhân một, bằng một trừ năm, bằng trừ bốn. Chia cho trừ hai được hai. Vậy y bằng hai. Kết quả trùng Cách một: x bằng ba, y bằng hai." },
          { html: R`<div class="callout">Cách 2 phải qua: lập ma trận hệ số, $D$, hai định thức, hai phép chia — <b>≈ 2 phút</b>, gấp đôi Cách 1.</div><div class="callout">Thử lại: $3+2=5$ ✔, $3-2=1$ ✔.</div>`,
            say: "Nhận xét. Cách hai cũng ra đáp số đúng, nhưng phải lập ma trận hệ số, tính định thức D, tính hai định thức nữa và thực hiện hai phép chia, mất khoảng hai phút, gấp đôi Cách một. Thử lại: ba cộng hai bằng năm, ba trừ hai bằng một, đúng cả hai phương trình. Cramer chỉ đáng dùng khi hệ có hệ số xấu mà em không muốn cộng trừ mò." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1. So sánh vị trí</td><td>Ch. II §1.1, §2.1</td><td>≈ 1 phút</td><td>Hầu hết mọi bài</td></tr><tr><td>2. Cramer</td><td>Ch. II §3 · Ch. V</td><td>≈ 2 phút</td><td>Hệ số xấu</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, so sánh từng vị trí, dùng kiến thức chương hai mục một chấm một và hai chấm một, mất khoảng một phút, dùng cho hầu hết mọi bài. Cách hai, Cramer, cần chương hai mục ba và chương năm, mất khoảng hai phút, chỉ dùng khi hệ phương trình có hệ số xấu mà em muốn một công thức chắc chắn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span><b>Cách 1</b> — cộng hai phương trình là xong ngay: $x+y$ và $x-y$ đối nhau ở $y$. Cramer chỉ đáng dùng khi hệ số xấu.</div>`,
            say: "Cách nhanh nhất cho ví dụ này là Cách một. Hai phương trình x cộng y và x trừ y có hệ số của y đối nhau, cộng lại là mất y ngay. Cramer không sai, nhưng là dùng dao mổ trâu để giết gà. Trong phòng thi em nên chọn cách ít bước nhất, vì mỗi bước thêm là thêm một cơ hội sai." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Đẳng thức ma trận ⇒ <b>luôn</b> so sánh từng vị trí.<br>② Có phép cộng/nhân số ⇒ tính vế trái thành <b>một</b> ma trận trước.<br>③ Hệ thu được thường nhỏ (mỗi ô ≤ 2 ẩn) ⇒ cộng/trừ, thế.<br>④ Luôn kiểm cả các ô <b>không chứa ẩn</b>.</div>`,
            say: "Quy tắc chung thầy dặn em. Một: gặp đẳng thức ma trận thì luôn so sánh từng vị trí. Hai: nếu có phép cộng hay nhân số thì tính vế trái thành một ma trận duy nhất trước. Ba: hệ thu được thường rất nhỏ, mỗi ô chỉ chứa một hoặc hai ẩn, nên cộng trừ hoặc thế là xong. Bốn: luôn kiểm tra cả những ô không chứa ẩn, vì ở đó có thể xuất hiện mâu thuẫn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>Ô chứa ẩn cho phương trình; ô <b>không</b> chứa ẩn chỉ để kiểm tra. Hai ô $x+y$ và $x-y$ ⇒ cộng ra $2x$, trừ ra $2y$.</div>`,
            say: "Mẹo nhìn nhanh. Nhìn vào ma trận, ô nào chứa ẩn thì cho em một phương trình, còn ô không chứa ẩn chỉ để kiểm tra có đúng không. Gặp cặp x cộng y và x trừ y thì em biết ngay: cộng hai phương trình ra hai x, trừ hai phương trình ra hai y. Cặp này xuất hiện rất nhiều trong đề, em nhớ nhé." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Thay đáp số vào ma trận bên trái, <b>tính cả 4 ô</b>, so với ma trận bên phải. Chỉ thay vào một phương trình là chưa đủ.</div>`,
            say: "Mẹo thử lại mười giây. Thay đáp số vào ma trận bên trái, tính cả bốn ô, rồi so với ma trận bên phải. Em đừng chỉ thay vào một phương trình, vì có thể em chỉ thỏa phương trình đó mà sai ở ô khác. Bốn ô đều khớp mới yên tâm nộp bài." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Nhân số $\alpha$ quên các <b>hằng số</b> trong ma trận ($2\cdot1=2$).<br>② So sánh nhầm vị trí (ví dụ $(1,2)$ với $(2,1)$).<br>③ Quên kiểm các ô không chứa ẩn ⇒ bỏ sót trường hợp <b>vô nghiệm</b>.<br>④ Cộng hai ma trận <b>khác cấp</b> — vô nghĩa.</div>`,
            say: "Các bẫy hay gặp. Một: khi nhân một số vào ma trận mà quên nhân vào các ô chỉ có hằng số, ví dụ hai nhân một phải bằng hai. Hai: so sánh nhầm vị trí, ví dụ lấy ô dòng một cột hai so với ô dòng hai cột một. Ba: quên kiểm tra ô không chứa ẩn nên bỏ sót trường hợp vô nghiệm. Bốn: cộng hai ma trận khác cấp, phép toán này không có nghĩa." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 1", scenes: [
        { title: "Tóm tắt dạng bài", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Đề cho</b></td><td><b>Việc làm</b></td></tr><tr><td>$A=B$ có ẩn</td><td>Cùng cấp ⇒ bằng nhau từng vị trí</td></tr><tr><td>$\alpha A+\beta B$</td><td>Tính từng phần tử</td></tr><tr><td>Ẩn cả hai vế</td><td>Chuyển vế trước</td></tr></table><div class="callout">Ví dụ mẫu: $x+y=5$, $x-y=1$ ⇒ $x=3$, $y=2$.</div>`,
            say: "Tóm tắt dạng một. Đề cho hai ma trận bằng nhau có ẩn: kiểm tra cùng cấp rồi cho bằng nhau từng vị trí. Đề cho anpha A cộng beta B: tính từng phần tử. Ẩn nằm ở cả hai vế: chuyển vế trước. Với ví dụ mẫu, hai vị trí chứa ẩn cho x cộng y bằng năm và x trừ y bằng một, suy ra x bằng ba, y bằng hai." },
          { html: R`<div class="callout">🎯 Đề thi: viết ngay <b>bảng vị trí</b>, kiểm ô không chứa ẩn, giải hệ nhỏ, rồi <b>thay lại cả 4 ô</b>. Muốn xem bài cùng dạng giải thật chậm ⇒ video “Bài x7”.</div>`,
            say: "Chiến lược thi cho dạng này. Việc đầu tiên là lập ngay bảng các vị trí. Kiểm tra các ô không chứa ẩn. Giải hệ nhỏ bằng cộng trừ. Cuối cùng thay đáp số vào kiểm tra cả bốn ô. Em muốn luyện bài cùng dạng, có thêm phép nhân số và phép trừ, thì xem video của bài x bảy. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
