/* Video giải bài — Chương 3, e5: Bài 5 — Giáo trình (không gian con của K^n: tổng, tổng = 1, tích) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e5"] = {
    id: "g-e5", title: "Bài 5 — không gian con của K^n: tổng bằng 0, tổng bằng 1, tích bằng 0", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 5 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $K^n$, các tập nào là không gian con?<br>a) $W_1=\{x:\ x_1+x_2+\cdots+x_n=0\}$.<br>b) $W_2=\{x:\ x_1+x_2+\cdots+x_n=1\}$.<br>c) $W_3=\{x:\ x_1x_2\cdots x_n=0\}$.</div>`,
            say: "Chào em. Đây là video của bài năm chương ba. Trong K mũ n, hỏi các tập nào là không gian con. Ý a: tập các vector có tổng các tọa độ bằng không. Ý b: tập các vector có tổng các tọa độ bằng một. Ý c: tập các vector có tích các tọa độ bằng không." },
          { html: R`<div class="chips"><span class="chip c1">a) tổng $=0$: tuyến tính thuần nhất</span><span class="chip c2">b) tổng $=1$: tuyến tính, <b>không</b> thuần nhất</span><span class="chip c3">c) tích $=0$: phi tuyến</span></div><div class="callout">Ba ý = ba kiểu điều kiện. Đây là bài “điển hình” của Dạng 2.</div>`,
            say: "Thầy gạch chân: ba ý là ba kiểu điều kiện khác nhau, và đây là bài điển hình của dạng hai. Ý a tuyến tính thuần nhất. Ý b vẫn tuyến tính nhưng không thuần nhất vì vế phải bằng một. Ý c không tuyến tính vì là một cái tích. Ba kiểu này gần như bao quát mọi bài của dạng hai, nên em hãy học thật kỹ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">a) dự đoán LÀ</span><span class="chip c2">b) dự đoán KHÔNG ($O\notin W$)</span><span class="chip c3">c) dự đoán KHÔNG (phép cộng)</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng hai. Áp quy trình ba câu hỏi. Ý a: O thuộc, điều kiện tuyến tính thuần nhất, dự đoán là không gian con. Ý b: O có tổng bằng không, khác một, dự đoán không phải. Ý c: O thuộc, nhưng điều kiện là tích, không tuyến tính, dự đoán không đóng với phép cộng. Em nên xem video dạng hai trước nếu chưa xem." },
          { html: R`<div class="chips"><span class="chip c1">a1: tiêu chuẩn — Ch. III §1.2</span><span class="chip c2">a2: hệ thuần nhất — Ch. III §1.2 ví dụ b, Ch. II §3.6</span><span class="chip c3">b3: $O\notin W$</span><span class="chip c4">c4: phản ví dụ phép cộng</span></div>`,
            say: "Có bốn cách. Ý a có hai cách. Cách một dùng tiêu chuẩn alpha x cộng beta y, chương ba mục một chấm hai. Cách hai nhận ra W một là tập nghiệm của một hệ thuần nhất, chương ba ví dụ b và chương hai mục ba chấm sáu, cho luôn số chiều và cơ sở. Ý b có cách ba: vector O không thuộc. Ý c có cách bốn: phản ví dụ phép cộng, đã làm kỹ ở video dạng hai." }
        ]},
        { title: "Ba kiểu điều kiện", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Điều kiện</b></td><td><b>Kiểu</b></td></tr><tr><td>a</td><td>$\sum x_i=0$</td><td class="ok">tuyến tính thuần nhất ⇒ LÀ</td></tr><tr><td>b</td><td>$\sum x_i=1$</td><td class="bad">tuyến tính không thuần nhất ⇒ KHÔNG</td></tr><tr><td>c</td><td>$\prod x_i=0$</td><td class="bad">phi tuyến ⇒ KHÔNG</td></tr></table>`,
            say: "Bảng tóm tắt ba kiểu. Kiểu một, tuyến tính thuần nhất, vế phải bằng không: luôn là không gian con. Kiểu hai, tuyến tính nhưng vế phải khác không: không chứa O, nên không phải. Kiểu ba, phi tuyến: chứa O, đóng với nhân số, nhưng hỏng ở phép cộng. Ghi nhớ bảng này, nó giải thích vì sao ba ý có ba đáp án." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh: tiêu chuẩn, hệ thuần nhất, cơ sở và số chiều", scenes: [
        { title: "Ba mẩu lý thuyết", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — Tiêu chuẩn và nhận xét</span>$W\neq\varnothing$ là không gian con $\iff\alpha x+\beta y\in W$ với mọi $x,y\in W$, $\alpha,\beta\in K$. Hệ quả: $O\in W$; không có $O$ ⇒ <b>không</b>.</div>`,
            say: "Lý thuyết cần dùng. Thứ nhất, chương ba mục một chấm hai. Tập con W khác trống là không gian con khi và chỉ khi alpha x cộng beta y thuộc W với mọi x, y thuộc W và mọi alpha, beta thuộc K. Hệ quả: mọi không gian con chứa vector O, nên nếu O không thuộc W thì W không phải không gian con." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §1.2 ví dụ b · Ch. II §3.6 — Hệ thuần nhất</span>Tập nghiệm của $Ax=O$, $A\in Mat_K(m,n)$, là không gian con của $K^n$. Số ẩn tự do $=n-\operatorname{rank}A=\dim W$.</div>`,
            say: "Thứ hai, ví dụ b của mục một chấm hai, và chương hai mục ba chấm sáu. Tập nghiệm của hệ thuần nhất A x bằng O, với A là ma trận m nhân n, là không gian con của K mũ n. Số chiều của nó bằng số ẩn tự do, tức n trừ hạng của A. Cơ sở thu được bằng cách cho lần lượt một ẩn tự do bằng một, các ẩn tự do còn lại bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2–2.3 — Cơ sở, số chiều</span>$\{v_1,\dots,v_k\}$ là <b>cơ sở</b> của $W$ nếu sinh ra $W$ và độc lập tuyến tính; khi đó $\dim W=k$. $e_i$ là vector có tọa độ $i$ bằng $1$, còn lại $0$.</div>`,
            say: "Thứ ba, khái niệm cơ sở. Một hệ vector là cơ sở của W nếu nó sinh ra W và độc lập tuyến tính, và khi đó số vector là số chiều của W. Ký hiệu e i là vector có tọa độ thứ i bằng một và các tọa độ còn lại bằng không. Ta cần khái niệm này ở cách hai của ý a, để tìm cơ sở của W một." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: tiêu chuẩn alpha x + beta y", title: "Cộng hai tổng bằng 0 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Lấy $x,y\in W_1$, $\alpha,\beta\in K$. Tính tổng các tọa độ của $\alpha x+\beta y$, tách thành hai tổng và thay giả thiết.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Lấy hai vector x, y thuộc W một và hai số alpha, beta. Tính tổng các tọa độ của alpha x cộng beta y. Hãy tách tổng này thành hai tổng, đưa alpha và beta ra ngoài, rồi thay giả thiết. Nhớ kiểm vector O. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$O=(0,\dots,0)$: tổng $=0$ ⇒ $O\in W_1$</span></div><div class="step"><b class="n">2</b><span>$x,y\in W_1$: $\sum x_i=0$, $\sum y_i=0$; $\alpha,\beta\in K$</span></div>`,
            say: "Bước một, vector O có mọi tọa độ bằng không, tổng bằng không, nên O thuộc W một. Bước hai, lấy hai vector x, y bất kỳ thuộc W một, nghĩa là tổng các tọa độ của x bằng không, và tổng các tọa độ của y bằng không. Lấy hai số alpha, beta thuộc K. Ta cần chứng minh alpha x cộng beta y thuộc W một." },
          { html: R`<div class="step"><b class="n">3</b><span>Tọa độ thứ $i$ của $\alpha x+\beta y$ là $\alpha x_i+\beta y_i$ <i>(Ch. II: phép toán từng tọa độ)</i></span></div>$$\sum_{i=1}^n(\alpha x_i+\beta y_i)$$`,
            say: "Bước ba. Phép toán trong K mũ n làm theo từng tọa độ, nên tọa độ thứ i của alpha x cộng beta y bằng alpha x i cộng beta y i. Tổng các tọa độ của vector này là tổng, i chạy từ một đến n, của alpha x i cộng beta y i." },
          { html: R`<div class="step"><b class="n">4</b><span>Tách tổng, đưa hằng số ra ngoài:</span></div>$$=\alpha\sum x_i+\beta\sum y_i=\alpha\cdot0+\beta\cdot0=0$$`,
            say: "Bước bốn. Tách tổng thành hai tổng, đưa hằng số alpha và beta ra ngoài: alpha nhân tổng x i, cộng beta nhân tổng y i. Thay giả thiết, hai tổng đều bằng không. Kết quả bằng alpha nhân không cộng beta nhân không, bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý a</span>$\alpha x+\beta y\in W_1$ ⇒ $W_1$ <b>là</b> không gian con (Ch. III §1.2). Cách 1 ≈ 1 phút.</div>`,
            say: "Kết luận: alpha x cộng beta y có tổng các tọa độ bằng không, nên thuộc W một. Theo tiêu chuẩn, W một là không gian con của K mũ n. Cách một mất khoảng một phút, và là cách chắc chắn nhất nếu em quên các cách khác." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: tập nghiệm hệ thuần nhất", title: "Một phương trình, hạng 1, dim = n − 1, cơ sở e_i − e_n (≈ 3 phút)", scenes: [
        { title: "Nhận ra hệ thuần nhất và số chiều", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Viết điều kiện thành hệ thuần nhất $Ax=O$ (ma trận $A$ là gì?), tìm hạng, ẩn tự do, số chiều, và một cơ sở của $W_1$.</div>`,
            say: "Ý a, cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết điều kiện tổng các tọa độ bằng không thành một hệ thuần nhất A x bằng O: ma trận A là ma trận nào, hạng bằng mấy. Từ đó suy ra có bao nhiêu ẩn tự do, số chiều của W một, và thử tìm một cơ sở bằng cách cho lần lượt từng ẩn tự do bằng một. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$x_1+\cdots+x_n=0\iff Ax=O$ với $A=(1\ 1\ \cdots\ 1)\in Mat_K(1,n)$</span></div>`,
            say: "Bước một. Điều kiện x một cộng cho đến x n bằng không chính là hệ thuần nhất chỉ có một phương trình. Ma trận hệ số A có một dòng và n cột, toàn số một. Vậy W một là tập nghiệm của hệ thuần nhất A x bằng O, nên theo chương ba ví dụ b, và chương hai mục ba chấm sáu, W một là không gian con của K mũ n. Đến đây ý a đã được chứng minh." },
          { html: R`<div class="step"><b class="n">2</b><span>$\operatorname{rank}A=1$ ⇒ số ẩn tự do $=n-1$ ⇒ $\dim W_1=n-1$</span></div><div class="callout">Giải cho $x_n$: $x_n=-x_1-\cdots-x_{n-1}$; ẩn tự do là $x_1,\dots,x_{n-1}$.</div>`,
            say: "Bước hai, số chiều. Ma trận chỉ có một dòng khác không nên hạng bằng một. Số ẩn tự do bằng n trừ hạng, tức n trừ một. Vậy số chiều của W một bằng n trừ một. Cụ thể, ta giải x n theo các ẩn còn lại: x n bằng trừ x một trừ cho đến trừ x n trừ một, và các ẩn x một đến x n trừ một là ẩn tự do." },
          { html: R`<div class="step"><b class="n">3</b><span>Cho $x_i=1$ ($i\lt n$), các ẩn tự do khác $=0$ ⇒ $x_n=-1$:</span></div>$$v_i=e_i-e_n\quad(i=1,\dots,n-1)$$`,
            say: "Bước ba, tìm cơ sở. Cho lần lượt một ẩn tự do x i bằng một, i nhỏ hơn n, các ẩn tự do còn lại bằng không. Khi đó x n bằng trừ một. Ta được vector v i bằng e i trừ e n: tọa độ thứ i bằng một, tọa độ thứ n bằng trừ một, còn lại bằng không. Có n trừ một vector như vậy." },
          { html: R`<div class="step"><b class="n">4</b><span><b>Sinh</b>: $x\in W_1\Rightarrow x_n=-\sum_{i\lt n}x_i$ ⇒ $x=\sum_{i\lt n}x_i(e_i-e_n)$</span></div>`,
            say: "Bước bốn, kiểm các v i sinh ra W một. Nếu x thuộc W một thì x n bằng trừ tổng các x i với i nhỏ hơn n. Khi đó tổng, i nhỏ hơn n, của x i nhân, mở ngoặc, e i trừ e n, có tọa độ thứ i bằng x i, và tọa độ thứ n bằng trừ tổng các x i, đúng bằng x n. Vậy x bằng tổ hợp đó, các v i sinh ra W một." },
          { html: R`<div class="step"><b class="n">5</b><span><b>ĐLTT</b>: $\sum_{i\lt n}c_i(e_i-e_n)=O\Rightarrow$ tọa độ thứ $i$ ($i\lt n$) là $c_i=0$</span></div><div class="callout">Hệ $\{e_i-e_n\}_{i\lt n}$ là <b>cơ sở</b> của $W_1$, $\dim W_1=n-1$ ✔.</div>`,
            say: "Bước năm, kiểm độc lập tuyến tính. Giả sử tổng c i nhân, mở ngoặc, e i trừ e n bằng O. Xét tọa độ thứ i với i nhỏ hơn n: tọa độ này chỉ nhận đóng góp từ c i nhân e i, nên bằng c i. Vậy c i bằng không với mọi i, hệ độc lập tuyến tính. Sinh và độc lập, nên là cơ sở, n trừ một vector, khớp với số chiều ở bước hai." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm bằng số ($n=3$)</span>$W_1$: cơ sở $(1,0,-1)$, $(0,1,-1)$. Vector $x=(2,3,-5)$ có tổng $0$ và $x=2(1,0,-1)+3(0,1,-1)$ ✔. Cách 2 ≈ 3 phút (kể cả cơ sở).</div>`,
            say: "Kiểm bằng số với n bằng ba. Cơ sở của W một gồm hai vector: một, không, trừ một, và không, một, trừ một. Lấy vector x bằng hai, ba, trừ năm, tổng các tọa độ bằng không. Hai nhân vector thứ nhất cộng ba nhân vector thứ hai là hai, ba, trừ hai trừ ba, bằng hai, ba, trừ năm, đúng. Cách hai mất khoảng ba phút nếu tính cả cơ sở, còn chỉ để chứng minh không gian con thì khoảng ba mươi giây." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: O không thuộc W2", title: "Tổng tọa độ của O bằng 0 ≠ 1 (≈ 15 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Vector $O$ có thỏa $x_1+\cdots+x_n=1$ không? Kết luận gì?</div>`,
            say: "Ý b, cách ba. Em hãy dừng video và thử làm theo cách này trước. Thay vector O vào điều kiện tổng các tọa độ bằng một. Nó có thỏa không, và từ đó kết luận gì về W hai. Câu trả lời chỉ mất một dòng. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$O=(0,\dots,0)$ có tổng tọa độ $=0\neq1$ ⇒ $O\notin W_2$</span></div>`,
            say: "Vector O có tất cả tọa độ bằng không, nên tổng các tọa độ bằng không, mà điều kiện đòi tổng bằng một. Không khác một, nên O không thuộc W hai. Đây là toàn bộ chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b</span>Mọi không gian con chứa $O$ (Nhận xét Ch. III §1.2); $O\notin W_2$ ⇒ $W_2$ <b>không</b> là không gian con. Cách 3 ≈ 15 giây.</div>`,
            say: "Kết luận: mọi không gian con đều chứa vector O, theo nhận xét ở mục một chấm hai. W hai không chứa O, nên không phải không gian con. Chỉ mất mười lăm giây. Có thể kiểm tra thêm bằng cách khác: e một thuộc W hai, nhưng hai e một có tổng bằng hai, không thuộc W hai. Em thấy W hai là mặt phẳng không đi qua gốc, giống tập nghiệm của hệ A x bằng b với b khác không." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 4 ================= */
      { sec: "Ý c) — Cách 4: phản ví dụ phép cộng", title: "Nhắc nhanh — đã làm kỹ ở Dạng 2 (≈ 1 phút)", scenes: [
        { title: "Phản ví dụ gọn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c</span>Chọn $x,y\in W_3$ ($n\ge2$) để $x+y\notin W_3$. Chi tiết ở video <b>Dạng 2</b>; hãy tự nhớ lại trước khi bấm tiếp.</div>`,
            say: "Ý c, cách bốn. Ý này đã được làm rất kỹ trong video dạng hai, nên ở đây thầy chỉ nhắc nhanh. Em hãy dừng video và thử nhớ lại: chọn hai vector thuộc W ba, mỗi vector có một tọa độ bằng không ở vị trí khác nhau, để tổng không thuộc W ba. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$x=(1,0,\dots,0)$, $y=(0,1,\dots,1)$: tích $0$ cả hai ⇒ $x,y\in W_3$</span></div><div class="step"><b class="n">2</b><span>$x+y=(1,1,\dots,1)$: tích $=1\neq0$ ⇒ $\notin W_3$</span></div>`,
            say: "Chọn x bằng một, không, và toàn không, tích các tọa độ bằng không. Chọn y bằng không, một, và toàn một, tích cũng bằng không. Cả hai thuộc W ba. Tổng x cộng y bằng toàn số một, tích bằng một, khác không, nên không thuộc W ba. Vậy W ba không đóng với phép cộng." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý c</span>$W_3$ <b>không</b> là không gian con khi $n\ge2$. Riêng $n=1$: $W_3=\{0\}$ là không gian con tầm thường.</div>`,
            say: "Kết luận: với n lớn hơn hoặc bằng hai, W ba không là không gian con. Riêng n bằng một, điều kiện chỉ còn x một bằng không, W ba chỉ gồm số không, là không gian con tầm thường. Em đừng quên ghi trường hợp này trong bài làm. Cách bốn mất khoảng một phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1 tiêu chuẩn</td><td>Ch. III §1.2</td><td>≈ 1 phút</td><td>luôn dùng được</td></tr><tr><td>a2 hệ thuần nhất</td><td>Ch. III §1.2, Ch. II §3.6</td><td>≈ 30 giây</td><td>🏆 hoặc cần cơ sở</td></tr><tr><td>b3 $O\notin W_2$</td><td>Ch. III §1.2</td><td>≈ 15 giây</td><td>🏆</td></tr><tr><td>c4 phản ví dụ</td><td>Ch. III §1.2</td><td>≈ 1 phút</td><td>🏆 điều kiện phi tuyến</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Cách một, tiêu chuẩn, khoảng một phút, luôn dùng được. Cách hai, nhận ra hệ thuần nhất, khoảng ba mươi giây nếu chỉ cần chứng minh không gian con, và còn cho số chiều và cơ sở. Cách ba, O không thuộc, khoảng mười lăm giây. Cách bốn, phản ví dụ, khoảng một phút. Tất cả chỉ dùng kiến thức chương ba, trừ cách hai có dùng chương hai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 2</b> (nhận ra hệ thuần nhất) hoặc Cách 1 — đều một dòng. b) <b>Cách 3</b>. c) <b>Cách 4</b>. Cả bài làm trong ≈ 3 phút.</div>`,
            say: "Cho bài này. Ý a, dùng cách hai nhận ra hệ thuần nhất, hoặc cách một, đều chỉ một dòng. Ý b, dùng cách ba. Ý c, dùng cách bốn. Cả bài làm trong khoảng ba phút. Nếu đề hỏi thêm cơ sở hoặc số chiều của W một thì cách hai là bắt buộc, vì nó cho n trừ một và cơ sở e i trừ e n." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Tuyến tính thuần nhất ⇒ <b>là</b>. Tuyến tính <b>không</b> thuần nhất ⇒ <b>không</b> (thiếu $O$). Phi tuyến ⇒ <b>không</b> (phản ví dụ phép cộng, thử $n=2$).</div>`,
            say: "Quy tắc chung cho cả dạng. Điều kiện tuyến tính thuần nhất thì là không gian con. Điều kiện tuyến tính nhưng vế phải khác không thì không phải vì thiếu O. Điều kiện phi tuyến thì không phải, và em tìm phản ví dụ cho phép cộng, thử n bằng hai trước. Ba kiểu này gặp lại ở mọi bài của dạng hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Thay $O$ vào trước (3 giây): ý b hỏng ngay. Phương trình có vế phải $=0$ và vế trái bậc nhất ⇒ ý a là. Có tích ⇒ ý c nghi ngờ.</div>`,
            say: "Mẹo nhìn nhanh. Việc đầu tiên khi gặp bài dạng hai là thay vector O vào điều kiện, mất ba giây. Ở ý b, O hỏng ngay. Ở ý a, vế trái bậc nhất và vế phải bằng không, nên dự đoán là không gian con. Ở ý c, có phép nhân giữa các tọa độ, nên nghi ngờ và đi tìm phản ví dụ." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>• a) $n=3$: $(1,-1,0)+(0,2,-2)=(1,1,-2)$ có tổng $0$ ✔; $5(1,-1,0)$ cũng tổng $0$ ✔.<br>• Số chiều: $W_1=\operatorname{Ker}(x\mapsto\sum x_i)$ ⇒ $\dim=n-1$ <i>(nếu đã học Ch. IV)</i>.</div>`,
            say: "Mẹo thử lại. Ý a, thử với n bằng ba: một, trừ một, không cộng không, hai, trừ hai bằng một, một, trừ hai, tổng bằng không, đúng. Nhân năm với vector đầu cũng có tổng bằng không. Về số chiều, nếu đã học chương bốn, W một là hạt nhân của phiếm hàm lấy tổng các tọa độ, phiếm hàm khác không, nên số chiều bằng n trừ một. Con số này khớp với cách hai, và mất mười giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Ý c: $O\in W_3$ và đóng với nhân số — nhưng <b>vẫn không</b> là không gian con.<br>• Ý c: quên trường hợp $n=1$.<br>• Ý b: chỉ kiểm $\alpha x+\beta y$ mà quên $O$ — vẫn đúng nhưng dài hơn nhiều.<br>• Ý a: cơ sở phải có $n-1$ vector, không phải $n$.</div>`,
            say: "Các bẫy hay gặp. Một: ở ý c, O thuộc W ba và đóng với nhân số, nhưng tập vẫn không là không gian con vì hỏng ở phép cộng. Hai: ở ý c quên trường hợp n bằng một. Ba: ở ý b, đi kiểm alpha x cộng beta y mà quên thử vector O, vẫn đúng nhưng dài hơn nhiều. Bốn: ở ý a, khi tìm cơ sở, số vector phải là n trừ một chứ không phải n." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) <b>là</b> không gian con, $\dim=n-1$, cơ sở $e_i-e_n$ ($i\lt n$).<br>b) <b>không</b> ($O\notin W_2$).<br>c) <b>không</b> khi $n\ge2$ ($(1,0,\dots,0)+(0,1,\dots,1)=(1,\dots,1)$); $n=1$: $W_3=\{0\}$ là không gian con.</div>`,
            say: "Tóm tắt bài năm. Đáp số: ý a là không gian con, có số chiều n trừ một, cơ sở là các vector e i trừ e n với i nhỏ hơn n. Ý b không phải, vì vector O không thuộc. Ý c không phải khi n lớn hơn hoặc bằng hai, vì một, không, và các số không, cộng không, một, và các số một, bằng toàn số một có tích bằng một. Riêng n bằng một thì W ba là không gian con tầm thường." },
          { html: R`<div class="callout">🎯 Đề thi: ba kiểu điều kiện — <b>tuyến tính thuần nhất</b> (là) · <b>tuyến tính không thuần nhất</b> (thiếu $O$) · <b>phi tuyến</b> (phản ví dụ phép cộng). Thay $O$ trước, nói $n=1$ ở ý c.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Ba kiểu điều kiện cho ba kết luận: tuyến tính thuần nhất thì là không gian con, tuyến tính không thuần nhất thì thiếu O, phi tuyến thì tìm phản ví dụ cho phép cộng. Luôn thay vector O trước và đừng quên trường hợp n bằng một ở ý c. Em nên tự làm lại cả ba ý mà không xem video, rồi đối chiếu đáp số." }
        ]}
      ]}
    ]
  };
})();
