/* Video giải bài — Chương 2, e30: Bài 30 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e30"] = {
    id: "g-e30", title: "Bài 30 — giải và biện luận hệ vuông theo tham số, định thức trước rồi khử Gauss", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 30 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài — giải và biện luận ($m$ là tham số)</span>a)</div>$$\begin{cases}mx_1+x_2+x_3=1\\x_1+mx_2+x_3=m\\x_1+x_2+mx_3=m^2\end{cases}$$`,
            say: "Chào em. Đây là video giải Bài ba mươi của giáo trình, chương hai. Đề yêu cầu giải và biện luận ba hệ phương trình theo tham số m. Ý a: m x một cộng x hai cộng x ba bằng một. X một cộng m x hai cộng x ba bằng m. X một cộng x hai cộng m x ba bằng m bình phương. Hệ số đối xứng rất đẹp." },
          { html: R`<div class="box q"><span class="lbl">Ý b)</span></div>$$\begin{cases}x_1+x_2+(1-m)x_3=m+2\\(m+1)x_1-x_2+x_3=0\\2x_1-mx_2+3x_3=m+2\end{cases}$$<div class="box q"><span class="lbl">Ý c)</span></div>$$\begin{cases}x_1-mx_2+m^2x_3=m\\mx_1-m^2x_2+mx_3=1\\mx_1+x_2-m^3x_3=1\end{cases}$$`,
            say: "Ý b: x một cộng x hai cộng một trừ m nhân x ba bằng m cộng hai; m cộng một nhân x một trừ x hai cộng x ba bằng không; hai x một trừ m x hai cộng ba x ba bằng m cộng hai. Ý c: x một trừ m x hai cộng m bình phương x ba bằng m; m x một trừ m bình phương x hai cộng m x ba bằng một; m x một cộng x hai trừ m lập phương x ba bằng một." },
          { html: R`<div class="chips"><span class="chip c1">Hệ <b>vuông</b> $3\times3$</span><span class="chip c2">Tham số $m$ ở hệ số và vế phải</span><span class="chip c3">“Giải và biện luận” = xét <b>mọi</b> $m$</span><span class="chip c4">Ý c): $m$ thực</span></div><div class="callout">Đáp số phải có đủ: <b>nghiệm duy nhất</b>, <b>vô nghiệm</b>, <b>vô số nghiệm</b> — kèm giá trị $m$ tương ứng.</div>`,
            say: "Thầy gạch chân. Một: cả ba hệ đều vuông, ba phương trình ba ẩn. Hai: tham số m nằm ở cả hệ số lẫn vế phải. Ba: giải và biện luận nghĩa là xét mọi giá trị của m, và với mỗi trường hợp phải nói rõ nghiệm duy nhất, vô nghiệm hay vô số nghiệm. Bốn: m là số thực, điều này quan trọng ở ý c." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Biện luận hệ vuông theo tham số", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng — biện luận hệ vuông chứa tham số</span>$\det A\neq0$ ⇒ nghiệm duy nhất.<br>$\det A=0$ ⇒ thay <b>từng</b> giá trị $m$ làm $\det A=0$ vào hệ, rồi Gauss: vô nghiệm hoặc vô số nghiệm.</div><div class="chips"><span class="chip c1">Cách 1: Gauss (mẹo cộng ở a)) — Ch. II §3.5–3.6</span><span class="chip c2">Cách 2: Định thức trước — Ch. V</span></div>`,
            say: "Bài này thuộc dạng biện luận hệ vuông chứa tham số. Hai cách cho mỗi ý. Cách một: khử Gauss của chương hai, ở ý a có mẹo cộng ba phương trình. Cách hai: tính định thức trước, của chương năm. Định thức khác không thì nghiệm duy nhất. Định thức bằng không thì ta thay từng giá trị đặc biệt của m vào hệ, rồi khử Gauss để xem vô nghiệm hay vô số nghiệm." },
          { html: R`<div class="callout">🎯 <b>Quy tắc trọng tâm:</b> tính <b>định thức trước</b> để biết ngay các giá trị đặc biệt. Rồi dùng Gauss cho trường hợp tổng quát và thay số cho từng giá trị đặc biệt. <b>Không chia</b> cho biểu thức chứa $m$ khi chưa xét nó bằng 0.</div>`,
            say: "Quy tắc trọng tâm của cả video, em ghi nhớ nhé. Tính định thức trước, để biết ngay các giá trị đặc biệt của m. Sau đó dùng Gauss cho trường hợp tổng quát, và thay số cho từng giá trị đặc biệt. Điều cấm kỵ: không chia hai vế cho một biểu thức chứa m khi chưa xét trường hợp biểu thức đó bằng không, vì đó là lỗi mất nghiệm hay mất điểm hay gặp nhất." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Số nghiệm theo hạng, định thức, biến đổi sơ cấp", scenes: [
        { title: "Số nghiệm và Cramer", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 — số nghiệm theo hạng</span>$\operatorname{rank}A\lt\operatorname{rank}(A\mid b)$ ⇒ <b>vô nghiệm</b>.<br>$\operatorname{rank}A=\operatorname{rank}(A\mid b)=r$ ⇒ có nghiệm, bậc tự do $n-r$ ($r=n$: duy nhất).</div><div class="box thm"><span class="lbl">Ch. V §4.2 — Cramer</span>$A$ vuông, $\det A\neq0$ ⇒ nghiệm duy nhất $x_i=\dfrac{\det A_i}{\det A}$.</div>`,
            say: "Lý thuyết thứ nhất. Chương hai mục ba chấm sáu: hạng của ma trận hệ số nhỏ hơn hạng của ma trận mở rộng thì vô nghiệm. Hai hạng bằng nhau và bằng r thì có nghiệm, với n trừ r tham số tự do, n là số ẩn. Chương năm mục bốn chấm hai: ma trận vuông có định thức khác không thì hệ có nghiệm duy nhất, tính bằng công thức Cramer, định thức A i chia định thức A." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.1 — biến đổi sơ cấp và định thức</span>$D_i\to D_i+\lambda D_j$: <b>không đổi</b>. Rút nhân tử chung của một dòng (cột) ra ngoài định thức. Đổi chỗ hai dòng: <b>đổi dấu</b>.</div><div class="box warn"><span class="lbl">Chú ý</span>$\det A=0$ <b>chưa</b> kết luận được số nghiệm: phải thay số và Gauss.</div>`,
            say: "Lý thuyết thứ hai, chương năm mục ba chấm một: biến đổi sơ cấp và định thức. Cộng vào một dòng bội của dòng khác thì định thức không đổi. Nhân tử chung của một dòng rút ra ngoài được. Đổi chỗ hai dòng thì đổi dấu. Một lưu ý quan trọng: định thức bằng không chưa cho biết vô nghiệm hay vô số nghiệm, em phải thay số rồi khử Gauss để biết." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1 — cộng ba phương trình rồi trừ từng cặp (≈ 7 phút)", title: "Mẹo của hệ đối xứng", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 1</span>Cộng ba phương trình; rồi lấy phương trình 2 và 3 trừ phương trình 1.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Cộng cả ba phương trình lại, xem vế trái có dạng gì. Rồi lấy phương trình hai trừ phương trình một, phương trình ba trừ phương trình một, và nhớ phân tích thành nhân tử.", wait: 60 },
          { html: R`Hệ số của $x_1$: $m+1+1=m+2$; tương tự $x_2,x_3$. Vế phải: $1+m+m^2$.$$(m+2)(x_1+x_2+x_3)=m^2+m+1$$`,
            say: "Cộng ba phương trình. Hệ số của x một là m cộng một cộng một, bằng m cộng hai. Hệ số của x hai và x ba cũng bằng m cộng hai, vì hệ đối xứng. Vế phải là một cộng m cộng m bình phương. Nên ta được m cộng hai nhân tổng x một cộng x hai cộng x ba, bằng m bình phương cộng m cộng một." },
          { html: R`Pt2 − Pt1: $(1-m)x_1+(m-1)x_2=m-1$ ⇒ $(m-1)(x_2-x_1)=m-1$.$$\text{Pt3}-\text{Pt1}:\ (m-1)(x_3-x_1)=m^2-1$$`,
            say: "Phương trình hai trừ phương trình một: x một có hệ số một trừ m, x hai có hệ số m trừ một, x ba triệt tiêu, vế phải m trừ một. Đưa thừa số m trừ một ra ngoài: m trừ một nhân x hai trừ x một, bằng m trừ một. Phương trình ba trừ phương trình một: m trừ một nhân x ba trừ x một, bằng m bình phương trừ một." },
          { html: R`<div class="box warn"><span class="lbl">Hai giá trị đặc biệt</span>$m=1$: cả ba phương trình là $x_1+x_2+x_3=1$ ⇒ <b>vô số nghiệm</b>, bậc tự do 2: $(1-s-t,\ s,\ t)$.<br>$m=-2$: tổng cho $0\cdot(\dots)=3$ ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Hai giá trị đặc biệt. Khi m bằng một, cả ba phương trình đều là x một cộng x hai cộng x ba bằng một. Chỉ còn một phương trình độc lập, nên vô số nghiệm với hai tham số tự do: x một bằng một trừ s trừ t, x hai bằng s, x ba bằng t. Khi m bằng trừ hai, vế trái của phương trình tổng có hệ số không, còn vế phải là bốn trừ hai cộng một, bằng ba, nên không bằng ba là vô lý, vô nghiệm." },
          { html: R`$m\neq1,-2$: chia cho $m-1$: $\ x_2=x_1+1$, $\ x_3=x_1+m+1$. Thế vào tổng:$$3x_1+m+2=\frac{m^2+m+1}{m+2}$$`,
            say: "Bây giờ m khác một và khác trừ hai, được phép chia. Chia cho m trừ một: x hai bằng x một cộng một. Và x ba bằng x một cộng m cộng một, vì m bình phương trừ một chia m trừ một là m cộng một. Thế vào phương trình tổng: x một cộng x một cộng một cộng x một cộng m cộng một, bằng ba x một cộng m cộng hai. Vế phải giữ nguyên." },
          { html: R`$3x_1=\dfrac{m^2+m+1-(m+2)^2}{m+2}=\dfrac{-3m-3}{m+2}$<br>$$x_1=-\frac{m+1}{m+2}$$`,
            say: "Giải x một. Chuyển m cộng hai sang vế phải và quy đồng: m bình phương cộng m cộng một, trừ m cộng hai bình phương, trên m cộng hai. Khai triển m cộng hai bình phương bằng m bình phương cộng bốn m cộng bốn. Hiệu bằng trừ ba m trừ ba, trên m cộng hai. Chia cho ba: x một bằng trừ m cộng một trên m cộng hai." },
          { html: R`$$x_2=x_1+1=\frac{1}{m+2},\qquad x_3=x_1+m+1=\frac{(m+1)^2}{m+2}$$<div class="box ex"><span class="lbl">Thử $m=0$ (20 giây)</span>$\left(-\frac12,\frac12,\frac12\right)$: pt1: $0+\frac12+\frac12=1$ ✔; pt2: $-\frac12+0+\frac12=0$ ✔; pt3: $-\frac12+\frac12+0=0$ ✔.</div>`,
            say: "Tính x hai và x ba. X hai bằng trừ m cộng một trên m cộng hai, cộng một, bằng một trên m cộng hai. X ba bằng x một cộng m cộng một, tức là trừ m cộng một chia m cộng hai, cộng m cộng một. Đặt m cộng một ra ngoài, trong ngoặc còn một trừ một chia m cộng hai, bằng m cộng một chia m cộng hai. Vậy x ba bằng m cộng một bình phương trên m cộng hai. Thử với m bằng không: nghiệm là trừ một phần hai, một phần hai, một phần hai, thay vào ba phương trình đều đúng." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2 — định thức trước (≈ 3 phút)", title: "$\\det=(m-1)^2(m+2)$", scenes: [
        { title: "Định thức, giá trị đặc biệt, Cramer", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 2</span>Cộng $D_2,D_3$ vào $D_1$ rồi rút nhân tử chung, tính $\det A$.</div>`,
            say: "Ý a, cách hai: định thức trước. Em hãy dừng video và thử. Gợi ý: cộng dòng hai và dòng ba vào dòng một, dòng một sẽ có ba phần tử bằng nhau, rút nhân tử chung ra ngoài.", wait: 60 },
          { html: R`$D_1\to D_1+D_2+D_3=(m+2,m+2,m+2)$:$$\det A=(m+2)\begin{vmatrix}1&1&1\\1&m&1\\1&1&m\end{vmatrix}$$<br>$C_2-C_1,\ C_3-C_1$ ⇒ ma trận tam giác dưới, đường chéo $1,\,m-1,\,m-1$.$$\det A=(m+2)(m-1)^2$$`,
            say: "Dòng một cộng dòng hai cộng dòng ba cho m cộng hai ba lần. Rút m cộng hai ra ngoài, dòng một còn toàn số một. Rồi lấy cột hai trừ cột một, cột ba trừ cột một: ta được ma trận tam giác dưới với đường chéo là một, m trừ một, m trừ một. Định thức bằng m cộng hai nhân m trừ một bình phương." },
          { html: R`$\det A\neq0$ ⇔ $m\neq1$ và $m\neq-2$ ⇒ <b>nghiệm duy nhất</b>.<br>Chỉ cần xét riêng $m=1$ và $m=-2$ — thay vào hệ như Cách 1: $m=1$ vô số nghiệm $x_1+x_2+x_3=1$; $m=-2$ vô nghiệm ($0=3$).`,
            say: "Kết luận ngay. Định thức khác không khi m khác một và m khác trừ hai, lúc đó hệ có nghiệm duy nhất. Chỉ cần xét riêng hai giá trị m bằng một và m bằng trừ hai, và đúng hai giá trị này cũng là hai giá trị đặc biệt ta tìm được ở cách một. Thay vào hệ: m bằng một cho một phương trình duy nhất, vô số nghiệm; m bằng trừ hai cho không bằng ba, vô nghiệm." },
          { html: R`$A_1=\begin{pmatrix}1&1&1\\m&m&1\\m^2&1&m\end{pmatrix}$: khai triển dòng 1:$$\det A_1=(m^2-1)-(m^2-m^2)+(m-m^3)=-(m-1)^2(m+1)$$$$x_1=\frac{-(m-1)^2(m+1)}{(m-1)^2(m+2)}=-\frac{m+1}{m+2}$$`,
            say: "Còn nghiệm duy nhất bằng Cramer. Ma trận A một thay cột một bằng một, m, m bình phương. Khai triển theo dòng một: định thức con thứ nhất m bình phương trừ một; thứ hai m bình phương trừ m bình phương bằng không; thứ ba m trừ m lập phương. Tổng bằng trừ m trừ một bình phương nhân m cộng một. Chia cho định thức A, rút gọn m trừ một bình phương, ta được x một bằng trừ m cộng một trên m cộng hai." },
          { html: R`Tương tự: $\det A_2=(m-1)^2$, $\ \det A_3=(m-1)^2(m+1)^2$:$$x_2=\frac1{m+2},\qquad x_3=\frac{(m+1)^2}{m+2}$$`,
            say: "Tính tương tự cho A hai và A ba, thầy cho kết quả: định thức A hai bằng m trừ một bình phương, định thức A ba bằng m trừ một bình phương nhân m cộng một bình phương. Chia cho định thức A ta được x hai bằng một trên m cộng hai, x ba bằng m cộng một bình phương trên m cộng hai. Trùng kết quả của cách một. Ý a của cách hai ngắn hơn cách một vì ba định thức đều có nhân tử chung." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1 — khử Gauss (≈ 9 phút)", title: "Trụ cuối $1+2m-m^2$", scenes: [
        { title: "Giải gọn nhưng đủ bước then chốt", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 1</span>Khử Gauss, phương trình 1 làm trụ (hệ số $x_1$ bằng 1). Tìm các $m$ làm trụ cuối bằng 0.</div>`,
            say: "Ý b, cách một: khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Phương trình một có hệ số x một bằng một, rất tiện làm trụ. Hãy khử x một ở hai phương trình dưới, rồi tìm các giá trị của m làm hệ số cuối bằng không.", wait: 60 },
          { html: R`$$\left(\begin{array}{ccc|c}1&1&1-m&m+2\\m+1&-1&1&0\\2&-m&3&m+2\end{array}\right)$$<br>$D_2-(m+1)D_1$: $\ -(m+2)x_2+m^2x_3=-(m+1)(m+2)$.`,
            say: "Ma trận mở rộng như trên màn hình. Dòng hai trừ m cộng một lần dòng một. Hệ số x một về không. Hệ số x hai: trừ một trừ m cộng một, bằng trừ m cộng hai. Hệ số x ba: một trừ m cộng một nhân một trừ m, bằng một trừ một trừ m bình phương, bằng m bình phương. Vế phải: trừ m cộng một nhân m cộng hai." },
          { html: R`$D_3-2D_1$: $\ -(m+2)x_2+(2m+1)x_3=-(m+2)$.<br>Lấy dòng 3 mới trừ dòng 2 mới:$$(1+2m-m^2)\,x_3=m(m+2)$$`,
            say: "Dòng ba trừ hai lần dòng một. Hệ số x hai: trừ m trừ hai, bằng trừ m cộng hai. Hệ số x ba: ba trừ hai nhân một trừ m, bằng hai m cộng một. Vế phải: m cộng hai trừ hai nhân m cộng hai, bằng trừ m cộng hai. Rồi lấy dòng ba mới trừ dòng hai mới: hệ số x hai triệt tiêu, hệ số x ba là hai m cộng một trừ m bình phương, vế phải là m nhân m cộng hai." },
          { html: R`<div class="box warn"><span class="lbl">$m=-2$</span>Hai dòng mới: $4x_3=0$ và $-3x_3=0$ ⇒ $x_3=0$. Dòng 1: $x_1+x_2=0$ ⇒ <b>vô số nghiệm</b> $(-t,\ t,\ 0)$.</div>`,
            say: "Giá trị đặc biệt thứ nhất, m bằng trừ hai. Hai dòng mới thành bốn x ba bằng không và trừ ba x ba bằng không, nên x ba bằng không, nhất quán. Dòng một: x một cộng x hai cộng ba x ba, bằng m cộng hai, tức là bằng không. Suy ra x một cộng x hai bằng không. Nghiệm là trừ t, t, không, với t tùy ý: vô số nghiệm, một tham số." },
          { html: R`<div class="box warn"><span class="lbl">$m=1\pm\sqrt2$</span>$1+2m-m^2=0$ ⇔ $m^2-2m-1=0$. Khi đó $0\cdot x_3=m(m+2)\neq0$ ⇒ <b>vô nghiệm</b>.</div><div class="callout">$m(m+2)\neq0$ vì $m=0,-2$ không phải nghiệm của $m^2-2m-1=0$.</div>`,
            say: "Giá trị đặc biệt thứ hai: hệ số x ba bằng không khi m bình phương trừ hai m trừ một bằng không, tức m bằng một cộng hoặc trừ căn hai. Khi đó phương trình cuối là không nhân x ba bằng m nhân m cộng hai. Vế phải khác không, vì m bằng không hay m bằng trừ hai không phải nghiệm của phương trình bậc hai này. Vậy vô nghiệm. Đừng bỏ sót hai giá trị này chỉ vì nghe có vẻ xấu." },
          { html: R`Các $m$ còn lại, đặt $D=1+2m-m^2\neq0$:$$x_3=\frac{m(m+2)}{D},\quad x_2=1+\frac{(2m+1)x_3}{m+2}=\frac{m^2+3m+1}{D}$$$$x_1=\frac1D$$<div class="callout">Thử $m=0$: $(1,1,0)$ ✔.</div>`,
            say: "Các m còn lại, đặt D bằng một cộng hai m trừ m bình phương, khác không. X ba bằng m nhân m cộng hai chia D. Từ dòng ba mới, chia cho trừ m cộng hai: x hai bằng một, cộng hai m cộng một nhân x ba chia m cộng hai. Thay x ba vào, m cộng hai bị triệt tiêu, rồi quy đồng, ra m bình phương cộng ba m cộng một, trên D. Cuối cùng x một từ dòng một, ra một trên D. Thử m bằng không: nghiệm là một, một, không, thỏa cả ba phương trình." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2 — định thức trước (≈ 3 phút)", title: "$\\det=(m+2)(m^2-2m-1)$", scenes: [
        { title: "Biết ngay giá trị đặc biệt", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 2</span>Khai triển $\det A$ theo dòng 1; phân tích thành nhân tử.</div>`,
            say: "Ý b, cách hai: định thức trước. Em hãy dừng video và thử. Khai triển định thức theo dòng một, tính ba định thức con, rồi phân tích kết quả thành nhân tử để thấy ngay các giá trị đặc biệt của m.", wait: 60 },
          { html: R`$$\det A=\begin{vmatrix}1&1&1-m\\m+1&-1&1\\2&-m&3\end{vmatrix}$$<br>$=(m-3)-(3m+1)+(1-m)(2-m-m^2)$<br>$=-2(m+2)+(m-1)^2(m+2)$<br>$=(m+2)(m^2-2m-1)$`,
            say: "Khai triển theo dòng một, dấu cộng, trừ, cộng. Định thức con thứ nhất: trừ một nhân ba trừ một nhân trừ m, bằng m trừ ba. Thứ hai: m cộng một nhân ba trừ một nhân hai, bằng ba m cộng một. Thứ ba: m cộng một nhân trừ m, trừ trừ một nhân hai, bằng hai trừ m trừ m bình phương, và cái này bằng trừ m cộng hai nhân m trừ một. Nhân với một trừ m rồi cộng ba số hạng, ta rút được m cộng hai ra ngoài, trong ngoặc còn m bình phương trừ hai m trừ một." },
          { html: R`$\det A=0$ ⇔ $m=-2$ hoặc $m=1\pm\sqrt2$.<br>Các $m$ khác ⇒ <b>nghiệm duy nhất</b>.<br>$m=-2$: hệ thành $x_1+x_2+3x_3=0$, $-x_1-x_2+x_3=0$, $2x_1+2x_2+3x_3=0$ ⇒ cộng pt1, pt2: $4x_3=0$ ⇒ $(-t,\ t,\ 0)$.`,
            say: "Ba giá trị đặc biệt có ngay: m bằng trừ hai, và m bằng một cộng hoặc trừ căn hai. Với m bằng trừ hai, thay vào hệ, ta có ba phương trình thuần nhất. Cộng phương trình một và hai: bốn x ba bằng không, nên x ba bằng không, và x một cộng x hai bằng không. Nghiệm là trừ t, t, không, vô số nghiệm." },
          { html: R`Với $m=1\pm\sqrt2$: tổ hợp $\text{Pt3}-\text{Pt2}+(m-1)\text{Pt1}$ làm mất $x_1,x_2$:$$(1+2m-m^2)\,x_3=m(m+2)$$Hệ số $=0$ nhưng vế phải $\neq0$ ⇒ <b>vô nghiệm</b>.`,
            say: "Với m bằng một cộng hoặc trừ căn hai, định thức bằng không nhưng chưa biết vô nghiệm hay vô số. Lấy phương trình ba, trừ phương trình hai, cộng m trừ một nhân phương trình một. Hệ số x một là hai trừ m cộng một cộng m trừ một, bằng không. Hệ số x hai cũng bằng không. Còn lại một cộng hai m trừ m bình phương nhân x ba bằng m nhân m cộng hai. Hệ số bằng không, vế phải khác không: vô nghiệm." },
          { html: R`Với $m\neq-2,\,1\pm\sqrt2$, Cramer: $\det A_1=-(m+2)$ ⇒$$x_1=\frac{-(m+2)}{(m+2)(m^2-2m-1)}=\frac1{1+2m-m^2}$$<br>$x_2,x_3$ ra như Cách 1: $\dfrac{m^2+3m+1}{1+2m-m^2}$, $\ \dfrac{m(m+2)}{1+2m-m^2}$.`,
            say: "Với các m còn lại, dùng Cramer. Định thức A một, thay cột một bằng m cộng hai, không, m cộng hai, bằng trừ m cộng hai. Chia cho định thức A, rút gọn m cộng hai, được x một bằng trừ một trên m bình phương trừ hai m trừ một, tức là một trên một cộng hai m trừ m bình phương. Hai nghiệm còn lại ra giống hệt cách một. Cách này nhanh vì giá trị đặc biệt có ngay từ đầu." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1 — khử Gauss (≈ 8 phút)", title: "$D_2-mD_1$ làm mất cả $x_2$", scenes: [
        { title: "Giải gọn nhưng đủ bước then chốt", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c), Cách 1</span>Dùng phương trình 1 làm trụ: tính $D_2-mD_1$ và $D_3-mD_1$.</div>`,
            say: "Ý c, cách một: khử Gauss. Em hãy dừng video và thử làm. Lấy phương trình một làm trụ, tính dòng hai trừ m lần dòng một, dòng ba trừ m lần dòng một. Em sẽ thấy dòng hai có một điều rất đặc biệt.", wait: 60 },
          { html: R`$D_2-mD_1$: $\ 0\cdot x_2+m(1-m^2)x_3=1-m^2$.<br>$D_3-mD_1$: $\ (1+m^2)x_2-2m^3x_3=1-m^2$.`,
            say: "Dòng hai trừ m lần dòng một. Hệ số x một về không. Hệ số x hai: trừ m bình phương, cộng m bình phương, bằng không. Hệ số x ba: m trừ m lập phương, bằng m nhân một trừ m bình phương. Vế phải: một trừ m bình phương. Dòng ba trừ m lần dòng một: hệ số x hai là một cộng m bình phương, hệ số x ba là trừ m lập phương trừ m lập phương, bằng trừ hai m lập phương." },
          { html: R`$m(1-m)(1+m)\,x_3=(1-m)(1+m)$.<br>$m=0$: phương trình 2 thành $0=1$ ⇒ <b>vô nghiệm</b>.<br>$m\notin\{0,\pm1\}$: chia được ⇒ $x_3=\dfrac1m$.`,
            say: "Phương trình hai chỉ còn x ba. Phân tích: m nhân một trừ m nhân một cộng m, nhân x ba, bằng một trừ m nhân một cộng m. Nếu m bằng không, phương trình hai gốc là không bằng một, vô lý, vô nghiệm. Nếu m khác không, khác một, khác trừ một, chia hai vế cho m nhân một trừ m nhân một cộng m, ta được x ba bằng một chia m." },
          { html: R`Từ $D_3-mD_1$: $x_2=\dfrac{1-m^2+2m^3\cdot\frac1m}{1+m^2}=\dfrac{1+m^2}{1+m^2}=1$.<br>Từ pt1: $x_1=m+mx_2-m^2x_3=m+m-m=m$.<br>$$(x_1,x_2,x_3)=\left(m,\ 1,\ \frac1m\right)$$`,
            say: "Tìm x hai từ dòng ba mới: một cộng m bình phương nhân x hai, bằng một trừ m bình phương cộng hai m lập phương nhân x ba. Thay x ba bằng một chia m, hai m lập phương chia m bằng hai m bình phương. Vế phải là một cộng m bình phương, nên x hai bằng một. Rồi x một từ phương trình một: m cộng m nhân một trừ m bình phương nhân một chia m, bằng m cộng m trừ m, bằng m." },
          { html: R`<div class="box warn"><span class="lbl">$m=1$</span>Pt1 và pt2 trùng: $x_1-x_2+x_3=1$; pt3: $x_1+x_2-x_3=1$. Cộng: $x_1=1$, rồi $x_2=x_3=t$.$$(1,\ t,\ t)$$</div>`,
            say: "Trường hợp m bằng một. Phương trình một và phương trình hai trở thành cùng một phương trình: x một trừ x hai cộng x ba bằng một. Phương trình ba: x một cộng x hai trừ x ba bằng một. Cộng hai phương trình này: hai x một bằng hai, x một bằng một. Thay lại, một trừ x hai cộng x ba bằng một, nên x hai bằng x ba, đặt bằng t. Vô số nghiệm, một, t, t." },
          { html: R`<div class="box warn"><span class="lbl">$m=-1$</span>Pt1: $x_1+x_2+x_3=-1$; pt2 là $-1\times$ pt1 (cùng nghiệm); pt3: $-x_1+x_2+x_3=1$.<br>Cộng, trừ pt1 và pt3: $x_2+x_3=0$, $x_1=-1$.$$(-1,\ -t,\ t)$$</div>`,
            say: "Trường hợp m bằng trừ một. Phương trình một: x một cộng x hai cộng x ba bằng trừ một. Phương trình hai: trừ x một trừ x hai trừ x ba bằng một, đúng là nhân trừ một của phương trình một, nên không thêm ràng buộc. Phương trình ba: trừ x một cộng x hai cộng x ba bằng một. Cộng phương trình một và ba: hai nhân x hai cộng x ba bằng không. Trừ chúng cho nhau: x một bằng trừ một. Nghiệm là trừ một, trừ t, t, vô số." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 2 ================= */
      { sec: "Ý c) — Cách 2 — định thức trước (≈ 3 phút)", title: "$\\det=m(m-1)(m+1)(m^2+1)$", scenes: [
        { title: "Định thức rồi xét trên ℝ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c), Cách 2</span>Sau $D_2-mD_1$, $D_3-mD_1$, tính $\det A$ bằng cách khai triển theo cột 1.</div>`,
            say: "Ý c, cách hai: định thức trước. Em hãy dừng video và thử. Thực hiện dòng hai trừ m lần dòng một, dòng ba trừ m lần dòng một, rồi khai triển theo cột một, định thức không đổi qua các phép biến đổi này.", wait: 60 },
          { html: R`$$\det A=\begin{vmatrix}1&-m&m^2\\0&0&m(1-m^2)\\0&1+m^2&-2m^3\end{vmatrix}=-m(1-m^2)(1+m^2)$$$$\det A=m(m-1)(m+1)(m^2+1)$$`,
            say: "Hai phép biến đổi dòng cộng bội không đổi định thức. Khai triển theo cột một chỉ còn phần tử một ở đầu, nhân với định thức con hai nhân hai. Định thức con bằng không nhân trừ hai m lập phương, trừ m nhân một trừ m bình phương nhân một cộng m bình phương, tức là trừ m nhân một trừ m bình phương, nhân một cộng m bình phương. Đổi dấu hai thừa số một trừ m bình phương thành m bình phương trừ một, ta được m nhân m trừ một, nhân m cộng một, nhân m bình phương cộng một." },
          { html: R`Trên $\mathbb R$: $m^2+1\gt0$ ⇒ $\det A=0$ ⇔ $m\in\{0,1,-1\}$.<br>Mọi $m$ khác: nghiệm duy nhất $\left(m,\ 1,\ \frac1m\right)$.<br>$m=0,\pm1$: thay vào hệ như Cách 1 ⇒ $m=0$ vô nghiệm; $m=1$: $(1,t,t)$; $m=-1$: $(-1,-t,t)$.`,
            say: "Trên tập số thực, m bình phương cộng một luôn dương nên không bao giờ bằng không. Do đó định thức bằng không chỉ khi m bằng không, một, hoặc trừ một. Đây là điểm cần chú ý: đề cho m thực, nên không xét m bằng i. Với các m khác, nghiệm duy nhất. Ba giá trị còn lại, thay vào hệ: m bằng không vô nghiệm, m bằng một cho một, t, t, m bằng trừ một cho trừ một, trừ t, t, giống hệt cách một." },
          { html: R`<div class="box ex"><span class="lbl">Thử tổng quát (20 giây)</span>Với $(m,\ 1,\ \frac1m)$:<br>pt1: $m-m\cdot1+m^2\cdot\frac1m=m$ ✔<br>pt2: $m\cdot m-m^2+m\cdot\frac1m=1$ ✔<br>pt3: $m\cdot m+1-m^3\cdot\frac1m=1$ ✔</div>`,
            say: "Thử nghiệm tổng quát, mất hai mươi giây. Phương trình một: m trừ m nhân một cộng m bình phương nhân một chia m, bằng m trừ m cộng m, bằng m, đúng. Phương trình hai: m nhân m trừ m bình phương cộng m nhân một chia m, bằng không cộng một, bằng một, đúng. Phương trình ba: m bình phương cộng một trừ m lập phương chia m, bằng m bình phương cộng một trừ m bình phương, bằng một, đúng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>a)</td><td>Cộng + trừ cặp</td><td>Ch. II §3.3</td><td>≈ 7 phút</td></tr><tr><td>a)</td><td>Định thức trước</td><td>Ch. V</td><td>≈ 3 phút</td></tr><tr><td>b)</td><td>Gauss</td><td>Ch. II §3.5</td><td>≈ 9 phút</td></tr><tr><td>b)</td><td>Định thức trước</td><td>Ch. V</td><td>≈ 3 phút</td></tr><tr><td>c)</td><td>Gauss</td><td>Ch. II §3.5</td><td>≈ 8 phút</td></tr><tr><td>c)</td><td>Định thức trước</td><td>Ch. V</td><td>≈ 3 phút</td></tr></table>`,
            say: "Bảng so sánh. Ý a: cộng rồi trừ từng cặp khoảng bảy phút, định thức trước khoảng ba phút. Ý b: Gauss khoảng chín phút, định thức trước khoảng ba phút. Ý c: Gauss khoảng tám phút, định thức trước khoảng ba phút. Em để ý, cách định thức trước luôn nhanh hơn rất nhiều, vì ngay từ đầu biết được các giá trị đặc biệt, không phải mò qua các bước khử." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Định thức trước</b> (Cách 2) để biết ngay các giá trị đặc biệt. Rồi Gauss (hoặc <b>mẹo cộng</b> ở a)) cho trường hợp tổng quát và thay số cho từng giá trị đặc biệt.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>① Hệ vuông có tham số ⇒ <b>định thức trước</b>.<br>② Hệ số đối xứng ⇒ cộng các phương trình.<br>③ $\det\neq0$ ⇒ nghiệm duy nhất; $\det=0$ ⇒ thay số, Gauss.</div>`,
            say: "Cho bài này. Em tính định thức trước, để biết ngay các giá trị đặc biệt. Sau đó dùng Gauss, hoặc mẹo cộng ở ý a, cho trường hợp tổng quát, và thay từng giá trị đặc biệt vào hệ. Quy tắc chung cho các bài tương tự. Một: hệ vuông có tham số thì tính định thức trước. Hai: hệ số đối xứng thì thử cộng các phương trình. Ba: định thức khác không thì nghiệm duy nhất, định thức bằng không thì thay số rồi khử Gauss." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại bằng $m=0$</span>a) $\left(-\frac12,\frac12,\frac12\right)$ thỏa cả ba ✔.<br>b) $(1,1,0)$: pt1 $1+1+0=2$ ✔; pt2 $1-1+0=0$ ✔; pt3 $2+0+0=2$ ✔.<br>c) $m=0$ vô nghiệm: pt2 là $0=1$.</div><div class="callout">Hệ số <b>đối xứng</b> (a) ⇒ nghĩ ngay đến cộng ba phương trình.</div>`,
            say: "Mẹo thử lại bằng giá trị m dễ nhất, m bằng không, mất mười giây. Ý a: nghiệm trừ một phần hai, một phần hai, một phần hai thỏa cả ba phương trình. Ý b: nghiệm là một, một, không. Phương trình một: một cộng một bằng hai, đúng bằng m cộng hai. Phương trình hai: một trừ một bằng không, đúng. Phương trình ba: hai nhân một bằng hai, đúng bằng m cộng hai. Ý c: m bằng không vô nghiệm vì phương trình hai là không bằng một. Hệ số đối xứng thì nghĩ ngay đến cộng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Chia cho biểu thức chứa $m$ khi chưa xét nó bằng 0.<br>② Chỉ tìm $\det=0$ rồi kết luận “vô nghiệm” — phải <b>thay số</b>: có thể vô số nghiệm.<br>③ Bỏ sót $m=1\pm\sqrt2$ ở b).<br>④ Ý c): nhầm xét $m^2+1=0$ — $m$ thực nên bỏ qua.</div>`,
            say: "Các bẫy hay gặp. Một: chia hai vế cho một biểu thức chứa m khi chưa xét nó bằng không. Hai: tìm được định thức bằng không rồi vội kết luận vô nghiệm, trong khi phải thay số, vì có thể là vô số nghiệm, như m bằng một ở ý a hay m bằng trừ hai ở ý b. Ba: bỏ sót hai giá trị m bằng một cộng hoặc trừ căn hai ở ý b. Bốn: ở ý c, m là số thực, nên thừa số m bình phương cộng một không cho giá trị đặc biệt nào." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 30", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ý a) — $\det=(m-1)^2(m+2)$</span>$m\neq1,-2$: $\left(-\frac{m+1}{m+2},\ \frac1{m+2},\ \frac{(m+1)^2}{m+2}\right)$.<br>$m=1$: vô số, $x_1+x_2+x_3=1$. $\ m=-2$: vô nghiệm.</div><div class="box sum"><span class="lbl">Ý b) — $\det=(m+2)(m^2-2m-1)$</span>$m\notin\{-2,1\pm\sqrt2\}$: $\left(\frac1D,\ \frac{m^2+3m+1}D,\ \frac{m(m+2)}D\right)$, $D=1+2m-m^2$.<br>$m=-2$: $(-t,t,0)$. $\ m=1\pm\sqrt2$: vô nghiệm.</div>`,
            say: "Tóm tắt đáp số Bài ba mươi. Ý a: định thức m trừ một bình phương nhân m cộng hai. Khi m khác một và khác trừ hai, nghiệm duy nhất như trên màn hình. M bằng một vô số nghiệm, m bằng trừ hai vô nghiệm. Ý b: định thức m cộng hai nhân m bình phương trừ hai m trừ một. Với D bằng một cộng hai m trừ m bình phương, nghiệm duy nhất là một trên D, rồi hai biểu thức sau. M bằng trừ hai vô số, m bằng một cộng hoặc trừ căn hai vô nghiệm." },
          { html: R`<div class="box sum"><span class="lbl">Ý c) — $\det=m(m-1)(m+1)(m^2+1)$</span>$m\notin\{0,\pm1\}$: $\left(m,\ 1,\ \frac1m\right)$. $\ m=0$: vô nghiệm. $\ m=1$: $(1,t,t)$. $\ m=-1$: $(-1,-t,t)$.</div><div class="callout">🎯 Đề thi: <b>định thức trước</b> ⇒ giá trị đặc biệt; <b>thay số + Gauss</b> cho từng giá trị; <b>không chia</b> cho biểu thức chứa $m$ khi chưa xét $=0$; thử lại bằng $m=0$.</div>`,
            say: "Ý c: định thức m nhân m trừ một, nhân m cộng một, nhân m bình phương cộng một. Khi m khác không và khác cộng trừ một, nghiệm duy nhất m, một, một chia m. M bằng không vô nghiệm, m bằng một cho một, t, t, m bằng trừ một cho trừ một, trừ t, t. Chiến lược thi: định thức trước để có giá trị đặc biệt, thay số rồi Gauss cho từng giá trị, không chia cho biểu thức chứa m khi chưa xét nó bằng không, và thử lại bằng m bằng không. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
