/* Video giải bài — Chương 4, e16: Bài 16 — Giáo trình (f(P)=X²P''−2P+XP: tuyến tính, ma trận 4×3, Ker) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e16"] = {
    id: "g-e16", title: "Bài 16 — Ánh xạ f(P) = X²P'' − 2P + XP trên không gian đa thức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 16 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tương tự bài trên cho $f:\mathbb R_2[X]\to\mathbb R_3[X]$,<br>$$f(P(X))=X^2P''(X)-2P(X)+XP(X).$$</div><div class="callout">“Tương tự bài trên” = Bài 15: a) tuyến tính, b) ma trận trong cơ sở chính tắc, c) $\operatorname{Ker}f$.</div>`,
            say: "Chào em. Hôm nay thầy giải chậm Bài mười sáu của giáo trình. Đề chỉ có một dòng: tương tự bài trên cho ánh xạ f đi từ R hai của X vào R ba của X, f của P bằng X bình nhân P hai phẩy, trừ hai P, cộng X nhân P. Chữ tương tự bài trên nghĩa là phải làm đủ ba ý của Bài mười lăm: chứng minh tuyến tính, tìm ma trận trong cơ sở chính tắc, và tìm hạt nhân." },
          { html: R`<div class="chips"><span class="chip c1">nguồn $\mathbb R_2[X]$: 3 chiều</span><span class="chip c2">đích $\mathbb R_3[X]$: 4 chiều</span><span class="chip c3">có $P''$, có $-2P$</span></div><div class="callout">Ma trận sẽ có <b>4 dòng, 3 cột</b>. Chú ý: số hạng giữa là $-2P$, <b>không phải</b> $-2P'$ như ví dụ 2.2f.</div>`,
            say: "Gạch chân dữ kiện. Nguồn là R hai của X, ba chiều, cơ sở một, X, X bình. Đích là R ba của X, bốn chiều. Nên ma trận có bốn dòng, ba cột. Và một chi tiết rất dễ nhầm: số hạng ở giữa là trừ hai P, chứ không phải trừ hai P phẩy. Ví dụ hai chấm hai f trong giáo trình có trừ hai P phẩy, đó là một bài khác. Đọc kỹ đề là bước đầu tiên." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>a) 1 cách (định nghĩa). b) 1 cách (ảnh từng đơn thức).<br>c) <b>3 cách</b>: đồng nhất hệ số · lập luận bậc · hạng ma trận.<br>Cuối video: cách nào nhanh nhất khi thi.</div>`,
            say: "Kế hoạch video. Ý a dùng định nghĩa. Ý b tính ảnh từng đơn thức rồi xếp cột. Ý c có tới ba cách: đồng nhất hệ số, lập luận về bậc, và dùng hạng ma trận. Thầy sẽ giải cả ba để em thấy chênh lệch thời gian, và cuối video chỉ ra cách nào nên chọn khi đi thi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — ma trận trên không gian đa thức", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8</span>$f$ cho bởi <b>đạo hàm, nhân với đa thức, thế $X+h$…</b> trên $\mathbb R_n[X]$, cơ sở $1,X,X^2,\dots$ ⇒ tính ảnh <b>từng đơn thức</b>, xếp tọa độ thành cột.</div><div class="callout">Bài 16 giống Bài 15, chỉ khác công thức của $f$.</div>`,
            say: "Bài này thuộc dạng tám: ánh xạ trên không gian đa thức. Dấu hiệu là f được cho bằng các phép toán như đạo hàm, nhân với đa thức, hay thay X bằng X cộng h, và cơ sở là các đơn thức một, X, X bình. Cách làm chung: tính ảnh từng đơn thức rồi xếp tọa độ thành cột. Bài mười sáu giống hệt bài mười lăm, chỉ khác công thức của f." },
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách</b></td><td><b>Kiến thức</b></td></tr><tr><td>a)</td><td>Định nghĩa (L)</td><td>Ch. IV §1.1</td></tr><tr><td>b)</td><td>1. Ảnh từng đơn thức</td><td>Ch. IV §2.2</td></tr><tr><td>c)</td><td>2. Đồng nhất hệ số</td><td>Ch. 0</td></tr><tr><td>c)</td><td>3. Bậc đa thức</td><td>Ch. 0</td></tr><tr><td>c)</td><td>4. Hạng ma trận</td><td>Ch. II</td></tr></table>`,
            say: "Bản đồ các cách giải. Ý a: định nghĩa, chương bốn mục một chấm một. Ý b: cách một, ảnh từng đơn thức, mục hai chấm hai. Ý c: cách hai, đồng nhất hệ số, chương không. Cách ba, lập luận bậc đa thức, cũng ở chương không. Cách bốn, hạng ma trận, ở chương hai. Mỗi cách dùng kiến thức của một chương khác nhau, nên em cần nhớ cả bốn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho mọi cách", scenes: [
        { title: "Đạo hàm cấp hai và bậc đa thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Lớp 11–12 — Đạo hàm</span>$(X^n)'=nX^{n-1}$, $(X^n)''=n(n-1)X^{n-2}$. Đạo hàm tuyến tính: $(\alpha P+\beta Q)''=\alpha P''+\beta Q''$.<br>$1''=0$, $X''=0$, $(X^2)''=2$.</div>`,
            say: "Lý thuyết thứ nhất, kiến thức lớp mười hai. Đạo hàm của X mũ n là n nhân X mũ n trừ một. Đạo hàm cấp hai là n nhân n trừ một, nhân X mũ n trừ hai. Đạo hàm là phép tuyến tính. Cụ thể trong bài này: đạo hàm cấp hai của một bằng không, của X bằng không, của X bình bằng hai. Đó là tất cả những gì ta cần." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 — Bậc</span>$\deg(XP)=\deg P+1$ nếu $P\neq0$. Tổng hai đa thức có bậc $\le d$ thì có bậc $\le d$.<br>Đa thức khác $0$ có bậc, nên <b>khác đa thức 0</b>. Hai đa thức bằng nhau ⇔ hệ số cùng bậc bằng nhau.</div>`,
            say: "Lý thuyết thứ hai, chương không. Nếu P khác không thì bậc của X nhân P bằng bậc của P cộng một. Tổng của hai đa thức có bậc không quá d thì cũng có bậc không quá d. Đa thức khác không thì có bậc, nên nó khác đa thức không. Hai đa thức bằng nhau khi và chỉ khi các hệ số cùng bậc bằng nhau: đó là đồng nhất hệ số." }
        ]},
        { title: "Tuyến tính, ma trận biểu diễn, Ker", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.1</span>$f(\alpha P+\beta Q)=\alpha f(P)+\beta f(Q)$. Tổng, tích với số của ánh xạ tuyến tính là tuyến tính.</div><div class="box thm"><span class="lbl">Ch. IV §2.2</span>Cột $j$ của $M$ = tọa độ của $f(e_j)$ trong cơ sở đích.</div>`,
            say: "Lý thuyết thứ ba, chương bốn. Định nghĩa tuyến tính ở mục một chấm một. Hệ quả hữu ích: tổng của các ánh xạ tuyến tính, và tích của ánh xạ tuyến tính với một số, vẫn là tuyến tính. Mục hai chấm hai: ma trận biểu diễn có cột thứ j là tọa độ của f của e j trong cơ sở đích. Đây là công thức ta dùng ở ý b." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 và Ch. II</span>$\operatorname{Ker}f=\{P:f(P)=0\}$; $f$ đơn ánh $\iff\operatorname{Ker}f=0$.<br>$\dim\operatorname{Ker}f+\operatorname{rank}f=\dim\text{nguồn}$; $\operatorname{rank}f$ = hạng ma trận = cấp lớn nhất của định thức con khác 0 (Ch. V).</div>`,
            say: "Lý thuyết thứ tư. Hạt nhân của f là tập các P mà f của P bằng không. Ánh xạ tuyến tính đơn ánh khi và chỉ khi hạt nhân bằng không. Định lý số chiều nói số chiều hạt nhân cộng hạng của f bằng số chiều nguồn. Hạng của f là hạng ma trận biểu diễn, và hạng bằng cấp lớn nhất của định thức con khác không, chương năm. Ta sẽ dùng ở cách bốn." }
        ]}
      ]},

      /* ================= Ý a) ================= */
      { sec: "Ý a) — Định nghĩa", title: "Chứng minh f tuyến tính (≈ 2 phút)", scenes: [
        { title: "Kiểm tra điều kiện (L)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Chứng minh $f$ tuyến tính và $f(P)\in\mathbb R_3[X]$ với mọi $P\in\mathbb R_2[X]$.</div>`,
            say: "Ý a. Em hãy dừng video và tự làm. Hai việc: một, kiểm tra f của P nằm trong R ba của X khi P thuộc R hai của X. Hai, chứng minh f của alpha P cộng beta Q bằng alpha f của P cộng beta f của Q. Nhớ là đạo hàm cấp hai cũng là phép tuyến tính.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\deg P\le2\Rightarrow\deg(X^2P'')\le2$ (vì $P''$ hằng), $\deg(XP)\le3$, $\deg(-2P)\le2$.</span></div><div class="callout">Vậy $f(P)\in\mathbb R_3[X]$ ✔</div>`,
            say: "Bước một: kiểm tra ánh xạ xác định đúng. P có bậc không quá hai, nên P hai phẩy là một hằng số, X bình nhân P hai phẩy có bậc không quá hai. X nhân P có bậc không quá ba. Trừ hai P có bậc không quá hai. Tổng của ba đa thức này có bậc không quá ba, tức là thuộc R ba của X. Đúng như đề cho." },
          { html: R`<div class="step"><b class="n">B2</b><span>Lấy $P,Q\in\mathbb R_2[X]$, $\alpha,\beta\in\mathbb R$. Vì $(\alpha P+\beta Q)''=\alpha P''+\beta Q''$:</span></div>$$f(\alpha P+\beta Q)=X^2(\alpha P''+\beta Q'')-2(\alpha P+\beta Q)+X(\alpha P+\beta Q)$$`,
            say: "Bước hai: lấy P, Q bất kỳ và alpha, beta bất kỳ. Vì đạo hàm cấp hai là tuyến tính, đạo hàm cấp hai của alpha P cộng beta Q bằng alpha P hai phẩy cộng beta Q hai phẩy. Thay vào công thức của f, ta viết được f của alpha P cộng beta Q là X bình nhân alpha P hai phẩy cộng beta Q hai phẩy, trừ hai nhân alpha P cộng beta Q, cộng X nhân alpha P cộng beta Q." },
          { html: R`$$=\alpha\big(X^2P''-2P+XP\big)+\beta\big(X^2Q''-2Q+XQ\big)$$<div class="ans-line">$=\alpha f(P)+\beta f(Q)$ ⇒ $f$ tuyến tính.</div>`,
            say: "Bước ba: phân phối rồi gom các số hạng chứa alpha lại, các số hạng chứa beta lại. Ta được alpha nhân, X bình P hai phẩy trừ hai P cộng X P, cộng beta nhân, X bình Q hai phẩy trừ hai Q cộng X Q. Biểu thức trong mỗi ngoặc chính là f của P và f của Q. Vậy f là ánh xạ tuyến tính." },
          { html: R`<div class="box ex"><span class="lbl">Cách nhìn nhanh</span>$f=\underbrace{M_{X^2}\circ D^2}_{\text{tuyến tính}}-2\iota+M_X$: tổng của các ánh xạ tuyến tính (đạo hàm, nhân với đa thức, nhân với số).</div>`,
            say: "Cách nhìn nhanh, để em nhớ về sau. f là tổng của ba ánh xạ: phép lấy đạo hàm cấp hai rồi nhân với X bình, phép nhân P với trừ hai, và phép nhân với X. Mỗi phép đó đều tuyến tính, nên tổng cũng tuyến tính. Khi thi em vẫn nên trình bày một lần theo định nghĩa như trên cho chắc điểm." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1 — Ảnh từng đơn thức", title: "Tính f(1), f(X), f(X²) rồi xếp cột (≈ 2 phút)", scenes: [
        { title: "Ảnh của ba đơn thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Tính $f(1),f(X),f(X^2)$, viết tọa độ theo $(1,X,X^2,X^3)$ và xếp thành cột.</div>`,
            say: "Ý b. Em hãy dừng video và tính ba ảnh: f của một, f của X, f của X bình. Chú ý f của X bình có hai số hạng triệt tiêu nhau, rất dễ tính nhầm. Viết tọa độ theo cơ sở đích một, X, X bình, X lập phương, rồi xếp thành ba cột.", wait: 120 },
          { html: R`<div class="step"><b class="n">B1</b><span>$P=1$: $P''=0$ ⇒ $f(1)=0-2\cdot1+X\cdot1=-2+X$.</span></div>$$f(1)\ \to\ \begin{pmatrix}-2\\1\\0\\0\end{pmatrix}$$`,
            say: "Bước một. P bằng một, đạo hàm cấp hai bằng không. Nên f của một bằng không, trừ hai nhân một, cộng X nhân một, bằng trừ hai cộng X. Tọa độ theo cơ sở đích: hệ số của một là trừ hai, của X là một, còn lại không. Cột thứ nhất là trừ hai, một, không, không." },
          { html: R`<div class="step"><b class="n">B2</b><span>$P=X$: $P''=0$ ⇒ $f(X)=0-2X+X\cdot X=-2X+X^2$.</span></div>$$f(X)\ \to\ \begin{pmatrix}0\\-2\\1\\0\end{pmatrix}$$`,
            say: "Bước hai. P bằng X, đạo hàm cấp hai cũng bằng không. Nên f của X bằng không, trừ hai X, cộng X nhân X, bằng trừ hai X cộng X bình. Hệ số của một là không, của X là trừ hai, của X bình là một. Cột thứ hai là không, trừ hai, một, không." },
          { html: R`<div class="step"><b class="n">B3</b><span>$P=X^2$: $P''=2$ ⇒ $X^2P''=2X^2$.</span></div><div class="step"><b class="n">B4</b><span>$f(X^2)=2X^2-2X^2+X\cdot X^2=X^3$.</span></div>`,
            say: "Bước ba. P bằng X bình, đạo hàm cấp hai bằng hai, nên X bình nhân P hai phẩy bằng hai X bình. Bước bốn. f của X bình bằng hai X bình, trừ hai X bình, cộng X nhân X bình. Hai số hạng đầu triệt tiêu nhau: hai X bình trừ hai X bình bằng không. Còn lại chỉ X lập phương." },
          { html: R`$$f(X^2)=X^3\ \to\ \begin{pmatrix}0\\0\\0\\1\end{pmatrix}$$<div class="callout">Cột thứ ba chỉ có một số $1$ ở dòng cuối — hai số hạng đã triệt tiêu.</div>`,
            say: "Tọa độ của X lập phương theo cơ sở đích: các hệ số của một, X, X bình đều bằng không, hệ số của X lập phương bằng một. Cột thứ ba là không, không, không, một. Em thấy đây là chỗ dễ sai nhất của bài: nếu quên số hạng trừ hai P hoặc quên đạo hàm cấp hai, cột ba sẽ sai ngay." },
          { html: R`$$M(f)=\begin{pmatrix}-2&0&0\\1&-2&0\\0&1&0\\0&0&1\end{pmatrix}$$<div class="ans-line">Ma trận $4\times3$</div>`,
            say: "Bước năm: xếp ba cột cạnh nhau. Ta được ma trận bốn dòng ba cột. Dòng một là trừ hai, không, không. Dòng hai là một, trừ hai, không. Dòng ba là không, một, không. Dòng bốn là không, không, một. So với Bài mười lăm, cột thứ ba ở đây đặc biệt vì hai số hạng triệt tiêu." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại 20 giây</span>$P=1+X+X^2$: $P''=2$, $f(P)=2X^2-2-2X-2X^2+X+X^2+X^3=-2-X+X^2+X^3$.<br>$M\,(1,1,1)^T=(-2,\ 1-2,\ 1,\ 1)^T=(-2,-1,1,1)^T$ ✔</div>`,
            say: "Thử lại bằng một đa thức cụ thể: P bằng một cộng X cộng X bình. Trực tiếp: X bình nhân hai là hai X bình; trừ hai P là trừ hai, trừ hai X, trừ hai X bình; X nhân P là X cộng X bình cộng X lập phương. Cộng lại: trừ hai, trừ X, cộng X bình, cộng X lập phương. Bằng ma trận: trừ hai; một trừ hai bằng trừ một; một; một. Khớp." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 2 ================= */
      { sec: "Ý c) — Cách 2 — Đồng nhất hệ số", title: "Ker bằng cách giải f(P) = 0 (≈ 1 phút)", scenes: [
        { title: "Viết f(P) tổng quát rồi cho bằng 0", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c), Cách 2</span>Với $P=a_0+a_1X+a_2X^2$, tính $f(P)$ theo $a_0,a_1,a_2$ rồi giải $f(P)=0$.</div>`,
            say: "Ý c, cách hai: đồng nhất hệ số. Em hãy dừng video. Lấy P bằng a không cộng a một X cộng a hai X bình, tính f của P theo các hệ số a, rồi cho bằng đa thức không và đồng nhất hệ số các bậc. Kết luận về hạt nhân.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$P''=2a_2$ ⇒ $X^2P''=2a_2X^2$.</span></div><div class="step"><b class="n">B2</b><span>$-2P=-2a_0-2a_1X-2a_2X^2$; $XP=a_0X+a_1X^2+a_2X^3$.</span></div>`,
            say: "Bước một: P hai phẩy bằng hai a hai, nên X bình nhân P hai phẩy bằng hai a hai X bình. Bước hai: trừ hai P bằng trừ hai a không, trừ hai a một X, trừ hai a hai X bình. Và X nhân P bằng a không X, cộng a một X bình, cộng a hai X lập phương." },
          { html: R`$$f(P)=-2a_0+(a_0-2a_1)X+a_1X^2+a_2X^3$$<div class="callout">Hệ số $X^2$: $2a_2-2a_2+a_1=a_1$ — hai số hạng với $a_2$ triệt tiêu.</div>`,
            say: "Bước ba: cộng lại và gom theo bậc. Hệ số của một là trừ hai a không. Hệ số của X là a không trừ hai a một. Hệ số của X bình là hai a hai, trừ hai a hai, cộng a một, bằng a một, vì hai số hạng chứa a hai triệt tiêu. Hệ số của X lập phương là a hai. Đây cũng chính là cột tọa độ M nhân a." },
          { html: R`$$\begin{cases}-2a_0=0\\a_0-2a_1=0\\a_1=0\\a_2=0\end{cases}$$<div class="ans-line">$a_0=a_1=a_2=0$ ⇒ $\operatorname{Ker}f=\{0\}$</div>`,
            say: "Bước bốn: f của P bằng không khi và chỉ khi mọi hệ số bằng không. Ta có hệ: trừ hai a không bằng không, suy ra a không bằng không. a một bằng không. a hai bằng không. Phương trình thứ hai a không trừ hai a một bằng không cũng thỏa mãn. Vậy hạt nhân chỉ có đa thức không, và hạng của f bằng ba." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 3 ================= */
      { sec: "Ý c) — Cách 3 — Lập luận bậc đa thức", title: "Ker chỉ bằng một đoạn lập luận ngắn (≈ 20 giây)", scenes: [
        { title: "Số hạng XP quyết định bậc", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c), Cách 3</span>Giả sử $\deg P=d$. So sánh bậc của $XP$ với bậc của $X^2P''-2P$. Suy ra bậc của $f(P)$.</div>`,
            say: "Ý c, cách ba. Em hãy dừng video. Giả sử P khác không và có bậc d. Hãy so sánh bậc của X nhân P với bậc của hai số hạng còn lại, X bình P hai phẩy trừ hai P. Từ đó suy ra bậc của f của P, và kết luận.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\deg(XP)=d+1$, hệ số cao nhất là hệ số cao nhất của $P$ (khác 0).</span></div><div class="step"><b class="n">B2</b><span>$\deg(X^2P'')\le d$ và $\deg(-2P)=d$ ⇒ $\deg(X^2P''-2P)\le d$.</span></div>`,
            say: "Bước một: X nhân P có bậc d cộng một, hệ số cao nhất là hệ số cao nhất của P, khác không. Bước hai: P hai phẩy có bậc d trừ hai nếu d từ hai trở lên, hoặc bằng không nếu d nhỏ hơn hai. Nên X bình nhân P hai phẩy có bậc không quá d. Số hạng trừ hai P có bậc đúng d. Vậy hai số hạng này cộng lại có bậc không quá d." },
          { html: R`<div class="step"><b class="n">B3</b><span>Số hạng bậc $d+1$ chỉ đến từ $XP$ ⇒ $\deg f(P)=d+1\ge1$ ⇒ $f(P)\neq0$.</span></div><div class="ans-line">$P\neq0\Rightarrow f(P)\neq0$ ⇒ $\operatorname{Ker}f=\{0\}$</div>`,
            say: "Bước ba: vì hai số hạng kia có bậc không quá d, nên hệ số của X mũ d cộng một trong f của P chỉ đến từ X nhân P, và nó khác không. Vậy f của P có bậc đúng d cộng một, lớn hơn hoặc bằng một, nên khác đa thức không. Tóm lại P khác không thì f của P khác không, tức hạt nhân của f chỉ gồm đa thức không." },
          { html: R`<div class="callout">Cách 3 không cần tính $f(P)$, không cần ma trận. Nhưng trong bài này nó dài hơn bài 15 một chút vì phải xử lý $X^2P''$ và $-2P$.</div>`,
            say: "Nhận xét. Cách ba không cần tính f của P tổng quát, cũng không cần ma trận, chỉ cần so sánh bậc. Với bài này nó dài hơn bài mười lăm một chút, vì ta phải xử lý hai số hạng X bình P hai phẩy và trừ hai P. Nhưng ý tưởng chỉ có một: số hạng X nhân P là số hạng duy nhất có bậc cao nhất." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 4 ================= */
      { sec: "Ý c) — Cách 4 — Hạng ma trận", title: "Kiểm lại bằng định thức con (≈ 1 phút)", scenes: [
        { title: "Hạng của ma trận 4×3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c), Cách 4</span>Tìm một định thức con cấp 3 khác 0 của $M$ để kết luận $\operatorname{rank}M=3$.</div>`,
            say: "Ý c, cách bốn: dùng hạng của ma trận ở ý b. Ma trận có bốn dòng ba cột, nên hạng tối đa là ba. Em hãy dừng video và tìm một định thức con cấp ba khác không, bằng cách chọn ba trong bốn dòng.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>Chọn các dòng 1, 2, 4 của $M$:</span></div>$$\begin{vmatrix}-2&0&0\\1&-2&0\\0&0&1\end{vmatrix}$$`,
            say: "Bước một: chọn dòng một, dòng hai và dòng bốn của ma trận M, bỏ dòng ba. Ta được ma trận ba nhân ba: dòng một trừ hai, không, không; dòng hai một, trừ hai, không; dòng ba không, không, một. Ma trận này là tam giác dưới." },
          { html: R`$$\det=(-2)\cdot(-2)\cdot1=4\neq0$$<div class="ans-line">$\operatorname{rank}M=3$ ⇒ $\dim\operatorname{Ker}f=3-3=0$</div>`,
            say: "Bước hai: định thức của ma trận tam giác bằng tích các phần tử trên đường chéo: trừ hai nhân trừ hai nhân một bằng bốn, khác không. Vậy hạng của M bằng ba. Theo định lý số chiều, số chiều hạt nhân bằng ba trừ ba, bằng không. Hạt nhân chỉ có đa thức không." },
          { html: R`<div class="callout">$\operatorname{rank}f=3\lt4=\dim\mathbb R_3[X]$ ⇒ $f$ đơn ánh nhưng <b>không toàn ánh</b>. Ví dụ $1\notin\operatorname{Im}f$.</div>`,
            say: "Hệ quả: hạng của f bằng ba, nhỏ hơn số chiều không gian đích là bốn, nên f đơn ánh nhưng không toàn ánh. Nếu đề hỏi thêm, em có thể nêu một ví dụ: đa thức hằng số một không nằm trong ảnh của f. Thật vậy, f của P có hệ số của X bình là a một, và hệ số của X là a không trừ hai a một. Cả hai bằng không thì a một và a không đều bằng không, khi đó hệ số tự do cũng bằng không, không thể bằng một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>b1. Ảnh từng đơn thức</td><td>IV §2.2</td><td>≈ 2 phút</td><td>luôn dùng</td></tr><tr><td>c2. Đồng nhất hệ số</td><td>0</td><td>≈ 1 phút</td><td>không cần ma trận</td></tr><tr><td>c3. Bậc</td><td>0</td><td>≈ 20 giây</td><td>có số hạng tăng bậc</td></tr><tr><td>c4. Hạng</td><td>II, V</td><td>≈ 1 phút</td><td>đã có ma trận</td></tr></table>`,
            say: "Bảng so sánh. Ý b, cách một mất khoảng hai phút. Ý c, cách hai là đồng nhất hệ số, khoảng một phút, chương không. Cách ba là lập luận bậc, khoảng hai mươi giây, cũng chương không. Cách bốn dùng hạng ma trận, khoảng một phút, chương hai và chương năm, và chỉ tiện khi ta đã có sẵn ma trận từ ý b." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>b) Cách 1.</b> <b>c) Cách 3</b> (một câu, không tính toán) — hoặc <b>Cách 2</b> nếu em chưa chắc về lập luận bậc: nó an toàn vì chỉ cần giải bốn phương trình đơn giản.</div>`,
            say: "Cho bài này: ý b chọn cách một. Ý c chọn cách ba vì nhanh nhất, một câu lập luận. Nhưng nếu em chưa tự tin về lập luận bậc, cách hai vẫn rất an toàn: chỉ cần viết f của P tổng quát, cho bằng không, giải bốn phương trình đơn giản, và f của P tổng quát chính là kết quả em cần đối chiếu với ma trận ở ý b." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Ker của $f$ có số hạng <b>nâng bậc</b> ($XP$, $(X+2)P$…) mà các số hạng khác không nâng: cách <b>bậc</b>.<br>② Ker của đạo hàm / thế $X+h$ / mọi $f$ hạ bậc: cách <b>hệ số</b> hoặc <b>ma trận</b>.<br>③ Đã có ma trận $m\times n$: đếm hạng bằng định thức con (Ch. V) hoặc Gauss (Ch. II).</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: nếu f có một số hạng làm tăng bậc, như X nhân P, mà các số hạng khác không làm tăng bậc, thì dùng lập luận bậc. Hai: nếu f hạ bậc, như đạo hàm, hay thế X cộng h, thì lập luận bậc không dùng được, em dùng đồng nhất hệ số hoặc ma trận. Ba: nếu đã có ma trận thì đếm hạng bằng định thức con hoặc khử Gauss." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Chia $f$ thành ba “nhát”</span>$f(X^k)=\underbrace{k(k-1)X^k}_{X^2P''}\ \underbrace{-\,2X^k}_{-2P}\ +\ X^{k+1}$.<br>Mỗi đơn thức cho 3 số hạng; $k=0,1$ thì số hạng đầu bằng $0$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Với mỗi đơn thức X mũ k, f của X mũ k gồm ba số hạng. Số hạng một: X bình nhân đạo hàm cấp hai, bằng k nhân k trừ một nhân X mũ k, vì X bình nhân X mũ k trừ hai bằng X mũ k. Số hạng hai: trừ hai X mũ k. Số hạng ba: X mũ k cộng một. Với k bằng không hoặc một, số hạng đầu bằng không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Công thức tổng quát cho $k$</span>$f(X^k)=\big(k(k-1)-2\big)X^k+X^{k+1}$.<br>$k=0$: $-2$ · $k=1$: $-2$ · $k=2$: $0$.</div><div class="callout">Hệ số trên đường chéo chính của $M$ là $-2,-2,0$ ✔.</div>`,
            say: "Mẹo thứ hai: gom hai số hạng đầu lại. f của X mũ k bằng k nhân k trừ một, trừ hai, nhân X mũ k, cộng X mũ k cộng một. Hệ số trên đường chéo chính là k nhân k trừ một trừ hai: với k bằng không là trừ hai, k bằng một là trừ hai, k bằng hai là không. Khớp với đường chéo trừ hai, trừ hai, không của ma trận. Số một dưới đường chéo vẫn là từ X mũ k cộng một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — nhầm $-2P$ với $-2P'$</span>Ví dụ 2.2f giáo trình: $T(f)=X^2f''-2f'+Xf$ cho ma trận $\begin{pmatrix}0&-2&0\\1&0&-4\\0&1&2\\0&0&1\end{pmatrix}$ — <b>khác</b> Bài 16.</div>`,
            say: "Bây giờ là các bẫy. Bẫy thứ nhất, quan trọng nhất: nhầm trừ hai P với trừ hai P phẩy. Ví dụ hai chấm hai f của giáo trình có trừ hai f phẩy, và ma trận của nó là không, trừ hai, không; một, không, trừ bốn; không, một, hai; không, không, một. Hoàn toàn khác với ma trận của Bài mười sáu. Đọc kỹ đề, nhìn dấu phẩy." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — triệt tiêu sai</span>$f(X^2)=2X^2-2X^2+X^3$. Nhiều bạn viết $f(X^2)=2X^2+X^3$ vì quên $-2P$ — khi đó cột 3 ra $(0,0,2,1)^T$, <b>sai</b>.</div><div class="box warn"><span class="lbl">Bẫy 3 — cỡ ma trận</span>$4\times3$: <b>dòng = 4 (chiều đích), cột = 3 (chiều nguồn)</b>.</div>`,
            say: "Bẫy thứ hai: f của X bình có hai số hạng triệt tiêu. Nhiều bạn quên số hạng trừ hai P và viết f của X bình bằng hai X bình cộng X lập phương, ra cột ba là không, không, hai, một. Sai. Đúng là không, không, không, một. Bẫy thứ ba: cỡ ma trận. Bốn dòng vì không gian đích có bốn chiều, ba cột vì không gian nguồn có ba chiều." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại đáp số trong 20 giây</span>Lấy $P=X^2$: $f(P)=X^3$ ⇒ cột 3 của $M$ là $(0,0,0,1)^T$ ✔. Lấy $P=1$: $f(P)=-2+X$ ⇒ cột 1 là $(-2,1,0,0)^T$ ✔.</div>`,
            say: "Cuối cùng, cách thử lại đáp số trong hai mươi giây. Lấy P bằng X bình, tính trực tiếp f của P bằng X lập phương, đối chiếu với cột thứ ba của ma trận là không, không, không, một. Lấy P bằng một, f của P bằng trừ hai cộng X, đối chiếu với cột thứ nhất là trừ hai, một, không, không. Nếu cả hai đều khớp thì ma trận của em gần như chắc chắn đúng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 16", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span><ul><li>a) tuyến tính (đạo hàm, nhân đa thức đều tuyến tính; $f(P)\in\mathbb R_3[X]$).</li><li>b) $M(f)=\begin{pmatrix}-2&0&0\\1&-2&0\\0&1&0\\0&0&1\end{pmatrix}$ ($4\times3$)</li><li>c) $\operatorname{Ker}f=\{0\}$, $\operatorname{rank}f=3$, không toàn ánh.</li></ul></div>`,
            say: "Tóm tắt Bài mười sáu. Ý a: ánh xạ là tổng của các phép tuyến tính, và f của P thuộc R ba của X. Ý b: ma trận bốn nhân ba, các cột là trừ hai, một, không, không; không, trừ hai, một, không; và không, không, không, một. Ý c: hạt nhân bằng không, hạng bằng ba, f đơn ánh nhưng không toàn ánh." },
          { html: R`<div class="callout">🎯 Đề thi: ý b — <b>Cách 1</b>, ghi rõ từng $f(X^k)$ (đặc biệt $f(X^2)=X^3$). Ý c — <b>Cách 3</b> (hoặc Cách 2). Luôn đọc kỹ: $-2P$ hay $-2P'$?</div>`,
            say: "Chiến lược thi: ý b dùng cách một và ghi rõ từng f của X mũ k, đặc biệt f của X bình bằng X lập phương. Ý c dùng cách ba, hoặc cách hai nếu em muốn an toàn. Và luôn đọc kỹ đề: là trừ hai P hay trừ hai P phẩy. Video tiếp theo thầy sẽ giải một bài kiểm tra tổng quát với p tùy ý, dùng chính ví dụ hai chấm hai f của giáo trình." }
        ]}
      ]}
    ]
  };
})();
