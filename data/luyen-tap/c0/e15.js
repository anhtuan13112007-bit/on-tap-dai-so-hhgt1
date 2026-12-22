/* Video giải bài — Chương 0, e15: Bài 15 — Giáo trình (hai phương trình bậc bốn) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e15"] = {
    id: "g-e15", title: "Bài 15 — Phương trình bậc bốn: tách chẵn – lẻ, nhóm hạng tử, Ferrari, hệ số bất định", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 15 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Giải trên $\mathbb C$:<br>a) $x^4-2x^3+2x^2+4x-8=0$<br>b) $x^4-x^3-x^2+2x-2=0$</div>`,
            say: "Chào em. Đây là video bài mười lăm, chương không. Đề yêu cầu giải hai phương trình bậc bốn trên tập số phức. Ý a: x mũ bốn trừ hai x mũ ba cộng hai x bình cộng bốn x trừ tám bằng không. Ý b: x mũ bốn trừ x mũ ba trừ x bình cộng hai x trừ hai bằng không." },
          { html: R`<div class="chips"><span class="chip c1">bậc 4</span><span class="chip c2">hệ số nguyên, hệ số cao nhất $1$</span><span class="chip c3">giải trên $\mathbb C$</span></div><div class="callout">Trên $\mathbb C$, phương trình bậc $4$ có <b>đúng 4 nghiệm</b> kể cả bội (Ch. 0 §3.6). Phải tìm đủ.</div>`,
            say: "Thầy gạch chân ba điều. Đa thức bậc bốn. Hệ số đều nguyên, hệ số cao nhất bằng một. Và giải trên tập số phức, nên theo định lý cơ bản của đại số ở mục ba chấm sáu, mỗi phương trình có đúng bốn nghiệm kể cả bội. Ta phải tìm cho đủ bốn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 — phương trình bậc bốn", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10</span>Bậc 3, bậc 4: thử nghiệm hữu tỉ trước. Không có thì tách thành <b>tích hai tam thức</b>.</div><div class="callout">a) ước của $8$: $P(\pm1),P(\pm2),P(\pm4),P(\pm8)$ đều khác $0$.<br>b) ước của $2$: $\pm1,\pm2$ cũng không phải nghiệm.</div>`,
            say: "Nhận diện. Đây là dạng mười: giải phương trình bậc bốn. Việc đầu tiên là thử nghiệm hữu tỉ. Ý a, các ước của tám là cộng trừ một, hai, bốn, tám, không số nào là nghiệm. Ý b, cộng trừ một và cộng trừ hai cũng không. Vậy không chia Horner được, ta phải tách đa thức thành tích hai tam thức bậc hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: nhóm hạng tử — Toán 8, §3.7</span></div><div class="chips"><span class="chip c2">Cách 2: tách chẵn – lẻ — §3.4</span></div><div class="chips"><span class="chip c3">Cách 3: hiệu hai bình phương (Ferrari) — §3.8</span></div><div class="chips"><span class="chip c4">Cách 4: hệ số bất định — §3.7</span></div>`,
            say: "Bài này có bốn cách. Cách một: nhóm hạng tử, như toán lớp tám. Cách hai: tách phần bậc chẵn và phần bậc lẻ, dùng ước chung lớn nhất ở mục ba chấm bốn. Cách ba: phương pháp Ferrari, đưa về hiệu hai bình phương. Cách bốn: hệ số bất định. Thầy làm ý a đủ bốn cách, rồi làm ý b." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Ba kết quả dùng trong bài", scenes: [
        { title: "Phân tích trên ℝ, ước chung, bình phương", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.7 — Đa thức thực</span>Đa thức thực bậc $4$ phân tích được thành các nhân tử bậc $1$ và bậc $2$ hệ số thực.</div><div class="callout">Không có nghiệm hữu tỉ vẫn có thể phân tích: ví dụ có nhân tử $x^2-2$ với nghiệm vô tỉ $\pm\sqrt2$.</div>`,
            say: "Lý thuyết thứ nhất, chương không, mục ba chấm bảy. Mọi đa thức thực bậc bốn đều phân tích được thành nhân tử bậc một và bậc hai hệ số thực. Không có nghiệm hữu tỉ không có nghĩa là không phân tích được. Ví dụ có thể có nhân tử x bình trừ hai, với hai nghiệm vô tỉ là cộng trừ căn hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.4 — Ước chung</span>Nếu $D\mid E$ và $D\mid O$ thì $D\mid E+O$.</div><div class="callout">Viết $P=E+O$, với $E$ gồm các hạng tử bậc chẵn, $O$ gồm các hạng tử bậc lẻ. Nhân tử chung của $E$ và $O$ là nhân tử của $P$.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm bốn. Nếu đa thức D chia hết cả E lẫn O thì D chia hết tổng E cộng O. Nghe đơn giản, nhưng nó là chìa khóa của cách hai: viết P thành phần bậc chẵn E cộng phần bậc lẻ O, rồi tìm nhân tử chung của hai phần. Nhân tử chung ấy chắc chắn là nhân tử của P." },
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §3.8 — Ferrari</span>Đưa về $(\text{tam thức})^2-(\text{bậc nhất})^2$ rồi dùng $U^2-V^2=(U-V)(U+V)$.</div><div class="callout">Tam thức $\alpha x^2+\beta x+\gamma$ là bình phương $\iff\beta^2-4\alpha\gamma=0$ (khi $\alpha\neq0$).</div>`,
            say: "Lý thuyết thứ ba, mục ba chấm tám, ý tưởng Ferrari. Ta viết đa thức bậc bốn thành bình phương một tam thức trừ bình phương một nhị thức bậc nhất, rồi dùng hằng đẳng thức hiệu hai bình phương. Để phần trừ là bình phương đúng thì biệt thức của nó phải bằng không." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: Nhóm hạng tử", title: "Làm xuất hiện x² − 2 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Gợi ý: nhóm sao cho mỗi nhóm có nhân tử $x^2-2$. Để ý $2x^2=-2x^2+4x^2$.</div>`,
            say: "Ý a, cách một: nhóm hạng tử. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: hãy tách hai x bình thành hai phần, sao cho ta được ba nhóm, mỗi nhóm đều chứa nhân tử x bình trừ hai. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`$$x^4-2x^2=x^2(x^2-2)$$$$-2x^3+4x=-2x(x^2-2)$$$$4x^2-8=4(x^2-2)$$<div class="callout">Cộng ba nhóm: $2x^2$ trong đề $=-2x^2+4x^2$.</div>`,
            say: "Ta ghép ba cặp. Cặp thứ nhất: x mũ bốn trừ hai x bình bằng x bình nhân x bình trừ hai. Cặp thứ hai: trừ hai x mũ ba cộng bốn x bằng trừ hai x nhân x bình trừ hai. Cặp thứ ba: bốn x bình trừ tám bằng bốn nhân x bình trừ hai. Cộng lại, hai x bình của đề đã được tách thành trừ hai x bình cộng bốn x bình, nên đúng bằng đa thức ban đầu." },
          { html: R`$$P=(x^2-2)(x^2-2x+4)$$<div class="box ex"><span class="lbl">Ghi nhớ</span>Nhân tử chung $x^2-2$ đặt ra ngoài, ngoặc còn lại gom từ ba hệ số $x^2,\ -2x,\ 4$.</div>`,
            say: "Đặt x bình trừ hai làm nhân tử chung, trong ngoặc còn x bình, trừ hai x, cộng bốn. Vậy P bằng x bình trừ hai nhân x bình trừ hai x cộng bốn. Cái khó của cách một là phải đoán trước được nhân tử x bình trừ hai. Đó là lý do ta học cách hai." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: Tách chẵn – lẻ", title: "Cách nên chọn khi thi (≈ 1 phút)", scenes: [
        { title: "Vì sao tách chẵn – lẻ đúng?", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Ý tưởng</span>$P=E+O$, $E$ chẵn, $O$ lẻ:</div>$$E(-x)=E(x),\qquad O(-x)=-O(x)$$<div class="callout">Giả sử $\sqrt2$ và $-\sqrt2$ đều là nghiệm của $P$.</div>`,
            say: "Trước khi làm, hiểu vì sao cách này đúng. Phần chẵn E không đổi khi thay x bởi trừ x. Phần lẻ O thì đổi dấu. Bây giờ giả sử cả căn hai và trừ căn hai đều là nghiệm của P, tức nhân tử x bình trừ hai chia hết P. Xem chuyện gì xảy ra với E và O." },
          { html: R`$$P(\sqrt2)=E(\sqrt2)+O(\sqrt2)=0$$$$P(-\sqrt2)=E(\sqrt2)-O(\sqrt2)=0$$<div class="callout">Cộng: $2E(\sqrt2)=0$. Trừ: $2O(\sqrt2)=0$.</div>`,
            say: "Thay căn hai: E tại căn hai cộng O tại căn hai bằng không. Thay trừ căn hai: phần chẵn giữ nguyên, phần lẻ đổi dấu, nên E trừ O bằng không. Cộng hai đẳng thức được hai lần E bằng không. Trừ hai đẳng thức được hai lần O bằng không. Vậy cả E và O đều triệt tiêu tại căn hai, và tương tự tại trừ căn hai." },
          { html: R`<div class="box thm"><span class="lbl">Kết luận</span>$\pm\sqrt2$ là nghiệm của $P$ $\iff$ $x^2-2$ là nhân tử chung của $E$ và $O$.</div><div class="callout">Chiều ngược lại do §3.4: $x^2-2$ chia hết $E$ và $O$ thì chia hết $E+O=P$.</div>`,
            say: "Kết luận: hai số đối nhau cùng là nghiệm của P khi và chỉ khi nhân tử bậc hai tương ứng là nhân tử chung của phần chẵn và phần lẻ. Chiều ngược lại chính là tính chất ước chung ở mục ba chấm bốn. Nhờ vậy ta không cần đoán: chỉ việc phân tích E, O rồi nhìn xem chúng có chung nhân tử hay không." }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Tách $E=x^4+2x^2-8$ và $O=-2x^3+4x$, phân tích từng phần.</div>`,
            say: "Ý a, cách hai: tách phần chẵn và phần lẻ. Em hãy dừng video và thử làm theo cách này trước. Gom ba hạng tử bậc bốn, bậc hai và bậc không thành E, gom hai hạng tử bậc ba và bậc một thành O, rồi phân tích từng phần thành nhân tử.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Phần chẵn, đặt $t=x^2$:</span></div>$$t^2+2t-8=(t-2)(t+4)$$$$E=(x^2-2)(x^2+4)$$`,
            say: "Bước một, phần chẵn E bằng x mũ bốn cộng hai x bình trừ tám. Đặt t bằng x bình, ta được tam thức t bình cộng hai t trừ tám. Tam thức này có hai nghiệm là hai và trừ bốn, vì tích của chúng bằng trừ tám và tổng bằng trừ hai. Nên tam thức bằng t trừ hai nhân t cộng bốn. Vậy E bằng x bình trừ hai nhân x bình cộng bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>Phần lẻ: đặt $-2x$ ra ngoài.</span></div>$$O=-2x^3+4x=-2x(x^2-2)$$<div class="callout">$E$ và $O$ cùng có nhân tử $x^2-2$.</div>`,
            say: "Bước hai, phần lẻ O bằng trừ hai x mũ ba cộng bốn x. Đặt trừ hai x làm nhân tử chung, trong ngoặc còn x bình trừ hai. Vậy O bằng trừ hai x nhân x bình trừ hai. Và đây: cả E lẫn O đều có nhân tử x bình trừ hai. Ta không đoán, nhân tử tự hiện ra." },
          { html: R`<div class="step"><b class="n">3</b><span>Đặt nhân tử chung:</span></div>$$P=(x^2-2)\bigl[(x^2+4)-2x\bigr]$$$$P=(x^2-2)(x^2-2x+4)$$`,
            say: "Bước ba, P bằng E cộng O. Đặt x bình trừ hai ra ngoài, trong ngoặc còn phần của E là x bình cộng bốn, cộng phần của O là trừ hai x. Sắp xếp lại được x bình trừ hai x cộng bốn. Vậy P bằng x bình trừ hai nhân x bình trừ hai x cộng bốn, trùng với cách một." },
          { html: R`<div class="step"><b class="n">4</b><span>$x^2-2=0\Rightarrow x=\pm\sqrt2$</span></div><div class="step"><b class="n">5</b><span>$x^2-2x+4=0$, $\Delta'=1-4=-3$</span></div>$$x=1\pm i\sqrt3$$<div class="callout">Nghiệm a): $\pm\sqrt2,\ 1\pm i\sqrt3$.</div>`,
            say: "Bước bốn, giải từng tam thức. x bình trừ hai bằng không cho x bằng cộng trừ căn hai. Tam thức thứ hai có delta phẩy bằng một trừ bốn bằng trừ ba, số âm, nên căn của delta phẩy là i căn ba, được x bằng một cộng trừ i căn ba. Vậy ý a có bốn nghiệm: cộng trừ căn hai và một cộng trừ i căn ba." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: Ferrari", title: "Hiệu hai bình phương với tham số t (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Viết $P=(x^2-x+t)^2-Q(x)$, rồi chọn $t$ để $Q$ là bình phương của nhị thức.</div>`,
            say: "Ý a, cách ba: Ferrari. Em hãy dừng video và thử làm theo cách này trước. Vì có trừ hai x mũ ba, ta lấy bình phương của x bình trừ x cộng t, rồi tìm phần dư Q. Sau đó chọn tham số t sao cho Q là bình phương đúng. Cách này dài nhưng luôn làm được.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển $(x^2-x+t)^2$:</span></div>$$x^4-2x^3+(2t+1)x^2-2tx+t^2$$<div class="callout">Hai hạng tử đầu $x^4-2x^3$ đã khớp với $P$. Đó là lý do chọn $-x$.</div>`,
            say: "Bước một. Bình phương của x bình trừ x cộng t bằng x mũ bốn, trừ hai x mũ ba, cộng hai t cộng một nhân x bình, trừ hai t x, cộng t bình. Em thấy hai hạng tử đầu khớp ngay với P, vì ta đã chọn hệ số của x là trừ một, bằng một nửa hệ số trừ hai của x mũ ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$Q=(x^2-x+t)^2-P$:</span></div>$$Q=(2t-1)x^2-(2t+4)x+t^2+8$$`,
            say: "Bước hai, lấy bình phương đó trừ đi P. Hạng tử bậc bốn và bậc ba triệt tiêu. Bậc hai còn hai t cộng một trừ hai, bằng hai t trừ một. Bậc một còn trừ hai t trừ bốn. Hằng số còn t bình cộng tám. Vậy Q là tam thức bậc hai, và P bằng bình phương trên trừ Q." },
          { html: R`<div class="step"><b class="n">3</b><span>$Q$ là bình phương $\iff$ biệt thức bằng $0$:</span></div>$$(2t+4)^2=4(2t-1)(t^2+8)$$$$(t+2)^2=(2t-1)(t^2+8)$$`,
            say: "Bước ba. Để Q là bình phương của một nhị thức bậc nhất thì biệt thức phải bằng không, tức bình phương của hai t cộng bốn bằng bốn nhân hai t trừ một nhân t bình cộng tám. Chia hai vế cho bốn, được t cộng hai tất cả bình bằng hai t trừ một nhân t bình cộng tám." },
          { html: R`<div class="step"><b class="n">4</b><span>Khai triển và rút gọn:</span></div>$$t^3-t^2+6t-6=0$$$$(t-1)(t^2+6)=0\Rightarrow t=1$$`,
            say: "Bước bốn. Vế trái là t bình cộng bốn t cộng bốn. Vế phải là hai t mũ ba trừ t bình cộng mười sáu t trừ tám. Chuyển vế rồi chia hai được t mũ ba trừ t bình cộng sáu t trừ sáu bằng không. Nhóm được t trừ một nhân t bình cộng sáu. Nghiệm thực duy nhất là t bằng một." },
          { html: R`<div class="step"><b class="n">5</b><span>Với $t=1$:</span></div>$$Q=x^2-6x+9=(x-3)^2$$$$P=(x^2-x+1)^2-(x-3)^2$$`,
            say: "Bước năm. Thay t bằng một vào Q: hệ số bậc hai là một, bậc một là trừ sáu, hằng số là chín. Vậy Q bằng x bình trừ sáu x cộng chín, đúng bằng x trừ ba bình phương. Do đó P bằng bình phương của x bình trừ x cộng một, trừ bình phương của x trừ ba. Đúng hiệu hai bình phương." },
          { html: R`<div class="step"><b class="n">6</b><span>$U^2-V^2=(U-V)(U+V)$:</span></div>$$U-V=x^2-2x+4$$$$U+V=x^2-2$$$$P=(x^2-2)(x^2-2x+4)$$`,
            say: "Bước sáu. Đặt U bằng x bình trừ x cộng một, V bằng x trừ ba. U trừ V bằng x bình trừ hai x cộng bốn. U cộng V bằng x bình trừ hai. Nhân lại được đúng tích ở hai cách trước, nên bốn nghiệm như cũ: cộng trừ căn hai và một cộng trừ i căn ba. Cách ba chắc chắn ra nhưng mất chừng sáu phút." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 4 ================= */
      { sec: "Ý a) — Cách 4: Hệ số bất định", title: "Thử tích hai tam thức (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>$P=(x^2+ax+b)(x^2+cx+d)$: đồng nhất hệ số rồi thử các cặp $(b,d)$ có $bd=-8$.</div>`,
            say: "Ý a, cách bốn: hệ số bất định. Em hãy dừng video và thử làm theo cách này trước. Viết P thành tích hai tam thức với bốn ẩn a, b, c, d, đồng nhất hệ số để được bốn phương trình, rồi thử các cặp số nguyên b, d có tích bằng trừ tám.", wait: 60 },
          { html: R`$$a+c=-2$$$$b+d+ac=2$$$$ad+bc=4$$$$bd=-8$$`,
            say: "Nhân tích ra rồi so hệ số. Bậc ba: a cộng c bằng trừ hai. Bậc hai: b cộng d cộng a c bằng hai. Bậc một: a d cộng b c bằng bốn. Hằng số: b d bằng trừ tám. Bốn phương trình bốn ẩn, không tuyến tính, nên ta đoán theo ước của trừ tám: cộng trừ một với tám, cộng trừ hai với bốn." },
          { html: R`<div class="box warn"><span class="lbl">Thử $b=2,d=-4$</span>$ac=4$, $-4a+2c=4$, $a+c=-2$ ⇒ $a=-\frac43,\ c=-\frac23$, $ac=\frac89\neq4$ ✘</div><div class="box ex"><span class="lbl">Thử $b=-2,d=4$</span>$ac=0$, $4a-2c=4$, $a+c=-2$ ⇒ $a=0,\ c=-2$ ✔</div>`,
            say: "Thử b bằng hai, d bằng trừ bốn: phải có a c bằng bốn, nhưng hai phương trình còn lại cho a c bằng tám phần chín, loại. Thử b bằng trừ hai, d bằng bốn: cần a c bằng không, bốn a trừ hai c bằng bốn, a cộng c bằng trừ hai. Được a bằng không, c bằng trừ hai, và a c bằng không, đúng." },
          { html: R`$$P=(x^2-2)(x^2-2x+4)$$<div class="callout">Cách 4 cho cùng đáp số, nhưng phải thử nhiều cặp: chậm hơn Cách 2.</div>`,
            say: "Vậy tích là x bình trừ hai nhân x bình trừ hai x cộng bốn, giống ba cách trên. Cách bốn phải thử từng cặp ước, không biết trước cặp nào đúng, nên mất khoảng bốn phút. Chỉ dùng khi tách chẵn lẻ không ra nhân tử chung." }
        ]}
      ]},

      /* ================= Ý b) — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: Tách chẵn – lẻ", title: "Giải ý b theo cách nhanh nhất (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>$x^4-x^3-x^2+2x-2=0$: tách chẵn – lẻ, tìm nhân tử chung, giải hai tam thức.</div>`,
            say: "Ý b, cách hai: tách chẵn lẻ. Em hãy dừng video và thử làm theo cách này trước. Gom các hạng tử bậc chẵn thành E, bậc lẻ thành O, phân tích cả hai, tìm nhân tử chung, rồi giải hai tam thức. Em cố gắng làm trọn, không nhìn ý a.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$E=x^4-x^2-2$, đặt $t=x^2$:</span></div>$$t^2-t-2=(t-2)(t+1)$$$$E=(x^2-2)(x^2+1)$$`,
            say: "Bước một, phần chẵn là x mũ bốn trừ x bình trừ hai. Đặt t bằng x bình: t bình trừ t trừ hai. Tam thức có hai nghiệm là hai và trừ một, nên bằng t trừ hai nhân t cộng một. Vậy E bằng x bình trừ hai nhân x bình cộng một." },
          { html: R`<div class="step"><b class="n">2</b><span>$O=-x^3+2x=-x(x^2-2)$</span></div><div class="step"><b class="n">3</b><span>Đặt $x^2-2$ ra ngoài:</span></div>$$P=(x^2-2)\bigl[(x^2+1)-x\bigr]$$$$P=(x^2-2)(x^2-x+1)$$`,
            say: "Bước hai, phần lẻ là trừ x mũ ba cộng hai x, bằng trừ x nhân x bình trừ hai. Lại cùng có nhân tử x bình trừ hai. Bước ba, đặt ra ngoài: trong ngoặc còn x bình cộng một từ phần chẵn và trừ x từ phần lẻ. Vậy P bằng x bình trừ hai nhân x bình trừ x cộng một." },
          { html: R`<div class="step"><b class="n">4</b><span>$x^2-2=0\Rightarrow x=\pm\sqrt2$</span></div><div class="step"><b class="n">5</b><span>$x^2-x+1=0$, $\Delta=1-4=-3$</span></div>$$x=\dfrac{1\pm i\sqrt3}2$$`,
            say: "Bước bốn, x bình trừ hai bằng không cho cộng trừ căn hai. Bước năm, x bình trừ x cộng một bằng không có delta bằng một trừ bốn bằng trừ ba, nên x bằng một cộng trừ i căn ba, tất cả chia hai. Vậy ý b có bốn nghiệm: cộng trừ căn hai và một cộng trừ i căn ba, chia hai." }
        ]}
      ]},

      /* ================= Ý b) — CÁC CÁCH KHÁC ================= */
      { sec: "Ý b) — Cách 1, 3, 4: Đối chiếu", title: "Ba cách còn lại ra cùng tích (≈ 3 phút)", scenes: [
        { title: "Nhóm hạng tử và hệ số bất định", kind: "practice", steps: [
          { html: R`<div class="box def"><span class="lbl">Cách 1 — nhóm</span></div>$$x^2(x^2-2)-x(x^2-2)+(x^2-2)$$$$=(x^2-2)(x^2-x+1)$$<div class="callout">Ở đây $-x^2=-2x^2+x^2$.</div>`,
            say: "Cách một cho ý b: nhóm thành x bình nhân x bình trừ hai, trừ x nhân x bình trừ hai, cộng một nhân x bình trừ hai. Ở đây trừ x bình của đề được tách thành trừ hai x bình cộng x bình. Đặt nhân tử chung được đúng tích đã tìm ở cách hai." },
          { html: R`<div class="box def"><span class="lbl">Cách 3 — Ferrari</span>Lấy $(x^2-\tfrac x2+t)^2$, chọn $t=-\tfrac12$:</div>$$P=\left(x^2-\tfrac x2-\tfrac12\right)^2-\left(\tfrac x2-\tfrac32\right)^2$$<div class="callout">Hiệu hai bình phương cho $U-V=x^2-x+1$, $U+V=x^2-2$.</div>`,
            say: "Cách ba: lần này lấy bình phương của x bình trừ x chia hai cộng t. Điều kiện bình phương dẫn tới hai t cộng một nhân hai t bình cộng ba bằng không, nên t bằng trừ một phần hai. Khi đó P bằng bình phương của x bình trừ x chia hai trừ một phần hai, trừ bình phương của x chia hai trừ ba phần hai. Ra đúng hai nhân tử như trước." },
          { html: R`<div class="box def"><span class="lbl">Cách 4 — hệ số bất định</span></div>$$a+c=-1,\quad bd=-2$$$$b+d+ac=-1,\quad ad+bc=2$$<div class="callout">Thử $b=-2,d=1$ ⇒ $ac=0$, $a-2c=2$, $a+c=-1$ ⇒ $a=0$, $c=-1$ ✔</div>`,
            say: "Cách bốn: bốn phương trình là a cộng c bằng trừ một, b d bằng trừ hai, b cộng d cộng a c bằng trừ một, a d cộng b c bằng hai. Thử b bằng trừ hai, d bằng một: a c bằng không, a trừ hai c bằng hai, a cộng c bằng trừ một, được a bằng không, c bằng trừ một. Cùng kết quả." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>Nhóm hạng tử</td><td>Toán 8, §3.7</td><td>2 phút</td><td>khi đoán ra $x^2-2$</td></tr><tr><td>Chẵn – lẻ</td><td>§3.4</td><td>1 phút</td><td>thử đầu tiên</td></tr><tr><td>Ferrari</td><td>§3.8</td><td>6 phút</td><td>khi các cách khác tắc</td></tr><tr><td>Bất định</td><td>§3.7</td><td>4 phút</td><td>hệ số nhỏ</td></tr></table><div class="callout">Thời gian tính cho <b>một</b> câu.</div>`,
            say: "Chọn cách nào? Nhóm hạng tử mất hai phút mỗi câu, cần đoán ra nhân tử. Tách chẵn lẻ chỉ một phút, có quy trình rõ ràng, nên thử đầu tiên. Ferrari sáu phút, luôn làm được, là phương án dự phòng. Hệ số bất định bốn phút, hợp khi hệ số nhỏ." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span><b>Cách 2</b>. Không ra nhân tử chung thì sang <b>Cách 4</b>, cuối cùng mới <b>Cách 3</b> (Ferrari).</div><div class="callout">Quy tắc: bậc $4$ không có nghiệm hữu tỉ ⇒ thử tách chẵn – lẻ 20 giây trước khi làm gì khác.</div>`,
            say: "Kết luận cho bài này: chọn cách hai. Nếu phần chẵn và phần lẻ không có nhân tử chung thì chuyển sang hệ số bất định, cuối cùng mới tới Ferrari. Quy tắc chung khi gặp bài tương tự: bậc bốn không có nghiệm hữu tỉ thì dành hai mươi giây thử tách chẵn lẻ trước, rất hay trúng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử lại bằng Viète (20 giây)</span>a) tổng $=\sqrt2-\sqrt2+2=2$ ✔, tích $=-2\cdot4=-8$ ✔<br>b) tổng $=0+1=1$ ✔, tích $=-2\cdot1=-2$ ✔</div><div class="callout">Tổng nghiệm $=-a_1/a_0$, tích $=a_4/a_0$ (bậc $4$).</div>`,
            say: "Thử lại bằng định lý Viète, khoảng hai mươi giây. Ý a: tổng bốn nghiệm bằng hai, đúng với trừ hệ số của x mũ ba; tích bằng trừ hai nhân bốn, bằng trừ tám, đúng hằng số. Ý b: tổng bằng một, tích bằng trừ hai, cũng khớp. Hai con số này bắt được hầu hết lỗi dấu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• “Không có nghiệm hữu tỉ” ⇏ “không có nghiệm thực”: $\pm\sqrt2$ là vô tỉ.<br>• Chỉ nêu $\pm\sqrt2$ rồi quên 2 nghiệm phức.<br>• $\Delta\lt0$: viết $\sqrt{-3}=i\sqrt3$.</div><div class="callout">Nhìn nhanh: $P(\sqrt2)=0$? Với a): $4-4\sqrt2+4+4\sqrt2-8=0$ ✔</div>`,
            say: "Ba bẫy. Một: không có nghiệm hữu tỉ không có nghĩa là không có nghiệm thực, ở đây cộng trừ căn hai là nghiệm thực vô tỉ. Hai: dừng ở cộng trừ căn hai mà quên hai nghiệm phức. Ba: viết căn của trừ ba thành i căn ba. Mẹo nhìn nhanh: thay thử căn hai vào ý a, ra bốn trừ bốn căn hai cộng bốn cộng bốn căn hai trừ tám bằng không." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Thử nghiệm hữu tỉ.<br>② Tách $P=E+O$; nhân tử chung của $E,O$ là nhân tử của $P$.<br>③ $\pm\sqrt m$ cùng là nghiệm $\iff x^2-m$ chia hết $E$ và $O$.<br>④ Dự phòng: hệ số bất định, Ferrari.</div>`,
            say: "Tổng kết. Một: luôn thử nghiệm hữu tỉ trước. Hai: tách P thành phần chẵn cộng phần lẻ, nhân tử chung của hai phần là nhân tử của P. Ba: hai số đối nhau cùng là nghiệm khi và chỉ khi nhân tử bậc hai đó chia hết cả hai phần. Bốn: dự phòng bằng hệ số bất định và Ferrari." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span>a) $x=\pm\sqrt2,\ \ 1\pm i\sqrt3$<br>b) $x=\pm\sqrt2,\ \ \dfrac{1\pm i\sqrt3}2$</div><div class="callout">Mỗi phương trình đúng $4$ nghiệm phức.</div>`,
            say: "Đáp số. Ý a: x bằng cộng trừ căn hai và một cộng trừ i căn ba. Ý b: x bằng cộng trừ căn hai và một cộng trừ i căn ba, tất cả chia hai. Mỗi phương trình có đúng bốn nghiệm phức. Chúc em làm bài tốt, hẹn gặp ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
