/* Video giải bài — Chương 5, d2: Dạng 2 — ví dụ mẫu (định thức cấp 2, cấp 3; quy tắc Sarrus) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d2"] = {
    id: "g-d2", title: "Dạng 2 — tính định thức cấp 2, cấp 3 bằng Sarrus, khai triển và khử Gauss (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 2</h3><div class="box q"><span class="lbl">Đề bài (Bài 1a)</span>Tính $$\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}$$</div>`,
            say: "Chào em. Đây là video của dạng hai, tính định thức cấp hai và cấp ba. Ví dụ mẫu lấy từ ý a của bài một. Đề cho một định thức gồm ba dòng, ba cột. Dòng một là trừ một, một, trừ một. Dòng hai là hai, một, không. Dòng ba là không, một, ba. Yêu cầu chỉ có một: tính giá trị của định thức này." },
          { html: R`<div class="chips"><span class="chip c1">Cấp 3 (ba dòng, ba cột)</span><span class="chip c2">Toàn số cụ thể, không có tham số</span><span class="chip c3">Có hai số $0$: ô $(2,3)$ và ô $(3,1)$</span></div><div class="callout">Chưa tính gì cả — việc đầu tiên là nhìn: <b>cấp mấy? có bao nhiêu số 0? nằm ở đâu?</b></div>`,
            say: "Thầy gạch chân ba điều. Một: đây là định thức cấp ba. Hai: toàn số cụ thể, không có chữ, không có tham số. Ba: có hai số không, một ở dòng hai cột ba, một ở dòng ba cột một. Em nhớ thói quen này: chưa tính gì cả, việc đầu tiên là nhìn xem định thức cấp mấy và có bao nhiêu số không. Chỉ mất năm giây nhưng quyết định cách làm nhanh hay chậm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 2 — Cấp 2, cấp 3</span><b>Khi nào:</b> định thức cỡ nhỏ, số cụ thể hoặc có tham số.<br>① Cấp 2: $ad-bc$.<br>② Cấp 3: Sarrus (3 tích xuôi trừ 3 tích ngược).<br>③ Kiểm lại bằng khai triển theo dòng có số 0.</div>`,
            say: "Nhận diện dạng hai. Dạng này xuất hiện khi định thức có cỡ nhỏ, hai hoặc ba, với số cụ thể hoặc có tham số. Các bước chung của dạng: cấp hai thì lấy tích đường chéo chính trừ tích đường chéo phụ. Cấp ba thì dùng quy tắc Sarrus, ba tích đường chéo xuôi trừ ba tích đường chéo ngược. Cuối cùng nên kiểm lại bằng khai triển theo một dòng có số không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Sarrus — Ch. V ví dụ 1.5a</span><span class="chip c2">Cách 2: khai triển cột 1 — Ch. V §3.2</span><span class="chip c3">Cách 3: khử Gauss — Ch. V §3.1, Ch. II</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: quy tắc Sarrus, mục một chấm năm của chương năm. Cách hai: khai triển theo cột một, vì cột một có số không, mục ba chấm hai chương năm. Cách ba: khử Gauss, tức là biến đổi sơ cấp về dạng tam giác, mục ba chấm một chương năm, dùng các phép biến đổi dòng của chương hai. Cả ba cách đều ra cùng một đáp số." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận ra cách nhanh</span>Cấp 3 toàn số ⇒ Sarrus (6 tích, không phải nghĩ).<br>Có dòng/cột chứa <b>hai</b> số 0 ⇒ khai triển còn nhanh hơn (chỉ một định thức cấp 2).<br>Cấp $\ge4$ ⇒ khử Gauss.</div>`,
            say: "Dấu hiệu để chọn cách nhanh. Định thức cấp ba toàn số thì dùng Sarrus, sáu phép nhân, không cần suy nghĩ. Nếu có một dòng hoặc một cột chứa hai số không thì khai triển theo nó còn nhanh hơn, vì chỉ còn đúng một định thức cấp hai. Còn từ cấp bốn trở lên thì dùng khử Gauss. Bài của chúng ta có hai số không nhưng nằm ở hai dòng khác nhau, nên lát nữa thầy sẽ so sánh kỹ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Định thức cấp 2, cấp 3 và khai triển", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §1.4–1.5 — cấp 2</span>$$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$$Tích đường chéo chính trừ tích đường chéo phụ.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục một chấm bốn. Định thức cấp hai: a, b ở dòng trên, c, d ở dòng dưới, bằng a d trừ b c. Nói gọn là tích hai phần tử trên đường chéo chính trừ tích hai phần tử trên đường chéo phụ. Công thức này rất quan trọng, vì cả ba cách của chúng ta đều có lúc phải tính định thức cấp hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V ví dụ 1.5a — quy tắc Sarrus (chỉ cấp 3)</span>$$\det=\underbrace{a_{11}a_{22}a_{33}+a_{21}a_{32}a_{13}+a_{31}a_{12}a_{23}}_{\text{3 chéo xuôi, dấu }+}-\underbrace{a_{13}a_{22}a_{31}+a_{23}a_{32}a_{11}+a_{33}a_{12}a_{21}}_{\text{3 chéo ngược, dấu }-}$$</div>`,
            say: "Lý thuyết thứ hai, quy tắc Sarrus. Định thức cấp ba bằng tổng ba tích đường chéo xuôi, trừ tổng ba tích đường chéo ngược. Ba tích xuôi là a một một nhân a hai hai nhân a ba ba; a hai một nhân a ba hai nhân a một ba; a ba một nhân a một hai nhân a hai ba. Ba tích ngược là a một ba nhân a hai hai nhân a ba một; a hai ba nhân a ba hai nhân a một một; a ba ba nhân a một hai nhân a hai một." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 67)</span>Giáo trình in số hạng thứ hai là $a_{21}a_{31}a_{13}$ — hai thừa số cùng cột 1, không thể là một hạng tử. <b>Đúng là $a_{21}a_{32}a_{13}$.</b> Mỗi tích lấy đúng một phần tử ở mỗi dòng và mỗi cột.</div>`,
            say: "Một lưu ý nhỏ: giáo trình ở trang sáu mươi bảy in số hạng thứ hai là a hai một, a ba một, a một ba, trong đó hai thừa số cùng nằm ở cột một, như vậy không thể là một hạng tử của định thức. Công thức đúng là a hai một, a ba hai, a một ba. Cách nhớ chắc nhất: mỗi tích lấy đúng một phần tử ở mỗi dòng và đúng một phần tử ở mỗi cột." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo dòng $i$ / cột $j$</span>$$\det A=\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$$$A_{ij}$: bỏ dòng $i$, cột $j$. Dấu bàn cờ: $\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$.</div>`,
            say: "Lý thuyết thứ ba, chương năm, mục ba chấm hai, khai triển theo một dòng hoặc một cột. Định thức bằng tổng của các tích: dấu trừ một mũ i cộng j, nhân phần tử a i j, nhân định thức con A i j, là định thức còn lại sau khi bỏ dòng i và cột j. Dấu theo bàn cờ: ô một một dấu cộng, ô một hai dấu trừ, ô hai một dấu trừ, ô hai hai dấu cộng, cứ xen kẽ như vậy." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.1, §2.2 — biến đổi sơ cấp</span>• $D_i\to D_i+\lambda D_k$: <b>không đổi</b> định thức.<br>• Đổi chỗ hai dòng: <b>đổi dấu</b>.<br>• Ma trận tam giác: $\det=$ tích đường chéo.</div>`,
            say: "Lý thuyết thứ tư, chương năm, mục ba chấm một và hai chấm hai, dành cho cách ba. Cộng vào một dòng một bội của dòng khác thì định thức không đổi. Đổi chỗ hai dòng thì định thức đổi dấu. Và nếu đưa được về ma trận tam giác thì định thức bằng tích các phần tử trên đường chéo. Đây là các phép biến đổi dòng quen thuộc từ chương hai, nhưng ở đây ta theo dõi cả giá trị định thức." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Quy tắc Sarrus", title: "Ba chéo xuôi trừ ba chéo ngược (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Áp dụng Sarrus: tính 3 tích chéo xuôi, 3 tích chéo ngược, rồi lấy tổng xuôi trừ tổng ngược.</div>`,
            say: "Cách một, quy tắc Sarrus. Em hãy dừng video và thử làm theo cách này trước. Viết ra sáu tích: ba tích chéo xuôi, ba tích chéo ngược. Cẩn thận với dấu âm, ghi rõ ngoặc quanh các số âm. Sau đó lấy tổng ba tích xuôi trừ tổng ba tích ngược. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Chéo xuôi thứ nhất: $a_{11}a_{22}a_{33}=(-1)\cdot1\cdot3=-3$</span></div>`,
            say: "Chéo xuôi thứ nhất đi từ ô góc trên trái xuống góc dưới phải: a một một bằng trừ một, a hai hai bằng một, a ba ba bằng ba. Tích là trừ một nhân một nhân ba, bằng trừ ba. Em để ý: có đúng một số âm trong tích nên kết quả âm." },
          { html: R`<div class="step"><b class="n">2</b><span>Chéo xuôi thứ hai: $a_{21}a_{32}a_{13}=2\cdot1\cdot(-1)=-2$</span></div>`,
            say: "Chéo xuôi thứ hai: a hai một bằng hai, a ba hai bằng một, a một ba bằng trừ một. Đường chéo này đi từ dòng hai cột một, xuống dòng ba cột hai, rồi vòng lên dòng một cột ba. Tích bằng hai nhân một nhân trừ một, bằng trừ hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Chéo xuôi thứ ba: $a_{31}a_{12}a_{23}=0\cdot1\cdot0=0$</span></div>`,
            say: "Chéo xuôi thứ ba: a ba một bằng không, a một hai bằng một, a hai ba bằng không. Có thừa số không nên tích bằng không. Em thấy hai số không của đề đều rơi vào đường chéo này, nên nó không đóng góp gì." },
          { html: R`<div class="box sum"><span class="lbl">Tổng chéo xuôi</span>$$(-3)+(-2)+0=-5$$</div>`,
            say: "Tổng ba tích xuôi: trừ ba cộng trừ hai cộng không, bằng trừ năm. Đây mới là nửa đầu của quy tắc Sarrus. Bây giờ ta sang ba đường chéo ngược, những tích này sẽ bị trừ đi ở bước cuối cùng." },
          { html: R`<div class="step"><b class="n">4</b><span>Chéo ngược thứ nhất: $a_{13}a_{22}a_{31}=(-1)\cdot1\cdot0=0$</span></div>`,
            say: "Chéo ngược thứ nhất đi từ góc trên phải xuống góc dưới trái: a một ba bằng trừ một, a hai hai bằng một, a ba một bằng không. Tích bằng trừ một nhân một nhân không, bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Chéo ngược thứ hai: $a_{23}a_{32}a_{11}=0\cdot1\cdot(-1)=0$</span></div>`,
            say: "Chéo ngược thứ hai: a hai ba bằng không, a ba hai bằng một, a một một bằng trừ một. Thừa số a hai ba bằng không nên cả tích bằng không, dù hai thừa số còn lại khác không. Em đã thấy cả hai đường chéo ngược đầu đều triệt tiêu vì số không của đề." },
          { html: R`<div class="step"><b class="n">6</b><span>Chéo ngược thứ ba: $a_{33}a_{12}a_{21}=3\cdot1\cdot2=6$</span></div>`,
            say: "Chéo ngược thứ ba: a ba ba bằng ba, a một hai bằng một, a hai một bằng hai. Tích bằng ba nhân một nhân hai, bằng sáu. Đây là tích duy nhất khác không trong nhóm ngược. Tổng ba tích ngược là không cộng không cộng sáu, bằng sáu." },
          { html: R`$$\det=\underbrace{-5}_{\text{xuôi}}-\underbrace{6}_{\text{ngược}}=-11$$<div class="callout">Nhớ: <b>trừ cả cụm</b> tổng ngược. $-5-6=-11$, không phải $-5+6$.</div>`,
            say: "Kết luận. Định thức bằng tổng xuôi trừ tổng ngược, tức trừ năm trừ sáu, bằng trừ mười một. Em chú ý bẫy dấu: ta trừ cả cụm tổng ngược, nên trừ năm trừ sáu bằng trừ mười một, chứ không phải trừ năm cộng sáu. Cách một mất khoảng một phút, và đáp số là trừ mười một." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Khai triển theo cột 1", title: "Dùng số 0 để giảm cấp (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khai triển theo <b>cột 1</b> $(-1,2,0)$. Viết dấu bàn cờ, chỉ giữ các phần tử khác 0, tính các định thức cấp 2.</div>`,
            say: "Cách hai, khai triển theo cột một. Em hãy dừng video và thử làm theo cách này trước. Cột một gồm trừ một, hai, không. Phần tử không thì khỏi tính. Em viết dấu theo bàn cờ cho từng phần tử còn lại, tìm định thức con cấp hai tương ứng rồi cộng lại. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="box def"><span class="lbl">Chọn cột 1 vì có số 0</span>$$\det=(-1)^{1+1}(-1)\det A_{11}+(-1)^{2+1}\,2\,\det A_{21}+(-1)^{3+1}\,0\cdot\det A_{31}$$</div>`,
            say: "Bước một, viết công thức khai triển theo cột một, theo mục ba chấm hai. Có ba số hạng. Phần tử trừ một ở ô một một, dấu trừ một mũ hai, tức dấu cộng. Phần tử hai ở ô hai một, dấu trừ một mũ ba, tức dấu trừ. Phần tử không ở ô ba một nhân gì cũng bằng không, nên ta bỏ luôn số hạng thứ ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$A_{11}$: bỏ dòng 1, cột 1 $\Rightarrow\begin{vmatrix}1&0\\1&3\end{vmatrix}=1\cdot3-0\cdot1=3$</span></div>`,
            say: "Bước hai, định thức con A một một. Bỏ dòng một và cột một, còn lại dòng hai là một, không và dòng ba là một, ba. Định thức cấp hai này bằng một nhân ba trừ không nhân một, bằng ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$A_{21}$: bỏ dòng 2, cột 1 $\Rightarrow\begin{vmatrix}1&-1\\1&3\end{vmatrix}=1\cdot3-(-1)\cdot1=4$</span></div>`,
            say: "Bước ba, định thức con A hai một. Bỏ dòng hai và cột một, còn lại dòng một là một, trừ một và dòng ba là một, ba. Định thức bằng một nhân ba, trừ trừ một nhân một. Ba trừ, trừ một, tức ba cộng một, bằng bốn." },
          { html: R`$$\det=(+1)(-1)\cdot3+(-1)\cdot2\cdot4+0=-3-8$$`,
            say: "Bước bốn, thay vào. Số hạng thứ nhất: dấu cộng, nhân trừ một, nhân ba, bằng trừ ba. Số hạng thứ hai: dấu trừ, nhân hai, nhân bốn, bằng trừ tám. Số hạng thứ ba bằng không. Cộng lại: trừ ba cộng trừ tám." },
          { html: R`$$\det=-3-8=-11$$<div class="callout">Khớp Cách 1. Cách này cũng mất khoảng 1 phút, chỉ có <b>2</b> định thức cấp 2.</div>`,
            say: "Kết quả: trừ ba trừ tám bằng trừ mười một, đúng bằng cách một. Cách hai cũng mất khoảng một phút, và em thấy nó chỉ có hai định thức cấp hai nhỏ xíu, ít số hạng hơn Sarrus. Nếu cột hoặc dòng có hai số không thì chỉ còn một định thức cấp hai, còn nhanh hơn nữa." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Khử Gauss", title: "Biến đổi dòng để tạo số 0 (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng phần tử $a_{11}=-1$ làm trụ, tạo số $0$ dưới nó (chú ý ô $(3,1)$ đã bằng 0). Rồi tính định thức còn lại.</div>`,
            say: "Cách ba, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Lấy phần tử trừ một ở góc trên trái làm trụ, và biến các phần tử bên dưới nó thành không. Em để ý ô dòng ba cột một vốn đã là không, nên chỉ cần xử lý dòng hai. Rồi tính định thức của ma trận thu được.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2\to D_2+2D_1$ (không đổi định thức). Dòng 1: $(-1,1,-1)$; dòng 2: $(2,1,0)$.</span></div>`,
            say: "Bước một. Muốn xóa số hai ở dòng hai cột một, ta cộng vào dòng hai hai lần dòng một, vì hai cộng hai nhân trừ một bằng không. Phép biến đổi cộng bội của dòng khác không làm đổi định thức, theo mục ba chấm một. Ta tính từng phần tử của dòng hai mới ở bước sau." },
          { html: R`<div class="step"><b class="n">2</b><span>$2+2(-1)=0$; $\ 1+2\cdot1=3$; $\ 0+2(-1)=-2$ ⇒ dòng 2 mới $=(0,3,-2)$</span></div>`,
            say: "Tính từng phần tử. Phần tử đầu: hai cộng hai nhân trừ một, bằng không. Phần tử giữa: một cộng hai nhân một, bằng ba. Phần tử cuối: không cộng hai nhân trừ một, bằng trừ hai. Vậy dòng hai mới là không, ba, trừ hai. Dòng ba vẫn là không, một, ba vì ta chưa đụng tới." },
          { html: R`$$\begin{vmatrix}-1&1&-1\\0&3&-2\\0&1&3\end{vmatrix}$$<div class="callout">Cột 1 chỉ còn một số khác 0: $a_{11}=-1$.</div>`,
            say: "Bây giờ định thức có dạng: dòng một là trừ một, một, trừ một; dòng hai là không, ba, trừ hai; dòng ba là không, một, ba. Cột một chỉ còn đúng một phần tử khác không, là trừ một ở góc trên trái. Đến đây ta khai triển theo cột một, hoặc tiếp tục khử." },
          { html: R`$$\det=(-1)\begin{vmatrix}3&-2\\1&3\end{vmatrix}=(-1)\big(3\cdot3-(-2)\cdot1\big)$$`,
            say: "Khai triển theo cột một, chỉ còn một số hạng, dấu cộng vì ô một một. Định thức bằng trừ một nhân định thức cấp hai gồm ba, trừ hai ở dòng trên và một, ba ở dòng dưới. Định thức cấp hai ấy bằng ba nhân ba trừ, trừ hai nhân một." },
          { html: R`$$\det=(-1)(9+2)=-11$$<div class="callout">Khớp Cách 1 và 2. Cách 3 ≈ 1,5 phút — dài hơn vì phải biến đổi trước, nhưng <b>luôn dùng được</b> cho mọi cấp.</div>`,
            say: "Ba nhân ba bằng chín, cộng hai bằng mười một. Nhân với trừ một ra trừ mười một. Cả ba cách cùng ra trừ mười một. Cách ba mất khoảng một phút rưỡi, dài hơn vì phải biến đổi trước, nhưng ưu điểm là dùng được cho mọi cấp, kể cả cấp mười, nơi Sarrus hoàn toàn bó tay." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Sarrus</td><td>Ch. V §1.5</td><td>≈ 1 phút</td><td>Cấp 3 toàn số</td></tr><tr><td>2. Khai triển cột 1</td><td>Ch. V §3.2</td><td>≈ 1 phút</td><td>Có số 0, nhất là hai số 0 cùng dòng/cột</td></tr><tr><td>3. Khử Gauss</td><td>Ch. V §3.1, Ch. II</td><td>≈ 1,5 phút</td><td>Cấp $\ge4$</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng Sarrus, khoảng một phút, hợp với định thức cấp ba toàn số. Cách hai dùng khai triển theo cột một, cũng khoảng một phút, hợp khi có số không, nhất là hai số không cùng một dòng hoặc cột. Cách ba dùng khử Gauss, khoảng một phút rưỡi ở cấp ba, nhưng sẽ là cách duy nhất khả thi khi cấp từ bốn trở lên." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Cấp 3, hai số 0 nằm ở hai dòng khác nhau, không có dòng/cột nào có hai số 0 ⇒ chọn <b>Sarrus</b>: 6 tích, không phải nghĩ. Khai triển cột 1 ngang bằng; dùng làm cách <b>kiểm lại</b>.</div>`,
            say: "Cho bài này, thầy khuyên dùng Sarrus. Định thức cấp ba, hai số không nằm ở hai dòng khác nhau, nên không có dòng hay cột nào chứa hai số không để khai triển một phát ra ngay. Sarrus chỉ có sáu tích, không phải suy nghĩ, và rất khó lạc hướng. Khai triển theo cột một cũng nhanh ngang, nên em dùng nó để kiểm tra lại đáp số." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Cấp 2 ⇒ $ad-bc$.<br>② Cấp 3 toàn số ⇒ Sarrus.<br>③ Cấp 3 mà một dòng/cột có <b>hai</b> số 0 ⇒ khai triển theo nó (1 định thức cấp 2).<br>④ Cấp $\ge4$ ⇒ tạo số 0 rồi khai triển, hoặc khử về tam giác.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: cấp hai thì a d trừ b c. Hai: cấp ba toàn số thì dùng Sarrus. Ba: cấp ba mà có một dòng hoặc một cột chứa hai số không thì khai triển theo nó, chỉ còn một định thức cấp hai. Bốn: từ cấp bốn trở lên, không có Sarrus, em tạo thêm số không rồi khai triển, hoặc khử về tam giác. Dạng bảy sẽ làm kỹ cấp bốn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: khai triển theo dòng 2</span>Dòng 2 $=(2,1,0)$: $$-2\begin{vmatrix}1&-1\\1&3\end{vmatrix}+1\begin{vmatrix}-1&-1\\0&3\end{vmatrix}=-2\cdot4+(-3)=-11\ \checkmark$$</div>`,
            say: "Mẹo thử lại hai mươi giây: khai triển theo một dòng hoặc cột khác với cách em đã dùng. Chọn dòng hai là hai, một, không. Số hạng đầu: dấu trừ, nhân hai, nhân định thức bốn, bằng trừ tám. Số hạng hai: dấu cộng, nhân một, nhân định thức gồm trừ một, trừ một, không, ba, bằng trừ ba. Cộng lại trừ mười một, khớp. Hai cách khác nhau cùng ra một số thì rất đáng tin." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: chẵn – lẻ</span>Đổi mọi phần tử sang số dư khi chia $2$: $\begin{pmatrix}1&1&1\\0&1&0\\0&1&1\end{pmatrix}$ có $\det=1\cdot(1\cdot1-0\cdot1)=1$ ⇒ định thức phải là <b>số lẻ</b>. $-11$ lẻ ✔</div>`,
            say: "Mẹo thứ hai, thử tính chẵn lẻ. Thay mỗi phần tử bằng số dư khi chia cho hai, trừ một thành một. Ta được dòng một là một, một, một; dòng hai là không, một, không; dòng ba là không, một, một. Định thức của ma trận này bằng một nhân, một nhân một trừ không nhân một, bằng một. Vậy định thức thật phải là số lẻ. Trừ mười một là số lẻ, nên không bị loại. Mẹo này bắt nhanh các lỗi cộng trừ lệch một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — dùng Sarrus cho cấp 4</span>Sarrus <b>chỉ</b> đúng cho cấp 3. Cấp 4 có $24$ hạng tử chứ không phải $8$: “kẻ 4 đường chéo” là <b>sai</b>.</div>`,
            say: "Bẫy thứ nhất: dùng Sarrus cho cấp bốn. Quy tắc này chỉ đúng với cấp ba. Định thức cấp bốn có hai mươi bốn hạng tử, không phải tám. Nếu em kẻ bốn đường chéo xuôi trừ bốn đường chéo ngược thì chắc chắn sai, và đây là lỗi mà giáo viên chấm bài gặp rất nhiều. Cấp bốn phải dùng khai triển hoặc khử Gauss." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — dấu</span>• Mỗi tích có số âm: viết rõ ngoặc $(-1)\cdot1\cdot3$ rồi mới nhân.<br>• Tổng ngược phải <b>trừ cả cụm</b>: $-5-6$.<br>• Khai triển: quên dấu $(-1)^{i+j}$ ở ô $(2,1)$, $(1,2)$…</div>`,
            say: "Bẫy thứ hai, các lỗi dấu. Một: mỗi tích có số âm, hãy viết ngoặc quanh số âm rồi mới nhân, đừng nhẩm. Hai: tổng ba tích ngược phải được trừ cả cụm, trừ năm trừ sáu chứ không phải trừ năm cộng sáu. Ba: khi khai triển, các ô có tổng chỉ số lẻ như ô hai một hay ô một hai mang dấu trừ, rất dễ bị quên dấu này." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}=-11$$</div><div class="callout">Sarrus: $-5-6$ · Khai triển cột 1: $-3-8$ · Gauss: $(-1)(9+2)$ — cả ba cùng ra $-11$.</div>`,
            say: "Tóm tắt dạng hai. Đáp số của ví dụ: định thức bằng trừ mười một. Sarrus cho trừ năm trừ sáu. Khai triển theo cột một cho trừ ba trừ tám. Khử Gauss cho trừ một nhân, chín cộng hai. Ba cách cùng ra trừ mười một, và em có thể dùng hai cách để tự kiểm tra lẫn nhau." },
          { html: R`<div class="callout">🎯 Đề thi: nhìn <b>cấp</b> và <b>số 0</b> trước. Cấp 3 ⇒ Sarrus (hoặc khai triển nếu có hai số 0 cùng dòng/cột). Cấp 4 ⇒ dạng 7. Thử lại bằng <b>khai triển theo dòng khác</b> hoặc kiểm tra <b>chẵn lẻ</b>.</div>`,
            say: "Chiến lược thi. Đầu tiên nhìn cấp và đếm số không. Cấp ba thì dùng Sarrus, hoặc khai triển nếu có một dòng hay cột chứa hai số không. Cấp bốn thì chuyển sang dạng bảy, tạo số không rồi khai triển. Cuối cùng luôn thử lại bằng cách khai triển theo dòng khác, hoặc kiểm tra tính chẵn lẻ. Video tiếp theo là dạng bảy, định thức cấp bốn, nơi sự khác biệt giữa các cách rất rõ." }
        ]}
      ]}
    ]
  };
})();
