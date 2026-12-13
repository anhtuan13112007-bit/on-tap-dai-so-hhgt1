/* Video giải bài — Chương 4, d8: Dạng 8 — ví dụ mẫu (ma trận của ánh xạ trên không gian đa thức / hàm; Bài 15) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d8"] = {
    id: "g-d8", title: "Dạng 8 — Ma trận của ánh xạ trên không gian đa thức / hàm (ví dụ: nhân với X+2)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ mẫu — Dạng 8 (Bài 15)</span>$f(P)=(X+2)P(X)$, $f:\mathbb R_3[X]\to\mathbb R_4[X]$. Tìm ma trận của $f$ trong các cơ sở chính tắc và tìm $\operatorname{Ker}f$.</div>`,
            say: "Chào em. Hôm nay thầy học với em dạng tám của chương bốn: ma trận của ánh xạ trên không gian đa thức hoặc không gian hàm. Ví dụ mẫu là Bài mười lăm: f của P bằng X cộng hai, nhân P, đi từ R ba của X vào R bốn của X. Yêu cầu: tìm ma trận của f trong các cơ sở chính tắc, và tìm hạt nhân của f." },
          { html: R`<div class="chips"><span class="chip c1">không gian đa thức</span><span class="chip c2">cơ sở $1,X,X^2,\dots$</span><span class="chip c3">ma trận + Ker</span></div><div class="callout">Dạng 8 = “đưa ánh xạ trên đa thức về <b>ma trận</b>”, rồi đọc Ker, Im, khả nghịch từ ma trận.</div>`,
            say: "Gạch chân dữ kiện. Một: ánh xạ f nằm trên không gian đa thức. Hai: cơ sở là các đơn thức một, X, X bình, và cứ thế, gọi là cơ sở chính tắc. Ba: yêu cầu là ma trận và hạt nhân. Đó là ba dấu hiệu của dạng tám. Ý tưởng chung của dạng: đưa ánh xạ trên đa thức về ma trận, rồi đọc hạt nhân, ảnh và tính khả nghịch từ ma trận." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>① Nhận ra dạng và <b>3 bước chung</b>.<br>② Giải ví dụ: ma trận bằng 2 cách, Ker bằng 2 cách.<br>③ Áp dụng sang các biến thể (đạo hàm, thế $X+h$).<br>④ Cách nào nhanh nhất khi thi.</div>`,
            say: "Kế hoạch video. Thứ nhất, nhận ra dạng và nắm ba bước chung. Thứ hai, giải ví dụ: ma trận bằng hai cách, hạt nhân bằng hai cách. Thứ ba, áp dụng quy trình cho các biến thể khác của dạng tám như đạo hàm và phép thế X cộng h. Cuối cùng so sánh thời gian để em biết cách nào nhanh nhất khi đi thi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Khi nào nhận ra Dạng 8", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu</span>$f$ cho bởi <b>đạo hàm, nhân với đa thức, thế $X+h$…</b>; cơ sở $1,X,X^2,\dots$ hoặc $e^x,e^{2x},\dots$ ⇒ đề hỏi <b>ma trận, Ker, Im, khả nghịch</b>.</div>`,
            say: "Nhận ra dạng tám như thế nào? Khi ánh xạ f được cho bằng các phép toán trên đa thức hoặc hàm, ví dụ lấy đạo hàm, nhân với một đa thức, thay X bằng X cộng h. Cơ sở thường là một, X, X bình, hoặc là các hàm mũ e mũ x, e mũ hai x. Và đề hỏi ma trận, hạt nhân, ảnh, hoặc tính khả nghịch của f." },
          { html: R`<div class="step"><b class="n">B1</b><span>Chứng minh $f$ tuyến tính (dạng 1) nhờ tính tuyến tính của đạo hàm / phép nhân.</span></div><div class="step"><b class="n">B2</b><span>Tính ảnh <b>từng vector cơ sở</b>, viết theo cơ sở đích, xếp tọa độ thành <b>cột</b> (mục 2.2).</span></div><div class="step"><b class="n">B3</b><span>Ker, Im, khả nghịch: đọc từ ma trận (hạng, $\det$) hoặc lập luận bậc đa thức.</span></div>`,
            say: "Ba bước chung của dạng tám. Bước một: chứng minh f tuyến tính, nhờ tính tuyến tính của đạo hàm hoặc của phép nhân đa thức. Bước hai: tính ảnh của từng vectơ cơ sở, viết theo cơ sở đích, xếp tọa độ thành các cột, đây là mục hai chấm hai. Bước ba: đọc hạt nhân, ảnh, tính khả nghịch từ ma trận, bằng hạng hoặc định thức, hoặc lập luận trực tiếp bằng bậc đa thức." }
        ]},
        { title: "Bốn biến thể và các cách của ví dụ", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>$f$</b></td><td><b>Ma trận</b></td><td><b>Ker</b></td></tr><tr><td>nhân $(X+c)$</td><td>2 đường chéo</td><td>$=0$</td></tr><tr><td>đạo hàm $P'$</td><td>1 đường chéo trên</td><td>hằng số</td></tr><tr><td>thế $P(X+h)$</td><td>tam giác trên, chéo 1</td><td>$=0$</td></tr><tr><td>$D$ trên $e^{kx}$</td><td>chéo $\operatorname{diag}(k)$</td><td>$=0$</td></tr></table>`,
            say: "Bốn biến thể thường gặp của dạng tám. Một: nhân với X cộng c, cho ma trận hai đường chéo, hạt nhân bằng không. Hai: đạo hàm, cho ma trận có một đường chéo phía trên đường chéo chính, hạt nhân là các đa thức hằng. Ba: thay X bằng X cộng h, cho ma trận tam giác trên với đường chéo toàn số một, hạt nhân bằng không. Bốn: đạo hàm trên các hàm e mũ k x, cho ma trận chéo. Em nhìn bảng này là đoán được dạng ma trận." },
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách</b></td><td><b>Kiến thức</b></td></tr><tr><td>ma trận</td><td>1. Ảnh từng đơn thức</td><td>IV §2.2</td></tr><tr><td>ma trận</td><td>2. Tổng quát, đọc dòng</td><td>0, II</td></tr><tr><td>Ker</td><td>3. Bậc đa thức</td><td>0</td></tr><tr><td>Ker</td><td>4. Hạng / hệ số</td><td>II</td></tr></table>`,
            say: "Bản đồ các cách của ví dụ này. Để tìm ma trận có hai cách: cách một tính ảnh từng đơn thức, mục hai chấm hai của chương bốn; cách hai tính f của đa thức tổng quát rồi đọc theo dòng, dùng đồng nhất hệ số ở chương không và nhân ma trận ở chương hai. Để tìm hạt nhân cũng có hai cách: cách ba lập luận bậc đa thức, chương không; cách bốn dùng hạng ma trận, chương hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho mọi cách", scenes: [
        { title: "Đa thức, tọa độ, ma trận biểu diễn", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III — Không gian đa thức</span>$\mathbb R_n[X]$ có cơ sở $(1,X,\dots,X^n)$, $\dim=n+1$. Tọa độ của $P=a_0+\cdots+a_nX^n$ là cột hệ số $(a_0,\dots,a_n)^T$.</div><div class="box thm"><span class="lbl">Ch. 0</span>$\deg(PQ)=\deg P+\deg Q$ ($P,Q\neq0$); hai đa thức bằng nhau ⇔ các hệ số cùng bậc bằng nhau.</div>`,
            say: "Lý thuyết thứ nhất. Chương ba: R n của X có cơ sở chính tắc một, X, đến X mũ n, số chiều là n cộng một. Tọa độ của một đa thức là cột các hệ số của nó. Chương không: bậc của tích bằng tổng các bậc khi hai đa thức khác không, và hai đa thức bằng nhau khi các hệ số cùng bậc bằng nhau, gọi là đồng nhất hệ số." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.2 — Ma trận biểu diễn</span>Cột $j$ của $M$ = <b>tọa độ của $f(e_j)$</b> trong cơ sở đích; $M$ có <b>dòng = $\dim$ đích</b>, <b>cột = $\dim$ nguồn</b>.</div><div class="box thm"><span class="lbl">Ch. IV §1.3</span>$\operatorname{Ker}f=\{P:f(P)=0\}$; $\operatorname{Ker}f=0\iff f$ đơn ánh; $\dim\operatorname{Ker}f+\operatorname{rank}f=\dim$ nguồn; $\operatorname{rank}f=\operatorname{rank}M$.</div>`,
            say: "Lý thuyết thứ hai, chương bốn. Mục hai chấm hai: ma trận biểu diễn có cột thứ j là tọa độ của f của e j trong cơ sở đích. Số dòng bằng số chiều đích, số cột bằng số chiều nguồn. Mục một chấm ba: hạt nhân là tập các P mà f của P bằng không; hạt nhân bằng không khi và chỉ khi f đơn ánh; số chiều hạt nhân cộng hạng bằng số chiều nguồn; và hạng của f là hạng của ma trận." }
        ]}
      ]},

      /* ================= BƯỚC 1 ================= */
      { sec: "Bước 1 — Tuyến tính", title: "Bước chung của mọi bài dạng 8 (≈ 1 phút)", scenes: [
        { title: "Chứng minh f tuyến tính", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng minh $f(P)=(X+2)P$ thỏa $f(\alpha P+\beta Q)=\alpha f(P)+\beta f(Q)$ và $f(P)\in\mathbb R_4[X]$.</div>`,
            say: "Bước một của dạng tám là chứng minh tuyến tính. Em hãy dừng video và thử làm: kiểm tra f của P nằm trong R bốn của X, rồi kiểm tra điều kiện f của alpha P cộng beta Q bằng alpha f của P cộng beta f của Q.", wait: 60 },
          { html: R`$$f(\alpha P+\beta Q)=(X+2)(\alpha P+\beta Q)=\alpha(X+2)P+\beta(X+2)Q=\alpha f(P)+\beta f(Q)$$<div class="callout">Phép nhân đa thức phân phối ⇒ tuyến tính. Và $\deg P\le3\Rightarrow\deg(X+2)P\le4$.</div>`,
            say: "Lời giải ngắn. f của alpha P cộng beta Q bằng X cộng hai nhân alpha P cộng beta Q. Phép nhân đa thức có tính phân phối, nên bằng alpha nhân X cộng hai nhân P, cộng beta nhân X cộng hai nhân Q, tức là alpha f của P cộng beta f của Q. Ngoài ra, P có bậc không quá ba thì X cộng hai nhân P có bậc không quá bốn, nên f thật sự đi vào R bốn của X." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ảnh từng đơn thức", title: "Tính f(1), f(X), f(X²), f(X³), xếp cột (≈ 2 phút)", scenes: [
        { title: "Ảnh của bốn đơn thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ma trận, Cách 1</span>Tính $f(X^j)$ với $j=0,1,2,3$, viết theo $(1,X,\dots,X^4)$, xếp thành cột.</div>`,
            say: "Tìm ma trận, cách một. Em hãy dừng video, tính f của X mũ j với j bằng không, một, hai, ba. Viết mỗi ảnh theo cơ sở đích gồm năm đơn thức một, X, X bình, X lập phương, X mũ bốn. Rồi xếp thành bốn cột.", wait: 120 },
          { html: R`<div class="step"><b class="n">B1</b><span>Tổng quát: $f(X^j)=(X+2)X^j=2X^j+X^{j+1}$.</span></div><div class="callout">Hệ số $2$ ở hàng $j$ (vị trí của $X^j$), hệ số $1$ ở hàng $j+1$.</div>`,
            say: "Bước một: tìm quy luật chung. f của X mũ j bằng X cộng hai nhân X mũ j, bằng hai X mũ j cộng X mũ j cộng một. Nghĩa là trong cột tương ứng, số hai nằm ở vị trí của X mũ j, số một nằm ngay vị trí kế tiếp, của X mũ j cộng một. Các vị trí khác bằng không." },
          { html: R`$$f(1)=2+X\ \to\ \begin{pmatrix}2\\1\\0\\0\\0\end{pmatrix}$$$$f(X)=2X+X^2\ \to\ \begin{pmatrix}0\\2\\1\\0\\0\end{pmatrix}$$`,
            say: "Cột thứ nhất: f của một bằng hai cộng X, tọa độ là hai, một, không, không, không. Cột thứ hai: f của X bằng hai X cộng X bình, tọa độ là không, hai, một, không, không. Mỗi cột có đúng hai phần tử khác không, và cột sau là cột trước dịch xuống một ô." },
          { html: R`$$f(X^2)=2X^2+X^3\ \to\ \begin{pmatrix}0\\0\\2\\1\\0\end{pmatrix}$$$$f(X^3)=2X^3+X^4\ \to\ \begin{pmatrix}0\\0\\0\\2\\1\end{pmatrix}$$`,
            say: "Cột thứ ba: f của X bình bằng hai X bình cộng X lập phương, tọa độ là không, không, hai, một, không. Cột thứ tư: f của X lập phương bằng hai X lập phương cộng X mũ bốn, tọa độ là không, không, không, hai, một. Lại dịch xuống một ô." },
          { html: R`$$M(f)=\begin{pmatrix}2&0&0&0\\1&2&0&0\\0&1&2&0\\0&0&1&2\\0&0&0&1\end{pmatrix}$$<div class="ans-line">Ma trận $5\times4$ — hai đường chéo</div>`,
            say: "Xếp bốn cột cạnh nhau, ta được ma trận năm dòng bốn cột. Số hai nằm trên đường chéo chính, số một nằm ngay dưới đường chéo chính, các ô còn lại bằng không. Đây là ma trận đặc trưng của phép nhân với X cộng hai, nhớ lại dòng ba của bảng biến thể ở phần nhận diện." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tổng quát, đọc theo dòng", title: "Tính f(P) với P tổng quát rồi đọc hệ số (≈ 2 phút)", scenes: [
        { title: "Đồng nhất hệ số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ma trận, Cách 2</span>Với $P=a_0+a_1X+a_2X^2+a_3X^3$, khai triển $(X+2)P$ rồi đọc ma trận theo <b>dòng</b>.</div>`,
            say: "Tìm ma trận, cách hai. Em hãy dừng video. Lấy P bằng a không cộng a một X cộng a hai X bình cộng a ba X lập phương, khai triển X cộng hai nhân P, gom theo từng bậc, rồi đọc ma trận theo từng dòng.", wait: 90 },
          { html: R`$$(X+2)P=2a_0+(a_0+2a_1)X+(a_1+2a_2)X^2+(a_2+2a_3)X^3+a_3X^4$$<div class="callout">$XP$ dịch bậc lên 1; $2P$ nhân hệ số với 2; cộng hai kết quả.</div>`,
            say: "X nhân P dịch mỗi số hạng lên một bậc, hai nhân P nhân mỗi hệ số với hai. Cộng hai kết quả và gom theo bậc: hệ số của một là hai a không; của X là a không cộng hai a một; của X bình là a một cộng hai a hai; của X lập phương là a hai cộng hai a ba; của X mũ bốn là a ba." },
          { html: R`<div class="step"><b class="n">B2</b><span>Dòng $i$ của $M$ = hệ số của $a_0,a_1,a_2,a_3$ trong tọa độ thứ $i$:</span></div>$$(2,0,0,0),\ (1,2,0,0),\ (0,1,2,0),\ (0,0,1,2),\ (0,0,0,1)$$`,
            say: "Bước hai: đọc theo dòng. Tọa độ thứ nhất là hai a không nên dòng một là hai, không, không, không. Tọa độ thứ hai nên dòng hai là một, hai, không, không. Dòng ba là không, một, hai, không. Dòng bốn là không, không, một, hai. Dòng năm là không, không, không, một. Ghép lại ta được đúng ma trận ở cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Ker bằng bậc đa thức", title: "Một dòng lập luận (≈ 20 giây)", scenes: [
        { title: "Nhân với đa thức khác 0 thì tăng bậc", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ker, Cách 3</span>Giả sử $P\neq0$. Tính $\deg\big((X+2)P\big)$ rồi kết luận $\operatorname{Ker}f$.</div>`,
            say: "Tìm hạt nhân, cách ba. Em hãy dừng video. Giả sử P khác không. Hãy tính bậc của X cộng hai nhân P rồi kết luận về hạt nhân. Đây là cách nhanh nhất, chỉ cần một dòng.", wait: 60 },
          { html: R`$$P\neq0\ \Rightarrow\ \deg\big((X+2)P\big)=1+\deg P\ge1\ \Rightarrow\ (X+2)P\neq0$$<div class="ans-line">$\operatorname{Ker}f=\{0\}$ ⇒ $f$ đơn ánh, $\operatorname{rank}f=4$</div>`,
            say: "Nếu P khác không thì bậc của X cộng hai nhân P bằng một cộng bậc của P, lớn hơn hoặc bằng một. Đa thức có bậc thì khác đa thức không. Vậy f của P khác không với mọi P khác không, hay hạt nhân của f chỉ gồm đa thức không. Suy ra f đơn ánh và theo định lý số chiều, hạng của f bằng bốn trừ không, bằng bốn." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Ker bằng hạng ma trận", title: "Dùng ma trận vừa tìm (≈ 1 phút)", scenes: [
        { title: "Hạng của ma trận 5×4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ker, Cách 4</span>Dùng $M$ ở trên, giải $M\,(a_0,\dots,a_3)^T=0$ (bắt đầu từ dòng cuối) hoặc tìm hạng của $M$.</div>`,
            say: "Tìm hạt nhân, cách bốn. Dùng ma trận M vừa tìm. Em hãy dừng video, giải hệ M nhân cột a bằng không, bắt đầu từ dòng cuối cùng, hoặc tìm hạng của M. Rồi kết luận.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>Dòng 5: $a_3=0$ ⇒ dòng 4: $a_2=-2a_3=0$.</span></div><div class="step"><b class="n">B2</b><span>Dòng 3: $a_1=-2a_2=0$ ⇒ dòng 2: $a_0=-2a_1=0$.</span></div>`,
            say: "Giải ngược từ dưới lên. Dòng năm cho a ba bằng không. Dòng bốn: a hai cộng hai a ba bằng không, nên a hai bằng không. Dòng ba: a một bằng trừ hai a hai, bằng không. Dòng hai: a không bằng trừ hai a một, bằng không. Tất cả các ẩn đều bằng không." },
          { html: R`<div class="ans-line">Chỉ có nghiệm $0$ ⇒ $\operatorname{Ker}f=\{0\}$, $\operatorname{rank}M=4$</div><div class="callout">Cách nhìn nhanh: 4 dòng cuối là khối <b>tam giác dưới, chéo 1</b> ⇒ hạng 4. Vì $4\lt5=\dim\mathbb R_4[X]$ nên $f$ <b>không toàn ánh</b>.</div>`,
            say: "Kết luận: hạt nhân bằng không, hạng của ma trận bằng bốn. Cách nhìn nhanh: bốn dòng cuối của ma trận tạo thành khối tam giác với đường chéo toàn số một, nên hạng ít nhất là bốn, và hạng tối đa cũng chỉ là bốn vì chỉ có bốn cột. Vì bốn nhỏ hơn năm, số chiều của đích, nên f không toàn ánh." }
        ]}
      ]},

      /* ================= BIẾN THỂ ================= */
      { sec: "Biến thể — cùng dạng, ánh xạ khác", title: "Áp dụng quy trình cho đạo hàm và phép thế (≈ 3 phút)", scenes: [
        { title: "Đạo hàm trên R₂[X]", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$D:\mathbb R_2[X]\to\mathbb R_2[X]$, $D(P)=P'$. Ma trận trong cơ sở $(1,X,X^2)$ và $\operatorname{Ker}D$.</div>`,
            say: "Bây giờ áp dụng quy trình cho biến thể thứ hai: đạo hàm. Cho D từ R hai của X vào chính nó, D của P bằng P phẩy. Em hãy dừng video, tìm ma trận của D trong cơ sở một, X, X bình, và hạt nhân của D. Chú ý: lần này lập luận bậc không dùng được cho hạt nhân.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D(1)=0,\ D(X)=1,\ D(X^2)=2X$.</span></div>$$M(D)=\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$$`,
            say: "Đạo hàm của một bằng không, của X bằng một, của X bình bằng hai X. Tọa độ theo một, X, X bình: cột một là không, không, không; cột hai là một, không, không; cột ba là không, hai, không. Ma trận có một đường chéo phía trên đường chéo chính: các số một và hai, như trong bảng biến thể." },
          { html: R`<div class="step"><b class="n">B2</b><span>Ker: $a_1+2a_2X=0\Rightarrow a_1=a_2=0$, $a_0$ tùy ý.</span></div><div class="ans-line">$\operatorname{Ker}D=\{\text{đa thức hằng}\}=L(1)$, $\operatorname{rank}D=2$</div>`,
            say: "Hạt nhân: P phẩy bằng a một cộng hai a hai X bằng không khi và chỉ khi a một bằng a hai bằng không, còn a không tùy ý. Vậy hạt nhân là các đa thức hằng, sinh bởi đa thức một, số chiều bằng một, hạng bằng hai. Ma trận có hai cột khác không độc lập, khớp với hạng hai. Ở đây lập luận bậc không giúp được vì đạo hàm làm giảm bậc, không tăng." }
        ]},
        { title: "Phép thế P(X+1)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$S:\mathbb R_2[X]\to\mathbb R_2[X]$, $S(P)=P(X+1)$. Ma trận trong cơ sở $(1,X,X^2)$; $S$ có khả nghịch không?</div>`,
            say: "Biến thể thứ ba: phép thế. Cho S của P bằng P của X cộng một. Em hãy dừng video, tính S của một, S của X, S của X bình, lập ma trận trong cơ sở một, X, X bình, rồi cho biết S có khả nghịch không bằng định thức.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$S(1)=1,\ S(X)=X+1,\ S(X^2)=(X+1)^2=1+2X+X^2$.</span></div>$$M(S)=\begin{pmatrix}1&1&1\\0&1&2\\0&0&1\end{pmatrix}$$`,
            say: "S của một bằng một. S của X bằng X cộng một. S của X bình bằng X cộng một bình, bằng một cộng hai X cộng X bình. Các cột là một, không, không; một, một, không; và một, hai, một. Ma trận là tam giác trên với đường chéo toàn số một, đúng như bảng biến thể." },
          { html: R`<div class="ans-line">$\det M(S)=1\cdot1\cdot1=1\neq0$ ⇒ $S$ khả nghịch, $\operatorname{Ker}S=\{0\}$</div><div class="callout">Ma trận tam giác ⇒ $\det$ = tích đường chéo (Ch. V). Kiểm: $S^{-1}(P)=P(X-1)$.</div>`,
            say: "Định thức của ma trận tam giác bằng tích các phần tử trên đường chéo, bằng một nhân một nhân một, bằng một, khác không. Vậy S khả nghịch, hạt nhân bằng không. Kiểm tra bằng trực giác: phép dịch sang phải một đơn vị có phép ngược là dịch sang trái một đơn vị, tức là S nghịch đảo của P bằng P của X trừ một. Đây chính là cách dùng chương năm trong dạng tám." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Ảnh từng đơn thức</td><td>IV §2.2</td><td>≈ 2 phút</td><td>mặc định</td></tr><tr><td>2. Tổng quát, đọc dòng</td><td>0, II</td><td>≈ 2 phút</td><td>cần công thức</td></tr><tr><td>3. Bậc</td><td>0</td><td>≈ 20 giây</td><td>$f$ tăng bậc</td></tr><tr><td>4. Hạng</td><td>II, V</td><td>≈ 1 phút</td><td>đã có ma trận</td></tr></table>`,
            say: "Bảng so sánh. Cách một, ảnh từng đơn thức, khoảng hai phút, chương bốn, luôn dùng được. Cách hai, tổng quát rồi đọc dòng, khoảng hai phút, chương không và chương hai, tiện khi em cần công thức tổng quát. Cách ba, lập luận bậc, khoảng hai mươi giây, chương không, chỉ dùng khi f làm tăng bậc. Cách bốn, hạng ma trận, khoảng một phút, chương hai và chương năm, tiện khi đã có ma trận." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span><b>Ma trận: Cách 1.</b> <b>Ker: Cách 3</b> — một dòng; nêu thêm Cách 4 nếu muốn khớp với ma trận.</div>`,
            say: "Cho ví dụ này: tìm ma trận thì chọn cách một. Tìm hạt nhân thì chọn cách ba, chỉ một dòng. Nếu muốn chắc điểm, nêu thêm một câu của cách bốn để khớp với ma trận vừa tìm. Hai cách đầu đều cho cùng ma trận nên cách hai có thể dùng để thử lại khi còn thời gian." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung — chọn cách theo loại $f$</span>① Nhân với đa thức (tăng bậc) ⇒ Ker: <b>bậc</b>.<br>② Đạo hàm (giảm bậc) ⇒ Ker: <b>giải $P'=0$</b> hoặc ma trận.<br>③ Thế $X+h$, tam giác chéo 1 ⇒ khả nghịch: <b>$\det$ = tích đường chéo</b>.<br>④ Ma trận $2\times2$ cần nghịch đảo ⇒ phụ hợp (Ch. V); từ $3\times3$ ⇒ Gauss–Jordan.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: f nhân với đa thức, làm tăng bậc, thì tìm hạt nhân bằng lập luận bậc. Hai: f là đạo hàm, làm giảm bậc, thì giải P phẩy bằng không, hoặc đọc từ ma trận. Ba: f là phép thế X cộng h, ma trận tam giác đường chéo toàn một, thì định thức bằng một và f khả nghịch. Bốn: nếu cần nghịch đảo ma trận hai nhân hai thì dùng phụ hợp ở chương năm, từ ba nhân ba trở lên thì dùng Gauss–Jordan." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh ma trận “nhân với $X+c$”</span>Hai đường chéo: $c$ trên đường chéo chính, $1$ ngay dưới. Với $c=2$ và $\mathbb R_3[X]\to\mathbb R_4[X]$ viết được ngay trong 20 giây.</div><div class="box sum"><span class="lbl">⚡ So số chiều</span>$\dim$ nguồn $=4\lt5=\dim$ đích ⇒ không thể toàn ánh.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Ma trận của phép nhân với X cộng c trong cơ sở chính tắc luôn có hai đường chéo: số c trên đường chéo chính, số một ngay dưới. Thấy dạng này em viết được ngay trong hai mươi giây. Mẹo thứ hai: so số chiều trước. Nguồn bốn chiều, đích năm chiều, nên f chắc chắn không toàn ánh." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Lấy $P=1+X$: trực tiếp $(X+2)(1+X)=2+3X+X^2$. Bằng ma trận $M(1,1,0,0)^T=(2,3,1,0,0)^T$ ✔.</div>`,
            say: "Cách thử lại đáp số trong hai mươi giây. Lấy P bằng một cộng X, tọa độ một, một, không, không. Trực tiếp, X cộng hai nhân một cộng X bằng hai cộng ba X cộng X bình. Bằng ma trận, M nhân cột đó bằng hai, ba, một, không, không. Hai kết quả khớp thì ma trận đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — nhầm cỡ và xếp dòng</span>Ma trận là $5\times4$ (dòng = đích), ảnh $f(X^j)$ xếp thành <b>cột</b>. Xếp dòng ra ma trận chuyển vị — sai.</div><div class="box warn"><span class="lbl">Bẫy 2 — $\dim\mathbb R_n[X]=n+1$</span>$\dim\mathbb R_3[X]=4$, không phải 3.</div>`,
            say: "Các bẫy hay gặp. Bẫy thứ nhất: nhầm cỡ ma trận và xếp ảnh thành dòng. Ma trận có năm dòng, bốn cột; ảnh của từng đơn thức xếp thành cột. Xếp thành dòng sẽ ra ma trận chuyển vị, sai. Bẫy thứ hai: quên cộng một khi tính số chiều. R ba của X có bốn chiều, nên có bốn cột." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — “ma trận không vuông nên Ker khác 0”</span>Sai. $\operatorname{Ker}f=0\iff$ các <b>cột</b> độc lập. Ma trận $5\times4$ có 4 cột độc lập ⇒ Ker $=0$.</div><div class="box warn"><span class="lbl">Bẫy 4 — dùng bậc cho đạo hàm</span>Lập luận bậc chỉ đúng khi $f$ <b>tăng</b> bậc; $P'=0$ có nghiệm khác 0 (hằng số).</div>`,
            say: "Bẫy thứ ba: nghĩ rằng ma trận không vuông thì hạt nhân phải khác không. Sai: hạt nhân bằng không khi và chỉ khi các cột độc lập, và ma trận năm nhân bốn này có bốn cột độc lập. Bẫy thứ tư: dùng lập luận bậc cho đạo hàm. Lập luận bậc chỉ đúng khi f làm tăng bậc. Với đạo hàm, P phẩy bằng không có nghiệm khác không là các đa thức hằng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ</span>$M(f)=\begin{pmatrix}2&0&0&0\\1&2&0&0\\0&1&2&0\\0&0&1&2\\0&0&0&1\end{pmatrix}$, $\operatorname{Ker}f=\{0\}$, $\operatorname{rank}f=4$.</div>`,
            say: "Tóm tắt dạng tám. Đáp số ví dụ: ma trận năm nhân bốn hai đường chéo, hạt nhân bằng không, hạng bằng bốn, không toàn ánh. Quy trình: chứng minh tuyến tính, tính ảnh từng vectơ cơ sở rồi xếp cột, và đọc hạt nhân, ảnh, khả nghịch từ ma trận hoặc bằng lập luận bậc." },
          { html: R`<div class="callout">🎯 Đề thi: ma trận ⇒ <b>Cách 1</b> (ảnh từng đơn thức). Ker của phép nhân đa thức ⇒ <b>Cách 3</b> (bậc). Đạo hàm ⇒ giải $P'=0$. Phép thế ⇒ ma trận tam giác, $\det=$ tích chéo. Nhớ: dòng = $\dim$ đích, cột = $\dim$ nguồn, $\dim\mathbb R_n[X]=n+1$.</div>`,
            say: "Chiến lược thi: tìm ma trận thì dùng cách một. Hạt nhân của phép nhân đa thức thì dùng cách ba, lập luận bậc. Đạo hàm thì giải P phẩy bằng không. Phép thế thì ma trận tam giác, định thức bằng tích đường chéo. Nhớ ba điều: số dòng bằng số chiều đích, số cột bằng số chiều nguồn, và R n của X có n cộng một chiều. Hẹn gặp em ở các bài tập cùng dạng: Bài mười lăm, Bài mười sáu và bài tập trang sáu mươi." }
        ]}
      ]}
    ]
  };
})();
