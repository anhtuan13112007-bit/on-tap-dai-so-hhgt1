/* Video giải bài — Chương 4, lt2: Mệnh đề mục 1.3 — Lý thuyết (ảnh và tạo ảnh của không gian con là không gian con; suy ra Im, Ker) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/lt2"] = {
    id: "g-lt2", title: "Bài lý thuyết lt2 — Ảnh và tạo ảnh của không gian con; Im f và Ker f là không gian con", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài lý thuyết lt2 — Chương IV, mục 1.3</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f\in L_K(V,V')$. Chứng minh:<br>(i) nếu $W\subset V$ là không gian con thì $f(W)$ là không gian con của $V'$;<br>(ii) nếu $W'\subset V'$ là không gian con thì $f^{-1}(W')$ là không gian con của $V$.<br>Suy ra $\operatorname{Im}f$, $\operatorname{Ker}f$ là các không gian con.</div>`,
            say: "Chào em. Hôm nay thầy chứng minh thật chậm một mệnh đề lý thuyết quan trọng ở chương bốn, mục một chấm ba. Cho f là ánh xạ tuyến tính từ V vào V phẩy. Ý một: nếu W là không gian con của V thì f của W là không gian con của V phẩy. Ý hai: nếu W phẩy là không gian con của V phẩy thì tạo ảnh f mũ trừ một của W phẩy là không gian con của V. Từ đó suy ra ảnh Im f và nhân Ker f là các không gian con." },
          { html: R`<div class="chips"><span class="chip c1">$f$ tuyến tính</span><span class="chip c2">$W\subset V$ không gian con</span><span class="chip c3">$W'\subset V'$ không gian con</span><span class="chip c4">Chứng minh — không tính số</span></div><div class="callout">Đây là bài <b>chứng minh</b>: không có số, chỉ có suy luận từ định nghĩa. Công cụ duy nhất: <b>tiêu chuẩn không gian con</b> và <b>tính tuyến tính của $f$</b>.</div>`,
            say: "Thầy gạch chân các dữ kiện. Một: f tuyến tính. Hai: W là không gian con của V. Ba: W phẩy là không gian con của V phẩy. Đây là bài chứng minh thuần túy, không có con số nào. Để chứng minh một tập là không gian con, công cụ duy nhất em cần là tiêu chuẩn không gian con; và để chuyển qua lại giữa V và V phẩy, công cụ là tính tuyến tính của f." },
          { html: R`<div class="box ex"><span class="lbl">Mục tiêu</span>Với mỗi tập $S$ (là $f(W)$ hoặc $f^{-1}(W')$), chứng minh hai điều:<br>① $S\neq\varnothing$ (chứa vector $O$);<br>② $\alpha u_1+\beta u_2\in S$ với mọi $u_1,u_2\in S$ và mọi $\alpha,\beta\in K$.</div>`,
            say: "Mục tiêu cụ thể. Với mỗi tập S cần xét, tức là f của W hoặc f mũ trừ một của W phẩy, em phải chứng minh hai điều. Điều thứ nhất: S khác rỗng, tốt nhất là chỉ ra S chứa vectơ không. Điều thứ hai: lấy hai phần tử bất kỳ của S và hai số bất kỳ an-pha, bê-ta, thì an-pha nhân phần tử thứ nhất cộng bê-ta nhân phần tử thứ hai vẫn thuộc S." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra bài chứng minh cấu trúc", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu</span>Đề nói “chứng minh $\dots$ là <b>không gian con</b>” với một tập cho bằng ảnh $f(W)$, tạo ảnh $f^{-1}(W')$, $\operatorname{Im}f$, $\operatorname{Ker}f$.</div><div class="callout">Kết quả này là nền cho dạng 5 (tìm Ker, Im) và dạng 6 (đơn ánh, toàn ánh).</div>`,
            say: "Dấu hiệu nhận ra bài này: đề yêu cầu chứng minh một tập là không gian con, trong đó tập được cho bằng ảnh, tạo ảnh, hoặc Im, Ker của một ánh xạ tuyến tính. Mệnh đề này là nền tảng của dạng năm, tìm Ker và Im, và dạng sáu, đơn ánh toàn ánh. Biết chứng minh nó, em hiểu vì sao Ker và Im luôn có cơ sở và số chiều." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tiêu chuẩn không gian con</span><span class="chip c2">Cách 2: qua hệ sinh (hữu hạn chiều)</span></div><div class="callout">⏱ Cách 1 ≈ 3 phút, đúng cho <b>mọi</b> không gian và cho <b>cả hai ý</b>. Cách 2 ≈ 2 phút, chỉ cho ý (i) khi $W$ có hệ sinh hữu hạn.</div>`,
            say: "Bài này có hai cách. Cách một: dùng trực tiếp tiêu chuẩn không gian con, đúng cho mọi không gian, kể cả vô hạn chiều, và cho cả hai ý, mất khoảng ba phút. Cách hai: dùng hệ sinh, tức là f của bao tuyến tính bằng bao tuyến tính của các ảnh; nhanh, khoảng hai phút, nhưng chỉ dùng cho ý một và chỉ khi W có hệ sinh hữu hạn. Thầy sẽ làm cả hai." },
          { html: R`<div class="box"><span class="lbl">Bài liên quan</span>Dạng 5 (Ker, Im bằng Gauss) · Dạng 6 / bài lt3 (đơn ánh $\iff\operatorname{Ker}f=\{O\}$) · Chương III mục 1.2.</div>`,
            say: "Bài này liên quan chặt với dạng năm, trong đó ta tính cụ thể Ker và Im bằng khử Gauss; bài lt ba, chứng minh đơn ánh tương đương Ker bằng tập chỉ có vectơ không; và chương ba mục một chấm hai về không gian con. Giờ thầy nhắc lại lý thuyết cần dùng, thật đầy đủ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho cả hai cách", scenes: [
        { title: "Chương III và chương IV: các định nghĩa", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III §1.2 — tiêu chuẩn không gian con</span>$W\subset V$ là không gian con $\iff$ ① $W\neq\varnothing$; ② $\forall x,y\in W,\ \forall\alpha,\beta\in K:\ \alpha x+\beta y\in W$.</div><div class="callout">Hệ quả: $O\in W$ (lấy $\alpha=\beta=0$). Tập $\{O\}$ và $V$ là không gian con.</div>`,
            say: "Lý thuyết thứ nhất, chương ba mục một chấm hai: tiêu chuẩn không gian con. Tập W con của V là không gian con khi và chỉ khi hai điều kiện: W khác rỗng, và với mọi x, y thuộc W, mọi an-pha, bê-ta thuộc K thì an-pha x cộng bê-ta y thuộc W. Hệ quả: lấy an-pha bằng bê-ta bằng không thì vectơ không thuộc W. Tập chỉ gồm vectơ không, và cả V, đều là không gian con." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.1 — ánh xạ tuyến tính</span>$f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$ với mọi $x,y\in V$, mọi $\alpha,\beta\in K$.</div><div class="box pf"><span class="lbl">Hệ quả</span>$f(O)=f(0\cdot O)=0\cdot f(O)=O'$.</div>`,
            say: "Lý thuyết thứ hai, chương bốn mục một chấm một. F tuyến tính nghĩa là f của an-pha x cộng bê-ta y bằng an-pha f của x cộng bê-ta f của y. Đây là dạng gộp của hai tính chất cộng và nhân số. Hệ quả: f của vectơ không bằng f của không nhân vectơ không, bằng không nhân f của vectơ không, bằng vectơ không của V phẩy. Nhớ kỹ: tuyến tính thì f giữ vectơ không." },
          { html: R`<div class="box def"><span class="lbl">Ảnh và tạo ảnh của một tập</span>$f(W)=\{f(x):x\in W\}$ — các vector có dạng $f(x)$ với $x\in W$.<br>$f^{-1}(W')=\{x\in V:\ f(x)\in W'\}$ — các $x$ mà ảnh rơi vào $W'$.</div><div class="callout">$f^{-1}(W')$ là <b>tập</b> (tạo ảnh), không cần $f$ khả nghịch!</div>`,
            say: "Lý thuyết thứ ba, định nghĩa ảnh và tạo ảnh của một tập. F của W là tập các vectơ có dạng f của x, trong đó x chạy trong W. F mũ trừ một của W phẩy là tập các vectơ x của V mà f của x thuộc W phẩy. Chú ý: ký hiệu f mũ trừ một ở đây chỉ là tên của một tập, tạo ảnh, không đòi hỏi f khả nghịch. Đây là chỗ nhiều bạn hiểu nhầm." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.3 — Im và Ker</span>$\operatorname{Im}f=f(V)$, $\qquad\operatorname{Ker}f=f^{-1}(\{O'\})=\{x\in V:\ f(x)=O'\}$.</div><div class="box def"><span class="lbl">Ch. III §1.3 (cho Cách 2)</span>$L(w_1,\dots,w_k)=\{c_1w_1+\cdots+c_kw_k\}$ là <b>không gian con</b> (bao tuyến tính).</div>`,
            say: "Lý thuyết thứ tư, chương bốn mục một chấm ba: ảnh Im f là f của toàn bộ V; nhân Ker f là tạo ảnh của tập chỉ gồm vectơ không của V phẩy, tức là các x mà f của x bằng vectơ không. Và thêm một điều cho Cách hai, từ chương ba mục một chấm ba: bao tuyến tính của một số hữu hạn vectơ, tức là tập mọi tổ hợp tuyến tính của chúng, luôn là một không gian con. Đủ để giải rồi." }
        ]}
      ]},

      /* ================= Ý (i) — CÁCH 1 ================= */
      { sec: "Ý (i) — Cách 1: tiêu chuẩn không gian con", title: "$f(W)$ là không gian con của $V'$ (≈ 1,5 phút)", scenes: [
        { title: "Chứng minh f(W) là không gian con", kind: "proof", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, tự chứng minh ý (i): kiểm tra $f(W)\neq\varnothing$, rồi lấy $y_1,y_2\in f(W)$ và chứng minh $\alpha y_1+\beta y_2\in f(W)$.</div>`,
            say: "Ý một, Cách một. Em hãy dừng video lại và thử làm theo cách này trước: kiểm tra f của W khác rỗng; sau đó lấy hai phần tử y một, y hai thuộc f của W, và chứng minh an-pha y một cộng bê-ta y hai cũng thuộc f của W. Gợi ý: viết y một, y hai là ảnh của x một, x hai nào đó trong W. Xong hoặc bí thì bấm tiếp.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>$f(W)\neq\varnothing$:</span></div>$$O\in W\ (W\text{ không gian con})\ \Rightarrow\ O'=f(O)\in f(W)$$`,
            say: "Bước một: chứng minh f của W khác rỗng. Vì W là không gian con nên W chứa vectơ không. Do đó f của vectơ không thuộc f của W. Mà f của vectơ không bằng vectơ không của V phẩy, theo hệ quả của tính tuyến tính. Vậy vectơ không của V phẩy thuộc f của W, tập f của W khác rỗng." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy $y_1,y_2\in f(W)$ bất kỳ và $\alpha,\beta\in K$ bất kỳ. Theo định nghĩa của $f(W)$:</span></div>$$\exists\,x_1,x_2\in W:\ \ y_1=f(x_1)$$$$y_2=f(x_2)$$`,
            say: "Bước hai: lấy hai phần tử bất kỳ y một, y hai của f của W, và hai số an-pha, bê-ta bất kỳ. Theo định nghĩa của tập f của W, tồn tại x một và x hai thuộc W sao cho y một bằng f của x một và y hai bằng f của x hai. Đây là bước quan trọng nhất: biến phần tử của f của W thành ảnh của phần tử trong W." },
          { html: R`<div class="step"><b class="n">3</b><span>Dùng tính tuyến tính của $f$ (Ch. IV §1.1), đọc từ phải sang trái:</span></div>$$\alpha y_1+\beta y_2=\alpha f(x_1)+\beta f(x_2)=f(\alpha x_1+\beta x_2)$$`,
            say: "Bước ba: tính an-pha y một cộng bê-ta y hai. Thay y một bằng f của x một và y hai bằng f của x hai, ta được an-pha f của x một cộng bê-ta f của x hai. Theo tính tuyến tính của f, đọc ngược từ phải sang trái, biểu thức này bằng f của, an-pha x một cộng bê-ta x hai. Ta đã kéo tổ hợp tuyến tính vào bên trong f." },
          { html: R`<div class="step"><b class="n">4</b><span>$W$ là không gian con nên $x:=\alpha x_1+\beta x_2\in W$. Vậy</span></div>$$\alpha y_1+\beta y_2=f(x)\ \text{ với }x\in W\ \Rightarrow\ \alpha y_1+\beta y_2\in f(W).$$<div class="callout">Hai điều kiện đã đủ ⇒ $f(W)$ là không gian con của $V'$ ∎</div>`,
            say: "Bước bốn: vì W là không gian con, và x một, x hai thuộc W, nên an-pha x một cộng bê-ta x hai cũng thuộc W; đặt nó là x. Vậy an-pha y một cộng bê-ta y hai bằng f của x với x thuộc W, nghĩa là thuộc f của W. Cả hai điều kiện của tiêu chuẩn đều thỏa, nên f của W là không gian con của V phẩy. Lưu ý: ở đây ta đã dùng tính chất không gian con của W." }
        ]}
      ]},

      /* ================= Ý (ii) — CÁCH 1 ================= */
      { sec: "Ý (ii) — Cách 1: tiêu chuẩn không gian con", title: "$f^{-1}(W')$ là không gian con của $V$ (≈ 1,5 phút)", scenes: [
        { title: "Chứng minh f⁻¹(W′) là không gian con", kind: "proof", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, tự chứng minh ý (ii): chỉ ra $O\in f^{-1}(W')$, rồi lấy $x_1,x_2$ với $f(x_1),f(x_2)\in W'$ và tính $f(\alpha x_1+\beta x_2)$.</div>`,
            say: "Ý hai, Cách một. Em hãy dừng video lại và thử làm theo cách này trước: chỉ ra vectơ không thuộc tạo ảnh; rồi lấy x một, x hai sao cho f của x một và f của x hai thuộc W phẩy, tính f của an-pha x một cộng bê-ta x hai và xem nó có thuộc W phẩy không. Lần này hướng ngược lại ý một: ta đi từ ảnh trở về.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>$f^{-1}(W')\neq\varnothing$:</span></div>$$f(O)=O'\in W'\ (W'\text{ không gian con})\ \Rightarrow\ O\in f^{-1}(W')$$`,
            say: "Bước một: chứng minh tạo ảnh khác rỗng. Ta có f của vectơ không bằng vectơ không của V phẩy. Vì W phẩy là không gian con nên nó chứa vectơ không của V phẩy. Vậy f của vectơ không thuộc W phẩy, nghĩa là vectơ không của V thuộc f mũ trừ một của W phẩy. Tạo ảnh khác rỗng." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy $x_1,x_2\in f^{-1}(W')$ và $\alpha,\beta\in K$ bất kỳ. Theo định nghĩa:</span></div>$$f(x_1)\in W'$$$$f(x_2)\in W'$$`,
            say: "Bước hai: lấy hai phần tử bất kỳ x một, x hai của tạo ảnh, và hai số an-pha, bê-ta bất kỳ. Theo định nghĩa của tạo ảnh, f của x một thuộc W phẩy và f của x hai thuộc W phẩy. Đây là thông tin duy nhất ta có, và nó nằm ở V phẩy." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính ảnh của $\alpha x_1+\beta x_2$ bằng tính tuyến tính:</span></div>$$f(\alpha x_1+\beta x_2)=\alpha f(x_1)+\beta f(x_2)$$`,
            say: "Bước ba: xét vectơ an-pha x một cộng bê-ta x hai của V, và tính ảnh của nó. Theo tính tuyến tính của f, f của an-pha x một cộng bê-ta x hai bằng an-pha f của x một cộng bê-ta f của x hai. Lần này ta khai triển f, đọc từ trái sang phải, ngược chiều với ý một." },
          { html: R`<div class="step"><b class="n">4</b><span>$f(x_1),f(x_2)\in W'$ và $W'$ là không gian con ⇒ vế phải $\in W'$. Vậy</span></div>$$f(\alpha x_1+\beta x_2)\in W'\ \Rightarrow\ \alpha x_1+\beta x_2\in f^{-1}(W').$$<div class="callout">⇒ $f^{-1}(W')$ là không gian con của $V$ ∎</div>`,
            say: "Bước bốn: vì f của x một và f của x hai thuộc W phẩy, và W phẩy là không gian con, nên tổ hợp an-pha f của x một cộng bê-ta f của x hai thuộc W phẩy. Vậy f của an-pha x một cộng bê-ta x hai thuộc W phẩy, nghĩa là an-pha x một cộng bê-ta x hai thuộc tạo ảnh. Cả hai điều kiện đều thỏa, nên tạo ảnh là không gian con của V." }
        ]}
      ]},

      /* ================= HỆ QUẢ ================= */
      { sec: "Hệ quả — Im f và Ker f", title: "Suy ra ảnh và nhân là không gian con", scenes: [
        { title: "Áp dụng hai ý cho các trường hợp riêng", kind: "proof", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>$V$ là không gian con của chính nó. Áp dụng (i) với $W=V$:</span></div>$$\operatorname{Im}f=f(V)\ \text{là không gian con của }V'.$$`,
            say: "Phần suy ra. Trước hết với ảnh. Chính V là một không gian con của V, tầm thường. Áp dụng ý một với W bằng V, ta được f của V là không gian con của V phẩy. Nhưng f của V chính là ảnh Im f theo định nghĩa. Vậy Im f là không gian con của V phẩy." },
          { html: R`<div class="step"><b class="n">2</b><span>$\{O'\}$ là không gian con của $V'$ ($\alpha O'+\beta O'=O'$). Áp dụng (ii) với $W'=\{O'\}$:</span></div>$$\operatorname{Ker}f=f^{-1}(\{O'\})\ \text{là không gian con của }V.$$`,
            say: "Tiếp theo với nhân. Tập chỉ gồm vectơ không của V phẩy là không gian con của V phẩy, vì an-pha nhân vectơ không cộng bê-ta nhân vectơ không vẫn là vectơ không. Áp dụng ý hai với W phẩy bằng tập này, ta được f mũ trừ một của nó là không gian con của V. Nhưng tạo ảnh này chính là Ker f theo định nghĩa. Vậy Ker f là không gian con của V." },
          { html: R`<div class="box sum"><span class="lbl">Bản trình bày mẫu để chép vào bài thi</span>(i) $O'=f(O)\in f(W)$. Với $y_i=f(x_i)$, $x_i\in W$: $\alpha y_1+\beta y_2=f(\alpha x_1+\beta x_2)\in f(W)$.<br>(ii) $f(O)=O'\in W'$. Với $f(x_i)\in W'$: $f(\alpha x_1+\beta x_2)=\alpha f(x_1)+\beta f(x_2)\in W'$.<br>Suy ra: $W=V$ và $W'=\{O'\}$ ∎</div>`,
            say: "Đây là bản trình bày mẫu để chép vào bài thi. Ý một: vectơ không của V phẩy bằng f của vectơ không, thuộc f của W. Với y i bằng f của x i, x i thuộc W, thì an-pha y một cộng bê-ta y hai bằng f của an-pha x một cộng bê-ta x hai, thuộc f của W. Ý hai: f của vectơ không thuộc W phẩy; với f của x i thuộc W phẩy thì f của tổ hợp cũng thuộc W phẩy. Rồi suy ra cho Im và Ker bằng cách chọn W bằng V và W phẩy bằng tập chỉ có vectơ không. Chỉ chừng sáu dòng." }
        ]}
      ]},

      /* ================= Ý (i) — CÁCH 2 ================= */
      { sec: "Cách 2 — Qua hệ sinh (hữu hạn chiều)", title: R`$f(L(w_1,\dots,w_k))=L(f(w_1),\dots,f(w_k))$ (≈ 2 phút)`, scenes: [
        { title: "f biến bao tuyến tính thành bao tuyến tính", kind: "proof", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, giả sử $W=L(w_1,\dots,w_k)$, chứng minh $f(W)=L(f(w_1),\dots,f(w_k))$, rồi kết luận $f(W)$ là không gian con.</div>`,
            say: "Cách hai: qua hệ sinh. Em hãy dừng video lại và thử làm theo cách này trước. Giả sử W là bao tuyến tính của hữu hạn vectơ w một đến w k. Hãy chứng minh f của W bằng bao tuyến tính của các ảnh f của w một đến f của w k, rồi dùng chương ba để kết luận. Gợi ý: chứng minh hai chiều bao hàm, và dùng tính tuyến tính cho tổng nhiều số hạng.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>($\subset$) $y\in f(W)$: $y=f(x)$, $x=c_1w_1+\cdots+c_kw_k$. Tuyến tính:</span></div>$$y=c_1f(w_1)+\cdots+c_kf(w_k)\in L\big(f(w_1),\dots,f(w_k)\big)$$`,
            say: "Bước một: chứng minh f của W nằm trong bao tuyến tính của các ảnh. Lấy y thuộc f của W, thì y bằng f của x với x thuộc W, mà x là tổ hợp tuyến tính c một w một cộng cho đến c k w k. Vì f tuyến tính nên f của tổng bằng tổng các f, và hằng số ra ngoài. Vậy y bằng c một f của w một cộng cho đến c k f của w k, một tổ hợp tuyến tính của các ảnh." },
          { html: R`<div class="step"><b class="n">2</b><span>($\supset$) Ngược lại, tổ hợp bất kỳ của các ảnh là ảnh của một phần tử của $W$:</span></div>$$c_1f(w_1)+\cdots+c_kf(w_k)=f(c_1w_1+\cdots+c_kw_k)\in f(W)$$`,
            say: "Bước hai: chứng minh chiều ngược lại. Lấy một tổ hợp tuyến tính bất kỳ của các ảnh, c một f của w một cộng cho đến c k f của w k. Theo tính tuyến tính, nó bằng f của, c một w một cộng cho đến c k w k. Mà vectơ trong ngoặc thuộc W. Vậy tổ hợp đó thuộc f của W. Hai chiều bao hàm cho ta f của W bằng bao tuyến tính của các ảnh." },
          { html: R`<div class="step"><b class="n">3</b><span>Bao tuyến tính luôn là không gian con (Ch. III §1.3) ⇒ $f(W)$ là không gian con ∎</span></div><div class="box ex"><span class="lbl">Ví dụ — Im của $f(x,y,z)=(x+y,\ y-z)$</span>$\mathbb R^3=L(e_1,e_2,e_3)$ ⇒ $\operatorname{Im}f=L\big((1,0),(1,1),(0,-1)\big)=\mathbb R^2$.</div>`,
            say: "Bước ba: bao tuyến tính của hữu hạn vectơ luôn là không gian con, theo chương ba mục một chấm ba, nên f của W là không gian con. Một ví dụ cụ thể: f của x, y, z bằng x cộng y, phẩy, y trừ z. R ba là bao tuyến tính của e một, e hai, e ba, nên ảnh Im f là bao tuyến tính của ba vectơ một, không; một, một; không, trừ một. Đó chính là các cột của ma trận, và nó là cả R hai." },
          { html: R`<div class="box warn"><span class="lbl">Giới hạn của Cách 2</span>① Chỉ cho ý (i), khi $W$ có hệ sinh <b>hữu hạn</b>.<br>② Không cho ý (ii): $f^{-1}(W')$ không có sẵn hệ sinh.<br>③ Với $\operatorname{Ker}f$ trong $K^n$: $\operatorname{Ker}L_A=\{x:Ax=O\}$ là tập nghiệm hệ thuần nhất — không gian con (Ch. III §1.2).</div>`,
            say: "Giới hạn của Cách hai, em cần biết. Một: nó chỉ cho ý một, và chỉ khi W có hệ sinh hữu hạn. Hai: nó không áp dụng cho ý hai, vì tạo ảnh không cho sẵn hệ sinh để biến đổi. Ba: riêng với Ker của ánh xạ nhân ma trận, ta biết sẵn ở chương ba rằng tập nghiệm của hệ phương trình thuần nhất là một không gian con, nên cũng khỏi chứng minh. Còn lại, Cách một là cách tổng quát." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh hai cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Tiêu chuẩn</td><td>Ch. III 1.2, Ch. IV 1.1</td><td>≈ 3 phút</td><td>Mọi không gian; cả (i), (ii)</td></tr><tr><td>2. Hệ sinh</td><td>Ch. III 1.3</td><td>≈ 2 phút</td><td>Chỉ (i), $W$ hữu hạn sinh</td></tr></table>`,
            say: "Bảng so sánh. Cách một: tiêu chuẩn không gian con, dùng chương ba mục một chấm hai và chương bốn mục một chấm một, khoảng ba phút cho cả hai ý, đúng cho mọi không gian. Cách hai: qua hệ sinh, dùng chương ba mục một chấm ba, khoảng hai phút, nhưng chỉ cho ý một, và chỉ khi W có hệ sinh hữu hạn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> — đúng cho mọi không gian (cả vô hạn chiều), chỉ 2 dòng cho mỗi ý. Dùng Cách 2 để hiểu vì sao đúng, và để tính cụ thể $\operatorname{Im}f$ trong $K^n$.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>① “Chứng minh là không gian con” ⇒ $O\in S$ + đóng với $\alpha x+\beta y$.<br>② Có tuyến tính của $f$ ⇒ <b>kéo</b> tổ hợp vào trong $f$ (ý i) hoặc <b>khai triển</b> $f$ (ý ii).<br>③ Cần tính cụ thể ⇒ khử Gauss (dạng 5).</div>`,
            say: "Kết luận cho bài này: dùng Cách một, vì nó đúng cho mọi không gian và mỗi ý chỉ cần khoảng hai dòng. Cách hai dùng để hiểu và để tính cụ thể Im f trong K mũ n. Quy tắc chung cho bài tương tự: một, chứng minh không gian con thì kiểm tra có vectơ không và đóng với tổ hợp an-pha x cộng bê-ta y. Hai, ý một thì kéo tổ hợp vào trong f, ý hai thì khai triển f. Ba, khi cần tính cụ thể, chuyển sang khử Gauss ở dạng năm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhớ nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhớ hướng chứng minh</span><b>Ý (i): từ $y$ về $x$</b> — đặt $y_i=f(x_i)$, ghép lại thành $f(\alpha x_1+\beta x_2)$, rồi dùng $W$ không gian con.<br><b>Ý (ii): từ $x$ đi sang $y$</b> — tính $f(\alpha x_1+\beta x_2)$, rồi dùng $W'$ không gian con.</div>`,
            say: "Mẹo nhớ hướng chứng minh. Ý một: bắt đầu từ phần tử y của f của W, biến nó thành ảnh của x, gom tổ hợp vào trong f, rồi dùng tính chất không gian con của W. Ý hai: bắt đầu từ x, tính ảnh của tổ hợp, khai triển f, rồi dùng tính chất không gian con của W phẩy. Hai ý đối xứng nhau; mỗi ý dùng đúng một lần tính chất của không gian con ở nơi cần." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử bằng ví dụ — $f(x,y,z)=(x+y,\ y-z)$</span>$\operatorname{Ker}f$: $x+y=0$, $y-z=0$ ⇒ $L\big((-1,1,1)\big)$ — đường thẳng qua gốc ✔ không gian con.<br>$\operatorname{Im}f=\mathbb R^2$ ✔. $\dim\operatorname{Im}+\dim\operatorname{Ker}=2+1=3$.</div>`,
            say: "Mẹo thứ hai: thử lại hiểu biết bằng ví dụ. Với f của x, y, z bằng x cộng y, phẩy, y trừ z, nhân Ker f gồm các nghiệm của x cộng y bằng không và y trừ z bằng không, tức là các bội của vectơ trừ một, một, một. Đó là một đường thẳng qua gốc tọa độ, đúng là không gian con. Ảnh Im f là cả R hai. Và hai cộng một bằng ba, đúng bằng số chiều của R ba." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — hiểu nhầm $f^{-1}(W')$</span>Đây là <b>tạo ảnh</b> của một tập, không phải ánh xạ ngược. Không cần $f$ song ánh.</div><div class="box warn"><span class="lbl">Bẫy 2 — chỉ kiểm tra một phép</span>Phải kiểm tra <b>cả</b> $O\in S$ và đóng với tổ hợp $\alpha x+\beta y$ (hoặc cộng + nhân số riêng).</div>`,
            say: "Bẫy thứ nhất: nhầm f mũ trừ một của W phẩy với ánh xạ ngược. Đây là tạo ảnh của một tập, luôn xác định kể cả khi f không đơn ánh hay không toàn ánh. Bẫy thứ hai: chỉ kiểm tra một điều kiện. Phải kiểm tra cả hai: tập khác rỗng, tốt nhất chỉ ra vectơ không, và đóng với tổ hợp tuyến tính. Thiếu điều kiện thứ nhất là mất điểm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — quên “với mọi”</span>Phải lấy $x_1,x_2,\alpha,\beta$ <b>tùy ý</b>, không lấy ví dụ số.</div><div class="box warn"><span class="lbl">Bẫy 4 — quên dùng giả thiết</span>Ý (i) cần $W$ không gian con (để $\alpha x_1+\beta x_2\in W$); ý (ii) cần $W'$ không gian con. Thiếu giả thiết này ⇒ kết luận sai.</div>`,
            say: "Bẫy thứ ba: quên chữ với mọi. Em phải lấy các phần tử và các số tùy ý, không được thử bằng vài ví dụ số, vì ví dụ không phải là chứng minh. Bẫy thứ tư: quên nói rõ đã dùng giả thiết. Ở ý một, chính vì W là không gian con nên tổ hợp an-pha x một cộng bê-ta x hai mới thuộc W; ở ý hai, chính vì W phẩy là không gian con nên tổ hợp mới thuộc W phẩy. Nên viết rõ cụm từ vì W là không gian con trong bài." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài lt2", scenes: [
        { title: "Tóm tắt bài lt2", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$f(W)$, $f^{-1}(W')$, $\operatorname{Im}f$, $\operatorname{Ker}f$ đều là <b>không gian con</b>.<br>Chìa khóa: $\ f(\alpha x_1+\beta x_2)=\alpha f(x_1)+\beta f(x_2)$.</div><div class="callout">(i) kéo tổ hợp <b>vào</b> $f$ · (ii) <b>khai triển</b> $f$ · $\operatorname{Im}f=f(V)$ · $\operatorname{Ker}f=f^{-1}(\{O'\})$.</div>`,
            say: "Tổng kết bài lt hai. Kết quả: f của W, f mũ trừ một của W phẩy, Im f và Ker f đều là không gian con. Chìa khóa duy nhất là tính tuyến tính của f: f của an-pha x một cộng bê-ta x hai bằng an-pha f của x một cộng bê-ta f của x hai. Ý một dùng nó để kéo tổ hợp vào trong f; ý hai dùng nó để khai triển f. Im f là f của V, Ker f là tạo ảnh của tập chỉ gồm vectơ không." },
          { html: R`<div class="box"><span class="lbl">Ba điều phải nhớ</span><div class="step"><b class="n">1</b><span>Tiêu chuẩn không gian con: $O\in S$ và $\alpha x+\beta y\in S$.</span></div><div class="step"><b class="n">2</b><span>$f(O)=O'$; $f(W)$ dùng $y_i=f(x_i)$; $f^{-1}(W')$ dùng $f(x_i)\in W'$.</span></div><div class="step"><b class="n">3</b><span>Cách 1 đúng mọi không gian; Cách 2 chỉ cho $f(W)$ hữu hạn sinh.</span></div></div>`,
            say: "Ba điều cần nhớ. Một: tiêu chuẩn không gian con, gồm vectơ không thuộc tập và đóng với tổ hợp tuyến tính. Hai: f của vectơ không bằng vectơ không; với f của W thì viết y i bằng f của x i, còn với tạo ảnh thì dùng giả thiết f của x i thuộc W phẩy. Ba: Cách một đúng cho mọi không gian, Cách hai chỉ cho f của W khi hữu hạn sinh. Em hãy tiếp tục xem bài lt ba về đơn ánh và toàn ánh, dùng ngay kết quả hôm nay. Hẹn gặp em." }
        ]}
      ]}
    ]
  };
})();
