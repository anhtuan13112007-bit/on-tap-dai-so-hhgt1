/* Video giải bài — Chương 3, e1: Bài 1 — Giáo trình (không gian các hàm số và các không gian con) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e1"] = {
    id: "g-e1", title: "Bài 1 — không gian các hàm số và bảy tập con: chỉ b) không phải không gian con", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 1 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh tập các hàm số xác định trên $\mathbb R$ với phép cộng và nhân thông thường là không gian vector trên $\mathbb R$. Tập con nào là không gian con:<br>a) hàm liên tục. b) hàm không âm. c) hàm hằng. d) hàm khả vi. e) hàm khả tích trên $[a,b]$. f) hàm biểu diễn được bằng chuỗi lũy thừa tại $0$, bán kính hội tụ dương. g) hàm bị chặn.</div>`,
            say: "Chào em. Đây là video của bài một chương ba. Đề có hai phần. Phần đầu: chứng minh tập các hàm số xác định trên tập số thực, với phép cộng và nhân với số thông thường, là không gian vector. Phần sau: trong bảy tập con, a là hàm liên tục, b là hàm không âm, c là hàm hằng, d là hàm khả vi, e là hàm khả tích trên đoạn a b, f là hàm khai triển được thành chuỗi lũy thừa tại không, g là hàm bị chặn, tập nào là không gian con." },
          { html: R`<div class="chips"><span class="chip c1">Phần đầu: 8 tiên đề</span><span class="chip c2">7 tập con: a)–g)</span><span class="chip c3">Chỉ b) là “không”</span></div><div class="callout">Đáp số để đối chiếu: a), c), d), e), f), g) là không gian con; <b>b) không phải</b> (phản ví dụ $f\equiv1$, $\alpha=-1$).</div>`,
            say: "Thầy gạch chân dữ kiện. Có tám việc phải làm: một việc chứng minh không gian vector, và bảy việc kiểm tra từng tập con. Để em đối chiếu ngay đáp số: sáu tập là không gian con, gồm a, c, d, e, f, g. Chỉ ý b, hàm không âm, không phải không gian con, với phản ví dụ là hàm hằng một nhân với số trừ một. Việc của chúng ta là hiểu vì sao, và biết cách nào nhanh nhất." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1, dạng 2 và bốn cách trình bày", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Phần đầu ⇒ Dạng 1: kiểm 8 tiên đề</span><span class="chip c2">Bảy ý ⇒ Dạng 2: kiểm không gian con</span></div><div class="callout">Phần đầu cùng kiểu với ví dụ mẫu dạng 1 (dãy số); ở đây là <b>hàm số</b>, tiên đề đúng “tại từng điểm $x$”.</div>`,
            say: "Nhận diện. Phần đầu thuộc dạng một: chứng minh một tập là không gian vector, bằng cách kiểm tám tiên đề. Giống hệt ví dụ dãy số ở video dạng một, chỉ khác là bây giờ đối tượng là hàm số, và tiên đề đúng tại từng điểm x. Bảy ý sau thuộc dạng hai: kiểm một tập con có là không gian con hay không, bằng tiêu chuẩn ở mục một chấm hai." },
          { html: R`<div class="chips"><span class="chip c1">Phần đầu — Cách 1: 8 tiên đề tại từng $x$</span><span class="chip c2">Cách 2: tiêu chuẩn gộp $\alpha f+\beta g\in W$</span></div><div class="chips"><span class="chip c3">Cách 3: kiểm riêng $O$, cộng, nhân số</span><span class="chip c4">Cách 4: nhận ra $W=L(\dots)$ / dây chuyền</span></div>`,
            say: "Có bốn cách. Cách một dành cho phần đầu: kiểm tám tiên đề tại từng điểm x. Ba cách còn lại dành cho bảy tập con. Cách hai: tiêu chuẩn gộp, chứng minh an-pha f cộng bê-ta g vẫn thuộc tập. Cách ba: kiểm riêng ba điều kiện, chứa vector không, đóng với phép cộng, đóng với nhân số. Cách bốn: nhận ra tập đó là không gian sinh bởi một số vector, hoặc là một tập con trong dây chuyền các không gian con." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhìn nhanh</span>Điều kiện <b>một phía</b> ($\ge0$, $>0$, “tăng”) ⇒ thường <b>hỏng</b> khi nhân $-1$.<br>Điều kiện “tồn tại / hữu hạn / bị chặn / liên tục…” ⇒ thường <b>giữ</b> qua tổ hợp tuyến tính.</div>`,
            say: "Dấu hiệu nhìn nhanh, em nên thuộc. Điều kiện một phía, như lớn hơn hoặc bằng không, lớn hơn không, hay hàm tăng, thường bị hỏng khi nhân với số trừ một. Còn các điều kiện kiểu có tồn tại, hữu hạn, bị chặn, liên tục, thường được giữ lại qua tổ hợp tuyến tính. Với quy tắc này, nhìn vào bảy ý, em đã đoán được ý b là ý duy nhất không đúng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Ba mảnh lý thuyết", scenes: [
        { title: "Mục 1.1, 1.2, 1.3 và Giải tích", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.1 — không gian hàm</span>$F(\mathbb R)$: mọi hàm $\mathbb R\to\mathbb R$, $\ (f+g)(x)=f(x)+g(x)$, $\ (\alpha f)(x)=\alpha f(x)$. Tám tiên đề (V1)–(V8) đúng vì chúng đúng với <b>số thực tại từng $x$</b>. $O$ là hàm $\equiv0$, $-f$ là hàm $x\mapsto-f(x)$.</div>`,
            say: "Lý thuyết thứ nhất, chương ba, mục một chấm một, không gian hàm. Tập các hàm từ R vào R, tổng hai hàm là hàm lấy tổng giá trị tại từng điểm, bội của hàm là hàm lấy bội giá trị tại từng điểm. Tám tiên đề đúng vì đúng với số thực tại từng điểm x. Vector không là hàm hằng không, vector đối của f là hàm x đi đến trừ f của x. Phần đầu của bài dựa hoàn toàn vào ý này." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §1.2 — không gian con</span>$W\neq\varnothing$ là không gian con $\iff\forall x,y\in W,\ \forall\alpha,\beta\in K:\ \alpha x+\beta y\in W$.<br>Hệ quả: $O\in W$ (lấy $\alpha=\beta=0$). $O\notin W\Rightarrow$ không phải.</div>`,
            say: "Lý thuyết thứ hai, mục một chấm hai. Tập con khác rỗng W là không gian con khi và chỉ khi với mọi x, y thuộc W và mọi số an-pha, bê-ta, tổ hợp an-pha x cộng bê-ta y vẫn thuộc W. Nghĩa là W đóng với phép cộng và phép nhân với số. Hệ quả: mọi không gian con đều chứa vector không. Nếu một tập không chứa vector không thì chắc chắn không phải." },
          { html: R`<div class="box ex"><span class="lbl">Giải tích — dùng cho a), d), e), f), g)</span>Tổng, bội của hàm <b>liên tục / khả vi / khả tích / bị chặn</b> vẫn có tính chất đó. $(\alpha f+\beta g)'=\alpha f'+\beta g'$; $\int(\alpha f+\beta g)=\alpha\int f+\beta\int g$. Chuỗi lũy thừa: tổng hội tụ ít nhất khi $|x|\lt\min(R_1,R_2)$.</div>`,
            say: "Lý thuyết thứ ba lấy từ Giải tích. Tổng của hai hàm liên tục là hàm liên tục, bội của hàm liên tục là hàm liên tục. Tương tự với hàm khả vi, hàm khả tích, hàm bị chặn. Cụ thể, đạo hàm của an-pha f cộng bê-ta g bằng an-pha f phẩy cộng bê-ta g phẩy, tích phân cũng tuyến tính. Với chuỗi lũy thừa, tổng của hai chuỗi hội tụ ít nhất trong khoảng bán kính nhỏ hơn trong hai bán kính." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §1.3 · §1.2 Ví dụ d (cho Cách 4)</span>$L(A)$ — tập mọi tổ hợp tuyến tính của $A$ — là không gian con. Dây chuyền: $C^k[a,b]\subset C[a,b]\subset R[a,b]\subset F[a,b]$ đều là không gian con.</div>`,
            say: "Cuối cùng, hai kiến thức cho cách bốn. Một: không gian sinh bởi một tập hợp vector, tức là tập mọi tổ hợp tuyến tính của chúng, luôn là không gian con, ở mục một chấm ba. Hai: giáo trình ở ví dụ d của mục một chấm hai nêu dây chuyền, hàm khả vi liên tục, nằm trong hàm liên tục, nằm trong hàm khả tích, nằm trong hàm bất kỳ, và mỗi tập đều là không gian con của tập lớn hơn." }
        ]}
      ]},

      /* ================= PHẦN ĐẦU — CÁCH 1 ================= */
      { sec: "Phần đầu — Cách 1: 8 tiên đề", title: "Kiểm tám tiên đề tại từng điểm x (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng minh $F(\mathbb R)$ là không gian vector: kiểm đóng, (V1)–(V8) tại từng $x$; chỉ rõ $O$, $-f$.</div>`,
            say: "Phần đầu, cách một. Em hãy dừng video và thử làm theo cách này trước. Cách làm giống hệt video dạng một: hai hàm bằng nhau khi giá trị bằng nhau tại mọi điểm x, nên ta kiểm từng tiên đề tại một điểm x tùy ý rồi dùng tính chất số thực. Nhớ chỉ rõ vector không và vector đối. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">0</b><span><b>Đóng:</b> $f+g$ và $\alpha f$ là hàm $\mathbb R\to\mathbb R$</span></div>Giá trị $f(x)+g(x)$ và $\alpha f(x)$ là số thực với mọi $x$ ⇒ vẫn thuộc $F(\mathbb R)$.`,
            say: "Bước không, tính đóng. Tổng của hai hàm xác định trên R là hàm xác định trên R, với giá trị tại x là f của x cộng g của x, một số thực. Bội của hàm là hàm có giá trị an-pha nhân f của x, cũng là số thực. Vậy hai phép toán cho kết quả vẫn là một hàm từ R vào R, tức là đóng." },
          { html: R`<div class="step"><b class="n">1</b><span>(V1) $(f+g)(x)=f(x)+g(x)=g(x)+f(x)=(g+f)(x)$</span></div>với mọi $x$ ⇒ $f+g=g+f$ ✔`,
            say: "Tiên đề một. Giá trị của f cộng g tại x là f x cộng g x. Giá trị của g cộng f tại x là g x cộng f x. Hai số này bằng nhau vì phép cộng số thực giao hoán. Điều này đúng với mọi x, nên hai hàm f cộng g và g cộng f bằng nhau. Tiên đề một đúng." },
          { html: R`<div class="step"><b class="n">2</b><span>(V2) $((f+g)+h)(x)=(f(x)+g(x))+h(x)$</span></div>$=f(x)+(g(x)+h(x))=(f+(g+h))(x)$ ✔ (kết hợp của số thực)`,
            say: "Tiên đề hai. Giá trị của, trong ngoặc f cộng g, rồi cộng h, tại x là, trong ngoặc f x cộng g x, cộng h x. Do phép cộng số thực có tính kết hợp, nó bằng f x cộng, trong ngoặc g x cộng h x, chính là giá trị tại x của f cộng, trong ngoặc g cộng h. Đúng với mọi x, tiên đề hai đúng." },
          { html: R`<div class="step"><b class="n">3</b><span>(V3) $O(x)\equiv0$</span></div>$(f+O)(x)=f(x)+0=f(x)$ ⇒ $f+O=f$ ✔`,
            say: "Tiên đề ba. Ta chọn O là hàm hằng không, nghĩa là O của x bằng không với mọi x. Hàm này xác định trên R nên thuộc tập. Giá trị của f cộng O tại x là f x cộng không, bằng f x. Đúng với mọi x, nên f cộng O bằng f. Vector không của không gian này là hàm hằng không, không phải con số không." },
          { html: R`<div class="step"><b class="n">4</b><span>(V4) $(-f)(x):=-f(x)$</span></div>$(f+(-f))(x)=f(x)-f(x)=0=O(x)$ ⇒ $f+(-f)=O$ ✔`,
            say: "Tiên đề bốn. Với hàm f, ta định nghĩa hàm trừ f là hàm có giá trị tại x bằng trừ f của x. Đây là hàm từ R vào R. Giá trị của f cộng trừ f tại x là f x trừ f x, bằng không, đúng bằng giá trị của hàm O tại x. Đúng với mọi x, nên f cộng trừ f bằng O. Tiên đề bốn đúng." },
          { html: R`<div class="step"><b class="n">5</b><span>(V5), (V6): phân phối</span></div>$((\alpha+\beta)f)(x)=\alpha f(x)+\beta f(x)$; $\ (\alpha(f+g))(x)=\alpha f(x)+\alpha g(x)$ ✔`,
            say: "Hai tiên đề phân phối, năm và sáu. Tiên đề năm: giá trị của, trong ngoặc an-pha cộng bê-ta, nhân f tại x là, trong ngoặc an-pha cộng bê-ta, nhân f x, bằng an-pha f x cộng bê-ta f x. Tiên đề sáu: giá trị của an-pha nhân, trong ngoặc f cộng g, tại x là an-pha nhân, trong ngoặc f x cộng g x, bằng an-pha f x cộng an-pha g x. Cả hai nhờ phân phối của số thực." },
          { html: R`<div class="step"><b class="n">6</b><span>(V7), (V8)</span></div>$(\alpha(\beta f))(x)=\alpha(\beta f(x))=(\alpha\beta)f(x)$; $\ (1f)(x)=f(x)$ ✔<div class="callout">Đủ 8 tiên đề ⇒ $F(\mathbb R)$ là không gian vector trên $\mathbb R$. $O$ = hàm $\equiv0$.</div>`,
            say: "Hai tiên đề cuối. Tiên đề bảy: giá trị của an-pha nhân, trong ngoặc bê-ta f, tại x là an-pha nhân, trong ngoặc bê-ta f x, bằng an-pha bê-ta nhân f x, do nhân số thực có tính kết hợp. Tiên đề tám: một nhân f tại x là một nhân f x, bằng f x. Đủ tám tiên đề, nên tập các hàm số trên R là không gian vector. Cách này viết gọn mất khoảng năm phút." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: tiêu chuẩn gộp", title: "Hàm liên tục (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>$W=\{f\text{ liên tục trên }\mathbb R\}$: $\alpha f+\beta g\in W$ không?</div>`,
            say: "Ý a, hàm liên tục, cách hai, tiêu chuẩn gộp. Em hãy dừng video và thử làm theo cách này trước. Lấy hai hàm liên tục f, g và hai số an-pha, bê-ta bất kỳ, xét xem hàm an-pha f cộng bê-ta g có liên tục không, và lập luận dựa vào tính chất nào của hàm liên tục. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$f,g$ liên tục ⇒ $\alpha f$, $\beta g$ liên tục ⇒ $\alpha f+\beta g$ liên tục.</span></div>(Giải tích: bội và tổng của hàm liên tục là hàm liên tục.) Hàm $O\equiv0$ liên tục ⇒ $W\neq\varnothing$.`,
            say: "Lấy f, g liên tục. Theo Giải tích, nhân hàm liên tục với một số thì vẫn liên tục, cộng hai hàm liên tục thì vẫn liên tục. Vậy an-pha f cộng bê-ta g liên tục, tức là thuộc W. Thêm nữa W không rỗng vì chứa hàm không, hàm không liên tục. Theo tiêu chuẩn mục một chấm hai, W là không gian con. Ý a, là, chỉ mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý b) — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: kiểm riêng ba điều kiện", title: "Hàm không âm — ý duy nhất “không” (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>$W=\{f:f(x)\ge0,\ \forall x\}$. Kiểm lần lượt: ① $O\in W$? ② đóng phép cộng? ③ đóng nhân số?</div>`,
            say: "Ý b, hàm không âm, cách ba: kiểm riêng ba điều kiện. Em hãy dừng video và thử làm theo cách này trước. Kiểm lần lượt: hàm không có thuộc W không, cộng hai hàm không âm có còn không âm không, nhân một hàm không âm với một số bất kỳ có còn không âm không. Đừng quên thử nhân với số âm. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">①</b><span>$O\equiv0\ge0$ ⇒ $O\in W$ ✔</span></div><div class="step"><b class="n">②</b><span>$f,g\ge0$ ⇒ $(f+g)(x)=f(x)+g(x)\ge0$ ✔</span></div>`,
            say: "Điều kiện một: hàm không có giá trị không tại mọi x, mà không lớn hơn hoặc bằng không, nên hàm không thuộc W. Điều kiện hai: nếu f x và g x đều lớn hơn hoặc bằng không với mọi x thì tổng f x cộng g x cũng lớn hơn hoặc bằng không. Vậy W đóng với phép cộng. Hai điều kiện đầu đều đúng, nên chưa thể kết luận gì." },
          { html: R`<div class="step"><b class="n">③</b><span>Lấy $f\equiv1\in W$ và $\alpha=-1$:</span></div>$$((-1)f)(x)=-1\lt0\ \Rightarrow\ (-1)f\notin W$$`,
            say: "Điều kiện ba, nhân với số. Ta thử số âm. Lấy f là hàm hằng một, hàm này thuộc W vì một lớn hơn hoặc bằng không. Nhân với an-pha bằng trừ một, ta được hàm hằng trừ một, có giá trị trừ một nhỏ hơn không tại mọi x. Hàm này không thuộc W. Vậy W không đóng với phép nhân số." },
          { html: R`<div class="callout">Kết luận: $W$ <b>không</b> là không gian con (hỏng ở nhân số <b>âm</b>). Hai điều kiện đầu đúng, nhưng chỉ cần <b>một</b> điều kiện sai là đủ.</div>`,
            say: "Kết luận ý b: tập hàm không âm không phải là không gian con, vì hỏng ở phép nhân với số âm. Em để ý: chứa vector không và đóng với phép cộng vẫn chưa đủ. Chỉ cần một điều kiện sai, với một ví dụ cụ thể, là kết luận được là không. Đây là bẫy kinh điển của dạng hai." },
          { html: R`<div class="box sum"><span class="lbl">Cách 2 cho ý b) — một dòng</span>Dùng tiêu chuẩn gộp với $\alpha=-1$, $\beta=0$: $f\equiv1\in W$ nhưng $(-1)f+0\cdot g\equiv-1\notin W$ ⇒ <b>không</b>.</div>`,
            say: "Cùng ý b, nhưng làm theo cách hai, chỉ một dòng. Tiêu chuẩn gộp nói rằng với mọi an-pha, bê-ta thì an-pha f cộng bê-ta g thuộc W. Ta chọn an-pha bằng trừ một, bê-ta bằng không, f là hàm hằng một. Khi đó tổ hợp là hàm hằng trừ một, không thuộc W. Vậy tiêu chuẩn sai, nên W không phải không gian con. Cách hai ngắn hơn cách ba, nhưng cách ba làm rõ chỗ hỏng." }
        ]}
      ]},

      /* ================= Ý c) — CÁCH 4 ================= */
      { sec: "Ý c) — Cách 4: nhận ra không gian sinh", title: "Hàm hằng (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c</span>Hàm hằng $f\equiv a$ viết được thành tích của $a$ với hàm nào? Từ đó $W=L(\,?\,)$.</div>`,
            say: "Ý c, hàm hằng, cách bốn: nhận ra tập này là không gian sinh bởi một vector. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: một hàm hằng bằng a là a nhân với hàm hằng nào? Nếu mọi phần tử của W đều là bội của một hàm cố định thì W là không gian sinh bởi hàm đó. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$f\equiv a$ $\ \Rightarrow\ f=a\cdot\mathbf 1$ với $\mathbf 1$ là hàm $\equiv1$.</span></div>Vậy $W=\{a\mathbf 1:a\in\mathbb R\}=L(\mathbf 1)$ — không gian sinh bởi hàm $\mathbf 1$ ⇒ <b>là</b> không gian con (§1.3).`,
            say: "Mỗi hàm hằng bằng a là a nhân với hàm hằng một. Ngược lại, mọi bội của hàm hằng một là một hàm hằng. Vậy tập các hàm hằng chính là tập mọi bội của hàm hằng một, tức là không gian sinh bởi hàm hằng một. Theo mục một chấm ba, không gian sinh luôn là không gian con. Vậy ý c là không gian con, mà không phải tính toán gì thêm." },
          { html: R`<div class="step"><b class="n">2</b><span>Thử lại bằng Cách 2: $f\equiv a$, $g\equiv b$ ⇒ $\alpha f+\beta g\equiv\alpha a+\beta b$ hằng ✔</span></div>`,
            say: "Thử lại bằng cách hai cho chắc. Lấy f bằng hằng a, g bằng hằng b. Thì an-pha f cộng bê-ta g có giá trị an-pha a cộng bê-ta b tại mọi x, vẫn là một hàm hằng. Hai cách cho cùng kết quả. Cách bốn nhanh vì nhìn ra ngay cấu trúc, và bài này em mất khoảng một phút là xong." }
        ]}
      ]},

      /* ================= Ý d) ================= */
      { sec: "Ý d) — Cách 2 (+ Cách 4)", title: "Hàm khả vi (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý d</span>$W=\{f\text{ khả vi trên }\mathbb R\}$. Đạo hàm của $\alpha f+\beta g$ là gì?</div>`,
            say: "Ý d, hàm khả vi. Em hãy dừng video và thử làm theo cách này trước. Viết đạo hàm của an-pha f cộng bê-ta g, dùng tính chất tuyến tính của đạo hàm, rồi kết luận hàm này có khả vi không. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$(\alpha f+\beta g)'=\alpha f'+\beta g'\ \text{ tồn tại}\Rightarrow\alpha f+\beta g\in W$$<div class="callout">Hàm $O$ khả vi ⇒ <b>là</b> không gian con. Cách 4: khả vi $\subset$ liên tục $\subset F(\mathbb R)$ — dây chuyền như $C^k\subset C$.</div>`,
            say: "Đạo hàm của an-pha f cộng bê-ta g bằng an-pha f phẩy cộng bê-ta g phẩy, vì đạo hàm có tính tuyến tính. Cả f phẩy và g phẩy đều tồn tại, nên đạo hàm này tồn tại, tức là an-pha f cộng bê-ta g khả vi. Hàm không cũng khả vi. Vậy ý d là không gian con. Cách bốn: hàm khả vi nằm trong hàm liên tục, trong dây chuyền giáo trình, nhưng bài hỏi chứng minh nên em vẫn viết một dòng như trên." }
        ]}
      ]},

      /* ================= Ý e) ================= */
      { sec: "Ý e) — Cách 2", title: "Hàm khả tích trên [a, b] (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý e</span>$W=\{f\text{ khả tích trên }[a,b]\}$. Dùng tính tuyến tính của tích phân.</div>`,
            say: "Ý e, hàm khả tích trên đoạn a b. Em hãy dừng video và thử làm theo cách này trước. Dùng tính chất tuyến tính của tích phân: tích phân của an-pha f cộng bê-ta g bằng gì, và vế phải có tồn tại không. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg\ \text{ tồn tại}\Rightarrow\alpha f+\beta g\in W$$<div class="callout">Hàm $O$ khả tích ⇒ $W$ <b>là</b> không gian con.</div>`,
            say: "Với f, g khả tích trên đoạn a b, tổ hợp an-pha f cộng bê-ta g cũng khả tích, và tích phân của nó bằng an-pha nhân tích phân của f cộng bê-ta nhân tích phân của g, là một số thực hoàn toàn xác định. Hàm không khả tích với tích phân bằng không. Vậy ý e là không gian con. Cách hai, một dòng, đúng như các ý a và d." }
        ]}
      ]},

      /* ================= Ý f) ================= */
      { sec: "Ý f) — Cách 2", title: "Hàm là tổng chuỗi lũy thừa tại 0 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý f</span>$f=\sum a_nx^n$ (bán kính $R_1>0$), $g=\sum b_nx^n$ (bán kính $R_2>0$). Viết $\alpha f+\beta g$ thành một chuỗi.</div>`,
            say: "Ý f, hàm khai triển được thành chuỗi lũy thừa tại không với bán kính hội tụ dương. Em hãy dừng video và thử làm theo cách này trước. Cho f bằng tổng a n nhân x mũ n, g bằng tổng b n nhân x mũ n, hãy viết an-pha f cộng bê-ta g thành một chuỗi lũy thừa duy nhất, và tìm bán kính hội tụ của nó. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Với $|x|\lt\min(R_1,R_2)$:</span></div>$$\alpha f+\beta g=\sum_{n\ge0}(\alpha a_n+\beta b_n)x^n$$Bán kính hội tụ $\ge\min(R_1,R_2)>0$ ⇒ $\alpha f+\beta g\in W$.`,
            say: "Trong khoảng trị tuyệt đối của x nhỏ hơn số nhỏ nhất của R một và R hai, cả hai chuỗi đều hội tụ. Ta nhân với an-pha, bê-ta và cộng từng hạng tử cùng bậc, được chuỗi tổng của, trong ngoặc an-pha a n cộng bê-ta b n, nhân x mũ n. Chuỗi này hội tụ ít nhất trong khoảng đó, nên bán kính hội tụ lớn hơn hoặc bằng số nhỏ nhất của R một, R hai, và vẫn dương. Vậy an-pha f cộng bê-ta g thuộc W." },
          { html: R`<div class="callout">Hàm $O$: chuỗi mọi hệ số $=0$ (bán kính $\infty$) ⇒ $W\neq\varnothing$. Vậy f) <b>là</b> không gian con. Bán kính của tổng chỉ cần <b>dương</b>, không cần bằng $R_1$ hay $R_2$.</div>`,
            say: "Hàm không là chuỗi lũy thừa mà mọi hệ số bằng không, bán kính hội tụ vô cùng, nên W khác rỗng. Kết luận ý f là không gian con. Một điểm cần nhớ: bán kính hội tụ của tổng có thể lớn hơn cả hai bán kính ban đầu, ví dụ khi hai chuỗi triệt tiêu lẫn nhau. Nhưng đề chỉ yêu cầu bán kính dương, nên lớn hơn hoặc bằng số nhỏ nhất là đủ." }
        ]}
      ]},

      /* ================= Ý g) ================= */
      { sec: "Ý g) — Cách 2", title: "Hàm bị chặn (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý g</span>$|f|\le M$, $|g|\le M'$. Đánh giá $|\alpha f(x)+\beta g(x)|$ bằng bất đẳng thức tam giác.</div>`,
            say: "Ý g, hàm bị chặn. Em hãy dừng video và thử làm theo cách này trước. Cho f bị chặn bởi M, g bị chặn bởi M phẩy. Đánh giá trị tuyệt đối của an-pha f x cộng bê-ta g x bằng bất đẳng thức tam giác, rồi tìm một hằng số chặn cho cả tổ hợp. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$|\alpha f(x)+\beta g(x)|\le|\alpha|\,|f(x)|+|\beta|\,|g(x)|\le|\alpha|M+|\beta|M'$$<div class="callout">Hằng số $|\alpha|M+|\beta|M'$ không phụ thuộc $x$ ⇒ $\alpha f+\beta g$ bị chặn. Hàm $O$ bị chặn bởi 0 ⇒ <b>là</b> không gian con.</div>`,
            say: "Theo bất đẳng thức tam giác, trị tuyệt đối của an-pha f x cộng bê-ta g x nhỏ hơn hoặc bằng trị tuyệt đối an-pha nhân trị tuyệt đối f x, cộng trị tuyệt đối bê-ta nhân trị tuyệt đối g x. Mỗi trị tuyệt đối f x, g x lại bị chặn bởi M, M phẩy. Vậy tổ hợp bị chặn bởi trị tuyệt đối an-pha nhân M cộng trị tuyệt đối bê-ta nhân M phẩy, không phụ thuộc x. Ý g là không gian con." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. 8 tiên đề</td><td>Ch. III §1.1</td><td>≈ 5 phút</td><td>phần đầu</td></tr><tr><td>2. Tiêu chuẩn gộp</td><td>§1.2 + Giải tích</td><td>≈ 6 phút cả 7 ý</td><td>mặc định</td></tr><tr><td>3. Kiểm 3 điều kiện</td><td>§1.2 Nhận xét</td><td>≈ 8 phút cả 7 ý</td><td>chưa quen</td></tr><tr><td>4. $W=L(\dots)$</td><td>§1.3 · §1.2</td><td>≈ 1 phút / ý</td><td>c), a), d)</td></tr></table>`,
            say: "So sánh bốn cách. Cách một, tám tiên đề, dùng mục một chấm một, mất khoảng năm phút, dùng cho phần đầu. Cách hai, tiêu chuẩn gộp, dùng mục một chấm hai và kiến thức Giải tích, mất khoảng sáu phút cho cả bảy ý. Cách ba, kiểm riêng ba điều kiện, khoảng tám phút. Cách bốn, nhận ra không gian sinh, khoảng một phút một ý, nhưng chỉ dùng được khi nhìn ra cấu trúc, như ý c." },
          { html: R`<div class="callout">🏆 <b>Nên chọn khi thi:</b> phần đầu viết gọn kiểu Cách 1 (một câu chung + $O$, $-f$). Bảy ý: <b>Cách 2</b>, mỗi ý 1–2 dòng, viện dẫn đúng định lý Giải tích; riêng b) đưa phản ví dụ $f\equiv1$, $\alpha=-1$.</div>`,
            say: "Cách chọn khi thi. Phần đầu: viết gọn theo cách một, một câu chung rằng tiên đề đúng tại từng điểm vì đúng với số thực, và chỉ rõ vector không, vector đối. Bảy ý sau: dùng cách hai, mỗi ý một đến hai dòng, nói rõ dựa vào định lý Giải tích nào. Riêng ý b, đưa ngay phản ví dụ hàm hằng một nhân với trừ một. Tổng cả bài khoảng mười đến mười hai phút nếu viết gọn." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung cho bài tương tự</span>Điều kiện kiểu “tồn tại / hữu hạn / liên tục / tuyến tính thuần nhất” ⇒ <b>là</b>, viết gộp. Điều kiện một phía, “$=1$”, “$\in\mathbb Z$” ⇒ nghi <b>không</b>, tìm phản ví dụ nhân $-1$ hoặc $\tfrac12$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Nếu điều kiện thuộc loại tồn tại, hữu hạn, liên tục, hay tuyến tính thuần nhất, thì đa số là không gian con, và em viết gộp bằng cách hai. Nếu điều kiện một phía, bằng một, hay thuộc tập số nguyên, thì nghi ngờ ngay là không, và tìm phản ví dụ bằng cách nhân với trừ một hoặc một phần hai. Đây là cách đoán đáp án trước khi viết lời giải." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>• “Một phía” ($\ge0$, $>0$, tăng) hỏng khi nhân $-1$.<br>• “Có tồn tại / hữu hạn / bị chặn” thường giữ được.<br>• Chọn ngay hai thử: $f\equiv1$ nhân $-1$; $f\equiv1$ nhân $\frac12$.</div>`,
            say: "Mẹo nhìn nhanh. Một: điều kiện một phía, lớn hơn hoặc bằng không, lớn hơn không, hay hàm tăng, hỏng khi nhân với số trừ một. Hai: điều kiện có tồn tại, hữu hạn, bị chặn thường được giữ lại. Ba: khi nghi ngờ, thử ngay hàm hằng một nhân với trừ một và nhân với một phần hai. Hai phép thử này mất mười giây và cho em biết ngay có nên đi tìm phản ví dụ hay không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• g): <b>không</b> cần cùng một hằng số $M$ cho $f$ và $g$ — chặn mới là $|\alpha|M+|\beta|M'$.<br>• f): đừng đòi bán kính bằng nhau — chỉ cần $\ge\min(R_1,R_2)>0$.<br>• Quên $O\in W$ khi chứng minh “là”.</div>`,
            say: "Các bẫy hay gặp. Ở ý g, nhiều bạn cố chọn chung một hằng số M cho cả f và g. Không cần, hằng số chặn mới là trị tuyệt đối an-pha nhân M cộng trị tuyệt đối bê-ta nhân M phẩy, phụ thuộc vào f, g cũng không sao. Ở ý f, đừng đòi bán kính hội tụ bằng nhau, chỉ cần lớn hơn hoặc bằng số nhỏ nhất của hai bán kính. Và đừng quên kiểm vector không thuộc tập." },
          { html: R`<div class="callout">Thử lại 10–30 giây: với kết luận “<b>là</b>”, thử $\alpha=0$ hoặc $\alpha=-1$ xem tập còn giữ tính chất; với “<b>không</b>”, phản ví dụ phải <b>cụ thể</b> (một hàm, một số), không nói chung chung.</div>`,
            say: "Cách thử lại. Với kết luận là không gian con, em thử vài giá trị đặc biệt của an-pha, như không và trừ một, xem tính chất còn giữ không; nếu thử ra sai thì em đã lập luận sai ở đâu đó. Với kết luận không phải, phản ví dụ phải cụ thể: nêu một hàm cụ thể và một số cụ thể, rồi chỉ ra tổ hợp nằm ngoài tập. Viết chung chung kiểu không đúng với mọi trường hợp sẽ không được điểm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt bài 1", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$F(\mathbb R)$ là không gian vector ($O\equiv0$, $-f=-f(x)$). Không gian con: a), c), d), e), f), g). <b>Không</b>: b) ($f\equiv1$, $\alpha=-1$).</div>`,
            say: "Tổng kết bài một. Tập các hàm số trên R là không gian vector, với vector không là hàm hằng không, vector đối của f là hàm trừ f. Trong bảy tập con, sáu tập là không gian con, gồm hàm liên tục, hàm hằng, hàm khả vi, hàm khả tích, hàm chuỗi lũy thừa và hàm bị chặn. Riêng hàm không âm không phải, với phản ví dụ hàm hằng một nhân với số trừ một." },
          { html: R`<div class="chips"><span class="chip c1">Phần đầu: Cách 1 gọn</span><span class="chip c2">Bảy ý: Cách 2</span><span class="chip c3">Ý hỏng: phản ví dụ cụ thể</span></div>`,
            say: "Ba điều cần nhớ để làm bài tương tự. Một: phần đầu, viết gọn bằng cách kiểm tiên đề tại từng điểm. Hai: các ý tập con, dùng tiêu chuẩn gộp, viện dẫn định lý Giải tích đúng chỗ. Ba: khi tập không phải không gian con, đưa một phản ví dụ cụ thể, như hàm hằng một nhân với trừ một. Em hãy xem tiếp video bài bốn, với dãy số, cùng kiểu bài này. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
