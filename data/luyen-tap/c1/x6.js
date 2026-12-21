/* Video giải bài — Chương 1, x6: Bổ sung (tứ diện: cạnh đối vuông góc, khoảng cách hai cạnh đối, thể tích) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/x6"] = {
    id: "g-x6", title: "Bài bổ sung 6 — Tứ diện có cạnh đối vuông góc: khoảng cách và thể tích", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 6</h3><div class="box q"><span class="lbl">Đề bài</span>Cho tứ diện $A(1,1,0)$, $B(0,1,1)$, $C(1,0,1)$, $D(0,0,0)$.<br>a) Chứng minh $AB\perp CD$.<br>b) Tính khoảng cách giữa hai đường thẳng $AB$ và $CD$.<br>c) Tính thể tích tứ diện.</div>`,
            say: "Chào em. Đây là video của bài bổ sung sáu, chương một. Cho tứ diện ABCD với A một, một, không; B không, một, một; C một, không, một; D là gốc tọa độ. Ý a, chứng minh AB vuông góc CD. Ý b, tính khoảng cách giữa hai đường thẳng AB và CD. Ý c, tính thể tích tứ diện." },
          { html: R`<div class="chips"><span class="chip c1">tọa độ chỉ gồm $0$ và $1$</span><span class="chip c2">$AB,CD$: hai cạnh đối</span></div><div class="callout">Ba ý dùng chung $\overrightarrow{AB}$ và $\overrightarrow{CD}$ — tính một lần.</div>`,
            say: "Thầy gạch chân dữ kiện. Mọi tọa độ chỉ gồm số không và số một, đây là tín hiệu của hình lập phương. AB và CD là hai cạnh đối của tứ diện, chúng không có đỉnh chung. Cả ba ý đều dùng hai vector AB và CD, nên tính một lần rồi dùng lại." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Vuông góc, khoảng cách, thể tích", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 12: khoảng cách hai đường chéo nhau</span><span class="chip c2">Dạng 5: tích hỗn hợp, thể tích</span></div>`,
            say: "Nhận diện. Bài này phối hợp dạng mười hai, khoảng cách giữa hai đường thẳng, với dạng năm, tích hỗn hợp và thể tích. Ý a chỉ là tích vô hướng. Ý b dùng công thức khoảng cách hai đường chéo nhau. Ý c dùng tích hỗn hợp chia sáu." },
          { html: R`<div class="chips"><span class="chip c1">a) tích vô hướng · tứ diện đều</span></div><div class="chips"><span class="chip c2">b) hộp ÷ đáy · trung điểm · hai mặt song song</span></div><div class="chips"><span class="chip c3">c) tích hỗn hợp · công thức $\sin$ · hình lập phương</span></div>`,
            say: "Số cách làm: ý a có hai cách, tích vô hướng và lập luận tứ diện đều. Ý b có ba cách: thể tích hộp chia diện tích đáy, đoạn nối trung điểm, và hai mặt phẳng song song. Ý c có ba cách: tích hỗn hợp, công thức có sin, và cắt từ hình lập phương." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Công cụ của bài", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5, §3.4</span>$\vec u\perp\vec v\iff\langle\vec u,\vec v\rangle=0$.<br>$\|\overrightarrow{AB}\|=\sqrt{x^2+y^2+z^2}$ (tọa độ của $\overrightarrow{AB}$).<br>Tứ diện đều: $6$ cạnh bằng nhau ⇒ cạnh đối vuông góc.</div>`,
            say: "Lý thuyết cho ý a. Chương một mục ba chấm năm: hai vector vuông góc khi và chỉ khi tích vô hướng bằng không. Mục ba chấm bốn cho độ dài đoạn thẳng. Kiến thức lớp mười một: tứ diện đều, tức sáu cạnh bằng nhau, thì hai cạnh đối luôn vuông góc." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §4.3 Bài toán 6</span>$$d=\frac{|(\overrightarrow{AB},\overrightarrow{CD},\overrightarrow{AC})|}{\|\overrightarrow{AB}\times\overrightarrow{CD}\|}$$= thể tích hộp chia diện tích đáy.</div>`,
            say: "Lý thuyết cho ý b cách một. Bài toán sáu ở mục bốn chấm ba: khoảng cách hai đường chéo nhau bằng trị tuyệt đối tích hỗn hợp chia độ dài tích hữu hướng. Ba vector là hai vector chỉ phương AB, CD và một vector nối AC. Đó là thể tích hộp chia diện tích đáy." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 Bài toán 7 · §4.2</span>Đoạn nối $I\in AB$, $J\in CD$ vuông góc cả hai đường ⇒ đó là đoạn vuông góc chung, $d=IJ$.<br>Hai đường nằm trên hai mặt song song ⇒ $d$ = khoảng cách hai mặt.</div>`,
            say: "Cho cách hai và ba của ý b. Bài toán bảy: nếu đoạn IJ, với I trên AB và J trên CD, vuông góc với cả hai đường thì đó là đoạn vuông góc chung và khoảng cách bằng IJ. Còn nếu hai đường chéo nhau nằm trên hai mặt phẳng song song thì khoảng cách giữa chúng bằng khoảng cách hai mặt đó." },
          { html: R`<div class="box def"><span class="lbl">Thể tích · Ch. I §3.6, §3.7</span>$$V=\tfrac16|(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})|$$$$V=\tfrac16\,AB\cdot CD\cdot d\cdot\sin\varphi$$$\varphi$ là góc giữa $AB$ và $CD$.</div>`,
            say: "Cho ý c. Công thức thứ nhất là một phần sáu trị tuyệt đối tích hỗn hợp ba cạnh chung đỉnh A. Công thức thứ hai dành cho cặp cạnh đối: một phần sáu nhân AB, nhân CD, nhân khoảng cách d, nhân sin góc giữa hai đường. Lát nữa thầy sẽ giải thích vì sao đúng." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: tích vô hướng", title: "Nhanh nhất (≈ 30 giây)", scenes: [
        { title: "Tính AB, CD, tích vô hướng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý a, Cách 1</span>Tính $\overrightarrow{AB}$, $\overrightarrow{CD}$ rồi tích vô hướng.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Lập hai vector AB và CD bằng tọa độ ngọn trừ tọa độ gốc, rồi tính tích vô hướng. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=B-A=(-1,0,1)$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{CD}=D-C=(-1,0,-1)$</span></div>`,
            say: "Bước một, AB bằng không trừ một, một trừ một, một trừ không, là trừ một, không, một. Bước hai, CD bằng không trừ một, không trừ không, không trừ một, là trừ một, không, trừ một. Nhớ: ngọn trừ gốc. Ngược thứ tự là sai dấu." },
          { html: R`<div class="step"><b class="n">3</b><span>Tích vô hướng:</span></div>$$\langle\overrightarrow{AB},\overrightarrow{CD}\rangle=1+0-1=0$$<div class="box sum">⇒ $AB\perp CD$.</div>`,
            say: "Bước ba, tích vô hướng bằng trừ một nhân trừ một, cộng không nhân không, cộng một nhân trừ một, tức một cộng không trừ một, bằng không. Vậy AB vuông góc với CD. Xong ý a trong ba mươi giây." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: tứ diện đều", title: "Sáu cạnh bằng nhau (≈ 2 phút)", scenes: [
        { title: "Tính sáu cạnh", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý a, Cách 2</span>Tính độ dài cả sáu cạnh, rút ra kết luận.</div>`,
            say: "Ý a, cách hai. Em hãy dừng video và thử làm theo cách này trước. Tính độ dài cả sáu cạnh của tứ diện xem chúng có gì đặc biệt. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Mỗi vector cạnh có hai tọa độ $\pm1$, một tọa độ $0$:</span></div>$$AB=AC=AD=\sqrt2$$$$BC=BD=CD=\sqrt2$$`,
            say: "Bước một. AB là trừ một, không, một; AC là không, trừ một, một; AD là trừ một, trừ một, không; BC là một, trừ một, không; BD là không, trừ một, trừ một; CD là trừ một, không, trừ một. Mỗi vector có hai thành phần cộng trừ một, nên cả sáu cạnh đều dài căn hai. Đây là điểm đặc biệt của bài: mọi cạnh bằng nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>⇒ $ABCD$ là tứ diện đều ⇒ hai cạnh đối vuông góc ⇒ $AB\perp CD$.</span></div>`,
            say: "Bước hai. Sáu cạnh bằng nhau nên ABCD là tứ diện đều. Theo tính chất đã học ở lớp mười một, trong tứ diện đều hai cạnh đối vuông góc, nên AB vuông góc CD. Khi viết bài nên nêu rõ tính chất này." },
          { html: R`<div class="step"><b class="n">3</b><span>Chứng minh ngắn: $\overrightarrow{CD}=\overrightarrow{AD}-\overrightarrow{AC}$</span></div>$$\langle\overrightarrow{AB},\overrightarrow{AD}\rangle-\langle\overrightarrow{AB},\overrightarrow{AC}\rangle=1-1=0$$`,
            say: "Nếu muốn tự chứng minh: CD bằng AD trừ AC. Nhân vô hướng AB với hiệu này được AB nhân AD trừ AB nhân AC. Tính tọa độ: cả hai tích đều bằng một, vì hai cạnh bằng căn hai tạo góc sáu mươi độ. Một trừ một bằng không, đúng." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: thể tích hộp ÷ đáy", title: "Cách trình bày chuẩn (≈ 2 phút)", scenes: [
        { title: "Áp dụng Bài toán 6", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 1</span>Tính $\overrightarrow{AB}\times\overrightarrow{CD}$, $\overrightarrow{AC}$, rồi chia.</div>`,
            say: "Ý b, cách một, cách trình bày chuẩn khi thi. Em hãy dừng video và thử làm theo cách này trước. Tính tích hữu hướng của AB và CD, chọn vector nối AC, tính tích hỗn hợp rồi chia cho độ dài tích hữu hướng.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}\times\overrightarrow{CD}$ với $(-1,0,1)$, $(-1,0,-1)$:</span></div>$$=(0,\ -2,\ 0)$$`,
            say: "Bước một, tích hữu hướng. Thành phần một: không nhân trừ một, trừ một nhân không, bằng không. Thành phần hai: một nhân trừ một, trừ trừ một nhân trừ một, bằng trừ một trừ một là trừ hai. Thành phần ba: trừ một nhân không, trừ không nhân trừ một, bằng không. Kết quả không, trừ hai, không." },
          { html: R`<div class="step"><b class="n">2</b><span>$\overrightarrow{AB}\times\overrightarrow{CD}\ne\vec O$ ⇒ hai đường không song song; độ dài $=2$.</span></div>`,
            say: "Bước hai. Tích hữu hướng khác vector không, nên AB và CD không song song. Độ dài của không, trừ hai, không bằng hai. Đây là diện tích hình bình hành đáy, sẽ đứng dưới mẫu. Vector này cũng vuông góc cả hai đường." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{AC}=(0,-1,1)$</span></div><div class="step"><b class="n">4</b><span>$\langle(0,-2,0),(0,-1,1)\rangle=2$</span></div>`,
            say: "Bước ba, chọn vector nối từ A trên đường AB đến C trên đường CD: AC bằng không, trừ một, một. Bước bốn, tích hỗn hợp bằng không nhân không, cộng trừ hai nhân trừ một, cộng không nhân một, bằng hai. Khác không nên hai đường chéo nhau." },
          { html: R`<div class="step"><b class="n">5</b><span>$d=\dfrac{|2|}{2}=1$</span></div><div class="box sum"><span class="lbl">Đáp số b</span>$d(AB,CD)=1$</div>`,
            say: "Bước năm, khoảng cách bằng trị tuyệt đối của hai chia hai, bằng một. Vậy khoảng cách giữa hai đường thẳng AB và CD bằng một. Đây là đáp số ý b. Ta sẽ kiểm lại bằng hai cách khác." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: đoạn nối trung điểm", title: "Đoạn vuông góc chung (≈ 1 phút)", scenes: [
        { title: "Trung điểm I, J", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 2</span>Lấy trung điểm $I$ của $AB$, $J$ của $CD$; xét $\overrightarrow{IJ}$.</div>`,
            say: "Ý b, cách hai. Em hãy dừng video và thử làm theo cách này trước. Lấy trung điểm I của AB và trung điểm J của CD, rồi kiểm tra xem IJ có vuông góc với cả hai đường không.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$I\left(\frac12,1,\frac12\right)$</span></div><div class="step"><b class="n">2</b><span>$J\left(\frac12,0,\frac12\right)$</span></div><div class="step"><b class="n">3</b><span>$\overrightarrow{IJ}=(0,-1,0)$</span></div>`,
            say: "Trung điểm I của AB là trung bình cộng tọa độ A và B: một phần hai, một, một phần hai. Trung điểm J của CD: một phần hai, không, một phần hai. Vector IJ bằng J trừ I, là không, trừ một, không." },
          { html: R`<div class="step"><b class="n">4</b><span>$\langle\overrightarrow{IJ},\overrightarrow{AB}\rangle=0$, $\langle\overrightarrow{IJ},\overrightarrow{CD}\rangle=0$</span></div>`,
            say: "Kiểm vuông góc. IJ nhân AB: không nhân trừ một, cộng trừ một nhân không, cộng không nhân một, bằng không. IJ nhân CD cũng bằng không vì cả hai thành phần giữa của AB và CD đều bằng không. Vậy IJ vuông góc cả hai đường." },
          { html: R`<div class="step"><b class="n">5</b><span>⇒ $IJ$ là đoạn vuông góc chung: $d=IJ=1$ ✔</span></div>`,
            say: "I nằm trên AB, J nằm trên CD, đoạn IJ vuông góc cả hai, nên IJ là đoạn vuông góc chung. Khoảng cách bằng độ dài IJ, bằng một. Cách này còn cho luôn đường vuông góc chung, nhưng chỉ dùng được vì tứ diện đối xứng; bài khác phải giải hệ theo Bài toán bảy." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: hai mặt phẳng song song", title: "Đọc y = 1 và y = 0 (≈ 10 giây)", scenes: [
        { title: "Nhìn tọa độ y", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 3</span>Nhìn tọa độ $y$ của $A,B$ và của $C,D$.</div>`,
            say: "Ý b, cách ba. Em hãy dừng video và thử làm theo cách này trước. Nhìn riêng tọa độ y của bốn điểm xem có gì đặc biệt. Đây là cách nhanh nhất để kiểm lại đáp số ý b.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$A,B$: $y=1$ ⇒ $AB$ nằm trên mặt $y=1$.</span></div><div class="step"><b class="n">2</b><span>$C,D$: $y=0$ ⇒ $CD$ nằm trên mặt $y=0$.</span></div>`,
            say: "A và B đều có y bằng một, nên cả đường thẳng AB nằm trên mặt phẳng y bằng một. C và D đều có y bằng không, nên đường CD nằm trên mặt y bằng không. Hai mặt này song song với nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>$AB$, $CD$ không song song ⇒ chéo nhau; $d=1-0=1$ ✔</span></div>`,
            say: "Hai đường AB và CD không song song vì vector chỉ phương khác nhau, nên chúng chéo nhau. Khoảng cách giữa chúng bằng khoảng cách hai mặt phẳng song song chứa chúng, là một trừ không, bằng một. Đúng bằng hai cách trước, và chỉ mất mười giây. Nhớ kiểm hai đường không song song trước khi kết luận." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1: tích hỗn hợp", title: "Định thức cấp 3 (≈ 2 phút)", scenes: [
        { title: "Ba cạnh chung đỉnh A", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý c, Cách 1</span>Tính $V=\tfrac16|(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})|$.</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này trước. Lập ba vector chung đỉnh A, tính định thức cấp ba, lấy trị tuyệt đối rồi chia sáu. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AD}=(-1,-1,0)$</span></div><div class="step"><b class="n">2</b><span>Ba dòng $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$:</span></div>$$\Delta=\begin{vmatrix}-1&0&1\\0&-1&1\\-1&-1&0\end{vmatrix}$$`,
            say: "Bước một, AD bằng tọa độ D trừ A, là trừ một, trừ một, không. Bước hai, lập định thức với ba dòng AB trừ một, không, một; AC không, trừ một, một; AD trừ một, trừ một, không." },
          { html: R`<div class="step"><b class="n">3</b><span>Khai triển dòng 1:</span></div>$$\Delta=-1(0+1)-0+1(0-1)$$$$\Delta=-2$$`,
            say: "Bước ba, khai triển theo dòng một. Số hạng đầu: trừ một nhân, trong ngoặc trừ một nhân không trừ một nhân trừ một, bằng một, được trừ một. Số hạng giữa bằng không. Số hạng cuối: một nhân, không nhân trừ một trừ trừ một nhân trừ một, bằng trừ một. Tổng là trừ hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$V=\dfrac{|-2|}6=\dfrac13$</span></div><div class="box sum"><span class="lbl">Đáp số c</span>$V_{ABCD}=\dfrac13$</div>`,
            say: "Bước bốn, thể tích bằng hai phần sáu, rút gọn thành một phần ba. Định thức âm chỉ cho biết hệ AB, AC, AD là hệ nghịch, thể tích luôn lấy trị tuyệt đối. Đây là đáp số ý c." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 2 ================= */
      { sec: "Ý c) — Cách 2: công thức cạnh đối", title: "Dùng lại a) và b) (≈ 30 giây)", scenes: [
        { title: "V = 1/6 · AB · CD · d · sin", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý c, Cách 2</span>Dùng $AB$, $CD$, $d$ từ a), b) để tính $V$.</div>`,
            say: "Ý c, cách hai, cách nên chọn khi đã làm xong a và b. Em hãy dừng video và thử làm theo cách này trước. Dùng độ dài hai cạnh đối, khoảng cách d và góc giữa hai đường.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$AB=CD=\sqrt2$, $d=1$, $\varphi=90^\circ$ (từ a) ⇒ $\sin\varphi=1$</span></div>$$V=\tfrac16\cdot\sqrt2\cdot\sqrt2\cdot1\cdot1=\tfrac13$$`,
            say: "Bước một. AB bằng CD bằng căn hai, khoảng cách d bằng một theo ý b, và góc giữa hai đường bằng chín mươi độ theo ý a nên sin bằng một. Thể tích bằng một phần sáu nhân căn hai nhân căn hai nhân một, bằng một phần ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Vì sao đúng:</span></div>$$|(\overrightarrow{AB},\overrightarrow{CD},\overrightarrow{AC})|=\|\overrightarrow{AB}\times\overrightarrow{CD}\|\cdot d$$`,
            say: "Vì sao công thức đúng. Từ Bài toán sáu, trị tuyệt đối tích hỗn hợp AB, CD, AC bằng độ dài tích hữu hướng của AB và CD, rồi nhân d. Độ dài tích hữu hướng này lại bằng AB nhân CD nhân sin góc. Mà tích hỗn hợp này có trị tuyệt đối đúng bằng của AB, AC, AD vì CD bằng AD trừ AC, nên chia sáu được thể tích." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 3 ================= */
      { sec: "Ý c) — Cách 3: cắt từ hình lập phương", title: "Nhìn hình (≈ 1 phút)", scenes: [
        { title: "Lập phương bỏ bốn góc", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý c, Cách 3</span>Đặt bốn điểm vào hình lập phương cạnh $1$. Còn lại những gì quanh tứ diện?</div>`,
            say: "Ý c, cách ba. Em hãy dừng video và thử làm theo cách này trước. Đặt bốn đỉnh A, B, C, D vào hình lập phương cạnh một và tưởng tượng xem khi cắt tứ diện ra thì còn lại những mảnh nào.", wait: 60 },
          { html: R`<svg viewBox="0 0 230 206" style="display:block;margin:0 auto 34px;width:100%;max-width:220px" fill="none" stroke="currentColor"><path d="M40 190H140L190 150V50H90L40 90ZM140 90V190M140 90H40M140 90L190 50"/><path d="M90 150L40 190M90 150H190M90 150V50" stroke-dasharray="4 4"/><path d="M140 190L190 50L40 90ZM90 150L140 190M90 150L190 50M90 150L40 90" stroke-width="3"/><g fill="currentColor" stroke="none"><text x="148" y="201">A</text><text x="196" y="48">B</text><text x="24" y="88">C</text><text x="60" y="153">D</text></g></svg>`,
            say: "Hình vẽ lập phương đơn vị, nét đậm là tứ diện. A một, một, không là đỉnh phía trước bên phải ở đáy dưới. B không, một, một ở trên, phía sau bên phải. C một, không, một ở trên, phía trước bên trái. D là gốc, nằm khuất phía sau. Sáu cạnh tứ diện là sáu đường chéo của sáu mặt." },
          { html: R`<table class="mini"><tr><td><b>Loại đỉnh</b></td><td><b>Tọa độ</b></td></tr><tr><td>của tứ diện</td><td>$(1,1,0)$, $(0,1,1)$<br>$(1,0,1)$, $(0,0,0)$</td></tr><tr><td>bị cắt</td><td>$(1,0,0)$, $(0,1,0)$<br>$(0,0,1)$, $(1,1,1)$</td></tr></table>`,
            say: "Hình lập phương có tám đỉnh. Bốn đỉnh thuộc tứ diện là bốn đỉnh đã cho, có số tọa độ bằng một là số chẵn. Bốn đỉnh còn lại là một, không, không; không, một, không; không, không, một; và một, một, một. Mỗi đỉnh này là đỉnh của một góc bị cắt đi." },
          { html: R`<div class="step"><b class="n">1</b><span>Mỗi góc: tứ diện vuông, ba cạnh $1$: $V_{\text{góc}}=\dfrac16$</span></div><div class="step"><b class="n">2</b><span>$V=1-4\cdot\dfrac16=\dfrac13$ ✔</span></div>`,
            say: "Mỗi góc bị cắt là một tứ diện có ba cạnh vuông góc đôi một, mỗi cạnh dài một, thể tích một phần sáu. Lấy thể tích lập phương bằng một trừ bốn nhân một phần sáu, được một trừ bốn phần sáu, bằng một phần ba. Đúng như cách một và cách hai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý · cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>a1 vô hướng 🏆</td><td>Ch. I §3.5</td><td>≈ 30 giây</td></tr><tr><td>a2 đều</td><td>Ch. I §3.4</td><td>≈ 2 phút</td></tr><tr><td>b1 hộp ÷ đáy 🏆</td><td>Ch. I §3.6, §3.7</td><td>≈ 2 phút</td></tr><tr><td>b2 trung điểm</td><td>Ch. I §4.3</td><td>≈ 1 phút</td></tr><tr><td>b3 mặt song song</td><td>Ch. I §4.2, §4.3</td><td>≈ 10 giây</td></tr></table>`,
            say: "Bảng cho ý a và b. Ý a cách một, tích vô hướng, ba mươi giây, nên chọn. Cách hai tứ diện đều hai phút. Ý b cách một, hộp chia đáy, hai phút, là cách trình bày chuẩn. Cách hai trung điểm một phút. Cách ba hai mặt song song chỉ mười giây, dùng để kiểm tra." },
          { html: R`<table class="mini"><tr><td><b>Ý c</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>c1 hỗn hợp</td><td>Ch. I §3.7</td><td>≈ 2 phút</td></tr><tr><td>c2 công thức sin 🏆</td><td>Ch. I §3.6, §3.7</td><td>≈ 30 giây</td></tr><tr><td>c3 lập phương</td><td>Ch. I §2.2</td><td>≈ 1 phút</td></tr></table>`,
            say: "Bảng cho ý c. Tích hỗn hợp khoảng hai phút, làm độc lập được. Công thức có sin ba mươi giây nếu đã có a và b, nên chọn. Cắt từ hình lập phương khoảng một phút, đẹp, chỉ dùng khi điểm nằm ở đỉnh lập phương." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 1</b>. b) <b>Cách 1</b>, kiểm bằng <b>Cách 3</b>. c) <b>Cách 2</b>; làm độc lập thì Cách 1.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Đề hỏi nối tiếp a, b, c ⇒ tận dụng kết quả ý trước.</div>`,
            say: "Kết luận. Ý a cách một. Ý b trình bày cách một và kiểm bằng cách ba, đọc y bằng một và y bằng không. Ý c dùng cách hai tận dụng a, b; nếu đề chỉ hỏi thể tích thì cách một. Quy tắc chung: khi đề chia nhiều ý, luôn tìm cách dùng lại kết quả ý trước." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>Tọa độ chỉ gồm $0$ và $1$ ⇒ vẽ hình lập phương đơn vị.<br>Thử chéo: $6V=2\cdot1=2$ ✔</div>`,
            say: "Mẹo thứ nhất, tọa độ chỉ gồm không và một thì vẽ ngay hình lập phương đơn vị, mọi đáp số nhìn thấy được. Mẹo thứ hai, thử chéo giữa b và c: sáu lần thể tích phải bằng độ dài tích hữu hướng nhân d, tức hai nhân một bằng hai. Với thể tích một phần ba, sáu lần là hai, khớp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Ở b) vector nối phải từ một điểm của $AB$ sang một điểm của $CD$ ($\overrightarrow{AC}$), <b>không</b> phải $\overrightarrow{AB}$.<br>• Thể tích hình hộp là $2$, tứ diện phải chia $6$.</div>`,
            say: "Bẫy thứ nhất: trong công thức khoảng cách, vector thứ ba phải nối một điểm của AB đến một điểm của CD, ví dụ AC. Nếu lấy AB thì tích hỗn hợp bằng không và ra khoảng cách bằng không, sai. Bẫy thứ hai: thể tích hình hộp ba cạnh chung đỉnh là hai, muốn thể tích tứ diện phải chia sáu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy tiếp</span>• Sai dấu thành phần giữa của tích hữu hướng.<br>• Trung điểm chỉ cho đoạn vuông góc chung khi kiểm $\perp$ cả hai.</div>`,
            say: "Thêm hai bẫy. Thành phần giữa của tích hữu hướng rất dễ sai dấu, hãy kiểm tích hữu hướng vuông góc với cả hai vector. Đoạn nối hai trung điểm không phải lúc nào cũng là đoạn vuông góc chung, chỉ kết luận sau khi kiểm vuông góc với cả AB và CD." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài bổ sung 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $AB\perp CD$.<br>b) $d(AB,CD)=1$.<br>c) $V=\dfrac13$.</div>`,
            say: "Tóm tắt. Ý a: AB vuông góc CD. Ý b: khoảng cách giữa hai đường AB và CD bằng một. Ý c: thể tích tứ diện bằng một phần ba. Em hãy tự làm lại cả ba ý không nhìn video, rồi đối chiếu ba đáp số này." },
          { html: R`<div class="callout">🎯 Đề thi: vuông góc ⇒ tích vô hướng; khoảng cách chéo nhau ⇒ hộp ÷ đáy; thể tích ⇒ tích hỗn hợp chia $6$. Tìm cách kiểm nhanh bằng hình.</div>`,
            say: "Chiến lược thi: vuông góc thì tính tích vô hướng, khoảng cách hai đường chéo nhau thì tích hỗn hợp chia độ dài tích hữu hướng, thể tích tứ diện thì tích hỗn hợp chia sáu. Cuối cùng, nếu tọa độ đẹp, hãy kiểm lại bằng hình. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
