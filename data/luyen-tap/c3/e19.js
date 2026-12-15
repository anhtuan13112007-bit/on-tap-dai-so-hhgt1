/* Video giải bài — Chương 3, e19: Bài 19 — Giáo trình (đa thức triệt tiêu ma trận vuông, công thức A^{-1}) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e19"] = {
    id: "g-e19", title: "Bài 19 — đa thức triệt tiêu ma trận vuông và công thức ma trận nghịch đảo", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 19 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A\in Mat_K(n)$.<br>a) Chứng minh tồn tại đa thức $P(X)=a_0+a_1X+\cdots+a_kX^k\in K[X]$, bậc $k\le n^2$, sao cho $P(A)=0$.<br>b) Suy ra nếu $a_0\neq0$ thì $A$ có ma trận ngược $A^{-1}=-\frac1{a_0}(a_1I+a_2A+\cdots+a_kA^{k-1})$.</div>`,
            say: "Chào em. Đây là video của bài mười chín chương ba. Cho A là ma trận vuông cấp n. Câu a: chứng minh tồn tại một đa thức P, bậc k không quá n bình phương, sao cho P của A bằng không. Câu b: suy ra rằng nếu hệ số tự do a không khác không, thì A có ma trận ngược, cho bởi công thức trừ một phần a không, nhân tổng a một I cộng a hai A, cho đến a k A mũ k trừ một." },
          { html: R`<div class="chips"><span class="chip c1">a) có đa thức $P\neq0$ với $P(A)=O$</span><span class="chip c2">$\deg P\le n^2$</span><span class="chip c3">b) $a_0\neq0$ ⇒ $A^{-1}$ = công thức</span></div><div class="callout">Hai ý: a) là bài <b>chứng minh tồn tại</b>; b) là bài chứng minh một <b>công thức</b> — vừa có $A^{-1}$, vừa đúng công thức.</div>`,
            say: "Thầy gạch chân. Câu a là bài chứng minh sự tồn tại: không cần tìm cụ thể đa thức, chỉ cần chỉ ra nó có, và bậc không quá n bình phương. Câu b có hai việc nhỏ gộp lại: phải chứng minh A khả nghịch, và phải chứng minh nghịch đảo đó đúng bằng công thức. Em để ý mối liên hệ với ví dụ dạng mười hai: ở đó đề cho sẵn đa thức, còn bài này chứng minh vì sao lúc nào cũng có đa thức." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 và số cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 12: đa thức triệt tiêu</span><span class="chip c2">Đếm số chiều (Ch. III)</span></div><div class="box warn"><span class="lbl">Dấu hiệu nhìn nhanh</span>“Chứng minh tồn tại … bậc $\le n^2$” ⇒ đếm số chiều: $n^2$ chiều thì $n^2+1$ vector phụ thuộc.</div>`,
            say: "Nhận diện. Bài này thuộc dạng mười hai. Dấu hiệu nhìn nhanh: đề nói chứng minh tồn tại, và con số n bình phương xuất hiện làm chặn trên của bậc. Con số n bình phương chính là số chiều của không gian ma trận vuông. Vậy hướng làm là đếm số chiều: trong không gian có n bình phương chiều, n bình phương cộng một vector chắc chắn phụ thuộc tuyến tính." },
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách</b></td><td><b>Trong giáo trình?</b></td></tr><tr><td>a)</td><td>1. đếm chiều $n^2+1$</td><td>có — duy nhất</td></tr><tr><td>a)</td><td>2. Cayley–Hamilton</td><td>không (chỉ để biết)</td></tr><tr><td>b)</td><td>1. giao hoán</td><td>có</td></tr><tr><td>b)</td><td>2. định thức</td><td>có (Ch. V)</td></tr></table>`,
            say: "Số cách giải. Câu a trong phạm vi giáo trình chỉ có một lời giải: đếm số chiều. Định lý Cayley Hamilton cũng cho kết quả, thậm chí mạnh hơn, nhưng học ở học phần sau nên thầy chỉ giới thiệu để em biết. Câu b có hai cách trình bày: cách một dùng tính giao hoán của đa thức ma trận, cách hai dùng định thức của Chương năm. Cả hai đều hợp lệ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Số chiều, đa thức ma trận, ma trận ngược, định thức", scenes: [
        { title: "Nhắc lại lý thuyết cho từng cách", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.3 · Bài 18</span>$\dim Mat_K(m,n)=mn$, cơ sở $E_{ij}$. Với ma trận vuông: $\dim Mat_K(n)=n^2$.</div>`,
            say: "Lý thuyết thứ nhất, Chương ba, mục hai chấm ba và Bài mười tám, bài ngay trước đó. Không gian ma trận m dòng n cột có số chiều m nhân n, cơ sở là các ma trận E i j, mỗi ma trận có một số một ở dòng i cột j. Với ma trận vuông, m bằng n, số chiều bằng n bình phương. Đây là mắt xích quan trọng nhất của câu a." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III Mệnh đề 2.4 (ii)</span>Nếu $\dim V=N$ thì mọi hệ có <b>nhiều hơn $N$ vector</b> đều phụ thuộc tuyến tính.</div><div class="box def"><span class="lbl">Ch. III §2.2</span>Hệ phụ thuộc tuyến tính: có hệ số $x_1,\dots,x_p$ <b>không đồng thời bằng 0</b> với $x_1e_1+\cdots+x_pe_p=O$.</div>`,
            say: "Lý thuyết thứ hai, Chương ba, Mệnh đề hai chấm bốn ý hai: trong không gian N chiều, mọi hệ có nhiều hơn N vector đều phụ thuộc tuyến tính. Và định nghĩa phụ thuộc tuyến tính ở mục hai chấm hai: tồn tại các hệ số không đồng thời bằng không, sao cho tổ hợp tuyến tính bằng vector không. Hai điều này cho ta một hệ thức có hệ số không tầm thường." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — đa thức của ma trận</span>$P(A)=a_0I+a_1A+\cdots+a_kA^k$ với $A^0=I$. Các lũy thừa của $A$ <b>giao hoán</b>: $A^iA^j=A^{i+j}=A^jA^i$.</div><div class="box def"><span class="lbl">Ch. II §2.4</span>$A^{-1}$ là ma trận $X$ thỏa $XA=AX=I$ (<b>cả hai phía</b>).</div>`,
            say: "Lý thuyết thứ ba, Chương hai. Đa thức của ma trận: thay X bằng A, và số hạng tự do a không nhân ma trận đơn vị I. Các lũy thừa của A giao hoán với nhau, vì A mũ i nhân A mũ j bằng A mũ i cộng j. Và định nghĩa ma trận ngược ở mục hai chấm bốn: X nhân A và A nhân X đều phải bằng I, cả hai phía, đây là chỗ cần thận trọng khi chứng minh câu b." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.3 và §4.1 (cho Cách 2 của ý b)</span>$\det(AB)=\det A\cdot\det B$; $A$ khả nghịch $\iff\det A\neq0$.</div><div class="box warn"><span class="lbl">Ngoài giáo trình — chỉ để biết</span><b>Cayley–Hamilton</b>: $P(X)=\det(XI-A)$ có $\deg P=n$ và $P(A)=O$.</div>`,
            say: "Lý thuyết thứ tư, từ Chương năm, dùng cho cách hai của câu b: định thức của tích bằng tích các định thức, mục hai chấm ba. Và ma trận vuông khả nghịch khi và chỉ khi định thức khác không, mục bốn chấm một. Cuối cùng là thông tin ngoài giáo trình: định lý Cayley Hamilton nói đa thức đặc trưng có bậc n và triệt tiêu A. Em chỉ cần biết, không dùng làm lý do trong bài thi ở học phần này." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: đếm số chiều", title: "n² + 1 ma trận trong không gian n² chiều (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xét các ma trận $I,A,A^2,\dots,A^{n^2}$. Có bao nhiêu ma trận? Chúng nằm trong không gian nào, có số chiều bao nhiêu? Kết luận gì?</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: viết ra danh sách các ma trận I, A, A bình phương, đến A mũ n bình phương, rồi đếm xem có bao nhiêu ma trận. Sau đó so sánh với số chiều của không gian ma trận vuông, và dùng Mệnh đề hai chấm bốn. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Mọi lũy thừa $A^i$ là ma trận vuông cấp $n$: $A^i\in Mat_K(n)$.</span></div><div class="step"><b class="n">2</b><span>$\dim Mat_K(n)=n^2$ (Bài 18).</span></div>`,
            say: "Bước một: mọi lũy thừa của A là ma trận vuông cấp n, nên nằm trong không gian các ma trận vuông cấp n. Điều này đúng vì tích hai ma trận vuông cùng cấp vẫn là ma trận vuông cùng cấp, và quy ước A mũ không bằng I. Bước hai: không gian đó có số chiều n bình phương, theo Bài mười tám với m bằng n." },
          { html: R`<div class="step"><b class="n">3</b><span>Hệ $I,A,A^2,\dots,A^{n^2}$ có chỉ số từ $0$ đến $n^2$ ⇒ <b>$n^2+1$ ma trận</b>.</span></div><div class="callout">Đếm cẩn thận: từ $0$ đến $n^2$ là $n^2+1$ số, không phải $n^2$.</div>`,
            say: "Bước ba, đếm. Chỉ số của lũy thừa chạy từ không đến n bình phương, nên có n bình phương cộng một ma trận, chứ không phải n bình phương. Em hay đếm sai một đơn vị ở đây, vì quên rằng ma trận đơn vị I chính là A mũ không và cũng được tính vào hệ. Nhiều hơn số chiều đúng một vector, và một vector là đủ." },
          { html: R`<div class="step"><b class="n">4</b><span>$n^2+1>n^2=\dim Mat_K(n)$ ⇒ hệ <b>phụ thuộc tuyến tính</b> (Mệnh đề 2.4 ii).</span></div><div class="callout">Hệ là một <b>danh sách</b>: kể cả khi hai lũy thừa trùng nhau thì danh sách vẫn phụ thuộc tuyến tính.</div>`,
            say: "Bước bốn, áp dụng Mệnh đề hai chấm bốn ý hai. Hệ có n bình phương cộng một vector, nhiều hơn số chiều n bình phương, nên phụ thuộc tuyến tính. Một chú ý nhỏ: ta coi đây là một danh sách. Nếu có hai lũy thừa bằng nhau, ví dụ A bằng I, thì danh sách có vector lặp, và vẫn phụ thuộc tuyến tính, nên kết luận không bị ảnh hưởng." },
          { html: R`<div class="step"><b class="n">5</b><span>Theo định nghĩa (§2.2): có $a_0,a_1,\dots,a_{n^2}\in K$ <b>không đồng thời bằng 0</b> sao cho</span></div>$$a_0I+a_1A+a_2A^2+\cdots+a_{n^2}A^{n^2}=O$$`,
            say: "Bước năm, viết định nghĩa phụ thuộc tuyến tính ra: tồn tại các hệ số a không, a một, cho đến a n bình phương, thuộc K, không đồng thời bằng không, sao cho a không nhân I cộng a một nhân A, cộng a hai nhân A bình phương, cứ thế đến a n bình phương nhân A mũ n bình phương, bằng ma trận không. Đây là hệ thức mà ta cần." },
          { html: R`<div class="step"><b class="n">6</b><span>Gọi $k$ là chỉ số <b>lớn nhất</b> mà $a_k\neq0$. Các số hạng sau $k$ đều bằng $0$ ⇒ bỏ đi.</span></div>$$a_0I+a_1A+\cdots+a_kA^k=O,\quad a_k\neq0$$`,
            say: "Bước sáu, chọn chỉ số lớn nhất. Vì các hệ số không đồng thời bằng không, tồn tại hệ số khác không. Gọi k là chỉ số lớn nhất để a k khác không. Mọi hệ số có chỉ số lớn hơn k đều bằng không, nên các số hạng đó biến mất. Còn lại hệ thức a không I cộng đến a k A mũ k bằng không, với a k khác không. Chỉ số k không vượt quá n bình phương." },
          { html: R`<div class="step"><b class="n">7</b><span>Đặt $P(X)=a_0+a_1X+\cdots+a_kX^k$.</span></div><div class="box sum"><span class="lbl">Kết luận ý a</span>$P\neq0$ (vì $a_k\neq0$), $\deg P=k\le n^2$, $P(A)=O$. $\square$</div>`,
            say: "Bước bảy, kết luận. Đặt P của X bằng a không cộng a một X, cho đến a k X mũ k. Đa thức này khác đa thức không vì hệ số a k khác không, bậc đúng bằng k, không quá n bình phương. Và P của A chính là vế trái hệ thức ở bước sáu, nên bằng ma trận không. Vậy đa thức cần tìm tồn tại. Câu a đã xong, chỉ gồm vài dòng." },
          { html: R`<table class="mini"><tr><td><b>Ma trận</b></td><td><b>Tọa độ theo $E_{11},E_{12},E_{21},E_{22}$</b></td></tr><tr><td>$I$</td><td>$(1,0,0,1)$</td></tr><tr><td>$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$</td><td>$(1,2,3,4)$</td></tr><tr><td>$A^2$</td><td>$(7,10,15,22)$</td></tr></table>`,
            say: "Minh họa với n bằng hai và ma trận A hàng một là một, hai, hàng hai là ba, bốn, cùng ví dụ của dạng mười hai. Không gian ma trận hai nhân hai có bốn chiều, nên năm ma trận I, A, A bình phương, A mũ ba, A mũ bốn phải phụ thuộc. Ta thử với ba ma trận đầu. Tọa độ của I theo cơ sở E i j là một, không, không, một. Của A là một, hai, ba, bốn. Của A bình phương là bảy, mười, mười lăm, hai mươi hai." },
          { html: R`<div class="step"><b class="n">8</b><span>Quan hệ giữa ba vector tọa độ:</span></div>$$(7,10,15,22)=5\,(1,2,3,4)+2\,(1,0,0,1)$$<div class="callout">⇒ $A^2=5A+2I$ ⇒ $P(X)=X^2-5X-2$, $\deg P=2\le4$, $P(A)=O$.</div>`,
            say: "Ta thấy tọa độ của A bình phương bằng năm lần tọa độ của A cộng hai lần tọa độ của I: năm nhân một cộng hai nhân một bằng bảy, năm nhân hai bằng mười, năm nhân ba bằng mười lăm, năm nhân bốn cộng hai bằng hai mươi hai. Vậy A bình phương bằng năm A cộng hai I, tức đa thức X bình phương trừ năm X trừ hai triệt tiêu A, bậc hai, nhỏ hơn nhiều so với chặn bốn." },
          { html: R`<div class="callout">Nhận xét: $n^2$ chỉ là <b>chặn trên</b> an toàn, không phải bậc thật. Với $n=2$ ta được bậc $2$ chứ không cần $4$. Câu a chỉ đòi hỏi <b>tồn tại</b>, không đòi tìm đa thức bậc bé nhất.</div>`,
            say: "Một nhận xét để em không hiểu lầm: n bình phương chỉ là chặn trên, cách đếm số chiều cho ta biết bậc không quá n bình phương, nhưng bậc thật có thể nhỏ hơn nhiều, như ví dụ vừa rồi là bậc hai thay vì bốn. Câu a chỉ đòi tồn tại, nên không cần tìm đa thức cụ thể hay bậc bé nhất. Cách một mất khoảng năm phút nếu viết đầy đủ." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2 (chỉ để biết): Cayley–Hamilton", title: "Kiểm trực tiếp với n = 2 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, tính $A^2$ và $(a+d)A$, rồi lấy hiệu.</div>`,
            say: "Cách hai, chỉ để biết, ngoài giáo trình. Em hãy dừng video và thử làm theo cách này trước, với ma trận hai nhân hai tổng quát a, b, c, d. Tính A bình phương, tính a cộng d nhân A, rồi lấy hiệu của hai ma trận. Xem hiệu đó có dạng gì. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân ma trận:</span></div>$$A^2=\begin{pmatrix}a^2+bc&ab+bd\\ac+cd&bc+d^2\end{pmatrix}$$`,
            say: "Bước một, tính A bình phương. Phần tử dòng một cột một: a nhân a cộng b nhân c, bằng a bình phương cộng b c. Dòng một cột hai: a b cộng b d. Dòng hai cột một: c a cộng d c, tức a c cộng c d. Dòng hai cột hai: c b cộng d bình phương. Đây là phép nhân ma trận hai nhân hai theo quy tắc dòng nhân cột." },
          { html: R`<div class="step"><b class="n">2</b><span>Tính $(a+d)A$:</span></div>$$(a+d)A=\begin{pmatrix}a^2+ad&ab+bd\\ac+cd&ad+d^2\end{pmatrix}$$`,
            say: "Bước hai, nhân a cộng d với từng phần tử của A. Phần tử thứ nhất: a cộng d nhân a, bằng a bình phương cộng a d. Phần tử thứ hai: a cộng d nhân b, bằng a b cộng b d. Phần tử thứ ba: a c cộng c d. Phần tử thứ tư: a cộng d nhân d, bằng a d cộng d bình phương. Hai ma trận sẽ khác nhau chỉ ở đường chéo." },
          { html: R`<div class="step"><b class="n">3</b><span>Hiệu: chỉ còn đường chéo, bằng nhau.</span></div>$$A^2-(a+d)A=\begin{pmatrix}bc-ad&0\\0&bc-ad\end{pmatrix}=-(ad-bc)I$$`,
            say: "Bước ba, lấy hiệu. Phần tử ngoài đường chéo triệt tiêu hoàn toàn: a b cộng b d trừ a b cộng b d bằng không, tương tự phần tử ở góc dưới. Trên đường chéo, b c trừ a d, ở cả hai vị trí. Vậy hiệu bằng b c trừ a d nhân ma trận đơn vị, tức trừ định thức nhân I. Dời vế: A bình phương trừ vết nhân A cộng định thức nhân I bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao chỉ “để biết”</span>Tổng quát (mọi $n$) cần $\det(XI-A)$ và chứng minh phức tạp hơn — thuộc học phần sau. Bài thi ở học phần này: dùng <b>Cách 1</b>.</div>`,
            say: "Vì sao chỉ để biết. Với n bằng hai ta kiểm được trực tiếp như vừa rồi. Với n tổng quát, cần đa thức đặc trưng, định thức của X I trừ A, cùng một chứng minh phức tạp hơn, thuộc học phần sau. Ưu điểm: bậc chỉ là n, không phải n bình phương. Nhưng trong bài thi của học phần này, lời giải được chấp nhận là cách một, đếm số chiều." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: đặt nhân tử chung và tính giao hoán", title: "Chuyển vế, nhân với −1/a₀, kiểm hai phía (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Từ $a_0I+a_1A+\cdots+a_kA^k=O$ và $a_0\neq0$: chuyển $a_0I$ sang vế phải, đặt $A$ làm nhân tử chung, chia cho $-a_0$. Đọc ma trận $B$ thỏa $AB=I$.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: chuyển a không nhân I sang vế phải, đặt A ra ngoài làm nhân tử chung ở vế trái, rồi chia hai vế cho trừ a không. Tìm ma trận B sao cho A nhân B bằng I. Sau đó nghĩ xem còn thiếu gì để B đúng là ma trận ngược. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$a_0\neq0$ ⇒ $k\ge1$. Vì nếu $k=0$ thì $P=a_0$ và $a_0I=O$ — vô lý ($I\neq O$).</span></div>`,
            say: "Bước một, kiểm bậc k. Nếu k bằng không thì đa thức chỉ còn số hạng tự do, hệ thức thành a không nhân I bằng ma trận không. Mà I khác ma trận không và a không khác không, nên điều này vô lý. Vậy k lớn hơn hoặc bằng một, và vế chứa A trong công thức thật sự tồn tại. Một chi tiết nhỏ nhưng nên viết ra." },
          { html: R`<div class="step"><b class="n">2</b><span>Chuyển vế:</span></div>$$a_1A+a_2A^2+\cdots+a_kA^k=-a_0I$$`,
            say: "Bước hai, chuyển số hạng a không nhân I sang vế phải, nó đổi dấu thành trừ a không nhân I. Vế trái còn lại tất cả các số hạng có chứa A: a một A cộng a hai A bình phương, cho đến a k A mũ k. Em để ý vế phải là một bội của ma trận đơn vị, đúng thứ ta cần để đọc ra ma trận ngược." },
          { html: R`<div class="step"><b class="n">3</b><span>Đặt $A$ làm nhân tử chung (số hạng $a_1A=A\cdot a_1I$):</span></div>$$A\,(a_1I+a_2A+\cdots+a_kA^{k-1})=-a_0I$$`,
            say: "Bước ba, đặt A làm nhân tử chung. Mỗi số hạng a i A mũ i bằng A nhân a i A mũ i trừ một. Riêng số hạng đầu a một A viết thành A nhân a một I, nhớ đặt I vào. Ta được A nhân, trong ngoặc, a một I cộng a hai A, đến a k A mũ k trừ một, bằng trừ a không nhân I. Dấu trừ ở vế phải sẽ quyết định dấu trừ trong công thức cuối." },
          { html: R`<div class="step"><b class="n">4</b><span>Nhân hai vế với $-\frac1{a_0}$ (được vì $a_0\neq0$):</span></div>$$A\cdot B=I,\qquad B=-\frac1{a_0}(a_1I+a_2A+\cdots+a_kA^{k-1})$$`,
            say: "Bước bốn, nhân hai vế với trừ một phần a không, chia được vì a không khác không. Vế phải: trừ a không nhân I, nhân trừ một phần a không, bằng I. Vế trái: số trừ một phần a không chuyển vào trong ngoặc. Ta được A nhân B bằng I, với B bằng trừ một phần a không, nhân a một I cộng a hai A, đến a k A mũ k trừ một. Đúng là vế phải của công thức cần chứng minh." },
          { html: R`<div class="step"><b class="n">5</b><span>$B$ là đa thức của $A$ ⇒ $BA=AB$ (các lũy thừa của $A$ giao hoán).</span></div>$$BA=AB=I$$`,
            say: "Bước năm, kiểm phía bên kia. Định nghĩa ma trận ngược đòi cả A B và B A bằng I. Ma trận B là tổ hợp tuyến tính của I, A, A bình phương, và các lũy thừa này đều giao hoán với A. Vậy B A bằng A B, cũng bằng I. Đây là câu then chốt, nếu bỏ sót, lời giải coi như thiếu một nửa điều kiện của định nghĩa." },
          { html: R`<div class="step"><b class="n">6</b><span>Theo định nghĩa (Ch. II §2.4): $A$ khả nghịch và</span></div>$$A^{-1}=-\frac1{a_0}(a_1I+a_2A+\cdots+a_kA^{k-1})\quad\square$$`,
            say: "Bước sáu, kết luận. Ma trận B thỏa B A và A B cùng bằng I, nên theo định nghĩa ở Chương hai mục hai chấm bốn, A khả nghịch và A mũ trừ một chính là B. Ma trận ngược nếu tồn tại thì duy nhất, nên không còn cách nào khác. Công thức của đề đã được chứng minh xong, cả phần khả nghịch lẫn phần công thức." },
          { html: R`<div class="step"><b class="n">7</b><span>Thử với $A=2I$: $P(X)=X-2$ ⇒ $a_0=-2$, $a_1=1$.</span></div>$$A^{-1}=-\frac1{-2}\cdot1\cdot I=\tfrac12I$$<div class="callout">Đúng: $(2I)^{-1}=\frac12I$ ✔.</div>`,
            say: "Thử lại công thức với một ví dụ cực nhỏ: A bằng hai I. Ma trận này thỏa A trừ hai I bằng không, đa thức X trừ hai, nên a không bằng trừ hai và a một bằng một. Công thức cho A mũ trừ một bằng trừ một phần trừ hai, nhân một nhân I, tức một phần hai I. Quả thật nghịch đảo của hai I là một phần hai I. Dấu trừ trong công thức là đúng." },
          { html: R`<div class="step"><b class="n">8</b><span>Ví dụ dạng 12: $A^2-5A-2I=O$, $a_0=-2$, $a_1=-5$, $a_2=1$:</span></div>$$A^{-1}=\tfrac12(-5I+A)=\tfrac12(A-5I)$$`,
            say: "Liên hệ với ví dụ dạng mười hai. Với ma trận một, hai, ba, bốn thỏa A bình phương trừ năm A trừ hai I bằng không, ta có a không bằng trừ hai, a một bằng trừ năm, a hai bằng một. Công thức cho A mũ trừ một bằng một phần hai nhân, trừ năm I cộng A, tức là một phần hai nhân A trừ năm I. Bài mười chín b chính là chứng minh tổng quát cho cách làm của ví dụ đó." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: dùng định thức (Chương V)", title: "AB = I ⇒ det A ≠ 0, không cần giao hoán (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đã có $AB=I$. Lấy định thức hai vế, rồi nhân $A^{-1}$ vào bên trái. Không dùng tính giao hoán.</div>`,
            say: "Ý b, cách hai: không cần tính giao hoán, dùng định thức của Chương năm. Em hãy dừng video và thử làm theo cách này trước, từ đẳng thức A B bằng I đã có ở bước bốn của cách một. Hãy lấy định thức hai vế để chứng tỏ A khả nghịch, rồi nhân ma trận nghịch đảo vào bên trái hai vế để nhận ra B. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Từ $AB=I$ (cách 1, bước 4) lấy định thức:</span></div>$$\det A\cdot\det B=\det(AB)=\det I=1$$`,
            say: "Bước một. Từ A B bằng I, lấy định thức hai vế. Định thức của tích bằng tích các định thức, Chương năm mục hai chấm ba, nên định thức A nhân định thức B bằng định thức của I. Định thức của ma trận đơn vị bằng một. Vậy tích của hai định thức bằng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Tích bằng $1\neq0$ ⇒ $\det A\neq0$ ⇒ $A$ khả nghịch (Ch. V §4.1).</span></div>`,
            say: "Bước hai. Tích hai số bằng một thì không số nào bằng không, nên định thức A khác không. Theo Chương năm mục bốn chấm một, ma trận vuông có định thức khác không thì khả nghịch. Vậy A mũ trừ một tồn tại, và ta được phép nhân nó vào hai vế của đẳng thức." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân $A^{-1}$ vào <b>bên trái</b> của $AB=I$:</span></div>$$A^{-1}(AB)=A^{-1}\ \Rightarrow\ (A^{-1}A)B=A^{-1}\ \Rightarrow\ B=A^{-1}\quad\square$$`,
            say: "Bước ba. Nhân A mũ trừ một vào bên trái hai vế của A B bằng I. Vế trái, nhờ tính kết hợp, bằng A mũ trừ một nhân A, rồi nhân B. A mũ trừ một nhân A bằng I, nên còn I nhân B bằng B. Vế phải là A mũ trừ một nhân I, bằng A mũ trừ một. Vậy B bằng A mũ trừ một, và công thức được chứng minh mà không cần nói đến giao hoán." },
          { html: R`<div class="callout">Cách 2 <b>ngắn hơn</b> và tránh phải nói “$B$ giao hoán với $A$”, nhưng cần Ch. V (định thức) và phải biết $A$ vuông. Cách 1 chỉ dùng Ch. II.</div>`,
            say: "So sánh nhanh hai cách của câu b. Cách hai ngắn hơn và không cần câu giao hoán, nhưng phải dùng kiến thức Chương năm về định thức, và phải nhớ A là ma trận vuông. Cách một chỉ dùng Chương hai và tính chất lũy thừa giao hoán. Em chọn cách nào cũng được điểm, miễn là trình bày đủ ý." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý · Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>a) 1. đếm số chiều</td><td>Ch. III §2.3, 2.4</td><td>≈ 5 phút</td></tr><tr><td>a) 2. Cayley–Hamilton</td><td>ngoài giáo trình</td><td>không dùng</td></tr><tr><td>b) 1. giao hoán</td><td>Ch. II §2.4</td><td>≈ 3 phút</td></tr><tr><td>b) 2. định thức</td><td>Ch. V §2.3, 4.1</td><td>≈ 2 phút</td></tr></table>`,
            say: "So sánh. Ý a: cách một, đếm số chiều, dùng Chương ba mục hai chấm ba và hai chấm bốn, khoảng năm phút nếu viết đủ. Cách hai, Cayley Hamilton, ngoài giáo trình, không dùng làm lời giải. Ý b: cách một, giao hoán, dùng Chương hai, khoảng ba phút. Cách hai, định thức, dùng Chương năm, khoảng hai phút." },
          { html: R`<div class="callout">🏆 <b>Nên chọn khi thi:</b> a) <b>Cách 1</b> — lời giải duy nhất trong phạm vi giáo trình, chỉ 3 dòng: $\dim=n^2$ ⇒ $n^2+1$ vector phụ thuộc ⇒ hệ thức ⇒ đa thức. b) <b>Cách 1</b>, nhớ câu “$B$ là đa thức của $A$ nên giao hoán với $A$”.</div>`,
            say: "Cách chọn khi thi. Câu a: cách một, chỉ có một lời giải trong phạm vi giáo trình, ba dòng chính: số chiều n bình phương, nên n bình phương cộng một ma trận phụ thuộc, suy ra hệ thức, suy ra đa thức. Câu b: cách một, nhớ câu quan trọng là B là đa thức của A nên giao hoán với A. Nếu em quen định thức thì cách hai cũng nhanh và được chấp nhận." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung cho bài tương tự</span>• “Chứng minh tồn tại … bậc $\le N$” ⇒ <b>đếm chiều</b>, so $N+1$ với số chiều.<br>• Gặp $AB=I$ với $A,B$ vuông ⇒ <b>định thức</b> (hoặc giao hoán) để nói $B=A^{-1}$.</div>`,
            say: "Quy tắc chung cho bài tương tự. Gặp bài chứng minh tồn tại một đa thức hoặc một hệ thức với bậc bị chặn, hãy đếm số chiều: số vector nhiều hơn số chiều thì phụ thuộc. Gặp đẳng thức A B bằng I với hai ma trận vuông và cần kết luận B là nghịch đảo của A, dùng tính giao hoán hoặc định thức để thấy B A cũng bằng I." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>• Thấy chặn $n^2$ trong đề ⇒ đếm $n^2+1$ ma trận: $I,A,\dots,A^{n^2}$.<br>• Muốn thử công thức: lấy $A=cI$, $P(X)=X-c$.<br>• Bài 19b là chứng minh tổng quát của ví dụ <b>dạng 12</b>.</div>`,
            say: "Mẹo nhìn nhanh. Một: thấy n bình phương trong đề, đếm ma trận I, A, đến A mũ n bình phương, tổng cộng n bình phương cộng một. Hai: muốn thử một công thức nghịch đảo, lấy ma trận A bằng c nhân I, đa thức X trừ c, tính nhanh. Ba: bài mười chín b chính là chứng minh tổng quát của ví dụ dạng mười hai, nên em nên làm cả hai bài để nắm chắc." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Đếm $n^2$ ma trận thay vì $n^2+1$ (quên $I=A^0$).<br>• Quên chứng minh $k\ge1$ khi $a_0\neq0$.<br>• Dừng ở $AB=I$ mà không nói $BA=I$ (hoặc $\det A\neq0$).<br>• Quên dấu trừ trước $\frac1{a_0}$; giáo trình tr. 47 in thiếu.</div>`,
            say: "Các bẫy hay gặp. Một: đếm n bình phương ma trận thay vì n bình phương cộng một, vì quên rằng I chính là A mũ không. Hai: quên nói k lớn hơn hoặc bằng một khi a không khác không. Ba: dừng lại ở A B bằng I mà không nói thêm B A bằng I hoặc định thức khác không. Bốn: quên dấu trừ trước một phần a không, giáo trình trang bốn mươi bảy in thiếu dấu trừ." },
          { html: R`<div class="callout">Thử lại 10–30 giây: $A=2I$ ($P=X-2$) cho $\frac12I$ ✔. $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$: $A^2=I$ ⇒ $P=X^2-1$, $a_0=-1$, $a_1=0$, $a_2=1$ ⇒ $A^{-1}=-\frac1{-1}(0\cdot I+A)=A$ ✔.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Thử một, A bằng hai I cho nghịch đảo một phần hai I, đã làm. Thử hai, ma trận hoán vị không, một, một, không có bình phương bằng I, đa thức X bình phương trừ một, a không bằng trừ một, a một bằng không, a hai bằng một. Công thức cho A mũ trừ một bằng A, đúng vì hoán vị hai dòng hai lần thì trở về ban đầu." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt bài 19", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $I,A,\dots,A^{n^2}$ ($n^2+1$ ma trận) phụ thuộc tuyến tính ⇒ tồn tại $P\neq0$, $\deg P\le n^2$, $P(A)=O$.<br>b) $a_0\neq0$ ⇒ $A^{-1}=-\frac1{a_0}(a_1I+\cdots+a_kA^{k-1})$.</div>`,
            say: "Tổng kết bài mười chín. Câu a: n bình phương cộng một ma trận I, A, đến A mũ n bình phương nằm trong không gian n bình phương chiều nên phụ thuộc tuyến tính. Hệ thức phụ thuộc cho ta đa thức khác không, bậc không quá n bình phương, triệt tiêu A. Câu b: khi hệ số tự do khác không, chuyển vế và đặt A làm nhân tử chung, ta có công thức A mũ trừ một." },
          { html: R`<div class="chips"><span class="chip c1">Đếm chiều: $n^2+1>n^2$</span><span class="chip c2">$A\cdot(\cdots)=-a_0I$</span><span class="chip c3">giao hoán hoặc $\det$</span></div>`,
            say: "Ba điều em cần nhớ. Một: đếm chiều, n bình phương cộng một lớn hơn n bình phương, nên phụ thuộc. Hai: A nhân, trong ngoặc, bằng trừ a không nhân I, rồi chia cho trừ a không. Ba: kiểm cả hai phía bằng giao hoán hoặc định thức. Em hãy làm lại ví dụ dạng mười hai bằng bốn cách để so sánh thời gian. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
