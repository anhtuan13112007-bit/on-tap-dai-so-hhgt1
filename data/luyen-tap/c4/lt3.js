/* Video giải bài — Chương 4, lt3: Mệnh đề mục 1.3 — Lý thuyết (Ker f = {O} ⇔ f đơn ánh; Im f = V' ⇔ f toàn ánh) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/lt3"] = {
    id: "g-lt3", title: "Mệnh đề mục 1.3 — Ker f = {O} ⇔ f đơn ánh; Im f = V' ⇔ f toàn ánh", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Mệnh đề mục 1.3 — Lý thuyết</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh (với $f\in L_K(V,V')$):<br>(i) $\operatorname{Ker}f=\{O\}$ khi và chỉ khi $f$ là <b>đơn ánh</b>;<br>(ii) $\operatorname{Im}f=V'$ khi và chỉ khi $f$ là <b>toàn ánh</b>.</div>`,
            say: "Chào em, hôm nay thầy và em chứng minh một mệnh đề nền tảng của chương bốn, ở mục một chấm ba. Cho f là ánh xạ tuyến tính từ V vào V phẩy. Phần một: nhân của f chỉ gồm vectơ không khi và chỉ khi f đơn ánh. Phần hai: ảnh của f bằng cả V phẩy khi và chỉ khi f toàn ánh. Đây là mệnh đề em sẽ dùng trong gần như mọi bài về đơn ánh và toàn ánh." },
          { html: R`<div class="chips"><span class="chip c1">$f$ <b>tuyến tính</b></span><span class="chip c2">(i) có <b>2 chiều</b>: ⇐ và ⇒</span><span class="chip c3">(ii) chỉ là <b>định nghĩa</b></span></div><div class="callout">Tất cả cần chứng minh: 3 mệnh đề nhỏ. Điều kiện “$f$ tuyến tính” sẽ được dùng ở đâu? Hãy để ý khi xem.</div>`,
            say: "Thầy gạch chân. Điều kiện quan trọng nhất là f tuyến tính. Phần một có hai chiều cần chứng minh: chiều nhân bằng vectơ không suy ra đơn ánh, và chiều đơn ánh suy ra nhân bằng vectơ không. Phần hai chỉ là định nghĩa của toàn ánh viết lại. Như vậy tổng cộng có ba mệnh đề nhỏ. Em hãy để ý xem điều kiện tuyến tính được dùng ở chỗ nào trong chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>Phần (i) bằng <b>2 cách</b>: ① trực tiếp, với chìa khóa $f(x)=f(y)\iff x-y\in\operatorname{Ker}f$; ② phản chứng. Phần (ii) bằng định nghĩa. Sau đó: áp dụng vào các bài trước và <b>mẹo thi</b>.</div>`,
            say: "Mục tiêu của video. Phần một, thầy làm hai cách: cách một trực tiếp, với chìa khóa là f của x bằng f của y khi và chỉ khi x trừ y thuộc nhân; cách hai là phản chứng. Phần hai chứng minh bằng định nghĩa. Sau đó thầy cho em thấy mệnh đề này được dùng thế nào trong các bài tập, và mẹo để đi thi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 và vai trò của mệnh đề", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dạng 6 — công cụ nền</span>Mọi bài hỏi “$f$ có đơn ánh / toàn ánh không?” đều quy về <b>tìm $\operatorname{Ker}f$</b> và <b>tìm $\operatorname{Im}f$</b>. Mệnh đề này là cầu nối.</div>`,
            say: "Làm sao nhận ra bài thuộc dạng nào? Đây là một bài chứng minh lý thuyết, nhưng nó thuộc dạng sáu của chương bốn, dạng đơn ánh, toàn ánh và định lý số chiều. Nó là cầu nối: thay vì kiểm tra định nghĩa đơn ánh, vốn nói về mọi cặp phần tử, ta chỉ cần tìm nhân của f. Nhờ vậy mọi bài hỏi f có đơn ánh không đều quy về việc giải f của x bằng vectơ không." },
          { html: R`<table class="mini"><tr><td><b>Hỏi</b></td><td><b>Quy về</b></td></tr><tr><td>$f$ đơn ánh?</td><td>$\operatorname{Ker}f=\{O\}$?</td></tr><tr><td>$f$ toàn ánh?</td><td>$\operatorname{Im}f=V'$? hay $\operatorname{rank}f=\dim V'$</td></tr><tr><td>$f=L_A$ đơn ánh?</td><td>$Ax=0$ chỉ có nghiệm $0$?</td></tr></table>`,
            say: "Bảng quy đổi em nên nhớ. Hỏi f đơn ánh thì quy về hỏi nhân của f có chỉ chứa vectơ không không. Hỏi f toàn ánh thì quy về ảnh của f có bằng V phẩy không, hay hạng của f có bằng số chiều của V phẩy không. Nếu f là phép nhân với ma trận A, thì đơn ánh nghĩa là hệ A x bằng không chỉ có nghiệm không. Tất cả đều xuất phát từ mệnh đề hôm nay." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: trực tiếp bằng $x-y$</span><span class="chip c2">Cách 2: phản chứng</span></div><div class="callout">Phần (ii): không có “cách” — chỉ là định nghĩa. Kiến thức dùng: Ch. 0 (đơn ánh, toàn ánh), Ch. IV §1.1 (tuyến tính).</div>`,
            say: "Vậy bài này có hai cách cho phần một. Cách một là chứng minh trực tiếp hai chiều, dùng hiệu x trừ y. Cách hai là phản chứng, cho chiều thuận. Phần hai chỉ là định nghĩa nên không có cách nào khác. Kiến thức dùng là chương không về ánh xạ đơn ánh, toàn ánh và chương bốn mục một chấm một về ánh xạ tuyến tính. Ta nhắc lại ngay sau đây." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức", scenes: [
        { title: "Đơn ánh, toàn ánh, Ker, Im", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 — ánh xạ</span>$f:V\to V'$ <b>đơn ánh</b> nếu $f(x)=f(y)\Rightarrow x=y$ (hai phần tử khác nhau có ảnh khác nhau).<br><b>Toàn ánh</b> nếu mọi $y\in V'$ đều có $x\in V$ với $f(x)=y$.</div>`,
            say: "Lý thuyết thứ nhất, chương không. Ánh xạ f là đơn ánh nếu hai phần tử có cùng ảnh thì chúng bằng nhau: f của x bằng f của y suy ra x bằng y. Nói cách khác, hai phần tử khác nhau luôn có ảnh khác nhau. Ánh xạ f là toàn ánh nếu mọi phần tử y của không gian đích đều có một phần tử x của nguồn với f của x bằng y." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.3</span>$\operatorname{Ker}f=\{x\in V:f(x)=O\}$ (nhân),<br>$\operatorname{Im}f=f(V)=\{f(x):x\in V\}\subset V'$ (ảnh).</div>`,
            say: "Lý thuyết thứ hai, mục một chấm ba chương bốn. Nhân của f gồm các phần tử x của V mà f của x bằng vectơ không. Ảnh của f gồm tất cả các giá trị f của x khi x chạy khắp V. Ảnh luôn là một tập con của V phẩy. Hai khái niệm này là đối tượng chính của mệnh đề hôm nay." }
        ]},
        { title: "Hai tính chất của ánh xạ tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box pf"><span class="lbl">Tính chất 1: $f(O)=O$</span>$f(O)=f(0\cdot O)=0\cdot f(O)=O$ (dùng (L) với $\alpha=0$ hoặc $f(O+O)=f(O)+f(O)$).</div>`,
            say: "Tính chất thứ nhất của ánh xạ tuyến tính: f của vectơ không bằng vectơ không. Chứng minh: vectơ không bằng không nhân vectơ không, nên f của vectơ không bằng không nhân f của vectơ không, bằng vectơ không, vì f tuyến tính cho phép đưa hằng số ra ngoài. Hệ quả: vectơ không luôn thuộc nhân của f, nên nhân không bao giờ rỗng." },
          { html: R`<div class="box pf"><span class="lbl">Tính chất 2: $f(x-y)=f(x)-f(y)$</span>$f(x-y)=f\big(1\cdot x+(-1)\cdot y\big)=f(x)+(-1)f(y)=f(x)-f(y)$ (dùng (L) với $\alpha=1$, $\beta=-1$).</div>`,
            say: "Tính chất thứ hai: f của x trừ y bằng f của x trừ f của y. Chứng minh: x trừ y bằng một nhân x cộng trừ một nhân y. Áp dụng điều kiện tuyến tính với alpha bằng một và beta bằng trừ một, ta có f của x cộng trừ một nhân f của y, tức f của x trừ f của y. Tính chất này chính là nơi điều kiện tuyến tính được dùng trong chứng minh hôm nay." }
        ]},
        { title: "Hình dung bằng hai ví dụ", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Ví dụ A — KHÔNG đơn ánh</span>$f(x,y)=(x+y,\ x+y)$. $\operatorname{Ker}f=\{y=-x\}=L((1,-1))\neq\{O\}$.<br>$f(2,0)=(2,2)=f(1,1)$ nhưng $(2,0)\neq(1,1)$, và $(2,0)-(1,1)=(1,-1)\in\operatorname{Ker}f$.</div>`,
            say: "Một ví dụ để em hình dung. Ví dụ A: f của x, y bằng x cộng y, x cộng y. Giải x cộng y bằng không, nhân của f là đường thẳng y bằng trừ x, sinh bởi một, trừ một, khác vectơ không. Đúng là f không đơn ánh: f của hai, không bằng hai, hai, và f của một, một cũng bằng hai, hai, nhưng hai điểm đó khác nhau. Hiệu của chúng là một, trừ một, chính là một phần tử của nhân." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ B — đơn ánh</span>$g(x,y)=(x+y,\ x-y)$. $g(x,y)=O\iff x+y=0,\ x-y=0\iff x=y=0$ ⇒ $\operatorname{Ker}g=\{O\}$ ⇒ $g$ đơn ánh.</div>`,
            say: "Ví dụ B: g của x, y bằng x cộng y, x trừ y. Giải g của x, y bằng không: x cộng y bằng không và x trừ y bằng không, cho x bằng y bằng không. Nhân của g chỉ có vectơ không, nên g đơn ánh. Hai ví dụ cho thấy mệnh đề đúng trong hai tình huống, và cho em thấy vì sao chỉ cần nhìn nhân là biết ánh xạ đơn ánh hay không." }
        ]}
      ]},

      /* ================= Ý (i) — CÁCH 1 ================= */
      { sec: "Ý (i) — Cách 1: Trực tiếp", title: "Chìa khóa f(x) = f(y) ⇔ x − y ∈ Ker f (≈ 2 phút)", scenes: [
        { title: "Chiều (⇐): Ker = {O} ⇒ đơn ánh", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — (⇐)</span>Giả sử $\operatorname{Ker}f=\{O\}$ và $f(x)=f(y)$. Chứng minh $x=y$. Gợi ý: xét $f(x-y)$.</div>`,
            say: "Cách một, chiều đầu tiên. Em hãy dừng video và thử làm theo cách này trước. Giả sử nhân của f chỉ gồm vectơ không, và f của x bằng f của y. Em hãy chứng minh x bằng y. Gợi ý: hãy tính f của x trừ y bằng tính chất vừa nhắc.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(x)=f(y)$ ⇒ $f(x-y)=f(x)-f(y)=O$ (tính chất 2).</span></div><div class="step"><b class="n">B2</b><span>⇒ $x-y\in\operatorname{Ker}f=\{O\}$ ⇒ $x-y=O$.</span></div>`,
            say: "Bước một. Vì f của x bằng f của y, theo tính chất hai ta có f của x trừ y bằng f của x trừ f của y, bằng vectơ không. Bước hai. Vậy x trừ y thuộc nhân của f. Theo giả thiết nhân chỉ gồm vectơ không, nên x trừ y bằng vectơ không." },
          { html: R`<div class="step"><b class="n">B3</b><span>$x-y=O\Rightarrow x=y$.</span></div><div class="ans-line">$f$ đơn ánh (theo định nghĩa). Chiều (⇐) xong.</div>`,
            say: "Bước ba. x trừ y bằng vectơ không thì x bằng y. Vậy ta đã chứng minh: nếu f của x bằng f của y thì x bằng y, đó chính là định nghĩa f đơn ánh. Chiều thứ nhất xong, ba dòng ngắn." }
        ]},
        { title: "Chiều (⇒): đơn ánh ⇒ Ker = {O}", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — (⇒)</span>Giả sử $f$ đơn ánh, $x\in\operatorname{Ker}f$. Chứng minh $x=O$. Gợi ý: so sánh $f(x)$ với $f(O)$.</div>`,
            say: "Chiều thứ hai. Em hãy dừng video và thử làm theo cách này trước. Giả sử f đơn ánh và x thuộc nhân của f. Em hãy chứng minh x bằng vectơ không. Gợi ý: so sánh f của x với f của vectơ không.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$x\in\operatorname{Ker}f$ ⇒ $f(x)=O$. Mặt khác $f(O)=O$ (tính chất 1).</span></div><div class="step"><b class="n">B2</b><span>Vậy $f(x)=f(O)$; $f$ đơn ánh ⇒ $x=O$.</span></div>`,
            say: "Bước một. x thuộc nhân thì f của x bằng vectơ không. Mặt khác, theo tính chất một, f của vectơ không cũng bằng vectơ không. Bước hai. Vậy f của x bằng f của vectơ không. Vì f đơn ánh, hai phần tử có cùng ảnh thì bằng nhau, suy ra x bằng vectơ không." },
          { html: R`<div class="step"><b class="n">B3</b><span>Mọi $x\in\operatorname{Ker}f$ đều bằng $O$, mà $O\in\operatorname{Ker}f$ ⇒ $\operatorname{Ker}f=\{O\}$.</span></div><div class="ans-line">(i) được chứng minh.</div>`,
            say: "Bước ba. Mọi phần tử của nhân đều bằng vectơ không, và vectơ không thuộc nhân theo tính chất một. Vậy nhân của f đúng bằng tập chỉ có vectơ không. Phần một đã được chứng minh trọn vẹn, cả hai chiều." }
        ]}
      ]},

      /* ================= Ý (i) — CÁCH 2 ================= */
      { sec: "Ý (i) — Cách 2: Phản chứng", title: "Giả sử Ker có phần tử khác O (≈ 1 phút)", scenes: [
        { title: "Phản chứng cho (⇒) và (⇐)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>$f$ đơn ánh. Giả sử $\operatorname{Ker}f$ chứa $x\neq O$. Tìm mâu thuẫn với tính đơn ánh.</div>`,
            say: "Cách hai, phản chứng. Em hãy dừng video và thử làm theo cách này trước. Giả sử f đơn ánh, nhưng nhân của f lại chứa một phần tử x khác vectơ không. Hãy tìm điều mâu thuẫn với tính đơn ánh.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>Giả sử $f$ đơn ánh nhưng $\exists x\in\operatorname{Ker}f$, $x\neq O$.</span></div><div class="step"><b class="n">B2</b><span>$f(x)=O=f(O)$ với $x\neq O$ ⇒ hai phần tử <b>khác nhau</b> có cùng ảnh ⇒ $f$ không đơn ánh. Mâu thuẫn.</span></div>`,
            say: "Bước một. Giả sử f đơn ánh nhưng có x thuộc nhân với x khác vectơ không. Bước hai. Khi đó f của x bằng vectơ không, và f của vectơ không cũng bằng vectơ không. Hai phần tử khác nhau là x và vectơ không có cùng ảnh, nên f không đơn ánh, mâu thuẫn với giả thiết. Vậy nhân chỉ có vectơ không." },
          { html: R`<div class="box pf"><span class="lbl">Phản chứng cho (⇐) — cùng ý</span>Giả sử $f$ <b>không</b> đơn ánh: $x\neq y$ mà $f(x)=f(y)$ ⇒ $f(x-y)=O$ với $x-y\neq O$ ⇒ $\operatorname{Ker}f\neq\{O\}$. Đảo đề của (⇐).</div>`,
            say: "Phản chứng cũng làm được cho chiều còn lại. Giả sử f không đơn ánh, tức có x khác y mà f của x bằng f của y. Khi đó f của x trừ y bằng vectơ không, trong khi x trừ y khác vectơ không. Vậy nhân của f chứa một phần tử khác vectơ không. Đây là mệnh đề đảo đề của chiều thứ nhất. Hai cách thực chất dùng cùng một ý: hai phần tử có cùng ảnh khi và chỉ khi hiệu của chúng thuộc nhân." }
        ]}
      ]},

      /* ================= Ý (ii) ================= */
      { sec: "Ý (ii) — Toàn ánh", title: "Chỉ là định nghĩa viết lại (≈ 1 phút)", scenes: [
        { title: "Im f = V' ⇔ f toàn ánh", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — (ii)</span>Viết lại “mọi $y\in V'$ có dạng $f(x)$” bằng ký hiệu $\operatorname{Im}f$.</div>`,
            say: "Phần hai. Em hãy dừng video và thử làm theo cách này trước. Hãy viết lại câu: mọi y thuộc V phẩy đều có dạng f của x, bằng ký hiệu ảnh của f. Em sẽ thấy bài này gần như không có gì để chứng minh.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\operatorname{Im}f=\{f(x):x\in V\}\subset V'$ — luôn có $\operatorname{Im}f\subset V'$.</span></div><div class="step"><b class="n">B2</b><span>$\operatorname{Im}f\supset V'$ $\iff$ mọi $y\in V'$ có dạng $y=f(x)$ $\iff$ $f$ toàn ánh.</span></div>`,
            say: "Bước một. Ảnh của f gồm các phần tử có dạng f của x, nên luôn là tập con của V phẩy. Bước hai. Ảnh của f chứa V phẩy khi và chỉ khi mọi y trong V phẩy đều có dạng f của x. Điều này đúng bằng định nghĩa f toàn ánh. Vậy ảnh của f bằng V phẩy khi và chỉ khi f toàn ánh." },
          { html: R`<div class="ans-line">(ii) được chứng minh: $\operatorname{Im}f=V'\iff f$ toàn ánh.</div><div class="callout">Hai chiều của một ý duy nhất: chỉ là đổi ngôn ngữ từ “mọi $y$ đều có $x$” sang “$\operatorname{Im}f=V'$”.</div>`,
            say: "Vậy phần hai chỉ là đổi ngôn ngữ, không cần điều kiện tuyến tính. Điều kiện tuyến tính chỉ cần cho phần một, ở bước tính chất hai và tính chất một. Điều này cho em thấy một điểm đáng nhớ: toàn ánh là khái niệm chung của mọi ánh xạ, còn đơn ánh của ánh xạ tuyến tính có thêm công cụ đặc biệt là nhân." }
        ]}
      ]},

      /* ================= ÁP DỤNG ================= */
      { sec: "Áp dụng vào các bài khác", title: "Dùng mệnh đề ở đâu, thế nào", scenes: [
        { title: "Ba ví dụ áp dụng", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Bài 15 — $f(P)=(X+2)P$</span>$(X+2)P=0$, $X+2\neq0$ ⇒ $P=0$ ⇒ $\operatorname{Ker}f=\{0\}$ ⇒ $f$ <b>đơn ánh</b>.<br>Nhưng $\dim\mathbb R_3[X]=4\lt5$ ⇒ không toàn ánh.</div>`,
            say: "Áp dụng một, Bài mười lăm. Ánh xạ f của P bằng X cộng hai nhân P. Nhân của f là các P thỏa X cộng hai nhân P bằng không, mà X cộng hai khác không nên P bằng không. Nhân chỉ có đa thức không, theo mệnh đề hôm nay, f đơn ánh. Nhưng số chiều của nguồn là bốn, nhỏ hơn số chiều của đích là năm, nên f không thể toàn ánh." },
          { html: R`<div class="box ex"><span class="lbl">Bài 13 — $f(P)=P(X+h)-P(X+k)$</span>$f(1)=0$ ⇒ $1\in\operatorname{Ker}f$, $1\neq0$ ⇒ $\operatorname{Ker}f\neq\{0\}$ ⇒ $f$ <b>không</b> đơn ánh. Muốn toàn ánh: $\operatorname{Im}f=\mathbb R_2[X]$.</div>`,
            say: "Áp dụng hai, Bài mười ba. Ánh xạ f của P bằng P của X cộng h trừ P của X cộng k có f của một bằng không, mà đa thức một khác không. Vậy nhân của f khác tập chỉ có đa thức không, theo mệnh đề hôm nay f không đơn ánh. Còn muốn chứng minh f toàn ánh thì phải chứng minh ảnh của f bằng R hai X. Một bài có cả hai khía cạnh, dùng cả hai phần của mệnh đề." },
          { html: R`<div class="box ex"><span class="lbl">Ánh xạ $L_A$</span>$f(x)=Ax$ đơn ánh $\iff Ax=0$ chỉ có nghiệm $x=0$ $\iff\operatorname{rank}A=n$ (số cột).<br>Ví dụ $f:\mathbb R^2\to\mathbb R^3$, $f(x,y)=(x,y,0)$: đơn ánh nhưng $\operatorname{Im}f\neq\mathbb R^3$.</div>`,
            say: "Áp dụng ba, với ánh xạ nhân ma trận. f của x bằng A nhân x đơn ánh khi và chỉ khi hệ A x bằng không chỉ có nghiệm không, tương đương hạng của A bằng số cột n. Ví dụ f của x, y bằng x, y, không từ R hai vào R ba: nhân chỉ có vectơ không nên đơn ánh, nhưng ảnh là một mặt phẳng, không phải cả R ba, nên không toàn ánh. Đây là ví dụ cho thấy hai phần của mệnh đề độc lập với nhau." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Trực tiếp</td><td>Ch. IV §1.1, Ch. 0</td><td>≈ 2 phút</td><td>Mặc định</td></tr><tr><td>2. Phản chứng</td><td>Logic</td><td>≈ 1 phút</td><td>Chiều (⇒)</td></tr></table>`,
            say: "Bảng so sánh. Cách một, trực tiếp, dùng tính chất tuyến tính ở mục một chấm một và định nghĩa đơn ánh ở chương không, khoảng hai phút. Cách hai, phản chứng, chỉ cần logic, khoảng một phút, dùng riêng cho chiều đơn ánh suy ra nhân bằng vectơ không. Cả hai cách đều ngắn, nên khác biệt thời gian ở bài này không lớn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> cho (i) — bài chứng minh ngắn, chỉ có một ý tưởng ($f(x)=f(y)\iff x-y\in\operatorname{Ker}f$); (ii) chỉ là định nghĩa, 2 dòng.</div>`,
            say: "Cho bài này, thầy khuyên dùng cách một cho phần một. Đây là bài chứng minh ngắn và chỉ có một ý tưởng: f của x bằng f của y khi và chỉ khi x trừ y thuộc nhân. Phần hai chỉ là định nghĩa, viết hai dòng. Tổng thời gian khoảng ba phút. Nếu em quên chiều nào, hãy nhớ lại ví dụ f của x, y bằng x cộng y, x cộng y để tự dựng lại lập luận." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Bài hỏi “đơn ánh?” của ánh xạ <b>tuyến tính</b> ⇒ chỉ cần giải $f(x)=O$.<br>② Bài hỏi “toàn ánh?” ⇒ $\operatorname{Im}f=V'$ hay $\operatorname{rank}f=\dim V'$.<br>③ Nghi không đơn ánh ⇒ tìm <b>một phần tử khác $O$</b> trong Ker.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: bài hỏi ánh xạ tuyến tính có đơn ánh không, chỉ cần giải f của x bằng vectơ không, không cần xét f của x bằng f của y. Hai: bài hỏi toàn ánh, đưa về ảnh bằng V phẩy, hoặc hạng của f bằng số chiều của V phẩy. Ba: nếu nghi ngờ không đơn ánh, chỉ cần tìm một phần tử khác vectơ không trong nhân, rất ngắn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 1 — chỉ cần giải $f(x)=O$</span>Muốn kiểm đơn ánh của ánh xạ tuyến tính: <b>chỉ cần</b> giải $f(x)=O$. Không cần xét $f(x)=f(y)$ với mọi cặp.</div>`,
            say: "Mẹo thứ nhất, và cũng là ý nghĩa thực hành của cả mệnh đề. Muốn kiểm tra ánh xạ tuyến tính có đơn ánh hay không, em chỉ cần giải một phương trình: f của x bằng vectơ không. Không cần xét f của x bằng f của y với mọi cặp x, y, một việc dài hơn nhiều. Đó là món quà của tính tuyến tính." },
          { html: R`<div class="box"><span class="lbl">⚡ Mẹo 2 — thử lại nhanh bằng ví dụ</span>Nghi ngờ chiều nào, hãy thử $f(x,y)=(x+y,\,x+y)$ (Ker khác $\{O\}$, không đơn ánh) và $g(x,y)=(x+y,\,x-y)$ (Ker $=\{O\}$, đơn ánh). Hai ví dụ này bao quát cả hai tình huống.</div>`,
            say: "Mẹo thứ hai, thử lại bằng ví dụ. Nếu em quên chiều nào, hãy thử hai ánh xạ nhỏ trên R hai. Ánh xạ thứ nhất, f của x, y bằng x cộng y, x cộng y, có nhân khác không và không đơn ánh. Ánh xạ thứ hai, g của x, y bằng x cộng y, x trừ y, có nhân chỉ gồm vectơ không và đơn ánh. Hai ví dụ này cho em thấy mệnh đề đúng trong cả hai tình huống." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — với ánh xạ không tuyến tính</span>Mệnh đề (i) <b>chỉ đúng</b> cho ánh xạ tuyến tính! $g(x)=x^2$ trên $\mathbb R$: $g(x)=0\iff x=0$ nhưng $g(1)=g(-1)$ ⇒ <b>không</b> đơn ánh.</div>`,
            say: "Bẫy thứ nhất: mệnh đề chỉ đúng cho ánh xạ tuyến tính. Với ánh xạ không tuyến tính, ví dụ g của x bằng x bình phương trên tập số thực, phương trình g của x bằng không chỉ có nghiệm không, nhưng g của một bằng g của trừ một, nên g không đơn ánh. Đây là lý do thầy nhắc em chú ý chỗ dùng tính tuyến tính trong chứng minh." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — nhầm đơn ánh với toàn ánh</span>Ker chỉ liên quan <b>đơn ánh</b>; Im chỉ liên quan <b>toàn ánh</b>. $\operatorname{Ker}f=\{O\}$ <b>không</b> suy ra $\operatorname{Im}f=V'$ (ví dụ $f(x,y)=(x,y,0)$). Khi $\dim V=\dim V'$ (hữu hạn) thì hai điều kiện tương đương.</div>`,
            say: "Bẫy thứ hai: nhầm đơn ánh với toàn ánh. Nhân của f chỉ cho biết f đơn ánh hay không, còn ảnh của f mới cho biết f toàn ánh hay không. Nhân bằng vectơ không không suy ra ảnh bằng cả không gian, ví dụ f của x, y bằng x, y, không. Khi hai không gian cùng số chiều hữu hạn, định lý số chiều cho hai điều kiện này tương đương nhau." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Mệnh đề mục 1.3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>(i) $\operatorname{Ker}f=\{O\}\iff f$ đơn ánh.<br>(ii) $\operatorname{Im}f=V'\iff f$ toàn ánh.</div><div class="callout">Chìa khóa: $f(x)=f(y)\iff f(x-y)=O\iff x-y\in\operatorname{Ker}f$.</div>`,
            say: "Tóm tắt. Phần một: nhân của f bằng tập chỉ có vectơ không khi và chỉ khi f đơn ánh. Phần hai: ảnh của f bằng V phẩy khi và chỉ khi f toàn ánh. Chìa khóa của phần một là: f của x bằng f của y khi và chỉ khi f của x trừ y bằng vectơ không, khi và chỉ khi x trừ y thuộc nhân. Chỗ dùng tính tuyến tính là tính chất f của x trừ y bằng f của x trừ f của y." },
          { html: R`<div class="callout">🎯 Đề thi: viết <b>Cách 1</b> (3 dòng cho mỗi chiều) và nhớ <b>giải $f(x)=O$</b> để kiểm đơn ánh; <b>ảnh = đích</b> hoặc $\operatorname{rank}=\dim V'$ để kiểm toàn ánh.</div>`,
            say: "Chiến lược khi thi. Nếu đề yêu cầu chứng minh mệnh đề này, viết cách một, ba dòng cho mỗi chiều. Nếu đề hỏi một ánh xạ cụ thể có đơn ánh không, chỉ cần giải f của x bằng vectơ không; hỏi có toàn ánh không thì xét ảnh hoặc so sánh hạng với số chiều của đích. Chúc em làm bài tốt, hẹn gặp em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
