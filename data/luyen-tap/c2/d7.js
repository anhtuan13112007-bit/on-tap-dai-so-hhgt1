/* Video giải bài — Chương 2, d7: Dạng 7 — ví dụ mẫu (ma trận sơ cấp của D2 − 2D1, cấp 3) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d7"] = {
    id: "g-d7", title: "Dạng 7 — Biến đổi sơ cấp, ma trận sơ cấp: viết nhanh E và ma trận ngược (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 7</h3><div class="box q"><span class="lbl">Đề bài</span>Viết ma trận sơ cấp cấp 3 của phép biến đổi $D_2-2D_1$ và ma trận ngược của nó.</div>`,
            say: "Chào em. Đây là video của dạng bảy, biến đổi sơ cấp và ma trận sơ cấp. Đề bài rất ngắn: viết ma trận sơ cấp cấp ba của phép biến đổi đê hai trừ hai đê một, và viết ma trận ngược của nó. Video này thầy sẽ giải thật chậm, và quan trọng hơn, thầy sẽ dạy em cả dạng bài, để lần sau em viết được ngay trong mười giây." },
          { html: R`<div class="chips"><span class="chip c1">Cấp 3 ⇒ ma trận $3\times3$</span><span class="chip c2">Phép: $D_2-2D_1$</span><span class="chip c3">Hỏi: $E$ và $E^{-1}$</span></div><div class="callout">$D_2-2D_1$ nghĩa là: dòng 2 mới = dòng 2 cũ trừ 2 lần dòng 1.</div>`,
            say: "Thầy gạch chân ba điều. Một: cấp ba, nên ma trận có cỡ ba nhân ba. Hai: phép biến đổi là đê hai trừ hai đê một, nghĩa là dòng hai mới bằng dòng hai cũ trừ hai lần dòng một. Ba: đề hỏi hai ma trận, E và E nghịch đảo. Nhớ là phép biến đổi này chỉ tác động lên dòng hai, dòng một và dòng ba giữ nguyên." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7: khi nào nhận ra, các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — khi nào dùng</span>Đề bảo: <b>viết ma trận sơ cấp</b>, ma trận ngược của nó; giải thích vì sao $EA$ là $A$ sau một phép biến đổi; <b>đưa ma trận về $I$</b>; tìm quan hệ $B^{-1}$ với $A^{-1}$ khi $B$ là $A$ đổi dòng.</div>`,
            say: "Nhận diện dạng bảy. Em gặp dạng này khi đề nói đến chữ ma trận sơ cấp, hoặc bảo viết ma trận của một phép biến đổi dòng hay cột, hoặc bảo đưa một ma trận về ma trận đơn vị, hoặc hỏi quan hệ giữa ma trận ngược của A và của B, khi B nhận được từ A bằng cách đổi dòng. Tất cả đều xoay quanh một khái niệm: ma trận sơ cấp." },
          { html: R`<div class="step"><b class="n">1</b><span>Làm phép biến đổi lên $I$ để được $E$ (mục 2.7); $E^{-1}$ là ma trận của phép <b>ngược</b>.</span></div><div class="step"><b class="n">2</b><span>Biến đổi <b>dòng</b> = nhân <b>trái</b>; biến đổi <b>cột</b> = nhân <b>phải</b>.</span></div><div class="step"><b class="n">3</b><span>Đưa về $I$: Gauss–Jordan, ghi rõ từng phép.</span></div>`,
            say: "Ba bước chung của dạng này. Bước một: làm đúng phép biến đổi ấy lên ma trận đơn vị, ta được ma trận sơ cấp E; còn E nghịch đảo là ma trận của phép biến đổi ngược. Bước hai: nhớ biến đổi dòng tương ứng nhân trái với E, biến đổi cột tương ứng nhân phải. Bước ba: khi cần đưa ma trận về I thì chạy thuật toán Gauss Jordan và ghi rõ từng phép biến đổi." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: làm phép lên $I$, phép ngược — Ch. II §2.7</span><span class="chip c2">Cách 2: $E=I-2E_{21}$, $E_{21}^2=O$ — Ch. II §2.3</span><span class="chip c3">Cách 3: Gauss–Jordan $(E\mid I)$ hoặc phụ hợp — Ch. II §3.7, Ch. V</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: làm phép biến đổi lên ma trận đơn vị, rồi dùng phép biến đổi ngược, mục hai chấm bảy chương hai. Cách hai: viết E bằng I trừ hai lần ma trận E hai một, rồi dùng tính chất bình phương của E hai một bằng không, mục hai chấm ba. Cách ba: dùng Gauss Jordan ở chương hai, hoặc công thức phụ hợp ở chương năm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Ma trận sơ cấp và quy tắc “dòng trái, cột phải” (Ch. II §2.7)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.7 — ba biến đổi sơ cấp</span>1) Đổi chỗ: $D_i\leftrightarrow D_j$. &nbsp; 2) Nhân: $\alpha D_i$, $\alpha\neq0$. &nbsp; 3) Cộng bội: $D_i+\alpha D_j$, $i\neq j$.<br>Với cột cũng vậy: $C_i\leftrightarrow C_j$, $\alpha C_i$, $C_i+\alpha C_j$.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm bảy. Có ba loại biến đổi sơ cấp. Loại một: đổi chỗ hai dòng. Loại hai: nhân một dòng với một số alpha khác không. Loại ba: cộng vào dòng i bội alpha của một dòng j khác. Với cột thì có ba loại tương tự. Đề của chúng ta, đê hai trừ hai đê một, thuộc loại ba, với i bằng hai, j bằng một, và alpha bằng trừ hai." },
          { html: R`<div class="box def"><span class="lbl">Ma trận sơ cấp</span>Làm phép biến đổi $d$ lên ma trận đơn vị: $E=d(I)$ (hoặc $c(I)$ với phép biến đổi cột $c$).</div><div class="callout">Ma trận sơ cấp luôn <b>vuông</b>, cùng cấp với $I$.</div>`,
            say: "Ma trận sơ cấp là gì? Lấy ma trận đơn vị I, làm lên nó đúng một phép biến đổi sơ cấp d, kết quả là ma trận sơ cấp E bằng d của I. Nếu dùng phép biến đổi cột c thì ta có c của I. Ma trận sơ cấp luôn là ma trận vuông, cùng cấp với ma trận đơn vị đã dùng. Với đề này, ta dùng I ba để E có cấp ba." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề (Ch. II §2.7)</span>Biến đổi <b>dòng</b>: $d(A)=d(I)\cdot A=EA$ — nhân <b>trái</b>.<br>Biến đổi <b>cột</b>: $c(A)=A\cdot c(I)$ — nhân <b>phải</b>.</div><div class="callout">Nhớ: <b>dòng – trái, cột – phải</b>.</div>`,
            say: "Đây là mệnh đề quan trọng nhất của dạng bảy. Làm một phép biến đổi dòng lên ma trận A cho kết quả giống hệt nhân trái A với ma trận sơ cấp E. Còn làm một phép biến đổi cột lên A thì giống nhân phải A với ma trận sơ cấp tương ứng. Nhớ câu: dòng thì trái, cột thì phải. Câu này em nên thuộc, vì nó cứu em trong rất nhiều bài." }
        ]},
        { title: "Bảng ba loại và vị trí của hệ số alpha", kind: "concept", steps: [
          { html: R`<table class="mini"><tr><th>Phép $d$</th><th>$E=d(I)$</th><th>Phép ngược</th><th>$E^{-1}$</th></tr><tr><td>$D_i\leftrightarrow D_j$</td><td>$I$ đổi dòng $i,j$</td><td>chính nó</td><td>$=E$</td></tr><tr><td>$\alpha D_i$</td><td>$\alpha$ ở ô $(i,i)$</td><td>$\frac1\alpha D_i$</td><td>$\frac1\alpha$ ở ô $(i,i)$</td></tr><tr><td>$D_i+\alpha D_j$</td><td>$\alpha$ ở ô $(i,j)$</td><td>$D_i-\alpha D_j$</td><td>$-\alpha$ ở ô $(i,j)$</td></tr></table>`,
            say: "Đây là bảng em cần thuộc: ba loại phép biến đổi, ma trận sơ cấp, phép ngược và ma trận ngược. Đổi chỗ hai dòng: phép ngược là chính nó, nên E nghịch đảo bằng E. Nhân dòng i với alpha: phép ngược là nhân với một chia alpha, nên chỉ cần nghịch đảo số ở ô i i. Cộng alpha lần dòng j vào dòng i: phép ngược là trừ alpha lần dòng j, nên đổi dấu số alpha ở ô i j." },
          { html: R`<div class="box warn"><span class="lbl">Vị trí của $\alpha$</span>Phép $D_i+\alpha D_j$ trên $I$: dòng $i$ thành $e_i+\alpha e_j$ ⇒ $\alpha$ nằm ở <b>ô $(i,j)$</b> (dòng $i$, cột $j$), các ô khác như $I$.</div><div class="callout">Đề này: $i=2$, $j=1$, $\alpha=-2$ ⇒ số $-2$ nằm ở ô $(2,1)$.</div>`,
            say: "Thầy nhấn mạnh vị trí của hệ số alpha, nơi học sinh hay nhầm nhất. Phép đê i cộng alpha đê j: dòng i của I vốn là vectơ e i, sau phép biến đổi nó thành e i cộng alpha lần e j. Vectơ này có số một ở vị trí i và số alpha ở vị trí j. Cho nên alpha nằm ở ô dòng i cột j. Ở đề của ta, i là hai, j là một, alpha là trừ hai, nên số trừ hai nằm ở dòng hai cột một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — ma trận $E_{ij}$</span>$E_{ij}$: chỉ ô $(i,j)$ bằng 1, còn lại 0. Quy tắc nhân: $$E_{ij}E_{kl}=\begin{cases}E_{il}&j=k\\O&j\neq k\end{cases}$$ Do đó $E_{ij}^2=O$ khi $i\neq j$, và $D_i+\alpha D_j$ có $E=I+\alpha E_{ij}$.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm ba, dùng cho cách hai. Ký hiệu E i j là ma trận chỉ có ô dòng i cột j bằng một, còn lại bằng không. Nhân E i j với E k l: nếu chỉ số giữa j và k bằng nhau thì được E i l, còn không thì được ma trận không. Hệ quả: nếu i khác j thì bình phương của E i j bằng ma trận không. Và ma trận sơ cấp của đê i cộng alpha đê j chính là I cộng alpha lần E i j." },
          { html: R`<div class="box def"><span class="lbl">Cách 3 cần</span><b>Ch. II §3.7</b>: $(E\mid I)\to(I\mid E^{-1})$ bằng biến đổi dòng.<br><b>Ch. V</b>: $E^{-1}=\dfrac1{\det E}\,\widetilde E$ ($\widetilde E$ = ma trận phụ hợp), cần $\det E\neq0$.</div>`,
            say: "Lý thuyết thứ ba, cho cách ba. Ở chương hai, mục ba chấm bảy: viết E ghép với I rồi biến đổi dòng sao cho vế trái thành I, thì vế phải thành E nghịch đảo. Ở chương năm: E nghịch đảo bằng một chia định thức của E, nhân ma trận phụ hợp của E, điều kiện là định thức khác không. Hai công thức này đều đúng, nhưng sẽ rất dài cho bài này, và thầy sẽ cho em thấy vì sao." },
          { html: R`<div class="box thm"><span class="lbl">Đưa ma trận về $I$</span>Nếu $E_k\cdots E_2E_1A=I$ thì $A^{-1}=E_k\cdots E_2E_1$ và $A=E_1^{-1}E_2^{-1}\cdots E_k^{-1}$ — nên mỗi lần biến đổi, ghi lại <b>phép</b> và <b>ma trận sơ cấp</b>.</div>`,
            say: "Một ý nữa của dạng bảy, để em thấy toàn cảnh. Khi đưa ma trận A về I bằng k phép biến đổi dòng, tương ứng k ma trận sơ cấp, thì tích E k đến E một nhân A bằng I. Suy ra A nghịch đảo bằng tích đó, và A bằng tích các ma trận nghịch đảo theo thứ tự ngược lại. Vì vậy việc viết đúng và đảo đúng ma trận sơ cấp quyết định nhiều bài khác." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Làm phép biến đổi lên I, phép ngược", title: "Cách nhanh nhất: đọc E và E⁻¹ (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $I_3$, làm phép $D_2-2D_1$ lên nó để được $E$. Rồi viết phép ngược và ma trận $E^{-1}$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận đơn vị cấp ba, làm đê hai trừ hai đê một lên nó để được E, rồi viết phép ngược và ma trận E nghịch đảo. Làm xong hãy bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`$$I_3=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$$<div class="callout">Dòng 1: $(1,0,0)$ — dòng 2: $(0,1,0)$ — dòng 3: $(0,0,1)$.</div>`,
            say: "Bước một: viết ma trận đơn vị cấp ba. Dòng một là một, không, không. Dòng hai là không, một, không. Dòng ba là không, không, một. Ta sẽ biến đổi đúng ma trận này." },
          { html: R`<div class="step"><b class="n">1</b><span>Dòng 2 mới $=$ dòng 2 cũ $-2\cdot$ dòng 1.</span></div>$$(0,1,0)-2\,(1,0,0)=(-2,1,0)$$`,
            say: "Bước hai: tính dòng hai mới. Dòng hai cũ là không, một, không. Trừ hai lần dòng một, tức là trừ hai nhân một, không, không, bằng trừ hai, không, không. Ta tính từng phần tử: không trừ hai nhân một bằng trừ hai; một trừ hai nhân không bằng một; không trừ hai nhân không bằng không. Vậy dòng hai mới là trừ hai, một, không." },
          { html: R`<div class="step"><b class="n">2</b><span>Dòng 1 và dòng 3 giữ nguyên (phép chỉ đổi dòng 2).</span></div>$$E=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}$$`,
            say: "Bước ba: các dòng còn lại không đổi. Dòng một vẫn là một, không, không. Dòng ba vẫn là không, không, một. Vậy ma trận sơ cấp E là: dòng một một, không, không; dòng hai trừ hai, một, không; dòng ba không, không, một. Em thấy số trừ hai nằm đúng ở dòng hai cột một, như thầy đã nói ở phần lý thuyết." },
          { html: R`<div class="box thm"><span class="lbl">Vì sao đúng? (Ch. II §2.7)</span>$d(A)=d(I)A=EA$: nhân trái với $E$ cho đúng $A$ sau phép $D_2-2D_1$ — đây là <b>nghĩa</b> của $E$.</div>`,
            say: "Hỏi: tại sao ma trận này xứng đáng được gọi là ma trận của phép đê hai trừ hai đê một? Vì mệnh đề mục hai chấm bảy: d của A bằng d của I nhân A, tức là E nhân A. Nói cách khác, nhân trái A với E cho ra đúng ma trận A sau khi đã làm phép đê hai trừ hai đê một. Đây là ý nghĩa của ma trận sơ cấp." },
          { html: R`<div class="step"><b class="n">3</b><span>Phép ngược của “trừ 2 lần dòng 1” là “<b>cộng</b> 2 lần dòng 1”.</span></div>$$D_2-2D_1\ \xrightarrow{\ \text{ngược}\ }\ D_2+2D_1$$`,
            say: "Bước bốn: tìm phép biến đổi ngược. Phép đê hai trừ hai đê một lấy dòng hai trừ đi hai lần dòng một. Muốn hoàn lại, ta phải cộng lại hai lần dòng một, vì dòng một không bị thay đổi. Vậy phép ngược là đê hai cộng hai đê một. Quy tắc chung cho loại ba: đổi dấu hệ số alpha." },
          { html: R`<div class="step"><b class="n">4</b><span>Làm $D_2+2D_1$ lên $I_3$: dòng 2 $=(0,1,0)+2(1,0,0)=(2,1,0)$.</span></div>$$E^{-1}=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}$$`,
            say: "Bước năm: làm phép đê hai cộng hai đê một lên ma trận đơn vị. Dòng hai mới bằng không, một, không, cộng hai nhân một, không, không, bằng hai, một, không. Vậy E nghịch đảo có dòng hai là hai, một, không, các dòng còn lại như ma trận đơn vị. Ta lý giải được: E nghịch đảo chính là E với số trừ hai đổi thành số hai." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao $E^{-1}$ đúng?</span>$d'$ là phép ngược: $d'(I)\cdot E=d'(E)=d'(d(I))=I$. Nghĩa là nhân $E^{-1}=d'(I)$ vào bên trái $E$ cho $I$ (chi tiết ở bài 13).</div>`,
            say: "Giải thích vì sao E nghịch đảo đúng là ma trận của phép ngược. Gọi d phẩy là phép ngược. Theo mệnh đề, d phẩy của E bằng d phẩy của I nhân E. Mà d phẩy của E chính là d phẩy của d của I, tức là trở lại I, vì làm phép rồi làm phép ngược thì về chỗ cũ. Vậy d phẩy của I nhân E bằng I. Chứng minh đầy đủ và tổng quát em sẽ xem ở video bài mười ba." },
          { html: R`<div class="step"><b class="n">5</b><span>Thử lại: tích $E\cdot E^{-1}$, chỉ cần kiểm dòng 2.</span></div>$$(-2,1,0)\cdot E^{-1}=(-2\cdot1+1\cdot2,\ 1,\ 0)=(0,1,0)$$`,
            say: "Bước sáu: kiểm tra lại, mất khoảng mười lăm giây. Dòng hai của E là trừ hai, một, không. Nhân với ma trận E nghịch đảo: phần tử đầu bằng trừ hai nhân một, cộng một nhân hai, cộng không nhân không, bằng trừ hai cộng hai, bằng không. Hai phần tử còn lại là một và không. Dòng hai của tích là không, một, không, đúng bằng dòng hai của ma trận đơn vị. Các dòng khác hiển nhiên đúng." },
          { html: R`<div class="box ex"><span class="lbl">Đáp số</span>$E=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}$, &nbsp; $E^{-1}=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}$.</div>`,
            say: "Kết luận cách một: ma trận sơ cấp E có dòng hai là trừ hai, một, không, và ma trận ngược có dòng hai là hai, một, không. Toàn bộ bài chỉ mất khoảng một phút, và phần lớn thời gian là để viết ma trận cho đẹp." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Viết E = I − 2E₂₁, dùng E₂₁² = O", title: "Dùng ma trận E_ij (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $E$ dưới dạng $I+\alpha E_{ij}$ rồi tìm $E^{-1}$ bằng cách nhân $E$ với một ma trận thích hợp.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: viết E bằng I cộng alpha nhân E i j, rồi thử nhân E với I trừ alpha E i j và dùng quy tắc nhân các E i j.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$E$ chỉ khác $I$ ở ô $(2,1)$, nơi có $-2$ thay vì $0$.</span></div>$$E=I-2E_{21}$$`,
            say: "Bước một: so sánh E với ma trận đơn vị. E chỉ khác I ở đúng một ô, ô dòng hai cột một, nơi có số trừ hai thay cho số không. Ma trận chỉ có ô dòng hai cột một bằng một là E hai một. Vậy E bằng I trừ hai lần E hai một." },
          { html: R`$$E_{21}=\begin{pmatrix}0&0&0\\1&0&0\\0&0&0\end{pmatrix}$$<div class="callout">$E_{21}E_{21}$: chỉ số giữa là $1$ và $2$, <b>khác nhau</b> ⇒ $E_{21}^2=O$.</div>`,
            say: "Bước hai: viết E hai một, chỉ có số một ở dòng hai cột một. Tính bình phương của nó theo quy tắc E i j nhân E k l. Ở đây i bằng hai, j bằng một, k bằng hai, l bằng một. Chỉ số j là một khác k là hai, nên tích bằng ma trận không. Vậy bình phương của E hai một bằng ma trận không." },
          { html: R`$$(I-2E_{21})(I+2E_{21})=I+2E_{21}-2E_{21}-4E_{21}^2$$$$=I-4E_{21}^2=I-O=I$$`,
            say: "Bước ba: nhân ra. I trừ hai E hai một, nhân I cộng hai E hai một, bằng I, cộng hai E hai một, trừ hai E hai một, trừ bốn lần bình phương của E hai một. Hai số hạng ở giữa triệt tiêu, còn lại I trừ bốn lần bình phương của E hai một. Vì bình phương này bằng ma trận không, nên kết quả bằng I." },
          { html: R`<div class="callout">Hai ma trận $I-2E_{21}$ và $I+2E_{21}$ <b>giao hoán</b> (đều là đa thức của $E_{21}$) ⇒ tích theo thứ tự ngược cũng bằng $I$.</div>$$E^{-1}=I+2E_{21}=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}$$`,
            say: "Bước bốn: định nghĩa ma trận ngược đòi hỏi tích bằng I ở cả hai phía. Hai ma trận I trừ hai E hai một và I cộng hai E hai một đều là đa thức của E hai một nên giao hoán với nhau, tích theo thứ tự ngược cũng bằng I. Vậy E nghịch đảo bằng I cộng hai E hai một, tức là ma trận có số hai ở dòng hai cột một. Kết quả trùng với cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Gauss–Jordan (E | I) hoặc phụ hợp", title: "Đúng nhưng dài (≈ 3–5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $(E\mid I)$ và đưa vế trái về $I$ bằng biến đổi dòng. Xem cần bao nhiêu phép.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận E ghép với I, rồi biến đổi dòng đưa vế trái về ma trận đơn vị, và đếm xem cần mấy phép biến đổi.", wait: 60 },
          { html: R`$$\left(\begin{array}{ccc|ccc}1&0&0&1&0&0\\-2&1&0&0&1&0\\0&0&1&0&0&1\end{array}\right)$$<div class="callout">Vế trái đã gần bằng $I$: chỉ còn ô $(2,1)=-2$ cần khử.</div>`,
            say: "Bước một: viết ma trận E ghép với ma trận đơn vị. Nhìn vế trái, ta thấy nó gần như đã là ma trận đơn vị: chỉ còn ô dòng hai cột một bằng trừ hai là chưa phải số không. Vậy chỉ cần một phép biến đổi để khử số này." },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2+2D_1$: khử ô $(2,1)$ ở vế trái.</span></div>$$\left(\begin{array}{ccc|ccc}1&0&0&1&0&0\\0&1&0&2&1&0\\0&0&1&0&0&1\end{array}\right)$$`,
            say: "Bước hai: làm đê hai cộng hai đê một. Ở vế trái, dòng hai thành trừ hai cộng hai nhân một, bằng không; một; không. Ở vế phải, dòng hai thành không cộng hai nhân một, bằng hai; một cộng hai nhân không, bằng một; không. Vế trái thành I, vế phải là ma trận có dòng hai là hai, một, không. Đó chính là E nghịch đảo, và phép biến đổi này chính là phép của cách một, chỉ viết dài hơn." },
          { html: R`<div class="box warn"><span class="lbl">Phụ hợp (Ch. V)</span>$\det E=1\cdot1\cdot1=1$ (ma trận tam giác). Phải tính 9 phần bù đại số; chỉ $A_{12}=-\begin{vmatrix}-2&0\\0&1\end{vmatrix}=2$ khác 0 ngoài đường chéo.</div>`,
            say: "Bước ba: thử cách phụ hợp của chương năm. Định thức của E bằng một, vì E là ma trận tam giác dưới có ba số một trên đường chéo. Sau đó phải tính chín phần bù đại số. Tám trong chín phần bù là các số đơn giản, và chỉ có phần bù dòng một cột hai khác không ngoài đường chéo, bằng trừ định thức con trừ hai, không, không, một, tức là bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Chuyển vị ma trận phần bù rồi chia $\det E=1$:</span></div>$$E^{-1}=\widetilde E=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}$$`,
            say: "Bước bốn: ma trận phụ hợp là chuyển vị của ma trận các phần bù đại số. Số hai nằm ở dòng một cột hai của ma trận phần bù, sau khi chuyển vị thì chuyển xuống dòng hai cột một. Chia cho định thức bằng một, ta được E nghịch đảo có số hai ở dòng hai cột một, trùng hai cách trước. Nhưng em thấy cách này phải đi qua chín phần bù, rất tốn thời gian so với bài toán chỉ có một phép biến đổi." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. Phép lên $I$, phép ngược</td><td>Ch. II §2.7</td><td>≈ 1 phút</td><td><b>Luôn dùng đầu tiên</b></td></tr><tr><td>2. $I-2E_{21}$</td><td>Ch. II §2.3</td><td>≈ 1 phút</td><td>cần chứng minh tích $=I$</td></tr><tr><td>3. $(E\mid I)$ / phụ hợp</td><td>Ch. II §3.7, Ch. V</td><td>≈ 3–5 phút</td><td>không nên dùng ở bài này</td></tr></table>`,
            say: "Chọn cách nào? Với bài này, cách một nhanh nhất, khoảng một phút. Cách hai cũng chỉ khoảng một phút nhưng cần quen với ma trận E i j, em dùng khi đề yêu cầu chứng minh tích bằng I. Cách ba mất ba đến năm phút, mà thực chất là cách một viết dài ra, nên khi thi đừng dùng ở bài này." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Quy tắc chung khi thi</span>Gặp ma trận sơ cấp: <b>đọc</b> ma trận ngược trong 10 giây — loại cộng: <b>đổi dấu</b> hệ số; loại nhân: <b>nghịch đảo</b> hệ số; loại đổi chỗ: <b>giữ nguyên</b>.</div>`,
            say: "Quy tắc chung khi thi. Gặp ma trận sơ cấp, em đọc ma trận ngược trong mười giây. Nếu là loại cộng bội dòng, đổi dấu hệ số alpha giữ nguyên vị trí. Nếu là loại nhân một dòng với alpha, thay alpha bằng một chia alpha. Nếu là loại đổi chỗ hai dòng, ma trận ngược chính là nó. Chỉ khi đề hỏi chứng minh mới viết ra tích bằng I; khi chỉ cần đáp số, cách một là đủ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Luyện viết nhanh E và E⁻¹ cho ba phép khác", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Phép (cấp 3)</th><th>Điểm khác $I$</th><th>$E^{-1}$ khác $I$ ở</th></tr><tr><td>$D_3+4D_1$</td><td>ô $(3,1)=4$</td><td>ô $(3,1)=-4$</td></tr><tr><td>$D_1+3D_3$</td><td>ô $(1,3)=3$</td><td>ô $(1,3)=-3$</td></tr><tr><td>$5D_3$</td><td>ô $(3,3)=5$</td><td>ô $(3,3)=\frac15$</td></tr></table>`,
            say: "Mẹo nhìn nhanh, luyện viết ngay. Phép đê ba cộng bốn đê một: số bốn nằm ở dòng ba cột một, ma trận ngược có số trừ bốn ở chính ô đó. Phép đê một cộng ba đê ba: số ba ở dòng một cột ba, ma trận ngược có số trừ ba. Phép năm đê ba, nhân dòng ba với năm: số năm ở ô ba ba, ma trận ngược có số một phần năm. Em thấy chỉ cần nhìn là viết được." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: dòng ↔ cột</span>Cùng ma trận $E$ nhưng <b>nhân phải</b> thì thành phép <b>cột</b>: cột $j$ của $AE$ $=\sum_k a^{(k)}E_{kj}$, nên với $E_{21}=-2$: cột 1 của $AE$ $=C_1-2C_2$.</div><div class="callout">$E(D_i+\alpha D_j)=E(C_j+\alpha C_i)$ — <b>đảo</b> chỉ số.</div>`,
            say: "Bẫy lớn nhất của dạng bảy: nhầm dòng và cột. Cùng một ma trận E, nếu nhân trái thì nó thực hiện đê hai trừ hai đê một. Nếu nhân phải thì nó thực hiện phép biến đổi cột: cột một của tích bằng cột một trừ hai lần cột hai, chứ không phải cột hai trừ hai lần cột một. Quy tắc: đê i cộng alpha đê j có cùng ma trận với xê j cộng alpha xê i, tức là đảo hai chỉ số khi chuyển từ dòng sang cột." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Lấy một ma trận $A$ bất kỳ, nhân trái $EA$: chỉ <b>dòng 2</b> đổi thành $a_{2\bullet}-2a_{1\bullet}$, hai dòng kia nguyên. Nhân $EE^{-1}$ chỉ cần kiểm ô $(2,1)$: $-2+2=0$.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Thứ nhất, nhân E vào một ma trận bất kỳ A bên trái: chỉ dòng hai đổi, thành dòng hai trừ hai lần dòng một, hai dòng kia giữ nguyên; đúng phép đê hai trừ hai đê một thì E đúng. Thứ hai, kiểm tích E với E nghịch đảo: chỉ có ô dòng hai cột một có thể khác không, và nó bằng trừ hai cộng hai, bằng không, nên tích bằng I." },
          { html: R`<div class="box warn"><span class="lbl">Lỗi hay gặp</span><div class="step"><b class="n">1</b><span>Đặt $\alpha$ <b>sai ô</b> (ô $(1,2)$ thay vì $(2,1)$).</span></div><div class="step"><b class="n">2</b><span>Viết $E^{-1}$ <b>cùng dấu</b> với $E$, hoặc lấy <b>nghịch đảo</b> số $-2$ thành $-\frac12$ (chỉ đúng cho loại nhân).</span></div><div class="step"><b class="n">3</b><span>Nhầm “nhân trái = cột”.</span></div></div>`,
            say: "Ba lỗi hay gặp. Một: đặt số trừ hai sai ô, nhớ phép đê i cộng alpha đê j thì alpha ở dòng i cột j, tức dòng hai cột một. Hai: viết ma trận ngược cùng dấu với E, hoặc lấy nghịch đảo kiểu một chia trừ hai, thành trừ một nửa; nghịch đảo số chỉ dùng cho loại nhân dòng, còn loại cộng thì đổi dấu. Ba: nhầm nhân trái là phép cột. Nhân trái là dòng, nhân phải là cột." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ cả dạng", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$E=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}$, $E^{-1}=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}$.</div><div class="callout">Phép $D_2-2D_1$; ngược $D_2+2D_1$.</div>`,
            say: "Tổng kết. Đáp số của bài: E là ma trận đơn vị cấp ba với số trừ hai ở dòng hai cột một. E nghịch đảo giống thế nhưng số hai thay cho trừ hai. Phép biến đổi là đê hai trừ hai đê một, phép ngược là đê hai cộng hai đê một. Em nhớ lại xem ba cách và cách nào là nhanh nhất." },
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ cả Dạng 7</span><div class="step"><b class="n">1</b><span>$E=d(I)$; $E^{-1}$ = ma trận của phép ngược.</span></div><div class="step"><b class="n">2</b><span>Dòng – nhân <b>trái</b>; cột – nhân <b>phải</b>.</span></div><div class="step"><b class="n">3</b><span>$D_i+\alpha D_j$: $\alpha$ ở ô $(i,j)$; ngược đổi dấu.</span></div><div class="step"><b class="n">4</b><span>$\alpha D_i$: nghịch đảo $\frac1\alpha$; đổi chỗ: giữ nguyên.</span></div></div>`,
            say: "Bốn ý cần nhớ của cả dạng bảy. Một: ma trận sơ cấp là d của I, ma trận ngược là ma trận của phép ngược. Hai: dòng thì nhân trái, cột thì nhân phải. Ba: phép đê i cộng alpha đê j có số alpha ở dòng i cột j, và phép ngược đổi dấu. Bốn: phép nhân dòng với alpha thì ngược là một chia alpha, phép đổi chỗ thì ngược là chính nó. Các video bài mười ba, mười năm và bài một của lý thuyết sẽ đào sâu từng ý." }
        ]}
      ]}
    ]
  };
})();
