/* Video giải bài — Chương 1, x4: Bổ sung (bốn điểm đồng phẳng, phương trình mặt phẳng, thể tích tứ diện) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/x4"] = {
    id: "g-x4", title: "Bài bổ sung 4 — Bốn điểm đồng phẳng, phương trình mặt phẳng và thể tích tứ diện", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 4</h3><div class="box q"><span class="lbl">Đề bài</span>a) Chứng minh $A(1,0,2)$, $B(2,1,3)$, $C(0,1,1)$, $D(3,2,4)$ đồng phẳng và viết phương trình mặt phẳng chứa chúng.<br>b) Với $E(2,3,1)$, tính thể tích tứ diện $ABCE$.</div>`,
            say: "Chào em. Đây là video của bài bổ sung bốn, chương một. Ý a: cho bốn điểm A một, không, hai; B hai, một, ba; C không, một, một; D ba, hai, bốn. Chứng minh bốn điểm đồng phẳng và viết phương trình mặt phẳng chứa chúng. Ý b: cho thêm E hai, ba, một, tính thể tích tứ diện A, B, C, E." },
          { html: R`<div class="chips"><span class="chip c1">a) đồng phẳng + phương trình</span></div><div class="chips"><span class="chip c2">b) thể tích tứ diện $ABCE$ (không có $D$)</span></div><div class="callout">Ba điểm $A,B,C$ dùng cho cả hai ý.</div>`,
            say: "Thầy gạch chân. Ý a có hai yêu cầu, chứng minh đồng phẳng và viết phương trình. Ý b chuyển sang tứ diện A, B, C, E, không có D. Chú ý ba điểm A, B, C xuất hiện ở cả hai ý, nên những gì tính với ba điểm này ở ý a, ta sẽ dùng lại ở ý b." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 phối hợp dạng phương trình mặt", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 5: tích hỗn hợp</span><span class="chip c2">Từ khóa: “đồng phẳng”, “thể tích tứ diện”</span></div>`,
            say: "Nhận diện. Bài thuộc dạng năm, tích hỗn hợp, phối hợp với việc lập phương trình mặt phẳng. Từ khóa đồng phẳng và thể tích tứ diện. Nếu chưa vững dạng này, em xem video dạng năm trước, ở đó thầy đã dạy cách lập định thức và ý nghĩa thể tích." },
          { html: R`<div class="chips"><span class="chip c1">a) 4 cách: tích hỗn hợp · mặt $(ABC)$ rồi thử $D$ · quan hệ tọa độ · thẳng hàng</span></div><div class="chips"><span class="chip c2">b) 3 cách: tích hỗn hợp · $\frac13 S\cdot d$ · định thức cấp 4</span></div>`,
            say: "Ý a có bốn cách. Tích hỗn hợp bằng không. Viết mặt phẳng ABC rồi thử điểm D. Nhìn quan hệ chung của tọa độ. Và phát hiện ba điểm thẳng hàng. Ý b có ba cách. Tích hỗn hợp chia sáu, một phần ba diện tích đáy nhân chiều cao, và định thức cấp bốn. Ta làm hết để thấy cách nào nhanh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Công cụ của bài", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6, §3.7</span>$\vec u\times\vec v$ vuông góc $\vec u,\vec v$; $\|\vec u\times\vec v\|$ = diện tích hình bình hành.<br>$(\vec u,\vec v,\vec w)=\langle\vec u\times\vec v,\vec w\rangle$; bằng $0$ ⇔ đồng phẳng.</div>`,
            say: "Lý thuyết chương một, mục ba chấm sáu và ba chấm bảy. Tích hữu hướng của u và v là vector vuông góc cả hai, độ dài bằng diện tích hình bình hành. Tích hỗn hợp là tích hữu hướng u với v nhân vô hướng với w. Nó bằng không đúng khi ba vector đồng phẳng." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §4.2 — Mặt phẳng</span>Qua $M_0$, pháp tuyến $\vec n=(A,B,C)$:<br>$$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$$</div>`,
            say: "Mục bốn chấm hai. Mặt phẳng đi qua điểm M không, có vector pháp tuyến n, có phương trình A nhân x trừ x không, cộng B nhân y trừ y không, cộng C nhân z trừ z không, bằng không. Với ba điểm, vector pháp tuyến là tích hữu hướng của hai cạnh." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §2.3, §1.3</span>Điểm thuộc mặt ⇔ tọa độ thỏa phương trình.<br>$\overrightarrow{AD}=k\overrightarrow{AB}$ ⇔ $A,B,D$ thẳng hàng.</div>`,
            say: "Cho cách ba và bốn. Mục hai chấm ba: một điểm thuộc mặt đúng khi tọa độ của nó thỏa phương trình mặt. Mục một chấm ba: hai vector AD và AB là bội số của nhau thì ba điểm A, B, D cùng nằm trên một đường thẳng." },
          { html: R`<div class="box def"><span class="lbl">Thể tích · Ch. I §3.7, §4.3 Bài toán 4</span>$$V=\tfrac16\left|(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AE})\right|$$$$V=\tfrac13\,S_{ABC}\cdot d(E,(ABC))$$</div>`,
            say: "Công thức thể tích tứ diện A B C E. Công thức thứ nhất: một phần sáu trị tuyệt đối tích hỗn hợp của AB, AC, AE. Công thức thứ hai: một phần ba diện tích đáy ABC nhân khoảng cách từ E đến mặt đáy. Khoảng cách tính bằng bài toán bốn: thay tọa độ vào phương trình rồi chia độ dài pháp tuyến." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.1, §4.5</span>$$V=\tfrac16\left|\det\begin{pmatrix}A&1\\B&1\\C&1\\E&1\end{pmatrix}\right|$$mỗi dòng là tọa độ điểm kèm số $1$.</div>`,
            say: "Cách ba của ý b mượn chương năm. Lập định thức cấp bốn, mỗi dòng là tọa độ một điểm rồi thêm số một. Một phần sáu trị tuyệt đối của định thức này là thể tích tứ diện. Lý do: trừ dòng đầu cho các dòng sau sẽ đưa về đúng tích hỗn hợp." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: tích hỗn hợp", title: "Ba vector chung gốc A (≈ 3 phút)", scenes: [
        { title: "Tính AB, AC, AD và tích hỗn hợp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý a, Cách 1</span>Lập $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$, tính tích hỗn hợp; rồi viết phương trình mặt.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Lấy A làm gốc chung, lập ba vector AB, AC, AD, tính tích hỗn hợp, rồi viết phương trình mặt phẳng. Nhớ lấy tọa độ ngọn trừ tọa độ gốc.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=B-A=(1,1,1)$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{AC}=C-A=(-1,1,-1)$</span></div><div class="step"><b class="n">3</b><span>$\overrightarrow{AD}=D-A=(2,2,2)$</span></div>`,
            say: "Bước một, hai, ba. AB bằng hai trừ một, một trừ không, ba trừ hai, là một, một, một. AC bằng không trừ một, một trừ không, một trừ hai, là trừ một, một, trừ một. AD bằng ba trừ một, hai trừ không, bốn trừ hai, là hai, hai, hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$\overrightarrow{AB}\times\overrightarrow{AC}$, che cột:</span></div>$$(1(-1)-1\cdot1,\ \ 1(-1)-1(-1),\ \ 1\cdot1-1(-1))$$`,
            say: "Bước bốn, tích hữu hướng AB nhân AC theo công thức u hai v ba trừ u ba v hai, rồi xoay vòng. Thành phần một: một nhân trừ một, trừ một nhân một. Thành phần hai: một nhân trừ một, trừ một nhân trừ một. Thành phần ba: một nhân một, trừ một nhân trừ một." },
          { html: R`<div class="step"><b class="n">5</b><span>$\overrightarrow{AB}\times\overrightarrow{AC}=(-2,0,2)$</span></div><div class="callout">Vuông góc $\overrightarrow{AB}$: $-2+0+2=0$ ✔</div>`,
            say: "Bước năm, tính ra: trừ một trừ một bằng trừ hai; trừ một cộng một bằng không; một cộng một bằng hai. Vậy AB nhân AC bằng trừ hai, không, hai. Thử lại: nhân vô hướng với AB được trừ hai cộng không cộng hai, bằng không. Đúng là vuông góc." },
          { html: R`<div class="step"><b class="n">6</b><span>Nhân vô hướng với $\overrightarrow{AD}=(2,2,2)$:</span></div>$$(-2)\cdot2+0\cdot2+2\cdot2=0$$<div class="box sum">⇒ $A,B,C,D$ đồng phẳng.</div>`,
            say: "Bước sáu, nhân vô hướng kết quả với AD: trừ hai nhân hai, cộng không, cộng hai nhân hai, bằng trừ bốn cộng bốn, bằng không. Tích hỗn hợp bằng không nên AB, AC, AD đồng phẳng, tức là bốn điểm A, B, C, D cùng nằm trên một mặt phẳng." },
          { html: R`<div class="step"><b class="n">7</b><span>Pháp tuyến: $(-2,0,2)\parallel(1,0,-1)$</span></div><div class="step"><b class="n">8</b><span>Qua $A$: $(x-1)-(z-2)=0$</span></div>`,
            say: "Bước bảy, lấy pháp tuyến là trừ hai, không, hai, chia cho trừ hai cho gọn thành một, không, trừ một. Bước tám, mặt phẳng đi qua A: một nhân x trừ một, cộng không, trừ một nhân z trừ hai, bằng không." },
          { html: R`<div class="step"><b class="n">9</b><span>Khai triển:</span></div>$$x-z+1=0$$<div class="callout">Thử $D$: $3-4+1=0$ ✔</div>`,
            say: "Bước chín, khai triển: x trừ một trừ z cộng hai bằng x trừ z cộng một. Phương trình mặt phẳng là x trừ z cộng một bằng không. Thử D: ba trừ bốn cộng một bằng không, đúng. Xong ý a bằng cách một, khoảng ba phút." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: mặt (ABC) rồi thử D", title: "Một lần tính, hai yêu cầu (≈ 2 phút)", scenes: [
        { title: "Viết phương trình trước, thử D sau", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý a, Cách 2</span>Viết mặt phẳng qua $A,B,C$, rồi thay tọa độ $D$ vào.</div>`,
            say: "Ý a, cách hai, cách nên trình bày khi thi. Em hãy dừng video và thử làm theo cách này trước. Viết mặt phẳng đi qua ba điểm A, B, C, sau đó chỉ cần thay tọa độ D vào xem có thỏa không.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n=\overrightarrow{AB}\times\overrightarrow{AC}=(-2,0,2)\ne\vec O$</span></div><div class="callout">⇒ $A,B,C$ không thẳng hàng, mặt $(ABC)$ duy nhất.</div>`,
            say: "Bước một. Lời giải viết: AB bằng một, một, một và AC bằng trừ một, một, trừ một. Tích hữu hướng của chúng là trừ hai, không, hai, khác vector không. Điều đó cho biết A, B, C không thẳng hàng, nên chúng xác định duy nhất một mặt phẳng, gọi là mặt ABC." },
          { html: R`<div class="step"><b class="n">2</b><span>Chọn $\vec n=(1,0,-1)$, qua $A(1,0,2)$:</span></div>$$(x-1)-(z-2)=0$$$$(ABC):\ x-z+1=0$$`,
            say: "Bước hai, rút pháp tuyến thành một, không, trừ một, viết mặt phẳng đi qua A. Ta được x trừ một, trừ z trừ hai, bằng không, tức là x trừ z cộng một bằng không. Đó là phương trình mặt phẳng ABC." },
          { html: R`<div class="step"><b class="n">3</b><span>Kiểm $B(2,1,3)$: $2-3+1=0$; $C(0,1,1)$: $0-1+1=0$ ✔</span></div>`,
            say: "Bước ba, thử lại ngay để chắc phương trình đúng. Với B: hai trừ ba cộng một bằng không. Với C: không trừ một cộng một bằng không. A thì đã dùng để lập. Cả ba điểm đều thỏa, phương trình không sai." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay $D(3,2,4)$: $3-4+1=0$ ✔</span></div><div class="box sum">$D\in(ABC)$ ⇒ đồng phẳng; mặt $x-z+1=0$.</div>`,
            say: "Bước bốn, thay D: ba trừ bốn cộng một bằng không. Vậy D thuộc mặt ABC, cả bốn điểm đồng phẳng, và mặt chứa chúng là x trừ z cộng một bằng không. Một lần tính trả lời cả hai yêu cầu, không cần tính định thức riêng." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: quan hệ z = x + 1", title: "Nhìn tọa độ là ra (≈ 30 giây)", scenes: [
        { title: "Tìm quan hệ chung", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý a, Cách 3</span>So $x$ và $z$ ở cả bốn điểm.</div>`,
            say: "Ý a, cách ba. Em hãy dừng video và thử làm theo cách này trước. Đừng tính gì cả, hãy nhìn tọa độ x và z của bốn điểm xem chúng liên hệ với nhau thế nào.", wait: 60 },
          { html: R`<table class="mini"><tr><td><b>Điểm</b></td><td><b>$x$</b></td><td><b>$z$</b></td></tr><tr><td>$A$</td><td>1</td><td>2</td></tr><tr><td>$B$</td><td>2</td><td>3</td></tr><tr><td>$C$</td><td>0</td><td>1</td></tr><tr><td>$D$</td><td>3</td><td>4</td></tr></table>`,
            say: "Lập bảng. Điểm A có x bằng một, z bằng hai. Điểm B có x bằng hai, z bằng ba. Điểm C có x bằng không, z bằng một. Điểm D có x bằng ba, z bằng bốn. Ở cả bốn điểm, z luôn lớn hơn x đúng một đơn vị." },
          { html: R`<div class="step"><b class="n">1</b><span>$z=x+1$ ở cả 4 điểm ⇒ cả 4 thỏa $x-z+1=0$.</span></div>`,
            say: "Vậy cả bốn điểm đều thỏa z bằng x cộng một, tức là x trừ z cộng một bằng không. Đây là phương trình bậc nhất, biểu diễn một mặt phẳng. Bốn điểm cùng nằm trên nó nên đồng phẳng, đồng thời ta có luôn phương trình." },
          { html: R`<div class="callout">⚠️ Nói thêm: $A,B,C$ <b>không thẳng hàng</b> ($\overrightarrow{AB}\times\overrightarrow{AC}\ne\vec O$) ⇒ mặt chứa bốn điểm là <b>duy nhất</b>.</div>`,
            say: "Một chỗ phải nói thêm khi viết bài: ba điểm A, B, C không thẳng hàng. AB bằng một, một, một, còn AC bằng trừ một, một, trừ một, không tỉ lệ nhau. Vì thế mặt phẳng chứa bốn điểm là duy nhất, chính là x trừ z cộng một bằng không. Nếu cả bốn thẳng hàng thì có vô số mặt." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 4 ================= */
      { sec: "Ý a) — Cách 4: A, B, D thẳng hàng", title: "Đồng phẳng không cần định thức (≈ 1 phút)", scenes: [
        { title: "Phát hiện AD = 2AB", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý a, Cách 4</span>So $\overrightarrow{AD}$ với $\overrightarrow{AB}$.</div>`,
            say: "Ý a, cách bốn. Em hãy dừng video và thử làm theo cách này trước. So sánh hai vector AD và AB xem chúng có tỉ lệ không. Nếu có thì em kết luận được gì về bốn điểm?", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AD}=(2,2,2)=2\,\overrightarrow{AB}$</span></div><div class="step"><b class="n">2</b><span>⇒ $A,B,D$ thẳng hàng.</span></div>`,
            say: "AD bằng hai, hai, hai, gấp đôi AB bằng một, một, một. Vậy AD bằng hai AB, ba điểm A, B, D nằm trên cùng một đường thẳng. D thậm chí nằm trên đường AB, ở phía ngoài điểm B." },
          { html: R`<div class="step"><b class="n">3</b><span>Đường $AB$ và điểm $C$ luôn nằm trong một mặt ⇒ $A,B,C,D$ đồng phẳng.</span></div>`,
            say: "Một đường thẳng cộng thêm một điểm luôn nằm trong một mặt phẳng nào đó. Đường AB đã chứa cả D, thêm điểm C là đủ, nên bốn điểm đồng phẳng mà không cần định thức. Phần phương trình thì vẫn phải tính pháp tuyến bằng AB nhân AC." },
          { html: R`<div class="callout">⚠️ $\overrightarrow{AB}\times\overrightarrow{AD}=\vec O$: <b>không</b> lấy làm pháp tuyến được. Phải dùng $C$.</div>`,
            say: "Cảnh báo quan trọng. Vì A, B, D thẳng hàng nên tích hữu hướng AB nhân AD bằng vector không, không làm pháp tuyến được. Muốn tìm pháp tuyến phải dùng điểm C, tức là AB nhân AC. Bạn nào chọn ba điểm A, B, D để viết mặt phẳng sẽ bị kẹt ngay ở đây." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: tích hỗn hợp", title: "Dùng lại AB × AC (≈ 1 phút)", scenes: [
        { title: "Tính V = 1/6 tích hỗn hợp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 1</span>Tính $\overrightarrow{AE}$, dùng lại $\overrightarrow{AB}\times\overrightarrow{AC}=(-2,0,2)$.</div>`,
            say: "Ý b, cách một, cách nên chọn. Em hãy dừng video và thử làm theo cách này trước. Tính vector AE, rồi nhân vô hướng với AB nhân AC đã tính ở ý a. Đừng quên chia sáu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AE}=E-A=(1,3,-1)$</span></div>`,
            say: "Bước một, AE bằng tọa độ E trừ tọa độ A: hai trừ một bằng một, ba trừ không bằng ba, một trừ hai bằng trừ một. Vậy AE bằng một, ba, trừ một. Đây là vector duy nhất phải tính thêm ở ý b." },
          { html: R`<div class="step"><b class="n">2</b><span>Dùng vector <b>gốc</b> $(-2,0,2)$:</span></div>$$(-2)\cdot1+0\cdot3+2\cdot(-1)=-4$$`,
            say: "Bước hai, tích hỗn hợp bằng AB nhân AC, nhân vô hướng với AE. Phải dùng vector trừ hai, không, hai, không dùng vector đã rút gọn. Trừ hai nhân một, cộng không nhân ba, cộng hai nhân trừ một, bằng trừ bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>$V=\dfrac{|-4|}{6}=\dfrac23$</span></div><div class="box sum"><span class="lbl">Đáp số b</span>$V_{ABCE}=\dfrac23$</div>`,
            say: "Bước ba, thể tích bằng một phần sáu trị tuyệt đối của trừ bốn, tức bốn phần sáu, rút gọn thành hai phần ba. Trị tuyệt đối là bắt buộc vì thể tích không âm. Dấu trừ chỉ nói hệ AB, AC, AE là hệ nghịch." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: diện tích đáy nhân chiều cao", title: "Kết hợp Bài toán 4 (≈ 2 phút)", scenes: [
        { title: "Tính S đáy và khoảng cách", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 2</span>Tính $S_{ABC}$ và $d(E,(ABC))$ với $(ABC):x-z+1=0$.</div>`,
            say: "Ý b, cách hai. Em hãy dừng video và thử làm theo cách này trước. Tính diện tích tam giác ABC bằng tích hữu hướng, rồi khoảng cách từ E đến mặt ABC đã tìm ở ý a.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$S_{ABC}=\tfrac12\|(-2,0,2)\|=\tfrac12\sqrt8=\sqrt2$</span></div>`,
            say: "Bước một, diện tích tam giác bằng một nửa độ dài tích hữu hướng. Độ dài của trừ hai, không, hai là căn của bốn cộng bốn, tức căn tám, bằng hai căn hai. Lấy một nửa được căn hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$d=\dfrac{|2-1+1|}{\sqrt{1+0+1}}=\dfrac2{\sqrt2}=\sqrt2$</span></div>`,
            say: "Bước hai, khoảng cách từ E hai, ba, một đến mặt x trừ z cộng một bằng không. Thay vào tử: hai trừ một cộng một bằng hai. Mẫu là căn của một cộng một, bằng căn hai. Khoảng cách bằng hai chia căn hai, tức căn hai. Vì khác không nên E không thuộc mặt, tứ diện thật." },
          { html: R`<div class="step"><b class="n">3</b><span>$V=\tfrac13\cdot\sqrt2\cdot\sqrt2=\tfrac23$ ✔</span></div>`,
            say: "Bước ba, thể tích bằng một phần ba nhân căn hai nhân căn hai, được hai phần ba. Đúng như cách một. Cách này dài hơn, nhưng hợp khi đề hỏi thêm khoảng cách từ E đến mặt đáy hoặc diện tích đáy." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: định thức cấp 4", title: "Liên hệ chương V (≈ 4 phút)", scenes: [
        { title: "Định thức có cột số 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 3</span>Lập định thức cấp 4, trừ dòng 1 cho các dòng dưới rồi khai triển.</div>`,
            say: "Ý b, cách ba. Em hãy dừng video và thử làm theo cách này trước. Lập định thức cấp bốn, mỗi dòng là tọa độ một điểm trong A, B, C, E rồi thêm số một. Trừ dòng đầu cho các dòng dưới, rồi khai triển theo cột cuối.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Dòng $A,B,C,E$:</span></div>$$\Delta=\det\begin{pmatrix}1&0&2&1\\2&1&3&1\\0&1&1&1\\2&3&1&1\end{pmatrix}$$`,
            say: "Bước một. Dòng một là A kèm số một: một, không, hai, một. Dòng hai là B: hai, một, ba, một. Dòng ba là C: không, một, một, một. Dòng bốn là E: hai, ba, một, một. Thể tích bằng một phần sáu trị tuyệt đối của định thức này." },
          { html: R`<div class="step"><b class="n">2</b><span>Trừ dòng 1 cho dòng 2, 3, 4:</span></div>$$\Delta=\det\begin{pmatrix}1&0&2&1\\1&1&1&0\\-1&1&-1&0\\1&3&-1&0\end{pmatrix}$$`,
            say: "Bước hai, lấy dòng hai, ba, bốn trừ dòng một, định thức không đổi. Dòng hai thành một, một, một, không, đúng là AB. Dòng ba thành trừ một, một, trừ một, không, là AC. Dòng bốn thành một, ba, trừ một, không, là AE." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 4 chỉ còn $1$ ở dòng 1, dấu $(-1)^{1+4}=-1$:</span></div>$$\Delta=-\det\begin{pmatrix}1&1&1\\-1&1&-1\\1&3&-1\end{pmatrix}=-(-4)=4$$`,
            say: "Bước ba, khai triển theo cột bốn, chỉ còn số một ở dòng một, mang dấu trừ. Định thức cấp ba còn lại chính là tích hỗn hợp của AB, AC, AE, bằng trừ bốn như cách một. Vậy định thức cấp bốn bằng trừ của trừ bốn, là bốn." },
          { html: R`<div class="step"><b class="n">4</b><span>$V=\dfrac{|4|}6=\dfrac23$ ✔</span></div>`,
            say: "Bước bốn, thể tích bằng một phần sáu nhân bốn, bằng hai phần ba. Đúng. Em thấy cách này thực chất quay về cách một sau khi trừ dòng, nên đi thi không cần dùng. Nó có ích khi muốn thử lại hoặc khi đề yêu cầu viết bằng định thức." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý a</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 hỗn hợp</td><td>Ch. I §3.7, §4.2</td><td>≈ 3 phút</td><td>an toàn</td></tr><tr><td>2 mặt (ABC)</td><td>Ch. I §4.2</td><td>≈ 2 phút</td><td>🏆 trình bày</td></tr><tr><td>3 $z=x+1$</td><td>Ch. I §2.3, §4.2</td><td>≈ 30 giây</td><td>nhìn ra</td></tr><tr><td>4 thẳng hàng</td><td>Ch. I §1.3</td><td>≈ 1 phút</td><td>chỉ đồng phẳng</td></tr></table>`,
            say: "Bảng ý a. Cách một tích hỗn hợp khoảng ba phút, an toàn. Cách hai viết mặt rồi thử D khoảng hai phút, nên dùng để trình bày. Cách ba nhìn quan hệ z bằng x cộng một chỉ ba mươi giây nếu nhận ra. Cách bốn khoảng một phút, nhưng chỉ xong phần đồng phẳng." },
          { html: R`<table class="mini"><tr><td><b>Ý b</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 hỗn hợp</td><td>Ch. I §3.7</td><td>≈ 1 phút</td><td>🏆 luôn</td></tr><tr><td>2 $\frac13 Sd$</td><td>Ch. I §3.6, §4.3</td><td>≈ 2 phút</td><td>cần $S$, $d$</td></tr><tr><td>3 cấp 4</td><td>Ch. V §3.1, §4.5</td><td>≈ 4 phút</td><td>thử lại</td></tr></table>`,
            say: "Bảng ý b. Cách một một phút, dùng lại AB nhân AC, nên chọn luôn. Cách hai hai phút, dùng khi đề hỏi thêm diện tích đáy hay chiều cao. Cách ba định thức cấp bốn, bốn phút, chỉ để thử lại." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 2</b> (Cách 3 nếu nhìn ra, nhớ nói $A,B,C$ không thẳng hàng). b) <b>Cách 1</b>.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Tính $\overrightarrow{AB}\times\overrightarrow{AC}$ <b>một lần</b>: dùng cho mặt phẳng, đồng phẳng, thể tích.</div>`,
            say: "Kết luận cho bài này: ý a chọn cách hai, hoặc cách ba nếu nhìn ra và nhớ nói A, B, C không thẳng hàng. Ý b chọn cách một. Quy tắc chung: tính AB nhân AC một lần duy nhất, rồi dùng cho phương trình mặt, kiểm tra đồng phẳng và thể tích." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Liếc trước khi tính</span>Tìm biểu thức như $z-x$, $x+y$ không đổi ở mọi điểm.<br>Thử chéo b): hai cách cùng ra $\frac23$ ✔</div>`,
            say: "Mẹo thứ nhất. Trước khi tính, liếc xem có biểu thức nào như z trừ x, hay x cộng y, không đổi ở mọi điểm. Nếu có thì đó là phương trình mặt phẳng. Mẹo thứ hai, thử chéo ý b bằng cách tính lại theo diện tích đáy nhân chiều cao, hai cách cùng ra hai phần ba là yên tâm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — rút gọn pháp tuyến</span>Viết mặt phẳng: dùng $(1,0,-1)$ được.<br>Tính <b>thể tích, diện tích</b>: phải dùng vector gốc $(-2,0,2)$.</div>`,
            say: "Bẫy thứ nhất, rút gọn vector pháp tuyến. Khi viết mặt phẳng thì rút thành một, không, trừ một là được. Nhưng khi tính thể tích hoặc diện tích phải dùng vector gốc trừ hai, không, hai. Nếu dùng vector rút gọn, thể tích sai đi một nửa về độ lớn, ra một phần ba thay vì hai phần ba." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 · 3</span>• Lấy $D$ thay $C$ để tìm pháp tuyến: $\overrightarrow{AB}\times\overrightarrow{AD}=\vec O$.<br>• Quên trị tuyệt đối hoặc quên chia $6$ khi tính thể tích.</div>`,
            say: "Bẫy thứ hai: chọn D thay vì C để tìm pháp tuyến, khi đó AB nhân AD bằng vector không, mất pháp tuyến vì ba điểm thẳng hàng. Bẫy thứ ba: quên trị tuyệt đối ra thể tích âm, hoặc quên chia sáu ra bốn, là thể tích hình hộp chứ không phải tứ diện." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài bổ sung 4", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $A,B,C,D$ đồng phẳng; mặt $x-z+1=0$.<br>b) $V_{ABCE}=\dfrac23$.</div>`,
            say: "Tóm tắt. Ý a: bốn điểm A, B, C, D đồng phẳng, mặt phẳng chứa chúng là x trừ z cộng một bằng không. Ý b: thể tích tứ diện A, B, C, E bằng hai phần ba. Em hãy tự làm lại bài không nhìn video rồi đối chiếu hai đáp số này." },
          { html: R`<div class="callout">🎯 Đề thi: tính $\overrightarrow{AB}\times\overrightarrow{AC}$ trước, rồi mặt phẳng, thử $D$, thể tích với $E$. Để ý quan hệ tọa độ và ba điểm thẳng hàng.</div>`,
            say: "Chiến lược thi: tính AB nhân AC trước tiên, viết mặt phẳng, thử điểm còn lại, rồi dùng tiếp vector đó cho thể tích. Đồng thời để ý quan hệ giữa các tọa độ và các ba điểm thẳng hàng, chúng rút ngắn lời giải rất nhiều. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
