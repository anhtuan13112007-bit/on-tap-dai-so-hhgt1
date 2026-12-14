/* Video giải bài — Chương 2, e10: Bài 10 — Giáo trình (tính A^n cho bốn ma trận cấp 2) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e10"] = {
    id: "g-e10", title: "Bài 10 — tính lũy thừa Aⁿ của bốn ma trận cấp 2: chéo, quay, Jordan, toàn số 1", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 10 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tính $A^n$ nếu $A$ bằng<br>a) $\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}$<br>b) $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$<br>c) $\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$<br>d) $\begin{pmatrix}1&1\\1&1\end{pmatrix}$</div>`,
            say: "Chào em. Đây là video giải bài mười chương hai. Đề yêu cầu tính A mũ n cho bốn ma trận cấp hai. Ý a là ma trận chéo, lambda một và lambda hai trên đường chéo. Ý b là ma trận quay, cos theta, trừ sin theta, sin theta, cos theta. Ý c có lambda trên đường chéo và số một ở góc trên bên phải. Ý d là ma trận mà cả bốn phần tử đều bằng một." },
          { html: R`<div class="chips"><span class="chip c1">a) chéo</span><span class="chip c2">b) quay góc $\theta$</span><span class="chip c3">c) $\lambda I+N$</span><span class="chip c4">d) mọi phần tử bằng 1</span></div><div class="callout">Bốn ma trận, bốn “mặt” khác nhau của cùng bài toán $A^n$. Mỗi ý có kiểu nhìn nhanh riêng.</div>`,
            say: "Thầy gạch chân: bốn ma trận, bốn kiểu khác nhau của cùng bài toán lũy thừa. Ý a thì chéo. Ý b là phép quay. Ý c là lambda I cộng một ma trận lũy linh. Ý d là ma trận có bình phương bằng hai lần chính nó. Mỗi ý có một kiểu nhìn nhanh riêng, và đó là điều thầy muốn các em mang đi thi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 và các cách cho từng ý", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 4: lũy thừa $A^n$</span><span class="chip c2">Cấp 2 ⇒ vết $t$, định thức $\delta$</span><span class="chip c3">$A^2=tA-\delta I$</span></div><div class="callout">Quy trình: ① tính $A^2,A^3$ ② đoán ③ quy nạp — hoặc nhìn <b>cấu trúc</b> để đi tắt.</div>`,
            say: "Nhận diện. Cả bài thuộc dạng bốn, tính lũy thừa A mũ n. Quy trình chuẩn: tính A bình phương, A mũ ba, đoán quy luật, rồi chứng minh bằng quy nạp. Nhưng với ma trận cấp hai, em còn có đường tắt: tính vết t và định thức delta, rồi dùng hệ thức Bài mười tám, A bình phương bằng t A trừ delta I, để nhìn cấu trúc ma trận." },
          { html: R`<div class="chips"><span class="chip c1">a) quy nạp (1 dòng)</span><span class="chip c2">b) quy nạp · Bài 11 · số phức</span><span class="chip c3">c) quy nạp · nhị thức</span><span class="chip c4">d) $E^2=2E$ · $E=u\,{}^tu$</span></div>`,
            say: "Số cách cho từng ý. Ý a chỉ một cách, quy nạp một dòng. Ý b có ba cách: quy nạp với công thức cộng, dùng Bài mười một, hoặc số phức với công thức Moivre của chương không. Ý c có hai cách: quy nạp, hoặc tách lambda I cộng N rồi dùng nhị thức Newton. Ý d có hai cách: E bình phương bằng hai E, hoặc viết E là tích cột nhân dòng. Ta giải trọn tất cả." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Quy nạp, Bài 11, Moivre, nhị thức", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.6 — Lũy thừa và quy nạp</span>$A^{k+1}=A^k\cdot A$. Quy nạp: kiểm $n=1$; giả sử đúng với $k$ ⇒ nhân thêm $A$ để được $k+1$.</div><div class="box thm"><span class="lbl">Ch. II Bài 18</span>$A^2-(\operatorname{tr}A)A+(\det A)I=O$ (cấp 2).</div>`,
            say: "Nhắc lại lý thuyết. Một, chương hai mục hai chấm sáu: A mũ k cộng một bằng A mũ k nhân A, và ta chứng minh bằng quy nạp: kiểm tra n bằng một, giả sử đúng với k rồi nhân thêm A. Hai, Bài mười tám: với ma trận cấp hai, A bình phương trừ vết nhân A cộng định thức nhân I bằng không. Chỗ này nằm ngoài giáo trình dưới tên Cayley Hamilton." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 11 — Ma trận quay</span>$A(\theta)A(\varphi)=A(\theta+\varphi)$.</div><div class="box def"><span class="lbl">Lượng giác lớp 11</span>$\cos(a+b)=\cos a\cos b-\sin a\sin b$<br>$\sin(a+b)=\sin a\cos b+\cos a\sin b$</div>`,
            say: "Ba, Bài mười một: tích hai ma trận quay là ma trận quay của tổng hai góc. Bài mười một sẽ chứng minh điều này, ở đây ta dùng như đã biết khi làm cách hai. Bốn, công thức cộng lượng giác lớp mười một: cos của a cộng b bằng cos a cos b trừ sin a sin b; sin của a cộng b bằng sin a cos b cộng cos a sin b." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.4 — Moivre</span>$(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$.</div><div class="box def"><span class="lbl">Nhị thức Newton (lớp 10)</span>$(X+Y)^n=\sum_k\binom nkX^{n-k}Y^k$ — dùng được khi $XY=YX$.</div>`,
            say: "Năm, chương không, mục hai chấm bốn, công thức Moivre: cos theta cộng i sin theta, mũ n, bằng cos n theta cộng i sin n theta. Sáu, nhị thức Newton lớp mười: X cộng Y mũ n bằng tổng các số hạng với hệ số tổ hợp. Với ma trận, công thức này chỉ dùng được khi hai ma trận X và Y giao hoán với nhau. Ta sẽ nhớ điều kiện này ở ý c." }
        ]}
      ]},

      /* ================= Ý a ================= */
      { sec: "Ý a) — Quy nạp", title: "Ma trận chéo (đi nhanh)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Tính $A^2$, $A^3$ cho $A=\operatorname{diag}(\lambda_1,\lambda_2)$, đoán và chứng minh $A^n$.</div>`,
            say: "Ý a, ma trận chéo. Em hãy dừng video và thử làm theo cách này trước. Tính A bình phương, A mũ ba, đoán công thức A mũ n rồi chứng minh bằng quy nạp. Ý này rất ngắn, em làm xong bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân hai ma trận chéo = nhân từng phần tử chéo</span></div>$$\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}=\begin{pmatrix}\lambda_1^2&0\\0&\lambda_2^2\end{pmatrix}$$`,
            say: "Tính bình phương. Phần tử một một: lambda một nhân lambda một cộng không nhân không, bằng lambda một bình phương. Phần tử một hai: lambda một nhân không cộng không nhân lambda hai, bằng không. Tương tự với dòng hai. Nhân hai ma trận chéo chính là nhân từng phần tử trên đường chéo. Vậy đoán A mũ n có lambda một mũ n và lambda hai mũ n." },
          { html: R`<div class="step"><b class="n">2</b><span>Quy nạp: $A^{k+1}=A^kA$</span></div>$$\begin{pmatrix}\lambda_1^k&0\\0&\lambda_2^k\end{pmatrix}\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}=\begin{pmatrix}\lambda_1^{k+1}&0\\0&\lambda_2^{k+1}\end{pmatrix}$$$$A^n=\begin{pmatrix}\lambda_1^n&0\\0&\lambda_2^n\end{pmatrix}$$`,
            say: "Chứng minh quy nạp. Với n bằng một thì đúng. Giả sử A mũ k có lambda một mũ k và lambda hai mũ k. Nhân với A, mỗi phần tử chéo nhân thêm một lần lambda tương ứng, ra lambda một mũ k cộng một và lambda hai mũ k cộng một. Vậy đúng với k cộng một. Kết luận: A mũ n là ma trận chéo với lambda một mũ n và lambda hai mũ n." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: quy nạp + công thức cộng", title: "Ma trận quay (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, Cách 1</span>Giả sử $A^k$ là ma trận quay góc $k\theta$. Nhân với $A$, dùng công thức cộng để ra $A^{k+1}$.</div>`,
            say: "Ý b, cách một, quy nạp với công thức cộng. Em hãy dừng video và thử làm theo cách này trước. Giả sử A mũ k có cos k theta và sin k theta. Nhân với A, từng phần tử dùng công thức cộng để ra cos và sin của k cộng một nhân theta. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả thiết quy nạp</span></div>$$A^k=\begin{pmatrix}\cos k\theta&-\sin k\theta\\\sin k\theta&\cos k\theta\end{pmatrix}$$$$A^{k+1}=A^k\cdot A$$`,
            say: "Giả thiết quy nạp: A mũ k có dòng một là cos k theta, trừ sin k theta; dòng hai là sin k theta, cos k theta. Với k bằng một thì đây chính là A, đúng. Ta cần tính A mũ k cộng một bằng A mũ k nhân A, bằng dòng nhân cột, từng phần tử một." },
          { html: R`<div class="step"><b class="n">2</b><span>Cột 1 của tích</span></div>$$(1,1):\ \cos k\theta\cos\theta-\sin k\theta\sin\theta=\cos(k+1)\theta$$$$(2,1):\ \sin k\theta\cos\theta+\cos k\theta\sin\theta=\sin(k+1)\theta$$`,
            say: "Cột một của tích. Phần tử một một: cos k theta nhân cos theta cộng trừ sin k theta nhân sin theta, bằng cos k theta cos theta trừ sin k theta sin theta, đó là cos của k cộng một nhân theta. Phần tử hai một: sin k theta nhân cos theta cộng cos k theta nhân sin theta, đó là sin của k cộng một nhân theta." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 2 của tích</span></div>$$(1,2):\ -\cos k\theta\sin\theta-\sin k\theta\cos\theta=-\sin(k+1)\theta$$$$(2,2):\ -\sin k\theta\sin\theta+\cos k\theta\cos\theta=\cos(k+1)\theta$$`,
            say: "Cột hai. Phần tử một hai: cos k theta nhân trừ sin theta cộng trừ sin k theta nhân cos theta, bằng trừ tổng sin k theta cos theta cộng cos k theta sin theta, tức là trừ sin của k cộng một nhân theta. Phần tử hai hai: sin k theta nhân trừ sin theta cộng cos k theta nhân cos theta, bằng cos của k cộng một nhân theta." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả ý b</span>$$A^n=\begin{pmatrix}\cos n\theta&-\sin n\theta\\\sin n\theta&\cos n\theta\end{pmatrix}$$ Đúng với $k+1$ ⇒ đúng với mọi $n$. Cách 1 ≈ 4 phút.</div>`,
            say: "Vậy A mũ k cộng một có dạng quay góc k cộng một nhân theta, nên công thức đúng với mọi n. A mũ n có dòng một là cos n theta, trừ sin n theta; dòng hai là sin n theta, cos n theta. Cách một mất khoảng bốn phút vì phải tính bốn phần tử, nhưng rất chắc chắn." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: dùng Bài 11", title: "A(θ)A(φ) = A(θ+φ) (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, Cách 2</span>Dùng $A(\theta)A(\varphi)=A(\theta+\varphi)$ để tính $A(\theta)^2$, $A(\theta)^3$, rồi $A(\theta)^n$.</div>`,
            say: "Ý b, cách hai, dùng Bài mười một. Em hãy dừng video và thử làm theo cách này trước. Biết rằng nhân hai ma trận quay thì cộng hai góc, hãy tính A theta bình phương, A theta mũ ba, rồi tổng quát. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$A(\theta)^2=A(\theta)A(\theta)=A(2\theta)$$$$A(\theta)^3=A(2\theta)A(\theta)=A(3\theta)$$`,
            say: "Áp dụng Bài mười một với hai góc đều bằng theta: A theta nhân A theta bằng A của theta cộng theta, tức là A của hai theta. Rồi A theta mũ ba bằng A hai theta nhân A theta, bằng A của ba theta. Mỗi lần nhân thêm một thừa số A theta thì góc tăng thêm theta." },
          { html: R`$$A(\theta)^n=A(\underbrace{\theta+\cdots+\theta}_{n})=A(n\theta)$$<div class="callout">Cách 2 ≈ 1 phút <b>nếu đã có Bài 11</b>. Khi thi: ghi “theo Bài 11, quy nạp”.</div>`,
            say: "Tổng quát, A theta mũ n là tích của n thừa số, nên góc là n lần theta, A mũ n bằng A của n theta, và ta có ngay ma trận với cos n theta và sin n theta. Cách này chỉ mất khoảng một phút, nếu em đã có Bài mười một làm chỗ dựa. Khi thi, em nên ghi rõ: theo Bài mười một, kết hợp quy nạp." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: số phức, công thức Moivre", title: "Ma trận quay = số phức có modul 1 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, Cách 3</span>Số phức $x+iy$ ứng với ma trận nào? Nhân số phức ứng với phép gì trên ma trận?</div>`,
            say: "Ý b, cách ba, dùng số phức, chương không. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: số phức x cộng i y ứng với ma trận có x trên đường chéo, trừ y và y ở hai ô còn lại. Nhân hai số phức tương ứng với phép nhân hai ma trận như thế nào? Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">Tương ứng</span>$x+iy\ \longleftrightarrow\ \begin{pmatrix}x&-y\\y&x\end{pmatrix}$<br>$(x+iy)(u+iv)=(xu-yv)+i(xv+yu)$ ứng với đúng tích hai ma trận.</div>`,
            say: "Ta ghép số phức x cộng i y với ma trận có dòng một là x, trừ y; dòng hai là y, x. Nhân hai ma trận dạng này, phần tử một một là x u trừ y v, phần tử hai một là x v cộng y u. Đúng bằng phần thực và phần ảo của tích hai số phức. Nên phép nhân số phức và phép nhân ma trận quay là một." },
          { html: R`<div class="step"><b class="n">1</b><span>$A(\theta)\leftrightarrow z=\cos\theta+i\sin\theta$</span></div>$$z^n=\cos n\theta+i\sin n\theta\ \ \text{(Moivre)}$$$$\Rightarrow\ A(\theta)^n=A(n\theta)$$`,
            say: "Ma trận A theta ứng với số phức z bằng cos theta cộng i sin theta. Lũy thừa n của ma trận ứng với lũy thừa n của z. Theo công thức Moivre, z mũ n bằng cos n theta cộng i sin n theta, ứng với ma trận A của n theta. Cách ba mất khoảng hai phút, nhưng thầy khuyên chỉ dùng để hiểu và kiểm tra lại." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1: tính A², A³, đoán, quy nạp", title: "Ma trận Jordan (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c, Cách 1</span>$A=\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$. Tính $A^2$, $A^3$, đoán $A^n$.</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này trước. A có lambda trên đường chéo, số một ở góc trên bên phải, số không ở góc dưới. Tính A bình phương, A mũ ba, đoán quy luật của số ở góc trên bên phải, rồi chứng minh bằng quy nạp. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Tính $A^2$, $A^3$</span></div>$$A^2=\begin{pmatrix}\lambda^2&2\lambda\\0&\lambda^2\end{pmatrix}$$$$A^3=\begin{pmatrix}\lambda^3&3\lambda^2\\0&\lambda^3\end{pmatrix}$$`,
            say: "A bình phương: phần tử một hai là lambda nhân một cộng một nhân lambda, bằng hai lambda. Hai phần tử chéo là lambda bình phương. A mũ ba bằng A bình phương nhân A: phần tử một hai là lambda bình phương nhân một cộng hai lambda nhân lambda, bằng ba lambda bình phương. Phần tử chéo là lambda mũ ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Đoán: góc trên phải $=n\lambda^{n-1}$</span></div>$$A^n=\begin{pmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{pmatrix}$$<div class="callout">Hệ số 1, 2, 3 và lũy thừa $\lambda^0,\lambda^1,\lambda^2$ ⇒ $n\lambda^{n-1}$.</div>`,
            say: "Quan sát số ở góc trên bên phải: một, hai lambda, ba lambda bình phương. Hệ số là một, hai, ba tức là n. Lũy thừa của lambda là không, một, hai, tức là n trừ một. Ta đoán A mũ n có phần tử chéo lambda mũ n và phần tử góc là n nhân lambda mũ n trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>Quy nạp: $A^{k+1}=A^kA$</span></div>$$\begin{pmatrix}\lambda^k&k\lambda^{k-1}\\0&\lambda^k\end{pmatrix}\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$$$$=\begin{pmatrix}\lambda^{k+1}&\lambda^k+k\lambda^k\\0&\lambda^{k+1}\end{pmatrix}=\begin{pmatrix}\lambda^{k+1}&(k+1)\lambda^k\\0&\lambda^{k+1}\end{pmatrix}$$`,
            say: "Chứng minh quy nạp. Phần tử một một: lambda mũ k nhân lambda, bằng lambda mũ k cộng một. Phần tử một hai: lambda mũ k nhân một cộng k lambda mũ k trừ một nhân lambda, bằng lambda mũ k cộng k lambda mũ k, tức là k cộng một nhân lambda mũ k. Đúng dạng cần có với k cộng một. Công thức đúng với mọi n. Cách một mất khoảng bốn phút." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 2 ================= */
      { sec: "Ý c) — Cách 2: tách λI + N, nhị thức Newton", title: "N² = O nên nhị thức chỉ còn hai số hạng (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c, Cách 2</span>Viết $A=\lambda I+N$. Tính $N^2$. Vì sao dùng được nhị thức Newton?</div>`,
            say: "Ý c, cách hai. Em hãy dừng video và thử làm theo cách này trước. Tách A thành lambda I cộng N, với N là ma trận chỉ còn số một ở góc trên bên phải. Tính N bình phương, rồi tự hỏi: vì sao được dùng nhị thức Newton cho ma trận? Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$A=\lambda I+N$$$$N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$$$$N^2=O$$<div class="callout">$\lambda I$ giao hoán với <b>mọi</b> ma trận ⇒ nhị thức Newton hợp lệ.</div>`,
            say: "Ta tách A bằng lambda I cộng N, N có dòng một là không, một; dòng hai là không, không. N bình phương: phần tử một hai là không nhân một cộng một nhân không, bằng không, mọi phần tử đều bằng không, nên N bình phương bằng ma trận không. Nhị thức Newton dùng được vì lambda I giao hoán với mọi ma trận, nên giao hoán với N." },
          { html: R`$$A^n=\sum_{k}\binom nk(\lambda I)^{n-k}N^k=\lambda^nI+n\lambda^{n-1}N$$<div class="callout">Từ $N^2$ trở đi bằng $O$ ⇒ chỉ còn $k=0$ và $k=1$.</div>`,
            say: "Khai triển: A mũ n bằng tổng của hệ số tổ hợp n chọn k, nhân lambda I mũ n trừ k, nhân N mũ k. Từ k bằng hai trở đi, N mũ k bằng ma trận không, nên chỉ còn hai số hạng. Số hạng k bằng không là lambda mũ n nhân I. Số hạng k bằng một là n nhân lambda mũ n trừ một nhân N." },
          { html: R`$$A^n=\lambda^n\begin{pmatrix}1&0\\0&1\end{pmatrix}+n\lambda^{n-1}\begin{pmatrix}0&1\\0&0\end{pmatrix}=\begin{pmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{pmatrix}$$<div class="callout">Cách 2 ≈ 2 phút, trùng Cách 1, không cần đoán hay quy nạp.</div>`,
            say: "Cộng hai ma trận lại: phần tử chéo là lambda mũ n, phần tử góc trên phải là n lambda mũ n trừ một, góc dưới trái là không. Trùng với cách một, nhưng chỉ khoảng hai phút và không cần đoán hay quy nạp. Cách hai nhanh hơn cách một ở ý này." }
        ]}
      ]},

      /* ================= Ý d — CÁCH 1 ================= */
      { sec: "Ý d) — Cách 1: E² = 2E", title: "Ma trận toàn số 1 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý d, Cách 1</span>$E=\begin{pmatrix}1&1\\1&1\end{pmatrix}$. Tính $E^2$ và so sánh với $E$.</div>`,
            say: "Ý d, cách một. Em hãy dừng video và thử làm theo cách này trước. Tính E bình phương, rồi so sánh với chính E. Em sẽ thấy một mối liên hệ rất đơn giản, từ đó đoán và chứng minh E mũ n. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$E^2=\begin{pmatrix}1+1&1+1\\1+1&1+1\end{pmatrix}=\begin{pmatrix}2&2\\2&2\end{pmatrix}=2E$$<div class="callout">Kiểm bằng Bài 18: vết $2$, định thức $0$ ⇒ $E^2-2E=O$.</div>`,
            say: "E bình phương: mỗi phần tử là một nhân một cộng một nhân một, bằng hai. Vậy E bình phương có mọi phần tử bằng hai, tức là hai E. Em kiểm bằng Bài mười tám: vết bằng hai, định thức bằng một nhân một trừ một nhân một, bằng không, nên E bình phương trừ hai E bằng không, khớp." },
          { html: R`$$E^{k+1}=E^k\cdot E=2^{k-1}E\cdot E=2^{k-1}\cdot2E=2^kE$$`,
            say: "Đoán E mũ n bằng hai mũ n trừ một nhân E. Với n bằng một: hai mũ không nhân E, bằng E, đúng. Giả sử E mũ k bằng hai mũ k trừ một nhân E. Nhân thêm E: hai mũ k trừ một nhân E bình phương, thay E bình phương bằng hai E, ra hai mũ k nhân E. Đúng với k cộng một." },
          { html: R`$$E^n=2^{n-1}\begin{pmatrix}1&1\\1&1\end{pmatrix}$$<div class="callout">Cách 1 ≈ 2 phút. Chú ý $n\ge1$ ($E^0=I$ không theo công thức này).</div>`,
            say: "Kết luận: E mũ n bằng hai mũ n trừ một nhân ma trận toàn số một, với n lớn hơn hoặc bằng một. Chú ý điều kiện n lớn hơn hoặc bằng một: E mũ không là I, không phải hai mũ trừ một nhân E, nên công thức chỉ đúng từ n bằng một. Cách một mất khoảng hai phút." }
        ]}
      ]},

      /* ================= Ý d — CÁCH 2 ================= */
      { sec: "Ý d) — Cách 2: tích cột nhân dòng", title: "Tích cột nhân dòng và tính kết hợp (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý d, Cách 2</span>Viết $E$ là tích của một cột $u$ và một dòng $\,{}^tu$. Tính $E^2=u\,{}^tu\,u\,{}^tu$.</div>`,
            say: "Ý d, cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết E bằng tích của cột u gồm hai số một, nhân với dòng chuyển vị của u. Rồi tính E bình phương bằng cách nhóm lại hai thừa số ở giữa: dòng nhân cột cho ra một số. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$E=u\,{}^tu$$$$u=\begin{pmatrix}1\\1\end{pmatrix}$$$\,{}^tu\,u=1+1=2$$<div class="callout">Ch. II §2.3: nhân ma trận có tính <b>kết hợp</b>, nhóm $\,{}^tu\,u$ lại.</div>`,
            say: "E bằng u nhân chuyển vị của u, với u là cột hai số một. Cột nhân dòng cho ma trận hai nhân hai toàn số một, đúng là E. Ngược lại, dòng chuyển vị u nhân cột u bằng một nhân một cộng một nhân một, bằng hai, đây chỉ là một số. Ta dùng tính kết hợp của phép nhân ma trận ở mục hai chấm ba." },
          { html: R`$$E^n=u\,({}^tu\,u)^{n-1}\,{}^tu=2^{n-1}\,u\,{}^tu=2^{n-1}E$$<div class="callout">Cách 2 ≈ 1 phút: số $2={}^tu\,u$ “nhô” ra mỗi lần nhân.</div>`,
            say: "E mũ n là n thừa số u chuyển vị u nối nhau. Ở giữa có n trừ một cặp chuyển vị u nhân u, mỗi cặp bằng hai. Vậy E mũ n bằng u nhân hai mũ n trừ một nhân chuyển vị u, bằng hai mũ n trừ một nhân E, trùng cách một. Cách này mất khoảng một phút, rất gọn khi em nhìn ra cấu trúc cột nhân dòng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO? ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a quy nạp</td><td>Ch. II §2.6</td><td>≈ 1 phút</td><td>Duy nhất</td></tr><tr><td>b1 quy nạp + cộng</td><td>Ch. II, lượng giác</td><td>≈ 4 phút</td><td>Chưa có Bài 11</td></tr><tr><td>b2 Bài 11</td><td>Ch. II Bài 11</td><td>≈ 1 phút</td><td>🏆 nếu đã có</td></tr><tr><td>b3 Moivre</td><td>Ch. 0 §2.4</td><td>≈ 2 phút</td><td>Hiểu, kiểm tra</td></tr></table>`,
            say: "Bảng so sánh, phần một. Ý a, quy nạp, khoảng một phút, là cách duy nhất. Ý b, cách một quy nạp với công thức cộng, khoảng bốn phút, dùng khi chưa có Bài mười một. Cách hai, dùng Bài mười một, khoảng một phút, nhanh nhất nếu đã có Bài mười một. Cách ba, số phức Moivre, khoảng hai phút, để hiểu và kiểm tra." },
          { html: R`<table class="mini"><tr><td><b>Ý / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>c1 đoán + quy nạp</td><td>Ch. II §2.6</td><td>≈ 4 phút</td><td>Chưa quen nhị thức</td></tr><tr><td>c2 $\lambda I+N$</td><td>Ch. II, lớp 10</td><td>≈ 2 phút</td><td>🏆 ý c</td></tr><tr><td>d1 $E^2=2E$</td><td>Ch. II §2.6</td><td>≈ 2 phút</td><td>🏆 ý d, an toàn</td></tr><tr><td>d2 $u\,{}^tu$</td><td>Ch. II §2.3</td><td>≈ 1 phút</td><td>Nhìn ra cấu trúc</td></tr></table>`,
            say: "Bảng so sánh, phần hai. Ý c, cách một, đoán rồi quy nạp, khoảng bốn phút; cách hai, tách lambda I cộng N, khoảng hai phút, nên chọn cách hai. Ý d, cách một, E bình phương bằng hai E, khoảng hai phút, an toàn và nên chọn; cách hai, cột nhân dòng, khoảng một phút nhưng cần nhìn ra cấu trúc. Tổng cả bài khoảng sáu đến bảy phút nếu chọn cách tối ưu." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) quy nạp · b) <b>Bài 11</b> · c) <b>$\lambda I+N$</b> · d) <b>$E^2=2E$</b>.</div><div class="box warn"><span class="lbl">Quy tắc chung cho $A^n$ cấp 2</span>Tính <b>vết $t$, định thức $\delta$</b> ⇒ $A^2=tA-\delta I$.<br>• $\delta=0$ ⇒ $A^n=t^{n-1}A$ (ý d)<br>• $t^2=4\delta$ ⇒ tách $\lambda I+N$ (ý c)<br>• ma trận quay ⇒ $A(n\theta)$ (ý b)</div>`,
            say: "Cho bài này: ý a quy nạp; ý b dùng Bài mười một; ý c tách lambda I cộng N; ý d dùng E bình phương bằng hai E. Quy tắc chung cho lũy thừa ma trận cấp hai: tính vết t và định thức delta. Nếu định thức bằng không thì A mũ n bằng t mũ n trừ một nhân A. Nếu t bình phương bằng bốn delta thì tách lambda I cộng N. Nếu là ma trận quay thì dùng A của n theta." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại trong 10–30 giây", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box q"><span class="lbl">Thử lại trong 10–30 giây</span>Thay $n=1$ và $n=2$ vào công thức vừa tìm.<br>c) $n=1$: $\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$ ✔.<br>d) $n=2$: $2E$ ✔. b) $n=2$: góc $2\theta$ ✔.</div>`,
            say: "Thử lại trong mười đến ba mươi giây: thay n bằng một và n bằng hai vào công thức vừa tìm. Ý c với n bằng một cho đúng ma trận A. Ý d với n bằng hai cho hai E, đúng với E bình phương. Ý b với n bằng hai cho góc hai theta, đúng với tích hai ma trận quay. Chỉ cần mười giây là bắt được mọi lỗi dấu và lỗi số mũ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Ý d: $E^n=2^{n-1}E$ <b>chỉ đúng với $n\ge1$</b> ($E^0=I$).<br>② Ý c: viết $(\lambda I+N)^n=\lambda^nI+N^n$ — thiếu số hạng $n\lambda^{n-1}N$.<br>③ Ý b: dấu $-\sin n\theta$ ở góc trên phải, không phải $n\sin\theta$.</div>`,
            say: "Ba bẫy hay gặp. Một, ý d: E mũ n bằng hai mũ n trừ một nhân E chỉ đúng với n lớn hơn hoặc bằng một. Hai, ý c: viết lambda I cộng N mũ n bằng lambda mũ n I cộng N mũ n là thiếu mất số hạng n lambda mũ n trừ một nhân N, vì nhị thức có số hạng giữa. Ba, ý b: ở góc trên bên phải phải là trừ sin của n theta, không phải n nhân sin theta." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều mang đi thi", scenes: [
        { title: "Tóm tắt bài 10", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Bốn đáp số</span>a) $\operatorname{diag}(\lambda_1^n,\lambda_2^n)$<br>b) $A(n\theta)$, tức<br>$\begin{pmatrix}\cos n\theta&-\sin n\theta\\\sin n\theta&\cos n\theta\end{pmatrix}$<br>c) $\begin{pmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{pmatrix}$<br>d) $2^{n-1}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ ($n\ge1$)</div>`,
            say: "Tổng kết bốn đáp số. Ý a: ma trận chéo với lambda một mũ n và lambda hai mũ n. Ý b: ma trận quay góc n theta. Ý c: lambda mũ n trên đường chéo, n lambda mũ n trừ một ở góc trên bên phải. Ý d: hai mũ n trừ một nhân ma trận toàn số một, với n lớn hơn hoặc bằng một." },
          { html: R`<div class="chips"><span class="chip c1">Cấp 2 ⇒ vết, định thức</span><span class="chip c2">Quay ⇒ $A(n\theta)$</span><span class="chip c3">$\lambda I+N$ ⇒ nhị thức</span><span class="chip c4">$E^2=cE$ ⇒ $c^{n-1}E$</span></div>`,
            say: "Những điều mang đi thi. Ma trận cấp hai thì tính vết và định thức trước. Ma trận quay thì lũy thừa n là quay n lần góc. Ma trận dạng lambda I cộng N với N bình phương bằng không thì dùng nhị thức Newton. Ma trận có E bình phương bằng c nhân E thì E mũ n bằng c mũ n trừ một nhân E. Cảm ơn em đã theo dõi, hẹn gặp lại ở bài sau." }
        ]}
      ]}
    ]
  };
})();
