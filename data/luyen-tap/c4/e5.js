/* Video giải bài — Chương 4, e5: Bài 5 — Giáo trình (toán tử vi phân L(f)=a_0 f + a_1 f' + ... + a_n f^(n) là tuyến tính) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e5"] = {
    id: "g-e5", title: "Bài 5 — Toán tử vi phân L(f) = a₀f + a₁f′ + … + aₙf⁽ⁿ⁾ là tuyến tính", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 5 — Giáo trình</span>Cho $a_1,\dots,a_n\in C[a,b]$. Chứng minh toán tử vi phân sau là tuyến tính$$L:C^n[a,b]\to C[a,b],\quad L(f)=a_0f+a_1f'+\cdots+a_nf^{(n)}.$$</div>`,
            say: "Chào em. Bài năm của giáo trình: cho các hàm a một đến a n thuộc C a, b. Chứng minh toán tử vi phân L, từ C n a, b vào C a, b, xác định bởi L của f bằng a không nhân f, cộng a một nhân f phẩy, cộng tiếp, đến cộng a n nhân đạo hàm cấp n của f, là tuyến tính. Mình đọc chậm và gạch chân các dữ kiện quan trọng." },
          { html: R`<div class="chips"><span class="chip c1">Nguồn: $C^n[a,b]$</span><span class="chip c2">Đích: $C[a,b]$</span><span class="chip c3">$a_k$: hàm liên tục cho trước</span><span class="chip c4">$f^{(k)}$: đạo hàm cấp $k$</span></div><div class="callout">Phải chứng minh: ① $L$ <b>xác định</b> (kết quả thuộc $C[a,b]$); ② thỏa (L).</div>`,
            say: "Gạch chân dữ kiện. Nguồn là C n a, b: các hàm có đạo hàm đến cấp n và đạo hàm cấp n liên tục. Đích là C a, b. Các hệ số a k là những hàm liên tục cho trước, chứ không phải hằng số. Số hạng f mũ k là đạo hàm cấp k. Để chứng minh L là ánh xạ tuyến tính, ta phải làm hai việc: một, L xác định tốt, tức kết quả thật sự thuộc C a, b; hai, L thỏa điều kiện tuyến tính." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về đề bài</span>Đề ghi “$a_1,\dots,a_n\in C[a,b]$” nhưng công thức có cả $a_0$. Hiểu là <b>$a_0,a_1,\dots,a_n\in C[a,b]$</b>; nên ghi chú điều này vào bài làm.</div>`,
            say: "Có một lưu ý nhỏ về đề bài. Đề viết a một đến a n thuộc C a, b, nhưng trong công thức lại có thêm a không. Em hiểu là a không, a một, đến a n đều thuộc C a, b. Khi làm bài, nên ghi một dòng chú thích: hiểu a không đến a n thuộc C a, b. Thầy cô sẽ thấy em đọc đề kỹ, và em tránh được mâu thuẫn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1 — kiểm tra tuyến tính cho toán tử", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dạng 1</span>“Chứng minh $L$ là tuyến tính” với $L$ cho bằng công thức hàm số. Không có số cụ thể ⇒ không dùng phản ví dụ, chỉ có <b>chứng minh với mọi $f,g,\alpha,\beta$</b>.</div>`,
            say: "Đây là dạng một, kiểm tra tính tuyến tính, nhưng lần này đề yêu cầu chứng minh là tuyến tính. Vậy không thể dùng phản ví dụ hay phép thử, chỉ có chứng minh tổng quát với mọi hàm f, g và mọi số alpha, beta. Điều này làm bài khác bài một: ở đó có hàm không tuyến tính để bác bỏ, ở đây chỉ có một việc là chứng minh." },
          { html: R`<table class="mini"><tr><td><b>Cách 1</b></td><td>Tính trực tiếp $L(\alpha f+\beta g)$</td><td>≈ 3 phút</td></tr><tr><td><b>Cách 2</b></td><td>$L=\sum M_{a_k}\circ D^k$ (lắp ghép)</td><td>≈ 2 phút</td></tr></table>`,
            say: "Hai cách. Cách một: tính trực tiếp L của alpha f cộng beta g, rồi so sánh với alpha L của f cộng beta L của g, mất khoảng ba phút. Cách hai: coi L là tổng của các ánh xạ đơn giản, mỗi ánh xạ là đạo hàm cấp k rồi nhân với hàm a k, mỗi ánh xạ đã biết là tuyến tính, và hợp hay tổng của ánh xạ tuyến tính vẫn tuyến tính. Cách này ngắn hơn, nhưng phải nêu đủ ba ý." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những kết quả sẽ dùng", scenes: [
        { title: "Định nghĩa và các tính chất", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV, 1.1 — Định nghĩa</span>$L:V\to V'$ tuyến tính $\iff L(\alpha f+\beta g)=\alpha L(f)+\beta L(g)$ với mọi $f,g\in V$, $\alpha,\beta\in\mathbb R$.</div>`,
            say: "Nhắc lại định nghĩa, mục một chấm một. Ánh xạ L tuyến tính khi L của alpha f cộng beta g bằng alpha L của f cộng beta L của g, với mọi f, g trong V và mọi số thực alpha, beta. Ở bài này vectơ là các hàm số: V là C n a, b, còn V phẩy là C a, b." },
          { html: R`<div class="box ex"><span class="lbl">Ch. III · lớp 11–12</span>$C^n[a,b]$, $C[a,b]$ là không gian vector. Nếu $f\in C^n[a,b]$ thì $f^{(k)}$ liên tục với mọi $k\le n$. Tích hai hàm liên tục là hàm liên tục.</div>`,
            say: "Kiến thức nền cần dùng. C n a, b và C a, b đều là không gian vectơ, vì tổng hai hàm liên tục và tích của hàm liên tục với một số vẫn liên tục. Nếu f thuộc C n a, b thì đạo hàm cấp k của f liên tục với mọi k không vượt quá n, đó chính là định nghĩa của C n. Và tích của hai hàm liên tục là hàm liên tục, nên a k nhân f mũ k liên tục. Đó là cơ sở để chứng minh L xác định tốt." },
          { html: R`<div class="box thm"><span class="lbl">Đạo hàm cấp $k$ tuyến tính</span>$(\alpha f+\beta g)^{(k)}=\alpha f^{(k)}+\beta g^{(k)}$ (áp dụng $(\alpha f+\beta g)'=\alpha f'+\beta g'$ liên tiếp $k$ lần).</div>`,
            say: "Tính chất then chốt: đạo hàm cấp k là tuyến tính. Đạo hàm cấp một thì ta đã biết, đạo hàm của alpha f cộng beta g bằng alpha f phẩy cộng beta g phẩy. Với đạo hàm cấp hai, lấy đạo hàm của kết quả đó thêm một lần, vẫn được alpha f hai phẩy cộng beta g hai phẩy. Cứ áp dụng liên tiếp k lần, ta được đạo hàm cấp k của alpha f cộng beta g bằng alpha f mũ k cộng beta g mũ k." }
        ]},
        { title: "Ánh xạ tuyến tính: hợp, tổng, nhân hàm cố định", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, 1.1 và 2.3</span>(i) Nhân với hàm cố định $a$: $M_a(f)=af$ tuyến tính.<br>(ii) Hợp của hai ánh xạ tuyến tính là tuyến tính.<br>(iii) Tổng của hai ánh xạ tuyến tính là tuyến tính.</div>`,
            say: "Ba tính chất của ánh xạ tuyến tính, dùng cho cách hai. Một: nhân với một hàm cố định a, ánh xạ M a biến f thành a nhân f, là tuyến tính. Hai: hợp của hai ánh xạ tuyến tính là tuyến tính, mục hai chấm ba. Ba: tổng của hai ánh xạ tuyến tính là tuyến tính. Cả ba chứng minh chỉ là vài dòng." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao (i)</span>$M_a(\alpha f+\beta g)=a(\alpha f+\beta g)=\alpha(af)+\beta(ag)=\alpha M_a(f)+\beta M_a(g)$.</div><div class="box pf"><span class="lbl">Vì sao (ii)</span>$T(S(\alpha f+\beta g))=T(\alpha S(f)+\beta S(g))=\alpha TS(f)+\beta TS(g)$.</div>`,
            say: "Vì sao tính chất một đúng: M a của alpha f cộng beta g bằng a nhân alpha f cộng beta g, bằng alpha nhân a f cộng beta nhân a g, vì phép nhân hàm phân phối và giao hoán với số. Đó là alpha M a của f cộng beta M a của g. Vì sao tính chất hai đúng: T hợp S của alpha f cộng beta g. Trước hết S tuyến tính, ra alpha S của f cộng beta S của g. Rồi T tuyến tính, ta tách tiếp thành alpha T hợp S của f cộng beta T hợp S của g." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao (iii)</span>$(T+S)(\alpha f+\beta g)=T(\alpha f+\beta g)+S(\alpha f+\beta g)=\alpha(T+S)(f)+\beta(T+S)(g)$.</div>`,
            say: "Vì sao tính chất ba đúng: T cộng S của alpha f cộng beta g bằng T của nó cộng S của nó. Khai triển từng cái bằng tính tuyến tính của T và S, rồi nhóm lại theo alpha và beta, ta được alpha nhân T cộng S của f, cộng beta nhân T cộng S của g. Vậy tổng tuyến tính. Đủ rồi, mình bắt đầu giải bài." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tính trực tiếp L(αf+βg)", title: "Mọi bước đều nhìn thấy được", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 1</span>Chứng minh: ① $L(f)\in C[a,b]$; ② $L(\alpha f+\beta g)=\alpha L(f)+\beta L(g)$. Mỗi bước ghi rõ <b>lý do</b>.</div>`,
            say: "Cách một: tính trực tiếp. Em hãy dừng video hai phút và tự chứng minh hai việc. Một: L của f thuộc C a, b. Hai: L của alpha f cộng beta g bằng alpha L của f cộng beta L của g. Mỗi bước nhớ ghi lý do. Em có thể dùng tính chất đạo hàm cấp k tuyến tính mà mình vừa nhắc. Xong thì bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$L$ xác định tốt: $f\in C^n[a,b]$ ⇒ $f^{(k)}$ liên tục với $0\le k\le n$; $a_k$ liên tục ⇒ $a_kf^{(k)}$ liên tục.</span></div>$$L(f)=\sum_{k=0}^na_kf^{(k)}\in C[a,b]$$`,
            say: "Bước một: L xác định tốt. Nếu f thuộc C n a, b thì đạo hàm cấp k của f liên tục với mọi k từ không đến n. Hệ số a k là hàm liên tục. Tích hai hàm liên tục là hàm liên tục, nên a k nhân f mũ k liên tục. Tổng hữu hạn các hàm liên tục là hàm liên tục. Vậy L của f thuộc C a, b, nghĩa là L thật sự là ánh xạ từ C n a, b vào C a, b." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy $f,g\in C^n[a,b]$ và $\alpha,\beta\in\mathbb R$ <b>tùy ý</b>. Với mỗi $k=0,1,\dots,n$:</span></div>$$(\alpha f+\beta g)^{(k)}=\alpha f^{(k)}+\beta g^{(k)}$$`,
            say: "Bước hai: lấy f, g thuộc C n a, b và alpha, beta thực tùy ý. Với mỗi k từ không đến n, đạo hàm cấp k của alpha f cộng beta g bằng alpha f mũ k cộng beta g mũ k. Lý do là đạo hàm của tổng bằng tổng đạo hàm, và hằng số kéo ra ngoài được, áp dụng liên tiếp k lần. Với k bằng không, đạo hàm cấp không của một hàm chính là hàm đó, nên đẳng thức hiển nhiên." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay vào định nghĩa $L$:</span></div>$$L(\alpha f+\beta g)=\sum_{k=0}^na_k\,(\alpha f+\beta g)^{(k)}=\sum_{k=0}^na_k\big(\alpha f^{(k)}+\beta g^{(k)}\big)$$`,
            say: "Bước ba: thay vào định nghĩa của L. L của alpha f cộng beta g bằng tổng, k chạy từ không đến n, của a k nhân đạo hàm cấp k của alpha f cộng beta g. Theo bước hai, đạo hàm cấp k đó bằng alpha f mũ k cộng beta g mũ k. Vậy ta có tổng của a k nhân alpha f mũ k cộng beta g mũ k." },
          { html: R`<div class="step"><b class="n">4</b><span>Phân phối $a_k$ vào ngoặc (nhân hàm phân phối với phép cộng; hằng số giao hoán):</span></div>$$\sum_{k=0}^na_k\big(\alpha f^{(k)}+\beta g^{(k)}\big)=\sum_{k=0}^n\big(\alpha\,a_kf^{(k)}+\beta\,a_kg^{(k)}\big)$$`,
            say: "Bước bốn: nhân a k vào trong ngoặc. Phép nhân hàm phân phối với phép cộng, và hằng số alpha, beta giao hoán được với hàm a k. Nên a k nhân alpha f mũ k cộng beta g mũ k bằng alpha nhân a k f mũ k, cộng beta nhân a k g mũ k. Ta vẫn còn dấu tổng bên ngoài, chạy theo k." },
          { html: R`<div class="step"><b class="n">5</b><span>Tách tổng làm hai và đưa hằng số ra ngoài:</span></div>$$=\alpha\sum_{k=0}^na_kf^{(k)}+\beta\sum_{k=0}^na_kg^{(k)}=\alpha L(f)+\beta L(g)$$`,
            say: "Bước năm: tách tổng thành hai tổng, một tổng chứa alpha, một tổng chứa beta, rồi đưa alpha và beta ra ngoài dấu tổng. Tổng thứ nhất, tổng của a k nhân f mũ k, chính là L của f. Tổng thứ hai, tổng của a k nhân g mũ k, chính là L của g. Vậy L của alpha f cộng beta g bằng alpha L của f cộng beta L của g." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 1</span>$L$ xác định trên $C^n[a,b]$ với giá trị trong $C[a,b]$ và thỏa (L) với mọi $f,g,\alpha,\beta$ ⇒ $L$ là <b>ánh xạ tuyến tính</b> (Ch. IV, 1.1). $\blacksquare$</div>`,
            say: "Kết luận: L xác định trên C n a, b với giá trị trong C a, b và thỏa điều kiện L với mọi f, g, alpha, beta. Vậy L là ánh xạ tuyến tính. Đây là cách an toàn nhất khi chấm bài, vì mọi bước đều được viết ra và có lý do, thầy cô không thể trừ điểm vì thiếu ý. Mất khoảng ba phút." },
          { html: R`<div class="box sum"><span class="lbl">Hệ quả (cho Chương vi phân)</span>$\operatorname{Ker}L=\{f:\ L(f)=0\}$ là không gian con: tập nghiệm của phương trình vi phân tuyến tính <b>thuần nhất</b> $a_0f+a_1f'+\cdots+a_nf^{(n)}=0$ là một không gian vector.</div>`,
            say: "Một hệ quả đẹp để em thấy bài này có ý nghĩa. Vì L tuyến tính nên nhân của L, tập các hàm f để L của f bằng không, là một không gian con. Nhưng L của f bằng không chính là phương trình vi phân tuyến tính thuần nhất. Vậy tập nghiệm của phương trình vi phân tuyến tính thuần nhất luôn là một không gian vectơ: tổng hai nghiệm là nghiệm, và nhân nghiệm với một số vẫn là nghiệm." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Lắp ghép từ ánh xạ tuyến tính", title: R`$L=\sum_k M_{a_k}\circ D^k$`, scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 2</span>Viết $L$ là <b>tổng của các hợp</b> của các ánh xạ tuyến tính đã biết, rồi suy ra $L$ tuyến tính. Cần nêu đủ <b>3 ý</b>.</div>`,
            say: "Cách hai: lắp ghép. Em hãy dừng video một phút rưỡi. Hãy viết L như tổng của các hợp của những ánh xạ tuyến tính đã biết, rồi suy ra L tuyến tính. Nhớ nêu đủ ba ý, vì nếu thiếu một ý thì lập luận chưa trọn. Thử đoán ba ý đó là gì trước khi bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $D^k:C^n[a,b]\to C[a,b]$, $D^k(f)=f^{(k)}$ ($0\le k\le n$) và $M_{a_k}:C[a,b]\to C[a,b]$, $M_{a_k}(h)=a_kh$. Khi đó:</span></div>$$L=\sum_{k=0}^nM_{a_k}\circ D^k$$`,
            say: "Bước một: nhìn cấu trúc của L. Mỗi số hạng a k nhân f mũ k là hai bước nối tiếp: trước hết lấy đạo hàm cấp k, ký hiệu D mũ k, rồi nhân kết quả với hàm a k, ký hiệu M a k. Vậy mỗi số hạng là hợp M a k hợp D mũ k. Và L là tổng của n cộng một hợp như vậy, k chạy từ không đến n." },
          { html: R`<div class="step"><b class="n">2</b><span>Ý ①: $D^k$ tuyến tính, vì $(\alpha f+\beta g)^{(k)}=\alpha f^{(k)}+\beta g^{(k)}$ (đạo hàm tuyến tính, lặp $k$ lần).</span></div><div class="callout">Ghi rõ nguồn và đích để kết quả luôn nằm trong $C[a,b]$.</div>`,
            say: "Bước hai, ý thứ nhất: mỗi D mũ k, đạo hàm cấp k, là ánh xạ tuyến tính. Lý do: đạo hàm cấp k của alpha f cộng beta g bằng alpha f mũ k cộng beta g mũ k. Hãy nhớ nêu rõ nguồn là C n a, b và đích là C a, b, vì đạo hàm cấp k của một hàm thuộc C n vẫn liên tục." },
          { html: R`<div class="step"><b class="n">3</b><span>Ý ②: $M_{a_k}$ tuyến tính, vì $a_k(\alpha h+\beta u)=\alpha(a_kh)+\beta(a_ku)$. Với $a_k$ liên tục thì $a_kh$ liên tục, nên đích là $C[a,b]$.</span></div>`,
            say: "Bước ba, ý thứ hai: phép nhân với hàm cố định a k là ánh xạ tuyến tính. Lý do: a k nhân alpha h cộng beta u bằng alpha nhân a k h, cộng beta nhân a k u, vì phép nhân hàm phân phối với phép cộng và giao hoán với số. Vì a k liên tục và h liên tục, a k nhân h liên tục, nên kết quả vẫn thuộc C a, b." },
          { html: R`<div class="step"><b class="n">4</b><span>Ý ③: hợp của ánh xạ tuyến tính là tuyến tính ⇒ $M_{a_k}\circ D^k$ tuyến tính (Ch. IV, 2.3). Tổng hữu hạn của ánh xạ tuyến tính là tuyến tính ⇒ $L$ tuyến tính.</span></div>`,
            say: "Bước bốn, ý thứ ba: hợp và tổng giữ nguyên tính tuyến tính. M a k hợp D mũ k là hợp của hai ánh xạ tuyến tính nên tuyến tính, theo mục hai chấm ba. Tổng hữu hạn của các ánh xạ tuyến tính, từ k bằng không đến n, vẫn tuyến tính, theo chứng minh ở phần lý thuyết. Vậy L tuyến tính." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 2</span>Ba ý: ① $D^k$ tuyến tính; ② $M_{a_k}$ tuyến tính; ③ hợp và tổng giữ tuyến tính ⇒ $L$ tuyến tính. $\blacksquare$ (≈ 2 phút)</div><div class="callout">Thiếu một trong ba ý ⇒ có thể bị trừ điểm. Cách 1 an toàn hơn vì mọi bước đã được viết ra.</div>`,
            say: "Kết luận cách hai: ba ý là đạo hàm cấp k tuyến tính, phép nhân với a k tuyến tính, và hợp, tổng giữ nguyên tính tuyến tính. Từ đó L tuyến tính. Cách này ngắn hơn, khoảng hai phút, và sáng tỏ về cấu trúc. Nhưng nếu thiếu một trong ba ý thì có thể bị trừ điểm, vì chứng minh dựa vào kết quả có sẵn mà không viết ra. Cách một an toàn hơn khi chấm." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td>Kiến thức</td><td>Thời gian</td><td>Khi nào</td></tr><tr><td>① trực tiếp</td><td>Ch. IV §1.1, đạo hàm</td><td>≈ 3 phút</td><td>An toàn chấm</td></tr><tr><td>② lắp ghép</td><td>Ch. IV §1.1, §2.3</td><td>≈ 2 phút</td><td>Cần đủ 3 ý</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, tính trực tiếp, dùng mục một chấm một và tính chất đạo hàm, mất khoảng ba phút, an toàn nhất khi chấm. Cách hai, lắp ghép, dùng mục một chấm một và hai chấm ba, mất khoảng hai phút, ngắn hơn nhưng phải nêu đủ ba ý. Chênh lệch chỉ một phút, nên nếu phân vân, em chọn cách một." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 1</b> — mọi bước nhìn thấy được.<br>Nếu hết giờ: <b>Cách 2</b> với đủ 3 ý (① $D^k$, ② $M_{a_k}$, ③ hợp/tổng).<br><b>Luôn</b> thêm dòng chứng minh $L(f)\in C[a,b]$ và ghi chú về $a_0$.</div>`,
            say: "Cách chọn khi thi. Mặc định dùng cách một, vì mọi bước đều được viết ra. Nếu sắp hết giờ, chuyển sang cách hai nhưng phải nêu đủ ba ý. Dù dùng cách nào, em luôn thêm hai dòng: một dòng chứng minh L của f thuộc C a, b, và một dòng ghi chú hiểu a không đến a n thuộc C a, b. Hai dòng này nhiều bạn bỏ quên và mất điểm oan." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc cho bài tương tự</span>Toán tử cho bởi “tổ hợp của $f,f',f'',\dots$ với <b>hệ số là hàm cố định</b>” ⇒ tuyến tính. Chỉ cần: <b>xác định tốt + tách được tổ hợp</b>.</div>`,
            say: "Quy tắc chung cho bài tương tự. Mọi toán tử là tổ hợp của f, f phẩy, f hai phẩy và các đạo hàm khác, với hệ số là các hàm cố định không phụ thuộc f, đều tuyến tính. Em chỉ cần làm hai việc: chứng minh xác định tốt, tức kết quả nằm trong không gian đích, và tách được tổ hợp theo đúng định nghĩa." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, cách thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và thử lại", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo nhận dạng</span>Toán tử tuyến tính ⇔ $f$ và các đạo hàm của $f$ chỉ xuất hiện ở <b>bậc nhất</b>, nhân với hệ số <b>không phụ thuộc $f$</b>.</div><div class="box bad"><span class="lbl">Không tuyến tính</span>$f\mapsto f\,f'$; $f\mapsto(f')^2$; $f\mapsto f'+1$ (số hạng tự do: $L(0)=1\neq0$).</div>`,
            say: "Mẹo nhận dạng nhanh. Toán tử vi phân là tuyến tính khi f và các đạo hàm của f chỉ xuất hiện ở bậc nhất, nhân với các hệ số không phụ thuộc vào f. Nếu có tích f nhân f phẩy, hay bình phương của f phẩy, hoặc số hạng tự do, như f phẩy cộng một, thì không tuyến tính. Với f phẩy cộng một, thay f bằng hàm không ta được hàm hằng một khác hàm không, vi phạm L của O bằng O." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại 30 giây</span>Lấy $n=2$, $L(f)=f+xf'+f''$; $f=x$, $g=x^2$, $\alpha=2$, $\beta=3$: $L(x)=2x$, $L(x^2)=3x^2+2$.<br>$L(2x+3x^2)=9x^2+4x+6$ và $2L(x)+3L(x^2)=4x+9x^2+6$ ✔.</div>`,
            say: "Thử lại bằng số trong ba mươi giây. Lấy n bằng hai và L của f bằng f cộng x f phẩy cộng f hai phẩy. Với f bằng x thì L của x bằng x cộng x nhân một cộng không, bằng hai x. Với g bằng x bình thì L của x bình bằng x bình cộng x nhân hai x cộng hai, bằng ba x bình cộng hai. Với alpha bằng hai, beta bằng ba, L của hai x cộng ba x bình bằng chín x bình cộng bốn x cộng sáu, và hai L của x cộng ba L của x bình cũng bằng bốn x cộng chín x bình cộng sáu. Khớp." }
        ]},
        { title: "Lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box bad"><span class="lbl">Lỗi hay gặp</span>① Quên chứng minh $L(f)\in C[a,b]$ (xác định tốt).<br>② Chỉ viết “đạo hàm tuyến tính, nhân với $a_k$ tuyến tính” rồi dừng — thiếu ý hợp/tổng.<br>③ Đưa $a_k$ vào trong dấu đạo hàm: $(a_kf)^{(k)}\neq a_kf^{(k)}$ — hệ số $a_k$ nằm <b>ngoài</b> đạo hàm.<br>④ Chỉ thử một ví dụ số rồi kết luận.</div>`,
            say: "Bốn lỗi hay gặp. Một: quên chứng minh L của f thuộc C a, b. Hai: chỉ viết đạo hàm tuyến tính, nhân với a k tuyến tính, rồi dừng, thiếu ý hợp và tổng. Ba: đưa a k vào trong dấu đạo hàm. Vì a k là hàm chứ không phải hằng số, đạo hàm cấp k của a k nhân f khác a k nhân đạo hàm cấp k của f; trong định nghĩa của L, hệ số a k nằm ngoài đạo hàm. Bốn: chỉ thử một ví dụ số rồi kết luận, đó không phải chứng minh. Ví dụ số chỉ để kiểm tra, còn chứng minh dùng chữ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box ok"><span class="lbl">Đáp số Bài 5</span>$L(f)=\sum_{k=0}^na_kf^{(k)}$ xác định từ $C^n[a,b]$ vào $C[a,b]$ và thỏa (L) ⇒ $L$ <b>tuyến tính</b>.<br>Hệ quả: $\operatorname{Ker}L$ = tập nghiệm của phương trình vi phân thuần nhất, là không gian con.</div>`,
            say: "Tổng kết bài năm. Toán tử vi phân L, xác định từ C n a, b vào C a, b, thỏa điều kiện tuyến tính, nên là ánh xạ tuyến tính. Hệ quả: nhân của L chính là tập nghiệm của phương trình vi phân thuần nhất, và là một không gian con của C n a, b." },
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>① Hai việc: <b>xác định tốt</b> và <b>thỏa (L)</b>.<br>② Cách 1: $(\alpha f+\beta g)^{(k)}=\alpha f^{(k)}+\beta g^{(k)}$ rồi phân phối $a_k$.<br>③ Cách 2: $L=\sum M_{a_k}\circ D^k$, nêu đủ 3 ý.<br>④ Ghi chú: hiểu $a_0,\dots,a_n\in C[a,b]$.</div>`,
            say: "Bốn điều cần nhớ. Một: bài chứng minh tuyến tính luôn có hai việc, xác định tốt và thỏa điều kiện L. Hai: cách một, dùng đạo hàm cấp k tuyến tính rồi phân phối a k vào ngoặc. Ba: cách hai, viết L là tổng các hợp M a k hợp D mũ k, nhớ nêu đủ ba ý. Bốn: ghi chú rằng đề bị thiếu a không, hiểu a không đến a n thuộc C a, b. Chúc em làm tốt." }
        ]}
      ]}
    ]
  };
})();
