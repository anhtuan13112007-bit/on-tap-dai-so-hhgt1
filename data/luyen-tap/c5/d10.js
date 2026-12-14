/* Video giải bài — Chương 5, d10: Dạng 10 — ví dụ mẫu (Ma trận ngược bằng ma trận phụ hợp) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d10"] = {
    id: "g-d10", title: "Dạng 10 — Ma trận ngược: phụ hợp, Gauss–Jordan hay giải hệ Ax = y (ví dụ Bài 13)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 10 — Ma trận ngược</h3><div class="box q"><span class="lbl">Ví dụ mẫu (Bài 13)</span>Tìm nghịch đảo của$$A=\begin{pmatrix}1&1&2\\2&-1&3\\-1&4&0\end{pmatrix}$$</div>`,
            say: "Chào em. Đây là video về Dạng mười của chương năm: tìm ma trận nghịch đảo. Ví dụ mẫu là ý b của Bài mười ba: ma trận A cấp ba có các dòng là một, một, hai; hai, trừ một, ba; trừ một, bốn, không. Video này không chỉ giải một ma trận. Thầy dạy cả dạng: khi nào nhận ra, có những cách nào ở chương hai và chương năm, và cách nào nhanh nhất khi đi thi. Thầy sẽ giải thật chậm, em theo từng bước nhé." },
          { html: R`<div class="chips"><span class="chip c1">Cấp 3, toàn số nguyên</span><span class="chip c2">Có một số 0 ở ô $(3,3)$</span><span class="chip c3">Cần: $A^{-1}$ và kiểm $AA^{-1}=I$</span></div><div class="callout">Câu hỏi: $A$ có khả nghịch không? Nếu có, $A^{-1}$ là gì?</div>`,
            say: "Thầy gạch chân ba điều. Một: ma trận cấp ba, toàn số nguyên, nên các phép tính sẽ gọn nếu ta chọn đúng cách. Hai: có một số không ở dòng ba, cột ba, nó sẽ giúp ta bớt một phép tính ở bảng phần phụ. Ba: ta cần tìm A nghịch đảo, và sau đó phải kiểm tra lại bằng phép nhân A với A nghịch đảo, để chắc là đúng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 10 là gì? Có mấy cách?", scenes: [
        { title: "Nhận ra Dạng 10 và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Khi nào là Dạng 10</span>Đề có chữ “<b>tìm ma trận nghịch đảo</b>”, “$A^{-1}$”, “<b>khả nghịch</b>” — ma trận cấp 2, 3 (Bài 13), có tham số (Bài 14), hoặc chứng minh tính chất của $A^{-1}$ (Bài 12).</div>`,
            say: "Nhận diện. Em gặp Dạng mười khi đề có các cụm từ như tìm ma trận nghịch đảo, A nghịch đảo, hay hỏi ma trận có khả nghịch không. Ma trận thường cấp hai hoặc cấp ba, như Bài mười ba. Nếu có tham số thì sang Dạng mười một, và nếu đề cho ma trận tam giác rồi bảo chứng minh tính chất của ma trận nghịch đảo thì là Bài mười hai, cùng dạng này." },
          { html: R`<div class="step"><b class="n">1</b><span>Tính $\det A$; nếu $=0$ thì không khả nghịch.</span></div><div class="step"><b class="n">2</b><span>Lập bảng $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$, <b>chuyển vị</b> được $\operatorname{adj}A$.</span></div><div class="step"><b class="n">3</b><span>$A^{-1}=\dfrac1{\det A}\operatorname{adj}A$; kiểm $AA^{-1}=I$.</span></div>`,
            say: "Các bước chung của cách phụ hợp, đúng như trong sách. Bước một: tính định thức của A, nếu bằng không thì A không khả nghịch và dừng. Bước hai: lập bảng chín phần phụ đại số, nhớ dấu bàn cờ, rồi chuyển vị để được ma trận phụ hợp adj A. Bước ba: nghịch đảo bằng adj A chia cho định thức, và kiểm tra bằng phép nhân." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: phụ hợp — Ch. V §4.1</span><span class="chip c2">Cách 2: Gauss–Jordan $(A\mid I)$ — Ch. II</span><span class="chip c3">Cách 3: giải hệ $Ax=y$ — Ch. II</span></div><div class="callout">Cả ba cho <b>cùng một</b> ma trận $A^{-1}$; khác nhau ở chỗ nhanh hay chậm, dễ sai hay khó sai.</div>`,
            say: "Có ba cách. Cách một, dùng ma trận phụ hợp của chương năm, mục bốn chấm một. Cách hai, khử Gauss Jordan trên ma trận A ghép với I, của chương hai. Cách ba, giải hệ phương trình A x bằng y theo y, cũng ở chương hai. Ba cách cho cùng một kết quả. Điều em cần học là chọn cách nào cho nhanh và ít sai, và thầy sẽ so sánh cụ thể trên chính ví dụ này." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chọn nhanh (nói trước)</span>$2\times2$ ⇒ luôn phụ hợp.<br>$3\times3$ ⇒ phụ hợp nếu $\det$ nhỏ; Gauss–Jordan nếu nhiều số 0 hoặc đề yêu cầu.<br>Cấp $\ge4$ ⇒ Gauss–Jordan.</div>`,
            say: "Thầy nói trước quy tắc chọn, rồi lát nữa ta kiểm chứng. Ma trận cấp hai: luôn dùng phụ hợp, vì có công thức gọn. Cấp ba: dùng phụ hợp nếu định thức nhỏ, còn Gauss Jordan nếu ma trận có nhiều số không hoặc đề yêu cầu. Cấp bốn trở lên: dùng Gauss Jordan, vì phụ hợp phải tính mười sáu định thức cấp ba, quá dài." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Phụ hợp, Gauss–Jordan, hệ phương trình", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V Mệnh đề 4.1</span>$A$ khả nghịch $\iff\det A\neq0$, và khi đó$$A^{-1}=\frac1{\det A}\operatorname{adj}A$$</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mệnh đề bốn chấm một. Ma trận vuông A khả nghịch khi và chỉ khi định thức của A khác không, và khi đó A nghịch đảo bằng một chia định thức A, nhân ma trận phụ hợp adj A. Đây là nền của cách một, và cũng cho ta điều kiện biết trước có nghịch đảo hay không." },
          { html: R`<div class="box def"><span class="lbl">Ch. V §4.1 — phần phụ đại số và chuyển vị</span>$\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$, $A_{ij}$: bỏ dòng $i$, cột $j$.<br>$(\operatorname{adj}A)_{ij}=\tilde a_{ji}$ — <b>chỉ số đảo</b>.</div><div class="callout">Dấu bàn cờ: $\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$</div>`,
            say: "Nhắc lại định nghĩa. Phần phụ đại số a ngã i j bằng trừ một mũ i cộng j, nhân định thức của A i j, là ma trận A bỏ dòng i và cột j. Ma trận phụ hợp là chuyển vị của bảng các phần phụ: phần tử dòng i cột j của adj A là a ngã j i, chỉ số bị đảo. Dấu của phần phụ theo bàn cờ: cộng, trừ, cộng; trừ, cộng, trừ; cộng, trừ, cộng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Gauss–Jordan</span>Khử $(A\mid I)\to(I\mid A^{-1})$ bằng ba phép dòng: nhân một dòng với $\lambda\neq0$; cộng bội của dòng này vào dòng khác; đổi chỗ hai dòng.</div>`,
            say: "Lý thuyết thứ hai, chương hai, khử Gauss Jordan. Ta ghép A với ma trận đơn vị I thành một ma trận có sáu cột, rồi dùng ba phép biến đổi dòng: nhân một dòng với số khác không, cộng một bội của dòng này vào dòng khác, và đổi chỗ hai dòng. Khi khối bên trái trở thành I thì khối bên phải chính là A nghịch đảo, vì mỗi phép dòng là nhân bên trái cả hai khối với cùng một ma trận khả nghịch." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — hệ phương trình</span>$Ax=y\iff x=A^{-1}y$. Giải hệ với vế phải là <b>chữ</b> $y_1,y_2,y_3$: hệ số của $y_j$ trong $x_i$ chính là ô $(i,j)$ của $A^{-1}$.</div>`,
            say: "Lý thuyết thứ ba, cũng ở chương hai. Hệ A x bằng y tương đương với x bằng A nghịch đảo nhân y, khi A khả nghịch. Vậy nếu ta giải hệ này với vế phải để nguyên là các chữ y một, y hai, y ba, thì hệ số của y j trong biểu thức của x i chính là phần tử dòng i cột j của A nghịch đảo. Giải hệ như vậy thực chất là tìm A nghịch đảo." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ma trận phụ hợp", title: "Công thức A⁻¹ = adj A / det A (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước bằng phụ hợp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det A$ bằng Sarrus, lập bảng 9 phần phụ $\tilde a_{ij}$, chuyển vị, chia cho $\det A$. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách một, ma trận phụ hợp. Em hãy dừng video và thử làm theo cách này trước. Tính định thức bằng quy tắc Sarrus, lập bảng chín phần phụ đại số, nhớ dấu bàn cờ, rồi chuyển vị và chia cho định thức. Làm xong thì bật lại video để đối chiếu từng bước với thầy nhé.", wait: 120 },
          { html: R`Sarrus, ba tích xuôi:$$1\cdot(-1)\cdot0+1\cdot3\cdot(-1)+2\cdot2\cdot4=0-3+16=13$$Ba tích ngược:$$2\cdot(-1)\cdot(-1)+1\cdot3\cdot4+1\cdot2\cdot0=2+12+0=14$$`,
            say: "Bước một, tính định thức bằng Sarrus. Ba tích theo đường chéo xuôi: một nhân trừ một nhân không bằng không; một nhân ba nhân trừ một bằng trừ ba; hai nhân hai nhân bốn bằng mười sáu. Tổng: không trừ ba cộng mười sáu bằng mười ba. Ba tích theo đường chéo ngược: hai nhân trừ một nhân trừ một bằng hai; một nhân ba nhân bốn bằng mười hai; một nhân hai nhân không bằng không. Tổng bằng mười bốn." },
          { html: R`$$\det A=13-14=-1\neq0$$<div class="callout">$\det A=-1$ ⇒ $A$ khả nghịch, và $A^{-1}=-\operatorname{adj}A$ — toàn số nguyên.</div>`,
            say: "Định thức bằng mười ba trừ mười bốn, bằng trừ một, khác không, nên A khả nghịch. Chú ý định thức bằng trừ một rất đẹp: A nghịch đảo bằng trừ adj A, nên không có phân số nào. Đây là lý do cách phụ hợp hợp với ma trận này. Bây giờ ta lập chín phần phụ, mỗi phần phụ là một định thức cấp hai kèm dấu bàn cờ." },
          { html: R`Hàng 1 của bảng phần phụ:$$\tilde a_{11}=+\begin{vmatrix}-1&3\\4&0\end{vmatrix}=0-12=-12$$$$\tilde a_{12}=-\begin{vmatrix}2&3\\-1&0\end{vmatrix}=-(0+3)=-3$$$$\tilde a_{13}=+\begin{vmatrix}2&-1\\-1&4\end{vmatrix}=8-1=7$$`,
            say: "Hàng một của bảng. Phần phụ a ngã một một: bỏ dòng một, cột một, còn trừ một, ba, bốn, không; định thức bằng trừ một nhân không, trừ ba nhân bốn, bằng trừ mười hai, dấu cộng. Phần phụ a ngã một hai: bỏ dòng một, cột hai, còn hai, ba, trừ một, không; định thức bằng không cộng ba bằng ba, dấu trừ nên bằng trừ ba. Phần phụ a ngã một ba: còn hai, trừ một, trừ một, bốn; định thức tám trừ một bằng bảy, dấu cộng." },
          { html: R`Hàng 2:$$\tilde a_{21}=-\begin{vmatrix}1&2\\4&0\end{vmatrix}=-(0-8)=8$$$$\tilde a_{22}=+\begin{vmatrix}1&2\\-1&0\end{vmatrix}=0+2=2$$$$\tilde a_{23}=-\begin{vmatrix}1&1\\-1&4\end{vmatrix}=-(4+1)=-5$$`,
            say: "Hàng hai. Phần phụ a ngã hai một: bỏ dòng hai, cột một, còn một, hai, bốn, không; định thức bằng không trừ tám bằng trừ tám, dấu trừ nên bằng tám. Phần phụ a ngã hai hai: còn một, hai, trừ một, không; định thức bằng không cộng hai bằng hai, dấu cộng. Phần phụ a ngã hai ba: còn một, một, trừ một, bốn; định thức bốn cộng một bằng năm, dấu trừ nên bằng trừ năm." },
          { html: R`Hàng 3:$$\tilde a_{31}=+\begin{vmatrix}1&2\\-1&3\end{vmatrix}=3+2=5$$$$\tilde a_{32}=-\begin{vmatrix}1&2\\2&3\end{vmatrix}=-(3-4)=1$$$$\tilde a_{33}=+\begin{vmatrix}1&1\\2&-1\end{vmatrix}=-1-2=-3$$`,
            say: "Hàng ba. Phần phụ a ngã ba một: bỏ dòng ba, cột một, còn một, hai, trừ một, ba; định thức ba cộng hai bằng năm, dấu cộng. Phần phụ a ngã ba hai: còn một, hai, hai, ba; định thức ba trừ bốn bằng trừ một, dấu trừ nên bằng một. Phần phụ a ngã ba ba: còn một, một, hai, trừ một; định thức trừ một trừ hai bằng trừ ba, dấu cộng." },
          { html: R`$$(\tilde a_{ij})=\begin{pmatrix}-12&-3&7\\8&2&-5\\5&1&-3\end{pmatrix}$$<div class="callout">Kiểm $\det A$ lần hai: dòng 1 × phần phụ dòng 1 $=1\cdot(-12)+1\cdot(-3)+2\cdot7=-1$ ✔ (Ch. V §3.2).</div>`,
            say: "Bảng chín phần phụ là trừ mười hai, trừ ba, bảy; tám, hai, trừ năm; năm, một, trừ ba. Ta kiểm tra bảng ngay bằng khai triển định thức theo dòng một: lấy các phần tử dòng một của A nhân với phần phụ tương ứng, một nhân trừ mười hai, cộng một nhân trừ ba, cộng hai nhân bảy, bằng trừ mười hai trừ ba cộng mười bốn, bằng trừ một. Trùng với Sarrus, nên dòng một của bảng chắc đúng." },
          { html: R`Chuyển vị: cột $j$ của bảng thành dòng $j$.$$\operatorname{adj}A=\begin{pmatrix}-12&8&5\\-3&2&1\\7&-5&-3\end{pmatrix}$$<div class="callout">$\tilde a_{12}=-3$ nằm ở ô $(2,1)$ của $\operatorname{adj}A$.</div>`,
            say: "Bước ba, chuyển vị. Dòng một của bảng thành cột một của adj A, dòng hai thành cột hai, dòng ba thành cột ba. Ta được dòng một của adj A là trừ mười hai, tám, năm; dòng hai là trừ ba, hai, một; dòng ba là bảy, trừ năm, trừ ba. Em để ý phần phụ a ngã một hai bằng trừ ba, bây giờ nằm ở ô dòng hai, cột một. Đây là chỗ hay sai nhất, vì quên chuyển vị." },
          { html: R`$$A^{-1}=\frac1{-1}\operatorname{adj}A=\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$$`,
            say: "Bước bốn, chia cho định thức bằng trừ một, tức là đổi dấu mọi phần tử của adj A. Ta được A nghịch đảo có dòng một là mười hai, trừ tám, trừ năm; dòng hai là ba, trừ hai, trừ một; dòng ba là trừ bảy, năm, ba. Toàn là số nguyên, đúng như dự đoán từ định thức bằng trừ một." },
          { html: R`Dòng 1 của $A$ × cột 1 của $A^{-1}$:$$1\cdot12+1\cdot3+2\cdot(-7)=1$$Dòng 1 × cột 2:$$1\cdot(-8)+1\cdot(-2)+2\cdot5=0$$`,
            say: "Kiểm tra bằng phép nhân. Dòng một của A là một, một, hai, nhân cột một của A nghịch đảo là mười hai, ba, trừ bảy: mười hai cộng ba trừ mười bốn bằng một, đúng vì ô đường chéo phải bằng một. Dòng một nhân cột hai, là trừ tám, trừ hai, năm: trừ tám trừ hai cộng mười bằng không, đúng vì ô ngoài đường chéo phải bằng không. Cách một mất khoảng sáu phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Gauss–Jordan (A | I)", title: "Khử dòng, có mẹo tránh phân số (≈ 6–7 phút)", scenes: [
        { title: "Giải chậm từng bước bằng Gauss–Jordan", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khử $(A\mid I)\to(I\mid A^{-1})$. Chú ý: trụ ở cột 2 sẽ là $-3$ — làm sao để <b>không</b> sinh phân số? Em <b>dừng video</b> và thử.</div>`,
            say: "Cách hai, Gauss Jordan. Em hãy dừng video và thử làm theo cách này trước. Ghép A với I rồi khử về I ghép A nghịch đảo. Thầy gợi ý một điều: sau khi khử cột một, trụ ở cột hai sẽ là trừ ba, và nếu chia cho trừ ba ta sẽ gặp phân số. Em hãy nghĩ xem có cách nào cộng trừ các dòng để được trụ bằng một hoặc trừ một, không có phân số.", wait: 120 },
          { html: R`<div class="step"><b class="n">D1</b><span>$(1,1,2\mid1,0,0)$</span></div><div class="step"><b class="n">D2</b><span>$(2,-1,3\mid0,1,0)$</span></div><div class="step"><b class="n">D3</b><span>$(-1,4,0\mid0,0,1)$</span></div>`,
            say: "Ghép A với ma trận đơn vị cấp ba, ta có ba dòng. Dòng một: một, một, hai, và một, không, không. Dòng hai: hai, trừ một, ba, và không, một, không. Dòng ba: trừ một, bốn, không, và không, không, một. Dấu thanh đứng thể hiện ranh giới giữa khối A bên trái và khối I bên phải. Cột một đã có trụ bằng một ở dòng một, nên ta dùng nó để khử." },
          { html: R`$D_2\to D_2-2D_1,\quad D_3\to D_3+D_1$:<div class="step"><b class="n">D2</b><span>$(0,-3,-1\mid-2,1,0)$</span></div><div class="step"><b class="n">D3</b><span>$(0,5,2\mid1,0,1)$</span></div>`,
            say: "Bước một, khử cột một. Dòng hai trừ hai lần dòng một: hai trừ hai bằng không; trừ một trừ hai bằng trừ ba; ba trừ bốn bằng trừ một; ở khối phải, không trừ hai bằng trừ hai, một, không. Dòng ba cộng dòng một: trừ một cộng một bằng không; bốn cộng một bằng năm; không cộng hai bằng hai; khối phải là một, không, một. Cột một bây giờ chỉ còn trụ ở dòng một." },
          { html: R`<div class="callout">Trụ cột 2 là $-3$ hoặc $5$. Chia cho $-3$: $(0,1,\frac13\mid\frac23,-\frac13,0)$ — <b>phân số</b>, dễ sai.</div><div class="box warn"><span class="lbl">Mẹo</span>Tìm tổ hợp của hai dòng cho trụ $\pm1$: $2\cdot(-3)+5=-1$.</div>`,
            say: "Đây là chỗ để thầy dạy mẹo. Nếu chia dòng hai cho trừ ba, ta được các phân số một phần ba, hai phần ba, rất dễ nhầm. Thay vào đó, nhìn hai số trụ trừ ba và năm: hai lần trừ ba cộng năm bằng trừ một. Vậy lấy hai lần dòng hai, cộng dòng ba, ta được trụ bằng trừ một, không có phân số. Mẹo này dùng được bất cứ khi nào hai trụ có tổ hợp bằng cộng trừ một." },
          { html: R`$D_2\to2D_2+D_3$:<div class="step"><b class="n">•</b><span>Vế trái: $(0,-6+5,-2+2)=(0,-1,0)$</span></div><div class="step"><b class="n">•</b><span>Vế phải: $(-4+1,\ 2+0,\ 0+1)=(-3,2,1)$</span></div><div class="callout">$D_2=(0,-1,0\mid-3,2,1)$ — trụ $-1$, <b>không</b> còn số hạng nào ở cột 3.</div>`,
            say: "Thực hiện. Hai lần dòng hai bằng không, trừ sáu, trừ hai, và trừ bốn, hai, không. Cộng dòng ba là không, năm, hai, và một, không, một. Vế trái: không, trừ sáu cộng năm bằng trừ một, trừ hai cộng hai bằng không. Vế phải: trừ bốn cộng một bằng trừ ba; hai cộng không bằng hai; không cộng một bằng một. Dòng hai mới là không, trừ một, không, rồi trừ ba, hai, một. Còn đẹp hơn mong đợi: số ở cột ba cũng bằng không." },
          { html: R`$D_2\to-D_2$:<div class="step"><b class="n">D2</b><span>$(0,1,0\mid3,-2,-1)$</span></div><div class="callout">Dòng 2 của $A^{-1}$ đã xong: $(3,-2,-1)$.</div>`,
            say: "Đổi dấu dòng hai, tức nhân với trừ một, ta được không, một, không, và ba, trừ hai, trừ một. Dòng này có khối trái đã là dòng hai của ma trận đơn vị, nên khối phải là ba, trừ hai, trừ một chính là dòng hai của A nghịch đảo. Em ghi nhớ để lát nữa so với kết quả cách một: dòng hai của A nghịch đảo là ba, trừ hai, trừ một." },
          { html: R`$D_1\to D_1-D_2,\quad D_3\to D_3-5D_2$:<div class="step"><b class="n">D1</b><span>$(1,0,2\mid-2,2,1)$</span></div><div class="step"><b class="n">D3</b><span>$(0,0,2\mid-14,10,6)$</span></div>`,
            say: "Dùng dòng hai khử cột hai. Dòng một trừ dòng hai: một, không, hai, và một trừ ba bằng trừ hai, không cộng hai bằng hai, không cộng một bằng một. Dòng ba trừ năm lần dòng hai: không, không, hai ở khối trái, vì năm trừ năm bằng không và hai trừ không bằng hai; khối phải là một trừ mười lăm bằng trừ mười bốn, không cộng mười bằng mười, một cộng năm bằng sáu." },
          { html: R`$D_3\to\frac12D_3$:<div class="step"><b class="n">D3</b><span>$(0,0,1\mid-7,5,3)$</span></div><div class="callout">Dòng 3 của $A^{-1}$ xong: $(-7,5,3)$.</div>`,
            say: "Chia dòng ba cho hai: không, không, một, và trừ bảy, năm, ba. Vì mười bốn, mười, sáu đều chia hết cho hai nên không có phân số. Khối trái của dòng ba đã là dòng ba của ma trận đơn vị, vậy dòng ba của A nghịch đảo là trừ bảy, năm, ba. Bây giờ chỉ còn dòng một cần khử số hai ở cột ba." },
          { html: R`$D_1\to D_1-2D_3$:<div class="step"><b class="n">D1</b><span>$(1,0,0\mid-2+14,\ 2-10,\ 1-6)$</span></div><div class="step"><b class="n">D1</b><span>$(1,0,0\mid12,-8,-5)$</span></div>`,
            say: "Bước cuối. Dòng một trừ hai lần dòng ba. Khối trái: hai trừ hai bằng không, nên được một, không, không. Khối phải: trừ hai trừ hai nhân trừ bảy, bằng trừ hai cộng mười bốn bằng mười hai; hai trừ hai nhân năm, bằng hai trừ mười bằng trừ tám; một trừ hai nhân ba, bằng một trừ sáu bằng trừ năm. Dòng một của A nghịch đảo là mười hai, trừ tám, trừ năm." },
          { html: R`$$A^{-1}=\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$$<div class="callout">✔ Trùng Cách 1. Ghi nhớ: <b>không có phân số</b> nhờ mẹo $2D_2+D_3$.</div>`,
            say: "Ghép ba dòng lại: mười hai, trừ tám, trừ năm; ba, trừ hai, trừ một; trừ bảy, năm, ba. Đúng là kết quả của cách một. Cách hai mất khoảng sáu đến bảy phút, ngang cách một, nhưng nhờ mẹo hai D hai cộng D ba, ta tránh được hoàn toàn phân số. Nếu không có mẹo, ta sẽ chia cho trừ ba và phải làm việc với một phần ba, hai phần ba suốt phần còn lại." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Giải hệ Ax = y theo y", title: "Hệ số của y chính là A⁻¹ (≈ 8 phút)", scenes: [
        { title: "Giải hệ với vế phải là chữ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giải $Ax=y$ với $y=(y_1,y_2,y_3)$ là các chữ: rút $x_1,x_2,x_3$ theo $y_1,y_2,y_3$. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách ba, giải hệ A x bằng y theo y. Em hãy dừng video và thử làm theo cách này trước. Viết hệ ba phương trình với vế phải là ba chữ y một, y hai, y ba rồi khử như bình thường. Kết quả x một, x hai, x ba sẽ là những tổ hợp của y một, y hai, y ba, và hệ số của chúng chính là các phần tử của A nghịch đảo.", wait: 90 },
          { html: R`$$\begin{cases}x_1+x_2+2x_3=y_1&(1)\\2x_1-x_2+3x_3=y_2&(2)\\-x_1+4x_2=y_3&(3)\end{cases}$$`,
            say: "Hệ phương trình viết ra: phương trình một, x một cộng x hai cộng hai x ba bằng y một. Phương trình hai, hai x một trừ x hai cộng ba x ba bằng y hai. Phương trình ba, trừ x một cộng bốn x hai bằng y ba, không có x ba vì ô dòng ba, cột ba bằng không. Mục tiêu: rút x một, x hai, x ba." },
          { html: R`$(2)-2(1)$:$$-3x_2-x_3=y_2-2y_1\qquad(2')$$$(3)+(1)$:$$5x_2+2x_3=y_1+y_3\qquad(3')$$`,
            say: "Khử x một khỏi hai phương trình sau, giống bước đầu của Cách hai. Phương trình hai trừ hai lần phương trình một: trừ ba x hai trừ x ba bằng y hai trừ hai y một. Phương trình ba cộng phương trình một: năm x hai cộng hai x ba bằng y một cộng y ba. Hai phương trình mới chỉ còn hai ẩn x hai và x ba." },
          { html: R`$2\cdot(2')+(3')$ khử $x_3$:$$-x_2=2(y_2-2y_1)+y_1+y_3$$$$x_2=3y_1-2y_2-y_3$$`,
            say: "Dùng đúng mẹo cũ: hai lần phương trình hai phẩy, cộng phương trình ba phẩy, thì x ba bị khử, còn trừ x hai bằng hai nhân y hai trừ hai y một, cộng y một cộng y ba. Rút gọn: trừ x hai bằng trừ ba y một cộng hai y hai cộng y ba. Vậy x hai bằng ba y một, trừ hai y hai, trừ y ba. Hệ số ba, trừ hai, trừ một chính là dòng hai của A nghịch đảo." },
          { html: R`Từ $(3')$: $2x_3=y_1+y_3-5x_2$$$2x_3=-14y_1+10y_2+6y_3$$$$x_3=-7y_1+5y_2+3y_3$$`,
            say: "Thế x hai vào phương trình ba phẩy: hai x ba bằng y một cộng y ba trừ năm lần x hai. Năm lần x hai bằng mười lăm y một trừ mười y hai trừ năm y ba. Trừ đi: hai x ba bằng trừ mười bốn y một cộng mười y hai cộng sáu y ba. Chia hai: x ba bằng trừ bảy y một cộng năm y hai cộng ba y ba. Đây là dòng ba của A nghịch đảo: trừ bảy, năm, ba." },
          { html: R`Từ $(1)$: $x_1=y_1-x_2-2x_3$$$x_1=12y_1-8y_2-5y_3$$`,
            say: "Cuối cùng x một. Từ phương trình một, x một bằng y một trừ x hai trừ hai x ba. Thay x hai và x ba vừa tìm: hệ số của y một là một trừ ba cộng mười bốn bằng mười hai; hệ số của y hai là hai trừ mười bằng trừ tám; hệ số của y ba là một trừ sáu bằng trừ năm. Vậy x một bằng mười hai y một, trừ tám y hai, trừ năm y ba." },
          { html: R`$$x=\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}y\ \Rightarrow\ A^{-1}\text{ là ma trận hệ số}$$`,
            say: "Gom ba kết quả lại, x bằng một ma trận nhân y, với dòng một là mười hai, trừ tám, trừ năm; dòng hai là ba, trừ hai, trừ một; dòng ba là trừ bảy, năm, ba. Ma trận đó chính là A nghịch đảo, giống hệt hai cách trước. Cách ba thực chất là Cách hai viết dưới dạng hệ: các phép khử giống hệt, chỉ khác là ta mang theo chữ y thay vì ma trận đơn vị." },
          { html: R`<table class="mini"><tr><td></td><td>Cách 2</td><td>Cách 3</td></tr><tr><td>Mang theo</td><td>khối $I$ (9 số)</td><td>chữ $y_1,y_2,y_3$</td></tr><tr><td>Rủi ro</td><td>sai số</td><td>sai dấu chữ</td></tr></table><div class="callout">Cách 3 hợp khi đề hỏi “giải hệ”, không khi chỉ hỏi $A^{-1}$.</div>`,
            say: "So sánh nhanh cách hai và cách ba. Cách hai mang theo khối ma trận đơn vị, chín số. Cách ba mang theo ba chữ y, dễ nhầm dấu hơn khi viết. Cách ba hợp khi đề hỏi giải hệ phương trình tổng quát, và cho ta thêm công thức nghiệm với mọi vế phải. Còn khi đề chỉ hỏi ma trận nghịch đảo, cách hai gọn hơn cách ba." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Phụ hợp</td><td>V §4.1</td><td>≈ 6 phút</td><td>$\det$ nhỏ, cấp 2–3</td></tr><tr><td>2. Gauss–Jordan</td><td>II</td><td>≈ 6–7 phút</td><td>nhiều số 0, cấp $\ge4$</td></tr><tr><td>3. Giải $Ax=y$</td><td>II</td><td>≈ 8 phút</td><td>đề hỏi giải hệ</td></tr></table>`,
            say: "Bảng so sánh. Cách một, phụ hợp, mục năm bốn chấm một, khoảng sáu phút, hợp khi định thức nhỏ, cấp hai hoặc cấp ba. Cách hai, Gauss Jordan, chương hai, khoảng sáu đến bảy phút, hợp khi ma trận nhiều số không hoặc cấp bốn trở lên. Cách ba, giải hệ theo y, cũng chương hai, khoảng tám phút, dài nhất, chỉ dùng khi đề hỏi giải hệ." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: $\det A=-1$ ⇒ $A^{-1}=-\operatorname{adj}A$, không phân số, 9 định thức cấp 2 toàn số nguyên. Gauss–Jordan (có mẹo) cũng được, ngang thời gian.</div>`,
            say: "Cho ví dụ này, thầy chọn cách một. Định thức bằng trừ một, nên chỉ việc đổi dấu adj A, không có phân số, và chín định thức cấp hai đều là số nguyên nhỏ. Gauss Jordan có mẹo cũng làm được và mất thời gian ngang nhau, nên em chọn cách nào mình thạo hơn. Điểm cần nhớ: nếu quên mẹo hai D hai cộng D ba, Gauss Jordan sẽ chậm hơn vì có phân số." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho Dạng 10</span>① $2\times2$ ⇒ luôn <b>phụ hợp</b>.<br>② $3\times3$ ⇒ phụ hợp khi $\det$ nhỏ (như $-1$, $4$); Gauss–Jordan khi nhiều số 0.<br>③ Cấp $\ge4$ ⇒ Gauss–Jordan.<br>④ Đề hỏi giải hệ ⇒ Cách 3 (hoặc Cramer).</div>`,
            say: "Quy tắc chung cho mọi bài Dạng mười. Một: ma trận cấp hai, luôn dùng phụ hợp. Hai: ma trận cấp ba, dùng phụ hợp nếu định thức nhỏ, như trừ một hay bốn, còn nhiều số không thì Gauss Jordan. Ba: cấp bốn trở lên, Gauss Jordan, vì phụ hợp phải tính mười sáu định thức cấp ba. Bốn: đề hỏi giải hệ thì dùng cách ba hoặc công thức Cramer. Khi mới nhìn đề, em hãy nhìn cấp và định thức trước." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 30 giây</span>Một dòng × một cột:<br>dòng 2 × cột 3: $2\cdot(-5)+(-1)(-1)+3\cdot3=0$ ✔<br>dòng 3 × cột 3: $-1\cdot(-5)+4\cdot(-1)+0=1$ ✔</div>`,
            say: "Mẹo thử lại mất ba mươi giây: chọn một dòng của A, nhân với một cột của A nghịch đảo. Dòng hai của A, hai, trừ một, ba, nhân cột ba của A nghịch đảo, trừ năm, trừ một, ba: trừ mười cộng một cộng chín bằng không, đúng vì ngoài đường chéo. Dòng ba của A, trừ một, bốn, không, nhân cột ba: năm trừ bốn cộng không bằng một, đúng vì ở đường chéo. Làm hai ba ô như vậy là đủ để bắt lỗi." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — quên chuyển vị</span>Bảng $(\tilde a_{ij})$ <b>chưa phải</b> $\operatorname{adj}A$. Kiểm: $\tilde a_{12}=-3$ phải ở ô $(2,1)$, $\tilde a_{21}=8$ ở ô $(1,2)$.</div>`,
            say: "Bẫy lớn nhất là quên chuyển vị. Bảng các phần phụ chưa phải là ma trận phụ hợp. Kiểm tra nhanh: phần phụ a ngã một hai bằng trừ ba phải nằm ở dòng hai cột một của adj A, còn a ngã hai một bằng tám phải nằm ở dòng một cột hai. Nếu quên chuyển vị, bảng này không đối xứng nên khi nhân thử với A, các ô ngoài đường chéo sẽ không ra không, lỗi lộ ngay." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — dấu bàn cờ</span>Ô $(1,2),(2,1),(2,3),(3,2)$ mang dấu $-$. Quên dấu ở đây là sai nhiều nhất.<br>Mẹo: $\det A=\pm1$ và $A$ nguyên ⇒ $A^{-1}$ phải nguyên; gặp phân số là biết sai.</div>`,
            say: "Bẫy thứ hai: dấu bàn cờ. Bốn ô dòng một cột hai, dòng hai cột một, dòng hai cột ba, dòng ba cột hai mang dấu trừ. Quên đổi dấu ở các ô này là lỗi gặp nhiều nhất. Có một mẹo nhìn nhanh: nếu A có các phần tử nguyên và định thức bằng một hoặc trừ một, thì A nghịch đảo cũng toàn số nguyên. Kết quả mà ra phân số thì chắc chắn đã tính sai ở đâu đó." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — Gauss–Jordan</span>Chia cho trụ gây phân số: thử $2D_2+D_3$ (hai trụ có tổ hợp $\pm1$). Mọi phép dòng phải làm <b>cả hai khối</b> của $(A\mid I)$.</div><div class="callout">Tự kiểm mỗi bước: cộng trừ khối trái đúng thì ô khối phải cũng đúng cùng phép.</div>`,
            say: "Bẫy thứ ba, ở cách hai. Một: đừng vội chia cho trụ lẻ, hãy tìm xem hai dòng có tổ hợp cho trụ bằng một hoặc trừ một không, như mẹo hai D hai cộng D ba hôm nay. Hai: mỗi phép biến đổi dòng phải thực hiện trên cả hai khối của ma trận ghép, quên một khối là hỏng kết quả. Cuối cùng, nếu ra phân số khó chịu thì chưa chắc sai, nhưng hãy kiểm lại bằng phép nhân trước khi kết luận." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 10", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$\det A=-1$ và$$A^{-1}=\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$$</div><div class="callout">Ba cách: phụ hợp (Ch. V §4.1) · Gauss–Jordan $(A\mid I)$ có mẹo $2D_2+D_3$ (Ch. II) · giải $Ax=y$ (Ch. II).</div>`,
            say: "Tóm tắt Dạng mười. Với ma trận ví dụ, định thức bằng trừ một, và A nghịch đảo có dòng một là mười hai, trừ tám, trừ năm; dòng hai là ba, trừ hai, trừ một; dòng ba là trừ bảy, năm, ba. Ta đã giải bằng ba cách: phụ hợp ở chương năm, Gauss Jordan có mẹo hai D hai cộng D ba, và giải hệ A x bằng y, cả hai cách sau ở chương hai." },
          { html: R`<div class="callout">🎯 Đề thi: cấp 2 ⇒ phụ hợp; cấp 3 ⇒ nhìn $\det$ (nhỏ ⇒ phụ hợp, nhiều số 0 ⇒ Gauss–Jordan); cấp $\ge4$ ⇒ Gauss–Jordan. Luôn kiểm bằng một dòng × một cột trong 30 giây.</div>`,
            say: "Chiến lược thi. Gặp bài tìm ma trận nghịch đảo, em nhìn cấp trước: cấp hai thì phụ hợp ngay, cấp ba thì nhìn định thức, nhỏ thì phụ hợp, nhiều số không thì Gauss Jordan, cấp bốn trở lên thì Gauss Jordan. Nhớ chuyển vị, nhớ dấu bàn cờ, và kiểm lại bằng một dòng nhân một cột trong ba mươi giây. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
