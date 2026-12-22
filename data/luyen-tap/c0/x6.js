/* Video giải bài — Chương 0, x6: Bài bổ sung 6 — dư khi chia X^100 cho X^2 − 3X + 2 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/x6"] = {
    id: "g-x6", title: "Bài bổ sung 6 — Tìm dư của lũy thừa bậc 100: thay nghiệm, truy hồi, nội suy", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 6</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm dư khi chia $X^{100}$ cho $X^2-3X+2$.</div>`,
            say: "Chào em. Đây là video bài bổ sung sáu, chương không. Đề rất ngắn: tìm dư khi chia X mũ một trăm cho X bình trừ ba X cộng hai. Đề ngắn nhưng nếu không biết mẹo thì em có thể mất cả buổi để đặt tính." },
          { html: R`<div class="chips"><span class="chip c1">chỉ hỏi <b>dư</b></span><span class="chip c2">số mũ rất lớn</span><span class="chip c3">số chia có 2 nghiệm</span></div><div class="callout">Đặt tính sẽ mất gần 99 lượt chia ⇒ <span class="bad">không khả thi</span>.</div>`,
            say: "Thầy gạch chân ba dữ kiện. Một: đề chỉ hỏi dư, không hỏi thương. Hai: số mũ rất lớn, một trăm. Ba: số chia bậc hai và phân tích được. Nếu đặt tính, thương có bậc chín mươi tám, tức là chín mươi chín lượt chia, hoàn toàn không khả thi trong phòng thi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7: chỉ hỏi dư", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — chỉ hỏi dư</span>Thay <b>nghiệm của số chia</b>.</div>$$X^2-3X+2=(X-1)(X-2)$$`,
            say: "Nhận diện. Đây là dạng bảy, kiểu chỉ hỏi dư. Quy tắc: thay nghiệm của số chia vào đẳng thức chia. Số chia ở đây phân tích ngay thành X trừ một nhân X trừ hai, vì tổng hai nghiệm bằng ba và tích bằng hai. Vậy nghiệm là một và hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: thay nghiệm — Ch. 0 §3.3, §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: truy hồi $X^2\to3X-2$</span></div><div class="chips"><span class="chip c3">Cách 3: đa thức nội suy — Ch. V §4.2</span></div>`,
            say: "Có ba cách. Cách một, thay hai nghiệm của số chia, chỉ dùng kiến thức chương không. Cách hai, truy hồi, thay X bình bằng ba X trừ hai rồi tìm quy luật. Cách ba, dùng đa thức nội suy ở chương năm, mục bốn chấm hai, đây là một cầu nối liên chương rất đẹp." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Dạng của dư, truy hồi, nội suy", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.3 — Phép chia Euclid</span>$P=Q\cdot D+R$, $\deg R\lt\deg D$.</div><div class="callout">$\deg D=2$ ⇒ <b>$R=aX+b$</b> (chưa biết $a,b$).</div>`,
            say: "Lý thuyết thứ nhất, mục ba chấm ba. Số bị chia bằng thương nhân số chia cộng dư, và bậc dư nhỏ hơn bậc số chia. Số chia bậc hai nên dư có bậc không quá một, dạng a X cộng b. Toàn bộ bài toán chỉ còn là tìm hai số a và b, không cần biết thương." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — Nghiệm</span>Tại nghiệm của $D$: $D(c)=0$ ⇒</div>$$P(c)=R(c)$$<div class="callout">Hai nghiệm ⇒ hai phương trình cho $a,b$.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm năm. Nếu c là nghiệm của số chia thì khi thay X bằng c, hạng tử chứa thương bị nhân với không và biến mất. Còn lại P của c bằng R của c. Số chia có hai nghiệm cho ta hai phương trình, vừa đủ để tìm hai ẩn a và b." },
          { html: R`<div class="box def"><span class="lbl">Cách 2 — thay thế cùng dư</span>$X^2=D+(3X-2)$ ⇒ khi chia cho $D$, $X^2$ và $3X-2$ có cùng dư.</div>`,
            say: "Lý thuyết cho cách hai. X bình bằng số chia cộng ba X trừ hai. Phần số chia chia hết, nên khi xét dư, ta được phép thay X bình bằng ba X trừ hai. Cứ gặp X bình là thay, nhờ đó mọi lũy thừa đều hạ được về bậc một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Nội suy (Cách 3)</span>Có đúng một đa thức bậc $\le1$ qua hai điểm $x_0\neq x_1$:</div>$$R=y_0\frac{X-x_1}{x_0-x_1}+y_1\frac{X-x_0}{x_1-x_0}$$`,
            say: "Lý thuyết cho cách ba, chương năm mục bốn chấm hai, công thức nội suy Lagrange. Cho hai điểm có hoành độ khác nhau, có đúng một đa thức bậc không quá một đi qua hai điểm đó. Nó bằng y không nhân X trừ x một chia x không trừ x một, cộng y một nhân X trừ x không chia x một trừ x không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Thay nghiệm của số chia", title: "Lời giải chính (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết đẳng thức chia với dư $aX+b$, rồi thay $X=1$, $X=2$.</div>`,
            say: "Cách một: thay nghiệm. Em hãy dừng video và thử làm theo cách này trước. Viết đẳng thức chia với dư là a X cộng b, sau đó thay lần lượt hai nghiệm của số chia để lập hệ hai phương trình.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đẳng thức chia Euclid:</span></div>$$X^{100}=(X-1)(X-2)Q+aX+b$$`,
            say: "Bước một, viết đẳng thức. X mũ một trăm bằng X trừ một nhân X trừ hai nhân Q của X, cộng a X cộng b. Q là thương, ta không cần biết nó. Đẳng thức này đúng với mọi giá trị của X, nên được phép thay số nào cũng được." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay $X=1$:</span></div>$$1^{100}=0\cdot Q(1)+a+b$$$$a+b=1$$`,
            say: "Bước hai, thay X bằng một. Vế trái là một mũ một trăm, bằng một. Vế phải: thừa số X trừ một bằng không nên cả cụm có chứa Q biến mất, chỉ còn a cộng b. Ta được phương trình thứ nhất: a cộng b bằng một." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay $X=2$:</span></div>$$2^{100}=0\cdot Q(2)+2a+b$$$$2a+b=2^{100}$$`,
            say: "Bước ba, thay X bằng hai. Vế trái là hai mũ một trăm. Vế phải: thừa số X trừ hai bằng không, cụm chứa Q lại biến mất, còn hai a cộng b. Phương trình thứ hai: hai a cộng b bằng hai mũ một trăm. Cứ để nguyên lũy thừa, đừng khai triển con số khổng lồ này." },
          { html: R`<div class="step"><b class="n">4</b><span>Lấy phương trình (2) trừ (1):</span></div>$$a=2^{100}-1$$`,
            say: "Bước bốn, giải hệ. Lấy phương trình thứ hai trừ phương trình thứ nhất: hai a trừ a bằng a, b trừ b bằng không, vế phải là hai mũ một trăm trừ một. Vậy a bằng hai mũ một trăm trừ một." },
          { html: R`<div class="step"><b class="n">5</b><span>Từ (1): $b=1-a$</span></div>$$b=1-(2^{100}-1)$$$$b=2-2^{100}$$`,
            say: "Bước năm, tìm b từ phương trình thứ nhất: b bằng một trừ a, bằng một trừ ngoặc hai mũ một trăm trừ một. Mở ngoặc đổi dấu cả hai hạng tử, được một cộng một trừ hai mũ một trăm, tức là hai trừ hai mũ một trăm." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>Dư của phép chia:</div>$$R=(2^{100}-1)X+2-2^{100}$$`,
            say: "Kết quả: dư là ngoặc hai mũ một trăm trừ một, nhân X, cộng hai, trừ hai mũ một trăm. Em để đáp số ở dạng lũy thừa, không cần và không nên viết ra con số có hơn ba mươi chữ số." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Truy hồi", title: "Hạ bậc liên tiếp và tìm quy luật (≈ 4 phút)", scenes: [
        { title: "Tính vài lũy thừa đầu", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Dùng $X^2\to3X-2$, tính dư của $X^3$, $X^4$, rồi đoán dư của $X^k$.</div>`,
            say: "Cách hai: truy hồi. Em hãy dừng video và thử làm theo cách này trước. Dùng quy tắc thay X bình bằng ba X trừ hai, tính dư của X mũ ba, X mũ bốn, rồi đoán công thức dư của X mũ k.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$X^2\to3X-2$</span></div><div class="step"><b class="n">2</b><span>$X^3=X\cdot X^2\to3X^2-2X$</span></div>$$\to3(3X-2)-2X$$$$=7X-6$$`,
            say: "Dư của X bình là ba X trừ hai. Để có X mũ ba, nhân thêm X: ba X bình trừ hai X. Lại xuất hiện X bình, thay tiếp: ba nhân ba X trừ hai, trừ hai X, bằng chín X trừ sáu trừ hai X, tức bảy X trừ sáu." },
          { html: R`<div class="step"><b class="n">3</b><span>$X^4=X\cdot X^3\to7X^2-6X$</span></div>$$\to7(3X-2)-6X$$$$=15X-14$$`,
            say: "Tương tự X mũ bốn: nhân bảy X trừ sáu với X được bảy X bình trừ sáu X. Thay X bình: bảy nhân ba X trừ hai, trừ sáu X, bằng hai mươi mốt X trừ mười bốn trừ sáu X, tức mười lăm X trừ mười bốn." },
          { html: R`<table class="mini"><tr><th>$k$</th><th>Hệ số $X$</th><th>Tự do</th></tr><tr><td>1</td><td>1</td><td>0</td></tr><tr><td>2</td><td>3</td><td>−2</td></tr><tr><td>3</td><td>7</td><td>−6</td></tr><tr><td>4</td><td>15</td><td>−14</td></tr></table><div class="callout">$1,3,7,15$ là $2^k-1$.</div>`,
            say: "Xếp vào bảng. Hệ số của X: một, ba, bảy, mười lăm, đây là hai mũ k trừ một. Số tự do: không, trừ hai, trừ sáu, trừ mười bốn, đây là hai trừ hai mũ k. Vậy em đoán dư của X mũ k là ngoặc hai mũ k trừ một nhân X, cộng hai trừ hai mũ k." }
        ]},
        { title: "Chứng minh bằng quy nạp", kind: "proof", steps: [
          { html: R`<div class="step"><b class="n">4</b><span>Đoán chưa đủ. Gọi dư của $X^k$ là $\alpha_kX+\beta_k$, nhân thêm $X$:</span></div>$$\alpha_{k+1}=3\alpha_k+\beta_k$$$$\beta_{k+1}=-2\alpha_k$$`,
            say: "Đoán chưa phải chứng minh. Gọi dư của X mũ k là alpha k nhân X cộng beta k. Nhân thêm X được alpha k X bình cộng beta k X, rồi thay X bình bằng ba X trừ hai. Hệ số mới của X là ba alpha k cộng beta k, số tự do mới là trừ hai alpha k." },
          { html: R`<div class="step"><b class="n">5</b><span>Giả sử đúng với $k$:</span></div>$$\alpha_{k+1}=3(2^k-1)+2-2^k$$$$=2^{k+1}-1$$$$\beta_{k+1}=2-2^{k+1}$$`,
            say: "Bước quy nạp. Giả sử alpha k bằng hai mũ k trừ một, beta k bằng hai trừ hai mũ k. Khi đó alpha k cộng một bằng ba lần hai mũ k trừ ba, cộng hai, trừ hai mũ k, bằng hai lần hai mũ k trừ một, tức hai mũ k cộng một trừ một. Còn beta bằng trừ hai alpha k, bằng hai trừ hai mũ k cộng một." },
          { html: R`<div class="box pf"><span class="lbl">Kết luận</span>Đúng với $k=1$ và truyền từ $k$ sang $k+1$. Lấy $k=100$:</div>$$R=(2^{100}-1)X+2-2^{100}$$`,
            say: "Công thức đúng với k bằng một vì dư của X là chính X, và đúng với k thì đúng với k cộng một. Theo quy nạp nó đúng với mọi k. Lấy k bằng một trăm ta được đúng đáp số của cách một. Cách này dài hơn nhưng cho dư của mọi lũy thừa cùng lúc." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đa thức nội suy", title: "Liên chương: Ch. V §4.2 (≈ 1 phút)", scenes: [
        { title: "Dư là đường thẳng qua hai điểm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Biết $R(1)=1$, $R(2)=2^{100}$, $\deg R\le1$. Viết $R$ bằng công thức Lagrange.</div>`,
            say: "Cách ba: đa thức nội suy. Em hãy dừng video và thử làm theo cách này trước. Đã biết dư có bậc không quá một, giá trị tại một là một, giá trị tại hai là hai mũ một trăm. Hãy viết thẳng dư bằng công thức nội suy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Dữ liệu nội suy:</span></div><table class="mini"><tr><th>$x_i$</th><th>1</th><th>2</th></tr><tr><td>$R(x_i)$</td><td>$1$</td><td>$2^{100}$</td></tr></table><div class="callout">Vì tại nghiệm của số chia: $R(x_i)=x_i^{100}$.</div>`,
            say: "Bước một, lập bảng dữ liệu. Tại mỗi nghiệm của số chia, dư bằng đúng số bị chia. Nên R của một bằng một mũ một trăm là một, R của hai bằng hai mũ một trăm. Dư là đa thức bậc không quá một đi qua hai điểm này, giống đường thẳng qua hai điểm." },
          { html: R`<div class="step"><b class="n">2</b><span>Công thức Lagrange:</span></div>$$R=1\cdot\frac{X-2}{1-2}+2^{100}\cdot\frac{X-1}{2-1}$$<div class="callout">Thử: phân số thứ nhất bằng $1$ tại $X=1$, bằng $0$ tại $X=2$.</div>`,
            say: "Bước hai, áp công thức. Số hạng thứ nhất: một nhân X trừ hai chia một trừ hai; phân số này bằng một khi X bằng một và bằng không khi X bằng hai. Số hạng thứ hai: hai mũ một trăm nhân X trừ một chia hai trừ một, làm việc ngược lại." },
          { html: R`<div class="step"><b class="n">3</b><span>Rút gọn (mẫu là $-1$ và $1$):</span></div>$$R=-(X-2)+2^{100}(X-1)$$$$R=(2^{100}-1)X+2-2^{100}$$`,
            say: "Bước ba, rút gọn. Mẫu thứ nhất là trừ một, mẫu thứ hai là một. Được trừ ngoặc X trừ hai, cộng hai mũ một trăm nhân X trừ một. Mở ngoặc và gom: hệ số của X là hai mũ một trăm trừ một, số tự do là hai trừ hai mũ một trăm. Đúng đáp số, không phải giải hệ." }
        ]}
      ]},

      /* ================= ỨNG DỤNG ================= */
      { sec: "Ứng dụng", title: "Cùng phép chia này tính A mũ 100", scenes: [
        { title: "Lũy thừa ma trận (Ch. II)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.6 — lũy thừa ma trận</span>Nếu $A^2-3A+2I=O$, thay $X=A$ vào đẳng thức chia:</div>$$A^{100}=(2^{100}-1)A$$$$\qquad+\,(2-2^{100})I$$`,
            say: "Vì sao bài này đáng học? Giả sử ma trận vuông A thỏa A bình trừ ba A cộng hai I bằng ma trận không. Thay X bằng A vào đẳng thức chia, cụm chứa số chia thành ma trận không. Vậy A mũ một trăm bằng hai mũ một trăm trừ một nhân A, cộng hai trừ hai mũ một trăm nhân ma trận đơn vị." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ</span>$A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $A^2-3A+2I=O$</div>$$A^{100}=\begin{pmatrix}1&2^{100}-1\\0&2^{100}\end{pmatrix}$$`,
            say: "Ví dụ cụ thể: A có dòng một là một, một, dòng hai là không, hai. Tính trực tiếp thấy A bình trừ ba A cộng hai I bằng không. Áp công thức được A mũ một trăm có dòng một là một và hai mũ một trăm trừ một, dòng hai là không và hai mũ một trăm. Không phải nhân ma trận một trăm lần." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Thay nghiệm</td><td>0</td><td>1,5 phút</td><td>mặc định</td></tr><tr><td>2. Truy hồi</td><td>0</td><td>4 phút</td><td>khó tìm nghiệm</td></tr><tr><td>3. Nội suy</td><td>V</td><td>1 phút</td><td>nghiệm đơn</td></tr></table>`,
            say: "So sánh ba cách. Thay nghiệm khoảng một phút rưỡi, chỉ cần chương không. Truy hồi khoảng bốn phút, vì phải tính thử rồi chứng minh quy nạp, nhưng dùng được cả khi nghiệm của số chia khó tính. Nội suy khoảng một phút, nhanh nhất nếu em thuộc công thức và các nghiệm phân biệt." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Số chia bậc $m$ có $m$ nghiệm phân biệt ⇒ dư bậc $\lt m$, thay $m$ nghiệm.<br>Nghiệm bội ⇒ lấy thêm đạo hàm.</div>`,
            say: "Kết luận: chọn cách một, an toàn và dễ trình bày, dùng cách ba để kiểm tra. Quy tắc chung: nếu số chia bậc m có m nghiệm phân biệt thì dư có bậc nhỏ hơn m, đặt hệ số chưa biết và thay m nghiệm vào. Nếu có nghiệm bội thì thiếu phương trình, phải lấy thêm đạo hàm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại, mở rộng và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 10 giây</span>$R(1)=2^{100}-1+2-2^{100}=1$ ✔<br>$R(2)=2^{101}-2+2-2^{100}$<br>$=2^{100}$ ✔</div>`,
            say: "Mẹo thử lại mười giây. Thay X bằng một vào dư: hai mũ một trăm trừ một cộng hai trừ hai mũ một trăm, còn một, đúng. Thay X bằng hai: hai mũ một trăm lẻ một trừ hai cộng hai trừ hai mũ một trăm, còn hai mũ một trăm, đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Đặt dư là hằng số: <span class="bad">sai</span>. Số chia bậc 2 ⇒ dư $aX+b$.<br>• Mở ngoặc $b=1-(2^{100}-1)$ quên đổi dấu.</div>`,
            say: "Hai bẫy. Một: đặt dư là một hằng số vì quen chia cho X trừ c. Số chia bậc hai thì dư phải có dạng a X cộng b. Hai: khi tính b bằng một trừ a, em quên đổi dấu cả hai hạng tử trong ngoặc, ra âm hai mũ một trăm là sai. Đáp số đúng là hai trừ hai mũ một trăm." },
          { html: R`<div class="box ex"><span class="lbl">Mở rộng: nghiệm bội</span>Chia $X^{100}$ cho $(X-1)^2$:<br>$a+b=1$<br>đạo hàm tại $1$: $a=100$</div>$$R=100X-99$$`,
            say: "Mở rộng cho trường hợp nghiệm bội: chia X mũ một trăm cho X trừ một bình phương. Thay X bằng một chỉ được một phương trình a cộng b bằng một. Lấy đạo hàm hai vế rồi thay một: cụm chứa thương vẫn bằng không, được a bằng một trăm. Vậy dư là một trăm X trừ chín mươi chín." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Dư có bậc nhỏ hơn số chia.<br>② Thay nghiệm của số chia.<br>③ Để nguyên lũy thừa lớn.<br>④ Liên hệ: nội suy (Ch. V), $A^{100}$ (Ch. II).</div>`,
            say: "Tổng kết. Một: xác định dạng của dư theo bậc số chia. Hai: thay nghiệm của số chia để khử thương. Ba: để nguyên lũy thừa lớn, không khai triển. Bốn: cùng một ý tưởng này nối sang đa thức nội suy ở chương năm và lũy thừa ma trận ở chương hai." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$R=(2^{100}-1)X+2-2^{100}$$`,
            say: "Đáp số: dư là ngoặc hai mũ một trăm trừ một, nhân X, cộng hai, trừ hai mũ một trăm. Em muốn luyện thêm thì xem lại bài tám và bài tập chia cho X trừ c, đều thuộc dạng bảy. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
