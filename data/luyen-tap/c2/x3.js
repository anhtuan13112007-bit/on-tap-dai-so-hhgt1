/* Video giải bài — Chương 2, x3: Bổ sung */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/x3"] = {
    id: "g-x3", title: "Bài luyện thêm — giải và biện luận hệ ba ẩn có một tham số", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài luyện thêm — hệ có tham số</h3><div class="box q"><span class="lbl">Đề bài</span>Giải và biện luận theo $m$:</div>$$\begin{cases}x+y-z=1\\2x+3y+mz=3\\x+my+3z=2\end{cases}$$`,
            say: "Chào em. Đây là bài luyện thêm cùng dạng với Bài ba mươi. Đề cho hệ ba phương trình, ba ẩn x, y, z. Phương trình một: x cộng y trừ z bằng một. Phương trình hai: hai x cộng ba y cộng m z bằng ba. Phương trình ba: x cộng m y cộng ba z bằng hai. Yêu cầu: giải và biện luận theo tham số m." },
          { html: R`<div class="chips"><span class="chip c1">Hệ <b>vuông</b> $3\times3$</span><span class="chip c2">$m$ nằm ở <b>hai</b> hệ số: $mz$ và $my$</span><span class="chip c3">Phải kết luận <b>mọi</b> $m$</span></div><div class="callout">Phương trình 1 có hệ số $x$ bằng $1$ ⇒ dùng làm <b>trụ</b>. Kết luận phải nêu: nghiệm duy nhất / vô nghiệm / vô số nghiệm.</div>`,
            say: "Thầy gạch chân. Một: hệ vuông ba phương trình ba ẩn. Hai: tham số m xuất hiện ở hai hệ số, m z ở phương trình hai và m y ở phương trình ba, vế phải không chứa m. Ba: giải và biện luận là xét mọi m. Và phương trình một có hệ số của x bằng một, rất tiện để làm trụ khi khử Gauss." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Biện luận hệ vuông theo tham số", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng — biện luận hệ vuông chứa tham số (như Bài 30)</span>Định thức trước ⇒ giá trị đặc biệt; $\det\neq0$ ⇒ duy nhất; $\det=0$ ⇒ thay số rồi Gauss.</div><div class="chips"><span class="chip c1">Cách 1: Khử Gauss — Ch. II §3.5–3.6</span><span class="chip c2">Cách 2: Định thức + Cramer — Ch. V §4.2</span></div>`,
            say: "Bài này thuộc dạng biện luận hệ vuông có tham số, giống Bài ba mươi. Có hai cách. Cách một: khử Gauss của chương hai, trụ cuối chứa m, tìm các giá trị làm trụ bằng không. Cách hai: tính định thức của ma trận hệ số trước, rồi Cramer, của chương năm. Cuối cùng em sẽ thấy cách nên chọn khi đi thi là kết hợp cả hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Số nghiệm theo hạng, Cramer, khai triển định thức", scenes: [
        { title: "Nhắc lại ba điều cần dùng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 — số nghiệm</span>Sau khử Gauss: dòng $(0\ 0\ 0\mid c)$ với $c\neq0$ ⇒ <b>vô nghiệm</b>. Có nghiệm với $r$ trụ ⇒ bậc tự do $n-r$; $r=n$ ⇒ duy nhất.</div><div class="box thm"><span class="lbl">Ch. V §4.2 — Cramer</span>$\det A\neq0$ ⇒ $x_i=\dfrac{\det A_i}{\det A}$, $A_i$: thay <b>cột $i$</b> bởi cột vế phải.</div>`,
            say: "Nhắc lại lý thuyết. Chương hai mục ba chấm sáu: sau khi khử Gauss, nếu xuất hiện dòng toàn số không ở vế trái mà vế phải khác không thì hệ vô nghiệm. Nếu có nghiệm, số tham số tự do bằng số ẩn trừ số trụ, và đủ ba trụ thì nghiệm duy nhất. Chương năm mục bốn chấm hai: định thức khác không thì Cramer cho nghiệm duy nhất, bằng định thức A i chia định thức A." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo dòng 1</span>$\det A=a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}$, $M_{1j}$ là định thức con.</div><div class="box warn"><span class="lbl">Chú ý</span>$\det A=0$ chưa cho biết vô nghiệm hay vô số: phải <b>thay số</b> rồi Gauss.</div>`,
            say: "Thêm một lý thuyết nữa, chương năm mục ba chấm hai: khai triển định thức theo dòng một, phần tử đầu nhân định thức con, trừ phần tử hai nhân định thức con, cộng phần tử ba nhân định thức con. Và nhớ lại lưu ý quan trọng: định thức bằng không chưa cho em biết vô nghiệm hay vô số nghiệm, em phải thay số vào rồi khử Gauss." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — khử Gauss (≈ 7 phút)", title: "Trụ cuối là $-(m+3)(m-2)$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Khử Gauss với phương trình 1 làm trụ; tìm các giá trị $m$ làm trụ cuối bằng 0.</div>`,
            say: "Cách một: khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng, dùng dòng một làm trụ để khử x ở hai dòng dưới, rồi khử y ở dòng ba, và xem hệ số cuối là biểu thức nào theo m.", wait: 90 },
          { html: R`$$\left(\begin{array}{ccc|c}1&1&-1&1\\2&3&m&3\\1&m&3&2\end{array}\right)$$`,
            say: "Lập ma trận mở rộng: dòng một là một, một, trừ một, vế phải một. Dòng hai là hai, ba, m, vế phải ba. Dòng ba là một, m, ba, vế phải hai. Trụ thứ nhất là số một ở góc trên bên trái, rất đẹp, ta khử cột một bằng nó." },
          { html: R`$D_2\to D_2-2D_1$: $\ (0,\ 1,\ m+2\mid 1)$.<br>$D_3\to D_3-D_1$: $\ (0,\ m-1,\ 4\mid 1)$.`,
            say: "Dòng hai trừ hai lần dòng một. Hệ số x: hai trừ hai bằng không. Hệ số y: ba trừ hai bằng một. Hệ số z: m trừ hai nhân trừ một, bằng m cộng hai. Vế phải: ba trừ hai bằng một. Dòng ba trừ dòng một: hệ số x bằng không, hệ số y là m trừ một, hệ số z là ba trừ trừ một, bằng bốn, vế phải hai trừ một bằng một." },
          { html: R`Trụ thứ hai là $1$ ở dòng 2. $D_3\to D_3-(m-1)D_2$, hệ số của $z$:$$4-(m-1)(m+2)=4-(m^2+m-2)=6-m-m^2$$`,
            say: "Bây giờ khử y ở dòng ba, dùng dòng hai làm trụ, dòng ba trừ m trừ một lần dòng hai. Hệ số y về không. Hệ số z: bốn trừ m trừ một nhân m cộng hai. Khai triển m trừ một nhân m cộng hai, bằng m bình phương cộng m trừ hai. Nên hệ số z bằng bốn trừ m bình phương trừ m cộng hai, bằng sáu trừ m trừ m bình phương." },
          { html: R`$6-m-m^2=-(m^2+m-6)=-(m+3)(m-2)$.<br>Vế phải: $1-(m-1)\cdot1=2-m=-(m-2)$.$$-(m+3)(m-2)\,z=-(m-2)$$`,
            say: "Phân tích thành nhân tử. Sáu trừ m trừ m bình phương bằng trừ m bình phương cộng m trừ sáu, và m bình phương cộng m trừ sáu bằng m cộng ba nhân m trừ hai. Kiểm: m cộng ba nhân m trừ hai, bằng m bình phương cộng m trừ sáu, đúng. Vế phải: một trừ m trừ một nhân một, bằng hai trừ m, tức là trừ một nhân m trừ hai. Phương trình cuối là: trừ một, nhân m cộng ba, nhân m trừ hai, nhân z, bằng trừ một nhân m trừ hai." },
          { html: R`<div class="box sum"><span class="lbl">$m\neq2$ và $m\neq-3$</span>Chia hai vế cho $-(m-2)$: $\ (m+3)z=1$ ⇒ $z=\dfrac1{m+3}$.<br>$y=1-(m+2)z=\dfrac{(m+3)-(m+2)}{m+3}=\dfrac1{m+3}$.<br>$x=1-y+z=1$.</div>`,
            say: "Trường hợp m khác hai và m khác trừ ba, được chia hai vế cho trừ một nhân m trừ hai. Còn m cộng ba nhân z bằng một, nên z bằng một chia m cộng ba. Thế ngược lên dòng hai: y bằng một trừ m cộng hai nhân z, bằng m cộng ba trừ m cộng hai, trên m cộng ba, bằng một chia m cộng ba. Thế lên dòng một: x bằng một trừ y cộng z, bằng một trừ một chia m cộng ba, cộng một chia m cộng ba, bằng một. Nghiệm duy nhất." },
          { html: R`<div class="box warn"><span class="lbl">$m=2$</span>Phương trình cuối: $0\cdot z=0$ ⇒ đúng với mọi $z$. $\ y+4z=1$ ⇒ $y=1-4z$; $x=1-y+z=5z$.$$(x,y,z)=(5t,\ 1-4t,\ t)$$Vô số nghiệm, một tham số.</div>`,
            say: "Trường hợp m bằng hai. Phương trình cuối là không nhân z bằng không, luôn đúng, nên z tự do, đặt z bằng t. Dòng hai: y cộng m cộng hai nhân z bằng một, với m bằng hai là y cộng bốn z bằng một, nên y bằng một trừ bốn t. Dòng một: x bằng một trừ y cộng z, bằng một trừ một trừ bốn t cộng t, bằng năm t. Vô số nghiệm, một tham số." },
          { html: R`<div class="box warn"><span class="lbl">$m=-3$</span>Phương trình cuối: $0\cdot z=-(m-2)=5$ ⇒ $0=5$, vô lý ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Trường hợp m bằng trừ ba. Hệ số của z bằng không, còn vế phải là trừ một nhân m trừ hai, với m bằng trừ ba là trừ một nhân trừ năm, bằng năm. Phương trình cuối thành không nhân z bằng năm, nghĩa là không bằng năm, vô lý. Hệ vô nghiệm. Em thấy hai giá trị m bằng hai và m bằng trừ ba cùng làm hệ số bằng không, nhưng kết luận khác nhau, vì vế phải trừ m trừ hai bằng không chỉ khi m bằng hai." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — định thức + Cramer (≈ 7 phút)", title: "$\\det A=-(m-2)(m+3)$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $\det A$; rồi $\det A_x,\ \det A_y,\ \det A_z$ và chia.</div>`,
            say: "Cách hai: định thức và Cramer. Em hãy dừng video và thử. Tính định thức của ma trận hệ số, phân tích thành nhân tử để biết ngay giá trị đặc biệt của m. Sau đó thay từng cột bằng cột vế phải để tính nghiệm.", wait: 90 },
          { html: R`$\det A=\begin{vmatrix}1&1&-1\\2&3&m\\1&m&3\end{vmatrix}=1\begin{vmatrix}3&m\\m&3\end{vmatrix}-1\begin{vmatrix}2&m\\1&3\end{vmatrix}-1\begin{vmatrix}2&3\\1&m\end{vmatrix}$<br>$=(9-m^2)-(6-m)-(2m-3)$`,
            say: "Khai triển theo dòng một, dấu cộng, trừ, cộng, và phần tử thứ ba là trừ một. Định thức con thứ nhất: ba nhân ba trừ m nhân m, bằng chín trừ m bình phương. Thứ hai: hai nhân ba trừ m nhân một, bằng sáu trừ m. Thứ ba: hai nhân m trừ ba nhân một, bằng hai m trừ ba. Tổng là chín trừ m bình phương, trừ sáu trừ m, trừ hai m trừ ba." },
          { html: R`$\det A=9-m^2-6+m-2m+3=6-m-m^2$$$\det A=-(m-2)(m+3)$$`,
            say: "Rút gọn. Chín trừ sáu cộng ba bằng sáu. Cộng m trừ hai m bằng trừ m. Còn trừ m bình phương. Vậy định thức bằng sáu trừ m trừ m bình phương, và như ở cách một, phân tích được thành trừ một, nhân m trừ hai, nhân m cộng ba. Định thức bằng không khi và chỉ khi m bằng hai hoặc m bằng trừ ba. Hai giá trị đặc biệt có ngay, không cần khử." },
          { html: R`$A_x$: thay cột 1 bởi $(1,3,2)$:$$\det A_x=(9-m^2)-(9-2m)-(3m-6)=6-m-m^2$$$x=\dfrac{\det A_x}{\det A}=1$$`,
            say: "Nghiệm x: thay cột một bằng cột vế phải một, ba, hai. Khai triển theo dòng một: định thức con thứ nhất ba nhân ba trừ m nhân m, bằng chín trừ m bình phương. Thứ hai: ba nhân ba trừ m nhân hai, bằng chín trừ hai m. Thứ ba: ba m trừ sáu, với dấu trừ phía trước. Tổng là sáu trừ m trừ m bình phương, đúng bằng định thức A. Vậy x bằng một." },
          { html: R`$\det A_y=\begin{vmatrix}1&1&-1\\2&3&m\\1&2&3\end{vmatrix}=(9-2m)-(6-m)-(4-3)=2-m$<br>$\det A_z=\begin{vmatrix}1&1&1\\2&3&3\\1&m&2\end{vmatrix}=(6-3m)-(4-3)+(2m-3)=2-m$`,
            say: "Nghiệm y: thay cột hai bằng một, ba, hai. Khai triển dòng một: chín trừ hai m, trừ sáu trừ m, trừ bốn trừ ba, bằng hai trừ m. Nghiệm z: thay cột ba bằng một, ba, hai. Khai triển dòng một: sáu trừ ba m, trừ bốn trừ ba, cộng hai m trừ ba, cũng bằng hai trừ m. Cả hai đều có nhân tử hai trừ m, đó là nhân tử chung với định thức." },
          { html: R`$m\neq2,-3$:$$y=z=\frac{2-m}{-(m-2)(m+3)}=\frac1{m+3},\qquad x=1$$Nghiệm duy nhất $\left(1,\ \frac1{m+3},\ \frac1{m+3}\right)$.`,
            say: "Chia cho định thức A. Tử số hai trừ m bằng trừ một nhân m trừ hai. Mẫu số là trừ một nhân m trừ hai nhân m cộng ba. Triệt tiêu trừ một nhân m trừ hai, còn một chia m cộng ba. Vậy y và z đều bằng một chia m cộng ba, x bằng một. Nghiệm duy nhất khi m khác hai và khác trừ ba, trùng với cách một." },
          { html: R`<div class="box warn"><span class="lbl">$m=2$</span>$D_2-2D_1$: $(0,1,4\mid1)$; $D_3-D_1$: $(0,1,4\mid1)$ — hai dòng <b>trùng</b> ⇒ vô số nghiệm: $(5t,\ 1-4t,\ t)$.</div><div class="box warn"><span class="lbl">$m=-3$</span>$D_2-2D_1$: $(0,1,-1\mid1)$; $D_3-D_1$: $(0,-4,4\mid1)$; $D_3+4D_2$: $(0,0,0\mid5)$ ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Hai giá trị đặc biệt, thay số rồi khử Gauss. Với m bằng hai: dòng hai trừ hai dòng một ra không, một, bốn, một. Dòng ba trừ dòng một cũng ra không, một, bốn, một. Hai dòng trùng nhau, chỉ còn hai phương trình độc lập, một tham số tự do: nghiệm là năm t, một trừ bốn t, t. Với m bằng trừ ba: hai dòng mới là không, một, trừ một, một và không, trừ bốn, bốn, một. Cộng bốn lần dòng một vào dòng hai: không, không, không, năm. Vô lý, vô nghiệm." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào dùng</b></td></tr><tr><td>1. Gauss</td><td>Ch. II §3.5–3.6</td><td>≈ 7 phút</td><td>Một mạch ra cả nghiệm lẫn giá trị đặc biệt</td></tr><tr><td>2. Det + Cramer</td><td>Ch. V §4.2</td><td>≈ 7 phút</td><td>Cần $\det$ rõ ràng, hệ nhỏ</td></tr></table>`,
            say: "Bảng so sánh. Khử Gauss khoảng bảy phút, định thức cộng Cramer cũng khoảng bảy phút, vì Cramer phải tính thêm ba định thức nữa. Khử Gauss cho cả nghiệm lẫn giá trị đặc biệt trong một mạch. Cramer cho giá trị đặc biệt rất nhanh, nhưng phần nghiệm tổng quát tốn thêm công và vẫn phải khử Gauss cho các giá trị đặc biệt." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Định thức trước</b> (khoảng 1 phút) để biết hai giá trị đặc biệt $m=2$, $m=-3$; rồi <b>Gauss</b> (Cách 1) để trình bày gọn, không chia nhầm.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Hệ vuông có tham số ⇒ <b>định thức trước</b> ⇒ Gauss cho trường hợp tổng quát, thay số cho từng giá trị đặc biệt.</div>`,
            say: "Cho bài này. Em tính định thức trước, mất khoảng một phút, để biết hai giá trị đặc biệt là m bằng hai và m bằng trừ ba. Rồi trình bày bằng khử Gauss, gọn gàng, và không chia nhầm cho biểu thức chứa m. Quy tắc chung cho các bài tương tự: hệ vuông có tham số thì định thức trước, Gauss cho trường hợp tổng quát, thay số cho từng giá trị đặc biệt." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại bằng $m=0$</span>$\left(1,\frac13,\frac13\right)$:<br>pt1: $1+\frac13-\frac13=1$ ✔<br>pt2: $2+1+0=3$ ✔<br>pt3: $1+0+1=2$ ✔</div><div class="callout">Ra $x=1$ <b>với mọi $m$</b> — dấu hiệu tốt để kiểm tra: thay $x=1$, $y=z$ vào pt1 luôn đúng.</div>`,
            say: "Mẹo thử lại bằng m bằng không, mất mười giây. Nghiệm là một, một phần ba, một phần ba. Phương trình một: một cộng một phần ba trừ một phần ba, bằng một, đúng. Phương trình hai: hai cộng một cộng không, bằng ba, đúng. Phương trình ba: một cộng không cộng một, bằng hai, đúng. Thêm một dấu hiệu: x bằng một với mọi m, và y bằng z, nên phương trình một luôn thỏa." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Cả hai giá trị $m=2$ và $m=-3$ cùng làm $\det=0$ nhưng kết luận <b>khác nhau</b>: $m=2$ cho $0=0$ (vô số), $m=-3$ cho $0=5$ (vô nghiệm).<br>② Chia hai vế cho $m-2$ hay $m+3$ khi chưa xét $=0$.<br>③ Tính sai $(m-1)(m+2)=m^2+m-2$.</div>`,
            say: "Các bẫy hay gặp. Một: hai giá trị m bằng hai và m bằng trừ ba cùng làm định thức bằng không, nhưng kết luận khác nhau. M bằng hai cho không bằng không, vô số nghiệm. M bằng trừ ba cho không bằng năm, vô nghiệm. Hai: chia hai vế cho m trừ hai hoặc m cộng ba mà chưa xét chúng bằng không. Ba: khai triển sai m trừ một nhân m cộng hai, đúng là m bình phương cộng m trừ hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài luyện thêm", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Giá trị $m$</b></td><td><b>Kết luận</b></td></tr><tr><td>$m\neq2,\ m\neq-3$</td><td>$\left(1,\ \dfrac1{m+3},\ \dfrac1{m+3}\right)$</td></tr><tr><td>$m=2$</td><td>vô số: $(5t,\ 1-4t,\ t)$</td></tr><tr><td>$m=-3$</td><td>vô nghiệm</td></tr></table><div class="callout">$\det A=-(m-2)(m+3)$.</div>`,
            say: "Tóm tắt đáp số. Định thức bằng trừ một nhân m trừ hai, nhân m cộng ba. Khi m khác hai và khác trừ ba, nghiệm duy nhất là một, một chia m cộng ba, một chia m cộng ba. Khi m bằng hai, vô số nghiệm: năm t, một trừ bốn t, t. Khi m bằng trừ ba, vô nghiệm." },
          { html: R`<div class="callout">🎯 Đề thi: <b>định thức trước</b> ⇒ giá trị đặc biệt; Gauss cho trường hợp chung; thay số cho từng giá trị đặc biệt; <b>không chia</b> cho biểu thức chứa $m$ khi chưa xét $=0$; thử lại bằng $m=0$.</div>`,
            say: "Chiến lược thi cho dạng này. Tính định thức trước để biết ngay giá trị đặc biệt. Khử Gauss cho trường hợp tổng quát. Thay số vào hệ cho từng giá trị đặc biệt, và kết luận rõ vô nghiệm hay vô số nghiệm. Không chia cho biểu thức chứa m khi chưa xét nó bằng không. Cuối cùng thử lại bằng m bằng không. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
