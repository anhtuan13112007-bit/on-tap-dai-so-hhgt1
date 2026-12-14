/* Video giải bài — Chương 2, e32: Bài 32 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e32"] = {
    id: "g-e32", title: "Bài 32 — xác định hằng số của hàm mũ từ điều kiện tại điểm 0", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 32 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Với các điều kiện đã cho, xác định các hằng số của hàm sau:<br>a) $f(x)=c_1e^{2x}+c_2e^{3x}$, $f(0)=3$, $f'(0)=7$.<br>b) $f(x)=c_1e^{-x}+c_2e^x+c_3e^{2x}$, $f(0)=8$, $f'(0)=3$, $f''(0)=11$.</div>`,
            say: "Chào em. Đây là video giải Bài ba mươi hai của giáo trình, chương hai. Đề cho hai hàm số là tổ hợp của các hàm mũ, trong đó các hằng số c một, c hai, c ba chưa biết. Câu a: f của x bằng c một nhân e mũ hai x, cộng c hai nhân e mũ ba x, biết f của không bằng ba và f phẩy của không bằng bảy. Câu b có ba hằng số và ba điều kiện: f của không bằng tám, f phẩy của không bằng ba, f hai phẩy của không bằng mười một. Thầy sẽ đi thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">Ẩn là $c_1,c_2,\dots$ (không phải $x$)</span><span class="chip c2">Mọi điều kiện đều tại $x=0$</span><span class="chip c3">Có cả đạo hàm cấp 1, cấp 2</span></div><div class="callout">Số điều kiện = số hằng số: a) $2$ điều kiện, $2$ ẩn; b) $3$ điều kiện, $3$ ẩn. Hệ <b>vuông</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: cái cần tìm là các hằng số c, còn x chỉ là biến của hàm. Hai: mọi điều kiện đều cho tại điểm x bằng không, rất thuận lợi vì e mũ không bằng một. Ba: đề cho cả giá trị và đạo hàm, nên em phải đạo hàm hàm số trước. Cuối cùng, để ý số điều kiện bằng số hằng số: câu a hai điều kiện, hai ẩn; câu b ba điều kiện, ba ẩn. Vậy sẽ ra một hệ vuông." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 và các cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — xác định hằng số từ điều kiện</span>Mỗi điều kiện (giá trị, đạo hàm) là <b>một phương trình bậc nhất theo các hằng số</b> ⇒ giải hệ tuyến tính.</div><div class="chips"><span class="chip c1">Cách 1: lập hệ rồi khử — Ch. II §3.5</span><span class="chip c2">Cách 2: Cramer — Ch. V §4.2</span></div>`,
            say: "Bài này thuộc dạng mười bốn: xác định hằng số từ các điều kiện. Ý tưởng chung: mỗi điều kiện, dù là giá trị hay đạo hàm, cho đúng một phương trình bậc nhất theo các hằng số, nên cả bài quy về giải hệ phương trình tuyến tính. Với mỗi câu, ta có hai cách: cách một, lập hệ rồi khử Gauss của chương hai mục ba chấm năm; cách hai, dùng công thức Cramer của chương năm. Có một video riêng nói về dạng mười bốn, nhưng ở đây thầy giải trọn bài." },
          { html: R`<div class="step"><b class="n">1</b><span>Đạo hàm $f$ (và $f''$ nếu cần)</span></div><div class="step"><b class="n">2</b><span>Thay $x=0$, dùng $e^0=1$</span></div><div class="step"><b class="n">3</b><span>Giải hệ tuyến tính theo $c_i$</span></div><div class="step"><b class="n">4</b><span>Thử lại bằng định nghĩa $f(0),f'(0)$</span></div>`,
            say: "Đây là bản đồ bốn bước cho cả bài. Bước một: đạo hàm hàm số, đủ cấp mà đề cho. Bước hai: thay x bằng không và nhớ e mũ không bằng một. Bước ba: giải hệ tuyến tính theo các hằng số. Bước bốn: thử lại. Em để ý bước khó nhất lại là bước ba, nhưng với số liệu đẹp thế này, hệ giải rất nhanh. Phần lớn điểm nằm ở việc đạo hàm đúng và lập hệ đúng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho các cách", scenes: [
        { title: "Đạo hàm của hàm mũ (kiến thức lớp 12)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Lớp 12 — đạo hàm hàm mũ</span>$$(e^{kx})'=k\,e^{kx}$$ Ví dụ: $(e^{2x})'=2e^{2x}$, $(e^{-x})'=-e^{-x}$, $(e^{x})'=e^{x}$.</div>`,
            say: "Lý thuyết thứ nhất, kiến thức lớp mười hai. Đạo hàm của e mũ k x bằng k nhân e mũ k x. Vì sao? Vì đạo hàm hàm hợp: đạo hàm của e mũ u là u phẩy nhân e mũ u, mà u bằng k x thì u phẩy bằng k. Ví dụ: đạo hàm của e mũ hai x là hai e mũ hai x; đạo hàm của e mũ trừ x là trừ e mũ trừ x; đạo hàm của e mũ x là chính nó, vì k bằng một." },
          { html: R`<div class="box thm"><span class="lbl">Đạo hàm của tổng</span>$(u+v)'=u'+v'$, $\ (c\,u)'=c\,u'$ ($c$ là hằng số).<br>⇒ $(c\,e^{kx})'=c\,k\,e^{kx}$, $\ (c\,e^{kx})''=c\,k^2e^{kx}$.</div>`,
            say: "Lý thuyết thứ hai: đạo hàm của tổng bằng tổng các đạo hàm, và hằng số đưa ra ngoài được. Do đó đạo hàm của c nhân e mũ k x bằng c nhân k nhân e mũ k x. Đạo hàm cấp hai thì ta đạo hàm thêm một lần nữa, mỗi lần đạo hàm xuất hiện thêm một thừa số k, nên cấp hai ra c nhân k bình phương nhân e mũ k x. Em để ý k ở đây có thể âm, như k bằng trừ một." },
          { html: R`<div class="box sum"><span class="lbl">Thay $x=0$</span>$e^{0}=1$ ⇒ $f^{(n)}(0)=\sum_i c_i\lambda_i^{\,n}$ khi $f=\sum_i c_ie^{\lambda_ix}$.</div><div class="callout">Tại $x=0$ mọi hàm mũ biến mất, chỉ còn <b>hệ số</b>: $c_i$ nhân với $\lambda_i$ lũy thừa cấp đạo hàm.</div>`,
            say: "Lý thuyết thứ ba, và là chìa khóa của bài này. Tại x bằng không, e mũ không bằng một, nên mọi hàm mũ biến mất, chỉ còn hệ số. Nếu f bằng tổng c i nhân e mũ lam đa i x, thì đạo hàm cấp n của f tại không bằng tổng c i nhân lam đa i mũ n. Nghĩa là f của không bằng tổng các c i; f phẩy của không là tổng c i lam đa i; f hai phẩy của không là tổng c i lam đa i bình phương." }
        ]},
        { title: "Hệ tuyến tính, khử Gauss, Cramer", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §3.1 — phương trình tuyến tính</span>$a_1c_1+a_2c_2+\dots+a_nc_n=b$ với $a_i,b$ là <b>số</b>.</div><div class="callout">Mỗi điều kiện có dạng đó: ẩn $c_i$ chỉ xuất hiện <b>bậc nhất</b>, hệ số là các số như $1,2,3,\dots$ ⇒ <b>tuyến tính theo $c_i$</b>.</div>`,
            say: "Bây giờ lý thuyết về hệ. Chương hai mục ba chấm một: phương trình tuyến tính là phương trình a một c một cộng a hai c hai, cho đến a n c n, bằng b, trong đó các hệ số a và vế phải b là những số cụ thể. Mỗi điều kiện của bài chúng ta đúng dạng đó, vì ẩn c chỉ xuất hiện bậc nhất, không có tích c một nhân c hai, không có bình phương, còn hệ số là các số như một, hai, ba. Đó là lý do hệ tuyến tính áp dụng được." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5 — khử Gauss</span>Dùng $D_i\leftarrow D_i+\lambda D_j$ để <b>khử dần ẩn</b>, đưa về bậc thang, rồi <b>thế ngược</b> từ phương trình cuối lên.</div>`,
            say: "Mục ba chấm năm: phương pháp khử Gauss. Ta cộng vào một phương trình một bội của phương trình khác, để khử dần từng ẩn và đưa hệ về dạng bậc thang. Sau đó giải phương trình cuối, thế ngược từ dưới lên. Với hệ hai ẩn hoặc ba ẩn có số đẹp như trong bài này, em chỉ cần một đến hai phép cộng trừ là xong." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Cramer</span>Hệ vuông, $\det A\neq0$ ⇒ $c_i=\dfrac{\det A_i}{\det A}$ ($A_i$: thay <b>cột $i$</b> bởi cột vế phải).</div><div class="box def"><span class="lbl">Vandermonde (Ch. V)</span>$\begin{vmatrix}1&1&1\\\lambda_1&\lambda_2&\lambda_3\\\lambda_1^2&\lambda_2^2&\lambda_3^2\end{vmatrix}=(\lambda_2-\lambda_1)(\lambda_3-\lambda_1)(\lambda_3-\lambda_2)$</div>`,
            say: "Cách hai dùng chương năm mục bốn chấm hai: công thức Cramer. Với hệ vuông mà định thức của ma trận hệ số khác không, nghiệm c i bằng định thức A i chia định thức A, trong đó A i là ma trận A sau khi thay cột thứ i bằng cột vế phải. Và định thức Vandermonde: dòng một toàn số một, dòng hai là các lam đa, dòng ba là bình phương các lam đa; giá trị bằng tích các hiệu lam đa j trừ lam đa i với i nhỏ hơn j. Ta sẽ gặp đúng định thức này ở câu b." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: lập hệ rồi khử (≈ 2 phút)", title: "Thay x = 0 vào f và f′", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 1</span>$f(x)=c_1e^{2x}+c_2e^{3x}$, $f(0)=3$, $f'(0)=7$. Lập hệ hai phương trình theo $c_1,c_2$ rồi giải.</div>`,
            say: "Câu a, cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: tính f của không, tính đạo hàm f phẩy rồi thay x bằng không, rồi lập hệ hai phương trình hai ẩn c một, c hai và giải. Chỉ mất khoảng hai phút.", wait: 90 },
          { html: R`Thay $x=0$ vào $f(x)=c_1e^{2x}+c_2e^{3x}$, dùng $e^{0}=1$:$$f(0)=c_1e^{0}+c_2e^{0}=c_1+c_2$$`,
            say: "Điều kiện thứ nhất. Thay x bằng không vào f. Số mũ hai nhân không bằng không, ba nhân không bằng không, nên cả hai hàm mũ đều bằng một. Vậy f của không bằng c một cộng c hai." },
          { html: R`Điều kiện $f(0)=3$ cho phương trình thứ nhất:$$c_1+c_2=3\qquad(1)$$`,
            say: "Đề cho f của không bằng ba. Vậy ta có phương trình thứ nhất: c một cộng c hai bằng ba. Ta đánh số là phương trình một, để lát nữa còn nhắc lại khi khử và khi thế ngược. Em thấy vế phải chính là con số đề cho." },
          { html: R`Đạo hàm từng số hạng, dùng $(e^{kx})'=ke^{kx}$:$$f'(x)=2c_1e^{2x}+3c_2e^{3x}$$`,
            say: "Bây giờ đạo hàm. Số hạng thứ nhất c một e mũ hai x có đạo hàm là hai nhân c một nhân e mũ hai x. Số hạng thứ hai c hai e mũ ba x có đạo hàm là ba nhân c hai nhân e mũ ba x. Ta ghi f phẩy của x bằng hai c một e mũ hai x, cộng ba c hai e mũ ba x." },
          { html: R`Thay $x=0$:$$f'(0)=2c_1+3c_2$$ Điều kiện $f'(0)=7$:$$2c_1+3c_2=7\qquad(2)$$`,
            say: "Thay x bằng không, các hàm mũ lại bằng một, nên f phẩy của không bằng hai c một cộng ba c hai. Đề cho f phẩy của không bằng bảy. Phương trình thứ hai là hai c một cộng ba c hai bằng bảy." },
          { html: R`$$\begin{cases}c_1+c_2=3&(1)\\2c_1+3c_2=7&(2)\end{cases}$$<div class="callout">Hệ <b>tuyến tính</b> hai ẩn: ẩn bậc nhất, hệ số là số.</div>`,
            say: "Ghép lại, ta được hệ hai phương trình hai ẩn: c một cộng c hai bằng ba, và hai c một cộng ba c hai bằng bảy. Đây là hệ tuyến tính theo c một, c hai. Từ đây là đại số thuần túy." },
          { html: R`Để khử $c_1$: lấy $(2)-2\times(1)$.$$(2c_1+3c_2)-2(c_1+c_2)=7-2\cdot3$$`,
            say: "Muốn khử c một, ta nhân phương trình một với hai rồi lấy phương trình hai trừ đi. Phép biến đổi dòng là D hai trừ hai D một. Vế trái: hai c một cộng ba c hai trừ hai lần c một cộng c hai. Vế phải: bảy trừ hai nhân ba, tức bảy trừ sáu." },
          { html: R`$$c_2(3-2)=7-6\ \Rightarrow\ c_2=1$$`,
            say: "Rút gọn. Hai c một trừ hai c một bằng không, c một bị khử. Ba c hai trừ hai c hai còn một c hai. Vế phải bảy trừ sáu bằng một. Vậy c hai bằng một. Chỉ một phép trừ mà ta đã có ngay một hằng số, đúng như mục đích của phép khử." },
          { html: R`Thế $c_2=1$ vào $(1)$:$$c_1=3-c_2=3-1=2$$`,
            say: "Thế ngược lên phương trình một: c một bằng ba trừ c hai, bằng ba trừ một, bằng hai. Vậy c một bằng hai, c hai bằng một. Em nhớ ghi nghiệm thành cặp để không bỏ sót ẩn nào, rồi ta sang bước thử lại." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại</span>$f(0)=c_1+c_2=2+1=3$ ✔<br>$f'(0)=2c_1+3c_2=2\cdot2+3\cdot1=7$ ✔</div>$$f(x)=2e^{2x}+e^{3x}$$`,
            say: "Thử lại bằng hai điều kiện ban đầu. f của không bằng hai cộng một bằng ba, đúng. f phẩy của không bằng hai nhân hai cộng ba nhân một, bốn cộng ba bằng bảy, đúng. Đáp số câu a: c một bằng hai, c hai bằng một, tức f của x bằng hai e mũ hai x cộng e mũ ba x." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: Cramer (≈ 2 phút)", title: "Hai định thức cấp 2", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 2</span>Từ hệ $c_1+c_2=3$, $2c_1+3c_2=7$, tính $\det A$, $\det A_1$, $\det A_2$ rồi $c_i=\det A_i/\det A$.</div>`,
            say: "Câu a, cách hai, dùng Cramer của chương năm. Em hãy dừng video và thử làm theo cách này trước. Từ hệ đã lập, hãy tính định thức của ma trận hệ số, rồi hai định thức thay cột, và chia. Nhớ rằng thay cột chứ không thay dòng.", wait: 60 },
          { html: R`$A=\begin{pmatrix}1&1\\2&3\end{pmatrix}$, vế phải $b=\binom37$.$$\det A=1\cdot3-1\cdot2=1\neq0$$`,
            say: "Ma trận hệ số có dòng một là một, một; dòng hai là hai, ba. Định thức bằng một nhân ba trừ một nhân hai, bằng ba trừ hai, bằng một. Khác không nên dùng được Cramer, và định thức bằng một nên khỏi phải chia." },
          { html: R`Thay cột 1 bởi $b$:$$\det A_1=\begin{vmatrix}3&1\\7&3\end{vmatrix}=3\cdot3-1\cdot7=2$$`,
            say: "Định thức A một: thay cột một của A bằng cột vế phải, ba, bảy. Ta được dòng một là ba, một; dòng hai là bảy, ba. Định thức bằng ba nhân ba trừ một nhân bảy, bằng chín trừ bảy, bằng hai." },
          { html: R`Thay cột 2 bởi $b$:$$\det A_2=\begin{vmatrix}1&3\\2&7\end{vmatrix}=1\cdot7-3\cdot2=1$$`,
            say: "Định thức A hai: thay cột hai bằng cột vế phải. Ta được dòng một là một, ba; dòng hai là hai, bảy. Định thức bằng một nhân bảy trừ ba nhân hai, bằng bảy trừ sáu, bằng một." },
          { html: R`$$c_1=\frac{\det A_1}{\det A}=\frac21=2,\qquad c_2=\frac{\det A_2}{\det A}=\frac11=1$$`,
            say: "Chia cho định thức A bằng một: c một bằng hai chia một bằng hai; c hai bằng một chia một bằng một. Trùng hoàn toàn với cách một. Với hệ hai ẩn thì hai cách mất thời gian gần như nhau, nhưng Cramer có lợi thế là các bước rất cơ học." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: lập hệ rồi khử (≈ 3 phút)", title: "Ba điều kiện, ba phương trình", scenes: [
        { title: "Lập hệ từ f, f′, f″", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 1</span>$f=c_1e^{-x}+c_2e^{x}+c_3e^{2x}$, $f(0)=8$, $f'(0)=3$, $f''(0)=11$. Tính $f',f''$, lập hệ ba phương trình rồi khử.</div>`,
            say: "Câu b, cách một. Em hãy dừng video và thử làm theo cách này trước. Tính f phẩy và f hai phẩy, thay x bằng không, lập hệ ba phương trình ba ẩn rồi giải bằng phép khử. Gợi ý: hãy nhìn hệ thật kỹ, có một phép trừ khử được hai ẩn cùng lúc.", wait: 120 },
          { html: R`$e^{0}=1$ ⇒ $f(0)=c_1+c_2+c_3$. Điều kiện $f(0)=8$:$$c_1+c_2+c_3=8\qquad(1)$$`,
            say: "Phương trình thứ nhất, từ f của không. Cả ba hàm mũ tại không đều bằng một, nên f của không bằng c một cộng c hai cộng c ba. Đề cho tám. Phương trình một: c một cộng c hai cộng c ba bằng tám." },
          { html: R`Đạo hàm: $(e^{-x})'=-e^{-x}$, $(e^{x})'=e^{x}$, $(e^{2x})'=2e^{2x}$.$$f'(x)=-c_1e^{-x}+c_2e^{x}+2c_3e^{2x}$$`,
            say: "Bây giờ đạo hàm cấp một. Chú ý hệ số k lần lượt là trừ một, một và hai. Do đó f phẩy của x bằng trừ c một e mũ trừ x, cộng c hai e mũ x, cộng hai c ba e mũ hai x. Em rất dễ sai dấu ở số hạng đầu, vì đạo hàm của e mũ trừ x là trừ e mũ trừ x." },
          { html: R`Thay $x=0$ và $f'(0)=3$:$$-c_1+c_2+2c_3=3\qquad(2)$$`,
            say: "Thay x bằng không, các hàm mũ bằng một, ta có trừ c một cộng c hai cộng hai c ba, và đề cho bằng ba. Phương trình hai: trừ c một cộng c hai cộng hai c ba bằng ba." },
          { html: R`Đạo hàm lần nữa, mỗi số hạng nhân thêm $k$:$$f''(x)=c_1e^{-x}+c_2e^{x}+4c_3e^{2x}$$`,
            say: "Đạo hàm cấp hai: ta đạo hàm tiếp f phẩy. Trừ c một e mũ trừ x có đạo hàm là cộng c một e mũ trừ x, vì trừ nhân trừ ra cộng. Số hạng thứ hai không đổi. Số hạng thứ ba hai c ba e mũ hai x đạo hàm cho bốn c ba e mũ hai x. Hệ số cuối là k bình phương, bằng bốn." },
          { html: R`Thay $x=0$ và $f''(0)=11$:$$c_1+c_2+4c_3=11\qquad(3)$$`,
            say: "Thay x bằng không và dùng f hai phẩy của không bằng mười một. Phương trình ba: c một cộng c hai cộng bốn c ba bằng mười một. Em để ý hệ số của c một và c hai ở đây vẫn là một và một." },
          { html: R`$$\begin{cases}c_1+c_2+c_3=8&(1)\\-c_1+c_2+2c_3=3&(2)\\c_1+c_2+4c_3=11&(3)\end{cases}$$`,
            say: "Ghép lại, ta có hệ ba phương trình ba ẩn. Em nhìn kỹ phương trình một và phương trình ba: hệ số của c một và c hai giống hệt nhau, đều là một và một. Vì vậy lấy phương trình ba trừ phương trình một thì cả c một lẫn c hai đều biến mất." }
        ]},
        { title: "Khử và thế ngược", kind: "practice", steps: [
          { html: R`$(3)-(1)$, tức $D_3-D_1$:$$(c_1+c_2+4c_3)-(c_1+c_2+c_3)=11-8$$`,
            say: "Thực hiện D ba trừ D một. Vế trái: c một trừ c một bằng không, c hai trừ c hai bằng không, bốn c ba trừ c ba còn ba c ba. Vế phải: mười một trừ tám bằng ba." },
          { html: R`$$3c_3=3\ \Rightarrow\ c_3=1$$`,
            say: "Vậy ba c ba bằng ba, suy ra c ba bằng một. Chỉ một phép trừ mà ta có ngay một hằng số, và còn lại hệ hai ẩn c một, c hai, dễ hơn rất nhiều so với hệ ba ẩn lúc đầu." },
          { html: R`$(2)+(1)$, tức $D_2+D_1$, để khử $c_1$:$$(-c_1+c_2+2c_3)+(c_1+c_2+c_3)=3+8$$`,
            say: "Bây giờ khử c một. Hệ số c một ở phương trình một và hai là một và trừ một, đối nhau, nên cộng hai phương trình lại, D hai cộng D một. Vế trái: trừ c một cộng c một bằng không; c hai cộng c hai là hai c hai; hai c ba cộng c ba là ba c ba. Vế phải: ba cộng tám bằng mười một." },
          { html: R`$$2c_2+3c_3=11$$ Thế $c_3=1$: $\ 2c_2=11-3=8\ \Rightarrow\ c_2=4$.`,
            say: "Ta được hai c hai cộng ba c ba bằng mười một. Thế c ba bằng một: hai c hai bằng mười một trừ ba, bằng tám, nên c hai bằng bốn. Hai nhân bốn bằng tám, kiểm lại cho chắc, rồi mới thế tiếp." },
          { html: R`Thế vào $(1)$: $\ c_1=8-c_2-c_3=8-4-1=3$.<div class="callout">$c_1=3,\quad c_2=4,\quad c_3=1$</div>`,
            say: "Thế ngược vào phương trình một: c một bằng tám trừ c hai trừ c ba, bằng tám trừ bốn trừ một, bằng ba. Vậy c một bằng ba, c hai bằng bốn, c ba bằng một. Ta dùng phương trình một vì nó đơn giản nhất, hệ số toàn là một, nên khó nhầm." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại cả ba điều kiện</span>$f(0)=3+4+1=8$ ✔<br>$f'(0)=-3+4+2\cdot1=3$ ✔<br>$f''(0)=3+4+4\cdot1=11$ ✔</div>$$f(x)=3e^{-x}+4e^{x}+e^{2x}$$`,
            say: "Thử lại với ba điều kiện của đề. f của không bằng ba cộng bốn cộng một bằng tám, đúng. f phẩy của không bằng trừ ba cộng bốn cộng hai, bằng ba, đúng. f hai phẩy của không bằng ba cộng bốn cộng bốn, bằng mười một, đúng. Đáp số câu b: c một bằng ba, c hai bằng bốn, c ba bằng một." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: Cramer, ma trận Vandermonde (≈ 5 phút)", title: "Bốn định thức cấp 3", scenes: [
        { title: "Ma trận hệ số và định thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 2</span>Viết ma trận hệ số của hệ $(1),(2),(3)$, tính $\det A$ rồi ba định thức $\det A_i$ bằng khai triển theo một cột.</div>`,
            say: "Câu b, cách hai: Cramer với hệ ba ẩn. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận hệ số, tính định thức, rồi ba định thức thay cột. Cách này dài hơn cách một, thầy muốn em thấy rõ chênh lệch, nên em cứ thử xem mình mất bao lâu.", wait: 120 },
          { html: R`$$A=\begin{pmatrix}1&1&1\\-1&1&2\\1&1&4\end{pmatrix},\qquad b=\begin{pmatrix}8\\3\\11\end{pmatrix}$$`,
            say: "Ma trận hệ số, đọc theo từng phương trình. Dòng một là một, một, một. Dòng hai là trừ một, một, hai. Dòng ba là một, một, bốn. Cột vế phải là tám, ba, mười một." },
          { html: R`<div class="box def"><span class="lbl">Nhận ra Vandermonde</span>Dòng $k$ là $(\lambda_1^k,\lambda_2^k,\lambda_3^k)$ với $\lambda=-1,\ 1,\ 2$.</div>$$\det A=(1+1)(2+1)(2-1)=6$$`,
            say: "Em để ý một điều rất đẹp. Dòng một toàn số một, dòng hai là trừ một, một, hai, chính là các số mũ lam đa. Dòng ba là bình phương: một, một, bốn. Vậy A là ma trận Vandermonde của ba số trừ một, một, hai. Dùng công thức, định thức bằng một cộng một, nhân hai cộng một, nhân hai trừ một, bằng hai nhân ba nhân một, bằng sáu. Khác không vì ba số khác nhau." },
          { html: R`Kiểm bằng khai triển theo cột 2 (toàn số 1):$$\det A=6+3-3=6$$ <div class="callout">Phần bù: $-M_{12}=+6$, $M_{22}=3$, $-M_{32}=-3$.</div>`,
            say: "Thầy kiểm lại bằng khai triển theo cột hai, vì cột này toàn số một nên chỉ cộng các phần bù. Định thức con bỏ dòng một cột hai là trừ một nhân bốn trừ hai nhân một, bằng trừ sáu, với dấu trừ ra cộng sáu. Bỏ dòng hai cột hai: một nhân bốn trừ một nhân một, bằng ba, dấu cộng. Bỏ dòng ba cột hai: một nhân hai trừ một nhân trừ một, bằng ba, dấu trừ ra trừ ba. Tổng sáu cộng ba trừ ba bằng sáu, khớp." },
          { html: R`Thay cột 1 bởi $b$, khai triển theo cột 2:$$\det A_1=\begin{vmatrix}8&1&1\\3&1&2\\11&1&4\end{vmatrix}=10+21-13=18$$`,
            say: "Định thức A một: thay cột một bằng tám, ba, mười một. Khai triển theo cột hai toàn số một. Bỏ dòng một cột hai: ba nhân bốn trừ hai nhân mười một, bằng trừ mười, dấu trừ ra cộng mười. Bỏ dòng hai cột hai: tám nhân bốn trừ một nhân mười một, bằng hai mươi mốt. Bỏ dòng ba cột hai: tám nhân hai trừ một nhân ba, bằng mười ba, dấu trừ ra trừ mười ba. Tổng mười cộng hai mươi mốt trừ mười ba bằng mười tám." },
          { html: R`Thay cột 2 bởi $b$, khai triển theo cột 2 (các số $8,3,11$):$$\det A_2=\begin{vmatrix}1&8&1\\-1&3&2\\1&11&4\end{vmatrix}=48+9-33=24$$`,
            say: "Định thức A hai: thay cột hai bằng tám, ba, mười một. Khai triển theo chính cột này. Số tám đứng ở vị trí dòng một cột hai, dấu trừ; định thức con là trừ một nhân bốn trừ hai nhân một, bằng trừ sáu; vậy số hạng là tám nhân sáu, bằng bốn mươi tám. Số ba: định thức con bằng một nhân bốn trừ một nhân một, bằng ba, ra chín. Số mười một: dấu trừ, định thức con bằng ba, ra trừ ba mươi ba. Tổng bốn mươi tám cộng chín trừ ba mươi ba bằng hai mươi bốn." },
          { html: R`Thay cột 3 bởi $b$, khai triển theo cột 2 (toàn số 1):$$\det A_3=\begin{vmatrix}1&1&8\\-1&1&3\\1&1&11\end{vmatrix}=14+3-11=6$$`,
            say: "Định thức A ba: thay cột ba bằng tám, ba, mười một. Cột hai vẫn toàn số một. Bỏ dòng một cột hai: trừ một nhân mười một trừ ba nhân một, bằng trừ mười bốn, dấu trừ ra cộng mười bốn. Bỏ dòng hai cột hai: một nhân mười một trừ tám nhân một, bằng ba. Bỏ dòng ba cột hai: một nhân ba trừ tám nhân trừ một, bằng mười một, dấu trừ ra trừ mười một. Tổng mười bốn cộng ba trừ mười một bằng sáu." },
          { html: R`$$c_1=\frac{18}{6}=3,\qquad c_2=\frac{24}{6}=4,\qquad c_3=\frac{6}{6}=1$$<div class="callout">Trùng cách 1: $(3,\ 4,\ 1)$.</div>`,
            say: "Chia cho định thức sáu: c một bằng mười tám chia sáu, bằng ba. c hai bằng hai mươi bốn chia sáu, bằng bốn. c ba bằng sáu chia sáu, bằng một. Kết quả trùng với cách một. Nhưng em thấy cách này phải tính bốn định thức cấp ba, mất khoảng năm phút, trong khi cách một chỉ ba phút." },
          { html: R`<div class="box warn"><span class="lbl">Ghi nhớ</span>Vì $A$ luôn là <b>Vandermonde của các số mũ $\lambda_i$</b>, hệ <b>luôn có nghiệm duy nhất</b> khi các $\lambda_i$ đôi một khác nhau — đề không thể “vô nghiệm”.</div>`,
            say: "Một điều đáng ghi nhớ: vì ma trận hệ số luôn là Vandermonde của các số mũ lam đa, nên khi các số mũ đôi một khác nhau, định thức khác không, và hệ luôn có nghiệm duy nhất. Nói cách khác, với đề dạng này, em không cần lo hệ vô nghiệm hay vô số nghiệm. Nếu giải ra mâu thuẫn thì em đã tính sai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>a)</td><td>1. Lập hệ, khử</td><td>Ch. II §3.5</td><td>≈ 2 phút</td></tr><tr><td>a)</td><td>2. Cramer</td><td>Ch. V §4.2</td><td>≈ 2 phút</td></tr><tr><td>b)</td><td>1. Lập hệ, khử</td><td>Ch. II §3.5</td><td>≈ 3 phút</td></tr><tr><td>b)</td><td>2. Cramer (Vandermonde)</td><td>Ch. V §4.2</td><td>≈ 5 phút</td></tr></table>`,
            say: "Bảng so sánh. Câu a: lập hệ rồi khử khoảng hai phút, Cramer cũng khoảng hai phút, vì chỉ có hai định thức cấp hai nhỏ. Câu b: lập hệ rồi khử khoảng ba phút, nhờ phép trừ D ba trừ D một rất đẹp. Cramer khoảng năm phút vì phải tính bốn định thức cấp ba. Em thấy ma trận càng lớn thì Cramer càng chậm." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Cả hai ý: <b>Cách 1</b> (lập hệ rồi khử). Ở b) nhận ra ngay $D_3-D_1$ khử cả $c_1$ lẫn $c_2$ (hai phương trình có hệ số $c_1,c_2$ giống nhau).</div>`,
            say: "Cho bài này, cách tối ưu là cách một cho cả hai câu: lập hệ rồi khử. Mấu chốt ở câu b là nhìn ra phép D ba trừ D một khử được cả c một lẫn c hai, vì hai phương trình có hệ số của c một và c hai giống nhau, do e mũ trừ x và e mũ x có số mũ lần lượt là trừ một và một, và bình phương của chúng bằng nhau. Nhìn ra điều này, em giải xong câu b trong ba phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Hệ $2\times2$, $3\times3$ số đẹp ⇒ <b>khử Gauss</b>.<br>② Cramer chỉ khi định thức dễ (Vandermonde, nhiều số 0) hoặc đề <b>bắt</b> dùng định thức.<br>③ Luôn <b>thử lại</b> bằng các điều kiện đề cho.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: hệ hai ẩn hay ba ẩn mà số đẹp thì khử Gauss, nhanh và ít sai. Hai: Cramer chỉ nên dùng khi định thức tính dễ, như Vandermonde hoặc nhiều số không, hoặc khi đề bắt buộc dùng định thức. Ba: luôn thử lại bằng chính các điều kiện của đề, vì chỉ mất mười giây mà biết ngay đúng hay sai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Viết hệ ngay, không cần đạo hàm dài</span>Với $f=\sum c_ie^{\lambda_ix}$: dòng $k$ của hệ là $\ \sum c_i\lambda_i^{\,k}=f^{(k)}(0)$.<br>b) $\lambda=-1,1,2$: $\ (1,1,1)$, $(-1,1,2)$, $(1,1,4)$.</div>`,
            say: "Mẹo thứ nhất, viết hệ gần như ngay lập tức. Nếu f bằng tổng c i e mũ lam đa i x, thì phương trình thứ k là tổng c i nhân lam đa i mũ k bằng đạo hàm cấp k của f tại không. Với câu b, các số mũ là trừ một, một, hai, nên dòng một là một, một, một; dòng hai là chính các số mũ, trừ một, một, hai; dòng ba là bình phương: một, một, bốn. Em viết thẳng ma trận mà không cần đạo hàm từng số hạng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>b) Tính ngược: $f''(0)=3+4+4\cdot1=11$ ✔.<br>Đáp số đúng phải thỏa <b>cả ba</b> điều kiện gốc; chỉ cần một điều kiện lệch là có nhầm ở đâu đó.</div>`,
            say: "Mẹo thứ hai, thử lại trong mười giây. Thay ba hằng số vừa tìm vào từng điều kiện gốc. Ví dụ f hai phẩy của không bằng ba cộng bốn cộng bốn nhân một, bằng mười một, đúng. Một đáp số đúng phải thỏa mãn cả ba điều kiện, chỉ cần một điều kiện sai là có nhầm lẫn ở đâu đó." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Quên thừa số $k$: đạo hàm $e^{2x}$ là $2e^{2x}$, không phải $e^{2x}$.<br>② Sai dấu: $(e^{-x})'=-e^{-x}$ nhưng $(e^{-x})''=+e^{-x}$.<br>③ Tưởng $e^{0}=0$ (đúng là $1$).<br>④ Lập hệ rồi giải sai dấu ở $D_2+D_1$ (hệ số $c_1$ là $-1$ và $1$).</div>`,
            say: "Các bẫy hay gặp. Một: quên thừa số k khi đạo hàm, đạo hàm của e mũ hai x là hai e mũ hai x chứ không phải e mũ hai x. Hai: sai dấu với số mũ âm, đạo hàm cấp một của e mũ trừ x là trừ e mũ trừ x, nhưng đạo hàm cấp hai lại là cộng. Ba: tưởng e mũ không bằng không, thực ra bằng một. Bốn: khi khử, em chọn D hai cộng D một chứ không trừ, vì hệ số c một đối nhau; em đọc chậm hệ số trước khi chọn phép toán." },
          { html: R`<div class="callout">Xem thêm <b>video Dạng 14</b> để thấy cùng kỹ thuật “mỗi điều kiện là một phương trình tuyến tính theo hằng số” áp dụng cho đa thức nội suy và các dạng khác.</div>`,
            say: "Cuối cùng, nếu em muốn thấy kỹ thuật này tổng quát hơn, mỗi điều kiện là một phương trình tuyến tính theo các hằng số cần tìm, hãy xem video Dạng mười bốn. Ở đó có thêm đa thức nội suy và nhiều ví dụ khác. Bài tiếp theo của chương, Bài ba mươi ba, dùng đúng kỹ thuật này với đa thức bậc ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 32", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Kết quả</b></td></tr><tr><td>a)</td><td>$c_1=2,\ c_2=1$</td></tr><tr><td>b)</td><td>$c_1=3,\ c_2=4,\ c_3=1$</td></tr></table>$$f(x)=2e^{2x}+e^{3x}\quad\text{(a)}$$$$f(x)=3e^{-x}+4e^{x}+e^{2x}\quad\text{(b)}$$`,
            say: "Tóm tắt đáp số Bài ba mươi hai. Câu a: c một bằng hai, c hai bằng một, nên f của x bằng hai e mũ hai x cộng e mũ ba x. Câu b: c một bằng ba, c hai bằng bốn, c ba bằng một, nên f của x bằng ba e mũ trừ x, cộng bốn e mũ x, cộng e mũ hai x." },
          { html: R`<div class="callout">🎯 Đề thi: đạo hàm đủ cấp → thay $x=0$ ($e^0=1$) → hệ tuyến tính theo $c_i$ → <b>khử Gauss</b> → thử lại. Nhớ: hệ số dòng $k$ là $\lambda_i^{\,k}$ (ma trận Vandermonde).</div>`,
            say: "Chiến lược thi cho dạng này. Đạo hàm đủ cấp mà đề cho, thay x bằng không, nhớ e mũ không bằng một, lập hệ tuyến tính theo các hằng số, giải bằng khử Gauss, rồi thử lại bằng các điều kiện ban đầu. Nhớ hệ số của dòng k là lam đa mũ k, ma trận Vandermonde, nên hệ luôn có nghiệm duy nhất khi các số mũ khác nhau. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
