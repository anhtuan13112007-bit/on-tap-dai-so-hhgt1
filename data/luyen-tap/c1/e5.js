/* Video giải bài — Chương 1, e5: Bài 5 — Giáo trình (điều kiện để đường thẳng song song với mặt phẳng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e5"] = {
    id: "g-e5", title: "Bài 5 — Điều kiện của a để đường thẳng song song với mặt phẳng: ba cách giải chậm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 5 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Định điều kiện cho $a\in\mathbb R$ để đường thẳng và mặt phẳng sau song song:$$D:\begin{cases}x=2z-3\\y=az+1\end{cases}$$$$P:\ x+2y-4z+5=0$$</div>`,
            say: "Chào em. Đây là video bài năm, chương một. Cho đường thẳng D: x bằng hai z trừ ba, y bằng a z cộng một. Và mặt phẳng P: x cộng hai y trừ bốn z cộng năm bằng không. Hãy tìm điều kiện của a để đường thẳng song song với mặt phẳng." },
          { html: R`<div class="chips"><span class="chip c1">Một đường $D$, một mặt $P$</span><span class="chip c2">Một tham số $a$</span><span class="chip c3">Hỏi “song song”</span></div><div class="callout">Đường song song mặt: <b>vuông góc pháp tuyến</b> và <b>không nằm trong mặt</b>. Thiếu vế sau là sai.</div>`,
            say: "Thầy gạch chân ba điều. Một: đường thẳng D cho theo biến z, mặt phẳng P cho dạng tổng quát. Hai: chỉ có một tham số a, nên đáp số là một giá trị hoặc một tập giá trị của a. Ba: đề hỏi song song, tức là không cắt mà cũng không nằm trong mặt. Em nhớ ngay: không nằm trong mặt là điều kiện hay bị quên." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — vị trí đường thẳng và mặt phẳng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: vị trí tương đối</span><span class="chip c2">Đường – mặt</span><span class="chip c3">Ba khả năng: cắt / song song / nằm trong</span></div>`,
            say: "Nhận diện. Đây là dạng tám, vị trí tương đối, trường hợp đường thẳng và mặt phẳng. Có đúng ba khả năng: đường thẳng cắt mặt phẳng tại một điểm, đường thẳng song song với mặt phẳng, hoặc đường thẳng nằm trong mặt phẳng. Bài này hỏi khả năng thứ hai, và phải loại khả năng thứ ba." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $\langle\vec v,\vec n\rangle=0$ + thử điểm — Ch. I §4.3</span></div><div class="chips"><span class="chip c2">Cách 2: thế tham số vào $P$ — Ch. I §4.3</span></div><div class="chips"><span class="chip c3">Cách 3: hệ 3 phương trình — Ch. V §4.2, Ch. II §3.6</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: tích vô hướng của chỉ phương với pháp tuyến bằng không, rồi thử một điểm. Cách hai: thay phương trình tham số của D vào P, được một phương trình một ẩn. Cách ba: coi giao của D và P là nghiệm của hệ ba phương trình ba ẩn, dùng định thức chương năm và định lý Kronecker Capelli chương hai. Cách hai nhanh nhất." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Chỉ phương, pháp tuyến, Bài toán 2, định thức", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. I §4.1, §4.2 — chỉ phương và pháp tuyến</span>$D$: $x=\alpha z+\beta$, $y=\gamma z+\delta$ ⇒ điểm $(\beta,\delta,0)$, chỉ phương $(\alpha,\gamma,1)$.<br>$P:\ Ax+By+Cz+D=0$ ⇒ pháp tuyến $\vec n=(A,B,C)$.</div>`,
            say: "Lý thuyết thứ nhất, mục bốn chấm một và bốn chấm hai. Đường dạng x bằng anpha z cộng bêta, y bằng gamma z cộng đenta có điểm bêta, đenta, không và chỉ phương anpha, gamma, một. Mặt phẳng A x cộng B y cộng C z cộng D bằng không có vector pháp tuyến là A, B, C, tức ba hệ số đứng trước x, y, z." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — Bài toán 2</span>Thay $M_0+t\vec v$ vào $P$: $(Aa+Bb+Cc)t+(Ax_0+By_0+Cz_0+D)=0$.<br>• Hệ số $t\neq0$ ⇒ <b>cắt</b>.<br>• Hệ số $t=0$, hằng $\neq0$ ⇒ <b>song song</b>.<br>• Cả hai $=0$ ⇒ <b>nằm trong</b>.</div>`,
            say: "Lý thuyết thứ hai, mục bốn chấm ba, bài toán hai. Thay điểm tổng quát M không cộng t v vào phương trình mặt phẳng, ta được một phương trình bậc nhất theo t. Hệ số của t là tích vô hướng của chỉ phương với pháp tuyến. Hệ số t khác không thì có đúng một giá trị t, đường cắt mặt. Hệ số t bằng không mà hằng số khác không thì vô nghiệm, song song. Cả hai bằng không thì đúng với mọi t, đường nằm trong mặt." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.5, §4.2 · Ch. II §3.6</span>Hệ vuông có $\det\neq0\Rightarrow$ <b>nghiệm duy nhất</b> (Cramer). $\det=0$: có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A|B)$.</div>`,
            say: "Lý thuyết thứ ba, cho cách ba. Chương năm: hệ ba phương trình ba ẩn có định thức khác không thì có nghiệm duy nhất, theo quy tắc Cramer. Chương hai, định lý Kronecker Capelli: khi định thức bằng không, hệ có nghiệm khi và chỉ khi hạng ma trận hệ số bằng hạng ma trận mở rộng. Ở đây một nghiệm chính là một giao điểm của đường và mặt." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tích vô hướng bằng 0 và thử một điểm", title: "Bám sát Bài toán 2 ở mục 4.3 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $z=t$ để đọc $M_0,\vec v$. Đọc $\vec n$ từ $P$. Giải $\langle\vec v,\vec n\rangle=0$ tìm $a$. Rồi thử $M_0$ vào $P$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Đặt z bằng t để đọc điểm M không và chỉ phương v của đường D. Đọc pháp tuyến n của mặt P. Giải phương trình tích vô hướng của v và n bằng không để tìm a. Cuối cùng thay điểm M không vào phương trình mặt phẳng P. Em tự làm trước rồi hãy đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$D$: $z=t$, $x=2t-3$, $y=at+1$ ⇒ $M_0(-3,1,0)$, $\vec v=(2,a,1)$.</span></div>`,
            say: "Bước một. Đặt z bằng t. Khi đó x bằng hai t trừ ba, y bằng a t cộng một, z bằng t. Điểm ứng với t bằng không là M không có tọa độ trừ ba, một, không. Vector chỉ phương là các hệ số của t: hai, a, một. Vậy v bằng hai, a, một." },
          { html: R`<div class="step"><b class="n">2</b><span>$P:\ 1\cdot x+2\cdot y-4\cdot z+5=0$ ⇒ $\vec n=(1,2,-4)$.</span></div>`,
            say: "Bước hai. Mặt phẳng P: một nhân x cộng hai nhân y trừ bốn nhân z cộng năm bằng không. Vector pháp tuyến là các hệ số đứng trước x, y, z, tức một, hai, trừ bốn. Số năm là hằng số, không tham gia vào pháp tuyến." },
          { html: R`<div class="step"><b class="n">3</b><span>$\langle\vec v,\vec n\rangle=2\cdot1+a\cdot2+1\cdot(-4)=2a-2$</span></div><div class="callout">Song song ⇒ $\vec v\perp\vec n$ ⇒ $\langle\vec v,\vec n\rangle=0$.</div>`,
            say: "Bước ba. Đường song song với mặt thì chỉ phương vuông góc với pháp tuyến, nên tích vô hướng bằng không. Tính: hai nhân một bằng hai, a nhân hai bằng hai a, một nhân trừ bốn bằng trừ bốn. Cộng lại: hai cộng hai a trừ bốn, bằng hai a trừ hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$2a-2=0\iff2a=2\iff a=1$.</span></div>`,
            say: "Bước bốn. Hai a trừ hai bằng không, suy ra hai a bằng hai, nên a bằng một. Đây mới chỉ là điều kiện cần: chỉ phương vuông góc với pháp tuyến. Với a bằng một, đường D hoặc song song với P, hoặc nằm trong P. Ta phải loại trường hợp thứ hai ở bước tiếp theo." },
          { html: R`<div class="step"><b class="n">5</b><span>Thử $M_0(-3,1,0)$ vào $P$: $-3+2\cdot1-4\cdot0+5=4\neq0$.</span></div><div class="callout">$M_0\notin P$ ⇒ $D\not\subset P$ ⇒ <b>song song</b>.</div>`,
            say: "Bước năm, thử điểm. Thay M không, có tọa độ trừ ba, một, không, vào vế trái của P. Trừ ba cộng hai nhân một bằng trừ ba cộng hai, bằng trừ một. Trừ bốn nhân không bằng không. Trừ một cộng không cộng năm bằng bốn. Bốn khác không, nên M không không thuộc P. Vậy D không nằm trong P." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$D\parallel P\iff a=1$. Cách 1 ≈ 2 phút.</div>`,
            say: "Kết luận cách một: đường thẳng D song song với mặt phẳng P khi và chỉ khi a bằng một. Cách này bám sát bài toán hai trong giáo trình, rất dễ trình bày, mất khoảng hai phút. Điểm M không có tọa độ không phụ thuộc a, nên kết quả bốn khác không đúng với mọi a, và ta chỉ cần thử một lần." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Thế phương trình tham số vào P", title: "Một phương trình ẩn t xử lý cả hai điều kiện (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Thế $x=2t-3$, $y=at+1$, $z=t$ vào $P$, rút gọn về dạng $(\dots)t+\dots=0$. Phân biệt ba trường hợp theo hệ số $t$ và hằng số.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Thế x bằng hai t trừ ba, y bằng a t cộng một, z bằng t vào phương trình mặt phẳng P. Rút gọn về dạng một biểu thức nhân t cộng một hằng số bằng không. Sau đó phân biệt các trường hợp theo hệ số của t và hằng số. Em thử tự làm trong hai phút.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$(2t-3)+2(at+1)-4t+5=0$</span></div>`,
            say: "Bước một, thế vào P. Hạng tử thứ nhất x thành hai t trừ ba. Hạng tử thứ hai: hai nhân y, bằng hai nhân a t cộng một. Hạng tử thứ ba: trừ bốn nhân z, bằng trừ bốn t. Cộng với năm, cho bằng không. Ta được hai t trừ ba, cộng hai nhân a t cộng một, trừ bốn t, cộng năm, bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Mở ngoặc: $2t-3+2at+2-4t+5=0$</span></div>`,
            say: "Bước hai, mở ngoặc. Hai nhân a t bằng hai a t. Hai nhân một bằng hai. Bài toán trở thành: hai t trừ ba cộng hai a t cộng hai trừ bốn t cộng năm, bằng không. Mọi thứ ở đây đã là tổng của các hạng tử chứa t và các hằng số, nên ta gom lại." },
          { html: R`<div class="step"><b class="n">3</b><span>Hệ số $t$: $2+2a-4=2a-2$.</span></div><div class="step"><b class="n">4</b><span>Hằng số: $-3+2+5=4$.</span></div>$$(2a-2)t+4=0$$`,
            say: "Bước ba, gom hệ số của t: hai cộng hai a trừ bốn, bằng hai a trừ hai. Bước bốn, gom hằng số: trừ ba cộng hai cộng năm, bằng bốn. Vậy phương trình thành hai a trừ hai nhân t, cộng bốn, bằng không. Chú ý hằng số bốn không phụ thuộc a, và đó chính là giá trị bốn ở cách một." },
          { html: R`<div class="step"><b class="n">5</b><span>$2a-2\neq0$: $t=\dfrac{-4}{2a-2}$ — <b>một</b> nghiệm ⇒ cắt.</span></div><div class="step"><b class="n">6</b><span>$2a-2=0$: $0\cdot t+4=0$ — <b>vô nghiệm</b> ⇒ song song.</span></div>`,
            say: "Bước năm. Nếu hai a trừ hai khác không thì t bằng trừ bốn chia hai a trừ hai, đúng một nghiệm, tức đường cắt mặt tại một điểm. Bước sáu. Nếu hai a trừ hai bằng không, tức a bằng một, thì phương trình thành không nhân t cộng bốn bằng không, nghĩa là bốn bằng không, vô lý, nên vô nghiệm: đường không có điểm chung với mặt, tức song song." },
          { html: R`<div class="callout">“Nằm trong mặt” cần hằng số $=0$. Ở đây hằng số $=4\neq0$ ⇒ <b>không bao giờ</b> nằm trong, với mọi $a$.</div>`,
            say: "Nhận xét. Đường nằm trong mặt khi cả hệ số t và hằng số đều bằng không, vì khi đó mọi giá trị t đều thỏa. Ở bài này hằng số bằng bốn, khác không với mọi a, nên đường không bao giờ nằm trong mặt. Vì vậy chỉ cần giải hệ số t bằng không là đủ, và phép thử điểm của cách một đã được gói sẵn vào con số bốn này." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>$D\parallel P\iff a=1$. Cách 2 ≈ 1 phút.</div>`,
            say: "Kết luận cách hai: a bằng một. Cách này chỉ cần một phương trình duy nhất, xử lý đồng thời điều kiện vuông góc pháp tuyến và điều kiện không nằm trong mặt. Mất khoảng một phút, là cách ngắn nhất cho bài này." },
          { html: R`<div class="step"><b class="n">7</b><span>Thêm: $a=0$ (cắt): $-2t+4=0\Rightarrow t=2\Rightarrow(1,1,2)$.</span></div><div class="callout">Thử vào $P$: $1+2\cdot1-4\cdot2+5=0$ ✔</div>`,
            say: "Thêm một ví dụ để kiểm cách hiểu. Với a bằng không, hệ số t bằng trừ hai, nên phương trình là trừ hai t cộng bốn bằng không, suy ra t bằng hai. Điểm tương ứng là x bằng hai nhân hai trừ ba, bằng một; y bằng một; z bằng hai. Thử vào mặt phẳng: một cộng hai trừ tám cộng năm bằng không, đúng. Vậy với a khác một, đường cắt mặt đúng như dự đoán." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hệ 3 phương trình, định thức, Kronecker–Capelli", title: "Giao của D và P là nghiệm của một hệ (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết hệ 3 phương trình 3 ẩn $x,y,z$ gồm 2 phương trình của $D$ và phương trình $P$. Tính định thức hệ số theo $a$. Khi $\det=0$, xét hệ còn lại.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Viết hệ ba phương trình ba ẩn gồm hai phương trình của đường D và phương trình của mặt P. Tính định thức của ma trận hệ số, theo a. Khi định thức bằng không, xét hệ còn lại có nghiệm hay vô nghiệm. Đây là cách dùng nhiều kiến thức của chương hai và chương năm.", wait: 120 },
          { html: R`$$\begin{cases}x-2z=-3\\y-az=1\\x+2y-4z=-5\end{cases}$$<div class="callout">Giao $D\cap P$ $=$ tập nghiệm của hệ.</div>`,
            say: "Bước một, viết hệ. Phương trình thứ nhất của D: x trừ hai z bằng trừ ba. Phương trình thứ hai của D: y trừ a z bằng một. Phương trình của P: x cộng hai y trừ bốn z bằng trừ năm, chuyển năm sang vế phải. Giao điểm của đường và mặt chính là nghiệm của hệ ba phương trình này." },
          { html: R`$$\det A=\begin{vmatrix}1&0&-2\\0&1&-a\\1&2&-4\end{vmatrix}$$`,
            say: "Bước hai, lập định thức hệ số. Dòng một: một, không, trừ hai. Dòng hai: không, một, trừ a. Dòng ba: một, hai, trừ bốn. Ta khai triển theo cột một, vì cột này có một số không, nên chỉ còn hai số hạng." },
          { html: R`$$\det A=1\begin{vmatrix}1&-a\\2&-4\end{vmatrix}+1\begin{vmatrix}0&-2\\1&-a\end{vmatrix}$$<div class="callout">Cột 1: dòng 1 dấu $+$, dòng 3 dấu $+$.</div>`,
            say: "Khai triển theo cột một. Phần tử một ở dòng một, dấu cộng, nhân định thức con bỏ dòng một cột một, gồm một, trừ a, hai, trừ bốn. Phần tử một ở dòng ba, dấu cộng, nhân định thức con bỏ dòng ba cột một, gồm không, trừ hai, một, trừ a. Phần tử không ở dòng hai bỏ qua." },
          { html: R`<div class="step"><b class="n">3</b><span>$\begin{vmatrix}1&-a\\2&-4\end{vmatrix}=1\cdot(-4)-(-a)\cdot2=-4+2a$</span></div><div class="step"><b class="n">4</b><span>$\begin{vmatrix}0&-2\\1&-a\end{vmatrix}=0\cdot(-a)-(-2)\cdot1=2$</span></div>`,
            say: "Tính hai định thức con. Cái thứ nhất: một nhân trừ bốn bằng trừ bốn, trừ trừ a nhân hai, tức cộng hai a. Được trừ bốn cộng hai a. Cái thứ hai: không nhân trừ a bằng không, trừ trừ hai nhân một, tức cộng hai. Được hai." },
          { html: R`$$\det A=(2a-4)+2=2a-2$$<div class="callout">Trùng với hệ số $t$ ở Cách 2.</div>`,
            say: "Cộng lại: hai a trừ bốn cộng hai, bằng hai a trừ hai. Định thức bằng hai a trừ hai, trùng với hệ số của t ở cách hai. Không phải ngẫu nhiên: cả hai cùng đo việc chỉ phương của đường có vuông góc pháp tuyến mặt hay không." },
          { html: R`<div class="step"><b class="n">5</b><span>$\det A\neq0\iff a\neq1$ ⇒ hệ có <b>nghiệm duy nhất</b> (Cramer) ⇒ $D$ <b>cắt</b> $P$.</span></div>`,
            say: "Bước năm. Nếu a khác một thì định thức khác không, hệ có nghiệm duy nhất theo quy tắc Cramer, nghĩa là đường cắt mặt tại đúng một điểm, không phải song song. Vậy ta chỉ còn phải xét a bằng một, khi định thức bằng không." },
          { html: R`<div class="step"><b class="n">6</b><span>$a=1$: $x=2z-3$, $y=z+1$. Thế vào pt 3: $(2z-3)+2(z+1)-4z=-1$.</span></div><div class="callout">Phương trình 3 cần $=-5$ nhưng ra $-1$ ⇒ $-1=-5$ vô lý ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Bước sáu. Với a bằng một, từ hai phương trình đầu ta rút x bằng hai z trừ ba, y bằng z cộng một. Thế vào phương trình thứ ba: hai z trừ ba, cộng hai nhân z cộng một, trừ bốn z. Gom z: hai cộng hai trừ bốn, bằng không. Gom số: trừ ba cộng hai bằng trừ một. Vế trái bằng trừ một, mà vế phải là trừ năm. Trừ một bằng trừ năm vô lý, hệ vô nghiệm." },
          { html: R`$$\left(\begin{array}{ccc|c}1&0&-2&-3\\0&1&-1&1\\1&2&-4&-5\end{array}\right)\to\left(\begin{array}{ccc|c}1&0&-2&-3\\0&1&-1&1\\0&0&0&-4\end{array}\right)$$`,
            say: "Nói theo ngôn ngữ chương hai. Ma trận mở rộng với a bằng một. Dòng ba trừ dòng một cho không, hai, trừ hai, trừ hai. Rồi trừ hai lần dòng hai cho không, không, không, trừ bốn. Dòng cuối là không, không, không, trừ bốn: hạng ma trận hệ số là hai, hạng ma trận mở rộng là ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3</span>$\operatorname{rank}A=2\neq3=\operatorname{rank}(A|B)$ ⇒ vô nghiệm ⇒ $D\cap P=\varnothing$ ⇒ song song. $a=1$. Cách 3 ≈ 4 phút.</div>`,
            say: "Hạng hai khác hạng ba, theo định lý Kronecker Capelli, hệ vô nghiệm, đường và mặt không có điểm chung, tức song song. Kết luận cách ba: a bằng một. Cách này dài nhất, khoảng bốn phút, nhưng cho em ba thông tin cùng lúc: a khác một thì cắt, a bằng một thì song song, và không có giá trị nào của a để đường nằm trong mặt." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 $\langle\vec v,\vec n\rangle=0$</td><td>Ch. I §4.3</td><td>≈ 2 phút</td><td>Bám giáo trình</td></tr><tr><td>2 thế tham số</td><td>Ch. I §4.3</td><td>≈ 1 phút</td><td>🏆 mọi bài đường–mặt</td></tr><tr><td>3 hệ + định thức</td><td>Ch. II, V</td><td>≈ 4 phút</td><td>Cần cả 3 trường hợp</td></tr></table>`,
            say: "Bảng so sánh. Cách một, tích vô hướng cộng thử điểm, khoảng hai phút, bám sát giáo trình. Cách hai, thế tham số, khoảng một phút, ngắn nhất và gói cả hai điều kiện. Cách ba, hệ ba phương trình, khoảng bốn phút, dài nhất nhưng cho bức tranh đầy đủ của ba trường hợp. Chênh lệch giữa cách một và cách hai không lớn, em chọn cách nào ít nhầm hơn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b>: một phương trình $(2a-2)t+4=0$, 1 phút, gói cả “vuông góc pháp tuyến” và “không nằm trong mặt”. Trình bày theo Cách 1 cũng được nếu muốn bám Bài toán 2.</div>`,
            say: "Cách nên chọn cho bài này là cách hai. Một phương trình duy nhất hai a trừ hai nhân t cộng bốn bằng không, em nhìn là ra a bằng một, và hằng số bốn khác không cho em luôn kết luận không nằm trong. Nếu em thấy bám giáo trình an toàn hơn thì viết theo cách một, kết quả như nhau. Cách ba chỉ dùng khi đề hỏi cả ba trường hợp." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Đường–mặt có tham số: <b>thế tham số của đường vào mặt</b>, nhìn hệ số $t$ và hằng số: ($\neq0$) cắt; ($0$, $\neq0$) song song; ($0$, $0$) nằm trong. Đường dạng giao hai mặt ⇒ Cách 3.</div>`,
            say: "Quy tắc chung. Đề cho đường và mặt có tham số thì thế tham số của đường vào mặt, nhìn hệ số của t và hằng số. Hệ số t khác không: cắt. Hệ số t bằng không, hằng số khác không: song song. Cả hai bằng không: nằm trong. Nếu đường cho dưới dạng giao của hai mặt phẳng thì không có tham số sẵn, em dùng cách ba, hệ ba phương trình." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: đường viết theo $z$</span>$\vec v=(\text{hệ số }z\text{ của }x,\ \text{hệ số }z\text{ của }y,\ 1)$, điểm $=(\text{hằng số},\ \text{hằng số},\ 0)$. Đọc thẳng từ đề, không viết lại.</div>`,
            say: "Mẹo thứ nhất. Đường viết theo z thì chỉ phương là hệ số của z ở x, hệ số của z ở y, và một. Điểm là hai hằng số rồi cộng không. Em đọc thẳng từ đề, không cần viết lại. Ở bài này chỉ phương là hai, a, một, điểm là trừ ba, một, không. Ba chục giây đầu tiên là đủ để đọc cả hai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>$a=1$: $D=(2z-3,\ z+1,\ z)$. Thế vào $P$: $(2z-3)+2(z+1)-4z+5=4\neq0$ với <b>mọi</b> $z$ ⇒ không điểm nào của $D$ thuộc $P$ ✔</div>`,
            say: "Mẹo thứ hai, thử lại hai mươi giây. Thay a bằng một. Đường D có x bằng hai z trừ ba, y bằng z cộng một. Thế vào vế trái của mặt phẳng: hai z trừ ba cộng hai z cộng hai trừ bốn z cộng năm. Các z triệt tiêu, còn trừ ba cộng hai cộng năm bằng bốn. Bốn khác không với mọi z. Vậy không có điểm nào của D thuộc P, đúng là song song." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mở rộng 20 giây: khoảng cách</span>Khi $D\parallel P$, mọi điểm của $D$ có cùng khoảng cách tới $P$: $\ d=\dfrac{|4|}{\sqrt{1+4+16}}=\dfrac4{\sqrt{21}}$ (Ch. I §4.3 Bài toán 4).</div>`,
            say: "Mẹo thứ ba, mở rộng. Khi đường song song với mặt, mọi điểm của đường có cùng khoảng cách đến mặt. Giá trị bốn vừa tính chính là tử số của công thức khoảng cách điểm đến mặt: bốn chia căn của một cộng bốn cộng mười sáu, bằng bốn chia căn hai mươi mốt. Nếu đề hỏi thêm khoảng cách giữa đường và mặt, em dùng ngay con số này." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chỉ giải $\langle\vec v,\vec n\rangle=0$ rồi kết luận ⇒ quên loại “nằm trong mặt”.<br>• Lấy nhầm $\vec n=(1,2,-4,5)$ hoặc quên dấu trừ của $-4$.<br>• Thế sai $y$: nhớ nhân $2$ vào cả $(at+1)$.</div>`,
            say: "Các bẫy hay gặp. Một: chỉ giải tích vô hướng bằng không rồi kết luận, quên thử điểm nên không loại được trường hợp đường nằm trong mặt. Hai: viết pháp tuyến sai, đưa cả số năm vào, hoặc quên dấu trừ trước bốn. Ba: khi thế vào, hai nhân y là hai nhân a t cộng một, phải nhân hai vào cả a t lẫn số một, em hay quên nhân hai vào hằng số." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$D\parallel P\iff a=1$.<br>$a\neq1$: cắt; không có $a$ nào để $D\subset P$.</div><div class="chips"><span class="chip c1">$\vec v=(2,a,1)$</span><span class="chip c2">$\vec n=(1,2,-4)$</span><span class="chip c3">$(2a-2)t+4=0$</span></div>`,
            say: "Tóm tắt bài năm. Đáp số: đường D song song với mặt P khi và chỉ khi a bằng một. Với a khác một thì đường cắt mặt. Không có giá trị nào của a để đường nằm trong mặt. Chỉ phương hai, a, một. Pháp tuyến một, hai, trừ bốn. Phương trình ẩn t là hai a trừ hai nhân t cộng bốn bằng không." },
          { html: R`<div class="callout">🎯 Đề thi: đường–mặt có tham số ⇒ <b>thế tham số vào mặt</b>, đọc hệ số $t$ và hằng số (1 phút). Luôn xét hằng số để loại “nằm trong”. Kiểm lại bằng $a=1$: giá trị cố định $4\neq0$.</div>`,
            say: "Chiến lược thi. Đường và mặt có tham số thì thế tham số của đường vào mặt, đọc hệ số của t và hằng số, mất một phút. Luôn xét hằng số để loại trường hợp nằm trong. Kiểm lại bằng cách thay a bằng một, thấy vế trái cố định bằng bốn, khác không. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu đáp số a bằng một." }
        ]}
      ]}
    ]
  };
})();
