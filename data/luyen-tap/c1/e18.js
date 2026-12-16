/* Video giải bài — Chương 1, e18: Bài 18 — Giáo trình (đường vuông góc chung của D và D') */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e18"] = {
    id: "g-e18", title: "Bài 18 — Đường vuông góc chung của hai đường thẳng: ba cách, cách nhanh nhất khi thi", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 18 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Lập phương trình đường vuông góc chung của các đường thẳng: $D$ qua $A(2,3,-1)$ và có vector chỉ phương $\vec u=(-1,6,2)$; $D'$ qua $A'(1,1,-2)$ và có vector chỉ phương $\vec v=(2,1,-4)$.</div>`,
            say: "Chào em. Đây là video bài mười tám, chương một. Lập phương trình đường vuông góc chung của hai đường thẳng. Đường D đi qua điểm A bằng hai, ba, trừ một, có vector chỉ phương u bằng trừ một, sáu, hai. Đường D phẩy đi qua điểm A phẩy bằng một, một, trừ hai, có vector chỉ phương v bằng hai, một, trừ bốn. Bài này có nhiều phân số mẫu sáu mươi lăm, thầy sẽ đọc thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">$D$: $A(2,3,-1)$, $\vec u=(-1,6,2)$</span></div><div class="chips"><span class="chip c2">$D'$: $A'(1,1,-2)$, $\vec v=(2,1,-4)$</span></div><div class="callout">Hai đường không song song ($\vec u\not\parallel\vec v$) — đề tự coi là chéo nhau.</div>`,
            say: "Thầy gạch chân dữ kiện. Đường D: điểm A hai, ba, trừ một, vector u trừ một, sáu, hai. Đường D phẩy: điểm A phẩy một, một, trừ hai, vector v hai, một, trừ bốn. Hai vector u và v không tỉ lệ nên hai đường không song song. Đề nói đường vuông góc chung, nên hiểu hai đường chéo nhau. Chút nữa phép tính sẽ xác nhận điều đó." },
          { html: R`<div class="callout">Đề hỏi <b>phương trình</b> đường vuông góc chung — dạng tham số hay dạng giao hai mặt phẳng đều được.</div>`,
            say: "Điều quan trọng nhất cần gạch chân: đề hỏi phương trình của đường vuông góc chung. Em có thể trình bày ở dạng tham số, hoặc ở dạng giao của hai mặt phẳng. Vì đề không bắt buộc dạng nào, ta có quyền chọn cách cho đáp số gọn nhất. Đây là điểm mấu chốt để chọn cách giải nhanh ở phần so sánh sau." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 13 — đường vuông góc chung", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 13: đường vuông góc chung</span><span class="chip c2">Hai đường chéo nhau</span><span class="chip c3">Hỏi phương trình</span></div>`,
            say: "Nhận diện. Đây là dạng mười ba: lập phương trình đường vuông góc chung của hai đường chéo nhau, Bài toán bảy của giáo trình. Video về dạng mười ba đã dạy cả dạng với số liệu đẹp. Ở bài này số liệu xấu hơn nhiều, nên việc chọn cách sẽ tạo ra khác biệt lớn về thời gian và về độ chính xác." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hai chân, hệ $s,t$ — Ch. I §3.5</span><span class="chip c2">Cách 2: giao hai mặt phẳng — §3.6, §4.2</span><span class="chip c3">Cách 3: một mặt phẳng rồi cắt $D'$ — §4.2</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: tham số hai chân, dùng tích vô hướng, giải hệ hai ẩn s và t, mục ba chấm năm. Cách hai: giao của hai mặt phẳng cùng chứa phương là tích hữu hướng của u và v, mục ba chấm sáu và bốn chấm hai. Cách ba: cách lai, chỉ một mặt phẳng rồi cho nó cắt đường D phẩy. Ba cách cho cùng một đường nhưng độ dài lời giải khác nhau nhiều." },
          { html: R`<div class="box warn"><span class="lbl">Mục tiêu video</span>Đọc đúng các phân số $\frac{\cdot}{65}$, thấy cách nào <b>tránh được phân số</b>, và biết cách thử lại đáp số trong 30 giây.</div>`,
            say: "Mục tiêu của video: em đọc đúng và tính đúng các phân số mẫu sáu mươi lăm, thấy rõ cách nào tránh được phân số, và biết thử lại đáp số trong ba mươi giây. Em hãy dừng video đúng chỗ thầy nhắc và tự làm trước. Với bài nhiều phân số, tự làm trước giúp em phát hiện mình hay sai ở đâu." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Bài toán 7, tích hữu hướng, mặt phẳng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 Bài toán 7 — Cách 1</span>$A_1=A+s\vec u\in D$, $A_2=A'+t\vec v\in D'$; $\ \overrightarrow{A_1A_2}\perp\vec u$ và $\overrightarrow{A_1A_2}\perp\vec v$ ⇒ hệ hai ẩn $s,t$. Đường vuông góc chung là $A_1A_2$.</div>`,
            say: "Lý thuyết thứ nhất, Bài toán bảy, cách một. Chân A một thuộc D có dạng A cộng s nhân u. Chân A hai thuộc D phẩy có dạng A phẩy cộng t nhân v. Điều kiện: vector A một A hai vuông góc với u và vuông góc với v, đó là hai tích vô hướng bằng không, cho hệ hai ẩn s và t. Đường vuông góc chung là đường thẳng A một A hai." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 25)</span>Sách in hai lần “$\perp\Delta_1$”. Đúng là <b>$\perp\Delta_1$ và $\perp\Delta_2$</b>. Phần nhận xét của sách cũng thiếu bình phương ở $\|\vec v_1\times\vec v_2\|$; hệ phương trình vẫn đúng.</div>`,
            say: "Một lưu ý về lỗi in ở trang hai mươi lăm. Sách in điều kiện vuông góc với delta một hai lần. Điều kiện đúng là vuông góc với delta một và vuông góc với delta hai. Phần nhận xét phía dưới cũng thiếu dấu bình phương ở độ dài tích hữu hướng. Hai lỗi này chỉ là lỗi in, hệ phương trình và kết luận của sách vẫn đúng, em đừng chép theo." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — tích hữu hướng</span>$$\vec a\times\vec b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$$Vuông góc với $\vec a,\vec b$. Đường vuông góc chung có phương $\vec w=\vec u\times\vec v$.</div>`,
            say: "Lý thuyết thứ hai, tích hữu hướng ở mục ba chấm sáu. Thành phần đầu: a hai b ba trừ a ba b hai. Thành phần giữa: a ba b một trừ a một b ba. Thành phần cuối: a một b hai trừ a hai b một. Vector này vuông góc với cả hai vector. Vì đường vuông góc chung vuông góc với cả D và D phẩy, nên phương của nó chính là tích hữu hướng của u và v." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 — mặt phẳng và cách 2, cách 3</span>Mặt phẳng qua $M_0$ chứa $\vec a,\vec b$ có pháp vector $\vec a\times\vec b$ (⇔ tích hỗn hợp $(\overrightarrow{M_0M},\vec a,\vec b)=0$). <b>Cách 2:</b> $D_{vgc}=Q\cap Q'$ với $Q\supset D$, $Q'\supset D'$, cùng chứa $\vec w$. <b>Cách 3:</b> $A_2=Q\cap D'$.</div>`,
            say: "Lý thuyết thứ ba, mục bốn chấm hai. Mặt phẳng đi qua một điểm và chứa hai vector chỉ phương a và b có pháp vector là tích hữu hướng của a và b. Cách hai: đường vuông góc chung là giao của hai mặt phẳng Q và Q phẩy, Q chứa D và phương w, Q phẩy chứa D phẩy và phương w. Cách ba: chỉ cần mặt phẳng Q, giao điểm của Q với D phẩy chính là chân A hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tham số hai chân", title: "Hệ hai ẩn s, t với phân số mẫu 65 (≈ 8 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $A_1,A_2$ theo $s,t$; tính $\overrightarrow{A_1A_2}$; viết hai tích vô hướng bằng $0$; giải hệ; tính hai chân; viết đường thẳng.</div>`,
            say: "Cách một, tham số hai chân. Em hãy dừng video và thử làm theo cách này trước. Đặt A một và A hai theo s và t, tính vector A một A hai, viết hai tích vô hướng bằng không, giải hệ hai ẩn, rồi tính hai chân và viết đường thẳng. Cẩn thận với các phân số mẫu sáu mươi lăm. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$A_1=A+s\vec u=(2-s,\ 3+6s,\ -1+2s)$</span></div><div class="step"><b class="n">2</b><span>$A_2=A'+t\vec v=(1+2t,\ 1+t,\ -2-4t)$</span></div>`,
            say: "Bước một: A một bằng A cộng s nhân u. Tọa độ: hai trừ s, ba cộng sáu s, trừ một cộng hai s. Bước hai: A hai bằng A phẩy cộng t nhân v. Tọa độ: một cộng hai t, một cộng t, trừ hai trừ bốn t. Hai tham số s và t độc lập nhau vì hai chân chạy trên hai đường khác nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{A_1A_2}=A_2-A_1$</span></div>$$\overrightarrow{A_1A_2}=(-1+2t+s,\ -2+t-6s,\ -1-4t-2s)$$`,
            say: "Bước ba: vector A một A hai bằng tọa độ A hai trừ tọa độ A một. Thành phần đầu: một cộng hai t trừ hai trừ s, bằng trừ một cộng hai t cộng s. Thành phần giữa: một cộng t trừ ba trừ sáu s, bằng trừ hai cộng t trừ sáu s. Thành phần cuối: trừ hai trừ bốn t trừ trừ một cộng hai s, bằng trừ một trừ bốn t trừ hai s." },
          { html: R`<div class="step"><b class="n">4</b><span>$\langle\overrightarrow{A_1A_2},\vec u\rangle=0$, $\vec u=(-1,6,2)$</span></div>$$-(-1+2t+s)+6(-2+t-6s)+2(-1-4t-2s)=0$$`,
            say: "Bước bốn: điều kiện vuông góc với u bằng trừ một, sáu, hai. Nhân từng thành phần: trừ một nhân trừ một cộng hai t cộng s; cộng sáu nhân trừ hai cộng t trừ sáu s; cộng hai nhân trừ một trừ bốn t trừ hai s. Tổng bằng không. Bây giờ mở ngoặc từng nhóm." },
          { html: R`$$(1-2t-s)+(-12+6t-36s)+(-2-8t-4s)=0$$$$\text{hằng}:1-12-2=-13,\quad t:-2+6-8=-4,\quad s:-1-36-4=-41$$`,
            say: "Mở ngoặc. Nhóm thứ nhất: một trừ hai t trừ s. Nhóm thứ hai: trừ mười hai cộng sáu t trừ ba mươi sáu s. Nhóm thứ ba: trừ hai trừ tám t trừ bốn s. Gom hằng số: một trừ mười hai trừ hai bằng trừ mười ba. Gom t: trừ hai cộng sáu trừ tám bằng trừ bốn. Gom s: trừ một trừ ba mươi sáu trừ bốn bằng trừ bốn mươi mốt." },
          { html: R`<div class="step"><b class="n">5</b><span>Phương trình thứ nhất</span></div>$$-13-4t-41s=0\iff41s+4t=-13$$`,
            say: "Vậy phương trình thứ nhất: trừ mười ba trừ bốn t trừ bốn mươi mốt s bằng không. Chuyển vế và đổi dấu cả hai vế: bốn mươi mốt s cộng bốn t bằng trừ mười ba. Em để ý: bốn mươi mốt là độ dài u bình phương, một bình cộng ba mươi sáu cộng bốn, và trừ mười ba là tích vô hướng của A A phẩy với u. Đó là kiểm tra nhanh." },
          { html: R`<div class="step"><b class="n">6</b><span>$\langle\overrightarrow{A_1A_2},\vec v\rangle=0$, $\vec v=(2,1,-4)$</span></div>$$2(-1+2t+s)+(-2+t-6s)-4(-1-4t-2s)=0$$`,
            say: "Bước sáu: điều kiện vuông góc với v bằng hai, một, trừ bốn. Hai nhân trừ một cộng hai t cộng s; cộng một nhân trừ hai cộng t trừ sáu s; cộng trừ bốn nhân trừ một trừ bốn t trừ hai s. Mở ngoặc: trừ hai cộng bốn t cộng hai s; trừ hai cộng t trừ sáu s; cộng bốn cộng mười sáu t cộng tám s." },
          { html: R`$$\text{hằng}:-2-2+4=0,\quad t:4+1+16=21,\quad s:2-6+8=4$$$$21t+4s=0$$`,
            say: "Gom các nhóm. Hằng số: trừ hai trừ hai cộng bốn bằng không. Hệ số t: bốn cộng một cộng mười sáu bằng hai mươi mốt. Hệ số s: hai trừ sáu cộng tám bằng bốn. Vậy phương trình thứ hai là hai mươi mốt t cộng bốn s bằng không. Hằng số bằng không vì vector A A phẩy vuông góc với v." },
          { html: R`<div class="step"><b class="n">7</b><span>Rút $t$ từ phương trình 2, thế vào phương trình 1</span></div>$$t=-\frac{4s}{21}\ \Rightarrow\ 41s-\frac{16s}{21}=-13$$`,
            say: "Bước bảy: giải hệ. Từ phương trình hai, t bằng trừ bốn s chia hai mươi mốt. Thế vào phương trình một: bốn mươi mốt s cộng bốn nhân trừ bốn s chia hai mươi mốt, tức bốn mươi mốt s trừ mười sáu s chia hai mươi mốt, bằng trừ mười ba. Bây giờ quy đồng mẫu hai mươi mốt." },
          { html: R`$$\frac{861s-16s}{21}=\frac{845s}{21}=-13$$$$s=-\frac{13\cdot21}{845}=-\frac{273}{845}=-\frac{21}{65}$$`,
            say: "Quy đồng: bốn mươi mốt s bằng tám trăm sáu mươi mốt s chia hai mươi mốt. Tám trăm sáu mươi mốt trừ mười sáu bằng tám trăm bốn mươi lăm. Vậy tám trăm bốn mươi lăm s chia hai mươi mốt bằng trừ mười ba, suy ra s bằng trừ mười ba nhân hai mươi mốt chia tám trăm bốn mươi lăm. Tử bằng hai trăm bảy mươi ba. Chia cả tử và mẫu cho mười ba, tám trăm bốn mươi lăm chia mười ba bằng sáu mươi lăm, được s bằng trừ hai mươi mốt phần sáu mươi lăm." },
          { html: R`$$t=-\frac{4s}{21}=-\frac{4}{21}\cdot\left(-\frac{21}{65}\right)=\frac4{65}$$<div class="callout">Thử vào pt 1:$$\frac{-861+16}{65}=\frac{-845}{65}=-13$$✔</div>`,
            say: "Tính t: trừ bốn chia hai mươi mốt nhân trừ hai mươi mốt phần sáu mươi lăm. Hai mươi mốt triệt tiêu, hai dấu trừ thành cộng, được bốn phần sáu mươi lăm. Thử lại ngay vào phương trình một: bốn mươi mốt nhân trừ hai mươi mốt là trừ tám trăm sáu mươi mốt, cộng mười sáu, bằng trừ tám trăm bốn mươi lăm, chia sáu mươi lăm bằng trừ mười ba. Đúng." },
          { html: R`<div class="step"><b class="n">8</b><span>$A_1$ với $s=-\frac{21}{65}$</span></div>$$A_1=\frac1{65}(151,\ 69,\ -107)$$`,
            say: "Bước tám: thay s bằng trừ hai mươi mốt phần sáu mươi lăm vào A một. Tọa độ x: hai cộng hai mươi mốt phần sáu mươi lăm bằng một trăm ba mươi cộng hai mươi mốt, bằng một trăm năm mươi mốt phần sáu mươi lăm. Tọa độ y: ba trừ một trăm hai mươi sáu phần sáu mươi lăm, bằng sáu mươi chín phần sáu mươi lăm. Tọa độ z: trừ một trừ bốn mươi hai phần sáu mươi lăm, bằng trừ một trăm lẻ bảy phần sáu mươi lăm." },
          { html: R`<div class="step"><b class="n">9</b><span>$A_2$ với $t=\frac4{65}$</span></div>$$A_2=\frac1{65}(73,\ 69,\ -146)$$`,
            say: "Bước chín: thay t bằng bốn phần sáu mươi lăm vào A hai. Tọa độ x: một cộng tám phần sáu mươi lăm bằng bảy mươi ba phần sáu mươi lăm. Tọa độ y: một cộng bốn phần sáu mươi lăm bằng sáu mươi chín phần sáu mươi lăm. Tọa độ z: trừ hai trừ mười sáu phần sáu mươi lăm, bằng trừ một trăm bốn mươi sáu phần sáu mươi lăm. Hai điểm có cùng tung độ sáu mươi chín phần sáu mươi lăm." },
          { html: R`$$\overrightarrow{A_1A_2}=\frac1{65}(-78,\ 0,\ -39)=-\frac35(2,0,1)$$`,
            say: "Bước mười: vector A một A hai bằng một phần sáu mươi lăm nhân bảy mươi ba trừ một trăm năm mươi mốt, sáu mươi chín trừ sáu mươi chín, trừ một trăm bốn mươi sáu cộng một trăm lẻ bảy. Tức trừ bảy mươi tám, không, trừ ba mươi chín. Rút thừa số: trừ ba mươi chín chia sáu mươi lăm bằng trừ ba phần năm, và còn lại hai, không, một. Phương của đường vuông góc chung là hai, không, một." },
          { html: R`$$D_{vgc}:\ \begin{cases}x=\frac{73}{65}+2\lambda\\ y=\frac{69}{65}\\ z=-\frac{146}{65}+\lambda\end{cases}$$<div class="callout">$\|\overrightarrow{A_1A_2}\|=\frac35\sqrt5=\frac{3\sqrt5}5$. Cách 1 ≈ 8 phút.</div>`,
            say: "Bước mười một: viết phương trình đường thẳng qua A hai với phương hai, không, một. X bằng bảy mươi ba phần sáu mươi lăm cộng hai lambda. Y bằng sáu mươi chín phần sáu mươi lăm, không đổi. Z bằng trừ một trăm bốn mươi sáu phần sáu mươi lăm cộng lambda. Độ dài đoạn vuông góc chung bằng ba phần năm nhân căn năm, tức ba căn năm chia năm. Cách một mất khoảng tám phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giao hai mặt phẳng", title: "Hai mặt phẳng cùng chứa phương w, đáp số không phân số (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\vec w=\vec u\times\vec v$ rồi rút gọn. Viết $Q\supset D$ (pháp vector $\vec u\times\vec w$) và $Q'\supset D'$ (pháp vector $\vec v\times\vec w$). Đáp số là hệ hai phương trình.</div>`,
            say: "Cách hai, giao hai mặt phẳng. Em hãy dừng video và thử làm theo cách này trước. Tính w bằng tích hữu hướng của u và v rồi rút gọn. Viết mặt phẳng Q chứa D với pháp vector là tích hữu hướng của u và w, và mặt phẳng Q phẩy chứa D phẩy với pháp vector là tích hữu hướng của v và w. Đáp số là hệ của hai phương trình mặt phẳng. Không có phân số nào cả.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec w=\vec u\times\vec v$, $\ \vec u=(-1,6,2)$, $\vec v=(2,1,-4)$</span></div>$$w_1=6\cdot(-4)-2\cdot1=-24-2=-26$$`,
            say: "Bước một: tích hữu hướng của u và v. Thành phần đầu bằng u hai nhân v ba trừ u ba nhân v hai. Sáu nhân trừ bốn bằng trừ hai mươi bốn. Hai nhân một bằng hai. Trừ hai mươi bốn trừ hai bằng trừ hai mươi sáu." },
          { html: R`$$w_2=u_3v_1-u_1v_3=2\cdot2-(-1)(-4)=4-4=0$$$$w_3=u_1v_2-u_2v_1=(-1)\cdot1-6\cdot2=-1-12=-13$$`,
            say: "Thành phần giữa bằng u ba nhân v một trừ u một nhân v ba. Hai nhân hai bằng bốn. Trừ một nhân trừ bốn bằng bốn. Bốn trừ bốn bằng không. Thành phần cuối bằng u một nhân v hai trừ u hai nhân v một. Trừ một nhân một bằng trừ một. Sáu nhân hai bằng mười hai. Trừ một trừ mười hai bằng trừ mười ba. Vậy tích hữu hướng bằng trừ hai mươi sáu, không, trừ mười ba." },
          { html: R`$$\vec u\times\vec v=(-26,0,-13)=-13\,(2,0,1)\ \Rightarrow\ \vec w=(2,0,1)$$<div class="callout">Thử: $\langle\vec w,\vec u\rangle=-2+0+2=0$ ✔, $\langle\vec w,\vec v\rangle=4+0-4=0$ ✔</div>`,
            say: "Rút gọn ngay: chia cho trừ mười ba, được vector hai, không, một. Chỉ cần phương nên rút gọn thoải mái. Thử lại: w vuông góc với u vì trừ hai cộng không cộng hai bằng không. W vuông góc với v vì bốn cộng không trừ bốn bằng không. Từ đây ta dùng w bằng hai, không, một, số rất nhỏ, thay cho trừ hai mươi sáu, không, trừ mười ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$Q$ chứa $D$ và $\vec w$: $\ \vec n_1=\vec u\times\vec w$, $\vec u=(-1,6,2)$, $\vec w=(2,0,1)$</span></div>$$\vec n_1=(6\cdot1-2\cdot0,\ 2\cdot2-(-1)\cdot1,\ (-1)\cdot0-6\cdot2)=(6,5,-12)$$`,
            say: "Bước hai: mặt phẳng Q chứa D và phương w, pháp vector bằng tích hữu hướng của u và w. Thành phần đầu: sáu nhân một trừ hai nhân không bằng sáu. Thành phần giữa: hai nhân hai trừ trừ một nhân một, bằng bốn cộng một, bằng năm. Thành phần cuối: trừ một nhân không trừ sáu nhân hai bằng trừ mười hai. Pháp vector bằng sáu, năm, trừ mười hai." },
          { html: R`$$Q:\ 6(x-2)+5(y-3)-12(z+1)=0$$$$6x+5y-12z-12-15-12=0\ \Rightarrow\ 6x+5y-12z-39=0$$`,
            say: "Mặt phẳng Q đi qua điểm A bằng hai, ba, trừ một. Phương trình: sáu nhân x trừ hai, cộng năm nhân y trừ ba, trừ mười hai nhân z cộng một, bằng không. Mở ngoặc: hằng số là trừ mười hai, trừ mười lăm, trừ mười hai, tổng bằng trừ ba mươi chín. Vậy Q: sáu x cộng năm y trừ mười hai z trừ ba mươi chín bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$Q'$ chứa $D'$ và $\vec w$: $\ \vec n_2=\vec v\times\vec w$, $\vec v=(2,1,-4)$</span></div>$$\vec n_2=(1\cdot1-(-4)\cdot0,\ (-4)\cdot2-2\cdot1,\ 2\cdot0-1\cdot2)=(1,-10,-2)$$`,
            say: "Bước ba: mặt phẳng Q phẩy chứa D phẩy và phương w, pháp vector bằng tích hữu hướng của v và w. Thành phần đầu: một nhân một trừ trừ bốn nhân không bằng một. Thành phần giữa: trừ bốn nhân hai trừ hai nhân một, bằng trừ tám trừ hai, bằng trừ mười. Thành phần cuối: hai nhân không trừ một nhân hai bằng trừ hai. Pháp vector bằng một, trừ mười, trừ hai." },
          { html: R`$$Q':\ (x-1)-10(y-1)-2(z+2)=0$$$$x-1-10y+10-2z-4=0\ \Rightarrow\ x-10y-2z+5=0$$`,
            say: "Mặt phẳng Q phẩy đi qua A phẩy bằng một, một, trừ hai. Phương trình: x trừ một, trừ mười nhân y trừ một, trừ hai nhân z cộng hai, bằng không. Mở ngoặc: x trừ một, trừ mười y cộng mười, trừ hai z trừ bốn. Hằng số: trừ một cộng mười trừ bốn bằng năm. Vậy Q phẩy: x trừ mười y trừ hai z cộng năm bằng không." },
          { html: R`$$D_{vgc}:\ \begin{cases}6x+5y-12z-39=0\\ x-10y-2z+5=0\end{cases}$$<div class="callout">Thử không phân số: $\vec n_1\times\vec n_2=(-130,0,-65)$, $=-65\vec w$ ✔. Cách 2 ≈ 5 phút.</div>`,
            say: "Kết luận: đường vuông góc chung là giao của hai mặt phẳng, hệ sáu x cộng năm y trừ mười hai z trừ ba mươi chín bằng không, và x trừ mười y trừ hai z cộng năm bằng không. Thử lại không cần phân số: tích hữu hướng của hai pháp vector bằng trừ một trăm ba mươi, không, trừ sáu mươi lăm, tức trừ sáu mươi lăm nhân hai, không, một, cùng phương với w. Đúng như yêu cầu. Cách hai mất khoảng năm phút, đáp số không có phân số." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Một mặt phẳng rồi cắt D'", title: "Cách lai: dạng tham số nhanh (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng mặt $Q$ ở Cách 2. Thế $D'$: $(1+2t,\ 1+t,\ -2-4t)$ vào $Q$ để tìm $t$ và chân $A_2$. Viết đường qua $A_2$ phương $\vec w$.</div>`,
            say: "Cách ba, cách lai. Em hãy dừng video và thử làm theo cách này trước. Dùng mặt phẳng Q đã có ở cách hai, thế tọa độ điểm chạy trên D phẩy vào phương trình của Q để tìm t và chân A hai. Sau đó viết đường thẳng đi qua A hai có phương w. Chỉ một phương trình bậc nhất một ẩn, em sẽ thấy ngắn hơn hẳn cách một.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$A_2\in D'$ và $A_2\in Q$ (vì $D_{vgc}\subset Q$)</span></div>$$Q:\ 6x+5y-12z-39=0,\quad D':\ (1+2t,\ 1+t,\ -2-4t)$$`,
            say: "Ý tưởng: đường vuông góc chung nằm trong mặt phẳng Q và cắt D phẩy tại chân A hai. Vậy A hai là giao điểm của Q với D phẩy. Em thế điểm chạy một cộng hai t, một cộng t, trừ hai trừ bốn t của D phẩy vào phương trình của Q: sáu x cộng năm y trừ mười hai z trừ ba mươi chín bằng không." },
          { html: R`$$6(1+2t)+5(1+t)-12(-2-4t)-39=0$$$$(6+12t)+(5+5t)+(24+48t)-39=0$$`,
            say: "Thay vào. Sáu nhân một cộng hai t bằng sáu cộng mười hai t. Năm nhân một cộng t bằng năm cộng năm t. Trừ mười hai nhân trừ hai trừ bốn t bằng hai mươi bốn cộng bốn mươi tám t, chú ý hai dấu trừ thành cộng. Rồi trừ ba mươi chín. Mỗi nhóm đã mở ngoặc xong." },
          { html: R`$$65t+(6+5+24-39)=65t-4=0\ \Rightarrow\ t=\frac4{65}$$`,
            say: "Gom hệ số t: mười hai cộng năm cộng bốn mươi tám bằng sáu mươi lăm. Gom hằng số: sáu cộng năm cộng hai mươi bốn bằng ba mươi lăm, trừ ba mươi chín bằng trừ bốn. Phương trình sáu mươi lăm t trừ bốn bằng không, suy ra t bằng bốn phần sáu mươi lăm, trùng với kết quả cách một. Chỉ một phương trình bậc nhất, không có hệ." },
          { html: R`$$A_2=\frac1{65}(73,\ 69,\ -146)$$$$D_{vgc}:\ \begin{cases}x=\frac{73}{65}+2\lambda\\ y=\frac{69}{65}\\ z=-\frac{146}{65}+\lambda\end{cases}$$`,
            say: "Thay t bằng bốn phần sáu mươi lăm vào D phẩy, được A hai bằng bảy mươi ba, sáu mươi chín, trừ một trăm bốn mươi sáu, tất cả chia sáu mươi lăm. Đường vuông góc chung đi qua A hai và có phương w bằng hai, không, một. Dạng tham số: x bằng bảy mươi ba phần sáu mươi lăm cộng hai lambda, y bằng sáu mươi chín phần sáu mươi lăm, z bằng trừ một trăm bốn mươi sáu phần sáu mươi lăm cộng lambda." },
          { html: R`<div class="box sum"><span class="lbl">Dạng gọn</span>$y=\frac{69}{65}$ và $x-2z=\frac{73}{65}+\frac{292}{65}=\frac{73}{13}$. Thử vào $Q'$: $\frac{73}{13}-10\cdot\frac{69}{65}+5=\frac{73-138+65}{13}=0$ ✔. Cách 3 ≈ 4 phút.</div>`,
            say: "Nếu muốn dạng gọn: tung độ y bằng sáu mươi chín phần sáu mươi lăm. Khử lambda: x trừ hai z bằng bảy mươi ba phần sáu mươi lăm cộng hai trăm chín mươi hai phần sáu mươi lăm, bằng ba trăm sáu mươi lăm phần sáu mươi lăm, tức bảy mươi ba phần mười ba. Thử vào mặt Q phẩy: bảy mươi ba phần mười ba trừ một trăm ba mươi tám phần mười ba cộng sáu mươi lăm phần mười ba, bằng không. Đúng. Cách ba mất khoảng bốn phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 hai chân</td><td>Ch. I §3.5</td><td>≈ 8 phút</td><td>Cần chân, độ dài</td></tr><tr><td>2 hai mặt</td><td>Ch. I §3.6, §4.2</td><td>≈ 5 phút</td><td>🏆 không phân số</td></tr><tr><td>3 lai</td><td>Ch. I §4.2</td><td>≈ 4 phút</td><td>🏆 dạng tham số</td></tr></table>`,
            say: "Bảng so sánh. Cách một, hai chân, khoảng tám phút, dài nhất vì phải giải hệ và tính nhiều phân số mẫu sáu mươi lăm. Cách hai, giao hai mặt phẳng, khoảng năm phút, đáp số không có phân số. Cách ba, cách lai, khoảng bốn phút, nhanh nhất để ra dạng tham số. Chênh lệch giữa cách một và hai cách còn lại là gấp đôi." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề chỉ hỏi <b>phương trình</b> ⇒ <b>Cách 2</b> (đáp số giao hai mặt, số nguyên) hoặc <b>Cách 3</b> nếu muốn dạng tham số. Thử lại bằng độ dài (Bài toán 6):$$\frac{|(\vec u,\vec v,\overrightarrow{AA'})|}{\|\vec u\times\vec v\|}=\frac{39}{13\sqrt5}=\frac{3\sqrt5}5$$</div>`,
            say: "Cho bài này, đề chỉ hỏi phương trình nên chọn cách hai: đáp số giao của hai mặt phẳng với các hệ số nguyên, không phải xử lý phân số mẫu sáu mươi lăm. Nếu muốn dạng tham số thì chọn cách ba. Và để thử độ dài, dùng công thức Bài toán sáu: tích hỗn hợp bằng ba mươi chín, độ dài tích hữu hướng là mười ba căn năm, thương bằng ba chia căn năm, tức ba căn năm chia năm, khớp cách một." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Cần <b>hai chân / độ dài</b> ⇒ Cách 1. Chỉ cần <b>phương trình</b> ⇒ Cách 2 (hai mặt) hoặc Cách 3 (một mặt, cắt đường kia). Số liệu đẹp (ví dụ Dạng 13) ⇒ nhìn hình.</div>`,
            say: "Quy tắc chung khi gặp bài đường vuông góc chung. Nếu đề cần hai chân hoặc độ dài thì dùng cách một. Nếu chỉ cần phương trình thì dùng cách hai hoặc cách ba: một mặt phẳng chứa đường thứ nhất và phương w, cắt đường thứ hai lấy chân. Nếu số liệu đẹp như trong ví dụ của dạng mười ba, em nhìn hình cũng ra. Chọn cách ngắn nhất cho từng bài là kỹ năng quan trọng khi thi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Rút gọn $\vec w$ ngay</span>$\vec u\times\vec v=(-26,0,-13)=-13(2,0,1)$. Tính tiếp với $(2,0,1)$: số nhỏ, tung độ $0$ nên đường vuông góc chung nằm trong mặt $y=$ hằng.</div>`,
            say: "Mẹo thứ nhất: rút gọn w ngay sau khi tính. Tích hữu hướng bằng trừ hai mươi sáu, không, trừ mười ba, chia cho trừ mười ba được hai, không, một. Từ đó dùng vector nhỏ này. Thành phần giữa bằng không còn cho em biết một điều đẹp: đường vuông góc chung có tung độ không đổi, nằm trong mặt phẳng song song với mặt xOz. Đó là lý do y bằng sáu mươi chín phần sáu mươi lăm không đổi." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 30 giây (không phân số)</span>① $\langle(2,0,1),\vec u\rangle=-2+2=0$, $\langle(2,0,1),\vec v\rangle=4-4=0$. ② $\vec n_1\times\vec n_2=-65\vec w$. ③ Mặt $Q\ni A$: $12+15+12-39=0$; $Q'\ni A'$: $1-10+4+5=0$.</div>`,
            say: "Mẹo thứ hai: thử lại trong ba mươi giây mà không đụng đến phân số. Một: phương hai, không, một vuông góc với u và với v. Hai: tích hữu hướng của hai pháp vector bằng trừ sáu mươi lăm nhân hai, không, một, tức giao tuyến có đúng phương w. Ba: mặt Q đi qua A, thay vào được mười hai cộng mười lăm cộng mười hai trừ ba mươi chín bằng không. Mặt Q phẩy đi qua A phẩy: một trừ mười cộng bốn cộng năm bằng không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Hệ số của hệ $s,t$ lấy từ tích vô hướng</span>$\|\vec u\|^2=41$, $\|\vec v\|^2=21$, $\langle\vec u,\vec v\rangle=-4$, $\langle\overrightarrow{AA'},\vec u\rangle=-13$, $\langle\overrightarrow{AA'},\vec v\rangle=0$ ⇒ $41s+4t=-13$, $4s+21t=0$.</div>`,
            say: "Mẹo thứ ba, nếu em vẫn muốn dùng cách một. Hệ s, t có thể viết thẳng từ các tích vô hướng, không cần mở ngoặc dài. Bình phương độ dài u là bốn mươi mốt, của v là hai mươi mốt, tích vô hướng của u và v là trừ bốn, tích vô hướng của A A phẩy với u là trừ mười ba, và với v là không. Từ đó có ngay bốn mươi mốt s cộng bốn t bằng trừ mười ba, và bốn s cộng hai mươi mốt t bằng không, đúng như đã tính." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chỉ lấy giao tuyến của hai mặt chứa $D$, $D'$ mà <b>không</b> cho chúng chứa phương $\vec w$ ⇒ sai.<br>• Sai dấu khi mở $-12(z+1)$ và $-4(-1-4t-2s)$.<br>• Rút gọn $\frac{273}{845}$: chia cho $13$ ⇒ $\frac{21}{65}$.</div>`,
            say: "Các bẫy hay gặp. Một: lập hai mặt phẳng chứa D và D phẩy nhưng quên cho chúng chứa phương w, giao tuyến khi đó không phải đường vuông góc chung. Hai: sai dấu khi mở ngoặc có hệ số âm, như trừ mười hai nhân z cộng một, hoặc trừ bốn nhân trừ một trừ bốn t trừ hai s. Ba: quên rút gọn phân số, hai trăm bảy mươi ba chia tám trăm bốn mươi lăm phải chia cả hai cho mười ba, ra hai mươi mốt phần sáu mươi lăm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 18", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$\begin{cases}6x+5y-12z-39=0\\ x-10y-2z+5=0\end{cases}$$hay $x=\frac{73}{65}+2\lambda$, $y=\frac{69}{65}$, $z=-\frac{146}{65}+\lambda$; đoạn vuông góc chung dài $\frac{3\sqrt5}5$.</div>`,
            say: "Tóm tắt bài mười tám. Đáp số: đường vuông góc chung là giao của hai mặt phẳng sáu x cộng năm y trừ mười hai z trừ ba mươi chín bằng không, và x trừ mười y trừ hai z cộng năm bằng không. Dạng tham số: x bằng bảy mươi ba phần sáu mươi lăm cộng hai lambda, y bằng sáu mươi chín phần sáu mươi lăm, z bằng trừ một trăm bốn mươi sáu phần sáu mươi lăm cộng lambda. Độ dài đoạn vuông góc chung bằng ba căn năm chia năm." },
          { html: R`<div class="callout">🎯 Đề thi: chỉ hỏi phương trình ⇒ <b>w = u × v rút gọn</b> rồi <b>hai mặt phẳng</b> (Cách 2) hoặc <b>một mặt cắt đường kia</b> (Cách 3); cần chân ⇒ hệ $s,t$. Thử bằng $\langle w,u\rangle=\langle w,v\rangle=0$ và $\vec n_1\times\vec n_2\parallel\vec w$.</div>`,
            say: "Chiến lược thi. Đề chỉ hỏi phương trình đường vuông góc chung thì tính w bằng tích hữu hướng của u và v, rút gọn, rồi viết hai mặt phẳng chứa w, hoặc một mặt phẳng rồi cho cắt đường kia. Đề cần hai chân thì giải hệ s và t. Luôn thử lại bằng việc w vuông góc với u và v, và tích hữu hướng của hai pháp vector cùng phương với w. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu đáp số." }
        ]}
      ]}
    ]
  };
})();
