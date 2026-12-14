/* Video giải bài — Chương 5, d5: Dạng 5 — ví dụ mẫu (chứng minh định thức bằng 0 / chia hết) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d5"] = {
    id: "g-d5", title: "Dạng 5 — Chứng minh định thức bằng 0 hoặc chia hết (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 5</h3><div class="box q"><span class="lbl">Đề bài (Bài 6)</span>Chứng minh với mọi $a$:$$\begin{vmatrix}a+1&a+4&a+7\\a+2&a+5&a+8\\a+3&a+6&a+9\end{vmatrix}=0.$$</div>`,
            say: "Chào em. Đây là video của dạng năm, chứng minh định thức bằng không hoặc chia hết. Ví dụ mẫu là định thức thứ nhất của bài sáu trong giáo trình. Đề yêu cầu chứng minh rằng với mọi số a, định thức cấp ba này bằng không. Dòng một là a cộng một, a cộng bốn, a cộng bảy. Dòng hai là a cộng hai, a cộng năm, a cộng tám. Dòng ba là a cộng ba, a cộng sáu, a cộng chín." },
          { html: R`<div class="chips"><span class="chip c1">Định thức cấp 3</span><span class="chip c2">Có chữ $a$ trong mọi ô</span><span class="chip c3">Phải đúng với <b>mọi</b> $a$</span><span class="chip c4">Kết luận: $\det=0$</span></div><div class="callout">Đây là bài <b>chứng minh</b>, không phải bài tính: không cần khai triển ra số, chỉ cần một lý do đúng.</div>`,
            say: "Thầy gạch chân bốn điều. Một: định thức cấp ba. Hai: trong mọi ô đều có chữ a. Ba: kết luận phải đúng với mọi số a, kể cả a bằng không hay a âm. Bốn: kết luận là định thức bằng không. Đây là bài chứng minh, nên em không cần khai triển ra một đa thức. Em chỉ cần tìm một lý do đúng và gọn, vì sao định thức này luôn bằng không." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5: bằng không, chia hết", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Khi nào nhận ra Dạng 5</span>Định thức có <b>cấu trúc</b>: các cột lập <b>cấp số cộng</b>, <b>cấp số nhân</b>, hoặc tỉ lệ; hoặc các dòng ghép lại thành những số cùng <b>chia hết</b> cho một số.</div>`,
            say: "Nhận diện dạng năm. Đề yêu cầu chứng minh một định thức bằng không, hoặc chia hết cho một số, và định thức ấy có cấu trúc rất đều. Các cột có thể lập thành cấp số cộng, cấp số nhân, hoặc tỉ lệ với nhau. Hoặc các dòng, đọc liền các chữ số, thành những số cùng chia hết cho một số, như bài chín trong giáo trình. Gặp đề như vậy, em đừng khai triển ngay." },
          { html: R`<div class="step"><b class="n">1</b><span>Tìm <b>quan hệ tuyến tính</b> giữa các cột (dòng): hiệu bằng nhau, tỉ lệ…</span></div><div class="step"><b class="n">2</b><span>Biến đổi 3 (không đổi $\det$) để tạo cột tỉ lệ hoặc cột $0$ ⇒ $\det=0$.</span></div><div class="step"><b class="n">3</b><span>Chia hết: ghép cột thành số, đặt thừa số chung ra ngoài (D2).</span></div>`,
            say: "Ba bước chung của dạng năm. Bước một: tìm quan hệ giữa các cột, hoặc các dòng, ví dụ hiệu của hai cột liên tiếp bằng nhau, hoặc một cột gấp một số lần cột khác. Bước hai: dùng biến đổi ba, cộng bội cột khác, vì nó không đổi định thức, để tạo ra hai cột tỉ lệ hoặc một cột bằng không, rồi kết luận định thức bằng không. Bước ba, với bài chia hết: ghép các cột thành số rồi đặt thừa số chung ra ngoài." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hiệu các cột liên tiếp — Ch. V §2.2</span><span class="chip c2">Cách 2: tổ hợp triệt tiêu — Ch. III, V</span><span class="chip c3">Cách 3: đếm số chiều — Ch. III</span><span class="chip c4">Cách 4: Sarrus với chữ $a$ — Ch. V</span></div>`,
            say: "Bài này giải được bằng bốn cách. Cách một: lấy hiệu các cột liên tiếp, dùng biến đổi ba của chương năm. Cách hai: tìm tổ hợp tuyến tính của các cột bằng không, kiến thức phụ thuộc tuyến tính ở chương ba. Cách ba: đếm số chiều của không gian chứa các cột, cũng là kiến thức chương ba. Cách bốn: dùng thẳng quy tắc Sarrus với chữ a, cách dài nhất. Em sẽ thấy cách hai nhanh nhất, chỉ khoảng ba mươi giây." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu của bài này</span>Cột 1 là $(a+1,a+2,a+3)$, cột 2 là $(a+4,a+5,a+6)$, cột 3 là $(a+7,a+8,a+9)$: mỗi cột hơn cột trước đúng <b>3</b> ở mọi dòng ⇒ ba cột lập <b>cấp số cộng</b>.</div>`,
            say: "Dấu hiệu của riêng bài này. Cột hai hơn cột một ba đơn vị ở mọi dòng, và cột ba hơn cột hai ba đơn vị ở mọi dòng. Cụ thể, a cộng bốn trừ a cộng một bằng ba. a cộng năm trừ a cộng hai cũng bằng ba. Vậy ba cột lập thành một cấp số cộng, mỗi cột bằng cột trước cộng với vectơ ba, ba, ba. Cấp số cộng của các cột là dấu hiệu quen thuộc của định thức bằng không." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho bốn cách", scenes: [
        { title: "Chương 5, mục 2.2: hệ quả 2 và 3", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — Hệ quả 3 (biến đổi 3)</span>Cộng vào một cột (dòng) <b>bội của cột (dòng) khác</b> thì $\det$ <b>không đổi</b>: $$\det(\dots,a_j+\alpha a_k,\dots)=\det(\dots,a_j,\dots).$$</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục hai chấm hai, hệ quả ba. Nếu cộng vào một cột một bội của một cột khác, thì định thức không đổi. Vì sao: dùng tính chất D một để tách thành hai định thức, định thức thứ hai có hai cột tỉ lệ nên bằng không. Phép biến đổi này không đổi định thức nên ta dùng thoải mái, và nó cũng đúng với dòng, vì định thức của chuyển vị bằng định thức ban đầu." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — Hệ quả 2</span>Ma trận có <b>hai cột (dòng) tỉ lệ</b>, hoặc có <b>một cột (dòng) bằng 0</b> thì $\det=0$.</div><div class="callout">Vì sao: đổi chỗ hai cột bằng nhau, (D3) cho $\det=-\det$, nên $2\det=0$.</div>`,
            say: "Lý thuyết thứ hai, hệ quả hai. Nếu có hai cột tỉ lệ, hoặc một cột bằng không, thì định thức bằng không. Nhớ vì sao với trường hợp hai cột bằng nhau: đổi chỗ hai cột đó thì ma trận không đổi, nhưng theo D ba định thức đổi dấu, nên định thức bằng trừ chính nó, tức hai lần định thức bằng không. Cột bằng không thì dùng D hai, đưa hệ số không ra ngoài." }
        ]},
        { title: "Chương 3: phụ thuộc tuyến tính, số chiều", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III — phụ thuộc tuyến tính</span>Các cột $a_1,a_2,a_3$ <b>phụ thuộc tuyến tính</b> nếu có $\lambda_1a_1+\lambda_2a_2+\lambda_3a_3=O$ với các $\lambda$ <b>không đồng thời bằng 0</b>.</div><div class="box thm"><span class="lbl">Hệ quả với $\det$ (Ch. V)</span>Cột phụ thuộc tuyến tính ⇒ $\det=0$.</div>`,
            say: "Lý thuyết thứ ba, chương ba, phụ thuộc tuyến tính. Các cột a một, a hai, a ba gọi là phụ thuộc tuyến tính nếu có ba số lambda, không đồng thời bằng không, sao cho tổ hợp lambda một a một cộng lambda hai a hai cộng lambda ba a ba bằng vectơ không. Khi đó định thức bằng không. Lý do: giả sử lambda một khác không, thay cột một bằng tổ hợp ấy, đó là biến đổi ba kèm D hai, ta được một cột không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III — số chiều</span>Nếu $k$ vectơ cùng nằm trong một không gian con có số chiều $\lt k$, thì chúng <b>phụ thuộc tuyến tính</b>. $L(u,v)$ có số chiều $\le2$.</div>`,
            say: "Lý thuyết thứ tư, chương ba, số chiều. Nếu k vectơ cùng nằm trong một không gian con có số chiều nhỏ hơn k, thì chúng phụ thuộc tuyến tính. Chẳng hạn không gian sinh bởi hai vectơ u và v có số chiều nhiều nhất là hai, nên ba vectơ bất kỳ trong đó chắc chắn phụ thuộc. Đây là cơ sở của cách ba." },
          { html: R`<div class="box def"><span class="lbl">Ch. V ví dụ 1.5a — Sarrus</span>$$\det=x_{11}x_{22}x_{33}+x_{12}x_{23}x_{31}+x_{13}x_{21}x_{32}-x_{13}x_{22}x_{31}-x_{11}x_{23}x_{32}-x_{12}x_{21}x_{33}$$</div>`,
            say: "Lý thuyết thứ năm, quy tắc Sarrus cho cấp ba, ở ví dụ một chấm năm a chương năm. Định thức bằng tổng ba tích theo đường chéo xuôi: x một một nhân x hai hai nhân x ba ba, cộng x một hai nhân x hai ba nhân x ba một, cộng x một ba nhân x hai một nhân x ba hai. Trừ đi ba tích theo đường chéo ngược: x một ba, x hai hai, x ba một; x một một, x hai ba, x ba hai; x một hai, x hai một, x ba ba. Dùng cho cách bốn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Hiệu các cột liên tiếp", title: "Hai phép trừ cột tạo hai cột bằng nhau (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $C_2-C_1$ và $C_3-C_2$. Dùng hai hiệu đó để tạo hai cột bằng nhau mà không làm đổi định thức.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tính cột hai trừ cột một, rồi cột ba trừ cột hai. Sau đó dùng biến đổi ba để thay các cột bằng hiệu ấy, tạo ra hai cột bằng nhau mà không làm đổi định thức. Cẩn thận thứ tự hai phép biến đổi nhé.", wait: 70 },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_2-C_1=(a+4-a-1,\ a+5-a-2,\ a+6-a-3)=(3,3,3)$</span></div>`,
            say: "Bước một, hiệu của cột hai và cột một. Phần tử đầu: a cộng bốn trừ a cộng một, a triệt tiêu còn bốn trừ một bằng ba. Phần tử thứ hai: a cộng năm trừ a cộng hai bằng năm trừ hai bằng ba. Phần tử thứ ba: a cộng sáu trừ a cộng ba bằng ba. Vậy cột hai trừ cột một bằng ba, ba, ba, một vectơ không còn chứa chữ a." },
          { html: R`<div class="step"><b class="n">B2</b><span>$C_3-C_2=(a+7-a-4,\ a+8-a-5,\ a+9-a-6)=(3,3,3)$</span></div>`,
            say: "Bước hai, hiệu của cột ba và cột hai. Phần tử đầu: a cộng bảy trừ a cộng bốn bằng ba. Phần tử thứ hai: a cộng tám trừ a cộng năm bằng ba. Phần tử thứ ba: a cộng chín trừ a cộng sáu bằng ba. Vậy cột ba trừ cột hai cũng bằng ba, ba, ba. Hai hiệu bằng nhau, đúng như dấu hiệu cấp số cộng ta thấy lúc đầu." },
          { html: R`<div class="step"><b class="n">B3</b><span>Làm trước $C_3\to C_3-C_2$ (dùng $C_2$ <b>cũ</b>):</span></div>$$\begin{vmatrix}a+1&a+4&3\\a+2&a+5&3\\a+3&a+6&3\end{vmatrix}$$`,
            say: "Bước ba, thực hiện phép biến đổi thứ nhất: cột ba thay bằng cột ba trừ cột hai. Đây là cộng vào cột ba một bội của cột khác, nên theo hệ quả ba định thức không đổi. Cột ba mới là ba, ba, ba. Em chú ý: ta làm phép này trước, khi cột hai vẫn còn là cột cũ a cộng bốn, a cộng năm, a cộng sáu. Hai cột đầu giữ nguyên." },
          { html: R`<div class="step"><b class="n">B4</b><span>Rồi $C_2\to C_2-C_1$:</span></div>$$\begin{vmatrix}a+1&3&3\\a+2&3&3\\a+3&3&3\end{vmatrix}$$`,
            say: "Bước bốn, phép biến đổi thứ hai: cột hai thay bằng cột hai trừ cột một. Cũng là cộng bội của một cột khác, nên định thức vẫn không đổi. Cột hai mới là ba, ba, ba, chính là hiệu ta đã tính ở bước một. Bây giờ cột hai và cột ba của định thức đều là ba, ba, ba. Cột một vẫn là a cộng một, a cộng hai, a cộng ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Cột 2 $=$ cột 3 ⇒ hai cột tỉ lệ ⇒ $\det=0$ (Hệ quả 2). Không dùng giá trị nào của $a$ ⇒ đúng với <b>mọi</b> $a$.</div>`,
            say: "Bước năm, kết luận. Định thức có hai cột bằng nhau, tức hai cột tỉ lệ với hệ số một, nên theo hệ quả hai định thức bằng không. Trong suốt lập luận, ta không giả thiết gì về a, nên kết quả đúng với mọi số a. Cách một mất khoảng một phút. Nhớ làm cột ba trước rồi mới làm cột hai, em sẽ thấy lý do ở phần mẹo và bẫy." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tổ hợp tuyến tính triệt tiêu", title: "Thấy ngay C₁ − 2C₂ + C₃ = O (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cột lập cấp số cộng thì có hệ số $\lambda_1,\lambda_2,\lambda_3$ nào làm $\lambda_1C_1+\lambda_2C_2+\lambda_3C_3=O$? Thử từng dòng.</div>`,
            say: "Cách hai, cách nhanh nhất. Em hãy dừng video và thử: với ba cột lập thành cấp số cộng, hãy tìm ba hệ số lambda, không đồng thời bằng không, sao cho lambda một nhân cột một, cộng lambda hai nhân cột hai, cộng lambda ba nhân cột ba, bằng vectơ không. Gợi ý: cột giữa là trung bình cộng của hai cột kia.", wait: 70 },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_2-C_1=C_3-C_2$ ⇒ $C_1-2C_2+C_3=O$</span></div>`,
            say: "Bước một. Ta đã biết cột hai trừ cột một bằng cột ba trừ cột hai. Chuyển vế: cột một trừ hai lần cột hai cộng cột ba bằng vectơ không. Hệ số là một, trừ hai, một, không đồng thời bằng không. Đây chính là tính chất của cấp số cộng: số hạng đầu cộng số hạng cuối bằng hai lần số hạng giữa. Bây giờ em kiểm tra tổ hợp này từng dòng." },
          { html: R`<div class="step"><b class="n">B2</b><span>Dòng 1: $(a+1)-2(a+4)+(a+7)=a+1-2a-8+a+7=0$</span></div><div class="step"><b class="n">B3</b><span>Dòng 2: $(a+2)-2(a+5)+(a+8)=0$ &nbsp; Dòng 3: $(a+3)-2(a+6)+(a+9)=0$</span></div>`,
            say: "Bước hai, thử dòng một. a cộng một, trừ hai nhân a cộng bốn, cộng a cộng bảy. Phần chứa a: a trừ hai a cộng a bằng không. Phần số: một trừ tám cộng bảy bằng không. Bước ba, dòng hai và dòng ba làm tương tự. Dòng hai: hai trừ mười cộng tám bằng không. Dòng ba: ba trừ mười hai cộng chín bằng không. Cả ba dòng đều ra không, nên tổ hợp đúng." },
          { html: R`<div class="step"><b class="n">B4</b><span>$C_1\to C_1-2C_2+C_3$ (cộng bội các cột khác ⇒ $\det$ không đổi)</span></div>$$\begin{vmatrix}0&a+4&a+7\\0&a+5&a+8\\0&a+6&a+9\end{vmatrix}$$`,
            say: "Bước bốn, thay cột một bằng cột một trừ hai lần cột hai cộng cột ba. Đây là cộng vào cột một các bội của cột hai và cột ba, theo hệ quả ba định thức không đổi. Theo bước hai và ba, cột một mới toàn số không. Hai cột còn lại giữ nguyên là a cộng bốn, a cộng năm, a cộng sáu, và a cộng bảy, a cộng tám, a cộng chín." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Có một cột bằng $0$ ⇒ $\det=0$ (Hệ quả 2). Tổng quát: các cột <b>phụ thuộc tuyến tính</b> ⇒ $\det=0$.</div>`,
            say: "Bước năm, kết luận. Định thức có một cột bằng không nên bằng không, theo hệ quả hai. Tổng quát hơn: khi các cột phụ thuộc tuyến tính thì định thức bằng không, đó là nội dung của chương ba nối với chương năm. Cách hai chỉ mất khoảng ba mươi giây vì em không phải tính hiệu hay làm hai phép biến đổi liên tiếp, chỉ cần nhìn ra hệ số một, trừ hai, một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đếm số chiều", title: "Ba vectơ trong không gian 2 chiều (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết mỗi cột dưới dạng (số) nhân $(1,1,1)$ cộng một vectơ cố định. Vectơ cố định ấy là gì?</div>`,
            say: "Cách ba, đếm số chiều. Em hãy dừng video và thử: viết mỗi cột dưới dạng một số nhân vectơ một, một, một, cộng thêm một vectơ cố định không đổi giữa các cột. Tìm vectơ cố định đó, rồi suy ra các cột cùng nằm trong một không gian con có mấy chiều.", wait: 70 },
          { html: R`<div class="step"><b class="n">B1</b><span>Cột 1: $(a+1,a+2,a+3)=(a+1)(1,1,1)+(0,1,2)$</span></div>`,
            say: "Bước một, cột một. Ta tách phần chung ra: a cộng một nhân vectơ một, một, một cho ta a cộng một, a cộng một, a cộng một. Cần cộng thêm không, một, hai để được a cộng một, a cộng hai, a cộng ba. Vậy cột một bằng a cộng một nhân một, một, một, cộng không, một, hai. Vectơ cố định là không, một, hai." },
          { html: R`<div class="step"><b class="n">B2</b><span>Cột 2: $(a+4,a+5,a+6)=(a+4)(1,1,1)+(0,1,2)$</span></div><div class="step"><b class="n">B3</b><span>Cột 3: $(a+7,a+8,a+9)=(a+7)(1,1,1)+(0,1,2)$</span></div>`,
            say: "Bước hai, cột hai. a cộng bốn nhân một, một, một, cộng không, một, hai, cho a cộng bốn, a cộng năm, a cộng sáu. Đúng cột hai. Bước ba, cột ba. a cộng bảy nhân một, một, một, cộng không, một, hai, cho a cộng bảy, a cộng tám, a cộng chín. Đúng cột ba. Vậy cột j luôn bằng một số nhân một, một, một cộng không, một, hai, số ấy là a cộng ba j trừ hai." },
          { html: R`<div class="callout">Cả ba cột thuộc $L\big(u,v\big)$ với $u=(1,1,1)$, $v=(0,1,2)$ ⇒ $\dim L(u,v)\le2$.</div><div class="box sum"><span class="lbl">Kết luận</span>3 vectơ trong không gian $\le2$ chiều ⇒ <b>phụ thuộc tuyến tính</b> (Ch. III) ⇒ $\det=0$.</div>`,
            say: "Bước bốn, kết luận. Cả ba cột đều là tổ hợp của hai vectơ cố định u bằng một, một, một và v bằng không, một, hai. Nên cả ba cột nằm trong không gian sinh bởi u và v, số chiều nhiều nhất là hai. Ba vectơ trong không gian nhiều nhất hai chiều thì phụ thuộc tuyến tính, theo chương ba. Do đó định thức bằng không. Cách ba mất khoảng một phút, và cho thấy bản chất: các cột chỉ có hai bậc tự do." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Sarrus trực tiếp với chữ a", title: "Khai triển sáu tích bậc ba (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết sáu tích của quy tắc Sarrus, khai triển mỗi tích thành đa thức bậc ba theo $a$, rồi lấy tổng ba tích đầu trừ tổng ba tích sau.</div>`,
            say: "Cách bốn, Sarrus trực tiếp với chữ a. Em hãy dừng video và thử: viết sáu tích của quy tắc Sarrus, khai triển từng tích thành đa thức bậc ba theo a, rồi lấy tổng ba tích đầu trừ tổng ba tích sau. Em sẽ thấy cách này đúng nhưng dài và dễ sai, nên chỉ nên dùng khi không tìm ra cấu trúc nào.", wait: 90 },
          { html: R`<div class="step"><b class="n">+1</b><span>$x_{11}x_{22}x_{33}=(a+1)(a+5)(a+9)$</span></div>$$=(a^2+6a+5)(a+9)=a^3+15a^2+59a+45$$`,
            say: "Tích thứ nhất của đường chéo xuôi: a cộng một nhân a cộng năm nhân a cộng chín. Trước hết a cộng một nhân a cộng năm bằng a bình phương cộng sáu a cộng năm. Nhân tiếp với a cộng chín: a lập phương, cộng chín a bình phương, cộng sáu a bình phương, cộng năm mươi bốn a, cộng năm a, cộng bốn mươi lăm. Gọn lại: a lập phương cộng mười lăm a bình phương cộng năm mươi chín a cộng bốn mươi lăm." },
          { html: R`<div class="step"><b class="n">+2</b><span>$x_{12}x_{23}x_{31}=(a+4)(a+8)(a+3)$</span></div>$$=(a^2+12a+32)(a+3)=a^3+15a^2+68a+96$$`,
            say: "Tích thứ hai: a cộng bốn nhân a cộng tám nhân a cộng ba. a cộng bốn nhân a cộng tám bằng a bình phương cộng mười hai a cộng ba mươi hai. Nhân với a cộng ba: a lập phương, cộng ba a bình phương cộng mười hai a bình phương, cộng ba mươi sáu a, cộng ba mươi hai a, cộng chín mươi sáu. Gọn lại: a lập phương cộng mười lăm a bình phương cộng sáu mươi tám a cộng chín mươi sáu." },
          { html: R`<div class="step"><b class="n">+3</b><span>$x_{13}x_{21}x_{32}=(a+7)(a+2)(a+6)$</span></div>$$=(a^2+9a+14)(a+6)=a^3+15a^2+68a+84$$`,
            say: "Tích thứ ba: a cộng bảy nhân a cộng hai nhân a cộng sáu. a cộng bảy nhân a cộng hai bằng a bình phương cộng chín a cộng mười bốn. Nhân với a cộng sáu: a lập phương, cộng sáu a bình phương cộng chín a bình phương, cộng năm mươi bốn a cộng mười bốn a, cộng tám mươi tư. Gọn lại: a lập phương cộng mười lăm a bình phương cộng sáu mươi tám a cộng tám mươi tư." },
          { html: R`<div class="callout">Tổng ba tích đầu: $$3a^3+45a^2+195a+225$$</div>`,
            say: "Cộng ba tích đầu. Hệ số a lập phương: một cộng một cộng một bằng ba. Hệ số a bình phương: mười lăm ba lần, bằng bốn mươi lăm. Hệ số của a: năm mươi chín cộng sáu mươi tám cộng sáu mươi tám, bằng một trăm chín mươi lăm. Hằng số: bốn mươi lăm cộng chín mươi sáu cộng tám mươi tư, bằng hai trăm hai mươi lăm. Tổng ba tích đầu là ba a lập phương cộng bốn mươi lăm a bình phương cộng một trăm chín mươi lăm a cộng hai trăm hai mươi lăm." },
          { html: R`<div class="step"><b class="n">−1</b><span>$x_{13}x_{22}x_{31}=(a+7)(a+5)(a+3)=a^3+15a^2+71a+105$</span></div><div class="step"><b class="n">−2</b><span>$x_{11}x_{23}x_{32}=(a+1)(a+8)(a+6)=a^3+15a^2+62a+48$</span></div>`,
            say: "Ba tích của đường chéo ngược. Tích thứ nhất: a cộng bảy nhân a cộng năm nhân a cộng ba. Hai nhân tử đầu cho a bình phương cộng mười hai a cộng ba mươi lăm, nhân a cộng ba ra a lập phương cộng mười lăm a bình phương cộng bảy mươi mốt a cộng một trăm lẻ năm. Tích thứ hai: a cộng một nhân a cộng tám nhân a cộng sáu bằng a lập phương cộng mười lăm a bình phương cộng sáu mươi hai a cộng bốn mươi tám." },
          { html: R`<div class="step"><b class="n">−3</b><span>$x_{12}x_{21}x_{33}=(a+4)(a+2)(a+9)=a^3+15a^2+62a+72$</span></div><div class="callout">Tổng ba tích sau: $$3a^3+45a^2+195a+225$$</div>`,
            say: "Tích thứ ba của đường chéo ngược: a cộng bốn nhân a cộng hai nhân a cộng chín. Hai nhân tử đầu cho a bình phương cộng sáu a cộng tám, nhân a cộng chín ra a lập phương cộng mười lăm a bình phương cộng sáu mươi hai a cộng bảy mươi hai. Cộng ba tích sau: a lập phương ba lần, a bình phương bốn mươi lăm, a: bảy mươi mốt cộng sáu mươi hai cộng sáu mươi hai bằng một trăm chín mươi lăm, hằng số một trăm lẻ năm cộng bốn mươi tám cộng bảy mươi hai bằng hai trăm hai mươi lăm." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$\det=(3a^3+45a^2+195a+225)-(3a^3+45a^2+195a+225)=0$ với mọi $a$.</div>`,
            say: "Kết luận. Hai tổng giống hệt nhau, nên hiệu của chúng bằng không với mọi a. Định thức bằng không, giống các cách trước. Cách bốn mất khoảng năm phút và phải tính sáu tích bậc ba, rất dễ sai một hệ số. Nhưng nó có ích để em thử lại một cách khác nếu nghi ngờ, và là cách chắc chắn nếu em không thấy cấu trúc nào của định thức." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Hiệu cột</td><td>Ch. V §2.2</td><td>≈ 1 phút</td><td>đề muốn “biến đổi”</td></tr><tr><td>2. Tổ hợp triệt tiêu</td><td>Ch. III, V</td><td>≈ 30 giây</td><td>cột cấp số cộng, tỉ lệ</td></tr><tr><td>3. Đếm số chiều</td><td>Ch. III</td><td>≈ 1 phút</td><td>muốn hiểu bản chất</td></tr><tr><td>4. Sarrus với chữ</td><td>Ch. V</td><td>≈ 5 phút</td><td>chỉ để kiểm</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Cách một dùng hiệu cột và biến đổi ba của chương năm, khoảng một phút, hợp khi đề muốn thấy phép biến đổi. Cách hai dùng tổ hợp triệt tiêu, kiến thức chương ba và chương năm, khoảng ba mươi giây, hợp khi các cột lập cấp số cộng hoặc tỉ lệ. Cách ba dùng số chiều, khoảng một phút, giúp hiểu bản chất. Cách bốn là Sarrus với chữ, khoảng năm phút, nên chỉ để kiểm tra." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Thấy các cột lập <b>cấp số cộng</b> ⇒ viết ngay $C_1-2C_2+C_3=O$ (Cách 2). Hoặc hai phép trừ cột (Cách 1) nếu đề muốn “biến đổi”. <b>Đừng Sarrus.</b></div>`,
            say: "Cho bài này, cách nhanh nhất là cách hai. Em nhìn thấy ba cột lập thành cấp số cộng thì viết ngay cột một trừ hai lần cột hai cộng cột ba bằng không, thử một dòng, rồi kết luận định thức bằng không. Nếu đề muốn em biến đổi định thức thì làm hai phép trừ cột ở cách một, cũng chỉ một phút. Em đừng dùng Sarrus, vì mất năm phút mà vẫn có thể sai một hệ số." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Nhìn <b>cột và dòng</b> xem có cấp số cộng, tỉ lệ, tổng các cột bằng cột khác không.<br>② Thấy quan hệ ⇒ biến đổi 3 tạo cột $0$ hoặc hai cột bằng nhau.<br>③ Đề “chia hết cho $p$” ⇒ ghép cột thành số, đưa $p$ ra (Bài 9). Sarrus/khai triển là phương án cuối.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: nhìn cả cột lẫn dòng, xem có cấp số cộng, tỉ lệ, hoặc một cột bằng tổng các cột khác không. Hai: nếu thấy quan hệ, dùng biến đổi ba tạo một cột bằng không hoặc hai cột bằng nhau. Ba: nếu đề là chứng minh chia hết cho một số p, ghép các cột thành số có dạng bội của p rồi đưa p ra ngoài, như bài chín. Khai triển trực tiếp là phương án cuối cùng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Dấu hiệu $\det=0$</span>• cột/dòng <b>tỉ lệ</b> hoặc bằng nhau;<br>• cột/dòng lập <b>cấp số cộng</b>;<br>• một cột bằng <b>tổng</b> (tổ hợp) các cột khác;<br>• cấp $\ge3$ mà các cột chỉ có “2 bậc tự do”.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất, các dấu hiệu định thức bằng không. Cột hoặc dòng tỉ lệ, hoặc bằng nhau. Cột hoặc dòng lập thành cấp số cộng. Một cột bằng tổng, hoặc tổ hợp của các cột khác. Hoặc ma trận cấp ba trở lên mà các cột chỉ có hai bậc tự do, như cách ba. Gặp một trong bốn dấu hiệu, em tạo ngay cột không bằng biến đổi ba." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Ma trận $3\times3$ chứa $1,2,\dots,9$</span>Xếp đều (theo dòng hoặc theo cột) luôn có $\det=0$. Chính là $a=0$ của bài này: $$\begin{vmatrix}1&4&7\\2&5&8\\3&6&9\end{vmatrix}=0.$$</div>`,
            say: "Mẹo thứ hai. Ma trận ba nhân ba chứa các số từ một đến chín, xếp đều theo dòng hoặc theo cột, luôn có định thức bằng không. Đó chính là trường hợp a bằng không của bài này: các cột là một, hai, ba; bốn, năm, sáu; bảy, tám, chín, và cột một trừ hai lần cột hai cộng cột ba bằng không. Em nhớ ví dụ này, nó xuất hiện rất nhiều trong đề." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: $a=0$ và Sarrus</span>$a=0$: tích xuôi $45+96+84=225$; tích ngược $105+48+72=225$ ⇒ $\det=225-225=0$ ✔</div>`,
            say: "Mẹo thử lại mười giây: thay a bằng không rồi dùng Sarrus với số. Các tích xuôi: một nhân năm nhân chín bằng bốn mươi lăm; bốn nhân tám nhân ba bằng chín mươi sáu; bảy nhân hai nhân sáu bằng tám mươi tư; tổng hai trăm hai mươi lăm. Các tích ngược: bảy nhân năm nhân ba bằng một trăm lẻ năm; một nhân tám nhân sáu bằng bốn mươi tám; bốn nhân hai nhân chín bằng bảy mươi hai; tổng hai trăm hai mươi lăm. Hiệu bằng không, khớp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — đảo thứ tự hai phép trừ cột</span>Làm $C_2\to C_2-C_1$ <b>trước</b>, rồi $C_3\to C_3-C_2$ với $C_2$ <b>mới</b> $=(3,3,3)$: được $C_3'=(a+4,a+5,a+6)$ — <b>không</b> phải $(3,3,3)$.</div>`,
            say: "Bẫy thứ nhất, ở cách một: làm sai thứ tự hai phép trừ cột. Nếu em làm cột hai trừ cột một trước, thì cột hai đã thành ba, ba, ba. Khi đó cột ba trừ cột hai mới sẽ là a cộng bảy trừ ba, a cộng tám trừ ba, a cộng chín trừ ba, tức a cộng bốn, a cộng năm, a cộng sáu, không còn là ba, ba, ba. Quy tắc: luôn làm từ cột bên phải sang cột bên trái, mỗi phép dùng cột cũ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — kết luận không có lý do</span>Viết “các số là $1,\dots,9$ nên $\det=0$” mà không nêu <b>quan hệ cụ thể</b> ($C_1-2C_2+C_3=O$ hoặc hai cột bằng nhau) thì <b>mất điểm</b>.</div>`,
            say: "Bẫy thứ hai. Nhiều bạn nhìn ra định thức bằng không nhưng chỉ viết vì các số xếp đều nên bằng không. Đó chưa phải chứng minh. Bài chứng minh phải nêu quan hệ cụ thể, ví dụ cột một trừ hai lần cột hai cộng cột ba bằng vectơ không, hoặc hai cột bằng nhau sau biến đổi, rồi trích hệ quả hai của mục hai chấm hai. Có quan hệ cụ thể và có tên định lý mới đủ điểm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — “với mọi $a$”</span>Không chia cho $a$, không đặt điều kiện $a\neq0$: các phép biến đổi cột trên đúng cả khi $a=0$ hay $a$ âm.</div>`,
            say: "Bẫy thứ ba: chữ với mọi a. Lập luận của em không được chia cho a, cũng không được đặt điều kiện a khác không. Các phép biến đổi cột ở trên chỉ cộng và trừ, nên đúng với mọi giá trị của a, kể cả a bằng không hay a âm. Nếu em thấy mình cần giả thiết a khác không, nghĩa là cách làm đang dùng phép chia, em nên đổi sang cách khác." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$C_1-2C_2+C_3=O$ ⇒ $\det=0$ với mọi $a$.</div><div class="callout">Cách 1: $C_3-C_2$, $C_2-C_1$ ⇒ hai cột $(3,3,3)$ · Cách 2: tổ hợp triệt tiêu · Cách 3: $\dim\le2$ · Cách 4: Sarrus (dài).</div>`,
            say: "Tóm tắt dạng năm. Đáp số: định thức bằng không với mọi a, vì cột một trừ hai lần cột hai cộng cột ba bằng vectơ không. Bốn cách: hiệu cột để có hai cột bằng nhau; tổ hợp triệt tiêu, nhanh nhất; đếm số chiều; và Sarrus với chữ, cách dài nhất. Cả bốn cách cho cùng kết quả, đó cũng là một cách em tự thử lại bài." },
          { html: R`<div class="callout">🎯 Đề thi: nhìn cột và dòng tìm <b>cấp số cộng / tỉ lệ</b> ⇒ viết tổ hợp triệt tiêu, nêu rõ <b>biến đổi 3</b> và <b>Hệ quả 2</b>. Đề “chia hết” ⇒ ghép cột thành số, đưa thừa số ra (D2), nói rõ phần còn lại là số nguyên.</div>`,
            say: "Chiến lược thi. Nhìn cột và dòng, tìm cấp số cộng hoặc tỉ lệ, rồi viết tổ hợp triệt tiêu, ghi rõ em dùng biến đổi ba và hệ quả hai. Nếu đề là chứng minh chia hết, ghép các cột thành số, đưa thừa số chung ra ngoài bằng D hai, và nhớ nói rõ định thức còn lại là một số nguyên. Video tiếp theo là bài sáu, với cả ba định thức, nơi có thêm cột tỉ lệ và đưa thừa số ra ngoài." }
        ]}
      ]}
    ]
  };
})();
