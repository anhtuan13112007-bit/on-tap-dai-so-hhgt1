/* Video giải bài — Chương 1, d5: Dạng 5 — ví dụ mẫu (tích hỗn hợp: tìm m để ba vector đồng phẳng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d5"] = {
    id: "g-d5", title: "Dạng 5 — Tích hỗn hợp: đồng phẳng, thể tích, hướng thuận và nghịch", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 5 — Ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm $m$ để $\vec u=(1,1,m)$, $\vec v=(0,1,1)$, $\vec w=(1,0,2)$ đồng phẳng.</div>`,
            say: "Chào em. Đây là video về dạng năm của chương một: tích hỗn hợp, dùng để xét đồng phẳng, tính thể tích và xét hướng thuận nghịch. Ví dụ mẫu như sau. Cho ba vector u bằng một, một, m; v bằng không, một, một; w bằng một, không, hai. Tìm m để ba vector này đồng phẳng. Thầy sẽ dạy cả dạng trước, rồi giải ví dụ bằng bốn cách." },
          { html: R`<div class="chips"><span class="chip c1">$\vec u$ chứa tham số $m$</span><span class="chip c2">$\vec v,\vec w$ toàn số</span><span class="chip c3">hỏi: đồng phẳng</span></div><div class="callout">“Đồng phẳng” nghĩa là: đặt chung gốc thì cả ba vector cùng nằm trên một mặt phẳng.</div>`,
            say: "Thầy gạch chân dữ kiện. Tham số m chỉ nằm trong vector u, còn v và w là hai vector toàn số. Câu hỏi là đồng phẳng. Ba vector đồng phẳng nghĩa là nếu ta đặt cả ba vào chung một điểm gốc, thì chúng cùng nằm trên một mặt phẳng. Khi đó chúng không dựng được một cái hộp có chiều cao, cái hộp bị bẹp." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Khi nào dùng tích hỗn hợp", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">3 vector (4 điểm) đồng phẳng?</span></div><div class="chips"><span class="chip c2">Thể tích hình hộp, tứ diện</span></div><div class="chips"><span class="chip c3">Hệ thuận hay nghịch?</span></div>`,
            say: "Nhận diện dạng. Em dùng tích hỗn hợp khi đề hỏi một trong ba việc. Một là kiểm tra ba vector, hoặc bốn điểm, có đồng phẳng hay không. Hai là tính thể tích hình hộp hoặc thể tích tứ diện. Ba là xét hệ ba vector là thuận hay nghịch. Cả ba câu hỏi đều trả lời được chỉ bằng một con số duy nhất." },
          { html: R`<div class="box sum"><span class="lbl">Quy trình chung của dạng</span><div class="step"><b class="n">1</b><span>Tính số $(\vec u,\vec v,\vec w)$ — định thức cấp 3.</span></div><div class="step"><b class="n">2</b><span>Bằng $0$ ⇒ đồng phẳng; khác $0$ ⇒ xét dấu (thuận, nghịch).</span></div><div class="step"><b class="n">3</b><span>Lấy trị tuyệt đối ⇒ thể tích hộp; chia $6$ ⇒ tứ diện.</span></div></div>`,
            say: "Quy trình chung có ba bước. Bước một, tính tích hỗn hợp của ba vector, đó là một định thức cấp ba. Bước hai, nếu bằng không thì đồng phẳng, còn khác không thì xem dấu để biết thuận hay nghịch. Bước ba, lấy trị tuyệt đối để được thể tích hình hộp, rồi chia sáu để được thể tích tứ diện. Em thuộc ba bước này là làm được cả dạng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: định thức cấp 3</span><span class="chip c2">Cách 2: nhân hai vector số trước</span></div><div class="chips"><span class="chip c3">Cách 3: biểu diễn $\vec u$ qua $\vec v,\vec w$</span><span class="chip c4">Cách 4: khử Gauss, hạng</span></div>`,
            say: "Với ví dụ này ta có bốn cách. Cách một, khai triển định thức cấp ba. Cách hai, tính tích hữu hướng của hai vector toàn số trước rồi mới nhân với vector chứa tham số. Cách ba, viết u thành tổ hợp của v và w. Cách bốn, khử Gauss rồi đòi hạng nhỏ hơn ba. Ta làm đủ cả bốn để thấy cách nào nhanh nhất khi đi thi." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Tích hỗn hợp và các công cụ của từng cách", scenes: [
        { title: "Định nghĩa, tính chất, ý nghĩa hình học", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. I §3.7 — Định nghĩa</span>$(\vec u,\vec v,\vec w)=\langle\vec u\times\vec v,\ \vec w\rangle$ là một <b>số</b>.</div>$$(\vec u,\vec v,\vec w)=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}$$`,
            say: "Lý thuyết, chương một mục ba chấm bảy. Tích hỗn hợp của u, v, w là tích hữu hướng của u với v, rồi nhân vô hướng với w. Kết quả là một số, không phải một vector. Về tọa độ, nó chính là định thức cấp ba, trong đó dòng một là tọa độ của u, dòng hai là tọa độ của v, dòng ba là tọa độ của w. Nhớ viết đúng thứ tự ba dòng." },
          { html: R`<div class="box thm"><span class="lbl">Đồng phẳng · thể tích</span>Đồng phẳng $\iff(\vec u,\vec v,\vec w)=0$.<br>$V_{\text{hộp}}=|(\vec u,\vec v,\vec w)|$<br>$V_{\text{tứ diện}}=\tfrac16|(\vec u,\vec v,\vec w)|$</div>`,
            say: "Ý nghĩa hình học. Trị tuyệt đối của tích hỗn hợp bằng thể tích hình hộp dựng trên ba vector, tức là diện tích đáy nhân chiều cao. Ba vector đồng phẳng thì chiều cao bằng không, hộp bẹp, thể tích bằng không. Vì vậy đồng phẳng khi và chỉ khi tích hỗn hợp bằng không. Còn tứ diện dựng trên ba cạnh đó có thể tích bằng một phần sáu hình hộp." },
          { html: R`<div class="box def"><span class="lbl">Thuận · nghịch</span>$(\vec u,\vec v,\vec w)>0$: hệ <b>thuận</b>.<br>$(\vec u,\vec v,\vec w)\lt0$: hệ <b>nghịch</b>.</div><div class="callout">Đổi chỗ hai vector ⇒ đổi dấu. Hoán vị vòng quanh ⇒ giữ nguyên.</div>`,
            say: "Dấu của tích hỗn hợp cho biết hướng. Dương thì hệ ba vector là thuận, giống quy tắc bàn tay phải của ba trục tọa độ. Âm thì hệ nghịch. Hai tính chất cần nhớ. Đổi chỗ hai vector thì tích hỗn hợp đổi dấu. Còn hoán vị vòng quanh, tức là u, v, w thành v, w, u, thì giá trị giữ nguyên. Tính chất thứ hai sẽ dùng trong cách hai." },
          { html: R`<div class="box ex"><span class="lbl">Bốn điểm $A,B,C,D$</span>Chọn gốc chung $A$, xét $\left(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)$.<br>Bằng $0$ ⇔ bốn điểm đồng phẳng.<br>Khác $0$ ⇒ $V_{ABCD}=\tfrac16|\cdot|$.</div>`,
            say: "Cũng trong dạng này, khi đề cho bốn điểm thay vì ba vector, em chọn một điểm làm gốc chung, ví dụ A, rồi lập ba vector AB, AC, AD. Tích hỗn hợp bằng không thì bốn điểm đồng phẳng. Khác không thì đó là một tứ diện thật, thể tích bằng một phần sáu trị tuyệt đối. Đừng lấy ba vector không chung gốc, kết quả sẽ sai." },
          { html: R`<div class="box thm"><span class="lbl">Cách 3 — Ch. I §4.2 · Ch. III §2.1, §2.2</span>Nếu $\vec v,\vec w$ <b>không cùng phương</b> thì: $\vec u,\vec v,\vec w$ đồng phẳng $\iff$ có $\alpha,\beta$ với $\vec u=\alpha\vec v+\beta\vec w$.</div>`,
            say: "Lý thuyết cho cách ba. Chương một mục bốn chấm hai và chương ba mục hai chấm một, hai chấm hai. Nếu v và w không cùng phương thì chúng căng ra một mặt phẳng. Khi đó u nằm trong mặt phẳng ấy đúng khi u là tổ hợp tuyến tính của v và w, nghĩa là có hai số alpha, beta sao cho u bằng alpha v cộng beta w." },
          { html: R`<div class="box thm"><span class="lbl">Cách 4 — Ch. II §2.9 · Ch. III §2.6</span>Hạng của hệ ba vector $=$ số dòng khác $0$ sau khi khử Gauss.<br>Đồng phẳng ⇔ hạng $\lt 3$.</div>`,
            say: "Lý thuyết cho cách bốn. Chương hai mục hai chấm chín và chương ba mục hai chấm sáu. Hạng của hệ vector là số vector độc lập tuyến tính tối đa, tính bằng cách xếp chúng thành dòng rồi khử Gauss và đếm số dòng khác không. Ba vector trong không gian đồng phẳng đúng khi hạng nhỏ hơn ba, tức là chúng phụ thuộc tuyến tính." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Định thức cấp 3 bằng 0", title: "Khai triển theo dòng 1 (≈ 1 phút)", scenes: [
        { title: "Lập định thức và khai triển", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Lập định thức cấp 3 với ba dòng $\vec u,\vec v,\vec w$, khai triển, cho bằng $0$ rồi tìm $m$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Xếp tọa độ ba vector thành ba dòng của một định thức cấp ba, khai triển, cho kết quả bằng không rồi giải ra m. Chú ý dấu cộng, trừ, cộng khi khai triển theo dòng đầu. Làm xong em bấm tiếp để đối chiếu từng con số.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ba dòng lần lượt là $\vec u,\vec v,\vec w$:</span></div>$$D=\begin{vmatrix}1&1&m\\0&1&1\\1&0&2\end{vmatrix}$$`,
            say: "Bước một. Lập định thức D. Dòng một là u: một, một, m. Dòng hai là v: không, một, một. Dòng ba là w: một, không, hai. Điều kiện đồng phẳng là D bằng không. Ta khai triển D theo dòng một, mỗi phần tử nhân với định thức cấp hai còn lại sau khi xóa dòng và cột của nó, với dấu lần lượt cộng, trừ, cộng." },
          { html: R`<div class="step"><b class="n">2</b><span>Phần tử $1$ (cột 1), dấu $+$:</span></div>$$1\cdot\begin{vmatrix}1&1\\0&2\end{vmatrix}=1\cdot(1\cdot2-1\cdot0)=2$$`,
            say: "Bước hai, phần tử thứ nhất của dòng một là số một, mang dấu cộng. Xóa dòng một và cột một, còn lại hai dòng: một, một và không, hai. Định thức cấp hai bằng tích đường chéo chính trừ tích đường chéo phụ: một nhân hai trừ một nhân không, bằng hai. Nhân với một vẫn là hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Phần tử $1$ (cột 2), dấu $-$:</span></div>$$-1\cdot\begin{vmatrix}0&1\\1&2\end{vmatrix}=-1\cdot(0-1)=1$$`,
            say: "Bước ba, phần tử thứ hai của dòng một cũng là một, nhưng mang dấu trừ. Xóa dòng một và cột hai, còn lại không, một và một, hai. Định thức cấp hai bằng không nhân hai trừ một nhân một, bằng trừ một. Trừ một nhân với trừ một bằng cộng một. Đây là chỗ nhiều bạn quên đổi dấu nhất." },
          { html: R`<div class="step"><b class="n">4</b><span>Phần tử $m$ (cột 3), dấu $+$:</span></div>$$m\cdot\begin{vmatrix}0&1\\1&0\end{vmatrix}=m\cdot(0-1)=-m$$`,
            say: "Bước bốn, phần tử thứ ba của dòng một là m, mang dấu cộng. Xóa dòng một và cột ba, còn không, một và một, không. Định thức bằng không nhân không trừ một nhân một, bằng trừ một. Nhân với m được trừ m." },
          { html: R`<div class="step"><b class="n">5</b><span>Cộng ba số hạng:</span></div>$$D=2+1-m=3-m$$<div class="callout">$D=0\iff m=3$.</div><div class="box sum"><span class="lbl">Đáp số</span>$m=3$</div>`,
            say: "Bước năm, cộng ba số hạng: hai cộng một trừ m, bằng ba trừ m. Cho D bằng không: ba trừ m bằng không, suy ra m bằng ba. Vậy ba vector đồng phẳng khi và chỉ khi m bằng ba. Cách một khoảng một phút, và ta còn giữ được biểu thức ba trừ m để trả lời thêm câu hỏi về thể tích và hướng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhân hai vector toàn số trước", title: "Dùng hoán vị vòng quanh (≈ 1 phút)", scenes: [
        { title: "Tính tích hữu hướng rồi tích vô hướng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $\vec v\times\vec w$ (không có $m$), rồi nhân vô hướng với $\vec u$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Trước hết tính tích hữu hướng của v và w, vì hai vector này không chứa m. Sau đó nhân vô hướng kết quả với u. Đây là cách giữ tham số tới bước cuối cùng, rất ít nhầm.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Hoán vị vòng quanh:</span></div>$$(\vec u,\vec v,\vec w)=\langle\vec v\times\vec w,\ \vec u\rangle$$`,
            say: "Bước một. Theo tính chất hoán vị vòng quanh, tích hỗn hợp của u, v, w cũng bằng tích hỗn hợp của v, w, u, tức là tích hữu hướng v nhân w, rồi nhân vô hướng với u. Giá trị không đổi, không đổi dấu, vì ta chỉ xoay vòng chứ không đổi chỗ riêng hai vector nào." },
          { html: R`<div class="step"><b class="n">2</b><span>$\vec v=(0,1,1)$, $\vec w=(1,0,2)$:</span></div>$$\vec v\times\vec w=(2-0,\ 1-0,\ 0-1)$$$$\vec v\times\vec w=(2,1,-1)$$`,
            say: "Bước hai, tính v nhân w bằng quy tắc che cột. Thành phần thứ nhất: một nhân hai trừ một nhân không, bằng hai. Thành phần thứ hai: một nhân một trừ không nhân hai, bằng một. Thành phần thứ ba: không nhân không trừ một nhân một, bằng trừ một. Vậy v nhân w bằng hai, một, trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>Kiểm nhanh: vuông góc với cả hai.</span></div><div class="callout">$\langle(2,1,-1),(0,1,1)\rangle=0$<br>$\langle(2,1,-1),(1,0,2)\rangle=0$ ✔</div>`,
            say: "Bước ba, thử lại trong mười giây. Vector tích hữu hướng phải vuông góc với cả v và w. Với v: hai nhân không, cộng một nhân một, cộng trừ một nhân một, bằng không. Với w: hai nhân một, cộng một nhân không, cộng trừ một nhân hai, bằng không. Cả hai đều đúng, ta yên tâm đi tiếp." },
          { html: R`<div class="step"><b class="n">4</b><span>Nhân vô hướng với $\vec u=(1,1,m)$:</span></div>$$2\cdot1+1\cdot1-1\cdot m=3-m$$<div class="box sum"><span class="lbl">Đáp số</span>$3-m=0\iff m=3$</div>`,
            say: "Bước bốn. Nhân vô hướng vector hai, một, trừ một với u: hai nhân một, cộng một nhân một, trừ một nhân m, bằng ba trừ m. Cho bằng không được m bằng ba. Kết quả trùng cách một. Ưu điểm của cách này là tham số chỉ xuất hiện ở phép nhân cuối, nên khó sai dấu hơn." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Biểu diễn u qua v và w", title: "Giải từng thành phần (≈ 1 phút)", scenes: [
        { title: "Tìm α, β rồi suy ra m", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Viết $\vec u=\alpha\vec v+\beta\vec w$, so sánh từng tọa độ.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Viết u bằng alpha v cộng beta w, so sánh ba tọa độ, tìm alpha, beta từ hai phương trình dễ, rồi dùng phương trình còn lại để tìm m. Nhớ kiểm điều kiện v và w không cùng phương.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec v=(0,1,1)$ và $\vec w=(1,0,2)$ không tỉ lệ ⇒ không cùng phương.</span></div>`,
            say: "Bước một, kiểm điều kiện. Vector v có tọa độ đầu bằng không, còn w có tọa độ đầu bằng một, nên không vector nào là bội số của vector kia. Vậy v và w không cùng phương, chúng xác định một mặt phẳng. Do đó đồng phẳng tương đương với u là tổ hợp của v và w." },
          { html: R`<div class="step"><b class="n">2</b><span>$\alpha(0,1,1)+\beta(1,0,2)=(1,1,m)$</span></div>$$\begin{cases}\beta=1\\\alpha=1\\\alpha+2\beta=m\end{cases}$$`,
            say: "Bước hai, so sánh tọa độ. Vế trái bằng beta, alpha, alpha cộng hai beta. Vế phải là u, tức một, một, m. Tọa độ thứ nhất cho beta bằng một. Tọa độ thứ hai cho alpha bằng một. Tọa độ thứ ba cho alpha cộng hai beta bằng m. Hai phương trình đầu cho ngay alpha và beta mà không cần giải gì cả." },
          { html: R`<div class="step"><b class="n">3</b><span>$m=1+2\cdot1=3$, tức $\vec u=\vec v+\vec w$.</span></div><div class="box sum"><span class="lbl">Đáp số</span>$m=3$</div>`,
            say: "Bước ba. Thay alpha bằng một và beta bằng một: m bằng một cộng hai nhân một, bằng ba. Khi đó u chính là v cộng w. Đây là cách nhanh khi vector có nhiều số không, vì hệ tự giải được. Nhưng nó không cho giá trị thể tích hay dấu, nên chỉ hợp với câu hỏi đồng phẳng." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Khử Gauss, hạng nhỏ hơn 3", title: "Liên hệ chương II và III (≈ 2 phút)", scenes: [
        { title: "Xếp dòng và khử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Xếp dòng $\vec w,\vec v,\vec u$, khử Gauss, tìm $m$ để hạng nhỏ hơn 3.</div>`,
            say: "Cách bốn. Em hãy dừng video và thử làm theo cách này trước. Xếp w lên dòng đầu vì nó bắt đầu bằng số một, rồi v, rồi u. Khử dần cho đến khi có dạng bậc thang, sau đó xem khi nào dòng cuối trở thành không.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Ba dòng $\vec w,\vec v,\vec u$:</span></div>$$\begin{pmatrix}1&0&2\\0&1&1\\1&1&m\end{pmatrix}$$`,
            say: "Bước một. Lập ma trận với dòng một là w: một, không, hai; dòng hai là v: không, một, một; dòng ba là u: một, một, m. Đổi thứ tự các dòng không làm thay đổi hạng, nên ta được quyền chọn thứ tự tiện nhất cho việc khử." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3\to D_3-D_1$: $(0,1,m-2)$</span></div><div class="step"><b class="n">3</b><span>$D_3\to D_3-D_2$: $(0,0,m-3)$</span></div>`,
            say: "Bước hai, lấy dòng ba trừ dòng một: một trừ một bằng không, một trừ không bằng một, m trừ hai. Dòng ba mới là không, một, m trừ hai. Bước ba, lấy dòng ba trừ dòng hai: một trừ một bằng không, m trừ hai trừ một bằng m trừ ba. Dòng ba cuối cùng là không, không, m trừ ba." },
          { html: R`<div class="step"><b class="n">4</b><span>Hạng $\lt3\iff m-3=0$</span></div><div class="box sum"><span class="lbl">Đáp số</span>$m=3$</div>`,
            say: "Bước bốn. Hai dòng đầu đã khác không và có hai phần tử trụ. Hạng bằng ba khi m trừ ba khác không, và bằng hai khi m trừ ba bằng không. Đồng phẳng cần hạng nhỏ hơn ba, nên m bằng ba. Cách này dài hơn một chút, nhưng mở rộng được cho nhiều vector và nhiều chiều hơn, còn định thức cấp ba chỉ dùng cho đúng ba vector trong không gian." }
        ]}
      ]},

      /* ================= MỞ RỘNG ================= */
      { sec: "Mở rộng cả dạng", title: "Thể tích và hướng từ cùng một biểu thức", scenes: [
        { title: "Câu hỏi nối tiếp", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Từ $D=3-m$</span>$V_{\text{hộp}}=|3-m|$<br>$V_{\text{tứ diện}}=\dfrac{|3-m|}{6}$</div>`,
            say: "Bây giờ thấy sức mạnh của cả dạng. Ta đã có D bằng ba trừ m, nên nếu đề hỏi thêm thể tích hình hộp dựng trên u, v, w thì đó là trị tuyệt đối của ba trừ m. Thể tích tứ diện dựng trên ba cạnh ấy bằng trị tuyệt đối của ba trừ m, chia sáu. Không cần tính lại gì nữa." },
          { html: R`<div class="box def"><span class="lbl">Hướng của hệ</span>$m\lt3$ ⇒ $D>0$: <b>thuận</b>.<br>$m>3$ ⇒ $D\lt0$: <b>nghịch</b>.<br>$m=3$: đồng phẳng.</div>`,
            say: "Về hướng. Khi m nhỏ hơn ba thì D dương, hệ u, v, w là hệ thuận. Khi m lớn hơn ba thì D âm, hệ nghịch. Đúng tại m bằng ba thì D bằng không, ba vector đồng phẳng, không còn nói thuận hay nghịch nữa. Ba trường hợp này đều đọc từ cùng một biểu thức, chỉ cần xét dấu." },
          { html: R`<div class="box q"><span class="lbl">Tự kiểm tra</span>Thể tích hình hộp bằng $5$ thì $m=?$</div><div class="callout">$|3-m|=5$ ⇒ $m=-2$ hoặc $m=8$.</div>`,
            say: "Một câu tự luyện. Nếu đề cho thể tích hình hộp bằng năm thì m bằng bao nhiêu? Ta giải trị tuyệt đối của ba trừ m bằng năm. Có hai khả năng: ba trừ m bằng năm, được m bằng trừ hai; hoặc ba trừ m bằng trừ năm, được m bằng tám. Lỗi hay gặp là quên mất nghiệm thứ hai vì bỏ trị tuyệt đối.", wait: 60 }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 định thức</td><td>Ch. I §3.7<br>Ch. V §3.2</td><td>≈ 1 phút</td><td>🏆 mọi câu</td></tr><tr><td>2 nhân số trước</td><td>Ch. I §3.6, §3.7</td><td>≈ 1 phút</td><td>$m$ ở 1 vector</td></tr><tr><td>3 tổ hợp</td><td>Ch. I §4.2<br>Ch. III §2.1</td><td>≈ 1 phút</td><td>chỉ đồng phẳng</td></tr><tr><td>4 Gauss</td><td>Ch. II §2.9<br>Ch. III §2.6</td><td>≈ 2 phút</td><td>nhiều vector</td></tr></table>`,
            say: "Bảng so sánh. Cách một, định thức, khoảng một phút, dùng được cho mọi câu hỏi. Cách hai, nhân hai vector số trước, cũng khoảng một phút, hợp khi tham số chỉ nằm ở một vector. Cách ba, viết tổ hợp, khoảng một phút, chỉ trả lời được câu đồng phẳng. Cách bốn, khử Gauss, khoảng hai phút, hợp khi có nhiều vector hoặc số chiều lớn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> hoặc <b>Cách 3</b> (nhiều số $0$ nên nhẩm được).</div>`,
            say: "Với ví dụ này, em chọn cách một hoặc cách ba, vì các vector có nhiều số không nên nhẩm rất nhanh. Cách một an toàn hơn khi trình bày, chỉ cần viết định thức, khai triển, cho bằng không. Cách ba thì đẹp nhưng nhớ nêu điều kiện v và w không cùng phương, nếu thiếu sẽ bị trừ điểm." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Hỏi <b>thể tích</b> / <b>thuận nghịch</b> ⇒ cần giá trị định thức (Cách 1, 2).<br>Chỉ hỏi <b>đồng phẳng</b> ⇒ Cách 3 khi nhìn ra tổ hợp.<br>Tham số ở 1 vector ⇒ Cách 2.<br>Bốn điểm ⇒ ba vector <b>chung gốc</b>.</div>`,
            say: "Quy tắc chung cho cả dạng. Nếu đề hỏi thể tích hoặc thuận nghịch thì bắt buộc cần giá trị của định thức, nên dùng cách một hoặc hai. Nếu chỉ hỏi đồng phẳng và em nhìn ra tổ hợp thì dùng cách ba. Tham số chỉ nằm ở một vector thì cách hai rất tiện. Gặp bốn điểm, luôn lập ba vector chung gốc trước." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại — 10 giây</span>$m=3$: $\vec v+\vec w=(1,1,3)=\vec u$ ✔<br>Một vector là tổng hai vector kia ⇒ đồng phẳng.</div>`,
            say: "Mẹo thử lại. Thay m bằng ba vào u, được một, một, ba. Cộng v với w: không cộng một bằng một, một cộng không bằng một, một cộng hai bằng ba. Đúng bằng u. Một vector là tổng của hai vector còn lại thì chắc chắn ba vector đồng phẳng. Mười giây là đủ để yên tâm về đáp số." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Khai triển khéo</span>Chọn dòng hoặc cột <b>nhiều số $0$</b> nhất. Ở đây cột 1 có một số $0$:<br>$D=1\cdot(2-0)+1\cdot(1-m)$</div>`,
            say: "Mẹo thứ hai, khai triển theo dòng hoặc cột có nhiều số không nhất để bớt tính. Ở đây cột một chỉ có hai phần tử khác không. Khai triển theo cột một: một nhân hai trừ không, cộng một nhân một trừ m, ra hai cộng một trừ m, vẫn bằng ba trừ m. Trùng kết quả, cũng là một cách thử lại." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên dấu $-$ ở số hạng giữa.<br>• Đổi chỗ hai vector ⇒ đổi dấu: không ảnh hưởng đồng phẳng, thể tích, nhưng sai kết luận thuận nghịch.<br>• Quên chia $6$ cho tứ diện.<br>• Bốn điểm mà lấy vector không chung gốc.</div>`,
            say: "Các bẫy hay gặp. Một, quên dấu trừ ở số hạng giữa khi khai triển. Hai, đổi chỗ hai vector làm định thức đổi dấu. Điều này không ảnh hưởng đến đồng phẳng hay thể tích, nhưng làm sai kết luận thuận nghịch. Ba, quên chia sáu khi tính thể tích tứ diện. Bốn, với bốn điểm mà lấy các vector không chung gốc." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ dạng 5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$(\vec u,\vec v,\vec w)=3-m$<br>Đồng phẳng ⇔ $m=3$.</div>`,
            say: "Tóm tắt. Tích hỗn hợp của u, v, w bằng ba trừ m. Ba vector đồng phẳng khi và chỉ khi m bằng ba. Khi m khác ba, thể tích hình hộp là trị tuyệt đối của ba trừ m, thể tích tứ diện bằng một phần sáu số đó, và dấu của ba trừ m cho biết hệ thuận hay nghịch." },
          { html: R`<div class="callout">🎯 Một con số, ba câu trả lời: <b>bằng 0</b> (đồng phẳng) · <b>trị tuyệt đối</b> (thể tích) · <b>dấu</b> (thuận, nghịch).</div>`,
            say: "Hãy nhớ công thức một con số, ba câu trả lời. Con số bằng không cho biết đồng phẳng. Trị tuyệt đối cho thể tích. Dấu cho hướng thuận nghịch. Em tự làm lại ví dụ này không nhìn video, rồi thử các bài bổ sung bốn và sáu cùng dạng tích hỗn hợp để quen với trường hợp bốn điểm và tứ diện." }
        ]}
      ]}
    ]
  };
})();
