/* Video giải bài — Chương 3, e3: Bài 3 — Giáo trình (không gian con của Mat_K(m,n)) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e3"] = {
    id: "g-e3", title: "Bài 3 — không gian con của không gian ma trận: phần tử a11 bằng 0 và hệ số nguyên", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 3 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $Mat_K(m,n)$, tập nào là không gian con?<br>a) $W_1=\{A=(a_{ij}):\ a_{11}=0\}$.<br>b) $W_2=\{A=(a_{ij}):\ \text{mọi }a_{ij}\in\mathbb Z\}$.</div>`,
            say: "Chào em. Đây là video của bài ba chương ba. Trong không gian các ma trận m dòng n cột với hệ số trong K, hỏi tập nào là không gian con. Ý a: tập W một gồm các ma trận có phần tử dòng một cột một bằng không. Ý b: tập W hai gồm các ma trận mà mọi phần tử đều là số nguyên." },
          { html: R`<div class="chips"><span class="chip c1">a) điều kiện <b>tuyến tính thuần nhất</b> trên một phần tử</span><span class="chip c2">b) điều kiện “$\in\mathbb Z$” — không bền</span><span class="chip c3">$K=\mathbb R$ hoặc $\mathbb C$</span></div>`,
            say: "Thầy gạch chân ba điều. Ý a, điều kiện là một phương trình tuyến tính thuần nhất trên một phần tử. Ý b, điều kiện thuộc tập số nguyên, đây là loại điều kiện không bền khi nhân số. Và K ở đây là trường số thực hoặc trường số phức, điều này quan trọng, vì nó cho phép ta dùng số một phần tử hai ở ý b." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 2: kiểm tra không gian con</span><span class="chip c2">a) dự đoán LÀ</span><span class="chip c3">b) dự đoán KHÔNG (nhân với $\frac12$)</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng hai, kiểm tra không gian con, nên quy trình ba câu hỏi áp dụng được: O có thuộc không, điều kiện có tuyến tính thuần nhất không, và nếu không thì tìm phản ví dụ. Ý a điều kiện tuyến tính thuần nhất, dự đoán là không gian con. Ý b điều kiện thuộc số nguyên, thường hỏng khi nhân với một phần hai, dự đoán là không phải." },
          { html: R`<div class="chips"><span class="chip c1">a1: tiêu chuẩn — Ch. III §1.2, Ch. II §2.1–2.2</span><span class="chip c2">a2: Ker của phiếm hàm — Ch. IV §1.3</span><span class="chip c3">a3: $W_1=L(E_{ij})$ — Ch. III §1.3</span><span class="chip c4">b4: phản ví dụ nhân số</span></div>`,
            say: "Có bốn cách. Ý a có ba cách. Cách một: tiêu chuẩn alpha A cộng beta B, dùng phép toán ma trận của chương hai. Cách hai: nhận ra W một là hạt nhân của phiếm hàm A đến a một một, chương bốn, chỉ dùng nếu đã học chương bốn. Cách ba: W một là không gian sinh bởi các ma trận đơn vị E i j, chương ba mục một chấm ba. Ý b có cách bốn: phản ví dụ nhân số." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh: tiêu chuẩn, phép toán ma trận, E_ij, Ker", scenes: [
        { title: "Bốn mẩu lý thuyết", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — Tiêu chuẩn</span>$W\neq\varnothing$ là không gian con $\iff$ $\alpha x+\beta y\in W$ với mọi $x,y\in W$, $\alpha,\beta\in K$. Hệ quả: $O\in W$.</div>`,
            say: "Lý thuyết cần dùng. Thứ nhất, chương ba mục một chấm hai. Tập con W khác trống là không gian con khi và chỉ khi alpha x cộng beta y thuộc W với mọi x, y thuộc W và mọi alpha, beta thuộc K. Hệ quả là mọi không gian con chứa vector O. Trong không gian ma trận, vector O là ma trận không, mọi phần tử bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.1–2.2 — Phép toán ma trận</span>Cộng và nhân số <b>theo từng phần tử</b>: $$(\alpha A+\beta B)_{ij}=\alpha a_{ij}+\beta b_{ij}.$$</div>`,
            say: "Thứ hai, chương hai mục hai chấm một và hai chấm hai, phép toán của ma trận. Cộng hai ma trận và nhân ma trận với một số đều thực hiện theo từng phần tử. Phần tử dòng i cột j của alpha A cộng beta B bằng alpha a i j cộng beta b i j. Đây là công cụ chính của ý a cách một, và là lý do ý b nhân với một phần hai sẽ ra phần tử một phần hai." },
          { html: R`<div class="box thm"><span class="lbl">Ma trận đơn vị $E_{ij}$ và không gian sinh (Ch. III §1.3)</span>$E_{ij}$: phần tử $(i,j)$ bằng $1$, còn lại $0$. Mọi $A=\sum a_{ij}E_{ij}$. $L(S)$ là không gian con nhỏ nhất chứa $S$ — luôn là không gian con.</div>`,
            say: "Thứ ba, chương ba mục một chấm ba. Ma trận E i j có phần tử dòng i cột j bằng một, mọi phần tử còn lại bằng không. Mọi ma trận A viết được là tổng của a i j nhân E i j. Không gian sinh bởi một tập các vector, là tập mọi tổ hợp tuyến tính của chúng, luôn là một không gian con. Ta dùng điều này ở cách ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3, §3.1 — Ker <i>(nếu đã học Chương IV)</i></span>Ánh xạ tuyến tính $\varphi$ ⇒ $\operatorname{Ker}\varphi$ là không gian con. Nếu $\varphi\neq0$ trên $V$ hữu hạn chiều và đích là $K$: $\dim\operatorname{Ker}\varphi=\dim V-1$.</div>`,
            say: "Thứ tư, nếu em đã học chương bốn: hạt nhân của một ánh xạ tuyến tính luôn là không gian con. Và nếu phiếm hàm khác không, tức ánh xạ tuyến tính đi vào K, thì số chiều của hạt nhân bằng số chiều của không gian trừ một, theo định lý số chiều ở mục ba chấm một. Em chưa học chương bốn thì bỏ qua mẩu này và cách hai." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: tiêu chuẩn alpha A + beta B", title: "Xét phần tử (1,1) của tổ hợp (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Lấy $A,B\in W_1$, $\alpha,\beta\in K$. Viết phần tử $(1,1)$ của $\alpha A+\beta B$ rồi thay $a_{11}=b_{11}=0$.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Lấy hai ma trận A, B thuộc W một và hai số alpha, beta thuộc K. Viết phần tử dòng một cột một của alpha A cộng beta B theo phép toán của ma trận, rồi dùng giả thiết a một một và b một một bằng không để kết luận. Nhớ kiểm ma trận O. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$O$ có phần tử $(1,1)$ bằng $0$ ⇒ $O\in W_1$, $W_1\neq\varnothing$</span></div>`,
            say: "Bước một, kiểm tập khác trống. Ma trận O có mọi phần tử bằng không, kể cả phần tử dòng một cột một. Vậy O thuộc W một, tập W một khác trống, và điều kiện cần của không gian con đã thỏa." },
          { html: R`<div class="step"><b class="n">2</b><span>$A,B\in W_1$: $a_{11}=0$, $b_{11}=0$. Lấy $\alpha,\beta\in K$.</span></div>`,
            say: "Bước hai, lấy hai ma trận bất kỳ A, B thuộc W một, nghĩa là a một một bằng không và b một một bằng không. Lấy hai số bất kỳ alpha, beta thuộc K. Ta cần chứng minh alpha A cộng beta B cũng thuộc W một, tức là có phần tử dòng một cột một bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$(\alpha A+\beta B)_{11}=\alpha a_{11}+\beta b_{11}$ <i>(phép toán theo từng phần tử)</i></span></div>`,
            say: "Bước ba, tính phần tử cần xét. Theo chương hai, phần tử dòng một cột một của alpha A cộng beta B bằng alpha nhân a một một cộng beta nhân b một một. Phép toán của ma trận làm việc độc lập ở từng vị trí, nên các phần tử khác không ảnh hưởng đến vị trí này." },
          { html: R`<div class="step"><b class="n">4</b><span>$=\alpha\cdot0+\beta\cdot0=0$</span></div><div class="box sum"><span class="lbl">Kết luận ý a</span>$\alpha A+\beta B\in W_1$ ⇒ $W_1$ <b>là</b> không gian con. Cách 1 ≈ 1 phút.</div>`,
            say: "Bước bốn, thay giả thiết: alpha nhân không cộng beta nhân không bằng không. Vậy alpha A cộng beta B thuộc W một, và theo tiêu chuẩn W một là không gian con của Mat K m n. Cách một mất khoảng một phút, hai dòng chính." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: Ker của phiếm hàm (nếu đã học Chương IV)", title: "W1 = Ker φ với φ(A) = a11; còn cho dim = mn − 1 (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Đặt $\varphi(A)=a_{11}$. Kiểm $\varphi:Mat_K(m,n)\to K$ tuyến tính, nói $W_1$ là gì của $\varphi$ và suy ra số chiều.</div>`,
            say: "Ý a, cách hai, nếu em đã học chương bốn. Em hãy dừng video và thử làm theo cách này trước. Định nghĩa ánh xạ phi biến ma trận A thành phần tử a một một. Kiểm phi tuyến tính, nói W một liên hệ thế nào với phi, và thử suy ra số chiều của W một. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\varphi(\alpha A+\beta B)=\alpha a_{11}+\beta b_{11}=\alpha\varphi(A)+\beta\varphi(B)$ ⇒ $\varphi$ tuyến tính</span></div>`,
            say: "Bước một. Phi của alpha A cộng beta B là phần tử dòng một cột một của ma trận này, bằng alpha a một một cộng beta b một một, cũng là alpha phi A cộng beta phi B. Vậy phi là ánh xạ tuyến tính từ không gian ma trận vào K. Phép tính này chính là phép tính của cách một." },
          { html: R`<div class="step"><b class="n">2</b><span>$W_1=\{A:\varphi(A)=0\}=\operatorname{Ker}\varphi$ ⇒ không gian con (Ch. IV §1.3)</span></div>`,
            say: "Bước hai. W một gồm các ma trận A có phi A bằng không, đó chính là hạt nhân của phi. Hạt nhân của ánh xạ tuyến tính là không gian con, theo chương bốn mục một chấm ba. Vậy W một là không gian con." },
          { html: R`<div class="step"><b class="n">3</b><span>$\varphi(E_{11})=1\neq0$ ⇒ $\varphi\neq0$ ⇒ $\dim W_1=mn-1$ (Ch. IV §3.1)</span></div><div class="callout">Cách 2 ≈ 30 giây — và cho thêm số chiều.</div>`,
            say: "Bước ba, số chiều. Phi của E một một bằng một, khác không, nên phi khác không. Không gian Mat K m n có số chiều m nhân n, và hạt nhân của một phiếm hàm khác không có số chiều thấp hơn một. Vậy số chiều của W một bằng m n trừ một. Cách hai mất khoảng ba mươi giây và còn cho thêm số chiều." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: không gian sinh L(E_ij)", title: "W1 = L(E_ij : (i,j) ≠ (1,1)) (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Thử $m=n=2$: viết ma trận có $a_{11}=0$ dưới dạng tổ hợp của $E_{12},E_{21},E_{22}$. Rồi chứng minh $W_1=L(E_{ij}:(i,j)\neq(1,1))$ tổng quát.</div>`,
            say: "Ý a, cách ba, không gian sinh. Em hãy dừng video và thử làm theo cách này trước. Thử với m bằng n bằng hai: viết ma trận có a một một bằng không dưới dạng tổ hợp của E một hai, E hai một và E hai hai. Sau đó chứng minh hai chiều bao hàm để kết luận W một bằng không gian sinh của các E i j, với i j khác một một. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$m=n=2$: $\begin{pmatrix}0&b\\c&d\end{pmatrix}=b\,E_{12}+c\,E_{21}+d\,E_{22}$</span></div>`,
            say: "Bước một, ví dụ nhỏ. Ma trận hai nhân hai có phần tử đầu bằng không, các phần tử còn lại là b, c, d. Nó bằng b nhân E một hai, cộng c nhân E hai một, cộng d nhân E hai hai. Chỉ có ba ma trận đơn vị, thiếu E một một. Đó là gợi ý cho trường hợp tổng quát." },
          { html: R`<div class="step"><b class="n">2</b><span>$A\in W_1$ ⇒ $A=\sum_{(i,j)\neq(1,1)}a_{ij}E_{ij}$ (vì $a_{11}=0$) ⇒ $A\in L(\dots)$</span></div>`,
            say: "Bước hai, chiều thứ nhất. Mọi ma trận A viết được là tổng của a i j nhân E i j. Nếu A thuộc W một thì a một một bằng không, nên số hạng a một một nhân E một một biến mất, còn tổng trên các cặp i j khác một một. Vậy A thuộc không gian sinh bởi các E i j với i j khác một một." },
          { html: R`<div class="step"><b class="n">3</b><span>Mỗi $E_{ij}$, $(i,j)\neq(1,1)$ có phần tử $(1,1)$ bằng $0$ ⇒ mọi tổ hợp của chúng cũng có $(1,1)=0$ ⇒ $\in W_1$</span></div>`,
            say: "Bước ba, chiều ngược lại. Mỗi ma trận E i j với i j khác một một có phần tử dòng một cột một bằng không. Phép toán theo từng phần tử, nên mọi tổ hợp tuyến tính của chúng cũng có phần tử dòng một cột một bằng không, tức thuộc W một. Hai chiều bao hàm xong, W một bằng không gian sinh đó." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý a</span>$W_1=L(E_{ij}:(i,j)\neq(1,1))$ ⇒ <b>là</b> không gian con (Ch. III §1.3). Các $E_{ij}$ này còn ĐLTT ⇒ $\dim W_1=mn-1$. Cách 3 ≈ 1 phút.</div>`,
            say: "Kết luận: W một là không gian sinh bởi các E i j, nên là không gian con theo mục một chấm ba. Các E i j này còn độc lập tuyến tính, nên là cơ sở, và có m n trừ một ma trận, nên số chiều bằng m n trừ một, khớp với cách hai. Cách ba mất khoảng một phút và cho luôn cơ sở." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 4 ================= */
      { sec: "Ý b) — Cách 4: phản ví dụ nhân số", title: "E11 ∈ W2 nhưng (1/2)·E11 ∉ W2 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>$O\in W_2$ và $W_2$ đóng với phép cộng (tổng hai số nguyên là nguyên). Vậy chỗ hỏng ở đâu? Chọn một ma trận thuộc $W_2$ và một số $\alpha\in K$ để $\alpha A\notin W_2$.</div>`,
            say: "Ý b, cách bốn. Em hãy dừng video và thử làm theo cách này trước. Ma trận O thuộc W hai, và tổng hai ma trận nguyên vẫn là ma trận nguyên, nên W hai đóng với phép cộng. Vậy chỗ hỏng nằm ở đâu? Hãy chọn một ma trận thuộc W hai và một số alpha trong K sao cho alpha nhân ma trận ra ngoài W hai. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$E_{11}$: phần tử $(1,1)$ bằng $1\in\mathbb Z$, còn lại $0\in\mathbb Z$ ⇒ $E_{11}\in W_2$</span></div>`,
            say: "Bước một, chọn ma trận. Lấy E một một: phần tử dòng một cột một bằng một, là số nguyên, các phần tử còn lại bằng không, cũng là số nguyên. Vậy E một một thuộc W hai. Ma trận này đơn giản, và em có thể chọn bất kỳ ma trận nguyên khác không nào." },
          { html: R`<div class="step"><b class="n">2</b><span>$\alpha=\frac12\in K$ <i>(vì $K=\mathbb R$ hoặc $\mathbb C$)</i></span></div><div class="callout">Nếu $K$ là trường mà $\frac12\notin K$ (ví dụ $\mathbb Z_2$) thì phải xét lại — đề cho $K=\mathbb R,\mathbb C$.</div>`,
            say: "Bước hai, chọn số. Lấy alpha bằng một phần hai. Số này thuộc K, vì K là trường số thực hoặc số phức. Em nên viết rõ câu này vào bài, vì nếu K là một trường kỳ lạ không chứa một phần hai thì lập luận cần xem lại. Đề cho K là thực hoặc phức, nên không có vấn đề." },
          { html: R`<div class="step"><b class="n">3</b><span>$\frac12E_{11}$ có phần tử $(1,1)$ bằng $\frac12\notin\mathbb Z$ ⇒ $\frac12E_{11}\notin W_2$</span></div>`,
            say: "Bước ba, tính. Một phần hai nhân E một một có phần tử dòng một cột một bằng một phần hai, mà một phần hai không phải số nguyên. Vậy một phần hai E một một không thuộc W hai." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b</span>$E_{11}\in W_2$, $\alpha=\frac12\in K$ nhưng $\alpha E_{11}\notin W_2$ ⇒ $W_2$ không đóng với nhân số ⇒ <b>không</b> là không gian con.</div><div class="callout">Cách 4 ≈ 1 phút. $W_2$ chứa $O$, đóng với $+$ — chỉ hỏng ở nhân số.</div>`,
            say: "Kết luận ý b: E một một thuộc W hai, alpha bằng một phần hai thuộc K, nhưng alpha nhân E một một không thuộc W hai. Vậy W hai không đóng với phép nhân số, không phải không gian con. Em chú ý W hai chứa O và đóng với phép cộng, nó chỉ hỏng ở phép nhân với số không nguyên. Cách bốn mất khoảng một phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1 tiêu chuẩn</td><td>Ch. III §1.2, Ch. II</td><td>≈ 1 phút</td><td>🏆 mặc định</td></tr><tr><td>a2 $\operatorname{Ker}\varphi$</td><td>Ch. IV §1.3, §3.1</td><td>≈ 30 giây</td><td>đã học Ch. IV, cần dim</td></tr><tr><td>a3 $L(E_{ij})$</td><td>Ch. III §1.3</td><td>≈ 1 phút</td><td>cần cơ sở</td></tr><tr><td>b4 phản ví dụ $\frac12$</td><td>Ch. III §1.2</td><td>≈ 1 phút</td><td>🏆 điều kiện $\in\mathbb Z$</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Cách một, tiêu chuẩn, khoảng một phút, là cách mặc định. Cách hai, hạt nhân, khoảng ba mươi giây, dùng khi đã học chương bốn hoặc khi đề hỏi thêm số chiều. Cách ba, không gian sinh, khoảng một phút, dùng khi cần cơ sở. Cách bốn, phản ví dụ nhân với một phần hai, khoảng một phút, là cách cho ý b." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 1</b> (hai dòng). b) <b>Cách 4</b> (nhân với $\frac12$). Cả bài ≈ 2 phút.</div>`,
            say: "Cho bài này. Ý a, dùng cách một, hai dòng là xong. Ý b, dùng cách bốn, nhân với một phần hai. Cả bài khoảng hai phút. Nếu đề hỏi thêm cơ sở hoặc số chiều của W một, thì chuyển sang cách ba, hoặc cách hai nếu đã học chương bốn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Điều kiện <b>tuyến tính thuần nhất</b> trên các phần tử ⇒ <b>là</b>. Điều kiện “thuộc $\mathbb Z$ / $\mathbb N$ / dương” ⇒ <b>không</b>: nhân với $\frac12$ hoặc $-1$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự về ma trận. Điều kiện tuyến tính thuần nhất trên các phần tử, ví dụ một phần tử bằng không, tổng các phần tử bằng không, hai phần tử bằng nhau, thì là không gian con. Điều kiện thuộc số nguyên, số tự nhiên, hay dương thì không, và phản ví dụ là nhân với một phần hai, hoặc nhân với trừ một." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Ma trận chỉ là $mn$ số xếp bảng: điều kiện trên phần tử đúng như điều kiện trên tọa độ trong $K^{mn}$. $a_{11}=0$ giống $x_1=0$ ⇒ là. “$\in\mathbb Z$” ⇒ nhân $\frac12$.</div>`,
            say: "Mẹo nhìn nhanh. Một ma trận m nhân n chỉ là m n số xếp thành bảng, nên điều kiện trên các phần tử giống hệt điều kiện trên tọa độ trong K mũ m n. Điều kiện a một một bằng không giống điều kiện x một bằng không, rõ ràng là không gian con. Điều kiện thuộc số nguyên thì chỉ cần nhân với một phần hai. Em nhìn ra ngay trong ba giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>• a) Thử $A=E_{12}$, $B=E_{21}$ (đều $a_{11}=0$): $2A-3B$ vẫn có $(1,1)=0$ ✔.<br>• b) $\frac12E_{11}$: ghi ra ma trận $\begin{pmatrix}\frac12&0\\0&0\end{pmatrix}$ ⇒ có phần tử $\frac12$ ✔.</div>`,
            say: "Mẹo thử lại. Ý a: thử hai ma trận cụ thể E một hai và E hai một, đều có phần tử đầu bằng không. Tổ hợp hai A trừ ba B vẫn có phần tử đầu bằng không, đúng. Ý b: viết ra ma trận một phần hai E một một, với hai nhân hai là một phần hai, không, không, không. Nhìn là thấy phần tử một phần hai ngoài tập số nguyên. Hai phép thử này mất mười lăm giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• “Chứa $O$ + đóng với phép cộng” <b>chưa đủ</b>: phải kiểm nhân số với số không nguyên.<br>• Quên nói $K=\mathbb R$ hoặc $\mathbb C$ nên $\frac12\in K$.<br>• Chỉ thử $\alpha$ nguyên (ví dụ $\alpha=2$): $2E_{11}\in W_2$ nên <b>không</b> thấy lỗi — phải thử $\alpha$ không nguyên.</div>`,
            say: "Các bẫy hay gặp. Một: O thuộc W hai và đóng với phép cộng chưa đủ, phải kiểm nhân số với số không nguyên. Hai: quên nói K là số thực hoặc số phức nên một phần hai thuộc K. Ba: chỉ thử nhân với số nguyên, ví dụ hai nhân E một một vẫn là ma trận nguyên, nên không thấy được chỗ hỏng. Phải thử số alpha không nguyên, như một phần hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $W_1=\{a_{11}=0\}$ <b>là</b> không gian con ($\dim=mn-1$).<br>b) $W_2=\{\text{mọi }a_{ij}\in\mathbb Z\}$ <b>không</b> là không gian con ($\frac12E_{11}\notin W_2$).</div>`,
            say: "Tóm tắt bài ba. Đáp số: ý a, tập các ma trận có a một một bằng không là không gian con, số chiều là m n trừ một. Ý b, tập các ma trận có mọi phần tử nguyên không phải không gian con, vì một phần hai nhân E một một không thuộc tập. Ý a có ba cách cùng ra kết quả, ý b có một phản ví dụ gọn." },
          { html: R`<div class="callout">🎯 Đề thi: điều kiện <b>tuyến tính thuần nhất</b> ⇒ <b>là</b> (tiêu chuẩn, hai dòng); điều kiện “$\in\mathbb Z$/dương” ⇒ <b>không</b> (nhân $\frac12$ hoặc $-1$). Nhắc $\frac12\in K$.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Điều kiện tuyến tính thuần nhất trên các phần tử thì là không gian con, chứng minh bằng hai dòng. Điều kiện thuộc số nguyên hoặc dương thì không, nhân với một phần hai hoặc trừ một, nhớ nói một phần hai thuộc K. Em nên tự làm lại cả hai ý không xem video, rồi đối chiếu đáp số." }
        ]}
      ]}
    ]
  };
})();
