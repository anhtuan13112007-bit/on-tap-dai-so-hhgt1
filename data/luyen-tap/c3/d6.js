/* Video giải bài — Chương 3, d6: Dạng 6 — ví dụ mẫu (hệ biểu diễn qua hệ ĐLTT; mệnh đề đúng/sai) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d6"] = {
    id: "g-d6", title: "Dạng 6 — hệ vector biểu diễn qua một hệ độc lập tuyến tính và các mệnh đề lý thuyết đúng sai", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và nhận ra hai kiểu đề của dạng 6", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 6 — Hệ trừu tượng</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>$e_1,e_2,e_3$ độc lập tuyến tính. Xét ba vector $e_1+e_2$, $e_2+e_3$, $e_3+e_1$. Chúng độc lập hay phụ thuộc tuyến tính?</div>`,
            say: "Chào em. Đây là video của dạng sáu ở chương ba. Ví dụ mẫu cho ba vector e một, e hai, e ba độc lập tuyến tính, rồi hỏi ba vector e một cộng e hai, e hai cộng e ba, e ba cộng e một có độc lập không. Ví dụ này trùng bài chín b, đã có video riêng, nên video này dạy cả dạng: thêm cách xử lý các mệnh đề lý thuyết đúng sai." },
          { html: R`<div class="chips"><span class="chip c1">Loại A: hệ mới viết qua hệ ĐLTT</span><span class="chip c2">Loại B: phát biểu đúng hay sai</span></div><div class="callout">Dữ kiện duy nhất của loại A: $\mu_1e_1+\mu_2e_2+\mu_3e_3=O\Rightarrow\mu_1=\mu_2=\mu_3=0$.</div>`,
            say: "Dạng sáu có hai kiểu đề. Loại A: đề cho một hệ độc lập tuyến tính, không có số cụ thể, rồi xét các tổ hợp của nó. Loại B: đề đưa ra các phát biểu tổng quát và hỏi đúng hay sai. Với loại A, dữ kiện duy nhất dùng được là: tổ hợp của e một, e hai, e ba bằng không thì cả ba hệ số bằng không." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Khi nào là dạng 6? Các bước chung và các cách", scenes: [
        { title: "Dấu hiệu nhận ra dạng 6", kind: "recall", steps: [
          { html: R`<div class="box ex"><span class="lbl">Loại A — dấu hiệu</span>“Cho $e_1,\dots,e_n$ ĐLTT (không cho tọa độ). Xét hệ $e_1+e_2,\dots$” ⇒ làm việc <b>qua các hệ số</b>.</div><div class="box ex"><span class="lbl">Loại B — dấu hiệu</span>“Các phát biểu sau đúng hay sai?” về ĐLTT, hệ sinh, cơ sở, không gian con.</div>`,
            say: "Cách nhận ra dạng sáu. Loại A: đề nói giả sử một số vector độc lập tuyến tính, nhưng không cho tọa độ số, rồi xét hệ mới tạo từ chúng. Khi đó ta không khử Gauss trên con số được, mà làm việc qua các hệ số. Loại B: đề liệt kê phát biểu tổng quát về độc lập, hệ sinh, cơ sở, không gian con và hỏi đúng hay sai." },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $\sum\lambda_if_i=O$, khai triển theo $e_j$, gom hệ số.</span></div><div class="step"><b class="n">2</b><span>$e_j$ ĐLTT ⇒ mỗi hệ số bằng 0 ⇒ hệ thuần nhất ẩn $\lambda_i$.</span></div><div class="step"><b class="n">3</b><span>Chỉ có nghiệm 0 $\iff$ ĐLTT $\iff\det\neq0$.</span></div>`,
            say: "Các bước chung của loại A. Bước một: giả sử tổ hợp của các vector mới bằng không, khai triển theo e j và gom hệ số. Bước hai: vì e j độc lập nên mỗi hệ số bằng không, ta được một hệ thuần nhất với ẩn là các lăm-đa. Bước ba: hệ chỉ có nghiệm không thì độc lập, và điều đó tương đương định thức ma trận hệ số khác không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: gom hệ số — Ch. III §2.2</span><span class="chip c2">Cách 2: định thức — Ch. III §2.5, Ch. V §1.5</span><span class="chip c3">Cách 3: sinh + số chiều — Ch. III §1.3, Mệnh đề 2.4</span></div><div class="box warn"><span class="lbl">Loại B</span>Đúng ⇒ <b>trích Mệnh đề 2.4</b>. Sai ⇒ <b>phản ví dụ trong $\mathbb R^2$</b>.</div>`,
            say: "Loại A có ba cách. Cách một: gom hệ số theo định nghĩa. Cách hai: ma trận tọa độ rồi tính định thức, dùng chương năm. Cách ba: chỉ ra hệ mới sinh ra cùng không gian với hệ cũ, rồi dùng số chiều và mệnh đề hai chấm bốn. Loại B có một quy tắc: phát biểu đúng thì trích đúng mệnh đề, phát biểu sai thì đưa một phản ví dụ bằng số trong R hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "ĐLTT, tọa độ theo cơ sở, Mệnh đề 2.4, hệ sinh", scenes: [
        { title: "Năm kiến thức nền", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.2 — ĐLTT</span>$f_1,f_2,f_3$ ĐLTT $\iff[\lambda_1f_1+\lambda_2f_2+\lambda_3f_3=O\Rightarrow\lambda_1=\lambda_2=\lambda_3=0]$.</div><div class="callout">PTTT: có $\lambda_i$ <b>không đồng thời bằng 0</b> mà tổng bằng $O$. PTTT $\iff$ có một vector là tổ hợp của các vector còn lại.</div>`,
            say: "Kiến thức thứ nhất, chương ba mục hai chấm hai. Hệ độc lập tuyến tính khi từ tổ hợp bằng không suy ra mọi hệ số bằng không. Hệ phụ thuộc khi tìm được các hệ số không đồng thời bằng không mà tổ hợp vẫn bằng không. Nhận xét của giáo trình: hệ phụ thuộc khi và chỉ khi có một vector là tổ hợp tuyến tính của các vector còn lại." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.5 — tọa độ theo cơ sở</span>$e_1,e_2,e_3$ ĐLTT ⇒ là <b>cơ sở</b> của $E=L(e_1,e_2,e_3)$, $\dim E=3$. Mỗi $v\in E$ có <b>tọa độ duy nhất</b>; phép lấy tọa độ giữ phép cộng và nhân số.</div>`,
            say: "Kiến thức thứ hai, chương ba mục hai chấm năm. Đặt E là không gian sinh bởi e một, e hai, e ba. Ba vector này sinh ra E theo định nghĩa và độc lập theo đề, nên là cơ sở của E, và E có số chiều ba. Mỗi vector của E có tọa độ duy nhất theo cơ sở này, và phép lấy tọa độ giữ phép cộng, giữ phép nhân số, nên giữ luôn tính độc lập." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III Mệnh đề 2.4 ($\dim V=n$)</span>(i) hệ sinh chứa một cơ sở. (ii) hệ $>n$ vector thì PTTT. (iii) $n$ vector ĐLTT là cơ sở. (v) $W\subset V$ ⇒ $\dim W\le n$.</div>`,
            say: "Kiến thức thứ ba, mệnh đề hai chấm bốn, trong không gian V có số chiều n. Một: mọi hệ sinh đều chứa một cơ sở. Hai: mọi hệ nhiều hơn n vector thì phụ thuộc. Ba: mọi hệ gồm n vector độc lập là cơ sở. Năm: không gian con có số chiều không vượt quá n. Bốn mệnh đề này là vũ khí chính khi trả lời các phát biểu đúng sai." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.3 — không gian sinh</span>$L(A)$ là không gian con <b>bé nhất</b> chứa $A$; $L(A)=L(B)$ khi $A\subset L(B)$ và $B\subset L(A)$.</div><div class="callout">Cách 3 dùng điều này: nếu mỗi $e_i$ viết được qua hệ mới thì hệ mới sinh ra cả $E$.</div>`,
            say: "Kiến thức thứ tư, mục một chấm ba. L của A là không gian con bé nhất chứa A. Muốn chứng minh hai không gian sinh bằng nhau, chỉ cần chỉ ra mỗi vector của hệ này nằm trong không gian sinh bởi hệ kia và ngược lại. Cách ba của loại A dùng đúng điều này: nếu e một, e hai, e ba đều viết được qua hệ mới thì hệ mới sinh ra toàn bộ E." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gom hệ số theo định nghĩa", title: "Ch. III §2.2 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giả sử $\lambda_1(e_1+e_2)+\lambda_2(e_2+e_3)+\lambda_3(e_3+e_1)=O$. Gom hệ số theo $e_1,e_2,e_3$ và giải hệ.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Viết tổ hợp bằng không, nhân phân phối, gom hệ số theo e một, e hai, e ba. Vì e i độc lập nên mỗi hệ số bằng không. Em sẽ được hệ ba phương trình, mỗi phương trình có hai ẩn, và cần một mẹo nhỏ để giải. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử, với $\lambda_i\in\mathbb R$:</span></div>$$\lambda_1(e_1+e_2)+\lambda_2(e_2+e_3)+\lambda_3(e_3+e_1)=O$$`,
            say: "Bước một. Giả sử có ba số lăm-đa một, lăm-đa hai, lăm-đa ba sao cho lăm-đa một nhân, e một cộng e hai, cộng lăm-đa hai nhân, e hai cộng e ba, cộng lăm-đa ba nhân, e ba cộng e một, bằng vector không. Ta phải chứng minh cả ba lăm-đa bằng không. Đây đúng là định nghĩa độc lập tuyến tính." },
          { html: R`<div class="step"><b class="n">2</b><span>Nhân phân phối, gom hệ số theo từng $e_j$:</span></div>$$(\lambda_1+\lambda_3)e_1+(\lambda_1+\lambda_2)e_2+(\lambda_2+\lambda_3)e_3=O$$`,
            say: "Bước hai. Hệ số của e một: lăm-đa một từ vector đầu và lăm-đa ba từ vector cuối, tổng lăm-đa một cộng lăm-đa ba. Hệ số của e hai: lăm-đa một từ vector đầu và lăm-đa hai từ vector giữa. Hệ số của e ba: lăm-đa hai từ vector giữa và lăm-đa ba từ vector cuối. Ta được một tổ hợp của e một, e hai, e ba bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$e_1,e_2,e_3$ ĐLTT ⇒ ba hệ số bằng 0:</span></div>$$\begin{cases}\lambda_1+\lambda_3=0\\ \lambda_1+\lambda_2=0\\ \lambda_2+\lambda_3=0\end{cases}$$`,
            say: "Bước ba. Vì e một, e hai, e ba độc lập tuyến tính, theo đề, nên cả ba hệ số vừa gom phải bằng không. Ta được hệ ba phương trình. Lăm-đa một cộng lăm-đa ba bằng không. Lăm-đa một cộng lăm-đa hai bằng không. Lăm-đa hai cộng lăm-đa ba bằng không. Hệ này không có dạng tam giác, nên ta dùng mẹo cộng cả ba phương trình." },
          { html: R`<div class="step"><b class="n">4</b><span>Cộng ba phương trình: mỗi $\lambda_i$ xuất hiện đúng hai lần.</span></div>$$2(\lambda_1+\lambda_2+\lambda_3)=0\Rightarrow\lambda_1+\lambda_2+\lambda_3=0$$`,
            say: "Bước bốn. Cộng vế với vế cả ba phương trình. Vế trái: mỗi lăm-đa xuất hiện đúng hai lần, nên bằng hai nhân, lăm-đa một cộng lăm-đa hai cộng lăm-đa ba. Vế phải bằng không. Chia cho hai, ta được tổng ba lăm-đa bằng không. Đây là phương trình mới, và nó cho ta lấy từng ẩn riêng lẻ." },
          { html: R`<div class="step"><b class="n">5</b><span>Lấy tổng trừ từng phương trình:</span></div><div class="callout">$\lambda_2=0-(\lambda_1+\lambda_3)=0$, $\ \lambda_3=0-(\lambda_1+\lambda_2)=0$, $\ \lambda_1=0-(\lambda_2+\lambda_3)=0$.</div><div class="box sum"><span class="lbl">Kết luận</span>Chỉ có nghiệm $0$ ⇒ ba vector <b>độc lập tuyến tính</b>.</div>`,
            say: "Bước năm. Lấy tổng bằng không trừ phương trình thứ nhất: lăm-đa hai bằng không. Lấy tổng trừ phương trình thứ hai: lăm-đa ba bằng không. Lấy tổng trừ phương trình thứ ba: lăm-đa một bằng không. Cả ba hệ số bằng không, nên hệ chỉ có nghiệm tầm thường, và ba vector độc lập tuyến tính. Cách này mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ma trận tọa độ và định thức", title: "Ch. III §2.5 · Ch. V §1.5 (≈ 2 phút)", scenes: [
        { title: "Vì sao dùng được tọa độ khi đề không có số?", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Lập luận (Ch. III §2.5)</span>$f_1,f_2,f_3\in E$ có tọa độ theo cơ sở $(e_1,e_2,e_3)$, ví dụ $e_1+e_2\leftrightarrow(1,1,0)$. Tọa độ giữ ĐLTT ⇒ $f_i$ ĐLTT $\iff$ 3 vector tọa độ ĐLTT trong $\mathbb R^3$ $\iff\det\neq0$.</div>`,
            say: "Trước khi tính, thầy trả lời câu hỏi: đề không có số thì sao lấy định thức được. Mỗi vector mới đều nằm trong E, và e một, e hai, e ba là cơ sở của E, nên mỗi vector mới có tọa độ duy nhất. Ví dụ e một cộng e hai có tọa độ một, một, không. Phép lấy tọa độ giữ tính độc lập, nên ba vector mới độc lập khi và chỉ khi ba vector tọa độ độc lập, tức định thức khác không." }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết tọa độ của ba vector theo $(e_1,e_2,e_3)$, xếp thành cột, tính định thức.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết tọa độ của ba vector theo e một, e hai, e ba, xếp thành ba cột của một ma trận ba nhân ba, rồi tính định thức bằng cách khai triển theo dòng. Định thức khác không thì độc lập. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Tọa độ: $e_1+e_2=(1,1,0)$, $e_2+e_3=(0,1,1)$, $e_3+e_1=(1,0,1)$. Xếp cột:</span></div>$$T=\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$$`,
            say: "Bước một. E một cộng e hai có tọa độ một, một, không. E hai cộng e ba có tọa độ không, một, một. E ba cộng e một có tọa độ một, không, một. Xếp ba tọa độ này thành ba cột, ta được ma trận T như trên. Để ý: các hàng của T chính là hệ số của ba phương trình ở cách một." },
          { html: R`<div class="step"><b class="n">2</b><span>Khai triển theo dòng 1:</span></div>$$\det T=1\cdot\begin{vmatrix}1&0\\1&1\end{vmatrix}-0\cdot\begin{vmatrix}1&0\\0&1\end{vmatrix}+1\cdot\begin{vmatrix}1&1\\0&1\end{vmatrix}$$`,
            say: "Bước hai. Khai triển theo dòng một, với dấu cộng, trừ, cộng xen kẽ. Phần tử một ở góc trái nhân định thức con một, không, một, một. Phần tử không ở giữa nhân với gì cũng bằng không, bỏ qua. Phần tử một ở góc phải nhân định thức con một, một, không, một." },
          { html: R`<div class="step"><b class="n">3</b><span>$\begin{vmatrix}1&0\\1&1\end{vmatrix}=1\cdot1-0\cdot1=1$, $\ \begin{vmatrix}1&1\\0&1\end{vmatrix}=1\cdot1-1\cdot0=1$.</span></div>$$\det T=1\cdot1-0+1\cdot1=2\neq0$$<div class="box sum"><span class="lbl">Kết luận</span>$\det T=2\neq0$ ⇒ <b>ĐLTT</b>.</div>`,
            say: "Bước ba. Định thức con thứ nhất bằng một nhân một trừ không nhân một, bằng một. Định thức con thứ hai bằng một nhân một trừ một nhân không, cũng bằng một. Vậy định thức T bằng một cộng một, bằng hai, khác không. Theo chương năm, ba vector tọa độ độc lập, nên ba vector mới độc lập tuyến tính. Khớp với cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Không gian sinh và số chiều", title: "Ch. III §1.3, Mệnh đề 2.4 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $f_1,f_2,f_3$ là ba vector mới. Tìm cách viết $e_1,e_2,e_3$ qua $f_1,f_2,f_3$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Gọi ba vector mới là f một, f hai, f ba. Hãy cộng trừ chúng sao cho e hai và e ba triệt tiêu từng đôi, chỉ còn một bội của e một. Tìm được cả ba e i thì ta kết luận được bằng số chiều. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Tính $f_1-f_2+f_3$ với $f_1=e_1+e_2$, $f_2=e_2+e_3$, $f_3=e_3+e_1$:</span></div>$$f_1-f_2+f_3=(e_1+e_2)-(e_2+e_3)+(e_3+e_1)=2e_1$$`,
            say: "Bước một. Tính f một trừ f hai cộng f ba. Đó là e một cộng e hai, trừ e hai cộng e ba, cộng e ba cộng e một. E hai triệt tiêu với trừ e hai, e ba triệt tiêu với cộng e ba, còn lại hai lần e một. Vậy f một trừ f hai cộng f ba bằng hai e một." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia 2 và làm tương tự cho $e_2,e_3$ (đổi dấu luân phiên):</span></div><div class="callout">$e_1=\tfrac12(f_1-f_2+f_3)$, $\ e_2=\tfrac12(f_1+f_2-f_3)$, $\ e_3=\tfrac12(-f_1+f_2+f_3)$.</div>`,
            say: "Bước hai. Chia cho hai: e một bằng một phần hai nhân, f một trừ f hai cộng f ba. Tương tự, f một cộng f hai trừ f ba cho hai e hai. Và trừ f một cộng f hai cộng f ba cho hai e ba. Phép chia hai hợp lệ vì ta làm việc trên số thực. Vậy cả ba e i đều là tổ hợp tuyến tính của f một, f hai, f ba." },
          { html: R`<div class="box thm"><span class="lbl">Kết luận Cách 3</span>$e_i\in L(f)$ và $f_i\in E$ ⇒ $L(f_1,f_2,f_3)=E$, $\dim E=3$. Hệ sinh có đúng 3 vector, mà hệ sinh chứa một cơ sở (2.4 i) gồm 3 phần tử ⇒ chính nó là cơ sở ⇒ <b>ĐLTT</b>.</div>`,
            say: "Kết luận. Mỗi f i nằm trong E, và mỗi e i nằm trong không gian sinh bởi f, nên hai không gian bằng nhau: f sinh ra đúng E, có số chiều ba. Theo mệnh đề hai chấm bốn, hệ sinh chứa một cơ sở, mà cơ sở của E có ba phần tử, hệ f chỉ có ba vector, nên f chính là cơ sở, tức độc lập tuyến tính. Cả ba cách cho cùng kết luận." }
        ]}
      ]},

      /* ================= ĐỐI CHỨNG ================= */
      { sec: "Đối chứng — hiệu xoay vòng", title: "e1−e2, e2−e3, e3−e1 phụ thuộc tuyến tính", scenes: [
        { title: "Đổi dấu một chút, kết luận đổi hẳn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xét $e_1-e_2$, $e_2-e_3$, $e_3-e_1$. Đoán trước: ĐLTT hay PTTT? Rồi kiểm bằng định thức hoặc bằng cách nhìn tổng.</div>`,
            say: "Bây giờ đối chứng: đổi dấu cộng thành dấu trừ, xét e một trừ e hai, e hai trừ e ba, e ba trừ e một. Em hãy dừng video, đoán trước độc lập hay phụ thuộc, rồi kiểm bằng gom hệ số hoặc định thức. Gợi ý nhỏ: thử cộng ba vector này lại với nhau xem được gì. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cách 1 — gom hệ số của $\lambda_1(e_1-e_2)+\lambda_2(e_2-e_3)+\lambda_3(e_3-e_1)=O$:</span></div>$$(\lambda_1-\lambda_3)e_1+(\lambda_2-\lambda_1)e_2+(\lambda_3-\lambda_2)e_3=O$$`,
            say: "Cách một. Gom hệ số: của e một là lăm-đa một trừ lăm-đa ba, của e hai là lăm-đa hai trừ lăm-đa một, của e ba là lăm-đa ba trừ lăm-đa hai. Vì e i độc lập nên ba hệ số bằng không, tức lăm-đa một bằng lăm-đa ba, lăm-đa hai bằng lăm-đa một, lăm-đa ba bằng lăm-đa hai." },
          { html: R`<div class="callout">Hệ cho $\lambda_1=\lambda_2=\lambda_3$ ⇒ chọn $\lambda_1=\lambda_2=\lambda_3=1$ là <b>nghiệm khác 0</b>.</div><div class="box sum"><span class="lbl">Kết luận</span>Có nghiệm không tầm thường ⇒ <b>PTTT</b>. Hệ thức: $(e_1-e_2)+(e_2-e_3)+(e_3-e_1)=O$.</div>`,
            say: "Ba lăm-đa bằng nhau, nên ta chọn cả ba bằng một, đó là nghiệm khác không. Vậy có tổ hợp không tầm thường bằng không, và hệ phụ thuộc tuyến tính. Kiểm lại cho chắc: e một trừ e hai, cộng e hai trừ e ba, cộng e ba trừ e một, các số hạng triệt tiêu đôi một, ra đúng vector không." },
          { html: R`<div class="step"><b class="n">2</b><span>Cách 2 — ma trận tọa độ (cột), khai triển dòng 1:</span></div>$$\begin{vmatrix}1&0&-1\\-1&1&0\\0&-1&1\end{vmatrix}=1\cdot1+(-1)\cdot1=0$$`,
            say: "Cách hai. Ba cột tọa độ là một, trừ một, không; không, một, trừ một; trừ một, không, một. Khai triển theo dòng một: phần tử một ở góc trái nhân định thức con một, không, trừ một, một, bằng một. Phần tử trừ một ở góc phải, dấu cộng, nhân định thức con trừ một, một, không, trừ một, bằng một. Tổng: một cộng trừ một, bằng không. Định thức bằng không, nên phụ thuộc." },
          { html: R`<div class="box warn"><span class="lbl">Rút ra</span>Tổng xoay vòng $e_1+e_2,\dots$ (3 vector): ĐLTT. Hiệu xoay vòng $e_1-e_2,\dots$: <b>luôn PTTT</b>, vì tổng 3 vector bằng $O$.</div>`,
            say: "Rút ra điều quan trọng. Hệ tổng xoay vòng với ba vector thì độc lập, còn hệ hiệu xoay vòng thì luôn phụ thuộc, vì cộng lại các số hạng triệt tiêu hết, ra vector không. Nhìn ra điều này mất năm giây, nhanh hơn mọi cách tính. Đây chính là mẹo nhìn nhanh của loại A: trước khi tính, hãy thử cộng hoặc trừ các vector xem có ra không không." }
        ]}
      ]},

      /* ================= PHẦN B ================= */
      { sec: "Loại B — Các mệnh đề đúng sai", title: "Đúng thì trích mệnh đề, sai thì phản ví dụ trong R²", scenes: [
        { title: "Quy trình ba bước", kind: "concept", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Đoán nhanh: vế phải của phát biểu có <b>quá mạnh</b> không?</span></div><div class="step"><b class="n">2</b><span><b>Đúng</b> ⇒ viết rõ mệnh đề: “Mệnh đề 2.4 (ii)”, “Nhận xét §2.2”…</span></div><div class="step"><b class="n">3</b><span><b>Sai</b> ⇒ <b>phản ví dụ bằng số</b> trong $\mathbb R^2$, kiểm giả thiết đúng, kết luận sai.</span></div>`,
            say: "Giờ sang loại B, các phát biểu đúng sai. Quy trình ba bước. Một: đoán nhanh xem kết luận có quá mạnh không. Những phát biểu nói là luôn luôn thường sai, nếu chỉ cần tồn tại ví dụ làm hỏng. Hai: nếu đúng, viết rõ trích dẫn mệnh đề nào, mục nào. Ba: nếu sai, đưa một phản ví dụ bằng số nhỏ trong R hai, phải kiểm giả thiết đúng và kết luận sai." }
        ]},
        { title: "Bốn ví dụ phân loại", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đúng hay sai? (P1) 4 vector trong $\mathbb R^3$ luôn PTTT. (P2) Nếu $a,b,c$ PTTT thì $c\in L(a,b)$. (P3) Hệ con của hệ ĐLTT là ĐLTT. (P4) $a,b$ ĐLTT ⇒ $a+b,\ a-b$ ĐLTT.</div>`,
            say: "Bốn ví dụ phân loại. Em hãy dừng video và thử làm trước. P một: bốn vector trong R ba luôn phụ thuộc. P hai: nếu a, b, c phụ thuộc thì c nằm trong không gian sinh bởi a và b. P ba: hệ con của hệ độc lập thì độc lập. P bốn: nếu a, b độc lập thì a cộng b và a trừ b độc lập. Ghi đúng hay sai và lý do, em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="box sum"><span class="lbl">(P1) ĐÚNG</span>$\dim\mathbb R^3=3$, hệ $4>3$ vector ⇒ PTTT theo <b>Mệnh đề 2.4 (ii)</b>.</div>`,
            say: "P một đúng. Không gian R ba có số chiều ba, mà hệ có bốn vector, nhiều hơn ba, nên phụ thuộc tuyến tính theo mệnh đề hai chấm bốn, phần hai. Câu trả lời chỉ cần một dòng: nêu số chiều ba, so với số vector bốn, rồi trích mệnh đề. Không cần tính gì." },
          { html: R`<div class="box warn"><span class="lbl">(P2) SAI</span>Phản ví dụ trong $\mathbb R^2$: $a=(1,0)$, $b=(2,0)$, $c=(0,1)$. Có $2a-b+0c=O$ nên PTTT; nhưng $L(a,b)$ là trục hoành, $c\notin L(a,b)$.</div><div class="callout">Phiên bản đúng: PTTT ⇒ <b>một</b> vector nào đó là tổ hợp của các vector còn lại.</div>`,
            say: "P hai sai. Phản ví dụ: a bằng một, không; b bằng hai, không; c bằng không, một. Hệ phụ thuộc vì hai a trừ b cộng không nhân c bằng không. Nhưng không gian sinh bởi a và b chỉ là trục hoành, còn c nằm trên trục tung nên không thuộc nó. Phát biểu đúng là: hệ phụ thuộc thì có một vector nào đó, chứ không phải vector cuối, là tổ hợp của các vector còn lại." },
          { html: R`<div class="box sum"><span class="lbl">(P3) ĐÚNG — Nhận xét §2.2</span>Tổ hợp của hệ con $=O$ ⇒ thêm các vector còn lại với hệ số $0$ ⇒ tổ hợp của cả hệ $=O$ ⇒ mọi hệ số $=0$.</div>`,
            say: "P ba đúng, đó là nhận xét trong mục hai chấm hai. Lấy một tổ hợp của hệ con bằng không. Thêm vào các vector còn lại của hệ lớn với hệ số bằng không, ta được tổ hợp của cả hệ lớn bằng không. Hệ lớn độc lập nên mọi hệ số bằng không, trong đó có các hệ số của hệ con. Vậy hệ con độc lập." },
          { html: R`<div class="box sum"><span class="lbl">(P4) ĐÚNG</span>$\lambda(a+b)+\mu(a-b)=(\lambda+\mu)a+(\lambda-\mu)b=O$ ⇒ $\lambda+\mu=0$, $\lambda-\mu=0$ ⇒ $\lambda=\mu=0$.</div><div class="callout">Ma trận tọa độ $\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ có $\det=-2\neq0$.</div>`,
            say: "P bốn đúng, và đây là loại A thu nhỏ. Giả sử lăm-đa nhân, a cộng b, cộng muy nhân, a trừ b, bằng không. Gom hệ số: lăm-đa cộng muy nhân a, cộng lăm-đa trừ muy nhân b, bằng không. Vì a, b độc lập nên lăm-đa cộng muy bằng không và lăm-đa trừ muy bằng không. Cộng hai phương trình được lăm-đa bằng không, rồi muy bằng không. Định thức hệ số bằng trừ hai, khác không, khớp." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "So sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1 Gom hệ số</td><td>III §2.2</td><td>≈ 3 phút</td><td>viết bài chặt chẽ</td></tr><tr><td>2 Định thức</td><td>III §2.5, V §1.5</td><td>≈ 2 phút</td><td>kiểm nhanh, hệ lớn</td></tr><tr><td>3 Sinh + chiều</td><td>III §1.3, 2.4</td><td>≈ 3 phút</td><td>ý tưởng đẹp</td></tr></table>`,
            say: "Bảng so sánh loại A. Cách một, gom hệ số, chương ba mục hai chấm hai, khoảng ba phút, chặt chẽ nhất. Cách hai, định thức, chương ba mục hai chấm năm và chương năm, khoảng hai phút, nhanh nhất và đáng tin khi hệ nhiều vector. Cách ba, không gian sinh và số chiều, khoảng ba phút, cho ý tưởng đẹp nhưng cần tìm khôi phục từng e i." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn cho ví dụ này</span><b>Cách 1</b> viết bài (3 dòng, mẹo cộng ba phương trình); <b>Cách 2</b> kiểm nháp 20 giây: $\det=2\neq0$.</div><div class="box q"><span class="lbl">Loại B</span>Đúng ⇒ trích Mệnh đề 2.4. Sai ⇒ phản ví dụ $\mathbb R^2$: ≈ 1–2 phút/ý.</div>`,
            say: "Cách nên chọn khi thi. Với ví dụ này, dùng cách một để viết bài vì giám khảo thấy rõ lập luận, chỉ ba dòng nhờ mẹo cộng ba phương trình. Song song dùng cách hai trên giấy nháp để kiểm trong hai mươi giây: định thức bằng hai, khác không. Với loại B, mỗi ý chỉ một đến hai phút: đúng thì trích mệnh đề, sai thì cho phản ví dụ nhỏ trong R hai." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung</span>Hệ mới qua hệ ĐLTT ⇒ viết <b>ma trận hệ số</b>: $\det\neq0\iff$ ĐLTT. Chỉ cần đáp số: định thức. Cần lập luận: gom hệ số. Phát biểu tổng quát: <b>2.4 hoặc phản ví dụ</b>.</div>`,
            say: "Quy tắc chung cho dạng sáu. Gặp hệ mới viết qua một hệ độc lập, lập ngay ma trận hệ số: định thức khác không là độc lập. Muốn biết đáp số thì nhìn định thức. Muốn viết lập luận thì gom hệ số theo định nghĩa. Gặp phát biểu tổng quát thì chỉ có hai khả năng: đúng thì viện dẫn mệnh đề hai chấm bốn hay nhận xét mục hai chấm hai, sai thì phản ví dụ trong R hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo 1 — tổng và hiệu xoay vòng</span>$e_1+e_2,\ e_2+e_3,\ e_3+e_1$: ĐLTT (khi $1+1\neq0$). $e_1-e_2,\ e_2-e_3,\ e_3-e_1$: <b>luôn PTTT</b>, tổng bằng $O$.</div>`,
            say: "Mẹo thứ nhất. Hệ tổng xoay vòng e một cộng e hai, e hai cộng e ba, e ba cộng e một thì độc lập, miễn là một cộng một khác không, tức hai khác không. Hệ hiệu xoay vòng thì luôn phụ thuộc vì cộng ba vector lại ra không. Nhìn thấy bài có dạng xoay vòng, em cộng thử các vector trước, mất năm giây." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo 2 — hệ vòng $n$ vector</span>$e_1+e_2,\dots,e_n+e_1$ có $\det=1+(-1)^{n+1}$: $n$ lẻ ⇒ $2$ ⇒ ĐLTT; $n$ chẵn ⇒ $0$ ⇒ PTTT.</div><div class="callout">$n=4$: $(e_1+e_2)-(e_2+e_3)+(e_3+e_4)-(e_4+e_1)=O$.</div>`,
            say: "Mẹo thứ hai, tổng quát hóa. Với n vector xếp vòng, định thức hệ số bằng một cộng trừ một mũ n cộng một. N lẻ cho hai, hệ độc lập. N chẵn cho không, hệ phụ thuộc. Kiểm với n bằng bốn: dấu cộng trừ xen kẽ, e hai, e ba, e bốn, e một triệt tiêu từng đôi, ra vector không. Với n bằng ba ta được hai, đúng như ví dụ của chúng ta." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Kết luận PTTT: thay hệ thức tìm được vào, phải ra $O$. Kết luận ĐLTT: thử khôi phục một $e_i$ qua hệ mới (Cách 3).</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Nếu kết luận phụ thuộc, em có hệ thức cụ thể, thay vào và cộng trừ, phải ra đúng vector không. Nếu kết luận độc lập, thử khôi phục một vector e i từ hệ mới như cách ba. Viết được là dấu hiệu tốt, vì hệ mới sinh ra cả không gian ba chiều. Với loại B, thử lại bằng cách kiểm xem phản ví dụ có thỏa giả thiết không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — “giả sử $e_i$ là cơ sở chính tắc”</span>Không có số ⇒ viết: “làm việc theo tọa độ trong cơ sở $(e_1,e_2,e_3)$ của $L(e_1,e_2,e_3)$”.</div>`,
            say: "Bẫy thứ nhất. Đừng viết giả sử e i là cơ sở chính tắc, vì đề không nói vậy; e i có thể là hàm số, đa thức hay ma trận. Câu đúng là: làm việc theo tọa độ trong cơ sở e một, e hai, e ba của không gian sinh bởi chúng. Một câu thôi nhưng cho thấy em hiểu vì sao dùng được định thức, và giữ trọn điểm lập luận." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — dừng giữa chừng</span>ĐLTT phải ra <b>mọi</b> $\lambda_i=0$. Ra tổng $\lambda_1+\lambda_2+\lambda_3=0$ rồi dừng là chưa xong.</div><div class="box warn"><span class="lbl">Bẫy 3 — phản ví dụ</span>Phải kiểm <b>giả thiết đúng</b> và <b>kết luận sai</b>; nêu số cụ thể, không nói chung chung.</div>`,
            say: "Bẫy thứ hai: ở cách một nhiều bạn cộng ba phương trình ra tổng bằng không rồi dừng. Chưa đủ! Phải trừ để lấy từng lăm-đa bằng không. Bẫy thứ ba, ở loại B: phản ví dụ phải nêu số cụ thể, kiểm rõ giả thiết thỏa mãn và kết luận không xảy ra. Viết kiểu có thể sai nào đó mà không có số thì sẽ không được điểm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Nhắc lại những điều cần nhớ", scenes: [
        { title: "Tổng kết dạng 6", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$e_1+e_2,\ e_2+e_3,\ e_3+e_1$: <b>ĐLTT</b> ($\det=2$). $e_1-e_2,\ e_2-e_3,\ e_3-e_1$: <b>PTTT</b> ($\det=0$, tổng $=O$).</div><div class="chips"><span class="chip c1">C1: gom hệ số ≈ 3 phút</span><span class="chip c2">C2: $\det$ ≈ 2 phút</span><span class="chip c3">C3: sinh + chiều</span></div>`,
            say: "Tổng kết. Ví dụ mẫu: ba vector e một cộng e hai, e hai cộng e ba, e ba cộng e một độc lập tuyến tính, định thức hệ số bằng hai. Đối chứng: ba vector hiệu xoay vòng phụ thuộc, định thức bằng không, tổng bằng vector không. Ba cách: gom hệ số, định thức, và không gian sinh cùng số chiều." },
          { html: R`<div class="box thm"><span class="lbl">Ba điều nhớ</span>1. Không có số ⇒ giả sử tổ hợp $=O$, <b>gom hệ số</b> theo $e_j$.<br>2. Dùng định thức vì $(e_1,e_2,e_3)$ là <b>cơ sở</b> của không gian chúng sinh ra.<br>3. Phát biểu đúng ⇒ trích <b>Mệnh đề 2.4</b>; sai ⇒ <b>phản ví dụ</b> trong $\mathbb R^2$.</div>`,
            say: "Ba điều cần nhớ. Một: đề không có số thì giả sử tổ hợp bằng không và gom hệ số theo e j. Hai: dùng được định thức vì e một, e hai, e ba là cơ sở của không gian mà chúng sinh ra. Ba: gặp phát biểu đúng sai thì đúng thì trích mệnh đề hai chấm bốn, sai thì phản ví dụ trong R hai. Em hãy làm lại không nhìn video, rồi sang xem bài hai mươi hai để luyện loại B. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
