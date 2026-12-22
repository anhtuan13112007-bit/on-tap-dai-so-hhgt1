/* Video giải bài — Chương 0, e2: Bài 2 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e2"] = {
    id: "g-e2", title: "Bài 2 — Tìm modul và argument của bốn số phức: góc phần tư, de Moivre và nửa góc", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 2 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm modul và argument:<br>1) $-1+i$<br>2) $-1-i\sqrt3$<br>3) $\left(\dfrac{1+i\sqrt3}{1-i}\right)^{20}$<br>4) $(1+\cos\varphi+i\sin\varphi)^n$</div>`,
            say: "Chào em. Đây là video bài hai của chương không. Đề yêu cầu tìm modul và argument của bốn số phức. Câu một: trừ một cộng i. Câu hai: trừ một trừ i căn ba. Câu ba: phân thức mũ hai mươi. Câu bốn: một cộng cô sin phi cộng i sin phi, tất cả mũ n." },
          { html: R`<div class="chips"><span class="chip c1">1, 2: số cụ thể</span><span class="chip c2">3: thương + mũ</span><span class="chip c3">4: có tham số $\varphi$, $n$</span></div><div class="callout">Câu 4 khó nhất: modul phải <b>không âm</b>, nên phải xét dấu của $\cos\frac\varphi2$.</div>`,
            say: "Gạch chân: câu một, câu hai là số cụ thể, chỉ cần xem góc phần tư. Câu ba có thương và lũy thừa, nên làm bằng lượng giác. Câu bốn có tham số phi và số mũ n, đây là câu hay mất điểm nhất, vì modul là số không âm, ta phải xét dấu của cô sin phi trên hai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 — modul, argument", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 2</span>$r=\sqrt{a^2+b^2}$; $\cos\varphi=\frac ar$, $\sin\varphi=\frac br$; $\arg z\in(-\pi,\pi]$.<br>Thương, lũy thừa: nhân modul, cộng góc.</div>`,
            say: "Cả bài thuộc dạng hai: tìm modul và argument. Công thức gốc: modul là căn của a bình cộng b bình, góc phi có cô sin bằng a chia r và sin bằng b chia r. Argument chính nằm trong khoảng từ trừ pi đến pi. Gặp thương và lũy thừa thì nhân modul, cộng góc." },
          { html: R`<div class="chips"><span class="chip c1">1, 2: góc phần tư · phép quay</span></div><div class="chips"><span class="chip c2">3: lượng giác · đại số</span></div><div class="chips"><span class="chip c3">4: nhân đôi · nửa góc · hình thoi</span></div>`,
            say: "Thầy sẽ làm mỗi câu bằng vài cách. Câu một, hai: xem góc phần tư, hoặc đưa về số quen bằng phép quay. Câu ba: lượng giác hoặc đại số. Câu bốn: công thức nhân đôi, đặt nửa góc ra ngoài, hoặc hình học hình thoi. Cuối cùng ta xét các trường hợp của cô sin phi trên hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Cho từng cách", scenes: [
        { title: "Modul, argument, quay", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §2.3</span>$z=r(\cos\varphi+i\sin\varphi)$, viết gọn $re^{i\varphi}$.<br>$\operatorname{Arg}z=\arg z+2k\pi$.</div><div class="box ex"><span class="lbl">Góc phần tư</span>$\tan\alpha=\left|\frac ba\right|$; I: $\alpha$; II: $\pi-\alpha$; III: $-\pi+\alpha$; IV: $-\alpha$.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm ba. Số phức viết dưới dạng lượng giác r nhân cô sin phi cộng i sin phi, viết gọn là r e mũ i phi. Arg chữ hoa gồm mọi argument, bằng giá trị chính cộng hai k pi. Tìm giá trị chính: lấy góc nhọn an pha rồi nhìn góc phần tư." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.4</span>Nhân: nhân modul, cộng góc. Chia: chia modul, trừ góc. $(re^{i\varphi})^n=r^ne^{in\varphi}$.</div><div class="callout">Nhân với $i$ là quay góc $\frac\pi2$; nhân với $-1$ là quay góc $\pi$.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm bốn. Nhân hai số phức thì nhân modul, cộng góc; chia thì chia modul, trừ góc. Lũy thừa theo de Moivre. Đặc biệt nhân với i nghĩa là quay thêm góc pi trên hai, còn nhân với trừ một là quay thêm góc pi, modul không đổi." },
          { html: R`<div class="box def"><span class="lbl">Toán lớp 11 — cho câu 4</span></div>$$1+\cos\varphi=2\cos^2\tfrac\varphi2$$$$\sin\varphi=2\sin\tfrac\varphi2\cos\tfrac\varphi2$$<div class="box def"><span class="lbl">Euler</span>$e^{i\theta}+e^{-i\theta}=2\cos\theta$</div>`,
            say: "Lý thuyết cho câu bốn. Hai công thức nhân đôi của lớp mười một: một cộng cô sin phi bằng hai cô sin bình phi trên hai, và sin phi bằng hai sin phi trên hai nhân cô sin phi trên hai. Thêm công thức Euler: e mũ i thê ta cộng e mũ trừ i thê ta bằng hai cô sin thê ta." }
        ]}
      ]},

      /* ================= CÂU 1, 2 — CÁCH 1 ================= */
      { sec: "Câu 1, 2 — Cách 1: Góc phần tư", title: "Vẽ điểm, đọc góc (≈ 2 phút)", scenes: [
        { title: "Giải chậm câu 1 và câu 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 1, 2</span>Vẽ điểm $(-1,1)$ và $(-1,-\sqrt3)$, tính $r$, chọn góc phần tư.</div>`,
            say: "Câu một và câu hai, cách một: góc phần tư. Em hãy dừng video và thử làm theo cách này trước. Vẽ hai điểm trên mặt phẳng phức, tính modul, xác định góc phần tư rồi tính argument. Xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$-1+i$: $a=-1$, $b=1$.</span></div>$$r=\sqrt{1+1}=\sqrt2$$$$\cos\varphi=-\tfrac1{\sqrt2},\ \sin\varphi=\tfrac1{\sqrt2}$$`,
            say: "Câu một: phần thực trừ một, phần ảo một. Modul bằng căn của một cộng một, bằng căn hai. Cô sin phi bằng trừ một chia căn hai, âm. Sin phi bằng một chia căn hai, dương. Cô sin âm, sin dương nên điểm nằm ở góc phần tư thứ hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$\alpha=\frac\pi4$, góc II:</span></div>$$\arg z=\pi-\tfrac\pi4=\tfrac{3\pi}4$$<div class="box ex"><span class="lbl">Đáp số 1)</span>$|z|=\sqrt2$, $\arg z=\frac{3\pi}4$</div>`,
            say: "Tang an pha bằng trị tuyệt đối một chia trừ một, bằng một, nên an pha bằng pi trên bốn. Góc phần tư thứ hai thì argument là pi trừ an pha, được ba pi trên bốn. Đáp số câu một: modul căn hai, argument ba pi trên bốn. Đừng viết trừ pi trên bốn, đó là góc phần tư thứ tư." },
          { html: R`<div class="step"><b class="n">3</b><span>$-1-i\sqrt3$:</span></div>$$r=\sqrt{1+3}=2$$$$\cos\varphi=-\tfrac12,\ \sin\varphi=-\tfrac{\sqrt3}2$$`,
            say: "Câu hai: phần thực trừ một, phần ảo trừ căn ba. Modul bằng căn của một cộng ba, bằng hai. Cô sin phi bằng trừ một phần hai, sin phi bằng trừ căn ba chia hai. Cả hai đều âm nên điểm nằm ở góc phần tư thứ ba." },
          { html: R`<div class="step"><b class="n">4</b><span>$\alpha=\frac\pi3$, góc III:</span></div>$$\arg z=-\pi+\tfrac\pi3=-\tfrac{2\pi}3$$<div class="box ex"><span class="lbl">Đáp số 2)</span>$|z|=2$, $\arg z=-\frac{2\pi}3$</div>`,
            say: "Góc nhọn an pha: tang bằng căn ba, nên an pha bằng pi trên ba. Ở góc phần tư thứ ba lấy trừ pi cộng an pha, được trừ hai pi trên ba. Đáp số câu hai: modul hai, argument trừ hai pi trên ba. Góc bốn pi trên ba cũng cùng điểm nhưng không phải giá trị chính." }
        ]}
      ]},

      /* ================= CÂU 1, 2 — CÁCH 2 ================= */
      { sec: "Câu 1, 2 — Cách 2: Phép quay", title: "Đưa về số quen thuộc (≈ 1 phút)", scenes: [
        { title: "Quay để nhìn ra góc", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $-1+i$ theo $1+i$, và $-1-i\sqrt3$ theo $1+i\sqrt3$.</div>`,
            say: "Cách hai cho hai câu này: phép quay. Em hãy dừng video và thử làm theo cách này trước. Viết trừ một cộng i dưới dạng một số ở góc phần tư thứ nhất nhân với i hoặc trừ một, rồi cộng góc.", wait: 60 },
          { html: R`$$-1+i=i(1+i)$$$$\arg=\tfrac\pi2+\tfrac\pi4=\tfrac{3\pi}4$$<div class="callout">Thử: $i(1+i)=i+i^2=-1+i$ ✔</div>`,
            say: "Trừ một cộng i bằng i nhân với một cộng i, vì i nhân một cộng i bằng i cộng i bình phương, tức i trừ một. Một cộng i có góc pi trên bốn, i có góc pi trên hai. Cộng lại được ba pi trên bốn. Modul bằng một nhân căn hai, vẫn là căn hai." },
          { html: R`$$-1-i\sqrt3=-(1+i\sqrt3)$$$$\arg=\tfrac\pi3-\pi=-\tfrac{2\pi}3$$`,
            say: "Câu hai: trừ một trừ i căn ba là đối của một cộng i căn ba. Một cộng i căn ba có góc pi trên ba. Lấy đối nghĩa là quay thêm pi, hoặc bớt đi pi, chọn chiều nào cho góc nằm trong khoảng giá trị chính. Pi trên ba trừ pi bằng trừ hai pi trên ba. Khớp cách một." }
        ]}
      ]},

      /* ================= CÂU 3 — CÁCH 1 ================= */
      { sec: "Câu 3 — Cách 1: Lượng giác", title: "Chia, rồi de Moivre (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 3</span>Đổi tử, mẫu sang lượng giác, chia, mũ $20$, đưa góc về $(-\pi,\pi]$.</div>`,
            say: "Câu ba, cách một: lượng giác. Em hãy dừng video và thử làm theo cách này trước. Đổi tử và mẫu sang dạng lượng giác, chia, nâng mũ hai mươi và đưa góc về giá trị chính. Xong em bấm tiếp.", wait: 90 },
          { html: R`$$1+i\sqrt3=2e^{i\pi/3}$$$$1-i=\sqrt2\,e^{-i\pi/4}$$`,
            say: "Bước một, đổi từng số. Một cộng i căn ba có modul hai, góc phần tư thứ nhất, góc pi trên ba. Một trừ i có modul căn hai, góc phần tư thứ tư, góc trừ pi trên bốn. Đây là hai số đẹp mà em nên thuộc." },
          { html: R`<div class="step"><b class="n">2</b><span>Thương: chia modul, trừ góc.</span></div>$$r=\tfrac{2}{\sqrt2}=\sqrt2$$$$\theta=\tfrac\pi3+\tfrac\pi4=\tfrac{7\pi}{12}$$`,
            say: "Bước hai, chia. Modul bằng hai chia căn hai bằng căn hai. Góc bằng pi trên ba trừ đi trừ pi trên bốn, tức là pi trên ba cộng pi trên bốn, bằng bốn pi cộng ba pi chia mười hai, bằng bảy pi trên mười hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Mũ $20$:</span></div>$$r^{20}=2^{10}=1024$$$$20\theta=\tfrac{35\pi}3=12\pi-\tfrac\pi3$$`,
            say: "Bước ba, de Moivre. Modul căn hai mũ hai mươi bằng hai mũ mười, bằng một nghìn không trăm hai mươi bốn. Góc hai mươi nhân bảy pi trên mười hai bằng ba mươi lăm pi chia ba. Tách thành mười hai pi trừ pi chia ba, mười hai pi là sáu vòng nguyên nên bỏ đi." },
          { html: R`<div class="box ex"><span class="lbl">Đáp số 3)</span>$|z|=1024$, $\arg z=-\frac\pi3$</div>$$z=512-512\sqrt3\,i$$`,
            say: "Đáp số câu ba: modul một nghìn không trăm hai mươi bốn, argument trừ pi trên ba. Dạng đại số là năm trăm mười hai trừ năm trăm mười hai căn ba i. Phần thực dương, phần ảo âm, đúng góc phần tư thứ tư." }
        ]}
      ]},

      /* ================= CÂU 3 — CÁCH 2 ================= */
      { sec: "Câu 3 — Cách 2: Đại số", title: "Dùng đẳng thức đẹp (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Dùng $(1+i\sqrt3)^3=-8$ và $(1-i)^2=-2i$.</div>`,
            say: "Câu ba, cách hai: đại số. Em hãy dừng video và thử làm theo cách này trước. Dùng hai đẳng thức: một cộng i căn ba mũ ba bằng trừ tám, và một trừ i bình phương bằng trừ hai i.", wait: 60 },
          { html: R`$$20=3\cdot6+2$$$$(1+i\sqrt3)^{20}=(-8)^6(1+i\sqrt3)^2$$$$=2^{19}(-1+i\sqrt3)$$`,
            say: "Tử: hai mươi bằng ba nhân sáu cộng hai. Trừ tám mũ sáu bằng hai mũ mười tám. Bình phương một cộng i căn ba bằng trừ hai cộng hai căn ba i. Nhân lại được hai mũ mười chín nhân trừ một cộng i căn ba." },
          { html: R`$$(1-i)^{20}=(-2i)^{10}=-1024$$$$z=\frac{2^{19}(-1+i\sqrt3)}{-2^{10}}$$$$=512-512\sqrt3\,i$$`,
            say: "Mẫu: một trừ i mũ hai mươi bằng trừ hai i mũ mười. Hai mũ mười nhân i mũ mười, mà i mũ mười bằng trừ một, nên mẫu bằng trừ một nghìn không trăm hai mươi bốn. Chia ra được năm trăm mười hai trừ năm trăm mười hai căn ba i. Khớp cách một." }
        ]}
      ]},

      /* ================= CÂU 4 — CÁCH 1 ================= */
      { sec: "Câu 4 — Cách 1: Công thức nhân đôi", title: "Đưa về số thực nhân (cos + i sin)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 4</span>Đổi $1+\cos\varphi+i\sin\varphi$ thành $\rho(\cos\theta+i\sin\theta)$ rồi mũ $n$ ($n$ nguyên dương).</div>`,
            say: "Câu bốn, cách một: công thức nhân đôi. Em hãy dừng video và thử làm theo cách này trước. Đưa cơ số trong ngoặc về dạng một số thực nhân với cô sin thê ta cộng i sin thê ta, rồi dùng de Moivre, với n là số nguyên dương.", wait: 90 },
          { html: R`$$1+\cos\varphi=2\cos^2\tfrac\varphi2$$$$\sin\varphi=2\sin\tfrac\varphi2\cos\tfrac\varphi2$$`,
            say: "Bước một, áp hai công thức nhân đôi. Một cộng cô sin phi bằng hai cô sin bình phương phi trên hai. Sin phi bằng hai sin phi trên hai nhân cô sin phi trên hai. Cả hai đều chứa hai nhân cô sin phi trên hai, ta sẽ đặt nó làm nhân tử chung." },
          { html: R`<div class="step"><b class="n">2</b><span>Đặt $2\cos\frac\varphi2$ ra ngoài:</span></div>$$2\cos\tfrac\varphi2\left(\cos\tfrac\varphi2+i\sin\tfrac\varphi2\right)$$`,
            say: "Bước hai, đặt nhân tử chung. Cơ số bằng hai cô sin phi trên hai nhân với cô sin phi trên hai cộng i sin phi trên hai. Phần trong ngoặc đúng dạng lượng giác, có modul bằng một và góc phi trên hai." },
          { html: R`<div class="step"><b class="n">3</b><span>De Moivre:</span></div>$$z=2^n\cos^n\tfrac\varphi2\cdot$$$$\left(\cos\tfrac{n\varphi}2+i\sin\tfrac{n\varphi}2\right)$$`,
            say: "Bước ba, mũ n. Z bằng hai mũ n nhân cô sin mũ n của phi trên hai, rồi nhân với cô sin của n phi trên hai cộng i sin của n phi trên hai. Lưu ý: đây mới chỉ là dạng lượng giác khi hệ số đứng trước dương." },
          { html: R`<div class="box ex"><span class="lbl">Khi $\varphi\in(-\pi,\pi)$</span>$\cos\frac\varphi2>0$ nên:<br>$|z|=2^n\cos^n\frac\varphi2$<br>$\operatorname{Arg}z=\frac{n\varphi}2+2k\pi$</div>`,
            say: "Khi phi nằm trong khoảng từ trừ pi đến pi thì phi trên hai nằm trong khoảng trừ pi trên hai đến pi trên hai, cô sin dương. Vậy modul bằng hai mũ n nhân cô sin mũ n của phi trên hai, argument bằng n phi trên hai cộng hai k pi. Giá trị chính thì còn phải đưa n phi trên hai về khoảng từ trừ pi đến pi." }
        ]}
      ]},

      /* ================= CÂU 4 — CÁCH 2 ================= */
      { sec: "Câu 4 — Cách 2: Đặt nửa góc ra ngoài", title: "Một dòng nhờ Euler (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết cơ số là $1+e^{i\varphi}$, đặt $e^{i\varphi/2}$ ra ngoài.</div>`,
            say: "Câu bốn, cách hai: đặt nửa góc ra ngoài. Em hãy dừng video và thử làm theo cách này trước. Cơ số chính là một cộng e mũ i phi, hãy đặt e mũ i phi trên hai làm nhân tử chung.", wait: 60 },
          { html: R`$$1+e^{i\varphi}=$$$$e^{i\varphi/2}\left(e^{-i\varphi/2}+e^{i\varphi/2}\right)$$$$=2\cos\tfrac\varphi2\,e^{i\varphi/2}$$`,
            say: "Một cộng e mũ i phi bằng e mũ i phi trên hai nhân với e mũ trừ i phi trên hai cộng e mũ i phi trên hai. Theo Euler, tổng trong ngoặc bằng hai cô sin phi trên hai. Vậy cơ số bằng hai cô sin phi trên hai nhân e mũ i phi trên hai, giống hệt cách một mà chỉ mất một dòng." },
          { html: R`<div class="box def"><span class="lbl">Ghi nhớ thêm</span></div>$$1-e^{i\varphi}=-2i\sin\tfrac\varphi2\,e^{i\varphi/2}$$<div class="callout">Gặp $1\pm e^{i\varphi}$: đặt $e^{i\varphi/2}$.</div>`,
            say: "Mẹo mở rộng: nếu gặp một trừ e mũ i phi thì đặt cùng nhân tử e mũ i phi trên hai, được trừ hai i sin phi trên hai nhân e mũ i phi trên hai. Gặp tổng hoặc hiệu của một với một số có modul một thì cứ đặt nửa góc ra ngoài." }
        ]}
      ]},

      /* ================= CÂU 4 — CÁCH 3 ================= */
      { sec: "Câu 4 — Cách 3: Hình thoi", title: "Nhìn bằng hình học (≈ 1 phút)", scenes: [
        { title: "Đường chéo hình thoi", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Cộng hai vector $1$ và $e^{i\varphi}$ trên mặt phẳng. Tổng có góc và độ dài bao nhiêu?</div>`,
            say: "Câu bốn, cách ba: hình học. Em hãy dừng video và thử làm theo cách này trước. Trên mặt phẳng phức, vẽ vector của số một và của số e mũ i phi, cộng hai vector lại, xem tổng nằm ở góc nào và dài bao nhiêu.", wait: 60 },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.3 · Ch. I §1.2, §3.1</span>Hai vector đơn vị ⇒ tổng là <b>đường chéo hình thoi</b>, nằm trên phân giác.</div>$$\text{góc}=\tfrac\varphi2$$$$\text{độ dài}=2\cos\tfrac\varphi2$$`,
            say: "Số một và e mũ i phi là hai vector đơn vị. Cộng chúng theo quy tắc hình bình hành ta được đường chéo của hình thoi. Đường chéo hình thoi là phân giác, nên góc bằng phi trên hai. Độ dài bằng hai lần hình chiếu của một cạnh, bằng hai cô sin phi trên hai, với phi trong khoảng từ trừ pi đến pi." },
          { html: R`<div class="box ex"><span class="lbl">Kiểm độ dài</span></div>$$|1+e^{i\varphi}|^2=(1+\cos\varphi)^2+\sin^2\varphi$$$$=2+2\cos\varphi=4\cos^2\tfrac\varphi2$$`,
            say: "Kiểm lại độ dài bằng đại số: modul bình phương bằng một cộng cô sin phi tất cả bình phương cộng sin bình phương phi, bằng hai cộng hai cô sin phi, bằng bốn cô sin bình phương phi trên hai. Vậy modul luôn là hai nhân trị tuyệt đối của cô sin phi trên hai, đúng cho mọi phi." }
        ]}
      ]},

      /* ================= CÂU 4 — CÁC TRƯỜNG HỢP ================= */
      { sec: "Câu 4 — Xét các trường hợp", title: "cos(φ/2) dương, âm, bằng 0", scenes: [
        { title: "Trường hợp dương, âm, bằng không", kind: "concept", steps: [
          { html: R`<div class="box warn"><span class="lbl">Đặt $c=\cos\frac\varphi2$</span>$z=(2c)^n\left(\cos\frac{n\varphi}2+i\sin\frac{n\varphi}2\right)$.<br>Modul phải $\ge0$ ⇒ xét dấu $c$.</div>`,
            say: "Bây giờ xét kỹ các trường hợp. Đặt c bằng cô sin phi trên hai, khi đó z bằng hai c mũ n nhân cô sin n phi trên hai cộng i sin n phi trên hai. Modul không được âm, nên ta phải xét c dương, c âm và c bằng không. Ba trường hợp này bao trọn mọi giá trị thực của phi." },
          { html: R`<div class="box ex"><span class="lbl">$c>0$</span>$|z|=(2c)^n$<br>$\operatorname{Arg}z=\frac{n\varphi}2+2k\pi$</div>`,
            say: "Trường hợp một, c dương. Hệ số hai c mũ n dương, biểu thức đã ở đúng dạng lượng giác. Modul bằng hai c mũ n, argument bằng n phi trên hai cộng hai k pi. Ví dụ phi bằng pi trên hai, n bằng bốn: modul là căn hai mũ bốn bằng bốn, góc pi." },
          { html: R`<div class="box warn"><span class="lbl">$c\lt0$</span>$2c=|2c|\,(\cos\pi+i\sin\pi)$<br>$|z|=|2c|^n$<br>$\operatorname{Arg}z=\frac{n\varphi}2+n\pi+2k\pi$</div>`,
            say: "Trường hợp hai, c âm. Khi đó hai c bằng trị tuyệt đối của hai c nhân với trừ một, mà trừ một có góc pi. Mũ n lên thì góc cộng thêm n pi. Vậy modul bằng trị tuyệt đối hai c mũ n, argument bằng n phi trên hai cộng n pi cộng hai k pi." },
          { html: R`<div class="box def"><span class="lbl">$c=0$ ($\varphi=\pi+2m\pi$)</span>$1+\cos\varphi+i\sin\varphi=0$ ⇒ $z=0$, $|z|=0$, <b>không có argument</b>.</div>`,
            say: "Trường hợp ba, c bằng không, tức phi bằng pi cộng một số chẵn lần pi. Khi đó cô sin phi bằng trừ một và sin phi bằng không, cơ số bằng không, nên z bằng không. Modul bằng không và số không không có argument. Đây là trường hợp rất dễ bị bỏ sót." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Câu</th><th>Nên dùng</th><th>Thời gian</th></tr><tr><td>1, 2</td><td>góc phần tư</td><td>1 phút</td></tr><tr><td>3</td><td>lượng giác</td><td>2 phút</td></tr><tr><td>4</td><td>nửa góc</td><td>1 phút</td></tr></table>`,
            say: "Chọn cách nào cho từng câu. Câu một và hai: xem góc phần tư, phép quay chỉ để kiểm. Câu ba: lượng giác, khoảng hai phút, đại số mất ba phút. Câu bốn: đặt nửa góc, khoảng một phút, công thức nhân đôi mất khoảng hai phút, hình thoi dùng để nhớ và kiểm." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung</span>Vẽ điểm trước khi tính góc.<br>Thương, mũ ⇒ lượng giác.<br>$1\pm e^{i\varphi}$ ⇒ đặt $e^{i\varphi/2}$ ra ngoài.</div>`,
            say: "Quy tắc chung: gặp số cụ thể thì vẽ điểm trước khi tính góc. Gặp thương hay lũy thừa thì làm lượng giác, không khai triển. Gặp tổng hoặc hiệu của một và e mũ i phi thì luôn đặt e mũ i phi trên hai ra ngoài, rồi xét dấu của hệ số." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Chia thì <b>trừ</b> góc: $\frac\pi3+\frac\pi4$, không phải $\frac\pi{12}$.<br>• $2\cos\frac\varphi2$ chỉ là modul khi <b>dương</b>.<br>• $c=0$: không có argument.</div>`,
            say: "Ba bẫy. Một: khi chia thì trừ góc, mẫu có góc âm nên thành cộng, đừng ra pi trên mười hai. Hai: hai cô sin phi trên hai chỉ là modul khi nó dương; nếu âm thì modul lấy trị tuyệt đối và góc cộng thêm n pi. Ba: khi nó bằng không thì số bằng không, không có argument." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý giáo trình (tr. 5)</span>In $\arg(\sqrt3-i)=-\frac\pi3$ — <b>nhầm</b>. Đúng là $-\frac\pi6$.</div><div class="box ex"><span class="lbl">Thử</span>$2\cos\left(-\frac\pi6\right)=\sqrt3$, $2\sin\left(-\frac\pi6\right)=-1$ ✔</div>`,
            say: "Một lưu ý: giáo trình trang năm in argument của căn ba trừ i bằng trừ pi trên ba, đó là in nhầm. Giá trị đúng là trừ pi trên sáu. Thử: hai nhân cô sin trừ pi trên sáu bằng căn ba, hai nhân sin trừ pi trên sáu bằng trừ một. Đừng lấy ví dụ in nhầm làm mẫu." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>1) $\sqrt2$; $\frac{3\pi}4$<br>2) $2$; $-\frac{2\pi}3$<br>3) $1024$; $-\frac\pi3$</div>`,
            say: "Tổng kết đáp số, mỗi dòng gồm modul rồi argument. Câu một: căn hai, ba pi trên bốn. Câu hai: hai, trừ hai pi trên ba. Câu ba: một nghìn không trăm hai mươi bốn, trừ pi trên ba." },
          { html: R`<div class="box sum"><span class="lbl">4) Đặt $c=\cos\frac\varphi2$</span>$c>0$: $(2c)^n$; $\frac{n\varphi}2$<br>$c\lt0$: $|2c|^n$; $\frac{n\varphi}2+n\pi$<br>$c=0$: $z=0$</div><div class="callout">Góc cộng thêm $2k\pi$.</div>`,
            say: "Câu bốn: c dương thì modul hai c mũ n, góc n phi trên hai. C âm thì modul trị tuyệt đối hai c mũ n, góc cộng thêm n pi. C bằng không thì z bằng không. Góc nào cũng cộng thêm hai k pi. Cảm ơn em đã xem, hẹn gặp lại ở bài ba." }
        ]}
      ]}
    ]
  };
})();
