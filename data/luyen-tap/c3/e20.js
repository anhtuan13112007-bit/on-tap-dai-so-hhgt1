/* Video giải bài — Chương 3, e20: Bài 20 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e20"] = {
    id: "g-e20", title: "Bài 20 — hệ nào là cơ sở của không gian đa thức bậc không quá 3 và tìm tọa độ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 20 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $\mathbb R_3[X]$, tập nào là cơ sở: $\{1,X,X^2,X^3\}$; $\{X+4,\ X^2-1,\ X^3-X\}$; $\{1,\ X+1,\ X^2+1,\ X^3+1\}$? Khi là cơ sở, tìm tọa độ của $p(X)=1+X+X^2$.</div>`,
            say: "Chào em. Đây là video bài hai mươi, chương ba. Trong không gian đa thức bậc không quá ba, có ba tập: tập thứ nhất là một, X, X bình, X mũ ba; tập thứ hai là X cộng bốn, X bình trừ một, X mũ ba trừ X; tập thứ ba là một, X cộng một, X bình cộng một, X mũ ba cộng một. Em phải xét tập nào là cơ sở, và với tập là cơ sở thì tìm tọa độ của đa thức p bằng một cộng X cộng X bình." },
          { html: R`<div class="chips"><span class="chip c1">3 tập — xét từng tập</span><span class="chip c2">$\dim\mathbb R_3[X]=4$ — <b>đếm số phần tử</b></span><span class="chip c3">Tập là cơ sở ⇒ tìm tọa độ của $p$</span></div><div class="callout">Hệ 1 đọc ngay · Hệ 2 loại bằng cách đếm · Hệ 3 là hệ cần làm kỹ.</div>`,
            say: "Thầy gạch chân ba điều. Một: có ba tập, phải kết luận cho từng tập. Hai: số chiều của không gian bằng bốn, nên cơ sở phải có đúng bốn đa thức. Ba: ở tập nào là cơ sở thì phải tìm thêm tọa độ của p. Dự báo: tập một là cơ sở chính tắc, đọc ngay; tập hai chỉ có ba đa thức nên bị loại; tập ba là tập cần làm kỹ, và ta sẽ giải nó bằng ba cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 (cơ sở) rồi dạng 9 (tọa độ)", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: có phải cơ sở?</span><span class="chip c2">Dạng 9: tìm tọa độ</span><span class="chip c3">Không gian đa thức</span></div><div class="callout">Bài ghép hai dạng: <b>đếm số vector</b> rồi mới kiểm độc lập, sau đó <b>đồng nhất hệ số</b> để ra tọa độ.</div>`,
            say: "Nhận diện. Bài này ghép hai dạng. Phần có phải cơ sở thuộc dạng tám: đếm số vector so với số chiều rồi mới kiểm độc lập. Phần tìm tọa độ thuộc dạng chín: viết đa thức đã cho thành tổ hợp tuyến tính của cơ sở và đồng nhất hệ số. Không gian là không gian đa thức, nên có những mẹo riêng về bậc." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ma trận tọa độ + đồng nhất hệ số — Ch. III §2.4–2.5</span></div><div class="chips"><span class="chip c2">Cách 2: lập luận bậc + nhìn nhanh — Ch. 0 §3.1</span></div><div class="chips"><span class="chip c3">Cách 3: Gauss–Jordan $4\times5$ — Ch. III §2.5</span></div>`,
            say: "Với tập thứ ba có ba cách. Cách một: viết ma trận tọa độ rồi đồng nhất hệ số. Cách hai: lập luận bậc đôi một khác nhau và nhìn thẳng ra tọa độ, nhanh nhất. Cách ba: Gauss Jordan trên ma trận mở rộng bốn nhân năm, theo sơ đồ của giáo trình ở mục hai chấm năm. Trước đó, thầy xử lý nhanh hai tập đầu." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Số chiều, Mệnh đề 2.4, tọa độ, đồng nhất hệ số", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.3</span>$\{1,X,X^2,X^3\}$ là cơ sở của $\mathbb R_3[X]$ ⇒ $\dim\mathbb R_3[X]=4$. Cơ sở phải có <b>đúng 4</b> vector.</div><div class="box thm"><span class="lbl">Mệnh đề 2.4 (iii)</span>Đúng $n=\dim V$ vector: cơ sở $\iff$ ĐLTT. Ít hơn $n$ vector ⇒ không sinh ra $V$.</div>`,
            say: "Lý thuyết thứ nhất, chương ba, mục hai chấm ba và mệnh đề hai chấm bốn. Không gian đa thức bậc không quá ba có cơ sở tự nhiên một, X, X bình, X mũ ba, nên số chiều bằng bốn, và mọi cơ sở phải có đúng bốn đa thức. Với đúng bốn đa thức, cơ sở tương đương độc lập. Với ít hơn bốn đa thức thì không thể sinh ra cả không gian." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.5 — tọa độ</span>$p=x_1e_1+\cdots+x_ne_n\Rightarrow p_{\mathcal B}=(x_1,\dots,x_n)$, theo <b>đúng thứ tự</b> của cơ sở.</div><div class="box thm"><span class="lbl">Ch. 0 §3.1</span>Hai đa thức bằng nhau $\iff$ các hệ số cùng bậc bằng nhau.</div>`,
            say: "Lý thuyết thứ hai. Tọa độ của p theo cơ sở là bộ hệ số duy nhất trong cách viết p thành tổ hợp tuyến tính của cơ sở, và phải ghi đúng thứ tự cơ sở mà đề cho. Để tìm các hệ số ta dùng chương không, mục ba chấm một: hai đa thức bằng nhau khi và chỉ khi các hệ số của từng lũy thừa X bằng nhau." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 — bậc khác nhau</span>Các đa thức có bậc đôi một khác nhau ⇒ ĐLTT (hạng tử bậc cao nhất không bị triệt tiêu).</div>`,
            say: "Lý thuyết thứ ba, một nhận xét về độc lập tuyến tính. Nếu các đa thức có bậc đôi một khác nhau thì chúng độc lập. Lý do: trong tổ hợp tuyến tính bằng không, hệ số của lũy thừa cao nhất chỉ đến từ đa thức có bậc cao nhất, nên hệ số đó bằng không; bỏ nó đi, rồi lặp lại với bậc kế tiếp. Chốt lại: bậc đôi một khác nhau, độc lập ngay." }
        ]}
      ]},

      /* ================= HỆ 1 VÀ 2 ================= */
      { sec: "Hệ 1 và hệ 2 — xử lý nhanh", title: "Cơ sở chính tắc và hệ chỉ có 3 phần tử", scenes: [
        { title: "Hệ 1: cơ sở chính tắc", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Hệ $\{1,X,X^2,X^3\}$ có là cơ sở không? Nếu có, viết $p=1+X+X^2$ theo hệ này.</div>`,
            say: "Hệ thứ nhất. Em hãy dừng video và thử làm theo cách này trước. Hệ một, X, X bình, X mũ ba có là cơ sở không, và tọa độ của p bằng một cộng X cộng X bình theo hệ này là gì. Chỉ cần nhớ lại ví dụ ở mục hai chấm ba của giáo trình.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\{1,X,X^2,X^3\}$ là cơ sở tự nhiên (Ch. III §2.3, ví dụ d).</span></div><div class="step"><b class="n">2</b><span>$p=1\cdot1+1\cdot X+1\cdot X^2+0\cdot X^3$</span></div>$$p_{\mathcal B}=(1,1,1,0)$$`,
            say: "Đây chính là cơ sở tự nhiên của không gian đa thức, giáo trình đã chứng minh ở mục hai chấm ba. Tọa độ đọc ngay từ hệ số: p bằng một nhân một, cộng một nhân X, cộng một nhân X bình, cộng không nhân X mũ ba. Vậy tọa độ là một, một, một, không. Đừng quên số không ở vị trí cuối." }
        ]},
        { title: "Hệ 2: chỉ có 3 phần tử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Hệ $\{X+4,\ X^2-1,\ X^3-X\}$: có là cơ sở không? Nó ĐLTT không? Có sinh ra $\mathbb R_3[X]$ không?</div>`,
            say: "Hệ thứ hai. Em hãy dừng video và thử làm theo cách này trước. Hệ X cộng bốn, X bình trừ một, X mũ ba trừ X có là cơ sở không? Hệ này độc lập không, và có sinh ra cả không gian không? Việc đầu tiên luôn là đếm số phần tử so với số chiều.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\dim\mathbb R_3[X]=4$, hệ chỉ có $3\lt4$ đa thức.</span></div><div class="step"><b class="n">2</b><span>Ít hơn $\dim$ ⇒ <b>không</b> sinh ra $\mathbb R_3[X]$ (Mệnh đề 2.4) ⇒ <b>không là cơ sở</b>.</span></div>`,
            say: "Số chiều bằng bốn, mà hệ chỉ có ba đa thức, ít hơn số chiều. Theo mệnh đề hai chấm bốn, ba đa thức không thể sinh ra không gian bốn chiều, nên hệ này không là cơ sở. Chỉ cần đếm, mất mười giây, không cần tính gì thêm." },
          { html: R`<div class="step"><b class="n">3</b><span>Bậc $1,2,3$ đôi một khác nhau ⇒ hệ vẫn <b>ĐLTT</b>.</span></div><div class="step"><b class="n">4</b><span>Thử: $a(X+4)+b(X^2-1)+c(X^3-X)=1$ ⇒ $c=0$, $b=0$, $a=0$, nhưng hằng số $4a-b=0\neq1$.</span></div>`,
            say: "Chú ý, lý do không là cơ sở là thiếu vector, chứ không phải phụ thuộc. Ba đa thức này có bậc một, hai, ba đôi một khác nhau nên độc lập. Để thấy rõ chúng không sinh, thử viết đa thức một bằng a nhân X cộng bốn, cộng b nhân X bình trừ một, cộng c nhân X mũ ba trừ X. Hệ số X mũ ba cho c bằng không, X bình cho b bằng không, X cho a bằng không, nhưng hệ số tự do bốn a trừ b bằng không, không bằng một. Vô lý, nên một không thuộc không gian sinh." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ma trận tọa độ + đồng nhất hệ số", title: "Hệ 3: kiểm cơ sở rồi tìm tọa độ (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Hệ 3: $\{1,X+1,X^2+1,X^3+1\}$. Viết ma trận tọa độ theo $(1,X,X^2,X^3)$, kết luận cơ sở. Rồi đồng nhất hệ số để tìm tọa độ của $p$.</div>`,
            say: "Cách một, ma trận tọa độ và đồng nhất hệ số, cho hệ thứ ba. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận tọa độ của bốn đa thức theo cơ sở tự nhiên, xem hạng, kết luận có là cơ sở không. Sau đó viết p bằng a nhân một, cộng b nhân X cộng một, cộng c nhân X bình cộng một, cộng d nhân X mũ ba cộng một, và đồng nhất hệ số.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ có 4 đa thức, $\dim\mathbb R_3[X]=4$ ⇒ đủ số lượng, chỉ cần kiểm ĐLTT.</span></div><div class="step"><b class="n">2</b><span>Tọa độ theo $(1,X,X^2,X^3)$: $1\to(1,0,0,0)$, $X+1\to(1,1,0,0)$.</span></div>`,
            say: "Bước một: đếm. Có bốn đa thức, số chiều bằng bốn, đủ số lượng, nên chỉ cần kiểm độc lập. Bước hai: viết tọa độ từng đa thức theo cơ sở tự nhiên. Đa thức một có tọa độ một, không, không, không. Đa thức X cộng một có hệ số tự do một và hệ số X bằng một, nên tọa độ một, một, không, không." },
          { html: R`<div class="step"><b class="n">3</b><span>$X^2+1\to(1,0,1,0)$, $\ X^3+1\to(1,0,0,1)$.</span></div>$$\begin{pmatrix}1&1&1&1\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$`,
            say: "Tương tự, X bình cộng một có tọa độ một, không, một, không; X mũ ba cộng một có tọa độ một, không, không, một. Xếp bốn tọa độ thành bốn cột, ta được ma trận: dòng một toàn số một, các dòng còn lại chỉ có một số một nằm trên đường chéo." },
          { html: R`<div class="box pf"><span class="lbl">Kết luận cơ sở</span>Ma trận <b>tam giác trên</b>, đường chéo toàn $1$ ⇒ $\det=1\neq0$ (Ch. V) ⇒ hạng $4$ ⇒ ĐLTT ⇒ <b>cơ sở</b>.</div>`,
            say: "Ma trận này là tam giác trên, đường chéo toàn số một, nên định thức bằng một, khác không, hạng bằng bốn. Bốn đa thức độc lập trong không gian bốn chiều, theo mệnh đề hai chấm bốn, là cơ sở. Hệ thứ ba là cơ sở." },
          { html: R`<div class="step"><b class="n">4</b><span>$a+b(X+1)+c(X^2+1)+d(X^3+1)=1+X+X^2$</span></div>$$(a+b+c+d)+bX+cX^2+dX^3=1+X+X^2$$`,
            say: "Bước bốn: tìm tọa độ. Viết p bằng a nhân một, cộng b nhân X cộng một, cộng c nhân X bình cộng một, cộng d nhân X mũ ba cộng một. Khai triển và gom theo lũy thừa của X: hệ số tự do là a cộng b cộng c cộng d, hệ số X là b, hệ số X bình là c, hệ số X mũ ba là d. Vế phải là một cộng X cộng X bình." },
          { html: R`<div class="step"><b class="n">5</b><span>Đồng nhất: $d=0,\ \ c=1,\ \ b=1,\ \ a+b+c+d=1$</span></div>$$a=1-1-1-0=-1$$`,
            say: "Đồng nhất hệ số. Hệ số X mũ ba cho d bằng không. Hệ số X bình cho c bằng một. Hệ số X cho b bằng một. Hệ số tự do cho a cộng b cộng c cộng d bằng một, nên a bằng một trừ một trừ một trừ không, bằng trừ một." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số hệ 3</span>$p_{\mathcal B}=(-1,\ 1,\ 1,\ 0)$ theo thứ tự $(1,\ X+1,\ X^2+1,\ X^3+1)$. ≈ 4 phút.</div>`,
            say: "Kết luận cách một: tọa độ của p theo hệ thứ ba là trừ một, một, một, không, theo đúng thứ tự một, X cộng một, X bình cộng một, X mũ ba cộng một. Cách một đầy đủ, chặt chẽ, mất khoảng bốn phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Lập luận bậc + nhìn nhanh", title: "Thấy đáp số trong 1 phút (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Nhìn bậc của bốn đa thức của hệ 3. Rồi thử viết $p=1+X+X^2$ trực tiếp từ các đa thức đã cho, không giải hệ.</div>`,
            say: "Cách hai, lập luận bậc và nhìn nhanh. Em hãy dừng video và thử làm theo cách này trước. Nhìn bậc của bốn đa thức của hệ thứ ba, kết luận ngay độc lập và cơ sở. Rồi thử ghép p bằng một cộng X cộng X bình trực tiếp từ các đa thức đã cho, không cần giải hệ phương trình.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Bậc của $1,X+1,X^2+1,X^3+1$ là $0,1,2,3$ — <b>đôi một khác nhau</b> ⇒ ĐLTT.</span></div><div class="step"><b class="n">2</b><span>4 vector ĐLTT, $\dim=4$ ⇒ <b>cơ sở</b> (Mệnh đề 2.4).</span></div>`,
            say: "Bậc của bốn đa thức là không, một, hai, ba, đôi một khác nhau, nên độc lập, theo nhận xét ở phần lý thuyết. Bốn vector độc lập trong không gian bốn chiều thì là cơ sở. Kết luận về cơ sở xong chỉ trong mười giây, không cần viết ma trận." },
          { html: R`<div class="step"><b class="n">3</b><span>$p=1+X+X^2=(X+1)+(X^2+1)-1$</span></div>$$p=-1\cdot1+1\cdot(X+1)+1\cdot(X^2+1)+0\cdot(X^3+1)$$`,
            say: "Bây giờ nhìn nhanh. X cộng một đã có sẵn trong hệ, X bình cộng một cũng có sẵn. Tổng hai đa thức này là X bình cộng X cộng hai. Muốn được X bình cộng X cộng một thì trừ đi một, mà một cũng có trong hệ. Vậy p bằng trừ một nhân một, cộng một nhân X cộng một, cộng một nhân X bình cộng một, cộng không nhân X mũ ba cộng một." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>$p_{\mathcal B}=(-1,1,1,0)$ — trùng Cách 1. Trình bày bài thi vẫn nên ghi bước đồng nhất hệ số cho chặt chẽ. ≈ 1 phút.</div>`,
            say: "Kết quả trừ một, một, một, không, trùng với cách một. Lưu ý: nhìn nhanh giúp em thấy đáp số và kiểm tra, nhưng bài làm trên giấy thi nên ghi thêm bước đồng nhất hệ số cho chặt chẽ, như ở cách một. Cách hai mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Gauss–Jordan trên ma trận mở rộng", title: "Theo sơ đồ giáo trình mục 2.5 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập ma trận mở rộng $(e_1\ e_2\ e_3\ e_4\mid p)$ với các cột là <b>tọa độ</b> rồi đưa về $(I_4\mid p_{\mathcal B})$.</div>`,
            say: "Cách ba, Gauss Jordan theo sơ đồ của giáo trình. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng bốn nhân năm: bốn cột đầu là tọa độ bốn đa thức của hệ, cột thứ năm là tọa độ của p. Rồi đưa về ma trận đơn vị ghép với cột tọa độ.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Tọa độ $p=1+X+X^2$ theo $(1,X,X^2,X^3)$ là $(1,1,1,0)$.</span></div><div class="step"><b class="n">2</b><span>Các dòng của ma trận mở rộng: $D_1=(1,1,1,1\mid1)$, $D_2=(0,1,0,0\mid1)$.</span></div><div class="step"><b class="n">3</b><span>$D_3=(0,0,1,0\mid1)$, $\ D_4=(0,0,0,1\mid0)$.</span></div>`,
            say: "Tọa độ của p theo cơ sở tự nhiên là một, một, một, không. Dòng thứ nhất của ma trận mở rộng là một, một, một, một, rồi vạch, rồi một. Dòng thứ hai là không, một, không, không, vạch, một. Dòng thứ ba là không, không, một, không, vạch, một. Dòng thứ tư là không, không, không, một, vạch, không." },
          { html: R`<div class="step"><b class="n">4</b><span>Chỉ cần xử lý dòng 1: $D_1-D_2-D_3-D_4$</span></div><div class="step"><b class="n">5</b><span>$(1,1,1,1\mid1)-(0,1,0,0\mid1)-(0,0,1,0\mid1)-(0,0,0,1\mid0)=(1,0,0,0\mid-1)$</span></div>`,
            say: "Ba dòng cuối đã ở dạng đơn vị, chỉ cần khử các số một thừa ở dòng một. Lấy dòng một trừ dòng hai, trừ dòng ba, trừ dòng bốn. Bên trái: một, một, một, một trừ không, một, không, không, trừ không, không, một, không, trừ không, không, không, một, ra một, không, không, không. Bên phải: một trừ một trừ một trừ không bằng trừ một." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3</span>Vế trái đưa được về $I_4$ ⇒ hạng $4$ ⇒ cơ sở; cột cuối: $p_{\mathcal B}=(-1,1,1,0)$. ≈ 3 phút.</div>`,
            say: "Vế trái đã thành ma trận đơn vị bốn nhân bốn, tức hạng bằng bốn, nên hệ là cơ sở. Cột cuối là tọa độ: trừ một, một, một, không. Một lần khử vừa cho kết luận cơ sở vừa cho tọa độ, nhưng với ma trận tam giác như thế này, cách này không nhanh hơn cách hai. Khoảng ba phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 ma trận tọa độ + đồng nhất</td><td>Ch. III §2.4–2.5</td><td>≈ 4 phút</td><td>🏆 ghi bài thi</td></tr><tr><td>2 bậc + nhìn nhanh</td><td>Ch. III §2.2 · Ch. 0 §3.1</td><td>≈ 1 phút</td><td>Thấy đáp số, thử lại</td></tr><tr><td>3 Gauss–Jordan</td><td>Ch. III §2.5</td><td>≈ 3 phút</td><td>Không có cấu trúc đặc biệt</td></tr></table>`,
            say: "Bảng so sánh cho hệ thứ ba. Cách một, ma trận tọa độ và đồng nhất hệ số, khoảng bốn phút, dùng chương ba và chương không. Cách hai, bậc và nhìn nhanh, khoảng một phút. Cách ba, Gauss Jordan, khoảng ba phút. Về tốc độ, cách hai nhanh nhất; về độ chặt chẽ khi trình bày, cách một." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>① <b>Đếm số phần tử trước tiên</b> (loại ngay hệ 2). ② Hệ 3: dùng <b>Cách 2</b> để thấy đáp số trong 1 phút, rồi trình bày bằng <b>đồng nhất hệ số</b> như Cách 1.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Bài đa thức: đếm số phần tử, nhìn bậc, cố viết $p$ thẳng từ các đa thức cho, rồi mới giải hệ.</div>`,
            say: "Cho bài này: việc đầu tiên là đếm số phần tử, loại ngay hệ thứ hai. Với hệ thứ ba, dùng cách hai để thấy đáp số trong một phút, rồi trình bày bằng đồng nhất hệ số như cách một để đủ điểm. Quy tắc chung cho bài đa thức: đếm, nhìn bậc, thử ghép đa thức cần tìm thẳng từ các đa thức cho trước, rồi mới giải hệ nếu cần." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy: hệ 2</span>Hệ $\{X+4,X^2-1,X^3-X\}$ vẫn <b>ĐLTT</b>. Lý do đúng là <b>thiếu</b> vector (không sinh), không phải phụ thuộc. Bổ sung đa thức $1$ sẽ được cơ sở.</div>`,
            say: "Bẫy thứ nhất, ở hệ thứ hai. Nhiều bạn viết hệ này phụ thuộc tuyến tính, sai hoàn toàn: ba đa thức có bậc đôi một khác nhau nên độc lập. Lý do đúng là hệ thiếu một vector, không sinh ra cả không gian. Nếu bổ sung đa thức một thì được bốn đa thức với bậc không, một, hai, ba, tạo thành cơ sở." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>$-1+(X+1)+(X^2+1)+0\cdot(X^3+1)$<br>$=-1+X+1+X^2+1=1+X+X^2$ ✔</div>`,
            say: "Mẹo thử lại trong mười lăm giây: thế tọa độ vừa tìm vào. Trừ một, cộng X cộng một, cộng X bình cộng một, cộng không. Gộp lại: trừ một cộng một cộng một bằng một, cộng X, cộng X bình, đúng bằng p. Khi tìm tọa độ, luôn thử lại như vậy, rất ít tốn thời gian mà tránh được sai dấu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khác</span>• Ghi tọa độ đúng <b>thứ tự</b> cơ sở đề cho: $(-1,1,1,0)$, không phải $(1,1,1,0)$.<br>• Đừng bỏ số $0$ ở cuối: tọa độ có <b>4</b> số.<br>• Hệ 1 là cơ sở chính tắc, tọa độ đọc thẳng.</div>`,
            say: "Các bẫy còn lại. Một: ghi tọa độ đúng thứ tự cơ sở mà đề cho. Với hệ thứ ba là trừ một, một, một, không, đừng nhầm với một, một, một, không của cơ sở tự nhiên. Hai: không bỏ số không ở cuối, vì tọa độ trong không gian bốn chiều phải có đủ bốn số. Ba: ở hệ thứ nhất là cơ sở chính tắc, đọc thẳng tọa độ từ hệ số, đừng giải hệ cho mất thời gian." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 20", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>Hệ 1: cơ sở, $p_{\mathcal B}=(1,1,1,0)$. Hệ 2: <b>không</b> là cơ sở (3 phần tử). Hệ 3: cơ sở, $p_{\mathcal B}=(-1,1,1,0)$.</div><div class="chips"><span class="chip c1">Đếm số phần tử</span><span class="chip c2">Bậc khác nhau ⇒ ĐLTT</span><span class="chip c3">Đồng nhất hệ số</span></div>`,
            say: "Tóm tắt bài hai mươi. Hệ một là cơ sở chính tắc, tọa độ một, một, một, không. Hệ hai chỉ có ba phần tử, không phải cơ sở. Hệ ba là cơ sở, tọa độ trừ một, một, một, không. Ba ý chính: đếm số phần tử trước, bậc đôi một khác nhau thì độc lập, và dùng đồng nhất hệ số để tìm tọa độ." },
          { html: R`<div class="callout">🎯 Đề thi: đếm $\to$ nhìn bậc $\to$ thử ghép $p$ bằng mắt $\to$ ghi đồng nhất hệ số · tọa độ đúng thứ tự cơ sở · thử lại bằng cách thế.</div>`,
            say: "Chiến lược thi. Gặp bài đa thức hỏi cơ sở: đếm số phần tử, nhìn bậc, thử ghép đa thức cần tìm bằng mắt, rồi ghi bước đồng nhất hệ số cho chặt chẽ. Tọa độ phải đúng thứ tự cơ sở, và thử lại bằng cách thế. Em hãy tự làm lại hệ thứ ba bằng cách hai, rồi đối chiếu với video." }
        ]}
      ]}
    ]
  };
})();
