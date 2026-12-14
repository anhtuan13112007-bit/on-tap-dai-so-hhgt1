/* Video giải bài — Chương 5, d11: Dạng 11 — ví dụ mẫu (ma trận chứa tham số) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d11"] = {
    id: "g-d11", title: "Dạng 11 — ma trận chứa tham số: khi nào khả nghịch, tìm ma trận ngược (ba cách)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 11 — ví dụ mẫu (Bài 14, ý 2)</h3><div class="box q"><span class="lbl">Đề bài</span>Với giá trị <b>thực</b> nào của $x$ thì ma trận $$A=\begin{pmatrix}2&x\\x&2\end{pmatrix}$$ khả nghịch? Tính ma trận ngược trong các trường hợp đó.</div>`,
            say: "Chào em. Đây là video về dạng mười một của chương năm: ma trận chứa tham số. Ví dụ mẫu trùng với ý hai của Bài mười bốn trong giáo trình. Đề cho ma trận A cấp hai gồm các dòng: hai, x; x, hai. Hỏi với giá trị thực nào của x thì A khả nghịch, rồi tính ma trận nghịch đảo trong các trường hợp đó. Video này dạy cả dạng, không chỉ riêng ví dụ." },
          { html: R`<div class="chips"><span class="chip c1">Ma trận có chữ $x$ (tham số)</span><span class="chip c2">$x$ là số thực</span><span class="chip c3">Hai việc: điều kiện + $A^{-1}$</span></div><div class="callout">Đáp số phải gồm: <b>(i)</b> tập các giá trị $x$ để $A$ khả nghịch; <b>(ii)</b> công thức $A^{-1}$ theo $x$.</div>`,
            say: "Thầy gạch chân ba điều. Một: trong ma trận có chữ x, gọi là tham số, nên đáp số sẽ phụ thuộc x. Hai: x là số thực, chữ thực này quan trọng ở nhiều bài cùng dạng. Ba: đề đòi hai việc. Việc thứ nhất là tìm các giá trị của x để A khả nghịch. Việc thứ hai là viết ma trận nghịch đảo, và chỉ cần viết cho những giá trị x đã tìm được ở việc thứ nhất." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra Dạng 11 và quy trình ba bước", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 11 — khi nào nhận ra</span>Ma trận vuông có tham số $x,m,\dots$; đề hỏi “<b>khi nào khả nghịch</b>” và/hoặc “<b>tính ma trận ngược</b>”.</div><div class="chips"><span class="chip c1">Cách 1: phụ hợp — Ch. V §4.1</span><span class="chip c2">Cách 2: Gauss–Jordan — Ch. II</span><span class="chip c3">Cách 3: nhân liên hợp — Ch. II</span></div>`,
            say: "Nhận diện. Dấu hiệu của dạng mười một: ma trận vuông có chứa tham số, và đề hỏi khi nào khả nghịch, hoặc yêu cầu tính ma trận ngược. Với ví dụ này ta có ba cách. Cách một: ma trận phụ hợp, chương năm, mục bốn chấm một. Cách hai: Gauss Jordan có tham số, của chương hai. Cách ba: mẹo nhân liên hợp, dùng phép nhân ma trận của chương hai, nhìn giống như phép nhân liên hợp của số phức." },
          { html: R`<div class="step"><b class="n">1</b><span>Tính $\det A$ theo tham số, <b>phân tích thành nhân tử</b>.</span></div><div class="step"><b class="n">2</b><span>$A$ khả nghịch $\iff\det A\neq0$ (Mệnh đề 4.1) ⇒ <b>loại các nghiệm</b>.</span></div><div class="step"><b class="n">3</b><span>Với các giá trị còn lại: $A^{-1}=\dfrac1{\det A}\operatorname{adj}A$.</span></div>`,
            say: "Đây là ba bước chung của cả dạng, và thứ tự là bắt buộc. Bước một: tính định thức theo tham số và phân tích thành nhân tử. Bước hai: A khả nghịch khi và chỉ khi định thức khác không, theo Mệnh đề bốn chấm một, rồi loại các giá trị làm định thức bằng không. Bước ba: chỉ khi đó mới được viết A nghịch đảo bằng một chia định thức nhân ma trận phụ hợp, giữ nguyên tham số. Không được viết công thức ma trận ngược trước khi biết định thức khác không." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Mệnh đề 4.1, công thức 2×2, Gauss–Jordan, phép nhân ma trận", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1 — Mệnh đề 4.1</span>$A$ vuông khả nghịch $\iff\det A\neq0$.</div><div class="box def"><span class="lbl">Ch. 0 — đa thức</span>Tích bằng 0 $\iff$ một thừa số bằng 0. Ví dụ $a^2-b^2=(a-b)(a+b)$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục bốn chấm một, Mệnh đề bốn chấm một: ma trận vuông A khả nghịch khi và chỉ khi định thức của A khác không. Kèm theo là kiến thức đa thức ở chương không: một tích bằng không khi và chỉ khi có một thừa số bằng không, và hằng đẳng thức a bình phương trừ b bình phương bằng a trừ b nhân a cộng b. Hai điều này giúp ta tìm ra nghiệm của định thức." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1 — công thức cấp 2</span>$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $\det A=ad-bc\neq0$:$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$</div><div class="callout">Đổi chỗ hai phần tử <b>đường chéo</b>, đổi dấu hai phần tử <b>ngoài đường chéo</b>, chia cho $\det$.</div>`,
            say: "Lý thuyết thứ hai, chương năm, công thức ma trận nghịch đảo cấp hai. Với A gồm các dòng a, b; c, d và định thức a d trừ b c khác không, ma trận nghịch đảo bằng một chia định thức nhân ma trận d, trừ b; trừ c, a. Cách nhớ: đổi chỗ hai phần tử đường chéo, đổi dấu hai phần tử ngoài đường chéo, rồi chia cho định thức. Đây chính là công thức phụ hợp trong trường hợp cấp hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Gauss–Jordan</span>$(A\mid I)\to(I\mid A^{-1})$. Các phép: nhân dòng với $\lambda\neq0$; cộng bội của dòng khác vào một dòng; đổi chỗ dòng.</div><div class="callout">Có tham số: $\lambda$ có thể là <b>biểu thức chứa $x$</b> — phải chắc nó $\neq0$ trước khi chia!</div>`,
            say: "Lý thuyết thứ ba, chương hai, phép khử Gauss Jordan: ghép A với I, biến đổi dòng đưa khối trái thành I thì khối phải là A nghịch đảo. Phép nhân một dòng với số lambda chỉ được làm khi lambda khác không. Khi có tham số, lambda có thể là một biểu thức chứa x, và nó có thể bằng không với một vài giá trị của x. Vì vậy trước mỗi lần chia cho biểu thức chứa x, ta phải xét xem giá trị nào của x làm nó bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — phép nhân ma trận</span>$A,B$ vuông, $AB=cI$ với số $c\neq0$ ⇒ $A$ khả nghịch và $A^{-1}=\dfrac1cB$.</div><div class="box def"><span class="lbl">Ma trận $K$</span>$K=\begin{pmatrix}0&1\\1&0\end{pmatrix}$: $\ K^2=I$.</div>`,
            say: "Lý thuyết thứ tư, chương hai, phép nhân ma trận. Nếu A nhân B bằng c nhân I, với c là số khác không, thì A khả nghịch và ma trận nghịch đảo của A bằng một chia c nhân B. Thật vậy, A nhân B chia c bằng I. Ta cũng cần ma trận K gồm các dòng không, một; một, không. Nhân K với chính nó: dòng một nhân cột một bằng không nhân không cộng một nhân một bằng một, các ô khác tính tương tự, ta được K bình phương bằng I." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ma trận phụ hợp", title: "Công thức cấp 2 giữ tham số (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước: det, nhân tử, loại nghiệm, A⁻¹", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det A$ theo $x$, phân tích thành nhân tử, chỉ ra các $x$ phải loại. Rồi viết $A^{-1}$ bằng công thức cấp 2. Cuối cùng thử bằng $x=0$.</div>`,
            say: "Cách một, ma trận phụ hợp. Em hãy dừng video và thử làm theo cách này trước. Hãy làm đúng ba bước của dạng: tính định thức theo x và phân tích thành nhân tử, chỉ ra các giá trị của x phải loại, rồi viết ma trận nghịch đảo bằng công thức cấp hai. Cuối cùng thử lại kết quả bằng cách thay x bằng không.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>Định thức:</span></div>$$\det A=2\cdot2-x\cdot x=4-x^2$$`,
            say: "Bước một, tính định thức. Định thức của ma trận cấp hai bằng tích hai phần tử đường chéo chính trừ tích hai phần tử đường chéo phụ. Đường chéo chính là hai và hai, tích bằng bốn. Đường chéo phụ là x và x, tích bằng x bình phương. Vậy định thức của A bằng bốn trừ x bình phương." },
          { html: R`<div class="step"><b class="n">B1</b><span>Phân tích thành nhân tử: $a^2-b^2=(a-b)(a+b)$ với $a=2,\ b=x$.</span></div>$$4-x^2=(2-x)(2+x)$$`,
            say: "Vẫn bước một: phân tích thành nhân tử. Bốn là hai bình phương, nên bốn trừ x bình phương là hiệu hai bình phương, bằng hai trừ x nhân hai cộng x. Việc phân tích này rất quan trọng vì nó cho ta thấy ngay các giá trị của x làm định thức bằng không, mà không phải giải phương trình bậc hai." },
          { html: R`<div class="step"><b class="n">B2</b><span>$\det A=0\iff 2-x=0$ hoặc $2+x=0\iff x=2$ hoặc $x=-2$.</span></div><div class="box sum"><span class="lbl">Điều kiện</span>$A$ khả nghịch $\iff x\neq2$ và $x\neq-2$.</div>`,
            say: "Bước hai, loại nghiệm. Tích hai trừ x nhân hai cộng x bằng không khi và chỉ khi hai trừ x bằng không, tức x bằng hai, hoặc hai cộng x bằng không, tức x bằng trừ hai. Theo Mệnh đề bốn chấm một, A khả nghịch khi và chỉ khi định thức khác không, nghĩa là x khác hai và x khác trừ hai. Đó là đáp số cho việc thứ nhất." },
          { html: R`<div class="step"><b class="n">B3</b><span>Ma trận phụ hợp (cấp 2): đổi chỗ đường chéo, đổi dấu ngoài đường chéo.</span></div>$$\operatorname{adj}A=\begin{pmatrix}2&-x\\-x&2\end{pmatrix}$$`,
            say: "Bước ba, viết ma trận phụ hợp. Với ma trận hai, x; x, hai: hai phần tử đường chéo cùng bằng hai, đổi chỗ vẫn là hai và hai. Hai phần tử ngoài đường chéo cùng bằng x, đổi dấu thành trừ x và trừ x. Vậy ma trận phụ hợp có các dòng hai, trừ x; trừ x, hai. Ở đây không có chuyển vị gì phải lo, vì ma trận đối xứng." },
          { html: R`<div class="step"><b class="n">B3</b><span>Chia một lần, ở cuối cùng, cho $\det A$ (đã biết $\neq0$):</span></div>$$A^{-1}=\frac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}\quad(x\neq\pm2)$$`,
            say: "Cuối cùng, ma trận nghịch đảo bằng một chia bốn trừ x bình phương nhân ma trận hai, trừ x; trừ x, hai, với x khác hai và khác trừ hai. Chú ý: ta chia cho biểu thức chứa x đúng một lần, ở bước cuối, và lúc đó đã biết chắc biểu thức này khác không. Đây là ưu điểm lớn nhất của cách phụ hợp so với Gauss Jordan." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm tra $AA^{-1}=I$ (ô dòng 1)</span>Dòng 1 × cột 1: $\dfrac{2\cdot2+x\cdot(-x)}{4-x^2}=\dfrac{4-x^2}{4-x^2}=1$ ✔<br>Dòng 1 × cột 2: $\dfrac{2\cdot(-x)+x\cdot2}{4-x^2}=0$ ✔</div><div class="callout">Thử $x=0$: $A=2I$, $A^{-1}=\frac12I$; công thức cho $\frac14\begin{pmatrix}2&0\\0&2\end{pmatrix}=\frac12I$ ✔.</div>`,
            say: "Kiểm tra. Dòng một của A nhân cột một của ma trận nghịch đảo: hai nhân hai cộng x nhân trừ x, bằng bốn trừ x bình phương, chia cho bốn trừ x bình phương bằng một. Dòng một nhân cột hai: hai nhân trừ x cộng x nhân hai bằng không. Thử nhanh bằng x bằng không: A là hai lần I, ma trận nghịch đảo là một nửa I, và công thức cho một phần tư nhân hai I cũng bằng một nửa I. Khớp." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Gauss–Jordan có tham số", title: "Phải xét trường hợp trước khi chia (≈ 5 phút)", scenes: [
        { title: "Khử (A | I) với tham số x, từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khử $(A\mid I)\to(I\mid A^{-1})$. Để ý: <b>ở bước nào</b> ta phải chia cho một biểu thức chứa $x$? Khi đó cần xét trường hợp gì?</div>`,
            say: "Cách hai, Gauss Jordan có tham số. Em hãy dừng video và thử làm theo cách này trước. Ghép A với I rồi khử. Trong lúc làm, hãy để ý một điều: ở bước nào ta phải chia một dòng cho biểu thức chứa x, và khi đó em cần xét thêm trường hợp nào. Đây là điểm khiến cách này dễ sai nhất.", wait: 90 },
          { html: R`$$\left(\begin{array}{cc|cc}2&x&1&0\\x&2&0&1\end{array}\right)$$<div class="callout">Phần tử trụ thứ nhất là $2$ — một <b>hằng số</b> khác 0, chia được thoải mái.</div>`,
            say: "Ghép A với ma trận đơn vị, ta được ma trận hai, x, một, không; x, hai, không, một. Phần tử trụ thứ nhất là số hai, một hằng số khác không, nên ta chia dòng một cho hai mà không cần lo gì. May mắn là ma trận này có hằng số ở vị trí trụ thứ nhất." },
          { html: R`$D_1\to\frac12D_1$:$$\left(\begin{array}{cc|cc}1&\frac x2&\frac12&0\\x&2&0&1\end{array}\right)$$`,
            say: "Bước một, chia dòng một cho hai. Dòng một trở thành một, x phần hai, một phần hai, không. Dòng hai giữ nguyên là x, hai, không, một. Mỗi phần tử của dòng một đều được chia cho hai: hai chia hai bằng một, x chia hai là x phần hai, một chia hai là một phần hai, và không chia hai vẫn là không." },
          { html: R`$D_2\to D_2-xD_1$:$$\left(\begin{array}{cc|cc}1&\frac x2&\frac12&0\\0&\frac{4-x^2}2&-\frac x2&1\end{array}\right)$$<div class="callout">Phần tử $(2,2)$: $2-x\cdot\frac x2=\dfrac{4-x^2}2$.</div>`,
            say: "Bước hai, khử cột một. Dòng hai trừ x lần dòng một. Phần tử đầu: x trừ x nhân một bằng không. Phần tử thứ hai: hai trừ x nhân x phần hai, bằng hai trừ x bình phương phần hai, quy đồng là bốn trừ x bình phương, chia hai. Hai ô bên phải: không trừ x nhân một phần hai bằng trừ x phần hai, và một trừ x nhân không bằng một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy — xét trường hợp trước khi chia</span>Muốn chia dòng 2 cho $\frac{4-x^2}2$ thì phải có $4-x^2\neq0$.<br>Nếu $x=\pm2$: dòng 2 của khối trái là $(0,0)$ ⇒ không thể đưa khối trái về $I$ ⇒ <b>$A$ không khả nghịch</b>.</div>`,
            say: "Đây là chỗ bẫy. Để có trụ thứ hai bằng một, ta phải chia dòng hai cho bốn trừ x bình phương phần hai. Việc chia chỉ hợp lệ khi bốn trừ x bình phương khác không. Nếu x bằng hai hoặc trừ hai, dòng hai của khối trái toàn số không, ta không thể đưa khối trái về ma trận đơn vị, nên A không khả nghịch. Vậy phải tách riêng hai trường hợp này, rồi mới đi tiếp với x khác hai và khác trừ hai." },
          { html: R`Với $x\neq\pm2$, $D_2\to\dfrac2{4-x^2}D_2$:$$\left(\begin{array}{cc|cc}1&\frac x2&\frac12&0\\0&1&\frac{-x}{4-x^2}&\frac2{4-x^2}\end{array}\right)$$`,
            say: "Giả sử x khác hai và khác trừ hai. Nhân dòng hai với hai chia bốn trừ x bình phương. Ô trái được một. Ô bên phải thứ nhất: trừ x phần hai nhân hai chia bốn trừ x bình phương, bằng trừ x chia bốn trừ x bình phương. Ô bên phải thứ hai: một nhân hai chia bốn trừ x bình phương, bằng hai chia bốn trừ x bình phương." },
          { html: R`$D_1\to D_1-\frac x2D_2$. Ô $(1,1)$ bên phải:$$\frac12+\frac x2\cdot\frac x{4-x^2}=\frac{4-x^2+x^2}{2(4-x^2)}=\frac2{4-x^2}$$`,
            say: "Bước cuối, khử số x phần hai ở dòng một: dòng một trừ x phần hai lần dòng hai. Ô bên phải thứ nhất: một phần hai cộng x phần hai nhân x chia bốn trừ x bình phương. Quy đồng mẫu hai nhân bốn trừ x bình phương, tử số là bốn trừ x bình phương cộng x bình phương, bằng bốn. Rút gọn được hai chia bốn trừ x bình phương." },
          { html: R`Ô $(1,2)$ bên phải: $0-\dfrac x2\cdot\dfrac2{4-x^2}=\dfrac{-x}{4-x^2}$. Kết quả:$$\left(\begin{array}{cc|cc}1&0&\frac2{4-x^2}&\frac{-x}{4-x^2}\\0&1&\frac{-x}{4-x^2}&\frac2{4-x^2}\end{array}\right)$$<div class="callout">$A^{-1}=\dfrac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}$ ✔ — cùng kết quả cách 1, nhưng dài gấp đôi.</div>`,
            say: "Ô bên phải thứ hai của dòng một: không trừ x phần hai nhân hai chia bốn trừ x bình phương, bằng trừ x chia bốn trừ x bình phương. Khối trái là ma trận đơn vị, khối phải là ma trận nghịch đảo, đúng bằng kết quả của cách một. Nhưng cách này dài gấp đôi, đã phải rẽ nhánh xét x bằng hai và trừ hai, và nếu em quên bước rẽ nhánh đó thì bài làm bị trừ điểm." },
          { html: R`<div class="box warn"><span class="lbl">Cùng bẫy ở ma trận khác</span>Với $B=\begin{pmatrix}x&1\\-1&x\end{pmatrix}$ mà chọn trụ là $x$ thì phải chia cho $x$ — và phải xét $x=0$.<br>Nhưng $\det B=x^2+1=1\neq0$ khi $x=0$, nên $B$ vẫn <b>khả nghịch</b>: loại nhầm $x=0$ là sai.</div>`,
            say: "Một bẫy nữa của Gauss Jordan có tham số. Xét ma trận B gồm các dòng x, một; trừ một, x, đó là ý một của Bài mười bốn. Nếu chọn x làm trụ thì phải chia cho x và phải xét x bằng không. Nhưng khi x bằng không, định thức của B bằng một, khác không, nên B vẫn khả nghịch. Nếu em loại luôn x bằng không thì sẽ mất nghiệm. Muốn tránh, phải đổi trụ sang phần tử khác, thêm một lần rẽ nhánh nữa." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Nhân liên hợp A = 2I + xK", title: "Mẹo tách ma trận, K² = I (≈ 1 phút)", scenes: [
        { title: "Tách A = 2I + xK rồi nhân với 2I − xK", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $A=2I+xK$ với $K=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Tính $(2I+xK)(2I-xK)$ bằng $K^2=I$. Từ đó suy ra $A^{-1}$.</div>`,
            say: "Cách ba, mẹo nhân liên hợp. Em hãy dừng video và thử làm theo cách này trước. Hãy viết A bằng hai I cộng x K, trong đó K là ma trận không, một; một, không. Tính tích hai I cộng x K nhân hai I trừ x K, dùng K bình phương bằng I. Từ đó suy ra ma trận nghịch đảo của A. Gợi ý: giống phép nhân liên hợp của số phức.", wait: 60 },
          { html: R`$$A=\begin{pmatrix}2&0\\0&2\end{pmatrix}+\begin{pmatrix}0&x\\x&0\end{pmatrix}=2I+xK$$<div class="callout">Phần tử đường chéo $\to2I$; phần tử ngoài đường chéo $\to xK$.</div>`,
            say: "Tách A thành hai phần. Phần đường chéo là hai, không; không, hai, chính là hai I. Phần ngoài đường chéo là không, x; x, không, chính là x nhân K, vì K có hai số một ở đúng hai vị trí đó. Cộng lại ta được hai, x; x, hai, đúng bằng A. Vậy A bằng hai I cộng x K." },
          { html: R`$$(2I+xK)(2I-xK)=4I-2xK+2xK-x^2K^2$$<div class="callout">$I$ giao hoán với mọi ma trận ⇒ khai triển như $(a+b)(a-b)$; hai số hạng giữa triệt tiêu; $K^2=I$.</div>$$=4I-x^2I=(4-x^2)I$$`,
            say: "Nhân hai ma trận. Hai I nhân hai I bằng bốn I. Hai I nhân trừ x K bằng trừ hai x K. x K nhân hai I bằng cộng hai x K. x K nhân trừ x K bằng trừ x bình phương K bình phương. Hai số hạng giữa triệt tiêu, vì I giao hoán với mọi ma trận. Và K bình phương bằng I, nên tích bằng bốn I trừ x bình phương I, tức bốn trừ x bình phương nhân I." },
          { html: R`Nếu $4-x^2\neq0$: $A\cdot\dfrac{2I-xK}{4-x^2}=I$ ⇒$$A^{-1}=\frac{2I-xK}{4-x^2}=\frac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}$$`,
            say: "Nếu bốn trừ x bình phương khác không, chia hai vế cho số này, ta được A nhân hai I trừ x K chia bốn trừ x bình phương bằng I. Theo lý thuyết thứ tư, A khả nghịch và ma trận nghịch đảo là hai I trừ x K chia bốn trừ x bình phương. Viết ra ma trận: hai I trừ x K là hai, trừ x; trừ x, hai. Khớp với hai cách trước." },
          { html: R`<div class="box pf"><span class="lbl">Trường hợp $x=\pm2$</span>Khi đó $A(2I-xK)=0$ nhưng $2I-xK\neq0$ (có số 2 trên đường chéo). Nếu $A$ khả nghịch, nhân $A^{-1}$ vào trái ⇒ $2I-xK=0$: vô lý. Vậy $A$ <b>không khả nghịch</b>.</div>`,
            say: "Còn trường hợp x bằng hai hoặc trừ hai thì sao? Khi đó tích A nhân hai I trừ x K bằng ma trận không, nhưng hai I trừ x K khác ma trận không, vì có số hai trên đường chéo. Nếu A khả nghịch, nhân A nghịch đảo vào bên trái hai vế, ta được hai I trừ x K bằng không, vô lý. Vậy A không khả nghịch. Cách này cho cả điều kiện lẫn công thức trong khoảng một phút." },
          { html: R`<div class="box ex"><span class="lbl">Giống số phức</span>$\dfrac1{a+bi}=\dfrac{a-bi}{a^2+b^2}$, còn $A=aI+bK\Rightarrow A^{-1}=\dfrac{aI-bK}{a^2-b^2}$.<br>Với $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $J^2=-I$ ⇒ $(aI+bJ)^{-1}=\dfrac{aI-bJ}{a^2+b^2}$.</div>`,
            say: "Em để ý sự giống nhau với số phức: một chia a cộng b i bằng a trừ b i chia a bình phương cộng b bình phương. Với ma trận K có K bình phương bằng I, ta được a I cộng b K có nghịch đảo là a I trừ b K chia a bình phương trừ b bình phương, mẫu là hiệu. Còn với ma trận J gồm các dòng không, một; trừ một, không, thì J bình phương bằng trừ I, giống hệt số i, và mẫu sẽ là tổng a bình phương cộng b bình phương. Ta sẽ gặp điều này ở ý một của Bài mười bốn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Phụ hợp</td><td>Ch. V §4.1</td><td>≈ 2 phút</td><td>mọi ma trận có tham số</td></tr><tr><td>2. Gauss–Jordan</td><td>Ch. II</td><td>≈ 5 phút</td><td>đề yêu cầu / tham số chỉ ở vài ô</td></tr><tr><td>3. Nhân liên hợp</td><td>Ch. II</td><td>≈ 1 phút</td><td>dạng $aI+bK$, $aI+bJ$</td></tr></table>`,
            say: "Bảng so sánh. Cách một, phụ hợp, chương năm, khoảng hai phút, dùng được cho mọi ma trận có tham số. Cách hai, Gauss Jordan của chương hai, khoảng năm phút, dài vì phải xét trường hợp. Cách ba, nhân liên hợp, khoảng một phút, nhưng chỉ dùng được khi ma trận có dạng a I cộng b K, hoặc a I cộng b J. Cách ba là cách nhanh nhất cho ví dụ này." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> để trình bày trong bài thi: ngắn, chắc, chỉ chia một lần ở cuối. <b>Cách 3</b> là phép thử 1 phút để kiểm đáp số (hoặc để làm nhanh khi nhận ra $aI+bK$).</div>`,
            say: "Cho bài này, thầy khuyên chọn cách một để trình bày vào bài thi, vì ngắn, chắc, và chỉ chia cho biểu thức chứa x đúng một lần, ở bước cuối cùng. Cách ba là phép thử một phút rất hay: nếu em nhìn ra ma trận có dạng a I cộng b K thì viết luôn nghịch đảo, hoặc dùng để kiểm lại đáp số của cách một." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho Dạng 11</span>① Có tham số ⇒ <b>phụ hợp</b>, không chia cho biểu thức chứa tham số giữa chừng.<br>② Thứ tự: $\det$ → nhân tử → loại nghiệm → $A^{-1}$.<br>③ Gauss–Jordan chỉ khi đề bắt buộc, và nhớ xét từng trường hợp.</div>`,
            say: "Quy tắc chung cho mọi bài cùng dạng. Một: ma trận có tham số thì dùng ma trận phụ hợp, không chia cho biểu thức chứa tham số ở giữa chừng. Hai: giữ đúng thứ tự định thức, phân tích nhân tử, loại nghiệm, rồi mới viết ma trận ngược. Ba: chỉ dùng Gauss Jordan khi đề bắt buộc, và khi đó luôn nhớ xét riêng từng trường hợp làm biểu thức bằng không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: $x=0$</span>$x=0$: $A=2I\Rightarrow A^{-1}=\frac12I$. Công thức: $\frac1{4-0}\begin{pmatrix}2&0\\0&2\end{pmatrix}=\frac12I$ ✔.</div><div class="box sum"><span class="lbl">⚡ Thử lại 30 giây: $x=1$</span>$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $A^{-1}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$; ô $(1,1)$ của $AA^{-1}$: $\frac{4-1}3=1$ ✔.</div>`,
            say: "Mẹo thử lại thứ nhất, mười giây: thay x bằng không. Khi đó A bằng hai I, ma trận nghịch đảo phải là một nửa I, và công thức cho một phần bốn nhân hai I, cũng bằng một nửa I. Mẹo thứ hai, ba mươi giây: thay x bằng một. A là hai, một; một, hai, ma trận nghịch đảo theo công thức là một phần ba nhân hai, trừ một; trừ một, hai. Nhân dòng một với cột một được bốn trừ một chia ba bằng một. Đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Tham số thực — tổng hay hiệu?</span>$x^2+1>0$, $x^2+2>0$ với mọi $x$ <b>thực</b> ⇒ “khả nghịch với mọi $x$”.<br>$4-x^2$, $x^2-1$ là <b>hiệu</b> ⇒ có nghiệm thực ⇒ phải loại.</div><div class="callout">Nhớ ghi chữ “thực”: với $x$ phức thì $x^2+1=0$ có nghiệm $x=\pm i$.</div>`,
            say: "Mẹo nhìn nhanh thứ ba, về dạng của định thức. Nếu định thức là x bình phương cộng một số dương, như x bình phương cộng một, hay x bình phương cộng hai, thì với mọi x thực nó luôn dương, nên ma trận khả nghịch với mọi x. Nếu định thức là hiệu, như bốn trừ x bình phương, thì có nghiệm thực nên phải loại. Và nhớ ghi chữ thực, vì nếu x là số phức thì x bình phương cộng một có nghiệm là i và trừ i." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — thứ tự</span>Viết $A^{-1}=\dfrac1{4-x^2}(\dots)$ rồi mới nhắc “$x\neq\pm2$”, hoặc quên hẳn điều kiện ⇒ mất điểm. Hãy viết điều kiện <b>trước</b> công thức.</div><div class="box warn"><span class="lbl">Bẫy 2 — Gauss–Jordan</span>Chia cho biểu thức chứa $x$ mà không xét trường hợp bằng 0; hoặc loại nhầm nghiệm làm trụ bằng 0 nhưng $\det\neq0$.</div>`,
            say: "Hai bẫy. Bẫy thứ nhất, về thứ tự: nhiều bạn viết luôn công thức ma trận nghịch đảo có mẫu bốn trừ x bình phương, rồi quên điều kiện x khác hai và x khác trừ hai. Hãy tập thói quen viết điều kiện trước, công thức sau. Bẫy thứ hai, ở cách Gauss Jordan: chia cho biểu thức chứa x mà không xét trường hợp bằng không, hoặc ngược lại, loại nhầm một giá trị chỉ vì nó làm trụ bằng không trong khi định thức vẫn khác không." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 11", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết luận ví dụ</span>$\det A=4-x^2=(2-x)(2+x)$. $A$ khả nghịch $\iff x\neq\pm2$.$$A^{-1}=\frac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}$$</div><div class="callout">Ba cách: phụ hợp (chắc nhất) · Gauss–Jordan (phải xét trường hợp) · nhân liên hợp $A=2I+xK$, $K^2=I$ (nhanh nhất).</div>`,
            say: "Tóm tắt ví dụ. Định thức của A bằng bốn trừ x bình phương, bằng hai trừ x nhân hai cộng x. A khả nghịch khi và chỉ khi x khác hai và x khác trừ hai. Khi đó ma trận nghịch đảo bằng một chia bốn trừ x bình phương nhân ma trận hai, trừ x; trừ x, hai. Ba cách: phụ hợp là chắc nhất, Gauss Jordan phải xét trường hợp, và nhân liên hợp với A bằng hai I cộng x K là nhanh nhất." },
          { html: R`<div class="callout">🎯 Đề thi Dạng 11: <b>$\det$ → phân tích nhân tử → loại nghiệm → $A^{-1}=\frac1{\det A}\operatorname{adj}A$</b>. Chỉ chia cho biểu thức chứa tham số một lần ở cuối. Nhớ ghi “$x$ thực” và thử bằng $x=0$.</div>`,
            say: "Chiến lược thi cho cả dạng. Gặp ma trận có tham số, làm đúng bốn việc theo thứ tự: tính định thức, phân tích nhân tử, loại nghiệm, rồi dùng công thức phụ hợp. Chỉ chia cho biểu thức chứa tham số một lần ở cuối. Nhớ ghi chữ x thực khi nói x bình phương cộng số dương thì dương, và thử lại bằng x bằng không trong mười giây. Ở video sau, ta áp dụng cho cả năm ma trận của Bài mười bốn. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
