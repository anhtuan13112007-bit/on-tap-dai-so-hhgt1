/* Video giải bài — Chương 1, e10: Bài 10 — Giáo trình (đường thẳng song song xOy cắt D, D' và Oz) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e10"] = {
    id: "g-e10", title: "Bài 10 — Đường thẳng song song mặt xOy cắt ba đường D, D' và Oz", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 10 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho hai đường thẳng $D$ và $D'$:$$D:\begin{cases}y=x+2\\z=x\end{cases}$$$$D':\begin{cases}y=2x+1\\z=2x-1\end{cases}$$ Tìm <b>tất cả</b> các đường thẳng $\Delta$ song song với $xOy$ và cắt $D$, $D'$, $Oz$.</div>`,
            say: "Chào em. Đây là video bài mười, chương một. Cho hai đường thẳng. Đường D gồm hai phương trình: y bằng x cộng hai, và z bằng x. Đường D phẩy gồm: y bằng hai x cộng một, và z bằng hai x trừ một. Yêu cầu: tìm tất cả các đường thẳng Delta song song với mặt phẳng x O y và đồng thời cắt D, cắt D phẩy, cắt trục O z." },
          { html: R`<div class="chips"><span class="chip c1">Delta ∥ mặt $xOy$</span><span class="chip c2">cắt $D$</span><span class="chip c3">cắt $D'$</span><span class="chip c4">cắt trục $Oz$</span></div><div class="callout">“<b>Tìm tất cả</b>” ⇒ đáp số có thể là <b>nhiều đường</b>. Đừng dừng ở nghiệm đầu tiên.</div>`,
            say: "Thầy gạch chân bốn điều kiện: song song với mặt x O y, cắt D, cắt D phẩy, cắt trục O z. Và hai chữ tìm tất cả. Hai chữ này báo hiệu đáp số có thể là nhiều đường chứ không chỉ một. Em nhớ: khi đề nói tìm tất cả, ta phải giải ra một phương trình có thể có nhiều nghiệm, và kiểm từng nghiệm một." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 — đường cắt các đường cho trước và thỏa thêm điều kiện", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 14</span><span class="chip c2">cắt 3 đường cho trước</span><span class="chip c3">điều kiện thêm: song song $xOy$</span></div><div class="callout">Điều kiện “<b>song song một mặt tọa độ</b>” là chìa khóa: nó cho biết $\Delta$ nằm trong một mặt cố định kiểu $z=h$.</div>`,
            say: "Nhận diện. Đây là dạng mười bốn: tìm đường thẳng cắt một số đường cho trước và thỏa thêm một điều kiện. Ở đây điều kiện thêm là song song với mặt x O y. Điều kiện song song với một mặt tọa độ là chìa khóa của bài, vì nó cho ta biết Delta nằm trong một mặt phẳng có phương trình rất đơn giản, kiểu z bằng h." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: mặt $z=h$ — Ch. I §4.1, §4.3</span><span class="chip c2">Cách 2: mặt chứa $Oz$ — Ch. I §4.2</span><span class="chip c3">Cách 3: tham số hai giao điểm</span></div>`,
            say: "Bài này giải được bằng ba cách, đều trong chương một. Cách một: cố định độ cao, cho Delta nằm trong mặt z bằng h, rồi tìm h. Cách hai: Delta cắt trục O z nên nằm trong một mặt phẳng chứa O z, có dạng y bằng k x, rồi tìm k. Cách ba: tham số hóa hai giao điểm trên D và D phẩy, đây là quy trình tổng quát dùng được cả khi không có mẹo." },
          { html: R`<div class="box warn"><span class="lbl">Mục tiêu video</span>Giải <b>thật chậm</b> Cách 1 (cách nhanh nhất), rồi làm Cách 2, Cách 3 để thấy cả ba ra <b>cùng hai đường</b> — và biết chọn cách nào khi thi.</div>`,
            say: "Mục tiêu của video: thầy giải thật chậm cách một, vì đây là cách nhanh nhất. Sau đó làm cách hai và cách ba để em thấy cả ba cách cùng ra một đáp số, hai đường thẳng. Cuối video thầy sẽ so sánh thời gian để em biết chọn cách nào khi đi thi, kèm vài mẹo thử lại đáp số trong ít giây." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Song song mặt tọa độ, thẳng hàng, mặt chứa trục", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1, §4.2 — song song với $xOy$</span>Mặt $xOy$ có phương trình $z=0$, vector pháp $\vec k=(0,0,1)$. Đường thẳng song song $xOy$ $\iff$ chỉ phương $\vec v=(p,q,r)$ có $\langle\vec v,\vec k\rangle=r=0$.</div><div class="callout">Chỉ phương $(p,q,0)$ ⇒ cao độ $z$ <b>không đổi</b> ⇒ $\Delta\subset\{z=h\}$.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục bốn chấm một và bốn chấm hai. Mặt x O y có phương trình z bằng không, vectơ pháp là vectơ k, tọa độ không, không, một. Đường thẳng song song với mặt này khi chỉ phương vuông góc với k, tức thành phần thứ ba bằng không. Chỉ phương là p, q, không thì khi đi dọc đường, độ cao z không đổi. Vậy Delta nằm trong một mặt z bằng h." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — ba điểm thẳng hàng trong mặt $z=h$</span>Hai vector $\vec a=(a_1,a_2,0)$, $\vec b=(b_1,b_2,0)$ cùng phương $\iff\vec a\times\vec b=\vec O$. Chỉ còn thành phần thứ ba:$$a_1b_2-a_2b_1=0$$</div>`,
            say: "Lý thuyết thứ hai, chương một, mục ba chấm sáu, tích hữu hướng. Hai vectơ cùng nằm trong một mặt ngang, thành phần z bằng không. Chúng cùng phương khi tích hữu hướng bằng vectơ không. Vì hai thành phần đầu của tích hữu hướng tự nhiên bằng không, chỉ còn thành phần thứ ba: a một nhân b hai trừ a hai nhân b một bằng không. Đây chính là định thức cấp hai bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 — mặt phẳng chứa trục $Oz$</span>Mặt $Ax+By+Cz+D=0$ chứa $Oz$ $\iff C=0$ và $D=0$: $Ax+By=0$. Hay: $y=kx$ hoặc $x=0$.</div>`,
            say: "Lý thuyết thứ ba, cho cách hai: mặt phẳng chứa trục O z. Mặt A x cộng B y cộng C z cộng D bằng không chứa trục O z khi điểm gốc thuộc mặt, nên D bằng không, và vectơ không, không, một song song với mặt, nên C bằng không. Còn lại A x cộng B y bằng không. Viết gọn: y bằng k x, hoặc trường hợp riêng x bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1 — điểm thuộc đường thẳng</span>$D$: $y=x+2,\ z=x$ ⇒ điểm của $D$ có dạng $A(s,\ s+2,\ s)$: chọn <b>một ẩn</b> $x=s$, hai tọa độ còn lại suy ra từ phương trình.</div>`,
            say: "Lý thuyết cuối, cho cách ba. Một đường thẳng cho bởi hai phương trình thì ta lấy một ẩn làm tham số. Với đường D, chọn x bằng s thì y bằng s cộng hai và z bằng s. Mỗi điểm của D có dạng s, s cộng hai, s. Cách viết này cho phép đưa điều kiện hình học thành phương trình theo s." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Cố định độ cao: Δ nằm trong mặt z = h", title: "Cách nhanh nhất (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $\Delta\subset\{z=h\}$. Tìm giao điểm của mặt này với $D$, $D'$, $Oz$ rồi cho ba điểm thẳng hàng.</div>`,
            say: "Cách một: cố định độ cao. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: cho Delta nằm trong mặt z bằng h. Tìm giao điểm của mặt z bằng h với D, với D phẩy và với trục O z, được ba điểm. Delta đi qua cả ba điểm nên ba điểm phải thẳng hàng. Lập phương trình theo h rồi giải. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\Delta\parallel xOy$ ⇒ chỉ phương $(p,q,0)$ ⇒ $z$ không đổi.</span></div><div class="step"><b class="n">2</b><span>Gọi $h$ là cao độ: $\Delta\subset\{z=h\}$.</span></div>`,
            say: "Bước một. Delta song song với mặt x O y, nên chỉ phương có dạng p, q, không. Thành phần z của chỉ phương bằng không nên cao độ z không đổi dọc theo đường. Bước hai: gọi h là cao độ chung đó. Vậy Delta nằm trong mặt phẳng z bằng h, với h là một số thực chưa biết. Việc của ta là tìm h." },
          { html: R`<div class="step"><b class="n">3</b><span>$D\cap\{z=h\}$: $z=x=h$, $y=x+2=h+2$.</span></div>$$P(h,\ h+2,\ h)$$`,
            say: "Bước ba. Giao của D với mặt z bằng h. Trong D có z bằng x, mà z bằng h, nên x bằng h. Rồi y bằng x cộng hai, bằng h cộng hai. Vậy giao điểm là P, tọa độ h, h cộng hai, h. Em để ý cách làm: ta chỉ việc thay z bằng h vào hệ phương trình của D." },
          { html: R`<div class="step"><b class="n">4</b><span>$D'\cap\{z=h\}$: $2x-1=h\Rightarrow x=\dfrac{h+1}{2}$.</span></div><div class="step"><b class="n">5</b><span>$y=2x+1=(h+1)+1=h+2$.</span></div>$$Q\left(\frac{h+1}{2},\ h+2,\ h\right)$$`,
            say: "Bước bốn. Giao của D phẩy với mặt z bằng h. Trong D phẩy, z bằng hai x trừ một, mà z bằng h, nên hai x bằng h cộng một, suy ra x bằng h cộng một, chia hai. Bước năm: y bằng hai x cộng một, bằng h cộng một, cộng một, tức h cộng hai. Vậy giao điểm là Q, tọa độ h cộng một chia hai, h cộng hai, h." },
          { html: R`<div class="step"><b class="n">6</b><span>$Oz\cap\{z=h\}$: $x=y=0$.</span></div>$$O_h(0,\ 0,\ h)$$<div class="callout">Ba điểm $P$, $Q$, $O_h$ cùng nằm trong mặt $z=h$ và phải <b>thẳng hàng</b>, vì $\Delta$ đi qua cả ba.</div>`,
            say: "Bước sáu. Giao của trục O z với mặt z bằng h: trên trục O z thì x bằng không, y bằng không, nên giao điểm là O h, tọa độ không, không, h. Bây giờ ta có ba điểm P, Q, O h, cùng nằm trong mặt z bằng h. Đường Delta phải đi qua cả ba, nên ba điểm này bắt buộc thẳng hàng. Đó là điều kiện duy nhất để tìm h." },
          { html: R`<div class="step"><b class="n">7</b><span>$\overrightarrow{O_hP}$ là</span></div>$$(h,\ h+2,\ 0)$$<div class="step"><b class="n">8</b><span>$\overrightarrow{O_hQ}$ là</span></div>$$\left(\dfrac{h+1}{2},\ h+2,\ 0\right)$$`,
            say: "Bước bảy và tám: lập hai vectơ từ O h. Vectơ O h P bằng P trừ O h: h, h cộng hai, không. Vectơ O h Q bằng h cộng một chia hai, h cộng hai, không. Thành phần cuối đều bằng không vì ba điểm cùng độ cao. Hai vectơ này phải cùng phương, tức tích hữu hướng của chúng bằng vectơ không." },
          { html: R`<div class="step"><b class="n">9</b><span>Chỉ còn thành phần thứ ba của tích hữu hướng:</span></div>$$h(h+2)-\frac{h+1}{2}(h+2)=0$$`,
            say: "Bước chín. Áp dụng định thức cấp hai: thành phần thứ nhất nhân thành phần thứ hai của vectơ kia, trừ thành phần thứ hai nhân thành phần thứ nhất. Ta được: h nhân h cộng hai, trừ h cộng một chia hai nhân h cộng hai, bằng không. Em nhìn thấy thừa số chung h cộng hai ở cả hai số hạng. Đây là chỗ em nên đặt thừa số chung, đừng khai triển ra." },
          { html: R`<div class="step"><b class="n">10</b><span>Đặt $(h+2)$ làm thừa số chung:</span></div>$$(h+2)\left(h-\frac{h+1}{2}\right)=0$$$$\frac{(h+2)(h-1)}{2}=0$$`,
            say: "Bước mười. Đặt h cộng hai làm thừa số chung: h cộng hai nhân, mở ngoặc, h trừ h cộng một chia hai. Trong ngoặc, h trừ h cộng một chia hai bằng hai h trừ h trừ một, tất cả chia hai, tức h trừ một chia hai. Ta được h cộng hai nhân h trừ một, tất cả chia hai, bằng không. Một phương trình tích." },
          { html: R`<div class="step"><b class="n">11</b><span>Phương trình tích: $h=-2$ hoặc $h=1$.</span></div><div class="chips"><span class="chip c1">$h=-2$</span><span class="chip c2">$h=1$</span></div>`,
            say: "Bước mười một. Tích bằng không khi một trong hai thừa số bằng không: h cộng hai bằng không, hay h bằng trừ hai; hoặc h trừ một bằng không, hay h bằng một. Có hai giá trị của h, nên sẽ có hai đường Delta. Bây giờ ta viết phương trình từng đường, bắt đầu với h bằng một." },
          { html: R`<div class="step"><b class="n">12</b><span>$h=1$: $P(1,3,1)$ và $Q=(1,3,1)$ (vì $\frac{1+1}{2}=1$, $1+2=3$).</span></div><div class="step"><b class="n">13</b><span>$P\equiv Q$ là giao điểm của $D$ và $D'$. $\Delta$ qua $O_1(0,0,1)$ và $P$: chỉ phương $(1,3,0)$.</span></div>$$\Delta_1:\ \begin{cases}y=3x\\z=1\end{cases}$$`,
            say: "Bước mười hai. Với h bằng một: P bằng một, ba, một. Q có x bằng một cộng một chia hai, bằng một; y bằng một cộng hai, bằng ba. Vậy Q cũng là một, ba, một, trùng với P. Điểm đó chính là giao điểm của D và D phẩy. Bước mười ba: Delta đi qua O một, không, không, một, và P, chỉ phương một, ba, không. Phương trình: y bằng ba x, z bằng một." },
          { html: R`<div class="step"><b class="n">14</b><span>$h=-2$: $P(-2,0,-2)$, $Q\left(-\frac12,0,-2\right)$, $O_h(0,0,-2)$.</span></div><div class="step"><b class="n">15</b><span>Cả ba có $y=0$ và $z=-2$.</span></div>$$\Delta_2:\ \begin{cases}y=0\\z=-2\end{cases}$$`,
            say: "Bước mười bốn. Với h bằng trừ hai: P có x bằng trừ hai, y bằng trừ hai cộng hai, bằng không, z bằng trừ hai. Q có x bằng trừ hai cộng một chia hai, tức trừ một phần hai, y bằng không, z bằng trừ hai. O h là không, không, trừ hai. Bước mười lăm: cả ba điểm đều có y bằng không và z bằng trừ hai, nên Delta hai là y bằng không, z bằng trừ hai." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>Có <b>hai</b> đường: $\Delta_1:\ y=3x,\ z=1$ và $\Delta_2:\ y=0,\ z=-2$.</div><div class="callout">Cách 1 gọn nhờ biến bài không gian thành bài <b>phẳng</b>: ba điểm thẳng hàng trong mặt $z=h$.</div>`,
            say: "Kết luận cách một: có hai đường thẳng, Delta một là y bằng ba x, z bằng một, và Delta hai là y bằng không, z bằng trừ hai. Cái hay của cách này là nhờ đặt z bằng h, bài toán không gian biến thành bài toán phẳng: ba điểm thẳng hàng trong một mặt. Một ẩn duy nhất, một phương trình tích, xong." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Mặt phẳng chứa Oz: y = kx", title: "Δ cắt Oz nên nằm trong mặt chứa Oz (≈ 5 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$\Delta$ cắt $Oz$, $\Delta\neq Oz$ ⇒ $\Delta$ nằm trong mặt $y=kx$ (hoặc $x=0$). Cắt mặt này với $D$, $D'$; hai giao điểm phải <b>cùng độ cao</b>.</div>`,
            say: "Cách hai: dùng mặt phẳng chứa trục O z. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: Delta cắt trục O z và khác trục O z, nên Delta và O z xác định một mặt phẳng chứa O z, có dạng y bằng k x. Cắt mặt này với D và D phẩy, được hai điểm. Vì Delta nằm ngang nên hai điểm phải có cùng độ cao. Em giải tìm k rồi bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\Delta$ cắt $Oz$ và $\Delta\neq Oz$ (vì $\Delta$ nằm ngang) ⇒ $\Delta$, $Oz$ xác định một mặt chứa $Oz$.</span></div><div class="step"><b class="n">2</b><span>Mặt đó là $y=kx$ hoặc $x=0$.</span></div>`,
            say: "Bước một. Delta nằm ngang nên không thể trùng với trục O z, vốn thẳng đứng. Hai đường cắt nhau xác định đúng một mặt phẳng, và mặt phẳng này chứa trục O z. Bước hai: mặt phẳng chứa O z có dạng y bằng k x, hoặc trường hợp riêng x bằng không, ứng với k vô cùng. Ta xét y bằng k x trước, rồi nhớ xét lại x bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Cắt $D$: $kx=x+2\Rightarrow x=\dfrac{2}{k-1}$, $z=x$.</span></div>$$z_D=\frac{2}{k-1}$$`,
            say: "Bước ba. Mặt y bằng k x cắt D: trong D có y bằng x cộng hai. Thay vào: k x bằng x cộng hai, suy ra k trừ một nhân x bằng hai, nên x bằng hai chia k trừ một. Cao độ của điểm này bằng x, vì trong D có z bằng x. Vậy cao độ giao điểm với D là hai chia k trừ một." },
          { html: R`<div class="step"><b class="n">4</b><span>Cắt $D'$: $kx=2x+1\Rightarrow x=\dfrac{1}{k-2}$.</span></div><div class="step"><b class="n">5</b><span>$z=2x-1=\dfrac{2}{k-2}-1$</span></div>$$z_{D'}=\frac{4-k}{k-2}$$`,
            say: "Bước bốn. Mặt y bằng k x cắt D phẩy: y bằng hai x cộng một, nên k x bằng hai x cộng một, suy ra x bằng một chia k trừ hai. Bước năm: cao độ z bằng hai x trừ một, bằng hai chia k trừ hai, trừ một. Quy đồng: hai trừ k trừ hai, chia k trừ hai, tức bốn trừ k, chia k trừ hai. Đó là cao độ giao điểm với D phẩy." },
          { html: R`<div class="step"><b class="n">6</b><span>$\Delta$ nằm ngang ⇒ hai cao độ bằng nhau:</span></div>$$\frac{2}{k-1}=\frac{4-k}{k-2}$$$$2(k-2)=(4-k)(k-1)$$`,
            say: "Bước sáu. Delta nằm ngang nên hai giao điểm cùng độ cao: hai chia k trừ một bằng bốn trừ k chia k trừ hai. Nhân chéo: hai nhân k trừ hai bằng bốn trừ k nhân k trừ một. Em chú ý điều kiện để các phân số có nghĩa: k khác một và k khác hai. Tại hai giá trị này, mặt y bằng k x song song với D hoặc D phẩy, nên không cắt được." },
          { html: R`<div class="step"><b class="n">7</b><span>Vế trái: $2k-4$. Vế phải: $(4-k)(k-1)=-k^2+5k-4$.</span></div>$$k^2-3k=0\iff k(k-3)=0$$`,
            say: "Bước bảy. Khai triển. Vế trái: hai k trừ bốn. Vế phải: bốn k trừ bốn, trừ k bình, cộng k, tức trừ k bình cộng năm k trừ bốn. Chuyển vế: k bình trừ ba k bằng không, hay k nhân k trừ ba bằng không. Vậy k bằng không hoặc k bằng ba. Cả hai đều khác một và khác hai, nên nhận được." },
          { html: R`<div class="step"><b class="n">8</b><span>$k=0$: $z=\dfrac{2}{0-1}=-2$, mặt $y=0$.</span></div><div class="step"><b class="n">9</b><span>$k=3$: $z=\dfrac{2}{3-1}=1$, mặt $y=3x$.</span></div>$$\{y=0,\ z=-2\}$$$$\{y=3x,\ z=1\}$$`,
            say: "Bước tám. Với k bằng không: cao độ bằng hai chia không trừ một, bằng trừ hai. Delta nằm trong mặt y bằng không và ở độ cao trừ hai: y bằng không, z bằng trừ hai. Bước chín. Với k bằng ba: cao độ bằng hai chia ba trừ một, bằng một. Delta nằm trong mặt y bằng ba x, ở độ cao một: y bằng ba x, z bằng một. Trùng khít với hai đường của cách một." },
          { html: R`<div class="step"><b class="n">10</b><span>Mặt $x=0$: cắt $D$ tại $(0,2,0)$, cắt $D'$ tại $(0,1,-1)$.</span></div><div class="step"><b class="n">11</b><span>Cao độ $0\neq-1$ ⇒ $\Delta$ không nằm ngang ⇒ <b>loại</b>.</span></div>`,
            say: "Bước mười và mười một: đừng quên trường hợp riêng x bằng không. Mặt x bằng không cắt D tại không, hai, không, vì z bằng x bằng không; cắt D phẩy tại không, một, trừ một, vì z bằng hai nhân không trừ một. Hai điểm có độ cao không và trừ một, khác nhau, nên đường nối chúng không nằm ngang. Loại mặt này. Cách hai cho cùng đáp số, hai đường." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tham số hóa hai giao điểm", title: "Quy trình tổng quát của dạng 14 (≈ 6 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$A(s,s+2,s)\in D$, $B(t,2t+1,2t-1)\in D'$. Viết hai điều kiện: $AB$ <b>nằm ngang</b> và $AB$ <b>cắt $Oz$</b>.</div>`,
            say: "Cách ba: tham số hóa hai giao điểm. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: gọi A thuộc D có tọa độ s, s cộng hai, s, và B thuộc D phẩy có tọa độ t, hai t cộng một, hai t trừ một. Đường Delta là đường A B. Viết hai điều kiện: A B nằm ngang, và A B cắt trục O z. Rồi giải hệ theo hai ẩn s, t. Đây là cách dùng được ngay cả khi không có mẹo.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$A\in D$: $x=s\Rightarrow A(s,\ s+2,\ s)$.</span></div><div class="step"><b class="n">2</b><span>$B\in D'$: $x=t\Rightarrow B(t,\ 2t+1,\ 2t-1)$.</span></div>`,
            say: "Bước một. Điểm A thuộc D: chọn x bằng s thì y bằng s cộng hai và z bằng s. Bước hai: điểm B thuộc D phẩy: chọn x bằng t thì y bằng hai t cộng một và z bằng hai t trừ một. Delta cắt D và D phẩy nên Delta đi qua một điểm A của D và một điểm B của D phẩy. Hai ẩn của bài là s và t." },
          { html: R`<div class="step"><b class="n">3</b><span>$\Delta\parallel xOy$ ⇒ $A$, $B$ cùng cao độ:</span></div>$$s=2t-1$$`,
            say: "Bước ba. Điều kiện thứ nhất: Delta song song với mặt x O y, nên A và B cùng cao độ. Cao độ của A là s, cao độ của B là hai t trừ một. Vậy s bằng hai t trừ một. Đây là phương trình bậc nhất, dùng để khử s, chỉ còn lại ẩn t." },
          { html: R`<div class="step"><b class="n">4</b><span>$\Delta$ cắt $Oz$ tại $O_s(0,0,s)$ (cùng cao độ với $A$). Ba điểm $O_s$, $A$, $B$ thẳng hàng.</span></div><div class="step"><b class="n">5</b><span>$\overrightarrow{O_sA}=(s,\ s+2,\ 0)$, $\overrightarrow{O_sB}=(t,\ 2t+1,\ 0)$</span></div>`,
            say: "Bước bốn. Điều kiện thứ hai: Delta cắt trục O z. Vì Delta nằm ngang ở cao độ s, nó chỉ có thể cắt trục O z tại điểm O s, tọa độ không, không, s. Ba điểm O s, A, B thẳng hàng. Bước năm: vectơ O s A là s, s cộng hai, không. Vectơ O s B là t, hai t cộng một, không. Hai vectơ này phải cùng phương." },
          { html: R`<div class="step"><b class="n">6</b><span>Định thức cấp hai bằng $0$:</span></div>$$s(2t+1)-t(s+2)=0$$<div class="step"><b class="n">7</b><span>Thế $s=2t-1$:</span></div>$$(2t-1)(2t+1)-t(2t+1)=0$$`,
            say: "Bước sáu. Điều kiện cùng phương: s nhân hai t cộng một, trừ t nhân s cộng hai, bằng không. Bước bảy: thế s bằng hai t trừ một. Số hạng thứ nhất thành hai t trừ một nhân hai t cộng một. Số hạng thứ hai: s cộng hai bằng hai t cộng một, nên là t nhân hai t cộng một. Hai số hạng có thừa số chung hai t cộng một. Nhờ vậy ta khỏi phải khai triển." },
          { html: R`<div class="step"><b class="n">8</b><span>Đặt $(2t+1)$ chung: $(2t+1)(2t-1-t)=0$.</span></div>$$(2t+1)(t-1)=0$$<div class="chips"><span class="chip c1">$t=1,\ s=1$</span><span class="chip c2">$t=-\frac12,\ s=-2$</span></div>`,
            say: "Bước tám. Đặt hai t cộng một làm thừa số chung: hai t cộng một nhân, mở ngoặc, hai t trừ một trừ t, tức t trừ một. Phương trình tích: hai t cộng một nhân t trừ một bằng không. Suy ra t bằng một hoặc t bằng trừ một phần hai. Tính s bằng hai t trừ một: t bằng một cho s bằng một; t bằng trừ một phần hai cho s bằng trừ hai." },
          { html: R`<div class="step"><b class="n">9</b><span>$t=1,\ s=1$: $A=B=(1,3,1)$ ⇒ $\Delta$ qua $O_1(0,0,1)$ và $A$.</span></div>$$\Delta:\ y=3x,\ z=1$$<div class="step"><b class="n">10</b><span>$t=-\frac12,\ s=-2$: $A(-2,0,-2)$, $B\left(-\frac12,0,-2\right)$.</span></div>$$\Delta:\ y=0,\ z=-2$$`,
            say: "Bước chín. Với t bằng một, s bằng một: A bằng một, ba, một, và B cũng bằng một, ba, một, hai điểm trùng, là giao điểm của D và D phẩy. Delta đi qua O một và A, ra y bằng ba x, z bằng một. Bước mười. Với t bằng trừ một phần hai, s bằng trừ hai: A bằng trừ hai, không, trừ hai; B bằng trừ một phần hai, không, trừ hai. Delta là y bằng không, z bằng trừ hai. Ba cách cùng một đáp số." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1: $z=h$</td><td>Ch. I §4.1, §3.6</td><td>≈ 5 phút</td><td>🏆 song song một mặt tọa độ</td></tr><tr><td>2: $y=kx$</td><td>Ch. I §4.2</td><td>≈ 5 phút</td><td>Đường cắt một trục</td></tr><tr><td>3: tham số</td><td>Ch. I §4.1</td><td>≈ 6 phút</td><td>Không có mẹo</td></tr></table>`,
            say: "Bảng so sánh. Cách một, cố định z bằng h, khoảng năm phút, dùng khi đường song song với một mặt tọa độ. Cách hai, mặt chứa O z, cũng khoảng năm phút, dùng khi đường cắt một trục. Cách ba, tham số hai giao điểm, khoảng sáu phút, chậm nhất nhưng là cách chạy được mọi lúc. Ba cách chênh nhau không nhiều, quan trọng là em chọn đúng cách để ít nhầm." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> — mẹo “song song $xOy$ ⇒ $z=h$” biến bài không gian thành bài phẳng 3 điểm thẳng hàng; chỉ <b>một</b> ẩn $h$ và một phương trình tích.</div>`,
            say: "Cách nên chọn cho bài này là cách một. Lý do: chỉ có một ẩn h, một phương trình, và phương trình đó tự phân tích thành tích nhờ thừa số chung h cộng hai. Cách hai cần ba lần phân số và còn phải nhớ xét trường hợp x bằng không. Cách ba có hai ẩn s và t, phải khử bớt một ẩn. Cách một ít bước hơn và ít chỗ sai hơn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>• Đề cho “song song một mặt” ⇒ $\Delta$ nằm trong mặt song song đó (Cách 1).<br>• Đề cho “cắt một trục / đi qua một điểm” ⇒ dùng mặt phẳng chứa nó (Cách 2).<br>• Không thấy mẹo ⇒ Cách 3, luôn chạy được.</div>`,
            say: "Quy tắc khi gặp bài tương tự. Một: đề cho song song một mặt thì đưa Delta vào một mặt song song với mặt đó, như cách một. Hai: đề cho cắt một trục hoặc đi qua một điểm thì dùng mặt phẳng chứa trục hay điểm đó, như cách hai. Ba: không thấy mẹo nào thì dùng cách ba. Cách ba không nhanh nhất nhưng chắc chắn ra, em nên luyện thật thuần thục." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>“Song song với $xOy$” ⇒ viết ngay $z=h$. “Song song với $Oz$” ⇒ $x=x_0$, $y=y_0$. Cắt $Oz$ ⇒ điểm chung có dạng $(0,0,h)$.</div>`,
            say: "Mẹo nhìn nhanh. Gặp song song với mặt x O y, em viết ngay z bằng h. Gặp song song với trục O z, em viết x bằng x không và y bằng y không. Và cắt trục O z thì điểm chung có dạng không, không, h. Chỉ cần đọc đề đúng những chữ này là em đã định được hướng giải trong mười giây, trước khi cầm bút tính." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>$y=0,\ z=-2$: $(-2,0,-2)\in D$ ($y=x+2$ ✔, $z=x$ ✔); $\left(-\frac12,0,-2\right)\in D'$ ($y=2x+1=0$ ✔, $z=2x-1=-2$ ✔); $(0,0,-2)\in Oz$ ✔.</div>`,
            say: "Cách thử lại hai mươi giây cho đường y bằng không, z bằng trừ hai. Điểm trừ hai, không, trừ hai thuộc D: y bằng x cộng hai bằng không, đúng; z bằng x bằng trừ hai, đúng. Điểm trừ một phần hai, không, trừ hai thuộc D phẩy: hai x cộng một bằng không, đúng; hai x trừ một bằng trừ hai, đúng. Điểm không, không, trừ hai thuộc trục O z. Ba điều kiện thỏa." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại đường $y=3x,\ z=1$</span>$(1,3,1)$: $y=x+2$ ✔ ($3=1+2$), $z=x$ ✔ ($1=1$); $y=2x+1$ ✔, $z=2x-1=1$ ✔ ⇒ nằm trên cả $D$ lẫn $D'$. $(0,0,1)\in Oz$ ✔.</div>`,
            say: "Thử lại đường y bằng ba x, z bằng một. Điểm một, ba, một: y bằng ba bằng một cộng hai, đúng; z bằng một bằng x, đúng; và với D phẩy: hai nhân một cộng một bằng ba, đúng; hai nhân một trừ một bằng một, đúng. Vậy điểm này nằm trên cả D lẫn D phẩy. Điểm không, không, một thuộc trục O z. Đường thẳng đi qua hai điểm này, nằm ngang ở độ cao một. Đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Bỏ sót $h=1$ vì thấy $P\equiv Q$ “trùng nhau nên vô lý” — đường qua giao điểm của $D$, $D'$ vẫn cắt cả hai.<br>• Quên loại/xét mặt $x=0$ ở Cách 2.<br>• Chia hai vế cho $(h+2)$ — mất nghiệm $h=-2$.<br>• Chỉ nêu một đường khi đề hỏi “tất cả”.</div>`,
            say: "Các bẫy hay gặp. Một: thấy P trùng Q thì tưởng vô lý và bỏ nghiệm h bằng một. Thực ra đường đi qua giao điểm của D và D phẩy vẫn cắt cả hai đường, nên vẫn nhận. Hai: ở cách hai, quên xét mặt x bằng không. Ba: chia hai vế cho h cộng hai, làm mất nghiệm h bằng trừ hai; phải đặt thừa số chung chứ không chia. Bốn: đề hỏi tất cả mà chỉ ghi một đường." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 10", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Có hai đường: $\Delta_1:\ y=3x,\ z=1$ và $\Delta_2:\ y=0,\ z=-2$.</div><div class="chips"><span class="chip c1">$P(h,h+2,h)$</span><span class="chip c2">$Q\left(\frac{h+1}2,h+2,h\right)$</span><span class="chip c3">$(h+2)(h-1)=0$</span></div>`,
            say: "Tóm tắt bài mười. Đáp số: có hai đường thẳng, Delta một là y bằng ba x, z bằng một, và Delta hai là y bằng không, z bằng trừ hai. Cách nhanh nhất: Delta nằm trong mặt z bằng h, cắt D tại P, cắt D phẩy tại Q, cắt trục O z tại O h. Ba điểm thẳng hàng cho phương trình h cộng hai nhân h trừ một bằng không." },
          { html: R`<div class="callout">🎯 Đề thi: <b>song song mặt tọa độ ⇒ đặt $z=h$</b> · ba giao điểm thẳng hàng ⇒ định thức cấp hai · phương trình tích, <b>không chia</b> thừa số chung · đủ nghiệm, thử lại ba điều kiện.</div>`,
            say: "Chiến lược thi. Thấy song song với một mặt tọa độ thì đặt cao độ bằng h. Tìm ba giao điểm, cho thẳng hàng bằng định thức cấp hai, ra một phương trình tích. Đặt thừa số chung, đừng chia, rồi xét hết các nghiệm. Cuối cùng thử lại ba điều kiện cắt D, cắt D phẩy, cắt O z. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu hai đường thẳng vừa tìm được." }
        ]}
      ]}
    ]
  };
})();
