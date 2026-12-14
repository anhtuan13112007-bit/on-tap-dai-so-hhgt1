/* Video giải bài — Chương 5, d3: Dạng 3 — ví dụ mẫu (tính det B theo det A khi B có được từ biến đổi cột) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d3"] = {
    id: "g-d3", title: "Dạng 3 — Tính định thức của B theo định thức của A khi biến đổi cột (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 3</h3><div class="box q"><span class="lbl">Đề bài (Bài 2c)</span>Cho $A=(a_1\ a_2\ a_3\ a_4)$ là ma trận cấp 4 với các cột $a_1,a_2,a_3,a_4$ và $\det A=3$. Tính $\det B$ nếu $$B=(2a_1-a_2,\ \ 2a_2-a_3,\ \ a_3,\ \ a_4).$$</div>`,
            say: "Chào em. Đây là video của dạng ba: biết định thức của A, tính định thức của B khi B có được từ A bằng cách biến đổi các cột. Đề cho A là ma trận cấp bốn với bốn cột a một, a hai, a ba, a bốn, và định thức của A bằng ba. Cần tính định thức của B, với B có bốn cột: hai a một trừ a hai, hai a hai trừ a ba, a ba, và a bốn." },
          { html: R`<div class="chips"><span class="chip c1">$\det A=3$ (cấp 4)</span><span class="chip c2">Cột 1 của $B$: $2a_1-a_2$</span><span class="chip c3">Cột 2 của $B$: $2a_2-a_3$</span><span class="chip c4">Cột 3, 4: giữ nguyên</span></div><div class="callout">Ta không biết $a_j$ cụ thể — chỉ có thể suy $\det B$ từ $\det A$ bằng các tính chất.</div>`,
            say: "Thầy gạch chân dữ kiện. Một: định thức của A bằng ba, đây là con số duy nhất mà ta được biết. Hai: cột thứ nhất của B là hai a một trừ a hai. Ba: cột thứ hai của B là hai a hai trừ a ba. Bốn: hai cột cuối của B giống hệt hai cột cuối của A. Ta không biết các cột a j cụ thể là gì, nên chỉ có thể suy ra định thức của B từ định thức của A bằng các tính chất, đúng tinh thần của dạng ba." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 — khi nào nhận ra", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 3 — dấu hiệu nhận ra</span>Đề <b>cho $\det A$</b> (một con số), và $B$ có <b>các cột (dòng) là tổ hợp tuyến tính các cột (dòng) của $A$</b>: nhân hệ số, đổi chỗ, cộng bội. Hỏi $\det B$.</div>`,
            say: "Nhận diện dạng ba. Đề cho trước định thức của A là một con số, và ma trận B có mỗi cột là một tổ hợp của các cột của A: có cột nhân với hệ số, có cột bị đổi chỗ, có cột được cộng thêm bội của cột khác. Đề hỏi định thức của B. Đó là dấu hiệu rất rõ: ta không tính định thức trực tiếp, mà tính theo định thức của A." },
          { html: R`<div class="step"><b class="n">1</b><span>Viết từng cột của $B$ theo $a_1,\dots,a_4$.</span></div><div class="step"><b class="n">2</b><span>Dùng (D1)(D2) tách tổng, đưa hệ số ra ngoài; (D3) đổi chỗ ⇒ đổi dấu.</span></div><div class="step"><b class="n">3</b><span>Bỏ định thức có hai cột trùng hoặc tỉ lệ (Hệ quả 2).</span></div>`,
            say: "Các bước chung của dạng này. Bước một: viết từng cột của B theo các cột a một đến a bốn. Bước hai: dùng tính chất đa tuyến tính để tách tổng và đưa hệ số ra ngoài, và nhớ đổi chỗ hai cột thì đổi dấu. Bước ba: các định thức có hai cột trùng nhau hoặc tỉ lệ thì bằng không, bỏ đi. Phần còn lại là một bội của định thức của A." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: biến đổi cột — Ch. V §2.2</span><span class="chip c2">Cách 2: $B=AT$ — Ch. II + Ch. V</span><span class="chip c3">Cách 3: tách đa tuyến tính — Ch. V §2.2</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: dùng các phép biến đổi cột ở chương năm, cộng bội cột khác để dọn cho các cột của B thành bội của cột của A. Cách hai: viết B bằng A nhân T, với T là ma trận hệ số, dùng phép nhân ma trận của chương hai rồi định thức của tích ở chương năm. Cách ba: tách đa tuyến tính toàn bộ. Cuối video, thầy sẽ so sánh xem cách nào nhanh nhất." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Tính chất của định thức theo cột và tích ma trận", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2, Định lý 2.2</span>$\det$ là <b>đa tuyến tính theo từng cột</b>:<br>(D1) $\det(\dots,u+v,\dots)=\det(\dots,u,\dots)+\det(\dots,v,\dots)$<br>(D2) $\det(\dots,\alpha u,\dots)=\alpha\det(\dots,u,\dots)$<br>(D3) đổi chỗ hai cột ⇒ đổi dấu.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục hai chấm hai, định lý hai chấm hai. Định thức là đa tuyến tính theo từng cột. Tính chất D một: nếu một cột là tổng của hai cột u và v, ta tách thành tổng hai định thức. Tính chất D hai: nếu một cột có hệ số alpha, đưa alpha ra ngoài, nhân với định thức còn lại. Tính chất D ba: đổi chỗ hai cột thì định thức đổi dấu." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2, Hệ quả 2 và 3</span><b>Hệ quả 2.</b> Hai cột bằng nhau hoặc tỉ lệ, hoặc có một cột bằng 0 ⇒ $\det=0$.<br><b>Hệ quả 3.</b> Cộng vào một cột <b>bội của cột khác</b> ⇒ $\det$ <b>không đổi</b>.</div>`,
            say: "Lý thuyết thứ hai, các hệ quả. Hệ quả hai: nếu có hai cột bằng nhau, hoặc tỉ lệ với nhau, hoặc có một cột toàn số không, thì định thức bằng không. Hệ quả ba, rất quan trọng cho cách một: cộng vào một cột một bội của cột khác thì định thức không đổi. Em chú ý chữ khác: cột bị cộng thêm phải là cột khác, không phải chính nó." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — nhân ma trận theo cột</span>Cột $j$ của $AT$ là $\ \sum_i t_{ij}\,a_i$, tức tổ hợp các cột của $A$ với hệ số là <b>cột $j$ của $T$</b>.</div><div class="box thm"><span class="lbl">Ch. V, Mệnh đề 2.3</span>$\det(AT)=\det A\cdot\det T$. $T$ tam giác ⇒ $\det T$ = tích đường chéo.</div>`,
            say: "Lý thuyết thứ ba, cho cách hai. Ở chương hai, tích A nhân T có cột thứ j bằng tổng của t i j nhân a i, nghĩa là một tổ hợp các cột của A, với hệ số lấy từ cột thứ j của T. Ở chương năm, mệnh đề hai chấm ba: định thức của tích bằng tích các định thức. Và nếu T là ma trận tam giác thì định thức của T bằng tích các phần tử trên đường chéo." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Biến đổi cột", title: "Cộng bội cột khác rồi đưa hệ số ra ngoài (≈ 2 phút)", scenes: [
        { title: "Biến đổi cột đưa B về (2a₁, 2a₂, a₃, a₄)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng phép cộng bội cột khác (không đổi định thức) để biến hai cột đầu của $B$ thành bội của $a_1$ và $a_2$, rồi đưa hệ số ra ngoài.</div>`,
            say: "Cách một, biến đổi cột. Em hãy dừng video và thử làm theo cách này. Gợi ý: cố gắng biến cột một và cột hai của B thành bội của a một và a hai, bằng cách cộng thêm bội của cột khác. Nhớ rằng cộng bội của cột khác vào một cột thì định thức không đổi. Cuối cùng em đưa hệ số ra ngoài và dùng định thức của A bằng ba.", wait: 90 },
          { html: R`$$B=(2a_1-a_2,\ \ 2a_2-a_3,\ \ a_3,\ \ a_4)$$<div class="callout">Cột 2 đang dính $-a_3$, mà cột 3 chính là $a_3$ ⇒ cộng cột 3 vào cột 2 sẽ làm $a_3$ biến mất.</div>`,
            say: "Bước một, quan sát. Cột hai của B là hai a hai trừ a ba. Nó dính cái đuôi trừ a ba. Nhưng ngay bên cạnh, cột ba của B chính là a ba. Vậy nếu cộng cột ba vào cột hai, đuôi trừ a ba cộng với a ba sẽ triệt tiêu. Đó là ý tưởng của phép biến đổi đầu tiên." },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_2\to C_2+C_3$</span></div>$$\det B=\det(2a_1-a_2,\ \ 2a_2,\ \ a_3,\ \ a_4)$$`,
            say: "Bước hai, thực hiện phép biến đổi cột hai thay bằng cột hai cộng cột ba. Cột hai mới bằng hai a hai trừ a ba cộng a ba, bằng hai a hai. Đây là phép cộng bội của cột khác, theo hệ quả ba thì định thức không đổi. Nên định thức của B bằng định thức của hai a một trừ a hai, hai a hai, a ba, a bốn." },
          { html: R`<div class="callout">Cột 1 còn dính $-a_2$; cột 2 hiện là $2a_2$ ⇒ cộng $\dfrac12$ cột 2 vào cột 1: $-a_2+\dfrac12\cdot2a_2=0$.</div>`,
            say: "Bước ba, quan sát tiếp. Bây giờ cột một còn dính cái đuôi trừ a hai. Cột hai mới là hai a hai. Muốn triệt tiêu trừ a hai, ta cần cộng thêm đúng một a hai. Một a hai bằng một phần hai của cột hai. Vậy ta cộng một phần hai cột hai vào cột một. Hệ số một phần hai là chỗ em dễ quên nhất." },
          { html: R`<div class="step"><b class="n">B2</b><span>$C_1\to C_1+\tfrac12C_2$</span></div>$$\det B=\det(2a_1,\ \ 2a_2,\ \ a_3,\ \ a_4)$$`,
            say: "Bước bốn, thực hiện cột một thay bằng cột một cộng một phần hai cột hai. Cột một mới bằng hai a một trừ a hai, cộng một phần hai nhân hai a hai, tức cộng a hai, bằng hai a một. Lại là cộng bội của cột khác nên định thức vẫn không đổi. Bây giờ B đã được đưa về hai a một, hai a hai, a ba, a bốn." },
          { html: R`$$\det(2a_1,\ 2a_2,\ a_3,\ a_4)=2\cdot\det(a_1,\ 2a_2,\ a_3,\ a_4)$$<div class="callout">(D2) cho <b>cột 1</b>: đưa hệ số 2 ra ngoài.</div>`,
            say: "Bước năm, đưa hệ số ra ngoài. Theo tính chất D hai, cột một có hệ số hai thì đưa hai ra ngoài định thức. Ta được hai nhân định thức của a một, hai a hai, a ba, a bốn. Mỗi lần chỉ đưa ra một hệ số của một cột, em đừng vội gộp." },
          { html: R`$$=2\cdot2\cdot\det(a_1,\ a_2,\ a_3,\ a_4)$$<div class="callout">(D2) cho <b>cột 2</b>: đưa tiếp hệ số 2.</div>`,
            say: "Bước sáu, cột hai còn hệ số hai, lại theo D hai đưa hai ra ngoài. Ta được hai nhân hai nhân định thức của a một, a hai, a ba, a bốn. Em đếm: chỉ có hai cột bị nhân với hai, nên có đúng hai thừa số hai, không phải bốn thừa số." },
          { html: R`$$\det B=2\cdot2\cdot\det A=4\cdot3=12$$`,
            say: "Bước bảy, thay số. Hai nhân hai bằng bốn. Định thức của A bằng ba. Bốn nhân ba bằng mười hai. Vậy định thức của B bằng mười hai. Cách một mất khoảng hai phút, và mỗi phép biến đổi đều có lý do rõ ràng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Viết B = A·T", title: "Ma trận hệ số T tam giác (≈ 1 phút)", scenes: [
        { title: "Tìm T rồi dùng det(AT) = det A · det T", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm ma trận $T$ để $B=AT$ (cột $j$ của $T$ = hệ số khi viết cột $j$ của $B$ theo $a_1,\dots,a_4$). Tính $\det T$ rồi $\det B$.</div>`,
            say: "Cách hai, viết B bằng A nhân T. Em hãy dừng video và thử làm theo cách này. Gợi ý: cột thứ j của T là bộ hệ số khi ta viết cột thứ j của B theo a một, a hai, a ba, a bốn. Sau khi có T, em nhìn xem T có phải ma trận tam giác không, nếu có thì định thức của T chính là tích đường chéo.", wait: 90 },
          { html: R`<div class="callout">Cột $j$ của $AT$ $=\ t_{1j}a_1+t_{2j}a_2+t_{3j}a_3+t_{4j}a_4$.<br>⇒ Để $B=AT$, cột $j$ của $T$ = <b>hệ số</b> của cột $j$ của $B$ theo $a_1,\dots,a_4$.</div>`,
            say: "Bước một, nhắc lại vì sao làm được. Theo phép nhân ma trận ở chương hai, cột thứ j của A nhân T bằng t một j nhân a một, cộng t hai j nhân a hai, cộng t ba j nhân a ba, cộng t bốn j nhân a bốn. Vậy muốn có B bằng A nhân T, ta chỉ cần đọc hệ số của từng cột của B rồi xếp thành các cột của T." },
          { html: R`<div class="step"><b class="n">T1</b><span>Cột 1 của $B$: $2a_1-a_2=2a_1+(-1)a_2+0a_3+0a_4$</span></div>$$t_1=\begin{pmatrix}2\\-1\\0\\0\end{pmatrix}$$`,
            say: "Bước hai, cột một của B là hai a một trừ a hai. Viết đầy đủ bốn hệ số: hai nhân a một, cộng trừ một nhân a hai, cộng không nhân a ba, cộng không nhân a bốn. Vậy cột một của T là hai, trừ một, không, không, xếp thành cột." },
          { html: R`<div class="step"><b class="n">T2</b><span>Cột 2 của $B$: $2a_2-a_3=0a_1+2a_2+(-1)a_3+0a_4$</span></div>$$t_2=\begin{pmatrix}0\\2\\-1\\0\end{pmatrix}$$`,
            say: "Bước ba, cột hai của B là hai a hai trừ a ba. Hệ số của a một là không, của a hai là hai, của a ba là trừ một, của a bốn là không. Vậy cột hai của T là không, hai, trừ một, không." },
          { html: R`<div class="step"><b class="n">T3</b><span>Cột 3 của $B$ là $a_3$; cột 4 của $B$ là $a_4$</span></div>$$t_3=\begin{pmatrix}0\\0\\1\\0\end{pmatrix},\qquad t_4=\begin{pmatrix}0\\0\\0\\1\end{pmatrix}$$`,
            say: "Bước bốn, cột ba của B chính là a ba, nên hệ số chỉ có một ở vị trí thứ ba: cột ba của T là không, không, một, không. Tương tự cột bốn của B là a bốn, nên cột bốn của T là không, không, không, một." },
          { html: R`$$T=\begin{pmatrix}2&0&0&0\\-1&2&0&0\\0&-1&1&0\\0&0&0&1\end{pmatrix}$$`,
            say: "Bước năm, xếp bốn cột lại, ta có ma trận T. Dòng một là hai, không, không, không. Dòng hai là trừ một, hai, không, không. Dòng ba là không, trừ một, một, không. Dòng bốn là không, không, không, một. Và B bằng A nhân T." },
          { html: R`<div class="callout">Mọi phần tử <b>phía trên</b> đường chéo đều bằng 0 ⇒ $T$ <b>tam giác dưới</b>.</div>$$\det T=2\cdot2\cdot1\cdot1=4$$`,
            say: "Bước sáu, nhìn T. Mọi phần tử nằm phía trên đường chéo chính đều bằng không, nên T là ma trận tam giác dưới. Định thức bằng tích các phần tử trên đường chéo: hai nhân hai nhân một nhân một bằng bốn. Đây là lý do cách hai rất nhanh: không phải khai triển gì cả." },
          { html: R`$$\det B=\det A\cdot\det T=3\cdot4=12$$`,
            say: "Bước bảy, theo mệnh đề hai chấm ba của chương năm, định thức của A nhân T bằng định thức của A nhân định thức của T. Ba nhân bốn bằng mười hai. Kết quả mười hai, trùng với cách một." },
          { html: R`<div class="callout">Thử nhanh cột 1: $A\,t_1=2a_1+(-1)a_2=2a_1-a_2$ ✔ — đúng cột 1 của $B$.</div>`,
            say: "Thử lại nhanh một cột để chắc T đúng. Lấy A nhân với cột một của T, ta được hai nhân a một, cộng trừ một nhân a hai, bằng hai a một trừ a hai. Đúng là cột một của B. Cách hai mất khoảng một phút, ít bước nhất, với điều kiện T là ma trận tam giác." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tách đa tuyến tính", title: "Tách (D1)(D2), bỏ định thức bằng 0 (≈ 3 phút)", scenes: [
        { title: "Tách cột 2 rồi tách cột 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tách cột 2 thành hai định thức, rồi tách cột 1. Định thức nào có hai cột trùng hoặc tỉ lệ thì bỏ.</div>`,
            say: "Cách ba, tách đa tuyến tính. Em hãy dừng video và thử làm theo cách này. Tách cột hai thành hiệu hai định thức, sau đó tách cột một. Nhớ rằng định thức nào có hai cột bằng nhau hoặc tỉ lệ thì bằng không. Cách này dài hơn và dễ sót dấu trừ, nên em làm cẩn thận từng bước.", wait: 60 },
          { html: R`$$\det B=\det(2a_1-a_2,\ 2a_2,\ a_3,\ a_4)-\det(2a_1-a_2,\ a_3,\ a_3,\ a_4)$$<div class="callout">(D1) và (D2) cho cột 2: $2a_2-a_3=2a_2+(-1)a_3$.</div>`,
            say: "Bước một, tách cột hai. Cột hai là hai a hai trừ a ba, một tổng của hai a hai và trừ a ba. Theo D một, định thức bằng tổng hai định thức. Số hạng thứ hai có hệ số trừ một, theo D hai đưa trừ một ra ngoài, nên ta viết dấu trừ trước định thức, và cột hai của nó là a ba." },
          { html: R`<div class="callout">Định thức thứ hai có <b>cột 2 = cột 3 = $a_3$</b> ⇒ bằng $0$ (Hệ quả 2).</div>$$\det B=\det(2a_1-a_2,\ 2a_2,\ a_3,\ a_4)$$`,
            say: "Bước hai. Nhìn định thức thứ hai: cột hai là a ba, cột ba cũng là a ba, hai cột bằng nhau nên định thức bằng không theo hệ quả hai. Bỏ nó đi, định thức của B bằng định thức của hai a một trừ a hai, hai a hai, a ba, a bốn. Đây đúng là kết quả của phép cộng cột ba vào cột hai ở cách một." },
          { html: R`$$\det B=\det(2a_1,\ 2a_2,\ a_3,\ a_4)-\det(a_2,\ 2a_2,\ a_3,\ a_4)$$<div class="callout">Tách cột 1: $2a_1-a_2=2a_1+(-1)a_2$.</div>`,
            say: "Bước ba, tách cột một. Cột một là hai a một trừ a hai. Theo D một và D hai, định thức bằng định thức với cột một là hai a một, trừ định thức với cột một là a hai. Hai định thức này đều giữ nguyên các cột còn lại: hai a hai, a ba, a bốn." },
          { html: R`<div class="callout">Định thức thứ hai: cột 1 $=a_2$, cột 2 $=2a_2$ ⇒ <b>tỉ lệ</b> ⇒ $0$.</div>$$\det B=\det(2a_1,\ 2a_2,\ a_3,\ a_4)=2\cdot2\cdot3=12$$`,
            say: "Bước bốn. Trong định thức thứ hai, cột một là a hai, cột hai là hai a hai, hai cột tỉ lệ nên định thức bằng không. Còn lại định thức của hai a một, hai a hai, a ba, a bốn, bằng hai nhân hai nhân định thức của A, bằng hai nhân hai nhân ba, bằng mười hai. Ba cách cùng cho ra mười hai. Cách ba mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Biến đổi cột</td><td>Ch. V §2.2</td><td>≈ 2 phút</td><td>$T$ không tam giác, hoặc ít cột thay đổi</td></tr><tr><td>2. $B=AT$</td><td>Ch. II, Ch. V</td><td>≈ 1 phút</td><td>$T$ tam giác / hoán vị</td></tr><tr><td>3. Tách (D1)(D2)</td><td>Ch. V §2.2</td><td>≈ 3 phút</td><td>kiểm tra, hoặc đề bắt chứng minh</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng biến đổi cột của chương năm, khoảng hai phút, luôn dùng được. Cách hai dùng nhân ma trận của chương hai và định thức của tích ở chương năm, khoảng một phút, rất nhanh khi ma trận hệ số T là tam giác hoặc là ma trận hoán vị. Cách ba tách đa tuyến tính, khoảng ba phút, dài nhất, thường chỉ dùng để kiểm tra hoặc khi đề bắt phải chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Viết ngay $T$ (cột $j$ = hệ số cột $j$ của $B$). $T$ tam giác dưới, đường chéo $2,2,1,1$ ⇒ $\det T=4$ ⇒ $\det B=4\cdot3=12$ — <b>Cách 2</b>, khoảng 1 phút.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách hai. Em chỉ cần đọc hệ số của từng cột của B để viết ma trận T. Thấy T là tam giác dưới với đường chéo hai, hai, một, một, định thức của T bằng bốn, nên định thức của B bằng bốn nhân ba bằng mười hai. Trên giấy thi, em chỉ viết một dòng: B bằng A nhân T, định thức của B bằng định thức của A nhân định thức của T." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Viết ma trận hệ số $T$. ② $T$ tam giác (hoặc hoán vị) ⇒ Cách 2, đọc $\det T$ ngay. ③ $T$ không tam giác ⇒ Cách 1: cộng bội cột để dọn từng cột, rồi đưa hệ số ra. ④ Tách (Cách 3) chỉ để kiểm.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: viết ma trận hệ số T. Hai: nếu T là tam giác hoặc là ma trận hoán vị, dùng cách hai và đọc ngay định thức của T. Ba: nếu T không tam giác, ví dụ cột nào cũng dính cả bốn cột, thì dùng cách một, cộng bội của cột để dọn dần từng cột rồi đưa hệ số ra. Bốn: cách ba chỉ dùng để kiểm tra khi còn dư thời gian." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Hệ số <b>trên đường chéo</b> của $T$ là hệ số mà cột đó tự mang theo. Tích các hệ số này chính là $\det T$ khi $T$ tam giác: ở đây $2\cdot2\cdot1\cdot1$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Hệ số nằm trên đường chéo của T là hệ số mà chính cột đó tự mang theo: cột một mang hệ số hai của a một, cột hai mang hệ số hai của a hai, cột ba và cột bốn mang hệ số một. Khi T tam giác, tích các hệ số này là định thức của T. Chỉ cần nhìn đề bài và nhân bốn con số là xong, không cần viết gì." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Kết quả có dạng $\det B=4\det A$ cho mọi $A$. Thử $A=\operatorname{diag}(3,1,1,1)$ (có $\det A=3$): cột của $B$ là $(6,-1,0,0)$, $(0,2,-1,0)$, $e_3$, $e_4$ ⇒ tam giác dưới, $\det B=6\cdot2\cdot1\cdot1=12$ ✔.</div>`,
            say: "Mẹo thử lại hai mươi giây. Kết quả thật ra là định thức của B bằng bốn lần định thức của A với mọi A. Nên ta thử bằng một ma trận A đơn giản có định thức ba, chẳng hạn ma trận chéo ba, một, một, một. Khi đó a một là ba nhân e một, còn các cột kia là e hai, e ba, e bốn. Cột của B là sáu, trừ một, không, không; không, hai, trừ một, không; rồi e ba, e bốn. Ma trận tam giác dưới với đường chéo sáu, hai, một, một, định thức bằng mười hai. Khớp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — hệ số ra ngoài mấy lần?</span>Hệ số 2 ra ngoài <b>một lần cho mỗi cột bị nhân</b>. Ở đây chỉ cột 1 và cột 2 bị nhân 2 ⇒ $2\cdot2=4$. <b>Không phải</b> $2^4=16$ (đó là $\det(2A)$ khi cả 4 cột bị nhân).</div>`,
            say: "Bẫy thứ nhất, đưa hệ số ra mấy lần. Mỗi cột bị nhân với hệ số thì đưa ra đúng một lần. Ở bài này chỉ hai cột đầu bị nhân với hai, nên hệ số là hai nhân hai bằng bốn. Nhiều bạn nhầm với công thức định thức của hai A bằng hai mũ bốn nhân định thức của A. Công thức đó chỉ đúng khi cả bốn cột đều bị nhân với hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — “2a₁ − a₂” là cộng bội hay nhân hệ số?</span>Cột 1 của $B$ = $2a_1-a_2$: vừa <b>nhân 2</b> cột $a_1$, vừa <b>cộng $-a_2$</b>. Phần cộng bội không đổi $\det$, nhưng phần nhân 2 thì nhân đôi. Đừng kết luận $\det B=\det A=3$.</div>`,
            say: "Bẫy thứ hai. Cột một của B là hai a một trừ a hai. Nó có hai phần: trừ a hai là cộng bội của cột khác, phần này không làm đổi định thức; nhưng hai a một là đã nhân đôi chính cột a một, phần này nhân đôi định thức. Nếu em chỉ nhìn thấy cộng bội mà quên hệ số hai, em sẽ kết luận định thức của B bằng ba, sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — đổi chỗ, cộng bội</span>Đổi chỗ hai cột ⇒ <b>đổi dấu</b>. Cộng bội cột khác ⇒ <b>giữ nguyên</b>. Nhân một cột với $\alpha$ ⇒ nhân $\det$ với $\alpha$; nhớ phải <b>chia lại</b> nếu em tự nhân thêm để làm tròn.</div>`,
            say: "Bẫy thứ ba, ba loại phép biến đổi, ba kết quả khác nhau. Đổi chỗ hai cột thì định thức đổi dấu. Cộng bội của cột khác thì định thức giữ nguyên. Nhân một cột với alpha thì định thức nhân với alpha. Trong bài này không có phép đổi chỗ, nhưng ở bài hai ý a có, và em sẽ gặp lại trong video bài hai. Khi tự ý nhân một cột với một số cho đẹp, nhớ chia lại bằng đúng số đó." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$\det B=\det A\cdot\det T=3\cdot4=12$$</div><div class="callout">$B=AT$ với $T=\begin{pmatrix}2&0&0&0\\-1&2&0&0\\0&-1&1&0\\0&0&0&1\end{pmatrix}$ tam giác dưới.</div>`,
            say: "Tóm tắt dạng ba. Đáp số của ví dụ: định thức của B bằng mười hai. Cách ngắn nhất là viết B bằng A nhân T, với T là ma trận tam giác dưới có đường chéo hai, hai, một, một. Định thức của T bằng bốn, nhân với ba ra mười hai. Cách một biến đổi cột và cách ba tách đa tuyến tính cho cùng kết quả." },
          { html: R`<div class="callout">🎯 Đề thi dạng 3: viết $T$ (cột $j$ = hệ số); tam giác/hoán vị ⇒ $\det B=\det A\cdot$ tích đường chéo (± nếu hoán vị); không thì cộng bội cột để dọn. Hệ số chỉ ra <b>một lần mỗi cột bị nhân</b>.</div>`,
            say: "Chiến lược thi. Gặp đề cho định thức của A và hỏi định thức của B, em viết ma trận hệ số T bằng cách đọc hệ số của từng cột. Nếu T tam giác hoặc hoán vị thì nhân định thức của A với tích đường chéo, nhớ đổi dấu nếu có hoán vị. Nếu không thì cộng bội của cột khác để dọn từng cột. Hệ số chỉ đưa ra một lần cho mỗi cột bị nhân. Video tiếp theo là bài hai, giải trọn cả ba ý a, b, c." }
        ]}
      ]}
    ]
  };
})();
