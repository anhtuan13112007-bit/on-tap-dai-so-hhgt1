/* Video giải bài — Chương 3, lt2: Bài tập trong lý thuyết — tr. 44 (L(A) = tập các tổ hợp tuyến tính) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/lt2"] = {
    id: "g-lt2", title: "Bài tập lý thuyết tr. 44 — không gian sinh bởi một hệ là tập các tổ hợp tuyến tính", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập lý thuyết tr. 44</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh: nếu $A=\{e_1,\dots,e_n\}$ thì $$L(A)=\{x_1e_1+\cdots+x_ne_n:\ x_i\in K\}.$$ (tức tập các tổ hợp tuyến tính là không gian con bé nhất chứa $A$)</div>`,
            say: "Chào em. Đây là video của bài tập trong phần lý thuyết, trang bốn mươi bốn, chương ba. Đề: nếu A là tập gồm các vector e một, đến e n, thì không gian sinh bởi A, ký hiệu L của A, bằng tập tất cả các tổ hợp tuyến tính x một e một cộng, cho đến cộng x n e n, với các hệ số x i thuộc trường K. Nói cách khác, tập các tổ hợp tuyến tính chính là không gian con bé nhất chứa A." },
          { html: R`<div class="chips"><span class="chip c1">① $L(A)$ = không gian con <b>bé nhất</b> chứa $A$</span><span class="chip c2">② $M$ = tập các tổ hợp tuyến tính</span></div><div class="callout">Phải chứng minh $M$ là không gian con chứa $A$, và $M$ nằm trong <b>mọi</b> không gian con chứa $A$.</div>`,
            say: "Thầy gạch chân. Dữ kiện một: theo định nghĩa mục một chấm ba, L của A là không gian con bé nhất chứa A. Dữ kiện hai: ta gọi M là tập các tổ hợp tuyến tính của e một đến e n. Để chứng minh M bằng L của A, ta chỉ cần chỉ ra hai điều: M là một không gian con và chứa A, và M nằm trong mọi không gian con chứa A. Khi đó M là bé nhất." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1 và hai cách trình bày", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 1: không gian con</span><span class="chip c2">Chứng minh từ định nghĩa</span></div><div class="box warn"><span class="lbl">Dấu hiệu nhìn nhanh</span>Đề chỉ cho <b>định nghĩa</b> (“bé nhất chứa $A$”) và hỏi một <b>công thức</b> ⇒ bài chứng minh từ định nghĩa, không có phép tính số.</div>`,
            say: "Nhận diện. Bài này thuộc dạng một, chứng minh không gian con. Đặc điểm: đề chỉ có chữ, không có con số, và yêu cầu chứng minh một công thức cho một khái niệm được định nghĩa là bé nhất. Với loại này, em cứ quay về định nghĩa bé nhất và tách thành hai việc: thuộc về, rồi nhỏ nhất. Phần dưới thầy làm thật chậm từng bước nhỏ." },
          { html: R`<div class="chips"><span class="chip c3">Cách 1: $M$ là KG con chứa $A$ + $M\subset W$ với mọi $W$</span><span class="chip c4">Cách 2: $L(A)=\bigcap W$, hai bao hàm</span></div>`,
            say: "Có hai cách trình bày, cùng một nội dung toán nhưng khác ở chỗ dựa vào cách phát biểu nào của định nghĩa. Cách một dựa vào cụm không gian con bé nhất chứa A: chứng minh M là không gian con chứa A và M bé nhất. Cách hai dựa vào mô tả L của A là giao của mọi không gian con chứa A: chứng minh hai bao hàm. Không có cách thứ ba nào khác trong phạm vi giáo trình." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Không gian con, L(A), tám tiên đề", scenes: [
        { title: "Nhắc lại lý thuyết cho từng cách", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — không gian con</span>$W\neq\varnothing$ là không gian con của $V$ $\iff$ $\forall x,y\in W,\ \forall\alpha,\beta\in K:\ \alpha x+\beta y\in W$.</div>`,
            say: "Lý thuyết thứ nhất, Chương ba mục một chấm hai. Tập con W khác trống của V là không gian con khi và chỉ khi với mọi x, y thuộc W và mọi anpha, bêta thuộc K, tổ hợp anpha x cộng bêta y vẫn thuộc W. Nói gọn là W đóng với phép cộng và phép nhân với số. Đây là tiêu chuẩn một dòng mà thầy sẽ dùng ở cả hai cách." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.3 — không gian sinh</span>$L(A)$ là không gian con <b>bé nhất</b> chứa $A$, và $L(A)=\bigcap\{W:\ W\text{ là KG con},\ W\supset A\}$.</div>`,
            say: "Lý thuyết thứ hai, mục một chấm ba. L của A là không gian con bé nhất chứa A, và nó cũng bằng giao của mọi không gian con chứa A. Hai mô tả này tương đương nhau. Cách một dùng mô tả bé nhất, cách hai dùng mô tả giao. Chữ bé nhất nghĩa là hai điều: nó chứa A, và nó nằm trong mọi không gian con khác chứa A." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §1.1 — tám tiên đề và Mệnh đề (5)</span>(V1) giao hoán, (V2) kết hợp, (V3) $x+O=x$, (V5), (V6) hai luật phân phối, (V7) $\alpha(\beta x)=(\alpha\beta)x$, (V8) $1x=x$; và $0x=O$.</div>`,
            say: "Lý thuyết thứ ba, mục một chấm một: các tiên đề của không gian vector. Ta cần tiên đề một và hai cho cộng, tiên đề ba cho vector không, tiên đề năm và sáu là các luật phân phối, tiên đề bảy là anpha nhân, trong ngoặc, bêta x bằng anpha bêta nhân x, tiên đề tám là một nhân x bằng x. Ngoài ra có tính chất không nhân x bằng vector không, chứng minh ở Mệnh đề một chấm một." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.1 — tổ hợp tuyến tính</span>$x=x_1e_1+\cdots+x_ne_n$ ($x_i\in K$) gọi là <b>tổ hợp tuyến tính</b> của $e_1,\dots,e_n$.</div>`,
            say: "Lý thuyết thứ tư, mục hai chấm một. Vector x bằng x một e một cộng, đến x n e n, với các hệ số x i thuộc K, gọi là tổ hợp tuyến tính của e một đến e n. Vậy tập M mà đề nhắc đến là tập tất cả tổ hợp tuyến tính, khi để các hệ số chạy khắp K. Bây giờ ta bắt đầu giải." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — M là không gian con chứa A và bé nhất", title: "Ba việc: A ⊂ M, M là KG con, M ⊂ W (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $M=\{x_1e_1+\cdots+x_ne_n\}$. ① $e_i\in M$? ② $x,y\in M$ ⇒ $\alpha x+\beta y\in M$? ③ $W\supset A$ là không gian con ⇒ $M\subset W$?</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Đặt M là tập các tổ hợp tuyến tính. Em hãy tự trả lời ba câu hỏi: một, vector e i có thuộc M không. Hai, nếu x và y thuộc M thì anpha x cộng bêta y có thuộc M không. Ba, nếu W là không gian con bất kỳ chứa A thì M có nằm trong W không. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span><b>$A\subset M$:</b> với mỗi $i$, chọn $x_i=1$, các hệ số khác bằng $0$.</span></div>$$e_i=0e_1+\cdots+1e_i+\cdots+0e_n\in M$$`,
            say: "Bước một, chứng minh A nằm trong M. Với mỗi i, lấy hệ số x i bằng một, các hệ số khác bằng không. Khi đó tổ hợp tuyến tính bằng không nhân e một, cộng, đến một nhân e i, cộng, đến không nhân e n. Theo tiên đề tám, một nhân e i bằng e i, và không nhân một vector bằng vector không, cộng vector không không đổi. Vậy tổ hợp đó bằng e i, tức e i thuộc M." },
          { html: R`<div class="step"><b class="n">2</b><span><b>M là không gian con.</b> Lấy $x=\sum x_ie_i$, $y=\sum y_ie_i\in M$ và $\alpha,\beta\in K$. Tính $\alpha x$:</span></div>$$\alpha x=\alpha\sum x_ie_i=\sum\alpha(x_ie_i)=\sum(\alpha x_i)e_i$$`,
            say: "Bước hai, chứng minh M là không gian con, dùng tiêu chuẩn một dòng. Lấy hai vector x và y trong M, và hai số anpha, bêta. Trước hết tính anpha x. Tiên đề sáu, luật phân phối, cho phép nhân anpha vào từng số hạng của tổng. Tiên đề bảy cho anpha nhân, trong ngoặc, x i e i, bằng anpha x i nhân e i. Vậy anpha x là tổng của anpha x i nhân e i." },
          { html: R`<div class="step"><b class="n">3</b><span>Tương tự $\beta y=\sum(\beta y_i)e_i$. Cộng hai tổng (V1, V2: đổi chỗ, nhóm theo $e_i$):</span></div>$$\alpha x+\beta y=\sum\big[(\alpha x_i)e_i+(\beta y_i)e_i\big]$$`,
            say: "Bước ba. Hoàn toàn tương tự, bêta y bằng tổng của bêta y i nhân e i. Bây giờ cộng hai tổng. Nhờ tính giao hoán và kết hợp, tiên đề một và hai, ta được đổi chỗ và nhóm các số hạng cùng chứa e i lại với nhau. Kết quả là tổng, theo i, của anpha x i nhân e i, cộng bêta y i nhân e i." },
          { html: R`<div class="step"><b class="n">4</b><span>Tiên đề (V5): $(\alpha x_i)e_i+(\beta y_i)e_i=(\alpha x_i+\beta y_i)e_i$.</span></div>$$\alpha x+\beta y=\sum(\alpha x_i+\beta y_i)\,e_i$$`,
            say: "Bước bốn. Tiên đề năm, luật phân phối theo số, cho phép gộp hai số hạng cùng chứa e i: anpha x i nhân e i cộng bêta y i nhân e i bằng, trong ngoặc, anpha x i cộng bêta y i, nhân e i. Vậy anpha x cộng bêta y bằng tổng, theo i, của anpha x i cộng bêta y i, nhân e i. Đây là một tổ hợp tuyến tính của e một đến e n." },
          { html: R`<div class="step"><b class="n">5</b><span>$\alpha x_i+\beta y_i\in K$ (trường đóng với $+,\times$) ⇒ $\alpha x+\beta y\in M$.</span></div><div class="callout">$M\neq\varnothing$ (chứa $e_i$) + tiêu chuẩn §1.2 ⇒ $M$ là <b>không gian con</b>, và chứa $A$.</div>`,
            say: "Bước năm. Vì K là một trường, đóng với phép cộng và phép nhân, nên anpha x i cộng bêta y i vẫn thuộc K. Vậy anpha x cộng bêta y là một tổ hợp tuyến tính, tức thuộc M. M khác trống vì chứa e i. Theo tiêu chuẩn ở mục một chấm hai, M là không gian con của V. Cùng với bước một, M là không gian con chứa A." },
          { html: R`<table class="mini"><tr><td><b>Vector</b></td><td><b>Tọa độ</b></td></tr><tr><td>$e_1$</td><td>$(1,2,0)$</td></tr><tr><td>$e_2$</td><td>$(0,1,1)$</td></tr><tr><td>$x=2e_1+3e_2$</td><td>$(2,7,3)$</td></tr><tr><td>$y=-e_1+4e_2$</td><td>$(-1,2,4)$</td></tr></table>`,
            say: "Minh họa bằng số trong không gian ba chiều. Lấy e một là một, hai, không và e hai là không, một, một. Vector x bằng hai e một cộng ba e hai, tức hai, bảy, ba. Vector y bằng trừ e một cộng bốn e hai, tức trừ một, hai, bốn. Ta sẽ kiểm tra anpha x cộng bêta y với anpha bằng hai, bêta bằng trừ một có còn là tổ hợp của e một và e hai không." },
          { html: R`<div class="step"><b class="n">6</b><span>$2x-y=(4+1,\ 14-2,\ 6-4)=(5,12,2)$</span></div>$$5e_1+2e_2=(5,\ 10+2,\ 2)=(5,12,2)\ ✔$$<div class="callout">Hệ số: $2\cdot2+(-1)(-1)=5$ và $2\cdot3+(-1)\cdot4=2$ — đúng công thức $\alpha x_i+\beta y_i$.</div>`,
            say: "Hai x trừ y bằng: bốn cộng một, mười bốn trừ hai, sáu trừ bốn, tức năm, mười hai, hai. Còn năm e một cộng hai e hai bằng năm, mười cộng hai, hai, tức năm, mười hai, hai. Hai vector bằng nhau. Hệ số theo công thức: hai nhân hai cộng trừ một nhân trừ một bằng năm, và hai nhân ba cộng trừ một nhân bốn bằng hai. Đúng như công thức anpha x i cộng bêta y i." },
          { html: R`<div class="step"><b class="n">7</b><span><b>$M\subset W$.</b> Cho $W$ là KG con, $W\supset A$. Với $e_i\in W$ và $x_i\in K$: $x_ie_i\in W$.</span></div><div class="callout">Lấy $\alpha=x_i$, $\beta=0$, $x=y=e_i$ trong tiêu chuẩn: $x_ie_i+0e_i=x_ie_i\in W$.</div>`,
            say: "Bước bảy, chứng minh M nằm trong mọi không gian con chứa A. Cho W là không gian con bất kỳ chứa A. Vì e i thuộc W, và W đóng với phép nhân số, nên x i nhân e i thuộc W. Cụ thể, áp dụng tiêu chuẩn với anpha bằng x i, bêta bằng không, và x, y đều bằng e i: được x i e i cộng không nhân e i, bằng x i e i cộng vector không, bằng x i e i, thuộc W." },
          { html: R`<div class="step"><b class="n">8</b><span>Tổng riêng $S_j=x_1e_1+\cdots+x_je_j$. $S_1=x_1e_1\in W$.</span></div><div class="step"><b class="n">9</b><span>$S_j\in W$ ⇒ $S_{j+1}=S_j+x_{j+1}e_{j+1}\in W$ (đóng với phép cộng).</span></div>`,
            say: "Bước tám và chín, ghép lại thành tổng. Gọi S j là tổng của j số hạng đầu. S một chính là x một e một, thuộc W theo bước bảy. Nếu S j thuộc W thì S j cộng một bằng S j cộng x j cộng một nhân e j cộng một, là tổng của hai vector thuộc W, nên thuộc W vì W đóng với phép cộng. Quy nạp theo j, ta có S n, chính là tổ hợp tuyến tính đầy đủ, thuộc W." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$M$ là KG con chứa $A$, và $M\subset W$ với <b>mọi</b> KG con $W\supset A$ ⇒ $M$ là KG con <b>bé nhất</b> chứa $A$ ⇒ $M=L(A)$ (§1.3). $\square$</div>`,
            say: "Kết luận. M là một không gian con chứa A, và M nằm trong mọi không gian con khác chứa A. Vậy M là không gian con bé nhất chứa A. Theo định nghĩa mục một chấm ba, không gian con bé nhất chứa A chính là L của A. Do đó L của A bằng tập các tổ hợp tuyến tính. Cách một mất khoảng sáu phút nếu em viết đủ từng bước." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — L(A) là giao của mọi KG con chứa A", title: "Hai bao hàm giữa M và giao (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Gọi $\mathcal W$ là họ mọi KG con chứa $A$, $I=\bigcap_{W\in\mathcal W}W$. Chứng minh $M\subset I$ và $I\subset M$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Gọi họ W là tất cả các không gian con chứa A, và gọi I là giao của tất cả các tập W trong họ đó. Theo mô tả mục một chấm ba, I chính là L của A. Hãy chứng minh hai bao hàm: M nằm trong I, và I nằm trong M. Gợi ý: bao hàm thứ hai chỉ cần chứng tỏ M là một phần tử của họ. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$L(A)=I=\bigcap_{W\in\mathcal W}W$ (§1.3). Cần: $M=I$, tức hai bao hàm.</span></div>`,
            say: "Bước một, đặt bài toán. Theo mục một chấm ba, L của A bằng giao I của mọi không gian con chứa A. Vậy cần chứng minh M bằng I. Hai tập bằng nhau khi mỗi tập nằm trong tập kia. Ta làm bao hàm M nằm trong I trước, rồi bao hàm I nằm trong M." },
          { html: R`<div class="step"><b class="n">2</b><span><b>$M\subset I$:</b> lấy $x=\sum x_ie_i\in M$ và $W\in\mathcal W$ bất kỳ.</span></div><div class="step"><b class="n">3</b><span>$e_i\in W$ ⇒ $x_ie_i\in W$ ⇒ tổng $\sum x_ie_i\in W$ (đóng với $\cdot$ và $+$).</span></div>`,
            say: "Bước hai và ba, bao hàm thứ nhất. Lấy x là một tổ hợp tuyến tính và W là một không gian con bất kỳ chứa A. Vì mỗi e i thuộc W và W đóng với phép nhân số, nên mỗi x i e i thuộc W. Vì W đóng với phép cộng, nên tổng x một e một cộng đến x n e n cũng thuộc W. Vector x thuộc mọi W trong họ, nên thuộc giao I." },
          { html: R`<div class="step"><b class="n">4</b><span><b>$I\subset M$:</b> ta chứng tỏ $M\in\mathcal W$, tức $M$ là KG con chứa $A$.</span></div>$$\alpha x+\beta y=\sum(\alpha x_i+\beta y_i)e_i\in M,\qquad e_i\in M$$`,
            say: "Bước bốn, bao hàm ngược lại. Ta chứng tỏ M là một thành viên của họ W, tức là M là không gian con chứa A. Điều này đã làm ở cách một: với x và y thuộc M, anpha x cộng bêta y bằng tổng của anpha x i cộng bêta y i, nhân e i, vẫn là tổ hợp tuyến tính, nên thuộc M. Mỗi e i thuộc M bằng cách lấy một hệ số bằng một và các hệ số khác bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>$M\in\mathcal W$ ⇒ giao của cả họ nằm trong $M$: $I\subset M$.</span></div><div class="box sum"><span class="lbl">Kết luận</span>$M\subset I$ và $I\subset M$ ⇒ $M=I=L(A)$. $\square$</div>`,
            say: "Bước năm, kết luận. M là một trong các tập tham gia vào phép giao, nên giao của cả họ nhỏ hơn hoặc bằng M, tức I nằm trong M. Kết hợp với bước ba, M nằm trong I, ta được M bằng I, và I bằng L của A. Vậy L của A là tập các tổ hợp tuyến tính. Cách hai mất khoảng bốn phút, vì ta dùng lại phép tính gộp hệ số ở cách một." },
          { html: R`<div class="callout">Hai cách là <b>một nội dung</b>: Cách 1 nói “bé nhất” = (chứa $A$) + (nằm trong mọi $W$); Cách 2 nói “giao” = (nằm trong mọi $W$) + (là một $W$).</div>`,
            say: "Nhận xét để em hiểu bản chất. Hai cách thật ra là cùng một nội dung. Cách một phát biểu bé nhất nghĩa là M chứa A, M là không gian con, và M nằm trong mọi không gian con chứa A. Cách hai phát biểu giao nghĩa là M nằm trong mọi không gian con chứa A, và M cũng là một trong số các không gian con đó. Công việc chính, tính phép gộp hệ số, giống nhau." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. bé nhất</td><td>Ch. III §1.2, §1.3</td><td>≈ 6 phút</td><td>nên chọn</td></tr><tr><td>2. giao các $W$</td><td>Ch. III §1.3</td><td>≈ 4 phút</td><td>khi quen mô tả giao</td></tr></table>`,
            say: "So sánh. Cách một dùng định nghĩa bé nhất, Chương ba mục một chấm hai và một chấm ba, khoảng sáu phút khi viết đầy đủ. Cách hai dùng mô tả giao, cùng mục một chấm ba, khoảng bốn phút. Về nội dung toán hai cách ngang nhau. Chênh lệch thời gian là vì cách hai dùng lại phần chứng minh M là không gian con." },
          { html: R`<div class="callout">🏆 <b>Nên chọn khi thi:</b> bài chứng minh chỉ có một hướng; chọn cách trình bày khớp định nghĩa mà đề đang dùng. Đề nói “bé nhất chứa $A$” ⇒ <b>Cách 1</b> tự nhiên hơn.</div>`,
            say: "Cách chọn khi thi. Đây là bài chứng minh chỉ có một hướng, nên chọn cách trình bày khớp với cách đề phát biểu định nghĩa. Đề viết không gian con bé nhất chứa A, nên cách một tự nhiên hơn, và người chấm dễ thấy ba việc rõ ràng. Nếu em nhớ sẵn mô tả giao, cách hai gọn hơn một chút, nhưng đều được điểm tối đa nếu trình bày đủ." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung cho bài tương tự</span>Chứng minh “$X$ là cái <b>bé nhất</b> thỏa tính chất $T$” gồm 3 việc: $X$ thỏa $T$; mọi $Y$ thỏa $T$ thì $X\subset Y$; kết luận. Hay gặp ở: $L(A)$, giao, bao đóng.</div>`,
            say: "Quy tắc chung cho bài tương tự. Mỗi khi phải chứng minh một đối tượng là bé nhất thỏa một tính chất, ta làm ba việc. Một: chứng tỏ đối tượng đó thỏa tính chất. Hai: chứng tỏ mọi đối tượng khác thỏa tính chất đều chứa nó. Ba: kết luận bé nhất. Kiểu lập luận này gặp nhiều ở không gian sinh, giao các không gian con, và nhiều chương sau." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>• Kiểm không gian con bằng <b>một dòng</b> $\alpha x+\beta y\in M$ (§1.2), không kiểm từng tiên đề.<br>• Hệ số của $\alpha x+\beta y$ là $\alpha x_i+\beta y_i$.<br>• Hệ quả: $L(A)=L(B)$ chỉ cần $A\subset L(B)$ và $B\subset L(A)$ (Bài 12, lt5).</div>`,
            say: "Mẹo nhìn nhanh. Một: để chứng minh một tập là không gian con, dùng tiêu chuẩn một dòng, anpha x cộng bêta y thuộc tập, đừng kiểm từng tiên đề. Hai: hệ số của tổ hợp anpha x cộng bêta y đúng bằng anpha x i cộng bêta y i, nhớ để viết nhanh. Ba: kết quả bài này dẫn đến hệ quả hay dùng, L của A bằng L của B nếu mỗi tập nằm trong không gian sinh của tập kia." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên chỉ ra $A\subset M$ (lấy $x_i=1$, các hệ số khác $0$).<br>• Chỉ chứng minh $M$ là không gian con mà quên “nằm trong mọi $W$” — thiếu chữ <b>bé nhất</b>.<br>• Quên $M\neq\varnothing$.<br>• Chưa gộp được hệ số vì quên nói tiên đề (V5).</div>`,
            say: "Các bẫy hay gặp. Một: quên chỉ ra A nằm trong M, nghĩa là e i thuộc M bằng cách lấy một hệ số bằng một và các hệ số khác bằng không. Hai: chỉ chứng minh M là không gian con mà quên rằng M nằm trong mọi không gian con chứa A, tức thiếu chữ bé nhất. Ba: quên nêu M khác trống. Bốn: gộp hệ số mà không nói tiên đề phân phối theo số, tiên đề năm." },
          { html: R`<div class="callout">Thử lại 10–30 giây bằng ví dụ số: $n=1$, $A=\{e\}$ ⇒ $L(A)=\{xe:x\in K\}$ — đường thẳng qua gốc theo hướng $e$ (nếu $e\neq O$) ✔. $n=2$: mặt phẳng qua gốc.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Lấy n bằng một: A chỉ có một vector e. Tập các tổ hợp tuyến tính là tập x nhân e với x thuộc K, đó đúng là đường thẳng đi qua gốc theo hướng e, nếu e khác vector không. Đây là không gian con bé nhất chứa e, đúng như trực giác. Với n bằng hai và hai vector không cùng phương, ta được mặt phẳng đi qua gốc, cũng đúng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt bài tập tr. 44", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$L(e_1,\dots,e_n)=\{x_1e_1+\cdots+x_ne_n:\ x_i\in K\}$ vì tập đó là KG con, chứa $A$, và nằm trong mọi KG con chứa $A$.</div>`,
            say: "Tổng kết bài tập trang bốn mươi bốn. L của e một đến e n bằng tập các tổ hợp tuyến tính, vì tập đó là một không gian con, chứa các e i, và nằm trong mọi không gian con chứa các e i. Chứng minh không gian con bằng tiêu chuẩn một dòng, phép tính gộp hệ số cho anpha x i cộng bêta y i, dùng các tiên đề phân phối và kết hợp." },
          { html: R`<div class="chips"><span class="chip c1">$A\subset M$</span><span class="chip c2">$M$ là KG con</span><span class="chip c3">$M\subset W$ với mọi $W\supset A$</span></div>`,
            say: "Ba việc em cần nhớ khi chứng minh một tập là không gian con bé nhất chứa A: một, A nằm trong tập đó. Hai, tập đó là không gian con. Ba, tập đó nằm trong mọi không gian con chứa A. Em hãy thử viết lại chứng minh này một lần trên giấy, đủ từng bước, trong chừng năm phút, rồi làm tiếp bài mười hai và bài tập lý thuyết số năm là hai bài dùng kết quả này. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
