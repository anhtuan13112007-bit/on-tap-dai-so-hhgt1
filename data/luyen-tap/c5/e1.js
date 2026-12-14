/* Video giải bài — Chương 5, e1: Bài 1 — Giáo trình (định thức cấp 3 và cấp 4) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e1"] = {
    id: "g-e1", title: "Bài 1 — tính định thức cấp 3 và cấp 4: chọn cách theo cấp định thức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 1 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tính $$\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}\qquad\begin{vmatrix}2&1&-1&2\\3&0&0&1\\2&1&2&0\\3&1&1&2\end{vmatrix}$$</div>`,
            say: "Chào em. Đây là video của bài một chương năm. Đề cho hai định thức. Định thức thứ nhất, ý a, cấp ba: dòng một trừ một, một, trừ một; dòng hai là hai, một, không; dòng ba là không, một, ba. Định thức thứ hai, ý b, cấp bốn: dòng một là hai, một, trừ một, hai; dòng hai là ba, không, không, một; dòng ba là hai, một, hai, không; dòng bốn là ba, một, một, hai." },
          { html: R`<div class="chips"><span class="chip c1">a) cấp 3 — toàn số, 2 số 0 rải rác</span><span class="chip c2">b) cấp 4 — dòng 2 có hai số 0</span><span class="chip c3">Cùng một bài, hai cấp khác nhau</span></div><div class="callout">Điểm đặc biệt của bài: <b>cấp khác nhau ⇒ cách tối ưu khác nhau</b>. Quy tắc chọn cách theo cấp là bài học chính.</div>`,
            say: "Thầy gạch chân điều đặc biệt của bài này. Cùng một đề nhưng hai định thức có cấp khác nhau: cấp ba và cấp bốn. Và chính vì cấp khác nhau mà cách làm nhanh nhất cũng khác nhau. Cấp ba có công cụ Sarrus, cấp bốn thì không. Bài học lớn nhất của video này là quy tắc chọn cách theo cấp định thức. Ta sẽ giải trọn cả ba cách cho từng ý và so sánh thời gian." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2, dạng 7 và sáu cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Ý a ⇒ Dạng 2: cấp 3 (Sarrus)</span><span class="chip c2">Ý b ⇒ Dạng 7: khai triển dòng/cột</span><span class="chip c3">Dạng 6: khử Gauss cho mọi cấp</span></div>`,
            say: "Nhận diện. Ý a thuộc dạng hai, định thức cấp ba, công cụ chính là quy tắc Sarrus. Ý b thuộc dạng bảy, khai triển theo dòng hoặc cột, vì dòng hai có hai số không. Cả hai ý đều có thể làm bằng dạng sáu, khử Gauss, vì đây là cách dùng được với mọi cấp. Nếu em chưa xem video của dạng hai và dạng bảy thì nên xem, vì video này sẽ đi nhanh hơn phần lý thuyết." },
          { html: R`<div class="chips"><span class="chip c1">a1: Sarrus — Ch. V §1.5</span><span class="chip c2">a2: khai triển cột 1 — Ch. V §3.2</span><span class="chip c3">a3: khử Gauss — Ch. V §3.1</span></div><div class="chips"><span class="chip c1">b1: khai triển dòng 2 — 2 định thức cấp 3</span><span class="chip c2">b2: tạo thêm số 0 rồi khai triển</span><span class="chip c3">b3: tam giác hóa</span></div>`,
            say: "Mỗi ý giải được bằng ba cách. Ý a: cách một Sarrus, cách hai khai triển theo cột một, cách ba khử Gauss. Ý b: cách một khai triển thẳng theo dòng hai, được hai định thức cấp ba. Cách hai tạo thêm số không rồi khai triển, chỉ còn một định thức cấp ba. Cách ba đưa hẳn về tam giác. Tổng cộng sáu cách, và ta giải trọn cả sáu để thấy rõ chênh lệch thời gian." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu chọn cách theo cấp</span>Cấp 2 ⇒ $ad-bc$. Cấp 3 ⇒ Sarrus. Cấp 4 ⇒ có dòng/cột nhiều số 0? khai triển (tạo thêm 0 trước). Cấp $\ge5$ ⇒ tam giác hóa.</div>`,
            say: "Dấu hiệu chọn cách theo cấp, em nên thuộc lòng. Cấp hai thì a d trừ b c. Cấp ba thì Sarrus. Cấp bốn thì xem có dòng hoặc cột nhiều số không không: nếu có thì khai triển, và tạo thêm số không trước khi khai triển. Từ cấp năm trở lên thì tam giác hóa. Bây giờ ta làm từng ý, và em sẽ thấy quy tắc này đúng thế nào." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh ba công cụ", scenes: [
        { title: "Sarrus, khai triển, biến đổi sơ cấp", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V ví dụ 1.5a — Sarrus (chỉ cấp 3)</span>$\det=(a_{11}a_{22}a_{33}+a_{21}a_{32}a_{13}+a_{31}a_{12}a_{23})-(a_{13}a_{22}a_{31}+a_{23}a_{32}a_{11}+a_{33}a_{12}a_{21})$<br>Cấp 2: $\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$.</div>`,
            say: "Nhắc nhanh ba công cụ. Công cụ thứ nhất, chương năm, ví dụ một chấm năm a, Sarrus. Định thức cấp ba bằng tổng ba tích đường chéo xuôi trừ tổng ba tích đường chéo ngược. Mỗi tích lấy đúng một phần tử mỗi dòng và mỗi cột. Định thức cấp hai là a d trừ b c. Em nhớ Sarrus chỉ đúng cho cấp ba, cấp bốn có hai mươi bốn hạng tử chứ không phải tám." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo dòng $i$</span>$\det A=\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$. Bàn cờ: $\begin{pmatrix}+&-&+&-\\-&+&-&+\end{pmatrix}$. Ô $(2,1)$: $-$; ô $(2,4)$: $+$.</div>`,
            say: "Công cụ thứ hai, chương năm, mục ba chấm hai, khai triển theo dòng hoặc cột. Định thức bằng tổng của trừ một mũ i cộng j, nhân a i j, nhân định thức con bỏ dòng i, cột j. Dấu theo bàn cờ, ô một một là cộng rồi xen kẽ. Ô hai một mang dấu trừ, ô hai bốn mang dấu cộng. Chỉ giữ lại các phần tử khác không, nên dòng nhiều số không thì ít số hạng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2, §3.1 — biến đổi sơ cấp</span>• Cộng bội dòng/cột khác: <b>không đổi</b> $\det$.<br>• Đổi chỗ hai dòng/cột: <b>đổi dấu</b>.<br>• Tam giác: $\det=(-1)^p\times$ tích đường chéo.</div>`,
            say: "Công cụ thứ ba, chương năm, mục hai chấm hai và ba chấm một, kết hợp chương hai. Cộng vào một dòng hoặc cột một bội của dòng hoặc cột khác thì định thức không đổi. Đổi chỗ hai dòng hoặc hai cột thì định thức đổi dấu. Khi về tam giác, định thức bằng trừ một mũ p nhân tích đường chéo, p là số lần đổi chỗ. Giờ ta bắt đầu giải ý a." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: Sarrus", title: "Cấp 3: ba chéo xuôi trừ ba chéo ngược (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Tính $\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}$ bằng Sarrus: 3 tích xuôi, 3 tích ngược.</div>`,
            say: "Ý a, cách một, quy tắc Sarrus. Em hãy dừng video và thử làm theo cách này trước. Viết ra ba tích chéo xuôi và ba tích chéo ngược, cẩn thận ngoặc quanh số âm, rồi lấy tổng xuôi trừ tổng ngược. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Xuôi: $(-1)\cdot1\cdot3=-3$; $\ 2\cdot1\cdot(-1)=-2$; $\ 0\cdot1\cdot0=0$</span></div>$$-3-2+0=-5$$`,
            say: "Ba tích xuôi. Tích thứ nhất: trừ một nhân một nhân ba, bằng trừ ba. Tích thứ hai: a hai một bằng hai, a ba hai bằng một, a một ba bằng trừ một, tích bằng trừ hai. Tích thứ ba: a ba một bằng không, nên tích bằng không. Tổng ba tích xuôi: trừ ba trừ hai cộng không, bằng trừ năm." },
          { html: R`<div class="step"><b class="n">2</b><span>Ngược: $(-1)\cdot1\cdot0=0$; $\ 0\cdot1\cdot(-1)=0$; $\ 3\cdot1\cdot2=6$</span></div>$$0+0+6=6$$`,
            say: "Ba tích ngược. Tích thứ nhất: a một ba bằng trừ một, a hai hai bằng một, a ba một bằng không, tích bằng không. Tích thứ hai: a hai ba bằng không, tích bằng không. Tích thứ ba: a ba ba bằng ba, a một hai bằng một, a hai một bằng hai, tích bằng sáu. Tổng ba tích ngược bằng sáu." },
          { html: R`$$\det=-5-6=-11$$<div class="callout">Ý a, Cách 1 ≈ 1 phút. Nhớ trừ <b>cả cụm</b>: $-5-6$, không phải $-5+6$.</div>`,
            say: "Kết luận ý a, cách một: tổng xuôi trừ tổng ngược, trừ năm trừ sáu, bằng trừ mười một. Bẫy cần tránh: trừ cả cụm tổng ngược, nên trừ năm trừ sáu chứ không phải trừ năm cộng sáu. Cách này mất khoảng một phút và gần như không phải suy nghĩ." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: khai triển cột 1", title: "Dùng số 0 ở ô (3,1) (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Khai triển theo cột 1 $(-1,2,0)$: viết dấu, bỏ phần tử 0, tính các định thức cấp 2.</div>`,
            say: "Ý a, cách hai, khai triển theo cột một. Em hãy dừng video và thử làm theo cách này trước. Cột một là trừ một, hai, không. Phần tử không thì bỏ đi, còn hai số hạng. Viết dấu bàn cờ cho từng phần tử, tính hai định thức con cấp hai rồi cộng. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`$$\det=(+1)(-1)\begin{vmatrix}1&0\\1&3\end{vmatrix}+(-1)\,2\begin{vmatrix}1&-1\\1&3\end{vmatrix}+0$$`,
            say: "Công thức khai triển theo cột một. Phần tử trừ một ở ô một một, dấu cộng, định thức con bỏ dòng một và cột một, là một, không, một, ba. Phần tử hai ở ô hai một, dấu trừ, định thức con bỏ dòng hai và cột một, là một, trừ một, một, ba. Phần tử không ở ô ba một cho số hạng bằng không." },
          { html: R`<div class="step"><b class="n">1</b><span>$\begin{vmatrix}1&0\\1&3\end{vmatrix}=3-0=3$; $\ \begin{vmatrix}1&-1\\1&3\end{vmatrix}=3-(-1)=4$</span></div>`,
            say: "Tính hai định thức cấp hai. Định thức thứ nhất: một nhân ba trừ không nhân một, bằng ba. Định thức thứ hai: một nhân ba trừ, trừ một nhân một, tức ba cộng một, bằng bốn. Hai số này sẽ thay vào công thức ở trên." },
          { html: R`$$\det=-3-2\cdot4=-3-8=-11$$<div class="callout">Ý a, Cách 2 ≈ 1 phút — khớp Cách 1.</div>`,
            say: "Thay vào: số hạng thứ nhất là cộng trừ một nhân ba, bằng trừ ba. Số hạng thứ hai là trừ hai nhân bốn, bằng trừ tám. Cộng lại, trừ ba trừ tám, bằng trừ mười một. Khớp với cách một. Cách hai cũng khoảng một phút, và ta dùng nó để kiểm tra lại Sarrus." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: khử Gauss", title: "Tạo số 0 bằng biến đổi dòng (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Dùng trụ $a_{11}=-1$ để biến $a_{21}=2$ thành 0, rồi tính định thức còn lại (cột 1 chỉ còn một số khác 0).</div>`,
            say: "Ý a, cách ba, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Lấy trừ một ở góc trên trái làm trụ, tìm phép biến đổi dòng để số hai ở dưới nó thành không. Ô ba một vốn đã bằng không. Sau đó cột một chỉ còn một phần tử khác không, em khai triển để ra đáp số.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2\to D_2+2D_1$: $(2,1,0)+2(-1,1,-1)=(0,3,-2)$</span></div>`,
            say: "Dòng hai cộng hai lần dòng một. Hai lần dòng một là trừ hai, hai, trừ hai. Phần tử đầu: hai trừ hai bằng không. Phần tử giữa: một cộng hai bằng ba. Phần tử cuối: không trừ hai bằng trừ hai. Dòng hai mới là không, ba, trừ hai. Phép cộng bội này không đổi định thức." },
          { html: R`$$\begin{vmatrix}-1&1&-1\\0&3&-2\\0&1&3\end{vmatrix}=(-1)\begin{vmatrix}3&-2\\1&3\end{vmatrix}$$`,
            say: "Bây giờ cột một chỉ còn trừ một ở góc trên. Khai triển theo cột một, ô một một dấu cộng, được trừ một nhân định thức cấp hai gồm ba, trừ hai, một, ba, là các phần tử còn lại sau khi bỏ dòng một, cột một." },
          { html: R`$$\det=(-1)\big(3\cdot3-(-2)\cdot1\big)=(-1)\cdot11=-11$$<div class="callout">Ý a, Cách 3 ≈ 1,5 phút — khớp.</div>`,
            say: "Định thức cấp hai: ba nhân ba trừ, trừ hai nhân một, bằng chín cộng hai, bằng mười một. Nhân với trừ một ra trừ mười một. Cả ba cách của ý a đều ra trừ mười một. Cách ba dài hơn một chút vì phải biến đổi trước, nhưng là cách duy nhất còn dùng được khi cấp tăng lên." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: khai triển dòng 2", title: "Hai định thức cấp 3 (≈ 3 phút)", scenes: [
        { title: "Khai triển rồi tính hai định thức con", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Khai triển theo dòng 2 $(3,0,0,1)$: viết dấu của $a_{21},a_{24}$, lập 2 định thức con cấp 3, tính bằng Sarrus.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Dòng hai là ba, không, không, một, nên chỉ có hai số hạng. Viết dấu bàn cờ của ô hai một và ô hai bốn, lập hai định thức con cấp ba, tính từng cái bằng Sarrus rồi ghép lại. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`$$\det=(-1)^{2+1}\cdot3\cdot\det A_{21}+(-1)^{2+4}\cdot1\cdot\det A_{24}$$<div class="callout">Ô $(2,1)$: dấu $-$. Ô $(2,4)$: dấu $+$. Hai ô còn lại có phần tử $0$.</div>`,
            say: "Công thức khai triển theo dòng hai. Ô hai một, phần tử ba, dấu trừ một mũ ba, tức dấu trừ. Ô hai bốn, phần tử một, dấu trừ một mũ sáu, tức dấu cộng. Hai ô giữa có phần tử không nên biến mất. Cần tính A hai một và A hai bốn, đều là định thức cấp ba." },
          { html: R`<div class="step"><b class="n">1</b><span>$A_{21}=\begin{vmatrix}1&-1&2\\1&2&0\\1&1&2\end{vmatrix}$ (bỏ dòng 2, cột 1)</span></div>`,
            say: "Lập A hai một, bỏ dòng hai và cột một. Dòng một còn một, trừ một, hai. Dòng ba còn một, hai, không. Dòng bốn còn một, một, hai. Em đối chiếu từng dòng với đề để chắc không chép nhầm." },
          { html: R`<div class="step"><b class="n">2</b><span>Xuôi: $4+2+0=6$ ($1\cdot2\cdot2$; $1\cdot1\cdot2$; $1\cdot(-1)\cdot0$)</span></div><div class="step"><b class="n">3</b><span>Ngược: $4+0-2=2$ ($2\cdot2\cdot1$; $0\cdot1\cdot1$; $2\cdot(-1)\cdot1$)</span></div>$$\det A_{21}=6-2=4$$`,
            say: "Sarrus cho A hai một. Ba tích xuôi: một nhân hai nhân hai bằng bốn; một nhân một nhân hai bằng hai; một nhân trừ một nhân không bằng không; tổng sáu. Ba tích ngược: hai nhân hai nhân một bằng bốn; không nhân một nhân một bằng không; hai nhân trừ một nhân một bằng trừ hai; tổng bằng hai. Định thức con bằng sáu trừ hai, bằng bốn." },
          { html: R`<div class="step"><b class="n">4</b><span>$A_{24}=\begin{vmatrix}2&1&-1\\2&1&2\\3&1&1\end{vmatrix}$ (bỏ dòng 2, cột 4)</span></div>`,
            say: "Lập A hai bốn, bỏ dòng hai và cột bốn. Dòng một còn hai, một, trừ một. Dòng ba còn hai, một, hai. Dòng bốn còn ba, một, một. Nhớ đối chiếu với đề, ba dòng, mỗi dòng ba số." },
          { html: R`<div class="step"><b class="n">5</b><span>Xuôi: $2-2+6=6$ ($2\cdot1\cdot1$; $2\cdot1\cdot(-1)$; $3\cdot1\cdot2$)</span></div><div class="step"><b class="n">6</b><span>Ngược: $-3+4+2=3$ ($(-1)\cdot1\cdot3$; $2\cdot1\cdot2$; $1\cdot1\cdot2$)</span></div>$$\det A_{24}=6-3=3$$`,
            say: "Sarrus cho A hai bốn. Ba tích xuôi: hai nhân một nhân một bằng hai; hai nhân một nhân trừ một bằng trừ hai; ba nhân một nhân hai bằng sáu; tổng sáu. Ba tích ngược: trừ một nhân một nhân ba bằng trừ ba; hai nhân một nhân hai bằng bốn; một nhân một nhân hai bằng hai; tổng bằng ba. Định thức con bằng sáu trừ ba, bằng ba." },
          { html: R`$$\det=-3\cdot4+1\cdot3=-12+3=-9$$<div class="callout">Ý b, Cách 1 ≈ 3 phút — <b>hai</b> định thức cấp 3 (12 tích).</div>`,
            say: "Thay vào công thức: trừ ba nhân bốn, bằng trừ mười hai, cộng một nhân ba, bằng ba. Tổng bằng trừ chín. Cách một cho ý b mất khoảng ba phút vì phải tính hai định thức cấp ba, tức mười hai tích. Câu hỏi tự nhiên: có thể chỉ tính một định thức cấp ba thôi không? Cách hai trả lời câu hỏi đó." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: tạo thêm số 0", title: "C1 − 3C4 rồi khai triển — cách tối ưu (≈ 2 phút)", scenes: [
        { title: "Chỉ còn một định thức cấp 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Tìm phép cộng cột để dòng 2 chỉ còn <b>một</b> số khác 0 (gợi ý: $a_{24}=1$, $a_{21}=3$), rồi khai triển và tính một định thức cấp 3.</div>`,
            say: "Ý b, cách hai, tạo thêm số không. Em hãy dừng video và thử làm theo cách này trước. Dòng hai là ba, không, không, một. Hãy lấy cột một trừ một bội thích hợp của cột bốn để ô hai một thành không, tính cột một mới, rồi khai triển theo dòng hai. Chỉ còn một định thức cấp ba cần tính.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$C_1\to C_1-3C_4$: $(2,3,2,3)-3(2,1,0,2)=(-4,0,2,-3)$</span></div>`,
            say: "Cột một trừ ba lần cột bốn. Ba lần cột bốn là sáu, ba, không, sáu. Phần tử thứ nhất: hai trừ sáu bằng trừ bốn. Thứ hai: ba trừ ba bằng không. Thứ ba: hai trừ không bằng hai. Thứ tư: ba trừ sáu bằng trừ ba. Phép cộng bội cột này không làm đổi định thức, theo mục hai chấm hai." },
          { html: R`$$\det=\begin{vmatrix}-4&1&-1&2\\0&0&0&1\\2&1&2&0\\-3&1&1&2\end{vmatrix}=(+1)\begin{vmatrix}-4&1&-1\\2&1&2\\-3&1&1\end{vmatrix}$$`,
            say: "Dòng hai bây giờ là không, không, không, một, chỉ còn phần tử một ở ô hai bốn, dấu cộng. Khai triển theo dòng hai, bỏ dòng hai và cột bốn, còn một định thức cấp ba: dòng một trừ bốn, một, trừ một; dòng hai là hai, một, hai; dòng ba là trừ ba, một, một." },
          { html: R`<div class="step"><b class="n">2</b><span>Xuôi: $-4-2-6=-12$ ($(-4)\cdot1\cdot1$; $2\cdot1\cdot(-1)$; $(-3)\cdot1\cdot2$)</span></div><div class="step"><b class="n">3</b><span>Ngược: $3-8+2=-3$ ($(-1)\cdot1\cdot(-3)$; $2\cdot1\cdot(-4)$; $1\cdot1\cdot2$)</span></div>`,
            say: "Sarrus. Ba tích xuôi: trừ bốn nhân một nhân một bằng trừ bốn; hai nhân một nhân trừ một bằng trừ hai; trừ ba nhân một nhân hai bằng trừ sáu; tổng trừ mười hai. Ba tích ngược: trừ một nhân một nhân trừ ba bằng ba; hai nhân một nhân trừ bốn bằng trừ tám; một nhân một nhân hai bằng hai; tổng bằng trừ ba." },
          { html: R`$$\det=(-12)-(-3)=-9$$<div class="callout">Ý b, Cách 2 ≈ 2 phút — khớp Cách 1, chỉ <b>6</b> tích thay vì 12.</div>`,
            say: "Kết luận: trừ mười hai trừ, trừ ba, bằng trừ mười hai cộng ba, bằng trừ chín. Khớp với cách một. Cách hai chỉ mất khoảng hai phút, chỉ sáu tích thay vì mười hai, giá phải trả là một phép cộng cột ba mươi giây. Đây là cách tối ưu cho ý b." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: tam giác hóa", title: "Khử Gauss cho cấp 4 (≈ 4 phút)", scenes: [
        { title: "Đổi chỗ, khử từng cột", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Đưa về tam giác trên. Đổi chỗ để có trụ 1 (nhớ đổi dấu), khử từng cột, đếm số lần đổi chỗ $p$.</div>`,
            say: "Ý b, cách ba, đưa về tam giác. Em hãy dừng video và thử làm theo cách này trước. Đổi chỗ để có trụ là một ở góc trên trái, khử từng cột, và đếm số lần đổi chỗ để nhân dấu cuối cùng. Cách này dài hơn nhưng chắc chắn dùng được cho mọi cấp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$C_1\leftrightarrow C_2$ (đổi dấu, $p=1$); rồi $D_3-D_1$, $D_4-D_1$</span></div>$$-\begin{vmatrix}1&2&-1&2\\0&3&0&1\\0&0&3&-2\\0&1&2&0\end{vmatrix}$$`,
            say: "Đổi chỗ cột một và cột hai để có trụ một ở góc trên trái, định thức đổi dấu, p bằng một. Rồi dòng ba trừ dòng một, được không, không, ba, trừ hai. Dòng bốn trừ dòng một, được không, một, hai, không. Cột một đã sạch dưới trụ. Em đối chiếu với màn hình: dòng hai là không, ba, không, một." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2\leftrightarrow D_4$ (đổi dấu, $p=2$) để trụ thứ hai $=1$</span></div>$$+\begin{vmatrix}1&2&-1&2\\0&1&2&0\\0&0&3&-2\\0&3&0&1\end{vmatrix}$$`,
            say: "Trụ thứ hai ở dòng hai đang là ba, khử sẽ ra phân số. Dòng bốn có số một ở vị trí đó, nên ta đổi chỗ dòng hai và dòng bốn. Định thức đổi dấu lần nữa, dấu trừ thành dấu cộng, p bằng hai. Dòng hai mới là không, một, hai, không; dòng bốn mới là không, ba, không, một." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_4\to D_4-3D_2$: $(0,3,0,1)-3(0,1,2,0)=(0,0,-6,1)$</span></div>`,
            say: "Khử cột hai ở dòng bốn. Dòng bốn trừ ba lần dòng hai. Ba lần dòng hai là không, ba, sáu, không. Phần tử thứ hai: ba trừ ba bằng không. Phần tử thứ ba: không trừ sáu bằng trừ sáu. Phần tử thứ tư: một trừ không bằng một. Dòng bốn mới là không, không, trừ sáu, một." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_4\to D_4+2D_3$: $(0,0,-6,1)+2(0,0,3,-2)=(0,0,0,-3)$</span></div>$$\begin{vmatrix}1&2&-1&2\\0&1&2&0\\0&0&3&-2\\0&0&0&-3\end{vmatrix}$$`,
            say: "Khử cột ba ở dòng bốn. Dòng bốn cộng hai lần dòng ba. Hai lần dòng ba là không, không, sáu, trừ bốn. Phần tử thứ ba: trừ sáu cộng sáu bằng không. Phần tử thứ tư: một trừ bốn bằng trừ ba. Ta được tam giác trên với đường chéo một, một, ba, trừ ba." },
          { html: R`$$\det=(-1)^2\cdot\big(1\cdot1\cdot3\cdot(-3)\big)=-9$$<div class="callout">Ý b, Cách 3 ≈ 4 phút — khớp. Đổi chỗ 2 lần ⇒ dấu $+$.</div>`,
            say: "Kết luận. Tích đường chéo: một nhân một nhân ba nhân trừ ba, bằng trừ chín. Đã đổi chỗ hai lần nên hệ số dấu là cộng. Định thức bằng trừ chín, khớp hai cách trước. Cách ba mất khoảng bốn phút, dài nhất, nhưng chắc chắn dùng được cho mọi cấp." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc theo cấp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1 Sarrus</td><td>Ch. V §1.5</td><td>≈ 1 phút</td><td>Cấp 3 toàn số</td></tr><tr><td>a2 khai triển cột 1</td><td>Ch. V §3.2</td><td>≈ 1 phút</td><td>Dùng để kiểm</td></tr><tr><td>a3 khử Gauss</td><td>Ch. V §3.1</td><td>≈ 1,5 phút</td><td>Không cần</td></tr><tr><td>b1 khai triển dòng 2</td><td>Ch. V §3.2</td><td>≈ 3 phút</td><td>Hai định thức cấp 3</td></tr><tr><td>b2 tạo số 0, khai triển</td><td>Ch. V §2.2, §3.2</td><td>≈ 2 phút</td><td>🏆 cấp 4 có dòng 2 số 0</td></tr><tr><td>b3 tam giác hóa</td><td>Ch. V §3.1, Ch. II</td><td>≈ 4 phút</td><td>Cấp $\ge5$</td></tr></table>`,
            say: "Bảng so sánh sáu cách. Ý a: Sarrus khoảng một phút, khai triển cột một khoảng một phút, khử Gauss khoảng một phút rưỡi. Ý b: khai triển dòng hai khoảng ba phút, tạo số không rồi khai triển khoảng hai phút, tam giác hóa khoảng bốn phút. Em thấy ở ý a ba cách xêm xêm nhau, còn ở ý b chênh lệch gấp đôi, cách hai nhanh nhất." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Sarrus</b> (≈ 1 phút). b) <b>Tạo thêm số 0</b> ($C_1-3C_4$) rồi khai triển — chỉ <b>một</b> định thức cấp 3 (≈ 2 phút). Tổng ≈ 3 phút cho cả bài.</div>`,
            say: "Cho bài này. Ý a, dùng Sarrus, khoảng một phút. Ý b, dùng cách hai, tạo thêm số không bằng cột một trừ ba lần cột bốn, rồi khai triển, chỉ còn một định thức cấp ba, khoảng hai phút. Tổng cộng cho cả bài khoảng ba phút. Còn nếu dùng cách một cho ý b thì thêm một phút, và tam giác hóa thì thêm hai phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chọn cách theo cấp</span>① Cấp 2: $ad-bc$. ② Cấp 3: <b>Sarrus</b>; nếu có dòng/cột hai số 0 thì khai triển. ③ Cấp 4: đếm số 0; có dòng/cột nhiều 0 ⇒ <b>tạo thêm 0 rồi khai triển</b>. ④ Cấp $\ge5$ hoặc rải rác ⇒ <b>tam giác hóa</b>. ⑤ Luôn kiểm bằng cách thứ hai.</div>`,
            say: "Quy tắc chọn cách theo cấp, đây là điều thầy muốn em mang đi thi. Cấp hai thì a d trừ b c. Cấp ba thì Sarrus, nếu có dòng hoặc cột hai số không thì khai triển còn nhanh hơn. Cấp bốn thì đếm số không, có dòng nhiều số không thì tạo thêm số không rồi khai triển. Cấp năm trở lên, hoặc số không rải rác, thì tam giác hóa. Và luôn kiểm tra lại bằng một cách thứ hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh: đếm số 0 trước</span>Đếm số 0 của từng dòng/cột (5 giây). Ý a: mỗi dòng/cột nhiều nhất 1 số 0 ⇒ Sarrus. Ý b: dòng 2 có <b>hai</b> số 0 ⇒ khai triển, thêm 1 phép cộng cột.</div>`,
            say: "Mẹo nhìn nhanh số một: đếm số không của từng dòng và cột trước khi chọn cách. Mất năm giây nhưng tiết kiệm vài phút. Ở ý a mỗi dòng và cột chỉ có nhiều nhất một số không, nên dùng Sarrus. Ở ý b dòng hai có hai số không, nên khai triển, và chỉ cần thêm một phép cộng cột là dòng ấy còn đúng một phần tử khác không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: khai triển theo dòng/cột khác</span>a) Dòng 2 $(2,1,0)$: $-2\begin{vmatrix}1&-1\\1&3\end{vmatrix}+1\begin{vmatrix}-1&-1\\0&3\end{vmatrix}=-8-3=-11$ ✔</div>`,
            say: "Mẹo thử lại hai mươi giây cho ý a: khai triển theo một dòng khác, dòng hai là hai, một, không. Số hạng đầu: dấu trừ, nhân hai, nhân định thức bốn, bằng trừ tám. Số hạng hai: dấu cộng, nhân một, nhân định thức cấp hai trừ một, trừ một, không, ba, bằng trừ ba. Tổng trừ mười một, khớp. Hai cách khác nhau cùng ra một số thì rất đáng tin." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: chẵn – lẻ (cả hai ý)</span>Đổi các phần tử sang số dư mod 2. a) $\begin{pmatrix}1&1&1\\0&1&0\\0&1&1\end{pmatrix}$ có $\det=1$ ⇒ lẻ; $-11$ lẻ ✔.<br>b) ma trận 0–1 tương ứng có $\det\equiv1\pmod2$ ⇒ lẻ; $-9$ lẻ ✔.</div>`,
            say: "Mẹo thử lại mười giây cho cả hai ý: thay mỗi phần tử bằng số dư khi chia cho hai. Ý a ra ma trận một, một, một; không, một, không; không, một, một, định thức bằng một, nên định thức thật phải là số lẻ. Trừ mười một là số lẻ. Ý b làm tương tự cũng ra định thức lẻ, và trừ chín là số lẻ. Mẹo này bắt nhanh các lỗi cộng trừ lệch một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Dùng Sarrus cho cấp 4 — <b>sai</b> (cấp 4 có 24 hạng tử).<br>• Tổng ngược phải trừ cả cụm: $-5-6$.<br>• Quên $(-1)^{i+j}$: ô $(2,1)$ mang dấu $-$.<br>• Quên đổi dấu khi đổi chỗ hai cột/dòng.<br>• $C_1-3C_4$ không đổi $\det$; nhưng $3C_1-C_4$ nhân $\det$ với 3.</div>`,
            say: "Các bẫy hay gặp. Một: dùng Sarrus cho cấp bốn, sai hoàn toàn, vì cấp bốn có hai mươi bốn hạng tử. Hai: tổng ngược phải trừ cả cụm. Ba: quên dấu trừ một mũ i cộng j, ô hai một mang dấu trừ. Bốn: quên đổi dấu khi đổi chỗ hai cột hoặc hai dòng. Năm: cột một trừ ba lần cột bốn không đổi định thức, nhưng ba lần cột một trừ cột bốn thì nhân định thức với ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 1", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}=-11\qquad\begin{vmatrix}2&1&-1&2\\3&0&0&1\\2&1&2&0\\3&1&1&2\end{vmatrix}=-9$$</div>`,
            say: "Tóm tắt bài một. Đáp số: ý a bằng trừ mười một, ý b bằng trừ chín. Ý a có ba cách cùng ra trừ mười một: Sarrus, khai triển cột một và khử Gauss. Ý b có ba cách cùng ra trừ chín: khai triển dòng hai, tạo thêm số không rồi khai triển, và tam giác hóa. Mỗi ý em đều có thể tự kiểm tra bằng một cách thứ hai." },
          { html: R`<div class="callout">🎯 Đề thi: <b>cấp 3 ⇒ Sarrus</b> · <b>cấp 4 ⇒ đếm số 0, tạo thêm 0, khai triển, các định thức con cấp 3 bằng Sarrus</b> · <b>cấp $\ge5$ ⇒ tam giác hóa</b>. Thử lại bằng khai triển khác hoặc chẵn–lẻ.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Cấp ba thì Sarrus. Cấp bốn thì đếm số không, tạo thêm số không, khai triển, và tính các định thức con cấp ba bằng Sarrus. Từ cấp năm trở lên thì tam giác hóa. Cuối cùng thử lại bằng khai triển theo dòng khác hoặc bằng tính chẵn lẻ. Em nên làm lại cả hai ý mà không xem video, rồi đối chiếu đáp số trừ mười một và trừ chín." }
        ]}
      ]}
    ]
  };
})();
