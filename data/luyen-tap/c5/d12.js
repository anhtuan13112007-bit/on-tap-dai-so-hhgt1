/* Video giải bài — Chương 5, d12: Dạng 12 — ví dụ mẫu (hệ Cramer, so sánh 5 cách, nội suy đa thức) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d12"] = {
    id: "g-d12", title: "Dạng 12 — giải hệ bằng công thức Cramer và tìm đa thức nội suy: năm cách giải (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 12</h3><div class="box q"><span class="lbl">Đề bài</span>Giải bằng công thức Cramer: $$\begin{cases}2x-y+z=3\\x+y+z=6\\x-y+2z=5\end{cases}$$</div>`,
            say: "Chào em. Đây là video của dạng mười hai: giải hệ bằng công thức Cramer và tìm đa thức nội suy. Ví dụ mẫu là hệ ba phương trình ba ẩn. Phương trình một: hai x trừ y cộng z bằng ba. Phương trình hai: x cộng y cộng z bằng sáu. Phương trình ba: x trừ y cộng hai z bằng năm. Đề yêu cầu dùng công thức Cramer. Video này dạy cả dạng bài, nên thầy sẽ so sánh năm cách giải." },
          { html: R`<div class="chips"><span class="chip c1">3 phương trình, 3 ẩn</span><span class="chip c2">Hệ số nhỏ: $\pm1$, $2$</span><span class="chip c3">Vế phải $(3,6,5)$</span><span class="chip c4">Ghi rõ “công thức Cramer”</span></div><div class="callout">Việc đầu tiên: đếm <b>số phương trình</b> và <b>số ẩn</b>. Bằng nhau mới nghĩ tới Cramer.</div>`,
            say: "Thầy gạch chân bốn điều. Một: ba phương trình, ba ẩn, số phương trình bằng số ẩn. Hai: hệ số rất nhỏ, toàn một, trừ một và hai. Ba: cột vế phải là ba, sáu, năm. Bốn: đề ghi rõ dùng công thức Cramer. Em nhớ thói quen: gặp hệ phương trình, việc đầu tiên là đếm số phương trình và số ẩn. Bằng nhau thì mới nghĩ đến Cramer." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Khi nào là hệ Cramer? Dạng này có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 12 — khi nào dùng</span>Hệ <b>vuông</b>: $n$ phương trình, $n$ ẩn, và $\det A\neq0$ ⇒ nghiệm duy nhất. Hoặc: tìm đa thức qua $n+1$ điểm cho trước.</div>`,
            say: "Nhận diện dạng mười hai. Dạng này xuất hiện trong hai tình huống. Tình huống một: hệ vuông, tức n phương trình n ẩn, và định thức của ma trận hệ số khác không. Khi đó hệ có nghiệm duy nhất, ta gọi là hệ Cramer. Tình huống hai: tìm đa thức đi qua n cộng một điểm cho trước, ví dụ parabol đi qua ba điểm. Hai tình huống này thật ra cùng một công cụ." },
          { html: R`<div class="box thm"><span class="lbl">Các bước chung của dạng</span><div class="step"><b class="n">1</b><span>Tính $\det A$; nếu $\neq0$ là hệ Cramer.</span></div><div class="step"><b class="n">2</b><span>$A_i$ = $A$ thay <b>cột $i$</b> bởi cột $b$; tính $\det A_i$.</span></div><div class="step"><b class="n">3</b><span>$x_i=\dfrac{\det A_i}{\det A}$; thử lại vào hệ.</span></div></div>`,
            say: "Các bước chung của dạng. Bước một: tính định thức của ma trận hệ số A. Nếu khác không thì đây là hệ Cramer. Bước hai: với mỗi ẩn, lập ma trận A i bằng cách thay cột thứ i của A bởi cột vế phải b, rồi tính định thức. Bước ba: ẩn x i bằng định thức A i chia cho định thức A. Cuối cùng luôn thử lại nghiệm vào hệ." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Cramer — Ch. V §4.2</span><span class="chip c2">Cách 2: khử Gauss $(A\mid b)$ — Ch. II</span><span class="chip c3">Cách 3: cộng trừ — THPT</span><span class="chip c4">Cách 4: $x=A^{-1}b$ — Ch. V §4.1</span><span class="chip c5">Cách 5: nội suy đa thức — §4.2</span></div>`,
            say: "Dạng này có năm cách. Cách một: công thức Cramer, mục bốn chấm hai chương năm. Cách hai: khử Gauss trên ma trận mở rộng A gạch b, kiến thức chương hai. Cách ba: cộng trừ phương trình như hồi lớp mười. Cách bốn: nghiệm bằng ma trận nghịch đảo A mũ trừ một nhân b, mục bốn chấm một. Cách năm là phần thứ hai của dạng: tìm đa thức nội suy. Ta sẽ làm lần lượt cả năm cách." },
          { html: R`<div class="box warn"><span class="lbl">Khi nào KHÔNG dùng Cramer</span>• $\det A=0$: hệ vô nghiệm hoặc vô số nghiệm — phải khử Gauss.<br>• Số phương trình khác số ẩn: không có $\det A$.<br>• Cấp $\ge4$: bốn định thức cấp 4 quá nặng, ưu tiên Gauss.</div>`,
            say: "Em cũng cần biết khi nào không dùng Cramer. Một: nếu định thức A bằng không thì hệ không có nghiệm duy nhất, hoặc vô nghiệm hoặc vô số nghiệm, công thức chia cho không vô nghĩa, phải khử Gauss. Hai: số phương trình khác số ẩn thì ma trận không vuông, không có định thức. Ba: từ cấp bốn trở lên, tính năm định thức cấp bốn quá nặng, nên ưu tiên khử Gauss." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho năm cách", scenes: [
        { title: "Cramer, Gauss, ma trận ngược, Vandermonde", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Công thức Cramer</span>Hệ $Ax=b$, $A$ vuông cấp $n$, $\det A\neq0$:$$x_i=\frac{\det A_i}{\det A}$$$A_i$ = $A$ thay <b>cột $i$</b> bởi $b$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục bốn chấm hai: công thức Cramer. Cho hệ A x bằng b với A là ma trận vuông cấp n có định thức khác không. Khi đó ẩn thứ i bằng định thức A i chia cho định thức A, trong đó A i là ma trận A với cột thứ i được thay bằng cột vế phải b. Em nhớ: thay cả cột, không phải thay dòng." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 74)</span>Giáo trình in phân số bị <b>ngược</b>. Công thức đúng: tử số là $\det A_i$, mẫu số là $\det A$:$$x_i=\dfrac{\det A_i}{\det A}$$Cách nhớ: từ $x_i\det A=\det A_i$ (chứng minh ở slide sau).</div>`,
            say: "Một lưu ý quan trọng về giáo trình. Ở trang bảy mươi tư, phân số trong công thức Cramer bị in ngược. Công thức đúng phải có tử số là định thức A i, mẫu số là định thức A. Em kiểm bằng lý lẽ: định thức của A lớn bằng mẫu, vì ta chia cho nó. Ẩn x i bằng định thức A i chia định thức A. Em nhớ như vậy, đừng chép theo bản in ngược." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao đúng</span>$b=x_1a_1+x_2a_2+\dots+x_na_n$ ($a_k$ là cột của $A$).<br>$\det A_1=\det(b,a_2,\dots,a_n)=x_1\det A$, vì các số hạng $x_k\det(a_k,a_2,\dots)$ với $k\ge2$ có <b>hai cột bằng nhau</b> ⇒ bằng 0.</div>`,
            say: "Vì sao công thức đúng? Vế phải b là tổ hợp tuyến tính các cột của A, với hệ số chính là các ẩn. Thay vào cột thứ nhất của A một, định thức tách thành tổng. Số hạng của x một cho đúng x một nhân định thức A. Các số hạng còn lại có hai cột giống nhau nên bằng không. Vậy định thức A một bằng x một nhân định thức A, chia hai vế là ra công thức." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Khử Gauss ma trận mở rộng</span>Biến đổi dòng $(A\mid b)\to(I\mid x)$. Các phép: $D_i\to D_i+\lambda D_k$, đổi chỗ hai dòng, nhân dòng với số $\neq0$ — <b>không đổi tập nghiệm</b>.</div>`,
            say: "Lý thuyết thứ hai, chương hai: khử Gauss trên ma trận mở rộng. Ta ghép cột vế phải vào bên phải ma trận hệ số, rồi dùng các phép biến đổi dòng: cộng vào một dòng bội của dòng khác, đổi chỗ hai dòng, nhân một dòng với số khác không. Các phép này không làm thay đổi tập nghiệm. Nếu đưa được về ma trận đơn vị bên trái thì cột bên phải chính là nghiệm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1 — ma trận ngược</span>$A^{-1}=\dfrac1{\det A}\operatorname{adj}A$, $\operatorname{adj}A$ = <b>chuyển vị</b> của ma trận phần bù đại số $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$. Hệ $Ax=b$ có nghiệm $x=A^{-1}b$.</div>`,
            say: "Lý thuyết thứ ba, chương năm, mục bốn chấm một: ma trận nghịch đảo. A mũ trừ một bằng một phần định thức A nhân ma trận phụ hợp. Ma trận phụ hợp là chuyển vị của ma trận các phần bù đại số, mỗi phần bù đại số là trừ một mũ i cộng j nhân định thức con bỏ dòng i cột j. Khi A khả nghịch thì nghiệm của hệ là x bằng A mũ trừ một nhân b." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Nội suy &amp; Vandermonde</span>Đa thức $P(x)=a+bx+cx^2$ qua $(x_k,y_k)$ ⇒ hệ 3 ẩn $a,b,c$ có ma trận $\begin{pmatrix}1&x_1&x_1^2\\1&x_2&x_2^2\\1&x_3&x_3^2\end{pmatrix}$.$$\det=(x_2-x_1)(x_3-x_1)(x_3-x_2)\neq0$$ nếu các $x_k$ đôi một khác nhau.</div>`,
            say: "Lý thuyết thứ tư, nội suy. Muốn tìm đa thức bậc hai P bằng a cộng b x cộng c x bình phương đi qua ba điểm, ta thay từng điểm vào, được hệ ba phương trình ba ẩn a, b, c. Ma trận hệ số có dòng một, x k, x k bình phương, gọi là ma trận Vandermonde. Định thức của nó bằng tích các hiệu x sau trừ x trước, và khác không khi ba hoành độ đôi một khác nhau. Vậy luôn là hệ Cramer, đa thức tồn tại và duy nhất." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Công thức Cramer", title: "Bốn định thức cấp 3 bằng Sarrus (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det A$ (nếu $\neq0$), rồi $\det A_1,\det A_2,\det A_3$ (thay cột 1, 2, 3 bởi $(3,6,5)$) và $x_i=\det A_i/\det A$.</div>`,
            say: "Cách một, công thức Cramer. Em hãy dừng video và thử làm theo cách này trước. Trước hết tính định thức A, nhớ kiểm tra nó khác không. Sau đó thay lần lượt cột một, cột hai, cột ba bằng cột vế phải ba, sáu, năm để được ba định thức còn lại, rồi chia. Dùng Sarrus cho gọn. Làm xong em bấm tiếp để đối chiếu.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận hệ số và cột vế phải</span></div>$$A=\begin{pmatrix}2&-1&1\\1&1&1\\1&-1&2\end{pmatrix},\quad b=\begin{pmatrix}3\\6\\5\end{pmatrix}$$`,
            say: "Bước một, đọc dữ kiện. Ma trận hệ số A có dòng một là hai, trừ một, một. Dòng hai là một, một, một. Dòng ba là một, trừ một, hai. Cột vế phải b là ba, sáu, năm. Cột bên trái chứa hệ số của x, cột giữa của y, cột phải của z." },
          { html: R`<div class="step"><b class="n">2</b><span>$\det A$ — Sarrus</span></div>$$\text{xuôi: }4-1-1=2$$$$\text{ngược: }1-2-2=-3$$`,
            say: "Bước hai, định thức A bằng Sarrus. Ba tích xuôi: hai nhân một nhân hai bằng bốn; một nhân trừ một nhân một bằng trừ một; một nhân trừ một nhân một bằng trừ một. Tổng xuôi là bốn trừ một trừ một, bằng hai. Ba tích ngược: một nhân một nhân một bằng một; một nhân trừ một nhân hai bằng trừ hai; hai nhân trừ một nhân một bằng trừ hai. Tổng ngược là một trừ hai trừ hai, bằng trừ ba." },
          { html: R`$$\det A=2-(-3)=5\neq0$$<div class="callout">$\det A\neq0$ ⇒ <b>hệ Cramer</b>, có nghiệm duy nhất.</div>`,
            say: "Định thức A bằng tổng xuôi trừ tổng ngược: hai trừ, trừ ba, tức hai cộng ba, bằng năm. Năm khác không nên đây đúng là hệ Cramer, có nghiệm duy nhất. Nếu bước này ra không thì ta dừng và đổi sang khử Gauss. Em chú ý là phải làm bước này trước tiên, trước khi tính bất kỳ định thức nào khác." },
          { html: R`<div class="step"><b class="n">3</b><span>$A_1$: thay cột 1 bởi $b$</span></div>$$\det A_1=\begin{vmatrix}3&-1&1\\6&1&1\\5&-1&2\end{vmatrix}$$<div class="callout">Xuôi: $6-6-5=-5$. Ngược: $5-3-12=-10$.</div>`,
            say: "Bước ba, định thức A một: thay cột một của A bằng ba, sáu, năm. Tích xuôi thứ nhất: ba nhân một nhân hai bằng sáu. Tích xuôi thứ hai: sáu nhân trừ một nhân một bằng trừ sáu. Tích xuôi thứ ba: năm nhân trừ một nhân một bằng trừ năm. Tổng xuôi là sáu trừ sáu trừ năm, bằng trừ năm. Ba tích ngược: năm, trừ ba, trừ mười hai, tổng bằng trừ mười." },
          { html: R`$$\det A_1=-5-(-10)=5\;\Rightarrow\;x=\frac{5}{5}=1$$`,
            say: "Định thức A một bằng trừ năm trừ, trừ mười, tức trừ năm cộng mười, bằng năm. Vậy x bằng năm chia năm, bằng một. Em để ý định thức A một đúng bằng năm lần x, vì x bằng một. Đây là điều hay: định thức A i luôn bằng định thức A nhân ẩn tương ứng." },
          { html: R`<div class="step"><b class="n">4</b><span>$A_2$: thay cột 2 bởi $b$</span></div>$$\det A_2=\begin{vmatrix}2&3&1\\1&6&1\\1&5&2\end{vmatrix}$$<div class="callout">Xuôi: $24+5+3=32$. Ngược: $6+10+6=22$.</div>$$\det A_2=32-22=10\;\Rightarrow\;y=2$$`,
            say: "Bước bốn, định thức A hai: thay cột hai bằng ba, sáu, năm. Ba tích xuôi: hai nhân sáu nhân hai bằng hai mươi bốn; một nhân năm nhân một bằng năm; một nhân ba nhân một bằng ba. Tổng xuôi là ba mươi hai. Ba tích ngược: một nhân sáu nhân một bằng sáu; một nhân năm nhân hai bằng mười; hai nhân ba nhân một bằng sáu. Tổng ngược là hai mươi hai. Hiệu bằng mười, nên y bằng mười chia năm, bằng hai." },
          { html: R`<div class="step"><b class="n">5</b><span>$A_3$: thay cột 3 bởi $b$</span></div>$$\det A_3=\begin{vmatrix}2&-1&3\\1&1&6\\1&-1&5\end{vmatrix}$$<div class="callout">Xuôi: $10-3-6=1$. Ngược: $3-12-5=-14$.</div>$$\det A_3=1-(-14)=15\;\Rightarrow\;z=3$$`,
            say: "Bước năm, định thức A ba: thay cột ba bằng ba, sáu, năm. Ba tích xuôi: hai nhân một nhân năm bằng mười; một nhân trừ một nhân ba bằng trừ ba; một nhân trừ một nhân sáu bằng trừ sáu. Tổng xuôi là mười trừ ba trừ sáu, bằng một. Ba tích ngược: ba nhân một nhân một bằng ba; sáu nhân trừ một nhân hai bằng trừ mười hai; năm nhân trừ một nhân một bằng trừ năm. Tổng ngược bằng trừ mười bốn. Hiệu là một cộng mười bốn, bằng mười lăm, nên z bằng ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận và thử lại</span>$(x,y,z)=(1,2,3)$<br>$2-2+3=3$ ✔ · $1+2+3=6$ ✔ · $1-2+6=5$ ✔</div><div class="callout">Cách 1: ≈ 6 phút vì phải tính <b>bốn</b> định thức cấp 3.</div>`,
            say: "Kết luận cách một: x bằng một, y bằng hai, z bằng ba. Thử lại vào ba phương trình. Phương trình một: hai trừ hai cộng ba bằng ba, đúng. Phương trình hai: một cộng hai cộng ba bằng sáu, đúng. Phương trình ba: một trừ hai cộng sáu bằng năm, đúng. Cách này chắc chắn nhưng mất khoảng sáu phút, vì phải tính tới bốn định thức cấp ba." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Khử Gauss ma trận mở rộng", title: "Biến đổi dòng ma trận mở rộng về ma trận đơn vị (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết ma trận mở rộng, đổi chỗ để có trụ $1$ ở góc trên trái, khử cột 1, rồi khử tiếp.</div>`,
            say: "Cách hai, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận mở rộng gồm ma trận hệ số và cột vế phải. Đổi chỗ hai dòng để góc trên trái là số một cho dễ tính, rồi khử các số bên dưới nó. Em cố gắng tránh phân số bằng cách chọn phép biến đổi khéo. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Đổi chỗ $D_1\leftrightarrow D_2$ để trụ bằng $1$</span></div>$$\left(\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&-1&2&5\end{array}\right)$$`,
            say: "Bước một. Dòng hai ban đầu có số một ở đầu, nên ta đổi chỗ dòng một và dòng hai. Ma trận mở rộng mới: dòng một là một, một, một, sáu. Dòng hai là hai, trừ một, một, ba. Dòng ba là một, trừ một, hai, năm. Đổi chỗ hai dòng là phép biến đổi cho phép, không làm đổi tập nghiệm." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2\to D_2-2D_1,\ D_3\to D_3-D_1$</span></div>$$\left(\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&-2&1&-1\end{array}\right)$$`,
            say: "Bước hai, khử cột một. Dòng hai trừ hai lần dòng một: hai trừ hai bằng không; trừ một trừ hai bằng trừ ba; một trừ hai bằng trừ một; ba trừ mười hai bằng trừ chín. Dòng ba trừ dòng một: không; trừ một trừ một bằng trừ hai; hai trừ một bằng một; năm trừ sáu bằng trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_2\to D_2-D_3$ (để có trụ $-1$, tránh phân số)</span></div>$$\left(\begin{array}{ccc|c}1&1&1&6\\0&-1&-2&-8\\0&-2&1&-1\end{array}\right)$$`,
            say: "Bước ba, mẹo tránh phân số. Trụ ở dòng hai đang là trừ ba, chia ra phân số. Thay vì vậy, lấy dòng hai trừ dòng ba: không; trừ ba trừ trừ hai bằng trừ một; trừ một trừ một bằng trừ hai; trừ chín trừ trừ một bằng trừ tám. Được trụ là trừ một, rất gọn." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3\to D_3-2D_2$</span></div>$$\left(\begin{array}{ccc|c}1&1&1&6\\0&-1&-2&-8\\0&0&5&15\end{array}\right)$$`,
            say: "Bước bốn, khử tiếp cột hai. Dòng ba trừ hai lần dòng hai: không; trừ hai trừ hai nhân trừ một bằng không; một trừ hai nhân trừ hai bằng năm; trừ một trừ hai nhân trừ tám bằng mười lăm. Ta được dạng bậc thang. Dòng ba nói năm z bằng mười lăm." },
          { html: R`$$5z=15\Rightarrow z=3$$$$-y-2\cdot3=-8\Rightarrow y=2$$$$x+2+3=6\Rightarrow x=1$$`,
            say: "Bước năm, thế ngược từ dưới lên. Từ năm z bằng mười lăm, z bằng ba. Dòng hai: trừ y trừ hai nhân ba bằng trừ tám, nên trừ y bằng trừ hai, y bằng hai. Dòng một: x cộng hai cộng ba bằng sáu, nên x bằng một. Nghiệm là một, hai, ba, trùng cách một. Cách hai khoảng ba phút, bằng nửa cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Cộng trừ phương trình", title: "Khử một ẩn có hệ số một hoặc trừ một (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Để ý hệ số của $y$ là $-1,\,1,\,-1$. Cộng các phương trình theo cặp để <b>khử $y$</b>, được hệ hai ẩn $x,z$.</div>`,
            say: "Cách ba, cộng trừ phương trình như hồi lớp mười. Em hãy dừng video và thử làm theo cách này trước. Quan sát hệ số của y là trừ một, một, trừ một. Cộng phương trình một với phương trình hai, rồi phương trình hai với phương trình ba thì y biến mất. Giải hệ hai ẩn x và z, sau đó tìm y.", wait: 60 },
          { html: R`$$(1)+(2):\ 3x+2z=9$$$$(2)+(3):\ 2x+3z=11$$`,
            say: "Bước một. Cộng phương trình một với phương trình hai: hai x cộng x bằng ba x; trừ y cộng y bằng không; z cộng z bằng hai z; ba cộng sáu bằng chín. Được ba x cộng hai z bằng chín. Cộng phương trình hai với phương trình ba: x cộng x bằng hai x; y trừ y bằng không; z cộng hai z bằng ba z; sáu cộng năm bằng mười một. Được hai x cộng ba z bằng mười một." },
          { html: R`<div class="step"><b class="n">2</b><span>Nhân $3$ và $2$ rồi trừ để khử $z$</span></div>$$9x+6z=27$$$$4x+6z=22\;\Rightarrow\;5x=5\;\Rightarrow\;x=1$$`,
            say: "Bước hai, giải hệ hai ẩn. Nhân phương trình thứ nhất với ba: chín x cộng sáu z bằng hai mươi bảy. Nhân phương trình thứ hai với hai: bốn x cộng sáu z bằng hai mươi hai. Trừ vế theo vế: năm x bằng năm, nên x bằng một." },
          { html: R`$$3\cdot1+2z=9\Rightarrow z=3$$$$y=6-x-z=6-1-3=2$$`,
            say: "Bước ba. Thế x bằng một vào ba x cộng hai z bằng chín: hai z bằng sáu, z bằng ba. Cuối cùng lấy phương trình hai: y bằng sáu trừ x trừ z, bằng sáu trừ một trừ ba, bằng hai. Nghiệm là một, hai, ba. Cách ba chỉ khoảng hai phút, nhanh nhất trong ba cách đầu, nhưng nó chỉ nhanh khi có ẩn với hệ số một hoặc trừ một." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Ma trận nghịch đảo", title: "Ma trận phụ hợp rồi nhân với cột vế phải (≈ 8 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính 9 phần bù đại số $\tilde a_{ij}$, chuyển vị thành $\operatorname{adj}A$, rồi $A^{-1}=\frac1{\det A}\operatorname{adj}A$ và $x=A^{-1}b$.</div>`,
            say: "Cách bốn, dùng ma trận nghịch đảo. Em hãy dừng video và thử làm theo cách này trước. Biết định thức A bằng năm, ta cần chín phần bù đại số, mỗi phần bù là một định thức cấp hai kèm dấu bàn cờ. Xếp thành ma trận, chuyển vị, chia cho năm, rồi nhân với cột b. Cách này dài nhất, em cố làm cẩn thận phần dấu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Phần bù đại số dòng 1 và dòng 2 $(\tilde a_{ij}=(-1)^{i+j}\det A_{ij})$</span></div>$$\tilde a_{11}=3,\ \tilde a_{12}=-1,\ \tilde a_{13}=-2$$$$\tilde a_{21}=1,\ \tilde a_{22}=3,\ \tilde a_{23}=1$$`,
            say: "Bước một, các phần bù đại số. Ô một một: bỏ dòng một cột một, còn một, một, trừ một, hai, định thức bằng hai cộng một, bằng ba. Ô một hai: định thức một, một, một, hai bằng một, dấu trừ nên trừ một. Ô một ba: một, một, một, trừ một bằng trừ hai, dấu cộng, nên trừ hai. Ô hai một: định thức trừ một, một, trừ một, hai bằng trừ một, dấu trừ nên bằng một. Ô hai hai bằng ba. Ô hai ba bằng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Dòng 3 của ma trận phần bù</span></div>$$\tilde a_{31}=-2,\ \tilde a_{32}=-1,\ \tilde a_{33}=3$$$$(\tilde a_{ij})=\begin{pmatrix}3&-1&-2\\1&3&1\\-2&-1&3\end{pmatrix}$$`,
            say: "Bước hai, dòng ba. Ô ba một: định thức trừ một, một, một, một bằng trừ hai, dấu cộng, nên trừ hai. Ô ba hai: định thức hai, một, một, một bằng một, dấu trừ nên trừ một. Ô ba ba: định thức hai, trừ một, một, một bằng ba, dấu cộng, nên ba. Ma trận phần bù đại số có ba dòng: ba, trừ một, trừ hai; một, ba, một; trừ hai, trừ một, ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Chuyển vị rồi chia $\det A=5$</span></div>$$A^{-1}=\frac15\begin{pmatrix}3&1&-2\\-1&3&-1\\-2&1&3\end{pmatrix}$$<div class="callout">Kiểm: dòng 1 của $A$ nhân cột 1: $\frac15(2\cdot3-1\cdot(-1)+1\cdot(-2))=1$ ✔</div>`,
            say: "Bước ba. Chuyển vị: dòng thành cột, ta được ba, một, trừ hai; trừ một, ba, trừ một; trừ hai, một, ba. Chia cho định thức bằng năm. Kiểm nhanh: dòng một của A là hai, trừ một, một nhân cột một của ma trận mới là ba, trừ một, trừ hai, rồi chia năm: sáu cộng một trừ hai bằng năm, chia năm bằng một. Đúng. Bẫy lớn nhất là quên chuyển vị." },
          { html: R`$$x=A^{-1}b=\frac15\begin{pmatrix}3\cdot3+1\cdot6-2\cdot5\\-1\cdot3+3\cdot6-1\cdot5\\-2\cdot3+1\cdot6+3\cdot5\end{pmatrix}$$`,
            say: "Bước bốn, nhân với cột b bằng ba, sáu, năm. Dòng một: ba nhân ba cộng một nhân sáu trừ hai nhân năm, bằng chín cộng sáu trừ mười. Dòng hai: trừ một nhân ba cộng ba nhân sáu trừ một nhân năm, bằng trừ ba cộng mười tám trừ năm. Dòng ba: trừ hai nhân ba cộng một nhân sáu cộng ba nhân năm, bằng trừ sáu cộng sáu cộng mười lăm." },
          { html: R`$$x=\frac15\begin{pmatrix}5\\10\\15\end{pmatrix}=\begin{pmatrix}1\\2\\3\end{pmatrix}$$<div class="callout">Trùng cách 1, 2, 3. Cách 4 dài nhất (≈ 8 phút): chỉ đáng khi đề cần <b>cả $A^{-1}$</b> hoặc nhiều vế phải $b$.</div>`,
            say: "Kết quả: năm, mười, mười lăm, chia năm, ra một, hai, ba. Trùng cả ba cách trước. Nhưng em thấy cách bốn mất khoảng tám phút, dài nhất. Nó chỉ đáng dùng khi đề cần ma trận nghịch đảo, hoặc khi phải giải nhiều hệ có cùng ma trận A nhưng vế phải khác nhau. Khi đó tính A mũ trừ một một lần, mỗi hệ chỉ còn một phép nhân." }
        ]}
      ]},

      /* ================= CÁCH 5 ================= */
      { sec: "Cách 5 — Nội suy đa thức", title: "Parabol qua 3 điểm: hệ Cramer Vandermonde (≈ 3 phút)", scenes: [
        { title: "Đề nội suy và lập hệ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Phần thứ hai của dạng — em tự làm trước</span>Tìm đa thức $P(x)=a+bx+cx^2$ đi qua $(1,2)$, $(2,3)$, $(3,6)$.</div>`,
            say: "Cách năm, phần thứ hai của dạng mười hai: nội suy đa thức. Bài toán: tìm đa thức bậc hai P bằng a cộng b x cộng c x bình phương đi qua ba điểm: một, hai; hai, ba; ba, sáu. Em hãy dừng video và thử làm theo cách này trước. Thay từng điểm vào để lập hệ ba phương trình ba ẩn a, b, c, rồi giải bằng bất kỳ cách nào em thích. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Thay từng điểm vào $P(x)$</span></div>$$\begin{cases}a+b+c=2\\a+2b+4c=3\\a+3b+9c=6\end{cases}$$`,
            say: "Bước một, lập hệ. Điểm một, hai nghĩa là P của một bằng hai: a cộng b cộng c bằng hai. Điểm hai, ba nghĩa là P của hai bằng ba: a cộng hai b cộng bốn c bằng ba. Điểm ba, sáu nghĩa là P của ba bằng sáu: a cộng ba b cộng chín c bằng sáu. Ẩn của bài toán lần này là a, b, c, còn một, hai, ba chỉ là hệ số." },
          { html: R`$$\det A=\begin{vmatrix}1&1&1\\1&2&4\\1&3&9\end{vmatrix}=(2-1)(3-1)(3-2)=2\neq0$$<div class="callout">Ma trận Vandermonde: định thức = tích các hiệu $x_{\text{sau}}-x_{\text{trước}}$ — không cần Sarrus.</div>`,
            say: "Bước hai, định thức. Ma trận hệ số là ma trận Vandermonde của ba hoành độ một, hai, ba. Theo công thức, định thức bằng hai trừ một, nhân ba trừ một, nhân ba trừ hai, bằng một nhân hai nhân một, bằng hai. Khác không nên là hệ Cramer, đa thức tồn tại và duy nhất. Em không cần Sarrus, công thức tích cho kết quả ngay." },
          { html: R`<div class="step"><b class="n">3</b><span>Ba định thức thay cột bởi $(2,3,6)$</span></div>$$\det A_a=6,\quad\det A_b=-4,\quad\det A_c=2$$<div class="callout">Ví dụ $\det A_a$: xuôi $36+9+24=69$, ngược $12+24+27=63$.</div>`,
            say: "Bước ba, thay cột vế phải hai, ba, sáu lần lượt vào từng cột. Định thức A a, thay cột một: dùng Sarrus, tổng xuôi là ba mươi sáu cộng chín cộng hai mươi tư bằng sáu mươi chín, tổng ngược là mười hai cộng hai mươi bốn cộng hai mươi bảy bằng sáu mươi ba, hiệu bằng sáu. Tương tự, định thức A b bằng trừ bốn, định thức A c bằng hai." },
          { html: R`$$a=\frac62=3,\quad b=\frac{-4}{2}=-2,\quad c=\frac22=1$$$$P(x)=x^2-2x+3$$`,
            say: "Bước bốn, chia cho định thức bằng hai. a bằng sáu chia hai, bằng ba. b bằng trừ bốn chia hai, bằng trừ hai. c bằng hai chia hai, bằng một. Vậy đa thức cần tìm là P của x bằng x bình phương trừ hai x cộng ba." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại 15 giây</span>$P(1)=1-2+3=2$ ✔<br>$P(2)=4-4+3=3$ ✔<br>$P(3)=9-6+3=6$ ✔</div>`,
            say: "Thử lại bằng cách thay hoành độ vào đa thức. P của một bằng một trừ hai cộng ba, bằng hai, đúng. P của hai bằng bốn trừ bốn cộng ba, bằng ba, đúng. P của ba bằng chín trừ sáu cộng ba, bằng sáu, đúng. Cả ba điểm đều thỏa nên đa thức này đúng." },
          { html: R`<div class="box thm"><span class="lbl">⚡ Mẹo sai phân (không cần giải hệ)</span>$y:\ 2,\ 3,\ 6$ ⇒ hiệu bậc 1: $1,\ 3$ ⇒ hiệu bậc 2: $2$.<br>Hệ số $c=\dfrac{2}{2!}=1$. Rồi $P=x^2+bx+d$: $\begin{cases}1+b+d=2\\4+2b+d=3\end{cases}\Rightarrow b=-2,\ d=3$.</div>`,
            say: "Mẹo nhanh nhất cho nội suy khi các hoành độ cách đều nhau: dùng sai phân. Các giá trị y là hai, ba, sáu. Hiệu liên tiếp bậc một là một và ba. Hiệu của hai số ấy, bậc hai, là hai. Hệ số của x bình phương bằng hiệu bậc hai chia hai giai thừa, tức hai chia hai, bằng một. Còn hai ẩn: lấy P bằng x bình phương cộng b x cộng d, thế điểm một và điểm hai, giải hai phương trình hai ẩn: b bằng trừ hai, d bằng ba. Chưa đến một phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Cramer</td><td>Ch. V §4.2</td><td>≈ 6 phút</td><td>Đề ghi “bằng Cramer”</td></tr><tr><td>2. Gauss $(A\mid b)$</td><td>Ch. II</td><td>≈ 3 phút</td><td>Mọi hệ, kể cả $\det A=0$</td></tr><tr><td>3. Cộng trừ</td><td>THPT</td><td>≈ 2 phút</td><td>Có ẩn hệ số $\pm1$</td></tr><tr><td>4. $A^{-1}b$</td><td>Ch. V §4.1</td><td>≈ 8 phút</td><td>Cần $A^{-1}$ hoặc nhiều $b$</td></tr><tr><td>5. Nội suy</td><td>§4.2 · sai phân</td><td>≈ 3 phút</td><td>Tìm đa thức qua điểm</td></tr></table>`,
            say: "Bảng so sánh năm cách. Cramer khoảng sáu phút, dùng khi đề ghi rõ bằng công thức Cramer. Khử Gauss khoảng ba phút, dùng được cho mọi hệ, kể cả khi định thức bằng không. Cộng trừ khoảng hai phút, nhưng chỉ khi có ẩn hệ số một hoặc trừ một. Nghịch đảo khoảng tám phút, dùng khi cần ma trận nghịch đảo hoặc nhiều vế phải. Nội suy khoảng ba phút, với mẹo sai phân còn nhanh hơn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề ghi “<b>bằng công thức Cramer</b>” ⇒ <b>bắt buộc Cách 1</b> (đủ 4 định thức, mới được điểm). Trước đó làm nháp Cách 3 trong 1 phút để <b>biết trước đáp số</b> $(1,2,3)$ và phát hiện $\det A_i$ nào tính sai.</div>`,
            say: "Cho bài này, thầy khuyên thế nào? Đề đã ghi bằng công thức Cramer thì bắt buộc phải trình bày cách một, với đủ bốn định thức, nếu không sẽ mất điểm dù đáp số đúng. Nhưng mẹo hay là: trước đó, em làm nháp cách ba trong một phút để biết trước đáp số là một, hai, ba. Khi tính định thức A i, em chỉ cần đối chiếu với năm lần ẩn, ai sai là thấy ngay." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Đề ghi “bằng Cramer” ⇒ Cách 1, nháp Cách 3/2 để kiểm.<br>② Đề chỉ ghi “giải hệ” ⇒ Cách 3 (có hệ số $\pm1$) hoặc Cách 2.<br>③ $\det A=0$ ⇒ Cách 2.<br>④ Tìm đa thức qua điểm ⇒ Cách 5 (Cramer hoặc sai phân).<br>⑤ Cấp $\ge4$ ⇒ Cách 2.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: đề ghi bằng Cramer thì làm cách một và nháp cách ba hoặc cách hai để kiểm. Hai: đề chỉ ghi giải hệ thì cách ba nếu có hệ số một hoặc trừ một, còn không thì cách hai. Ba: định thức bằng không thì chỉ còn cách hai. Bốn: tìm đa thức qua các điểm thì cách năm. Năm: từ cấp bốn trở lên thì khử Gauss. Cách bốn chỉ dùng khi cần nghịch đảo." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm 10 giây: tổng các $\det A_i$</span>Phương trình 2 là $x+y+z=6$ ⇒ $\det A_1+\det A_2+\det A_3=6\det A$.<br>$5+10+15=30=6\cdot5$ ✔</div>`,
            say: "Mẹo kiểm thứ nhất, mười giây. Phương trình hai của hệ có hệ số toàn một, nên x cộng y cộng z bằng sáu. Vì mỗi định thức A i bằng ẩn nhân định thức A, nên tổng ba định thức A i phải bằng sáu lần định thức A. Ở đây năm cộng mười cộng mười lăm bằng ba mươi, và sáu nhân năm cũng bằng ba mươi. Khớp, nên không có định thức nào sai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Nội suy: kiểm bậc và hệ số</span>Qua $n+1$ điểm ⇒ đa thức bậc $\le n$. Hiệu bậc $n$ của $y$ (hoành độ cách đều) $=n!\times$ hệ số cao nhất. Thử lại bằng cách thay <b>mọi điểm</b> vào $P$.</div>`,
            say: "Mẹo thứ ba cho nội suy. Qua n cộng một điểm có hoành độ khác nhau thì có đúng một đa thức bậc không quá n. Nếu hoành độ cách đều thì hiệu bậc n của các giá trị y bằng n giai thừa nhân hệ số cao nhất. Từ đó em đoán ngay hệ số cao nhất để kiểm. Và luôn thử lại bằng cách thay tất cả các điểm vào đa thức tìm được, mất hai mươi giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên kiểm $\det A\neq0$ trước khi chia.<br>• Thay <b>dòng</b> thay vì cột; hoặc thay nhầm cột $i$.<br>• Nhầm $A_i$ (thay cột) với $A_{ij}$ (bỏ dòng, cột).<br>• Chép công thức in ngược trong giáo trình.<br>• Cách 4: quên chuyển vị bảng phần bù.</div>`,
            say: "Các bẫy hay gặp. Một: quên kiểm định thức A khác không rồi mới chia. Hai: thay dòng thay vì thay cột, hoặc thay nhầm cột. Ba: nhầm ma trận A i, là thay cột, với ma trận A i j, là bỏ dòng và bỏ cột trong khai triển. Bốn: chép theo công thức in ngược trong giáo trình. Năm: ở cách bốn, quên chuyển vị ma trận phần bù đại số. Em hãy nhớ năm lỗi này, vì chúng làm mất điểm nhiều nhất." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 12", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Hệ: $\det A=5$, $\det A_1=5$, $\det A_2=10$, $\det A_3=15$ ⇒ $(x,y,z)=(1,2,3)$.<br>Nội suy: $P(x)=x^2-2x+3$.</div><div class="callout">Cả 5 cách cùng cho một đáp số: Cramer ≈ 6 · Gauss ≈ 3 · cộng trừ ≈ 2 · $A^{-1}b$ ≈ 8 · nội suy ≈ 3 phút.</div>`,
            say: "Tóm tắt dạng mười hai. Với hệ của ví dụ, bốn định thức là năm, năm, mười, mười lăm, nên nghiệm là một, hai, ba. Với bài nội suy, đa thức là x bình phương trừ hai x cộng ba. Cả năm cách cho cùng một kết quả, nhưng thời gian khác nhau rất xa: tám phút cho nghịch đảo, sáu phút cho Cramer, ba phút cho Gauss và nội suy, hai phút cho cộng trừ." },
          { html: R`<div class="callout">🎯 Đề thi: đếm <b>số phương trình, số ẩn</b> → tính $\det A$ trước. Ghi “Cramer” ⇒ làm đủ $\det A_i$, <b>thay cột</b>, $x_i=\det A_i/\det A$; kiểm bằng $\sum\det A_i$ hoặc thử lại vào hệ. Nội suy ⇒ Vandermonde hoặc sai phân.</div>`,
            say: "Chiến lược thi. Đầu tiên đếm số phương trình và số ẩn, rồi tính định thức A. Đề ghi Cramer thì làm đủ các định thức A i, nhớ là thay cột, rồi chia cho định thức A. Kiểm bằng tổng các định thức A i hoặc thử lại vào hệ. Gặp bài nội suy thì dùng ma trận Vandermonde hoặc mẹo sai phân. Video tiếp theo là dạng mười ba, tìm hạng bằng tử thức." }
        ]}
      ]}
    ]
  };
})();
