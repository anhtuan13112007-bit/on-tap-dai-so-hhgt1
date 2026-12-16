/* Video giải bài — Chương 1, d13: Dạng 13 — ví dụ mẫu (đường vuông góc chung của trục Ox và đường x = 0, z = 2) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d13"] = {
    id: "g-d13", title: "Dạng 13 — Đường vuông góc chung của hai đường chéo nhau: mọi cách làm và cách nhanh nhất", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 13 — Ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $\Delta_1$ là trục $Ox$ và $\Delta_2$: $x=0,\ z=2$. Tìm đường vuông góc chung của $\Delta_1$ và $\Delta_2$.</div>`,
            say: "Chào em. Đây là video về dạng mười ba của chương một: đường vuông góc chung của hai đường thẳng chéo nhau. Ví dụ mẫu rất đơn giản. Đường thẳng delta một là trục Ox. Đường thẳng delta hai là tập các điểm có x bằng không và z bằng hai. Hãy tìm đường vuông góc chung của hai đường này. Số liệu đẹp, nên thầy sẽ dùng nó để dạy cả dạng bài, với bốn cách làm." },
          { html: R`<div class="chips"><span class="chip c1">$\Delta_1=Ox$: qua $O(0,0,0)$, $\vec v_1=(1,0,0)$</span></div><div class="chips"><span class="chip c2">$\Delta_2$: qua $(0,0,2)$, $\vec v_2=(0,1,0)$</span></div><div class="callout">$\Delta_2$: $(0,t,2)$ — điểm chạy theo trục $y$ ở độ cao $z=2$.</div>`,
            say: "Thầy gạch chân dữ kiện. Trục Ox đi qua gốc tọa độ O, vector chỉ phương v một bằng một, không, không. Đường delta hai có x bằng không, z bằng hai, còn y tự do. Vậy các điểm của nó có dạng không, t, hai. Nó đi qua điểm không, không, hai, vector chỉ phương v hai bằng không, một, không. Hai đường này một ở độ cao không, một ở độ cao hai." },
          { html: R`<div class="box warn"><span class="lbl">Kiểm tra hai đường có chéo nhau không</span>$\vec v_1\not\parallel\vec v_2$ nên không song song. Giao nhau thì phải có $z=0$ và $z=2$ cùng lúc — vô lý. Vậy <b>chéo nhau</b>.</div>`,
            say: "Trước khi tìm đường vuông góc chung, kiểm tra hai đường có chéo nhau không. Hai vector chỉ phương một, không, không và không, một, không không tỉ lệ, nên hai đường không song song. Nếu chúng cắt nhau thì điểm chung phải có z bằng không vì nằm trên Ox, và z bằng hai vì nằm trên delta hai. Điều này vô lý. Vậy hai đường chéo nhau." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu của dạng 13", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">“Lập phương trình đường vuông góc chung”</span></div><div class="chips"><span class="chip c2">“Tìm hai chân đường vuông góc chung”</span></div><div class="chips"><span class="chip c3">Hai đường chéo nhau</span></div>`,
            say: "Nhận diện dạng mười ba. Những cụm từ trong đề em phải chú ý: lập phương trình đường vuông góc chung, tìm hai chân đường vuông góc chung, hoặc đề cho hai đường chéo nhau rồi hỏi một đường thẳng cắt cả hai và vuông góc với cả hai. Cứ thấy đường vuông góc chung là em biết ngay mình đang ở dạng này." },
          { html: R`<div class="box def"><span class="lbl">Đường vuông góc chung — Ch. I §4.3 Bài toán 7</span>$D$ cắt $\Delta_1$ tại $A_1$, cắt $\Delta_2$ tại $A_2$, và $D\perp\Delta_1$, $D\perp\Delta_2$. Khi $\Delta_1\nparallel\Delta_2$ có <b>duy nhất</b> một đường như vậy, $D=A_1A_2$.</div>`,
            say: "Định nghĩa trong giáo trình, chương một, mục bốn chấm ba, Bài toán bảy. Đường vuông góc chung là đường thẳng D cắt delta một tại A một, cắt delta hai tại A hai, và vuông góc với cả hai đường. Khi hai đường không song song thì đường vuông góc chung tồn tại và duy nhất, chính là đường thẳng A một A hai. Hai điểm A một, A hai gọi là hai chân." },
          { html: R`<div class="step"><b class="n">1</b><span>$A_1=M_1+s\vec v_1$, $A_2=M_2+t\vec v_2$; $\vec w=\overrightarrow{A_1A_2}$.</span></div><div class="step"><b class="n">2</b><span>$\langle\vec w,\vec v_1\rangle=0$, $\langle\vec w,\vec v_2\rangle=0$: hệ hai ẩn $s,t$.</span></div><div class="step"><b class="n">3</b><span>Đường $A_1A_2$; kiểm tra $\|\overrightarrow{A_1A_2}\|=d(\Delta_1,\Delta_2)$.</span></div>`,
            say: "Các bước chung của dạng này, theo giáo trình. Bước một: tham số hóa hai chân, A một bằng M một cộng s nhân v một, A hai bằng M hai cộng t nhân v hai, rồi đặt w bằng vector A một A hai. Bước hai: viết hai điều kiện vuông góc, tích vô hướng của w với v một bằng không, và với v hai bằng không, được hệ hai ẩn s và t. Bước ba: kết luận đường A một A hai và kiểm tra độ dài." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hai chân — Ch. I §3.5</span><span class="chip c2">Cách 2: hai mặt phẳng — §3.6, §3.7</span><span class="chip c3">Cách 3: nhìn hình</span><span class="chip c4">Cách 4: một mặt phẳng rồi cắt — §4.2</span></div>`,
            say: "Ví dụ này giải được bằng bốn cách. Cách một: tham số hai chân, đây là cách các bước chung vừa nêu, dùng tích vô hướng ở chương một mục ba chấm năm. Cách hai: giao của hai mặt phẳng cùng chứa phương tích có hướng, dùng tích có hướng và tích hỗn hợp, mục ba chấm sáu và ba chấm bảy. Cách ba: nhìn hình, chỉ mất ba mươi giây. Cách bốn: cách lai, chỉ dùng một mặt phẳng rồi cắt đường kia." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Tích vô hướng, tích có hướng, mặt phẳng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — vuông góc bằng tích vô hướng</span>$\vec a\perp\vec b\iff\langle\vec a,\vec b\rangle=0$, với $\langle\vec a,\vec b\rangle=a_1b_1+a_2b_2+a_3b_3$.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục ba chấm năm. Hai vector vuông góc khi và chỉ khi tích vô hướng bằng không, và tích vô hướng là tổng của các tích tọa độ cùng vị trí: a một b một cộng a hai b hai cộng a ba b ba. Cách một của ta chỉ dùng đúng công cụ này, nên nó dễ nhất về mặt kiến thức." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — tích có hướng</span>$$\vec a\times\vec b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$$Vector này <b>vuông góc cả $\vec a$ lẫn $\vec b$</b>.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm sáu: tích có hướng. Thành phần thứ nhất là a hai b ba trừ a ba b hai. Thành phần thứ hai là a ba b một trừ a một b ba. Thành phần thứ ba là a một b hai trừ a hai b một. Điều quan trọng với ta: vector này vuông góc với cả a và b. Vì thế tích có hướng của hai vector chỉ phương cho ta phương của đường vuông góc chung." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.7, §4.2 — mặt phẳng bằng tích hỗn hợp</span>Mặt phẳng qua $M_1$ chứa $\vec a,\vec b$: $M\in P\iff(\overrightarrow{M_1M},\vec a,\vec b)=0$ (ba vector đồng phẳng).</div>`,
            say: "Lý thuyết thứ ba, mục ba chấm bảy và bốn chấm hai. Điểm M thuộc mặt phẳng qua M một có hai vector chỉ phương a và b khi và chỉ khi ba vector M một M, a, b đồng phẳng, nghĩa là tích hỗn hợp của chúng bằng không. Tích hỗn hợp tính bằng một định thức cấp ba, ba dòng là ba vector đó. Đây là công cụ của cách hai và cách bốn." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 25)</span>Bài toán 7 in “$\overrightarrow{A_1A_2}\perp\Delta_1,\ \overrightarrow{A_1A_2}\perp\Delta_1$” — hai lần $\Delta_1$. Đúng là <b>$\perp\Delta_1$ và $\perp\Delta_2$</b>.</div>`,
            say: "Một lưu ý về giáo trình, trang hai mươi lăm. Ở Bài toán bảy, sách in điều kiện vuông góc với delta một hai lần. Đó là lỗi in. Điều kiện đúng là vuông góc với delta một và vuông góc với delta hai. Em đừng bị nhầm: hệ phương trình phía dưới của sách vẫn đúng, chỉ dòng chữ mô tả bị in sai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tham số hai chân", title: "Hai điều kiện vuông góc, hệ hai ẩn (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $A_1\in Ox$, $A_2\in\Delta_2$ theo tham số; tính $\overrightarrow{A_1A_2}$; viết hai tích vô hướng bằng $0$; giải $s,t$.</div>`,
            say: "Cách một, tham số hai chân. Em hãy dừng video và thử làm theo cách này trước. Đặt A một thuộc trục Ox, A hai thuộc delta hai theo tham số. Tính vector A một A hai. Viết hai tích vô hướng bằng không rồi giải ra s và t. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$A_1\in Ox$: $A_1=(s,0,0)$</span></div><div class="step"><b class="n">2</b><span>$A_2\in\Delta_2$: $A_2=(0,t,2)$</span></div>`,
            say: "Bước một: A một nằm trên trục Ox nên có dạng s, không, không, với s là một số thực chưa biết. Bước hai: A hai nằm trên delta hai nên có dạng không, t, hai, với t là số thực chưa biết. Hai tham số s và t độc lập nhau, vì hai chân chạy trên hai đường khác nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>$\vec w=\overrightarrow{A_1A_2}=A_2-A_1$</span></div>$$\vec w=(0-s,\ t-0,\ 2-0)=(-s,\ t,\ 2)$$`,
            say: "Bước ba: vector w bằng vector A một A hai, bằng tọa độ điểm cuối trừ tọa độ điểm đầu. Thành phần thứ nhất: không trừ s bằng trừ s. Thành phần thứ hai: t trừ không bằng t. Thành phần thứ ba: hai trừ không bằng hai. Vậy w bằng trừ s, t, hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$\vec w\perp\vec v_1=(1,0,0)$</span></div>$$\langle\vec w,\vec v_1\rangle=(-s)\cdot1+t\cdot0+2\cdot0=-s=0\ \Rightarrow\ s=0$$`,
            say: "Bước bốn: điều kiện thứ nhất, w vuông góc với v một. Tích vô hướng: trừ s nhân một bằng trừ s, cộng t nhân không bằng không, cộng hai nhân không bằng không. Tổng là trừ s. Cho bằng không, suy ra s bằng không. Chỉ một phương trình đã cho ngay giá trị của s." },
          { html: R`<div class="step"><b class="n">5</b><span>$\vec w\perp\vec v_2=(0,1,0)$</span></div>$$\langle\vec w,\vec v_2\rangle=(-s)\cdot0+t\cdot1+2\cdot0=t=0\ \Rightarrow\ t=0$$`,
            say: "Bước năm: điều kiện thứ hai, w vuông góc với v hai. Trừ s nhân không bằng không, cộng t nhân một bằng t, cộng hai nhân không bằng không. Tổng là t, cho bằng không, suy ra t bằng không. Hệ hai phương trình tách rời nhau vì v một và v hai vuông góc: tích vô hướng của chúng bằng không." },
          { html: R`<div class="step"><b class="n">6</b><span>Hai chân</span></div>$$A_1=(0,0,0)=O$$$$A_2=(0,0,2)$$`,
            say: "Bước sáu: thay s bằng không vào A một, được A một bằng không, không, không, chính là gốc tọa độ O. Thay t bằng không vào A hai, được A hai bằng không, không, hai. Đây là hai chân của đường vuông góc chung. Em nên thử ngay: A một nằm trên Ox, A hai có x bằng không và z bằng hai, đúng thuộc delta hai." },
          { html: R`<div class="step"><b class="n">7</b><span>$\overrightarrow{A_1A_2}=(0,0,2)=2\,(0,0,1)$</span></div>$$D:\ x=0,\ y=0\quad(\text{trục }Oz)$$`,
            say: "Bước bảy: đường vuông góc chung là đường thẳng A một A hai. Vector A một A hai bằng không, không, hai, tức hai lần vector không, không, một. Đường này đi qua gốc O với phương không, không, một, tức là trục Oz, có phương trình x bằng không, y bằng không. Độ dài đoạn vuông góc chung là độ dài A một A hai, bằng hai." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại bằng Bài toán 6 (Ch. I §4.3)</span>$\vec v_1\times\vec v_2=(0,0,1)$, $\overrightarrow{M_1M_2}=(0,0,2)$, $(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})=2$, $d=\dfrac{2}{1}=2$ ✔. Cách 1 ≈ 3 phút.</div>`,
            say: "Thử lại bằng công thức khoảng cách giữa hai đường chéo nhau, Bài toán sáu. Tích có hướng của v một và v hai là không, không, một, độ dài bằng một. Vector M một M hai là không, không, hai. Tích hỗn hợp bằng không nhân không cộng không nhân không cộng một nhân hai, bằng hai. Khoảng cách bằng hai chia một, bằng hai, khớp với độ dài A một A hai. Cách một mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giao hai mặt phẳng", title: "Hai mặt phẳng cùng chứa phương của tích có hướng (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\vec w=\vec v_1\times\vec v_2$. Viết mặt $P_1$ chứa $\Delta_1$ và $\vec w$, mặt $P_2$ chứa $\Delta_2$ và $\vec w$ bằng tích hỗn hợp. Đường cần tìm là $P_1\cap P_2$.</div>`,
            say: "Cách hai, giao của hai mặt phẳng. Em hãy dừng video và thử làm theo cách này trước. Tính w bằng tích có hướng của v một và v hai. Viết mặt phẳng P một chứa delta một và có phương w, mặt phẳng P hai chứa delta hai và có phương w, bằng tích hỗn hợp bằng không. Đường cần tìm là giao của hai mặt phẳng.", wait: 120 },
          { html: R`<div class="box def"><span class="lbl">Vì sao làm vậy?</span>$D\perp\Delta_1,\Delta_2$ ⇒ $D\parallel\vec w=\vec v_1\times\vec v_2$. $D$ cắt $\Delta_1$ và song song $\vec w$ nên $D\subset P_1$; tương tự $D\subset P_2$. Vậy $D=P_1\cap P_2$.</div>`,
            say: "Trước hết hiểu vì sao cách này đúng. Đường vuông góc chung D vuông góc với cả hai vector chỉ phương, mà tích có hướng là vector vuông góc với cả hai, nên D có phương là w. Đường D cắt delta một và có phương w, nên nằm trong mặt phẳng P một chứa delta một và phương w. Tương tự D nằm trong P hai. Hai mặt phẳng này cắt nhau theo đúng đường D." },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec w=\vec v_1\times\vec v_2$, với $\vec v_1=(1,0,0)$, $\vec v_2=(0,1,0)$</span></div>$$\vec w=(0\cdot0-0\cdot1,\ 0\cdot0-1\cdot0,\ 1\cdot1-0\cdot0)=(0,0,1)$$`,
            say: "Bước một: tính w. Thành phần thứ nhất: a hai b ba trừ a ba b hai, bằng không nhân không trừ không nhân một, bằng không. Thành phần thứ hai: a ba b một trừ a một b ba, bằng không nhân không trừ một nhân không, bằng không. Thành phần thứ ba: a một b hai trừ a hai b một, bằng một nhân một trừ không nhân không, bằng một. Vậy w bằng không, không, một." },
          { html: R`<div class="step"><b class="n">2</b><span>$P_1$: qua $O$, chỉ phương $\vec v_1=(1,0,0)$ và $\vec w=(0,0,1)$</span></div>$$(\overrightarrow{OM},\vec v_1,\vec w)=\begin{vmatrix}x&y&z\\1&0&0\\0&0&1\end{vmatrix}=0$$`,
            say: "Bước hai: mặt phẳng P một đi qua gốc O, có hai chỉ phương là v một bằng một, không, không và w bằng không, không, một. Điểm M thuộc P một khi tích hỗn hợp của vector OM, v một, w bằng không. Định thức có dòng một là x, y, z, dòng hai là một, không, không, dòng ba là không, không, một." },
          { html: R`$$\begin{vmatrix}x&y&z\\1&0&0\\0&0&1\end{vmatrix}=x(0\cdot1-0\cdot0)-y(1\cdot1-0\cdot0)+z(1\cdot0-0\cdot0)$$$$=0\cdot x-y+0\cdot z=-y\ \Rightarrow\ P_1:\ y=0$$`,
            say: "Khai triển theo dòng một. Số hạng thứ nhất: x nhân không nhân một trừ không nhân không, bằng không. Số hạng thứ hai, mang dấu trừ: y nhân một nhân một trừ không nhân không, bằng y, nên có trừ y. Số hạng thứ ba: z nhân một nhân không trừ không nhân không, bằng không. Định thức bằng trừ y, cho bằng không: P một là mặt phẳng y bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$P_2$: qua $M_2(0,0,2)$, chỉ phương $\vec v_2=(0,1,0)$ và $\vec w=(0,0,1)$</span></div>$$\begin{vmatrix}x&y&z-2\\0&1&0\\0&0&1\end{vmatrix}=x\cdot1-y\cdot0+(z-2)\cdot0=x$$`,
            say: "Bước ba: mặt phẳng P hai đi qua điểm M hai bằng không, không, hai, chỉ phương v hai bằng không, một, không và w bằng không, không, một. Dòng một của định thức là x, y, z trừ hai. Dòng hai là không, một, không. Dòng ba là không, không, một. Khai triển theo dòng một: x nhân một nhân một trừ không bằng x, các số hạng còn lại đều có thừa số không. Định thức bằng x, nên P hai là x bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$D=P_1\cap P_2$</span></div>$$D:\ \begin{cases}y=0\\x=0\end{cases}\ \Longrightarrow\ \text{trục }Oz$$`,
            say: "Bước bốn: đường vuông góc chung là giao của hai mặt phẳng, gồm y bằng không và x bằng không. Đó là trục Oz, giống hệt kết quả cách một. Kiểm tra nhanh: trục Oz cắt trục Ox tại gốc O, và cắt đường delta hai tại điểm không, không, hai. Vậy nó cắt cả hai đường, và có phương không, không, một vuông góc với cả hai." },
          { html: R`<div class="box sum"><span class="lbl">Nhận xét</span>Cách 2 cho <b>phương trình</b> ngay, không cần hai chân; nhưng muốn độ dài phải làm thêm: $Oz$ cắt $\Delta_1$ tại $O$, cắt $\Delta_2$ tại $(0,0,2)$ ⇒ $d=2$. Cách 2 ≈ 3 phút.</div>`,
            say: "Nhận xét về cách hai. Ưu điểm: ra ngay phương trình đường vuông góc chung, không cần giải hệ s và t. Nhược điểm: không cho trực tiếp hai chân và độ dài. Muốn có độ dài, ta tìm giao điểm của trục Oz với hai đường, được gốc O và điểm không, không, hai, khoảng cách là hai. Cách hai cũng mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Nhìn hình", title: "Hai đường nằm trong hai mặt phẳng song song (≈ 30 giây)", scenes: [
        { title: "Nhìn hình để đoán rồi viết", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$\Delta_1$ nằm trong mặt phẳng nào? $\Delta_2$ nằm trong mặt phẳng nào? Hai mặt đó có quan hệ gì, và đường vuông góc chung phải có phương nào?</div>`,
            say: "Cách ba, nhìn hình. Em hãy dừng video và thử làm theo cách này trước. Hãy tự hỏi: đường delta một nằm trong mặt phẳng nào, đường delta hai nằm trong mặt phẳng nào, hai mặt phẳng đó có quan hệ gì, và từ đó đường vuông góc chung phải có phương nào. Chỉ cần suy nghĩ chứ không cần tính toán.", wait: 60 },
          { html: R`<div class="two"><div class="box ex"><span class="lbl">$\Delta_1=Ox$</span>nằm trong mặt $z=0$ (mặt $xOy$).</div><div class="box ex"><span class="lbl">$\Delta_2$</span>nằm trong mặt $z=2$.</div></div><div class="callout">Hai mặt $z=0$ và $z=2$ <b>song song</b>, cách nhau $2$.</div>`,
            say: "Đường delta một là trục Ox, nằm trong mặt phẳng z bằng không, tức mặt xOy. Đường delta hai có z bằng hai, nằm trong mặt phẳng z bằng hai. Hai mặt phẳng này cùng có pháp vector không, không, một, nên song song, và khoảng cách giữa chúng là hai. Đây là điều quan trọng nhất của hình vẽ." },
          { html: R`<div class="box thm"><span class="lbl">Hình học không gian lớp 11</span>Đoạn thẳng nối hai điểm của hai mặt phẳng song song ngắn nhất khi <b>vuông góc với cả hai mặt</b>. Ở đây: phương $(0,0,1)$ — đường <b>thẳng đứng</b>.</div>`,
            say: "Đường vuông góc chung phải vuông góc với cả hai đường. Vì hai đường nằm trong hai mặt phẳng song song, đường thẳng đứng, vuông góc với cả hai mặt phẳng, là ứng viên hiển nhiên. Vậy đường vuông góc chung có phương không, không, một. Việc còn lại là tìm vị trí của đường thẳng đứng đó: nó phải đi qua một điểm của delta một và một điểm của delta hai." },
          { html: R`<div class="step"><b class="n">1</b><span>Chiếu $\Delta_2$ xuống mặt $z=0$: được trục $Oy$.</span></div><div class="step"><b class="n">2</b><span>$Oy\cap Ox=\{O\}$ ⇒ đường thẳng đứng qua $O$.</span></div><div class="callout">Đường vuông góc chung: trục $Oz$. Khoảng cách $=2$.</div>`,
            say: "Chiếu thẳng đứng đường delta hai xuống mặt phẳng z bằng không: các điểm không, t, hai biến thành không, t, không, tạo thành trục Oy. Trục Oy cắt trục Ox tại gốc O. Đường thẳng đứng đi qua O có phương không, không, một chính là trục Oz, và nó đi lên gặp delta hai tại không, không, hai. Vậy đường vuông góc chung là trục Oz, khoảng cách bằng hai. Cách này mất khoảng ba mươi giây." },
          { html: R`<div class="box warn"><span class="lbl">Dùng thế nào khi thi?</span>Nhìn hình để <b>đoán và kiểm</b>; bài tự luận vẫn nên viết Cách 1 hoặc Cách 2 làm lời giải. Chỉ nhìn hình được khi hai đường nằm trong hai mặt phẳng song song với một mặt tọa độ.</div>`,
            say: "Lưu ý khi đi thi. Nhìn hình rất nhanh nhưng giám khảo chấm theo từng bước tính. Em hãy dùng nó để đoán đáp số, rồi viết lời giải bằng cách một hoặc cách hai để có điểm, hoặc dùng để kiểm lại. Cách này chỉ áp dụng được khi đề cho các đường rất đẹp, nằm trong những mặt phẳng song song với mặt tọa độ như ví dụ này." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Một mặt phẳng rồi cắt đường kia", title: "Cách lai: chỉ viết một mặt phẳng (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chỉ viết MỘT mặt phẳng $Q$ chứa $\Delta_1$ và $\vec w=\vec v_1\times\vec v_2$. Cho $Q$ cắt $\Delta_2$ để có chân $A_2$, rồi viết đường qua $A_2$ phương $\vec w$.</div>`,
            say: "Cách bốn, cách lai. Em hãy dừng video và thử làm theo cách này trước. Chỉ viết một mặt phẳng Q chứa delta một và phương w. Cho Q cắt delta hai để tìm chân A hai. Cuối cùng viết đường thẳng đi qua A hai có phương w. Cách này tránh được việc viết mặt phẳng thứ hai và tránh giải hệ hai ẩn.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">Ý tưởng</span>$D\subset Q$ và $D$ cắt $\Delta_2$ tại $A_2$ ⇒ $A_2\in Q\cap\Delta_2$. Biết $A_2$ và phương $\vec w$ ⇒ viết được $D$.</div>`,
            say: "Ý tưởng: đường vuông góc chung D nằm trong mặt phẳng Q, và cắt delta hai tại chân A hai. Vậy A hai vừa thuộc Q vừa thuộc delta hai, tức là giao điểm của mặt phẳng Q với đường delta hai. Một mặt phẳng cắt một đường thẳng tại một điểm, tìm bằng một phương trình một ẩn. Có A hai và phương w, ta viết được D." },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec w=\vec v_1\times\vec v_2=(0,0,1)$ (như Cách 2)</span></div><div class="step"><b class="n">2</b><span>$Q$ chứa $\Delta_1$ và $\vec w$: $(\overrightarrow{OM},\vec v_1,\vec w)=0\iff y=0$</span></div>`,
            say: "Bước một và hai giống cách hai: w bằng không, không, một. Mặt phẳng Q chứa delta một và có phương w chính là mặt phẳng P một ở cách hai, có phương trình y bằng không. Bước này em đã tính chi tiết ở cách hai, nên ở đây chỉ nhắc lại kết quả." },
          { html: R`<div class="step"><b class="n">3</b><span>$A_2=(0,t,2)\in Q$: $y=t=0$</span></div>$$A_2=(0,0,2)$$`,
            say: "Bước ba: chân A hai nằm trên delta hai nên có dạng không, t, hai. Nó phải thuộc Q, tức tung độ y bằng không. Tung độ của A hai là t, vậy t bằng không. Suy ra A hai bằng không, không, hai. Chỉ một phương trình một ẩn, rất ngắn, đây là điểm mạnh của cách lai." },
          { html: R`<div class="step"><b class="n">4</b><span>$D$ qua $A_2(0,0,2)$, chỉ phương $\vec w=(0,0,1)$</span></div>$$D:\ (x,y,z)=(0,0,2+\lambda)\iff x=0,\ y=0$$`,
            say: "Bước bốn: đường vuông góc chung đi qua A hai bằng không, không, hai, có chỉ phương không, không, một. Dạng tham số: x bằng không, y bằng không, z bằng hai cộng lambda. Bỏ tham số, ta được x bằng không, y bằng không, vẫn là trục Oz. Cả bốn cách đều cho cùng một kết quả." },
          { html: R`<div class="box sum"><span class="lbl">Chân còn lại và độ dài</span>$D\cap\Delta_1$: $z=0\Rightarrow A_1=O$. $\ d=\|\overrightarrow{OA_2}\|=2$. Cách 4 ≈ 2 phút — nhanh nhất khi số xấu (xem Bài 18).</div>`,
            say: "Muốn có chân A một, cho trục Oz cắt trục Ox: z bằng không, được gốc O. Độ dài đoạn vuông góc chung là độ dài vector OA hai, bằng hai. Cách lai mất khoảng hai phút, và khi số liệu xấu như trong Bài mười tám, thầy sẽ cho em thấy nó nhanh hơn hẳn cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 hai chân</td><td>Ch. I §3.5</td><td>≈ 3 phút</td><td>Cần chân, độ dài</td></tr><tr><td>2 hai mặt</td><td>Ch. I §3.6–3.7</td><td>≈ 3 phút</td><td>Cần phương trình</td></tr><tr><td>3 nhìn hình</td><td>Hình học 11</td><td>≈ 30 giây</td><td>🏆 số đẹp</td></tr><tr><td>4 lai</td><td>Ch. I §4.2</td><td>≈ 2 phút</td><td>🏆 số xấu</td></tr></table>`,
            say: "Bảng so sánh. Cách một, tham số hai chân, khoảng ba phút, dùng khi đề cần hai chân hoặc độ dài. Cách hai, giao hai mặt phẳng, cũng khoảng ba phút, dùng khi chỉ cần phương trình. Cách ba, nhìn hình, chỉ ba mươi giây nhưng chỉ dùng được khi số liệu rất đẹp. Cách bốn, cách lai, khoảng hai phút, nhanh nhất khi số liệu xấu và cho đáp số dạng tham số." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span><b>Cách 3</b> (30 giây) để biết đáp số, rồi viết <b>Cách 1</b> làm lời giải. Hai đường nằm trong hai mặt phẳng song song với mặt tọa độ ⇒ nhìn hình là ra.</div>`,
            say: "Cho ví dụ này, cách nên chọn là cách ba: nhìn hình trong ba mươi giây để biết đáp số là trục Oz và khoảng cách bằng hai. Sau đó viết cách một làm lời giải trình bày, vì nó dùng ít kiến thức nhất, chỉ tích vô hướng. Hai bước này kiểm chứng lẫn nhau và tổng cộng chưa tới bốn phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung của dạng 13</span>• Cần <b>hai chân</b> hoặc độ dài ⇒ Cách 1 (hệ $s,t$).<br>• Chỉ cần <b>phương trình</b> ⇒ viết MỘT mặt phẳng chứa $\Delta_1$ và $\vec w$, cắt $\Delta_2$ lấy $A_2$ (Cách 4); hoặc hai mặt phẳng (Cách 2).</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Nếu đề cần hai chân hoặc độ dài thì dùng cách một, giải hệ s và t. Nếu đề chỉ cần phương trình đường vuông góc chung thì viết một mặt phẳng chứa delta một và phương w, cho nó cắt delta hai để lấy chân A hai, rồi viết đường qua A hai phương w. Muốn đáp số dạng giao hai mặt phẳng, không phân số, dùng cách hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: hai vector chỉ phương vuông góc</span>Nếu $\langle\vec v_1,\vec v_2\rangle=0$ thì hệ $s,t$ <b>tách rời</b>: mỗi phương trình chỉ chứa một ẩn. Ở đây $\langle(1,0,0),(0,1,0)\rangle=0$ nên $s=0$, $t=0$ giải riêng.</div>`,
            say: "Mẹo thứ nhất. Trước khi giải hệ, tính tích vô hướng của v một và v hai. Nếu bằng không, hai phương trình của hệ không còn chứa cả hai ẩn: mỗi phương trình chỉ có một ẩn, giải riêng từng cái, rất nhanh. Ở ví dụ này tích vô hướng bằng không nên ta có s bằng không và t bằng không ngay. Bài mười bảy cũng có đặc điểm này." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 3 điều, 30 giây</span>① Hai chân thuộc đúng hai đường. ② $\overrightarrow{A_1A_2}\perp\vec v_1$ và $\vec v_2$ (hai tích vô hướng $=0$). ③ Độ dài $A_1A_2$ bằng $d(\Delta_1,\Delta_2)$ (Bài toán 6):$$\frac{|(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})|}{\|\vec v_1\times\vec v_2\|}$$</div>`,
            say: "Thử lại trong ba mươi giây, ba điều. Một: hai chân phải thuộc đúng hai đường, thay tọa độ vào phương trình đường. Hai: vector A một A hai phải vuông góc với cả v một và v hai, tính hai tích vô hướng. Ba: độ dài A một A hai phải bằng khoảng cách giữa hai đường tính bằng công thức Bài toán sáu. Ba phép kiểm này độc lập nhau, qua cả ba thì đáp số gần như chắc chắn đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh phương của $\vec w$</span>Nếu $\vec v_1,\vec v_2$ là hai vector trục thì $\vec v_1\times\vec v_2$ là vector trục còn lại: $Ox,Oy\to Oz$. Rút gọn $\vec w$ về số nguyên nhỏ nhất trước khi dùng.</div>`,
            say: "Mẹo thứ ba. Khi hai vector chỉ phương là hai vector đơn vị trên hai trục, tích có hướng là vector đơn vị trên trục còn lại, không cần tính. Với số liệu xấu, hãy rút gọn w về vector có các tọa độ nguyên nhỏ nhất trước khi dùng, chẳng hạn chia cho ước chung. Việc này làm mọi phép tính sau đó nhẹ đi nhiều." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chỉ dùng cho hai đường <b>chéo nhau</b>; song song thì có vô số đường vuông góc chung ($\vec v_1\times\vec v_2=\vec O$).<br>• Lập hai mặt phẳng mà <b>quên</b> cho chúng chứa phương $\vec w$ ⇒ sai.<br>• Lỗi in tr. 25: hai lần $\perp\Delta_1$.</div>`,
            say: "Các bẫy hay gặp. Một: dạng này chỉ dùng cho hai đường chéo nhau. Nếu hai đường song song, tích có hướng bằng vector không, có vô số đường vuông góc chung, bài toán không còn duy nhất. Hai: khi lập hai mặt phẳng, phải cho chúng cùng chứa phương w, nếu không giao tuyến sẽ không vuông góc chung. Ba: nhớ lỗi in ở trang hai mươi lăm của giáo trình, đừng chép theo." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 13", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Đường vuông góc chung: <b>trục $Oz$</b> ($x=0,\ y=0$), hai chân $A_1=O$, $A_2=(0,0,2)$, độ dài $\mathbf{2}$.</div><div class="chips"><span class="chip c1">$\vec w=\vec v_1\times\vec v_2=(0,0,1)$</span><span class="chip c2">$s=t=0$</span></div>`,
            say: "Tóm tắt dạng mười ba. Đáp số của ví dụ: đường vuông góc chung là trục Oz, có phương trình x bằng không, y bằng không. Hai chân là gốc O và điểm không, không, hai. Độ dài đoạn vuông góc chung bằng hai. Phương của đường vuông góc chung là tích có hướng của hai vector chỉ phương, ở đây bằng không, không, một. Cả bốn cách cho cùng kết quả." },
          { html: R`<div class="callout">🎯 Đề thi: cần <b>chân / độ dài</b> ⇒ hệ $s,t$ · chỉ cần <b>phương trình</b> ⇒ một mặt phẳng chứa $\Delta_1,\vec w$ cắt $\Delta_2$ · số đẹp ⇒ nhìn hình · luôn thử 3 điều. Bài thật: <b>Bài 18</b>.</div>`,
            say: "Chiến lược thi. Đề cần hai chân hoặc độ dài thì giải hệ s và t. Đề chỉ cần phương trình thì viết một mặt phẳng chứa delta một và phương w, cho cắt delta hai. Số liệu đẹp thì nhìn hình. Nhớ thử lại ba điều. Em hãy xem tiếp video Bài mười tám để thấy cách làm này với số liệu xấu, nhiều phân số, và tự làm lại ví dụ này không nhìn video." }
        ]}
      ]}
    ]
  };
})();
