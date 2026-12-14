/* Video giải bài — Chương 2, e19: Bài 19 — Giáo trình (tìm mọi ma trận cấp 2 thỏa A^2 = I) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e19"] = {
    id: "g-e19", title: "Bài 19 — tìm mọi ma trận vuông cấp 2 thỏa A bình phương bằng I", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 19 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm <b>mọi</b> ma trận $A$ vuông cấp 2 thỏa $A^2=I$.</div>`,
            say: "Chào em. Đây là video giải bài mười chín chương hai. Đề rất ngắn: tìm mọi ma trận A vuông cấp hai thỏa A bình phương bằng I. Chữ mọi nghĩa là phải liệt kê hoặc mô tả đầy đủ tất cả các ma trận thỏa mãn, không chỉ cho một ví dụ, và phải chứng minh rằng không còn ma trận nào khác." },
          { html: R`<div class="chips"><span class="chip c1">“Tìm <b>mọi</b>” ⇒ tìm hết</span><span class="chip c2">Cấp 2 ⇒ 4 ẩn $a,b,c,d$</span><span class="chip c3">Cần kiểm tra <b>chiều ngược</b></span></div><div class="callout">Bẫy: chỉ trả lời $A=\pm I$ (như $x^2=1$ trong số thực) — thiếu cả một họ vô hạn ma trận.</div>`,
            say: "Thầy gạch chân ba điều. Một, tìm mọi, tức là tìm hết. Hai, ma trận cấp hai có bốn ẩn a, b, c, d. Ba, sau khi tìm điều kiện cần, phải kiểm tra chiều ngược: mọi ma trận trong họ tìm được đều thỏa. Bẫy lớn nhất: nhiều bạn chỉ trả lời A bằng I hoặc trừ I, giống như x bình phương bằng một trong số thực, nhưng với ma trận còn vô số nghiệm khác." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 4: lũy thừa, $A^2=I$</span><span class="chip c2">Cấp 2 ⇒ vết, định thức (Bài 18)</span></div><div class="callout">Dấu hiệu: “tìm mọi $A$ cấp 2 thỏa phương trình về $A^2$” ⇒ <b>dùng Bài 18</b> rồi chia trường hợp theo <b>vết</b>.</div>`,
            say: "Nhận diện. Bài này thuộc dạng bốn, lũy thừa ma trận, cụ thể là phương trình A bình phương bằng I. Dấu hiệu: đề hỏi tìm mọi ma trận cấp hai thỏa một phương trình về A bình phương. Khi đó nghĩ ngay đến Bài mười tám, hệ thức vết và định thức, rồi chia trường hợp theo vết." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Bài 18 + chia theo vết 🏆</span><span class="chip c2">Cách 2: ẩn trực tiếp</span><span class="chip c3">Cách 3: $(A-I)(A+I)=O$ + định thức</span></div>`,
            say: "Bài này có ba cách. Cách một: dùng hệ thức Bài mười tám rồi chia hai trường hợp theo vết. Cách hai: viết A bình phương với bốn ẩn, giải hệ phương trình, mức độ chương hai mục hai chấm ba. Cách ba: phân tích A bình phương trừ I thành tích A trừ I nhân A cộng I bằng không, rồi dùng định thức của chương năm. Ta giải trọn cả ba và so sánh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Bài 18, ma trận khả nghịch, định thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 18 — vết và định thức</span>$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$: $\ A^2-(a+d)A+(ad-bc)I=O$.</div><div class="callout">Ngoài giáo trình: định lý Cayley–Hamilton cấp 2; đã chứng minh bằng tính trực tiếp ở Bài 18.</div>`,
            say: "Nhắc lại lý thuyết. Một, chương hai, Bài mười tám: với A có dòng một là a, b; dòng hai là c, d, thì A bình phương trừ a cộng d nhân A cộng a d trừ b c nhân I bằng ma trận không. Ngoài giáo trình, người ta gọi đây là định lý Cayley Hamilton cấp hai, nhưng ta đã chứng minh nó bằng tính trực tiếp." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — Nhân ma trận</span>$$A^2=\begin{pmatrix}a^2+bc&b(a+d)\\c(a+d)&d^2+bc\end{pmatrix}$$Dòng × cột, từng phần tử.</div>`,
            say: "Hai, chương hai mục hai chấm ba, bình phương của A tính bằng dòng nhân cột. Phần tử một một là a bình phương cộng b c. Phần tử một hai là b nhân a cộng d. Phần tử hai một là c nhân a cộng d. Phần tử hai hai là d bình phương cộng b c. Chú ý hai phần tử ngoài đường chéo đều có thừa số a cộng d, chính là vết." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 và Ch. V</span>• Nếu $X$ khả nghịch và $XY=O$ thì $Y=O$ (nhân trái $X^{-1}$).<br>• $X$ khả nghịch ⇔ $\det X\neq0$.<br>• $\det(A-\lambda I)=(a-\lambda)(d-\lambda)-bc$.</div>`,
            say: "Ba, dành cho cách ba. Chương hai mục hai chấm bốn: nếu X khả nghịch và X nhân Y bằng ma trận không thì Y bằng ma trận không, bằng cách nhân hai vế bên trái với ma trận ngược của X. Chương năm: X khả nghịch khi và chỉ khi định thức khác không. Và định thức của A trừ lambda I bằng a trừ lambda nhân d trừ lambda, trừ b c." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Bài 18 + chia theo vết", title: "Chia hai trường hợp theo vết a + d (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Thay $A^2=I$ vào hệ thức Bài 18. Chia hai trường hợp theo $a+d$. Nhớ kiểm tra chiều ngược.</div>`,
            say: "Cách một, dùng Bài mười tám. Em hãy dừng video và thử làm theo cách này trước. Thay A bình phương bằng I vào hệ thức, chuyển vế để được một đẳng thức dạng số nhân A bằng số nhân I, rồi chia hai trường hợp theo vết a cộng d. Đừng quên chiều ngược. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Thay $A^2=I$ vào Bài 18</span></div>$$I-(a+d)A+(ad-bc)I=O$$$$(a+d)A=(1+ad-bc)I$$`,
            say: "Bước một. Hệ thức Bài mười tám: A bình phương trừ a cộng d nhân A cộng a d trừ b c nhân I bằng không. Thay A bình phương bằng I, ta được I trừ a cộng d nhân A cộng a d trừ b c nhân I bằng không. Chuyển số hạng chứa A sang một vế, gom các số hạng I sang vế kia: a cộng d nhân A bằng một cộng a d trừ b c, nhân I." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia theo vết $a+d$</span></div><div class="chips"><span class="chip c1">TH1: $a+d\neq0$ — chia được</span><span class="chip c2">TH2: $a+d=0$ — vế trái bằng $O$</span></div>`,
            say: "Bước hai, quan sát vế trái là a cộng d nhân A. Nếu a cộng d khác không thì ta chia được, nếu a cộng d bằng không thì vế trái là ma trận không. Hai tình huống rất khác nhau, nên ta chia hai trường hợp theo vết. Trường hợp một: vết khác không. Trường hợp hai: vết bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>TH1: $a+d\neq0$ ⇒ $A$ là bội của $I$</span></div>$$A=k\,I$$$$k=\dfrac{1+ad-bc}{a+d}$$`,
            say: "Trường hợp một, vết khác không. Chia hai vế cho a cộng d, ta được A bằng k nhân I, với k là số bằng một cộng a d trừ b c, chia cho a cộng d. Nghĩa là A là một bội số của ma trận đơn vị. Bây giờ ta dùng điều kiện A bình phương bằng I để tìm k." },
          { html: R`<div class="step"><b class="n">4</b><span>$A^2=k^2I=I$</span></div>$$k^2=1\ \Rightarrow\ k=\pm1\ \Rightarrow\ A=\pm I$$<div class="callout">Hợp lệ: $a+d=\pm2\neq0$.</div>`,
            say: "Bước bốn. A bằng k I thì A bình phương bằng k bình phương nhân I. Điều kiện A bình phương bằng I cho k bình phương bằng một, nên k bằng một hoặc trừ một. Vậy A bằng I hoặc A bằng trừ I. Ta kiểm tra thấy vết khi đó bằng hai hoặc trừ hai, khác không, đúng với giả thiết của trường hợp một." },
          { html: R`<div class="step"><b class="n">5</b><span>TH2: $a+d=0$ ⇒ vế trái là $O$</span></div>$$O=(1+ad-bc)I\ \Rightarrow\ 1+ad-bc=0$$$$ad-bc=-1$$`,
            say: "Trường hợp hai, vết bằng không. Khi đó vế trái a cộng d nhân A bằng ma trận không, nên một cộng a d trừ b c nhân I bằng ma trận không. Vì I khác ma trận không, hệ số phải bằng không: một cộng a d trừ b c bằng không, tức là a d trừ b c bằng trừ một. Vậy định thức bằng trừ một." },
          { html: R`<div class="step"><b class="n">6</b><span>Thay $d=-a$ (vì $a+d=0$)</span></div>$$ad-bc=-a^2-bc=-1\ \Rightarrow\ a^2+bc=1$$$$A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$$`,
            say: "Bước sáu. Vì a cộng d bằng không nên d bằng trừ a. Định thức a d trừ b c trở thành trừ a bình phương trừ b c, bằng trừ một. Đổi dấu hai vế: a bình phương cộng b c bằng một. Vậy trong trường hợp hai, A có dạng a, b; c, trừ a, với điều kiện a bình phương cộng b c bằng một." },
          { html: R`<div class="step"><b class="n">7</b><span>Kiểm tra chiều ngược cho họ này</span></div>$$A^2=\begin{pmatrix}a^2+bc&ab-ab\\ca-ac&cb+a^2\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$$<div class="callout">Cũng thấy $(\pm I)^2=I$ ✔.</div>`,
            say: "Bước bảy, kiểm tra chiều ngược, bước nhiều bạn bỏ sót. Lấy A có dạng a, b; c, trừ a với a bình phương cộng b c bằng một. Tính A bình phương: phần tử một một là a bình phương cộng b c, bằng một; phần tử một hai là a b trừ b a, bằng không; phần tử hai một cũng bằng không; phần tử hai hai là c b cộng a bình phương, bằng một. Vậy A bình phương bằng I, thỏa. Và I, trừ I hiển nhiên thỏa." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$A=\pm I$, hoặc $A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$ với $a^2+bc=1$.<br>Ví dụ: $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.<br>Cách 1 ≈ 4 phút.</div>`,
            say: "Đáp số: A bằng I, hoặc A bằng trừ I, hoặc A có dạng a, b; c, trừ a, với a bình phương cộng b c bằng một. Ví dụ: ma trận không, một; một, không, hoán đổi hai dòng của I. Hoặc ma trận một, không; không, trừ một. Cách một mất khoảng bốn phút, rất gọn khi em đã nắm chắc Bài mười tám." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ẩn trực tiếp", title: "Viết A^2 = I thành hệ 4 phương trình (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $A^2$ bằng $a,b,c,d$, cho bằng $I$ để được 4 phương trình, rồi chia trường hợp theo $a+d$.</div>`,
            say: "Cách hai, ẩn trực tiếp, không cần nhớ Bài mười tám. Em hãy dừng video và thử làm theo cách này trước. Viết A bình phương theo bốn ẩn a, b, c, d, cho bằng I để có bốn phương trình, rồi nhìn ra thừa số chung a cộng d ở hai phương trình giữa. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$a^2+bc=1$$$$b(a+d)=0$$$$c(a+d)=0$$$$d^2+bc=1$$`,
            say: "Từ A bình phương bằng I, so sánh từng phần tử với ma trận đơn vị, ta có bốn phương trình. Phần tử một một: a bình phương cộng b c bằng một. Phần tử một hai: b nhân a cộng d bằng không. Phần tử hai một: c nhân a cộng d bằng không. Phần tử hai hai: d bình phương cộng b c bằng một." },
          { html: R`<div class="chips"><span class="chip c1">TH1: $a+d\neq0$</span></div>$$b=0\ \text{và}\ c=0$$$$a^2=1\ \text{và}\ d^2=1$$$$a=d\ \text{(vì}\ a+d\neq0)\ \Rightarrow\ A=\pm I$$`,
            say: "Trường hợp một, a cộng d khác không. Hai phương trình giữa cho b bằng không và c bằng không. Khi đó phương trình một và bốn cho a bình phương bằng một và d bình phương bằng một. Vậy a và d đều bằng một hoặc trừ một. Vì a cộng d khác không nên a và d không đối nhau, tức là a bằng d. Vậy A bằng I hoặc trừ I." },
          { html: R`<div class="chips"><span class="chip c2">TH2: $a+d=0$, tức $d=-a$</span></div><div class="callout">Hai phương trình giữa thành $0=0$. Phương trình 4: $d^2+bc=a^2+bc=1$ — <b>trùng</b> phương trình 1.</div>`,
            say: "Trường hợp hai, a cộng d bằng không, tức d bằng trừ a. Khi đó hai phương trình giữa là không bằng không, luôn đúng. Phương trình bốn trở thành d bình phương cộng b c, mà d bình phương bằng a bình phương, nên trùng với phương trình một. Chỉ còn một điều kiện: a bình phương cộng b c bằng một." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số (trùng Cách 1)</span>$A=\pm I$, hoặc $A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$, $a^2+bc=1$.</div><div class="callout">Cách 2 ≈ 5 phút. Ưu điểm: các phương trình <b>tương đương</b> với $A^2=I$ nên đã gồm chiều ngược.</div>`,
            say: "Kết luận cách hai giống cách một: A bằng I hoặc trừ I, hoặc A có dạng a, b; c, trừ a với a bình phương cộng b c bằng một. Cách hai mất khoảng năm phút, dài hơn cách một một chút. Ưu điểm: bốn phương trình tương đương với A bình phương bằng I, nên ta không cần kiểm tra chiều ngược riêng nữa." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — (A−I)(A+I) = O và định thức", title: "Không cần bốn ẩn a, b, c, d lúc đầu (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Phân tích $A^2-I=(A-I)(A+I)=O$. Nếu $A\neq\pm I$ thì $A-I$ và $A+I$ có khả nghịch không?</div>`,
            say: "Cách ba, dùng phân tích và định thức. Em hãy dừng video và thử làm theo cách này trước. Viết A bình phương trừ I bằng tích A trừ I nhân A cộng I bằng không. Rồi hỏi: nếu A khác I và A khác trừ I thì hai thừa số này có khả nghịch được không? Làm xong em bấm tiếp.", wait: 90 },
          { html: R`$$A^2-I=(A-I)(A+I)=O$$<div class="callout">$A$ giao hoán với $I$ nên phân tích như số thực.</div>`,
            say: "Bước một. A bình phương trừ I bằng A trừ I nhân A cộng I. Kiểm tra bằng cách khai triển: A bình phương cộng A I trừ I A trừ I bình phương, mà A I bằng I A bằng A, nên còn A bình phương trừ I. Đây là chỗ cần ma trận I giao hoán với A. Tích hai thừa số bằng ma trận không." },
          { html: R`<div class="step"><b class="n">2</b><span>Giả sử $A\neq\pm I$</span></div><div class="chips"><span class="chip c1">$A-I$ khả nghịch ⇒ $A+I=O$ ⇒ $A=-I$ ✗</span><span class="chip c2">$A+I$ khả nghịch ⇒ $A-I=O$ ⇒ $A=I$ ✗</span></div>`,
            say: "Bước hai. Giả sử A khác I và A khác trừ I. Nếu A trừ I khả nghịch, ta nhân hai vế bên trái với ma trận ngược của nó, được A cộng I bằng ma trận không, tức A bằng trừ I, mâu thuẫn. Nếu A cộng I khả nghịch, nhân bên phải với ma trận ngược, được A trừ I bằng không, tức A bằng I, cũng mâu thuẫn." },
          { html: R`<div class="step"><b class="n">3</b><span>Vậy cả hai đều <b>suy biến</b></span></div>$$\det(A-I)=0$$$$\det(A+I)=0$$`,
            say: "Bước ba. Vì không thể khả nghịch, cả A trừ I và A cộng I đều là ma trận suy biến. Theo chương năm, ma trận khả nghịch khi và chỉ khi định thức khác không, nên định thức của A trừ I bằng không và định thức của A cộng I cũng bằng không." },
          { html: R`$$\det(A-\lambda I)=(a-\lambda)(d-\lambda)-bc=\lambda^2-t\lambda+\delta$$<div class="callout">$t=a+d$ (vết), $\delta=ad-bc$ (định thức).</div>`,
            say: "Bước bốn, khai triển định thức của A trừ lambda I. Đó là a trừ lambda nhân d trừ lambda trừ b c. Khai triển ra lambda bình phương trừ a cộng d nhân lambda cộng a d trừ b c. Đặt t là vết a cộng d, delta là định thức a d trừ b c, ta có lambda bình phương trừ t lambda cộng delta." },
          { html: R`<div class="step"><b class="n">5</b><span>Thay $\lambda=1$ và $\lambda=-1$</span></div>$$1-t+\delta=0$$$$1+t+\delta=0$$`,
            say: "Bước năm. Định thức của A trừ I bằng không, tức lambda bằng một: một trừ t cộng delta bằng không. Định thức của A cộng I bằng không, tức lambda bằng trừ một: một cộng t cộng delta bằng không. Ta có hệ hai phương trình hai ẩn t và delta." },
          { html: R`<div class="step"><b class="n">6</b><span>Giải hệ</span></div>$$\text{Trừ vế: }2t=0\ \Rightarrow\ t=0$$$$\text{Cộng vế: }2+2\delta=0\ \Rightarrow\ \delta=-1$$`,
            say: "Bước sáu. Lấy phương trình thứ hai trừ phương trình thứ nhất: hai t bằng không, nên t bằng không. Cộng hai phương trình: hai cộng hai delta bằng không, nên delta bằng trừ một. Vậy vết bằng không và định thức bằng trừ một. Đây chính là điều kiện ta tìm ra ở cách một, trường hợp hai." },
          { html: R`<div class="step"><b class="n">7</b><span>Dạng của $A$ và chiều ngược</span></div>$$A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$$$$a^2+bc=1$$<div class="callout">Ngược lại, $t=0$, $\delta=-1$ ⇒ Bài 18: $A^2-0\cdot A-I=O\Rightarrow A^2=I$ ✔. Cộng thêm $A=\pm I$.</div>`,
            say: "Bước bảy. Vết không nghĩa là d bằng trừ a, định thức trừ một nghĩa là a bình phương cộng b c bằng một. Chiều ngược: nếu A có vết không và định thức trừ một, thì theo Bài mười tám, A bình phương trừ không nhân A trừ I bằng không, tức A bình phương bằng I, thỏa. Cộng thêm hai trường hợp A bằng I và trừ I mà ta đã loại ban đầu. Đáp số trùng cách một, mất khoảng năm phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO? ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Bài 18 + vết</td><td>Ch. II Bài 18</td><td>≈ 4 phút</td><td>🏆 đã có Bài 18</td></tr><tr><td>2 Ẩn trực tiếp</td><td>Ch. II §2.3</td><td>≈ 5 phút</td><td>Quên Bài 18</td></tr><tr><td>3 $(A-I)(A+I)$</td><td>Ch. II §2.4, Ch. V</td><td>≈ 5 phút</td><td>Hiểu cấu trúc</td></tr></table>`,
            say: "Bảng so sánh. Cách một, hệ thức Bài mười tám chia theo vết, khoảng bốn phút, chọn khi đã có Bài mười tám. Cách hai, ẩn trực tiếp, khoảng năm phút, dùng khi em quên Bài mười tám, vì chỉ cần nhân ma trận. Cách ba, phân tích A trừ I nhân A cộng I và dùng định thức, khoảng năm phút, giúp hiểu cấu trúc nhưng không nhanh hơn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> (≈ 4 phút), chia đúng hai trường hợp theo vết, <b>nhớ kiểm tra chiều ngược</b>. Quên Bài 18 thì Cách 2 cũng gọn.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Tìm mọi $A$ cấp 2 thỏa phương trình về $A^2$ ⇒ <b>Bài 18 rồi chia theo vết</b>; cuối bài luôn <b>thử lại</b> họ nghiệm.</div>`,
            say: "Cho bài này, thầy khuyên cách một, khoảng bốn phút, chia đúng hai trường hợp theo vết và nhớ kiểm tra chiều ngược. Quên Bài mười tám thì cách hai cũng gọn. Quy tắc chung: khi đề yêu cầu tìm mọi ma trận cấp hai thỏa một phương trình về A bình phương, hãy dùng Bài mười tám rồi chia trường hợp theo vết, và cuối bài luôn thử lại họ nghiệm tìm được." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại trong 10–30 giây", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>$A^2=I$ và $A\neq\pm I$ ⇔ <b>vết $0$, định thức $-1$</b>.<br>Thử lại họ nghiệm với $\begin{pmatrix}2&3\\-1&-2\end{pmatrix}$: $a^2+bc=4-3=1$ ✔.</div>`,
            say: "Mẹo nhìn nhanh. Kết quả gọn của bài: A bình phương bằng I và A khác I, khác trừ I, khi và chỉ khi vết bằng không và định thức bằng trừ một. Thử lại họ nghiệm trong hai mươi giây với một ví dụ lạ, chẳng hạn ma trận hai, ba; trừ một, trừ hai. Tính a bình phương cộng b c bằng bốn trừ ba, bằng một, thỏa điều kiện, và bình phương trực tiếp ra I." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Chỉ trả lời $A=\pm I$ (như số thực) — <b>thiếu cả họ vô hạn</b>.<br>② Quên $\pm I$ khi làm Cách 2 hoặc Cách 3.<br>③ Quên kiểm tra chiều ngược ở Cách 1 và Cách 3.</div>`,
            say: "Ba bẫy hay gặp. Một, chỉ trả lời A bằng I hoặc trừ I giống như trong số thực, thiếu cả họ vô hạn ma trận có vết không và định thức trừ một. Hai, khi làm cách hai hoặc cách ba, quên đưa I và trừ I vào đáp số, vì chúng nằm ở trường hợp vết khác không, hoặc bị loại ngay từ đầu. Ba, quên kiểm tra chiều ngược ở cách một và cách ba, nên chưa chứng minh được các ma trận tìm ra thỏa đề." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều mang đi thi", scenes: [
        { title: "Tóm tắt bài 19", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$A^2=I$ ⇔ $A=\pm I$ hoặc $A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$ với $a^2+bc=1$.</div><div class="box def"><span class="lbl">Cách làm</span>$(a+d)A=(1+ad-bc)I$ ⇒ chia theo vết $a+d$.</div>`,
            say: "Tổng kết. A bình phương bằng I khi và chỉ khi A bằng I, hoặc A bằng trừ I, hoặc A có dạng a, b; c, trừ a với a bình phương cộng b c bằng một. Cách làm: từ Bài mười tám suy ra a cộng d nhân A bằng một cộng a d trừ b c nhân I, rồi chia hai trường hợp theo vết a cộng d." },
          { html: R`<div class="chips"><span class="chip c1">Cấp 2 ⇒ Bài 18</span><span class="chip c2">Chia theo vết</span><span class="chip c3">Kiểm tra chiều ngược</span><span class="chip c4">Đừng quên $\pm I$</span></div>`,
            say: "Những điều mang đi thi. Ma trận cấp hai thì nhớ Bài mười tám. Chia trường hợp theo vết. Luôn kiểm tra chiều ngược. Và đừng quên hai nghiệm I và trừ I khi trình bày đáp số. Cảm ơn em đã theo dõi, hẹn gặp lại ở bài sau." }
        ]}
      ]}
    ]
  };
})();
