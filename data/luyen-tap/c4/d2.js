/* Video giải bài — Chương 4, d2: Dạng 2 — ví dụ mẫu (phép quay góc φ viết dưới dạng ma trận, Bài 2) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d2"] = {
    id: "g-d2", title: "Dạng 2 — Viết ánh xạ tuyến tính dưới dạng nhân ma trận (phép quay góc φ)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 2 — Ma trận chuẩn</h3><div class="box q"><span class="lbl">Ví dụ mẫu (Bài 2)</span>Viết phép quay góc $\varphi$: $$f(x,y)=(x\cos\varphi-y\sin\varphi,\ x\sin\varphi+y\cos\varphi)$$ dưới dạng nhân ma trận.</div>`,
            say: "Chào em. Hôm nay thầy giải thật chậm một dạng bài rất hay gặp ở chương bốn: viết một ánh xạ tuyến tính dưới dạng nhân ma trận. Ví dụ mẫu là phép quay góc phi, cho bằng công thức tọa độ: f của x, y bằng x cô sin phi trừ y sin phi, phẩy, x sin phi cộng y cô sin phi. Yêu cầu: tìm một ma trận A sao cho f của x bằng A nhân x." },
          { html: R`<div class="chips"><span class="chip c1">Nguồn: $\mathbb R^2$ ⇒ $n=2$</span><span class="chip c2">Đích: $\mathbb R^2$ ⇒ $m=2$</span><span class="chip c3">$\varphi$ là hằng số</span></div><div class="callout">Mỗi tọa độ của $f(x,y)$ là biểu thức <b>bậc nhất thuần nhất</b> theo $x,y$ — không có số hạng tự do.</div>`,
            say: "Trước khi giải, thầy gạch chân ba dữ kiện. Một: không gian nguồn là R hai, nên ma trận có hai cột. Hai: không gian đích cũng là R hai, nên ma trận có hai dòng. Vậy A là ma trận hai nhân hai. Ba: góc phi là một hằng số cho trước, nên x cô sin phi trừ y sin phi vẫn là biểu thức bậc nhất theo x và y, không có số hạng tự do. Đó là dấu hiệu của ánh xạ tuyến tính." },
          { html: R`<div class="box ex"><span class="lbl">Mục tiêu</span>Tìm $A\in Mat_{\mathbb R}(2,2)$ sao cho $$f\begin{pmatrix}x\\y\end{pmatrix}=A\begin{pmatrix}x\\y\end{pmatrix}\quad\text{với mọi }x,y.$$</div>`,
            say: "Cụ thể, ta cần ma trận A cỡ hai nhân hai sao cho với mọi x, y, ma trận A nhân cột x, y cho ra đúng vectơ f của x, y. Em hãy nhớ mục tiêu này, vì bài toán hôm nay có đến ba cách làm, và thầy sẽ so sánh xem cách nào nhanh nhất khi đi thi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra dạng 2", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 2 — khi nào?</span>Cho $f$ bằng <b>công thức tọa độ</b> (hoặc mô tả hình học), yêu cầu tìm $A$ với $f(x)=Ax$: ma trận trong <b>cơ sở chính tắc</b>.</div>`,
            say: "Dạng hai nhận ra rất dễ. Đề cho ánh xạ f bằng công thức tọa độ, hoặc bằng một mô tả như quay, đối xứng, chiếu; và yêu cầu viết dưới dạng f của x bằng A nhân x. Ma trận A này chính là ma trận biểu diễn của f trong cơ sở chính tắc, ta còn gọi là ma trận chuẩn của f." },
          { html: R`<div class="box"><span class="lbl">Ba bước chung</span><div class="step"><b class="n">1</b><span>Tính $f(e_1),\dots,f(e_n)$.</span></div><div class="step"><b class="n">2</b><span>Xếp chúng làm các <b>cột</b> của $A$ (hoặc đọc <b>dòng</b>).</span></div><div class="step"><b class="n">3</b><span>Thử lại bằng một vectơ cụ thể.</span></div></div>`,
            say: "Các bước chung của dạng này. Bước một: tính ảnh của các vectơ đơn vị e một, e hai, đến e n. Bước hai: xếp các ảnh đó làm các cột của ma trận A; hoặc nếu có công thức tọa độ thì đọc luôn theo dòng. Bước ba: thử lại bằng một vectơ cụ thể xem A nhân x có bằng f của x không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: cột $j$ = $f(e_j)$</span><span class="chip c2">Cách 2: đọc theo dòng</span><span class="chip c3">Cách 3: hình học</span></div><div class="callout">⏱ Cách 2 nhanh nhất (≈ 15 giây) khi đề cho công thức tọa độ.</div>`,
            say: "Bài này giải được bằng ba cách. Cách một: cột thứ j của A là f của e j. Cách hai: đọc các hệ số của x, y theo từng dòng. Cách ba: dùng hình học và lượng giác, vì đây là phép quay. Thầy sẽ làm cả ba cách, và cuối video sẽ chỉ rõ cách nào nhanh nhất cho bài này, cũng như quy tắc chọn cách cho các bài tương tự." },
          { html: R`<div class="box"><span class="lbl">Bài liên quan</span>Bài 2 (4 ánh xạ tuyến tính của Bài 1) · Bài 3 (chứng minh $f$ tuyến tính $\iff f(x)=Ax$) · Bài 9 (đối xứng qua đường thẳng).</div>`,
            say: "Dạng hai liên quan chặt chẽ đến Bài hai, trong đó ta viết bốn ánh xạ tuyến tính của Bài một dưới dạng ma trận; Bài ba, chứng minh rằng ánh xạ tuyến tính từ K mũ n vào K mũ m luôn có dạng A nhân x; và Bài chín, ma trận của các phép đối xứng. Hiểu kỹ ví dụ phép quay này là nắm được cả nhóm bài đó." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Chương IV: ma trận và ánh xạ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.2, ví dụ b</span>Với $A\in Mat_K(m,n)$, ánh xạ $L_A:K^n\to K^m$, $L_A(x)=Ax$ là <b>tuyến tính</b> (phép nhân ma trận phân phối). Mục 2.2 và Bài 3: <b>mọi</b> ánh xạ tuyến tính $K^n\to K^m$ đều có dạng $L_A$.</div>`,
            say: "Lý thuyết thứ nhất, chương bốn, mục một chấm hai, ví dụ b. Với mỗi ma trận A cỡ m nhân n, ánh xạ L A biến x thành A nhân x là ánh xạ tuyến tính, nhờ tính phân phối của phép nhân ma trận. Điều ngược lại cũng đúng, và đó là Bài ba: mọi ánh xạ tuyến tính từ K mũ n vào K mũ m đều viết được dưới dạng A nhân x. Vì vậy câu hỏi của dạng hai luôn có đáp án." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.2, ví dụ c</span>Trong cơ sở chính tắc, ma trận biểu diễn của $f$ là $$A=\big(f(e_1)\ \cdots\ f(e_n)\big),$$ tức <b>cột thứ $j$ là $f(e_j)$</b>.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm hai, ví dụ c. Trong cơ sở chính tắc, ma trận biểu diễn của f là ma trận mà cột thứ j chính là vectơ f của e j. Lý do rất đơn giản: tọa độ của một vectơ trong cơ sở chính tắc chính là các thành phần của nó, nên không cần đổi tọa độ gì cả. Ta chỉ việc xếp các ảnh f của e j cạnh nhau thành các cột." },
          { html: R`<div class="box pf"><span class="lbl">Ch. II — nhân ma trận với cột</span>$$A\begin{pmatrix}x_1\\x_2\end{pmatrix}=x_1\cdot(\text{cột }1)+x_2\cdot(\text{cột }2).$$ Dòng $i$ của $A$ nhân với cột $X$ cho <b>tọa độ thứ $i$</b>: $(AX)_i=a_{i1}x_1+a_{i2}x_2$.</div>`,
            say: "Lý thuyết thứ ba, từ chương hai: nhân ma trận với một cột bằng tổ hợp tuyến tính các cột của ma trận, với hệ số là các tọa độ của cột kia. Đồng thời, tọa độ thứ i của tích A nhân X bằng dòng thứ i của A nhân với X, tức là a i một nhân x một cộng a i hai nhân x hai. Hai cách đọc này chính là cơ sở của Cách một và Cách hai." },
          { html: R`<div class="box ex"><span class="lbl">Lượng giác lớp 10–11 (cho Cách 3)</span>Điểm ở góc $\theta$ trên đường tròn đơn vị là $(\cos\theta,\sin\theta)$. Cung hơn kém $90^\circ$: $\cos(\varphi+90^\circ)=-\sin\varphi$, $\sin(\varphi+90^\circ)=\cos\varphi$.</div>`,
            say: "Lý thuyết thứ tư dành cho Cách ba, lấy từ lượng giác lớp mười và mười một. Điểm nằm trên đường tròn đơn vị, ở góc theta so với trục hoành, có tọa độ cô sin theta, sin theta. Và với hai góc hơn kém chín mươi độ thì: cô sin của phi cộng chín mươi độ bằng trừ sin phi, sin của phi cộng chín mươi độ bằng cô sin phi." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Cột j là f(e_j)", title: "Tính ảnh của e₁, e₂ rồi xếp thành cột (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $f(1,0)$ và $f(0,1)$, rồi xếp thành hai cột để được $A$.</div>`,
            say: "Bây giờ đến Cách một. Em hãy dừng video lại, tự tính f của một, không và f của không, một từ công thức đề bài, sau đó xếp hai kết quả thành hai cột của ma trận A. Khi nào làm xong hoặc bí thì bấm tiếp, thầy sẽ làm từng bước cùng em.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>Cơ sở chính tắc của $\mathbb R^2$: $e_1=(1,0)$, $e_2=(0,1)$.</span></div><div class="callout">Ta cần $f(e_1)$ và $f(e_2)$ — hai vectơ của $\mathbb R^2$.</div>`,
            say: "Bước một. Cơ sở chính tắc của R hai gồm hai vectơ: e một bằng một, không và e hai bằng không, một. Vì ma trận A có hai cột nên ta cần đúng hai vectơ: f của e một và f của e hai. Mỗi vectơ ảnh nằm trong R hai, tức là có hai thành phần." },
          { html: R`<div class="step"><b class="n">B2</b><span>$f(e_1)$: thay $x=1,\ y=0$.</span></div>$$x\cos\varphi-y\sin\varphi=1\cdot\cos\varphi-0\cdot\sin\varphi=\cos\varphi$$`,
            say: "Bước hai: tính f của e một, nghĩa là thay x bằng một và y bằng không. Thành phần thứ nhất là x cô sin phi trừ y sin phi, bằng một nhân cô sin phi trừ không nhân sin phi, kết quả là cô sin phi." },
          { html: R`<div class="step"><b class="n">B3</b><span>Thành phần thứ hai của $f(e_1)$.</span></div>$$x\sin\varphi+y\cos\varphi=1\cdot\sin\varphi+0\cdot\cos\varphi=\sin\varphi$$<div class="ans-line">$f(e_1)=(\cos\varphi,\ \sin\varphi)$</div>`,
            say: "Thành phần thứ hai là x sin phi cộng y cô sin phi, bằng một nhân sin phi cộng không nhân cô sin phi, kết quả là sin phi. Vậy f của e một bằng cô sin phi, sin phi. Điều này hợp lý: vectơ đơn vị dọc trục hoành quay đi góc phi thì nằm trên đường tròn đơn vị, đúng tại điểm cô sin phi, sin phi." },
          { html: R`<div class="step"><b class="n">B4</b><span>$f(e_2)$: thay $x=0,\ y=1$.</span></div>$$\text{thành phần 1: }0\cdot\cos\varphi-1\cdot\sin\varphi=-\sin\varphi$$$$\text{thành phần 2: }0\cdot\sin\varphi+1\cdot\cos\varphi=\cos\varphi$$`,
            say: "Bước bốn: tính f của e hai, thay x bằng không, y bằng một. Thành phần thứ nhất: không nhân cô sin phi trừ một nhân sin phi, bằng trừ sin phi. Thành phần thứ hai: không nhân sin phi cộng một nhân cô sin phi, bằng cô sin phi. Chú ý dấu trừ: nó đi cùng sin phi, ở thành phần thứ nhất." },
          { html: R`<div class="ans-line">$f(e_2)=(-\sin\varphi,\ \cos\varphi)$</div><div class="callout">Hai ảnh đều là vectơ của $\mathbb R^2$: viết mỗi ảnh thành một <b>cột</b>.</div>`,
            say: "Vậy f của e hai bằng trừ sin phi, cô sin phi. Ta đã có đủ hai ảnh. Bây giờ em nhớ quy tắc của mục hai chấm hai: mỗi vectơ ảnh được viết thành một cột, chứ không phải một dòng. Đây là chỗ nhiều bạn nhầm nhất, và nhầm sẽ ra ma trận chuyển vị." },
          { html: R`<div class="step"><b class="n">B5</b><span>Xếp $f(e_1)$ làm cột 1, $f(e_2)$ làm cột 2.</span></div>$$A=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$$`,
            say: "Bước năm: xếp f của e một làm cột thứ nhất, f của e hai làm cột thứ hai. Ta được ma trận A: dòng một là cô sin phi, trừ sin phi; dòng hai là sin phi, cô sin phi. Đây chính là ma trận quay góc phi mà em sẽ gặp rất nhiều lần." },
          { html: R`<div class="ans-line">$f\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$</div>`,
            say: "Kết luận của Cách một: f của x, y bằng ma trận A nhân cột x, y. Lý do là mục hai chấm hai của chương bốn cho biết: trong cơ sở chính tắc, f của x chính bằng ma trận biểu diễn nhân với x." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại với $\varphi=90^\circ$, $(x,y)=(2,3)$</span>Công thức đề: $(2\cdot0-3\cdot1,\ 2\cdot1+3\cdot0)=(-3,2)$.<br>Ma trận: $\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}2\\3\end{pmatrix}=\begin{pmatrix}-3\\2\end{pmatrix}$ ✔</div>`,
            say: "Thử lại, bước ba của dạng bài. Chọn phi bằng chín mươi độ, khi đó cô sin phi bằng không và sin phi bằng một. Với x, y bằng hai, ba, công thức đề cho: hai nhân không trừ ba nhân một bằng trừ ba, và hai nhân một cộng ba nhân không bằng hai. Ma trận không, trừ một, một, không nhân cột hai, ba cũng cho trừ ba, hai. Hai kết quả trùng nhau, vậy ma trận đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đọc theo dòng", title: "Đọc hệ số của x, y ở từng tọa độ (≈ 15 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chỉ nhìn công thức $f(x,y)$, viết ngay ma trận $A$ mà không tính $f(e_1),f(e_2)$.</div>`,
            say: "Cách hai: đọc theo dòng. Em hãy dừng video lại, nhìn công thức của f và thử viết ngay ma trận A mà không cần tính f của e một, f của e hai. Gợi ý: nhớ rằng tọa độ thứ i của A nhân X là dòng thứ i của A nhân với X.", wait: 60 },
          { html: R`<div class="box thm"><span class="lbl">Nguyên tắc</span>Dòng $i$ của $A$ = các hệ số của $x$ và $y$ trong tọa độ thứ $i$ của $f(x,y)$, vì $(AX)_i=a_{i1}x+a_{i2}y$.</div>`,
            say: "Nguyên tắc: tọa độ thứ i của A nhân X bằng a i một nhân x cộng a i hai nhân y. So với công thức của f, ta thấy a i một chính là hệ số của x và a i hai chính là hệ số của y trong tọa độ thứ i. Vậy dòng thứ i của A là các hệ số của x và y trong tọa độ thứ i." },
          { html: R`<div class="step"><b class="n">B1</b><span>Tọa độ thứ nhất: $x\cos\varphi-y\sin\varphi$.</span></div><div class="callout">hệ số của $x$: $\cos\varphi$ · hệ số của $y$: $-\sin\varphi$<br>⇒ dòng 1 $=(\cos\varphi,\ -\sin\varphi)$</div>`,
            say: "Bước một. Tọa độ thứ nhất của f là x cô sin phi trừ y sin phi. Hệ số của x là cô sin phi. Hệ số của y là trừ sin phi, nhớ lấy luôn dấu trừ đứng trước. Vậy dòng thứ nhất của A là cô sin phi, trừ sin phi." },
          { html: R`<div class="step"><b class="n">B2</b><span>Tọa độ thứ hai: $x\sin\varphi+y\cos\varphi$.</span></div><div class="callout">hệ số của $x$: $\sin\varphi$ · hệ số của $y$: $\cos\varphi$<br>⇒ dòng 2 $=(\sin\varphi,\ \cos\varphi)$</div>`,
            say: "Bước hai. Tọa độ thứ hai của f là x sin phi cộng y cô sin phi. Hệ số của x là sin phi, hệ số của y là cô sin phi. Vậy dòng thứ hai của A là sin phi, cô sin phi." },
          { html: R`$$A=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$$<div class="ans-line">Trùng với Cách 1 ✔ — chỉ mất vài giây.</div>`,
            say: "Ghép hai dòng lại, ta được đúng ma trận A của Cách một, nhưng chỉ mất vài giây và không phải thay số. Đó là lý do khi đề cho sẵn công thức tọa độ, Cách hai là cách nhanh nhất." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại ngay</span>Dòng 1 nhân cột $(x,y)$: $\cos\varphi\cdot x+(-\sin\varphi)\cdot y=x\cos\varphi-y\sin\varphi$ ✔<br>Dòng 2: $\sin\varphi\cdot x+\cos\varphi\cdot y$ ✔</div>`,
            say: "Thử lại: nhân dòng một của A với cột x, y ta được cô sin phi nhân x cộng trừ sin phi nhân y, đúng bằng tọa độ thứ nhất của đề. Nhân dòng hai, ta được sin phi nhân x cộng cô sin phi nhân y, đúng bằng tọa độ thứ hai. Phép thử này chỉ là đọc ngược lại bước vừa làm." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hình học", title: "Quay hai vectơ đơn vị bằng lượng giác (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Không dùng công thức của đề: chỉ dùng ý “quay góc $\varphi$” để tìm $f(e_1)$, $f(e_2)$.</div>`,
            say: "Cách ba rất hữu ích khi đề chỉ mô tả bằng lời, chẳng hạn quay góc phi quanh gốc tọa độ mà không cho công thức. Em hãy dừng video, thử nghĩ xem vectơ e một và e hai nằm ở đâu sau khi quay góc phi, dùng đường tròn đơn vị.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$e_1=(1,0)$ nằm trên trục $Ox$, độ dài 1. Quay góc $\varphi$ ⇒ điểm trên đường tròn đơn vị ở góc $\varphi$.</span></div>$$f(e_1)=(\cos\varphi,\ \sin\varphi)$$`,
            say: "Bước một. Vectơ e một bằng một, không nằm trên trục hoành và có độ dài một. Quay nó góc phi quanh gốc, độ dài vẫn bằng một, nên ảnh nằm trên đường tròn đơn vị, ở góc phi so với trục hoành. Theo định nghĩa cô sin và sin, tọa độ của điểm đó là cô sin phi, sin phi." },
          { html: R`<div class="step"><b class="n">B2</b><span>$e_2$ chính là $e_1$ quay thêm $90^\circ$. Nên $f(e_2)$ là điểm ở góc $\varphi+90^\circ$.</span></div>$$f(e_2)=(\cos(\varphi+90^\circ),\ \sin(\varphi+90^\circ))$$`,
            say: "Bước hai. Vectơ e hai bằng không, một chính là e một quay chín mươi độ. Phép quay giữ nguyên góc giữa các vectơ, nên ảnh của e hai nằm ở góc phi cộng chín mươi độ trên đường tròn đơn vị. Tọa độ của nó là cô sin của phi cộng chín mươi độ, sin của phi cộng chín mươi độ." },
          { html: R`<div class="step"><b class="n">B3</b><span>Dùng $\cos(\varphi+90^\circ)=-\sin\varphi$, $\sin(\varphi+90^\circ)=\cos\varphi$.</span></div><div class="ans-line">$f(e_2)=(-\sin\varphi,\ \cos\varphi)$</div>`,
            say: "Bước ba: dùng công thức cung hơn kém chín mươi độ. Cô sin của phi cộng chín mươi độ bằng trừ sin phi, và sin của phi cộng chín mươi độ bằng cô sin phi. Vậy f của e hai bằng trừ sin phi, cô sin phi, giống hệt kết quả ở Cách một." },
          { html: R`<div class="step"><b class="n">B4</b><span>Xếp thành hai cột:</span></div>$$A=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$$`,
            say: "Xếp f của e một và f của e hai thành hai cột, ta lại được ma trận quay quen thuộc. Như vậy cả ba cách cho cùng một đáp số, và Cách ba cho em hiểu vì sao ma trận quay có dạng này, chứ không phải học thuộc." },
          { html: R`<div class="callout">💡 Cột 2 là cột 1 xoay $90^\circ$: $(a,b)\to(-b,a)$. Từ $(\cos\varphi,\sin\varphi)$ ra ngay $(-\sin\varphi,\cos\varphi)$.</div>`,
            say: "Một mẹo nhỏ: cột hai luôn là cột một xoay chín mươi độ, tức đổi vectơ a, b thành trừ b, a. Từ cô sin phi, sin phi ta suy ra ngay trừ sin phi, cô sin phi. Nhờ mẹo này em chỉ cần nhớ cột một của ma trận quay." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Cột $=f(e_j)$</td><td>Ch. IV §2.2</td><td>≈ 1 phút</td><td>Mô tả bằng lời, hoặc công thức phức tạp</td></tr><tr><td>2. Đọc dòng</td><td>Ch. IV §1.2, Ch. II</td><td>≈ 15 giây</td><td>Có công thức tọa độ</td></tr><tr><td>3. Hình học</td><td>Lớp 10–11</td><td>≈ 1 phút</td><td>Chỉ mô tả quay, đối xứng, chiếu</td></tr></table>`,
            say: "Bảng so sánh. Cách một: dùng mục hai chấm hai của chương bốn, khoảng một phút, dùng khi đề mô tả bằng lời hoặc công thức khó đọc. Cách hai: dùng ví dụ một chấm hai và phép nhân ma trận ở chương hai, khoảng mười lăm giây, dùng khi có công thức tọa độ. Cách ba: dùng lượng giác lớp mười, mười một, khoảng một phút, dùng khi đề chỉ nói quay, đối xứng hay chiếu." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề đã cho <b>công thức tọa độ</b> ⇒ <b>Cách 2</b> (đọc theo dòng). Ghi thêm một dòng thử $A(1,0)^T=f(1,0)$ (Cách 1) cho chắc.</div>`,
            say: "Kết luận cho bài này: đề đã cho sẵn công thức tọa độ, nên Cách hai là nhanh nhất. Khi trình bày trong bài thi, em viết ma trận bằng cách đọc dòng, rồi ghi thêm một dòng kiểm tra bằng Cách một: A nhân vectơ một, không bằng cột một, đúng bằng f của một, không. Như vậy vừa nhanh vừa chắc." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Có công thức tọa độ ⇒ đọc <b>dòng</b>.<br>② Chỉ có mô tả bằng lời ⇒ tìm ảnh của $e_1,e_2$, xếp <b>cột</b>.<br>③ Nhiều phép biến đổi nối tiếp ⇒ nhân các ma trận (Ch. IV §2.3).</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: có công thức tọa độ thì đọc theo dòng. Hai: chỉ có mô tả bằng lời thì tìm ảnh của e một, e hai rồi xếp thành cột. Ba: nếu phép biến đổi là hợp của nhiều phép nối tiếp, ví dụ quay rồi đối xứng, thì nhân các ma trận lại theo mục hai chấm ba. Ba quy tắc này bao trùm gần như mọi bài dạng hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại trong 10 giây</span>$A\begin{pmatrix}1\\0\end{pmatrix}$ chính là <b>cột 1</b> của $A$ — phải bằng $f(1,0)$. Tương tự $A\begin{pmatrix}0\\1\end{pmatrix}$ là cột 2.</div>`,
            say: "Mẹo thử lại nhanh nhất: A nhân cột một, không chính là cột thứ nhất của A, nên nó phải bằng f của một, không. Tương tự A nhân cột không, một là cột thứ hai và phải bằng f của không, một. Em chỉ cần thay hai vectơ đơn vị vào công thức đề, mất khoảng mười giây." },
          { html: R`<div class="box"><span class="lbl">Kiểm tra bằng tính chất</span>$\det A=\cos^2\varphi+\sin^2\varphi=1$ (phép quay giữ diện tích).<br>Trường hợp đặc biệt: $\varphi=0\Rightarrow I$; $\varphi=90^\circ\Rightarrow\begin{pmatrix}0&-1\\1&0\end{pmatrix}$; $\varphi=180^\circ\Rightarrow-I$.</div>`,
            say: "Một cách kiểm tra khác: định thức của ma trận quay bằng cô sin bình phương phi cộng sin bình phương phi, tức bằng một. Ngoài ra thử các góc đặc biệt: phi bằng không cho ma trận đơn vị; phi bằng chín mươi độ cho ma trận không, trừ một, một, không; phi bằng một trăm tám mươi độ cho trừ ma trận đơn vị. Nếu kết quả của em không khớp các trường hợp này thì đã sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — xếp dòng thay vì cột</span>Nếu xếp $f(e_1)$, $f(e_2)$ thành <b>dòng</b> thì được $\,{}^tA=\begin{pmatrix}\cos\varphi&\sin\varphi\\-\sin\varphi&\cos\varphi\end{pmatrix}$: đó là quay góc $-\varphi$, <b>sai chiều</b>.</div>`,
            say: "Bẫy thứ nhất, và là bẫy phổ biến nhất: xếp f của e một, f của e hai thành dòng thay vì cột. Khi đó em được ma trận chuyển vị của A, tức là phép quay góc trừ phi, quay ngược chiều. Dấu hiệu nhận ra: dấu trừ nằm sai vị trí. Luôn nhớ: ảnh của vectơ cơ sở xếp thành cột." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — đọc nhầm dấu</span>“$-y\sin\varphi$”: dấu trừ thuộc hệ số của $y$, nên $a_{12}=-\sin\varphi$. Và $\varphi$ là <b>hằng số</b>, không phải biến ⇒ $f$ vẫn tuyến tính.</div>`,
            say: "Bẫy thứ hai: đọc nhầm dấu. Trong biểu thức x cô sin phi trừ y sin phi, dấu trừ thuộc về hệ số của y, nên phần tử dòng một cột hai là trừ sin phi. Và đừng lo vì có cô sin, sin trong công thức: phi là một hằng số cho trước, nên các hệ số cô sin phi, sin phi chỉ là các số, ánh xạ vẫn tuyến tính." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ dạng 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>$f(x)=Ax$ với <b>cột $j$ của $A$ là $f(e_j)$</b> (Ch. IV §2.2).</li><li>Có công thức tọa độ: <b>dòng $i$ = hệ số</b> của $x_1,\dots,x_n$ trong tọa độ thứ $i$.</li><li>Ma trận quay: $\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$, $\det=1$.</li></ul></div>`,
            say: "Tóm tắt dạng hai. Một: f của x bằng A nhân x, trong đó cột thứ j của A là f của e j. Hai: nếu đề cho công thức tọa độ, đọc ngay dòng thứ i của A là các hệ số của x một đến x n trong tọa độ thứ i. Ba: ma trận quay góc phi có cô sin phi, trừ sin phi ở dòng một, sin phi, cô sin phi ở dòng hai, và định thức bằng một." },
          { html: R`<div class="callout">🎯 Đề thi: viết <b>Cách 2</b> làm bài chính, thêm một dòng thử $A(1,0)^T=f(1,0)$. Luôn kiểm cỡ ma trận: $(\dim\text{ đích})\times(\dim\text{ nguồn})$.</div>`,
            say: "Chiến lược cho đề thi: dùng Cách hai làm lời giải chính, thêm một dòng thử bằng vectơ đơn vị. Luôn kiểm tra cỡ ma trận: số dòng bằng số chiều của không gian đích, số cột bằng số chiều của không gian nguồn. Chúc em làm bài tốt, hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
