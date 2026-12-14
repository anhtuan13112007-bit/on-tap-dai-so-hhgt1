/* Video giải bài — Chương 5, d7: Dạng 7 — ví dụ mẫu (khai triển theo dòng hoặc cột; định thức cấp 4) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d7"] = {
    id: "g-d7", title: "Dạng 7 — khai triển theo dòng hoặc cột, tạo thêm số 0, định thức cấp 4 (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 7</h3><div class="box q"><span class="lbl">Đề bài (Bài 1b)</span>Tính $$\begin{vmatrix}2&1&-1&2\\3&0&0&1\\2&1&2&0\\3&1&1&2\end{vmatrix}$$</div>`,
            say: "Chào em. Đây là video của dạng bảy, khai triển theo dòng hoặc cột. Ví dụ mẫu là ý b của bài một, một định thức cấp bốn. Dòng một là hai, một, trừ một, hai. Dòng hai là ba, không, không, một. Dòng ba là hai, một, hai, không. Dòng bốn là ba, một, một, hai. Yêu cầu: tính giá trị của định thức." },
          { html: R`<div class="chips"><span class="chip c1">Cấp 4 ⇒ <b>không có Sarrus</b></span><span class="chip c2">Dòng 2 $=(3,0,0,1)$: hai số 0</span><span class="chip c3">Cột 3: một số 0 (ô $(2,3)$)</span></div><div class="callout">Đếm số 0 của từng dòng, từng cột <b>trước khi chọn cách</b>: dòng 2 có 2 số 0 — đây là “dòng vàng”.</div>`,
            say: "Thầy gạch chân. Một: định thức cấp bốn, nên không dùng được Sarrus. Hai: nhìn từng dòng và từng cột để đếm số không. Dòng hai là ba, không, không, một, có đến hai số không. Đó là dòng vàng, dòng đáng khai triển nhất. Các dòng và cột khác có nhiều nhất là một số không. Việc đếm số không này chỉ mất năm giây và có thể tiết kiệm cho em vài phút." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — Khai triển theo dòng/cột</span><b>Khi nào:</b> có dòng/cột chứa nhiều số 0, hoặc định thức có tham số mà ta muốn giữ dạng tích.<br>① Chọn dòng/cột nhiều số 0 nhất (có thể <b>tạo thêm</b> số 0 bằng biến đổi 3).<br>② $\det A=\sum(-1)^{i+j}a_{ij}\det A_{ij}$, chỉ giữ $a_{ij}\neq0$.<br>③ Tính các định thức con (Sarrus hoặc khai triển tiếp).</div>`,
            say: "Nhận diện dạng bảy. Dạng này dùng khi có dòng hoặc cột chứa nhiều số không, hoặc khi định thức có tham số. Các bước chung. Một: chọn dòng hoặc cột có nhiều số không nhất, và nếu chưa đủ thì tạo thêm số không bằng biến đổi cộng bội. Hai: viết công thức khai triển, chỉ giữ các phần tử khác không. Ba: tính các định thức con, bằng Sarrus nếu cấp ba, hoặc khai triển tiếp." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khai triển dòng 2 — Ch. V §3.2</span><span class="chip c2">Cách 2: tạo thêm số 0 rồi khai triển — Ch. V §2.2, §3.2</span><span class="chip c3">Cách 3: đưa về tam giác — Ch. V §3.1, Ch. II</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: khai triển thẳng theo dòng hai, được hai định thức cấp ba. Cách hai: dùng biến đổi cộng bội cột ở mục hai chấm hai để tạo thêm một số không, rồi khai triển, chỉ còn một định thức cấp ba. Cách ba: khử Gauss đưa hẳn về dạng tam giác theo mục ba chấm một, dùng các phép biến đổi sơ cấp của chương hai." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận ra cách nhanh nhất</span>Cấp 4 + một dòng có <b>2 số 0</b> ⇒ thêm đúng <b>một</b> phép cộng cột để dòng đó chỉ còn <b>1</b> số khác 0 ⇒ chỉ tính <b>một</b> định thức cấp 3.<br>Cấp $\ge5$ hoặc ít số 0 ⇒ tam giác hóa.</div>`,
            say: "Dấu hiệu để chọn cách nhanh nhất. Nếu định thức cấp bốn có một dòng chứa hai số không, em chỉ cần thêm một phép cộng cột, để dòng ấy còn đúng một phần tử khác không. Khi đó khai triển chỉ còn một định thức cấp ba, thay vì hai. Còn khi cấp từ năm trở lên, hoặc ít số không, thì đưa về tam giác. Thầy sẽ chứng minh điều này bằng cách làm cả ba cách và so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Khai triển, Sarrus, biến đổi sơ cấp", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo dòng $i$</span>$$\det A=\sum_{j=1}^n(-1)^{i+j}\,a_{ij}\,\det A_{ij}$$$A_{ij}$: ma trận bỏ dòng $i$, cột $j$ (cấp $n-1$). Khai triển theo cột $j$ tương tự.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục ba chấm hai, công thức khai triển theo dòng. Định thức bằng tổng, theo j chạy từ một đến n, của trừ một mũ i cộng j, nhân phần tử a i j, nhân định thức con A i j. Định thức con A i j là định thức của ma trận còn lại sau khi bỏ dòng i và cột j, nên cấp của nó nhỏ hơn một. Khai triển theo cột cũng tương tự." },
          { html: R`<div class="box def"><span class="lbl">Dấu bàn cờ (cấp 4)</span>$$\begin{pmatrix}+&-&+&-\\-&+&-&+\\+&-&+&-\\-&+&-&+\end{pmatrix}$$Ô $(i,j)$ mang dấu $(-1)^{i+j}$: $+$ nếu $i+j$ chẵn. Ô $(2,1)$: $-$. Ô $(2,4)$: $+$.</div>`,
            say: "Lý thuyết thứ hai, dấu bàn cờ. Ô nào có tổng chỉ số dòng cộng cột là số chẵn thì mang dấu cộng, lẻ thì mang dấu trừ. Ô một một dấu cộng, rồi cộng trừ xen kẽ theo cả dòng lẫn cột. Với dòng hai của chúng ta: ô hai một có hai cộng một bằng ba, lẻ, nên dấu trừ. Ô hai bốn có hai cộng bốn bằng sáu, chẵn, nên dấu cộng. Em ghi nhớ hai dấu này." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V ví dụ 1.5a — Sarrus cho các định thức con cấp 3</span>$$\det=(a_{11}a_{22}a_{33}+a_{21}a_{32}a_{13}+a_{31}a_{12}a_{23})-(a_{13}a_{22}a_{31}+a_{23}a_{32}a_{11}+a_{33}a_{12}a_{21})$$</div>`,
            say: "Lý thuyết thứ ba, quy tắc Sarrus cho các định thức con cấp ba sinh ra khi khai triển. Ba tích chéo xuôi: a một một, a hai hai, a ba ba; a hai một, a ba hai, a một ba; a ba một, a một hai, a hai ba. Trừ đi ba tích chéo ngược: a một ba, a hai hai, a ba một; a hai ba, a ba hai, a một một; a ba ba, a một hai, a hai một. Em đã thấy kỹ ở video dạng hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 (biến đổi 3) — dùng cho Cách 2</span>Cộng vào một cột (dòng) một <b>bội của cột (dòng) khác</b>: <b>không đổi</b> định thức.<br>Ví dụ $C_1\to C_1-3C_4$: chỉ cột 1 thay đổi, định thức giữ nguyên.</div>`,
            say: "Lý thuyết thứ tư, chương năm, mục hai chấm hai, dùng cho cách hai. Cộng vào một cột một bội của cột khác thì định thức không đổi. Dòng cũng vậy. Ví dụ cột một thay bằng cột một trừ ba lần cột bốn: chỉ cột một bị thay, ba cột còn lại giữ nguyên, và định thức của ma trận mới đúng bằng định thức cũ. Đây là cách ta tạo thêm số không mà không làm sai giá trị." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.1 — tam giác hóa (Cách 3)</span>• Đổi chỗ hai dòng/cột: <b>đổi dấu</b>.<br>• $D_i\to D_i+\lambda D_k$: không đổi.<br>• Tam giác: $\det=(-1)^p\times$ tích đường chéo, $p$ = số lần đổi chỗ.</div>`,
            say: "Lý thuyết thứ năm, chương năm, mục ba chấm một, dùng cho cách ba, kết hợp với chương hai. Đổi chỗ hai dòng hoặc hai cột thì định thức đổi dấu. Cộng bội dòng khác thì không đổi. Khi đưa được về ma trận tam giác, định thức bằng trừ một mũ p nhân tích các phần tử trên đường chéo, trong đó p là số lần đã đổi chỗ. Em nhớ đếm số lần đổi chỗ." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khai triển dòng 2", title: "Hai định thức cấp 3 bằng Sarrus (≈ 3 phút)", scenes: [
        { title: "Khai triển rồi tính từng định thức con", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khai triển theo dòng 2 $(3,0,0,1)$. Viết dấu của $a_{21}$ và $a_{24}$, lập 2 định thức con cấp 3, tính từng cái bằng Sarrus.</div>`,
            say: "Cách một, khai triển theo dòng hai. Em hãy dừng video và thử làm theo cách này trước. Dòng hai là ba, không, không, một, nên chỉ có hai số hạng khác không. Em viết dấu bàn cờ của hai ô ấy, lập hai định thức con cấp ba bằng cách bỏ dòng hai và cột tương ứng, rồi tính từng định thức bằng Sarrus. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`$$\det=(-1)^{2+1}\cdot3\cdot\det A_{21}+(-1)^{2+4}\cdot1\cdot\det A_{24}$$<div class="callout">$a_{22}=a_{23}=0$ nên hai số hạng đó biến mất.</div>`,
            say: "Bước một, viết công thức khai triển theo dòng hai. Ô hai một có phần tử ba, dấu trừ một mũ hai cộng một, tức trừ một mũ ba, bằng trừ. Ô hai bốn có phần tử một, dấu trừ một mũ sáu, bằng cộng. Hai ô còn lại có phần tử không nên số hạng bằng không và biến mất. Còn lại hai định thức con A hai một và A hai bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>$A_{21}$: bỏ dòng 2, cột 1 $\Rightarrow$ $\begin{vmatrix}1&-1&2\\1&2&0\\1&1&2\end{vmatrix}$</span></div>`,
            say: "Bước hai, lập A hai một. Bỏ dòng hai và cột một, giữ lại các dòng một, ba, bốn và các cột hai, ba, bốn. Dòng một còn lại một, trừ một, hai. Dòng ba còn lại một, hai, không. Dòng bốn còn lại một, một, hai. Ta được định thức cấp ba này. Em kiểm tra từng dòng với đề để chắc không chép nhầm." },
          { html: R`<div class="step"><b class="n">3</b><span>3 tích xuôi: $1\cdot2\cdot2=4$; $\ 1\cdot1\cdot2=2$; $\ 1\cdot(-1)\cdot0=0$ ⇒ tổng $=6$</span></div>`,
            say: "Bước ba, Sarrus cho A hai một, ba tích xuôi. Tích thứ nhất: một nhân hai nhân hai, bằng bốn. Tích thứ hai: a hai một bằng một, a ba hai bằng một, a một ba bằng hai, tích bằng hai. Tích thứ ba: a ba một bằng một, a một hai bằng trừ một, a hai ba bằng không, tích bằng không. Tổng ba tích xuôi: bốn cộng hai cộng không, bằng sáu." },
          { html: R`<div class="step"><b class="n">4</b><span>3 tích ngược: $2\cdot2\cdot1=4$; $\ 0\cdot1\cdot1=0$; $\ 2\cdot(-1)\cdot1=-2$ ⇒ tổng $=2$</span></div>`,
            say: "Bước bốn, ba tích ngược. Tích thứ nhất: a một ba bằng hai, a hai hai bằng hai, a ba một bằng một, tích bằng bốn. Tích thứ hai: a hai ba bằng không, nên tích bằng không. Tích thứ ba: a ba ba bằng hai, a một hai bằng trừ một, a hai một bằng một, tích bằng trừ hai. Tổng ba tích ngược: bốn cộng không cộng trừ hai, bằng hai." },
          { html: R`$$\det A_{21}=6-2=4$$`,
            say: "Vậy định thức con A hai một bằng tổng xuôi trừ tổng ngược, bằng sáu trừ hai, bằng bốn. Ta ghi nhớ kết quả này, định thức con A hai một bằng bốn, và chuyển sang định thức con thứ hai, A hai bốn." },
          { html: R`<div class="step"><b class="n">5</b><span>$A_{24}$: bỏ dòng 2, cột 4 $\Rightarrow$ $\begin{vmatrix}2&1&-1\\2&1&2\\3&1&1\end{vmatrix}$</span></div>`,
            say: "Bước năm, lập A hai bốn. Bỏ dòng hai và cột bốn, giữ lại các dòng một, ba, bốn và các cột một, hai, ba. Dòng một còn lại hai, một, trừ một. Dòng ba còn lại hai, một, hai. Dòng bốn còn lại ba, một, một. Ta được định thức cấp ba như trên màn hình." },
          { html: R`<div class="step"><b class="n">6</b><span>3 tích xuôi: $2\cdot1\cdot1=2$; $\ 2\cdot1\cdot(-1)=-2$; $\ 3\cdot1\cdot2=6$ ⇒ tổng $=6$</span></div>`,
            say: "Bước sáu, Sarrus cho A hai bốn, ba tích xuôi. Tích thứ nhất: hai nhân một nhân một, bằng hai. Tích thứ hai: a hai một bằng hai, a ba hai bằng một, a một ba bằng trừ một, tích bằng trừ hai. Tích thứ ba: a ba một bằng ba, a một hai bằng một, a hai ba bằng hai, tích bằng sáu. Tổng: hai trừ hai cộng sáu, bằng sáu." },
          { html: R`<div class="step"><b class="n">7</b><span>3 tích ngược: $(-1)\cdot1\cdot3=-3$; $\ 2\cdot1\cdot2=4$; $\ 1\cdot1\cdot2=2$ ⇒ tổng $=3$</span></div>`,
            say: "Bước bảy, ba tích ngược. Tích thứ nhất: a một ba bằng trừ một, a hai hai bằng một, a ba một bằng ba, tích bằng trừ ba. Tích thứ hai: a hai ba bằng hai, a ba hai bằng một, a một một bằng hai, tích bằng bốn. Tích thứ ba: a ba ba bằng một, a một hai bằng một, a hai một bằng hai, tích bằng hai. Tổng: trừ ba cộng bốn cộng hai, bằng ba." },
          { html: R`$$\det A_{24}=6-3=3$$`,
            say: "Vậy định thức con A hai bốn bằng sáu trừ ba, bằng ba. Bây giờ ta đã có cả hai định thức con: A hai một bằng bốn và A hai bốn bằng ba. Việc còn lại chỉ là thay vào công thức khai triển ở bước một, nhớ lấy đúng dấu của từng ô." },
          { html: R`$$\det=-3\cdot4+1\cdot3=-12+3=-9$$<div class="callout">Cách 1 ≈ 3 phút — phải tính <b>hai</b> định thức cấp 3 (12 tích).</div>`,
            say: "Thay vào công thức khai triển. Số hạng đầu: dấu trừ, nhân ba, nhân bốn, bằng trừ mười hai. Số hạng sau: dấu cộng, nhân một, nhân ba, bằng ba. Tổng: trừ mười hai cộng ba, bằng trừ chín. Cách một mất khoảng ba phút, vì phải tính hai định thức cấp ba, tức mười hai tích. Ta tìm cách rút bớt một định thức." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tạo thêm số 0 rồi khai triển", title: "Chỉ còn một định thức cấp 3 — cách tối ưu (≈ 2 phút)", scenes: [
        { title: "Biến đổi C1 − 3C4 rồi khai triển", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm một phép cộng cột để dòng 2 chỉ còn <b>một</b> số khác 0. Gợi ý: cột 4 có $a_{24}=1$ và cột 1 có $a_{21}=3$.</div>`,
            say: "Cách hai, tạo thêm số không. Em hãy dừng video và thử làm theo cách này trước. Dòng hai là ba, không, không, một. Ta muốn đưa ba về không bằng cách trừ cho một bội của cột bốn, vì ô hai bốn bằng một. Em tìm xem phải trừ bao nhiêu lần cột bốn, tính cột một mới, rồi khai triển theo dòng hai, và tính định thức cấp ba còn lại.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Muốn $a_{21}=3\to0$: trừ $3\times a_{24}=3\times1$. Phép đổi: $C_1\to C_1-3C_4$.</span></div>`,
            say: "Bước một, chọn phép biến đổi. Ở dòng hai, phần tử cột một là ba, phần tử cột bốn là một. Để ba biến thành không, ta lấy cột một trừ ba lần cột bốn: ba trừ ba nhân một bằng không. Phép cộng bội cột này không làm đổi định thức, theo mục hai chấm hai. Chỉ có cột một thay đổi, các cột hai, ba, bốn giữ nguyên." },
          { html: R`<div class="step"><b class="n">2</b><span>Cột 1 cũ $(2,3,2,3)$, cột 4 $(2,1,0,2)$. Cột 1 mới $=(2-6,\ 3-3,\ 2-0,\ 3-6)$</span></div>`,
            say: "Bước hai, tính cột một mới từng phần tử. Cột một cũ là hai, ba, hai, ba. Cột bốn là hai, một, không, hai. Ba lần cột bốn là sáu, ba, không, sáu. Phần tử thứ nhất: hai trừ sáu, bằng trừ bốn. Phần tử thứ hai: ba trừ ba, bằng không. Phần tử thứ ba: hai trừ không, bằng hai. Phần tử thứ tư: ba trừ sáu, bằng trừ ba." },
          { html: R`$$\det=\begin{vmatrix}-4&1&-1&2\\0&0&0&1\\2&1&2&0\\-3&1&1&2\end{vmatrix}$$<div class="callout">Dòng 2 giờ là $(0,0,0,1)$ — chỉ còn <b>một</b> số khác 0.</div>`,
            say: "Ta được định thức mới bằng định thức cũ. Cột một là trừ bốn, không, hai, trừ ba. Ba cột còn lại giữ nguyên. Dòng hai bây giờ là không, không, không, một, chỉ còn đúng một phần tử khác không ở cột bốn. Em kiểm tra: ô hai một bằng không, đúng như mục tiêu." },
          { html: R`$$\det=(-1)^{2+4}\cdot1\cdot\begin{vmatrix}-4&1&-1\\2&1&2\\-3&1&1\end{vmatrix}$$<div class="callout">Ô $(2,4)$: dấu $+$. Chỉ <b>một</b> định thức cấp 3.</div>`,
            say: "Bước ba, khai triển theo dòng hai. Chỉ còn phần tử một ở ô hai bốn, dấu trừ một mũ sáu bằng cộng. Bỏ dòng hai và cột bốn, ta được định thức cấp ba gồm: dòng một là trừ bốn, một, trừ một; dòng hai là hai, một, hai; dòng ba là trừ ba, một, một. Chỉ còn một định thức cấp ba, thay vì hai như cách một." },
          { html: R`<div class="step"><b class="n">4</b><span>3 tích xuôi: $(-4)\cdot1\cdot1=-4$; $\ 2\cdot1\cdot(-1)=-2$; $\ (-3)\cdot1\cdot2=-6$ ⇒ $-12$</span></div>`,
            say: "Bước bốn, Sarrus, ba tích xuôi. Tích thứ nhất: trừ bốn nhân một nhân một, bằng trừ bốn. Tích thứ hai: a hai một bằng hai, a ba hai bằng một, a một ba bằng trừ một, tích bằng trừ hai. Tích thứ ba: a ba một bằng trừ ba, a một hai bằng một, a hai ba bằng hai, tích bằng trừ sáu. Tổng: trừ bốn trừ hai trừ sáu, bằng trừ mười hai." },
          { html: R`<div class="step"><b class="n">5</b><span>3 tích ngược: $(-1)\cdot1\cdot(-3)=3$; $\ 2\cdot1\cdot(-4)=-8$; $\ 1\cdot1\cdot2=2$ ⇒ $-3$</span></div>`,
            say: "Bước năm, ba tích ngược. Tích thứ nhất: a một ba bằng trừ một, a hai hai bằng một, a ba một bằng trừ ba, tích bằng ba. Tích thứ hai: a hai ba bằng hai, a ba hai bằng một, a một một bằng trừ bốn, tích bằng trừ tám. Tích thứ ba: a ba ba bằng một, a một hai bằng một, a hai một bằng hai, tích bằng hai. Tổng: ba trừ tám cộng hai, bằng trừ ba." },
          { html: R`$$\det=(-12)-(-3)=-12+3=-9$$<div class="callout">Cách 2 ≈ 2 phút — khớp Cách 1. Chỉ <b>6</b> tích thay vì 12.</div>`,
            say: "Kết luận: tổng xuôi trừ tổng ngược, trừ mười hai trừ, trừ ba, bằng trừ mười hai cộng ba, bằng trừ chín. Khớp với cách một. Cách hai mất khoảng hai phút, chỉ sáu tích thay vì mười hai, và ít phép tính hơn nên ít cơ hội sai hơn. Cái giá phải trả chỉ là một phép cộng cột, ba mươi giây." },
          { html: R`<div class="box warn"><span class="lbl">Biến thể: trừ dòng để cột 2 chỉ còn một số 1</span>$D_3\to D_3-D_1$, $D_4\to D_4-D_1$: cột 2 thành $(1,0,0,0)$. Khai triển theo cột 2: $a_{12}=1$, dấu $(-1)^{1+2}=-$.<br>$$\det=-\begin{vmatrix}3&0&1\\0&3&-2\\1&2&0\end{vmatrix}$$</div>`,
            say: "Đây là một biến thể cùng ý tưởng, dùng cột hai thay vì dòng hai. Cột hai là một, không, một, một. Trừ dòng một cho dòng ba và dòng bốn, cột hai thành một, không, không, không. Khai triển theo cột hai, chỉ còn phần tử ở ô một hai, dấu trừ. Định thức con cấp ba có các dòng ba, không, một; không, ba, trừ hai; một, hai, không." },
          { html: R`<div class="step"><b class="n">6</b><span>Sarrus: xuôi $0+0+0=0$; ngược $1\cdot3\cdot1+(-2)\cdot2\cdot3+0=3-12=-9$ ⇒ định thức con $=0-(-9)=9$</span></div>$$\det=-9$$`,
            say: "Tính định thức con bằng Sarrus. Ba tích xuôi đều bằng không, vì mỗi tích chứa một số không. Ba tích ngược: một nhân ba nhân một bằng ba; trừ hai nhân hai nhân ba bằng trừ mười hai; tích thứ ba bằng không. Tổng ngược bằng trừ chín. Định thức con bằng không trừ, trừ chín, bằng chín. Nhân với dấu trừ ở ngoài, được trừ chín. Cả hai biến thể đều ra trừ chín." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đưa về tam giác", title: "Khử Gauss cho cấp 4 (≈ 4 phút)", scenes: [
        { title: "Tạo trụ, khử từng cột", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đưa định thức về dạng tam giác trên. Gợi ý: đổi chỗ để có trụ $1$ ở góc trên trái (nhớ đổi dấu), rồi khử từng cột. Đếm số lần đổi chỗ.</div>`,
            say: "Cách ba, đưa hẳn về tam giác. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: ở góc trên trái đang là hai, ta muốn có trụ là một để khử không có phân số, nên hãy đổi chỗ hai cột. Nhớ mỗi lần đổi chỗ định thức đổi dấu, và đếm số lần đổi chỗ để lát nữa nhân dấu. Sau đó khử từng cột.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$C_1\leftrightarrow C_2$ (đổi dấu, $p=1$): cột 1 mới $(1,0,1,1)$</span></div>$$-\begin{vmatrix}1&2&-1&2\\0&3&0&1\\1&2&2&0\\1&3&1&2\end{vmatrix}$$`,
            say: "Bước một. Đổi chỗ cột một và cột hai. Cột hai ban đầu là một, không, một, một, nên bây giờ cột một có số một ở góc trên và cũng có số không ở dòng hai. Đổi chỗ hai cột làm định thức đổi dấu, nên ta ghi dấu trừ trước định thức. Số lần đổi chỗ p bằng một. Cột hai mới là cột một cũ: hai, ba, hai, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3\to D_3-D_1$: $(1,2,2,0)-(1,2,-1,2)=(0,0,3,-2)$</span></div>`,
            say: "Bước hai, khử cột một ở dòng ba. Dòng ba trừ dòng một. Phần tử đầu: một trừ một bằng không. Phần tử thứ hai: hai trừ hai bằng không. Phần tử thứ ba: hai trừ trừ một, bằng ba. Phần tử thứ tư: không trừ hai, bằng trừ hai. Dòng ba mới là không, không, ba, trừ hai. Phép này không làm đổi định thức." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_4\to D_4-D_1$: $(1,3,1,2)-(1,2,-1,2)=(0,1,2,0)$</span></div>$$-\begin{vmatrix}1&2&-1&2\\0&3&0&1\\0&0&3&-2\\0&1&2&0\end{vmatrix}$$`,
            say: "Bước ba, dòng bốn trừ dòng một. Phần tử đầu: một trừ một bằng không. Phần tử thứ hai: ba trừ hai bằng một. Phần tử thứ ba: một trừ trừ một, bằng hai. Phần tử thứ tư: hai trừ hai bằng không. Dòng bốn mới là không, một, hai, không. Cột một đã sạch dưới trụ. Định thức hiện giờ có dấu trừ ở ngoài, và bốn dòng như trên màn hình." },
          { html: R`<div class="step"><b class="n">4</b><span>Trụ thứ 2 ở dòng 2 là $3$ — dễ phân số. Đổi $D_2\leftrightarrow D_4$ (đổi dấu, $p=2$) để trụ $=1$.</span></div>$$+\begin{vmatrix}1&2&-1&2\\0&1&2&0\\0&0&3&-2\\0&3&0&1\end{vmatrix}$$`,
            say: "Bước bốn. Trụ thứ hai ở dòng hai là ba, nếu khử bằng ba sẽ xuất hiện phân số. Dòng bốn có số một ở cùng vị trí, nên ta đổi chỗ dòng hai và dòng bốn. Đổi chỗ lần nữa, định thức đổi dấu lần hai, dấu trừ thành dấu cộng, và p bằng hai. Dòng hai mới là không, một, hai, không; dòng bốn mới là không, ba, không, một." },
          { html: R`<div class="step"><b class="n">5</b><span>$D_4\to D_4-3D_2$: $(0,3,0,1)-3(0,1,2,0)=(0,0,-6,1)$</span></div>`,
            say: "Bước năm, khử cột hai ở dòng bốn. Dòng bốn trừ ba lần dòng hai. Ba lần dòng hai là không, ba, sáu, không. Phần tử đầu: không trừ không bằng không. Phần tử thứ hai: ba trừ ba bằng không. Phần tử thứ ba: không trừ sáu, bằng trừ sáu. Phần tử thứ tư: một trừ không bằng một. Dòng bốn mới là không, không, trừ sáu, một." },
          { html: R`<div class="step"><b class="n">6</b><span>$D_4\to D_4+2D_3$: $(0,0,-6,1)+2(0,0,3,-2)=(0,0,0,-3)$</span></div>$$\begin{vmatrix}1&2&-1&2\\0&1&2&0\\0&0&3&-2\\0&0&0&-3\end{vmatrix}$$`,
            say: "Bước sáu, khử cột ba ở dòng bốn. Dòng bốn cộng hai lần dòng ba. Hai lần dòng ba là không, không, sáu, trừ bốn. Phần tử thứ ba: trừ sáu cộng sáu, bằng không. Phần tử thứ tư: một cộng trừ bốn, bằng trừ ba. Dòng bốn mới là không, không, không, trừ ba. Ta được ma trận tam giác trên với đường chéo một, một, ba, trừ ba." },
          { html: R`$$\det=(-1)^{2}\cdot\big(1\cdot1\cdot3\cdot(-3)\big)=-9$$<div class="callout">Cách 3 ≈ 4 phút — khớp. $p=2$ lần đổi chỗ ⇒ dấu $+$.</div>`,
            say: "Kết luận. Định thức bằng trừ một mũ hai, nhân tích đường chéo. Tích đường chéo: một nhân một nhân ba nhân trừ ba, bằng trừ chín. Vì đã đổi chỗ hai lần nên hệ số dấu là cộng. Vậy định thức bằng trừ chín, khớp với hai cách trước. Cách ba mất khoảng bốn phút, dài nhất vì phải làm sáu phép biến đổi, nhưng ưu điểm là chắc chắn dùng được cho mọi cấp, kể cả cấp năm, cấp sáu." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Khai triển dòng 2</td><td>Ch. V §3.2</td><td>≈ 3 phút</td><td>Dòng có 2 số 0, muốn đơn giản</td></tr><tr><td>2. Tạo số 0 rồi khai triển</td><td>Ch. V §2.2, §3.2</td><td>≈ 2 phút</td><td>Cấp 4, một dòng 2 số 0</td></tr><tr><td>3. Tam giác hóa</td><td>Ch. V §3.1, Ch. II</td><td>≈ 4 phút</td><td>Cấp $\ge5$ hoặc ít số 0</td></tr></table>`,
            say: "Bảng so sánh. Cách một khai triển thẳng theo dòng hai, khoảng ba phút, hai định thức cấp ba. Cách hai tạo thêm số không rồi khai triển, khoảng hai phút, chỉ một định thức cấp ba. Cách ba tam giác hóa, khoảng bốn phút, phù hợp khi cấp từ năm trở lên hoặc ít số không. Chênh lệch giữa cách hai và cách ba là gấp đôi thời gian, và càng chênh khi bài khó hơn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2.</b> Dòng 2 đã có 2 số 0 ⇒ thêm đúng một phép $C_1-3C_4$ để còn 1 số khác 0 ⇒ chỉ tính <b>một</b> định thức cấp 3 bằng Sarrus: ≈ 2 phút, đáp số $-9$.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách hai. Dòng hai đã có hai số không, chỉ cần thêm một phép cột một trừ ba lần cột bốn là dòng đó còn một phần tử khác không. Khi đó chỉ tính một định thức cấp ba bằng Sarrus. Tổng cộng khoảng hai phút, đáp số trừ chín. Cách một ra cùng đáp số nhưng thêm một định thức cấp ba, tốn thêm một phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Đếm số 0 của từng dòng/cột (5 giây).<br>② Cấp 4 có dòng/cột nhiều số 0 ⇒ <b>tạo thêm số 0</b> để còn đúng 1 phần tử ⇒ khai triển.<br>③ Cấp $\ge5$, hoặc rải rác không có dòng nào nhiều 0 ⇒ tam giác hóa.<br>④ Có tham số cần kết quả dạng tích ⇒ khai triển để giữ nhân tử.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: đếm số không của từng dòng và cột, mất năm giây. Hai: cấp bốn có dòng hoặc cột nhiều số không thì tạo thêm số không cho còn đúng một phần tử, rồi khai triển. Ba: từ cấp năm trở lên, hoặc số không rải rác, thì tam giác hóa. Bốn: nếu định thức có tham số và em cần kết quả dưới dạng tích, thì ưu tiên khai triển để giữ lại các nhân tử." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Dấu bàn cờ</span>$\begin{pmatrix}+&-&+&-\\-&+&-&+\end{pmatrix}$ — ô $(2,1)$ mang dấu $-$, ô $(2,4)$ mang dấu $+$. Hai ô cùng dòng 2 mà <b>trái dấu nhau</b>: nếu em thấy hai số hạng cùng dấu thì đã nhầm.</div>`,
            say: "Mẹo thứ nhất, dấu bàn cờ. Dòng hai bắt đầu bằng dấu trừ rồi cộng, trừ, cộng. Ô hai một mang dấu trừ, ô hai bốn mang dấu cộng. Hai ô này cách nhau ba cột, nên trái dấu. Nếu em thấy hai số hạng khai triển có cùng dấu thì chắc chắn đã nhầm dấu ở đâu đó. Em kiểm tra ngay bằng cách đếm tổng chỉ số dòng cộng cột của từng ô." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại: hai cách khác nhau cùng ra $-9$</span>Khai triển dòng 2 ($-12+3$) và tạo số 0 ($-12-(-3)$): cả hai cho $-9$.<br>Hoặc khai triển theo <b>cột 3</b> (có một số 0 ở ô $(2,3)$) để kiểm.</div>`,
            say: "Mẹo thứ hai, thử lại bằng hai cách khác nhau. Khai triển dòng hai cho trừ mười hai cộng ba. Tạo số không cho trừ mười hai trừ, trừ ba. Cả hai đều ra trừ chín. Nếu em còn thời gian, khai triển thêm theo cột ba, cột ba có một số không, em sẽ ra cùng một đáp số. Hai cách khác nhau cùng cho một kết quả thì xác suất sai gần như bằng không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: chẵn – lẻ</span>Đổi mọi phần tử sang số dư khi chia 2: $\begin{pmatrix}0&1&1&0\\1&0&0&1\\0&1&0&0\\1&1&1&0\end{pmatrix}$ có $\det\equiv1\pmod2$ ⇒ định thức phải là <b>số lẻ</b>. $-9$ lẻ ✔</div>`,
            say: "Mẹo thứ ba, thử tính chẵn lẻ. Thay mỗi phần tử bằng số dư khi chia cho hai. Ta được ma trận chỉ gồm không và một như trên màn hình. Định thức của ma trận này theo modulo hai bằng một, nên định thức thật phải là số lẻ. Trừ chín là số lẻ, không bị loại. Mẹo này bắt rất nhanh các lỗi cộng trừ lệch một, nhưng không bắt được lỗi lệch hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — quên đổi dấu khi đổi chỗ</span>Mỗi lần đổi chỗ hai cột (dòng) phải đổi dấu định thức. Đếm $p$ và ghi $(-1)^p$ ngay <b>trước định thức</b>, đừng để đến cuối mới nhớ.</div>`,
            say: "Bẫy thứ nhất, quên đổi dấu khi đổi chỗ. Mỗi lần đổi chỗ hai cột hoặc hai dòng phải đổi dấu định thức. Cách chắc ăn là viết dấu trừ một mũ p ngay trước định thức mỗi khi đổi chỗ, đừng để đến cuối mới nhớ. Ở cách ba của chúng ta, em đổi chỗ hai lần nên dấu cuối là cộng; nếu quên một lần là ra đáp số dương chín, sai ngay." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — đổi cột thay vì cộng bội</span>$C_1\to C_1-3C_4$ <b>giữ nguyên</b> định thức vì cột $C_4$ giữ nguyên. Nhưng $C_1\to3C_1-C_4$ là <b>nhân</b> cột 1 với 3 — định thức nhân 3, phải chia lại.</div>`,
            say: "Bẫy thứ hai, nhầm phép cộng bội với phép nhân. Cột một thay bằng cột một trừ ba lần cột bốn thì không đổi định thức, vì cột một vẫn có hệ số một. Nhưng nếu em viết ba lần cột một trừ cột bốn, thì cột một đã bị nhân với ba, định thức bị nhân ba, và em phải chia lại. Luôn để hệ số một cho chính cột đang được thay." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — chép sai định thức con</span>Khi bỏ dòng 2 và cột $j$: chép lại <b>đúng thứ tự</b> các dòng, cột còn lại; quên một phần tử là sai cả bài. Sau khi chép, đếm: định thức con phải có $3\times3=9$ số.</div>`,
            say: "Bẫy thứ ba, chép sai định thức con. Khi bỏ dòng hai và cột j, em phải chép lại các dòng và cột còn lại đúng thứ tự. Quên một phần tử hoặc chép lộn một cột là sai cả bài, dù cách làm đúng. Cách phòng: sau khi chép xong, đếm xem định thức con cấp ba có đủ chín số không, và đối chiếu từng dòng với đề, như thầy đã làm ở bước hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 7", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$\begin{vmatrix}2&1&-1&2\\3&0&0&1\\2&1&2&0\\3&1&1&2\end{vmatrix}=-9$$</div><div class="callout">Khai triển dòng 2: $-3\cdot4+1\cdot3$ · Tạo số 0: $+\begin{vmatrix}-4&1&-1\\2&1&2\\-3&1&1\end{vmatrix}$ · Tam giác: $(-1)^2\cdot(1\cdot1\cdot3\cdot(-3))$ — cùng $-9$.</div>`,
            say: "Tóm tắt dạng bảy. Đáp số của ví dụ: định thức bằng trừ chín. Khai triển dòng hai cho trừ ba nhân bốn, cộng một nhân ba. Tạo thêm số không cho đúng một định thức cấp ba bằng trừ chín. Tam giác hóa cho trừ một mũ hai nhân một nhân một nhân ba nhân trừ ba. Ba cách cùng ra trừ chín." },
          { html: R`<div class="callout">🎯 Đề thi cấp 4: ① đếm số 0 ② <b>tạo thêm số 0</b> để dòng/cột còn 1 phần tử ③ khai triển, mỗi định thức con cấp 3 dùng Sarrus, ghi rõ dấu $(-1)^{i+j}$ ④ thử lại bằng cách khác hoặc chẵn-lẻ. Cấp $\ge5$ ⇒ tam giác hóa.</div>`,
            say: "Chiến lược thi cấp bốn. Một: đếm số không. Hai: tạo thêm số không để dòng hoặc cột còn đúng một phần tử khác không. Ba: khai triển, mỗi định thức con cấp ba tính bằng Sarrus, ghi rõ dấu trừ một mũ i cộng j. Bốn: thử lại bằng một cách khác hoặc bằng tính chẵn lẻ. Từ cấp năm trở lên thì tam giác hóa. Video bài một sẽ gộp cả ý a và ý b, để em ôn lại quy tắc chọn cách theo cấp định thức." }
        ]}
      ]}
    ]
  };
})();
