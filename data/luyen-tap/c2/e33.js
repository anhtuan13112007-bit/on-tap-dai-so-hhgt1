/* Video giải bài — Chương 2, e33: Bài 33 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e33"] = {
    id: "g-e33", title: "Bài 33 — tìm đa thức bậc ba từ giá trị và đạo hàm tại hai điểm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 33 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Xác định đa thức $p(x)=ax^3+bx^2+cx+d$, thỏa:<br>a) $p(0)=2$, $p'(0)=3$, $p(1)=8$, $p'(1)=10$.<br>b) $p(1)=3$, $p'(1)=4$, $p(2)=15$, $p'(2)=22$.</div>`,
            say: "Chào em. Đây là video giải Bài ba mươi ba của giáo trình, chương hai. Đề yêu cầu xác định đa thức bậc ba p của x bằng a x mũ ba, cộng b x bình phương, cộng c x, cộng d, tức là tìm bốn hệ số a, b, c, d. Câu a cho giá trị và đạo hàm tại không và tại một: p của không bằng hai, p phẩy của không bằng ba, p của một bằng tám, p phẩy của một bằng mười. Câu b cho giá trị và đạo hàm tại một và tại hai: p của một bằng ba, p phẩy của một bằng bốn, p của hai bằng mười lăm, p phẩy của hai bằng hai mươi hai." },
          { html: R`<div class="chips"><span class="chip c1">Ẩn: bốn hệ số $a,b,c,d$</span><span class="chip c2">Bốn điều kiện = bốn phương trình</span><span class="chip c3">a) điểm $0$ và $1$ — b) điểm $1$ và $2$</span></div><div class="callout">Điều kiện tại $x=0$ (câu a) cho <b>ngay</b> hai hệ số; câu b thì không có điểm $0$.</div>`,
            say: "Thầy gạch chân. Một: ẩn là bốn hệ số a, b, c, d, nên cần bốn phương trình, và đề cho đúng bốn điều kiện mỗi câu. Hai: có cả giá trị lẫn đạo hàm, nên em phải đạo hàm đa thức. Ba, quan trọng: ở câu a có điểm x bằng không, ở câu b thì không. Điểm không đặc biệt vì tại đó p của không bằng d, p phẩy của không bằng c, cho ngay hai hệ số. Câu b khó hơn một chút, và ta sẽ có một cách đổi biến rất hay." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 và các cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — xác định đa thức từ điều kiện</span>Mỗi điều kiện về $p(x_0)$ hay $p'(x_0)$ là <b>một phương trình bậc nhất theo $a,b,c,d$</b> ⇒ hệ tuyến tính.</div><div class="chips"><span class="chip c1">a) Cách 1: $p(0),p'(0)$ cho ngay $d,c$ — Ch. II §3.5</span><span class="chip c2">a) Cách 2: Cramer — Ch. V §4.2</span></div><div class="chips"><span class="chip c3">b) Cách 1: hệ 4 ẩn, khử — Ch. II §3.5</span><span class="chip c4">b) Cách 2: đổi biến $t=x-1$ (Taylor) — ngoài giáo trình</span></div>`,
            say: "Bài này thuộc dạng mười bốn: xác định hằng số hay đa thức từ các điều kiện. Mỗi điều kiện về giá trị hoặc đạo hàm tại một điểm cho một phương trình bậc nhất theo các hệ số, nên cả bài quy về hệ tuyến tính. Câu a có hai cách: cách một, tận dụng điểm không để có ngay hai hệ số, rồi giải hệ hai ẩn; cách hai, Cramer cho hệ hai ẩn đó. Câu b cũng có hai cách: cách một, lập hệ bốn ẩn rồi khử; cách hai, đổi biến t bằng x trừ một, kiến thức giải tích ngoài giáo trình, để chỉ còn hệ hai ẩn." },
          { html: R`<div class="step"><b class="n">1</b><span>Đạo hàm $p'(x)=3ax^2+2bx+c$</span></div><div class="step"><b class="n">2</b><span>Thay từng điều kiện ⇒ 4 phương trình</span></div><div class="step"><b class="n">3</b><span>Khử, giải ra $a,b,c,d$</span></div><div class="step"><b class="n">4</b><span>Thử lại bằng $p,p'$ tại các điểm</span></div>`,
            say: "Bản đồ bốn bước cho cả bài. Bước một: đạo hàm đa thức, p phẩy của x bằng ba a x bình phương, cộng hai b x, cộng c. Bước hai: thay từng điều kiện vào để có bốn phương trình. Bước ba: khử Gauss để giải ra a, b, c, d. Bước bốn: thử lại. Em cần cẩn thận nhất ở bước hai, vì rất dễ tính sai lũy thừa như hai mũ ba bằng tám." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho các cách", scenes: [
        { title: "Đạo hàm đa thức (kiến thức lớp 11–12)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Lớp 11–12 — đạo hàm của lũy thừa</span>$$(x^n)'=n\,x^{n-1},\qquad(c)'=0$$ $(u+v)'=u'+v'$, $\ (c\,u)'=c\,u'$.</div>`,
            say: "Lý thuyết thứ nhất, kiến thức lớp mười một và mười hai. Đạo hàm của x mũ n bằng n nhân x mũ n trừ một. Đạo hàm của hằng số bằng không. Đạo hàm của tổng bằng tổng các đạo hàm, và hằng số đưa ra ngoài được. Đây là tất cả những gì cần để đạo hàm một đa thức." },
          { html: R`$p=ax^3+bx^2+cx+d$:$$p'(x)=3ax^2+2bx+c$$<div class="callout">$d$ là hằng số nên biến mất; $cx$ cho $c$; $bx^2$ cho $2bx$; $ax^3$ cho $3ax^2$.</div>`,
            say: "Áp dụng cho đa thức của đề. Số hạng a x mũ ba có đạo hàm là ba a x bình phương. Số hạng b x bình phương cho hai b x. Số hạng c x cho c. Hằng số d có đạo hàm bằng không. Vậy p phẩy của x bằng ba a x bình phương, cộng hai b x, cộng c." },
          { html: R`<div class="box sum"><span class="lbl">Tại $x=0$</span>$p(0)=d$, $\quad p'(0)=c$.</div><div class="callout">Bỏ $x=0$ vào thì mọi số hạng chứa $x$ đều mất: chỉ còn <b>hệ số tự do</b> và <b>hệ số của $x$</b>.</div>`,
            say: "Lý thuyết thứ ba, chìa khóa của câu a. Thay x bằng không vào p, mọi số hạng chứa x đều bằng không, chỉ còn d. Thay x bằng không vào p phẩy, chỉ còn c. Nghĩa là p của không bằng d, và p phẩy của không bằng c. Hai điều kiện ở điểm không cho ta ngay hai hệ số, không cần giải hệ." }
        ]},
        { title: "Hệ tuyến tính, Cramer, đổi biến Taylor", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §3.1, §3.5 — hệ tuyến tính, khử Gauss</span>Mỗi điều kiện có dạng $\alpha a+\beta b+\gamma c+\delta d=\text{số}$ ⇒ hệ 4 phương trình 4 ẩn. Khử dần ẩn bằng $D_i\leftarrow D_i+\lambda D_j$, rồi thế ngược.</div>`,
            say: "Lý thuyết về hệ. Chương hai mục ba chấm một và ba chấm năm. Mỗi điều kiện của bài có dạng một số nhân a, cộng một số nhân b, cộng một số nhân c, cộng một số nhân d, bằng một số. Ẩn chỉ xuất hiện bậc nhất, nên đó là phương trình tuyến tính. Bốn điều kiện cho hệ bốn phương trình bốn ẩn. Ta khử dần ẩn bằng cách cộng vào một phương trình một bội của phương trình khác, rồi thế ngược." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Cramer</span>Hệ vuông, $\det A\neq0$ ⇒ $x_i=\dfrac{\det A_i}{\det A}$ ($A_i$: thay <b>cột $i$</b> bởi cột vế phải).</div>`,
            say: "Chương năm mục bốn chấm hai: công thức Cramer. Với hệ vuông mà định thức ma trận hệ số khác không, nghiệm x i bằng định thức A i chia định thức A, trong đó A i là ma trận A với cột thứ i thay bằng cột vế phải. Công thức này gọn với hệ hai ẩn, nhưng bốn ẩn thì phải tính các định thức cấp bốn, rất dài." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình (giải tích) — khai triển theo $t=x-x_0$</span>Đa thức bậc 3 viết được $p=\alpha_0+\alpha_1t+\alpha_2t^2+\alpha_3t^3$, $t=x-x_0$. Khi đó $\alpha_0=p(x_0)$, $\alpha_1=p'(x_0)$.</div>`,
            say: "Lý thuyết cho cách hai của câu b, nằm ngoài giáo trình, là kiến thức giải tích. Thay vì viết đa thức theo x, ta viết theo t bằng x trừ x không, với x không là một điểm cho trước. Đa thức bậc ba theo x vẫn là đa thức bậc ba theo t, nên có dạng anpha không, cộng anpha một t, cộng anpha hai t bình phương, cộng anpha ba t mũ ba. Điều đẹp là anpha không bằng p của x không, và anpha một bằng p phẩy của x không." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao</span>$t=0\iff x=x_0$ ⇒ $\alpha_0=p(x_0)$. Mặt khác $\dfrac{dt}{dx}=1$ ⇒ $p'(x)=\dfrac{dq}{dt}$ ⇒ $p'(x_0)=\alpha_1+2\alpha_2t+3\alpha_3t^2\big|_{t=0}=\alpha_1$.</div>`,
            say: "Vì sao như vậy? Khi t bằng không thì x bằng x không, nên thay t bằng không vào biểu thức, mọi số hạng chứa t biến mất, chỉ còn anpha không, và đó chính là p của x không. Với đạo hàm, vì t bằng x trừ x không nên đạo hàm của t theo x bằng một, do đó đạo hàm theo x cũng bằng đạo hàm theo t. Đạo hàm theo t là anpha một, cộng hai anpha hai t, cộng ba anpha ba t bình phương; tại t bằng không còn anpha một. Cũng như điểm không, điểm x không cho ngay hai hệ số." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: điểm 0 cho ngay d, c (≈ 3 phút)", title: "Còn hệ hai ẩn a, b", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 1</span>$p(0)=2$, $p'(0)=3$, $p(1)=8$, $p'(1)=10$. Tìm ngay $d,c$ từ điều kiện tại $0$, rồi lập hệ hai ẩn $a,b$.</div>`,
            say: "Câu a, cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: từ hai điều kiện tại không, em có ngay d và c. Sau đó thế vào hai điều kiện tại một để còn hệ hai ẩn a, b, rồi giải. Chỉ mất khoảng ba phút.", wait: 60 },
          { html: R`$p(0)=a\cdot0+b\cdot0+c\cdot0+d=d$. Điều kiện $p(0)=2$:$$d=2$$`,
            say: "Điều kiện thứ nhất. Thay x bằng không vào p, các số hạng a x mũ ba, b x bình phương, c x đều bằng không, chỉ còn d. Đề cho p của không bằng hai, vậy d bằng hai." },
          { html: R`$p'(x)=3ax^2+2bx+c$ ⇒ $p'(0)=c$. Điều kiện $p'(0)=3$:$$c=3$$`,
            say: "Điều kiện thứ hai. Đạo hàm p phẩy của x bằng ba a x bình phương, cộng hai b x, cộng c. Thay x bằng không, hai số hạng đầu biến mất, còn c. Đề cho p phẩy của không bằng ba, vậy c bằng ba. Đến đây ta đã biết hai hệ số d bằng hai, c bằng ba." },
          { html: R`$p(1)=a+b+c+d$. Thế $c=3$, $d=2$:$$a+b+3+2=8$$`,
            say: "Điều kiện thứ ba. Thay x bằng một vào p: một mũ bất kỳ cũng bằng một, nên p của một bằng a cộng b cộng c cộng d. Thế c bằng ba, d bằng hai, ta có a cộng b cộng ba cộng hai, bằng tám." },
          { html: R`$$a+b=8-3-2=3\qquad(1)$$`,
            say: "Chuyển ba và hai sang vế phải: a cộng b bằng tám trừ ba trừ hai, bằng ba. Đó là phương trình một: a cộng b bằng ba. Em nhớ phép chuyển vế đổi dấu, số hạng sang vế bên kia thì đổi dấu." },
          { html: R`$p'(1)=3a+2b+c$. Thế $c=3$:$$3a+2b+3=10$$$$3a+2b=7\qquad(2)$$`,
            say: "Điều kiện thứ tư. Thay x bằng một vào p phẩy: ba a nhân một bình phương là ba a, hai b nhân một là hai b, cộng c. Vậy p phẩy của một bằng ba a cộng hai b cộng c. Thế c bằng ba: ba a cộng hai b cộng ba bằng mười, suy ra ba a cộng hai b bằng bảy. Đó là phương trình hai." },
          { html: R`$$\begin{cases}a+b=3&(1)\\3a+2b=7&(2)\end{cases}$$ $(2)-2\times(1)$: $\ 3a-2a+2b-2b=7-6$`,
            say: "Ta có hệ hai ẩn: a cộng b bằng ba, và ba a cộng hai b bằng bảy. Muốn khử b, lấy phương trình hai trừ hai lần phương trình một. Vế trái: ba a trừ hai a bằng a, hai b trừ hai b bằng không. Vế phải: bảy trừ hai nhân ba, tức bảy trừ sáu." },
          { html: R`$$a=1,\qquad b=3-a=3-1=2$$`,
            say: "Vậy a bằng một. Thế ngược lên phương trình một: b bằng ba trừ a, bằng ba trừ một, bằng hai. Ta đã có đủ bốn hệ số: a bằng một, b bằng hai, c bằng ba, d bằng hai." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại</span>$p(1)=1+2+3+2=8$ ✔<br>$p'(1)=3\cdot1+2\cdot2+3=10$ ✔</div>$$p(x)=x^3+2x^2+3x+2$$`,
            say: "Thử lại với hai điều kiện tại một. p của một bằng một cộng hai cộng ba cộng hai, bằng tám, đúng. p phẩy của một bằng ba nhân một cộng hai nhân hai cộng ba, bằng ba cộng bốn cộng ba, bằng mười, đúng. Đáp số câu a: p của x bằng x mũ ba, cộng hai x bình phương, cộng ba x, cộng hai." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: Cramer cho hệ hai ẩn (≈ 2 phút)", title: "Từ hệ a + b = 3, 3a + 2b = 7", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 2</span>Từ hệ $a+b=3$, $3a+2b=7$, tính $\det A,\det A_1,\det A_2$ rồi $a=\det A_1/\det A$, $b=\det A_2/\det A$.</div>`,
            say: "Câu a, cách hai: Cramer. Em hãy dừng video và thử làm theo cách này trước. Dùng hệ hai ẩn a, b đã có sau khi biết c và d, tính ba định thức cấp hai và chia. Cẩn thận: lần này định thức của ma trận hệ số bằng trừ một, âm, em đừng để sai dấu.", wait: 60 },
          { html: R`$A=\begin{pmatrix}1&1\\3&2\end{pmatrix}$, $b=\binom37$.$$\det A=1\cdot2-1\cdot3=-1\neq0$$`,
            say: "Ma trận hệ số có dòng một là một, một; dòng hai là ba, hai. Định thức bằng một nhân hai trừ một nhân ba, bằng hai trừ ba, bằng trừ một. Khác không nên dùng được Cramer." },
          { html: R`Thay cột 1 bởi $b$:$$\det A_1=\begin{vmatrix}3&1\\7&2\end{vmatrix}=3\cdot2-1\cdot7=-1$$`,
            say: "Định thức A một: thay cột một bằng cột vế phải ba, bảy. Dòng một là ba, một; dòng hai là bảy, hai. Định thức bằng ba nhân hai trừ một nhân bảy, bằng sáu trừ bảy, bằng trừ một." },
          { html: R`Thay cột 2 bởi $b$:$$\det A_2=\begin{vmatrix}1&3\\3&7\end{vmatrix}=1\cdot7-3\cdot3=-2$$`,
            say: "Định thức A hai: thay cột hai bằng cột vế phải. Dòng một là một, ba; dòng hai là ba, bảy. Định thức bằng một nhân bảy trừ ba nhân ba, bằng bảy trừ chín, bằng trừ hai." },
          { html: R`$$a=\frac{-1}{-1}=1,\qquad b=\frac{-2}{-1}=2$$<div class="callout">Trùng cách 1: $p=x^3+2x^2+3x+2$.</div>`,
            say: "Chia cho định thức A bằng trừ một: a bằng trừ một chia trừ một, bằng một; b bằng trừ hai chia trừ một, bằng hai. Trùng với cách một. Thời gian hai cách gần như nhau vì hệ chỉ có hai ẩn, nhưng em phải nhớ bước đầu tiên của cả hai cách vẫn là lấy d và c từ điểm không." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: hệ bốn ẩn (≈ 6 phút)", title: "Lập 4 phương trình và khử", scenes: [
        { title: "Lập hệ từ p và p′ tại 1 và 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 1</span>$p(1)=3$, $p'(1)=4$, $p(2)=15$, $p'(2)=22$. Lập hệ bốn phương trình bốn ẩn $a,b,c,d$ rồi khử.</div>`,
            say: "Câu b, cách một. Em hãy dừng video và thử làm theo cách này trước. Lập bốn phương trình từ bốn điều kiện, rồi khử Gauss tìm a, b, c, d. Ở đây không có điểm không nên không có hệ số nào cho sẵn. Cẩn thận lũy thừa của hai: hai mũ ba bằng tám, hai bình phương bằng bốn.", wait: 90 },
          { html: R`$p(1)=a+b+c+d$. Điều kiện $p(1)=3$:$$a+b+c+d=3\qquad(1)$$`,
            say: "Phương trình thứ nhất, từ p của một. Thay x bằng một: a cộng b cộng c cộng d. Đề cho bằng ba. Phương trình một: a cộng b cộng c cộng d bằng ba. Một mũ bao nhiêu cũng bằng một nên phương trình này rất đơn giản." },
          { html: R`$p'(1)=3a\cdot1^2+2b\cdot1+c$. Điều kiện $p'(1)=4$:$$3a+2b+c=4\qquad(2)$$`,
            say: "Phương trình thứ hai, từ p phẩy của một. Thay x bằng một vào ba a x bình phương cộng hai b x cộng c: ba a, hai b, c. Đề cho bằng bốn. Phương trình hai: ba a cộng hai b cộng c bằng bốn." },
          { html: R`$p(2)=a\cdot2^3+b\cdot2^2+c\cdot2+d$. Điều kiện $p(2)=15$:$$8a+4b+2c+d=15\qquad(3)$$`,
            say: "Phương trình thứ ba, từ p của hai. Thay x bằng hai: hai mũ ba bằng tám nên tám a; hai bình phương bằng bốn nên bốn b; hai nhân c là hai c; cộng d. Đề cho mười lăm. Phương trình ba: tám a cộng bốn b cộng hai c cộng d bằng mười lăm." },
          { html: R`$p'(2)=3a\cdot2^2+2b\cdot2+c$. Điều kiện $p'(2)=22$:$$12a+4b+c=22\qquad(4)$$`,
            say: "Phương trình thứ tư, từ p phẩy của hai. Ba a nhân hai bình phương là ba a nhân bốn, bằng mười hai a. Hai b nhân hai là bốn b. Cộng c. Đề cho hai mươi hai. Phương trình bốn: mười hai a cộng bốn b cộng c bằng hai mươi hai." },
          { html: R`$$\begin{cases}a+b+c+d=3&(1)\\3a+2b+c=4&(2)\\8a+4b+2c+d=15&(3)\\12a+4b+c=22&(4)\end{cases}$$`,
            say: "Ghép bốn phương trình lại. Em để ý: phương trình hai và bốn không có d, còn phương trình một và ba có d. Muốn khử d, ta lấy phương trình ba trừ phương trình một. Sau đó sẽ còn ba phương trình ba ẩn a, b, c, và c có hệ số một ở phương trình hai và bốn, rất thuận lợi." }
        ]},
        { title: "Khử dần và thế ngược", kind: "practice", steps: [
          { html: R`$(3)-(1)$ để khử $d$:$$(8a-a)+(4b-b)+(2c-c)+(d-d)=15-3$$$$7a+3b+c=12\qquad(5)$$`,
            say: "Lấy phương trình ba trừ phương trình một. Hệ số a: tám trừ một bằng bảy. Hệ số b: bốn trừ một bằng ba. Hệ số c: hai trừ một bằng một. Hệ số d: một trừ một bằng không, d bị khử. Vế phải mười lăm trừ ba bằng mười hai. Ta được phương trình năm: bảy a cộng ba b cộng c bằng mười hai." },
          { html: R`$(5)-(2)$ để khử $c$:$$(7a-3a)+(3b-2b)+(c-c)=12-4$$$$4a+b=8\qquad(6)$$`,
            say: "Bây giờ khử c. Phương trình năm và phương trình hai đều có c với hệ số một, nên lấy năm trừ hai. Hệ số a: bảy trừ ba bằng bốn. Hệ số b: ba trừ hai bằng một. Vế phải mười hai trừ bốn bằng tám. Phương trình sáu: bốn a cộng b bằng tám." },
          { html: R`$(4)-(2)$, cũng khử $c$:$$(12a-3a)+(4b-2b)+(c-c)=22-4$$$$9a+2b=18\qquad(7)$$`,
            say: "Phương trình bốn và hai cũng đều có c với hệ số một, nên lấy bốn trừ hai. Hệ số a: mười hai trừ ba bằng chín. Hệ số b: bốn trừ hai bằng hai. Vế phải hai mươi hai trừ bốn bằng mười tám. Phương trình bảy: chín a cộng hai b bằng mười tám. Bây giờ ta có hệ hai ẩn a, b: phương trình sáu và bảy." },
          { html: R`$(7)-2\times(6)$:$$9a-8a+2b-2b=18-16$$$$a=2$$`,
            say: "Muốn khử b, lấy phương trình bảy trừ hai lần phương trình sáu. Hai lần phương trình sáu là tám a cộng hai b bằng mười sáu. Chín a trừ tám a bằng a, hai b trừ hai b bằng không, mười tám trừ mười sáu bằng hai. Vậy a bằng hai." },
          { html: R`Từ $(6)$: $b=8-4a=8-4\cdot2=0$.$$b=0$$`,
            say: "Thế a bằng hai vào phương trình sáu: b bằng tám trừ bốn a, bằng tám trừ bốn nhân hai, bằng tám trừ tám, bằng không. Vậy b bằng không. Đừng ngạc nhiên khi một hệ số bằng không, đa thức vẫn là bậc ba vì a khác không." },
          { html: R`Từ $(2)$: $c=4-3a-2b=4-6-0=-2$.$$c=-2$$`,
            say: "Thế a bằng hai, b bằng không vào phương trình hai: c bằng bốn trừ ba a trừ hai b, bằng bốn trừ sáu trừ không, bằng trừ hai. Vậy c bằng trừ hai. Số âm không có gì lạ: đạo hàm tại một bằng bốn mà ba a đã là sáu, nên c phải bù lại." },
          { html: R`Từ $(1)$: $d=3-a-b-c=3-2-0+2=3$.<div class="callout">$a=2,\ b=0,\ c=-2,\ d=3$</div>`,
            say: "Cuối cùng thế vào phương trình một: d bằng ba trừ a trừ b trừ c, bằng ba trừ hai trừ không, rồi trừ c. Vì c bằng trừ hai nên trừ c bằng cộng hai, do đó d bằng ba trừ hai cộng hai, bằng ba. Vậy a bằng hai, b bằng không, c bằng trừ hai, d bằng ba." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại cả bốn điều kiện</span>$p(1)=2+0-2+3=3$ ✔<br>$p'(1)=6+0-2=4$ ✔<br>$p(2)=16+0-4+3=15$ ✔<br>$p'(2)=24+0-2=22$ ✔</div>$$p(x)=2x^3-2x+3$$`,
            say: "Thử lại cả bốn điều kiện. p của một bằng hai cộng không trừ hai cộng ba, bằng ba, đúng. p phẩy của một bằng sáu cộng không trừ hai, bằng bốn, đúng. p của hai bằng mười sáu cộng không trừ bốn cộng ba, bằng mười lăm, đúng. p phẩy của hai bằng hai mươi bốn cộng không trừ hai, bằng hai mươi hai, đúng. Đáp số câu b: p của x bằng hai x mũ ba, trừ hai x, cộng ba." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: đổi biến t = x − 1 (Taylor) (≈ 3 phút)", title: "Chỉ còn hệ hai ẩn", scenes: [
        { title: "Đổi biến và lập hệ hai ẩn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 2</span>Đặt $t=x-1$, viết $p=3+4t+\alpha t^2+\beta t^3$. Dùng $p(2)=15$, $p'(2)=22$ (ứng với $t=1$) để tìm $\alpha,\beta$, rồi quay về $x$.</div>`,
            say: "Câu b, cách hai: đổi biến. Em hãy dừng video và thử làm theo cách này trước. Đặt t bằng x trừ một. Vì p của một bằng ba và p phẩy của một bằng bốn, đa thức theo t bắt đầu bằng ba cộng bốn t. Dùng hai điều kiện còn lại tại t bằng một để tìm hai hệ số anpha, bê ta, rồi đổi ngược về x. Cách này nhanh hơn cách một.", wait: 90 },
          { html: R`Đặt $t=x-1$ ($x=t+1$). Khi đó $p(x)=q(t)$ là đa thức bậc 3 theo $t$:$$q(t)=\alpha_0+\alpha_1t+\alpha_2t^2+\alpha_3t^3$$`,
            say: "Đặt t bằng x trừ một, tức x bằng t cộng một. Thay vào p, ta được một đa thức bậc ba theo t, vì thay x bằng t cộng một vào đa thức bậc ba vẫn cho đa thức bậc ba. Viết dạng tổng quát là anpha không, cộng anpha một t, cộng anpha hai t bình phương, cộng anpha ba t mũ ba." },
          { html: R`$x=1\iff t=0$: $\ \alpha_0=q(0)=p(1)=3$.<br>$q'(0)=\alpha_1=p'(1)=4$.$$q(t)=3+4t+\alpha t^2+\beta t^3$$`,
            say: "Dùng điều kiện tại x bằng một, tức t bằng không. Thay t bằng không, q của không bằng anpha không, và bằng p của một, bằng ba. Đạo hàm theo t tại không bằng anpha một, và bằng p phẩy của một, bằng bốn. Vậy anpha không bằng ba, anpha một bằng bốn. Đặt anpha là hệ số của t bình phương, bê ta là hệ số của t mũ ba. Hai điều kiện tại một đã dùng hết, chỉ còn hai ẩn anpha và bê ta." },
          { html: R`$x=2\iff t=1$. $\ p(2)=q(1)=3+4+\alpha+\beta=15$:$$\alpha+\beta=8\qquad(1)$$`,
            say: "Điều kiện thứ ba. Khi x bằng hai thì t bằng một. q của một bằng ba cộng bốn nhân một, cộng anpha, cộng bê ta. Đề cho p của hai bằng mười lăm. Ba cộng bốn bằng bảy, nên anpha cộng bê ta bằng mười lăm trừ bảy, bằng tám. Phương trình một: anpha cộng bê ta bằng tám." },
          { html: R`$q'(t)=4+2\alpha t+3\beta t^2$. Tại $t=1$, $q'(1)=p'(2)=22$:$$4+2\alpha+3\beta=22\ \Rightarrow\ 2\alpha+3\beta=18\qquad(2)$$`,
            say: "Điều kiện thứ tư. Đạo hàm theo t: q phẩy của t bằng bốn cộng hai anpha t, cộng ba bê ta t bình phương. Thay t bằng một: bốn cộng hai anpha cộng ba bê ta, và bằng p phẩy của hai, bằng hai mươi hai. Chuyển bốn sang vế phải: hai anpha cộng ba bê ta bằng mười tám. Phương trình hai." },
          { html: R`$(2)-2\times(1)$:$$(2\alpha+3\beta)-2(\alpha+\beta)=18-16\ \Rightarrow\ \beta=2$$ $\alpha=8-\beta=6$.`,
            say: "Hệ hai ẩn: anpha cộng bê ta bằng tám, hai anpha cộng ba bê ta bằng mười tám. Lấy phương trình hai trừ hai lần phương trình một: hai anpha trừ hai anpha bằng không, ba bê ta trừ hai bê ta còn bê ta, vế phải mười tám trừ mười sáu bằng hai. Vậy bê ta bằng hai. Thế vào phương trình một: anpha bằng tám trừ hai, bằng sáu." },
          { html: R`$$p=3+4(x-1)+6(x-1)^2+2(x-1)^3$$<div class="callout">Đây đã là đáp số, viết theo $(x-1)$. Khai triển để về dạng $ax^3+\dots$.</div>`,
            say: "Vậy q của t bằng ba cộng bốn t, cộng sáu t bình phương, cộng hai t mũ ba. Thay t bằng x trừ một, ta có p của x bằng ba cộng bốn nhân x trừ một, cộng sáu nhân x trừ một bình phương, cộng hai nhân x trừ một mũ ba. Đây đã là đáp số rồi, nhưng đề yêu cầu dạng a x mũ ba cộng b x bình phương cộng c x cộng d, nên ta khai triển." },
          { html: R`$2(x-1)^3=2x^3-6x^2+6x-2$<br>$6(x-1)^2=6x^2-12x+6$<br>$4(x-1)=4x-4$`,
            say: "Khai triển từng số hạng. Hai nhân x trừ một mũ ba bằng hai x mũ ba, trừ sáu x bình phương, cộng sáu x, trừ hai. Sáu nhân x trừ một bình phương bằng sáu x bình phương, trừ mười hai x, cộng sáu. Bốn nhân x trừ một bằng bốn x trừ bốn. Còn hằng số ba." },
          { html: R`Cộng lại:<br>$x^2$: $-6+6=0$; $\ x$: $6-12+4=-2$; hằng: $-2+6-4+3=3$.$$p(x)=2x^3-2x+3$$`,
            say: "Cộng các số hạng cùng bậc. Hệ số x mũ ba chỉ có hai. Hệ số x bình phương: trừ sáu cộng sáu bằng không. Hệ số x: sáu trừ mười hai cộng bốn, bằng trừ hai. Hằng số: trừ hai cộng sáu trừ bốn cộng ba, bằng ba. Vậy p của x bằng hai x mũ ba, trừ hai x, cộng ba, trùng với cách một." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 15 giây</span>$p(2)=16-4+3=15$ ✔, $\ p'(2)=24-2=22$ ✔<br>$p(1)=2-2+3=3$ ✔, $\ p'(1)=6-2=4$ ✔</div>`,
            say: "Thử lại bằng bốn điều kiện: p của hai bằng mười sáu trừ bốn cộng ba, bằng mười lăm. p phẩy của hai bằng hai mươi bốn trừ hai, bằng hai mươi hai. p của một bằng hai trừ hai cộng ba, bằng ba. p phẩy của một bằng sáu trừ hai, bằng bốn. Tất cả đều đúng. Em để ý cách hai chỉ phải giải hệ hai ẩn thay vì bốn ẩn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>a)</td><td>1. $d,c$ từ điểm 0</td><td>Ch. II §3.5</td><td>≈ 3 phút</td></tr><tr><td>a)</td><td>2. Cramer 2 ẩn</td><td>Ch. V §4.2</td><td>≈ 2 phút</td></tr><tr><td>b)</td><td>1. Hệ 4 ẩn</td><td>Ch. II §3.5</td><td>≈ 6 phút</td></tr><tr><td>b)</td><td>2. Đổi biến $t=x-1$</td><td>giải tích (ngoài)</td><td>≈ 3 phút</td></tr></table>`,
            say: "Bảng so sánh. Câu a: lấy d và c từ điểm không, rồi giải hệ hai ẩn, khoảng ba phút; Cramer hai ẩn cũng khoảng hai phút, nhưng chỉ dùng sau khi đã lấy d và c từ điểm không. Câu b: lập hệ bốn ẩn rồi khử khoảng sáu phút; đổi biến t bằng x trừ một chỉ khoảng ba phút. Em thấy chênh lệch gấp đôi ở câu b, nhờ đổi biến mà hệ bốn ẩn chỉ còn hai ẩn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 1</b> (điểm $0$ cho ngay $d,c$).<br>b) <b>Cách 2</b> (đổi biến $t=x-1$) — nhanh gấp đôi; Cách 1 là cách <b>an toàn</b> dùng đúng kiến thức giáo trình.</div>`,
            say: "Cho bài này. Câu a, dùng cách một, vì điểm không cho ngay hai hệ số. Câu b, nếu em tự tin kiến thức giải tích thì dùng đổi biến, nhanh gấp đôi. Nhưng đề thi môn này tập trung hệ tuyến tính, nên cách một là cách an toàn, dùng đúng kiến thức giáo trình. Thầy khuyên em làm thạo cách một, rồi dùng đổi biến để kiểm tra lại hoặc khi muốn nhanh." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Điều kiện tại $x=0$ ⇒ lấy ngay $d=p(0)$, $c=p'(0)$.<br>② Điều kiện tại $x_0\neq0$ ⇒ đổi biến $t=x-x_0$: hệ còn 2 ẩn.<br>③ Hệ vuông số đẹp ⇒ khử Gauss; Cramer 4 ẩn: <b>tránh</b>.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: điều kiện cho tại x bằng không thì lấy ngay d bằng p của không và c bằng p phẩy của không. Hai: điều kiện cho tại điểm x không khác không thì đổi biến t bằng x trừ x không, hệ chỉ còn hai ẩn thay vì bốn. Ba: hệ vuông số đẹp thì khử Gauss; còn Cramer với hệ bốn ẩn thì phải tính các định thức cấp bốn, em nên tránh." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Luôn có sẵn</span>$p(0)=d$, $\ p'(0)=c$.<div class="callout">Đề cho điều kiện ở $x=0$ ⇒ mất 10 giây để có $c,d$.</div></div>`,
            say: "Mẹo thứ nhất. Hai điều kiện tại x bằng không luôn cho sẵn hai hệ số: p của không bằng d, p phẩy của không bằng c. Mỗi lần đề cho điều kiện tại không, em mất mười giây là có hai hệ số. Còn nếu đề không cho điểm không, thì hãy nghĩ đến đổi biến để chính điểm đầu tiên đóng vai trò điểm không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>Thay hệ số vào $p$ và $p'$ tại <b>mọi</b> điểm của đề: b) $p(2)=16-4+3=15$ ✔, $p'(2)=24-2=22$ ✔.<br>Kiểm lại hệ số: $a=2\neq0$ nên $p$ đúng là bậc ba.</div>`,
            say: "Mẹo thứ hai, thử lại nhanh. Thay các hệ số vừa tìm vào p và p phẩy tại tất cả các điểm của đề. Ví dụ câu b, p của hai bằng mười sáu trừ bốn cộng ba, bằng mười lăm; p phẩy của hai bằng hai mươi bốn trừ hai, bằng hai mươi hai. Một đáp số đúng phải thỏa mãn mọi điều kiện, chỉ một điều kiện lệch là có nhầm lẫn." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Vì sao luôn có nghiệm duy nhất</span>Đa thức bậc $\le3$ có $4$ hệ số, đề cho $4$ điều kiện ($p,p'$ tại hai điểm khác nhau) ⇒ hệ có nghiệm duy nhất (nội suy Hermite, ngoài giáo trình).</div>`,
            say: "Mẹo thứ ba, để em yên tâm. Đa thức bậc nhỏ hơn hay bằng ba có bốn hệ số, đề cho bốn điều kiện về giá trị và đạo hàm tại hai điểm khác nhau. Khi đó hệ có nghiệm duy nhất, đây là một dạng nội suy gọi là nội suy Hermite, nằm ngoài giáo trình. Nghĩa là nếu em giải ra vô nghiệm hay vô số nghiệm thì chắc chắn đã lập sai hệ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Quên đạo hàm: viết $p'(1)=a+b+c$ (sai; phải là $3a+2b+c$).<br>② Sai lũy thừa: $2^3=8$, $2^2=4$ ⇒ $8a+4b+2c+d$.<br>③ Nhầm $p'(2)$: $12a+4b+c$ ($3a\cdot4$ và $2b\cdot2$).<br>④ Cách 2: quên đổi ngược về $x$ (đề hỏi $p(x)$ theo $x$).</div>`,
            say: "Các bẫy hay gặp. Một: quên đạo hàm, viết p phẩy của một bằng a cộng b cộng c, trong khi đúng là ba a cộng hai b cộng c. Hai: sai lũy thừa của hai, hai mũ ba là tám, hai bình phương là bốn. Ba: nhầm p phẩy của hai, đúng là mười hai a cộng bốn b cộng c, vì ba a nhân bốn và hai b nhân hai. Bốn: với cách đổi biến, quên đổi ngược từ t về x, trong khi đề hỏi đa thức theo x." },
          { html: R`<div class="callout">Xem thêm <b>video Dạng 14</b>: cùng ý “mỗi điều kiện là một phương trình tuyến tính theo hệ số” áp dụng cho đa thức nội suy và các dạng khác.</div>`,
            say: "Cuối cùng, nếu em muốn thấy kỹ thuật này tổng quát hơn, hãy xem video Dạng mười bốn. Ở đó có đa thức nội suy qua nhiều điểm và các ví dụ khác, cùng một ý: mỗi điều kiện là một phương trình tuyến tính theo các hệ số cần tìm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 33", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Hệ số</b></td></tr><tr><td>a)</td><td>$a=1,\ b=2,\ c=3,\ d=2$</td></tr><tr><td>b)</td><td>$a=2,\ b=0,\ c=-2,\ d=3$</td></tr></table>$$p(x)=x^3+2x^2+3x+2\quad\text{(a)}$$$$p(x)=2x^3-2x+3\quad\text{(b)}$$`,
            say: "Tóm tắt đáp số Bài ba mươi ba. Câu a: a bằng một, b bằng hai, c bằng ba, d bằng hai, nên p của x bằng x mũ ba, cộng hai x bình phương, cộng ba x, cộng hai. Câu b: a bằng hai, b bằng không, c bằng trừ hai, d bằng ba, nên p của x bằng hai x mũ ba, trừ hai x, cộng ba." },
          { html: R`<div class="callout">🎯 Đề thi: đạo hàm $p'=3ax^2+2bx+c$ → thay từng điều kiện → khử Gauss. Điều kiện ở $x=0$ cho ngay $d,c$; ở $x_0\neq0$ thì đổi biến $t=x-x_0$. Luôn thử lại bằng mọi điều kiện.</div>`,
            say: "Chiến lược thi cho dạng này. Đạo hàm đa thức, thay từng điều kiện để có hệ, rồi khử Gauss. Nếu có điều kiện tại không thì lấy ngay d và c. Nếu không, có thể đổi biến t bằng x trừ x không để hệ còn hai ẩn. Luôn thử lại bằng mọi điều kiện của đề. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
