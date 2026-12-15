/* Video giải bài — Chương 3, d5: Dạng 5 — ví dụ mẫu (Bài 10): tìm tham số để hệ ĐLTT / PTTT, tìm hệ thức liên hệ */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d5"] = {
    id: "g-d5", title: "Dạng 5 — tìm tham số để hệ độc lập hoặc phụ thuộc tuyến tính, tìm hệ thức liên hệ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của dạng 5 (Bài 10)", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 5 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài (Bài 10)</span>Tìm $m$ để $p=2X^2+X+1$, $q=X^2+3X+1$, $r=-2X^2+X+m$ độc lập tuyến tính trong $\mathbb R_2[X]$.</div>`,
            say: "Chào em. Đây là video dạng năm của chương ba: tìm tham số để một hệ vector độc lập hoặc phụ thuộc tuyến tính, và tìm hệ thức liên hệ. Ví dụ mẫu của dạng chính là bài mười. Trong không gian các đa thức bậc nhỏ hơn hoặc bằng hai, cho p bằng hai X bình cộng X cộng một, q bằng X bình cộng ba X cộng một, r bằng trừ hai X bình cộng X cộng m. Tìm m để ba đa thức độc lập tuyến tính." },
          { html: R`<div class="chips"><span class="chip c1">Có <b>tham số</b> $m$</span><span class="chip c2">3 vector, $\dim=3$</span><span class="chip c3">Đáp số dạng $m\neq\dots$</span></div><div class="callout">Video này dạy <b>cả dạng</b>: nhận diện, hai tình huống, các cách giải, bước tìm hệ thức — rồi giải ví dụ.</div>`,
            say: "Video này khác một chút: thầy dạy cả dạng, không chỉ một ví dụ. Thứ tự là: nhận diện dạng, phân biệt hai tình huống, rồi giải ví dụ bằng cả ba cách, sau đó làm bước tìm hệ thức, và cuối cùng thầy minh họa ngắn tình huống thứ hai bằng bài tám. Nếu em muốn thực hành định thức thật chậm với bài này thì xem thêm video của bài mười." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Khi nào là dạng 5? Hai tình huống", scenes: [
        { title: "Dấu hiệu nhận ra dạng 5", kind: "recall", steps: [
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu</span>Các vector chứa tham số $m,\alpha,\beta,\dots$; đề hỏi <b>“tìm tham số để ĐLTT / PTTT”</b>, thường kèm “tìm hệ thức liên hệ”.</div>`,
            say: "Nhận diện dạng năm. Dấu hiệu duy nhất là: các vector có chứa tham số, như m, anpha, bêta, và đề hỏi tìm giá trị tham số để hệ độc lập hoặc phụ thuộc. Đề thường hỏi thêm: tìm hệ thức liên hệ giữa các vector. Khi thấy hai điều đó cùng lúc, em biết đang ở dạng năm." },
          { html: R`<div class="chips"><span class="chip c1">(i) Đúng $n$ vector trong không gian $n$ chiều</span><span class="chip c2">(ii) Ít vector hơn số chiều</span></div><div class="callout">Phân loại ngay: <b>đếm số vector và số chiều</b> — ví dụ này: $3$ vector, $\dim\mathbb R_2[X]=3$ ⇒ tình huống (i).</div>`,
            say: "Dạng năm có hai tình huống, và việc đầu tiên là đếm: bao nhiêu vector, không gian bao nhiêu chiều. Tình huống một: đúng n vector trong không gian n chiều. Tình huống hai: số vector ít hơn số chiều. Ví dụ của chúng ta có ba đa thức, và không gian đa thức bậc nhỏ hơn hoặc bằng hai có số chiều ba. Vậy ví dụ này là tình huống một." },
          { html: R`<div class="box sum"><span class="lbl">Tình huống (i): $n$ vector trong $K^n$</span>Ma trận tọa độ <b>vuông</b> ⇒ có định thức: ĐLTT $\iff\det\neq0$. Hoặc khử Gauss (tham số ở dòng cuối).</div><div class="box sum"><span class="lbl">Tình huống (ii): $k\lt n$</span>Ma trận <b>không vuông</b> ⇒ không có định thức: khử Gauss (hạng $\lt k$) hoặc biểu diễn một vector qua các vector còn lại.</div>`,
            say: "Tình huống một: ma trận tọa độ là ma trận vuông, nên có định thức, độc lập khi và chỉ khi định thức khác không. Cũng có thể khử Gauss. Tình huống hai: ma trận không vuông, như ba vector trong không gian bốn chiều, nên không có định thức của cả ma trận. Khi đó phải khử Gauss, để hạng nhỏ hơn số vector, hoặc biểu diễn một vector qua các vector còn lại." },
          { html: R`<div class="step"><b class="n">1</b><span>Lấy tọa độ (đa thức, ma trận ⇒ vector hệ số)</span></div><div class="step"><b class="n">2</b><span>(i) $\det\neq0$ · (ii) khử Gauss / biểu diễn ⇒ phương trình theo tham số</span></div><div class="step"><b class="n">3</b><span>Thay tham số, giải hệ thuần nhất ⇒ <b>hệ thức</b> $\sum\lambda_ia_i=O$</span></div>`,
            say: "Các bước chung của dạng. Bước một: lấy tọa độ, đa thức hay ma trận thì đổi sang vector hệ số. Bước hai: ở tình huống một dùng định thức khác không, ở tình huống hai khử Gauss hoặc biểu diễn, ra phương trình theo tham số. Bước ba: thay giá trị tham số tìm được, giải hệ thuần nhất để có hệ thức tổng lambda i nhân a i bằng vector không. Ta sẽ làm đủ ba bước với ví dụ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ của dạng 5", scenes: [
        { title: "Tọa độ, định thức, hạng, biểu diễn", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.5 — tọa độ</span>$\mathbb R_2[X]$: cơ sở $(1,X,X^2)$, $\dim=3$; $c+bX+aX^2\leftrightarrow(c,b,a)$. Tương ứng giữ phép toán ⇒ <b>đa thức ĐLTT $\iff$ tọa độ ĐLTT</b>.</div>`,
            say: "Công cụ thứ nhất, chương ba mục hai chấm năm. Đa thức bậc nhỏ hơn hoặc bằng hai có cơ sở một, X, X bình, nên có số chiều ba. Mỗi đa thức c cộng b X cộng a X bình tương ứng với bộ ba c, b, a. Tương ứng này giữ phép cộng và nhân số, nên đa thức độc lập khi và chỉ khi các vector tọa độ độc lập. Đây là bước chuyển bài về không gian vector số." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.5, §3.2 — định thức</span>$n$ vector trong $K^n$ ĐLTT $\iff\det\neq0$. Sarrus (cấp 3): tổng 3 tích xuôi $-$ tổng 3 tích ngược; hoặc khai triển theo dòng/cột.</div>`,
            say: "Công cụ thứ hai, chương năm mục một chấm năm và ba chấm hai. Đúng n vector trong không gian n chiều độc lập khi và chỉ khi định thức ma trận tọa độ khác không. Với cấp ba, tính bằng Sarrus: tổng ba tích xuôi trừ tổng ba tích ngược. Hoặc khai triển theo dòng hay cột, nên chọn dòng có số không hoặc dòng chứa tham số." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.9 · Ch. III §2.6 — khử Gauss, hạng</span>Cộng bội dòng khác: không đổi hạng. $k$ vector ĐLTT $\iff$ hạng $=k$. Khử: <b>không chia</b> cho biểu thức chứa tham số.</div>`,
            say: "Công cụ thứ ba, chương hai mục hai chấm chín và chương ba mục hai chấm sáu. Cộng vào một dòng một bội của dòng khác thì hạng không đổi. K vector độc lập khi và chỉ khi hạng ma trận bằng k. Khi có tham số, đặt dòng chứa tham số xuống cuối và không chia cho biểu thức chứa tham số, vì nó có thể bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 — Nhận xét</span>$p,q$ ĐLTT thì $p,q,r$ PTTT $\iff r=ap+bq$. Khi PTTT, giải hệ thuần nhất $\sum\lambda_ia_i=O$ cho <b>hệ thức</b>.</div>`,
            say: "Công cụ thứ tư, nhận xét ở mục hai chấm hai. Nếu p và q độc lập thì p, q, r phụ thuộc khi và chỉ khi r bằng a p cộng b q. Và khi hệ phụ thuộc, muốn có hệ thức thì giải hệ thuần nhất tổng lambda i nhân a i bằng vector không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Định thức", title: "Đúng 3 vector trong không gian 3 chiều (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lấy tọa độ $p,q,r$ theo $(1,X,X^2)$, xếp 3 dòng, tính định thức bằng Sarrus; nó là biểu thức bậc nhất theo $m$. Giải $\det\neq0$.</div>`,
            say: "Cách một, định thức. Em hãy dừng video và thử làm theo cách này trước. Lấy tọa độ của p, q, r theo cơ sở một, X, X bình, xếp thành ba dòng, tính định thức bằng Sarrus. Kết quả là biểu thức bậc nhất theo m. Rồi giải điều kiện định thức khác không. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$p\leftrightarrow(1,1,2)$; $\ q\leftrightarrow(1,3,1)$; $\ r\leftrightarrow(m,1,-2)$</span></div>$$\Delta=\begin{vmatrix}1&1&2\\1&3&1\\m&1&-2\end{vmatrix}$$`,
            say: "Tọa độ theo thứ tự hệ số tự do, hệ số X, hệ số X bình. Đa thức p: một, một, hai. Đa thức q: một, ba, một. Đa thức r: m, một, trừ hai. Xếp thành ba dòng, ta có định thức delta cấp ba. Tham số m nằm ở một ô duy nhất, là ô ba một." },
          { html: R`<div class="step"><b class="n">2</b><span>Xuôi: $1\cdot3\cdot(-2)+1\cdot1\cdot2+m\cdot1\cdot1=-6+2+m=m-4$</span></div><div class="step"><b class="n">3</b><span>Ngược: $2\cdot3\cdot m+1\cdot1\cdot1+(-2)\cdot1\cdot1=6m+1-2=6m-1$</span></div>`,
            say: "Sarrus. Tổng ba tích xuôi: một nhân ba nhân trừ hai bằng trừ sáu; một nhân một nhân hai bằng hai; m nhân một nhân một bằng m. Cộng lại m trừ bốn. Tổng ba tích ngược: hai nhân ba nhân m bằng sáu m; một nhân một nhân một bằng một; trừ hai nhân một nhân một bằng trừ hai. Cộng lại sáu m trừ một." },
          { html: R`$$\Delta=(m-4)-(6m-1)=-5m-3$$$$-5m-3\neq0\iff m\neq-\frac35$$<div class="callout">Cách 1 ≈ 2 phút. ĐLTT $\iff m\neq-\dfrac35$.</div>`,
            say: "Lấy tổng xuôi trừ cả cụm tổng ngược: m trừ bốn trừ sáu m cộng một, bằng trừ năm m trừ ba. Ba vector độc lập khi và chỉ khi định thức khác không, tức trừ năm m trừ ba khác không, hay m khác trừ ba phần năm. Đó là đáp số, và cách này mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Khử Gauss có tham số", title: "Tham số ở dòng cuối, không chia cho biểu thức chứa m (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xếp $p,q,r$ thành dòng ($r$ cuối). Khử cột 1, rồi cột 2 mà <b>không chia</b> cho biểu thức chứa $m$. Dòng cuối ra gì?</div>`,
            say: "Cách hai, khử Gauss có tham số. Em hãy dừng video và thử làm theo cách này trước. Xếp p, q, r thành dòng, đặt r ở cuối vì chứa tham số. Khử cột một rồi cột hai, nhớ không chia cho biểu thức chứa m. Em quan sát dòng cuối sẽ ra biểu thức nào, và hạng bằng ba khi nào.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2-D_1$: $(0,2,-1)$; $\ D_3-mD_1$: $(0,\ 1-m,\ -2-2m)$</span></div>$$\begin{pmatrix}1&1&2\\0&2&-1\\0&1-m&-2-2m\end{pmatrix}$$`,
            say: "Dòng hai trừ dòng một: một trừ một, ba trừ một, một trừ hai, ra không, hai, trừ một. Dòng ba trừ m lần dòng một: m trừ m bằng không, một trừ m, trừ hai trừ hai m. Ta được ma trận này. Trụ thứ hai là số hai, không chứa m, nên phép khử tiếp theo không cần chia cho biểu thức chứa m." },
          { html: R`<div class="step"><b class="n">2</b><span>$2D_3-(1-m)D_2$: cột 2 $\to0$; cột 3 $\to2(-2-2m)+(1-m)=-5m-3$</span></div>$$\begin{pmatrix}1&1&2\\0&2&-1\\0&0&-5m-3\end{pmatrix}$$`,
            say: "Thay vì chia cho hai, thầy nhân dòng ba với hai rồi trừ một trừ m lần dòng hai. Cột hai: hai nhân một trừ m trừ một trừ m nhân hai, bằng không. Cột ba: hai nhân trừ hai trừ hai m, cộng một trừ m, bằng trừ bốn trừ bốn m cộng một trừ m, bằng trừ năm m trừ ba. Nhân dòng với số hai khác không nên hạng không đổi." },
          { html: R`<div class="callout">Hạng $=3\iff-5m-3\neq0\iff m\neq-\frac35$. Với $m=-\frac35$ dòng cuối $=O$ ⇒ hạng $2$ ⇒ PTTT. ≈ 3 phút — khớp Cách 1.</div>`,
            say: "Hạng bằng ba khi và chỉ khi phần tử cuối trừ năm m trừ ba khác không, tức m khác trừ ba phần năm. Khi m bằng trừ ba phần năm, dòng cuối toàn số không, hạng bằng hai, ba vector phụ thuộc. Khớp với cách một. Biểu thức trừ năm m trừ ba xuất hiện ở cả hai cách, đó là dấu hiệu rằng ta tính đúng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đưa về biểu diễn tuyến tính", title: "Khi nào r thuộc không gian sinh của p, q? (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng tỏ $p,q$ không tỉ lệ. Tìm $a,b$ với $r=ap+bq$ bằng cách so sánh hệ số $X^2$, $X$, hệ số tự do.</div>`,
            say: "Cách ba, đưa về biểu diễn tuyến tính. Em hãy dừng video và thử làm theo cách này trước. Chứng tỏ p và q không tỉ lệ, rồi tìm a, b sao cho r bằng a p cộng b q, bằng cách so sánh hệ số của X bình, của X và hệ số tự do. Hai phương trình đầu cho a, b; phương trình cuối cho điều kiện của m.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$(1,1,2)$ và $(1,3,1)$: tọa độ đầu bằng nhau, tọa độ giữa khác nhau ⇒ không tỉ lệ ⇒ $p,q$ ĐLTT ⇒ PTTT $\iff r=ap+bq$.</span></div>`,
            say: "Bước một: p ứng với một, một, hai; q ứng với một, ba, một. Nếu q bằng k nhân p thì tọa độ đầu cho k bằng một, nhưng tọa độ giữa cho ba bằng một, vô lý. Vậy p và q không tỉ lệ, tức độc lập. Theo nhận xét ở mục hai chấm hai, p, q, r phụ thuộc khi và chỉ khi r bằng a p cộng b q." },
          { html: R`$$X^2:\ 2a+b=-2,\qquad X:\ a+3b=1\ \Rightarrow\ b=\frac45,\ a=-\frac75$$<div class="callout">Từ $a=1-3b$: $2-6b+b=-2\Rightarrow b=\frac45$.</div>`,
            say: "So sánh hệ số. Hệ số X bình: hai a cộng b bằng trừ hai. Hệ số X: a cộng ba b bằng một. Từ phương trình thứ hai, a bằng một trừ ba b. Thế vào phương trình đầu: hai trừ sáu b cộng b bằng trừ hai, tức hai trừ năm b bằng trừ hai, suy ra b bằng bốn phần năm. Khi đó a bằng một trừ mười hai phần năm, bằng trừ bảy phần năm." },
          { html: R`$$m=a+b=-\frac75+\frac45=-\frac35$$<div class="callout">PTTT $\iff m=-\frac35$; vậy ĐLTT $\iff m\neq-\frac35$. Cách 3 ≈ 2 phút, và có luôn $r=-\frac75p+\frac45q$.</div>`,
            say: "Hệ số tự do cho m bằng a cộng b, bằng trừ bảy phần năm cộng bốn phần năm, bằng trừ ba phần năm. Vậy ba đa thức phụ thuộc đúng khi m bằng trừ ba phần năm, và độc lập khi m khác trừ ba phần năm. Cả ba cách cùng đáp số. Cách ba còn cho thêm r bằng trừ bảy phần năm p cộng bốn phần năm q, rất gần với bước hệ thức." }
        ]}
      ]},

      /* ================= BƯỚC CUỐI — HỆ THỨC ================= */
      { sec: "Bước cuối của dạng — tìm hệ thức", title: "Thay m = −3/5, giải hệ thuần nhất (≈ 2 phút)", scenes: [
        { title: "Từ tham số đến hệ thức liên hệ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $m=-\frac35$, giải $\lambda_1p+\lambda_2q+\lambda_3r=0$ (so sánh 3 hệ số) để tìm một hệ thức. Chọn $\lambda_3=5$.</div>`,
            say: "Bước cuối của dạng năm: tìm hệ thức liên hệ. Em hãy dừng video và thử làm theo cách này trước. Thay m bằng trừ ba phần năm, giải lambda một p cộng lambda hai q cộng lambda ba r bằng không bằng cách so sánh ba hệ số. Để tránh phân số, chọn lambda ba bằng năm. Thử xem em ra hệ thức nào.", wait: 90 },
          { html: R`$$\begin{cases}\lambda_1+\lambda_2-\frac35\lambda_3=0\\\lambda_1+3\lambda_2+\lambda_3=0\\2\lambda_1+\lambda_2-2\lambda_3=0\end{cases}$$<div class="callout">Ba phương trình: hệ số tự do, hệ số $X$, hệ số $X^2$.</div>`,
            say: "Ba phương trình ứng với ba hệ số. Hệ số tự do: lambda một cộng lambda hai trừ ba phần năm lambda ba bằng không. Hệ số X: lambda một cộng ba lambda hai cộng lambda ba bằng không. Hệ số X bình: hai lambda một cộng lambda hai trừ hai lambda ba bằng không. Vì m bằng trừ ba phần năm làm định thức bằng không, hệ này có nghiệm khác không." },
          { html: R`<div class="step"><b class="n">1</b><span>$\lambda_3=5$: $\ \lambda_1+\lambda_2=3$ và $\lambda_1+3\lambda_2=-5$</span></div><div class="step"><b class="n">2</b><span>Trừ hai vế: $2\lambda_2=-8\Rightarrow\lambda_2=-4$; $\ \lambda_1=3+4=7$</span></div>`,
            say: "Chọn lambda ba bằng năm. Phương trình đầu: lambda một cộng lambda hai trừ ba bằng không, nên lambda một cộng lambda hai bằng ba. Phương trình hai: lambda một cộng ba lambda hai cộng năm bằng không, nên lambda một cộng ba lambda hai bằng trừ năm. Trừ hai phương trình: hai lambda hai bằng trừ tám, lambda hai bằng trừ bốn. Rồi lambda một bằng ba cộng bốn, bằng bảy." },
          { html: R`<div class="step"><b class="n">3</b><span>Thử phương trình thứ ba: $2\cdot7-4-2\cdot5=14-4-10=0$ ✔</span></div>$$7p-4q+5r=0$$`,
            say: "Thử phương trình thứ ba, phương trình chưa dùng. Hai nhân bảy bằng mười bốn, trừ bốn, trừ hai nhân năm bằng mười, ra không. Đúng. Hệ thức liên hệ là bảy p trừ bốn q cộng năm r bằng không, khi m bằng trừ ba phần năm. Đây là bước cuối của dạng năm, và em thấy nó trùng với cách ba: r bằng trừ bảy phần năm p cộng bốn phần năm q, nhân năm lên." }
        ]}
      ]},

      /* ================= TÌNH HUỐNG (ii) ================= */
      { sec: "Tình huống (ii) — hướng làm Bài 8", title: "Ít vector hơn số chiều: minh họa ngắn", scenes: [
        { title: "Không có định thức vuông thì làm sao?", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 8</span>Trong $\mathbb R^4$: $x=(1,2,\alpha,1)$, $y=(\alpha,1,2,3)$, $z=(0,1,\beta,0)$. Tìm $\alpha,\beta$ để $x,y,z$ PTTT; tìm hệ thức.</div><div class="callout">$3$ vector, $\dim=4$ ⇒ ma trận $3\times4$ — <b>không có định thức</b>.</div>`,
            say: "Bây giờ minh họa ngắn tình huống thứ hai bằng bài tám. Trong R bốn cho x bằng một, hai, anpha, một; y bằng anpha, một, hai, ba; z bằng không, một, bêta, không. Tìm anpha, bêta để phụ thuộc, rồi hệ thức. Ba vector trong bốn chiều, ma trận ba nhân bốn, không có định thức của cả ma trận, nên Cách một bằng định thức vuông không dùng được ở đây." },
          { html: R`<div class="chips"><span class="chip c1">Khử Gauss: hạng $\lt3$</span><span class="chip c2">Định thức con cấp 3: cả 4 cái $=0$</span><span class="chip c3">Biểu diễn $y=ax+cz$</span></div>`,
            say: "Có ba hướng. Hướng một: khử Gauss, đòi hạng nhỏ hơn ba. Hướng hai: dùng định thức con cấp ba, phải cả bốn định thức cùng bằng không. Hướng ba: nhận ra hai vector hiển nhiên độc lập, rồi viết vector còn lại theo chúng. Ba hướng này đều giải đầy đủ trong video của bài tám." },
          { html: R`<div class="box sum"><span class="lbl">Nhìn nhanh Bài 8</span>$z$ có hai tọa độ $0$ ⇒ $x,z$ hiển nhiên ĐLTT ⇒ PTTT $\iff y=ax+cz$. Tọa độ 1 và 4 chỉ chứa $a$ ⇒ ra $\alpha$ ngay. Chi tiết: <b>xem video Bài 8</b>.</div>`,
            say: "Cách nhanh nhất cho bài tám: vector z có hai tọa độ bằng không, nên x và z hiển nhiên độc lập. Khi đó phụ thuộc khi và chỉ khi y bằng a x cộng c z. Tọa độ thứ nhất và thứ tư của z bằng không, nên mỗi tọa độ đó chỉ chứa ẩn a, từ đó ra anpha ngay. Thầy không giải trọn ở đây, em xem video bài tám để thấy từng bước. Điểm cần nhớ là quy tắc chung của tình huống hai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 định thức</td><td>Ch. V §1.5, §3.2</td><td>≈ 2 phút</td><td>🏆 $n$ vector trong $K^n$</td></tr><tr><td>2 khử Gauss</td><td>Ch. II §2.9</td><td>≈ 3 phút</td><td>Tham số nhiều chỗ</td></tr><tr><td>3 biểu diễn</td><td>Ch. III §2.2</td><td>≈ 2 phút</td><td>Ít vector hơn số chiều; cần hệ thức</td></tr></table>`,
            say: "Bảng so sánh. Cách một, định thức, khoảng hai phút. Cách hai, khử Gauss, khoảng ba phút, dài hơn vì hai phép khử. Cách ba, biểu diễn tuyến tính, khoảng hai phút và cho luôn hệ thức. Với ví dụ này, ba cách không chênh nhiều, nhưng với bài tám thì cách ba nhanh gấp đôi các cách khác." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: đúng 3 vector trong không gian 3 chiều ⇒ một định thức cấp 3, ra ngay $m\neq-\frac35$. Cần hệ thức ⇒ thêm bước giải hệ thuần nhất ($7p-4q+5r=0$).</div>`,
            say: "Cho ví dụ này, cách nên chọn là cách một: ba vector trong không gian ba chiều, tính một định thức cấp ba, ra ngay điều kiện m khác trừ ba phần năm. Nếu đề hỏi thêm hệ thức, làm thêm bước giải hệ thuần nhất tại m bằng trừ ba phần năm, ra bảy p trừ bốn q cộng năm r bằng không. Cách hai chỉ dùng khi định thức có tham số ở nhiều chỗ, khó khai triển." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc cho cả dạng 5</span>① Đếm số vector và số chiều. ② $n$ vector trong $K^n$ ⇒ <b>định thức</b>. ③ Ít vector hơn ⇒ chọn vector hiển nhiên ĐLTT, <b>biểu diễn</b> vector còn lại; không có ⇒ Gauss. ④ Cần hệ thức ⇒ giải hệ thuần nhất.</div>`,
            say: "Quy tắc cho cả dạng năm. Một: đếm số vector và số chiều. Hai: đúng n vector trong không gian n chiều thì định thức. Ba: ít vector hơn số chiều thì chọn vector hiển nhiên độc lập rồi biểu diễn vector còn lại, nếu không có vector nào đẹp thì khử Gauss. Bốn: đề cần hệ thức thì giải hệ thuần nhất ở giá trị tham số vừa tìm. Thuộc bốn dòng này là đủ để làm mọi bài dạng năm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: quy mọi thứ về tọa độ</span>Đa thức, ma trận ⇒ <b>vector tọa độ</b> theo cơ sở chính tắc. Chọn một thứ tự, ví dụ $(1,X,X^2)$, và giữ nguyên cho mọi vector.</div>`,
            say: "Mẹo thứ nhất. Gặp đa thức hay ma trận, đổi ngay sang vector tọa độ theo cơ sở chính tắc, rồi mới tính. Chọn một thứ tự, ví dụ một, X, X bình, và giữ nguyên cho mọi vector. Đổi thứ tự giữa chừng làm sai định thức. Nhờ bước này mọi bài dạng năm trở về bài toán về vector số." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: lấy $m=0$</span>$m=0$: khai triển cột 1: $1\cdot(-6-1)-1\cdot(-2-2)=-3$. Công thức $-5m-3$ tại $m=0$ cũng ra $-3$ ✔. Thế $m=-\frac35$: $-5(-\frac35)-3=0$ ✔.</div>`,
            say: "Mẹo thứ hai, thử lại hai mươi giây. Thay m bằng không vào định thức và khai triển theo cột một, dòng ba có số không nên chỉ còn hai số hạng: trừ bảy và cộng bốn, tổng trừ ba. Công thức trừ năm m trừ ba tại m bằng không cũng ra trừ ba. Rồi thế m bằng trừ ba phần năm: ba trừ ba bằng không, đúng. Hai phép thử rất nhanh mà bắt được đa số lỗi." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử hệ thức 10 giây</span>$7p-4q+5r$ với $m=-\frac35$: hệ số tự do $7-4-3=0$; $X$: $7-12+5=0$; $X^2$: $14-4-10=0$ ✔</div>`,
            say: "Mẹo thứ ba: thử hệ thức trong mười giây bằng cách thay vào ba hệ số. Hệ số tự do: bảy trừ bốn, cộng năm nhân trừ ba phần năm, tức bảy trừ bốn trừ ba, bằng không. Hệ số X: bảy trừ mười hai cộng năm bằng không. Hệ số X bình: mười bốn trừ bốn trừ mười bằng không. Cả ba đúng thì hệ thức đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Hỏi ĐLTT ⇒ đáp số “$m\neq\dots$”, không phải “$m=\dots$”.<br>• Khử Gauss: <b>không chia</b> cho $1-m$ (có thể $=0$).<br>• Sarrus: trừ <b>cả cụm</b> tổng ngược.<br>• Dùng “$\det$” cho ma trận <b>không vuông</b> (tình huống (ii)) — sai.</div>`,
            say: "Các bẫy hay gặp ở dạng năm. Một: đề hỏi độc lập thì đáp số là m khác một giá trị, không phải m bằng. Hai: khi khử Gauss, không chia cho một trừ m, vì tại m bằng một biểu thức bằng không, phép chia vô nghĩa. Ba: Sarrus phải trừ cả cụm tổng ngược. Bốn: nhầm lẫn viết định thức cho ma trận không vuông ở tình huống hai, vì ma trận ba nhân bốn không có định thức." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ dạng 5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ (Bài 10)</span>$p,q,r$ ĐLTT $\iff m\neq-\dfrac35$. Khi $m=-\dfrac35$: $7p-4q+5r=0$.</div><div class="chips"><span class="chip c1">(i) $n$ vector trong $K^n$ ⇒ $\det$</span><span class="chip c2">(ii) ít vector hơn ⇒ Gauss / biểu diễn</span><span class="chip c3">Cuối: giải hệ thuần nhất</span></div>`,
            say: "Tóm tắt dạng năm. Đáp số của ví dụ: ba đa thức độc lập tuyến tính khi và chỉ khi m khác trừ ba phần năm, và khi m bằng trừ ba phần năm có hệ thức bảy p trừ bốn q cộng năm r bằng không. Về dạng: tình huống một thì định thức, tình huống hai thì khử Gauss hoặc biểu diễn, bước cuối giải hệ thuần nhất để ra hệ thức." },
          { html: R`<div class="callout">🎯 Đề thi dạng 5: <b>đếm số vector và số chiều</b> trước · $n$ vector trong $K^n$ ⇒ định thức (đọc từng tích, trừ cả cụm) · ít hơn ⇒ biểu diễn vector còn lại · không chia cho biểu thức chứa tham số · thử lại bằng giá trị cụ thể.</div>`,
            say: "Chiến lược thi. Việc đầu tiên là đếm số vector và số chiều. Đủ n vector thì định thức, đọc từng tích, trừ cả cụm. Ít hơn số chiều thì biểu diễn vector còn lại qua các vector hiển nhiên độc lập. Không bao giờ chia cho biểu thức chứa tham số. Và thử lại bằng một giá trị cụ thể của tham số. Em hãy làm lại ví dụ rồi xem tiếp video bài mười và bài tám để luyện sâu hơn." }
        ]}
      ]}
    ]
  };
})();
