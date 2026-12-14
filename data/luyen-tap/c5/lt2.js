/* Video giải bài — Chương 5, lt2: Câu hỏi trong lý thuyết — mục 4.6 (tr. 79): Wronskian bằng không nhưng hệ vẫn ĐLTT */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/lt2"] = {
    id: "g-lt2", title: "Bài lt2 — hệ hàm sin bình phương, trị tuyệt đối sin nhân sin và sin: Wronskian bằng không nhưng vẫn độc lập tuyến tính", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài lt2 (câu hỏi trong lý thuyết, mục 4.6, tr. 79)</h3><div class="box q"><span class="lbl">Đề bài</span>Hệ hàm $\{\sin^2x,\ |\sin x|\sin x,\ \sin x\}$ với $x\in[-1,1]$, tuy có wronskian bằng không, nhưng cũng độc lập tuyến tính. (Có mâu thuẫn gì không? Tại sao?)</div>`,
            say: "Chào em. Đây là video giải bài lt hai, một câu hỏi lý thuyết ở cuối mục bốn chấm sáu. Đề cho hệ ba hàm: sin bình phương x, trị tuyệt đối của sin x nhân sin x, và sin x, với x thuộc đoạn từ trừ một đến một. Đề khẳng định: hệ này có Wronskian bằng không, nhưng vẫn độc lập tuyến tính. Rồi hỏi: có mâu thuẫn gì không, và tại sao." },
          { html: R`<div class="chips"><span class="chip c1">Hàm có trị tuyệt đối</span><span class="chip c2">$x\in[-1,1]$ (radian)</span><span class="chip c3">Hai câu hỏi: ĐLTT? Mâu thuẫn?</span></div><div class="callout">Cần làm <b>ba việc</b>: (1) chứng minh hệ ĐLTT; (2) thấy vì sao Wronskian $=0$; (3) giải thích vì sao <b>không mâu thuẫn</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: hàm thứ hai có trị tuyệt đối, tức là hàm bị gấp khúc quanh x bằng không. Hai: x chạy trong đoạn từ trừ một đến một, tính bằng radian. Ba: đề thực chất cần ba việc. Việc một: chứng minh hệ độc lập tuyến tính. Việc hai: hiểu vì sao Wronskian bằng không. Việc ba, quan trọng nhất: giải thích vì sao không có mâu thuẫn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — Wronskian (mục 4.6)</span>$\det W(x_0)\neq0$ ⇒ hệ ĐLTT. Đề này hỏi về <b>chiều ngược lại</b>: $\det W\equiv0$ thì sao?<br>Câu trả lời: <b>không suy ra</b> phụ thuộc tuyến tính.</div>`,
            say: "Bài này thuộc dạng mười bốn, phần Wronskian, mục bốn chấm sáu. Định lý của giáo trình chỉ nói một chiều: định thức Wronskian khác không tại một điểm thì hệ độc lập tuyến tính. Bài lt hai hỏi về chiều ngược lại: nếu Wronskian bằng không thì sao. Câu trả lời của bài này: không suy ra được hệ phụ thuộc tuyến tính." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: thay $x$ và $-x$ — Ch. III · tính chẵn lẻ</span><span class="chip c2">Cách 2: ba điểm, định thức giá trị — Ch. II, Ch. V §4.1</span><span class="chip c3">Cách 3: vì sao $W=0$ + logic — Ch. V §4.6</span></div>`,
            say: "Bài này có ba cách. Cách một: thay x và trừ x vào đẳng thức, kiến thức của chương ba và tính chẵn lẻ của lớp mười. Cách hai: chọn ba điểm cụ thể, lập hệ ba phương trình ba ẩn và tính định thức hệ số, chương hai và chương năm. Cách ba: chứng minh Wronskian bằng không và giải thích logic vì sao không mâu thuẫn, mục bốn chấm sáu. Cách một và hai trả lời việc một; cách ba trả lời việc hai và việc ba." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận ra cách nhanh</span>Hàm có $|\cdot|$ thường là “dán” hai hàm khác nhau ở hai nửa ⇒ thử đối xứng $x\leftrightarrow-x$. Ở đây $\sin^2x$ <b>chẵn</b>, còn $|\sin x|\sin x$ và $\sin x$ đều <b>lẻ</b>.</div>`,
            say: "Dấu hiệu để chọn cách nhanh. Hàm có trị tuyệt đối thường là hai hàm khác nhau dán lại ở hai nửa, nên em thử ngay đối xứng, thay x bằng trừ x. Ở bài này, sin bình phương là hàm chẵn, còn trị tuyệt đối sin nhân sin và sin đều là hàm lẻ. Nhìn ra điều này thì cách một gần như làm ngay được." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho từng cách", scenes: [
        { title: "ĐLTT, Wronskian và logic", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III — ĐLTT của hệ hàm</span>$f_1,f_2,f_3$ <b>ĐLTT trên $[-1,1]$</b> $\iff$<br>[$af_1(x)+bf_2(x)+cf_3(x)=0$ với <b>mọi</b> $x\in[-1,1]$ ⇒ $a=b=c=0$].</div>`,
            say: "Lý thuyết thứ nhất, chương ba. Hệ hàm độc lập tuyến tính trên đoạn từ trừ một đến một khi: nếu tổ hợp a f một cộng b f hai cộng c f ba bằng không tại mọi x trong đoạn đó thì ba hệ số a, b, c đều bằng không. Em chú ý hai chữ mọi x và miền là cả đoạn từ trừ một đến một, không phải một khoảng con." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.6 — Wronskian (điều kiện đủ)</span>$\exists x_0:\ \det W(x_0)\neq0\ \Rightarrow$ hệ ĐLTT.<br>$W$ cần các đạo hàm đến cấp 2 <b>tại điểm đó</b>.</div>`,
            say: "Lý thuyết thứ hai, mục bốn chấm sáu. Nếu tồn tại một điểm mà định thức Wronskian khác không thì hệ độc lập tuyến tính. Em chú ý: muốn lập ma trận Wronskian thì các hàm phải có đạo hàm đến cấp hai tại điểm đang xét. Điều này sẽ quan trọng vì hàm trị tuyệt đối sin nhân sin không có đạo hàm cấp hai tại x bằng không." },
          { html: R`<div class="box def"><span class="lbl">Logic mệnh đề</span>Định lý có dạng $P\Rightarrow Q$ ($P$: “$\det W(x_0)\neq0$”; $Q$: “ĐLTT”).<br>• Phản đảo: $\neg Q\Rightarrow\neg P$ <b>luôn đúng</b>.<br>• Mệnh đề đảo $Q\Rightarrow P$ <b>không</b> được khẳng định.</div>`,
            say: "Lý thuyết thứ ba, logic mệnh đề, cho cách ba. Định lý Wronskian có dạng P kéo theo Q: P là định thức Wronskian khác không tại một điểm, Q là hệ độc lập tuyến tính. Từ đó suy ra mệnh đề phản đảo, không Q kéo theo không P: nếu hệ phụ thuộc thì Wronskian bằng không tại mọi điểm. Mệnh đề phản đảo luôn đúng. Còn mệnh đề đảo, Q kéo theo P, thì định lý không khẳng định gì." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — hệ thuần nhất · Ch. V §4.1</span>Hệ thuần nhất $M\binom abc=0$ với $M$ vuông: nếu $\det M\neq0$ thì chỉ có nghiệm $a=b=c=0$ (Cramer).<br>Đa thức bậc $\le1$ có vô số nghiệm ⇒ mọi hệ số $=0$.</div>`,
            say: "Lý thuyết thứ tư, cho cách hai và cách một. Với hệ phương trình tuyến tính thuần nhất ba ẩn mà ma trận hệ số vuông có định thức khác không, thì hệ chỉ có nghiệm không, theo Cramer. Và một đa thức bậc không quá một mà có vô số nghiệm thì mọi hệ số của nó bằng không, đây là kiến thức chương không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Thay x và −x", title: "Dùng tính chẵn lẻ (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giả sử $a\sin^2x+b|\sin x|\sin x+c\sin x=0$ với mọi $x\in[-1,1]$. Lấy $x\in(0,1]$ rồi thay $x$ bởi $-x$, lập hai đẳng thức theo $s=\sin x$, rồi suy ra $a,b,c$.</div>`,
            say: "Cách một, thay x và trừ x. Em hãy dừng video và thử làm theo cách này trước. Giả sử tổ hợp a sin bình phương, cộng b trị tuyệt đối sin nhân sin, cộng c sin, bằng không với mọi x trong đoạn. Lấy x dương, đặt s bằng sin x, viết ra đẳng thức. Rồi thay x bằng trừ x, viết đẳng thức thứ hai. Hai đẳng thức đó cho em suy ra a, b, c. Làm xong em bấm tiếp.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $a\sin^2x+b|\sin x|\sin x+c\sin x=0$ với <b>mọi</b> $x\in[-1,1]$. Cần chứng minh $a=b=c=0$.</span></div>`,
            say: "Bước một. Theo định nghĩa độc lập tuyến tính ở chương ba, ta giả sử tổ hợp tuyến tính bằng không tại mọi x trong đoạn từ trừ một đến một, rồi phải chứng minh ba hệ số đều bằng không. Em nhớ giả thiết đúng với mọi x, nên ta có quyền thay bất kỳ x nào vào." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy $x\in(0,1]$, đặt $s=\sin x$. Vì $0\lt x\le1\lt\frac\pi2$ nên $s>0$ và $|\sin x|=s$. Thay vào:</span></div>$$(a+b)s^2+cs=0\qquad(1)$$`,
            say: "Bước hai. Lấy x dương không vượt quá một. Vì x nhỏ hơn pi chia hai, khoảng một phẩy năm bảy, nên sin x dương. Đặt s bằng sin x thì s dương và trị tuyệt đối của sin x bằng chính s. Thay vào: a nhân s bình phương, cộng b nhân s nhân s, cộng c nhân s, bằng không. Gộp a và b: a cộng b, nhân s bình phương, cộng c s, bằng không. Gọi đây là đẳng thức một." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay $x$ bởi $-x\in[-1,0)$: $\ \sin(-x)=-s$, $\ |\sin(-x)|=s$.<br>$\sin^2(-x)=s^2$; $\ |\sin(-x)|\sin(-x)=s\cdot(-s)=-s^2$.</span></div>`,
            say: "Bước ba. Vì đoạn từ trừ một đến một đối xứng nên trừ x cũng thuộc đoạn, ta được thay x bằng trừ x. Sin của trừ x bằng trừ s. Trị tuyệt đối của nó vẫn là s. Vậy sin bình phương của trừ x bằng s bình phương. Còn trị tuyệt đối nhân sin của trừ x bằng s nhân trừ s, bằng trừ s bình phương. Em thấy hàm thứ hai đổi dấu, đó là hàm lẻ, còn hàm thứ nhất không đổi, đó là hàm chẵn." },
          { html: R`$$(a-b)s^2-cs=0\qquad(2)$$<div class="callout">Từ $a s^2+b(-s^2)+c(-s)=0$. Hàm chẵn giữ nguyên dấu, hai hàm lẻ đổi dấu.</div>`,
            say: "Thay vào tổ hợp: a nhân s bình phương, cộng b nhân trừ s bình phương, cộng c nhân trừ s, bằng không. Gộp lại: a trừ b, nhân s bình phương, trừ c s, bằng không. Đây là đẳng thức hai. Em để ý: so với đẳng thức một, hệ số của b và c đã đổi dấu, còn hệ số của a giữ nguyên." },
          { html: R`<div class="step"><b class="n">4</b><span>Cộng (1) và (2): $\ 2as^2=0$. Vì $s>0$ nên $a=0$.</span></div>`,
            say: "Bước bốn, cộng hai đẳng thức. Hệ số b và c triệt tiêu: a cộng b, cộng a trừ b, bằng hai a. C s và trừ c s cũng triệt tiêu. Còn lại hai a nhân s bình phương bằng không. Vì s dương nên s bình phương khác không, suy ra a bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Với $a=0$, (1) thành $bs^2+cs=0$ ⇒ chia cho $s>0$: $\ bs+c=0$ với mọi $s\in(0,\sin1]$.</span></div>`,
            say: "Bước năm. Thay a bằng không vào đẳng thức một ta được b s bình phương cộng c s bằng không. Chia hai vế cho s dương: b s cộng c bằng không. Đẳng thức này đúng với mọi x trong khoảng từ không đến một, tức là với mọi giá trị s trong khoảng từ không đến sin một, mà sin một khoảng không phẩy tám bốn." },
          { html: R`<div class="step"><b class="n">6</b><span>$bs+c$ là đa thức bậc $\le1$ theo $s$ có <b>vô số nghiệm</b> (cả một khoảng) ⇒ $b=0$, $c=0$.</span></div>`,
            say: "Bước sáu. Đa thức b s cộng c, bậc không quá một theo biến s, mà bằng không tại cả một khoảng giá trị của s, tức là vô số nghiệm. Một đa thức bậc nhất khác không chỉ có tối đa một nghiệm, nên đây phải là đa thức không. Suy ra b bằng không và c bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Cách 1 — kết luận</span>$a=b=c=0$ ⇒ hệ $\{\sin^2x,|\sin x|\sin x,\sin x\}$ <b>ĐLTT</b> trên $[-1,1]$. ≈ 4 phút.</div>`,
            say: "Vậy a, b, c đều bằng không, hệ độc lập tuyến tính trên đoạn từ trừ một đến một. Cách một mất khoảng bốn phút. Hai ý tưởng cốt lõi: thay x bằng trừ x để tách phần chẵn khỏi phần lẻ, rồi dùng đa thức có vô số nghiệm. Đây là cách gọn nhất để trình bày chứng minh." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ba điểm, định thức giá trị", title: "Hệ thuần nhất ba ẩn, ma trận hệ số cấp ba (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn $x=\alpha,\,-\alpha,\,\beta$ với $0\lt\alpha\neq\beta\le1$. Viết hệ 3 phương trình theo $a,b,c$ (đặt $s=\sin\alpha$, $t=\sin\beta$) và tính định thức hệ số.</div>`,
            say: "Cách hai, chọn ba điểm. Em hãy dừng video và thử làm theo cách này trước. Chọn ba giá trị x là anpha, trừ anpha, và bêta, với anpha và bêta là hai số khác nhau trong khoảng từ không đến một. Thay vào tổ hợp tuyến tính, ta được hệ ba phương trình thuần nhất theo a, b, c. Tính định thức ma trận hệ số, nếu khác không thì chỉ có nghiệm không. Làm xong em bấm tiếp.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>Ý tưởng: tổ hợp $=0$ <b>với mọi</b> $x$ ⇒ đúng tại 3 điểm cụ thể. Nếu hệ 3 phương trình chỉ có nghiệm $0$ thì xong.</span></div>`,
            say: "Bước một, ý tưởng. Giả thiết tổ hợp bằng không với mọi x, nên nó cũng đúng tại ba điểm cụ thể mà em chọn. Ba điểm cho ba phương trình, ba ẩn a, b, c. Nếu hệ thuần nhất ba phương trình ba ẩn chỉ có nghiệm không thì a, b, c bằng không, và ta chứng minh xong. Điều kiện để chỉ có nghiệm không là định thức ma trận hệ số khác không." },
          { html: R`<div class="step"><b class="n">2</b><span>Đặt $s=\sin\alpha>0$, $t=\sin\beta>0$, $s\neq t$.<br>$x=\alpha$: $\ s^2a+s^2b+s\,c=0$<br>$x=-\alpha$: $\ s^2a-s^2b-s\,c=0$</span></div>`,
            say: "Bước hai. Với x bằng anpha: sin bình phương là s bình phương, trị tuyệt đối sin nhân sin cũng là s bình phương, sin là s. Phương trình thứ nhất: s bình phương nhân a, cộng s bình phương nhân b, cộng s nhân c, bằng không. Với x bằng trừ anpha: sin bình phương vẫn là s bình phương, hai hàm kia đổi dấu. Phương trình thứ hai: s bình phương a, trừ s bình phương b, trừ s c, bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$x=\beta$: $\ t^2a+t^2b+t\,c=0$. Ma trận hệ số:</span></div>$$M=\begin{pmatrix}s^2&s^2&s\\s^2&-s^2&-s\\t^2&t^2&t\end{pmatrix}$$`,
            say: "Bước ba. Với x bằng bêta, phương trình thứ ba giống phương trình thứ nhất nhưng thay s bằng t: t bình phương a, cộng t bình phương b, cộng t c, bằng không. Ma trận hệ số có dòng một là s bình phương, s bình phương, s. Dòng hai là s bình phương, trừ s bình phương, trừ s. Dòng ba là t bình phương, t bình phương, t." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_1\to D_1+D_2$ (không đổi định thức): dòng 1 mới $=(2s^2,\,0,\,0)$.</span></div>$$\det M=\begin{vmatrix}2s^2&0&0\\s^2&-s^2&-s\\t^2&t^2&t\end{vmatrix}$$`,
            say: "Bước bốn, tính định thức thông minh. Cộng dòng hai vào dòng một: phép biến đổi này không làm đổi định thức. Dòng một mới là s bình phương cộng s bình phương, bằng hai s bình phương. Rồi s bình phương trừ s bình phương bằng không. Rồi s cộng trừ s bằng không. Vậy dòng một mới là hai s bình phương, không, không. Hai số không ở dòng một giúp khai triển rất gọn." },
          { html: R`$$\det M=2s^2\begin{vmatrix}-s^2&-s\\t^2&t\end{vmatrix}=2s^2\big(-s^2t+st^2\big)$$`,
            say: "Bước năm, khai triển theo dòng một, chỉ còn một số hạng, mang dấu cộng. Hai s bình phương nhân định thức cấp hai gồm trừ s bình phương, trừ s ở dòng trên, và t bình phương, t ở dòng dưới. Định thức này bằng trừ s bình phương nhân t, trừ trừ s nhân t bình phương, tức trừ s bình phương t, cộng s t bình phương." },
          { html: R`$$\det M=2s^2\cdot st\,(t-s)=-2s^3t\,(s-t)$$`,
            say: "Bước sáu, đưa nhân tử chung ra. Trong ngoặc, s t là nhân tử chung, còn lại t trừ s. Hai s bình phương nhân s t là hai s lập phương t. Vậy định thức bằng hai s lập phương t nhân t trừ s, cũng bằng trừ hai s lập phương t nhân s trừ t. Em có thể thử lại bằng cách thay hai số cụ thể vào, như ở bước sau." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận tổng quát</span>$s>0$, $t>0$, $s\neq t$ (vì $\sin$ đồng biến trên $[-1,1]\subset(-\tfrac\pi2,\tfrac\pi2)$) ⇒ $\det M\neq0$ ⇒ chỉ có nghiệm $a=b=c=0$ ⇒ ĐLTT.</div>`,
            say: "Kết luận tổng quát. S dương, t dương, và s khác t, vì hàm sin đồng biến trên đoạn từ trừ một đến một, đoạn này nằm trong khoảng từ trừ pi chia hai đến pi chia hai, nên hai giá trị khác nhau của x cho hai giá trị khác nhau của sin. Mọi thừa số của định thức đều khác không, nên định thức khác không. Hệ chỉ có nghiệm không, vậy hệ hàm độc lập tuyến tính." },
          { html: R`<div class="step"><b class="n">7</b><span>Ví dụ số: $\alpha=\frac\pi6$, $\beta=\frac\pi4$ (cả hai $\le1$: $\frac\pi4\approx0{,}785$). $\ s=\frac12$, $t=\frac{\sqrt2}2$.</span></div>$$M=\begin{pmatrix}\frac14&\frac14&\frac12\\\frac14&-\frac14&-\frac12\\\frac12&\frac12&\frac{\sqrt2}2\end{pmatrix}$$`,
            say: "Bước bảy, một ví dụ số để chắc ăn. Chọn anpha bằng pi chia sáu, khoảng không phẩy năm hai bốn, và bêta bằng pi chia bốn, khoảng không phẩy bảy tám năm. Cả hai đều nhỏ hơn một, nên thuộc miền. Sin pi chia sáu bằng một nửa, sin pi chia bốn bằng căn hai chia hai. Ma trận hệ số: dòng một là một phần tư, một phần tư, một nửa; dòng hai là một phần tư, trừ một phần tư, trừ một nửa; dòng ba là một nửa, một nửa, căn hai chia hai." },
          { html: R`$$\det M=-2\cdot\tfrac18\cdot\tfrac{\sqrt2}2\Big(\tfrac12-\tfrac{\sqrt2}2\Big)=\frac{2-\sqrt2}{16}\neq0$$`,
            say: "Thay vào công thức: trừ hai nhân một phần tám, nhân căn hai chia hai, nhân một nửa trừ căn hai chia hai. Trừ hai nhân một phần tám bằng trừ một phần tư. Nhân căn hai chia hai được trừ căn hai chia tám. Nhân một trừ căn hai, chia hai, ta được trừ căn hai nhân một trừ căn hai, chia mười sáu. Khai triển: trừ căn hai cộng hai, chia mười sáu, bằng hai trừ căn hai, chia mười sáu, xấp xỉ không phẩy không ba bảy, khác không." },
          { html: R`<div class="box sum"><span class="lbl">Cách 2 — kết luận</span>$\det M=\dfrac{2-\sqrt2}{16}\neq0$ ⇒ $a=b=c=0$ ⇒ hệ ĐLTT. ≈ 5 phút.</div>`,
            say: "Vậy với ba điểm pi chia sáu, trừ pi chia sáu và pi chia bốn, định thức khác không, hệ chỉ có nghiệm không, và hệ độc lập tuyến tính. Cách hai mất khoảng năm phút, dài hơn cách một vì phải tính định thức có tham số, nhưng có ưu điểm: em không cần nhìn ra tính đối xứng, chỉ cần chọn ba điểm rồi tính." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Vì sao Wronskian bằng 0, và vì sao không mâu thuẫn", title: "Giải thích phần “không mâu thuẫn” (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>(i) Với $x\neq0$: so sánh $|\sin x|\sin x$ với $\sin^2x$ trên $(0,1]$ và trên $[-1,0)$. Từ đó nói gì về hai cột đầu của $W$? (ii) Phát biểu vì sao không mâu thuẫn với định lý mục 4.6.</div>`,
            say: "Cách ba, giải thích. Em hãy dừng video và thử làm theo cách này trước. Câu một: với x khác không, so sánh trị tuyệt đối sin x nhân sin x với sin bình phương x, trên khoảng dương và trên khoảng âm, rồi suy ra điều gì về hai cột đầu của ma trận Wronskian. Câu hai: dựa vào logic mệnh đề, giải thích vì sao không mâu thuẫn với định lý của giáo trình. Làm xong em bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Trên $(0,1]$: $\sin x>0$ ⇒ $|\sin x|=\sin x$ ⇒ $f_2=|\sin x|\sin x=\sin^2x=f_1$.</span></div>`,
            say: "Bước một. Trên nửa khoảng từ không đến một, không lấy không, sin x dương nên trị tuyệt đối của sin x chính là sin x. Vậy hàm thứ hai bằng sin x nhân sin x, bằng sin bình phương x, tức là bằng hàm thứ nhất. Hai hàm trùng nhau trên cả khoảng này." },
          { html: R`<div class="step"><b class="n">2</b><span>Trên $[-1,0)$: $\sin x\lt0$ ⇒ $|\sin x|=-\sin x$ ⇒ $f_2=-\sin^2x=-f_1$.</span></div>`,
            say: "Bước hai. Trên đoạn từ trừ một đến không, không lấy không, sin x âm nên trị tuyệt đối sin x bằng trừ sin x. Vậy hàm thứ hai bằng trừ sin bình phương x, tức là đối của hàm thứ nhất. Hai hàm đối nhau trên khoảng này." },
          { html: R`<div class="step"><b class="n">3</b><span>Trên mỗi khoảng đó $f_2=\pm f_1$ ⇒ $f_2'=\pm f_1'$, $f_2''=\pm f_1''$ ⇒ cột 2 của $W$ $=\pm$ cột 1 ⇒ $\det W=0$ với mọi $x\neq0$.</span></div>`,
            say: "Bước ba. Hai hàm bằng nhau, hoặc đối nhau, trên cả một khoảng mở, nên đạo hàm cấp một và cấp hai cũng bằng nhau, hoặc đối nhau. Vậy cột hai của ma trận Wronskian bằng cột một hoặc bằng trừ cột một. Ma trận có hai cột tỉ lệ nên định thức bằng không, với mọi x khác không. Đó là lý do Wronskian bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Còn $x=0$?</span>$f_2'(x)=2|\sin x|\cos x$ liên tục, $f_2'(0)=0$. Nhưng $f_2''(x)\to2$ khi $x\to0^+$ và $\to-2$ khi $x\to0^-$ ⇒ <b>không tồn tại $f_2''(0)$</b> ⇒ $W(0)$ không xác định.</div>`,
            say: "Còn điểm x bằng không thì sao? Đạo hàm cấp một của hàm thứ hai bằng hai nhân trị tuyệt đối sin x nhân cô sin x, liên tục và bằng không tại không. Nhưng đạo hàm cấp hai tiến về hai khi x tiến về không từ bên phải, và tiến về trừ hai khi x tiến về không từ bên trái. Hai giới hạn khác nhau nên đạo hàm cấp hai không tồn tại tại không, và ma trận Wronskian không xác định ở đó. Vậy ta chỉ nói Wronskian bằng không tại mọi x khác không." },
          { html: R`<div class="box def"><span class="lbl">Vì sao không mâu thuẫn — logic</span>Định lý: <b>$P\Rightarrow Q$</b>, với $P$: “có $x_0$: $\det W(x_0)\neq0$”, $Q$: “ĐLTT”.<br>Ở đây $P$ <b>sai</b> ($W=0$), $Q$ <b>đúng</b>. Mệnh đề $P\Rightarrow Q$ vẫn đúng. Điều mâu thuẫn chỉ xảy ra khi $P$ đúng mà $Q$ sai.</div>`,
            say: "Bước bốn, phần quan trọng nhất: vì sao không mâu thuẫn. Định lý nói P kéo theo Q, với P là có một điểm mà Wronskian khác không, Q là hệ độc lập tuyến tính. Trong bài này P sai, vì Wronskian bằng không ở mọi nơi nó xác định, còn Q đúng, vì ta vừa chứng minh hệ độc lập. Mệnh đề P kéo theo Q vẫn đúng, vì mâu thuẫn chỉ xảy ra khi P đúng mà Q sai." },
          { html: R`<div class="box sum"><span class="lbl">Ví dụ đời thường cho logic</span>“Nếu $n=4$ thì $n$ chẵn.” Với $n=2$: “$n=4$” sai, “$n$ chẵn” đúng — định lý không bị vi phạm. Giống thế: Wronskian $\neq0$ là điều kiện <b>đủ</b>, không phải điều kiện <b>cần</b> để ĐLTT.</div>`,
            say: "Một ví dụ quen thuộc cho logic này. Mệnh đề: nếu n bằng bốn thì n là số chẵn. Lấy n bằng hai: n bằng bốn là sai, nhưng n chẵn là đúng, mệnh đề không bị vi phạm, chỉ là điều kiện n bằng bốn chưa phải điều kiện cần. Giống như vậy, Wronskian khác không là điều kiện đủ để hệ độc lập, nhưng không phải điều kiện cần: có hệ độc lập mà Wronskian vẫn bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Trực giác: cục bộ và toàn cục</span>Trên $[0,1]$: $f_1-f_2=0$ ⇒ hệ <b>phụ thuộc</b> trên $[0,1]$.<br>Trên $[-1,1]$: $f_1\neq f_2$ khi $x\lt0$ ⇒ hệ <b>ĐLTT</b>.<br>Wronskian chỉ nhìn “quanh một điểm”, ĐLTT phải xét trên <b>cả miền</b>.</div>`,
            say: "Bước cuối, trực giác. Nếu chỉ xét đoạn từ không đến một, hai hàm đầu bằng nhau, nên hệ phụ thuộc: một nhân f một trừ một nhân f hai cộng không nhân f ba bằng không. Nhưng trên cả đoạn từ trừ một đến một, hai hàm khác nhau ở nửa âm, nên hệ lại độc lập. Wronskian chỉ nhìn các hàm quanh từng điểm, nên thấy hai hàm lúc bằng nhau lúc đối nhau, còn độc lập tuyến tính phải xét trên toàn miền." },
          { html: R`<div class="callout">Ghi chú: Wronskian bằng $0$ trở thành điều kiện <b>cần</b> (⇒ phụ thuộc) khi các hàm là nghiệm của cùng một phương trình vi phân tuyến tính — kiến thức học phần sau, không thuộc bài này.</div>`,
            say: "Một ghi chú cho em tò mò. Wronskian bằng không sẽ suy ra được hệ phụ thuộc, nếu các hàm là nghiệm của cùng một phương trình vi phân tuyến tính. Đó là kiến thức của học phần sau. Ở bài này các hàm không phải nghiệm của một phương trình như vậy nên điều đó không áp dụng, và đó là lý do ví dụ này được đưa vào giáo trình." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Thay $x,-x$</td><td>Ch. III, chẵn lẻ</td><td>≈ 4 phút</td><td>Thấy hàm chẵn/lẻ</td></tr><tr><td>2. Ba điểm</td><td>Ch. II, V §4.1</td><td>≈ 5 phút</td><td>Không thấy đối xứng</td></tr><tr><td>3. Vì sao $W=0$, logic</td><td>Ch. V §4.6</td><td>≈ 4 phút</td><td>Trả lời “mâu thuẫn không?”</td></tr></table>`,
            say: "Bảng so sánh. Cách một, thay x và trừ x, khoảng bốn phút, dùng khi em thấy hàm chẵn hàm lẻ. Cách hai, ba điểm, khoảng năm phút, dùng khi em không thấy tính đối xứng, chỉ cần chọn điểm rồi tính. Cách ba, giải thích Wronskian và logic, khoảng bốn phút, dùng để trả lời câu hỏi có mâu thuẫn không, và đây là cách em không thể bỏ qua." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Trình bày <b>Cách 3</b> (giải thích logic) + <b>Cách 1</b> (chứng minh ĐLTT, gọn nhất). Cách 2 làm khi không thấy tính đối xứng, hoặc để kiểm.</div>`,
            say: "Cho bài này, thầy khuyên trình bày hai cách. Cách ba để trả lời phần có mâu thuẫn không, vì đề hỏi thẳng câu này. Cách một để chứng minh hệ độc lập, vì nó gọn nhất. Đề có hai nửa nên bài làm tốt phải có đủ cả hai nửa: chứng minh độc lập, và giải thích không mâu thuẫn. Cách hai em để dành khi không thấy tính đối xứng, hoặc dùng để kiểm." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Câu hỏi “có mâu thuẫn không?” ⇒ xác định <b>$P\Rightarrow Q$</b>, chỉ rõ $P$ sai, $Q$ đúng.<br>② Hàm có $|\cdot|$ ⇒ tách theo dấu, thử $x\leftrightarrow-x$.<br>③ ĐLTT ⇒ giả sử tổ hợp $=0$ với mọi $x$, suy ra hệ số $=0$.</div>`,
            say: "Quy tắc chung. Một: gặp câu hỏi có mâu thuẫn không, hãy viết định lý dưới dạng P kéo theo Q, chỉ rõ P sai, Q đúng, nên không mâu thuẫn. Hai: hàm có trị tuyệt đối thì tách theo dấu của biểu thức trong dấu giá trị tuyệt đối, và thử thay x bằng trừ x. Ba: muốn chứng minh độc lập tuyến tính thì giả sử tổ hợp bằng không với mọi x rồi suy ra các hệ số bằng không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh: chẵn – lẻ</span>$f_1=\sin^2x$ <b>chẵn</b>; $f_2=|\sin x|\sin x$ và $f_3=\sin x$ <b>lẻ</b>. Tổ hợp $=0$ ⇒ phần chẵn $af_1=0$ ⇒ $a=0$ ngay; phần lẻ $bf_2+cf_3=0$ cho $b=c=0$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Hàm thứ nhất là hàm chẵn, hai hàm còn lại là hàm lẻ. Một hàm bằng không với mọi x thì phần chẵn và phần lẻ của nó đều bằng không. Phần chẵn chỉ là a nhân hàm thứ nhất, suy ra a bằng không ngay. Phần lẻ còn lại là b nhân hàm hai, cộng c nhân hàm ba, bằng không, và dẫn tới b, c bằng không như bước năm và sáu của cách một." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: một điểm cụ thể</span>Với $a=b=c=0$ thì đúng. Thử “phản ví dụ” $(a,b,c)=(0,1,-1)$ tại $x=\frac\pi6$: $0+\frac14-\frac12\neq0$ ⇒ không là nghiệm, đúng kỳ vọng. Một hệ số khác không bất kỳ đều bị loại ở <b>một</b> điểm nào đó.</div>`,
            say: "Mẹo thứ hai, thử lại mười giây. Lấy thử một bộ hệ số khác không, ví dụ a bằng không, b bằng một, c bằng trừ một, thay x bằng pi chia sáu: không cộng một phần tư trừ một nửa, bằng trừ một phần tư, khác không. Vậy bộ này không là nghiệm, đúng như kết luận. Đây là cách để em cảm nhận vì sao hệ độc lập: mọi bộ hệ số khác không đều bị một điểm nào đó loại bỏ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — kết luận sai chiều</span>“$\det W=0$ ⇒ phụ thuộc” là <b>sai</b>. Chỉ có “$\det W\neq0$ tại một điểm ⇒ ĐLTT”.<br>Mẫu câu chốt: <b>“Wronskian khác 0 là điều kiện đủ, không phải điều kiện cần.”</b></div>`,
            say: "Bẫy thứ nhất, và là bẫy lớn nhất của bài: kết luận sai chiều. Nói định thức Wronskian bằng không thì hệ phụ thuộc là sai. Chỉ có một chiều: khác không tại một điểm thì độc lập. Em hãy thuộc câu chốt: Wronskian khác không là điều kiện đủ, không phải điều kiện cần. Viết câu này vào bài thi là có điểm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — miền và điểm 0</span>• Hệ phụ thuộc trên $[0,1]$ vẫn có thể ĐLTT trên $[-1,1]$ — ĐLTT phải xét trên <b>cả</b> miền.<br>• $x=0$ không cho thông tin ($0=0$) và $W(0)$ không xác định.<br>• $x$ tính bằng <b>radian</b>: $1\lt\frac\pi2$.</div>`,
            say: "Bẫy thứ hai gồm ba ý nhỏ. Một: một hệ có thể phụ thuộc trên khoảng con nhưng độc lập trên cả miền, nên đừng xét một nửa đoạn rồi kết luận. Hai: thay x bằng không vào tổ hợp chỉ cho không bằng không, vô ích, và Wronskian cũng không xác định tại không. Ba: x tính bằng radian, một radian nhỏ hơn pi chia hai nên sin dương trên khoảng từ không đến một. Nếu em hiểu nhầm x là độ thì sai hết." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài lt2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Hệ $\{\sin^2x,|\sin x|\sin x,\sin x\}$ <b>ĐLTT</b> trên $[-1,1]$; $\det W=0$ với mọi $x\neq0$. <b>Không mâu thuẫn</b>: Wronskian $\neq0$ chỉ là điều kiện <b>đủ</b>.</div><div class="callout">Cách 1: $a=0$, $b=c=0$ · Cách 2: $\det=\frac{2-\sqrt2}{16}\neq0$ · Cách 3: $P$ sai, $Q$ đúng.</div>`,
            say: "Tóm tắt bài lt hai. Hệ ba hàm độc lập tuyến tính trên đoạn từ trừ một đến một, dù Wronskian bằng không tại mọi x khác không. Không có mâu thuẫn vì Wronskian khác không chỉ là điều kiện đủ. Cách một cho a bằng không rồi b, c bằng không. Cách hai cho định thức hai trừ căn hai, chia mười sáu, khác không. Cách ba chỉ ra mệnh đề P sai, mệnh đề Q đúng, nên định lý vẫn đúng." },
          { html: R`<div class="callout">🎯 Đề thi: viết <b>ba ý</b>: (1) chứng minh ĐLTT (thay $x$ và $-x$); (2) $W=0$ vì hai cột đầu bằng nhau/đối nhau; (3) “Wronskian $\neq0$ là điều kiện <b>đủ</b>, mệnh đề đảo không khẳng định ⇒ không mâu thuẫn”. Nhớ: ĐLTT xét trên <b>cả miền</b>.</div>`,
            say: "Chiến lược thi. Bài này cần ba ý trong bài làm. Ý một: chứng minh độc lập tuyến tính bằng cách thay x và trừ x. Ý hai: Wronskian bằng không vì hai cột đầu bằng nhau hoặc đối nhau. Ý ba: câu chốt Wronskian khác không là điều kiện đủ, mệnh đề đảo không được khẳng định, nên không mâu thuẫn. Và nhớ độc lập tuyến tính được xét trên cả miền. Đây là video cuối của nhóm dạng mười bốn. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
