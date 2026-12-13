/* Video giải bài — Chương 4, x3: Bài bổ sung (Kronecker–Capelli, mô tả tập nghiệm dạng x0 + S0, phẳng mấy chiều) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/x3"] = {
    id: "g-x3", title: "Bài bổ sung — Mô tả tập nghiệm của hệ dưới dạng x0 + S0 và liên hệ hình học", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài bổ sung</span>Dùng định lý Kronecker–Capelli và cấu trúc tập nghiệm, mô tả tập nghiệm của hệ$$\begin{cases}x_1+x_2+x_3=3\\x_1-x_2+3x_3=1\end{cases}$$dưới dạng $x_0+S_0$. Đó là phẳng mấy chiều?</div>`,
            say: "Chào em. Bài hôm nay là một bài bổ sung rất đáng học vì nó nối đại số với hình học. Đề cho hệ hai phương trình: x một cộng x hai cộng x ba bằng ba, và x một trừ x hai cộng ba x ba bằng một. Yêu cầu: dùng định lý Kronecker Capelli và cấu trúc tập nghiệm để mô tả tập nghiệm dưới dạng x không cộng S không. Rồi trả lời: đó là phẳng mấy chiều? Thầy sẽ đi thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">① có nghiệm không?</span><span class="chip c2">② viết $x_0+S_0$</span><span class="chip c3">③ phẳng mấy chiều?</span></div><div class="callout">Đề hỏi <b>ba việc</b>. Giải xong phải trả lời đủ cả ba — thiếu ý ③ là mất điểm.</div>`,
            say: "Thầy gạch chân yêu cầu của đề. Có ba việc. Việc một: kiểm tra hệ có nghiệm không, đó là chỗ dùng Kronecker Capelli. Việc hai: viết tập nghiệm dạng x không cộng S không, gồm một nghiệm riêng và một không gian nghiệm thuần nhất. Việc ba: cho biết tập nghiệm là phẳng mấy chiều. Em nhớ giải xong phải trả lời đủ cả ba ý, thiếu ý thứ ba là rất tiếc điểm." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>Giải <b>ba cách</b>: ① Gauss + KC (Ch. IV §1.4, Ch. II) · ② tích có hướng hai pháp tuyến (Ch. I) · ③ Cramer cho nghiệm riêng (Ch. V). Cuối cùng <b>đọc hình học</b> của đáp số và chọn cách <b>nhanh nhất</b>.</div>`,
            say: "Trong video này thầy giải bài bằng ba cách. Cách một: khử Gauss và Kronecker Capelli, kiến thức chương bốn và chương hai. Cách hai: tích có hướng của hai vectơ pháp tuyến, kiến thức chương một. Cách ba: quy tắc Cramer của chương năm để tìm nghiệm riêng. Sau đó thầy giúp em đọc hình học của đáp số, và cuối cùng so sánh để em biết đi thi nên chọn cách nào là nhanh nhất." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra dạng và hình dung hình học", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dấu hiệu — Dạng 11</span>Đề nhắc <b>“Kronecker–Capelli”</b>, <b>“$x_0+S_0$”</b>, <b>“phẳng mấy chiều”</b> ⇒ hệ $Ax=b$ cần: biện luận hạng, nghiệm riêng, cơ sở của $S_0$, số chiều $n-\operatorname{rank}A$.</div>`,
            say: "Cách nhận ra dạng bài. Đề nhắc thẳng tên định lý Kronecker Capelli, nhắc dạng x không cộng S không, và hỏi phẳng mấy chiều. Đó là dấu hiệu của dạng mười một: hệ A x bằng b. Việc cần làm theo thứ tự là biện luận hạng, tìm một nghiệm riêng, tìm cơ sở của không gian nghiệm thuần nhất, rồi tính số chiều bằng số ẩn n trừ hạng của A." },
          { html: R`<table class="mini"><tr><td><b>Trong $\mathbb R^3$</b></td><td>Tập nghiệm</td><td>Chiều</td></tr><tr><td>1 phương trình</td><td>mặt phẳng</td><td>2</td></tr><tr><td><b>2 phương trình độc lập</b></td><td><b>đường thẳng</b></td><td><b>1</b></td></tr><tr><td>3 phương trình độc lập</td><td>một điểm</td><td>0</td></tr></table>`,
            say: "Hãy hình dung hình học trước khi tính. Trong không gian R ba, một phương trình bậc nhất là một mặt phẳng, hai chiều. Hai phương trình độc lập cho giao của hai mặt phẳng, là một đường thẳng, một chiều. Ba phương trình độc lập cho một điểm, không chiều. Bài của mình có hai phương trình trong R ba, nên dự đoán trước: tập nghiệm là một đường thẳng, một chiều. Ta sẽ chứng minh dự đoán đó bằng đại số." },
          { html: R`<table class="mini"><tr><td><b>Cách 1</b></td><td>Gauss + Kronecker–Capelli</td><td>Ch. IV §1.4, II</td></tr><tr><td><b>Cách 2</b></td><td>Tích có hướng hai pháp tuyến</td><td>Ch. I</td></tr><tr><td><b>Cách 3</b></td><td>Cramer cho nghiệm riêng</td><td>Ch. V</td></tr></table>`,
            say: "Ba cách giải sẽ là thế này. Cách một đi đường đại số đầy đủ: khử Gauss ma trận mở rộng, đọc hạng, đọc nghiệm. Cách hai đi đường hình học: hai mặt phẳng cắt nhau, chỉ phương là tích có hướng của hai pháp tuyến. Cách ba dùng định thức hai nhân hai để tìm nhanh một nghiệm riêng. Mỗi cách thầy giải đến đáp số, để em thấy rõ chênh lệch thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ lý thuyết cho cả ba cách", scenes: [
        { title: "Kronecker–Capelli và cấu trúc nghiệm", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, 1.4 — Kronecker–Capelli</span>$Ax=b$ có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A\ b)$.<br>Nếu có nghiệm và $\operatorname{rank}A=r\lt n$: vô số nghiệm, bậc tự do $n-r$.</div>`,
            say: "Lý thuyết cần dùng, bắt đầu từ chương bốn mục một chấm bốn. Định lý Kronecker Capelli: hệ A x bằng b có nghiệm khi và chỉ khi hạng của A bằng hạng của ma trận mở rộng A gạch b. Nếu hệ có nghiệm và hạng r nhỏ hơn số ẩn n thì có vô số nghiệm, với bậc tự do là n trừ r, nghĩa là có n trừ r ẩn tự do." },
          { html: R`<div class="box thm"><span class="lbl">Cấu trúc tập nghiệm</span>$S_0=\operatorname{Ker}L_A$, $\ \dim S_0=n-\operatorname{rank}A$ (định lý số chiều, Ch. IV §1.3).<br>$Ax_0=b\ \Rightarrow\ S_b=x_0+S_0$: phẳng $(n-\operatorname{rank}A)$ chiều.</div><div class="box pf"><span class="lbl">Vì sao</span>$Ax=b\iff A(x-x_0)=0$.</div>`,
            say: "Cấu trúc tập nghiệm. Tập nghiệm của hệ thuần nhất S không chính là nhân của L A, và theo định lý số chiều ở mục một chấm ba, số chiều của nó bằng n trừ hạng của A. Nếu x không là một nghiệm riêng thì tập nghiệm S b bằng x không cộng S không, một phẳng có n trừ hạng chiều. Lý do là A x bằng b tương đương với A nhân, mở ngoặc, x trừ x không, bằng không." }
        ]},
        { title: "Kiến thức các chương khác", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. I — Mặt phẳng và giao tuyến</span>Phương trình $a_1x_1+a_2x_2+a_3x_3=b$ là mặt phẳng, pháp tuyến $n=(a_1,a_2,a_3)$.<br>Hai pháp tuyến không cùng phương ⇒ giao là đường thẳng, chỉ phương $n_1\times n_2$ (vuông góc với cả hai).</div>`,
            say: "Kiến thức chương một. Phương trình a một x một cộng a hai x hai cộng a ba x ba bằng b là một mặt phẳng, và vectơ pháp tuyến là các hệ số a một, a hai, a ba. Nếu hai pháp tuyến không cùng phương thì hai mặt phẳng cắt nhau theo một đường thẳng. Đường thẳng đó vuông góc với cả hai pháp tuyến, nên chỉ phương của nó là tích có hướng của hai pháp tuyến." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V — Cramer</span>Hệ $2\times2$ có $\Delta\neq0$: $x_1=\dfrac{\Delta_1}{\Delta}$, $x_2=\dfrac{\Delta_2}{\Delta}$.</div><div class="box def"><span class="lbl">Ch. II — Gauss</span>Biến đổi sơ cấp trên dòng giữ tập nghiệm; ở dạng bậc thang, hạng = số dòng khác 0, cột không có trụ ↔ ẩn tự do.</div>`,
            say: "Hai kiến thức còn lại. Chương năm, quy tắc Cramer: hệ hai phương trình hai ẩn có định thức hệ số Delta khác không thì x một bằng Delta một chia Delta, x hai bằng Delta hai chia Delta. Chương hai, khử Gauss: các phép biến đổi sơ cấp trên dòng giữ nguyên tập nghiệm, ở dạng bậc thang hạng bằng số dòng khác không, và cột không có phần tử trụ ứng với ẩn tự do." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gauss + Kronecker–Capelli", title: "Khử Gauss, so hạng, thế ngược để viết $x_0+S_0$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 1</span>Khử Gauss $(A\mid b)$, so hạng, thế ngược tìm nghiệm riêng ($x_3=0$) và cơ sở của $S_0$. Trả lời: phẳng mấy chiều?</div>`,
            say: "Cách một: Gauss và Kronecker Capelli. Em hãy dừng video và thử làm theo cách này trước. Khử Gauss ma trận mở rộng, so hạng, rồi thế ngược để tìm nghiệm riêng bằng cách cho x ba bằng không, và tìm cơ sở của không gian nghiệm thuần nhất. Cuối cùng trả lời: phẳng mấy chiều. Em cho mình hai phút. Xong thì bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận mở rộng $(A\mid b)$ và khử dòng 2: $R_2\to R_2-R_1$.</span></div>$$\left(\begin{array}{rrr|r}1&1&1&3\\1&-1&3&1\end{array}\right)\to\left(\begin{array}{rrr|r}1&1&1&3\\0&-2&2&-2\end{array}\right)$$`,
            say: "Bước một: viết ma trận mở rộng rồi khử số một ở đầu dòng hai bằng cách lấy dòng hai trừ dòng một. Một trừ một bằng không. Trừ một trừ một bằng trừ hai. Ba trừ một bằng hai. Một trừ ba bằng trừ hai. Dòng hai mới là không, trừ hai, hai, gạch đứng, trừ hai. Phép biến đổi này không làm đổi tập nghiệm của hệ." },
          { html: R`<div class="step"><b class="n">2</b><span>Đọc hạng: hai dòng khác 0 ở cả hai ma trận.</span></div>$$\operatorname{rank}A=\operatorname{rank}(A\ b)=2$$<div class="box ok"><span class="lbl">Kronecker–Capelli</span>Hai hạng bằng nhau ⇒ hệ <b>có nghiệm</b> (ý ① xong).</div>`,
            say: "Bước hai: đọc hạng. Ma trận hệ số, ba cột đầu, có hai dòng khác không, nên hạng của A bằng hai. Ma trận mở rộng, cả bốn cột, cũng có hai dòng khác không, hạng bằng hai. Hai hạng bằng nhau, theo Kronecker Capelli hệ có nghiệm. Vậy ý thứ nhất của đề đã xong, chỉ mất hai bước." },
          { html: R`<div class="step"><b class="n">3</b><span>Số chiều: $n=3$ ẩn, $\operatorname{rank}A=2$.</span></div>$$\dim=n-\operatorname{rank}A=3-2=1$$<div class="callout">Cột 3 không có trụ ⇒ $x_3$ là ẩn tự do ⇒ tập nghiệm là <b>1-phẳng</b> (ý ③).</div>`,
            say: "Bước ba: số chiều. Số ẩn n bằng ba, hạng của A bằng hai, nên số chiều của tập nghiệm là ba trừ hai bằng một. Cột thứ ba không có phần tử trụ, nên x ba là ẩn tự do, và chỉ có một ẩn tự do. Vậy tập nghiệm là một một phẳng. Ta đã trả lời xong ý thứ ba của đề, trước cả khi tìm nghiệm cụ thể. Đúng như dự đoán hình học ban đầu." },
          { html: R`<div class="step"><b class="n">4</b><span>Thế ngược, dòng 2: $-2x_2+2x_3=-2$. Chia hai vế cho $-2$:</span></div>$$x_2-x_3=1\ \Rightarrow\ x_2=1+x_3$$`,
            say: "Bước bốn: thế ngược, đi từ dưới lên. Dòng hai nói trừ hai x hai cộng hai x ba bằng trừ hai. Chia hai vế cho trừ hai được x hai trừ x ba bằng một. Suy ra x hai bằng một cộng x ba. Biểu thức này cho x hai theo ẩn tự do x ba." },
          { html: R`<div class="step"><b class="n">5</b><span>Thế vào dòng 1: $x_1+x_2+x_3=3$.</span></div>$$x_1=3-x_2-x_3=3-(1+x_3)-x_3=2-2x_3$$`,
            say: "Bước năm: thế vào dòng một. Dòng một nói x một cộng x hai cộng x ba bằng ba, suy ra x một bằng ba trừ x hai trừ x ba. Thay x hai bằng một cộng x ba. Ta được ba trừ một trừ x ba trừ x ba, bằng hai trừ hai x ba. Vậy x một bằng hai trừ hai x ba, x hai bằng một cộng x ba, x ba tự do." },
          { html: R`<div class="step"><b class="n">6</b><span>Nghiệm riêng: cho ẩn tự do $x_3=0$:</span></div>$$x_2=1,\qquad x_1=2\ \Rightarrow\ x_0=(2,1,0)$$`,
            say: "Bước sáu: nghiệm riêng. Cho ẩn tự do x ba bằng không. Khi đó x hai bằng một cộng không bằng một. x một bằng hai trừ hai nhân không bằng hai. Nghiệm riêng là x không bằng hai, một, không. Đây là một nghiệm bất kỳ của hệ, chọn x ba bằng không chỉ vì tính toán đơn giản nhất." },
          { html: R`<div class="step"><b class="n">7</b><span>$S_0$: hệ thuần nhất (vế phải 0), cùng bậc thang:</span></div>$$x_2=x_3,\qquad x_1=-x_2-x_3=-2x_3$$$$(x_1,x_2,x_3)=x_3\,(-2,1,1)\ \Rightarrow\ S_0=L\big((-2,1,1)\big)$$`,
            say: "Bước bảy: tìm không gian nghiệm thuần nhất S không. Thay vế phải bằng không. Dòng hai cho x hai bằng x ba. Dòng một cho x một bằng trừ x hai trừ x ba, tức là trừ hai x ba. Vậy vectơ nghiệm là x ba nhân vectơ trừ hai, một, một. Không gian S không sinh bởi một vectơ trừ hai, một, một. Số chiều bằng một, khớp với ba trừ hai." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 1</span>$$S_b=(2,1,0)+L\big((-2,1,1)\big)$$Có nghiệm (hạng 2 = 2), $\dim=1$: một <b>1-phẳng</b>. Thời gian ≈ <b>3 phút</b>.</div><div class="box pf"><span class="lbl">Thử lại</span>$x_0$: $2+1+0=3$ ✓, $2-1+0=1$ ✓. $(-2,1,1)$: $-2+1+1=0$ ✓, $-2-1+3=0$ ✓.</div>`,
            say: "Kết luận cách một. Hệ có nghiệm vì hai hạng bằng nhau. Tập nghiệm là x không bằng hai, một, không, cộng S không sinh bởi trừ hai, một, một. Số chiều bằng một, là một một phẳng. Thử lại: x không vào hai phương trình cho ba và một, đúng. Vectơ trừ hai, một, một vào hệ thuần nhất cho không và không, đúng. Cách này mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tích có hướng hai pháp tuyến", title: "Giao của hai mặt phẳng trong $\\mathbb R^3$ (Ch. I)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 2</span>Viết hai pháp tuyến $n_1,n_2$, tính $n_1\times n_2$ để có chỉ phương của giao tuyến, rồi tìm một điểm chung.</div>`,
            say: "Cách hai: hình học, chỉ dùng kiến thức chương một. Em hãy dừng video và thử làm theo cách này trước. Viết hai vectơ pháp tuyến, tính tích có hướng để có chỉ phương của giao tuyến, rồi tìm một điểm chung của hai mặt phẳng. Cách này nhanh hơn nhiều, em chỉ cần một phút. Mình đợi một phút.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Pháp tuyến của hai mặt phẳng:</span></div>$$n_1=(1,1,1),\qquad n_2=(1,-1,3)$$<div class="callout">Không có $k$ nào để $n_2=kn_1$ (tọa độ đầu cho $k=1$, tọa độ hai cho $k=-1$) ⇒ hai mặt phẳng <b>cắt nhau</b>.</div>`,
            say: "Bước một: hai mặt phẳng có pháp tuyến n một bằng một, một, một và n hai bằng một, trừ một, ba. Hai vectơ này không cùng phương: tọa độ thứ nhất đòi k bằng một, tọa độ thứ hai đòi k bằng trừ một, mâu thuẫn. Vậy hai mặt phẳng không song song, cũng không trùng nhau, nên cắt nhau theo một đường thẳng. Đó cũng chính là hạng của A bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Chỉ phương $u=n_1\times n_2$:</span></div>$$1\cdot3-1\cdot(-1)=4$$$$1\cdot1-1\cdot3=-2$$$$1\cdot(-1)-1\cdot1=-2$$`,
            say: "Bước hai: tính tích có hướng theo công thức. Tọa độ thứ nhất: một nhân ba trừ một nhân trừ một, bằng ba cộng một, bằng bốn. Tọa độ thứ hai: một nhân một trừ một nhân ba, bằng một trừ ba, bằng trừ hai. Tọa độ thứ ba: một nhân trừ một trừ một nhân một, bằng trừ hai. Tích có hướng là bốn, trừ hai, trừ hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Rút gọn (chia cho $-2$) và kiểm tra vuông góc:</span></div>$$u=(-2,1,1)$$$$u\cdot n_1=-2+1+1=0,\qquad u\cdot n_2=-2-1+3=0$$`,
            say: "Bước ba: chỉ phương chỉ cần đúng phương nên chia cho trừ hai, được u bằng trừ hai, một, một. Kiểm tra: u nhân n một bằng trừ hai cộng một cộng một bằng không. u nhân n hai bằng trừ hai trừ một cộng ba bằng không. Vuông góc với cả hai pháp tuyến, đúng như lý thuyết. Vectơ u chính là vectơ sinh của S không." },
          { html: R`<div class="step"><b class="n">4</b><span>Điểm chung: cho $x_3=0$, <b>cộng</b> hai phương trình:</span></div>$$2x_1=4\ \Rightarrow\ x_1=2,\qquad x_2=3-2=1$$<div class="callout">Điểm chung $M_0=(2,1,0)$.</div>`,
            say: "Bước bốn: một điểm chung của hai mặt phẳng. Cho x ba bằng không, còn x một cộng x hai bằng ba và x một trừ x hai bằng một. Cộng vế theo vế, x hai triệt tiêu, được hai x một bằng bốn, nên x một bằng hai. Từ phương trình đầu, x hai bằng ba trừ hai bằng một. Điểm chung M không là hai, một, không, chính là nghiệm riêng x không." },
          { html: R`<div class="step"><b class="n">5</b><span>Viết đường thẳng — tham số và chính tắc:</span></div>$$(x_1,x_2,x_3)=(2,1,0)+t(-2,1,1)$$$$\frac{x_1-2}{-2}=\frac{x_2-1}{1}=\frac{x_3}{1}$$`,
            say: "Bước năm: viết đường thẳng. Dạng tham số: điểm M không cộng t nhân vectơ chỉ phương, tức là hai, một, không cộng t nhân trừ hai, một, một. Dạng chính tắc: x một trừ hai chia trừ hai, bằng x hai trừ một chia một, bằng x ba chia một. Hai dạng này là hai cách viết cùng một đường thẳng, em chọn dạng nào đề yêu cầu." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 2</span>$$S_b=(2,1,0)+L\big((-2,1,1)\big)$$Đường thẳng = <b>1-phẳng</b>; $S_0=L(u)$ là đường thẳng song song qua gốc. Thời gian ≈ <b>1 phút</b>.</div>`,
            say: "Kết luận cách hai: S b bằng hai, một, không cộng không gian sinh bởi trừ hai, một, một. Đó là một đường thẳng, một một phẳng. Không gian S không là đường thẳng song song với nó nhưng đi qua gốc tọa độ. Trùng hoàn toàn với cách một, mà chỉ mất khoảng một phút. Điểm yếu: cách này chỉ dùng cho hai phương trình trong R ba, và nó không tự nhiên nêu ra hai hạng như đề yêu cầu." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Cramer cho nghiệm riêng", title: "Cho ẩn tự do bằng 0, giải hệ $2\\times2$ bằng định thức (Ch. V)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 3</span>Cho $x_3=0$ rồi giải hệ $2\times2$ còn lại bằng Cramer. Kiểm tra $\Delta\neq0$ trước.</div>`,
            say: "Cách ba: quy tắc Cramer. Em hãy dừng video và thử làm theo cách này trước. Cho x ba bằng không, rồi giải hệ hai phương trình hai ẩn còn lại bằng định thức. Nhớ kiểm tra Delta khác không trước khi dùng. Em mất khoảng một phút. Mình đợi một phút.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cho $x_3=0$: $\ x_1+x_2=3,\ x_1-x_2=1$. Định thức hệ số:</span></div>$$\Delta=\begin{vmatrix}1&1\\1&-1\end{vmatrix}=1\cdot(-1)-1\cdot1=-2\neq0$$`,
            say: "Bước một: cho x ba bằng không. Hệ còn x một cộng x hai bằng ba, và x một trừ x hai bằng một. Định thức hệ số Delta bằng một nhân trừ một trừ một nhân một, bằng trừ hai. Delta khác không, nên áp dụng được quy tắc Cramer. Nếu Delta bằng không thì phải đổi ẩn tự do, chọn x một hoặc x hai làm ẩn tự do." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay cột vế phải $(3,1)$ vào cột 1 rồi cột 2:</span></div>$$\Delta_1=\begin{vmatrix}3&1\\1&-1\end{vmatrix}=-3-1=-4$$$$\Delta_2=\begin{vmatrix}1&3\\1&1\end{vmatrix}=1-3=-2$$`,
            say: "Bước hai: tính Delta một bằng cách thay cột thứ nhất bằng vế phải ba, một. Ba nhân trừ một trừ một nhân một, bằng trừ ba trừ một, bằng trừ bốn. Tính Delta hai bằng cách thay cột thứ hai: một nhân một trừ ba nhân một, bằng một trừ ba, bằng trừ hai. Vậy Delta một bằng trừ bốn và Delta hai bằng trừ hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia cho $\Delta$:</span></div>$$x_1=\frac{-4}{-2}=2,\qquad x_2=\frac{-2}{-2}=1$$<div class="callout">Nghiệm riêng $x_0=(2,1,0)$.</div>`,
            say: "Bước ba: x một bằng trừ bốn chia trừ hai, bằng hai. x hai bằng trừ hai chia trừ hai, bằng một. Kết hợp x ba bằng không, nghiệm riêng là hai, một, không. Tương tự, nếu muốn có S không bằng Cramer, ta cho x ba bằng một ở hệ thuần nhất, được x một cộng x hai bằng trừ một và x một trừ x hai bằng trừ ba, cho x một bằng trừ hai, x hai bằng một." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 3</span>$x_0=(2,1,0)$; $(-2,1,1)\in S_0$ và $\dim S_0=3-2=1$ ⇒ $S_0=L\big((-2,1,1)\big)$.$$S_b=(2,1,0)+L\big((-2,1,1)\big)$$Thời gian ≈ <b>1–2 phút</b>.</div>`,
            say: "Kết luận cách ba. Nghiệm riêng là hai, một, không. Vectơ trừ hai, một, một thuộc S không, mà S không có đúng một chiều vì hạng bằng hai, nên S không bằng không gian sinh bởi vectơ này. Tập nghiệm giống hệt hai cách trước. Cách ba mất khoảng một đến hai phút, tùy em tính định thức nhanh đến đâu." }
        ]}
      ]},

      /* ================= HÌNH HỌC ================= */
      { sec: "Hình học của đáp số", title: "Đọc đáp số: đường thẳng $x_0+tu$ trong $\\mathbb R^3$", scenes: [
        { title: "Liên hệ hình học", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Vì sao 1 chiều?</span>$\mathbb R^3$ có 3 chiều; mỗi phương trình <b>độc lập</b> cắt bớt 1 chiều: $3-2=1$.<br>Hạng 2 ⇔ hai pháp tuyến độc lập ⇔ hai mặt phẳng cắt nhau.</div>`,
            say: "Bây giờ thầy giúp em đọc hình học của đáp số. Vì sao một chiều? Không gian R ba có ba chiều. Mỗi phương trình độc lập cắt bớt một chiều, nên hai phương trình để lại ba trừ hai bằng một chiều. Hạng của A bằng hai nghĩa là hai dòng độc lập, tức là hai pháp tuyến không cùng phương, tức là hai mặt phẳng cắt nhau. Ba cách nhìn cùng nói một điều." },
          { html: R`<div class="box ex"><span class="lbl">$S_b$ là $S_0$ tịnh tiến</span>$S_0$: đường thẳng qua gốc, hướng $(-2,1,1)$.<br>$S_b=x_0+S_0$: dời $S_0$ theo vectơ $(2,1,0)$.<br>Hai đường thẳng <b>song song</b>, $S_b$ <b>không qua gốc</b> vì $A\cdot O=0\neq b$.</div>`,
            say: "Về cấu trúc: S không là đường thẳng đi qua gốc tọa độ, với hướng trừ hai, một, một. Tập nghiệm S b là đường thẳng S không được tịnh tiến theo vectơ x không bằng hai, một, không. Hai đường thẳng này song song. Đường thẳng S b không đi qua gốc, vì thay gốc vào hệ cho vế trái bằng không, khác vế phải là ba và một. Vì thế S b không phải là không gian con." },
          { html: R`<div class="box pf"><span class="lbl">Kiểm tra hai điểm khác trên đường thẳng</span>$t=1$: $(0,2,1)$ ⇒ $0+2+1=3$ ✓, $0-2+3=1$ ✓.<br>$t=-1$: $(4,0,-1)$ ⇒ $4+0-1=3$ ✓, $4-0-3=1$ ✓.</div>`,
            say: "Kiểm tra thêm hai điểm khác trên đường thẳng, để chắc chắn công thức nghiệm đúng với mọi t. Cho t bằng một được điểm không, hai, một. Phương trình một: không cộng hai cộng một bằng ba, đúng. Phương trình hai: không trừ hai cộng ba bằng một, đúng. Cho t bằng trừ một được điểm bốn, không, trừ một. Phương trình một: bốn cộng không trừ một bằng ba. Phương trình hai: bốn trừ không trừ ba bằng một. Cả hai đúng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td>Chương</td><td>Thời gian</td><td>Khi nào dùng</td></tr><tr><td>① Gauss + KC</td><td>IV §1.4, II</td><td>≈ 3 phút</td><td>Trình bày, mọi hệ</td></tr><tr><td>② Tích có hướng</td><td>I</td><td>≈ 1 phút</td><td>2 pt, 3 ẩn</td></tr><tr><td>③ Cramer</td><td>V</td><td>≈ 1–2 phút</td><td>Tìm $x_0$ nhanh</td></tr></table>`,
            say: "Bảng so sánh. Cách một, Gauss và Kronecker Capelli, mất khoảng ba phút, dùng được cho mọi hệ. Cách hai, tích có hướng, mất khoảng một phút, chỉ dùng cho hai phương trình trong R ba. Cách ba, Cramer, mất khoảng một đến hai phút, để tìm nhanh nghiệm riêng. Về tốc độ, cách hai nhanh nhất, nhưng cách một mới bám sát yêu cầu của đề là dùng Kronecker Capelli." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Trình bày Cách 1</b> (đúng yêu cầu: có hai hạng, có $x_0+S_0$, có số chiều).<br><b>Dùng Cách 2</b> trên nháp để <b>thử lại $S_0$</b> trong 30 giây.</div><div class="callout">Quy tắc: $m=2$ pt, $n=3$ ẩn ⇒ nhớ ngay “đường thẳng, chỉ phương = tích có hướng”.</div>`,
            say: "Cách tối ưu khi thi. Trình bày cách một, vì đề yêu cầu dùng Kronecker Capelli, giám khảo cần thấy hai hạng bằng nhau và dạng x không cộng S không. Dùng cách hai ở nháp để thử lại S không trong ba mươi giây. Nếu cả hai ra cùng vectơ, chắc chắn đúng. Quy tắc cho bài tương tự: hai phương trình ba ẩn thì nhớ ngay tập nghiệm là một đường thẳng, chỉ phương là tích có hướng hai pháp tuyến." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, cách thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo 1</span>Tập nghiệm của hệ $m$ phương trình <b>độc lập</b>, $n$ ẩn là phẳng $(n-m)$ chiều. Hai dòng tỉ lệ thì <b>không</b> độc lập.</div><div class="box warn"><span class="lbl">Mẹo 2</span>Nhìn ngay hai dòng có tỉ lệ không: $(1,1,1)$ và $(1,-1,3)$ không tỉ lệ ⇒ $\operatorname{rank}A=2=m$ ⇒ <b>có nghiệm</b> luôn.</div>`,
            say: "Mẹo nhìn nhanh. Mẹo thứ nhất: hệ m phương trình độc lập với n ẩn có tập nghiệm là phẳng n trừ m chiều. Chú ý hai dòng tỉ lệ nhau thì không độc lập, phải bỏ đi một dòng khi đếm. Mẹo thứ hai: nhìn hai dòng hệ số, một, một, một và một, trừ một, ba. Chúng không tỉ lệ, nên hạng của A bằng hai, bằng số dòng, và hệ chắc chắn có nghiệm mà chưa cần tính gì." },
          { html: R`<div class="box bad"><span class="lbl">Lỗi hay gặp</span>① Viết $S_b=L\big((-2,1,1)\big)$, quên $x_0$: không đúng vì $b\neq0$.<br>② Ghi “phẳng 2 chiều” do nhầm $m-\operatorname{rank}A$ hay $n-1$.<br>③ Chỉ thử $x_0$ vào <b>một</b> phương trình.<br>④ Quên viết kết luận về <b>số chiều</b> (ý ③ của đề).</div>`,
            say: "Bốn lỗi hay gặp. Một: viết tập nghiệm chỉ là không gian sinh bởi trừ hai, một, một mà quên nghiệm riêng. Làm vậy sai vì vế phải khác không, tập nghiệm không đi qua gốc. Hai: ghi sai số chiều, chẳng hạn hai chiều, do nhầm công thức. Ba: thử nghiệm riêng chỉ vào một phương trình. Bốn: quên viết câu kết luận về số chiều, trong khi đề hỏi rõ phẳng mấy chiều." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và ba điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>$\operatorname{rank}A=\operatorname{rank}(A\ b)=2$ ⇒ có nghiệm.$$S_b=(2,1,0)+L\big((-2,1,1)\big)$$$\dim=3-2=1$: một <b>1-phẳng</b> — đường thẳng qua $(2,1,0)$, chỉ phương $(-2,1,1)$.</div>`,
            say: "Tổng kết đáp số. Hạng của A bằng hạng của ma trận mở rộng bằng hai, nên hệ có nghiệm. Tập nghiệm là điểm hai, một, không, cộng không gian sinh bởi trừ hai, một, một. Số chiều bằng ba trừ hai bằng một, nên đó là một một phẳng, tức là đường thẳng đi qua điểm hai, một, không với vectơ chỉ phương trừ hai, một, một. Đủ cả ba ý của đề." },
          { html: R`<div class="box sum"><span class="lbl">Ba điều cần nhớ</span>① Luôn <b>so hai hạng</b> trước, rồi mới tìm nghiệm.<br>② $S_b=x_0+S_0$, $\dim=n-\operatorname{rank}A$: phải có <b>cả nghiệm riêng lẫn $S_0$</b>.<br>③ Hệ 2 pt, 3 ẩn: <b>đường thẳng</b>; chỉ phương $=n_1\times n_2$ — dùng để thử lại.</div>`,
            say: "Ba điều cần nhớ. Một: luôn so sánh hai hạng trước khi tìm nghiệm, vì hệ vô nghiệm thì mọi tính toán sau đó vô nghĩa. Hai: tập nghiệm có dạng x không cộng S không, phải có cả nghiệm riêng lẫn không gian nghiệm thuần nhất, và số chiều bằng n trừ hạng của A. Ba: hệ hai phương trình ba ẩn là đường thẳng, chỉ phương là tích có hướng hai pháp tuyến, dùng để thử lại. Chúc em làm tốt. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
