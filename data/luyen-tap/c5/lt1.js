/* Video giải bài — Chương 5, lt1: Bài tập trong lý thuyết — mục 4.1 (tr. 73) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/lt1"] = {
    id: "g-lt1", title: "Bài tập mục 4.1 — Nghịch đảo của ma trận 2 trên đường chéo, 1 ngoài đường chéo (bốn cách)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập trong lý thuyết — mục 4.1 (tr. 73)</h3><div class="box q"><span class="lbl">Đề bài</span>Tính$$\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}^{-1}$$</div>`,
            say: "Chào em. Đây là bài tập nằm ngay trong phần lý thuyết mục bốn chấm một của chương năm, trang bảy mươi ba. Đề yêu cầu tính nghịch đảo của ma trận cấp ba có số hai trên đường chéo và số một ở mọi vị trí còn lại. Bài này nhìn đơn giản nhưng rất giàu cách làm: thầy sẽ trình bày bốn cách, có cả cách dùng kiến thức nằm ngoài giáo trình, để em thấy cách nào nhanh nhất khi đi thi." },
          { html: R`<div class="chips"><span class="chip c1">Ma trận <b>đối xứng</b></span><span class="chip c2">$2$ trên đường chéo, $1$ ngoài</span><span class="chip c3">Cấp 3, toàn số nguyên nhỏ</span></div><div class="callout">Gợi ý trong sách: $\det A=4$ và $\operatorname{adj}A$ cũng đối xứng.</div>`,
            say: "Thầy gạch chân ba điều. Một: ma trận đối xứng, nghĩa là bằng chuyển vị của nó. Hai: có cấu trúc rất đều, số hai trên đường chéo, số một ở ngoài đường chéo. Ba: cấp ba, số nhỏ. Cả ba điều này đều là manh mối để làm nhanh. Sách gợi ý định thức bằng bốn, và ma trận phụ hợp cũng đối xứng. Ta sẽ khai thác điều này ở cách một." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 và bốn cách", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10 — Ma trận ngược</span>Đề: “Tính $A^{-1}$”, $A$ cấp 3. Các bước chung: $\det A$ → bảng phần phụ → <b>chuyển vị</b> → chia cho $\det A$.</div>`,
            say: "Nhận diện. Bài này là Dạng mười, ma trận ngược, ma trận cấp ba. Các bước chung của cách phụ hợp là: tính định thức, lập bảng các phần phụ đại số, chuyển vị, rồi chia cho định thức. Nhưng với ma trận đặc biệt như thế này, ta còn nhiều cách khác ngắn hơn. Thầy liệt kê ngay bốn cách." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: phụ hợp + đối xứng — Ch. V §4.1</span><span class="chip c2">Cách 2: Gauss–Jordan, mẹo $D_1+D_2+D_3$ — Ch. II</span><span class="chip c3">Cách 3: $A=I+J$, $J^2=3J$ — Ch. II</span><span class="chip c4">Cách 4: đa thức $A^2-5A+4I=O$ — ngoài giáo trình</span></div>`,
            say: "Bốn cách. Cách một: dùng ma trận phụ hợp của chương năm, tận dụng tính đối xứng để chỉ tính vài phần phụ. Cách hai: khử Gauss Jordan của chương hai, có mẹo cộng cả ba dòng vào dòng một. Cách ba: viết A bằng I cộng J, với J là ma trận toàn số một, rồi dùng phép nhân ma trận của chương hai. Cách bốn: tìm một đa thức mà A nghiệm đúng, kiến thức nằm ngoài giáo trình, thầy sẽ nói rõ khi tới." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chọn nhanh</span>$3\times3$, $\det$ nhỏ ⇒ phụ hợp.<br>Ma trận có <b>cấu trúc</b> ($aI+bJ$) ⇒ cách 3, 1 phút.<br>Cấp $\ge4$ ⇒ Gauss–Jordan.</div>`,
            say: "Quy tắc chọn trước. Ma trận cấp ba, định thức nhỏ thì phụ hợp. Ma trận có cấu trúc đều như a nhân I cộng b nhân J thì dùng cách ba, chỉ khoảng một phút. Cấp bốn trở lên thì Gauss Jordan. Sau khi giải xong cả bốn cách, ta sẽ so sánh thời gian cụ thể để kiểm chứng quy tắc này." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho bốn cách", scenes: [
        { title: "Phụ hợp, Gauss–Jordan, nhân ma trận", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V Mệnh đề 4.1</span>$A$ khả nghịch $\iff\det A\neq0$, và $A^{-1}=\dfrac1{\det A}\operatorname{adj}A$, $\operatorname{adj}A={}^t(\tilde a_{ij})$.</div><div class="callout">$A$ đối xứng ⇒ $\tilde a_{ij}=\tilde a_{ji}$ ⇒ $\operatorname{adj}A$ <b>không cần chuyển vị</b>.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mệnh đề bốn chấm một: ma trận vuông khả nghịch khi định thức khác không, và nghịch đảo bằng một chia định thức nhân ma trận phụ hợp, là chuyển vị của bảng phần phụ. Với ma trận đối xứng, bảng phần phụ cũng đối xứng, nên chuyển vị không làm thay đổi gì. Ta sẽ dùng điều này để tiết kiệm công sức ở cách một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Gauss–Jordan</span>Khử $(A\mid I)\to(I\mid A^{-1})$ bằng ba phép dòng. Mỗi phép dòng làm trên <b>cả hai khối</b>.</div>`,
            say: "Lý thuyết thứ hai, chương hai, khử Gauss Jordan. Ghép A với I, rồi dùng ba loại phép dòng: nhân dòng với số khác không, cộng bội của dòng này vào dòng khác, đổi chỗ hai dòng, để đưa khối bên trái về I. Khi đó khối bên phải là A nghịch đảo. Nhớ rằng mỗi phép dòng phải thực hiện trên cả hai khối." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — nhân ma trận</span>$AB=I$ với $A,B$ vuông ⇒ $B=A^{-1}$. Phép nhân phân phối: $(I+J)(I+tJ)=I+tJ+J+tJ^2$.</div><div class="callout">$J$: ma trận <b>toàn số 1</b> cấp 3 ⇒ mỗi ô của $J^2$ là tổng $1+1+1=3$ ⇒ $J^2=3J$.</div>`,
            say: "Lý thuyết thứ ba, cũng chương hai, về phép nhân ma trận. Nếu A và B là hai ma trận vuông và A nhân B bằng I thì B chính là nghịch đảo của A. Phép nhân có tính phân phối, nên tích của I cộng J với I cộng t J khai triển được như đa thức, nhưng chú ý thứ tự nhân. Ma trận J là ma trận cấp ba toàn số một. Mỗi ô của J bình phương là tổng của ba tích một nhân một, bằng ba. Vậy J bình phương bằng ba J." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — nói rõ</span>Cách 4 dùng một <b>đa thức triệt tiêu $A$</b> (đa thức $p$ mà $p(A)=O$). Giáo trình chưa dạy; ta sẽ <b>kiểm trực tiếp</b> bằng cách tính $A^2$, không viện dẫn định lý nào.</div>`,
            say: "Thầy nói rõ trước: cách bốn dùng kiến thức nằm ngoài giáo trình, là ý tưởng đa thức triệt tiêu ma trận: một đa thức p sao cho thay A vào được ma trận không. Giáo trình chưa dạy phần này, nên trong bài thi em không nên viện dẫn một định lý nào để làm. Ta chỉ dùng nó như một mẹo, và luôn kiểm trực tiếp bằng cách nhân A với A. Làm như vậy lập luận vẫn hoàn toàn chặt chẽ." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Phụ hợp + đối xứng", title: "Chỉ cần vài phần phụ (≈ 3 phút)", scenes: [
        { title: "Định thức và phần phụ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det A$ và các phần phụ $\tilde a_{ij}$; nhận ra những phần phụ nào <b>bằng nhau</b> nhờ cấu trúc. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách một, phụ hợp kết hợp đối xứng. Em hãy dừng video và thử làm theo cách này trước. Tính định thức và các phần phụ đại số. Hãy để ý khi bỏ một dòng và cột bất kỳ thì định thức con trông như thế nào, và những phần phụ nào bằng nhau. Nếu em nhìn ra quy luật thì chỉ cần tính ít phần phụ thôi.", wait: 90 },
          { html: R`$$\tilde a_{11}=+\begin{vmatrix}2&1\\1&2\end{vmatrix}=4-1=3$$$$\tilde a_{12}=-\begin{vmatrix}1&1\\1&2\end{vmatrix}=-(2-1)=-1$$$$\tilde a_{13}=+\begin{vmatrix}1&2\\1&1\end{vmatrix}=1-2=-1$$`,
            say: "Hàng một của bảng phần phụ. Phần phụ một một: bỏ dòng một, cột một, còn hai, một, một, hai; định thức bốn trừ một bằng ba, dấu cộng. Phần phụ một hai: bỏ dòng một, cột hai, còn một, một, một, hai; định thức hai trừ một bằng một, dấu trừ nên bằng trừ một. Phần phụ một ba: còn một, hai, một, một; định thức một trừ hai bằng trừ một, dấu cộng." },
          { html: R`Khai triển dòng 1:$$\det A=2\cdot3+1\cdot(-1)+1\cdot(-1)=4$$<div class="callout">$\det A=4\neq0$ ⇒ $A$ khả nghịch (khớp gợi ý của sách).</div>`,
            say: "Định thức bằng khai triển theo dòng một, chương năm, mục ba chấm hai: lấy các phần tử dòng một của A là hai, một, một, nhân với ba phần phụ vừa tính là ba, trừ một, trừ một. Hai nhân ba bằng sáu, một nhân trừ một bằng trừ một, một nhân trừ một bằng trừ một. Tổng bằng sáu trừ một trừ một, bằng bốn. Định thức bằng bốn, khác không, khớp với gợi ý của sách." },
          { html: R`$\tilde a_{22}$: bỏ dòng 2, cột 2 ⇒ $\begin{vmatrix}2&1\\1&2\end{vmatrix}=3$; tương tự $\tilde a_{33}=3$.<br>$\tilde a_{23}=-\begin{vmatrix}2&1\\1&1\end{vmatrix}=-(2-1)=-1$.<div class="callout">$A$ đối xứng ⇒ $\tilde a_{21}=\tilde a_{12}=-1$, $\tilde a_{31}=\tilde a_{13}=-1$, $\tilde a_{32}=\tilde a_{23}=-1$.</div>`,
            say: "Các phần phụ còn lại. Phần phụ hai hai: bỏ dòng hai, cột hai, còn hai, một, một, hai, lại là ma trận cấp hai ban đầu, bằng ba; phần phụ ba ba cũng thế, bằng ba. Phần phụ hai ba: bỏ dòng hai, cột ba, còn hai, một, một, một; định thức hai trừ một bằng một, dấu trừ nên bằng trừ một. Vì A đối xứng, các phần phụ đối xứng nhau: hai một bằng một hai, ba một bằng một ba, ba hai bằng hai ba, đều bằng trừ một." },
          { html: R`$$(\tilde a_{ij})=\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}=\operatorname{adj}A$$<div class="callout">Bảng đối xứng ⇒ chuyển vị không đổi gì: $\operatorname{adj}A=(\tilde a_{ij})$.</div>`,
            say: "Bảng chín phần phụ: dòng một là ba, trừ một, trừ một; dòng hai là trừ một, ba, trừ một; dòng ba là trừ một, trừ một, ba. Bảng này đối xứng, nên chuyển vị vẫn là chính nó, và ma trận phụ hợp adj A bằng đúng bảng này. Nhờ tính đối xứng, ta chỉ tính bốn phần phụ thay vì chín, và không phải lo nhầm chuyển vị." },
          { html: R`$$A^{-1}=\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$$<div class="callout">Kiểm: dòng 1 × cột 1: $\frac14(2\cdot3+1\cdot(-1)+1\cdot(-1))=1$; dòng 1 × cột 2: $\frac14(-2+3-1)=0$ ✔.</div>`,
            say: "Chia cho định thức bằng bốn, giữ một phần tư ở ngoài ngoặc: A nghịch đảo bằng một phần tư nhân ma trận ba, trừ một, trừ một; trừ một, ba, trừ một; trừ một, trừ một, ba. Kiểm tra: dòng một của A là hai, một, một, nhân cột một là ba, trừ một, trừ một: sáu trừ một trừ một bằng bốn, chia bốn bằng một. Dòng một nhân cột hai là trừ một, ba, trừ một: trừ hai cộng ba trừ một bằng không. Đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Gauss–Jordan (A | I)", title: "Mẹo cộng cả ba dòng vào dòng 1 (≈ 4 phút)", scenes: [
        { title: "Khử Gauss–Jordan nhờ mẹo", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khử $(A\mid I)\to(I\mid A^{-1})$. Mẹo: mỗi cột có tổng $2+1+1=4$ — thử $D_1\to D_1+D_2+D_3$. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách hai, Gauss Jordan. Em hãy dừng video và thử làm theo cách này trước. Thầy gợi ý một mẹo: để ý tổng ba phần tử mỗi cột của A đều bằng hai cộng một cộng một, bằng bốn. Vậy nếu cộng cả ba dòng vào dòng một thì dòng một ra ba số bằng nhau. Em thử xem mẹo này giúp gì cho phép khử, và có sinh phân số không.", wait: 90 },
          { html: R`<div class="step"><b class="n">D1</b><span>$(2,1,1\mid1,0,0)$</span></div><div class="step"><b class="n">D2</b><span>$(1,2,1\mid0,1,0)$</span></div><div class="step"><b class="n">D3</b><span>$(1,1,2\mid0,0,1)$</span></div>$D_1\to D_1+D_2+D_3$: $(4,4,4\mid1,1,1)$.`,
            say: "Ghép A với ma trận đơn vị, ta có ba dòng. Dòng một: hai, một, một, và một, không, không. Dòng hai: một, hai, một, và không, một, không. Dòng ba: một, một, hai, và không, không, một. Cộng cả ba dòng vào dòng một: hai cộng một cộng một bằng bốn, ba lần, ở khối trái. Khối phải: một cộng không cộng không bằng một, ba lần. Dòng một mới là bốn, bốn, bốn, và một, một, một." },
          { html: R`$D_1\to\frac14D_1$:$$(1,1,1\mid\tfrac14,\tfrac14,\tfrac14)$$<div class="callout">Dòng 1 mới có trụ 1 ở cột 1 — rất dễ khử các dòng dưới.</div>`,
            say: "Chia dòng một cho bốn: ta được một, một, một, và một phần tư, một phần tư, một phần tư. Bây giờ dòng một có trụ bằng một ở cột một, và là một dòng rất đều đặn. Mẹo này tránh được việc phải chia dòng một cho hai, tức là tránh ngay các nửa lẻ ở đầu bài. Phân số chỉ là một phần tư, nên vẫn dễ kiểm soát." },
          { html: R`$D_2\to D_2-D_1,\quad D_3\to D_3-D_1$:<div class="step"><b class="n">D2</b><span>$(0,1,0\mid-\tfrac14,\tfrac34,-\tfrac14)$</span></div><div class="step"><b class="n">D3</b><span>$(0,0,1\mid-\tfrac14,-\tfrac14,\tfrac34)$</span></div>`,
            say: "Dòng hai trừ dòng một: một trừ một bằng không, hai trừ một bằng một, một trừ một bằng không; khối phải: không trừ một phần tư bằng trừ một phần tư, một trừ một phần tư bằng ba phần tư, không trừ một phần tư bằng trừ một phần tư. Dòng ba trừ dòng một: không, không, hai trừ một bằng một; khối phải: trừ một phần tư, trừ một phần tư, một trừ một phần tư bằng ba phần tư. Rất gọn: hai dòng cuối đã có dạng dòng của ma trận đơn vị." },
          { html: R`$D_1\to D_1-D_2-D_3$:<div class="step"><b class="n">D1</b><span>$(1,0,0\mid\tfrac14+\tfrac14+\tfrac14,\ \tfrac14-\tfrac34+\tfrac14,\ \tfrac14+\tfrac14-\tfrac34)$</span></div><div class="step"><b class="n">D1</b><span>$(1,0,0\mid\tfrac34,-\tfrac14,-\tfrac14)$</span></div>`,
            say: "Bước cuối: dòng một trừ dòng hai trừ dòng ba. Khối trái: một trừ không trừ không, một, rồi một trừ một bằng không, hai lần: một, không, không. Khối phải: một phần tư cộng một phần tư cộng một phần tư bằng ba phần tư; một phần tư trừ ba phần tư cộng một phần tư bằng trừ một phần tư; một phần tư cộng một phần tư trừ ba phần tư bằng trừ một phần tư. Dòng một là ba phần tư, trừ một phần tư, trừ một phần tư." },
          { html: R`$$A^{-1}=\begin{pmatrix}\tfrac34&-\tfrac14&-\tfrac14\\-\tfrac14&\tfrac34&-\tfrac14\\-\tfrac14&-\tfrac14&\tfrac34\end{pmatrix}=\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$$<div class="callout">✔ Trùng Cách 1.</div>`,
            say: "Ba dòng của khối phải là ba phần tư, trừ một phần tư, trừ một phần tư; trừ một phần tư, ba phần tư, trừ một phần tư; trừ một phần tư, trừ một phần tư, ba phần tư. Đưa một phần tư ra ngoài thì được ma trận ba, trừ một, trừ một; trừ một, ba, trừ một; trừ một, trừ một, ba. Trùng hoàn toàn với cách một. Cách hai mất khoảng bốn đến năm phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — A = I + J, J² = 3J", title: "Chỉ cần tìm một số t (≈ 1 phút)", scenes: [
        { title: "Viết A = I + J và nhân thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $A=I+J$ ($J$ toàn số 1). Tìm số $t$ để $(I+J)(I+tJ)=I$. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách ba, nhìn cấu trúc của ma trận. Em hãy dừng video và thử làm theo cách này trước. Viết A bằng ma trận đơn vị cộng ma trận J toàn số một. Rồi đoán rằng nghịch đảo có dạng I cộng t nhân J với một số t chưa biết, và tìm t sao cho tích bằng I. Gợi ý: dùng J bình phương bằng ba J, ta đã kiểm ở phần lý thuyết.", wait: 90 },
          { html: R`$$A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=\underbrace{\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}}_{I}+\underbrace{\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}}_{J}$$`,
            say: "Phân tích A. Đường chéo của A là hai, bằng một cộng một. Các ô ngoài đường chéo là một, bằng không cộng một. Vậy A bằng ma trận đơn vị I, tức là một trên đường chéo, không ở ngoài, cộng ma trận J toàn số một. Ta có A bằng I cộng J." },
          { html: R`$$(I+J)(I+tJ)=I+tJ+J+tJ^2=I+(1+t)J+3tJ$$$$=I+(1+4t)J$$`,
            say: "Nhân thử. I cộng J nhân I cộng t J bằng I nhân I là I, cộng I nhân t J là t J, cộng J nhân I là J, cộng J nhân t J là t nhân J bình phương. Dùng J bình phương bằng ba J, số hạng cuối bằng ba t J. Gom các số hạng chứa J: một cộng t cộng ba t bằng một cộng bốn t. Vậy tích bằng I cộng một cộng bốn t nhân J." },
          { html: R`$1+4t=0\iff t=-\dfrac14$, khi đó tích $=I$:$$A^{-1}=I-\frac14J$$`,
            say: "Để tích bằng I, ta cần hệ số của J bằng không: một cộng bốn t bằng không, tức t bằng trừ một phần tư. Khi đó A nhân I trừ một phần tư J bằng I. Vì A và ma trận I trừ một phần tư J đều vuông, nên theo lý thuyết, I trừ một phần tư J chính là A nghịch đảo. Vậy A nghịch đảo bằng I trừ một phần tư J." },
          { html: R`$$A^{-1}=I-\frac14J=\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$$<div class="callout">Đường chéo: $1-\frac14=\frac34$; ngoài đường chéo: $0-\frac14=-\frac14$ ✔.</div>`,
            say: "Tính cụ thể. Trên đường chéo: một trừ một phần tư bằng ba phần tư. Ngoài đường chéo: không trừ một phần tư bằng trừ một phần tư. Vậy A nghịch đảo là một phần tư nhân ma trận ba, trừ một, trừ một; trừ một, ba, trừ một; trừ một, trừ một, ba, đúng như hai cách trước. Cách ba chỉ mất khoảng một phút, ngắn nhất và ít phép tính nhất." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Đa thức triệt tiêu A² − 5A + 4I = O", title: "Ngoài giáo trình, kiểm trực tiếp A² (≈ 2 phút)", scenes: [
        { title: "Tính A² rồi rút A⁻¹", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $A^2$; tìm hai số $\alpha,\beta$ để $A^2=\alpha A+\beta I$; từ đó rút $A^{-1}$. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách bốn, tìm đa thức triệt tiêu A, kiến thức ngoài giáo trình. Em hãy dừng video và thử làm theo cách này trước. Tính A bình phương bằng phép nhân ma trận, rồi tìm hai số sao cho A bình phương bằng một số nhân A cộng một số nhân I. Sau đó đưa A ra làm thừa số chung để rút ra A nghịch đảo.", wait: 90 },
          { html: R`$$A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=\begin{pmatrix}6&5&5\\5&6&5\\5&5&6\end{pmatrix}$$<div class="callout">Ô $(1,1)$: $4+1+1=6$; ô $(1,2)$: $2+2+1=5$.</div>`,
            say: "Tính A bình phương trực tiếp, bằng phép nhân dòng với cột. Ô một một: hai nhân hai, cộng một nhân một, cộng một nhân một, bằng bốn cộng một cộng một bằng sáu. Ô một hai: dòng một là hai, một, một, cột hai là một, hai, một: hai cộng hai cộng một bằng năm. Do cấu trúc đều, đường chéo đều bằng sáu và ngoài đường chéo đều bằng năm. Đây là phép kiểm trực tiếp, không viện dẫn định lý nào." },
          { html: R`$5A-4I$: đường chéo $5\cdot2-4=6$, ngoài $5\cdot1=5$.$$A^2=5A-4I\iff A^2-5A+4I=O$$`,
            say: "So sánh với năm A trừ bốn I. Trên đường chéo: năm nhân hai trừ bốn bằng sáu. Ngoài đường chéo: năm nhân một trừ không bằng năm. Khớp hoàn toàn với A bình phương. Vậy A bình phương bằng năm A trừ bốn I, tức là A bình phương trừ năm A cộng bốn I bằng ma trận không. Đây là đa thức triệt tiêu A, và ta đã kiểm trực tiếp." },
          { html: R`$A^2-5A=-4I\ \Rightarrow\ A(A-5I)=-4I\ \Rightarrow\ A\cdot\dfrac{5I-A}{4}=I$$$A^{-1}=\dfrac14(5I-A)$$`,
            say: "Rút A nghịch đảo. Chuyển bốn I sang vế phải: A bình phương trừ năm A bằng trừ bốn I. Đặt A làm thừa số chung: A nhân A trừ năm I bằng trừ bốn I. Chia hai vế cho trừ bốn, ta được A nhân năm I trừ A, chia bốn, bằng I. Do đó A nghịch đảo bằng một phần tư nhân năm I trừ A." },
          { html: R`$5I-A=\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$$$A^{-1}=\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$$<div class="callout">✔ Trùng ba cách trước.</div>`,
            say: "Tính năm I trừ A: đường chéo năm trừ hai bằng ba, ngoài đường chéo không trừ một bằng trừ một. Vậy A nghịch đảo bằng một phần tư nhân ma trận ba, trừ một, trừ một; trừ một, ba, trừ một; trừ một, trừ một, ba. Trùng với cả ba cách trước. Cách bốn khoảng hai phút, nhưng cái khó là đoán ra hai số năm và bốn. Ở cách ba ta đã có sẵn một cách tìm: A bình phương bằng I cộng hai J cộng J bình phương, bằng I cộng năm J." },
          { html: R`$A^2=(I+J)^2=I+2J+J^2=I+5J$ và $J=A-I$:$$A^2=I+5(A-I)=5A-4I$$<div class="callout">Cách 3 “tìm” được hai số 5 và 4 cho cách 4.</div>`,
            say: "Giải thích vì sao có năm và bốn. A bình phương bằng I cộng J bình phương, bằng I cộng hai J cộng J bình phương, mà J bình phương bằng ba J, nên bằng I cộng năm J. Vì J bằng A trừ I, ta thay vào: A bình phương bằng I cộng năm A trừ năm I, bằng năm A trừ bốn I. Như vậy cách ba cho ta tìm ra đa thức của cách bốn, và hai cách thật ra là hai mặt của cùng một ý tưởng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Phụ hợp + đối xứng</td><td>V §4.1</td><td>≈ 3 phút</td><td>cấp 3 bất kỳ, $\det$ nhỏ</td></tr><tr><td>2. Gauss–Jordan</td><td>II</td><td>≈ 4–5 phút</td><td>nhiều số 0, cấp $\ge4$</td></tr><tr><td>3. $A=I+J$</td><td>II</td><td>≈ 1 phút</td><td>dạng $aI+bJ$</td></tr><tr><td>4. Đa thức</td><td>ngoài GT</td><td>≈ 2 phút</td><td>chỉ để kiểm</td></tr></table>`,
            say: "Bảng so sánh. Cách một, phụ hợp cộng đối xứng, chương năm, khoảng ba phút, dùng được cho mọi ma trận cấp ba có định thức nhỏ. Cách hai, Gauss Jordan, chương hai, khoảng bốn đến năm phút. Cách ba, viết I cộng J, khoảng một phút, nhưng chỉ dùng được cho ma trận có cấu trúc đều. Cách bốn, đa thức triệt tiêu, khoảng hai phút, nằm ngoài giáo trình, nên chỉ dùng để kiểm." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> để trình bày (3 phút, chắc chắn, đúng chương). <b>Cách 3</b> để ra đáp số trong 1 phút và kiểm lại cách 1.</div>`,
            say: "Cho bài này, nếu đi thi thầy chọn cách một để trình bày bài làm: ba phút, đúng chương, từng bước rõ ràng. Rồi dùng cách ba, khoảng một phút, để ra đáp số nhanh và đối chiếu với cách một. Nếu hai đáp số trùng nhau thì gần như chắc chắn đúng. Cách bốn nằm ngoài giáo trình, nên không nên dùng làm lời giải chính, trừ khi đề cho phép." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Dạng “$a$ trên đường chéo, $b$ ngoài đường chéo” ⇒ <b>$aI+bJ$</b>: tìm nghịch đảo dạng $pI+qJ$.<br>② Ma trận đối xứng ⇒ phụ hợp, bảng phần phụ đối xứng, không chuyển vị.<br>③ Cấp $\ge4$ không có cấu trúc ⇒ Gauss–Jordan.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: thấy một số trên đường chéo, một số khác ở ngoài đường chéo, thì viết ma trận dạng a nhân I cộng b nhân J, và tìm nghịch đảo dạng p nhân I cộng q nhân J, chỉ cần tìm hai số. Hai: ma trận đối xứng thì dùng phụ hợp, bảng phần phụ đối xứng, không phải chuyển vị. Ba: cấp bốn trở lên mà không có cấu trúc thì dùng Gauss Jordan." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: tổng mỗi dòng</span>Tổng mỗi dòng của $A$ là $4$ ⇒ $A\binom111=4\binom111$ ⇒ $A^{-1}\binom111=\frac14\binom111$.<br>Tổng mỗi dòng của $A^{-1}$: $\frac14(3-1-1)=\frac14$ ✔.</div>`,
            say: "Mẹo thử lại mười giây: tổng mỗi dòng. Tổng các phần tử mỗi dòng của A đều bằng bốn, nghĩa là A nhân vectơ toàn số một bằng bốn lần chính vectơ đó. Suy ra A nghịch đảo nhân vectơ toàn số một bằng một phần tư lần vectơ đó, tức tổng mỗi dòng của A nghịch đảo phải bằng một phần tư. Kiểm tra: ba trừ một trừ một bằng một, nhân một phần tư, đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: một dòng × một cột</span>Dòng 2 × cột 3: $\frac14(1\cdot(-1)+2\cdot(-1)+1\cdot3)=0$ ✔<br>Dòng 3 × cột 3: $\frac14(-1-1+6)=1$ ✔</div>`,
            say: "Mẹo thử lại hai mươi giây: nhân một dòng của A với một cột của A nghịch đảo. Dòng hai của A là một, hai, một, nhân cột ba của nghịch đảo là trừ một, trừ một, ba, qua một phần tư: trừ một, trừ hai, cộng ba, bằng không. Dòng ba của A là một, một, hai, nhân cột ba: trừ một, trừ một, cộng sáu, bằng bốn, chia bốn bằng một. Cả hai ô đều đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Công thức tổng quát (làm như Cách 3)</span>$A=cI+bJ$ cấp $n$ ⇒ $A^{-1}=\dfrac1c\Bigl(I-\dfrac b{c+nb}J\Bigr)$.<br>Ở đây $c=1,\ b=1,\ n=3$: $I-\frac14J$ ✔.</div>`,
            say: "Một mẹo mở rộng, làm giống hệt cách ba. Ma trận cấp n dạng c nhân I cộng b nhân J có nghịch đảo bằng một chia c, nhân I trừ b chia c cộng n b, nhân J. Em có thể tự kiểm lại bằng cách nhân hai ma trận, dùng J bình phương bằng n J. Với bài này, c bằng một, b bằng một, n bằng ba: I trừ một phần tư J, đúng như ta đã tìm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — $J^2\neq J$</span>$J^2=3J$ (cấp 3), không phải $J^2=J$. Hệ số $3$ chính là cấp $n$.</div><div class="box warn"><span class="lbl">Bẫy 2 — Cách 4 trong bài thi</span>Đừng viết “theo Cayley–Hamilton” nếu giáo trình chưa dạy: hãy <b>tính $A^2$ trực tiếp</b> như trên.</div>`,
            say: "Bẫy thứ nhất, ở cách ba: J bình phương bằng ba J chứ không phải bằng J. Hệ số ba chính là cấp của ma trận, vì mỗi ô của J bình phương là tổng của ba số một. Nhầm chỗ này thì t ra sai. Bẫy thứ hai, ở cách bốn: nếu giáo trình chưa dạy định lý nào thì đừng viện dẫn tên định lý trong bài thi, mà hãy tính A bình phương trực tiếp, như thầy đã làm. Như vậy bài làm vẫn trọn vẹn và chặt chẽ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — nhân $\frac14$ vào từng ô</span>Giữ $\frac14$ ở ngoài. Với ma trận đối xứng, nhớ vẫn phải <b>chia cho $\det$</b>: đừng để $\operatorname{adj}A$ làm đáp số.</div>`,
            say: "Bẫy thứ ba: sau khi có bảng phần phụ là ba, trừ một, trừ một và các dòng còn lại, nhiều bạn dừng lại và coi đó là đáp số, quên chia cho định thức bằng bốn. Kết quả đó chỉ là ma trận phụ hợp, chưa phải ma trận nghịch đảo. Hãy luôn kiểm bằng một dòng nhân một cột: dòng một nhân cột một mà ra bốn thay vì một thì biết ngay còn thiếu phép chia." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài tập mục 4.1", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\det A=4$ và$$A^{-1}=\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$$</div><div class="callout">Bốn cách: phụ hợp + đối xứng · Gauss–Jordan (mẹo $D_1+D_2+D_3$) · $A=I+J$, $J^2=3J$ · đa thức $A^2-5A+4I=O$ (ngoài GT).</div>`,
            say: "Tóm tắt. Định thức của A bằng bốn, và A nghịch đảo bằng một phần tư nhân ma trận ba, trừ một, trừ một; trừ một, ba, trừ một; trừ một, trừ một, ba. Bốn cách: phụ hợp với đối xứng, Gauss Jordan với mẹo cộng cả ba dòng vào dòng một, viết A bằng I cộng J với J bình phương bằng ba J, và đa thức A bình phương trừ năm A cộng bốn I bằng không, nằm ngoài giáo trình." },
          { html: R`<div class="callout">🎯 Đề thi: trình bày <b>Cách 1</b> (3 phút); thấy dạng $aI+bJ$ ⇒ <b>Cách 3</b> ra đáp số trong 1 phút để kiểm. Kiểm thêm: tổng mỗi dòng của $A^{-1}$ bằng $\frac14$.</div>`,
            say: "Chiến lược thi. Khi gặp ma trận có số hai trên đường chéo và số một ở ngoài, hoặc tổng quát là một số trên đường chéo và một số khác ở ngoài, hãy nghĩ ngay đến dạng a I cộng b J. Trình bày bằng cách một cho đúng chương, rồi dùng cách ba để kiểm trong một phút. Cuối cùng, thử bằng tổng mỗi dòng. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
