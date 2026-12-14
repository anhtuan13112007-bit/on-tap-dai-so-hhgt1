/* Video giải bài — Chương 2, e16: Bài 16 — Giáo trình ((I-A)^{-1} khi A^k = O) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e16"] = {
    id: "g-e16", title: "Bài 16 — chứng minh (I − A) khả nghịch khi A mũ k bằng O (tổng cấp số nhân ma trận)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 16 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A$ là ma trận vuông. Giả sử tồn tại số nguyên dương $k$ sao cho $A^k=O$. Chứng minh $$(I-A)^{-1}=I+A+\cdots+A^{k-1}.$$</div>`,
            say: "Chào em. Đây là video của bài mười sáu, chương hai, trong giáo trình. Cho A là ma trận vuông, giả sử có số nguyên dương k sao cho A mũ k bằng ma trận không. Hãy chứng minh rằng ma trận ngược của I trừ A bằng I cộng A cộng cho đến A mũ k trừ một. Đây là bài chứng minh mà đáp án đã được cho sẵn trong đề, nên việc của ta là kiểm tra đúng định nghĩa ma trận ngược." },
          { html: R`<div class="chips"><span class="chip c1">$A$ vuông, $A^k=O$</span><span class="chip c2">Công thức cho sẵn: $S=I+A+\cdots+A^{k-1}$</span><span class="chip c3">Chứng minh $(I-A)^{-1}=S$</span></div><div class="callout">Đề đã <b>cho sẵn ma trận ngược</b> $S$. Việc cần làm: chứng tỏ $(I-A)S=S(I-A)=I$ theo định nghĩa. Không phải đi tìm $S$.</div>`,
            say: "Thầy gạch chân ba chỗ. Một, A là ma trận vuông và A mũ k bằng ma trận không: ta gọi đó là ma trận lũy linh. Hai, đề đã cho sẵn công thức của ma trận ngược, là tổng S gồm k số hạng từ A mũ không, tức I, đến A mũ k trừ một. Ba, ta phải chứng minh S chính là ma trận ngược của I trừ A. Vì đáp án cho sẵn nên ta không cần tìm, chỉ cần nhân kiểm tra theo định nghĩa." },
          { html: R`<div class="box ex"><span class="lbl">Thử một ví dụ nhỏ</span>$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $A^2=O$ ($k=2$): $I-A=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$, $\ S=I+A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.<br>$(I-A)S=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ ✔</div>`,
            say: "Thử trước với một ví dụ nhỏ cho có niềm tin. Lấy A là không, một, không, không. A bình phương bằng ma trận không, nên k bằng hai. I trừ A là một, trừ một, không, một. Tổng S bằng I cộng A, là một, một, không, một. Nhân hai ma trận: dòng một nhân cột một bằng một; dòng một nhân cột hai là một nhân một cộng trừ một nhân một, bằng không; dòng hai là không, một. Tích bằng đơn vị, công thức đúng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 và một hướng duy nhất", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 5: ma trận ngược bằng định nghĩa</span><span class="chip c2">Đa thức ma trận</span><span class="chip c3">Dạng $A\cdot(\dots)=I$</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng năm, ma trận ngược, làm bằng định nghĩa, và có yếu tố đa thức ma trận vì S là một đa thức theo A. Cách làm của dạng này là đưa về dạng A nhân một ma trận bằng đơn vị, ở cả hai thứ tự, như định nghĩa mục hai chấm bốn. Ở đây thay A bằng I trừ A, và ma trận cần tìm là S đã cho sẵn." },
          { html: R`<div class="box warn"><span class="lbl">Nói thẳng: bài này chỉ có MỘT hướng hợp lý</span>Đề cho sẵn $S$ ⇒ chỉ có cách <b>nhân ra và kiểm bằng $I$</b>. Gauss–Jordan không dùng được ($A$ tổng quát, không có số). Cũng không có cách “nhanh hơn”.</div>`,
            say: "Thầy nói thẳng điều này để em đỡ mất công tìm. Bài này chỉ có một hướng giải hợp lý: nhân I trừ A với S và kiểm bằng ma trận đơn vị ở cả hai thứ tự. Em không dùng được phương pháp Gauss Jordan vì A là ma trận tổng quát, không có số cụ thể. Em có thể chứng minh định thức của I trừ A khác không, nhưng như thế không cho ra công thức ma trận ngược, mà đề lại đòi công thức. Nên không có cách nào nhanh hơn." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: viết khai triển (có dấu ba chấm)</span><span class="chip c2">Cách 2: ký hiệu tổng $\sum$</span></div><div class="callout">Hai “cách” khác nhau ở <b>cách trình bày</b>, cùng một ý: các số hạng “lồng nhau” triệt tiêu, còn $I-A^k=I$.</div>`,
            say: "Vậy khác nhau giữa hai cách chỉ là cách trình bày. Cách một, viết khai triển với dấu ba chấm, dễ nhìn, dễ thấy các số hạng triệt tiêu. Cách hai, dùng ký hiệu tổng sigma và đổi chỉ số, chặt chẽ hơn, hợp khi chứng minh cho k bất kỳ. Cả hai cùng một ý tưởng: giống tổng cấp số nhân, các số hạng ở giữa triệt tiêu, chỉ còn I trừ A mũ k, và A mũ k bằng không. Thầy trình bày cả hai và so sánh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Định nghĩa ma trận ngược, lũy thừa, phân phối, hằng đẳng thức", scenes: [
        { title: "Nhắc lại các công cụ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — định nghĩa</span>$X$ là ma trận ngược của $M$ khi $$MX=XM=I$$ Phải kiểm cả <b>hai</b> thứ tự (vì phép nhân ma trận không giao hoán).</div>`,
            say: "Công cụ thứ nhất, chương hai, mục hai chấm bốn, định nghĩa ma trận ngược. X là ma trận ngược của M khi M nhân X bằng X nhân M bằng ma trận đơn vị. Vì phép nhân ma trận nói chung không giao hoán, nên theo đúng định nghĩa ta phải kiểm cả hai thứ tự. Ở bài này, M là I trừ A và X là tổng S. Ta sẽ kiểm cả hai thứ tự, và còn chỉ ra vì sao hai thứ tự cho cùng một phép tính." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — tính chất phép nhân</span>Phân phối: $(M+N)P=MP+NP$, $\ P(M+N)=PM+PN$.<br>Đơn vị: $IM=MI=M$.<br>Lũy thừa: $A^0=I$, $\ A\cdot A^m=A^m\cdot A=A^{m+1}$.</div>`,
            say: "Công cụ thứ hai, tính chất của phép nhân ở mục hai chấm ba. Phép nhân phân phối đối với phép cộng, cả bên trái lần bên phải. Nhân với ma trận đơn vị không đổi gì. Và với lũy thừa, ta quy ước A mũ không bằng ma trận đơn vị I, rồi A nhân A mũ m bằng A mũ m cộng một, bằng A mũ m nhân A. Chú ý quy ước A mũ không bằng I chứ không bằng số một." },
          { html: R`<div class="box thm"><span class="lbl">Hằng đẳng thức (lớp 11)</span>$$(1-q)(1+q+\cdots+q^{k-1})=1-q^k$$ Đúng với ma trận $A$ thay cho $q$ vì các lũy thừa của <b>cùng một</b> ma trận giao hoán với nhau.</div>`,
            say: "Công cụ thứ ba là hằng đẳng thức của lớp mười một, tổng cấp số nhân: một trừ q, nhân, trong ngoặc, một cộng q cộng đến q mũ k trừ một, bằng một trừ q mũ k. Với ma trận, hằng đẳng thức vẫn đúng khi thay q bằng A, vì các lũy thừa của cùng một ma trận A giao hoán với nhau. Đây chính là gợi ý của bài. Nếu thay bằng hai ma trận khác nhau thì tính giao hoán mất và hằng đẳng thức có thể sai." },
          { html: R`<div class="box def"><span class="lbl">Ma trận lũy linh</span>$A^k=O$ với $k$ nguyên dương: $A$ có thể <b>khác</b> $O$ (ví dụ $\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=O$). Khi đó $I-A$ luôn khả nghịch.</div>`,
            say: "Công cụ thứ tư, chú ý về giả thiết. A mũ k bằng ma trận không không có nghĩa A bằng ma trận không. Ví dụ, A là không, một, không, không có bình phương bằng không nhưng A khác không. Ta gọi những ma trận như vậy là ma trận lũy linh, một khái niệm quen thuộc từ dạng ba, ước của không. Bài này nói rằng với ma trận lũy linh, I trừ A luôn khả nghịch, và cho luôn công thức ma trận ngược." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Viết khai triển", title: "Nhân ra, các số hạng lồng nhau triệt tiêu (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $S=I+A+\cdots+A^{k-1}$. Tính $(I-A)S$ bằng cách nhân phân phối rồi rút gọn. Thử trước với $k=3$.</div>`,
            say: "Cách một, viết khai triển. Em hãy dừng video và thử làm theo cách này trước. Đặt S bằng I cộng A cộng cho đến A mũ k trừ một. Nhân I trừ A với S bằng phép nhân phân phối rồi rút gọn. Nếu thấy khó, thử trước với k bằng ba, S bằng I cộng A cộng A bình phương. Để ý các số hạng nào triệt tiêu. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $S=I+A+A^2+\cdots+A^{k-1}$ ($k$ số hạng).</span></div><div class="callout">Cần chứng minh: $(I-A)S=I$ và $S(I-A)=I$.</div>`,
            say: "Bước một, đặt tên. S bằng I cộng A cộng A bình phương cộng cho đến A mũ k trừ một, tổng cộng k số hạng, từ A mũ không đến A mũ k trừ một. Mục tiêu theo định nghĩa: chứng minh hai đẳng thức, I trừ A nhân S bằng I, và S nhân I trừ A bằng I. Ta làm đẳng thức thứ nhất trước." },
          { html: R`<div class="step"><b class="n">2</b><span>Làm mẫu $k=3$: phân phối $I-A$ vào từng số hạng.</span></div>$$(I-A)(I+A+A^2)=I(I+A+A^2)-A(I+A+A^2)$$`,
            say: "Bước hai, làm mẫu với k bằng ba cho dễ thấy. I trừ A nhân, trong ngoặc, I cộng A cộng A bình phương. Dùng tính chất phân phối: bằng I nhân tổng, trừ A nhân tổng. Hai nhóm này sẽ cho ta hai tổng gần giống nhau, chỉ lệch nhau một bậc." },
          { html: R`$$=(I+A+A^2)-(A+A^2+A^3)$$<div class="callout">$I\cdot M=M$ và $A\cdot A^m=A^{m+1}$ (Ch. II §2.3).</div>`,
            say: "Tính từng nhóm. I nhân tổng bằng chính tổng, I cộng A cộng A bình phương, vì nhân với đơn vị không đổi. A nhân tổng: A nhân I bằng A, A nhân A bằng A bình phương, A nhân A bình phương bằng A mũ ba. Vậy ta được tổng thứ nhất trừ tổng thứ hai, tổng thứ hai là A cộng A bình phương cộng A mũ ba. Hai tổng này giống nhau ở A và A bình phương." },
          { html: R`$$=I+\underbrace{A+A^2}_{\text{triệt tiêu}}-\underbrace{(A+A^2)}_{}-A^3=I-A^3$$`,
            say: "Rút gọn. Ở tổng thứ nhất có A và A bình phương, tổng thứ hai cũng có A và A bình phương, mang dấu trừ. Chúng triệt tiêu nhau. Chỉ còn I ở tổng thứ nhất và trừ A mũ ba ở tổng thứ hai. Vậy I trừ A nhân S bằng I trừ A mũ ba. Quy luật này, các số hạng ở giữa triệt tiêu, y hệt như tổng cấp số nhân thông thường." },
          { html: R`<div class="step"><b class="n">3</b><span>Tổng quát: hai tổng lệch nhau một bậc.</span></div>$$(I-A)S=(I+A+\cdots+A^{k-1})-(A+A^2+\cdots+A^{k})$$`,
            say: "Bước ba, làm cho k bất kỳ. Phân phối I trừ A vào S: I nhân S là chính S, gồm I cộng A cho đến A mũ k trừ một. A nhân S là A cộng A bình phương cho đến A mũ k, vì mỗi số hạng được nhân thêm một A. Vậy I trừ A nhân S bằng tổng đầu trừ tổng sau. Hai tổng này đều có các số hạng từ A đến A mũ k trừ một." },
          { html: R`$$(I-A)S=I-A^k$$<div class="callout">Các số hạng $A,A^2,\dots,A^{k-1}$ có mặt ở cả hai tổng ⇒ triệt tiêu; còn $I$ và $-A^k$.</div>`,
            say: "Các số hạng A, A bình phương, cho đến A mũ k trừ một xuất hiện ở cả hai tổng, nên triệt tiêu nhau. Chỉ còn lại I, số hạng đầu của tổng thứ nhất, và trừ A mũ k, số hạng cuối của tổng thứ hai. Vậy I trừ A nhân S bằng I trừ A mũ k. Đây là phiên bản ma trận của một trừ q mũ k." },
          { html: R`<div class="step"><b class="n">4</b><span>Dùng giả thiết $A^k=O$:</span></div>$$(I-A)S=I-O=I$$`,
            say: "Bước bốn, dùng giả thiết của đề. A mũ k bằng ma trận không. Do đó I trừ A mũ k bằng I trừ O, bằng I. Vậy I trừ A nhân S bằng đơn vị. Đây là chỗ duy nhất dùng giả thiết A mũ k bằng không. Nếu không có giả thiết này, I trừ A mũ k không bằng I và công thức sai. Đẳng thức thứ nhất đã xong." },
          { html: R`<div class="step"><b class="n">5</b><span>Thứ tự ngược lại: $S(I-A)=S\cdot I-S\cdot A$</span></div>$$S(I-A)=(I+A+\cdots+A^{k-1})-(A+A^2+\cdots+A^{k})=I-A^k=I$$`,
            say: "Bước năm, thứ tự ngược lại, S nhân I trừ A. Phân phối: S nhân I bằng S, và S nhân A bằng A cộng A bình phương cho đến A mũ k, vì A mũ m nhân A bằng A mũ m cộng một. Ra đúng hai tổng như lúc nãy, nên triệt tiêu giống hệt, được I trừ A mũ k, bằng I. Đẳng thức thứ hai xong. Em thấy hai thứ tự cho cùng một phép tính, vì S là đa thức của A nên giao hoán được với A." },
          { html: R`<div class="step"><b class="n">6</b><span>Kết luận theo định nghĩa (Ch. II §2.4):</span></div>$$(I-A)S=S(I-A)=I\ \Rightarrow\ (I-A)^{-1}=S=I+A+\cdots+A^{k-1}$$`,
            say: "Bước sáu, kết luận. Ta có I trừ A nhân S bằng S nhân I trừ A bằng I. Theo định nghĩa mục hai chấm bốn, I trừ A khả nghịch và ma trận ngược của nó chính là S, bằng I cộng A cộng cho đến A mũ k trừ một. Điều phải chứng minh." },
          { html: R`<div class="box ex"><span class="lbl">Kiểm số $k=3$</span>$A=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$: $A^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$, $A^3=O$.<br>$S=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$, $\ I-A=\begin{pmatrix}1&-1&0\\0&1&-1\\0&0&1\end{pmatrix}$.</div>`,
            say: "Kiểm bằng một ví dụ số cấp ba. Lấy A là ma trận có số một ở ngay trên đường chéo: không, một, không; không, không, một; không, không, không. A bình phương chỉ còn một số một ở góc trên bên phải, A mũ ba bằng ma trận không, nên k bằng ba. Cộng I, A, A bình phương được S là một, một, một; không, một, một; không, không, một. Còn I trừ A là một, trừ một, không; không, một, trừ một; không, không, một." },
          { html: R`<div class="callout">Dòng 1 của $I-A$ là $(1,-1,0)$ nhân các cột của $S$: cột 1 $(1,0,0)$ ⇒ $1$; cột 2 $(1,1,0)$ ⇒ $1-1=0$; cột 3 $(1,1,1)$ ⇒ $1-1+0=0$. Dòng 1 của tích là $(1,0,0)$ ✔ — các dòng còn lại tương tự, tích $=I$.</div>`,
            say: "Nhân kiểm tra dòng một. Dòng một của I trừ A là một, trừ một, không. Nhân cột một của S là một, không, không, được một. Nhân cột hai là một, một, không, được một trừ một, bằng không. Nhân cột ba là một, một, một, được một trừ một cộng không, bằng không. Dòng một của tích là một, không, không, đúng như ma trận đơn vị. Hai dòng còn lại làm tương tự cho kết quả đơn vị, nên công thức đúng với ví dụ này." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ký hiệu tổng $\\sum$", title: "Cùng một ý, viết bằng đổi chỉ số (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $S=\sum_{m=0}^{k-1}A^m$. Tính $AS$ bằng ký hiệu tổng, đổi chỉ số $m+1\to m$, rồi tính $S-AS$.</div>`,
            say: "Cách hai, ký hiệu tổng. Em hãy dừng video và thử làm theo cách này trước. Viết S là tổng sigma của A mũ m, với m chạy từ không đến k trừ một. Tính A nhân S bằng ký hiệu tổng, đưa A vào trong, đổi chỉ số m cộng một thành m mới, rồi tính S trừ A nhân S. Chú ý cận của tổng sau khi đổi chỉ số. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Viết $S$ bằng ký hiệu tổng (quy ước $A^0=I$):</span></div>$$S=\sum_{m=0}^{k-1}A^m$$`,
            say: "Bước một, viết S bằng ký hiệu tổng sigma: tổng của A mũ m, với m chạy từ không đến k trừ một. Số hạng m bằng không là A mũ không, và ta quy ước A mũ không bằng ma trận đơn vị I. Đây là điểm cần nhớ: số hạng đầu là I, ma trận đơn vị, chứ không phải số một. Tổng này có đúng k số hạng." },
          { html: R`<div class="step"><b class="n">2</b><span>Phân phối: $(I-A)S=S-AS$</span></div>$$AS=A\sum_{m=0}^{k-1}A^m=\sum_{m=0}^{k-1}A^{m+1}$$`,
            say: "Bước hai, phân phối I trừ A vào S: I nhân S bằng S, nên I trừ A nhân S bằng S trừ A nhân S. Tính A nhân S: đưa A vào trong tổng, vì phép nhân phân phối với phép cộng. A nhân A mũ m bằng A mũ m cộng một. Vậy A nhân S bằng tổng, m chạy từ không đến k trừ một, của A mũ m cộng một." },
          { html: R`<div class="step"><b class="n">3</b><span>Đổi chỉ số $j=m+1$: khi $m=0$ thì $j=1$; khi $m=k-1$ thì $j=k$.</span></div>$$AS=\sum_{j=1}^{k}A^{j}=\sum_{m=1}^{k}A^m$$`,
            say: "Bước ba, đổi chỉ số. Đặt j bằng m cộng một. Khi m bằng không thì j bằng một, khi m bằng k trừ một thì j bằng k. Vậy cận của tổng đổi từ không đến k trừ một thành từ một đến k, và số hạng là A mũ j. Cuối cùng gọi lại chỉ số là m cho đồng nhất. Em để ý lỗi hay gặp: đổi chỉ số mà quên đổi cận. Cận mới phải là một và k." },
          { html: R`$$(I-A)S=\sum_{m=0}^{k-1}A^m-\sum_{m=1}^{k}A^m$$`,
            say: "Bước bốn, ghép lại. I trừ A nhân S bằng S trừ A nhân S, tức là tổng m từ không đến k trừ một của A mũ m, trừ đi tổng m từ một đến k của A mũ m. Hai tổng này gần như giống nhau: một tổng bắt đầu từ không, tổng kia bắt đầu từ một, và tổng đầu kết thúc ở k trừ một còn tổng sau kết thúc ở k." },
          { html: R`$$=A^0-A^k=I-A^k$$<div class="callout">Phần chung $m=1,\dots,k-1$ triệt tiêu; còn số hạng $m=0$ của tổng đầu và $m=k$ của tổng sau.</div>`,
            say: "Phần chung của hai tổng là m từ một đến k trừ một, triệt tiêu nhau. Phần còn lại là số hạng m bằng không của tổng đầu, A mũ không, tức I, và số hạng m bằng k của tổng sau, bị trừ đi, tức trừ A mũ k. Vậy I trừ A nhân S bằng I trừ A mũ k. Giống hệt kết quả ở cách một, chỉ khác cách viết. Với A mũ k bằng O thì tích bằng I." },
          { html: R`<div class="step"><b class="n">4</b><span>Thứ tự ngược lại: $S(I-A)=S-SA$</span></div>$$SA=\sum_{m=0}^{k-1}A^{m+1}=AS$$`,
            say: "Bước năm, thứ tự ngược lại. S nhân I trừ A bằng S trừ S nhân A. Tính S nhân A: đưa A vào cuối mỗi số hạng, A mũ m nhân A bằng A mũ m cộng một. Vậy S nhân A cũng bằng tổng của A mũ m cộng một, đúng bằng A nhân S. Điều này nói lên S giao hoán với A. Do đó S trừ S nhân A bằng S trừ A nhân S, chính là biểu thức ta vừa tính." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>$(I-A)S=S(I-A)=I-A^k=I$ ⇒ $(I-A)^{-1}=\displaystyle\sum_{m=0}^{k-1}A^m$. $\blacksquare$<br>Vì $S$ giao hoán với $A$ nên chỉ cần tính <b>một</b> phía rồi nêu lý do.</div>`,
            say: "Kết luận cách hai. I trừ A nhân S bằng S nhân I trừ A bằng I trừ A mũ k, bằng I. Do đó ma trận ngược của I trừ A là S. Nhận xét thêm: vì S giao hoán với A, em có thể chỉ tính một phía, rồi nêu lý do S là đa thức của A nên hai thứ tự bằng nhau. Nhưng để an toàn trong bài thi, nhất là khi giám khảo kỹ, thầy khuyên viết cả hai phía." },
          { html: R`<div class="box ex"><span class="lbl">Kiểm ca $k=1$ và ca không tam giác</span>$k=1$: $A=O$, $S=\sum_{m=0}^{0}A^m=I$, $(I-O)^{-1}=I$ ✔.<br>$A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$, $A^2=O$: $I-A=\begin{pmatrix}0&-1\\1&2\end{pmatrix}$, $S=I+A=\begin{pmatrix}2&1\\-1&0\end{pmatrix}$, tích $=I_2$ ✔.</div>`,
            say: "Kiểm hai ca đặc biệt. Ca k bằng một: A mũ một bằng không nên A bằng ma trận không, S chỉ có một số hạng là I, và I trừ O ngược là I, đúng. Ca không tam giác: A là một, một, trừ một, trừ một, có bình phương bằng không. I trừ A là không, trừ một, một, hai. S bằng I cộng A là hai, một, trừ một, không. Nhân: dòng một là không nhân hai cộng trừ một nhân trừ một, bằng một; ô một hai bằng không; dòng hai ra không, một. Tích là đơn vị, đúng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1: khai triển</td><td>Ch. II §2.3–2.4</td><td>≈ 2 phút</td><td>🏆 dễ nhìn, ít sai</td></tr><tr><td>2: ký hiệu $\sum$</td><td>Ch. II §2.3–2.4</td><td>≈ 2 phút</td><td>Cần chặt chẽ cho $k$ bất kỳ</td></tr></table>`,
            say: "Bảng so sánh. Cả hai cách đều khoảng hai phút, đều dùng kiến thức chương hai, mục hai chấm ba và hai chấm bốn. Điều quan trọng cần nhắc lại: đây không phải hai cách giải khác nhau, mà là hai cách trình bày của cùng một chứng minh. Bài này chỉ có một hướng hợp lý, nên không có cách nào nhanh hơn. Cách một dễ nhìn và ít sai chỉ số. Cách hai chặt chẽ hơn nhưng phải cẩn thận khi đổi chỉ số." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>, viết đủ <b>hai phía</b> $(I-A)S$ và $S(I-A)$ (hoặc nói rõ $S$ là đa thức của $A$ nên giao hoán với $I-A$). Có thể minh họa $k=3$ trước để người chấm thấy các số hạng triệt tiêu.</div>`,
            say: "Cho bài này, thầy khuyên cách một. Viết khai triển, có thể minh họa trước với k bằng ba để giám khảo thấy rõ các số hạng triệt tiêu, rồi viết cho k tổng quát. Nhớ viết đủ cả hai phía, I trừ A nhân S và S nhân I trừ A, hoặc ghi rõ S là đa thức của A nên giao hoán với I trừ A. Nếu em thấy mình dễ nhầm chỉ số thì giữ cách một, nó an toàn hơn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>Đề <b>cho sẵn</b> ma trận ngược ⇒ chỉ cần <b>nhân kiểm bằng $I$</b> (cả hai phía). Thấy $A^k=O$ hoặc $A^2=A$, $A^2=I$… ⇒ nghĩ đến <b>hằng đẳng thức dạng $1-q^k$</b> hoặc đa thức triệt tiêu.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Khi đề cho sẵn ma trận ngược, em chỉ cần nhân và kiểm bằng ma trận đơn vị, ở cả hai thứ tự, không cần đi tìm. Khi thấy A mũ k bằng O, hoặc A bình phương bằng A, hoặc A bình phương bằng I, em nghĩ ngay đến hằng đẳng thức dạng một trừ q mũ k, hoặc đến đa thức triệt tiêu A, rồi chuyển về dạng A nhân một ma trận bằng I. Đây là bài học xuyên suốt của dạng năm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 1: nhận ra “cấp số nhân”</span>Thấy $I+A+\cdots+A^{k-1}$ và $A^k=O$ ⇒ nghĩ ngay $1-q^k=(1-q)(1+q+\cdots+q^{k-1})$ với $q=A$. Dùng được vì $I$ và $A$ giao hoán.</div>`,
            say: "Mẹo nhìn nhanh số một. Thấy tổng I cộng A cộng cho đến A mũ k trừ một, cùng với A mũ k bằng O, em nghĩ ngay đến hằng đẳng thức tổng cấp số nhân với q bằng A. Hằng đẳng thức dùng được vì I và A giao hoán, cả hai là lũy thừa của cùng một ma trận. Nhờ mẹo này em dự đoán được kết quả tích là I trừ A mũ k ngay trước khi tính chi tiết, và biết hướng làm từ giây đầu tiên." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: ca nhỏ</span>$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $k=2$: $(I-A)^{-1}=I+A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ✔. Ca $k=1$: $A=O$ ⇒ $(I-O)^{-1}=I$ ✔.</div>`,
            say: "Cách thử lại mười lăm giây. Lấy ví dụ nhỏ nhất: A là không, một, không, không với k bằng hai. Khi đó ma trận ngược của I trừ A phải là I cộng A, bằng một, một, không, một, và ta đã kiểm là đúng. Ca k bằng một: A bằng O, ma trận ngược của I là I. Hai ca nhỏ này giúp em kiểm công thức, đặc biệt kiểm số số hạng của tổng: k số hạng, từ A mũ không đến A mũ k trừ một." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 3: đếm số hạng</span>$S$ có đúng $k$ số hạng: $A^0,\dots,A^{k-1}$. Nếu cộng thêm $A^k$ thì tích thành $I-A^{k+1}$ (vẫn $=I$ vì $A^{k+1}=O$) nhưng <b>không phải</b> công thức đề cho.</div>`,
            say: "Mẹo số ba, đếm số hạng của tổng. S có đúng k số hạng, từ A mũ không đến A mũ k trừ một. Số hạng cuối là A mũ k trừ một, không phải A mũ k. Nếu em cộng thêm A mũ k vào tổng thì tích sẽ là I trừ A mũ k cộng một, thực ra vẫn bằng I vì A mũ k cộng một cũng bằng O, nhưng đó không phải công thức đề yêu cầu. Nên bám đúng số hạng của đề." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Viết $1+A+\cdots$ (số 1) thay cho $I+A+\cdots$ — ma trận không cộng với số được.<br>• Viết $(I-A)^{-1}=\dfrac1{I-A}$ — <b>không có</b> phép chia ma trận.<br>• Kết luận “$A^k=O\Rightarrow A=O$” — sai ($A$ lũy linh).<br>• Quên $A^0=I$ khi đổi chỉ số trong ký hiệu $\sum$.<br>• Chỉ kiểm một phía mà không giải thích vì sao đủ.</div>`,
            say: "Các bẫy hay gặp. Một, viết số một cộng A cộng cho đến, thay vì I cộng A. Số hạng đầu là ma trận đơn vị, không phải số một, vì không cộng được ma trận với số. Hai, viết ma trận ngược bằng một chia cho I trừ A: không có phép chia ma trận. Ba, kết luận A mũ k bằng O thì A bằng O, sai vì A là ma trận lũy linh. Bốn, quên A mũ không bằng I khi đổi chỉ số trong ký hiệu sigma. Năm, chỉ kiểm một phía mà không nêu lý do vì sao một phía đủ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 16", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Chứng minh gọn</span>$S=I+A+\cdots+A^{k-1}$: $(I-A)S=S-AS=I-A^k=I$, $\ S(I-A)=I-A^k=I$ ⇒ $(I-A)^{-1}=S$.</div>`,
            say: "Tóm tắt bài mười sáu. Đặt S bằng I cộng A cộng cho đến A mũ k trừ một. Nhân I trừ A với S: phân phối rồi các số hạng ở giữa triệt tiêu, còn I trừ A mũ k, bằng I vì A mũ k bằng O. Nhân ở thứ tự ngược lại cũng cho I. Theo định nghĩa, I trừ A khả nghịch và ma trận ngược chính là S. Bài này chỉ có một hướng, hai cách trình bày: viết khai triển và ký hiệu tổng." },
          { html: R`<div class="callout">🎯 Đề thi: đề cho sẵn ma trận ngược ⇒ <b>nhân kiểm bằng $I$ cả hai phía</b>; dùng <b>$1-q^k$ với $q=A$</b>; nhớ $A^0=I$, $S$ có $k$ số hạng; thử lại với $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$.</div>`,
            say: "Chiến lược thi, nhắc lại lần cuối. Đề cho sẵn ma trận ngược thì nhân kiểm bằng I ở cả hai phía. Nhận ra hằng đẳng thức một trừ q mũ k với q bằng A. Nhớ A mũ không bằng I, và S có đúng k số hạng. Cuối cùng thử lại với ma trận không, một, không, không. Em nên làm lại bài này trên giấy, một lần bằng cách viết khai triển, một lần bằng ký hiệu tổng, để quen cả hai cách trình bày." }
        ]}
      ]}
    ]
  };
})();
