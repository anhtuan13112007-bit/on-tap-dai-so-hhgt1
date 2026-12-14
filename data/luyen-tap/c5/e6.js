/* Video giải bài — Chương 5, e6: Bài 6 — Giáo trình (ba định thức bằng 0 với mọi a) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e6"] = {
    id: "g-e6", title: "Bài 6 — Chứng minh ba định thức bằng không với mọi a", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 6 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh với mọi $a$, các định thức sau bằng không:$$\begin{vmatrix}a+1&a+4&a+7\\a+2&a+5&a+8\\a+3&a+6&a+9\end{vmatrix}$$$$\begin{vmatrix}a&4a&7a\\2a&5a&8a\\3a&6a&9a\end{vmatrix}$$$$\begin{vmatrix}a&a^4&a^7\\a^2&a^5&a^8\\a^3&a^6&a^9\end{vmatrix}$$</div>`,
            say: "Chào em. Đây là video giải bài sáu trong giáo trình. Đề cho ba định thức cấp ba và yêu cầu chứng minh cả ba đều bằng không với mọi số a. Định thức thứ nhất có các phần tử a cộng một, a cộng bốn, a cộng bảy ở dòng một, và tiếp tục như vậy đến a cộng chín. Định thức thứ hai: mỗi phần tử là một số nhân a. Định thức thứ ba: các phần tử là lũy thừa của a, từ a mũ một đến a mũ chín." },
          { html: R`<div class="chips"><span class="chip c1">3 định thức cấp 3</span><span class="chip c2">Cùng kết luận $\det=0$</span><span class="chip c3">Với <b>mọi</b> $a$ (kể cả $a=0$)</span></div><div class="callout">Đề đã có gợi ý: ① hiệu các cột liên tiếp bằng nhau; ② đưa $a$ ra ngoài từng cột; ③ cột 2 bằng $a^3$ lần cột 1.</div>`,
            say: "Thầy gạch chân ba điều. Một: ba định thức, mỗi cái cấp ba. Hai: cả ba cùng kết luận bằng không. Ba: với mọi a, nên phải đúng cả khi a bằng không. Giáo trình còn gợi ý: định thức một thì hiệu các cột liên tiếp bằng nhau; định thức hai thì đưa a ra ngoài từng cột; định thức ba thì cột hai bằng a lập phương lần cột một. Ta sẽ giải từng định thức, bằng nhiều cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 và bốn cách", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 5 — chứng minh định thức bằng 0</span>Tìm <b>quan hệ giữa các cột (dòng)</b>: cấp số cộng, cấp số nhân, tỉ lệ. Rồi biến đổi 3 hoặc Hệ quả 2 để có cột $0$ hoặc hai cột tỉ lệ.</div><div class="callout">Định thức 1 chính là <b>ví dụ mẫu</b> của Dạng 5.</div>`,
            say: "Nhận diện. Bài này thuộc dạng năm: chứng minh định thức bằng không nhờ cấu trúc của các cột. Định thức thứ nhất chính là ví dụ mẫu của dạng năm mà em có thể đã xem ở video riêng. Nguyên tắc: tìm quan hệ giữa các cột hoặc các dòng, như cấp số cộng, cấp số nhân, hay tỉ lệ, rồi dùng biến đổi ba hoặc hệ quả hai để có một cột không hoặc hai cột tỉ lệ." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hiệu cột — ĐT 1</span><span class="chip c2">Cách 2: tổ hợp triệt tiêu — ĐT 1</span><span class="chip c3">Cách 3: đưa thừa số / cột tỉ lệ — ĐT 2, 3</span><span class="chip c4">Cách 4: Sarrus với chữ — cả ba</span></div>`,
            say: "Bài này giải được bằng bốn cách. Cách một: hiệu các cột liên tiếp, cho định thức một, dùng biến đổi ba chương năm. Cách hai: tìm tổ hợp tuyến tính triệt tiêu, kiến thức phụ thuộc tuyến tính của chương ba, cũng cho định thức một và nhanh nhất. Cách ba: đưa thừa số ra ngoài hoặc dùng cột tỉ lệ, cho định thức hai và ba. Cách bốn: Sarrus với chữ, làm được cho cả ba nhưng dài." },
          { html: R`<div class="box warn"><span class="lbl">Nhìn nhanh cấu trúc</span>ĐT 1: cột lập <b>cấp số cộng</b> (hiệu $(3,3,3)$).<br>ĐT 2: ĐT 1 với $a=0$, nhưng <b>nhân mỗi ô với $a$</b>.<br>ĐT 3: cột lập <b>cấp số nhân</b> (công bội $a^3$).</div>`,
            say: "Nhìn nhanh cấu trúc ba định thức. Định thức một: các cột lập cấp số cộng, hiệu là ba, ba, ba. Định thức hai: các số một đến chín, nhân với a ở mọi ô, tức là định thức của dãy số từ một đến chín, mỗi cột có hệ số a. Định thức ba: cột hai bằng a lập phương lần cột một, cột ba bằng a mũ sáu lần cột một, nghĩa là các cột lập thành cấp số nhân với công bội a lập phương." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho bốn cách", scenes: [
        { title: "Chương 5, mục 2.2", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — (D2) và biến đổi 3</span>(D2) $\det(\dots,\alpha a_j,\dots)=\alpha\det(\dots,a_j,\dots)$, đúng với <b>mọi</b> $\alpha$ kể cả $0$.<br>Cộng vào một cột bội của cột khác: $\det$ không đổi.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục hai chấm hai. D hai: đưa một số alpha ra khỏi một cột thì định thức nhân alpha, và điều này đúng với mọi alpha, kể cả không. Hệ quả ba: cộng vào một cột một bội của cột khác thì định thức không đổi. Hai tính chất này, cùng nhau, cho phép em biến đổi định thức một cách an toàn. Mọi tính chất cho cột đều đúng cho dòng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — Hệ quả 2</span>Có <b>hai cột (dòng) tỉ lệ</b>, hoặc <b>một cột (dòng) bằng 0</b> ⇒ $\det=0$.</div><div class="callout">Vì sao: hai cột bằng nhau, đổi chỗ (D3): $\det=-\det$ ⇒ $2\det=0$.</div>`,
            say: "Lý thuyết thứ hai, hệ quả hai. Nếu có hai cột tỉ lệ, hoặc một cột bằng không, thì định thức bằng không. Nhớ vì sao với hai cột bằng nhau: đổi chỗ hai cột đó, ma trận không đổi nhưng theo D ba định thức đổi dấu, nên định thức bằng trừ chính nó, suy ra hai lần định thức bằng không. Cột tỉ lệ thì đưa hệ số ra bằng D hai, về trường hợp bằng nhau." },
          { html: R`<div class="box def"><span class="lbl">Ch. III + Ch. V — tổ hợp triệt tiêu</span>Nếu $\lambda_1C_1+\lambda_2C_2+\lambda_3C_3=O$ với các $\lambda$ không đồng thời $0$ (các cột <b>phụ thuộc tuyến tính</b>) thì $\det=0$.</div>`,
            say: "Lý thuyết thứ ba, chương ba nối với chương năm. Nếu có ba số lambda, không đồng thời bằng không, sao cho lambda một cột một cộng lambda hai cột hai cộng lambda ba cột ba bằng vectơ không, thì các cột phụ thuộc tuyến tính và định thức bằng không. Lý do: giả sử lambda một khác không, thay cột một bằng tổ hợp ấy bằng biến đổi ba và D hai, ta được một cột không, rồi dùng hệ quả hai." },
          { html: R`<div class="box def"><span class="lbl">Ch. V ví dụ 1.5a — Sarrus</span>Cấp 3: tổng ba tích đường chéo xuôi trừ tổng ba tích đường chéo ngược. Mỗi tích lấy <b>một phần tử mỗi dòng, mỗi cột</b>.</div>`,
            say: "Lý thuyết thứ tư, quy tắc Sarrus ở ví dụ một chấm năm a chương năm, dùng cho cách bốn. Định thức cấp ba bằng tổng ba tích theo đường chéo xuôi, trừ tổng ba tích theo đường chéo ngược. Điểm quan trọng: mỗi tích lấy đúng một phần tử từ mỗi dòng và mỗi cột. Chi tiết em đã thấy ở video của ví dụ mẫu dạng năm, nên ở đây ta chỉ nhắc lại gọn." }
        ]}
      ]},

      /* ================= ĐỊNH THỨC 1 — CÁCH 1 ================= */
      { sec: "Định thức 1 — Cách 1: hiệu các cột", title: "Hai phép trừ cột (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với định thức 1, tính $C_2-C_1$ và $C_3-C_2$ rồi tạo hai cột bằng nhau bằng biến đổi 3. Làm phép nào trước?</div>`,
            say: "Định thức thứ nhất, cách một. Em hãy dừng video và thử làm theo cách này trước. Tính cột hai trừ cột một, cột ba trừ cột hai, rồi dùng biến đổi ba để tạo hai cột bằng nhau mà không làm đổi định thức. Chú ý thứ tự hai phép biến đổi: phép nào phải làm trước thì kết quả mới đúng.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_2-C_1=(3,3,3)$ và $C_3-C_2=(3,3,3)$</span></div><div class="callout">Ví dụ dòng 1: $(a+4)-(a+1)=3$, $(a+7)-(a+4)=3$.</div>`,
            say: "Bước một, tính hai hiệu. Phần tử dòng một của cột hai trừ cột một: a cộng bốn trừ a cộng một bằng ba. Của cột ba trừ cột hai: a cộng bảy trừ a cộng bốn bằng ba. Dòng hai và dòng ba cũng cho ba, vì mỗi lần chỉ là bốn trừ một, năm trừ hai, sáu trừ ba. Vậy cả hai hiệu đều bằng ba, ba, ba, và chữ a đã biến mất khỏi hiệu." },
          { html: R`<div class="step"><b class="n">B2</b><span>$C_3\to C_3-C_2$ (làm trước, dùng $C_2$ cũ):</span></div>$$\begin{vmatrix}a+1&a+4&3\\a+2&a+5&3\\a+3&a+6&3\end{vmatrix}$$`,
            say: "Bước hai. Làm phép biến đổi cột ba thay bằng cột ba trừ cột hai trước, khi cột hai vẫn còn nguyên. Đây là cộng bội của cột khác nên theo hệ quả ba định thức không đổi. Cột ba mới là ba, ba, ba. Phải làm từ phải sang trái, vì nếu đổi cột hai trước, thì lần trừ sau sẽ dùng cột hai đã bị thay đổi." },
          { html: R`<div class="step"><b class="n">B3</b><span>$C_2\to C_2-C_1$:</span></div>$$\begin{vmatrix}a+1&3&3\\a+2&3&3\\a+3&3&3\end{vmatrix}$$`,
            say: "Bước ba. Cột hai thay bằng cột hai trừ cột một, cũng không đổi định thức. Cột hai mới là ba, ba, ba. Bây giờ cột hai và cột ba của định thức hoàn toàn giống nhau, còn cột một là a cộng một, a cộng hai, a cộng ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ĐT 1</span>Cột 2 $=$ cột 3 ⇒ tỉ lệ ⇒ $\det=0$ (Hệ quả 2), với mọi $a$.</div>`,
            say: "Bước bốn, kết luận cho định thức một. Hai cột bằng nhau, tức tỉ lệ với hệ số một, nên theo hệ quả hai định thức bằng không. Ta không dùng giá trị nào của a, nên kết luận đúng với mọi a. Cách này mất khoảng một phút, và đây là cách mà gợi ý của giáo trình hướng tới." }
        ]}
      ]},

      /* ================= ĐỊNH THỨC 1 — CÁCH 2 ================= */
      { sec: "Định thức 1 — Cách 2: tổ hợp triệt tiêu", title: "Thấy ngay C₁ − 2C₂ + C₃ = O (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ba cột lập cấp số cộng. Tìm hệ số $\lambda_1,\lambda_2,\lambda_3$ không đồng thời $0$ sao cho $\lambda_1C_1+\lambda_2C_2+\lambda_3C_3=O$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử: ba cột lập cấp số cộng, hãy tìm ba hệ số lambda không đồng thời bằng không sao cho tổ hợp lambda một cột một, cộng lambda hai cột hai, cộng lambda ba cột ba, bằng vectơ không. Gợi ý: số hạng giữa của cấp số cộng bằng trung bình cộng hai số hạng kia.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_2-C_1=C_3-C_2$ ⇒ $C_1-2C_2+C_3=O$</span></div><div class="step"><b class="n">B2</b><span>Dòng 1: $(a+1)-2(a+4)+(a+7)=0$; dòng 2, 3 tương tự</span></div>`,
            say: "Bước một. Hai hiệu bằng nhau nên chuyển vế: cột một trừ hai lần cột hai cộng cột ba bằng vectơ không. Hệ số là một, trừ hai, một. Bước hai, thử dòng một: a cộng một, trừ hai a cộng tám, cộng a cộng bảy. Phần a: một trừ hai cộng một bằng không. Phần số: một trừ tám cộng bảy bằng không. Dòng hai và dòng ba cũng bằng không, thử như vậy mất mười giây." },
          { html: R`<div class="step"><b class="n">B3</b><span>$C_1\to C_1-2C_2+C_3$: cột 1 thành $O$</span></div><div class="box sum"><span class="lbl">Kết luận ĐT 1</span>Có cột $0$ ⇒ $\det=0$ (Hệ quả 2); tổng quát: các cột phụ thuộc tuyến tính ⇒ $\det=0$.</div>`,
            say: "Bước ba. Thay cột một bằng cột một trừ hai lần cột hai cộng cột ba. Đây là cộng bội của các cột khác nên định thức không đổi, và cột một mới toàn số không. Định thức có một cột bằng không nên bằng không, theo hệ quả hai. Tổng quát hơn, các cột phụ thuộc tuyến tính thì định thức bằng không. Cách hai chỉ mất khoảng ba mươi giây, là cách ngắn nhất cho định thức một." }
        ]}
      ]},

      /* ================= ĐỊNH THỨC 2 — CÁCH 3 ================= */
      { sec: "Định thức 2 — Cách 3: đưa a ra ngoài từng cột", title: "(D2) ba lần, rồi quay về dạng đã biết (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Định thức 2: mỗi cột có chung thừa số $a$. Đưa $a$ ra ngoài từng cột, rồi chứng minh định thức số còn lại bằng $0$.</div>`,
            say: "Định thức thứ hai. Em hãy dừng video và thử: mỗi cột đều có thừa số chung a ở mọi phần tử. Hãy đưa a ra ngoài từng cột bằng D hai, rồi chứng minh định thức còn lại, chỉ gồm các số từ một đến chín, bằng không. Nhớ cẩn thận trường hợp a bằng không.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>(D2) cột 1: $(a,2a,3a)=a(1,2,3)$</span></div>$$a\begin{vmatrix}1&4a&7a\\2&5a&8a\\3&6a&9a\end{vmatrix}$$`,
            say: "Bước một. Cột một là a, hai a, ba a, bằng a nhân một, hai, ba. Theo D hai, đưa a ra khỏi cột một thì định thức nhân a. Ta được a nhân định thức với cột một là một, hai, ba, còn hai cột kia giữ nguyên. Lưu ý D hai chỉ nhân, không chia, nên đúng cả khi a bằng không." },
          { html: R`<div class="step"><b class="n">B2</b><span>(D2) cột 2 rồi cột 3: $a\cdot a\cdot a=a^3$</span></div>$$a^3\begin{vmatrix}1&4&7\\2&5&8\\3&6&9\end{vmatrix}$$`,
            say: "Bước hai. Cột hai là bốn a, năm a, sáu a bằng a nhân bốn, năm, sáu: đưa a ra. Cột ba là bảy a, tám a, chín a bằng a nhân bảy, tám, chín: đưa a ra nữa. Tổng cộng đã đưa a ba lần, nên ta có a lập phương nhân định thức của các số từ một đến chín, xếp đều theo cột. Mỗi cột đưa ra đúng một lần a, không phải a mũ chín." },
          { html: R`<div class="step"><b class="n">B3</b><span>$C_1-2C_2+C_3$: $1-8+7=0$, $2-10+8=0$, $3-12+9=0$</span></div>`,
            say: "Bước ba. Định thức số còn lại có các cột là một, hai, ba; bốn, năm, sáu; bảy, tám, chín. Tổ hợp cột một trừ hai lần cột hai cộng cột ba. Dòng một: một trừ tám cộng bảy bằng không. Dòng hai: hai trừ mười cộng tám bằng không. Dòng ba: ba trừ mười hai cộng chín bằng không. Vậy cột một trừ hai cột hai cộng cột ba bằng vectơ không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ĐT 2</span>Định thức số $=0$ (cột phụ thuộc, như ĐT 1) ⇒ $\det=a^3\cdot0=0$ với <b>mọi</b> $a$, kể cả $a=0$.</div>`,
            say: "Bước bốn, kết luận cho định thức hai. Định thức số bằng không, giống định thức một khi a bằng không. Nên định thức ban đầu bằng a lập phương nhân không bằng không. Vì D hai chỉ nhân và không chia cho a, nên kết quả đúng với mọi a, kể cả a bằng không, khi đó định thức có cả ba cột đều bằng không." },
          { html: R`<div class="callout">Đường tắt: ngay từ đầu, $C_1-2C_2+C_3=(a-8a+7a,\ 2a-10a+8a,\ 3a-12a+9a)=O$ ⇒ $\det=0$ (không cần đưa $a$ ra).</div>`,
            say: "Một đường tắt đáng nhớ. Ở định thức hai, em không cần đưa a ra. Cột một trừ hai lần cột hai cộng cột ba có phần tử đầu a trừ tám a cộng bảy a bằng không, phần tử thứ hai hai a trừ mười a cộng tám a bằng không, phần tử thứ ba ba a trừ mười hai a cộng chín a bằng không. Vậy đã có tổ hợp triệt tiêu ngay, định thức bằng không luôn." }
        ]}
      ]},

      /* ================= ĐỊNH THỨC 3 — CÁCH 3 ================= */
      { sec: "Định thức 3 — Cách 3: hai cột tỉ lệ", title: "C₂ = a³·C₁ (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Định thức 3: viết $C_1$, $C_2$ rồi tìm số $k$ để $C_2=k\,C_1$. Có phụ thuộc vào $a$ không?</div>`,
            say: "Định thức thứ ba. Em hãy dừng video và thử làm: viết cột một và cột hai, rồi tìm số k sao cho cột hai bằng k nhân cột một. Số k đó phụ thuộc a như thế nào? Sau đó dùng hệ quả hai để kết luận. Em cũng thử xem có nhìn theo dòng được không.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_1=(a,a^2,a^3)$, $C_2=(a^4,a^5,a^6)$</span></div><div class="step"><b class="n">B2</b><span>$a^4=a^3\cdot a$, $a^5=a^3\cdot a^2$, $a^6=a^3\cdot a^3$</span></div>`,
            say: "Bước một. Cột một là a, a bình phương, a lập phương. Cột hai là a mũ bốn, a mũ năm, a mũ sáu. Bước hai, so sánh từng phần tử. a mũ bốn bằng a lập phương nhân a. a mũ năm bằng a lập phương nhân a bình phương. a mũ sáu bằng a lập phương nhân a lập phương. Phép nhân lũy thừa cùng cơ số là cộng số mũ: ba cộng một bằng bốn, ba cộng hai bằng năm, ba cộng ba bằng sáu." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ĐT 3</span>$C_2=a^3C_1$ ⇒ hai cột tỉ lệ ⇒ $\det=0$ (Hệ quả 2(i)), với mọi $a$.</div><div class="callout">Khi $a=0$: $C_1=C_2=O$, vẫn có $C_2=a^3C_1$ ($0=0$) ✔.</div>`,
            say: "Bước ba. Vậy cột hai bằng a lập phương nhân cột một, hai cột tỉ lệ. Theo hệ quả hai, định thức bằng không. Lập luận này đúng với mọi a vì đẳng thức cột hai bằng a lập phương lần cột một đúng với mọi a. Khi a bằng không, cả hai cột đều là cột không, và đẳng thức cột hai bằng a lập phương lần cột một trở thành không bằng không, vẫn đúng. Định thức có cột không nên theo hệ quả hai vẫn bằng không." },
          { html: R`<div class="step"><b class="n">B4</b><span>Nhìn theo <b>dòng</b>: $(a,a^4,a^7)=a(1,a^3,a^6)$, $(a^2,a^5,a^8)=a^2(1,a^3,a^6)$</span></div><div class="callout">Dòng 3: $(a^3,a^6,a^9)=a^3(1,a^3,a^6)$ ⇒ cả ba dòng tỉ lệ với $(1,a^3,a^6)$.</div>`,
            say: "Bước bốn, nhìn theo dòng cũng thấy cấu trúc. Dòng một là a, a mũ bốn, a mũ bảy, bằng a nhân một, a lập phương, a mũ sáu. Dòng hai là a bình phương, a mũ năm, a mũ tám, bằng a bình phương nhân đúng vectơ ấy. Dòng ba là a lập phương, a mũ sáu, a mũ chín, bằng a lập phương nhân vectơ đó. Cả ba dòng tỉ lệ với một vectơ, nên định thức càng chắc chắn bằng không." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Sarrus với chữ", title: "Làm được cho cả ba, nhưng dài (≈ 6–8 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với định thức 3, mỗi tích Sarrus có dạng $a^{?}$. Tính số mũ của từng tích — có nhận xét gì?</div>`,
            say: "Cách bốn, Sarrus với chữ. Em hãy dừng video và thử với định thức ba, vì nó có cấu trúc dễ nhất. Mỗi tích Sarrus lấy ba phần tử, mỗi tích là một lũy thừa của a. Hãy tính số mũ của từng tích và xem có nhận xét gì. Sau đó thử Sarrus cho định thức một và nhận xét mức độ khó.", wait: 60 },
          { html: R`<div class="step"><b class="n">ĐT3</b><span>Tích xuôi: $a\cdot a^5\cdot a^9=a^{15}$, $a^4\cdot a^8\cdot a^3=a^{15}$, $a^7\cdot a^2\cdot a^6=a^{15}$</span></div>`,
            say: "Định thức ba, ba tích đường chéo xuôi. Tích thứ nhất: a nhân a mũ năm nhân a mũ chín, số mũ một cộng năm cộng chín bằng mười lăm. Tích thứ hai: a mũ bốn nhân a mũ tám nhân a lập phương, số mũ bốn cộng tám cộng ba bằng mười lăm. Tích thứ ba: a mũ bảy nhân a bình phương nhân a mũ sáu, số mũ bảy cộng hai cộng sáu bằng mười lăm. Cả ba tích đều bằng a mũ mười lăm." },
          { html: R`<div class="step"><b class="n">ĐT3</b><span>Tích ngược: $a^7a^5a^3$, $a\,a^8a^6$, $a^4a^2a^9$, cũng $=a^{15}$</span></div><div class="callout">$\det=3a^{15}-3a^{15}=0$.</div>`,
            say: "Ba tích đường chéo ngược. a mũ bảy nhân a mũ năm nhân a lập phương, số mũ bảy cộng năm cộng ba bằng mười lăm. a nhân a mũ tám nhân a mũ sáu, số mũ một cộng tám cộng sáu bằng mười lăm. a mũ bốn nhân a bình phương nhân a mũ chín, số mũ bốn cộng hai cộng chín bằng mười lăm. Cả sáu tích đều bằng a mũ mười lăm, nên định thức bằng ba a mũ mười lăm trừ ba a mũ mười lăm, bằng không." },
          { html: R`<div class="step"><b class="n">ĐT2</b><span>Các tích: $a^3\cdot$(số). Số: $45+96+84-105-48-72=0$</span></div><div class="callout">$225-225=0$ ⇒ $\det=a^3\cdot0=0$.</div>`,
            say: "Định thức hai. Mỗi tích Sarrus có ba phần tử, mỗi phần tử có một thừa số a, nên mỗi tích là a lập phương nhân tích ba số. Các tích xuôi: một nhân năm nhân chín bằng bốn mươi lăm; bốn nhân tám nhân ba bằng chín mươi sáu; bảy nhân hai nhân sáu bằng tám mươi tư. Các tích ngược: một trăm lẻ năm, bốn mươi tám, bảy mươi hai. Hai trăm hai mươi lăm trừ hai trăm hai mươi lăm bằng không." },
          { html: R`<div class="step"><b class="n">ĐT1</b><span>Tích xuôi: $(a+1)(a+5)(a+9)+(a+4)(a+8)(a+3)+(a+7)(a+2)(a+6)$</span></div>$$=3a^3+45a^2+195a+225$$`,
            say: "Định thức một mới khó. Ba tích xuôi là a cộng một nhân a cộng năm nhân a cộng chín, cộng a cộng bốn nhân a cộng tám nhân a cộng ba, cộng a cộng bảy nhân a cộng hai nhân a cộng sáu. Khai triển từng tích bậc ba theo a rồi cộng lại, ta được ba a lập phương cộng bốn mươi lăm a bình phương cộng một trăm chín mươi lăm a cộng hai trăm hai mươi lăm. Mỗi phép khai triển mất gần một phút." },
          { html: R`<div class="step"><b class="n">ĐT1</b><span>Tích ngược: $(a+7)(a+5)(a+3)+(a+1)(a+8)(a+6)+(a+4)(a+2)(a+9)$</span></div>$$=3a^3+45a^2+195a+225$$<div class="callout">Hiệu $=0$ ✔. Nhưng sáu tích bậc ba — dễ sai một hệ số.</div>`,
            say: "Ba tích ngược là a cộng bảy nhân a cộng năm nhân a cộng ba, cộng a cộng một nhân a cộng tám nhân a cộng sáu, cộng a cộng bốn nhân a cộng hai nhân a cộng chín. Khai triển và cộng lại cũng ra đúng ba a lập phương cộng bốn mươi lăm a bình phương cộng một trăm chín mươi lăm a cộng hai trăm hai mươi lăm. Hiệu bằng không. Nhưng em phải khai triển sáu tích bậc ba, rất dễ sai một hệ số, nên Sarrus chỉ nên dùng để kiểm tra." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Hiệu cột (ĐT 1)</td><td>Ch. V §2.2</td><td>≈ 1 phút</td><td>đề muốn biến đổi</td></tr><tr><td>2. Tổ hợp triệt tiêu</td><td>Ch. III, V</td><td>≈ 30 giây</td><td>cấp số cộng</td></tr><tr><td>3. Đưa a ra / tỉ lệ (ĐT 2, 3)</td><td>Ch. V §2.2</td><td>≈ 1 phút</td><td>thừa số chung, cấp số nhân</td></tr><tr><td>4. Sarrus với chữ</td><td>Ch. V</td><td>≈ 6–8 phút</td><td>chỉ để kiểm</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Cách một, hiệu cột, khoảng một phút, hợp khi đề muốn thấy phép biến đổi. Cách hai, tổ hợp triệt tiêu, kiến thức chương ba và năm, khoảng ba mươi giây, hợp với cấp số cộng. Cách ba, đưa a ra hoặc nhận ra cột tỉ lệ, khoảng một phút cho mỗi định thức hai và ba. Cách bốn, Sarrus với chữ, sáu đến tám phút cho cả ba định thức, chỉ để kiểm tra." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Mỗi định thức một dòng: 1) $C_1-2C_2+C_3=O$; 2) đưa $a$ ra rồi như 1); 3) $C_2=a^3C_1$. <b>Tổng cộng dưới 3 phút.</b></div>`,
            say: "Cho bài này, mỗi định thức chỉ cần một dòng. Định thức một: cột một trừ hai lần cột hai cộng cột ba bằng không. Định thức hai: đưa a ra từng cột rồi làm như định thức một, hoặc dùng luôn tổ hợp triệt tiêu. Định thức ba: cột hai bằng a lập phương lần cột một. Cả ba định thức, nếu em nhìn ra cấu trúc, mất chưa đến ba phút, so với sáu đến tám phút nếu dùng Sarrus." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Nhìn <b>cấu trúc</b> trước: cấp số cộng ⇒ tổ hợp triệt tiêu; thừa số chung ⇒ (D2); cấp số nhân ⇒ cột/dòng tỉ lệ.<br>② Dùng Hệ quả 2/3, nói rõ tên định lý.<br>③ Sarrus: phương án cuối, hoặc để kiểm.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: nhìn cấu trúc trước, cấp số cộng thì tìm tổ hợp triệt tiêu, có thừa số chung thì dùng D hai, cấp số nhân thì tìm cột hoặc dòng tỉ lệ. Hai: viết rõ em dùng hệ quả hai hay hệ quả ba của mục hai chấm hai, vì giám khảo chấm theo tên định lý. Ba: Sarrus là phương án cuối cùng, hoặc để kiểm tra khi còn thời gian." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: chọn $a=1$</span>ĐT 1 với $a=1$: cột $(2,3,4)$, $(5,6,7)$, $(8,9,10)$: $C_1-2C_2+C_3=(2-10+8,\ 3-12+9,\ 4-14+10)=O$ ✔</div>`,
            say: "Mẹo thử lại mười giây: thay a bằng một vào định thức một. Các cột là hai, ba, bốn; năm, sáu, bảy; tám, chín, mười. Tổ hợp cột một trừ hai lần cột hai cộng cột ba. Dòng một: hai trừ mười cộng tám bằng không. Dòng hai: ba trừ mười hai cộng chín bằng không. Dòng ba: bốn trừ mười bốn cộng mười bằng không. Tổ hợp triệt tiêu, nên em tin kết luận." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn định thức 3 theo dòng</span>Dòng $i$ là $a^i\,(1,a^3,a^6)$ ⇒ mọi dòng tỉ lệ với $(1,a^3,a^6)$; cột 3 cũng $=a^6C_1$.</div>`,
            say: "Mẹo nhìn nhanh thứ hai, cho định thức ba. Mỗi dòng i đều bằng a mũ i nhân vectơ một, a lập phương, a mũ sáu. Như vậy mọi dòng tỉ lệ với cùng một vectơ. Tương tự cột ba bằng a mũ sáu lần cột một. Nếu em nhìn ra một trong các quan hệ ấy, em có thể chọn dòng hay cột tùy thuận mắt, vì định thức của ma trận chuyển vị bằng định thức ban đầu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — thứ tự hai phép trừ cột (ĐT 1)</span>Phải làm $C_3\to C_3-C_2$ <b>trước</b>, rồi $C_2\to C_2-C_1$ (từ phải sang trái). Làm ngược thì $C_3-C_2$ mới $=(a+4,a+5,a+6)$ chứ không phải $(3,3,3)$.</div>`,
            say: "Bẫy thứ nhất, ở cách một: thứ tự hai phép trừ cột. Phải làm cột ba trừ cột hai trước, rồi cột hai trừ cột một, tức là đi từ phải sang trái, vì mỗi phép dùng cột bên trái còn nguyên. Nếu làm cột hai trừ cột một trước, thì cột hai đã thành ba, ba, ba, và cột ba trừ cột hai mới sẽ là a cộng bốn, a cộng năm, a cộng sáu, không còn là ba, ba, ba." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — “với mọi $a$”, kể cả $a=0$</span>Không chia cho $a$. ĐT 2, 3 khi $a=0$ có cột $0$ ⇒ vẫn $\det=0$. ĐT 2: đưa $a$ ra <b>ba lần</b> ⇒ $a^3$, không phải $a^9$.</div>`,
            say: "Bẫy thứ hai: chữ với mọi a. Lập luận không được chia cho a. Khi a bằng không, định thức hai và định thức ba có cả cột không, vẫn bằng không, đúng như hệ quả hai. Một lỗi khác ở định thức hai: có ba cột, mỗi cột đưa a ra đúng một lần, nên được a lập phương, chứ không phải a mũ chín, dù có chín phần tử. Dù sao, nhân với định thức số bằng không, kết quả vẫn bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — kết luận thiếu lý do</span>Chỉ ghi “$\det=0$” hay “các số xếp đều” là <b>chưa đủ</b>: phải nêu quan hệ cụ thể ($C_1-2C_2+C_3=O$, $C_2=a^3C_1$) và <b>Hệ quả 2</b>.</div>`,
            say: "Bẫy thứ ba. Đây là bài chứng minh, nên chỉ ghi định thức bằng không, hoặc các số xếp đều nên bằng không, là chưa đủ điểm. Em phải viết quan hệ cụ thể giữa các cột, ví dụ cột một trừ hai cột hai cộng cột ba bằng không, hoặc cột hai bằng a lập phương lần cột một, rồi trích hệ quả hai của mục hai chấm hai. Hai câu như vậy là đủ cho mỗi định thức." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>ĐT 1: $C_1-2C_2+C_3=O$ ⇒ $0$.<br>ĐT 2: $a^3\cdot0=0$ (hoặc cùng tổ hợp).<br>ĐT 3: $C_2=a^3C_1$ ⇒ $0$.</div><div class="callout">Cả ba bằng $0$ với mọi $a$, kể cả $a=0$.</div>`,
            say: "Tóm tắt bài sáu. Định thức một: cột một trừ hai lần cột hai cộng cột ba bằng không, nên định thức bằng không. Định thức hai: đưa a ra ba lần được a lập phương nhân định thức số bằng không, hoặc dùng luôn tổ hợp ấy. Định thức ba: cột hai bằng a lập phương lần cột một, nên hai cột tỉ lệ. Cả ba định thức bằng không với mọi a, kể cả a bằng không." },
          { html: R`<div class="callout">🎯 Đề thi: nhìn cấu trúc (cấp số cộng / thừa số chung / cấp số nhân) ⇒ nêu <b>quan hệ cụ thể</b> + <b>Hệ quả 2 hoặc 3</b>; thử lại bằng $a=1$ trong 10 giây; không dùng Sarrus.</div>`,
            say: "Chiến lược thi. Nhìn cấu trúc trước, cấp số cộng, thừa số chung, hay cấp số nhân. Viết quan hệ cụ thể giữa các cột rồi nêu hệ quả hai hoặc hệ quả ba. Thử lại bằng cách thay a bằng một, chỉ mất mười giây. Đừng dùng Sarrus trừ khi bí. Video tiếp theo là bài chín, chứng minh định thức chia hết cho mười bảy, nơi ý tưởng ghép cột thành số xuất hiện." }
        ]}
      ]}
    ]
  };
})();
