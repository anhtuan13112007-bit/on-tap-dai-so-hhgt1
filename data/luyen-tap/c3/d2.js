/* Video giải bài — Chương 3, d2: Dạng 2 — ví dụ mẫu (Bài 5c: tích tọa độ bằng 0) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d2"] = {
    id: "g-d2", title: "Dạng 2 — kiểm tra tập con có là không gian con không (ví dụ: tích các tọa độ bằng 0)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 2 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $K^n$ ($n\ge2$), tập $$W=\{x\in K^n:\ x_1x_2\cdots x_n=0\}$$ có là không gian con của $K^n$ không?</div>`,
            say: "Chào em. Đây là video của dạng hai, chương ba, kiểm tra một tập con có phải không gian con hay không. Ví dụ mẫu: trong K mũ n, với n lớn hơn hoặc bằng hai, cho tập W gồm các vector mà tích x một nhân x hai nhân cho đến x n bằng không. Hỏi W có phải là không gian con của K mũ n không. Đây cũng chính là ý c của Bài năm." },
          { html: R`<div class="chips"><span class="chip c1">Một tập con $W$ cho bởi MỘT điều kiện</span><span class="chip c2">Chỉ có 2 kết cục: chứng minh hoặc phản ví dụ</span><span class="chip c3">Điều kiện ở đây: một cái <b>tích</b></span></div><div class="callout">Video này dạy <b>cả dạng</b>: bảng nhận diện điều kiện, quy trình 3 câu hỏi, cách tìm phản ví dụ — rồi mới giải ví dụ bằng 3 cách.</div>`,
            say: "Thầy gạch chân ba điều. Một: tập con W được cho bằng đúng một điều kiện. Hai: câu hỏi chỉ có hai kết cục, hoặc chứng minh W là không gian con, hoặc đưa ra một phản ví dụ. Ba: điều kiện ở đây là một cái tích, không phải một tổng. Video này không chỉ giải một bài, mà dạy cả dạng: bảng nhận diện, quy trình ba câu hỏi, cách tìm phản ví dụ, rồi mới giải ví dụ bằng ba cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Khi nào là Dạng 2? Điều kiện nào là, điều kiện nào không?", scenes: [
        { title: "Dấu hiệu nhận ra Dạng 2", kind: "recall", steps: [
          { html: R`<div class="box ex"><span class="lbl">Nhận ra Dạng 2</span>Cho $W\subset V$ xác định bởi <b>một điều kiện</b> (phương trình, bất đẳng thức, tính liên tục, bậc đa thức…). Hỏi $W$ có là không gian con.</div>`,
            say: "Trước hết, nhận ra dạng hai thế nào. Đề cho một không gian vector V, và một tập con W của V xác định bởi một điều kiện. Điều kiện ấy có thể là một phương trình, một bất đẳng thức, một tính chất như liên tục hay khả vi, hay bậc của đa thức. Rồi hỏi W có phải là không gian con hay không. Thấy câu hỏi dạng này, em biết ngay mình đang ở dạng hai." },
          { html: R`<table class="mini"><tr><td><b>Điều kiện</b></td><td><b>Kết luận</b></td><td><b>Vì sao</b></td></tr><tr><td>vế trái tuyến tính $=0$</td><td class="ok">LÀ</td><td>tập nghiệm hệ thuần nhất</td></tr><tr><td>$=1$ (hay $=c\neq0$)</td><td class="bad">KHÔNG</td><td>$O\notin W$</td></tr><tr><td>$\ge0$, $\gt0$</td><td class="bad">KHÔNG</td><td>nhân với $-1$ hỏng</td></tr></table>`,
            say: "Bảng nhận diện, phần một. Điều kiện có vế trái tuyến tính và vế phải bằng không, thì W là không gian con, vì đó là tập nghiệm của một hệ thuần nhất. Điều kiện bằng một, hoặc bằng một hằng số khác không, thì không, vì vector O không thỏa. Điều kiện lớn hơn hoặc bằng không, hay dương, thì không, vì nhân với trừ một là hỏng." },
          { html: R`<table class="mini"><tr><td><b>Điều kiện</b></td><td><b>Kết luận</b></td><td><b>Vì sao</b></td></tr><tr><td>$\in\mathbb Z$</td><td class="bad">KHÔNG</td><td>nhân với $\frac12$ hỏng</td></tr><tr><td>tích $=0$</td><td class="bad">KHÔNG</td><td>cộng hai phần tử lệch nhau</td></tr><tr><td>bậc đúng $k$</td><td class="bad">KHÔNG</td><td>$O$ không có bậc $k$</td></tr></table>`,
            say: "Phần hai của bảng. Điều kiện thuộc tập số nguyên, thì không, vì nhân với một phần hai là ra số không nguyên. Điều kiện tích bằng không, thì không, vì cộng hai phần tử lệch nhau là hỏng. Điều kiện bậc đúng bằng k, thì không, vì đa thức không không có bậc k, và khi cộng bậc còn có thể tụt xuống. Ví dụ của hôm nay nằm đúng ở hàng giữa: tích bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Điều kiện “bền” — thường cho kết quả LÀ</span>liên tục · khả vi · bị chặn · hội tụ · $p(0)=0$ · phương trình vi phân tuyến tính <b>thuần nhất</b>: đều giữ được qua tổ hợp tuyến tính $\alpha x+\beta y$.</div>`,
            say: "Ngược lại, có những điều kiện bền vững, giữ được khi lấy tổ hợp tuyến tính, và thường cho kết quả là không gian con. Ví dụ: hàm liên tục, hàm khả vi, dãy bị chặn, dãy hội tụ, đa thức có giá trị tại không bằng không, nghiệm của phương trình vi phân tuyến tính thuần nhất. Đây là mẹo nhìn nhanh, nhưng chỉ là dự đoán, khi trình bày vẫn phải chứng minh hoặc đưa phản ví dụ." },
          { html: R`<div class="chips"><span class="chip c1">Nếu LÀ: tiêu chuẩn $\alpha x+\beta y$ · hệ thuần nhất · Ker · $L(\dots)$</span><span class="chip c2">Nếu KHÔNG: phản ví dụ trực tiếp · hợp các siêu phẳng · thử $n=2$</span></div>`,
            say: "Các cách giải của dạng này chia hai nhánh. Nhánh thứ nhất, khi tập là không gian con: dùng tiêu chuẩn alpha x cộng beta y, hoặc nhận ra W là tập nghiệm của hệ thuần nhất, hoặc là hạt nhân của một ánh xạ tuyến tính, hoặc là không gian sinh bởi một số vector. Nhánh thứ hai, khi không phải: đưa phản ví dụ trực tiếp, nhìn W như hợp các siêu phẳng để chọn phản ví dụ, hoặc thử với n bằng hai rồi tổng quát hóa. Bài hôm nay thuộc nhánh thứ hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại định nghĩa, nhận xét và các kết nối liên chương", scenes: [
        { title: "Tiêu chuẩn không gian con", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — Định nghĩa</span>Tập con khác trống $W\subset V$ là <b>không gian con</b> $\iff$ $$\forall x,y\in W,\ \forall\alpha,\beta\in K:\ \ \alpha x+\beta y\in W.$$ Tức $W$ đóng với phép cộng và phép nhân với số.</div>`,
            say: "Lý thuyết cần dùng. Thứ nhất, chương ba, mục một chấm hai. Tập con W khác trống là không gian con khi và chỉ khi với mọi x, y thuộc W và mọi số alpha, beta thuộc K, vector alpha x cộng beta y vẫn thuộc W. Nói cách khác W đóng với phép cộng và đóng với phép nhân một số. Muốn chứng minh là không gian con thì phải kiểm với mọi x, y, mọi alpha, beta." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §1.2 — Nhận xét</span>Mọi không gian con đều chứa $O$ (lấy $\alpha=\beta=0$). Vậy <b>$O\notin W\Rightarrow W$ không là không gian con</b>.<br><b>Muốn bác bỏ</b>: chỉ cần <b>một</b> phản ví dụ cụ thể.</div>`,
            say: "Thứ hai, cũng ở mục một chấm hai, nhận xét: mọi không gian con đều chứa vector O, vì lấy alpha và beta bằng không. Suy ra nếu O không thuộc W thì W chắc chắn không phải không gian con. Và muốn bác bỏ, chỉ cần một phản ví dụ cụ thể, một lần cộng hoặc một lần nhân mà kết quả rơi ra ngoài W. Không cần chứng minh tổng quát." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §1.2 — Giao và hợp</span>Giao của các không gian con là không gian con. <b>Hợp</b> hai không gian con nói chung <b>không</b> là không gian con.<br>Ví dụ: hợp hai đường thẳng qua gốc trong mặt phẳng.</div>`,
            say: "Thứ ba, cũng ở mục này, mệnh đề về giao và hợp. Giao của một họ không gian con luôn là không gian con. Nhưng hợp của hai không gian con nói chung thì không. Ví dụ quen thuộc là hợp của hai đường thẳng đi qua gốc trong mặt phẳng: lấy một điểm trên đường này, một điểm trên đường kia, cộng lại thì ra điểm nằm ngoài cả hai đường. Thầy sẽ dùng điều này ở cách hai." },
          { html: R`<div class="box ex"><span class="lbl">Kết nối liên chương (chỉ cho trường hợp LÀ)</span>• Hệ thuần nhất $Ax=O$: Ch. III §1.2 ví dụ b, Ch. II §3.6.<br>• $W=\operatorname{Ker}L$: Ch. IV §1.3 <i>(nếu đã học Chương IV)</i>.<br>• $W=L(a_1,\dots,a_m)$: Ch. III §1.3.</div>`,
            say: "Cuối cùng là các kết nối giữa các chương, dùng khi tập W là không gian con. Một: tập nghiệm của hệ thuần nhất A x bằng O luôn là không gian con, đó là ví dụ b mục một chấm hai, và chương hai mục ba chấm sáu. Hai: nếu em đã học chương bốn, hạt nhân của một ánh xạ tuyến tính là không gian con. Ba: không gian sinh bởi một số vector, chương ba mục một chấm ba, cũng là không gian con. Ví dụ hôm nay không dùng được các kết nối này, vì kết luận là không phải." }
        ]},
        { title: "Quy trình 3 câu hỏi và cách tìm phản ví dụ", kind: "concept", steps: [
          { html: R`<div class="box sum"><span class="lbl">Quy trình 3 câu hỏi</span>① $O\in W$? (không ⇒ dừng: <b>không</b>)<br>② Điều kiện có <b>tuyến tính thuần nhất</b> không? (có ⇒ chứng minh $\alpha x+\beta y\in W$)<br>③ Không tuyến tính ⇒ đi tìm <b>phản ví dụ cụ thể</b>.</div>`,
            say: "Đây là quy trình ba câu hỏi, em nên thuộc lòng. Câu một: vector O có thuộc W không. Nếu không thì dừng, kết luận không phải. Câu hai: điều kiện có tuyến tính và thuần nhất không. Nếu có thì chứng minh alpha x cộng beta y vẫn thỏa điều kiện. Câu ba: nếu điều kiện không tuyến tính thì đi tìm một phản ví dụ cụ thể. Quy trình này nhanh, và hầu như bài nào của dạng hai cũng giải được." },
          { html: R`<div class="step"><b class="n">1</b><span>$x_1+x_2=0$: ① có $O$; ② tuyến tính ⇒ <b>là</b></span></div><div class="step"><b class="n">2</b><span>$x_1+x_2=1$: ① $O$ có tổng $0\neq1$ ⇒ dừng, <b>không</b></span></div><div class="step"><b class="n">3</b><span>$x_1x_2=0$: ① có $O$; ② <b>không</b> tuyến tính ⇒ ③ tìm phản ví dụ</span></div>`,
            say: "Thử quy trình trên ba điều kiện trong K hai. Điều kiện x một cộng x hai bằng không: có O, lại tuyến tính thuần nhất, nên là không gian con. Điều kiện x một cộng x hai bằng một: O có tổng bằng không, khác một, dừng ngay, không phải. Điều kiện x một nhân x hai bằng không: có O, nhưng không tuyến tính vì là tích, nên phải chuyển sang câu ba, đi tìm phản ví dụ. Đó chính là ví dụ mẫu của chúng ta." },
          { html: R`<div class="box warn"><span class="lbl">Cách tìm phản ví dụ</span>① Thử $n=2$ (hay bậc nhỏ nhất) trước.<br>② Nhìn $W$ là <b>hợp</b> các siêu phẳng ⇒ lấy hai phần tử “lệch nhau”.<br>③ Số phải <b>cụ thể</b>; kiểm cả hai phần tử thuộc $W$ rồi mới cộng.</div>`,
            say: "Cách tìm phản ví dụ, ba mẹo. Một: thử trường hợp nhỏ nhất trước, ví dụ n bằng hai, vì khi đó em có thể vẽ hình. Hai: nếu tập W là hợp của nhiều không gian con, hãy lấy hai phần tử nằm ở hai thành phần khác nhau, lệch nhau, rồi cộng lại. Ba: phản ví dụ phải bằng số cụ thể, và em phải kiểm tra cả hai phần tử đều thuộc W trước khi cộng, vì chấm bài sẽ nhìn đúng vào chỗ đó." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Phản ví dụ trực tiếp", title: "Cộng hai vector thuộc W mà tổng ra ngoài W (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn hai vector $x,y\in W$ (mỗi cái có ít nhất một tọa độ 0) sao cho $x+y\notin W$. Nhớ kiểm $O\in W$ và nhân số.</div>`,
            say: "Cách một, phản ví dụ trực tiếp. Em hãy dừng video và thử làm theo cách này trước. Chọn hai vector cụ thể, mỗi vector có ít nhất một tọa độ bằng không để cùng thuộc W, sao cho tổng của chúng không thuộc W. Nhớ kiểm vector O có thuộc W không, và W có đóng với phép nhân số không. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$O=(0,\dots,0)$ có tích $0$ ⇒ $O\in W$</span></div><div class="callout">Câu hỏi ① qua — chưa đủ để kết luận gì.</div>`,
            say: "Bước một, câu hỏi một của quy trình. Vector O có mọi tọa độ bằng không, nên tích các tọa độ bằng không, vậy O thuộc W. Câu hỏi này qua. Nhưng em chú ý, O thuộc W chỉ là điều kiện cần, chưa đủ để kết luận W là không gian con. Còn phải kiểm các phép toán." },
          { html: R`<div class="step"><b class="n">2</b><span>Nhân số: $x\in W\Rightarrow(\alpha x_1)\cdots(\alpha x_n)=\alpha^n\,x_1\cdots x_n=\alpha^n\cdot0=0$</span></div><div class="callout">$W$ đóng với <b>nhân số</b> — chỗ hỏng phải nằm ở phép <b>cộng</b>.</div>`,
            say: "Bước hai, kiểm phép nhân số. Nếu x thuộc W thì nhân với alpha, tích các tọa độ mới là alpha mũ n nhân tích cũ. Tích cũ bằng không nên tích mới cũng bằng không. Vậy W đóng với phép nhân số. Suy ra nếu W hỏng thì chỉ có thể hỏng ở phép cộng, và ta tập trung tìm phản ví dụ cho phép cộng." },
          { html: R`<div class="step"><b class="n">3</b><span>$x=(1,0,\dots,0)$: tích $=1\cdot0\cdots0=0\Rightarrow x\in W$</span></div><div class="step"><b class="n">4</b><span>$y=(0,1,1,\dots,1)$: tích $=0\cdot1\cdots1=0\Rightarrow y\in W$</span></div>`,
            say: "Bước ba, chọn x bằng một, không, và toàn số không. Tích bằng một nhân không nhân cho đến không, bằng không, nên x thuộc W. Bước bốn, chọn y bằng không ở tọa độ đầu, các tọa độ còn lại toàn số một. Tích bằng không nhân một nhân cho đến một, bằng không, nên y thuộc W. Hai vector này lệch nhau: x có số không ở các vị trí từ hai trở đi, còn y có số không ở vị trí một." },
          { html: R`<div class="step"><b class="n">5</b><span>$x+y=(1,1,1,\dots,1)$</span></div>$$1\cdot1\cdots1=1\neq0\ \Rightarrow\ x+y\notin W$$`,
            say: "Bước năm, cộng lại. Tổng x cộng y có tọa độ đầu là một cộng không bằng một, các tọa độ còn lại là không cộng một bằng một. Vậy x cộng y bằng một, một, cho đến một, toàn số một. Tích các tọa độ bằng một, khác không, nên x cộng y không thuộc W. Đây là phản ví dụ cần tìm." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$x,y\in W$ nhưng $x+y\notin W$ ⇒ $W$ <b>không</b> đóng với phép cộng ⇒ <b>không là không gian con</b> (với $n\ge2$).<br>Riêng $n=1$: $W=\{0\}$ là không gian con tầm thường.</div>`,
            say: "Kết luận: hai vector x, y thuộc W nhưng tổng không thuộc W, nên W không đóng với phép cộng, vậy W không phải không gian con khi n lớn hơn hoặc bằng hai. Một ghi chú để không bị mất điểm: với n bằng một, điều kiện chỉ còn x một bằng không, tập W là tập chỉ gồm số không, đó là không gian con tầm thường. Đề đã cho n lớn hơn hoặc bằng hai nên ta không bị vướng. Cách một mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hợp các siêu phẳng", title: "Nhìn W là hợp của n không gian con rồi chọn phản ví dụ (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tích $=0$ khi nào? Viết $W$ như hợp của các tập $H_i=\{x_i=0\}$, rồi dùng nhận xét “hợp không lồng nhau không là không gian con” để chọn phản ví dụ.</div>`,
            say: "Cách hai, nhìn W như hợp các siêu phẳng. Em hãy dừng video và thử làm theo cách này trước. Hãy tự hỏi: một tích bằng không khi nào. Từ đó viết W là hợp của các tập H i, mỗi H i là tập các vector có tọa độ thứ i bằng không. Sau đó dùng nhận xét về hợp không gian con để chọn ra phản ví dụ. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$x_1\cdots x_n=0\iff\exists i:\ x_i=0$</span></div>$$W=H_1\cup H_2\cup\cdots\cup H_n,\qquad H_i=\{x_i=0\}$$`,
            say: "Một tích các số bằng không khi và chỉ khi có ít nhất một thừa số bằng không. Vậy x thuộc W khi và chỉ khi tồn tại một chỉ số i để x i bằng không. Nói cách khác W là hợp của n tập H một, H hai, cho đến H n, trong đó H i là tập các vector có tọa độ thứ i bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Mỗi $H_i$ là tập nghiệm của hệ thuần nhất $x_i=0$ ⇒ <b>là</b> không gian con (Ch. II §3.6)</span></div><div class="callout">Từng $H_i$ thì “đẹp”, nhưng <b>hợp</b> của chúng thì chưa chắc.</div>`,
            say: "Mỗi H i là tập nghiệm của hệ thuần nhất chỉ có một phương trình, x i bằng không, nên mỗi H i là một không gian con, một siêu phẳng đi qua gốc. Từng mảnh thì đẹp. Nhưng hợp của các mảnh thì sao? Nhận xét ở mục một chấm hai nói rằng hợp của các không gian con không lồng nhau thường không còn là không gian con. Giống như hợp hai đường thẳng qua gốc." },
          { html: R`<div class="step"><b class="n">3</b><span>Lấy $x\in H_2\setminus H_1$: $x=(1,0,\dots,0)$ <span class="ok">(có $x_2=0$, nhưng $x_1=1\neq0$)</span></span></div><div class="step"><b class="n">4</b><span>Lấy $y\in H_1\setminus H_2$: $y=(0,1,\dots,1)$ <span class="ok">(có $y_1=0$, nhưng $y_2=1\neq0$)</span></span></div>`,
            say: "Chọn hai phần tử nằm ở hai mảnh khác nhau. Lấy x thuộc H hai nhưng không thuộc H một: x bằng một, không, và toàn không, tọa độ hai bằng không nhưng tọa độ một bằng một. Lấy y thuộc H một nhưng không thuộc H hai: y bằng không, một, một, và toàn một, tọa độ một bằng không nhưng tọa độ hai bằng một. Cả hai thuộc W vì mỗi vector nằm trong một mảnh." },
          { html: R`<div class="step"><b class="n">5</b><span>$x+y=(1,1,\dots,1)$: <b>không có tọa độ nào bằng 0</b> ⇒ không nằm trong $H_i$ nào ⇒ $\notin W$</span></div>`,
            say: "Cộng lại được vector toàn số một. Vector này không có tọa độ nào bằng không, nên không nằm trong mảnh H i nào cả, vậy nó không thuộc hợp W. Hai phần tử thuộc W mà tổng không thuộc W, W không đóng với phép cộng, nên W không là không gian con. Ta ra đúng phản ví dụ của cách một, nhưng lần này em hiểu vì sao phải chọn như vậy." },
          { html: R`<div class="callout">Cách 2 cho <b>ý tưởng</b> chọn phản ví dụ: hai phần tử ở hai mảnh khác nhau của hợp. Dùng được cho mọi tập “hợp của các siêu phẳng” — như $x_1x_2=0$ hay $x_1x_2x_3=0$.</div>`,
            say: "Giá trị của cách hai là cho em ý tưởng chọn phản ví dụ, chứ không phải chứng minh nhanh hơn. Mỗi lần gặp tập là hợp của nhiều siêu phẳng, ví dụ tích hai tọa độ bằng không, hay tích ba tọa độ bằng không, em lấy hai phần tử ở hai mảnh khác nhau rồi cộng lại. Cách này mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Thử n = 2 rồi tổng quát hóa", title: "Vẽ hai trục tọa độ, rồi kéo dài bằng các số 1 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=2$, $W=\{x_1x_2=0\}$ trông thế nào trong mặt phẳng? Chọn hai điểm trên đó có tổng ra ngoài, rồi “kéo dài” thành $n$ tọa độ.</div>`,
            say: "Cách ba, thử trường hợp nhỏ nhất. Em hãy dừng video và thử làm theo cách này trước. Với n bằng hai, tập x một nhân x hai bằng không trông thế nào trong mặt phẳng? Hãy chọn hai điểm trên đó sao cho tổng nằm ngoài, sau đó nghĩ cách thêm các tọa độ để được phản ví dụ cho n bất kỳ. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$n=2$: $x_1x_2=0\iff x_1=0$ hoặc $x_2=0$ ⇒ $W$ = <b>hai trục tọa độ</b></span></div>`,
            say: "Với n bằng hai, tích x một nhân x hai bằng không khi và chỉ khi x một bằng không hoặc x hai bằng không. Đó chính là trục tung hợp với trục hoành. Hai đường thẳng đi qua gốc, và ta biết hợp hai đường thẳng không phải là không gian con." },
          { html: R`<div class="step"><b class="n">2</b><span>$(1,0)\in W$, $(0,1)\in W$, nhưng $(1,0)+(0,1)=(1,1)$ có tích $1\neq0$ ⇒ $\notin W$</span></div>`,
            say: "Lấy điểm một, không nằm trên trục hoành, và điểm không, một nằm trên trục tung. Tổng của chúng là điểm một, một, có tích bằng một, khác không, nên không nằm trên trục nào. Vậy với n bằng hai, W không là không gian con. Phản ví dụ đã có." },
          { html: R`<div class="step"><b class="n">3</b><span>Tổng quát $n$: giữ $x=(1,0,\dots,0)$ và đổi $y=(0,1,\dots,1)$ — thêm các số 1 để tổng có <b>mọi</b> tọa độ khác 0</span></div><div class="callout">Thử $n=3$: $(1,0,0)+(0,1,1)=(1,1,1)$, tích $1$ ✔.</div>`,
            say: "Tổng quát hóa cho n bất kỳ. Ta giữ x là một và các số không. Với y, ta thêm các số một vào các tọa độ còn lại, để khi cộng lại, tổng có mọi tọa độ đều khác không. Kiểm tra với n bằng ba: một, không, không cộng không, một, một, bằng một, một, một, có tích bằng một. Đúng như mong muốn, và đây lại chính là phản ví dụ của cách một." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$W$ <b>không</b> là không gian con của $K^n$ khi $n\ge2$; $n=1$ thì $W=\{0\}$ là không gian con. Cách 3 ≈ 1 phút, và là cách <b>dễ hình dung nhất</b>.</div>`,
            say: "Kết luận như hai cách trước: W không là không gian con khi n lớn hơn hoặc bằng hai, còn n bằng một thì W là tập chỉ có số không. Cách ba cũng khoảng một phút, và là cách dễ hình dung nhất, vì em nhìn thấy hai trục tọa độ. Nhưng trong bài làm vẫn phải viết phản ví dụ cho n tổng quát, chứ không dừng ở n bằng hai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Phản ví dụ trực tiếp</td><td>Ch. III §1.2</td><td>≈ 1 phút</td><td>🏆 viết vào bài</td></tr><tr><td>2 Hợp các siêu phẳng</td><td>Ch. III §1.2</td><td>≈ 1 phút</td><td>tìm ý tưởng</td></tr><tr><td>3 Thử $n=2$</td><td>Ch. III §1.2</td><td>≈ 1 phút</td><td>phác thảo, vẽ hình</td></tr></table>`,
            say: "Bảng so sánh ba cách của ví dụ này. Cách một, phản ví dụ trực tiếp, khoảng một phút, đây là cách để viết vào bài. Cách hai, hợp các siêu phẳng, khoảng một phút, dùng để tìm ý tưởng chọn phản ví dụ. Cách ba, thử n bằng hai, khoảng một phút, dùng để phác thảo và vẽ hình. Cả ba đều dùng kiến thức chương ba, mục một chấm hai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Quy trình 3 câu hỏi: ① $O\in W$? qua. ② Là tích, <b>không</b> tuyến tính. ⇒ <b>Cách 1 ngay</b> (≈ 1 phút). Dùng Cách 3 trong nháp để tìm số, Cách 2 để hiểu vì sao.</div>`,
            say: "Cho bài này, cách tối ưu là cách một ngay. Áp quy trình ba câu hỏi: câu một, O thuộc W, qua. Câu hai, điều kiện là một tích nên không tuyến tính. Vậy đi thẳng vào phản ví dụ, mất khoảng một phút. Trong nháp em có thể dùng cách ba, thử n bằng hai, để tìm ra các số, và dùng cách hai để hiểu vì sao phản ví dụ chọn như thế." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho Dạng 2</span>Vế trái tuyến tính $=0$ ⇒ <b>là</b>: chứng minh $\alpha x+\beta y$ (hay nhận ra hệ thuần nhất / Ker / $L(\dots)$). Khác đi ⇒ <b>không</b>: $O\notin W$ trước, rồi phản ví dụ nhân $-1$, $\frac12$, hoặc cộng hai phần tử lệch nhau.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Nếu điều kiện có vế trái tuyến tính, vế phải bằng không, thì dự đoán là không gian con, và chứng minh bằng alpha x cộng beta y, hoặc nhận ra hệ thuần nhất. Nếu điều kiện khác thế, dự đoán là không phải: kiểm O trước, vì rất nhanh. Nếu O vẫn thuộc W, thì đưa phản ví dụ bằng cách nhân với trừ một, nhân với một phần hai, hoặc cộng hai phần tử lệch nhau." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>“Tích bằng 0”, “$\ge0$”, “là số nguyên”, “bậc đúng $k$” ⇒ gần như chắc <b>không</b>. “$=0$” với vế trái tuyến tính ⇒ <b>là</b>.</div>`,
            say: "Mẹo nhìn nhanh số một, đây là bảng nhận diện cô đọng. Thấy tích bằng không, lớn hơn hoặc bằng không, là số nguyên, hay bậc đúng bằng k, thì gần như chắc chắn không phải không gian con. Thấy vế trái tuyến tính bằng không thì là không gian con. Chỉ cần ba giây nhìn là em có dự đoán, rồi dành thời gian để chứng minh hoặc tìm phản ví dụ." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>• Phản ví dụ: <b>viết lại từng phép tính bằng số</b>: $x$: tích $0$ ✔; $y$: tích $0$ ✔; $x+y$: tích $1$ ✖.<br>• Với $n=2$: vẽ hai trục, cộng hai điểm trên hai trục.</div>`,
            say: "Mẹo thử lại, mười đến ba mươi giây. Với một phản ví dụ, em tính lại từng bước bằng số cụ thể: x có tích bằng không, đúng; y có tích bằng không, đúng; tổng có tích bằng một, khác không. Ba dòng này là bằng chứng, nếu thiếu một dòng giám khảo có thể không cho điểm. Có thể thử thêm với n bằng hai bằng hình vẽ hai trục tọa độ để chắc ý tưởng đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $O\in W$ chưa đủ để kết luận — tập này chứa $O$ và đóng với nhân số mà vẫn hỏng.<br>• Phản ví dụ phải <b>cụ thể bằng số</b>, kiểm cả hai phần tử thuộc $W$ trước khi cộng.<br>• Quên $n=1$.<br>• Chọn $x,y$ <b>cùng</b> có $x_1=0$ ⇒ tổng vẫn thuộc $W$: không phải phản ví dụ.</div>`,
            say: "Các bẫy hay gặp. Một: O thuộc W chưa đủ để kết luận, tập hôm nay chứa O, đóng với phép nhân số, mà vẫn không phải không gian con. Hai: phản ví dụ phải bằng số cụ thể, và phải kiểm cả hai phần tử thuộc W. Ba: quên trường hợp n bằng một. Bốn: chọn hai vector cùng có tọa độ đầu bằng không, khi đó tổng vẫn có tọa độ đầu bằng không và vẫn thuộc W, đó không phải phản ví dụ. Phải chọn hai vector lệch nhau." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$W=\{x_1x_2\cdots x_n=0\}$ <b>không</b> là không gian con của $K^n$ khi $n\ge2$.<br>Phản ví dụ: $(1,0,\dots,0)+(0,1,\dots,1)=(1,\dots,1)$. ($n=1$: $W=\{0\}$ là không gian con.)</div>`,
            say: "Tóm tắt. Đáp số của ví dụ: tập W gồm các vector có tích các tọa độ bằng không không phải là không gian con của K mũ n khi n lớn hơn hoặc bằng hai. Phản ví dụ: vector một, không, và toàn không, cộng vector không, một, và toàn một, bằng vector toàn số một, có tích bằng một. Khi n bằng một, W là tập chỉ gồm số không, và đó là không gian con." },
          { html: R`<div class="callout">🎯 Đề thi Dạng 2: ① $O\in W$? ② tuyến tính thuần nhất? ⇒ chứng minh. ③ không ⇒ <b>phản ví dụ cụ thể bằng số</b>, thử $n=2$ trước.</div>`,
            say: "Chiến lược thi cho dạng hai. Câu một: O có thuộc W không. Câu hai: điều kiện có tuyến tính thuần nhất không, nếu có thì chứng minh. Câu ba: nếu không, thì đưa phản ví dụ cụ thể bằng số, thử trường hợp n bằng hai trước. Em nên tự làm lại các ý của Bài năm, rồi các Bài một đến Bài sáu, mà không xem video. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
