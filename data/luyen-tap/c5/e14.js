/* Video giải bài — Chương 5, e14: Bài 14 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e14"] = {
    id: "g-e14", title: "Bài 14 — năm ma trận chứa tham số x: khi nào khả nghịch, tìm ma trận ngược", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 14 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Với giá trị <b>thực</b> nào của $x$ thì các ma trận sau khả nghịch? Tính ma trận ngược trong các trường hợp đó.<br>1) $\begin{pmatrix}x&1\\-1&x\end{pmatrix}$ 2) $\begin{pmatrix}2&x\\x&2\end{pmatrix}$<br>3) $\begin{pmatrix}2&x&0\\-x&2&x\\0&-x&2\end{pmatrix}$<br>4) $\begin{pmatrix}1&x&x^2\\1&1&1\\1&3&9\end{pmatrix}$<br>5) $\begin{pmatrix}\sin x&0&\cos x\\0&1&0\\-\cos x&0&\sin x\end{pmatrix}$</div>`,
            say: "Chào em. Đây là video giải Bài mười bốn của giáo trình, chương năm. Đề cho năm ma trận chứa tham số x, hai ma trận cấp hai và ba ma trận cấp ba. Với mỗi ma trận, hỏi với giá trị thực nào của x thì khả nghịch, và tính ma trận nghịch đảo khi đó. Đây là video dài nhất của chương, nên thầy sẽ đi thật có tổ chức." },
          { html: R`<div class="chips"><span class="chip c1">Tham số $x$ <b>thực</b></span><span class="chip c2">5 ma trận, mỗi ý 2 việc</span><span class="chip c3">Điều kiện + $A^{-1}$ theo $x$</span></div><div class="callout">Ý 1, 2: cấp 2 · Ý 3, 4: cấp 3 · Ý 5: dạng sin, cos. Mỗi ý giải <b>trọn</b> bằng cách tối ưu, rồi nhắc cách còn lại.</div>`,
            say: "Thầy gạch chân. Một: x là số thực, chữ này sẽ quyết định ở ý một, ý ba và ý năm. Hai: mỗi ý đòi hai việc, điều kiện của x và ma trận nghịch đảo viết theo x. Ý một và ý hai là cấp hai, ý ba và ý bốn là cấp ba có tham số, ý năm có sin và cos. Ở mỗi ý, thầy giải trọn bằng cách tối ưu, rồi nhắc ngắn các cách còn lại." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 và ba cách cho cả bài", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 11 — ma trận chứa tham số</span>$\det$ → phân tích nhân tử → loại nghiệm → $A^{-1}=\dfrac1{\det A}\operatorname{adj}A$.</div><div class="chips"><span class="chip c1">Cách 1: phụ hợp — Ch. V §4.1</span><span class="chip c2">Cách 2: Gauss–Jordan — Ch. II</span><span class="chip c3">Cách 3: mẹo từng ý (liên hợp, trực giao)</span></div>`,
            say: "Bài này thuộc dạng mười một: ma trận chứa tham số. Quy trình chung, thứ tự bắt buộc: tính định thức, phân tích nhân tử, loại nghiệm, rồi mới viết ma trận nghịch đảo bằng một chia định thức nhân ma trận phụ hợp. Cách một là phụ hợp của chương năm. Cách hai là Gauss Jordan của chương hai, nhưng với tham số rất dễ sai. Cách ba là các mẹo riêng, như nhân liên hợp ở ý một và hai, ma trận trực giao ở ý năm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho năm ý", scenes: [
        { title: "Mệnh đề 4.1, phụ hợp, Vandermonde", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1</span>$A$ khả nghịch $\iff\det A\neq0$. Khi đó $A^{-1}=\dfrac1{\det A}\operatorname{adj}A$, với $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$ và $\operatorname{adj}A={}^t(\tilde a_{ij})$.</div><div class="box thm"><span class="lbl">Ch. V §3.2</span>Khai triển $\det$ theo dòng (cột) có nhiều số 0.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục bốn chấm một: ma trận vuông khả nghịch khi và chỉ khi định thức khác không, và khi đó ma trận nghịch đảo bằng một chia định thức nhân ma trận phụ hợp. Phần phụ đại số là trừ một mũ i cộng j nhân định thức con, và adj A là chuyển vị của bảng này. Ở mục ba chấm hai, ta còn khai triển định thức theo dòng hoặc cột có nhiều số không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — Vandermonde</span>$\det\begin{pmatrix}1&t_1&t_1^2\\1&t_2&t_2^2\\1&t_3&t_3^2\end{pmatrix}=(t_2-t_1)(t_3-t_1)(t_3-t_2)$.</div><div class="box def"><span class="lbl">Ch. 0 — thực</span>$x$ thực ⇒ $x^2\ge0$ ⇒ $x^2+1>0$, $x^2+2>0$.</div>`,
            say: "Lý thuyết thứ hai, chương năm, mục hai chấm hai: định thức Vandermonde cấp ba, với các dòng là một, t, t bình phương, bằng t hai trừ t một, nhân t ba trừ t một, nhân t ba trừ t hai. Và kiến thức chương không: x thực thì x bình phương không âm, nên x bình phương cộng một và x bình phương cộng hai luôn dương. Các chi tiết còn lại, thầy nhắc ngay ở từng ý." }
        ]}
      ]},

      /* ================= Ý 1 ================= */
      { sec: "Ý 1) — Cách 1: phụ hợp cấp 2 (≈ 2 phút)", title: "Ma trận (x 1; −1 x): det = x² + 1 > 0", scenes: [
        { title: "Ý 1) — phụ hợp và nhân liên hợp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý 1)</span>$A=\begin{pmatrix}x&1\\-1&x\end{pmatrix}$: tính $\det A$, kết luận về $x$ thực, rồi viết $A^{-1}$.</div>`,
            say: "Ý một. Em hãy dừng video và thử làm theo cách phụ hợp trước: tính định thức, kết luận về x thực, rồi viết ma trận nghịch đảo bằng công thức cấp hai. Sau đó thử lại bằng cách thay x bằng không.", wait: 60 },
          { html: R`$$\det A=x\cdot x-1\cdot(-1)=x^2+1$$<div class="callout">$x$ thực ⇒ $x^2\ge0$ ⇒ $x^2+1\ge1>0$. Vậy $A$ khả nghịch với <b>mọi $x$ thực</b>.</div>`,
            say: "Định thức bằng x nhân x trừ một nhân trừ một, tức x bình phương cộng một. Vì x là số thực nên x bình phương không âm, suy ra x bình phương cộng một lớn hơn hoặc bằng một, luôn dương, không bao giờ bằng không. Vậy A khả nghịch với mọi x thực. Chữ thực rất quan trọng: nếu x phức thì x bằng i làm định thức bằng không." },
          { html: R`Đổi chỗ đường chéo $(x,x)$, đổi dấu ngoài đường chéo $(1,-1)\to(-1,1)$:$$A^{-1}=\frac1{x^2+1}\begin{pmatrix}x&-1\\1&x\end{pmatrix}$$<div class="callout">Thử $x=0$: $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $A^{-1}=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ ✔ ($AA^{-1}=I$).</div>`,
            say: "Theo công thức cấp hai: đường chéo là x và x, đổi chỗ vẫn như cũ. Hai phần tử ngoài đường chéo là một và trừ một, đổi dấu thành trừ một và một. Ma trận nghịch đảo bằng một chia x bình phương cộng một nhân ma trận x, trừ một; một, x. Thử x bằng không: A là không, một; trừ một, không, ma trận nghịch đảo không, trừ một; một, không, nhân nhau ra I." },
          { html: R`<div class="box ex"><span class="lbl">Cách 2 (mẹo, ≈ 1 phút) — nhân liên hợp</span>$A=xI+J$, $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $J^2=-I$:$$(xI+J)(xI-J)=x^2I-J^2=(x^2+1)I$$⇒ $A^{-1}=\dfrac{xI-J}{x^2+1}$ ✔ — giống $\dfrac1{a+bi}=\dfrac{a-bi}{a^2+b^2}$.</div>`,
            say: "Cách hai, mẹo nhân liên hợp, đã học ở dạng mười một. Tách A bằng x I cộng J, trong đó J là không, một; trừ một, không, và J bình phương bằng trừ I. Tích x I cộng J nhân x I trừ J bằng x bình phương I trừ J bình phương, tức x bình phương cộng một nhân I. Suy ra ma trận nghịch đảo là x I trừ J chia x bình phương cộng một, đúng kết quả trên. Giống hệt công thức nghịch đảo của số phức." }
        ]}
      ]},

      /* ================= Ý 2 ================= */
      { sec: "Ý 2) — Cách 1: phụ hợp cấp 2 (đã giảng kỹ ở Dạng 11)", title: "Ma trận (2 x; x 2): det = 4 − x², x ≠ ±2", scenes: [
        { title: "Ý 2) — nhắc nhanh", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý 2)</span>$A=\begin{pmatrix}2&x\\x&2\end{pmatrix}$: điều kiện của $x$ và $A^{-1}$ (đã làm kỹ trong video Dạng 11).</div>`,
            say: "Ý hai. Ý này trùng ví dụ mẫu của dạng mười một, đã giảng rất kỹ ở video đó, nên ở đây thầy đi nhanh. Em hãy dừng video và thử làm trước: điều kiện của x và ma trận nghịch đảo.", wait: 60 },
          { html: R`$$\det A=4-x^2=(2-x)(2+x)$$<div class="callout">$\det A=0\iff x=\pm2$. Vậy $A$ khả nghịch $\iff x\neq2$ và $x\neq-2$.</div>`,
            say: "Định thức bằng hai nhân hai trừ x nhân x, tức bốn trừ x bình phương, bằng hai trừ x nhân hai cộng x. Định thức bằng không khi và chỉ khi x bằng hai hoặc x bằng trừ hai. Vậy ma trận khả nghịch khi và chỉ khi x khác hai và x khác trừ hai. Chú ý: ở ý này khác ý một, định thức là hiệu nên có nghiệm thực." },
          { html: R`$$A^{-1}=\frac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}\quad(x\neq\pm2)$$<div class="callout">Cách 2 (≈ 1 phút): $A=2I+xK$, $K^2=I$ ⇒ $(2I+xK)(2I-xK)=(4-x^2)I$; thử $x=0$: $\frac12I$ ✔.</div>`,
            say: "Ma trận nghịch đảo bằng một chia bốn trừ x bình phương nhân ma trận hai, trừ x; trừ x, hai, với x khác hai và khác trừ hai. Cách khác: tách A bằng hai I cộng x K với K bình phương bằng I, rồi nhân liên hợp, ra ngay bốn trừ x bình phương nhân I. Thử x bằng không cho một nửa I, đúng. Cách làm đầy đủ ba cách em xem lại video Dạng mười một." }
        ]}
      ]},

      /* ================= Ý 3 ================= */
      { sec: "Ý 3) — Cách 1: phụ hợp giữ tham số (≈ 8 phút)", title: "Ma trận cấp 3: det = 4(x² + 2) > 0", scenes: [
        { title: "Ý 3) — det theo dòng 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý 3)</span>$A=\begin{pmatrix}2&x&0\\-x&2&x\\0&-x&2\end{pmatrix}$: khai triển $\det$ theo dòng 1, kết luận về $x$ thực, lập bảng 9 phần phụ, chuyển vị, chia cho $\det$.</div>`,
            say: "Ý ba, cấp ba có tham số. Em hãy dừng video và thử làm trước theo cách phụ hợp: khai triển định thức theo dòng một, kết luận về x thực, lập bảng chín phần phụ đại số, chuyển vị, rồi chia cho định thức. Chia một lần ở cuối.", wait: 60 },
          { html: R`Khai triển theo dòng 1 (có số $0$ ở ô $(1,3)$):$$\det A=2\begin{vmatrix}2&x\\-x&2\end{vmatrix}-x\begin{vmatrix}-x&x\\0&2\end{vmatrix}+0$$`,
            say: "Khai triển theo dòng một, vì ô thứ ba của dòng một là số không, nên chỉ còn hai số hạng. Số hạng thứ nhất: hai nhân định thức con bỏ dòng một cột một, đó là hai, x; trừ x, hai. Số hạng thứ hai, mang dấu trừ do vị trí một hai: x nhân định thức con bỏ dòng một cột hai, đó là trừ x, x; không, hai." },
          { html: R`$$\begin{vmatrix}2&x\\-x&2\end{vmatrix}=4+x^2,\qquad\begin{vmatrix}-x&x\\0&2\end{vmatrix}=-2x$$$$\det A=2(4+x^2)-x(-2x)=4x^2+8$$`,
            say: "Tính hai định thức con. Cái thứ nhất: hai nhân hai trừ x nhân trừ x, bằng bốn cộng x bình phương. Cái thứ hai: trừ x nhân hai trừ x nhân không, bằng trừ hai x. Vậy định thức bằng hai nhân bốn cộng x bình phương, trừ x nhân trừ hai x. Tức tám cộng hai x bình phương, cộng hai x bình phương, bằng bốn x bình phương cộng tám." },
          { html: R`$$\det A=4(x^2+2)$$<div class="callout">$x$ thực ⇒ $x^2+2\ge2>0$ ⇒ $\det A\ge8>0$. Vậy $A$ khả nghịch với <b>mọi $x$ thực</b>.</div>`,
            say: "Đặt nhân tử chung bốn: định thức bằng bốn nhân x bình phương cộng hai. Với x thực, x bình phương không âm, nên x bình phương cộng hai lớn hơn hoặc bằng hai, và định thức lớn hơn hoặc bằng tám, luôn dương. Vậy A khả nghịch với mọi x thực. Lại nhấn mạnh chữ thực: nếu x phức thì x bằng i căn hai làm định thức bằng không." }
        ]},
        { title: "Ý 3) — bảng phần phụ, adj và ma trận ngược", kind: "practice", steps: [
          { html: R`Hàng 1 của bảng phần phụ:$$\tilde a_{11}=\begin{vmatrix}2&x\\-x&2\end{vmatrix}=x^2+4$$$$\tilde a_{12}=-\begin{vmatrix}-x&x\\0&2\end{vmatrix}=2x$$$$\tilde a_{13}=\begin{vmatrix}-x&2\\0&-x\end{vmatrix}=x^2$$`,
            say: "Hàng một của bảng phần phụ. A ngã một một bằng định thức hai, x; trừ x, hai, là x bình phương cộng bốn. A ngã một hai: dấu trừ nhân định thức trừ x, x; không, hai, bằng trừ nhân trừ hai x, được hai x. A ngã một ba: bỏ dòng một và cột ba, còn trừ x, hai; không, trừ x, định thức bằng x bình phương, dấu cộng." },
          { html: R`Hàng 2:$$\tilde a_{21}=-\begin{vmatrix}x&0\\-x&2\end{vmatrix}=-2x$$$$\tilde a_{22}=\begin{vmatrix}2&0\\0&2\end{vmatrix}=4$$$$\tilde a_{23}=-\begin{vmatrix}2&x\\0&-x\end{vmatrix}=2x$$`,
            say: "Hàng hai. A ngã hai một: bỏ dòng hai cột một, còn x, không; trừ x, hai, định thức hai x, dấu trừ nên được trừ hai x. A ngã hai hai: còn hai, không; không, hai, định thức bằng bốn. A ngã hai ba: còn hai, x; không, trừ x, định thức trừ hai x, dấu trừ nên được cộng hai x." },
          { html: R`Hàng 3:$$\tilde a_{31}=\begin{vmatrix}x&0\\2&x\end{vmatrix}=x^2$$$$\tilde a_{32}=-\begin{vmatrix}2&0\\-x&x\end{vmatrix}=-2x$$$$\tilde a_{33}=\begin{vmatrix}2&x\\-x&2\end{vmatrix}=x^2+4$$`,
            say: "Hàng ba. A ngã ba một: bỏ dòng ba cột một, còn x, không; hai, x, định thức x bình phương. A ngã ba hai: còn hai, không; trừ x, x, định thức hai x, dấu trừ nên được trừ hai x. A ngã ba ba: còn hai, x; trừ x, hai, định thức bốn cộng x bình phương. Kiểm các dấu bàn cờ ở ô một hai, hai một, hai ba, ba hai: đều mang dấu trừ." },
          { html: R`Chuyển vị bảng $(\tilde a_{ij})$ (hàng thành cột):$$\operatorname{adj}A=\begin{pmatrix}x^2+4&-2x&x^2\\2x&4&-2x\\x^2&2x&x^2+4\end{pmatrix}$$<div class="callout">Đã kiểm bằng SymPy. Kiểm tay: dòng 1 của $A$ × cột 1 của adj $=2(x^2+4)+x\cdot2x=4x^2+8=\det A$ ✔.</div>`,
            say: "Chuyển vị bảng phần phụ để được adj A: hàng một của bảng thành cột một, và cứ thế. Ta được ma trận x bình phương cộng bốn, trừ hai x, x bình phương; hai x, bốn, trừ hai x; x bình phương, hai x, x bình phương cộng bốn. Kiểm nhanh: dòng một của A nhân cột một của adj A bằng hai nhân x bình phương cộng bốn, cộng x nhân hai x, bằng bốn x bình phương cộng tám, đúng bằng định thức." },
          { html: R`$$A^{-1}=\frac1{4(x^2+2)}\operatorname{adj}A\quad\text{với mọi }x\text{ thực}$$<div class="callout">Dòng 1: $\dfrac{1}{4(x^2+2)}\,(x^2+4,\ -2x,\ x^2)$<br>Dòng 2: $\dfrac{1}{4(x^2+2)}\,(2x,\ 4,\ -2x)$<br>Dòng 3: $\dfrac{1}{4(x^2+2)}\,(x^2,\ 2x,\ x^2+4)$</div>`,
            say: "Ma trận nghịch đảo bằng adj A chia cho bốn nhân x bình phương cộng hai, với mọi x thực. Viết theo từng dòng cho dễ đọc. Dòng một: x bình phương cộng bốn, trừ hai x, x bình phương, tất cả chia bốn nhân x bình phương cộng hai. Dòng hai: hai x, bốn, trừ hai x. Dòng ba: x bình phương, hai x, x bình phương cộng bốn. Thử x bằng không: adj bằng bốn I, chia tám, được một nửa I, đúng với A bằng hai I." },
          { html: R`<div class="box warn"><span class="lbl">Cách 2 — Gauss–Jordan có tham số (≈ 15 phút, không khuyên)</span>Phải chia cho $2$, rồi cho biểu thức như $2+\frac{x^2}2$, và xét riêng từng trường hợp. Dài gấp đôi, dễ thiếu trường hợp. Chỉ dùng khi đề bắt buộc.</div>`,
            say: "Còn Gauss Jordan có tham số thì sao? Làm được, nhưng phải chia cho các biểu thức chứa x như hai cộng x bình phương phần hai, và xét riêng từng trường hợp. Cách này dài gấp đôi, khoảng mười lăm phút, rất dễ thiếu trường hợp, nên thầy không khuyên dùng. Ở ý này, phụ hợp tốn khoảng tám phút nhưng chắc chắn hơn nhiều." }
        ]}
      ]},

      /* ================= Ý 4 ================= */
      { sec: "Ý 4) — Cách 1: Vandermonde + phụ hợp (≈ 8 phút)", title: "Ma trận (1 x x²; 1 1 1; 1 3 9): det = 2(x − 1)(x − 3)", scenes: [
        { title: "Ý 4) — nhận ra Vandermonde", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý 4)</span>$A=\begin{pmatrix}1&x&x^2\\1&1&1\\1&3&9\end{pmatrix}$: mỗi dòng có dạng gì? Đọc $\det A$ bằng công thức Vandermonde, rồi lập bảng phần phụ.</div>`,
            say: "Ý bốn. Em hãy dừng video và thử làm trước. Gợi ý của đề: hãy nhìn mỗi dòng của ma trận có dạng gì, đọc định thức bằng công thức Vandermonde, rồi mới lập bảng phần phụ để tìm ma trận nghịch đảo.", wait: 60 },
          { html: R`Mỗi dòng có dạng $(1,t,t^2)$:<div class="chips"><span class="chip c1">Dòng 1: $t=x$</span><span class="chip c2">Dòng 2: $(1,1,1^2)$, $t=1$</span><span class="chip c3">Dòng 3: $(1,3,3^2)$, $t=3$</span></div><div class="callout">$A$ là ma trận Vandermonde của $x,\ 1,\ 3$.</div>`,
            say: "Nhìn từng dòng. Dòng một là một, x, x bình phương, tức một, t, t bình phương với t bằng x. Dòng hai là một, một, một, viết là một, một, một bình phương, tức t bằng một. Dòng ba là một, ba, chín, viết là một, ba, ba bình phương, tức t bằng ba. Vậy A là ma trận Vandermonde của ba số x, một và ba, theo thứ tự đó." },
          { html: R`$$\det A=(t_2-t_1)(t_3-t_1)(t_3-t_2)=(1-x)(3-x)(3-1)$$$$\det A=2(1-x)(3-x)=2(x-1)(x-3)$$`,
            say: "Áp dụng công thức với t một bằng x, t hai bằng một, t ba bằng ba. Ta có một trừ x, nhân ba trừ x, nhân ba trừ một, tức hai. Đổi dấu cả hai thừa số đầu, hai lần đổi dấu triệt tiêu, nên định thức bằng hai nhân x trừ một nhân x trừ ba. Thử x bằng không: định thức bằng sáu, và hai nhân trừ một nhân trừ ba cũng bằng sáu, khớp." },
          { html: R`<div class="box pf"><span class="lbl">Kiểm không cần nhớ công thức</span>$D_2-D_1$, $D_3-D_1$: các dòng $(0,\,1-x,\,1-x^2)$, $(0,\,3-x,\,9-x^2)$. Đưa $(1-x)$ và $(3-x)$ ra: $\det A=(1-x)(3-x)\begin{vmatrix}1&1+x\\1&3+x\end{vmatrix}=(1-x)(3-x)\cdot2$ ✔.</div>`,
            say: "Nếu em quên công thức Vandermonde thì vẫn tính được. Trừ dòng một khỏi dòng hai và dòng ba, được hai dòng có số không ở cột một: không, một trừ x, một trừ x bình phương; và không, ba trừ x, chín trừ x bình phương. Đưa thừa số một trừ x và ba trừ x ra ngoài, còn lại định thức cấp hai một, một cộng x; một, ba cộng x bằng hai. Vậy định thức bằng hai nhân một trừ x nhân ba trừ x, trùng kết quả." },
          { html: R`$\det A=0\iff x=1$ hoặc $x=3$.<div class="box sum"><span class="lbl">Điều kiện ý 4)</span>$A$ khả nghịch $\iff x\neq1$ và $x\neq3$.</div>`,
            say: "Định thức bằng không khi và chỉ khi một trong hai thừa số x trừ một, x trừ ba bằng không, tức x bằng một hoặc x bằng ba. Điều này cũng dễ hiểu: khi x bằng một thì dòng một bằng dòng hai, khi x bằng ba thì dòng một bằng dòng ba, hai dòng bằng nhau thì định thức bằng không. Vậy A khả nghịch khi và chỉ khi x khác một và x khác ba." }
        ]},
        { title: "Ý 4) — bảng phần phụ, adj và ma trận ngược", kind: "practice", steps: [
          { html: R`Hàng 1 (bỏ dòng 1):$$\tilde a_{11}=\begin{vmatrix}1&1\\3&9\end{vmatrix}=6$$$$\tilde a_{12}=-\begin{vmatrix}1&1\\1&9\end{vmatrix}=-8$$$$\tilde a_{13}=\begin{vmatrix}1&1\\1&3\end{vmatrix}=2$$`,
            say: "Hàng một của bảng phần phụ, bỏ dòng một. A ngã một một: bỏ cột một, còn một, một; ba, chín, định thức chín trừ ba bằng sáu. A ngã một hai: bỏ cột hai, còn một, một; một, chín, định thức tám, dấu trừ nên được trừ tám. A ngã một ba: bỏ cột ba, còn một, một; một, ba, định thức hai." },
          { html: R`Hàng 2 (bỏ dòng 2):$$\tilde a_{21}=-\begin{vmatrix}x&x^2\\3&9\end{vmatrix}=3x^2-9x$$$$\tilde a_{22}=\begin{vmatrix}1&x^2\\1&9\end{vmatrix}=9-x^2$$$$\tilde a_{23}=-\begin{vmatrix}1&x\\1&3\end{vmatrix}=x-3$$`,
            say: "Hàng hai, bỏ dòng hai. A ngã hai một: bỏ cột một, còn x, x bình phương; ba, chín. Định thức chín x trừ ba x bình phương, dấu trừ nên được ba x bình phương trừ chín x. A ngã hai hai: còn một, x bình phương; một, chín, định thức chín trừ x bình phương. A ngã hai ba: còn một, x; một, ba, định thức ba trừ x, dấu trừ nên được x trừ ba." },
          { html: R`Hàng 3 (bỏ dòng 3):$$\tilde a_{31}=\begin{vmatrix}x&x^2\\1&1\end{vmatrix}=x-x^2$$$$\tilde a_{32}=-\begin{vmatrix}1&x^2\\1&1\end{vmatrix}=x^2-1$$$$\tilde a_{33}=\begin{vmatrix}1&x\\1&1\end{vmatrix}=1-x$$`,
            say: "Hàng ba, bỏ dòng ba. A ngã ba một: còn x, x bình phương; một, một, định thức x trừ x bình phương. A ngã ba hai: còn một, x bình phương; một, một, định thức một trừ x bình phương, dấu trừ nên được x bình phương trừ một. A ngã ba ba: còn một, x; một, một, định thức một trừ x." },
          { html: R`Chuyển vị bảng phần phụ:$$\operatorname{adj}A=\begin{pmatrix}6&3x^2-9x&x-x^2\\-8&9-x^2&x^2-1\\2&x-3&1-x\end{pmatrix}$$<div class="callout">Đã kiểm bằng SymPy. Bảng gốc <b>không đối xứng</b> (hàng 1 là $6,-8,2$, cột 1 là $6,\ 3x^2-9x,\ x-x^2$) nên quên chuyển vị sẽ lộ ngay.</div>`,
            say: "Chuyển vị: hàng một của bảng, sáu, trừ tám, hai, thành cột một của adj A. Ta được ma trận sáu, ba x bình phương trừ chín x, x trừ x bình phương; trừ tám, chín trừ x bình phương, x bình phương trừ một; hai, x trừ ba, một trừ x. Chú ý bảng gốc không đối xứng, nên nếu quên chuyển vị thì kết quả sẽ sai, và phép kiểm bên dưới sẽ phát hiện ra ngay." },
          { html: R`$$A^{-1}=\frac1{2(x-1)(x-3)}\operatorname{adj}A\quad(x\neq1,\ x\neq3)$$<div class="box sum"><span class="lbl">Kiểm 20 giây</span>Dòng 2 của $A$ $(1,1,1)$ × cột 1 của adj: $6-8+2=0$ ✔ (ngoài đường chéo).<br>Dòng 2 × cột 2: $3x^2-9x+9-x^2+x-3=2x^2-8x+6=2(x-1)(x-3)$ ✔ $=\det A$.</div>`,
            say: "Ma trận nghịch đảo bằng adj A chia hai nhân x trừ một nhân x trừ ba, với x khác một và khác ba. Kiểm bằng cách nhân A với adj A phải ra định thức nhân I. Dòng hai của A là một, một, một nhân cột một của adj A: sáu trừ tám cộng hai bằng không, đúng ô ngoài đường chéo. Dòng hai nhân cột hai: cộng ba biểu thức lại được hai x bình phương trừ tám x cộng sáu, bằng hai nhân x trừ một nhân x trừ ba, đúng bằng định thức." },
          { html: R`<div class="box warn"><span class="lbl">Cách 2 — Gauss–Jordan có tham số (≈ 15 phút, không khuyên)</span>Phải chia cho $1-x$, $3-x$… và xét riêng $x=1$, $x=3$ ngay từ đầu. Dài gấp đôi, dễ thiếu trường hợp.</div><div class="callout">Phụ hợp: chỉ chia một lần cho $\det A$ ở cuối.</div>`,
            say: "Cách hai, Gauss Jordan, cần chia cho một trừ x, ba trừ x và các biểu thức tương tự, và phải xét riêng x bằng một, x bằng ba ngay từ đầu. Khoảng mười lăm phút, gấp đôi cách phụ hợp, và rất dễ thiếu trường hợp. Vì vậy với ma trận cấp ba có tham số, cách một vẫn là cách tối ưu." }
        ]}
      ]},

      /* ================= Ý 5 ================= */
      { sec: "Ý 5) — Cách 1: A⁻¹ bằng chuyển vị của A (≈ 1 phút)", title: "Ma trận sin, cos: det = 1, A⁻¹ = chuyển vị của A", scenes: [
        { title: "Ý 5) — det, nhận ra cột chuẩn tắc, chứng minh ᵗA·A = I", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý 5)</span>$A=\begin{pmatrix}\sin x&0&\cos x\\0&1&0\\-\cos x&0&\sin x\end{pmatrix}$: khai triển $\det$ theo dòng 2. Rồi thử tính $\,{}^tA\,A$.</div>`,
            say: "Ý năm, ma trận chứa sin và cos. Em hãy dừng video và thử làm trước. Khai triển định thức theo dòng hai, vì chỉ có một số khác không. Sau đó thử nhân ma trận chuyển vị của A với A xem được gì.", wait: 60 },
          { html: R`Dòng 2 chỉ có $a_{22}=1$ (dấu $+$):$$\det A=1\cdot\begin{vmatrix}\sin x&\cos x\\-\cos x&\sin x\end{vmatrix}=\sin^2x+\cos^2x=1$$<div class="callout">$\det A=1\neq0$ với <b>mọi $x$ thực</b> (Ch. 0: $\sin^2x+\cos^2x=1$).</div>`,
            say: "Dòng hai chỉ có một phần tử khác không, là a hai hai bằng một, ở vị trí hai hai nên mang dấu cộng. Định thức bằng một nhân định thức con bỏ dòng hai và cột hai, đó là sin x, cos x; trừ cos x, sin x, bằng sin bình phương cộng cos bình phương, bằng một. Vậy định thức bằng một, khác không, với mọi x thực. A khả nghịch với mọi x." },
          { html: R`<div class="box ex"><span class="lbl">Nhận ra cột chuẩn tắc (Ch. I)</span>Cột 1 $(\sin x,0,-\cos x)$: độ dài$^2=1$. Cột 3 $(\cos x,0,\sin x)$: độ dài$^2=1$. Cột 2 $(0,1,0)$: độ dài $1$.<br>Tích vô hướng cột 1 · cột 3 $=\sin x\cos x-\cos x\sin x=0$.</div>`,
            say: "Bây giờ nhận ra cấu trúc đặc biệt. Cột một là sin x, không, trừ cos x, độ dài bình phương bằng sin bình phương cộng cos bình phương bằng một. Cột ba là cos x, không, sin x, độ dài bình phương cũng bằng một. Cột hai là không, một, không, độ dài một. Tích vô hướng của cột một và cột ba bằng sin x cos x trừ cos x sin x bằng không; các cặp cột khác cũng có tích bằng không vì có số không. Các cột có độ dài một và đôi một vuông góc." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình</span>Khái niệm “ma trận <b>trực giao</b>” (cột có độ dài 1, đôi một vuông góc) không có trong giáo trình. Vì vậy phải <b>chứng minh</b> $\,{}^tAA=I$ bằng phép nhân ma trận (Ch. II), không được viết “vì $A$ trực giao”.</div>`,
            say: "Một lưu ý quan trọng. Khái niệm ma trận trực giao, tức các cột có độ dài một và đôi một vuông góc, không có trong giáo trình. Vì vậy trong bài thi, em không được viết vì A là ma trận trực giao nên nghịch đảo bằng chuyển vị. Em phải chứng minh trực tiếp bằng phép nhân ma trận ở chương hai rằng chuyển vị của A nhân A bằng I. Đây chỉ cần một phép nhân." },
          { html: R`$$\,{}^tA=\begin{pmatrix}\sin x&0&-\cos x\\0&1&0\\\cos x&0&\sin x\end{pmatrix}$$<div class="callout">Dòng $i$ của $\,{}^tA$ = cột $i$ của $A$. Ô $(i,j)$ của $\,{}^tA\,A$ = <b>cột $i$ · cột $j$</b> của $A$.</div>`,
            say: "Chuyển vị của A: dòng i của chuyển vị chính là cột i của A. Dòng một là sin x, không, trừ cos x. Dòng hai là không, một, không. Dòng ba là cos x, không, sin x. Khi nhân chuyển vị của A với A, ô dòng i cột j là dòng i của chuyển vị nhân cột j của A, tức tích vô hướng của cột i và cột j của A." }
        ]},
        { title: "Ý 5) — kết luận và kiểm bằng phụ hợp", kind: "practice", steps: [
          { html: R`$$\,{}^tA\,A=\begin{pmatrix}\sin^2x+\cos^2x&0&\sin x\cos x-\cos x\sin x\\0&1&0\\\cos x\sin x-\sin x\cos x&0&\cos^2x+\sin^2x\end{pmatrix}=I$$`,
            say: "Nhân ra. Ô một một: sin bình phương cộng cos bình phương bằng một. Ô một ba: sin x cos x trừ cos x sin x bằng không. Ô ba một: cos x sin x trừ sin x cos x bằng không. Ô ba ba: cos bình phương cộng sin bình phương bằng một. Ô hai hai bằng một, các ô còn lại bằng không vì có số không. Vậy chuyển vị của A nhân A bằng ma trận đơn vị I." },
          { html: R`$\,{}^tA\,A=I$, $A$ vuông ⇒ $\,{}^tA$ là ma trận ngược của $A$ (Ch. II):$$A^{-1}=\,{}^tA=\begin{pmatrix}\sin x&0&-\cos x\\0&1&0\\\cos x&0&\sin x\end{pmatrix}$$<div class="callout">Với mọi $x$ thực. Ý nghĩa hình học: $A$ là phép quay quanh trục $Oy$ (mặt phẳng $Oxz$), $A^{-1}$ là quay ngược lại.</div>`,
            say: "Vì A vuông và chuyển vị của A nhân A bằng I, theo chương hai, chuyển vị của A chính là ma trận nghịch đảo của A. Vậy ma trận nghịch đảo là sin x, không, trừ cos x; không, một, không; cos x, không, sin x, với mọi x thực. Ý nghĩa hình học: A là phép quay trong mặt phẳng Oxz, quanh trục Oy, nên phép ngược lại là quay lại một góc đối, và ma trận của nó chính là chuyển vị." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm bằng phụ hợp (Cách 2, ≈ 5 phút)</span>$\det A=1$. $\tilde a_{11}=\sin x$, $\tilde a_{13}=\cos x$, $\tilde a_{22}=1$, $\tilde a_{31}=-\cos x$, $\tilde a_{33}=\sin x$; các phần phụ còn lại bằng $0$.<br>$\operatorname{adj}A={}^t(\tilde a_{ij})=\begin{pmatrix}\sin x&0&-\cos x\\0&1&0\\\cos x&0&\sin x\end{pmatrix}={}^tA$ ✔</div>`,
            say: "Kiểm lại bằng phụ hợp, mất khoảng năm phút. Định thức bằng một, nên ma trận nghịch đảo chính là adj A. Các phần phụ khác không là: a ngã một một bằng sin x, a ngã một ba bằng cos x, a ngã hai hai bằng một, a ngã ba một bằng trừ cos x, a ngã ba ba bằng sin x; các phần phụ còn lại bằng không. Chuyển vị bảng này ta được đúng chuyển vị của A, khớp hoàn toàn với kết quả của cách trực giao." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Nên chọn</b></td><td><b>Cách khác</b></td><td><b>Thời gian</b></td></tr><tr><td>1)</td><td>phụ hợp 2×2</td><td>nhân liên hợp $J^2=-I$</td><td>2 / 1 phút</td></tr><tr><td>2)</td><td>phụ hợp 2×2</td><td>nhân liên hợp $K^2=I$</td><td>2 / 1 phút</td></tr><tr><td>3)</td><td>phụ hợp</td><td>Gauss–Jordan</td><td>8 / 15 phút</td></tr><tr><td>4)</td><td>Vandermonde + phụ hợp</td><td>Gauss–Jordan</td><td>8 / 15 phút</td></tr><tr><td>5)</td><td>$A^{-1}={}^tA$</td><td>phụ hợp</td><td>1 / 5 phút</td></tr></table>`,
            say: "Bảng so sánh năm ý. Ý một và hai: phụ hợp cấp hai mất khoảng hai phút, nhân liên hợp khoảng một phút. Ý ba và ý bốn: phụ hợp khoảng tám phút, Gauss Jordan có tham số khoảng mười lăm phút. Ý năm: ma trận trực giao chỉ khoảng một phút, nhưng phải kèm chứng minh chuyển vị A nhân A bằng I, còn phụ hợp mất khoảng năm phút nên dùng để kiểm." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Cấp 2 ⇒ công thức $2\times2$ (hoặc nhân liên hợp). Cấp 3 có tham số ⇒ <b>phụ hợp</b>, chia <b>một lần</b> cho $\det$ ở cuối. Có sin/cos, cột chuẩn tắc ⇒ $A^{-1}={}^tA$ <b>kèm</b> $\,{}^tAA=I$.</div>`,
            say: "Cho bài này. Ma trận cấp hai: dùng ngay công thức cấp hai, hoặc nhân liên hợp nếu nhìn ra dạng a I cộng b K. Ma trận cấp ba có tham số: dùng phụ hợp, chia một lần cho định thức ở cuối, và ở ý bốn dùng thêm Vandermonde để đọc ngay định thức. Ma trận có sin và cos với cột chuẩn tắc: dùng nghịch đảo bằng chuyển vị, nhưng nhớ ghi một dòng chứng minh chuyển vị A nhân A bằng I." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Thứ tự: $\det$ → nhân tử → loại nghiệm → $A^{-1}$.<br>② Tham số ở nhiều ô ⇒ không dùng Gauss–Jordan trừ khi đề bắt buộc.<br>③ Luôn ghi “$x$ thực” khi dùng $x^2+k>0$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: giữ thứ tự định thức, phân tích nhân tử, loại nghiệm, rồi mới viết ma trận ngược. Hai: tham số xuất hiện ở nhiều ô thì đừng dùng Gauss Jordan, trừ khi đề bắt buộc. Ba: mỗi lần dùng x bình phương cộng số dương lớn hơn không, hãy ghi rõ x là số thực." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: thay $x=0$</span>Ý 3) $x=0$: $A=2I$, công thức $\dfrac18\cdot4I=\frac12I$ ✔.<br>Ý 4) $x=0$: $\det=6$ và $2(0-1)(0-3)=6$ ✔.<br>Ý 5) $x=0$: $A=\begin{pmatrix}0&0&1\\0&1&0\\-1&0&0\end{pmatrix}$, $\det=1$ ✔.</div>`,
            say: "Mẹo thử lại bằng x bằng không, mười giây. Ý ba: A bằng hai I, công thức cho một phần tám nhân bốn I, bằng một nửa I, đúng. Ý bốn: định thức bằng sáu, và công thức hai nhân x trừ một nhân x trừ ba tại x bằng không là hai nhân trừ một nhân trừ ba, cũng bằng sáu, đúng. Ý năm: A là các dòng không, không, một; không, một, không; trừ một, không, không, định thức bằng một." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>$x^2+1$, $x^2+2$: <b>tổng</b> với số dương ⇒ khả nghịch mọi $x$ thực. $4-x^2$, $x^2-4x+3$: <b>hiệu</b> ⇒ có nghiệm thực ⇒ loại.<br>Dòng có dạng $(1,t,t^2)$ ⇒ <b>Vandermonde</b>, đọc ngay $\det$ không khai triển.<br>Cột sin/cos có $\sin^2+\cos^2=1$ ⇒ nghĩ đến $A^{-1}={}^tA$.</div>`,
            say: "Mẹo nhìn nhanh. Định thức dạng x bình phương cộng số dương, như x bình phương cộng một hay cộng hai, thì luôn dương với x thực, nên ma trận khả nghịch với mọi x. Dạng hiệu như bốn trừ x bình phương thì có nghiệm thực và phải loại. Các dòng có dạng một, t, t bình phương là Vandermonde, đọc ngay định thức. Cột chứa sin và cos có tổng bình phương bằng một thì nghĩ đến nghịch đảo bằng chuyển vị." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Quên chuyển vị khi lập $\operatorname{adj}A$ (ý 3, 4: bảng phần phụ không đối xứng nên kiểm sẽ lộ).<br>② Quên chữ “thực” ở ý 1, 3, 5.<br>③ Viết $A^{-1}={}^tA$ chỉ vì “ma trận trực giao” mà không chứng minh $\,{}^tAA=I$.<br>④ Ý 4: viết $(x-1)(x-3)$ thành $(1-x)(3-x)$ nhưng quên hệ số $2$.</div>`,
            say: "Các bẫy hay gặp. Một: quên chuyển vị khi lập ma trận phụ hợp, ở ý ba và ý bốn. Bảng phần phụ không đối xứng nên phép kiểm nhân ma trận sẽ phát hiện ngay. Hai: quên chữ thực ở ý một, ba và năm. Ba: viết ma trận nghịch đảo bằng chuyển vị chỉ vì A là ma trận trực giao mà không chứng minh, trong khi khái niệm này nằm ngoài giáo trình. Bốn: ở ý bốn, quên hệ số hai trong định thức Vandermonde." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 14", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>$\det$</b></td><td><b>Khả nghịch</b></td></tr><tr><td>1)</td><td>$x^2+1$</td><td>mọi $x$</td></tr><tr><td>2)</td><td>$4-x^2$</td><td>$x\neq\pm2$</td></tr><tr><td>3)</td><td>$4(x^2+2)$</td><td>mọi $x$</td></tr><tr><td>4)</td><td>$2(x-1)(x-3)$</td><td>$x\neq1,3$</td></tr><tr><td>5)</td><td>$1$</td><td>mọi $x$</td></tr></table><div class="callout">$A^{-1}=\frac1{\det A}\operatorname{adj}A$ (ý 1–4); ý 5: $A^{-1}={}^tA$. “$x$” luôn là số thực.</div>`,
            say: "Tóm tắt đáp số Bài mười bốn. Ý một: định thức x bình phương cộng một, khả nghịch với mọi x. Ý hai: bốn trừ x bình phương, khả nghịch khi x khác hai và khác trừ hai. Ý ba: bốn nhân x bình phương cộng hai, khả nghịch với mọi x. Ý bốn: hai nhân x trừ một nhân x trừ ba, khả nghịch khi x khác một và khác ba. Ý năm: định thức bằng một, khả nghịch với mọi x. Ma trận nghịch đảo của ý một đến bốn là adj A chia cho định thức, ý năm là chuyển vị của A." },
          { html: R`<div class="callout">🎯 Đề thi: <b>$\det$ → nhân tử → loại nghiệm → $A^{-1}=\frac1{\det A}\operatorname{adj}A$</b>; chia cho biểu thức chứa $x$ một lần ở cuối. Cấp 2: công thức hoặc nhân liên hợp; sin/cos: $\,{}^tA$ + chứng minh $\,{}^tAA=I$. Thử bằng $x=0$.</div>`,
            say: "Chiến lược thi cho dạng này. Luôn theo thứ tự: tính định thức, phân tích nhân tử, loại nghiệm, rồi dùng công thức phụ hợp, chỉ chia cho biểu thức chứa x một lần ở cuối. Cấp hai thì dùng công thức hoặc nhân liên hợp. Có sin và cos với cột chuẩn tắc thì dùng chuyển vị, kèm chứng minh. Cuối cùng thử lại bằng x bằng không trong mười giây. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
