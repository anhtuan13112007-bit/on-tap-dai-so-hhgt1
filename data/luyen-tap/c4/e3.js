/* Video giải bài — Chương 4, e3: Bài 3 — Giáo trình (f tuyến tính ⇔ f(x) = AX) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e3"] = {
    id: "g-e3", title: "Bài 3 — Chứng minh f tuyến tính khi và chỉ khi f(x) = AX", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 3 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh $f:K^n\to K^m$ là ánh xạ tuyến tính <b>khi và chỉ khi</b> $f(x)=AX$, trong đó $A\in Mat_K(m,n)$ còn $X$ là tọa độ vectơ $x$ viết dưới dạng cột.</div>`,
            say: "Chào em. Bài ba của giáo trình là một bài chứng minh, và là một bài rất quan trọng: nó cho biết ánh xạ tuyến tính từ K n vào K m chính xác là những ánh xạ có dạng f của x bằng A nhân X. Thầy sẽ làm thật chậm, từng dòng, và quan trọng hơn, thầy sẽ tìm cách trình bày gọn nhất mà vẫn đủ điểm khi đi thi." },
          { html: R`<div class="chips"><span class="chip c1">“khi và chỉ khi” ⇒ 2 chiều</span><span class="chip c2">(⇐) $f(x)=AX\Rightarrow$ tuyến tính</span><span class="chip c3">(⇒) tuyến tính $\Rightarrow\exists A$</span></div><div class="callout">Chiều (⇒) phải <b>chỉ ra</b> ma trận $A$ cụ thể.</div>`,
            say: "Trước hết, gạch chân hai chữ khi và chỉ khi: phải chứng minh hai chiều. Chiều mũi tên về bên trái: nếu f của x bằng A nhân X thì f tuyến tính. Chiều mũi tên sang phải: nếu f tuyến tính thì tồn tại ma trận A, cỡ m nhân n, để f của x bằng A nhân X. Ở chiều này ta không chỉ nói tồn tại, mà phải chỉ ra A là ma trận nào." },
          { html: R`<div class="box ex"><span class="lbl">Ký hiệu</span>$x=(x_1,\dots,x_n)$, $X=\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}$; $f(x)\in K^m$ cũng viết thành cột. $A$ cỡ $m\times n$: $m$ <b>dòng</b>, $n$ <b>cột</b>.</div>`,
            say: "Về ký hiệu: x là bộ n số, X là cùng bộ số đó nhưng viết thành một cột. Ảnh f của x thuộc K m, cũng được viết thành cột. Ma trận A có m dòng và n cột, vì nó nhân với cột n phần tử để ra cột m phần tử. Em nhớ kích thước này, nó sẽ giúp em kiểm tra lập luận ở chiều thứ hai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Bài chứng minh thuộc dạng 2", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 2 — phần lý thuyết</span>Bài này là <b>chứng minh cơ sở</b> của dạng “viết $f$ dưới dạng ma trận”: vì sao cột $j$ của $A$ là $f(e_j)$ và vì sao luôn tồn tại $A$.</div>`,
            say: "Đây là bài chứng minh nằm sau dạng hai mà em vừa học: viết ánh xạ tuyến tính dưới dạng nhân ma trận. Mọi lần em nói cột thứ j của A là f của e j, em đang dùng kết quả của Bài ba. Vì thế bài này có thể xuất hiện trong đề thi, hoặc như một câu lý thuyết, hoặc như một phần của bài lớn." },
          { html: R`<div class="chips"><span class="chip c1">(⇐) 1 dòng, luôn như nhau</span><span class="chip c2">(⇒) Cách 1: dùng $x=\sum x_je_j$</span><span class="chip c3">(⇒) Cách 2: tính duy nhất 2.1</span></div>`,
            say: "Chiều mũi tên về bên trái chỉ có một cách làm, rất ngắn. Chiều còn lại có hai cách. Cách một: viết x là tổ hợp của cơ sở chính tắc, rồi dùng tính tuyến tính. Cách hai: dùng mệnh đề hai chấm một, tính duy nhất, nói rằng hai ánh xạ tuyến tính trùng nhau trên một cơ sở thì bằng nhau. Cuối video, thầy sẽ nói cách nào nên viết trong bài thi." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho cả hai chiều", scenes: [
        { title: "Định nghĩa và tính chất cần dùng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.1 — định nghĩa</span>$f$ tuyến tính $\iff f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$ với mọi $x,y$, mọi $\alpha,\beta$. Hệ quả: $$f\Big(\sum_j\alpha_jv_j\Big)=\sum_j\alpha_jf(v_j).$$</div>`,
            say: "Lý thuyết thứ nhất: định nghĩa ánh xạ tuyến tính ở mục một chấm một. Hoặc viết hai điều kiện L một và L hai, hoặc gộp thành một công thức: f của alpha x cộng beta y bằng alpha f của x cộng beta f của y, với mọi x, y, alpha, beta. Hệ quả: f của tổng alpha j v j bằng tổng alpha j nhân f của v j. Hệ quả này là công cụ chính ở chiều thứ hai." },
          { html: R`<div class="box pf"><span class="lbl">Ch. II — nhân ma trận</span>$A(\alpha X+\beta Y)=\alpha AX+\beta AY$ (phân phối và nhân số).<br><b>Câu thần chú:</b> nhân ma trận với cột = tổ hợp tuyến tính các <b>cột</b> của ma trận, hệ số là các <b>tọa độ</b> của cột kia: $$AX=x_1\cdot(\text{cột }1)+\cdots+x_n\cdot(\text{cột }n).$$</div>`,
            say: "Lý thuyết thứ hai, từ chương hai về ma trận. Một: A nhân alpha X cộng beta Y bằng alpha nhân A X cộng beta nhân A Y. Hai, và đây là câu thần chú của bài này: nhân ma trận với một cột bằng tổ hợp tuyến tính các cột của ma trận, với hệ số chính là các tọa độ của cột kia. Cụ thể A nhân X bằng x một nhân cột một, cộng, đến x n nhân cột n." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ tr. 58 để hiểu câu thần chú</span>$$\begin{pmatrix}2&3\\4&-2\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}=x_1\begin{pmatrix}2\\4\end{pmatrix}+x_2\begin{pmatrix}3\\-2\end{pmatrix}=\begin{pmatrix}2x_1+3x_2\\4x_1-2x_2\end{pmatrix}$$</div>`,
            say: "Một ví dụ cụ thể cho câu thần chú. Ma trận hai, ba, bốn, trừ hai nhân cột x một, x hai. Theo câu thần chú, kết quả bằng x một nhân cột hai, bốn, cộng x hai nhân cột ba, trừ hai. Cộng lại ta được hai x một cộng ba x hai, trên bốn x một trừ hai x hai. Đúng là kết quả của phép nhân dòng với cột. Em hãy tự thử với ma trận khác để thấy hai cách tính luôn trùng nhau." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III + Ch. IV §2.1</span>$(e_1,\dots,e_n)$ chính tắc của $K^n$: mọi $x=\sum_jx_je_j$ (tọa độ duy nhất). <b>Mệnh đề 2.1:</b> hai ánh xạ tuyến tính trùng nhau trên một cơ sở thì <b>bằng nhau</b> (tồn tại duy nhất).</div>`,
            say: "Lý thuyết thứ ba. Từ chương ba: cơ sở chính tắc e một đến e n của K n, mọi vectơ x viết duy nhất là tổng x j nhân e j, trong đó x j chính là các tọa độ. Từ mục hai chấm một chương bốn: một ánh xạ tuyến tính được xác định duy nhất bởi ảnh của một cơ sở; nói cách khác, hai ánh xạ tuyến tính mà trùng nhau trên một cơ sở thì bằng nhau. Mệnh đề này dành cho Cách hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Hai chiều bằng cơ sở chính tắc", title: "Chứng minh trực tiếp (≈ 4 phút)", scenes: [
        { title: "Chiều (⇐): f(x) = AX thì f tuyến tính", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — chiều (⇐)</span>Giả sử $f(x)=AX$. Chứng minh $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$.</div>`,
            say: "Cách một, chiều đầu tiên: giả sử f của x bằng A nhân X, chứng minh f tuyến tính. Em hãy dừng video, thử chứng minh trong khoảng hai phút. Gợi ý: tọa độ của alpha x cộng beta y là gì, và tính chất nào của phép nhân ma trận cho phép tách A nhân alpha X cộng beta Y.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Lấy $x,y\in K^n$, $\alpha,\beta\in K$ tùy ý. Cột tọa độ của $\alpha x+\beta y$ là $\alpha X+\beta Y$.</span></div><div class="callout">Vì cộng vectơ và nhân số trong $K^n$ làm theo từng tọa độ.</div>`,
            say: "Bước một. Lấy x, y bất kỳ trong K n và alpha, beta bất kỳ trong K. Cột tọa độ của vectơ alpha x cộng beta y là alpha nhân X cộng beta nhân Y, vì phép cộng vectơ và phép nhân số trong K n được thực hiện theo từng tọa độ." },
          { html: R`<div class="step"><b class="n">2</b><span>Theo giả thiết: $f(\alpha x+\beta y)=A(\alpha X+\beta Y)$.</span></div>`,
            say: "Bước hai. Áp dụng giả thiết f của một vectơ bằng A nhân cột tọa độ của vectơ đó. Vậy f của alpha x cộng beta y bằng A nhân, trong ngoặc, alpha X cộng beta Y." },
          { html: R`<div class="step"><b class="n">3</b><span>$A(\alpha X+\beta Y)=\alpha AX+\beta AY$ (Ch. II: phép nhân ma trận phân phối và giao hoán với nhân số).</span></div>`,
            say: "Bước ba. Dùng tính chất của phép nhân ma trận ở chương hai: A nhân alpha X cộng beta Y bằng alpha nhân A X cộng beta nhân A Y. Đây là lý do duy nhất khiến phép nhân ma trận cho ta một ánh xạ tuyến tính." },
          { html: R`<div class="step"><b class="n">4</b><span>Mà $AX=f(x)$, $AY=f(y)$ nên $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$.</span></div><div class="ans-line">Vậy $f$ thỏa (L): $f$ tuyến tính. $\square$</div>`,
            say: "Bước bốn. Vì A X bằng f của x, và A Y bằng f của y, nên ta được f của alpha x cộng beta y bằng alpha f của x cộng beta f của y. Điều này đúng với mọi x, y, alpha, beta, nên f thỏa định nghĩa: f là ánh xạ tuyến tính. Chiều thứ nhất xong, chỉ có bốn dòng." }
        ]},
        { title: "Chiều (⇒): f tuyến tính thì f(x) = AX", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — chiều (⇒)</span>Giả sử $f$ tuyến tính. Chỉ ra $A\in Mat_K(m,n)$ để $f(x)=AX$ với mọi $x$.</div>`,
            say: "Chiều thứ hai khó hơn, vì ta phải chỉ ra ma trận A. Em hãy dừng video, thử nghĩ xem A phải có cột thứ j là gì để f của x bằng A nhân X, dùng gợi ý: viết x là tổ hợp của e j. Nếu bí, hãy nghĩ đến thay x bằng e j.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $A=\big(f(e_1)\ \cdots\ f(e_n)\big)$: cột $j$ là $f(e_j)\in K^m$.</span></div><div class="callout">$A$ có $n$ cột, mỗi cột có $m$ phần tử ⇒ $A\in Mat_K(m,n)$ ✔.</div>`,
            say: "Bước một: định nghĩa ma trận A. Với mỗi j từ một đến n, vectơ f của e j thuộc K m, ta viết thành một cột. Xếp n cột đó cạnh nhau, ta được ma trận A có m dòng và n cột. Đúng cỡ m nhân n như đề yêu cầu. Ma trận A này là ứng viên của ta." },
          { html: R`<div class="step"><b class="n">2</b><span>Với $x=(x_1,\dots,x_n)$ bất kỳ: $x=x_1e_1+\cdots+x_ne_n=\sum_jx_je_j$.</span></div>`,
            say: "Bước hai. Lấy x bằng x một, đến x n bất kỳ. Theo chương ba, x bằng x một nhân e một, cộng, đến x n nhân e n. Các hệ số x j chính là các tọa độ của x trong cơ sở chính tắc." },
          { html: R`<div class="step"><b class="n">3</b><span>$f$ tuyến tính ⇒ $f(x)=\displaystyle\sum_jx_jf(e_j)$ (Ch. IV §1.1).</span></div>`,
            say: "Bước ba. Vì f tuyến tính, ta áp dụng hệ quả của mục một chấm một: f của tổng x j e j bằng tổng x j nhân f của e j. Như vậy f của x là tổ hợp tuyến tính của các vectơ f của e j, với hệ số là x j." },
          { html: R`<div class="step"><b class="n">4</b><span>Câu thần chú: $AX=x_1\cdot(\text{cột }1)+\cdots+x_n\cdot(\text{cột }n)=\sum_jx_jf(e_j)$.</span></div>`,
            say: "Bước bốn: tính A nhân X bằng câu thần chú. A nhân X bằng x một nhân cột một, cộng, đến x n nhân cột n. Nhưng cột thứ j của A chính là f của e j, nên A nhân X bằng tổng x j nhân f của e j. Đây chính là biểu thức ở bước ba." },
          { html: R`<div class="step"><b class="n">5</b><span>So sánh bước 3 và 4: $f(x)=AX$ với mọi $x$.</span></div><div class="ans-line">Vậy tồn tại $A$ (và $A$ <b>duy nhất</b>, cột $j$ là $f(e_j)$). $\square$</div>`,
            say: "Bước năm. So sánh bước ba và bước bốn: f của x và A nhân X cùng bằng tổng x j f của e j, nên chúng bằng nhau với mọi x. Vậy tồn tại ma trận A, chính là ma trận có cột thứ j là f của e j. Ngoài ra A là duy nhất, vì nếu f của x bằng B nhân X thì thay x bằng e j ta được cột thứ j của B cũng là f của e j. Chiều thứ hai xong." }
        ]},
        { title: "Bản chép mẫu cho bài thi", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Bản trình bày gọn (Cách 1)</span><b>(⇐)</b> $f(\alpha x+\beta y)=A(\alpha X+\beta Y)=\alpha AX+\beta AY=\alpha f(x)+\beta f(y)$.<br><b>(⇒)</b> Đặt $A=(f(e_1)\cdots f(e_n))$. Với $x=\sum x_je_j$: $f(x)=\sum x_jf(e_j)=AX$. $\square$</div>`,
            say: "Bản trình bày gọn của Cách một, gồm hai dòng. Chiều về bên trái: f của alpha x cộng beta y bằng A nhân alpha X cộng beta Y, bằng alpha A X cộng beta A Y, bằng alpha f của x cộng beta f của y. Chiều sang phải: đặt A là ma trận có cột f của e j; với x bằng tổng x j e j thì f của x bằng tổng x j f của e j, bằng A nhân X. Em chép nguyên như vậy là đủ ý, chỉ cần ghi chú các lý do ở trong ngoặc." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chiều (⇒) bằng tính duy nhất", title: "Dùng mục 2.1 (≈ 2 phút)", scenes: [
        { title: "Hai ánh xạ trùng nhau trên cơ sở", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng minh chiều (⇒) mà <b>không</b> tính $f(x)=\sum x_jf(e_j)$ mà dùng: “hai ánh xạ tuyến tính trùng trên cơ sở thì bằng nhau”.</div>`,
            say: "Cách hai, cho chiều sang phải. Ý tưởng: thay vì tính f của x, ta so sánh hai ánh xạ tuyến tính. Em hãy dừng video và thử: ánh xạ thứ hai là L A, biến x thành A nhân X, với A là ma trận có cột f của e j. Hãy kiểm tra L A của e j bằng gì.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $A=(f(e_1)\cdots f(e_n))$ và $g=L_A$, $g(x)=AX$. Theo chiều (⇐) đã chứng minh, $g$ <b>tuyến tính</b>.</span></div>`,
            say: "Bước một. Đặt A là ma trận có cột thứ j là f của e j, và đặt g là ánh xạ biến x thành A nhân X. Theo chiều thứ nhất vừa chứng minh, g là ánh xạ tuyến tính. Còn f tuyến tính theo giả thiết. Vậy ta có hai ánh xạ tuyến tính f và g cùng đi từ K n vào K m." },
          { html: R`<div class="step"><b class="n">2</b><span>$g(e_j)=Ae_j$: nhân $A$ với cột $e_j$ (số 1 ở vị trí $j$) cho đúng <b>cột $j$ của $A$</b>, tức $f(e_j)$.</span></div><div class="callout">Câu thần chú: $Ae_j=0\cdot(\text{cột }1)+\cdots+1\cdot(\text{cột }j)+\cdots=\text{cột }j$.</div>`,
            say: "Bước hai. Tính g của e j bằng A nhân cột e j. Theo câu thần chú, A nhân e j bằng không nhân cột một, cộng, đến một nhân cột j, cộng, đến không nhân cột n, tức bằng cột thứ j của A. Mà cột thứ j của A chính là f của e j. Vậy g của e j bằng f của e j với mọi j." },
          { html: R`<div class="step"><b class="n">3</b><span>$f,g$ tuyến tính và $f(e_j)=g(e_j)$ với mọi $j$ ⇒ $f=g$ (Mệnh đề 2.1, tính duy nhất).</span></div><div class="ans-line">Vậy $f(x)=g(x)=AX$ với mọi $x$. $\square$</div>`,
            say: "Bước ba. Hai ánh xạ tuyến tính f và g trùng nhau trên cơ sở chính tắc, nên theo tính duy nhất của mệnh đề hai chấm một, f bằng g. Nghĩa là f của x bằng A nhân X với mọi x. Chiều sang phải xong chỉ với ba dòng, nhưng ta đã dựa vào một mệnh đề lớn của giáo trình." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý khi chấm</span>Phải nói rõ <b>vì sao $g$ tuyến tính</b> (chiều ⇐) và trích đúng <b>Mệnh đề 2.1</b>. Nếu quên một trong hai, lập luận bị xem là thiếu.</div>`,
            say: "Lưu ý khi viết Cách hai trong bài thi. Em phải nói rõ g tuyến tính nhờ chiều thứ nhất, và phải trích đúng mệnh đề hai chấm một, tính duy nhất. Nếu em chỉ viết hai ánh xạ trùng nhau trên cơ sở nên bằng nhau mà không nêu lý do, người chấm có thể cho là thiếu. Đó là lý do nhiều bạn chọn Cách một cho an toàn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Phần</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>(⇐)</td><td>Ch. II phân phối</td><td>≈ 1 phút</td><td>Luôn dùng</td></tr><tr><td>(⇒) Cách 1</td><td>Ch. IV §1.1 · Ch. II</td><td>≈ 3 phút</td><td>An toàn nhất</td></tr><tr><td>(⇒) Cách 2</td><td>Ch. IV §2.1</td><td>≈ 2 phút</td><td>Khi nhớ rõ mục 2.1</td></tr></table>`,
            say: "Bảng so sánh. Chiều sang trái: luôn làm như nhau, dùng tính phân phối của phép nhân ma trận, khoảng một phút. Chiều sang phải, Cách một: dùng tính chất mục một chấm một và câu thần chú nhân ma trận, khoảng ba phút, an toàn nhất. Cách hai: dùng mục hai chấm một, khoảng hai phút, dùng khi em nhớ rõ mệnh đề này." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này — gọn mà đủ điểm</span>(⇐): viết 1 dòng như Cách 1. (⇒): <b>Cách 1</b> nếu sợ bị trừ điểm vì dùng kết quả lớn (chỉ thêm 2 dòng); <b>Cách 2</b> gọn nhất nếu trích đúng mục 2.1.</div>`,
            say: "Cho bài này: chiều sang trái, luôn viết một dòng như đã làm. Chiều sang phải, thầy khuyên Cách một, vì mỗi bước đều nhìn thấy được và chỉ dài hơn Cách hai khoảng hai dòng. Cách hai gọn nhất, nhưng chỉ nên dùng nếu em chắc chắn trích đúng mục hai chấm một và đã nêu lý do g tuyến tính. Trong thi, an toàn quan trọng hơn gọn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài chứng minh “⇔”</span>① Tách rõ <b>hai chiều</b>, ghi nhãn (⇒), (⇐).<br>② Chiều “tồn tại” phải <b>chỉ ra đối tượng</b> cụ thể ($A$).<br>③ Mỗi dấu “=” có một lý do trong ngoặc.</div>`,
            say: "Quy tắc chung cho mọi bài chứng minh khi và chỉ khi. Một: tách rõ hai chiều, ghi nhãn từng chiều. Hai: chiều có chữ tồn tại thì phải chỉ ra đối tượng cụ thể, ở đây là ma trận A. Ba: mỗi dấu bằng nên có một lý do trong ngoặc, như tính tuyến tính, phân phối, hay câu thần chú nhân ma trận. Làm như vậy người chấm thấy ngay từng ý để cho điểm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Câu thần chú và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Câu thần chú</span>“Nhân ma trận với cột = <b>tổ hợp tuyến tính các cột</b> với hệ số là các tọa độ.”<br>Hệ quả: $Ae_j=$ cột $j$ của $A$; $A\cdot O=O$.</div>`,
            say: "Mẹo lớn nhất của bài này là câu thần chú: nhân ma trận với một cột bằng tổ hợp tuyến tính các cột của ma trận, hệ số là các tọa độ. Hệ quả ngay: A nhân e j bằng cột thứ j của A; và A nhân vectơ không bằng vectơ không, đúng với tính chất f của gốc bằng gốc của ánh xạ tuyến tính." },
          { html: R`<div class="box"><span class="lbl">Thử lại bằng số (10 giây)</span>$f(e_1)=(2,4)$, $f(e_2)=(3,-2)$ ⇒ $A=\begin{pmatrix}2&3\\4&-2\end{pmatrix}$; $f(1,1)=f(e_1)+f(e_2)=(5,2)$ và $A\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}5\\2\end{pmatrix}$ ✔</div>`,
            say: "Để kiểm tra em hiểu đúng, thử bằng số. Lấy f của e một bằng hai, bốn và f của e hai bằng ba, trừ hai, thì A bằng hai, ba, bốn, trừ hai. Tính f của một, một bằng f của e một cộng f của e hai, bằng năm, hai. Mặt khác A nhân cột một, một bằng hai cộng ba bằng năm, và bốn trừ hai bằng hai. Hai kết quả trùng nhau." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — làm một chiều</span>Đề có “khi và chỉ khi”: chỉ chứng minh một chiều thì <b>thiếu hẳn một nửa bài</b>. Ghi rõ nhãn (⇐), (⇒) để chắc đã làm đủ.</div>`,
            say: "Bẫy thứ nhất: chỉ chứng minh một chiều. Đề có chữ khi và chỉ khi nghĩa là hai chiều, và chỉ làm một chiều thì mới xong một nửa bài. Em ghi nhãn từng chiều rõ ràng, và cuối bài viết một câu kết luận hai chiều để chắc chắn em làm đủ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — các lỗi trình bày</span>• Quên nói $A$ có cỡ $m\times n$ (cột $f(e_j)\in K^m$, có $n$ cột).<br>• Viết $f(x)=\sum x_jf(e_j)$ mà không dẫn <b>tính tuyến tính</b>.<br>• Dùng “$x$ tùy ý” nhưng chỉ kiểm cho $e_j$ ⇒ chưa đủ.</div>`,
            say: "Bẫy thứ hai là các lỗi trình bày. Một: quên nói A có cỡ m nhân n, vì mỗi cột f của e j thuộc K m và có n cột. Hai: viết f của x bằng tổng x j f của e j mà không dẫn ra tính chất tuyến tính. Ba: chỉ kiểm tra f của x bằng A nhân X cho các vectơ e j rồi kết luận cho mọi x, mà không dùng đến tuyến tính, như vậy là thiếu lập luận." },
          { html: R`<div class="callout">💡 Dùng ngược: một ánh xạ $K^n\to K^m$ mà <b>không</b> viết được dạng $AX$ thì <b>không</b> tuyến tính. Ví dụ phép tịnh tiến $x+a$ ($f(O)=a\neq O$ trong khi $A\cdot O=O$).</div>`,
            say: "Một cách dùng ngược của bài này, hữu ích khi làm bài một: một ánh xạ từ K n vào K m mà không viết được dưới dạng A nhân X thì không tuyến tính. Ví dụ phép tịnh tiến x cộng a, với a khác không: f của gốc bằng a, nhưng A nhân vectơ không luôn bằng vectơ không, nên không thể có ma trận A." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>$f:K^n\to K^m$ tuyến tính $\iff f(x)=AX$ với $A=(f(e_1)\cdots f(e_n))\in Mat_K(m,n)$.</li><li>(⇐): phân phối của nhân ma trận. (⇒): $x=\sum x_je_j$, $f(x)=\sum x_jf(e_j)=AX$.</li><li>$A$ <b>duy nhất</b>; cột $j$ là $f(e_j)$.</li></ul></div>`,
            say: "Tóm tắt Bài ba. Ánh xạ f từ K n vào K m là tuyến tính khi và chỉ khi f của x bằng A nhân X, trong đó A là ma trận cỡ m nhân n có cột thứ j là f của e j. Chiều sang trái dùng tính phân phối của phép nhân ma trận. Chiều sang phải viết x là tổng x j e j, rồi dùng tính tuyến tính và câu thần chú. Ma trận A là duy nhất." },
          { html: R`<div class="callout">🎯 Đề thi: ghi nhãn (⇐), (⇒); chiều (⇒) làm <b>Cách 1</b>; mỗi dấu “=” có lý do trong ngoặc; nhắc câu thần chú “nhân cột = tổ hợp các cột”.</div>`,
            say: "Chiến lược cho đề thi: ghi nhãn hai chiều rõ ràng, chiều sang phải làm theo Cách một cho an toàn, mỗi dấu bằng có lý do trong ngoặc, và nhớ câu thần chú nhân ma trận với cột bằng tổ hợp các cột. Chúc em làm bài tốt, hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
