/* Video giải bài — Chương 2, x6: Bổ sung — ma trận đối xứng và chuyển vị (Dạng 6) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/x6"] = {
    id: "g-x6", title: "Bài x6 — chứng minh ma trận đối xứng bằng chuyển vị: ba ý a, b, c", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài x6 — Bổ sung</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A\in Mat_K(n)$. Chứng minh:<br>a) $A+{}^tA$ là ma trận đối xứng ($\,{}^tM=M$).<br>b) $A\,{}^tA$ là ma trận đối xứng.<br>c) Nếu $A$ khả nghịch và đối xứng thì $A^{-1}$ đối xứng.</div>`,
            say: "Chào em. Đây là video giải bài x sáu của chương hai. Cho A là ma trận vuông cấp n. Phần a: chứng minh A cộng A chuyển vị là ma trận đối xứng, tức là chuyển vị của nó bằng chính nó. Phần b: chứng minh A nhân A chuyển vị là ma trận đối xứng. Phần c: nếu A khả nghịch và đối xứng thì A nghịch đảo cũng đối xứng. Cả ba ý đều thuộc dạng sáu, chuyển vị." },
          { html: R`<div class="chips"><span class="chip c1">a) $M=A+{}^tA$</span><span class="chip c2">b) $M=A\,{}^tA$</span><span class="chip c3">c) $M=A^{-1}$</span></div><div class="callout">Cả ba đều phải chứng minh <b>cùng một thứ</b>: $\,{}^tM=M$. Chỉ khác ở chỗ $M$ là gì.</div>`,
            say: "Thầy gạch chân một điều quan trọng. Ba phần đều chứng minh cùng một thứ: chuyển vị của M bằng M, chỉ khác nhau ở chỗ M là ma trận nào. Phần a, M là A cộng A chuyển vị. Phần b, M là A nhân A chuyển vị. Phần c, M là A nghịch đảo, và ta được thêm giả thiết A khả nghịch và đối xứng. Đây là bài chứng minh với A tổng quát, nên không thể thử bằng số." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 và hai cách trình bày", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 6: chuyển vị</span><span class="chip c2">Chứng minh đối xứng</span></div><div class="callout">Dấu hiệu: đề nói “<b>đối xứng</b>” hoặc cho biểu thức có $\,{}^tA$ ⇒ <b>chuyển vị cả biểu thức rồi rút gọn</b> về chính nó.</div>`,
            say: "Nhận diện. Bài này thuộc dạng sáu, chuyển vị. Dấu hiệu rất rõ: đề dùng chữ đối xứng, và biểu thức có A chuyển vị. Với mọi bài chứng minh đối xứng, em làm cùng một việc: chuyển vị cả biểu thức, dùng các tính chất để rút gọn, và thấy kết quả quay về đúng biểu thức ban đầu." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: dùng tính chất chuyển vị 🏆 — Ch. II §2.5</span></div><div class="chips"><span class="chip c2">Cách 2: theo phần tử $(i,j)$ — Ch. II §2.3, §2.5</span></div>`,
            say: "Bài này có hai cách trình bày cho cùng một hướng chứng minh. Cách một: dùng thẳng các tính chất chuyển vị ở mục hai chấm năm, mỗi ý chỉ một đến hai dòng. Cách hai: xét phần tử dòng i cột j, dùng định nghĩa chuyển vị và định nghĩa nhân ma trận ở mục hai chấm ba. Đây không phải hai ý tưởng khác nhau, mà là hai mức chi tiết của cùng một lập luận." },
          { html: R`<div class="box def"><span class="lbl">Ba bước của Dạng 6</span><div class="step"><b class="n">1</b><span>Dòng thành cột; cấp $m\times n\to n\times m$.</span></div><div class="step"><b class="n">2</b><span>Dùng tính chất mục 2.5, <b>đảo thứ tự</b> khi chuyển vị tích.</span></div><div class="step"><b class="n">3</b><span>Đối xứng: kiểm $\,{}^tM=M$.</span></div></div>`,
            say: "Ba bước của dạng sáu, em nhớ lại. Một: dòng thành cột, và cấp đổi từ m nhân n sang n nhân m. Hai: dùng các tính chất của mục hai chấm năm, nhớ đảo thứ tự khi chuyển vị một tích. Ba: đối xứng nghĩa là chuyển vị của M bằng M. Bài x sáu dùng đủ cả ba bước này." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho hai cách", scenes: [
        { title: "Ma trận đối xứng và chuyển vị", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Đối xứng</span>$M$ vuông là <b>đối xứng</b> nếu $\,{}^tM=M$, tức $m_{ij}=m_{ji}$ với mọi $i,j$ (đối xứng qua đường chéo chính).</div><div class="callout">$\begin{pmatrix}1&2\\2&5\end{pmatrix}$ đối xứng ($m_{12}=m_{21}=2$); $\ \begin{pmatrix}1&2\\3&5\end{pmatrix}$ không ($2\neq3$).</div>`,
            say: "Lý thuyết thứ nhất, định nghĩa ma trận đối xứng. Ma trận vuông M gọi là đối xứng nếu chuyển vị của M bằng M, tức là phần tử dòng i cột j bằng phần tử dòng j cột i, đối xứng qua đường chéo chính. Ví dụ ma trận một, hai, hai, năm đối xứng vì hai ô ngoài đường chéo cùng bằng hai. Ma trận một, hai, ba, năm không đối xứng vì hai khác ba." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.5 — định nghĩa</span>$(\,{}^tA)_{ij}=a_{ji}$: dòng $i$ của $A$ thành cột $i$ của $\,{}^tA$.</div><div class="box thm"><span class="lbl">Tính chất</span>(i) $\,{}^t({}^tA)=A$ $\ $ (ii) $\,{}^t(A+B)={}^tA+{}^tB$<br>(iii) $\,{}^t(AB)={}^tB\,{}^tA$ $\ $ (iv) $\,{}^t(A^{-1})=({}^tA)^{-1}$</div>`,
            say: "Lý thuyết thứ hai, chương hai mục hai chấm năm. Phần tử dòng i cột j của A chuyển vị là a j i. Bốn tính chất: một, chuyển vị hai lần ra lại A. Hai, chuyển vị của tổng bằng tổng các chuyển vị. Ba, chuyển vị của tích đảo thứ tự. Bốn, chuyển vị của nghịch đảo bằng nghịch đảo của chuyển vị. Cách một của bài hôm nay chỉ dùng bốn tính chất này." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3–2.4 — cho Cách 2</span>$(XY)_{ij}=\sum_k x_{ik}y_{kj}$. $\ A$ khả nghịch: $AA^{-1}=A^{-1}A=I$; $\,{}^tI=I$ (đường chéo).</div><div class="callout">$A^{-1}$ là <b>duy nhất</b>: nếu $XA=I$ ($X$ vuông) thì $X=A^{-1}$.</div>`,
            say: "Lý thuyết thứ ba, chuẩn bị cho Cách hai. Phần tử dòng i cột j của tích X Y là tổng theo k của x i k nhân y k j. Ma trận A khả nghịch khi A nhân A nghịch đảo bằng A nghịch đảo nhân A bằng ma trận đơn vị I. Ma trận đơn vị có chuyển vị bằng chính nó, vì chỉ có đường chéo khác không. Và nghịch đảo là duy nhất: nếu X vuông thỏa X nhân A bằng I thì X chính là A nghịch đảo." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ số để cảm nhận</span>$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$: $A+{}^tA=\begin{pmatrix}2&5\\5&8\end{pmatrix}$ — đối xứng ✔.$$A\,{}^tA=\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}1&3\\2&4\end{pmatrix}=\begin{pmatrix}5&11\\11&25\end{pmatrix}$$đối xứng ✔.</div>`,
            say: "Một ví dụ số để cảm nhận trước khi chứng minh. A là một, hai, ba, bốn. A chuyển vị là một, ba, hai, bốn. Tổng là hai, năm, năm, tám, hai ô ngoài đường chéo cùng bằng năm, đối xứng. Tích A nhân A chuyển vị: một nhân một cộng hai nhân hai bằng năm; một nhân ba cộng hai nhân bốn bằng mười một; ba nhân ba cộng bốn nhân bốn bằng hai mươi lăm. Ta được năm, mười một, mười một, hai mươi lăm, cũng đối xứng. Giờ ta chứng minh cho A bất kỳ." }
        ]}
      ]},

      /* ================= CÁCH 1 · Ý a ================= */
      { sec: "Ý a) — Cách 1 (tính chất)", title: "Chuyển vị tổng A + A chuyển vị rồi rút gọn", scenes: [
        { title: "Ý a) — Cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1, ý a)</span>Đặt $M=A+{}^tA$. Chuyển vị $M$ bằng tính chất (i), (ii), rồi rút gọn về $M$.</div>`,
            say: "Cách một, ý a. Em hãy dừng video và thử làm theo cách này trước. Đặt M bằng A cộng A chuyển vị. Hãy chuyển vị M bằng tính chất một và hai, rồi rút gọn để xem có ra lại M không. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Mục tiêu</span></div>Đặt $M=A+{}^tA$ (cùng cấp $n\times n$ nên cộng được). Cần chứng minh $\,{}^tM=M$.`,
            say: "Bước một, xác định mục tiêu. A và A chuyển vị đều là ma trận n nhân n, nên cộng được và M cũng là ma trận n nhân n. Muốn M đối xứng, ta phải chứng minh chuyển vị của M bằng M. Em luôn viết rõ mục tiêu này ra trước khi biến đổi." },
          { html: R`<div class="step"><b class="n">2</b><span>Chuyển vị của tổng — tính chất (ii)</span></div>$$\,{}^tM={}^t(A+{}^tA)={}^tA+{}^t({}^tA)$$`,
            say: "Bước hai, chuyển vị của tổng. Theo tính chất hai, chuyển vị của một tổng bằng tổng các chuyển vị. Vậy chuyển vị của A cộng A chuyển vị bằng A chuyển vị, cộng chuyển vị của A chuyển vị. Số hạng đầu A chuyển vị giữ nguyên, số hạng sau cần rút gọn tiếp." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính chất (i) và giao hoán phép cộng</span></div>$$\,{}^t({}^tA)=A\ \Rightarrow\ \,{}^tM={}^tA+A=A+{}^tA=M$$<div class="box sum"><span class="lbl">Kết luận a)</span>$\,{}^tM=M$ ⇒ $A+{}^tA$ đối xứng. $\square$</div>`,
            say: "Bước ba, rút gọn. Theo tính chất một, chuyển vị của A chuyển vị là A. Vậy chuyển vị của M bằng A chuyển vị cộng A. Phép cộng ma trận giao hoán, nên bằng A cộng A chuyển vị, và đó chính là M. Vậy chuyển vị của M bằng M, ma trận A cộng A chuyển vị đối xứng. Ý a mất đúng một phút." }
        ]}
      ]},

      /* ================= CÁCH 1 · Ý b ================= */
      { sec: "Ý b) — Cách 1 (tính chất)", title: "Chuyển vị của tích A nhân A chuyển vị, nhớ đảo thứ tự", scenes: [
        { title: "Ý b) — Cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1, ý b)</span>Đặt $M=A\,{}^tA$. Dùng tính chất (iii) <b>đúng thứ tự</b> với $X=A$, $Y={}^tA$.</div>`,
            say: "Cách một, ý b. Em hãy dừng video và thử làm. Đặt M bằng A nhân A chuyển vị. Chuyển vị của tích bằng tích các chuyển vị theo thứ tự ngược lại, với X là A và Y là A chuyển vị. Chú ý đảo đúng thứ tự, rồi rút gọn về M.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Áp dụng (iii): $\,{}^t(XY)={}^tY\,{}^tX$</span></div>$$\,{}^tM={}^t\big(A\,{}^tA\big)={}^t({}^tA)\ {}^tA$$<div class="callout">$X=A$, $Y={}^tA$ ⇒ $\,{}^tY={}^t({}^tA)$, $\,{}^tX={}^tA$.</div>`,
            say: "Bước một. Tính chất ba nói chuyển vị của X Y bằng Y chuyển vị nhân X chuyển vị. Ở đây X là A, Y là A chuyển vị. Vậy Y chuyển vị là chuyển vị của A chuyển vị, đứng trước, và X chuyển vị là A chuyển vị, đứng sau. Ta được chuyển vị của A chuyển vị, nhân A chuyển vị." },
          { html: R`<div class="step"><b class="n">2</b><span>Tính chất (i): $\,{}^t({}^tA)=A$</span></div>$$\,{}^tM=A\,{}^tA=M$$<div class="box sum"><span class="lbl">Kết luận b)</span>$A\,{}^tA$ đối xứng. $\square$</div>`,
            say: "Bước hai. Theo tính chất một, chuyển vị của A chuyển vị bằng A. Vậy chuyển vị của M bằng A nhân A chuyển vị, chính là M. Ma trận A nhân A chuyển vị đối xứng. Ý b cũng chỉ hai dòng." },
          { html: R`<div class="callout">Nhận xét: không dùng đến việc $A$ vuông. Với $A$ cấp $m\times n$ thì $A\,{}^tA$ cấp $m\times m$ và <b>vẫn đối xứng</b>.</div><div class="callout">Thử với $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$: $A\,{}^tA=\begin{pmatrix}5&11\\11&25\end{pmatrix}$, còn $\,{}^tA\,A=\begin{pmatrix}10&14\\14&20\end{pmatrix}$ — <b>khác nhau</b>.</div>`,
            say: "Hai nhận xét. Một: chứng minh trên không dùng việc A vuông, nên với A cấp m nhân n, A nhân A chuyển vị cấp m nhân m vẫn đối xứng. Hai: A nhân A chuyển vị và A chuyển vị nhân A là hai ma trận khác nhau. Với A là một, hai, ba, bốn, cái đầu là năm, mười một, mười một, hai mươi lăm, cái sau là mười, mười bốn, mười bốn, hai mươi. Cả hai đều đối xứng nhưng không bằng nhau." }
        ]}
      ]},

      /* ================= CÁCH 1 · Ý c ================= */
      { sec: "Ý c) — Cách 1 (tính chất)", title: "Dùng chuyển vị của nghịch đảo bằng nghịch đảo của chuyển vị", scenes: [
        { title: "Ý c) — Cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1, ý c)</span>Giả thiết: $A$ khả nghịch, $\,{}^tA=A$. Dùng tính chất (iv) để chứng minh $\,{}^t(A^{-1})=A^{-1}$.</div>`,
            say: "Cách một, ý c. Em hãy dừng video và thử làm. Giả thiết là A khả nghịch và A chuyển vị bằng A. Hãy dùng tính chất bốn, chuyển vị của nghịch đảo bằng nghịch đảo của chuyển vị, để chứng minh chuyển vị của A nghịch đảo bằng A nghịch đảo.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Nêu giả thiết, cần chứng minh</span></div>Giả thiết: $\exists A^{-1}$ và $\,{}^tA=A$.<br>Cần chứng minh: $\,{}^t(A^{-1})=A^{-1}$ (khi đó $M=A^{-1}$ đối xứng).`,
            say: "Bước một, nêu giả thiết và mục tiêu cho rõ. Giả thiết thứ nhất: A có nghịch đảo. Giả thiết thứ hai: A chuyển vị bằng A. Mục tiêu: chuyển vị của A nghịch đảo bằng A nghịch đảo, khi đó A nghịch đảo là ma trận đối xứng. Ý c khác hai ý trước ở chỗ có giả thiết, nên em phải dùng giả thiết." },
          { html: R`<div class="step"><b class="n">2</b><span>Tính chất (iv)</span></div>$$\,{}^t(A^{-1})=({}^tA)^{-1}$$<div class="callout">Chuyển vị của nghịch đảo = nghịch đảo của chuyển vị.</div>`,
            say: "Bước hai, áp dụng tính chất bốn: chuyển vị của A nghịch đảo bằng nghịch đảo của A chuyển vị. Chỉ cần A khả nghịch thì A chuyển vị cũng khả nghịch, nên vế phải có nghĩa. Tính chất này đã được chứng minh trong giáo trình, ta chỉ việc dùng." },
          { html: R`<div class="step"><b class="n">3</b><span>Dùng giả thiết $\,{}^tA=A$</span></div>$$\,{}^t(A^{-1})=({}^tA)^{-1}=A^{-1}$$<div class="box sum"><span class="lbl">Kết luận c)</span>$A^{-1}$ đối xứng. $\square$</div>`,
            say: "Bước ba, dùng giả thiết. Vì A chuyển vị bằng A nên nghịch đảo của A chuyển vị chính là A nghịch đảo. Vậy chuyển vị của A nghịch đảo bằng A nghịch đảo, tức A nghịch đảo đối xứng. Ba ý của cách một xong, tổng cộng khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 · Ý a ================= */
      { sec: "Ý a) — Cách 2 (phần tử)", title: "Xét phần tử dòng i cột j", scenes: [
        { title: "Ý a) — Cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2, ý a)</span>Viết phần tử $(i,j)$ và phần tử $(j,i)$ của $A+{}^tA$ qua $a_{ij}$, $a_{ji}$. So sánh.</div>`,
            say: "Cách hai, ý a. Em hãy dừng video và thử làm theo cách này. Viết phần tử dòng i cột j và phần tử dòng j cột i của A cộng A chuyển vị qua các số a i j và a j i, rồi so sánh hai phần tử đó.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Phần tử $(i,j)$ của $M=A+{}^tA$</span></div>$$m_{ij}=a_{ij}+({}^tA)_{ij}=a_{ij}+a_{ji}$$`,
            say: "Bước một. Phần tử dòng i cột j của tổng bằng tổng hai phần tử. Phần tử của A là a i j. Phần tử của A chuyển vị, theo định nghĩa chuyển vị, bằng a j i. Vậy m i j bằng a i j cộng a j i." },
          { html: R`<div class="step"><b class="n">2</b><span>Đổi chỗ $i\leftrightarrow j$</span></div>$$m_{ji}=a_{ji}+a_{ij}=m_{ij}\quad\forall\,i,j$$<div class="box sum"><span class="lbl">Kết luận a)</span>$m_{ij}=m_{ji}$ ⇒ $M$ đối xứng. $\square$</div>`,
            say: "Bước hai, đổi vai trò của i và j. Phần tử dòng j cột i bằng a j i cộng a i j, cũng chính là tổng hai số đó, chỉ viết ngược thứ tự, nên bằng m i j. Vậy m i j bằng m j i với mọi i, j: ma trận đối xứng. Ví dụ A là một, hai, ba, bốn: m một hai bằng hai cộng ba bằng năm, m hai một bằng ba cộng hai bằng năm." }
        ]}
      ]},

      /* ================= CÁCH 2 · Ý b ================= */
      { sec: "Ý b) — Cách 2 (phần tử)", title: "Phần tử của A nhân A chuyển vị là tích dòng với dòng", scenes: [
        { title: "Ý b) — Cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2, ý b)</span>Viết $(A\,{}^tA)_{ij}$ bằng tổng theo $k$, rồi đổi chỗ $i,j$ và so sánh.</div>`,
            say: "Cách hai, ý b. Em hãy dừng video và thử làm. Viết phần tử dòng i cột j của A nhân A chuyển vị thành tổng theo k theo định nghĩa nhân ma trận, rồi đổi chỗ i với j và so sánh.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Định nghĩa nhân ma trận (mục 2.3)</span></div>$$(A\,{}^tA)_{ij}=\sum_{k}a_{ik}\,({}^tA)_{kj}=\sum_{k}a_{ik}\,a_{jk}$$<div class="callout">$({}^tA)_{kj}=a_{jk}$.</div>`,
            say: "Bước một. Theo định nghĩa nhân ma trận, phần tử dòng i cột j của A nhân A chuyển vị bằng tổng theo k của a i k nhân phần tử dòng k cột j của A chuyển vị. Phần tử này theo định nghĩa chuyển vị bằng a j k. Vậy ta có tổng theo k của a i k nhân a j k." },
          { html: R`<div class="step"><b class="n">2</b><span>Đổi chỗ $i\leftrightarrow j$</span></div>$$(A\,{}^tA)_{ji}=\sum_{k}a_{jk}\,a_{ik}=\sum_{k}a_{ik}\,a_{jk}=(A\,{}^tA)_{ij}$$<div class="box sum"><span class="lbl">Kết luận b)</span>$A\,{}^tA$ đối xứng. $\square$</div>`,
            say: "Bước hai, đổi chỗ i và j. Phần tử dòng j cột i bằng tổng theo k của a j k nhân a i k. Nhân hai số giao hoán nên a j k nhân a i k bằng a i k nhân a j k, và tổng bằng phần tử dòng i cột j ở trên. Vậy ma trận đối xứng." },
          { html: R`<div class="callout">Ý nghĩa: $(A\,{}^tA)_{ij}=\sum_k a_{ik}a_{jk}$ = <b>dòng $i$ của $A$ nhân vô hướng dòng $j$</b> — hiển nhiên đối xứng theo $i,j$.</div><div class="callout">Ví dụ $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$: dòng 1 · dòng 2 $=1\cdot3+2\cdot4=11$ ✔.</div>`,
            say: "Ý nghĩa của kết quả. Phần tử dòng i cột j của A nhân A chuyển vị chính là tích vô hướng của dòng i với dòng j của A. Tích vô hướng của dòng i với dòng j và của dòng j với dòng i hiển nhiên bằng nhau. Với A là một, hai, ba, bốn: dòng một nhân dòng hai bằng một nhân ba cộng hai nhân bốn, bằng mười một, đúng bằng phần tử mười một đã tính ở trên." }
        ]}
      ]},

      /* ================= CÁCH 2 · Ý c ================= */
      { sec: "Ý c) — Cách 2 (từ định nghĩa)", title: "Tự chứng minh, không cần tính chất (iv)", scenes: [
        { title: "Ý c) — Cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2, ý c)</span>Từ $AA^{-1}=I$, chuyển vị hai vế để thu được $\,{}^t(A^{-1})\,A=I$, rồi nhân phải với $A^{-1}$.</div>`,
            say: "Cách hai, ý c. Em hãy dừng video và thử làm. Xuất phát từ A nhân A nghịch đảo bằng I, chuyển vị hai vế, dùng giả thiết A chuyển vị bằng A để thu được chuyển vị của A nghịch đảo nhân A bằng I, rồi nhân hai vế bên phải với A nghịch đảo. Cách này không viện dẫn tính chất bốn mà chứng minh luôn.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Chuyển vị hai vế của $AA^{-1}=I$</span></div>$$\,{}^t(AA^{-1})={}^tI=I$$<div class="callout">Ma trận đơn vị đối xứng: $\,{}^tI=I$.</div>`,
            say: "Bước một. Lấy chuyển vị cả hai vế của A nhân A nghịch đảo bằng I. Vế phải: chuyển vị của I bằng I, vì ma trận đơn vị chỉ có số một trên đường chéo và đường chéo đứng yên khi chuyển vị. Vế trái là chuyển vị của tích A nhân A nghịch đảo." },
          { html: R`<div class="step"><b class="n">2</b><span>Chuyển vị tích: đảo thứ tự</span></div>$$\,{}^t(A^{-1})\ {}^tA=I$$<div class="callout">$\,{}^t(XY)={}^tY\,{}^tX$ với $X=A$, $Y=A^{-1}$.</div>`,
            say: "Bước hai. Chuyển vị của tích A nhân A nghịch đảo bằng chuyển vị của A nghịch đảo nhân A chuyển vị, nhớ đảo thứ tự. Vậy ta có chuyển vị của A nghịch đảo nhân A chuyển vị bằng I. Đây là đẳng thức tổng quát, đúng cho mọi ma trận khả nghịch." },
          { html: R`<div class="step"><b class="n">3</b><span>Dùng giả thiết $\,{}^tA=A$</span></div>$$\,{}^t(A^{-1})\ A=I$$`,
            say: "Bước ba, dùng giả thiết đối xứng. Thay A chuyển vị bằng A, ta được chuyển vị của A nghịch đảo nhân A bằng I. Đến đây em thấy ma trận chuyển vị của A nghịch đảo, nhân bên phải với A, cho ra I." },
          { html: R`<div class="step"><b class="n">4</b><span>Nhân phải với $A^{-1}$</span></div>$$\,{}^t(A^{-1})\,A\,A^{-1}=I\cdot A^{-1}\ \Rightarrow\ \,{}^t(A^{-1})=A^{-1}$$<div class="box sum"><span class="lbl">Kết luận c)</span>$A^{-1}$ đối xứng. $\square$</div>`,
            say: "Bước bốn, nhân bên phải cả hai vế với A nghịch đảo. Vế trái: chuyển vị của A nghịch đảo nhân A nhân A nghịch đảo, mà A nhân A nghịch đảo bằng I nên còn chuyển vị của A nghịch đảo. Vế phải: I nhân A nghịch đảo bằng A nghịch đảo. Vậy chuyển vị của A nghịch đảo bằng A nghịch đảo, đối xứng. Nhớ nhân đúng phía bên phải." },
          { html: R`<div class="callout">Thử với $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ (đối xứng, $\det=1$): $A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$ — đối xứng ✔.</div>`,
            say: "Thử bằng một ví dụ số. A là hai, một, một, một, đối xứng, định thức bằng hai trừ một, bằng một. Ma trận nghịch đảo là một, trừ một, trừ một, hai: đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia cho một. Hai ô ngoài đường chéo cùng bằng trừ một, nên đối xứng, đúng như đã chứng minh." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1. Tính chất</td><td>Ch. II §2.5</td><td>≈ 3 phút</td><td>Mặc định</td></tr><tr><td>2. Phần tử $(i,j)$</td><td>Ch. II §2.3, §2.5</td><td>≈ 5 phút</td><td>Chưa nhớ tính chất</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, dùng tính chất chuyển vị, kiến thức mục hai chấm năm, khoảng ba phút cho cả ba ý, dùng làm cách mặc định. Cách hai, theo phần tử dòng i cột j, kiến thức mục hai chấm ba và hai chấm năm, khoảng năm phút, dùng khi em chưa nhớ tính chất hoặc muốn kiểm tra lại kết quả." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho Bài x6</span><b>Cách 1</b> — mỗi ý một dòng. Riêng ý c) nên viết thêm cách chứng minh $\,{}^t(A^{-1})=({}^tA)^{-1}$ (Cách 2) nếu không chắc được viện dẫn tính chất (iv).</div>`,
            say: "Cách nhanh nhất cho bài x sáu là Cách một, mỗi ý chỉ một đến hai dòng. Riêng ý c, nếu thầy cô cho phép dùng tính chất bốn thì viện dẫn thẳng. Còn nếu em không chắc đề cho phép, hãy thêm vài dòng chứng minh tính chất đó theo Cách hai: chuyển vị đẳng thức A nhân A nghịch đảo bằng I. Chỉ tốn thêm khoảng một phút nhưng bài làm chặt chẽ hơn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① “Chứng minh $M$ đối xứng” ⇒ chuyển vị $M$, rút gọn về $M$.<br>② $A+{}^tA$ và $A\,{}^tA$ luôn đối xứng với mọi $A$.<br>③ Có giả thiết (khả nghịch, đối xứng) ⇒ <b>phải dùng</b> nó.<br>④ Nhớ đảo thứ tự khi chuyển vị tích.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: muốn chứng minh M đối xứng, chuyển vị M rồi rút gọn về M. Hai: A cộng A chuyển vị và A nhân A chuyển vị luôn đối xứng với mọi A, em nên nhớ như hai mẫu có sẵn. Ba: đề có giả thiết thì bắt buộc phải dùng giả thiết, như ở ý c. Bốn: chuyển vị tích thì đảo thứ tự." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>Đối xứng $\Leftrightarrow\,{}^tM=M$: <b>chỉ cần chuyển vị biểu thức rồi rút gọn</b>. Ba chữ cần nhớ: (ii) tách tổng, (iii) đảo tích, (i) bỏ hai dấu chuyển vị.</div>`,
            say: "Mẹo nhìn nhanh. Đối xứng nghĩa là chuyển vị bằng chính nó, nên em chỉ cần chuyển vị biểu thức rồi rút gọn. Ba tính chất làm gần hết mọi việc: tách tổng, đảo thứ tự tích, và bỏ hai dấu chuyển vị liên tiếp. Với bài chứng minh đối xứng, đa số chỉ cần ba công cụ này." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>Chọn $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$: $A+{}^tA=\begin{pmatrix}2&5\\5&8\end{pmatrix}$, $A\,{}^tA=\begin{pmatrix}5&11\\11&25\end{pmatrix}$ đều đối xứng.<br>Ý c: $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, $A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$.</div>`,
            say: "Mẹo thử lại, mười đến ba mươi giây. Thử với một ma trận số rồi xem kết quả có đúng dạng không, dù chứng minh vẫn phải làm cho A tổng quát. Với A là một, hai, ba, bốn, tổng A cộng A chuyển vị là hai, năm, năm, tám, và tích A nhân A chuyển vị là năm, mười một, mười một, hai mươi lăm, đều đối xứng. Với ý c, thử A là hai, một, một, một, nghịch đảo là một, trừ một, trừ một, hai, cũng đối xứng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Viết $\,{}^t(A\,{}^tA)={}^tA\,A$ — <b>sai thứ tự</b> (đúng là $A\,{}^tA$).<br>② Cho rằng $A\,{}^tA={}^tA\,A$ — thường <b>khác nhau</b>.<br>③ Ý c): quên dùng giả thiết $\,{}^tA=A$.<br>④ Nhân hai vế phía <b>trái</b> thay vì phải ở bước cuối ý c).</div>`,
            say: "Các bẫy hay gặp. Một: viết chuyển vị của A nhân A chuyển vị bằng A chuyển vị nhân A, sai thứ tự, kết quả đúng phải là A nhân A chuyển vị. Hai: cho rằng A nhân A chuyển vị bằng A chuyển vị nhân A, thực ra thường khác nhau, như ví dụ năm, mười một và mười, mười bốn. Ba: ở ý c quên dùng giả thiết đối xứng của A. Bốn: ở bước cuối ý c, nhân bên trái thay vì bên phải nên không rút gọn được." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy trình bày</span>① Không viết rõ <b>mục tiêu</b> $\,{}^tM=M$.<br>② Quên ghi cấp $n\times n$ để phép cộng có nghĩa.<br>③ Nhầm “đối xứng” với “mọi phần tử bằng nhau”: chỉ cần $m_{ij}=m_{ji}$.</div>`,
            say: "Một vài bẫy về cách trình bày. Một: không viết rõ mục tiêu chuyển vị của M bằng M. Hai: quên nói A và A chuyển vị cùng cấp n nhân n nên cộng được. Ba: nhầm đối xứng với mọi phần tử bằng nhau. Đối xứng chỉ đòi hỏi phần tử dòng i cột j bằng phần tử dòng j cột i, các phần tử khác nhau vẫn được. Ví dụ hai, năm, năm, tám là đối xứng dù có bốn số khác nhau." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài x6", scenes: [
        { title: "Tóm tắt bài", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Chuyển vị rồi rút gọn</b></td></tr><tr><td>a)</td><td>$\,{}^t(A+{}^tA)={}^tA+A$</td></tr><tr><td>b)</td><td>$\,{}^t(A\,{}^tA)={}^t({}^tA)\,{}^tA=A\,{}^tA$</td></tr><tr><td>c)</td><td>$\,{}^t(A^{-1})=({}^tA)^{-1}=A^{-1}$</td></tr></table>`,
            say: "Tóm tắt bài x sáu. Ý a: chuyển vị của A cộng A chuyển vị bằng A chuyển vị cộng A, chính là biểu thức ban đầu. Ý b: chuyển vị của A nhân A chuyển vị bằng chuyển vị của A chuyển vị nhân A chuyển vị, tức A nhân A chuyển vị. Ý c: chuyển vị của A nghịch đảo bằng nghịch đảo của A chuyển vị, bằng nghịch đảo của A vì A đối xứng." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Cả ba ma trận đều đối xứng.</div><div class="callout">🎯 Đề thi: nêu <b>mục tiêu</b> $\,{}^tM=M$, chuyển vị, ghi tên tính chất dùng ở mỗi bước, kết luận. Muốn xem cả dạng bài ⇒ video “Dạng 6”.</div>`,
            say: "Kết luận: cả ba ma trận đều đối xứng. Chiến lược thi: nêu mục tiêu chuyển vị của M bằng M, chuyển vị biểu thức, ghi rõ tên tính chất dùng ở mỗi bước, rồi kết luận. Em muốn xem lại cả dạng bài và cách nhận diện thì xem video của Dạng sáu. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
