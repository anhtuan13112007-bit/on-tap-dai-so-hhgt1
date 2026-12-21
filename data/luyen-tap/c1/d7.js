/* Video giải bài — Chương 1, d7: Dạng 7 — Lập phương trình đường thẳng; đổi qua lại giữa các dạng (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d7"] = {
    id: "g-d7", title: "Dạng 7 — Lập phương trình đường thẳng: đổi qua lại giữa tham số, chính tắc và giao hai mặt phẳng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 7 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm một điểm và chỉ phương của<br>$D:\ \begin{cases}2x-y+3z-1=0\\x+y-4z-6=0\end{cases}$</div>`,
            say: "Chào em. Đây là video về dạng bảy của chương một: lập phương trình đường thẳng và đổi qua lại giữa các dạng. Ví dụ mẫu cho đường D là giao của hai mặt phẳng: hai x trừ y cộng ba z trừ một bằng không, và x cộng y trừ bốn z trừ sáu bằng không. Yêu cầu tìm một điểm và một chỉ phương của D." },
          { html: R`<div class="chips"><span class="chip c1">giao 2 mặt phẳng</span><span class="chip c2">cần: điểm $+$ chỉ phương</span></div><div class="callout">Ví dụ này cũng là Bài 3. Video này dạy <b>cả dạng</b>: bốn kiểu viết một đường thẳng và cách đổi qua lại.</div>`,
            say: "Ví dụ này trùng với bài ba, mà video bài ba đã giải chi tiết. Nên hôm nay mình không chép lại, mà học cả dạng. Một đường thẳng có thể viết theo bốn kiểu: tham số, chính tắc, giao hai mặt phẳng, và kiểu x bằng alpha z cộng beta, y bằng gamma z cộng delta. Em phải đổi qua lại thật thạo giữa bốn kiểu này." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — Đường thẳng</span>Đường thẳng $=$ <b>1 điểm</b> $M_0$ $+$ <b>1 chỉ phương</b> $\vec v\neq\vec O$. Dạng nào cũng quy về hai thứ này.</div>`,
            say: "Nhận diện. Gặp đường thẳng là em nhớ ngay: chỉ cần hai thứ, một điểm và một vector chỉ phương khác không. Đề cho dạng nào thì việc đầu tiên là rút ra hai thứ đó; có chúng rồi thì viết sang dạng nào cũng được." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $\vec n_1\times\vec n_2$ — Ch. I §3.6, §4.3 Bài toán 1</span></div><div class="chips"><span class="chip c2">Cách 2: giải hệ, ẩn tự do — Ch. II §3.5, §3.6</span></div><div class="chips"><span class="chip c3">Cách 3: hai điểm, lấy hiệu — Ch. I §4.1</span></div>`,
            say: "Ví dụ này có ba cách. Cách một: tích hữu hướng của hai vector pháp, chương một, bài toán một. Cách hai: coi đây là hệ phương trình tuyến tính, giải với một ẩn tự do, chương hai. Cách ba: tìm hai điểm của đường rồi lấy hiệu, chương một. Cách hai là trọng tâm vì nó ra luôn dạng tham số." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Các dạng đường thẳng, giao tuyến, hệ phương trình", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1</span>Qua $M_0(x_0,y_0,z_0)$, chỉ phương $\vec v=(a,b,c)$.<br><b>Tham số:</b> $x=x_0+at$, $y=y_0+bt$, $z=z_0+ct$.</div><div class="box def"><span class="lbl">Chính tắc ($a,b,c\neq0$)</span></div>$$\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}$$`,
            say: "Lý thuyết chung, chương một mục bốn chấm một. Phương trình tham số: x bằng x không cộng a t, y bằng y không cộng b t, z bằng z không cộng c t. Khi a, b, c đều khác không, khử t được phương trình chính tắc: x trừ x không chia a, bằng y trừ y không chia b, bằng z trừ z không chia c." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6, §4.3 Bài toán 1 — cho Cách 1</span>Hai mặt phẳng có $\vec n_1,\vec n_2$ không tỉ lệ cắt nhau theo đường thẳng có $\vec v=\vec n_1\times\vec n_2$.</div>`,
            say: "Lý thuyết cho cách một. Hai mặt phẳng có vector pháp không tỉ lệ thì cắt nhau theo một đường thẳng. Đường đó nằm trong cả hai mặt nên vuông góc với cả hai vector pháp. Vì vậy chỉ phương chính là tích hữu hướng của n một và n hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5, §3.6 — cho Cách 2</span>Hệ 2 phương trình, 3 ẩn, hạng $2$: còn <b>1 ẩn tự do</b>. Nghiệm $=$ nghiệm riêng $+\,t\cdot$ vector cố định, đúng dạng tham số.</div>`,
            say: "Lý thuyết cho cách hai, chương hai mục ba chấm năm và ba chấm sáu. Hệ hai phương trình ba ẩn có hạng bằng hai thì còn đúng một ẩn tự do. Đặt ẩn đó làm tham số, giải hai ẩn còn lại, tập nghiệm có dạng một nghiệm riêng cộng t nhân một vector. Đó chính là phương trình tham số của đường thẳng." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §4.1 — cho Cách 3</span>Đường qua $M_1\neq M_2$ có chỉ phương $\overrightarrow{M_1M_2}=M_2-M_1$.</div>`,
            say: "Lý thuyết cho cách ba. Đường thẳng đi qua hai điểm phân biệt thì vector nối hai điểm đó là chỉ phương. Tọa độ của nó bằng tọa độ điểm thứ hai trừ tọa độ điểm thứ nhất. Cách này không cần nhớ công thức tích hữu hướng." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tích hữu hướng và nghiệm riêng", title: "Chỉ phương trước, điểm sau (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $\vec v=\vec n_1\times\vec n_2$; cho $z=-1$ tìm một điểm.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Lấy hai vector pháp, tính tích hữu hướng bằng che cột để được chỉ phương. Sau đó cho z bằng trừ một, giải hệ hai ẩn x, y để được một điểm.", wait: 60 },
          { html: R`$$\vec n_1=(2,-1,3),\ \vec n_2=(1,1,-4)$$$$v_1=(-1)(-4)-3\cdot1=1$$$$v_2=-\bigl(2(-4)-3\cdot1\bigr)=11$$$$v_3=2\cdot1-(-1)\cdot1=3$$`,
            say: "Vector pháp là hai, trừ một, ba và một, một, trừ bốn, hai vector này không tỉ lệ. Che cột một: trừ một nhân trừ bốn trừ ba nhân một, bằng một. Che cột hai: hai nhân trừ bốn trừ ba, bằng trừ mười một, đổi dấu thành mười một. Che cột ba: hai cộng một bằng ba. Chỉ phương v bằng một, mười một, ba." },
          { html: R`<div class="step"><b class="n">1</b><span>Cho $z=-1$:</span></div>$$\begin{cases}2x-y=4\\x+y=2\end{cases}$$$$x=2,\ y=0$$<div class="box ex"><span class="lbl">Kết quả</span>$M_0(2,0,-1)$, $\vec v=(1,11,3)$</div>`,
            say: "Tìm điểm. Cho z bằng trừ một, hai phương trình thành hai x trừ y bằng bốn và x cộng y bằng hai. Cộng lại được ba x bằng sáu, nên x bằng hai, rồi y bằng không. Vậy điểm M không là hai, không, trừ một, chỉ phương một, mười một, ba." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giải hệ, ẩn tự do", title: "Khử Gauss, ra luôn dạng tham số (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết hệ thành ma trận mở rộng, khử Gauss, đặt $z=t$ rồi giải $x,y$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Chuyển hằng số sang vế phải, viết ma trận mở rộng của hệ, khử Gauss, rồi đặt z bằng t và giải x, y theo t.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Chuyển hằng số sang phải:</span></div>$$\begin{cases}2x-y+3z=1\\x+y-4z=6\end{cases}$$<div class="callout">Đưa phương trình 2 lên đầu vì hệ số của $x$ bằng $1$.</div>`,
            say: "Bước một. Chuyển hằng số sang vế phải: hai x trừ y cộng ba z bằng một, và x cộng y trừ bốn z bằng sáu. Để khử cho đẹp, ta đổi chỗ, đưa phương trình thứ hai lên đầu vì hệ số của x trong đó bằng một, không sinh ra phân số." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-2D_1$:</span></div>$$\left(\begin{array}{rrr|r}1&1&-4&6\\2&-1&3&1\end{array}\right)$$$$\to\left(\begin{array}{rrr|r}1&1&-4&6\\0&-3&11&-11\end{array}\right)$$`,
            say: "Bước hai. Ma trận mở rộng có dòng một là một, một, trừ bốn, sáu; dòng hai là hai, trừ một, ba, một. Lấy dòng hai trừ hai lần dòng một: hai trừ hai bằng không, trừ một trừ hai bằng trừ ba, ba cộng tám bằng mười một, một trừ mười hai bằng trừ mười một." },
          { html: R`<div class="step"><b class="n">3</b><span>Hai cột trụ là $x,y$ ⇒ ẩn tự do $z=t$. Từ dòng 2: $-3y+11t=-11$</span></div>$$y=\frac{11}{3}+\frac{11}{3}t$$`,
            say: "Bước ba. Phần tử trụ nằm ở cột x và cột y, nên z là ẩn tự do, đặt bằng t. Dòng hai cho trừ ba y cộng mười một t bằng trừ mười một. Suy ra ba y bằng mười một t cộng mười một, tức y bằng mười một phần ba cộng mười một phần ba nhân t." },
          { html: R`<div class="step"><b class="n">4</b><span>Dòng 1: $x=6-y+4t$</span></div>$$x=\frac73+\frac13t$$`,
            say: "Bước bốn. Dòng một cho x bằng sáu trừ y cộng bốn t. Thay y vào: sáu trừ mười một phần ba là bảy phần ba; bốn t trừ mười một phần ba t là một phần ba t. Vậy x bằng bảy phần ba cộng một phần ba nhân t." },
          { html: R`$$M_0\left(\tfrac73,\tfrac{11}3,0\right)$$$$\vec w=\left(\tfrac13,\tfrac{11}3,1\right)$$<div class="callout">$3\vec w=(1,11,3)$, trùng Cách 1.</div>`,
            say: "Ta có ngay dạng tham số. Phần không chứa t cho điểm bảy phần ba, mười một phần ba, không. Phần hệ số của t cho chỉ phương một phần ba, mười một phần ba, một. Nhân vector này với ba được một, mười một, ba, đúng như cách một. Cách hai cho cả điểm lẫn chỉ phương trong một lần giải." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hai điểm rồi lấy hiệu", title: "Chọn z cho ra số nguyên (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tìm hai điểm của $D$ (chọn $z$ để tọa độ nguyên), lấy hiệu làm chỉ phương.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Tìm hai điểm khác nhau của D, mỗi điểm ứng với một giá trị của z, rồi lấy hiệu hai điểm làm chỉ phương.", wait: 60 },
          { html: R`$$x=\frac{7+z}{3}$$<div class="step"><b class="n">1</b><span>$z=-1$: $(2,0,-1)$</span></div><div class="step"><b class="n">2</b><span>$z=2$: $(3,11,2)$</span></div>`,
            say: "Từ cách hai, x bằng bảy cộng z chia ba. Chọn z sao cho bảy cộng z chia hết cho ba. Lấy z bằng trừ một thì x bằng hai, y bằng không. Lấy z bằng hai thì x bằng ba, y bằng mười một. Ta được hai điểm có tọa độ nguyên." },
          { html: R`$$(3,11,2)-(2,0,-1)=(1,11,3)$$<div class="box ex"><span class="lbl">Thử $(3,11,2)$</span>$6-11+6-1=0$ ✔<br>$3+11-8-6=0$ ✔</div>`,
            say: "Lấy điểm thứ hai trừ điểm thứ nhất được một, mười một, ba, đúng chỉ phương đã tìm. Thử điểm ba, mười một, hai vào hai phương trình: sáu trừ mười một cộng sáu trừ một bằng không, và ba cộng mười một trừ tám trừ sáu bằng không. Cả hai đúng." }
        ]}
      ]},

      /* ================= ĐỔI QUA LẠI ================= */
      { sec: "Đổi qua lại giữa các dạng", title: "Phần quan trọng nhất của dạng", scenes: [
        { title: "Tham số, chính tắc, giao hai mặt phẳng", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $M_0(2,0,-1)$, $\vec v=(1,11,3)$: viết dạng tham số, chính tắc, rồi viết lại thành giao hai mặt phẳng.</div>`,
            say: "Bây giờ là phần đổi dạng. Em hãy dừng video và thử làm trước. Lấy điểm hai, không, trừ một và chỉ phương một, mười một, ba. Viết phương trình tham số, rồi phương trình chính tắc, rồi đổi ngược lại thành giao của hai mặt phẳng.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Tham số</b> $=$ điểm $+\,t\cdot$ chỉ phương:</span></div>$$\begin{cases}x=2+t\\y=11t\\z=-1+3t\end{cases}$$`,
            say: "Đổi sang tham số, chỉ việc ráp: tọa độ điểm là phần không có t, chỉ phương là hệ số của t. Được x bằng hai cộng t, y bằng mười một t, z bằng trừ một cộng ba t." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Chính tắc</b>: rút $t$ ở cả ba rồi cho bằng nhau.</span></div>$$\frac{x-2}{1}=\frac{y}{11}=\frac{z+1}{3}$$`,
            say: "Đổi sang chính tắc: rút t từ từng phương trình. t bằng x trừ hai, t bằng y chia mười một, t bằng z cộng một chia ba. Cho ba biểu thức bằng nhau là được phương trình chính tắc. Tử số chứa điểm, mẫu số chứa chỉ phương." },
          { html: R`<div class="step"><b class="n">3</b><span><b>Giao hai mặt</b>: tách đẳng thức kép thành hai đẳng thức.</span></div>$$11x-y-22=0$$$$3x-z-7=0$$`,
            say: "Đổi sang giao hai mặt phẳng: tách đẳng thức kép thành hai đẳng thức. Từ x trừ hai bằng y chia mười một, nhân chéo được mười một x trừ y trừ hai mươi hai bằng không. Từ x trừ hai bằng z cộng một chia ba, được ba x trừ z trừ bảy bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Cặp mặt khác, cùng đường</span>Đặt $Q_1=11x-y-22$, $Q_2=3x-z-7$:<br>$Q_1-3Q_2=2x-y+3z-1$<br>$4Q_2-Q_1=x+y-4z-6$</div><div class="callout">Cặp mặt phẳng biểu diễn một đường thẳng <b>không duy nhất</b>.</div>`,
            say: "Em thấy cặp mặt phẳng này khác cặp trong đề, nhưng vẫn là cùng một đường. Lý do: lấy Q một trừ ba lần Q hai ra đúng phương trình thứ nhất của đề; lấy bốn lần Q hai trừ Q một ra đúng phương trình thứ hai. Một đường thẳng nằm trong vô số mặt phẳng, chọn hai mặt nào trong số đó cũng được." },
          { html: R`<div class="box warn"><span class="lbl">Khi $\vec v$ có thành phần $0$</span>Qua $(1,2,3)$, $\vec v=(1,0,2)$: <b>không chia cho 0</b>.</div>$$\frac{x-1}{1}=\frac{z-3}{2}$$$$y=2$$`,
            say: "Một trường hợp phải nhớ: chỉ phương có thành phần bằng không. Ví dụ đường qua một, hai, ba với chỉ phương một, không, hai. Không được viết chia cho không. Ta viết x trừ một chia một bằng z trừ ba chia hai, và kèm riêng phương trình y bằng hai." },
          { html: R`<div class="box def"><span class="lbl">Cho hai điểm</span>Qua $A(1,0,2)$, $B(3,1,1)$: $\vec v=\overrightarrow{AB}=(2,1,-1)$</div>$$\begin{cases}x=1+2t\\y=t\\z=2-t\end{cases}$$`,
            say: "Kiểu đề cho hai điểm: lấy vector nối hai điểm làm chỉ phương. Ví dụ A là một, không, hai và B là ba, một, một thì chỉ phương là hai, một, trừ một. Viết tham số qua A: x bằng một cộng hai t, y bằng t, z bằng hai trừ t. Thay t bằng một phải ra đúng điểm B." }
        ]},
        { title: "Dạng x = αz + β, y = γz + δ", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dạng hay gặp trong bài tập</span></div>$$\begin{cases}x=\alpha z+\beta\\y=\gamma z+\delta\end{cases}$$<div class="callout">Đặt $z=t$ ⇒ $\vec v=(\alpha,\gamma,1)$, điểm $(\beta,\delta,0)$.</div>`,
            say: "Dạng thứ tư, rất hay gặp trong giáo trình: x bằng alpha z cộng beta và y bằng gamma z cộng delta. Đặt z bằng t thì x bằng beta cộng alpha t, y bằng delta cộng gamma t, z bằng không cộng một t. Vậy đọc ngay chỉ phương là alpha, gamma, một và điểm beta, delta, không, không phải tính gì." },
          { html: R`<div class="box ex"><span class="lbl">Minh họa</span>$x=2z+1$, $y=3z-2$<br>⇒ $\vec v=(2,3,1)$, $M(1,-2,0)$</div><div class="callout">Cách 2 của ví dụ chính là dạng này: $x=\frac13z+\frac73$, $y=\frac{11}3z+\frac{11}3$.</div>`,
            say: "Minh họa: x bằng hai z cộng một, y bằng ba z trừ hai thì chỉ phương là hai, ba, một và điểm là một, trừ hai, không. Để ý rằng kết quả cách hai của ví dụ cũng chính là dạng này: x bằng một phần ba z cộng bảy phần ba, y bằng mười một phần ba z cộng mười một phần ba. Đọc hệ số của z là có ngay chỉ phương." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. $\vec n_1\times\vec n_2$</td><td>I</td><td>3 phút</td><td>cần chỉ phương</td></tr><tr><td>2. Ẩn tự do</td><td>II</td><td>3 phút</td><td>cần dạng tham số</td></tr><tr><td>3. Hai điểm</td><td>I</td><td>3 phút</td><td>quên tích hữu hướng</td></tr></table>`,
            say: "Chọn cách nào? Ba cách đều tốn khoảng ba phút. Khác nhau ở thứ đề cần. Nếu chỉ cần chỉ phương, ví dụ để tính góc hay xét song song, dùng cách một. Nếu cần viết hẳn phương trình tham số, dùng cách hai. Nếu quên tích hữu hướng, dùng cách ba." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>• <b>điểm + chỉ phương</b> hoặc <b>2 điểm</b> ⇒ viết tham số ngay.<br>• <b>giao 2 mặt</b> ⇒ Cách 1 (cần $\vec v$) hoặc Cách 2 (cần tham số).<br>• $x=\alpha z+\beta$, $y=\gamma z+\delta$ ⇒ đọc ngay $\vec v=(\alpha,\gamma,1)$.</div>`,
            say: "Kết luận cho ví dụ này: cách một. Quy tắc chung cho cả dạng. Đề cho điểm và chỉ phương, hoặc cho hai điểm, thì viết tham số ngay. Đề cho giao hai mặt phẳng thì dùng tích hữu hướng khi cần chỉ phương, giải hệ khi cần dạng tham số. Đề cho dạng x theo z, y theo z thì đọc thẳng chỉ phương và điểm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 20 giây</span>$\langle\vec v,\vec n_1\rangle=2-11+9=0$<br>$\langle\vec v,\vec n_2\rangle=1+11-12=0$<br>$M_0$: $4-0-3-1=0$, $2+0+4-6=0$ ✔</div><div class="callout">Chọn giá trị ẩn tự do để ra số nguyên: $z=-1$ hoặc $z=2$.</div>`,
            say: "Mẹo thử lại hai mươi giây. Chỉ phương phải vuông góc với cả hai vector pháp: hai trừ mười một cộng chín bằng không, một cộng mười một trừ mười hai bằng không. Điểm phải thỏa cả hai phương trình. Và khi cần tìm điểm, chọn giá trị ẩn tự do để ra số nguyên: z bằng trừ một hoặc z bằng hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Đáp án <b>không duy nhất</b>: đổi điểm, nhân $\vec v$ với số khác $0$ vẫn đúng.<br>• Thành phần $\vec v$ bằng $0$: viết riêng, không chia cho $0$.<br>• Chính tắc: $x+2$ nghĩa là $x_0=-2$.</div>`,
            say: "Ba bẫy. Một: đừng nghĩ mình sai chỉ vì điểm hay chỉ phương khác đáp án mẫu; đổi điểm khác trên đường, nhân chỉ phương với số khác không đều đúng. Hai: thành phần nào của chỉ phương bằng không thì viết phương trình riêng. Ba: trong chính tắc, x cộng hai nghĩa là hoành độ điểm bằng trừ hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Mọi dạng quy về <b>điểm + chỉ phương</b>.<br>② Giao 2 mặt: $\vec v=\vec n_1\times\vec n_2$ hoặc giải hệ.<br>③ Chính tắc ⇄ giao 2 mặt: tách đẳng thức kép.<br>④ $x=\alpha z+\beta$, $y=\gamma z+\delta$ ⇒ $\vec v=(\alpha,\gamma,1)$.</div>`,
            say: "Tổng kết. Một: mọi dạng đường thẳng đều quy về một điểm và một chỉ phương. Hai: giao hai mặt phẳng thì dùng tích hữu hướng hoặc giải hệ. Ba: từ chính tắc sang giao hai mặt thì tách đẳng thức kép. Bốn: dạng x theo z, y theo z thì chỉ phương là alpha, gamma, một." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span>$M_0(2,0,-1)$, $\vec v=(1,11,3)$.</div>`,
            say: "Đáp số của ví dụ: điểm M không là hai, không, trừ một, chỉ phương là một, mười một, ba. Em muốn luyện thêm thì làm bài hai, bài ba, bài tám và hai bài bổ sung ba và tám. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
