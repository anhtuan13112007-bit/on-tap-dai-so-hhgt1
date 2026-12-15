/* Video giải bài — Chương 3, x1: Bài bổ sung 1 — cơ sở và số chiều của không gian nghiệm một hệ thuần nhất */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/x1"] = {
    id: "g-x1", title: "Bài bổ sung 1 — cơ sở và số chiều của không gian nghiệm một hệ thuần nhất: khử Gauss, đếm chiều bằng hạng, đọc nghiệm từ các cột", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 1</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm một cơ sở và số chiều của không gian nghiệm $W\subset\mathbb R^4$ của hệ $\begin{cases}x_1+2x_2-x_3+x_4=0\\2x_1+4x_2-x_3+3x_4=0\\x_1+2x_2+x_3+3x_4=0\end{cases}$</div>`,
            say: "Chào em. Đây là video của bài bổ sung một, chương ba. Cho hệ ba phương trình bốn ẩn. Phương trình thứ nhất: x một cộng hai x hai trừ x ba cộng x bốn bằng không. Phương trình thứ hai: hai x một cộng bốn x hai trừ x ba cộng ba x bốn bằng không. Phương trình thứ ba: x một cộng hai x hai cộng x ba cộng ba x bốn bằng không. Gọi W là không gian nghiệm trong R bốn. Yêu cầu: tìm một cơ sở và số chiều của W." },
          { html: R`<div class="chips"><span class="chip c1">3 phương trình</span><span class="chip c2">4 ẩn</span><span class="chip c3">vế phải $=0$ (thuần nhất)</span></div><div class="callout">“Một cơ sở” — đề cho phép <b>bất kỳ</b> cơ sở đúng. Cần hai thứ: $\dim W$ và các vector cơ sở.</div>`,
            say: "Thầy gạch chân. Ba phương trình, bốn ẩn, vế phải đều bằng không, nên đây là hệ thuần nhất và tập nghiệm W là không gian con của R bốn. Chú ý đề nói một cơ sở, nghĩa là em chỉ cần tìm một cơ sở đúng, không cần trùng với đáp án mẫu. Em cần hai thứ: số chiều của W và các vector cơ sở." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: cơ sở, $\dim$ của không gian nghiệm</span><span class="chip c2">Từ khóa: “không gian nghiệm”, “hệ thuần nhất”, “cơ sở và số chiều”</span></div>`,
            say: "Nhận diện. Bài thuộc dạng mười một: tìm cơ sở và số chiều của không gian con cho bởi hệ thuần nhất. Từ khóa là không gian nghiệm, hệ thuần nhất, cơ sở và số chiều. Nếu em chưa xem video dạng mười một thì nên xem trước, vì ở đó thầy đã dạy cả quy trình chung và ba cách." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khử Gauss, tham số hóa — Ch. III §1.2, Ch. II §3.5–3.6</span></div><div class="chips"><span class="chip c2">Cách 2: đếm chiều bằng hạng rồi tìm đủ nghiệm — Ch. V §4.3, Ch. IV §1.4</span></div><div class="chips"><span class="chip c3">Cách 3: đọc nghiệm từ quan hệ giữa các cột — Ch. II §3.2, Ch. IV §1.4</span></div>`,
            say: "Bài có ba cách. Cách một, khử Gauss rồi tham số hóa ẩn tự do, chương hai mục ba chấm năm đến ba chấm sáu. Cách hai, đếm số chiều bằng hạng với định thức con ở chương năm, và dùng chương bốn mục một chấm bốn, rồi chỉ tìm đủ số nghiệm. Cách ba, nhìn quan hệ giữa các cột của ma trận để đọc ra nghiệm luôn, dùng chương hai mục ba chấm hai. Ta giải trọn cả ba cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Gauss, hạng và số chiều, tích ma trận–vector", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5–3.6 · Ch. III §1.2 — cho Cách 1</span>Biến đổi sơ cấp <b>trên dòng</b> không đổi tập nghiệm của $Ax=O$. Sau khi khử về bậc thang: ẩn ở cột trụ là <b>ẩn trụ</b>, còn lại là <b>ẩn tự do</b>; $\dim W=n-\operatorname{rank}A$.</div>`,
            say: "Lý thuyết cho cách một. Chương hai mục ba chấm năm và ba chấm sáu. Các phép biến đổi sơ cấp trên dòng không làm thay đổi tập nghiệm của hệ A x bằng O. Sau khi khử về dạng bậc thang, ẩn nằm ở cột có phần tử trụ gọi là ẩn trụ, các ẩn còn lại là ẩn tự do. Số chiều của W bằng n trừ hạng của A, bằng số ẩn tự do." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 · Ch. IV §1.4 — cho Cách 2</span>$\operatorname{rank}A=$ cấp lớn nhất của một định thức con khác $0$. $W=\operatorname{Ker}(x\mapsto Ax)$ ⇒ $\dim W=n-\operatorname{rank}A$.</div>`,
            say: "Lý thuyết cho cách hai. Chương năm mục bốn chấm ba: hạng của ma trận bằng cấp lớn nhất của một định thức con khác không. Chương bốn mục một chấm bốn: W là hạt nhân của ánh xạ tuyến tính x thành A x, nên số chiều của W bằng n trừ hạng của A. Nhờ đó em biết trước số vector cần tìm mà chưa phải giải hệ." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §3.2 — cho Cách 3</span>Gọi $A_1,\dots,A_4$ là các <b>cột</b> của $A$. Khi đó $Ax=x_1A_1+x_2A_2+x_3A_3+x_4A_4$.<br>Vậy $x\in W\iff x_1A_1+\cdots+x_4A_4=O$: mỗi <b>quan hệ giữa các cột</b> cho một nghiệm.</div>`,
            say: "Lý thuyết cho cách ba. Chương hai mục ba chấm hai. Gọi A một đến A bốn là các cột của ma trận A. Khi đó A x bằng x một nhân A một, cộng x hai nhân A hai, cộng x ba nhân A ba, cộng x bốn nhân A bốn. Vậy x thuộc W khi và chỉ khi tổ hợp tuyến tính này của các cột bằng O. Cho nên mỗi quan hệ giữa các cột cho ta một nghiệm, với hệ số của quan hệ chính là các tọa độ của nghiệm." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử Gauss, tham số hóa ẩn tự do", title: "Hạng 2, hai ẩn tự do (≈ 5 phút)", scenes: [
        { title: "Khử Gauss ma trận hệ số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Lập ma trận hệ số $3\times4$, khử Gauss, tìm ẩn trụ và ẩn tự do, rồi tham số hóa để ra cơ sở.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận hệ số cỡ ba nhân bốn, khử Gauss về dạng bậc thang, tìm ẩn trụ và ẩn tự do. Sau đó giải ngược, đặt các ẩn tự do là tham số, và tách ra các vector cơ sở. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Vế phải toàn $0$ nên chỉ cần ma trận hệ số $A$:</span></div>$$A=\begin{pmatrix}1&2&-1&1\\2&4&-1&3\\1&2&1&3\end{pmatrix}$$`,
            say: "Bước một. Vì vế phải toàn bằng không, ta chỉ cần ma trận hệ số, không cần thêm cột tự do. Dòng một: một, hai, trừ một, một. Dòng hai: hai, bốn, trừ một, ba. Dòng ba: một, hai, một, ba. Phép biến đổi trên dòng sẽ giữ nguyên tập nghiệm." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2\to D_2-2D_1$: $(2-2,\ 4-4,\ -1+2,\ 3-2)=(0,0,1,1)$</span></div>`,
            say: "Bước hai. Lấy dòng hai trừ hai lần dòng một. Phần tử thứ nhất: hai trừ hai bằng không. Phần tử thứ hai: bốn trừ bốn bằng không. Phần tử thứ ba: trừ một cộng hai bằng một. Phần tử thứ tư: ba trừ hai bằng một. Dòng hai mới là không, không, một, một." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3\to D_3-D_1$: $(1-1,\ 2-2,\ 1+1,\ 3-1)=(0,0,2,2)$</span></div>$$\begin{pmatrix}1&2&-1&1\\0&0&1&1\\0&0&2&2\end{pmatrix}$$`,
            say: "Bước ba. Lấy dòng ba trừ dòng một. Một trừ một bằng không, hai trừ hai bằng không, một cộng một bằng hai, ba trừ một bằng hai. Dòng ba mới là không, không, hai, hai. Ta được ma trận: dòng một một, hai, trừ một, một; dòng hai không, không, một, một; dòng ba không, không, hai, hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3\to D_3-2D_2$: $(0,0,2-2,2-2)=(0,0,0,0)$</span></div>$$\begin{pmatrix}1&2&-1&1\\0&0&1&1\\0&0&0&0\end{pmatrix}$$`,
            say: "Bước bốn. Lấy dòng ba trừ hai lần dòng hai: hai trừ hai bằng không, hai trừ hai bằng không. Dòng ba trở thành toàn số không. Ma trận đã ở dạng bậc thang, với hai dòng khác không. Phương trình thứ ba thật ra là hệ quả của hai phương trình đầu, nên là thừa." },
          { html: R`<div class="step"><b class="n">5</b><span>2 dòng khác $0$ ⇒ $\operatorname{rank}A=2$. Phần tử trụ ở <b>cột 1 và cột 3</b> ⇒ ẩn trụ $x_1,x_3$; ẩn tự do $x_2,x_4$</span></div><div class="callout">$\dim W=4-2=2$.</div>`,
            say: "Bước năm. Có hai dòng khác không nên hạng của A bằng hai. Phần tử trụ của dòng một nằm ở cột một, phần tử trụ của dòng hai nằm ở cột ba. Vậy ẩn trụ là x một và x ba, ẩn tự do là x hai và x bốn. Số chiều của W bằng bốn trừ hai, bằng hai. Em để ý: cột hai không có trụ vì nó chỉ tỉ lệ với cột một." },
          { html: R`<div class="step"><b class="n">6</b><span>Hệ bậc thang tương đương:</span></div>$$\begin{cases}x_1+2x_2-x_3+x_4=0\\x_3+x_4=0\end{cases}$$`,
            say: "Bước sáu. Viết lại hệ từ ma trận bậc thang. Phương trình thứ nhất giữ nguyên: x một cộng hai x hai trừ x ba cộng x bốn bằng không. Phương trình thứ hai: x ba cộng x bốn bằng không. Hệ hai phương trình này có cùng tập nghiệm W với hệ ban đầu." },
          { html: R`<div class="step"><b class="n">7</b><span>Đặt $x_2=s$, $x_4=t$. Từ phương trình 2: $x_3=-x_4=-t$</span></div>`,
            say: "Bước bảy, giải ngược từ dưới lên. Đặt x hai bằng s và x bốn bằng t, hai tham số tùy ý. Từ phương trình thứ hai, x ba bằng trừ x bốn, tức là bằng trừ t." },
          { html: R`<div class="step"><b class="n">8</b><span>Thế vào phương trình 1: $x_1=-2x_2+x_3-x_4=-2s-t-t$</span></div>$$x_1=-2s-2t$$`,
            say: "Bước tám. Từ phương trình thứ nhất, x một bằng trừ hai x hai cộng x ba trừ x bốn. Thay x hai bằng s, x ba bằng trừ t, x bốn bằng t: trừ hai s, trừ t, trừ t. Vậy x một bằng trừ hai s trừ hai t." },
          { html: R`<div class="step"><b class="n">9</b><span>Nghiệm tổng quát, rồi tách theo $s,t$:</span></div>$$x=(-2s-2t,\ s,\ -t,\ t)=s(-2,1,0,0)+t(-2,0,-1,1)$$`,
            say: "Bước chín. Nghiệm tổng quát là vector trừ hai s trừ hai t, s, trừ t, t. Tách theo s: s nhân vector trừ hai, một, không, không. Tách theo t: t nhân vector trừ hai, không, trừ một, một. Mỗi nghiệm của hệ là tổ hợp của hai vector này." },
          { html: R`<div class="step"><b class="n">10</b><span>$w_1=(-2,1,0,0)$ ($s=1,t=0$); $w_2=(-2,0,-1,1)$ ($s=0,t=1$)</span></div><div class="step"><b class="n">11</b><span><b>ĐLTT</b>: tọa độ 2 chỉ có $w_1$, tọa độ 4 chỉ có $w_2$ khác $0$ ⇒ $c_1w_1+c_2w_2=O$ cho $c_1=c_2=0$</span></div>`,
            say: "Bước mười và mười một. Đặt w một là nghiệm khi s bằng một và t bằng không, w hai là nghiệm khi s bằng không và t bằng một. Hai vector này sinh ra W theo bước chín. Chúng độc lập tuyến tính: tọa độ thứ hai chỉ w một có, nên c một bằng không. Tọa độ thứ tư chỉ w hai có, nên c hai bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>Cơ sở $\{(-2,1,0,0),\ (-2,0,-1,1)\}$, $\dim W=2$. Cách 1 ≈ 5 phút.</div>`,
            say: "Kết luận. Cơ sở của W gồm hai vector: trừ hai, một, không, không; và trừ hai, không, trừ một, một. Số chiều của W bằng hai, khớp với bước năm. Cách một mất khoảng năm phút, và là quy trình chuẩn luôn ra kết quả, kể cả khi em không nhìn thấy mẹo nào." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm trong cả ba phương trình</span>$w_2=(-2,0,-1,1)$: $-2+0+1+1=0$; $-4+0+1+3=0$; $-2+0-1+3=0$ ✔. Với $w_1$: $-2+2=0$; $-4+4=0$; $-2+2=0$ ✔.</div>`,
            say: "Kiểm lại trong cả ba phương trình gốc, kể cả phương trình thứ ba vừa bị khử thành không. Với w hai bằng trừ hai, không, trừ một, một. Phương trình một: trừ hai cộng không cộng một cộng một bằng không. Phương trình hai: trừ bốn cộng một cộng ba bằng không. Phương trình ba: trừ hai trừ một cộng ba bằng không. Với w một: trừ hai cộng hai, trừ bốn cộng bốn, trừ hai cộng hai, đều bằng không." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đếm chiều bằng hạng rồi tìm đủ nghiệm", title: "Định thức con, dim = 4 − 2, hai nghiệm (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tìm hạng của $A$ bằng cách nhìn quan hệ giữa các dòng và một định thức con cấp 2. Suy ra $\dim W$, rồi tìm đúng số nghiệm độc lập cần thiết.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Tìm hạng của ma trận A bằng cách nhìn quan hệ giữa các dòng, và kiểm một định thức con cấp hai khác không. Từ đó suy ra số chiều của W, rồi tìm đúng số nghiệm độc lập tuyến tính cần thiết. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Thử $D_3=aD_1+bD_2$. Cột 1 và cột 3 cho $a+2b=1$, $-a-b=1$ ⇒ $b=2$, $a=-3$</span></div>`,
            say: "Bước một, tìm quan hệ giữa các dòng. Thử xem dòng ba có bằng a nhân dòng một cộng b nhân dòng hai không. Nhìn cột một: a cộng hai b bằng một. Nhìn cột ba: trừ a trừ b bằng một. Trừ hai phương trình cộng lại: b bằng hai, rồi a bằng trừ ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Kiểm cả 4 tọa độ: $-3(1,2,-1,1)+2(2,4,-1,3)=(1,2,1,3)=D_3$ ✔</span></div><div class="callout">$D_3=-3D_1+2D_2$ ⇒ phương trình 3 là <b>thừa</b>.</div>`,
            say: "Bước hai, kiểm cả bốn tọa độ. Trừ ba nhân dòng một cộng hai nhân dòng hai: tọa độ một là trừ ba cộng bốn bằng một; tọa độ hai là trừ sáu cộng tám bằng hai; tọa độ ba là ba trừ hai bằng một; tọa độ bốn là trừ ba cộng sáu bằng ba. Đúng bằng dòng ba. Vậy dòng ba là tổ hợp của hai dòng đầu, phương trình thứ ba là thừa." },
          { html: R`<div class="step"><b class="n">3</b><span>Định thức con (dòng 1, 2; cột 1, 3):</span></div>$$\begin{vmatrix}1&-1\\2&-1\end{vmatrix}=1\cdot(-1)-(-1)\cdot2=1\neq0$$`,
            say: "Bước ba. Lấy định thức con cấp hai từ dòng một, dòng hai và cột một, cột ba. Đó là định thức với dòng đầu một, trừ một, dòng sau hai, trừ một. Bằng một nhân trừ một, trừ, trừ một nhân hai, tức trừ một cộng hai, bằng một, khác không." },
          { html: R`<div class="step"><b class="n">4</b><span>Có định thức con cấp 2 khác $0$ ⇒ $\operatorname{rank}A\ge2$; dòng 3 phụ thuộc ⇒ $\operatorname{rank}A=2$ <i>(Ch. V §4.3)</i></span></div>`,
            say: "Bước bốn. Có một định thức con cấp hai khác không nên hạng ít nhất bằng hai. Mặt khác dòng ba là tổ hợp của hai dòng đầu, nên hạng không vượt quá hai. Vậy hạng của A bằng hai, theo chương năm mục bốn chấm ba." },
          { html: R`<div class="callout">$\dim W=\dim\operatorname{Ker}=n-\operatorname{rank}A=4-2=2$ <i>(Ch. IV §1.4)</i> ⇒ chỉ cần <b>2 nghiệm ĐLTT</b>.</div>`,
            say: "Bước năm. Theo chương bốn mục một chấm bốn, số chiều của W bằng bốn trừ hạng, bằng hai. Điều này có nghĩa chỉ cần tìm hai nghiệm độc lập tuyến tính là xong, hai nghiệm đó sẽ là cơ sở. Phương trình ba thừa nên ta chỉ cần giải hai phương trình đầu." },
          { html: R`<div class="step"><b class="n">6</b><span>$x_2=1,\ x_4=0$: hệ $x_1-x_3=-2$ và $2x_1-x_3=-4$. Trừ vế: $x_1=-2$, $x_3=x_1+2=0$ ⇒ $w_1=(-2,1,0,0)$</span></div>`,
            say: "Bước sáu, tìm nghiệm thứ nhất. Cho x hai bằng một, x bốn bằng không. Phương trình một thành x một trừ x ba bằng trừ hai. Phương trình hai thành hai x một trừ x ba bằng trừ bốn. Lấy hai trừ một: x một bằng trừ hai. Thế vào, x ba bằng x một cộng hai, bằng không. Nghiệm là trừ hai, một, không, không." },
          { html: R`<div class="step"><b class="n">7</b><span>$x_2=0,\ x_4=1$: hệ $x_1-x_3=-1$ và $2x_1-x_3=-3$. Trừ vế: $x_1=-2$, $x_3=x_1+1=-1$ ⇒ $w_2=(-2,0,-1,1)$</span></div>`,
            say: "Bước bảy, nghiệm thứ hai. Cho x hai bằng không, x bốn bằng một. Phương trình một thành x một trừ x ba bằng trừ một. Phương trình hai thành hai x một trừ x ba bằng trừ ba. Lấy hai trừ một: x một bằng trừ hai. Rồi x ba bằng x một cộng một, bằng trừ một. Nghiệm là trừ hai, không, trừ một, một." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>$w_1,w_2$ ĐLTT (tọa độ 2 và 4), $\dim W=2$ ⇒ cơ sở. Cách 2 ≈ 3 phút; hạng tính nhanh nhưng vẫn phải giải hai hệ nhỏ.</div>`,
            say: "Kết luận. Hai vector w một, w hai độc lập tuyến tính, nhìn tọa độ hai và tọa độ bốn. Số chiều của W bằng hai nên hai vector này là cơ sở. Cách hai mất khoảng ba phút. Ưu điểm: biết trước cần bao nhiêu nghiệm nên không bị sót hay thừa. Nhược điểm: vẫn phải giải hai hệ nhỏ để ra nghiệm." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đọc nghiệm từ quan hệ giữa các cột", title: "Cột 2 = 2·cột 1; cột 4 = 2·cột 1 + cột 3 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Viết các cột $A_1,\dots,A_4$ của $A$. Tìm quan hệ đơn giản giữa chúng; mỗi quan hệ cho một nghiệm. Cần mấy nghiệm?</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Viết ra bốn cột của ma trận A, tìm các quan hệ đơn giản giữa chúng, ví dụ cột này gấp đôi cột kia. Mỗi quan hệ cho một nghiệm. Hãy tự hỏi cần tìm bao nhiêu nghiệm thì đủ. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Các cột của $A$ (viết ngang): $A_1=(1,2,1)$, $A_2=(2,4,2)$, $A_3=(-1,-1,1)$, $A_4=(1,3,3)$</span></div>`,
            say: "Bước một. Đọc các cột của ma trận, viết ngang cho dễ nhìn. Cột một là một, hai, một. Cột hai là hai, bốn, hai. Cột ba là trừ một, trừ một, một. Cột bốn là một, ba, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$A_2=2A_1$ ⇒ $-2A_1+1\cdot A_2=O$ ⇒ $x=(-2,1,0,0)\in W$</span></div>`,
            say: "Bước hai. Nhìn ngay: cột hai bằng hai lần cột một, vì hai, bốn, hai bằng hai nhân một, hai, một. Chuyển vế: trừ hai lần cột một cộng một lần cột hai bằng O. Hệ số của quan hệ này là trừ hai, một, không, không, nên đó là một nghiệm. Vậy vector trừ hai, một, không, không thuộc W." },
          { html: R`<div class="step"><b class="n">3</b><span>$A_4=2A_1+A_3$: $2(1,2,1)+(-1,-1,1)=(1,3,3)$ ✔</span></div>`,
            say: "Bước ba. Thử xem cột bốn có là tổ hợp của cột một và cột ba không. Hai lần cột một cộng cột ba bằng hai, bốn, hai cộng trừ một, trừ một, một, bằng một, ba, ba. Đúng bằng cột bốn. Vậy cột bốn bằng hai lần cột một cộng cột ba." },
          { html: R`<div class="step"><b class="n">4</b><span>$2A_1+A_3-A_4=O$ ⇒ $x=(2,0,1,-1)\in W$</span></div>`,
            say: "Bước bốn. Chuyển vế: hai lần cột một cộng một lần cột ba trừ một lần cột bốn bằng O. Hệ số là hai, không, một, trừ một. Đây là nghiệm thứ hai: vector hai, không, một, trừ một thuộc W. Em thấy chỉ nhìn các cột là ra hai nghiệm, không phải khử gì." },
          { html: R`<div class="step"><b class="n">5</b><span>Hai nghiệm $(-2,1,0,0)$ và $(2,0,1,-1)$ <b>không tỉ lệ</b> (tọa độ 2 và 3) ⇒ ĐLTT</span></div>`,
            say: "Bước năm. Hai nghiệm này độc lập tuyến tính. Thật vậy, vector đầu có tọa độ thứ hai khác không còn vector sau có tọa độ thứ hai bằng không. Vector sau có tọa độ thứ ba khác không còn vector đầu có tọa độ thứ ba bằng không. Nên không có vector nào là bội của vector kia." },
          { html: R`<div class="step"><b class="n">6</b><span>Cần $\dim W=2$ <i>(từ hạng $=2$, Cách 2 bước 1–4)</i> ⇒ hai nghiệm ĐLTT này là cơ sở</span></div><div class="callout">Thiếu câu đếm chiều thì chưa kết luận được — có thể còn nghiệm khác nữa!</div>`,
            say: "Bước sáu, bước quan trọng nhất. Hai nghiệm độc lập tuyến tính mới chỉ cho biết số chiều của W ít nhất bằng hai. Để kết luận chúng là cơ sở, em phải biết số chiều của W đúng bằng hai, tức là hạng của A bằng hai, như đã chứng minh ở cách hai. Nếu thiếu câu đếm chiều này, bài làm chưa đủ, vì có thể W còn nghiệm khác." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3</span>Cơ sở $\{(-2,1,0,0),\ (2,0,1,-1)\}$, $\dim W=2$. Cách 3 ≈ 2 phút (kể cả đếm chiều).</div>`,
            say: "Kết luận. Cơ sở của W là hai vector trừ hai, một, không, không, và hai, không, một, trừ một. Số chiều bằng hai. Cách ba mất khoảng hai phút nếu em nhìn ra quan hệ giữa các cột." },
          { html: R`<div class="box ex"><span class="lbl">Cơ sở không duy nhất</span>Vector thứ hai ở Cách 3 là <b>đối</b> của $w_2$ ở Cách 1. Thêm: $(-2,1,0,0)+(2,0,1,-1)=(0,1,1,-1)$ cũng thuộc $W$ ⇒ $\{(-2,1,0,0),(0,1,1,-1)\}$ cũng là một cơ sở.</div>`,
            say: "Nhận xét quan trọng: cơ sở không duy nhất. Vector thứ hai ở cách ba là đối của w hai ở cách một, nên cơ sở khác nhau nhưng cùng sinh ra W. Còn có nhiều cơ sở khác nữa. Chẳng hạn cộng hai vector lại được không, một, một, trừ một, cũng là nghiệm. Khi đó cặp trừ hai, một, không, không và không, một, một, trừ một cũng là một cơ sở. Đáp án của em khác đáp án mẫu vẫn đúng nếu các vector thuộc W, độc lập tuyến tính, và đủ hai vector." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Gauss</td><td>Ch. II §3.5–3.6</td><td>≈ 5 phút</td><td>🏆 chuẩn, luôn ra</td></tr><tr><td>2 hạng + nghiệm</td><td>Ch. V §4.3, Ch. IV §1.4</td><td>≈ 3 phút</td><td>muốn biết trước dim</td></tr><tr><td>3 quan hệ cột</td><td>Ch. II §3.2, Ch. IV §1.4</td><td>≈ 2 phút</td><td>cột tỉ lệ rõ</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, khử Gauss, khoảng năm phút, là quy trình chuẩn luôn ra kết quả. Cách hai, đếm hạng bằng định thức con rồi tìm đủ nghiệm, khoảng ba phút, hợp khi em muốn biết trước số chiều. Cách ba, đọc nghiệm từ quan hệ giữa các cột, khoảng hai phút, khi các cột tỉ lệ hoặc là tổ hợp đơn giản của nhau." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Cột 2 gấp đôi cột 1 — nhìn thấy ngay ⇒ <b>Cách 3</b> nhanh nhất, kèm câu đếm chiều $\dim W=2$. Nếu không chắc: <b>Cách 1</b> (chuẩn, 5 phút).</div>`,
            say: "Cho bài này. Cột hai gấp đôi cột một, em nhìn là thấy ngay, nên cách ba nhanh nhất, mất khoảng hai phút, nhưng nhớ kèm câu đếm chiều là số chiều của W bằng hai. Nếu em không chắc về hạng, hoặc không thấy quan hệ cột thứ hai, thì dùng cách một, chuẩn, khoảng năm phút, không bao giờ sai." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Hệ thuần nhất $Ax=O$: mặc định <b>Cách 1</b>. Thấy cột tỉ lệ / cột là tổ hợp đơn giản ⇒ <b>Cách 3</b> + đếm chiều $n-\operatorname{rank}$. Cách 2 khi còn nghi ngờ hạng (hệ có tham số, dòng phụ thuộc).</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Mặc định là cách một. Khi thấy các cột tỉ lệ hoặc là tổ hợp đơn giản của nhau thì dùng cách ba, và phải kèm câu đếm chiều n trừ hạng. Cách hai dùng khi em còn nghi ngờ về hạng, ví dụ hệ có tham số hoặc có dòng phụ thuộc. Cả ba cách đều cho cùng một không gian W, chỉ khác cơ sở." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Nhìn các <b>cột</b>: cột tỉ lệ nhau ⇒ nghiệm có hệ số chính là hệ thức. Nhìn các <b>dòng</b>: dòng này là tổ hợp của dòng khác ⇒ phương trình thừa, hạng giảm.</div>`,
            say: "Mẹo nhìn nhanh. Nhìn các cột trước: nếu hai cột tỉ lệ, hoặc một cột là tổ hợp đơn giản của các cột khác, thì hệ số của hệ thức chính là một nghiệm. Nhìn các dòng: nếu một dòng là tổ hợp của các dòng khác thì phương trình đó thừa, hạng giảm đi. Ở bài này, cột hai bằng hai cột một, và dòng ba bằng trừ ba dòng một cộng hai dòng hai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>• Thử $(-2,1,0,0)$ vào ba phương trình: $-2+2=0$, $-4+4=0$, $-2+2=0$ ✔.<br>• Số vector cơ sở $=$ số ẩn $-$ hạng $=4-2=2$. Ra số khác ⇒ khử sai.</div>`,
            say: "Cách thử lại. Thay vector trừ hai, một, không, không vào cả ba phương trình: trừ hai cộng hai bằng không; trừ bốn cộng bốn bằng không; trừ hai cộng hai bằng không. Rồi đếm số vector cơ sở, phải bằng số ẩn trừ hạng, tức bốn trừ hai bằng hai. Nếu ra số vector khác thì chắc chắn khử sai. Mất khoảng mười lăm giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên dòng 3 phụ thuộc ⇒ tính hạng 3 ⇒ $\dim=1$ <b>sai</b>.<br>• Sai dấu khi giải ngược: $x_1=-2s-2t$ (không phải $-2s+2t$).<br>• Cách 3: lấy <b>chính cột</b> làm nghiệm; phải lấy <b>hệ số</b> của quan hệ.<br>• Kết luận cơ sở mà thiếu câu $\dim W=2$.</div>`,
            say: "Các bẫy hay gặp. Một, không phát hiện dòng ba phụ thuộc, tính hạng bằng ba và kết luận số chiều bằng một, sai. Hai, sai dấu khi giải ngược, x một bằng trừ hai s trừ hai t, chứ không phải trừ hai s cộng hai t. Ba, ở cách ba, lấy chính cột làm nghiệm, trong khi nghiệm là hệ số của quan hệ giữa các cột. Bốn, tìm được hai nghiệm nhưng không nói số chiều của W bằng hai." },
          { html: R`<div class="callout">Đối chiếu đáp án: đáp án của em khác đáp án mẫu vẫn <b>đúng</b> nếu thỏa ba điều: các vector thuộc $W$, ĐLTT, và số vector $=\dim W$.</div>`,
            say: "Một lời nhắc cho lúc đối chiếu đáp án. Nếu cơ sở của em khác đáp án mẫu, em đừng vội cho là sai. Chỉ cần kiểm ba điều: các vector đều thuộc W, chúng độc lập tuyến tính, và số vector bằng số chiều của W. Thỏa cả ba thì đó là một cơ sở đúng, vì cơ sở của một không gian không duy nhất." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 1", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\operatorname{rank}A=2$, $\dim W=2$. Cơ sở: $(-2,1,0,0)$ và $(-2,0,-1,1)$ <i>(hoặc $(2,0,1,-1)$ thay cho vector thứ hai)</i>.</div>`,
            say: "Tóm tắt bài bổ sung một. Hạng của ma trận hệ số bằng hai, số chiều của W bằng hai. Một cơ sở là trừ hai, một, không, không, và trừ hai, không, trừ một, một. Em cũng có thể lấy hai, không, một, trừ một thay cho vector thứ hai, vì cơ sở không duy nhất." },
          { html: R`<div class="callout">🎯 Đề thi: <b>khử Gauss</b> ⇒ ẩn tự do $=n-\operatorname{rank}$ ⇒ từng ẩn tự do bằng $1$. Nhìn <b>cột tỉ lệ</b> để làm nhanh, nhưng luôn kèm câu $\dim W=n-\operatorname{rank}A$ và <b>thử lại</b> vào hệ.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Hệ thuần nhất thì khử Gauss, ẩn tự do bằng n trừ hạng, cho từng ẩn tự do bằng một. Em có thể nhìn các cột tỉ lệ để làm nhanh, nhưng luôn kèm câu số chiều của W bằng n trừ hạng, và thử lại vào hệ. Em hãy tự làm lại bài này mà không xem video, rồi so với đáp số." }
        ]}
      ]}
    ]
  };
})();
