/* =========================================================
   CHƯƠNG 5 — VIDEO BÀI GIẢNG 2: TÍNH CHẤT CỦA ĐỊNH THỨC (mục 2.1 – 2.3)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[5];
  C.videos.push({
    id: "bg2", title: "2. Tính chất của định thức — chuyển vị, đa tuyến tính, định thức của tích", icon: "⚖️",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Từ định nghĩa đến tính chất", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Mục 2. Tính chất của định thức</h3><div class="chips"><span class="chip c1">2.1 $\det{}^tA=\det A$</span><span class="chip c2">2.2 (D1)–(D4) và hệ quả</span><span class="chip c3">2.3 $\det AB=\det A\det B$</span></div><div class="callout">🎯 Mục tiêu: biết <b>mỗi phép biến đổi</b> làm định thức thay đổi thế nào — để tính nhanh ở mục 3.</div>`,
            say: "Chào em, chào mừng em quay lại với chương năm. Ở video trước, em đã biết định thức là tổng của n giai thừa hạng tử có dấu. Định nghĩa đó chính xác nhưng rất chậm. Video hôm nay là mục hai: các tính chất của định thức. Ba mục nhỏ: hai chấm một, định thức của ma trận chuyển vị; hai chấm hai, tính đa tuyến tính và thay phiên cùng các hệ quả; hai chấm ba, định thức của tích. Mục tiêu là hiểu mỗi phép biến đổi trên ma trận làm định thức thay đổi thế nào." },
          { html: R`<div class="box ex"><span class="lbl">Thử thách</span>Không khai triển, hãy cho biết vì sao $\begin{vmatrix}1&2&3\\4&5&6\\7&8&9\end{vmatrix}=0$ và $\begin{vmatrix}1&2\\3&4\end{vmatrix}$, $\begin{vmatrix}3&4\\1&2\end{vmatrix}$ là hai số đối nhau.</div>`,
            say: "Một thử thách để em suy nghĩ trong suốt video: không cần tính sáu hạng tử, làm sao biết định thức một hai ba, bốn năm sáu, bảy tám chín bằng không? Và vì sao định thức một hai, ba bốn và định thức ba bốn, một hai là hai số đối nhau? Đến cuối video em sẽ trả lời được ngay trong vài giây." }
        ]}
      ]},

      /* ================= 2.1 CHUYỂN VỊ ================= */
      { sec: "2.1", title: "Định thức của ma trận chuyển vị", scenes: [
        { title: "Dòng hay cột?", kind: "hook", steps: [
          { html: R`<h3>Xếp vector theo dòng hay theo cột?</h3><div class="two"><div class="box ex">$\begin{vmatrix}1&2\\3&4\end{vmatrix}=4-6=-2$</div><div class="box ex">$\begin{vmatrix}1&3\\2&4\end{vmatrix}=4-6=-2$</div></div><div class="two"><div class="box ex">$\begin{vmatrix}1&0&3\\2&4&5\\0&0&6\end{vmatrix}=24$</div><div class="box ex">$\begin{vmatrix}1&2&0\\0&4&0\\3&5&6\end{vmatrix}=24$</div></div>`,
            say: "Ở chương một, khi tính tích hỗn tạp, có bạn xếp ba vectơ thành ba dòng, có bạn xếp thành ba cột, mà kết quả vẫn như nhau. Hãy kiểm chứng: định thức một hai, ba bốn bằng trừ hai; đổi dòng thành cột được một ba, hai bốn, vẫn bằng trừ hai. Với cấp ba ở cuối video trước: xếp cột được hai mươi bốn, xếp dòng cũng được hai mươi bốn. Đây không phải trùng hợp." }
        ]},
        { title: "Gợi nhớ: chuyển vị, hoán vị ngược", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II</span>Chuyển vị: $({}^tA)_{ij}=a_{ji}$ — dòng thành cột.</div><div class="box"><span class="lbl">🔁 Mục 1.3</span>$\sigma\mapsto\sigma^{-1}$ là song ánh của $\mathcal S_n$ và $\epsilon(\sigma^{-1})=\epsilon(\sigma)$.</div>`,
            say: "Gợi nhớ hai điều. Từ chương hai: ma trận chuyển vị của A có phần tử dòng i cột j bằng a j i, tức là dòng biến thành cột. Từ mục một chấm ba: ánh xạ biến mỗi hoán vị thành hoán vị ngược của nó là một song ánh của S n, và hoán vị ngược có cùng ký số với hoán vị ban đầu." }
        ]},
        { title: "Mệnh đề 2.1", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">2.1 Mệnh đề</span>$$\det{}^tA=\det A.$$</div><div class="callout">⇒ Mọi tính chất phát biểu cho <b>cột</b> đều đúng cho <b>dòng</b>, và ngược lại. Định thức tam giác <b>dưới</b> cũng bằng tích đường chéo.</div>`,
            say: "Mệnh đề hai chấm một: định thức của ma trận chuyển vị bằng định thức của chính ma trận đó. Hệ quả rất quan trọng: mọi tính chất nào đúng cho các cột cũng đúng cho các dòng. Chẳng hạn, ma trận tam giác dưới là chuyển vị của một ma trận tam giác trên, nên định thức của nó cũng bằng tích các phần tử trên đường chéo." }
        ]},
        { title: "Chứng minh 2.1", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh</span>Phần tử $(i,j)$ của $\,{}^tA$ là $a_{ji}$ nên $$\det{}^tA=\sum_\sigma\epsilon(\sigma)a_{1\sigma(1)}a_{2\sigma(2)}\cdots a_{n\sigma(n)}.$$ Sắp lại các thừa số theo chỉ số cột: thừa số $a_{i\sigma(i)}$ ở cột $j=\sigma(i)$, tức $i=\sigma^{-1}(j)$ ⇒ tích $=a_{\sigma^{-1}(1)1}\cdots a_{\sigma^{-1}(n)n}$.</div>`,
            say: "Chứng minh. Phần tử dòng i cột j của ma trận chuyển vị là a j i, nên theo định nghĩa, định thức của chuyển vị bằng tổng theo sigma của ký số sigma nhân a một sigma một, a hai sigma hai, đến a n sigma n. Bây giờ ta sắp xếp lại các thừa số trong mỗi tích theo chỉ số cột. Thừa số a i sigma i nằm ở cột j bằng sigma i, tức là ở dòng i bằng sigma ngược của j. Vậy tích đó chính là a sigma ngược một một, nhân đến a sigma ngược n n." },
          { html: R`<div class="box pf"><span class="lbl">Tiếp</span>Đặt $\tau=\sigma^{-1}$: khi $\sigma$ chạy khắp $\mathcal S_n$ thì $\tau$ cũng chạy khắp $\mathcal S_n$ (song ánh), và $\epsilon(\sigma)=\epsilon(\tau)$: $$\det{}^tA=\sum_\tau\epsilon(\tau)a_{\tau(1)1}\cdots a_{\tau(n)n}=\det A.\ \square$$</div>`,
            say: "Đặt tau bằng sigma ngược. Khi sigma chạy khắp S n thì tau cũng chạy khắp S n, vì phép lấy ngược là song ánh, và ký số của tau bằng ký số của sigma. Thay vào, tổng trở thành tổng theo tau của ký số tau nhân a tau một một đến a tau n n, đúng là định nghĩa của định thức A. Chứng minh xong." }
        ]},
        { title: "Tóm tắt 2.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>$\det{}^tA=\det A$ ⇒ dòng và cột <b>bình đẳng</b>: tính chất nào đúng với cột thì đúng với dòng.</div>`,
            say: "Tóm tắt mục hai chấm một: định thức không thay đổi khi chuyển vị. Do đó, trong định thức, dòng và cột có vai trò hoàn toàn bình đẳng." }
        ]},
        { title: "Luyện tập", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 2</span>Tính nhanh $\begin{vmatrix}2&0&0\\5&-1&0\\7&3&4\end{vmatrix}$ và cho biết $\det{}^tA$ với $A$ là ma trận đó.</div>`,
            say: "Luyện tập. Tính nhanh định thức hai, không, không; năm, trừ một, không; bảy, ba, bốn. Và cho biết định thức của ma trận chuyển vị. Em dừng lại nhé.", wait: 30 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận tam giác <b>dưới</b> = chuyển vị của tam giác trên ⇒ $\det$ = tích đường chéo $=2\cdot(-1)\cdot4=-8$.</span></div><div class="step"><b class="n">2</b><span>$\det{}^tA=\det A=-8$.</span></div>`,
            say: "Lời giải. Đây là ma trận tam giác dưới, mọi phần tử phía trên đường chéo bằng không. Chuyển vị của nó là tam giác trên với cùng đường chéo. Theo mệnh đề hai chấm một, định thức bằng tích đường chéo: hai nhân trừ một nhân bốn bằng trừ tám. Và định thức của chuyển vị cũng bằng trừ tám." }
        ]}
      ]},

      /* ================= 2.2 ĐA TUYẾN TÍNH, THAY PHIÊN ================= */
      { sec: "2.2", title: "Tính đa tuyến tính, thay phiên — các hệ quả", scenes: [
        { title: "Diện tích hình bình hành", kind: "hook", steps: [
          { html: R`<h3>Định thức cấp 2 = diện tích có hướng</h3><div data-widget="detarea" data-a="3 1" data-b="1 2"></div>`,
            say: "Ví dụ mở đầu bằng hình học. Hai vectơ a một bằng ba, một và a hai bằng một, hai tạo thành một hình bình hành. Định thức hai cột này bằng ba nhân hai trừ một nhân một bằng năm, đúng bằng diện tích hình bình hành. Giờ hãy tưởng tượng ba thao tác: kéo dài một cạnh gấp đôi thì diện tích gấp đôi; kéo xiên hình bình hành bằng cách cộng thêm vào cạnh này một bội của cạnh kia thì diện tích không đổi, vì đáy và chiều cao giữ nguyên; còn đổi thứ tự hai cạnh thì hướng bị đảo, dấu đổi." },
          { html: R`<div class="two"><div class="box ex"><span class="lbl">Kéo xiên</span>$\det(a_1,\ a_2+2a_1)=\begin{vmatrix}3&7\\1&4\end{vmatrix}=12-7=5$ — không đổi</div><div class="box ex"><span class="lbl">Gấp đôi</span>$\det(2a_1,a_2)=\begin{vmatrix}6&1\\2&2\end{vmatrix}=10$ — gấp đôi</div></div>`,
            say: "Kiểm tra bằng số. Thay a hai bởi a hai cộng hai a một, tức là một, hai cộng sáu, hai, bằng bảy, bốn. Định thức ba bảy, một bốn bằng mười hai trừ bảy bằng năm, không đổi. Còn nhân a một với hai: định thức sáu một, hai hai bằng mười hai trừ hai bằng mười, gấp đôi. Ba quan sát hình học này chính là nội dung của định lý hai chấm hai." }
        ]},
        { title: "Gợi nhớ: tuyến tính", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương IV</span>$f$ tuyến tính: $f(x+y)=f(x)+f(y)$, $f(\alpha x)=\alpha f(x)$.</div><div class="box"><span class="lbl">🔁 Chương II</span>Biến đổi sơ cấp: (1) đổi chỗ hai dòng; (2) nhân một dòng với $\alpha\neq0$; (3) cộng vào một dòng bội của dòng khác.</div>`,
            say: "Gợi nhớ chương bốn: một ánh xạ tuyến tính biến tổng thành tổng và biến bội thành bội. Gợi nhớ chương hai: có ba phép biến đổi sơ cấp trên dòng: đổi chỗ hai dòng, nhân một dòng với một số khác không, và cộng vào một dòng một bội của dòng khác. Định lý hôm nay nói rằng định thức tuyến tính theo từng cột, và cho biết mỗi phép biến đổi sơ cấp tác động lên định thức thế nào." }
        ]},
        { title: "Định lý 2.2", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">2.2 Định lý</span>$\det$ là hàm của $n$ cột, thỏa:<br>(D1) $\det(\dots,a_j+b_j,\dots)=\det(\dots,a_j,\dots)+\det(\dots,b_j,\dots)$<br>(D2) $\det(\dots,\alpha a_j,\dots)=\alpha\det(\dots,a_j,\dots)$<br>(D3) $\det(\dots,a_j,\dots,a_k,\dots)=-\det(\dots,a_k,\dots,a_j,\dots)$<br>(D4) $\det(e_1,\dots,e_n)=1$</div>`,
            say: "Định lý hai chấm hai. Xem định thức là hàm của n cột. Một: nếu cột j là tổng hai vectơ thì định thức tách thành tổng hai định thức. Hai: nếu cột j nhân với alpha thì định thức nhân với alpha. Hai tính chất này gọi chung là tuyến tính theo từng cột, hay đa tuyến tính. Ba: đổi chỗ hai cột thì định thức đổi dấu, gọi là tính thay phiên hay phản đối xứng. Bốn: định thức của cơ sở chính tắc bằng một. Nhờ mệnh đề hai chấm một, cả bốn tính chất cũng đúng với dòng." },
          { html: R`<div class="box thm"><span class="lbl">Hệ quả 1, 2</span>$\det(a_{\sigma(1)},\dots,a_{\sigma(n)})=\epsilon(\sigma)\det(a_1,\dots,a_n)$.<br>Hai cột (dòng) <b>tỉ lệ</b>, hoặc một cột (dòng) <b>bằng 0</b> ⇒ $\det=0$.</div><div class="box thm"><span class="lbl">Hệ quả 3</span>(1) đổi chỗ 2 dòng/cột: $-\det$; (2) nhân 1 dòng/cột với $\alpha$: $\alpha\det$; (3) cộng bội dòng/cột khác: <b>không đổi</b>.</div>`,
            say: "Ba hệ quả. Hệ quả một: hoán vị các cột theo sigma thì định thức nhân với ký số sigma. Hệ quả hai: nếu hai cột tỉ lệ, hoặc có một cột bằng không, thì định thức bằng không. Vì sao? Hai cột bằng nhau thì đổi chỗ chúng ma trận không đổi, nhưng định thức phải đổi dấu, nên định thức bằng chính số đối của nó, tức bằng không. Hệ quả ba, quan trọng nhất: đổi chỗ hai dòng thì định thức đổi dấu; nhân một dòng với alpha thì định thức nhân alpha; cộng vào một dòng bội của dòng khác thì định thức không đổi, vì phần thêm vào là một định thức có hai dòng tỉ lệ, bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Định thức Vandermonde</span>$$\begin{vmatrix}1&x&x^2\\1&y&y^2\\1&z&z^2\end{vmatrix}\xrightarrow[C_2-xC_1]{C_3-xC_2}\begin{vmatrix}1&0&0\\1&y-x&(y-x)y\\1&z-x&(z-x)z\end{vmatrix}=(y-x)(z-x)\begin{vmatrix}1&0&0\\0&1&y\\0&1&z\end{vmatrix}=(y-x)(z-x)(z-y).$$</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 68)</span>Dòng cuối in $(y-x)(z-x)(y-z)$; đúng là $(z-y)$ — khớp $V=\prod_{i\lt j}(x_j-x_i)$.</div>`,
            say: "Ví dụ đẹp nhất của mục này là định thức Vandermonde. Trừ cột ba cho x lần cột hai, rồi trừ cột hai cho x lần cột một, hai phép này không đổi định thức. Dòng một trở thành một, không, không. Đưa nhân tử y trừ x ở dòng hai và z trừ x ở dòng ba ra ngoài theo tính chất hai, còn lại định thức một, không, không; không, một, y; không, một, z, bằng z trừ y. Kết quả là y trừ x, nhân z trừ x, nhân z trừ y. Lưu ý giáo trình in thừa số cuối là y trừ z, đó là lỗi in. Tổng quát, định thức Vandermonde bằng tích tất cả các hiệu x j trừ x i với i nhỏ hơn j, khác không khi và chỉ khi các x i đôi một khác nhau." }
        ]},
        { title: "Chứng minh (D3)", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh (D3)</span>(D1), (D2), (D4) suy trực tiếp từ định nghĩa (mỗi hạng tử chứa đúng một thừa số của cột $j$). Với (D3): gọi $\tau$ là chuyển vị $j\leftrightarrow k$. Ánh xạ $\sigma\mapsto\sigma'=\sigma\circ\tau$ là song ánh của $\mathcal S_n$ và $\epsilon(\sigma')=-\epsilon(\sigma)$ (mục 1.3).</div>`,
            say: "Chứng minh. Tính chất một, hai và bốn suy ngay từ định nghĩa, vì mỗi hạng tử chứa đúng một thừa số lấy từ cột j, nên nó tuyến tính theo cột j; còn ma trận đơn vị chỉ có một hạng tử khác không bằng một. Để chứng minh tính chất ba, gọi tau là chuyển vị đổi chỗ j và k. Ánh xạ biến sigma thành sigma phẩy bằng sigma hợp tau là một song ánh của S n, và ký số của sigma phẩy bằng trừ ký số của sigma, vì tau là chuyển vị." },
          { html: R`<div class="box pf"><span class="lbl">Tiếp</span>Định thức khi đổi chỗ cột $j,k$: thừa số ở cột $j$ lấy từ dòng $\sigma(k)=\sigma'(j)$, ở cột $k$ từ dòng $\sigma(j)=\sigma'(k)$; các cột khác $\sigma(i)=\sigma'(i)$. Tổng trở thành $\sum_{\sigma'}-\epsilon(\sigma')a_{\sigma'(1)1}\cdots a_{\sigma'(n)n}=-\det(a_1,\dots,a_n)$. $\square$</div>`,
            say: "Khi đổi chỗ cột j và cột k, trong mỗi hạng tử, thừa số thuộc cột j bây giờ lấy từ dòng sigma k, mà sigma k chính là sigma phẩy j; thừa số thuộc cột k lấy từ dòng sigma j bằng sigma phẩy k; các cột còn lại không đổi. Vậy mỗi hạng tử trở thành trừ ký số sigma phẩy nhân tích a sigma phẩy i i. Cộng theo mọi sigma phẩy ta được trừ định thức ban đầu. Đó là tính chất ba." }
        ]},
        { title: "Tóm tắt 2.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><table class="mini"><tr><th>Biến đổi</th><th>Định thức</th></tr><tr><td>Đổi chỗ 2 dòng (cột)</td><td>đổi dấu</td></tr><tr><td>Nhân 1 dòng với $\alpha$</td><td>nhân $\alpha$</td></tr><tr><td>Cộng bội dòng khác</td><td>không đổi</td></tr><tr><td>2 dòng tỉ lệ / 1 dòng bằng 0</td><td>$=0$</td></tr></table>Bẫy: $\det(\alpha A)=\alpha^n\det A$, $\det(A+B)\neq\det A+\det B$.</div>`,
            say: "Tóm tắt mục hai chấm hai bằng một bảng nhỏ. Đổi chỗ hai dòng hay hai cột: định thức đổi dấu. Nhân một dòng với alpha: định thức nhân alpha. Cộng vào một dòng bội của dòng khác: định thức không đổi. Có hai dòng tỉ lệ hoặc một dòng bằng không: định thức bằng không. Và hai cái bẫy: nhân cả ma trận cấp n với alpha thì định thức nhân alpha mũ n; định thức của tổng nói chung không bằng tổng các định thức." }
        ]},
        { title: "Luyện tập dạng 3 — Bài 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 2</span>$A=(a_1\ a_2\ a_3\ a_4)$, $\det A=3$. Tính $\det B$:<br>a) $B=(2a_1\ a_2\ a_4\ a_3)$ &nbsp; b) $B=(a_1+2a_2\ a_2\ a_3\ a_4)$ &nbsp; c) $B=(2a_1-a_2\ \ 2a_2-a_3\ \ a_3\ \ a_4)$</div>`,
            say: "Luyện tập dạng ba, bài hai trong giáo trình. Ma trận A có bốn cột a một đến a bốn, định thức bằng ba. Tính định thức của B trong ba trường hợp: a, B gồm hai a một, a hai, a bốn, a ba. b, B gồm a một cộng hai a hai, a hai, a ba, a bốn. c, B gồm hai a một trừ a hai, hai a hai trừ a ba, a ba, a bốn. Em hãy dừng video và làm cả ba câu.", wait: 75 },
          { html: R`<div class="step"><b class="n">a)</b><span>Đổi chỗ cột 3, 4 ⇒ đổi dấu; nhân cột 1 với 2 ⇒ nhân 2: $\det B=2\cdot(-1)\cdot3=-6$.</span></div><div class="step"><b class="n">b)</b><span>(D1)(D2): $\det(a_1,a_2,a_3,a_4)+2\det(a_2,a_2,a_3,a_4)=3+2\cdot0=3$.</span></div>`,
            say: "Lời giải câu a. So với A, cột ba và cột bốn đã đổi chỗ cho nhau, định thức đổi dấu thành trừ ba. Cột một nhân với hai, định thức nhân hai. Kết quả trừ sáu. Câu b. Dùng tính tuyến tính theo cột một: tách thành định thức của a một, a hai, a ba, a bốn bằng ba, cộng hai lần định thức của a hai, a hai, a ba, a bốn. Định thức sau có hai cột bằng nhau nên bằng không. Kết quả ba, đúng như quy tắc cộng bội cột khác thì không đổi." },
          { html: R`<div class="step"><b class="n">c1</b><span>$C_2\to C_2+C_3$: $2a_2-a_3+a_3=2a_2$ (không đổi).</span></div><div class="step"><b class="n">c2</b><span>$C_1\to C_1+\frac12C_2$: $2a_1-a_2+a_2=2a_1$ (không đổi).</span></div><div class="step"><b class="n">c3</b><span>$\det(2a_1,2a_2,a_3,a_4)=2\cdot2\cdot3=12$.</span></div>`,
            say: "Câu c cần khéo hơn. Bước một: cộng cột ba vào cột hai, cột hai trở thành hai a hai trừ a ba cộng a ba, bằng hai a hai; định thức không đổi. Bước hai: cộng một phần hai cột hai mới vào cột một: hai a một trừ a hai cộng a hai bằng hai a một; định thức vẫn không đổi. Bước ba: đưa hai thừa số hai ra ngoài, được bốn nhân ba bằng mười hai." }
        ]},
        { title: "Luyện tập dạng 5 — Bài 6", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 6</span>Chứng minh với mọi $a$: $\begin{vmatrix}a+1&a+4&a+7\\a+2&a+5&a+8\\a+3&a+6&a+9\end{vmatrix}=0$ và $\begin{vmatrix}a&a^4&a^7\\a^2&a^5&a^8\\a^3&a^6&a^9\end{vmatrix}=0$.</div>`,
            say: "Luyện tập dạng năm, bài sáu. Chứng minh hai định thức sau bằng không với mọi a. Gợi ý: tìm quan hệ giữa các cột. Em dừng lại thử nhé.", wait: 50 },
          { html: R`<div class="step"><b class="n">1</b><span>$C_2-C_1=(3,3,3)=C_3-C_2$. Thay $C_3\to C_3-C_2$, $C_2\to C_2-C_1$ (không đổi $\det$) ⇒ hai cột cuối bằng nhau ⇒ $\det=0$.</span></div><div class="step"><b class="n">2</b><span>$C_2=(a^4,a^5,a^6)=a^3\cdot(a,a^2,a^3)=a^3C_1$ ⇒ hai cột tỉ lệ ⇒ $\det=0$.</span></div><div class="callout">Trả lời thử thách mở đầu: $\begin{vmatrix}1&2&3\\4&5&6\\7&8&9\end{vmatrix}$ có $D_3-D_2=D_2-D_1$ ⇒ $0$; hai định thức $2\times2$ kia đổi chỗ hai dòng ⇒ đối nhau.</div>`,
            say: "Lời giải. Định thức thứ nhất: cột hai trừ cột một bằng ba, ba, ba, và cột ba trừ cột hai cũng bằng ba, ba, ba. Thay cột ba bởi cột ba trừ cột hai, cột hai bởi cột hai trừ cột một, định thức không đổi, và hai cột cuối giống hệt nhau, nên định thức bằng không. Định thức thứ hai: cột hai bằng a mũ ba nhân cột một, hai cột tỉ lệ nên bằng không. Đến đây em trả lời được thử thách đầu video: ma trận một đến chín có các dòng lập cấp số cộng nên định thức bằng không; còn hai định thức cấp hai kia chỉ đổi chỗ hai dòng, nên là hai số đối nhau." }
        ]}
        ,{ title: "Luyện tập dạng 8 — Vandermonde", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 8</span>a) Tính $\begin{vmatrix}1&1&1&1\\1&2&4&8\\1&3&9&27\\1&4&16&64\end{vmatrix}$. b) Với $x$ nào thì $\begin{vmatrix}1&x&x^2\\1&1&1\\1&3&9\end{vmatrix}=0$?</div>`,
            say: "Luyện tập dạng tám về định thức Vandermonde. Câu a: tính định thức cấp bốn có các dòng là một, t, t bình, t lập phương với t bằng một, hai, ba, bốn. Câu b: với giá trị nào của x thì định thức một, x, x bình; một, một, một; một, ba, chín bằng không? Em dừng lại làm thử.", wait: 50 },
          { html: R`<div class="step"><b class="n">a)</b><span>$V(1,2,3,4)=(2-1)(3-1)(4-1)(3-2)(4-2)(4-3)=1\cdot2\cdot3\cdot1\cdot2\cdot1=12$.</span></div><div class="step"><b class="n">b)</b><span>$V(x,1,3)=(1-x)(3-x)(3-1)=2(x-1)(x-3)=0\iff x=1$ hoặc $x=3$ — đúng lúc hai dòng trùng nhau.</span></div>`,
            say: "Lời giải câu a: đây là Vandermonde của một, hai, ba, bốn. Lấy tích mọi hiệu số sau trừ số trước: hai trừ một, ba trừ một, bốn trừ một, ba trừ hai, bốn trừ hai, bốn trừ ba, tức một nhân hai nhân ba nhân một nhân hai nhân một bằng mười hai. Câu b: định thức là Vandermonde của x, một, ba, bằng một trừ x, nhân ba trừ x, nhân ba trừ một, tức hai nhân x trừ một nhân x trừ ba. Nó bằng không khi x bằng một hoặc x bằng ba, đúng là lúc dòng một trùng với dòng hai hoặc dòng ba. Đây cũng là câu trả lời cho ma trận thứ tư của bài mười bốn." }
        ]}
      ]},

      /* ================= 2.3 ĐỊNH THỨC CỦA TÍCH ================= */
      { sec: "2.3", title: "Định thức của tích, của ma trận ngược", scenes: [
        { title: "Phóng to hai lần liên tiếp", kind: "hook", steps: [
          { html: R`<h3>Hai phép biến đổi liên tiếp</h3><div class="box ex">$A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ nhân diện tích với $6$; $B=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ (trượt) giữ nguyên diện tích. Làm $B$ rồi $A$: $AB=\begin{pmatrix}2&2\\0&3\end{pmatrix}$, $\det AB=6=6\cdot1$.</div>`,
            say: "Ví dụ mở đầu. Ma trận A bằng hai, không, không, ba kéo dãn trục hoành gấp hai, trục tung gấp ba, nên diện tích nhân sáu; định thức của A bằng sáu. Ma trận B bằng một, một, không, một là phép trượt, diện tích không đổi, định thức bằng một. Làm B trước rồi A sau ứng với ma trận tích A B bằng hai, hai, không, ba, có định thức bằng sáu, đúng bằng sáu nhân một. Trực giác: phóng to hai lần liên tiếp thì hệ số phóng to nhân với nhau." }
        ]},
        { title: "Gợi nhớ: tích ma trận, hợp ánh xạ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II, IV</span>Cột $j$ của $AB$: $c_j=Ab_j=\sum_kb_{kj}a_k$ (tổ hợp các cột của $A$ với hệ số ở cột $j$ của $B$). $L_{AB}=L_A\circ L_B$. $(AB)^{-1}=B^{-1}A^{-1}$.</div>`,
            say: "Gợi nhớ: cột thứ j của tích A B bằng A nhân cột j của B, tức là tổ hợp tuyến tính của các cột của A với các hệ số b một j đến b n j. Ở chương bốn, tích ma trận ứng với hợp ánh xạ. Và nghịch đảo của tích bằng tích các nghịch đảo theo thứ tự ngược lại." }
        ]},
        { title: "Mệnh đề 2.3", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">2.3 Mệnh đề</span>(i) $\det(AB)=\det A\cdot\det B$. &nbsp; (ii) $A$ khả nghịch ⇒ $\det(A^{-1})=(\det A)^{-1}$.</div><div class="box"><span class="lbl">Hệ quả hay dùng</span>$\det(\lambda A)=\lambda^n\det A$, $\det A^k=(\det A)^k$, $\det(P^{-1}AP)=\det A$.</div>`,
            say: "Mệnh đề hai chấm ba. Một: định thức của tích bằng tích các định thức. Hai: nếu A khả nghịch thì định thức của A nghịch đảo bằng một chia định thức A. Các hệ quả hay dùng: định thức của lambda A bằng lambda mũ n nhân định thức A; định thức của A mũ k bằng định thức A mũ k; và định thức của P nghịch đảo A P bằng định thức A, nghĩa là định thức không phụ thuộc vào việc chọn cơ sở." }
        ]},
        { title: "Chứng minh 2.3", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh (i)</span>$c_j=\sum_kb_{kj}a_k$. Đa tuyến tính: $$\det AB=\sum_{k_1,\dots,k_n}b_{k_11}\cdots b_{k_nn}\det(a_{k_1},\dots,a_{k_n}).$$ Bộ $(k_1,\dots,k_n)$ có hai chỉ số trùng ⇒ $\det=0$ (Hệ quả 2). Còn lại $k_i=\sigma(i)$: $\det(a_{\sigma(1)},\dots)=\epsilon(\sigma)\det A$ ⇒ $\det AB=\det A\sum_\sigma\epsilon(\sigma)b_{\sigma(1)1}\cdots b_{\sigma(n)n}=\det A\det B$.</div>`,
            say: "Chứng minh ý một. Cột j của tích bằng tổng theo k của b k j nhân a k. Dùng tính đa tuyến tính cho từng cột, định thức của A B tách thành tổng theo mọi bộ chỉ số k một đến k n của tích các hệ số b nhân định thức của các cột a k một đến a k n. Nếu bộ chỉ số có hai số trùng nhau, định thức có hai cột bằng nhau, bằng không. Các bộ còn lại là các hoán vị sigma, và định thức của các cột đã hoán vị bằng ký số sigma nhân định thức A. Đưa định thức A ra ngoài, phần còn lại đúng là định nghĩa của định thức B." },
          { html: R`<div class="box pf"><span class="lbl">(ii)</span>$\det A^{-1}\cdot\det A=\det(A^{-1}A)=\det I_n=1$ ⇒ $\det A^{-1}=\frac1{\det A}$. $\square$</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 69)</span>In $c_j=\sum_kb_{jk}a_k$; đúng là $b_{kj}$ (theo $c_{ij}=\sum_ka_{ik}b_{kj}$). Với cách in, giáo trình ra $\det{}^tB\det A$ — vẫn bằng $\det B\det A$.</div>`,
            say: "Ý hai: định thức A nghịch đảo nhân định thức A bằng định thức của tích A nghịch đảo A, tức ma trận đơn vị, bằng một. Suy ra định thức A nghịch đảo bằng một chia định thức A. Lưu ý giáo trình trang sáu mươi chín in hệ số là b j k, đúng phải là b k j. Vì in như vậy nên giáo trình thu được định thức chuyển vị của B nhân định thức A; may mắn là nhờ mệnh đề hai chấm một, kết quả cuối vẫn đúng." }
        ]},
        { title: "Tóm tắt 2.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>$\det$ biến <b>tích thành tích</b>, <b>nghịch đảo thành nghịch đảo</b>. Nhân ma trận cấp $n$ với $\lambda$: nhân $\lambda^n$. Khả nghịch ⇒ $\det\neq0$.</div>`,
            say: "Tóm tắt mục hai chấm ba: định thức biến tích thành tích, biến nghịch đảo thành nghịch đảo. Nhân ma trận cấp n với lambda thì định thức nhân lambda mũ n. Và nếu A khả nghịch thì định thức của nó khác không; mục bốn sẽ chứng minh điều ngược lại." }
        ]},
        { title: "Luyện tập dạng 4 — Bài 3, 4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 3</span>$A,B\in Mat_K(4)$, $\det A=2$, $\det B=3$. Tính $\det3A$, $\det AB^2A^{-1}$, $\det(2(AB)^{-1})$.</div>`,
            say: "Luyện tập dạng bốn, bài ba. A và B là ma trận vuông cấp bốn, định thức A bằng hai, định thức B bằng ba. Tính định thức của ba A, của A B bình A nghịch đảo, và của hai nhân nghịch đảo của A B. Em dừng lại làm nhé.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\det3A=3^4\cdot2=162$ (cấp 4 nên mũ 4).</span></div><div class="step"><b class="n">2</b><span>$\det AB^2A^{-1}=2\cdot3^2\cdot\frac12=9$.</span></div><div class="step"><b class="n">3</b><span>$\det(2(AB)^{-1})=2^4\cdot\frac1{2\cdot3}=\frac{16}6=\frac83$.</span></div>`,
            say: "Lời giải. Một: ba A là ma trận cấp bốn nhân với ba, định thức nhân ba mũ bốn bằng tám mươi mốt, kết quả một trăm sáu mươi hai. Hai: định thức của tích bằng tích: hai nhân ba bình phương nhân một phần hai bằng chín. Ba: định thức của A B bằng sáu, của nghịch đảo bằng một phần sáu, nhân thêm hai mũ bốn bằng mười sáu, kết quả mười sáu phần sáu bằng tám phần ba." },
          { html: R`<div class="box q"><span class="lbl">Bài 4</span>Đúng hay sai: a) $\det(A+B)=\det A+\det B$; b) $AB=AC$, $\det A\neq0$ ⇒ $B=C$; c) $A^k=O$ ⇒ $\det A=0$; d) $AB=I$ ⇒ $BA=I$.</div>`,
            say: "Bài bốn: bốn phát biểu đúng hay sai. a, định thức của tổng bằng tổng định thức. b, A B bằng A C và định thức A khác không thì B bằng C. c, nếu A mũ k bằng ma trận không thì định thức A bằng không. d, nếu A B bằng I thì B A bằng I. Em dừng lại suy nghĩ.", wait: 60 },
          { html: R`<div class="step"><b class="n">a)</b><span><b>Sai</b>: $A=B=I_2$, $\det2I_2=4\neq2$.</span></div><div class="step"><b class="n">b)</b><span><b>Đúng</b>: $\det A\neq0$ ⇒ $A$ khả nghịch, nhân trái $A^{-1}$.</span></div><div class="step"><b class="n">c)</b><span><b>Đúng</b>: $(\det A)^k=\det O=0$.</span></div><div class="step"><b class="n">d)</b><span><b>Đúng</b>: $\det A\det B=1$ ⇒ $A$ khả nghịch ⇒ $B=A^{-1}$ ⇒ $BA=I$.</span></div>`,
            say: "Lời giải. a sai, phản ví dụ A bằng B bằng ma trận đơn vị cấp hai: định thức của hai I bằng bốn, trong khi tổng hai định thức bằng hai. b đúng: định thức khác không nên A khả nghịch, nhân trái hai vế với A nghịch đảo được B bằng C. c đúng: định thức A mũ k bằng định thức của ma trận không, bằng không, nên định thức A bằng không. d đúng: định thức A nhân định thức B bằng một nên định thức A khác không, A khả nghịch, B chính là A nghịch đảo, do đó B A bằng I." }
        ]},
        { title: "Luyện tập dạng 4 — Bài 5", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 5</span>Chứng minh: a) $\det(\lambda A)=\lambda^n\det A$; b) $\det({}^tA-\lambda I)=\det(A-\lambda I)$; c) $\det(A-\lambda I)=\det(P^{-1}AP-\lambda I)$.</div><div class="box warn"><span class="lbl">Lưu ý về đề bài</span>File bài tập in câu a là “$\lambda n\det A$” — thiếu dấu mũ; đúng là $\lambda^n$.</div>`,
            say: "Luyện tập bài năm: chứng minh ba công thức. Lưu ý file bài tập in câu a là lambda n nhân định thức A, thiếu dấu mũ; công thức đúng là lambda mũ n. Em thử chứng minh trước nhé.", wait: 50 },
          { html: R`<div class="step"><b class="n">a)</b><span>(D2) cho từng cột trong $n$ cột ⇒ $\lambda^n$.</span></div><div class="step"><b class="n">b)</b><span>$\,{}^tA-\lambda I={}^t(A-\lambda I)$, rồi mục 2.1.</span></div><div class="step"><b class="n">c)</b><span>$P^{-1}AP-\lambda I=P^{-1}(A-\lambda I)P$ ⇒ $\det=\frac1{\det P}\det(A-\lambda I)\det P=\det(A-\lambda I)$.</span></div>`,
            say: "Lời giải. Câu a: lambda A có mỗi cột gấp lambda lần, áp dụng tính chất hai cho từng cột trong n cột, được lambda mũ n. Câu b: chuyển vị của A trừ lambda I bằng chuyển vị của A trừ lambda I, vì ma trận đơn vị không đổi khi chuyển vị; rồi dùng định thức chuyển vị bằng định thức ban đầu. Câu c: viết P nghịch đảo A P trừ lambda I thành P nghịch đảo nhân A trừ lambda I nhân P, rồi dùng định thức của tích: định thức P nghịch đảo và định thức P triệt tiêu nhau. Ý nghĩa: đa thức định thức A trừ lambda I không phụ thuộc vào cơ sở, em sẽ gặp lại nó ở học phần Đại số tuyến tính hai." }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn mục 2", scenes: [
        { title: "Ôn tập", kind: "recap", steps: [
          { html: R`<table class="grid-t"><tr><th>Mục</th><th>Điều cần nhớ</th></tr><tr><td>2.1</td><td>$\det{}^tA=\det A$: dòng, cột bình đẳng</td></tr><tr><td>2.2</td><td>(D1)(D2) tuyến tính từng cột; (D3) đổi chỗ đổi dấu; (D4) $\det I=1$; cột tỉ lệ ⇒ 0; cộng bội không đổi; Vandermonde $\prod_{i\lt j}(x_j-x_i)$</td></tr><tr><td>2.3</td><td>$\det AB=\det A\det B$; $\det A^{-1}=1/\det A$; $\det\lambda A=\lambda^n\det A$</td></tr></table>`,
            say: "Tổng ôn mục hai. Hai chấm một: định thức không đổi khi chuyển vị, nên dòng và cột bình đẳng. Hai chấm hai: định thức tuyến tính theo từng cột, đổi chỗ hai cột thì đổi dấu, định thức ma trận đơn vị bằng một; hệ quả là hai cột tỉ lệ thì bằng không, cộng bội cột khác thì không đổi; định thức Vandermonde bằng tích các hiệu. Hai chấm ba: định thức của tích bằng tích các định thức, định thức của nghịch đảo bằng nghịch đảo của định thức, và nhân ma trận cấp n với lambda thì định thức nhân lambda mũ n." },
          { html: R`<div class="callout">🏁 Ý tưởng then chốt cho mục 3: dùng <b>biến đổi 1 và 3</b> đưa về <b>tam giác</b>, theo dõi dấu ⇒ tính định thức cỡ $n^3$ phép tính thay vì $n!$.</div>`,
            say: "Ý tưởng then chốt chuẩn bị cho mục ba: chỉ dùng phép đổi chỗ dòng và phép cộng bội dòng để đưa ma trận về dạng tam giác, theo dõi số lần đổi dấu, rồi nhân các phần tử trên đường chéo. Cách này chỉ cần khoảng n mũ ba phép tính thay vì n giai thừa. Hẹn gặp em ở video tiếp theo." }
        ]}
      ]}
    ]
  });
})();
