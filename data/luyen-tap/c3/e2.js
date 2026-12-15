/* Video giải bài — Chương 3, e2: Bài 2 — Giáo trình (không gian con trong C²[a,b]) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e2"] = {
    id: "g-e2", title: "Bài 2 — không gian con trong C2[a,b]: hai phương trình vi phân, không cần giải phương trình", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 2 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $C^2[a,b]$ (hàm khả vi liên tục đến cấp 2 trên $[a,b]$), tập nào là không gian con?<br>a) $W_1=\{f:\ f''(x)+f(x)=0,\ x\in[a,b]\}$.<br>b) $W_2=\{f:\ f''(x)+f(x)=x,\ x\in[a,b]\}$.</div>`,
            say: "Chào em. Đây là video của bài hai chương ba. Trong không gian C hai trên đoạn a b, gồm các hàm khả vi liên tục đến cấp hai, hỏi tập nào là không gian con. Ý a: tập W một gồm các hàm f mà f hai phẩy cộng f bằng không với mọi x trong đoạn. Ý b: tập W hai gồm các hàm f mà f hai phẩy cộng f bằng x với mọi x trong đoạn." },
          { html: R`<div class="chips"><span class="chip c1">a) vế phải $=0$</span><span class="chip c2">b) vế phải $=x\neq0$</span><span class="chip c3">Hai phương trình “gần giống nhau”</span></div><div class="callout">Điểm đặc biệt: <b>chỉ khác vế phải</b>. Và <b>không cần giải</b> phương trình vi phân.</div>`,
            say: "Thầy gạch chân điều đặc biệt: hai phương trình chỉ khác nhau ở vế phải. Ý a vế phải bằng không, ý b vế phải bằng x. Chỉ khác một chữ mà kết luận sẽ hoàn toàn khác. Và một lời dặn quan trọng: bài này tuyệt đối không cần giải phương trình vi phân. Ta chỉ dùng tính chất của đạo hàm và định nghĩa không gian con." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 2: kiểm tra không gian con</span><span class="chip c2">a) tuyến tính thuần nhất ⇒ dự đoán LÀ</span><span class="chip c3">b) vế phải $\neq0$ ⇒ dự đoán KHÔNG</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng hai: kiểm tra một tập con có là không gian con hay không. Ý a là phương trình vi phân tuyến tính thuần nhất, vế phải bằng không, nên dự đoán là không gian con. Ý b có vế phải bằng x, khác không, giống như hệ A x bằng b với b khác không, nên dự đoán là không phải. Nếu em chưa xem video dạng hai thì nên xem trước, vì quy trình ba câu hỏi nằm ở đó." },
          { html: R`<div class="chips"><span class="chip c1">a1: tiêu chuẩn $\alpha f+\beta g$ — Ch. III §1.2</span><span class="chip c2">a2: $\operatorname{Ker}L$ — Ch. IV §1.3</span></div><div class="chips"><span class="chip c3">b3: $O\notin W_2$ — Ch. III §1.2</span><span class="chip c4">b4: không đóng phép cộng, $W_2=f_0+W_1$</span></div>`,
            say: "Có bốn cách. Ý a: cách một dùng tiêu chuẩn alpha f cộng beta g, chương ba mục một chấm hai. Cách hai nhận ra W một là hạt nhân của một ánh xạ tuyến tính, chương bốn mục một chấm ba, chỉ dùng nếu em đã học chương bốn. Ý b: cách ba chỉ ra hàm không không thuộc W hai. Cách bốn chỉ ra W hai không đóng với phép cộng, và nhìn cấu trúc nghiệm riêng cộng nghiệm thuần nhất." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh: tiêu chuẩn, tính tuyến tính của đạo hàm, Ker, nghiệm riêng", scenes: [
        { title: "Bốn mẩu lý thuyết", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — Định nghĩa và nhận xét</span>$W\neq\varnothing$ là không gian con $\iff$ $\forall x,y\in W,\ \forall\alpha,\beta\in K:\ \alpha x+\beta y\in W$.<br>Hệ quả: $O\in W$. Không có $O$ ⇒ <b>không</b>.</div>`,
            say: "Lý thuyết cần dùng. Thứ nhất, chương ba, mục một chấm hai. Tập con W khác trống là không gian con khi và chỉ khi với mọi x, y thuộc W và mọi alpha, beta thuộc K thì alpha x cộng beta y thuộc W. Hệ quả là mọi không gian con đều chứa vector O. Trong C hai trên đoạn a b, vector O chính là hàm không, hàm bằng không tại mọi điểm." },
          { html: R`<div class="box thm"><span class="lbl">Giải tích — đạo hàm là tuyến tính</span>$$(\alpha f+\beta g)''=\alpha f''+\beta g''$$ Đạo hàm của một tổ hợp tuyến tính bằng tổ hợp tuyến tính của các đạo hàm.</div>`,
            say: "Thứ hai, kiến thức giải tích: đạo hàm có tính tuyến tính. Đạo hàm cấp hai của alpha f cộng beta g bằng alpha nhân f hai phẩy cộng beta nhân g hai phẩy. Đây là công cụ duy nhất ta cần cho ý a, và nó nằm ở chương trình lớp mười hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 — Hạt nhân <i>(nếu đã học Chương IV)</i></span>$L$ tuyến tính $\Rightarrow\operatorname{Ker}L=\{x:L(x)=O\}$ là không gian con.</div>`,
            say: "Thứ ba, nếu em đã học chương bốn: hạt nhân của một ánh xạ tuyến tính, tức tập các vector mà ánh xạ cho ra O, luôn là không gian con. Nếu em chưa học chương bốn thì bỏ qua mẩu này, và bỏ qua cách hai của ý a, các cách còn lại vẫn đầy đủ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 — Cấu trúc nghiệm</span>$Ax=b$ ($b\neq O$) có nghiệm riêng $x_0$ thì tập nghiệm $=x_0+\{\text{nghiệm của }Ax=O\}$: “mặt phẳng <b>không qua gốc</b>”.</div>`,
            say: "Thứ tư, chương hai mục ba chấm sáu, cấu trúc nghiệm của hệ phương trình. Hệ A x bằng b với b khác không, nếu có một nghiệm riêng x không, thì tập nghiệm bằng x không cộng với tập nghiệm của hệ thuần nhất. Đó là một mặt phẳng không đi qua gốc, nên không phải không gian con. Ý b của bài này có cùng cấu trúc, và ta sẽ thấy rõ ở cách bốn." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: tiêu chuẩn alpha f + beta g", title: "Tính trực tiếp, không giải phương trình (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Lấy $f,g\in W_1$, $\alpha,\beta\in K$. Tính $(\alpha f+\beta g)''+(\alpha f+\beta g)$ và thay giả thiết vào.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Lấy hai hàm f, g thuộc W một và hai số alpha, beta. Hãy tính biểu thức alpha f cộng beta g, lấy đạo hàm cấp hai, cộng chính nó, rồi dùng tính tuyến tính của đạo hàm và giả thiết để chứng tỏ kết quả bằng không. Nhớ nói rõ hàm không thuộc W một. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Hàm $0$: $0''+0=0$ ⇒ $0\in W_1$, nên $W_1\neq\varnothing$</span></div>`,
            say: "Bước một, kiểm tập khác trống. Hàm không có đạo hàm cấp hai bằng không, nên không hai phẩy cộng không bằng không, thỏa phương trình. Vậy hàm không thuộc W một, tập W một khác trống, và vector O của không gian đã nằm trong W một." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy $f,g\in W_1$: $f''+f=0$ và $g''+g=0$ trên $[a,b]$; $\alpha,\beta\in K$.</span></div>`,
            say: "Bước hai, lấy hai hàm bất kỳ f và g thuộc W một. Nghĩa là f hai phẩy cộng f bằng không, và g hai phẩy cộng g bằng không, tại mọi x trong đoạn a b. Lấy thêm hai số bất kỳ alpha, beta thuộc K. Cần chứng minh alpha f cộng beta g cũng thuộc W một." },
          { html: R`<div class="step"><b class="n">3</b><span>$(\alpha f+\beta g)''=\alpha f''+\beta g''$ <i>(đạo hàm tuyến tính)</i></span></div>$$(\alpha f+\beta g)''+(\alpha f+\beta g)=\alpha f''+\beta g''+\alpha f+\beta g$$`,
            say: "Bước ba, tính biểu thức cần xét. Đạo hàm cấp hai của alpha f cộng beta g bằng alpha f hai phẩy cộng beta g hai phẩy, vì đạo hàm tuyến tính. Vậy biểu thức, tức đạo hàm cấp hai cộng chính hàm, bằng alpha f hai phẩy cộng beta g hai phẩy cộng alpha f cộng beta g." },
          { html: R`<div class="step"><b class="n">4</b><span>Nhóm theo $\alpha$ và $\beta$:</span></div>$$=\alpha(f''+f)+\beta(g''+g)$$`,
            say: "Bước bốn, nhóm các số hạng theo alpha và beta. Alpha nhân, mở ngoặc, f hai phẩy cộng f, đóng ngoặc, cộng beta nhân, mở ngoặc, g hai phẩy cộng g, đóng ngoặc. Phép nhóm này chỉ là tính chất giao hoán và phân phối, và nó làm hiện ra đúng hai biểu thức mà giả thiết cho." },
          { html: R`<div class="step"><b class="n">5</b><span>Thay giả thiết $f''+f=0$, $g''+g=0$:</span></div>$$=\alpha\cdot0+\beta\cdot0=0$$`,
            say: "Bước năm, thay giả thiết. Biểu thức trong ngoặc thứ nhất bằng không, biểu thức trong ngoặc thứ hai bằng không. Vậy tổng bằng alpha nhân không cộng beta nhân không, bằng không, tại mọi x trong đoạn a b. Ta chưa giải phương trình nào cả, chỉ dùng giả thiết." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý a</span>$\alpha f+\beta g\in W_1$ (và thuộc $C^2[a,b]$). Vậy $W_1$ <b>là</b> không gian con (Ch. III §1.2).</div><div class="callout">Cách 1 ≈ 2 phút.</div>`,
            say: "Kết luận ý a: alpha f cộng beta g thuộc C hai, và thỏa phương trình, nên thuộc W một. Theo tiêu chuẩn mục một chấm hai, W một là không gian con của C hai trên đoạn a b. Cách một mất khoảng hai phút, và là cách an toàn nhất khi chưa học chương bốn." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: hạt nhân Ker L (nếu đã học Chương IV)", title: "W1 = Ker L với L(f) = f'' + f (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Đặt $L(f)=f''+f$. Hãy nêu $L$ đi từ không gian nào đến không gian nào, vì sao $L$ tuyến tính, và $W_1$ liên hệ thế nào với $L$.</div>`,
            say: "Ý a, cách hai, nếu em đã học chương bốn. Em hãy dừng video và thử làm theo cách này trước. Định nghĩa ánh xạ L biến hàm f thành f hai phẩy cộng f. Hãy nói rõ L đi từ không gian nào đến không gian nào, vì sao L tuyến tính, và W một liên hệ thế nào với L. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$L:\ C^2[a,b]\to C[a,b],\quad L(f)=f''+f$</span></div><div class="callout">$f\in C^2\Rightarrow f''$ liên tục, $f$ liên tục ⇒ $L(f)\in C[a,b]$.</div>`,
            say: "Bước một, xác định ánh xạ. L đi từ C hai trên đoạn a b đến C trên đoạn a b, các hàm liên tục. Thật vậy, nếu f thuộc C hai thì f hai phẩy liên tục, f cũng liên tục, nên tổng liên tục. Vậy L f thuộc C trên đoạn a b, ánh xạ này xác định tốt." },
          { html: R`<div class="step"><b class="n">2</b><span>$L(\alpha f+\beta g)=(\alpha f+\beta g)''+(\alpha f+\beta g)=\alpha L(f)+\beta L(g)$ ⇒ $L$ tuyến tính</span></div>`,
            say: "Bước hai, chứng minh L tuyến tính. L của alpha f cộng beta g bằng đạo hàm cấp hai của alpha f cộng beta g, cộng alpha f cộng beta g. Phép tính này đúng là phép tính của cách một, và cho kết quả alpha L f cộng beta L g. Vậy L tuyến tính, điều này chỉ dựa vào tính tuyến tính của đạo hàm." },
          { html: R`<div class="step"><b class="n">3</b><span>$W_1=\{f:\ L(f)=0\}=\operatorname{Ker}L$ ⇒ không gian con của $C^2[a,b]$ (Ch. IV §1.3)</span></div><div class="callout">Cách 2 ≈ 1 phút — nhưng thực chất vẫn cần phép tính tuyến tính ở bước 2.</div>`,
            say: "Bước ba, W một gồm các hàm f mà L f bằng hàm không, đó chính là hạt nhân của L. Hạt nhân của một ánh xạ tuyến tính là không gian con của không gian nguồn, theo chương bốn mục một chấm ba. Vậy W một là không gian con. Cách này khoảng một phút, nhưng em chú ý: bước chứng minh L tuyến tính vẫn là phép tính của cách một, cách hai chỉ đóng gói lại." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: hàm 0 không thuộc W2", title: "O ∉ W2 — một dòng (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Thử hàm $f=0$ trong phương trình $f''+f=x$. Phương trình phải đúng với <b>mọi</b> $x\in[a,b]$: chỉ ra một $x$ làm nó sai.</div>`,
            say: "Ý b, cách ba. Em hãy dừng video và thử làm theo cách này trước. Thay hàm không vào phương trình f hai phẩy cộng f bằng x. Phương trình này phải đúng với mọi x trong đoạn a b. Em hãy chỉ ra một giá trị x làm cho nó sai, và nói rõ vì sao giá trị x đó tồn tại trong đoạn a b. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$f=0$: $f''(x)+f(x)=0''+0=0$ với mọi $x$</span></div>`,
            say: "Bước một, tính vế trái. Hàm không có đạo hàm cấp hai bằng không, nên f hai phẩy cộng f bằng không cộng không bằng không, tại mọi điểm x trong đoạn a b. Vế trái luôn bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Phương trình đòi $0=x$ với <b>mọi</b> $x\in[a,b]$. Nhưng $a\lt b$ ⇒ đoạn $[a,b]$ có điểm $x_0\neq0$</span></div><div class="callout">Đoạn có hơn một điểm nên không thể chỉ chứa mỗi số $0$.</div>`,
            say: "Bước hai, vế phải là x. Phương trình đòi không bằng x tại mọi x trong đoạn. Đoạn a b với a nhỏ hơn b có vô số điểm, nên chắc chắn có một điểm x không khác không, vì đoạn không thể chỉ chứa mỗi số không. Tại điểm đó, vế trái bằng không còn vế phải bằng x không, khác không. Đây là chi tiết dễ quên khi trình bày." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b</span>$O=0\notin W_2$ ⇒ $W_2$ <b>không</b> là không gian con (Nhận xét Ch. III §1.2).</div><div class="callout">Cách 3 ≈ 1 phút.</div>`,
            say: "Kết luận: hàm không không thỏa phương trình tại điểm x không khác không, nên vector O không thuộc W hai. Mọi không gian con đều chứa O, do đó W hai không phải không gian con. Cách ba chỉ mất khoảng một phút, ngắn nhất, và là cách nên viết vào bài." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 4 ================= */
      { sec: "Ý b) — Cách 4: không đóng phép cộng, W2 = f0 + W1", title: "Cấu trúc nghiệm riêng + thuần nhất (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Tìm một hàm đơn giản $f_0\in W_2$ (đoán!). Tính $(f_0+f_0)''+(f_0+f_0)$. Rồi thử viết $W_2=f_0+W_1$.</div>`,
            say: "Ý b, cách bốn. Em hãy dừng video và thử làm theo cách này trước. Thử đoán một hàm đơn giản thuộc W hai, gợi ý: hàm f không của x bằng x. Tính f không cộng f không, lấy đạo hàm cấp hai cộng chính nó, xem có bằng x không. Sau đó thử nghĩ xem W hai liên hệ với W một thế nào. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$f_0(x)=x$: $f_0''=0$, nên $f_0''+f_0=0+x=x$ ⇒ $f_0\in W_2$</span></div><div class="callout">$f_0\in C^2[a,b]$ ✔ (đa thức).</div>`,
            say: "Bước một. Hàm f không của x bằng x có đạo hàm cấp một bằng một, đạo hàm cấp hai bằng không. Vậy f không hai phẩy cộng f không bằng không cộng x, bằng x, đúng phương trình. Hàm này cũng thuộc C hai vì là đa thức. Vậy f không thuộc W hai, và W hai khác trống. Ta không giải phương trình, chỉ đoán một nghiệm riêng." },
          { html: R`<div class="step"><b class="n">2</b><span>$(f_0+f_0)''+(f_0+f_0)=2(f_0''+f_0)=2x\neq x$ tại $x\neq0$ ⇒ $2f_0\notin W_2$</span></div>`,
            say: "Bước hai, cộng f không với chính nó, nhân đôi. Biểu thức hai f không hai phẩy cộng hai f không bằng hai nhân, mở ngoặc, f không hai phẩy cộng f không, bằng hai x. Mà hai x khác x tại mọi điểm x khác không. Vậy hai f không không thuộc W hai: W hai không đóng với phép cộng, và cũng không đóng với phép nhân số." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b (cách 4)</span>$f_0\in W_2$ nhưng $f_0+f_0\notin W_2$ ⇒ $W_2$ <b>không</b> đóng với phép cộng ⇒ không là không gian con.</div>`,
            say: "Kết luận: f không thuộc W hai, nhưng f không cộng f không thì không thuộc W hai. Vậy W hai không đóng với phép cộng, nên không phải không gian con. Đây là phản ví dụ cụ thể, kiểm bằng một phép tính đạo hàm rất ngắn." },
          { html: R`<div class="step"><b class="n">3</b><span>$f\in W_2\iff(f-f_0)''+(f-f_0)=x-x=0\iff f-f_0\in W_1$</span></div>$$W_2=f_0+W_1$$`,
            say: "Bước ba, hiểu cấu trúc. Một hàm f thuộc W hai khi và chỉ khi f trừ f không có đạo hàm cấp hai cộng chính nó bằng x trừ x, bằng không, tức f trừ f không thuộc W một. Vậy W hai bằng f không cộng W một, mọi nghiệm là một nghiệm riêng cộng một nghiệm thuần nhất." },
          { html: R`<div class="callout">Giống hệt hệ $Ax=b$ với $b\neq O$: tập nghiệm $=x_0+\{\text{nghiệm của }Ax=O\}$ — một “mặt phẳng <b>không qua gốc</b>”, nên không là không gian con (Ch. II §3.6). Cách 4 ≈ 2 phút.</div>`,
            say: "Em thấy bức tranh quen thuộc từ chương hai: hệ A x bằng b với b khác không có tập nghiệm bằng một nghiệm riêng cộng tập nghiệm thuần nhất. Đó là một mặt phẳng dời đi khỏi gốc, nên không chứa vector O và không phải không gian con. W một là không gian con, còn W hai là W một dời đi theo vector f không. Cách bốn mất khoảng hai phút, nhưng cho em hiểu sâu nhất." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1 tiêu chuẩn</td><td>Ch. III §1.2</td><td>≈ 2 phút</td><td>🏆 mặc định</td></tr><tr><td>a2 $\operatorname{Ker}L$</td><td>Ch. IV §1.3</td><td>≈ 1 phút</td><td>đã học Ch. IV</td></tr><tr><td>b3 $O\notin W_2$</td><td>Ch. III §1.2</td><td>≈ 1 phút</td><td>🏆 một dòng</td></tr><tr><td>b4 $W_2=f_0+W_1$</td><td>Ch. III, Ch. II §3.6</td><td>≈ 2 phút</td><td>hiểu cấu trúc</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Ý a: cách một, tiêu chuẩn, khoảng hai phút, dùng kiến thức chương ba, là cách mặc định. Cách hai, hạt nhân, khoảng một phút, nhưng cần đã học chương bốn. Ý b: cách ba, hàm không không thuộc, khoảng một phút, ngắn nhất. Cách bốn, nghiệm riêng cộng thuần nhất, khoảng hai phút, dùng để hiểu cấu trúc." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 1</b> (hoặc Cách 2 nếu đã học Ch. IV). b) <b>Cách 3</b> — chỉ một dòng: hàm 0 không thỏa. Cả bài ≈ 3 phút.</div>`,
            say: "Cho bài này. Ý a, dùng cách một, hoặc cách hai nếu đã học chương bốn. Ý b, dùng cách ba, chỉ một dòng: hàm không không thỏa phương trình. Cả bài khoảng ba phút. Cách bốn đáng học để hiểu cấu trúc nghiệm, và là phương án dự phòng khi em quên mất cách ba, nhưng ở đề này cách ba nhanh hơn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Phương trình tuyến tính <b>thuần nhất</b> (vế phải $0$) ⇒ <b>là</b> không gian con. Vế phải <b>khác</b> $0$ ⇒ <b>không</b> (không chứa $O$). Áp dụng cho mọi phương trình vi phân, sai phân, hệ phương trình.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Phương trình tuyến tính thuần nhất, tức vế phải bằng không, cho tập nghiệm là không gian con. Vế phải khác không thì không phải, vì không chứa vector O. Quy tắc này dùng cho phương trình vi phân, phương trình sai phân, hệ phương trình tuyến tính, miễn là vế trái tuyến tính theo ẩn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh: nhìn vế phải</span>Vế phải $=0$ ⇒ nghĩ ngay “hạt nhân / nghiệm hệ thuần nhất”. Vế phải $\neq0$ ⇒ thử $O$ trước. Mất 3 giây.</div>`,
            say: "Mẹo nhìn nhanh: nhìn vế phải của phương trình. Vế phải bằng không thì nghĩ ngay tới hạt nhân, tới nghiệm của hệ thuần nhất, dự đoán là không gian con. Vế phải khác không thì thử vector O trước, vì hàm không đưa vào phương trình chỉ mất một dòng. Cả hai mất ba giây nhìn, và cho em dự đoán đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>• a) $W_1$: thử $f=\sin x$: $-\sin x+\sin x=0$ ✔ — nhưng <b>không cần</b> giải.<br>• b) Thử $f_0=x$ thuộc $W_2$, còn $2f_0$ thì sao: $2x\neq x$ ✔ (đã không đóng).</div>`,
            say: "Mẹo thử lại. Ở ý a, em có thể thử một hàm cụ thể như sin x: đạo hàm cấp hai của sin x là trừ sin x, cộng sin x bằng không, đúng. Nhưng em chỉ thử để thấy W một khác trống, không cần giải phương trình. Ở ý b, thử f không bằng x thuộc W hai, nhưng hai x không thuộc, hai x không bằng x. Hai phép thử này mất mười lăm giây và bắt được hầu hết lỗi." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Viết “$0\neq x$” mà không nói <b>$x\neq0$ tại ít nhất một điểm của $[a,b]$</b>.<br>• Đi giải phương trình vi phân (đề <b>không</b> cần).<br>• Quên kiểm $\alpha f+\beta g\in C^2[a,b]$ (đúng vì đạo hàm tuyến tính).<br>• Dùng Ker mà quên nói $L$ tuyến tính.</div>`,
            say: "Các bẫy hay gặp. Một: ở ý b, viết không khác x mà quên nói x khác không tại ít nhất một điểm của đoạn a b, giám khảo có thể trừ điểm. Hai: đi giải phương trình vi phân, mất thời gian vô ích, vì đề không cần. Ba: quên rằng alpha f cộng beta g vẫn thuộc C hai. Bốn: dùng hạt nhân mà quên chứng minh L tuyến tính, chỉ ghi thế là không đủ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $W_1=\{f''+f=0\}$ <b>là</b> không gian con.<br>b) $W_2=\{f''+f=x\}$ <b>không</b> là không gian con ($O\notin W_2$; $W_2=f_0+W_1$ với $f_0(x)=x$).</div>`,
            say: "Tóm tắt bài hai. Đáp số: ý a, tập W một các hàm thỏa f hai phẩy cộng f bằng không là không gian con. Ý b, tập W hai các hàm thỏa f hai phẩy cộng f bằng x không phải không gian con, vì hàm không không thuộc, và W hai bằng W một dời đi theo nghiệm riêng f không của x bằng x. Mỗi ý em đều có ít nhất hai cách để đối chiếu." },
          { html: R`<div class="callout">🎯 Đề thi: phương trình tuyến tính <b>thuần nhất</b> ⇒ <b>là</b> (tiêu chuẩn $\alpha f+\beta g$ hoặc Ker); vế phải <b>khác 0</b> ⇒ <b>không</b> ($O\notin W$). Đừng giải phương trình vi phân.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Phương trình tuyến tính thuần nhất thì là không gian con, chứng minh bằng alpha f cộng beta g, hoặc bằng hạt nhân. Vế phải khác không thì không phải, chỉ ra hàm không không thuộc, nhớ nói điểm x khác không trong đoạn. Và đừng giải phương trình vi phân. Em nên tự làm lại cả hai ý mà không xem video, rồi đối chiếu." }
        ]}
      ]}
    ]
  };
})();
