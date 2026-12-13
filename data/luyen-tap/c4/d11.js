/* Video giải bài — Chương 4, d11: Dạng 11 — ví dụ mẫu (hệ phương trình: Kronecker–Capelli, cấu trúc nghiệm x0 + S0) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d11"] = {
    id: "g-d11", title: "Dạng 11 — Hệ phương trình: Kronecker–Capelli và cấu trúc nghiệm x0 + S0", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ mẫu — Dạng 11</span>Mô tả tập nghiệm của hệ$$\begin{cases}x_1+x_2+x_3=3\\x_1-x_2+3x_3=1\end{cases}$$</div>`,
            say: "Chào em. Hôm nay thầy cùng em học dạng bài số mười một của chương bốn: hệ phương trình tuyến tính, định lý Kronecker Capelli và cấu trúc nghiệm x không cộng S không. Ví dụ mẫu: mô tả tập nghiệm của hệ gồm hai phương trình. Phương trình một: x một cộng x hai cộng x ba bằng ba. Phương trình hai: x một trừ x hai cộng ba x ba bằng một. Mình đi thật chậm nhé." },
          { html: R`<div class="chips"><span class="chip c1">2 phương trình ($m=2$)</span><span class="chip c2">3 ẩn ($n=3$)</span><span class="chip c3">vế phải $b=(3,1)\neq O$</span></div><div class="callout">Hệ có <b>ít phương trình hơn ẩn</b>, vế phải khác không. Linh cảm: <b>vô số nghiệm</b>, và nghiệm là một “đường thẳng” trong $\mathbb R^3$.</div>`,
            say: "Thầy gạch chân dữ kiện. Hệ có hai phương trình, ba ẩn, tức là ít phương trình hơn ẩn. Vế phải là ba và một, không phải toàn số không, nên đây là hệ không thuần nhất. Linh cảm ban đầu: hệ này có vô số nghiệm, và trong không gian R ba, tập nghiệm giống một đường thẳng. Nhưng đi thi phải có lập luận, không chỉ linh cảm." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>① Dạng 11 có <b>ba kiểu kết cục</b> (vô nghiệm / duy nhất / vô số).<br>② Giải ví dụ bằng <b>ba cách</b>: Gauss (Ch. IV, II) · tích có hướng (Ch. I) · Cramer (Ch. V).<br>③ Cách nào <b>nhanh nhất</b> khi thi?</div>`,
            say: "Mục tiêu của video. Một: em nhận ra dạng này có ba kiểu kết cục, vô nghiệm, nghiệm duy nhất, hoặc vô số nghiệm. Hai: thầy giải ví dụ bằng ba cách. Cách một dùng khử Gauss và định lý Kronecker Capelli. Cách hai dùng hình học, tích có hướng của chương một. Cách ba dùng quy tắc Cramer của chương năm. Ba: so sánh để em biết đi thi nên chọn cách nào." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra dạng 11 trong 5 giây", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dấu hiệu nhận ra Dạng 11</span>Đề cho hệ $Ax=b$ rồi hỏi: <b>“có nghiệm không?”</b>, “số chiều tập nghiệm”, “mô tả / viết nghiệm dưới dạng nghiệm riêng + không gian nghiệm thuần nhất”, hay “tập nghiệm là phẳng mấy chiều?”.</div>`,
            say: "Làm sao nhận ra dạng này? Đề cho một hệ phương trình tuyến tính, viết gọn là A x bằng b. Rồi đề hỏi một trong các câu sau: hệ có nghiệm không, tập nghiệm có số chiều bằng bao nhiêu, hãy mô tả tập nghiệm, hay viết nghiệm dưới dạng một nghiệm riêng cộng không gian nghiệm thuần nhất. Thấy các cụm từ đó em biết ngay đây là dạng mười một." },
          { html: R`<table class="mini"><tr><td><b>Điều kiện</b></td><td><b>Kết luận</b></td></tr><tr><td>$\operatorname{rank}A\lt\operatorname{rank}(A\ b)$</td><td>vô nghiệm</td></tr><tr><td>$\operatorname{rank}A=\operatorname{rank}(A\ b)=n$</td><td>nghiệm duy nhất</td></tr><tr><td>$\operatorname{rank}A=\operatorname{rank}(A\ b)\lt n$</td><td>vô số, $(n-\operatorname{rank}A)$ chiều</td></tr></table>`,
            say: "Đây là bảng biện luận, em nên thuộc lòng. Nếu hạng của A nhỏ hơn hạng của ma trận mở rộng thì hệ vô nghiệm. Nếu hai hạng bằng nhau và bằng số ẩn n thì nghiệm duy nhất. Nếu hai hạng bằng nhau nhưng nhỏ hơn n thì vô số nghiệm, và số chiều của tập nghiệm bằng n trừ hạng của A. Ví dụ của mình rơi vào dòng thứ ba, vì hạng sẽ bằng hai còn n bằng ba." },
          { html: R`<table class="mini"><tr><td><b>Cách 1</b></td><td>Gauss + Kronecker–Capelli</td><td>Ch. IV §1.4, Ch. II</td></tr><tr><td><b>Cách 2</b></td><td>Giao hai mặt phẳng (tích có hướng)</td><td>Ch. I</td></tr><tr><td><b>Cách 3</b></td><td>Cramer cho nghiệm riêng</td><td>Ch. V</td></tr></table>`,
            say: "Vậy bài này có ba cách. Cách một: khử Gauss ma trận mở rộng, so sánh hai hạng, đọc nghiệm. Cách hai: hình học. Mỗi phương trình là một mặt phẳng, hai mặt phẳng cắt nhau theo đường thẳng, hướng của đường thẳng là tích có hướng của hai pháp tuyến, kiến thức chương một. Cách ba: dùng quy tắc Cramer của chương năm để tìm nhanh nghiệm riêng. Thầy sẽ làm lần lượt từng cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ lý thuyết cho cả ba cách", scenes: [
        { title: "Kronecker–Capelli và cấu trúc nghiệm", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, 1.4 — Kronecker–Capelli</span>$Ax=b$ có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A\ b)$.</div><div class="box pf"><span class="lbl">Vì sao</span>$Ax=x_1a_1+\cdots+x_na_n=b$ có nghiệm $\iff b\in L(a_1,\dots,a_n)\iff$ thêm cột $b$ không làm tăng hạng.</div>`,
            say: "Lý thuyết thứ nhất, chương bốn mục một chấm bốn: định lý Kronecker Capelli. Hệ A x bằng b có nghiệm khi và chỉ khi hạng của A bằng hạng của ma trận mở rộng. Vì sao? Vì A x chính là x một nhân cột a một, cộng, cộng, x n nhân cột a n. Hệ có nghiệm nghĩa là b là tổ hợp tuyến tính của các cột của A. Khi đó thêm cột b vào thì hạng không tăng." },
          { html: R`<div class="box thm"><span class="lbl">Cấu trúc tập nghiệm</span>$S_0=\{x:Ax=0\}=\operatorname{Ker}L_A$, $\ \dim S_0=n-\operatorname{rank}A$.<br>Nếu $Ax_0=b$ thì $$S_b=x_0+S_0$$ là một <b>phẳng</b> $(n-\operatorname{rank}A)$ chiều.</div>`,
            say: "Lý thuyết thứ hai: cấu trúc tập nghiệm. Gọi S không là tập nghiệm của hệ thuần nhất, tức là nhân của L A. Theo định lý số chiều, S không có số chiều là n trừ hạng của A. Nếu x không, viết là x với chỉ số không, là một nghiệm riêng, nghĩa là A nhân x không cho đúng kết quả b, thì tập nghiệm S b bằng x không cộng S không. Đó là một phẳng, có cùng số chiều với S không, và song song với S không." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao $S_b=x_0+S_0$</span>$Ax=b\iff Ax-Ax_0=b-b=0\iff A(x-x_0)=0\iff x-x_0\in S_0$.</div><div class="callout">Nghiệm tổng quát = <b>một</b> nghiệm riêng + <b>mọi</b> nghiệm thuần nhất.</div>`,
            say: "Chứng minh rất ngắn. Vì x không là nghiệm riêng nên A nhân x không đúng bằng b. Vậy A x bằng b khi và chỉ khi A x trừ A nhân x không bằng b trừ b, tức là bằng không. Nghĩa là A nhân, mở ngoặc, x trừ x không, bằng không. Điều đó nghĩa là x trừ x không thuộc S không. Nói cách khác, mọi nghiệm đều bằng nghiệm riêng cộng một nghiệm thuần nhất. Em nhớ câu: nghiệm tổng quát bằng một nghiệm riêng cộng mọi nghiệm thuần nhất." }
        ]},
        { title: "Gauss, tích có hướng, Cramer", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II — Khử Gauss</span>Ba phép biến đổi sơ cấp trên dòng (đổi chỗ · nhân một dòng với số khác 0 · cộng bội của dòng này vào dòng khác) <b>không đổi tập nghiệm</b>. Dạng bậc thang: $\operatorname{rank}$ = số dòng khác 0.</div><div class="callout">Các cột <b>không có trụ</b> ứng với <b>ẩn tự do</b>.</div>`,
            say: "Ba kiến thức nền cho ba cách. Thứ nhất, chương hai: khử Gauss. Ba phép biến đổi sơ cấp trên dòng là đổi chỗ hai dòng, nhân một dòng với số khác không, và cộng bội của dòng này vào dòng khác. Chúng không làm đổi tập nghiệm. Khi ma trận ở dạng bậc thang, hạng bằng số dòng khác không. Cột nào không có phần tử trụ thì ẩn tương ứng là ẩn tự do." },
          { html: R`<div class="box def"><span class="lbl">Ch. I — Giao hai mặt phẳng</span>$a_1x_1+a_2x_2+a_3x_3=b$ là mặt phẳng, pháp tuyến $n=(a_1,a_2,a_3)$. Hai pháp tuyến <b>không cùng phương</b> ⇒ hai mặt phẳng cắt nhau theo đường thẳng có chỉ phương $n_1\times n_2$.</div>`,
            say: "Thứ hai, chương một: hình học. Một phương trình bậc nhất ba ẩn là một mặt phẳng trong R ba, với vectơ pháp tuyến n gồm các hệ số của x. Nếu hai pháp tuyến không cùng phương thì hai mặt phẳng cắt nhau theo một đường thẳng. Đường thẳng này vuông góc với cả hai pháp tuyến, nên vectơ chỉ phương của nó chính là tích có hướng n một nhân có hướng n hai." },
          { html: R`<div class="box def"><span class="lbl">Ch. I — Tích có hướng</span>$$u\times v=\big(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1\big)$$</div><div class="box thm"><span class="lbl">Ch. V — Cramer</span>Hệ $2\times2$ có $\Delta\neq0$: $x_1=\dfrac{\Delta_1}{\Delta}$, $x_2=\dfrac{\Delta_2}{\Delta}$ ($\Delta_i$: thay cột $i$ bằng vế phải).</div>`,
            say: "Công thức tích có hướng: tọa độ thứ nhất là u hai v ba trừ u ba v hai. Tọa độ thứ hai là u ba v một trừ u một v ba. Tọa độ thứ ba là u một v hai trừ u hai v một. Thứ ba, chương năm: quy tắc Cramer. Hệ hai phương trình hai ẩn có định thức hệ số Delta khác không thì x một bằng Delta một chia Delta, x hai bằng Delta hai chia Delta. Delta i là định thức khi thay cột thứ i bằng cột vế phải." }
        ]}
      ]},

      /* ================= BA KIỂU HỆ ================= */
      { sec: "Ba kiểu hệ", title: "Ví dụ nhanh cho từng kiểu kết cục", scenes: [
        { title: "Vô nghiệm, duy nhất, vô số nghiệm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước</span>Tính hạng của $A$ và $(A\ b)$ rồi kết luận cho hai hệ nhỏ:<br>(a) $\begin{cases}x+y=1\\x+y=2\end{cases}$ &nbsp; (b) $\begin{cases}x+y=3\\x-y=1\end{cases}$</div>`,
            say: "Trước khi giải ví dụ chính, em dừng video một phút và thử với hai hệ nhỏ này. Hệ a: x cộng y bằng một, x cộng y bằng hai. Hệ b: x cộng y bằng ba, x trừ y bằng một. Hãy tính hạng của A và hạng của ma trận mở rộng, rồi dùng bảng biện luận để kết luận. Hai hệ này rơi vào hai kiểu khác nhau. Mình đợi một phút.", wait: 60 },
          { html: R`<div class="step"><b class="n">a</b><span>Hệ (a): hai dòng hệ số giống nhau, vế phải khác nhau.</span></div>$$\operatorname{rank}A=1,\qquad\operatorname{rank}(A\ b)=2$$<div class="box bad"><span class="lbl">Kết luận</span>$1\lt2$ ⇒ <b>vô nghiệm</b> (hai đường thẳng song song).</div>`,
            say: "Hệ a. Hai dòng hệ số giống hệt nhau, một, một, nên ma trận A chỉ có hạng một. Nhưng ma trận mở rộng có hai dòng một, một, một và một, một, hai. Hai dòng này không tỉ lệ vì vế phải khác nhau, nên hạng bằng hai. Hạng của A là một nhỏ hơn hạng mở rộng là hai, nên hệ vô nghiệm. Hình học: hai đường thẳng song song, không có điểm chung." },
          { html: R`<div class="step"><b class="n">b</b><span>Hệ (b): cộng hai phương trình: $2x=4$ ⇒ $x=2$, $y=1$.</span></div>$$\operatorname{rank}A=\operatorname{rank}(A\ b)=2=n$$<div class="box ok"><span class="lbl">Kết luận</span>Nghiệm <b>duy nhất</b> $(2,1)$ (hai đường thẳng cắt nhau).</div>`,
            say: "Hệ b. Hai dòng một, một và một, trừ một không tỉ lệ, nên hạng của A bằng hai. Ma trận mở rộng chỉ có hai dòng nên hạng không thể vượt quá hai, vậy cũng bằng hai. Hạng bằng hai bằng số ẩn, nên nghiệm duy nhất. Cộng hai phương trình được hai x bằng bốn, x bằng hai, rồi y bằng một. Hai đường thẳng cắt nhau tại một điểm hai, một." },
          { html: R`<div class="box sum"><span class="lbl">Ví dụ chính thuộc kiểu thứ ba</span>2 phương trình, 3 ẩn, các dòng không tỉ lệ ⇒ $\operatorname{rank}A=\operatorname{rank}(A\ b)=2\lt3$ ⇒ <b>vô số nghiệm</b>, tập nghiệm có $3-2=1$ chiều.</div><div class="callout">Mẹo: $\operatorname{rank}A=m$ (số dòng) ⇒ luôn có nghiệm, vì $\operatorname{rank}(A\ b)\le m$.</div>`,
            say: "Còn ví dụ chính của chúng ta thuộc kiểu thứ ba. Hai phương trình, ba ẩn, hai dòng hệ số một, một, một và một, trừ một, ba không tỉ lệ, nên hạng của A bằng hai. Một mẹo hay: nếu hạng của A bằng số dòng m thì hạng mở rộng không thể lớn hơn m, nên hai hạng bằng nhau, hệ chắc chắn có nghiệm. Ở đây hạng hai nhỏ hơn ba, nên vô số nghiệm, mỗi tập nghiệm có ba trừ hai bằng một chiều." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gauss + Kronecker–Capelli", title: "Khử Gauss ma trận mở rộng, đọc hạng, viết $x_0+S_0$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 1</span>Khử Gauss $(A\mid b)$, so sánh hai hạng, rồi viết nghiệm tổng quát. Gợi ý: cho ẩn tự do bằng 0 để có nghiệm riêng.</div>`,
            say: "Cách một: khử Gauss và định lý Kronecker Capelli. Em hãy dừng video và thử làm theo cách này trước. Khử Gauss ma trận mở rộng, so sánh hai hạng, rồi viết tập nghiệm dưới dạng x không cộng S không. Gợi ý: cho ẩn tự do bằng không để có nghiệm riêng. Em cho mình hai phút. Xong thì bấm tiếp để thầy cùng em đối chiếu từng bước.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Viết ma trận mở rộng: mỗi phương trình một dòng, cột cuối là vế phải.</span></div>$$(A\mid b)=\left(\begin{array}{rrr|r}1&1&1&3\\1&-1&3&1\end{array}\right)$$`,
            say: "Bước một: viết ma trận mở rộng A gạch đứng b. Dòng một là một, một, một, gạch đứng, ba. Dòng hai là một, trừ một, ba, gạch đứng, một. Ba cột đầu là ma trận hệ số A, cột cuối là vế phải b. Làm như vậy được vì biến đổi sơ cấp trên dòng không làm thay đổi tập nghiệm của hệ, theo chương hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Khử phần tử đầu dòng 2: lấy dòng 2 trừ dòng 1.</span></div>$$\xrightarrow{R_2\to R_2-R_1}\left(\begin{array}{rrr|r}1&1&1&3\\0&-2&2&-2\end{array}\right)$$`,
            say: "Bước hai: muốn đưa về dạng bậc thang, ta khử số một ở đầu dòng hai. Lấy dòng hai trừ dòng một. Một trừ một bằng không. Trừ một trừ một bằng trừ hai. Ba trừ một bằng hai. Một trừ ba bằng trừ hai. Dòng hai mới là không, trừ hai, hai, gạch đứng, trừ hai. Dòng một giữ nguyên." },
          { html: R`<div class="step"><b class="n">3</b><span>Đọc hạng (đã bậc thang): trụ ở cột 1 và cột 2, hai dòng khác 0.</span></div>$$\operatorname{rank}A=2,\qquad\operatorname{rank}(A\ b)=2$$<div class="box ok"><span class="lbl">Kronecker–Capelli</span>Hai hạng bằng nhau ⇒ hệ <b>có nghiệm</b>.</div>`,
            say: "Bước ba: đọc hạng. Ma trận đã có dạng bậc thang với hai dòng khác không. Nhìn ba cột đầu, ma trận hệ số A có hai dòng khác không, nên hạng của A bằng hai. Nhìn cả bốn cột, ma trận mở rộng cũng có hai dòng khác không, hạng bằng hai. Hai hạng bằng nhau, theo định lý Kronecker Capelli, hệ có nghiệm." },
          { html: R`<div class="step"><b class="n">4</b><span>Số ẩn $n=3$, hạng $=2$ ⇒ số chiều tập nghiệm:</span></div>$$n-\operatorname{rank}A=3-2=1$$<div class="callout">Cột 3 <b>không có trụ</b> ⇒ $x_3$ là <b>ẩn tự do</b>. Tập nghiệm là một <b>1-phẳng</b> (đường thẳng).</div>`,
            say: "Bước bốn: tính số chiều trước khi tìm nghiệm. Số ẩn n bằng ba, hạng bằng hai, nên số chiều tập nghiệm là ba trừ hai bằng một. Cột thứ ba không có phần tử trụ, nên x ba là ẩn tự do. Vậy tập nghiệm là một một phẳng, tức là một đường thẳng. Ta biết trước kết quả có dạng một điểm cộng t nhân một vectơ, nên có thể kiểm tra lại khi tìm xong." },
          { html: R`<div class="step"><b class="n">5</b><span>Chuẩn hóa trụ của dòng 2: nhân dòng 2 với $-\tfrac12$.</span></div>$$\xrightarrow{R_2\to-\frac12R_2}\left(\begin{array}{rrr|r}1&1&1&3\\0&1&-1&1\end{array}\right)$$`,
            say: "Bước năm: để đọc nghiệm dễ, ta đưa phần tử trụ của dòng hai về một. Nhân dòng hai với trừ một phần hai. Không nhân trừ một nửa vẫn là không. Trừ hai nhân trừ một nửa bằng một. Hai nhân trừ một nửa bằng trừ một. Trừ hai nhân trừ một nửa bằng một. Dòng hai mới là không, một, trừ một, gạch đứng, một." },
          { html: R`<div class="step"><b class="n">6</b><span>Khử số 1 phía trên trụ cột 2: lấy dòng 1 trừ dòng 2.</span></div>$$\xrightarrow{R_1\to R_1-R_2}\left(\begin{array}{rrr|r}1&0&2&2\\0&1&-1&1\end{array}\right)$$`,
            say: "Bước sáu: khử số một nằm trên trụ của cột hai. Lấy dòng một trừ dòng hai. Một trừ không bằng một. Một trừ một bằng không. Một trừ trừ một bằng hai. Ba trừ một bằng hai. Dòng một mới là một, không, hai, gạch đứng, hai. Ma trận đã ở dạng bậc thang rút gọn, ta đọc nghiệm trực tiếp được." },
          { html: R`<div class="step"><b class="n">7</b><span>Đọc hệ và đặt ẩn tự do $x_3=t$:</span></div>$$x_1+2x_3=2,\qquad x_2-x_3=1$$$$x_1=2-2t,\quad x_2=1+t,\quad x_3=t$$`,
            say: "Bước bảy: đọc hệ từ ma trận. Dòng một cho x một cộng hai x ba bằng hai. Dòng hai cho x hai trừ x ba bằng một. Đặt ẩn tự do x ba bằng t, t là số thực tùy ý. Khi đó x một bằng hai trừ hai t, và x hai bằng một cộng t. Ba tọa độ đã được biểu diễn qua t." },
          { html: R`<div class="step"><b class="n">8</b><span>Tách phần không chứa $t$ và phần chứa $t$:</span></div>$$(x_1,x_2,x_3)=(2,1,0)+t\,(-2,1,1)$$<div class="box thm"><span class="lbl">Nhận ra</span>$x_0=(2,1,0)$ (cho $t=0$) · $S_0=L\big((-2,1,1)\big)$.</div>`,
            say: "Bước tám: tách vectơ nghiệm thành hai phần. Phần không chứa t là hai, một, không. Phần chứa t là t nhân trừ hai, một, một. Phần không chứa t chính là nghiệm riêng x không, khi cho t bằng không. Phần chứa t là không gian nghiệm thuần nhất S không, sinh bởi một vectơ trừ hai, một, một. Số chiều bằng một, khớp với tính toán ở bước bốn." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 1</span>$$S_b=(2,1,0)+L\big((-2,1,1)\big)=\{(2-2t,\ 1+t,\ t):t\in\mathbb R\}$$Một 1-phẳng — đường thẳng qua $(2,1,0)$, chỉ phương $(-2,1,1)$.</div>`,
            say: "Kết luận cách một. Tập nghiệm S b bằng điểm hai, một, không, cộng không gian sinh bởi vectơ trừ hai, một, một. Viết tường minh là tập các điểm hai trừ hai t, một cộng t, t, với t thuộc R. Đây là một một phẳng, cụ thể là đường thẳng đi qua điểm hai, một, không và có vectơ chỉ phương trừ hai, một, một. Cách này mất khoảng ba phút." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại 20 giây</span>$x_0=(2,1,0)$: $2+1+0=3$ ✓, $\ 2-1+0=1$ ✓.<br>$(-2,1,1)$ vào hệ thuần nhất: $-2+1+1=0$ ✓, $\ -2-1+3=0$ ✓.</div>`,
            say: "Thử lại trong hai mươi giây. Thay x không bằng hai, một, không vào phương trình một: hai cộng một cộng không bằng ba, đúng. Vào phương trình hai: hai trừ một cộng không bằng một, đúng. Rồi thay vectơ trừ hai, một, một vào hệ thuần nhất, tức vế phải bằng không: trừ hai cộng một cộng một bằng không. Trừ hai trừ một cộng ba bằng không. Cả hai đều đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hình học: giao hai mặt phẳng", title: "Chỉ phương = tích có hướng hai pháp tuyến (Ch. I)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 2</span>Mỗi phương trình là một mặt phẳng. Tìm hai pháp tuyến, tính tích có hướng để được chỉ phương của giao tuyến, rồi chọn một điểm chung.</div>`,
            say: "Cách hai: hình học. Em hãy dừng video và thử làm theo cách này trước. Mỗi phương trình là một mặt phẳng. Tìm hai vectơ pháp tuyến, tính tích có hướng để được chỉ phương của giao tuyến, rồi chọn một điểm chung của hai mặt phẳng. Cách này rất ngắn, một phút là đủ. Thầy đợi em một phút.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Pháp tuyến = hệ số của $x$ trong mỗi phương trình:</span></div>$$n_1=(1,1,1),\qquad n_2=(1,-1,3)$$<div class="callout">Không cùng phương (không có $k$ để $n_2=kn_1$) ⇒ hai mặt phẳng <b>cắt nhau</b> theo đường thẳng ⇒ $\operatorname{rank}A=2$.</div>`,
            say: "Bước một: lấy hai vectơ pháp tuyến bằng cách đọc các hệ số của x trong từng phương trình. Mặt phẳng một có pháp tuyến n một là một, một, một. Mặt phẳng hai có pháp tuyến n hai là một, trừ một, ba. Hai vectơ này không cùng phương vì không có số k nào làm n hai bằng k nhân n một. Vậy hai mặt phẳng cắt nhau theo một đường thẳng, và hạng của A bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Chỉ phương của giao tuyến $=n_1\times n_2$:</span></div>$$u_2v_3-u_3v_2=1\cdot3-1\cdot(-1)=4$$$$u_3v_1-u_1v_3=1\cdot1-1\cdot3=-2$$$$u_1v_2-u_2v_1=1\cdot(-1)-1\cdot1=-2$$`,
            say: "Bước hai: tính tích có hướng theo công thức. Tọa độ thứ nhất: một nhân ba trừ một nhân trừ một, bằng ba cộng một, bằng bốn. Tọa độ thứ hai: một nhân một trừ một nhân ba, bằng một trừ ba, bằng trừ hai. Tọa độ thứ ba: một nhân trừ một trừ một nhân một, bằng trừ một trừ một, bằng trừ hai. Vậy tích có hướng là bốn, trừ hai, trừ hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia cho $-2$ để có vectơ đơn giản (cùng phương):</span></div>$$(4,-2,-2)=-2\,(-2,1,1)\ \Rightarrow\ u=(-2,1,1)$$<div class="callout">Kiểm tra vuông góc: $u\cdot n_1=-2+1+1=0$, $\ u\cdot n_2=-2-1+3=0$ ✓.</div>`,
            say: "Bước ba: rút gọn. Bốn, trừ hai, trừ hai bằng trừ hai nhân trừ hai, một, một. Vectơ chỉ phương chỉ cần đúng phương nên ta lấy u bằng trừ hai, một, một. Kiểm tra bằng tích vô hướng: u nhân n một bằng trừ hai cộng một cộng một bằng không. u nhân n hai bằng trừ hai trừ một cộng ba bằng không. Vuông góc với cả hai pháp tuyến, đúng. Đây chính là S không." },
          { html: R`<div class="step"><b class="n">4</b><span>Một điểm chung: cho $x_3=0$ rồi <b>cộng</b> hai phương trình:</span></div>$$x_1+x_2=3,\quad x_1-x_2=1\ \Rightarrow\ 2x_1=4$$$$x_1=2,\qquad x_2=3-2=1$$`,
            say: "Bước bốn: tìm một điểm chung của hai mặt phẳng. Cho x ba bằng không cho đơn giản. Hệ còn lại là x một cộng x hai bằng ba, và x một trừ x hai bằng một. Cộng hai phương trình, x hai triệt tiêu, được hai x một bằng bốn, nên x một bằng hai. Thế vào phương trình đầu, x hai bằng ba trừ hai bằng một. Điểm chung là hai, một, không." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 2</span>$$S_b=(2,1,0)+L\big((-2,1,1)\big)$$Giao tuyến của hai mặt phẳng: <b>đường thẳng</b>, 1-phẳng. Trùng với Cách 1. Thời gian ≈ <b>1 phút</b>.</div>`,
            say: "Kết luận cách hai: S b bằng điểm hai, một, không cộng không gian sinh bởi trừ hai, một, một. Đó là giao tuyến của hai mặt phẳng, một đường thẳng, tức là một một phẳng, trùng hoàn toàn với cách một. Cách này chỉ mất khoảng một phút, nhanh gấp ba cách khử Gauss. Nhưng nó chỉ dùng được khi có hai phương trình và ba ẩn, vì tích có hướng chỉ có trong R ba." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Cramer cho nghiệm riêng", title: "Cho ẩn tự do bằng 0, giải hệ $2\\times2$ bằng định thức (Ch. V)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 3</span>Cho $x_3=0$, giải hệ $2\times2$ còn lại bằng quy tắc Cramer. Rồi thử cho $x_3=1$ ở hệ thuần nhất.</div>`,
            say: "Cách ba: quy tắc Cramer. Em hãy dừng video và thử làm theo cách này trước. Cho x ba bằng không, rồi giải hệ hai phương trình hai ẩn còn lại bằng định thức. Sau đó thử cho x ba bằng một ở hệ thuần nhất để tìm vectơ của S không. Em mất khoảng một phút. Mình đợi một phút.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cho $x_3=0$ ⇒ hệ $2\times2$ và định thức hệ số:</span></div>$$\Delta=\begin{vmatrix}1&1\\1&-1\end{vmatrix}=1\cdot(-1)-1\cdot1=-2\neq0$$`,
            say: "Bước một: cho x ba bằng không, hệ còn x một cộng x hai bằng ba, và x một trừ x hai bằng một. Tính định thức hệ số Delta: một nhân trừ một trừ một nhân một, bằng trừ hai. Delta khác không, nên quy tắc Cramer áp dụng được. Nếu Delta bằng không, ta phải chọn ẩn tự do khác." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay cột vế phải $(3,1)$ vào từng cột:</span></div>$$\Delta_1=\begin{vmatrix}3&1\\1&-1\end{vmatrix}=-3-1=-4$$$$\Delta_2=\begin{vmatrix}1&3\\1&1\end{vmatrix}=1-3=-2$$`,
            say: "Bước hai: tính Delta một bằng cách thay cột thứ nhất bằng vế phải ba, một. Ba nhân trừ một trừ một nhân một, bằng trừ ba trừ một, bằng trừ bốn. Tính Delta hai bằng cách thay cột thứ hai: một nhân một trừ ba nhân một, bằng một trừ ba, bằng trừ hai. Ta có Delta bằng trừ hai, Delta một bằng trừ bốn, Delta hai bằng trừ hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia:</span></div>$$x_1=\frac{\Delta_1}{\Delta}=\frac{-4}{-2}=2,\qquad x_2=\frac{\Delta_2}{\Delta}=\frac{-2}{-2}=1$$<div class="callout">Nghiệm riêng $x_0=(2,1,0)$ — trùng Cách 1 và Cách 2.</div>`,
            say: "Bước ba: chia. x một bằng Delta một chia Delta, bằng trừ bốn chia trừ hai, bằng hai. x hai bằng Delta hai chia Delta, bằng trừ hai chia trừ hai, bằng một. Với x ba bằng không, nghiệm riêng là x không bằng hai, một, không. Trùng với hai cách trước. Cách này tìm nghiệm riêng rất nhanh nếu em quen tính định thức hai nhân hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$S_0$: hệ thuần nhất, cho $x_3=1$ rồi chuyển về vế phải:</span></div>$$x_1+x_2=-1,\qquad x_1-x_2=-3$$$$\Delta=-2,\ \ \Delta_1=\begin{vmatrix}-1&1\\-3&-1\end{vmatrix}=4,\ \ \Delta_2=\begin{vmatrix}1&-1\\1&-3\end{vmatrix}=-2$$`,
            say: "Bước bốn: tìm S không từ hệ thuần nhất. Cho x ba bằng một, chuyển về vế phải: x một cộng x hai bằng trừ một, x một trừ x hai bằng trừ ba. Delta vẫn bằng trừ hai. Delta một bằng trừ một nhân trừ một trừ một nhân trừ ba, bằng một cộng ba, bằng bốn. Delta hai bằng một nhân trừ ba trừ trừ một nhân một, bằng trừ ba cộng một, bằng trừ hai." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 3</span>$x_1=\dfrac{4}{-2}=-2$, $x_2=\dfrac{-2}{-2}=1$ ⇒ $(-2,1,1)\in S_0$, $S_0=L\big((-2,1,1)\big)$ (vì $\dim S_0=1$).$$S_b=(2,1,0)+L\big((-2,1,1)\big)$$</div>`,
            say: "Kết luận cách ba. x một bằng bốn chia trừ hai bằng trừ hai, x hai bằng trừ hai chia trừ hai bằng một, x ba bằng một. Vậy trừ hai, một, một thuộc S không. Vì S không chỉ có một chiều, đã biết từ hạng bằng hai, nên S không sinh bởi đúng vectơ này. Tập nghiệm là hai, một, không cộng S không, trùng hai cách trước. Cách này mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td>Chương</td><td>Thời gian</td><td>Khi nào dùng</td></tr><tr><td>① Gauss + KC</td><td>IV §1.4, II</td><td>≈ 3 phút</td><td>Mọi hệ, đề yêu cầu cấu trúc</td></tr><tr><td>② Tích có hướng</td><td>I</td><td>≈ 1 phút</td><td>2 pt, 3 ẩn</td></tr><tr><td>③ Cramer</td><td>V</td><td>≈ 1–2 phút</td><td>Tìm $x_0$, $S_0$ nhanh</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, Gauss cộng Kronecker Capelli, mất khoảng ba phút, dùng được cho mọi hệ và đúng yêu cầu của đề. Cách hai, tích có hướng, khoảng một phút, chỉ dùng khi hai phương trình ba ẩn. Cách ba, Cramer, khoảng một đến hai phút, dùng để tìm nhanh nghiệm riêng và vectơ của S không. Cách nào cũng cho cùng đáp số." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 1</b> để <b>trình bày</b> (đề yêu cầu so sánh hạng và nêu cấu trúc nghiệm).<br>Dùng <b>Cách 2</b> để có ngay $S_0$ và <b>thử lại</b> trong 20 giây.</div>`,
            say: "Cách tối ưu khi thi cho bài này: trình bày bằng cách một, vì đề yêu cầu dùng Kronecker Capelli và cấu trúc nghiệm, giám khảo cần thấy hai hạng và công thức x không cộng S không. Nhưng em dùng cách hai ở nháp: tích có hướng cho S không ngay trong ba mươi giây, rồi so với kết quả khử Gauss. Hai cách trùng nhau là gần như chắc chắn đúng." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung cho bài tương tự</span>• Hệ <b>2 phương trình, 3 ẩn</b> ⇒ tích có hướng cho $S_0$.<br>• Hệ <b>lớn hơn</b> ($\ge3$ phương trình, hoặc 4 ẩn trở lên) ⇒ Gauss.<br>• Hệ $2\times2$ có $\Delta\neq0$ ⇒ Cramer hoặc cộng đại số.</div>`,
            say: "Quy tắc chung. Gặp hệ hai phương trình ba ẩn thì dùng tích có hướng để tìm nhanh chỉ phương. Gặp hệ lớn hơn, từ ba phương trình hoặc từ bốn ẩn trở lên, chỉ có khử Gauss là đủ tổng quát. Gặp hệ hai nhân hai có định thức khác không thì dùng Cramer hoặc cộng đại số. Nhớ thêm: dù dùng cách nào, đề yêu cầu cấu trúc nghiệm thì cuối bài phải viết ra x không cộng S không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, cách thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo 1</span>Số chiều tập nghiệm $=n-\operatorname{rank}A$ ($n$ = <b>số ẩn</b>), $S_0=\operatorname{Ker}A$. Với $m$ phương trình độc lập, $n$ ẩn: phẳng $(n-m)$ chiều.</div><div class="box warn"><span class="lbl">Mẹo 2</span>$\operatorname{rank}A=m$ (đủ hạng dòng) ⇒ <b>luôn có nghiệm</b>.</div>`,
            say: "Mẹo thứ nhất: số chiều tập nghiệm bằng n trừ hạng của A, n là số ẩn, không phải số phương trình. Với m phương trình độc lập và n ẩn, tập nghiệm là phẳng n trừ m chiều. Mẹo thứ hai: nếu hạng của A bằng số dòng m thì hệ luôn có nghiệm, vì hạng mở rộng không vượt quá m. Hai mẹo này giúp em đoán trước kết quả trước cả khi khử Gauss." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại đáp số trong 20 giây</span>Thay $x_0$ vào <b>cả hai</b> phương trình; thay vectơ của $S_0$ vào hệ thuần nhất (vế phải 0). Hoặc thay $(2-2t,\,1+t,\,t)$ với $t=1$: $(0,2,1)$ ⇒ $0+2+1=3$ ✓, $\ 0-2+3=1$ ✓.</div>`,
            say: "Cách thử lại đáp số trong hai mươi giây. Thay nghiệm riêng vào cả hai phương trình, thay vectơ của S không vào hệ thuần nhất với vế phải bằng không. Hoặc em chọn một giá trị cụ thể của t, chẳng hạn t bằng một, được điểm không, hai, một. Thay vào phương trình một: không cộng hai cộng một bằng ba. Phương trình hai: không trừ hai cộng ba bằng một. Cả hai đều đúng." },
          { html: R`<div class="box bad"><span class="lbl">Lỗi hay gặp</span>① Viết $S_b=S_0$ (quên nghiệm riêng): $S_b$ <b>không</b> chứa $O$ khi $b\neq0$.<br>② Dùng $m-\operatorname{rank}A$ thay vì $n-\operatorname{rank}A$.<br>③ Thử $x_0$ chỉ vào <b>một</b> phương trình.<br>④ Quên so hạng $(A\ b)$ — vô nghiệm mà vẫn “giải” ra nghiệm.</div>`,
            say: "Bốn lỗi hay gặp. Một: viết tập nghiệm của hệ không thuần nhất bằng S không, quên nghiệm riêng, nên điểm gốc bị coi là nghiệm trong khi nó không thỏa hệ. Hai: dùng m trừ hạng thay vì n trừ hạng khi tính số chiều. Ba: thử nghiệm riêng chỉ vào một phương trình. Bốn: quên so sánh hai hạng, gặp hệ vô nghiệm mà vẫn cố giải ra nghiệm. Hệ như x cộng y bằng một, x cộng y bằng hai là ví dụ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và ba điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>$\operatorname{rank}A=\operatorname{rank}(A\ b)=2\lt3$ ⇒ <b>có nghiệm</b>, vô số.$$S_b=(2,1,0)+L\big((-2,1,1)\big)=\{(2-2t,\ 1+t,\ t)\}$$Một 1-phẳng (đường thẳng) trong $\mathbb R^3$.</div>`,
            say: "Tổng kết đáp số. Hạng của A bằng hạng của ma trận mở rộng bằng hai, nhỏ hơn số ẩn là ba. Vậy hệ có nghiệm, vô số nghiệm. Tập nghiệm là điểm hai, một, không, cộng không gian sinh bởi trừ hai, một, một. Viết tường minh là tập các điểm hai trừ hai t, một cộng t, t. Đó là một một phẳng, tức là một đường thẳng trong không gian R ba." },
          { html: R`<div class="box sum"><span class="lbl">Ba điều cần nhớ</span>① <b>Biện luận</b>: so $\operatorname{rank}A$, $\operatorname{rank}(A\ b)$, $n$ ⇒ vô nghiệm / duy nhất / vô số.<br>② <b>Cấu trúc</b>: $S_b=x_0+S_0$, $\dim=n-\operatorname{rank}A$.<br>③ <b>Chọn cách</b>: Gauss để trình bày; tích có hướng (2 pt, 3 ẩn) để thử lại.</div>`,
            say: "Ba điều cần nhớ. Một: luôn biện luận trước, so sánh hạng của A, hạng mở rộng và số ẩn n để biết vô nghiệm, nghiệm duy nhất hay vô số nghiệm. Hai: tập nghiệm là x không cộng S không, số chiều bằng n trừ hạng của A. Ba: trình bày bằng khử Gauss, thử lại bằng tích có hướng nếu là hệ hai phương trình ba ẩn. Chúc em làm tốt dạng bài này. Hẹn gặp em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
