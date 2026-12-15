/* Video giải bài — Chương 3, x5: Bài bổ sung 5 — ma trận đối xứng S, phản xứng T trong Mat_R(2): không gian con, cơ sở, số chiều; Mat_R(2) = S ⊕ T */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/x5"] = {
    id: "g-x5", title: "Bài bổ sung 5 — ma trận đối xứng và phản xứng cấp hai, cơ sở, số chiều và tổng trực tiếp", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 5</h3><div class="box q"><span class="lbl">Đề bài</span>Gọi $S$ là tập các ma trận <b>đối xứng</b> ($\,{}^tA=A$) và $T$ là tập các ma trận <b>phản xứng</b> ($\,{}^tA=-A$) trong $Mat_{\mathbb R}(2)$.<br>a) Chứng minh $S,T$ là không gian con, tìm cơ sở và số chiều.<br>b) Chứng minh $Mat_{\mathbb R}(2)=S\oplus T$.</div>`,
            say: "Chào em. Đây là video giải trọn bài bổ sung năm của chương ba. Trong không gian các ma trận thực hai nhân hai, gọi S là tập các ma trận đối xứng, nghĩa là A chuyển vị bằng A, và T là tập các ma trận phản xứng, nghĩa là A chuyển vị bằng trừ A. Ý a: chứng minh S và T là không gian con, tìm cơ sở và số chiều của mỗi cái. Ý b: chứng minh không gian các ma trận hai nhân hai là tổng trực tiếp của S và T." },
          { html: R`<div class="chips"><span class="chip c1">a) 2 không gian con + cơ sở + $\dim$</span><span class="chip c2">b) $S+T=Mat(2)$ và $S\cap T=\{O\}$</span></div><div class="callout">Đáp số để đối chiếu: $\dim S=3$, $\dim T=1$, $3+1=4=\dim Mat_{\mathbb R}(2)$.</div>`,
            say: "Thầy gạch chân. Ý a có hai việc nhỏ cho mỗi tập: chứng minh là không gian con, rồi tìm cơ sở và số chiều. Ý b để chứng minh tổng trực tiếp thì cần hai việc: tổng của S và T là cả không gian, và giao của chúng chỉ gồm ma trận không. Đáp số để em đối chiếu: S có số chiều ba, T có số chiều một, và ba cộng một bằng bốn, đúng bằng số chiều của không gian các ma trận hai nhân hai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 13 và dạng 8 — năm cách", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 13: $\oplus$, tổng, giao</span><span class="chip c2">Dạng 8, 11: cơ sở, số chiều</span></div><div class="callout">Từ khóa: “$S\oplus T$”, “là không gian con”, “cơ sở và số chiều”. Tập xác định bởi điều kiện <b>tuyến tính</b> ($\,{}^tA=\pm A$).</div>`,
            say: "Nhận diện. Bài thuộc dạng mười ba, vì có ký hiệu tổng trực tiếp, và kết hợp dạng tám, mười một, vì hỏi cơ sở và số chiều của tập ma trận cho bởi điều kiện. Điều kiện A chuyển vị bằng A hoặc bằng trừ A là điều kiện tuyến tính theo các phần tử, đó là lý do hai tập này là không gian con." },
          { html: R`<div class="chips"><span class="chip c1">Ý a, cách 1: tiêu chuẩn + tham số hóa</span><span class="chip c2">Ý a, cách 2: viết luôn $S=L(\dots)$</span></div><div class="chips"><span class="chip c3">Ý b, cách 3: phân tích $A=\frac12(A+{}^tA)+\frac12(A-{}^tA)$</span></div><div class="chips"><span class="chip c4">Ý b, cách 4: số chiều $3+1=4$</span><span class="chip c5">Ý b, cách 5: hợp hai cơ sở, định thức</span></div>`,
            say: "Bài có năm cách, chia theo ý. Ý a có hai cách. Cách một: kiểm tiêu chuẩn không gian con, rồi tham số hóa để tìm cơ sở. Cách hai: viết ngay S là không gian sinh của vài ma trận, vì không gian sinh luôn là không gian con. Ý b có ba cách. Cách ba: phân tích mỗi ma trận thành phần đối xứng cộng phần phản xứng. Cách bốn: dùng số chiều ba cộng một bằng bốn. Cách năm: hợp hai cơ sở thành bốn ma trận rồi tính định thức." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhìn nhanh</span>$S\cap T$: $A={}^tA=-A\Rightarrow A=O$ — luôn như vậy.<br>Số chiều: $\dim S+\dim T=4$ ⇒ khả năng cao là tổng trực tiếp.</div>`,
            say: "Dấu hiệu nhìn nhanh. Một ma trận vừa đối xứng vừa phản xứng thì A chuyển vị bằng A và cũng bằng trừ A, nên A bằng trừ A, tức A bằng ma trận không. Vậy giao của S và T luôn chỉ gồm ma trận không. Nếu em tính được số chiều của S và T cộng lại bằng số chiều của cả không gian thì gần như chắc chắn tổng là trực tiếp." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Không gian con, chuyển vị, cơ sở, tổng trực tiếp, định thức", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — tiêu chuẩn · §1.3</span>$W\neq\varnothing$ là không gian con $\iff\alpha x+\beta y\in W$ với mọi $x,y\in W$, $\alpha,\beta\in K$.<br>$L(a_1,\dots,a_m)$ <b>luôn</b> là không gian con.</div>`,
            say: "Lý thuyết. Một, chương ba mục một chấm hai. Một tập khác rỗng là không gian con khi và chỉ khi với mọi x, y trong tập và mọi số anpha, bêta thì anpha x cộng bêta y vẫn thuộc tập. Và theo mục một chấm ba, không gian sinh L của một hệ vector luôn là không gian con, không cần kiểm gì thêm. Đây là chìa khóa của cách hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.5 — chuyển vị</span>$\,{}^t(A+B)={}^tA+{}^tB$, $\ {}^t(\alpha A)=\alpha\,{}^tA$, $\ {}^t({}^tA)=A$.</div>`,
            say: "Hai, chương hai mục hai chấm năm, ba tính chất của phép chuyển vị. Chuyển vị của tổng bằng tổng các chuyển vị. Chuyển vị của số nhân ma trận bằng số đó nhân chuyển vị. Và chuyển vị hai lần thì về lại ma trận ban đầu. Hai tính chất đầu nói rằng chuyển vị là phép tuyến tính, nên các điều kiện A chuyển vị bằng A, hay bằng trừ A, cho ta không gian con." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.3 (Bài 18) · §3.1</span>$Mat_{\mathbb R}(2)$ có cơ sở $E_{11},E_{12},E_{21},E_{22}$, $\dim=4$.<br>$V=S\oplus T\iff V=S+T$ và $S\cap T=\{O\}$.</div>`,
            say: "Ba. Không gian các ma trận thực hai nhân hai có cơ sở gồm bốn ma trận E một một, E một hai, E hai một, E hai hai, mỗi ma trận có đúng một phần tử bằng một, còn lại bằng không. Vậy số chiều bằng bốn, theo bài mười tám. Và theo chương ba mục ba chấm một, V bằng S tổng trực tiếp T khi và chỉ khi V bằng S cộng T và giao của S và T chỉ gồm vector không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §3.2 · Mệnh đề 2.4 (v) · Ch. V §1.5</span>$\dim(S+T)=\dim S+\dim T-\dim(S\cap T)$.<br>$V_1\subset V_2$, cùng $\dim\Rightarrow V_1=V_2$.<br>$n$ vector trong không gian $n$ chiều là cơ sở $\iff\det\neq0$.</div>`,
            say: "Bốn, ba mệnh đề cho cách bốn và cách năm. Công thức số chiều của tổng, mục ba chấm hai. Một không gian con nằm trong không gian khác mà cùng số chiều thì hai không gian bằng nhau. Và n vector trong không gian n chiều là một cơ sở khi và chỉ khi định thức ma trận tọa độ khác không, theo chương năm mục một chấm năm." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: tiêu chuẩn rồi tham số hóa", title: "Chứng minh không gian con, tìm cơ sở (≈ 6 phút)", scenes: [
        { title: "Giải thật chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, cách 1</span>1) Kiểm $\alpha A+\beta B\in S$ (và $\in T$) bằng tính chất chuyển vị. 2) Viết ma trận tổng quát của $S$, $T$ theo tham số, tách thành tổ hợp các ma trận cố định.</div>`,
            say: "Ý a, cách một: tiêu chuẩn rồi tham số hóa. Em hãy dừng video và thử làm theo cách này trước. Trước hết, với hai ma trận đối xứng bất kỳ, dùng tính chất chuyển vị để chứng minh tổ hợp tuyến tính của chúng vẫn đối xứng. Làm tương tự cho phản xứng. Sau đó viết ma trận tổng quát của S và của T theo các tham số, tách thành tổ hợp của những ma trận cố định để tìm cơ sở. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$O\in S$ và $O\in T$ (vì $\,{}^tO=O=-O$)</span></div><p>Vậy cả hai tập đều khác rỗng.</p>`,
            say: "Bước một, hai tập đều khác rỗng. Ma trận không có chuyển vị bằng chính nó, và cũng bằng trừ chính nó, vì trừ không bằng không. Vậy ma trận không thuộc cả S lẫn T, nên hai tập khác rỗng. Đây là điều kiện đầu tiên của tiêu chuẩn không gian con." },
          { html: R`<div class="step"><b class="n">2</b><span>$A,B\in S$: $\ {}^t(\alpha A+\beta B)=\alpha\,{}^tA+\beta\,{}^tB=\alpha A+\beta B$</span></div><div class="box sum"><span class="lbl">Kết luận</span>$\alpha A+\beta B\in S$ ⇒ $S$ là không gian con.</div>`,
            say: "Bước hai, tập S. Lấy A, B thuộc S và hai số anpha, bêta. Chuyển vị của anpha A cộng bêta B bằng anpha nhân A chuyển vị cộng bêta nhân B chuyển vị, theo tính chất tuyến tính. Vì A và B đối xứng nên A chuyển vị bằng A, B chuyển vị bằng B, nên kết quả bằng anpha A cộng bêta B. Vậy tổ hợp này đối xứng, thuộc S, và S là không gian con." },
          { html: R`<div class="step"><b class="n">3</b><span>$A,B\in T$: $\ {}^t(\alpha A+\beta B)=\alpha(-A)+\beta(-B)=-(\alpha A+\beta B)$</span></div><div class="box sum"><span class="lbl">Kết luận</span>$\alpha A+\beta B\in T$ ⇒ $T$ là không gian con.</div>`,
            say: "Bước ba, tập T. Lấy A, B thuộc T. Chuyển vị của anpha A cộng bêta B bằng anpha nhân A chuyển vị cộng bêta nhân B chuyển vị. Vì A chuyển vị bằng trừ A và B chuyển vị bằng trừ B, kết quả bằng anpha nhân trừ A cộng bêta nhân trừ B, tức trừ của anpha A cộng bêta B. Vậy tổ hợp thuộc T, và T cũng là không gian con." },
          { html: R`<div class="step"><b class="n">4</b><span>$S$: $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $\ {}^tA=\begin{pmatrix}a&c\\b&d\end{pmatrix}$</span></div><p>$\,{}^tA=A\iff b=c$. Gọi lại tên cho gọn: ma trận đối xứng là $\begin{pmatrix}a&b\\b&c\end{pmatrix}$, ba tham số $a,b,c$ tùy ý.</p>`,
            say: "Bước bốn, tìm cơ sở của S. Ma trận tổng quát là a, b, c, d. Chuyển vị của nó là a, c, b, d. Hai ma trận bằng nhau khi phần tử dòng một cột hai bằng nhau, tức b bằng c, còn các phần tử trên đường chéo tự bằng nhau. Vậy ma trận đối xứng có dạng a, b, b, rồi một số thứ ba ở góc dưới phải. Để gọn, thầy gọi ba tham số là a, b, c." },
          { html: R`<div class="step"><b class="n">5</b><span>Tách theo tham số:</span></div>$$\begin{pmatrix}a&b\\b&c\end{pmatrix}=a\,E_{11}+b\,(E_{12}+E_{21})+c\,E_{22}$$`,
            say: "Bước năm, tách theo từng tham số. Phần có a là a nhân ma trận có số một ở dòng một cột một, tức E một một. Phần có b là b nhân ma trận có số một ở hai vị trí dòng một cột hai và dòng hai cột một, tức E một hai cộng E hai một. Phần có c là c nhân E hai hai. Vậy S là không gian sinh bởi ba ma trận này." },
          { html: R`<div class="step"><b class="n">6</b><span>ĐLTT: tổ hợp $=O\iff\begin{pmatrix}a&b\\b&c\end{pmatrix}=O\iff a=b=c=0$</span></div><div class="box sum"><span class="lbl">$S$</span>Cơ sở $E_{11},\ E_{12}+E_{21},\ E_{22}$; $\ \dim S=3$.</div>`,
            say: "Bước sáu, độc lập tuyến tính. Nếu tổ hợp bằng ma trận không thì ma trận a, b, b, c bằng ma trận không, nên a, b, c đều bằng không. Ba ma trận độc lập tuyến tính, lại sinh ra S, nên là cơ sở. Số chiều của S bằng ba." },
          { html: R`<div class="step"><b class="n">7</b><span>$T$: $\,{}^tA=-A$ ⇒ $\begin{pmatrix}a&c\\b&d\end{pmatrix}=\begin{pmatrix}-a&-b\\-c&-d\end{pmatrix}$</span></div><p>$a=-a\Rightarrow a=0$; $d=-d\Rightarrow d=0$; $c=-b$.</p>`,
            say: "Bước bảy, tập T. Điều kiện A chuyển vị bằng trừ A cho ma trận a, c, b, d bằng ma trận trừ a, trừ b, trừ c, trừ d. Phần tử đầu: a bằng trừ a, nên hai a bằng không, a bằng không. Phần tử cuối: d bằng trừ d, nên d bằng không. Và c bằng trừ b. Vậy đường chéo toàn số không, hai phần tử còn lại đối nhau." },
          { html: R`<div class="step"><b class="n">8</b><span>$A=\begin{pmatrix}0&b\\-b&0\end{pmatrix}=b\,(E_{12}-E_{21})$</span></div><div class="box sum"><span class="lbl">$T$</span>Cơ sở $\{E_{12}-E_{21}\}$ (một ma trận $\neq O$ ⇒ ĐLTT); $\ \dim T=1$.</div>`,
            say: "Bước tám. Ma trận phản xứng có dạng không, b, trừ b, không, bằng b nhân E một hai trừ E hai một. Vậy T sinh bởi một ma trận E một hai trừ E hai một, và ma trận này khác ma trận không nên độc lập tuyến tính. Cơ sở của T gồm đúng một ma trận, số chiều của T bằng một." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: viết luôn S = L(…), T = L(…)", title: "Không gian sinh tự là không gian con (≈ 3 phút)", scenes: [
        { title: "Giải thật chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, cách 2</span>Từ điều kiện $\,{}^tA=A$, chứng tỏ $S=L(\dots)$ rồi dùng “không gian sinh luôn là không gian con” (§1.3). Chỉ cần kiểm thêm ĐLTT.</div>`,
            say: "Ý a, cách hai: viết luôn S là không gian sinh. Em hãy dừng video và thử làm theo cách này trước. Từ điều kiện chuyển vị, hãy chứng tỏ S bằng L của vài ma trận cụ thể. Khi đó S tự động là không gian con theo mục một chấm ba, không cần kiểm tiêu chuẩn. Chỉ còn kiểm độc lập tuyến tính để có cơ sở. Làm xong em bấm tiếp.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>$A\in S\iff A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$ — hai chiều $\Rightarrow$ và $\Leftarrow$</span></div><p>$\Rightarrow$ từ $\,{}^tA=A\Rightarrow b=c$. $\Leftarrow$ ma trận dạng đó có chuyển vị bằng chính nó.</p>`,
            say: "Bước một. Ma trận A thuộc S khi và chỉ khi A có dạng a, b, b, c. Chiều thuận: từ A chuyển vị bằng A suy ra phần tử dòng một cột hai bằng phần tử dòng hai cột một. Chiều ngược lại: một ma trận có dạng a, b, b, c thì chuyển vị của nó bằng chính nó, nên đối xứng. Hai chiều đều đúng, vậy S đúng bằng tập các ma trận dạng đó." },
          { html: R`<div class="step"><b class="n">2</b><span>Do đó</span></div>$$S=L\big(E_{11},\ E_{12}+E_{21},\ E_{22}\big)$$<p>⇒ $S$ là không gian con <b>ngay</b> (Ch. III §1.3), có hệ sinh sẵn.</p>`,
            say: "Bước hai. Tách ma trận a, b, b, c thành a nhân E một một cộng b nhân E một hai cộng E hai một cộng c nhân E hai hai. Vậy S bằng không gian sinh bởi ba ma trận E một một, E một hai cộng E hai một, E hai hai. Không gian sinh luôn là không gian con, nên ta không cần kiểm tiêu chuẩn nữa. Hệ sinh cũng có sẵn." },
          { html: R`<div class="step"><b class="n">3</b><span>Tương tự $T=\Big\{\begin{pmatrix}0&b\\-b&0\end{pmatrix}\Big\}=L(E_{12}-E_{21})$</span></div>`,
            say: "Bước ba, làm tương tự với T. Điều kiện A chuyển vị bằng trừ A buộc đường chéo bằng không và hai phần tử còn lại đối nhau, nên ma trận có dạng không, b, trừ b, không. Chiều ngược lại cũng đúng. Vậy T bằng L của một ma trận E một hai trừ E hai một. Không gian sinh nên T là không gian con." },
          { html: R`<div class="step"><b class="n">4</b><span>ĐLTT ⇒ cơ sở</span></div><p>Ba ma trận của $S$: tổ hợp $=\begin{pmatrix}a&b\\b&c\end{pmatrix}=O\Rightarrow a=b=c=0$ ⇒ $\dim S=3$. $E_{12}-E_{21}\neq O$ ⇒ $\dim T=1$.</p>`,
            say: "Bước bốn, độc lập tuyến tính. Tổ hợp của ba ma trận của S bằng ma trận không thì a, b, c đều bằng không, nên chúng độc lập, là cơ sở, số chiều của S bằng ba. Ma trận E một hai trừ E hai một khác ma trận không nên độc lập, số chiều của T bằng một. Kết quả giống hệt cách một, nhưng gọn hơn vì ta bỏ bước kiểm tiêu chuẩn." },
          { html: R`<div class="callout">Điểm mấu chốt của Cách 2: <b>chứng minh hai chiều</b> khi viết $S=\{\text{dạng tổng quát}\}$. Thiếu chiều ngược lại thì chỉ mới có $S\subset L(\dots)$.</div>`,
            say: "Điểm mấu chốt của cách hai. Khi viết S bằng không gian sinh, em phải chứng minh hai chiều bao hàm. Chiều đầu: mọi ma trận đối xứng đều có dạng đó. Chiều sau: mọi ma trận dạng đó đều đối xứng. Nếu chỉ chứng minh chiều đầu thì mới có S nằm trong không gian sinh, chưa kết luận được S bằng không gian sinh." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: phân tích A = ½(A + ᵗA) + ½(A − ᵗA)", title: "Cách kinh điển, đúng cho mọi cỡ ma trận (≈ 5 phút)", scenes: [
        { title: "Giải thật chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, cách 3</span>1) Với $A$ bất kỳ, viết $A$ = (ma trận đối xứng) + (ma trận phản xứng). 2) Chứng minh $S\cap T=\{O\}$.</div>`,
            say: "Ý b, cách ba, phân tích. Em hãy dừng video và thử làm theo cách này trước. Với một ma trận A bất kỳ, hãy tìm cách viết A bằng một ma trận đối xứng cộng một ma trận phản xứng. Gợi ý: dùng A và A chuyển vị. Rồi chứng minh giao của S và T chỉ có ma trận không. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Cần chứng minh hai điều (§3.1):</span></div><p>(i) $S+T=Mat_{\mathbb R}(2)$; (ii) $S\cap T=\{O\}$.</p>`,
            say: "Bước một. Theo mục ba chấm một, để chứng minh không gian ma trận bằng S tổng trực tiếp T, ta cần hai điều. Điều thứ nhất: S cộng T bằng cả không gian, tức mọi ma trận viết được là một ma trận của S cộng một ma trận của T. Điều thứ hai: giao của S và T chỉ gồm ma trận không." },
          { html: R`<div class="step"><b class="n">2</b><span>Với mọi $A$:</span></div>$$A=\tfrac12\big(A+{}^tA\big)+\tfrac12\big(A-{}^tA\big)$$<p>(cộng hai vế phải: $\tfrac12A+\tfrac12{}^tA+\tfrac12A-\tfrac12{}^tA=A$).</p>`,
            say: "Bước hai. Với mọi ma trận A, ta có A bằng một phần hai nhân A cộng A chuyển vị, cộng một phần hai nhân A trừ A chuyển vị. Kiểm lại: cộng hai vế phải, một nửa A cộng một nửa A bằng A, còn một nửa A chuyển vị trừ một nửa A chuyển vị bằng không. Vậy đẳng thức đúng." },
          { html: R`<div class="step"><b class="n">3</b><span>$P=\tfrac12(A+{}^tA)\in S$:</span></div>$$\,{}^tP=\tfrac12\big({}^tA+{}^t({}^tA)\big)=\tfrac12\big({}^tA+A\big)=P$$`,
            say: "Bước ba, phần thứ nhất thuộc S. Gọi P là một phần hai nhân A cộng A chuyển vị. Chuyển vị của P bằng một phần hai nhân A chuyển vị cộng A chuyển vị hai lần. Chuyển vị hai lần là A, nên bằng một phần hai nhân A chuyển vị cộng A, đúng bằng P. Vậy P đối xứng, thuộc S." },
          { html: R`<div class="step"><b class="n">4</b><span>$Q=\tfrac12(A-{}^tA)\in T$:</span></div>$$\,{}^tQ=\tfrac12\big({}^tA-A\big)=-\tfrac12\big(A-{}^tA\big)=-Q$$`,
            say: "Bước bốn, phần thứ hai thuộc T. Gọi Q là một phần hai nhân A trừ A chuyển vị. Chuyển vị của Q bằng một phần hai nhân A chuyển vị trừ A, và đó là trừ một phần hai nhân A trừ A chuyển vị, tức trừ Q. Vậy Q phản xứng, thuộc T." },
          { html: R`<div class="box sum"><span class="lbl">Điều (i)</span>$A=P+Q$ với $P\in S$, $Q\in T$ ⇒ $Mat_{\mathbb R}(2)\subset S+T$; ngược lại $S+T\subset Mat_{\mathbb R}(2)$ ⇒ $S+T=Mat_{\mathbb R}(2)$.</div>`,
            say: "Kết luận điều thứ nhất. Mọi ma trận A đều bằng P cộng Q với P thuộc S và Q thuộc T, nên cả không gian ma trận nằm trong S cộng T. Chiều ngược lại hiển nhiên, vì S cộng T gồm các ma trận hai nhân hai. Vậy S cộng T bằng cả không gian ma trận." },
          { html: R`<div class="step"><b class="n">5</b><span>Điều (ii): $A\in S\cap T$</span></div><p>$\,{}^tA=A$ và $\,{}^tA=-A$ ⇒ $A=-A$ ⇒ $2A=O$ ⇒ $A=O$.</p>`,
            say: "Bước năm, điều thứ hai. Giả sử A thuộc cả S lẫn T. Vì thuộc S nên A chuyển vị bằng A. Vì thuộc T nên A chuyển vị bằng trừ A. Vậy A bằng trừ A, suy ra hai A bằng ma trận không, và A bằng ma trận không, vì hai khác không. Giao chỉ gồm ma trận không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b</span>$S+T=Mat_{\mathbb R}(2)$ và $S\cap T=\{O\}$ ⇒ $Mat_{\mathbb R}(2)=S\oplus T$.</div><div class="callout">Ví dụ $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$: $P=\begin{pmatrix}1&\frac52\\\frac52&4\end{pmatrix}$, $Q=\begin{pmatrix}0&-\frac12\\\frac12&0\end{pmatrix}$; $P+Q=A$ ✔.</div>`,
            say: "Kết luận ý b. S cộng T bằng cả không gian và giao chỉ gồm ma trận không, vậy không gian các ma trận hai nhân hai là tổng trực tiếp của S và T. Thử với một ví dụ: A bằng một, hai, ba, bốn thì phần đối xứng P bằng một, hai phẩy năm, hai phẩy năm, bốn, phần phản xứng Q bằng không, trừ không phẩy năm, không phẩy năm, không. Cộng lại: hai phẩy năm trừ không phẩy năm bằng hai, hai phẩy năm cộng không phẩy năm bằng ba. Đúng là A." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 4 ================= */
      { sec: "Ý b) — Cách 4: số chiều 3 + 1 = 4", title: "Không cần công thức phân tích (≈ 3 phút)", scenes: [
        { title: "Giải thật chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, cách 4</span>Dùng $\dim S=3$, $\dim T=1$, $S\cap T=\{O\}$ và công thức §3.2 để tính $\dim(S+T)$. So với $\dim Mat_{\mathbb R}(2)$.</div>`,
            say: "Ý b, cách bốn, dùng số chiều. Em hãy dừng video và thử làm theo cách này trước. Đã biết số chiều của S bằng ba, số chiều của T bằng một, và giao chỉ gồm ma trận không. Hãy dùng công thức số chiều để tính số chiều của S cộng T, rồi so với số chiều của cả không gian ma trận. Làm xong em bấm tiếp.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>$S\cap T=\{O\}$ (một dòng):</span></div><p>$A={}^tA=-A\Rightarrow A=O$ ⇒ $\dim(S\cap T)=0$.</p>`,
            say: "Bước một. Giao của S và T chỉ gồm ma trận không, vì ma trận vừa đối xứng vừa phản xứng thì bằng trừ chính nó nên bằng không. Do đó số chiều của giao bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Công thức số chiều (§3.2):</span></div>$$\dim(S+T)=3+1-0=4$$`,
            say: "Bước hai, công thức số chiều. Số chiều của S cộng T bằng số chiều của S cộng số chiều của T trừ số chiều của giao, tức ba cộng một trừ không, bằng bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>$S+T\subset Mat_{\mathbb R}(2)$ và cùng $\dim=4$</span></div><div class="box sum"><span class="lbl">Kết luận</span>$S+T=Mat_{\mathbb R}(2)$ (Mệnh đề 2.4 (v)), mà $S\cap T=\{O\}$ ⇒ $Mat_{\mathbb R}(2)=S\oplus T$.</div>`,
            say: "Bước ba. S cộng T là một không gian con của không gian ma trận hai nhân hai, và cùng có số chiều bốn. Theo mệnh đề hai chấm bốn phần năm, hai không gian bằng nhau. Vậy S cộng T là cả không gian, và vì giao chỉ gồm ma trận không nên tổng là trực tiếp." },
          { html: R`<div class="callout">So với Cách 3: <b>không cần</b> viết công thức phân tích, nhưng <b>cần</b> $\dim S=3$, $\dim T=1$ từ ý a). Cách 3 độc lập với ý a).</div>`,
            say: "So sánh với cách ba. Cách bốn không cần viết công thức phân tích, nhưng cần số chiều từ ý a. Cách ba thì độc lập với ý a, và còn cho ta công thức tường minh để tách một ma trận bất kỳ. Em nên biết cả hai." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 5 ================= */
      { sec: "Ý b) — Cách 5: hợp hai cơ sở, định thức", title: "Bốn ma trận có là cơ sở? (≈ 4 phút)", scenes: [
        { title: "Giải thật chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, cách 5</span>Gộp cơ sở của $S$ và của $T$ thành 4 ma trận. Tọa độ theo $E_{11},E_{12},E_{21},E_{22}$ rồi tính định thức.</div>`,
            say: "Ý b, cách năm, hợp hai cơ sở. Em hãy dừng video và thử làm theo cách này trước. Gộp cơ sở của S và cơ sở của T được bốn ma trận. Hãy viết tọa độ của chúng theo cơ sở E một một, E một hai, E hai một, E hai hai, rồi tính định thức để xem bốn ma trận có là một cơ sở của cả không gian không. Làm xong em bấm tiếp.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Tọa độ theo $(E_{11},E_{12},E_{21},E_{22})$:</span></div><p>$E_{11}\to(1,0,0,0)$, $\ E_{12}+E_{21}\to(0,1,1,0)$, $\ E_{22}\to(0,0,0,1)$, $\ E_{12}-E_{21}\to(0,1,-1,0)$.</p>`,
            say: "Bước một, tọa độ. E một một có tọa độ một, không, không, không. E một hai cộng E hai một có tọa độ không, một, một, không. E hai hai có tọa độ không, không, không, một. E một hai trừ E hai một có tọa độ không, một, trừ một, không." },
          { html: R`<div class="step"><b class="n">2</b><span>Ma trận tọa độ (xếp dòng):</span></div>$$\begin{pmatrix}1&0&0&0\\0&1&1&0\\0&0&0&1\\0&1&-1&0\end{pmatrix}$$`,
            say: "Bước hai. Xếp bốn tọa độ thành bốn dòng của một ma trận bốn nhân bốn. Dòng một là một, không, không, không. Dòng hai là không, một, một, không. Dòng ba là không, không, không, một. Dòng bốn là không, một, trừ một, không." },
          { html: R`<div class="step"><b class="n">3</b><span>Khai triển theo dòng 1:</span></div>$$\det=1\cdot\begin{vmatrix}1&1&0\\0&0&1\\1&-1&0\end{vmatrix}$$`,
            say: "Bước ba, tính định thức. Khai triển theo dòng một, dòng này chỉ có một phần tử khác không là số một ở góc trên trái. Định thức bằng một nhân định thức con ba nhân ba, xóa dòng một và cột một, gồm các dòng một, một, không; không, không, một; một, trừ một, không." },
          { html: R`<div class="step"><b class="n">4</b><span>Định thức $3\times3$ (khai triển theo dòng 2):</span></div>$$\begin{vmatrix}1&1&0\\0&0&1\\1&-1&0\end{vmatrix}=-1\cdot\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-(-1-1)=2$$`,
            say: "Bước bốn. Khai triển định thức con theo dòng hai, dòng này chỉ có phần tử số một ở cột ba, với dấu của vị trí hai ba là dấu trừ. Ta được trừ một nhân định thức hai nhân hai một, một, một, trừ một. Định thức hai nhân hai đó bằng trừ một trừ một, bằng trừ hai. Nhân với trừ một được hai. Vậy định thức bằng hai." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$\det=2\neq0$ ⇒ bốn ma trận ĐLTT, đủ $\dim=4$ ⇒ cơ sở của $Mat_{\mathbb R}(2)$ ⇒ $S+T=Mat_{\mathbb R}(2)$.<br>$\dim(S+T)=4=3+1\Rightarrow\dim(S\cap T)=0$ ⇒ $Mat_{\mathbb R}(2)=S\oplus T$.</div>`,
            say: "Kết luận. Định thức bằng hai, khác không, nên bốn ma trận độc lập tuyến tính, và có đúng bốn phần tử trong không gian bốn chiều, nên là một cơ sở của cả không gian. Do đó S cộng T sinh bởi bốn ma trận này, bằng cả không gian. Số chiều của S cộng T bằng bốn, đúng bằng ba cộng một, nên giao có số chiều không, tức chỉ gồm ma trận không. Vậy tổng là trực tiếp." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh năm cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Ý</th><th>Chương</th><th>Thời gian</th></tr><tr><td>1 Tiêu chuẩn + tham số</td><td>a</td><td>III §1.2</td><td>≈ 5 phút</td></tr><tr><td>2 $S=L(\dots)$</td><td>a</td><td>III §1.3</td><td>≈ 3 phút</td></tr><tr><td>3 Phân tích</td><td>b</td><td>III §3.1</td><td>≈ 3 phút</td></tr><tr><td>4 Số chiều $3+1$</td><td>b</td><td>III §3.2</td><td>≈ 2 phút</td></tr><tr><td>5 Định thức</td><td>b</td><td>V §1.5</td><td>≈ 3 phút</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh năm cách. Cách một, tiêu chuẩn rồi tham số hóa, khoảng năm phút. Cách hai, viết S bằng không gian sinh, khoảng ba phút. Cách ba, phân tích A, khoảng ba phút. Cách bốn, dùng số chiều ba cộng một, khoảng hai phút. Cách năm, định thức bốn nhân bốn, khoảng ba phút. Năm cách đều ra cùng kết quả." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span>a) <b>Cách 2</b> (tham số hóa ngay) — gọn nhất. b) <b>Cách 4</b> khi đã có số chiều từ a); <b>Cách 3</b> là cách kinh điển, đúng cho mọi $n$ — nên biết cả hai.</div>`,
            say: "Cách tối ưu khi thi. Ý a, chọn cách hai: tham số hóa ngay rồi viết S bằng không gian sinh, nhớ chứng minh hai chiều. Ý b, nếu đã có số chiều từ ý a thì dùng cách bốn, hai phút. Nhưng cách ba là cách kinh điển, đúng cho ma trận vuông mọi cỡ, và cho công thức tách ma trận tường minh, nên em phải biết cả hai." },
          { html: R`<div class="callout">Quy tắc chung: tập xác định bởi điều kiện <b>tuyến tính</b> ⇒ không gian con, tham số hóa tìm cơ sở. Hỏi $V=V_1\oplus V_2$ ⇒ kiểm <b>giao $=\{O\}$</b> + (<b>tổng $=V$</b> bằng số chiều hoặc bằng phân tích).</div>`,
            say: "Quy tắc chung cho bài tương tự. Một tập xác định bởi điều kiện tuyến tính thuần nhất là không gian con, và em tham số hóa để tìm cơ sở. Hỏi V bằng tổng trực tiếp của hai không gian con thì kiểm giao chỉ gồm vector không, rồi kiểm tổng bằng cả V, bằng số chiều hoặc bằng cách phân tích trực tiếp." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 20 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Biết trước số chiều</span>$n\times n$: $\dim S=\dfrac{n(n+1)}2$ (đường chéo + phía trên), $\dim T=\dfrac{n(n-1)}2$ (phía trên đường chéo). Tổng $=n^2$. Với $n=2$: $3$ và $1$.</div>`,
            say: "Mẹo nhìn nhanh, biết trước đáp số số chiều. Với ma trận vuông cấp n, ma trận đối xứng được xác định bởi các phần tử trên đường chéo và phía trên đường chéo, nên số chiều là n nhân n cộng một chia hai. Ma trận phản xứng có đường chéo bằng không, được xác định bởi các phần tử phía trên đường chéo, nên số chiều là n nhân n trừ một chia hai. Tổng hai số bằng n bình. Với n bằng hai ta có ba và một." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>Cơ sở $S$: $E_{11}$, $E_{12}+E_{21}$, $E_{22}$ — mỗi ma trận bằng chuyển vị của nó ✔. Cơ sở $T$: $E_{12}-E_{21}$ có chuyển vị $E_{21}-E_{12}=-(E_{12}-E_{21})$ ✔.</div>`,
            say: "Mẹo thử lại mười lăm giây. Với mỗi ma trận cơ sở của S, em kiểm xem chuyển vị của nó có bằng chính nó không. E một một và E hai hai rõ ràng đúng. E một hai cộng E hai một chuyển vị thành E hai một cộng E một hai, bằng chính nó, đúng. Với T, chuyển vị của E một hai trừ E hai một là E hai một trừ E một hai, đúng bằng trừ ma trận ban đầu. Cả hai đều đạt." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $E_{12}$ và $E_{21}$ <b>riêng lẻ</b> không đối xứng — không thuộc $S$, chỉ có tổng $E_{12}+E_{21}$ thuộc $S$.<br>• Quên chiều ngược lại khi viết $S=L(\dots)$.<br>• Quên $\,{}^t({}^tA)=A$ khi kiểm $P\in S$.</div>`,
            say: "Các bẫy hay gặp. Một, lấy E một hai và E hai một riêng lẻ làm cơ sở của S. Sai, vì mỗi ma trận này không đối xứng, chỉ có tổng của chúng đối xứng. Hai, khi viết S bằng không gian sinh thì quên chứng minh chiều ngược lại. Ba, khi kiểm phần đối xứng P thuộc S, quên rằng chuyển vị hai lần của A là A, nên không rút gọn được." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$S=L(E_{11},E_{12}+E_{21},E_{22})$, $\dim S=3$; $T=L(E_{12}-E_{21})$, $\dim T=1$; $Mat_{\mathbb R}(2)=S\oplus T$.</div>`,
            say: "Tóm tắt bài bổ sung năm. S là không gian sinh bởi ba ma trận E một một, E một hai cộng E hai một, E hai hai, số chiều bằng ba. T là không gian sinh bởi E một hai trừ E hai một, số chiều bằng một. Và không gian các ma trận thực hai nhân hai là tổng trực tiếp của S và T. Năm cách cùng cho một kết quả." },
          { html: R`<div class="callout">🎯 Đề thi: ý a) tham số hóa ⇒ $S=L(\dots)$, kiểm ĐLTT; ý b) $S\cap T$: $A={}^tA=-A\Rightarrow A=O$, rồi $\dim=3+1=4$ hoặc $A=\tfrac12(A+{}^tA)+\tfrac12(A-{}^tA)$.</div>`,
            say: "Chiến lược thi. Ý a: tham số hóa các ma trận, viết S và T bằng không gian sinh, nhớ kiểm độc lập tuyến tính để có cơ sở. Ý b: chứng minh giao chỉ gồm ma trận không bằng một dòng, rồi hoặc đếm số chiều ba cộng một bằng bốn, hoặc dùng công thức phân tích A bằng một nửa A cộng A chuyển vị cộng một nửa A trừ A chuyển vị. Em nên làm lại cả bài mà không xem video." }
        ]}
      ]}
    ]
  };
})();
