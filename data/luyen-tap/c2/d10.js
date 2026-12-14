/* Video giải bài — Chương 2, d10: Dạng 10 — ví dụ mẫu (khử Gauss, Bài 24a) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d10"] = {
    id: "g-d10", title: "Dạng 10 — Giải hệ phương trình bằng khử Gauss: các bước, hệ không vuông và bốn cách (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 10</h3><div class="box q"><span class="lbl">Đề bài</span>Giải hệ phương trình $\begin{cases}-x_1+x_2+x_3=8\\x_1-x_2+x_3=4\\x_1+x_2-x_3=0\end{cases}$</div>`,
            say: "Chào em. Đây là video của dạng mười, giải hệ phương trình bằng phương pháp khử Gauss. Ví dụ mẫu là hệ ba phương trình ba ẩn: trừ x một cộng x hai cộng x ba bằng tám; x một trừ x hai cộng x ba bằng bốn; x một cộng x hai trừ x ba bằng không. Thầy sẽ giải thật chậm, rồi dạy em cả dạng bài, kể cả hệ không vuông và bốn cách khác nhau." },
          { html: R`<div class="chips"><span class="chip c1">3 phương trình · 3 ẩn</span><span class="chip c2">Hệ số chỉ là $\pm1$</span><span class="chip c3">Ba vế phải: $8,4,0$</span></div><div class="callout">Nhìn kỹ: ba phương trình có <b>cùng cấu trúc</b> — mỗi phương trình có đúng một dấu trừ, và dấu trừ “đi vòng” qua ba ẩn.</div>`,
            say: "Thầy gạch chân ba điều. Một: ba phương trình, ba ẩn, hệ vuông. Hai: mọi hệ số chỉ là một hoặc trừ một, rất thuận lợi để tính nhẩm. Ba: nhìn kỹ cấu trúc, mỗi phương trình có đúng một dấu trừ, và dấu trừ đó đi vòng qua ba ẩn. Quan sát này sẽ cho ta những cách giải rất nhanh ở phía sau." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10: khi nào nhận ra, các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10 — khi nào dùng</span>Đề bảo <b>giải hệ</b> cụ thể (vuông hoặc <b>không vuông</b>), <b>viết nghiệm tổng quát</b>, hoặc giải đồng thời nhiều hệ có cùng ma trận hệ số; đặc biệt khi có chữ “<b>dùng phương pháp khử Gauss</b>”.</div>`,
            say: "Nhận diện dạng mười. Em gặp dạng này khi đề bảo giải một hệ phương trình tuyến tính cụ thể, vuông hay không vuông, và viết nghiệm tổng quát. Cũng gặp khi đề bảo giải đồng thời nhiều hệ có chung ma trận hệ số. Dấu hiệu rõ nhất là chữ dùng phương pháp khử Gauss. Ví dụ của ta là hệ vuông, nhưng cách làm áp dụng cho mọi hệ." },
          { html: R`<div class="step"><b class="n">1</b><span>Lập ma trận mở rộng $(A\mid b)$ (mục 3.2).</span></div><div class="step"><b class="n">2</b><span>Khử Gauss về bậc thang (mục 3.5), ghi rõ từng phép biến đổi — làm <b>cả cột $b$</b>.</span></div><div class="step"><b class="n">3</b><span>Thế ngược từ phương trình cuối; ẩn không ứng với trụ là <b>biến tự do</b> (mục 3.6). Thử lại nghiệm.</span></div>`,
            say: "Ba bước chung của dạng này. Bước một: lập ma trận mở rộng A gạch b. Bước hai: khử Gauss đưa về bậc thang, ghi rõ từng phép biến đổi và nhớ làm luôn cả cột b. Bước ba: thế ngược từ phương trình cuối lên. Nếu có ẩn không ứng với trụ thì đó là biến tự do, ta đặt thành tham số. Cuối cùng thử lại nghiệm vào hệ ban đầu." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khử Gauss — Ch. II §3.5</span><span class="chip c2">Cách 2: cộng từng cặp — Ch. II §3.3</span><span class="chip c3">Cách 3: Cramer — Ch. V</span><span class="chip c4">Cách 4: $A=J-2I$ — Ch. II §2.4</span></div>`,
            say: "Ví dụ này giải được bằng bốn cách. Cách một: khử Gauss, chương hai mục ba chấm năm, cách tổng quát nhất. Cách hai: cộng từng cặp phương trình, mục ba chấm ba. Cách ba: quy tắc Cramer, ở chương năm. Cách bốn: nhận ra ma trận hệ số bằng J trừ hai I, rồi dùng ma trận ngược, mục hai chấm bốn. Ta làm cả bốn cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho bốn cách", scenes: [
        { title: "Hệ, ma trận mở rộng, biến đổi tương đương", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §3.1–3.2</span>Hệ $Ax=b$, với $A$ là <b>ma trận hệ số</b>. <b>Ma trận mở rộng</b> $(A\mid b)$ chứa toàn bộ thông tin của hệ.</div><div class="box thm"><span class="lbl">Ch. II §3.3–3.4</span>Đổi chỗ hai phương trình; nhân một phương trình với số $\neq0$; cộng vào một phương trình bội của phương trình khác — cho hệ <b>tương đương</b>. Chúng là biến đổi sơ cấp trên dòng của $(A\mid b)$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai, mục ba chấm một đến ba chấm bốn. Hệ viết gọn là A x bằng b, ma trận mở rộng A gạch b chứa toàn bộ thông tin của hệ. Ba phép biến đổi: đổi chỗ hai phương trình, nhân một phương trình với số khác không, cộng vào một phương trình một bội của phương trình khác. Cả ba cho hệ tương đương, và chúng chính là biến đổi sơ cấp trên dòng của ma trận mở rộng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5–3.6 — Gauss và biện luận</span>Khử Gauss đưa $(A\mid b)$ về bậc thang, rồi <b>thế ngược</b>. Gọi $r=\operatorname{rank}A$, $n$ = số ẩn: $r=n$ ⇒ duy nhất nghiệm; $r\lt n$ ⇒ <b>$n-r$ biến tự do</b> (vô số nghiệm); dòng $(0\cdots0\mid c)$ với $c\neq0$ ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm năm và ba chấm sáu. Khử Gauss đưa ma trận mở rộng về bậc thang, rồi thế ngược từ dưới lên. Gọi r là hạng của A và n là số ẩn. Nếu r bằng n thì hệ có nghiệm duy nhất. Nếu r nhỏ hơn n thì có n trừ r biến tự do, hệ có vô số nghiệm. Nếu xuất hiện dòng toàn không ở vế trái mà vế phải khác không thì hệ vô nghiệm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V — Quy tắc Cramer</span>Nếu $\det A\neq0$ thì $x_i=\dfrac{\det A_i}{\det A}$, với $A_i$ là $A$ thay <b>cột $i$</b> bằng cột $b$. Chỉ dùng cho hệ <b>vuông</b>.</div>`,
            say: "Lý thuyết thứ ba, cho cách ba, ở chương năm: quy tắc Cramer. Nếu định thức của A khác không thì ẩn thứ i bằng định thức của A i chia định thức của A, trong đó A i là ma trận A với cột thứ i được thay bằng cột vế phải b. Quy tắc này chỉ dùng cho hệ vuông. Với hệ ba nhân ba, ta phải tính bốn định thức cấp ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.4 — ma trận ngược</span>$AB=BA=I\Rightarrow A^{-1}=B$. Khi đó $Ax=b\iff x=A^{-1}b$.</div><div class="box def"><span class="lbl">Ma trận $J$</span>$J$ = ma trận vuông toàn số 1. Mỗi phần tử của $J^2$ bằng $1+1+1=3$ ⇒ $J^2=3J$.</div>`,
            say: "Lý thuyết thứ tư, cho cách bốn, mục hai chấm bốn: nếu A nhân B bằng B nhân A bằng I thì B là ma trận ngược của A. Khi đó hệ A x bằng b tương đương với x bằng A nghịch đảo nhân b. Ta còn dùng ma trận J, là ma trận vuông cấp ba toàn số một. Bình phương của J: mỗi phần tử là một cộng một cộng một, bằng ba, nên J bình phương bằng ba J." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử Gauss", title: "Cách tổng quát: ma trận mở rộng rồi thế ngược (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập $(A\mid b)$. Khử cột 1 bằng cách <b>cộng dòng 1</b> vào dòng 2 và dòng 3. Đổi dòng nếu cần để được bậc thang, rồi thế ngược.</div>`,
            say: "Cách một, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng, khử cột một bằng cách cộng dòng một vào dòng hai và dòng ba, đổi dòng nếu cần để được bậc thang, rồi thế ngược tìm ba ẩn. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Lập ma trận mở rộng: hệ số bên trái, vế phải bên phải vạch.</span></div>$$\left(\begin{array}{rrr|r}-1&1&1&8\\1&-1&1&4\\1&1&-1&0\end{array}\right)$$`,
            say: "Bước một, lập ma trận mở rộng. Dòng một là trừ một, một, một, gạch, tám. Dòng hai là một, trừ một, một, gạch, bốn. Dòng ba là một, một, trừ một, gạch, không. Mỗi cột bên trái ứng với một ẩn x một, x hai, x ba, còn cột bên phải là vế phải của hệ." },
          { html: R`<div class="step"><b class="n">2</b><span>Trụ $-1$. $D_2+D_1$: $(1-1,\ -1+1,\ 1+1\mid4+8)$.</span></div>$$\left(\begin{array}{rrr|r}-1&1&1&8\\0&0&2&12\\1&1&-1&0\end{array}\right)$$`,
            say: "Bước hai, khử cột một. Trụ là trừ một ở góc trên trái. Dòng hai cộng dòng một: một cộng trừ một bằng không; trừ một cộng một bằng không; một cộng một bằng hai; và ở vế phải bốn cộng tám bằng mười hai. Dòng hai mới là không, không, hai, gạch, mười hai. Nghĩa là hai x ba bằng mười hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3+D_1$: $(1-1,\ 1+1,\ -1+1\mid0+8)$.</span></div>$$\left(\begin{array}{rrr|r}-1&1&1&8\\0&0&2&12\\0&2&0&8\end{array}\right)$$`,
            say: "Bước ba, tiếp tục khử cột một. Dòng ba cộng dòng một: một cộng trừ một bằng không; một cộng một bằng hai; trừ một cộng một bằng không; vế phải không cộng tám bằng tám. Dòng ba mới là không, hai, không, gạch, tám, nghĩa là hai x hai bằng tám." },
          { html: R`<div class="step"><b class="n">4</b><span>Cột 2: ô $(2,2)=0$, ô $(3,2)=2\neq0$ ⇒ đổi $D_2\leftrightarrow D_3$.</span></div>$$\left(\begin{array}{rrr|r}-1&1&1&8\\0&2&0&8\\0&0&2&12\end{array}\right)$$`,
            say: "Bước bốn. Sang cột hai: ở dòng hai số này bằng không nên chưa làm trụ được, còn dòng ba có số hai khác không. Đổi chỗ dòng hai với dòng ba. Ta được ma trận mở rộng dạng bậc thang, với ba trụ là trừ một, hai và hai, nằm ở ba cột khác nhau." },
          { html: R`<div class="box sum"><span class="lbl">Đã bậc thang</span>$r=3=n$ ⇒ hệ có <b>nghiệm duy nhất</b>. Đọc ngược từ dưới lên:<br>$2x_3=12$, $\quad2x_2=8$, $\quad-x_1+x_2+x_3=8$.</div>`,
            say: "Ma trận đã bậc thang với ba trụ, hạng bằng số ẩn, nên hệ có nghiệm duy nhất. Bây giờ đọc ngược từ dưới lên. Dòng ba cho hai x ba bằng mười hai. Dòng hai cho hai x hai bằng tám. Dòng một cho trừ x một cộng x hai cộng x ba bằng tám. Ta thế ngược lần lượt từ phương trình cuối." },
          { html: R`<div class="step"><b class="n">5</b><span>Phương trình cuối: $2x_3=12\Rightarrow x_3=6$.</span></div><div class="step"><b class="n">6</b><span>$2x_2=8\Rightarrow x_2=4$.</span></div>`,
            say: "Phương trình cuối: hai x ba bằng mười hai, chia hai được x ba bằng sáu. Phương trình thứ hai: hai x hai bằng tám, chia hai được x hai bằng bốn. Hai ẩn này tìm được ngay, vì hai phương trình đó mỗi phương trình chỉ chứa một ẩn." },
          { html: R`<div class="step"><b class="n">7</b><span>Thế vào dòng 1: $-x_1+4+6=8\Rightarrow x_1=4+6-8=2$.</span></div><div class="box sum"><span class="lbl">Nghiệm</span>$(x_1,x_2,x_3)=(2,4,6)$.</div>`,
            say: "Thế vào phương trình một: trừ x một cộng bốn cộng sáu bằng tám. Chuyển vế: x một bằng bốn cộng sáu trừ tám, bằng mười trừ tám, bằng hai. Vậy nghiệm là x một bằng hai, x hai bằng bốn, x ba bằng sáu. Chú ý dấu khi chuyển vế: từ trừ x một bằng tám trừ mười, ta có x một bằng mười trừ tám, chứ không phải trừ hai." },
          { html: R`<div class="step"><b class="n">Kiểm</b><span>Thay $(2,4,6)$ vào hệ gốc:</span></div>$$-2+4+6=8,\qquad2-4+6=4,\qquad2+4-6=0$$`,
            say: "Thử lại, bước không thể bỏ. Phương trình một: trừ hai cộng bốn cộng sáu bằng tám, đúng. Phương trình hai: hai trừ bốn cộng sáu bằng bốn, đúng. Phương trình ba: hai cộng bốn trừ sáu bằng không, đúng. Cả ba đều thỏa, nghiệm là hai, bốn, sáu. Cách một mất khoảng bốn phút." }
        ]}
      ]},

      /* ================= MỞ RỘNG — HỆ KHÔNG VUÔNG ================= */
      { sec: "Mở rộng — hệ không vuông, biến tự do", title: "Khi số ẩn nhiều hơn số phương trình (≈ 3 phút)", scenes: [
        { title: "Minh họa ngắn: 2 phương trình, 3 ẩn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giải $\begin{cases}x_1+x_2+x_3=1\\x_2-x_3=0\end{cases}$. Hệ có mấy ẩn tự do?</div>`,
            say: "Ví dụ mẫu của ta là hệ vuông, nhưng dạng mười còn có hệ không vuông. Thầy minh họa ngắn bằng hệ hai phương trình ba ẩn: x một cộng x hai cộng x ba bằng một, và x hai trừ x ba bằng không. Em hãy dừng video và thử giải trước, rồi cho biết hệ có mấy ẩn tự do. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận mở rộng đã <b>bậc thang</b>, trụ ở cột 1 và cột 2:</span></div>$$\left(\begin{array}{rrr|r}1&1&1&1\\0&1&-1&0\end{array}\right)$$<div class="callout">$r=2\lt n=3$ ⇒ $n-r=1$ biến tự do: ẩn <b>không ứng với trụ</b> là $x_3$.</div>`,
            say: "Ma trận mở rộng đã ở dạng bậc thang, không cần khử gì. Hai trụ nằm ở cột một và cột hai. Hạng bằng hai, số ẩn bằng ba, hai nhỏ hơn ba, nên có ba trừ hai bằng một biến tự do. Biến tự do là ẩn không ứng với trụ, chính là x ba. Ta đặt x ba bằng t, với t là số thực tùy ý." },
          { html: R`<div class="step"><b class="n">2</b><span>$x_3=t$. Dòng 2: $x_2-t=0\Rightarrow x_2=t$. Dòng 1: $x_1+t+t=1\Rightarrow x_1=1-2t$.</span></div><div class="box sum"><span class="lbl">Nghiệm tổng quát</span>$(x_1,x_2,x_3)=(1-2t,\ t,\ t)$, $t\in\mathbb R$.</div>`,
            say: "Thế ngược với x ba bằng t. Dòng hai: x hai trừ t bằng không, nên x hai bằng t. Dòng một: x một cộng t cộng t bằng một, nên x một bằng một trừ hai t. Nghiệm tổng quát là một trừ hai t, t, t, với t tùy ý. Thử lại: một trừ hai t cộng t cộng t bằng một, đúng; t trừ t bằng không, đúng." },
          { html: R`<div class="box warn"><span class="lbl">Ba tình huống khi khử Gauss</span>① $r=n$: duy nhất nghiệm.<br>② $r\lt n$, không có dòng $(0\cdots0\mid c\neq0)$: vô số nghiệm, $n-r$ tham số.<br>③ Có dòng $(0\ 0\ 0\mid c)$ với $c\neq0$: <b>vô nghiệm</b>.<br>Giải đồng thời nhiều hệ cùng $A$: viết nhiều cột vế phải, khử <b>một lần</b>.</div>`,
            say: "Tổng kết khi khử Gauss gặp ba tình huống. Một: hạng bằng số ẩn, nghiệm duy nhất như ví dụ chính. Hai: hạng nhỏ hơn số ẩn và không có mâu thuẫn, thì vô số nghiệm với n trừ r tham số, như ví dụ vừa rồi. Ba: xuất hiện dòng không, không, không, gạch, một số khác không, thì hệ vô nghiệm. Nếu đề cho nhiều hệ cùng ma trận A thì viết nhiều cột vế phải và khử một lần." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Cộng từng cặp phương trình", title: "Cách nhanh nhất cho hệ này (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cộng phương trình (1) với (2). Em được gì? Làm tiếp với các cặp còn lại.</div>`,
            say: "Cách hai, cộng từng cặp phương trình. Em hãy dừng video và thử làm theo cách này trước. Cộng phương trình một với phương trình hai, xem được gì. Rồi làm tương tự với các cặp còn lại. Gợi ý: nhìn các hệ số của x một và x hai ở hai phương trình đầu. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>(1) + (2): $(-x_1+x_1)+(x_2-x_2)+(x_3+x_3)=8+4$.</span></div>$$2x_3=12\ \Rightarrow\ x_3=6$$`,
            say: "Cộng phương trình một với phương trình hai. Trừ x một cộng x một bằng không. X hai trừ x hai bằng không. X ba cộng x ba bằng hai x ba. Vế phải tám cộng bốn bằng mười hai. Vậy hai x ba bằng mười hai, và x ba bằng sáu. Chỉ một phép cộng mà hai ẩn đã biến mất, vì cặp dấu của hai phương trình này đối nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>(1) + (3): $(-x_1+x_1)+(x_2+x_2)+(x_3-x_3)=8+0$.</span></div>$$2x_2=8\ \Rightarrow\ x_2=4$$`,
            say: "Cộng phương trình một với phương trình ba. X một triệt tiêu, x ba triệt tiêu, còn x hai cộng x hai bằng hai x hai. Vế phải tám cộng không bằng tám. Vậy hai x hai bằng tám, x hai bằng bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>(2) + (3): $(x_1+x_1)+(-x_2+x_2)+(x_3-x_3)=4+0$.</span></div>$$2x_1=4\ \Rightarrow\ x_1=2$$<div class="box sum">Nghiệm $(2,4,6)$ ✔</div>`,
            say: "Cộng phương trình hai với phương trình ba. X hai triệt tiêu, x ba triệt tiêu, còn hai x một. Vế phải bốn cộng không bằng bốn. Vậy hai x một bằng bốn, x một bằng hai. Nghiệm là hai, bốn, sáu, trùng với cách một, chỉ mất khoảng một phút." },
          { html: R`<div class="callout">Vì sao đúng? Ba tổ hợp $(1)+(2)$, $(1)+(3)$, $(2)+(3)$ <b>độc lập</b> (ma trận hệ số $\begin{pmatrix}1&1&0\\1&0&1\\0&1&1\end{pmatrix}$ có $\det=-2\neq0$) ⇒ hệ mới tương đương hệ cũ. Dù sao vẫn <b>thử lại</b> vào hệ gốc.</div>`,
            say: "Vì sao cách này đúng? Mỗi phương trình mới là tổng của hai phương trình cũ, và ba tổ hợp đó độc lập với nhau, vì ma trận hệ số của chúng có định thức bằng trừ hai, khác không. Vậy hệ mới tương đương hệ cũ theo mục ba chấm ba. Nếu em không muốn lập luận dài, chỉ cần thử lại nghiệm vào hệ gốc, ba phép thử mất mười giây." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Quy tắc Cramer", title: "Bốn định thức cấp 3 (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det A$ bằng Sarrus. Nếu khác 0, tính $\det A_1,\det A_2,\det A_3$ rồi chia.</div>`,
            say: "Cách ba, quy tắc Cramer. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của A bằng quy tắc Sarrus. Nếu khác không thì tính tiếp ba định thức A một, A hai, A ba, rồi chia cho định thức của A. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Sarrus: $(-1)(-1)(-1)+1\cdot1\cdot1+1\cdot1\cdot1-1\cdot(-1)\cdot1-(-1)\cdot1\cdot1-1\cdot1\cdot(-1)$</span></div>$$\det A=-1+1+1+1+1+1=4\neq0$$`,
            say: "Bước một, định thức của A. Ba tích theo đường chéo chính: trừ một nhân trừ một nhân trừ một bằng trừ một, rồi một và một. Ba tích theo đường chéo phụ, lấy dấu trừ: mỗi tích đều là trừ một nhân dấu trừ, ra cộng một. Tổng là trừ một cộng một cộng một cộng một cộng một cộng một, bằng bốn, khác không nên dùng được Cramer." },
          { html: R`<div class="step"><b class="n">2</b><span>$A_1$: thay cột 1 bằng $b=(8,4,0)$. Khai triển theo dòng 1:</span></div>$$\det A_1=\begin{vmatrix}8&1&1\\4&-1&1\\0&1&-1\end{vmatrix}=8\cdot0-1\cdot(-4)+1\cdot4=8$$`,
            say: "Bước hai, A một, thay cột một bằng cột vế phải tám, bốn, không. Khai triển theo dòng một. Tám nhân định thức nhỏ trừ một nhân trừ một trừ một nhân một, bằng không. Trừ một nhân định thức nhỏ bốn nhân trừ một trừ không, bằng trừ bốn, nên được cộng bốn. Cộng một nhân bốn trừ không, bằng bốn. Tổng là không cộng bốn cộng bốn bằng tám." },
          { html: R`<div class="step"><b class="n">3</b><span>$A_2$: thay cột 2 bằng $b$:</span></div>$$\det A_2=\begin{vmatrix}-1&8&1\\1&4&1\\1&0&-1\end{vmatrix}=4+16-4=16$$`,
            say: "Bước ba, A hai, thay cột hai bằng cột vế phải. Khai triển theo dòng một. Trừ một nhân định thức nhỏ bốn nhân trừ một trừ không, bằng trừ bốn, nên số hạng thứ nhất là cộng bốn. Số hạng thứ hai: trừ tám nhân định thức nhỏ trừ một trừ một, bằng trừ hai, nên được cộng mười sáu. Số hạng thứ ba: một nhân không trừ bốn, bằng trừ bốn. Tổng là bốn cộng mười sáu trừ bốn bằng mười sáu." },
          { html: R`<div class="step"><b class="n">4</b><span>$A_3$: thay cột 3 bằng $b$:</span></div>$$\det A_3=\begin{vmatrix}-1&1&8\\1&-1&4\\1&1&0\end{vmatrix}=4+4+16=24$$`,
            say: "Bước bốn, A ba, thay cột ba bằng cột vế phải. Khai triển theo dòng một. Số hạng thứ nhất: trừ một nhân định thức nhỏ không trừ bốn, bằng trừ một nhân trừ bốn, bằng bốn. Số hạng thứ hai: trừ một nhân định thức nhỏ không trừ bốn, cũng bằng bốn. Số hạng thứ ba: tám nhân một cộng một, bằng mười sáu. Tổng là bốn cộng bốn cộng mười sáu bằng hai mươi bốn." },
          { html: R`<div class="step"><b class="n">5</b><span>$x_i=\dfrac{\det A_i}{\det A}$:</span></div>$$x_1=\frac84=2,\quad x_2=\frac{16}4=4,\quad x_3=\frac{24}4=6$$`,
            say: "Bước năm, chia cho định thức của A bằng bốn. X một bằng tám chia bốn bằng hai. X hai bằng mười sáu chia bốn bằng bốn. X ba bằng hai mươi bốn chia bốn bằng sáu. Nghiệm là hai, bốn, sáu, trùng hai cách trước. Nhưng Cramer phải tính bốn định thức cấp ba, mất khoảng năm phút, lâu nhất trong bốn cách." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Nhận ra A = J − 2I", title: "Ma trận ngược nhờ cấu trúc (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>So $A$ với $J-2I$. Tính $(J-2I)(J-I)$ bằng $J^2=3J$.</div>`,
            say: "Cách bốn, dùng cấu trúc của ma trận. Em hãy dừng video và thử làm theo cách này trước. So sánh A với J trừ hai I, trong đó J là ma trận toàn số một. Rồi tính J trừ hai I nhân J trừ I, dùng J bình phương bằng ba J. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$J-2I$: đường chéo $1-2=-1$, ngoài đường chéo $1-0=1$.</span></div>$$A=\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}=J-2I$$`,
            say: "Bước một, nhận ra cấu trúc. J trừ hai I có đường chéo là một trừ hai bằng trừ một, và ngoài đường chéo là một trừ không bằng một. Đó chính xác là ma trận hệ số A: trừ một trên đường chéo, một ở mọi chỗ còn lại. Vậy A bằng J trừ hai I." },
          { html: R`<div class="step"><b class="n">2</b><span>$(J-2I)(J-I)=J^2-J-2J+2I=3J-3J+2I$</span></div>$$(J-2I)(J-I)=2I$$`,
            say: "Bước hai, nhân A với J trừ I. Phân phối: J bình phương trừ J trừ hai J cộng hai I. Thay J bình phương bằng ba J, ta được ba J trừ ba J cộng hai I, và hai số hạng J triệt tiêu. Kết quả bằng hai I. Vậy A nhân J trừ I bằng hai lần ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia 2: $A\cdot\tfrac12(J-I)=I$ ⇒ ma trận ngược.</span></div>$$A^{-1}=\frac12(J-I)=\frac12\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$$`,
            say: "Bước ba, chia hai vế cho hai: A nhân một phần hai J trừ I bằng I. Vì A là ma trận vuông nên đây cũng là phép nhân theo chiều ngược lại, ta có ma trận ngược của A bằng một phần hai nhân J trừ I. J trừ I có đường chéo là không, ngoài đường chéo là một. Không cần Gauss, cũng không cần định thức." },
          { html: R`<div class="step"><b class="n">4</b><span>$x=A^{-1}b$ với $b=(8,4,0)$:</span></div>$$x_1=\tfrac12(0\cdot8+1\cdot4+1\cdot0)=2$$$$x_2=\tfrac12(1\cdot8+0\cdot4+1\cdot0)=4$$$$x_3=\tfrac12(1\cdot8+1\cdot4+0\cdot0)=6$$`,
            say: "Bước bốn, nhân A nghịch đảo với cột b bằng tám, bốn, không. X một bằng một phần hai nhân không nhân tám, cộng một nhân bốn, cộng một nhân không, bằng một phần hai nhân bốn, bằng hai. X hai bằng một phần hai nhân tám cộng không nhân bốn cộng một nhân không, bằng bốn. X ba bằng một phần hai nhân tám cộng bốn bằng sáu. Nghiệm hai, bốn, sáu." },
          { html: R`<div class="callout">Điểm lợi: có $A^{-1}$ rồi thì <b>mọi vế phải khác</b> chỉ tốn một phép nhân. Ví dụ $b=(1,0,0)$ ⇒ $x=\tfrac12(0,1,1)$.</div>`,
            say: "Điểm lợi của cách bốn. Khi đã có ma trận ngược thì với bất kỳ vế phải nào khác, em chỉ tốn một phép nhân ma trận với cột. Ví dụ vế phải bằng một, không, không thì nghiệm là một phần hai nhân không, một, một, nhìn ra ngay. Cách này đẹp, nhưng chỉ dùng được khi em nhận ra cấu trúc J trừ hai I, nên không phải lúc nào cũng có." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. Khử Gauss</td><td>II §3.5</td><td>≈ 4 ph</td><td>Mọi hệ</td></tr><tr><td>2. Cộng cặp</td><td>II §3.3</td><td>≈ 1 ph</td><td>Hệ số $\pm1$ đối xứng</td></tr><tr><td>3. Cramer</td><td>V</td><td>≈ 5 ph</td><td>Hệ 2×2, 3×3, tham số</td></tr><tr><td>4. $A=J-2I$</td><td>II §2.4</td><td>≈ 3 ph</td><td>Ma trận có cấu trúc</td></tr></table>`,
            say: "So sánh bốn cách. Cách hai, cộng từng cặp, nhanh nhất: chỉ một phút nhưng chỉ hợp với hệ số cộng trừ một đối xứng. Cách bốn mất ba phút và cần nhận ra cấu trúc. Cách một, khử Gauss, mất bốn phút nhưng dùng được cho mọi hệ. Cách ba, Cramer, mất năm phút, chậm nhất, và chỉ dùng cho hệ vuông." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cách nên chọn</span>Hệ số $\pm1$ đối xứng ⇒ <b>Cách 2</b> (1 phút). Nếu đề ghi “dùng phương pháp khử Gauss” (Bài 24) ⇒ <b>phải trình bày Cách 1</b>; Cách 2 để kiểm.</div>`,
            say: "Cách nên chọn. Với riêng hệ này, hệ số cộng trừ một và đối xứng, cách hai là nhanh nhất, chỉ một phút. Nhưng khi đề ghi rõ dùng phương pháp khử Gauss, như bài hai mươi bốn, em bắt buộc trình bày cách một để lấy điểm, còn cách hai dùng để kiểm lại trong nháp. Đây là chiến thuật: viết cách đề yêu cầu, kiểm bằng cách nhanh." },
          { html: R`<div class="callout">🎯 Quy tắc chung: <b>Gauss cho mọi hệ</b> (kể cả không vuông). <b>Cramer</b> chỉ cho hệ $2\times2$, $3\times3$ hoặc có tham số. Thấy hệ số $\pm1$ đối xứng ⇒ <b>thử cộng các phương trình</b> trước khi khử.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Khử Gauss dùng được cho mọi hệ, kể cả hệ không vuông và hệ có biến tự do. Cramer chỉ dùng cho hệ hai nhân hai, ba nhân ba, hoặc khi có tham số, vì tính nhiều định thức. Nhìn thấy hệ số cộng trừ một đối xứng, em hãy thử cộng các phương trình lại trước khi bắt tay vào khử." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Hệ “đối xứng vòng” hoặc hệ số $\pm1$ ⇒ <b>thử cộng</b> các phương trình trước. Nếu tổng ba phương trình cho $x_1+x_2+x_3$ thì trừ lần lượt từng phương trình để lấy từng ẩn.</div>`,
            say: "Mẹo nhìn nhanh. Khi hệ có hệ số cộng trừ một hoặc có cấu trúc đối xứng vòng, hãy thử cộng các phương trình trước. Nếu cộng cả ba phương trình ra được x một cộng x hai cộng x ba, thì lấy tổng đó trừ lần lượt từng phương trình sẽ ra từng ẩn. Ở hệ này tổng ba phương trình cho x một cộng x hai cộng x ba bằng mười hai, hai mươi giây là xong." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Thay $(2,4,6)$ vào cả 3 phương trình: $-2+4+6=8$, $2-4+6=4$, $2+4-6=0$ ✔.<br>Hệ không vuông: số tham số $=n-\operatorname{rank}A$; thay một giá trị $t$ cụ thể vào hệ gốc.</div>`,
            say: "Thử lại trong mười giây: thay nghiệm vào cả ba phương trình gốc, không chỉ một phương trình. Hệ không vuông thì nhớ số tham số bằng số ẩn trừ hạng của A, và để thử, em chọn một giá trị cụ thể của tham số, chẳng hạn t bằng một, rồi thay vào hệ gốc. Nếu thử một giá trị mà đúng, em có thể yên tâm về dạng nghiệm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Thế ngược sai dấu: $x_1=x_2+x_3-8$ (không phải $8-x_2-x_3$).<br>• Quên biến đổi <b>cả cột $b$</b>.<br>• Dùng biến đổi <b>cột</b> khi giải hệ (đổi cột = đổi tên ẩn).<br>• Gặp dòng $(0\,0\,0\mid c\neq0)$ mà vẫn viết nghiệm.</div>`,
            say: "Các bẫy hay gặp. Một: thế ngược sai dấu, đúng ở đây là x một bằng x hai cộng x ba trừ tám. Hai: quên biến đổi luôn cột vế phải b. Ba: dùng biến đổi cột khi giải hệ, vì đổi cột là đổi tên ẩn, còn cộng cột thì làm sai tập nghiệm. Bốn: khi khử ra dòng toàn không ở vế trái mà vế phải khác không, thì hệ vô nghiệm, em đừng cố viết nghiệm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 10", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ mẫu</span>$(x_1,x_2,x_3)=(2,4,6)$.<br>Cách 1: Gauss (≈ 4 ph) · Cách 2: cộng cặp (≈ 1 ph) · Cách 3: Cramer ($\det A=4$) · Cách 4: $A^{-1}=\tfrac12(J-I)$.</div>`,
            say: "Tóm tắt dạng mười. Nghiệm của ví dụ mẫu là hai, bốn, sáu. Cách một, khử Gauss, khoảng bốn phút. Cách hai, cộng từng cặp, khoảng một phút. Cách ba, Cramer, với định thức của A bằng bốn, khoảng năm phút. Cách bốn, ma trận ngược bằng một phần hai nhân J trừ I, khoảng ba phút. Tất cả cùng cho một đáp số." },
          { html: R`<div class="callout">🎯 Nhớ: <b>lập $(A\mid b)$ → khử Gauss (cả cột $b$) → thế ngược → biến tự do → thử lại</b>. Hệ không vuông: tham số $=n-\operatorname{rank}A$; dòng $(0\cdots0\mid c\neq0)$ ⇒ vô nghiệm.</div>`,
            say: "Điều cần nhớ: lập ma trận mở rộng, khử Gauss nhớ làm cả cột b, thế ngược, đặt tham số cho biến tự do nếu có, rồi thử lại. Với hệ không vuông, số tham số bằng số ẩn trừ hạng. Gặp dòng toàn không với vế phải khác không thì vô nghiệm. Em hãy tự làm lại ví dụ này bằng cách một không xem video, rồi kiểm bằng cách hai." }
        ]}
      ]}
    ]
  };
})();
