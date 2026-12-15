/* Video giải bài — Chương 3, e21: Bài 21 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e21"] = {
    id: "g-e21", title: "Bài 21 — cơ sở gồm đa thức và các đạo hàm của nó trong không gian đa thức bậc không quá n", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 21 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>$\mathbb R_n[X]$: đa thức hệ số thực, bậc $\le n$.<br>a) Xác định $\dim\mathbb R_n[X]$.<br>b) $P\in\mathbb R_n[X]$ có bậc <b>đúng</b> $n$. Chứng minh $\mathcal B=\{P,P^{(1)},\dots,P^{(n)}\}$ là cơ sở của $\mathbb R_n[X]$.<br>c) $Q(X)=P(X+h)$. Tìm tọa độ của $Q$ theo $\mathcal B$.</div>`,
            say: "Chào em. Đây là video bài hai mươi mốt, chương ba. Gọi R n của X là không gian các đa thức hệ số thực, bậc không quá n. Ý a: xác định số chiều. Ý b: cho đa thức P có bậc đúng bằng n; chứng minh hệ gồm P và các đạo hàm cấp một, cấp hai, đến cấp n của P là một cơ sở. Ý c: đặt Q của X bằng P của X cộng h, tìm tọa độ của Q theo cơ sở đó." },
          { html: R`<div class="chips"><span class="chip c1">a) số chiều</span><span class="chip c2">b) chứng minh cơ sở</span><span class="chip c3">c) tọa độ của $P(X+h)$</span></div><div class="callout">Chìa khóa: $\deg P=n$ <b>đúng</b> ⇒ $\deg P^{(k)}=n-k$ — bậc giảm dần $n,n-1,\dots,0$.</div>`,
            say: "Thầy gạch chân. Một: ba ý a, b, c nối tiếp nhau, ý a cho số chiều n cộng một, ý b dùng số chiều đó, ý c dùng cơ sở của ý b. Hai: chữ đúng trong bậc đúng bằng n rất quan trọng. Ba: chìa khóa của cả bài là đạo hàm mỗi lần làm bậc giảm đi đúng một, nên các đa thức trong hệ có bậc n, n trừ một, đến không, đôi một khác nhau." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8, 9 và kiến thức Giải tích", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: cơ sở, số chiều</span><span class="chip c2">Dạng 9: tọa độ</span><span class="chip c3">Công thức Taylor (Giải tích)</span></div><div class="callout">Có $n+1$ vector trong không gian $n+1$ chiều ⇒ <b>chỉ cần kiểm ĐLTT</b> (hoặc chỉ cần kiểm hệ sinh).</div>`,
            say: "Nhận diện. Ý a và b thuộc dạng tám: hệ có n cộng một vector, không gian có n cộng một chiều, nên chỉ cần kiểm độc lập hoặc chỉ cần kiểm hệ sinh. Ý c thuộc dạng chín, tìm tọa độ, nhưng có một công cụ nằm ngoài giáo trình: công thức Taylor cho đa thức, thuộc môn Giải tích. Thầy sẽ nói rõ điều này khi tới ý c." },
          { html: R`<div class="chips"><span class="chip c1">b) Cách 1: lập luận bậc — Ch. III §2.2</span></div><div class="chips"><span class="chip c2">b) Cách 2: ma trận tọa độ tam giác — Ch. V §1.5</span></div><div class="chips"><span class="chip c3">b) Cách 3: hệ sinh từ dưới lên</span></div><div class="chips"><span class="chip c4">c) Cách 4: Taylor · Cách 5: đồng nhất hệ số, $n=2$</span></div>`,
            say: "Ý b giải được bằng ba cách. Cách một: lập luận bậc, chuẩn mực và ngắn. Cách hai: ma trận tọa độ là ma trận tam giác, dùng định thức của chương năm. Cách ba: chứng minh trực tiếp hệ sinh bằng cách đi từ đạo hàm cấp n ngược lên. Ý c có hai cách: cách bốn dùng công thức Taylor, cách năm đồng nhất hệ số với n bằng hai khi em quên Taylor." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Cơ sở đa thức, bậc của đạo hàm, Mệnh đề 2.4, Taylor", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.3</span>$\{1,X,\dots,X^n\}$ là cơ sở của $\mathbb R_n[X]$ ⇒ $\dim=n+1$.</div><div class="box thm"><span class="lbl">Mệnh đề 2.4 (iii)</span>Đúng $\dim V$ vector: cơ sở $\iff$ ĐLTT $\iff$ hệ sinh.</div>`,
            say: "Lý thuyết thứ nhất, chương ba. Mục hai chấm ba cho cơ sở tự nhiên một, X, đến X mũ n của không gian đa thức, nên số chiều là n cộng một. Mệnh đề hai chấm bốn: trong không gian có số chiều d, một hệ đúng d vector là cơ sở khi và chỉ khi độc lập, khi và chỉ khi sinh. Hai điều này là xương sống của ý a và b." },
          { html: R`<div class="box thm"><span class="lbl">Đạo hàm của đa thức (lớp 11)</span>$(a_nX^n)^{(k)}=\dfrac{n!}{(n-k)!}\,a_nX^{n-k}$, $\ k\le n$.<br>Nên $\deg P^{(k)}=n-k$ khi $\deg P=n$.</div>`,
            say: "Lý thuyết thứ hai, đạo hàm của đa thức, từ lớp mười một. Đạo hàm cấp k của a n X mũ n bằng n giai thừa chia n trừ k giai thừa, nhân a n, nhân X mũ n trừ k. Vì hệ số này khác không khi a n khác không, nên đạo hàm cấp k của P có bậc đúng n trừ k. Số hạng bậc cao nhất của P chỉ cho ra số hạng bậc cao nhất của đạo hàm." },
          { html: R`<div class="box thm"><span class="lbl">Ngoài giáo trình — Giải tích</span>Công thức Taylor cho đa thức bậc $n$:$$P(X+h)=\sum_{k=0}^{n}\frac{h^k}{k!}P^{(k)}(X)$$</div><div class="callout">Đúng <b>tuyệt đối</b> (không có phần dư) vì $P^{(k)}=0$ khi $k\gt n$.</div>`,
            say: "Lý thuyết thứ ba, nằm ngoài giáo trình đại số này: công thức Taylor cho đa thức, thuộc môn Giải tích. P của X cộng h bằng tổng với k chạy từ không đến n của h mũ k chia k giai thừa nhân đạo hàm cấp k của P. Với đa thức, công thức đúng tuyệt đối, không có phần dư, vì các đạo hàm cấp lớn hơn n đều bằng không. Em chỉ cần nhớ nó khi làm ý c." }
        ]}
      ]},

      /* ================= Ý A ================= */
      { sec: "Ý a) — Số chiều", title: "Đếm cơ sở chính tắc (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm một cơ sở của $\mathbb R_n[X]$ rồi đếm số phần tử.</div>`,
            say: "Ý a. Em hãy dừng video và thử làm theo cách này trước. Tìm một cơ sở quen thuộc của không gian đa thức bậc không quá n rồi đếm số phần tử. Số phần tử của cơ sở chính là số chiều.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\{1,X,X^2,\dots,X^n\}$ là cơ sở (sinh: $p=\sum a_kX^k$; ĐLTT: đa thức $0\iff$ mọi hệ số $0$).</span></div>$$\dim\mathbb R_n[X]=n+1$$`,
            say: "Hệ một, X, X bình, đến X mũ n là cơ sở. Hệ sinh vì mọi đa thức bậc không quá n có dạng a không cộng a một X đến a n X mũ n. Hệ độc lập vì đa thức không có mọi hệ số bằng không. Hệ có n cộng một phần tử, nên số chiều của không gian đa thức bậc không quá n bằng n cộng một." }
        ]}
      ]},

      /* ================= Ý B CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: Lập luận bậc", title: "Hệ số cao nhất, ĐLTT rồi đếm (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính bậc của $P^{(k)}$. Giả sử $\lambda_0P+\lambda_1P'+\cdots+\lambda_nP^{(n)}=0$, nhìn hệ số $X^n$, rồi $X^{n-1}$, … để chứng minh mọi $\lambda_k=0$.</div>`,
            say: "Ý b, cách một, lập luận bậc. Em hãy dừng video và thử làm theo cách này trước. Tính bậc của đạo hàm cấp k của P. Giả sử một tổ hợp tuyến tính của P và các đạo hàm bằng đa thức không. Nhìn hệ số của X mũ n, rồi X mũ n trừ một, và cứ thế, chứng minh mọi hệ số lambda bằng không.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$P=a_nX^n+\cdots$, $a_n\neq0$ (vì $\deg P=n$ <b>đúng</b>).</span></div><div class="step"><b class="n">2</b><span>$P^{(k)}$ có số hạng cao nhất $\dfrac{n!}{(n-k)!}a_nX^{n-k}\neq0$ ⇒ $\deg P^{(k)}=n-k$.</span></div>`,
            say: "Bước một: vì P có bậc đúng n nên hệ số cao nhất a n khác không. Bước hai: đạo hàm cấp k của P có số hạng cao nhất là n giai thừa chia n trừ k giai thừa, nhân a n, nhân X mũ n trừ k, hệ số này khác không. Vậy đạo hàm cấp k của P có bậc đúng n trừ k, với k chạy từ không đến n: các bậc là n, n trừ một, đến không." },
          { html: R`<div class="step"><b class="n">3</b><span>Giả sử $\lambda_0P+\lambda_1P^{(1)}+\cdots+\lambda_nP^{(n)}=0$.</span></div><div class="step"><b class="n">4</b><span>Hệ số $X^n$ chỉ đến từ $P$: $\ \lambda_0a_n=0$ ⇒ $\lambda_0=0$.</span></div>`,
            say: "Bước ba: giả sử có một tổ hợp bằng đa thức không. Bước bốn: nhìn hệ số của X mũ n. Chỉ có P mới có bậc n, các đạo hàm đều có bậc nhỏ hơn. Nên hệ số của X mũ n trong tổ hợp là lambda không nhân a n. Đa thức không có hệ số này bằng không, mà a n khác không, nên lambda không bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Còn $\lambda_1P^{(1)}+\cdots=0$. Hệ số $X^{n-1}$ chỉ đến từ $P^{(1)}$: $\lambda_1na_n=0$ ⇒ $\lambda_1=0$.</span></div><div class="step"><b class="n">6</b><span>Lặp lại: $\lambda_2=\cdots=\lambda_n=0$ ⇒ hệ ĐLTT.</span></div>`,
            say: "Bước năm: bỏ số hạng lambda không P đi, còn tổ hợp của các đạo hàm từ cấp một. Bây giờ chỉ đạo hàm cấp một có bậc n trừ một, nên hệ số của X mũ n trừ một là lambda một nhân n nhân a n bằng không, suy ra lambda một bằng không. Bước sáu: lặp lại như vậy, ta được mọi lambda bằng không. Hệ độc lập tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$\mathcal B$ có $n+1$ vector ĐLTT trong không gian $\dim=n+1$ ⇒ <b>cơ sở</b> (Mệnh đề 2.4 iii). ≈ 5 phút.</div>`,
            say: "Kết luận: hệ B có n cộng một vector, độc lập tuyến tính, trong không gian có số chiều n cộng một, theo mệnh đề hai chấm bốn phần ba, B là cơ sở. Cách một chuẩn mực, ngắn, và dùng đúng điều kiện bậc đúng bằng n. Khoảng năm phút." }
        ]}
      ]},

      /* ================= Ý B CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: Ma trận tọa độ tam giác", title: "Định thức khác 0 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=2$, $P=aX^2+bX+c$ ($a\neq0$): viết ma trận tọa độ của $P,P',P''$ theo $(X^2,X,1)$ và tính định thức.</div>`,
            say: "Cách hai, ma trận tọa độ tam giác. Em hãy dừng video và thử làm theo cách này trước. Với n bằng hai, P bằng a X bình cộng b X cộng c, a khác không: viết ma trận tọa độ của P, đạo hàm cấp một và đạo hàm cấp hai theo cơ sở X bình, X, một, rồi tính định thức.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$P=(a,b,c)$, $\ P'=2aX+b=(0,2a,b)$, $\ P''=2a=(0,0,2a)$.</span></div>$$\begin{pmatrix}a&0&0\\b&2a&0\\c&b&2a\end{pmatrix}$$`,
            say: "Tọa độ theo X bình, X, một: P có tọa độ a, b, c. Đạo hàm cấp một là hai a X cộng b, tọa độ không, hai a, b. Đạo hàm cấp hai là hai a, tọa độ không, không, hai a. Xếp ba tọa độ thành ba cột, ta được ma trận tam giác dưới như trên màn hình." },
          { html: R`$$\det=a\cdot2a\cdot2a=4a^3\neq0$$<div class="box sum"><span class="lbl">Tổng quát</span>Cột của $P^{(k)}$ có $k$ số $0$ đầu, rồi $\dfrac{n!}{(n-k)!}a_n\neq0$ ⇒ tam giác dưới, đường chéo khác $0$ ⇒ $\det\neq0$ ⇒ cơ sở. ≈ 3 phút.</div>`,
            say: "Định thức của ma trận tam giác bằng tích các phần tử trên đường chéo: a nhân hai a nhân hai a, bằng bốn a mũ ba, khác không vì a khác không. Tổng quát cho n bất kỳ: cột của đạo hàm cấp k có k số không đầu tiên, rồi đến n giai thừa chia n trừ k giai thừa nhân a n khác không, nên ma trận là tam giác dưới với đường chéo khác không, định thức khác không, hệ là cơ sở." }
        ]}
      ]},

      /* ================= Ý B CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: Hệ sinh từ dưới lên", title: "Chứng minh B sinh ra cả không gian đa thức (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng minh $1\in L(\mathcal B)$ từ $P^{(n)}$, rồi $X\in L(\mathcal B)$ từ $P^{(n-1)}$, … bằng quy nạp.</div>`,
            say: "Cách ba, hệ sinh từ dưới lên. Em hãy dừng video và thử làm theo cách này trước. Từ đạo hàm cấp n của P, chứng minh đa thức một thuộc không gian sinh của B. Từ đạo hàm cấp n trừ một, chứng minh X cũng thuộc. Cứ thế bằng quy nạp để mọi lũy thừa X đều thuộc không gian sinh.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$P^{(n)}=n!\,a_n\neq0$ là hằng số ⇒ $1=\dfrac{P^{(n)}}{n!\,a_n}\in L(\mathcal B)$.</span></div><div class="step"><b class="n">2</b><span>$P^{(n-1)}=n!\,a_nX+c'$ ⇒ $X=\dfrac{P^{(n-1)}-c'\cdot1}{n!\,a_n}\in L(\mathcal B)$.</span></div>`,
            say: "Đạo hàm cấp n của P là hằng số n giai thừa nhân a n, khác không. Chia cho hằng số đó, ta được đa thức một thuộc không gian sinh của B. Đạo hàm cấp n trừ một của P là n giai thừa nhân a n nhân X, cộng một hằng số c phẩy. Vì một đã thuộc không gian sinh, nên chuyển hằng số sang rồi chia: X thuộc không gian sinh." },
          { html: R`<div class="step"><b class="n">3</b><span>Giả sử $1,X,\dots,X^{m-1}\in L(\mathcal B)$. $P^{(n-m)}=\dfrac{n!}{m!}a_nX^m+(\text{bậc}\lt m)$ ⇒ $X^m\in L(\mathcal B)$.</span></div><div class="box sum"><span class="lbl">Kết luận Cách 3</span>Mọi $X^k\in L(\mathcal B)$ ⇒ $L(\mathcal B)=\mathbb R_n[X]$. $n+1$ vector sinh không gian $n+1$ chiều ⇒ <b>cơ sở</b>. ≈ 5 phút.</div>`,
            say: "Quy nạp: giả sử các đa thức một, X, đến X mũ m trừ một đã thuộc không gian sinh. Đạo hàm cấp n trừ m của P bằng n giai thừa chia m giai thừa, nhân a n, nhân X mũ m, cộng các số hạng bậc nhỏ hơn m. Phần bậc nhỏ hơn m đã thuộc không gian sinh, nên X mũ m cũng thuộc. Vậy mọi lũy thừa X thuộc, B sinh ra cả không gian; n cộng một vector sinh không gian n cộng một chiều thì là cơ sở." }
        ]}
      ]},

      /* ================= Ý C CÁCH 4 ================= */
      { sec: "Ý c) — Cách 4: Công thức Taylor", title: "Nhớ Taylor thì đọc thẳng tọa độ (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng công thức Taylor cho đa thức, viết $Q(X)=P(X+h)$ thành tổ hợp tuyến tính của $P,P',\dots,P^{(n)}$ rồi đọc tọa độ.</div>`,
            say: "Ý c, cách bốn, công thức Taylor. Em hãy dừng video và thử làm theo cách này trước. Dùng công thức Taylor cho đa thức, viết P của X cộng h thành tổ hợp tuyến tính của P và các đạo hàm của nó, rồi đọc tọa độ. Nhắc lại: công thức Taylor là kiến thức Giải tích, ngoài giáo trình đại số, nên bài làm phải nói rõ điều đó.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>(Giải tích) $Q(X)=P(X+h)=P+hP'+\dfrac{h^2}{2!}P''+\cdots+\dfrac{h^n}{n!}P^{(n)}$.</span></div>`,
            say: "Theo công thức Taylor của môn Giải tích, đúng tuyệt đối cho đa thức bậc n: P của X cộng h bằng P cộng h nhân P phẩy, cộng h bình chia hai giai thừa nhân đạo hàm cấp hai, và cứ thế đến h mũ n chia n giai thừa nhân đạo hàm cấp n." },
          { html: R`<div class="step"><b class="n">2</b><span>Vế phải là tổ hợp tuyến tính của $\mathcal B$; tọa độ <b>duy nhất</b> (Ch. III §2.5).</span></div>$$Q_{\mathcal B}=\left(1,\ h,\ \frac{h^2}{2!},\ \dots,\ \frac{h^n}{n!}\right)$$`,
            say: "Vế phải chính là tổ hợp tuyến tính của cơ sở B với các hệ số một, h, h bình chia hai giai thừa, đến h mũ n chia n giai thừa. Vì tọa độ theo cơ sở là duy nhất, theo mục hai chấm năm, đây chính là tọa độ của Q theo B. Cách bốn mất khoảng hai phút, nhưng phải nhớ công thức Taylor và nói rõ nó thuộc Giải tích." }
        ]}
      ]},

      /* ================= Ý C CÁCH 5 ================= */
      { sec: "Ý c) — Cách 5: Đồng nhất hệ số (n = 2)", title: "Khi quên Taylor: thử n=2 để thấy quy luật (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=2$, $P=aX^2+bX+c$ ($a\neq0$): tìm $c_0,c_1,c_2$ sao cho $c_0P+c_1P'+c_2P''=P(X+h)$ bằng đồng nhất hệ số.</div>`,
            say: "Cách năm, khi em quên công thức Taylor. Em hãy dừng video và thử làm theo cách này trước. Lấy n bằng hai, P bằng a X bình cộng b X cộng c, a khác không. Tìm c không, c một, c hai sao cho c không nhân P cộng c một nhân P phẩy cộng c hai nhân P hai phẩy bằng P của X cộng h, bằng đồng nhất hệ số.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$P'=2aX+b$, $\ P''=2a$.</span></div><div class="step"><b class="n">2</b><span>$P(X+h)=aX^2+(2ah+b)X+(ah^2+bh+c)$.</span></div>`,
            say: "Đạo hàm cấp một là hai a X cộng b, đạo hàm cấp hai là hai a. Khai triển P của X cộng h: a nhân X cộng h bình, cộng b nhân X cộng h, cộng c, bằng a X bình, cộng hai a h cộng b, nhân X, cộng a h bình cộng b h cộng c." },
          { html: R`<div class="step"><b class="n">3</b><span>Vế trái: $c_0P+c_1P'+c_2P''$</span></div>$$=c_0aX^2+(c_0b+2ac_1)X+(c_0c+c_1b+2ac_2)$$`,
            say: "Vế trái: c không nhân P, cộng c một nhân P phẩy, cộng c hai nhân P hai phẩy. Hệ số của X bình là c không nhân a. Hệ số của X là c không nhân b cộng hai a c một. Hệ số tự do là c không nhân c, cộng c một nhân b, cộng hai a c hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$X^2$: $c_0a=a$ ⇒ $c_0=1$.</span></div><div class="step"><b class="n">5</b><span>$X$: $b+2ac_1=2ah+b$ ⇒ $c_1=h$.</span></div><div class="step"><b class="n">6</b><span>Hệ số tự do: $c+bh+2ac_2=ah^2+bh+c$ ⇒ $c_2=\dfrac{h^2}2$.</span></div>`,
            say: "Đồng nhất. Hệ số X bình: c không nhân a bằng a, mà a khác không nên c không bằng một. Hệ số X: b cộng hai a c một bằng hai a h cộng b, nên c một bằng h. Hệ số tự do: c cộng b h cộng hai a c hai bằng a h bình cộng b h cộng c, nên hai a c hai bằng a h bình, tức c hai bằng h bình chia hai." },
          { html: R`<div class="box sum"><span class="lbl">Quy luật</span>$n=2$: $\left(1,h,\dfrac{h^2}{2!}\right)$ ⇒ tổng quát $\dfrac{h^k}{k!}$.<br>Kiểm với $P=X^m$: $(X+h)^m=\sum_k\binom mkh^kX^{m-k}$ và $\dfrac1{k!}(X^m)^{(k)}=\binom mkX^{m-k}$.</div>`,
            say: "Quy luật: với n bằng hai, tọa độ là một, h, h bình chia hai giai thừa, nên tổng quát là h mũ k chia k giai thừa. Để kiểm cho n tùy ý, lấy P bằng X mũ m: nhị thức Newton cho X cộng h mũ m bằng tổng của tổ hợp chập k của m, nhân h mũ k, nhân X mũ m trừ k; còn đạo hàm cấp k của X mũ m chia k giai thừa đúng bằng tổ hợp chập k của m nhân X mũ m trừ k. Hai bên khớp, rồi cộng tuyến tính cho mọi P. Cách năm mất khoảng sáu phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>b1 bậc, hệ số cao nhất</td><td>Ch. III §2.2</td><td>≈ 5 phút</td><td>🏆 ý b</td></tr><tr><td>b2 ma trận tam giác</td><td>Ch. V §1.5</td><td>≈ 3 phút</td><td>Nhanh, cần giải thích</td></tr><tr><td>b3 hệ sinh từ dưới lên</td><td>Ch. III §2.1</td><td>≈ 5 phút</td><td>Ít dùng</td></tr><tr><td>c4 Taylor · c5 đồng nhất</td><td>Giải tích · Ch. 0</td><td>≈ 2 · 6 phút</td><td>Nhớ / quên Taylor</td></tr></table>`,
            say: "Bảng so sánh. Ý b: cách một, lập luận bậc, khoảng năm phút; cách hai, ma trận tam giác, khoảng ba phút, cần giải thích vì sao tam giác; cách ba, hệ sinh từ dưới lên, khoảng năm phút, ít dùng. Ý c: cách bốn dùng công thức Taylor, khoảng hai phút, ngoài giáo trình; cách năm đồng nhất hệ số với n bằng hai, khoảng sáu phút." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>b) <b>Cách 1</b> — chuẩn mực, ngắn. c) <b>Cách 4</b> nếu nhớ Taylor (thêm câu “tọa độ là duy nhất”); quên thì <b>Cách 5</b> với $n=2$ để thấy quy luật.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Hệ đa thức có bậc đôi một khác nhau ⇒ ĐLTT; đủ $\dim$ vector ⇒ cơ sở.</div>`,
            say: "Cho bài này: ý b chọn cách một, chuẩn mực và ngắn. Ý c, nếu nhớ Taylor thì dùng cách bốn, nhớ thêm một câu rằng tọa độ là duy nhất; nếu quên thì dùng cách năm với n bằng hai để thấy quy luật rồi phát biểu tổng quát. Quy tắc chung cho bài tương tự: hệ đa thức có bậc đôi một khác nhau thì độc lập, đủ số vector bằng số chiều thì là cơ sở." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy: bậc “đúng” $n$</span>Cần $\deg P=n$ <b>đúng</b>. Nếu $\deg P\lt n$ thì $P^{(n)}=0$ và hệ <b>PTTT</b> (có vector $0$).</div><div class="box sum"><span class="lbl">⚡ Mẹo</span>Bậc đôi một khác nhau ⇒ ĐLTT — dùng cả ở Bài 20 và các bài bổ sung.</div>`,
            say: "Bẫy lớn nhất: điều kiện bậc đúng bằng n. Nếu bậc của P nhỏ hơn n thì đạo hàm cấp n của P bằng đa thức không, hệ chứa vector không nên phụ thuộc, không thể là cơ sở. Khi làm bài, đừng quên nói rõ vì P có bậc đúng n nên hệ số cao nhất khác không. Mẹo: bậc đôi một khác nhau thì độc lập, em đã dùng ở bài hai mươi và sẽ dùng nhiều lần nữa." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại c) với $n=1$, $P=X$</span>$P'=1$; $Q=X+h=1\cdot X+h\cdot1$ ⇒ $Q_{\mathcal B}=(1,h)$ ✔ khớp $\left(1,\frac{h^1}{1!}\right)$.</div>`,
            say: "Thử lại ý c trong mười lăm giây với n bằng một và P bằng X. Đạo hàm của X là một. Q bằng X cộng h bằng một nhân X, cộng h nhân một, nên tọa độ là một, h. Khớp với công thức một, h chia một giai thừa. Với n bằng hai, em có thể thử P bằng X bình: X cộng h bình bằng X bình cộng hai h X cộng h bình, và tọa độ một, h, h bình chia hai, đúng." },
          { html: R`<div class="box warn"><span class="lbl">Lỗi hay gặp</span>• Quên nói <b>tọa độ duy nhất</b> khi đọc tọa độ từ Taylor.<br>• Quên nói Taylor thuộc <b>Giải tích</b>.<br>• Viết hệ số $\dfrac{h^k}{k}$ thay vì $\dfrac{h^k}{k!}$.</div>`,
            say: "Các lỗi hay gặp ở ý c. Một: đọc tọa độ từ công thức Taylor mà quên nói tọa độ theo một cơ sở là duy nhất. Hai: quên ghi rõ công thức Taylor là kiến thức Giải tích, ngoài giáo trình. Ba: viết h mũ k chia k thay vì chia k giai thừa; với k bằng hai thì chia hai trùng, nhưng từ k bằng ba trở đi là sai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 21", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>a) $\dim\mathbb R_n[X]=n+1$. b) $\mathcal B$ là cơ sở. c) $Q_{\mathcal B}=\left(1,h,\dfrac{h^2}{2!},\dots,\dfrac{h^n}{n!}\right)$.</div><div class="chips"><span class="chip c1">$\deg P^{(k)}=n-k$</span><span class="chip c2">$n+1$ ĐLTT ⇒ cơ sở</span><span class="chip c3">Taylor (Giải tích)</span></div>`,
            say: "Tóm tắt bài hai mươi mốt. Ý a: số chiều bằng n cộng một. Ý b: B là cơ sở vì các đạo hàm có bậc giảm dần đúng một, hệ độc lập, và đủ n cộng một vector. Ý c: tọa độ của P của X cộng h theo B là một, h, h bình chia hai giai thừa, đến h mũ n chia n giai thừa, theo công thức Taylor." },
          { html: R`<div class="callout">🎯 Đề thi: nói rõ $\deg P=n$ <b>đúng</b> · lập luận bậc từ hệ số cao nhất · tọa độ <b>duy nhất</b> · ghi chú Taylor thuộc Giải tích · không nhớ thì thử $n=2$.</div>`,
            say: "Chiến lược thi. Ghi rõ P có bậc đúng n; lập luận bậc từ hệ số cao nhất xuống; nêu tọa độ là duy nhất; nhắc rằng Taylor thuộc Giải tích; nếu không nhớ Taylor thì thử n bằng hai. Em hãy tự viết lại phần chứng minh ý b rồi đối chiếu với video." }
        ]}
      ]}
    ]
  };
})();
