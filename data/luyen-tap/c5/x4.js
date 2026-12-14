/* Video giải bài — Chương 5, x4: Bài bổ sung — Hạng theo tham số bằng phương pháp tử thức */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/x4"] = {
    id: "g-x4", title: "Bài bổ sung 4 — tìm hạng theo tham số m bằng phương pháp tử thức: trình bày chuẩn mực từng bước", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 4</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm hạng của $$A=\begin{pmatrix}1&2&3\\2&4&m\\1&1&1\end{pmatrix}$$ theo tham số $m$ <b>bằng phương pháp tử thức</b>.</div>`,
            say: "Chào em. Đây là video của bài bổ sung bốn, chương năm. Đề cho ma trận A cấp ba có tham số m. Dòng một là một, hai, ba. Dòng hai là hai, bốn, m. Dòng ba là một, một, một. Yêu cầu: tìm hạng của A theo tham số m, bằng phương pháp tử thức. Video này trình bày thật chuẩn mực, từng bước một, đúng như bài làm em cần viết trong bài thi tự luận." },
          { html: R`<div class="chips"><span class="chip c1">Vuông $3\times3$</span><span class="chip c2">Tham số $m$ ở ô $(2,3)$</span><span class="chip c3">Đề bắt buộc “phương pháp tử thức”</span></div><div class="callout">Từ khóa “<b>bằng phương pháp tử thức</b>”: bài làm phải có <b>định thức</b> và <b>tử thức cấp thấp hơn</b> — không được chỉ khử Gauss rồi ghi đáp số.</div>`,
            say: "Thầy gạch chân ba điều. Một: ma trận vuông cấp ba. Hai: tham số m ở dòng hai cột ba. Ba, quan trọng nhất: đề yêu cầu bằng phương pháp tử thức. Nghĩa là bài làm phải xuất hiện định thức và tử thức cấp thấp hơn. Nếu em chỉ khử Gauss rồi ghi đáp số, dù đúng, giáo viên chấm vẫn có thể trừ điểm vì không theo yêu cầu của đề." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 13 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 13 — hạng bằng tử thức</span>Có tham số ⇒ <b>tính định thức lớn nhất theo tham số</b> ⇒ xét riêng giá trị làm nó bằng 0 ⇒ tìm tử thức cấp thấp hơn khác 0.</div><div class="callout">Bài này cùng ma trận với ví dụ mẫu Dạng 13; ở đây ta tập trung <b>cách viết bài</b>.</div>`,
            say: "Nhận diện. Bài này thuộc dạng mười ba. Có tham số thì ta tính định thức lớn nhất theo tham số, xét riêng giá trị làm định thức bằng không, rồi tìm tử thức cấp thấp hơn khác không. Ma trận trùng với ví dụ mẫu của video dạng mười ba, nhưng video này tập trung vào cách viết bài thật chuẩn, và cách tìm tử thức khác không một cách có hệ thống." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tử thức — Ch. V §4.3</span><span class="chip c2">Cách 2: khử Gauss — Ch. II</span><span class="chip c3">Cách 3: nhìn quan hệ dòng, cột — Ch. III</span></div>`,
            say: "Bài này có ba cách. Cách một, tử thức, mục bốn chấm ba chương năm, cũng là cách đề yêu cầu. Cách hai, khử Gauss về bậc thang, chương hai. Cách ba, nhìn quan hệ giữa các dòng hoặc các cột, kiến thức chương ba về độc lập tuyến tính. Hai cách sau dùng để kiểm tra đáp số của cách một rất tốt." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Tử thức, hạng, khử Gauss, độc lập tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §4.3 — Tử thức và hạng</span>Tử thức cấp $k$: định thức của ma trận con $k\times k$ (giao của $k$ dòng, $k$ cột).$$\operatorname{rank}A=r\iff\exists\text{ tử thức cấp }r\neq0\ \text{và mọi tử thức cấp }r+1=0$$</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục bốn chấm ba. Tử thức cấp k là định thức của ma trận con vuông cấp k, tạo bởi giao của k dòng và k cột. Hạng của A bằng r khi và chỉ khi tồn tại một tử thức cấp r khác không, và mọi tử thức cấp r cộng một đều bằng không. Với ma trận vuông cấp ba, tử thức cấp ba duy nhất chính là định thức của A." },
          { html: R`<div class="box thm"><span class="lbl">Hệ quả cho ma trận vuông cấp 3</span>$\det A\neq0\Rightarrow\operatorname{rank}=3$.<br>$\det A=0\Rightarrow\operatorname{rank}\le2$; có tử thức cấp 2 $\neq0$ ⇒ hạng $=2$; mọi tử thức cấp 2 $=0$ ⇒ hạng $\le1$.</div>`,
            say: "Hệ quả dùng ngay. Với ma trận vuông cấp ba: nếu định thức khác không thì hạng bằng ba. Nếu định thức bằng không thì hạng nhiều nhất là hai. Khi đó, nếu tìm được một tử thức cấp hai khác không thì hạng đúng bằng hai. Còn nếu mọi tử thức cấp hai đều bằng không thì hạng nhiều nhất là một. Đây chính là khung lập luận của bài này." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo dòng 3</span>$\det A=a_{31}C_{31}+a_{32}C_{32}+a_{33}C_{33}$, $C_{ij}=(-1)^{i+j}\det A_{ij}$. Dấu dòng 3: $+\ -\ +$.</div><div class="box thm"><span class="lbl">Ch. II, Ch. III</span>Biến đổi dòng sơ cấp không đổi hạng; hạng $=$ số dòng (cột) ĐLTT.</div>`,
            say: "Hai công cụ nữa. Để tính định thức bài này thầy dùng khai triển theo dòng ba, mục ba chấm hai, vì dòng ba là một, một, một khá gọn. Định thức bằng tổng của phần tử nhân phần bù đại số, với dấu theo bàn cờ. Và cho cách hai, cách ba: các phép biến đổi dòng sơ cấp không làm đổi hạng, và hạng bằng số dòng hoặc số cột độc lập tuyến tính." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Phương pháp tử thức", title: "Định thức theo tham số, rồi xét riêng giá trị làm định thức bằng 0 (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det A$ theo $m$. Kết luận hạng khi $\det A\neq0$. Khi $\det A=0$: thay $m$, tìm một tử thức cấp 2 khác 0.</div>`,
            say: "Cách một, phương pháp tử thức. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của A theo m, bằng khai triển hoặc Sarrus. Chỉ ra những m làm định thức khác không thì hạng bằng mấy. Với giá trị m làm định thức bằng không, thay vào ma trận và tìm một tử thức cấp hai khác không. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển $\det A$ theo dòng 3 $(1,1,1)$</span></div>$$\det A=1\cdot C_{31}+1\cdot C_{32}+1\cdot C_{33}$$`,
            say: "Bước một. Chọn dòng ba, gồm ba số một, vì các hệ số bằng một làm phép nhân gọn. Định thức bằng a ba một nhân phần bù C ba một, cộng a ba hai nhân C ba hai, cộng a ba ba nhân C ba ba. Cả ba hệ số a ba j đều bằng một, nên định thức đơn giản là tổng của ba phần bù đại số." },
          { html: R`$$C_{31}=+\begin{vmatrix}2&3\\4&m\end{vmatrix}=2m-12$$$$C_{32}=-\begin{vmatrix}1&3\\2&m\end{vmatrix}=-(m-6)=6-m$$$$C_{33}=+\begin{vmatrix}1&2\\2&4\end{vmatrix}=4-4=0$$`,
            say: "Bước hai, từng phần bù đại số. C ba một: bỏ dòng ba, cột một, còn hai, ba ở trên và bốn, m ở dưới, dấu cộng, bằng hai m trừ mười hai. C ba hai: bỏ dòng ba, cột hai, còn một, ba và hai, m, dấu trừ, nên bằng trừ của m trừ sáu, tức sáu trừ m. C ba ba: bỏ dòng ba, cột ba, còn một, hai và hai, bốn, dấu cộng, bằng bốn trừ bốn, bằng không." },
          { html: R`$$\det A=(2m-12)+(6-m)+0=m-6$$<div class="callout">Hai giá trị cần xét: $\det A\neq0\iff m\neq6$.</div>`,
            say: "Bước ba, cộng lại. Hai m trừ mười hai, cộng sáu trừ m, cộng không, bằng m trừ sáu. Vậy định thức A bằng m trừ sáu. Nó bằng không khi và chỉ khi m bằng sáu. Như vậy ta chia hai trường hợp: m khác sáu, và m bằng sáu." },
          { html: R`<div class="box sum"><span class="lbl">Trường hợp $m\neq6$</span>$\det A=m-6\neq0$ ⇒ tồn tại tử thức cấp 3 khác 0 ⇒ $\operatorname{rank}A=3$.</div>`,
            say: "Trường hợp một: m khác sáu. Định thức A khác không, tức là có một tử thức cấp ba khác không. Ma trận chỉ có ba dòng nên không có tử thức cấp bốn. Theo mệnh đề, hạng của A bằng ba." },
          { html: R`<div class="box q"><span class="lbl">Trường hợp $m=6$</span>$$A=\begin{pmatrix}1&2&3\\2&4&6\\1&1&1\end{pmatrix},\quad\det A=0\Rightarrow\operatorname{rank}A\le2$$</div>`,
            say: "Trường hợp hai: m bằng sáu. Thay vào, dòng hai là hai, bốn, sáu. Định thức A bằng không, nghĩa là mọi tử thức cấp ba đều bằng không, nên hạng nhiều nhất là hai. Việc cần làm: tìm một tử thức cấp hai khác không. Thầy sẽ làm có hệ thống, bắt đầu từ phần tử góc trên trái." },
          { html: R`<div class="step"><b class="n">4</b><span>Bắt đầu từ $a_{11}=1\neq0$ (tử thức cấp 1) ⇒ $\operatorname{rank}\ge1$.</span></div><div class="callout">Bao quanh $a_{11}$: thử $\begin{vmatrix}1&2\\2&4\end{vmatrix}=0$ — <b>bằng 0, chưa kết luận gì!</b> Thử tiếp.</div>`,
            say: "Bước bốn. Phần tử a một một bằng một khác không, là một tử thức cấp một khác không, nên hạng ít nhất là một. Bây giờ xét các tử thức cấp hai bao quanh nó. Thử dòng một, hai và cột một, hai: một, hai, hai, bốn. Định thức bằng bốn trừ bốn, bằng không. Một tử thức bằng không chưa nói lên điều gì cả, vì còn các tử thức bao quanh khác. Em đừng vội kết luận hạng bằng một." },
          { html: R`$$\begin{vmatrix}1&2\\1&1\end{vmatrix}=1\cdot1-2\cdot1=-1\neq0$$<div class="callout">Dòng 1, 3; cột 1, 2. Tử thức cấp 2 khác 0 ⇒ $\operatorname{rank}A\ge2$. Kết hợp $\le2$ ⇒ <b>$\operatorname{rank}A=2$</b>.</div>`,
            say: "Thử dòng một, dòng ba và cột một, cột hai: một, hai ở trên và một, một ở dưới. Định thức bằng một nhân một trừ hai nhân một, bằng trừ một. Khác không. Vậy hạng ít nhất là hai. Kết hợp với hạng nhiều nhất là hai ở trên, hạng bằng hai. Em thấy rõ vì sao phải thử tử thức khác: tử thức đầu tiên bằng không vì nó nằm trên hai dòng tỉ lệ." },
          { html: R`<div class="box sum"><span class="lbl">Mẫu trình bày bài thi</span>$\det A=m-6$.<br>• $m\neq6$: $\det A\neq0$ ⇒ $\operatorname{rank}A=3$.<br>• $m=6$: $\det A=0$ nhưng $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$ ⇒ $\operatorname{rank}A=2$.</div><div class="callout">Cách 1 ≈ 4 phút khi viết đủ ý như trên.</div>`,
            say: "Đây là mẫu trình bày bài thi gọn gàng. Thứ nhất, định thức A bằng m trừ sáu. Thứ hai, với m khác sáu, định thức khác không, nên hạng bằng ba. Thứ ba, với m bằng sáu, định thức bằng không nhưng có tử thức cấp hai bằng trừ một khác không, nên hạng bằng hai. Chỉ ba dòng, nhưng đủ hai trường hợp và đủ lập luận. Viết thế này em được điểm tối đa." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Khử Gauss", title: "Bậc thang với trụ cuối phụ thuộc tham số (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$D_2-2D_1$, $D_3-D_1$, rồi đổi chỗ để thành bậc thang; đếm số dòng khác 0 theo $m$.</div>`,
            say: "Cách hai, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Lấy dòng hai trừ hai lần dòng một, dòng ba trừ dòng một, sắp thành bậc thang, rồi đếm số dòng khác không tùy theo m. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$D_2-2D_1=(0,0,m-6),\qquad D_3-D_1=(0,-1,-2)$$`,
            say: "Dòng hai trừ hai lần dòng một: hai trừ hai bằng không, bốn trừ bốn bằng không, m trừ sáu. Dòng ba trừ dòng một: một trừ một bằng không, một trừ hai bằng trừ một, một trừ ba bằng trừ hai. Các phép này không đổi hạng." },
          { html: R`$$\begin{pmatrix}1&2&3\\0&-1&-2\\0&0&m-6\end{pmatrix}$$<div class="callout">$m\neq6$: 3 dòng khác 0 ⇒ hạng $3$. $m=6$: dòng cuối $=0$ ⇒ hạng $2$.</div>`,
            say: "Đổi chỗ dòng hai và dòng ba, ta được ma trận bậc thang với ba trụ là một, trừ một, m trừ sáu. Nếu m khác sáu thì ba dòng đều khác không, hạng bằng ba. Nếu m bằng sáu thì dòng cuối bằng không, còn hai dòng khác không, hạng bằng hai. Kết quả trùng cách một, và trụ cuối m trừ sáu chính là định thức đã tính." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Nhìn quan hệ dòng, cột", title: "Dòng tỉ lệ và cột phụ thuộc (≈ 1–2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khi $m=6$, dòng 2 liên hệ thế nào với dòng 1? Còn cột 3 có là tổ hợp của cột 1, 2 không?</div>`,
            say: "Cách ba, nhìn quan hệ. Em hãy dừng video và thử làm theo cách này trước. Khi m bằng sáu, so sánh dòng hai với dòng một. Sau đó thử xem cột ba có biểu diễn được qua cột một và cột hai hay không, và điều đó xảy ra khi nào.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$m=6$: dòng 2 $=(2,4,6)=2\cdot(1,2,3)$ ⇒ phụ thuộc ⇒ $\operatorname{rank}\le2$.</span></div><div class="callout">Dòng 1 $(1,2,3)$ và dòng 3 $(1,1,1)$ không tỉ lệ ⇒ ĐLTT ⇒ $\operatorname{rank}\ge2$ ⇒ hạng $2$.</div>`,
            say: "Khi m bằng sáu, dòng hai bằng hai lần dòng một, nên hai dòng phụ thuộc và hạng nhiều nhất là hai. Dòng một là một, hai, ba và dòng ba là một, một, một không tỉ lệ nên độc lập, hạng ít nhất là hai. Vậy hạng bằng hai. Chỉ mất ba mươi giây, nhưng đây mới là trường hợp m bằng sáu." },
          { html: R`<div class="step"><b class="n">2</b><span>Cột 3 $=\alpha\,c_1+\beta\,c_2$?</span></div>$$\begin{cases}\alpha+2\beta=3&\text{(dòng 1)}\\\alpha+\beta=1&\text{(dòng 3)}\end{cases}\Rightarrow\beta=2,\ \alpha=-1$$`,
            say: "Bước hai, cho trường hợp m khác sáu. Hai cột đầu c một là một, hai, một và c hai là hai, bốn, một không tỉ lệ nên độc lập. Hỏi cột ba có bằng alpha nhân c một cộng beta nhân c hai không. Đọc theo dòng một: alpha cộng hai beta bằng ba. Đọc theo dòng ba: alpha cộng beta bằng một. Trừ hai phương trình: beta bằng hai, rồi alpha bằng trừ một." },
          { html: R`<div class="callout">Dòng 2 đòi hỏi: $2\alpha+4\beta=-2+8=6=m$.</div><div class="box sum">Vậy $c_3\in\operatorname{span}(c_1,c_2)\iff m=6$. $m=6$: hạng $2$; $m\neq6$: 3 cột ĐLTT ⇒ hạng $3$.</div>`,
            say: "Phương trình dòng hai đòi hỏi hai alpha cộng bốn beta bằng m, tức là trừ hai cộng tám, bằng sáu, phải bằng m. Vậy cột ba là tổ hợp của hai cột đầu khi và chỉ khi m bằng sáu. Khi m bằng sáu hạng bằng hai. Khi m khác sáu, cột ba nằm ngoài, ba cột độc lập, hạng bằng ba. Lập luận này hơi dài nhưng cho đáp số đầy đủ, không cần tính định thức." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Tử thức</td><td>Ch. V §4.3</td><td>≈ 2–4 phút</td><td>Đề yêu cầu; vuông + tham số</td></tr><tr><td>2. Khử Gauss</td><td>Ch. II</td><td>≈ 2 phút</td><td>Để kiểm; không vuông</td></tr><tr><td>3. Nhìn dòng/cột</td><td>Ch. III</td><td>≈ 0,5–2 phút</td><td>Kiểm nhanh $m=6$</td></tr></table>`,
            say: "Bảng so sánh. Cách một, tử thức, hai đến bốn phút tùy cách viết, bắt buộc theo đề. Cách hai, khử Gauss, khoảng hai phút, dùng để kiểm. Cách ba, nhìn dòng và cột, nửa phút đến hai phút, dùng để kiểm nhanh trường hợp m bằng sáu. Ba cách chênh nhau không nhiều về thời gian, nên điều quyết định là đề yêu cầu gì." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề ghi “bằng phương pháp tử thức” ⇒ <b>Cách 1</b> (cũng là nhanh nhất cho ma trận vuông có tham số: một $\det=m-6$ cho cả hai trường hợp). Cách 2, 3 chỉ để <b>kiểm trong nháp</b>.</div>`,
            say: "Cho bài này, cách tối ưu là cách một. Đề yêu cầu phương pháp tử thức, và ngay cả khi đề không yêu cầu, ma trận vuông có tham số vẫn rất hợp với tử thức, vì một định thức m trừ sáu cho ngay cả hai trường hợp. Cách hai và cách ba chỉ để em nháp kiểm tra: khử Gauss một phút, hoặc nhìn dòng hai bằng hai lần dòng một khi m bằng sáu." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Ma trận vuông có tham số ⇒ $\det$ theo tham số, xét riêng nghiệm.<br>② Khi $\det=0$: tìm tử thức cấp thấp hơn khác 0, tránh ô chứa tham số.<br>③ Không vuông ⇒ khử Gauss.<br>④ Nháp bằng cách nhanh để kiểm.</div>`,
            say: "Quy tắc chung. Một: ma trận vuông có tham số thì tính định thức theo tham số và xét riêng các nghiệm của nó. Hai: khi định thức bằng không, tìm tử thức cấp thấp hơn khác không, ưu tiên các ô không chứa tham số. Ba: ma trận không vuông thì khử Gauss. Bốn: luôn nháp bằng một cách nhanh để kiểm tra đáp số." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm $\det A$ bằng Sarrus (20 giây)</span>Xuôi: $4+6+2m=10+2m$. Ngược: $12+m+4=16+m$.$$\det A=(10+2m)-(16+m)=m-6\ \checkmark$$</div>`,
            say: "Mẹo thứ nhất, kiểm định thức bằng cách tính lại với Sarrus, hai mươi giây. Ba tích xuôi là bốn, sáu và hai m, tổng mười cộng hai m. Ba tích ngược là mười hai, m và bốn, tổng mười sáu cộng m. Hiệu là m trừ sáu. Hai cách khác nhau cùng ra m trừ sáu thì rất đáng tin. Em còn có thể thử bằng một giá trị: với m bằng không, định thức bằng trừ sáu." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Dự đoán giá trị đặc biệt</span>Khi nào dòng 2 $(2,4,m)$ <b>tỉ lệ</b> với dòng 1 $(1,2,3)$? Khi $m=6$. Đó chính là nghiệm của $\det A$ ⇒ <b>nhìn là đoán được giá trị cần xét riêng</b>.</div>`,
            say: "Mẹo thứ hai, đoán trước giá trị đặc biệt. Nhìn dòng hai là hai, bốn, m so với dòng một là một, hai, ba: hai phần tử đầu gấp đôi, nên hai dòng tỉ lệ khi m bằng sáu. Giá trị đó chính là nghiệm của định thức. Khi gặp tham số nằm ở dòng gần như tỉ lệ với một dòng khác, em đoán được ngay giá trị cần xét riêng, và dùng để kiểm kết quả định thức." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Cột cũng cho thấy $m=6$</span>$c_1=(1,2,1)$, $c_2=(2,4,1)$, $c_3=(3,m,1)$. $2c_2-c_1=(3,6,1)$: bằng $c_3$ đúng khi $m=6$ — cột lập thành cấp số cộng.</div>`,
            say: "Mẹo thứ ba, nhìn cột. Hai lần cột hai trừ cột một bằng ba, sáu, một. Cột ba là ba, m, một. Hai cột này bằng nhau đúng khi m bằng sáu. Nói cách khác, khi m bằng sáu, ba cột lập thành cấp số cộng, và đó là lý do định thức triệt tiêu. Một giá trị m được kiểm theo ba cách khác nhau, em sẽ rất yên tâm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chưa xét riêng $m=6$ mà kết luận hạng.<br>• Thấy tử thức $\begin{vmatrix}1&2\\2&4\end{vmatrix}=0$ rồi kết luận hạng 1 — <b>sai</b>: phải xét <b>mọi</b> tử thức cấp 2.<br>• Khi $m=6$ quên kiểm tử thức cấp 2 khác 0.<br>• Sai dấu phần bù $C_{32}$ (dấu $-$).</div>`,
            say: "Các bẫy hay gặp. Một: chưa xét riêng m bằng sáu mà kết luận hạng. Hai: thấy tử thức một, hai, hai, bốn bằng không rồi kết luận hạng bằng một, sai, vì phải xét mọi tử thức cấp hai, mà ta vừa thấy có một tử thức bằng trừ một. Ba: khi m bằng sáu mà quên kiểm tử thức cấp hai khác không, thì không đủ lập luận. Bốn: sai dấu phần bù đại số C ba hai, vì ô ba hai mang dấu trừ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài bổ sung 4", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\det A=m-6$.<br>$m\neq6$: $\operatorname{rank}A=3$. $m=6$: $\operatorname{rank}A=2$ (tử thức $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$).</div><div class="callout">Tử thức ≈ 2–4 phút (theo đề) · Gauss ≈ 2 phút · nhìn dòng/cột ≈ 1 phút.</div>`,
            say: "Tóm tắt bài bổ sung bốn. Định thức A bằng m trừ sáu. Khi m khác sáu, hạng bằng ba. Khi m bằng sáu, định thức bằng không nhưng tử thức cấp hai một, hai, một, một bằng trừ một khác không, nên hạng bằng hai. Cách một, theo yêu cầu đề, mất hai đến bốn phút. Cách hai và cách ba nhanh hơn, dùng để kiểm tra." },
          { html: R`<div class="callout">🎯 Đề thi “bằng tử thức”: tính $\det$ theo tham số → chia trường hợp → tìm tử thức cấp thấp hơn khác 0 (tránh ô chứa tham số). Nhớ: một tử thức bằng 0 chưa đủ kết luận. Kiểm bằng Gauss hoặc nhìn dòng tỉ lệ.</div>`,
            say: "Chiến lược thi. Đề yêu cầu bằng tử thức thì làm theo thứ tự: tính định thức theo tham số, chia các trường hợp, rồi tìm tử thức cấp thấp hơn khác không, ưu tiên các ô không chứa tham số. Nhớ một tử thức bằng không chưa đủ để kết luận. Cuối cùng kiểm bằng khử Gauss hoặc nhìn dòng tỉ lệ. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
