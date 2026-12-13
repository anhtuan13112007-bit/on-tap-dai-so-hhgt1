/* Video giải bài — Chương 4, e2: Bài 2 — Giáo trình (biểu diễn 4 ánh xạ tuyến tính của Bài 1 dạng nhân ma trận) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e2"] = {
    id: "g-e2", title: "Bài 2 — Biểu diễn bốn ánh xạ tuyến tính dưới dạng nhân ma trận", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 2 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Biểu diễn các ánh xạ tuyến tính ở <b>Bài 1</b> dưới dạng nhân ma trận.</div><div class="callout">Đề tham chiếu sang Bài 1: phải <b>tự nhớ lại</b> đề Bài 1.</div>`,
            say: "Chào em. Bài hai của giáo trình chỉ có một câu: biểu diễn các ánh xạ tuyến tính ở bài một dưới dạng nhân ma trận. Đề không chép lại bài một, nên việc đầu tiên là ta nhắc lại các ánh xạ của bài một, và xác định xem ánh xạ nào thật sự tuyến tính, vì chỉ ánh xạ tuyến tính mới viết được dưới dạng nhân ma trận." },
          { html: R`<div class="box ex"><span class="lbl">Các ánh xạ của Bài 1</span>b) $f:\mathbb R^n\to\mathbb R^n$, $f(x)=-x$.<br>c) $f:\mathbb R^2\to\mathbb R^2$, $f(x_1,x_2)=(x_2,x_1)$.<br>d) $f:\mathbb R^n\to\mathbb R^n$, $f(x)=kx$ ($k\gt0$).<br>e) $f(x,y)=(x\cos\varphi-y\sin\varphi,\ x\sin\varphi+y\cos\varphi)$.</div>`,
            say: "Bốn ánh xạ tuyến tính của bài một là: ý b, f của x bằng trừ x, phép đối xứng qua tâm, trên R n. Ý c, f của x một, x hai bằng x hai, x một, phép đối xứng qua phân giác thứ nhất. Ý d, f của x bằng k nhân x với k dương, phép vị tự tỉ số k. Và ý e, phép quay góc phi. Còn ý a, phép tịnh tiến, và ý f, các hàm xy, sin x, e mũ x nhân lô ga của một cộng trị tuyệt đối y, đều không tuyến tính." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao chỉ có 4 ánh xạ?</span>Nếu $f(x)=Ax$ thì $f(O)=A\cdot O=O$. Phép tịnh tiến $f(x)=x+a$ ($a\neq O$) có $f(O)=a\neq O$ ⇒ <b>không</b> viết được dạng $Ax$. Các hàm $xy$, $\sin x$, … cũng không (không tuyến tính).</div>`,
            say: "Vì sao chỉ làm bốn ánh xạ? Vì nếu f của x bằng A nhân x thì f của gốc bằng A nhân vectơ không, bằng vectơ không. Phép tịnh tiến có f của gốc bằng a khác không, nên không thể viết dưới dạng ma trận nhân x. Các hàm xy hay sin x cũng không tuyến tính nên không có ma trận. Đề đã gợi ý: có bốn ánh xạ tuyến tính, đó là ý b, c, d, e." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 — ma trận chuẩn", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 2 — Ma trận chuẩn</span>Cho $f:K^n\to K^m$ tuyến tính, tìm $A$ để $f(x)=Ax$. Hai cách chính: <b>cột $j$ = $f(e_j)$</b> hoặc <b>đọc theo dòng</b>.</div><div class="chips"><span class="chip c1">Cách 1: cột = $f(e_j)$</span><span class="chip c2">Cách 2: đọc dòng</span></div>`,
            say: "Bài hai là dạng hai quen thuộc: cho ánh xạ tuyến tính từ K n vào K m, tìm ma trận A sao cho f của x bằng A nhân x. Có hai cách. Cách một: cột thứ j của A là f của e j. Cách hai: đọc dòng thứ i của A là các hệ số của x một đến x n trong tọa độ thứ i. Hôm nay ta làm cả bốn ánh xạ b, c, d, e bằng cả hai cách để so sánh." },
          { html: R`<div class="box"><span class="lbl">Điểm đặc biệt của bài này</span>b) và d) là ánh xạ trên $\mathbb R^n$ với $n$ <b>tổng quát</b> ⇒ ma trận cỡ $n\times n$ viết gọn bằng $I_n$: $-I_n$ và $kI_n$.</div>`,
            say: "Điểm đặc biệt của bài này: ý b và ý d không cho số chiều cụ thể, mà là R n với n bất kỳ. Vì vậy ta không viết từng phần tử mà dùng ma trận đơn vị I n: ma trận của f bằng trừ x là trừ I n, ma trận của phép vị tự là k nhân I n. Đây là mẹo trình bày gọn mà vẫn đúng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho hai cách", scenes: [
        { title: "Ma trận chuẩn và ma trận đơn vị", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.2, ví dụ c</span>Với $f:K^n\to K^m$ tuyến tính, $f(x)=Ax$ trong đó $$A=\big(f(e_1)\ \cdots\ f(e_n)\big)\in Mat_K(m,n)$$ (cột $j$ là $f(e_j)$), $e_j=(0,\dots,1,\dots,0)$.</div>`,
            say: "Lý thuyết cần dùng thứ nhất: mục hai chấm hai, ví dụ c. Với f tuyến tính từ K n vào K m, ma trận chuẩn A có n cột, cột thứ j là f của e j, và có m dòng. Vectơ e j có số một ở vị trí thứ j và không ở các vị trí khác. Đây là nền tảng của Cách một, và Bài ba của giáo trình chứng minh điều này." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — ma trận đơn vị</span>$I_n$ có <b>cột $j$ là $e_j$</b>. Do đó $(-I_n)$ có cột $j$ là $-e_j$, và $(kI_n)$ có cột $j$ là $ke_j$. $$I_n x=x,\qquad(kI_n)x=kx.$$</div>`,
            say: "Lý thuyết thứ hai, chương hai: ma trận đơn vị I n có cột thứ j chính là e j. Suy ra ma trận trừ I n có cột thứ j là trừ e j, còn ma trận k nhân I n có cột thứ j là k nhân e j. Và dĩ nhiên I n nhân x bằng x, nên k nhân I n nhân x bằng k nhân x." },
          { html: R`<div class="box pf"><span class="lbl">Ch. II — dòng nhân cột</span>$(AX)_i=a_{i1}x_1+\cdots+a_{in}x_n$: tọa độ thứ $i$ của $Ax$ = (dòng $i$ của $A$) nhân $X$. Nên <b>dòng $i$ = hệ số</b> của $x_1,\dots,x_n$ trong tọa độ thứ $i$ của $f(x)$.</div>`,
            say: "Lý thuyết thứ ba, cũng ở chương hai: tọa độ thứ i của A nhân X bằng a i một nhân x một, cộng, và cứ thế đến a i n nhân x n. Đọc ngược lại, nếu tọa độ thứ i của f của x là một biểu thức bậc nhất theo x một đến x n, thì các hệ số của biểu thức đó chính là dòng thứ i của A. Đó là Cách hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Cột j là f(e_j)", title: "Tính ảnh vectơ đơn vị rồi xếp cột (≈ 1 phút / ánh xạ)", scenes: [
        { title: "Ý b) f(x) = −x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>$f(x)=-x$ trên $\mathbb R^n$. Tính $f(e_j)$ và viết ma trận.</div>`,
            say: "Cách một, ý b. Em hãy dừng video lại, tự tính f của e j với f của x bằng trừ x trên R n, rồi xếp các ảnh thành các cột của ma trận. Hãy nghĩ xem ma trận này có tên gọi quen thuộc nào không. Làm xong rồi bấm tiếp nhé.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(e_j)=-e_j$ với mọi $j=1,\dots,n$.</span></div><div class="callout">Cột $j$ của $A$ là $-e_j$: số $-1$ ở vị trí $j$, các vị trí khác $0$.</div>`,
            say: "Bước một. Với mỗi j từ một đến n, f của e j bằng trừ e j, vì f của x bằng trừ x. Vậy cột thứ j của A là trừ e j, tức là số trừ một ở vị trí j và số không ở các vị trí còn lại." },
          { html: R`$$A=\begin{pmatrix}-1&0&\cdots&0\\0&-1&\cdots&0\\\vdots&&\ddots&\vdots\\0&0&\cdots&-1\end{pmatrix}=-I_n$$<div class="ans-line">$f(x)=(-I_n)x$</div>`,
            say: "Bước hai. Xếp n cột lại, ta được ma trận có trừ một trên đường chéo và không ở mọi chỗ khác. Đó chính là trừ I n. Vậy f của x bằng trừ I n nhân x. Kiểm tra: trừ I n nhân x bằng trừ I n x, bằng trừ x. Đúng." }
        ]},
        { title: "Ý c) f(x₁, x₂) = (x₂, x₁)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>$f(x_1,x_2)=(x_2,x_1)$. Tính $f(e_1)$, $f(e_2)$.</div>`,
            say: "Ý c. Em hãy dừng video lại, tính f của e một và f của e hai với f của x một, x hai bằng x hai, x một, rồi xếp thành hai cột của ma trận. Làm xong rồi bấm tiếp nhé.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(e_1)=f(1,0)=(0,1)$ — đổi chỗ hai tọa độ.</span></div><div class="step"><b class="n">B2</b><span>$f(e_2)=f(0,1)=(1,0)$.</span></div>`,
            say: "Bước một. f của e một, tức f của một, không, đổi chỗ hai tọa độ nên bằng không, một. Bước hai. f của e hai, tức f của không, một, bằng một, không. Phép đối xứng qua phân giác thứ nhất chỉ việc đổi chỗ x một và x hai, nên hai vectơ đơn vị đổi chỗ cho nhau." },
          { html: R`$$A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$<div class="ans-line">$f\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}$</div>`,
            say: "Bước ba. Cột thứ nhất là f của e một bằng không, một. Cột thứ hai là f của e hai bằng một, không. Ma trận A bằng không, một, một, không. Kiểm tra: không nhân x một cộng một nhân x hai bằng x hai; một nhân x một cộng không nhân x hai bằng x một. Đúng với công thức đề." }
        ]},
        { title: "Ý d) f(x) = kx", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý d)</span>$f(x)=kx$ trên $\mathbb R^n$, $k\gt0$. Viết ma trận.</div>`,
            say: "Ý d. Phép vị tự tỉ số k trên R n. Em hãy dừng video, thử làm tương tự ý b nhưng thay trừ một bằng k.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(e_j)=ke_j$ ⇒ cột $j$ của $A$ là $ke_j$.</span></div>$$A=\begin{pmatrix}k&0&\cdots&0\\0&k&\cdots&0\\\vdots&&\ddots&\vdots\\0&0&\cdots&k\end{pmatrix}=kI_n$$`,
            say: "Lời giải. f của e j bằng k nhân e j, nên cột thứ j của A là k nhân e j: số k ở vị trí j và không ở chỗ khác. Xếp n cột lại, ta được ma trận có k trên đường chéo, không ở nơi khác, tức là k nhân I n." },
          { html: R`<div class="ans-line">$f(x)=(kI_n)x$</div><div class="callout">Ý b) là trường hợp $k=-1$ của ý d).</div>`,
            say: "Vậy f của x bằng k I n nhân x. Em để ý ý b chỉ là trường hợp đặc biệt của ý d với k bằng trừ một: trừ I n chính là k I n khi k bằng trừ một. Nhìn ra mối liên hệ này giúp em làm hai ý trong một lần." }
        ]},
        { title: "Ý e) Phép quay góc φ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý e)</span>Phép quay góc $\varphi$. Tính $f(1,0)$ và $f(0,1)$ từ công thức đề.</div>`,
            say: "Ý e, phép quay góc phi. Em hãy dừng video, thay một, không rồi không, một vào công thức của đề để tìm hai cột của ma trận. Em đã gặp đúng ví dụ này ở video dạng hai.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(1,0)=(1\cdot\cos\varphi-0,\ 1\cdot\sin\varphi+0)=(\cos\varphi,\ \sin\varphi)$.</span></div>`,
            say: "Bước một. Thay x bằng một, y bằng không vào công thức: thành phần thứ nhất là một nhân cô sin phi trừ không nhân sin phi, bằng cô sin phi; thành phần thứ hai là một nhân sin phi cộng không nhân cô sin phi, bằng sin phi. Vậy f của e một bằng cô sin phi, sin phi." },
          { html: R`<div class="step"><b class="n">B2</b><span>$f(0,1)=(0-1\cdot\sin\varphi,\ 0+1\cdot\cos\varphi)=(-\sin\varphi,\ \cos\varphi)$.</span></div>`,
            say: "Bước hai. Thay x bằng không, y bằng một: thành phần thứ nhất là không nhân cô sin phi trừ một nhân sin phi, bằng trừ sin phi; thành phần thứ hai là không nhân sin phi cộng một nhân cô sin phi, bằng cô sin phi. Vậy f của e hai bằng trừ sin phi, cô sin phi." },
          { html: R`$$A=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$$<div class="ans-line">$f\begin{pmatrix}x\\y\end{pmatrix}=A\begin{pmatrix}x\\y\end{pmatrix}$</div>`,
            say: "Bước ba. Xếp hai vectơ vừa tìm thành hai cột, ta được ma trận quay. Dòng một là cô sin phi, trừ sin phi. Dòng hai là sin phi, cô sin phi. Vậy phép quay viết được dưới dạng ma trận nhân cột x, y." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đọc theo dòng", title: "Đọc hệ số của từng tọa độ (≈ 15 giây / ánh xạ)", scenes: [
        { title: "Cả bốn ý bằng cách đọc dòng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Không tính $f(e_j)$, chỉ nhìn công thức: viết lại cả 4 ma trận b), c), d), e) bằng cách đọc theo dòng.</div>`,
            say: "Cách hai. Em hãy dừng video, thử viết lại cả bốn ma trận chỉ bằng cách nhìn công thức: dòng thứ i của ma trận là hệ số của các biến trong tọa độ thứ i. Em sẽ thấy nhanh hơn Cách một rất nhiều.", wait: 90 },
          { html: R`<div class="step"><b class="n">b)</b><span>Tọa độ thứ $i$ của $-x$ là $-x_i=0\cdot x_1+\cdots+(-1)\cdot x_i+\cdots+0\cdot x_n$.</span></div><div class="ans-line">Dòng $i$: $-1$ ở vị trí $i$, còn lại $0$ ⇒ $A=-I_n$</div>`,
            say: "Ý b. Tọa độ thứ i của trừ x là trừ x i. Viết đầy đủ là không nhân x một, cộng, và cứ thế, trừ một nhân x i, cộng, đến không nhân x n. Vậy dòng thứ i có số trừ một ở vị trí i và không ở chỗ khác. Mọi dòng như vậy ghép lại là trừ I n." },
          { html: R`<div class="step"><b class="n">c)</b><span>Tọa độ 1: $x_2=0\cdot x_1+1\cdot x_2$; tọa độ 2: $x_1=1\cdot x_1+0\cdot x_2$.</span></div><div class="ans-line">$A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$</div>`,
            say: "Ý c. Tọa độ thứ nhất của f là x hai, tức là không nhân x một cộng một nhân x hai, nên dòng một là không, một. Tọa độ thứ hai là x một, tức là một nhân x một cộng không nhân x hai, nên dòng hai là một, không. Ma trận A bằng không, một, một, không, giống Cách một." },
          { html: R`<div class="step"><b class="n">d)</b><span>Tọa độ thứ $i$ của $kx$ là $kx_i$ ⇒ dòng $i$: $k$ ở vị trí $i$.</span></div><div class="ans-line">$A=kI_n$</div>`,
            say: "Ý d. Tọa độ thứ i của k nhân x là k nhân x i, nên dòng thứ i có số k ở vị trí i và không ở chỗ khác. Ghép các dòng lại ta được k nhân I n. Hoàn toàn giống ý b, chỉ thay trừ một bằng k." },
          { html: R`<div class="step"><b class="n">e)</b><span>Tọa độ 1: $x\cos\varphi-y\sin\varphi$ ⇒ dòng 1 $=(\cos\varphi,-\sin\varphi)$.<br>Tọa độ 2: $x\sin\varphi+y\cos\varphi$ ⇒ dòng 2 $=(\sin\varphi,\cos\varphi)$.</span></div>`,
            say: "Ý e. Tọa độ thứ nhất là x cô sin phi trừ y sin phi, hệ số của x là cô sin phi, hệ số của y là trừ sin phi, nên dòng một là cô sin phi, trừ sin phi. Tọa độ thứ hai là x sin phi cộng y cô sin phi, nên dòng hai là sin phi, cô sin phi." },
          { html: R`<div class="ans-line">b) $-I_n$; c) $\begin{pmatrix}0&1\\1&0\end{pmatrix}$; d) $kI_n$;<br>e) $\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$</div><div class="callout">Cả 4 ý chỉ mất chưa đầy 1 phút.</div>`,
            say: "Tổng hợp đáp số: ý b là trừ I n; ý c là ma trận không, một, một, không; ý d là k I n; ý e là ma trận quay. Cả bốn ý bằng Cách hai chỉ mất chưa đầy một phút, trong khi Cách một mất khoảng một phút cho mỗi ý. Kết quả của hai cách trùng nhau, đó cũng là phép thử lẫn nhau." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Cột $=f(e_j)$</td><td>Ch. IV §2.2</td><td>≈ 1 phút / ý</td><td>Mô tả bằng lời, hình học</td></tr><tr><td>2. Đọc dòng</td><td>Ch. IV §1.2, Ch. II</td><td>≈ 15 giây / ý</td><td>Có công thức tọa độ</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng mục hai chấm hai của chương bốn, khoảng một phút cho mỗi ánh xạ, dùng khi đề mô tả bằng lời hay hình học. Cách hai dùng ví dụ một chấm hai và phép nhân dòng với cột ở chương hai, khoảng mười lăm giây mỗi ánh xạ, dùng khi có sẵn công thức tọa độ." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Cả 4 ánh xạ đều có công thức tọa độ ⇒ <b>Cách 2</b>. Với $f(x)=-x$ và $kx$ viết gọn <b>$-I_n$, $kI_n$</b> — không cần liệt kê từng phần tử.</div>`,
            say: "Cho bài này: cả bốn ánh xạ đều có công thức tọa độ, nên Cách hai là nhanh nhất. Với f của x bằng trừ x và k x, em viết gọn là trừ I n và k I n, không cần liệt kê từng phần tử. Riêng ý e có thể thêm một dòng kiểm tra bằng Cách một, f của một, không bằng cột thứ nhất." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Có công thức tọa độ ⇒ đọc <b>dòng</b>.<br>② Phép hình học chỉ mô tả bằng lời ⇒ <b>cột</b> $=f(e_j)$.<br>③ Vị tự, đối xứng tâm ⇒ ma trận <b>vô hướng</b> $\lambda I_n$ (không phụ thuộc cơ sở).</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: có công thức tọa độ thì đọc theo dòng. Hai: đề chỉ mô tả bằng lời thì tìm ảnh của các vectơ đơn vị rồi xếp cột. Ba: nếu là phép vị tự hay đối xứng tâm thì ma trận chính là lambda nhân I n, ma trận vô hướng, và nó không phụ thuộc vào việc chọn cơ sở." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Nhân $A$ với $(1,1,\dots,1)^T$ — kết quả là <b>tổng các cột</b> — và so với $f(1,1,\dots,1)$. Với ý c): $A(1,1)^T=(1,1)^T$ ✔. Với ý d): $A(1,\dots,1)^T=(k,\dots,k)^T$ ✔.</div>`,
            say: "Mẹo thử lại nhanh. Nhân ma trận A với cột toàn số một, kết quả chính là tổng các cột của A. So nó với f của vectơ toàn một. Ví dụ ý c, A nhân một, một bằng một, một, và f của một, một cũng bằng một, một: đúng. Ý d, A nhân vectơ toàn một bằng vectơ toàn k, và f của vectơ toàn một cũng vậy: đúng." },
          { html: R`<div class="box"><span class="lbl">Kiểm tra bằng tính chất</span>b), d): ma trận <b>đường chéo</b>, mọi vectơ là hướng riêng.<br>c): $A^2=I$, $\det A=-1$ (đối xứng trục).<br>e): $\det A=\cos^2\varphi+\sin^2\varphi=1$ (quay).</div>`,
            say: "Kiểm tra bằng tính chất hình học. Ý b và d là ma trận đường chéo thuần túy. Ý c là phép đối xứng nên bình phương ma trận bằng ma trận đơn vị và định thức bằng trừ một: thật vậy, không nhân không trừ một nhân một bằng trừ một. Ý e là phép quay nên định thức bằng cô sin bình phương cộng sin bình phương, bằng một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — xếp dòng thay cột</span>Ý e): xếp $f(e_1),f(e_2)$ thành dòng được $\,{}^tA$ — phép quay góc $-\varphi$, <b>sai</b>. Ý c) thì không phát hiện được vì $A$ đối xứng!</div>`,
            say: "Bẫy thứ nhất: xếp ảnh của vectơ đơn vị thành dòng thay vì cột. Với ý e, em sẽ nhận được ma trận chuyển vị, tức phép quay ngược chiều, sai. Nguy hiểm hơn, ở ý c ma trận là đối xứng nên làm sai vẫn ra đúng đáp số; em dễ tưởng cách làm của mình đúng và mang thói quen sai sang ý e. Luôn xếp thành cột." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — chép thiếu và quên điều kiện</span>• Phải ghi $f(x)=Ax$ chứ không chỉ viết $A$.<br>• Ý b), d): ghi rõ $I_n$ là ma trận đơn vị cỡ $n\times n$.<br>• Ý a), f) của Bài 1 <b>không</b> có ma trận — đừng cố viết.</div>`,
            say: "Bẫy thứ hai về cách trình bày. Một: phải viết rõ f của x bằng A nhân x, chứ không chỉ viết ma trận A. Hai: ở ý b và d phải nói I n là ma trận đơn vị cỡ n nhân n. Ba: ý a và ý f của bài một không tuyến tính, nên không có ma trận, đừng cố viết. Nếu đề hỏi tất cả các ánh xạ ở bài một, em nên ghi chú vì sao loại hai ý đó." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span><ul><li>b) $-I_n$ &nbsp; c) $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ &nbsp; d) $kI_n$</li><li>e) $\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$</li></ul></div><div class="callout">Cột $j$ = $f(e_j)$ · hoặc đọc dòng: dòng $i$ = hệ số trong tọa độ thứ $i$.</div>`,
            say: "Tóm tắt Bài hai. Đáp số: ý b là trừ I n; ý c là không, một, một, không; ý d là k I n; ý e là ma trận quay góc phi. Phương pháp: cột thứ j là f của e j; hoặc nếu có công thức tọa độ thì đọc dòng thứ i là các hệ số trong tọa độ thứ i." },
          { html: R`<div class="callout">🎯 Đề thi: dùng <b>Cách 2</b>, viết gọn $-I_n$, $kI_n$; thêm một dòng thử bằng $f(e_1)$. Chỉ 4 ánh xạ tuyến tính mới có ma trận.</div>`,
            say: "Chiến lược thi: dùng Cách hai làm lời giải chính, viết gọn trừ I n và k I n, thêm một dòng thử bằng f của e một. Nhớ rằng chỉ ánh xạ tuyến tính mới có ma trận. Hẹn gặp em ở video tiếp theo, bài ba: chứng minh rằng mọi ánh xạ tuyến tính từ K n vào K m đều có dạng nhân ma trận." }
        ]}
      ]}
    ]
  };
})();
