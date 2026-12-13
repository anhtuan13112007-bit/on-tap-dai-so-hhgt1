/* Video giải bài — Chương 4, e4: Bài 4 — Giáo trình (đạo hàm, tích phân là ánh xạ tuyến tính trên những không gian nào) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e4"] = {
    id: "g-e4", title: "Bài 4 — Đạo hàm và tích phân là ánh xạ tuyến tính trên những không gian nào?", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và hiểu đề đòi gì", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 4 — Giáo trình</span>Phép đạo hàm, phép tích phân là các ánh xạ tuyến tính trên các không gian nào? Nêu vài ví dụ.</div>`,
            say: "Chào em. Bài bốn của giáo trình là một câu hỏi lý thuyết: phép đạo hàm, phép tích phân là các ánh xạ tuyến tính trên các không gian nào? Nêu vài ví dụ. Đề không cho công thức nào để tính, nên nhiều bạn lúng túng không biết viết gì. Video này giúp em biết chính xác phải viết gì, theo thứ tự nào, để được đủ điểm." },
          { html: R`<div class="chips"><span class="chip c1">① Không gian nguồn</span><span class="chip c2">② Không gian đích</span><span class="chip c3">③ Chứng minh (L)</span><span class="chip c4">④ Vài ví dụ</span></div><div class="callout">“Là ánh xạ tuyến tính <b>trên các không gian nào</b>” ⇒ phải nêu rõ <b>nguồn → đích</b> cho từng phép toán, rồi chứng minh tuyến tính.</div>`,
            say: "Gạch chân dữ kiện. Câu hỏi nhắc đến các không gian, nên bài làm phải có bốn phần. Một, nêu không gian nguồn, nơi phép toán được xác định. Hai, nêu không gian đích, nơi chứa kết quả. Ba, chứng minh điều kiện tuyến tính. Bốn, đưa vài ví dụ cụ thể. Nếu quên nói rõ nguồn và đích thì dù em chứng minh đúng, bài làm vẫn bị coi là thiếu." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>Hai cách trình bày:<br>① kiểm (L) cho từng phép toán (gọn, <b>nên chọn</b>)<br>② viết ma trận trên không gian đa thức.<br>Cuối video: các <b>bẫy</b> — đạo hàm trên $C[a,b]$, nguyên hàm “$+C$”.</div>`,
            say: "Video có hai cách trình bày. Cách một: kiểm điều kiện L cho từng phép toán, đây là cách gọn và nên chọn. Cách hai: viết ma trận của phép toán trên không gian đa thức. Cuối video mình nói về các bẫy rất hay bị hỏi: đạo hàm không xác định được trên không gian hàm liên tục, và nguyên hàm có hằng số cộng tùy ý thì không phải là ánh xạ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1 — dạng lý thuyết", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dạng 1 — Tuyến tính?</span>Bài này là dạng 1 ở phiên bản <b>lý thuyết</b>: không có số liệu cần tính, chỉ cần <b>chọn đúng không gian</b> và <b>nêu lý do tuyến tính</b>.</div><div class="callout">Điểm số nằm ở: (i) nguồn–đích đúng; (ii) trích đúng tính chất đạo hàm / tích phân; (iii) ví dụ cụ thể.</div>`,
            say: "Bài này thuộc dạng một, nhưng ở phiên bản lý thuyết. Không có con số nào để tính. Điểm nằm ở ba chỗ. Thứ nhất, chọn đúng không gian nguồn và đích. Thứ hai, trích đúng tính chất của đạo hàm và tích phân đã học ở lớp mười một, mười hai, nghĩa là đạo hàm của tổng bằng tổng các đạo hàm, và tích phân của tổng bằng tổng các tích phân. Thứ ba, có ví dụ cụ thể." },
          { html: R`<table class="mini"><tr><td><b>Cách 1</b></td><td>Kiểm (L) từng phép toán</td><td>≈ 3 phút</td></tr><tr><td><b>Cách 2</b></td><td>Ma trận trên đa thức</td><td>≈ 3 phút</td></tr></table><div class="callout">Hai cách khác bản chất: Cách 1 dùng giải tích, Cách 2 dùng đại số tuyến tính (Ch. IV §2.2).</div>`,
            say: "Hai cách. Cách một: kiểm điều kiện L cho từng phép toán, mất khoảng ba phút. Cách hai: trên không gian các đa thức, viết ma trận của đạo hàm và của nguyên hàm, cũng khoảng ba phút. Hai cách khác bản chất: cách một dùng kiến thức giải tích lớp mười hai, cách hai dùng kiến thức đại số tuyến tính, mục hai chấm hai của giáo trình. Mình sẽ làm cả hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại định nghĩa và các không gian hàm", scenes: [
        { title: "Định nghĩa và không gian hàm", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV, 1.1</span>$f$ tuyến tính $\iff f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$ với mọi $x,y\in V$, $\alpha,\beta\in K$.</div><div class="callout">Ở đây “$x,y$” là các <b>hàm số</b> (hoặc đa thức), $V$ là không gian hàm.</div>`,
            say: "Nhắc lại định nghĩa, mục một chấm một: f tuyến tính nếu f của alpha x cộng beta y bằng alpha f của x cộng beta f của y. Chú ý ở bài này các vectơ x, y là các hàm số hoặc đa thức. Nghĩa là không gian vectơ V là một không gian hàm. Nhớ rằng để định nghĩa này có nghĩa, V phải đóng với phép lấy tổ hợp tuyến tính, nên V phải là không gian vectơ." },
          { html: R`<div class="box ex"><span class="lbl">Các không gian hàm (Ch. III)</span>$C[a,b]$: hàm <b>liên tục</b> trên $[a,b]$.<br>$C^1[a,b]$: hàm có đạo hàm <b>liên tục</b>.<br>$K_n[X]$: đa thức bậc $\le n$ ($\dim=n+1$).<br>Thứ tự: $K_n[X]\subset C^1[a,b]\subset C[a,b]$.</div>`,
            say: "Các không gian hàm sẽ dùng. C a, b là các hàm liên tục trên đoạn a, b. C một a, b là các hàm có đạo hàm và đạo hàm liên tục. K n của X là các đa thức bậc không quá n, có số chiều n cộng một. Chúng lồng nhau: đa thức nằm trong C một, và C một nằm trong C, vì hàm khả vi thì liên tục. Tổng và tích với số của hai hàm liên tục vẫn liên tục, nên đây đều là không gian vectơ." },
          { html: R`<div class="box thm"><span class="lbl">Lớp 11–12</span>$(\alpha f+\beta g)'=\alpha f'+\beta g'$<br>$\displaystyle\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg$</div><div class="box thm"><span class="lbl">Ch. IV, 2.2</span>Trong cơ sở, ánh xạ tuyến tính ↔ ma trận: cột $j$ của ma trận là tọa độ của ảnh của vector cơ sở thứ $j$.</div>`,
            say: "Hai tính chất giải tích lớp mười một, mười hai sẽ là xương sống của cách một. Đạo hàm của alpha f cộng beta g bằng alpha f phẩy cộng beta g phẩy. Tích phân xác định của alpha f cộng beta g bằng alpha nhân tích phân của f cộng beta nhân tích phân của g. Còn cách hai dùng mục hai chấm hai: trong một cặp cơ sở, ánh xạ tuyến tính tương ứng với một ma trận, mà cột thứ j là tọa độ của ảnh của vectơ cơ sở thứ j." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Kiểm (L) cho từng phép toán", title: "Chọn nguồn–đích rồi dùng tính chất đạo hàm, tích phân", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 1</span>Nêu ít nhất <b>3–4 cặp không gian</b> $V\to V'$ để đạo hàm và tích phân là ánh xạ tuyến tính, kèm lý do.</div>`,
            say: "Cách một. Em hãy dừng video hai phút. Nêu ít nhất ba hoặc bốn cặp không gian nguồn và đích để đạo hàm và tích phân là ánh xạ tuyến tính, kèm một dòng lý do cho mỗi cặp. Hãy nhớ nhắc đến cả điều kiện để phép toán xác định được. Xong thì bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đạo hàm $D(f)=f'$. Nguồn: $C^1[a,b]$ (để $f'$ tồn tại và liên tục). Đích: $C[a,b]$.</span></div><div class="callout">Nếu $f\in C^1[a,b]$ thì theo định nghĩa $f'$ liên tục, tức $D(f)\in C[a,b]$ ⇒ $D$ <b>xác định tốt</b>.</div>`,
            say: "Bước một: đạo hàm D của f bằng f phẩy. Ta phải chọn không gian nguồn sao cho đạo hàm tồn tại, và đích sao cho chứa được kết quả. Chọn nguồn là C một a, b, tức các hàm có đạo hàm liên tục. Khi đó theo chính định nghĩa của C một, f phẩy liên tục, nên f phẩy thuộc C a, b. Vậy D là ánh xạ từ C một a, b vào C a, b, xác định tốt." },
          { html: R`<div class="step"><b class="n">2</b><span>Kiểm (L): với $f,g\in C^1[a,b]$, $\alpha,\beta\in\mathbb R$:</span></div>$$D(\alpha f+\beta g)=(\alpha f+\beta g)'=\alpha f'+\beta g'=\alpha D(f)+\beta D(g)$$`,
            say: "Bước hai: kiểm tính tuyến tính. Lấy f, g thuộc C một a, b và alpha, beta là các số thực. D của alpha f cộng beta g bằng đạo hàm của alpha f cộng beta g. Theo quy tắc đạo hàm của tổng và của tích với hằng số, bằng alpha f phẩy cộng beta g phẩy, tức alpha D của f cộng beta D của g. Vậy D tuyến tính." },
          { html: R`<div class="box pf"><span class="lbl">Thử số — $f=x^2$, $g=\sin x$, $\alpha=2$, $\beta=3$</span>$D(2x^2+3\sin x)=4x+3\cos x$,<br>$2D(x^2)+3D(\sin x)=2\cdot2x+3\cos x=4x+3\cos x$ ✔.</div>`,
            say: "Thử với số cụ thể cho chắc: f bằng x bình phương, g bằng sin x, alpha bằng hai, beta bằng ba. Đạo hàm của hai x bình cộng ba sin x bằng bốn x cộng ba cos x. Còn hai nhân đạo hàm của x bình, là hai x, được bốn x, cộng ba nhân đạo hàm của sin x, là cos x, được ba cos x. Hai kết quả bằng nhau. Tuy nhiên đây chỉ là ví dụ minh họa, phần chứng minh vẫn là bước hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Đạo hàm trên đa thức: $D:K_n[X]\to K_{n-1}[X]$ (bậc giảm đi 1). Cũng là $D:K_n[X]\to K_n[X]$.</span></div><div class="box ex"><span class="lbl">Ví dụ</span>$D(2X^3-X)=6X^2-1\in K_2[X]$.</div>`,
            say: "Bước ba: các ví dụ trên đa thức. Đạo hàm là ánh xạ từ K n của X vào K n trừ một của X, vì đạo hàm làm bậc giảm đi một. Em cũng có thể coi đích là chính K n của X, khi đó D là tự đồng cấu. Ví dụ: đạo hàm của hai X mũ ba trừ X bằng sáu X bình trừ một, là đa thức bậc hai. Tính tuyến tính giống hệt bước hai, vì đa thức cũng là hàm khả vi." },
          { html: R`<div class="step"><b class="n">4</b><span>Tích phân xác định $I(f)=\displaystyle\int_a^bf(x)\,dx$. Nguồn: $C[a,b]$ (hàm liên tục thì khả tích). Đích: $\mathbb R$.</span></div>$$I(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg=\alpha I(f)+\beta I(g)$$`,
            say: "Bước bốn: tích phân xác định từ a đến b. Nguồn là C a, b, vì hàm liên tục trên đoạn thì khả tích. Đích là tập số thực R, xem như không gian vectơ một chiều. Điều kiện tuyến tính chính là tính chất của tích phân: tích phân của alpha f cộng beta g bằng alpha nhân tích phân của f cộng beta nhân tích phân của g. Ánh xạ tuyến tính có đích là R gọi là phiếm hàm tuyến tính." },
          { html: R`<div class="box pf"><span class="lbl">Thử số trên $[0,1]$</span>$I(x)=\tfrac12$, $I(x^2)=\tfrac13$; $I(2x+3x^2)=\int_0^1(2x+3x^2)\,dx=2$ và $2\cdot\tfrac12+3\cdot\tfrac13=2$ ✔.</div>`,
            say: "Thử số trên đoạn không, một. Tích phân của x bằng một phần hai, tích phân của x bình bằng một phần ba. Tích phân của hai x cộng ba x bình bằng x bình cộng x mũ ba, tại một, bằng một cộng một bằng hai. Còn hai nhân một phần hai, cộng ba nhân một phần ba, bằng một cộng một bằng hai. Khớp." },
          { html: R`<div class="step"><b class="n">5</b><span>Tích phân cận trên thay đổi $J(f)(x)=\displaystyle\int_a^xf(t)\,dt$. Nguồn: $C[a,b]$. Đích: $C^1[a,b]$.</span></div><div class="callout">Định lý cơ bản: $\big(J(f)\big)'=f$ liên tục ⇒ $J(f)\in C^1[a,b]$. Hơn nữa $D\circ J=\mathrm{id}$.</div>`,
            say: "Bước năm: tích phân với cận trên thay đổi, J của f tại x bằng tích phân từ a đến x của f. Nguồn là C a, b. Kết quả là một hàm của x. Theo định lý cơ bản của giải tích, đạo hàm của J của f chính là f, mà f liên tục, nên J của f thuộc C một a, b. Vậy đích là C một a, b. Tính tuyến tính của J suy ra từ tính tuyến tính của tích phân tại từng điểm x. Còn D hợp J bằng ánh xạ đồng nhất." },
          { html: R`<div class="step"><b class="n">6</b><span>Nguyên hàm trên đa thức, chọn hằng số $0$: $\ K_n[X]\to K_{n+1}[X]$, $X^k\mapsto\dfrac{X^{k+1}}{k+1}$.</span></div><div class="box ex"><span class="lbl">Ví dụ</span>$6X^2+2X\ \mapsto\ 2X^3+X^2$.</div>`,
            say: "Bước sáu: nguyên hàm trên đa thức. Ta phải chọn hằng số, lấy hằng số bằng không. Khi đó X mũ k biến thành X mũ k cộng một chia k cộng một, và ánh xạ đi từ K n của X vào K n cộng một của X, vì bậc tăng lên một. Ví dụ: sáu X bình cộng hai X biến thành hai X mũ ba cộng X bình. Ánh xạ này tuyến tính vì nó được xác định theo từng hạng tử, tuyến tính theo các hệ số." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số Cách 1</span>$D:C^1[a,b]\to C[a,b]$; $D:K_n[X]\to K_{n-1}[X]$.<br>$I:C[a,b]\to\mathbb R$; $J:C[a,b]\to C^1[a,b]$.<br>Nguyên hàm (hằng số $0$): $K_n[X]\to K_{n+1}[X]$.</div>`,
            say: "Tóm lại đáp số của cách một. Đạo hàm là ánh xạ tuyến tính từ C một a, b vào C a, b, và từ K n của X vào K n trừ một của X. Tích phân xác định là ánh xạ tuyến tính từ C a, b vào R. Tích phân cận trên thay đổi là ánh xạ tuyến tính từ C a, b vào C một a, b. Nguyên hàm với hằng số bằng không là ánh xạ tuyến tính từ K n của X vào K n cộng một của X." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Qua ma trận trên đa thức", title: "Đạo hàm và nguyên hàm trong cơ sở $(1,X,X^2,X^3)$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 2</span>Trên $K_3[X]$ với cơ sở $(1,X,X^2,X^3)$: tính $D(1),D(X),D(X^2),D(X^3)$ rồi lập ma trận của $D:K_3[X]\to K_2[X]$.</div>`,
            say: "Cách hai. Em hãy dừng video hai phút. Xét không gian K ba của X với cơ sở một, X, X bình, X mũ ba. Hãy tính đạo hàm của từng vectơ cơ sở, rồi viết ma trận của đạo hàm từ K ba của X vào K hai của X, với cơ sở một, X, X bình ở đích. Nhớ: cột thứ j là tọa độ ảnh của vectơ thứ j. Xong thì bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đạo hàm các vector cơ sở:</span></div>$$D(1)=0,\quad D(X)=1,\quad D(X^2)=2X,\quad D(X^3)=3X^2$$`,
            say: "Bước một: đạo hàm của từng vectơ cơ sở. Đạo hàm của một bằng không. Đạo hàm của X bằng một. Đạo hàm của X bình bằng hai X. Đạo hàm của X mũ ba bằng ba X bình. Đây là quy tắc đạo hàm của X mũ k bằng k nhân X mũ k trừ một, đã học từ lớp mười một." },
          { html: R`<div class="step"><b class="n">2</b><span>Tọa độ trong cơ sở đích $(1,X,X^2)$, xếp thành cột (Ch. IV, 2.2):</span></div>$$A_D=\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix}$$`,
            say: "Bước hai: viết tọa độ của các ảnh trong cơ sở đích một, X, X bình, rồi xếp thành các cột. Cột một là tọa độ của không, tức không, không, không. Cột hai là tọa độ của một, tức một, không, không. Cột ba là tọa độ của hai X, tức không, hai, không. Cột bốn là tọa độ của ba X bình, tức không, không, ba. Ma trận có ba dòng, bốn cột." },
          { html: R`<div class="step"><b class="n">3</b><span>Với $P=a_0+a_1X+a_2X^2+a_3X^3$, tọa độ $(a_0,a_1,a_2,a_3)$:</span></div>$$A_D\begin{pmatrix}a_0\\a_1\\a_2\\a_3\end{pmatrix}=\begin{pmatrix}a_1\\2a_2\\3a_3\end{pmatrix}\ \longleftrightarrow\ a_1+2a_2X+3a_3X^2=P'$$`,
            say: "Bước ba: nhân ma trận với tọa độ của một đa thức P bất kỳ. Tọa độ của P là a không, a một, a hai, a ba. Nhân với A D được a một, hai a hai, ba a ba. Đó chính là tọa độ của đa thức a một cộng hai a hai X cộng ba a ba X bình, tức đạo hàm P phẩy. Vậy trong tọa độ, đạo hàm chính là phép nhân với ma trận A D, tức L A, và theo ví dụ một chấm hai b, nó tuyến tính." },
          { html: R`<div class="box pf"><span class="lbl">Thử số</span>$P=1+2X+3X^2+4X^3$, tọa độ $(1,2,3,4)$: $A_D(1,2,3,4)^t=(2,6,12)^t$ ⇒ $2+6X+12X^2=P'$ ✔.</div>`,
            say: "Thử với một đa thức cụ thể: P bằng một cộng hai X cộng ba X bình cộng bốn X mũ ba, tọa độ một, hai, ba, bốn. Nhân ma trận: dòng một lấy hệ số thứ hai được hai; dòng hai lấy hai nhân ba được sáu; dòng ba lấy ba nhân bốn được mười hai. Tọa độ hai, sáu, mười hai, ứng với hai cộng sáu X cộng mười hai X bình. Đúng bằng P phẩy." },
          { html: R`<div class="step"><b class="n">4</b><span>Nguyên hàm (hằng số $0$) $K_2[X]\to K_3[X]$: $1\mapsto X$, $X\mapsto\frac12X^2$, $X^2\mapsto\frac13X^3$.</span></div>$$A_J=\begin{pmatrix}0&0&0\\1&0&0\\0&\frac12&0\\0&0&\frac13\end{pmatrix}$$`,
            say: "Bước bốn: ma trận của nguyên hàm từ K hai của X vào K ba của X, với hằng số bằng không. Một biến thành X. X biến thành một phần hai X bình. X bình biến thành một phần ba X mũ ba. Xếp tọa độ thành ba cột: cột một là không, một, không, không; cột hai là không, không, một phần hai, không; cột ba là không, không, không, một phần ba. Ma trận có bốn dòng, ba cột. Vậy nguyên hàm cũng bằng L A, tuyến tính." },
          { html: R`<div class="step"><b class="n">5</b><span>Hợp ánh xạ ↔ tích ma trận (Ch. IV, 2.3): $D\circ J=\mathrm{id}$ trên $K_2[X]$, nên</span></div>$$A_D\,A_J=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=I_3$$`,
            say: "Bước năm, một kiểm tra rất đẹp. Mục hai chấm ba nói: hợp hai ánh xạ ứng với tích hai ma trận. Đạo hàm hợp với nguyên hàm là ánh xạ đồng nhất trên K hai của X, nên tích A D nhân A J phải bằng ma trận đơn vị cỡ ba. Thật vậy, dòng một của A D nhân các cột của A J cho một, không, không; dòng hai cho không, một, không, vì hai nhân một phần hai bằng một; dòng ba cho không, không, một, vì ba nhân một phần ba bằng một." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 2</span>Trong tọa độ, $D=L_{A_D}$ và nguyên hàm $=L_{A_J}$ ⇒ <b>tuyến tính</b>. Cách này chỉ dùng được trên <b>đa thức</b> (số chiều hữu hạn).</div>`,
            say: "Kết luận cách hai: trong tọa độ, đạo hàm là phép nhân với ma trận A D, nguyên hàm là phép nhân với ma trận A J, nên cả hai tuyến tính. Em lưu ý một hạn chế quan trọng: cách này chỉ dùng được trên không gian đa thức, là không gian có số chiều hữu hạn và có cơ sở đơn giản. Với C a, b hay C một a, b, số chiều vô hạn, ta không viết được ma trận hữu hạn, nên bắt buộc dùng cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td>Kiến thức</td><td>Thời gian</td><td>Dùng khi</td></tr><tr><td>① (L)</td><td>Lớp 11–12, Ch. IV §1.1</td><td>≈ 3 phút</td><td>Mọi không gian hàm</td></tr><tr><td>② ma trận</td><td>Ch. IV §2.2, §2.3</td><td>≈ 3 phút</td><td>Chỉ đa thức</td></tr></table>`,
            say: "Bảng so sánh. Cách một, kiểm điều kiện L, dùng kiến thức lớp mười một, mười hai và mục một chấm một, khoảng ba phút, dùng được cho mọi không gian hàm. Cách hai, ma trận, dùng mục hai chấm hai và hai chấm ba, cũng khoảng ba phút nhưng chỉ dùng được trên đa thức. Vậy cách một là cách tối ưu: ngắn, tổng quát, và khớp với yêu cầu nêu không gian của đề." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span>Cách 1 và nêu <b>3–4 cặp không gian</b>:<br>$C^1[a,b]\to C[a,b]$ (đạo hàm)<br>$K_n[X]\to K_{n-1}[X]$ (đạo hàm)<br>$C[a,b]\to\mathbb R$ (tích phân xác định)<br>$C[a,b]\to C^1[a,b]$ (tích phân cận trên)</div>`,
            say: "Cách trình bày để được đủ điểm khi thi. Dùng cách một và nêu ba đến bốn cặp không gian. Đạo hàm từ C một a, b vào C a, b. Đạo hàm từ K n của X vào K n trừ một của X. Tích phân xác định từ C a, b vào R. Tích phân cận trên thay đổi từ C a, b vào C một a, b. Mỗi cặp một dòng lý do. Cách hai chỉ nên thêm vào như một ví dụ minh họa nếu em còn thời gian." },
          { html: R`<div class="box pf"><span class="lbl">Bài làm mẫu (5 dòng)</span>① $D:C^1[a,b]\to C[a,b]$, $(\alpha f+\beta g)'=\alpha f'+\beta g'$ ⇒ tuyến tính.<br>② $D:K_n[X]\to K_{n-1}[X]$ tương tự.<br>③ $I:C[a,b]\to\mathbb R$, tích phân tuyến tính.<br>④ $J:C[a,b]\to C^1[a,b]$, $D\circ J=\mathrm{id}$.<br>⑤ Nguyên hàm $K_n[X]\to K_{n+1}[X]$, chọn hằng số $0$.</div>`,
            say: "Đây là bài làm mẫu năm dòng. Dòng một, đạo hàm trên C một vào C, lý do là quy tắc đạo hàm của tổng. Dòng hai, đạo hàm trên đa thức. Dòng ba, tích phân xác định từ C vào R. Dòng bốn, tích phân cận trên thay đổi từ C vào C một, và đạo hàm hợp với nó bằng đồng nhất. Dòng năm, nguyên hàm trên đa thức, với hằng số bằng không. Quy tắc chung: gặp câu hỏi trên không gian nào thì luôn nêu rõ nguồn, đích, rồi trích tính chất." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Hai bẫy lớn, và cách nhìn nhanh", scenes: [
        { title: "Bẫy 1 — đạo hàm trên C[a,b]", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1</span>Đạo hàm <b>không</b> xác định trên $C[a,b]$: hàm liên tục chưa chắc khả vi.</div><div class="box bad"><span class="lbl">Phản ví dụ</span>$f(x)=|x|$ trên $[-1,1]$ liên tục nhưng <b>không có đạo hàm tại $0$</b> ⇒ $f'\notin C[-1,1]$.</div>`,
            say: "Hai bẫy lớn nhất. Bẫy thứ nhất: viết đạo hàm là ánh xạ tuyến tính từ C a, b vào C a, b. Sai. Hàm liên tục chưa chắc có đạo hàm. Ví dụ hàm f của x bằng giá trị tuyệt đối của x trên đoạn từ trừ một đến một liên tục, nhưng không có đạo hàm tại không, nên đạo hàm không xác định trên toàn C. Nguồn phải thu hẹp lại thành C một a, b." },
          { html: R`<div class="callout">Có thể chọn nguồn là $C^\infty(\mathbb R)$ — hàm khả vi mọi cấp: khi đó $D:C^\infty(\mathbb R)\to C^\infty(\mathbb R)$ là một <b>tự đồng cấu</b> (nguồn = đích).</div>`,
            say: "Nếu em muốn đạo hàm là một tự đồng cấu, tức nguồn bằng đích, hãy chọn không gian các hàm khả vi vô hạn lần trên R, ký hiệu C mũ vô cùng. Đạo hàm của hàm khả vi vô hạn lần vẫn là hàm khả vi vô hạn lần. Cũng có thể dùng không gian các đa thức, vì đạo hàm của đa thức bậc không quá n vẫn là đa thức bậc không quá n." }
        ]},
        { title: "Bẫy 2 — nguyên hàm + C, và mẹo thử lại", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2</span>“Nguyên hàm” $\int f$ có hằng số $+C$ tùy ý ⇒ <b>không là ánh xạ</b> ($F$ và $F+1$ đều là nguyên hàm của $f$).</div><div class="box ok"><span class="lbl">Cách sửa</span>Cố định hằng số: lấy $C=0$ (trên đa thức) hoặc dùng $J(f)(x)=\int_a^xf(t)\,dt$.</div>`,
            say: "Bẫy thứ hai: nói nguyên hàm là ánh xạ tuyến tính mà quên hằng số C. Một hàm f có vô số nguyên hàm, F và F cộng một đều là nguyên hàm. Một ánh xạ phải cho mỗi phần tử đúng một ảnh, nên nguyên hàm có C tùy ý không phải là ánh xạ. Cách sửa: cố định hằng số, lấy C bằng không trên đa thức, hoặc dùng tích phân cận trên thay đổi từ a đến x, có giá trị bằng không tại a." },
          { html: R`<div class="box bad"><span class="lbl">Ánh xạ KHÔNG tuyến tính — để so sánh</span>$f\mapsto f^2$; $f\mapsto|f'|$; $f\mapsto f+1$ (hàm hằng $1$ — nên $O\mapsto1\neq O$); $f\mapsto\int_a^bf^2$.</div>`,
            say: "Để em thấy sự khác biệt, đây là vài ánh xạ không tuyến tính. Bình phương hàm: f biến thành f bình phương. Giá trị tuyệt đối của đạo hàm. Cộng thêm hàm hằng một: khi đó hàm không biến thành hàm một khác hàm không, vi phạm f của O bằng O. Tích phân của bình phương hàm. Mẹo: chỉ có các phép toán tuyến tính theo hàm, như đạo hàm, tích phân, nhân với một hàm cố định, là tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Mẹo thử lại 20 giây</span>Chọn $f=x$, $g=x^2$, $\alpha=2$, $\beta=3$: $D(2x+3x^2)=2+6x$ và $2D(x)+3D(x^2)=2+6x$ ✔. Một kiểm tra cụ thể bắt được đa số sai sót về nguồn–đích và công thức.</div>`,
            say: "Mẹo thử lại trong hai mươi giây. Chọn f bằng x, g bằng x bình, alpha bằng hai, beta bằng ba. Đạo hàm của hai x cộng ba x bình bằng hai cộng sáu x. Còn hai nhân đạo hàm của x, là một, cộng ba nhân đạo hàm của x bình, là hai x, bằng hai cộng sáu x. Khớp. Một kiểm tra số cụ thể như vậy giúp em chắc chắn mình không viết nhầm công thức, nhưng nhớ nó chỉ là kiểm tra, còn chứng minh vẫn dùng chữ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box ok"><span class="lbl">Đáp số Bài 4</span>Đạo hàm: $C^1[a,b]\to C[a,b]$, $K_n[X]\to K_{n-1}[X]$, $C^\infty(\mathbb R)\to C^\infty(\mathbb R)$.<br>Tích phân: $C[a,b]\to\mathbb R$ (xác định), $C[a,b]\to C^1[a,b]$ (cận trên thay đổi); nguyên hàm $K_n[X]\to K_{n+1}[X]$ (hằng số $0$).</div>`,
            say: "Tổng kết đáp số bài bốn. Đạo hàm là ánh xạ tuyến tính trên C một a, b vào C a, b; trên K n của X vào K n trừ một của X; và trên C mũ vô cùng của R vào chính nó. Tích phân là ánh xạ tuyến tính từ C a, b vào R với tích phân xác định, và từ C a, b vào C một a, b với tích phân cận trên thay đổi. Nguyên hàm trên đa thức, hằng số bằng không, đi từ K n vào K n cộng một." },
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>① Luôn nêu <b>nguồn–đích</b> rồi mới nói tuyến tính.<br>② Lý do tuyến tính: $(\alpha f+\beta g)'=\alpha f'+\beta g'$; $\int(\alpha f+\beta g)=\alpha\int f+\beta\int g$.<br>③ Bẫy: đạo hàm trên $C[a,b]$ và nguyên hàm “$+C$”.<br>④ Cách 2 (ma trận) chỉ cho đa thức.</div>`,
            say: "Bốn điều cần nhớ. Một: luôn nêu rõ không gian nguồn và đích trước khi nói tuyến tính. Hai: lý do tuyến tính là hai tính chất của đạo hàm và tích phân của tổng và của tích với hằng số. Ba: hai bẫy, đạo hàm không xác định trên C a, b, và nguyên hàm có hằng số C tùy ý không phải ánh xạ. Bốn: cách ma trận chỉ dùng được cho đa thức. Với bài kiểu này, dùng cách một và nêu ba đến bốn cặp không gian là đủ điểm. Chúc em làm tốt." }
        ]}
      ]}
    ]
  };
})();
