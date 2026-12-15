/* Video giải bài — Chương 3, d12: Dạng 12 — ví dụ mẫu (đa thức triệt tiêu ma trận và ma trận nghịch đảo, Bài 19) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d12"] = {
    id: "g-d12", title: "Dạng 12 — đa thức triệt tiêu ma trận và ma trận nghịch đảo (Bài 19)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 12 — Đa thức triệt tiêu ma trận</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Cho ma trận $A$ thỏa $A^2-5A-2I=O$. Tìm $A^{-1}$.</div>$$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$$`,
            say: "Chào em. Đây là video về dạng mười hai của chương ba: đa thức triệt tiêu ma trận và ma trận nghịch đảo. Ví dụ mẫu: cho ma trận A, hai nhân hai, hàng một là một, hai, hàng hai là ba, bốn. Ma trận này thỏa A bình phương trừ năm A trừ hai I bằng ma trận không. Hãy tìm A mũ trừ một. Thầy sẽ dạy cả dạng bài, không chỉ riêng ví dụ này." },
          { html: R`<div class="chips"><span class="chip c1">① $A^2-5A-2I=O$ cho sẵn</span><span class="chip c2">② tìm $A^{-1}$</span><span class="chip c3">③ $A$ cấp 2</span></div><div class="callout">Đáp số để đối chiếu: $A^{-1}=\dfrac12(A-5I)=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$.</div>`,
            say: "Thầy gạch chân ba dữ kiện. Một: đề cho sẵn một hệ thức đa thức của A bằng ma trận không. Hai: yêu cầu tìm ma trận nghịch đảo. Ba: ma trận chỉ cấp hai. Đáp số để em đối chiếu: A mũ trừ một bằng một phần hai nhân A trừ năm I, và ra ma trận hàng một là trừ hai, một, hàng hai là ba phần hai, trừ một phần hai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu của dạng 12", kind: "recall", steps: [
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận dạng</span>• Đề cho $P(A)=O$ (ví dụ $A^2-5A-2I=O$) rồi hỏi $A^{-1}$ hoặc $A^n$.<br>• Đề bảo <b>chứng minh tồn tại</b> đa thức triệt tiêu $A$.<br>• Đề cho $A$ khả nghịch và muốn biểu diễn $A^{-1}$ qua lũy thừa của $A$.</div>`,
            say: "Nhận diện dạng. Dấu hiệu thứ nhất: đề cho sẵn một đa thức của A bằng ma trận không, rồi hỏi nghịch đảo hoặc lũy thừa bậc cao của A. Dấu hiệu thứ hai: đề bảo chứng minh tồn tại đa thức triệt tiêu A, đó là Bài mười chín a. Dấu hiệu thứ ba: muốn viết A mũ trừ một thành tổ hợp của các lũy thừa của A. Gặp một trong ba dấu hiệu này, em nghĩ ngay đến dạng mười hai." },
          { html: R`<div class="step"><b class="n">1</b><span>Có hệ thức $a_0I+a_1A+\cdots+a_kA^k=O$.</span></div><div class="step"><b class="n">2</b><span>Kiểm tra $a_0\neq0$.</span></div><div class="step"><b class="n">3</b><span>Chuyển vế, đặt $A$ ra ngoài: $A\cdot(\cdots)=-a_0I$.</span></div><div class="step"><b class="n">4</b><span>Chia $-a_0$ ⇒ đọc $A^{-1}$.</span></div>`,
            say: "Các bước chung của dạng. Bước một: có hệ thức đa thức của A bằng không. Bước hai: kiểm hệ số tự do a không khác không. Bước ba: chuyển các số hạng có A sang một vế, đặt A ra ngoài làm nhân tử chung, vế còn lại là trừ a không nhân I. Bước bốn: chia hai vế cho trừ a không, ta đọc được A mũ trừ một. Thầy sẽ đi chậm từng bước ở Cách một." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đa thức triệt tiêu</span><span class="chip c2">Cách 2: phụ hợp (Ch. V)</span><span class="chip c3">Cách 3: Gauss–Jordan (Ch. II)</span><span class="chip c4">Cách 4: tự tìm đa thức</span></div>`,
            say: "Có bốn cách. Cách một: dùng đa thức triệt tiêu cho sẵn, chính là Bài mười chín b. Cách hai: công thức ma trận phụ hợp, kiến thức Chương năm. Cách ba: biến đổi Gauss Jordan, kiến thức Chương hai. Cách bốn: nếu đề không cho sẵn đa thức thì tự tìm đa thức triệt tiêu, rồi dùng cách một, và nhờ đó tính luôn được lũy thừa của A." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Vì sao luôn có đa thức triệt tiêu ma trận", scenes: [
        { title: "Bài 19a: đếm số chiều", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II — đa thức của ma trận</span>Với $P(X)=a_0+a_1X+\cdots+a_kX^k$ và $A$ vuông: $P(A)=a_0I+a_1A+\cdots+a_kA^k$ ($A^0=I$). Mọi lũy thừa của $A$ <b>giao hoán</b> với nhau và với $A$.</div>`,
            say: "Lý thuyết thứ nhất, từ Chương hai. Đa thức của ma trận: thay X bằng A, và số hạng tự do a không trở thành a không nhân ma trận đơn vị I. Chú ý: số hạng tự do phải nhân với I, không được để trơ một số. Các lũy thừa của A giao hoán với nhau, vì A mũ i nhân A mũ j luôn bằng A mũ i cộng j. Tính chất này rất quan trọng ở bước đặt nhân tử chung." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.3, Bài 18</span>$\dim Mat_K(n)=n^2$ (cơ sở $E_{ij}$). Với $n=2$: $\dim=4$.</div><div class="box thm"><span class="lbl">Ch. III Mệnh đề 2.4 (ii)</span>Trong không gian $\dim V=N$, mọi hệ <b>hơn $N$ vector</b> đều phụ thuộc tuyến tính.</div>`,
            say: "Lý thuyết thứ hai, Chương ba, mục hai chấm ba và Bài mười tám: không gian các ma trận vuông cấp n có số chiều n bình phương, vì cơ sở gồm các ma trận E i j. Với n bằng hai, số chiều bằng bốn. Và Mệnh đề hai chấm bốn, ý hai: trong không gian N chiều, mọi hệ có nhiều hơn N vector đều phụ thuộc tuyến tính." },
          { html: R`<div class="box pf"><span class="lbl">Bài 19a</span>$I,A,A^2,\dots,A^{n^2}$ là $n^2+1$ ma trận trong không gian $n^2$ chiều ⇒ <b>phụ thuộc tuyến tính</b> ⇒ có $a_0,\dots,a_{n^2}$ không đồng thời bằng $0$ với $\sum a_iA^i=O$.</div><div class="callout">Hệ thức đó chính là $P(A)=O$ với $P\neq0$, $\deg P\le n^2$. Mọi ma trận vuông đều có đa thức triệt tiêu.</div>`,
            say: "Ghép hai điều trên lại thành Bài mười chín a. Xét n bình phương cộng một ma trận: I, A, A bình phương, cho đến A mũ n bình phương. Chúng nằm trong không gian n bình phương chiều, nên phụ thuộc tuyến tính, tức là có các hệ số không đồng thời bằng không sao cho tổ hợp bằng ma trận không. Hệ thức đó chính là đa thức P của A bằng không. Vậy mọi ma trận vuông đều có đa thức triệt tiêu, bậc không quá n bình phương." },
          { html: R`<div class="box thm"><span class="lbl">Bài 19b — công thức</span>Nếu $a_0\neq0$: $$A^{-1}=-\frac1{a_0}\left(a_1I+a_2A+\cdots+a_kA^{k-1}\right)$$</div><div class="callout">⚠ Giáo trình tr. 47 in công thức này <b>thiếu dấu trừ</b>; đề Bài 19b in đúng.</div>`,
            say: "Bài mười chín b, công thức quan trọng nhất của dạng này. Nếu hệ số tự do a không khác không, thì A mũ trừ một bằng trừ một phần a không, nhân với tổng a một I cộng a hai A, cho đến a k A mũ k trừ một. Lưu ý quan trọng: trang bốn mươi bảy của giáo trình in công thức này thiếu dấu trừ. Đề Bài mười chín b in đúng, và thầy đã kiểm tra bằng phần mềm: phải có dấu trừ." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — ma trận ngược</span>$A$ khả nghịch nếu có $X$ với $XA=AX=I$; khi đó $X=A^{-1}$ duy nhất.</div><div class="box thm"><span class="lbl">Ch. V §4.1</span>$A^{-1}=\dfrac1{\det A}\operatorname{adj}(A)$ khi $\det A\neq0$.</div><div class="box ex"><span class="lbl">Ch. II §3.7</span>Biến đổi dòng: $(A\mid I)\to(I\mid A^{-1})$.</div>`,
            say: "Lý thuyết cho các cách còn lại. Chương hai, mục hai chấm bốn: ma trận X là nghịch đảo của A nếu X A và A X cùng bằng I. Chương năm, mục bốn chấm một: A mũ trừ một bằng một phần định thức A nhân ma trận phụ hợp, khi định thức khác không. Chương hai, mục ba chấm bảy: viết A cạnh I rồi biến đổi dòng đến khi bên trái thành I, bên phải chính là A mũ trừ một." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — chỉ để biết</span><b>Định lý Cayley–Hamilton</b>: $P(X)=\det(XI-A)$ có bậc $n$ và $P(A)=O$. Với $n=2$: $A^2-(\operatorname{tr}A)A+(\det A)I=O$ — kiểm trực tiếp được.</div>`,
            say: "Một thông tin ngoài giáo trình, em chỉ cần biết. Định lý Cayley Hamilton nói rằng đa thức đặc trưng, định thức của X I trừ A, có bậc n và triệt tiêu A, tốt hơn nhiều so với n bình phương. Định lý này học ở học phần sau, nên đừng dùng làm lý do trong bài thi ở đây. Riêng ma trận hai nhân hai thì thầy sẽ kiểm trực tiếp được hệ thức A bình phương trừ vết nhân A cộng định thức nhân I bằng không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Dùng đa thức triệt tiêu cho sẵn", title: "Chuyển vế, đặt nhân tử chung (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Từ $A^2-5A-2I=O$: ① chuyển số hạng $-2I$ sang vế phải; ② đặt $A$ làm nhân tử chung ở vế trái; ③ chia hai vế cho $2$. Đọc $A^{-1}$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: chuyển trừ hai I sang vế phải, ở vế trái đặt A làm nhân tử chung, nhớ rằng năm A bằng A nhân năm I. Sau đó chia hai vế cho hai để vế phải còn lại đúng ma trận I. Nhìn xem A nhân với ma trận nào thì ra I. Làm xong em bấm tiếp để đối chiếu.", wait: 70 },
          { html: R`<div class="step"><b class="n">1</b><span>Nhận hệ số của đa thức $P(X)=X^2-5X-2$.</span></div>$$a_2=1,\quad a_1=-5,\quad a_0=-2$$<div class="callout">$a_0=-2\neq0$ ⇒ có thể dùng công thức Bài 19b.</div>`,
            say: "Bước một, nhận hệ số. Đa thức tương ứng là X bình phương trừ năm X trừ hai. Hệ số a hai bằng một, a một bằng trừ năm, a không bằng trừ hai. Hệ số tự do a không bằng trừ hai, khác không, nên ta có thể áp dụng công thức Bài mười chín b. Em nhớ: số hạng trừ hai I trong đề chính là a không nhân I." },
          { html: R`<div class="step"><b class="n">2</b><span>Chuyển vế: $A^2-5A=2I$.</span></div><div class="callout">Cộng $2I$ vào hai vế của $A^2-5A-2I=O$.</div>`,
            say: "Bước hai, chuyển vế. Cộng hai I vào cả hai vế của hệ thức, ta được A bình phương trừ năm A bằng hai I. Ta giữ các số hạng chứa A ở vế trái, còn số hạng chỉ có I thì sang vế phải. Em để ý: vế phải bây giờ là một bội của ma trận đơn vị, đó là thứ ta cần để đọc nghịch đảo." },
          { html: R`<div class="step"><b class="n">3</b><span>Viết $5A=A\cdot5I$ rồi đặt $A$ làm nhân tử:</span></div>$$A(A-5I)=2I$$`,
            say: "Bước ba, đặt nhân tử chung. A bình phương là A nhân A, còn năm A là A nhân năm I. Nên A bình phương trừ năm A bằng A nhân, trong ngoặc, A trừ năm I. Em phải viết năm I chứ không phải năm, vì trong ngoặc là phép trừ giữa hai ma trận. Ta được A nhân A trừ năm I bằng hai I." },
          { html: R`<div class="step"><b class="n">4</b><span>Chia hai vế cho $2$ (nhân với số $\frac12$):</span></div>$$A\cdot\left[\tfrac12(A-5I)\right]=I$$`,
            say: "Bước bốn, chia hai vế cho hai, tức là nhân với một phần hai. Số một phần hai chuyển vào trong ngoặc được vì phép nhân một số với ma trận có tính chất kết hợp. Ta được A nhân một phần hai, nhân A trừ năm I, bằng I. Như vậy ma trận B bằng một phần hai nhân A trừ năm I thỏa A B bằng I." },
          { html: R`<div class="step"><b class="n">5</b><span>$B=\frac12(A-5I)$ là đa thức của $A$ nên giao hoán với $A$ ⇒ $BA=I$.</span></div><div class="callout">Định nghĩa (Ch. II §2.4): $AB=BA=I$ ⇒ $A^{-1}=B$.</div>`,
            say: "Bước năm, kiểm cả hai phía. Định nghĩa ma trận ngược đòi hỏi cả A B và B A bằng I. Ma trận B là đa thức của A, mà mọi lũy thừa của A đều giao hoán với A, nên B A cũng bằng A B, bằng I. Vậy theo định nghĩa ở Chương hai, B chính là A mũ trừ một. Bước này em nên viết ra một dòng khi làm bài thi." },
          { html: R`<div class="step"><b class="n">6</b><span>Tính $A-5I$: trừ $5$ ở <b>đường chéo</b>.</span></div>$$A-5I=\begin{pmatrix}1-5&2\\3&4-5\end{pmatrix}=\begin{pmatrix}-4&2\\3&-1\end{pmatrix}$$`,
            say: "Bước sáu, tính cụ thể. Ma trận năm I có năm ở đường chéo chính, không ở chỗ khác, nên A trừ năm I chỉ đổi hai phần tử trên đường chéo. Phần tử dòng một cột một: một trừ năm bằng trừ bốn. Phần tử dòng hai cột hai: bốn trừ năm bằng trừ một. Hai phần tử ngoài đường chéo giữ nguyên là hai và ba." },
          { html: R`<div class="step"><b class="n">7</b><span>Nhân với $\frac12$ từng phần tử:</span></div>$$A^{-1}=\frac12\begin{pmatrix}-4&2\\3&-1\end{pmatrix}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$$`,
            say: "Bước bảy, nhân một phần hai vào từng phần tử. Trừ bốn nhân một phần hai bằng trừ hai. Hai nhân một phần hai bằng một. Ba nhân một phần hai bằng ba phần hai. Trừ một nhân một phần hai bằng trừ một phần hai. Vậy A mũ trừ một là ma trận hàng một trừ hai, một, hàng hai ba phần hai, trừ một phần hai. Khớp với đáp số." },
          { html: R`<div class="step"><b class="n">8</b><span>Đối chiếu công thức Bài 19b với $k=2$:</span></div>$$A^{-1}=-\frac1{a_0}(a_1I+a_2A)=\frac12(-5I+A)$$`,
            say: "Bước tám, đối chiếu với công thức tổng quát. Với k bằng hai, A mũ trừ một bằng trừ một phần a không, nhân a một I cộng a hai A. Thay a không bằng trừ hai, a một bằng trừ năm, a hai bằng một: trừ một phần trừ hai là cộng một phần hai, nhân với trừ năm I cộng A. Đúng là một phần hai nhân A trừ năm I, cùng kết quả với các bước trên." },
          { html: R`<div class="step"><b class="n">9</b><span>Thử lại $AA^{-1}$: dòng 1 của $A$ nhân hai cột.</span></div>$$1\cdot(-2)+2\cdot\tfrac32=1,\qquad 1\cdot1+2\cdot\left(-\tfrac12\right)=0$$`,
            say: "Bước chín, thử lại. Nhân A với kết quả. Dòng một của A là một, hai. Nhân với cột một là trừ hai, ba phần hai: một nhân trừ hai bằng trừ hai, hai nhân ba phần hai bằng ba, tổng bằng một. Nhân với cột hai là một, trừ một phần hai: một nhân một bằng một, hai nhân trừ một phần hai bằng trừ một, tổng bằng không." },
          { html: R`<div class="step"><b class="n">10</b><span>Dòng 2 của $A$ là $(3,4)$:</span></div>$$3\cdot(-2)+4\cdot\tfrac32=0,\qquad 3\cdot1+4\cdot\left(-\tfrac12\right)=1$$<div class="callout">Ra $I$ ✔ — Cách 1 xong trong khoảng <b>một phút</b>.</div>`,
            say: "Dòng hai của A là ba, bốn. Nhân với cột một: ba nhân trừ hai bằng trừ sáu, bốn nhân ba phần hai bằng sáu, tổng bằng không. Nhân với cột hai: ba nhân một bằng ba, bốn nhân trừ một phần hai bằng trừ hai, tổng bằng một. Ta được đúng ma trận đơn vị. Cách một chỉ cần chừng một phút nếu em làm nhanh, vì đề đã cho sẵn đa thức." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Công thức phụ hợp (Chương V)", title: "Định thức, phần phụ đại số, chuyển vị (≈ 1–2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>① $\det A=?$ ② Bảng phần phụ đại số $\tilde a_{ij}$. ③ Chuyển vị được $\operatorname{adj}A$. ④ $A^{-1}=\frac1{\det A}\operatorname{adj}A$.</div>`,
            say: "Cách hai: bỏ qua đa thức, dùng công thức ma trận phụ hợp của Chương năm. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: tính định thức của A, rồi lập bảng phần phụ đại số, nhớ dấu bàn cờ, chuyển vị bảng đó, cuối cùng chia cho định thức. Làm xong em bấm tiếp để đối chiếu.", wait: 70 },
          { html: R`<div class="step"><b class="n">1</b><span>Định thức: $\det A=1\cdot4-2\cdot3$.</span></div>$$\det A=4-6=-2\neq0$$<div class="callout">$\det A\neq0$ ⇒ $A$ khả nghịch (Ch. V §4.1).</div>`,
            say: "Bước một, định thức. Định thức hai nhân hai bằng tích đường chéo chính trừ tích đường chéo phụ: một nhân bốn trừ hai nhân ba, bằng bốn trừ sáu, bằng trừ hai. Định thức khác không, nên theo Chương năm mục bốn chấm một, A khả nghịch. Đây cũng là phép kiểm tra khả nghịch hoàn toàn độc lập với đa thức ở Cách một." },
          { html: R`<div class="step"><b class="n">2</b><span>Phần phụ đại số $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$:</span></div>$$\tilde a_{11}=4,\ \tilde a_{12}=-3,\ \tilde a_{21}=-2,\ \tilde a_{22}=1$$`,
            say: "Bước hai, phần phụ đại số. Phần tử dòng một cột một: bỏ dòng một cột một còn số bốn, dấu cộng, được bốn. Dòng một cột hai: bỏ đi còn số ba, dấu trừ, được trừ ba. Dòng hai cột một: còn số hai, dấu trừ, được trừ hai. Dòng hai cột hai: còn số một, dấu cộng, được một." },
          { html: R`<div class="step"><b class="n">3</b><span><b>Chuyển vị</b> bảng phần phụ:</span></div>$$\operatorname{adj}A={}^t\begin{pmatrix}4&-3\\-2&1\end{pmatrix}=\begin{pmatrix}4&-2\\-3&1\end{pmatrix}$$<div class="callout">Quên chuyển vị là lỗi phổ biến nhất.</div>`,
            say: "Bước ba, chuyển vị. Ma trận phụ hợp là chuyển vị của bảng phần phụ đại số: đổi dòng thành cột. Hàng một của bảng là bốn, trừ ba, trở thành cột một là bốn, trừ ba. Ta được ma trận phụ hợp hàng một là bốn, trừ hai, hàng hai là trừ ba, một. Quên chuyển vị là lỗi hay gặp nhất, em nhớ cẩn thận." },
          { html: R`<div class="step"><b class="n">4</b><span>Chia cho $\det A=-2$:</span></div>$$A^{-1}=\frac1{-2}\begin{pmatrix}4&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$$`,
            say: "Bước bốn, chia cho định thức, tức là nhân với trừ một phần hai. Bốn nhân trừ một phần hai bằng trừ hai. Trừ hai nhân trừ một phần hai bằng một. Trừ ba nhân trừ một phần hai bằng ba phần hai. Một nhân trừ một phần hai bằng trừ một phần hai. Kết quả trùng với Cách một, đúng như mong đợi." },
          { html: R`<div class="callout">Với ma trận $2\times2$ có lối tắt: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ — đổi chỗ đường chéo chính, đổi dấu đường chéo phụ.</div>`,
            say: "Một lối tắt cho ma trận hai nhân hai, em nên thuộc lòng: nghịch đảo của a, b, c, d bằng một phần a d trừ b c, nhân ma trận d, trừ b, trừ c, a. Tức là đổi chỗ hai phần tử đường chéo chính, đổi dấu hai phần tử đường chéo phụ, rồi chia cho định thức. Với bài này: đổi chỗ một và bốn, đổi dấu hai và ba, chia cho trừ hai. Chỉ mất chừng một phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Gauss–Jordan (Chương II)", title: "Biến đổi (A | I) thành (I | A⁻¹) (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $(A\mid I)$. Dùng $D_2\to D_2-3D_1$, chia $D_2$ cho hệ số trụ, rồi $D_1\to D_1-2D_2$.</div>`,
            say: "Cách ba: Gauss Jordan, không cần đa thức. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: viết A cạnh I thành ma trận hai nhân bốn. Lấy dòng hai trừ ba lần dòng một để khử số ba, chia dòng hai cho hệ số trụ của nó, rồi lấy dòng một trừ hai lần dòng hai để khử số hai. Làm xong em bấm tiếp để đối chiếu.", wait: 70 },
          { html: R`<div class="step"><b class="n">1</b><span>Lập $(A\mid I)$ (Ch. II §3.7):</span></div>$$\left(\begin{array}{cc|cc}1&2&1&0\\3&4&0&1\end{array}\right)$$`,
            say: "Bước một, lập ma trận hai nhân bốn. Nửa trái là A, hàng một một hai, hàng hai ba bốn. Nửa phải là ma trận đơn vị, hàng một một không, hàng hai không một. Mục tiêu là dùng các phép biến đổi dòng để nửa trái thành I, khi đó nửa phải tự động trở thành A mũ trừ một." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2\to D_2-3D_1$:</span></div>$$\left(\begin{array}{cc|cc}1&2&1&0\\0&-2&-3&1\end{array}\right)$$<div class="callout">$4-3\cdot2=-2$; $\ 0-3\cdot1=-3$; $\ 1-3\cdot0=1$.</div>`,
            say: "Bước hai, khử số ba ở dòng hai. Lấy dòng hai trừ ba lần dòng một, tính từng phần tử. Ba trừ ba nhân một bằng không. Bốn trừ ba nhân hai bằng trừ hai. Không trừ ba nhân một bằng trừ ba. Một trừ ba nhân không bằng một. Dòng hai mới là không, trừ hai, trừ ba, một. Nửa trái đã có dạng tam giác." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_2\to-\frac12D_2$:</span></div>$$\left(\begin{array}{cc|cc}1&2&1&0\\0&1&\frac32&-\frac12\end{array}\right)$$`,
            say: "Bước ba, chia dòng hai cho trừ hai để phần tử trụ bằng một. Không chia trừ hai bằng không. Trừ hai chia trừ hai bằng một. Trừ ba chia trừ hai bằng ba phần hai. Một chia trừ hai bằng trừ một phần hai. Dòng hai mới là không, một, ba phần hai, trừ một phần hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_1\to D_1-2D_2$:</span></div>$$\left(\begin{array}{cc|cc}1&0&-2&1\\0&1&\frac32&-\frac12\end{array}\right)$$<div class="callout">$1-2\cdot\frac32=-2$; $\ 0-2\cdot(-\frac12)=1$.</div>`,
            say: "Bước bốn, khử số hai ở dòng một. Lấy dòng một trừ hai lần dòng hai. Phần tử thứ hai: hai trừ hai nhân một bằng không. Phần tử thứ ba: một trừ hai nhân ba phần hai, bằng một trừ ba, bằng trừ hai. Phần tử thứ tư: không trừ hai nhân trừ một phần hai, bằng một. Nửa trái đã là ma trận đơn vị." },
          { html: R`<div class="box sum"><span class="lbl">Đọc kết quả</span>Nửa phải là $A^{-1}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$ — trùng Cách 1 và Cách 2.</div>`,
            say: "Đọc kết quả. Nửa phải là ma trận hàng một trừ hai, một, hàng hai ba phần hai, trừ một phần hai. Đó chính là A mũ trừ một, trùng với hai cách trước. Cách ba mất khoảng ba phút vì phải viết lại cả ma trận hai nhân bốn mỗi bước, và dễ nhầm số ở các phân số. Nhưng ưu điểm là cách này chạy được cho mọi cỡ ma trận." },
          { html: R`<div class="callout">Nếu trong lúc biến đổi nửa trái xuất hiện <b>dòng toàn $0$</b> ⇒ $A$ <b>không</b> khả nghịch — không có $A^{-1}$.</div>`,
            say: "Một điều thú vị của Gauss Jordan: nó tự báo cho em biết khi nào ma trận không khả nghịch. Nếu ở nửa trái xuất hiện một dòng toàn số không, thì A không khả nghịch và không có ma trận nghịch đảo. Còn cách một cần kiểm hệ số tự do khác không, cách hai cần kiểm định thức khác không. Cả ba cách đều có sẵn phép kiểm tra riêng của mình." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Tự tìm đa thức triệt tiêu", title: "Khi đề không cho sẵn đa thức (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $A^2$. Tìm $\alpha,\beta$ để $A^2=\alpha A+\beta I$ bằng cách so sánh các phần tử.</div>`,
            say: "Cách bốn: giả sử đề không cho đa thức, mình tự tìm. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: tính A bình phương trước. Sau đó tìm hai số anpha, bêta sao cho A bình phương bằng anpha nhân A cộng bêta nhân I, bằng cách so sánh từng phần tử của hai ma trận. Làm xong em bấm tiếp để đối chiếu.", wait: 70 },
          { html: R`<div class="step"><b class="n">1</b><span>Tính $A^2=A\cdot A$:</span></div>$$A^2=\begin{pmatrix}1+6&2+8\\3+12&6+16\end{pmatrix}=\begin{pmatrix}7&10\\15&22\end{pmatrix}$$`,
            say: "Bước một, tính A bình phương. Phần tử dòng một cột một: một nhân một cộng hai nhân ba, bằng bảy. Dòng một cột hai: một nhân hai cộng hai nhân bốn, bằng mười. Dòng hai cột một: ba nhân một cộng bốn nhân ba, bằng mười lăm. Dòng hai cột hai: ba nhân hai cộng bốn nhân bốn, bằng hai mươi hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Cần: $\begin{pmatrix}7&10\\15&22\end{pmatrix}=\begin{pmatrix}\alpha+\beta&2\alpha\\3\alpha&4\alpha+\beta\end{pmatrix}$</span></div>`,
            say: "Bước hai, lập phương trình. Anpha nhân A cộng bêta nhân I có phần tử dòng một cột một là anpha cộng bêta, dòng một cột hai là hai anpha, dòng hai cột một là ba anpha, dòng hai cột hai là bốn anpha cộng bêta. Ta cần ma trận này bằng A bình phương, tức là bằng bảy, mười, mười lăm, hai mươi hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$(1,2)$: $10=2\alpha$ ⇒ $\alpha=5$. $(1,1)$: $7=5+\beta$ ⇒ $\beta=2$.</span></div><div class="step"><b class="n">4</b><span>Kiểm hai phần tử còn lại: $3\cdot5=15$ ✔; $4\cdot5+2=22$ ✔.</span></div>`,
            say: "Bước ba, giải hai ẩn. Từ phần tử dòng một cột hai: mười bằng hai anpha, suy ra anpha bằng năm. Từ phần tử dòng một cột một: bảy bằng năm cộng bêta, suy ra bêta bằng hai. Bước bốn, kiểm hai phương trình còn lại: ba nhân năm bằng mười lăm, đúng; bốn nhân năm cộng hai bằng hai mươi hai, đúng. Hệ có nghiệm, ta có A bình phương bằng năm A cộng hai I." },
          { html: R`<div class="step"><b class="n">5</b><span>Vậy $A^2-5A-2I=O$ — đúng là đa thức đề cho. Từ đây làm như Cách 1.</span></div>$$A^{-1}=\frac12(A-5I)$$`,
            say: "Bước năm, kết luận. Hệ thức A bình phương bằng năm A cộng hai I chính là A bình phương trừ năm A trừ hai I bằng không, đúng là đa thức mà đề cho. Từ đó làm tiếp như Cách một và được A mũ trừ một bằng một phần hai nhân A trừ năm I. Đây cũng là cách làm của Bài 19 phần a: cứ tìm hệ thức phụ thuộc tuyến tính giữa I, A, A bình phương." },
          { html: R`<div class="box warn"><span class="lbl">Lối tắt hai nhân hai (ngoài giáo trình)</span>$A^2-(\operatorname{tr}A)A+(\det A)I=O$. Ở đây $\operatorname{tr}A=1+4=5$, $\det A=-2$ ⇒ $A^2-5A-2I=O$ ✔.</div>`,
            say: "Một lối tắt cho ma trận hai nhân hai, ngoài giáo trình nên em chỉ dùng để thử. Mọi ma trận hai nhân hai đều thỏa A bình phương trừ vết nhân A cộng định thức nhân I bằng không. Vết là tổng đường chéo, ở đây là một cộng bốn bằng năm. Định thức là trừ hai. Ta được ngay A bình phương trừ năm A trừ hai I bằng không, mất mười giây, không cần tính A bình phương." },
          { html: R`<div class="step"><b class="n">6</b><span>Dùng hệ thức để tính lũy thừa: $A^2=5A+2I$.</span></div>$$A^3=A\cdot A^2=5A^2+2A=27A+10I$$`,
            say: "Phần thưởng của cách bốn: tính lũy thừa cao của A mà không cần nhân ma trận nhiều lần. Từ A bình phương bằng năm A cộng hai I, nhân hai vế với A: A mũ ba bằng năm A bình phương cộng hai A. Thay A bình phương bằng năm A cộng hai I một lần nữa: năm nhân năm A cộng hai I, cộng hai A, bằng hai mươi bảy A cộng mười I." },
          { html: R`<div class="step"><b class="n">7</b><span>Kiểm tra $A^3$:</span></div>$$27A+10I=\begin{pmatrix}37&54\\81&118\end{pmatrix}=A\cdot A^2$$`,
            say: "Kiểm tra bằng cách nhân trực tiếp. Hai mươi bảy A cộng mười I có phần tử dòng một cột một là hai mươi bảy cộng mười bằng ba mươi bảy, dòng một cột hai là năm mươi bốn, dòng hai cột một là tám mươi mốt, dòng hai cột hai là một trăm lẻ tám cộng mười bằng một trăm mười tám. Nhân A với A bình phương cũng ra đúng ma trận này." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Đa thức cho sẵn</td><td>Ch. III Bài 19</td><td>≈ 1 phút</td><td>đề cho $P(A)=O$</td></tr><tr><td>2. Phụ hợp</td><td>Ch. V §4.1</td><td>≈ 1–2 phút</td><td>chỉ $2\times2$</td></tr><tr><td>3. Gauss–Jordan</td><td>Ch. II §3.7</td><td>≈ 3 phút</td><td>từ $3\times3$</td></tr><tr><td>4. Tự tìm đa thức</td><td>Ch. III + Ch. II</td><td>≈ 2 phút</td><td>cần cả $A^n$</td></tr></table>`,
            say: "So sánh bốn cách. Cách một dùng đa thức cho sẵn, Bài mười chín của Chương ba, khoảng một phút. Cách hai dùng ma trận phụ hợp, Chương năm mục bốn chấm một, một đến hai phút, chỉ gọn với ma trận hai nhân hai. Cách ba dùng Gauss Jordan, Chương hai mục ba chấm bảy, khoảng ba phút, chạy cho mọi cỡ. Cách bốn tự tìm đa thức, khoảng hai phút, dùng khi cần cả lũy thừa của A." },
          { html: R`<div class="callout">🏆 <b>Nên chọn khi thi:</b> đề <b>cho sẵn</b> đa thức ⇒ <b>Cách 1</b> (đề muốn kiểm Bài 19b). Chỉ hỏi $A^{-1}$ của ma trận $2\times2$ ⇒ Cách 2. Từ $3\times3$ trở lên ⇒ Gauss–Jordan (Cách 3). Cần cả $A^{-1}$ lẫn $A^n$ ⇒ Cách 4.</div>`,
            say: "Cách chọn khi thi, quy tắc em nên thuộc. Một: đề cho sẵn đa thức, dùng ngay cách một, vì đề muốn kiểm tra Bài mười chín b, và dùng cách khác có thể không được điểm tối đa. Hai: đề chỉ hỏi nghịch đảo của ma trận hai nhân hai, dùng công thức phụ hợp. Ba: từ ba nhân ba trở lên, dùng Gauss Jordan. Bốn: cần cả nghịch đảo lẫn lũy thừa của A, dùng cách bốn." },
          { html: R`<div class="box sum"><span class="lbl">Phép kiểm chéo khi còn thời gian</span>Làm Cách 1 xong, kiểm bằng lối tắt $2\times2$ (đổi chỗ, đổi dấu, chia $\det$): hai cách độc lập mà cùng ra kết quả thì gần như chắc chắn đúng.</div>`,
            say: "Một lời khuyên chiến lược. Nếu còn thời gian, làm cách một xong thì kiểm bằng lối tắt hai nhân hai, đổi chỗ, đổi dấu, chia cho định thức. Hai cách hoàn toàn độc lập mà cùng ra một kết quả thì gần như chắc chắn đúng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>• Đề cho $P(A)=O$ ⇒ <b>nhìn hệ số tự do</b> $a_0$: khác $0$ ⇒ có $A^{-1}$ ngay.<br>• $A^2=I$ ⇒ $A^{-1}=A$. $\ A^2=O$ ⇒ không khả nghịch.<br>• $2\times2$: $A^{-1}=\dfrac{(\operatorname{tr}A)I-A}{\det A}$.</div>`,
            say: "Mẹo nhìn nhanh. Một: đề cho đa thức của A bằng không, nhìn ngay hệ số tự do. Khác không là có nghịch đảo. Hai: nếu A bình phương bằng I thì A mũ trừ một bằng chính A; ví dụ ma trận không một, một không. Còn A bình phương bằng ma trận không, với A khác không, thì A không khả nghịch. Ba: ma trận hai nhân hai, A mũ trừ một bằng vết nhân I trừ A, chia cho định thức." },
          { html: R`<div class="box sum"><span class="lbl">Ví dụ $3\times3$ nhìn ra ngay</span>$(A-I)^3=O$ ⇒ khai triển $A^3-3A^2+3A-I=O$ ⇒ $A(A^2-3A+3I)=I$ ⇒ $A^{-1}=A^2-3A+3I$.</div>`,
            say: "Một ví dụ ba nhân ba cho em thấy sức mạnh của dạng này. Nếu đề cho A trừ I, lập phương, bằng ma trận không, ta khai triển được A mũ ba trừ ba A bình phương cộng ba A trừ I bằng không. Chuyển I sang vế phải, đặt A làm nhân tử chung: A nhân A bình phương trừ ba A cộng ba I bằng I. Vậy A mũ trừ một bằng A bình phương trừ ba A cộng ba I, không cần Gauss Jordan." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên dấu trừ: $A^{-1}=-\frac1{a_0}(\cdots)$. Với $a_0=-2$ phải ra $+\frac12$. Giáo trình tr. 47 in thiếu dấu trừ.<br>• Viết $-2$ thay vì $-2I$: số hạng tự do phải nhân $I$.<br>• Chia cho ma trận: không có “$\frac1A$”.</div>`,
            say: "Các bẫy hay gặp. Bẫy một: quên dấu trừ trong công thức. Với a không bằng trừ hai thì hệ số cuối cùng phải là cộng một phần hai. Giáo trình trang bốn mươi bảy in thiếu dấu trừ nên em đừng chép theo. Bẫy hai: viết trừ hai thay vì trừ hai I, số hạng tự do của đa thức ma trận luôn nhân với ma trận đơn vị. Bẫy ba: không được viết một phần A, ma trận không có phép chia." },
          { html: R`<div class="box warn"><span class="lbl">Khi $a_0=0$</span>$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$: $A^2=5A$ ⇒ $P=X^2-5X$, $a_0=0$, và $\det A=0$. Nhưng $A=I$ cũng có $A^2-A=O$ với $a_0=0$ mà vẫn khả nghịch ⇒ cách này <b>không kết luận được</b>.</div>`,
            say: "Còn một bẫy về hệ số tự do bằng không. Ma trận một, hai, hai, bốn thỏa A bình phương bằng năm A, hệ số tự do bằng không, và định thức quả thật bằng không. Nhưng ma trận đơn vị I cũng thỏa I bình phương trừ I bằng không, hệ số tự do bằng không, mà I vẫn khả nghịch. Vậy khi hệ số tự do bằng không, cách một không kết luận được gì, em phải chuyển sang cách khác, như tính định thức." },
          { html: R`<div class="callout">Thử lại 10–30 giây: nhân <b>một dòng</b> của $A$ với <b>một cột</b> của $A^{-1}$, hoặc đối chiếu $\det A^{-1}=\frac1{\det A}$: $\det A^{-1}=-2\cdot(-\frac12)-1\cdot\frac32=-\frac12$ ✔.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Thử một: nhân một dòng của A với một cột của nghịch đảo, phải ra một hoặc không. Thử hai: tính định thức của kết quả, bằng trừ hai nhân trừ một phần hai trừ một nhân ba phần hai, bằng một trừ ba phần hai, bằng trừ một phần hai. Đúng bằng một phần định thức A, tức một phần trừ hai. Cả hai phép thử đều khớp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt dạng 12", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$A^2-5A-2I=O$ ⇒ $A(A-5I)=2I$ ⇒ $A^{-1}=\frac12(A-5I)=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$.</div><div class="callout">Mọi ma trận vuông có đa thức triệt tiêu (Bài 19a); $a_0\neq0$ ⇒ $A^{-1}=-\frac1{a_0}(a_1I+\cdots+a_kA^{k-1})$ (Bài 19b).</div>`,
            say: "Tổng kết dạng mười hai. Với ví dụ này: A bình phương trừ năm A trừ hai I bằng không, suy ra A nhân A trừ năm I bằng hai I, nên A mũ trừ một bằng một phần hai nhân A trừ năm I, tức ma trận trừ hai, một, ba phần hai, trừ một phần hai. Lý thuyết đằng sau: mọi ma trận vuông đều có đa thức triệt tiêu nhờ đếm số chiều, và hệ số tự do khác không thì có công thức nghịch đảo." },
          { html: R`<div class="chips"><span class="chip c1">Có $P(A)=O$ ⇒ Cách 1</span><span class="chip c2">$2\times2$ ⇒ phụ hợp</span><span class="chip c3">$\ge3\times3$ ⇒ Gauss–Jordan</span><span class="chip c4">Cần $A^n$ ⇒ đa thức</span></div>`,
            say: "Bốn điều em cần nhớ. Có sẵn đa thức triệt tiêu thì dùng cách một. Ma trận hai nhân hai thì dùng công thức phụ hợp để kiểm. Từ ba nhân ba thì dùng Gauss Jordan. Cần lũy thừa của A thì tìm đa thức triệt tiêu rồi hạ bậc. Và luôn nhớ dấu trừ trong công thức, cùng với số hạng tự do phải nhân I. Em hãy làm tiếp Bài mười chín trong phần luyện tập. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
