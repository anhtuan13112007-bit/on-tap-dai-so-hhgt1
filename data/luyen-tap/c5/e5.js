/* Video giải bài — Chương 5, e5: Bài 5 — Giáo trình (chứng minh ba công thức về định thức) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e5"] = {
    id: "g-e5", title: "Bài 5 — Chứng minh ba công thức về định thức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 5 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A$, $B$ là các ma trận vuông cấp $n$, và $\lambda$ là số. Chứng minh công thức sau:<br>a) $\det(\lambda A)=\lambda n\det A$.<br>b) $\det({}^tA-\lambda I)=\det(A-\lambda I)$.<br>c) $\det(A-\lambda I)=\det(P^{-1}AP-\lambda I)$, với $P$ khả nghịch.</div>`,
            say: "Chào em. Đây là video giải bài năm trong giáo trình. Đề cho A và B là các ma trận vuông cấp n, và lambda là một số. Yêu cầu chứng minh ba công thức. Ý a: định thức của lambda A bằng lambda n nhân định thức A, theo đề in. Ý b: định thức của chuyển vị của A trừ lambda I bằng định thức của A trừ lambda I. Ý c: định thức của A trừ lambda I bằng định thức của P nghịch đảo A P trừ lambda I, với P là ma trận khả nghịch." },
          { html: R`<div class="box warn"><span class="lbl">⚠ Đề in thiếu dấu mũ ở ý a)</span>Đề in $\lambda n\det A$. Công thức đúng: $$\det(\lambda A)=\lambda^{\,n}\det A.$$ Thử $A=I_2$, $\lambda=3$: $\det(3I_2)=9=3^2$, còn $\lambda n\det A=3\cdot2\cdot1=6\neq9$.</div>`,
            say: "Thầy lưu ý một lỗi in ở ý a. Đề in lambda n nhân định thức A, thiếu dấu mũ. Công thức đúng là lambda mũ n nhân định thức A. Em thử với A là ma trận đơn vị cấp hai và lambda bằng ba. Ba nhân ma trận đơn vị là ma trận chéo ba, ba, định thức bằng chín, chính là ba bình phương. Còn công thức in cho ba nhân hai nhân một, bằng sáu, khác chín. Ta giữ nguyên đề và chứng minh công thức đúng, có dấu mũ." },
          { html: R`<div class="chips"><span class="chip c1">Bài chứng minh thuần lý thuyết</span><span class="chip c2">3 ý a), b), c) độc lập</span><span class="chip c3">Mỗi ý cần: 1 định lý + 1 phép biến đổi</span></div><div class="callout">Không có số cụ thể: mọi bước phải dựa vào <b>định nghĩa / định lý có tên</b> (mục nào của chương nào).</div>`,
            say: "Thầy gạch chân. Một: đây là bài chứng minh thuần lý thuyết, không có số cụ thể. Hai: ba ý a, b, c độc lập nhau, mỗi ý chứng minh riêng. Ba: mỗi ý chỉ cần một định lý có tên cộng một phép biến đổi biểu thức. Vì không có số, người chấm sẽ xem em dựa vào định nghĩa hay định lý nào ở mục nào. Nên mỗi dòng em viết đều phải có lý do kèm theo, chứ không được viết lướt." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Chứng minh đẳng thức định thức", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng bài</span>Chứng minh một đẳng thức giữa các định thức: <b>viết lại biểu thức bên trong dấu $\det$</b> thành dạng chuyển vị / tích / đưa thừa số, rồi dùng các tính chất của $\det$ ở Ch. V §2.</div>`,
            say: "Nhận diện. Đây là bài chứng minh một đẳng thức giữa các định thức, và ba ý đều có chung một ý tưởng: viết lại biểu thức bên trong dấu định thức thành dạng quen thuộc, như một chuyển vị, một tích, hoặc một cột có thừa số chung, rồi dùng các tính chất của định thức ở mục hai chương năm. Mỗi ý có đúng một công cụ chính." },
          { html: R`<div class="chips"><span class="chip c1">a) Cách 1: (D2) từng cột</span><span class="chip c2">a) Cách 2: $\lambda A=(\lambda I)A$, $\det AB=\det A\det B$</span><span class="chip c3">b), c): một hướng</span></div>`,
            say: "Phân loại các cách. Ý a có hai cách thật sự khác nhau. Cách một: dùng tính chất D hai cho từng cột, mục hai chấm hai. Cách hai: viết lambda A bằng lambda I nhân A, rồi dùng định thức của tích, mệnh đề hai chấm ba. Ý b và ý c thì chỉ có một hướng hợp lý, em hãy nghe thầy nói thẳng ở bước sau." },
          { html: R`<div class="box warn"><span class="lbl">Nói thẳng: b) và c) chỉ có MỘT hướng</span>b): viết $\,{}^tA-\lambda I$ thành chuyển vị của $A-\lambda I$, dùng $\det{}^tX=\det X$.<br>c): viết $P^{-1}AP-\lambda I=P^{-1}(A-\lambda I)P$, dùng $\det$ của tích.<br>Ta chỉ đưa <b>hai cách trình bày</b>, không bịa thêm cách.</div>`,
            say: "Nói thẳng với em. Ý b và ý c chỉ có một hướng chứng minh hợp lý. Ý b: viết chuyển vị của A trừ lambda I thành chuyển vị của A trừ lambda I, rồi dùng định thức của chuyển vị bằng định thức. Ý c: viết P nghịch đảo A P trừ lambda I thành P nghịch đảo nhân A trừ lambda I nhân P, rồi dùng định thức của tích. Thầy sẽ không bịa ra cách thứ hai về mặt toán học, chỉ đưa hai cách trình bày khác nhau cho cùng một lập luận." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho từng ý", scenes: [
        { title: "Chương 5, mục 2.1–2.3 và ví dụ 1.5b", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — (D2)</span>$\det(\dots,\alpha a_j,\dots)=\alpha\det(\dots,a_j,\dots)$ — đưa $\alpha$ ra khỏi <b>một cột</b>. Dùng cho ý a), Cách 1.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục hai chấm hai, tính chất D hai. Nếu nhân một cột với số alpha thì định thức nhân alpha. Nói cách khác, đưa alpha ra khỏi một cột thì định thức nhân alpha. Chú ý: chỉ ra khỏi một cột mỗi lần. Tính chất này dùng cho ý a, cách một. Nó còn đúng cả khi alpha bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.1 — Mệnh đề 2.1</span>$\det{}^tX=\det X$.<br><span class="lbl">Ch. II — chuyển vị</span>$\,{}^t(X-Y)={}^tX-{}^tY$, $\ {}^t(\lambda X)=\lambda\,{}^tX$, $\ {}^tI=I$.</div>`,
            say: "Lý thuyết thứ hai, cho ý b. Mệnh đề hai chấm một chương năm: định thức của ma trận chuyển vị bằng định thức của ma trận ban đầu. Cộng thêm các tính chất chuyển vị ở chương hai: chuyển vị của hiệu bằng hiệu các chuyển vị, chuyển vị của lambda nhân ma trận bằng lambda nhân chuyển vị, và chuyển vị của ma trận đơn vị chính là ma trận đơn vị." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.3 — Mệnh đề 2.3</span>$\det(XY)=\det X\det Y$; $X$ khả nghịch ⇒ $\det(X^{-1})=\dfrac1{\det X}$ (và $\det X\neq0$).</div><div class="callout">Ví dụ 1.5b: ma trận chéo (tam giác) có $\det=$ tích đường chéo.</div>`,
            say: "Lý thuyết thứ ba, cho ý a cách hai và ý c. Mệnh đề hai chấm ba: định thức của tích bằng tích các định thức. Nếu ma trận X khả nghịch thì định thức của X nghịch đảo bằng một chia định thức X, và định thức X khác không. Thêm ví dụ một chấm năm b: định thức của ma trận chéo bằng tích các phần tử trên đường chéo. Ở đây định thức là các số thực, nên phép nhân của chúng giao hoán." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — tích ma trận</span>$X(Y+Z)=XY+XZ$, $\ (\lambda I)X=\lambda X=X(\lambda I)$, $\ P^{-1}IP=I$. Phép nhân ma trận <b>không giao hoán</b> nhưng $\lambda I$ giao hoán với mọi ma trận.</div>`,
            say: "Lý thuyết thứ tư, chương hai, các phép tính ma trận cần dùng. Tính phân phối: X nhân Y cộng Z bằng X Y cộng X Z. Lambda I nhân X bằng lambda X, và bằng X nhân lambda I. Và P nghịch đảo nhân I nhân P bằng I. Em nhớ phép nhân ma trận không giao hoán, nhưng ma trận lambda I, tức một số nhân ma trận đơn vị, thì giao hoán được với mọi ma trận. Điều này rất hay dùng ở ý c." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: (D2) từng cột", title: "Đưa λ ra khỏi từng cột, n lần (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Viết $\lambda A$ theo các cột $a_1,\dots,a_n$. Dùng (D2) đưa $\lambda$ ra khỏi cột 1, cột 2, … và đếm số lần.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Gọi a một đến a n là các cột của A. Hãy viết ma trận lambda A theo các cột, rồi dùng D hai đưa lambda ra khỏi cột một, rồi cột hai, và cứ thế. Đếm xem tổng cộng đưa lambda ra bao nhiêu lần, để biết lũy thừa của lambda.", wait: 45 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\lambda A$: nhân số với ma trận = nhân <b>mỗi phần tử</b>, nên mỗi cột nhân $\lambda$.</span></div>$$\lambda A=(\lambda a_1,\ \lambda a_2,\ \dots,\ \lambda a_n)$$`,
            say: "Bước một. Nhân một số lambda với ma trận A nghĩa là nhân từng phần tử của A với lambda. Vậy mỗi cột của A được nhân với lambda. Nếu A có các cột a một, a hai, đến a n, thì lambda A có các cột lambda a một, lambda a hai, đến lambda a n. Định thức của lambda A là định thức của hệ n cột này." },
          { html: R`<div class="step"><b class="n">B2</b><span>(D2) với cột 1:</span></div>$$\det(\lambda a_1,\lambda a_2,\dots)=\lambda\det(a_1,\lambda a_2,\dots,\lambda a_n)$$`,
            say: "Bước hai. Áp dụng D hai cho cột một: đưa lambda ra khỏi cột một, định thức nhân lambda. Ta được lambda nhân định thức với cột một là a một, còn các cột từ hai đến n vẫn là lambda a hai, đến lambda a n. Một lần đã đưa ra, còn n trừ một cột chưa xử lý." },
          { html: R`<div class="step"><b class="n">B3</b><span>(D2) với cột 2:</span></div>$$=\lambda\cdot\lambda\det(a_1,a_2,\lambda a_3,\dots,\lambda a_n)$$`,
            say: "Bước ba. Làm tương tự với cột hai: đưa lambda ra khỏi cột hai, nhân thêm một thừa số lambda. Bây giờ ta có lambda nhân lambda nhân định thức với hai cột đầu là a một và a hai, các cột còn lại là lambda a ba, đến lambda a n. Mỗi cột chỉ được đưa ra một lần, và mỗi lần chỉ sinh ra một thừa số lambda." },
          { html: R`<div class="step"><b class="n">B4</b><span>Lặp lại cho cột $3,\dots,n$: tổng cộng $n$ lần</span></div>$$\det(\lambda A)=\lambda^n\det(a_1,\dots,a_n)=\lambda^n\det A$$`,
            say: "Bước bốn. Lặp lại cho cột ba, cột bốn, cho đến cột n. Tổng cộng ta đưa lambda ra n lần, vì A có n cột. Cuối cùng còn lại định thức với các cột nguyên vẹn a một đến a n, chính là định thức của A. Vậy định thức của lambda A bằng lambda mũ n nhân định thức A. Em chú ý: lũy thừa là n, số cột, chứ không phải n nhân lambda." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại với $n=2$</span>$$\begin{vmatrix}\lambda a&\lambda b\\\lambda c&\lambda d\end{vmatrix}=\lambda a\cdot\lambda d-\lambda b\cdot\lambda c=\lambda^2(ad-bc)$$ Và $\lambda=0$: $\det O=0=0^n\det A$ ✔.</div>`,
            say: "Thử lại với n bằng hai. Định thức hai nhân hai của ma trận lambda a, lambda b, lambda c, lambda d bằng lambda a nhân lambda d, trừ lambda b nhân lambda c, bằng lambda bình phương nhân a d trừ b c. Đúng với công thức. Kiểm thêm trường hợp lambda bằng không: lambda A là ma trận không, định thức bằng không, và không mũ n nhân định thức A cũng bằng không. Cách một mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: λA = (λI)A", title: "Định thức của tích (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Viết $\lambda A$ dưới dạng tích của <b>hai ma trận</b>, rồi dùng $\det(XY)=\det X\det Y$. Tính $\det(\lambda I)$.</div>`,
            say: "Ý a, cách hai, cách nhanh nhất. Em hãy dừng video và thử làm theo cách này trước. Viết lambda A dưới dạng tích của hai ma trận, trong đó một ma trận là lambda nhân ma trận đơn vị. Dùng định thức của tích, rồi tính định thức của lambda I, một ma trận có dạng rất đặc biệt.", wait: 45 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\lambda A=(\lambda I)A$ (vì $(\lambda I)A=\lambda(IA)=\lambda A$)</span></div>`,
            say: "Bước một. Ta có lambda I nhân A bằng lambda nhân I A, và I nhân A bằng A, nên bằng lambda A. Vậy lambda A viết được thành tích của ma trận lambda I với ma trận A. Ma trận lambda I là ma trận chéo cấp n với mọi phần tử trên đường chéo bằng lambda." },
          { html: R`<div class="step"><b class="n">B2</b><span>Mệnh đề 2.3: $\det(\lambda A)=\det(\lambda I)\cdot\det A$</span></div>`,
            say: "Bước hai. Áp dụng mệnh đề hai chấm ba, định thức của tích bằng tích các định thức. Định thức của lambda A bằng định thức của lambda I nhân định thức của A. Đến đây chỉ còn phải tính định thức của lambda I, cấp n." },
          { html: R`<div class="step"><b class="n">B3</b><span>$\lambda I$ là ma trận chéo (ví dụ 1.5b): tích đường chéo</span></div>$$\det(\lambda I)=\underbrace{\lambda\cdots\lambda}_{n}=\lambda^n$$`,
            say: "Bước ba. Ma trận lambda I là ma trận chéo, nên theo ví dụ một chấm năm b, định thức bằng tích các phần tử trên đường chéo. Có n phần tử, mỗi phần tử bằng lambda, nên định thức của lambda I bằng lambda mũ n. Đây chính là chỗ xuất hiện lũy thừa, và lũy thừa là số phần tử trên đường chéo, tức cấp n." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý a)</span>$\det(\lambda A)=\det(\lambda I)\det A=\lambda^n\det A$. ∎</div>`,
            say: "Kết luận ý a. Định thức của lambda A bằng lambda mũ n nhân định thức A. Chứng minh xong, chỉ ba dòng. Cách hai ngắn hơn cách một vì ta đã dùng sẵn định lý về định thức của tích. Nhưng nếu giáo trình chưa dạy định thức của tích tại thời điểm làm bài, em phải dùng cách một. Hai cách cho cùng một kết quả, và mỗi cách đều là một lời giải đủ điểm." }
        ]}
      ]},

      /* ================= Ý b) TRÌNH BÀY 1 ================= */
      { sec: "Ý b) — Cách trình bày 1: từ vế trái", title: "Biến đổi chuỗi đẳng thức (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Chứng minh $\,{}^t(A-\lambda I)={}^tA-\lambda I$, rồi suy ra $\det({}^tA-\lambda I)=\det(A-\lambda I)$.</div>`,
            say: "Ý b. Em hãy dừng video và thử làm theo cách này trước. Trước hết chứng minh chuyển vị của A trừ lambda I bằng chuyển vị của A trừ lambda I, dùng các tính chất của chuyển vị. Sau đó suy ra định thức. Thầy nhắc lại: ý này chỉ có một hướng toán học, và thầy trình bày theo hai cách viết, đầu tiên là biến đổi từ vế trái.", wait: 45 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\,{}^tI=I$ (ma trận đơn vị đối xứng), nên $\,{}^t(\lambda I)=\lambda\,{}^tI=\lambda I$</span></div>`,
            say: "Bước một. Chuyển vị của ma trận đơn vị chính là ma trận đơn vị, vì I đối xứng: phần tử i j bằng phần tử j i. Chuyển vị của lambda nhân I bằng lambda nhân chuyển vị của I, vì chuyển vị giữ phép nhân với số. Bằng lambda nhân I. Vậy lambda I không đổi khi chuyển vị." },
          { html: R`<div class="step"><b class="n">B2</b><span>$\,{}^t(A-\lambda I)={}^tA-{}^t(\lambda I)={}^tA-\lambda I$</span></div>`,
            say: "Bước hai. Chuyển vị của hiệu bằng hiệu các chuyển vị: chuyển vị của A trừ lambda I bằng chuyển vị của A trừ chuyển vị của lambda I. Theo bước một, chuyển vị của lambda I là lambda I. Vậy chuyển vị của A trừ lambda I bằng chuyển vị A trừ lambda I. Đẳng thức này nói ma trận chuyển vị A trừ lambda I chính là chuyển vị của ma trận A trừ lambda I." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b)</span>$$\det({}^tA-\lambda I)=\det\big({}^t(A-\lambda I)\big)$$$$=\det(A-\lambda I)$$(Mệnh đề 2.1 với $X=A-\lambda I$). ∎</div>`,
            say: "Bước ba, kết luận. Theo bước hai, ma trận chuyển vị A trừ lambda I chính là chuyển vị của ma trận A trừ lambda I. Mệnh đề hai chấm một nói định thức của ma trận chuyển vị bằng định thức của ma trận ban đầu. Áp dụng với X bằng A trừ lambda I, định thức của chuyển vị A trừ lambda I bằng định thức của chuyển vị của X, bằng định thức của X, tức định thức của A trừ lambda I. Chứng minh xong." }
        ]}
      ]},

      /* ================= Ý b) TRÌNH BÀY 2 ================= */
      { sec: "Ý b) — Cách trình bày 2: đi từ vế phải", title: "Hai vế gặp nhau ở giữa (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Bắt đầu từ vế <b>phải</b> $\det(A-\lambda I)$, thêm chuyển vị, và đi đến vế trái.</div>`,
            say: "Ý b, cách trình bày thứ hai. Em hãy dừng video và thử viết ngược lại: bắt đầu từ vế phải, định thức của A trừ lambda I, thêm chuyển vị, và đi đến vế trái. Về bản chất toán học đây vẫn là cùng một lập luận, chỉ khác thứ tự viết. Nhiều bạn thấy cách này ngắn hơn trên giấy thi.", wait: 45 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\det(A-\lambda I)=\det\big({}^t(A-\lambda I)\big)$ (Mệnh đề 2.1)</span></div>`,
            say: "Bước một. Bắt đầu từ vế phải, định thức của A trừ lambda I. Theo mệnh đề hai chấm một, định thức của một ma trận bằng định thức của ma trận chuyển vị của nó. Vậy định thức của A trừ lambda I bằng định thức của chuyển vị của A trừ lambda I. Đây là bước dùng định lý duy nhất của ý b." },
          { html: R`<div class="step"><b class="n">B2</b><span>$\,{}^t(A-\lambda I)={}^tA-\lambda\,{}^tI={}^tA-\lambda I$</span></div>`,
            say: "Bước hai. Tính chuyển vị của A trừ lambda I. Chuyển vị của hiệu bằng hiệu các chuyển vị, chuyển vị của lambda I bằng lambda nhân chuyển vị của I, và chuyển vị của I chính là I. Vậy chuyển vị của A trừ lambda I bằng chuyển vị A trừ lambda I. Thay vào bước một ta được định thức cần chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b)</span>$\det(A-\lambda I)=\det({}^tA-\lambda I)$. ∎ Hai cách trình bày cùng lập luận, chỉ khác chiều viết.</div>`,
            say: "Kết luận. Định thức của A trừ lambda I bằng định thức của chuyển vị A trừ lambda I, đúng cái cần chứng minh. Như vậy ý b chỉ cần hai dòng khi trình bày từ vế phải. Thầy nhắc lại để em không hiểu lầm: đây không phải hai cách toán học khác nhau, mà hai cách trình bày cùng một lập luận, chọn cách nào em thấy thuận tay hơn." }
        ]}
      ]},

      /* ================= Ý c) TRÌNH BÀY 1 ================= */
      { sec: "Ý c) — Cách trình bày 1: từ vế phải, định thức của tích", title: "Kẹp λI giữa P⁻¹ và P (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Chứng minh $P^{-1}(A-\lambda I)P=P^{-1}AP-\lambda I$, rồi lấy $\det$ bằng $\det(XY)=\det X\det Y$.</div>`,
            say: "Ý c. Em hãy dừng video và thử làm theo cách này trước. Trước hết chứng minh P nghịch đảo nhân A trừ lambda I nhân P bằng P nghịch đảo A P trừ lambda I. Sau đó lấy định thức hai vế bằng định thức của tích. Gợi ý: phân phối phép nhân rồi tính P nghịch đảo nhân lambda I nhân P.", wait: 45 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\lambda I$ “kẹp” giữa $P^{-1}$ và $P$:</span></div>$$P^{-1}(\lambda I)P=\lambda\,P^{-1}IP$$$$=\lambda\,P^{-1}P=\lambda I$$`,
            say: "Bước một. Tính P nghịch đảo nhân lambda I nhân P. Đưa số lambda ra ngoài: lambda nhân P nghịch đảo nhân I nhân P. I nhân P bằng P, nên còn lambda nhân P nghịch đảo nhân P, bằng lambda nhân I. Nói cách khác lambda I giao hoán với P và bị P nghịch đảo, P triệt tiêu. Đây là chỗ then chốt của ý c." },
          { html: R`<div class="step"><b class="n">B2</b><span>Phân phối phép nhân:</span></div>$$P^{-1}(A-\lambda I)P=P^{-1}AP-P^{-1}(\lambda I)P$$$$=P^{-1}AP-\lambda I$$`,
            say: "Bước hai. Dùng tính phân phối của phép nhân ma trận đối với phép trừ. P nghịch đảo nhân A trừ lambda I nhân P bằng P nghịch đảo A P trừ P nghịch đảo nhân lambda I nhân P. Theo bước một, số hạng thứ hai bằng lambda I. Vậy P nghịch đảo nhân A trừ lambda I nhân P bằng P nghịch đảo A P trừ lambda I. Ma trận bên vế phải của ý c đã được viết thành tích ba ma trận." },
          { html: R`<div class="step"><b class="n">B3</b><span>Lấy $\det$ hai vế, dùng $\det(XY)=\det X\det Y$:</span></div>$$\det(P^{-1}AP-\lambda I)=\det\big(P^{-1}(A-\lambda I)P\big)$$$$=\det(P^{-1})\cdot\det(A-\lambda I)\cdot\det P$$`,
            say: "Bước ba. Lấy định thức hai vế của đẳng thức ở bước hai. Định thức của tích ba ma trận bằng tích ba định thức, theo mệnh đề hai chấm ba áp dụng hai lần. Vậy định thức của P nghịch đảo A P trừ lambda I bằng định thức của P nghịch đảo, nhân định thức của A trừ lambda I, nhân định thức của P." },
          { html: R`<div class="step"><b class="n">B4</b><span>$P$ khả nghịch ⇒ $\det P\neq0$ và $\det(P^{-1})=\dfrac1{\det P}$ (Mệnh đề 2.3)</span></div>`,
            say: "Bước bốn. P khả nghịch, nên theo mệnh đề hai chấm ba định thức của P khác không và định thức của P nghịch đảo bằng một chia định thức của P. Điều kiện khả nghịch của P chính là giả thiết của đề, và nó cho phép em viết phân số một chia định thức P mà không sợ chia cho không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý c)</span>$$\det(P^{-1}AP-\lambda I)=\frac1{\det P}\cdot\det(A-\lambda I)\cdot\det P=\det(A-\lambda I).\ \blacksquare$$ Định thức là các <b>số</b> nên nhân giao hoán được.</div>`,
            say: "Bước năm, kết luận. Ba định thức là ba số thực, nên phép nhân giao hoán, dù các ma trận không giao hoán. Một chia định thức P, nhân định thức A trừ lambda I, nhân định thức P, bằng định thức A trừ lambda I. Vậy định thức của P nghịch đảo A P trừ lambda I bằng định thức của A trừ lambda I. Chứng minh xong, đúng cái cần chứng minh." }
        ]}
      ]},

      /* ================= Ý c) TRÌNH BÀY 2 ================= */
      { sec: "Ý c) — Cách trình bày 2: bổ đề tổng quát", title: "det(P⁻¹XP) = det X rồi áp dụng (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Chứng minh <b>trước</b> bổ đề: $\det(P^{-1}XP)=\det X$ với mọi ma trận vuông $X$. Rồi chọn $X$ phù hợp.</div>`,
            say: "Ý c, cách trình bày thứ hai. Em hãy dừng video và thử: chứng minh trước một bổ đề tổng quát, định thức của P nghịch đảo X P bằng định thức của X với mọi ma trận vuông X cùng cấp, rồi chọn X thích hợp để suy ra ý c. Cách này tách rõ phần dùng định thức khỏi phần biến đổi ma trận.", wait: 45 },
          { html: R`<div class="step"><b class="n">B1</b><span>Bổ đề, mọi $X$ vuông cùng cấp:</span></div>$$\det(P^{-1}XP)=\det(P^{-1})\det X\det P$$$$=\dfrac{\det X\cdot\det P}{\det P}=\det X$$`,
            say: "Bước một, bổ đề. Với mọi ma trận vuông X, định thức của P nghịch đảo X P bằng định thức của P nghịch đảo nhân định thức X nhân định thức P, theo mệnh đề hai chấm ba. Định thức của P nghịch đảo bằng một chia định thức P. Nhân lại, định thức P ở tử và mẫu triệt tiêu, còn định thức X. Bổ đề này chỉ dùng được vì P khả nghịch, nên định thức P khác không." },
          { html: R`<div class="step"><b class="n">B2</b><span>Chọn $X=A-\lambda I$: $\det\big(P^{-1}(A-\lambda I)P\big)=\det(A-\lambda I)$</span></div>`,
            say: "Bước hai. Áp dụng bổ đề với X bằng A trừ lambda I, ma trận vuông cùng cấp n. Ta được định thức của P nghịch đảo nhân A trừ lambda I nhân P bằng định thức của A trừ lambda I. Đến đây còn phải nối vế trái của đẳng thức này với biểu thức trong đề, P nghịch đảo A P trừ lambda I." },
          { html: R`<div class="step"><b class="n">B3</b><span>Phân phối phép nhân ⇒ đpcm:</span></div>$$P^{-1}(A-\lambda I)P=P^{-1}AP-\lambda\,P^{-1}IP$$$$=P^{-1}AP-\lambda I$$`,
            say: "Bước ba. Phân phối phép nhân: P nghịch đảo nhân A trừ lambda I nhân P bằng P nghịch đảo A P trừ lambda nhân P nghịch đảo I P. P nghịch đảo I P bằng P nghịch đảo P bằng I. Vậy bằng P nghịch đảo A P trừ lambda I. Thay vào bước hai: định thức của P nghịch đảo A P trừ lambda I bằng định thức của A trừ lambda I. Chứng minh xong." },
          { html: R`<div class="callout">Ý nghĩa: đa thức $\det(A-\lambda I)$ (đa thức đặc trưng, học ở học phần sau) <b>không phụ thuộc cơ sở</b>: hai ma trận đồng dạng $A$ và $P^{-1}AP$ có cùng đa thức đặc trưng.</div>`,
            say: "Một ý nghĩa để em nhớ lâu. Định thức của A trừ lambda I, xem như một hàm của lambda, gọi là đa thức đặc trưng, em sẽ học ở học phần sau. Ý c cho thấy đa thức đặc trưng không đổi khi ta đổi cơ sở, tức khi thay A bằng P nghịch đảo A P. Hai ma trận đồng dạng có cùng đa thức đặc trưng, nên hai ma trận có đa thức đặc trưng khác nhau thì chắc chắn không đồng dạng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a) 1. (D2) từng cột</td><td>Ch. V §2.2</td><td>≈ 1 phút</td><td>chưa học $\det AB$</td></tr><tr><td>a) 2. $(\lambda I)A$</td><td>Ch. V §2.3</td><td>≈ 30 giây</td><td>đã có $\det AB$</td></tr><tr><td>b) chuyển vị</td><td>Ch. V §2.1</td><td>≈ 1 phút</td><td>luôn</td></tr><tr><td>c) định thức của tích</td><td>Ch. V §2.3</td><td>≈ 2 phút</td><td>luôn</td></tr></table>`,
            say: "Bảng so sánh. Ý a cách một, D hai từng cột, mục hai chấm hai, khoảng một phút, dùng khi chưa học định thức của tích. Ý a cách hai, lambda I nhân A, mục hai chấm ba, khoảng ba mươi giây, nhanh nhất. Ý b, chuyển vị, mục hai chấm một, khoảng một phút. Ý c, định thức của tích, mục hai chấm ba, khoảng hai phút. Ý b và c chỉ có một hướng, nên bảng chỉ liệt kê một dòng cho mỗi ý." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 2</b> (một dòng). b), c): <b>viết lại biểu thức thành chuyển vị / tích</b> rồi lấy $\det$. Ghi rõ đề in thiếu dấu mũ ở a).</div>`,
            say: "Cho bài này. Ý a: cách hai, lambda I nhân A, chỉ cần ba dòng và một định lý. Ý b và ý c: không có cách nhanh hơn, mà chỉ có lập luận đúng. Viết lại biểu thức bên trong dấu định thức thành chuyển vị hoặc thành tích, rồi dùng định lý. Cuối cùng, em ghi một câu rằng đề in thiếu dấu mũ ở ý a, để người chấm thấy em hiểu đúng công thức." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Thấy $\det(\lambda A)$ ⇒ $\lambda^n$ (n = cấp).<br>② Có $\,{}^t$ bên trong $\det$ ⇒ gom thành chuyển vị của cả biểu thức.<br>③ Có $P^{-1}\cdots P$ ⇒ “kẹp” để thành tích rồi dùng $\det(XY)$.</div>`,
            say: "Quy tắc chung cho các bài chứng minh tương tự. Một: thấy định thức của lambda nhân ma trận thì nhớ lambda mũ n, với n là cấp. Hai: trong dấu định thức có chuyển vị, gom lại để thành chuyển vị của cả biểu thức rồi dùng mệnh đề hai chấm một. Ba: thấy P nghịch đảo ở một bên và P ở bên kia, kẹp phần giữa để được tích, rồi dùng định thức của tích. Mỗi bước phải nêu tên định lý." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử a) trong 10 giây</span>$A=I_2$, $\lambda=3$: $\det(3I_2)=9=3^2\cdot1$ ✔ Còn $3\cdot2\cdot1=6$ ✘.</div>`,
            say: "Mẹo thử lại ý a trong mười giây. Lấy A là ma trận đơn vị cấp hai và lambda bằng ba. Ba nhân ma trận đơn vị có định thức ba nhân ba bằng chín, và chín bằng ba bình phương nhân một, đúng công thức có dấu mũ. Còn công thức in thiếu dấu mũ cho ba nhân hai nhân một bằng sáu, sai. Một phép thử số nhỏ như vậy giúp em chắc chắn về công thức trước khi viết chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử b) với ma trận $2\times2$</span>$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$: cả hai định thức đều $=(a-\lambda)(d-\lambda)-bc$ ✔</div>`,
            say: "Mẹo thử lại ý b với ma trận hai nhân hai. A có các phần tử a, b, c, d. Ma trận A trừ lambda I có đường chéo a trừ lambda và d trừ lambda, định thức bằng a trừ lambda nhân d trừ lambda trừ b c. Ma trận chuyển vị A trừ lambda I chỉ đổi chỗ b và c, định thức vẫn là a trừ lambda nhân d trừ lambda trừ c b. Hai định thức bằng nhau. Đây chỉ là kiểm tra, không thay thế được chứng minh tổng quát." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử c) với số</span>$A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$, $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ⇒ $P^{-1}AP=\begin{pmatrix}2&-1\\0&3\end{pmatrix}$. Cả hai định thức: $(2-\lambda)(3-\lambda)$ ✔</div>`,
            say: "Mẹo thử lại ý c với số. Lấy A là ma trận chéo hai, ba và P là ma trận một, một, không, một. Tính P nghịch đảo A P ra ma trận hai, trừ một, không, ba. Cả hai ma trận A trừ lambda I và P nghịch đảo A P trừ lambda I đều là ma trận tam giác trên với đường chéo hai trừ lambda và ba trừ lambda. Định thức của cả hai là hai trừ lambda nhân ba trừ lambda. Khớp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — $\lambda n$ thay vì $\lambda^n$</span>$\det(\lambda A)=\lambda^n\det A$, <b>mỗi cột</b> góp một thừa số $\lambda$. Cũng không phải $\lambda\det A$ (lỗi hay gặp nhất).</div>`,
            say: "Bẫy thứ nhất: viết lambda n, hoặc lambda nhân định thức A thay vì lambda mũ n nhân định thức A. Mỗi cột đưa ra một thừa số lambda, và A có n cột. Lỗi hay gặp nhất là viết lambda nhân định thức A, vì nhầm với định thức của ma trận một dòng. Em nhớ: định thức không tuyến tính theo cả ma trận, chỉ tuyến tính theo từng cột riêng lẻ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — tách $\det(A-\lambda I)$</span>$\det(A-\lambda I)\neq\det A-\lambda$ và $\neq\det A-\det(\lambda I)$. $\det$ <b>không cộng tính</b>. Phải biến đổi <b>ma trận</b> trước, rồi mới lấy $\det$.</div>`,
            say: "Bẫy thứ hai: tách định thức của A trừ lambda I thành định thức A trừ lambda, hoặc định thức A trừ định thức lambda I. Cả hai đều sai, vì định thức không cộng tính. Quy tắc: phải biến đổi ma trận bên trong dấu định thức trước, rồi mới lấy định thức. Nhìn lại cả ba ý, em thấy ta luôn viết lại ma trận thành chuyển vị hoặc thành tích trước khi dùng định lý." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — ma trận không giao hoán</span>Không viết $P^{-1}AP=A$ hay $P^{-1}(A-\lambda I)P=A-\lambda I$. Chỉ <b>các định thức</b> (là số) mới giao hoán; $\lambda I$ thì giao hoán với mọi ma trận.</div>`,
            say: "Bẫy thứ ba, ở ý c. Đừng nghĩ P nghịch đảo A P bằng A, vì phép nhân ma trận không giao hoán. Tiếp theo, chỉ các định thức, là các số, mới được đổi chỗ khi nhân. Ngoại lệ duy nhất cho ma trận là lambda I, giao hoán với mọi ma trận, vì thế P nghịch đảo nhân lambda I nhân P mới bằng lambda I. Em ghi rõ chỗ này trong bài thi để người chấm thấy em hiểu." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ba chứng minh gọn</span>a) $\det(\lambda A)=\det(\lambda I)\det A=\lambda^n\det A$.<br>b) $\,{}^tA-\lambda I={}^t(A-\lambda I)$ ⇒ $\det$ không đổi.<br>c) $P^{-1}AP-\lambda I=P^{-1}(A-\lambda I)P$ ⇒ $\det=\tfrac1{\det P}\det(A-\lambda I)\det P$.</div>`,
            say: "Tóm tắt bài năm. Ý a: định thức của lambda A bằng định thức của lambda I nhân định thức A, bằng lambda mũ n nhân định thức A, với đề in thiếu dấu mũ. Ý b: chuyển vị A trừ lambda I bằng chuyển vị của A trừ lambda I, nên định thức không đổi. Ý c: P nghịch đảo A P trừ lambda I bằng P nghịch đảo nhân A trừ lambda I nhân P, nên định thức bằng một chia định thức P nhân định thức A trừ lambda I nhân định thức P, bằng định thức A trừ lambda I." },
          { html: R`<div class="callout">🎯 Đề thi: ghi chú đề in thiếu mũ ở a) · mỗi ý nêu <b>tên định lý + mục</b> · b), c): viết lại ma trận trước, lấy $\det$ sau · thử lại bằng ma trận $2\times2$ trong 10 giây.</div>`,
            say: "Chiến lược thi. Ghi chú ngắn rằng đề in thiếu dấu mũ ở ý a. Mỗi ý nêu rõ tên định lý và mục tương ứng: D hai mục hai chấm hai, mệnh đề hai chấm một, mệnh đề hai chấm ba. Ở ý b và ý c, viết lại ma trận trước, lấy định thức sau. Thử lại bằng ma trận hai nhân hai trong mười giây. Video tiếp theo là bài bảy, tính định thức bằng cách phân tích thành tổng." }
        ]}
      ]}
    ]
  };
})();
