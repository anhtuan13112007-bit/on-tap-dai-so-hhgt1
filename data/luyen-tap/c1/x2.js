/* Video giải bài — Chương 1, x2: Bài bổ sung 2 — hình chiếu, điểm đối xứng, khoảng cách */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/x2"] = {
    id: "g-x2", title: "Bài bổ sung 2 — Hình chiếu, điểm đối xứng và khoảng cách từ điểm đến mặt phẳng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 2</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm hình chiếu $H$ của $M(1,2,3)$ lên mặt phẳng $P: 2x-y+2z-12=0$ và điểm $M'$ đối xứng với $M$ qua $P$. Tính $d(M,P)$.</div>`,
            say: "Chào em. Đây là video của bài bổ sung hai, chương một. Cho điểm M có tọa độ một, hai, ba và mặt phẳng P có phương trình hai x trừ y cộng hai z trừ mười hai bằng không. Đề yêu cầu ba thứ: hình chiếu H của M lên P, điểm M phẩy đối xứng với M qua P, và khoảng cách từ M đến P." },
          { html: R`<div class="chips"><span class="chip c1">$M(1,2,3)$</span><span class="chip c2">$\vec n=(2,-1,2)$</span><span class="chip c3">3 đáp số: $H$, $M'$, $d$</span></div><div class="callout">Phương trình đã ở dạng $\dots=0$, không phải chuyển vế.</div>`,
            say: "Thầy gạch chân. Vector pháp tuyến đọc ngay là hai, trừ một, hai. Phương trình đã ở dạng một biểu thức bằng không, nên hằng số D bằng trừ mười hai, không phải chuyển vế gì cả. Ba đáp số H, M phẩy và d thật ra đến từ cùng một con số, ta sẽ thấy ngay sau đây." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 — ba câu trong một", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: hình chiếu, đối xứng, khoảng cách</span><span class="chip c2">Bài toán 4 — Ch. I §4.3</span></div><div class="callout">Hình chiếu vuông góc: đi từ $M$ <b>theo phương pháp tuyến</b> đến khi gặp $P$.</div>`,
            say: "Nhận diện. Đây là dạng mười một, Bài toán bốn ở chương một mục bốn chấm ba. Điểm mấu chốt: hình chiếu vuông góc của M lên mặt phẳng là điểm ta gặp khi đi từ M theo phương của vector pháp tuyến. Điểm đối xứng là đi tiếp thêm đúng một quãng như thế nữa." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đi theo pháp tuyến — 4 phút</span></div><div class="chips"><span class="chip c2">Cách 2: công thức gộp — 2 phút</span></div><div class="chips"><span class="chip c3">Cách 3: chiếu $\overrightarrow{MM_0}$ lên $\vec n$ — 3 phút</span></div>`,
            say: "Bài có ba cách. Cách một viết điểm H theo tham số t rồi thay vào phương trình, khoảng bốn phút. Cách hai dùng công thức gộp, chỉ một phép thay số cho cả ba câu, khoảng hai phút. Cách ba lấy một điểm bất kỳ trên mặt phẳng rồi chiếu vector nối lên pháp tuyến, khoảng ba phút. Ta giải trọn cả ba." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Bài toán 4, trung điểm, hình chiếu vector", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1, §4.3 — cho Cách 1</span>Đường qua $M$ vuông góc $P$ nhận $\vec n$ làm chỉ phương: $$H=M+t\vec n$$$H\in P$ cho một phương trình bậc nhất theo $t$.</div>`,
            say: "Lý thuyết cho cách một. Đường thẳng qua M và vuông góc với mặt phẳng nhận vector pháp tuyến n làm chỉ phương, theo chương một mục bốn chấm một. Vì H nằm trên đường này nên H bằng M cộng t n. Vì H cũng nằm trên mặt phẳng nên thay vào phương trình ta được một phương trình bậc nhất theo t." },
          { html: R`<div class="box def"><span class="lbl">Điểm đối xứng và khoảng cách</span>$H$ là trung điểm $MM'$: $\ M'=2H-M=M+2t\vec n$.<br>$d(M,P)=\|\overrightarrow{MH}\|=|t|\,\|\vec n\|$.</div>`,
            say: "Điểm đối xứng: H là trung điểm của đoạn M M phẩy, nên theo công thức trung điểm lớp mười, M phẩy bằng hai H trừ M. Thay H bằng M cộng t n vào thì M phẩy bằng M cộng hai t n. Khoảng cách là độ dài vector M H, mà vector này bằng t nhân n, nên độ dài bằng trị tuyệt đối t nhân độ dài n." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — Bài toán 4, cho Cách 2</span>$$k=\frac{Ax_0+By_0+Cz_0+D}{\|\vec n\|^2}$$$H=M-k\vec n$, $\ M'=M-2k\vec n$,<br>$d=|k|\,\|\vec n\|$.</div>`,
            say: "Cho cách hai. Giải phương trình theo t một lần cho trường hợp tổng quát, ta được t bằng trừ k, trong đó k là giá trị vế trái tại M chia bình phương độ dài n. Vậy H bằng M trừ k n, M phẩy bằng M trừ hai k n, còn khoảng cách bằng trị tuyệt đối k nhân độ dài n. Đây là Bài toán bốn viết gộp lại." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — cho Cách 3</span>Với $M_0\in P$ bất kỳ, hình chiếu của $\overrightarrow{MM_0}$ lên $\vec n$ chính là $\overrightarrow{MH}$: $$\overrightarrow{MH}=\frac{\langle\overrightarrow{MM_0},\vec n\rangle}{\|\vec n\|^2}\,\vec n$$</div>`,
            say: "Cho cách ba, chương một mục ba chấm năm, hình chiếu của một vector lên một phương. Lấy một điểm bất kỳ trên mặt phẳng P và gọi nó là M không. Vector từ M đến M không tách thành hai đoạn: đoạn M H song song với n, và đoạn nối H với M không. Đoạn thứ hai thuộc mặt phẳng nên vuông góc với n. Vì thế chiếu M M không lên n ta được đúng M H." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — đi theo pháp tuyến", title: "Tham số hóa H rồi thay vào P (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $H=M+t\vec n$, thay vào $P$ tìm $t$. Rồi tính $H$, $M'$, $d$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Viết tọa độ H theo t, thay vào phương trình mặt phẳng, tìm t. Từ đó tính H, rồi M phẩy, rồi khoảng cách.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n=(2,-1,2)$</span></div><div class="step"><b class="n">2</b><span>$H=(1+2t,\ 2-t,\ 3+2t)$</span></div>`,
            say: "Bước một: vector pháp tuyến là hai, trừ một, hai. Bước hai: H bằng M cộng t n. Thành phần thứ nhất là một cộng hai t. Thành phần thứ hai là hai trừ t, vì thành phần của n bằng trừ một. Thành phần thứ ba là ba cộng hai t." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay $H$ vào $P$:</span></div>$$2(1+2t)-(2-t)+2(3+2t)-12=0$$`,
            say: "Bước ba: H phải thỏa phương trình của P. Thay vào: hai nhân một cộng hai t, trừ đi hai trừ t, cộng hai nhân ba cộng hai t, trừ mười hai, bằng không. Em chú ý dấu trừ trước ngoặc hai trừ t, khi mở ngoặc thì cả hai số hạng đều đổi dấu." },
          { html: R`$$2+4t-2+t+6+4t-12=0$$$$9t-6=0\ \Rightarrow\ t=\frac23$$`,
            say: "Mở ngoặc: hai cộng bốn t, trừ hai cộng t, cộng sáu cộng bốn t, trừ mười hai. Gom các số hạng chứa t: bốn cộng một cộng bốn bằng chín t. Gom số tự do: hai trừ hai cộng sáu trừ mười hai bằng trừ sáu. Vậy chín t trừ sáu bằng không, t bằng hai phần ba." },
          { html: R`<div class="step"><b class="n">4</b><span>$H=\left(1+\frac43,\ 2-\frac23,\ 3+\frac43\right)$</span></div>$$H=\left(\frac73,\ \frac43,\ \frac{13}3\right)$$`,
            say: "Bước bốn: thay t bằng hai phần ba. Một cộng bốn phần ba bằng bảy phần ba. Hai trừ hai phần ba bằng bốn phần ba. Ba cộng bốn phần ba bằng mười ba phần ba. Vậy H bằng bảy phần ba, bốn phần ba, mười ba phần ba." },
          { html: R`<div class="step"><b class="n">5</b><span>$M'=2H-M$</span></div>$$M'=\left(\frac{14}3-1,\ \frac83-2,\ \frac{26}3-3\right)$$$$M'=\left(\frac{11}3,\ \frac23,\ \frac{17}3\right)$$`,
            say: "Bước năm: điểm đối xứng bằng hai H trừ M. Hai H là mười bốn phần ba, tám phần ba, hai mươi sáu phần ba. Trừ lần lượt một, hai, ba, tức ba phần ba, sáu phần ba, chín phần ba. Được mười một phần ba, hai phần ba, mười bảy phần ba." },
          { html: R`<div class="step"><b class="n">6</b><span>$d=|t|\,\|\vec n\|$, với $\|\vec n\|=\sqrt{4+1+4}=3$</span></div>$$d=\frac23\cdot3=2$$<div class="callout">Đáp số đủ ba câu. Cách 1 ≈ 4 phút.</div>`,
            say: "Bước sáu: khoảng cách. Độ dài pháp tuyến bằng căn của bốn cộng một cộng bốn, bằng ba. Khoảng cách bằng trị tuyệt đối của hai phần ba nhân ba, bằng hai. Ta đã có đủ ba đáp số, và cách này không cần nhớ công thức nào ngoài việc hình chiếu nằm dọc theo pháp tuyến." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — công thức gộp", title: "Một phép thay số cho cả ba câu (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $k=\dfrac{f(M)}{\|\vec n\|^2}$ với $f=2x-y+2z-12$, rồi suy ra $H$, $M'$, $d$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Gọi f là vế trái của phương trình mặt phẳng. Tính k bằng f tại M chia bình phương độ dài pháp tuyến, rồi suy ra ba đáp số chỉ bằng phép cộng vector.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$f(M)=2\cdot1-2+2\cdot3-12=-6$</span></div><div class="step"><b class="n">2</b><span>$\|\vec n\|^2=9$, nên $k=\dfrac{-6}{9}=-\dfrac23$</span></div>`,
            say: "Bước một: thay M vào vế trái. Hai nhân một bằng hai, trừ hai, cộng hai nhân ba bằng sáu, trừ mười hai. Được trừ sáu. Bước hai: bình phương độ dài pháp tuyến bằng chín, nên k bằng trừ sáu phần chín, rút gọn thành trừ hai phần ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$H=M-k\vec n=M+\frac23(2,-1,2)$</span></div>$$H=\left(\frac73,\ \frac43,\ \frac{13}3\right)$$`,
            say: "Bước ba: hình chiếu H bằng M trừ k nhân n. Trừ k bằng cộng hai phần ba, nên H bằng M cộng hai phần ba nhân vector hai, trừ một, hai. Cộng từng thành phần, được bảy phần ba, bốn phần ba, mười ba phần ba, đúng như cách một." },
          { html: R`<div class="step"><b class="n">4</b><span>$M'=M-2k\vec n=M+\frac43(2,-1,2)$</span></div>$$M'=\left(\frac{11}3,\ \frac23,\ \frac{17}3\right)$$<div class="step"><b class="n">5</b><span>$d=|k|\,\|\vec n\|=\frac23\cdot3=2$</span></div>`,
            say: "Bước bốn: điểm đối xứng bằng M trừ hai k n, tức M cộng bốn phần ba nhân n, được mười một phần ba, hai phần ba, mười bảy phần ba. Bước năm: khoảng cách bằng trị tuyệt đối k nhân độ dài n, hai phần ba nhân ba bằng hai. Cả ba đáp số chỉ cần một con số k." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — chiếu vector lên pháp tuyến", title: "Chọn điểm M0 trên P (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn $M_0\in P$, lập $\overrightarrow{MM_0}$, chiếu lên $\vec n$ để có $\overrightarrow{MH}$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Tìm một điểm M không thật đơn giản trên mặt phẳng, lập vector từ M đến M không, rồi chiếu nó lên pháp tuyến. Kết quả chính là vector M H.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Cho $y=z=0$: $2x=12$, nên $M_0(6,0,0)$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{MM_0}=(5,-2,-3)$</span></div>`,
            say: "Bước một: cho y bằng không và z bằng không, phương trình còn hai x bằng mười hai, x bằng sáu. Vậy M không là sáu, không, không. Bước hai: vector M M không bằng M không trừ M, là sáu trừ một bằng năm, không trừ hai bằng trừ hai, không trừ ba bằng trừ ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$\langle\overrightarrow{MM_0},\vec n\rangle=10+2-6=6$</span></div>$$\overrightarrow{MH}=\frac69(2,-1,2)=\left(\frac43,-\frac23,\frac43\right)$$`,
            say: "Bước ba: tích vô hướng với n. Năm nhân hai bằng mười, trừ hai nhân trừ một bằng hai, trừ ba nhân hai bằng trừ sáu. Tổng bằng sáu. Chia cho bình phương độ dài n là chín, rồi nhân với n. Vector M H bằng bốn phần ba, trừ hai phần ba, bốn phần ba." },
          { html: R`<div class="step"><b class="n">4</b><span>$H=M+\overrightarrow{MH}$, $\ M'=M+2\overrightarrow{MH}$</span></div>$$d=\|\overrightarrow{MH}\|=\sqrt{\frac{16+4+16}9}=2$$<div class="callout">$H$, $M'$ trùng hai cách trên ✔</div>`,
            say: "Bước bốn: H bằng M cộng M H, được bảy phần ba, bốn phần ba, mười ba phần ba. M phẩy bằng M cộng hai lần M H, được mười một phần ba, hai phần ba, mười bảy phần ba. Khoảng cách là độ dài M H: căn của mười sáu cộng bốn cộng mười sáu chia chín, bằng căn bốn, bằng hai. Không cần giải phương trình theo t." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Tham số $t$</td><td>Ch. I §4.1, §4.3</td><td>≈ 4 phút</td><td>🏆 trình bày</td></tr><tr><td>2 Gộp $k$</td><td>Ch. I §4.3</td><td>≈ 2 phút</td><td>🏆 nhẩm, thử</td></tr><tr><td>3 Chiếu</td><td>Ch. I §3.5</td><td>≈ 3 phút</td><td>đã có sẵn $M_0$</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng tham số t, khoảng bốn phút, tự giải thích được từng dòng nên rất hợp để viết vào bài. Cách hai công thức gộp, khoảng hai phút, nhanh nhất, hợp để nhẩm và thử lại. Cách ba chiếu vector, khoảng ba phút, hợp khi đề đã cho sẵn một điểm của mặt phẳng." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Viết theo <b>Cách 1</b>, nhẩm theo <b>Cách 2</b>. Có $t$ là có cả ba: $H=M+t\vec n$, $M'=M+2t\vec n$, $d=|t|\,\|\vec n\|$.</div>`,
            say: "Cho bài này, em trình bày theo cách một vì người chấm đọc là hiểu, không cần nhớ công thức nào, và nhẩm kiểm tra theo cách hai. Hãy nhớ một câu: có t là có cả ba đáp số. H bằng M cộng t n, M phẩy bằng M cộng hai t n, khoảng cách bằng trị tuyệt đối t nhân độ dài n." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử $H\in P$</span>$$\frac{14-4+26}3-12=0\ \text{✔}$$</div>`,
            say: "Phép thử thứ nhất, mười giây. Thay H vào vế trái: hai nhân bảy phần ba, trừ bốn phần ba, cộng hai nhân mười ba phần ba, trừ mười hai. Gộp tử số: mười bốn trừ bốn cộng hai mươi sáu bằng ba mươi sáu, chia ba được mười hai, trừ mười hai bằng không. H đúng là nằm trên mặt phẳng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử $M'$</span>$M$ cho vế trái bằng $-6$, nên $M'$ phải cho số <b>đối</b>:$$\frac{22-2+34}3-12=6\ \text{✔}$$</div>`,
            say: "Phép thử thứ hai, rất hay cho điểm đối xứng. M cho vế trái bằng trừ sáu. M phẩy nằm ở phía bên kia, cách đều mặt phẳng, nên phải cho giá trị đối là cộng sáu. Tính: hai mươi hai trừ hai cộng ba mươi tư bằng năm mươi tư, chia ba được mười tám, trừ mười hai bằng sáu. Đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy dấu của $t$</span>Giáo trình trang 24 in <b>thiếu dấu trừ</b> ở công thức của $t$. Đúng là $$t=-\frac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}$$Tự thay $H$ vào phương trình thì không sợ sai.</div>`,
            say: "Bẫy đáng nhớ nhất. Ở trang hai mươi bốn, giáo trình in công thức của t thiếu dấu trừ phía trước phân số. Công thức đúng có dấu trừ. Nếu em chép theo bản in, em sẽ ra t bằng trừ hai phần ba và đi ngược hướng, điểm thu được không nằm trên mặt phẳng. Cách an toàn là tự thay H vào phương trình như cách một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khác</span>• Dấu của thành phần $-1$ trong $\vec n$.<br>• Lấy $M'=M+t\vec n$ (thiếu hệ số $2$).<br>• Chia cho $\|\vec n\|^2$ khi tính $d$.</div><div class="callout">Bộ $(2,1,2)$, $(1,2,2)$ cho $\|\vec n\|=3$, hay gặp để căn đẹp.</div>`,
            say: "Các bẫy khác. Một: quên rằng thành phần thứ hai của n là trừ một. Hai: viết M phẩy bằng M cộng t n, thiếu hệ số hai, khi đó chỉ được H. Ba: chia cho bình phương độ dài khi tính khoảng cách. Một mẹo nhỏ: đề thi hay chọn bộ hệ số như hai, một, hai hoặc một, hai, hai để độ dài pháp tuyến bằng đúng ba, căn đẹp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$H=\left(\frac73,\ \frac43,\ \frac{13}3\right)$$$$M'=\left(\frac{11}3,\ \frac23,\ \frac{17}3\right)$$$$d(M,P)=2$$</div>`,
            say: "Tóm tắt đáp số. Hình chiếu H bằng bảy phần ba, bốn phần ba, mười ba phần ba. Điểm đối xứng M phẩy bằng mười một phần ba, hai phần ba, mười bảy phần ba. Khoảng cách từ M đến mặt phẳng P bằng hai. Cả ba cách đều cho đúng bộ đáp số này." },
          { html: R`<div class="callout">🎯 Đề thi: $H=M+t\vec n$, thay vào $P$ tìm $t$; rồi $M'=M+2t\vec n$, $d=|t|\,\|\vec n\|$. Thử: vế trái tại $M'$ đối với tại $M$.</div>`,
            say: "Chiến lược thi: đặt H bằng M cộng t n, thay vào mặt phẳng tìm t, rồi điểm đối xứng là M cộng hai t n, khoảng cách là trị tuyệt đối t nhân độ dài n. Thử lại bằng cách thay M phẩy vào vế trái, phải được số đối với giá trị tại M. Em hãy tự làm lại bài này với một điểm M khác để quen tay." }
        ]}
      ]}
    ]
  };
})();
