/* Video giải bài — Chương 4, e15: Bài 15 — Giáo trình (f(P)=(X+2)P: tuyến tính, ma trận 5×4, Ker) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e15"] = {
    id: "g-e15", title: "Bài 15 — Ánh xạ nhân với X+2 trên không gian đa thức: tuyến tính, ma trận, Ker", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 15 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f:\mathbb R_3[X]\to\mathbb R_4[X]$, $f(P(X))=(X+2)P(X)$.<br>a) Chứng minh $f$ là ánh xạ tuyến tính.<br>b) Tìm ma trận biểu diễn $f$ trong các cơ sở chính tắc (gồm các đơn thức $1,X,X^2,\dots$).<br>c) Tìm $\operatorname{Ker}f$.</div>`,
            say: "Chào em. Hôm nay thầy giải chậm Bài mười lăm của giáo trình. Cho ánh xạ f đi từ không gian các đa thức bậc nhỏ hơn hoặc bằng ba, sang không gian các đa thức bậc nhỏ hơn hoặc bằng bốn, xác định bởi f của P bằng X cộng hai, nhân P. Ý a, chứng minh f tuyến tính. Ý b, tìm ma trận trong các cơ sở chính tắc. Ý c, tìm hạt nhân của f." },
          { html: R`<div class="chips"><span class="chip c1">nguồn $\mathbb R_3[X]$: 4 chiều</span><span class="chip c2">đích $\mathbb R_4[X]$: 5 chiều</span><span class="chip c3">$f(P)=(X+2)P$</span></div><div class="callout">Ma trận sẽ có <b>5 dòng, 4 cột</b>: số cột = số chiều của không gian nguồn.</div>`,
            say: "Thầy gạch chân các dữ kiện. Không gian nguồn là R ba của X, có số chiều bằng bốn, cơ sở là một, X, X bình, X lập phương. Không gian đích là R bốn của X, có số chiều bằng năm. Vì vậy ma trận của f sẽ có năm dòng và bốn cột. Nhớ nhé: số cột bằng số chiều của không gian nguồn, số dòng bằng số chiều của không gian đích." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>Ý a): 1 cách (định nghĩa).<br>Ý b): 2 cách — ảnh từng đơn thức; tổng quát rồi đọc theo dòng.<br>Ý c): 2 cách — lập luận bậc; hạng ma trận.<br>Cuối video: <b>cách nào nhanh nhất khi thi</b>.</div>`,
            say: "Kế hoạch của video. Ý a có một cách là dùng định nghĩa. Ý b có hai cách: tính ảnh từng đơn thức rồi xếp cột, hoặc tính f của đa thức tổng quát rồi đọc theo dòng. Ý c cũng có hai cách: lập luận về bậc của đa thức, hoặc dùng hạng của ma trận vừa tìm. Cuối video thầy sẽ so sánh thời gian để em biết cách nào nhanh nhất khi đi thi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — ma trận trên không gian đa thức", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8 — Ánh xạ trên không gian đa thức / hàm</span>Dấu hiệu: $f$ cho bởi <b>phép toán trên đa thức</b> (nhân với đa thức, đạo hàm, thế $X+h$…) và đề nhắc đến <b>cơ sở $1,X,X^2,\dots$</b>.</div><div class="callout">Việc đầu tiên: tính ảnh của <b>từng đơn thức</b>.</div>`,
            say: "Làm sao nhận ra dạng bài này? Đề cho ánh xạ f xác định bằng một phép toán trên đa thức, ví dụ nhân với một đa thức, lấy đạo hàm, hay thay X bằng X cộng h. Và đề nhắc đến cơ sở gồm các đơn thức một, X, X bình, và cứ thế. Đó là dạng tám trong danh sách dạng bài của chương bốn. Việc đầu tiên luôn là tính ảnh của từng đơn thức." },
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách</b></td><td><b>Kiến thức</b></td></tr><tr><td>a)</td><td>Định nghĩa (L)</td><td>Ch. IV §1.1</td></tr><tr><td>b)</td><td>1. Ảnh từng đơn thức</td><td>Ch. IV §2.2</td></tr><tr><td>b)</td><td>2. Tổng quát, đọc dòng</td><td>Ch. 0, Ch. II</td></tr><tr><td>c)</td><td>3. Bậc đa thức</td><td>Ch. 0</td></tr><tr><td>c)</td><td>4. Hạng ma trận</td><td>Ch. II</td></tr></table>`,
            say: "Đây là bản đồ các cách giải. Ý a dùng định nghĩa ánh xạ tuyến tính, chương bốn, mục một chấm một. Ý b có hai cách. Cách một dùng mục hai chấm hai của chương bốn. Cách hai dùng đồng nhất hệ số ở chương không và phép nhân dòng với cột ở chương hai. Ý c cũng có hai cách: cách ba dùng bậc của đa thức ở chương không, cách bốn dùng hạng ma trận ở chương hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho mọi cách", scenes: [
        { title: "Không gian đa thức và tọa độ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III — Cơ sở chính tắc của $\mathbb R_n[X]$</span>$\mathbb R_n[X]=\{P:\deg P\le n\}$ có cơ sở $(1,X,\dots,X^n)$ nên $\dim=n+1$.<br>Tọa độ của $P=a_0+a_1X+\cdots+a_nX^n$ chính là cột $(a_0,a_1,\dots,a_n)$ — các <b>hệ số</b>.</div>`,
            say: "Lý thuyết thứ nhất, chương ba. Không gian R n của X gồm các đa thức bậc không quá n, có cơ sở chính tắc là một, X, và cứ thế đến X mũ n. Vì vậy số chiều là n cộng một, đừng quên cộng một. Tọa độ của đa thức a không cộng a một X cộng và cứ thế, chính là cột các hệ số a không, a một, đến a n." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 — Bậc của tích</span>$P\neq0,\ Q\neq0\ \Rightarrow\ \deg(PQ)=\deg P+\deg Q$ (nên $PQ\neq0$).<br>Hai đa thức bằng nhau $\iff$ các hệ số cùng bậc bằng nhau (<b>đồng nhất hệ số</b>).</div>`,
            say: "Lý thuyết thứ hai, chương không, về đa thức. Một: nếu P và Q đều khác không thì bậc của tích bằng tổng hai bậc, và vì vậy tích khác không. Hai: hai đa thức bằng nhau khi và chỉ khi các hệ số cùng bậc của chúng bằng nhau, đây gọi là đồng nhất hệ số. Hai điều này sẽ dùng ở ý c." }
        ]},
        { title: "Định nghĩa, ma trận biểu diễn, Ker", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.1 — Tuyến tính</span>$$f(\alpha P+\beta Q)=\alpha f(P)+\beta f(Q)\quad\forall P,Q,\alpha,\beta$$</div><div class="box thm"><span class="lbl">Ch. IV §2.2 — Ma trận biểu diễn</span>Cột $j$ của $M$ = <b>tọa độ của $f(e_j)$</b> trong cơ sở đích. Khi đó $f(x)_{\mathcal B'}=M\,x_{\mathcal B}$.</div>`,
            say: "Lý thuyết thứ ba, chương bốn. Mục một chấm một: f tuyến tính nếu f của alpha P cộng beta Q bằng alpha f của P cộng beta f của Q, với mọi P, Q, alpha, beta. Mục hai chấm hai: ma trận biểu diễn có cột thứ j là tọa độ của f của e j trong cơ sở đích. Khi đó tọa độ của f của x trong cơ sở đích bằng M nhân tọa độ của x." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 — Ker và định lý số chiều</span>$\operatorname{Ker}f=\{P:\ f(P)=0\}$. $f$ đơn ánh $\iff\operatorname{Ker}f=\{0\}$.<br>$$\dim\operatorname{Ker}f+\operatorname{rank}f=\dim\text{nguồn}$$</div><div class="callout">$\operatorname{rank}f$ = hạng của ma trận biểu diễn (Ch. II).</div>`,
            say: "Lý thuyết thứ tư, mục một chấm ba. Hạt nhân Ker f là tập các đa thức P mà f của P bằng không. Ánh xạ tuyến tính đơn ánh khi và chỉ khi hạt nhân chỉ gồm số không. Định lý số chiều: số chiều của hạt nhân cộng hạng của f bằng số chiều của không gian nguồn. Hạng của f chính là hạng của ma trận biểu diễn, chương hai." }
        ]}
      ]},

      /* ================= Ý a) ================= */
      { sec: "Ý a) — Định nghĩa", title: "Chứng minh f tuyến tính (≈ 2 phút)", scenes: [
        { title: "Kiểm tra điều kiện (L)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Chứng minh $f(P)=(X+2)P$ là ánh xạ tuyến tính $\mathbb R_3[X]\to\mathbb R_4[X]$.</div>`,
            say: "Ý a. Em hãy dừng video và thử làm theo định nghĩa trước. Hai việc cần làm: một, kiểm tra f của P thật sự nằm trong không gian đích; hai, kiểm tra điều kiện tuyến tính. Xong rồi thì bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$P\in\mathbb R_3[X]\Rightarrow\deg P\le3\Rightarrow\deg\big((X+2)P\big)\le4$.</span></div><div class="callout">Vậy $f(P)\in\mathbb R_4[X]$: $f$ xác định đúng từ $\mathbb R_3[X]$ vào $\mathbb R_4[X]$.</div>`,
            say: "Bước một: kiểm tra ánh xạ xác định đúng. Nếu P thuộc R ba của X thì bậc của P không quá ba, nên bậc của X cộng hai nhân P không quá ba cộng một, bằng bốn. Vậy f của P thuộc R bốn của X, tức là f thật sự đi từ không gian nguồn vào không gian đích. Đây là bước nhiều bạn quên." },
          { html: R`<div class="step"><b class="n">B2</b><span>Với $P,Q\in\mathbb R_3[X]$ và $\alpha,\beta\in\mathbb R$:</span></div>$$f(\alpha P+\beta Q)=(X+2)(\alpha P+\beta Q)$$`,
            say: "Bước hai: lấy hai đa thức P, Q bất kỳ trong R ba của X, và hai số thực alpha, beta bất kỳ. Theo định nghĩa của f, f của alpha P cộng beta Q bằng X cộng hai, nhân, trong ngoặc, alpha P cộng beta Q." },
          { html: R`$$=\alpha\,(X+2)P+\beta\,(X+2)Q$$<div class="callout">Vì phép nhân đa thức có tính <b>phân phối</b> đối với phép cộng và giao hoán với phép nhân số.</div>`,
            say: "Bước ba: phân phối X cộng hai vào từng số hạng, rồi đưa các số alpha và beta ra ngoài. Ta được alpha nhân X cộng hai nhân P, cộng beta nhân X cộng hai nhân Q. Lý do là phép nhân đa thức có tính phân phối đối với phép cộng, và nhân số thực giao hoán với nhân đa thức." },
          { html: R`$$=\alpha f(P)+\beta f(Q)$$<div class="ans-line">Vậy $f$ là ánh xạ tuyến tính.</div>`,
            say: "Bước bốn: hai số hạng vừa viết chính là alpha f của P cộng beta f của Q. Vậy f của alpha P cộng beta Q bằng alpha f của P cộng beta f của Q với mọi P, Q, alpha, beta. Theo định nghĩa, f là ánh xạ tuyến tính. Xong ý a." },
          { html: R`<div class="box ex"><span class="lbl">Cách nhìn thứ hai (mẹo)</span>$f=M_X+2\,\iota$ với $M_X(P)=XP$, $\iota(P)=P$: <b>tổng của hai ánh xạ tuyến tính</b> ⇒ tuyến tính.</div>`,
            say: "Một cách nhìn khác cho em nhớ. f của P bằng X nhân P cộng hai nhân P. Tức là f là tổng của phép nhân với X và hai lần phép lấy chính nó. Hai phép này đều tuyến tính, mà tổng của các ánh xạ tuyến tính là tuyến tính. Cách nhìn này giúp em nhận ra ngay các ánh xạ kiểu nhân với đa thức đều tuyến tính." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1 — Ảnh từng đơn thức", title: "Tính f(1), f(X), f(X²), f(X³) rồi xếp cột (≈ 2 phút)", scenes: [
        { title: "Ảnh của bốn đơn thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 1</span>Tính $f(1),f(X),f(X^2),f(X^3)$, viết tọa độ theo $(1,X,X^2,X^3,X^4)$ rồi xếp thành cột.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và tự tính bốn ảnh: f của một, f của X, f của X bình, f của X lập phương. Viết mỗi ảnh theo cơ sở đích gồm một, X, X bình, X lập phương, X mũ bốn, rồi xếp bốn cột. Nhớ là ma trận có năm dòng.", wait: 120 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(1)=(X+2)\cdot1=2+X$.</span></div>$$f(1)\ \to\ \begin{pmatrix}2\\1\\0\\0\\0\end{pmatrix}$$`,
            say: "Bước một. f của một bằng X cộng hai nhân một, bằng hai cộng X. Tọa độ theo cơ sở đích: hệ số của một là hai, hệ số của X là một, các hệ số còn lại bằng không. Cột thứ nhất là hai, một, không, không, không." },
          { html: R`<div class="step"><b class="n">B2</b><span>$f(X)=(X+2)X=2X+X^2$.</span></div>$$f(X)\ \to\ \begin{pmatrix}0\\2\\1\\0\\0\end{pmatrix}$$`,
            say: "Bước hai. f của X bằng X cộng hai nhân X, bằng X bình cộng hai X, sắp xếp theo thứ tự tăng dần là hai X cộng X bình. Hệ số của một là không, của X là hai, của X bình là một. Cột thứ hai là không, hai, một, không, không." },
          { html: R`<div class="step"><b class="n">B3</b><span>$f(X^2)=(X+2)X^2=2X^2+X^3$.</span></div>$$f(X^2)\ \to\ \begin{pmatrix}0\\0\\2\\1\\0\end{pmatrix}$$`,
            say: "Bước ba. f của X bình bằng X cộng hai nhân X bình, bằng X lập phương cộng hai X bình. Hệ số của X bình là hai, của X lập phương là một. Cột thứ ba là không, không, hai, một, không. Em thấy quy luật chưa: số hai và số một cứ dịch xuống một ô." },
          { html: R`<div class="step"><b class="n">B4</b><span>$f(X^3)=(X+2)X^3=2X^3+X^4$.</span></div>$$f(X^3)\ \to\ \begin{pmatrix}0\\0\\0\\2\\1\end{pmatrix}$$`,
            say: "Bước bốn. f của X lập phương bằng X cộng hai nhân X lập phương, bằng hai X lập phương cộng X mũ bốn. Hệ số của X lập phương là hai, của X mũ bốn là một. Cột thứ tư là không, không, không, hai, một. Tổng quát: f của X mũ j bằng hai X mũ j cộng X mũ j cộng một." },
          { html: R`$$M(f)=\begin{pmatrix}2&0&0&0\\1&2&0&0\\0&1&2&0\\0&0&1&2\\0&0&0&1\end{pmatrix}$$<div class="ans-line">Ma trận $5\times4$, hai đường chéo</div>`,
            say: "Bước năm: xếp bốn cột cạnh nhau, theo đúng thứ tự một, X, X bình, X lập phương. Ta được ma trận năm dòng bốn cột. Số hai nằm trên đường chéo chính, số một nằm ngay dưới đường chéo chính, các ô còn lại bằng không. Đó là ma trận hai đường chéo, đặc trưng của phép nhân với X cộng hai." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại 20 giây</span>$P=1+X$: $f(P)=(X+2)(1+X)=2+3X+X^2$.<br>$M\,(1,1,0,0)^T=(2,\ 1+2,\ 1,\ 0,\ 0)^T=(2,3,1,0,0)^T$ ✔</div>`,
            say: "Thử lại bằng một đa thức cụ thể. Lấy P bằng một cộng X, tọa độ là một, một, không, không. Trực tiếp: X cộng hai nhân một cộng X bằng hai cộng ba X cộng X bình. Bằng ma trận: dòng một là hai nhân một bằng hai; dòng hai là một nhân một cộng hai nhân một bằng ba; dòng ba là một; hai dòng cuối bằng không. Khớp." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2 — Tổng quát, đọc theo dòng", title: "Tính f(P) với P tổng quát rồi đọc hệ số (≈ 2 phút)", scenes: [
        { title: "Đồng nhất hệ số rồi đọc dòng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 2</span>Lấy $P=a_0+a_1X+a_2X^2+a_3X^3$. Khai triển $(X+2)P$ và sắp theo bậc.</div>`,
            say: "Ý b, cách hai. Em hãy dừng video, lấy P bằng a không cộng a một X cộng a hai X bình cộng a ba X lập phương, khai triển X cộng hai nhân P, gom các hệ số theo từng bậc của X. Từ đó nghĩ xem đọc ma trận như thế nào.", wait: 90 },
          { html: R`$$(X+2)P=XP+2P$$<div class="callout">$XP=a_0X+a_1X^2+a_2X^3+a_3X^4$ (dịch bậc lên 1)<br>$2P=2a_0+2a_1X+2a_2X^2+2a_3X^3$</div>`,
            say: "Bước một: tách X cộng hai nhân P thành X nhân P cộng hai nhân P. X nhân P là a không X cộng a một X bình cộng a hai X lập phương cộng a ba X mũ bốn, mỗi số hạng dịch lên một bậc. Hai nhân P là hai a không, cộng hai a một X, cộng hai a hai X bình, cộng hai a ba X lập phương." },
          { html: R`$$f(P)=2a_0+(a_0+2a_1)X+(a_1+2a_2)X^2+(a_2+2a_3)X^3+a_3X^4$$`,
            say: "Bước hai: gom theo từng bậc. Hệ số của một là hai a không. Hệ số của X là a không cộng hai a một. Hệ số của X bình là a một cộng hai a hai. Hệ số của X lập phương là a hai cộng hai a ba. Hệ số của X mũ bốn chỉ là a ba. Đây chính là tọa độ của f của P theo cơ sở đích." },
          { html: R`<div class="step"><b class="n">B3</b><span>Dòng $i$ của $M$ = hệ số của $a_0,a_1,a_2,a_3$ trong tọa độ thứ $i$:</span></div><table class="mini"><tr><td>dòng 1</td><td>$2a_0$</td><td>$(2,0,0,0)$</td></tr><tr><td>dòng 2</td><td>$a_0+2a_1$</td><td>$(1,2,0,0)$</td></tr><tr><td>dòng 3</td><td>$a_1+2a_2$</td><td>$(0,1,2,0)$</td></tr></table>`,
            say: "Bước ba: đọc theo dòng. Dòng thứ i của ma trận là hệ số của a không, a một, a hai, a ba trong tọa độ thứ i. Tọa độ thứ nhất là hai a không, nên dòng một là hai, không, không, không. Tọa độ thứ hai là a không cộng hai a một, nên dòng hai là một, hai, không, không. Tọa độ thứ ba là a một cộng hai a hai, nên dòng ba là không, một, hai, không." },
          { html: R`<table class="mini"><tr><td>dòng 4</td><td>$a_2+2a_3$</td><td>$(0,0,1,2)$</td></tr><tr><td>dòng 5</td><td>$a_3$</td><td>$(0,0,0,1)$</td></tr></table><div class="ans-line">Cùng ma trận $5\times4$ như Cách 1 ✔</div>`,
            say: "Tiếp tục. Tọa độ thứ tư là a hai cộng hai a ba, nên dòng bốn là không, không, một, hai. Tọa độ thứ năm là a ba, nên dòng năm là không, không, không, một. Ghép năm dòng lại ta được đúng ma trận năm nhân bốn như ở cách một. Hai cách trùng nhau, đó cũng là một phép thử lẫn nhau." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 3 ================= */
      { sec: "Ý c) — Cách 3 — Lập luận bậc đa thức", title: "Ker chỉ bằng một dòng lập luận (≈ 20 giây)", scenes: [
        { title: "Tích khác 0 thì có bậc", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c), Cách 3</span>Giả sử $P\neq0$. So sánh bậc của $(X+2)P$ với bậc của $P$. Từ đó suy ra $\operatorname{Ker}f$.</div>`,
            say: "Ý c, cách ba. Em hãy dừng video. Giả sử P là một đa thức khác không. Hãy tính bậc của X cộng hai nhân P theo bậc của P, rồi rút ra kết luận về hạt nhân. Gợi ý: một đa thức khác không thì có bậc, và đa thức không thì không có bậc.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>Giả sử $P\neq0$ với $\deg P=d\ge0$. Vì $X+2\neq0$ có bậc 1:</span></div>$$\deg\big((X+2)P\big)=1+d\ge1$$`,
            say: "Bước một. Giả sử P khác không, bậc của P là d, với d lớn hơn hoặc bằng không. Đa thức X cộng hai khác không và có bậc một. Theo công thức bậc của tích ở chương không, bậc của X cộng hai nhân P bằng một cộng d, và nó lớn hơn hoặc bằng một." },
          { html: R`<div class="step"><b class="n">B2</b><span>Có bậc $\ge1$ ⇒ $(X+2)P$ <b>khác đa thức 0</b> ⇒ $f(P)\neq0$.</span></div><div class="callout">Vậy nếu $f(P)=0$ thì buộc $P=0$.</div>`,
            say: "Bước hai. Một đa thức có bậc, tức là có hệ số khác không, thì không thể là đa thức không. Vậy f của P khác không với mọi P khác không. Nói ngược lại: nếu f của P bằng không thì P phải bằng không." },
          { html: R`<div class="ans-line">$\operatorname{Ker}f=\{0\}$ ⇒ $f$ đơn ánh, $\operatorname{rank}f=4-0=4$</div><div class="callout">Vì $4\lt5=\dim\mathbb R_4[X]$ nên $f$ <b>không</b> toàn ánh.</div>`,
            say: "Kết luận: hạt nhân của f chỉ gồm đa thức không. Vậy f đơn ánh. Theo định lý số chiều, hạng của f bằng bốn trừ không, bằng bốn. Vì bốn nhỏ hơn năm, là số chiều của không gian đích, nên f không toàn ánh. Đây là câu hỏi phụ rất hay gặp trong đề, em nhớ trả lời luôn." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 4 ================= */
      { sec: "Ý c) — Cách 4 — Hạng ma trận", title: "Dùng ma trận vừa tìm để đối chiếu (≈ 1 phút)", scenes: [
        { title: "Giải hệ M·x = 0", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c), Cách 4</span>Tìm $a_0,\dots,a_3$ để $M\,(a_0,a_1,a_2,a_3)^T=0$. Gợi ý: bắt đầu từ dòng cuối.</div>`,
            say: "Ý c, cách bốn. Dùng chính ma trận ở ý b. P thuộc hạt nhân khi và chỉ khi M nhân cột tọa độ của P bằng cột không. Em hãy dừng video và giải hệ năm phương trình bốn ẩn này. Gợi ý: bắt đầu từ dòng cuối, vì nó chỉ có một ẩn.", wait: 90 },
          { html: R`$$\begin{cases}2a_0=0\\a_0+2a_1=0\\a_1+2a_2=0\\a_2+2a_3=0\\a_3=0\end{cases}$$`,
            say: "Hệ phương trình viết ra từ năm dòng của ma trận. Dòng một: hai a không bằng không. Dòng hai: a không cộng hai a một bằng không. Dòng ba: a một cộng hai a hai bằng không. Dòng bốn: a hai cộng hai a ba bằng không. Dòng năm: a ba bằng không." },
          { html: R`<div class="step"><b class="n">B1</b><span>Dòng 5: $a_3=0$.</span></div><div class="step"><b class="n">B2</b><span>Dòng 4: $a_2=-2a_3=0$.</span></div><div class="step"><b class="n">B3</b><span>Dòng 3: $a_1=-2a_2=0$; dòng 2: $a_0=-2a_1=0$.</span></div>`,
            say: "Giải ngược từ dưới lên. Dòng năm cho a ba bằng không. Thế vào dòng bốn: a hai bằng trừ hai nhân a ba, bằng không. Thế vào dòng ba: a một bằng trừ hai nhân a hai, bằng không. Thế vào dòng hai: a không bằng trừ hai nhân a một, bằng không. Dòng một cũng thỏa mãn. Vậy cả bốn ẩn đều bằng không." },
          { html: R`<div class="ans-line">Chỉ có nghiệm $0$ ⇒ $\operatorname{Ker}f=\{0\}$, $\operatorname{rank}M=4$</div><div class="callout">Nhìn nhanh: bốn dòng cuối là khối <b>tam giác dưới, đường chéo toàn 1</b> ⇒ hạng $\ge4$ ⇒ cột độc lập.</div>`,
            say: "Kết luận như cách ba: hệ chỉ có nghiệm không, nên hạt nhân bằng không, hạng của ma trận bằng bốn. Có một cách nhìn nhanh hơn: bốn dòng cuối của ma trận tạo thành khối tam giác với đường chéo toàn số một, nên định thức khối đó bằng một khác không, hạng ít nhất là bốn. Hạng tối đa cũng chỉ là bốn vì chỉ có bốn cột." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>b1. Ảnh từng đơn thức</td><td>IV §2.2</td><td>≈ 2 phút</td><td>mặc định</td></tr><tr><td>b2. Tổng quát, đọc dòng</td><td>0, II</td><td>≈ 2 phút</td><td>muốn có công thức</td></tr><tr><td>c3. Bậc</td><td>0</td><td>≈ 20 giây</td><td>Ker của nhân đa thức</td></tr><tr><td>c4. Hạng</td><td>II</td><td>≈ 1 phút</td><td>đã có ma trận</td></tr></table>`,
            say: "Bảng so sánh. Ý b, cách một mất khoảng hai phút, dùng mục hai chấm hai của chương bốn. Cách hai cũng khoảng hai phút, dùng đồng nhất hệ số, cho ta thêm công thức tổng quát. Ý c, cách ba chỉ mất khoảng hai mươi giây, dùng chương không. Cách bốn mất khoảng một phút, dùng hạng ma trận ở chương hai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>b) Cách 1</b> — ít sai nhất, quy luật “dịch xuống một ô” giúp kiểm tra.<br><b>c) Cách 3</b> — một dòng; thêm một câu khớp với hạng 4 của ma trận.</div>`,
            say: "Cho bài này: ý b chọn cách một, vì ít sai nhất và còn nhìn ra quy luật dịch xuống một ô để tự kiểm tra. Ý c chọn cách ba, chỉ một dòng lập luận về bậc, rồi nói thêm một câu là phù hợp với hạng bốn của ma trận. Cách ba nhanh hơn cách bốn ba lần, mà không cần tới ma trận." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① Đa thức: tính ảnh <b>từng đơn thức</b> rồi xếp cột.<br>② Ker của nhân với đa thức / các phép làm <b>tăng bậc</b>: lập luận bậc.<br>③ Ker của đạo hàm, thế $X+h$…: dùng ma trận hoặc đồng nhất hệ số.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: trên không gian đa thức, luôn tính ảnh của từng đơn thức rồi xếp thành cột. Hai: nếu f là nhân với một đa thức khác không, hoặc phép nào làm tăng bậc, thì tìm hạt nhân bằng lập luận bậc. Ba: nếu f là đạo hàm hay thế X cộng h, thì lập luận bậc không dùng được ngay, em chuyển sang ma trận hoặc đồng nhất hệ số." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh ma trận “nhân với $X+c$”</span>Luôn có dạng <b>hai đường chéo</b>: $c$ trên đường chéo chính, $1$ ngay dưới nó. Ở đây $c=2$.</div><div class="callout">Viết được ngay ma trận trong 20 giây, rồi kiểm tra bằng một đa thức cụ thể.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Ma trận của phép nhân với X cộng c, trong cơ sở chính tắc, luôn có hai đường chéo: số c nằm trên đường chéo chính, số một nằm ngay dưới. Ở bài này c bằng hai. Thấy dạng đề này, em có thể viết ngay ma trận trong hai mươi giây, rồi kiểm tra bằng một đa thức cụ thể." },
          { html: R`<div class="box sum"><span class="lbl">⚡ So số chiều trước</span>$\dim$ nguồn $=4\lt5=\dim$ đích ⇒ $f$ <b>không thể toàn ánh</b>, bất kể công thức.</div><div class="box sum"><span class="lbl">⚡ Kiểm tra cột cuối</span>Cột cuối của $M$ phải là $f(X^3)=2X^3+X^4$: $(0,0,0,2,1)$.</div>`,
            say: "Mẹo thứ hai: so số chiều trước khi làm gì. Số chiều nguồn là bốn, nhỏ hơn số chiều đích là năm, nên f không thể toàn ánh, bất kể công thức là gì. Mẹo thứ ba: kiểm tra cột cuối. Cột cuối phải là f của X lập phương, bằng hai X lập phương cộng X mũ bốn, tức là không, không, không, hai, một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — nhầm cỡ ma trận</span>Viết ma trận $4\times5$ (dòng = nguồn). Đúng là $5\times4$: <b>dòng = chiều đích, cột = chiều nguồn</b>.</div><div class="box warn"><span class="lbl">Bẫy 2 — xếp dòng thay cột</span>Ảnh $f(X^j)$ phải thành <b>cột</b>. Xếp dòng sẽ ra ma trận chuyển vị, cỡ $4\times5$ — sai.</div>`,
            say: "Bây giờ là các lỗi hay gặp. Bẫy thứ nhất: nhầm cỡ ma trận, viết bốn nhân năm. Đúng là năm nhân bốn: số dòng bằng số chiều của không gian đích, số cột bằng số chiều của không gian nguồn. Bẫy thứ hai: xếp các ảnh thành dòng thay vì cột, sẽ ra ma trận chuyển vị, cỡ bốn nhân năm, sai hoàn toàn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — “ma trận không vuông nên Ker khác 0”</span>Sai! Ker bằng $0$ ⇔ các <b>cột</b> độc lập. Ở đây 4 cột độc lập nên $\operatorname{Ker}f=\{0\}$.</div><div class="box warn"><span class="lbl">Bẫy 4 — quên $\dim=n+1$</span>$\dim\mathbb R_3[X]=4$, không phải 3.</div>`,
            say: "Bẫy thứ ba: nghĩ rằng ma trận không vuông thì hạt nhân phải khác không. Sai. Hạt nhân bằng không khi và chỉ khi các cột độc lập. Ma trận này có bốn cột độc lập, nên hạt nhân bằng không, dù ma trận không vuông. Bẫy thứ tư: quên cộng một khi tính số chiều. R ba của X có số chiều là bốn, chứ không phải ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 15", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span><ul><li>a) $f(\alpha P+\beta Q)=\alpha f(P)+\beta f(Q)$ ⇒ tuyến tính.</li><li>b) $M(f)=\begin{pmatrix}2&0&0&0\\1&2&0&0\\0&1&2&0\\0&0&1&2\\0&0&0&1\end{pmatrix}$ ($5\times4$)</li><li>c) $\operatorname{Ker}f=\{0\}$, $\operatorname{rank}f=4$, không toàn ánh.</li></ul></div>`,
            say: "Tóm tắt Bài mười lăm. Ý a: dùng phân phối của phép nhân đa thức, chứng minh f của alpha P cộng beta Q bằng alpha f của P cộng beta f của Q, nhớ kiểm tra f của P có bậc không quá bốn. Ý b: ma trận năm nhân bốn hai đường chéo, hai trên đường chéo chính, một ngay dưới. Ý c: hạt nhân bằng không, hạng bằng bốn, f không toàn ánh." },
          { html: R`<div class="callout">🎯 Đề thi: ý b dùng <b>Cách 1</b> (tính từng đơn thức, xếp cột); ý c dùng <b>Cách 3</b> (một dòng bậc đa thức). Luôn nhắc: ma trận $5\times4$, $\dim$ nguồn $4\lt5$ ⇒ không toàn ánh.</div>`,
            say: "Chiến lược thi: ý b dùng cách một, tính từng đơn thức rồi xếp cột. Ý c dùng cách ba, một dòng lập luận về bậc. Và luôn nhắc thêm ma trận cỡ năm nhân bốn, số chiều nguồn nhỏ hơn số chiều đích nên không toàn ánh. Hẹn gặp em ở Bài mười sáu, cùng dạng nhưng có thêm đạo hàm cấp hai, cần đọc đề thật kỹ." }
        ]}
      ]}
    ]
  };
})();
