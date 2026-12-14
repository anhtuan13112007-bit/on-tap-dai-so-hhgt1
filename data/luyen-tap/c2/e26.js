/* Video giải bài — Chương 2, e26: Bài 26 — Giáo trình (tìm a để hệ vô nghiệm, hai ý a và b) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e26"] = {
    id: "g-e26", title: "Bài 26 — tìm mọi giá trị của a để hệ phương trình vô nghiệm (hai ý a và b)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 26 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm mọi $a\in\mathbb R$ để các hệ sau <b>vô nghiệm</b>:<br>a)$$\begin{cases}x_1+x_2=5\\2x_1+ax_2=4\end{cases}$$b)$$\begin{cases}x_1+ax_2=2\\ax_1+2ax_2=4\end{cases}$$</div>`,
            say: "Chào em. Đây là video giải bài hai mươi sáu chương hai. Đề cho hai hệ phương trình, mỗi hệ có hai phương trình và hai ẩn, chứa tham số a. Yêu cầu: tìm mọi giá trị thực của a để từng hệ vô nghiệm. Ý a, phương trình một là x một cộng x hai bằng năm, phương trình hai là hai x một cộng a x hai bằng bốn. Ý b có hai phương trình chứa a ở cả hai hệ số." },
          { html: R`<div class="chips"><span class="chip c1">“Tìm mọi $a$” ⇒ tập các giá trị</span><span class="chip c2">Chỉ hỏi <b>vô nghiệm</b></span><span class="chip c3">Hệ $2\times2$ có tham số</span></div><div class="callout">Hai ý, hai câu trả lời độc lập: ý a) một tập giá trị, ý b) một tập giá trị.</div>`,
            say: "Thầy gạch chân ba điều. Một, tìm mọi a, tức là kết quả là một tập các giá trị chứ không phải một số. Hai, đề chỉ hỏi vô nghiệm, không hỏi vô số nghiệm; nhưng để phân biệt được, ta vẫn phải xét cả ba khả năng. Ba, cả hai hệ đều là hệ hai phương trình hai ẩn có tham số. Hai ý là hai câu trả lời riêng, ta làm lần lượt ý a rồi ý b." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 và các cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: biện luận theo tham số</span><span class="chip c2">Hệ vuông ⇒ định thức 🏆</span></div><div class="callout">Dấu hiệu: tham số trong hệ số + hỏi <b>vô nghiệm</b> ⇒ tìm $a$ làm hệ số trụ bằng 0, rồi xét vế phải.</div>`,
            say: "Nhận diện. Bài này thuộc dạng mười một, biện luận hệ phương trình theo tham số. Dấu hiệu: tham số nằm trong hệ số, và đề hỏi vô nghiệm. Hướng chung: tìm giá trị của a làm hệ số trụ bằng không, rồi xét vế phải của dòng đó. Nếu thầy nhắc đến dạng, em có thể xem thêm video ví dụ mẫu của dạng mười một, vì ý b chính là ví dụ mẫu ấy." },
          { html: R`<div class="chips"><span class="chip c1">Ý a: Cách 1 Gauss</span><span class="chip c2">Cách 2 Định thức 🏆</span><span class="chip c3">Cách 3 Hai đường thẳng</span></div><div class="callout">Ý b: Cách 1 Gauss, Cách 2 Định thức. Ý b trùng ví dụ mẫu Dạng 11 nên làm gọn hơn.</div>`,
            say: "Mỗi ý có nhiều cách. Ý a có ba cách: khử Gauss, định thức rồi thay số, và hình học hai đường thẳng. Ý b có hai cách đầu, vì ý b trùng với ví dụ mẫu dạng mười một, nên thầy làm gọn hơn và em có thể tham chiếu video của dạng đó. Sau đó ta so sánh để chọn cách nhanh nhất khi thi." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho các cách", scenes: [
        { title: "Biện luận theo hạng, định thức, đường thẳng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5–3.6 — Khử Gauss và biện luận</span>Sau khi bậc thang, dòng $(0\ 0\mid c)$:<br>• $c\neq0$ ⇒ $0=c$ ⇒ <b>vô nghiệm</b> ($\operatorname{rank}A\lt\operatorname{rank}(A\mid b)$).<br>• $c=0$ ⇒ bỏ dòng đó; còn nghiệm.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục ba chấm năm và ba chấm sáu. Sau khi khử Gauss, nếu có một dòng mà các hệ số đều bằng không còn vế phải c khác không, ta có phương trình không bằng c, vô lý, hệ vô nghiệm; khi đó hạng của A nhỏ hơn hạng của A gạch b. Nếu c bằng không, dòng đó là không bằng không, ta bỏ nó, hệ vẫn có nghiệm." },
          { html: R`<div class="box def"><span class="lbl">Ch. V §4.2–4.3 — Định thức</span>$A$ vuông: $\det A\neq0$ ⇒ hệ có <b>duy nhất</b> nghiệm (Cramer).<br>$\det A=0$ ⇒ <b>không duy nhất</b>: thay giá trị vào, xét vô nghiệm hay vô số.<br>$\begin{vmatrix}p&q\\r&s\end{vmatrix}=ps-qr$.</div>`,
            say: "Lý thuyết thứ hai, chương năm, mục bốn chấm hai và bốn chấm ba. Với hệ vuông, nếu định thức khác không thì nghiệm duy nhất theo Cramer. Nếu định thức bằng không thì hệ không có nghiệm duy nhất, ta phải thay giá trị tham số vào để xem vô nghiệm hay vô số nghiệm. Định thức cấp hai bằng p s trừ q r." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §4.1 — Hai đường thẳng</span>$px+qy=c$ có pháp vectơ $(p,q)$. Hai đường thẳng <b>song song, không trùng</b> ⇔ hệ <b>vô nghiệm</b>. Pháp vectơ cùng phương ⇔ định thức hệ số $=0$.</div>`,
            say: "Lý thuyết thứ ba, chương một mục bốn chấm một. Mỗi phương trình p x cộng q y bằng c là một đường thẳng có pháp vectơ p, q. Hệ vô nghiệm khi hai đường thẳng song song và không trùng nhau. Hai pháp vectơ cùng phương khi và chỉ khi định thức hệ số bằng không. Ba công cụ này đủ cho mọi cách trong video." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: Khử Gauss", title: "Ch. II §3.5–3.6 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước ý a", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, Cách 1</span>Khử $x_1$ ở phương trình 2, rồi xét hệ số của $x_2$: khi nào nó bằng 0 mà vế phải khác 0?</div>`,
            say: "Ý a, cách một, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng, khử x một ở phương trình hai, rồi xét hệ số của x hai: khi nào hệ số bằng không mà vế phải lại khác không. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận mở rộng</span></div>$$\left(\begin{array}{cc|c}1&1&5\\2&a&4\end{array}\right)$$<div class="callout">Trụ $=1\neq0$: không cần chia trường hợp.</div>`,
            say: "Bước một. Lập ma trận mở rộng: dòng một là một, một, gạch, năm. Dòng hai là hai, a, gạch, bốn. Phần tử đầu dòng một bằng một, khác không, nên làm trụ được mà không phải xét trường hợp." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-2D_1$: tính từng phần tử</span></div>$$2-2\cdot1=0$$$$a-2\cdot1=a-2$$$$4-2\cdot5=-6$$`,
            say: "Bước hai, lấy dòng hai trừ hai lần dòng một. Phần tử thứ nhất: hai trừ hai nhân một bằng không. Phần tử thứ hai: a trừ hai nhân một bằng a trừ hai. Vế phải: bốn trừ hai nhân năm, bốn trừ mười, bằng trừ sáu." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng 2 mới ứng với phương trình</span></div>$$\left(\begin{array}{cc|c}1&1&5\\0&a-2&-6\end{array}\right)$$$$(a-2)\,x_2=-6$$`,
            say: "Bước ba. Ma trận mới có dòng hai là không, a trừ hai, gạch, trừ sáu. Phương trình tương ứng là a trừ hai, nhân x hai, bằng trừ sáu. Vế phải trừ sáu khác không, nên mọi chuyện chỉ phụ thuộc vào hệ số a trừ hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$a=2$: hệ số của $x_2$ bằng 0</span></div>$$0\cdot x_2=-6\ \Rightarrow\ 0=-6$$<div class="callout">Vô lý ⇒ <b>vô nghiệm</b>: $\operatorname{rank}A=1\lt2=\operatorname{rank}(A\mid b)$.</div>`,
            say: "Bước bốn, a bằng hai. Khi đó hệ số của x hai bằng không, phương trình thành không nhân x hai bằng trừ sáu, tức không bằng trừ sáu, vô lý. Hệ vô nghiệm. Theo hạng: hạng của A bằng một, hạng của A gạch b bằng hai, hạng của A nhỏ hơn." },
          { html: R`<div class="step"><b class="n">5</b><span>$a\neq2$: chia được cho $a-2$</span></div>$$x_2=\dfrac{-6}{a-2}=\dfrac6{2-a}$$$$x_1=5-x_2=\dfrac{5a-4}{a-2}$$<div class="callout">Nghiệm <b>duy nhất</b> ⇒ không vô nghiệm.</div>`,
            say: "Bước năm, a khác hai. Khi đó ta chia được cho a trừ hai: x hai bằng trừ sáu chia a trừ hai. Thế ngược vào phương trình một, x một bằng năm trừ x hai, rút gọn được năm a trừ bốn, chia a trừ hai. Hệ có nghiệm duy nhất, nên chắc chắn không vô nghiệm." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số ý a)</span>Hệ vô nghiệm ⇔ $a=2$.<br>Cách 1 ≈ 2 phút.</div>`,
            say: "Đáp số ý a: hệ vô nghiệm khi và chỉ khi a bằng hai. Với mọi a khác hai, hệ có nghiệm duy nhất, nên không vô nghiệm. Em để ý, ở ý a tham số chỉ làm hệ số trụ bằng không tại đúng một giá trị, và tại giá trị đó vế phải trừ sáu khác không nên mâu thuẫn. Cách một mất khoảng hai phút." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: Định thức, rồi thay giá trị", title: "Ch. V · Ch. II §3.6 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước ý a", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, Cách 2</span>Tính $\det A$; tìm $a$ để $\det A=0$; thay giá trị đó vào hệ.</div>`,
            say: "Ý a, cách hai, định thức. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của ma trận hệ số theo a, tìm a làm định thức bằng không, rồi thay giá trị đó vào hệ để xem có vô nghiệm hay không. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Định thức hệ số</span></div>$$\det A=\begin{vmatrix}1&1\\2&a\end{vmatrix}=1\cdot a-1\cdot2=a-2$$<div class="callout">$a\neq2$ ⇒ $\det A\neq0$ ⇒ nghiệm duy nhất.</div>`,
            say: "Bước một. Định thức bằng một nhân a trừ một nhân hai, bằng a trừ hai. Nếu a khác hai thì định thức khác không, hệ có nghiệm duy nhất theo Cramer, không vô nghiệm. Chỉ còn một giá trị nghi ngờ là a bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay $a=2$ vào hệ</span></div>$$\begin{cases}x_1+x_2=5\\2x_1+2x_2=4\end{cases}$$<div class="callout">Từ (1): $2x_1+2x_2=2\cdot5=10\neq4$ ⇒ mâu thuẫn ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Bước hai, thay a bằng hai. Phương trình hai là hai x một cộng hai x hai bằng bốn. Nhưng từ phương trình một, hai x một cộng hai x hai phải bằng hai nhân năm, bằng mười. Mười khác bốn, mâu thuẫn. Vậy hệ vô nghiệm. Đáp số a bằng hai, chỉ mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: Hai đường thẳng song song", title: "Ch. I §4.1 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước ý a", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, Cách 3</span>Viết pháp vectơ của hai đường thẳng, tìm $a$ để chúng cùng phương, rồi kiểm tra có trùng không.</div>`,
            say: "Ý a, cách ba, hình học. Em hãy dừng video và thử làm theo cách này trước. Viết pháp vectơ của hai đường thẳng, tìm a để chúng cùng phương, rồi kiểm tra xem hai đường thẳng trùng hay song song. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Pháp vectơ</span></div>$$d_1:\ x_1+x_2=5$$$$\vec n_1=(1,1)$$$$d_2:\ 2x_1+ax_2=4$$$$\vec n_2=(2,a)$$`,
            say: "Bước một. Đường thẳng d một: x một cộng x hai bằng năm, có pháp vectơ n một bằng một, một. Đường thẳng d hai: hai x một cộng a x hai bằng bốn, có pháp vectơ n hai bằng hai, a." },
          { html: R`<div class="step"><b class="n">2</b><span>Cùng phương ⇔ $1\cdot a-1\cdot2=0$</span></div>$$a-2=0\iff a=2$$<div class="callout">$a\neq2$: hai đường thẳng <b>cắt</b> nhau ⇒ có nghiệm.</div>`,
            say: "Bước hai. Hai pháp vectơ cùng phương khi một nhân a trừ một nhân hai bằng không, tức a bằng hai. Nếu a khác hai thì hai đường thẳng cắt nhau, có đúng một giao điểm, nên hệ có nghiệm." },
          { html: R`<div class="step"><b class="n">3</b><span>$a=2$: $d_2$ trở thành $x_1+x_2=2$</span></div>$$d_1:\ x_1+x_2=5$$$$d_2:\ x_1+x_2=2$$<div class="callout">Cùng vế trái, vế phải khác ⇒ song song, <b>không trùng</b> ⇒ vô nghiệm. Đáp số $a=2$.</div>`,
            say: "Bước ba, a bằng hai. Chia phương trình d hai cho hai ta được x một cộng x hai bằng hai. Còn d một là x một cộng x hai bằng năm. Cùng vế trái nhưng vế phải khác nhau, nên hai đường thẳng song song và không trùng, không có điểm chung. Hệ vô nghiệm. Đáp số vẫn là a bằng hai." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: Khử Gauss", title: "Ch. II §3.5–3.6 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước ý b", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, Cách 1</span>Khử $x_1$ bằng $D_2-aD_1$. Tìm $a$ làm hệ số của $x_2$ bằng 0, rồi xét <b>từng</b> giá trị.</div>`,
            say: "Ý b, cách một, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Dùng dòng hai trừ a lần dòng một để khử x một, tìm a làm hệ số của x hai bằng không, rồi xét riêng từng giá trị, chú ý vế phải. Làm xong em bấm tiếp. Đây cũng là ví dụ mẫu của dạng mười một, em có thể xem video đó để học kỹ hơn.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2-aD_1$ trên $(A\mid b)$</span></div>$$\left(\begin{array}{cc|c}1&a&2\\a&2a&4\end{array}\right)\to\left(\begin{array}{cc|c}1&a&2\\0&2a-a^2&4-2a\end{array}\right)$$`,
            say: "Bước một. Ma trận mở rộng là một, a, gạch, hai; a, hai a, gạch, bốn. Lấy dòng hai trừ a lần dòng một: a trừ a nhân một bằng không; hai a trừ a nhân a bằng hai a trừ a bình phương; bốn trừ a nhân hai bằng bốn trừ hai a." },
          { html: R`<div class="step"><b class="n">2</b><span>Đặt nhân tử chung</span></div>$$a(2-a)\,x_2=2(2-a)$$<div class="callout">Hệ số trụ $a(2-a)=0\iff a=0$ hoặc $a=2$. Không chia khi chưa xét!</div>`,
            say: "Bước hai. Hai a trừ a bình phương bằng a nhân hai trừ a. Bốn trừ hai a bằng hai nhân hai trừ a. Phương trình là a nhân hai trừ a, nhân x hai, bằng hai nhân hai trừ a. Hệ số của x hai bằng không khi a bằng không hoặc a bằng hai, ta xét riêng hai giá trị này." },
          { html: R`<div class="step"><b class="n">3</b><span>$a=0$</span></div>$$0\cdot x_2=2\cdot2=4\ \Rightarrow\ 0=4$$<div class="callout">Vô lý ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Bước ba, a bằng không. Vế trái là không nhân x hai bằng không, vế phải là hai nhân hai trừ không, bằng bốn. Ta được không bằng bốn, vô lý. Vậy a bằng không làm hệ vô nghiệm." },
          { html: R`<div class="step"><b class="n">4</b><span>$a=2$</span></div>$$0\cdot x_2=2\cdot0=0\ \Rightarrow\ 0=0$$<div class="callout">Luôn đúng ⇒ <b>vô số nghiệm</b>: $x_2=t$, $x_1=2-2t$. Không vô nghiệm.</div>`,
            say: "Bước bốn, a bằng hai. Vế phải là hai nhân hai trừ hai, bằng không, nên ta được không bằng không, luôn đúng. Hệ có vô số nghiệm: x hai bằng t tùy ý, x một bằng hai trừ hai t. Đây là bẫy: hệ số trụ bằng không nhưng hệ không vô nghiệm, nên a bằng hai không thuộc đáp số." },
          { html: R`<div class="step"><b class="n">5</b><span>$a\neq0,2$: chia được</span></div>$$x_2=\dfrac2a$$$$x_1=2-a\cdot\dfrac2a=0$$<div class="callout">Nghiệm duy nhất $\left(0,\dfrac2a\right)$ ⇒ không vô nghiệm.</div>`,
            say: "Bước năm, a khác không và khác hai. Chia hai vế cho a nhân hai trừ a, ta được x hai bằng hai chia a. Thế vào phương trình một: x một bằng hai trừ a nhân hai chia a, bằng hai trừ hai, bằng không. Nghiệm duy nhất, nên không vô nghiệm." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số ý b)</span>Hệ vô nghiệm ⇔ $a=0$.<br>(Với $a=2$: vô số nghiệm; còn lại: duy nhất.) Cách 1 ≈ 3 phút.</div>`,
            say: "Đáp số ý b: hệ vô nghiệm khi và chỉ khi a bằng không. Với a bằng hai thì hệ vô số nghiệm, và với các giá trị còn lại thì nghiệm duy nhất. Cách một mất khoảng ba phút." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: Định thức, rồi thay giá trị", title: "Ch. V · Ch. II §3.6 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước ý b", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, Cách 2</span>Tính $\det A$, tìm $a$ để $\det A=0$, thay từng giá trị vào hệ gốc để phân biệt vô nghiệm và vô số nghiệm.</div>`,
            say: "Ý b, cách hai, định thức rồi thay số. Em hãy dừng video và thử làm theo cách này trước. Tính định thức theo a, tìm các giá trị làm định thức bằng không, thay từng giá trị vào hệ gốc để phân biệt vô nghiệm với vô số nghiệm. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Định thức</span></div>$$\det A=\begin{vmatrix}1&a\\a&2a\end{vmatrix}=2a-a^2=a(2-a)$$<div class="callout">$a\neq0,2$ ⇒ $\det A\neq0$ ⇒ duy nhất. Nghi ngờ: $a=0$, $a=2$.</div>`,
            say: "Bước một. Định thức bằng một nhân hai a trừ a nhân a, bằng hai a trừ a bình phương, bằng a nhân hai trừ a. Khi a khác không và khác hai, định thức khác không, nghiệm duy nhất. Hai giá trị nghi ngờ là a bằng không và a bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay $a=0$</span></div>$$\begin{cases}x_1=2\\0=4\end{cases}$$<div class="callout">Phương trình 2 thành $0=4$ ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Bước hai, thay a bằng không. Phương trình một thành x một bằng hai. Phương trình hai thành không bằng bốn, mâu thuẫn. Vậy a bằng không cho hệ vô nghiệm." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay $a=2$</span></div>$$\begin{cases}x_1+2x_2=2\\2x_1+4x_2=4\end{cases}$$<div class="callout">Phương trình 2 $=2\times$ phương trình 1 (cả vế phải) ⇒ <b>vô số nghiệm</b>, không vô nghiệm.</div>`,
            say: "Bước ba, thay a bằng hai. Phương trình hai gấp đôi phương trình một ở cả vế trái lẫn vế phải, vì hai nhân hai bằng bốn. Hai phương trình là một, hệ vô số nghiệm, không thuộc đáp số. Vậy chỉ có a bằng không. Cách hai mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Khử Gauss</td><td>Ch. II §3.5</td><td>2–3 phút</td><td>Hệ không vuông</td></tr><tr><td>2 Định thức + thay số</td><td>Ch. V · II §3.6</td><td>1–2 phút</td><td>🏆 Hệ vuông</td></tr><tr><td>3 Hai đường thẳng</td><td>Ch. I §4.1</td><td>≈ 1 phút</td><td>Hệ $2\times2$ (ý a)</td></tr></table>`,
            say: "Bảng so sánh. Cách một, khử Gauss, hai đến ba phút, dùng cho mọi hệ. Cách hai, định thức rồi thay số, một đến hai phút, nhanh cho hệ vuông. Cách ba, hình học hai đường thẳng, khoảng một phút, chỉ cho hệ hai phương trình hai ẩn như ý a. Khi thi vẫn nên trình bày bằng đại số rõ ràng." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b> cho cả hai ý: ý a) $\det=a-2$; ý b) $\det=a(2-a)$, rồi <b>thay từng giá trị</b>.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Hệ $2\times2$ hay $3\times3$ có tham số ⇒ <b>định thức trước</b>; $\det=0$ chưa chắc vô nghiệm — luôn <b>thay lại</b>.</div>`,
            say: "Cho bài này, thầy khuyên cách hai cho cả hai ý. Ý a, định thức bằng a trừ hai, chỉ còn a bằng hai để thay. Ý b, định thức bằng a nhân hai trừ a, thay a bằng không và a bằng hai. Quy tắc chung: hệ vuông có tham số thì tính định thức trước. Định thức bằng không chưa chắc là vô nghiệm, em luôn phải thay lại giá trị đó vào hệ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại trong 10–30 giây", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>Hệ $2\times2$: <b>vô nghiệm ⇔ hệ số tỉ lệ nhưng vế phải không cùng tỉ lệ</b>.<br>Ý a: $(1,1)$ và $(2,a)$ tỉ lệ khi $a=2$; vế phải $5$ và $4$: $2\cdot5=10\neq4$ ⇒ vô nghiệm.</div>`,
            say: "Mẹo nhìn nhanh. Với hệ hai phương trình hai ẩn, hệ vô nghiệm khi các hệ số tỉ lệ với nhau nhưng vế phải không tỉ lệ cùng hệ số đó. Ở ý a, hệ số một, một và hai, a tỉ lệ khi a bằng hai, tỉ số là hai. Khi đó vế phải năm phải biến thành mười mới trùng bốn, mà bốn khác mười, nên vô nghiệm. Nhìn ra ngay đáp số a bằng hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Ý b: kết luận $a=0$ <b>và</b> $a=2$ cùng vô nghiệm — sai, $a=2$ là <b>vô số</b> nghiệm.<br>② Chia cho $a$ hoặc $2-a$ khi chưa xét $=0$.<br>③ Chỉ tính định thức, không thay lại.</div>`,
            say: "Ba bẫy hay gặp. Bẫy một, ở ý b, nhiều bạn thấy hệ số trụ bằng không tại a bằng không và a bằng hai nên kết luận cả hai đều vô nghiệm; thực ra a bằng hai cho vô số nghiệm. Bẫy hai, chia cho a hoặc cho hai trừ a khi chưa xét trường hợp bằng không. Bẫy ba, chỉ tính định thức rồi dừng, không thay lại giá trị để kiểm tra." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Ý a), $a=3$: nghiệm $(11,-6)$ ⇒ $11-6=5$ ✔, $22-18=4$ ✔ (có nghiệm).<br>Ý b), $a=1$: nghiệm $(0,2)$ ⇒ $0+2=2$ ✔, $0+2\cdot2=4$ ✔.</div><div class="callout">Với đúng giá trị tìm được, thay thẳng vào hệ để thấy <b>một phương trình mâu thuẫn</b>.</div>`,
            say: "Cách thử lại nhanh. Chọn một giá trị a ngoài đáp số để chắc chắn hệ có nghiệm. Ý a, a bằng ba: nghiệm là mười một, trừ sáu; mười một trừ sáu bằng năm đúng, hai mươi hai trừ mười tám bằng bốn đúng. Ý b, a bằng một: nghiệm là không, hai; không cộng hai bằng hai đúng, không cộng hai nhân hai bằng bốn đúng. Còn với đáp số, thay thẳng vào hệ sẽ thấy một phương trình mâu thuẫn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều mang đi thi", scenes: [
        { title: "Tóm tắt bài 26", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) Vô nghiệm ⇔ $a=2$.<br>b) Vô nghiệm ⇔ $a=0$ (còn $a=2$: vô số nghiệm).</div><div class="box def"><span class="lbl">Cách làm</span>Định thức theo $a$ ⇒ giá trị nghi ngờ ⇒ <b>thay từng giá trị</b>, xét vế phải.</div>`,
            say: "Tổng kết. Ý a, hệ vô nghiệm khi và chỉ khi a bằng hai. Ý b, hệ vô nghiệm khi và chỉ khi a bằng không; còn a bằng hai thì vô số nghiệm. Cách làm: tính định thức theo a, tìm các giá trị nghi ngờ, rồi thay từng giá trị vào hệ để xét vế phải." },
          { html: R`<div class="chips"><span class="chip c1">Vuông ⇒ định thức</span><span class="chip c2">Thay lại từng giá trị</span><span class="chip c3">Không chia khi chưa xét $=0$</span><span class="chip c4">Hệ số tỉ lệ + vế phải lệch ⇒ vô nghiệm</span></div>`,
            say: "Những điều mang đi thi. Hệ vuông có tham số thì tính định thức trước. Thay lại từng giá trị nghi ngờ vào hệ. Không chia khi chưa xét bằng không. Và nhớ mẹo nhìn nhanh: hệ số tỉ lệ nhưng vế phải lệch thì vô nghiệm. Cảm ơn em đã theo dõi, hẹn gặp lại ở bài sau." }
        ]}
      ]}
    ]
  };
})();
