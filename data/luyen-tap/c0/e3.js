/* Video giải bài — Chương 0, e3: Bài 3 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e3"] = {
    id: "g-e3", title: "Bài 3 — Tìm mọi nghiệm phức: công thức căn bậc n, phân tích nhân tử và phép quay", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 3 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm mọi nghiệm trong $\mathbb C$:<br>1) $z^3+1=0$<br>2) $z^5-1=0$<br>3) $z^6+27=0$<br>4) $z^8=\dfrac{1+i}{\sqrt3-i}$</div>`,
            say: "Chào em. Đây là video bài ba của chương không. Đề yêu cầu tìm mọi nghiệm trên tập số phức của bốn phương trình. Câu một: z mũ ba cộng một bằng không. Câu hai: z mũ năm trừ một bằng không. Câu ba: z mũ sáu cộng hai mươi bảy bằng không. Câu bốn: z mũ tám bằng một phân thức." },
          { html: R`<div class="chips"><span class="chip c1">1) 3 nghiệm</span><span class="chip c2">2) 5 nghiệm</span><span class="chip c3">3) 6 nghiệm</span><span class="chip c4">4) 8 nghiệm</span></div><div class="callout">Phương trình $z^n=w\neq0$ luôn có đúng $n$ nghiệm phân biệt. Đếm đủ rồi mới dừng.</div>`,
            say: "Gạch chân điều quan trọng nhất: tìm mọi nghiệm. Bậc của phương trình chính là số nghiệm em phải liệt kê: câu một có ba, câu hai có năm, câu ba có sáu, câu bốn có tám nghiệm. Thiếu một nghiệm là mất điểm. Câu bốn còn phải tính vế phải trước." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 — z mũ n bằng w", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 4</span>Cả bốn câu đều viết được dạng $z^n=w$.<br>$w=r(\cos\varphi+i\sin\varphi)$ ⇒ $z_k$ có modul $\sqrt[n]r$, góc $\frac{\varphi+2k\pi}n$.</div>`,
            say: "Cả bốn câu thuộc dạng bốn, phương trình z mũ n bằng w. Viết w dưới dạng lượng giác r cô sin phi cộng i sin phi. Khi đó mỗi nghiệm có modul là căn bậc n của r, góc bằng phi cộng hai k pi, tất cả chia n, k chạy từ không đến n trừ một." },
          { html: R`<table class="mini"><tr><th>Câu</th><th>Các cách</th></tr><tr><td>1</td><td>công thức · phân tích · quay</td></tr><tr><td>2</td><td>công thức · đại số</td></tr><tr><td>3</td><td>công thức · phân tích</td></tr><tr><td>4</td><td>công thức · kiểm bằng liên hợp</td></tr></table>`,
            say: "Các cách sẽ làm: câu một có ba cách, là công thức, phân tích nhân tử và quay. Câu hai có công thức và cách đại số, đặt ẩn phụ. Câu ba có công thức và phân tích nhân tử. Câu bốn có công thức, thêm cách nhân liên hợp để kiểm tra vế phải." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công thức, đa thức, liên hợp", scenes: [
        { title: "Cho từng cách", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5</span></div>$$z_k=\sqrt[n]r\left(\cos\theta_k+i\sin\theta_k\right)$$$$\theta_k=\frac{\varphi+2k\pi}n$$<div class="callout">$n$ đỉnh đa giác đều, hai đỉnh kề lệch $\frac{2\pi}n$.</div>`,
            say: "Lý thuyết cho cách công thức, mục hai chấm năm. Nghiệm thứ k có modul căn bậc n của r, góc thê ta k bằng phi cộng hai k pi chia n. Các nghiệm là n đỉnh của đa giác đều, hai đỉnh kề nhau lệch đúng hai pi chia n, nên chỉ cần tính góc đầu rồi cộng dần." },
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §3.5, §3.8 — phân tích</span>$a^3+b^3=(a+b)(a^2-ab+b^2)$<br>Tam thức: $\Delta\lt0$ ⇒ $\sqrt\Delta=i\sqrt{|\Delta|}$.</div><div class="box def"><span class="lbl">§2.2, §2.4 — liên hợp, chia</span>Chia: nhân liên hợp của mẫu, hoặc chia modul, trừ góc.</div>`,
            say: "Lý thuyết cho cách đại số. Theo mục ba chấm năm và ba chấm tám, ta phân tích đa thức thành nhân tử rồi giải từng nhân tử; đen ta âm thì căn của đen ta bằng i nhân căn trị tuyệt đối đen ta. Với phép chia số phức: nhân liên hợp của mẫu, hoặc chia modul trừ góc ở mục hai chấm bốn." }
        ]}
      ]},

      /* ================= CÂU 1 ================= */
      { sec: "Câu 1 — Cách 1: Công thức", title: "z³ = −1 (≈ 2 phút)", scenes: [
        { title: "Câu 1, cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 1, cách 1</span>$z^3=-1$. Dùng công thức căn bậc $n$ với $n=3$.</div>`,
            say: "Câu một, cách một: công thức. Em hãy dừng video và thử làm theo cách này trước. Viết trừ một dưới dạng lượng giác, dùng công thức với n bằng ba rồi đổi ra dạng đại số.", wait: 60 },
          { html: R`$$-1:\ r=1,\ \varphi=\pi$$$$\theta_k=\frac{\pi+2k\pi}3=\tfrac\pi3,\ \pi,\ \tfrac{5\pi}3$$`,
            say: "Trừ một có modul một, góc pi. Góc nghiệm bằng pi cộng hai k pi chia ba. K bằng không, một, hai cho ba góc: pi trên ba, pi, và năm pi trên ba. Mỗi góc cách nhau hai pi trên ba." },
          { html: R`$$z_0=\tfrac12+i\tfrac{\sqrt3}2$$$$z_1=-1$$$$z_2=\tfrac12-i\tfrac{\sqrt3}2$$`,
            say: "Đổi ra dạng đại số: z không bằng một phần hai cộng căn ba chia hai i, z một bằng trừ một, z hai bằng một phần hai trừ căn ba chia hai i. Đủ ba nghiệm. Đây là ba đỉnh tam giác đều trên đường tròn đơn vị." }
        ]}
      ]},
      { sec: "Câu 1 — Cách 2: Phân tích", title: "z³ + 1 = (z+1)(z² − z + 1) (≈ 1 phút)", scenes: [
        { title: "Câu 1, cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Phân tích $z^3+1$ thành nhân tử.</div>`,
            say: "Câu một, cách hai: phân tích nhân tử. Em hãy dừng video và thử làm theo cách này trước. Dùng hằng đẳng thức tổng hai lập phương rồi giải từng nhân tử.", wait: 60 },
          { html: R`$$z^3+1=(z+1)(z^2-z+1)$$$$z=-1\ \text{hoặc}\ \Delta=-3$$$$z=\frac{1\pm i\sqrt3}2$$`,
            say: "Z mũ ba cộng một bằng z cộng một nhân z bình trừ z cộng một. Nhân tử đầu cho z bằng trừ một. Tam thức có đen ta bằng trừ ba, căn của nó là cộng trừ i căn ba, nên z bằng một cộng trừ i căn ba chia hai. Khớp cách một, chỉ mất một phút." }
        ]}
      ]},
      { sec: "Câu 1 — Cách 3: Một nghiệm rồi quay", title: "Nhân với 1, j, j² (≈ 1 phút)", scenes: [
        { title: "Câu 1, cách 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 3</span>Nhẩm một nghiệm rồi nhân với các căn bậc 3 của đơn vị.</div>`,
            say: "Câu một, cách ba: một nghiệm rồi quay. Em hãy dừng video và thử làm theo cách này trước. Nhẩm ngay một nghiệm, rồi nhân nó với ba căn bậc ba của đơn vị.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">§2.5</span>$j=-\frac12+i\frac{\sqrt3}2$, $j^3=1$.</div>$$-1,\quad -j=\tfrac12-i\tfrac{\sqrt3}2$$$$-j^2=\tfrac12+i\tfrac{\sqrt3}2$$`,
            say: "Trừ một mũ ba bằng trừ một nên là một nghiệm. Đặt j bằng trừ một phần hai cộng căn ba chia hai i, có j mũ ba bằng một. Nhân trừ một với một, j, j bình được trừ một, trừ j và trừ j bình. Đó là đúng ba nghiệm như hai cách trên." }
        ]}
      ]},

      /* ================= CÂU 2 ================= */
      { sec: "Câu 2 — Cách 1: Căn bậc 5 của đơn vị", title: "Công thức (≈ 30 giây)", scenes: [
        { title: "Câu 2, cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 2, cách 1</span>$z^5=1$. Viết cả 5 nghiệm.</div>`,
            say: "Câu hai, cách một: công thức. Em hãy dừng video và thử làm theo cách này trước. Viết một dưới dạng lượng giác, rồi liệt kê đủ năm nghiệm của phương trình.", wait: 60 },
          { html: R`$$1:\ r=1,\ \varphi=0$$$$z_k=\cos\tfrac{2k\pi}5+i\sin\tfrac{2k\pi}5$$$$k=0,1,2,3,4$$`,
            say: "Số một có modul một, góc không. Vậy nghiệm thứ k bằng cô sin hai k pi chia năm cộng i sin hai k pi chia năm, với k từ không đến bốn. Viết như thế là đủ điểm, không cần bấm máy ra số thập phân." },
          { html: R`$$z_0=1$$$$z_1,z_4:\ \cos\tfrac{2\pi}5\pm i\sin\tfrac{2\pi}5$$$$z_2,z_3:\ \cos\tfrac{4\pi}5\pm i\sin\tfrac{4\pi}5$$<div class="callout">Ngũ giác đều; $z_4=\bar z_1$, $z_3=\bar z_2$.</div>`,
            say: "Năm nghiệm là một, hai cặp số liên hợp. Cặp thứ nhất có góc hai pi trên năm, cộng và trừ. Cặp thứ hai có góc bốn pi trên năm, cộng và trừ. Năm điểm tạo thành ngũ giác đều nội tiếp đường tròn đơn vị, một đỉnh ở số một." }
        ]}
      ]},
      { sec: "Câu 2 — Cách 2: Đại số", title: "Đặt t = z + 1/z (≈ 4 phút)", scenes: [
        { title: "Câu 2, cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Chia $z^5-1$ cho $z-1$, rồi đặt $t=z+\frac1z$.</div>`,
            say: "Câu hai, cách hai: đại số. Em hãy dừng video và thử làm theo cách này trước. Tách nhân tử z trừ một, còn lại đa thức bậc bốn đối xứng, hãy đặt t bằng z cộng một chia z.", wait: 60 },
          { html: R`$$z^5-1=(z-1)(z^4+z^3+z^2+z+1)$$$$\text{Chia cho }z^2\ne0:$$$$z^2+\tfrac1{z^2}+z+\tfrac1z+1=0$$`,
            say: "Bước một, z mũ năm trừ một bằng z trừ một nhân đa thức bậc bốn. Nghiệm z bằng một từ nhân tử đầu. Với nhân tử bậc bốn, z khác không nên chia hai vế cho z bình, được z bình cộng một chia z bình, cộng z cộng một chia z, cộng một." },
          { html: R`$$t=z+\tfrac1z,\ z^2+\tfrac1{z^2}=t^2-2$$$$t^2+t-1=0$$$$t=\frac{-1\pm\sqrt5}2$$`,
            say: "Bước hai, đặt t bằng z cộng một chia z. Bình phương lên ta có z bình cộng một chia z bình bằng t bình trừ hai. Thay vào được t bình cộng t trừ một bằng không. Đen ta bằng năm, nên t bằng trừ một cộng trừ căn năm, chia hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$z^2-tz+1=0$ ⇒ $z=\frac{t\pm i\sqrt{4-t^2}}2$</span></div>$$t=\tfrac{\sqrt5-1}2:\ z=\tfrac{\sqrt5-1}4\pm i\tfrac{\sqrt{10+2\sqrt5}}4$$`,
            say: "Bước ba, từ z cộng một chia z bằng t suy ra z bình trừ t z cộng một bằng không. Trị tuyệt đối t nhỏ hơn hai nên z bằng t cộng trừ i căn của bốn trừ t bình, chia hai. Với t bằng căn năm trừ một chia hai, được căn năm trừ một chia bốn, cộng trừ i căn của mười cộng hai căn năm, chia bốn." },
          { html: R`$$t=\tfrac{-1-\sqrt5}2:$$$$z=-\tfrac{\sqrt5+1}4\pm i\tfrac{\sqrt{10-2\sqrt5}}4$$<div class="callout">So cách 1: $\cos\frac{2\pi}5=\frac{\sqrt5-1}4$.</div>`,
            say: "Với t bằng trừ một trừ căn năm chia hai, được trừ căn năm cộng một chia bốn, cộng trừ i căn của mười trừ hai căn năm, chia bốn. Cùng nghiệm một, ta đủ năm nghiệm. So sánh với cách một, ta đọc ra cô sin hai pi trên năm bằng căn năm trừ một chia bốn, một giá trị rất hữu ích cho bài sau." }
        ]}
      ]},

      /* ================= CÂU 3 ================= */
      { sec: "Câu 3 — Cách 1: Công thức", title: "z⁶ = −27 (≈ 3 phút)", scenes: [
        { title: "Câu 3, cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 3, cách 1</span>$z^6=-27$. Tìm $r,\varphi$, 6 góc, 6 nghiệm.</div>`,
            say: "Câu ba, cách một: công thức. Em hãy dừng video và thử làm theo cách này trước. Viết trừ hai mươi bảy dạng lượng giác, tính sáu góc rồi đổi ra dạng đại số.", wait: 60 },
          { html: R`$$-27:\ r=27,\ \varphi=\pi$$$$\sqrt[6]{27}=\sqrt3$$$$\theta_k=\tfrac\pi6+\tfrac{k\pi}3$$`,
            say: "Trừ hai mươi bảy có modul hai mươi bảy, góc pi. Căn bậc sáu của hai mươi bảy bằng căn bậc sáu của ba mũ ba, bằng căn ba. Góc bằng pi cộng hai k pi chia sáu, tức pi trên sáu cộng k pi trên ba." },
          { html: R`Góc: $\frac\pi6,\ \frac\pi2,\ \frac{5\pi}6$, $\frac{7\pi}6,\ \frac{3\pi}2,\ \frac{11\pi}6$$$\tfrac{\pi}6:\ \sqrt3\left(\tfrac{\sqrt3}2+\tfrac i2\right)=\tfrac32+i\tfrac{\sqrt3}2$$$$\tfrac\pi2:\ i\sqrt3$$`,
            say: "Sáu góc là pi trên sáu, pi trên hai, năm pi trên sáu, bảy pi trên sáu, ba pi trên hai, mười một pi trên sáu. Với góc pi trên sáu: căn ba nhân căn ba chia hai cộng một phần hai i, được ba phần hai cộng căn ba chia hai i. Với góc pi trên hai: i căn ba." },
          { html: R`$$\pm i\sqrt3$$$$\tfrac32\pm i\tfrac{\sqrt3}2$$$$-\tfrac32\pm i\tfrac{\sqrt3}2$$`,
            say: "Các nghiệm còn lại lấy bằng đối xứng: phương trình có hệ số thực nên nghiệm đi theo cặp liên hợp; n chẵn nên còn đi theo cặp đối nhau. Vậy sáu nghiệm là cộng trừ i căn ba, ba phần hai cộng trừ căn ba chia hai i, và trừ ba phần hai cộng trừ căn ba chia hai i." }
        ]}
      ]},
      { sec: "Câu 3 — Cách 2: Phân tích", title: "Phân tích z⁶ + 27 (≈ 2 phút)", scenes: [
        { title: "Câu 3, cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Coi $z^6+27=(z^2)^3+3^3$, rồi tách tiếp.</div>`,
            say: "Câu ba, cách hai: phân tích. Em hãy dừng video và thử làm theo cách này trước. Coi z mũ sáu cộng hai mươi bảy là tổng hai lập phương của z bình và ba.", wait: 60 },
          { html: R`$$(z^2)^3+3^3=(z^2+3)(z^4-3z^2+9)$$$$z^4-3z^2+9=(z^2+3)^2-9z^2$$`,
            say: "Bước một, dùng tổng hai lập phương: được z bình cộng ba nhân với z mũ bốn trừ ba z bình cộng chín. Bước hai, thêm bớt để thành hiệu hai bình phương: z bình cộng ba tất cả bình phương trừ chín z bình." },
          { html: R`$$=(z^2-3z+3)(z^2+3z+3)$$<div class="step"><b class="n">3</b><span>$z^2+3=0$ ⇒ $\pm i\sqrt3$</span></div><div class="step"><b class="n">4</b><span>$\Delta=9-12=-3$ ⇒ $\frac{\pm3\pm i\sqrt3}2$</span></div>`,
            say: "Bước ba, hiệu hai bình phương cho z bình trừ ba z cộng ba nhân z bình cộng ba z cộng ba. Z bình cộng ba bằng không cho cộng trừ i căn ba. Hai tam thức còn lại đều có đen ta bằng chín trừ mười hai bằng trừ ba, cho bốn nghiệm cộng trừ ba cộng trừ i căn ba, chia hai. Đủ sáu nghiệm." }
        ]}
      ]},

      /* ================= CÂU 4 ================= */
      { sec: "Câu 4 — Cách 1: Chia ở dạng lượng giác", title: "Tính vế phải rồi khai căn (≈ 3 phút)", scenes: [
        { title: "Câu 4, cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 4</span>Tính $w=\dfrac{1+i}{\sqrt3-i}$ dạng lượng giác, rồi căn bậc 8.</div>`,
            say: "Câu bốn, cách một. Em hãy dừng video và thử làm theo cách này trước. Tính vế phải w dưới dạng lượng giác, rồi áp công thức căn bậc tám, liệt kê đủ tám nghiệm.", wait: 90 },
          { html: R`$$1+i=\sqrt2\,e^{i\pi/4}$$$$\sqrt3-i=2\,e^{-i\pi/6}$$<div class="box warn"><span class="lbl">Lưu ý (tr. 5)</span>Góc của $\sqrt3-i$ là $-\frac\pi6$, không phải $-\frac\pi3$.</div>`,
            say: "Bước một: một cộng i có modul căn hai, góc pi trên bốn. Căn ba trừ i có modul hai, điểm ở góc phần tư thứ tư, góc trừ pi trên sáu. Chú ý: giáo trình trang năm in nhầm là trừ pi trên ba. Dùng số in nhầm thì sai toàn bộ câu này." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia modul, trừ góc:</span></div>$$r=\tfrac{\sqrt2}2=2^{-1/2}$$$$\varphi=\tfrac\pi4+\tfrac\pi6=\tfrac{5\pi}{12}$$`,
            say: "Bước hai, chia. Modul bằng căn hai chia hai, bằng hai mũ trừ một phần hai. Góc là pi trên bốn trừ đi trừ pi trên sáu, bằng pi trên bốn cộng pi trên sáu, quy đồng mẫu mười hai được năm pi trên mười hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Modul căn:</span></div>$$\rho=\left(2^{-1/2}\right)^{1/8}=2^{-1/16}$$<div class="step"><b class="n">4</b><span>Góc:</span></div>$$\theta_k=\frac{5\pi}{96}+\frac{k\pi}4$$`,
            say: "Bước ba, modul của mỗi nghiệm là căn bậc tám của hai mũ trừ một phần hai, bằng hai mũ trừ một phần mười sáu. Bước bốn, góc bằng năm pi trên mười hai cộng hai k pi, tất cả chia tám, bằng năm pi trên chín mươi sáu cộng k pi trên bốn." },
          { html: R`$$\theta_0,\dots,\theta_3:\ \tfrac{5\pi}{96},\tfrac{29\pi}{96},\tfrac{53\pi}{96},\tfrac{77\pi}{96}$$$$\theta_4,\dots,\theta_7:\ \tfrac{101\pi}{96},\tfrac{125\pi}{96},$$$$\tfrac{149\pi}{96},\tfrac{173\pi}{96}$$`,
            say: "Liệt kê đủ tám góc: mỗi lần cộng hai mươi bốn pi chia chín mươi sáu. Được năm, hai mươi chín, năm mươi ba, bảy mươi bảy, rồi một trăm linh một, một trăm hai mươi lăm, một trăm bốn mươi chín, một trăm bảy mươi ba, mỗi số đó nhân pi rồi chia chín mươi sáu." },
          { html: R`<div class="box ex"><span class="lbl">Đáp số 4)</span>$z_k=2^{-1/16}\left(\cos\theta_k+i\sin\theta_k\right)$</div>$$k=0,1,\dots,7$$<div class="callout">$\theta_{k+4}=\theta_k+\pi$ ⇒ $z_{k+4}=-z_k$.</div>`,
            say: "Vậy tám nghiệm là hai mũ trừ một phần mười sáu nhân cô sin thê ta k cộng i sin thê ta k, với k từ không đến bảy. Góc không đẹp nên để nguyên dạng lượng giác. Để ý góc thứ k cộng bốn hơn góc thứ k đúng pi, nên bốn nghiệm sau là đối của bốn nghiệm đầu." }
        ]}
      ]},
      { sec: "Câu 4 — Cách 2: Kiểm bằng liên hợp", title: "Nhân liên hợp trước (≈ 4 phút)", scenes: [
        { title: "Câu 4, cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Nhân liên hợp: tính $w$ dạng $a+ib$, rồi kiểm $r$, $\varphi$.</div>`,
            say: "Câu bốn, cách hai: kiểm tra vế phải bằng đại số. Em hãy dừng video và thử làm theo cách này trước. Nhân cả tử và mẫu với liên hợp của mẫu, rồi tính modul và argument từ dạng a cộng i b.", wait: 60 },
          { html: R`$$w=\frac{(1+i)(\sqrt3+i)}{(\sqrt3-i)(\sqrt3+i)}$$$$=\frac{(\sqrt3-1)+i(\sqrt3+1)}4$$`,
            say: "Liên hợp của căn ba trừ i là căn ba cộng i. Mẫu thành ba cộng một bằng bốn. Tử: một cộng i nhân căn ba cộng i bằng căn ba cộng i cộng i căn ba trừ một, gom lại được căn ba trừ một, cộng i nhân căn ba cộng một." },
          { html: R`$$|w|=\frac{\sqrt8}4=\frac1{\sqrt2}$$$$\tan\varphi=\frac{\sqrt3+1}{\sqrt3-1}=2+\sqrt3$$$$\varphi=75^\circ=\tfrac{5\pi}{12}$$`,
            say: "Modul bình phương của tử bằng tám, nên modul w bằng căn tám chia bốn, bằng một chia căn hai. Tang phi bằng căn ba cộng một chia căn ba trừ một, bằng hai cộng căn ba, đúng tang bảy mươi lăm độ, mà w ở góc thứ nhất nên phi bằng năm pi trên mười hai. Khớp cách một." },
          { html: R`<div class="callout">Liên hợp chỉ <b>kiểm</b> $w$. Muốn giải vẫn phải dùng công thức căn bậc 8 như cách 1.</div>`,
            say: "Cách này chỉ giúp kiểm tra vế phải w, không giải được phương trình bậc tám. Muốn có nghiệm thì vẫn phải quay lại công thức căn bậc tám như cách một. Nó mất khoảng bốn phút nên chỉ dùng khi em nghi ngờ góc vừa tính." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Câu</th><th>Nên dùng</th><th>Thời gian</th></tr><tr><td>1</td><td>phân tích</td><td>1 phút</td></tr><tr><td>2</td><td>công thức</td><td>30 giây</td></tr><tr><td>3</td><td>phân tích</td><td>2 phút</td></tr><tr><td>4</td><td>công thức</td><td>3 phút</td></tr></table>`,
            say: "Chọn cách nào? Câu một: phân tích nhân tử, một phút. Câu hai: công thức, chỉ ba mươi giây, cách đại số mất bốn phút. Câu ba: phân tích nếu em thấy hai mươi bảy là ba mũ ba, nếu không thì công thức. Câu bốn: bắt buộc công thức." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung</span>Phân vân ⇒ công thức căn bậc $n$: luôn ra đủ nghiệm.<br>$n=3,4,6$, vế phải thực ⇒ thử phân tích.</div>`,
            say: "Quy tắc chung: khi phân vân, cứ dùng công thức căn bậc n, chắc chắn ra đủ nghiệm. Chỉ khi n bằng ba, bốn, sáu, vế phải là số thực và nhìn ra hằng đẳng thức thì mới phân tích nhân tử. Vế phải là số phức thì không cần nghĩ, dùng công thức." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo</span>• Bước góc $\frac{2\pi}n$: cộng dần.<br>• $n$ chẵn ⇒ cặp đối $\pm z$.<br>• Vế phải thực ⇒ cặp liên hợp.<br>• Tổng $n$ nghiệm $=0$.</div>`,
            say: "Bốn mẹo. Một: các góc cách nhau hai pi chia n, chỉ tính góc đầu rồi cộng dần. Hai: n chẵn thì nghiệm đi thành cặp đối nhau. Ba: vế phải là số thực thì nghiệm đi thành cặp liên hợp. Bốn: tổng n nghiệm bằng không, thử lại chỉ mất vài giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Góc $\sqrt3-i$ là $-\frac\pi6$ (tr. 5 in nhầm $-\frac\pi3$).<br>• Quên khai căn modul: $|z|=\sqrt[n]r$.<br>• Thiếu nghiệm.</div>`,
            say: "Ba bẫy. Một: góc của căn ba trừ i là trừ pi trên sáu, giáo trình trang năm in nhầm trừ pi trên ba. Hai: quên khai căn modul, ví dụ quên đổi hai mũ trừ một phần hai thành hai mũ trừ một phần mười sáu. Ba: liệt kê thiếu nghiệm, hãy đếm lại đúng bằng số mũ n." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và ghi nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>1) $-1$; $\frac12\pm i\frac{\sqrt3}2$<br>2) $\cos\frac{2k\pi}5+i\sin\frac{2k\pi}5$<br>3) $\pm i\sqrt3$; $\frac{\pm3\pm i\sqrt3}2$<br>4) $2^{-1/16}e^{i\left(\frac{5\pi}{96}+\frac{k\pi}4\right)}$</div>`,
            say: "Tổng kết đáp số. Câu một: trừ một và một phần hai cộng trừ căn ba chia hai i. Câu hai: năm căn bậc năm của đơn vị. Câu ba: cộng trừ i căn ba và bốn nghiệm cộng trừ ba cộng trừ i căn ba chia hai. Câu bốn: tám nghiệm modul hai mũ trừ một phần mười sáu, góc cách nhau pi trên bốn." },
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $z^n=w$: đủ $n$ nghiệm.<br>② Công thức là cách vạn năng.<br>③ Phân tích nhanh hơn khi $n$ nhỏ, vế phải thực.</div>`,
            say: "Ba điều nhớ: phương trình z mũ n bằng w có đúng n nghiệm; công thức căn bậc n là cách vạn năng; phân tích nhân tử nhanh hơn khi n nhỏ và vế phải thực. Cảm ơn em đã xem, chúc em làm bài thật tốt." }
        ]}
      ]}
    ]
  };
})();
