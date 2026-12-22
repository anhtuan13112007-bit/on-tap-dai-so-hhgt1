/* Video giải bài — Chương 0, lt2: Bài tập trong lý thuyết (tr. 11) — phương trình bậc bốn */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/lt2"] = {
    id: "g-lt2", title: "Bài tập lý thuyết trang 11 — Phương trình bậc bốn: hiệu hai bình phương, đặt t, hệ số bất định, Ferrari", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập trong lý thuyết (tr. 11)</h3><div class="box q"><span class="lbl">Đề bài</span>Giải phương trình<br>$x^4+2x^3+5x^2+6x+9=0$</div>`,
            say: "Chào em. Đây là video giải bài tập nằm trong phần lý thuyết, trang mười một, chương không. Đề yêu cầu giải phương trình x mũ bốn cộng hai x mũ ba cộng năm x bình cộng sáu x cộng chín bằng không." },
          { html: R`<div class="chips"><span class="chip c1">bậc 4</span><span class="chip c2">hệ số đều dương</span><span class="chip c3">hằng số $9=3^2$</span></div><div class="callout">Hệ số đều dương ⇒ $P(x)\gt0$ với $x\ge0$. Trên $\mathbb C$ có đúng $4$ nghiệm (§3.6).</div>`,
            say: "Thầy gạch chân ba điều. Phương trình bậc bốn. Mọi hệ số đều dương, nên không thể có nghiệm không âm. Và hằng số chín bằng ba bình phương, một con số rất gợi ý. Ta giải trên số phức nên sẽ có đúng bốn nghiệm, theo mục ba chấm sáu." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 — phương trình bậc bốn", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10</span>Thử nghiệm hữu tỉ. Không có thì tách thành <b>hai tam thức</b>.</div><div class="callout">Ứng viên âm $-1,-3,-9$: $P(-1)=7$, $P(-3)=63$, $P(-9)=5463$ — đều khác $0$.</div>`,
            say: "Nhận diện. Đây là dạng mười: phương trình bậc bốn. Ứng viên hữu tỉ là cộng trừ một, ba, chín, nhưng nghiệm dương bị loại rồi. Thử trừ một được bảy, trừ ba được sáu mươi ba, trừ chín được một số rất lớn. Không số nào bằng không, vậy phải tách thành hai tam thức." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hiệu hai bình phương — §3.8</span></div><div class="chips"><span class="chip c2">Cách 2: chia $x^2$, đặt $t=x+\dfrac3x$</span></div><div class="chips"><span class="chip c3">Cách 3: hệ số bất định — §3.7</span></div><div class="chips"><span class="chip c4">Cách 4: Ferrari của giáo trình — §3.8</span></div>`,
            say: "Bài này có bốn cách. Cách một: viết thành hiệu hai bình phương. Cách hai: chia cho x bình rồi đặt ẩn phụ t bằng x cộng ba chia x, kiểu phương trình hồi quy lớp chín. Cách ba: hệ số bất định. Cách bốn: làm đúng quy trình Ferrari của giáo trình, có phương trình bậc ba phụ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Các công cụ cho bốn cách", scenes: [
        { title: "Ferrari, công thức nghiệm, Viète", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.8 — Hiệu hai bình phương</span>$U^2-V^2=(U-V)(U+V)$. Phân tích được rồi thì giải hai tam thức.</div><div class="box def"><span class="lbl">Ch. 0 §3.8 — Bậc 2 trên $\mathbb C$</span></div>$$x=\dfrac{-b\pm r}{2a},\quad r^2=b^2-4ac$$`,
            say: "Lý thuyết thứ nhất, mục ba chấm tám. Đa thức viết thành U bình trừ V bình thì tách ngay thành U trừ V nhân U cộng V. Khi đã có hai tam thức, em giải bằng công thức bậc hai trên số phức: x bằng trừ b cộng trừ r, chia hai a, trong đó r là một căn bậc hai của delta." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.8 — Ferrari (giáo trình)</span>Đưa về $X^4+pX^2+qX+r=0$ bằng $x=X-\dfrac b{4a}$, rồi tách:</div>$$(X^2+\alpha X+\beta)(X^2-\alpha X+\gamma)$$`,
            say: "Lý thuyết thứ hai, phương pháp Ferrari trong giáo trình. Trước hết tịnh tiến x bằng X trừ b chia bốn a để mất hạng tử bậc ba. Sau đó tìm phân tích thành hai tam thức X bình cộng alpha X cộng beta, và X bình trừ alpha X cộng gamma. Hai hệ số của X đối nhau để tổng bậc ba triệt tiêu." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6 — Viète</span>Bậc $4$ hệ số cao nhất $1$:<br>tổng nghiệm $=-a_1$, tích nghiệm $=a_4$.</div><div class="callout">Dùng để kiểm tra: tổng phải là $-2$, tích phải là $9$.</div>`,
            say: "Lý thuyết thứ ba, định lý Viète ở mục ba chấm sáu. Với phương trình bậc bốn hệ số cao nhất bằng một, tổng bốn nghiệm bằng đối của hệ số x mũ ba, tích bằng hằng số. Vậy ta đã biết trước: đáp số phải có tổng trừ hai và tích chín. Đây là phép thử lại." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Hiệu hai bình phương", title: "Nhận ra bình phương của x² + x + 3 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tìm $b,c$ để $(x^2+bx+c)^2$ khớp $x^4,\ x^3$, hằng số và $x$ của $P$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tìm một tam thức x bình cộng b x cộng c sao cho bình phương của nó khớp được càng nhiều hạng tử của đề càng tốt, rồi xem phần chênh lệch còn lại là gì.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ số $x^3$: $2b=2\Rightarrow b=1$.</span></div><div class="step"><b class="n">2</b><span>Hằng số: $c^2=9\Rightarrow c=\pm3$.</span></div><div class="step"><b class="n">3</b><span>Hệ số $x$: $2bc=6\Rightarrow c=3$ ✔</span></div>`,
            say: "Bình phương của x bình cộng b x cộng c có hệ số x mũ ba là hai b, nên hai b bằng hai, b bằng một. Hằng số là c bình, bằng chín, nên c bằng cộng trừ ba. Hệ số của x là hai b c, phải bằng sáu, nên c bằng ba. Thật may, cả ba điều kiện khớp nhau." },
          { html: R`$$(x^2+x+3)^2=$$$$x^4+2x^3+7x^2+6x+9$$<div class="callout">Khớp mọi hệ số, chỉ lệch ở $x^2$: $7$ so với $5$.</div>`,
            say: "Khai triển x bình cộng x cộng ba tất cả bình: được x mũ bốn cộng hai x mũ ba cộng bảy x bình cộng sáu x cộng chín. So với đề, chỉ lệch ở hạng tử x bình: bảy so với năm. Đề ít hơn hai x bình." },
          { html: R`$$P=(x^2+x+3)^2-2x^2$$$$=(x^2+x+3)^2-(\sqrt2x)^2$$<div class="callout">Phần chênh là bình phương: $2x^2=(\sqrt2x)^2$.</div>`,
            say: "Vậy P bằng bình phương của x bình cộng x cộng ba trừ hai x bình. Mà hai x bình chính là bình phương của căn hai x. Ta có hiệu hai bình phương, không cần tìm tham số gì thêm." },
          { html: R`<div class="step"><b class="n">1</b><span>$U=x^2+x+3,\ V=\sqrt2x$</span></div>$$P=\left(x^2+(1-\sqrt2)x+3\right)$$$$\cdot\left(x^2+(1+\sqrt2)x+3\right)$$`,
            say: "Áp dụng U bình trừ V bình bằng U trừ V nhân U cộng V. Với U trừ V, hệ số của x là một trừ căn hai. Với U cộng V, hệ số của x là một cộng căn hai. Vậy P bằng tích hai tam thức, cả hai đều có hằng số ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Tam thức 1: $\Delta=(1-\sqrt2)^2-12$</span></div>$$=3-2\sqrt2-12=-9-2\sqrt2\lt0$$<div class="step"><b class="n">3</b><span>Tam thức 2: $\Delta=-9+2\sqrt2\lt0$</span></div>`,
            say: "Tính delta của từng tam thức. Tam thức đầu: một trừ căn hai tất cả bình bằng ba trừ hai căn hai, trừ mười hai, được trừ chín trừ hai căn hai, số âm. Tam thức sau: ba cộng hai căn hai trừ mười hai, bằng trừ chín cộng hai căn hai, cũng âm. Vậy không có nghiệm thực nào." },
          { html: R`<div class="box ex"><span class="lbl">Tam thức 1</span></div>$$x=\dfrac{\sqrt2-1\pm i\sqrt{9+2\sqrt2}}2$$<div class="callout">$-b=-(1-\sqrt2)=\sqrt2-1$. Bẫy dấu ở đây.</div>`,
            say: "Nghiệm của tam thức đầu. Trừ b bằng trừ một trừ căn hai, tức là căn hai trừ một. Căn của delta là i nhân căn của chín cộng hai căn hai. Vậy x bằng căn hai trừ một, cộng trừ i căn của chín cộng hai căn hai, tất cả chia hai. Chỗ đổi dấu trừ b này rất dễ sai." },
          { html: R`<div class="box ex"><span class="lbl">Tam thức 2</span></div>$$x=\dfrac{-1-\sqrt2\pm i\sqrt{9-2\sqrt2}}2$$<div class="box sum">Tổng 4 nghiệm $=(\sqrt2-1)+(-1-\sqrt2)=-2$ ✔<br>Tích $=3\cdot3=9$ ✔</div>`,
            say: "Tam thức sau: x bằng trừ một trừ căn hai, cộng trừ i căn của chín trừ hai căn hai, tất cả chia hai. Thử lại bằng Viète: tổng bốn nghiệm là căn hai trừ một cộng trừ một trừ căn hai, bằng trừ hai, đúng. Tích là tích của hai hằng số ba nhân ba, bằng chín, đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đặt t = x + 3/x", title: "Phương trình hồi quy (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Chia hai vế cho $x^2$ (vì sao được?), đặt $t=x+\dfrac3x$, giải theo $t$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Kiểm tra x khác không, chia hai vế cho x bình, gom các hạng tử đối xứng rồi đặt t bằng x cộng ba chia x. Giải phương trình theo t, sau đó quay lại x.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$P(0)=9\neq0$ ⇒ $x\neq0$.</span></div><div class="step"><b class="n">2</b><span>Chia cho $x^2$:</span></div>$$x^2+2x+5+\dfrac6x+\dfrac9{x^2}=0$$`,
            say: "Bước một: x bằng không không phải nghiệm vì P tại không bằng chín, nên được phép chia cho x bình. Bước hai: chia từng hạng tử, được x bình cộng hai x cộng năm cộng sáu chia x cộng chín chia x bình bằng không." },
          { html: R`$$\left(x^2+\dfrac9{x^2}\right)+2\left(x+\dfrac3x\right)+5=0$$<div class="callout">$6/x=2\cdot(3/x)$: hệ số khớp nhờ $9=3^2$, $6=2\cdot3$.</div>`,
            say: "Gom hai hạng tử bình phương với nhau, hai hạng tử bậc một với nhau. Để ý sáu chia x bằng hai nhân ba chia x, nên ngoặc thứ hai đúng là hai nhân x cộng ba chia x. Điều này xảy ra nhờ chín bằng ba bình và sáu bằng hai nhân ba." },
          { html: R`$$t=x+\dfrac3x$$$$t^2=x^2+6+\dfrac9{x^2}$$$$x^2+\dfrac9{x^2}=t^2-6$$`,
            say: "Đặt t bằng x cộng ba chia x. Bình phương: t bình bằng x bình, cộng hai nhân x nhân ba chia x là sáu, cộng chín chia x bình. Vậy x bình cộng chín chia x bình bằng t bình trừ sáu. Đừng quên trừ sáu, không phải trừ hai như khi đặt x cộng một chia x." },
          { html: R`$$t^2-6+2t+5=0$$$$t^2+2t-1=0$$$$t=-1\pm\sqrt2$$`,
            say: "Thay vào được t bình trừ sáu cộng hai t cộng năm bằng không, rút gọn thành t bình cộng hai t trừ một bằng không. Delta phẩy bằng một cộng một bằng hai, nên t bằng trừ một cộng trừ căn hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$x+\dfrac3x=t\iff x^2-tx+3=0$</span></div>$$t=-1+\sqrt2:\ x^2+(1-\sqrt2)x+3=0$$$$t=-1-\sqrt2:\ x^2+(1+\sqrt2)x+3=0$$<div class="callout">Đúng hai tam thức của Cách 1 ⇒ cùng 4 nghiệm.</div>`,
            say: "Bước ba: x cộng ba chia x bằng t tương đương x bình trừ t x cộng ba bằng không. Với t bằng trừ một cộng căn hai, được tam thức có hệ số x là một trừ căn hai. Với t còn lại, hệ số x là một cộng căn hai. Đúng hai tam thức ở cách một, nên nghiệm giống hệt." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hệ số bất định", title: "Tìm a và c (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Giả sử $P=(x^2+ax+3)(x^2+cx+3)$, tìm $a,c$.</div>`,
            say: "Cách ba: hệ số bất định. Em hãy dừng video và thử làm theo cách này trước. Vì hằng số chín bằng ba nhân ba, ta thử hai tam thức cùng có hằng số ba, khai triển tích rồi đồng nhất hệ số để tìm a và c.", wait: 60 },
          { html: R`$$\begin{cases}a+c=2\\ac+6=5\\3(a+c)=6\end{cases}$$<div class="callout">Phương trình thứ ba tự thỏa khi $a+c=2$ ✔</div>`,
            say: "Khai triển và đồng nhất. Bậc ba: a cộng c bằng hai. Bậc hai: a c cộng sáu, vì ba cộng ba, bằng năm. Bậc một: ba a cộng ba c bằng sáu. Phương trình thứ ba tự động đúng khi a cộng c bằng hai, nên lựa chọn hằng số ba hợp lí." },
          { html: R`$$a+c=2,\quad ac=-1$$$$s^2-2s-1=0$$$$s=1\pm\sqrt2$$<div class="callout">$a=1-\sqrt2$, $c=1+\sqrt2$ — đúng hai tam thức đã biết.</div>`,
            say: "Ta có tổng a cộng c bằng hai và tích a c bằng trừ một. Theo Viète, a và c là hai nghiệm của s bình trừ hai s trừ một bằng không, tức s bằng một cộng trừ căn hai. Vậy a bằng một trừ căn hai, c bằng một cộng căn hai. Lại ra hai tam thức cũ." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Ferrari của giáo trình", title: "Tịnh tiến và phương trình bậc ba phụ (≈ 8 phút)", scenes: [
        { title: "Giải gọn đủ các con số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Đặt $x=X-\dfrac12$, tìm $p,q,r$, rồi giải phương trình bậc ba theo $A=\alpha^2$.</div>`,
            say: "Cách bốn: Ferrari đúng quy trình giáo trình. Em hãy dừng video và thử làm theo cách này trước. Tịnh tiến x bằng X trừ một phần hai, tính ba hệ số p, q, r, rồi lập phương trình bậc ba cho A bằng alpha bình. Cách này nhiều phân số, cần cẩn thận.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$\dfrac b{4a}=\dfrac24=\dfrac12$ ⇒ $x=X-\dfrac12$</span></div>$$X^4+\dfrac72X^2+2X+\dfrac{113}{16}=0$$$$p=\tfrac72,\quad q=2,\quad r=\tfrac{113}{16}$$`,
            say: "Bước một. Hệ số b bằng hai, a bằng một, nên tịnh tiến một phần hai. Thay x bằng X trừ một phần hai rồi thu gọn: hạng tử bậc ba biến mất, còn p bằng bảy phần hai, q bằng hai, r bằng một trăm mười ba phần mười sáu." },
          { html: R`<div class="step"><b class="n">2</b><span>So hệ số:</span></div>$$\beta+\gamma=p+\alpha^2$$$$\gamma-\beta=\dfrac q\alpha,\quad \beta\gamma=r$$$$(\beta+\gamma)^2-(\gamma-\beta)^2=4\beta\gamma$$`,
            say: "Bước hai. Khai triển tích hai tam thức rồi so hệ số: beta cộng gamma bằng p cộng alpha bình; gamma trừ beta bằng q chia alpha; beta gamma bằng r. Để khử beta và gamma, dùng hằng đẳng thức: bình phương tổng trừ bình phương hiệu bằng bốn lần tích." },
          { html: R`$$\alpha^2(p+\alpha^2)^2-4r\alpha^2-q^2=0$$<div class="box warn"><span class="lbl">Lưu ý giáo trình</span>Trang 11 in số hạng cuối là $-q$; đúng phải là $-q^2$. Ở đây $-q^2=-4$.</div>`,
            say: "Thay vào rồi nhân hai vế với alpha bình, được phương trình bậc ba theo alpha bình. Lưu ý một chỗ: giáo trình trang mười một in số hạng cuối là trừ q, đúng phải là trừ q bình. Ở bài này trừ q bình bằng trừ bốn. Nếu dùng trừ q bằng trừ hai thì không ra nghiệm đẹp." },
          { html: R`<div class="step"><b class="n">3</b><span>Đặt $A=\alpha^2$:</span></div>$$A\left(\tfrac72+A\right)^2-\tfrac{113}4A-4=0$$$$A^3+7A^2-16A-4=0$$`,
            say: "Bước ba. Đặt A bằng alpha bình, có A nhân bảy phần hai cộng A tất cả bình, trừ một trăm mười ba phần tư nhân A, trừ bốn, bằng không. Khai triển ra A mũ ba cộng bảy A bình trừ mười sáu A trừ bốn bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>Thử $A=2$:</span></div>$$8+28-32-4=0\ ✔$$$$\alpha=\sqrt2$$`,
            say: "Bước bốn. Thử các ước của bốn: A bằng hai cho tám cộng hai mươi tám trừ ba mươi hai trừ bốn bằng không. Vậy A bằng hai, lấy alpha bằng căn hai. Ta chỉ cần một nghiệm của phương trình phụ, không cần tìm hết." },
          { html: R`<div class="step"><b class="n">5</b><span>Giải $\beta,\gamma$:</span></div>$$\beta+\gamma=\tfrac72+2=\tfrac{11}2,\quad\gamma-\beta=\sqrt2$$$$\beta=\tfrac{11}4-\tfrac{\sqrt2}2$$$$\gamma=\tfrac{11}4+\tfrac{\sqrt2}2$$`,
            say: "Bước năm. Beta cộng gamma bằng bảy phần hai cộng hai, bằng mười một phần hai. Gamma trừ beta bằng q chia alpha, tức hai chia căn hai, bằng căn hai. Giải ra beta bằng mười một phần tư trừ căn hai chia hai, gamma bằng mười một phần tư cộng căn hai chia hai." },
          { html: R`<div class="step"><b class="n">6</b><span>Trả về $X=x+\dfrac12$:</span></div>$$X^2+\sqrt2X+\beta=x^2+(1+\sqrt2)x+3$$$$X^2-\sqrt2X+\gamma=x^2+(1-\sqrt2)x+3$$`,
            say: "Bước sáu. Thay X bằng x cộng một phần hai vào hai tam thức. Tam thức thứ nhất thành x bình cộng một cộng căn hai nhân x cộng ba. Tam thức thứ hai thành x bình cộng một trừ căn hai nhân x cộng ba. Lại đúng hai tam thức của cách một. Cách này mất khoảng tám phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>Hiệu bình phương</td><td>§3.8</td><td>3 phút</td><td>khớp được bình phương</td></tr><tr><td>Đặt $t$</td><td>Toán 9</td><td>3 phút</td><td>hồi quy</td></tr><tr><td>Bất định</td><td>§3.7</td><td>2 phút</td><td>đoán được hằng số</td></tr><tr><td>Ferrari</td><td>§3.8</td><td>8 phút</td><td>dự phòng, đề bắt buộc</td></tr></table>`,
            say: "Chọn cách nào? Hiệu hai bình phương mất ba phút, hợp khi khớp được một bình phương. Đặt t cũng ba phút, hợp với phương trình hồi quy. Hệ số bất định hai phút nếu đoán đúng hằng số. Ferrari của giáo trình khoảng tám phút, chỉ dùng khi đề bắt buộc hoặc các cách khác không được." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span><b>Cách 2</b> hoặc <b>Cách 3</b>. Dấu hiệu hồi quy: $\left(\dfrac ca\right)^2=d$ (ở đây $\left(\frac62\right)^2=9$ ✔).</div><div class="callout">Quy tắc: nhìn $9=3^2$ và $6=2\cdot3$ trước khi làm Ferrari.</div>`,
            say: "Kết luận cho bài này: chọn cách hai hoặc cách ba. Dấu hiệu nhận ra: với x mũ bốn cộng a x mũ ba cộng b x bình cộng c x cộng d, nếu c chia a, rồi bình phương, bằng d thì là hồi quy. Ở đây sáu chia hai bằng ba, ba bình bằng chín, đúng. Quy tắc chung: hãy nhìn quan hệ hệ số đầu và cuối trước khi làm Ferrari." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử lại (15 giây)</span>Tổng 4 nghiệm $=-2$, tích $=9$.</div><div class="box ex"><span class="lbl">Hồi quy (5 giây)</span>$x^4+ax^3+bx^2+cx+d$: kiểm $\left(\dfrac ca\right)^2=d$.</div>`,
            say: "Thử lại trong mười lăm giây: tổng bốn nghiệm phải bằng trừ hai, tích phải bằng chín. Kiểm tra hồi quy trong năm giây: lấy hệ số x chia hệ số x mũ ba, bình phương lên, so với hằng số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $-b=-(1-\sqrt2)=\sqrt2-1$: đừng quên đổi dấu cả cụm.<br>• Đặt $t=x+\dfrac3x$ thì $x^2+\dfrac9{x^2}=t^2-6$.<br>• Ferrari: số hạng cuối là $-q^2$, không phải $-q$.</div><div class="callout">$\Delta\lt0$ không có nghĩa là vô nghiệm: trên $\mathbb C$ vẫn đủ 4 nghiệm.</div>`,
            say: "Ba bẫy. Một: khi viết trừ b, đổi dấu cả cụm một trừ căn hai, được căn hai trừ một. Hai: đặt t bằng x cộng ba chia x thì phải trừ sáu, không phải trừ hai. Ba: trong Ferrari số hạng cuối là trừ q bình. Và nhớ: delta âm không có nghĩa là vô nghiệm, trên số phức vẫn đủ bốn nghiệm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Không có nghiệm hữu tỉ ⇒ tách hai tam thức.<br>② Thử khớp một bình phương: $(x^2+x+3)^2$.<br>③ Hồi quy: chia $x^2$, đặt $t=x+\dfrac3x$.<br>④ Ferrari: phương trình phụ $\alpha^2(p+\alpha^2)^2-4r\alpha^2-q^2=0$.</div>`,
            say: "Tổng kết bốn điều. Một: không có nghiệm hữu tỉ thì tách thành hai tam thức. Hai: thử khớp một bình phương rồi so phần chênh. Ba: nếu là hồi quy thì chia x bình và đặt t. Bốn: Ferrari luôn làm được, nhớ số hạng cuối của phương trình phụ là trừ q bình." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$x=\dfrac{\sqrt2-1\pm i\sqrt{9+2\sqrt2}}2$$$$x=\dfrac{-1-\sqrt2\pm i\sqrt{9-2\sqrt2}}2$$`,
            say: "Đáp số gồm bốn nghiệm. Hai nghiệm: căn hai trừ một, cộng trừ i căn của chín cộng hai căn hai, tất cả chia hai. Hai nghiệm: trừ một trừ căn hai, cộng trừ i căn của chín trừ hai căn hai, tất cả chia hai. Hẹn gặp em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
