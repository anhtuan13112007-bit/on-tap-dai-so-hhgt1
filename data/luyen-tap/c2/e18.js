/* Video giải bài — Chương 2, e18: Bài 18 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e18"] = {
    id: "g-e18", title: "Bài 18 — hệ thức bậc hai cho ma trận cấp 2 và công thức ma trận ngược", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 18 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho ma trận vuông cấp 2 $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$.<br>a) Chứng minh $A^2-(a+d)A+(ad-bc)I=O$.<br>b) Suy ra nếu $ad-bc\neq0$ thì $A$ có ma trận ngược. Tính $A^{-1}$.</div>`,
            say: "Chào em. Đây là video giải Bài mười tám của giáo trình, chương hai. Đề cho ma trận cấp hai tổng quát với bốn chữ a, b, c, d. Câu a: chứng minh A bình phương trừ a cộng d nhân A, cộng a d trừ b c nhân I, bằng ma trận không. Câu b: suy ra nếu a d trừ b c khác không thì A có ma trận ngược, và tính nó. Đây là bài rất quan trọng, vì kết quả được dùng lại nhiều lần." },
          { html: R`<div class="chips"><span class="chip c1">Bốn chữ $a,b,c,d$ tổng quát</span><span class="chip c2">a) chứng minh — tính thẳng</span><span class="chip c3">b) “suy ra” từ a)</span></div><div class="callout">Điều kiện $ad-bc\neq0$ để <b>chia</b> được. Câu b) là <b>hệ quả</b> của câu a).</div>`,
            say: "Thầy gạch chân. Một: ma trận tổng quát với bốn chữ, nên mọi phép tính đều là phép tính với chữ, em phải cẩn thận từng ô. Hai: câu a là chứng minh một đẳng thức ma trận, tính thẳng được. Ba: câu b nói suy ra, nghĩa là dùng kết quả câu a, và điều kiện a d trừ b c khác không là để được phép chia. Ta sẽ làm câu a hai cách, câu b ba cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 và các cách cho từng câu", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 5 — ma trận ngược (hệ thức)</span>Có hệ thức $A^2+\dots=O$ với hệ số tự do $\neq0$ ⇒ $A\cdot(\dots)=I$ ⇒ $A^{-1}$.</div><div class="chips"><span class="chip c1">a) Tính thẳng — Ch. II §2.3</span><span class="chip c2">a) Theo từng cột</span></div><div class="chips"><span class="chip c3">b) Suy ra từ a) — §2.4</span><span class="chip c4">b) Phụ hợp — Ch. V §4.1</span><span class="chip c5">b) Gauss–Jordan — §3.7</span></div>`,
            say: "Bài này thuộc dạng năm: ma trận nghịch đảo từ hệ thức. Câu a có hai cách: tính thẳng cả ma trận bằng quy tắc dòng nhân cột, hoặc kiểm từng cột. Câu b có ba cách: suy ra từ câu a, đây là cách đề yêu cầu; dùng ma trận phụ hợp của chương năm; hoặc Gauss Jordan, để em thấy vì sao cách này không nên dùng với ma trận chứa chữ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho các cách", scenes: [
        { title: "Nhân ma trận, ma trận ngược", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — nhân ma trận</span>$(AB)_{ij}$ = <b>dòng $i$ của $A$ × cột $j$ của $B$</b>. Phép nhân phân phối với phép cộng, và $AI=IA=A$; số vô hướng đưa ra ngoài được: $(\lambda A)B=\lambda(AB)$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục hai chấm ba. Phần tử dòng i cột j của tích A B là dòng i của A nhân vô hướng với cột j của B. Phép nhân phân phối với phép cộng, nhân với I thì không đổi, và một số vô hướng đưa ra ngoài được. Ba tính chất cuối sẽ dùng nhiều ở câu b." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — ma trận ngược</span>$A$ khả nghịch nếu có $X$ với $AX=XA=I$; khi đó $X=A^{-1}$.</div><div class="callout">Cần $AX=I$ <b>và</b> $XA=I$. Nếu $X$ là đa thức của $A$ thì $AX=XA$, kiểm một phía là đủ.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm bốn. Ma trận A khả nghịch nếu có ma trận X sao cho A nhân X bằng X nhân A bằng I. Cần cả hai phía. Nhưng nếu X là một biểu thức theo A và I, như ở bài này, thì X giao hoán với A, nên A nhân X bằng X nhân A và em chỉ cần kiểm một phía rồi nói rõ lý do đó." }
        ]},
        { title: "Phụ hợp, Gauss–Jordan và tên gọi hệ thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1 — phụ hợp</span>$A^{-1}=\dfrac1{\det A}\operatorname{adj}A$, $\ \tilde a_{ij}=(-1)^{i+j}\det A_{ij}$, $\operatorname{adj}A={}^t(\tilde a_{ij})$.</div><div class="box thm"><span class="lbl">Ch. II §3.7 — Gauss–Jordan</span>$(A\mid I)\to(I\mid A^{-1})$ bằng biến đổi sơ cấp trên dòng.</div>`,
            say: "Lý thuyết cho hai cách còn lại của câu b. Chương năm mục bốn chấm một: ma trận nghịch đảo bằng một chia định thức nhân ma trận phụ hợp, trong đó phụ hợp là chuyển vị của bảng phần phụ đại số. Chương hai mục ba chấm bảy: Gauss Jordan, viết A cạnh I rồi biến đổi sơ cấp trên dòng cho đến khi bên trái thành I." },
          { html: R`<div class="box warn"><span class="lbl">Tên gọi ngoài giáo trình</span>Hệ thức ở a) là <b>định lý Cayley–Hamilton cho cấp 2</b>: $A^2-(\operatorname{tr}A)A+(\det A)I=O$, với vết $\operatorname{tr}A=a+d$. Tên này <b>không</b> có trong giáo trình — chỉ để em tra cứu; trong bài thi cứ gọi là “hệ thức câu a)”.</div>`,
            say: "Một ghi chú về tên gọi. Hệ thức ở câu a có tên là định lý Cayley Hamilton cho ma trận cấp hai: A bình phương, trừ vết của A nhân A, cộng định thức của A nhân I, bằng không, trong đó vết là tổng hai phần tử trên đường chéo, a cộng d. Tên gọi này nằm ngoài giáo trình, thầy chỉ nhắc để em tra cứu thêm. Khi đi thi, em cứ gọi là hệ thức ở câu a, hoặc Bài mười tám." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: tính thẳng (≈ 3 phút)", title: "Tính A² và (a + d)A, rồi trừ", scenes: [
        { title: "Tính A² từng phần tử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 1</span>Tính $A^2$ và $(a+d)A$ từng phần tử, trừ nhau, rồi cộng $(ad-bc)I$.</div>`,
            say: "Câu a, cách một. Em hãy dừng video và thử làm theo cách này trước. Tính A bình phương và a cộng d nhân A, từng phần tử, rồi lấy hiệu, và cộng thêm a d trừ b c nhân I. Em phải cẩn thận vì có tới bốn chữ, rất dễ nhầm một ô.", wait: 90 },
          { html: R`$A^2=A\cdot A$, dòng 1 $(a,b)$ × cột 1 $\binom ac$:$$(A^2)_{11}=a\cdot a+b\cdot c=a^2+bc$$`,
            say: "Phần tử dòng một cột một của A bình phương. Dòng một của A là a, b. Cột một của A là a, c. Nhân từng cặp rồi cộng: a nhân a cộng b nhân c, bằng a bình phương cộng b c." },
          { html: R`Dòng 1 $(a,b)$ × cột 2 $\binom bd$:$$(A^2)_{12}=a\cdot b+b\cdot d=ab+bd$$`,
            say: "Phần tử dòng một cột hai. Dòng một là a, b. Cột hai của A là b, d. Nhân từng cặp rồi cộng: a nhân b cộng b nhân d, bằng a b cộng b d. Em để ý ô này giống hệt ô một hai của a cộng d nhân A, lát nữa phần này sẽ triệt tiêu." },
          { html: R`Dòng 2 $(c,d)$ × cột 1 $\binom ac$, rồi × cột 2 $\binom bd$:$$(A^2)_{21}=c\cdot a+d\cdot c=ca+dc$$$$(A^2)_{22}=c\cdot b+d\cdot d=cb+d^2$$`,
            say: "Dòng hai của A là c, d. Phần tử dòng hai cột một: c nhân a cộng d nhân c, bằng c a cộng d c. Phần tử dòng hai cột hai: c nhân b cộng d nhân d, bằng c b cộng d bình phương. Vậy A bình phương đã đủ bốn ô." },
          { html: R`$$A^2=\begin{pmatrix}a^2+bc&ab+bd\\ca+dc&cb+d^2\end{pmatrix}$$$$(a+d)A=\begin{pmatrix}a^2+ad&ab+bd\\ac+cd&ad+d^2\end{pmatrix}$$`,
            say: "Ghi lại A bình phương. Bây giờ tính a cộng d nhân A: nhân a cộng d vào từng phần tử của A. Ô một một: a cộng d nhân a, bằng a bình phương cộng a d. Ô một hai: a cộng d nhân b, bằng a b cộng b d. Ô hai một: a cộng d nhân c, bằng a c cộng c d. Ô hai hai: a cộng d nhân d, bằng a d cộng d bình phương." },
          { html: R`Trừ từng ô: $(1,1)$: $a^2+bc-a^2-ad=bc-ad$; $(1,2)$ và $(2,1)$: $0$; $(2,2)$: $cb+d^2-ad-d^2=bc-ad$.$$A^2-(a+d)A=\begin{pmatrix}bc-ad&0\\0&bc-ad\end{pmatrix}$$`,
            say: "Lấy A bình phương trừ a cộng d nhân A, từng ô. Ô một một: a bình phương cộng b c, trừ a bình phương trừ a d, còn lại b c trừ a d. Ô một hai: a b cộng b d trừ a b trừ b d, bằng không. Ô hai một cũng bằng không. Ô hai hai: c b cộng d bình phương trừ a d trừ d bình phương, còn b c trừ a d. Vậy hiệu là ma trận chéo, hai phần tử đường chéo đều bằng b c trừ a d." },
          { html: R`$$A^2-(a+d)A=-(ad-bc)\,I$$$$\Rightarrow\ A^2-(a+d)A+(ad-bc)I=O\quad\blacksquare$$`,
            say: "Ma trận chéo với hai phần tử đều bằng b c trừ a d chính là trừ a d trừ b c nhân ma trận đơn vị I. Chuyển vế, cộng a d trừ b c nhân I vào hai vế, ta được A bình phương trừ a cộng d nhân A, cộng a d trừ b c nhân I, bằng ma trận không. Câu a đã được chứng minh." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: kiểm từng cột (≈ 3 phút)", title: "Nhân với e₁, e₂ rồi kiểm số", scenes: [
        { title: "Kiểm cột 1, cột 2 và thử bằng số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a), Cách 2</span>Gọi $M=A^2-(a+d)A+(ad-bc)I$. Tính $M$ lên cột $e_1=\binom10$ rồi $e_2=\binom01$.</div>`,
            say: "Câu a, cách hai. Gọi M là vế trái. Muốn chứng minh M bằng không, chỉ cần kiểm hai cột của M bằng không, tức M nhân cột một, hai của ma trận đơn vị. Em hãy dừng video và thử làm: tính M nhân cột e một, rồi cột e hai, mỗi cột chỉ có hai phép tính.", wait: 60 },
          { html: R`$Ae_1=\binom ac$, $\ A\binom ac=\binom{a^2+bc}{ca+dc}$, $\ (a+d)\binom ac=\binom{a^2+ad}{ac+cd}$.`,
            say: "Cột một. A nhân e một là cột đầu của A, tức a, c. Nhân tiếp A với a, c: dòng một là a nhân a cộng b nhân c, dòng hai là c nhân a cộng d nhân c. Còn a cộng d nhân cột a, c cho a bình phương cộng a d ở trên, và a c cộng c d ở dưới." },
          { html: R`$$Me_1=\binom{a^2+bc}{ca+dc}-\binom{a^2+ad}{ac+cd}+(ad-bc)\binom10=\binom00$$`,
            say: "Ghép lại. Trừ hai cột: phần trên a bình phương cộng b c trừ a bình phương trừ a d, còn b c trừ a d. Phần dưới c a cộng d c trừ a c trừ c d, bằng không. Cộng a d trừ b c nhân cột một, một, không: phần trên b c trừ a d cộng a d trừ b c bằng không. Vậy cột một của M bằng không." },
          { html: R`Cột 2: $Ae_2=\binom bd$, $\ A\binom bd=\binom{ab+bd}{cb+d^2}$, $\ (a+d)\binom bd=\binom{ab+bd}{ad+d^2}$.$$Me_2=\binom{0}{cb-ad}+(ad-bc)\binom01=\binom00$$`,
            say: "Cột hai tương tự. A nhân e hai là b, d. A nhân b, d cho a b cộng b d ở trên, c b cộng d bình phương ở dưới. Còn a cộng d nhân b, d cho a b cộng b d, và a d cộng d bình phương. Hiệu là không ở trên, c b trừ a d ở dưới. Cộng a d trừ b c nhân không, một, thì dưới cũng về không. Cột hai bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Thử bằng số (20 giây)</span>$A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$: $a+d=5$, $ad-bc=1$.<br>$A^2=\begin{pmatrix}9&5\\25&14\end{pmatrix}$, $5A=\begin{pmatrix}10&5\\25&15\end{pmatrix}$.<br>$A^2-5A+I=\begin{pmatrix}0&0\\0&0\end{pmatrix}$ ✔.</div>`,
            say: "Thử bằng số cho chắc. Lấy A bằng hai, một; năm, ba. Vết a cộng d bằng năm, định thức a d trừ b c bằng sáu trừ năm, bằng một. A bình phương là chín, năm; hai mươi lăm, mười bốn. Năm nhân A là mười, năm; hai mươi lăm, mười lăm. Lấy A bình phương trừ năm A cộng I: chín trừ mười cộng một bằng không, mười bốn trừ mười lăm cộng một bằng không, các ô còn lại bằng không. Đúng." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: suy ra từ a) (≈ 2 phút)", title: "A·((a+d)I − A) = (ad − bc)I", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 1</span>Từ a), đưa về dạng $A\cdot(\dots)=(ad-bc)I$, rồi chia cho $ad-bc\neq0$.</div>`,
            say: "Câu b, cách một, cách đề yêu cầu. Em hãy dừng video và thử làm: từ hệ thức câu a, đưa về dạng A nhân một ma trận bằng a d trừ b c nhân I, rồi chia cho a d trừ b c khác không để suy ra ma trận nghịch đảo.", wait: 90 },
          { html: R`Từ a): $A^2-(a+d)A=-(ad-bc)I$. Đổi dấu hai vế:$$(a+d)A-A^2=(ad-bc)I$$`,
            say: "Bước một. Từ câu a, chuyển a d trừ b c nhân I sang vế phải: A bình phương trừ a cộng d nhân A bằng trừ a d trừ b c nhân I. Nhân hai vế với trừ một, ta được a cộng d nhân A, trừ A bình phương, bằng a d trừ b c nhân I." },
          { html: R`Đặt $A$ làm nhân tử chung bên trái ($A=A\cdot I$):$$A\,\big((a+d)I-A\big)=(ad-bc)\,I$$`,
            say: "Bước hai. Đặt A ra làm nhân tử chung bên trái. Số hạng a cộng d nhân A bằng A nhân a cộng d nhân I. Số hạng A bình phương bằng A nhân A. Vậy vế trái bằng A nhân, trong ngoặc, a cộng d nhân I trừ A, và vế phải là a d trừ b c nhân I." },
          { html: R`Vì $ad-bc\neq0$, đặt$$X=\frac1{ad-bc}\big((a+d)I-A\big)$$ thì $AX=I$ (nhân vô hướng $\frac1{ad-bc}$ vào hai vế).`,
            say: "Bước ba. Vì a d trừ b c khác không nên ta được phép chia. Đặt X bằng một chia a d trừ b c, nhân a cộng d nhân I trừ A. Nhân số vô hướng một chia a d trừ b c vào hai vế, ta được A nhân X bằng I. Đây là chỗ cần điều kiện khác không của đề." },
          { html: R`Phía còn lại: $\big((a+d)I-A\big)A=(a+d)A-A^2=(ad-bc)I$ ⇒ $XA=I$.<div class="callout">Vậy $AX=XA=I$ ⇒ $A$ có ma trận ngược $A^{-1}=X$.</div>`,
            say: "Bước bốn: kiểm phía còn lại. Nhân a cộng d nhân I trừ A với A bên phải, được a cộng d nhân A trừ A bình phương, và cũng bằng a d trừ b c nhân I. Suy ra X nhân A bằng I. Vậy A nhân X bằng X nhân A bằng I, theo định nghĩa mục hai chấm bốn, A có ma trận ngược và bằng X. Đó là câu suy ra của đề." },
          { html: R`$$(a+d)I-A=\begin{pmatrix}a+d-a&-b\\-c&a+d-d\end{pmatrix}$$$$(a+d)I-A=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$`,
            say: "Tính ma trận trong ngoặc. a cộng d nhân I là ma trận a cộng d trên đường chéo. Trừ A: ô một một là a cộng d trừ a, bằng d. Ô một hai là không trừ b, bằng trừ b. Ô hai một là trừ c. Ô hai hai là a cộng d trừ d, bằng a. Vậy ma trận nghịch đảo bằng một chia a d trừ b c, nhân d, trừ b; trừ c, a." },
          { html: R`<div class="box sum"><span class="lbl">Nhớ bằng câu</span><b>Đổi chỗ</b> đường chéo chính $(a\leftrightarrow d)$, <b>đổi dấu</b> đường chéo phụ $(b,c\to-b,-c)$, rồi <b>chia định thức</b>.</div><div class="callout">Thử bằng số: $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$ ⇒ $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$ ✔.</div>`,
            say: "Em nhớ công thức này bằng một câu: đổi chỗ hai phần tử đường chéo chính, đổi dấu hai phần tử đường chéo phụ, rồi chia cho định thức. Thử với ma trận số hai, một; năm, ba: định thức bằng một, đổi chỗ hai và ba, đổi dấu một và năm, được ba, trừ một; trừ năm, hai. Nhân lại với A ra I, đúng." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: phụ hợp (≈ 1 phút)", title: "adj A = (d −b; −c a)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 2</span>Lập bảng 4 phần phụ đại số của $A$, chuyển vị, chia cho $\det A$.</div>`,
            say: "Câu b, cách hai, dùng ma trận phụ hợp của chương năm. Em hãy dừng video và thử làm: lập bảng bốn phần phụ đại số của A, chuyển vị, rồi chia cho định thức. Với ma trận cấp hai, mỗi định thức con chỉ là một số.", wait: 60 },
          { html: R`$\det A=ad-bc\neq0$. Mỗi định thức con là một số:$$\tilde a_{11}=d,\quad\tilde a_{12}=-c,\quad\tilde a_{21}=-b,\quad\tilde a_{22}=a$$`,
            say: "Định thức của A là a d trừ b c, khác không. Phần phụ đại số: a ngã một một, bỏ dòng một cột một, còn lại d, dấu cộng. A ngã một hai, bỏ dòng một cột hai, còn lại c, dấu trừ nên bằng trừ c. A ngã hai một, còn lại b, dấu trừ nên bằng trừ b. A ngã hai hai, còn lại a, dấu cộng." },
          { html: R`Chuyển vị bảng $\begin{pmatrix}d&-c\\-b&a\end{pmatrix}$:$$\operatorname{adj}A=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$$$A^{-1}=\frac1{ad-bc}\operatorname{adj}A$$`,
            say: "Bảng phần phụ đại số là d, trừ c; trừ b, a. Chuyển vị, hàng thành cột, ta được adj A bằng d, trừ b; trừ c, a. Chia cho định thức, được đúng công thức ở cách một. Cách này chỉ mất một phút, nhưng muốn dùng thì phải nhớ công thức phụ hợp của chương năm, và ở bài này nó giống hệt công thức cấp hai nên không có thêm gì mới." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: Gauss–Jordan (≈ 6 phút, để thấy vì sao không nên)", title: "Phải chia trường hợp a ≠ 0 và a = 0", scenes: [
        { title: "Trường hợp a khác 0", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b), Cách 3</span>Đưa $(A\mid I)$ về $(I\mid A^{-1})$ với $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Em sẽ gặp một khó khăn ở bước đầu — đó là mục đích của cách này.</div>`,
            say: "Câu b, cách ba, Gauss Jordan. Em hãy dừng video và thử làm: đưa A cạnh I về I cạnh A mũ trừ một cho ma trận tổng quát. Em sẽ gặp một khó khăn ngay ở bước đầu tiên, và chính khó khăn đó là mục đích của cách này, để em thấy vì sao không nên dùng nó cho ma trận chứa chữ.", wait: 60 },
          { html: R`<div class="callout">Trụ đầu tiên là $a$. Chỉ chia cho $a$ được nếu <b>$a\neq0$</b>. Còn nếu $a=0$ thì phải đổi chỗ dòng. Vậy phải <b>chia hai trường hợp</b>.</div>`,
            say: "Khó khăn là thế này. Muốn có số một ở góc trên trái, ta chia dòng một cho a. Nhưng chữ a có thể bằng không, mà đề chỉ cho biết a d trừ b c khác không, chứ không cho biết a khác không. Vậy ta phải chia hai trường hợp: a khác không, và a bằng không. Đó là lý do cách này dài và dễ sót." },
          { html: R`Trường hợp $a\neq0$. $D_1\leftarrow\frac1aD_1$:<div class="callout">$D_1=\big(1,\tfrac ba\mid\tfrac1a,0\big)$<br>$D_2=(c,d\mid0,1)$</div>`,
            say: "Trường hợp một: a khác không. Chia dòng một cho a. Dòng một là một, b chia a, gạch đứng, một chia a, không. Dòng hai giữ nguyên là c, d, gạch đứng, không, một. Bây giờ ta có trụ một ở góc, nhưng phân số đã xuất hiện, và các bước sau sẽ rất rối." },
          { html: R`$D_2\leftarrow D_2-cD_1$:<div class="callout">$D_2=\big(0,\ d-\tfrac{bc}a\mid-\tfrac ca,1\big)$</div>Mà $d-\tfrac{bc}a=\dfrac{ad-bc}a\neq0$.`,
            say: "Lấy dòng hai trừ c nhân dòng một. Ô đầu thành không. Ô thứ hai là d trừ c nhân b chia a, tức d trừ b c chia a, quy đồng được a d trừ b c chia a. Số này khác không do điều kiện của đề. Bên phải: trừ c chia a, và một. Em thấy các biểu thức đã khá cồng kềnh." },
          { html: R`$D_2\leftarrow\frac a{ad-bc}D_2$:<div class="callout">$D_2=\big(0,1\mid\tfrac{-c}{ad-bc},\tfrac a{ad-bc}\big)$</div>`,
            say: "Nhân dòng hai với a chia a d trừ b c để được trụ một ở ô hai hai. Đây là chỗ dùng điều kiện a d trừ b c khác không để được phép chia. Dòng hai là không, một, gạch đứng, trừ c chia a d trừ b c, và a chia a d trừ b c." },
          { html: R`$D_1\leftarrow D_1-\tfrac baD_2$: ô $(1,3)$ là $\tfrac1a+\dfrac{bc}{a(ad-bc)}=\dfrac d{ad-bc}$, ô $(1,4)$ là $\dfrac{-b}{ad-bc}$ ⇒ đúng công thức.`,
            say: "Lấy dòng một trừ b chia a nhân dòng hai. Ô một ba là một chia a cộng b c chia a nhân a d trừ b c. Quy đồng: tử số là a d trừ b c cộng b c, bằng a d, chia cho a nhân a d trừ b c, rút gọn a được d chia a d trừ b c. Ô một bốn là trừ b chia a d trừ b c. Ta ra đúng công thức, nhưng mất nhiều phép tính phân số." }
        ]},
        { title: "Trường hợp a bằng 0", kind: "practice", steps: [
          { html: R`Trường hợp $a=0$: $\det A=-bc\neq0$ ⇒ $b\neq0$, $c\neq0$. Đổi $D_1\leftrightarrow D_2$:<div class="callout">$D_1=(c,d\mid0,1)$<br>$D_2=(0,b\mid1,0)$</div>`,
            say: "Trường hợp hai: a bằng không. Khi đó định thức bằng trừ b c, khác không, nên b và c đều khác không. Đổi chỗ hai dòng cho trụ c lên trên. Dòng một là c, d, gạch đứng, không, một. Dòng hai là không, b, gạch đứng, một, không." },
          { html: R`$D_2\leftarrow\frac1bD_2$, $\ D_1\leftarrow D_1-dD_2$, $\ D_1\leftarrow\frac1cD_1$:<div class="callout">$D_1=\big(1,0\mid-\tfrac d{bc},\tfrac1c\big)$<br>$D_2=\big(0,1\mid\tfrac1b,0\big)$</div>`,
            say: "Chia dòng hai cho b được không, một, gạch đứng, một chia b, không. Lấy dòng một trừ d nhân dòng hai, rồi chia dòng một cho c. Kết quả: dòng một là một, không, gạch đứng, trừ d chia b c, và một chia c. Dòng hai là không, một, gạch đứng, một chia b, không. Đối chiếu công thức với a bằng không và định thức trừ b c, ta thấy đúng khớp." },
          { html: R`<div class="box warn"><span class="lbl">Kết luận về Cách 3</span>Đúng cả hai trường hợp, nhưng: phải <b>chia trường hợp</b>, tính <b>phân số chứa chữ</b>, dễ <b>sót</b> trường hợp $a=0$. ≈ 6 phút, trong khi Cách 1 chỉ ≈ 2 phút.</div>`,
            say: "Kết luận về cách ba. Nó cho đúng kết quả ở cả hai trường hợp, nhưng phải chia trường hợp, phải tính phân số chứa chữ, và rất dễ sót trường hợp a bằng không. Mất khoảng sáu phút, trong khi cách một chỉ khoảng hai phút. Bài học: với ma trận chứa chữ, đừng dùng Gauss Jordan. Dùng hệ thức hoặc công thức." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>a)</td><td>1. Tính thẳng</td><td>Ch. II §2.3</td><td>≈ 3 phút</td></tr><tr><td>a)</td><td>2. Từng cột</td><td>Ch. II §2.3</td><td>≈ 3 phút</td></tr><tr><td>b)</td><td>1. Suy ra từ a)</td><td>Ch. II §2.4</td><td>≈ 2 phút</td></tr><tr><td>b)</td><td>2. Phụ hợp</td><td>Ch. V §4.1</td><td>≈ 1 phút</td></tr><tr><td>b)</td><td>3. Gauss–Jordan</td><td>Ch. II §3.7</td><td>≈ 6 phút</td></tr></table>`,
            say: "Bảng so sánh. Câu a: tính thẳng khoảng ba phút, kiểm từng cột cũng khoảng ba phút, nhưng mỗi cột chỉ hai phép tính nên ít nhầm hơn. Câu b: suy ra từ câu a khoảng hai phút, phụ hợp khoảng một phút, Gauss Jordan khoảng sáu phút vì phải chia trường hợp. Em để ý thời gian của Gauss Jordan gấp ba lần cách một." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 1</b> (tính thẳng, viết rõ từng ô). b) <b>“Suy ra”</b> ⇒ Cách 1 từ a). Nhớ <b>thuộc lòng</b> công thức: đổi chỗ chéo chính, đổi dấu chéo phụ, chia $\det$.</div>`,
            say: "Cho bài này. Câu a dùng cách một, tính thẳng, viết rõ từng ô. Câu b, đề nói suy ra, nên dùng cách một, suy ra từ câu a, để được điểm. Nhưng quan trọng hơn: em phải thuộc lòng công thức ma trận nghịch đảo cấp hai, vì nó dùng cho mọi ma trận cấp hai trong cả học phần, và khi thi em chỉ cần viết thẳng ra." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Ma trận $2\times2$ ⇒ <b>công thức</b> (không Gauss–Jordan).<br>② Từ $3\times3$, nhiều số lẻ ⇒ Gauss–Jordan.<br>③ Có hệ thức ⇒ dùng hệ thức.<br>④ Ma trận <b>chứa chữ</b> ⇒ tránh Gauss–Jordan.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: ma trận cấp hai thì dùng công thức, không dùng Gauss Jordan. Hai: từ cấp ba trở lên, số liệu lẻ tẻ, thì Gauss Jordan là cách chạy đều tay. Ba: đề có hệ thức thì dùng hệ thức. Bốn: ma trận chứa chữ thì tránh Gauss Jordan, vì phải chia trường hợp." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Ứng dụng của hệ thức Bài 18</span>Vết $a+d=0$ và $ad-bc=0$ ⇒ $A^2=O$ (tìm $A\neq O$, $A^2=O$).<br>$A^2=I$ ⇒ $(a+d)A=(1+ad-bc)I$.<br>Dùng cho các bài 2, 5, 10, 19.</div>`,
            say: "Mẹo thứ nhất, ứng dụng của hệ thức này. Nếu vết a cộng d bằng không và định thức bằng không thì A bình phương bằng ma trận không, đây là cách tìm ma trận khác không có bình phương bằng không. Nếu A bình phương bằng I thì a cộng d nhân A bằng một cộng a d trừ b c nhân I. Hệ thức này dùng lại ở các bài hai, năm, mười và mười chín." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Nhân $A\cdot A^{-1}$ chỉ cần <b>dòng 1 × cột 1</b>: $\dfrac{ad-bc}{ad-bc}=1$ và <b>dòng 1 × cột 2</b>: $\dfrac{-ab+ba}{ad-bc}=0$.<br>Hoặc thử số: $\begin{pmatrix}2&1\\5&3\end{pmatrix}$ ⇒ $\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.</div>`,
            say: "Mẹo thử lại mười giây. Nhân A với ma trận nghịch đảo vừa tìm, chỉ cần dòng một nhân cột một, và dòng một nhân cột hai. Dòng một nhân cột một là a d trừ b c, chia a d trừ b c, bằng một. Dòng một nhân cột hai là trừ a b cộng b a, bằng không. Nếu cả hai đúng thì công thức không sai. Em cũng có thể thử bằng ma trận số hai, một; năm, ba." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Đổi dấu nhầm đường chéo <b>chính</b> (phải đổi dấu đường chéo phụ).<br>② Quên điều kiện $ad-bc\neq0$ — khi $=0$ thì <b>không</b> có $A^{-1}$.<br>③ Câu a): viết $A^2=\begin{pmatrix}a^2&b^2\\c^2&d^2\end{pmatrix}$ (bình phương từng phần tử).<br>④ Quên $(ad-bc)I$: viết $\dots+(ad-bc)=O$ thiếu ma trận $I$.</div>`,
            say: "Các bẫy hay gặp. Một: đổi dấu nhầm đường chéo chính, trong khi phải đổi dấu hai phần tử đường chéo phụ. Hai: quên điều kiện a d trừ b c khác không; nếu bằng không thì không có ma trận nghịch đảo. Ba: ở câu a, bình phương từng phần tử của A, trong khi A bình phương là A nhân A, theo quy tắc dòng nhân cột. Bốn: viết a d trừ b c mà quên nhân với I, vì ma trận không thể cộng với một số." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 18", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Kết quả</b></td></tr><tr><td>a)</td><td>$A^2-(a+d)A=-(ad-bc)I$ ⇒ đpcm</td></tr><tr><td>b)</td><td>$A\big((a+d)I-A\big)=(ad-bc)I$</td></tr></table>$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\quad(ad-bc\neq0)$$`,
            say: "Tóm tắt đáp số Bài mười tám. Câu a: A bình phương trừ a cộng d nhân A bằng trừ a d trừ b c nhân I, suy ra hệ thức cần chứng minh. Câu b: A nhân, a cộng d nhân I trừ A, bằng a d trừ b c nhân I. Do đó, khi a d trừ b c khác không, A mũ trừ một bằng một chia a d trừ b c, nhân ma trận d, trừ b; trừ c, a." },
          { html: R`<div class="callout">🎯 Đề thi: <b>thuộc lòng công thức cấp 2</b> (đổi chỗ chéo chính, đổi dấu chéo phụ, chia $\det$). Gặp “$A^2=\dots$” cấp 2 ⇒ nghĩ đến hệ thức Bài 18. Không dùng Gauss–Jordan cho ma trận chứa chữ. Thử lại: dòng 1 × cột 1.</div>`,
            say: "Chiến lược thi cho dạng này. Thuộc lòng công thức ma trận nghịch đảo cấp hai. Gặp đề có bình phương của ma trận cấp hai thì nghĩ ngay đến hệ thức của Bài mười tám, vì nó cho em lũy thừa, ma trận nghịch đảo và phản ví dụ. Không dùng Gauss Jordan cho ma trận chứa chữ. Cuối cùng thử lại bằng dòng một nhân cột một. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
