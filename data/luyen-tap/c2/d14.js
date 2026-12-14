/* Video giải bài — Chương 2, d14: Dạng 14 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d14"] = {
    id: "g-d14", title: "Dạng 14 — nội suy đa thức và xác định hằng số: mỗi điều kiện là một phương trình tuyến tính", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của Dạng 14", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 14 — Ứng dụng: nội suy đa thức, xác định hằng số</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Tìm đa thức bậc $\le2$ qua các điểm $(0,1)$, $(1,3)$, $(2,7)$.</div>`,
            say: "Chào em. Đây là video về dạng mười bốn của chương hai: ứng dụng của hệ phương trình tuyến tính vào nội suy đa thức và xác định hằng số. Ví dụ mẫu rất ngắn: tìm đa thức bậc nhỏ hơn hoặc bằng hai, đi qua ba điểm: không, một; một, ba; hai, bảy. Nhưng video này dạy cả dạng bài, tức là dạy em nhận ra và giải mọi bài cùng kiểu, không chỉ bài này." },
          { html: R`<div class="callout">Video này trả lời 3 câu hỏi:<br>① <b>Nhận ra</b> dạng này ở những đề nào?<br>② Mọi bài thuộc dạng đều quy về <b>một việc</b> gì?<br>③ Có <b>mấy cách</b>, cách nào <b>nhanh nhất</b> khi thi?</div><div class="chips"><span class="chip c1">Ví dụ mẫu: nội suy</span><span class="chip c2">Bài 31, 32, 33: cùng dạng</span></div>`,
            say: "Video này trả lời ba câu hỏi. Một: nhìn đề, làm sao nhận ra bài thuộc dạng mười bốn. Hai: tại sao mọi bài của dạng đều quy về một việc duy nhất là giải hệ phương trình tuyến tính. Ba: có mấy cách, cách nào nhanh nhất khi đi thi. Các Bài ba mươi mốt, ba mươi hai, ba mươi ba của giáo trình đều thuộc dạng này, mỗi bài có video riêng. Ở đây thầy tập trung vào cách nghĩ chung." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 14: nhìn đề đoán cách", scenes: [
        { title: "Ba kiểu đề và một ý tưởng chung", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Kiểu đề</b></td><td><b>Ví dụ</b></td></tr><tr><td>A. Đa thức qua điểm</td><td>$P(x_i)=y_i$</td></tr><tr><td>B. Đa thức + đạo hàm</td><td>$p(0)=2,\ p'(1)=10$</td></tr><tr><td>C. Hàm $c_1e^{\lambda_1x}+\cdots$</td><td>$f(0)=3,\ f'(0)=7$</td></tr></table>`,
            say: "Dạng mười bốn có ba kiểu đề thường gặp. Kiểu A: tìm đa thức đi qua các điểm cho trước, tức cho giá trị P của x i bằng y i. Kiểu B: tìm đa thức thỏa các điều kiện về giá trị và cả đạo hàm, ví dụ p của không bằng hai, p phẩy của một bằng mười. Kiểu C: xác định các hằng số c i của hàm có dạng tổng các c i nhân e mũ lambda i x, biết giá trị và đạo hàm tại một điểm." },
          { html: R`<div class="box def"><span class="lbl">Ý tưởng chung của cả dạng</span>Hệ số chưa biết = <b>ẩn</b>. Mỗi điều kiện (giá trị, đạo hàm) = <b>một phương trình tuyến tính</b> theo các ẩn đó ⇒ giải hệ bằng khử Gauss (Ch. II §3.1, §3.5).</div>`,
            say: "Ý tưởng chung của cả dạng, em ghi nhớ. Các hệ số chưa biết của đa thức, hoặc các hằng số c i, chính là ẩn. Mỗi điều kiện đề cho, dù là giá trị hay đạo hàm, đều cho một phương trình bậc nhất theo các ẩn đó. Vì đa thức và hàm mũ đều tuyến tính theo hệ số. Vậy mọi bài của dạng đều quy về giải một hệ phương trình tuyến tính, bằng khử Gauss, chương hai mục ba chấm một và ba chấm năm." },
          { html: R`<div class="box def"><span class="lbl">Các bước chung</span>① Đặt các hệ số chưa biết làm ẩn.<br>② Mỗi điều kiện ⇒ một phương trình tuyến tính.<br>③ Giải hệ bằng khử Gauss; <b>thử lại</b> các điều kiện.</div><div class="chips"><span class="chip c1">Cách 1: lập hệ — Ch. II §3.5</span><span class="chip c2">Cách 2: Lagrange — ngoài sách</span><span class="chip c3">Cách 3: sai phân — ngoài sách</span></div>`,
            say: "Ba bước chung, đúng như giáo trình. Một: đặt các hệ số chưa biết làm ẩn. Hai: mỗi điều kiện cho một phương trình tuyến tính. Ba: giải hệ bằng khử Gauss và thử lại các điều kiện. Với kiểu A, tức nội suy qua điểm, ngoài cách lập hệ còn hai cách nữa nằm ngoài giáo trình: đa thức Lagrange và sai phân Newton. Thầy sẽ làm cả ba cách cho ví dụ mẫu, rồi so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho ba cách", scenes: [
        { title: "Vì sao bậc ≤ n cần đúng n + 1 điều kiện", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.1 — hệ tuyến tính</span>Đa thức bậc $\le n$: $P=a_0+a_1X+\dots+a_nX^n$ có <b>$n+1$ hệ số</b>. Điều kiện $P(x_i)=y_i$ là phương trình tuyến tính theo $a_0,\dots,a_n$ vì $x_i$ là số cho trước.</div><div class="callout">$n+1$ điều kiện, $n+1$ ẩn ⇒ hệ vuông. Ví dụ mẫu: bậc $\le2$ ⇒ <b>3 ẩn</b>, 3 điểm ⇒ <b>3 phương trình</b>.</div>`,
            say: "Lý thuyết thứ nhất. Đa thức bậc nhỏ hơn hoặc bằng n có đúng n cộng một hệ số, từ a không đến a n. Điều kiện P của x i bằng y i là phương trình bậc nhất theo các hệ số, vì x i là số đã cho. Muốn hệ vuông, tức là đúng một nghiệm, ta cần n cộng một điều kiện. Ví dụ mẫu: bậc nhỏ hơn hoặc bằng hai, ba hệ số, ba điểm, nên được ba phương trình ba ẩn." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 · Bài 31 — nội suy duy nhất</span>Nếu $x_0,\dots,x_n$ <b>đôi một khác nhau</b> thì có <b>duy nhất</b> $P$ bậc $\le n$ với $P(x_i)=y_i$ (ma trận hệ số là ma trận Vandermonde, $\det=\prod_{i\lt j}(x_j-x_i)\neq0$).</div>`,
            say: "Lý thuyết thứ hai, chương năm mục bốn chấm hai, và Bài ba mươi mốt. Nếu các hoành độ x không, x một, đến x n đôi một khác nhau, thì tồn tại duy nhất đa thức bậc nhỏ hơn hoặc bằng n thỏa mãn mọi điều kiện. Lý do là ma trận hệ số của hệ có dạng Vandermonde, định thức bằng tích các hiệu x j trừ x i, khác không. Nhờ đó em chắc chắn đáp số là duy nhất, và các cách khác nhau phải cho cùng một đa thức." }
        ]},
        { title: "Công cụ cho Cách 2 và Cách 3", kind: "concept", steps: [
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — Lagrange</span>$P(X)=\displaystyle\sum_i y_i\,L_i(X)$, $\ L_i(X)=\prod_{j\neq i}\dfrac{X-x_j}{x_i-x_j}$.</div><div class="callout">$L_i(x_i)=1$ và $L_i(x_j)=0$ với $j\neq i$ ⇒ $P(x_i)=y_i$ <b>tự động</b>.</div>`,
            say: "Công cụ cho cách hai, ngoài giáo trình, thầy ghi rõ. Đa thức Lagrange: P của X bằng tổng của y i nhân L i của X, trong đó L i là tích, với j khác i, của X trừ x j chia x i trừ x j. Tính chất đẹp: L i tại x i bằng một, còn L i tại các điểm khác bằng không. Nhờ vậy P tại x i bằng y i tự động đúng, không cần giải hệ." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — sai phân (Newton)</span>Với $x=0,1,2,\dots$ và $y_0,y_1,y_2,\dots$: sai phân $\Delta y_k=y_{k+1}-y_k$, $\ \Delta^2y_0=\Delta y_1-\Delta y_0$.$$P(X)=y_0+\Delta y_0\cdot X+\frac{\Delta^2y_0}{2}X(X-1)+\cdots$$</div>`,
            say: "Công cụ cho cách ba, cũng ngoài giáo trình. Khi các hoành độ cách đều nhau, ví dụ không, một, hai, ta lập bảng sai phân. Sai phân bậc một là hiệu hai giá trị liên tiếp, sai phân bậc hai là hiệu hai sai phân bậc một. Rồi đa thức bằng y không, cộng sai phân bậc một nhân X, cộng sai phân bậc hai chia hai nhân X nhân X trừ một, và cứ thế. Đây là công thức Newton, rất nhanh khi điểm cách đều." }
        ]}
      ]},

      /* ================= BA KIỂU ĐỀ — MINH HỌA NGẮN ================= */
      { sec: "Minh họa nhanh kiểu B và C", title: "Cùng một ý tưởng cho đạo hàm và hàm mũ", scenes: [
        { title: "Kiểu B và C chỉ khác ở chỗ tính phương trình", kind: "concept", steps: [
          { html: R`<b>Kiểu B</b> — Tìm $p=ax^2+bx+c$ với $p(0)=1$, $p'(0)=2$, $p(1)=6$.<div class="callout">$p'(x)=2ax+b$<br>$p(0)=c=1$; $p'(0)=b=2$<br>$p(1)=a+b+c=6\Rightarrow a=3$</div>$p(x)=3x^2+2x+1$.`,
            say: "Minh họa ngắn kiểu B, thầy lấy một ví dụ riêng để em thấy ý tưởng. Tìm p của x bằng a x bình phương cộng b x cộng c, biết p của không bằng một, p phẩy của không bằng hai, p của một bằng sáu. Đạo hàm p phẩy bằng hai a x cộng b. Tại không, p của không bằng c bằng một, p phẩy của không bằng b bằng hai. Tại một, a cộng b cộng c bằng sáu, nên a bằng ba. Đa thức là ba x bình phương cộng hai x cộng một. Điều kiện đạo hàm vẫn tuyến tính theo hệ số." },
          { html: R`<b>Kiểu C</b> — Tìm $c_1,c_2$ để $f=c_1e^{x}+c_2e^{2x}$ có $f(0)=3$, $f'(0)=5$.<div class="callout">$f(0)=c_1+c_2=3$<br>$f'(0)=c_1+2c_2=5$ (vì $(e^{kx})'=ke^{kx}$)</div>Trừ: $c_2=2$, $c_1=1$.`,
            say: "Minh họa ngắn kiểu C. Tìm c một và c hai để f bằng c một e mũ x cộng c hai e mũ hai x, có f của không bằng ba, f phẩy của không bằng năm. Tại x bằng không, e mũ không bằng một, nên f của không bằng c một cộng c hai bằng ba. Đạo hàm của e mũ k x là k nhân e mũ k x, tại không bằng k, nên f phẩy của không bằng c một cộng hai c hai bằng năm. Trừ hai phương trình, c hai bằng hai, c một bằng một." },
          { html: R`<div class="callout">Cả A, B, C: <b>ẩn</b> = hệ số, <b>mỗi điều kiện</b> = một phương trình bậc nhất, rồi khử Gauss. Từ giờ thầy giải kỹ <b>kiểu A</b> — ví dụ mẫu — bằng ba cách.</div>`,
            say: "Tóm lại, ba kiểu A, B, C giống nhau ở ý tưởng: ẩn là hệ số, mỗi điều kiện là một phương trình bậc nhất, rồi khử Gauss. Điểm khác nhau chỉ là cách tính vế trái của phương trình: giá trị đa thức, giá trị đạo hàm, hay giá trị của hàm mũ. Từ đây thầy giải thật chậm ví dụ mẫu thuộc kiểu A bằng ba cách. Các kiểu B và C có video riêng ở Bài ba mươi hai và ba mươi ba." }
        ]}
      ]},

      /* ================= BƯỚC 0 ================= */
      { sec: "Bước 0 — Đặt ẩn", title: "Chọn dạng của đa thức và đếm ẩn", scenes: [
        { title: "Đặt P và đếm số ẩn", kind: "practice", steps: [
          { html: R`Bậc $\le2$ ⇒ $P=a+bX+cX^2$ (<b>3 ẩn</b> $a,b,c$).<div class="callout">3 điểm: $(0,1)$, $(1,3)$, $(2,7)$ ⇒ <b>3 phương trình</b>.</div><div class="box warn"><span class="lbl">Lưu ý</span>“Bậc $\le2$” cho phép $c=0$ — <b>đừng</b> giả định bậc đúng bằng $2$.</div>`,
            say: "Bước không. Đề nói bậc nhỏ hơn hoặc bằng hai, nên đặt P bằng a cộng b X cộng c X bình phương, có ba ẩn a, b, c. Có ba điểm nên có ba phương trình, hệ vuông. Em lưu ý chữ nhỏ hơn hoặc bằng: nó cho phép c bằng không, tức đa thức có thể là bậc nhất hoặc hằng. Đừng tự giả định bậc đúng bằng hai, nếu không có thể bỏ sót nghiệm." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Lập hệ theo các hệ số (≈ 3 phút)", title: "Điểm x = 0 cho ngay hệ số tự do", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Thay từng điểm vào $P=a+bX+cX^2$ để lập 3 phương trình, giải bằng khử Gauss. Chú ý điểm $x=0$ cho ngay một ẩn.</div>`,
            say: "Cách một, cách thầy khuyên dùng. Em hãy dừng video và thử làm: thay từng điểm vào P bằng a cộng b X cộng c X bình phương để lập ba phương trình, rồi giải. Chú ý điểm có hoành độ không sẽ cho ngay một ẩn, tiết kiệm công sức. Em thử làm rồi xem thầy giải.", wait: 90 },
          { html: R`Điểm $(0,1)$: $P(0)=a+b\cdot0+c\cdot0=a$.$$a=1$$`,
            say: "Thay điểm thứ nhất, X bằng không, P bằng một. P của không bằng a cộng b nhân không cộng c nhân không, bằng a. Vậy a bằng một. Em thấy điểm có hoành độ không rất có lợi: nó cho ngay hệ số tự do mà không cần giải gì cả." },
          { html: R`Điểm $(1,3)$: $P(1)=a+b+c=3$. Thế $a=1$:$$b+c=2$$`,
            say: "Thay điểm thứ hai, X bằng một, P bằng ba. P của một bằng a cộng b cộng c, bằng ba. Thế a bằng một vào, chuyển sang vế phải: b cộng c bằng hai. Đây là phương trình thứ nhất của hệ hai ẩn còn lại." },
          { html: R`Điểm $(2,7)$: $P(2)=a+2b+4c=7$. Thế $a=1$:$$2b+4c=6\ \Rightarrow\ b+2c=3$$`,
            say: "Thay điểm thứ ba, X bằng hai, P bằng bảy. P của hai bằng a cộng hai b cộng bốn c, vì hai bình phương bằng bốn. Thế a bằng một, hai b cộng bốn c bằng sáu. Chia cả hai vế cho hai, ta được b cộng hai c bằng ba. Đây là phương trình thứ hai của hệ hai ẩn." },
          { html: R`Hệ $\begin{cases}b+c=2\\b+2c=3\end{cases}$. Trừ vế theo vế:$$(b+2c)-(b+c)=3-2\ \Rightarrow\ c=1$$ rồi $b=2-c=1$.`,
            say: "Giải hệ hai ẩn. Lấy phương trình dưới trừ phương trình trên: b cộng hai c trừ b cộng c, bằng ba trừ hai. Vế trái là c, vế phải là một. Vậy c bằng một. Thế vào phương trình đầu, b bằng hai trừ c, bằng hai trừ một, bằng một. Vậy a bằng một, b bằng một, c bằng một." },
          { html: R`$$P(X)=X^2+X+1$$<div class="callout">Thử: $P(0)=1$ ✔, $P(1)=3$ ✔, $P(2)=4+2+1=7$ ✔.</div>`,
            say: "Đáp số: P của X bằng X bình phương cộng X cộng một. Thử lại cả ba điểm. P của không bằng một, đúng. P của một bằng một cộng một cộng một, bằng ba, đúng. P của hai bằng bốn cộng hai cộng một, bằng bảy, đúng. Cách này mất khoảng ba phút, và dùng lại được cho mọi kiểu đề, kể cả điều kiện đạo hàm." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đa thức Lagrange, ngoài giáo trình (≈ 4 phút)", title: "Không giải hệ: viết thẳng P rồi khai triển", scenes: [
        { title: "Lập ba đa thức L", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Với các nút $x_0=0$, $x_1=1$, $x_2=2$, viết $L_0,L_1,L_2$ rồi $P=1\cdot L_0+3\cdot L_1+7\cdot L_2$ và khai triển.</div>`,
            say: "Cách hai, ngoài giáo trình. Em hãy dừng video và thử làm: với các nút không, một, hai, viết ba đa thức L không, L một, L hai theo công thức Lagrange, rồi P bằng một nhân L không, cộng ba nhân L một, cộng bảy nhân L hai, và khai triển. Chú ý mẫu số là tích các hiệu hoành độ, rất dễ nhầm dấu.", wait: 90 },
          { html: R`$L_0$ (nút $0$, bỏ nút $1,2$):$$L_0=\frac{(X-1)(X-2)}{(0-1)(0-2)}=\frac{(X-1)(X-2)}{2}$$<div class="callout">Mẫu: $(-1)(-2)=2$.</div>`,
            say: "Đa thức L không, ứng với nút không, ta bỏ nút không và lấy hai nút còn lại. Tử số là X trừ một nhân X trừ hai. Mẫu số là giá trị của tử số tại nút không: không trừ một nhân không trừ hai, bằng trừ một nhân trừ hai, bằng hai. Vậy L không bằng X trừ một nhân X trừ hai, chia hai. Tại X bằng không, L không bằng một, tại X bằng một hoặc hai thì bằng không." },
          { html: R`$L_1$ (nút $1$) và $L_2$ (nút $2$):$$L_1=\frac{X(X-2)}{(1-0)(1-2)}=-X(X-2)$$$$L_2=\frac{X(X-1)}{(2-0)(2-1)}=\frac{X(X-1)}{2}$$`,
            say: "Đa thức L một, ứng với nút một: tử số là X nhân X trừ hai. Mẫu số là một trừ không nhân một trừ hai, bằng một nhân trừ một, bằng trừ một. Vậy L một bằng trừ X nhân X trừ hai. Đa thức L hai, ứng với nút hai: tử số là X nhân X trừ một. Mẫu số là hai trừ không nhân hai trừ một, bằng hai nhân một, bằng hai. Vậy L hai bằng X nhân X trừ một, chia hai." },
          { html: R`$$P=1\cdot\frac{(X-1)(X-2)}2+3\cdot\big(-X(X-2)\big)+7\cdot\frac{X(X-1)}2$$`,
            say: "Ghép lại theo công thức: P bằng y không nhân L không, cộng y một nhân L một, cộng y hai nhân L hai. Giá trị y là một, ba, bảy. Vậy P bằng một nhân X trừ một nhân X trừ hai chia hai, cộng ba nhân trừ X nhân X trừ hai, cộng bảy nhân X nhân X trừ một chia hai. Đây đã là đáp số, nhưng đề thường yêu cầu khai triển." },
          { html: R`Khai triển từng số hạng:<div class="callout">$\tfrac12(X^2-3X+2)=\tfrac12X^2-\tfrac32X+1$<br>$-3X(X-2)=-3X^2+6X$<br>$\tfrac72X(X-1)=\tfrac72X^2-\tfrac72X$</div>`,
            say: "Khai triển từng số hạng. Số hạng thứ nhất: một nửa nhân X bình phương trừ ba X cộng hai, bằng một nửa X bình phương trừ ba phần hai X cộng một. Số hạng thứ hai: trừ ba X bình phương cộng sáu X. Số hạng thứ ba: bảy phần hai X bình phương trừ bảy phần hai X. Giờ ta cộng các hệ số cùng bậc." },
          { html: R`$X^2$: $\tfrac12-3+\tfrac72=1$; $\ X$: $-\tfrac32+6-\tfrac72=1$; hằng: $1$.$$P(X)=X^2+X+1$$<div class="callout">Trùng Cách 1 ✔ (nhờ tính duy nhất).</div>`,
            say: "Cộng hệ số của X bình phương: một nửa trừ ba cộng bảy phần hai, bằng bốn trừ ba, bằng một. Hệ số của X: trừ ba phần hai cộng sáu trừ bảy phần hai, bằng sáu trừ năm, bằng một. Hằng số: một. Vậy P bằng X bình phương cộng X cộng một, trùng hoàn toàn với cách một, điều này đúng nhờ tính duy nhất của đa thức nội suy. Cách này chậm hơn vì phải khai triển và cộng phân số." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Sai phân Newton, ngoài giáo trình (≈ 2 phút)", title: "Điểm cách đều: bảng sai phân là xong", scenes: [
        { title: "Lập bảng sai phân", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Các hoành độ $0,1,2$ cách đều. Lập bảng sai phân của $1,3,7$ rồi viết $P$ theo công thức Newton.</div>`,
            say: "Cách ba, ngoài giáo trình, nhanh nhất khi điểm cách đều. Các hoành độ không, một, hai cách đều nhau một đơn vị. Em hãy dừng video và thử làm: lập bảng sai phân của dãy một, ba, bảy, rồi viết đa thức theo công thức Newton. Em thử khoảng một phút thôi, vì cách này rất ngắn.", wait: 60 },
          { html: R`Giá trị: $1,\ 3,\ 7$.<div class="callout">Sai phân bậc 1: $3-1=2$; $\ 7-3=4$<br>Sai phân bậc 2: $4-2=2$</div>Lấy số đầu của mỗi hàng: $y_0=1$, $\Delta y_0=2$, $\Delta^2y_0=2$.`,
            say: "Lập bảng. Dãy giá trị là một, ba, bảy. Sai phân bậc một: ba trừ một bằng hai, bảy trừ ba bằng bốn. Sai phân bậc hai là hiệu hai số vừa tìm: bốn trừ hai bằng hai. Rồi lấy số đầu tiên của mỗi hàng: y không bằng một, sai phân bậc một đầu tiên bằng hai, sai phân bậc hai đầu tiên bằng hai. Ba con số này là toàn bộ dữ liệu cần dùng." },
          { html: R`$$P(X)=1+2X+\frac22X(X-1)=1+2X+X^2-X$$$$P(X)=X^2+X+1$$<div class="callout">Trùng Cách 1, 2 ✔</div>`,
            say: "Viết công thức Newton. P bằng y không, cộng sai phân bậc một nhân X, cộng sai phân bậc hai chia hai nhân X nhân X trừ một. Thay số: một, cộng hai X, cộng hai chia hai nhân X nhân X trừ một. Khai triển, X bình phương trừ X, cộng hai X, cộng một, bằng X bình phương cộng X cộng một. Trùng hai cách trước. Cách này mất chưa đến hai phút." },
          { html: R`<div class="box sum"><span class="lbl">Vì sao đúng?</span>Tại $X=0$: chỉ số hạng đầu còn $\Rightarrow P(0)=y_0$. Tại $X=1$: $1+2\cdot1=3$ ✔. Tại $X=2$: $1+4+\tfrac22\cdot2\cdot1=7$ ✔.</div><div class="callout">Điều kiện dùng: hoành độ <b>cách đều</b> (bước $1$, bắt đầu từ $0$). Bước khác: đổi biến $X\to\dfrac{X-x_0}{h}$.</div>`,
            say: "Vì sao công thức đúng? Thử ngay. Tại X bằng không, chỉ còn số hạng đầu, bằng y không bằng một. Tại X bằng một, một cộng hai nhân một bằng ba, đúng. Tại X bằng hai, một cộng bốn, cộng hai chia hai nhân hai nhân một, bằng một cộng bốn cộng hai, bằng bảy, đúng. Điều kiện dùng cách này là hoành độ cách đều. Nếu bước khác một, em đổi biến, lấy X trừ x không chia bước h." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Lập hệ</td><td>Ch. II §3.5</td><td>≈ 3 phút</td></tr><tr><td>2. Lagrange</td><td>ngoài sách</td><td>≈ 4 phút</td></tr><tr><td>3. Sai phân</td><td>ngoài sách</td><td>≈ 2 phút</td></tr></table>`,
            say: "Bảng so sánh ba cách cho ví dụ mẫu. Cách một, lập hệ, chương hai mục ba chấm năm, khoảng ba phút. Cách hai, Lagrange, ngoài giáo trình, khoảng bốn phút vì khai triển phân số. Cách ba, sai phân, ngoài giáo trình, khoảng hai phút, nhanh nhất nhưng chỉ dùng được khi các điểm cách đều." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho dạng này</span>Có điểm $x=0$ (cho ngay hệ số tự do) ⇒ <b>Cách 1</b>. Điểm <b>cách đều</b> ⇒ Cách 3 rất nhanh, dùng để tìm hoặc để kiểm. Đề hỏi <b>tồn tại – duy nhất</b> ⇒ Lagrange / Vandermonde (Bài 31).</div>`,
            say: "Cho dạng này. Nếu có điểm hoành độ không, dùng cách một, vì nó cho ngay hệ số tự do. Nếu các điểm cách đều, cách ba rất nhanh, em dùng để tìm đáp số hoặc để kiểm tra. Nếu đề yêu cầu chứng minh tồn tại và duy nhất, em dùng Lagrange hoặc ma trận Vandermonde, như ở Bài ba mươi mốt. Còn nếu có điều kiện đạo hàm hoặc hàm mũ, chỉ có cách một dùng được." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① Đếm: <b>số điều kiện = số ẩn</b>.<br>② Có đạo hàm / hàm mũ ⇒ chỉ <b>Cách 1</b> (lập hệ).<br>③ Chỉ giá trị tại điểm ⇒ cân nhắc Lagrange (nhìn thẳng ra $P$) hoặc sai phân.<br>④ Luôn <b>thử lại</b> từng điều kiện.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: đếm số điều kiện và số ẩn phải bằng nhau. Hai: có điều kiện đạo hàm hoặc hàm mũ thì chỉ cách một, lập hệ, là cách chung nhất. Ba: nếu đề chỉ cho giá trị tại các điểm thì có thể dùng Lagrange hoặc sai phân. Bốn: luôn thử lại từng điều kiện của đề vào đáp số, mất vài chục giây." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại tại mọi điểm</span>$P=X^2+X+1$: $P(1)=3$ ✔, $P(2)=7$ ✔. Một điểm sai ⇒ sai cả bài.</div><div class="callout">Mẹo (điểm cách đều bước $1$): đa thức bậc $\le n$ có <b>hệ số cao nhất $=\Delta^ny_0/n!$</b>. Ở đây $2/2!=1$ ✔.</div>`,
            say: "Mẹo thứ nhất: thử lại tại mọi điểm đề cho. Với P bằng X bình phương cộng X cộng một, P của một bằng ba, P của hai bằng bảy, đúng. Chỉ cần một điểm sai thì cả bài sai. Mẹo thêm, khi các điểm cách đều bước một: hệ số cao nhất của đa thức bậc n bằng sai phân bậc n chia n giai thừa, ở bài này là hai chia hai giai thừa, bằng một, đúng với hệ số của X bình phương." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Đạo hàm và hàm mũ vẫn tuyến tính</span>$p(x)=ax^3+\dots$ ⇒ $p'(x)=3ax^2+\dots$: điều kiện $p'(x_0)=\dots$ cho phương trình bậc nhất theo $a,b,c,d$. Với $e^{kx}$: tại $x=0$, giá trị $=1$, đạo hàm $=k$.</div>`,
            say: "Mẹo thứ hai: điều kiện đạo hàm vẫn là phương trình bậc nhất theo hệ số. Em đạo hàm đa thức trước, rồi thay điểm vào. Với hàm mũ e mũ k x, tại x bằng không giá trị bằng một, đạo hàm bằng k, đạo hàm cấp hai bằng k bình phương. Các số này lập thành các hàng của hệ rất đẹp." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Chọn điểm làm gốc</span>Nếu có điểm $x=x_0$ đẹp: đặt $P=a+b(X-x_0)+c(X-x_0)^2$ ⇒ $P(x_0)=a$ cho ngay, hệ gần như tam giác.</div>`,
            say: "Mẹo thứ ba: chọn điểm làm gốc. Nếu không có điểm hoành độ không nhưng có một điểm hoành độ đẹp, ví dụ x không, em đặt P bằng a cộng b nhân X trừ x không, cộng c nhân X trừ x không bình phương. Khi đó P của x không bằng a ngay, và hệ gần như dạng tam giác, giải rất nhanh. Cuối cùng khai triển nếu đề yêu cầu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Thiếu ẩn: đa thức bậc $\le n$ cần <b>$n+1$ ẩn</b>.<br>② Giả định bậc đúng $=n$.<br>③ Sai dấu ở mẫu Lagrange $(x_i-x_j)$.<br>④ Dùng sai phân khi điểm <b>không cách đều</b>.<br>⑤ Quên thử lại.</div>`,
            say: "Các bẫy hay gặp. Một: thiếu ẩn, đa thức bậc nhỏ hơn hoặc bằng n cần n cộng một ẩn, chứ không phải n. Hai: giả định bậc đúng bằng n. Ba: sai dấu ở mẫu số Lagrange, nhớ tính x i trừ x j chứ không phải x j trừ x i. Bốn: dùng công thức sai phân khi các điểm không cách đều. Năm: quên thử lại. Cả năm lỗi đều rất hay xảy ra khi làm vội." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 14", scenes: [
        { title: "Tóm tắt đáp số và chiến lược", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Bước</b></td><td><b>Kết quả</b></td></tr><tr><td>Ẩn</td><td>$P=a+bX+cX^2$</td></tr><tr><td>Hệ</td><td>$a=1$, $b+c=2$, $b+2c=3$</td></tr><tr><td>Nghiệm</td><td>$a=b=c=1$</td></tr></table><div class="callout">$P(X)=X^2+X+1$ — Lagrange, sai phân đều cho cùng kết quả.</div>`,
            say: "Tóm tắt đáp số ví dụ mẫu của dạng mười bốn. Đặt P bằng a cộng b X cộng c X bình phương. Ba điểm cho a bằng một, b cộng c bằng hai, b cộng hai c bằng ba. Nghiệm: a bằng b bằng c bằng một. Đa thức là X bình phương cộng X cộng một. Cả ba cách, lập hệ, Lagrange, sai phân, đều cho cùng một đa thức, vì đa thức nội suy là duy nhất." },
          { html: R`<div class="callout">🎯 Đề thi: <b>đặt hệ số làm ẩn</b> → <b>mỗi điều kiện một phương trình bậc nhất</b> → khử Gauss → <b>thử lại mọi điều kiện</b>. Điểm cách đều thì kiểm bằng sai phân. Đề hỏi “chứng minh tồn tại duy nhất” ⇒ xem Bài 31.</div>`,
            say: "Chiến lược thi cho cả dạng. Đặt các hệ số làm ẩn. Mỗi điều kiện đề cho, giá trị hay đạo hàm, thành một phương trình bậc nhất. Khử Gauss để giải hệ. Cuối cùng thử lại mọi điều kiện. Nếu các điểm cách đều, em kiểm nhanh bằng bảng sai phân. Nếu đề yêu cầu chứng minh tồn tại và duy nhất, em xem video Bài ba mươi mốt. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
