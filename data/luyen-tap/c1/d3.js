/* Video giải bài — Chương 1, d3: Dạng 3 — ví dụ mẫu (góc giữa u = (1,0,1) và v = (0,1,1)) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d3"] = {
    id: "g-d3", title: "Dạng 3 — Tích vô hướng: góc, vuông góc, hình chiếu", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 3 — Tích vô hướng</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Tính góc giữa $\vec u=(1,0,1)$ và $\vec v=(0,1,1)$.</div>`,
            say: "Chào em. Đây là video về cả dạng ba của chương một: tích vô hướng, dùng để tính góc, xét vuông góc và tìm hình chiếu. Ví dụ mẫu: tính góc giữa hai vector u bằng một, không, một và v bằng không, một, một. Thầy sẽ dạy cả ba việc của dạng, rồi giải ví dụ này bằng ba cách." },
          { html: R`<div class="chips"><span class="chip c1">Hai <b>vector</b></span><span class="chip c2">Tọa độ đã biết</span><span class="chip c3">Góc trong $[0^\circ,180^\circ]$</span></div>`,
            say: "Thầy gạch chân dữ kiện. Đề cho hai vector, không phải hai đường thẳng, và cho đủ tọa độ. Điều này quan trọng: góc giữa hai vector nhận giá trị từ không đến một trăm tám mươi độ, nên có thể là góc tù. Ta sẽ không lấy trị tuyệt đối ở bất cứ bước nào." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Ba việc của dạng 3", scenes: [
        { title: "Khi nào là dạng 3? Các bước chung", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Tính góc</span><span class="chip c2">Điều kiện vuông góc</span><span class="chip c3">Hình chiếu lên một phương</span></div><div class="callout">Từ khóa: “góc”, “vuông góc”, “hình chiếu”.</div>`,
            say: "Khi nào em gặp dạng ba? Khi đề hỏi góc giữa hai vector, hỏi điều kiện để hai vector vuông góc, hoặc hỏi hình chiếu của một vector lên một phương. Ba từ khóa đó là góc, vuông góc và hình chiếu. Cả ba đều giải bằng một công cụ duy nhất là tích vô hướng." },
          { html: R`<div class="step"><b class="n">①</b><span>Tính $\langle\vec u,\vec v\rangle=u_1v_1+u_2v_2+u_3v_3$.</span></div><div class="step"><b class="n">②</b><span>Tính độ dài cần thiết.</span></div><div class="step"><b class="n">③</b><span>Thế vào công thức góc / cho bằng $0$ / công thức hình chiếu.</span></div>`,
            say: "Ba bước chung. Bước một, tính tích vô hướng bằng cách nhân từng cặp tọa độ tương ứng rồi cộng lại. Bước hai, tính các độ dài cần dùng. Bước ba, tùy câu hỏi: thế vào công thức cosin để tìm góc, cho tích vô hướng bằng không nếu cần vuông góc, hoặc thế vào công thức hình chiếu." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ công cụ cho ba cách", scenes: [
        { title: "Tích vô hướng, độ dài, tích hữu hướng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. I §3.5 — Tích vô hướng là một SỐ</span>$$\langle\vec u,\vec v\rangle=\|\vec u\|\,\|\vec v\|\cos\varphi$$với $\varphi$ là góc giữa $\vec u$, $\vec v$.</div>`,
            say: "Lý thuyết thứ nhất, định nghĩa ở mục ba chấm năm. Tích vô hướng của hai vector là một số, không phải vector. Nó bằng độ dài u nhân độ dài v nhân cosin của góc phi giữa hai vector. Góc phi ở đây nằm trong khoảng từ không đến một trăm tám mươi độ." },
          { html: R`<div class="box thm"><span class="lbl">§3.5 — Công thức tọa độ</span>$$\langle\vec u,\vec v\rangle=u_1v_1+u_2v_2+u_3v_3$$</div>$$\cos\varphi=\frac{\langle\vec u,\vec v\rangle}{\|\vec u\|\,\|\vec v\|}$$`,
            say: "Công thức qua tọa độ: nhân tọa độ thứ nhất với nhau, tọa độ thứ hai với nhau, tọa độ thứ ba với nhau, rồi cộng ba tích lại. Từ định nghĩa suy ra cosin của góc bằng tích vô hướng chia cho tích hai độ dài. Công thức này dùng được khi cả hai vector khác vector không." },
          { html: R`<div class="box thm"><span class="lbl">§3.5 — Dấu và vuông góc</span>$\langle\vec u,\vec v\rangle\gt0$: góc nhọn<br>$\langle\vec u,\vec v\rangle=0$: $\vec u\perp\vec v$<br>$\langle\vec u,\vec v\rangle\lt0$: góc tù</div>`,
            say: "Dấu của tích vô hướng báo trước loại góc. Dương thì góc nhọn. Bằng không thì vuông góc. Âm thì góc tù. Vì hai độ dài luôn dương nên dấu của cosin chính là dấu của tích vô hướng. Em nên nhìn dấu này trước khi bấm ra góc." },
          { html: R`<div class="box thm"><span class="lbl">§3.3, §3.4 và định lý cosin</span>$\|\vec v\|=\sqrt{v_1^2+v_2^2+v_3^2}$<br>Tam giác cạnh $\vec u$, $\vec v$, $\vec u-\vec v$:</div>$$\|\vec u-\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$$$$-\,2\|\vec u\|\|\vec v\|\cos\varphi$$`,
            say: "Lý thuyết thứ hai, cho cách hai. Độ dài là căn của tổng bình phương. Đặt u và v chung gốc, cạnh thứ ba của tam giác là vector u trừ v. Theo định lý cosin lớp mười, bình phương cạnh thứ ba bằng tổng bình phương hai cạnh kia trừ hai lần tích hai cạnh đó nhân cosin góc xen giữa." },
          { html: R`<div class="box thm"><span class="lbl">§3.6 — Tích hữu hướng</span>$\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\|\,|\sin\varphi|$</div><div class="callout">Chia cho $\langle\vec u,\vec v\rangle=\|\vec u\|\|\vec v\|\cos\varphi$ được $\tan\varphi$ (khi $\cos\varphi\neq0$).</div>`,
            say: "Lý thuyết thứ ba, cho cách ba. Độ dài của tích hữu hướng bằng độ dài u nhân độ dài v nhân sin của góc giữa chúng. Vì góc từ không đến một trăm tám mươi độ nên sin không âm. Chia cho tích vô hướng ta được tang của góc, với điều kiện cosin khác không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Công thức cosin qua tọa độ", title: "Cách chuẩn (≈ 1 phút)", scenes: [
        { title: "Giải ví dụ bằng Cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\langle\vec u,\vec v\rangle$, $\|\vec u\|$, $\|\vec v\|$ rồi suy ra $\cos\varphi$.</div>`,
            say: "Cách một, dùng công thức cosin. Em hãy dừng video và thử làm theo cách này trước. Tính tích vô hướng của u và v, tính độ dài của u và độ dài của v, rồi thế vào công thức cosin. Từ giá trị cosin em suy ra góc.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\langle\vec u,\vec v\rangle=1\cdot0+0\cdot1+1\cdot1=1$</span></div>`,
            say: "Bước một, tích vô hướng. Một nhân không bằng không. Không nhân một bằng không. Một nhân một bằng một. Cộng lại được một. Số này dương, nên ta biết ngay góc cần tìm là góc nhọn." },
          { html: R`<div class="step"><b class="n">2</b><span>$\|\vec u\|=\sqrt{1+0+1}=\sqrt2$</span></div><div class="step"><b class="n">3</b><span>$\|\vec v\|=\sqrt{0+1+1}=\sqrt2$</span></div>`,
            say: "Bước hai, độ dài u: một bình phương cộng không cộng một bình phương bằng hai, lấy căn được căn hai. Bước ba, độ dài v: không cộng một cộng một bằng hai, cũng được căn hai. Hai vector dài bằng nhau." },
          { html: R`<div class="step"><b class="n">4</b><span>$\cos\varphi=\frac1{\sqrt2\cdot\sqrt2}=\frac12$</span></div><div class="box sum"><span class="lbl">Cách 1</span>$\varphi=60^\circ$</div>`,
            say: "Bước bốn. Cosin phi bằng một chia cho căn hai nhân căn hai, tức một phần hai. Trong khoảng từ không đến một trăm tám mươi độ, chỉ có góc sáu mươi độ có cosin bằng một phần hai. Vậy góc giữa hai vector là sáu mươi độ. Cách này mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhìn tam giác (định lý cosin)", title: "Ba cạnh bằng nhau (≈ 1 phút)", scenes: [
        { title: "Giải ví dụ bằng Cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\|\vec u-\vec v\|$. Tam giác có ba cạnh $\|\vec u\|$, $\|\vec v\|$, $\|\vec u-\vec v\|$ có gì đặc biệt?</div>`,
            say: "Cách hai, nhìn tam giác. Em hãy dừng video và thử làm theo cách này trước. Đặt u và v chung gốc, cạnh còn lại của tam giác là u trừ v. Tính độ dài của u trừ v, rồi xem tam giác với ba cạnh đó có gì đặc biệt.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec u-\vec v=(1,-1,0)$</span></div><div class="step"><b class="n">2</b><span>$\|\vec u-\vec v\|=\sqrt{1+1+0}=\sqrt2$</span></div>`,
            say: "Vector u trừ v: một trừ không bằng một, không trừ một bằng trừ một, một trừ một bằng không. Độ dài: một cộng một cộng không bằng hai, lấy căn được căn hai." },
          { html: R`<div class="box sum"><span class="lbl">Cách 2</span>Ba cạnh $\sqrt2,\ \sqrt2,\ \sqrt2$ ⇒ tam giác <b>đều</b> ⇒ $\varphi=60^\circ$.</div>`,
            say: "Ba cạnh của tam giác đều bằng căn hai, nên tam giác đều. Góc giữa hai cạnh u và v là góc trong của tam giác đều, bằng sáu mươi độ. Ta không cần chia hay bấm máy. Cách này đẹp khi độ dài ba cạnh trùng nhau hoặc tạo thành tam giác quen thuộc." },
          { html: R`<div class="callout">Tổng quát:</div>$$\cos\varphi=\frac{\|\vec u\|^2+\|\vec v\|^2-\|\vec u-\vec v\|^2}{2\|\vec u\|\,\|\vec v\|}$$<div class="callout">Kiểm: $\frac{2+2-2}{4}=\frac12$ ✔</div>`,
            say: "Khi tam giác không đặc biệt, ta vẫn dùng được công thức suy từ định lý cosin: cosin bằng tổng bình phương hai độ dài trừ bình phương độ dài hiệu, chia cho hai lần tích hai độ dài. Thử với ví dụ: hai cộng hai trừ hai, chia bốn, bằng một phần hai, đúng như cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Qua tích hữu hướng", title: "sin, tan và dấu của tích vô hướng (≈ 2 phút)", scenes: [
        { title: "Giải ví dụ bằng Cách 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\vec u\times\vec v$ và độ dài. Suy ra $\sin\varphi$ — có mấy góc thỏa? Chọn góc nào?</div>`,
            say: "Cách ba, đi qua tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Tính tích hữu hướng của u và v, rồi tính độ dài của nó. Suy ra sin của góc. Có mấy góc từ không đến một trăm tám mươi độ cùng sin đó, và ta chọn góc nào?", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Thành phần 1: $0\cdot1-1\cdot1=-1$</span></div><div class="step"><b class="n">2</b><span>Thành phần 2: $1\cdot0-1\cdot1=-1$</span></div><div class="step"><b class="n">3</b><span>Thành phần 3: $1\cdot1-0\cdot0=1$</span></div>`,
            say: "Tính tích hữu hướng. Thành phần thứ nhất: không nhân một trừ một nhân một, bằng trừ một. Thành phần thứ hai: một nhân không trừ một nhân một, bằng trừ một. Thành phần thứ ba: một nhân một trừ không nhân không, bằng một. Vậy tích hữu hướng là trừ một, trừ một, một." },
          { html: R`<div class="step"><b class="n">4</b><span>$\|\vec u\times\vec v\|=\sqrt3$</span></div><div class="step"><b class="n">5</b><span>$\sin\varphi=\frac{\sqrt3}{\sqrt2\cdot\sqrt2}=\frac{\sqrt3}2$</span></div><div class="callout">⇒ $\varphi=60^\circ$ <b>hoặc</b> $120^\circ$.</div>`,
            say: "Độ dài tích hữu hướng bằng căn của một cộng một cộng một, là căn ba. Sin phi bằng căn ba chia cho căn hai nhân căn hai, bằng căn ba phần hai. Đến đây có hai góc cùng thỏa: sáu mươi độ và một trăm hai mươi độ. Chỉ dùng sin thì chưa đủ để kết luận." },
          { html: R`<div class="step"><b class="n">6</b><span>$\langle\vec u,\vec v\rangle=1\gt0$ ⇒ góc nhọn.</span></div><div class="box sum"><span class="lbl">Cách 3</span>$\varphi=60^\circ$, $\tan\varphi=\dfrac{\sqrt3}{1}$ ✔</div>`,
            say: "Ta phải xét thêm dấu của tích vô hướng. Tích vô hướng bằng một, dương, nên góc nhọn, chọn sáu mươi độ. Kiểm lại bằng tang: tang phi bằng độ dài tích hữu hướng chia tích vô hướng, tức căn ba chia một, đúng là tang của sáu mươi độ. Cách này mất khoảng hai phút." }
        ]}
      ]},

      /* ================= KHÔNG LẤY TRỊ TUYỆT ĐỐI ================= */
      { sec: "Góc tù: không lấy trị tuyệt đối", title: "Góc hai vector khác góc hai đường thẳng", scenes: [
        { title: "Đổi chiều một vector", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính góc giữa $\vec u=(1,0,1)$ và $-\vec v=(0,-1,-1)$.</div>`,
            say: "Một biến thể để thấy bẫy lớn nhất của dạng. Em hãy dừng video và thử làm theo cách này trước. Vẫn vector u, còn vector thứ hai là vector đối của v, tức không, trừ một, trừ một. Hãy tính góc giữa hai vector này, chú ý dấu của tích vô hướng.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\langle\vec u,-\vec v\rangle=-1$; độ dài vẫn $\sqrt2$, $\sqrt2$.</span></div><div class="step"><b class="n">2</b><span>$\cos=-\frac12$ ⇒ góc $120^\circ$.</span></div>`,
            say: "Tích vô hướng đổi dấu thành trừ một, còn độ dài không đổi. Cosin bằng trừ một phần hai, nên góc là một trăm hai mươi độ. Đúng như hình vẽ: đổi chiều một vector thì góc mới bù với góc cũ, sáu mươi cộng một trăm hai mươi bằng một trăm tám mươi." },
          { html: R`<div class="box warn"><span class="lbl">Phân biệt</span>Góc giữa hai <b>vector</b>: $\in[0^\circ,180^\circ]$, <b>không</b> trị tuyệt đối.<br>Góc giữa hai <b>đường thẳng</b>: $\in[0^\circ,90^\circ]$, có trị tuyệt đối (Dạng 10).</div>`,
            say: "Ghi nhớ sự phân biệt này. Góc giữa hai vector nằm từ không đến một trăm tám mươi độ, công thức không có trị tuyệt đối. Góc giữa hai đường thẳng nằm từ không đến chín mươi độ, công thức lấy trị tuyệt đối của tích vô hướng, em sẽ học ở dạng mười. Hai đường thẳng mang hai vector này đều tạo góc sáu mươi độ." }
        ]}
      ]},

      /* ================= VUÔNG GÓC ================= */
      { sec: "Việc 2 — Vuông góc", title: "Giải phương trình tích vô hướng bằng 0", scenes: [
        { title: "Tìm tham số để vuông góc", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm $m$ để $\vec w=(m,1,1)$ vuông góc với $\vec u=(1,0,1)$.</div>`,
            say: "Việc thứ hai của dạng: điều kiện vuông góc. Em hãy dừng video và thử làm theo cách này trước. Tìm m để vector w bằng m, một, một vuông góc với vector u bằng một, không, một. Gợi ý: hai vector vuông góc khi tích vô hướng bằng không.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\langle\vec u,\vec w\rangle=1\cdot m+0\cdot1+1\cdot1=m+1$</span></div><div class="step"><b class="n">2</b><span>$m+1=0\iff m=-1$</span></div>`,
            say: "Tích vô hướng của u và w bằng một nhân m, cộng không nhân một, cộng một nhân một, bằng m cộng một. Cho bằng không, được m bằng trừ một. Chỉ có một phương trình bậc nhất, không cần tính độ dài hay góc." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại</span>$\vec w=(-1,1,1)$: $\ -1+0+1=0$ ✔</div>`,
            say: "Thử lại: w bằng trừ một, một, một. Tích vô hướng với u bằng trừ một cộng không cộng một, bằng không. Đúng là vuông góc. Muốn thử chỉ tốn năm giây, em nên luôn làm." }
        ]}
      ]},

      /* ================= HÌNH CHIẾU ================= */
      { sec: "Việc 3 — Hình chiếu", title: "Hình chiếu của u lên phương v", scenes: [
        { title: "Lập công thức và áp dụng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm hình chiếu vuông góc của $\vec u=(1,0,1)$ lên phương $\vec v=(0,1,1)$.</div>`,
            say: "Việc thứ ba: hình chiếu. Em hãy dừng video và thử làm theo cách này trước. Tìm hình chiếu vuông góc của vector u lên phương của vector v. Gợi ý: hình chiếu có dạng k nhân v, và phần còn lại là u trừ hình chiếu phải vuông góc với v.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Hình chiếu $\vec p=k\vec v$.</span></div><div class="step"><b class="n">2</b><span>$\vec u-k\vec v\perp\vec v$:</span></div>$$\langle\vec u,\vec v\rangle-k\|\vec v\|^2=0$$`,
            say: "Hình chiếu nằm trên phương v nên viết được dưới dạng p bằng k nhân v. Điều kiện vuông góc: tích vô hướng của u trừ k v với v bằng không. Tách theo tính tuyến tính, ta được tích vô hướng của u và v, trừ k lần bình phương độ dài v, bằng không." },
          { html: R`$$k=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}$$$$\operatorname{pr}_{\vec v}\vec u=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\,\vec v$$<div class="callout">Mẫu là <b>bình phương</b> độ dài.</div>`,
            say: "Giải ra k bằng tích vô hướng chia cho bình phương độ dài v. Thế lại, ta có công thức hình chiếu trong giáo trình: tích vô hướng chia bình phương độ dài v, rồi nhân với vector v. Mẫu số là bình phương độ dài, không phải độ dài. Kết quả là một vector." },
          { html: R`<div class="step"><b class="n">3</b><span>$k=\dfrac{1}{2}$</span></div>$$\operatorname{pr}_{\vec v}\vec u=\left(0,\ \frac12,\ \frac12\right)$$`,
            say: "Áp số. Tích vô hướng bằng một, bình phương độ dài v bằng hai, nên k bằng một phần hai. Hình chiếu bằng một phần hai nhân không, một, một, tức là không, một phần hai, một phần hai." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại</span>$\vec u-\vec p=\left(1,-\frac12,\frac12\right)$<br>Tích với $\vec v$: $0-\frac12+\frac12=0$ ✔</div>`,
            say: "Thử lại: u trừ p bằng một, trừ một phần hai, một phần hai. Nhân vô hướng với v: một nhân không, cộng trừ một phần hai nhân một, cộng một phần hai nhân một, bằng không. Đúng là phần còn lại vuông góc với v." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Cosin</td><td>Ch. I §3.5</td><td>≈ 1 phút</td><td>Mọi bài</td></tr><tr><td>2. Tam giác</td><td>§3.3, §3.4</td><td>≈ 1 phút</td><td>Cạnh đẹp</td></tr><tr><td>3. Hữu hướng</td><td>§3.5, §3.6</td><td>≈ 2 phút</td><td>Đã có $\vec u\times\vec v$</td></tr></table>`,
            say: "Bảng so sánh ba cách tính góc. Cách một, công thức cosin, khoảng một phút, dùng cho mọi bài. Cách hai, nhìn tam giác, khoảng một phút, hay khi các cạnh đẹp. Cách ba, tích hữu hướng, khoảng hai phút, chỉ có lợi khi đề đã cho hoặc em đã tính sẵn tích hữu hướng." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ mẫu</span><b>Cách 1</b>: $\cos=\frac12$ ⇒ $60^\circ$.</div>`,
            say: "Cho ví dụ mẫu, cách nên chọn là cách một. Tích vô hướng bằng một, hai độ dài đều là căn hai, cosin bằng một phần hai, góc sáu mươi độ. Trình bày ba dòng là đủ điểm, không cần thêm gì." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung của dạng 3</span><b>Góc</b> ⇒ công thức cosin.<br><b>Vuông góc</b> ⇒ $\langle\vec u,\vec v\rangle=0$.<br><b>Hình chiếu</b> ⇒ $\dfrac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\vec v$.</div>`,
            say: "Quy tắc chung cho cả dạng. Hỏi góc thì dùng công thức cosin. Hỏi vuông góc thì cho tích vô hướng bằng không. Hỏi hình chiếu thì lấy tích vô hướng chia bình phương độ dài của phương chiếu, rồi nhân với vector chỉ phương đó. Ba dòng này bao trọn dạng ba." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn dấu trước</span>Dương: nhọn. Bằng $0$: vuông. Âm: tù.</div><div class="callout">Nhân $\vec u$ hoặc $\vec v$ với số <b>dương</b> không đổi góc ⇒ rút gọn trước.</div>`,
            say: "Mẹo nhìn nhanh. Thứ nhất, nhìn dấu tích vô hướng để biết góc nhọn, vuông hay tù trước khi tính, nhờ đó phát hiện sai dấu. Thứ hai, nhân một vector với số dương không làm đổi góc, nên nếu các tọa độ có thừa số chung thì rút ra trước cho số nhỏ lại." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Lấy trị tuyệt đối khi tính góc hai <b>vector</b>.<br>• Chỉ dùng $\sin$, lẫn $60^\circ$ với $120^\circ$.<br>• Hình chiếu: mẫu là $\|\vec v\|^2$.<br>• Tích vô hướng là <b>số</b>.</div>`,
            say: "Bốn lỗi hay gặp. Một: lấy trị tuyệt đối khi tính góc giữa hai vector, làm mất góc tù. Hai: chỉ dùng sin mà không xét dấu tích vô hướng, nên lẫn sáu mươi với một trăm hai mươi độ. Ba: công thức hình chiếu có mẫu là bình phương độ dài. Bốn: tích vô hướng là một số, không được viết như vector." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ví dụ mẫu</span>$\widehat{(\vec u,\vec v)}=60^\circ$</div><div class="chips"><span class="chip c1">Góc: cosin</span><span class="chip c2">Vuông: bằng $0$</span><span class="chip c3">Chiếu: chia $\|\vec v\|^2$</span></div>`,
            say: "Tóm tắt dạng ba. Ví dụ mẫu: góc giữa hai vector là sáu mươi độ. Ba việc của dạng: tính góc bằng công thức cosin, không lấy trị tuyệt đối; xét vuông góc bằng cách cho tích vô hướng bằng không; tìm hình chiếu bằng tích vô hướng chia bình phương độ dài rồi nhân vector." },
          { html: R`<div class="callout">🎯 Đi thi: tính $\langle\vec u,\vec v\rangle$ trước → nhìn dấu → chọn công thức theo câu hỏi → thử lại.</div>`,
            say: "Chiến lược khi đi thi. Tính tích vô hướng trước, nhìn dấu để đoán loại góc, chọn công thức theo đúng câu hỏi, rồi thử lại, nhất là với vuông góc và hình chiếu. Em hãy tự làm lại cả ba việc trong video này mà không nhìn đáp số." }
        ]}
      ]}
    ]
  };
})();
