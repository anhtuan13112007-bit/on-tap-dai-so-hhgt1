/* Video giải bài — Chương 0, d12: Dạng 12 — ví dụ mẫu (phân tích X^n ± 1 trên C rồi trên R) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d12"] = {
    id: "g-d12", title: "Dạng 12 — Phân tích đa thức trên ℂ và ℝ: đường tròn đơn vị, ghép cặp liên hợp", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 12 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Phân tích $X^4+1$ thành thừa số trên $\mathbb C$ rồi trên $\mathbb R$.</div>`,
            say: "Chào em. Đây là video về dạng mười hai của chương không: phân tích đa thức thành thừa số trên số phức rồi trên số thực. Ví dụ mẫu là phân tích x mũ bốn cộng một." },
          { html: R`<div class="chips"><span class="chip c1">trên $\mathbb C$: nhân tử bậc 1</span><span class="chip c2">trên $\mathbb R$: bậc 1 và bậc 2</span></div><div class="callout">Video này dạy <b>cả dạng</b> $X^n\pm1$: vẽ nghiệm trên đường tròn đơn vị, giữ nghiệm thực, ghép cặp liên hợp. Cuối video có thêm ví dụ $X^6-1$.</div>`,
            say: "Trên số phức, ta tách đến cùng thành nhân tử bậc một. Trên số thực, chỉ được dùng hệ số thực, nên có cả nhân tử bậc hai. Video này không chỉ giải một ví dụ, mà dạy công thức chung cho cả dạng x mũ n cộng trừ một: vẽ nghiệm trên đường tròn đơn vị rồi ghép cặp. Cuối video có thêm ví dụ x mũ sáu trừ một." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 và ba cách cho X⁴ + 1", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 12 — nhận ra</span>Đề có $X^n\pm1$, hoặc đa thức mà nghiệm là <b>căn của đơn vị</b>.</div><div class="callout">Từ khóa: “phân tích thành thừa số trên $\mathbb C$, trên $\mathbb R$”.</div>`,
            say: "Nhận diện. Thấy x mũ n cộng một hoặc trừ một, hoặc đa thức mà nghiệm là các căn của đơn vị, là biết ngay đây là dạng mười hai. Câu hỏi thường là phân tích thành thừa số trên số phức rồi trên số thực." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: nghiệm phức + ghép cặp — §2.5, §3.7</span></div><div class="chips"><span class="chip c2">Cách 2: thêm bớt $2X^2$</span></div><div class="chips"><span class="chip c3">Cách 3: $X^4+1=(X^2)^2-i^2$</span></div>`,
            say: "Riêng x mũ bốn cộng một có ba cách. Cách một: tìm bốn nghiệm phức rồi ghép cặp liên hợp, đây là cách tổng quát. Cách hai: thêm bớt hai x bình để tạo hiệu hai bình phương. Cách ba: coi x mũ bốn cộng một là x bình tất cả bình trừ i bình." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Căn bậc n, phân tích trên ℂ và ℝ", scenes: [
        { title: "Ba mảnh lý thuyết", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5 — Căn bậc $n$</span>$z=r(\cos\varphi+i\sin\varphi)\neq0$ có đúng $n$ căn bậc $n$:</div>$$w_k=\sqrt[n]r\,e^{\,i\frac{\varphi+2k\pi}n}$$<div class="callout">$k=0,1,\dots,n-1$; $e^{i\theta}=\cos\theta+i\sin\theta$.</div>`,
            say: "Lý thuyết thứ nhất, chương không, mục hai chấm năm. Một số phức khác không có đúng n căn bậc n: modul lấy căn bậc n của r, còn góc là phi cộng hai k pi rồi chia cho n, với k chạy từ không đến n trừ một. Các nghiệm cách đều nhau trên một đường tròn." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6 — Trên $\mathbb C$</span>Đa thức hệ số cao nhất $a_n$, nghiệm $c_1,\dots,c_n$:</div>$$P=a_n(X-c_1)\cdots(X-c_n)$$<div class="callout">Bậc $n$ ⇒ đúng $n$ nhân tử bậc 1 (kể cả bội).</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm sáu. Trên số phức, đa thức bậc n tách được thành hệ số cao nhất nhân tích của n nhân tử x trừ nghiệm. Nên trên số phức, bài toán chỉ còn là tìm đủ n nghiệm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.7 — Trên $\mathbb R$</span>Đa thức thực: nghiệm phức đi thành <b>cặp liên hợp</b>.</div>$$(X-e^{i\theta})(X-e^{-i\theta})$$$$=X^2-2\cos\theta\,X+1$$`,
            say: "Lý thuyết thứ ba, mục ba chấm bảy. Đa thức hệ số thực có nghiệm phức đi theo cặp liên hợp. Nhân cặp nghiệm e mũ i theta và e mũ trừ i theta lại: tổng hai nghiệm là hai cốt theta, tích bằng một, nên được tam thức x bình trừ hai cốt theta x cộng một, hệ số hoàn toàn thực." }
        ]}
      ]},

      /* ================= CẢ DẠNG ================= */
      { sec: "Cả dạng Xⁿ ± 1", title: "Bốn bước trên đường tròn đơn vị", scenes: [
        { title: "Công thức làm bài chung", kind: "concept", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Tìm góc: $X^n=1$ ⇒ $\theta=\dfrac{2k\pi}n$.</span></div><div class="step"><b class="n">2</b><span>$X^n=-1$ ⇒ $\theta=\dfrac{(2k+1)\pi}n$.</span></div>`,
            say: "Cả dạng có bốn bước. Bước một, tìm góc của nghiệm. Với x mũ n bằng một, số một có góc không, nên góc nghiệm là hai k pi chia n. Bước hai, với x mũ n bằng trừ một, số trừ một có góc pi, nên góc là hai k cộng một nhân pi, chia n." },
          { html: R`<div class="step"><b class="n">3</b><span>Vẽ $n$ điểm cách đều trên đường tròn đơn vị.</span></div><div class="step"><b class="n">4</b><span>Nghiệm thực ($\pm1$) giữ bậc 1; hai điểm đối xứng qua trục thực ghép thành bậc 2.</span></div>`,
            say: "Bước ba, vẽ n điểm cách đều nhau trên đường tròn đơn vị, mỗi điểm cách điểm kế tiếp một góc hai pi chia n. Bước bốn, điểm nằm trên trục thực, tức là một hoặc trừ một, cho nhân tử bậc một. Hai điểm đối xứng nhau qua trục thực là một cặp liên hợp, ghép thành một nhân tử bậc hai." },
          { html: R`<table class="mini"><tr><th>Đa thức</th><th>Góc nghiệm</th><th>Nghiệm thực</th></tr><tr><td>$X^n-1$</td><td>$\frac{2k\pi}n$</td><td>$1$; thêm $-1$ nếu $n$ chẵn</td></tr><tr><td>$X^n+1$</td><td>$\frac{(2k+1)\pi}n$</td><td>$-1$ nếu $n$ lẻ; không nếu $n$ chẵn</td></tr></table><div class="callout">Đếm: số nhân tử bậc 1 $+2\times$ số bậc 2 $=n$. Công thức tổng quát đầy đủ: video Bài 17.</div>`,
            say: "Bảng nhớ nghiệm thực. Với x mũ n trừ một, một luôn là nghiệm, và trừ một thêm vào khi n chẵn. Với x mũ n cộng một, trừ một là nghiệm khi n lẻ, còn n chẵn thì không có nghiệm thực. Luôn đếm: số nhân tử bậc một cộng hai lần số nhân tử bậc hai phải bằng n. Công thức tích tổng quát đầy đủ nằm trong video bài mười bảy." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Nghiệm và ghép cặp", title: "Vẽ bốn nghiệm của X⁴ + 1 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Giải $X^4=-1$, vẽ 4 nghiệm, ghép cặp liên hợp.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Viết trừ một dưới dạng lượng giác, tìm bốn góc nghiệm của x mũ bốn bằng trừ một, vẽ chúng lên đường tròn đơn vị, rồi ghép cặp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$-1=\cos\pi+i\sin\pi$</span></div>$$\theta_k=\dfrac{\pi+2k\pi}4$$$$\theta:\ \tfrac\pi4,\ \tfrac{3\pi}4,\ \tfrac{5\pi}4,\ \tfrac{7\pi}4$$`,
            say: "Bước một. Trừ một có modul một và góc pi, nên trừ một bằng cốt pi cộng i sin pi. Căn bậc bốn có modul một, góc bằng pi cộng hai k pi, tất cả chia bốn. Cho k bằng không, một, hai, ba được bốn góc: pi phần tư, ba pi phần tư, năm pi phần tư, bảy pi phần tư." },
          { html: R`<svg viewBox="0 0 200 200" style="display:block;margin:0 auto 8px;width:100%;max-width:230px" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="70"/><path d="M12 100H188M100 12V188" stroke-width=".6"/><path d="M149.5 50.5V149.5M50.5 50.5V149.5" stroke-dasharray="4 4"/><g fill="currentColor" stroke="none" font-size="12"><circle cx="149.5" cy="50.5" r="4"/><circle cx="50.5" cy="50.5" r="4"/><circle cx="50.5" cy="149.5" r="4"/><circle cx="149.5" cy="149.5" r="4"/><text x="158" y="42">45°</text><text x="42" y="42" text-anchor="end">135°</text><text x="42" y="166" text-anchor="end">−135°</text><text x="158" y="166">−45°</text></g></svg><div class="callout">$\tfrac{5\pi}4\equiv-\tfrac{3\pi}4$, $\tfrac{7\pi}4\equiv-\tfrac\pi4$: thành hai cặp $\pm\tfrac\pi4$, $\pm\tfrac{3\pi}4$.</div><div style="height:52px"></div>`,
            say: "Vẽ lên đường tròn đơn vị. Bốn điểm nằm ở các góc bốn mươi lăm độ, một trăm ba mươi lăm độ, âm một trăm ba mươi lăm độ và âm bốn mươi lăm độ. Năm pi phần tư trùng với trừ ba pi phần tư, bảy pi phần tư trùng với trừ pi phần tư. Nét đứt nối hai điểm liên hợp với nhau, được hai cặp." },
          { html: R`<div class="step"><b class="n">2</b><span>Giá trị nghiệm:</span></div>$$e^{\pm i\pi/4}=\dfrac{1\pm i}{\sqrt2}$$$$e^{\pm3i\pi/4}=\dfrac{-1\pm i}{\sqrt2}$$<div class="callout">Không có điểm nào trên trục thực ⇒ $X^4+1$ không có nghiệm thực.</div>`,
            say: "Bước hai. Tính giá trị: cặp pi phần tư là một cộng trừ i, chia căn hai. Cặp ba pi phần tư là trừ một cộng trừ i, chia căn hai. Trên hình không có điểm nào nằm trên trục thực, nghĩa là x mũ bốn cộng một không có nghiệm thực nào." },
          { html: R`<div class="step"><b class="n">3</b><span>Trên $\mathbb C$:</span></div>$$X^4+1=\left(X-\tfrac{1+i}{\sqrt2}\right)\left(X-\tfrac{1-i}{\sqrt2}\right)$$$$\cdot\left(X-\tfrac{-1+i}{\sqrt2}\right)\left(X-\tfrac{-1-i}{\sqrt2}\right)$$`,
            say: "Bước ba, kết quả trên số phức. Hệ số cao nhất là một, nên x mũ bốn cộng một bằng tích bốn nhân tử x trừ nghiệm: x trừ một cộng i chia căn hai, x trừ một trừ i chia căn hai, rồi hai nhân tử ứng với trừ một cộng trừ i chia căn hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Ghép cặp, dùng $X^2-2\cos\theta\,X+1$:</span></div>$$2\cos\tfrac\pi4=\sqrt2,\quad 2\cos\tfrac{3\pi}4=-\sqrt2$$$$X^4+1=(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$$`,
            say: "Bước bốn, ghép cặp để về số thực. Hai cốt pi phần tư bằng căn hai, hai cốt ba pi phần tư bằng trừ căn hai. Cặp đầu cho x bình trừ căn hai x cộng một. Cặp sau cho x bình cộng căn hai x cộng một. Đó là phân tích trên số thực." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Thêm bớt 2X²", title: "Hiệu hai bình phương (≈ 45 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Biến $X^4+1$ thành $U^2-V^2$ bằng cách thêm bớt một hạng tử.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Thêm bớt một hạng tử thích hợp để x mũ bốn cộng một trở thành hiệu hai bình phương, rồi tách ra.", wait: 60 },
          { html: R`$$X^4+1=(X^4+2X^2+1)-2X^2$$$$=(X^2+1)^2-(\sqrt2X)^2$$<div class="callout">$2X^2$ chính là phần còn thiếu để có $(X^2+1)^2$.</div>`,
            say: "Thêm rồi bớt hai x bình. Ba hạng tử đầu gộp thành bình phương của x bình cộng một, còn bớt hai x bình là bình phương của căn hai x. Lựa chọn hai x bình vì đó đúng là phần thiếu để thành bình phương." },
          { html: R`$$U^2-V^2=(U-V)(U+V)$$$$X^4+1=(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$$`,
            say: "Dùng hằng đẳng thức hiệu hai bình phương: U trừ V là x bình trừ căn hai x cộng một, U cộng V là x bình cộng căn hai x cộng một. Vậy ra ngay phân tích trên số thực, chỉ mất chừng bốn mươi lăm giây." },
          { html: R`$$X^2-\sqrt2X+1=0,\quad\Delta=-2$$$$X=\dfrac{\sqrt2\pm i\sqrt2}2$$$$X^2+\sqrt2X+1=0$$$$X=\dfrac{-\sqrt2\pm i\sqrt2}2$$`,
            say: "Muốn có dạng trên số phức thì giải tiếp từng tam thức. Tam thức đầu có delta bằng hai trừ bốn bằng trừ hai, nghiệm là căn hai cộng trừ i căn hai, chia hai. Tam thức sau nghiệm là trừ căn hai cộng trừ i căn hai, chia hai. Bốn nghiệm này trùng với cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — X⁴ + 1 = (X²)² − i²", title: "Tách qua số i trên ℂ (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Viết $1=-i^2$, tách thành $(X^2-i)(X^2+i)$, rồi tìm căn bậc hai của $\pm i$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Viết một thành trừ i bình để được hiệu hai bình phương trên số phức, rồi tìm căn bậc hai của i và của trừ i.", wait: 60 },
          { html: R`$$X^4+1=(X^2)^2-i^2$$$$=(X^2-i)(X^2+i)$$<div class="callout">Hai nhân tử này <b>chưa</b> có hệ số thực, không được dừng ở đây khi phân tích trên $\mathbb R$.</div>`,
            say: "Vì i bình bằng trừ một, ta có x mũ bốn cộng một bằng x bình tất cả bình trừ i bình, bằng x bình trừ i nhân x bình cộng i. Chú ý: hai nhân tử này có hệ số không thực, nên chưa phải đáp số trên số thực." },
          { html: R`<div class="step"><b class="n">1</b><span>$\left(\dfrac{1+i}{\sqrt2}\right)^2=\dfrac{2i}2=i$</span></div><div class="step"><b class="n">2</b><span>$\left(\dfrac{1-i}{\sqrt2}\right)^2=\dfrac{-2i}2=-i$</span></div>`,
            say: "Tìm căn bậc hai. Một cộng i chia căn hai, bình phương lên được hai i chia hai, bằng i. Nên căn bậc hai của i là cộng trừ một cộng i chia căn hai. Tương tự một trừ i chia căn hai bình phương bằng trừ i, nên căn bậc hai của trừ i là cộng trừ một trừ i chia căn hai." },
          { html: R`$$c_1=\dfrac{1+i}{\sqrt2},\quad c_2=\dfrac{1-i}{\sqrt2}$$$$X^4+1=(X-c_1)(X+c_1)$$$$\cdot(X-c_2)(X+c_2)$$`,
            say: "Đặt c một bằng một cộng i chia căn hai, c hai bằng một trừ i chia căn hai. Khi đó trên số phức, x mũ bốn cộng một là tích của x trừ c một, x cộng c một, x trừ c hai và x cộng c hai." },
          { html: R`$$(X-c_1)(X-c_2)=X^2-\sqrt2X+1$$$$(X+c_1)(X+c_2)=X^2+\sqrt2X+1$$<div class="callout">Ghép <b>liên hợp</b> $c_1,c_2$; không ghép $c_1$ với $-c_1$.</div>`,
            say: "Muốn về số thực, ghép hai nghiệm liên hợp: c một với c hai, tổng bằng căn hai, tích bằng một, được x bình trừ căn hai x cộng một. Cặp trừ c một, trừ c hai cho x bình cộng căn hai x cộng một. Đừng ghép c một với trừ c một, ra lại nhân tử có i." }
        ]}
      ]},

      /* ================= VÍ DỤ THÊM ================= */
      { sec: "Ví dụ thêm — X⁶ − 1", title: "Áp dụng công thức chung khi n chẵn", scenes: [
        { title: "Sáu nghiệm, hai thực, hai cặp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ví dụ thêm</span>Phân tích $X^6-1$ trên $\mathbb C$ rồi trên $\mathbb R$.</div>`,
            say: "Ví dụ thêm để luyện cả dạng: x mũ sáu trừ một. Em hãy dừng video và thử làm theo cách này trước, dùng đúng bốn bước: tìm góc, vẽ đường tròn, giữ nghiệm thực, ghép cặp.", wait: 90 },
          { html: R`$$\theta=\dfrac{2k\pi}6,\ k=0,\dots,5$$<svg viewBox="0 0 200 200" style="display:block;margin:0 auto 8px;width:100%;max-width:220px" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="70"/><path d="M12 100H188M100 12V188" stroke-width=".6"/><path d="M135 39.4V160.6M65 39.4V160.6" stroke-dasharray="4 4"/><g fill="currentColor" stroke="none" font-size="12"><circle cx="170" cy="100" r="4"/><circle cx="135" cy="39.4" r="4"/><circle cx="65" cy="39.4" r="4"/><circle cx="30" cy="100" r="4"/><circle cx="65" cy="160.6" r="4"/><circle cx="135" cy="160.6" r="4"/><text x="178" y="93">1</text><text x="22" y="93" text-anchor="end">−1</text><text x="141" y="29">60°</text><text x="59" y="29" text-anchor="end">120°</text><text x="141" y="177">−60°</text><text x="59" y="177" text-anchor="end">−120°</text></g></svg><div style="height:52px"></div>`,
            say: "Bước một và hai. Góc là hai k pi chia sáu, tức các góc không, sáu mươi, một trăm hai mươi, một trăm tám mươi độ, và hai góc đối xứng âm. Vẽ sáu điểm cách đều nhau. Có hai điểm nằm trên trục thực là một và trừ một, đúng như n chẵn." },
          { html: R`<div class="step"><b class="n">3</b><span>Trên $\mathbb C$:</span></div>$$X^6-1=(X-1)(X+1)$$$$\cdot\left(X-e^{i\pi/3}\right)\left(X-e^{-i\pi/3}\right)$$$$\cdot\left(X-e^{2i\pi/3}\right)\left(X-e^{-2i\pi/3}\right)$$`,
            say: "Trên số phức, ta được sáu nhân tử bậc một: x trừ một, x cộng một, rồi bốn nhân tử ứng với các nghiệm e mũ cộng trừ i pi phần ba và e mũ cộng trừ hai i pi phần ba." },
          { html: R`<div class="step"><b class="n">4</b><span>$2\cos60^\circ=1$, $2\cos120^\circ=-1$</span></div>$$X^6-1=(X-1)(X+1)$$$$\cdot(X^2-X+1)$$$$\cdot(X^2+X+1)$$<div class="callout">Đếm bậc: $1+1+2+2=6$ ✔</div>`,
            say: "Ghép cặp. Hai cốt sáu mươi độ bằng một, nên cặp đầu cho x bình trừ x cộng một. Hai cốt một trăm hai mươi độ bằng trừ một, nên cặp sau cho x bình cộng x cộng một. Kiểm số bậc: một cộng một cộng hai cộng hai bằng sáu, đủ." },
          { html: R`<div class="box ex"><span class="lbl">Đối chiếu bằng hằng đẳng thức</span></div>$$X^6-1=(X^3-1)(X^3+1)$$$$X^3+1=(X+1)(X^2-X+1)$$<div class="callout">$X^3+1$: $n=3$ lẻ ⇒ một nghiệm thực $-1$ và một cặp $\pm60^\circ$.</div>`,
            say: "Đối chiếu nhanh bằng hằng đẳng thức: x mũ sáu trừ một bằng x mũ ba trừ một nhân x mũ ba cộng một, rồi mỗi nhân tử tách tiếp, ra đúng kết quả trên. Đồng thời x mũ ba cộng một là ví dụ cho x mũ n cộng một với n lẻ: một nghiệm thực trừ một và một cặp góc sáu mươi độ." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>Nghiệm + ghép cặp</td><td>2 phút</td><td>mọi $n$</td></tr><tr><td>Thêm bớt $2X^2$</td><td>45 giây</td><td>riêng $X^4+1$</td></tr><tr><td>Qua số $i$</td><td>1,5 phút</td><td>hiểu cấu trúc trên $\mathbb C$</td></tr></table><div class="box sum"><span class="lbl">Nên chọn</span>Riêng $X^4+1$: <b>Cách 2</b>. Dạng $X^n\pm1$: <b>Cách 1</b>.</div>`,
            say: "Chọn cách nào? Nghiệm và ghép cặp mất hai phút, dùng cho mọi n. Thêm bớt hai x bình chỉ bốn mươi lăm giây, nhưng chỉ dành cho x mũ bốn cộng một. Cách qua số i một phút rưỡi, hay để hiểu. Kết luận: riêng x mũ bốn cộng một chọn cách hai; gặp x mũ n cộng trừ một tổng quát thì chọn cách một, vẽ đường tròn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Đếm bậc, thử X = 1 và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 10 giây</span>Thay $X=1$: $(2-\sqrt2)(2+\sqrt2)=2=1^4+1$ ✔<br>Đếm bậc: số bậc 1 $+2\times$ số bậc 2 $=n$.</div>`,
            say: "Hai mẹo thử lại trong mười giây. Một: thay x bằng một vào cả hai vế: vế phải là hai trừ căn hai nhân hai cộng căn hai, bằng bốn trừ hai là hai, đúng với một mũ bốn cộng một. Hai: đếm bậc, số nhân tử bậc một cộng hai lần số bậc hai phải bằng n." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• “$X^4+1$ không có nghiệm thực nên không tách được trên $\mathbb R$” — <b>sai</b>.<br>• Tam thức là $X^2-2\cos\theta X+1$: dấu <b>trừ</b>.<br>• Quên nghiệm $-1$ khi $n$ chẵn ở $X^n-1$.</div><div class="callout">Trên $\mathbb R$, đa thức bất khả quy có bậc tối đa là $2$.</div>`,
            say: "Ba bẫy. Một: nhiều bạn cho rằng x mũ bốn cộng một không có nghiệm thực nên không tách được trên số thực. Sai, vì trên số thực đa thức bậc từ ba trở lên đều tách được. Hai: tam thức ghép cặp có dấu trừ trước hai cốt theta. Ba: n chẵn thì x mũ n trừ một còn nghiệm trừ một, đừng quên." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Góc nghiệm: $\frac{2k\pi}n$ hoặc $\frac{(2k+1)\pi}n$.<br>② Vẽ đường tròn, giữ nghiệm thực.<br>③ Cặp $\pm\theta$: $X^2-2\cos\theta X+1$.<br>④ Đếm bậc, thử $X=1$.</div>`,
            say: "Tổng kết bốn điều. Một: góc nghiệm là hai k pi chia n, hoặc hai k cộng một nhân pi chia n. Hai: vẽ đường tròn đơn vị và giữ các nghiệm thực. Ba: mỗi cặp góc cộng trừ theta cho tam thức x bình trừ hai cốt theta x cộng một. Bốn: đếm bậc rồi thử x bằng một." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span>$\mathbb C$: $\left(X-\frac{1+i}{\sqrt2}\right)\left(X-\frac{1-i}{\sqrt2}\right)$<br>$\cdot\left(X-\frac{-1+i}{\sqrt2}\right)\left(X-\frac{-1-i}{\sqrt2}\right)$<br>$\mathbb R$: $(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$</div>`,
            say: "Đáp số. Trên số phức: tích bốn nhân tử x trừ các nghiệm cộng trừ một cộng trừ i chia căn hai. Trên số thực: x bình trừ căn hai x cộng một, nhân x bình cộng căn hai x cộng một. Em làm tiếp bài mười bảy để luyện cả sáu đa thức. Hẹn gặp em." }
        ]}
      ]}
    ]
  };
})();
