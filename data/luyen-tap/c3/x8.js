/* Video giải bài — Chương 3, x8: Bài bổ sung 8 — cơ sở và số chiều của không gian ma trận có vết bằng 0 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/x8"] = {
    id: "g-x8", title: "Bài bổ sung 8 — cơ sở và số chiều của không gian các ma trận cấp 2 có vết bằng 0: tham số hóa, Ker(vết), đổi sang tọa độ R^4", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 8</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm cơ sở và số chiều của $W=\{A\in Mat_{\mathbb R}(2):\ a_{11}+a_{22}=0\}$ (ma trận có vết bằng 0).</div>`,
            say: "Chào em. Đây là video của bài bổ sung tám, chương ba. Gọi W là tập các ma trận vuông cấp hai thực A sao cho a một một cộng a hai hai bằng không, tức là ma trận có vết bằng không. Yêu cầu: tìm một cơ sở và số chiều của W." },
          { html: R`<div class="chips"><span class="chip c1">$W\subset Mat_{\mathbb R}(2)$</span><span class="chip c2">1 điều kiện: $a_{11}+a_{22}=0$</span><span class="chip c3">“vết” $=$ tổng đường chéo</span></div><div class="callout">Phần tử của $W$ là <b>ma trận</b>, không phải vector cột. $Mat_{\mathbb R}(2)$ có $\dim=4$ ⇒ $W$ là “một phương trình trong 4 tọa độ”.</div>`,
            say: "Thầy gạch chân. Phần tử của W là ma trận hai nhân hai, không phải vector cột. Không gian Mat hai các ma trận cấp hai có số chiều bằng bốn, vì có bốn ô. Điều kiện chỉ là một phương trình tuyến tính trên bốn ô, nên em có thể dự đoán số chiều của W là ba. Nhưng ta phải chứng minh đầy đủ và tìm cơ sở." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 trong không gian ma trận", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: cơ sở, $\dim$ của không gian cho bởi điều kiện</span><span class="chip c2">Dấu hiệu: “vết bằng 0”, “ma trận có …”</span></div>`,
            say: "Nhận diện. Bài thuộc dạng mười một: tìm cơ sở và số chiều của không gian con cho bởi điều kiện tuyến tính. Điểm khác ví dụ mẫu chỉ là không gian chứa ma trận chứ không phải vector. Quy trình vẫn như cũ: điều kiện thành hệ thuần nhất, ẩn tự do bằng số ẩn trừ hạng, cho từng ẩn tự do bằng một." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tham số hóa trực tiếp — Ch. III §1.2, §2.2</span></div><div class="chips"><span class="chip c2">Cách 2: định lý số chiều $W=\operatorname{Ker}(\operatorname{tr})$ — Ch. IV §1.3</span></div><div class="chips"><span class="chip c3">Cách 3: đổi sang tọa độ $\mathbb R^4$, một phương trình $x_1+x_4=0$ — Ch. III §2.5, Dạng 11</span></div>`,
            say: "Bài có ba cách. Cách một, tham số hóa trực tiếp: viết ma trận tổng quát, thay điều kiện, tách theo các tham số. Dùng chương ba mục một chấm hai và hai chấm hai. Cách hai, dùng định lý số chiều ở chương bốn: W là hạt nhân của ánh xạ vết. Cách ba, đổi ma trận sang tọa độ trong R bốn, khi đó điều kiện thành một phương trình x một cộng x bốn bằng không, rồi dùng quy trình của dạng mười một." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Mat(2), cơ sở, định lý số chiều, tọa độ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.2–2.3 — cho Cách 1</span>$Mat_{\mathbb R}(2)$ có cơ sở $E_{11},E_{12},E_{21},E_{22}$ ($E_{ij}$: ô $(i,j)$ bằng 1, còn lại 0) ⇒ $\dim=4$. Cơ sở của $W$: hệ <b>sinh</b> $W$ và <b>ĐLTT</b>.</div>`,
            say: "Lý thuyết cho cách một. Chương ba mục hai chấm hai và hai chấm ba. Không gian các ma trận hai nhân hai có cơ sở gồm bốn ma trận E một một, E một hai, E hai một, E hai hai, trong đó E i j có ô i j bằng một, các ô còn lại bằng không. Số chiều bằng bốn. Cơ sở của W là hệ vừa sinh ra W, vừa độc lập tuyến tính." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 — cho Cách 2</span>$f$ tuyến tính: $\dim V=\dim\operatorname{Ker}f+\dim\operatorname{Im}f$. Vết $\operatorname{tr}A=a_{11}+a_{22}$ là ánh xạ tuyến tính $Mat_{\mathbb R}(2)\to\mathbb R$.</div>`,
            say: "Lý thuyết cho cách hai. Chương bốn mục một chấm ba, định lý số chiều: số chiều của không gian xuất phát bằng số chiều hạt nhân cộng số chiều ảnh của một ánh xạ tuyến tính. Vết của ma trận, bằng a một một cộng a hai hai, là ánh xạ từ Mat hai vào R. Nó tuyến tính, và W là tập các ma trận có vết bằng không." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.5 — cho Cách 3</span>Tọa độ theo cơ sở $E_{11},E_{12},E_{21},E_{22}$: $A\leftrightarrow(a_{11},a_{12},a_{21},a_{22})\in\mathbb R^4$. Phép đối chiếu giữ cộng, nhân số, <b>ĐLTT</b>, hệ sinh ⇒ giữ $\dim$ và cơ sở.</div>`,
            say: "Lý thuyết cho cách ba. Chương ba mục hai chấm năm, tọa độ. Theo cơ sở E một một, E một hai, E hai một, E hai hai, mỗi ma trận A tương ứng với bộ bốn số a một một, a một hai, a hai một, a hai hai trong R bốn. Phép đối chiếu này giữ phép cộng, phép nhân số, tính độc lập tuyến tính và tính sinh. Vì vậy mọi câu hỏi về cơ sở và số chiều chuyển được từ ma trận sang vector trong R bốn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tham số hóa trực tiếp", title: "Ma trận tổng quát, tách theo a, b, c (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết ma trận $A\in W$ chỉ bằng ba tham số, tách thành tổng các ma trận đơn giản nhân tham số, rồi kiểm sinh và ĐLTT.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận A thuộc W chỉ bằng ba tham số, bằng cách dùng điều kiện vết bằng không. Rồi tách A thành tổng các ma trận đơn giản nhân với tham số. Cuối cùng kiểm các ma trận đó sinh ra W và độc lập tuyến tính. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$A=\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{pmatrix}\in W\iff a_{22}=-a_{11}$</span></div>`,
            say: "Bước một. Ma trận A thuộc W khi và chỉ khi a một một cộng a hai hai bằng không, tức là a hai hai bằng trừ a một một. Bốn ô nhưng chỉ có ba ô tự do: a một một, a một hai, a hai một. Ô a hai hai bị quyết định bởi a một một." },
          { html: R`<div class="step"><b class="n">2</b><span>Đặt $a=a_{11}$, $b=a_{12}$, $c=a_{21}$ (ba tham số tùy ý):</span></div>$$A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$$`,
            say: "Bước hai. Đặt a bằng a một một, b bằng a một hai, c bằng a hai một, ba tham số thực tùy ý. Khi đó mọi ma trận thuộc W có dạng: dòng một a, b; dòng hai c, trừ a. Ngược lại mọi ma trận dạng này đều có vết bằng không, nên thuộc W." },
          { html: R`<div class="step"><b class="n">3</b><span>Tách theo từng tham số:</span></div>$$A=a\begin{pmatrix}1&0\\0&-1\end{pmatrix}+b\begin{pmatrix}0&1\\0&0\end{pmatrix}+c\begin{pmatrix}0&0\\1&0\end{pmatrix}$$`,
            say: "Bước ba, tách theo từng tham số. Phần có a: a nhân ma trận một, không, không, trừ một. Phần có b: b nhân ma trận không, một, không, không. Phần có c: c nhân ma trận không, không, một, không. Cộng lại đúng bằng A." },
          { html: R`<div class="step"><b class="n">4</b><span>Đặt $F_1=E_{11}-E_{22}$, $F_2=E_{12}$, $F_3=E_{21}$. Vết: $1-1=0$, $0$, $0$ ⇒ $F_1,F_2,F_3\in W$</span></div><div class="callout">Bước 3: mọi $A\in W$ là $aF_1+bF_2+cF_3$ ⇒ $W=L(F_1,F_2,F_3)$ (<b>sinh</b>).</div>`,
            say: "Bước bốn. Đặt F một bằng E một một trừ E hai hai, F hai bằng E một hai, F ba bằng E hai một. Vết của F một bằng một trừ một bằng không, vết của F hai và F ba bằng không, nên cả ba thuộc W. Bước ba cho thấy mọi ma trận A thuộc W đều bằng a nhân F một cộng b nhân F hai cộng c nhân F ba. Vậy ba ma trận này sinh ra W." },
          { html: R`<div class="step"><b class="n">5</b><span><b>ĐLTT</b>: $aF_1+bF_2+cF_3=O$ ⇒</span></div>$$\begin{pmatrix}a&b\\c&-a\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}\Rightarrow a=b=c=0$$`,
            say: "Bước năm, kiểm độc lập tuyến tính. Giả sử a F một cộng b F hai cộng c F ba bằng ma trận không. Tổ hợp này chính là ma trận a, b, c, trừ a. Hai ma trận bằng nhau thì các ô bằng nhau: a bằng không, b bằng không, c bằng không. Vậy ba ma trận độc lập tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$\{E_{11}-E_{22},\ E_{12},\ E_{21}\}$ là <b>cơ sở</b> của $W$, $\dim W=3$. Cách 1 ≈ 3 phút (thành thạo ≈ 2 dòng).</div>`,
            say: "Kết luận. Ba ma trận E một một trừ E hai hai, E một hai, E hai một vừa sinh vừa độc lập tuyến tính, nên là cơ sở của W. Vậy số chiều của W bằng ba. Cách một mất khoảng ba phút, và khi đã quen em chỉ cần viết hai dòng: ma trận tổng quát và phần tách theo a, b, c." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm bằng số</span>$A=\begin{pmatrix}2&5\\-3&-2\end{pmatrix}$: vết $=0$ ⇒ $A\in W$; $A=2F_1+5F_2-3F_3$ ✔ (ô $(2,2)$: $-2$ ✔).</div>`,
            say: "Kiểm bằng số. Lấy ma trận hai, năm, trừ ba, trừ hai. Vết bằng hai cộng trừ hai, bằng không, nên thuộc W. Hệ số a bằng hai, b bằng năm, c bằng trừ ba. Hai F một cộng năm F hai trừ ba F ba cho ô một một là hai, ô một hai là năm, ô hai một là trừ ba, ô hai hai là trừ hai. Đúng bằng A." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao không lấy $E_{11}$ và $E_{22}$ riêng lẻ?</span>$\operatorname{tr}E_{11}=1\neq0$, $\operatorname{tr}E_{22}=1\neq0$ ⇒ $E_{11},E_{22}\notin W$. Chỉ có <b>hiệu</b> $E_{11}-E_{22}$ thuộc $W$.</div>`,
            say: "Một chỗ hay nhầm. Có bạn thấy bốn ma trận E ij và lấy luôn E một một, E một hai, E hai một, E hai hai. Nhưng E một một và E hai hai riêng lẻ có vết bằng một, khác không, nên không thuộc W. Chỉ hiệu E một một trừ E hai hai mới có vết bằng không. Cơ sở của W phải nằm trong W." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định lý số chiều: W = Ker(vết)", title: "dim = 4 − 1 = 3, rồi chọn 3 ma trận ĐLTT (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Coi $W=\operatorname{Ker}(\operatorname{tr})$. Chứng minh tr tuyến tính, toàn ánh, rồi dùng định lý số chiều; sau đó chọn 3 ma trận vết 0 độc lập.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Coi W là hạt nhân của ánh xạ vết. Kiểm vết là ánh xạ tuyến tính và toàn ánh, rồi dùng định lý số chiều ở chương bốn. Sau đó chọn ba ma trận vết bằng không, độc lập tuyến tính. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\operatorname{tr}:Mat_{\mathbb R}(2)\to\mathbb R$, $\operatorname{tr}A=a_{11}+a_{22}$. Khi đó $W=\operatorname{Ker}(\operatorname{tr})$</span></div>`,
            say: "Bước một. Xét ánh xạ vết từ Mat hai vào R, vết của A bằng a một một cộng a hai hai. Điều kiện xác định W nói rằng vết của A bằng không. Vậy W chính là hạt nhân của ánh xạ vết." },
          { html: R`<div class="step"><b class="n">2</b><span>Tuyến tính: $\operatorname{tr}(\alpha A+\beta B)=\alpha a_{11}+\beta b_{11}+\alpha a_{22}+\beta b_{22}=\alpha\operatorname{tr}A+\beta\operatorname{tr}B$</span></div>`,
            say: "Bước hai, kiểm vết tuyến tính. Ô một một của alpha A cộng beta B là alpha a một một cộng beta b một một, ô hai hai là alpha a hai hai cộng beta b hai hai. Cộng hai ô đường chéo lại và nhóm theo alpha, beta, ta được alpha nhân vết A cộng beta nhân vết B. Vậy vết là ánh xạ tuyến tính." },
          { html: R`<div class="step"><b class="n">3</b><span>$\operatorname{tr}E_{11}=1\neq0$ ⇒ $\operatorname{Im}(\operatorname{tr})\neq\{0\}$; $\operatorname{Im}\subset\mathbb R$ ($\dim=1$) ⇒ $\operatorname{Im}=\mathbb R$, $\dim\operatorname{Im}=1$</span></div>`,
            say: "Bước ba, tìm ảnh của ánh xạ vết. Vết của E một một bằng một, khác không, nên ảnh không chỉ có số không. Ảnh là không gian con của R, mà R có số chiều một, nên ảnh bằng cả R và có số chiều bằng một. Ta nói ánh xạ vết là toàn ánh." },
          { html: R`<div class="step"><b class="n">4</b><span>Định lý số chiều <i>(Ch. IV §1.3)</i>, $\dim Mat_{\mathbb R}(2)=4$:</span></div>$$4=\dim W+1\ \Rightarrow\ \dim W=3$$`,
            say: "Bước bốn. Áp dụng định lý số chiều, số chiều của Mat hai bằng bốn, bằng số chiều của W cộng số chiều của ảnh, tức là cộng một. Suy ra số chiều của W bằng bốn trừ một, bằng ba. Em thấy chưa cần viết ma trận nào mà đã có số chiều." },
          { html: R`<div class="step"><b class="n">5</b><span>Chọn 3 ma trận vết $0$ hiển nhiên: $F_1=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, $F_2=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $F_3=\begin{pmatrix}0&0\\1&0\end{pmatrix}$</span></div>`,
            say: "Bước năm, tìm cơ sở. Cần ba ma trận độc lập tuyến tính nằm trong W. Chọn F một bằng một, không, không, trừ một, có vết bằng không. F hai là ma trận chỉ có ô một hai bằng một, F ba chỉ có ô hai một bằng một. Hai ma trận này có đường chéo bằng không nên vết bằng không." },
          { html: R`<div class="step"><b class="n">6</b><span><b>ĐLTT</b>: $aF_1+bF_2+cF_3=\begin{pmatrix}a&b\\c&-a\end{pmatrix}=O\Rightarrow a=b=c=0$</span></div>`,
            say: "Bước sáu. Tổ hợp a F một cộng b F hai cộng c F ba là ma trận a, b, c, trừ a. Cho bằng ma trận không thì a, b, c đều bằng không. Vậy ba ma trận độc lập tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>3 ma trận ĐLTT trong $W$, $\dim W=3$ ⇒ cơ sở <i>(Ch. III §2.4)</i>. Cách 2 ≈ 2 phút.</div>`,
            say: "Kết luận. Ba ma trận độc lập tuyến tính nằm trong W mà W có số chiều ba, nên chúng là cơ sở của W. Cách hai mất khoảng hai phút. Lợi thế: số chiều ra không cần giải gì, và em biết trước cần đúng ba ma trận. Nhưng ở bước chọn ma trận, thực chất em vẫn phải nghĩ như cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đổi sang tọa độ R^4: một phương trình x₁ + x₄ = 0", title: "Quy về Dạng 11 trong R^4 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đổi mỗi ma trận thành bộ 4 tọa độ. Viết điều kiện thành một phương trình trong $\mathbb R^4$, giải như Dạng 11, rồi đổi ngược về ma trận.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Đổi mỗi ma trận thành bộ bốn tọa độ trong R bốn. Viết điều kiện vết bằng không thành một phương trình trong R bốn, giải như ở dạng mười một, rồi đổi ngược các vector tìm được về lại ma trận. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$A\leftrightarrow x=(x_1,x_2,x_3,x_4)=(a_{11},a_{12},a_{21},a_{22})$ <i>(Ch. III §2.5)</i></span></div>`,
            say: "Bước một. Đặt tọa độ: x một bằng a một một, x hai bằng a một hai, x ba bằng a hai một, x bốn bằng a hai hai, tức là đọc các ô theo từng dòng. Đây là tọa độ theo cơ sở E một một, E một hai, E hai một, E hai hai, ở chương ba mục hai chấm năm." },
          { html: R`<div class="step"><b class="n">2</b><span>$a_{11}+a_{22}=0\iff x_1+x_4=0$. Vậy $W\leftrightarrow W'=\{x\in\mathbb R^4:\ x_1+x_4=0\}$</span></div>`,
            say: "Bước hai. Điều kiện a một một cộng a hai hai bằng không trở thành x một cộng x bốn bằng không. Vậy W tương ứng với W phẩy, tập các vector trong R bốn thỏa x một cộng x bốn bằng không. Đây đúng là bài của dạng mười một, giống ví dụ mẫu, chỉ khác phương trình." },
          { html: R`<div class="step"><b class="n">3</b><span>$A'=(1\ 0\ 0\ 1)$, hạng $1$ ⇒ ẩn tự do $=4-1=3$ ⇒ $\dim W=\dim W'=3$</span></div><div class="callout">Ẩn trụ $x_1$; ẩn tự do $x_2,x_3,x_4$.</div>`,
            say: "Bước ba. Ma trận hệ số của W phẩy là một, không, không, một, chỉ một dòng khác không, nên hạng bằng một. Số ẩn tự do bằng bốn trừ một, bằng ba. Ẩn trụ là x một, ẩn tự do là x hai, x ba, x bốn. Phép đối chiếu tọa độ giữ số chiều, nên số chiều của W cũng bằng ba." },
          { html: R`<div class="step"><b class="n">4</b><span>Giải ẩn trụ: $x_1=-x_4$. Cho từng ẩn tự do bằng $1$:</span></div><div class="chips"><span class="chip c1">$x_2=1$: $(0,1,0,0)$</span><span class="chip c2">$x_3=1$: $(0,0,1,0)$</span><span class="chip c3">$x_4=1$: $(-1,0,0,1)$</span></div>`,
            say: "Bước bốn. Giải ẩn trụ: x một bằng trừ x bốn. Cho x hai bằng một, các ẩn tự do khác bằng không, ta được vector không, một, không, không. Cho x ba bằng một, được không, không, một, không. Cho x bốn bằng một thì x một bằng trừ một, được vector trừ một, không, không, một." },
          { html: R`<div class="step"><b class="n">5</b><span>Đổi ngược về ma trận (ô $(1,1),(1,2),(2,1),(2,2)$):</span></div><div class="chips"><span class="chip c1">$(0,1,0,0)\to E_{12}$</span><span class="chip c2">$(0,0,1,0)\to E_{21}$</span><span class="chip c3">$(-1,0,0,1)\to E_{22}-E_{11}$</span></div>`,
            say: "Bước năm, đổi ngược về ma trận. Vector không, một, không, không ứng với ma trận có ô một hai bằng một, tức là E một hai. Vector không, không, một, không ứng với E hai một. Vector trừ một, không, không, một ứng với ma trận có ô một một bằng trừ một và ô hai hai bằng một, tức là E hai hai trừ E một một." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3</span>Phép đối chiếu giữ ĐLTT ⇒ $\{E_{12},\ E_{21},\ E_{22}-E_{11}\}$ là cơ sở của $W$, $\dim W=3$. Cách 3 ≈ 3 phút.</div>`,
            say: "Kết luận. Ba vector của W phẩy độc lập tuyến tính, nhìn tọa độ hai, ba, bốn. Phép đối chiếu tọa độ giữ tính độc lập tuyến tính, nên ba ma trận E một hai, E hai một, E hai hai trừ E một một là cơ sở của W. Số chiều bằng ba. Cơ sở này chỉ khác cơ sở ở cách một là đổi dấu ma trận chéo. Cách ba mất khoảng ba phút." },
          { html: R`<div class="callout">Lợi ích: cùng một quy trình cho ma trận, đa thức, hàm… — <b>đổi sang tọa độ rồi dùng Dạng 11</b>. Nhưng với bài này, nó dài hơn Cách 1 vì phải đổi đi rồi đổi về.</div>`,
            say: "Lợi ích của cách ba là một quy trình chung cho mọi không gian: ma trận, đa thức, và nhiều không gian khác, em đổi sang tọa độ rồi áp dụng dạng mười một. Nhưng riêng bài này, nó dài hơn cách một vì phải đổi sang tọa độ rồi đổi ngược về ma trận. Cách một đã tham số hóa trực tiếp trên ma trận nên gọn hơn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 tham số hóa</td><td>Ch. III §1.2, §2.2</td><td>≈ 3 phút</td><td>🏆 mặc định</td></tr><tr><td>2 Ker(tr)</td><td>Ch. IV §1.3</td><td>≈ 2 phút</td><td>cần dim nhanh</td></tr><tr><td>3 tọa độ R⁴</td><td>Ch. III §2.5, Dạng 11</td><td>≈ 3 phút</td><td>quy trình chung</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, tham số hóa trực tiếp, dùng chương ba, khoảng ba phút, thành thạo thì chỉ hai dòng, và là cách mặc định. Cách hai, hạt nhân của ánh xạ vết, dùng chương bốn, khoảng hai phút, khi cần số chiều nhanh. Cách ba, đổi sang tọa độ R bốn, dùng chương ba mục hai chấm năm, khoảng ba phút, dùng quy trình chung của dạng mười một." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: viết $\begin{pmatrix}a&b\\c&-a\end{pmatrix}$ rồi tách theo $a,b,c$ — hai dòng là xong cơ sở và $\dim=3$. Cách 2 chỉ để kiểm số chiều trong 10 giây.</div>`,
            say: "Cho bài này. Cách một là tối ưu: viết ma trận a, b, c, trừ a, rồi tách theo ba tham số. Hai dòng là xong cả cơ sở lẫn số chiều. Cách hai dùng để kiểm lại số chiều trong khoảng mười giây: một điều kiện tuyến tính trên bốn tọa độ thì số chiều bằng ba. Em có thể làm cách một, rồi nói thêm một câu cách hai để chắc chắn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Không gian ma trận / đa thức cho bởi điều kiện: viết phần tử <b>tổng quát</b>, <b>thế điều kiện</b>, <b>tách theo các tham số tự do</b>. Số chiều $=$ (số tọa độ) $-$ (hạng của hệ điều kiện).</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Với không gian ma trận hay đa thức cho bởi điều kiện, em làm ba việc: viết phần tử tổng quát, thế điều kiện vào, rồi tách theo các tham số tự do. Số chiều bằng số tọa độ trừ hạng của hệ điều kiện. Cách này dùng được cho ma trận đối xứng, đa thức có nghiệm cho trước, và nhiều bài khác." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Biết trước $\dim=3$: <b>một</b> điều kiện tuyến tính trên $4$ tọa độ. Tổng quát: $\dim\{A\in Mat(n):\operatorname{tr}A=0\}=n^2-1$.</div>`,
            say: "Mẹo nhìn nhanh. Em biết trước số chiều bằng ba, vì chỉ có một điều kiện tuyến tính trên bốn tọa độ. Tổng quát hơn, các ma trận vuông cấp n có vết bằng không tạo thành không gian có số chiều bằng n bình trừ một. Biết trước đáp số số chiều giúp em kiểm lại số vector của cơ sở ngay khi viết xong." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>• Từng ma trận cơ sở phải có <b>vết $0$</b>: $1-1$, $0$, $0$ ✔.<br>• Đếm: 3 ma trận $=4-1$ ✔.<br>• Một ma trận bất kỳ của $W$, ví dụ $\begin{pmatrix}2&5\\-3&-2\end{pmatrix}$, phải viết được qua cơ sở.</div>`,
            say: "Cách thử lại. Thứ nhất, từng ma trận cơ sở phải có vết bằng không: một trừ một, không, không. Thứ hai, đếm: ba ma trận, đúng bằng bốn trừ một. Thứ ba, lấy một ma trận bất kỳ có vết bằng không, như hai, năm, trừ ba, trừ hai, và thử viết qua cơ sở. Làm được thì cơ sở đúng. Mất khoảng hai mươi giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Lấy $E_{11}$, $E_{22}$ riêng lẻ: vết $=1$, <b>không</b> thuộc $W$.<br>• Chỉ thấy 2 ô “tự do” (vì $a_{11}$, $a_{22}$ liên quan) và kết luận $\dim=2$: sai, ba ô $a_{11},a_{12},a_{21}$ tự do.<br>• Quên chứng minh ĐLTT hoặc sinh.<br>• Lấy $\dim Mat(2)=2$ thay vì $4$.</div>`,
            say: "Các bẫy hay gặp. Một, lấy E một một và E hai hai riêng lẻ làm cơ sở, trong khi vết của chúng bằng một, nên không thuộc W. Hai, thấy hai ô đường chéo liên quan nhau rồi kết luận số chiều bằng hai, sai, vì ba ô a một một, a một hai, a hai một đều tự do. Ba, quên chứng minh sinh hoặc độc lập tuyến tính. Bốn, nhớ nhầm số chiều của Mat hai là hai thay vì bốn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\dim W=3$; cơ sở $\left\{\begin{pmatrix}1&0\\0&-1\end{pmatrix},\ \begin{pmatrix}0&1\\0&0\end{pmatrix},\ \begin{pmatrix}0&0\\1&0\end{pmatrix}\right\}$, tức $E_{11}-E_{22}$, $E_{12}$, $E_{21}$.</div>`,
            say: "Tóm tắt bài bổ sung tám. Số chiều của W bằng ba. Một cơ sở là ba ma trận: một, không, không, trừ một; không, một, không, không; và không, không, một, không. Tức là E một một trừ E hai hai, E một hai, và E hai một. Cơ sở E một hai, E hai một, E hai hai trừ E một một ở cách ba cũng đúng." },
          { html: R`<div class="callout">🎯 Đề thi: không gian ma trận / đa thức cho bởi điều kiện ⇒ phần tử <b>tổng quát</b> ⇒ <b>thế điều kiện</b> ⇒ <b>tách theo tham số</b>. Nhớ: cơ sở phải nằm trong $W$ (vết $0$), và $\dim=3$ (một điều kiện trên 4 tọa độ).</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Với không gian ma trận hoặc đa thức cho bởi điều kiện: viết phần tử tổng quát, thế điều kiện, tách theo các tham số tự do. Nhớ cơ sở phải nằm trong W, tức mỗi ma trận có vết bằng không, và số chiều bằng ba vì có một điều kiện trên bốn tọa độ. Em hãy tự làm lại bài này không xem video, rồi đối chiếu." }
        ]}
      ]}
    ]
  };
})();
