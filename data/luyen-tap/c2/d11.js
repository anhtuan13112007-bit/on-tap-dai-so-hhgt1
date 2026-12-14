/* Video giải bài — Chương 2, d11: Dạng 11 — ví dụ mẫu (biện luận hệ phương trình theo tham số; số nghiệm theo hạng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d11"] = {
    id: "g-d11", title: "Dạng 11 — Biện luận hệ phương trình theo tham số: tìm a để hệ vô nghiệm, duy nhất nghiệm hay vô số nghiệm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 11</h3><div class="box q"><span class="lbl">Đề bài (Bài 26b)</span>Tìm $a$ để hệ sau <b>vô nghiệm</b>:$$\begin{cases}x_1+ax_2=2\\ax_1+2ax_2=4\end{cases}$$</div>`,
            say: "Chào em. Đây là video ví dụ mẫu của dạng mười một, biện luận hệ phương trình tuyến tính theo tham số. Đề bài: tìm a để hệ hai phương trình, phương trình một là x một cộng a nhân x hai bằng hai, phương trình hai là a nhân x một cộng hai a nhân x hai bằng bốn, vô nghiệm. Đây cũng chính là ý b của Bài hai mươi sáu. Video này dạy cả dạng bài, nên thầy làm thật chậm. Em nhớ dừng video để tự thử ở những chỗ thầy nhắc." },
          { html: R`<div class="chips"><span class="chip c1">Tham số $a$ nằm trong <b>hệ số</b></span><span class="chip c2">Hỏi: giá trị nào của $a$ ⇒ vô nghiệm</span><span class="chip c3">Hệ $2\times2$ (vuông)</span></div><div class="callout">Đáp số là <b>tập các giá trị của $a$</b>, không phải một nghiệm $(x_1,x_2)$.</div>`,
            say: "Thầy gạch chân ba điều. Một, tham số a nằm ngay trong các hệ số, nên mỗi giá trị của a cho ta một hệ khác nhau. Hai, câu hỏi là với giá trị nào của a thì hệ vô nghiệm. Ba, hệ có hai phương trình, hai ẩn, tức là hệ vuông. Chú ý đáp số của bài là một tập các giá trị của a, chứ không phải nghiệm x một, x hai." },
          { html: R`<div class="chips"><span class="chip c1">Vô nghiệm</span><span class="chip c2">Duy nhất nghiệm</span><span class="chip c3">Vô số nghiệm</span></div><div class="callout">Mỗi hệ tuyến tính chỉ rơi vào <b>đúng một</b> trong ba khả năng. Việc của ta: <b>chia các giá trị của $a$</b> vào ba nhóm này.</div>`,
            say: "Một sự thật quan trọng của hệ phương trình tuyến tính: tập nghiệm chỉ có ba khả năng, hoặc vô nghiệm, hoặc có đúng một nghiệm, hoặc có vô số nghiệm. Không bao giờ có đúng hai nghiệm hay ba nghiệm. Vì vậy việc của ta là chia các giá trị của a vào ba nhóm đó, rồi đọc ra nhóm vô nghiệm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu và các bước chung của Dạng 11", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">“Tìm $a$ để hệ vô nghiệm / duy nhất / vô số”</span><span class="chip c2">“Biện luận theo tham số”</span><span class="chip c3">“Xét mọi khả năng của tập nghiệm”</span></div><div class="callout">Thấy <b>tham số trong hệ số</b> hoặc hỏi <b>số nghiệm</b> ⇒ đây là Dạng 11.</div>`,
            say: "Nhận diện. Dạng mười một có ba dấu hiệu. Đề hỏi tìm tham số để hệ vô nghiệm, hoặc duy nhất nghiệm, hoặc vô số nghiệm. Đề ghi chữ biện luận theo tham số. Hoặc đề yêu cầu xét mọi khả năng của tập nghiệm theo số phương trình, số ẩn và hạng. Chỉ cần thấy tham số nằm trong hệ số, hoặc câu hỏi nhắm vào số nghiệm, là em nghĩ ngay đến dạng này." },
          { html: R`<div class="step"><b class="n">1</b><span>Lập $(A\mid b)$, khử Gauss, giữ biểu thức chứa tham số ở cuối</span></div><div class="step"><b class="n">2</b><span>Tìm giá trị làm <b>hệ số trụ bằng 0</b>; xét riêng từng giá trị</span></div><div class="step"><b class="n">3</b><span>Kết luận theo §3.6: so $\operatorname{rank}A$, $\operatorname{rank}(A\mid b)$, $n$</span></div>`,
            say: "Ba bước chung của dạng này. Bước một, lập ma trận mở rộng A gạch b, khử Gauss, và cố gắng để các biểu thức chứa tham số dồn xuống cuối. Bước hai, tìm những giá trị của tham số làm hệ số trụ bằng không, rồi xét riêng từng giá trị đó. Bước ba, kết luận theo mục ba chấm sáu: so sánh hạng của A, hạng của A gạch b, và số ẩn n." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Khử Gauss, xét hệ số trụ</span><span class="chip c2">Cách 2: Định thức rồi thay từng giá trị 🏆</span><span class="chip c3">Cách 3: Hai đường thẳng (Ch. I)</span></div>`,
            say: "Ví dụ này có ba cách giải. Cách một, khử Gauss rồi xét hệ số trụ, chương hai mục ba chấm năm và ba chấm sáu. Cách hai, tính định thức trước để tìm các giá trị nghi ngờ, rồi thay từng giá trị vào; dùng kiến thức chương năm. Cách ba, nhìn hệ như hai đường thẳng trong mặt phẳng, dùng chương một. Thầy sẽ giải trọn cả ba cách để em so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Biện luận theo hạng, định thức, hai đường thẳng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 · Ch. IV §1.4 — Biện luận theo hạng</span>Hệ $Ax=b$, $n$ ẩn, $r=\operatorname{rank}A$:<table class="mini"><tr><td><b>Hạng</b></td><td><b>Kết luận</b></td><td><b>Bậc tự do</b></td></tr><tr><td>$r\lt\operatorname{rank}(A\mid b)$</td><td>vô nghiệm</td><td>—</td></tr><tr><td>$r=\operatorname{rank}(A\mid b)=n$</td><td>duy nhất</td><td>$0$</td></tr><tr><td>$r=\operatorname{rank}(A\mid b)\lt n$</td><td>vô số</td><td>$n-r$</td></tr></table></div>`,
            say: "Lý thuyết thứ nhất, biện luận theo hạng, chương hai mục ba chấm sáu, và định lý Kronecker Capelli ở chương bốn mục một chấm bốn. Gọi r là hạng của A. Nếu hạng của A nhỏ hơn hạng của A gạch b thì hệ vô nghiệm. Nếu hai hạng bằng nhau và bằng số ẩn n thì nghiệm duy nhất. Nếu hai hạng bằng nhau và nhỏ hơn n thì vô số nghiệm, với n trừ r tham số tự do." },
          { html: R`<div class="box def"><span class="lbl">Vì sao (Ch. II §3.6)</span>Sau khi bậc thang, dòng cuối có dạng $(0\ 0\mid c)$:<br>• $c\neq0$: phương trình $0=c$ ⇒ <b>vô nghiệm</b>.<br>• $c=0$: phương trình $0=0$ ⇒ <b>bỏ được</b>, ẩn còn lại giải được.</div>`,
            say: "Vì sao có kết quả đó? Sau khi khử Gauss, nếu xuất hiện một dòng có tất cả hệ số bằng không, vế phải là c. Nếu c khác không, dòng đó là phương trình không bằng c, vô lý, hệ vô nghiệm. Nếu c bằng không, dòng đó là không bằng không, luôn đúng, ta bỏ được. Vậy mấu chốt là so sánh vế phải của dòng toàn số không với số không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2–4.3 — Định thức và hệ vuông</span>$A$ vuông cấp $n$: $\det A\neq0\iff\operatorname{rank}A=n\iff$ hệ có <b>duy nhất</b> nghiệm (Cramer).<div class="callout">$\det A=0$ chỉ cho biết <b>không duy nhất</b>: còn phải xét vô nghiệm hay vô số.</div></div>`,
            say: "Lý thuyết thứ hai, từ chương năm, mục bốn chấm hai và bốn chấm ba. Với ma trận A vuông cấp n, định thức khác không tương đương hạng bằng n, tương đương hệ có nghiệm duy nhất theo quy tắc Cramer. Nhưng em nhớ kỹ: định thức bằng không chỉ cho biết hệ không có nghiệm duy nhất. Sau đó em còn phải xét tiếp là vô nghiệm hay vô số nghiệm." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §4.1 — Đường thẳng trong mặt phẳng</span>$px+qy=c$ có <b>pháp vectơ</b> $\vec n=(p,q)$.<br>Hai đường thẳng: <b>cắt</b> ⇒ 1 nghiệm; <b>song song</b> ⇒ vô nghiệm; <b>trùng</b> ⇒ vô số.<br>Song song hoặc trùng ⇔ $\vec n_1\parallel\vec n_2$.</div>`,
            say: "Lý thuyết thứ ba, chương một mục bốn chấm một. Mỗi phương trình p x cộng q y bằng c, với p, q không đồng thời bằng không, là một đường thẳng, có pháp vectơ n bằng p, q. Giao điểm của hai đường thẳng chính là nghiệm của hệ. Hai đường thẳng cắt nhau thì có một nghiệm, song song thì vô nghiệm, trùng nhau thì vô số nghiệm. Song song hoặc trùng khi hai pháp vectơ cùng phương." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử Gauss, xét hệ số trụ", title: "Ch. II §3.5–3.6 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Lập $(A\mid b)$, khử $x_1$ ở phương trình 2, rồi tìm giá trị của $a$ làm hệ số của $x_2$ bằng 0.</div>`,
            say: "Cách một, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng, dùng phép biến đổi dòng để khử x một ở phương trình hai, rồi tìm những giá trị của a làm hệ số của x hai bằng không và xét riêng từng giá trị. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Lập ma trận mở rộng $(A\mid b)$</span></div>$$\left(\begin{array}{cc|c}1&a&2\\a&2a&4\end{array}\right)$$`,
            say: "Bước một. Lập ma trận mở rộng. Dòng một là một, a, gạch, hai, lấy từ phương trình x một cộng a x hai bằng hai. Dòng hai là a, hai a, gạch, bốn, lấy từ phương trình a x một cộng hai a x hai bằng bốn. Phần bên trái gạch là ma trận hệ số A, bên phải là cột vế phải b." },
          { html: R`<div class="step"><b class="n">2</b><span>Trụ thứ nhất là $1\neq0$ ⇒ khử $x_1$ ở dòng 2 bằng $D_2-aD_1$</span></div><div class="callout">Trụ bằng $1$ nên <b>không cần xét trường hợp</b> — đây là chỗ thuận lợi của đề.</div>`,
            say: "Bước hai. Phần tử đầu dòng một bằng một, khác không, nên ta dùng nó làm trụ mà không phải chia trường hợp. Để khử x một ở dòng hai, ta lấy dòng hai trừ a lần dòng một. Phép biến đổi sơ cấp này không đổi tập nghiệm, theo mệnh đề ba chấm ba của chương hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính từng phần tử của dòng 2 mới</span></div>$$a-a\cdot1=0$$$$2a-a\cdot a=2a-a^2$$$$4-a\cdot2=4-2a$$`,
            say: "Bước ba, tính từng phần tử của dòng hai mới. Phần tử thứ nhất: a trừ a nhân một bằng không. Phần tử thứ hai: hai a trừ a nhân a, bằng hai a trừ a bình phương. Phần tử vế phải: bốn trừ a nhân hai, bằng bốn trừ hai a. Mỗi phần tử là phần tử cũ trừ a lần phần tử tương ứng của dòng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Ma trận sau khi khử</span></div>$$\left(\begin{array}{cc|c}1&a&2\\0&2a-a^2&4-2a\end{array}\right)$$`,
            say: "Ma trận sau khi khử có dòng một giữ nguyên là một, a, gạch, hai. Dòng hai là không, hai a trừ a bình phương, gạch, bốn trừ hai a. Dòng hai bây giờ ứng với phương trình chỉ chứa x hai: hai a trừ a bình phương, nhân x hai, bằng bốn trừ hai a." },
          { html: R`<div class="step"><b class="n">5</b><span>Phân tích thành nhân tử</span></div>$$2a-a^2=a(2-a)$$$$4-2a=2(2-a)$$$$a(2-a)\,x_2=2(2-a)$$`,
            say: "Bước năm, phân tích thành nhân tử để thấy rõ giá trị đặc biệt. Hai a trừ a bình phương bằng a nhân hai trừ a. Bốn trừ hai a bằng hai nhân hai trừ a. Phương trình của dòng hai trở thành a nhân hai trừ a, nhân x hai, bằng hai nhân hai trừ a. Hai vế đều có thừa số hai trừ a, hệ số của x hai thì có thêm thừa số a." },
          { html: R`<div class="step"><b class="n">6</b><span>Giá trị làm hệ số trụ bằng 0</span></div>$$a(2-a)=0\iff a=0\ \text{hoặc}\ a=2$$<div class="callout">Đừng chia hai vế cho $a(2-a)$ khi chưa biết nó khác 0!</div>`,
            say: "Bước sáu. Hệ số của x hai là a nhân hai trừ a. Nó bằng không khi và chỉ khi a bằng không hoặc a bằng hai. Em tuyệt đối không được chia hai vế cho a nhân hai trừ a khi chưa biết nó khác không. Ta tách ba trường hợp: a khác không và khác hai; a bằng không; a bằng hai." },
          { html: R`<div class="step"><b class="n">7</b><span>$a\neq0$ và $a\neq2$: chia được</span></div>$$x_2=\dfrac{2(2-a)}{a(2-a)}=\dfrac2a$$$$x_1=2-ax_2=2-2=0$$<div class="callout">Nghiệm <b>duy nhất</b> $\left(0,\dfrac2a\right)$; $\operatorname{rank}A=\operatorname{rank}(A\mid b)=2=n$.</div>`,
            say: "Trường hợp một: a khác không và a khác hai. Khi đó a nhân hai trừ a khác không, ta chia được hai vế. x hai bằng hai nhân hai trừ a, chia cho a nhân hai trừ a, rút gọn còn hai chia a. Thế ngược vào phương trình một: x một bằng hai trừ a nhân x hai, bằng hai trừ hai, bằng không. Vậy có nghiệm duy nhất, x một bằng không, x hai bằng hai chia a. Hai hạng bằng nhau và bằng hai." },
          { html: R`<div class="step"><b class="n">8</b><span>$a=0$: dòng 2 là $(0\ 0\mid 4)$</span></div>$$0\cdot x_2=2\cdot(2-0)=4\ \Rightarrow\ 0=4$$<div class="callout">Vô lý ⇒ <b>vô nghiệm</b>: $\operatorname{rank}A=1\lt2=\operatorname{rank}(A\mid b)$.</div>`,
            say: "Trường hợp hai: a bằng không. Thay a bằng không vào dòng hai: hệ số của x hai bằng không, còn vế phải là hai nhân hai trừ không, bằng bốn. Ta được phương trình không nhân x hai bằng bốn, tức là không bằng bốn, vô lý. Vậy hệ vô nghiệm. Theo hạng: A có hạng một, còn A gạch b có hạng hai, hạng của A nhỏ hơn." },
          { html: R`<div class="step"><b class="n">9</b><span>$a=2$: dòng 2 là $(0\ 0\mid 0)$</span></div>$$0\cdot x_2=2\cdot(2-2)=0\ \Rightarrow\ 0=0$$<div class="callout">Luôn đúng ⇒ $x_2=t$ tự do, $x_1=2-2t$: <b>vô số nghiệm</b> (bậc tự do $2-1=1$).</div>`,
            say: "Trường hợp ba: a bằng hai. Dòng hai là không, không, gạch, hai nhân hai trừ hai, bằng không. Phương trình không bằng không luôn đúng, ta bỏ nó. Chỉ còn phương trình một: x một cộng hai x hai bằng hai. Chọn x hai bằng t tùy ý, thì x một bằng hai trừ hai t. Hệ vô số nghiệm, với một tham số tự do, vì n trừ r bằng hai trừ một bằng một." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Vô nghiệm ⇔ $a=0$.<br>$a=2$: vô số nghiệm; $a\neq0,2$: duy nhất nghiệm.<br>Cách 1 ≈ 3 phút.</div>`,
            say: "Kết luận cách một. Hệ vô nghiệm khi và chỉ khi a bằng không. Khi a bằng hai, hệ có vô số nghiệm. Khi a khác không và khác hai, hệ có nghiệm duy nhất. Em để ý: a bằng hai làm hệ số trụ bằng không nhưng hệ không vô nghiệm, vì vế phải cũng bằng không. Cách một mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức, rồi thay từng giá trị", title: "Ch. V · Ch. II §3.6 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $\det A$ theo $a$. Tìm $a$ làm $\det A=0$, rồi <b>thay từng giá trị</b> đó vào hệ để xem vô nghiệm hay vô số nghiệm.</div>`,
            say: "Cách hai, định thức trước. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của ma trận hệ số theo a, tìm những giá trị của a làm định thức bằng không, rồi thay từng giá trị đó vào hệ gốc để xem hệ vô nghiệm hay vô số nghiệm. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ vuông $2\times2$ ⇒ tính định thức</span></div>$$\det A=\begin{vmatrix}1&a\\a&2a\end{vmatrix}$$$$=1\cdot2a-a\cdot a=2a-a^2=a(2-a)$$`,
            say: "Bước một. Hệ có hai phương trình, hai ẩn nên ma trận A vuông, ta tính định thức. Định thức cấp hai bằng tích đường chéo chính trừ tích đường chéo phụ: một nhân hai a, trừ a nhân a, bằng hai a trừ a bình phương, bằng a nhân hai trừ a." },
          { html: R`<div class="step"><b class="n">2</b><span>$\det A\neq0$ ⇒ nghiệm duy nhất (Cramer)</span></div>$$a\neq0\ \text{và}\ a\neq2\ \Rightarrow\ \text{duy nhất}$$<div class="callout">Chỉ còn <b>hai giá trị nghi ngờ</b>: $a=0$ và $a=2$.</div>`,
            say: "Bước hai. Theo chương năm, nếu định thức khác không thì hệ có nghiệm duy nhất. Định thức khác không khi a khác không và a khác hai. Vậy với các giá trị này hệ chắc chắn không vô nghiệm. Chỉ còn hai giá trị nghi ngờ là a bằng không và a bằng hai, ta thay từng giá trị vào hệ." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay $a=0$ vào hệ</span></div>$$\begin{cases}x_1=2\\0=4\end{cases}$$<div class="callout">Phương trình 2 thành $0=4$ ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Bước ba, thay a bằng không. Phương trình một thành x một cộng không nhân x hai bằng hai, tức x một bằng hai. Phương trình hai thành không nhân x một cộng không nhân x hai bằng bốn, tức là không bằng bốn. Vô lý, nên hệ vô nghiệm. Em chú ý: phương trình hai không biến mất, nó biến thành một đẳng thức sai." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay $a=2$ vào hệ</span></div>$$\begin{cases}x_1+2x_2=2\\2x_1+4x_2=4\end{cases}$$<div class="callout">Phương trình 2 $=2\times$ phương trình 1 (cả vế phải: $4=2\cdot2$) ⇒ <b>vô số nghiệm</b>.</div>`,
            say: "Bước bốn, thay a bằng hai. Phương trình một là x một cộng hai x hai bằng hai. Phương trình hai là hai x một cộng bốn x hai bằng bốn. Nhân phương trình một với hai ta được đúng phương trình hai, kể cả vế phải, vì hai nhân hai bằng bốn. Hai phương trình thực chất là một, nên hệ có vô số nghiệm." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số (trùng Cách 1)</span>$a=0$: vô nghiệm; $a=2$: vô số nghiệm; còn lại: duy nhất.<br>Vậy hệ vô nghiệm ⇔ $a=0$. Cách 2 ≈ 2 phút.</div>`,
            say: "Kết luận giống cách một: hệ vô nghiệm khi và chỉ khi a bằng không. Cách hai mất khoảng hai phút, nhanh hơn vì định thức cho ngay các giá trị nghi ngờ, rồi thay số là phân biệt được vô nghiệm với vô số nghiệm. Nhược điểm: cách này chỉ dùng được ngay khi số phương trình bằng số ẩn." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hình học: hai đường thẳng", title: "Ch. I §4.1 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Xem mỗi phương trình là một đường thẳng. Khi nào hai pháp vectơ cùng phương? Khi đó hai đường thẳng trùng hay song song?</div>`,
            say: "Cách ba, hình học. Em hãy dừng video và thử làm theo cách này trước. Coi mỗi phương trình là một đường thẳng trong mặt phẳng, viết pháp vectơ của chúng, tìm a để hai pháp vectơ cùng phương, rồi xét xem lúc đó hai đường thẳng trùng nhau hay song song. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Mỗi phương trình là một đường thẳng</span></div>$$d_1:\ x_1+ax_2=2$$$$\vec n_1=(1,a)$$$$d_2:\ ax_1+2ax_2=4$$$$\vec n_2=(a,2a)$$`,
            say: "Bước một. Xem x một và x hai là hai tọa độ trong mặt phẳng. Phương trình một là đường thẳng d một, có pháp vectơ n một bằng một, a. Phương trình hai là đường thẳng d hai, có pháp vectơ n hai bằng a, hai a. Nghiệm của hệ là các điểm chung của d một và d hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Vô nghiệm ⇔ hai đường thẳng song song, không trùng</span></div><div class="callout">Song song hoặc trùng ⇒ $\vec n_1\parallel\vec n_2$: $\ 1\cdot2a-a\cdot a=0$.</div>$$a(2-a)=0\iff a=0\ \text{hoặc}\ a=2$$`,
            say: "Bước hai. Hệ vô nghiệm khi hai đường thẳng không có điểm chung, tức song song và không trùng. Muốn song song hoặc trùng thì hai pháp vectơ phải cùng phương, nghĩa là một nhân hai a trừ a nhân a bằng không. Đây chính là định thức ở cách hai. Ta được a nhân hai trừ a bằng không, tức a bằng không hoặc a bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$a=2$: hai đường thẳng <b>trùng</b></span></div>$$d_1:\ x_1+2x_2=2$$$$d_2:\ 2x_1+4x_2=4$$<div class="callout">Chia $d_2$ cho 2 được đúng $d_1$ ⇒ trùng ⇒ vô số nghiệm.</div>`,
            say: "Bước ba, a bằng hai. d một là x một cộng hai x hai bằng hai. d hai là hai x một cộng bốn x hai bằng bốn. Chia phương trình d hai cho hai ta được đúng d một. Vậy hai đường thẳng trùng nhau, mọi điểm của đường thẳng đều là nghiệm, hệ có vô số nghiệm." },
          { html: R`<div class="step"><b class="n">4</b><span>$a=0$: $\vec n_2=(0,0)$, không còn là đường thẳng</span></div>$$d_1:\ x_1=2$$$$d_2:\ 0=4$$<div class="callout">Phương trình $0=4$ <b>không có điểm nào</b> thỏa ⇒ vô nghiệm.</div>`,
            say: "Bước bốn, a bằng không. Pháp vectơ n hai bằng không, không, nên phương trình hai không còn là một đường thẳng thật sự. Nó là không bằng bốn, không có điểm nào thỏa, tập nghiệm của nó là rỗng. Do đó hệ vô nghiệm. Đây là trường hợp đặc biệt mà hình học dễ bỏ sót nếu chỉ nghĩ đến hai đường thẳng song song." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số (trùng Cách 1, 2)</span>$a\neq0,2$: hai đường thẳng <b>cắt</b> ⇒ 1 nghiệm.<br>$a=2$: <b>trùng</b> ⇒ vô số. $a=0$: phương trình 2 rỗng ⇒ vô nghiệm.<br>Vậy $a=0$. Cách 3 ≈ 2 phút.</div>`,
            say: "Kết luận cách ba. Khi a khác không và khác hai, hai pháp vectơ không cùng phương, hai đường thẳng cắt nhau, có một nghiệm. Khi a bằng hai, trùng nhau, vô số nghiệm. Khi a bằng không, phương trình hai rỗng, vô nghiệm. Đáp số vẫn là a bằng không. Cách ba cho hiểu bản chất rất tốt, mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Khử Gauss</td><td>Ch. II §3.5–3.6</td><td>≈ 3 phút</td><td>Hệ không vuông</td></tr><tr><td>2 Định thức + thay số</td><td>Ch. V · Ch. II §3.6</td><td>≈ 2 phút</td><td>🏆 Hệ vuông</td></tr><tr><td>3 Hai đường thẳng</td><td>Ch. I §4.1</td><td>≈ 2 phút</td><td>Hệ $2\times2$, hiểu bản chất</td></tr></table>`,
            say: "Bảng so sánh. Cách một, khử Gauss, khoảng ba phút, dùng được cho mọi hệ, nhất là hệ không vuông. Cách hai, định thức rồi thay từng giá trị, khoảng hai phút, nhanh nhất cho hệ vuông có tham số. Cách ba, hai đường thẳng, khoảng hai phút, chỉ cho hệ hai phương trình hai ẩn, giúp hiểu bản chất nhưng khi thi vẫn phải trình bày bằng đại số." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b>: $\det A=a(2-a)$ cho ngay hai giá trị cần xét $a=0,\ a=2$; thay số phân biệt vô nghiệm với vô số nghiệm.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Hệ <b>vuông</b> có tham số ⇒ <b>định thức trước</b>, rồi thay từng giá trị. Hệ <b>không vuông</b> ⇒ khử Gauss rồi so hạng (§3.6).</div>`,
            say: "Cho bài này, thầy khuyên cách hai. Định thức bằng a nhân hai trừ a, cho ngay hai giá trị cần xét là a bằng không và a bằng hai; thay số vào là phân biệt được vô nghiệm với vô số nghiệm. Quy tắc chung cho cả dạng: hệ vuông có tham số thì tính định thức trước, rồi thay từng giá trị làm định thức bằng không. Hệ không vuông thì không có định thức, ta khử Gauss rồi so sánh hạng theo mục ba chấm sáu." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại trong 10–30 giây", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>Hệ $2\times2$: <b>hệ số tỉ lệ</b> mà <b>vế phải không cùng tỉ lệ</b> ⇒ vô nghiệm; tỉ lệ cả vế phải ⇒ vô số.<br>Ở bài này: dòng 2 là $(a,2a\mid4)$ so với $a\cdot(1,a\mid2)=(a,a^2\mid2a)$.</div>`,
            say: "Mẹo nhìn nhanh cho hệ hai phương trình hai ẩn. Nếu các hệ số của hai phương trình tỉ lệ nhau mà vế phải không cùng tỉ lệ đó thì hệ vô nghiệm. Nếu tỉ lệ cả vế phải thì hệ vô số nghiệm. Ở bài này, a lần dòng một là a, a bình phương, gạch, hai a. So với dòng hai là a, hai a, gạch, bốn, hai dòng khớp nhau khi a bằng hai, và khi a bằng không thì vế phải lệch." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① <b>Chia</b> cho $a$ hay $2-a$ mà chưa xét bằng 0.<br>② Tưởng $\det A=0$ ⇒ vô nghiệm (sai: $a=2$ là <b>vô số</b>).<br>③ Cho rằng $a=0$ “làm mất” phương trình 2: nó thành $0=4$.</div>`,
            say: "Ba bẫy hay gặp. Một, chia hai vế cho a hoặc cho hai trừ a mà chưa xét xem chúng có bằng không hay không, làm mất đúng những trường hợp đặc biệt. Hai, tưởng định thức bằng không thì hệ vô nghiệm; thực ra a bằng hai làm định thức bằng không nhưng hệ lại vô số nghiệm. Ba, nghĩ rằng a bằng không làm phương trình hai biến mất; thực ra nó thành không bằng bốn, mâu thuẫn." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>$a=1$: nghiệm $\left(0,\frac21\right)=(0,2)$: $\ 0+1\cdot2=2$ ✔, $\ 0+2\cdot2=4$ ✔.<br>$a=3$: nghiệm $\left(0,\frac23\right)$: $\ 0+3\cdot\frac23=2$ ✔, $\ 0+6\cdot\frac23=4$ ✔.</div><div class="callout">Công thức nghiệm tổng quát $(0,2/a)$ đúng với mọi $a\neq0,2$.</div>`,
            say: "Cách thử lại nhanh. Với nhánh nghiệm duy nhất, chọn vài giá trị a cụ thể. Với a bằng một, nghiệm là không, hai: phương trình một cho không cộng một nhân hai bằng hai, đúng; phương trình hai cho không cộng hai nhân hai bằng bốn, đúng. Với a bằng ba, nghiệm là không, hai phần ba: ba nhân hai phần ba bằng hai, và sáu nhân hai phần ba bằng bốn, đều đúng. Với a bằng không thì thay trực tiếp, thấy ngay không bằng bốn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 11", scenes: [
        { title: "Tóm tắt dạng 11", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$a=0$ ⇒ vô nghiệm; $a=2$ ⇒ vô số nghiệm; $a\neq0,2$ ⇒ duy nhất nghiệm $\left(0,\frac2a\right)$.</div><div class="box def"><span class="lbl">Cách làm</span>Hệ vuông: $\det A=a(2-a)$ ⇒ giá trị nghi ngờ $0,2$ ⇒ <b>thay từng giá trị</b> vào hệ.</div>`,
            say: "Tổng kết. Với a bằng không, hệ vô nghiệm. Với a bằng hai, hệ vô số nghiệm. Với a khác không và khác hai, hệ có nghiệm duy nhất là không, hai chia a. Cách làm nhanh: hệ vuông thì tính định thức, được a nhân hai trừ a, tìm ra hai giá trị nghi ngờ, rồi thay từng giá trị vào hệ để phân biệt vô nghiệm với vô số nghiệm." },
          { html: R`<div class="chips"><span class="chip c1">Vuông ⇒ định thức</span><span class="chip c2">Không vuông ⇒ Gauss + hạng</span><span class="chip c3">Không chia khi chưa xét $=0$</span><span class="chip c4">$\det=0\neq$ vô nghiệm</span></div>`,
            say: "Những điều mang đi thi. Hệ vuông thì tính định thức trước. Hệ không vuông thì khử Gauss rồi so sánh hạng. Không bao giờ chia cho một biểu thức chứa tham số khi chưa xét trường hợp nó bằng không. Và định thức bằng không chưa chắc là vô nghiệm, em luôn phải thay lại để phân biệt. Cảm ơn em đã theo dõi, hẹn gặp lại ở bài sau." }
        ]}
      ]}
    ]
  };
})();
