/* Video giải bài — Chương 4, x4: Bài bổ sung (cơ sở đối ngẫu của (1,1),(1,2) và viết φ = 3x + 5y theo e₁*, e₂*) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/x4"] = {
    id: "g-x4", title: "Bài bổ sung x4 — Cơ sở đối ngẫu và viết phiếm hàm theo cơ sở đối ngẫu", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung x4 — Cơ sở đối ngẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $\mathbb R^2$ cho cơ sở $e_1=(1,1)$, $e_2=(1,2)$.<br>a) Tìm cơ sở đối ngẫu $e_1^*,e_2^*$.<br>b) Viết phiếm hàm $\varphi(x,y)=3x+5y$ theo $e_1^*,e_2^*$.</div>`,
            say: "Chào em. Hôm nay thầy giải thật chậm một bài về cơ sở đối ngẫu, ở chương bốn, mục ba. Đề cho trong R hai một cơ sở gồm hai vectơ: e một bằng một, một; e hai bằng một, hai. Ý a: tìm cơ sở đối ngẫu e một sao, e hai sao. Ý b: viết phiếm hàm phi của x, y bằng ba x cộng năm y theo hai phiếm hàm e một sao, e hai sao." },
          { html: R`<div class="chips"><span class="chip c1">Cơ sở $\mathcal B=(e_1,e_2)$ của $\mathbb R^2$</span><span class="chip c2">$e_i^*$ là phiếm hàm: $\mathbb R^2\to\mathbb R$</span><span class="chip c3">$\varphi=3x+5y$</span></div><div class="callout">Phiếm hàm = ánh xạ tuyến tính đi vào $\mathbb R$. Ba dữ kiện: $e_1,e_2$ và $\varphi$.</div>`,
            say: "Thầy gạch chân các dữ kiện. Một: B gồm e một và e hai là một cơ sở của R hai. Hai: e một sao và e hai sao không phải là vectơ, mà là phiếm hàm, tức là ánh xạ tuyến tính đi từ R hai vào R, cho ra một số thực. Ba: phi của x, y bằng ba x cộng năm y cũng là một phiếm hàm. Ý b chỉ là viết phi như một tổ hợp tuyến tính của e một sao và e hai sao." },
          { html: R`<div class="box ex"><span class="lbl">Mục tiêu</span>a) $e_i^*(x,y)=p_ix+q_iy$ thỏa $e_i^*(e_j)=\delta_{ij}$.<br>b) Tìm $a,b$ sao cho $\varphi=a\,e_1^*+b\,e_2^*$.</div>`,
            say: "Mục tiêu cụ thể. Ý a: tìm mỗi e i sao có dạng p i nhân x cộng q i nhân y, sao cho e i sao của e j bằng đen-ta i j, nghĩa là bằng một nếu i bằng j và bằng không nếu i khác j. Ý b: tìm hai số a và b sao cho phi bằng a nhân e một sao cộng b nhân e hai sao. Bài này có nhiều cách, thầy sẽ làm từng cách và so sánh tốc độ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra dạng 14", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — khi nào?</span>Đề nhắc đến <b>cơ sở đối ngẫu</b>, ký hiệu $e_i^*$, hoặc “viết phiếm hàm theo $\mathcal B^*$”, hoặc $\,{}^tf$.</div><div class="callout">Bài x4 gồm hai loại: tìm $e_i^*$, rồi tìm tọa độ của $\varphi$ trong $\mathcal B^*$.</div>`,
            say: "Dấu hiệu nhận ra dạng mười bốn rất rõ: đề có chữ cơ sở đối ngẫu, có ký hiệu e i sao, hoặc yêu cầu viết một phiếm hàm theo cơ sở đối ngẫu, hoặc có ánh xạ liên hợp. Bài x bốn gồm hai việc: một là tìm các e i sao, hai là tìm tọa độ của phiếm hàm phi trong cơ sở đối ngẫu." },
          { html: R`<div class="chips"><span class="chip c1">a) Cách 1: dòng của $P^{-1}$</span><span class="chip c2">a) Cách 2: đặt ẩn $\delta_{ij}$</span><span class="chip c3">a) Cách 3: Gauss–Jordan</span><span class="chip c4">b) Cách 1: $\sum\varphi(e_i)e_i^*$</span><span class="chip c5">b) Cách 2: đồng nhất hệ số</span></div>`,
            say: "Ý a có ba cách. Cách một: lấy các dòng của ma trận nghịch đảo P mũ trừ một, dùng phụ hợp ở chương năm. Cách hai: đặt ẩn rồi giải hệ phương trình từ điều kiện đen-ta i j. Cách ba: khử Gauss–Jordan ở chương hai. Ý b có hai cách. Cách một: phi bằng tổng phi của e i nhân e i sao. Cách hai: đồng nhất hệ số hai vế." },
          { html: R`<div class="callout">⏱ Ý a: Cách 1 nhanh nhất (≈ 1 phút) vì ma trận $2\times2$. Ý b: Cách 1 (≈ 30 giây). Cả bài dưới 2 phút.</div><div class="box"><span class="lbl">Bài liên quan</span>Dạng 14 · Bài x5 (ánh xạ liên hợp $\,{}^tf$) · Mục 3.1–3.4.</div>`,
            say: "Kết luận trước: cả bài này làm dưới hai phút nếu em chọn đúng cách. Ý a dùng cách một vì ma trận chỉ hai nhân hai; ý b dùng cách một, chỉ cần tính hai giá trị. Bài này thuộc dạng mười bốn, và bài x năm là bài anh em của nó, nói về ánh xạ liên hợp. Giờ thầy nhắc lại lý thuyết cần dùng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho các cách", scenes: [
        { title: "Chương IV mục 3: không gian đối ngẫu", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §3.1</span>$V^*=L_K(V,K)$: <b>không gian đối ngẫu</b>. Phần tử $\varphi\in V^*$ là <b>phiếm hàm tuyến tính</b>.<br>Ví dụ: $pr_i(x_1,\dots,x_n)=x_i$; $\ \varphi(x,y)=3x+5y$.</div>`,
            say: "Lý thuyết thứ nhất, chương bốn mục ba chấm một. Không gian đối ngẫu V sao là tập mọi ánh xạ tuyến tính từ V vào trường K. Mỗi phần tử là một phiếm hàm tuyến tính. Ví dụ phép lấy tọa độ thứ i là phiếm hàm; và phi của x, y bằng ba x cộng năm y của bài này cũng là phiếm hàm, vì nó bậc nhất thuần nhất theo x và y." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §3.2 — cơ sở đối ngẫu</span>$e_i^*\in V^*$ xác định bởi $$e_i^*(e_j)=\delta_{ij}=\begin{cases}1&i=j\\0&i\ne j\end{cases}$$ $\mathcal B^*=(e_1^*,\dots,e_n^*)$ là cơ sở của $V^*$.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm hai. Cho cơ sở e một đến e n của V. Phiếm hàm e i sao được định nghĩa bởi: e i sao của e j bằng một nếu i bằng j, bằng không nếu i khác j. Nói đơn giản, e i sao đọc ra tọa độ thứ i của một vectơ trong cơ sở B. Tập các e i sao là một cơ sở của V sao, gọi là cơ sở đối ngẫu." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §3.2 — tọa độ của $\varphi$</span>$$\varphi=\varphi(e_1)\,e_1^*+\cdots+\varphi(e_n)\,e_n^*.$$<i>Vì sao:</i> hai vế là hai phiếm hàm, cùng nhận giá trị $\varphi(e_j)$ tại mỗi $e_j$ ⇒ bằng nhau trên cơ sở ⇒ bằng nhau.</div>`,
            say: "Lý thuyết thứ ba, cũng ở mục ba chấm hai. Mọi phiếm hàm phi đều bằng tổng phi của e một nhân e một sao, cộng cho đến phi của e n nhân e n sao. Vì sao đúng? Tính cả hai vế tại e j: vế phải cho phi của e j nhân một, các số hạng khác bằng không, tức là đúng phi của e j. Hai ánh xạ tuyến tính bằng nhau trên một cơ sở thì bằng nhau." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao là DÒNG của $P^{-1}$</span>$P$ có <b>cột</b> $e_1,\dots,e_n$. $P^{-1}P=I$: dòng $i$ của $P^{-1}$ nhân cột $j$ của $P$ bằng $\delta_{ij}$. Dòng $i$ của $P^{-1}$ ↔ phiếm hàm $e_i^*$.</div>`,
            say: "Lý thuyết thứ tư, là chìa khóa của Cách một. Gọi P là ma trận có các cột là e một đến e n. Vì P nghịch đảo nhân P bằng ma trận đơn vị, nên dòng thứ i của P nghịch đảo nhân với cột thứ j của P bằng đen-ta i j. Đó chính xác là điều kiện e i sao của e j bằng đen-ta i j. Vậy e i sao ứng với dòng thứ i của P nghịch đảo. Nhớ kỹ: dòng, không phải cột." },
          { html: R`<div class="box def"><span class="lbl">Ch. V — nghịch đảo $2\times2$ (phụ hợp)</span>$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$</div><div class="callout">Đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia cho định thức.</div>`,
            say: "Lý thuyết thứ năm, từ chương năm, công thức nghịch đảo ma trận hai nhân hai bằng phụ hợp. Ma trận a, b, c, d có nghịch đảo bằng một chia cho a d trừ b c, nhân ma trận d, trừ b, trừ c, a. Mẹo nhớ: đổi chỗ hai số trên đường chéo chính, đổi dấu hai số trên đường chéo phụ, rồi chia cho định thức." },
          { html: R`<div class="box def"><span class="lbl">Ch. II (Cách 3) và Ch. 0 (Cách b2)</span>Gauss–Jordan: biến đổi sơ cấp theo dòng $(P\mid I)\to(I\mid P^{-1})$.<br>Hai phiếm hàm bậc nhất bằng nhau $\iff$ <b>hệ số của $x$ và của $y$ bằng nhau</b>.</div>`,
            say: "Hai điều cuối. Từ chương hai: khử Gauss–Jordan, biến đổi sơ cấp theo dòng ma trận P cạnh ma trận đơn vị cho tới khi vế trái thành ma trận đơn vị, thì vế phải là P nghịch đảo. Và từ kiến thức đại số đầu chương không: hai biểu thức bậc nhất theo x và y bằng nhau với mọi x, y khi và chỉ khi hệ số của x bằng nhau và hệ số của y bằng nhau. Đủ rồi, ta giải bài." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: dòng của P⁻¹", title: "Phụ hợp rồi đọc dòng (≈ 1 phút)", scenes: [
        { title: "Lập P rồi tìm P⁻¹ bằng phụ hợp", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, tự lập $P$ (cột là $e_1,e_2$) và tính $P^{-1}$ bằng công thức phụ hợp, rồi đọc hai dòng của nó.</div>`,
            say: "Ý a, Cách một. Em hãy dừng video lại và thử làm theo cách này trước: lập ma trận P có hai cột là e một và e hai, tính P nghịch đảo bằng công thức phụ hợp, rồi đọc hai dòng. Xong hoặc bí thì bấm tiếp, thầy sẽ làm từng bước cùng em.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Xếp $e_1,e_2$ thành <b>cột</b> của $P$:</span></div>$$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$$`,
            say: "Bước một: lập ma trận P. Cột thứ nhất là e một, tức là một, một. Cột thứ hai là e hai, tức là một, hai. Vậy P là ma trận một, một ở dòng trên; một, hai ở dòng dưới. Chú ý: ta xếp các vectơ thành cột, không phải thành dòng." },
          { html: R`<div class="step"><b class="n">2</b><span>Định thức của $P$:</span></div>$$\det P=1\cdot2-1\cdot1=1\neq0$$<div class="callout">$\det P\neq0$ ⇒ $P$ khả nghịch ⇒ $e_1,e_2$ là cơ sở ✔</div>`,
            say: "Bước hai: tính định thức. Định thức P bằng một nhân hai trừ một nhân một, tức là hai trừ một, bằng một. Khác không, nên P khả nghịch. Đây cũng là cách kiểm tra e một, e hai thật sự là cơ sở. Định thức bằng một còn cho ta may mắn: ma trận nghịch đảo toàn là số nguyên." },
          { html: R`<div class="step"><b class="n">3</b><span>Phụ hợp: đổi chỗ $1\leftrightarrow2$ ở đường chéo, đổi dấu hai số còn lại:</span></div>$$P^{-1}=\dfrac11\begin{pmatrix}2&-1\\-1&1\end{pmatrix}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$$`,
            say: "Bước ba: áp dụng công thức phụ hợp. Đổi chỗ hai số trên đường chéo chính: một và hai thành hai và một. Đổi dấu hai số trên đường chéo phụ: một thành trừ một, một thành trừ một. Chia cho định thức bằng một. Vậy P nghịch đảo là hai, trừ một ở dòng trên; trừ một, một ở dòng dưới." },
          { html: R`<div class="step"><b class="n">4</b><span>Đọc <b>dòng</b> của $P^{-1}$ (hệ số của $x$, $y$):</span></div><div class="two"><div class="box ex"><span class="lbl">Dòng 1</span>$(2,\,-1)$ ⇒ $e_1^*(x,y)=2x-y$</div><div class="box ex"><span class="lbl">Dòng 2</span>$(-1,\,1)$ ⇒ $e_2^*(x,y)=-x+y$</div></div>`,
            say: "Bước bốn: đọc theo dòng. Dòng một của P nghịch đảo là hai, trừ một; vậy e một sao của x, y bằng hai x trừ y. Dòng hai là trừ một, một; vậy e hai sao của x, y bằng trừ x cộng y. Đó là đáp số ý a. Mất khoảng một phút." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại 4 phép — $e_i^*(e_j)=\delta_{ij}$</span>$e_1^*(1,1)=2-1=1$ ✔ $\quad e_1^*(1,2)=2-2=0$ ✔<br>$e_2^*(1,1)=-1+1=0$ ✔ $\quad e_2^*(1,2)=-1+2=1$ ✔</div>`,
            say: "Bước năm: thử lại bốn phép tính. E một sao của một, một bằng hai trừ một, bằng một, đúng. E một sao của một, hai bằng hai trừ hai, bằng không, đúng. E hai sao của một, một bằng trừ một cộng một, bằng không, đúng. E hai sao của một, hai bằng trừ một cộng hai, bằng một, đúng. Cả bốn phép khớp với bảng đen-ta i j." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: đặt ẩn giải δ_ij", title: "Đặt $e_i^*=px+qy$ rồi giải hệ (≈ 3 phút)", scenes: [
        { title: "Đặt ẩn và giải hệ từng phiếm hàm", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, đặt $e_1^*(x,y)=px+qy$, viết hai phương trình từ $e_1^*(e_1)=1$, $e_1^*(e_2)=0$ và giải $p,q$.</div>`,
            say: "Ý a, Cách hai: đặt ẩn. Em hãy dừng video lại và thử làm theo cách này trước: đặt e một sao của x, y bằng p x cộng q y, thay e một và e hai vào để được hai phương trình, rồi giải ra p và q. Cách này không cần phụ hợp hay Gauss, chỉ cần giải hệ hai ẩn.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $e_1^*(x,y)=px+qy$. Thay $e_1=(1,1)$ và $e_2=(1,2)$:</span></div>$$e_1^*(e_1)=p+q=1$$$$e_1^*(e_2)=p+2q=0$$`,
            say: "Bước một: phiếm hàm tuyến tính trên R hai luôn có dạng p x cộng q y. Thay e một bằng một, một vào: p cộng q phải bằng một. Thay e hai bằng một, hai vào: p cộng hai q phải bằng không. Hai phương trình này đến từ đúng điều kiện e một sao của e một bằng một và e một sao của e hai bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Trừ hai phương trình:</span></div>$$(p+2q)-(p+q)=0-1\ \Rightarrow\ q=-1$$$$p=1-q=1-(-1)=2$$<div class="callout">$e_1^*(x,y)=2x-y$</div>`,
            say: "Bước hai: lấy phương trình hai trừ phương trình một. P cộng hai q trừ p cộng q bằng q, và vế phải là không trừ một, bằng trừ một. Vậy q bằng trừ một. Thay vào phương trình một: p bằng một trừ q, bằng một trừ trừ một, bằng hai. Vậy e một sao của x, y bằng hai x trừ y." },
          { html: R`<div class="step"><b class="n">3</b><span>Đặt $e_2^*(x,y)=rx+sy$ với $e_2^*(e_1)=0$, $e_2^*(e_2)=1$:</span></div>$$r+s=0$$$$r+2s=1$$`,
            say: "Bước ba: tương tự cho e hai sao. Đặt e hai sao của x, y bằng r x cộng s y. Điều kiện e hai sao của e một bằng không cho r cộng s bằng không. Điều kiện e hai sao của e hai bằng một cho r cộng hai s bằng một. Lần này vế phải đổi chỗ: không rồi mới đến một." },
          { html: R`<div class="step"><b class="n">4</b><span>Trừ hai phương trình:</span></div>$$s=1-0=1$$$$r=-s=-1$$<div class="callout">$e_2^*(x,y)=-x+y$ — trùng Cách 1 ✔</div>`,
            say: "Bước bốn: lấy phương trình hai trừ phương trình một, được s bằng một trừ không, bằng một. Từ r cộng s bằng không suy ra r bằng trừ s, bằng trừ một. Vậy e hai sao của x, y bằng trừ x cộng y. Kết quả trùng với Cách một. Cách này đúng nhưng phải giải hai hệ, nên mất khoảng ba phút, chậm hơn Cách một." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: Gauss–Jordan (P | I)", title: "Khử dòng để tìm $P^{-1}$ (≈ 3 phút)", scenes: [
        { title: "Khử (P | I) thành (I | P⁻¹)", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, viết $(P\mid I)$ rồi khử theo dòng cho đến khi vế trái thành $I$.</div>`,
            say: "Ý a, Cách ba: Gauss–Jordan. Em hãy dừng video lại và thử làm theo cách này trước: viết ma trận P cạnh ma trận đơn vị, rồi dùng các phép biến đổi sơ cấp theo dòng cho đến khi bên trái thành ma trận đơn vị. Khi đó bên phải chính là P nghịch đảo.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Viết $(P\mid I)$ — hai dòng:</span></div><div class="box"><span class="lbl">Dòng 1</span>$(1\ \ 1\ \mid\ 1\ \ 0)$</div><div class="box"><span class="lbl">Dòng 2</span>$(1\ \ 2\ \mid\ 0\ \ 1)$</div>`,
            say: "Bước một: viết ma trận mở rộng. Dòng một là một, một, vạch đứng, một, không. Dòng hai là một, hai, vạch đứng, không, một. Phần bên trái là P, phần bên phải là ma trận đơn vị. Mục tiêu: biến phần bên trái thành ma trận đơn vị bằng các phép biến đổi dòng." },
          { html: R`<div class="step"><b class="n">2</b><span>$d_2\to d_2-d_1$ (để triệt số $1$ ở cột 1 của dòng 2):</span></div><div class="box"><span class="lbl">Dòng 2 mới</span>$(0\ \ 1\ \mid\ -1\ \ 1)$</div>`,
            say: "Bước hai: lấy dòng hai trừ dòng một. Bên trái: một trừ một bằng không, hai trừ một bằng một. Bên phải: không trừ một bằng trừ một, một trừ không bằng một. Dòng hai mới là không, một, vạch đứng, trừ một, một. Đến đây phần bên trái đã là ma trận tam giác trên." },
          { html: R`<div class="step"><b class="n">3</b><span>$d_1\to d_1-d_2$ (triệt số $1$ ở cột 2 của dòng 1):</span></div><div class="box"><span class="lbl">Dòng 1 mới</span>$(1\ \ 0\ \mid\ 2\ \ -1)$</div><div class="callout">Vế phải: $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ ⇒ $e_1^*=2x-y$, $e_2^*=-x+y$ ✔</div>`,
            say: "Bước ba: lấy dòng một trừ dòng hai. Bên trái: một trừ không bằng một, một trừ một bằng không. Bên phải: một trừ trừ một bằng hai, không trừ một bằng trừ một. Vậy bên trái đã là ma trận đơn vị, và bên phải là P nghịch đảo: hai, trừ một; trừ một, một. Đọc theo dòng được cùng đáp số như Cách một. Với ma trận hai nhân hai thì Cách một nhanh hơn, còn Gauss–Jordan phát huy khi có từ ba vectơ trở lên." }
        ]}
      ]},

      /* ================= Ý b) — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: φ = Σ φ(eᵢ) eᵢ*", title: R`Chỉ cần hai giá trị $\varphi(e_1)$, $\varphi(e_2)$ (≈ 30 giây)`, scenes: [
        { title: "Tọa độ của φ là các giá trị φ(e_i)", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, tính $\varphi(e_1)$, $\varphi(e_2)$ rồi viết $\varphi=\varphi(e_1)e_1^*+\varphi(e_2)e_2^*$.</div>`,
            say: "Ý b, Cách một. Em hãy dừng video lại và thử làm theo cách này trước: dùng công thức phi bằng phi của e một nhân e một sao cộng phi của e hai nhân e hai sao. Em chỉ cần tính hai giá trị phi của e một và phi của e hai. Chú ý: đây là giá trị của phi tại hai vectơ, không phải hệ số ba và năm của phi.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Tính $\varphi$ tại $e_1=(1,1)$ và $e_2=(1,2)$:</span></div>$$\varphi(e_1)=3\cdot1+5\cdot1=8$$$$\varphi(e_2)=3\cdot1+5\cdot2=13$$`,
            say: "Bước một: tính giá trị. Phi của e một, tức là phi của một, một, bằng ba nhân một cộng năm nhân một, bằng tám. Phi của e hai, tức là phi của một, hai, bằng ba nhân một cộng năm nhân hai, bằng ba cộng mười, bằng mười ba. Chỉ hai phép tính đơn giản." },
          { html: R`<div class="step"><b class="n">2</b><span>Áp dụng Ch. IV §3.2:</span></div>$$\varphi=\varphi(e_1)e_1^*+\varphi(e_2)e_2^*=8\,e_1^*+13\,e_2^*$$<div class="callout">Tọa độ của $\varphi$ trong $\mathcal B^*$ là $(8,\,13)$.</div>`,
            say: "Bước hai: áp dụng công thức ở mục ba chấm hai. Phi bằng tám nhân e một sao cộng mười ba nhân e hai sao. Nói cách khác, tọa độ của phi trong cơ sở đối ngẫu là tám, mười ba. Cả ý b làm xong trong khoảng ba mươi giây, miễn là đã có đáp số ý a để thử lại." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại</span>$8(2x-y)+13(-x+y)=16x-8y-13x+13y=3x+5y$ ✔</div>`,
            say: "Bước ba: thử lại bằng cách thay e một sao, e hai sao vừa tìm. Tám nhân, hai x trừ y, bằng mười sáu x trừ tám y. Mười ba nhân, trừ x cộng y, bằng trừ mười ba x cộng mười ba y. Cộng lại: mười sáu trừ mười ba bằng ba x, và trừ tám cộng mười ba bằng năm y. Ra đúng ba x cộng năm y, đúng đề." }
        ]}
      ]},

      /* ================= Ý b) — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: đồng nhất hệ số", title: R`Đặt $\varphi=ae_1^*+be_2^*$ rồi so hệ số (≈ 1,5 phút)`, scenes: [
        { title: "Đồng nhất hệ số của x và y", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, viết $a(2x-y)+b(-x+y)=3x+5y$ rồi so hệ số của $x$ và $y$ để tìm $a,b$.</div>`,
            say: "Ý b, Cách hai. Em hãy dừng video lại và thử làm theo cách này trước: đặt phi bằng a nhân e một sao cộng b nhân e hai sao, thay biểu thức của e một sao, e hai sao ở ý a vào, rồi so sánh hệ số của x và hệ số của y ở hai vế để được hệ hai phương trình.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Gom hệ số của $x$ và của $y$ ở vế trái:</span></div>$$a(2x-y)+b(-x+y)=(2a-b)\,x+(-a+b)\,y$$<div class="callout">So với $3x+5y$: $\ 2a-b=3,\ \ -a+b=5$.</div>`,
            say: "Bước một: khai triển vế trái. A nhân, hai x trừ y, cộng b nhân, trừ x cộng y, bằng hai a trừ b, nhân x, cộng trừ a cộng b, nhân y. Hai vế bằng nhau với mọi x, y nên hệ số của x bằng nhau: hai a trừ b bằng ba. Hệ số của y bằng nhau: trừ a cộng b bằng năm." },
          { html: R`<div class="step"><b class="n">2</b><span>Cộng hai phương trình:</span></div>$$(2a-b)+(-a+b)=3+5\ \Rightarrow\ a=8$$$$b=5+a=13$$<div class="callout">$\varphi=8e_1^*+13e_2^*$ — trùng Cách 1 ✔</div>`,
            say: "Bước hai: cộng hai phương trình theo vế. Hai a trừ b cộng trừ a cộng b bằng a, và vế phải là ba cộng năm bằng tám. Vậy a bằng tám. Từ phương trình hai, b bằng năm cộng a, bằng mười ba. Phi bằng tám e một sao cộng mười ba e hai sao, trùng Cách một. Cách này đúng nhưng cần giải hệ, chậm hơn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1. Dòng $P^{-1}$</td><td>Ch. IV 3.2, Ch. V</td><td>≈ 1 phút</td><td>$2\times2$</td></tr><tr><td>a2. Đặt ẩn</td><td>Ch. IV 3.2</td><td>≈ 3 phút</td><td>Kiểm tra, quên công thức</td></tr><tr><td>a3. Gauss–Jordan</td><td>Ch. II</td><td>≈ 3 phút</td><td>$3\times3$ trở lên</td></tr></table>`,
            say: "Bảng so sánh cho ý a. Cách một: dòng của P nghịch đảo, dùng mục ba chấm hai và phụ hợp ở chương năm, khoảng một phút, dùng khi có hai vectơ. Cách hai: đặt ẩn, khoảng ba phút, dùng để kiểm tra hoặc khi quên công thức. Cách ba: Gauss–Jordan ở chương hai, khoảng ba phút, dùng khi có từ ba vectơ trở lên." },
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>b1. $\sum\varphi(e_i)e_i^*$</td><td>Ch. IV 3.2</td><td>≈ 30 giây</td><td>Luôn dùng được</td></tr><tr><td>b2. Đồng nhất hệ số</td><td>Ch. 0</td><td>≈ 1,5 phút</td><td>Khi đã có $e_i^*$ và muốn kiểm tra</td></tr></table>`,
            say: "Bảng cho ý b. Cách một: phi bằng tổng phi của e i nhân e i sao, mục ba chấm hai, khoảng ba mươi giây, luôn dùng được và không cần giải hệ. Cách hai: đồng nhất hệ số, khoảng một phút rưỡi, dùng khi đã có e i sao và muốn kiểm tra cách một bằng một con đường khác." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Ý a: <b>Cách 1</b> (phụ hợp, đọc dòng). Ý b: <b>Cách 1</b> (tính hai giá trị). Cả bài dưới 2 phút.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>① Cơ sở 2 vectơ ⇒ phụ hợp.<br>② Từ 3 vectơ ⇒ Gauss–Jordan.<br>③ Viết $\varphi$ theo $\mathcal B^*$ ⇒ tính $\varphi(e_i)$.</div>`,
            say: "Kết luận cho bài này: ý a dùng Cách một, phụ hợp rồi đọc dòng; ý b dùng Cách một, tính hai giá trị. Cả bài dưới hai phút. Quy tắc chung cho bài tương tự: cơ sở hai vectơ thì dùng phụ hợp; từ ba vectơ thì Gauss–Jordan; còn viết phiếm hàm theo cơ sở đối ngẫu thì luôn tính các giá trị phi của e i, không cần giải hệ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo “vuông góc” (15 giây)</span>$e_1^*$ phải triệt tiêu tại $e_2=(1,2)$: hệ số $(p,q)\perp(1,2)$ ⇒ $(p,q)\propto(2,-1)$. Chuẩn hóa $e_1^*(e_1)=2-1=1$ ✔ ⇒ $e_1^*=2x-y$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. E một sao phải bằng không tại e hai, tức là vectơ hệ số p, q vuông góc với một, hai. Vectơ vuông góc với một, hai là hai, trừ một: đổi chỗ rồi đổi dấu một số. Rồi chuẩn hóa: e một sao của e một bằng hai trừ một, bằng một, đã đúng. Vậy e một sao bằng hai x trừ y, không cần tính ma trận nghịch đảo." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại $\varphi$ bằng hai điểm</span>Thay $(x,y)=(1,0)$: $8\cdot2+13\cdot(-1)=3=\varphi(1,0)$ ✔<br>Thay $(0,1)$: $8\cdot(-1)+13\cdot1=5=\varphi(0,1)$ ✔</div>`,
            say: "Mẹo thứ hai, thử lại ý b trong mười giây. Thay x, y bằng một, không: tám nhân hai cộng mười ba nhân trừ một bằng ba, đúng bằng phi của một, không. Thay bằng không, một: tám nhân trừ một cộng mười ba nhân một bằng năm, đúng bằng phi của không, một. Hai điểm một, không và không, một đủ để xác định một phiếm hàm trên R hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — viết $\varphi=3e_1^*+5e_2^*$</span>$3,5$ là hệ số của $\varphi$ theo <b>cơ sở chính tắc</b>, không phải theo $\mathcal B^*$. Thử: $3e_1^*+5e_2^*=x+2y\neq\varphi$ ❌. Đúng là $(\varphi(e_1),\varphi(e_2))=(8,13)$.</div>`,
            say: "Bẫy thứ nhất, rất hay gặp: thấy phi bằng ba x cộng năm y rồi viết luôn phi bằng ba e một sao cộng năm e hai sao. Sai! Ba và năm là hệ số theo cơ sở chính tắc. Nếu thử, ba nhân hai x trừ y cộng năm nhân trừ x cộng y bằng x cộng hai y, khác phi. Tọa độ đúng trong cơ sở đối ngẫu là các giá trị phi của e i, tức là tám và mười ba." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — DÒNG hay CỘT của $P^{-1}$?</span>$e_i^*$ là <b>dòng</b> của $P^{-1}$. Ở bài này $P^{-1}$ đối xứng nên đọc cột cũng ra cùng kết quả — đừng tưởng đọc cột là đúng! Với đề khác sẽ sai.</div><div class="box warn"><span class="lbl">Bẫy 3 — nhầm $P$ với $P^{-1}$</span>Dùng dòng của $P$: $e_1^*=x+y$ ⇒ $e_1^*(e_1)=2\neq1$ ❌.</div>`,
            say: "Bẫy thứ hai: cơ sở đối ngẫu là dòng của P nghịch đảo, không phải cột. Ở bài này P nghịch đảo là ma trận đối xứng, nên đọc cột cũng ra cùng kết quả, đó là sự trùng hợp; với đề khác, đọc cột sẽ sai. Bẫy thứ ba: dùng luôn các dòng của P, không nghịch đảo. Khi đó e một sao bằng x cộng y, và e một sao của e một bằng hai chứ không bằng một. Phép thử đen-ta i j bắt được lỗi này ngay." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài x4", scenes: [
        { title: "Tóm tắt bài x4", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $e_1^*(x,y)=2x-y$, $\ e_2^*(x,y)=-x+y$.<br>b) $\varphi=8\,e_1^*+13\,e_2^*$.</div><div class="callout">Thử: $e_i^*(e_j)=\delta_{ij}$ (4 phép) · $\varphi$ tại $(1,0)$ và $(0,1)$.</div>`,
            say: "Tổng kết bài x bốn. Đáp số ý a: e một sao của x, y bằng hai x trừ y; e hai sao của x, y bằng trừ x cộng y. Ý b: phi bằng tám e một sao cộng mười ba e hai sao. Em nhớ thử lại bằng bốn phép đen-ta i j và bằng hai điểm một, không; không, một." },
          { html: R`<div class="box"><span class="lbl">Ba điều phải nhớ</span><div class="step"><b class="n">1</b><span>$e_i^*$ là <b>dòng</b> $i$ của $P^{-1}$ ($P$ có cột $e_j$).</span></div><div class="step"><b class="n">2</b><span>Tọa độ của $\varphi$ trong $\mathcal B^*$ là $\varphi(e_i)$.</span></div><div class="step"><b class="n">3</b><span>2 vectơ: phụ hợp; từ 3 vectơ: Gauss–Jordan.</span></div></div>`,
            say: "Ba điều cần nhớ. Một: e i sao là dòng thứ i của P nghịch đảo, trong đó P có các cột là e j. Hai: tọa độ của phiếm hàm phi trong cơ sở đối ngẫu chính là các giá trị phi của e i, không phải hệ số của phi. Ba: hai vectơ thì dùng phụ hợp, từ ba vectơ thì dùng Gauss–Jordan. Em hãy làm thêm bài x năm về ánh xạ liên hợp để củng cố nhé. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
