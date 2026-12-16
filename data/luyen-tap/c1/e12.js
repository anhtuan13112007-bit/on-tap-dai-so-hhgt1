/* Video giải bài — Chương 1, e12: Bài 12 — Giáo trình (điều kiện đại số ⇔ điều kiện hình học) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e12"] = {
    id: "g-e12", title: "Bài 12 — Điều kiện đại số tương đương điều kiện hình học (thẳng hàng, đồng quy, đồng phẳng)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 12 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm điều kiện đại số tương đương điều kiện hình học:<br>a) Các điểm $M_i(x_i,y_i)$ trong mặt phẳng, $i=1,2,3$, cùng nằm trên một đường thẳng.<br>b) Các đường thẳng $A_ix+B_iy+C_i=0$, $i=1,2,3$, đồng qui.<br>c) Các đường thẳng như ở b) tạo nên một tam giác.<br>d) Các điểm $M_i(x_i,y_i,z_i)$ trong không gian, $i=1,2,3$, cùng nằm trên một mặt phẳng.<br>e) Các mặt phẳng $A_ix+B_iy+C_iz+D_i=0$, $i=1,2,3$, đồng qui.</div>`,
            say: "Chào em. Đây là video bài mười hai, chương một. Năm ý, và đây là bài lý thuyết: không có số cụ thể, em phải viết ra điều kiện đại số tương đương điều kiện hình học. Ý a: ba điểm thẳng hàng. Ý b: ba đường thẳng đồng quy. Ý c: ba đường thẳng tạo thành tam giác. Ý d: các điểm trong không gian đồng phẳng. Ý e: ba mặt phẳng đồng quy." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về đề ở ý d)</span>Đề in $i=1,2,3$: ba điểm <b>luôn</b> đồng phẳng. Có lẽ đề muốn $i=1,2,3,4$. Ta <b>giữ nguyên đề</b> và trả lời cả hai trường hợp: 3 điểm và 4 điểm.</div><div class="chips"><span class="chip c1">5 ý a–e</span><span class="chip c2">1 ý tưởng</span><span class="chip c3">2 cách trình bày</span></div>`,
            say: "Thầy gạch chân một điều ở ý d. Đề in i bằng một, hai, ba, tức chỉ ba điểm, mà ba điểm luôn đồng phẳng. Có lẽ đề muốn bốn điểm. Thầy giữ nguyên đề và trả lời cả hai trường hợp, ba điểm và bốn điểm. Cả năm ý chỉ có một ý tưởng, nhưng trình bày được bằng hai cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — điều kiện đại số tương đương điều kiện hình học", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: đại số ⇔ hình học</span><span class="chip c2">cùng phương · đồng phẳng</span></div><table class="mini"><tr><td><b>Ý</b></td><td><b>Hình học</b></td><td><b>Đại số</b></td></tr><tr><td>a)</td><td>3 điểm thẳng hàng</td><td>$\det_{2\times2}=0$</td></tr><tr><td>b), c)</td><td>3 đường đồng quy / tam giác</td><td>$\det_{3\times3}=0$ / $\neq0$</td></tr><tr><td>d)</td><td>điểm đồng phẳng</td><td>$\det=0$</td></tr><tr><td>e)</td><td>3 mặt đồng quy</td><td>$\det\neq0$</td></tr></table>`,
            say: "Đây là dạng tám: điều kiện đại số tương đương điều kiện hình học. Đáp số luôn là một định thức bằng không hoặc khác không. Bản đồ cả bài: ý a, định thức cấp hai bằng không. Ý b, định thức cấp ba bằng không. Ý c, tam giác, định thức cấp ba khác không kèm điều kiện từng cặp cắt nhau. Ý d, định thức bằng không. Ý e, định thức khác không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Ch. I — tích hữu hướng, tích hỗn hợp</span><span class="chip c2">Cách 2: Ch. V, Ch. II — định thức, Cramer, hạng</span></div><div class="box warn"><span class="lbl">Nói thẳng</span>Mỗi ý chỉ có <b>một ý tưởng</b>: cùng phương / đồng phẳng $\iff$ định thức $=0$. Hai cách khác nhau ở <b>cách trình bày</b>, không phải hai lời giải khác hẳn.</div>`,
            say: "Về số cách giải, thầy nói thẳng. Mỗi ý chỉ có một ý tưởng: cùng phương hoặc đồng phẳng tương đương định thức bằng không. Hai cách khác nhau ở cách trình bày. Cách một dùng chương một, tích hữu hướng và tích hỗn hợp. Cách hai dùng chương năm và chương hai, định thức, công thức Cramer và hạng ma trận. Thầy không bịa thêm cách nào khác." },
          { html: R`<div class="box q"><span class="lbl">Mục tiêu video</span>Nhớ <b>một khuôn</b> cho cả năm ý, hiểu vì sao đúng, và nhớ <b>điều kiện loại trừ</b> (ba đường song song, đề ba điểm…) — đó là chỗ hay mất điểm.</div>`,
            say: "Mục tiêu có ba điều: nhớ một khuôn chung, hiểu vì sao đúng vì đề thi thường hỏi chứng minh, và nhớ các điều kiện loại trừ như ba đường song song. Ở mỗi ý, em hãy dừng video và tự làm trước." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ của Ch. I, II, V", scenes: [
        { title: "Từ tích hữu hướng đến Kronecker–Capelli", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — tích hữu hướng</span>$\vec u\parallel\vec v\iff\vec u\times\vec v=\vec O$. Trong mặt phẳng ($z=0$): $$\vec u\times\vec v=(0,0,\ u_1v_2-u_2v_1)$$ nên $\vec u\parallel\vec v\iff u_1v_2-u_2v_1=0$.</div>`,
            say: "Lý thuyết một, chương một mục ba chấm sáu. Hai vector cùng phương khi và chỉ khi tích hữu hướng bằng vector không. Trong mặt phẳng, coi z bằng không, tích hữu hướng chỉ còn thành phần cuối là u một v hai trừ u hai v một. Vậy cùng phương tương đương định thức cấp hai bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.7 — tích hỗn hợp</span>$(\vec u,\vec v,\vec w)=\langle\vec u\times\vec v,\vec w\rangle=\det$ của ba vector tọa độ. $=0\iff$ ba vector <b>đồng phẳng</b>; $|\cdot|=$ thể tích hình hộp.</div>`,
            say: "Lý thuyết hai, chương một mục ba chấm bảy. Tích hỗn hợp của ba vector bằng định thức cấp ba các tọa độ. Nó bằng không khi và chỉ khi ba vector đồng phẳng. Giá trị tuyệt đối của nó là thể tích hình hộp dựng trên ba vector." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Cramer · §4.3 — hạng</span>$\det A\neq0\Rightarrow x_i=\dfrac{\det A_i}{\det A}$ ($A_i$: thay cột $i$ bởi cột $b$).<br>$\operatorname{rank}A=n\iff\det A\neq0$ (ma trận vuông cấp $n$).</div>`,
            say: "Lý thuyết ba, chương năm. Mục bốn chấm hai, Cramer: hệ vuông có định thức khác không thì nghiệm x i bằng định thức A i chia định thức A, trong đó A i là A thay cột i bởi cột vế phải. Mục bốn chấm ba: ma trận vuông cấp n có hạng n khi và chỉ khi định thức khác không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 — Kronecker–Capelli</span>$Ax=b$ có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A\mid b)$.<br><span class="hl">Lớp 9–10:</span> hệ 2 ẩn có nghiệm duy nhất $\iff A_1B_2-A_2B_1\neq0$. <span class="hl">Ch. V §4.5:</span> $|\det|=$ diện tích, thể tích.</div>`,
            say: "Lý thuyết bốn, chương hai mục ba chấm sáu, Kronecker và Capelli: hệ có nghiệm khi và chỉ khi hạng ma trận hệ số bằng hạng ma trận mở rộng. Thêm hai kiến thức nhỏ. Lớp chín, mười: hệ hai ẩn có nghiệm duy nhất khi A một B hai trừ A hai B một khác không. Chương năm mục bốn chấm năm: giá trị tuyệt đối định thức bằng diện tích hoặc thể tích." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: định thức cấp 2", title: "Ba điểm thẳng hàng ⇔ hai vector cùng phương (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$M_1,M_2,M_3$ thẳng hàng $\iff$ hai vector nào cùng phương? Viết điều kiện bằng một biểu thức đại số.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: chọn hai vector chung gốc M một, viết tọa độ, rồi dùng điều kiện cùng phương bằng định thức cấp hai. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{M_1M_2}=(x_2-x_1,\ y_2-y_1)$, $\ \overrightarrow{M_1M_3}=(x_3-x_1,\ y_3-y_1)$</span></div><div class="callout">Hai vector chung điểm $M_1$: cùng phương $\iff$ ba điểm thẳng hàng.</div>`,
            say: "Bước một: lập hai vector chung gốc M một, tọa độ bằng ngọn trừ gốc. Vector M một M hai là x hai trừ x một, y hai trừ y một. Vector M một M ba là x ba trừ x một, y ba trừ y một. Hai vector này chung điểm M một, nên chúng cùng phương khi và chỉ khi ba điểm thẳng hàng. Hai chiều đều đúng." },
          { html: R`<div class="step"><b class="n">2</b><span>Cùng phương $\iff$ định thức cấp 2 $=0$ (Ch. I §3.6)</span></div>$$(x_2-x_1)(y_3-y_1)-(x_3-x_1)(y_2-y_1)=0$$<div class="callout">Đáp số ý a): đường chéo chính trừ đường chéo phụ.</div>`,
            say: "Bước hai: hai vector trong mặt phẳng cùng phương khi và chỉ khi định thức cấp hai bằng không, theo chương một. Khai triển, đường chéo chính trừ đường chéo phụ: x hai trừ x một nhân y ba trừ y một, trừ x ba trừ x một nhân y hai trừ y một, bằng không. Đây là đáp số ý a." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ số</span>$M_1(1,1)$, $M_2(3,2)$, $M_3(5,3)$: vector $(2,1),(4,2)$. $$2\cdot2-4\cdot1=0\ ✔$$ Đổi $M_3(5,4)$: vector $(4,3)$, $2\cdot3-4\cdot1=2\neq0$ — không thẳng hàng.</div>`,
            say: "Thử với số. Ba điểm một một, ba hai, năm ba. Hai vector là hai một và bốn hai. Hai nhân hai bằng bốn, trừ bốn nhân một bằng bốn, kết quả không, thẳng hàng. Đổi điểm thứ ba thành năm bốn, vector là bốn ba. Hai nhân ba bằng sáu, trừ bốn, bằng hai, khác không, không thẳng hàng. Cách một mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: định thức cấp 3 có cột số 1", title: "Thêm cột 1 — cũng là diện tích tam giác (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập định thức cấp 3 với mỗi dòng $(x_i,y_i,1)$. Trừ dòng 1 cho dòng 2 và 3, khai triển theo cột 3. Có ra đúng Cách 1 không?</div>`,
            say: "Ý a, cách hai. Em hãy dừng video và thử làm theo cách này trước. Lập định thức cấp ba, mỗi dòng gồm x i, y i và số một. Trừ dòng một cho dòng hai và dòng ba, rồi khai triển theo cột ba. Em xem kết quả có trùng cách một không.", wait: 60 },
          { html: R`$$\Delta=\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix}=\begin{vmatrix}x_1&y_1&1\\x_2-x_1&y_2-y_1&0\\x_3-x_1&y_3-y_1&0\end{vmatrix}$$<div class="callout">$D_2\to D_2-D_1$, $D_3\to D_3-D_1$ không đổi định thức (Ch. V).</div>`,
            say: "Bước một. Delta là định thức cấp ba với cột cuối toàn số một. Trừ dòng một cho dòng hai và dòng ba: phép này không đổi định thức theo chương năm. Dòng hai mới là x hai trừ x một, y hai trừ y một, không. Dòng ba mới là x ba trừ x một, y ba trừ y một, không. Cột ba chỉ còn một số một ở dòng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Khai triển theo cột 3: ô $(1,3)$, dấu $(-1)^{1+3}=+$</span></div>$$\Delta=\begin{vmatrix}x_2-x_1&y_2-y_1\\x_3-x_1&y_3-y_1\end{vmatrix}$$<div class="callout">Trùng Cách 1 ⇒ thẳng hàng $\iff\Delta=0$.</div>`,
            say: "Bước hai: khai triển theo cột ba. Chỉ ô dòng một cột ba khác không, bằng một, dấu cộng. Phần còn lại là định thức con cấp hai, chính là định thức của cách một. Vậy ba điểm thẳng hàng khi và chỉ khi định thức cấp ba delta bằng không. Hai cách thực chất là một." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ số</span>$\begin{vmatrix}1&1&1\\3&2&1\\5&3&1\end{vmatrix}$: tích xuôi $2+9+5=16$; tích ngược $10+3+3=16$. $\Delta=0$ ✔.</div><div class="box sum"><span class="lbl">Ý nghĩa</span>$\frac12|\Delta|=$ diện tích tam giác $M_1M_2M_3$ (Ch. V §4.5): thẳng hàng $\iff$ diện tích $0$.</div>`,
            say: "Ví dụ số, Sarrus. Tích xuôi: một nhân hai nhân một bằng hai; ba nhân ba nhân một bằng chín; năm nhân một nhân một bằng năm; tổng mười sáu. Tích ngược: một nhân hai nhân năm bằng mười; một nhân ba nhân một bằng ba; một nhân một nhân ba bằng ba; tổng mười sáu. Hiệu bằng không. Ý nghĩa: một nửa giá trị tuyệt đối delta là diện tích tam giác, nên thẳng hàng là diện tích bằng không." }
        ]}
      ]},

      /* ================= Ý b), c) CÁCH 1 ================= */
      { sec: "Ý b), c) — Cách 1: vector vuông góc, tích hỗn hợp (Ch. I)", title: "Đồng quy ⇔ ba vector hệ số đồng phẳng (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $\vec a_i=(A_i,B_i,C_i)$. Điểm chung $(x_0,y_0)$ cho tích vô hướng nào bằng 0? Từ đó suy ra tích hỗn hợp nào bằng 0.</div>`,
            say: "Ý b và c, cách một. Em hãy dừng video và thử làm theo cách này trước. Đặt vector a i có ba thành phần A i, B i, C i. Nếu ba đường có điểm chung x không, y không, thì tích vô hướng của a i với vector x không, y không, một bằng bao nhiêu, và ba vector a i có tính chất gì.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$(x_0,y_0)\in$ đường $i\iff A_ix_0+B_iy_0+C_i=0\iff\langle\vec a_i,\vec w\rangle=0$, với $\vec w=(x_0,y_0,1)$.</span></div><div class="callout">$\vec w\neq\vec O$ vuông góc với cả $\vec a_1,\vec a_2,\vec a_3$ ⇒ ba vector nằm trong <b>một mặt phẳng qua gốc</b> ⇒ đồng phẳng ⇒ tích hỗn hợp $=0$ (Ch. I §3.7).</div>`,
            say: "Bước một. Điểm x không, y không nằm trên đường thứ i khi A i x không cộng B i y không cộng C i bằng không. Vế trái là tích vô hướng của a i với vector w bằng x không, y không, một. Số một ở cuối giúp hằng số C i xuất hiện đúng chỗ. Vậy w khác không vuông góc với cả ba vector a i, nên ba vector cùng nằm trong một mặt phẳng qua gốc, tức đồng phẳng, tích hỗn hợp bằng không." },
          { html: R`$$\begin{vmatrix}A_1&B_1&C_1\\A_2&B_2&C_2\\A_3&B_3&C_3\end{vmatrix}=0$$<div class="callout">Điều kiện <b>cần</b>. Chiều ngược: nếu $A_1B_2-A_2B_1\neq0$ thì $\vec a_1,\vec a_2$ ĐLTT, mà ba vector đồng phẳng nên $\vec a_3=\lambda\vec a_1+\mu\vec a_2$ ⇒ $\langle\vec a_3,\vec w\rangle=0$ với $\vec w$ là giao điểm hai đường đầu.</div>`,
            say: "Đồng quy thì định thức các hệ số bằng không. Đó mới là điều kiện cần. Chiều ngược lại: giả sử có hai đường đầu cắt nhau tại x không, y không. Khi đó a một và a hai độc lập tuyến tính, ba vector đồng phẳng nên a ba bằng lambda a một cộng mu a hai. Tích vô hướng của a một và a hai với w đều bằng không, nên của a ba với w cũng bằng không. Giao điểm nằm trên đường ba." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao cần điều kiện loại trừ</span>$x+y=1,\ x+y=2,\ x+y=3$ <b>song song</b>, không có điểm chung, nhưng $\begin{vmatrix}1&1&-1\\1&1&-2\\1&1&-3\end{vmatrix}=0$ (hai cột đầu bằng nhau).</div><div class="box sum"><span class="lbl">Đáp số ý b)</span>$\det=0$ <b>và</b> có hai đường cắt nhau ($A_iB_j-A_jB_i\neq0$).</div>`,
            say: "Vì sao phải có điều kiện loại trừ. Lấy ba đường song song, x cộng y bằng một, hai, ba. Chúng không có điểm chung nhưng định thức vẫn bằng không vì hai cột đầu giống nhau. Vậy đáp số ý b: định thức bằng không và có hai đường cắt nhau, tức A i B j trừ A j B i khác không với một cặp nào đó." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ b)</span>$x+y-2=0$, $2x-y-1=0$, $x-2y+1=0$: $$\begin{vmatrix}1&1&-2\\2&-1&-1\\1&-2&1\end{vmatrix}=0,\quad1\cdot(-1)-2\cdot1=-3\neq0$$ Đồng quy tại $(1,1)$ ✔.</div>`,
            say: "Ví dụ cho ý b. Ba đường x cộng y trừ hai; hai x trừ y trừ một; x trừ hai y cộng một. Định thức các hệ số bằng không, thầy đã khai triển. Và một nhân trừ một trừ hai nhân một bằng trừ ba, khác không. Vậy đồng quy, thật vậy cả ba đi qua điểm một, một." },
          { html: R`<div class="box sum"><span class="lbl">Ý c) — tam giác cần cả hai</span>(i) từng cặp cắt nhau: $A_1B_2-A_2B_1,\ A_2B_3-A_3B_2,\ A_3B_1-A_1B_3\neq0$;<br>(ii) không đồng quy: $\det(\vec a_1,\vec a_2,\vec a_3)\neq0$.</div>`,
            say: "Ý c, ba đường tạo thành tam giác, cần ba đỉnh phân biệt. Điều kiện một: từng cặp đường cắt nhau, tức ba hiệu A i B j trừ A j B i đều khác không. Điều kiện hai: ba giao điểm không trùng nhau, tức ba đường không đồng quy, nên định thức cấp ba khác không. Hai điều kiện phải đi cùng nhau." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ c)</span>$x+y-2=0$, $2x-y-1=0$, $x-2y=0$: ba hiệu $-3,\ -3,\ 3\neq0$ và $\det=3\neq0$ ⇒ tam giác ✔.</div><div class="box warn"><span class="lbl">Bẫy</span>$x+y=1,\ x+y=2,\ x-y=0$: $\det=-2\neq0$ nhưng hai đường đầu song song ⇒ <b>không</b> có tam giác.</div>`,
            say: "Ví dụ cho ý c: đổi đường thứ ba thành x trừ hai y bằng không. Ba hiệu bằng trừ ba, trừ ba, ba, đều khác không, và định thức bằng ba, khác không, nên tạo thành tam giác. Bẫy lớn: x cộng y bằng một, x cộng y bằng hai, x trừ y bằng không có định thức bằng trừ hai, khác không, nhưng hai đường đầu song song nên không có tam giác. Chỉ viết định thức khác không là thiếu điều kiện." }
        ]}
      ]},

      /* ================= Ý b), c) CÁCH 2 ================= */
      { sec: "Ý b), c) — Cách 2: hệ phương trình, Kronecker–Capelli, Cramer", title: "Đồng quy ⇔ hệ 3 phương trình, 2 ẩn có nghiệm (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đồng quy $\iff$ hệ $A_ix+B_iy=-C_i$ có nghiệm. Dùng hạng để suy ra điều kiện định thức, hoặc giải 2 đường đầu bằng Cramer rồi thay vào đường 3.</div>`,
            say: "Ý b và c, cách hai. Em hãy dừng video và thử làm theo cách này trước. Đồng quy nghĩa là hệ ba phương trình hai ẩn có nghiệm. Hãy dùng định lý hạng ở chương hai để suy ra điều kiện định thức, hoặc giải hai đường đầu bằng Cramer rồi thay nghiệm vào đường thứ ba.", wait: 60 },
          { html: R`$$M=\begin{pmatrix}A_1&B_1\\A_2&B_2\\A_3&B_3\end{pmatrix},\qquad \widehat M=\begin{pmatrix}A_1&B_1&-C_1\\A_2&B_2&-C_2\\A_3&B_3&-C_3\end{pmatrix}$$<div class="callout">Kronecker–Capelli (Ch. II §3.6): có nghiệm $\iff\operatorname{rank}M=\operatorname{rank}\widehat M$.</div>`,
            say: "Bước một. Ma trận hệ số M cỡ ba nhân hai. Ma trận mở rộng, kí hiệu M mũ, cỡ ba nhân ba, thêm cột vế phải trừ C một, trừ C hai, trừ C ba. Theo Kronecker và Capelli, hệ có nghiệm khi và chỉ khi hạng M bằng hạng M mũ." },
          { html: R`<div class="step"><b class="n">2</b><span>Có hai đường cắt nhau ⇒ tử thức cấp 2 $\neq0$ ⇒ $\operatorname{rank}M=2$ (Ch. V §4.3).</span></div><div class="callout">Có nghiệm $\iff\operatorname{rank}\widehat M=2\iff\det\widehat M=0$ (vì $\widehat M$ vuông cấp 3, hạng $=3\iff\det\neq0$). Ra đúng điều kiện Cách 1.</div>`,
            say: "Bước hai. Có hai đường cắt nhau thì có một tử thức cấp hai khác không, nên hạng M bằng hai. Hệ có nghiệm khi và chỉ khi hạng M mũ cũng bằng hai. Ma trận M mũ vuông cấp ba, hạng bằng ba khi và chỉ khi định thức khác không, nên hạng bằng hai khi và chỉ khi định thức bằng không. Ra đúng điều kiện của cách một." },
          { html: R`<div class="step"><b class="n">3</b><span>Cramer: $x+y=2$, $2x-y=1$ ⇒ $\Delta=-3$, $\Delta_x=\begin{vmatrix}2&1\\1&-1\end{vmatrix}=-3$, $\Delta_y=\begin{vmatrix}1&2\\2&1\end{vmatrix}=-3$ ⇒ $(1,1)$</span></div><div class="callout">Thế vào đường 3: $1-2+1=0$ ✔ ⇒ đồng quy.</div>`,
            say: "Bước ba, hướng Cramer, với hai đường đầu của ví dụ. Delta bằng một nhân trừ một trừ một nhân hai, bằng trừ ba. Delta x, thay cột x bởi vế phải hai, một: hai nhân trừ một trừ một nhân một, bằng trừ ba. Delta y: một nhân một trừ hai nhân hai, bằng trừ ba. Nghiệm là trừ ba chia trừ ba, bằng một, cả x lẫn y. Thế một, một vào đường ba: một trừ hai cộng một bằng không. Đồng quy." },
          { html: R`$$A_3\Delta_x+B_3\Delta_y+C_3\Delta=\begin{vmatrix}A_1&B_1&C_1\\A_2&B_2&C_2\\A_3&B_3&C_3\end{vmatrix}$$<div class="callout">Tổng quát: thay $x_0=\frac{\Delta_x}\Delta$, $y_0=\frac{\Delta_y}\Delta$ vào đường 3 rồi nhân $\Delta$ — vế trái đúng là khai triển định thức theo dòng 3.</div>`,
            say: "Làm tổng quát. Thay x không bằng delta x chia delta, y không bằng delta y chia delta vào đường thứ ba rồi nhân hai vế với delta, ta được vế trái là A ba delta x cộng B ba delta y cộng C ba delta. Đó đúng là khai triển định thức cấp ba theo dòng ba. Cramer cho cùng điều kiện, với delta khác không." },
          { html: R`<div class="box sum"><span class="lbl">Ý c) theo hạng</span>$\det\neq0\Rightarrow\operatorname{rank}\widehat M=3>\operatorname{rank}M$ ⇒ hệ <b>vô nghiệm</b> (không đồng quy). Cộng điều kiện từng cặp cắt nhau ⇒ tam giác.</div>`,
            say: "Ý c theo ngôn ngữ hạng. Định thức khác không thì hạng M mũ bằng ba, lớn hơn hạng M, nên hệ vô nghiệm, tức ba đường không đồng quy. Cộng với điều kiện từng cặp cắt nhau, ta được tam giác. Cách hai dài hơn, khoảng bốn phút, nhưng chặt chẽ nhất về lý thuyết." }
        ]}
      ]},

      /* ================= Ý d), e) CÁCH 1 ================= */
      { sec: "Ý d), e) — Cách 1: tích hữu hướng, tích hỗn hợp (Ch. I)", title: "Đồng phẳng ⇔ tích hỗn hợp bằng 0 (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>d) Ba điểm có luôn đồng phẳng? Mặt phẳng duy nhất khi nào? Bốn điểm đồng phẳng khi nào? e) Ba mặt có đúng một điểm chung khi nào?</div>`,
            say: "Ý d và e, cách một. Em hãy dừng video và thử làm theo cách này trước. Ý d: ba điểm có luôn đồng phẳng không, khi nào mặt phẳng chứa chúng duy nhất, và bốn điểm đồng phẳng khi nào. Ý e: ba mặt phẳng có đúng một điểm chung khi nào, em nghĩ đến ba vector pháp tuyến.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Ba điểm: <b>luôn</b> đồng phẳng; mặt phẳng <b>duy nhất</b> $\iff$ không thẳng hàng $\iff\overrightarrow{M_1M_2}\times\overrightarrow{M_1M_3}\neq\vec O$ (Ch. I §3.6).</span></div>`,
            say: "Bước một, ba điểm. Qua ba điểm bất kỳ luôn có ít nhất một mặt phẳng, nên điều kiện luôn đúng. Mặt phẳng đó duy nhất khi ba điểm không thẳng hàng, tức hai vector M một M hai và M một M ba không cùng phương, nghĩa là tích hữu hướng của chúng khác vector không, theo chương một mục ba chấm sáu." },
          { html: R`<div class="step"><b class="n">2</b><span>Bốn điểm đồng phẳng $\iff(\overrightarrow{M_1M_2},\overrightarrow{M_1M_3},\overrightarrow{M_1M_4})=0$ (Ch. I §3.7)</span></div>$$\begin{vmatrix}x_2-x_1&y_2-y_1&z_2-z_1\\x_3-x_1&y_3-y_1&z_3-z_1\\x_4-x_1&y_4-y_1&z_4-z_1\end{vmatrix}=0$$`,
            say: "Bước hai, bốn điểm. Chúng đồng phẳng khi và chỉ khi ba vector chung gốc M một đồng phẳng, tức tích hỗn hợp bằng không, theo mục ba chấm bảy. Viết bằng định thức: dòng một là tọa độ vector M một M hai, dòng hai là M một M ba, dòng ba là M một M bốn. Đây là đáp số ý d cho bốn điểm." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ</span>$M_1(1,0,0)$, $M_2(0,1,0)$, $M_3(0,0,1)$, $M_4(1,1,-1)$: vector $(-1,1,0),\ (-1,0,1),\ (0,1,-1)$. Khai triển theo dòng 1: $-1\cdot(-1)-1\cdot(1)+0=0$ ✔ (cùng nằm trên $x+y+z=1$).<br>Đổi $M_4=(0,0,0)$: vector thứ ba $(-1,0,0)$, định thức $=-1\neq0$.</div>`,
            say: "Ví dụ số. Bốn điểm một không không; không một không; không không một; và một, một, trừ một. Ba vector là trừ một, một, không; trừ một, không, một; không, một, trừ một. Khai triển theo dòng một: trừ một nhân trừ một, bằng một; trừ một nhân một, bằng trừ một; số hạng cuối nhân không. Tổng bằng không, đồng phẳng, thật vậy bốn điểm cùng nằm trên x cộng y cộng z bằng một. Đổi điểm thứ tư thành gốc, định thức bằng trừ một, không đồng phẳng." },
          { html: R`<div class="step"><b class="n">3</b><span>Ý e) $\vec n_i=(A_i,B_i,C_i)$. Đúng 1 điểm chung $\iff(\vec n_1,\vec n_2,\vec n_3)\neq0$.</span></div><div class="callout">Nếu $\vec n_i$ đồng phẳng thì có $\vec w\neq\vec O$ vuông góc cả ba; từ một điểm chung đi dọc $\vec w$ vẫn ở trong cả ba mặt ⇒ giao là <b>cả đường thẳng</b> (hoặc rỗng), không phải 1 điểm.</div>`,
            say: "Bước ba, ý e. Ba mặt có đúng một điểm chung khi và chỉ khi tích hỗn hợp ba vector pháp tuyến khác không. Vì sao: nếu ba pháp tuyến đồng phẳng thì có vector w khác không vuông góc với cả ba. Từ một điểm chung, đi dọc theo w vẫn nằm trong cả ba mặt, nên giao là cả một đường thẳng, hoặc rỗng, không thể là đúng một điểm. Ngược lại định thức khác không thì hệ là hệ Cramer, có nghiệm duy nhất." },
          { html: R`$$(\vec n_1,\vec n_2,\vec n_3)=\begin{vmatrix}A_1&B_1&C_1\\A_2&B_2&C_2\\A_3&B_3&C_3\end{vmatrix}\neq0$$<div class="box ex"><span class="lbl">Ví dụ</span>$x+y+z=6$, $x-y+z=2$, $2x+y-z=1$: $\det=6\neq0$ ⇒ đồng quy tại $(1,2,3)$.</div>`,
            say: "Đáp số ý e: định thức các hệ số khác không. Ví dụ ba mặt x cộng y cộng z bằng sáu; x trừ y cộng z bằng hai; hai x cộng y trừ z bằng một. Khai triển theo dòng một: số hạng thứ nhất bằng không, số hạng thứ hai bằng ba, số hạng thứ ba bằng ba. Tổng bằng sáu, khác không. Ba mặt cắt nhau tại đúng một điểm, là một, hai, ba. Chú ý ý d dùng bằng không, ý e dùng khác không, đừng nhầm." },
          { html: R`<div class="box warn"><span class="lbl">Khi định thức $=0$</span>Cộng hai mặt đầu: $2x+2z=8$. Nếu mặt 3 là $2x+2z=8$ ⇒ giao là <b>đường thẳng</b> ($y=2$, $x+z=4$); nếu $2x+2z=7$ ⇒ <b>rỗng</b>. Cả hai đều không đồng quy tại 1 điểm.</div>`,
            say: "Còn khi định thức bằng không. Cộng hai mặt đầu ta được hai x cộng hai z bằng tám. Nếu mặt thứ ba là hai x cộng hai z bằng tám thì giao là một đường thẳng, y bằng hai và x cộng z bằng bốn. Nếu là hai x cộng hai z bằng bảy thì giao rỗng. Cả hai trường hợp đều không có đúng một điểm chung." }
        ]}
      ]},

      /* ================= Ý d), e) CÁCH 2 ================= */
      { sec: "Ý d), e) — Cách 2: định thức cấp 4, Cramer và hạng (Ch. V, II)", title: "Cùng ý tưởng, ngôn ngữ ma trận (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>d) Định thức cấp 4, mỗi dòng $(x_i,y_i,z_i,1)$; trừ dòng 1 cho các dòng còn lại rồi khai triển theo cột 4. e) Nếu hiểu “đồng quy” là có <b>ít nhất một</b> điểm chung thì dùng điều kiện nào?</div>`,
            say: "Ý d và e, cách hai. Em hãy dừng video và thử làm theo cách này trước. Ý d: viết định thức cấp bốn với mỗi dòng gồm x i, y i, z i và số một, trừ dòng một cho ba dòng còn lại rồi khai triển theo cột bốn. Ý e: nếu đồng quy hiểu là có ít nhất một điểm chung thì em cần điều kiện gì về hạng.", wait: 60 },
          { html: R`$$\Delta_4=\begin{vmatrix}x_1&y_1&z_1&1\\x_2&y_2&z_2&1\\x_3&y_3&z_3&1\\x_4&y_4&z_4&1\end{vmatrix}=-\,(\overrightarrow{M_1M_2},\overrightarrow{M_1M_3},\overrightarrow{M_1M_4})$$<div class="callout">Trừ $D_1$ cho $D_2,D_3,D_4$ ⇒ cột 4 chỉ còn $1$ ở dòng 1; ô $(1,4)$ dấu $(-1)^5=-1$.</div>`,
            say: "Bước một. Delta bốn là định thức cấp bốn, mỗi dòng một điểm kèm số một. Trừ dòng một cho dòng hai, ba, bốn: định thức không đổi, cột bốn chỉ còn số một ở dòng một. Khai triển theo cột bốn, ô dòng một cột bốn có dấu trừ một mũ năm, tức dấu trừ, nhân với định thức cấp ba của các hiệu tọa độ, đó chính là tích hỗn hợp của cách một. Vậy bốn điểm đồng phẳng khi và chỉ khi delta bốn bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ</span>Bốn điểm đồng phẳng ở Cách 1: sau khi trừ, ba dòng $(-1,1,0,0),(-1,0,1,0),(0,1,-1,0)$ ⇒ $\Delta_4=-0=0$. Với $M_4=(0,0,0)$: $\Delta_4=-(-1)=1\neq0$, thể tích tứ diện $\frac16|\Delta_4|=\frac16$.</div>`,
            say: "Ví dụ. Với bốn điểm đồng phẳng ở cách một, sau khi trừ dòng một, ba dòng còn lại có cột bốn bằng không và định thức cấp ba của chúng bằng không, nên delta bốn bằng không. Với điểm thứ tư là gốc tọa độ, tích hỗn hợp bằng trừ một, nên delta bốn bằng một. Thể tích tứ diện bằng một phần sáu giá trị tuyệt đối của delta bốn, ở đây là một phần sáu." },
          { html: R`<div class="step"><b class="n">2</b><span>Ý e) Cramer (Ch. V §4.2): $\Delta=6\neq0$, $\Delta_x=6$, $\Delta_y=12$, $\Delta_z=18$ ⇒ $(1,2,3)$ ✔</span></div><div class="box warn"><span class="lbl">“Có ít nhất một điểm chung”</span>Dùng hạng: $\operatorname{rank}A=\operatorname{rank}(A\mid b)$ (Ch. II §3.6). Chỉ $\det=0$ là <b>chưa đủ</b>: $2x+2z=8$ có nghiệm, $2x+2z=7$ vô nghiệm.</div>`,
            say: "Bước hai, ý e bằng Cramer. Định thức hệ số bằng sáu, khác không, nên có nghiệm duy nhất. Delta x bằng sáu, delta y bằng mười hai, delta z bằng mười tám. Chia cho sáu ta được một, hai, ba. Còn nếu đề hiểu đồng quy là có ít nhất một điểm chung thì phải so sánh hạng hai ma trận, vì chỉ định thức bằng không chưa đủ: hai x cộng hai z bằng tám có nghiệm, bằng bảy thì vô nghiệm. Cách hai khoảng ba phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý · cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a) Cách 1</td><td>Ch. I §3.6</td><td>≈ 1 phút</td><td>🏆 nhanh nhất</td></tr><tr><td>a) Cách 2</td><td>Ch. V §4.5</td><td>≈ 2 phút</td><td>muốn diện tích</td></tr><tr><td>b), c) Cách 1</td><td>Ch. I §3.7</td><td>≈ 4 phút</td><td>🏆 hiểu hình học</td></tr><tr><td>b), c) Cách 2</td><td>Ch. II, V</td><td>≈ 4 phút</td><td>chứng minh chặt</td></tr><tr><td>d), e) Cách 1</td><td>Ch. I §3.7</td><td>≈ 3 phút</td><td>🏆 đề ghi tọa độ</td></tr><tr><td>d), e) Cách 2</td><td>Ch. V, II</td><td>≈ 3 phút</td><td>cần nghiệm, hạng</td></tr></table>`,
            say: "Bảng so sánh. Ý a: cách một, định thức cấp hai, khoảng một phút, nhanh nhất; cách hai khoảng hai phút nhưng cho thêm diện tích. Ý b và c: cách một giải thích hình học tốt, cách hai chặt chẽ về lý thuyết, mỗi cách bốn phút. Ý d và e: cách một dùng tích hỗn hợp, cách hai dùng định thức cấp bốn, Cramer và hạng, mỗi cách khoảng ba phút. Chênh lệch nhỏ vì chỉ là cách trình bày." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Một ý tưởng, hai cách trình bày. Khi thi viết <b>dạng định thức</b> cho gọn, kèm <b>một câu giải thích hình học</b> (Cách 1) và <b>điều kiện loại trừ</b> ở b), c).</div>`,
            say: "Cách nên chọn cho bài này. Vì chỉ có một ý tưởng, em chọn cách trình bày. Khi thi, hãy viết điều kiện dưới dạng định thức cho gọn, thêm một câu giải thích hình học bằng chương một, cùng phương hoặc đồng phẳng, và quan trọng nhất là ghi đủ điều kiện loại trừ ở ý b và c." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Thẳng hàng / đồng phẳng / đồng quy ⇒ nghĩ ngay <b>“thêm cột số 1” hoặc vector $(x_0,y_0,1)$</b> ⇒ định thức. Rồi hỏi: “trường hợp suy biến (song song, trùng) nào cũng làm định thức $=0$?”</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Thấy thẳng hàng, đồng phẳng, đồng quy thì nghĩ ngay đến định thức, với mẹo thêm cột số một hoặc vector x không, y không, một. Sau đó tự hỏi: có trường hợp suy biến nào, như song song hay trùng, cũng làm định thức bằng không không. Nếu có thì phải thêm điều kiện loại trừ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Một khuôn cho cả bài</span>Thẳng hàng / đồng quy (mặt phẳng) $\leftrightarrow$ $\det_{3\times3}=0$. Đồng phẳng 4 điểm $\leftrightarrow$ $\det_{4\times4}$ hay tích hỗn hợp $=0$. Ba mặt cắt nhau tại 1 điểm $\leftrightarrow$ $\det\neq0$.</div>`,
            say: "Mẹo thứ nhất, một khuôn cho cả bài. Thẳng hàng hoặc đồng quy trong mặt phẳng ứng với định thức cấp ba bằng không. Đồng phẳng bốn điểm ứng với định thức cấp bốn, hoặc tích hỗn hợp, bằng không. Ba mặt cắt nhau tại một điểm ứng với định thức khác không. Em chỉ cần nhớ chiều bằng không hay khác không cho từng ý." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử nhanh — 10 đến 30 giây</span>a) $(0,0),(1,1),(2,2)$: $\begin{vmatrix}0&0&1\\1&1&1\\2&2&1\end{vmatrix}=0$ ✔.<br>b), e) Chọn trước điểm chung ($(1,1)$ hay $(1,2,3)$), tự lập các đường / mặt đi qua nó ⇒ định thức b) phải $=0$; định thức e) $\neq0$ nếu pháp tuyến không đồng phẳng.</div>`,
            say: "Mẹo thứ hai, thử lại nhanh. Ý a: ba điểm không không, một một, hai hai nằm trên đường chéo nên chắc chắn thẳng hàng, thay vào định thức phải ra không. Ý b và e: chọn trước điểm chung, ví dụ một, một hoặc một, hai, ba, rồi tự lập các đường hoặc mặt đi qua điểm đó. Định thức ý b phải bằng không, định thức ý e phải khác không. Nếu công thức em viết cho kết quả ngược lại thì công thức sai." },
          { html: R`<div class="box warn"><span class="lbl">Các bẫy hay gặp</span>• b) ba đường <b>song song</b> cũng cho $\det=0$ ⇒ thêm “có hai đường cắt nhau”.<br>• c) $\det\neq0$ <b>chưa đủ</b> ⇒ cần cả từng cặp cắt nhau.<br>• d) đề in $i=1,2,3$ ⇒ nói rõ ba điểm luôn đồng phẳng, rồi trả lời cho 4 điểm; đừng sửa đề trong im lặng.<br>• e) “đồng quy” = đúng 1 điểm ⇒ $\det\neq0$; “ít nhất một” ⇒ dùng hạng.</div>`,
            say: "Bốn bẫy hay gặp. Ý b: ba đường song song cũng làm định thức bằng không, nên phải thêm có hai đường cắt nhau. Ý c: định thức khác không chưa đủ, còn cần từng cặp đường cắt nhau. Ý d: đề in ba điểm, em nên nói rõ ba điểm luôn đồng phẳng rồi trả lời tiếp cho bốn điểm, đừng lặng lẽ sửa đề. Ý e: đồng quy hiểu là đúng một điểm thì định thức khác không; hiểu là ít nhất một điểm thì phải dùng hạng. Em nêu rõ mình hiểu theo nghĩa nào." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 12", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix}=0$.<br>b) $\det(A_i,B_i,C_i)=0$ và có hai đường cắt nhau.<br>c) $A_iB_j-A_jB_i\neq0$ (mọi cặp) và $\det(A_i,B_i,C_i)\neq0$.<br>d) 3 điểm: luôn đúng; 4 điểm: $(\overrightarrow{M_1M_2},\overrightarrow{M_1M_3},\overrightarrow{M_1M_4})=0$.<br>e) $\det(A_i,B_i,C_i)_{i=1..3}\neq0$.</div>`,
            say: "Tóm tắt bài mười hai. Ý a: định thức cấp ba với cột số một bằng không. Ý b: định thức các hệ số bằng không và có hai đường cắt nhau. Ý c: từng cặp cắt nhau và định thức khác không. Ý d: ba điểm luôn đồng phẳng, bốn điểm thì tích hỗn hợp bằng không. Ý e: định thức các hệ số của ba mặt khác không." },
          { html: R`<div class="callout">🎯 Đề thi: một ý tưởng — <b>cùng phương / đồng phẳng ⇔ định thức $=0$</b>. Viết dạng định thức + 1 câu giải thích hình học + <b>điều kiện loại trừ</b> (song song ở b, c; đề ba điểm ở d). Thử lại bằng điểm đã biết.</div>`,
            say: "Chiến lược thi. Chỉ một ý tưởng: cùng phương hoặc đồng phẳng tương đương định thức bằng không. Viết điều kiện dạng định thức, thêm một câu giải thích hình học, và ghi đủ điều kiện loại trừ. Thử lại bằng điểm đã biết. Em hãy tự làm lại cả năm ý không nhìn video, rồi đối chiếu với bảng đáp số vừa rồi." }
        ]}
      ]}
    ]
  };
})();
