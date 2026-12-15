/* Video giải bài — Chương 3, e6: Bài 6 — Giáo trình (tập con nào của R_n[X] là không gian con) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e6"] = {
    id: "g-e6", title: "bài 6 — tập đa thức nào là không gian con của không gian đa thức bậc không quá n", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 6 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong không gian $\mathbb R_n[X]$ các đa thức bậc $\le n$, các tập nào là không gian con:<br>a) $W_a=\{p\in\mathbb R_n[X]:\ p(0)=0\}$.<br>b) $W_b=\{p\in\mathbb R_n[X]:\ \text{bậc của }p=k\}$.</div>`,
            say: "Chào em. Đây là video của bài sáu chương ba. Đề cho không gian R n của X, gồm các đa thức có bậc nhỏ hơn hoặc bằng n. Ý a hỏi tập các đa thức p mà p của không bằng không có là không gian con không. Ý b hỏi tập các đa thức có bậc đúng bằng k có là không gian con không. Ta sẽ giải trọn cả hai ý." },
          { html: R`<div class="chips"><span class="chip c1">a) điều kiện $p(0)=0$ — một phương trình</span><span class="chip c2">b) điều kiện “bậc đúng $k$”</span><span class="chip c3">Hỏi: là / không là không gian con</span></div><div class="callout">Hai điều kiện trông na ná nhau, nhưng một ý <b>là</b>, một ý <b>không</b>. Phải biết vì sao.</div>`,
            say: "Thầy gạch chân dữ kiện. Cả hai ý đều là một tập con xác định bởi một điều kiện, và câu hỏi là tập đó có là không gian con hay không. Hai điều kiện nhìn rất giống nhau, nhưng một ý là không gian con, một ý thì không. Mục tiêu của video là em nhìn điều kiện và biết ngay nó thuộc loại nào, rồi trình bày trong một phút." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 2: tập con có là không gian con?</span><span class="chip c2">3 cách cho ý a)</span><span class="chip c3">1 cách cho ý b)</span></div><div class="box warn"><span class="lbl">Dấu hiệu</span>“Tập nào là không gian con” ⇒ kiểm $O\in W$ trước, rồi kiểm đóng với phép cộng và nhân số.</div>`,
            say: "Nhận diện. Đây là dạng hai: kiểm tra một tập con có là không gian con hay không. Dấu hiệu rất rõ: đề hỏi tập nào là không gian con. Bước đầu tiên luôn là kiểm vector không có thuộc tập hay không, vì nếu không thì kết thúc ngay. Sau đó mới kiểm tập đóng với phép cộng và phép nhân với số. Bài này có bốn cách: ba cách cho ý a, một cách cho ý b." },
          { html: R`<div class="chips"><span class="chip c1">a1: tiêu chuẩn $\alpha p+\beta q$ — Ch. III §1.2</span><span class="chip c2">a2: hạt nhân $\operatorname{Ker}$ — Ch. IV §1.3</span><span class="chip c3">a3: $W=L(X,\dots,X^n)$ — Ch. III §1.3</span></div><div class="chips"><span class="chip c4">b4: $O\notin W$ hoặc phản ví dụ — Ch. III §1.2, Ch. 0 §3.1</span></div>`,
            say: "Bốn cách cụ thể. Cách một, ý a: dùng thẳng tiêu chuẩn tổ hợp, chương ba mục một chấm hai. Cách hai, ý a: nhận ra tập này là hạt nhân của một ánh xạ tuyến tính, kiến thức chương bốn mục một chấm ba. Cách ba, ý a: viết tập thành không gian sinh bởi các lũy thừa của X, chương ba mục một chấm ba. Cách bốn, ý b: chỉ ra vector không không thuộc tập, hoặc cho một phản ví dụ về phép cộng, có dùng khái niệm bậc của chương không." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Không gian con, hạt nhân, không gian sinh, bậc", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — không gian con</span>$W\subset V$, $W\neq\varnothing$ là không gian con $\iff$ $\forall x,y\in W,\ \forall\alpha,\beta\in K:\ \alpha x+\beta y\in W$.<br>Hệ quả: $O\in W$ (lấy $\alpha=\beta=0$).</div>`,
            say: "Công cụ thứ nhất, chương ba mục một chấm hai. Tập con khác rỗng W của V là không gian con khi và chỉ khi với mọi x, y trong W và mọi số anpha, bêta, tổ hợp anpha x cộng bêta y vẫn nằm trong W. Hệ quả quan trọng: lấy anpha bằng bêta bằng không thì vector không phải thuộc W. Nên nếu vector không không thuộc tập thì chắc chắn không phải không gian con." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 — hạt nhân</span>$f:V\to U$ tuyến tính $\Rightarrow\ \operatorname{Ker}f=\{x\in V:f(x)=O\}$ là không gian con của $V$.</div>`,
            say: "Công cụ thứ hai, chương bốn mục một chấm ba. Nếu f là ánh xạ tuyến tính từ V vào U thì hạt nhân của f, gồm các vector x mà f của x bằng vector không, luôn là một không gian con của V. Đây là cách nhìn rất mạnh: một điều kiện dạng đại lượng tuyến tính bằng không chính là hạt nhân của một ánh xạ tuyến tính, nên không cần kiểm tra gì thêm." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.3 — không gian sinh</span>$L(A)$ = không gian con bé nhất chứa $A$; $L(e_1,\dots,e_m)=\{x_1e_1+\cdots+x_me_m\}$. Mọi $L(A)$ <b>đều là</b> không gian con.</div>`,
            say: "Công cụ thứ ba, chương ba mục một chấm ba. Không gian sinh bởi tập A là không gian con bé nhất chứa A. Với các vector e một đến e m, nó gồm mọi tổ hợp tuyến tính x một e một cộng đến x m e m. Một khi ta viết được tập của mình dưới dạng không gian sinh thì nó tự động là không gian con, và còn cho ta luôn các vector sinh." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.1 — bậc</span>$p=a_0+a_1X+\cdots+a_nX^n$, $\deg p=$ chỉ số lớn nhất có $a_i\neq0$.<br><b>Đa thức 0 không có bậc.</b> $\mathbb R_n[X]$ gồm đa thức 0 và các đa thức bậc $\le n$.</div>`,
            say: "Công cụ thứ tư, chương không mục ba chấm một, về bậc của đa thức. Bậc của đa thức là chỉ số lớn nhất của một hệ số khác không. Điều cần nhớ nhất: đa thức không không có bậc, hoặc nói cách khác nó không có bậc nào hết. Còn không gian R n của X gồm đa thức không và các đa thức bậc nhỏ hơn hoặc bằng n. Điểm này là chìa khóa của ý b." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: tiêu chuẩn αp+βq", title: "Kiểm tra trực tiếp (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>$W_a=\{p:p(0)=0\}$. Kiểm $O\in W_a$; lấy $p,q\in W_a$, $\alpha,\beta\in\mathbb R$, tính $(\alpha p+\beta q)(0)$.</div>`,
            say: "Ý a, cách một, tiêu chuẩn tổ hợp. Em hãy dừng video và thử làm theo cách này trước. Kiểm vector không có thuộc tập không. Rồi lấy hai đa thức p và q bất kỳ trong tập, hai số thực anpha, bêta, tính giá trị của anpha p cộng bêta q tại điểm không, xem có bằng không hay không. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Đa thức $O$ (đa thức 0): $O(0)=0$ ⇒ $O\in W_a$, nên $W_a\neq\varnothing$.</span></div>`,
            say: "Bước một: kiểm tập không rỗng. Đa thức không có giá trị tại điểm không bằng không, nên nó thuộc tập W a. Vậy W a khác rỗng, và ta có vector không bên trong, đúng như điều kiện cần của không gian con." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy $p,q\in W_a$: tức $p(0)=0$ và $q(0)=0$.</span></div><div class="callout">Hai giả thiết này là <b>toàn bộ dữ kiện</b> ta được dùng.</div>`,
            say: "Bước hai: lấy hai đa thức p và q bất kỳ thuộc W a. Theo định nghĩa của tập, p của không bằng không và q của không bằng không. Đây là hai giả thiết duy nhất ta được phép dùng, và ta sẽ dùng chúng ngay ở bước kế tiếp." },
          { html: R`<div class="step"><b class="n">3</b><span>Với $\alpha,\beta\in\mathbb R$: $(\alpha p+\beta q)(0)=\alpha p(0)+\beta q(0)$</span></div><div class="callout">Giá trị tại một điểm là phép <b>tuyến tính</b> theo đa thức.</div>`,
            say: "Bước ba: giá trị của anpha p cộng bêta q tại điểm không. Phép tính giá trị tại một điểm tương thích với phép cộng đa thức và phép nhân với số, nên bằng anpha nhân p của không, cộng bêta nhân q của không. Đây là chỗ then chốt: điều kiện nằm ở chỗ đánh giá tại không, và phép đánh giá tại một điểm là phép tuyến tính." },
          { html: R`$$(\alpha p+\beta q)(0)=\alpha\cdot0+\beta\cdot0=0$$<div class="callout">Đa thức $\alpha p+\beta q$ vẫn có bậc $\le n$ và triệt tiêu tại $0$ ⇒ thuộc $W_a$. Vậy $W_a$ <b>là</b> không gian con. ≈ 1 phút.</div>`,
            say: "Thay giả thiết: anpha nhân không cộng bêta nhân không, bằng không. Đa thức anpha p cộng bêta q vẫn có bậc nhỏ hơn hoặc bằng n, vì R n của X là không gian vector, và có giá trị tại không bằng không, nên thuộc W a. Kết luận: W a là không gian con của R n của X. Cách này mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: hạt nhân Ker", title: "Nhìn thấy ngay là hạt nhân (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Định nghĩa $\varepsilon_0:\mathbb R_n[X]\to\mathbb R$, $\varepsilon_0(p)=p(0)$. Chứng minh $\varepsilon_0$ tuyến tính, rồi nhận ra $W_a$ là gì của $\varepsilon_0$.</div>`,
            say: "Ý a, cách hai, dùng kiến thức chương bốn. Em hãy dừng video và thử làm theo cách này trước. Định nghĩa phép thế: lấy đa thức p, cho giá trị p của không. Hãy chứng minh phép này tuyến tính, rồi nhận ra tập W a chính là hạt nhân của phép đó. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\varepsilon_0:\mathbb R_n[X]\to\mathbb R$, $\ \varepsilon_0(p)=p(0)$.</span></div><div class="step"><b class="n">2</b><span>$\varepsilon_0(\alpha p+\beta q)=(\alpha p+\beta q)(0)=\alpha p(0)+\beta q(0)=\alpha\varepsilon_0(p)+\beta\varepsilon_0(q)$</span></div>`,
            say: "Phép thế epsilon không biến đa thức p thành số thực p của không. Nó tuyến tính, vì epsilon không của anpha p cộng bêta q bằng giá trị của tổ hợp đó tại không, và bằng anpha nhân p của không cộng bêta nhân q của không, tức anpha epsilon không của p cộng bêta epsilon không của q. Đó đúng là định nghĩa ánh xạ tuyến tính, chương bốn mục một chấm một." },
          { html: R`$$W_a=\{p:\varepsilon_0(p)=0\}=\operatorname{Ker}\varepsilon_0$$<div class="callout">Hạt nhân của ánh xạ tuyến tính (Ch. IV §1.3) ⇒ <b>là</b> không gian con. ≈ 30 giây.</div>`,
            say: "Tập W a gồm các đa thức p mà epsilon không của p bằng không, nên chính là hạt nhân của epsilon không. Theo chương bốn mục một chấm ba, hạt nhân của ánh xạ tuyến tính là không gian con. Xong, không phải kiểm gì thêm. Cách này nhanh nhất về số dòng viết, nhưng em chỉ dùng được khi đề cho phép dùng kiến thức chương bốn." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: W = L(X,…,Xⁿ)", title: "Không gian sinh, cho luôn cơ sở (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Viết $p=a_0+a_1X+\cdots+a_nX^n$. Tính $p(0)$ theo hệ số, rồi chứng minh $W_a=L(X,X^2,\dots,X^n)$ bằng hai bao hàm.</div>`,
            say: "Ý a, cách ba, nhận ra không gian sinh. Em hãy dừng video và thử làm theo cách này trước. Viết đa thức p theo các hệ số a không đến a n. Tính p của không theo hệ số. Từ đó thử chứng minh W a bằng không gian sinh bởi X, X bình, đến X mũ n. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$p=a_0+a_1X+\cdots+a_nX^n\ \Rightarrow\ p(0)=a_0$</span></div>`,
            say: "Bước một: giá trị tại không của một đa thức chính là hệ số tự do. Thật vậy, thay X bằng không, mọi lũy thừa của X biến mất, chỉ còn a không. Do đó điều kiện p của không bằng không tương đương với a không bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>$p\in W_a\iff a_0=0\iff p=a_1X+a_2X^2+\cdots+a_nX^n$</span></div>`,
            say: "Bước hai: p thuộc W a khi và chỉ khi hệ số tự do a không bằng không. Khi đó đa thức chỉ còn các hạng tử từ bậc một đến bậc n, tức p bằng a một X cộng a hai X bình, đến a n X mũ n. Hai chiều đều đúng, vì ta chỉ dùng các phép biến đổi tương đương." },
          { html: R`$$W_a=L(X,X^2,\dots,X^n)$$<div class="callout">Mỗi phần tử của $W_a$ là tổ hợp của $X,\dots,X^n$ (⊂); mỗi tổ hợp như thế có hệ số tự do $0$ (⊃).</div>`,
            say: "Từ đó W a bằng không gian sinh bởi X, X bình, đến X mũ n. Chiều bao hàm thứ nhất: mỗi phần tử của W a là tổ hợp của các lũy thừa này. Chiều thứ hai: mỗi tổ hợp tuyến tính của chúng có hệ số tự do bằng không, nên thuộc W a. Vì mọi không gian sinh đều là không gian con, W a là không gian con." },
          { html: R`<div class="step"><b class="n">3</b><span>$X,X^2,\dots,X^n$ ĐLTT (bậc khác nhau từng đôi một) ⇒ là <b>cơ sở</b> của $W_a$ ⇒ $\dim W_a=n$.</span></div>`,
            say: "Thêm một ý lấy điểm cộng: các đa thức X, X bình, đến X mũ n độc lập tuyến tính, vì chúng có bậc khác nhau từng đôi một và không có hệ số tự do. Vậy chúng là cơ sở của W a, và số chiều của W a bằng n. Nếu đề hỏi tiếp tìm cơ sở hay số chiều thì ta đã có sẵn, đó là ưu điểm lớn của cách ba. Cách này mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 4 ================= */
      { sec: "Ý b) — Cách 4: O ∉ W, phản ví dụ", title: "Đa thức 0 không có bậc k (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>$W_b=\{p:\deg p=k\}$. Đa thức 0 có thuộc $W_b$ không? Tìm thêm hai đa thức bậc $k$ mà tổng không còn bậc $k$ (gợi ý: $X^k$ và $1-X^k$).</div>`,
            say: "Ý b, cách bốn. Em hãy dừng video và thử làm theo cách này trước. Hai câu hỏi. Một: đa thức không có bậc k hay không? Hai: tìm hai đa thức đều có bậc k, mà tổng của chúng thì bậc không còn là k. Gợi ý: thử X mũ k và một trừ X mũ k. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đa thức $O$ <b>không có bậc</b> (Ch. 0 §3.1) ⇒ $\deg O\neq k$ ⇒ $O\notin W_b$.</span></div>`,
            say: "Bước một: kiểm vector không. Đa thức không không có bậc, nên không thể nói nó có bậc k. Vậy đa thức không không thuộc W b. Theo nhận xét ở mục một chấm hai, mọi không gian con đều chứa vector không, nên W b không thể là không gian con. Chỉ một câu này đã đủ kết luận." },
          { html: R`<div class="callout">Đúng cho <b>mọi</b> $k\in\{0,1,\dots,n\}$, kể cả $k=0$: khi đó $W_b$ là các hằng số khác 0 — không chứa $0$.</div>`,
            say: "Lưu ý quan trọng: lập luận này đúng cho mọi giá trị của k từ không đến n, kể cả k bằng không. Khi k bằng không, W b là tập các hằng số khác không, và tập đó rõ ràng không chứa số không, tức không chứa đa thức không. Nên em không cần chia trường hợp theo k." },
          { html: R`<div class="step"><b class="n">2</b><span>Cách thứ hai nhìn lại (với $k\ge1$): $p=X^k$, $q=1-X^k$, $\deg p=\deg q=k$.</span></div>`,
            say: "Bước hai là một cách khác để thấy W b hỏng, dùng phản ví dụ về phép cộng, với k lớn hơn hoặc bằng một. Lấy p bằng X mũ k, bậc k. Lấy q bằng một trừ X mũ k, hệ số cao nhất là trừ một, khác không, nên bậc cũng đúng bằng k. Cả hai đều thuộc W b." },
          { html: R`$$p+q=X^k+(1-X^k)=1$$<div class="callout">Tổng bằng $1$, bậc $0\neq k$ ⇒ $p+q\notin W_b$ ⇒ <b>không đóng</b> với phép cộng.</div>`,
            say: "Tổng của hai đa thức đó là X mũ k cộng một trừ X mũ k, bằng một. Đa thức một có bậc không, mà k lớn hơn hoặc bằng một nên không bằng k. Vậy tổng không thuộc W b, tức W b không đóng với phép cộng. Hai lập luận cho cùng một kết luận: W b không là không gian con. Bài học: bậc có thể tụt khi cộng, vì các hạng tử cao nhất triệt tiêu nhau." },
          { html: R`<div class="box warn"><span class="lbl">Đối chiếu: “bậc $\le k$”</span>Tập $\{p:\deg p\le k\}\cup\{O\}=\mathbb R_k[X]$ <b>là</b> không gian con. Chỉ vì bậc “đúng bằng $k$” mới hỏng.</div>`,
            say: "Đối chiếu để em khỏi nhầm. Nếu đề hỏi tập các đa thức có bậc nhỏ hơn hoặc bằng k, tức R k của X, thì đó là không gian con, vì tổng hai đa thức bậc nhỏ hơn hoặc bằng k vẫn có bậc nhỏ hơn hoặc bằng k, và vector không cũng thuộc tập. Chỉ khi viết bậc đúng bằng k thì mới hỏng. Cách bốn mất khoảng một phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1 $\alpha p+\beta q$</td><td>Ch. III §1.2</td><td>≈ 1 phút</td><td>Luôn dùng được</td></tr><tr><td>a2 Ker $\varepsilon_0$</td><td>Ch. IV §1.3</td><td>≈ 30 giây</td><td>Nhìn ra ánh xạ tuyến tính</td></tr><tr><td>a3 $L(X,\dots,X^n)$</td><td>Ch. III §1.3</td><td>≈ 1 phút</td><td>🏆 cần cơ sở, số chiều</td></tr><tr><td>b4 $O\notin W$</td><td>Ch. III §1.2, Ch. 0 §3.1</td><td>≈ 1 phút</td><td>🏆 ý b</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Cách một, tiêu chuẩn tổ hợp, khoảng một phút, luôn dùng được. Cách hai, hạt nhân, khoảng ba mươi giây, nhưng cần nhìn ra ánh xạ tuyến tính và dùng kiến thức chương bốn. Cách ba, không gian sinh, khoảng một phút, và cho luôn cơ sở và số chiều. Cách bốn cho ý b, khoảng một phút, chỉ cần câu đa thức không không có bậc k." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 3</b>: vừa chứng minh vừa cho cơ sở $X,\dots,X^n$, $\dim=n$ (điểm cộng nếu đề hỏi tiếp). b) <b>Cách 4</b>: một câu “đa thức 0 không có bậc $k$”. Cả bài ≈ 2 phút.</div>`,
            say: "Cho bài này, thầy khuyên ý a dùng cách ba, vì nó vừa chứng minh vừa cho luôn cơ sở và số chiều, rất hay được hỏi tiếp trong đề. Nếu thiếu thời gian thì cách một cũng đủ điểm. Ý b dùng cách bốn, chỉ cần một câu: đa thức không không có bậc k. Cả bài mất khoảng hai phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tập con có là không gian con</span>① Kiểm $O\in W$ trước (5 giây): không thì dừng. ② Điều kiện là <b>phương trình tuyến tính thuần nhất</b> ⇒ <b>là</b>. ③ Có “bậc đúng bằng”, “$=1$”, “tích”, “$\ge$” ⇒ nghi ngờ, tìm phản ví dụ.</div>`,
            say: "Quy tắc chung khi gặp bài tập con có là không gian con. Một: kiểm vector không trước, mất năm giây, không thuộc thì dừng ngay. Hai: nếu điều kiện là một phương trình tuyến tính thuần nhất, tức vế phải bằng không, thì gần như chắc chắn là không gian con. Ba: nếu điều kiện có bậc đúng bằng, có bằng một, có tích, hay bất đẳng thức, thì nghi ngờ và đi tìm phản ví dụ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh: “=0” hay “=1”?</span>$p(0)=0$, $p'(c)=0$, $\int_0^1p=0$ đều là điều kiện tuyến tính <b>thuần nhất</b> ⇒ là không gian con. $p(0)=1$ thì <b>không</b> (không chứa $O$).</div>`,
            say: "Mẹo nhìn nhanh số một. Các điều kiện như p của không bằng không, đạo hàm của p tại điểm c bằng không, hay tích phân của p từ không đến một bằng không đều là điều kiện tuyến tính thuần nhất, nên các tập tương ứng là không gian con. Còn nếu vế phải là một, ví dụ p của không bằng một, thì vector không không thuộc tập, và tập không phải không gian con." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: một ví dụ số cho ý a)</span>$p=X+1\notin W_a$ (vì $p(0)=1$); $p=X,\ q=X^2\in W_a$ và $p+q=X+X^2\in W_a$ ✔, $3p=3X\in W_a$ ✔.</div>`,
            say: "Mẹo thử lại hai mươi giây cho ý a: thử với ví dụ cụ thể. Đa thức X cộng một có giá trị một tại không, nên không thuộc W a, đúng như kỳ vọng. Còn X và X bình đều thuộc W a, tổng X cộng X bình vẫn có giá trị không tại không, và ba lần X cũng vậy. Ví dụ số không chứng minh được, nhưng cho em thấy chiều của kết luận." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: ý b) bằng số cụ thể</span>$n=2$, $k=2$: $X^2$ và $1-X^2$ đều bậc 2; tổng $=1$ bậc 0 ⇒ không đóng ✔. Còn $O$: không có bậc ⇒ $O\notin W_b$ ✔.</div>`,
            say: "Mẹo thử lại mười giây cho ý b: chọn n bằng hai và k bằng hai cho dễ thấy. X bình và một trừ X bình đều có bậc hai, tổng bằng một có bậc không, nên không đóng với phép cộng. Và đa thức không không có bậc, nên không thuộc tập. Hai lập luận cùng cho kết quả không là không gian con, rất đáng tin." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Nói “$\deg O=0$” hoặc “$\deg O=-\infty$ nên $\le n$” rồi kết luận $O\in W_b$ — <b>sai</b>: $O$ không có bậc $k$.<br>• Quên kiểm $O\in W$ rồi mới kết luận “là” — thiếu bước.<br>• Với $k=0$ mà vẫn dùng $X^k$ và $1-X^k$: lúc đó $1-X^0=0$. Dùng $O\notin W_b$ cho an toàn.</div>`,
            say: "Các bẫy hay gặp. Một: nhầm bậc của đa thức không bằng không hoặc âm vô cực, rồi kết luận nó thuộc W b. Sai, vì đa thức không không có bậc đúng bằng k nào cả. Hai: khi chứng minh là không gian con mà quên kiểm vector không và tập khác rỗng. Ba: dùng phản ví dụ X mũ k và một trừ X mũ k với k bằng không, khi đó một trừ X mũ không bằng không, hỏng. Trường hợp đó dùng vector không cho an toàn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $W_a=\{p(0)=0\}$ <b>là</b> không gian con, $W_a=L(X,\dots,X^n)$, $\dim W_a=n$.<br>b) $W_b=\{\deg p=k\}$ <b>không</b> là không gian con.</div>`,
            say: "Tóm tắt bài sáu. Ý a: tập các đa thức triệt tiêu tại không là không gian con, và nó bằng không gian sinh bởi X đến X mũ n, số chiều bằng n. Ý b: tập các đa thức có bậc đúng bằng k không phải không gian con, vì đa thức không không có bậc k, và vì X mũ k cộng một trừ X mũ k bằng một có bậc không." },
          { html: R`<div class="callout">🎯 Đề thi: điều kiện <b>tuyến tính thuần nhất</b> ⇒ <b>là</b> (Cách 1 hoặc 3). Điều kiện <b>bậc đúng bằng / vế phải ≠ 0 / tích</b> ⇒ <b>không</b>: $O\notin W$ hoặc phản ví dụ.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Điều kiện tuyến tính thuần nhất thì là không gian con, trình bày bằng cách một hoặc cách ba. Điều kiện có bậc đúng bằng, vế phải khác không, hay tích thì không phải, và chỉ cần chỉ ra vector không không thuộc tập hoặc một phản ví dụ. Em nên làm lại cả hai ý mà không xem video, rồi đối chiếu với đáp số." }
        ]}
      ]}
    ]
  };
})();
