/* Video giải bài — Chương 2, lt2: Bài tập trong lý thuyết (trang 32) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/lt2"] = {
    id: "g-lt2", title: "Bài tập lý thuyết trang 32 — ma trận E là bước khử cột 1 của thuật toán Gauss", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập trong lý thuyết (trang 32)</h3><div class="box q"><span class="lbl">Đề bài</span>Giả sử $a_{11}\neq0$. Cho $A=(a_{ij})\in Mat(m,n)$ và $$E=\begin{pmatrix}1&0&\cdots&0\\-\frac{a_{21}}{a_{11}}&1&\cdots&0\\\vdots&&\ddots&\\-\frac{a_{m1}}{a_{11}}&0&\cdots&1\end{pmatrix}.$$ $E$ biểu diễn phép biến đổi gì trên dòng của $I_m$? Viết cột đầu của $EA$.</div>`,
            say: "Chào em. Đây là video của bài tập trong lý thuyết, trang ba mươi hai, chương hai. Giả thiết a một một khác không. Cho ma trận A cỡ m nhân n, và ma trận E cấp m: đường chéo toàn một, cột đầu từ dòng hai trở xuống là trừ a i một chia a một một, còn lại là không. Hai câu hỏi: E biểu diễn phép biến đổi gì trên dòng của ma trận đơn vị, và cột đầu của E nhân A là gì." },
          { html: R`<div class="chips"><span class="chip c1">$a_{11}\neq0$: dùng làm trụ</span><span class="chip c2">$E$: chỉ khác $I_m$ ở cột 1</span><span class="chip c3">2 câu hỏi: phép gì? cột đầu $EA$?</span></div><div class="callout">Cứ nhìn thấy “$-\frac{a_{i1}}{a_{11}}$” là nghĩ ngay tới <b>khử phần tử dưới trụ</b> trong thuật toán Gauss.</div>`,
            say: "Thầy gạch chân ba điều. Một: a một một khác không, vì ta sẽ chia cho nó, nên nó đóng vai trò trụ. Hai: ma trận E chỉ khác ma trận đơn vị ở cột đầu tiên. Ba: có hai câu hỏi nhỏ cần trả lời. Và có một mẹo nhận diện: thấy phân số âm a i một chia a một một là em nên nghĩ ngay tới việc khử phần tử dưới trụ trong thuật toán Gauss. Ta sẽ thấy điều này đúng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 7: ma trận sơ cấp, $EA$</span><span class="chip c2">Biến đổi dòng = nhân trái</span><span class="chip c3">Thuật toán Gauss, bước 2</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng bảy: ma trận sơ cấp và ý nghĩa của tích E nhân A. Em nhớ quy tắc: biến đổi dòng của A tương ứng với nhân ma trận E vào bên trái A. Và ma trận E trong bài này chính là ma trận của bước khử cột một trong thuật toán Gauss, mục hai chấm chín." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: so sánh $E$ với $I_m$ (≈ 3 phút)</span><span class="chip c2">Cách 2: tính thẳng $E\cdot$cột 1 (≈ 2 phút)</span><span class="chip c3">Cách 3: $E=I-\frac1{a_{11}}w\,{}^te_1$ (≈ 2 phút)</span></div>`,
            say: "Bài này có ba cách. Cách một: so sánh E với ma trận đơn vị để thấy phép biến đổi, rồi dùng mệnh đề trang ba mươi hai. Cách hai: tính thẳng, E nhân cột đầu của A. Cách ba: viết E bằng ma trận đơn vị trừ một ma trận hạng một, rồi dùng tính kết hợp. Ta làm cả ba, bắt đầu bằng một ví dụ số cụ thể trước khi làm tổng quát." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại phép biến đổi, mệnh đề trang 32, tích ma trận", scenes: [
        { title: "Lý thuyết cho ba cách", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.7 — phép loại 3</span>$D_i+\alpha D_j$ ($i\neq j$): thay dòng $i$ bằng dòng $i$ cộng $\alpha$ lần dòng $j$; dòng $j$ giữ nguyên.</div>`,
            say: "Lý thuyết cần dùng. Thứ nhất, chương hai mục hai chấm bảy, phép loại ba: dòng i cộng anpha lần dòng j, với i khác j. Chỉ dòng i bị thay đổi, dòng j giữ nguyên. Với anpha âm ta được phép trừ, ví dụ dòng hai trừ ba lần dòng một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Mệnh đề (trang 32)</span>$d$ là biến đổi sơ cấp trên <b>dòng</b> thì $d(A)=d(I_m)\,A$ (nhân <b>trái</b>). Ma trận sơ cấp $=d(I_m)$.</div>`,
            say: "Thứ hai, mệnh đề ở trang ba mươi hai: nếu d là một biến đổi sơ cấp trên dòng thì d của A bằng d của ma trận đơn vị, nhân A, với ma trận nhân đứng bên trái. Nghĩa là muốn biết phép biến đổi dòng nào đó làm gì với A, ta làm phép đó trên ma trận đơn vị để được E, rồi tính E nhân A." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — tích ma trận</span>Dòng $i$ của $EA$ = (dòng $i$ của $E$)$\cdot A$. Cột $j$ của $EA$ = $E\cdot$(cột $j$ của $A$). Tích có tính <b>kết hợp</b>.</div>`,
            say: "Thứ ba, mục hai chấm ba, tích ma trận. Dòng thứ i của tích E nhân A bằng dòng thứ i của E nhân với A. Cột thứ j của tích bằng E nhân cột thứ j của A. Tích ma trận còn có tính kết hợp, ta sẽ cần ở cách ba. Đây là đủ lý thuyết, giờ vào bài." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.9 — thuật toán Gauss, bước 2</span>Khử phần tử dưới trụ: $D_i-\alpha_iD_k$ với $\alpha_i=\dfrac{a_{ij(k)}}{a_{kj(k)}}$, $i>k$. Với $k=1$, cột 1: $\alpha_i=\dfrac{a_{i1}}{a_{11}}$.</div>`,
            say: "Thứ tư, mục hai chấm chín, thuật toán Gauss, bước hai. Để khử các phần tử dưới trụ, ta làm phép dòng i trừ anpha i lần dòng k, trong đó anpha i bằng phần tử cần khử chia cho trụ. Với vòng đầu tiên, k bằng một, ở cột một, anpha i bằng a i một chia a một một. Thầy nhắc sẵn vì lát nữa ta sẽ thấy nó khớp chính xác với ma trận E." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — So sánh E với I_m", title: "Ví dụ số 3×3, rồi tổng quát (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $A=\begin{pmatrix}2&1&3\\4&5&-1\\-6&2&7\end{pmatrix}$, viết $E$ theo công thức đề cho, so với $I_3$ và tính $EA$.</div>`,
            say: "Cách một, so sánh E với ma trận đơn vị. Trước hết ta làm với số cụ thể. Em hãy dừng video và thử làm theo cách này trước. Với A là ma trận ba nhân ba cho trong màn hình, a một một bằng hai. Hãy viết E theo công thức đề cho, so sánh với ma trận đơn vị cấp ba, rồi tính E nhân A. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$a_{11}=2$, $a_{21}=4$, $a_{31}=-6$.</span></div><div class="step"><b class="n">2</b><span>$-\dfrac{a_{21}}{a_{11}}=-\dfrac42=-2$; $\ -\dfrac{a_{31}}{a_{11}}=-\dfrac{-6}2=3$.</span></div>`,
            say: "Bước một: đọc các số. A một một bằng hai, A hai một bằng bốn, A ba một bằng trừ sáu. Bước hai: tính hai phân số của E. Trừ a hai một chia a một một bằng trừ bốn chia hai, bằng trừ hai. Trừ a ba một chia a một một bằng trừ trừ sáu chia hai, bằng cộng ba, vì trừ nhân trừ là cộng." },
          { html: R`$$E=\begin{pmatrix}1&0&0\\-2&1&0\\3&0&1\end{pmatrix}$$<div class="callout">So với $I_3$: <b>chỉ cột 1 thêm</b> $-2$ ở dòng 2 và $3$ ở dòng 3.</div>`,
            say: "Vậy E là ma trận một, không, không; trừ hai, một, không; ba, không, một. So với ma trận đơn vị cấp ba, E chỉ khác ở cột đầu: dòng hai có thêm số trừ hai, dòng ba có thêm số ba. Các vị trí còn lại giống hệt ma trận đơn vị. Bây giờ ta hỏi: E có thể nhận được từ ma trận đơn vị bằng phép nào?" },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng 2 của $E$ $=(0,1,0)-2\,(1,0,0)$ $\Rightarrow$ $D_2-2D_1$.</span></div><div class="step"><b class="n">4</b><span>Dòng 3 của $E$ $=(0,0,1)+3\,(1,0,0)$ $\Rightarrow$ $D_3+3D_1$.</span></div>`,
            say: "Bước ba: dòng hai của E là không, một, không, trừ hai lần một, không, không. Đó là dòng hai của ma trận đơn vị, trừ hai lần dòng một. Vậy là phép dòng hai trừ hai lần dòng một. Bước bốn: dòng ba của E là không, không, một, cộng ba lần một, không, không. Đó là phép dòng ba cộng ba lần dòng một. Hai phép đều đúng loại ba." },
          { html: R`<div class="box sum"><span class="lbl">Nhận xét</span>Cả hai phép chỉ <b>dùng dòng 1</b>, mà dòng 1 không đổi trong cả hai ⇒ thực hiện <b>thứ tự nào cũng được</b>, kết quả vẫn là $E$.</div>`,
            say: "Một nhận xét nhỏ nhưng hữu ích. Cả hai phép chỉ dùng dòng một, mà dòng một không bị thay đổi trong cả hai phép. Vì vậy làm phép nào trước cũng được, kết quả cuối vẫn là ma trận E. Đây là điểm khác với những dãy phép mà phép sau dùng kết quả của phép trước, thứ tự khi ấy rất quan trọng." },
          { html: R`<div class="step"><b class="n">5</b><span>Tính $EA$ theo từng dòng:</span></div>$$\text{dòng 2}=-2(2,1,3)+(4,5,-1)=(0,\ 3,\ -7)$$`,
            say: "Bước năm: tính E nhân A theo từng dòng. Dòng một của E là một, không, không, nên dòng một của tích vẫn là hai, một, ba. Dòng hai của E là trừ hai, một, không, nên dòng hai của tích bằng trừ hai lần dòng một của A, cộng dòng hai của A. Trừ hai nhân hai cộng bốn bằng không; trừ hai nhân một cộng năm bằng ba; trừ hai nhân ba cộng trừ một bằng trừ bảy." },
          { html: R`$$\text{dòng 3}=3(2,1,3)+(-6,2,7)=(0,\ 5,\ 16)$$$$EA=\begin{pmatrix}2&1&3\\0&3&-7\\0&5&16\end{pmatrix}$$`,
            say: "Dòng ba của E là ba, không, một, nên dòng ba của tích bằng ba lần dòng một của A cộng dòng ba của A. Ba nhân hai cộng trừ sáu bằng không; ba nhân một cộng hai bằng năm; ba nhân ba cộng bảy bằng mười sáu. Vậy E nhân A bằng hai, một, ba; không, ba, trừ bảy; không, năm, mười sáu. Cột đầu là hai, không, không: đã khử sạch dưới trụ." },
          { html: R`<div class="box thm"><span class="lbl">Tổng quát — dòng $i$ của $E$ ($i\ge2$)</span>$e_i-\dfrac{a_{i1}}{a_{11}}\,e_1$, với $e_i$ là dòng $i$ của $I_m$. Đây là dòng $i$ của $I_m$ <b>trừ $\dfrac{a_{i1}}{a_{11}}$ lần dòng 1</b>.</div>`,
            say: "Bây giờ làm tổng quát. Dòng thứ i của E, với i từ hai đến m, là e i trừ a i một chia a một một nhân e một, trong đó e i là dòng thứ i của ma trận đơn vị. Nói bằng lời: dòng thứ i của E là dòng thứ i của ma trận đơn vị, trừ a i một chia a một một lần dòng một. Dòng một của E vẫn là e một." },
          { html: R`<div class="box sum"><span class="lbl">Trả lời câu 1</span>$E=d(I_m)$, với $d$ là dãy phép $D_i-\dfrac{a_{i1}}{a_{11}}D_1$ cho $i=2,3,\dots,m$.</div>`,
            say: "Trả lời câu một. Ma trận E nhận được từ ma trận đơn vị cấp m bằng dãy m trừ một phép: với mỗi i từ hai đến m, làm dòng i trừ a i một chia a một một lần dòng một. Và vì các phép này chỉ dùng dòng một không đổi, nên thứ tự không quan trọng. Chỗ dùng giả thiết: a một một khác không, để phép chia a i một cho a một một có nghĩa." },
          { html: R`<div class="step"><b class="n">6</b><span>Mệnh đề trang 32: $EA=d(A)$.</span></div><div class="step"><b class="n">7</b><span>Cột 1 của $d(A)$: dòng 1 giữ $a_{11}$; dòng $i$: $a_{i1}-\dfrac{a_{i1}}{a_{11}}\,a_{11}=0$.</span></div>`,
            say: "Câu hai. Bước sáu: theo mệnh đề trang ba mươi hai, E nhân A bằng d của A, tức là A sau dãy phép vừa nêu. Bước bảy: xét cột đầu. Dòng một giữ nguyên, nên phần tử đầu là a một một. Với dòng i, phần tử cột đầu là a i một trừ a i một chia a một một nhân a một một. Phân số rút gọn a một một, còn a i một trừ a i một bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Trả lời câu 2</span>$$\text{cột 1 của }EA={}^t(a_{11},\,0,\,\dots,\,0)$$ <div style="margin-top:.4rem">Kiểm với ví dụ: cột 1 của $EA$ là $(2,0,0)$ ✔.</div></div>`,
            say: "Trả lời câu hai. Cột đầu của E nhân A là cột có phần tử đầu a một một, các phần tử còn lại đều bằng không, viết chuyển vị là a một một, không, và cứ thế đến không. Kiểm với ví dụ số: cột đầu của E nhân A là hai, không, không, đúng như tính ở trên. Hai câu hỏi đã được trả lời, ta sang cách hai để kiểm tra bằng con đường khác." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tính thẳng E × cột 1 của A", title: "Chỉ để trả lời câu 2 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Không dùng mệnh đề trang 32: lấy $E$ nhân với cột 1 của $A$, tính phần tử thứ $i$ ($i\ge2$).</div>`,
            say: "Cách hai, tính thẳng. Em hãy dừng video và thử làm theo cách này trước. Cột đầu của E nhân A bằng E nhân cột đầu của A, theo mục hai chấm ba. Hãy viết dòng thứ i của E, nhân với cột đầu của A, và rút gọn. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cột 1 của $A$: $x={}^t(a_{11},a_{21},\dots,a_{m1})$.</span></div><div class="step"><b class="n">2</b><span>Dòng 1 của $E$ là $(1,0,\dots,0)$ ⇒ phần tử 1 của $Ex$ là $a_{11}$.</span></div>`,
            say: "Bước một: cột đầu của A là x bằng a một một, a hai một, và cứ thế đến a m một. Bước hai: dòng một của E là một, rồi toàn số không. Nhân với x, ta lấy đúng phần tử thứ nhất của x, tức là a một một. Vậy phần tử đầu của E nhân x là a một một." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng $i$ của $E$: $\bigl(-\tfrac{a_{i1}}{a_{11}},\,0,\dots,1,\dots,0\bigr)$ — số $1$ ở vị trí $i$.</span></div>$$(Ex)_i=-\frac{a_{i1}}{a_{11}}\cdot a_{11}+1\cdot a_{i1}=0$$`,
            say: "Bước ba: dòng thứ i của E, với i từ hai trở đi, có trừ a i một chia a một một ở vị trí thứ nhất, số một ở vị trí thứ i, còn lại là không. Nhân với x: trừ a i một chia a một một, nhân a một một, cộng một nhân a i một. Ở số hạng đầu a một một triệt tiêu nhau, còn trừ a i một cộng a i một bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$E\,x={}^t(a_{11},0,\dots,0)$ — trùng Cách 1 ✔. Kiểm số: $(2,0,0)$.</div>`,
            say: "Kết quả: E nhân x bằng a một một, không, tiếp tục đến không. Trùng khớp với cách một. Kiểm với ví dụ số: phần tử thứ hai bằng trừ hai nhân hai cộng bốn bằng không; phần tử thứ ba bằng ba nhân hai cộng trừ sáu bằng không. Cách hai nhanh hơn cách một vì không cần mệnh đề, nhưng không trả lời được câu một, phép biến đổi là gì." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Viết E = I − (1/a₁₁) w ᵗe₁", title: "Phân tích ma trận và dùng tính kết hợp (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $w={}^t(0,a_{21},\dots,a_{m1})$. Hãy thử viết $E$ qua $I_m$, $w$ và dòng $(1,0,\dots,0)$ — thử trước bằng ví dụ $3\times3$.</div>`,
            say: "Cách ba, phân tích E. Em hãy dừng video và thử làm theo cách này trước. Đặt w là cột có phần tử đầu bằng không, các phần tử sau là a hai một đến a m một. Hãy thử biểu diễn E bằng ma trận đơn vị, w và dòng một, không, đến không. Thử với ví dụ ba nhân ba trước, vì w khi đó là không, bốn, trừ sáu. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận $w\,{}^te_1$ (cột nhân dòng) chỉ có <b>cột 1</b> khác 0, và cột 1 chính là $w$.</span></div>$$w\,{}^te_1=\begin{pmatrix}0&0&0\\4&0&0\\-6&0&0\end{pmatrix}$$`,
            say: "Bước một. Nhân cột w với dòng chuyển vị e một, tức là dòng một, không, không, được ma trận chỉ có cột đầu khác không, và cột đầu đó chính là w. Với ví dụ: ma trận không, không, không; bốn, không, không; trừ sáu, không, không. Đây là ma trận hạng một: một cột nhân một dòng." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia cho $a_{11}=2$ rồi trừ khỏi $I_3$:</span></div>$$I_3-\frac12\begin{pmatrix}0&0&0\\4&0&0\\-6&0&0\end{pmatrix}=\begin{pmatrix}1&0&0\\-2&1&0\\3&0&1\end{pmatrix}=E$$`,
            say: "Bước hai. Chia ma trận này cho a một một bằng hai: được không, không, không; hai, không, không; trừ ba, không, không. Rồi lấy ma trận đơn vị trừ nó: dòng hai là trừ hai, một, không; dòng ba là cộng ba, không, một. Đúng bằng E. Vậy E bằng ma trận đơn vị trừ một chia a một một nhân w nhân dòng e một." },
          { html: R`<div class="box thm"><span class="lbl">Tổng quát</span>$$E=I_m-\frac1{a_{11}}\,w\,{}^te_1,\qquad w={}^t(0,a_{21},\dots,a_{m1})$$</div>`,
            say: "Tổng quát hóa: E bằng ma trận đơn vị cấp m, trừ một chia a một một, nhân w nhân e một chuyển vị, với w là cột không, a hai một, đến a m một. Dạng này tách E thành hai phần: ma trận đơn vị, và một ma trận hạng một mà ta dễ nhân với cột vì ta có thể gộp phép nhân theo thứ tự kết hợp." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 1 của $EA$ là $EAe_1$; thay $E$ và dùng tính kết hợp:</span></div>$$EAe_1=Ae_1-\frac1{a_{11}}\,w\,\bigl({}^te_1Ae_1\bigr)$$<div class="step"><b class="n">4</b><span>$\,{}^te_1Ae_1=a_{11}$ (một số) $\Rightarrow$ cột 1 $=Ae_1-w$.</span></div>`,
            say: "Bước ba. Cột đầu của E nhân A là E nhân A nhân e một. Thay E bằng dạng vừa viết và dùng tính kết hợp: ta được A e một, trừ một chia a một một, nhân w, nhân bên trong ngoặc là e một chuyển vị nhân A nhân e một. Bước bốn: ngoặc đó chính là phần tử a một một, một con số. Rút gọn: cột đầu bằng A e một trừ w." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$Ae_1={}^t(a_{11},a_{21},\dots,a_{m1})$, $\ w={}^t(0,a_{21},\dots,a_{m1})$ $$Ae_1-w={}^t(a_{11},0,\dots,0)$$ ✔ trùng Cách 1, 2.</div>`,
            say: "Ae một là cột đầu của A, gồm a một một, a hai một, đến a m một. Trừ đi w là không, a hai một, đến a m một. Hiệu bằng a một một, rồi toàn số không. Ra cùng kết quả như hai cách trước. Cách này đẹp về mặt đại số, nhưng ít khi dùng khi đi thi vì phải nhớ cách phân tích ma trận." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. So $E$ với $I_m$</td><td>Ch. II §2.7 + Mệnh đề trang 32</td><td>≈ 3 phút</td><td>Trả lời <b>cả 2 câu</b></td></tr><tr><td>2. Tính thẳng $E\cdot$cột 1</td><td>Ch. II §2.3</td><td>≈ 2 phút</td><td>Chỉ cột đầu, kiểm lại</td></tr><tr><td>3. $E=I-\frac1{a_{11}}w\,{}^te_1$</td><td>Ch. II §2.3 (kết hợp)</td><td>≈ 2 phút</td><td>Muốn tính gọn bằng ma trận</td></tr></table>`,
            say: "So sánh ba cách. Cách một dùng mục hai chấm bảy và mệnh đề trang ba mươi hai, mất khoảng ba phút, trả lời được cả hai câu hỏi. Cách hai dùng tích ma trận mục hai chấm ba, khoảng hai phút, nhưng chỉ cho cột đầu. Cách ba dùng tính kết hợp, cũng khoảng hai phút, phù hợp khi em thích tính gọn bằng ký hiệu ma trận. Cả ba cùng ra một kết quả." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cách nên chọn</span>Bài này: <b>Cách 1</b> trả lời câu “biểu diễn phép gì”, thêm <b>Cách 2</b> để có cột đầu — tổng ≈ 4 phút. Cách 3 chỉ để mở rộng.</div>`,
            say: "Cách nên chọn cho bài này. Cách một trả lời câu hỏi thứ nhất là E biểu diễn phép gì, mà hai cách kia không làm được. Cách hai cho cột đầu rất nhanh và là một phép kiểm tra độc lập. Làm cách một rồi cách hai, tổng khoảng bốn phút, vừa đủ cả hai câu và có kiểm tra. Cách ba chỉ nên đọc để mở rộng hiểu biết, không cần dùng trong bài thi." },
          { html: R`<div class="callout">🎯 Quy tắc chung: đề cho một ma trận $E$ lạ ⇒ <b>so với $I$</b> để đọc ra phép biến đổi; hỏi $EA$ ⇒ nhớ <b>nhân trái = biến đổi dòng</b>; cột $j$ của $EA$ $=E\cdot$ cột $j$ của $A$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: đề cho một ma trận E có dạng lạ thì so sánh nó với ma trận đơn vị để đọc ra phép biến đổi. Hai: hỏi về E nhân A thì nhớ nhân bên trái tương ứng với biến đổi dòng. Ba: muốn một cột của E nhân A thì lấy E nhân đúng cột đó của A, không cần tính cả tích." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Đây là <b>bước khử cột 1</b> của thuật toán Gauss viết dưới dạng nhân ma trận: $E$ khử mọi phần tử dưới trụ $a_{11}$ cùng một lúc.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Ma trận E là bước khử cột một của thuật toán Gauss viết dưới dạng nhân ma trận. Em chỉ cần nhìn mẫu: đường chéo là một, cột đầu là trừ phần tử chia trụ. Nhớ điều này, em có thể viết E cho một ma trận bất kỳ trong vài giây, và biết ngay cột đầu của tích là trụ rồi toàn số không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Cột 1 của $EA$ chỉ có phần tử đầu khác 0. Hơn nữa $\det E=1$ ⇒ $\det(EA)=\det A$ (khi $m=n$): phép $D_i-\alpha D_1$ <b>không đổi định thức</b>.</div>`,
            say: "Cách thử lại nhanh. Nếu bài của em ra cột đầu của tích còn một phần tử khác không ở dưới trụ, em đã tính sai. Thêm nữa, ma trận E tam giác dưới với đường chéo toàn một nên định thức của E bằng một. Nếu A vuông thì định thức của E nhân A bằng định thức của A, đúng với việc phép cộng bội dòng không đổi định thức." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên $a_{11}\neq0$ (phải nói khi chia).<br>• Viết nhầm dấu: phần tử $E$ là $-\frac{a_{i1}}{a_{11}}$, phép là <b>trừ</b>.<br>• Nhân sai bên: $AE$ thao tác <b>cột</b>, không phải $EA$.<br>• Chỉ trả lời “$EA$ có cột đầu thế này” mà <b>không nêu phép</b> ở câu 1.</div>`,
            say: "Các bẫy hay gặp. Một: quên nói a một một khác không khi chia. Hai: nhầm dấu, phần tử trong E là trừ a i một chia a một một, và phép tương ứng là phép trừ. Ba: nhân sai bên, A nhân E thao tác trên cột, chỉ E nhân A mới thao tác trên dòng. Bốn: chỉ trả lời cột đầu mà quên câu một, nêu phép biến đổi nào. Đề có hai câu hỏi, em cần trả lời đủ cả hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài tập trang 32", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$E$ biểu diễn các phép $D_i-\dfrac{a_{i1}}{a_{11}}D_1$, $i=2,\dots,m$, trên $I_m$.$$\text{Cột đầu của }EA={}^t(a_{11},0,\dots,0)$$</div>`,
            say: "Tóm tắt. Đáp số: ma trận E biểu diễn dãy phép dòng i trừ a i một chia a một một lần dòng một, với i từ hai đến m, thực hiện trên ma trận đơn vị cấp m. Cột đầu của E nhân A là a một một, rồi toàn số không. Cả ba cách đều cho cùng kết quả, và ví dụ ba nhân ba cho ta thấy rõ: cột đầu là hai, không, không." },
          { html: R`<div class="callout">🎯 Nhớ: $E$ = <b>khử cột 1 của Gauss</b>; <b>nhân trái = biến đổi dòng</b>; cột $j$ của $EA$ = $E\cdot$ cột $j$ của $A$. Giả thiết $a_{11}\neq0$ dùng ở phép chia.</div>`,
            say: "Ba điều cần nhớ. Một: E chính là bước khử cột một của thuật toán Gauss. Hai: nhân bên trái tương ứng với biến đổi dòng. Ba: giả thiết a một một khác không được dùng ở phép chia. Em hãy tự làm lại với ma trận ba nhân ba có a một một bằng ba, rồi tự kiểm tra cột đầu của tích xem có đúng là ba, không, không hay không." }
        ]}
      ]}
    ]
  };
})();
