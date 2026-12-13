/* Video giải bài — Chương 4, x7: Bài bổ sung */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/x7"] = {
    id: "g-x7", title: "Bài bổ sung — Phép chiếu vuông góc lên đường thẳng y = 2x (ma trận, Ker, Im, P² = P)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài bổ sung</span>Tìm ma trận chuẩn $P$ của phép chiếu vuông góc của $\mathbb R^2$ lên đường thẳng $y=2x$. Tìm $\operatorname{Ker}$, $\operatorname{Im}$ và chứng minh $P^2=P$.</div>`,
            say: "Chào em. Đề bài: tìm ma trận chuẩn P của phép chiếu vuông góc của mặt phẳng R hai lên đường thẳng y bằng hai x. Sau đó tìm nhân Ker, ảnh Im, và chứng minh P bình phương bằng P. Như vậy bài có ba ý: ma trận, nhân và ảnh, và tính chất P bình phương bằng P. Video giải thật chậm cả ba ý." },
          { html: R`<div class="chips"><span class="chip c1">ý a) ma trận $P$</span><span class="chip c2">ý b) $\operatorname{Ker}P$, $\operatorname{Im}P$</span><span class="chip c3">ý c) $P^2=P$</span></div><div class="callout">Phép chiếu lên đường thẳng <b>qua gốc</b> ⇒ tuyến tính. Ma trận chuẩn: <b>cột $j$ = $P(e_j)$</b>.</div>`,
            say: "Gạch chân các dữ kiện. Phép chiếu vuông góc lên đường thẳng đi qua gốc nên là ánh xạ tuyến tính, có ma trận chuẩn. Ma trận chuẩn có cột thứ j là ảnh của e j. Ba ý: ý a tìm ma trận, ý b tìm Ker và Im, ý c chứng minh P bình phương bằng P." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra Dạng 3", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 3 — ma trận phép biến đổi hình học</span>Đề nói <b>chiếu</b> trong $\mathbb R^2$ và hỏi <b>ma trận</b> ⇒ tìm $P(e_1)$, $P(e_2)$ rồi xếp cột (Ch. IV §2.2). Phép chiếu có $P^2=P$.</div>`,
            say: "Bài thuộc dạng ba: ma trận của phép biến đổi hình học, lần này là phép chiếu. Cách làm chung vẫn là tìm ảnh của e một, e hai rồi xếp cột. Điểm đặc biệt của phép chiếu là chiếu hai lần cũng như chiếu một lần, tức P bình phương bằng P." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1 · công thức hình chiếu</span><span class="chip c2">Cách 2 · $P=\dfrac{u\,{}^tu}{{}^tu\,u}$</span><span class="chip c3">Cách 3 · chân đường vuông góc</span></div><div class="callout">Cách 2 chỉ mất <b>1 phút</b> và chứng minh $P^2=P$ chỉ <b>một dòng</b>.</div>`,
            say: "Ý a có ba cách. Cách một: dùng công thức hình chiếu của vectơ lên phương u. Cách hai: viết ngay ma trận bằng u nhân u chuyển vị, chia u chuyển vị nhân u. Cách ba: tìm chân đường vuông góc hạ từ e một và e hai bằng cách giải phương trình lớp mười. Cách hai nhanh nhất, chỉ một phút, và còn chứng minh được P bình phương bằng P trong một dòng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho từng cách", scenes: [
        { title: "Hình chiếu, ma trận chuẩn, Ker – Im", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Vector lớp 10 · Ch. I — hình chiếu</span>Phương $u$ (vector chỉ phương của đường thẳng). Hình chiếu vuông góc của $x$ lên đường thẳng: $$P(x)=\frac{u\cdot x}{u\cdot u}\,u$$ với $u\cdot x=u_1x_1+u_2x_2$.</div>`,
            say: "Lý thuyết thứ nhất, vectơ lớp mười và chương một. Cho đường thẳng có vectơ chỉ phương u. Hình chiếu vuông góc của x lên đường thẳng bằng tích vô hướng u với x, chia tích vô hướng u với u, rồi nhân u. Tích vô hướng u x bằng u một nhân x một cộng u hai nhân x hai." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2</span>Ma trận chuẩn: $P=\big(P(e_1)\ \big|\ P(e_2)\big)$ và $P(x)=Px$.</div><div class="box def"><span class="lbl">Ch. IV §1.3</span>$\operatorname{Ker}P=\{x:\ Px=O\}$, $\operatorname{Im}P=\{Px\}$ = bao tuyến tính các cột. Định lý số chiều: $\dim\operatorname{Ker}+\dim\operatorname{Im}=2$.</div>`,
            say: "Lý thuyết thứ hai và thứ ba. Mục hai chấm hai: ma trận chuẩn có cột một là P của e một, cột hai là P của e hai. Mục một chấm ba: Ker là tập các x thỏa P x bằng không, Im là tập các ảnh P x, chính là bao tuyến tính của các cột. Định lý số chiều: số chiều của Ker cộng số chiều của Im bằng số chiều của không gian nguồn, ở đây bằng hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — nhân ma trận</span>Phép nhân ma trận có tính kết hợp: $(AB)C=A(BC)$. Với cột $u$ và hàng $\,{}^tu$: $\,{}^tu\,u=u\cdot u$ là một <b>số</b>, còn $u\,{}^tu$ là ma trận $2\times2$.</div>`,
            say: "Lý thuyết thứ tư, chương hai, cho cách hai. Phép nhân ma trận có tính kết hợp. Nhân hàng u chuyển vị với cột u cho ra một số, đó là tích vô hướng u u. Nhân cột u với hàng u chuyển vị cho ra ma trận hai nhân hai. Hai kết quả khác hẳn nhau, đừng nhầm." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: công thức hình chiếu", title: "Tìm ảnh của e₁, e₂ rồi xếp cột", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý a), cách 1</span>Lấy vector chỉ phương $u$ của $y=2x$, tính $P(e_1)$, $P(e_2)$ bằng $\frac{u\cdot x}{u\cdot u}u$.</div>`,
            say: "Cách một cho ý a. Em dừng video và thử: lấy vectơ chỉ phương u của đường thẳng y bằng hai x, tính hình chiếu của e một và e hai lên phương đó, rồi xếp cột.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Vector chỉ phương: cho $x=1$ ⇒ $y=2$.</span></div>$$u=(1,2)$$$$u\cdot u=1+4=5$$`,
            say: "Bước một: vectơ chỉ phương. Trên đường thẳng y bằng hai x, cho x bằng một thì y bằng hai, ta lấy u bằng một, hai. Tích vô hướng u với u bằng một bình cộng hai bình, bằng năm." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay vào công thức hình chiếu.</span></div>$$P(x)=\frac{u\cdot x}{5}\,u=\frac{x_1+2x_2}5\,(1,2)$$`,
            say: "Bước hai: thay vào công thức hình chiếu. P của x bằng tích vô hướng u x chia năm, nhân u. Tích vô hướng u x bằng x một cộng hai x hai. Vậy P của x bằng x một cộng hai x hai chia năm, nhân vectơ một, hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$e_1=(1,0)$: $u\cdot e_1=1$.</span></div>$$P(e_1)=\frac15(1,2)=\Big(\frac15,\ \frac25\Big)$$`,
            say: "Bước ba: ảnh của e một. Tích vô hướng u với e một bằng một nhân một cộng hai nhân không, bằng một. Vậy P của e một bằng một phần năm nhân một, hai, bằng một phần năm, hai phần năm." },
          { html: R`<div class="step"><b class="n">4</b><span>$e_2=(0,1)$: $u\cdot e_2=2$.</span></div>$$P(e_2)=\frac25(1,2)=\Big(\frac25,\ \frac45\Big)$$`,
            say: "Bước bốn: ảnh của e hai. Tích vô hướng u với e hai bằng một nhân không cộng hai nhân một, bằng hai. Vậy P của e hai bằng hai phần năm nhân một, hai, bằng hai phần năm, bốn phần năm." },
          { html: R`<div class="step"><b class="n">5</b><span>Xếp hai cột (Ch. IV §2.2).</span></div>$$P=\begin{pmatrix}\frac15&\frac25\\[2pt]\frac25&\frac45\end{pmatrix}=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$$`,
            say: "Bước năm: xếp hai ảnh thành hai cột. Cột một là một phần năm, hai phần năm. Cột hai là hai phần năm, bốn phần năm. Đặt một phần năm làm thừa số chung: P bằng một phần năm nhân ma trận một, hai, hai, bốn. Đây là đáp số ý a, cách này mất khoảng hai phút." },
          { html: R`<div class="box ok"><span class="lbl">Thử lại 10 giây</span>$Pu=\frac15\binom{1+4}{2+8}=\binom12=u$ ✔ (điểm trên đường thẳng đứng yên).<br>$P\binom{-2}{1}=\frac15\binom{-2+2}{-4+4}=\binom00$ ✔ (pháp tuyến bị chiếu về $O$).</div>`,
            say: "Thử lại. Điểm trên đường thẳng phải đứng yên: nhân P với vectơ một, hai ra một phần năm nhân năm, mười, bằng một, hai, đúng. Vectơ vuông góc với đường thẳng, ví dụ trừ hai, một, phải bị chiếu về vectơ không: một phần năm nhân trừ hai cộng hai, trừ bốn cộng bốn, bằng không, không. Đúng." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: P = u·ᵗu / (ᵗu·u)", title: "Cách nhanh nhất: 1 phút", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý a), cách 2</span>Tính $u\,{}^tu$ (cột nhân hàng) và $\,{}^tu\,u$ (hàng nhân cột), rồi $P=\dfrac{u\,{}^tu}{{}^tu\,u}$.</div>`,
            say: "Cách hai cho ý a. Em dừng video và thử: tính cột u nhân hàng u chuyển vị, là một ma trận hai nhân hai, và hàng u chuyển vị nhân cột u, là một số, rồi chia.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Vì sao $P=\dfrac{u\,{}^tu}{{}^tu\,u}$? Viết lại $P(x)$ và dùng tính kết hợp (Ch. II):</span></div>$$P(x)=\frac{{}^tu\,x}{{}^tu\,u}\,u=\frac{u\,({}^tu\,x)}{{}^tu\,u}=\frac{u\,{}^tu}{{}^tu\,u}\,x$$`,
            say: "Bước một: vì sao công thức đúng? Tích vô hướng u x chính là hàng u chuyển vị nhân cột x. Vậy P của x bằng u nhân, trong ngoặc, u chuyển vị nhân x, chia u chuyển vị nhân u. Nhờ tính kết hợp của phép nhân ma trận, ta nhóm lại thành u nhân u chuyển vị, chia u chuyển vị nhân u, rồi nhân x. Đó chính là ma trận P." },
          { html: R`<div class="step"><b class="n">2</b><span>Tử số: cột $(1,2)$ nhân hàng $(1\ \ 2)$.</span></div>$$u\,{}^tu=\begin{pmatrix}1\\2\end{pmatrix}\begin{pmatrix}1&2\end{pmatrix}=\begin{pmatrix}1&2\\2&4\end{pmatrix}$$`,
            say: "Bước hai: tử số. Cột một, hai nhân hàng một, hai. Phần tử một một: một nhân một, bằng một. Phần tử một hai: một nhân hai, bằng hai. Phần tử hai một: hai nhân một, bằng hai. Phần tử hai hai: hai nhân hai, bằng bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>Mẫu số: hàng nhân cột ra một <b>số</b>.</span></div>$$\,{}^tu\,u=1\cdot1+2\cdot2=5$$`,
            say: "Bước ba: mẫu số. Hàng một, hai nhân cột một, hai bằng một nhân một cộng hai nhân hai, bằng năm. Đây là một số, không phải ma trận." },
          { html: R`<div class="step"><b class="n">4</b><span>Chia.</span></div>$$P=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$$<div class="callout">Trùng Cách 1 — chỉ <b>1 phút</b>, không cần tính ảnh của $e_1,e_2$.</div>`,
            say: "Bước bốn: chia, P bằng một phần năm nhân ma trận một, hai, hai, bốn. Trùng đáp số cách một. Cách này chỉ mất một phút vì không phải tính riêng ảnh của e một và e hai." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: chân đường vuông góc", title: "Giải phương trình theo kiểu lớp 10", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý a), cách 3</span>Gọi $H=(t,2t)$ là chân đường vuông góc hạ từ $(1,0)$ xuống $y=2x$. Dùng $\overrightarrow{AH}\perp u$ tìm $t$.</div>`,
            say: "Cách ba. Em dừng video và thử: điểm H nằm trên đường thẳng nên có dạng t, hai t. Hạ từ điểm một, không xuống đường thẳng, vectơ từ điểm một, không đến H phải vuông góc với vectơ chỉ phương. Giải ra t.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Với $A=(1,0)$: $H=(t,2t)$, $\overrightarrow{AH}=(t-1,\ 2t)$. $\overrightarrow{AH}\perp u=(1,2)$:</span></div>$$(t-1)\cdot1+2t\cdot2=0\iff5t-1=0$$$$t=\frac15\ \Rightarrow\ P(e_1)=\Big(\frac15,\frac25\Big)$$`,
            say: "Bước một: với điểm A bằng một, không. Chân đường vuông góc H bằng t, hai t. Vectơ A H bằng t trừ một, hai t. Vuông góc với u bằng một, hai nghĩa là tích vô hướng bằng không: t trừ một nhân một cộng hai t nhân hai, bằng năm t trừ một, bằng không. Suy ra t bằng một phần năm, và P của e một bằng một phần năm, hai phần năm." },
          { html: R`<div class="step"><b class="n">2</b><span>Với $B=(0,1)$: $\overrightarrow{BH}=(t,\ 2t-1)$.</span></div>$$t\cdot1+(2t-1)\cdot2=0\iff5t-2=0$$$$t=\frac25\ \Rightarrow\ P(e_2)=\Big(\frac25,\frac45\Big)$$`,
            say: "Bước hai: với điểm B bằng không, một. Vectơ B H bằng t, hai t trừ một. Vuông góc với u: t nhân một cộng hai t trừ một nhân hai, bằng năm t trừ hai, bằng không. Suy ra t bằng hai phần năm, H bằng hai phần năm, bốn phần năm. Vậy P của e hai bằng hai phần năm, bốn phần năm." },
          { html: R`<div class="step"><b class="n">3</b><span>Xếp cột.</span></div>$$P=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$$<div class="callout">Đúng nhưng mất khoảng <b>3 phút</b>: giải hai phương trình, dễ sai dấu.</div>`,
            say: "Bước ba: xếp hai ảnh thành hai cột, ra đúng ma trận cũ. Cách này mất khoảng ba phút vì phải giải hai phương trình, dễ sai dấu. Giá trị của nó là cho em thấy hình học: P của x thật sự là chân đường vuông góc." }
        ]}
      ]},

      /* ================= Ý b ================= */
      { sec: "Ý b) — Tìm Ker và Im", title: "Giải Px = O và lấy các cột", scenes: [
        { title: "Ker và Im", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý b)</span>Giải $Px=O$ để tìm $\operatorname{Ker}$. Từ các cột của $P$ tìm $\operatorname{Im}$. Kiểm tra định lý số chiều.</div>`,
            say: "Ý b: tìm Ker và Im. Em dừng video và thử: giải phương trình P x bằng không để tìm Ker, lấy các cột của P để tìm Im, và kiểm tra định lý số chiều.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$Px=O$, với $P(x)=\dfrac{x_1+2x_2}5(1,2)$ và $(1,2)\neq O$.</span></div>$$Px=O\iff x_1+2x_2=0$$`,
            say: "Bước một: giải P x bằng không. Ta có P của x bằng x một cộng hai x hai chia năm, nhân vectơ một, hai. Vì vectơ một, hai khác không nên tích bằng không khi và chỉ khi số vô hướng bằng không, tức x một cộng hai x hai bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Đặt $x_2=s$ ⇒ $x_1=-2s$.</span></div>$$\operatorname{Ker}P=\{s(-2,1)\}=L\big((-2,1)\big)$$`,
            say: "Bước hai: đặt x hai bằng s tự do, thì x một bằng trừ hai s. Nghiệm là s nhân vectơ trừ hai, một. Vậy Ker P bằng bao tuyến tính của vectơ trừ hai, một: đó là đường thẳng vuông góc với y bằng hai x, đi qua gốc." },
          { html: R`<div class="step"><b class="n">3</b><span>$\operatorname{Im}P$ = bao tuyến tính các cột: cả hai cột đều $\parallel(1,2)$.</span></div>$$\operatorname{Im}P=L\big((1,2)\big)$$`,
            say: "Bước ba: Im P là bao tuyến tính của các cột. Cột một là một phần năm nhân một, hai. Cột hai là hai phần năm nhân một, hai. Cả hai cùng phương với vectơ một, hai. Vậy Im P bằng bao tuyến tính của một, hai, đó chính là đường thẳng y bằng hai x." },
          { html: R`<div class="box ok"><span class="lbl">Kiểm tra</span>$\dim\operatorname{Ker}P+\dim\operatorname{Im}P=1+1=2=\dim\mathbb R^2$ ✔ (định lý số chiều).<br>$(-2,1)\cdot(1,2)=-2+2=0$ ⇒ $\operatorname{Ker}\perp\operatorname{Im}$ ✔.</div>`,
            say: "Kiểm tra. Số chiều của Ker bằng một, số chiều của Im bằng một, cộng lại bằng hai, đúng bằng số chiều của R hai, thỏa định lý số chiều. Thêm nữa, tích vô hướng của trừ hai, một với một, hai bằng trừ hai cộng hai bằng không, nên Ker vuông góc với Im, đúng với phép chiếu vuông góc." }
        ]}
      ]},

      /* ================= Ý c ================= */
      { sec: "Ý c) — Chứng minh P² = P", title: "Nhân số, rồi lập luận một dòng", scenes: [
        { title: "Hai cách chứng minh", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý c)</span>Nhân $P\cdot P$ và so sánh với $P$. Rồi thử chứng minh <b>không cần nhân số</b>.</div>`,
            say: "Ý c: chứng minh P bình phương bằng P. Em dừng video, nhân hai ma trận P với P và so sánh với P. Sau đó thử nghĩ cách chứng minh không cần nhân số.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Đưa thừa số $\frac15$ ra ngoài: $P^2=\frac1{25}\begin{pmatrix}1&2\\2&4\end{pmatrix}^2$. Bốn phần tử:</span></div>$$\text{(1,1): }1\cdot1+2\cdot2=5$$$$\text{(1,2): }1\cdot2+2\cdot4=10$$$$\text{(2,1): }2\cdot1+4\cdot2=10$$$$\text{(2,2): }2\cdot2+4\cdot4=20$$`,
            say: "Cách thứ nhất, nhân số. Đưa một phần năm ra ngoài, P bình phương bằng một phần hai mươi lăm nhân ma trận một, hai, hai, bốn bình phương. Phần tử một một: một nhân một cộng hai nhân hai, bằng năm. Phần tử một hai: một nhân hai cộng hai nhân bốn, bằng mười. Phần tử hai một: hai nhân một cộng bốn nhân hai, bằng mười. Phần tử hai hai: hai nhân hai cộng bốn nhân bốn, bằng hai mươi." },
          { html: R`<div class="step"><b class="n">2</b><span>Rút gọn.</span></div>$$P^2=\frac1{25}\begin{pmatrix}5&10\\10&20\end{pmatrix}=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}=P\ ✔$$`,
            say: "Bước tiếp theo: ma trận một phần hai mươi lăm nhân năm, mười, mười, hai mươi. Chia tử và mẫu cho năm: một phần năm nhân một, hai, hai, bốn. Đúng bằng P. Vậy P bình phương bằng P." },
          { html: R`<div class="box pf"><span class="lbl">Cách 2 — hình học, 1 dòng</span>$P(x)\in$ đường thẳng $y=2x$. Chiếu một điểm <b>đã nằm trên</b> đường thẳng thì không đổi ⇒ $P(P(x))=P(x)$ với mọi $x$ ⇒ $P^2=P$.</div>`,
            say: "Cách thứ hai, lập luận hình học, chỉ một dòng. P của x luôn nằm trên đường thẳng y bằng hai x. Chiếu một điểm đã nằm sẵn trên đường thẳng thì điểm đó đứng yên. Vậy P của P của x bằng P của x với mọi x, tức P bình phương bằng P. Cách này hay vì không cần tính số." },
          { html: R`<div class="box pf"><span class="lbl">Cách 3 — đại số, dùng $P=\dfrac{u\,{}^tu}{{}^tu\,u}$</span>$$P^2=\frac{u\,({}^tu\,u)\,{}^tu}{({}^tu\,u)^2}=\frac{({}^tu\,u)\,u\,{}^tu}{({}^tu\,u)^2}=\frac{u\,{}^tu}{{}^tu\,u}=P$$ vì $\,{}^tu\,u$ là một <b>số</b>.</div>`,
            say: "Cách thứ ba, đại số. Dùng kết hợp: P bình phương bằng u, u chuyển vị nhân u, u chuyển vị, tất cả chia u chuyển vị nhân u, bình phương. Ở giữa là tích u chuyển vị nhân u, là một số, nên đưa ra ngoài. Rút gọn một thừa số u chuyển vị nhân u ở tử với mẫu, còn u nhân u chuyển vị chia u chuyển vị nhân u, chính là P. Cách này đúng cho mọi vectơ u khác không." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1 · công thức chiếu</td><td>Vector, Ch. I</td><td>≈ 2 phút</td><td>chưa nhớ cách 2</td></tr><tr><td>2 · $u\,{}^tu/{}^tu\,u$</td><td>Ch. II nhân ma trận</td><td>≈ 1 phút</td><td>nên dùng</td></tr><tr><td>3 · chân đường ⟂</td><td>Tọa độ lớp 10</td><td>≈ 3 phút</td><td>để hiểu hình</td></tr></table>`,
            say: "So sánh ba cách cho ý a. Cách một, công thức hình chiếu, khoảng hai phút. Cách hai, u nhân u chuyển vị chia u chuyển vị nhân u, chỉ khoảng một phút, là cách nên dùng. Cách ba, chân đường vuông góc, khoảng ba phút, chủ yếu để hiểu hình học." },
          { html: R`<div class="box warn"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 2</b>: ma trận ra trong 1 phút, $P^2=P$ chứng minh một dòng.<br>Ker $=$ đường vuông góc, Im $=$ chính đường thẳng: viết thẳng, thử $\dim$ cộng bằng 2.</div>`,
            say: "Cách nên chọn cho bài này là cách hai: ma trận ra trong một phút và P bình phương bằng P chứng minh được trong một dòng. Với ý b, em viết thẳng Ker là đường vuông góc với đường thẳng đã cho, Im là chính đường thẳng đó, rồi kiểm tra tổng số chiều bằng hai. Cả bài chỉ cần khoảng ba đến bốn phút." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span><ul><li>Chiếu lên <b>đường thẳng</b> với chỉ phương $u$ ⇒ $P=\dfrac{u\,{}^tu}{{}^tu\,u}$.</li><li>Chiếu lên $Ox$ hoặc $Oy$ ⇒ <b>nhìn thẳng</b>: $\operatorname{diag}(1,0)$ hoặc $\operatorname{diag}(0,1)$.</li><li>Đối xứng qua cùng đường: $S=2P-I$.</li></ul></div>`,
            say: "Quy tắc chung. Chiếu lên một đường thẳng có vectơ chỉ phương u thì dùng P bằng u u chuyển vị chia u chuyển vị u. Chiếu lên Ox hoặc Oy thì nhìn thẳng, ma trận là đường chéo một, không hoặc không, một. Và nếu đề hỏi đối xứng qua cùng đường thẳng thì lấy hai P trừ I." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử nhanh, tránh lỗi hay gặp", scenes: [
        { title: "Phép thử và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ok"><span class="lbl">⚡ Thử trong 10–30 giây</span>① Vết $P=\frac15+\frac45=1=$ hạng.<br>② $\det P=\frac{4}{25}-\frac{4}{25}=0$ (có Ker khác $O$).<br>③ $P(1,2)=(1,2)$ và $P(-2,1)=O$.<br>④ $P={}^tP$ (đối xứng) — chiếu <b>vuông góc</b> mới có tính chất này.</div>`,
            say: "Mẹo thử lại. Một: vết bằng một phần năm cộng bốn phần năm, bằng một, và bằng hạng. Hai: định thức bằng bốn phần hai mươi lăm trừ bốn phần hai mươi lăm, bằng không, vì phép chiếu có Ker khác không. Ba: P của một, hai bằng chính nó, và P của trừ hai, một bằng không. Bốn: ma trận P bằng chuyển vị của nó, vì đây là phép chiếu vuông góc." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo liên hệ</span>$I-P=\frac15\begin{pmatrix}4&-2\\-2&1\end{pmatrix}$ là phép chiếu lên $\operatorname{Ker}P$. Đối xứng qua $y=2x$: $S=2P-I=\frac15\begin{pmatrix}-3&4\\4&3\end{pmatrix}$, $\det S=-1$.</div>`,
            say: "Một mẹo liên hệ. I trừ P là phép chiếu lên Ker P, tức lên đường vuông góc. Và ma trận đối xứng qua đường thẳng y bằng hai x là hai P trừ I, bằng một phần năm nhân trừ ba, bốn, bốn, ba, có định thức trừ một. Nhớ được mối liên hệ này thì từ một phép chiếu em suy ra được phép đối xứng chỉ trong ba mươi giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Nhầm $u\,{}^tu$ (ma trận $2\times2$) với $\,{}^tu\,u$ (một số).<br>② Dùng <b>pháp tuyến</b> thay <b>chỉ phương</b> trong $P=\dfrac{u\,{}^tu}{{}^tu\,u}$ ⇒ ra phép chiếu lên đường vuông góc.<br>③ Quên chia cho $\,{}^tu\,u=5$.<br>④ Cơ sở của Im phải lấy vector $(1,2)$, không phải $(\frac15,\frac25)$ — nhưng cùng bao tuyến tính nên đều đúng.</div>`,
            say: "Bốn bẫy hay gặp. Một: nhầm u nhân u chuyển vị, là ma trận hai nhân hai, với u chuyển vị nhân u, là một số. Hai: dùng pháp tuyến thay vì chỉ phương trong công thức, kết quả sẽ là phép chiếu lên đường vuông góc, tức hoán đổi Ker và Im. Ba: quên chia cho năm. Bốn: về Im, lấy vectơ một, hai hay một phần năm, hai phần năm đều đúng vì cùng bao tuyến tính." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và điều cần nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$P=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$$$\operatorname{Ker}P=L\big((-2,1)\big)$, $\operatorname{Im}P=L\big((1,2)\big)$, $P^2=P$.</div>`,
            say: "Tổng kết đáp số. Ma trận phép chiếu P bằng một phần năm nhân ma trận một, hai, hai, bốn. Ker P là bao tuyến tính của trừ hai, một. Im P là bao tuyến tính của một, hai. Và P bình phương bằng P." },
          { html: R`<div class="box sum"><span class="lbl">Ba điều phải nhớ</span><ul><li>Chiếu lên đường có chỉ phương $u$: $P=\dfrac{u\,{}^tu}{{}^tu\,u}$ (Cách 2, 1 phút).</li><li>Ker $=$ đường vuông góc, Im $=$ chính đường thẳng; $\dim$ cộng bằng 2.</li><li>$P^2=P$; thử: vết $=1$, $\det=0$, $P=\,{}^tP$, $P(u)=u$.</li></ul></div>`,
            say: "Ba điều phải nhớ. Một: chiếu lên đường thẳng có chỉ phương u thì P bằng u u chuyển vị chia u chuyển vị u, chỉ mất một phút. Hai: Ker là đường vuông góc, Im là chính đường thẳng, số chiều cộng lại bằng hai. Ba: P bình phương bằng P, và thử lại bằng vết bằng một, định thức bằng không, P bằng chuyển vị của P, P của u bằng u. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
