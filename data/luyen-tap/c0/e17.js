/* Video giải bài — Chương 0, e17: Bài 17 — Giáo trình (phân tích trên C rồi trên R) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e17"] = {
    id: "g-e17", title: "Bài 17 — Phân tích X⁴±1, X⁵±1, Xⁿ±1 thành thừa số trên ℂ và ℝ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 17 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Phân tích thành thừa số bậc 1 hay bậc 2 trên $\mathbb C$ rồi trên $\mathbb R$:<br>$X^4+1$, $\ X^4-1$, $\ X^5+1$,<br>$X^5-1$, $\ X^n+1$, $\ X^n-1$.</div>`,
            say: "Chào em. Đây là video bài mười bảy, chương không. Đề có sáu đa thức: x mũ bốn cộng trừ một, x mũ năm cộng trừ một, và x mũ n cộng trừ một. Mỗi đa thức phải phân tích trên số phức trước, rồi trên số thực." },
          { html: R`<div class="chips"><span class="chip c1">$\mathbb C$: mọi nhân tử bậc 1</span><span class="chip c2">$\mathbb R$: bậc 1 hoặc bậc 2</span></div><div class="callout">Bậc $n$ ⇒ trên $\mathbb C$ có đúng $n$ nhân tử bậc 1. Thứ tự giải: $X^4+1$, $X^4-1$, $X^5-1$, $X^5+1$, rồi tổng quát.</div>`,
            say: "Gạch chân hai điều. Trên số phức, mọi nhân tử phải bậc một. Trên số thực, được dùng nhân tử bậc hai không có nghiệm thực. Thầy giải theo thứ tự x mũ bốn cộng một, trừ một, rồi x mũ năm trừ một, cộng một, cuối cùng là trường hợp tổng quát." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 — căn của đơn vị", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 12</span>Nghiệm của $X^n-1$, $X^n+1$ nằm trên <b>đường tròn đơn vị</b>.</div><div class="chips"><span class="chip c1">vẽ nghiệm, ghép cặp</span><span class="chip c2">hằng đẳng thức</span><span class="chip c3">đặt $t=X+\frac1X$</span></div>`,
            say: "Nhận diện. Đây là dạng mười hai. Tất cả nghiệm của x mũ n cộng trừ một đều nằm trên đường tròn đơn vị. Cách chung là vẽ nghiệm rồi ghép cặp liên hợp. Riêng từng đa thức còn có đường tắt: hằng đẳng thức và đặt ẩn phụ t bằng x cộng một chia x." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Ba công cụ", scenes: [
        { title: "Căn bậc n, phân tích trên ℂ và ℝ", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5</span></div>$$X^n=1\Rightarrow X=e^{2k\pi i/n}$$$$X^n=-1\Rightarrow X=e^{(2k+1)\pi i/n}$$<div class="callout">$k=0,\dots,n-1$; $\ e^{i\theta}=\cos\theta+i\sin\theta$.</div>`,
            say: "Công cụ một, mục hai chấm năm: căn bậc n. Nghiệm của x mũ n bằng một có góc hai k pi chia n. Nghiệm của x mũ n bằng trừ một có góc hai k cộng một nhân pi, chia n. Với k chạy từ không đến n trừ một, ta được đủ n nghiệm cách đều nhau." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6, §3.7</span>$\mathbb C$: $P=a_n\prod(X-c_k)$. $\ \mathbb R$: nghiệm không thực đi thành cặp liên hợp.</div>$$(X-e^{i\theta})(X-e^{-i\theta})$$$$=X^2-2\cos\theta\,X+1$$`,
            say: "Công cụ hai, mục ba chấm sáu và ba chấm bảy. Trên số phức, đa thức là tích hệ số cao nhất với các x trừ nghiệm. Trên số thực, hai nghiệm liên hợp gộp lại thành tam thức x bình trừ hai cốt theta x cộng một." },
          { html: R`<div class="box def"><span class="lbl">Giá trị cần nhớ</span></div>$$\cos72^\circ=\dfrac{\sqrt5-1}4$$$$\cos144^\circ=-\dfrac{\sqrt5+1}4$$<div class="callout">Ngũ giác đều: nếu quên thì tìm lại bằng cách đặt $t=X+\frac1X$ (Cách 2 cho $X^5-1$).</div>`,
            say: "Công cụ ba, hai giá trị lượng giác cho ngũ giác đều: cốt bảy mươi hai độ bằng căn năm trừ một chia bốn, cốt một trăm bốn mươi bốn độ bằng trừ căn năm cộng một chia bốn. Nếu em quên, đừng lo, cách đại số ở phần sau sẽ tự tìm ra hai số này." }
        ]}
      ]},

      /* ================= X^4+1 ================= */
      { sec: "X⁴ + 1 — Cách 2: Thêm bớt 2X²", title: "Đường nhanh nhất (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — X⁴ + 1</span>Thêm bớt $2X^2$, rồi giải hai tam thức để có dạng trên $\mathbb C$.</div>`,
            say: "Đa thức thứ nhất, x mũ bốn cộng một. Em hãy dừng video và thử làm theo cách này trước: thêm bớt hai x bình để được hiệu hai bình phương, sau đó giải hai tam thức để có dạng trên số phức.", wait: 60 },
          { html: R`$$X^4+1=(X^2+1)^2-(\sqrt2X)^2$$$$\mathbb R:\ (X^2-\sqrt2X+1)$$$$\cdot(X^2+\sqrt2X+1)$$`,
            say: "Thêm và bớt hai x bình: được bình phương của x bình cộng một trừ bình phương của căn hai x. Tách hiệu hai bình phương: x bình trừ căn hai x cộng một, nhân x bình cộng căn hai x cộng một. Đây là đáp số trên số thực." },
          { html: R`<div class="box ex"><span class="lbl">Trên $\mathbb C$</span>Nghiệm $\dfrac{\pm\sqrt2\pm i\sqrt2}2$:</div>$$X^4+1=\prod_{k=0}^3\left(X-e^{i(2k+1)\pi/4}\right)$$`,
            say: "Mỗi tam thức có delta bằng trừ hai, nghiệm là cộng trừ căn hai cộng trừ i căn hai, tất cả chia hai. Vậy trên số phức có bốn nhân tử x trừ e mũ i nhân hai k cộng một pi phần tư, với k từ không đến ba." }
        ]}
      ]},

      { sec: "X⁴ + 1 — Cách 1 và 3: Đối chiếu", title: "Vẽ nghiệm, hoặc dùng i (≈ 2 phút)", scenes: [
        { title: "Cùng đáp số, hai góc nhìn", kind: "practice", steps: [
          { html: R`<div class="box def"><span class="lbl">Cách 1 — nghiệm và ghép cặp</span>Góc $\pm45^\circ,\ \pm135^\circ$, không có nghiệm thực.</div>$$2\cos45^\circ=\sqrt2,\ 2\cos135^\circ=-\sqrt2$$<div class="callout">Ra đúng hai tam thức trên.</div>`,
            say: "Cách một: bốn nghiệm có góc cộng trừ bốn mươi lăm độ và cộng trừ một trăm ba mươi lăm độ, không nghiệm nào nằm trên trục thực. Hai cốt bốn mươi lăm độ bằng căn hai, hai cốt một trăm ba mươi lăm độ bằng trừ căn hai, nên ghép cặp được đúng hai tam thức vừa rồi." },
          { html: R`<div class="box def"><span class="lbl">Cách 3 — dùng $i$</span></div>$$X^4+1=(X^2-i)(X^2+i)$$<div class="callout">Căn của $\pm i$: $\pm\frac{1+i}{\sqrt2}$, $\pm\frac{1-i}{\sqrt2}$. Ghép liên hợp để về $\mathbb R$.</div>`,
            say: "Cách ba: viết x mũ bốn cộng một bằng x bình trừ i nhân x bình cộng i. Căn bậc hai của i là cộng trừ một cộng i chia căn hai, của trừ i là cộng trừ một trừ i chia căn hai. Lại được bốn nghiệm như trên; ghép hai nghiệm liên hợp để về số thực." }
        ]}
      ]},

      /* ================= X^4-1 ================= */
      { sec: "X⁴ − 1 — Cách 1: Hiệu hai bình phương", title: "Hai lần hằng đẳng thức (≈ 20 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — X⁴ − 1</span>Tách bằng hằng đẳng thức, rồi tách tiếp trên $\mathbb C$.</div>`,
            say: "Đa thức thứ hai, x mũ bốn trừ một. Em hãy dừng video và thử làm theo cách này trước, chỉ cần hằng đẳng thức hiệu hai bình phương.", wait: 45 },
          { html: R`$$X^4-1=(X^2-1)(X^2+1)$$$$=(X-1)(X+1)(X^2+1)$$<div class="callout">$X^2+1$ không có nghiệm thực: đây là đáp số trên $\mathbb R$.</div>`,
            say: "Lần một: x mũ bốn trừ một bằng x bình trừ một nhân x bình cộng một. Lần hai: x bình trừ một bằng x trừ một nhân x cộng một. Còn x bình cộng một không có nghiệm thực nên giữ nguyên. Vậy trên số thực có hai nhân tử bậc một và một nhân tử bậc hai." },
          { html: R`$$\mathbb C:\ (X-1)(X+1)$$$$\cdot(X-i)(X+i)$$<div class="callout">Kiểm góc: $0^\circ,180^\circ,\pm90^\circ$ — đúng bốn đỉnh hình vuông.</div>`,
            say: "Trên số phức, x bình cộng một tách thành x trừ i nhân x cộng i. Vậy có bốn nhân tử: x trừ một, x cộng một, x trừ i, x cộng i. Kiểm lại bằng góc: không, một trăm tám mươi, cộng trừ chín mươi độ, đúng bốn đỉnh một hình vuông." }
        ]}
      ]},

      /* ================= X^5-1 ================= */
      { sec: "X⁵ − 1 — Cách 1: Đường tròn đơn vị", title: "Một nghiệm thực, hai cặp (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — X⁵ − 1</span>Vẽ 5 nghiệm, giữ nghiệm thực, ghép 2 cặp.</div>`,
            say: "Đa thức thứ ba, x mũ năm trừ một. Em hãy dừng video và thử làm theo cách này trước: vẽ năm nghiệm trên đường tròn đơn vị, giữ nghiệm thực, rồi ghép hai cặp liên hợp.", wait: 75 },
          { html: R`<svg viewBox="0 0 200 200" style="display:block;margin:0 auto 8px;width:100%;max-width:220px" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="70"/><path d="M12 100H188M100 12V188" stroke-width=".6"/><path d="M121.6 33.4V166.6M43.4 58.9V141.1" stroke-dasharray="4 4"/><g fill="currentColor" stroke="none" font-size="12"><circle cx="170" cy="100" r="4"/><circle cx="121.6" cy="33.4" r="4"/><circle cx="43.4" cy="58.9" r="4"/><circle cx="43.4" cy="141.1" r="4"/><circle cx="121.6" cy="166.6" r="4"/><text x="178" y="93">1</text><text x="126" y="24">72°</text><text x="36" y="52" text-anchor="end">144°</text><text x="36" y="157" text-anchor="end">−144°</text><text x="126" y="182">−72°</text></g></svg><div style="height:52px"></div>`,
            say: "Năm nghiệm cách nhau bảy mươi hai độ. Chúng ở các góc không, bảy mươi hai, một trăm bốn mươi bốn, âm một trăm bốn mươi bốn và âm bảy mươi hai độ. Chỉ có số một nằm trên trục thực. Hai đường nét đứt nối hai cặp liên hợp." },
          { html: R`$$\mathbb C:\ X^5-1=\prod_{k=0}^4\left(X-e^{2k\pi i/5}\right)$$<div class="callout">Năm nghiệm: $1,\ e^{\pm2\pi i/5},\ e^{\pm4\pi i/5}$.</div>`,
            say: "Trên số phức, x mũ năm trừ một là tích năm nhân tử x trừ e mũ hai k pi i chia năm, với k từ không đến bốn. Năm nghiệm là một và hai cặp liên hợp ứng với góc bảy mươi hai độ và một trăm bốn mươi bốn độ." },
          { html: R`$$2\cos72^\circ=\dfrac{\sqrt5-1}2$$$$2\cos144^\circ=-\dfrac{\sqrt5+1}2$$<div class="callout">Thay vào $X^2-2\cos\theta\,X+1$: chú ý dấu trừ.</div>`,
            say: "Nhân đôi hai cốt đã nhớ: hai cốt bảy mươi hai độ bằng căn năm trừ một chia hai, còn hai cốt một trăm bốn mươi bốn độ bằng trừ căn năm cộng một chia hai. Khi thay vào tam thức phải trừ đi giá trị đó, nên dấu đổi." },
          { html: R`$$X^5-1=(X-1)$$$$\cdot\left(X^2-\dfrac{\sqrt5-1}2X+1\right)$$$$\cdot\left(X^2+\dfrac{\sqrt5+1}2X+1\right)$$`,
            say: "Kết quả trên số thực gồm ba nhân tử. Thứ nhất: x trừ một. Thứ hai: x bình trừ căn năm trừ một chia hai nhân x cộng một. Thứ ba: x bình cộng căn năm cộng một chia hai nhân x cộng một. Đếm bậc: một cộng hai cộng hai bằng năm." }
        ]}
      ]},

      { sec: "X⁵ − 1 — Cách 2: Đặt t = X + 1/X", title: "Đại số, không cần nhớ cos 72° (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`$$X^5-1=(X-1)$$$$\cdot(X^4+X^3+X^2+X+1)$$<div class="callout">Nghiệm của nhân tử thứ hai khác $0$, nên chia được cho $X^2$.</div>`,
            say: "Cách hai, không cần nhớ cốt bảy mươi hai độ. Rút x trừ một trước: x mũ năm trừ một bằng x trừ một nhân x mũ bốn cộng x mũ ba cộng x bình cộng x cộng một. Nhân tử bậc bốn có nghiệm khác không, nên được chia cho x bình." },
          { html: R`<div class="step"><b class="n">1</b><span>Chia cho $X^2$, đặt $t=X+\frac1X$:</span></div>$$X^2+\dfrac1{X^2}=t^2-2$$$$X^4+X^3+X^2+X+1$$$$=X^2(t^2+t-1)$$`,
            say: "Chia cho x bình được x bình cộng x cộng một cộng một chia x cộng một chia x bình. Đặt t bằng x cộng một chia x thì x bình cộng một chia x bình bằng t bình trừ hai. Vậy đa thức bậc bốn bằng x bình nhân t bình cộng t trừ một." },
          { html: R`<div class="step"><b class="n">2</b><span>$t^2+t-1=0$:</span></div>$$t_{1,2}=\dfrac{-1\pm\sqrt5}2$$<div class="callout">$X^2(t-t_1)(t-t_2)$ $=(X^2-t_1X+1)(X^2-t_2X+1)$</div>`,
            say: "Giải t bình cộng t trừ một bằng không được t bằng trừ một cộng trừ căn năm, chia hai. Mỗi nhân tử t trừ t một nhân với x thì thành x bình trừ t một x cộng một. Vậy ta được hai tam thức ngay, và t một bằng hai cốt bảy mươi hai độ." },
          { html: R`$$t_1=\tfrac{\sqrt5-1}2:\ X^2-\tfrac{\sqrt5-1}2X+1$$$$t_2=-\tfrac{\sqrt5+1}2:\ X^2+\tfrac{\sqrt5+1}2X+1$$<div class="box ex"><span class="lbl">Bonus</span>$\cos72^\circ=t_1/2=\dfrac{\sqrt5-1}4$</div>`,
            say: "Thay t một bằng căn năm trừ một chia hai được tam thức có dấu trừ. Thay t hai được tam thức có dấu cộng, trùng với cách một. Và tiện thể suy ra cốt bảy mươi hai độ bằng căn năm trừ một chia bốn." }
        ]}
      ]},

      /* ================= X^5+1 ================= */
      { sec: "X⁵ + 1 — Cách 3: Thay X bằng −X", title: "Suy ra từ X⁵ − 1 (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — X⁵ + 1</span>Thay $X$ bằng $-X$ trong phân tích của $X^5-1$.</div>`,
            say: "Đa thức thứ tư, x mũ năm cộng một. Em hãy dừng video và thử làm theo cách này trước: thay x bằng trừ x trong kết quả của x mũ năm trừ một, không cần vẽ lại.", wait: 45 },
          { html: R`$$X^5+1=-\bigl((-X)^5-1\bigr)$$<div class="callout">Vì $(-X)^5=-X^5$.</div>`,
            say: "Vì trừ x mũ năm bằng trừ x mũ năm, ta có x mũ năm cộng một bằng đối của trừ x mũ năm trừ một. Vậy chỉ việc thay x bằng trừ x vào ba nhân tử đã có, rồi đổi dấu." },
          { html: R`<div class="step"><b class="n">1</b><span>$-(-X-1)=X+1$</span></div><div class="step"><b class="n">2</b><span>Trong tam thức, chỉ hạng tử $X$ đổi dấu.</span></div>$$X^5+1=(X+1)$$$$\cdot\left(X^2+\tfrac{\sqrt5-1}2X+1\right)$$$$\cdot\left(X^2-\tfrac{\sqrt5+1}2X+1\right)$$`,
            say: "Nhân tử trừ x trừ một nhân với dấu trừ ngoài thành x cộng một. Trong mỗi tam thức, x bình và số một không đổi, chỉ hạng tử bậc một đổi dấu. Nên được x cộng một, nhân x bình cộng căn năm trừ một chia hai x cộng một, nhân x bình trừ căn năm cộng một chia hai x cộng một." },
          { html: R`<div class="box ex"><span class="lbl">Đường tròn</span>$X^5+1$: góc $180^\circ$, $\pm36^\circ$, $\pm108^\circ$.</div>$$\mathbb C:\ \prod_{k=0}^4\left(X-e^{(2k+1)\pi i/5}\right)$$<div class="callout">$2\cos36^\circ=\frac{1+\sqrt5}2$, $\ 2\cos108^\circ=\frac{1-\sqrt5}2$ ✔</div>`,
            say: "Đối chiếu trên đường tròn: các góc là một trăm tám mươi, cộng trừ ba mươi sáu và cộng trừ một trăm lẻ tám độ. Trên số phức, x mũ năm cộng một là tích năm nhân tử x trừ e mũ hai k cộng một pi i chia năm. Hai cốt ba mươi sáu độ bằng một cộng căn năm chia hai, khớp tam thức có dấu trừ." }
        ]}
      ]},

      /* ================= X^n-1, X^n+1 ================= */
      { sec: "Xⁿ − 1 — Cách 1: Đếm nghiệm thực rồi ghép", title: "Phân biệt n lẻ và n chẵn (≈ 5 phút)", scenes: [
        { title: "Công thức và cận của tích", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Xⁿ ± 1</span>Viết dạng trên $\mathbb C$, rồi trên $\mathbb R$ (tách $n$ chẵn, $n$ lẻ). Chú ý cận của tích.</div>`,
            say: "Hai đa thức cuối, x mũ n trừ một và cộng một. Em hãy dừng video và thử làm theo cách này trước: viết dạng trên số phức, rồi trên số thực, tách trường hợp n chẵn và n lẻ, và chú ý cận trên của tích.", wait: 90 },
          { html: R`$$\mathbb C:\ X^n-1=\prod_{k=0}^{n-1}\left(X-e^{2k\pi i/n}\right)$$<div class="callout">Cặp liên hợp ứng với góc $\theta=\frac{2k\pi}n$ nằm trong $(0,\pi)$, tức $1\le k\lt\frac n2$.</div>`,
            say: "Trên số phức, tích của n nhân tử x trừ e mũ hai k pi i chia n, k từ không đến n trừ một. Trên số thực, mỗi cặp liên hợp chỉ lấy một lần: góc theta nằm giữa không và pi, nên k chạy từ một đến nhỏ hơn n chia hai." },
          { html: R`<div class="box ex"><span class="lbl">$n$ lẻ: nghiệm thực chỉ $1$</span></div>$$(X-1)\prod_{k=1}^{(n-1)/2}q_k$$<div class="callout">$q_k=X^2-2\cos\frac{2k\pi}n\,X+1$. $\ $Bậc: $1+2\cdot\frac{n-1}2=n$ ✔</div>`,
            say: "Nếu n lẻ, chỉ có một nghiệm thực là một. Các k thỏa một đến nhỏ hơn n chia hai là từ một đến n trừ một chia hai. Vậy x mũ n trừ một bằng x trừ một nhân tích các tam thức x bình trừ hai cốt hai k pi chia n x cộng một. Đếm bậc được n." },
          { html: R`<div class="box ex"><span class="lbl">$n$ chẵn: nghiệm thực $1$ và $-1$</span></div>$$(X-1)(X+1)\prod_{k=1}^{n/2-1}q_k$$<div class="callout">$k=\frac n2$ cho góc $\pi$, tức $-1$: tách riêng.<br>Bậc: $2+2\left(\frac n2-1\right)=n$ ✔</div>`,
            say: "Nếu n chẵn thì k bằng n chia hai cho góc đúng bằng pi, ứng với nghiệm trừ một, không thuộc cặp nào. Nên tách riêng x cộng một, còn tích chỉ chạy đến n chia hai trừ một. Đếm bậc: hai cộng hai nhân n chia hai trừ một, đúng bằng n." }
        ]}
      ]},

      { sec: "Xⁿ + 1 — Cách 1: Đếm nghiệm thực rồi ghép", title: "Phân biệt n chẵn và n lẻ (≈ 4 phút)", scenes: [
        { title: "Công thức và cận của tích", kind: "concept", steps: [
          { html: R`$$\mathbb C:\ X^n+1=\prod_{k=0}^{n-1}\left(X-e^{(2k+1)\pi i/n}\right)$$<div class="callout">Cặp ứng với góc $\theta=\frac{(2k+1)\pi}n\in(0,\pi)$: $\ 0\le k\lt\frac{n-1}2$.</div>`,
            say: "Với x mũ n cộng một, trên số phức là tích n nhân tử x trừ e mũ hai k cộng một pi i chia n. Cặp liên hợp ứng với góc theta nhỏ hơn pi, tức hai k cộng một nhỏ hơn n, nên k chạy từ không đến nhỏ hơn n trừ một chia hai." },
          { html: R`<div class="box ex"><span class="lbl">$n$ chẵn: không có nghiệm thực</span></div>$$\prod_{k=0}^{n/2-1}r_k$$<div class="callout">$r_k=X^2-2\cos\frac{(2k+1)\pi}n\,X+1$.<br>Bậc $2\cdot\frac n2=n$ ✔</div>`,
            say: "Nếu n chẵn thì góc hai k cộng một pi chia n không bao giờ bằng pi, nên không có nghiệm thực. Toàn bộ là tam thức, k chạy từ không đến n chia hai trừ một, mỗi tam thức là x bình trừ hai cốt góc ấy x cộng một." },
          { html: R`<div class="box ex"><span class="lbl">$n$ lẻ: nghiệm thực $-1$</span></div>$$(X+1)\prod_{k=0}^{(n-3)/2}r_k$$<div class="callout">$k=\frac{n-1}2$ cho góc $\pi$. Bậc $1+2\cdot\frac{n-1}2=n$ ✔</div>`,
            say: "Nếu n lẻ, k bằng n trừ một chia hai cho góc đúng bằng pi, chính là nghiệm trừ một. Tách x cộng một ra, tích còn lại chạy từ không đến n trừ ba chia hai. Đếm bậc: một cộng hai nhân n trừ một chia hai bằng n." },
          { html: R`<div class="box ex"><span class="lbl">Thử $n=3$</span></div>$$X^3+1=(X+1)\,r_0$$$$r_0=X^2-2\cos60^\circ X+1$$$$=X^2-X+1$$`,
            say: "Thử với n bằng ba: n lẻ, k chạy đúng một giá trị là không. Góc là pi chia ba, sáu mươi độ, hai cốt bằng một, nên tam thức là x bình trừ x cộng một. Tích với x cộng một đúng là x mũ ba cộng một, công thức khớp." }
        ]}
      ]},

      { sec: "Xⁿ + 1 — Cách 2: Từ X²ⁿ − 1", title: "Mẹo để nhớ góc lẻ (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`$$X^{2n}-1=(X^n-1)(X^n+1)$$<div class="callout">Nghiệm của $X^n+1$ $=$ căn bậc $2n$ của $1$ mà <b>không</b> là căn bậc $n$: góc $\frac{m\pi}n$, $m$ lẻ.</div>`,
            say: "Cách hai cho x mũ n cộng một, để nhớ góc. Ta có x mũ hai n trừ một bằng x mũ n trừ một nhân x mũ n cộng một. Nghiệm của x mũ n cộng một là các căn bậc hai n của một mà không phải căn bậc n, tức góc m pi chia n với m lẻ. Không cần thuộc riêng công thức này." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Đa thức</th><th>Cách tốt nhất</th><th>Thời gian</th></tr><tr><td>$X^4+1$</td><td>thêm bớt $2X^2$</td><td>1 phút</td></tr><tr><td>$X^4-1$</td><td>hằng đẳng thức</td><td>20 giây</td></tr><tr><td>$X^5-1$</td><td>đường tròn</td><td>3 phút</td></tr><tr><td>$X^5+1$</td><td>thay $-X$</td><td>30 giây</td></tr><tr><td>$X^n\pm1$</td><td>đường tròn</td><td>5 phút</td></tr></table>`,
            say: "Chọn cách nào? x mũ bốn cộng một: thêm bớt hai x bình, một phút. x mũ bốn trừ một: hằng đẳng thức, hai mươi giây. x mũ năm trừ một: đường tròn đơn vị hoặc đặt t, chừng ba phút. x mũ năm cộng một: thay x bằng trừ x, ba mươi giây. Trường hợp tổng quát: đường tròn đơn vị." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span><b>Vẽ đường tròn đơn vị</b> và ghép cặp dùng được cho cả sáu câu. Riêng $X^4\pm1$ dùng hằng đẳng thức.</div><div class="callout">Quy tắc: có $X^n\pm1$ ⇒ nghĩ ngay góc $\frac{2k\pi}n$ hoặc $\frac{(2k+1)\pi}n$.</div>`,
            say: "Kết luận: cách dùng được cho cả sáu câu là vẽ đường tròn đơn vị rồi ghép cặp. Riêng x mũ bốn cộng trừ một thì dùng hằng đẳng thức nhanh hơn. Quy tắc chung: thấy x mũ n cộng trừ một, nghĩ ngay đến các góc hai k pi chia n hoặc hai k cộng một pi chia n." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Đếm bậc, thử X = 1 và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử $X=1$ cho $X^5+1$</span></div>$$2\left(2+\tfrac{\sqrt5-1}2\right)$$$$\cdot\left(2-\tfrac{\sqrt5+1}2\right)$$$$=2\cdot\tfrac{(3+\sqrt5)(3-\sqrt5)}4=2\ ✔$$<div class="callout">Đếm bậc $X^5\pm1$ trên $\mathbb R$: $1+2+2=5$.</div>`,
            say: "Hai cách thử. Một: đếm bậc. Hai: thay x bằng một. Với x mũ năm cộng một, vế trái bằng hai. Vế phải là hai nhân, hai cộng căn năm trừ một chia hai, nhân, hai trừ căn năm cộng một chia hai. Hai ngoặc là ba cộng căn năm chia hai và ba trừ căn năm chia hai, nhân lại bằng một, nên tích bằng hai, đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $X^n-1$ trên $\mathbb R$ mà không tách $n$ chẵn, $n$ lẻ.<br>• Tam thức là $X^2-2\cos\theta X+1$: dấu <b>trừ</b>.<br>• Cận của tích: góc $0$ và $\pi$ không ghép cặp.</div>`,
            say: "Ba bẫy. Một: viết công thức x mũ n trừ một trên số thực mà không phân biệt n chẵn và n lẻ. Hai: quên dấu trừ trước hai cốt theta trong tam thức. Ba: cho cận của tích chạy cả góc không hoặc pi, dẫn đến thừa nhân tử. Góc không và pi không ghép cặp với ai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>$X^4+1=(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$<br>$X^4-1=(X-1)(X+1)(X^2+1)$<br>Cặp góc $\pm\theta$: $X^2-2\cos\theta X+1$.</div>`,
            say: "Tổng kết. x mũ bốn cộng một là tích hai tam thức với căn hai. x mũ bốn trừ một là x trừ một, x cộng một, x bình cộng một. Mỗi cặp góc cộng trừ theta cho tam thức x bình trừ hai cốt theta x cộng một." },
          { html: R`<div class="box q"><span class="lbl">Đáp số trên $\mathbb R$</span></div>$$X^5-1=(X-1)$$$$\cdot(X^2-aX+1)(X^2-bX+1)$$$$X^5+1=(X+1)$$$$\cdot(X^2+aX+1)(X^2+bX+1)$$<div class="callout">$a=\frac{\sqrt5-1}2$, $\ b=-\frac{\sqrt5+1}2$. $X^n\pm1$: tích trên, tách $n$ chẵn – lẻ.</div>`,
            say: "Đáp số cho x mũ năm: đặt a bằng căn năm trừ một chia hai, b bằng trừ căn năm cộng một chia hai. Khi đó x mũ năm trừ một là x trừ một nhân hai tam thức với hệ số trừ a và trừ b; còn x mũ năm cộng một đổi dấu thành cộng a, cộng b. Với n tổng quát, dùng các tích vừa lập, tách n chẵn, lẻ. Hẹn gặp em." }
        ]}
      ]}
    ]
  };
})();
