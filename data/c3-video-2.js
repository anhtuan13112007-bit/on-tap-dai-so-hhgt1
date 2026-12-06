/* =========================================================
   CHƯƠNG 3 — VIDEO BÀI GIẢNG 2: CƠ SỞ – SỐ CHIỀU – TỌA ĐỘ (mục 2.1 – 2.6)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[3];
  C.videos.push({
    id: "bg2", title: "2. Cơ sở – Số chiều – Tọa độ", icon: "🏛️",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Đại số hóa không gian vector", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Mục 2. Cơ sở – Số chiều – Tọa độ</h3><div class="chips"><span class="chip c1">2.1 Tổ hợp tuyến tính</span><span class="chip c2">2.2 Độc lập tuyến tính</span><span class="chip c3">2.3 Định lý cơ sở</span><span class="chip c4">2.4 Mệnh đề</span><span class="chip c5">2.5 Tọa độ</span><span class="chip c1">2.6 Hạng</span></div>`,
            say: "Chào em, đây là video thứ hai của chương ba, mục hai: Cơ sở, số chiều và tọa độ. Đây là phần quan trọng nhất của chương và cũng là phần hay ra đề thi nhất. Video gồm sáu mục nhỏ: tổ hợp tuyến tính và hệ sinh; độc lập tuyến tính và cơ sở; định lý cơ sở và số chiều; mệnh đề về hệ vectơ trong không gian n chiều; tọa độ; và hạng của hệ vectơ." },
          { html: R`<div class="box ex"><span class="lbl">Ý tưởng (giáo trình tr. 44)</span>Như hệ trục Descartes $Oxyz$ ở Chương I: chọn một <b>cơ sở</b> ⇒ mỗi vector được xác định bởi <b>tọa độ</b> ⇒ phép toán trên vector trở thành phép toán trên tọa độ, tính bằng ma trận và thuật toán Gauss.</div>`,
            say: "Ý tưởng của mục hai giống hệt chương một. Ở chương một, khi chọn hệ trục tọa độ O x y z, mỗi vectơ được xác định bởi ba tọa độ, và mọi phép toán vectơ trở thành phép toán trên các con số. Bây giờ ta làm điều đó cho một không gian vectơ bất kỳ: chọn một cơ sở, mỗi vectơ có một bộ tọa độ, và ta tính toán bằng ma trận cùng thuật toán Gauss của chương hai. Công cụ chính của cả video là: biến mọi câu hỏi thành một hệ phương trình tuyến tính." }
        ]}
      ]},

      /* ================= 2.1 ================= */
      { sec: "2.1", title: "Tổ hợp tuyến tính – hệ sinh", scenes: [
        { title: "Pha màu", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: pha màu từ ba màu gốc</h3><div class="box ex">Màu trên màn hình $=r\cdot\text{Đỏ}+g\cdot\text{Lục}+b\cdot\text{Lam}$. Có màu nào <b>không</b> pha được từ chỉ Đỏ và Lục không?</div>`,
            say: "Ví dụ mở đầu. Mỗi màu trên màn hình điện thoại được pha từ ba màu gốc đỏ, lục, lam với các tỉ lệ r, g, b. Ta nói màu đó là một tổ hợp tuyến tính của ba màu gốc. Nếu chỉ có đỏ và lục, có những màu, như màu lam, không thể pha ra. Câu hỏi khi nào một vectơ pha được từ một số vectơ cho trước chính là chủ đề của mục hai chấm một." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương I + II</span>Phân tích $\vec x=x_1\vec e_1+x_2\vec e_2+x_3\vec e_3$ ⇔ giải hệ 3 phương trình. Hệ $(A\mid b)$ vô nghiệm ⇔ sau khử Gauss có dòng $(0\ \cdots\ 0\mid c)$, $c\neq0$.</div>`,
            say: "Gợi nhớ. Ở chương một, muốn phân tích một vectơ theo ba vectơ cho trước, ta so sánh từng tọa độ và được một hệ ba phương trình. Ở chương hai, ta giải hệ bằng thuật toán Gauss trên ma trận mở rộng; hệ vô nghiệm khi và chỉ khi sau khi khử xuất hiện dòng toàn không ở vế trái nhưng vế phải khác không." }
        ]},
        { title: "Định nghĩa 2.1", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.1 Định nghĩa</span><b>Tổ hợp tuyến tính</b> của $e_1,\dots,e_n$: $x=x_1e_1+\cdots+x_ne_n$, $x_i\in K$.<br><b>Hệ sinh</b>: $A$ sinh ra $V$ nếu $L(A)=V$.<br><b>Hữu hạn chiều</b>: có một hệ sinh hữu hạn; ngược lại <b>vô hạn chiều</b>.</div>`,
            say: "Định nghĩa hai chấm một. Một tổ hợp tuyến tính của các vectơ e một đến e n là một vectơ dạng x một e một cộng đến x n e n với các hệ số trong K. Một tập A gọi là hệ sinh của V nếu L của A bằng V, tức mọi vectơ của V đều là tổ hợp tuyến tính của các vectơ trong A. Không gian gọi là hữu hạn chiều nếu có một hệ sinh gồm hữu hạn vectơ, ví dụ K mũ n sinh bởi n vectơ đơn vị. Ngược lại gọi là vô hạn chiều, ví dụ không gian mọi đa thức K X." },
          { html: R`<div class="box thm"><span class="lbl">Nhận xét</span>$b$ là tổ hợp tuyến tính của $a_1,\dots,a_n\in K^m$ $\iff$ hệ $x_1a_1+\cdots+x_na_n=b$ <b>có nghiệm</b> — ma trận mở rộng $(a_1\ \cdots\ a_n\mid b)$, các $a_i$ là <b>cột</b>.</div>`,
            say: "Nhận xét then chốt: trong K mũ m, b là tổ hợp tuyến tính của a một đến a n khi và chỉ khi hệ phương trình x một a một cộng đến x n a n bằng b có nghiệm. Ma trận mở rộng của hệ này có các cột là a một đến a n và cột cuối là b. Nhớ kỹ: khi giải hệ này, các vectơ được xếp thành cột." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ giáo trình (tr. 44–45)</span>$b=(7,6,1)$, $a_1=(1,2,3)$, $a_2=(-2,-5,2)$:<div data-widget="gauss" data-m="1 -2 7;2 -5 6;3 2 1" data-sep="2"></div>Dòng $(0\ 0\mid-84)$ ⇒ vô nghiệm ⇒ $b\notin L(a_1,a_2)$.</div>`,
            say: "Ví dụ trong giáo trình: vectơ b bằng bảy, sáu, một có là tổ hợp tuyến tính của a một bằng một, hai, ba và a hai bằng trừ hai, trừ năm, hai không? Lập ma trận mở rộng với hai cột a một, a hai và cột b. Bấm nút để xem từng bước khử: dòng hai trừ hai lần dòng một, dòng ba trừ ba lần dòng một, rồi dòng ba cộng tám lần dòng hai. Dòng cuối là không, không, trừ tám mươi tư. Hệ vô nghiệm, nên b không là tổ hợp tuyến tính của a một và a hai." }
        ]},
        { title: "Tóm tắt mục 2.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.1</span>“$b\in L(a_1,\dots,a_n)$?” ⇔ “hệ $(a_1\cdots a_n\mid b)$ có nghiệm?”. Hệ sinh: $L(A)=V$. $K^n$ hữu hạn chiều; $K[X]$, $F[a,b]$ vô hạn chiều.</div>`,
            say: "Tóm tắt mục hai chấm một: câu hỏi b có thuộc không gian sinh hay không chuyển thành câu hỏi hệ phương trình có nghiệm hay không. Hệ sinh là tập sinh ra cả không gian. K mũ n hữu hạn chiều; còn không gian đa thức và không gian hàm là vô hạn chiều." }
        ]},
        { title: "Luyện tập mục 2.1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 7 — Giáo trình (dạng 3)</span>$a=(1,1,0)$, $b=(0,1,1)$, $x=(2,6,4)$. $x$ có là tổ hợp tuyến tính của $a,b$?</div>`,
            say: "Bài luyện tập dạng ba, bài bảy trong giáo trình. Cho a bằng một, một, không; b bằng không, một, một; x bằng hai, sáu, bốn. Hỏi x có là tổ hợp tuyến tính của a và b không. Em dừng lại tự làm.", wait: 45 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\alpha a+\beta b=(\alpha,\ \alpha+\beta,\ \beta)$.</span></div><div class="step"><b class="n">B2</b><span>$=(2,6,4)$ ⇒ $\alpha=2$, $\beta=4$; kiểm $\alpha+\beta=6$ ✔.</span></div><div class="ans-line">$x=2a+4b$.</div>`,
            say: "Lời giải. Bước một, tính alpha a cộng beta b: được alpha, alpha cộng beta, beta. Bước hai, cho bằng hai, sáu, bốn: tọa độ đầu cho alpha bằng hai, tọa độ cuối cho beta bằng bốn, và kiểm tọa độ giữa: hai cộng bốn bằng sáu, đúng. Vậy x bằng hai a cộng bốn b. Chú ý: hệ có ba phương trình mà chỉ hai ẩn, nên bắt buộc phải kiểm phương trình còn lại." },
          { html: R`<div class="box q"><span class="lbl">Bài tập trong giáo trình (tr. 45)</span>Chứng minh $K[X]$ là vô hạn chiều.</div><div class="step"><b class="n">💡</b><span>Nếu $K[X]=L(p_1,\dots,p_k)$, $d=\max\deg p_i$ thì mọi tổ hợp có bậc $\le d$, nhưng $X^{d+1}\in K[X]$ ⇒ mâu thuẫn.</span></div>`,
            say: "Một bài tập lý thuyết trong giáo trình: chứng minh không gian đa thức là vô hạn chiều. Giả sử có hệ sinh hữu hạn p một đến p k, gọi d là bậc lớn nhất của chúng. Mọi tổ hợp tuyến tính của chúng có bậc không quá d, nên X mũ d cộng một không thể biểu diễn được. Mâu thuẫn. Vậy K X vô hạn chiều.", wait: 10 }
        ]}
      ]},

      /* ================= 2.2 ================= */
      { sec: "2.2", title: "Độc lập tuyến tính – cơ sở", scenes: [
        { title: "Vector thừa", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: ba vector đồng phẳng</h3><div class="box ex">$a_1=(1,-2,-1)$, $a_2=(-1,1,0)$, $a_3=(1,0,1)$ nằm trên <b>một mặt phẳng</b> qua gốc: $a_3=-a_1-2a_2$. Bỏ $a_3$ đi, $L(a_1,a_2,a_3)=L(a_1,a_2)$ không đổi — $a_3$ là “thừa”.</div>`,
            say: "Ví dụ mở đầu trong giáo trình: ba vectơ a một bằng một, trừ hai, trừ một; a hai bằng trừ một, một, không; a ba bằng một, không, một. Ba vectơ này cùng nằm trên một mặt phẳng qua gốc, vì a ba bằng trừ a một trừ hai a hai. Nếu bỏ a ba đi, không gian sinh không thay đổi: a ba là thừa. Khái niệm độc lập tuyến tính đo chính xác việc có vectơ thừa hay không." }
        ]},
        { title: "Gợi nhớ: cùng phương, đồng phẳng", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương I</span>$\vec u,\vec v$ cùng phương ⇔ $\vec u\times\vec v=\vec 0$. $\vec u,\vec v,\vec w$ đồng phẳng ⇔ $(\vec u\times\vec v)\cdot\vec w=0$. Nhận xét giáo trình: đường thẳng sinh bởi <b>đúng 1</b> vector, mặt phẳng bởi <b>đúng 2</b> vector không song song, không gian bởi <b>đúng 3</b> vector không đồng phẳng.</div>`,
            say: "Gợi nhớ chương một: hai vectơ cùng phương khi tích có hướng bằng không; ba vectơ đồng phẳng khi tích hỗn hợp bằng không. Giáo trình nhận xét: một đường thẳng được sinh bởi đúng một vectơ khác không, một mặt phẳng bởi đúng hai vectơ không song song, cả không gian bởi đúng ba vectơ không đồng phẳng. Các khái niệm song song, đồng phẳng và sinh ra bởi đúng sẽ được khái quát hóa ngay sau đây." }
        ]},
        { title: "Định nghĩa 2.2", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.2 Định nghĩa</span>$e_1,\dots,e_n$ <b>phụ thuộc tuyến tính</b> nếu có $x_1,\dots,x_n$ <b>không đồng thời bằng 0</b> với $x_1e_1+\cdots+x_ne_n=O$. Ngược lại: <b>độc lập tuyến tính</b>: $$x_1e_1+\cdots+x_ne_n=O\Rightarrow x_1=\cdots=x_n=0.$$</div>`,
            say: "Định nghĩa hai chấm hai. Hệ e một đến e n gọi là phụ thuộc tuyến tính nếu có các số x một đến x n không đồng thời bằng không sao cho tổ hợp x một e một cộng đến x n e n bằng vectơ không. Ngược lại, hệ gọi là độc lập tuyến tính: nếu tổ hợp bằng không thì bắt buộc mọi hệ số bằng không. Nói cách khác, cách duy nhất để tổ hợp ra vectơ không là cách tầm thường." },
          { html: R`<div class="box def"><span class="lbl">Cơ sở</span>$\mathcal B$ là <b>cơ sở</b> của $V$ nếu (B1) $L(\mathcal B)=V$ (hệ sinh) và (B2) $\mathcal B$ độc lập tuyến tính.</div><div class="box thm"><span class="lbl">Nhận xét</span>PTTT ⇔ có $e_i$ là tổ hợp tuyến tính của các vector còn lại · hệ ĐLTT không chứa $O$ · hệ con của hệ ĐLTT là ĐLTT.</div>`,
            say: "Một tập B gọi là cơ sở của V nếu thỏa hai điều: B một, B là hệ sinh; B hai, B độc lập tuyến tính. Giáo trình nhận xét: hệ phụ thuộc tuyến tính khi và chỉ khi có một vectơ là tổ hợp tuyến tính của các vectơ còn lại, tức là có vectơ thừa. Một hệ độc lập không chứa vectơ không. Và hệ con của một hệ độc lập thì cũng độc lập." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ a (tr. 45–46): kiểm tra trong $K^n$</span>Hệ thuần nhất $x_1a_1+x_2a_2+x_3a_3=O$ — ma trận cột:<div data-widget="linind" data-m="1 -2 -1;-1 1 0;1 0 1"></div></div>`,
            say: "Ví dụ a trong giáo trình: trong K mũ n, hệ a một đến a p độc lập khi và chỉ khi hệ thuần nhất x một a một cộng đến x p a p bằng không chỉ có nghiệm tầm thường. Với ba vectơ của ví dụ mở đầu, ta xếp chúng thành các cột, khử Gauss. Hạng bằng hai, nhỏ hơn ba, nên có ẩn tự do, có nghiệm không tầm thường: x một bằng một, x hai bằng hai, x ba bằng một. Hệ phụ thuộc tuyến tính: a một cộng hai a hai cộng a ba bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ b, c, d</span><b>Cơ sở chính tắc</b> của $K^n$: $e_1=(1,0,\dots,0),\dots,e_n=(0,\dots,0,1)$. Cơ sở tự nhiên của $K_n[X]$: $\{1,X,\dots,X^n\}$. Của $K[X]$: $\{1,X,X^2,\dots\}$ (vô hạn).</div>`,
            say: "Ví dụ b, c, d: cơ sở chính tắc của K mũ n gồm n vectơ đơn vị, mỗi vectơ có một số một và còn lại là số không. Cơ sở tự nhiên của không gian đa thức bậc không quá n là các đơn thức một, X, đến X mũ n. Không gian mọi đa thức có cơ sở vô hạn là một, X, X bình, và cứ thế." }
        ]},
        { title: "Tóm tắt mục 2.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.2</span>ĐLTT ⇔ “không ai thừa” ⇔ hệ thuần nhất chỉ có nghiệm 0 ⇔ (trong $K^n$) <b>hạng = số vector</b>. Cơ sở = hệ sinh + ĐLTT. Hệ chứa $O$ hoặc chứa hai vector tỉ lệ ⇒ PTTT.</div>`,
            say: "Tóm tắt mục hai chấm hai. Độc lập tuyến tính nghĩa là không có vectơ nào thừa, tương đương hệ thuần nhất chỉ có nghiệm không, và trong K mũ n tương đương hạng của ma trận bằng số vectơ. Cơ sở là hệ sinh độc lập tuyến tính. Hệ chứa vectơ không hoặc chứa hai vectơ tỉ lệ thì chắc chắn phụ thuộc." }
        ]},
        { title: "Luyện tập mục 2.2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 9 — Giáo trình (dạng 6)</span>$e_1,e_2,e_3$ ĐLTT. Xét: a) $e_1,\ e_1+e_2,\ e_1+e_2+e_3$; b) $e_1+e_2,\ e_2+e_3,\ e_3+e_1$; c) $e_1+e_2,\ e_1+e_3,\ e_3$.</div>`,
            say: "Bài luyện tập dạng sáu, bài chín. Biết e một, e hai, e ba độc lập tuyến tính, không biết tọa độ. Xét tính độc lập của ba hệ a, b, c trên màn hình. Gợi ý: giả sử tổ hợp bằng không, gom hệ số theo e một, e hai, e ba.", wait: 90 },
          { html: R`<div class="step"><b class="n">a</b><span>$(\lambda_1+\lambda_2+\lambda_3)e_1+(\lambda_2+\lambda_3)e_2+\lambda_3e_3=O$ ⇒ $\lambda_3=0,\lambda_2=0,\lambda_1=0$ ⇒ ĐLTT.</span></div><div class="step"><b class="n">b</b><span>$(\lambda_1+\lambda_3)e_1+(\lambda_1+\lambda_2)e_2+(\lambda_2+\lambda_3)e_3=O$ ⇒ ba tổng bằng 0 ⇒ cộng lại: $\lambda_1+\lambda_2+\lambda_3=0$ ⇒ mọi $\lambda_i=0$ ⇒ ĐLTT.</span></div><div class="step"><b class="n">c</b><span>$(\lambda_1+\lambda_2)e_1+\lambda_1e_2+(\lambda_2+\lambda_3)e_3=O$ ⇒ $\lambda_1=0,\lambda_2=0,\lambda_3=0$ ⇒ ĐLTT.</span></div>`,
            say: "Lời giải. Câu a: gom lại được hệ số của e một là lambda một cộng lambda hai cộng lambda ba, của e hai là lambda hai cộng lambda ba, của e ba là lambda ba. Vì e i độc lập nên ba hệ số bằng không, giải từ dưới lên được mọi lambda bằng không. Hệ độc lập. Câu b: ba hệ số là lambda một cộng lambda ba, lambda một cộng lambda hai, lambda hai cộng lambda ba, đều bằng không. Cộng ba phương trình được hai lần tổng các lambda bằng không, nên tổng bằng không, rồi trừ đi từng phương trình được mọi lambda bằng không. Hệ độc lập. Câu c: hệ số của e hai là lambda một, nên lambda một bằng không; từ e một được lambda hai bằng không; từ e ba được lambda ba bằng không. Cả ba hệ đều độc lập tuyến tính." },
          { html: R`<div class="box q"><span class="lbl">Bài 13a (dạng 7)</span>Chứng minh $e^x,e^{2x},e^{3x}$ ĐLTT trong $C[a,b]$.</div><div class="step"><b class="n">B1</b><span>$\alpha e^x+\beta e^{2x}+\gamma e^{3x}=0$ $\forall x$; chia $e^x$: $\alpha+\beta e^x+\gamma e^{2x}=0$.</span></div><div class="step"><b class="n">B2</b><span>Đạo hàm: $\beta e^x+2\gamma e^{2x}=0$ ⇒ $\beta+2\gamma e^x=0$ ⇒ đạo hàm: $2\gamma e^x=0$ ⇒ $\gamma=0$, rồi $\beta=\alpha=0$.</span></div>`,
            say: "Bài thứ hai, dạng bảy: chứng minh e mũ x, e mũ hai x, e mũ ba x độc lập trong không gian hàm liên tục. Giả sử tổ hợp bằng không với mọi x. Chia cho e mũ x là số dương, được alpha cộng beta e mũ x cộng gamma e mũ hai x bằng không. Lấy đạo hàm: beta e mũ x cộng hai gamma e mũ hai x bằng không, chia e mũ x rồi đạo hàm lần nữa được hai gamma e mũ x bằng không, nên gamma bằng không. Thay ngược lại được beta và alpha bằng không. Mấu chốt: đẳng thức đúng với mọi x nên được phép lấy đạo hàm.", wait: 30 }
        ]}
      ]},

      /* ================= 2.3 ================= */
      { sec: "2.3", title: "Định lý cơ sở – số chiều", scenes: [
        { title: "Bao nhiêu chiều?", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: mặt phẳng có “2 chiều”</h3><div class="box ex">Mặt phẳng $Oxy$ có cơ sở $\vec i,\vec j$; cũng có cơ sở $(1,1),(1,-1)$; cũng có cơ sở $(2,3),(1,5)$… Mọi cơ sở đều có <b>đúng 2</b> vector. Con số 2 này là <b>số chiều</b>.</div>`,
            say: "Ví dụ mở đầu. Mặt phẳng có cơ sở là hai vectơ đơn vị i, j. Nó cũng có cơ sở một, một và một, trừ một; hoặc hai, ba và một, năm. Có vô số cơ sở khác nhau, nhưng cơ sở nào cũng có đúng hai vectơ. Con số hai không phụ thuộc cách chọn đó chính là số chiều. Định lý hai chấm ba khẳng định điều này đúng cho mọi không gian vectơ." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II</span>Hệ thuần nhất có <b>số ẩn nhiều hơn số phương trình</b> luôn có nghiệm không tầm thường (vì $\operatorname{rank}\le$ số phương trình $\lt$ số ẩn ⇒ có ẩn tự do).</div>`,
            say: "Gợi nhớ chương hai: hệ phương trình thuần nhất có số ẩn nhiều hơn số phương trình luôn có nghiệm không tầm thường, vì hạng không vượt quá số phương trình, nhỏ hơn số ẩn, nên có ẩn tự do. Đây là lý do sâu xa vì sao trong không gian n chiều không có quá n vectơ độc lập." }
        ]},
        { title: "Định lý 2.3", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">2.3 Định lý (cơ sở)</span>(i) Mọi không gian vector $V\neq\{O\}$ đều có cơ sở. (ii) Mọi cơ sở của $V$ có cùng số phần tử.<br>$$\dim_KV=\text{số phần tử của một cơ sở}$$ $$\dim_K\{O\}=0.$$</div>`,
            say: "Định lý hai chấm ba. Một: mọi không gian vectơ khác không đều có cơ sở. Hai: mọi cơ sở của V có cùng số phần tử. Nhờ đó định nghĩa số chiều của V trên K là số phần tử của một cơ sở bất kỳ, và quy ước số chiều của không gian chỉ gồm vectơ không là không." },
          { html: R`<table class="grid-t"><tr><th>Không gian</th><th>Cơ sở</th><th>$\dim$</th></tr><tr><td>$K^n$</td><td>chính tắc $e_1,\dots,e_n$</td><td>$n$</td></tr><tr><td>$Mat_K(m,n)$</td><td>$E_{ij}$</td><td>$mn$</td></tr><tr><td>$\mathbb C$ trên $\mathbb R$</td><td>$1,\ i$</td><td>$2$</td></tr><tr><td>$K_n[X]$</td><td>$1,X,\dots,X^n$</td><td>$n+1$</td></tr></table>`,
            say: "Bốn ví dụ cần thuộc lòng. K mũ n có số chiều n với cơ sở chính tắc. Ma trận m nhân n có số chiều m nhân n, cơ sở là các ma trận E i j chỉ có một số một ở vị trí i j. Số phức C xem như không gian trên R có số chiều hai, cơ sở một và i. Đa thức bậc không quá n có số chiều n cộng một, cơ sở một, X, đến X mũ n. Đừng quên đơn thức một, nên là n cộng một chứ không phải n." }
        ]},
        { title: "Chứng minh (ý chính)", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">(i) Tồn tại cơ sở</span>Lấy hệ sinh $A=\{a_1,\dots,a_N\}$. Nếu $x_1a_1+\cdots+x_Na_N=O$ chỉ có nghiệm tầm thường ⇒ $A$ là cơ sở. Nếu có nghiệm với $x_i\neq0$ ⇒ $a_i$ là tổ hợp của các vector khác ⇒ bỏ $a_i$, $L$ không đổi. Lặp lại, sau $\lt N$ bước được cơ sở $\mathcal B\subset A$.</div>`,
            say: "Chứng minh phần một, trường hợp hữu hạn chiều. Lấy một hệ sinh hữu hạn a một đến a N. Xét phương trình tổ hợp bằng không. Nếu chỉ có nghiệm tầm thường thì A độc lập, cùng với tính sinh, A là cơ sở. Nếu có nghiệm với một x i khác không thì a i biểu diễn được qua các vectơ khác, bỏ a i đi mà không gian sinh không đổi. Lặp lại, mỗi lần bỏ một vectơ, sau ít hơn N bước ta được một cơ sở nằm trong A." },
          { html: R`<div class="box pf"><span class="lbl">Bổ đề thay thế</span>$\{e_1,\dots,e_n\}$ cơ sở, $f_1,\dots,f_m$ ĐLTT ⇒ $m\le n$. Ý: $f_1=x_1e_1+\cdots$, $x_1\neq0$ ⇒ $e_1=x_1^{-1}(f_1-x_2e_2-\cdots-x_ne_n)$ ⇒ thay $e_1$ bởi $f_1$; lặp lại thay dần $f_1,f_2,\dots$ vào. Nếu $m>n$ thì sau $n$ bước $V=L(f_1,\dots,f_n)$ ⇒ $f_{n+1}$ là tổ hợp của $f_1,\dots,f_n$ — mâu thuẫn.<br>(ii): hai cơ sở $\mathcal B,\mathcal B'$ ⇒ $\#\mathcal B'\le\#\mathcal B$ và $\#\mathcal B\le\#\mathcal B'$.</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 46)</span>Giáo trình in $e_1=x_1^{-1}(f_1-x_2e_2+\cdots+x_ne_n)$ và $e_2=y_2^{-1}(f_2-y_1f_1-y_2e_2+\cdots+y_ne_n)$; đúng là $e_1=x_1^{-1}(f_1-x_2e_2-\cdots-x_ne_n)$ và $e_2=y_2^{-1}(f_2-y_1f_1-y_3e_3-\cdots-y_ne_n)$.</div>`,
            say: "Phần hai dựa vào bổ đề thay thế: nếu e một đến e n là cơ sở và f một đến f m độc lập thì m không vượt quá n. Ý tưởng: viết f một theo cơ sở, có một hệ số khác không, giả sử x một. Rút e một ra theo f một và các e còn lại, nên có thể thay e một bằng f một mà vẫn sinh ra V. Lặp lại, lần lượt thay f hai, f ba vào. Nếu m lớn hơn n thì sau n bước các f một đến f n đã sinh ra V, khi đó f n cộng một là tổ hợp của chúng, trái với tính độc lập. Áp dụng bổ đề hai lần cho hai cơ sở bất kỳ, ta có số phần tử bằng nhau. Lưu ý: giáo trình in sai dấu trong hai công thức thay thế, công thức đúng có toàn dấu trừ, và ở bước hai không có số hạng y hai e hai mà bắt đầu từ y ba e ba." }
        ]},
        { title: "Tóm tắt mục 2.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.3</span>Mọi cơ sở có cùng số phần tử $=\dim V$. $\dim K^n=n$, $\dim Mat_K(m,n)=mn$, $\dim_{\mathbb R}\mathbb C=2$, $\dim K_n[X]=n+1$. Bổ đề: số vector ĐLTT $\le$ số vector của cơ sở.</div>`,
            say: "Tóm tắt mục hai chấm ba. Mọi cơ sở có cùng số phần tử, gọi là số chiều. Bốn con số cần nhớ: n, m nhân n, hai, và n cộng một. Bổ đề thay thế: số vectơ của một hệ độc lập không vượt quá số vectơ của một cơ sở." }
        ]},
        { title: "Luyện tập mục 2.3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 18 — Giáo trình (dạng 8)</span>Chứng minh $Mat_K(m,n)$ là không gian vector $mn$ chiều. Tìm một cơ sở.</div>`,
            say: "Bài luyện tập dạng tám, bài mười tám: chứng minh không gian ma trận m nhân n có số chiều m nhân n và tìm một cơ sở. Em thử làm cho trường hợp hai nhân hai trước rồi tổng quát hóa.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>8 tiên đề = các tính chất phép cộng, nhân số ma trận (Chương II).</span></div><div class="step"><b class="n">B2</b><span>Sinh: $A=\sum_{i,j}a_{ij}E_{ij}$, ví dụ $\begin{pmatrix}a&b\\c&d\end{pmatrix}=aE_{11}+bE_{12}+cE_{21}+dE_{22}$.</span></div><div class="step"><b class="n">B3</b><span>ĐLTT: $\sum\lambda_{ij}E_{ij}=(\lambda_{ij})=O$ ⇒ mọi $\lambda_{ij}=0$.</span></div><div class="ans-line">Cơ sở $\{E_{ij}\}$ gồm $mn$ ma trận ⇒ $\dim Mat_K(m,n)=mn$.</div>`,
            say: "Lời giải. Bước một: tám tiên đề chính là tám tính chất của phép cộng và nhân số ma trận đã học ở chương hai. Bước hai: mọi ma trận A viết được thành tổng a i j nhân E i j, ví dụ ma trận hai nhân hai a, b, c, d bằng a E một một cộng b E một hai cộng c E hai một cộng d E hai hai. Vậy các E i j sinh ra không gian. Bước ba: nếu tổng lambda i j E i j bằng ma trận không thì ma trận có các phần tử lambda i j bằng không, nên mọi lambda bằng không: độc lập. Vậy các E i j là cơ sở, có m nhân n phần tử." }
        ]}
      ]},

      /* ================= 2.4 ================= */
      { sec: "2.4", title: "Mệnh đề 2.4", scenes: [
        { title: "Đếm trước, kiểm sau", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: chọn đội</h3><div class="box ex">Một đội bóng cần đúng 11 người. Có 12 người ⇒ chắc chắn có người dự bị (thừa). Có 10 người ⇒ chắc chắn thiếu. Có đúng 11 người <b>không ai trùng vị trí</b> ⇒ đủ đội hình.</div>`,
            say: "Ví dụ mở đầu vui một chút. Một đội bóng đá cần đúng mười một người. Nếu có mười hai người thì chắc chắn có người thừa. Nếu chỉ có mười người thì chắc chắn thiếu. Nếu có đúng mười một người và không ai trùng vị trí thì đủ đội hình. Mệnh đề hai chấm bốn nói đúng điều này cho các hệ vectơ trong không gian n chiều." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.3</span>Bổ đề: trong $V$ có cơ sở $n$ phần tử, mọi hệ ĐLTT có $\le n$ vector. Chứng minh 2.3(i): từ hệ sinh bỏ dần vector thừa ⇒ được cơ sở.</div>`,
            say: "Gợi nhớ mục trước: bổ đề thay thế nói mọi hệ độc lập có không quá n vectơ; và chứng minh định lý cơ sở cho thấy từ một hệ sinh có thể bỏ dần các vectơ thừa để được cơ sở. Mệnh đề hai chấm bốn suy ra trực tiếp từ hai điều đó." }
        ]},
        { title: "Mệnh đề 2.4", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">2.4 Mệnh đề ($\dim V=n$)</span>(i) Mọi hệ sinh <b>chứa</b> một cơ sở. (ii) Mọi hệ <b>$>n$</b> vector đều PTTT. (iii) Mọi hệ <b>$n$</b> vector ĐLTT là cơ sở. (iv) Mọi hệ ĐLTT <b>$\lt n$</b> vector bổ sung được thành cơ sở. (v) $W\subset V$ không gian con ⇒ $\dim W\le\dim V$, “=” ⇔ $W=V$.</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 47)</span>Ý (v) in “$\dim W\le V$”, đúng là $\dim W\le\dim V$.</div>`,
            say: "Mệnh đề hai chấm bốn, cho V có số chiều n. Một: mọi hệ sinh đều chứa một cơ sở. Hai: mọi hệ có nhiều hơn n vectơ đều phụ thuộc. Ba: mọi hệ đúng n vectơ độc lập là cơ sở. Bốn: mọi hệ độc lập có ít hơn n vectơ đều bổ sung được thành cơ sở. Năm: không gian con W có số chiều không vượt quá số chiều của V, và bằng khi và chỉ khi W bằng V. Lưu ý giáo trình in thiếu chữ dim ở ý năm." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ giáo trình: đa thức triệt tiêu ma trận</span>$\dim Mat_K(n)=n^2$ ⇒ $I,A,\dots,A^{n^2}$ PTTT ⇒ có $P_A\neq0$, $\deg\le n^2$, $P_A(A)=a_0I+a_1A+\cdots+a_kA^k=0$. Nếu $a_0\neq0$: $$A^{-1}=-\frac1{a_0}(a_1I+a_2A+\cdots+a_kA^{k-1}).$$</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 47)</span>Công thức trong lý thuyết in <b>thiếu dấu trừ</b>; Bài 19b in đúng.</div>`,
            say: "Ví dụ đẹp trong giáo trình. Không gian ma trận vuông cấp n có số chiều n bình phương, nên n bình cộng một ma trận I, A, A bình, đến A mũ n bình phải phụ thuộc tuyến tính theo ý hai. Hệ thức phụ thuộc chính là một đa thức P khác không triệt tiêu A. Nếu hệ số tự do a không khác không, chuyển a không I sang một vế và đặt A làm nhân tử chung, ta được A nghịch đảo bằng trừ một phần a không nhân tổng a một I cộng đến a k A mũ k trừ một. Chú ý: phần lý thuyết in thiếu dấu trừ, còn bài mười chín b thì in đúng." }
        ]},
        { title: "Chứng minh (ii), (iii)", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">(ii)</span>Nếu có hệ $>n$ vector ĐLTT thì trái Bổ đề (số vector ĐLTT $\le n$).</div><div class="box pf"><span class="lbl">(iii)</span>$f_1,\dots,f_n$ ĐLTT. Với mọi $x\in V$: hệ $f_1,\dots,f_n,x$ có $n+1$ vector ⇒ PTTT (ii) ⇒ $\lambda_1f_1+\cdots+\lambda_nf_n+\mu x=O$ không tầm thường. Nếu $\mu=0$ thì trái ĐLTT của $f_i$ ⇒ $\mu\neq0$ ⇒ $x=-\frac1\mu\sum\lambda_if_i\in L(f_1,\dots,f_n)$ ⇒ hệ sinh ⇒ cơ sở. $\square$</div>`,
            say: "Giáo trình nói mệnh đề suy trực tiếp từ định lý. Ta làm rõ hai ý hay dùng nhất. Ý hai: nếu có một hệ hơn n vectơ độc lập thì trái với bổ đề thay thế. Ý ba: cho f một đến f n độc lập. Lấy x bất kỳ, hệ f một đến f n và x có n cộng một vectơ nên phụ thuộc, tức có tổ hợp không tầm thường bằng không với hệ số mu của x. Nếu mu bằng không thì các f độc lập buộc mọi lambda bằng không, trái giả thiết. Vậy mu khác không, chia cho mu, x biểu diễn được qua các f. Hệ f là hệ sinh, lại độc lập, nên là cơ sở." }
        ]},
        { title: "Tóm tắt mục 2.4", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.4</span>Biết $\dim V=n$: <b>đếm số vector trước</b>. $>n$ ⇒ PTTT; $\lt n$ ⇒ không sinh ra $V$; $=n$ ⇒ chỉ cần kiểm <b>một</b> trong hai: ĐLTT hoặc hệ sinh.</div>`,
            say: "Tóm tắt mục hai chấm bốn: khi đã biết số chiều n, hãy đếm số vectơ trước. Nhiều hơn n thì phụ thuộc; ít hơn n thì không sinh ra cả không gian; đúng n thì chỉ cần kiểm một trong hai điều kiện, độc lập tuyến tính hoặc hệ sinh." }
        ]},
        { title: "Luyện tập mục 2.4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 20 — Giáo trình (dạng 8)</span>Trong $\mathbb R_3[X]$, tập nào là cơ sở: $\{1,X,X^2,X^3\}$, $\{X+4,X^2-1,X^3-X\}$, $\{1,X+1,X^2+1,X^3+1\}$?</div>`,
            say: "Bài luyện tập dạng tám, bài hai mươi. Trong không gian đa thức bậc không quá ba, tập nào trong ba tập trên màn hình là cơ sở? Hãy đếm trước.", wait: 50 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\dim\mathbb R_3[X]=4$.</span></div><div class="step"><b class="n">B2</b><span>$\{1,X,X^2,X^3\}$: cơ sở tự nhiên ✔.</span></div><div class="step"><b class="n">B3</b><span>$\{X+4,X^2-1,X^3-X\}$: chỉ <b>3</b> vector $\lt4$ ⇒ không sinh ra ⇒ <b>không</b> là cơ sở.</span></div><div class="step"><b class="n">B4</b><span>$\{1,X+1,X^2+1,X^3+1\}$: 4 vector, ma trận tọa độ tam giác, đường chéo toàn 1 ⇒ ĐLTT ⇒ cơ sở (iii) ✔.</span></div>`,
            say: "Lời giải. Số chiều bằng bốn. Tập thứ nhất là cơ sở tự nhiên. Tập thứ hai chỉ có ba vectơ, ít hơn bốn, nên không thể sinh ra cả không gian, không phải cơ sở; đây là cái bẫy cố ý của đề. Tập thứ ba có đúng bốn vectơ; viết tọa độ theo một, X, X bình, X ba thành các cột, ma trận là tam giác trên với đường chéo toàn số một, hạng bốn, nên độc lập. Theo ý ba, đó là cơ sở." },
          { html: R`<div class="box q"><span class="lbl">Bài 19b (dạng 12)</span>$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ thỏa $A^2-5A-2I=O$. Tìm $A^{-1}$.</div><div class="step"><b class="n">✔</b><span>$A(A-5I)=2I$ ⇒ $A^{-1}=\frac12(A-5I)=\frac12\begin{pmatrix}-4&2\\3&-1\end{pmatrix}$.</span></div>`,
            say: "Bài thứ hai, dạng mười hai. Ma trận A một, hai, ba, bốn thỏa A bình trừ năm A trừ hai I bằng không. Chuyển vế: A nhân A trừ năm I bằng hai I, nên A nghịch đảo bằng một phần hai nhân A trừ năm I, tức là một phần hai nhân ma trận trừ bốn, hai, ba, trừ một. Em có thể kiểm lại bằng công thức nghịch đảo hai nhân hai ở chương hai.", wait: 30 }
        ]}
      ]},

      /* ================= 2.5 ================= */
      { sec: "2.5", title: "Tọa độ", scenes: [
        { title: "Địa chỉ của vector", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: cùng một điểm, hai “địa chỉ”</h3><div class="box ex">Điểm $x=(3,5)$ theo hệ trục thường. Nếu dùng hai hướng mới $f_1=(1,1)$, $f_2=(-1,1)$ thì $x=4f_1+1f_2$ — “địa chỉ” mới là $(4,1)$.</div>`,
            say: "Ví dụ mở đầu. Điểm x có tọa độ ba, năm theo hệ trục thông thường. Nếu ta đổi sang hai hướng mới f một bằng một, một và f hai bằng trừ một, một, thì x bằng bốn f một cộng một f hai. Vậy theo hệ hướng mới, địa chỉ của x là bốn, một. Cùng một vectơ, mỗi cơ sở cho một bộ tọa độ khác nhau." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II</span>Gauss–Jordan: $(A\mid b)\to(I\mid x)$ khi $A$ khả nghịch; giải nhiều hệ cùng lúc $(A\mid B)\to(I\mid A^{-1}B)$.</div>`,
            say: "Gợi nhớ chương hai: phương pháp Gauss Jordan đưa ma trận mở rộng A gạch b về I gạch x khi A khả nghịch, và cột cuối chính là nghiệm. Ta cũng có thể giải nhiều hệ cùng ma trận hệ số một lúc." }
        ]},
        { title: "2.5 Tọa độ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.5 Định nghĩa</span>$\mathcal B=(e_1,\dots,e_n)$ cơ sở <b>sắp thứ tự</b>. Mọi $x\in V$: tồn tại duy nhất $(x_1,\dots,x_n)$ với $x=x_1e_1+\cdots+x_ne_n$. $\ x_{\mathcal B}=\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}$: <b>tọa độ</b> của $x$ theo $\mathcal B$.</div><div class="box thm"><span class="lbl">Vì sao tồn tại và duy nhất?</span>Tồn tại: $\mathcal B$ là hệ sinh. Duy nhất: nếu $\sum x_ie_i=\sum y_ie_i$ thì $\sum(x_i-y_i)e_i=O$, $\mathcal B$ ĐLTT ⇒ $x_i=y_i$.</div>`,
            say: "Định nghĩa hai chấm năm. Cho B là một cơ sở có sắp thứ tự e một đến e n. Khi đó mọi vectơ x viết được duy nhất thành x một e một cộng đến x n e n. Bộ số x một đến x n viết thành cột gọi là tọa độ của x theo B. Tồn tại là nhờ B là hệ sinh. Duy nhất là nhờ B độc lập: nếu có hai cách viết thì trừ cho nhau được một tổ hợp bằng không, nên các hệ số tương ứng bằng nhau. Vì tọa độ phụ thuộc thứ tự, cơ sở luôn được hiểu là sắp thứ tự." },
          { html: R`<div class="box thm"><span class="lbl">Nhận xét: $(e_1,\dots,e_n)$ là cơ sở của $K^n$ ⇔</span>$x_1e_1+\cdots+x_ne_n=b$ có duy nhất nghiệm $\forall b$ ⇔ Gauss–Jordan đưa $(e_1\cdots e_n)\to I_n$ ⇔ $\operatorname{rank}(e_1\cdots e_n)=n$ ⇔ $(e_1\cdots e_n)$ khả nghịch.</div><div class="big">$(e_1\ e_2\cdots e_n\mid x)\ \longrightarrow\ (I_n\mid x_{\mathcal B})$</div>`,
            say: "Nhận xét: trong K mũ n, hệ e một đến e n là cơ sở khi và chỉ khi phương trình tổ hợp bằng b có duy nhất nghiệm với mọi b, khi và chỉ khi Gauss Jordan đưa được ma trận các cột e i về ma trận đơn vị, khi và chỉ khi hạng bằng n, khi và chỉ khi ma trận đó khả nghịch. Từ đó có sơ đồ tìm tọa độ: lập ma trận với các cột e một đến e n và cột x, dùng Gauss Jordan đưa về I n gạch x B. Cột cuối là tọa độ." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề</span>$(x+y)_{\mathcal B}=x_{\mathcal B}+y_{\mathcal B}$, $(\alpha x)_{\mathcal B}=\alpha x_{\mathcal B}$ ⇒ $V\leftrightarrow K^n$: $K^n$ là “bản sao” của $V$.</div><div class="callout">Hệ quả thực hành: đa thức ↔ vector hệ số, ma trận ↔ vector các phần tử — rồi làm như trong $K^n$.</div>`,
            say: "Mệnh đề: tọa độ của tổng bằng tổng các tọa độ, tọa độ của alpha x bằng alpha nhân tọa độ của x. Vì vậy khi cố định cơ sở, mọi không gian n chiều tương ứng một một với K mũ n, phép toán tương ứng với phép toán. K mũ n là bản sao của V. Hệ quả thực hành rất quan trọng: muốn làm việc với đa thức hay ma trận, đổi chúng sang vectơ hệ số rồi làm như trong K mũ n." }
        ]},
        { title: "Chứng minh mệnh đề", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh</span>$x=\sum x_ie_i$, $y=\sum y_ie_i$ ⇒ $x+y=\sum(x_i+y_i)e_i$ (V1, V2, V5) và $\alpha x=\sum(\alpha x_i)e_i$ (V6, V7). Do tọa độ duy nhất ⇒ $(x+y)_{\mathcal B}=x_{\mathcal B}+y_{\mathcal B}$, $(\alpha x)_{\mathcal B}=\alpha x_{\mathcal B}$. $\square$</div>`,
            say: "Giáo trình nói mệnh đề dễ dàng suy từ định nghĩa. Cụ thể: viết x và y theo cơ sở rồi cộng lại, nhờ giao hoán, kết hợp và phân phối ta được x cộng y bằng tổng x i cộng y i nhân e i. Đây là một cách viết x cộng y theo cơ sở, mà cách viết là duy nhất, nên tọa độ của x cộng y là x i cộng y i. Tương tự với alpha x." }
        ]},
        { title: "Tóm tắt mục 2.5", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.5</span>Tọa độ = hệ số duy nhất theo cơ sở sắp thứ tự. Sơ đồ $(e_1\cdots e_n\mid x)\to(I_n\mid x_{\mathcal B})$ (các $e_i$ là <b>cột</b>). Tọa độ “tuyến tính”: $V\cong K^n$.</div>`,
            say: "Tóm tắt mục hai chấm năm: tọa độ là bộ hệ số duy nhất khi viết x theo cơ sở sắp thứ tự. Tính bằng sơ đồ Gauss Jordan với các e i viết thành cột. Tọa độ giữ nguyên phép toán, nên mọi không gian n chiều được làm việc như K mũ n." }
        ]},
        { title: "Luyện tập mục 2.5", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 15b — Giáo trình (dạng 9)</span>$e_1=(1,1,1)$, $e_2=(1,1,2)$, $e_3=(1,2,3)$. Chứng minh là cơ sở của $\mathbb R^3$, tìm tọa độ của $x=(6,9,14)$.</div>`,
            say: "Bài luyện tập dạng chín, bài mười lăm b. Chứng minh ba vectơ trên màn hình là cơ sở của R ba và tìm tọa độ của x bằng sáu, chín, mười bốn. Hãy lập ma trận mở rộng và khử.", wait: 75 },
          { html: R`<div data-widget="gauss" data-m="1 1 1 6;1 1 2 9;1 2 3 14" data-sep="3" data-jordan="1"></div><div class="ans-line">Vế trái về được $I_3$ ⇒ cơ sở; $x_{\mathcal B}=(1,2,3)$. Thử: $(1+2+3,\ 1+2+6,\ 1+4+9)=(6,9,14)$ ✔.</div>`,
            say: "Lời giải. Lập ma trận với ba cột e một, e hai, e ba và cột x. Bấm nút để xem Gauss Jordan từng bước: trừ dòng một khỏi dòng hai và dòng ba, đổi chỗ hai dòng dưới để có trụ, rồi khử ngược lên. Vế trái thành ma trận đơn vị, nên ba vectơ là cơ sở, và cột cuối một, hai, ba là tọa độ. Thử lại: một nhân e một cộng hai nhân e hai cộng ba nhân e ba bằng sáu, chín, mười bốn. Đúng." },
          { html: R`<div class="box q"><span class="lbl">Bài 20 (dạng 9)</span>Tọa độ của $p=1+X+X^2$ theo cơ sở $(1,\ X+1,\ X^2+1,\ X^3+1)$.</div><div class="step"><b class="n">B1</b><span>$a+b(X+1)+c(X^2+1)+d(X^3+1)=(a+b+c+d)+bX+cX^2+dX^3$.</span></div><div class="step"><b class="n">B2</b><span>Đồng nhất: $d=0$, $c=1$, $b=1$, $a=-1$.</span></div><div class="ans-line">$p_{\mathcal B}=(-1,1,1,0)$.</div>`,
            say: "Bài thứ hai: tọa độ của p bằng một cộng X cộng X bình theo cơ sở một, X cộng một, X bình cộng một, X ba cộng một. Viết tổ hợp rồi gom theo lũy thừa của X: hệ số tự do là a cộng b cộng c cộng d, hệ số của X là b, của X bình là c, của X ba là d. Đồng nhất với p: d bằng không, c bằng một, b bằng một, và a bằng một trừ hai, bằng trừ một. Tọa độ là trừ một, một, một, không.", wait: 30 }
        ]}
      ]},

      /* ================= 2.6 ================= */
      { sec: "2.6", title: "Hạng của hệ vector", scenes: [
        { title: "Bao nhiêu vector “thật sự cần”?", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Hệ $(1,2),(2,4),(3,6)$ trong $\mathbb R^2$: cả ba cùng phương, sinh ra <b>một đường thẳng</b>. Chỉ cần <b>1</b> vector. Con số 1 là <b>hạng</b> của hệ.</div>`,
            say: "Ví dụ mở đầu. Hệ ba vectơ một, hai; hai, bốn; ba, sáu trong mặt phẳng: cả ba cùng phương, cùng sinh ra một đường thẳng. Thật ra chỉ cần một vectơ là đủ. Số vectơ thật sự cần, tức số chiều của không gian sinh, gọi là hạng của hệ." }
        ]},
        { title: "Gợi nhớ: hạng ma trận", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II mục 2.9</span>Hạng ma trận = số dòng khác 0 của dạng bậc thang (sau thuật toán Gauss); biến đổi sơ cấp không đổi hạng.</div>`,
            say: "Gợi nhớ chương hai: hạng của một ma trận là số dòng khác không sau khi đưa về dạng bậc thang bằng thuật toán Gauss, và các biến đổi sơ cấp không làm đổi hạng. Mục này cho hạng ma trận một ý nghĩa hình học: số chiều của không gian sinh bởi các dòng." }
        ]},
        { title: "2.6 Hạng hệ vector", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">2.6 Định nghĩa</span>$$\operatorname{rank}(a_1,\dots,a_m)=\dim L(a_1,\dots,a_m)=\text{số vector ĐLTT cực đại của hệ.}$$</div><div class="box thm"><span class="lbl">Mệnh đề</span>Đổi chỗ hai vector, nhân một vector với $\alpha\neq0$, cộng vào một vector bội của vector khác: <b>không đổi</b> $L(a_1,\dots,a_m)$ ⇒ không đổi hạng.</div>`,
            say: "Định nghĩa hai chấm sáu: hạng của hệ a một đến a m là số chiều của không gian sinh bởi hệ, cũng là số vectơ độc lập tuyến tính cực đại có thể chọn ra từ hệ. Mệnh đề: ba phép biến đổi sơ cấp trên hệ, gồm đổi chỗ hai vectơ, nhân một vectơ với số khác không, và cộng vào một vectơ bội của vectơ khác, không làm thay đổi không gian sinh, do đó không đổi hạng. Chứng minh giáo trình để làm bài tập, em xem bài l t năm." },
          { html: R`<div class="box"><span class="lbl">Sơ đồ (giáo trình)</span><b>B1:</b> mỗi vector một <b>dòng</b>. <b>B2:</b> thuật toán Gauss ⇒ hạng = số dòng khác 0; các dòng khác 0 là một <b>cơ sở</b> của $L$.</div><div class="box ex"><span class="lbl">Ví dụ tr. 49 (đã tính lại)</span><div data-widget="gauss" data-m="1 0 2 2;1 -1 3 -2;2 -1 5 0"></div></div>`,
            say: "Sơ đồ tính hạng: bước một, lập ma trận mà mỗi dòng là tọa độ một vectơ; bước hai, khử Gauss, hạng bằng số dòng khác không, và các dòng khác không là một cơ sở của không gian sinh. Ví dụ trang bốn mươi chín: a một bằng một, không, hai, hai; a hai bằng một, trừ một, ba, trừ hai; a ba bằng hai, trừ một, năm, không. Bấm để xem: sau bước một, hai dòng dưới đều là không, trừ một, một, trừ bốn; sau bước hai, dòng ba bằng không. Hạng bằng hai." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 49)</span>Giáo trình in ma trận trung gian $(0,1,1,4)$, $(0,1,-1,4)$ và kết luận cơ sở $(1,0,2,2)$, $(0,1,1,4)$. Tính đúng: cả hai dòng là $(0,-1,1,-4)$; cơ sở đúng là $(1,0,2,2)$, $(0,1,-1,4)$ — vector $(0,1,1,4)$ <b>không thuộc</b> $L(a_1,a_2,a_3)$. Hạng 2 vẫn đúng.</div>`,
            say: "Lưu ý quan trọng về giáo trình. Ở trang bốn mươi chín, giáo trình in sai ma trận trung gian và kết luận cơ sở là một, không, hai, hai và không, một, một, bốn. Tính lại cẩn thận, cả hai dòng sau bước một đều là không, trừ một, một, trừ bốn; nhân với trừ một được không, một, trừ một, bốn. Vectơ không, một, một, bốn thậm chí không nằm trong không gian sinh. Kết luận hạng bằng hai vẫn đúng. Ví dụ này trùng với ví dụ ở chương hai, cũng bị in sai cùng chỗ." }
        ]},
        { title: "Tóm tắt mục 2.6", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 2.6</span>Hạng hệ vector = $\dim L$ = hạng ma trận tọa độ. <b>Xếp dòng</b> ⇒ dòng khác 0 là cơ sở của $L$. <b>Xếp cột</b> ⇒ cột có trụ chỉ ra các vector gốc làm cơ sở, cột không trụ cho hệ thức liên hệ.</div>`,
            say: "Tóm tắt mục hai chấm sáu: hạng của hệ vectơ bằng số chiều của không gian sinh và bằng hạng của ma trận tọa độ. Xếp dòng thì các dòng khác không sau khi khử là một cơ sở. Xếp cột thì các cột có trụ chỉ ra những vectơ gốc tạo thành cơ sở, còn các cột không có trụ cho hệ thức liên hệ." }
        ]},
        { title: "Luyện tập mục 2.6", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 17 — Giáo trình (dạng 10)</span>$e_1=(1,0,2,1)$, $e_2=(1,2,1,0)$, $e_3=(3,2,5,2)$, $e_4=(6,6,9,2)$. a) Hạng $\{e_1,e_2\}$, $\{e_1,e_2,e_3\}$, $\{e_2,e_3,e_4\}$. b) Cơ sở, số chiều của $L(e_1,e_2)$, $L(e_1,e_2,e_3)$.</div>`,
            say: "Bài luyện tập dạng mười, bài mười bảy. Bốn vectơ trong K mũ bốn. Câu a: tính hạng ba hệ con. Câu b: tìm cơ sở và số chiều của hai không gian sinh. Đây là bài dài, hãy dành thời gian.", wait: 90 },
          { html: R`<div class="step"><b class="n">a1</b><span>$e_1,e_2$ không tỉ lệ ⇒ hạng 2.</span></div><div class="step"><b class="n">a2</b><span>$D_2-D_1=(0,2,-1,-1)$, $D_3-3D_1=(0,2,-1,-1)$ ⇒ $D_3-D_2=0$ ⇒ hạng 2; $e_3=2e_1+e_2$.</span></div><div class="step"><b class="n">a3</b><span>$e_2,e_3,e_4$: $D_2-3D_1=(0,-4,2,2)$, $D_3-6D_1=(0,-6,3,2)$, $D_3-\frac32D_2=(0,0,0,-1)$ ⇒ hạng 3.</span></div><div class="step"><b class="n">b</b><span>$L(e_1,e_2)$: cơ sở $e_1,e_2$, $\dim2$. $L(e_1,e_2,e_3)=L(e_1,e_2)$ (vì $e_3\in L(e_1,e_2)$): cùng cơ sở, $\dim2$.</span></div>`,
            say: "Lời giải. Câu a, hệ thứ nhất: e một và e hai không tỉ lệ nên hạng hai. Hệ thứ hai: xếp ba dòng, dòng hai trừ dòng một và dòng ba trừ ba lần dòng một đều được không, hai, trừ một, trừ một; trừ tiếp thì dòng ba bằng không, hạng hai. Thực ra e ba bằng hai e một cộng e hai. Hệ thứ ba: dòng hai trừ ba lần dòng một được không, trừ bốn, hai, hai; dòng ba trừ sáu lần dòng một được không, trừ sáu, ba, hai; dòng ba trừ ba phần hai dòng hai được không, không, không, trừ một, khác không. Hạng ba. Câu b: L của e một, e hai có cơ sở e một, e hai, số chiều hai. Vì e ba nằm trong L của e một, e hai nên thêm e ba không làm không gian lớn lên: cùng cơ sở, số chiều hai." },
          { html: R`<div class="box q"><span class="lbl">Bài 10 (dạng 5)</span>$p=2X^2+X+1$, $q=X^2+3X+1$, $r=-2X^2+X+m$ ĐLTT khi nào?</div><div data-widget="linind" data-m="1 1 2;1 3 1;0 1 -2"></div><div class="step"><b class="n">✔</b><span>$\det\begin{pmatrix}1&1&m\\1&3&1\\2&1&-2\end{pmatrix}=-5m-3$ ⇒ ĐLTT ⇔ $m\neq-\frac35$. (Hình trên: $m=0$, hạng 3.)</span></div>`,
            say: "Bài cuối, dạng năm, bài mười. Đổi ba đa thức sang tọa độ theo một, X, X bình: một, một, hai; một, ba, một; m, một, trừ hai. Ba vectơ trong không gian ba chiều độc lập khi và chỉ khi định thức khác không. Định thức bằng trừ năm m trừ ba. Vậy độc lập khi m khác trừ ba phần năm. Công cụ trên màn hình minh họa với m bằng không: hạng bằng ba, độc lập.", wait: 30 }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn mục 2", scenes: [
        { title: "Ôn tập", kind: "recap", steps: [
          { html: R`<table class="grid-t"><tr><th>Câu hỏi</th><th>Quy về</th></tr><tr><td>$b\in L(a_1,\dots,a_n)$?</td><td>$(a_1\cdots a_n\mid b)$ có nghiệm (cột)</td></tr><tr><td>ĐLTT?</td><td>hạng = số vector</td></tr><tr><td>Cơ sở?</td><td>đếm $=\dim$, rồi ĐLTT</td></tr><tr><td>Tọa độ?</td><td>$(e_1\cdots e_n\mid x)\to(I\mid x_{\mathcal B})$</td></tr><tr><td>Hạng, cơ sở của $L$?</td><td>xếp dòng, khử Gauss</td></tr></table>`,
            say: "Tổng ôn mục hai. Câu hỏi b có thuộc không gian sinh không quy về hệ có các vectơ là cột có nghiệm không. Câu hỏi độc lập tuyến tính quy về hạng có bằng số vectơ không. Câu hỏi có phải cơ sở: đếm số vectơ so với số chiều trước, rồi kiểm độc lập. Câu hỏi tọa độ: Gauss Jordan trên ma trận các cột e i và x. Câu hỏi hạng và cơ sở của không gian sinh: xếp dòng rồi khử Gauss." },
          { html: R`<div class="callout">🧭 Video tiếp theo: ghép các không gian — <b>tổng, tổng trực tiếp, phần bù, tích, thương</b> và công thức số chiều.</div><div class="chips"><span class="chip c1">Dạng 4, 5, 6</span><span class="chip c2">Dạng 8, 9, 10</span><span class="chip c3">Dạng 11, 12</span></div>`,
            say: "Hôm nay em đã luyện các dạng bốn, năm, sáu về độc lập tuyến tính; dạng tám, chín, mười về cơ sở, tọa độ và hạng; và dạng mười hai về đa thức triệt tiêu ma trận. Hãy làm các bài tập bảy đến hai mươi hai trước khi xem video cuối về tổng, tích và thương. Hẹn gặp lại em." }
        ]}
      ]}
    ]
  });
})();
