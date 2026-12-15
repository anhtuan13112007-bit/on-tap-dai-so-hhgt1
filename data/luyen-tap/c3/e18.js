/* Video giải bài — Chương 3, e18: Bài 18 — Giáo trình (Mat_K(m,n) có chiều mn, cơ sở E_ij) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e18"] = {
    id: "g-e18", title: "Bài 18 — không gian ma trận có số chiều mn và cơ sở các ma trận E_ij", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 18 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh $Mat_K(m,n)$ là một không gian vector $mn$ chiều trên $K$. Tìm một cơ sở.</div>`,
            say: "Chào em. Đây là video của bài mười tám chương ba. Đề yêu cầu chứng minh tập các ma trận m dòng n cột, hệ số trong trường K, là một không gian vector có số chiều bằng m nhân n, và tìm một cơ sở của nó. Bài có ba việc nhỏ: chứng minh là không gian vector, chứng minh số chiều bằng m nhân n, và viết ra một cơ sở cụ thể." },
          { html: R`<div class="chips"><span class="chip c1">① 8 tiên đề</span><span class="chip c2">② cơ sở $\{E_{ij}\}$</span><span class="chip c3">③ $\dim=mn$</span></div><div class="callout">Đáp số để đối chiếu: cơ sở chính tắc $\{E_{ij}:1\le i\le m,\ 1\le j\le n\}$, có $mn$ phần tử ⇒ $\dim Mat_K(m,n)=mn$.</div>`,
            say: "Thầy gạch chân dữ kiện. Ba việc: một, kiểm tám tiên đề. Hai, tìm cơ sở, và cơ sở đẹp nhất là các ma trận E i j, mỗi ma trận chỉ có một phần tử bằng một ở dòng i cột j, còn lại bằng không. Ba, đếm số phần tử cơ sở để suy ra số chiều. Đáp số để em đối chiếu: số chiều bằng m nhân n, cơ sở là tập các ma trận E i j." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1, dạng 8 và hai cách", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 1: không gian vector</span><span class="chip c2">Dạng 8: cơ sở, số chiều</span></div><div class="chips"><span class="chip c3">Cách 1: 8 tiên đề + hệ sinh + ĐLTT</span><span class="chip c4">Cách 2: $Mat_K(m,n)\cong K^{mn}$</span></div>`,
            say: "Nhận diện. Bài này ghép hai dạng. Dạng một: chứng minh một tập là không gian vector. Dạng tám: tìm cơ sở và số chiều của một không gian quen thuộc. Dấu hiệu dạng tám là đề hỏi cơ sở và số chiều của ma trận, đa thức, hoặc K mũ n. Có hai cách. Cách một: dùng tính chất ma trận ở Chương hai, rồi chứng minh hệ E i j vừa sinh vừa độc lập tuyến tính. Cách hai: đồng nhất ma trận với vector có m n tọa độ." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhìn nhanh</span>Đề “chứng minh … <b>tìm một cơ sở</b>” ⇒ phải <b>viết ra</b> cơ sở và chứng minh hệ sinh + ĐLTT. Ma trận chỉ là $mn$ số xếp thành bảng ⇒ $\dim=mn$.</div>`,
            say: "Dấu hiệu nhìn nhanh. Nếu đề chỉ hỏi số chiều, em có thể nói ngay ma trận chỉ là m nhân n con số xếp thành bảng, nên số chiều bằng m nhân n. Nhưng đề này còn bảo tìm một cơ sở, nên em phải viết ra cơ sở cụ thể và chứng minh hai tính chất: hệ sinh và độc lập tuyến tính. Đó là lý do cách một là cách nên chọn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Ba mảnh lý thuyết từ ba chương", scenes: [
        { title: "Chương II, Chương III, Chương IV", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.1–2.2 — phép toán ma trận</span>Cộng và nhân số <b>theo từng phần tử</b>: $(A+B)_{ij}=a_{ij}+b_{ij}$, $\ (\alpha A)_{ij}=\alpha a_{ij}$. $O$ là ma trận không, $-A=(-a_{ij})$. Tám tính chất của phép cộng và nhân số chính là (V1)–(V8).</div>`,
            say: "Lý thuyết thứ nhất, Chương hai, mục hai chấm một và hai chấm hai. Phép cộng ma trận và phép nhân ma trận với một số được định nghĩa theo từng phần tử: phần tử dòng i cột j của tổng là a i j cộng b i j, phần tử của an-pha A là an-pha a i j. Ma trận không có mọi phần tử bằng không, ma trận đối của A có phần tử trừ a i j. Tám tính chất của hai phép toán này chính là tám tiên đề." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2, §2.3 — cơ sở, số chiều</span>Cơ sở $=$ hệ sinh $+$ ĐLTT. Mọi cơ sở có <b>cùng số phần tử</b>; $\dim V=$ số phần tử một cơ sở.</div>`,
            say: "Lý thuyết thứ hai, Chương ba, mục hai chấm hai và hai chấm ba. Một tập là cơ sở của không gian V nếu nó là hệ sinh, nghĩa là mọi vector là tổ hợp tuyến tính của nó, và độc lập tuyến tính, nghĩa là tổ hợp bằng vector không thì mọi hệ số bằng không. Mọi cơ sở của V có cùng số phần tử, và số đó được gọi là số chiều của V." },
          { html: R`<div class="box ex"><span class="lbl">Ch. IV §1.5 — đẳng cấu (cho Cách 2)</span>Ánh xạ tuyến tính song ánh gọi là <b>đẳng cấu</b>; đẳng cấu biến cơ sở thành cơ sở nên hai không gian cùng số chiều.</div>`,
            say: "Lý thuyết thứ ba, từ chương khác, dùng cho cách hai: Chương bốn, mục một chấm năm, đẳng cấu tuyến tính. Một ánh xạ vừa tuyến tính vừa song ánh gọi là đẳng cấu. Đẳng cấu biến cơ sở thành cơ sở, nên hai không gian đẳng cấu với nhau thì có cùng số chiều. Nếu em chưa học chương bốn, cứ dùng cách một là đủ." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — 8 tiên đề + cơ sở E_ij", title: "Tính chất ma trận, hệ sinh, ĐLTT (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>① Định nghĩa $E_{ij}$. ② Viết $A$ qua các $E_{ij}$. ③ $\sum\lambda_{ij}E_{ij}=O\Rightarrow$ ? ④ Số phần tử.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: gọi E i j là ma trận có phần tử dòng i cột j bằng một, các phần tử còn lại bằng không. Thử viết một ma trận A bất kỳ như tổng của các E i j nhân với hệ số, rồi xem tổ hợp nào của các E i j cho ma trận không. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Minh họa $m=n=2$: bốn ma trận $E_{ij}$.</span></div>$$E_{11}=\begin{pmatrix}1&0\\0&0\end{pmatrix}$$<br>$$E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$$`,
            say: "Bước một, minh họa với m bằng n bằng hai. Ma trận E một một có phần tử dòng một cột một bằng một, ba phần tử còn lại bằng không. Ma trận E một hai có phần tử dòng một cột hai bằng một, còn lại bằng không. Số một nằm đúng ở vị trí mà chỉ số cho biết, đó là cách nhớ ma trận E i j." },
          { html: R`$$E_{21}=\begin{pmatrix}0&0\\1&0\end{pmatrix}$$<br>$$E_{22}=\begin{pmatrix}0&0\\0&1\end{pmatrix}$$<div class="callout">Tổng quát: $E_{ij}$ có phần tử $(i,j)$ bằng $1$, còn lại $0$. Có $m\cdot n$ ma trận như vậy.</div>`,
            say: "Tiếp tục. E hai một có số một ở dòng hai cột một. E hai hai có số một ở dòng hai cột hai. Vậy với m bằng n bằng hai có bốn ma trận E i j. Tổng quát, với ma trận m dòng n cột, chỉ số i chạy từ một đến m, chỉ số j chạy từ một đến n, nên có đúng m nhân n ma trận E i j. Đây chính là m nhân n phần tử của cơ sở ta sẽ chứng minh." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Không gian vector:</b> phép toán theo từng phần tử nên đóng; $O$ = ma trận không, $-A=(-a_{ij})$.</span></div>Mỗi tiên đề, xét phần tử $(i,j)$, là tính chất của $K$.`,
            say: "Bước hai, chứng minh không gian vector. Hai phép toán cộng ma trận và nhân số được định nghĩa theo từng phần tử, nên kết quả vẫn là ma trận m dòng n cột, tức là đóng. Vector không là ma trận không, vector đối của A là ma trận có phần tử trừ a i j. Còn các tiên đề, ta xét phần tử dòng i cột j của hai vế, và đó là một tính chất đã biết của các số trong K." },
          { html: R`<div class="step"><b class="n">3</b><span>(V1), (V2): $a_{ij}+b_{ij}=b_{ij}+a_{ij}$; $\ (a_{ij}+b_{ij})+c_{ij}=a_{ij}+(b_{ij}+c_{ij})$ ✔</span></div><div class="step"><b class="n">4</b><span>(V3), (V4): $a_{ij}+0=a_{ij}$; $\ a_{ij}+(-a_{ij})=0$ ✔</span></div>`,
            say: "Bước ba và bước bốn, nhóm tiên đề cho phép cộng. Phần tử dòng i cột j của A cộng B là a i j cộng b i j, bằng b i j cộng a i j, là phần tử của B cộng A: tiên đề một. Tương tự tính kết hợp: tiên đề hai. Tiên đề ba: a i j cộng không bằng a i j nên A cộng ma trận không bằng A. Tiên đề bốn: a i j cộng trừ a i j bằng không nên A cộng ma trận đối bằng ma trận không." },
          { html: R`<div class="step"><b class="n">5</b><span>(V5), (V6): $(\alpha+\beta)a_{ij}=\alpha a_{ij}+\beta a_{ij}$; $\ \alpha(a_{ij}+b_{ij})=\alpha a_{ij}+\alpha b_{ij}$ ✔</span></div><div class="step"><b class="n">6</b><span>(V7), (V8): $\alpha(\beta a_{ij})=(\alpha\beta)a_{ij}$; $\ 1\cdot a_{ij}=a_{ij}$ ✔</span></div><div class="callout">Đủ (V1)–(V8) ⇒ $Mat_K(m,n)$ là không gian vector trên $K$.</div>`,
            say: "Bước năm và sáu, nhóm tiên đề cho phép nhân số. Tiên đề năm và sáu là hai luật phân phối, đúng vì phân phối trong trường K. Tiên đề bảy là an-pha nhân, trong ngoặc bê-ta a i j, bằng an-pha bê-ta nhân a i j, vì nhân trong K có tính kết hợp. Tiên đề tám là một nhân a i j bằng a i j. Đủ tám tiên đề, vậy tập ma trận là không gian vector. Đây cũng chính là tám tính chất ở Chương hai." },
          { html: R`<div class="step"><b class="n">7</b><span><b>Hệ sinh:</b> $A=\displaystyle\sum_{i=1}^m\sum_{j=1}^na_{ij}E_{ij}$</span></div>Phần tử $(k,l)$ của vế phải: $\sum a_{ij}(E_{ij})_{kl}=a_{kl}$ vì chỉ $E_{kl}$ có số $1$ ở vị trí $(k,l)$.`,
            say: "Bước bảy, hệ sinh. Ta khẳng định mọi ma trận A bằng tổng, theo i và j, của a i j nhân E i j. Kiểm phần tử dòng k cột l của vế phải. Trong tất cả các ma trận E i j, chỉ ma trận E k l có số một ở vị trí dòng k cột l, các ma trận khác có số không ở đó. Nên phần tử đó bằng a k l nhân một, tức là a k l, đúng bằng phần tử của A. Vậy các E i j sinh ra không gian." },
          { html: R`$$\begin{pmatrix}3&-1\\0&5\end{pmatrix}=3E_{11}+(-1)E_{12}+0\cdot E_{21}+5E_{22}$$<div class="callout">Ví dụ $m=n=2$: hệ số trên $E_{ij}$ chính là phần tử $a_{ij}$.</div>`,
            say: "Ví dụ số với m bằng n bằng hai: ma trận ba, trừ một, không, năm bằng ba nhân E một một, cộng trừ một nhân E một hai, cộng không nhân E hai một, cộng năm nhân E hai hai. Em thấy hệ số đứng trước E i j chính là phần tử a i j của ma trận. Đây là cách viết tọa độ của ma trận theo cơ sở E i j: chỉ cần đọc các phần tử của ma trận." },
          { html: R`<div class="step"><b class="n">8</b><span><b>ĐLTT:</b> $\displaystyle\sum\lambda_{ij}E_{ij}=O$</span></div>Vế trái là ma trận có phần tử $(i,j)$ bằng $\lambda_{ij}$ ⇒ $(\lambda_{ij})=O$ ⇒ mọi $\lambda_{ij}=0$.`,
            say: "Bước tám, độc lập tuyến tính. Giả sử tổng của lambda i j nhân E i j bằng ma trận không. Theo bước bảy, tổng này là ma trận có phần tử dòng i cột j bằng lambda i j. Ma trận này bằng ma trận không khi và chỉ khi mọi phần tử bằng không, tức là mọi lambda i j bằng không. Vậy hệ E i j độc lập tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$\{E_{ij}\}$ là hệ sinh + ĐLTT ⇒ <b>cơ sở</b> (§2.2), có $m\cdot n$ phần tử ⇒ $\dim Mat_K(m,n)=mn$ (§2.3). Ví dụ: $Mat_K(2,2)$: 4; $Mat_K(2,3)$: 6.</div>`,
            say: "Kết luận. Hệ các ma trận E i j vừa sinh ra không gian, vừa độc lập tuyến tính, nên là một cơ sở, gọi là cơ sở chính tắc. Cơ sở này có m nhân n phần tử, nên số chiều của không gian ma trận bằng m nhân n. Ví dụ ma trận hai nhân hai có bốn chiều, ma trận hai nhân ba có sáu chiều. Cách một mất khoảng sáu phút nếu viết đủ." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đồng nhất với K^(mn)", title: "Đọc ma trận theo dòng thành vector (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đọc ma trận theo dòng thành một vector có $mn$ tọa độ. Ánh xạ đó có giữ phép cộng và nhân số không? Có song ánh không?</div>`,
            say: "Cách hai: đồng nhất ma trận với vector. Em hãy dừng video và thử làm theo cách này trước. Với ma trận A, xếp lần lượt các phần tử dòng một, rồi dòng hai, và cứ thế, thành một vector có m nhân n tọa độ. Hãy kiểm xem phép xếp này có giữ phép cộng, giữ phép nhân số, và có là song ánh không. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\varphi(A)=(a_{11},\dots,a_{1n},a_{21},\dots,a_{mn})\in K^{mn}$</span></div>$\varphi$ <b>song ánh</b>: mỗi vector $mn$ tọa độ cho đúng một ma trận, và ngược lại.`,
            say: "Định nghĩa ánh xạ phi từ không gian ma trận vào K mũ m n, phi của A là vector các phần tử a một một, đến a một n, rồi a hai một, cho đến a m n. Ánh xạ này là song ánh: mỗi ma trận cho một vector, và mỗi vector có m nhân n tọa độ cho đúng một ma trận, bằng cách xếp ngược lại thành m dòng, mỗi dòng n phần tử." },
          { html: R`<div class="step"><b class="n">2</b><span>$\varphi(A+B)=\varphi(A)+\varphi(B)$, $\ \varphi(\alpha A)=\alpha\varphi(A)$</span></div>vì phép toán ma trận làm <b>theo từng phần tử</b>, còn phép toán trong $K^{mn}$ làm <b>theo từng tọa độ</b>.`,
            say: "Phi giữ phép cộng và phép nhân số. Phần tử của tổng A cộng B là a i j cộng b i j, đúng bằng tọa độ tương ứng của tổng hai vector phi của A và phi của B. Nhân với an-pha cũng vậy, mỗi phần tử nhân với an-pha. Lý do là phép toán ma trận làm theo từng phần tử, còn phép toán trong K mũ m n làm theo từng tọa độ, hai cách làm trùng nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>Vậy $Mat_K(m,n)\cong K^{mn}$ (đẳng cấu, Ch. IV §1.5).</span></div>Cơ sở chính tắc $e_1,\dots,e_{mn}$ của $K^{mn}$ ứng với $E_{11},E_{12},\dots,E_{mn}$ ⇒ $\dim=mn$.`,
            say: "Vậy phi là một đẳng cấu, không gian ma trận đẳng cấu với K mũ m n. Đẳng cấu biến cơ sở thành cơ sở. Cơ sở chính tắc của K mũ m n gồm các vector có một tọa độ bằng một, các tọa độ khác bằng không, và mỗi vector đó là ảnh của đúng một ma trận E i j. Vậy E i j là cơ sở, và số chiều bằng m nhân n, bằng số chiều của K mũ m n." },
          { html: R`<div class="callout">Cách 2 <b>ngắn</b> và cho thấy bản chất: ma trận chỉ là $mn$ số xếp thành bảng. Nhưng muốn <b>viết ra cơ sở</b> vẫn phải nói $\{E_{ij}\}$ — và dùng đúng kiến thức Ch. IV.</div>`,
            say: "Nhận xét. Cách hai ngắn, khoảng ba phút, và cho em thấy bản chất: ma trận chỉ là m nhân n con số xếp thành bảng. Nhưng cách này dùng kiến thức đẳng cấu của Chương bốn, và nếu đề yêu cầu tìm một cơ sở thì vẫn phải nói rõ cơ sở là các ma trận E i j. Khi thi, người chấm thường muốn thấy hệ sinh và độc lập tuyến tính được kiểm trực tiếp như cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. 8 tiên đề + $E_{ij}$</td><td>Ch. II §2.1–2.2 · Ch. III §1.1, §2.2–2.3</td><td>≈ 6 phút</td><td>“tìm một cơ sở” — nên chọn</td></tr><tr><td>2. $\cong K^{mn}$</td><td>Ch. IV §1.5</td><td>≈ 3 phút</td><td>chỉ hỏi số chiều</td></tr></table>`,
            say: "So sánh hai cách. Cách một dùng Chương hai, mục hai chấm một và hai chấm hai, Chương ba, mục một chấm một, hai chấm hai, hai chấm ba. Mất khoảng sáu phút nhưng đầy đủ. Cách hai dùng đẳng cấu, Chương bốn mục một chấm năm, khoảng ba phút. Cách hai nhanh hơn một nửa, nhưng chỉ thích hợp khi đề hỏi số chiều." },
          { html: R`<div class="callout">🏆 <b>Nên chọn khi thi:</b> đề “chứng minh … <b>tìm một cơ sở</b>” ⇒ <b>Cách 1</b>, vì phải viết ra cơ sở $\{E_{ij}\}$ và chứng minh hệ sinh + ĐLTT. Cách 2 là cái nhìn đúng để <b>nhớ</b>.</div>`,
            say: "Cách chọn khi thi. Đề có yêu cầu tìm một cơ sở thì chọn cách một, vì phải viết ra cơ sở các ma trận E i j và chứng minh hai tính chất, hệ sinh và độc lập tuyến tính. Cách hai là cái nhìn đúng để em nhớ lâu: ma trận m dòng n cột chỉ là m nhân n số xếp thành bảng. Nếu đề chỉ hỏi số chiều, em có thể dùng cách hai và tiết kiệm thời gian." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung cho bài tương tự</span>Cơ sở của không gian quen thuộc: $K^n$ ⇒ $e_i$; $K_n[X]$ ⇒ $1,X,\dots,X^n$ (số chiều $n+1$); $Mat_K(m,n)$ ⇒ $E_{ij}$ ($mn$). Luôn: <b>hệ sinh + ĐLTT</b>.</div>`,
            say: "Quy tắc chung cho bài tương tự. Mỗi không gian quen thuộc có một cơ sở chính tắc. Không gian K mũ n có cơ sở các vector e i. Không gian đa thức bậc nhỏ hơn hoặc bằng n có cơ sở một, X, X bình phương, cho đến X mũ n, số chiều n cộng một. Không gian ma trận có cơ sở các ma trận E i j, số chiều m nhân n. Và luôn nhớ chứng minh hai điều: hệ sinh và độc lập tuyến tính." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>• $E_{ij}$: số $1$ đứng ở vị trí <b>dòng $i$, cột $j$</b>.<br>• Tọa độ của $A$ theo $\{E_{ij}\}$ chính là <b>các phần tử $a_{ij}$</b>.<br>• Bài 19 dùng ngay: $\dim Mat_K(n)=n^2$.</div>`,
            say: "Mẹo nhìn nhanh. Một: ma trận E i j có số một ở dòng i cột j, nhớ theo thứ tự dòng trước cột sau. Hai: tọa độ của ma trận A theo cơ sở các E i j chính là các phần tử a i j, nên không cần giải hệ phương trình. Ba: kết quả này được dùng ngay ở bài mười chín, với ma trận vuông cấp n, có số chiều n bình phương." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Nhầm số chiều $m+n$ hoặc $mn-1$ thay vì $mn$.<br>• Chỉ chứng minh hệ sinh mà quên ĐLTT (hoặc ngược lại).<br>• Quên nói $E_{ij}$ có <b>$mn$ ma trận khác nhau</b> nên đúng $mn$ phần tử.</div>`,
            say: "Các bẫy hay gặp. Nhầm số chiều là m cộng n, hoặc m nhân n trừ một, trong khi đúng là m nhân n. Chỉ chứng minh hệ sinh mà quên độc lập tuyến tính, hoặc ngược lại. Và quên nêu rằng m nhân n ma trận E i j là khác nhau từng đôi một, nên cơ sở có đúng m nhân n phần tử. Kiểm nhanh với m bằng n bằng hai: bốn ma trận, đúng bằng hai nhân hai." },
          { html: R`<div class="callout">Thử lại 10–30 giây: $m=1$: $Mat_K(1,n)=K^n$, $E_{1j}=e_j$ ⇒ $\dim=n$ ✔. $m=n=1$: $Mat_K(1,1)=K$, $\dim=1$ ✔.</div>`,
            say: "Cách thử lại. Lấy m bằng một: ma trận một dòng n cột chính là vector của K mũ n, ma trận E một j chính là vector e j, số chiều bằng n, đúng bằng m nhân n với m bằng một. Lấy cả m và n bằng một: ma trận một nhân một chỉ là một số của K, số chiều bằng một, đúng bằng một nhân một. Hai trường hợp đặc biệt này khớp với công thức." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt bài 18", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$Mat_K(m,n)$ là không gian vector (8 tiên đề từ Ch. II). Cơ sở chính tắc $\{E_{ij}:1\le i\le m,\ 1\le j\le n\}$ ⇒ $\dim Mat_K(m,n)=mn$.</div>`,
            say: "Tổng kết bài mười tám. Không gian ma trận m dòng n cột là không gian vector, tám tiên đề là tám tính chất của phép toán ma trận ở Chương hai. Cơ sở chính tắc gồm các ma trận E i j, i từ một đến m, j từ một đến n. Hệ này sinh ra không gian vì A bằng tổng của a i j nhân E i j, và độc lập tuyến tính vì tổng bằng ma trận không thì mọi hệ số bằng không. Số chiều bằng m nhân n." },
          { html: R`<div class="chips"><span class="chip c1">Viết cơ sở $E_{ij}$</span><span class="chip c2">Hệ sinh $A=\sum a_{ij}E_{ij}$</span><span class="chip c3">ĐLTT $\Rightarrow\lambda_{ij}=0$</span></div>`,
            say: "Ba điều em cần nhớ để làm bài tương tự: viết ra cơ sở E i j, chứng minh hệ sinh bằng công thức A bằng tổng a i j nhân E i j, chứng minh độc lập tuyến tính bằng cách tổ hợp bằng ma trận không kéo theo mọi hệ số bằng không. Em hãy làm thêm bài mười chín, dùng chính kết quả số chiều n bình phương này. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
