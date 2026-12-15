/* Video giải bài — Chương 3, e13: Bài 13 — Giáo trình (hệ hàm ĐLTT trong C[a,b]) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e13"] = {
    id: "g-e13", title: "Bài 13 — chứng minh hệ hàm độc lập tuyến tính trong C[a,b]", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 13 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong không gian $C[a,b]$ các hàm liên tục trên đoạn $[a,b]$, chứng minh các hệ hàm sau độc lập tuyến tính:<br>a) $e^x,\ e^{2x},\ e^{3x}$.<br>b) $\sin x,\ \cos x,\ e^x$.</div>`,
            say: "Chào em. Đây là video của bài mười ba chương ba. Trong không gian C của a, b gồm các hàm liên tục trên đoạn từ a đến b, ta phải chứng minh hai hệ hàm độc lập tuyến tính. Ý a: e mũ x, e mũ hai x, e mũ ba x. Ý b: sin x, cos x, e mũ x. Ý a đã được làm kỹ trong video dạng bảy, nên ở đây ta nhắc nhanh và dồn thời gian cho ý b." },
          { html: R`<div class="chips"><span class="chip c1">$[a,b]$ là đoạn <b>tùy ý</b> ($a\lt b$)</span><span class="chip c2">Vector không = hàm $\equiv0$ trên $[a,b]$</span><span class="chip c3">a) toàn hàm mũ — b) sin, cos, mũ</span></div><div class="callout">Hai chữ <b>“tùy ý”</b> là cái bẫy: ta không biết $0$ hay $\frac\pi2$ có thuộc $[a,b]$ không.</div>`,
            say: "Thầy gạch chân dữ kiện. Đoạn từ a đến b là đoạn tùy ý, với a nhỏ hơn b. Đề không cho biết đoạn đó có chứa số không hay pi chia hai hay không, nên em không được tùy tiện thay x bằng những giá trị ấy. Ý a gồm toàn hàm mũ, ý b trộn lẫn hàm lượng giác với hàm mũ, nên hai ý sẽ dùng công cụ khác nhau." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 7: ĐLTT trong không gian hàm</span><span class="chip c2">Giả sử tổ hợp $=$ hàm 0 trên $[a,b]$</span></div><div class="box warn"><span class="lbl">Dấu hiệu</span>“Chứng minh hệ hàm ĐLTT trong $C[a,b]$” ⇒ đẳng thức đúng với <b>mọi</b> $x\in[a,b]$ ⇒ đạo hàm / đổi biến / Wronski.</div>`,
            say: "Nhận diện. Đây là dạng bảy, độc lập tuyến tính của hệ hàm. Dấu hiệu: đề yêu cầu chứng minh hệ hàm độc lập tuyến tính trong không gian hàm. Ta giả sử tổ hợp bằng hàm không, tức bằng không với mọi x của đoạn từ a đến b, rồi khai thác điều đó bằng đạo hàm, đổi biến hay định thức Wronski." },
          { html: R`<div class="chips"><span class="chip c1">a1: chia $e^x$, đạo hàm — Ch. III §1.1</span><span class="chip c2">a2: $t=e^x$, đa thức — Ch. 0 §3.5</span></div><div class="chips"><span class="chip c3">b3: đạo hàm hai lần + Cramer — Ch. III §1.1, Ch. V §4.2</span><span class="chip c4">4: Wronski cho cả a), b) — Ch. V §4.6</span></div>`,
            say: "Có bốn cách. Cho ý a: cách một chia cho e mũ x rồi đạo hàm, và cách hai đổi biến t bằng e mũ x. Cho ý b: cách ba, đạo hàm hai lần để khử cặp sin và cos, rồi dùng Cramer cho hệ hai ẩn. Cách bốn, định thức Wronski, làm được cho cả hai ý. Ta giải trọn cả bốn cách, mỗi cách có phần để em tự làm trước." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Hàm 0, Cramer, Wronski", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.1, §2.2</span>Hệ $f_1,f_2,f_3\in C[a,b]$ ĐLTT nếu: $\alpha f_1(x)+\beta f_2(x)+\gamma f_3(x)=0\ \ \forall x\in[a,b]\Rightarrow\alpha=\beta=\gamma=0$. Đẳng thức đúng với <b>mọi</b> $x$ ⇒ lấy đạo hàm được.</div>`,
            say: "Công cụ thứ nhất, chương ba mục một chấm một và hai chấm hai. Hệ ba hàm độc lập tuyến tính nếu từ đẳng thức tổ hợp bằng không với mọi x của đoạn suy ra ba hệ số bằng không. Vì đẳng thức đúng với mọi x trên cả đoạn, ta được lấy đạo hàm hai vế, và đạo hàm cũng bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Cramer</span>Hệ $2\times2$ thuần nhất $\begin{cases}a_{11}\alpha+a_{12}\beta=0\\a_{21}\alpha+a_{22}\beta=0\end{cases}$ có $\det\neq0$ thì chỉ có nghiệm $\alpha=\beta=0$.</div>`,
            say: "Công cụ thứ hai, chương năm mục bốn chấm hai, công thức Cramer cho hệ hai phương trình hai ẩn. Nếu hệ thuần nhất có định thức của ma trận hệ số khác không thì hệ có nghiệm duy nhất, mà vì là hệ thuần nhất nên nghiệm duy nhất đó là không, không. Ta sẽ dùng với hai ẩn anpha và bêta, định thức là trừ sin bình x trừ cos bình x, bằng trừ một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.6 — Wronski</span>$W(x)=\det$ của ma trận có dòng 1: $f_i$; dòng 2: $f_i'$; dòng 3: $f_i''$. Nếu $\exists x_0\in[a,b]$: $W(x_0)\neq0$ ⇒ ĐLTT. <b>Chỉ điều kiện đủ.</b></div>`,
            say: "Công cụ thứ ba, chương năm mục bốn chấm sáu, định thức Wronski. Xếp các hàm ở dòng một, đạo hàm cấp một ở dòng hai, đạo hàm cấp hai ở dòng ba. Chỉ cần định thức khác không tại một điểm của đoạn thì hệ độc lập tuyến tính. Em nhớ đây là điều kiện đủ, không phải điều kiện cần." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 và đạo hàm</span>Đa thức bậc $\le n$ có vô số nghiệm ⇒ đa thức 0. Đạo hàm: $(e^{kx})'=ke^{kx}$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$.</div>`,
            say: "Công cụ thứ tư là kiến thức cũ. Đa thức bậc nhỏ hơn hoặc bằng n có vô số nghiệm thì là đa thức không, chương không mục ba chấm năm. Và các đạo hàm lớp mười hai: đạo hàm của e mũ k x là k e mũ k x, đạo hàm của sin x là cos x, đạo hàm của cos x là trừ sin x." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: chia eˣ rồi đạo hàm", title: "Khử dần (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Giả sử $\alpha e^x+\beta e^{2x}+\gamma e^{3x}=0$ trên $[a,b]$. Chia $e^x$, đạo hàm, chia $e^x$, đạo hàm ⇒ $\gamma,\beta,\alpha$.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Giả sử tổ hợp bằng không trên đoạn từ a đến b. Chia cho e mũ x, lấy đạo hàm, chia cho e mũ x, lấy đạo hàm lần nữa, rồi suy ra lần lượt gamma, bêta, anpha. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Chia $e^x>0$: $\ \alpha+\beta e^x+\gamma e^{2x}=0$; đạo hàm: $\ \beta e^x+2\gamma e^{2x}=0$.</span></div>`,
            say: "Bước một: chia hai vế cho e mũ x, được anpha cộng bêta e mũ x cộng gamma e mũ hai x bằng không. Đạo hàm hai vế, hằng số anpha biến mất, ta được bêta e mũ x cộng hai gamma e mũ hai x bằng không. Phép chia hợp lệ vì e mũ x luôn dương." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia $e^x$: $\ \beta+2\gamma e^x=0$; đạo hàm: $\ 2\gamma e^x=0$ ⇒ $\gamma=0$ (lấy $x=a$).</span></div>`,
            say: "Bước hai: chia thêm một lần cho e mũ x, được bêta cộng hai gamma e mũ x bằng không. Đạo hàm, được hai gamma e mũ x bằng không với mọi x trong đoạn. Lấy x bằng a, một điểm thuộc đoạn, e mũ a dương nên gamma bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Thế ngược: $\beta=0$, rồi $\alpha=0$ ⇒ ĐLTT. Ý a, Cách 1 ≈ 3 phút.</span></div>`,
            say: "Bước ba: gamma bằng không thay vào bước hai thì bêta bằng không. Cả hai thay vào bước một thì anpha bằng không. Vậy ba hàm độc lập tuyến tính. Cách một mất khoảng ba phút. Cách này đã được làm chi tiết từng dòng trong video dạng bảy, nên ở đây ta đi nhanh." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: t = eˣ, đa thức có vô số nghiệm", title: "Cách nhanh nhất cho ý a (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Đặt $t=e^x$ và đếm số nghiệm của đa thức $\alpha t+\beta t^2+\gamma t^3$ theo $t$.</div>`,
            say: "Ý a, cách hai. Em hãy dừng video và thử làm theo cách này trước. Đặt t bằng e mũ x. Đẳng thức trở thành một đa thức theo t bậc ba. Hãy xét xem đa thức đó có bao nhiêu nghiệm khi x chạy trên đoạn từ a đến b. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$t=e^x$: $\ \alpha t+\beta t^2+\gamma t^3=0$ với mọi $t\in[e^a,e^b]$ (vô số $t$).</span></div>`,
            say: "Bước một: đặt t bằng e mũ x. Khi x chạy hết đoạn từ a đến b thì t chạy khắp đoạn từ e mũ a đến e mũ b, có vô số giá trị. Đẳng thức trở thành anpha t cộng bêta t bình cộng gamma t lập phương bằng không tại vô số giá trị của t." },
          { html: R`<div class="step"><b class="n">2</b><span>Đa thức bậc $\le3$ có vô số nghiệm ⇒ đa thức 0 ⇒ $\alpha=\beta=\gamma=0$. Ý a, Cách 2 ≈ 1 phút.</span></div>`,
            say: "Bước hai: một đa thức bậc nhỏ hơn hoặc bằng ba mà có vô số nghiệm thì phải là đa thức không, nên cả ba hệ số bằng không. Chỉ ba dòng, khoảng một phút. Với hệ chỉ toàn hàm mũ e mũ k x, đây là cách tối ưu. Còn ý b có sin và cos, đổi biến t bằng e mũ x không giúp được, nên ta cần cách khác." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: đạo hàm hai lần + Cramer", title: "Khử cặp sin–cos (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Giả sử $\alpha\sin x+\beta\cos x+\gamma e^x=0$ (1). Đạo hàm hai lần ⇒ (2). Cộng (1) và (2) để khử $\sin,\cos$; tìm $\gamma$; rồi xử lý cặp $\alpha,\beta$.</div>`,
            say: "Ý b, cách ba. Em hãy dừng video và thử làm theo cách này trước. Gọi đẳng thức tổ hợp là phương trình một. Lấy đạo hàm hai lần, sin và cos đổi dấu cả hai. Hãy cộng phương trình một với phương trình sau hai lần đạo hàm để khử sin và cos, tìm gamma. Rồi tìm anpha và bêta. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $\alpha\sin x+\beta\cos x+\gamma e^x=0\quad(1)$ với mọi $x\in[a,b]$.</span></div><div class="callout">Không chia cho $\sin x$ hay $\cos x$ — chúng có thể bằng $0$.</div>`,
            say: "Bước một: giả sử anpha sin x cộng bêta cos x cộng gamma e mũ x bằng không với mọi x thuộc đoạn từ a đến b, gọi là phương trình một. Ở ý b, em đừng chia hai vế cho sin x hay cos x, vì chúng có thể bằng không tại một số điểm. Công cụ an toàn là đạo hàm." },
          { html: R`<div class="step"><b class="n">2</b><span>Đạo hàm lần 1: $\ \alpha\cos x-\beta\sin x+\gamma e^x=0\quad(1')$</span></div>`,
            say: "Bước hai: đạo hàm hai vế lần thứ nhất. Đạo hàm của sin x là cos x, của cos x là trừ sin x, của e mũ x là e mũ x. Ta được anpha cos x trừ bêta sin x cộng gamma e mũ x bằng không, gọi là phương trình một phẩy. Phương trình này sẽ hữu ích ở phần sau." },
          { html: R`<div class="step"><b class="n">3</b><span>Đạo hàm lần 2: $\ -\alpha\sin x-\beta\cos x+\gamma e^x=0\quad(2)$</span></div>`,
            say: "Bước ba: đạo hàm thêm một lần nữa, từ phương trình một phẩy. Đạo hàm của anpha cos x là trừ anpha sin x. Đạo hàm của trừ bêta sin x là trừ bêta cos x. Đạo hàm của gamma e mũ x vẫn là gamma e mũ x. Ta được phương trình hai: trừ anpha sin x trừ bêta cos x cộng gamma e mũ x bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>(1) + (2): $\ 2\gamma e^x=0$ ⇒ $\gamma=0$ ($e^x>0$, lấy $x=a$).</span></div><div class="callout">$\sin$ và $\cos$ <b>khử sạch</b> nhờ đổi dấu hai lần; $e^x$ không đổi.</div>`,
            say: "Bước bốn: cộng phương trình một với phương trình hai. Các số hạng anpha sin x và trừ anpha sin x triệt tiêu nhau, bêta cos x và trừ bêta cos x cũng triệt tiêu, còn gamma e mũ x cộng gamma e mũ x bằng hai gamma e mũ x. Vậy hai gamma e mũ x bằng không, mà e mũ x dương nên gamma bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Với $\gamma=0$: (1) và (1′) cho hệ ẩn $(\alpha,\beta)$:</span></div>$$\begin{cases}\alpha\sin x+\beta\cos x=0&(3)\\ \alpha\cos x-\beta\sin x=0&(4)\end{cases}$$`,
            say: "Bước năm: thay gamma bằng không vào phương trình một và phương trình một phẩy. Ta có hệ hai phương trình hai ẩn anpha và bêta, đánh số ba và bốn. Phương trình ba: anpha sin x cộng bêta cos x bằng không. Phương trình bốn: anpha cos x trừ bêta sin x bằng không. Hệ này đúng với mọi x, nên đúng tại một điểm x cố định bất kỳ thuộc đoạn." },
          { html: R`<div class="step"><b class="n">6</b><span>Định thức hệ số: $\begin{vmatrix}\sin x&\cos x\\\cos x&-\sin x\end{vmatrix}=-\sin^2x-\cos^2x=-1\neq0$</span></div>`,
            say: "Bước sáu: tính định thức của ma trận hệ số, theo Cramer ở chương năm mục bốn chấm hai. Sin x nhân trừ sin x bằng trừ sin bình x. Trừ đi cos x nhân cos x, tức trừ cos bình x. Tổng bằng trừ sin bình x trừ cos bình x, bằng trừ một, vì sin bình cộng cos bình bằng một. Định thức khác không, với mọi x." },
          { html: R`<div class="callout">$\det=-1\neq0$ ⇒ hệ thuần nhất chỉ có nghiệm $\alpha=\beta=0$ (Cramer).<br>Cùng $\gamma=0$ ⇒ hệ <b>ĐLTT</b>. Ý b, Cách 3 ≈ 4 phút.</div>`,
            say: "Kết luận: định thức bằng trừ một, khác không, nên theo Cramer hệ thuần nhất chỉ có nghiệm không, không, tức anpha bằng không và bêta bằng không. Kết hợp với gamma bằng không, ba hệ số đều bằng không, nên hệ sin x, cos x, e mũ x độc lập tuyến tính. Điểm đáng chú ý: định thức không phụ thuộc x, nên không bao giờ lo trường hợp bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Cách kết thúc khác (không cần Cramer)</span>Nhân (3) $\alpha\sin x+\beta\cos x=0$ với $\sin x$, (4) $\alpha\cos x-\beta\sin x=0$ với $\cos x$, rồi cộng: $\alpha(\sin^2x+\cos^2x)=\alpha=0$. Tương tự $\beta=0$. Hoặc bình phương rồi cộng: $\alpha^2+\beta^2=0$.</div>`,
            say: "Có cách kết thúc khác không cần nhắc đến Cramer. Nhân phương trình ba với sin x, nhân phương trình bốn với cos x, rồi cộng lại: anpha sin bình cộng anpha cos bình bằng anpha, vì bêta sin x cos x và trừ bêta sin x cos x triệt tiêu. Vậy anpha bằng không. Tương tự ra bêta bằng không. Hoặc bình phương hai phương trình rồi cộng, được anpha bình cộng bêta bình bằng không, như lời giải mẫu." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Định thức Wronski (cả a và b)", title: "Một định thức mỗi ý (≈ 3 phút mỗi ý)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ý a: $W=\begin{vmatrix}e^x&e^{2x}&e^{3x}\\e^x&2e^{2x}&3e^{3x}\\e^x&4e^{2x}&9e^{3x}\end{vmatrix}$. Ý b: lập $W$ cho $\sin x,\cos x,e^x$ và tính.</div>`,
            say: "Cách bốn, định thức Wronski, cho cả hai ý. Em hãy dừng video và thử làm theo cách này trước. Ý a: Wronski đã được viết sẵn trên màn hình, hãy rút thừa số mũ rồi tính. Ý b: lập tự mình dòng một là sin x, cos x, e mũ x, dòng hai là đạo hàm, dòng ba là đạo hàm cấp hai, rồi tính định thức. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ý a: rút $e^x,e^{2x},e^{3x}$ khỏi từng cột:</span></div>$$W=e^{6x}\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}=e^{6x}(25-23)=2e^{6x}\neq0$$`,
            say: "Ý a: rút e mũ x khỏi cột một, e mũ hai x khỏi cột hai, e mũ ba x khỏi cột ba, tích bằng e mũ sáu x. Còn định thức số một, một, một; một, hai, ba; một, bốn, chín. Sarrus: tổng xuôi hai mươi lăm, tổng ngược hai mươi ba, hiệu bằng hai. Vậy Wronski bằng hai e mũ sáu x, luôn khác không, nên hệ ý a độc lập tuyến tính." },
          { html: R`<div class="step"><b class="n">2</b><span>Ý b: $W=\begin{vmatrix}\sin x&\cos x&e^x\\\cos x&-\sin x&e^x\\-\sin x&-\cos x&e^x\end{vmatrix}$</span></div>`,
            say: "Ý b: lập Wronski. Dòng một là sin x, cos x, e mũ x. Dòng hai là đạo hàm: cos x, trừ sin x, e mũ x. Dòng ba là đạo hàm lần nữa: trừ sin x, trừ cos x, e mũ x. Cột ba toàn là e mũ x, ta rút thừa số này trước để định thức gọn hơn." },
          { html: R`<div class="step"><b class="n">3</b><span>Rút $e^x$ khỏi cột 3, rồi $D_2\to D_2-D_1$, $D_3\to D_3-D_1$:</span></div>$$W=e^x\begin{vmatrix}\sin x&\cos x&1\\\cos x-\sin x&-\sin x-\cos x&0\\-2\sin x&-2\cos x&0\end{vmatrix}$$`,
            say: "Rút e mũ x khỏi cột ba, cột ba còn toàn số một. Rồi lấy dòng hai trừ dòng một và dòng ba trừ dòng một, hai phép biến đổi không đổi định thức. Dòng hai thành cos x trừ sin x, trừ sin x trừ cos x, không. Dòng ba thành trừ hai sin x, trừ hai cos x, không. Cột ba bây giờ chỉ còn số một ở dòng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Khai triển theo cột 3 (ô $(1,3)$, dấu $+$):</span></div>$$W=e^x\begin{vmatrix}\cos x-\sin x&-\sin x-\cos x\\-2\sin x&-2\cos x\end{vmatrix}$$`,
            say: "Khai triển theo cột ba, chỉ còn phần tử một ở ô một ba, dấu cộng. Định thức con là định thức hai nhân hai, gồm dòng hai và dòng ba, hai cột đầu: dòng trên là cos x trừ sin x, trừ sin x trừ cos x; dòng dưới là trừ hai sin x, trừ hai cos x." },
          { html: R`$$\begin{aligned}\text{định thức con}&=(\cos x-\sin x)(-2\cos x)-(-\sin x-\cos x)(-2\sin x)\\&=-2\cos^2x+2\sin x\cos x-2\sin^2x-2\sin x\cos x=-2\end{aligned}$$`,
            say: "Tính định thức hai nhân hai bằng đường chéo chính trừ đường chéo phụ. Đường chéo chính: cos x trừ sin x, nhân trừ hai cos x, bằng trừ hai cos bình x cộng hai sin x cos x. Đường chéo phụ: trừ sin x trừ cos x, nhân trừ hai sin x, bằng hai sin bình x cộng hai sin x cos x. Hiệu: trừ hai cos bình, trừ hai sin bình, các số hạng sin cos triệt tiêu, bằng trừ hai." },
          { html: R`$$W(x)=-2e^x\neq0$$<div class="callout">$W(x_0)\neq0$ tại mọi $x_0\in[a,b]$ ⇒ hệ ý b <b>ĐLTT</b> (Ch. V §4.6). Cách 4 ≈ 3 phút mỗi ý.</div>`,
            say: "Kết luận: Wronski của ý b bằng trừ hai e mũ x, khác không với mọi x. Theo chương năm mục bốn chấm sáu, hệ sin x, cos x, e mũ x độc lập tuyến tính. Cách bốn mất khoảng ba phút cho mỗi ý, nhưng phải nhớ Wronski chỉ là điều kiện đủ. Em nên dùng nó để kiểm nhanh trên giấy nháp cách trình bày chính." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1 chia + đạo hàm</td><td>Ch. III §1.1</td><td>≈ 3 phút</td><td>Dự phòng</td></tr><tr><td>a2 $t=e^x$</td><td>Ch. 0 §3.5</td><td>≈ 1 phút</td><td>🏆 hàm mũ</td></tr><tr><td>b3 đạo hàm 2 lần</td><td>Ch. III §1.1, Ch. V §4.2</td><td>≈ 4 phút</td><td>🏆 có sin, cos</td></tr><tr><td>4 Wronski</td><td>Ch. V §4.6</td><td>≈ 3 phút / ý</td><td>Kiểm nhanh</td></tr></table>`,
            say: "Bảng so sánh. Ý a: cách một khoảng ba phút, cách hai đổi biến chỉ khoảng một phút. Ý b: cách ba, đạo hàm hai lần, khoảng bốn phút. Cách bốn, Wronski, khoảng ba phút cho mỗi ý. Em thấy ý a tối ưu nhất là cách hai, ý b là cách ba. Wronski ở giữa: không nhanh nhất nhưng dùng được cho cả hai ý." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 2</b> ($t=e^x$) hoặc Cách 1. b) <b>Cách 3</b>: đạo hàm hai lần khử ngay cặp $\sin,\cos$. Wronski (Cách 4) để <b>kiểm nhanh</b> trên giấy nháp. Cả bài ≈ 5 phút.</div>`,
            say: "Cho bài này, thầy khuyên ý a dùng cách hai, đổi biến t bằng e mũ x, hoặc cách một nếu em quen đạo hàm. Ý b dùng cách ba, đạo hàm hai lần để khử ngay cặp sin và cos. Wronski dùng để kiểm nhanh trên giấy nháp. Tổng thời gian cho cả hai ý khoảng năm phút, nhanh hơn việc làm Wronski cho cả hai ý." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp hệ hàm</span>① Toàn $e^{kx}$ ⇒ đổi biến $t=e^x$. ② Có $\sin,\cos$ ⇒ đạo hàm để khử (hai lần đổi dấu). ③ Có đa thức, lũy thừa ⇒ đạo hàm hạ bậc. ④ Wronski để kiểm.</div>`,
            say: "Quy tắc chung khi gặp một hệ hàm. Một: toàn hàm mũ e mũ k x thì đổi biến t bằng e mũ x. Hai: có sin và cos thì lấy đạo hàm, vì đạo hàm hai lần sin x và cos x đổi dấu cả hai nên cộng lại khử sạch. Ba: có đa thức hay lũy thừa thì đạo hàm nhiều lần để hạ bậc. Bốn: Wronski dùng để kiểm tra nhanh." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh: cặp sin–cos</span>Cặp $\sin x,\cos x$: đạo hàm hai lần <b>đổi dấu cả hai</b>; cộng với đẳng thức gốc thì khử sạch, chỉ còn hạng tử mũ. Ngược lại, hạng tử mũ $e^x$ <b>không đổi</b> khi đạo hàm.</div>`,
            say: "Mẹo nhìn nhanh số một, cho ý b. Với cặp sin x và cos x, đạo hàm hai lần đổi dấu cả hai hàm. Vì thế cộng đẳng thức gốc với đẳng thức sau hai lần đạo hàm thì sin và cos khử sạch. Ngược lại, hàm e mũ x không đổi khi đạo hàm, nên nó sống sót và lộ ra hệ số gamma. Nhớ tính chất này là em nhìn ra hướng giải trong vài giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: kiểm Wronski bằng tích</span>Ý b, tại $x_0=0$ (nếu $0\in[a,b]$): $\begin{vmatrix}0&1&1\\1&0&1\\0&-1&1\end{vmatrix}=0\cdot(1)-1\cdot(1)+1\cdot(-1)=-2$ ✔ khớp $-2e^0$.</div>`,
            say: "Thử lại mười lăm giây cho Wronski ý b: thay x bằng không để dễ nhẩm. Khi đó sin không bằng không, cos không bằng một, e mũ không bằng một, nên ma trận có dòng một là không, một, một; dòng hai là một, không, một; dòng ba là không, trừ một, một. Khai triển theo dòng một: không nhân một, trừ một nhân một, cộng một nhân trừ một, bằng trừ hai. Khớp với trừ hai e mũ không. Chỉ dùng để kiểm trên nháp, trong bài vẫn viết cho x tổng quát." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: ý a bằng Vandermonde</span>$\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}$ có các cột $(1,k,k^2)$, $k=1,2,3$: $=(2-1)(3-1)(3-2)=2$ ✔.</div>`,
            say: "Thử lại mười giây cho ý a bằng định thức Vandermonde. Mỗi cột của định thức số có dạng một, k, k bình, với k bằng một, hai, ba. Định thức dạng này bằng tích các hiệu k j trừ k i, ở đây hai trừ một nhân ba trừ một nhân ba trừ hai, bằng một nhân hai nhân một, bằng hai. Khớp với kết quả Sarrus." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Thay $x=0$ hoặc $\frac\pi2$ khi chúng không chắc thuộc $[a,b]$ — đề cho đoạn <b>tùy ý</b>.<br>• Cho $x\to+\infty$ trong $C[a,b]$ — không được.<br>• Chia cho $\sin x$, $\cos x$.<br>• Đạo hàm chỉ <b>một</b> lần ở ý b: cộng không khử được.<br>• Quên $\gamma=0$ rồi mới giải $(\alpha,\beta)$.</div>`,
            say: "Các bẫy hay gặp. Một: thay x bằng không hoặc pi chia hai trong khi đề cho đoạn tùy ý, những giá trị đó có thể không thuộc đoạn. Hai: cho x tiến tới vô cực trong C của a, b. Ba: chia hai vế cho sin x hoặc cos x. Bốn: ở ý b chỉ đạo hàm một lần rồi cộng, không khử được, phải đạo hàm đến lần hai. Năm: quên rằng phải có gamma bằng không trước rồi mới giải hệ hai ẩn anpha, bêta." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 13", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $e^x,e^{2x},e^{3x}$ ĐLTT ($W=2e^{6x}\neq0$).<br>b) $\sin x,\cos x,e^x$ ĐLTT ($W=-2e^x\neq0$).</div>`,
            say: "Tóm tắt bài mười ba. Ý a: ba hàm mũ độc lập tuyến tính, bằng cách đổi biến hoặc chia và đạo hàm, và Wronski bằng hai e mũ sáu x. Ý b: sin x, cos x, e mũ x độc lập tuyến tính, bằng cách đạo hàm hai lần cộng với Cramer, và Wronski bằng trừ hai e mũ x. Hai ý này cùng một dạng nhưng chọn công cụ khác nhau." },
          { html: R`<div class="callout">🎯 Đề thi: <b>hàm mũ ⇒ $t=e^x$</b> · <b>có sin–cos ⇒ đạo hàm hai lần, rồi Cramer</b> · <b>Wronski để kiểm</b> · luôn nhớ: $x$ chỉ chạy trong $[a,b]$, <b>không</b> thay số tùy tiện, <b>không</b> cho $x\to\infty$.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Hàm mũ thì đổi biến t bằng e mũ x. Có sin và cos thì đạo hàm hai lần để khử, rồi Cramer cho hai ẩn. Wronski để kiểm nhanh. Và luôn nhớ x chỉ chạy trong đoạn từ a đến b, không thay số tùy tiện, không cho x tiến tới vô cực. Em nên làm lại cả hai ý mà không xem video." }
        ]}
      ]}
    ]
  };
})();
