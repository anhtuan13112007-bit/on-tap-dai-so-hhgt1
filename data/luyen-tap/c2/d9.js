/* Video giải bài — Chương 2, d9: Dạng 9 — ví dụ mẫu (hạng ma trận chứa tham số λ, ma trận 4 của Bài 22) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d9"] = {
    id: "g-d9", title: "Dạng 9 — Hạng ma trận chứa tham số: đổi cột, cột trụ không tham số, định thức con (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 9</h3><div class="box q"><span class="lbl">Đề bài</span>Biện luận hạng của $A=\begin{pmatrix}1&\lambda&-1&2\\2&-1&\lambda&5\\1&10&-6&1\end{pmatrix}$ theo $\lambda$ (ma trận 4 của Bài 22).</div>`,
            say: "Chào em. Đây là video của dạng chín, hạng của ma trận chứa tham số. Ví dụ là ma trận thứ tư của bài hai mươi hai trong giáo trình: ma trận ba nhân bốn, trong đó chữ lambda xuất hiện ở hai ô, dòng một cột hai và dòng hai cột ba. Đề yêu cầu biện luận hạng theo lambda, nghĩa là với mỗi giá trị của lambda, hạng bằng bao nhiêu. Video bài hai mươi hai sẽ nhắc em quay lại đây, vì thầy dạy kỹ cả dạng ở video này." },
          { html: R`<div class="chips"><span class="chip c1">Ma trận $3\times4$</span><span class="chip c2">$\lambda$ nằm ở cột 2 và cột 3</span><span class="chip c3">Hỏi: $\operatorname{rank}A$ theo $\lambda$</span></div><div class="callout">$\operatorname{rank}A\le3$. Cột 1 và cột 4 <b>không chứa</b> $\lambda$.</div>`,
            say: "Thầy gạch chân ba điều. Một: ma trận ba nhân bốn nên hạng nhiều nhất là ba. Hai: chữ lambda nằm ở cột hai và cột ba. Ba: đề hỏi hạng phụ thuộc lambda ra sao. Có một quan sát rất quan trọng mà sau này sẽ là chìa khóa: cột một và cột bốn hoàn toàn là số, không chứa lambda. Hãy nhớ điều này." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9: khi nào nhận ra, các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 9 — khi nào dùng</span>Đề bảo: <b>tìm $\lambda$ (hay $m$) để $\operatorname{rank}A=r$</b>; <b>biện luận hạng theo tham số</b>. Ma trận có <b>chữ</b> trong các ô.</div>`,
            say: "Nhận diện dạng chín. Em gặp dạng này khi đề cho ma trận có một chữ, thường là lambda hoặc m, và hỏi: tìm giá trị của tham số để hạng bằng một số cho trước, hoặc biện luận hạng theo tham số. So với dạng tám, dạng chín khó hơn một chút ở chỗ: ta không được chia cho một biểu thức có thể bằng không." },
          { html: R`<div class="step"><b class="n">1</b><span>Đưa tham số về <b>cuối ma trận</b> (đổi dòng / cột hợp lý) để tránh chia cho biểu thức chứa tham số.</span></div><div class="step"><b class="n">2</b><span>Khử Gauss tới khi có dòng dạng $(0,\dots,0,f(\lambda),\dots)$.</span></div><div class="step"><b class="n">3</b><span>Xét $f(\lambda)=0$ và $f(\lambda)\neq0$ <b>riêng</b>; mỗi trường hợp đếm số dòng khác 0.</span></div>`,
            say: "Ba bước chung của dạng chín. Bước một: đưa tham số về cuối ma trận, bằng cách đổi dòng hoặc đổi cột hợp lý, để ta chọn trụ là số, không phải chia cho biểu thức chứa lambda. Bước hai: khử Gauss cho tới khi có một dòng có dạng các số không rồi tới một biểu thức f của lambda. Bước ba: xét riêng hai trường hợp, f bằng không và f khác không, và với mỗi trường hợp đếm số dòng khác không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đổi cột để $\lambda$ dồn về cuối, rồi khử — Ch. II §2.9, Định lý 2.10</span><span class="chip c2">Cách 2: giữ cột, dùng cột 4 làm trụ — Ch. II §2.9</span><span class="chip c3">Cách 3: định thức con cấp 3 — Ch. V §4.3</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: đổi thứ tự cột để lambda dồn về cuối rồi khử Gauss, dùng định lý đổi cột không đổi hạng. Cách hai: giữ nguyên các cột, nhưng chọn cột bốn, cột toàn số, làm trụ thứ hai. Cách ba: dùng định thức con cấp ba, chương năm. Cuối video thầy còn cho em một mẹo tìm ngay giá trị đặc biệt của lambda trong ba mươi giây." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Vì sao tham số làm bài khó hơn (Ch. II §2.9)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.9 — nhắc lại</span>Hạng $=$ số dòng khác 0 của dạng <b>bậc thang</b>. Hạng $\le\min(\text{số dòng},\text{số cột})$.</div><div class="callout">Có tham số: mỗi giá trị của $\lambda$ cho một ma trận số riêng ⇒ hạng có thể <b>thay đổi</b> theo $\lambda$.</div>`,
            say: "Nhắc lại định nghĩa hạng: số dòng khác không của dạng bậc thang. Khi ma trận có tham số, mỗi giá trị của lambda cho một ma trận số khác nhau, nên hạng có thể khác nhau. Thường thì với hầu hết giá trị lambda, hạng đạt giá trị lớn nhất có thể, và chỉ tại vài giá trị đặc biệt hạng mới giảm xuống. Nhiệm vụ của dạng chín là tìm ra các giá trị đặc biệt ấy." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy cốt lõi</span>Không được chia cho $f(\lambda)$ (ví dụ chia cho $\lambda-3$ hay $\lambda+2$) khi chưa biết nó có bằng 0 không. Hoặc <b>tránh</b> chọn trụ chứa $\lambda$, hoặc <b>tách</b> trường hợp $f(\lambda)=0$.</div>`,
            say: "Bẫy cốt lõi của dạng chín. Nếu em chọn phần tử trụ là một biểu thức có chứa lambda, ví dụ lambda cộng hai, rồi chia cho nó, thì em đã vô tình giả sử rằng lambda cộng hai khác không. Khi lambda bằng trừ hai thì phép chia vô nghĩa, và em bỏ sót một trường hợp. Có hai cách tránh: chọn trụ là số không chứa lambda, hoặc tách riêng trường hợp biểu thức bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Định lý 2.10 — đổi cột</span>Đổi chỗ hai cột (hay biến đổi cột sơ cấp) là nhân phải với ma trận sơ cấp <b>khả nghịch</b> ⇒ <b>không đổi hạng</b>: $\operatorname{rank}(AQ)=\operatorname{rank}A$.</div>`,
            say: "Lý thuyết cho cách một. Định lý hai chấm mười và mục hai chấm bảy: biến đổi cột tương ứng nhân phải với một ma trận sơ cấp, và ma trận sơ cấp khả nghịch. Nhân với ma trận khả nghịch không làm đổi hạng. Vậy ta được phép đổi chỗ các cột của A mà hạng không đổi, và nhờ đó đưa cột chứa lambda về cuối." },
          { html: R`<div class="box warn"><span class="lbl">Đổi cột: chỉ khi tính hạng</span>Khi giải <b>hệ phương trình</b>, đổi cột là đổi <b>tên ẩn</b> — phải ghi lại. Khi chỉ cần <b>hạng</b> thì đổi cột thoải mái.</div>`,
            say: "Một lưu ý để không nhầm lẫn: đổi cột chỉ tự do khi bài hỏi về hạng. Nếu ma trận là ma trận hệ số của hệ phương trình thì đổi cột nghĩa là đổi tên ẩn, và em phải ghi lại thứ tự ẩn. Bài của chúng ta chỉ hỏi hạng nên không có vấn đề gì." }
        ]},
        { title: "Cho cách 3: định thức con (Ch. V §4.3)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 — hạng bằng định thức con</span>$\operatorname{rank}A=r$ ⇔ có một định thức con cấp $r$ khác 0 và <b>mọi</b> định thức con cấp $r+1$ bằng 0.</div><div class="callout">Ma trận $3\times4$ có <b>4</b> định thức con cấp 3 (bỏ lần lượt mỗi cột).</div>`,
            say: "Lý thuyết cho cách ba, chương năm mục bốn chấm ba. Hạng của A bằng r khi và chỉ khi có một định thức con cấp r khác không, và mọi định thức con cấp r cộng một bằng không. Với ma trận ba nhân bốn, định thức con cấp ba chọn đủ ba dòng và ba trong bốn cột, nên có bốn định thức, tương ứng với việc bỏ lần lượt từng cột." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V — dòng là tổ hợp của các dòng khác</span>Nếu một dòng của ma trận vuông là <b>tổ hợp tuyến tính</b> của các dòng còn lại thì định thức bằng 0.</div>`,
            say: "Một tính chất của định thức sẽ giúp ta nhanh: nếu một dòng là tổ hợp tuyến tính của các dòng còn lại thì định thức bằng không. Nhờ đó, nếu ta biết dòng ba bằng một tổ hợp của dòng một và dòng hai, thì cả bốn định thức cấp ba của ma trận này đều bằng không, khỏi tính từng cái." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đổi cột để λ dồn về cuối, rồi khử Gauss", title: "Cách mẫu của giáo trình (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đổi thứ tự cột để $\lambda$ nằm ở các cột <b>cuối</b>, rồi khử Gauss. Dừng khi một dòng có dạng $(0,0,f(\lambda),\dots)$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Đổi thứ tự cột sao cho lambda nằm ở các cột cuối, rồi khử Gauss, và xem dòng cuối có dạng gì. Gợi ý: cột một và cột bốn chỉ có số, nên cho hai cột này lên trước.", wait: 150 },
          { html: R`$$A=\begin{pmatrix}1&\lambda&-1&2\\2&-1&\lambda&5\\1&10&-6&1\end{pmatrix}$$<div class="callout">$\lambda$ ở cột 2 và cột 3. Cột <b>sạch</b> (toàn số): cột 1, cột 4.</div>`,
            say: "Bước một: nhìn ma trận. Chữ lambda nằm ở dòng một cột hai và dòng hai cột ba. Hai cột sạch, toàn số, là cột một và cột bốn. Nếu cứ giữ nguyên thứ tự thì sau khi chọn trụ ở cột một, trụ tiếp theo sẽ nằm ở cột hai là cột chứa lambda, rất dễ phải chia cho biểu thức lambda." },
          { html: R`<div class="step"><b class="n">1</b><span>Đổi thứ tự cột thành $(C_1,C_4,C_3,C_2)$ — hạng không đổi (Định lý 2.10).</span></div>$$A'=\begin{pmatrix}1&2&-1&\lambda\\2&5&\lambda&-1\\1&1&-6&10\end{pmatrix}$$`,
            say: "Bước hai: đổi thứ tự cột thành cột một, cột bốn, cột ba, cột hai. Dòng một: một, hai, trừ một, lambda. Dòng hai: hai, năm, lambda, trừ một. Dòng ba: một, một, trừ sáu, mười. Hạng của A phẩy bằng hạng của A theo định lý đổi cột. Bây giờ cột một và cột hai chỉ toàn số, lambda dồn sang cột ba và cột bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>Trụ $a_{11}=1$. Khử $a_{21}=2$: $D_2-2D_1$.</span></div>$$(2,5,\lambda,-1)-2(1,2,-1,\lambda)=(0,\ 1,\ \lambda+2,\ -1-2\lambda)$$`,
            say: "Bước ba: trụ ở dòng một cột một là một, rất đẹp. Khử số hai ở dòng hai bằng phép đê hai trừ hai đê một. Hai trừ hai nhân một bằng không. Năm trừ hai nhân hai bằng một. Lambda trừ hai nhân trừ một bằng lambda cộng hai. Trừ một trừ hai nhân lambda bằng trừ một trừ hai lambda. Dòng hai mới là không, một, lambda cộng hai, trừ một trừ hai lambda." },
          { html: R`<div class="step"><b class="n">3</b><span>Khử $a_{31}=1$: $D_3-D_1$.</span></div>$$(1,1,-6,10)-(1,2,-1,\lambda)=(0,\ -1,\ -5,\ 10-\lambda)$$`,
            say: "Bước bốn: khử số một ở dòng ba bằng phép đê ba trừ đê một. Một trừ một bằng không. Một trừ hai bằng trừ một. Trừ sáu trừ trừ một bằng trừ năm. Mười trừ lambda. Dòng ba mới là không, trừ một, trừ năm, mười trừ lambda. Cột một đã xong." },
          { html: R`<div class="step"><b class="n">4</b><span>Trụ thứ hai $a_{22}=1$ (số, không có $\lambda$!). Khử $a_{32}=-1$: $D_3+D_2$.</span></div>$$(0,-1,-5,10-\lambda)+(0,1,\lambda+2,-1-2\lambda)$$`,
            say: "Bước năm, bước then chốt. Trụ thứ hai là phần tử dòng hai cột hai, bằng một, một số thuần túy không chứa lambda. Nhờ đổi cột nên ta chọn được trụ là một mà không phải chia cho biểu thức nào. Khử trừ một ở dòng ba bằng phép đê ba cộng đê hai. Ta cộng từng phần tử của hai dòng." },
          { html: R`$$=(0,\ 0,\ \lambda-3,\ 9-3\lambda)=(\lambda-3)\,(0,0,1,-3)$$<div class="callout">$-1+1=0$; $-5+\lambda+2=\lambda-3$; $10-\lambda-1-2\lambda=9-3\lambda=-3(\lambda-3)$.</div>`,
            say: "Cộng từng phần tử. Không cộng không bằng không. Trừ một cộng một bằng không. Trừ năm cộng lambda cộng hai bằng lambda trừ ba. Mười trừ lambda trừ một trừ hai lambda bằng chín trừ ba lambda, và đó là trừ ba nhân lambda trừ ba. Vậy dòng ba là lambda trừ ba, nhân với dòng không, không, một, trừ ba. Nhân tử chung lambda trừ ba xuất hiện." },
          { html: R`$$\begin{pmatrix}1&2&-1&\lambda\\0&1&\lambda+2&-1-2\lambda\\0&0&\lambda-3&9-3\lambda\end{pmatrix}$$<div class="callout">Đã ở dạng bậc thang <b>với mọi</b> $\lambda$. Chỉ còn hỏi: dòng 3 có bằng 0 không?</div>`,
            say: "Ta viết lại ma trận bậc thang. Hai dòng đầu luôn khác không với mọi lambda, vì có trụ là một. Chỉ còn dòng ba phụ thuộc vào lambda. Quan trọng: ta chưa chia cho bất kỳ biểu thức nào chứa lambda nên mọi bước trên đúng với mọi giá trị lambda, và ta chỉ cần xét dòng ba." },
          { html: R`<div class="step"><b class="n">5</b><span>$\lambda\neq3$: $\lambda-3\neq0$ ⇒ dòng 3 có trụ $\lambda-3$ ⇒ <b>3</b> dòng khác 0.</span></div><div class="box ex"><span class="lbl">Kết luận 1</span>$\lambda\neq3\ \Rightarrow\ \operatorname{rank}A=3$.</div>`,
            say: "Bước sáu: xét trường hợp một, lambda khác ba. Khi đó lambda trừ ba khác không, nên dòng ba có phần tử trụ khác không, tại cột ba. Cả ba dòng đều khác không và ma trận là bậc thang, nên hạng bằng ba. Kết luận: lambda khác ba thì hạng bằng ba, đạt giá trị lớn nhất có thể." },
          { html: R`<div class="step"><b class="n">6</b><span>$\lambda=3$: dòng 3 $=0\cdot(0,0,1,-3)=(0,0,0,0)$ ⇒ <b>2</b> dòng khác 0.</span></div><div class="box ex"><span class="lbl">Kết luận 2</span>$\lambda=3\ \Rightarrow\ \operatorname{rank}A=2$.</div>`,
            say: "Bước bảy: trường hợp hai, lambda bằng ba. Dòng ba bằng không nhân dòng không, không, một, trừ ba, tức là dòng toàn không. Còn hai dòng khác không, một bậc thang thật sự vì hai trụ ở cột một và cột hai. Vậy hạng bằng hai. Đáp số: lambda bằng ba thì hạng hai, lambda khác ba thì hạng ba." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao tách hai trường hợp là đủ?</span>Mọi số thực $\lambda$ hoặc bằng 3, hoặc khác 3 — hai trường hợp phủ kín, không sót. Ta chỉ chia cho $\lambda-3$ ở trường hợp khác 3 (thực ra không chia lần nào).</div>`,
            say: "Hỏi: tại sao chỉ cần hai trường hợp là đủ? Vì mọi số thực lambda hoặc bằng ba hoặc khác ba, hai trường hợp phủ kín mọi khả năng. Hơn nữa, khi làm cách này ta không chia cho biểu thức nào có chứa lambda, nên không có trường hợp ẩn nào bị sót. Đây chính là lợi ích của việc đổi cột ngay từ đầu." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giữ nguyên cột, dùng cột 4 làm trụ", title: "Không đổi cột (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Không đổi cột. Sau $D_2-2D_1$ và $D_3-D_1$, hãy chọn trụ ở cột có <b>số $\pm1$</b> thay vì cột chứa $\lambda$. Thử cộng hai dòng dưới.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Giữ nguyên ma trận, không đổi cột. Làm hai phép biến đổi cột một, rồi nhìn hai dòng dưới: ở cột bốn có hai số là một và trừ một. Hãy thử cộng hai dòng dưới với nhau.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2-2D_1$:</span></div>$$(2,-1,\lambda,5)-2(1,\lambda,-1,2)=(0,\ -1-2\lambda,\ \lambda+2,\ 1)$$`,
            say: "Bước một: giữ nguyên thứ tự cột, trụ dòng một cột một bằng một. Phép đê hai trừ hai đê một. Hai trừ hai bằng không. Trừ một trừ hai lambda. Lambda trừ hai nhân trừ một bằng lambda cộng hai. Năm trừ bốn bằng một. Dòng hai mới là không, trừ một trừ hai lambda, lambda cộng hai, một." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3-D_1$:</span></div>$$(1,10,-6,1)-(1,\lambda,-1,2)=(0,\ 10-\lambda,\ -5,\ -1)$$`,
            say: "Bước hai: phép đê ba trừ đê một. Một trừ một bằng không. Mười trừ lambda. Trừ sáu trừ trừ một bằng trừ năm. Một trừ hai bằng trừ một. Dòng ba mới là không, mười trừ lambda, trừ năm, trừ một. Ta thấy cột hai ở hai dòng này đều chứa lambda, không phải trụ tốt." },
          { html: R`<div class="callout">Cột 2 chứa $\lambda$: $-1-2\lambda$ và $10-\lambda$ — có thể bằng 0 tại $\lambda=-\frac12$, $\lambda=10$. Cột 4: <b>$1$ và $-1$</b> — số hằng!</div>`,
            say: "Bước ba, bước quyết định. Nếu chọn trụ ở cột hai, ta phải chia cho trừ một trừ hai lambda, hoặc cho mười trừ lambda, và phải lo trường hợp lambda bằng trừ một nửa, lambda bằng mười. Nhưng nhìn cột bốn: hai số là một và trừ một, là hằng số, khác không với mọi lambda. Vậy ta chọn cột bốn làm cột trụ tiếp theo." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng 2 làm trụ (cột 4 bằng 1). Khử $-1$ ở dòng 3 bằng $D_3+D_2$:</span></div>$$(0,\,10-\lambda,\,-5,\,-1)+(0,\,-1-2\lambda,\,\lambda+2,\,1)$$`,
            say: "Bước bốn: dùng dòng hai làm dòng trụ, với trụ là số một ở cột bốn. Khử trừ một ở dòng ba cột bốn bằng cách cộng dòng hai vào dòng ba. Cột bốn: trừ một cộng một bằng không, đó là phần tử cần khử. Ta cộng các phần tử còn lại." },
          { html: R`$$=(0,\ 9-3\lambda,\ \lambda-3,\ 0)=(\lambda-3)\,(0,-3,1,0)$$<div class="callout">$10-\lambda-1-2\lambda=9-3\lambda$; $-5+\lambda+2=\lambda-3$.</div>`,
            say: "Cộng từng phần tử. Không cộng không bằng không. Mười trừ lambda cộng trừ một trừ hai lambda bằng chín trừ ba lambda. Trừ năm cộng lambda cộng hai bằng lambda trừ ba. Trừ một cộng một bằng không. Dòng ba mới là không, chín trừ ba lambda, lambda trừ ba, không, và bằng lambda trừ ba nhân không, trừ ba, một, không. Cùng nhân tử lambda trừ ba như cách một." },
          { html: R`$$\begin{pmatrix}1&\lambda&-1&2\\0&-1-2\lambda&\lambda+2&1\\0&-3(\lambda-3)&\lambda-3&0\end{pmatrix}$$<div class="callout">Trụ dòng 1: cột 1. Trụ dòng 2: cột 4. Dòng 3: không còn gì ở cột 1 và 4.</div>`,
            say: "Ta viết lại ma trận. Dòng một có trụ ở cột một. Dòng hai có số không ở cột một và số một ở cột bốn, nên trụ nằm ở cột bốn. Dòng ba có số không ở cả cột một và cột bốn, chỉ còn cột hai và cột ba. Nếu em đổi chỗ cột bốn lên trước cột hai, ma trận sẽ thành bậc thang ngay, nhưng đổi cột không làm đổi hạng nên ta không cần viết lại." },
          { html: R`<div class="step"><b class="n">4</b><span>$\lambda\neq3$: dòng 3 $=(\lambda-3)(0,-3,1,0)\neq0$, và nó có số 0 ở cột 1, cột 4 ⇒ ba dòng độc lập ⇒ <b>hạng 3</b>.</span></div>`,
            say: "Bước năm: lambda khác ba. Dòng ba khác không vì lambda trừ ba khác không và số một ở cột ba. Dòng một có số khác không ở cột một. Dòng hai có số không ở cột một và số một ở cột bốn. Dòng ba có số không ở cột một và cột bốn nên không là tổ hợp của hai dòng kia. Ba dòng độc lập tuyến tính, hạng bằng ba." },
          { html: R`<div class="step"><b class="n">5</b><span>$\lambda=3$: dòng 3 $=0$ ⇒ còn $D_1$, $D_2$ (không tỉ lệ vì cột 1 và 4: $\begin{vmatrix}1&2\\0&1\end{vmatrix}=1\neq0$) ⇒ <b>hạng 2</b>.</span></div>`,
            say: "Bước sáu: lambda bằng ba. Dòng ba bằng không. Còn dòng một và dòng hai. Hai dòng này độc lập vì định thức con ở cột một và cột bốn khác không: dòng một cho một và hai, dòng hai cho không và một, định thức bằng một nhân một trừ hai nhân không, bằng một. Vậy hạng bằng hai. Kết quả giống cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức con cấp 3", title: "Dò nhanh giá trị đặc biệt (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn ba cột <b>ít $\lambda$ nhất</b> và tính định thức con cấp 3. Nó bằng bao nhiêu?</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Trong bốn định thức con cấp ba, hãy chọn bộ ba cột chứa ít lambda nhất để tính cho nhẹ, rồi xem định thức đó bằng bao nhiêu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Chọn cột 1, 3, 4: chỉ có <b>một</b> ô chứa $\lambda$ (ô $(2,3)$).</span></div>$$\Delta_{134}=\begin{vmatrix}1&-1&2\\2&\lambda&5\\1&-6&1\end{vmatrix}$$`,
            say: "Bước một: chọn các cột một, ba, bốn, vì các cột này chỉ có một ô chứa lambda, ở dòng hai cột ba. Các bộ ba cột khác chứa tới hai lambda. Ta tính định thức, ký hiệu delta một ba bốn: dòng một là một, trừ một, hai; dòng hai là hai, lambda, năm; dòng ba là một, trừ sáu, một." },
          { html: R`<div class="step"><b class="n">2</b><span>Khai triển theo dòng 1:</span></div>$$\Delta_{134}=1(\lambda+30)-(-1)(2-5)+2(-12-\lambda)$$<div class="callout">$\begin{vmatrix}\lambda&5\\-6&1\end{vmatrix}=\lambda+30$; $\begin{vmatrix}2&5\\1&1\end{vmatrix}=-3$; $\begin{vmatrix}2&\lambda\\1&-6\end{vmatrix}=-12-\lambda$.</div>`,
            say: "Bước hai: khai triển theo dòng một. Phần tử một nhân định thức con lambda, năm, trừ sáu, một, bằng lambda cộng ba mươi. Phần tử trừ một, đứng ở vị trí dòng một cột hai nên mang dấu trừ, nhân định thức con hai, năm, một, một, bằng hai trừ năm, bằng trừ ba. Phần tử hai nhân định thức con hai, lambda, một, trừ sáu, bằng trừ mười hai trừ lambda." },
          { html: R`$$\Delta_{134}=(\lambda+30)+(2-5)+2(-12-\lambda)=3-\lambda$$`,
            say: "Bước ba: thu gọn. Lambda cộng ba mươi, cộng hai trừ năm, tức là trừ ba, cộng hai lần trừ mười hai trừ lambda, tức là trừ hai mươi bốn trừ hai lambda. Cộng lại: lambda trừ hai lambda bằng trừ lambda, và ba mươi trừ ba trừ hai mươi bốn bằng ba. Kết quả: ba trừ lambda." },
          { html: R`<div class="box ex"><span class="lbl">Kết luận 1</span>$\lambda\neq3$ ⇒ $\Delta_{134}=3-\lambda\neq0$ ⇒ $\operatorname{rank}A\ge3$, mà $\le3$ ⇒ $\operatorname{rank}A=3$.</div>`,
            say: "Bước bốn: nếu lambda khác ba thì định thức delta một ba bốn bằng ba trừ lambda khác không, nghĩa là có một định thức con cấp ba khác không. Theo chương năm, hạng ít nhất bằng ba. Mà hạng không vượt quá số dòng là ba. Vậy hạng bằng ba. Chỉ trong hai bước ta đã biết lambda bằng ba là giá trị đặc biệt duy nhất có thể làm hạng giảm." },
          { html: R`<div class="step"><b class="n">3</b><span>$\lambda=3$: cần <b>cả bốn</b> định thức cấp 3 bằng 0. Thử cột 1, 2, 3:</span></div>$$\Delta_{123}=\begin{vmatrix}1&\lambda&-1\\2&-1&\lambda\\1&10&-6\end{vmatrix}$$`,
            say: "Bước năm: bây giờ xét lambda bằng ba. Để kết luận hạng nhỏ hơn ba, ta phải chứng tỏ cả bốn định thức cấp ba đều bằng không, không phải một cái. Thầy tính thêm một cái để em thấy: các cột một, hai, ba. Dòng một là một, lambda, trừ một; dòng hai là hai, trừ một, lambda; dòng ba là một, mười, trừ sáu." },
          { html: R`$$\Delta_{123}=(6-10\lambda)-\lambda(-12-\lambda)-21=(\lambda-3)(\lambda+5)$$<div class="callout">$\begin{vmatrix}-1&\lambda\\10&-6\end{vmatrix}=6-10\lambda$; $\begin{vmatrix}2&\lambda\\1&-6\end{vmatrix}=-12-\lambda$; $\begin{vmatrix}2&-1\\1&10\end{vmatrix}=21$.</div>`,
            say: "Khai triển theo dòng một. Phần tử một nhân sáu trừ mười lambda. Phần tử lambda mang dấu trừ, nhân trừ mười hai trừ lambda. Phần tử trừ một nhân hai mươi mốt, vì định thức con là hai nhân mười trừ trừ một nhân một, bằng hai mươi mốt. Cộng lại, ta được lambda bình phương cộng hai lambda trừ mười lăm, phân tích thành lambda trừ ba nhân lambda cộng năm. Tại lambda bằng ba thì bằng không." },
          { html: R`<table class="mini"><tr><th>Cột</th><th>Định thức</th><th>Tại $\lambda=3$</th></tr><tr><td>1, 2, 3</td><td>$(\lambda-3)(\lambda+5)$</td><td>0</td></tr><tr><td>1, 2, 4</td><td>$3(\lambda-3)$</td><td>0</td></tr><tr><td>1, 3, 4</td><td>$3-\lambda$</td><td>0</td></tr><tr><td>2, 3, 4</td><td>$(\lambda-3)(\lambda+13)$</td><td>0</td></tr></table>`,
            say: "Bảng bốn định thức con cấp ba. Cột một, hai, ba: lambda trừ ba nhân lambda cộng năm. Cột một, hai, bốn: ba nhân lambda trừ ba. Cột một, ba, bốn: ba trừ lambda. Cột hai, ba, bốn: lambda trừ ba nhân lambda cộng mười ba. Cả bốn đều có nhân tử lambda trừ ba nên đều bằng không tại lambda bằng ba. Đây chính là ý nghĩa: lambda trừ ba là ước chung của mọi định thức cấp ba." },
          { html: R`<div class="step"><b class="n">4</b><span>$\lambda=3$: có định thức cấp 2 khác 0 (hàng 1, 2; cột 1, 4):</span></div>$$\begin{vmatrix}1&2\\2&5\end{vmatrix}=5-4=1\neq0$$<div class="box ex"><span class="lbl">Kết luận 2</span>$\lambda=3\Rightarrow\operatorname{rank}A=2$.</div>`,
            say: "Bước sáu: tại lambda bằng ba, mọi định thức cấp ba bằng không nên hạng nhỏ hơn ba. Còn phải chứng tỏ hạng ít nhất hai: lấy định thức con cấp hai từ dòng một, dòng hai, cột một, cột bốn, là một, hai, hai, năm. Bằng năm trừ bốn bằng một, khác không, và không chứa lambda. Vậy hạng bằng hai. Cách ba cho kết quả giống hai cách trước." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. Đổi cột, khử</td><td>Ch. II §2.9, Đ.lý 2.10</td><td>≈ 5 phút</td><td><b>Trình bày bài thi</b></td></tr><tr><td>2. Cột 4 làm trụ</td><td>Ch. II §2.9</td><td>≈ 5 phút</td><td>không muốn đổi cột</td></tr><tr><td>3. Định thức con</td><td>Ch. V §4.3</td><td>≈ 4 phút</td><td><b>dò</b> giá trị đặc biệt</td></tr></table>`,
            say: "Chọn cách nào? Cả ba cách đều mất khoảng bốn đến năm phút. Cách một và cách hai là khử Gauss, đúng định nghĩa hạng ở chương hai, nên là cách trình bày chính trong bài thi. Cách ba nhanh trong việc tìm ra giá trị đặc biệt của lambda, nhưng để chứng minh hạng bằng hai thì lập luận dài hơn, phải kiểm cả bốn định thức." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Quy tắc chung khi thi</span>Trình bày bằng <b>Gauss</b> (cách 1 hoặc 2). Dùng cách 3 để <b>dò nhanh</b> giá trị đặc biệt ($\lambda=3$) <b>trước</b> khi khử — biết đích rồi thì khử ít sai. Mẹo thêm: tìm $a,b$ để $D_3=aD_1+bD_2$ (ở phần sau).</div>`,
            say: "Quy tắc chung khi thi. Trình bày bài bằng khử Gauss, cách một hoặc cách hai. Dùng cách ba để dò nhanh giá trị đặc biệt của lambda trước khi khử: biết đích rồi thì khử ít bị sai. Và có một mẹo thứ ba rất nhanh, thầy sẽ chỉ ngay sau đây: tìm hai số a và b sao cho dòng ba bằng a nhân dòng một cộng b nhân dòng hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo tìm giá trị đặc biệt trong 30 giây", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo: dòng 3 không chứa $\lambda$</span>Hạng $\le2$ ⇔ $D_3=aD_1+bD_2$. Giải $a,b$ từ hai cột <b>sạch</b> (cột 1 và 4):</div>$$a+2b=1,\qquad 2a+5b=1$$`,
            say: "Mẹo nhìn nhanh. Hạng nhỏ hơn ba tương đương ba dòng phụ thuộc. Vì dòng một và dòng hai độc lập, định thức con cột một và cột bốn bằng một, nên điều đó nghĩa là dòng ba bằng a nhân dòng một cộng b nhân dòng hai. Dòng ba không chứa lambda, nên ta tìm a và b từ hai cột sạch, cột một và cột bốn. Cột một: a cộng hai b bằng một. Cột bốn: hai a cộng năm b bằng một." },
          { html: R`<div class="step"><b class="n">1</b><span>Từ phương trình đầu $a=1-2b$; thế: $2-4b+5b=1\Rightarrow b=-1$, $a=3$.</span></div><div class="callout">Vậy chỉ có thể $D_3=3D_1-D_2$.</div>`,
            say: "Giải hệ hai ẩn. Từ phương trình đầu, a bằng một trừ hai b. Thế vào phương trình thứ hai: hai trừ bốn b cộng năm b bằng một, suy ra hai cộng b bằng một, b bằng trừ một. Từ đó a bằng một cộng hai, bằng ba. Vậy nếu dòng ba là tổ hợp của dòng một và dòng hai thì chắc chắn là ba lần dòng một trừ dòng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Thế vào cột 2 và cột 3 (chứa $\lambda$):</span></div>$$\text{cột 2: }3\lambda-(-1)=10\ \Rightarrow\ \lambda=3$$$$\text{cột 3: }-3-\lambda=-6\ \Rightarrow\ \lambda=3$$`,
            say: "Bây giờ thử cột hai và cột ba, hai cột chứa lambda. Cột hai: ba nhân lambda trừ trừ một, bằng ba lambda cộng một, phải bằng mười, suy ra lambda bằng ba. Cột ba: ba nhân trừ một bằng trừ ba, rồi trừ đi lambda, được trừ ba trừ lambda, phải bằng trừ sáu, suy ra lambda bằng ba. Hai cột cho cùng một giá trị lambda bằng ba, nên đúng là có giá trị đặc biệt." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại $\lambda=3$ (15 giây)</span>$3D_1-D_2=(3-2,\ 9+1,\ -3-3,\ 6-5)=(1,10,-6,1)=D_3$ ✔ ⇒ hạng 2.</div>`,
            say: "Thử lại trong mười lăm giây. Với lambda bằng ba, dòng một là một, ba, trừ một, hai. Dòng hai là hai, trừ một, ba, năm. Ba lần dòng một trừ dòng hai: ba trừ hai bằng một; chín cộng một bằng mười; trừ ba trừ ba bằng trừ sáu; sáu trừ năm bằng một. Ra một, mười, trừ sáu, một, đúng là dòng ba. Vậy hạng bằng hai, cùng đáp số của ba cách." },
          { html: R`<div class="box ex"><span class="lbl">Vận dụng nhanh</span>$\begin{pmatrix}1&1&1\\1&m&1\\1&1&m\end{pmatrix}$: $D_2-D_1=(0,m-1,0)$, $D_3-D_1=(0,0,m-1)$ ⇒ $m\neq1$: hạng 3; $m=1$: hạng 1.</div>`,
            say: "Một ví dụ vận dụng nhanh để em luyện. Ma trận ba nhân ba, một, một, một; một, m, một; một, một, m. Hiệu đê hai trừ đê một là không, m trừ một, không. Hiệu đê ba trừ đê một là không, không, m trừ một. Nếu m khác một thì có ba trụ, hạng ba. Nếu m bằng một thì hai dòng hiệu bằng không, chỉ còn dòng một, hạng bằng một." }
        ]},
        { title: "Bẫy và quy tắc nhận diện", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Lỗi hay gặp</span><div class="step"><b class="n">1</b><span>Chia cho $-1-2\lambda$ hay $\lambda+2$ mà <b>quên</b> xét khi biểu thức bằng 0.</span></div><div class="step"><b class="n">2</b><span>Đổi cột khi giải <b>hệ</b> mà không ghi lại tên ẩn.</span></div><div class="step"><b class="n">3</b><span>Thấy <b>một</b> định thức cấp 3 bằng 0 rồi kết luận hạng $\lt3$ — sai: phải <b>cả bốn</b> bằng 0.</span></div></div>`,
            say: "Ba lỗi hay gặp. Một: chia cho một biểu thức chứa lambda, như trừ một trừ hai lambda hay lambda cộng hai, mà quên xét trường hợp biểu thức đó bằng không. Hai: đổi cột khi giải hệ phương trình mà không ghi lại đã đổi tên ẩn, chỉ đổi cột thoải mái khi tính hạng. Ba: khi dùng định thức con, thấy một định thức cấp ba bằng không rồi vội kết luận hạng nhỏ hơn ba là sai. Phải kiểm cả bốn định thức đều bằng không, hoặc dùng quan hệ giữa các dòng." },
          { html: R`<div class="box sum"><span class="lbl">Nhận ra giá trị đặc biệt</span>Giá trị đặc biệt của tham số là <b>nghiệm của ước chung</b> mọi định thức con cấp lớn nhất: ở đây các định thức đều chứa nhân tử $\lambda-3$. Hạng <b>lớn nhất</b> đạt với hầu hết $\lambda$; hạng giảm chỉ tại $\lambda=3$.</div>`,
            say: "Để nhận ra giá trị đặc biệt, em nhớ: giá trị làm hạng giảm là nghiệm chung của tất cả các định thức con cấp lớn nhất. Ở bài này cả bốn định thức đều có nhân tử lambda trừ ba, nên lambda bằng ba là giá trị duy nhất. Với hầu hết các giá trị lambda, hạng bằng ba, giá trị lớn nhất có thể, và hạng chỉ tụt xuống tại lambda bằng ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ cả dạng", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\lambda=3$: $\operatorname{rank}A=2$. &nbsp; $\lambda\neq3$: $\operatorname{rank}A=3$.</div><div class="callout">Dòng 3 $=(\lambda-3)(0,0,1,-3)$ (cột $1,4,3,2$); $\ 3D_1-D_2=D_3$ tại $\lambda=3$.</div>`,
            say: "Tổng kết. Đáp số của bài: lambda bằng ba thì hạng của A bằng hai, lambda khác ba thì hạng bằng ba. Sau khi đổi cột, dòng ba của ma trận bậc thang là lambda trừ ba nhân dòng không, không, một, trừ ba. Và ở lambda bằng ba, ba lần dòng một trừ dòng hai bằng dòng ba. Em nhớ lại ba cách và mẹo tìm a, b." },
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ cả Dạng 9</span><div class="step"><b class="n">1</b><span>Có chữ trong ma trận ⇒ Dạng 9: <b>không chia</b> cho biểu thức chứa tham số.</span></div><div class="step"><b class="n">2</b><span>Đổi cột đưa tham số về cuối; hoặc chọn <b>cột số</b> làm trụ.</span></div><div class="step"><b class="n">3</b><span>Khử tới $(0,\dots,f(\lambda),\dots)$; tách $f=0$ và $f\neq0$.</span></div><div class="step"><b class="n">4</b><span>Dò nhanh: $D_3=aD_1+bD_2$ từ cột sạch, hoặc định thức con.</span></div></div>`,
            say: "Bốn ý cần nhớ của cả dạng chín. Một: ma trận có chữ thì là dạng chín, tuyệt đối không chia cho biểu thức chứa tham số. Hai: đổi cột đưa tham số về cuối, hoặc chọn cột toàn số làm trụ. Ba: khử cho tới khi có dòng với biểu thức f của lambda, rồi tách hai trường hợp f bằng không và f khác không. Bốn: dò nhanh giá trị đặc biệt bằng cách tìm a, b từ các cột sạch, hoặc bằng định thức con. Video bài tập thêm x hai sẽ cho em luyện tiếp, và video bài hai mươi hai sẽ nhắc lại ma trận này." }
        ]}
      ]}
    ]
  };
})();
