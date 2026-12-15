/* Video giải bài — Chương 3, e9: Bài 9 — Giáo trình (ĐLTT của hệ biểu diễn qua e1, e2, e3 độc lập tuyến tính) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e9"] = {
    id: "g-e9", title: "Bài 9 — xét độc lập tuyến tính của ba hệ vector tạo từ e1, e2, e3: định nghĩa, định thức, khôi phục", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 9 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Giả sử $e_1,e_2,e_3$ là các vector độc lập tuyến tính. Xét tính độc lập tuyến tính của các hệ vector:<br>a) $e_1,\ e_1+e_2,\ e_1+e_2+e_3$.<br>b) $e_1+e_2,\ e_2+e_3,\ e_3+e_1$.<br>c) $e_1+e_2,\ e_1+e_3,\ e_3$.</div>`,
            say: "Chào em. Đây là video của bài chín chương ba. Đề cho ba vector e một, e hai, e ba độc lập tuyến tính, nhưng không cho tọa độ cụ thể nào. Rồi xét tính độc lập tuyến tính của ba hệ. Ý a: e một, e một cộng e hai, e một cộng e hai cộng e ba. Ý b: e một cộng e hai, e hai cộng e ba, e ba cộng e một. Ý c: e một cộng e hai, e một cộng e ba, và e ba." },
          { html: R`<div class="chips"><span class="chip c1">Cho: $e_1,e_2,e_3$ ĐLTT</span><span class="chip c2">Không có số cụ thể</span><span class="chip c3">Hỏi: 3 hệ mới ĐLTT hay PTTT?</span></div><div class="callout">Dữ kiện duy nhất dùng được: $\mu_1e_1+\mu_2e_2+\mu_3e_3=O\Rightarrow\mu_1=\mu_2=\mu_3=0$.</div>`,
            say: "Thầy gạch chân dữ kiện. Đề không có số nào, nên ta không thể khử Gauss trên các số. Dữ kiện duy nhất dùng được là tính độc lập tuyến tính của e một, e hai, e ba: nếu mu một e một cộng mu hai e hai cộng mu ba e ba bằng không thì cả ba hệ số mu đều bằng không. Toàn bộ bài giải xoay quanh việc dùng đúng dữ kiện này." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 — hệ trừu tượng, ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 6: hệ biểu diễn qua hệ ĐLTT</span><span class="chip c2">Không có tọa độ số</span></div><div class="box ex"><span class="lbl">Dấu hiệu</span>“Giả sử $e_1,\dots,e_n$ ĐLTT. Xét hệ $e_1+e_2,\dots$” ⇒ làm việc <b>qua các hệ số</b>, không qua tọa độ số.</div>`,
            say: "Nhận diện. Đây là dạng sáu: hệ vector biểu diễn qua một hệ độc lập tuyến tính cho trước. Dấu hiệu: đề giả sử một số vector độc lập tuyến tính rồi xét các tổ hợp của chúng, và không có tọa độ số. Khi đó ta làm việc thông qua các hệ số trước e một, e hai, e ba, chứ không khử Gauss trên các con số cụ thể được." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: định nghĩa, gom hệ số — Ch. III §2.2</span><span class="chip c2">Cách 2: định thức hệ số — Ch. III §2.5, V §1.5</span><span class="chip c3">Cách 3: khôi phục $e_i$ — Ch. III §1.3, Mệnh đề 2.4</span></div>`,
            say: "Có ba cách. Cách một: đi từ định nghĩa, giả sử tổ hợp bằng không, gom hệ số theo e một, e hai, e ba, rồi dùng tính độc lập. Cách hai: lập ma trận hệ số, tức tọa độ theo e một, e hai, e ba, rồi tính định thức, dùng chương năm. Cách ba: chỉ ra rằng từ hệ mới khôi phục được e một, e hai, e ba, nên hệ mới sinh ra không gian ba chiều." },
          { html: R`<div class="box warn"><span class="lbl">Câu hỏi quan trọng nhất của bài</span>Không có tọa độ số — vì sao cách “ma trận hệ số / định thức” vẫn dùng được? Video sẽ giải thích ở Cách 2.</div>`,
            say: "Có một câu hỏi mà nhiều bạn thắc mắc. Đề không cho tọa độ, vậy vì sao cách hai vẫn lấy định thức được. Thầy sẽ trả lời kỹ ở phần cách hai: mấu chốt là e một, e hai, e ba là một cơ sở của không gian mà chúng sinh ra, nên mọi vector trong bài đều có tọa độ theo cơ sở này. Giờ ta bắt đầu từ cách đơn giản nhất, cách một." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Định nghĩa ĐLTT, tọa độ theo cơ sở, hệ sinh", scenes: [
        { title: "Ba kiến thức nền", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.2 — ĐLTT</span>$f_1,f_2,f_3$ ĐLTT $\iff[\lambda_1f_1+\lambda_2f_2+\lambda_3f_3=O\Rightarrow\lambda_1=\lambda_2=\lambda_3=0]$.</div><div class="callout">Cách 1: giả sử tổ hợp bằng $O$, <b>gom hệ số</b> theo $e_1,e_2,e_3$.</div>`,
            say: "Kiến thức thứ nhất, chương ba mục hai chấm hai. Ba vector f một, f hai, f ba độc lập tuyến tính khi và chỉ khi từ lam đa một f một cộng lam đa hai f hai cộng lam đa ba f ba bằng không suy ra cả ba lam đa bằng không. Để dùng, ta thay f i bằng biểu thức theo e, nhân phân phối, gom lại hệ số của từng e j, rồi dùng tính độc lập của e j." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.5 — tọa độ theo cơ sở</span>$W=L(e_1,e_2,e_3)$, $e_i$ ĐLTT ⇒ $(e_1,e_2,e_3)$ là <b>cơ sở</b> của $W$ ($\dim W=3$). Mỗi $v\in W$ có <b>tọa độ duy nhất</b> $(v_1,v_2,v_3)$, và $v\mapsto(v_1,v_2,v_3)$ giữ phép cộng, nhân số.</div>`,
            say: "Kiến thức thứ hai, chương ba mục hai chấm năm. Đặt W là không gian sinh bởi e một, e hai, e ba. Hệ này sinh ra W theo định nghĩa, lại độc lập tuyến tính theo đề, nên là một cơ sở của W, và W có số chiều bằng ba. Mỗi vector của W có tọa độ duy nhất theo cơ sở này. Phép lấy tọa độ giữ phép cộng và phép nhân số, nên giữ cả tính độc lập tuyến tính." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III Mệnh đề 2.4 (i), (iii)</span>$\dim W=3$: mọi hệ sinh của $W$ <b>chứa một cơ sở</b>; mọi hệ gồm 3 vector ĐLTT là cơ sở.</div><div class="callout">Hệ 3 vector mà sinh ra $W$ (3 chiều) thì chính hệ đó là cơ sở ⇒ <b>ĐLTT</b>.</div>`,
            say: "Kiến thức thứ ba, mệnh đề hai chấm bốn. Trong không gian có số chiều bằng ba, mọi hệ sinh đều chứa một cơ sở, mà cơ sở có đúng ba phần tử. Nên một hệ chỉ có ba vector mà sinh ra W thì chính nó là cơ sở, tức độc lập tuyến tính. Đây là công cụ của cách ba, và nó cho phép ta tránh tính toán trên hệ phương trình." }
        ]}
      ]},

      /* ================= CÁCH 1 — Ý a ================= */
      { sec: "Ý a) — Cách 1: định nghĩa", title: "Hệ e1, e1+e2, e1+e2+e3 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Giả sử $\lambda_1e_1+\lambda_2(e_1+e_2)+\lambda_3(e_1+e_2+e_3)=O$. Gom hệ số theo $e_1,e_2,e_3$ rồi dùng $e_i$ ĐLTT.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Viết tổ hợp tuyến tính của ba vector bằng không, nhân phân phối, gom hệ số của e một, của e hai, của e ba. Vì e i độc lập nên mỗi hệ số bằng không, ta được hệ ba phương trình cho lam đa. Giải hệ đó. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử, với $\lambda_i\in\mathbb R$:</span></div>$$\lambda_1e_1+\lambda_2(e_1+e_2)+\lambda_3(e_1+e_2+e_3)=O$$`,
            say: "Bước một. Giả sử có ba số lam đa một, lam đa hai, lam đa ba sao cho lam đa một nhân e một, cộng lam đa hai nhân, e một cộng e hai, cộng lam đa ba nhân, e một cộng e hai cộng e ba, bằng vector không. Ta cần chứng minh cả ba lam đa phải bằng không. Đây đúng là định nghĩa độc lập tuyến tính." },
          { html: R`<div class="step"><b class="n">2</b><span>Gom hệ số theo từng $e_j$:</span></div>$$(\lambda_1+\lambda_2+\lambda_3)e_1+(\lambda_2+\lambda_3)e_2+\lambda_3e_3=O$$`,
            say: "Bước hai. Nhân phân phối rồi gom. Hệ số của e một: lam đa một từ số hạng đầu, lam đa hai từ số hạng thứ hai, lam đa ba từ số hạng thứ ba, tổng ba lam đa. Hệ số của e hai: lam đa hai cộng lam đa ba. Hệ số của e ba: chỉ có lam đa ba. Ta được tổ hợp tuyến tính của e một, e hai, e ba bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$e_1,e_2,e_3$ ĐLTT ⇒ mỗi hệ số bằng 0:</span></div>$$\begin{cases}\lambda_1+\lambda_2+\lambda_3=0\\ \lambda_2+\lambda_3=0\\ \lambda_3=0\end{cases}$$`,
            say: "Bước ba. Vì e một, e hai, e ba độc lập tuyến tính, theo đề, nên mỗi hệ số vừa gom phải bằng không. Ta được hệ ba phương trình. Phương trình một: lam đa một cộng lam đa hai cộng lam đa ba bằng không. Phương trình hai: lam đa hai cộng lam đa ba bằng không. Phương trình ba: lam đa ba bằng không. Hệ có dạng tam giác." },
          { html: R`<div class="step"><b class="n">4</b><span>Giải ngược từ dưới: $\lambda_3=0\Rightarrow\lambda_2=0\Rightarrow\lambda_1=0$.</span></div><div class="box sum"><span class="lbl">Kết luận a)</span>Chỉ có nghiệm tầm thường ⇒ hệ <b>độc lập tuyến tính</b>.</div>`,
            say: "Bước bốn, giải ngược. Phương trình ba cho lam đa ba bằng không. Thế vào phương trình hai: lam đa hai cộng không bằng không nên lam đa hai bằng không. Thế vào phương trình một: lam đa một bằng không. Cả ba hệ số bằng không, nên hệ ở ý a độc lập tuyến tính. Hệ tam giác như thế này giải rất nhanh, khoảng hai phút kể cả viết." }
        ]}
      ]},

      /* ================= CÁCH 1 — Ý b ================= */
      { sec: "Ý b) — Cách 1: định nghĩa", title: "Hệ e1+e2, e2+e3, e3+e1 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Gom hệ số của $\lambda_1(e_1+e_2)+\lambda_2(e_2+e_3)+\lambda_3(e_3+e_1)=O$; giải hệ 3 phương trình “vòng”.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Cũng giả sử tổ hợp bằng không, gom hệ số theo e một, e hai, e ba, lần này mỗi phương trình có hai ẩn nên không đọc ngay được. Thử tìm một mẹo cộng hoặc trừ các phương trình để giải. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Gom hệ số:</span></div>$$(\lambda_1+\lambda_3)e_1+(\lambda_1+\lambda_2)e_2+(\lambda_2+\lambda_3)e_3=O$$`,
            say: "Bước một. Giả sử lam đa một nhân e một cộng e hai, cộng lam đa hai nhân e hai cộng e ba, cộng lam đa ba nhân e ba cộng e một, bằng không. Hệ số của e một: lam đa một từ số hạng đầu và lam đa ba từ số hạng cuối. Hệ số của e hai: lam đa một và lam đa hai. Hệ số của e ba: lam đa hai và lam đa ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$e_i$ ĐLTT ⇒ 3 hệ số bằng 0:</span></div>$$\begin{cases}\lambda_1+\lambda_3=0\\ \lambda_1+\lambda_2=0\\ \lambda_2+\lambda_3=0\end{cases}$$`,
            say: "Bước hai. Vì e một, e hai, e ba độc lập tuyến tính nên cả ba hệ số vừa gom bằng không. Hệ ba phương trình: lam đa một cộng lam đa ba bằng không. Lam đa một cộng lam đa hai bằng không. Lam đa hai cộng lam đa ba bằng không. Hệ không có dạng tam giác, mỗi phương trình có hai ẩn, nên cần một mẹo nhỏ." },
          { html: R`<div class="step"><b class="n">3</b><span>Cộng ba phương trình:</span></div>$$2(\lambda_1+\lambda_2+\lambda_3)=0\Rightarrow\lambda_1+\lambda_2+\lambda_3=0$$`,
            say: "Bước ba, mẹo cộng cả ba phương trình. Vế trái: mỗi lam đa xuất hiện đúng hai lần, nên tổng là hai nhân, lam đa một cộng lam đa hai cộng lam đa ba. Vế phải bằng không. Chia hai: tổng ba lam đa bằng không. Đây là phương trình mới, và nó là chìa khóa để lấy từng ẩn." },
          { html: R`<div class="step"><b class="n">4</b><span>Trừ tổng cho từng phương trình:</span></div>$$\lambda_2=0-(\lambda_1+\lambda_3)=0,\ \ \lambda_3=0-(\lambda_1+\lambda_2)=0,\ \ \lambda_1=0-(\lambda_2+\lambda_3)=0$$`,
            say: "Bước bốn. Lấy tổng bằng không trừ phương trình một: lam đa hai bằng không trừ không, bằng không. Lấy tổng trừ phương trình hai: lam đa ba bằng không. Lấy tổng trừ phương trình ba: lam đa một bằng không. Cả ba hệ số bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận b)</span>Chỉ có nghiệm $0$ ⇒ hệ <b>độc lập tuyến tính</b>. (Định thức hệ số $=2\neq0$.)</div>`,
            say: "Kết luận ý b: hệ chỉ có nghiệm tầm thường, nên độc lập tuyến tính. Thầy ghi chú thêm: định thức của hệ ba phương trình này bằng hai, khác không, khớp với cách hai ta sắp làm. Hệ vòng ba vector này sẽ được tổng quát ở phần mẹo bên dưới." }
        ]}
      ]},

      /* ================= CÁCH 1 — Ý c ================= */
      { sec: "Ý c) — Cách 1: định nghĩa", title: "Hệ e1+e2, e1+e3, e3 (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c</span>Gom hệ số của $\lambda_1(e_1+e_2)+\lambda_2(e_1+e_3)+\lambda_3e_3=O$. Hệ có dạng đọc được ngay không?</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này trước. Gom hệ số theo e một, e hai, e ba. Chú ý hệ số của e hai chỉ chứa một lam đa, nên có thể đọc ngay một ẩn. Làm xong em bấm tiếp để đối chiếu.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Gom hệ số:</span></div>$$(\lambda_1+\lambda_2)e_1+\lambda_1e_2+(\lambda_2+\lambda_3)e_3=O$$`,
            say: "Bước một. Hệ số của e một: lam đa một từ vector đầu, lam đa hai từ vector hai, tổng lam đa một cộng lam đa hai. Hệ số của e hai: chỉ vector đầu có e hai, nên là lam đa một. Hệ số của e ba: lam đa hai từ vector hai và lam đa ba từ vector ba, tổng lam đa hai cộng lam đa ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$e_i$ ĐLTT ⇒ $\lambda_1+\lambda_2=0$, $\lambda_1=0$, $\lambda_2+\lambda_3=0$.</span></div><div class="callout">Đọc ngay: $\lambda_1=0\Rightarrow\lambda_2=0\Rightarrow\lambda_3=0$.</div>`,
            say: "Bước hai. Cả ba hệ số bằng không. Phương trình giữa cho thẳng lam đa một bằng không. Thế vào phương trình đầu: lam đa hai bằng không. Thế vào phương trình cuối: lam đa ba bằng không. Đọc xong trong một nhịp, không cần giải hệ." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận c)</span>Chỉ có nghiệm $0$ ⇒ hệ <b>độc lập tuyến tính</b>.</div><div class="callout">Cả ba hệ a), b), c) đều ĐLTT.</div>`,
            say: "Kết luận ý c: hệ độc lập tuyến tính. Tóm lại ở cách một, cả ba hệ a, b, c đều độc lập tuyến tính. Cách một mất khoảng hai phút mỗi ý, chắc chắn đúng, nhưng phải viết nhiều. Cách hai sau đây nhanh hơn rất nhiều nếu em hiểu vì sao nó được phép dùng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức ma trận hệ số", title: "Ch. III §2.5 · Ch. V §1.5 (≈ 30 giây mỗi ý)", scenes: [
        { title: "Vì sao dùng được tọa độ?", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Lập luận (Ch. III §2.5)</span>Mỗi vector mới thuộc $W=L(e_1,e_2,e_3)$ nên có <b>tọa độ</b> theo cơ sở $(e_1,e_2,e_3)$, chẳng hạn $e_1+e_2\leftrightarrow(1,1,0)$.</div>`,
            say: "Trước khi tính, thầy trả lời câu hỏi lúc đầu: vì sao dùng được tọa độ khi đề không có số. Mỗi vector mới, như e một cộng e hai, đều thuộc không gian W sinh bởi e một, e hai, e ba. Và e một, e hai, e ba là một cơ sở của W. Nên e một cộng e hai có tọa độ duy nhất theo cơ sở này, là một, một, không. Số nằm ngay trong cách viết biểu thức." },
          { html: R`<div class="callout">Phép lấy tọa độ giữ phép cộng, nhân số ⇒ giữ ĐLTT. Nên: $f_1,f_2,f_3$ ĐLTT $\iff$ 3 vector tọa độ ĐLTT trong $\mathbb R^3$ $\iff\det\neq0$.</div>`,
            say: "Phép lấy tọa độ là phép tương ứng một một giữa W và R ba, giữ phép cộng và nhân số. Nên nó giữ luôn tính độc lập tuyến tính theo cả hai chiều. Vậy các vector f một, f hai, f ba độc lập khi và chỉ khi ba vector tọa độ của chúng trong R ba độc lập. Mà đúng ba vector trong R ba thì độc lập khi và chỉ khi định thức khác không, theo chương năm. Lưu ý: đừng viết giả sử e i là cơ sở chính tắc." }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với mỗi ý a), b), c): viết tọa độ của 3 vector theo $(e_1,e_2,e_3)$, xếp thành ma trận và tính định thức.</div>`,
            say: "Cách hai, tính định thức. Em hãy dừng video và thử làm theo cách này trước. Với mỗi ý, viết tọa độ của ba vector theo e một, e hai, e ba, xếp thành ma trận ba nhân ba rồi tính định thức. Khác không thì độc lập. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>a) tọa độ: $(1,0,0)$, $(1,1,0)$, $(1,1,1)$ (xếp cột) — ma trận tam giác trên:</span></div>$$\begin{vmatrix}1&1&1\\0&1&1\\0&0&1\end{vmatrix}=1\cdot1\cdot1=1\neq0$$`,
            say: "Ý a. Vector e một có tọa độ một, không, không. E một cộng e hai có tọa độ một, một, không. E một cộng e hai cộng e ba có tọa độ một, một, một. Xếp thành cột, ta có ma trận tam giác trên, vì mọi phần tử dưới đường chéo bằng không. Định thức của ma trận tam giác bằng tích đường chéo, một nhân một nhân một bằng một. Khác không, nên ĐLTT." },
          { html: R`<div class="step"><b class="n">2</b><span>b) tọa độ: $(1,1,0)$, $(0,1,1)$, $(1,0,1)$ (cột), khai triển theo dòng 1:</span></div>$$\begin{vmatrix}1&0&1\\1&1&0\\0&1&1\end{vmatrix}=1\cdot1-0+1\cdot1=2\neq0$$`,
            say: "Ý b. Ba cột là một, một, không; không, một, một; một, không, một. Khai triển theo dòng một. Phần tử một ở góc nhân định thức con một nhân một trừ không nhân một, bằng một. Phần tử không bỏ qua. Phần tử một ở góc phải nhân định thức con một nhân một trừ một nhân không, bằng một. Tổng một cộng một bằng hai. Khác không, nên ĐLTT, khớp với chú thích ở cách một." },
          { html: R`<div class="step"><b class="n">3</b><span>c) tọa độ: $(1,1,0)$, $(1,0,1)$, $(0,0,1)$ (cột), khai triển theo dòng 2:</span></div>$$\begin{vmatrix}1&1&0\\1&0&0\\0&1&1\end{vmatrix}=-1\cdot\begin{vmatrix}1&0\\1&1\end{vmatrix}=-1\neq0$$`,
            say: "Ý c. Ba cột là một, một, không; một, không, một; không, không, một. Dòng hai là một, không, không, chỉ có một phần tử khác không, nên khai triển theo dòng hai. Phần tử một ở ô hai một, dấu trừ, nhân định thức con một, không, một, một, bằng một nhân một trừ không, bằng một. Vậy định thức bằng trừ một, khác không, nên ĐLTT." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>$\det=1,\ 2,\ -1$ đều $\neq0$ ⇒ cả ba hệ <b>độc lập tuyến tính</b>.</div><div class="callout">Cả ba ý ≈ 1,5 phút — nhanh hơn Cách 1 nhiều.</div>`,
            say: "Kết luận cách hai. Ba định thức là một, hai, trừ một, đều khác không, nên cả ba hệ độc lập tuyến tính, khớp hoàn toàn với cách một. Cả ba ý chỉ mất khoảng một phút rưỡi. Nhưng cách này không giải thích vì sao, nên khi trình bày em phải nói được câu về tọa độ ở trên, nếu không sẽ bị trừ điểm." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Khôi phục lại e1, e2, e3", title: "Ch. III §1.3, Mệnh đề 2.4 (≈ 1 phút mỗi ý)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với mỗi ý: biểu diễn $e_1,e_2,e_3$ qua hệ mới. Nếu làm được cả ba thì hệ mới sinh ra $W$ (3 chiều).</div>`,
            say: "Cách ba, khôi phục. Em hãy dừng video và thử làm theo cách này trước. Với mỗi ý, tìm cách viết e một, e hai, e ba như tổ hợp tuyến tính của ba vector mới. Nếu làm được thì ba vector mới sinh ra toàn bộ W. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>a) $e_1=f_1$; $\ e_2=f_2-f_1$; $\ e_3=f_3-f_2$.</span></div><div class="callout">Thử: $f_3-f_2=(e_1+e_2+e_3)-(e_1+e_2)=e_3$ ✔</div>`,
            say: "Ý a. Gọi ba vector mới là f một, f hai, f ba. E một chính là f một. E hai bằng f hai trừ f một, vì e một cộng e hai trừ e một. E ba bằng f ba trừ f hai, vì e một cộng e hai cộng e ba trừ, e một cộng e hai. Cả ba e i đều là tổ hợp của f, nên f sinh ra W." },
          { html: R`<div class="step"><b class="n">2</b><span>b) $e_1=\frac12(f_1-f_2+f_3)$, $\ e_2=\frac12(f_1+f_2-f_3)$, $\ e_3=\frac12(-f_1+f_2+f_3)$.</span></div><div class="callout">Thử $e_1$: $(e_1+e_2)-(e_2+e_3)+(e_3+e_1)=2e_1$ ✔</div>`,
            say: "Ý b. Lấy f một trừ f hai cộng f ba, tức e một cộng e hai, trừ e hai cộng e ba, cộng e ba cộng e một. E hai và e ba triệt tiêu từng đôi, còn lại hai e một. Vậy e một bằng một phần hai nhân, f một trừ f hai cộng f ba. Tương tự cho e hai và e ba, với dấu đổi chỗ. Cả ba e i đều viết được qua f." },
          { html: R`<div class="step"><b class="n">3</b><span>c) $e_3=f_3$; $\ e_1=f_2-f_3$; $\ e_2=f_1-f_2+f_3$.</span></div><div class="callout">Thử $e_2$: $(e_1+e_2)-(e_1+e_3)+e_3=e_2$ ✔</div>`,
            say: "Ý c. E ba chính là f ba. E một cộng e ba trừ e ba, nên e một bằng f hai trừ f ba. Còn e hai bằng f một trừ e một, mà e một bằng f hai trừ f ba, nên e hai bằng f một trừ f hai cộng f ba. Thử e hai: e một cộng e hai, trừ e một cộng e ba, cộng e ba, ra đúng e hai. Cả ba e i đều viết được qua f." },
          { html: R`<div class="box thm"><span class="lbl">Kết luận Cách 3</span>$L(f_1,f_2,f_3)\supseteq\{e_1,e_2,e_3\}\Rightarrow L(f)=W$, $\dim W=3$. Hệ sinh gồm đúng 3 vector của không gian 3 chiều ⇒ là cơ sở ⇒ <b>ĐLTT</b> (Mệnh đề 2.4).</div>`,
            say: "Kết luận cách ba. Mỗi hệ f sinh ra các vector e một, e hai, e ba, nên sinh ra toàn bộ không gian W. Mà W có số chiều ba, hệ f chỉ có ba vector. Theo mệnh đề hai chấm bốn, hệ sinh chứa một cơ sở, mà cơ sở có ba phần tử, nên f chính là cơ sở, tức độc lập tuyến tính. Cả ba ý a, b, c đều ĐLTT, khớp với hai cách trước." }
        ]}
      ]},

      /* ================= MẸO HỆ VÒNG ================= */
      { sec: "Mẹo hệ vòng", title: "Hệ vòng e1+e2, ..., en+e1: định thức 1 + (−1)^(n+1)", scenes: [
        { title: "Tổng quát hóa ý b", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Hệ vòng ($n$ vector)</span>$e_1+e_2,\ e_2+e_3,\dots,e_n+e_1$ có định thức hệ số $1+(-1)^{n+1}$.<br>$n$ lẻ: $=2$ ⇒ ĐLTT. $n$ chẵn: $=0$ ⇒ PTTT.</div>`,
            say: "Một mẹo hay: tổng quát ý b. Lấy n vector e một cộng e hai, e hai cộng e ba, cứ thế đến e n cộng e một, xếp vòng tròn. Định thức hệ số bằng một cộng trừ một mũ n cộng một. Khi n lẻ, định thức bằng hai, hệ độc lập tuyến tính. Khi n chẵn, định thức bằng không, hệ phụ thuộc. Với n bằng ba ta được hai, đúng như ý b." },
          { html: R`<div class="box ex"><span class="lbl">$n=4$ chẵn ⇒ PTTT, hệ thức cụ thể</span>$(e_1+e_2)-(e_2+e_3)+(e_3+e_4)-(e_4+e_1)=O$</div><div class="callout">Dấu $+,-,+,-$ xen kẽ làm mọi $e_i$ triệt tiêu từng đôi.</div>`,
            say: "Kiểm với n bằng bốn, chẵn, phải phụ thuộc. Lấy e một cộng e hai, trừ e hai cộng e ba, cộng e ba cộng e bốn, trừ e bốn cộng e một. E hai triệt tiêu, e ba triệt tiêu, e bốn triệt tiêu, e một cũng triệt tiêu với dấu trừ ở cuối. Tổng bằng không, với hệ số không đồng thời bằng không. Còn n lẻ thì dấu xen kẽ không khép kín được, ra hai e một khác không." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "So sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1 Định nghĩa</td><td>III §2.2</td><td>≈ 2 phút/ý</td><td>trình bày chặt chẽ</td></tr><tr><td>2 Định thức</td><td>III §2.5, V</td><td>≈ 30 giây/ý</td><td>kiểm nhanh, hệ lộn xộn</td></tr><tr><td>3 Khôi phục</td><td>III §1.3, 2.4</td><td>≈ 1 phút/ý</td><td>ý tưởng đẹp</td></tr></table>`,
            say: "Bảng so sánh. Cách một, định nghĩa, chương ba mục hai chấm hai, khoảng hai phút mỗi ý, trình bày chặt chẽ nhất. Cách hai, định thức, chương ba mục hai chấm năm và chương năm, khoảng ba mươi giây mỗi ý, dùng để kiểm nhanh. Cách ba, khôi phục, chương ba mục một chấm ba, khoảng một phút mỗi ý, cho ý tưởng đẹp nhưng cần viết nhiều biểu thức." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn cho bài này</span>Thi tự luận: <b>Cách 1</b> cho ý a), c) (hệ gần như tam giác, đọc ngay); ý b) cộng 3 phương trình. <b>Cách 2</b> để <b>kiểm nhanh</b> trước khi viết.</div>`,
            say: "Cách nên chọn khi thi. Dùng cách một để viết bài, vì giám khảo thấy rõ lập luận. Ý a và ý c hệ gần như tam giác nên đọc ngay. Ý b dùng mẹo cộng ba phương trình. Đồng thời dùng cách hai trên giấy nháp để kiểm nhanh, mỗi ý ba mươi giây. Nếu hệ số lộn xộn, ví dụ nhiều vector hơn, thì cách hai là cách duy nhất hợp lý." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung</span>Hệ biểu diễn qua $e_1,\dots,e_n$ ĐLTT ⇒ viết <b>ma trận tọa độ</b>: ĐLTT $\iff\det\neq0$. Để <b>trình bày</b>: gom hệ số và dùng định nghĩa.</div>`,
            say: "Quy tắc chung cho mọi bài dạng này. Trước hết viết ma trận tọa độ, nhìn định thức khác không hay bằng không, để biết đáp số. Rồi trình bày bằng định nghĩa: giả sử tổ hợp bằng không, gom hệ số, dùng tính độc lập của e. Đây là kỹ thuật chuẩn của đề tự luận ở chương ba, và sẽ còn xuất hiện ở các bài về cơ sở." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo 1 — nhìn ma trận tam giác</span>Hệ a) và c): hệ số gần như tam giác ⇒ đọc ngay từng $\lambda$, không cần định thức.</div>`,
            say: "Mẹo thứ nhất. Khi gom hệ số mà có một phương trình chỉ chứa một lam đa, như lam đa ba bằng không ở ý a hay lam đa một bằng không ở ý c, thì đọc ngay và thế dần lên. Hệ tam giác là hệ dễ nhất, không cần định thức, không cần cộng trừ phương trình." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo 2 — hệ vòng</span>$e_1+e_2,\dots,e_n+e_1$: $n$ lẻ ⇒ ĐLTT, $n$ chẵn ⇒ PTTT (định thức $1+(-1)^{n+1}$).</div>`,
            say: "Mẹo thứ hai, hệ vòng. Hệ e một cộng e hai, đến e n cộng e một: n lẻ thì độc lập, n chẵn thì phụ thuộc. Gặp bài có dạng vòng, em nhìn n là biết đáp số, rồi tìm hệ thức bằng dấu xen kẽ cộng trừ nếu n chẵn." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Nếu kết luận PTTT, thay hệ thức vào kiểm. Nếu ĐLTT, thử độc lập bằng cách khôi phục $e_1$ (Cách 3): viết được ⇒ không có vector thừa.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Nếu kết luận phụ thuộc, tìm hệ thức rồi thay vào kiểm xem có ra vector không. Nếu kết luận độc lập, thử khôi phục một vector e i bất kỳ từ hệ mới, như cách ba. Viết được tất cả thì kết luận độc lập đáng tin, vì hệ mới sinh ra không gian ba chiều." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy — “giả sử $e_i$ là cơ sở chính tắc”</span>Không có tọa độ số ⇒ nói: “làm việc theo tọa độ trong cơ sở $(e_1,e_2,e_3)$ của $L(e_1,e_2,e_3)$”.</div>`,
            say: "Bẫy lớn nhất. Không được viết giả sử e i là cơ sở chính tắc, vì đề không nói vậy, e i có thể là hàm số, đa thức, ma trận. Câu đúng là: làm việc theo tọa độ trong cơ sở e một, e hai, e ba của không gian sinh bởi chúng. Chỉ một câu thôi, nhưng cho thấy em hiểu bản chất, và giữ được trọn điểm phần lập luận." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy — quên “không đồng thời bằng 0”</span>Chứng minh ĐLTT: phải cho ra <b>mọi</b> $\lambda_i=0$. Chỉ ra được một $\lambda_i=0$ chưa đủ.</div>`,
            say: "Bẫy cuối. Khi chứng minh độc lập tuyến tính, phải ra được tất cả các lam đa bằng không, không chỉ một hai cái. Ở ý b nhiều bạn cộng ba phương trình, ra tổng bằng không rồi dừng lại. Chưa xong! Phải trừ từng phương trình để lấy từng lam đa riêng. Dừng ở tổng bằng không là thiếu bước." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Nhắc lại những điều cần nhớ", scenes: [
        { title: "Tổng kết bài 9", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a), b), c) đều <b>độc lập tuyến tính</b> (định thức hệ số $1,\ 2,\ -1$).</div><div class="chips"><span class="chip c1">C1: gom hệ số ≈ 2 phút/ý</span><span class="chip c2">C2: $\det$ ≈ 30 giây/ý</span><span class="chip c3">C3: khôi phục $e_i$</span></div>`,
            say: "Tổng kết. Đáp số bài chín: cả ba hệ a, b, c đều độc lập tuyến tính, với định thức hệ số lần lượt là một, hai, trừ một. Ba cách: gom hệ số theo định nghĩa, định thức ma trận tọa độ, và khôi phục e một, e hai, e ba. Cả ba cho cùng một kết luận." },
          { html: R`<div class="box thm"><span class="lbl">Ba điều nhớ</span>1. Không có số ⇒ giả sử tổ hợp $=O$, <b>gom hệ số</b> theo $e_j$, dùng $e_j$ ĐLTT.<br>2. Dùng định thức vì $(e_1,e_2,e_3)$ là <b>cơ sở</b> của $L(e_1,e_2,e_3)$.<br>3. Hệ vòng: $n$ lẻ ĐLTT, $n$ chẵn PTTT.</div>`,
            say: "Ba điều cần nhớ. Một: đề không có số thì giả sử tổ hợp bằng không, gom hệ số theo e j, và dùng tính độc lập của e j. Hai: dùng được định thức vì e một, e hai, e ba là cơ sở của không gian mà chúng sinh ra. Ba: hệ vòng n lẻ thì độc lập, n chẵn thì phụ thuộc. Em hãy làm lại ba ý không nhìn video, rồi thử với hệ vòng n bằng bốn. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
