/* Video giải bài — Chương 2, e28: Bài 28 — Giáo trình (mọi khả năng của tập nghiệm hệ tuyến tính theo m, n, hạng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e28"] = {
    id: "g-e28", title: "Bài 28 — xét mọi khả năng của tập nghiệm hệ tuyến tính: vô nghiệm, duy nhất hay vô số nghiệm với bao nhiêu bậc tự do", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 28 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Xét mọi khả năng của tập nghiệm hệ phương trình tuyến tính: vô nghiệm, duy nhất nghiệm hay vô số nghiệm (với số bậc tự do bao nhiêu?):<br>a) Hệ 3 phương trình, 4 ẩn. b) Hệ 4 phương trình, 5 ẩn.<br>c) Hệ 3 phương trình, 3 ẩn. d) Các hệ cỡ như trên, thêm điều kiện <b>thuần nhất</b>.</div>`,
            say: "Chào em. Đây là video giải bài hai mươi tám chương hai, một bài lý thuyết nhưng gần với bài tập. Đề yêu cầu xét mọi khả năng cho tập nghiệm của hệ phương trình tuyến tính, nghĩa là hệ có thể vô nghiệm, có nghiệm duy nhất, hay vô số nghiệm, và nếu vô số thì có bao nhiêu bậc tự do. Có bốn ý: a, ba phương trình bốn ẩn; b, bốn phương trình năm ẩn; c, ba phương trình ba ẩn; d, các hệ cỡ như trên nhưng thuần nhất." },
          { html: R`<div class="chips"><span class="chip c1">Chỉ cho <b>cỡ</b> $m\times n$, không cho số cụ thể</span><span class="chip c2">“Mọi khả năng” ⇒ liệt kê <b>và chứng tỏ có thật</b></span><span class="chip c3">Bậc tự do $=n-\operatorname{rank}A$</span></div><div class="callout">Thuần nhất: vế phải $b=0$.</div>`,
            say: "Thầy gạch chân ba điều. Một, đề chỉ cho cỡ của hệ, m phương trình n ẩn, chứ không cho hệ số cụ thể, nên ta phải lập luận theo hạng. Hai, chữ mọi khả năng nghĩa là em phải liệt kê hết, và với mỗi khả năng nêu ra phải chứng tỏ nó xảy ra thật, tức là đưa một ví dụ. Ba, bậc tự do chính là n trừ hạng của A. Hệ thuần nhất là hệ có vế phải bằng không." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 và hai cách làm bổ sung nhau", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: số nghiệm theo hạng</span><span class="chip c2">Biến số duy nhất: $r=\operatorname{rank}A\le\min(m,n)$</span></div><div class="callout">Dấu hiệu: đề cho <b>cỡ</b> $m\times n$ và hỏi mọi khả năng ⇒ <b>chạy $r$ từ 0 đến $\min(m,n)$</b>, mỗi $r$ cho một loại tập nghiệm.</div>`,
            say: "Nhận diện. Bài này thuộc dạng mười một, số nghiệm theo hạng. Dấu hiệu: đề chỉ cho cỡ m nhân n và hỏi mọi khả năng. Khi đó em coi hạng r của ma trận hệ số như một biến, cho r chạy từ không đến min của m và n, và với mỗi r xét xem tập nghiệm có thể là gì." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Lập luận theo hạng 🏆</span><span class="chip c2">Cách 2: Một ví dụ cho mỗi khả năng</span></div><div class="callout">Hai cách <b>bổ sung nhau</b>: Cách 1 cho biết khả năng nào có thể; Cách 2 chứng minh nó <b>xảy ra thật</b>.</div>`,
            say: "Có hai cách, nhưng chúng bổ sung nhau chứ không thay thế nhau. Cách một, lập luận theo hạng, cho biết khả năng nào có thể xảy ra và khả năng nào không. Cách hai, đưa một ví dụ cụ thể cho mỗi khả năng, chứng tỏ khả năng đó xảy ra thật. Một bài trả lời đầy đủ nên có cả hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho hai cách", scenes: [
        { title: "Biện luận theo hạng, hệ thuần nhất", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 · Ch. IV §1.4 — Biện luận theo hạng</span>$r=\operatorname{rank}A\le\min(m,n)$:<table class="mini"><tr><td><b>Điều kiện</b></td><td><b>Kết luận</b></td></tr><tr><td>$r\lt\operatorname{rank}(A\mid b)$</td><td>vô nghiệm</td></tr><tr><td>$r=\operatorname{rank}(A\mid b)=n$</td><td>duy nhất</td></tr><tr><td>$r=\operatorname{rank}(A\mid b)\lt n$</td><td>vô số, bậc tự do $n-r$</td></tr></table></div>`,
            say: "Lý thuyết thứ nhất, chương hai mục ba chấm sáu và định lý Kronecker Capelli. Gọi r là hạng của A, luôn nhỏ hơn hoặc bằng min của m và n. Nếu r nhỏ hơn hạng của A gạch b thì vô nghiệm. Nếu hai hạng bằng nhau và bằng n thì duy nhất nghiệm. Nếu hai hạng bằng nhau và nhỏ hơn n thì vô số nghiệm, bậc tự do n trừ r." },
          { html: R`<div class="box def"><span class="lbl">Khi nào có thể vô nghiệm?</span>$\operatorname{rank}(A\mid b)\in\{r,r+1\}$ và $\operatorname{rank}(A\mid b)\le m$.<br>Nếu $r=m$ thì $r+1\gt m$ ⇒ <b>luôn có nghiệm</b>. Vô nghiệm chỉ có thể khi $r\lt m$.</div>`,
            say: "Lý thuyết thứ hai: khi nào hệ có thể vô nghiệm. Hạng của A gạch b chỉ là r hoặc r cộng một, và không vượt quá số dòng m. Nếu r bằng m thì r cộng một lớn hơn m, không thể xảy ra, nên hạng của A gạch b bằng r, hệ luôn có nghiệm. Vậy vô nghiệm chỉ có thể xảy ra khi r nhỏ hơn m. Đây là điểm mấu chốt của bài." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.1 — Hệ thuần nhất</span>Hệ $Ax=0$: luôn có nghiệm $x=0$ ⇒ <b>không bao giờ vô nghiệm</b>. Chỉ còn: nghiệm duy nhất ($x=0$) hoặc vô số nghiệm (có nghiệm khác 0).</div>`,
            say: "Lý thuyết thứ ba, cho ý d. Hệ thuần nhất A x bằng không luôn có nghiệm x bằng không, gọi là nghiệm tầm thường. Vì vậy hệ thuần nhất không bao giờ vô nghiệm. Chỉ còn hai khả năng: chỉ có nghiệm không, tức nghiệm duy nhất, hoặc có thêm nghiệm khác không, tức vô số nghiệm." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Lập luận theo hạng", title: "Ch. II §3.6 (≈ 6 phút)", scenes: [
        { title: "Ý a) và b)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Với ý a) ($m=3$, $n=4$): $r$ có thể bằng mấy? Khi nào duy nhất? Khi nào vô nghiệm? Bậc tự do là gì?</div>`,
            say: "Cách một, lập luận theo hạng. Em hãy dừng video và thử làm theo cách này trước, bắt đầu với ý a, ba phương trình bốn ẩn. Hạng r có thể nhận những giá trị nào? Khi nào nghiệm duy nhất, khi nào vô nghiệm, và nếu vô số thì bậc tự do là bao nhiêu? Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Ý a) $m=3,\ n=4$: các giá trị của $r$</span></div>$$r=\operatorname{rank}A\le\min(3,4)=3$$$$r\in\{0,1,2,3\}$$`,
            say: "Ý a, bước một. Ma trận A có ba dòng và bốn cột, nên hạng r nhỏ hơn hoặc bằng min của ba và bốn, bằng ba. Hạng là số nguyên không âm, nên r nhận một trong các giá trị không, một, hai, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Nghiệm duy nhất cần $r=n$</span></div>$$n-r=4-r\ge4-3=1$$<div class="callout">Nếu có nghiệm thì bậc tự do $\ge1$ ⇒ <b>không bao giờ duy nhất</b>.</div>`,
            say: "Bước hai. Nghiệm duy nhất đòi hỏi hạng bằng số ẩn n, tức bốn. Nhưng r nhỏ hơn hoặc bằng ba. Nếu hệ có nghiệm thì bậc tự do là bốn trừ r, lớn hơn hoặc bằng bốn trừ ba, bằng một. Vậy hệ ba phương trình bốn ẩn không bao giờ có nghiệm duy nhất. Ít phương trình hơn ẩn thì không thể duy nhất." },
          { html: R`<div class="step"><b class="n">3</b><span>Khi nào vô nghiệm?</span></div>$$r=3=m\ \Rightarrow\ \text{luôn có nghiệm}$$$$r\le2\lt3=m\ \Rightarrow\ \text{có thể vô nghiệm}$$`,
            say: "Bước ba, vô nghiệm. Nếu r bằng ba, bằng m, thì hệ luôn có nghiệm, theo lý thuyết vừa nhắc. Chỉ khi r nhỏ hơn hoặc bằng hai, nhỏ hơn m, mới có thể xuất hiện dòng không, đến không, gạch, một số khác không, và hệ vô nghiệm. Vậy vô nghiệm có thể xảy ra, với điều kiện r nhỏ hơn hoặc bằng hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Vô số nghiệm: bậc tự do $4-r$</span></div><table class="mini"><tr><td><b>$r$</b></td><td>3</td><td>2</td><td>1</td><td>0</td></tr><tr><td><b>Bậc tự do</b></td><td>1</td><td>2</td><td>3</td><td>4</td></tr></table><div class="callout">Bậc 4 chỉ khi $A=O$ và $b=0$.</div>`,
            say: "Bước bốn, vô số nghiệm. Khi hệ có nghiệm, bậc tự do là bốn trừ r. Với r bằng ba, bậc tự do một. Với r bằng hai, bậc tự do hai. Với r bằng một, bậc ba. Với r bằng không, bậc bốn, và hạng bằng không nghĩa là A là ma trận không, nên để có nghiệm thì b cũng phải bằng không. Vậy ý a có hai loại: vô nghiệm, hoặc vô số nghiệm với bậc tự do từ một đến bốn." },
          { html: R`<div class="box sum"><span class="lbl">Ý a) — kết luận</span>Vô nghiệm (khi $r\le2$) hoặc vô số nghiệm với bậc tự do $4-r\in\{1,2,3,4\}$. <b>Không bao giờ duy nhất.</b></div><div class="box q"><span class="lbl">Em tự làm — ý b)</span>$m=4$, $n=5$: làm tương tự.</div>`,
            say: "Kết luận ý a: hệ có thể vô nghiệm, khi r nhỏ hơn hoặc bằng hai, hoặc vô số nghiệm với bậc tự do bốn trừ r, thuộc một, hai, ba, bốn. Không bao giờ duy nhất. Bây giờ em hãy tự làm ý b, bốn phương trình năm ẩn, theo đúng các bước vừa rồi. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">5</b><span>Ý b) $m=4,\ n=5$</span></div>$$r\le\min(4,5)=4$$$$r\in\{0,1,2,3,4\}$$$$n-r=5-r\ge1\ \Rightarrow\ \text{không bao giờ duy nhất}$$`,
            say: "Ý b, bước một. Ma trận có bốn dòng, năm cột, nên r nhỏ hơn hoặc bằng bốn, r thuộc không, một, hai, ba, bốn. Bậc tự do, nếu có nghiệm, là năm trừ r, lớn hơn hoặc bằng một. Vậy không bao giờ duy nhất, giống như ý a." },
          { html: R`<div class="step"><b class="n">6</b><span>Vô nghiệm và vô số nghiệm</span></div>$$r=4=m\ \Rightarrow\ \text{luôn có nghiệm};\quad r\le3\ \Rightarrow\ \text{có thể vô nghiệm}$$<div class="callout">Vô số nghiệm: bậc tự do $5-r\in\{1,2,3,4,5\}$.</div>`,
            say: "Bước hai ở ý b. Nếu r bằng bốn, bằng m, hệ luôn có nghiệm. Nếu r nhỏ hơn hoặc bằng ba thì có thể vô nghiệm. Khi có nghiệm, bậc tự do là năm trừ r, nhận các giá trị một, hai, ba, bốn, năm, trong đó năm ứng với A bằng ma trận không và b bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Ý b) — kết luận</span>Vô nghiệm (khi $r\le3$) hoặc vô số nghiệm, bậc tự do $5-r\in\{1,\dots,5\}$. <b>Không bao giờ duy nhất.</b></div>`,
            say: "Kết luận ý b: hệ có thể vô nghiệm, khi hạng r nhỏ hơn hoặc bằng ba, hoặc vô số nghiệm với bậc tự do năm trừ r, từ một đến năm. Và vì bốn phương trình ít hơn năm ẩn nên không bao giờ có nghiệm duy nhất. Em thấy ý b giống hệt ý a, chỉ thay các con số." }
        ]},
        { title: "Ý c) và d)", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">7</b><span>Ý c) $m=n=3$: $r\in\{0,1,2,3\}$</span></div>$$r=3=n\ \Rightarrow\ \text{duy nhất}\ (\det A\neq0)$$<div class="callout">Khi $r=3=m$: luôn có nghiệm, và $n-r=0$ ⇒ <b>duy nhất</b>.</div>`,
            say: "Ý c, hệ vuông ba phương trình ba ẩn. Hạng r thuộc không, một, hai, ba. Nếu r bằng ba, bằng cả m và n, thì hệ luôn có nghiệm và bậc tự do bằng ba trừ ba bằng không, tức nghiệm duy nhất. Với hệ vuông, r bằng ba còn tương đương định thức của A khác không, theo chương năm." },
          { html: R`<div class="step"><b class="n">8</b><span>$r\lt3$: vô nghiệm hoặc vô số nghiệm</span></div>$$r\le2\lt3=m\ \Rightarrow\ \text{có thể vô nghiệm}$$$$\text{có nghiệm}\ \Rightarrow\ \text{bậc tự do }3-r\in\{1,2,3\}$$`,
            say: "Bước tiếp theo, r nhỏ hơn ba. Khi đó r nhỏ hơn m nên có thể vô nghiệm. Nếu hệ có nghiệm thì bậc tự do là ba trừ r, thuộc một, hai, ba, nên vô số nghiệm. Vậy ý c có đủ cả ba loại: duy nhất, vô nghiệm, vô số nghiệm với bậc tự do một, hai hoặc ba." },
          { html: R`<div class="step"><b class="n">9</b><span>Ý d) Thuần nhất: $b=0$</span></div><div class="callout"><b>Không vô nghiệm</b> (luôn có $x=0$). Còn: nghiệm duy nhất $x=0$ ⇔ $r=n$; vô số nghiệm ⇔ $r\lt n$.</div>`,
            say: "Ý d, hệ thuần nhất. Vì luôn có nghiệm không nên không bao giờ vô nghiệm. Thật vậy, thêm cột không vào A không làm hạng đổi, nên hạng của A gạch không bằng hạng của A. Nghiệm duy nhất, tức chỉ có nghiệm không, khi và chỉ khi r bằng n. Vô số nghiệm khi r nhỏ hơn n, với bậc tự do n trừ r." },
          { html: R`<div class="step"><b class="n">10</b><span>Áp dụng cho từng cỡ</span></div><div class="callout">a) $r\le3\lt4$ ⇒ luôn vô số, bậc $4-r\in\{1..4\}$ (luôn có nghiệm khác 0).<br>b) $r\le4\lt5$ ⇒ luôn vô số, bậc $5-r\in\{1..5\}$.<br>c) $r=3$: chỉ $x=0$; $r\lt3$: vô số, bậc $3-r$.</div>`,
            say: "Áp dụng cho từng cỡ. Ý a thuần nhất: r nhỏ hơn hoặc bằng ba, nhỏ hơn bốn, nên luôn vô số nghiệm, bậc tự do bốn trừ r từ một đến bốn, và luôn có nghiệm khác không. Ý b thuần nhất: r nhỏ hơn hoặc bằng bốn, nhỏ hơn năm, luôn vô số nghiệm với bậc tự do từ một đến năm. Ý c thuần nhất: r bằng ba thì chỉ có nghiệm không, còn r nhỏ hơn ba thì vô số nghiệm với bậc tự do ba trừ r." },
          { html: R`<table class="mini"><tr><td><b>Hệ</b></td><td><b>Vô nghiệm</b></td><td><b>Duy nhất</b></td><td><b>Vô số (bậc)</b></td></tr><tr><td>a) $3\times4$</td><td>có</td><td>không</td><td>$4-r$</td></tr><tr><td>b) $4\times5$</td><td>có</td><td>không</td><td>$5-r$</td></tr><tr><td>c) $3\times3$</td><td>có</td><td>có ($r=3$)</td><td>$3-r$</td></tr><tr><td>d) thuần nhất</td><td>không</td><td>chỉ c), $r=3$</td><td>a), b) luôn; c) $r\lt3$</td></tr></table>`,
            say: "Bảng tổng hợp cho cách một. Hệ ba nhân bốn: có thể vô nghiệm, không duy nhất, vô số với bậc bốn trừ r. Hệ bốn nhân năm: tương tự với bậc năm trừ r. Hệ ba nhân ba: có đủ ba khả năng, duy nhất khi r bằng ba. Các hệ thuần nhất: không vô nghiệm; duy nhất chỉ ở ý c với r bằng ba; vô số ở ý a, ý b luôn luôn, và ở ý c khi r nhỏ hơn ba." }
        ]}
      ]},

      /* ================= CÁCH 2 — Ý A ================= */
      { sec: "Cách 2 — Ví dụ cho từng khả năng (ý a, b)", title: "Chứng tỏ khả năng xảy ra thật (≈ 5 phút)", scenes: [
        { title: "Ví dụ cho ý a) — 3 phương trình, 4 ẩn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Cho ý a): tự nghĩ ra một hệ <b>3 phương trình, 4 ẩn</b> cho mỗi khả năng: vô nghiệm; vô số với bậc tự do $1,2,3,4$.</div>`,
            say: "Cách hai, đưa ví dụ cho từng khả năng. Em hãy dừng video và thử làm theo cách này trước. Cho ý a, ba phương trình bốn ẩn, hãy tự nghĩ ra một hệ cụ thể đơn giản cho mỗi khả năng: một hệ vô nghiệm, và các hệ vô số nghiệm với bậc tự do một, hai, ba, bốn. Gợi ý: dùng những phương trình thật đơn giản như x một bằng không. Làm xong em bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Ý a) vô nghiệm</span></div>$$\begin{cases}x_1=0\\x_1=1\\x_2=0\end{cases}$$<div class="callout">$\operatorname{rank}A=2\lt3=\operatorname{rank}(A\mid b)$ (hai phương trình đầu mâu thuẫn).</div>`,
            say: "Ví dụ vô nghiệm cho ý a. Lấy hệ ba phương trình: x một bằng không, x một bằng một, x hai bằng không. Hai phương trình đầu mâu thuẫn nhau nên hệ vô nghiệm. Về hạng, các hệ số cho hạng của A bằng hai, còn thêm cột vế phải thì hạng của A gạch b bằng ba. Hạng của A nhỏ hơn hạng của A gạch b, đúng với định lý. Các ẩn x ba, x bốn không xuất hiện, hệ số của chúng bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Bậc tự do 1 ($r=3$)</span></div>$$\begin{cases}x_1=0\\x_2=0\\x_3=0\end{cases}$$<div class="callout">$x_4=t$ tự do: nghiệm $(0,0,0,t)$. $n-r=4-3=1$.</div>`,
            say: "Ví dụ bậc tự do một. Hệ x một bằng không, x hai bằng không, x ba bằng không. Ba phương trình này độc lập, hạng bằng ba. Ẩn x bốn không bị ràng buộc nên là biến tự do, nghiệm là không, không, không, t, với t tùy ý. Bậc tự do bằng bốn trừ ba, bằng một." },
          { html: R`<div class="step"><b class="n">3</b><span>Bậc tự do 2 ($r=2$)</span></div>$$\begin{cases}x_1=0\\x_2=0\\x_1+x_2=0\end{cases}$$<div class="callout">Phương trình 3 = tổng hai phương trình đầu ⇒ $r=2$. $x_3=s,\ x_4=t$: bậc $4-2=2$.</div>`,
            say: "Ví dụ bậc tự do hai. Hệ x một bằng không, x hai bằng không, và x một cộng x hai bằng không. Phương trình ba bằng tổng hai phương trình đầu, nên là thừa, hạng bằng hai. Ẩn x ba và x bốn tự do, nghiệm là không, không, s, t. Bậc tự do bằng bốn trừ hai, bằng hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Bậc tự do 3 ($r=1$)</span></div>$$\begin{cases}x_1+x_2+x_3+x_4=1\\2x_1+2x_2+2x_3+2x_4=2\\3x_1+3x_2+3x_3+3x_4=3\end{cases}$$<div class="callout">Ba phương trình tỉ lệ ⇒ $r=1$; bậc $4-1=3$.</div>`,
            say: "Ví dụ bậc tự do ba. Ba phương trình: x một cộng x hai cộng x ba cộng x bốn bằng một, và hai lần, ba lần phương trình đó. Cả ba tỉ lệ nhau nên thực chất chỉ có một phương trình, hạng bằng một. Khi đó ba trong bốn ẩn tự do, bậc tự do bằng bốn trừ một, bằng ba." },
          { html: R`<div class="step"><b class="n">5</b><span>Bậc tự do 4 ($r=0$)</span></div>$$\begin{cases}0=0\\0=0\\0=0\end{cases}$$<div class="callout">$A=O$, $b=0$ ⇒ mọi $x\in\mathbb R^4$ là nghiệm; bậc $4-0=4$.</div>`,
            say: "Ví dụ bậc tự do bốn. Cả ba phương trình đều là không nhân x một cộng, đến, không nhân x bốn, bằng không, tức A là ma trận không và b bằng không. Mọi bộ bốn số đều là nghiệm. Hạng bằng không, bậc tự do bằng bốn trừ không, bằng bốn. Vậy tất cả các khả năng của ý a đều xảy ra thật." }
        ]},
        { title: "Ví dụ cho ý b) — 4 phương trình, 5 ẩn", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">6</b><span>Ý b) vô nghiệm</span></div>$$\begin{cases}x_1=0\\x_1=1\\x_2=0\\x_3=0\end{cases}$$<div class="callout">$\operatorname{rank}A=3\lt4=\operatorname{rank}(A\mid b)$ ⇒ vô nghiệm.</div>`,
            say: "Ý b, bốn phương trình năm ẩn. Ví dụ vô nghiệm: x một bằng không, x một bằng một, x hai bằng không, x ba bằng không. Hai phương trình đầu mâu thuẫn. Hạng của A bằng ba, còn hạng của A gạch b bằng bốn, nên vô nghiệm đúng như định lý." },
          { html: R`<div class="step"><b class="n">7</b><span>Vô số nghiệm: bậc $5-r$ với $r=4,3,2,1,0$</span></div><table class="mini"><tr><td><b>$r$</b></td><td><b>Hệ (các dòng còn lại là $0=0$)</b></td><td><b>Bậc</b></td></tr><tr><td>4</td><td>$x_1=x_2=x_3=x_4=0$</td><td>1</td></tr><tr><td>3</td><td>$x_1=x_2=x_3=0$</td><td>2</td></tr><tr><td>2</td><td>$x_1=x_2=0$</td><td>3</td></tr><tr><td>1</td><td>$x_1=0$</td><td>4</td></tr><tr><td>0</td><td>$A=O,\ b=0$</td><td>5</td></tr></table>`,
            say: "Với vô số nghiệm của ý b, ta dùng chung một quy tắc. Lấy r phương trình dạng x một bằng không, x hai bằng không, cho đến x r bằng không, và các phương trình còn lại viết là không bằng không. Hạng bằng r, bậc tự do bằng năm trừ r. Với r bằng bốn, bốn phương trình x một đến x bốn bằng không, bậc một. Cứ giảm r thì bậc tăng, đến r bằng không, bậc năm. Vậy ý b có đủ năm bậc tự do." },
          { html: R`<div class="step"><b class="n">8</b><span>Kiểm lại một dòng của bảng</span></div><div class="callout">$r=2$: hệ $x_1=0,\ x_2=0,\ 0=0,\ 0=0$ (4 phương trình, 5 ẩn).<br>Nghiệm $(0,0,t_1,t_2,t_3)$: <b>3 tham số</b> $=5-2$ ✔.</div>`,
            say: "Kiểm lại một dòng của bảng. Với r bằng hai, hệ gồm x một bằng không, x hai bằng không, và hai phương trình không bằng không, tổng cộng bốn phương trình năm ẩn. Nghiệm là không, không, t một, t hai, t ba, có ba tham số, đúng bằng năm trừ hai. Muốn bậc tự do một thì cần r bằng bốn, tức cả bốn phương trình đều độc lập, như dòng đầu của bảng." }
        ]}
      ]},

      /* ================= CÁCH 2 — Ý C, D ================= */
      { sec: "Cách 2 — Ví dụ cho từng khả năng (ý c, d)", title: "Hệ vuông và hệ thuần nhất (≈ 3 phút)", scenes: [
        { title: "Ví dụ cho ý c) — 3 phương trình, 3 ẩn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c, d</span>Cho hệ $3\times3$: một ví dụ duy nhất nghiệm, một ví dụ vô nghiệm, ví dụ vô số nghiệm bậc $1,2,3$. Rồi ví dụ thuần nhất.</div>`,
            say: "Ý c và ý d. Em hãy dừng video và thử làm theo cách này trước. Cho hệ ba phương trình ba ẩn, tìm một ví dụ duy nhất nghiệm, một ví dụ vô nghiệm, và các ví dụ vô số nghiệm với bậc tự do một, hai, ba. Sau đó tìm ví dụ cho hệ thuần nhất. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">9</b><span>Ý c) duy nhất nghiệm</span></div>$$\begin{cases}x_1=1\\x_2=2\\x_3=3\end{cases}$$<div class="callout">$A=I_3$, $r=3=n$ ⇒ nghiệm duy nhất $(1,2,3)$.</div>`,
            say: "Ví dụ duy nhất nghiệm: x một bằng một, x hai bằng hai, x ba bằng ba. Ma trận hệ số là ma trận đơn vị cấp ba, hạng bằng ba, bằng số ẩn, nên nghiệm duy nhất là một, hai, ba. Đây là hệ vuông có định thức bằng một, khác không." },
          { html: R`<div class="step"><b class="n">10</b><span>Ý c) vô nghiệm</span></div>$$\begin{cases}x_1+x_2+x_3=0\\x_1+x_2+x_3=1\\x_3=0\end{cases}$$<div class="callout">$\operatorname{rank}A=2\lt3=\operatorname{rank}(A\mid b)$ (hai phương trình đầu mâu thuẫn).</div>`,
            say: "Ví dụ vô nghiệm của ý c. Phương trình một và hai có cùng vế trái x một cộng x hai cộng x ba nhưng vế phải khác nhau, không và một, nên mâu thuẫn. Phương trình ba là x ba bằng không. Hạng của A bằng hai, hạng của A gạch b bằng ba, nên vô nghiệm." },
          { html: R`<div class="step"><b class="n">11</b><span>Ý c) vô số nghiệm, bậc 1 ($r=2$)</span></div>$$\begin{cases}x_1=0\\x_2=0\\x_1+x_2=0\end{cases}$$<div class="callout">$x_3=t$: nghiệm $(0,0,t)$; $3-2=1$.</div>`,
            say: "Ví dụ vô số nghiệm bậc một: x một bằng không, x hai bằng không, x một cộng x hai bằng không. Phương trình ba thừa, hạng bằng hai. Ẩn x ba tự do, nghiệm là không, không, t. Bậc tự do bằng ba trừ hai, bằng một." },
          { html: R`<div class="step"><b class="n">12</b><span>Ý c) bậc 2 ($r=1$) và bậc 3 ($r=0$)</span></div>$$\begin{cases}x_1+x_2+x_3=1\\2x_1+2x_2+2x_3=2\\3x_1+3x_2+3x_3=3\end{cases}$$<div class="callout">$r=1$: bậc $3-1=2$. Bậc 3: $A=O$, $b=0$ ($r=0$).</div>`,
            say: "Ví dụ bậc tự do hai: ba phương trình tỉ lệ nhau, x một cộng x hai cộng x ba bằng một, hai lần và ba lần nó, hạng bằng một, bậc tự do ba trừ một, bằng hai. Ví dụ bậc tự do ba: tất cả phương trình đều là không bằng không, A là ma trận không và b bằng không, hạng bằng không, bậc ba. Ý c có đủ các khả năng." },
          { html: R`<div class="step"><b class="n">13</b><span>Ý d) thuần nhất: thêm $b=0$</span></div><div class="callout">a) Ví dụ $x_1=x_2=x_3=0$ (4 ẩn): nghiệm $(0,0,0,t)$, $t\neq0$ ⇒ <b>có nghiệm khác 0</b>.<br>c) $A=I_3$, $b=0$: chỉ $x=0$ (duy nhất). $x_1=x_2=0,\ x_1+x_2=0$: $(0,0,t)$ (vô số).</div>`,
            say: "Ý d, hệ thuần nhất, vế phải bằng không. Ý a, lấy hệ x một, x hai, x ba cùng bằng không, bốn ẩn: nghiệm không, không, không, t, với t khác không cho nghiệm khác không. Ý c, nếu A là ma trận đơn vị thì chỉ có nghiệm không, nghiệm duy nhất. Còn hệ x một bằng không, x hai bằng không, x một cộng x hai bằng không thì có nghiệm không, không, t, vô số. Ý b tương tự ý a." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Lập luận theo hạng</td><td>Ch. II §3.6</td><td>≈ 6 phút</td><td>🏆 Liệt kê khả năng</td></tr><tr><td>2 Ví dụ từng khả năng</td><td>Ch. II §3</td><td>≈ 6 phút</td><td>Chứng tỏ có thật</td></tr></table>`,
            say: "Bảng so sánh. Cách một, lập luận theo hạng, chương hai mục ba chấm sáu, khoảng sáu phút, dùng để liệt kê các khả năng. Cách hai, ví dụ cho từng khả năng, khoảng sáu phút, dùng để chứng tỏ khả năng đó xảy ra thật. Hai cách không loại trừ nhau, mà bổ sung nhau, vì đề nói xét mọi khả năng." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> để liệt kê (nhanh, đủ ý), rồi với mỗi khả năng nêu ra thêm <b>một ví dụ ngắn</b> (một dòng là đủ).</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Đề cho <b>cỡ $m\times n$</b> và hỏi mọi khả năng ⇒ cho $r$ chạy $0..\min(m,n)$; vô nghiệm chỉ khi $r\lt m$; bậc tự do $n-r$.</div>`,
            say: "Cho bài này, thầy khuyên làm cách một để liệt kê, vì nhanh và đủ ý. Sau đó với mỗi khả năng nêu ra, thêm một ví dụ ngắn, chỉ cần một dòng, để chứng tỏ khả năng đó có thật. Quy tắc chung: đề cho cỡ m nhân n và hỏi mọi khả năng thì cho r chạy từ không đến min của m và n; vô nghiệm chỉ khi r nhỏ hơn m; bậc tự do là n trừ r." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại trong 10–30 giây", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>• <b>Ít phương trình hơn ẩn</b> ($m\lt n$) ⇒ <b>không bao giờ duy nhất</b>.<br>• Thuần nhất + $m\lt n$ ⇒ <b>luôn có nghiệm khác 0</b>.<br>• Hệ vuông: duy nhất ⇔ $\det A\neq0$.</div>`,
            say: "Mẹo nhìn nhanh. Một, hệ có ít phương trình hơn ẩn thì không bao giờ có nghiệm duy nhất. Hai, nếu thêm điều kiện thuần nhất thì hệ ít phương trình hơn ẩn luôn có nghiệm khác không. Ba, với hệ vuông, nghiệm duy nhất khi và chỉ khi định thức khác không, theo chương năm. Ba mẹo này trả lời nhanh nhiều câu hỏi dạng này." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Bậc tự do là $n-r$ (số <b>ẩn</b>), không phải $m-r$.<br>② Quên rằng $r=m$ thì <b>không thể vô nghiệm</b>.<br>③ Liệt kê khả năng mà <b>không chứng tỏ</b> nó xảy ra (thiếu ví dụ).<br>④ Quên bậc tự do lớn nhất $n$ ứng với $A=O$.</div>`,
            say: "Bốn bẫy hay gặp. Một, bậc tự do là n trừ r, số ẩn trừ hạng, không phải số phương trình trừ hạng. Hai, quên rằng khi r bằng m thì hệ không thể vô nghiệm. Ba, chỉ liệt kê các khả năng mà không chứng tỏ khả năng đó xảy ra, thiếu ví dụ. Bốn, quên rằng bậc tự do lớn nhất bằng n ứng với trường hợp A là ma trận không." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Ý a) bậc 1: $x_1=x_2=x_3=0$ ⇒ nghiệm $(0,0,0,t)$ ✔ (1 tham số).<br>Ý c) vô nghiệm: $x_1+x_2+x_3$ vừa $=0$ vừa $=1$ ⇒ mâu thuẫn ✔.<br>Một ví dụ sai: “$x_1=0$” cho hệ $3\times3$ không đủ — phải có đủ <b>3 phương trình</b>.</div>`,
            say: "Cách thử lại nhanh. Với ví dụ bậc tự do một của ý a, em thấy ngay nghiệm không, không, không, t có đúng một tham số. Với ví dụ vô nghiệm của ý c, thấy ngay một biểu thức không thể vừa bằng không vừa bằng một. Lưu ý khi tự tạo ví dụ: hệ phải có đúng số phương trình đề cho, ví dụ ba phương trình cho hệ ba nhân ba, em có thể thêm các phương trình thừa hoặc không bằng không để đủ số." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều mang đi thi", scenes: [
        { title: "Tóm tắt bài 28", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>a) Vô nghiệm hoặc vô số, bậc $4-r\in\{1..4\}$; <b>không duy nhất</b>.<br>b) Vô nghiệm hoặc vô số, bậc $5-r\in\{1..5\}$; <b>không duy nhất</b>.<br>c) Duy nhất ($r=3$), vô nghiệm, hoặc vô số bậc $3-r$.<br>d) Thuần nhất: luôn có nghiệm; a), b) luôn vô số; c) $r=3$ chỉ $x=0$.</div>`,
            say: "Tổng kết. Ý a: vô nghiệm hoặc vô số nghiệm với bậc tự do từ một đến bốn, không bao giờ duy nhất. Ý b: vô nghiệm hoặc vô số nghiệm với bậc tự do từ một đến năm, không bao giờ duy nhất. Ý c: duy nhất khi hạng bằng ba, hoặc vô nghiệm, hoặc vô số nghiệm với bậc ba trừ r. Ý d, thuần nhất: luôn có nghiệm; ý a, ý b luôn vô số nghiệm; ý c với hạng ba thì chỉ có nghiệm không." },
          { html: R`<div class="chips"><span class="chip c1">$r\le\min(m,n)$</span><span class="chip c2">Vô nghiệm chỉ khi $r\lt m$</span><span class="chip c3">Bậc tự do $n-r$</span><span class="chip c4">Mỗi khả năng một ví dụ</span></div>`,
            say: "Những điều mang đi thi. Hạng r nhỏ hơn hoặc bằng min của m và n. Vô nghiệm chỉ khi r nhỏ hơn m. Bậc tự do là n trừ r. Và với mỗi khả năng nêu ra, luôn kèm một ví dụ cụ thể chứng tỏ nó có thật. Cảm ơn em đã theo dõi, hẹn gặp lại ở bài sau." }
        ]}
      ]}
    ]
  };
})();
