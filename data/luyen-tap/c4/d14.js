/* Video giải bài — Chương 4, d14: Dạng 14 — ví dụ mẫu (cơ sở đối ngẫu của e₁=(1,1), e₂=(1,2); tổng quan dạng, ánh xạ liên hợp) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d14"] = {
    id: "g-d14", title: "Dạng 14 — Cơ sở đối ngẫu, ánh xạ liên hợp và ma trận chuyển vị", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 14 — Đối ngẫu</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Tìm cơ sở đối ngẫu của $e_1=(1,1)$, $e_2=(1,2)$ trong $\mathbb R^2$.</div>`,
            say: "Chào em. Hôm nay thầy giải thật chậm dạng mười bốn ở chương bốn: cơ sở đối ngẫu, ánh xạ liên hợp và ma trận chuyển vị. Ví dụ mẫu rất ngắn: tìm cơ sở đối ngẫu của hai vectơ e một bằng một, một và e hai bằng một, hai trong R hai. Đề ngắn nhưng dạng bài này có ba loại câu hỏi, và thầy sẽ nói đủ cả ba để em không bị bất ngờ khi thi." },
          { html: R`<div class="chips"><span class="chip c1">$e_1,e_2$ là cơ sở của $\mathbb R^2$</span><span class="chip c2">Cần: $e_1^*,e_2^*$ — <b>phiếm hàm</b></span><span class="chip c3">$e_i^*(e_j)=\delta_{ij}$</span></div><div class="callout">Kết quả không phải là số hay vectơ, mà là <b>công thức</b> dạng $px+qy$.</div>`,
            say: "Thầy gạch chân dữ kiện. Một: hai vectơ e một, e hai làm thành một cơ sở của R hai. Hai: cần tìm e một sao và e hai sao, mà đây là phiếm hàm, tức ánh xạ tuyến tính từ R hai vào R. Ba: định nghĩa của chúng là e i sao của e j bằng đen-ta i j. Vì vậy đáp số phải là công thức dạng p x cộng q y, không phải là một con số hay một vectơ." },
          { html: R`<div class="box ex"><span class="lbl">Mục tiêu</span>Tìm $e_1^*(x,y)=p_1x+q_1y$ và $e_2^*(x,y)=p_2x+q_2y$ thỏa $e_i^*(e_j)=\delta_{ij}$ (4 điều kiện).</div>`,
            say: "Mục tiêu cụ thể: tìm hai công thức e một sao của x, y bằng p một x cộng q một y, và e hai sao của x, y bằng p hai x cộng q hai y, thỏa bốn điều kiện e i sao của e j bằng đen-ta i j. Bài có ba cách giải. Sau đó thầy mở rộng sang ba việc còn lại của dạng: bài cơ sở ba vectơ, viết phiếm hàm theo cơ sở đối ngẫu, và ánh xạ liên hợp." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra dạng 14 và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — khi nào?</span>Cho cơ sở $\mathcal B$ của $K^n$: ① tìm $e_i^*$; ② viết một phiếm hàm $\varphi$ theo $\mathcal B^*$; ③ tính $\,{}^tf(u)$ và ma trận của $\,{}^tf$.</div><div class="callout">Dấu hiệu: chữ “đối ngẫu”, ký hiệu $e_i^*$, $\varphi$, $\,{}^tf$.</div>`,
            say: "Dạng mười bốn nhận ra rất dễ: đề có chữ đối ngẫu, có ký hiệu e i sao, phi, hoặc chuyển vị f. Ba loại câu hỏi. Loại một: cho cơ sở của K mũ n, tìm cơ sở đối ngẫu. Loại hai: viết một phiếm hàm phi cho trước theo cơ sở đối ngẫu. Loại ba: tính chuyển vị f của một phiếm hàm, hoặc tìm ma trận của chuyển vị f." },
          { html: R`<div class="box"><span class="lbl">Ba bước chung</span><div class="step"><b class="n">1</b><span>$e_i^*$ = <b>dòng</b> $i$ của $P^{-1}$ ($P$ có cột $e_j$) — mục 3.2.</span></div><div class="step"><b class="n">2</b><span>$\varphi=\sum_i\varphi(e_i)\,e_i^*$ — mục 3.2.</span></div><div class="step"><b class="n">3</b><span>$\,{}^tf(u)=u\circ f$; ma trận $\,{}^tf$ là $\,{}^tA$ — mục 3.3–3.4.</span></div></div>`,
            say: "Ba bước chung của dạng. Bước một: e i sao là dòng thứ i của ma trận P nghịch đảo, trong đó P có các cột là e j. Bước hai: phi bằng tổng phi của e i nhân e i sao. Bước ba: chuyển vị f của u bằng u hợp f, và ma trận của chuyển vị f là chuyển vị của A. Ba bước này chỉ là ba công thức, và em nên thuộc lòng cả ba." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: dòng của $P^{-1}$ (phụ hợp)</span><span class="chip c2">Cách 2: đặt ẩn $\delta_{ij}$</span><span class="chip c3">Cách 3: Gauss–Jordan $(P\mid I)$</span></div><div class="callout">⏱ $2\times2$: Cách 1 ≈ 1 phút. Từ $3\times3$: Cách 3 nhanh nhất.</div>`,
            say: "Phần tìm cơ sở đối ngẫu có ba cách. Cách một: lấy dòng của P nghịch đảo, tính P nghịch đảo bằng phụ hợp ở chương năm. Cách hai: đặt ẩn rồi giải hệ từ đen-ta i j. Cách ba: khử Gauss–Jordan ở chương hai. Với cơ sở hai vectơ, Cách một nhanh nhất; từ ba vectơ trở lên, Cách ba nhanh nhất. Thầy làm cả ba cách, rồi cho một ví dụ ba vectơ." },
          { html: R`<div class="box"><span class="lbl">Bài liên quan</span>Bài x4 (cơ sở đối ngẫu + viết $\varphi$ theo $\mathcal B^*$) · Bài x5 (ánh xạ liên hợp, ma trận $\,{}^tA$) · Dạng 2 (ma trận chuẩn $A$).</div>`,
            say: "Dạng này gắn với hai bài trong phần luyện tập. Bài x bốn: tìm cơ sở đối ngẫu rồi viết phiếm hàm phi theo cơ sở đối ngẫu, đúng với loại một và loại hai. Bài x năm: ánh xạ liên hợp và ma trận chuyển vị A, đúng với loại ba. Video này là cái nhìn tổng quan; hai video kia đi sâu từng bài." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho cả ba cách", scenes: [
        { title: "Chương IV mục 3, chương V và chương II", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §3.1 — không gian đối ngẫu</span>$V^*=L_K(V,K)$; $\varphi\in V^*$ là <b>phiếm hàm tuyến tính</b>. Ví dụ: $pr_i(x_1,\dots,x_n)=x_i$. $\dim V^*=\dim V$.</div><div class="box thm"><span class="lbl">Ch. IV §3.2 — cơ sở đối ngẫu</span>$e_i^*(e_j)=\delta_{ij}$; $\ \varphi=\sum_i\varphi(e_i)\,e_i^*$.</div>`,
            say: "Lý thuyết thứ nhất, chương bốn mục ba chấm một và ba chấm hai. Không gian đối ngẫu V sao gồm mọi phiếm hàm tuyến tính từ V vào trường K; số chiều của nó bằng số chiều của V. Cơ sở đối ngẫu e i sao được định nghĩa bởi e i sao của e j bằng đen-ta i j. Và mọi phiếm hàm phi bằng tổng phi của e i nhân e i sao, vì hai vế bằng nhau trên mỗi vectơ cơ sở e j." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao là DÒNG của $P^{-1}$</span>$P$ có cột $e_1,\dots,e_n$. $P^{-1}P=I$ ⇒ (dòng $i$ của $P^{-1}$)·(cột $j$ của $P$) $=\delta_{ij}$ ⇒ dòng $i$ của $P^{-1}$ là các hệ số của $e_i^*$.</div>`,
            say: "Lý thuyết thứ hai, và là chìa khóa của dạng này. Gọi P là ma trận có các cột là e một đến e n. Từ P nghịch đảo nhân P bằng ma trận đơn vị, ta suy ra dòng thứ i của P nghịch đảo nhân cột thứ j của P bằng đen-ta i j. Nghĩa là dòng thứ i của P nghịch đảo chính là dãy hệ số của phiếm hàm e i sao. Em ghi nhớ: dòng, không phải cột." },
          { html: R`<div class="box def"><span class="lbl">Ch. V — nghịch đảo $2\times2$</span>$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$</div><div class="callout">Đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia định thức.</div>`,
            say: "Lý thuyết thứ ba, từ chương năm: nghịch đảo của ma trận hai nhân hai. Ma trận a, b, c, d có nghịch đảo bằng một chia cho a d trừ b c, nhân với ma trận d, trừ b, trừ c, a. Mẹo nhớ: đổi chỗ hai số trên đường chéo chính, đổi dấu hai số trên đường chéo phụ, rồi chia cho định thức a d trừ b c." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — Gauss–Jordan</span>Biến đổi sơ cấp theo dòng: $(P\mid I)\longrightarrow(I\mid P^{-1})$.<br>Ba phép: đổi chỗ hai dòng; nhân một dòng với số $\ne0$; cộng vào một dòng bội của dòng khác.</div>`,
            say: "Lý thuyết thứ tư, từ chương hai: khử Gauss–Jordan. Ta viết ma trận P cạnh ma trận đơn vị, rồi dùng ba loại phép biến đổi sơ cấp theo dòng: đổi chỗ hai dòng, nhân một dòng với một số khác không, hoặc cộng vào một dòng một bội của dòng khác. Khi bên trái biến thành ma trận đơn vị thì bên phải là P nghịch đảo. Cách này không cần công thức, dùng được cho mọi cỡ." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §3.3 — ánh xạ liên hợp</span>$f\in L_K(V,V')$ ⇒ $\,{}^tf:V'^*\to V^*$, $\ \,{}^tf(u)=u\circ f$ — đi <b>ngược chiều</b>.</div><div class="box thm"><span class="lbl">Ch. IV §3.4</span>$M_{\mathcal B'^*}^{\mathcal B^*}(\,{}^tf)={}^t\big(M_{\mathcal B}^{\mathcal B'}(f)\big)$: cột $k$ của ma trận $\,{}^tf$ = <b>dòng</b> $k$ của $A$.</div>`,
            say: "Lý thuyết thứ năm, mục ba chấm ba và ba chấm bốn, cho loại ba của dạng. Ánh xạ liên hợp chuyển vị f đi từ V phẩy sao sang V sao, ngược chiều với f, và chuyển vị f của u bằng u hợp f. Ma trận của chuyển vị f trong các cơ sở đối ngẫu bằng chuyển vị của ma trận A của f. Theo quy ước giáo trình, chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích. Nói bằng lời: cột thứ k của ma trận chuyển vị f là dòng thứ k của A." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Dòng của P⁻¹ (phụ hợp)", title: "Lập $P$, tính $P^{-1}$ bằng phụ hợp, đọc dòng (≈ 1 phút)", scenes: [
        { title: "Dòng của P⁻¹ với ma trận 2×2", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, lập $P$ có cột $e_1,e_2$, tính $P^{-1}$ bằng phụ hợp rồi đọc hai dòng.</div>`,
            say: "Cách một. Em hãy dừng video lại và thử làm theo cách này trước: lập ma trận P có hai cột là e một và e hai, tính P nghịch đảo bằng công thức phụ hợp, rồi đọc hai dòng thành hai phiếm hàm. Xong hoặc bí thì bấm tiếp, thầy sẽ làm từng bước cùng em.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Xếp $e_1,e_2$ thành <b>cột</b>; tính định thức:</span></div>$$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$$$$\det P=1\cdot2-1\cdot1=1$$`,
            say: "Bước một: xếp e một và e hai thành hai cột của ma trận P: dòng trên là một, một; dòng dưới là một, hai. Định thức P bằng một nhân hai trừ một nhân một, bằng hai trừ một, bằng một, khác không. Vậy P khả nghịch, tức e một và e hai độc lập tuyến tính, đúng là cơ sở của R hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Phụ hợp: đổi chỗ $1\leftrightarrow2$ trên đường chéo, đổi dấu hai số còn lại, chia $\det P=1$:</span></div>$$P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$$`,
            say: "Bước hai: áp dụng công thức phụ hợp. Đổi chỗ hai số trên đường chéo chính: một và hai thành hai và một. Đổi dấu hai số trên đường chéo phụ: một và một thành trừ một và trừ một. Chia cho định thức bằng một, nên không đổi gì. Vậy P nghịch đảo bằng hai, trừ một ở dòng trên; trừ một, một ở dòng dưới." },
          { html: R`<div class="step"><b class="n">3</b><span>Đọc theo <b>dòng</b>:</span></div><div class="two"><div class="box ex"><span class="lbl">Dòng 1</span>$(2,-1)$ ⇒ $e_1^*(x,y)=2x-y$</div><div class="box ex"><span class="lbl">Dòng 2</span>$(-1,1)$ ⇒ $e_2^*(x,y)=-x+y$</div></div>`,
            say: "Bước ba: đọc theo dòng. Dòng một là hai, trừ một, nên e một sao của x, y bằng hai x trừ y. Dòng hai là trừ một, một, nên e hai sao của x, y bằng trừ x cộng y. Đó là đáp số của ví dụ mẫu, làm xong trong khoảng một phút." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại — 4 phép $e_i^*(e_j)=\delta_{ij}$</span>$e_1^*(1,1)=2-1=1$ ✔ $\quad e_1^*(1,2)=2-2=0$ ✔<br>$e_2^*(1,1)=-1+1=0$ ✔ $\quad e_2^*(1,2)=-1+2=1$ ✔</div>`,
            say: "Bước bốn: thử lại bốn phép tính. E một sao của một, một bằng hai trừ một, bằng một. E một sao của một, hai bằng hai trừ hai, bằng không. E hai sao của một, một bằng trừ một cộng một, bằng không. E hai sao của một, hai bằng trừ một cộng hai, bằng một. Bốn kết quả khớp bảng đen-ta i j, vậy đáp số đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đặt ẩn giải δ_ij", title: R`Đặt $e_i^*=p_ix+q_iy$, giải hai hệ $2\times2$ (≈ 3 phút)`, scenes: [
        { title: "Đặt ẩn và giải hệ", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, đặt $e_1^*=px+qy$, viết hai phương trình từ $e_1^*(e_1)=1$, $e_1^*(e_2)=0$ rồi giải. Làm tương tự cho $e_2^*$.</div>`,
            say: "Cách hai. Em hãy dừng video lại và thử làm theo cách này trước: đặt e một sao của x, y bằng p x cộng q y, thay e một và e hai vào để được hai phương trình, giải ra p và q; rồi làm tương tự cho e hai sao. Cách này không cần công thức nghịch đảo nào, nhưng phải giải hai hệ phương trình.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$e_1^*=px+qy$ với $e_1^*(e_1)=1$, $e_1^*(e_2)=0$:</span></div>$$p+q=1$$$$p+2q=0$$$$\Rightarrow\ q=-1,\ \ p=2\ \Rightarrow\ e_1^*=2x-y$$`,
            say: "Bước một: với e một sao bằng p x cộng q y, thay e một bằng một, một cho p cộng q bằng một, thay e hai bằng một, hai cho p cộng hai q bằng không. Lấy phương trình hai trừ phương trình một được q bằng trừ một. Rồi p bằng một trừ q, bằng hai. Vậy e một sao của x, y bằng hai x trừ y." },
          { html: R`<div class="step"><b class="n">2</b><span>$e_2^*=rx+sy$ với $e_2^*(e_1)=0$, $e_2^*(e_2)=1$:</span></div>$$r+s=0$$$$r+2s=1$$$$\Rightarrow\ s=1,\ \ r=-1\ \Rightarrow\ e_2^*=-x+y$$<div class="callout">Trùng Cách 1 ✔ — nhưng mất ≈ 3 phút.</div>`,
            say: "Bước hai: với e hai sao bằng r x cộng s y, điều kiện e hai sao của e một bằng không cho r cộng s bằng không, và e hai sao của e hai bằng một cho r cộng hai s bằng một. Trừ hai phương trình được s bằng một, rồi r bằng trừ s, bằng trừ một. Vậy e hai sao bằng trừ x cộng y, trùng với Cách một. Cách này chậm vì ta giải hai hệ, nhưng nó không bao giờ sai công thức và rất hợp để kiểm tra." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Gauss–Jordan (P | I)", title: R`Khử $(P\mid I)\to(I\mid P^{-1})$, đặc biệt hữu ích từ $3\times3$`, scenes: [
        { title: "Gauss–Jordan cho ví dụ 2×2", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, viết $(P\mid I)$ rồi khử theo dòng cho tới khi vế trái thành $I$.</div>`,
            say: "Cách ba. Em hãy dừng video lại và thử làm theo cách này trước: viết ma trận P cạnh ma trận đơn vị, rồi dùng các phép biến đổi sơ cấp theo dòng cho tới khi bên trái là ma trận đơn vị. Bên phải lúc đó là P nghịch đảo. Xong hoặc bí thì bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Viết $(P\mid I)$ hai dòng:</span></div><div class="box"><span class="lbl">$d_1$</span>$(1\ \ 1\ \mid\ 1\ \ 0)$</div><div class="box"><span class="lbl">$d_2$</span>$(1\ \ 2\ \mid\ 0\ \ 1)$</div>`,
            say: "Bước một: viết ma trận mở rộng. Dòng một là một, một, vạch đứng, một, không. Dòng hai là một, hai, vạch đứng, không, một. Bên trái là P, bên phải là ma trận đơn vị. Ta biến đổi dòng để bên trái thành ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">2</b><span>$d_2\to d_2-d_1$, rồi $d_1\to d_1-d_2$:</span></div><div class="box"><span class="lbl">$d_2$ mới</span>$(0\ \ 1\ \mid\ -1\ \ 1)$</div><div class="box"><span class="lbl">$d_1$ mới</span>$(1\ \ 0\ \mid\ 2\ \ -1)$</div><div class="callout">⇒ $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ ✔ — cùng kết quả.</div>`,
            say: "Bước hai: lấy dòng hai trừ dòng một, được không, một, vạch đứng, trừ một, một. Rồi lấy dòng một trừ dòng hai mới, được một, không, vạch đứng, hai, trừ một. Bên trái đã là ma trận đơn vị, bên phải là P nghịch đảo: hai, trừ một; trừ một, một. Cùng kết quả như hai cách trước. Với ma trận hai nhân hai, Cách một vẫn nhanh hơn." }
        ]},
        { title: "Ví dụ mở rộng 3×3 — nơi Gauss–Jordan tỏa sáng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ 3×3</span>Cơ sở của $\mathbb R^3$: $e_1=(1,0,0)$, $e_2=(1,1,0)$, $e_3=(1,1,1)$. Tìm $e_1^*,e_2^*,e_3^*$.</div><div class="box def"><span class="lbl">$(P\mid I)$, $P$ có cột $e_j$</span>$d_1=(1\ 1\ 1\mid1\ 0\ 0)$<br>$d_2=(0\ 1\ 1\mid0\ 1\ 0)$<br>$d_3=(0\ 0\ 1\mid0\ 0\ 1)$</div>`,
            say: "Bây giờ một ví dụ ba nhân ba để thấy sức mạnh của Gauss–Jordan. Cơ sở của R ba gồm e một bằng một, không, không; e hai bằng một, một, không; e ba bằng một, một, một. Ma trận P có các cột là ba vectơ này. Ta viết ma trận mở rộng ba dòng: dòng một là một, một, một, vạch đứng, một, không, không; dòng hai là không, một, một, vạch đứng, không, một, không; dòng ba là không, không, một, vạch đứng, không, không, một." },
          { html: R`<div class="step"><b class="n">1</b><span>Triệt các số ở trên số $1$ cuối: $d_2\to d_2-d_3$, $d_1\to d_1-d_3$:</span></div><div class="box"><span class="lbl">$d_2$ mới</span>$(0\ 1\ 0\mid0\ 1\ -1)$</div><div class="box"><span class="lbl">$d_1$ mới</span>$(1\ 1\ 0\mid1\ 0\ -1)$</div>`,
            say: "Bước một: dùng dòng ba để triệt các số ở cột ba. Lấy dòng hai trừ dòng ba: bên trái ra không, một, không; bên phải ra không, một, trừ một. Lấy dòng một trừ dòng ba: bên trái ra một, một, không; bên phải ra một, không, trừ một. Dòng ba giữ nguyên." },
          { html: R`<div class="step"><b class="n">2</b><span>$d_1\to d_1-d_2$:</span></div><div class="box"><span class="lbl">$d_1$ mới</span>$(1\ 0\ 0\mid1\ -1\ 0)$</div><div class="callout">Vế trái $=I$ ⇒ $P^{-1}$ ở vế phải.</div>`,
            say: "Bước hai: lấy dòng một trừ dòng hai. Bên trái: một, một, không trừ không, một, không bằng một, không, không. Bên phải: một, không, trừ một trừ không, một, trừ một bằng một, trừ một, không. Đến đây bên trái đã là ma trận đơn vị, và bên phải là P nghịch đảo." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả — đọc dòng</span>$P^{-1}=\begin{pmatrix}1&-1&0\\0&1&-1\\0&0&1\end{pmatrix}$<br>$e_1^*=x-y,\quad e_2^*=y-z,\quad e_3^*=z$</div><div class="callout">Thử: $e_2^*(e_1,e_2,e_3)=(0,1,0)$ ✔, $e_3^*(e_1,e_2,e_3)=(0,0,1)$ ✔.</div>`,
            say: "Kết quả: P nghịch đảo có dòng một là một, trừ một, không; dòng hai là không, một, trừ một; dòng ba là không, không, một. Vậy e một sao bằng x trừ y; e hai sao bằng y trừ z; e ba sao bằng z. Thử e hai sao tại ba vectơ: một, không, không cho không; một, một, không cho một; một, một, một cho không. Đúng dãy không, một, không. Làm ba nhân ba bằng phụ hợp phải tính chín phần bù đại số, chậm hơn nhiều." }
        ]}
      ]},

      /* ================= MỞ RỘNG — viết φ ================= */
      { sec: "Mở rộng — Viết φ theo cơ sở đối ngẫu", title: R`Loại 2 của dạng: $\varphi=\sum\varphi(e_i)e_i^*$`, scenes: [
        { title: "Tọa độ của φ là các giá trị φ(eᵢ)", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Cho $\varphi(x,y)=3x+5y$. Em hãy dừng video, tính $\varphi(e_1),\varphi(e_2)$ rồi viết $\varphi$ theo $e_1^*,e_2^*$ của ví dụ mẫu.</div>`,
            say: "Loại hai của dạng: viết một phiếm hàm phi theo cơ sở đối ngẫu. Cho phi của x, y bằng ba x cộng năm y. Em hãy dừng video lại và thử làm theo cách này trước: tính phi của e một và phi của e hai, rồi dùng công thức phi bằng tổng phi của e i nhân e i sao với cơ sở đối ngẫu của ví dụ mẫu. Bài x bốn sẽ giải kỹ hơn.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Giá trị của $\varphi$ tại hai vectơ cơ sở:</span></div>$$\varphi(e_1)=3\cdot1+5\cdot1=8$$$$\varphi(e_2)=3\cdot1+5\cdot2=13$$`,
            say: "Bước một: tính hai giá trị. Phi của e một, tức là phi của một, một, bằng ba nhân một cộng năm nhân một, bằng tám. Phi của e hai, tức là phi của một, hai, bằng ba nhân một cộng năm nhân hai, bằng mười ba. Chú ý: ta cần giá trị của phi tại các vectơ cơ sở, không phải các hệ số ba và năm." },
          { html: R`<div class="step"><b class="n">2</b><span>Ch. IV §3.2:</span></div>$$\varphi=8\,e_1^*+13\,e_2^*$$<div class="callout">Thử: $8(2x-y)+13(-x+y)=3x+5y$ ✔</div>`,
            say: "Bước hai: áp dụng công thức. Phi bằng tám nhân e một sao cộng mười ba nhân e hai sao. Thử lại: tám nhân hai x trừ y là mười sáu x trừ tám y; mười ba nhân trừ x cộng y là trừ mười ba x cộng mười ba y. Cộng lại được ba x cộng năm y, đúng bằng phi." }
        ]}
      ]},

      /* ================= MỞ RỘNG — ánh xạ liên hợp ================= */
      { sec: "Mở rộng — Ánh xạ liên hợp và ma trận ᵗA", title: R`Loại 3 của dạng: ví dụ $f(x,y)=(x+2y,\ 3x-y)$`, scenes: [
        { title: "ᵗf(u) và ma trận của ᵗf", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ loại 3</span>$f:\mathbb R^2\to\mathbb R^2$, $f(x,y)=(x+2y,\ 3x-y)$. Tìm ma trận của $\,{}^tf$ trong cơ sở đối ngẫu chính tắc và tính $\,{}^tf(2e_1^*-e_2^*)$.</div><div class="callout">⏸ Em hãy dừng video, tự làm bằng $u\circ f$ và bằng $\,{}^tA$.</div>`,
            say: "Một ví dụ cho loại ba. Cho f của x, y bằng x cộng hai y, phẩy, ba x trừ y. Tìm ma trận của chuyển vị f trong cơ sở đối ngẫu chính tắc, và tính chuyển vị f của hai e một sao trừ e hai sao. Em hãy dừng video lại và thử làm theo cách này trước, bằng hai cách: u hợp f, và dùng chuyển vị của A. Bài x năm giải một ví dụ ba nhân hai kỹ hơn.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\,{}^tf(e_1^*)=e_1^*\circ f$ và $\,{}^tf(e_2^*)=e_2^*\circ f$ (lấy tọa độ thứ nhất, thứ hai của $f(x,y)$):</span></div>$$\,{}^tf(e_1^*)=x+2y$$$$\,{}^tf(e_2^*)=3x-y$$`,
            say: "Bước một: tính trực tiếp theo định nghĩa. Chuyển vị f của e một sao bằng e một sao hợp f, tức là lấy tọa độ thứ nhất của f của x, y, ra x cộng hai y. Chuyển vị f của e hai sao là lấy tọa độ thứ hai, ra ba x trừ y. Đây là hai phiếm hàm trên R hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Xếp tọa độ thành <b>cột</b>:</span></div>$$M(\,{}^tf)=\begin{pmatrix}1&3\\2&-1\end{pmatrix}$$<div class="callout">$A=\begin{pmatrix}1&2\\3&-1\end{pmatrix}$ ⇒ $\,{}^tA=\begin{pmatrix}1&3\\2&-1\end{pmatrix}$ ✔ (cột $k$ = dòng $k$ của $A$)</div>`,
            say: "Bước hai: tọa độ của x cộng hai y là một, hai; tọa độ của ba x trừ y là ba, trừ một. Xếp thành hai cột: ma trận của chuyển vị f là một, ba; hai, trừ một. So với A: ma trận A của f có dòng một là một, hai, dòng hai là ba, trừ một. Chuyển vị A có cột một là một, hai và cột hai là ba, trừ một, đúng bằng ma trận vừa tìm. Mục ba chấm bốn được kiểm chứng." },
          { html: R`<div class="step"><b class="n">3</b><span>$u=2e_1^*-e_2^*$ có tọa độ $(2,-1)$. Nhân:</span></div>$$\,{}^tA\begin{pmatrix}2\\-1\end{pmatrix}=\begin{pmatrix}2-3\\4+1\end{pmatrix}=\begin{pmatrix}-1\\5\end{pmatrix}$$<div class="callout">$\,{}^tf(u)=-x+5y$. Kiểm tra: $2(x+2y)-(3x-y)=-x+5y$ ✔</div>`,
            say: "Bước ba: u bằng hai e một sao trừ e hai sao nên tọa độ là hai, trừ một. Nhân chuyển vị A với cột này: dòng một là hai nhân một cộng ba nhân trừ một, bằng hai trừ ba, bằng trừ một. Dòng hai là hai nhân hai cộng trừ một nhân trừ một, bằng bốn cộng một, bằng năm. Vậy chuyển vị f của u bằng trừ x cộng năm y. Kiểm tra trực tiếp bằng tuyến tính: hai nhân x cộng hai y, trừ ba x trừ y, cũng bằng trừ x cộng năm y." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Dòng $P^{-1}$ (phụ hợp)</td><td>Ch. IV 3.2, Ch. V</td><td>≈ 1 phút</td><td>2 vectơ</td></tr><tr><td>2. Đặt ẩn</td><td>Ch. IV 3.2</td><td>≈ 3 phút</td><td>Kiểm tra; quên công thức</td></tr><tr><td>3. Gauss–Jordan</td><td>Ch. II</td><td>≈ 3 phút</td><td>3 vectơ trở lên</td></tr></table>`,
            say: "Bảng so sánh. Cách một: dòng của P nghịch đảo bằng phụ hợp, dùng mục ba chấm hai và chương năm, khoảng một phút, dùng cho hai vectơ. Cách hai: đặt ẩn, khoảng ba phút, dùng để kiểm tra hoặc khi quên công thức. Cách ba: Gauss–Jordan ở chương hai, khoảng ba phút cho hai vectơ, nhưng khi có ba vectơ trở lên thì nó là cách nhanh nhất." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ mẫu</span>Cơ sở 2 vectơ ⇒ <b>Cách 1</b> với công thức $2\times2$. Cơ sở 3 vectơ ⇒ <b>Cách 3</b>.</div><div class="box warn"><span class="lbl">Quy tắc chung của dạng 14</span>① Tìm $e_i^*$: 2 vectơ phụ hợp, ≥3 vectơ Gauss–Jordan.<br>② Viết $\varphi$ theo $\mathcal B^*$: tính $\varphi(e_i)$.<br>③ $\,{}^tf(u)$: thế $f$ vào $u$; ma trận: $\,{}^tA$.</div>`,
            say: "Kết luận cho ví dụ mẫu: cơ sở hai vectơ thì dùng Cách một với công thức hai nhân hai; cơ sở ba vectơ thì dùng Cách ba. Ba quy tắc chung của dạng mười bốn. Một: tìm cơ sở đối ngẫu, hai vectơ dùng phụ hợp, từ ba vectơ dùng Gauss–Jordan. Hai: viết phiếm hàm theo cơ sở đối ngẫu thì tính các giá trị phi của e i. Ba: tính chuyển vị f của u thì thế f vào u; cần ma trận thì lấy chuyển vị của A." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại bằng $e_i^*(e_j)=\delta_{ij}$</span>$n$ vectơ ⇒ $n^2$ phép thử. Với $n=2$: 4 phép, 20 giây.</div><div class="box sum"><span class="lbl">⚡ Mẹo “vuông góc” cho $2\times2$</span>$e_1^*$ triệt tiêu tại $e_2=(1,2)$ ⇒ hệ số $\propto(2,-1)$; chuẩn hóa $e_1^*(e_1)=1$ ✔.</div>`,
            say: "Mẹo thứ nhất: thử lại bằng bảng đen-ta i j. Với n vectơ ta phải thử n bình phương phép, với hai vectơ là bốn phép, mất khoảng hai mươi giây, rất đáng làm. Mẹo thứ hai, cho trường hợp hai nhân hai: e một sao phải bằng không tại e hai bằng một, hai, nên dãy hệ số tỉ lệ với hai, trừ một. Rồi chuẩn hóa sao cho e một sao của e một bằng một: hai trừ một bằng một, đã đúng. Ta có thể nhìn ra đáp số trong mười lăm giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Cơ sở dạng “tam giác”</span>$e_1=(1,0,0)$, $e_2=(1,1,0)$, $e_3=(1,1,1)$ ⇒ $e_1^*=x-y$, $e_2^*=y-z$, $e_3^*=z$: <b>sai phân</b> các tọa độ.</div><div class="box sum"><span class="lbl">⚡ Chính tắc</span>Cơ sở chính tắc ⇒ $P=I$ ⇒ $e_i^*=pr_i$: $e_i^*(x)=x_i$.</div>`,
            say: "Mẹo thứ ba: nhận ra cơ sở đặc biệt. Nếu P là ma trận tam giác với các số một, như ví dụ ba nhân ba, thì cơ sở đối ngẫu cho bởi hiệu các tọa độ liên tiếp: x trừ y, y trừ z, z. Mẹo thứ tư: với cơ sở chính tắc, P là ma trận đơn vị, nên e i sao chính là phép lấy tọa độ thứ i, không cần tính gì cả." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — DÒNG hay CỘT của $P^{-1}$</span>$e_i^*$ là <b>dòng</b>. Ở ví dụ mẫu $P^{-1}$ đối xứng nên đọc cột cũng ra đúng — dễ lầm tưởng; với đề khác sẽ sai.</div><div class="box warn"><span class="lbl">Bẫy 2 — nhầm $P$ với $P^{-1}$</span>Dùng dòng của $P$: $e_1^*=x+y$, nhưng $e_1^*(e_1)=2\ne1$ ❌.</div>`,
            say: "Bẫy thứ nhất, và là bẫy phổ biến nhất: cơ sở đối ngẫu là dòng của P nghịch đảo, không phải cột. Ở ví dụ mẫu, P nghịch đảo là ma trận đối xứng nên đọc cột cũng ra cùng kết quả; đó là sự trùng hợp dễ gây hiểu lầm. Bẫy thứ hai: dùng nhầm các dòng của P thay vì P nghịch đảo. Khi đó e một sao bằng x cộng y, và e một sao của e một bằng hai, không bằng một. Phép thử đen-ta i j bắt lỗi này ngay." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — hệ số $\ne$ tọa độ trong $\mathcal B^*$</span>$\varphi=3x+5y\ne3e_1^*+5e_2^*$. Tọa độ đúng là $(\varphi(e_1),\varphi(e_2))=(8,13)$.</div><div class="box warn"><span class="lbl">Bẫy 4 — $\,{}^tf$ đi ngược chiều</span>$\,{}^tf$ nhận phiếm hàm của $V'$, trả phiếm hàm của $V$; ma trận $n\times m$ nếu $A$ là $m\times n$. Và $\,{}^tf(u)=u\circ f$, không phải $f\circ u$.</div>`,
            say: "Bẫy thứ ba: nhầm hệ số của phi với tọa độ của phi trong cơ sở đối ngẫu. Ba và năm là hệ số theo cơ sở chính tắc; còn tọa độ trong cơ sở đối ngẫu mới là tám và mười ba. Bẫy thứ tư: nhầm chiều của chuyển vị f. Nó nhận phiếm hàm trên V phẩy và trả về phiếm hàm trên V; nếu A cỡ m nhân n thì ma trận chuyển vị f cỡ n nhân m. Và chuyển vị f của u là u hợp f, f chạy trước, chứ không phải f hợp u." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ dạng 14", scenes: [
        { title: "Tóm tắt dạng 14", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ mẫu</span>$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ ⇒ $e_1^*=2x-y$, $e_2^*=-x+y$.</div><div class="callout">Thử: $e_1^*(e_1)=1$, $e_1^*(e_2)=0$, $e_2^*(e_1)=0$, $e_2^*(e_2)=1$ ✔</div>`,
            say: "Tổng kết dạng mười bốn. Đáp số ví dụ mẫu: P là ma trận một, một; một, hai; P nghịch đảo là hai, trừ một; trừ một, một. Vậy e một sao của x, y bằng hai x trừ y; e hai sao của x, y bằng trừ x cộng y. Em nhớ thử lại bốn phép đen-ta i j." },
          { html: R`<div class="box"><span class="lbl">Ba điều phải nhớ</span><div class="step"><b class="n">1</b><span>$e_i^*$ = <b>dòng</b> $i$ của $P^{-1}$ ($P$ có cột $e_j$); 2 vectơ phụ hợp, ≥3 vectơ Gauss–Jordan.</span></div><div class="step"><b class="n">2</b><span>Tọa độ của $\varphi$ trong $\mathcal B^*$ là $\varphi(e_i)$.</span></div><div class="step"><b class="n">3</b><span>$\,{}^tf(u)=u\circ f$ đi <b>ngược chiều</b>; ma trận là $\,{}^tA$.</span></div></div>`,
            say: "Ba điều cần nhớ. Một: e i sao là dòng thứ i của P nghịch đảo, hai vectơ thì phụ hợp, từ ba vectơ thì Gauss–Jordan. Hai: tọa độ của phiếm hàm trong cơ sở đối ngẫu là các giá trị phi của e i. Ba: chuyển vị f của u bằng u hợp f, đi ngược chiều, và ma trận của nó là chuyển vị của A. Em hãy tiếp tục với video bài x bốn và x năm để luyện từng loại. Hẹn gặp em." }
        ]}
      ]}
    ]
  };
})();
