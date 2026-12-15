/* Video giải bài — Chương 3, d4: Dạng 4 — ví dụ mẫu (độc lập / phụ thuộc tuyến tính, giáo trình tr. 45) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d4"] = {
    id: "g-d4", title: "Dạng 4 — độc lập hay phụ thuộc tuyến tính trong K^n: bốn cách, hạng, định thức, hệ thức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của Dạng 4", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 4 — Độc lập / phụ thuộc tuyến tính</h3><div class="box q"><span class="lbl">Ví dụ mẫu (giáo trình tr. 45)</span>Xét $a_1=(1,-2,-1)$, $a_2=(-1,1,0)$, $a_3=(1,0,1)$ trong $\mathbb R^3$. Hệ này độc lập hay phụ thuộc tuyến tính? Nếu phụ thuộc, tìm hệ thức liên hệ.</div>`,
            say: "Chào em. Đây là video của dạng bốn, độc lập hay phụ thuộc tuyến tính. Ví dụ mẫu lấy từ giáo trình trang bốn mươi lăm. Trong R ba cho a một bằng một, trừ hai, trừ một. A hai bằng trừ một, một, không. A ba bằng một, không, một. Hỏi ba vector này độc lập hay phụ thuộc tuyến tính, và nếu phụ thuộc thì tìm hệ thức liên hệ. Video dạy cả dạng, với bốn cách giải." },
          { html: R`<div class="chips"><span class="chip c1">Ba vector trong $\mathbb R^3$</span><span class="chip c2">Hỏi: ĐLTT hay PTTT?</span><span class="chip c3">Nếu PTTT: hệ thức?</span></div><div class="callout"><b>PTTT</b> $\iff$ có $\lambda_1a_1+\lambda_2a_2+\lambda_3a_3=O$ với $\lambda_i$ <b>không đồng thời 0</b>.</div>`,
            say: "Thầy gạch chân hai việc phải làm. Việc một: kết luận độc lập hay phụ thuộc. Việc hai: nếu phụ thuộc thì tìm hệ thức, tức là tìm các số lam đa không đồng thời bằng không để tổng lam đa i nhân a i bằng vector không. Chữ không đồng thời bằng không là chữ quan trọng nhất của định nghĩa phụ thuộc tuyến tính. Hai việc này sẽ dùng các cách khác nhau." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Khi nào nhận ra Dạng 4? Các bước chung", scenes: [
        { title: "Dấu hiệu và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box ex"><span class="lbl">Dấu hiệu nhận ra</span>Cho các vector cụ thể trong $K^n$ (hoặc đa thức, ma trận → đổi ra vector hệ số) và hỏi <b>độc lập hay phụ thuộc tuyến tính</b>; đôi khi hỏi thêm hệ thức hoặc hạng.</div><div class="callout">Khác Dạng 3: không có vector $x$ cần biểu diễn — tất cả vector đều “bình đẳng”.</div>`,
            say: "Nhận diện dạng bốn. Đề cho các vector cụ thể trong K mũ n, hoặc đa thức, ma trận thì đổi ra vector hệ số, rồi hỏi độc lập hay phụ thuộc tuyến tính. Đôi khi hỏi thêm hệ thức. Khác với dạng ba, ở đây không có vector x nào cần biểu diễn: mọi vector đều bình đẳng. Câu hỏi là có vector nào thừa, tức biểu diễn được qua các vector còn lại hay không." },
          { html: R`<div class="box thm"><span class="lbl">Các bước chung (Ch. III §2.6 · §2.2)</span><div class="step"><b class="n">1</b><span>Lập ma trận, khử Gauss, tính hạng $r$.</span></div><div class="step"><b class="n">2</b><span>$r=$ số vector $\iff$ ĐLTT; $r\lt$ số vector $\iff$ PTTT.</span></div><div class="step"><b class="n">3</b><span>Số vector $>n$ ⇒ PTTT ngay; đúng $n$ vector: $\det\neq0\iff$ ĐLTT.</span></div></div>`,
            say: "Các bước chung của dạng bốn, theo giáo trình. Bước một: lập ma trận, khử Gauss, tính hạng r. Bước hai: nếu r bằng số vector thì độc lập tuyến tính, nếu r nhỏ hơn số vector thì phụ thuộc. Bước ba, hai lối tắt: số vector nhiều hơn số chiều n thì phụ thuộc ngay, không cần tính. Còn đúng n vector trong K mũ n thì định thức khác không là độc lập." },
          { html: R`<div class="chips"><span class="chip c1">C1: hạng (Gauss) — Ch. III §2.6</span><span class="chip c2">C2: định thức — Ch. V</span><span class="chip c3">C3: tích hỗn hợp — Ch. I</span><span class="chip c4">C4: hệ thuần nhất — Ch. II §3.5</span></div>`,
            say: "Bốn cách giải. Cách một: khử Gauss tính hạng, chương ba mục hai chấm sáu và chương hai. Cách hai: định thức, chương năm. Cách ba: tích hỗn hợp, chỉ trong R ba, chương một. Cách bốn: giải hệ thuần nhất lam đa một a một cộng đến bằng không, chương ba mục hai chấm hai và chương hai mục ba chấm năm. Chỉ cách bốn cho được hệ thức." },
          { html: R`<div class="box warn"><span class="lbl">Nhìn nhanh 5 giây</span>Có vector $O$? Hai vector tỉ lệ? Một vector bằng tổng/hiệu hai vector khác? Số vector $>n$? ⇒ <b>PTTT ngay</b>.</div>`,
            say: "Trước khi tính bất cứ thứ gì, em nhìn đề năm giây. Có vector không không. Hai vector có tỉ lệ nhau không. Một vector có bằng tổng hoặc hiệu của hai vector khác không. Số vector có nhiều hơn số chiều không. Chỉ cần một câu trả lời có là kết luận ngay phụ thuộc tuyến tính. Ở ví dụ này ta sẽ thấy mẹo này sau, khi đã giải xong bằng bốn cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Định nghĩa và công cụ cho bốn cách", scenes: [
        { title: "Định nghĩa ĐLTT/PTTT và hạng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.2 — ĐLTT / PTTT</span>$a_1,\dots,a_m$ <b>ĐLTT</b>: $\sum\lambda_ia_i=O\Rightarrow$ mọi $\lambda_i=0$.<br><b>PTTT</b>: có $\lambda_i$ không đồng thời 0 để $\sum\lambda_ia_i=O$ (có vector là tổ hợp của các vector còn lại).</div>`,
            say: "Định nghĩa, chương ba, mục hai chấm hai. Hệ vector độc lập tuyến tính nếu đẳng thức tổng lam đa i a i bằng vector không chỉ xảy ra khi mọi lam đa bằng không. Hệ phụ thuộc tuyến tính nếu có cách chọn các lam đa không đồng thời bằng không mà tổng vẫn bằng không. Khi đó có ít nhất một vector là tổ hợp tuyến tính của các vector còn lại." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.6 · Ch. II §2.9 — hạng</span>Xếp các vector thành <b>dòng</b>, khử Gauss: $\operatorname{rank}=$ số dòng khác 0. Hệ ĐLTT $\iff\operatorname{rank}=$ số vector.</div>`,
            say: "Công cụ cách một: hạng của hệ vector, chương ba mục hai chấm sáu, dựa trên khử Gauss của chương hai. Xếp các vector thành dòng của ma trận, khử Gauss. Hạng bằng số dòng khác không còn lại. Hệ độc lập tuyến tính khi và chỉ khi hạng bằng số vector. Lý do: phép biến đổi dòng chỉ lấy tổ hợp tuyến tính nên giữ nguyên không gian sinh." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.5, §3.2 · Ch. I §3.6–3.7</span>Đúng $n$ vector trong $K^n$: ĐLTT $\iff\det\neq0$.<br>Trong $\mathbb R^3$: $a_1,a_2,a_3$ đồng phẳng $\iff(a_1\times a_2)\cdot a_3=0\iff$ PTTT.</div>`,
            say: "Công cụ cách hai và cách ba. Đúng n vector trong K mũ n thì độc lập tuyến tính khi và chỉ khi định thức khác không, chương năm. Trong R ba, ba vector đồng phẳng khi tích hỗn hợp bằng không, và ba vector đồng phẳng thì phụ thuộc tuyến tính, chương một. Hai công cụ này thực chất là một: tích hỗn hợp chính là định thức ba nhân ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 · Ch. II §3.5 — hệ thuần nhất</span>Ma trận có các vector là <b>cột</b>: $\lambda_1a_1+\cdots+\lambda_ma_m=O\iff A\lambda=O$. Nghiệm khác 0 $\iff$ PTTT; nghiệm cho <b>hệ thức</b>.</div>`,
            say: "Công cụ cách bốn. Đẳng thức lam đa một a một cộng đến lam đa m a m bằng không, nếu xếp các vector thành cột của ma trận A, chính là hệ thuần nhất A nhân lam đa bằng không. Hệ này luôn có nghiệm không. Có thêm nghiệm khác không thì phụ thuộc tuyến tính, và nghiệm khác không đó chính là hệ thức cần tìm. Ở đây vector xếp cột, khác với cách một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử Gauss, tính hạng", title: "Ch. III §2.6 · Ch. II §2.9 · vector xếp DÒNG (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xếp $a_1,a_2,a_3$ thành 3 <b>dòng</b>, khử Gauss, đếm số dòng khác 0 để biết hạng.</div>`,
            say: "Cách một, khử Gauss tính hạng. Em hãy dừng video và thử làm theo cách này trước. Xếp ba vector thành ba dòng của ma trận, dùng phép biến đổi dòng để tạo số không dưới phần tử đầu, rồi đếm số dòng khác không còn lại. So sánh với số vector là ba. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận dòng của $a_1,a_2,a_3$:</span></div>$$\begin{pmatrix}1&-2&-1\\-1&1&0\\1&0&1\end{pmatrix}$$`,
            say: "Bước một. Dòng một là a một: một, trừ hai, trừ một. Dòng hai là a hai: trừ một, một, không. Dòng ba là a ba: một, không, một. Lần này vector xếp thành dòng vì ta chỉ cần biết hạng, chưa cần hệ thức." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2\to D_2+D_1$, $\ D_3\to D_3-D_1$:</span></div>$$\begin{pmatrix}1&-2&-1\\0&-1&-1\\0&2&2\end{pmatrix}$$`,
            say: "Bước hai. Lấy dòng hai cộng dòng một: trừ một cộng một bằng không, một cộng trừ hai bằng trừ một, không cộng trừ một bằng trừ một. Lấy dòng ba trừ dòng một: một trừ một bằng không, không trừ trừ hai bằng hai, một trừ trừ một bằng hai. Dòng hai là không, trừ một, trừ một. Dòng ba là không, hai, hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3\to D_3+2D_2$:</span></div>$$\begin{pmatrix}1&-2&-1\\0&-1&-1\\0&0&0\end{pmatrix}$$`,
            say: "Bước ba. Lấy dòng ba cộng hai lần dòng hai: không cộng không bằng không. Hai cộng hai nhân trừ một bằng không. Hai cộng hai nhân trừ một bằng không. Dòng ba thành toàn số không. Ma trận đã ở dạng bậc thang với hai dòng khác không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$\operatorname{rank}=2\lt3$ (số vector) ⇒ hệ <b>phụ thuộc tuyến tính</b>.</div><div class="callout">Cách này cho <b>hạng</b> nhưng chưa cho hệ thức: dòng đã khử không còn là vector gốc.</div>`,
            say: "Kết luận cách một. Hạng của hệ bằng hai, nhỏ hơn số vector là ba, nên hệ phụ thuộc tuyến tính. Cách này mất khoảng hai phút. Lưu ý quan trọng: cách này cho hạng nhưng chưa cho hệ thức, vì các dòng đã khử không còn là a một, a hai, a ba nữa. Muốn hệ thức thì phải lần ngược các phép biến đổi, hoặc dùng cách bốn." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức", title: "Ch. V §1.5, §3.2 · đúng 3 vector trong K^3 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập định thức $3\times3$ của ba vector và tính. Bằng 0 hay khác 0?</div>`,
            say: "Cách hai, định thức. Em hãy dừng video và thử làm theo cách này trước. Vì có đúng ba vector trong R ba nên ta tính định thức ba nhân ba. Có thể xếp vector thành cột hoặc dòng, định thức như nhau. Dùng quy tắc Sarrus hoặc khai triển theo dòng một. Làm xong em bấm tiếp để đối chiếu.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Định thức, các vector xếp cột, khai triển theo dòng 1:</span></div>$$\begin{vmatrix}1&-1&1\\-2&1&0\\-1&0&1\end{vmatrix}=1\cdot1-(-1)(-2)+1\cdot1$$`,
            say: "Bước một. Xếp a một, a hai, a ba thành ba cột. Khai triển theo dòng một: phần tử một nhân định thức con là một nhân một trừ không nhân không, bằng một. Phần tử trừ một với dấu trừ, nhân định thức con là trừ hai nhân một trừ không nhân trừ một, bằng trừ hai. Phần tử một nhân định thức con trừ hai nhân không trừ một nhân trừ một, bằng một." },
          { html: R`$$\det=1-2+1=0$$<div class="callout">$\det=0$ ⇒ $a_1,a_2,a_3$ <b>phụ thuộc tuyến tính</b>. ≈ 1 phút — nhưng <b>không</b> cho hệ thức.</div>`,
            say: "Cộng ba số hạng. Số hạng thứ nhất bằng một. Số hạng thứ hai: trừ trừ một nhân trừ hai, bằng trừ hai. Số hạng thứ ba bằng một. Tổng một trừ hai cộng một bằng không. Định thức bằng không, nên hệ phụ thuộc tuyến tính. Cách này nhanh nhất để trả lời có hoặc không, nhưng không cho hệ thức." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tích hỗn hợp", title: "Ch. I §3.6–3.7 · chỉ trong R^3 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $a_1\times a_2$ rồi $(a_1\times a_2)\cdot a_3$.</div>`,
            say: "Cách ba, tích hỗn hợp, chỉ dùng trong R ba. Em hãy dừng video và thử làm theo cách này trước. Tính tích có hướng a một nhân a hai bằng công thức ba thành phần, rồi nhân vô hướng kết quả với a ba. Bằng không thì ba vector đồng phẳng. Làm xong em bấm tiếp để đối chiếu.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Tích có hướng:</span></div>$$a_1\times a_2=(1,\,1,\,-1)$$`,
            say: "Bước một. Tính a một nhân a hai. Thành phần một: tọa độ hai của a một nhân tọa độ ba của a hai, trừ tọa độ ba của a một nhân tọa độ hai của a hai, tức trừ hai nhân không, trừ trừ một nhân một, bằng một. Thành phần hai: trừ một nhân trừ một trừ một nhân không, bằng một. Thành phần ba: một nhân một trừ trừ hai nhân trừ một, bằng một trừ hai, bằng trừ một. Vậy tích có hướng là một, một, trừ một." },
          { html: R`$$(a_1\times a_2)\cdot a_3=1\cdot1+1\cdot0+(-1)\cdot1=0$$<div class="callout">$=0$ ⇒ ba vector <b>đồng phẳng</b> ⇒ PTTT. Thực chất là Cách 2 viết bằng hình học.</div>`,
            say: "Bước hai. Nhân vô hướng với a ba bằng một, không, một. Một nhân một bằng một. Một nhân không bằng không. Trừ một nhân một bằng trừ một. Tổng một cộng không trừ một bằng không. Tích hỗn hợp bằng không, ba vector đồng phẳng nên phụ thuộc tuyến tính. Cách này thực chất là cách hai, viết dưới dạng hình học." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Giải hệ thuần nhất tìm hệ thức", title: "Ch. III §2.2 · Ch. II §3.5 · vector xếp CỘT (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xếp $a_1,a_2,a_3$ thành <b>cột</b>, giải $\lambda_1a_1+\lambda_2a_2+\lambda_3a_3=O$, tìm một nghiệm khác 0.</div>`,
            say: "Cách bốn, giải hệ thuần nhất để lấy hệ thức. Em hãy dừng video và thử làm theo cách này trước. Lần này các vector xếp thành cột. Khử Gauss, tìm ẩn tự do, cho nó giá trị đơn giản như một rồi tính các lam đa còn lại. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ $\lambda_1a_1+\lambda_2a_2+\lambda_3a_3=O$, ma trận <b>cột</b>:</span></div>$$\begin{pmatrix}1&-1&1\\-2&1&0\\-1&0&1\end{pmatrix}\begin{pmatrix}\lambda_1\\\lambda_2\\\lambda_3\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}$$`,
            say: "Bước một. Cột một là a một, cột hai là a hai, cột ba là a ba. Hệ ba phương trình, ba ẩn lam đa một, lam đa hai, lam đa ba, vế phải đều bằng không. Đây là hệ thuần nhất, luôn có nghiệm không. Ta cần biết nó còn nghiệm nào khác không hay không." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2+2D_1$, $D_3+D_1$:</span></div>$$\begin{pmatrix}1&-1&1\\0&-1&2\\0&-1&2\end{pmatrix}$$`,
            say: "Bước hai. Lấy dòng hai cộng hai lần dòng một: trừ hai cộng hai bằng không, một cộng trừ hai bằng trừ một, không cộng hai bằng hai. Lấy dòng ba cộng dòng một: trừ một cộng một bằng không, không cộng trừ một bằng trừ một, một cộng một bằng hai. Hai dòng cuối giống hệt nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3-D_2$ cho dòng không ⇒ hạng $2\lt3$, <b>một ẩn tự do</b>:</span></div>$$\begin{cases}\lambda_1-\lambda_2+\lambda_3=0\\-\lambda_2+2\lambda_3=0\end{cases}$$`,
            say: "Bước ba. Dòng ba trừ dòng hai cho toàn không. Còn hai phương trình cho ba ẩn: lam đa một trừ lam đa hai cộng lam đa ba bằng không, và trừ lam đa hai cộng hai lam đa ba bằng không. Hạng hai nhỏ hơn số ẩn ba nên còn một ẩn tự do, hệ có nghiệm khác không, nghĩa là hệ vector phụ thuộc tuyến tính." },
          { html: R`<div class="step"><b class="n">4</b><span>Cho $\lambda_3=1$ ⇒ $\lambda_2=2$ ⇒ $\lambda_1=\lambda_2-\lambda_3=1$.</span></div>$$(\lambda_1,\lambda_2,\lambda_3)=(1,2,1)$$`,
            say: "Bước bốn. Chọn lam đa ba bằng một, giá trị đơn giản. Từ phương trình hai: lam đa hai bằng hai lần lam đa ba, bằng hai. Từ phương trình một: lam đa một bằng lam đa hai trừ lam đa ba, bằng hai trừ một, bằng một. Nghiệm khác không là một, hai, một." },
          { html: R`<div class="box sum"><span class="lbl">Hệ thức</span>$a_1+2a_2+a_3=O$</div><div class="callout">Thử: $(1-2+1,\ -2+2+0,\ -1+0+1)=(0,0,0)$ ✔</div>`,
            say: "Hệ thức là a một cộng hai a hai cộng a ba bằng vector không. Thử ngay: tọa độ một là một trừ hai cộng một bằng không. Tọa độ hai là trừ hai cộng hai cộng không bằng không. Tọa độ ba là trừ một cộng không cộng một bằng không. Đúng. Có hệ thức này, ta rút ra a ba bằng trừ a một trừ hai a hai: vector a ba là tổ hợp tuyến tính của hai vector kia." }
        ]}
      ]},

      /* ================= MẸO NHÌN NHANH ================= */
      { sec: "Nhìn nhanh trong 10 giây", title: "Mẹo: a1 + a3 tỉ lệ với a2", scenes: [
        { title: "Tìm hệ thức bằng mắt", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Quan sát</span>$a_2=(-1,1,0)$ có tọa độ 3 bằng $0$; $a_1,a_3$ có tọa độ 3 là $-1$ và $1$ — triệt tiêu khi cộng.<br>$a_1+a_3=(2,-2,0)=-2a_2$</div>`,
            say: "Bây giờ một mẹo nhìn bằng mắt, mười giây. Vector a hai có tọa độ thứ ba bằng không. Còn a một và a ba có tọa độ thứ ba là trừ một và một, nên cộng lại sẽ triệt tiêu. Thử cộng a một với a ba: hai, trừ hai, không. Đúng bằng trừ hai nhân a hai. Chỉ một phép cộng nhẩm, em đã thấy hệ thức." },
          { html: R`$$a_1+a_3=-2a_2\iff a_1+2a_2+a_3=O$$<div class="callout">Trùng với kết quả Cách 4. Mẹo: tìm tọa độ nào triệt tiêu khi cộng hai vector.</div>`,
            say: "Chuyển vế, a một cộng a ba bằng trừ hai a hai, nên a một cộng hai a hai cộng a ba bằng không, khớp với cách bốn. Mẹo chung: khi các số nhỏ, hãy tìm tọa độ nào đó cho phép triệt tiêu khi cộng hoặc trừ hai vector. Nếu nhìn ra được thì em xong trong mười giây, rồi dùng một trong các cách trên chỉ để kiểm lại." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "So sánh bốn cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Cho gì</th></tr><tr><td>1 Gauss, hạng</td><td>III §2.6</td><td>≈ 2 phút</td><td>hạng</td></tr><tr><td>2 Định thức</td><td>V §3.2</td><td>≈ 1 phút</td><td>chỉ có/không</td></tr><tr><td>3 Tích hỗn hợp</td><td>I §3.6</td><td>≈ 1 phút</td><td>chỉ có/không</td></tr><tr><td>4 Hệ thuần nhất</td><td>II §3.5</td><td>≈ 3 phút</td><td>hệ thức</td></tr></table>`,
            say: "Bảng so sánh. Cách một, khử Gauss tính hạng, chương ba, khoảng hai phút, cho hạng. Cách hai, định thức, chương năm, khoảng một phút, chỉ cho có hoặc không. Cách ba, tích hỗn hợp, chương một, khoảng một phút, cũng chỉ có hoặc không và chỉ trong R ba. Cách bốn, giải hệ thuần nhất, chương hai, khoảng ba phút, cho cả hệ thức." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn cho ví dụ này</span>Chỉ hỏi ĐLTT/PTTT, đúng 3 vector trong $\mathbb R^3$ ⇒ <b>định thức</b> (Cách 2), 1 phút.<br>Hỏi thêm <b>hệ thức</b> ⇒ <b>Cách 4</b> (xếp cột), hoặc mẹo nhìn nhanh.</div>`,
            say: "Cho ví dụ này: nếu đề chỉ hỏi độc lập hay phụ thuộc, vì có đúng ba vector trong R ba, thì dùng định thức, chỉ một phút. Đề hỏi thêm hệ thức, như trong giáo trình, thì dùng cách bốn với các vector xếp cột, hoặc nếu số đẹp thì nhìn ra bằng mắt. Cách một vẫn là cách an toàn nhất khi số vector khác số chiều." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chọn nhanh</span>• Số vector $>n$ ⇒ PTTT ngay.<br>• Đúng $n$ vector, $n\le3$ ⇒ định thức.<br>• Số vector khác $n$ ⇒ Cách 1 (hạng).<br>• Cần hệ thức ⇒ Cách 4 (cột).</div>`,
            say: "Quy tắc chọn nhanh. Số vector nhiều hơn số chiều: phụ thuộc ngay, theo mệnh đề hai chấm bốn, không cần tính. Đúng n vector trong K mũ n với n không quá ba: dùng định thức. Số vector khác n: dùng cách một, tính hạng. Cần hệ thức: dùng cách bốn, xếp cột. Em thuộc bốn dòng này là đủ cho phần lớn bài dạng bốn trong đề thi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo 1 — PTTT nhìn ngay</span>Có vector $O$; hai vector tỉ lệ; một vector bằng tổng/hiệu hai vector khác; số vector $>n$ ⇒ <b>PTTT</b>.</div>`,
            say: "Mẹo thứ nhất, bốn dấu hiệu phụ thuộc nhìn ngay. Có vector không. Hai vector tỉ lệ nhau. Một vector bằng tổng hoặc hiệu của hai vector khác, như ở ví dụ này. Số vector nhiều hơn số chiều. Thấy một trong bốn thì kết luận ngay, khỏi phải tính toán gì." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo 2 — thử hệ thức 10 giây</span>Thay hệ số vào từng tọa độ: $(1-2+1,\ -2+2+0,\ -1+0+1)=O$ ✔</div>`,
            say: "Mẹo thứ hai. Khi đã có hệ thức, thử trong mười giây bằng cách thay vào từng tọa độ. Tọa độ nào khác không là hệ thức sai. Nên thử mọi hệ thức trước khi ghi vào bài, vì sai một dấu rất dễ xảy ra khi khử Gauss." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — dòng hay cột?</span>Khử Gauss trên <b>dòng</b> cho hạng đúng; nhưng muốn <b>hệ thức</b> phải xếp <b>cột</b> (hoặc lần ngược các phép biến đổi).</div>`,
            say: "Bẫy thứ nhất. Khử Gauss trên dòng cho hạng đúng, nhưng các dòng sau khi khử không còn là vector gốc, nên không đọc được hệ thức từ đó. Muốn hệ thức thì xếp các vector thành cột rồi giải hệ thuần nhất, như cách bốn. Hoặc lần ngược các phép biến đổi dòng, việc này dễ nhầm hơn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — định thức không cho hệ thức</span>$\det=0$ chỉ báo PTTT; muốn hệ số phải giải hệ. Và chỉ dùng được khi đúng $n$ vector trong $K^n$.</div>`,
            say: "Bẫy thứ hai. Định thức bằng không chỉ báo phụ thuộc tuyến tính, không cho hệ số. Và định thức chỉ dùng được khi số vector đúng bằng số chiều. Với bốn vector trong R ba, định thức không có nghĩa, nhưng mệnh đề hai chấm bốn cho ngay là phụ thuộc. Với hai vector trong R ba thì tính hạng hoặc xét tỉ lệ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — hệ thức phải có hệ số khác 0</span>Cho $\lambda_3=1$ (ẩn tự do) rồi tính các $\lambda$ còn lại; không được cho tất cả bằng 0.</div>`,
            say: "Bẫy thứ ba. Hệ thức phải có ít nhất một hệ số khác không, nếu không thì nghiệm tầm thường không chứng minh được gì. Vì vậy với ẩn tự do, ta gán giá trị khác không, ví dụ một, rồi tính các ẩn còn lại. Có nhiều hệ thức tỉ lệ nhau, như hai, bốn, hai, đều đúng, nhưng chọn cái nhỏ nhất cho gọn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Nhắc lại những điều cần nhớ", scenes: [
        { title: "Tổng kết Dạng 4", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ mẫu</span>Hạng $2\lt3$, $\det=0$, $a_1\times a_2=(1,1,-1)$ ⇒ <b>PTTT</b>; hệ thức $a_1+2a_2+a_3=O$.</div>`,
            say: "Tổng kết dạng bốn. Ví dụ mẫu có đáp số: hạng bằng hai nhỏ hơn ba, định thức bằng không, tích có hướng a một nhân a hai bằng một, một, trừ một và nhân vô hướng với a ba bằng không. Cả ba cho cùng kết luận phụ thuộc tuyến tính. Hệ thức là a một cộng hai a hai cộng a ba bằng vector không." },
          { html: R`<div class="box thm"><span class="lbl">Ba điều nhớ</span>1. ĐLTT $\iff$ hạng $=$ số vector.<br>2. Đúng $n$ vector trong $K^n$ ⇒ $\det$; số vector $>n$ ⇒ PTTT.<br>3. Hệ thức ⇒ xếp <b>cột</b>, giải hệ thuần nhất.</div>`,
            say: "Ba điều cần nhớ. Một: độc lập tuyến tính khi và chỉ khi hạng bằng số vector. Hai: đúng n vector thì dùng định thức, nhiều hơn n vector thì phụ thuộc ngay. Ba: cần hệ thức thì xếp cột và giải hệ thuần nhất. Em hãy làm lại bài này một lần không nhìn video, thử cả bốn cách, rồi so thời gian. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
