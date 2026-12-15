/* Video giải bài — Chương 3, e22: Bài 22 — Giáo trình (sáu phát biểu đúng sai về ĐLTT, hệ sinh, cơ sở) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e22"] = {
    id: "g-e22", title: "Bài 22 — sáu phát biểu đúng sai về độc lập tuyến tính, hệ sinh và cơ sở", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 22 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài (a–c)</span>Các phát biểu sau đúng hay sai:<br>a) $W$ là không gian con và $x+y\in W$ ⇒ $x\in W$ và $y\in W$.<br>b) $S=\{e_1,\dots,e_m\}\subset K^n$, $m\le n$ ⇒ $S$ ĐLTT.<br>c) $S=\{e_1,\dots,e_m\}\subset K^n$, $m>n$ ⇒ $S$ PTTT.</div>`,
            say: "Chào em. Đây là video của bài hai mươi hai chương ba, sáu phát biểu đúng sai. Ba ý đầu. Ý a: W là không gian con, x cộng y thuộc W thì x thuộc W và y thuộc W. Ý b: hệ gồm m vector trong K mũ n, với m nhỏ hơn hoặc bằng n, thì độc lập. Ý c: hệ gồm m vector trong K mũ n, với m lớn hơn n, thì phụ thuộc." },
          { html: R`<div class="box q"><span class="lbl">Đề bài (d–f)</span>d) $S=\{e_1,\dots,e_m\}\subset K^n$, $m\lt n$ ⇒ $S$ không sinh ra $K^n$.<br>e) $S_1,S_2$ ĐLTT ⇒ $S_1\cup S_2$ ĐLTT.<br>f) $\mathcal B_1,\mathcal B_2$ là cơ sở của $W_1,W_2$ ⇒ $\mathcal B_1\cap\mathcal B_2$ là cơ sở của $W_1\cap W_2$.</div>`,
            say: "Ba ý còn lại. Ý d: hệ gồm m vector trong K mũ n, với m nhỏ hơn n, thì không thể sinh ra K mũ n. Ý e: nếu S một và S hai là các hệ độc lập thì hợp của chúng cũng độc lập. Ý f: nếu B một và B hai là cơ sở của W một và W hai thì giao của B một và B hai là cơ sở của giao của W một và W hai. Ta phải giải trọn cả sáu ý." },
          { html: R`<div class="chips"><span class="chip c1">Không có số cụ thể</span><span class="chip c2">Mỗi ý: ĐÚNG hay SAI</span><span class="chip c3">Cần chứng minh / phản ví dụ</span></div><div class="callout">Quy ước: câu <b>đúng</b> ⇒ trích mệnh đề; câu <b>sai</b> ⇒ một <b>phản ví dụ bằng số</b>.</div>`,
            say: "Thầy gạch chân. Đề không có số cụ thể nào, mỗi ý là một phát biểu tổng quát, ta phải quyết định đúng hay sai. Quy ước cho cả bài: phát biểu nào đúng thì trích đúng mệnh đề của giáo trình, phát biểu nào sai thì đưa một phản ví dụ bằng số. Bài này không có tính toán dài, nhưng đòi hỏi em nắm chắc định nghĩa và mệnh đề hai chấm bốn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6, loại B — mệnh đề đúng sai", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 6: mệnh đề đúng/sai</span><span class="chip c2">Cách 1: Mệnh đề 2.4 + phản ví dụ</span><span class="chip c3">Cách 2: hệ phương trình, hạng (c, d)</span><span class="chip c4">Cách 3: hình dung hình học</span></div>`,
            say: "Nhận diện. Đây là dạng sáu, loại B: các mệnh đề lý thuyết đúng sai. Có ba cách. Cách một, cách chuẩn: câu đúng thì trích mệnh đề hai chấm bốn, câu sai thì phản ví dụ trong R hai. Cách hai, dành cho ý c và ý d: giải bằng hệ phương trình và hạng ma trận, kiến thức chương hai. Cách ba: hình dung trong R hai, R ba để tìm nhanh phản ví dụ." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo trực giác</span>Phát biểu nói về <b>“luôn luôn”</b> với điều kiện chỉ đếm số vector hoặc ghép hai hệ ⇒ thường <b>quá mạnh</b> ⇒ đoán SAI. Chỉ có chiều “quá nhiều ⇒ PTTT”, “quá ít ⇒ không sinh” là đúng.</div>`,
            say: "Mẹo trực giác để đoán trước. Phát biểu kết luận luôn luôn đúng chỉ từ việc đếm số vector, hoặc từ việc ghép hai hệ lại, thường quá mạnh nên đoán là sai. Ngược lại, chỉ có hai chiều của việc đếm số vector là đúng: quá nhiều vector thì phụ thuộc, quá ít vector thì không sinh đủ. Thầy sẽ kiểm lại điều này ở từng ý." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Mệnh đề 2.4, ĐLTT, không gian con, cơ sở", scenes: [
        { title: "Bốn kiến thức nền", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III Mệnh đề 2.4 ($\dim V=n$)</span>(i) hệ sinh chứa một cơ sở. (ii) hệ $>n$ vector ⇒ PTTT. (iii) $n$ vector ĐLTT ⇒ cơ sở. (v) $W\subset V$ ⇒ $\dim W\le n$.</div><div class="callout">$\dim K^n=n$ (cơ sở chính tắc, §2.3).</div>`,
            say: "Kiến thức thứ nhất, chương ba mệnh đề hai chấm bốn, với không gian V có số chiều n. Một: mọi hệ sinh chứa một cơ sở. Hai: hệ nhiều hơn n vector thì phụ thuộc. Ba: n vector độc lập là cơ sở. Năm: không gian con có số chiều không quá n. Ta còn cần K mũ n có số chiều bằng n, vì cơ sở chính tắc có n vector, mục hai chấm ba." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.2 — ĐLTT</span>$\sum\lambda_ie_i=O\Rightarrow$ mọi $\lambda_i=0$. Hệ ĐLTT <b>không chứa $O$</b>; hệ chứa hệ con PTTT thì PTTT.</div>`,
            say: "Kiến thức thứ hai, mục hai chấm hai. Hệ độc lập khi từ tổ hợp bằng không suy ra mọi hệ số bằng không. Hai nhận xét hay dùng. Hệ độc lập không chứa vector không, vì một nhân vector không bằng vector không với hệ số một khác không. Và hệ chứa một hệ con phụ thuộc thì chính nó phụ thuộc." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — không gian con</span>$W$ là không gian con $\iff\forall x,y\in W,\ \alpha,\beta\in K:\ \alpha x+\beta y\in W$. Luôn chứa $O$.</div><div class="box def"><span class="lbl">Ch. III §2.2 — cơ sở</span>Hệ sinh <b>và</b> ĐLTT. Cơ sở của $\{O\}$ là tập rỗng.</div>`,
            say: "Kiến thức thứ ba, mục một chấm hai: không gian con là tập đóng với phép cộng và phép nhân số, và luôn chứa vector không. Kiến thức thứ tư: cơ sở là hệ vừa sinh ra không gian, vừa độc lập tuyến tính. Chú ý nhỏ: không gian chỉ gồm vector không thì có cơ sở là tập rỗng, và số chiều bằng không. Điều này sẽ cần ở ý f." }
        ]}
      ]},

      /* ================= Ý a ================= */
      { sec: "Ý a) — Cách 1: phản ví dụ", title: "Nếu x + y thuộc W thì x, y thuộc W?", scenes: [
        { title: "Ý a) — Giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Thử $W$ là trục hoành trong $\mathbb R^2$. Tìm $x,y$ sao cho $x+y\in W$ nhưng $x\notin W$.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Chọn W là trục hoành trong R hai, tức mọi điểm có tung độ bằng không. Hãy tìm hai vector x và y sao cho tổng thuộc W nhưng x không thuộc W. Gợi ý: cho y là vector đối của x. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$W=\{(t,0):t\in\mathbb R\}$ là không gian con (đóng với cộng và nhân số, chứa $O$).</span></div><div class="step"><b class="n">2</b><span>Chọn $x=(0,1)$, $y=(0,-1)$.</span></div>`,
            say: "Bước một. W là tập các điểm t, không, là một đường thẳng qua gốc, đóng với phép cộng và nhân số, nên là không gian con. Bước hai. Chọn x bằng không, một và y bằng không, trừ một. Hai vector này nằm trên trục tung, không phải trên trục hoành." },
          { html: R`<div class="step"><b class="n">3</b><span>$x+y=(0,0)=O\in W$, nhưng $x=(0,1)\notin W$ (tung độ khác 0).</span></div><div class="box sum"><span class="lbl">Kết luận a)</span><b>SAI</b>. Phiên bản đúng: $x\in W$ và $x+y\in W$ ⇒ $y=(x+y)-x\in W$.</div>`,
            say: "Bước ba. Tổng x cộng y bằng không, không, chính là vector không, thuộc W vì mọi không gian con chứa vector không. Nhưng x bằng không, một có tung độ khác không nên không thuộc W. Giả thiết đúng, kết luận sai, nên phát biểu a sai. Phiên bản đúng: nếu x thuộc W và x cộng y thuộc W thì y bằng hiệu của chúng, nên cũng thuộc W." }
        ]}
      ]},

      /* ================= Ý b ================= */
      { sec: "Ý b) — Cách 1: phản ví dụ", title: "m ≤ n có suy ra ĐLTT?", scenes: [
        { title: "Ý b) — Giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Tìm hệ $m\le n$ vector trong $K^n$ mà PTTT, với $n=2$.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Lấy n bằng hai, tìm một hệ có không quá hai vector trong R hai mà vẫn phụ thuộc tuyến tính. Gợi ý: hai vector cùng phương, hoặc có hẳn một vector không. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$n=2$, $m=2$: $S=\{(1,0),\,(2,0)\}$.</span></div>$$2\cdot(1,0)-1\cdot(2,0)=(0,0)=O$$`,
            say: "Bước một. Lấy n bằng hai, m bằng hai, thỏa m nhỏ hơn hoặc bằng n. Hệ S gồm một, không và hai, không. Hai nhân một, không, trừ một nhân hai, không, bằng hai, không trừ hai, không, bằng không, không. Ta có tổ hợp bằng không với hệ số hai và trừ một, không đồng thời bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận b)</span>$S$ PTTT dù $m=n$ ⇒ <b>SAI</b>. (Ví dụ nữa: $S=\{O\}$, $m=1\le n$, PTTT vì $1\cdot O=O$.)</div><div class="callout">Đúng: $m\le n$ chỉ là điều <b>cần</b> để ĐLTT; $m=n$ cần thêm “ĐLTT” thì mới là cơ sở (2.4 iii).</div>`,
            say: "Kết luận. Hệ S phụ thuộc dù m bằng n, nên phát biểu b sai. Một phản ví dụ nữa còn nhỏ hơn: hệ chỉ gồm vector không, m bằng một, vẫn phụ thuộc vì một nhân vector không bằng không. Điều đúng là: m nhỏ hơn hoặc bằng n chỉ là điều kiện cần để độc lập chứ không đủ; muốn thành cơ sở với đúng n vector thì phải kiểm thêm độc lập, theo mệnh đề hai chấm bốn, phần ba." }
        ]}
      ]},

      /* ================= Ý c ================= */
      { sec: "Ý c) — Cách 1: Mệnh đề 2.4", title: "m > n có suy ra PTTT?", scenes: [
        { title: "Ý c) — Giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c</span>Câu này đúng hay sai? Nếu đúng, trích mệnh đề nào với số chiều của $K^n$?</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này trước. Hệ có nhiều hơn n vector trong K mũ n. Hãy nhớ số chiều của K mũ n bằng bao nhiêu, và nhìn lại mệnh đề hai chấm bốn xem phần nào nói về hệ có nhiều hơn n vector. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\dim K^n=n$ (cơ sở chính tắc có $n$ vector).</span></div><div class="step"><b class="n">2</b><span>$S$ có $m>n=\dim K^n$ vector.</span></div><div class="box sum"><span class="lbl">Kết luận c)</span>Theo <b>Mệnh đề 2.4 (ii)</b>: mọi hệ $>n$ vector đều PTTT ⇒ <b>ĐÚNG</b>.</div>`,
            say: "Bước một. Số chiều của K mũ n bằng n, vì cơ sở chính tắc có đúng n vector. Bước hai. Hệ S có m vector với m lớn hơn n, tức lớn hơn số chiều. Theo mệnh đề hai chấm bốn, phần hai, mọi hệ có nhiều hơn n vector trong không gian n chiều đều phụ thuộc tuyến tính. Vậy phát biểu c đúng. Đây là ý nhanh nhất của bài, chỉ hai dòng." }
        ]}
      ]},

      /* ================= Ý d ================= */
      { sec: "Ý d) — Cách 1: Mệnh đề 2.4", title: "m < n có sinh được K^n?", scenes: [
        { title: "Ý d) — Giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý d</span>Giả sử $S$ sinh ra $K^n$. Mệnh đề 2.4 (i) cho điều gì về số phần tử của $S$?</div>`,
            say: "Ý d, cách một. Em hãy dừng video và thử làm theo cách này trước. Dùng phản chứng: giả sử hệ S có m vector, m nhỏ hơn n, mà sinh ra được K mũ n. Mệnh đề hai chấm bốn, phần một, nói hệ sinh chứa một cơ sở. Cơ sở của K mũ n có bao nhiêu phần tử, và điều đó mâu thuẫn ở chỗ nào. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $S$ sinh ra $K^n$.</span></div><div class="step"><b class="n">2</b><span>Mệnh đề 2.4 (i): $S$ chứa một cơ sở của $K^n$, cơ sở này có $n$ phần tử.</span></div><div class="step"><b class="n">3</b><span>Nhưng $S$ chỉ có $m\lt n$ phần tử — mâu thuẫn.</span></div>`,
            say: "Bước một. Giả sử S sinh ra K mũ n. Bước hai. Theo mệnh đề hai chấm bốn, phần một, S chứa một cơ sở của K mũ n. Mọi cơ sở của K mũ n có đúng n phần tử, mục hai chấm ba. Bước ba. Nhưng S chỉ có m phần tử, với m nhỏ hơn n, nên không thể chứa một tập n phần tử. Mâu thuẫn, nên giả sử sai." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận d)</span>$S$ không sinh ra $K^n$ ⇒ <b>ĐÚNG</b>.</div><div class="callout">Ví dụ số $n=3,\ m=2$: $S=\{(1,0,0),(0,1,0)\}$, $\lambda_1e_1+\lambda_2e_2=(\lambda_1,\lambda_2,0)\neq(0,0,1)$.</div>`,
            say: "Vậy phát biểu d đúng. Để chắc hơn, kiểm bằng số: n bằng ba, m bằng hai, S gồm một, không, không và không, một, không. Mọi tổ hợp của chúng có dạng lăm-đa một, lăm-đa hai, không, tọa độ thứ ba luôn bằng không. Vì vậy vector không, không, một không bao giờ nhận được, và S không sinh ra R ba. Một cách khác: không gian L của S có số chiều không quá m, nhỏ hơn n." }
        ]}
      ]},

      /* ================= Ý e ================= */
      { sec: "Ý e) — Cách 1: phản ví dụ", title: "Hợp của hai hệ ĐLTT có ĐLTT?", scenes: [
        { title: "Ý e) — Giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý e</span>Tìm hai hệ một vector, mỗi hệ ĐLTT, nhưng hợp của chúng PTTT (trong $\mathbb R^2$).</div>`,
            say: "Ý e, cách một. Em hãy dừng video và thử làm theo cách này trước. Mỗi hệ chỉ cần một vector khác không là đã độc lập. Hãy chọn hai hệ như vậy trong R hai sao cho khi gộp lại thì hai vector cùng phương, nên phụ thuộc. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$S_1=\{(1,0)\}$, $S_2=\{(2,0)\}$: mỗi hệ có <b>một</b> vector $\neq O$ ⇒ ĐLTT.</span></div><div class="step"><b class="n">2</b><span>$S_1\cup S_2=\{(1,0),(2,0)\}$:</span></div>$$2\cdot(1,0)-1\cdot(2,0)=O$$`,
            say: "Bước một. S một gồm vector một, không, S hai gồm vector hai, không. Mỗi hệ chỉ có một vector khác không, nên độc lập: lăm-đa nhân vector khác không bằng không chỉ khi lăm-đa bằng không. Bước hai. Hợp S một và S hai gồm hai vector một, không và hai, không. Hai nhân một, không, trừ hai, không, bằng vector không với hệ số không tầm thường." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận e)</span>$S_1,S_2$ ĐLTT nhưng $S_1\cup S_2$ PTTT ⇒ <b>SAI</b>.</div><div class="callout">Đúng: nếu $S_1\cup S_2$ ĐLTT thì $S_1,S_2$ ĐLTT (hệ con của hệ ĐLTT là ĐLTT).</div>`,
            say: "Kết luận: phát biểu e sai. Nhớ chiều đúng của mệnh đề này là chiều ngược lại: nếu hợp độc lập thì mỗi hệ con độc lập, vì hệ con của hệ độc lập thì độc lập. Còn ghép hai hệ độc lập thì không bảo đảm gì, vì hai hệ có thể có vector cùng nằm trên một đường thẳng, nên phụ thuộc với nhau." }
        ]}
      ]},

      /* ================= Ý f ================= */
      { sec: "Ý f) — Cách 1: phản ví dụ", title: "Giao hai cơ sở có là cơ sở của giao?", scenes: [
        { title: "Ý f) — Giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý f</span>Thử $W_1=W_2=\mathbb R^2$ với hai cơ sở khác nhau. Giao hai cơ sở là gì? Giao hai không gian là gì?</div>`,
            say: "Ý f, cách một. Em hãy dừng video và thử làm theo cách này trước. Theo gợi ý của đề, lấy cả hai không gian đều là R hai, nhưng chọn hai cơ sở khác nhau, càng ít điểm chung càng tốt. Rồi so sánh giao của hai cơ sở với giao của hai không gian. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\mathcal B_1=\{(1,0),(0,1)\}$, $\ \mathcal B_2=\{(1,1),(1,-1)\}$.</span></div><div class="step"><b class="n">2</b><span>$\mathcal B_2$ là cơ sở: $\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-2\neq0$ ⇒ ĐLTT, đủ 2 vector (2.4 iii).</span></div>`,
            say: "Bước một. Lấy cơ sở chính tắc B một gồm một, không và không, một. Lấy B hai gồm một, một và một, trừ một. Bước hai. B hai cũng là cơ sở của R hai: định thức một nhân trừ một trừ một nhân một bằng trừ hai, khác không nên hai vector độc lập, mà R hai có số chiều hai, nên theo mệnh đề hai chấm bốn, phần ba, B hai là cơ sở." },
          { html: R`<div class="step"><b class="n">3</b><span>$\mathcal B_1\cap\mathcal B_2=\varnothing$ (không có vector chung), nhưng $W_1\cap W_2=\mathbb R^2$.</span></div><div class="box sum"><span class="lbl">Kết luận f)</span>$\varnothing$ sinh ra $\{O\}$, không phải $\mathbb R^2$ ($\dim=2$) ⇒ <b>SAI</b>.</div>`,
            say: "Bước ba. Bốn vector này đôi một khác nhau, nên giao của hai cơ sở là tập rỗng. Còn W một giao W hai chính là R hai. Tập rỗng chỉ sinh ra không gian gồm mỗi vector không, không phải R hai có số chiều hai. Vậy tập rỗng không là cơ sở của R hai, phát biểu f sai. Một phản ví dụ khác, một chiều: cùng là trục hoành, B một là một, không và B hai là hai, không." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hệ phương trình và hạng ma trận (ý c, d)", title: "Ch. II §2.9, §3.6 (≈ 3 phút)", scenes: [
        { title: "Chứng minh ý c) và d) không viện dẫn 2.4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ý c) $\sum\lambda_ie_i=O$ là hệ gì? Bao nhiêu phương trình, bao nhiêu ẩn? Ý d) hạng của ma trận $m\times n$ tối đa bao nhiêu?</div>`,
            say: "Cách hai, dành cho ý c và ý d, khi em quên mệnh đề hai chấm bốn. Em hãy dừng video và thử làm theo cách này trước. Với ý c, viết tổ hợp bằng không thành hệ phương trình thuần nhất, đếm số phương trình và số ẩn. Với ý d, xếp các vector thành dòng của một ma trận, hỏi hạng tối đa là bao nhiêu. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>c) $\lambda_1e_1+\cdots+\lambda_me_m=O$ trong $K^n$ ⇒ <b>$n$ phương trình</b>, <b>$m$ ẩn</b> $\lambda_i$, thuần nhất.</span></div><div class="step"><b class="n">2</b><span>Hạng $\le n\lt m$ ⇒ có $m-\mathrm{hạng}\ge1$ ẩn tự do ⇒ có nghiệm $\neq0$ ⇒ PTTT.</span></div>`,
            say: "Ý c. Mỗi vector e i có n tọa độ, nên đẳng thức tổ hợp bằng không trong K mũ n cho n phương trình, ẩn là m số lăm-đa. Hệ thuần nhất có m ẩn nhưng chỉ có n phương trình, với m lớn hơn n, nên hạng không quá n, nhỏ hơn m. Số ẩn tự do bằng m trừ hạng, ít nhất là một, nên hệ có nghiệm khác không. Vậy các vector phụ thuộc." },
          { html: R`<div class="callout">Ví dụ $n=2$, $m=3$: $(1,0),(0,1),(1,1)$. Hệ $\lambda_1+\lambda_3=0,\ \lambda_2+\lambda_3=0$; chọn $\lambda_3=1$ ⇒ $\lambda_1=\lambda_2=-1$. Thử: $-(1,0)-(0,1)+(1,1)=O$ ✔.</div>`,
            say: "Kiểm bằng số. Lấy n bằng hai, m bằng ba: ba vector một, không; không, một; một, một. Hệ phương trình là lăm-đa một cộng lăm-đa ba bằng không, và lăm-đa hai cộng lăm-đa ba bằng không. Chọn lăm-đa ba bằng một thì lăm-đa một và lăm-đa hai đều bằng trừ một. Thử lại: trừ một, không, trừ không, một, cộng một, một, bằng không, không. Đúng." },
          { html: R`<div class="step"><b class="n">3</b><span>d) Ma trận $m\times n$ có các dòng $e_i$: hạng $\le m\lt n$, mà $\dim L(S)=$ hạng (Ch. III §2.6).</span></div><div class="box sum"><span class="lbl">Kết luận Cách 2</span>$\dim L(S)\lt n=\dim K^n$ ⇒ $L(S)\neq K^n$. Khớp với Cách 1: c) ĐÚNG, d) ĐÚNG.</div>`,
            say: "Ý d. Xếp m vector thành m dòng của một ma trận m nhân n. Hạng không vượt quá số dòng m, mà m nhỏ hơn n. Số chiều của không gian sinh bởi các dòng chính là hạng, theo mục hai chấm sáu. Vậy L của S có số chiều nhỏ hơn n, trong khi K mũ n có số chiều n, nên L của S không thể bằng K mũ n. Cách hai khớp với cách một: ý c đúng, ý d đúng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hình dung hình học (tìm phản ví dụ)", title: "Ch. I: R², R³ (≈ 1 phút mỗi ý)", scenes: [
        { title: "Nhìn hình để tìm phản ví dụ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Trong $\mathbb R^2$, $\mathbb R^3$: 2 vector PTTT ⇔ cùng phương; không gian con là gì? Hai vector sinh ra gì trong $\mathbb R^3$?</div>`,
            say: "Cách ba, hình dung hình học, để tìm phản ví dụ thật nhanh. Em hãy dừng video và thử làm theo cách này trước. Nhớ lại chương một: hai vector phụ thuộc khi cùng phương; không gian con của R ba là đường thẳng hay mặt phẳng qua gốc. Hãy thử vẽ phác từng ý rồi so với kết quả ở trên. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<table class="mini"><tr><th>Ý</th><th>Hình dung</th><th>Kết quả</th></tr><tr><td>a)</td><td>W: đường thẳng qua O; x, y đối nhau ngoài W</td><td>Sai</td></tr><tr><td>b), e)</td><td>2 vector cùng phương</td><td>Sai</td></tr><tr><td>d)</td><td>2 vector chỉ sinh mặt phẳng, không phủ R³</td><td>Đúng</td></tr></table>`,
            say: "Ý a: W là đường thẳng qua gốc, hai vector đối nhau nằm ngoài đường thẳng có tổng bằng vector không, thuộc đường thẳng, nên sai. Ý b và ý e: hai vector cùng phương, tức hai mũi tên chồng lên nhau, luôn phụ thuộc, dù mỗi vector riêng lẻ độc lập, nên sai. Ý d: hai vector trong R ba chỉ sinh ra tối đa một mặt phẳng, không phủ kín R ba, nên đúng." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3</span>f): hai cơ sở khác nhau của $\mathbb R^2$ (hai cặp trục khác nhau) không có vector chung; giao là $\varnothing$ ⇒ SAI. Cách này dùng để <b>tìm</b> phản ví dụ, chưa phải là lời giải đủ.</div>`,
            say: "Ý f: hai cặp trục khác nhau của mặt phẳng, tức hai cơ sở khác nhau, thường không có vector nào chung, giao là tập rỗng, trong khi giao hai không gian là cả mặt phẳng. Sai. Lưu ý: cách ba chỉ giúp tìm ra phản ví dụ, còn khi viết bài em vẫn phải viết số cụ thể và kiểm tra bằng định nghĩa như ở cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "So sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1 Mệnh đề 2.4 / phản ví dụ</td><td>III §1.2, 2.2, 2.4</td><td>≈ 6 phút (cả bài)</td><td>mọi ý, viết bài</td></tr><tr><td>2 Hệ pt, hạng</td><td>II §2.9, 3.6</td><td>≈ 3 phút</td><td>c, d khi quên 2.4</td></tr><tr><td>3 Hình học</td><td>I</td><td>≈ 1 phút/ý</td><td>tìm phản ví dụ</td></tr></table>`,
            say: "Bảng so sánh. Cách một, chương ba các mục một chấm hai, hai chấm hai và mệnh đề hai chấm bốn, giải trọn cả sáu ý trong khoảng sáu phút. Cách hai, hệ phương trình và hạng, chương hai, khoảng ba phút, chỉ dùng cho ý c và ý d. Cách ba, hình học chương một, khoảng một phút mỗi ý, chỉ để tìm phản ví dụ nhanh." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn cho bài này</span><b>Cách 1</b>, mỗi ý 1–2 dòng: câu sai ⇒ phản ví dụ <b>bằng số</b> trong $\mathbb R^2$; câu đúng ⇒ trích đúng mục của Mệnh đề 2.4. <b>Cách 3</b> chỉ để tìm phản ví dụ trên nháp.</div>`,
            say: "Cách nên chọn khi thi. Dùng cách một cho cả sáu ý, mỗi ý chỉ một đến hai dòng. Câu sai thì đưa phản ví dụ bằng số trong R hai, đơn giản nhất có thể. Câu đúng thì trích đúng mục của mệnh đề hai chấm bốn. Trên giấy nháp, dùng cách ba để nhìn nhanh ra phản ví dụ. Cách hai chỉ cần khi em không nhớ mệnh đề, vì nó dài hơn." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung</span>Gặp “các phát biểu sau đúng hay sai”: thử <b>phản ví dụ nhỏ nhất</b> trong $\mathbb R^2$ trước; nếu không tìm được, phát biểu nhiều khả năng đúng ⇒ tìm mệnh đề để trích.</div>`,
            say: "Quy tắc chung cho mọi bài đúng sai. Thử ngay một phản ví dụ nhỏ nhất trong R hai: hai vector, vector không, hai vector cùng phương. Nếu phản ví dụ hiện ra, câu sai. Nếu thử mãi không ra, nhiều khả năng câu đúng, và em chuyển sang tìm mệnh đề hai chấm bốn hoặc nhận xét ở mục hai chấm hai để trích dẫn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo 1 — phát biểu “gần như luôn sai”</span>“$m\le n$ ⇒ ĐLTT”, “hợp hai hệ ĐLTT”, “giao hai cơ sở” — thường <b>sai</b>.</div><div class="box ex"><span class="lbl">Mẹo 2 — phát biểu đúng</span>“$m>n$ ⇒ PTTT”, “$m\lt n$ ⇒ không sinh $K^n$”: số lượng chỉ cho kết luận theo <b>một chiều</b>.</div>`,
            say: "Mẹo thứ nhất. Ba kiểu phát biểu gần như luôn sai: m nhỏ hơn hoặc bằng n thì độc lập; hợp hai hệ độc lập là độc lập; giao hai cơ sở là cơ sở. Mẹo thứ hai. Chỉ có hai chiều đếm số vector là đúng: nhiều hơn n thì phụ thuộc, ít hơn n thì không sinh đủ. Đếm số vector chỉ cho kết luận một chiều, không bao giờ cho kết luận độc lập hay sinh ra." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Phản ví dụ: kiểm <b>giả thiết đúng</b> (ĐLTT? là cơ sở? $m\le n$?) rồi kiểm <b>kết luận sai</b>. Phát biểu đúng: thử với $n=2$ vài vector.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Với phản ví dụ, kiểm hai việc: giả thiết có thật sự thỏa không, ví dụ mỗi hệ có độc lập thật không, có phải cơ sở thật không, rồi kiểm kết luận có thật sự sai không. Với phát biểu em cho là đúng, thử nhanh với n bằng hai và vài vector cụ thể: nếu thấy một ví dụ làm hỏng thì phải xem lại." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — hệ con, hệ vô hướng</span>Ý e): hệ $S_1=\{(1,0)\}$ và $S_2=\{(1,0)\}$ có hợp $\{(1,0)\}$ vẫn ĐLTT — <b>chọn phản ví dụ phải có hai vector khác nhau</b>.</div>`,
            say: "Bẫy thứ nhất, ở ý e. Nếu em chọn S một và S hai cùng bằng tập chỉ có vector một, không, thì hợp của chúng vẫn là tập một phần tử và vẫn độc lập, phản ví dụ hỏng. Phản ví dụ phải có hai vector khác nhau nhưng cùng phương, như một, không và hai, không. Luôn kiểm lại hợp thật sự có mấy phần tử." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — ý f)</span>Quên rằng $\varnothing$ chỉ sinh $\{O\}$. Giao hai cơ sở rỗng không phải cơ sở của $\mathbb R^2$.</div><div class="box warn"><span class="lbl">Bẫy 3 — chỉ nói “sai” không có ví dụ</span>Không có số cụ thể ⇒ không được điểm.</div>`,
            say: "Bẫy thứ hai, ở ý f: tập rỗng sinh ra không gian chỉ có vector không, nên giao hai cơ sở rỗng không thể là cơ sở của R hai. Bẫy thứ ba, ở mọi ý sai: chỉ ghi sai mà không có ví dụ số cụ thể thì không được điểm. Hãy ghi rõ vector nào, tổ hợp nào bằng không, hay tọa độ nào nằm ngoài không gian." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Nhắc lại những điều cần nhớ", scenes: [
        { title: "Tổng kết bài 22", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) <b>S</b> &nbsp; b) <b>S</b> &nbsp; c) <b>Đ</b> &nbsp; d) <b>Đ</b> &nbsp; e) <b>S</b> &nbsp; f) <b>S</b></div><div class="chips"><span class="chip c1">C1: 2.4 + phản ví dụ</span><span class="chip c2">C2: hệ pt, hạng (c, d)</span><span class="chip c3">C3: hình học</span></div>`,
            say: "Tổng kết. Đáp số bài hai mươi hai: ý a sai, ý b sai, ý c đúng, ý d đúng, ý e sai, ý f sai. Hai ý đúng là c và d, đúng nhờ mệnh đề hai chấm bốn. Bốn ý sai có phản ví dụ bằng số trong R hai. Ba cách: mệnh đề hai chấm bốn và phản ví dụ, hệ phương trình và hạng, hình dung hình học." },
          { html: R`<div class="box thm"><span class="lbl">Ba điều nhớ</span>1. $m>n$ ⇒ PTTT; $m\lt n$ ⇒ không sinh $K^n$ (Mệnh đề 2.4).<br>2. Câu sai ⇒ phản ví dụ nhỏ trong $\mathbb R^2$, kiểm cả giả thiết lẫn kết luận.<br>3. Đếm số vector chỉ cho kết luận một chiều.</div>`,
            say: "Ba điều cần nhớ. Một: nhiều hơn n vector thì phụ thuộc, ít hơn n vector thì không sinh ra K mũ n, theo mệnh đề hai chấm bốn. Hai: câu sai thì đưa phản ví dụ nhỏ trong R hai và kiểm cả giả thiết lẫn kết luận. Ba: đếm số vector chỉ cho kết luận theo một chiều. Em hãy làm lại sáu ý không nhìn video, rồi sang xem bài chín và dạng sáu để luyện loại A. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
