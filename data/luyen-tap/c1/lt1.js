/* Video giải bài — Chương 1, lt1: Bài tập trong lý thuyết (mục 3.5) — công thức hình chiếu vuông góc */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/lt1"] = {
    id: "g-lt1", title: "Bài tập lý thuyết mục 3.5 — Công thức hình chiếu vuông góc của một vector: ba cách chứng minh", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập lý thuyết — mục 3.5</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh hình chiếu vuông góc của $\vec u$ lên phương $\vec v$ ($\vec v\ne\vec O$) là$$\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\,\vec v$$</div>`,
            say: "Chào em. Đây là video bài tập lý thuyết ở mục ba chấm năm, chương một. Đề yêu cầu chứng minh: hình chiếu vuông góc của vector u lên phương của vector v, với v khác vector không, bằng tích vô hướng của u và v chia cho bình phương độ dài v, rồi nhân với vector v. Công thức này rất hay dùng, nên em cần hiểu nó đến từ đâu." },
          { html: R`<div class="chips"><span class="chip c1">$\vec u$: bất kỳ</span><span class="chip c2">$\vec v\ne\vec O$</span></div><div class="callout">Cần chứng minh một <b>vector</b>: cùng phương $\vec v$, phần còn lại $\vec u-\vec p$ vuông góc $\vec v$.</div>`,
            say: "Thầy gạch chân dữ kiện. U là vector bất kỳ, có thể bằng vector không. V khác vector không, điều kiện này cần để có phương và để chia được. Kết luận là một vector, không phải một số. Và hình chiếu phải thỏa hai tính chất: cùng phương với v, và phần còn lại là u trừ p phải vuông góc với v." },
          { html: R`<div class="box def"><span class="lbl">Định nghĩa</span>$\vec p$ là hình chiếu vuông góc của $\vec u$ lên phương $\vec v$ khi $\vec p=k\vec v$ và $\vec u-\vec p\perp\vec v$.</div><div class="callout">Chứng minh cần đủ hai ý: <b>tồn tại</b> và <b>duy nhất</b>.</div>`,
            say: "Muốn chứng minh, trước hết phải nói rõ định nghĩa. Vector p được gọi là hình chiếu vuông góc của u lên phương v khi p bằng k nhân v với một số k, và u trừ p vuông góc với v. Bài chứng minh tốt phải cho thấy số k đó tồn tại, và chỉ có đúng một số k như vậy." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Chứng minh lý thuyết và ba hướng đi", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 3: tích vô hướng, vuông góc</span><span class="chip c2">Chứng minh công thức</span></div><div class="box ex"><span class="lbl">Dấu hiệu</span>“Chứng minh hình chiếu là …” ⇒ đặt ẩn $k$, dịch “vuông góc” thành $\langle\ ,\ \rangle=0$.</div>`,
            say: "Nhận diện. Đây là bài chứng minh lý thuyết thuộc nhóm tích vô hướng và vuông góc. Dấu hiệu: đề cho sẵn công thức và bảo chứng minh. Cách làm quen thuộc là đặt ẩn k cho hình chiếu, rồi dịch chữ vuông góc thành phương trình tích vô hướng bằng không. Từ một phương trình ta giải ra k." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đại số — ép vuông góc</span></div><div class="chips"><span class="chip c2">Cách 2: hình học — độ dài đại số</span></div><div class="chips"><span class="chip c3">Cách 3: điểm gần nhất — cực tiểu</span></div>`,
            say: "Thầy sẽ chứng minh bằng ba cách. Cách một, đại số: đặt p bằng k v rồi ép vuông góc, đây là lời giải chính. Cách hai, hình học: tính độ dài có dấu của hình chiếu bằng cosin góc, rồi nhân với vector đơn vị. Cách ba: tìm điểm trên đường thẳng gần u nhất, tức cực tiểu một tam thức bậc hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Các tính chất sẽ dùng", scenes: [
        { title: "Cùng phương, vuông góc, tính tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. I §1.3 — cùng phương</span>Với $\vec v\ne\vec O$: $\vec p\parallel\vec v\iff\vec p=k\vec v$.<br>$k\vec v$ cùng hướng $\vec v$ khi $k\gt0$, ngược hướng khi $k\lt0$.</div>`,
            say: "Lý thuyết thứ nhất, mục một chấm ba. Khi v khác vector không, mọi vector cùng phương với v đều viết được dưới dạng k nhân v. Số k dương thì cùng hướng với v, k âm thì ngược hướng, k bằng không thì ta được vector không. Vì thế việc tìm hình chiếu chỉ còn là việc tìm một số k." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §3.5 — tích vô hướng</span>$$\langle\vec a,\vec b\rangle=\|\vec a\|\,\|\vec b\|\cos\varphi$$<br>$\vec a\perp\vec b\iff\langle\vec a,\vec b\rangle=0$.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm năm. Tích vô hướng là tích hai độ dài nhân cosin góc giữa hai vector. Đây là một số. Hai vector vuông góc khi và chỉ khi tích vô hướng bằng không. Quy ước vector không vuông góc với mọi vector, nên điều kiện này vẫn đúng khi một trong hai là vector không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — tính chất</span>$$\langle\vec a-k\vec b,\vec c\rangle=\langle\vec a,\vec c\rangle-k\langle\vec b,\vec c\rangle$$$$\langle\vec v,\vec v\rangle=\|\vec v\|^2$$<br>$\|\vec v\|^2\gt0$ khi $\vec v\ne\vec O$.</div>`,
            say: "Lý thuyết thứ ba, các tính chất cũng ở mục ba chấm năm. Một: tích vô hướng tuyến tính, tức được tách ngoặc và đưa số k ra ngoài. Hai: tích vô hướng của v với chính nó bằng bình phương độ dài v. Ba: số đó dương khi v khác vector không. Ba điều này đủ cho cách một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đặt p = kv và ép vuông góc", title: "Lời giải chính (≈ 2 phút)", scenes: [
        { title: "Chứng minh từng dòng", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $\vec p=k\vec v$. Viết điều kiện $\vec u-\vec p\perp\vec v$ và giải ra $k$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Đặt p bằng k v, viết điều kiện u trừ p vuông góc với v thành tích vô hướng bằng không, khai triển rồi giải ra k. Nhớ chú ý lúc nào được phép chia.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Hình chiếu $\vec p$ cùng phương $\vec v\ne\vec O$, nên $\vec p=k\vec v$ (mục 1.3).</span></div>`,
            say: "Dòng một. Theo định nghĩa, hình chiếu p nằm trên phương v. Vì v khác vector không nên theo mục một chấm ba, p viết được dưới dạng k nhân v. Bây giờ ẩn duy nhất của bài toán là số thực k." },
          { html: R`<div class="step"><b class="n">2</b><span>Điều kiện vuông góc</span></div>$$\vec u-k\vec v\perp\vec v$$$$\iff\langle\vec u-k\vec v,\vec v\rangle=0$$`,
            say: "Dòng hai. Điều kiện vuông góc: vector u trừ k v vuông góc với v. Theo mục ba chấm năm, điều đó tương đương với tích vô hướng của u trừ k v với v bằng không. Em viết dấu tương đương, vì ta sẽ dùng cả hai chiều để có cả tồn tại và duy nhất." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính tuyến tính</span></div>$$\iff\langle\vec u,\vec v\rangle-k\langle\vec v,\vec v\rangle=0$$`,
            say: "Dòng ba. Dùng tính tuyến tính để tách ngoặc: tích vô hướng của u với v, trừ k nhân tích vô hướng của v với v, bằng không. Số k được đưa ra ngoài. Đây đã là phương trình bậc nhất một ẩn k." },
          { html: R`<div class="step"><b class="n">4</b><span>$\langle\vec v,\vec v\rangle=\|\vec v\|^2$</span></div>$$\iff k\,\|\vec v\|^2=\langle\vec u,\vec v\rangle$$`,
            say: "Dòng bốn. Thay tích vô hướng của v với v bằng bình phương độ dài v, rồi chuyển vế: k nhân bình phương độ dài v bằng tích vô hướng của u và v. Cả hai vế đều là số, nên biến đổi như phương trình bình thường." },
          { html: R`<div class="step"><b class="n">5</b><span>$\vec v\ne\vec O$ ⇒ $\|\vec v\|^2\gt0$, được chia</span></div>$$\iff k=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}$$`,
            say: "Dòng năm. Vì v khác vector không nên bình phương độ dài v lớn hơn không, ta được phép chia. Vậy k bằng tích vô hướng của u và v chia bình phương độ dài v. Chỗ này nhất định phải ghi lý do chia được, đó là chỗ người chấm để ý." },
          { html: R`<div class="box sum"><span class="lbl">Tồn tại và duy nhất</span>Chuỗi trên gồm toàn dấu $\iff$: đúng <b>một</b> số $k$ thỏa mãn.</div>`,
            say: "Vì cả chuỗi đều là tương đương, nên có đúng một số k thỏa mãn. Duy nhất: nếu p là hình chiếu thì k bắt buộc bằng phân số trên. Tồn tại: lấy k bằng phân số đó thì đọc ngược lên, điều kiện vuông góc được thỏa mãn. Vậy hình chiếu tồn tại và duy nhất." },
          { html: R`<div class="box pf"><span class="lbl">Kết luận</span>$$\mathrm{pr}_{\vec v}\vec u=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\,\vec v\qquad\square$$</div>`,
            say: "Kết luận. Hình chiếu vuông góc của u lên phương v bằng tích vô hướng của u, v chia bình phương độ dài v, nhân với vector v. Điều phải chứng minh. Toàn bộ chỉ khoảng bốn dòng, không cần chia trường hợp góc nhọn hay góc tù, và đúng cả khi u bằng vector không." },
          { html: R`<div class="box ex"><span class="lbl">Hai trường hợp riêng</span>$\vec u\perp\vec v$: $\vec p=\vec O$.<br>$\vec u=c\vec v$: $\vec p=\vec u$.</div>`,
            say: "Kiểm tra hai trường hợp riêng để thấy công thức hợp lý. Nếu u vuông góc với v thì tích vô hướng bằng không, hình chiếu là vector không. Nếu u đã cùng phương với v, tức u bằng c v, thì tử số bằng c nhân bình phương độ dài v, chia ra được c, nên hình chiếu bằng chính u." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Độ dài đại số nhân vector đơn vị", title: "Nhìn bằng hình học (≈ 2 phút)", scenes: [
        { title: "Góc nhọn, góc vuông, góc tù", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính độ dài có dấu của hình chiếu theo $\|\vec u\|$ và $\cos\varphi$, rồi nhân với vector đơn vị của $\vec v$.</div>`,
            say: "Cách hai, nhìn bằng hình học. Em hãy dừng video và thử làm theo cách này trước. Vẽ u và v chung gốc, hạ vuông góc từ ngọn u xuống đường thẳng chứa v. Tính độ dài có dấu của hình chiếu theo cosin góc, rồi nhân với vector đơn vị.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Vector đơn vị cùng hướng $\vec v$</span></div>$$\vec e=\frac{\vec v}{\|\vec v\|},\quad\|\vec e\|=1$$`,
            say: "Bước một. Lấy vector đơn vị e bằng v chia cho độ dài v. Nó cùng hướng với v và có độ dài một, làm được vì v khác vector không. Mọi vector trên phương v đều viết được thành một số nhân e, và số đó gọi là độ dài đại số." },
          { html: R`<div class="step"><b class="n">2</b><span>Góc $\varphi$ nhọn, $\vec u\ne\vec O$</span></div>$$\vec p=\|\vec u\|\cos\varphi\ \vec e$$<div class="callout">Tam giác vuông: cạnh kề $=$ cạnh huyền $\cdot\cos\varphi$.</div>`,
            say: "Bước hai, trường hợp góc phi giữa u và v nhọn. Ta có tam giác vuông với cạnh huyền là độ dài u. Cạnh kề góc phi là đoạn hình chiếu, bằng độ dài u nhân cosin phi. Hình chiếu cùng hướng với v, nên p bằng độ dài u nhân cosin phi, nhân vector e." },
          { html: R`<div class="step"><b class="n">3</b><span>Góc $\varphi$ tù: hình chiếu <b>ngược hướng</b> $\vec v$</span></div>$$\|\vec p\|=\|\vec u\|\cos(180^\circ-\varphi)$$$$\vec p=-\|\vec p\|\,\vec e=\|\vec u\|\cos\varphi\ \vec e$$`,
            say: "Bước ba, góc tù. Khi đó hình chiếu nằm về phía ngược với v. Trong tam giác vuông, góc kề là một trăm tám mươi độ trừ phi, nên độ dài hình chiếu bằng độ dài u nhân cosin góc kề đó, tức bằng trừ độ dài u nhân cosin phi. Nhân thêm dấu trừ vì ngược hướng, hai dấu trừ triệt tiêu, công thức vẫn giữ nguyên." },
          { html: R`<div class="step"><b class="n">4</b><span>$\varphi=90^\circ$: $\cos\varphi=0$, $\vec p=\vec O$ ✔<br>$\vec u=\vec O$: $\vec p=\vec O$, công thức cần chứng minh cũng cho $\vec O$ ✔</span></div>`,
            say: "Bước bốn, hai trường hợp còn lại. Góc vuông: cosin bằng không, hình chiếu là vector không, công thức vẫn đúng. Nếu u bằng vector không thì góc phi không xác định, nên phải xét riêng: hình chiếu là vector không, và công thức của đề cũng cho vector không vì tích vô hướng bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Thay $\cos\varphi$ bằng tích vô hướng</span></div>$$\|\vec u\|\cos\varphi=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|}$$`,
            say: "Bước năm. Từ định nghĩa tích vô hướng, độ dài u nhân độ dài v nhân cosin phi bằng tích vô hướng. Chia hai vế cho độ dài v, được độ dài u nhân cosin phi bằng tích vô hướng chia độ dài v. Đó chính là độ dài đại số của hình chiếu." },
          { html: R`<div class="box pf"><span class="lbl">Ghép lại</span>$$\vec p=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|}\cdot\frac{\vec v}{\|\vec v\|}$$$$=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\,\vec v\qquad\square$$</div>`,
            say: "Ghép lại: p bằng độ dài đại số nhân vector đơn vị, tức tích vô hướng chia độ dài v, nhân với v chia độ dài v. Hai mẫu nhân nhau thành bình phương độ dài v. Ra đúng công thức. Nhìn như vậy em hiểu vì sao có bình phương: một lần để đo độ dài, một lần để tạo vector đơn vị." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Điểm gần nhất (cực tiểu)", title: "Tam thức bậc hai theo k (≈ 3 phút)", scenes: [
        { title: "Cực tiểu khoảng cách", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm $k$ để $\|\vec u-k\vec v\|^2$ nhỏ nhất.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Cho k chạy, điểm k v chạy trên đường thẳng theo phương v. Tìm k làm khoảng cách từ u đến k v nhỏ nhất, bằng cách xét bình phương độ dài của u trừ k v.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Bình phương độ dài là tích vô hướng với chính nó</span></div>$$f(k)=\langle\vec u-k\vec v,\ \vec u-k\vec v\rangle$$`,
            say: "Bước một. Gọi f của k là bình phương độ dài vector u trừ k v. Theo tính chất, bình phương độ dài bằng tích vô hướng của vector với chính nó. Viết như vậy để dùng được tính tuyến tính, giống như khai triển một hằng đẳng thức." },
          { html: R`<div class="step"><b class="n">2</b><span>Khai triển</span></div>$$f(k)=\|\vec v\|^2k^2-2\langle\vec u,\vec v\rangle k+\|\vec u\|^2$$`,
            say: "Bước hai, khai triển hai ngoặc. U với u cho bình phương độ dài u. Hai số hạng chéo cho trừ hai k nhân tích vô hướng của u và v. V với v cho k bình nhân bình phương độ dài v. Được một tam thức bậc hai theo k, với hệ số của k bình là bình phương độ dài v, dương." },
          { html: R`<div class="step"><b class="n">3</b><span>Đặt $k_0=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}$, tách bình phương</span></div>$$f(k)=\|\vec v\|^2(k-k_0)^2+f(k_0)$$`,
            say: "Bước ba. Đỉnh parabol là k không bằng tích vô hướng chia bình phương độ dài v. Viết f thành bình phương độ dài v nhân k trừ k không tất cả bình, cộng f tại k không. Số hạng đầu không âm, bằng không chỉ khi k bằng k không. Vậy f nhỏ nhất đúng tại k không, và chỉ tại đó." },
          { html: R`<div class="step"><b class="n">4</b><span>Điểm gần nhất là chân vuông góc</span></div>$$\langle\vec u-k_0\vec v,\vec v\rangle$$$$=\langle\vec u,\vec v\rangle-k_0\|\vec v\|^2=0$$`,
            say: "Bước bốn. Cần nối điểm gần nhất với định nghĩa hình chiếu. Tính tích vô hướng của u trừ k không v với v: bằng tích vô hướng của u, v trừ k không nhân bình phương độ dài v. Thay k không vào thì hai số bằng nhau, hiệu bằng không. Vậy u trừ k không v vuông góc với v, đúng là hình chiếu." },
          { html: R`<div class="box pf"><span class="lbl">Kết luận</span>Hình chiếu là $k_0\vec v$, điểm của phương $\vec v$ gần $\vec u$ nhất.</div><div class="callout">Đẳng thức ở bước 3 chính là Pythagore: $\|\vec u-k\vec v\|^2=d^2+\|(k-k_0)\vec v\|^2$.</div>`,
            say: "Kết luận: hình chiếu là k không nhân v, và nó là vector gần u nhất trên phương v. Đẳng thức tách bình phương ở bước ba thật ra là định lý Pythagore: cạnh huyền bình bằng đường vuông góc bình cộng đoạn lệch bình. Ý này giải thích vì sao khoảng cách điểm đến đường thẳng đi qua chân đường vuông góc." }
        ]}
      ]},

      /* ================= THỬ BẰNG SỐ ================= */
      { sec: "Thử công thức bằng số", title: "Ví dụ cụ thể (≈ 1 phút)", scenes: [
        { title: "Thử với u = (1,0,1), v = (0,1,1)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$\vec u=(1,0,1)$, $\vec v=(0,1,1)$. Tính hình chiếu và kiểm tra vuông góc.</div>`,
            say: "Thử công thức bằng số cho chắc. Em hãy dừng video và thử làm trước. U bằng một, không, một. V bằng không, một, một. Tính hình chiếu của u lên v, rồi kiểm tra phần còn lại có vuông góc với v không.", wait: 60 },
          { html: R`$$\langle\vec u,\vec v\rangle=1,\qquad\|\vec v\|^2=2$$`,
            say: "Tích vô hướng: một nhân không, cộng không nhân một, cộng một nhân một, bằng một. Bình phương độ dài v: không bình cộng một bình cộng một bình, bằng hai. Vậy hệ số k bằng một phần hai." },
          { html: R`$$\vec p=\left(0,\tfrac12,\tfrac12\right)$$$$\vec u-\vec p=\left(1,-\tfrac12,\tfrac12\right)$$`,
            say: "Hình chiếu p bằng một phần hai nhân v, được không, một phần hai, một phần hai. Phần còn lại u trừ p bằng một, trừ một phần hai, một phần hai. Cộng p với phần còn lại phải ra lại u." },
          { html: R`$$\langle\vec u-\vec p,\vec v\rangle=-\tfrac12+\tfrac12=0\ ✔$$`,
            say: "Kiểm tra vuông góc: một nhân không, trừ một phần hai nhân một, cộng một phần hai nhân một, bằng không. Đúng. Ngoài ra góc giữa u và v ở đây là sáu mươi độ, độ dài u là căn hai, cosin bằng một nửa, nên hình chiếu dài căn hai chia hai, khớp với cách hai." },
          { html: R`<div class="box sum"><span class="lbl">Đổi $\vec v$ thành $2\vec v$</span>$$k=\frac{2}{8}=\tfrac14,\quad k\cdot2\vec v=\left(0,\tfrac12,\tfrac12\right)$$Hình chiếu không đổi ✔</div>`,
            say: "Thử thêm một điều hay. Thay v bằng hai v: tử số thành hai, mẫu thành tám, k bằng một phần tư, nhân với hai v vẫn được không, một phần hai, một phần hai. Hình chiếu chỉ phụ thuộc phương của v, không phụ thuộc độ dài. Công thức sai thiếu bình phương sẽ không qua được phép thử này." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Mạnh ở</b></td></tr><tr><td>1 ép vuông góc 🏆</td><td>Ch. I §1.3, §3.5</td><td>≈ 2 phút</td><td>gọn, chặt</td></tr><tr><td>2 hình học</td><td>Ch. I §1.3, §3.5</td><td>≈ 2 phút</td><td>dễ nhớ</td></tr><tr><td>3 cực tiểu</td><td>§3.5, lớp 10</td><td>≈ 3 phút</td><td>hiểu khoảng cách</td></tr></table>`,
            say: "So sánh ba cách. Cách một, ép vuông góc, khoảng hai phút, ngắn gọn và chặt chẽ. Cách hai, hình học, cũng khoảng hai phút nhưng phải xét góc nhọn, góc tù và vector không, dễ bị trừ điểm nếu sót. Cách ba, cực tiểu, khoảng ba phút, cho thấy vì sao hình chiếu là điểm gần nhất." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>. Ghi đủ: $\vec p=k\vec v$, điều kiện vuông góc, $\vec v\ne\vec O$ nên chia được, $k$ duy nhất.</div>`,
            say: "Đi thi hãy chọn cách một. Trình bày đủ bốn ý: p bằng k v, điều kiện vuông góc viết thành tích vô hướng bằng không, nêu rõ v khác vector không nên được chia, và kết luận k duy nhất. Cách hai dùng để nhớ công thức, cách ba dùng để hiểu bài toán khoảng cách." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc bài tương tự</span>“Chứng minh công thức hình chiếu …” ⇒ đặt $\vec p$ = tổ hợp ẩn số, ép phần dư vuông góc.</div>`,
            say: "Quy tắc chung cho bài tương tự. Muốn tìm hình chiếu lên một đường thẳng hay một mặt phẳng, hãy đặt hình chiếu theo các ẩn số, rồi ép phần dư u trừ p vuông góc với từng vector chỉ phương. Ở đây một chỉ phương nên một phương trình. Với mặt phẳng có hai chỉ phương thì hai phương trình." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhớ đúng công thức", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhớ</span>Mẫu là $\|\vec v\|^2$ (phương được chiếu <b>lên</b>). Kết quả là <b>vector</b> cùng phương $\vec v$.</div>`,
            say: "Mẹo nhớ. Mẫu số là bình phương độ dài của v, tức vector mà ta chiếu lên, không phải vector bị chiếu. Và kết quả phải là một vector cùng phương với v. Nếu em viết ra một con số thì đó mới là độ dài đại số, chưa phải hình chiếu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Viết mẫu $\|\vec v\|$ (thiếu bình phương).<br>• Viết mẫu $\|\vec u\|^2$.<br>• Quên điều kiện $\vec v\ne\vec O$.<br>• “Chia cho vector $\vec v$”: vô nghĩa.</div>`,
            say: "Các bẫy. Một: thiếu bình phương ở mẫu. Hai: viết nhầm bình phương độ dài u. Ba: quên nói v khác vector không khi chia. Bốn: từ tích vô hướng rút gọn v ở hai vế, tức chia cho một vector, điều này không có nghĩa. Ta chỉ được chia cho một số khác không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm 10 giây</span>Thay $\vec v$ bằng $2\vec v$: hình chiếu phải <b>không đổi</b>.</div>`,
            say: "Mẹo kiểm tra công thức trong mười giây: thay v bằng hai v. Tử số gấp hai, vector v ở ngoài gấp hai, mẫu bình phương gấp bốn. Hai nhân hai chia bốn bằng một, nên kết quả không đổi. Công thức nào đổi giá trị sau phép thay này là công thức sai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ công thức hình chiếu", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Công thức</span>$$\mathrm{pr}_{\vec v}\vec u=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\,\vec v$$</div>`,
            say: "Tóm tắt. Hình chiếu vuông góc của u lên phương v bằng tích vô hướng của u và v chia bình phương độ dài v, nhân với v. Ta đã chứng minh bằng ba cách: ép vuông góc, tính độ dài đại số bằng cosin, và tìm điểm gần nhất bằng tam thức bậc hai." },
          { html: R`<div class="callout">🎯 Đặt ẩn $k$ · ép $\vec u-k\vec v\perp\vec v$ · chia vì $\vec v\ne\vec O$. Công thức này dùng lại ở bài hình chiếu điểm lên đường thẳng (bài bổ sung 5).</div>`,
            say: "Ghi nhớ ba động tác: đặt ẩn k, ép u trừ k v vuông góc với v, và chia được vì v khác vector không. Công thức này dùng lại ngay khi tìm hình chiếu của một điểm lên đường thẳng, ví dụ bài bổ sung năm. Em hãy tự viết lại chứng minh mà không nhìn video." }
        ]}
      ]}
    ]
  };
})();
