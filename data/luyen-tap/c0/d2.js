/* Video giải bài — Chương 0, d2: Dạng 2 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d2"] = {
    id: "g-d2", title: "Dạng 2 — Tìm modul, argument và dạng lượng giác: xét góc phần tư rồi mới tính góc", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 2 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm modul và argument của</div>$$\left(\dfrac{1+i\sqrt3}{1-i}\right)^{20}$$`,
            say: "Chào em. Đây là video về dạng hai của chương không: tìm modul, argument và chuyển số phức sang dạng lượng giác. Ví dụ mẫu yêu cầu tìm modul và argument của một phân thức số phức mũ hai mươi. Tử là một cộng i căn ba, mẫu là một trừ i. Đây cũng là câu ba của bài hai trong giáo trình." },
          { html: R`<div class="chips"><span class="chip c1">tử: $1+i\sqrt3$</span><span class="chip c2">mẫu: $1-i$</span><span class="chip c3">mũ 20</span></div><div class="callout">Có thương và lũy thừa lớn ⇒ <b>không khai triển</b>. Tính modul và góc riêng rồi mới ghép.</div>`,
            say: "Gạch chân ba điều. Một: tử và mẫu đều là số phức có góc đẹp. Hai: có phép chia. Ba: có lũy thừa hai mươi. Gặp chia và mũ lớn thì em đừng khai triển. Hãy tính modul và góc riêng cho từng số, rồi ghép lại theo quy tắc nhân modul, cộng góc. Video này dạy cả dạng trước, sau đó mới giải ví dụ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra dạng 2", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 2 — khi nào nhận ra?</span>Đề hỏi $|z|$, $\arg z$, “viết dạng lượng giác”, hoặc cần chuẩn bị để tính lũy thừa, khai căn.</div>`,
            say: "Khi nào nhận ra dạng này? Khi đề hỏi modul, hỏi argument, bảo viết số phức dưới dạng lượng giác, hoặc khi em sắp tính lũy thừa lớn hay khai căn. Dạng này là cửa vào của dạng ba và dạng bốn, nên em phải làm thật chắc và thật nhanh." },
          { html: R`<div class="step"><b class="n">1</b><span>$r=\sqrt{a^2+b^2}$</span></div><div class="step"><b class="n">2</b><span>$\cos\varphi=\frac ar$, $\sin\varphi=\frac br$; xét dấu $a,b$ để chọn góc phần tư, lấy $\varphi\in(-\pi,\pi]$.</span></div><div class="step"><b class="n">3</b><span>Tích, thương, lũy thừa: nhân modul, cộng góc, rồi đưa góc về $(-\pi,\pi]$.</span></div>`,
            say: "Ba bước chung của dạng. Một: tính modul r bằng căn của a bình cộng b bình. Hai: tìm phi từ cô sin phi bằng a chia r và sin phi bằng b chia r, xét dấu a và b để chọn đúng góc phần tư, lấy giá trị từ trừ pi đến pi. Ba: gặp tích, thương, lũy thừa thì nhân modul, cộng góc, cuối cùng đưa góc về đúng khoảng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: lượng giác — Ch. 0 §2.3, §2.4</span></div><div class="chips"><span class="chip c2">Cách 2: đại số — Ch. 0 §2.2</span></div>`,
            say: "Ví dụ mẫu có hai cách. Cách một, lượng giác: chia modul, trừ góc, rồi dùng công thức de Moivre. Cách hai, đại số: dùng hai đẳng thức đẹp là một cộng i căn ba mũ ba bằng trừ tám, và một trừ i bình phương bằng trừ hai i. Cách một là chính, cách hai để kiểm tra lại." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Modul, argument, de Moivre", scenes: [
        { title: "Modul, argument (§2.3)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §2.3</span>$z=a+ib$ là điểm $(a,b)$ trên mặt phẳng.</div>$$|z|=r=\sqrt{a^2+b^2}$$$$z=r(\cos\varphi+i\sin\varphi)$$`,
            say: "Lý thuyết thứ nhất, mục hai chấm ba. Số phức z bằng a cộng i b được xem là điểm có hoành độ a, tung độ b. Modul r là khoảng cách từ gốc tọa độ đến điểm đó, bằng căn của a bình cộng b bình. Góc phi tạo với trục thực gọi là argument. Khi đó z bằng r nhân cô sin phi cộng i sin phi." },
          { html: R`<div class="box def"><span class="lbl">Giá trị chính</span>$\operatorname{Arg}z=\arg z+2k\pi$, với $\arg z\in(-\pi,\pi]$.</div>`,
            say: "Một số phức khác không có vô số argument, sai khác nhau một bội của hai pi. Giá trị nằm trong nửa khoảng từ trừ pi đến pi, không lấy trừ pi nhưng lấy pi, gọi là giá trị chính, ký hiệu arg chữ thường. Đề thi thường yêu cầu giá trị chính này." },
          { html: R`<div class="box thm"><span class="lbl">Mẹo góc phần tư</span>Góc nhọn $\alpha$ với $\tan\alpha=\left|\frac ba\right|$:</div><table class="mini"><tr><th>Góc phần tư</th><th>$\arg z$</th></tr><tr><td>I</td><td>$\alpha$</td></tr><tr><td>II</td><td>$\pi-\alpha$</td></tr><tr><td>III</td><td>$-\pi+\alpha$</td></tr><tr><td>IV</td><td>$-\alpha$</td></tr></table>`,
            say: "Mẹo tính argument nhanh. Trước hết tính góc nhọn an pha có tang bằng trị tuyệt đối của b chia a. Sau đó nhìn điểm nằm ở đâu. Góc phần tư thứ nhất: lấy an pha. Thứ hai: pi trừ an pha. Thứ ba: trừ pi cộng an pha. Thứ tư: trừ an pha. Em chỉ cần nhớ hình vẽ, không cần học thuộc bảng." }
        ]},
        { title: "Nhân, chia, lũy thừa (§2.4)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.4</span>Nhân: nhân modul, cộng góc.<br>Chia: chia modul, <b>trừ</b> góc.<br>De Moivre: $\big(r\,e^{i\varphi}\big)^n=r^n\,e^{in\varphi}$</div><div class="callout">Viết gọn $e^{i\varphi}=\cos\varphi+i\sin\varphi$.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm bốn. Nhân hai số phức thì nhân modul và cộng góc. Chia thì chia modul và trừ góc. Lũy thừa n theo de Moivre: modul mũ n, góc nhân n. Để viết gọn, thầy dùng ký hiệu e mũ i phi thay cho cô sin phi cộng i sin phi. Đó chỉ là cách viết, rất tiện khi nhân chia." }
        ]}
      ]},

      /* ================= LUYỆN CẢ DẠNG ================= */
      { sec: "Luyện cả dạng — bốn góc phần tư", title: "Ví dụ phụ: argument của bốn số", scenes: [
        { title: "Mỗi góc phần tư một số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm modul và argument chính:<br>$z_1=\sqrt3+i$<br>$z_2=-1+i\sqrt3$<br>$z_3=-\sqrt3-i$<br>$z_4=1-i$</div>`,
            say: "Trước khi vào ví dụ mẫu, ta luyện cả dạng bằng bốn số, mỗi số nằm ở một góc phần tư. Em hãy dừng video và thử làm theo cách này trước: vẽ điểm, tính modul, tìm góc nhọn an pha rồi áp dụng mẹo góc phần tư. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$z_1=\sqrt3+i$: $a>0,b>0$ ⇒ góc I.</span></div>$$r=\sqrt{3+1}=2$$$$\tan\alpha=\tfrac1{\sqrt3}\Rightarrow\alpha=\tfrac\pi6$$$$\arg z_1=\tfrac\pi6$$`,
            say: "Số thứ nhất, căn ba cộng i. Phần thực dương, phần ảo dương, nên điểm ở góc phần tư thứ nhất. Modul bằng căn của ba cộng một, bằng hai. Tang an pha bằng một chia căn ba, suy ra an pha bằng pi trên sáu. Ở góc thứ nhất argument chính là an pha, tức pi trên sáu." },
          { html: R`<div class="step"><b class="n">2</b><span>$z_2=-1+i\sqrt3$: $a\lt0,b>0$ ⇒ góc II.</span></div>$$r=2,\quad\alpha=\tfrac\pi3$$$$\arg z_2=\pi-\tfrac\pi3=\tfrac{2\pi}3$$`,
            say: "Số thứ hai, trừ một cộng i căn ba. Phần thực âm, phần ảo dương, điểm ở góc phần tư thứ hai. Modul bằng căn của một cộng ba, bằng hai. Tang an pha bằng trị tuyệt đối căn ba chia trừ một, tức căn ba, nên an pha bằng pi trên ba. Góc thứ hai: pi trừ an pha, được hai pi trên ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$z_3=-\sqrt3-i$: $a\lt0,b\lt0$ ⇒ góc III.</span></div>$$r=2,\quad\alpha=\tfrac\pi6$$$$\arg z_3=-\pi+\tfrac\pi6=-\tfrac{5\pi}6$$`,
            say: "Số thứ ba, trừ căn ba trừ i. Cả hai phần đều âm, điểm ở góc phần tư thứ ba. Modul bằng hai, góc nhọn an pha là pi trên sáu. Ở góc thứ ba ta lấy trừ pi cộng an pha, được trừ năm pi trên sáu. Nhiều bạn viết bảy pi trên sáu, góc đó đúng nhưng không phải giá trị chính." },
          { html: R`<div class="step"><b class="n">4</b><span>$z_4=1-i$: $a>0,b\lt0$ ⇒ góc IV.</span></div>$$r=\sqrt2,\quad\alpha=\tfrac\pi4$$$$\arg z_4=-\tfrac\pi4$$`,
            say: "Số thứ tư, một trừ i. Phần thực dương, phần ảo âm, góc phần tư thứ tư. Modul bằng căn hai, an pha bằng pi trên bốn. Góc thứ tư thì argument là trừ an pha, được trừ pi trên bốn. Số này chính là mẫu trong ví dụ mẫu, em đã có sẵn kết quả để dùng." },
          { html: R`<div class="box warn"><span class="lbl">Điểm nằm trên trục</span>$\arg 3=0$<br>$\arg(-3)=\pi$ (không lấy $-\pi$)<br>$\arg 2i=\frac\pi2$<br>$\arg(-2i)=-\frac\pi2$<br>Số $0$ không có argument.</div>`,
            say: "Còn khi điểm nằm trên trục thì không cần tính tang. Số dương có argument bằng không. Số âm có argument bằng pi, nhớ là không lấy trừ pi. Hai i có argument pi trên hai. Trừ hai i có argument trừ pi trên hai. Riêng số không thì không có argument." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Lượng giác", title: "Chia modul, trừ góc, rồi de Moivre", scenes: [
        { title: "Giải ví dụ mẫu", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Đổi tử, mẫu sang lượng giác, chia, rồi nâng lũy thừa $20$ và đưa góc về $(-\pi,\pi]$.</div>`,
            say: "Cách một, lượng giác. Em hãy dừng video và thử làm theo cách này trước. Viết tử và mẫu dưới dạng lượng giác, chia hai số, nâng lên lũy thừa hai mươi, rồi đưa góc về khoảng từ trừ pi đến pi. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Tử $1+i\sqrt3$: góc I.</span></div>$$r=2,\quad\varphi=\tfrac\pi3$$$$1+i\sqrt3=2e^{i\pi/3}$$`,
            say: "Bước một, tử là một cộng i căn ba. Modul bằng căn của một cộng ba, bằng hai. Cả hai phần đều dương nên góc ở phần tư thứ nhất, cô sin bằng một phần hai, sin bằng căn ba chia hai, vậy góc là pi trên ba. Tử bằng hai e mũ i pi trên ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Mẫu $1-i$: góc IV.</span></div>$$r=\sqrt2,\quad\varphi=-\tfrac\pi4$$$$1-i=\sqrt2\,e^{-i\pi/4}$$`,
            say: "Bước hai, mẫu là một trừ i. Modul bằng căn hai. Điểm ở góc phần tư thứ tư nên góc bằng trừ pi trên bốn. Mẫu bằng căn hai e mũ trừ i pi trên bốn. Như vậy cả tử và mẫu đều đã ở dạng lượng giác, ta chia được ngay." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia modul, <b>trừ</b> góc:</span></div>$$r=\tfrac2{\sqrt2}=\sqrt2$$$$\varphi=\tfrac\pi3-\left(-\tfrac\pi4\right)=\tfrac{7\pi}{12}$$`,
            say: "Bước ba, chia. Modul bằng hai chia căn hai, bằng căn hai. Góc là góc tử trừ góc mẫu: pi trên ba trừ đi trừ pi trên bốn, thành pi trên ba cộng pi trên bốn. Quy đồng mẫu mười hai: bốn pi cộng ba pi bằng bảy pi, chia mười hai. Góc thương là bảy pi trên mười hai." },
          { html: R`<div class="step"><b class="n">4</b><span>De Moivre, $n=20$:</span></div>$$r^{20}=(\sqrt2)^{20}=2^{10}=1024$$$$20\cdot\tfrac{7\pi}{12}=\tfrac{35\pi}3$$`,
            say: "Bước bốn, nâng lũy thừa hai mươi theo de Moivre. Modul bằng căn hai mũ hai mươi, bằng hai mũ mười, bằng một nghìn không trăm hai mươi bốn. Góc bằng hai mươi nhân bảy pi trên mười hai, bằng một trăm bốn mươi pi chia mười hai, rút gọn thành ba mươi lăm pi chia ba." },
          { html: R`<div class="step"><b class="n">5</b><span>Đưa góc về $(-\pi,\pi]$: một vòng $=2\pi=\frac{6\pi}3$.</span></div>$$\tfrac{35\pi}3=12\pi-\tfrac\pi3$$$$\arg z=-\tfrac\pi3$$`,
            say: "Bước năm, đưa góc về giá trị chính. Một vòng tròn là hai pi, tức sáu pi chia ba. Ba mươi lăm bằng sáu nhân sáu trừ một, nên ba mươi lăm pi chia ba bằng mười hai pi trừ pi chia ba. Mười hai pi là sáu vòng nguyên, bỏ đi, còn trừ pi trên ba. Argument chính là trừ pi trên ba." },
          { html: R`<div class="box ex"><span class="lbl">Kết luận</span>$|z|=1024$, $\arg z=-\frac\pi3$.</div>$$z=512-512\sqrt3\,i$$`,
            say: "Kết luận: modul bằng một nghìn không trăm hai mươi bốn, argument bằng trừ pi trên ba. Nếu đề hỏi dạng đại số thì lấy modul nhân cô sin và sin của trừ pi trên ba: được năm trăm mười hai trừ năm trăm mười hai căn ba i. Toàn bộ mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đại số", title: "Dùng hai đẳng thức đẹp (≈ 3 phút)", scenes: [
        { title: "Kiểm lại bằng đại số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $(1+i\sqrt3)^3$ và $(1-i)^2$, rồi tách số mũ $20$.</div>`,
            say: "Cách hai, đại số, không cần tìm góc. Em hãy dừng video và thử làm theo cách này trước. Tính một cộng i căn ba mũ ba, và một trừ i bình phương, rồi tách số mũ hai mươi thành nhóm ba hoặc nhóm hai.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$(1+i\sqrt3)^2=-2+2\sqrt3\,i$</span></div><div class="step"><b class="n">2</b><span>Nhân thêm $1+i\sqrt3$:</span></div>$$(1+i\sqrt3)^3=-8$$`,
            say: "Bước một, bình phương: một cộng i căn ba tất cả bình phương bằng một cộng hai i căn ba trừ ba, tức trừ hai cộng hai căn ba i. Bước hai, nhân tiếp với một cộng i căn ba: trừ hai, trừ hai căn ba i, cộng hai căn ba i, rồi trừ sáu. Phần ảo triệt tiêu, được trừ tám. Đẳng thức này nên thuộc." },
          { html: R`<div class="step"><b class="n">3</b><span>$20=3\cdot6+2$:</span></div>$$(1+i\sqrt3)^{20}=(-8)^6(1+i\sqrt3)^2$$$$=2^{18}(-2+2\sqrt3\,i)$$$$=2^{19}(-1+i\sqrt3)$$`,
            say: "Bước ba, tách mũ hai mươi bằng ba nhân sáu cộng hai. Vậy tử mũ hai mươi bằng trừ tám mũ sáu nhân bình phương của tử. Trừ tám mũ sáu bằng hai mũ mười tám. Nhân với trừ hai cộng hai căn ba i, đặt hai ra ngoài, được hai mũ mười chín nhân trừ một cộng i căn ba." },
          { html: R`<div class="step"><b class="n">4</b><span>$(1-i)^2=-2i$:</span></div>$$(1-i)^{20}=(-2i)^{10}$$$$=2^{10}\,i^{10}=-1024$$`,
            say: "Bước bốn, mẫu. Một trừ i bình phương bằng một trừ hai i trừ một, bằng trừ hai i. Mũ hai mươi bằng trừ hai i mũ mười. Hai mũ mười nhân i mũ mười. Mười chia bốn dư hai, nên i mũ mười bằng i bình phương bằng trừ một. Mẫu bằng trừ một nghìn không trăm hai mươi bốn." },
          { html: R`<div class="step"><b class="n">5</b><span>Chia:</span></div>$$z=\frac{2^{19}(-1+i\sqrt3)}{-2^{10}}$$$$=2^9(1-i\sqrt3)$$$$=512-512\sqrt3\,i$$`,
            say: "Bước năm, chia. Hai mũ mười chín chia hai mũ mười bằng hai mũ chín, bằng năm trăm mười hai. Dấu âm của mẫu đổi dấu tử: trừ một cộng i căn ba thành một trừ i căn ba. Vậy z bằng năm trăm mười hai trừ năm trăm mười hai căn ba i, đúng như cách một." },
          { html: R`<div class="step"><b class="n">6</b><span>Đọc lại $|z|$ và $\arg z$:</span></div>$$|z|=512\cdot2=1024$$<div class="callout">$a>0,b\lt0$ ⇒ góc IV ⇒ $\arg z=-\frac\pi3$ ✔</div>`,
            say: "Bước sáu, đề hỏi modul và argument nên phải đổi ngược. Modul bằng năm trăm mười hai nhân modul của một trừ i căn ba, là hai, được một nghìn không trăm hai mươi bốn. Phần thực dương, phần ảo âm, góc phần tư thứ tư, argument bằng trừ pi trên ba. Hai cách khớp hoàn toàn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Lượng giác</td><td>0</td><td>2 phút</td><td>mặc định</td></tr><tr><td>2. Đại số</td><td>0</td><td>3 phút</td><td>kiểm tra</td></tr></table>`,
            say: "Chọn cách nào? Cách một, lượng giác, mất khoảng hai phút và là cách mặc định. Cách hai, đại số, mất khoảng ba phút, chỉ tiện khi góc là bội của pi trên bốn hoặc pi trên sáu vì lúc đó có đẳng thức đẹp. Cả hai đều chỉ dùng kiến thức chương không." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Đề hỏi modul, argument ⇒ đi thẳng bằng lượng giác.<br>Có tích, thương, lũy thừa ⇒ <b>không khai triển</b>; tính modul và góc riêng rồi mới ghép.</div>`,
            say: "Kết luận: với ví dụ này chọn cách một. Đề hỏi modul và argument nên đi thẳng bằng lượng giác là ngắn nhất. Quy tắc chung cho cả dạng: hễ có tích, thương, lũy thừa thì không khai triển, hãy tính modul và góc của từng thừa số trước rồi mới ghép lại. Cách hai dùng để kiểm tra đáp số khi còn thời gian." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Tìm góc</span>Vẽ nhanh điểm $(a,b)$, xem góc phần tư <b>trước</b>, rồi mới tính $\alpha$ với $\tan\alpha=\left|\frac ba\right|$.</div><div class="callout">Đổi góc: tìm bội của $2\pi$ gần nhất, rồi trừ đi.</div>`,
            say: "Mẹo một: luôn vẽ nhanh điểm a, b và xem nó ở góc phần tư nào trước khi tính. Mẹo hai: khi góc lớn, tìm bội của hai pi gần nhất rồi trừ đi. Ví dụ ba mươi lăm pi chia ba gần mười hai pi nhất, nên còn trừ pi trên ba. Cách làm này nhanh hơn chia phép chia dài." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chia thì <b>trừ</b> góc: $\frac\pi3+\frac\pi4$, không phải $\frac\pi{12}$.<br>• Chỉ dùng $\tan$ mà quên góc phần tư.<br>• $(\sqrt2)^{20}=2^{10}$, không phải $2^{20}$.</div>`,
            say: "Ba bẫy. Một: chia thì trừ góc, mà góc mẫu âm nên thành cộng, kết quả là pi trên ba cộng pi trên bốn chứ không phải pi trên mười hai. Hai: chỉ bấm máy tang ngược mà quên xét góc phần tư, máy chỉ trả góc trong khoảng từ trừ pi trên hai đến pi trên hai. Ba: căn hai mũ hai mươi là hai mũ mười." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $r=\sqrt{a^2+b^2}$.<br>② Xem góc phần tư rồi mới tính góc, lấy $\arg\in(-\pi,\pi]$.<br>③ Nhân modul, cộng góc; chia modul, trừ góc.<br>④ $(1\pm i\sqrt3)^3=-8$, $(1\pm i)^2=\pm2i$.</div>`,
            say: "Tổng kết. Một: modul là căn của a bình cộng b bình. Hai: xem góc phần tư trước rồi mới tính góc, và lấy giá trị chính. Ba: nhân thì nhân modul cộng góc, chia thì chia modul trừ góc. Bốn: thuộc vài đẳng thức đẹp như một cộng i căn ba mũ ba bằng trừ tám, để kiểm tra thật nhanh." },
          { html: R`<div class="box q"><span class="lbl">Đáp số ví dụ</span></div>$$|z|=1024,\ \arg z=-\tfrac\pi3$$`,
            say: "Đáp số của ví dụ mẫu: modul bằng một nghìn không trăm hai mươi bốn, argument bằng trừ pi trên ba. Em muốn luyện thêm thì làm bài hai của giáo trình, trong đó có câu bốn về một cộng cô sin phi cộng i sin phi, rất đáng xem. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
