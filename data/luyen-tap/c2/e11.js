/* Video giải bài — Chương 2, e11: Bài 11 — Giáo trình (A(θ+φ) = A(θ)A(φ), suy ra A(θ)^{-1}) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e11"] = {
    id: "g-e11", title: "Bài 11 — ma trận quay: chứng minh A(θ+φ) = A(θ)A(φ), suy ra ma trận ngược", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 11 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $$A(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$$Chứng minh $A(\theta+\varphi)=A(\theta)A(\varphi)$. <b>Suy ra</b> $A(\theta)^{-1}$.</div>`,
            say: "Chào em. Đây là video giải bài mười một chương hai. Đề cho họ ma trận quay A theta, với dòng một là cos theta, trừ sin theta; dòng hai là sin theta, cos theta. Yêu cầu thứ nhất: chứng minh A của theta cộng phi bằng tích A theta nhân A phi. Yêu cầu thứ hai: suy ra ma trận ngược của A theta." },
          { html: R`<div class="chips"><span class="chip c1">① Chứng minh $A(\theta+\varphi)=A(\theta)A(\varphi)$</span><span class="chip c2">② <b>Suy ra</b> $A(\theta)^{-1}$</span></div><div class="callout">Chữ <b>“suy ra”</b> = phải dùng đẳng thức vừa chứng minh ở ①. Dùng cách khác có thể bị trừ điểm.</div>`,
            say: "Thầy gạch chân hai việc và một chữ quan trọng. Việc một: chứng minh đẳng thức tích. Việc hai: tìm ma trận ngược. Chữ quan trọng là suy ra. Khi đề viết suy ra, em phải dùng kết quả vừa chứng minh ở việc một để tìm ma trận ngược. Nếu em dùng một cách khác hoàn toàn, giám khảo có thể trừ điểm. Thầy sẽ gợi ý ngay: hãy thử chọn phi bằng trừ theta." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 — ma trận quay và các cách", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 4: lũy thừa, ma trận quay</span><span class="chip c2">Dạng 5: ma trận ngược</span></div><div class="callout">Dấu hiệu: họ ma trận có tham số $\theta$ + “suy ra” ⇒ chọn giá trị tham số để tích bằng $I$.</div>`,
            say: "Nhận diện. Bài này nằm giữa dạng bốn, ma trận quay và lũy thừa, và dạng năm, ma trận ngược. Dấu hiệu nhận ra: một họ ma trận phụ thuộc tham số theta, kèm chữ suy ra. Khi đó ta chọn giá trị tham số thích hợp để tích hai ma trận trong họ bằng I, và định nghĩa ma trận ngược cho kết quả." },
          { html: R`<div class="chips"><span class="chip c1">Chứng minh C1: nhân trực tiếp</span><span class="chip c2">Chứng minh C2: hình học, số phức</span></div><div class="chips"><span class="chip c1">Suy ra C1: $\varphi=-\theta$</span><span class="chip c2">Suy ra C2: công thức cấp 2</span><span class="chip c3">Suy ra C3: trực giao</span></div>`,
            say: "Số cách. Phần chứng minh có hai cách: nhân trực tiếp rồi dùng công thức cộng, hoặc nhìn bằng hình học và số phức, chương bốn và chương không. Phần suy ra có ba cách: chọn phi bằng trừ theta, cách bắt buộc; dùng công thức ma trận ngược cấp hai, chương hai Bài mười tám; và dùng tính trực giao, chuyển vị nhân ma trận bằng I. Ta giải trọn tất cả." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Nhân ma trận, ma trận ngược, công thức cộng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — Nhân ma trận</span>Phần tử $(i,k)$ của $XY$ = dòng $i$ của $X$ × cột $k$ của $Y$.</div><div class="box def"><span class="lbl">Lượng giác lớp 11</span>$\cos(a+b)=\cos a\cos b-\sin a\sin b$<br>$\sin(a+b)=\sin a\cos b+\cos a\sin b$</div>`,
            say: "Nhắc lại lý thuyết. Một, chương hai mục hai chấm ba: phần tử dòng i cột k của tích bằng dòng i của ma trận đầu nhân với cột k của ma trận sau. Hai, công thức cộng lượng giác lớp mười một: cos của a cộng b bằng cos a cos b trừ sin a sin b; sin của a cộng b bằng sin a cos b cộng cos a sin b. Hai công cụ này đủ cho phần chứng minh." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — Ma trận ngược</span>$X$ khả nghịch nếu có $Y$ sao cho $XY=I$ <b>và</b> $YX=I$; khi đó $X^{-1}=Y$.</div><div class="callout">Cần kiểm tra <b>cả hai phía</b>.</div>`,
            say: "Ba, chương hai mục hai chấm bốn, định nghĩa ma trận ngược: X khả nghịch nếu tồn tại Y sao cho X Y bằng I và Y X cũng bằng I. Khi đó Y là ma trận ngược của X. Em chú ý: phải kiểm tra cả hai phía, X Y và Y X, không được bỏ phía nào, ít nhất là khi dùng định nghĩa." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 18 · Ch. V §4</span>$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$nếu $ad-bc\neq0$.</div><div class="box def"><span class="lbl">Ch. II §2.5 — Chuyển vị</span>$\,{}^tX$: dòng thành cột. Nếu $\,{}^tX\,X=I$ thì $X^{-1}=\,{}^tX$.</div>`,
            say: "Bốn, công thức ma trận ngược cấp hai: đổi chỗ hai phần tử đường chéo chính, đổi dấu hai phần tử đường chéo phụ, rồi chia cho định thức a d trừ b c. Dùng được khi định thức khác không. Năm, mục hai chấm năm, chuyển vị: dòng thành cột. Nếu chuyển vị của X nhân X bằng I thì ma trận ngược của X chính là chuyển vị của X. Hai công cụ này dành cho cách hai và cách ba của phần suy ra." }
        ]}
      ]},

      /* ================= CHỨNG MINH — CÁCH 1 ================= */
      { sec: "Chứng minh — Cách 1: nhân trực tiếp + công thức cộng", title: "Tính 4 phần tử của tích (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — chứng minh, Cách 1</span>Tính từng phần tử của $A(\theta)A(\varphi)$ bằng dòng nhân cột, dùng công thức cộng.</div>`,
            say: "Phần chứng minh, cách một. Em hãy dừng video và thử làm theo cách này trước. Viết A theta và A phi, nhân từng phần tử bằng dòng nhân cột, nhận ra công thức cộng của cos và sin, và so sánh với A của theta cộng phi. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Dòng của $A(\theta)$ và cột của $A(\varphi)$</span></div>$$A(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$$$$A(\varphi)=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$$`,
            say: "Bước một, viết hai ma trận. A theta có dòng một là cos theta, trừ sin theta; dòng hai là sin theta, cos theta. A phi có dòng một là cos phi, trừ sin phi; dòng hai là sin phi, cos phi. Cột một của A phi là cos phi, sin phi. Cột hai của A phi là trừ sin phi, cos phi." },
          { html: R`<div class="step"><b class="n">2</b><span>Phần tử $(1,1)$: dòng 1 × cột 1</span></div>$$\cos\theta\cos\varphi+(-\sin\theta)\sin\varphi=\cos(\theta+\varphi)$$`,
            say: "Bước hai, phần tử một một, dòng một nhân cột một. Cos theta nhân cos phi, cộng trừ sin theta nhân sin phi. Đó là cos theta cos phi trừ sin theta sin phi, đúng bằng cos của theta cộng phi theo công thức cộng. Phần tử này khớp với A của theta cộng phi." },
          { html: R`<div class="step"><b class="n">3</b><span>Phần tử $(2,1)$: dòng 2 × cột 1</span></div>$$\sin\theta\cos\varphi+\cos\theta\sin\varphi=\sin(\theta+\varphi)$$`,
            say: "Bước ba, phần tử hai một, dòng hai nhân cột một. Sin theta nhân cos phi, cộng cos theta nhân sin phi. Đó đúng là sin của theta cộng phi theo công thức cộng. Phần tử này khớp với phần tử hai một của A của theta cộng phi." },
          { html: R`<div class="step"><b class="n">4</b><span>Phần tử $(1,2)$: dòng 1 × cột 2</span></div>$$\cos\theta(-\sin\varphi)+(-\sin\theta)\cos\varphi=-\sin(\theta+\varphi)$$`,
            say: "Bước bốn, phần tử một hai, dòng một nhân cột hai. Cos theta nhân trừ sin phi, cộng trừ sin theta nhân cos phi. Đặt dấu trừ ra ngoài: trừ của sin theta cos phi cộng cos theta sin phi. Đó là trừ sin của theta cộng phi, khớp với phần tử một hai của A của theta cộng phi." },
          { html: R`<div class="step"><b class="n">5</b><span>Phần tử $(2,2)$: dòng 2 × cột 2</span></div>$$\sin\theta(-\sin\varphi)+\cos\theta\cos\varphi=\cos(\theta+\varphi)$$`,
            say: "Bước năm, phần tử hai hai, dòng hai nhân cột hai. Sin theta nhân trừ sin phi, cộng cos theta nhân cos phi. Viết lại thành cos theta cos phi trừ sin theta sin phi, đó là cos của theta cộng phi. Cả bốn phần tử đều khớp." },
          { html: R`$$A(\theta)A(\varphi)=\begin{pmatrix}\cos(\theta+\varphi)&-\sin(\theta+\varphi)\\\sin(\theta+\varphi)&\cos(\theta+\varphi)\end{pmatrix}=A(\theta+\varphi)$$<div class="callout">Cách 1 ≈ 3 phút. Ý ① xong.</div>`,
            say: "Kết luận: tích A theta nhân A phi có dòng một là cos của theta cộng phi, trừ sin của theta cộng phi; dòng hai là sin và cos của theta cộng phi. Đó chính là A của theta cộng phi. Phần chứng minh xong, mất khoảng ba phút. Bây giờ ta có một đẳng thức mạnh để làm phần suy ra." }
        ]}
      ]},

      /* ================= CHỨNG MINH — CÁCH 2 ================= */
      { sec: "Chứng minh — Cách 2: hình học và số phức", title: "Quay hai lần = quay tổng góc (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — chứng minh, Cách 2</span>$A(\varphi)$ là phép quay nào? Quay góc $\varphi$ rồi quay góc $\theta$ là phép quay nào? Với số phức $e^{i\theta}$ thì sao?</div>`,
            say: "Phần chứng minh, cách hai. Em hãy dừng video và thử làm theo cách này trước. Nghĩ hình học: A theta là phép quay góc theta, quay góc phi rồi quay góc theta thì ra phép quay nào? Và nghĩ số phức: e mũ i theta nhân e mũ i phi bằng gì? Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">Hình học — Ch. IV</span>Ma trận của <b>hợp</b> hai ánh xạ = <b>tích</b> hai ma trận. Quay $\varphi$ rồi quay $\theta$ = quay $\theta+\varphi$ ⇒ $A(\theta)A(\varphi)=A(\theta+\varphi)$.</div>`,
            say: "Hình học, chương bốn. Ma trận của hợp hai ánh xạ tuyến tính bằng tích hai ma trận. Quay góc phi trước, rồi quay góc theta, đơn giản là quay tổng góc theta cộng phi. Vậy tích A theta nhân A phi phải là ma trận của phép quay theta cộng phi, tức là A của theta cộng phi." },
          { html: R`<div class="box def"><span class="lbl">Số phức — Ch. 0</span>$A(\theta)\leftrightarrow e^{i\theta}=\cos\theta+i\sin\theta$ và $e^{i\theta}e^{i\varphi}=e^{i(\theta+\varphi)}$.</div><div class="callout">Dùng để <b>hiểu</b>; khi thi vẫn trình bày Cách 1 (đủ chặt chẽ nhất).</div>`,
            say: "Số phức, chương không. A theta ứng với số phức e mũ i theta, bằng cos theta cộng i sin theta. Tích hai số phức có modul một thì cộng góc: e mũ i theta nhân e mũ i phi bằng e mũ i của theta cộng phi. Cách hai cho ta thấy vì sao đẳng thức đúng, nhưng khi thi em vẫn trình bày cách một vì nó chặt chẽ và không cần giả định gì thêm." }
        ]}
      ]},

      /* ================= SUY RA — CÁCH 1 ================= */
      { sec: "Suy ra — Cách 1: chọn φ = −θ", title: "Dùng đúng kết quả vừa chứng minh (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — suy ra, Cách 1</span>Thay $\varphi=-\theta$ vào $A(\theta+\varphi)=A(\theta)A(\varphi)$. Tìm $A(0)$. Rồi kết luận về ma trận ngược.</div>`,
            say: "Phần suy ra, cách một, cách bắt buộc. Em hãy dừng video và thử làm theo cách này trước. Thay phi bằng trừ theta vào đẳng thức vừa chứng minh. Tính A của không. Rồi đối chiếu với định nghĩa ma trận ngược để kết luận. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Thay $\varphi=-\theta$ vào đẳng thức</span></div>$$A(\theta)A(-\theta)=A(\theta+(-\theta))=A(0)$$`,
            say: "Bước một. Đẳng thức vừa chứng minh đúng với mọi theta và phi, nên ta chọn phi bằng trừ theta. Vế phải trở thành A của theta cộng trừ theta, tức là A của không. Vế trái là A theta nhân A của trừ theta. Vậy A theta nhân A của trừ theta bằng A của không." },
          { html: R`<div class="step"><b class="n">2</b><span>Tính $A(0)$</span></div>$$A(0)=\begin{pmatrix}\cos0&-\sin0\\\sin0&\cos0\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I$$`,
            say: "Bước hai, tính A của không. Cos không bằng một, sin không bằng không. Dòng một là một, trừ không, tức là một, không. Dòng hai là không, một. Đó là ma trận đơn vị I. Vậy A theta nhân A của trừ theta bằng I. Đây là một phía của định nghĩa ma trận ngược." },
          { html: R`<div class="step"><b class="n">3</b><span>Phía còn lại: đổi vai trò, $\theta\to-\theta$, $\varphi\to\theta$</span></div>$$A(-\theta)A(\theta)=A(-\theta+\theta)=A(0)=I$$`,
            say: "Bước ba, phía còn lại. Cũng đẳng thức đó, lần này chọn theta là trừ theta và phi là theta. Vế phải là A của trừ theta cộng theta, tức là A của không, bằng I. Vế trái là A của trừ theta nhân A theta. Vậy A của trừ theta nhân A theta cũng bằng I. Cả hai phía đều bằng I." },
          { html: R`<div class="step"><b class="n">4</b><span>Định nghĩa (Ch. II §2.4)</span></div>$$A(\theta)A(-\theta)=A(-\theta)A(\theta)=I\ \Rightarrow\ A(\theta)^{-1}=A(-\theta)$$`,
            say: "Bước bốn. Theo định nghĩa ma trận ngược ở mục hai chấm bốn, vì tích hai phía đều bằng I nên A theta khả nghịch và ma trận ngược chính là A của trừ theta. Đây đúng là kết quả mà chữ suy ra yêu cầu: ma trận ngược của phép quay góc theta là phép quay góc trừ theta, quay ngược lại." },
          { html: R`<div class="step"><b class="n">5</b><span>Viết ra: $\cos(-\theta)=\cos\theta$, $\sin(-\theta)=-\sin\theta$</span></div>$$A(\theta)^{-1}=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$$`,
            say: "Bước năm, viết ra cụ thể. Cos là hàm chẵn, cos của trừ theta bằng cos theta. Sin là hàm lẻ, sin của trừ theta bằng trừ sin theta. Vậy A của trừ theta có dòng một là cos theta, sin theta; dòng hai là trừ sin theta, cos theta. Chỉ đổi dấu hai ô sin so với A theta. Đây là đáp số." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả ②</span>$$A(\theta)^{-1}=A(-\theta)$$$$=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$$Cách 1 ≈ 1 phút, <b>đúng yêu cầu “suy ra”</b>.</div>`,
            say: "Tóm lại: ma trận ngược của A theta là A của trừ theta, có dòng một là cos theta, sin theta; dòng hai là trừ sin theta, cos theta. Cách một mất khoảng một phút, và dùng đúng kết quả vừa chứng minh. Hai cách sau đây chỉ để em thử lại đáp số trong hai mươi giây." }
        ]}
      ]},

      /* ================= SUY RA — CÁCH 2 ================= */
      { sec: "Suy ra — Cách 2: công thức nghịch đảo cấp 2", title: "Định thức bằng 1 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — suy ra, Cách 2</span>Tính $\det A(\theta)$, rồi dùng công thức ma trận ngược cấp 2.</div>`,
            say: "Phần suy ra, cách hai, dùng công thức ma trận ngược cấp hai. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của A theta, rồi áp dụng công thức: đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia cho định thức. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$\det A(\theta)=\cos\theta\cdot\cos\theta-(-\sin\theta)\sin\theta=\cos^2\theta+\sin^2\theta=1$$`,
            say: "Định thức bằng a d trừ b c. Ở đây a và d đều là cos theta, b là trừ sin theta, c là sin theta. Vậy định thức bằng cos bình phương theta trừ trừ sin theta nhân sin theta, bằng cos bình phương cộng sin bình phương, và theo hệ thức lượng giác cơ bản, bằng một. Định thức khác không nên khả nghịch." },
          { html: R`$$A^{-1}=\dfrac11\begin{pmatrix}\cos\theta&-(-\sin\theta)\\-\sin\theta&\cos\theta\end{pmatrix}=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$$<div class="callout">Trùng Cách 1. Dùng để <b>thử lại</b>, không thay cho chữ “suy ra”.</div>`,
            say: "Áp dụng công thức: đổi chỗ hai phần tử đường chéo, cùng là cos theta nên giữ nguyên. Đổi dấu hai phần tử đường chéo phụ: trừ sin theta thành sin theta, sin theta thành trừ sin theta. Chia cho một thì không đổi. Ra đúng kết quả của cách một. Dùng cách này để thử lại, không dùng để thay cho chữ suy ra." }
        ]}
      ]},

      /* ================= SUY RA — CÁCH 3 ================= */
      { sec: "Suy ra — Cách 3: tính trực giao", title: "Chuyển vị nhân ma trận bằng I (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — suy ra, Cách 3</span>Tính $\,{}^tA(\theta)\,A(\theta)$ và xem có bằng $I$ không.</div>`,
            say: "Phần suy ra, cách ba, tính trực giao. Em hãy dừng video và thử làm theo cách này trước. Viết chuyển vị của A theta, nhân với A theta, xem kết quả có bằng I hay không. Nếu bằng I, em kết luận gì về ma trận ngược? Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$\,{}^tA(\theta)=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$$$$(1,1):\ \cos^2\theta+\sin^2\theta=1$$$$(1,2):\ -\cos\theta\sin\theta+\sin\theta\cos\theta=0$$`,
            say: "Chuyển vị của A theta có dòng một là cos theta, sin theta; dòng hai là trừ sin theta, cos theta. Nhân chuyển vị với A theta. Phần tử một một: cos theta nhân cos theta cộng sin theta nhân sin theta, bằng một. Phần tử một hai: cos theta nhân trừ sin theta cộng sin theta nhân cos theta, bằng không." },
          { html: R`$$(2,1):\ -\sin\theta\cos\theta+\cos\theta\sin\theta=0$$$$(2,2):\ \sin^2\theta+\cos^2\theta=1$$$$\,{}^tA\,A=I\ \Rightarrow\ A^{-1}=\,{}^tA(\theta)$$<div class="callout">Phía kia $A\,{}^tA=I$ tính tương tự.</div>`,
            say: "Phần tử hai một: trừ sin theta nhân cos theta cộng cos theta nhân sin theta, bằng không. Phần tử hai hai: trừ sin theta nhân trừ sin theta cộng cos theta nhân cos theta, bằng một. Vậy chuyển vị nhân A bằng I, và phía kia tính tương tự cũng bằng I. Suy ra ma trận ngược chính là chuyển vị, trùng với hai cách trước." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO? ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Phần / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>CM 1 nhân trực tiếp</td><td>Ch. II §2.3</td><td>≈ 3 phút</td><td>🏆 viết bài</td></tr><tr><td>CM 2 hình học</td><td>Ch. IV, Ch. 0</td><td>≈ 1 phút</td><td>Để hiểu</td></tr><tr><td>Suy ra 1 $\varphi=-\theta$</td><td>Ch. II §2.4</td><td>≈ 1 phút</td><td>🏆 bắt buộc</td></tr><tr><td>Suy ra 2 cấp 2</td><td>Bài 18, Ch. V</td><td>≈ 1 phút</td><td>Thử lại</td></tr><tr><td>Suy ra 3 trực giao</td><td>Ch. II §2.5</td><td>≈ 1 phút</td><td>Thử lại</td></tr></table>`,
            say: "Bảng so sánh. Chứng minh: cách một nhân trực tiếp khoảng ba phút, dùng để viết bài; cách hai hình học khoảng một phút, dùng để hiểu. Suy ra: cách một chọn phi bằng trừ theta, khoảng một phút, bắt buộc vì đề viết chữ suy ra. Cách hai công thức cấp hai và cách ba trực giao, mỗi cách khoảng một phút, dùng để thử lại đáp số." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>CM: <b>nhân trực tiếp</b>. Suy ra: <b>$\varphi=-\theta$</b>. Tổng ≈ 4 phút. Hai cách còn lại dùng để <b>thử lại trong 20 giây</b>.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>“<b>Suy ra</b>” = dùng đẳng thức vừa chứng minh, chọn tham số cho tích về $I$.</div>`,
            say: "Cho bài này: chứng minh bằng nhân trực tiếp, suy ra bằng cách chọn phi bằng trừ theta, tổng khoảng bốn phút. Hai cách còn lại để thử lại đáp số trong hai mươi giây. Quy tắc chung khi gặp chữ suy ra: dùng đúng đẳng thức vừa chứng minh, chọn tham số cho tích của hai ma trận trong họ bằng I. Đừng đổi sang cách khác, dù nó nhanh hơn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại trong 10–30 giây", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box q"><span class="lbl">Thử lại với $\theta=90^\circ$</span>$$A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$$$$A^{-1}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$$$$AA^{-1}=I$$✔</div>`,
            say: "Mẹo thử lại trong hai mươi giây: chọn theta bằng chín mươi độ cho dễ. Khi đó A có dòng một là không, trừ một; dòng hai là một, không. Công thức ma trận ngược cho dòng một là không, một; dòng hai là trừ một, không. Nhân hai ma trận này: phần tử một một là không nhân không cộng trừ một nhân trừ một, bằng một, và các phần tử còn lại cho I. Đáp số đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Quên kiểm <b>cả hai phía</b> $A(\theta)A(-\theta)$ và $A(-\theta)A(\theta)$.<br>② Viết $A(-\theta)$ nhưng quên đổi dấu hai ô sin ($\sin(-\theta)=-\sin\theta$).<br>③ Dùng cách khác khi đề nói “suy ra” — dễ bị trừ điểm.</div>`,
            say: "Ba bẫy hay gặp. Một, quên kiểm tra cả hai phía: A theta nhân A trừ theta, và A trừ theta nhân A theta. Hai, viết A của trừ theta nhưng quên đổi dấu hai ô sin, vì sin của trừ theta bằng trừ sin theta. Ba, khi đề nói suy ra mà em dùng cách khác hẳn, dù đúng vẫn có thể bị trừ điểm, vì đề yêu cầu dùng kết quả câu trước." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều mang đi thi", scenes: [
        { title: "Tóm tắt bài 11", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$$A(\theta)A(\varphi)=A(\theta+\varphi)$$$$A(\theta)^{-1}=A(-\theta)=\,{}^tA(\theta)$$$$=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$$</div>`,
            say: "Tổng kết. Chứng minh bằng nhân trực tiếp và công thức cộng: A theta nhân A phi bằng A của theta cộng phi. Suy ra bằng cách chọn phi bằng trừ theta: A theta nhân A của trừ theta bằng A của không bằng I, và ngược lại, nên ma trận ngược của A theta là A của trừ theta, cũng chính là chuyển vị của A theta." },
          { html: R`<div class="chips"><span class="chip c1">Chứng minh: dòng × cột + công thức cộng</span><span class="chip c2">“Suy ra” ⇒ $\varphi=-\theta$</span><span class="chip c3">Thử lại: $\theta=90^\circ$</span></div>`,
            say: "Những điều mang đi thi. Chứng minh thì nhân trực tiếp, dùng công thức cộng. Gặp chữ suy ra thì dùng đúng đẳng thức vừa chứng minh, chọn phi bằng trừ theta. Muốn thử lại thì chọn theta bằng chín mươi độ, hoặc dùng công thức cấp hai hay tính trực giao. Cảm ơn em đã theo dõi, hẹn gặp lại ở bài sau." }
        ]}
      ]}
    ]
  };
})();
