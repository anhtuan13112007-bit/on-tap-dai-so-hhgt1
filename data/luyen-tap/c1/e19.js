/* Video giải bài — Chương 1, e19: Bài 19 — Giáo trình (đường cắt D1, D2 dưới cùng một góc) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e19"] = {
    id: "g-e19", title: "Bài 19 — Các đường thẳng cắt hai đường D1, D2 dưới cùng một góc", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 19 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $a,m\in\mathbb R_+$ và hai đường thẳng:$$D_1:\begin{cases}y=mx\\z=a\end{cases}$$$$D_2:\begin{cases}y=-mx\\z=-a\end{cases}$$ Xác định các đường thẳng cắt $D_1$, $D_2$ dưới <b>cùng một góc</b>.</div>`,
            say: "Chào em. Đây là video bài mười chín, chương một. Cho a và m là hai số thực dương. Đường D một gồm hai phương trình: y bằng m x, và z bằng a. Đường D hai gồm: y bằng trừ m x, và z bằng trừ a. Hãy xác định các đường thẳng cắt D một, cắt D hai, dưới cùng một góc. Nghĩa là góc tạo bởi đường đó với D một bằng góc tạo bởi nó với D hai." },
          { html: R`<div class="chips"><span class="chip c1">$D_1$ ở độ cao $z=a>0$</span><span class="chip c2">$D_2$ ở độ cao $z=-a<0$</span><span class="chip c3">$a,m>0$ (tham số)</span></div><div class="callout">Đáp số sẽ <b>phụ thuộc</b> $a,m$ và thường là <b>một họ</b> đường (có tham số), không phải một đường.</div>`,
            say: "Thầy gạch chân mấy điều. Hai đường D một và D hai nằm ở hai độ cao khác nhau, a dương và trừ a. Hai tham số a và m đều dương, và ta không được chia trường hợp thừa. Đề hỏi cùng một góc, một điều kiện về góc, và có tham số, nên đáp số sẽ là các họ đường phụ thuộc a và m, chứ không chỉ một đường cụ thể." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 — điều kiện về góc", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 14</span><span class="chip c2">cắt $D_1$, $D_2$</span><span class="chip c3">điều kiện góc bằng nhau</span></div><div class="callout">Điều kiện về <b>góc</b> ⇒ dùng công thức $\cos$ (Ch. I §3.5, §4.3 Bài toán 3):$$\cos=\frac{|\langle\vec w,\vec v\rangle|}{\|\vec w\|\,\|\vec v\|}$$</div>`,
            say: "Nhận diện. Đây là dạng mười bốn: đường cắt các đường cho trước, và điều kiện thêm là góc. Với điều kiện về góc, công cụ là công thức cô sin của góc giữa hai đường: giá trị tuyệt đối tích vô hướng hai chỉ phương, chia tích hai độ dài. Giá trị tuyệt đối vì góc giữa hai đường thẳng không phân biệt chiều của vectơ. Hãy nhớ hai chữ giá trị tuyệt đối, vì bài này nằm ở đó." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: bình phương hai tích vô hướng — Ch. I §3.5</span><span class="chip c2">Cách 2: $\vec w\perp\vec v_1\mp\vec v_2$</span><span class="chip c3">Cách 3: đối xứng</span></div>`,
            say: "Bài này có ba cách. Cách một: tham số hóa hai giao điểm, bình phương hai tích vô hướng rồi dùng hằng đẳng thức hiệu hai bình phương. Cách hai: thay giá trị tuyệt đối bằng dấu cộng hoặc trừ, rồi dùng tính chất tuyến tính của tích vô hướng, thành w vuông góc với v một trừ v hai, hoặc w vuông góc với v một cộng v hai. Đây là cách tối ưu. Cách ba: nhìn tính đối xứng để đoán đáp số." },
          { html: R`<div class="box warn"><span class="lbl">Mục tiêu video</span>Hiểu vì sao <b>$\|\vec v_1\|=\|\vec v_2\|$</b> làm bài đơn giản đi, và vì sao đáp số là <b>hai họ</b> đường chứ không phải một.</div>`,
            say: "Mục tiêu của video. Thứ nhất, em hiểu vì sao hai vectơ chỉ phương có cùng độ dài thì bài toán góc bằng nhau trở nên rất đơn giản. Thứ hai, em hiểu vì sao đáp số là hai họ đường chứ không phải một, và không mất họ nào khi bỏ giá trị tuyệt đối. Em hãy dừng video đúng chỗ thầy nhắc, tự làm trước rồi mới đối chiếu với thầy." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Góc, tuyến tính của tích vô hướng, hiệu hai bình phương, đối xứng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5, §4.3 Bài toán 3 — góc giữa hai đường</span>Hai đường có chỉ phương $\vec u$, $\vec v$:$$\cos\varphi=\frac{|\langle\vec u,\vec v\rangle|}{\|\vec u\|\,\|\vec v\|}$$</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục ba chấm năm và bốn chấm ba, bài toán ba. Góc giữa hai đường thẳng có chỉ phương u và v có cô sin bằng giá trị tuyệt đối tích vô hướng của u và v, chia tích hai độ dài. Có giá trị tuyệt đối vì đường thẳng không có hướng cố định. Dùng công thức này cho hai cặp, Delta với D một, và Delta với D hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — tuyến tính của tích vô hướng</span>$$\langle\vec w,\vec v_1\rangle\mp\langle\vec w,\vec v_2\rangle=\langle\vec w,\ \vec v_1\mp\vec v_2\rangle$$Và $\langle\vec w,\vec x\rangle=0\iff\vec w\perp\vec x$.</div>`,
            say: "Lý thuyết thứ hai, chương một, mục ba chấm năm: tính chất tuyến tính của tích vô hướng. Tích vô hướng của w với v một, cộng hoặc trừ tích vô hướng của w với v hai, bằng tích vô hướng của w với v một cộng hoặc trừ v hai. Và tích vô hướng bằng không nghĩa là hai vectơ vuông góc. Hai tính chất này là toàn bộ cách hai." },
          { html: R`<div class="box thm"><span class="lbl">Lớp 8–10 — giá trị tuyệt đối và hiệu hai bình phương</span>$|X|=|Y|\iff X^2=Y^2\iff(X-Y)(X+Y)=0$ $\iff X=Y$ hoặc $X=-Y$.</div>`,
            say: "Lý thuyết thứ ba, kiến thức từ lớp tám đến lớp mười, cho cách một. Hai số có giá trị tuyệt đối bằng nhau khi và chỉ khi bình phương bằng nhau. Chuyển vế: X bình trừ Y bình bằng không, rồi dùng hằng đẳng thức hiệu hai bình phương, thành tích X trừ Y nhân X cộng Y bằng không. Vậy X bằng Y hoặc X bằng trừ Y. Cả hai trường hợp đều phải xét." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §2.2 — phép quay $180^\circ$ quanh trục tọa độ (cho Cách 3)</span>Quanh $Ox$: $(x,y,z)\mapsto(x,-y,-z)$. Quanh $Oy$: $(x,y,z)\mapsto(-x,y,-z)$. Phép quay <b>giữ góc</b> giữa hai đường thẳng.</div>`,
            say: "Lý thuyết thứ tư, cho cách ba, dùng tọa độ ở mục hai chấm hai. Quay một trăm tám mươi độ quanh trục O x biến x, y, z thành x, trừ y, trừ z. Quay quanh trục O y biến x, y, z thành trừ x, y, trừ z. Một phép quay giữ nguyên góc giữa hai đường thẳng bất kỳ. Đây là cơ sở cho nhận xét đối xứng ở cách ba." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tham số P1, P2; bình phương hai tích vô hướng", title: "Quy trình tổng quát (≈ 8 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Gọi $P_1\in D_1$, $P_2\in D_2$, $\vec w=\overrightarrow{P_1P_2}$. Cho hai giá trị tuyệt đối $|\langle\vec w,\vec v_i\rangle|$ ($i=1,2$) bằng nhau, bình phương, phân tích thành tích.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: tìm chỉ phương v một, v hai của hai đường và kiểm xem chúng có cùng độ dài không. Gọi P một thuộc D một, P hai thuộc D hai, w là vectơ P một P hai. Điều kiện cùng góc là giá trị tuyệt đối hai tích vô hướng bằng nhau. Bình phương, chuyển vế, phân tích thành tích. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$D_1$ qua $(0,0,a)$, chỉ phương $\vec v_1=(1,m,0)$.</span></div><div class="step"><b class="n">2</b><span>$D_2$ qua $(0,0,-a)$, chỉ phương $\vec v_2=(1,-m,0)$.</span></div>$$\|\vec v_1\|=\|\vec v_2\|=\sqrt{1+m^2}$$`,
            say: "Bước một. Đường D một có y bằng m x và z bằng a, chọn x bằng một thì y bằng m, nên chỉ phương v một là một, m, không, và đường đi qua không, không, a. Bước hai. Đường D hai chỉ phương v hai là một, trừ m, không, đi qua không, không, trừ a. Hai vectơ có cùng độ dài, bằng căn của một cộng m bình. Ta ghi nhớ điều này, nó rất quan trọng." },
          { html: R`<div class="step"><b class="n">3</b><span>$P_1\in D_1$: $x=s$ ⇒ $P_1(s,\ ms,\ a)$.</span></div><div class="step"><b class="n">4</b><span>$P_2\in D_2$: $x=t$ ⇒ $P_2(t,\ -mt,\ -a)$.</span></div><div class="callout">$P_1\neq P_2$ vì $a\neq-a$ (do $a>0$) ⇒ $\vec w\neq\vec O$.</div>`,
            say: "Bước ba. Điểm P một thuộc D một: chọn x bằng s thì y bằng m s, z bằng a. Bước bốn. Điểm P hai thuộc D hai: chọn x bằng t thì y bằng trừ m t, z bằng trừ a. Hai điểm này luôn khác nhau vì độ cao a và trừ a khác nhau, do a dương. Nên vectơ w khác vectơ không và xác định đúng đường thẳng Delta qua P một và P hai." },
          { html: R`<div class="step"><b class="n">5</b><span>$\vec w=\overrightarrow{P_1P_2}=P_2-P_1$:</span></div>$$\vec w=(t-s,\ \ -mt-ms,\ \ -2a)$$$$\vec w=\big(t-s,\ \ -m(t+s),\ \ -2a\big)$$`,
            say: "Bước năm. Vectơ w bằng P hai trừ P một. Thành phần x: t trừ s. Thành phần y: trừ m t trừ m s, đặt trừ m ra ngoài, là trừ m nhân t cộng s. Thành phần z: trừ a trừ a, bằng trừ hai a. Vậy w bằng t trừ s, trừ m nhân t cộng s, trừ hai a. Đây là chỉ phương của Delta." },
          { html: R`<div class="step"><b class="n">6</b><span>Cùng góc, vì $\|\vec v_1\|=\|\vec v_2\|$ nên chỉ cần:</span></div>$$|\langle\vec w,\vec v_1\rangle|=|\langle\vec w,\vec v_2\rangle|$$<div class="callout">Hai cô sin có <b>cùng mẫu</b> $\|\vec w\|\sqrt{1+m^2}$ ⇒ so tử là đủ.</div>`,
            say: "Bước sáu. Điều kiện Delta tạo cùng một góc với D một và D hai: hai cô sin bằng nhau. Mỗi cô sin có mẫu là độ dài w nhân độ dài chỉ phương. Vì hai chỉ phương cùng độ dài, hai mẫu bằng nhau, nên hai cô sin bằng nhau khi và chỉ khi hai tử bằng nhau, tức giá trị tuyệt đối hai tích vô hướng bằng nhau. Nhờ vậy ta không cần tính căn." },
          { html: R`<div class="step"><b class="n">7</b><span>$X=\langle\vec w,\vec v_1\rangle$, nhân từng thành phần:</span></div>$$X=(t-s)\cdot1-m(t+s)\cdot m+0$$$$X=(t-s)-m^2(t+s)$$`,
            say: "Bước bảy. Đặt X là tích vô hướng của w với v một. Nhân từng thành phần: t trừ s nhân một, cộng trừ m nhân t cộng s, nhân m, cộng không. Ta được t trừ s, trừ m bình nhân t cộng s. Vậy X bằng t trừ s trừ m bình nhân t cộng s. Thành phần z của v một bằng không, nên hạng tử z không xuất hiện." },
          { html: R`<div class="step"><b class="n">8</b><span>$Y=\langle\vec w,\vec v_2\rangle$, nhân từng thành phần:</span></div>$$Y=(t-s)\cdot1-m(t+s)\cdot(-m)+0$$$$Y=(t-s)+m^2(t+s)$$`,
            say: "Bước tám. Đặt Y là tích vô hướng của w với v hai. Nhân từng thành phần: t trừ s nhân một, cộng trừ m nhân t cộng s, nhân trừ m, cộng không. Hai dấu trừ nhân nhau ra dấu cộng. Ta được t trừ s, cộng m bình nhân t cộng s. Vậy Y bằng t trừ s cộng m bình nhân t cộng s. So với X, chỉ khác dấu của hạng tử m bình." },
          { html: R`<div class="step"><b class="n">9</b><span>$|X|=|Y|\iff X^2-Y^2=0\iff(X-Y)(X+Y)=0$.</span></div>$$X-Y=-2m^2(t+s)$$$$X+Y=2(t-s)$$`,
            say: "Bước chín. Giá trị tuyệt đối bằng nhau tương đương X bình trừ Y bình bằng không, tức X trừ Y nhân X cộng Y bằng không. Tính X trừ Y: hai hạng tử t trừ s triệt tiêu, còn trừ m bình nhân t cộng s, trừ m bình nhân t cộng s, bằng trừ hai m bình nhân t cộng s. Tính X cộng Y: hai hạng tử m bình triệt tiêu, còn hai nhân t trừ s." },
          { html: R`<div class="step"><b class="n">10</b><span>$(X-Y)(X+Y)=-4m^2(t+s)(t-s)=0$, mà $m>0$:</span></div><div class="chips"><span class="chip c1">$t=-s$</span><span class="chip c2">$t=s$</span></div>`,
            say: "Bước mười. Tích bằng trừ bốn m bình nhân t cộng s nhân t trừ s, bằng không. Vì m dương nên m bình khác không, ta giản ước được. Còn t cộng s bằng không, tức t bằng trừ s; hoặc t trừ s bằng không, tức t bằng s. Hai trường hợp. Ta nhận cả hai: một trường hợp ứng với X bằng Y, trường hợp kia ứng với X bằng trừ Y." },
          { html: R`<div class="step"><b class="n">11</b><span>$t=s$: $P_1(s,ms,a)$, $P_2(s,-ms,-a)$, $\vec w\parallel(0,ms,a)$.</span></div><div class="step"><b class="n">12</b><span>$x=s$ không đổi, $\Delta$ qua trung điểm $(s,0,0)$:</span></div>$$\Delta_s:\ \begin{cases}x=s\\ay-msz=0\end{cases}$$`,
            say: "Bước mười một. Trường hợp t bằng s. P một là s, m s, a. P hai là s, trừ m s, trừ a. Vectơ w bằng không, trừ hai m s, trừ hai a, cùng phương với không, m s, a. Bước mười hai: x không đổi, bằng s, nên Delta nằm trong mặt x bằng s. Trung điểm của P một P hai là s, không, không. Trong mặt này, đường qua gốc có chỉ phương m s, a nên có phương trình a y trừ m s z bằng không." },
          { html: R`<div class="step"><b class="n">13</b><span>$t=-s$: $P_1(s,ms,a)$, $P_2(-s,ms,-a)$, $\vec w\parallel(s,0,a)$.</span></div><div class="step"><b class="n">14</b><span>$y=ms$ không đổi, $\Delta$ qua trung điểm $(0,ms,0)$:</span></div>$$\Delta'_s:\ \begin{cases}y=ms\\ax-sz=0\end{cases}$$`,
            say: "Bước mười ba. Trường hợp t bằng trừ s. P một là s, m s, a. P hai là trừ s, trừ m nhân trừ s, trừ a, tức trừ s, m s, trừ a. Vectơ w bằng trừ hai s, không, trừ hai a, cùng phương với s, không, a. Bước mười bốn: y không đổi bằng m s, nên Delta nằm trong mặt y bằng m s. Trung điểm là không, m s, không. Đường qua điểm đó có chỉ phương s, a trong mặt x z: a x trừ s z bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>Hai <b>họ</b> đường ($s\in\mathbb R$):$$\begin{cases}x=s\\ay-msz=0\end{cases}$$$$\begin{cases}y=ms\\ax-sz=0\end{cases}$$ $s=0$ cho trục $Oz$ — thuộc cả hai họ.</div>`,
            say: "Kết luận cách một. Có hai họ đường thẳng, s là số thực tùy ý. Họ thứ nhất: x bằng s và a y trừ m s z bằng không. Họ thứ hai: y bằng m s và a x trừ s z bằng không. Với s bằng không, cả hai họ cho cùng trục O z, vì khi đó x bằng không, y bằng không. Cách một đầy đủ nhưng phải bình phương, khai triển và phân tích; tốn khoảng tám phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — w ⊥ (v1 − v2) hoặc w ⊥ (v1 + v2)", title: "Cách tối ưu: hai dòng là xong (≈ 4 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cùng góc $\iff X=\pm Y$, với $X=\langle\vec w,\vec v_1\rangle$, $Y=\langle\vec w,\vec v_2\rangle$. Đưa về $\vec w\perp\vec v_1\mp\vec v_2$; tính hai vector này rồi nhận xét.</div>`,
            say: "Cách hai, cách tối ưu. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: không bình phương gì cả. Giá trị tuyệt đối bằng nhau nghĩa là hai tích vô hướng bằng nhau hoặc đối nhau. Dùng tính tuyến tính, chuyển thành w vuông góc với v một trừ v hai, hoặc w vuông góc với v một cộng v hai. Tính hai vectơ v một trừ v hai và v một cộng v hai, rồi nhận xét. Xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$|X|=|Y|\iff X=Y$ hoặc $X=-Y$, với $X=\langle\vec w,\vec v_1\rangle$, $Y=\langle\vec w,\vec v_2\rangle$.</span></div><div class="step"><b class="n">2</b><span>$X=Y$, tức:</span></div>$$\langle\vec w,\vec v_1-\vec v_2\rangle=0$$<div class="step"><b class="n">3</b><span>$X=-Y$, tức:</span></div>$$\langle\vec w,\vec v_1+\vec v_2\rangle=0$$`,
            say: "Bước một. Điều kiện giá trị tuyệt đối X bằng giá trị tuyệt đối Y, với X và Y là hai tích vô hướng, tương đương X bằng Y hoặc X bằng trừ Y. Bước hai: X bằng Y, chuyển vế, X trừ Y bằng không, tức tích vô hướng của w với v một trừ v hai bằng không. Bước ba: X bằng trừ Y, tức X cộng Y bằng không, tức tích vô hướng của w với v một cộng v hai bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$\vec v_1-\vec v_2=(1-1,\ m-(-m),\ 0)$:</span></div>$$\vec v_1-\vec v_2=(0,\ 2m,\ 0)$$<div class="step"><b class="n">5</b><span>$\vec v_1+\vec v_2=(1+1,\ m+(-m),\ 0)$:</span></div>$$\vec v_1+\vec v_2=(2,\ 0,\ 0)$$`,
            say: "Bước bốn. Tính v một trừ v hai: thành phần x một trừ một bằng không, thành phần y m trừ trừ m, bằng hai m, thành phần z không. Vậy là không, hai m, không, cùng phương với trục O y. Bước năm. Tính v một cộng v hai: thành phần x một cộng một bằng hai, y là m cộng trừ m bằng không, z không. Vậy là hai, không, không, cùng phương với trục O x. Hai vectơ rất đẹp." },
          { html: R`<div class="callout">$\vec v_1-\vec v_2\parallel Oy$ và $\vec v_1+\vec v_2\parallel Ox$: <b>chính là hai phân giác</b> của hai chỉ phương, vì $\|\vec v_1\|=\|\vec v_2\|$ (hình thoi).</div>`,
            say: "Nhận xét hình học. Hai vectơ v một và v hai có cùng độ dài, nên hai vectơ này là hai cạnh của một hình thoi. Tổng v một cộng v hai và hiệu v một trừ v hai là hai đường chéo của hình thoi, hai đường chéo ấy chính là hai phân giác của góc giữa v một và v hai. Hai đường chéo của hình thoi vuông góc nhau, ở đây là trục O x và trục O y. Đấy là lý do bài có hai họ." },
          { html: R`<div class="step"><b class="n">6</b><span>Chỉ thành phần $y$ của $\vec w$ còn lại:</span></div>$$2m\cdot\big(-m(t+s)\big)=-2m^2(t+s)=0$$<div class="step"><b class="n">7</b><span>$m>0$ ⇒ $t=-s$ ($\vec w\perp Oy$, tức $\vec w$ nằm trong mặt $xOz$).</span></div>`,
            say: "Bước sáu. Tích vô hướng của w với không, hai m, không chỉ còn thành phần y: hai m nhân trừ m nhân t cộng s, bằng trừ hai m bình nhân t cộng s. Cho bằng không. Bước bảy: m dương nên m bình khác không, suy ra t cộng s bằng không, t bằng trừ s. Ý nghĩa: w vuông góc với trục O y, tức w nằm trong mặt phẳng x O z, y không đổi." },
          { html: R`<div class="step"><b class="n">8</b><span>$\langle\vec w,(2,0,0)\rangle=2(t-s)=0$</span></div><div class="step"><b class="n">9</b><span>$\Rightarrow t=s$ ($\vec w\perp Ox$, tức $x$ không đổi).</span></div>`,
            say: "Bước tám. Tích vô hướng của w với hai, không, không chỉ còn thành phần x: hai nhân t trừ s, cho bằng không. Bước chín: suy ra t bằng s. Ý nghĩa: w vuông góc với trục O x, tức thành phần x của w bằng không, nên x không đổi trên Delta. Hai điều kiện t bằng trừ s và t bằng s, đúng như cách một, mà chỉ mất hai dòng. Không cần khai triển bình phương." },
          { html: R`<div class="step"><b class="n">10</b><span>$t=s$: $x=s$ không đổi, $P_1(s,ms,a)$, $P_2(s,-ms,-a)$.</span></div>$$\Delta_s:\ \begin{cases}x=s\\ay-msz=0\end{cases}$$<div class="step"><b class="n">11</b><span>$t=-s$: $y=ms$ không đổi, $P_1(s,ms,a)$, $P_2(-s,ms,-a)$.</span></div>$$\Delta'_s:\ \begin{cases}y=ms\\ax-sz=0\end{cases}$$`,
            say: "Bước mười. Với t bằng s: x không đổi bằng s, hai điểm là s, m s, a và s, trừ m s, trừ a. Đường qua hai điểm đó là x bằng s và a y trừ m s z bằng không. Thử: điểm thứ nhất a nhân m s trừ m s nhân a bằng không. Bước mười một. Với t bằng trừ s: y không đổi bằng m s, hai điểm là s, m s, a và trừ s, m s, trừ a. Đường đó là y bằng m s và a x trừ s z bằng không. Cùng hai họ." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đối xứng qua Ox và qua Oy", title: "Để đoán và kiểm đáp số (≈ 2 phút)", scenes: [
        { title: "Nhìn hình", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Quay $180^\circ$ quanh $Ox$ biến $D_1$ thành đường nào? Quanh $Oy$ thì sao?</div>`,
            say: "Cách ba, nhìn đối xứng. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: quay một trăm tám mươi độ quanh trục O x, điểm x, y, z biến thành x, trừ y, trừ z. Hãy xem đường D một biến thành đường nào. Rồi làm tương tự với phép quay quanh trục O y. Từ đó đoán xem các đường Delta cần tìm có đặc điểm hình học gì. Em thử rồi bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Quanh $Ox$: $(s,ms,a)\mapsto(s,-ms,-a)\in D_2$.</span></div><div class="step"><b class="n">2</b><span>Quanh $Oy$: $(s,ms,a)\mapsto(-s,ms,-a)\in D_2$.</span></div><div class="callout">Hai phép quay đều đưa $D_1$ thành $D_2$.</div>`,
            say: "Bước một. Quay quanh trục O x: điểm s, m s, a của D một biến thành s, trừ m s, trừ a. Điểm này thuộc D hai, ứng với t bằng s. Bước hai. Quay quanh trục O y: điểm s, m s, a biến thành trừ s, m s, trừ a, cũng thuộc D hai, ứng với t bằng trừ s. Kết luận: D một và D hai đối xứng nhau qua trục O x, và cũng đối xứng qua trục O y." },
          { html: R`<div class="step"><b class="n">3</b><span>Delta qua $P$ và ảnh $R(P)$, vuông góc trục quay ⇒ $R(\Delta)=\Delta$.</span></div><div class="step"><b class="n">4</b><span>$R$ giữ góc, $R(D_1)=D_2$ ⇒ $\angle(\Delta,D_1)=\angle(\Delta,D_2)$.</span></div>`,
            say: "Bước ba. Lấy điểm P trên D một, ảnh của nó qua phép quay R là điểm R của P trên D hai. Đường Delta nối hai điểm đó cắt vuông góc trục quay tại trung điểm. Phép quay hoán đổi hai điểm, nên Delta biến thành chính nó. Bước bốn. Phép quay giữ góc và biến D một thành D hai, nên góc giữa Delta và D một bằng góc giữa Delta và D hai. Đó là chứng minh các đường này thỏa đề." },
          { html: R`<div class="box warn"><span class="lbl">Giới hạn của Cách 3</span>Đoán ra ngay đáp số: các đường nối $P\in D_1$ với ảnh của nó, <b>cắt vuông góc</b> $Ox$ hoặc $Oy$. Nhưng chứng minh <b>“không còn đường nào khác”</b> vẫn cần Cách 1 hoặc Cách 2.</div>`,
            say: "Giới hạn của cách ba. Nhờ đối xứng, ta đoán ngay đáp số: các đường nối một điểm của D một với ảnh của nó, cắt vuông góc trục O x hoặc trục O y. Phép quay chỉ chứng minh các đường đó thỏa yêu cầu, còn khẳng định không còn đường nào khác thì cần cách một hoặc cách hai. Vì vậy cách ba chỉ dùng để đoán trước và kiểm lại đáp số, không dùng làm lời giải đầy đủ." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1: bình phương</td><td>Ch. I §3.5</td><td>≈ 8 phút</td><td>Hai chuẩn khác nhau</td></tr><tr><td>2: $\vec w\perp\vec v_1\mp\vec v_2$</td><td>Ch. I §3.5</td><td>≈ 4 phút</td><td>🏆 hai chuẩn bằng nhau</td></tr><tr><td>3: đối xứng</td><td>Ch. I §2.2</td><td>≈ 2 phút</td><td>Đoán và kiểm</td></tr></table>`,
            say: "Bảng so sánh. Cách một, bình phương, khoảng tám phút, dài nhất nhưng tổng quát nhất. Cách hai, w vuông góc v một trừ hoặc cộng v hai, khoảng bốn phút, nhanh gấp đôi và ít khai triển. Cách ba, đối xứng, khoảng hai phút, nhanh nhất nhưng chỉ để đoán đáp số và kiểm lại, vì không chứng minh được tính đầy đủ. Chênh lệch giữa cách một và cách hai khá rõ." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b>: vì $\|\vec v_1\|=\|\vec v_2\|$, điều kiện “cùng góc” $\iff\vec w\perp(\vec v_1+\vec v_2)$ hoặc $\vec w\perp(\vec v_1-\vec v_2)$ — hai dòng là xong. <b>Cách 3</b> để đoán trước và kiểm đáp số.</div>`,
            say: "Cách nên chọn cho bài này là cách hai. Lý do: hai chỉ phương cùng độ dài, nên điều kiện cùng góc là w vuông góc với tổng hoặc hiệu hai chỉ phương, và tổng với hiệu ở đây đều rất đẹp, nằm theo trục O x và trục O y. Hai dòng là xong. Em có thể kết hợp thêm cách ba để đoán đáp số trước khi viết, rồi kiểm lại bằng một phép thử cụ thể." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>• Hai chuẩn <b>bằng nhau</b> ⇒ Cách 2.<br>• Hai chuẩn <b>khác nhau</b> ⇒ so $\dfrac{|X|}{\|\vec v_1\|}=\dfrac{|Y|}{\|\vec v_2\|}$ rồi bình phương (Cách 1).<br>• Hình có <b>đối xứng</b> ⇒ đoán bằng Cách 3.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: hai chỉ phương có độ dài bằng nhau thì dùng cách hai. Hai: nếu độ dài khác nhau, phải chia mỗi tích vô hướng cho độ dài chỉ phương tương ứng, rồi mới bình phương, như cách một. Ba: nếu hình có tính đối xứng thì nên đoán đáp số bằng cách ba. Em nhớ lúc đầu bao giờ cũng tính độ dài hai chỉ phương, để biết mình đang ở trường hợp nào." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Hai chỉ phương cùng chuẩn ⇒ phân giác là $\vec v_1\pm\vec v_2$. Ở đây $(2,0,0)$ và $(0,2m,0)$ ⇒ đáp số là các đường <b>vuông góc</b> trục $Ox$ hoặc $Oy$.</div>`,
            say: "Mẹo nhìn nhanh. Khi hai chỉ phương cùng độ dài, vectơ tổng và vectơ hiệu là hai phân giác của chúng. Ở bài này tổng bằng hai, không, không, hiệu bằng không, hai m, không, đều nằm trên trục tọa độ. Từ đó đọc ngay: đường Delta cần tìm phải vuông góc với trục O x hoặc vuông góc với trục O y. Chỉ cần nhìn là biết đáp số có hai họ, không cần tính." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: $a=m=s=1$</span>Họ 1: $x=1,\ y=z$ qua $(1,1,1)$, $(1,-1,-1)$; chỉ phương $(0,1,1)$. $\cos$ với $\vec v_1=(1,1,0)$: $\frac{1}{\sqrt2\sqrt2}=\frac12$; với $\vec v_2=(1,-1,0)$: $\frac{|-1|}{2}=\frac12$ ✔.</div>`,
            say: "Cách thử lại hai mươi giây: chọn a bằng m bằng s bằng một. Họ thứ nhất: x bằng một, y bằng z, đi qua một, một, một và một, trừ một, trừ một, chỉ phương không, một, một. Tích vô hướng với v một bằng một, một, không là một; chia tích hai độ dài căn hai nhân căn hai, ra một phần hai. Với v hai bằng một, trừ một, không, tích vô hướng là trừ một, giá trị tuyệt đối một, cũng ra một phần hai. Hai góc bằng nhau." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử họ 2, cũng $a=m=s=1$</span>$y=1,\ x=z$: qua $(1,1,1)$, $(-1,1,-1)$; chỉ phương $(1,0,1)$. Với $\vec v_1=(1,1,0)$: $\frac12$; với $\vec v_2=(1,-1,0)$: $\frac12$ ✔.</div>`,
            say: "Thử họ thứ hai, vẫn a, m, s bằng một. Đường y bằng một, x bằng z, đi qua một, một, một và trừ một, một, trừ một, chỉ phương một, không, một. Tích vô hướng với v một bằng một, một, không là một. Tích vô hướng với v hai bằng một, trừ một, không cũng là một. Hai độ dài như cũ căn hai nhân căn hai, bằng hai. Hai cô sin cùng bằng một phần hai. Cả hai họ đều đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Bỏ trị tuyệt đối, chỉ lấy $X=Y$ (một dấu) ⇒ <b>mất một họ</b>.<br>• Quên kiểm $\|\vec v_1\|=\|\vec v_2\|$: nếu khác thì phải chia chuẩn trước khi so.<br>• Chia hai vế cho $(t+s)$ hoặc $(t-s)$ ⇒ mất một họ.<br>• Chỉ nêu họ có $s$ cụ thể thay vì cả họ theo $s\in\mathbb R$.</div>`,
            say: "Các bẫy hay gặp. Một: bỏ giá trị tuyệt đối, chỉ lấy hai tích vô hướng bằng nhau, thì mất một họ đường. Hai: không kiểm hai chỉ phương có cùng độ dài, nếu khác thì phải chia mỗi tích vô hướng cho độ dài của nó rồi mới so. Ba: chia hai vế cho t cộng s hoặc t trừ s, làm mất họ còn lại; phải phân tích thành tích. Bốn: chỉ ghi một đường cụ thể, trong khi đáp số là cả họ với s thuộc tập số thực." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 19", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Hai họ đường ($s\in\mathbb R$):$$\begin{cases}x=s\\ay-msz=0\end{cases}$$$$\begin{cases}y=ms\\ax-sz=0\end{cases}$$ Trục $Oz$ ($s=0$) thuộc cả hai họ.</div>`,
            say: "Tóm tắt bài mười chín. Đáp số: hai họ đường thẳng với s là số thực tùy ý. Họ thứ nhất là x bằng s và a y trừ m s z bằng không. Họ thứ hai là y bằng m s và a x trừ s z bằng không. Với s bằng không, ta được trục O z, thuộc cả hai họ. Ý nghĩa hình học: các đường cắt D một và D hai, và cắt vuông góc trục O x hoặc trục O y, hai trục đối xứng của D một và D hai." },
          { html: R`<div class="callout">🎯 Đề thi: <b>tính $\|\vec v_1\|$, $\|\vec v_2\|$ trước</b> · bằng nhau ⇒ $\vec w\perp\vec v_1\pm\vec v_2$ · giữ trị tuyệt đối ⇒ <b>hai trường hợp</b> · thử lại bằng số đơn giản ($a=m=s=1$) · ghi đáp số là họ theo $s$.</div>`,
            say: "Chiến lược thi. Việc đầu tiên, tính độ dài hai chỉ phương. Nếu bằng nhau, cùng góc tương đương w vuông góc với tổng hoặc hiệu hai chỉ phương: hai trường hợp, không được bỏ giá trị tuyệt đối. Giải ra các tham số, viết phương trình họ đường theo s, rồi thử lại bằng số đơn giản a, m, s đều bằng một. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu với hai họ vừa tìm được." }
        ]}
      ]}
    ]
  };
})();
