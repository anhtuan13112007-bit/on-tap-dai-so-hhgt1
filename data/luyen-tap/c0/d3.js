/* Video giải bài — Chương 0, d3: Dạng 3 — Tính lũy thừa lớn bằng de Moivre (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d3"] = {
    id: "g-d3", title: "Dạng 3 — Tính lũy thừa lớn bằng de Moivre: ba cách và mẹo tách số mũ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 3 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tính $(1+i)^n+(1-i)^n$.</div>`,
            say: "Chào em. Đây là video về dạng ba của chương không: tính lũy thừa lớn của số phức bằng công thức de Moivre. Ví dụ mẫu: tính một cộng i mũ n, cộng một trừ i mũ n, trong đó n là số tự nhiên tổng quát." },
          { html: R`<div class="chips"><span class="chip c1">Số mũ $n$ là chữ</span><span class="chip c2">Hai cơ số liên hợp</span><span class="chip c3">Không khai triển được</span></div><div class="callout">Ví dụ này trùng câu 5 của Bài 1. Video này dạy <b>cả dạng</b> và thêm ví dụ số cụ thể.</div>`,
            say: "Thầy gạch chân ba điều. Một: số mũ là chữ n, nên không thể nhân ra từng bước. Hai: hai cơ số một cộng i và một trừ i là liên hợp của nhau, đây là chìa khóa. Ba: đáp số phải là một công thức theo n. Ví dụ trùng câu năm của bài một, nên hôm nay ta học cả dạng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 và ba cách", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 3 — Nhận ra khi</span>Gặp $(a+ib)^n$ với $n$ <b>lớn</b>, hoặc $n$ <b>tổng quát</b>.</div><div class="callout">Mũ 2, 3 thì khai triển (dạng 1). Mũ lớn thì đổi sang lượng giác.</div>`,
            say: "Khi nào nhận ra dạng ba? Khi em thấy một số phức a cộng i b nâng lên mũ lớn, hoặc mũ là chữ n. Với mũ hai, mũ ba thì khai triển trực tiếp như dạng một cũng được. Còn mũ lớn thì khai triển không nổi, ta đổi sang dạng lượng giác." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: de Moivre hai số — Ch. 0 §2.4</span></div><div class="chips"><span class="chip c2">Cách 2: $2\operatorname{Re}(z^n)$ — Ch. 0 §2.2, §2.4</span></div><div class="chips"><span class="chip c3">Cách 3: truy hồi, Viète — Ch. 0 §3.6</span></div>`,
            say: "Ví dụ này có ba cách. Cách một, áp dụng de Moivre cho cả hai số rồi cộng. Cách hai, nhận ra hai số liên hợp nên tổng bằng hai lần phần thực, chỉ tính một lũy thừa. Cách ba, lập công thức truy hồi nhờ định lý Viète, dùng để tính các giá trị đầu và thử đáp số." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Dạng lượng giác, de Moivre, liên hợp, Viète", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §2.3 — Dạng lượng giác</span>$z=r(\cos\varphi+i\sin\varphi)$<br>$r=\sqrt{a^2+b^2}$<br>$\cos\varphi=\dfrac ar$, $\sin\varphi=\dfrac br$</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm ba. Số phức a cộng i b viết được thành r nhân, cos phi cộng i sin phi. Modul r bằng căn của a bình cộng b bình. Góc phi tìm từ cos phi bằng a chia r và sin phi bằng b chia r, nhớ xem điểm nằm ở góc phần tư nào." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.4 — Công thức de Moivre</span></div>$$\bigl[r(\cos\varphi+i\sin\varphi)\bigr]^n$$$$=r^n(\cos n\varphi+i\sin n\varphi)$$<div class="callout">Modul <b>lũy thừa</b>, góc <b>nhân</b> $n$.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm bốn, công thức de Moivre. Muốn nâng số phức ở dạng lượng giác lên mũ n: modul thì lũy thừa mũ n, còn góc thì nhân với n. Lý do: mỗi lần nhân thêm một thừa số là modul nhân thêm r và góc cộng thêm phi." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.2 — Liên hợp</span>$\overline{z^n}=\bar z^{\,n}$</div>$$z+\bar z=2\operatorname{Re}z$$$$z-\bar z=2i\operatorname{Im}z$$`,
            say: "Lý thuyết thứ ba, mục hai chấm hai. Liên hợp của một tích bằng tích các liên hợp, suy ra liên hợp của z mũ n bằng liên hợp của z, mũ n. Ngoài ra, một số cộng liên hợp của nó bằng hai lần phần thực; một số trừ liên hợp bằng hai i nhân phần ảo." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6 — Viète bậc 2</span>Hai số có tổng $S$, tích $P$ là hai nghiệm của</div>$$z^2-Sz+P=0$$`,
            say: "Lý thuyết thứ tư, mục ba chấm sáu, định lý Viète. Nếu biết tổng S và tích P của hai số thì hai số đó là nghiệm của phương trình z bình trừ S z cộng P bằng không. Từ phương trình này ta sẽ lập được công thức truy hồi cho tổng các lũy thừa." }
        ]}
      ]},

      /* ================= CẢ DẠNG ================= */
      { sec: "Cả dạng — ba bước chung", title: "Lượng giác, de Moivre, rút góc", scenes: [
        { title: "Ba bước và mẹo tách số mũ", kind: "concept", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Viết cơ số dạng $r(\cos\varphi+i\sin\varphi)$.</span></div><div class="step"><b class="n">2</b><span>Áp dụng de Moivre: $r^n$ và góc $n\varphi$.</span></div><div class="step"><b class="n">3</b><span>Rút gọn $n\varphi$ theo chu kỳ $2\pi$, tính giá trị.</span></div>`,
            say: "Cả dạng ba gói trong ba bước. Bước một, đưa cơ số về dạng lượng giác. Bước hai, áp dụng de Moivre: modul mũ n, góc nhân n. Bước ba, góc thường rất lớn, ta bỏ đi các bội của hai pi để đưa về góc quen thuộc, rồi tính cos, sin và đổi về dạng đại số." },
          { html: R`<div class="box ex"><span class="lbl">Cơ số đẹp — tách số mũ</span>$(1\pm i)^2=\pm2i$<br>$(1+i\sqrt3)^3=-8$<br>$\left(-\frac12+i\frac{\sqrt3}2\right)^3=1$</div>`,
            say: "Một mẹo của dạng này: với cơ số đẹp thì không cần lượng giác. Một cộng i bình bằng hai i, một trừ i bình bằng trừ hai i. Một cộng i căn ba lập phương bằng trừ tám. Và số trừ một phần hai cộng i căn ba phần hai có lập phương bằng một. Ta tách số mũ thành từng nhóm." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — De Moivre hai số", title: "Tính cả hai lũy thừa rồi cộng", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết $1+i$ và $1-i$ dạng lượng giác, nâng mũ $n$, rồi cộng.</div>`,
            say: "Cách một: de Moivre cho cả hai số. Em hãy dừng video và thử làm theo cách này trước. Đổi một cộng i và một trừ i sang dạng lượng giác, nâng từng số lên mũ n, rồi cộng lại và xem cái gì triệt tiêu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$1+i$: $a=1$, $b=1$</span></div>$$r=\sqrt{1^2+1^2}=\sqrt2$$$$\varphi=\frac\pi4$$`,
            say: "Bước một, xét một cộng i. a bằng một, b bằng một. Modul là căn của một cộng một, bằng căn hai. Cos phi và sin phi đều bằng một trên căn hai, điểm nằm ở góc phần tư thứ nhất, nên góc phi bằng pi chia bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>$1-i$ là liên hợp: góc $-\frac\pi4$</span></div>$$1\pm i=\sqrt2\left(\cos\frac\pi4\pm i\sin\frac\pi4\right)$$`,
            say: "Bước hai. Một trừ i là liên hợp của một cộng i, nên cùng modul căn hai, góc đổi dấu thành trừ pi chia bốn. Vì cos là hàm chẵn, sin là hàm lẻ, ta viết gộp: một cộng trừ i bằng căn hai nhân, cos pi trên bốn cộng trừ i sin pi trên bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>De Moivre, với $(\sqrt2)^n=2^{n/2}$:</span></div>$$(1\pm i)^n$$$$=2^{n/2}\left(\cos\frac{n\pi}4\pm i\sin\frac{n\pi}4\right)$$`,
            say: "Bước ba, áp dụng de Moivre. Modul căn hai mũ n, tức hai mũ n chia hai. Góc nhân n, thành n pi chia bốn. Vậy một cộng trừ i mũ n bằng hai mũ n phần hai, nhân, cos của n pi trên bốn, cộng trừ i sin của n pi trên bốn." },
          { html: R`<div class="step"><b class="n">4</b><span>Cộng hai đẳng thức: $+i\sin$ và $-i\sin$ triệt tiêu.</span></div>$$2^{n/2}\cdot2\cos\frac{n\pi}4$$`,
            say: "Bước bốn, cộng hai biểu thức. Hai số hạng chứa cos giống nhau nên cộng thành hai lần cos. Hai số hạng chứa sin trái dấu nên triệt tiêu. Còn lại hai mũ n phần hai, nhân hai, nhân cos của n pi chia bốn." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span></div>$$(1+i)^n+(1-i)^n$$$$=2^{\frac n2+1}\cos\frac{n\pi}4$$<div class="callout">Là <b>số thực</b>: phần ảo bằng $0$.</div>`,
            say: "Gộp hai mũ n phần hai với thừa số hai, được hai mũ n phần hai cộng một. Vậy tổng bằng hai mũ, n phần hai cộng một, nhân cos của n pi chia bốn. Kết quả là số thực với mọi n, nên phần ảo bằng không." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hai lần phần thực", title: "Chỉ tính một lũy thừa (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Đặt $z=1+i$. Viết $(1-i)^n$ theo $z$, rồi dùng $w+\bar w=2\operatorname{Re}w$.</div>`,
            say: "Cách hai: dùng liên hợp. Em hãy dừng video và thử làm theo cách này trước. Đặt z bằng một cộng i, viết số hạng thứ hai theo z, rồi dùng công thức một số cộng liên hợp của nó bằng hai lần phần thực.", wait: 60 },
          { html: R`$$1-i=\bar z$$$$(1-i)^n=\bar z^{\,n}=\overline{z^n}$$<div class="callout">Số hạng thứ hai là liên hợp của số hạng thứ nhất.</div>`,
            say: "Một trừ i chính là liên hợp của z. Theo tính chất liên hợp, liên hợp của z mũ n bằng liên hợp của z rồi mũ n. Vậy số hạng thứ hai đúng là liên hợp của số hạng thứ nhất. Ta không cần tính nó nữa." },
          { html: R`$$z^n+\overline{z^n}=2\operatorname{Re}(z^n)$$$$=2\cdot2^{n/2}\cos\frac{n\pi}4$$$$=2^{\frac n2+1}\cos\frac{n\pi}4$$`,
            say: "Áp dụng công thức w cộng w liên hợp bằng hai phần thực của w, với w là z mũ n. Phần thực của z mũ n là hai mũ n phần hai nhân cos n pi trên bốn. Nhân hai, được đúng đáp số của cách một. Cách này ngắn gọn nhất và biết ngay phần ảo bằng không." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Truy hồi nhờ Viète", title: "Tính từng giá trị, thử công thức", scenes: [
        { title: "Lập công thức truy hồi", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tính tổng và tích của $1+i$, $1-i$; viết phương trình bậc 2; suy ra liên hệ giữa $S_n$, $S_{n-1}$, $S_{n-2}$.</div>`,
            say: "Cách ba: truy hồi. Em hãy dừng video và thử làm theo cách này trước. Ký hiệu S n là tổng cần tính. Hãy tìm phương trình bậc hai nhận một cộng i và một trừ i làm nghiệm, rồi từ đó tìm liên hệ giữa ba số hạng liên tiếp.", wait: 90 },
          { html: R`$$(1+i)+(1-i)=2$$$$(1+i)(1-i)=2$$$$z^2=2z-2$$`,
            say: "Tổng hai số bằng hai. Tích bằng một trừ i bình, cũng bằng hai. Theo Viète, hai số này là nghiệm của z bình trừ hai z cộng hai bằng không, tức là z bình bằng hai z trừ hai. Mỗi nghiệm đều thỏa đẳng thức này." },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân với $z^{n-2}$: $z^n=2z^{n-1}-2z^{n-2}$</span></div><div class="step"><b class="n">2</b><span>Viết cho cả hai nghiệm rồi cộng:</span></div>$$S_n=2S_{n-1}-2S_{n-2}$$`,
            say: "Nhân hai vế với z mũ n trừ hai, được z mũ n bằng hai lần z mũ n trừ một, trừ hai lần z mũ n trừ hai. Viết đẳng thức này cho z bằng một cộng i, rồi cho z bằng một trừ i, và cộng lại. Ta được S n bằng hai S n trừ một, trừ hai S n trừ hai." },
          { html: R`$$S_0=2,\ S_1=2$$<table class="mini"><tr><td>$n$</td><td>2</td><td>3</td><td>4</td></tr><tr><td>$S_n$</td><td>0</td><td>−4</td><td>−8</td></tr></table><table class="mini"><tr><td>$n$</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><td>$S_n$</td><td>−8</td><td>0</td><td>16</td><td>32</td></tr></table>`,
            say: "Khởi đầu: S không bằng hai, S một bằng hai. Tính dần: S hai bằng bốn trừ bốn là không. S ba bằng không trừ bốn là trừ bốn. S bốn bằng trừ tám trừ không là trừ tám. S năm là trừ tám, S sáu bằng không, S bảy bằng mười sáu, S tám bằng ba mươi hai." },
          { html: R`<div class="box ex"><span class="lbl">Thử công thức với $n=3$</span></div>$$2^{5/2}\cos\frac{3\pi}4$$$$=4\sqrt2\cdot\left(-\frac{\sqrt2}2\right)=-4$$`,
            say: "Giờ thử công thức của hai cách trên với n bằng ba. Hai mũ năm phần hai bằng bốn căn hai. Cos của ba pi chia bốn bằng trừ căn hai chia hai. Nhân lại được trừ bốn, đúng bằng S ba trong bảng. Công thức đã được kiểm tra." },
          { html: R`<div class="callout">Truy hồi tốt cho $n$ nhỏ. Với $n$ lớn hoặc $n$ tổng quát vẫn phải dùng de Moivre.</div>`,
            say: "Truy hồi chỉ toàn số nguyên nên rất an toàn để thử. Nhưng nó không cho công thức tổng quát ngay, và với n bằng một trăm thì phải tính một trăm bước. Vì vậy trong phòng thi, truy hồi chỉ đóng vai trò kiểm tra." }
        ]}
      ]},

      /* ================= VÍ DỤ THÊM ================= */
      { sec: "Ví dụ thêm — số mũ cụ thể", title: "Rút gọn góc lớn", scenes: [
        { title: "Tính tổng với n bằng 100", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng công thức vừa tìm, tính $(1+i)^{100}+(1-i)^{100}$.</div>`,
            say: "Ví dụ thêm thứ nhất: dùng công thức vừa tìm với n bằng một trăm. Em hãy dừng video và thử làm, chú ý rút gọn góc trước khi tính cos. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`$$S_{100}=2^{51}\cos25\pi$$<div class="step"><b class="n">1</b><span>$25\pi=12\cdot2\pi+\pi$</span></div>$$\cos25\pi=\cos\pi=-1$$$$S_{100}=-2^{51}$$`,
            say: "Số mũ của hai là một trăm chia hai cộng một, bằng năm mươi mốt. Góc là một trăm pi chia bốn, bằng hai mươi lăm pi. Tách hai mươi lăm pi thành mười hai vòng hai pi, cộng thêm pi. Cos của nó bằng cos pi, là trừ một. Vậy tổng bằng trừ hai mũ năm mươi mốt." }
        ]},
        { title: "Một lũy thừa khác bằng hai đường", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $(\sqrt3+i)^{10}$ bằng de Moivre.</div>`,
            say: "Ví dụ thêm thứ hai, một cơ số khác: căn ba cộng i, mũ mười. Em hãy dừng video và thử làm đủ ba bước chung của dạng: đổi dạng lượng giác, áp dụng de Moivre, rút gọn góc.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$r=\sqrt{3+1}=2$, góc $\frac\pi6$</span></div><div class="step"><b class="n">2</b><span>De Moivre:</span></div>$$2^{10}\left(\cos\frac{5\pi}3+i\sin\frac{5\pi}3\right)$$`,
            say: "Bước một: modul bằng căn của ba cộng một, là hai. Cos bằng căn ba chia hai, sin bằng một phần hai, nên góc là pi chia sáu. Bước hai: modul mũ mười là một nghìn không trăm hai mươi bốn, góc nhân mười là mười pi chia sáu, rút thành năm pi chia ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$\cos\frac{5\pi}3=\frac12$, $\sin\frac{5\pi}3=-\frac{\sqrt3}2$</span></div>$$(\sqrt3+i)^{10}=512-512\sqrt3\,i$$`,
            say: "Bước ba: năm pi chia ba nằm ở góc phần tư thứ tư, cos bằng một phần hai, sin bằng trừ căn ba chia hai. Nhân với một nghìn không trăm hai mươi bốn, được năm trăm mười hai, trừ năm trăm mười hai căn ba i." },
          { html: R`<div class="box ex"><span class="lbl">Thử bằng tách số mũ</span>$(\sqrt3+i)^3=8i$</div>$$(8i)^3(\sqrt3+i)$$$$=-512i(\sqrt3+i)$$$$=512-512\sqrt3\,i$$`,
            say: "Kiểm tra bằng mẹo tách số mũ. Căn ba cộng i lập phương bằng tám i. Mười bằng ba nhân ba cộng một, nên lũy thừa mười bằng tám i mũ ba, nhân thêm căn ba cộng i. Tám i mũ ba là trừ năm trăm mười hai i. Nhân vào ra đúng kết quả trên." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Hai lần de Moivre</td><td>0</td><td>1,5 phút</td><td>luôn được</td></tr><tr><td>2. $2\operatorname{Re}(z^n)$</td><td>0</td><td>1 phút</td><td>hai số liên hợp</td></tr><tr><td>3. Truy hồi</td><td>0</td><td>1 phút</td><td>$n$ nhỏ, thử lại</td></tr></table>`,
            say: "Chọn cách nào? Áp dụng de Moivre hai lần khoảng một phút rưỡi, lúc nào cũng dùng được. Hai lần phần thực khoảng một phút, dùng khi hai số liên hợp cùng mũ. Truy hồi khoảng một phút, chỉ cho n nhỏ và để thử đáp số." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 2</span>Hai số liên hợp cùng mũ ⇒ viết ngay $2\operatorname{Re}(z^n)$.</div><div class="callout"><b>Quy tắc chung:</b> mũ lớn ⇒ de Moivre; cơ số đẹp ⇒ tách mũ thành nhóm.</div>`,
            say: "Kết luận: với ví dụ này chọn cách hai. Thấy hai số liên hợp cùng mũ thì viết ngay hai lần phần thực của z mũ n. Quy tắc chung của cả dạng: mũ lớn hoặc mũ n thì dùng de Moivre; còn cơ số đẹp và mũ cụ thể thì tách số mũ thành nhóm sẽ nhanh hơn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử công thức</span>$n=0$: được $2$<br>$n=1$: được $2$<br>$n=2$: được $0$</div><div class="callout">Hiệu $z^n-\bar z^{\,n}=2i\operatorname{Im}(z^n)$:</div>$$2^{\frac n2+1}\,i\sin\frac{n\pi}4$$`,
            say: "Mẹo thử: thay n bằng không, một, hai, công thức phải cho hai, hai, không. Đó đúng là các giá trị tính tay. Còn nếu đề hỏi hiệu thay vì tổng thì dùng hai i nhân phần ảo, kết quả là hai mũ n phần hai cộng một, nhân i sin n pi trên bốn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $(\sqrt2)^n=2^{n/2}$, không phải $2^n$.<br>• Modul phải lũy thừa, góc phải <b>nhân</b> $n$.<br>• $(2i)^3=-8i$, không phải $8i$.</div>`,
            say: "Ba bẫy. Một: căn hai mũ n bằng hai mũ n phần hai, không phải hai mũ n. Nhân thêm hai thì được mũ n phần hai cộng một. Hai: modul thì lũy thừa, còn góc thì nhân n, đừng lẫn. Ba: khi tách mũ, nhớ i lập phương bằng trừ i, nên hai i lập phương là trừ tám i." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Mũ lớn ⇒ dạng lượng giác.<br>② Modul mũ $n$, góc nhân $n$.<br>③ Bỏ bội của $2\pi$.<br>④ Hai số liên hợp ⇒ $2\operatorname{Re}(z^n)$.</div>`,
            say: "Tổng kết. Một: mũ lớn thì đổi sang dạng lượng giác. Hai: modul lũy thừa n, góc nhân n. Ba: bỏ các bội của hai pi trước khi tính. Bốn: gặp tổng hai số liên hợp cùng mũ thì lấy hai lần phần thực." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$(1+i)^n+(1-i)^n$$$$=2^{\frac n2+1}\cos\frac{n\pi}4$$`,
            say: "Đáp số của ví dụ: tổng bằng hai mũ, n phần hai cộng một, nhân cos của n pi chia bốn. Em luyện thêm bằng bài một và bài hai của giáo trình, có nhiều lũy thừa với cơ số đẹp. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
