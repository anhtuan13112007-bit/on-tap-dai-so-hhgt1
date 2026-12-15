/* Video giải bài — Chương 3, d7: Dạng 7 — ví dụ mẫu (e^x, e^{2x}, e^{3x} ĐLTT trong C[a,b]; cả dạng ĐLTT hệ hàm và không gian sinh) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d7"] = {
    id: "g-d7", title: "dạng 7 — độc lập tuyến tính của hệ hàm và không gian sinh bởi các hàm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 7 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh $e^x,\ e^{2x},\ e^{3x}$ độc lập tuyến tính trong $C[a,b]$ (Bài 13a).</div>`,
            say: "Chào em. Đây là video của dạng bảy chương ba: độc lập tuyến tính của một hệ hàm số. Ví dụ mẫu của dạng: chứng minh ba hàm e mũ x, e mũ hai x, e mũ ba x độc lập tuyến tính trong không gian C của a, b, tức các hàm liên tục trên đoạn từ a đến b. Video này dạy cả dạng bài, không chỉ ví dụ: các công cụ, bẫy, và phần không gian sinh." },
          { html: R`<div class="chips"><span class="chip c1">Không gian: $C[a,b]$ — các <b>hàm</b></span><span class="chip c2">Vector = một hàm số</span><span class="chip c3">Vector không = hàm $\equiv0$ trên $[a,b]$</span></div><div class="callout">Điều khác với $\mathbb R^n$: không có “tọa độ” để lập ma trận. Ta phải dùng <b>chính hàm số</b>.</div>`,
            say: "Thầy gạch chân dữ kiện. Vector ở đây là các hàm số, không phải bộ số. Vector không của không gian này là hàm không, tức hàm luôn bằng không trên cả đoạn từ a đến b. Điều này khác hẳn không gian R n: ta không thể viết tọa độ rồi lập ma trận để khử Gauss. Muốn xét độc lập tuyến tính, ta phải làm việc trực tiếp với các hàm, bằng đạo hàm, đổi biến hay định thức Wronski." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Khi nào nhận ra dạng 7", kind: "recall", steps: [
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận ra dạng 7</span>Hệ hàm $e^{x},e^{2x},\sin x,\cos x,\cos kx,\cos^kx\dots$ và đề yêu cầu: (1) chứng minh <b>ĐLTT</b>, hoặc (2) chứng minh hai <b>không gian sinh bằng nhau</b>.</div>`,
            say: "Dấu hiệu nhận ra dạng bảy. Đề cho một hệ các hàm số như e mũ x, e mũ hai x, sin x, cos x, cos k x, cos x mũ k. Rồi yêu cầu một trong hai việc. Việc thứ nhất: chứng minh hệ độc lập tuyến tính. Việc thứ hai: chứng minh hai không gian sinh bởi hai hệ hàm bằng nhau. Hai việc này dùng hai kỹ thuật khác nhau, và video sẽ làm cả hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đạo hàm khử dần — Ch. III §1.1</span><span class="chip c2">Cách 2: đổi biến $t=e^x$ — Ch. 0 §3.5</span><span class="chip c3">Cách 3: Wronski — Ch. V §4.6</span></div><div class="chips"><span class="chip c4">Phần không gian sinh: hai bao hàm — Ch. III §1.3</span></div>`,
            say: "Có ba công cụ cho việc chứng minh độc lập tuyến tính. Cách một: chia cho hàm rồi lấy đạo hàm để khử dần, dùng kiến thức chương ba mục một chấm một. Cách hai: đổi biến t bằng e mũ x để đưa về đa thức, dùng kiến thức chương không mục ba chấm năm. Cách ba: định thức Wronski, chương năm mục bốn chấm sáu. Còn việc chứng minh không gian sinh bằng nhau thì dùng hai bao hàm, chương ba mục một chấm ba." }
        ]},
        { title: "Ba bước chung của dạng", kind: "recall", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $\sum\alpha_if_i(x)=0$ <b>với mọi $x$</b> trong miền của không gian (đó là vector không — mục 1.1).</span></div><div class="step"><b class="n">2</b><span>Dùng việc đẳng thức đúng với <b>mọi</b> $x$: thay số, lấy đạo hàm, đổi biến… ⇒ hệ phương trình cho $\alpha_i$.</span></div><div class="step"><b class="n">3</b><span>Không gian sinh: biểu diễn mỗi hàm của hệ này qua hệ kia bằng công thức lượng giác (mục 1.3).</span></div>`,
            say: "Ba bước chung của cả dạng, theo sách giáo trình. Bước một: giả sử tổ hợp tuyến tính của các hàm bằng hàm không, tức bằng không với mọi x trong miền. Bước hai: tận dụng việc đẳng thức đúng với mọi x, để thay số, lấy đạo hàm, hay đổi biến, nhằm thu được phương trình cho các hệ số anpha. Bước ba, cho không gian sinh: biểu diễn mỗi hàm của hệ này qua hệ kia bằng công thức lượng giác." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Hàm 0, đa thức, Wronski, không gian sinh", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.1 và §2.2</span>Trong $C[a,b]$: $(f+g)(x)=f(x)+g(x)$, vector $O$ là hàm $\equiv0$. Hệ $f_1,\dots,f_n$ <b>ĐLTT</b> nếu $\sum\alpha_if_i=O\Rightarrow$ mọi $\alpha_i=0$, tức: $\sum\alpha_if_i(x)=0\ \ \forall x\in[a,b]\Rightarrow\alpha_i=0$.</div>`,
            say: "Công cụ thứ nhất, chương ba mục một chấm một và hai chấm hai. Trong C của a, b, tổng hai hàm là tổng giá trị tại từng điểm x, và vector không là hàm không. Hệ hàm độc lập tuyến tính nếu tổ hợp bằng hàm không thì mọi hệ số bằng không. Chú ý thật kỹ: bằng hàm không nghĩa là bằng không tại mọi điểm x của đoạn từ a đến b, không phải chỉ tại một vài điểm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — số nghiệm đa thức</span>Đa thức khác 0 bậc $\le n$ có <b>nhiều nhất $n$ nghiệm</b>. Vậy đa thức có <b>vô số nghiệm</b> là đa thức 0 (mọi hệ số bằng 0).</div>`,
            say: "Công cụ thứ hai, chương không mục ba chấm năm. Một đa thức khác không, bậc nhỏ hơn hoặc bằng n, thì có nhiều nhất n nghiệm. Suy ra, một đa thức có vô số nghiệm bắt buộc là đa thức không, tức mọi hệ số của nó bằng không. Đây là công cụ làm cho cách hai chỉ mất một phút." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.6 — Wronski</span>$W(x)=\det\begin{pmatrix}f_1&f_2&f_3\\f_1'&f_2'&f_3'\\f_1''&f_2''&f_3''\end{pmatrix}$. Nếu có $x_0\in[a,b]$ với $W(x_0)\neq0$ thì hệ <b>ĐLTT</b>. Chỉ là điều kiện <b>đủ</b>.</div>`,
            say: "Công cụ thứ ba, chương năm mục bốn chấm sáu, định thức Wronski. Xếp các hàm ở dòng một, đạo hàm cấp một ở dòng hai, đạo hàm cấp hai ở dòng ba, rồi lấy định thức. Nếu tìm được một điểm x không trong đoạn mà Wronski khác không thì hệ độc lập tuyến tính. Em nhớ đây chỉ là điều kiện đủ: Wronski bằng không thì chưa kết luận được là phụ thuộc." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.3 — không gian sinh</span>$L(A)$ = không gian con bé nhất chứa $A$. $\ A\subset L(B)\Rightarrow L(A)\subset L(B)$. Chứng minh $L(A)=L(B)$: <b>hai bao hàm</b> $A\subset L(B)$ và $B\subset L(A)$.</div>`,
            say: "Công cụ thứ tư, chương ba mục một chấm ba, cho phần không gian sinh. L của A là không gian con bé nhất chứa A. Nếu mọi phần tử của A nằm trong L của B thì L của A nằm trong L của B. Do đó muốn chứng minh L của A bằng L của B, ta chứng minh hai bao hàm: mỗi phần tử của A thuộc L của B, và mỗi phần tử của B thuộc L của A." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Chia cho hàm rồi đạo hàm (khử dần)", title: "Mỗi lần khử một hệ số (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giả sử $\alpha e^x+\beta e^{2x}+\gamma e^{3x}=0$ trên $[a,b]$. Chia cho $e^x$, lấy đạo hàm để khử $\alpha$; lặp lại để khử $\beta$; suy ra $\gamma,\beta,\alpha$.</div>`,
            say: "Cách một, khử dần bằng đạo hàm. Em hãy dừng video và thử làm theo cách này trước. Giả sử tổ hợp bằng không trên đoạn từ a đến b. Chia hai vế cho e mũ x, rồi lấy đạo hàm để hệ số anpha biến mất. Lặp lại một lần nữa để khử bêta. Từ đó suy ra gamma, rồi bêta, rồi anpha. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $\alpha e^x+\beta e^{2x}+\gamma e^{3x}=0\quad\forall x\in[a,b]$ (hàm 0).</span></div><div class="callout">Cần chứng minh: $\alpha=\beta=\gamma=0$.</div>`,
            say: "Bước một: giả sử tổ hợp anpha e mũ x cộng bêta e mũ hai x cộng gamma e mũ ba x bằng không với mọi x thuộc đoạn từ a đến b. Theo định nghĩa độc lập tuyến tính, ta phải chứng minh mọi hệ số bằng không. Vì đẳng thức đúng trên cả một đoạn, ta được quyền lấy đạo hàm hai vế." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia hai vế cho $e^x>0$:</span></div>$$\alpha+\beta e^x+\gamma e^{2x}=0$$`,
            say: "Bước hai: chia hai vế cho e mũ x. Phép chia hợp lệ vì e mũ x luôn dương, không bao giờ bằng không. Ta được anpha cộng bêta e mũ x cộng gamma e mũ hai x bằng không. Mục đích của phép chia: biến hệ số anpha thành một hằng số, để đạo hàm làm nó biến mất." },
          { html: R`<div class="step"><b class="n">3</b><span>Đạo hàm hai vế (đạo hàm của hằng $\alpha$ bằng 0):</span></div>$$\beta e^x+2\gamma e^{2x}=0$$`,
            say: "Bước ba: lấy đạo hàm hai vế theo x. Đạo hàm của hằng số anpha bằng không, đạo hàm của bêta e mũ x là bêta e mũ x, đạo hàm của gamma e mũ hai x là hai gamma e mũ hai x. Ta được bêta e mũ x cộng hai gamma e mũ hai x bằng không. Hệ số anpha đã biến mất, chỉ còn hai ẩn." },
          { html: R`<div class="step"><b class="n">4</b><span>Chia hai vế cho $e^x>0$:</span></div>$$\beta+2\gamma e^x=0$$`,
            say: "Bước bốn: lại chia hai vế cho e mũ x, cũng là số dương. Ta được bêta cộng hai gamma e mũ x bằng không. Bây giờ bêta đã là hằng số, chuẩn bị cho một lần đạo hàm nữa." },
          { html: R`<div class="step"><b class="n">5</b><span>Đạo hàm hai vế:</span></div>$$2\gamma e^x=0$$`,
            say: "Bước năm: đạo hàm lần nữa. Đạo hàm của bêta bằng không, đạo hàm của hai gamma e mũ x là hai gamma e mũ x. Ta được hai gamma e mũ x bằng không, với mọi x thuộc đoạn từ a đến b." },
          { html: R`<div class="step"><b class="n">6</b><span>$e^x>0$ ⇒ $2\gamma=0$ ⇒ $\gamma=0$.</span></div><div class="callout">Lấy một điểm $x\in[a,b]$ bất kỳ, ví dụ $x=a$ (đây là điểm <b>thuộc</b> đoạn).</div>`,
            say: "Bước sáu: lấy một điểm bất kỳ của đoạn, chẳng hạn x bằng a. Khi đó e mũ a dương, nên hai gamma bằng không, suy ra gamma bằng không. Chú ý em chỉ thay một điểm nằm trong đoạn từ a đến b, không tùy tiện thay x bằng không, vì không có thể không thuộc đoạn." },
          { html: R`<div class="step"><b class="n">7</b><span>Thay $\gamma=0$ vào bước 4: $\beta=0$. Thay $\beta=\gamma=0$ vào bước 2: $\alpha=0$.</span></div><div class="callout">Hệ chỉ có nghiệm tầm thường ⇒ $e^x,e^{2x},e^{3x}$ <b>ĐLTT</b>. Cách 1 ≈ 3 phút.</div>`,
            say: "Bước bảy: thế ngược lên. Gamma bằng không thay vào bước bốn cho bêta bằng không. Hai hệ số bêta và gamma cùng bằng không thay vào bước hai cho anpha bằng không. Vậy tổ hợp bằng hàm không chỉ khi cả ba hệ số bằng không, nên ba hàm độc lập tuyến tính. Cách một mất khoảng ba phút, hai lần chia và hai lần đạo hàm." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đổi biến t = eˣ, đa thức có vô số nghiệm", title: "Cách nhanh nhất cho hàm mũ (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $t=e^x$. Viết $e^{2x},e^{3x}$ theo $t$. Đẳng thức trở thành đa thức theo $t$ có bao nhiêu nghiệm? Suy ra gì?</div>`,
            say: "Cách hai, đổi biến. Em hãy dừng video và thử làm theo cách này trước. Đặt t bằng e mũ x. Hãy viết e mũ hai x và e mũ ba x theo t. Đẳng thức tổ hợp bằng không khi đó trở thành một đa thức theo t. Hãy đếm xem đa thức đó có bao nhiêu nghiệm, và áp dụng chương không mục ba chấm năm. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$t=e^x$ ⇒ $e^{2x}=t^2$, $\ e^{3x}=t^3$.</span></div>$$\alpha t+\beta t^2+\gamma t^3=0$$`,
            say: "Bước một: đặt t bằng e mũ x. Khi đó e mũ hai x bằng t bình, e mũ ba x bằng t lập phương. Đẳng thức tổ hợp bằng không trở thành anpha t cộng bêta t bình cộng gamma t lập phương bằng không. Đây là một đa thức theo biến t, bậc nhỏ hơn hoặc bằng ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$x\in[a,b]$ ($a\lt b$) ⇒ $t=e^x$ chạy khắp $[e^a,e^b]$: <b>vô số</b> giá trị.</span></div>`,
            say: "Bước hai: khi x chạy hết đoạn từ a đến b, t bằng e mũ x là hàm liên tục, đơn điệu tăng nên t chạy khắp đoạn từ e mũ a đến e mũ b. Đoạn này có vô số điểm. Vậy đa thức anpha t cộng bêta t bình cộng gamma t lập phương bằng không tại vô số giá trị của t." },
          { html: R`<div class="step"><b class="n">3</b><span>Đa thức bậc $\le3$ có vô số nghiệm ⇒ là <b>đa thức 0</b> ⇒ $\alpha=\beta=\gamma=0$.</span></div><div class="callout">Ch. 0 §3.5: đa thức khác 0 bậc $\le3$ chỉ có tối đa 3 nghiệm. Cách 2 ≈ 1 phút.</div>`,
            say: "Bước ba: một đa thức khác không, bậc nhỏ hơn hoặc bằng ba, chỉ có nhiều nhất ba nghiệm. Đa thức của ta có vô số nghiệm nên phải là đa thức không, tức các hệ số anpha, bêta, gamma đều bằng không. Xong, ba hàm độc lập tuyến tính. Cách hai chỉ mất khoảng một phút, không cần đạo hàm, không cần chia." },
          { html: R`<div class="box sum"><span class="lbl">Vì sao dùng được</span>Hệ hàm dạng $e^{kx}=t^k$ với $k$ nguyên dương <b>luôn</b> đổi được thành các lũy thừa của $t$ — các lũy thừa khác nhau của $t$ ĐLTT.</div>`,
            say: "Vì sao cách này dùng được. Mọi hàm mũ dạng e mũ k x, với k là số nguyên dương, đều bằng t mũ k sau khi đặt t bằng e mũ x. Các lũy thừa khác nhau của t thì độc lập tuyến tính, vì một đa thức bằng không khi và chỉ khi mọi hệ số bằng không. Nên cứ thấy hàm mũ với các số mũ nguyên, em nghĩ ngay đến đổi biến." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức Wronski", title: "Một định thức, ra ngay (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập $W(x)$ gồm $f=e^x,\ e^{2x},\ e^{3x}$ và đạo hàm cấp 1, cấp 2. Rút thừa số mũ ra khỏi từng cột rồi tính định thức còn lại.</div>`,
            say: "Cách ba, định thức Wronski. Em hãy dừng video và thử làm theo cách này trước. Lập định thức ba nhân ba: dòng một là ba hàm, dòng hai là đạo hàm cấp một, dòng ba là đạo hàm cấp hai. Rút thừa số mũ ra khỏi từng cột, rồi tính định thức số còn lại bằng Sarrus. Nếu khác không thì kết luận. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Dòng 2 (đạo hàm): $(e^x,\ 2e^{2x},\ 3e^{3x})$</span></div><div class="step"><b class="n">2</b><span>Dòng 3 (đạo hàm lần nữa): $(e^x,\ 4e^{2x},\ 9e^{3x})$</span></div>`,
            say: "Bước một: dòng hai là đạo hàm của dòng một. Đạo hàm của e mũ x là e mũ x, của e mũ hai x là hai e mũ hai x, của e mũ ba x là ba e mũ ba x. Bước hai: dòng ba là đạo hàm của dòng hai. Ta được e mũ x, bốn e mũ hai x, chín e mũ ba x. Mỗi lần đạo hàm, hệ số k nhân thêm một lần." },
          { html: R`$$W(x)=\begin{vmatrix}e^x&e^{2x}&e^{3x}\\e^x&2e^{2x}&3e^{3x}\\e^x&4e^{2x}&9e^{3x}\end{vmatrix}$$`,
            say: "Ta có định thức Wronski là định thức ba nhân ba với ba dòng vừa lập. Cột một chứa e mũ x ở cả ba dòng, cột hai chứa e mũ hai x nhân với một, hai, bốn, cột ba chứa e mũ ba x nhân với một, ba, chín. Rất đều đặn, nên ta rút thừa số được." },
          { html: R`<div class="step"><b class="n">3</b><span>Rút $e^x$ (cột 1), $e^{2x}$ (cột 2), $e^{3x}$ (cột 3):</span></div>$$W(x)=e^{6x}\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}$$`,
            say: "Bước ba: rút thừa số chung ra khỏi từng cột. Cột một rút e mũ x, cột hai rút e mũ hai x, cột ba rút e mũ ba x. Tích ba thừa số là e mũ x cộng hai x cộng ba x, tức e mũ sáu x. Còn lại định thức số: dòng một là một, một, một; dòng hai là một, hai, ba; dòng ba là một, bốn, chín." },
          { html: R`<div class="step"><b class="n">4</b><span>Xuôi: $1\cdot2\cdot9+1\cdot4\cdot1+1\cdot1\cdot3=18+4+3=25$</span></div><div class="step"><b class="n">5</b><span>Ngược: $1\cdot2\cdot1+3\cdot4\cdot1+9\cdot1\cdot1=2+12+9=23$</span></div>`,
            say: "Bước bốn và năm: Sarrus. Ba tích xuôi: một nhân hai nhân chín bằng mười tám; một nhân bốn nhân một bằng bốn; một nhân một nhân ba bằng ba; tổng hai mươi lăm. Ba tích ngược: một nhân hai nhân một bằng hai; ba nhân bốn nhân một bằng mười hai; chín nhân một nhân một bằng chín; tổng hai mươi ba. Định thức số bằng hai mươi lăm trừ hai mươi ba." },
          { html: R`$$W(x)=e^{6x}(25-23)=2e^{6x}\neq0\ \ \forall x$$<div class="callout">Có $x_0\in[a,b]$ với $W(x_0)\neq0$ ⇒ hệ <b>ĐLTT</b> (Ch. V §4.6). Cách 3 ≈ 2 phút.</div>`,
            say: "Kết luận: Wronski bằng e mũ sáu x nhân hai, tức hai e mũ sáu x, khác không với mọi x. Cụ thể tại x bằng a, giá trị là hai e mũ sáu a, khác không. Theo chương năm mục bốn chấm sáu, hệ ba hàm độc lập tuyến tính. Cách ba mất khoảng hai phút nếu em đã quen Wronski." },
          { html: R`<div class="box warn"><span class="lbl">Cảnh báo: chỉ là điều kiện ĐỦ</span>$W\neq0$ tại một điểm ⇒ ĐLTT. Nhưng <b>$W\equiv0$ chưa kết luận được</b> hệ phụ thuộc (có hệ ĐLTT mà $W\equiv0$). Muốn chứng minh <b>PTTT</b>: dùng một hệ thức cụ thể.</div>`,
            say: "Một cảnh báo rất quan trọng về Wronski. Nó chỉ là điều kiện đủ. Wronski khác không tại một điểm thì hệ độc lập tuyến tính. Nhưng nếu Wronski bằng không với mọi x thì chưa kết luận được hệ phụ thuộc, vì có những hệ độc lập tuyến tính mà Wronski vẫn bằng không. Muốn chứng minh phụ thuộc tuyến tính, em chỉ cần một hệ thức cụ thể, ví dụ cos hai x trừ hai cos bình x cộng một bằng không." }
        ]}
      ]},

      /* ================= PHẦN KHÔNG GIAN SINH ================= */
      { sec: "Không gian sinh — hai bao hàm", title: "Chứng minh L(A) = L(B) bằng công thức lượng giác (≈ 3 phút)", scenes: [
        { title: "Minh họa ngắn bằng cos2x = 2cos²x − 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — minh họa</span>Trong các hàm $\mathbb R\to\mathbb R$: $A=\{1,\cos2x\}$, $B=\{1,\cos^2x\}$. Chứng minh $L(A)=L(B)$ bằng hai bao hàm, dùng $\cos2x=2\cos^2x-1$.</div>`,
            say: "Bây giờ sang việc thứ hai của dạng bảy: không gian sinh. Em hãy dừng video và thử làm theo cách này trước. Minh họa ngắn: hệ A gồm hàm một và cos hai x, hệ B gồm hàm một và cos bình x. Hãy chứng minh L của A bằng L của B bằng hai bao hàm, chỉ dùng công thức cos hai x bằng hai cos bình x trừ một. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$1\in L(B)$ (chính là phần tử của $B$).</span></div><div class="step"><b class="n">2</b><span>$\cos2x=2\cos^2x-1\cdot1\in L(B)$.</span></div>`,
            say: "Chiều thứ nhất, A nằm trong L của B. Hàm một là phần tử của B nên thuộc L của B. Hàm cos hai x bằng hai lần cos bình x trừ một lần hàm một, là một tổ hợp tuyến tính của hai phần tử của B, nên thuộc L của B. Cả hai phần tử của A đều thuộc L của B." },
          { html: R`<div class="callout">$A\subset L(B)$ ⇒ $L(A)\subset L(B)$, vì $L(A)$ là không gian con <b>bé nhất</b> chứa $A$.</div>`,
            say: "Vì L của B là một không gian con chứa A, còn L của A là không gian con bé nhất chứa A, nên L của A nằm trong L của B. Đó là bao hàm thứ nhất. Em nhớ câu kết luận này, nó dùng đúng định nghĩa không gian sinh ở chương ba mục một chấm ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$\cos^2x=\tfrac12\cdot1+\tfrac12\cos2x\in L(A)$; $\ 1\in L(A)$ ⇒ $B\subset L(A)$ ⇒ $L(B)\subset L(A)$.</span></div>`,
            say: "Chiều thứ hai, B nằm trong L của A. Hàm một thuộc L của A. Hàm cos bình x bằng một phần hai nhân hàm một cộng một phần hai nhân cos hai x, cũng là tổ hợp của các phần tử của A, nên thuộc L của A. Vậy B nằm trong L của A, và L của B nằm trong L của A." },
          { html: R`$$L(A)\subset L(B)\ \text{ và }\ L(B)\subset L(A)\ \Rightarrow\ L(A)=L(B)$$<div class="callout">Quy tắc: “mỗi phần tử của $A$ thuộc $L(B)$ <b>và ngược lại</b>”. Không cần đạo hàm hay thay số — chỉ cần <b>một công thức</b>. Bài 12 làm đủ 3 hàm.</div>`,
            say: "Hai bao hàm ngược chiều cho kết luận L của A bằng L của B. Em thấy rằng ở phần không gian sinh ta không giả sử tổ hợp bằng không, không đạo hàm, không thay số, mà chỉ cần một công thức lượng giác nối hai hệ. Bài mười hai trong giáo trình làm đúng như vậy với ba hàm một, cos x, cos hai x và ba hàm một, cos x, cos bình x." }
        ]}
      ]},

      /* ================= BẪY MIỀN XÁC ĐỊNH ================= */
      { sec: "Bẫy miền xác định — [a,b] hay ℝ?", title: "Thay số và cho x → +∞: khi nào được?", scenes: [
        { title: "Bẫy quan trọng nhất của dạng 7", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự suy nghĩ</span>Trong $C[a,b]$, có được thay $x=0$ hay $x=\frac\pi2$ không? Có được cho $x\to+\infty$ không? Vì sao?</div>`,
            say: "Phần này nói về cái bẫy quan trọng nhất của dạng bảy. Em hãy dừng video và suy nghĩ: trong không gian C của a, b, em có được thay x bằng không hay x bằng pi chia hai không? Em có được cho x tiến tới dương vô cực không? Vì sao? Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — thay số</span>Các hàm của $C[a,b]$ <b>chỉ xác định trên $[a,b]$</b>. Đẳng thức $\sum\alpha_if_i(x)=0$ chỉ được dùng tại $x\in[a,b]$. Ví dụ $[a,b]=[1,2]$: <b>không</b> được thay $x=0$.</div>`,
            say: "Bẫy một, thay số. Các hàm của C của a, b chỉ xác định trên đoạn từ a đến b. Đẳng thức tổ hợp bằng không chỉ được cho tại các điểm x thuộc đoạn đó. Ví dụ nếu đoạn là từ một đến hai thì em không được thay x bằng không, vì giá trị x bằng không khi đó nằm ngoài miền xác định của các hàm trong không gian này. Tương tự, x bằng pi chia hai chỉ thay được nếu pi chia hai thuộc đoạn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — giới hạn</span>$x$ chỉ chạy trong đoạn <b>bị chặn</b> $[a,b]$, nên <b>không</b> được cho $x\to+\infty$. Mẹo “chia cho hàm tăng nhanh nhất rồi cho $x\to+\infty$” chỉ dùng khi hàm xác định trên <b>cả $\mathbb R$</b> (hoặc trên $[c,+\infty)$).</div>`,
            say: "Bẫy hai, giới hạn. Trong C của a, b, x chỉ chạy trong một đoạn bị chặn, nên không thể cho x tiến tới dương vô cực. Nhiều tài liệu có mẹo: chia cho hàm tăng nhanh nhất rồi cho x tiến tới dương vô cực. Mẹo đó chỉ dùng được khi các hàm xác định trên cả trục số thực, hoặc trên một nửa đường thẳng kéo dài đến dương vô cực. Với đoạn từ a đến b thì cấm dùng." },
          { html: R`<div class="step"><b class="n">1</b><span>Nếu hệ nằm trong $C(\mathbb R)$: $\alpha e^x+\beta e^{2x}+\gamma e^{3x}=0$, chia $e^{3x}$:</span></div>$$\alpha e^{-2x}+\beta e^{-x}+\gamma=0$$<div class="step"><b class="n">2</b><span>Cho $x\to+\infty$: $e^{-2x},e^{-x}\to0$ ⇒ $\gamma=0$. Lặp lại: $\beta=0$, $\alpha=0$.</span></div>`,
            say: "Ví dụ khi mẹo dùng được: nếu ba hàm này nằm trong không gian các hàm liên tục trên cả trục số, ta chia hai vế cho e mũ ba x, được anpha e mũ trừ hai x cộng bêta e mũ trừ x cộng gamma bằng không. Cho x tiến tới dương vô cực thì hai số hạng đầu tiến tới không, nên gamma bằng không. Lặp lại tương tự thì bêta bằng không rồi anpha bằng không. Nhưng với đoạn từ a đến b, cách này sai." },
          { html: R`<div class="box sum"><span class="lbl">Còn dùng được trên $[a,b]$</span>• Cách 1 (đạo hàm, chỉ lấy một điểm của đoạn).<br>• Cách 2 (đổi biến: $t$ chạy trên $[e^a,e^b]$, vô số giá trị).<br>• Cách 3 (Wronski tại một điểm thuộc đoạn).</div>`,
            say: "Vậy trên đoạn từ a đến b, em vẫn dùng được cả ba cách chính. Cách một chỉ lấy đạo hàm và một điểm tùy ý thuộc đoạn. Cách hai chỉ cần t chạy trên đoạn từ e mũ a đến e mũ b có vô số giá trị. Cách ba chỉ cần Wronski khác không tại một điểm thuộc đoạn. Cả ba đều không đi ra ngoài đoạn từ a đến b, nên an toàn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Chia + đạo hàm</td><td>Ch. III §1.1</td><td>≈ 3 phút</td><td>Hàm trộn sin, cos, mũ</td></tr><tr><td>2 Đổi biến $t=e^x$</td><td>Ch. 0 §3.5</td><td>≈ 1 phút</td><td>🏆 hàm mũ $e^{kx}$</td></tr><tr><td>3 Wronski</td><td>Ch. V §4.6</td><td>≈ 2 phút</td><td>Kiểm nhanh</td></tr><tr><td>L(A) = L(B)</td><td>Ch. III §1.3</td><td>≈ 3 phút</td><td>Đề hỏi không gian sinh</td></tr></table>`,
            say: "Bảng so sánh. Cách một, chia cho hàm và đạo hàm, khoảng ba phút, hợp với hàm trộn lẫn sin, cos và mũ. Cách hai, đổi biến, khoảng một phút, nhanh nhất khi toàn hàm mũ. Cách ba, Wronski, khoảng hai phút, hợp để kiểm nhanh. Phần không gian sinh, hai bao hàm, khoảng ba phút. Em thấy với hàm mũ, cách hai nhanh gấp ba cách một." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Quy tắc chọn công cụ</span>Hàm mũ $e^{kx}$ ⇒ <b>Cách 2</b> ($t=e^x$, đa thức) gọn nhất. Hàm trộn (sin, cos, mũ) ⇒ <b>Cách 1</b> (đạo hàm khử dần). Wronski để <b>kiểm</b> nhanh hoặc khi đề đã ở Ch. V.</div>`,
            say: "Quy tắc chọn công cụ khi đi thi. Nếu hệ chỉ gồm các hàm mũ e mũ k x thì dùng cách hai, đổi biến sang đa thức, gọn nhất. Nếu hệ trộn lẫn sin, cos và mũ thì dùng cách một, lấy đạo hàm để khử dần. Còn Wronski thì để kiểm nhanh trên giấy nháp, hoặc dùng làm cách chính khi đề đã thuộc phạm vi chương năm. Bài mười ba ý a làm đúng như thế." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho cả dạng</span>① “Chứng minh <b>ĐLTT</b>” ⇒ giả sử tổ hợp $=$ hàm 0, đẳng thức đúng với <b>mọi $x$ của miền</b>. ② “Chứng minh <b>$L(A)=L(B)$</b>” ⇒ hai bao hàm bằng công thức lượng giác. ③ Không bao giờ ra khỏi miền xác định.</div>`,
            say: "Quy tắc chung cho cả dạng bảy. Một: chứng minh độc lập tuyến tính thì giả sử tổ hợp bằng hàm không, đẳng thức đúng với mọi x của miền xác định, rồi dùng đạo hàm, đổi biến hay Wronski. Hai: chứng minh hai không gian sinh bằng nhau thì làm hai bao hàm bằng công thức lượng giác. Ba: không bao giờ đi ra ngoài miền xác định của không gian đề cho." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh: vector 0 là hàm 0</span>Vector không của không gian hàm là hàm $\equiv0$: đẳng thức đúng <b>với mọi $x$</b> ⇒ được <b>thay số</b> (trong miền), được <b>đạo hàm</b> hai vế.</div>`,
            say: "Mẹo nhìn nhanh số một: vector không của không gian hàm là hàm không, nên đẳng thức tổ hợp bằng không đúng với mọi x. Nhờ đó em được thay số trong miền xác định, và được lấy đạo hàm hai vế. Đây là mấu chốt mà nhiều bạn quên, nên cứ không biết làm gì thì viết ngay câu: đẳng thức này đúng với mọi x." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: Wronski tại một điểm</span>Chọn $x_0\in[a,b]$ (ví dụ $x_0=a$): $W(a)=2e^{6a}\neq0$ ✔. Với $e^x,e^{2x},e^{3x}$, định thức số là $\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}=2$ ✔.</div>`,
            say: "Thử lại mười lăm giây: tính Wronski tại một điểm cụ thể thuộc đoạn, chẳng hạn x bằng a. Wronski bằng hai e mũ sáu a, khác không, vậy kết luận độc lập tuyến tính của ta phù hợp. Đồng thời định thức số một, một, một, một, hai, ba, một, bốn, chín bằng hai, em có thể nhẩm lại để chắc không tính sai Sarrus." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Muốn chứng minh PTTT — một hệ thức là đủ</span>Ví dụ $\cos2x-2\cos^2x+1=0$ với mọi $x$ cho hệ $\cos2x,\cos^2x,1$ <b>PTTT</b> (hệ số $1,-2,1$ không đồng thời 0). Không cần Wronski.</div>`,
            say: "Mẹo số ba: muốn chứng minh một hệ hàm phụ thuộc tuyến tính thì chỉ cần tìm một hệ thức cụ thể. Ví dụ cos hai x trừ hai cos bình x cộng một bằng không với mọi x. Hệ số một, trừ hai, một không đồng thời bằng không, nên ba hàm cos hai x, cos bình x và hàm một phụ thuộc tuyến tính. Không cần Wronski, mà Wronski bằng không cũng không đủ để kết luận." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Thay $x=0$ hoặc $\frac\pi2$ khi chúng <b>không thuộc</b> $[a,b]$.<br>• Cho $x\to+\infty$ trong $C[a,b]$.<br>• Chia cho $\sin x$, $\cos x$ (có thể bằng 0) — chỉ chia cho $e^x>0$.<br>• Kết luận “$W=0$ ⇒ PTTT” — <b>sai</b>.<br>• Quên thế ngược để tìm $\beta,\alpha$ sau khi có $\gamma=0$.</div>`,
            say: "Các bẫy hay gặp. Một: thay x bằng không hoặc pi chia hai khi chúng không thuộc đoạn từ a đến b. Hai: cho x tiến tới dương vô cực trong C của a, b. Ba: chia hai vế cho sin x hoặc cos x, vì chúng có thể bằng không; chỉ được chia cho e mũ x vì nó luôn dương. Bốn: kết luận Wronski bằng không thì phụ thuộc tuyến tính, sai. Năm: có gamma bằng không rồi mà quên thế ngược lên để tìm bêta và anpha." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 7", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số của ví dụ</span>$e^x,e^{2x},e^{3x}$ <b>ĐLTT</b> trong $C[a,b]$ — Cách 1: khử dần bằng đạo hàm; Cách 2: $t=e^x$; Cách 3: $W=2e^{6x}\neq0$.</div>`,
            say: "Tóm tắt dạng bảy. Ví dụ mẫu: ba hàm e mũ x, e mũ hai x, e mũ ba x độc lập tuyến tính trong C của a, b. Cách một khử dần bằng chia và đạo hàm. Cách hai đặt t bằng e mũ x, đa thức có vô số nghiệm là đa thức không. Cách ba, Wronski bằng hai e mũ sáu x, khác không. Cả ba cách cùng cho kết luận độc lập tuyến tính." },
          { html: R`<div class="callout">🎯 Đề thi: <b>hàm mũ ⇒ $t=e^x$</b> · <b>hàm trộn ⇒ đạo hàm khử dần</b> · <b>Wronski ≠ 0 ⇒ ĐLTT (chỉ điều kiện đủ)</b> · <b>$L(A)=L(B)$ ⇒ hai bao hàm</b> · <b>luôn ở trong miền $[a,b]$, không cho $x\to\infty$</b>.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Hàm mũ thì đổi biến t bằng e mũ x. Hàm trộn thì đạo hàm để khử dần. Wronski khác không thì độc lập tuyến tính, nhưng chỉ là điều kiện đủ. Chứng minh hai không gian sinh bằng nhau thì làm hai bao hàm. Và luôn luôn ở trong đoạn từ a đến b, không thay số lạ, không cho x tiến tới vô cực. Em nên làm lại ví dụ này mà không xem video, rồi thử sang Bài mười ba ý b." }
        ]}
      ]}
    ]
  };
})();
