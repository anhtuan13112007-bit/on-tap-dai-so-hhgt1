/* Video giải bài — Chương 2, e15: Bài 15 — Giáo trình (B là A đổi chỗ dòng/cột i, j: quan hệ giữa B⁻¹ và A⁻¹) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e15"] = {
    id: "g-e15", title: "Bài 15 — Đổi chỗ dòng (cột) của A: quan hệ giữa B⁻¹ và A⁻¹", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 15 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Giả sử $A$ là ma trận khả nghịch. Gọi $B$ là ma trận lập từ $A$ bằng cách chuyển vị dòng (cột) $i$ và $j$. Hãy tìm mối quan hệ giữa $B^{-1}$ và $A^{-1}$.</div>`,
            say: "Chào em. Đây là bài mười lăm của giáo trình. Cho A là ma trận khả nghịch. Gọi B là ma trận lập từ A bằng cách chuyển vị dòng, hoặc cột, thứ i và thứ j, tức là đổi chỗ hai dòng hay hai cột ấy. Hãy tìm mối quan hệ giữa B nghịch đảo và A nghịch đảo. Thầy sẽ giải thật chậm, và sẽ làm cả hai trường hợp: đổi dòng và đổi cột, rồi kiểm lại bằng một ví dụ số." },
          { html: R`<div class="chips"><span class="chip c1">$A$ khả nghịch</span><span class="chip c2">$B$ = $A$ đổi chỗ <b>dòng</b> $i,j$ <b>hoặc</b> <b>cột</b> $i,j$</span><span class="chip c3">Hỏi: $B^{-1}$ ↔ $A^{-1}$</span></div><div class="callout">“dòng (cột)” = <b>hai trường hợp</b>. Phải trả lời <b>cả hai</b>.</div>`,
            say: "Thầy gạch chân. Một: A khả nghịch, nên A nghịch đảo tồn tại. Hai: B là A sau khi đổi chỗ hai dòng i và j, hoặc đổi chỗ hai cột i và j. Hai chữ dòng và cột trong ngoặc là hai trường hợp riêng, và đề yêu cầu trả lời cả hai. Ba: câu hỏi là quan hệ giữa hai ma trận ngược B nghịch đảo và A nghịch đảo, tức là B nghịch đảo nhận được từ A nghịch đảo bằng cách nào." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 — quan hệ B⁻¹ và A⁻¹", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — ma trận sơ cấp</span>Dạng 7 có một loại đề: <b>“tìm quan hệ $B^{-1}$ và $A^{-1}$ khi $B$ là $A$ đổi dòng”</b>. Cách làm: viết $B=EA$ (hay $AE$) với $E$ sơ cấp.</div>`,
            say: "Nhận diện. Bài này thuộc dạng bảy, ma trận sơ cấp. Dạng bảy có một loại đề rất quen: tìm quan hệ giữa B nghịch đảo và A nghịch đảo khi B là A đã đổi dòng. Cách làm chung là viết B bằng E nhân A, hoặc A nhân E, với E là ma trận sơ cấp, rồi dùng quy tắc nghịch đảo của một tích." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ma trận sơ cấp, $(XY)^{-1}$ — Ch. II §2.4, §2.7</span><span class="chip c2">Cách 2: hệ phương trình $Bx=y$ — Ch. II §3.2</span></div>`,
            say: "Bài này giải được bằng hai cách. Cách một: dùng ma trận sơ cấp E của phép đổi chỗ, nghịch đảo của một tích, mục hai chấm bốn và hai chấm bảy chương hai. Cách hai: coi B x bằng y là một hệ phương trình, giải ra x, mục ba chấm hai chương hai. Hai cách cho cùng kết quả, nhưng cách một nhanh hơn nhiều." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận ra</span>Đề cho <b>$A$ khả nghịch</b> + $B$ nhận từ $A$ bằng <b>một phép biến đổi sơ cấp</b> ⇒ viết $B=EA$ hoặc $AE$. Chữ “<b>dòng (cột)</b>” báo hiệu <b>hai</b> trường hợp.</div>`,
            say: "Dấu hiệu nhận ra: đề cho A khả nghịch, và B nhận từ A bằng một phép biến đổi sơ cấp. Khi đó đừng tính A nghịch đảo ra số. Hãy viết B bằng E nhân A, nếu là phép dòng, hoặc A nhân E nếu là phép cột. Và chữ dòng, cột trong ngoặc là dấu hiệu cho biết phải xét hai trường hợp, một bài mà cho kết quả hai lần." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho hai cách", scenes: [
        { title: "Ma trận sơ cấp, nghịch đảo của tích, hệ phương trình", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.7 — mệnh đề</span>Biến đổi <b>dòng</b>: $d(A)=d(I)A$ (nhân <b>trái</b>). Biến đổi <b>cột</b>: $c(A)=A\,c(I)$ (nhân <b>phải</b>).</div><div class="callout">Đổi chỗ dòng $i,j$ của $A$ $\iff$ $EA$ với $E$ = $I$ đổi dòng $i,j$.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm bảy, mệnh đề dòng nhân trái, cột nhân phải. Làm một phép biến đổi dòng lên A cho cùng kết quả với nhân trái A với ma trận sơ cấp E, là ma trận đơn vị đã làm phép ấy. Làm một phép biến đổi cột lên A cho cùng kết quả với nhân phải A với ma trận sơ cấp. Với phép đổi chỗ hai dòng i và j, ma trận sơ cấp E là ma trận đơn vị đã đổi chỗ dòng i và dòng j." },
          { html: R`<div class="box thm"><span class="lbl">Bài 13 — ma trận đổi chỗ</span>$E$ = $I$ đổi chỗ hai dòng $i,j$ thì $E^2=I$ ⇒ <b>$E^{-1}=E$</b>.</div><div class="callout">Lý do: đổi chỗ hai lần thì về như cũ.</div>`,
            say: "Lý thuyết thứ hai, kết quả của bài mười ba. Ma trận đổi chỗ E có bình phương bằng I, vì đổi chỗ hai dòng hai lần thì về như cũ. Vậy E nghịch đảo bằng chính E. Ta sẽ dùng điều này ở cả hai trường hợp của bài này. Nếu ai chưa xem bài mười ba, em có thể tự kiểm: nhân E với chính nó ở cấp hai, ra ma trận đơn vị." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — nghịch đảo của tích</span>$X,Y$ khả nghịch ⇒ $XY$ khả nghịch và $$(XY)^{-1}=Y^{-1}X^{-1}$$ (thứ tự <b>đảo ngược</b>).</div>`,
            say: "Lý thuyết thứ ba, mục hai chấm bốn. Nếu X và Y khả nghịch thì tích X Y cũng khả nghịch, và nghịch đảo của tích bằng Y nghịch đảo nhân X nghịch đảo, thứ tự đảo ngược. Nhớ như đi giày và đi tất: mang tất rồi mang giày, thì khi tháo phải tháo giày trước rồi mới tháo tất. Đây là công thức quyết định đáp số của bài." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §3.2 — hệ phương trình (Cách 2)</span>$A$ khả nghịch: $Ax=y\iff x=A^{-1}y$. Do đó ma trận ngược là <b>ma trận của phép giải</b> $y\mapsto x$.</div>`,
            say: "Lý thuyết thứ tư, cho cách hai, mục ba chấm hai. Nếu A khả nghịch thì hệ A x bằng y tương đương với x bằng A nghịch đảo nhân y. Nói cách khác, A nghịch đảo là ma trận biểu diễn phép giải hệ: cho vế phải y, nó trả về nghiệm x. Muốn tìm B nghịch đảo, ta chỉ cần giải hệ B x bằng y và đọc ma trận hệ số của nghiệm theo y." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ma trận sơ cấp và nghịch đảo của tích", title: "Hai dòng cho mỗi trường hợp (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $B$ qua $A$ và ma trận đổi chỗ $E$ cho hai trường hợp (đổi dòng, đổi cột). Dùng $(XY)^{-1}=Y^{-1}X^{-1}$ để tìm $B^{-1}$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Với mỗi trường hợp, đổi dòng và đổi cột, hãy viết B bằng E nhân A hoặc A nhân E. Sau đó dùng công thức nghịch đảo của tích để tìm B nghịch đảo, và nói bằng lời xem nó nhận từ A nghịch đảo thế nào.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Gọi $E$ là ma trận đổi chỗ hai dòng $i,j$ của $I$.</span></div><div class="callout">$E$ cùng cấp với $A$; $E^{-1}=E$ (Bài 13).</div>`,
            say: "Bước một. Gọi E là ma trận lập từ ma trận đơn vị bằng cách đổi chỗ dòng i và dòng j. E cùng cấp với A. Theo bài mười ba, E nghịch đảo bằng chính E. Đây là ma trận sơ cấp duy nhất ta cần dùng cho cả hai trường hợp." },
          { html: R`<div class="box pf"><span class="lbl">Trường hợp 1 — đổi chỗ DÒNG $i,j$</span>Mệnh đề §2.7 (dòng ⇒ nhân trái):</div>$$B=EA$$`,
            say: "Trường hợp một: B lập từ A bằng cách đổi chỗ dòng i và dòng j. Theo mệnh đề mục hai chấm bảy, làm phép biến đổi dòng lên A cho cùng kết quả với nhân trái A với ma trận sơ cấp. Vậy B bằng E nhân A. Đây là dòng đầu của lời giải." },
          { html: R`<div class="step"><b class="n">2</b><span>Nghịch đảo của tích — thứ tự đảo:</span></div>$$B^{-1}=(EA)^{-1}=A^{-1}E^{-1}$$<div class="callout">$E$ và $A$ đều khả nghịch ⇒ $EA$ khả nghịch.</div>`,
            say: "Bước hai: tìm B nghịch đảo. E và A đều khả nghịch nên tích E A khả nghịch. Theo công thức nghịch đảo của tích, E A nghịch đảo bằng A nghịch đảo nhân E nghịch đảo. Chú ý: thứ tự đảo ngược. Hệ quả: B khả nghịch, nên bài toán có nghĩa." },
          { html: R`<div class="step"><b class="n">3</b><span>$E^{-1}=E$ ⇒</span></div>$$B^{-1}=A^{-1}E$$<div class="callout">$A^{-1}E$ = nhân <b>phải</b> $A^{-1}$ với $E$ = <b>đổi chỗ cột</b> $i,j$ của $A^{-1}$.</div>`,
            say: "Bước ba: thay E nghịch đảo bằng E. Ta được B nghịch đảo bằng A nghịch đảo nhân E. Đây là tích mà E đứng bên phải. Nhân phải với ma trận sơ cấp tương ứng với phép biến đổi cột, nên A nghịch đảo nhân E chính là A nghịch đảo sau khi đổi chỗ cột i và cột j." },
          { html: R`<div class="box ex"><span class="lbl">Kết luận trường hợp 1</span>$B$ = $A$ đổi chỗ <b>dòng</b> $i,j$ ⇒ $B^{-1}$ = $A^{-1}$ đổi chỗ <b>cột</b> $i,j$.</div>`,
            say: "Kết luận trường hợp một. Nếu B là A đổi chỗ hai dòng thì B nghịch đảo là A nghịch đảo đổi chỗ hai cột có cùng chỉ số. Đổi dòng ở ma trận A, thì đổi cột ở ma trận nghịch đảo. Thầy gọi là quy tắc chéo." },
          { html: R`<div class="box pf"><span class="lbl">Trường hợp 2 — đổi chỗ CỘT $i,j$</span>Mệnh đề §2.7 (cột ⇒ nhân phải):</div>$$B=AE$$`,
            say: "Trường hợp hai: B lập từ A bằng cách đổi chỗ cột i và cột j. Theo mệnh đề mục hai chấm bảy, biến đổi cột tương ứng nhân phải. Vậy B bằng A nhân E, với cùng ma trận E như trên. Vì đổi chỗ cột i và j trên ma trận đơn vị cũng cho đúng ma trận E." },
          { html: R`<div class="step"><b class="n">4</b><span>Nghịch đảo của tích, thứ tự đảo, $E^{-1}=E$:</span></div>$$B^{-1}=(AE)^{-1}=E^{-1}A^{-1}=EA^{-1}$$`,
            say: "Bước bốn: B nghịch đảo bằng A E nghịch đảo, bằng E nghịch đảo nhân A nghịch đảo, thứ tự đảo ngược. Vì E nghịch đảo bằng E, nên bằng E nhân A nghịch đảo. Lần này E đứng bên trái, nên là phép nhân trái." },
          { html: R`<div class="box ex"><span class="lbl">Kết luận trường hợp 2</span>$B$ = $A$ đổi chỗ <b>cột</b> $i,j$ ⇒ $B^{-1}=EA^{-1}$ = $A^{-1}$ đổi chỗ <b>dòng</b> $i,j$.</div>`,
            say: "Kết luận trường hợp hai. Nếu B là A đổi chỗ hai cột thì B nghịch đảo là A nghịch đảo đổi chỗ hai dòng có cùng chỉ số. Nhân trái với E là biến đổi dòng. Hai trường hợp ghép lại thành quy tắc chéo: đổi dòng ở A tương ứng đổi cột ở A nghịch đảo, và ngược lại." },
          { html: R`<div class="step"><b class="n">5</b><span>Kiểm bằng số. $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$, $\ \det A=1\cdot5-2\cdot3=-1$.</span></div>$$A^{-1}=\dfrac1{-1}\begin{pmatrix}5&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$$`,
            say: "Bước năm: kiểm bằng ví dụ số, với A là ma trận một, hai, ba, năm. Định thức bằng một nhân năm trừ hai nhân ba, tức là năm trừ sáu, bằng trừ một. Dùng công thức nghịch đảo cấp hai: đổi chỗ hai phần tử chéo, năm và một; đổi dấu hai phần tử còn lại, hai thành trừ hai, ba thành trừ ba; rồi chia cho trừ một. Ta được A nghịch đảo bằng ma trận trừ năm, hai, ba, trừ một." },
          { html: R`<div class="step"><b class="n">6</b><span><b>Đổi dòng:</b> $B=\begin{pmatrix}3&5\\1&2\end{pmatrix}$, $\ \det B=3\cdot2-5\cdot1=1$.</span></div>$$B^{-1}=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}$$<div class="callout">$A^{-1}$ đổi chỗ <b>cột 1, 2</b>: $\begin{pmatrix}-5&2\\3&-1\end{pmatrix}\to\begin{pmatrix}2&-5\\-1&3\end{pmatrix}$ ✔.</div>`,
            say: "Bước sáu: đổi chỗ hai dòng của A, ta được B là ma trận ba, năm, một, hai. Định thức bằng ba nhân hai trừ năm nhân một, bằng một. B nghịch đảo: đổi chỗ hai phần tử chéo, hai và ba; đổi dấu năm và một; chia cho một. Ta được hai, trừ năm, trừ một, ba. Bây giờ lấy A nghịch đảo và đổi chỗ hai cột: cột một là trừ năm, ba, cột hai là hai, trừ một. Đổi chỗ, ta được hai, trừ năm, trừ một, ba. Trùng khớp." },
          { html: R`<div class="step"><b class="n">7</b><span><b>Đổi cột:</b> $B'=\begin{pmatrix}2&1\\5&3\end{pmatrix}$, $\ \det B'=2\cdot3-1\cdot5=1$.</span></div>$$B'^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$$<div class="callout">$A^{-1}$ đổi chỗ <b>dòng 1, 2</b>: $\begin{pmatrix}-5&2\\3&-1\end{pmatrix}\to\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$ ✔.</div>`,
            say: "Bước bảy: đổi chỗ hai cột của A, ta được B phẩy là ma trận hai, một, năm, ba. Định thức bằng hai nhân ba trừ một nhân năm, bằng một. B phẩy nghịch đảo: đổi chỗ hai phần tử chéo, hai và ba; đổi dấu một và năm. Ta được ba, trừ một, trừ năm, hai. Lấy A nghịch đảo đổi chỗ hai dòng: dòng một trừ năm, hai, dòng hai ba, trừ một. Đổi chỗ, ta được ba, trừ một, trừ năm, hai. Trùng khớp." },
          { html: R`<div class="box ex"><span class="lbl">Đáp số</span>Đổi chỗ <b>dòng</b> $i,j$ của $A$ ⇒ $B^{-1}=A^{-1}E$ ($A^{-1}$ đổi chỗ <b>cột</b> $i,j$). Đổi chỗ <b>cột</b> $i,j$ của $A$ ⇒ $B^{-1}=EA^{-1}$ ($A^{-1}$ đổi chỗ <b>dòng</b> $i,j$).</div>`,
            say: "Đáp số cách một. Nếu B nhận từ A bằng đổi chỗ dòng i và j, thì B nghịch đảo bằng A nghịch đảo nhân E, tức là A nghịch đảo đổi chỗ cột i và j. Nếu B nhận từ A bằng đổi chỗ cột i và j, thì B nghịch đảo bằng E nhân A nghịch đảo, tức là A nghịch đảo đổi chỗ dòng i và j. Toàn bộ lời giải chỉ cần khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hệ phương trình Bx = y", title: "Giải hệ thay cho ma trận sơ cấp (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$ và $B$ = $A$ đổi dòng, hãy giải hệ $Bx=y$ theo $y$ và đọc ma trận hệ số của nghiệm.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Với A là ma trận một, hai, ba, năm, và B là A đổi chỗ hai dòng, hãy giải hệ B x bằng y, tìm x theo y, rồi đọc ma trận hệ số của nghiệm và so với A nghịch đảo.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ $Bx=y$ với $B=\begin{pmatrix}3&5\\1&2\end{pmatrix}$:</span></div>$$\begin{cases}3x_1+5x_2=y_1\\ x_1+2x_2=y_2\end{cases}$$`,
            say: "Bước một: viết hệ B x bằng y với B là ma trận ba, năm, một, hai. Phương trình thứ nhất: ba x một cộng năm x hai bằng y một. Phương trình thứ hai: x một cộng hai x hai bằng y hai. Nhận xét: hai phương trình này chính là hai phương trình của hệ A x bằng y, nhưng đã đổi chỗ cho nhau." },
          { html: R`<div class="box warn"><span class="lbl">Ý chính</span>Hệ $Ax=y'$ có phương trình 1: $x_1+2x_2=y_1'$, phương trình 2: $3x_1+5x_2=y_2'$. Hệ $Bx=y$ trùng nếu $y'=(y_2,y_1)$ — tức $y$ <b>đổi chỗ</b> hai tọa độ.</div>`,
            say: "Ý chính của cách hai. Hệ A x bằng y phẩy có phương trình một là x một cộng hai x hai bằng y một phẩy, phương trình hai là ba x một cộng năm x hai bằng y hai phẩy. Hệ B x bằng y là hệ này đổi chỗ hai phương trình. Vậy B x bằng y tương đương với A x bằng y phẩy, trong đó y phẩy là y đã đổi chỗ hai tọa độ, y hai ở trên, y một ở dưới." },
          { html: R`<div class="step"><b class="n">2</b><span>$Ax=y'$ ⇒ $x=A^{-1}y'$ (§3.2).</span></div>$$x=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}\begin{pmatrix}y_2\\y_1\end{pmatrix}$$$$=\begin{pmatrix}2y_1-5y_2\\-y_1+3y_2\end{pmatrix}$$`,
            say: "Bước hai: nghiệm là x bằng A nghịch đảo nhân y phẩy, theo mục ba chấm hai. Nhân ma trận trừ năm, hai, ba, trừ một với cột y hai, y một. Tọa độ thứ nhất bằng trừ năm nhân y hai cộng hai nhân y một, tức là hai y một trừ năm y hai. Tọa độ thứ hai bằng ba nhân y hai trừ y một, tức là trừ y một cộng ba y hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Đọc ma trận hệ số của $y=(y_1,y_2)$:</span></div>$$B^{-1}=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}$$<div class="callout">= $A^{-1}$ đổi chỗ <b>cột</b> 1, 2 — đúng kết quả cách 1.</div>`,
            say: "Bước ba: đọc ma trận hệ số của nghiệm theo y một và y hai. Hệ số của y một và y hai ở tọa độ thứ nhất là hai và trừ năm; ở tọa độ thứ hai là trừ một và ba. Đó là ma trận B nghịch đảo bằng hai, trừ năm, trừ một, ba, đúng là A nghịch đảo sau khi đổi chỗ hai cột. Lý do tổng quát: A nghịch đảo nhân y phẩy, mà y phẩy là y đổi chỗ tọa độ, nên đổi chỗ hai cột của A nghịch đảo." },
          { html: R`<div class="step"><b class="n">4</b><span><b>Đổi cột:</b> $Bx=Ax'$ với $x'=(x_2,x_1)$ ($B$ = $A$ đổi cột).</span></div><div class="callout">$Ax'=y\Rightarrow x'=A^{-1}y$; đổi chỗ hai tọa độ của $x'$ được $x$: <b>đổi dòng</b> của $A^{-1}$.</div>`,
            say: "Bước bốn: trường hợp đổi cột. Nếu B là A đổi chỗ hai cột thì B x bằng A x phẩy, với x phẩy là x đã đổi chỗ hai tọa độ, vì cột một của B là cột hai của A và ngược lại. Giải A x phẩy bằng y được x phẩy bằng A nghịch đảo nhân y. Muốn có x, đổi chỗ hai tọa độ của x phẩy, nghĩa là đổi chỗ hai dòng của A nghịch đảo. Kết quả trùng với cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh hai cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. $B=EA$ hoặc $AE$</td><td>Ch. II §2.4, §2.7</td><td>≈ 3 phút</td><td><b>Luôn dùng</b></td></tr><tr><td>2. Hệ $Bx=y$</td><td>Ch. II §3.2</td><td>≈ 3 phút</td><td>kiểm bằng số / hiểu bản chất</td></tr></table>`,
            say: "Chọn cách nào? Cách một nhanh nhất, chỉ hai dòng cho mỗi trường hợp, tổng cộng khoảng ba phút kể cả giải thích. Cách hai cũng ra kết quả nhưng dài hơn và chỉ hiển nhiên ở cấp hai; nó hay ở chỗ cho em thấy bản chất, vì đổi chỗ phương trình tức là đổi chỗ vế phải. Khi thi hãy dùng cách một, cách hai để hiểu và kiểm tra." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Quy tắc chung khi thi</span>Gặp “$B$ là $A$ sau một phép sơ cấp, tìm $B^{-1}$”: viết $B=EA$ (dòng) hoặc $AE$ (cột), dùng $(XY)^{-1}=Y^{-1}X^{-1}$ và $E^{-1}$ = ma trận phép ngược. Nhớ: đề <b>“dòng (cột)”</b> ⇒ trả lời <b>cả hai</b>.</div>`,
            say: "Quy tắc chung khi thi. Gặp đề B là A sau một phép biến đổi sơ cấp, tìm B nghịch đảo, em viết B bằng E nhân A nếu là phép dòng, hoặc A nhân E nếu là phép cột. Dùng công thức nghịch đảo của tích và nhớ E nghịch đảo là ma trận của phép ngược. Với phép đổi chỗ, E nghịch đảo bằng E. Và nếu đề viết dòng cột trong ngoặc, hãy trả lời cả hai trường hợp, vì giám khảo sẽ chấm hai ý." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Quy tắc chéo và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chéo</span>Đổi <b>dòng</b> của $A$ ⇒ đổi <b>cột</b> của $A^{-1}$. &nbsp; Đổi <b>cột</b> của $A$ ⇒ đổi <b>dòng</b> của $A^{-1}$.</div><div class="callout">Cùng chỉ số $i,j$ — chỉ đổi <b>loại</b> (dòng ↔ cột).</div>`,
            say: "Mẹo nhìn nhanh: quy tắc chéo. Đổi dòng của A thì đổi cột của A nghịch đảo. Đổi cột của A thì đổi dòng của A nghịch đảo. Chỉ số i và j giữ nguyên, chỉ có loại dòng hay cột bị đổi. Nhớ câu: dòng chéo cột. Nhờ vậy em viết kết quả ngay mà không cần tính toán." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Thử $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$: $A^{-1}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$. Nhân $B\cdot(A^{-1}\text{ đổi cột})$ với $B=\begin{pmatrix}3&5\\1&2\end{pmatrix}$, chỉ cần kiểm ô $(1,1)$: $3\cdot2+5\cdot(-1)=1$ ✔.</div>`,
            say: "Cách thử lại nhanh. Lấy ma trận một, hai, ba, năm, ma trận nghịch đảo là trừ năm, hai, ba, trừ một. Đổi hai dòng của A được B bằng ba, năm, một, hai. Đổi hai cột của A nghịch đảo được hai, trừ năm, trừ một, ba. Kiểm tích B với ma trận này, chỉ cần một ô, chẳng hạn ô dòng một cột một: ba nhân hai cộng năm nhân trừ một, bằng sáu trừ năm, bằng một. Đúng." },
          { html: R`<div class="box warn"><span class="lbl">Lỗi hay gặp</span><div class="step"><b class="n">1</b><span>Chỉ làm <b>một</b> trường hợp (dòng) mà bỏ trường hợp cột.</span></div><div class="step"><b class="n">2</b><span>Viết $B^{-1}=EA^{-1}$ cho trường hợp đổi dòng — sai thứ tự: $(EA)^{-1}=A^{-1}E^{-1}$.</span></div><div class="step"><b class="n">3</b><span>Nói “$B^{-1}$ = $A^{-1}$ đổi <b>dòng</b>” khi $B$ là $A$ đổi dòng (phải là <b>cột</b>).</span></div></div>`,
            say: "Ba lỗi hay gặp. Một: chỉ làm trường hợp đổi dòng, bỏ trường hợp đổi cột, mất một nửa điểm. Hai: viết B nghịch đảo bằng E nhân A nghịch đảo cho trường hợp đổi dòng. Đó là sai thứ tự, vì nghịch đảo của tích E A là A nghịch đảo nhân E nghịch đảo, đảo ngược. Ba: nói B là A đổi dòng nên B nghịch đảo là A nghịch đảo đổi dòng. Sai, phải là đổi cột. Quy tắc chéo giúp em tránh lỗi này." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Đổi chỗ <b>dòng</b> $i,j$ của $A$: $B^{-1}=A^{-1}E$ = $A^{-1}$ đổi chỗ <b>cột</b> $i,j$.<br>Đổi chỗ <b>cột</b> $i,j$ của $A$: $B^{-1}=EA^{-1}$ = $A^{-1}$ đổi chỗ <b>dòng</b> $i,j$.</div>`,
            say: "Tổng kết bài mười lăm. Nếu B là A đổi chỗ dòng i và j, thì B nghịch đảo là A nghịch đảo đổi chỗ cột i và j. Nếu B là A đổi chỗ cột i và j, thì B nghịch đảo là A nghịch đảo đổi chỗ dòng i và j. Cách ngắn nhất là cách một, dựa trên ma trận sơ cấp và công thức nghịch đảo của một tích." },
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span><div class="step"><b class="n">1</b><span>Dòng ⇒ $B=EA$; cột ⇒ $B=AE$ (§2.7).</span></div><div class="step"><b class="n">2</b><span>$(XY)^{-1}=Y^{-1}X^{-1}$; $E^{-1}=E$ (Bài 13).</span></div><div class="step"><b class="n">3</b><span>Quy tắc chéo: dòng ↔ cột.</span></div><div class="step"><b class="n">4</b><span>Đề “dòng (cột)”: trả lời <b>cả hai</b>; kiểm bằng ví dụ số.</span></div></div>`,
            say: "Bốn điều cần nhớ. Một: phép dòng ứng với nhân trái, B bằng E A; phép cột ứng với nhân phải, B bằng A E. Hai: nghịch đảo của tích đảo thứ tự, và ma trận đổi chỗ E có nghịch đảo bằng chính nó. Ba: quy tắc chéo, đổi dòng ở A thì đổi cột ở A nghịch đảo. Bốn: đề có dòng cột trong ngoặc thì trả lời cả hai trường hợp, và kiểm lại bằng ví dụ số hai nhân hai như trong video." }
        ]}
      ]}
    ]
  };
})();
