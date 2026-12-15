/* Video giải bài — Chương 3, d8: Dạng 8 — ví dụ mẫu (Bài 14: (a,b), (c,d) là cơ sở của R^2 khi nào?) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d8"] = {
    id: "g-d8", title: "Dạng 8 — chứng minh một hệ là cơ sở, tìm cơ sở và số chiều (quy trình 3 bước)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu và việc cần làm", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 8 — Cơ sở, số chiều</h3><div class="box q"><span class="lbl">Ví dụ mẫu (Bài 14)</span>$(a,b)$, $(c,d)$ là cơ sở của $\mathbb R^2$ khi nào?</div>`,
            say: "Chào em. Đây là video về cả dạng tám của chương ba: chứng minh một hệ vector là cơ sở, tìm cơ sở và số chiều. Ví dụ mẫu là bài mười bốn: hai vector a, b và c, d là cơ sở của mặt phẳng R hai khi nào. Thầy sẽ dạy quy trình ba bước dùng được cho mọi bài cùng dạng, rồi mới giải ví dụ này bằng ba cách khác nhau." },
          { html: R`<div class="chips"><span class="chip c1">Hệ cho trước có là cơ sở?</span><span class="chip c2">Tìm $\dim$, tìm một cơ sở</span><span class="chip c3">Ví dụ: 2 vector trong $\mathbb R^2$</span></div><div class="callout">Điều cần nhớ: <b>cơ sở = hệ sinh + độc lập tuyến tính</b>, và số vector của cơ sở chính là $\dim$.</div>`,
            say: "Thầy gạch chân ba điều. Một: đề hỏi khi nào hệ là cơ sở, nên đáp số là một điều kiện. Hai: ta đang ở không gian R hai, có số chiều bằng hai. Ba: cơ sở là hệ vừa sinh ra cả không gian, vừa độc lập tuyến tính. Đây là định nghĩa gốc, mọi cách giải của dạng này đều quay về nó." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Nhận ra dạng 8 và quy trình 3 bước", scenes: [
        { title: "Khi nào là dạng 8? Quy trình chung", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">“Có phải là cơ sở?”</span><span class="chip c2">“Tìm số chiều”</span><span class="chip c3">$K^n$, $K_n[X]$, $Mat_K(m,n)$</span></div><div class="callout">Nhận biết: đề cho một hệ vector (hoặc một không gian quen thuộc) và hỏi <b>cơ sở</b> hay <b>số chiều</b>.</div>`,
            say: "Nhận diện dạng tám. Đề cho một hệ vector cụ thể rồi hỏi hệ đó có phải cơ sở của không gian K mũ n, của không gian đa thức, hay của không gian ma trận không. Hoặc đề hỏi thẳng số chiều của một không gian quen thuộc. Thấy các từ khóa cơ sở và số chiều, em nghĩ ngay tới dạng tám." },
          { html: R`<div class="step"><b class="n">①</b><span><b>Đếm</b> số vector, so với $\dim V$. Khác ⇒ <b>không</b> là cơ sở.</span></div><div class="step"><b class="n">②</b><span>Đúng $n=\dim V$ vector ⇒ chỉ cần kiểm <b>ĐLTT</b>.</span></div><div class="step"><b class="n">③</b><span>Chưa biết $\dim V$ ⇒ chứng minh <b>hệ sinh + ĐLTT</b>.</span></div>`,
            say: "Quy trình ba bước. Bước một: đếm số vector và so với số chiều của không gian. Nếu số vector khác số chiều thì kết luận ngay: không là cơ sở. Bước hai: nếu đúng n vector trong không gian n chiều, chỉ cần kiểm độc lập tuyến tính, không phải kiểm hệ sinh. Bước ba: nếu chưa biết số chiều thì phải chứng minh cả hệ sinh lẫn độc lập tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Công cụ cho bước ②</span>• Định thức (Ch. V): $\det\neq0$ — khi $n\le3$.<br>• Khử Gauss, hạng (Ch. II, III).<br>• Lập luận <b>bậc</b> — với đa thức.</div>`,
            say: "Ở bước hai, em có ba công cụ để kiểm độc lập. Một: định thức khác không, dùng khi n nhỏ, nhiều nhất là ba. Hai: khử Gauss và xem hạng, dùng cho n lớn hơn. Ba: lập luận về bậc, dành riêng cho đa thức. Tùy bài mà chọn công cụ nhanh nhất, và ta sẽ thấy ví dụ mẫu giải được bằng ba cách tương ứng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đếm + khử ẩn hệ $2\times2$</span></div><div class="chips"><span class="chip c2">Cách 2: định thức — Ch. V §1.5</span></div><div class="chips"><span class="chip c3">Cách 3: hệ sinh trực tiếp bằng công thức nghiệm</span></div>`,
            say: "Ví dụ mẫu giải được bằng ba cách. Cách một: đếm số vector rồi khử ẩn trong hệ hai nhân hai để kiểm độc lập. Cách hai: định thức, theo chương năm. Cách ba: chứng minh trực tiếp hệ sinh bằng công thức nghiệm, kết hợp độc lập, tức là hướng thứ ba của quy trình, dùng được cả khi chưa biết số chiều. Trước đó thầy làm vài minh họa nhỏ cho từng bước." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Cơ sở, số chiều, Mệnh đề 2.4, định thức, Cramer", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.2–2.3</span>Cơ sở $=$ hệ sinh $+$ ĐLTT. Mọi cơ sở có cùng số phần tử $=\dim V$.</div><div class="chips"><span class="chip c1">$\dim K^n=n$</span><span class="chip c2">$\dim K_n[X]=n+1$</span><span class="chip c3">$\dim Mat_K(m,n)=mn$</span></div>`,
            say: "Lý thuyết thứ nhất, chương ba, mục hai chấm hai và hai chấm ba. Cơ sở là hệ vừa sinh ra không gian, vừa độc lập tuyến tính, và mọi cơ sở của cùng một không gian có cùng số phần tử, gọi là số chiều. Ba con số cần nhớ: K mũ n có n chiều, đa thức bậc không quá n có n cộng một chiều, ma trận m nhân n có m nhân n chiều." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.4, Mệnh đề 2.4 — khi $\dim V=n$</span>• Nhiều hơn $n$ vector ⇒ PTTT.<br>• Ít hơn $n$ vector ⇒ <b>không</b> sinh ra $V$.<br>• Đúng $n$ vector: cơ sở $\iff$ ĐLTT $\iff$ hệ sinh.</div>`,
            say: "Lý thuyết thứ hai, mệnh đề hai chấm bốn. Trong không gian n chiều: nhiều hơn n vector thì chắc chắn phụ thuộc tuyến tính; ít hơn n vector thì chắc chắn không sinh ra cả không gian; còn đúng n vector thì ba điều tương đương: là cơ sở, độc lập tuyến tính, hệ sinh. Đây chính là cơ sở lý luận của bước một và bước hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.5 · §4.2</span>$n$ vector của $K^n$ là cơ sở $\iff\det\neq0$. Cramer: $\det A\neq0\Rightarrow x_j=\dfrac{\det A_j}{\det A}$.<br>Với $n=2$: $\begin{vmatrix}a&c\\b&d\end{vmatrix}=ad-bc$.</div>`,
            say: "Lý thuyết thứ ba, chương năm. Với n vector trong K mũ n, xếp thành các cột của một ma trận vuông: hệ là cơ sở khi và chỉ khi định thức khác không. Quy tắc Cramer ở mục bốn chấm hai cho nghiệm của hệ khi định thức khác không: mỗi ẩn bằng một định thức chia định thức chung. Với n bằng hai, định thức là a d trừ b c." }
        ]}
      ]},

      /* ================= MINH HỌA NHỎ ================= */
      { sec: "Quy trình 3 bước — minh họa nhỏ", title: "Bước ①, ② và ③ trên các ví dụ nhanh", scenes: [
        { title: "Bước ① đếm số vector", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Hệ gồm 4 vector của $\mathbb R^3$ có thể là cơ sở không? Hệ gồm 3 đa thức của $\mathbb R_3[X]$ thì sao?</div>`,
            say: "Minh họa nhỏ thứ nhất, bước đếm. Em hãy dừng video và thử làm theo cách này trước. Hệ bốn vector của R ba có thể là cơ sở không? Hệ ba đa thức của không gian đa thức bậc không quá ba thì sao? Chỉ cần đếm và so với số chiều, không phải tính toán gì cả.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\dim\mathbb R^3=3$, có $4\gt3$ vector ⇒ PTTT ⇒ <b>không</b> là cơ sở.</span></div><div class="step"><b class="n">2</b><span>$\dim\mathbb R_3[X]=4$, có $3\lt4$ đa thức ⇒ không sinh ra $\mathbb R_3[X]$ ⇒ <b>không</b> là cơ sở.</span></div>`,
            say: "Số chiều của R ba bằng ba, mà có bốn vector, nhiều hơn số chiều, nên chắc chắn phụ thuộc, không là cơ sở. Không gian đa thức bậc không quá ba có bốn chiều, mà chỉ có ba đa thức, ít hơn số chiều, nên không thể sinh ra cả không gian, không là cơ sở. Hai kết luận này mất mười giây, và đây là bước tiết kiệm thời gian nhất của cả dạng." }
        ]},
        { title: "Bước ② kiểm ĐLTT khi đủ n vector", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Trong $\mathbb R^2$: $\{(1,2),(3,4)\}$ và $\{(2,4),(1,2)\}$ — hệ nào là cơ sở? Trong $\mathbb R_2[X]$: $\{X^2+X,\ X+3,\ 5\}$?</div>`,
            say: "Minh họa nhỏ thứ hai, bước kiểm độc lập. Em hãy dừng video và thử làm theo cách này trước. Trong R hai, hai hệ: một, hai và ba, bốn; rồi hai, bốn và một, hai. Hệ nào là cơ sở? Và trong không gian đa thức bậc không quá hai, hệ X bình cộng X, X cộng ba, và năm có phải cơ sở không? Mỗi hệ có đúng số vector bằng số chiều.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$(1,2),(3,4)$: $1\cdot4-2\cdot3=-2\neq0$ ⇒ ĐLTT ⇒ <b>cơ sở</b>.</span></div><div class="step"><b class="n">2</b><span>$(2,4),(1,2)$: $2\cdot2-4\cdot1=0$ ⇒ không ĐLTT, vì $(2,4)=2(1,2)$.</span></div>`,
            say: "Hệ thứ nhất: định thức bằng một nhân bốn trừ hai nhân ba, bằng bốn trừ sáu, bằng trừ hai, khác không, nên độc lập, và vì có hai vector trong không gian hai chiều nên là cơ sở. Hệ thứ hai: hai nhân hai trừ bốn nhân một, bằng bốn trừ bốn, bằng không, nên phụ thuộc. Nhìn thẳng cũng thấy: hai, bốn gấp đôi một, hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$X^2+X,\ X+3,\ 5$ có bậc $2,1,0$ <b>đôi một khác nhau</b> ⇒ ĐLTT.</span></div><div class="step"><b class="n">4</b><span>3 vector trong $\mathbb R_2[X]$ ($\dim=3$) ⇒ <b>cơ sở</b>.</span></div>`,
            say: "Hệ đa thức: các bậc là hai, một và không, đôi một khác nhau. Khi đó độc lập ngay. Lý do: nếu tổ hợp bằng không thì hệ số của X bình chỉ đến từ đa thức bậc hai nên hệ số đó bằng không, rồi hệ số của X chỉ đến từ đa thức bậc một, và cứ thế. Ba vector độc lập trong không gian ba chiều nên là cơ sở. Mẹo bậc khác nhau rất hay dùng trong bài đa thức." }
        ]},
        { title: "Bước ③ chưa biết số chiều", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng minh $\{1,X,\dots,X^n\}$ là cơ sở của $K_n[X]$ <b>mà không dùng sẵn</b> $\dim K_n[X]=n+1$.</div>`,
            say: "Minh họa nhỏ thứ ba, bước chưa biết số chiều. Em hãy dừng video và thử làm theo cách này trước. Chứng minh một, X, đến X mũ n là cơ sở của không gian đa thức bậc không quá n, mà không được dùng sẵn kết quả số chiều bằng n cộng một. Vì chưa biết số chiều, ta phải chứng minh cả hai điều: hệ sinh và độc lập tuyến tính.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Sinh: mọi $p=a_0+a_1X+\cdots+a_nX^n\in L(1,\dots,X^n)$.</span></div><div class="step"><b class="n">2</b><span>ĐLTT: $\sum a_kX^k=0\iff$ mọi $a_k=0$ (đồng nhất hệ số, Ch. 0 §3.1).</span></div>`,
            say: "Hệ sinh: một đa thức bất kỳ có dạng a không cộng a một X cộng đến a n X mũ n, đó chính là một tổ hợp tuyến tính của hệ. Độc lập: một đa thức bằng không khi và chỉ khi mọi hệ số bằng không, theo chương không, mục ba chấm một. Vậy hệ là cơ sở, và đếm ra n cộng một phần tử nên số chiều là n cộng một. Cùng cách này cho các ma trận E i j với không gian ma trận." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đếm số vector rồi khử ẩn", title: "Chỉ kiểm ĐLTT bằng hệ 2×2 (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đưa về ĐLTT nhờ $\dim\mathbb R^2=2$; lập hệ $x(a,b)+y(c,d)=O$, khử ẩn để được $(ad-bc)x=0$ và $(ad-bc)y=0$; rồi làm đủ <b>hai chiều</b>.</div>`,
            say: "Cách một, đếm số vector rồi khử ẩn. Em hãy dừng video và thử làm theo cách này trước. Đưa về độc lập nhờ số chiều bằng hai; lập hệ phương trình từ x nhân a, b cộng y nhân c, d bằng không; khử ẩn để ra a d trừ b c nhân x bằng không, và a d trừ b c nhân y bằng không. Rồi làm đủ cả hai chiều của khi và chỉ khi.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$\dim\mathbb R^2=2$, có đúng 2 vector ⇒ cơ sở $\iff$ ĐLTT (Mệnh đề 2.4).</span></div>$$x(a,b)+y(c,d)=(0,0)\iff\begin{cases}ax+cy=0&(1)\\bx+dy=0&(2)\end{cases}$$`,
            say: "Bước một: số chiều bằng hai, có đúng hai vector, nên cơ sở tương đương độc lập. Bước hai: lập hệ. Tọa độ thứ nhất cho a x cộng c y bằng không, phương trình một. Tọa độ thứ hai cho b x cộng d y bằng không, phương trình hai. Độc lập nghĩa là hệ này chỉ có nghiệm x bằng y bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$d\cdot(1)-c\cdot(2)$: $\ adx-bcx=0$</span></div>$$(ad-bc)\,x=0$$<div class="step"><b class="n">4</b><span>$a\cdot(2)-b\cdot(1)$: $\ ady-bcy=0$</span></div>$$(ad-bc)\,y=0$$`,
            say: "Bước ba, khử y: nhân phương trình một với d, nhân phương trình hai với c rồi trừ, số hạng c d y triệt tiêu, còn a d trừ b c nhân x bằng không. Bước bốn, khử x: nhân phương trình hai với a, nhân phương trình một với b rồi trừ, số hạng a b x triệt tiêu, còn a d trừ b c nhân y bằng không." },
          { html: R`<div class="box pf"><span class="lbl">Chiều (⇐)</span>$ad-bc\neq0$ ⇒ $x=0$, $y=0$ ⇒ hệ chỉ có nghiệm $0$ ⇒ ĐLTT ⇒ <b>cơ sở</b>.</div>`,
            say: "Chiều thứ nhất: nếu a d trừ b c khác không thì chia hai vế cho số đó, ta được x bằng không và y bằng không. Hệ chỉ có nghiệm không, nên hai vector độc lập, và theo bước một, chúng là cơ sở." },
          { html: R`<div class="box pf"><span class="lbl">Chiều (⇒) bằng phản đảo</span>Giả sử $ad-bc=0$: thử $(x,y)=(d,-b)$.<br>(1): $ad-cb=0$ ✔. (2): $bd-db=0$ ✔.</div><div class="callout">Nghiệm này khác $(0,0)$ khi $(b,d)\neq(0,0)$.</div>`,
            say: "Chiều thứ hai, làm bằng phản đảo: giả sử a d trừ b c bằng không, ta cần một nghiệm khác không của hệ. Thử x bằng d, y bằng trừ b. Phương trình một: a d trừ c b, bằng không theo giả thiết. Phương trình hai: b d trừ d b, bằng không. Cặp này khác cặp không miễn là b và d không đồng thời bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Phương án dự phòng</span>Nếu $b=d=0$: dùng $(c,-a)$ — (1) $ac-ca=0$; (2) $bc-da=0$.<br>Nếu cả $a=b=c=d=0$: dùng $(1,1)$.</div><div class="box sum"><span class="lbl">Kết luận</span>Cơ sở $\iff ad-bc\neq0$. ≈ 5 phút.</div>`,
            say: "Phương án dự phòng. Nếu b và d cùng bằng không thì dùng cặp c, trừ a: phương trình một cho a c trừ c a bằng không; phương trình hai cho b c trừ d a, mà b và d bằng không nên bằng không. Nếu cả bốn số a, b, c, d đều bằng không thì cặp một, một là nghiệm. Vậy luôn có nghiệm khác không, hai vector phụ thuộc. Kết luận: cơ sở khi và chỉ khi a d trừ b c khác không." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức", title: "Một dòng nhưng dùng kết quả tổng quát (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xếp $(a,b)$, $(c,d)$ thành <b>cột</b> của ma trận $2\times2$ và tính định thức.</div>`,
            say: "Cách hai, định thức. Em hãy dừng video và thử làm theo cách này trước. Xếp hai vector a, b và c, d thành hai cột của một ma trận hai nhân hai, rồi tính định thức. Sau đó đối chiếu với điều kiện của đề.", wait: 60 },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.5</span>$n$ vector của $K^n$ là cơ sở $\iff\det\neq0$.</div>$$\begin{vmatrix}a&c\\b&d\end{vmatrix}=ad-bc$$`,
            say: "Theo chương năm, mục một chấm năm: n vector trong K mũ n là cơ sở khi và chỉ khi định thức ma trận tọa độ khác không. Với n bằng hai, định thức bằng a nhân d trừ c nhân b, tức a d trừ b c. Vậy hai vector là cơ sở khi và chỉ khi a d trừ b c khác không." },
          { html: R`<div class="box warn"><span class="lbl">Khi nào dùng được?</span>Chứng minh <b>chính định lý</b> định thức ⇒ lập luận vòng. Còn bài vận dụng thì rất nhanh: $(1,2),(3,k)$: $k-6\neq0$.</div>`,
            say: "Cách này ngắn nhưng có điều kiện. Nếu đề bắt chứng minh chính công thức a d trừ b c khác không, thì viện dẫn định lý về định thức là lập luận vòng, vì định lý đó với n bằng hai chính là bài này. Nhưng khi bài là vận dụng, ví dụ hai vector một, hai và ba, k, thì một dòng: một nhân k trừ hai nhân ba, bằng k trừ sáu, khác không, tức k khác sáu." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Chứng minh trực tiếp hệ sinh", title: "Hệ sinh + ĐLTT, không cần biết số chiều (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $D=ad-bc\neq0$ và $(u,v)\in\mathbb R^2$ bất kỳ, giải hệ $x(a,b)+y(c,d)=(u,v)$ bằng công thức Cramer, rồi thử lại.</div>`,
            say: "Cách ba, chứng minh trực tiếp hệ sinh. Em hãy dừng video và thử làm theo cách này trước. Giả sử D bằng a d trừ b c khác không, lấy một vector u, v bất kỳ, giải hệ x nhân a, b cộng y nhân c, d bằng u, v bằng công thức Cramer, rồi thế ngược lại để thử. Đây là hướng thứ ba của dạng: hệ sinh cộng độc lập, không cần dùng số chiều.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ: $ax+cy=u$, $bx+dy=v$ có $\det=D\neq0$.</span></div>$$x=\frac{ud-cv}{D}$$$$y=\frac{av-bu}{D}$$`,
            say: "Hệ hai phương trình a x cộng c y bằng u và b x cộng d y bằng v có định thức hệ số là D, khác không. Theo quy tắc Cramer, chương năm mục bốn chấm hai: x bằng u d trừ c v, tất cả chia D. Còn y bằng a v trừ b u, tất cả chia D. Đây là hai công thức nghiệm." },
          { html: R`<div class="step"><b class="n">2</b><span>Tọa độ 1: $ax+cy=\dfrac{aud-acv+acv-bcu}{D}$</span></div>$$=\frac{u(ad-bc)}{D}=u\ \checkmark$$`,
            say: "Thử tọa độ thứ nhất. a nhân x cộng c nhân y bằng a u d trừ a c v, cộng a c v trừ b c u, tất cả chia D. Hai số hạng a c v triệt tiêu, còn u nhân a d trừ b c, chia D, bằng u. Đúng bằng tọa độ thứ nhất của vector cần biểu diễn." },
          { html: R`<div class="step"><b class="n">3</b><span>Tọa độ 2: $bx+dy=\dfrac{bud-bcv+adv-bdu}{D}$</span></div>$$=\frac{v(ad-bc)}{D}=v\ \checkmark$$`,
            say: "Thử tọa độ thứ hai. b nhân x cộng d nhân y bằng b u d trừ b c v, cộng a d v trừ b d u, tất cả chia D. Hai số hạng b u d triệt tiêu, còn v nhân a d trừ b c, chia D, bằng v. Vậy mọi vector u, v đều là tổ hợp tuyến tính của hai vector đã cho: đó là hệ sinh." },
          { html: R`<div class="box pf"><span class="lbl">ĐLTT</span>Với $(u,v)=(0,0)$: công thức cho $x=y=0$ — nghiệm <b>duy nhất</b> ⇒ ĐLTT. Hệ sinh $+$ ĐLTT ⇒ <b>cơ sở</b>.</div>`,
            say: "Độc lập tuyến tính: lấy u, v bằng không, không, công thức cho x bằng không và y bằng không, và nghiệm này duy nhất. Vậy hai vector độc lập. Hệ sinh cộng độc lập là cơ sở, theo đúng định nghĩa, và ta chưa hề dùng đến số chiều. Đó là điểm mạnh của cách ba: dùng được cả trong không gian mà em chưa biết số chiều." },
          { html: R`<div class="box warn"><span class="lbl">Chiều (⇒)</span>Cách này mới làm (⇐). Chiều (⇒): phản đảo như Cách 1 — $ad=bc$ ⇒ nghiệm khác $0$: $(d,-b)$, hoặc $(c,-a)$, hoặc $(1,1)$.</div>`,
            say: "Cách ba mới chứng minh một chiều, khi D khác không thì là cơ sở. Chiều ngược lại, nếu là cơ sở thì D khác không, làm bằng phản đảo giống cách một: nếu a d bằng b c thì chỉ ra nghiệm khác không của hệ thuần nhất là d, trừ b; hoặc c, trừ a; hoặc một, một khi cả bốn số bằng không. Cách ba mất khoảng bốn phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 đếm + khử ẩn</td><td>Ch. III §2.3</td><td>≈ 5 phút</td><td>🏆 bài chứng minh</td></tr><tr><td>2 định thức</td><td>Ch. V §1.5</td><td>≈ 1 phút</td><td>Bài vận dụng, $n\le3$</td></tr><tr><td>3 hệ sinh + ĐLTT</td><td>Ch. III §2.1 · Ch. V §4.2</td><td>≈ 4 phút</td><td>Chưa biết $\dim$</td></tr></table>`,
            say: "Bảng so sánh. Cách một, đếm rồi khử ẩn, khoảng năm phút, dùng kiến thức chương ba. Cách hai, định thức, khoảng một phút, dùng chương năm, rất nhanh cho bài vận dụng nhưng không dùng để chứng minh chính định lý. Cách ba, hệ sinh cộng độc lập, khoảng bốn phút, dùng khi chưa biết số chiều. Cách hai nhanh nhất về thời gian." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span>Bài chứng minh ⇒ <b>Cách 1</b>. Hệ số cụ thể ⇒ <b>Cách 2</b>.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>① <b>Đếm</b> trước. ② Đủ $n$ vector: định thức ($n\le3$), Gauss, hoặc <b>bậc</b> (đa thức). ③ Chưa biết $\dim$: hệ sinh + ĐLTT.</div>`,
            say: "Cho ví dụ mẫu này, vì là bài chứng minh nên cách một là bài làm chuẩn. Còn khi hệ có số cụ thể thì dùng định thức, cách hai, rất nhanh. Quy tắc chung cho dạng tám: luôn đếm số vector trước; đủ n vector thì chỉ kiểm độc lập, bằng định thức khi n nhỏ, bằng Gauss khi lớn hơn, hoặc bằng bậc nếu là đa thức; chưa biết số chiều thì chứng minh hệ sinh cộng độc lập." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>• Bậc đôi một khác nhau ⇒ ĐLTT ngay (Bài 20, 21).<br>• Ma trận tọa độ <b>tam giác</b>, đường chéo khác $0$ ⇒ cơ sở, khỏi tính.<br>• $\{(1,2),(3,4)\}$: $4-6=-2\neq0$ ⇒ cơ sở; $\{(2,4),(1,2)\}$: $4-4=0$ ⇒ không.</div>`,
            say: "Mẹo nhìn nhanh. Một: các đa thức có bậc đôi một khác nhau thì độc lập ngay, nhìn hạng tử bậc cao nhất, dùng ở bài hai mươi và hai mươi mốt. Hai: nếu ma trận tọa độ là ma trận tam giác với đường chéo khác không thì là cơ sở, khỏi tính định thức. Ba: thử lại công thức bằng số, như hai ví dụ một, hai; ba, bốn và hai, bốn; một, hai mà ta đã làm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• 4 vector trong $\mathbb R^3$ <b>không bao giờ</b> là cơ sở; 3 đa thức trong $\mathbb R_3[X]$ cũng không ($\dim=4$).<br>• Thiếu vector ⇒ có thể vẫn ĐLTT nhưng <b>không sinh</b>.<br>• Chỉ làm một chiều của “$\iff$”.</div>`,
            say: "Các bẫy hay gặp. Một: bốn vector trong R ba không bao giờ là cơ sở, ba đa thức trong không gian đa thức bậc không quá ba cũng không, vì số chiều là bốn. Hai: một hệ thiếu vector có thể vẫn độc lập tuyến tính, lý do không là cơ sở là không sinh ra cả không gian, đừng viết là phụ thuộc. Ba: bài khi và chỉ khi mà chỉ làm một chiều thì mất nửa điểm." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại</span>Chọn <b>một</b> cặp số cụ thể làm phản ví dụ, thế vào công thức vừa chứng minh, mất 20 giây. Nếu công thức cho kết luận trái với nhìn trực tiếp, bài làm sai.</div>`,
            say: "Cách thử lại trong khoảng hai mươi giây. Chọn một cặp số cụ thể, ví dụ hai vector tỉ lệ như hai, bốn và một, hai, rồi thế vào công thức vừa chứng minh. Nếu công thức nói là cơ sở trong khi nhìn thấy hai vector tỉ lệ nhau, tức bài làm sai, em quay lại kiểm từng bước ngay." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả ví dụ</span>$(a,b),(c,d)$ là cơ sở của $\mathbb R^2\iff ad-bc\neq0$.</div><div class="chips"><span class="chip c1">① đếm so với $\dim$</span><span class="chip c2">② đủ $n$: chỉ ĐLTT</span><span class="chip c3">③ chưa biết $\dim$: sinh + ĐLTT</span></div>`,
            say: "Tóm tắt dạng tám. Kết quả của ví dụ: hai vector a, b và c, d là cơ sở của R hai khi và chỉ khi a d trừ b c khác không. Quy trình ba bước: một, đếm số vector so với số chiều; hai, đủ n vector thì chỉ kiểm độc lập; ba, chưa biết số chiều thì chứng minh hệ sinh và độc lập." },
          { html: R`<div class="callout">🎯 Đề thi: đếm trước · định thức khi $n\le3$ · đa thức dùng <b>bậc</b> · bài “$\iff$” làm đủ hai chiều với nghiệm khác $0$ cụ thể.</div>`,
            say: "Chiến lược thi. Luôn đếm trước, vì nhiều bài loại ngay chỉ trong mười giây. Khi n nhỏ dùng định thức; gặp đa thức thì dùng bậc; bài chứng minh khi và chỉ khi thì làm đủ hai chiều và chỉ ra nghiệm khác không cụ thể. Em hãy tự viết lại quy trình ba bước và làm lại ví dụ bằng cách một mà không nhìn video." }
        ]}
      ]}
    ]
  };
})();
