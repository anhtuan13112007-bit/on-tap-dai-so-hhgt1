/* Video giải bài — Chương 1, e16: Bài 16 — Giáo trình (khoảng cách từ A(4,−3,2) đến đường thẳng D) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e16"] = {
    id: "g-e16", title: "Bài 16 — Khoảng cách từ một điểm đến đường thẳng: ba cách, cách nhanh nhất khi thi", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 16 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tính khoảng cách từ $A(4,-3,2)$ đến đường thẳng $D$ qua $(1,0,-1)$ và có vector chỉ phương $\vec v=(2,-1,3)$.</div>`,
            say: "Chào em. Đây là video bài mười sáu, chương một. Tính khoảng cách từ điểm A có tọa độ bốn, trừ ba, hai đến đường thẳng D. Đường thẳng D đi qua điểm một, không, trừ một và có vector chỉ phương v bằng hai, trừ một, ba. Bài này là một ví dụ rất điển hình của dạng khoảng cách từ điểm đến đường thẳng, và thầy sẽ giải nó bằng ba cách khác nhau." },
          { html: R`<div class="chips"><span class="chip c1">Điểm $A(4,-3,2)$</span><span class="chip c2">$D$ qua $M_0(1,0,-1)$</span><span class="chip c3">$\vec v=(2,-1,3)$</span></div><div class="callout">Đề chỉ hỏi <b>một số</b>: độ dài $d(A,D)$. Không hỏi hình chiếu.</div>`,
            say: "Thầy gạch chân ba dữ kiện. Một: điểm A bằng bốn, trừ ba, hai. Hai: đường D qua điểm M không bằng một, không, trừ một. Ba: vector chỉ phương v bằng hai, trừ một, ba. Và đề chỉ hỏi một con số, là khoảng cách. Đề không hỏi hình chiếu của A lên D. Điểm này rất quan trọng khi chọn cách giải, vì nó cho phép ta bỏ qua việc tìm tọa độ hình chiếu." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 — khoảng cách điểm đến đường thẳng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 12: khoảng cách điểm – đường</span><span class="chip c2">Cho điểm + điểm đi qua + $\vec v$</span><span class="chip c3">Hỏi một số</span></div>`,
            say: "Nhận diện. Đây là dạng mười hai: khoảng cách từ điểm đến đường thẳng. Dấu hiệu: đề cho một điểm, một đường thẳng bằng điểm đi qua và vector chỉ phương, và hỏi khoảng cách. Với dạng này giáo trình có một công thức rất gọn, Bài toán năm, và thầy sẽ chỉ cho em hai cách khác nữa để em chọn cách hợp với mình." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tích hữu hướng — Ch. I §3.6</span><span class="chip c2">Cách 2: hình chiếu — Ch. I §3.5, §4.1</span><span class="chip c3">Cách 3: Pythagore — Ch. I §3.5</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: công thức tích hữu hướng, diện tích hình bình hành chia cho đáy, dùng mục ba chấm sáu. Cách hai: tìm hình chiếu H của A lên D bằng điều kiện vuông góc, rồi tính độ dài A H, dùng mục ba chấm năm và bốn chấm một. Cách ba: định lý Pythagore với hình chiếu vô hướng, chỉ dùng tích vô hướng, không cần tích hữu hướng." },
          { html: R`<div class="box warn"><span class="lbl">Mục tiêu video</span>Biết ba cách, đo thời gian từng cách, và biết khi nào chọn cách nào. Tính <b>hai đáp số bằng hai cách</b> rồi so sánh là cách thử lại tốt nhất.</div>`,
            say: "Mục tiêu của video là em nắm được ba cách, biết cách nào nhanh, và biết khi nào chọn cách nào. Mẹo quan trọng khi đi thi: tính kết quả bằng hai cách khác nhau rồi so sánh. Nếu hai cách cùng ra một số thì em có thể yên tâm. Em hãy dừng video đúng chỗ thầy nhắc và tự làm trước rồi mới so với thầy." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Bài toán 5, hình chiếu, Pythagore", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6, §4.3 Bài toán 5</span>$$d(A,D)=\frac{\|\overrightarrow{M_0A}\times\vec v\|}{\|\vec v\|}$$Chiều cao hình bình hành dựng trên $\overrightarrow{M_0A}$ và $\vec v$ = diện tích ÷ đáy.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục ba chấm sáu và Bài toán năm ở mục bốn chấm ba. Khoảng cách từ A đến D bằng độ dài của tích hữu hướng vector M không A với vector v, chia cho độ dài của v. Lý do hình học: độ dài tích hữu hướng là diện tích hình bình hành dựng trên hai vector đó, chiều cao của hình bình hành ứng với đáy v chính là khoảng cách cần tìm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — tích hữu hướng</span>$$\vec a\times\vec b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$$Vuông góc với cả $\vec a$ và $\vec b$.</div>`,
            say: "Nhắc lại công thức tích hữu hướng. Thành phần đầu: a hai b ba trừ a ba b hai. Thành phần giữa: a ba b một trừ a một b ba. Thành phần cuối: a một b hai trừ a hai b một. Vector kết quả vuông góc với cả hai vector ban đầu, đó là một cách kiểm tra rất tiện mà thầy sẽ dùng ở ngay phần giải." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1, §3.5 — hình chiếu lên đường thẳng</span>$H\in D\iff H=M_0+t\vec v$. $H$ là hình chiếu của $A$ $\iff\langle\overrightarrow{AH},\vec v\rangle=0$. Khi đó $d(A,D)=\|\overrightarrow{AH}\|$.</div>`,
            say: "Lý thuyết thứ hai, mục bốn chấm một và ba chấm năm. Điểm H thuộc đường D khi và chỉ khi H bằng M không cộng t nhân v. H là hình chiếu vuông góc của A lên D khi và chỉ khi vector A H vuông góc với v, tức là tích vô hướng của hai vector đó bằng không. Khi đó khoảng cách từ A đến D chính là độ dài đoạn A H." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — Pythagore</span>Tam giác $M_0AH$ vuông tại $H$: $\|\overrightarrow{M_0A}\|^2=M_0H^2+d^2$, với$$M_0H=\frac{|\langle\overrightarrow{M_0A},\vec v\rangle|}{\|\vec v\|}$$</div>`,
            say: "Lý thuyết thứ ba, định lý Pythagore. Tam giác M không A H vuông tại H, nên bình phương M không A bằng bình phương M không H cộng bình phương khoảng cách. Độ dài M không H là hình chiếu vô hướng của M không A lên v, bằng giá trị tuyệt đối của tích vô hướng chia cho độ dài v. Từ đó ta suy ra khoảng cách mà không cần biết tọa độ của H." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Công thức tích hữu hướng", title: "Diện tích hình bình hành chia cho đáy (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\overrightarrow{M_0A}$; tính $\overrightarrow{M_0A}\times\vec v$ từng thành phần; tính hai độ dài; chia và rút gọn căn thức.</div>`,
            say: "Cách một, công thức tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Tính vector M không A, tính tích hữu hướng của nó với v, từng thành phần một, rồi tính hai độ dài, chia và rút gọn căn thức. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{M_0A}=A-M_0$</span></div>$$\overrightarrow{M_0A}=(4-1,\ -3-0,\ 2-(-1))=(3,-3,3)$$`,
            say: "Bước một: vector M không A bằng tọa độ A trừ tọa độ M không. Thành phần thứ nhất: bốn trừ một bằng ba. Thành phần thứ hai: trừ ba trừ không bằng trừ ba. Thành phần thứ ba: hai trừ trừ một, tức hai cộng một, bằng ba. Vậy vector M không A bằng ba, trừ ba, ba. Chú ý đổi dấu ở thành phần thứ ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Thành phần 1 của $\vec a\times\vec v$, với $\vec a=(3,-3,3)$, $\vec v=(2,-1,3)$</span></div>$$a_2v_3-a_3v_2=(-3)\cdot3-3\cdot(-1)=-9+3=-6$$`,
            say: "Bước hai: tích hữu hướng, thành phần thứ nhất bằng a hai nhân v ba trừ a ba nhân v hai. A hai bằng trừ ba, v ba bằng ba, tích bằng trừ chín. A ba bằng ba, v hai bằng trừ một, tích bằng trừ ba. Trừ chín trừ trừ ba, tức trừ chín cộng ba, bằng trừ sáu." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 2</span></div>$$a_3v_1-a_1v_3=3\cdot2-3\cdot3=6-9=-3$$`,
            say: "Bước ba: thành phần thứ hai bằng a ba nhân v một trừ a một nhân v ba. A ba nhân v một bằng ba nhân hai bằng sáu. A một nhân v ba bằng ba nhân ba bằng chín. Sáu trừ chín bằng trừ ba. Em chú ý thành phần giữa có thứ tự ngược lại so với hai thành phần kia, đó là chỗ hay nhầm dấu." },
          { html: R`<div class="step"><b class="n">4</b><span>Thành phần 3</span></div>$$a_1v_2-a_2v_1=3\cdot(-1)-(-3)\cdot2=-3+6=3$$`,
            say: "Bước bốn: thành phần thứ ba bằng a một nhân v hai trừ a hai nhân v một. Ba nhân trừ một bằng trừ ba. Trừ ba nhân hai bằng trừ sáu, nên trừ trừ sáu là cộng sáu. Trừ ba cộng sáu bằng ba. Vậy tích hữu hướng bằng trừ sáu, trừ ba, ba." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại tích hữu hướng (10 giây)</span>$\langle(-6,-3,3),\vec v\rangle=-12+3+9=0$ ✔; $\langle(-6,-3,3),\overrightarrow{M_0A}\rangle=-18+9+9=0$ ✔.</div>`,
            say: "Kiểm tra ngay kết quả này, mất mười giây. Tích hữu hướng phải vuông góc với cả hai vector. Với v: trừ sáu nhân hai bằng trừ mười hai, trừ ba nhân trừ một bằng cộng ba, ba nhân ba bằng chín; tổng bằng không. Với vector M không A: trừ mười tám, cộng chín, cộng chín, tổng cũng bằng không. Vậy tích hữu hướng đúng, em yên tâm đi tiếp." },
          { html: R`<div class="step"><b class="n">5</b><span>Độ dài tử số</span></div>$$\|\overrightarrow{M_0A}\times\vec v\|=\sqrt{36+9+9}=\sqrt{54}=3\sqrt6$$`,
            say: "Bước năm: độ dài tích hữu hướng bằng căn của tổng bình phương. Trừ sáu bình bằng ba mươi sáu, trừ ba bình bằng chín, ba bình bằng chín. Tổng là năm mươi bốn. Căn năm mươi bốn bằng căn chín nhân sáu, bằng ba căn sáu. Đây là tử số của công thức." },
          { html: R`<div class="step"><b class="n">6</b><span>Độ dài mẫu số</span></div>$$\|\vec v\|=\sqrt{2^2+(-1)^2+3^2}=\sqrt{4+1+9}=\sqrt{14}$$`,
            say: "Bước sáu: độ dài vector v bằng căn của hai bình cộng trừ một bình cộng ba bình, tức căn của bốn cộng một cộng chín, bằng căn mười bốn. Mười bốn không chia hết cho số chính phương nào lớn hơn một, nên không rút gọn được. Đây là mẫu số." },
          { html: R`$$d=\frac{3\sqrt6}{\sqrt{14}}=3\sqrt{\frac{6}{14}}=3\sqrt{\frac37}$$`,
            say: "Bước bảy: khoảng cách bằng ba căn sáu chia căn mười bốn. Gộp hai căn thành một căn của thương: sáu phần mười bốn. Rút gọn phân số bằng cách chia cả tử và mẫu cho hai, được ba phần bảy. Vậy d bằng ba nhân căn của ba phần bảy." },
          { html: R`$$3\sqrt{\frac37}=3\cdot\frac{\sqrt3\cdot\sqrt7}{7}=\frac{3\sqrt{21}}{7}\approx1{,}96$$<div class="callout">Cách 1 ≈ 3 phút. Đáp số $d=\dfrac{3\sqrt{21}}{7}$.</div>`,
            say: "Bước tám: trục căn ở mẫu. Căn ba phần bảy bằng căn ba chia căn bảy. Nhân cả tử và mẫu với căn bảy, mẫu thành bảy, tử thành căn ba nhân căn bảy bằng căn hai mươi mốt. Vậy khoảng cách bằng ba căn hai mươi mốt chia bảy, xấp xỉ một phẩy chín sáu. Cách một mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tìm hình chiếu H", title: "Điều kiện vuông góc và độ dài AH (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $H=M_0+t\vec v$; tính $\overrightarrow{AH}$ theo $t$; giải $\langle\overrightarrow{AH},\vec v\rangle=0$; suy ra $H$ và độ dài $AH$.</div>`,
            say: "Cách hai, tìm hình chiếu H. Em hãy dừng video và thử làm theo cách này trước. Đặt H bằng M không cộng t nhân v, tính vector A H theo t, giải điều kiện tích vô hướng của A H với v bằng không, rồi suy ra tọa độ H và độ dài A H. Cách này dài hơn nhưng cho em cả hình chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$H\in D$</span></div>$$H=M_0+t\vec v=(1+2t,\ -t,\ -1+3t)$$`,
            say: "Bước một: H nằm trên D nên có dạng M không cộng t nhân v. Tọa độ x bằng một cộng hai t. Tọa độ y bằng không trừ t, tức trừ t. Tọa độ z bằng trừ một cộng ba t. Mỗi giá trị của t cho một điểm của D, và ta cần tìm đúng giá trị t làm A H vuông góc với D." },
          { html: R`<div class="step"><b class="n">2</b><span>$\overrightarrow{AH}=H-A$</span></div>$$\overrightarrow{AH}=(1+2t-4,\ -t+3,\ -1+3t-2)=(2t-3,\ 3-t,\ 3t-3)$$`,
            say: "Bước hai: vector A H bằng tọa độ H trừ tọa độ A. Thành phần thứ nhất: một cộng hai t trừ bốn, bằng hai t trừ ba. Thành phần thứ hai: trừ t trừ trừ ba, tức trừ t cộng ba, bằng ba trừ t. Thành phần thứ ba: trừ một cộng ba t trừ hai, bằng ba t trừ ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{AH}\perp\vec v$</span></div>$$2(2t-3)-(3-t)+3(3t-3)=0$$`,
            say: "Bước ba: điều kiện A H vuông góc với v, tức tích vô hướng bằng không. Lấy từng thành phần của A H nhân thành phần tương ứng của v bằng hai, trừ một, ba. Hai nhân hai t trừ ba, trừ ba trừ t, cộng ba nhân ba t trừ ba. Tổng này bằng không. Đây là phương trình bậc nhất một ẩn t." },
          { html: R`$$4t-6-3+t+9t-9=14t-18=0$$$$t=\frac{18}{14}=\frac97$$`,
            say: "Bước bốn: mở ngoặc. Bốn t trừ sáu, rồi trừ ba cộng t, rồi chín t trừ chín. Gom hệ số của t: bốn cộng một cộng chín bằng mười bốn. Gom hằng số: trừ sáu trừ ba trừ chín bằng trừ mười tám. Phương trình mười bốn t trừ mười tám bằng không cho t bằng mười tám phần mười bốn, rút gọn thành chín phần bảy." },
          { html: R`$$H=\left(1+\tfrac{18}7,\ -\tfrac97,\ -1+\tfrac{27}7\right)=\left(\tfrac{25}7,\ -\tfrac97,\ \tfrac{20}7\right)$$`,
            say: "Bước năm: thay t bằng chín phần bảy. X bằng một cộng mười tám phần bảy, bằng hai mươi lăm phần bảy. Y bằng trừ chín phần bảy. Z bằng trừ một cộng hai mươi bảy phần bảy, bằng hai mươi phần bảy. Vậy hình chiếu H có tọa độ hai mươi lăm phần bảy, trừ chín phần bảy, hai mươi phần bảy." },
          { html: R`$$\overrightarrow{AH}=\left(-\tfrac37,\ \tfrac{12}7,\ \tfrac67\right)=\tfrac37(-1,4,2)$$`,
            say: "Bước sáu: thay t vào vector A H. Thành phần một: hai nhân chín phần bảy trừ ba, bằng mười tám phần bảy trừ hai mươi mốt phần bảy, bằng trừ ba phần bảy. Thành phần hai: ba trừ chín phần bảy bằng mười hai phần bảy. Thành phần ba: ba nhân chín phần bảy là hai mươi bảy phần bảy, trừ ba bằng sáu phần bảy. Rút thừa số ba phần bảy ra ngoài, còn vector trừ một, bốn, hai." },
          { html: R`$$\|\overrightarrow{AH}\|=\frac37\sqrt{1+16+4}=\frac{3\sqrt{21}}7$$<div class="callout">Thử lại: $\langle(-1,4,2),(2,-1,3)\rangle=-2-4+6=0$ ✔. Cách 2 ≈ 5 phút.</div>`,
            say: "Bước bảy: độ dài A H bằng ba phần bảy nhân căn của một cộng mười sáu cộng bốn, bằng ba phần bảy nhân căn hai mươi mốt. Vậy khoảng cách bằng ba căn hai mươi mốt chia bảy, khớp hoàn toàn với cách một. Thử lại: tích vô hướng của trừ một, bốn, hai với v bằng trừ hai, trừ bốn, cộng sáu, bằng không. Cách hai mất khoảng năm phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Pythagore", title: "Không cần tích hữu hướng, không cần tìm H (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\|\overrightarrow{M_0A}\|^2$, $\langle\overrightarrow{M_0A},\vec v\rangle$, $\|\vec v\|^2$; rồi dùng công thức Pythagore (xem ngay dưới).</div>`,
            say: "Cách ba, Pythagore. Em hãy dừng video và thử làm theo cách này trước. Tính bình phương độ dài M không A, tích vô hướng của M không A với v, và bình phương độ dài v. Sau đó lấy bình phương khoảng cách bằng bình phương độ dài M không A trừ bình phương tích vô hướng chia bình phương độ dài v.", wait: 90 },
          { html: R`<div class="box def"><span class="lbl">Công thức</span>$M_0AH$ vuông tại $H$ ⇒ $d^2=\|\overrightarrow{M_0A}\|^2-M_0H^2$, với$$M_0H^2=\frac{\langle\overrightarrow{M_0A},\vec v\rangle^2}{\|\vec v\|^2}$$</div>`,
            say: "Nhắc lại công thức. Trong tam giác vuông M không A H, cạnh huyền là M không A, cạnh góc vuông là M không H và khoảng cách d. Vậy d bình bằng M không A bình trừ M không H bình. Và M không H là hình chiếu của vector M không A lên phương v, bình phương của nó bằng tích vô hướng bình chia độ dài v bình." },
          { html: R`$$\|\overrightarrow{M_0A}\|^2=3^2+(-3)^2+3^2=9+9+9=27$$`,
            say: "Bước một: bình phương độ dài vector M không A bằng ba, trừ ba, ba. Ba bình bằng chín, trừ ba bình bằng chín, ba bình bằng chín. Tổng là hai mươi bảy. Ở bước này em không cần lấy căn, vì công thức chỉ cần bình phương." },
          { html: R`$$\langle\overrightarrow{M_0A},\vec v\rangle=3\cdot2+(-3)(-1)+3\cdot3=6+3+9=18$$`,
            say: "Bước hai: tích vô hướng của M không A với v. Ba nhân hai bằng sáu. Trừ ba nhân trừ một bằng cộng ba. Ba nhân ba bằng chín. Tổng sáu cộng ba cộng chín bằng mười tám. Cùng con số mười tám này đã xuất hiện ở cách hai trong phương trình mười bốn t bằng mười tám, đó không phải ngẫu nhiên." },
          { html: R`$$M_0H^2=\frac{18^2}{14}=\frac{324}{14}=\frac{162}{7}$$`,
            say: "Bước ba: bình phương M không H bằng mười tám bình chia mười bốn, mười tám bình là ba trăm hai mươi tư. Ba trăm hai mươi tư chia mười bốn, rút gọn cho hai, được một trăm sáu mươi hai phần bảy. Vậy M không H bình bằng một trăm sáu mươi hai phần bảy." },
          { html: R`$$d^2=27-\frac{162}{7}=\frac{189-162}{7}=\frac{27}{7}$$`,
            say: "Bước bốn: bình phương khoảng cách bằng hai mươi bảy trừ một trăm sáu mươi hai phần bảy. Quy đồng: hai mươi bảy bằng một trăm tám mươi chín phần bảy. Một trăm tám mươi chín trừ một trăm sáu mươi hai bằng hai mươi bảy. Vậy d bình bằng hai mươi bảy phần bảy." },
          { html: R`$$d=\sqrt{\frac{27}7}=\frac{3\sqrt3}{\sqrt7}=\frac{3\sqrt{21}}7$$<div class="callout">Cách 3 ≈ 2 phút, không cần tích hữu hướng.</div>`,
            say: "Bước năm: lấy căn. Căn hai mươi bảy bằng ba căn ba. Vậy d bằng ba căn ba chia căn bảy, nhân tử và mẫu với căn bảy được ba căn hai mươi mốt chia bảy. Ba cách cho cùng đáp số. Cách ba chỉ dùng tích vô hướng, ba phép tính đơn giản, không có tích hữu hướng nên ít bị sai dấu nhất, mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 tích hữu hướng</td><td>Ch. I §3.6</td><td>≈ 3 phút</td><td>🏆 công thức giáo trình</td></tr><tr><td>2 hình chiếu H</td><td>Ch. I §3.5, §4.1</td><td>≈ 5 phút</td><td>Đề hỏi thêm $H$</td></tr><tr><td>3 Pythagore</td><td>Ch. I §3.5</td><td>≈ 2 phút</td><td>🏆 số đẹp</td></tr></table>`,
            say: "Bảng so sánh. Cách một, tích hữu hướng, khoảng ba phút, là công thức chuẩn của giáo trình. Cách hai, tìm hình chiếu, khoảng năm phút, dài nhất, chỉ dùng khi đề hỏi thêm hình chiếu hay điểm đối xứng. Cách ba, Pythagore, khoảng hai phút, nhanh nhất ở bài này vì vector M không A có các tọa độ đẹp và chỉ cần ba tích vô hướng." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> hoặc <b>Cách 3</b>. Vì $\overrightarrow{M_0A}=3(1,-1,1)$ có tọa độ đẹp, Cách 3 nhanh nhất; tính thêm Cách 1 để <b>thử chéo</b> ($d^2=\frac{54}{14}=\frac{27}7$).</div>`,
            say: "Cho bài này, thầy khuyên chọn cách ba để tính nhanh, hoặc cách một nếu em thuộc kỹ công thức. Vì vector M không A bằng ba nhân một, trừ một, một, các số đẹp, nên cách ba chỉ mất hai phút. Sau đó tính nhanh bình phương của kết quả cách một, năm mươi bốn chia mười bốn bằng hai mươi bảy phần bảy, để thử chéo. Hai cách cùng ra là chắc chắn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Điểm – đường, chỉ hỏi <b>khoảng cách</b> ⇒ Cách 1 hoặc 3. Hỏi thêm <b>hình chiếu / điểm đối xứng</b> ⇒ Cách 2 (đối xứng: $A'=2H-A$). Hai đường chéo nhau ⇒ xem Bài 17.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: điểm đến đường thẳng, đề chỉ hỏi khoảng cách thì dùng cách một hoặc cách ba. Hai: đề hỏi thêm hình chiếu, hoặc điểm đối xứng của A qua đường thẳng, thì dùng cách hai, vì điểm đối xứng bằng hai lần H trừ A. Ba: nếu đề cho hai đường thẳng chéo nhau thì không dùng bài này mà xem video bài mười bảy." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: rút thừa số trước</span>$\overrightarrow{M_0A}=3(1,-1,1)$ ⇒ $(1,-1,1)\times\vec v=(-2,-1,1)$, nhân $3$ được $(-6,-3,3)$, độ dài $3\sqrt6$ ✔. Số nhỏ hơn thì ít sai hơn.</div>`,
            say: "Mẹo thứ nhất: rút thừa số chung trước khi tính. Vector M không A bằng ba nhân một, trừ một, một. Tích hữu hướng của một, trừ một, một với v bằng trừ hai, trừ một, một, các số nhỏ hơn rất nhiều. Nhân lại với ba được trừ sáu, trừ ba, ba, đúng như đã tính. Số càng nhỏ thì càng ít sai dấu, và độ dài chỉ còn ba nhân căn sáu." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: cực tiểu tam thức</span>$\|\overrightarrow{AM(t)}\|^2=14t^2-36t+27$, nhỏ nhất tại $t=\frac{36}{28}=\frac97$, giá trị $27-\frac{36^2}{56}=\frac{27}7$ ✔.</div>`,
            say: "Mẹo thứ hai: thử lại bằng kiến thức lớp mười hai. Bình phương khoảng cách từ A đến điểm M của D là một tam thức bậc hai theo t. Ở đây là mười bốn t bình trừ ba mươi sáu t cộng hai mươi bảy. Đỉnh parabol ở t bằng ba mươi sáu chia hai mươi tám, bằng chín phần bảy, đúng bằng tham số của hình chiếu. Giá trị nhỏ nhất hai mươi bảy phần bảy, khớp với d bình." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Ước lượng 10 giây</span>$d\le\|\overrightarrow{M_0A}\|=\sqrt{27}\approx5{,}2$ (đường vuông góc ngắn nhất). Đáp số $1{,}96$ hợp lý. Nếu ra $d\gt5{,}2$ là sai.</div>`,
            say: "Mẹo thứ ba: ước lượng cho hợp lý. Khoảng cách từ A đến đường không bao giờ lớn hơn khoảng cách từ A đến một điểm bất kỳ của đường, chẳng hạn M không. Độ dài M không A là căn hai mươi bảy, khoảng năm phẩy hai. Đáp số một phẩy chín sáu nhỏ hơn, hợp lý. Nếu em tính ra một số lớn hơn năm phẩy hai, chắc chắn có sai sót." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chia cho $\|\overrightarrow{M_0A}\|$ thay vì $\|\vec v\|$.<br>• Sai dấu ở $A-M_0$ khi tọa độ âm.<br>• Để căn ở mẫu: $\dfrac{3\sqrt6}{\sqrt{14}}$ nên đưa về $\dfrac{3\sqrt{21}}7$.<br>• Thành phần giữa của tích hữu hướng ngược thứ tự.</div>`,
            say: "Các bẫy hay gặp. Một: chia cho độ dài M không A thay vì độ dài v. Mẫu số luôn là độ dài vector chỉ phương, vì đó là đáy. Hai: sai dấu khi lấy A trừ M không, nhất là khi tọa độ M không âm. Ba: để căn ở mẫu số, em nên đưa về dạng ba căn hai mươi mốt chia bảy. Bốn: thành phần giữa của tích hữu hướng có thứ tự ngược, a ba b một trừ a một b ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 16", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$d(A,D)=\frac{3\sqrt{21}}{7}\approx1{,}96$$</div><div class="chips"><span class="chip c1">$\overrightarrow{M_0A}=(3,-3,3)$</span><span class="chip c2">$H=\left(\frac{25}7,-\frac97,\frac{20}7\right)$</span></div>`,
            say: "Tóm tắt bài mười sáu. Đáp số: khoảng cách từ A đến D bằng ba căn hai mươi mốt chia bảy, xấp xỉ một phẩy chín sáu. Vector M không A bằng ba, trừ ba, ba. Hình chiếu của A lên D là điểm H có tọa độ hai mươi lăm phần bảy, trừ chín phần bảy, hai mươi phần bảy. Ba cách giải cùng ra một đáp số." },
          { html: R`<div class="callout">🎯 Đề thi: điểm – đường chỉ hỏi $d$ ⇒ <b>Cách 3</b> (ba tích vô hướng) hoặc <b>Cách 1</b>; thử chéo bằng $d^2$ của cách kia · hỏi thêm hình chiếu ⇒ Cách 2 · luôn ước lượng $d\le\|\overrightarrow{M_0A}\|$.</div>`,
            say: "Chiến lược thi. Điểm đến đường thẳng, chỉ hỏi khoảng cách thì dùng cách ba hoặc cách một, thử chéo bằng cách còn lại. Hỏi thêm hình chiếu thì dùng cách hai. Và luôn ước lượng: khoảng cách không lớn hơn độ dài M không A. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu đáp số ba căn hai mươi mốt chia bảy." }
        ]}
      ]}
    ]
  };
})();
