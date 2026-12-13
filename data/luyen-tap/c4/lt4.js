/* Video giải bài — Chương 4, lt4: Bài tập tr. 60 — Lý thuyết (kiểm tra A·p_B = T(p)_B' với T(f)=X²f''−2f'+Xf) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/lt4"] = {
    id: "g-lt4", title: "Bài tập tr. 60 — Kiểm tra A·p_B = T(p)_B' cho T(f) = X²f'' − 2f' + Xf", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập tr. 60 — Lý thuyết</h3><div class="box q"><span class="lbl">Đề bài</span>Với $T:K_2[X]\to K_3[X]$, $T(f)=X^2f''-2f'+Xf$ và $A$ là ma trận biểu diễn ở ví dụ 2.2f, cho $p(X)=a_0+a_1X+a_2X^2$. Hãy kiểm tra đẳng thức $$A\,p(X)_{\mathcal B}=T\big(p(X)\big)_{\mathcal B'}.$$</div>`,
            say: "Chào em. Hôm nay thầy giải chậm bài tập ở trang sáu mươi của giáo trình. Cho ánh xạ T đi từ K hai của X vào K ba của X, T của f bằng X bình nhân f hai phẩy, trừ hai f phẩy, cộng X nhân f. A là ma trận biểu diễn của T ở ví dụ hai chấm hai f. Cho đa thức p bằng a không cộng a một X cộng a hai X bình. Yêu cầu: kiểm tra rằng A nhân tọa độ của p theo B bằng tọa độ của T của p theo B phẩy." },
          { html: R`<div class="chips"><span class="chip c1">$\mathcal B=(1,X,X^2)$</span><span class="chip c2">$\mathcal B'=(1,X,X^2,X^3)$</span><span class="chip c3">$p_{\mathcal B}=(a_0,a_1,a_2)^T$</span></div><div class="callout">Vế trái: ma trận $4\times3$ nhân cột $3\times1$ ⇒ cột $4\times1$. Vế phải: tọa độ của $T(p)$ — cũng cột $4\times1$.</div>`,
            say: "Gạch chân dữ kiện. B là cơ sở chính tắc của nguồn: một, X, X bình. B phẩy là cơ sở chính tắc của đích: một, X, X bình, X lập phương. Ký hiệu p theo B nghĩa là cột tọa độ a không, a một, a hai. Vế trái là ma trận bốn nhân ba nhân cột ba nhân một, ra cột bốn nhân một. Vế phải là tọa độ của T của p, cũng là cột bốn nhân một. Hai vế cùng cỡ, ta so từng tọa độ." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>Trước hết <b>tìm lại $A$</b> từ ví dụ 2.2f.<br>Rồi 3 cách kiểm: ① tính hai vế rồi so; ② chỉ kiểm trên cơ sở (vì hai vế đều tuyến tính); ③ thử một đa thức cụ thể.<br>Cuối video: cách nào nhanh nhất khi thi.</div>`,
            say: "Kế hoạch của video. Trước hết, đề không chép lại ma trận A, nên thầy sẽ tìm lại A từ ví dụ hai chấm hai f. Sau đó là ba cách kiểm. Cách một: tính hai vế rồi so sánh từng tọa độ, đây là cách đề yêu cầu. Cách hai: chỉ cần kiểm trên cơ sở, vì hai vế đều tuyến tính theo p. Cách ba: thử một đa thức cụ thể để kiểm nhanh. Cuối cùng so sánh để biết nên chọn cách nào." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — kiểm công thức tọa độ", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8 — ánh xạ trên đa thức</span>Bài này là <b>kiểm tra định lý</b> của mục 2.2: $$f(x)_{\mathcal B'}=M_{\mathcal B}^{\mathcal B'}(f)\cdot x_{\mathcal B}$$ trên một ví dụ cụ thể có $x=p$ <b>tổng quát</b> (chữ $a_0,a_1,a_2$).</div>`,
            say: "Bài này thuộc dạng tám, ánh xạ trên không gian đa thức. Nhưng nó có một điểm đặc biệt: không bắt tìm ma trận, mà bắt kiểm tra lại định lý của mục hai chấm hai. Định lý nói tọa độ của f của x trong cơ sở đích bằng ma trận biểu diễn nhân tọa độ của x trong cơ sở nguồn. Ở đây ta kiểm tra điều đó cho một ví dụ cụ thể, với p tổng quát mang các chữ a không, a một, a hai." },
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Ý tưởng</b></td><td><b>Kiến thức</b></td></tr><tr><td>1</td><td>Tính hai vế rồi so</td><td>IV §2.2</td></tr><tr><td>2</td><td>Chỉ kiểm trên $1,X,X^2$</td><td>IV §2.1</td></tr><tr><td>3</td><td>Thử $p$ cụ thể</td><td>—</td></tr></table>`,
            say: "Bản đồ các cách. Cách một: tính trực tiếp hai vế rồi so từng tọa độ, dùng mục hai chấm hai của chương bốn. Cách hai: vì hai vế đều tuyến tính theo p, chỉ cần kiểm ba đa thức một, X, X bình, dùng mục hai chấm một, ánh xạ tuyến tính được xác định bởi giá trị trên cơ sở. Cách ba: thử một đa thức cụ thể, chỉ để tự kiểm tra nhanh, không phải là chứng minh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho cả ba cách", scenes: [
        { title: "Tọa độ và ma trận biểu diễn", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III — Tọa độ</span>$p=a_0\cdot1+a_1X+a_2X^2\ \Rightarrow\ p_{\mathcal B}=\begin{pmatrix}a_0\\a_1\\a_2\end{pmatrix}$ (cột các <b>hệ số</b>, đúng thứ tự cơ sở).</div>`,
            say: "Lý thuyết thứ nhất, chương ba. Tọa độ của một vectơ theo cơ sở là cột các hệ số khi viết vectơ đó thành tổ hợp tuyến tính của cơ sở. Đa thức p bằng a không nhân một, cộng a một nhân X, cộng a hai nhân X bình, nên p theo B là cột a không, a một, a hai. Thứ tự các hệ số phải đúng thứ tự của cơ sở." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2 — Định nghĩa</span>$M=M_{\mathcal B}^{\mathcal B'}(f)$ có <b>cột $j$ là $f(e_j)_{\mathcal B'}$</b>. Quy ước giáo trình: chỉ số dưới là cơ sở <b>nguồn</b>, chỉ số trên là cơ sở <b>đích</b>.</div><div class="box thm"><span class="lbl">Định lý</span>$f(x)_{\mathcal B'}=M\,x_{\mathcal B}$ với mọi $x$.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm hai. Ma trận biểu diễn của f từ cơ sở B sang cơ sở B phẩy có cột thứ j là tọa độ của f của e j trong cơ sở B phẩy. Chú ý quy ước của giáo trình: chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích. Và định lý chính: tọa độ của f của x trong B phẩy bằng M nhân tọa độ của x trong B, với mọi x. Bài này là kiểm lại định lý ấy." }
        ]},
        { title: "Đạo hàm và tính tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Lớp 11–12 — Đạo hàm</span>$p=a_0+a_1X+a_2X^2\Rightarrow p'=a_1+2a_2X$, $p''=2a_2$.<br>$(\alpha p+\beta q)'=\alpha p'+\beta q'$ (tuyến tính).</div>`,
            say: "Lý thuyết thứ ba, kiến thức lớp mười hai. Đạo hàm của X mũ n là n nhân X mũ n trừ một. Với p bằng a không cộng a một X cộng a hai X bình, đạo hàm p phẩy bằng a một cộng hai a hai X, đạo hàm cấp hai p hai phẩy bằng hai a hai. Đạo hàm là phép tuyến tính: đạo hàm của alpha p cộng beta q bằng alpha p phẩy cộng beta q phẩy." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.1 — Xác định bởi giá trị trên cơ sở</span>Hai ánh xạ tuyến tính $g,h:V\to W$ mà $g(e_j)=h(e_j)$ với mọi vectơ cơ sở $e_j$ thì $g=h$.</div><div class="callout">Vì $x=\sum x_je_j\Rightarrow g(x)=\sum x_jg(e_j)=\sum x_jh(e_j)=h(x)$.</div>`,
            say: "Lý thuyết thứ tư, mục hai chấm một: ánh xạ tuyến tính được xác định bởi giá trị trên cơ sở. Nếu hai ánh xạ tuyến tính g và h cùng nhận giá trị như nhau trên mọi vectơ cơ sở, thì chúng bằng nhau. Lý do: vectơ x bất kỳ viết được là tổng x j nhân e j. Áp g và h vào tổng, dùng tuyến tính, ta được hai tổng giống nhau. Kiến thức này dùng ở cách hai." }
        ]}
      ]},

      /* ================= CHUẨN BỊ A ================= */
      { sec: "Chuẩn bị — tìm lại ma trận A", title: "Ma trận A của ví dụ 2.2f (≈ 2 phút)", scenes: [
        { title: "Ảnh của 1, X, X²", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $T(1),T(X),T(X^2)$ với $T(f)=X^2f''-2f'+Xf$ rồi xếp tọa độ theo $(1,X,X^2,X^3)$ thành cột của $A$.</div>`,
            say: "Chuẩn bị: tìm lại ma trận A. Em hãy dừng video và tự tính T của một, T của X, T của X bình. Cẩn thận: lần này số hạng ở giữa là trừ hai f phẩy, đạo hàm bậc nhất. Xếp tọa độ theo cơ sở đích một, X, X bình, X lập phương thành ba cột.", wait: 120 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f=1$: $f'=0,\ f''=0$ ⇒ $T(1)=0-0+X\cdot1=X$.</span></div>$$T(1)\ \to\ \begin{pmatrix}0\\1\\0\\0\end{pmatrix}$$`,
            say: "Bước một. f bằng một, đạo hàm bằng không, đạo hàm cấp hai bằng không. Nên T của một bằng không, trừ không, cộng X nhân một, bằng X. Tọa độ theo cơ sở đích: hệ số của X là một, các hệ số còn lại bằng không. Cột thứ nhất là không, một, không, không." },
          { html: R`<div class="step"><b class="n">B2</b><span>$f=X$: $f'=1,\ f''=0$ ⇒ $T(X)=0-2+X\cdot X=-2+X^2$.</span></div>$$T(X)\ \to\ \begin{pmatrix}-2\\0\\1\\0\end{pmatrix}$$`,
            say: "Bước hai. f bằng X, đạo hàm bằng một, đạo hàm cấp hai bằng không. Nên T của X bằng không, trừ hai nhân một, cộng X nhân X, bằng trừ hai cộng X bình. Hệ số của một là trừ hai, của X là không, của X bình là một. Cột thứ hai là trừ hai, không, một, không." },
          { html: R`<div class="step"><b class="n">B3</b><span>$f=X^2$: $f'=2X,\ f''=2$ ⇒ $T(X^2)=2X^2-4X+X^3$.</span></div>$$T(X^2)\ \to\ \begin{pmatrix}0\\-4\\2\\1\end{pmatrix}$$`,
            say: "Bước ba. f bằng X bình, đạo hàm bằng hai X, đạo hàm cấp hai bằng hai. Nên T của X bình bằng X bình nhân hai, trừ hai nhân hai X, cộng X nhân X bình. Đó là hai X bình, trừ bốn X, cộng X lập phương. Hệ số của một là không, của X là trừ bốn, của X bình là hai, của X lập phương là một. Cột thứ ba là không, trừ bốn, hai, một." },
          { html: R`$$A=\begin{pmatrix}0&-2&0\\1&0&-4\\0&1&2\\0&0&1\end{pmatrix}$$<div class="callout">Khớp với ma trận trong giáo trình, ví dụ 2.2f.</div>`,
            say: "Xếp ba cột lại, ta được ma trận A bốn nhân ba. Dòng một là không, trừ hai, không. Dòng hai là một, không, trừ bốn. Dòng ba là không, một, hai. Dòng bốn là không, không, một. Đây đúng là ma trận trong ví dụ hai chấm hai f của giáo trình. Chú ý nhỏ: giáo trình in nhầm tọa độ của T của một thành không, một, không, một, đúng phải là không, một, không, không, nhưng ma trận A thì in đúng." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tính hai vế rồi so sánh", title: "Tính T(p) và A·p_B độc lập (≈ 3 phút)", scenes: [
        { title: "Vế phải: tọa độ của T(p)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $T(p)$ với $p=a_0+a_1X+a_2X^2$ rồi viết $T(p)_{\mathcal B'}$. Sau đó tính $A\,p_{\mathcal B}$ và so sánh.</div>`,
            say: "Cách một: tính hai vế độc lập rồi so sánh. Em hãy dừng video. Tính T của p bằng định nghĩa, gom hệ số theo một, X, X bình, X lập phương. Sau đó tính A nhân cột a không, a một, a hai bằng quy tắc dòng nhân cột. Cuối cùng so sánh hai cột bốn tọa độ.", wait: 150 },
          { html: R`<div class="step"><b class="n">B1</b><span>$p'=a_1+2a_2X$, $p''=2a_2$.</span></div><div class="callout">Hai đạo hàm tính một lần, dùng cho cả ba số hạng của $T$.</div>`,
            say: "Bước một: tính đạo hàm của p. p phẩy bằng a một cộng hai a hai X. p hai phẩy bằng hai a hai. Hai đạo hàm này tính một lần, rồi dùng cho cả ba số hạng của T. Đạo hàm của hằng số a không bằng không, đạo hàm của a một X là a một, đạo hàm của a hai X bình là hai a hai X." },
          { html: R`<div class="step"><b class="n">B2</b><span>$X^2p''=2a_2X^2$.</span></div><div class="step"><b class="n">B3</b><span>$-2p'=-2a_1-4a_2X$.</span></div><div class="step"><b class="n">B4</b><span>$Xp=a_0X+a_1X^2+a_2X^3$.</span></div>`,
            say: "Bước hai: X bình nhân p hai phẩy bằng hai a hai X bình. Bước ba: trừ hai nhân p phẩy bằng trừ hai a một, trừ bốn a hai X. Bước bốn: X nhân p bằng a không X, cộng a một X bình, cộng a hai X lập phương. Ba số hạng này, em hãy chú ý: số hạng đầu chỉ có bậc hai, số hạng hai có bậc không và bậc một, số hạng ba có bậc từ một đến ba." },
          { html: R`$$T(p)=-2a_1+(a_0-4a_2)X+(a_1+2a_2)X^2+a_2X^3$$`,
            say: "Bước năm: cộng ba số hạng và gom theo bậc. Hệ số của một: chỉ có trừ hai a một. Hệ số của X: a không từ số hạng thứ ba, trừ bốn a hai từ số hạng thứ hai, tức là a không trừ bốn a hai. Hệ số của X bình: hai a hai từ số hạng thứ nhất, cộng a một từ số hạng thứ ba, tức là a một cộng hai a hai. Hệ số của X lập phương: a hai." },
          { html: R`$$T(p)_{\mathcal B'}=\begin{pmatrix}-2a_1\\a_0-4a_2\\a_1+2a_2\\a_2\end{pmatrix}$$<div class="callout">Đây là <b>vế phải</b>.</div>`,
            say: "Bước sáu: viết tọa độ của T của p theo cơ sở đích, đúng thứ tự một, X, X bình, X lập phương. Đó là cột trừ hai a một; a không trừ bốn a hai; a một cộng hai a hai; a hai. Đây chính là vế phải của đẳng thức cần kiểm tra." }
        ]},
        { title: "Vế trái: tích A·p_B rồi so sánh", kind: "practice", steps: [
          { html: R`$$A\,p_{\mathcal B}=\begin{pmatrix}0&-2&0\\1&0&-4\\0&1&2\\0&0&1\end{pmatrix}\begin{pmatrix}a_0\\a_1\\a_2\end{pmatrix}$$<div class="callout">Quy tắc: dòng $i$ của $A$ nhân cột $p_{\mathcal B}$ (Ch. II).</div>`,
            say: "Bây giờ là vế trái: A nhân cột p theo B. Theo quy tắc nhân ma trận ở chương hai, tọa độ thứ i của tích bằng dòng thứ i của A nhân với cột a không, a một, a hai. Ta tính lần lượt từng dòng." },
          { html: R`<div class="step"><b class="n">D1</b><span>$0\cdot a_0+(-2)a_1+0\cdot a_2=-2a_1$</span></div><div class="step"><b class="n">D2</b><span>$1\cdot a_0+0\cdot a_1+(-4)a_2=a_0-4a_2$</span></div>`,
            say: "Dòng một: không nhân a không, cộng trừ hai nhân a một, cộng không nhân a hai, bằng trừ hai a một. Dòng hai: một nhân a không, cộng không nhân a một, cộng trừ bốn nhân a hai, bằng a không trừ bốn a hai." },
          { html: R`<div class="step"><b class="n">D3</b><span>$0\cdot a_0+1\cdot a_1+2\cdot a_2=a_1+2a_2$</span></div><div class="step"><b class="n">D4</b><span>$0\cdot a_0+0\cdot a_1+1\cdot a_2=a_2$</span></div>`,
            say: "Dòng ba: không nhân a không, cộng một nhân a một, cộng hai nhân a hai, bằng a một cộng hai a hai. Dòng bốn: không nhân a không, cộng không nhân a một, cộng một nhân a hai, bằng a hai." },
          { html: R`$$A\,p_{\mathcal B}=\begin{pmatrix}-2a_1\\a_0-4a_2\\a_1+2a_2\\a_2\end{pmatrix}=T(p)_{\mathcal B'}$$<div class="ans-line">Hai vế bằng nhau từng tọa độ ✔</div>`,
            say: "So sánh. Vế trái là cột trừ hai a một; a không trừ bốn a hai; a một cộng hai a hai; a hai. Vế phải cũng là cột đó, tọa độ nào bằng tọa độ nấy. Vậy đẳng thức A nhân p theo B bằng T của p theo B phẩy được kiểm tra. Đúng như định lý ở mục hai chấm hai." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chỉ kiểm trên cơ sở", title: "Hai vế đều tuyến tính nên chỉ cần 3 đa thức (≈ 1 phút)", scenes: [
        { title: "Kiểm trên 1, X, X²", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Hai vế $p\mapsto A\,p_{\mathcal B}$ và $p\mapsto T(p)_{\mathcal B'}$ có phải ánh xạ tuyến tính theo $p$ không? Nếu có, cần kiểm trên những đa thức nào?</div>`,
            say: "Cách hai. Em hãy dừng video và suy nghĩ: hai vế của đẳng thức, xem như hai ánh xạ biến p thành cột bốn nhân một, có tuyến tính theo p không? Nếu có thì dựa vào mục hai chấm một, ta chỉ cần kiểm trên những đa thức nào?", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$g(p)=A\,p_{\mathcal B}$: $p\mapsto p_{\mathcal B}$ tuyến tính (tọa độ), $x\mapsto Ax$ tuyến tính ⇒ $g$ tuyến tính.</span></div><div class="step"><b class="n">B2</b><span>$h(p)=T(p)_{\mathcal B'}$: $T$ tuyến tính, tọa độ tuyến tính ⇒ $h$ tuyến tính.</span></div>`,
            say: "Bước một: vế trái là hợp của hai ánh xạ tuyến tính, phép lấy tọa độ và phép nhân với A, nên là tuyến tính. Bước hai: vế phải là hợp của T, tuyến tính do đạo hàm và phép nhân đa thức đều tuyến tính, với phép lấy tọa độ, nên cũng tuyến tính. Hai ánh xạ tuyến tính g và h cùng đi từ K hai của X vào K bốn." },
          { html: R`<div class="callout">Theo Ch. IV §2.1: $g=h\iff g(1)=h(1),\ g(X)=h(X),\ g(X^2)=h(X^2)$.</div>`,
            say: "Bước ba: theo mục hai chấm một, hai ánh xạ tuyến tính bằng nhau khi và chỉ khi chúng bằng nhau trên các vectơ cơ sở. Cơ sở của nguồn có ba đa thức: một, X, X bình. Vậy chỉ cần kiểm ba đẳng thức, thay vì làm với p tổng quát có ba chữ cái." },
          { html: R`<div class="step"><b class="n">p=1</b><span>$1_{\mathcal B}=(1,0,0)^T$ ⇒ $A\,1_{\mathcal B}=$ <b>cột 1 của $A$</b> $=(0,1,0,0)^T=T(1)_{\mathcal B'}$ ✔</span></div>`,
            say: "Kiểm với p bằng một. Tọa độ của một theo B là một, không, không. A nhân cột đó cho đúng cột thứ nhất của A, là không, một, không, không. Còn T của một bằng X, tọa độ là không, một, không, không. Hai vế bằng nhau." },
          { html: R`<div class="step"><b class="n">p=X</b><span>$A\,X_{\mathcal B}=$ cột 2 $=(-2,0,1,0)^T=T(X)_{\mathcal B'}$ ✔</span></div><div class="step"><b class="n">p=X²</b><span>$A\,(X^2)_{\mathcal B}=$ cột 3 $=(0,-4,2,1)^T=T(X^2)_{\mathcal B'}$ ✔</span></div>`,
            say: "Kiểm với p bằng X. Tọa độ là không, một, không, nên A nhân nó cho cột thứ hai của A, là trừ hai, không, một, không. Đúng bằng tọa độ của T của X. Kiểm với p bằng X bình: ra cột thứ ba của A, là không, trừ bốn, hai, một, đúng bằng tọa độ của T của X bình." },
          { html: R`<div class="ans-line">$g=h$ trên cơ sở ⇒ $g=h$ trên toàn $K_2[X]$ ⇒ $A\,p_{\mathcal B}=T(p)_{\mathcal B'}$ với mọi $p$ ✔</div><div class="callout">Thật ra ba đẳng thức này chính là <b>định nghĩa</b> các cột của $A$ — Cách 2 cho thấy vì sao định lý đúng.</div>`,
            say: "Kết luận: hai ánh xạ tuyến tính g và h bằng nhau trên cơ sở, nên bằng nhau trên toàn K hai của X. Tức là A nhân p theo B bằng T của p theo B phẩy với mọi p. Em để ý: ba đẳng thức vừa kiểm thực chất là định nghĩa các cột của A. Cách hai không chỉ làm nhanh mà còn giải thích vì sao định lý ở mục hai chấm hai luôn đúng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Thử một đa thức cụ thể", title: "Kiểm nhanh bằng số (≈ 1 phút) — không phải chứng minh", scenes: [
        { title: "Thử p = 1 + X + X²", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Lấy $p=1+X+X^2$ (tức $a_0=a_1=a_2=1$). Tính $T(p)$ trực tiếp và $A\,p_{\mathcal B}$, so sánh.</div>`,
            say: "Cách ba, để kiểm nhanh. Em hãy dừng video, lấy p bằng một cộng X cộng X bình, tức là cả ba hệ số đều bằng một. Tính T của p trực tiếp bằng định nghĩa, tính A nhân cột một, một, một, rồi so sánh. Cách này chỉ giúp em tự tin kết quả, chứ không thay cho chứng minh với p tổng quát.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$p'=1+2X$, $p''=2$.</span></div><div class="step"><b class="n">B2</b><span>$T(p)=2X^2-2(1+2X)+X(1+X+X^2)$.</span></div>$$=2X^2-2-4X+X+X^2+X^3$$`,
            say: "Bước một: p phẩy bằng một cộng hai X, p hai phẩy bằng hai. Bước hai: T của p bằng X bình nhân hai, trừ hai nhân một cộng hai X, cộng X nhân một cộng X cộng X bình. Khai triển: hai X bình, trừ hai, trừ bốn X, cộng X, cộng X bình, cộng X lập phương." },
          { html: R`$$T(p)=-2-3X+3X^2+X^3\ \to\ \begin{pmatrix}-2\\-3\\3\\1\end{pmatrix}$$`,
            say: "Gom theo bậc. Hệ số tự do là trừ hai. Hệ số của X là trừ bốn cộng một, bằng trừ ba. Hệ số của X bình là hai cộng một, bằng ba. Hệ số của X lập phương là một. Vậy tọa độ của T của p là trừ hai, trừ ba, ba, một." },
          { html: R`$$A\begin{pmatrix}1\\1\\1\end{pmatrix}=\begin{pmatrix}0-2+0\\1+0-4\\0+1+2\\0+0+1\end{pmatrix}=\begin{pmatrix}-2\\-3\\3\\1\end{pmatrix}$$<div class="ans-line">Khớp ✔ (và khớp công thức tổng quát $(-2a_1,\ a_0-4a_2,\ a_1+2a_2,\ a_2)$)</div>`,
            say: "Bây giờ A nhân cột một, một, một. Dòng một: không trừ hai cộng không, bằng trừ hai. Dòng hai: một cộng không trừ bốn, bằng trừ ba. Dòng ba: không cộng một cộng hai, bằng ba. Dòng bốn: không cộng không cộng một, bằng một. Hai cột trùng nhau. Và đúng là các số này cũng khớp với công thức tổng quát ở cách một khi thay a không, a một, a hai bằng một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Tính hai vế</td><td>IV §2.2, II</td><td>≈ 3 phút</td><td>đề bảo “kiểm tra” với $p$ tổng quát</td></tr><tr><td>2. Kiểm trên cơ sở</td><td>IV §2.1</td><td>≈ 1 phút</td><td>chứng minh gọn</td></tr><tr><td>3. Thử số cụ thể</td><td>—</td><td>≈ 1 phút</td><td>tự kiểm, không ghi điểm</td></tr></table>`,
            say: "Bảng so sánh. Cách một mất khoảng ba phút, dùng mục hai chấm hai và nhân ma trận ở chương hai, dùng khi đề yêu cầu kiểm tra với p tổng quát. Cách hai khoảng một phút, dùng mục hai chấm một, là chứng minh gọn nhất. Cách ba khoảng một phút, chỉ để tự kiểm tra, không thay thế được chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> — đề yêu cầu kiểm tra với $p$ tổng quát, nên ghi hai vế ra đầy đủ. Nếu còn thời gian, thêm <b>một dòng Cách 2</b> (cột $j$ của $A$ là $T(e_j)_{\mathcal B'}$) để giải thích vì sao.</div>`,
            say: "Cho bài này: chọn cách một, vì đề yêu cầu kiểm tra đẳng thức với p tổng quát, em ghi ra hai vế đầy đủ là đủ điểm. Nếu còn thời gian, thêm một dòng của cách hai: cột thứ j của A chính là tọa độ của T của e j, nên đẳng thức đúng với các vectơ cơ sở, rồi suy ra đúng với mọi p nhờ tính tuyến tính. Em dùng cách ba chỉ để tự kiểm tra trong nháp." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Đề cho $p$ <b>tổng quát</b> ⇒ tính hai vế (Cách 1).<br>② Đề hỏi “vì sao / chứng minh công thức” ⇒ Cách 2.<br>③ Muốn chắc đáp số ⇒ thử $p$ cụ thể (Cách 3) trong nháp.</div>`,
            say: "Quy tắc chung cho bài tương tự. Một: đề cho p tổng quát, bắt kiểm tra đẳng thức, thì tính hai vế, cách một. Hai: đề hỏi vì sao đẳng thức đúng, hoặc yêu cầu chứng minh công thức tổng quát, thì dùng cách hai, tính tuyến tính. Ba: muốn chắc đáp số, thử một đa thức cụ thể trong nháp, cách ba." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Đọc $T(p)$ từ ma trận trong 10 giây</span>Dòng $i$ của $A$ = hệ số của $a_0,a_1,a_2$ trong tọa độ thứ $i$:<br>dòng 1 $(0,-2,0)$ ⇒ $-2a_1$; dòng 4 $(0,0,1)$ ⇒ $a_2$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Từ ma trận A, em đọc ngay tọa độ của T của p: dòng thứ i của A cho hệ số của a không, a một, a hai trong tọa độ thứ i. Dòng một là không, trừ hai, không nên tọa độ thứ nhất là trừ hai a một. Dòng bốn là không, không, một nên tọa độ thứ tư là a hai. Không cần tính T của p." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm nhanh bằng bậc</span>$T$ nâng bậc nhờ $Xf$: $\deg T(p)=\deg p+1$. Hệ số $X^3$ của $T(p)$ phải bằng hệ số của $X^2$ trong $p$: $a_2$ ✔.</div>`,
            say: "Mẹo thứ hai: kiểm bằng bậc. Trong T của p chỉ có số hạng X nhân p nâng bậc, nên hệ số của X lập phương trong T của p phải bằng hệ số của X bình trong p, tức là a hai. Đúng với dòng cuối của ma trận. Nếu em tính ra hệ số khác a hai, chắc chắn có lỗi." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — nhầm với Bài 16</span>Ở đây là <b>$-2f'$</b> (đạo hàm bậc nhất). Bài 16 là $-2P$. Hai bài cho hai ma trận khác nhau.</div><div class="box warn"><span class="lbl">Bẫy 2 — quên $X^2f''$ cho $X^2$</span>$X^2\cdot(X^2)''=2X^2$ — số hạng này mang hệ số $2$ ở dòng 3 của cột 3.</div>`,
            say: "Bây giờ là các bẫy. Bẫy thứ nhất: nhầm với Bài mười sáu. Ở đây số hạng giữa là trừ hai f phẩy, đạo hàm bậc nhất, còn Bài mười sáu là trừ hai P. Hai bài cho hai ma trận khác nhau, đừng chép lẫn. Bẫy thứ hai: quên X bình nhân đạo hàm cấp hai của X bình. Nó bằng hai X bình, và chính nó cho ra số hai ở dòng ba của cột ba trong ma trận." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — thứ tự và dạng cột</span>$p_{\mathcal B}$ là <b>cột</b> $(a_0,a_1,a_2)^T$, đúng thứ tự $1,X,X^2$. Xếp ngược thành $(a_2,a_1,a_0)$ là sai.</div><div class="box warn"><span class="lbl">Bẫy 4 — chỉ thử số rồi kết luận</span>Cách 3 không chứng minh được đẳng thức cho mọi $p$.</div>`,
            say: "Bẫy thứ ba: thứ tự tọa độ. Cột p theo B là a không, a một, a hai, đúng thứ tự một, X, X bình, không đảo ngược. Bẫy thứ tư: chỉ thử một số cụ thể rồi kết luận đẳng thức đúng. Thử số chỉ cho em niềm tin, chứ không phải chứng minh. Để ghi điểm, em phải làm với p tổng quát hoặc dùng lập luận tuyến tính của cách hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài tập tr. 60", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$A=\begin{pmatrix}0&-2&0\\1&0&-4\\0&1&2\\0&0&1\end{pmatrix}$ và<br>$$A\,p_{\mathcal B}=T(p)_{\mathcal B'}=\begin{pmatrix}-2a_1\\a_0-4a_2\\a_1+2a_2\\a_2\end{pmatrix}.$$</div>`,
            say: "Tóm tắt. Ma trận A của ví dụ hai chấm hai f có các cột là tọa độ của T của một, T của X, T của X bình. Với p bằng a không cộng a một X cộng a hai X bình, cả hai vế của đẳng thức đều bằng cột trừ hai a một; a không trừ bốn a hai; a một cộng hai a hai; a hai. Vậy đẳng thức được kiểm tra." },
          { html: R`<div class="callout">🎯 Đề thi: tìm lại $A$ (1 phút), tính hai vế (Cách 1), thêm một dòng “cột $j$ của $A$ là $T(e_j)_{\mathcal B'}$” (Cách 2). Cẩn thận $-2f'$ chứ không phải $-2P$.</div>`,
            say: "Chiến lược thi: tìm lại ma trận A trong khoảng một phút, tính hai vế theo cách một, và thêm một dòng cách hai, cột thứ j của A chính là tọa độ của T của e j. Cẩn thận số hạng trừ hai f phẩy, đừng nhầm với trừ hai P của Bài mười sáu. Hẹn gặp em ở các video tiếp theo của chương bốn." }
        ]}
      ]}
    ]
  };
})();
