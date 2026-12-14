/* Video giải bài — Chương 2, e23: Bài 23 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e23"] = {
    id: "g-e23", title: "Bài 23 — chứng minh hệ hai phương trình hai ẩn đưa được về dạng tam giác", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 23 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho hệ $(S)$: $\begin{cases}a_{11}x_1+a_{12}x_2=b_1\\a_{21}x_1+a_{22}x_2=b_2\end{cases}$. Chứng minh nếu $a_{11}a_{22}-a_{12}a_{21}\neq0$ thì $(S)$ tương đương với hệ $(T)$: $\begin{cases}c_{11}x_1+c_{12}x_2=d_1\\\quad\ \ c_{22}x_2=d_2\end{cases}$, trong đó $c_{11}\neq0$, $c_{22}\neq0$.</div>`,
            say: "Chào em. Đây là video của bài hai mươi ba, chương hai. Đề cho hệ hai phương trình hai ẩn: a một một nhân x một cộng a một hai nhân x hai bằng b một, và a hai một nhân x một cộng a hai hai nhân x hai bằng b hai. Yêu cầu chứng minh: nếu a một một nhân a hai hai trừ a một hai nhân a hai một khác không, thì hệ này tương đương với một hệ tam giác, trong đó hai hệ số trụ c một một và c hai hai đều khác không." },
          { html: R`<div class="chips"><span class="chip c1">Giả thiết: $D=a_{11}a_{22}-a_{12}a_{21}\neq0$</span><span class="chip c2">Kết luận: $(S)\iff(T)$, $c_{11},c_{22}\neq0$</span></div><div class="callout">Đây là bài <b>chứng minh</b>: phải viết thành lập luận, ghi rõ <b>chỗ nào dùng giả thiết</b>. Cần chứng minh <b>3 điều</b>: (a) $(T)$ có đúng dạng đó; (b) hai hệ tương đương; (c) $c_{11}\neq0$, $c_{22}\neq0$.</div>`,
            say: "Thầy gạch chân. Một: giả thiết là định thức D, bằng a một một a hai hai trừ a một hai a hai một, khác không. Hai: kết luận có ba phần. Phần a, tìm ra hệ T có đúng dạng tam giác. Phần b, hai hệ tương đương, nghĩa là cùng tập nghiệm. Phần c, hai hệ số c một một và c hai hai khác không. Ba: đây là bài chứng minh nên em phải viết thành lập luận, và nói rõ chỗ nào dùng giả thiết." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Chứng minh thuật toán khử Gauss cho hệ 2×2", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10 — khử Gauss</span>Bài này là <b>lý do</b> vì sao khử Gauss chạy được: với hệ $2\times2$ có $D\neq0$, ta luôn tìm được trụ ở cột 1 và trụ ở cột 2.</div><div class="callout">Từ khóa nhận diện: “<b>chứng minh</b>… <b>tương đương</b> … dạng bậc thang/tam giác”.</div>`,
            say: "Nhận diện. Bài này thuộc dạng mười, khử Gauss, nhưng ở dạng chứng minh. Nó trả lời câu hỏi: vì sao thuật toán khử Gauss luôn chạy được với hệ hai phương trình hai ẩn có định thức khác không. Từ khóa nhận diện là chữ chứng minh, chữ tương đương, và hệ có dạng tam giác hay bậc thang." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khử trực tiếp, chia trường hợp $a_{11}=0$ — Ch. II §3.3–3.4</span><span class="chip c2">Cách 2: trình bày qua hạng — Ch. II §2.9 + Ch. V</span></div><div class="callout">Thầy nói thẳng: bài chứng minh này <b>chỉ có một ý tưởng</b> — biến đổi sơ cấp trên hệ. Hai “cách” dưới đây là hai cách <b>trình bày</b> ý tưởng đó.</div>`,
            say: "Có mấy cách? Thầy nói thẳng với em: bài chứng minh này chỉ có một ý tưởng duy nhất, đó là biến đổi sơ cấp trên hệ phương trình. Thầy không bịa ra cách thứ hai. Nhưng có hai cách trình bày. Cách một: khử trực tiếp, chia trường hợp a một một bằng không. Cách hai: trình bày ngắn gọn qua khái niệm hạng ở chương hai và chương năm. Ta xem cả hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Biến đổi tương đương, định thức khác 0, hạng", scenes: [
        { title: "Lý thuyết cho cả hai cách", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.3 — Mệnh đề</span>Ba phép biến đổi sau đưa hệ về hệ <b>tương đương</b> (cùng tập nghiệm): đổi chỗ hai phương trình; nhân một phương trình với số $\neq0$; cộng vào một phương trình bội của phương trình khác.</div>`,
            say: "Lý thuyết thứ nhất, chương hai, mục ba chấm ba. Có ba phép biến đổi cho ra hệ tương đương, tức hệ cùng tập nghiệm với hệ cũ: đổi chỗ hai phương trình; nhân một phương trình với một số khác không; cộng vào một phương trình một bội của phương trình khác. Chúng chính là các biến đổi sơ cấp trên dòng của ma trận mở rộng. Đây là công cụ để chứng minh phần b." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §3.4 — Định lý</span>Mọi hệ tuyến tính, bằng các phép biến đổi sơ cấp, đều tương đương với một hệ có dạng <b>bậc thang</b>. Với hệ $2\times2$, đó là $(T)$ ở dạng tam giác.</div><div class="callout">Trụ = hệ số khác 0 đầu tiên của mỗi phương trình.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm bốn: mọi hệ tuyến tính bằng các phép biến đổi sơ cấp đều đưa được về hệ dạng bậc thang. Với hệ hai phương trình hai ẩn, dạng bậc thang chính là hệ tam giác T: phương trình một chứa cả hai ẩn, phương trình hai chỉ chứa x hai. Trụ là hệ số khác không đầu tiên của mỗi phương trình, ở đây là c một một và c hai hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 — định thức và hạng</span>$A$ vuông cấp 2: $\det A\neq0\iff A$ khả nghịch $\iff\operatorname{rank}A=2$. Và <b>đổi chỗ hai dòng</b> chỉ đổi dấu $\det$.</div>`,
            say: "Lý thuyết thứ ba, cho cách hai và cho phần kiểm. Ở chương năm: ma trận vuông cấp hai có định thức khác không khi và chỉ khi nó khả nghịch, khi và chỉ khi hạng bằng hai. Ngoài ra đổi chỗ hai dòng chỉ làm đổi dấu định thức, nên một định thức khác không vẫn khác không sau khi đổi chỗ hai phương trình." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử trực tiếp, chia trường hợp", title: "Chứng minh đầy đủ (≈ 4 phút)", scenes: [
        { title: "Viết chứng minh từng bước", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Hỏi: nếu $a_{11}=0$ thì sao? Nếu $a_{11}\neq0$ thì phép biến đổi nào khử $x_1$ ở phương trình 2? Hệ số mới của $x_2$ là gì?</div>`,
            say: "Cách một. Em hãy dừng video và thử viết chứng minh theo cách này trước. Gợi ý ba câu hỏi: nếu a một một bằng không thì làm gì; nếu a một một khác không thì phép biến đổi nào khử x một ở phương trình hai; và hệ số mới của x hai là gì, vì sao khác không. Viết xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="box pf"><span class="lbl">Bước 1 — dùng giả thiết lần 1</span>$a_{11}$ và $a_{21}$ <b>không cùng bằng 0</b>. Nếu cùng bằng 0 thì $D=0\cdot a_{22}-a_{12}\cdot0=0$, trái giả thiết.</div>`,
            say: "Bước một, dùng giả thiết lần thứ nhất. Cột đầu tiên của hệ, gồm a một một và a hai một, không thể cùng bằng không. Nếu cùng bằng không thì định thức bằng không nhân a hai hai trừ a một hai nhân không, bằng không, trái với giả thiết định thức khác không. Vậy ít nhất một trong hai số này khác không, tức là cột một có chỗ để đặt trụ." },
          { html: R`<div class="box pf"><span class="lbl">Bước 2 — trường hợp $a_{11}=0$</span>Khi đó $a_{21}\neq0$. <b>Đổi chỗ hai phương trình</b> (Mệnh đề 3.3). Hệ mới có $a_{11}'=a_{21}\neq0$ và $D'=-D\neq0$. Vậy <b>giả sử $a_{11}\neq0$</b>.</div>`,
            say: "Bước hai, trường hợp a một một bằng không. Theo bước một thì a hai một khác không. Ta đổi chỗ hai phương trình, phép này cho hệ tương đương theo mệnh đề ba chấm ba. Hệ mới có hệ số đầu là a hai một, khác không. Định thức của hệ mới chỉ đổi dấu, thành trừ D, vẫn khác không. Vậy từ nay ta cứ giả sử a một một khác không, và giả thiết định thức khác không vẫn còn nguyên." },
          { html: R`<div class="box pf"><span class="lbl">Bước 3 — khử $x_1$ ở phương trình 2</span>Với $a_{11}\neq0$, làm $D_2-\dfrac{a_{21}}{a_{11}}D_1$ (tương đương, Mệnh đề 3.3). Phương trình 2 mới:</div>$$\left(a_{22}-\frac{a_{21}a_{12}}{a_{11}}\right)x_2=b_2-\frac{a_{21}}{a_{11}}b_1$$`,
            say: "Bước ba. Với a một một khác không, ta lấy phương trình hai trừ a hai một chia a một một lần phương trình một. Hệ số của x một ở phương trình hai là a hai một trừ a hai một chia a một một nhân a một một, bằng không, nên x một biến mất. Hệ số của x hai là a hai hai trừ a hai một nhân a một hai chia a một một. Vế phải là b hai trừ a hai một chia a một một nhân b một. Đây là phép biến đổi cho hệ tương đương." },
          { html: R`<div class="step"><b class="n">4</b><span>Quy đồng hệ số của $x_2$:</span></div>$$a_{22}-\frac{a_{21}a_{12}}{a_{11}}=\frac{a_{11}a_{22}-a_{12}a_{21}}{a_{11}}=\frac{D}{a_{11}}$$`,
            say: "Bước bốn, rút gọn hệ số của x hai. Quy đồng mẫu số a một một: a hai hai bằng a một một nhân a hai hai chia a một một. Trừ đi a hai một nhân a một hai chia a một một, được a một một nhân a hai hai trừ a một hai nhân a hai một, tất cả chia a một một. Tử số chính là định thức D. Vậy hệ số mới của x hai bằng D chia a một một." },
          { html: R`<div class="box pf"><span class="lbl">Bước 5 — đặt các hệ số</span>$c_{11}=a_{11}$, $c_{12}=a_{12}$, $d_1=b_1$; $c_{22}=\dfrac{D}{a_{11}}$, $d_2=b_2-\dfrac{a_{21}}{a_{11}}b_1$.</div>`,
            say: "Bước năm, đặt tên các hệ số. c một một bằng a một một, c một hai bằng a một hai, d một bằng b một. c hai hai bằng D chia a một một, d hai bằng b hai trừ a hai một chia a một một nhân b một. Hệ T gồm hai phương trình: c một một x một cộng c một hai x hai bằng d một, và c hai hai x hai bằng d hai. Đây đúng là dạng tam giác mà đề yêu cầu, xong phần a." },
          { html: R`<div class="box pf"><span class="lbl">Bước 6 — dùng giả thiết lần 2</span>$c_{11}=a_{11}\neq0$ (đã giả sử). $c_{22}=\dfrac{D}{a_{11}}$ có $D\neq0$ và $a_{11}\neq0$ nên $c_{22}\neq0$.</div>`,
            say: "Bước sáu, dùng giả thiết lần thứ hai, cho phần c. c một một bằng a một một khác không do ta đã giả sử. c hai hai bằng D chia a một một, tử D khác không theo giả thiết, mẫu a một một khác không, nên thương khác không. Đây là chỗ giả thiết định thức khác không thật sự phát huy tác dụng: nó bảo đảm trụ thứ hai không bằng không." },
          { html: R`<div class="box pf"><span class="lbl">Bước 7 — tương đương</span>Từ $(S)$ đến $(T)$ chỉ dùng: có thể một phép <b>đổi chỗ</b> và một phép <b>cộng bội</b>. Mỗi phép cho hệ tương đương (Mệnh đề 3.3) ⇒ $(S)\iff(T)$. $\blacksquare$</div>`,
            say: "Bước bảy, phần b. Từ hệ S đến hệ T ta chỉ dùng tối đa hai phép biến đổi: có thể một phép đổi chỗ hai phương trình, và một phép cộng vào phương trình hai một bội của phương trình một. Mỗi phép đều cho hệ tương đương theo mệnh đề ba chấm ba, nên hệ S tương đương hệ T. Chứng minh hoàn tất." },
          { html: R`<div class="two"><div class="box ex"><span class="lbl">Kiểm số: $a_{11}\neq0$</span>$\begin{cases}2x_1+x_2=3\\4x_1+3x_2=7\end{cases}$, $D=2$.<br>$D_2-2D_1$: $x_2=1$ ⇒ $c_{22}=1=\dfrac D{a_{11}}$ ✔</div><div class="box ex"><span class="lbl">Kiểm số: $a_{11}=0$</span>$\begin{cases}2x_2=4\\3x_1+x_2=5\end{cases}$, $D=-6$.<br>Đổi chỗ: $c_{11}=3$, $c_{22}=2$ ✔</div></div>`,
            say: "Kiểm bằng số cho chắc. Ví dụ một: hệ hai x một cộng x hai bằng ba, bốn x một cộng ba x hai bằng bảy. Định thức là sáu trừ bốn bằng hai. Phương trình hai trừ hai lần phương trình một được x hai bằng bảy trừ sáu, bằng một. c hai hai bằng một, đúng bằng D chia a một một, hai chia hai. Ví dụ hai: a một một bằng không. Đổi chỗ hai phương trình, c một một bằng ba, c hai hai bằng hai, cả hai khác không." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Trình bày qua hạng", title: "Ngắn gọn nhờ định lý chương V (≈ 3 phút)", scenes: [
        { title: "Viết chứng minh qua hạng", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Nếu $\operatorname{rank}A=2$ và $A$ có 2 dòng thì dạng bậc thang của $A$ có hình dạng nào? Ô nào bắt buộc khác 0?</div>`,
            say: "Cách hai, trình bày qua hạng. Em hãy dừng video và thử viết theo cách này trước. Gợi ý: nếu hạng của A bằng hai và A có hai dòng thì dạng bậc thang của A có hình dạng thế nào, và những ô nào bắt buộc phải khác không? Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="box pf"><span class="lbl">Bước 1</span>$D\neq0$ ⇒ $\operatorname{rank}A=2$ (Ch. V). Dùng thuật toán Gauss (mục 2.9) đưa $A$ về bậc thang $A'$ bằng biến đổi dòng. Làm đồng thời lên cột vế phải: được hệ $A'x=b'$ <b>tương đương</b> (Mệnh đề 3.3).</div>`,
            say: "Bước một. Theo chương năm, định thức khác không thì hạng của ma trận hệ số A bằng hai. Dùng thuật toán Gauss ở mục hai chấm chín, đưa A về dạng bậc thang A phẩy bằng các biến đổi sơ cấp trên dòng. Ta làm đồng thời lên cột vế phải của ma trận mở rộng, nên được hệ mới, A phẩy x bằng b phẩy, tương đương với hệ cũ theo mệnh đề ba chấm ba." },
          { html: R`<div class="box pf"><span class="lbl">Bước 2</span>$A'$ có 2 dòng, hạng 2 (hạng không đổi khi biến đổi sơ cấp) ⇒ <b>cả hai dòng khác 0</b>. Bậc thang ⇒ trụ dòng 1 ở cột 1, trụ dòng 2 ở cột 2:</div>$$A'=\begin{pmatrix}c_{11}&c_{12}\\0&c_{22}\end{pmatrix},\quad c_{11}\neq0,\ c_{22}\neq0$$`,
            say: "Bước hai. A phẩy có hai dòng và hạng bằng hai, vì biến đổi sơ cấp không đổi hạng, nên cả hai dòng đều khác không. Dạng bậc thang có trụ của dòng hai nằm bên phải trụ của dòng một. Chỉ có hai cột, nên trụ dòng một nằm ở cột một, trụ dòng hai nằm ở cột hai. Vậy A phẩy là c một một, c một hai, không, c hai hai, với c một một và c hai hai khác không. Đúng điều phải chứng minh." },
          { html: R`<div class="callout">⚠ Cách 2 <b>ngắn</b> nhưng dựa vào định lý lớn hơn: “$\det\neq0\Rightarrow\operatorname{rank}=2$” và “hạng không phụ thuộc cách biến đổi”. Bên trong, nó vẫn là Cách 1 — nên Cách 1 mới là chứng minh <b>tự chứa</b>.</div>`,
            say: "Một lưu ý quan trọng. Cách hai ngắn, nhưng nó dựa vào hai định lý lớn hơn: định thức khác không thì hạng bằng hai, và hạng không phụ thuộc cách biến đổi. Bên trong, các định lý đó cũng chứng minh bằng đúng ý tưởng của cách một. Vì vậy cách một mới là chứng minh tự chứa, còn cách hai là cách phát biểu gọn khi em đã được phép dùng định lý." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. Khử trực tiếp</td><td>Ch. II §3.3–3.4</td><td>≈ 4 phút</td><td>Chặt, tự chứa</td></tr><tr><td>2. Qua hạng</td><td>Ch. II §2.9 + Ch. V</td><td>≈ 3 phút</td><td>Khi được dùng định lý</td></tr></table>`,
            say: "So sánh hai cách. Cách một dùng mục ba chấm ba và ba chấm bốn của chương hai, mất khoảng bốn phút, chặt chẽ và tự chứa. Cách hai dùng mục hai chấm chín của chương hai và định lý về định thức, hạng ở chương năm, khoảng ba phút, ngắn hơn nhưng phụ thuộc định lý có sẵn. Chênh lệch thời gian không lớn, nên chọn cách ít rủi ro hơn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cách nên chọn</span><b>Cách 1.</b> Đúng tinh thần mục 3.3–3.4, ghi rõ <b>hai chỗ dùng giả thiết</b>: (i) để cột 1 có trụ; (ii) để $c_{22}=\dfrac D{a_{11}}\neq0$. Cách 2 thêm một dòng nhận xét cuối bài.</div>`,
            say: "Cách nên chọn khi thi: cách một. Nó đúng tinh thần mục ba chấm ba và ba chấm bốn, và em chỉ ra rõ hai chỗ dùng giả thiết: một là để cột một có phần tử khác không làm trụ, hai là để hệ số c hai hai bằng D chia a một một khác không. Giám khảo chấm bài chứng minh theo đúng hai chỗ này. Cách hai em có thể thêm vào cuối bài như một nhận xét." },
          { html: R`<div class="callout">🎯 Quy tắc chung với bài chứng minh dạng “nếu $D\neq0$ thì hệ đưa được về…”: <b>chia trường hợp theo trụ</b> ($a_{11}=0$ / $\neq0$), <b>nêu phép biến đổi</b>, <b>tính hệ số mới</b>, rồi <b>chỉ ra nó khác 0 nhờ giả thiết</b>.</div>`,
            say: "Quy tắc chung với các bài chứng minh dạng nếu định thức khác không thì hệ đưa được về dạng bậc thang. Bốn bước: chia trường hợp theo trụ, a một một bằng không hay khác không; nêu rõ phép biến đổi dùng; tính hệ số mới; cuối cùng chỉ ra hệ số đó khác không nhờ giả thiết. Bốn bước này cũng chạy với hệ ba phương trình ba ẩn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: nhớ công thức</span>Hệ số còn lại $c_{22}=\dfrac{\det}{\text{trụ thứ nhất}}$. Biết trước đích thì viết chứng minh rất thẳng.</div><div class="callout">Hệ $3\times3$ cũng vậy: tích các trụ $=\det$ (tối đa dấu $\pm$ do đổi dòng).</div>`,
            say: "Mẹo thứ nhất, nhớ công thức: hệ số còn lại của x hai bằng định thức chia cho trụ thứ nhất. Biết trước kết quả thì em viết chứng minh rất thẳng, không phải dò dẫm. Mở rộng cho hệ ba nhân ba: tích các trụ bằng định thức, có thể sai khác một dấu cộng hay trừ do các lần đổi chỗ dòng. Nhìn như vậy, em hiểu ngay vì sao định thức khác không thì các trụ đều khác không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại bằng số 20 giây</span>Chọn một hệ có $D\neq0$ (một với $a_{11}\neq0$, một với $a_{11}=0$), khử và đối chiếu $c_{22}$ với công thức. Hai ví dụ ở trên làm đúng việc này.</div>`,
            say: "Mẹo thứ hai, thử lại bằng số trong hai mươi giây. Chọn một hệ có định thức khác không với a một một khác không, một hệ với a một một bằng không, khử và so c hai hai với công thức. Nếu số liệu khớp thì lập luận của em gần như chắc chắn đúng. Hai ví dụ lúc nãy chính là hai phép thử này." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên trường hợp $a_{11}=0$ rồi chia cho $a_{11}$.<br>• Chỉ chứng minh “có dạng”, quên nói <b>tương đương</b> (Mệnh đề 3.3).<br>• Quên chỉ ra $c_{22}\neq0$ — chính chỗ dùng giả thiết.<br>• Nhầm: đổi chỗ hai phương trình làm $D$ thành 0 (thực ra chỉ đổi dấu).</div>`,
            say: "Các bẫy hay gặp. Một: quên trường hợp a một một bằng không rồi chia cho a một một, đó là lỗi nặng nhất. Hai: chỉ chứng minh hệ có dạng tam giác mà quên nói hai hệ tương đương, vốn là yêu cầu của đề. Ba: không chỉ ra c hai hai khác không, tức là bỏ chỗ dùng giả thiết. Bốn: tưởng đổi chỗ hai phương trình làm định thức bằng không, thật ra chỉ đổi dấu." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 23", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$D\neq0$ ⇒ $(S)\iff(T)$ với $c_{11}=a_{11}\neq0$, $c_{22}=\dfrac{D}{a_{11}}\neq0$ (sau khi đổi chỗ hai phương trình nếu $a_{11}=0$).</div>`,
            say: "Tóm tắt bài hai mươi ba. Nếu định thức D khác không thì hệ S tương đương với hệ tam giác T, với c một một bằng a một một khác không, và c hai hai bằng D chia a một một khác không. Trường hợp a một một bằng không thì đổi chỗ hai phương trình trước, khi đó hệ số đầu là a hai một, và hệ vẫn có định thức khác không." },
          { html: R`<div class="callout">🎯 Nhớ: <b>3 việc</b> — có trụ ở cột 1 · khử $x_1$ ở phương trình 2 · $c_{22}=D/\text{trụ}\neq0$. Và <b>2 chỗ dùng giả thiết</b>. Mỗi phép biến đổi cho hệ tương đương ⇒ ghi Mệnh đề 3.3.</div>`,
            say: "Ba việc cần nhớ. Một: tìm trụ ở cột một, chia trường hợp a một một bằng không. Hai: khử x một ở phương trình hai. Ba: hệ số còn lại bằng định thức chia trụ, khác không. Hai chỗ dùng giả thiết là cột một có trụ và c hai hai khác không. Mỗi phép biến đổi cho hệ tương đương, nhớ ghi mệnh đề ba chấm ba. Em hãy tự viết lại chứng minh không xem video, rồi so với bài." }
        ]}
      ]}
    ]
  };
})();
