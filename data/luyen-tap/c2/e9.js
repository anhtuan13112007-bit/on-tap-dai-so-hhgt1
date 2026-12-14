/* Video giải bài — Chương 2, e9: Bài 9 — Giáo trình (tích các ma trận tam giác trên) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e9"] = {
    id: "g-e9", title: "Bài 9 — tích các ma trận tam giác trên là tam giác trên: chỉ số, theo cột, không gian con", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 9 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh tích các ma trận tam giác trên là ma trận tam giác trên.</div>`,
            say: "Chào em. Đây là video của bài chín, chương hai. Đề chỉ có một câu: chứng minh tích các ma trận tam giác trên là ma trận tam giác trên. Đây là bài chứng minh, nên kết quả cuối không phải là con số, mà là một lập luận chặt chẽ. Câu đề ngắn nhưng ẩn bên trong có nhiều thứ cần làm rõ: tam giác trên nghĩa là gì, và cần chứng minh điều gì về các phần tử của tích." },
          { html: R`<div class="chips"><span class="chip c1">Cho: $A,B$ tam giác trên, cấp $n$</span><span class="chip c2">Cần: $AB$ tam giác trên</span><span class="chip c3">Tức: $c_{ik}=0$ khi $i>k$</span></div><div class="callout">Tam giác trên: mọi phần tử <b>dưới</b> đường chéo bằng 0 ($a_{ij}=0$ khi $i>j$). Phải chứng minh phần dưới đường chéo của $AB$ cũng bằng 0.</div>`,
            say: "Gạch chân dữ kiện. Cho hai ma trận vuông A và B cấp n, đều tam giác trên. Tam giác trên nghĩa là mọi phần tử nằm dưới đường chéo đều bằng không, tức là a i j bằng không khi chỉ số dòng i lớn hơn chỉ số cột j. Cần chứng minh: tích A B cũng tam giác trên, tức là phần tử c i k của tích bằng không mỗi khi i lớn hơn k. Hãy dịch đề bài thành chỉ số trước khi làm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 — tích các ma trận đặc biệt", kind: "recall", steps: [
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu</span>“Tích các ma trận <b>dạng đặc biệt</b> (tam giác, chéo…) vẫn thuộc dạng đó” ⇒ viết $c_{ik}=\sum_j a_{ij}b_{jk}$ rồi chỉ ra <b>thừa số nào bằng 0</b>.</div>`,
            say: "Nhận diện. Bài này thuộc dạng hai: tích hai ma trận mang tính chất đặc biệt, ở đây là tam giác trên. Dấu hiệu nhận ra: đề nói tích các ma trận dạng đặc biệt, như tam giác hoặc chéo, vẫn thuộc dạng đó. Hướng làm chung: viết phần tử c i k bằng tổng a i j nhân b j k, rồi chỉ ra trong mỗi số hạng, thừa số nào bằng không. Đây là mẹo nhìn nhanh của cả họ bài." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: chỉ số $c_{ik}$ — Ch. II §1.2, §2.3</span><span class="chip c2">Cách 2: theo cột — Ch. II tr. 32, Ch. III</span><span class="chip c3">Cách 3: không gian con bất biến — Ch. III, IV</span></div>`,
            say: "Bài này có ba cách. Cách một: dùng chỉ số, chứng minh c i k bằng không khi i lớn hơn k, chia hai trường hợp. Cách hai: nhìn theo cột, cột k của A B là tổ hợp tuyến tính các cột của A, dùng khái niệm của chương ba. Cách ba: dùng không gian con bất biến, dùng kiến thức chương ba và chương bốn. Ta chứng minh trọn vẹn bằng cả ba cách và so sánh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Ma trận tam giác, công thức tích, không gian con", scenes: [
        { title: "Ba công cụ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §1.2 — Ma trận tam giác trên</span>$A=(a_{ij})$ cấp $n$ là <b>tam giác trên</b> nếu $$a_{ij}=0\quad\text{khi } i>j.$$ Chỉ số thứ nhất là <b>dòng</b>, thứ hai là <b>cột</b>: $a_{31}$ ở dòng 3, cột 1 — dưới đường chéo.</div>`,
            say: "Nhắc lại lý thuyết. Mục một chấm hai: ma trận vuông A cấp n gọi là tam giác trên nếu a i j bằng không khi i lớn hơn j. Chỉ số đầu là dòng, chỉ số sau là cột. Ví dụ a ba một nằm ở dòng ba, cột một, ở dưới đường chéo, nên phải bằng không. Còn a một ba nằm ở dòng một, cột ba, ở trên đường chéo, nên tùy ý. Em vẽ nhanh một ma trận ba nhân ba để thấy phần dưới đường chéo là các ô cần bằng không." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — phần tử của tích</span>$$c_{ik}=\sum_{j=1}^{n}a_{ij}\,b_{jk}$$Với $B$ tam giác trên: $b_{jk}=0$ khi $j>k$.</div>`,
            say: "Công cụ thứ hai, mục hai chấm ba: c i k bằng tổng a i j nhân b j k, j chạy từ một đến n. Chú ý quy ước chỉ số của B: phần tử b j k nằm ở dòng j, cột k. Vì B tam giác trên nên b j k bằng không khi chỉ số dòng j lớn hơn chỉ số cột k. Hai điều kiện này, a i j bằng không khi i lớn hơn j, và b j k bằng không khi j lớn hơn k, là hai nguyên liệu của lời giải cách một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II tr. 32 và Ch. III</span>Cột $k$ của $AB=A\,b_k=\sum_j b_{jk}\,a^{(j)}$ ($a^{(j)}$ = cột $j$ của $A$) — <b>tổ hợp tuyến tính</b> các cột của $A$.</div><div class="box thm"><span class="lbl">Ch. III — không gian con</span>$V_k=\langle e_1,\dots,e_k\rangle=\{x:\ x_i=0\ \text{khi}\ i>k\}$.</div>`,
            say: "Hai công cụ cho cách hai và cách ba. Một: theo nhận xét trang ba mươi hai, cột k của A B bằng A nhân cột k của B, tức là tổ hợp tuyến tính các cột của A, hệ số là các phần tử của cột k của B. Hai: ở chương ba, V k là không gian con sinh bởi e một đến e k, gồm các vectơ có thành phần thứ i bằng không với mọi i lớn hơn k. Không gian con đóng với phép cộng và nhân số." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Chỉ số: c_ik = 0 khi i > k", title: "Chia hai trường hợp j < i và j ≥ i (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cố định $i>k$. Xét từng $j\in\{1,\dots,n\}$ và chỉ ra một trong hai thừa số $a_{ij}$ hoặc $b_{jk}$ bằng 0. Gợi ý: chia hai trường hợp $j\lt i$ và $j\ge i$.</div>`,
            say: "Cách một, dùng chỉ số. Em hãy dừng video và thử làm theo cách này trước. Cố định hai chỉ số i và k với i lớn hơn k. Xét từng chỉ số j từ một đến n và tìm xem trong hai thừa số a i j và b j k, thừa số nào bằng không. Gợi ý: chia hai trường hợp, j nhỏ hơn i, và j lớn hơn hoặc bằng i. Em thử viết xong rồi bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $C=AB=(c_{ik})$. Cần: $c_{ik}=0$ với mọi $i>k$.</span></div>$$c_{ik}=\sum_{j=1}^{n}a_{ij}\,b_{jk}$$`,
            say: "Bước một. Đặt C bằng A B, với phần tử c i k bằng tổng a i j nhân b j k. Để chứng minh C tam giác trên, ta phải chứng minh c i k bằng không với mọi cặp i, k thỏa i lớn hơn k. Cố định một cặp như vậy. Tổng có n số hạng; ta sẽ chứng minh từng số hạng a i j nhân b j k đều bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Thử với $n=3$, $i=3$, $k=2$</span>$$c_{32}=a_{31}b_{12}+a_{32}b_{22}+a_{33}b_{32}$$$a_{31}=0$ (vì $3>1$), $a_{32}=0$ (vì $3>2$), $b_{32}=0$ (vì $3>2$) ⇒ $c_{32}=0$.</div>`,
            say: "Trước khi chứng minh tổng quát, em thử một trường hợp cụ thể: n bằng ba, i bằng ba, k bằng hai. Phần tử c ba hai bằng a ba một nhân b một hai, cộng a ba hai nhân b hai hai, cộng a ba ba nhân b ba hai. Số hạng thứ nhất: a ba một bằng không vì ba lớn hơn một. Số hạng thứ hai: a ba hai bằng không vì ba lớn hơn hai. Số hạng thứ ba: b ba hai bằng không vì ba lớn hơn hai. Vậy c ba hai bằng không." },
          { html: R`<div class="box pf"><span class="lbl">Trường hợp 1: $j\lt i$</span>Thì $i>j$ nên $a_{ij}=0$ ($A$ tam giác trên). Số hạng $a_{ij}b_{jk}=0$.</div><div class="callout">Ở ví dụ: $j=1,2$ (đều nhỏ hơn $i=3$).</div>`,
            say: "Chứng minh tổng quát. Trường hợp một: chỉ số j nhỏ hơn i. Khi đó chỉ số dòng i lớn hơn chỉ số cột j, nên phần tử a i j nằm dưới đường chéo của A, và bằng không vì A tam giác trên. Vậy số hạng a i j nhân b j k bằng không, bất kể b j k là gì. Ở ví dụ cụ thể, hai số hạng đầu thuộc trường hợp này, với j bằng một và j bằng hai, đều nhỏ hơn i bằng ba." },
          { html: R`<div class="box pf"><span class="lbl">Trường hợp 2: $j\ge i$</span>Thì $j\ge i>k$, suy ra $j>k$ nên $b_{jk}=0$ ($B$ tam giác trên). Số hạng $a_{ij}b_{jk}=0$.</div><div class="callout">Ở ví dụ: $j=3$ ($\ge i=3$) và $b_{32}=0$.</div>`,
            say: "Trường hợp hai: chỉ số j lớn hơn hoặc bằng i. Vì i lớn hơn k, nên j lớn hơn hoặc bằng i, mà i lớn hơn k, suy ra j lớn hơn k. Khi đó phần tử b j k nằm ở dòng j, cột k với j lớn hơn k, tức là dưới đường chéo của B, nên bằng không vì B tam giác trên. Vậy số hạng a i j nhân b j k bằng không, bất kể a i j là gì. Ở ví dụ, số hạng thứ ba với j bằng ba thuộc trường hợp này." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Hai trường hợp $j\lt i$ và $j\ge i$ <b>phủ mọi</b> $j$. Mọi số hạng của tổng bằng 0 ⇒ $c_{ik}=0$ với $i>k$ ⇒ <b>$AB$ tam giác trên</b>. $\square$</div>`,
            say: "Kết luận. Hai trường hợp j nhỏ hơn i và j lớn hơn hoặc bằng i bao phủ mọi giá trị của j từ một đến n, không bỏ sót giá trị nào. Trong cả hai trường hợp số hạng đều bằng không, nên cả tổng c i k bằng không. Điều này đúng với mọi cặp i lớn hơn k, vậy A B là ma trận tam giác trên. Chỗ hay bị mất điểm là quên chỉ rõ rằng hai trường hợp bao phủ mọi j." },
          { html: R`<div class="box sum"><span class="lbl">Thêm 1 dòng: đường chéo</span>$c_{ii}=\sum_ja_{ij}b_{ji}$: $j\lt i$ ⇒ $a_{ij}=0$; $j>i$ ⇒ $b_{ji}=0$. Chỉ còn $j=i$: $$c_{ii}=a_{ii}b_{ii}.$$ Nhiều thừa số: quy nạp ⇒ tích nhiều ma trận tam giác trên vẫn là tam giác trên.</div>`,
            say: "Thêm một ý nhỏ để lấy điểm tối đa. Phần tử trên đường chéo c i i bằng tổng a i j nhân b j i. Nếu j nhỏ hơn i thì a i j bằng không. Nếu j lớn hơn i thì b j i bằng không, vì dòng j lớn hơn cột i. Chỉ còn j bằng i, nên c i i bằng a i i nhân b i i: đường chéo của tích bằng tích hai đường chéo. Với tích nhiều ma trận, dùng quy nạp: tích của p trừ một ma trận đầu là tam giác trên, nhân thêm một ma trận nữa vẫn tam giác trên." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Theo cột (tổ hợp tuyến tính)", title: "Cột k của AB chỉ dùng các cột 1..k của A (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cột $k$ của $B$ có dạng gì khi $B$ tam giác trên? Từ đó cột $k$ của $AB$ là tổ hợp của những cột nào của $A$?</div>`,
            say: "Cách hai, nhìn theo cột. Em hãy dừng video và thử làm theo cách này trước. Trước hết, vì B tam giác trên nên cột thứ k của B có dạng thế nào, các thành phần dưới dòng k ra sao? Từ đó cột k của A B, vốn là tổ hợp tuyến tính các cột của A với hệ số lấy từ cột k của B, chỉ dùng những cột nào của A? Em suy nghĩ rồi bấm tiếp.", wait: 90 },
          { html: R`$$b_k=\begin{pmatrix}b_{1k}\\\vdots\\b_{kk}\\0\\\vdots\\0\end{pmatrix}\qquad\Rightarrow\qquad \text{cột }k\text{ của }AB=\sum_{j=1}^{k}b_{jk}\,a^{(j)}$$`,
            say: "Bước một. Vì B tam giác trên nên b j k bằng không khi j lớn hơn k. Cột thứ k của B chỉ có các thành phần ở dòng một đến dòng k, từ dòng k cộng một trở xuống toàn là không. Theo nhận xét trang ba mươi hai, cột k của A B bằng tổng b j k nhân a j, trong đó a j là cột j của A. Các hệ số với j lớn hơn k bằng không, nên tổng chỉ chạy từ j bằng một đến j bằng k." },
          { html: R`<div class="box pf"><span class="lbl">Bước 2 — các cột $a^{(j)}$ với $j\le k$</span>$A$ tam giác trên ⇒ cột $a^{(j)}$ có thành phần $a_{ij}=0$ khi $i>j$. Vì $j\le k$ nên với $i>k$ ta có $i>k\ge j$ ⇒ $a_{ij}=0$.</div>`,
            say: "Bước hai. Xét một cột a j của A, với j nhỏ hơn hoặc bằng k. Vì A tam giác trên, thành phần thứ i của cột này, a i j, bằng không khi i lớn hơn j. Bây giờ lấy i lớn hơn k. Vì k lớn hơn hoặc bằng j nên i lớn hơn k lớn hơn hoặc bằng j, suy ra i lớn hơn j, nên a i j bằng không. Như vậy mọi cột đang tham gia tổng đều có thành phần thứ i bằng không khi i lớn hơn k." },
          { html: R`<div class="box sum"><span class="lbl">Bước 3 — kết luận</span>Tổ hợp tuyến tính của các vectơ có thành phần thứ $i$ bằng 0 thì cũng có thành phần thứ $i$ bằng 0. Vậy với $i>k$: $c_{ik}=\sum_{j\le k}b_{jk}\,a_{ij}=0$ ⇒ $AB$ tam giác trên. $\square$</div>`,
            say: "Bước ba. Tổ hợp tuyến tính của các vectơ mà thành phần thứ i của từng vectơ đều bằng không thì thành phần thứ i của tổ hợp cũng bằng không. Vậy với i lớn hơn k, thành phần thứ i của cột k của A B, chính là c i k, bằng tổng b j k nhân a i j, với j từ một đến k, và mỗi a i j bằng không. Do đó c i k bằng không với mọi i lớn hơn k, tức là A B tam giác trên." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ $n=3$, $k=2$</span>Cột 2 của $AB$ $=b_{12}\,a^{(1)}+b_{22}\,a^{(2)}$ ($b_{32}=0$). Cả $a^{(1)}=(a_{11},0,0)^T$ và $a^{(2)}=(a_{12},a_{22},0)^T$ đều có thành phần thứ 3 bằng 0 ⇒ $c_{32}=0$.</div>`,
            say: "Ví dụ cụ thể với n bằng ba, k bằng hai. Cột hai của A B bằng b một hai nhân cột một của A, cộng b hai hai nhân cột hai của A, vì b ba hai bằng không. Cột một của A có dạng a một một, không, không. Cột hai của A có dạng a một hai, a hai hai, không. Cả hai cột đều có thành phần thứ ba bằng không, nên tổ hợp của chúng cũng có thành phần thứ ba bằng không. Vậy c ba hai bằng không, đúng như cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Không gian con bất biến", title: "A V_k ⊂ V_k với mọi k (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng minh: $A$ tam giác trên $\iff AV_k\subset V_k$ với mọi $k$ (ở đây $V_k=\langle e_1,\dots,e_k\rangle$). Rồi suy ra $ABV_k\subset V_k$.</div>`,
            say: "Cách ba, dùng không gian con bất biến. Em hãy dừng video và thử làm theo cách này trước. Đặt V k là không gian con sinh bởi e một đến e k. Hãy chứng minh một ma trận tam giác trên khi và chỉ khi nó biến mỗi V k vào chính V k. Sau đó dùng điều này cho hai ma trận A và B để suy ra A B cũng biến mỗi V k vào chính nó. Em thử rồi bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$V_k=\{x:\ x_i=0\ \text{khi}\ i>k\}$: các vectơ chỉ có $k$ thành phần đầu.</span></div><div class="callout">$V_1\subset V_2\subset\cdots\subset V_n$. Ví dụ $n=3$: $V_2=\{(x_1,x_2,0)\}$.</div>`,
            say: "Bước một, hiểu V k. V k gồm các vectơ có thành phần thứ i bằng không với mọi i lớn hơn k, nghĩa là chỉ có k thành phần đầu là tùy ý. Các không gian này lồng nhau: V một nằm trong V hai, nằm trong V ba, và cứ thế. Ví dụ với n bằng ba, V hai gồm các vectơ dạng x một, x hai, không: mặt phẳng nằm ngang trong không gian ba chiều." },
          { html: R`<div class="box thm"><span class="lbl">Bổ đề</span>$A$ tam giác trên $\iff$ $Ae_k\in V_k$ với mọi $k$ $\iff$ $AV_k\subset V_k$ với mọi $k$.</div><div class="box pf">Vì $Ae_k$ = cột $k$ của $A$, và “cột $k$ có thành phần $i>k$ bằng 0” chính là $a_{ik}=0$ khi $i>k$.</div>`,
            say: "Bổ đề. A tam giác trên khi và chỉ khi A e k thuộc V k với mọi k, và khi và chỉ khi A biến V k vào V k với mọi k. Chứng minh: A e k là cột thứ k của A. Cột này thuộc V k nghĩa là thành phần thứ i bằng không khi i lớn hơn k, tức là a i k bằng không khi i lớn hơn k, đúng định nghĩa tam giác trên. Còn V k được sinh bởi e một đến e k, nên A biến V k vào V k khi và chỉ khi A e j thuộc V k với mọi j nhỏ hơn hoặc bằng k, vì V j nằm trong V k." },
          { html: R`<div class="box pf"><span class="lbl">Áp dụng cho $AB$</span>Lấy $x\in V_k$. $B$ tam giác trên ⇒ $Bx\in V_k$. $A$ tam giác trên ⇒ $A(Bx)\in V_k$. Vậy $$(AB)x=A(Bx)\in V_k\quad\forall x\in V_k.$$</div>`,
            say: "Áp dụng cho A B. Lấy một vectơ x tùy ý trong V k. Vì B tam giác trên, theo bổ đề B x vẫn thuộc V k. Vì A tam giác trên, theo bổ đề A nhân vectơ B x vẫn thuộc V k. Theo tính kết hợp, A B nhân x bằng A nhân, B x, nên cũng thuộc V k. Vậy A B biến mỗi V k vào chính nó, với mọi k." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$(AB)V_k\subset V_k$ với mọi $k$ ⇒ (bổ đề, chiều $\Leftarrow$) $AB$ tam giác trên. $\square$ Cách này tự mở rộng cho tích nhiều ma trận và cho ma trận tam giác dưới.</div>`,
            say: "Kết luận. A B biến mỗi V k vào chính nó với mọi k, nên theo bổ đề, chiều ngược lại, A B là ma trận tam giác trên. Ưu điểm của cách này là không cần viết chỉ số: nó tự mở rộng cho tích của nhiều ma trận, vì hợp của các phép biến V k vào chính nó vẫn biến V k vào chính nó. Nhược điểm là cần biết không gian con của chương ba và nghĩ ma trận như một phép biến đổi của chương bốn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chọn", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 chỉ số $c_{ik}$</td><td>Ch. II §1.2, §2.3</td><td>≈ 3 phút</td><td>🏆 mọi bài thi</td></tr><tr><td>2 theo cột</td><td>Ch. II tr. 32, Ch. III</td><td>≈ 3 phút</td><td>Thích tổ hợp tuyến tính</td></tr><tr><td>3 không gian con</td><td>Ch. III, IV</td><td>≈ 2 phút</td><td>Tích nhiều ma trận, đã học Ch. IV</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, dùng chỉ số, khoảng ba phút, chỉ cần kiến thức chương hai. Cách hai, theo cột, khoảng ba phút, cần thêm khái niệm tổ hợp tuyến tính của chương ba. Cách ba, không gian con bất biến, khoảng hai phút nếu đã nắm bổ đề, nhưng cần kiến thức chương ba và chương bốn. Với một bài thi chương hai, kiến thức chương hai là đủ." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> — lời giải chuẩn: viết $c_{ik}$, chia đúng hai trường hợp $j\lt i$ và $j\ge i$. Thêm một dòng $c_{ii}=a_{ii}b_{ii}$ để có điểm tối đa. Cách 2, 3 chỉ để hiểu sâu hoặc kiểm tra.</div>`,
            say: "Cho bài này, thầy chọn cách một. Đó là lời giải chuẩn, chỉ dùng kiến thức chương hai: viết c i k, chia đúng hai trường hợp j nhỏ hơn i và j lớn hơn hoặc bằng i. Thêm một dòng c i i bằng a i i nhân b i i để có điểm tối đa. Cách hai và cách ba chỉ dùng khi em muốn hiểu sâu hơn bản chất vì sao điều này đúng, hoặc để kiểm tra lại lập luận bằng một đường đi độc lập." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài “tích các ma trận đặc biệt”</span>① Viết rõ <b>định nghĩa bằng chỉ số</b> của dạng đặc biệt. ② Viết $c_{ik}=\sum_ja_{ij}b_{jk}$. ③ Chỉ ra <b>thừa số nào bằng 0</b>, chia trường hợp theo $j$ so với $i$, $k$. ④ Kết luận với “mọi” $i,k$.</div>`,
            say: "Quy tắc chung cho bài tích các ma trận đặc biệt. Một: viết rõ định nghĩa bằng chỉ số của dạng đặc biệt, ở đây a i j bằng không khi i lớn hơn j. Hai: viết công thức c i k bằng tổng a i j nhân b j k. Ba: chỉ ra thừa số nào bằng không, chia trường hợp theo vị trí của j so với i và k. Bốn: kết luận cho mọi i và k. Quy tắc này dùng được cho ma trận tam giác dưới, ma trận chéo, ma trận đối xứng đặc biệt." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại bằng ví dụ nhỏ và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: cấp 2</span>$$\begin{pmatrix}a&b\\0&d\end{pmatrix}\begin{pmatrix}p&q\\0&s\end{pmatrix}=\begin{pmatrix}ap&aq+bs\\0&ds\end{pmatrix}$$Phần tử $(2,1)$ bằng $0\cdot p+d\cdot0=0$; đường chéo $ap$, $ds$ ✔.</div>`,
            say: "Mẹo thử lại hai mươi giây: kiểm tra với ma trận cấp hai tổng quát. Ma trận a, b, không, d nhân ma trận p, q, không, s. Phần tử ở dòng hai cột một bằng không nhân p cộng d nhân không, bằng không. Dòng một cột một bằng a p. Dòng một cột hai bằng a q cộng b s. Dòng hai cột hai bằng d s. Ma trận kết quả có không ở góc dưới trái, và đường chéo là a p và d s, đúng như công thức c i i bằng a i i nhân b i i." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại cấp 3 bằng số</span>$$\begin{pmatrix}1&2&3\\0&4&5\\0&0&6\end{pmatrix}\begin{pmatrix}7&8&9\\0&1&2\\0&0&3\end{pmatrix}=\begin{pmatrix}7&10&22\\0&4&23\\0&0&18\end{pmatrix}$$Đường chéo: $1\cdot7$, $4\cdot1$, $6\cdot3$ ✔.</div>`,
            say: "Thử lại cấp ba bằng số. Nhân hai ma trận tam giác trên, ma trận thứ nhất một, hai, ba; không, bốn, năm; không, không, sáu, ma trận thứ hai bảy, tám, chín; không, một, hai; không, không, ba. Kết quả bảy, mười, hai mươi hai; không, bốn, hai mươi ba; không, không, mười tám. Ba phần tử dưới đường chéo đều bằng không. Đường chéo: một nhân bảy bằng bảy, bốn nhân một bằng bốn, sáu nhân ba bằng mười tám. Khớp công thức." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: tam giác trên × tam giác <u>dưới</u></span>$\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&0\\1&1\end{pmatrix}=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ — <b>không</b> tam giác. Điều chứng minh cần cả hai thừa số cùng là tam giác <b>trên</b>.</div>`,
            say: "Bẫy kiến thức. Kết quả chỉ đúng khi cả hai thừa số cùng là tam giác trên. Nếu nhân tam giác trên với tam giác dưới thì không còn đúng. Ví dụ một, một, không, một nhân một, không, một, một bằng hai, một, một, một, ma trận này có phần tử dưới đường chéo bằng một, không phải tam giác. Phản ví dụ này cũng cho em thấy chỗ nào trong chứng minh cần dùng giả thiết của cả A lẫn B." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khi viết bài</span>• Chỉ xét trường hợp $j\lt i$ mà quên $j\ge i$.<br>• Nhầm chiều: “dưới đường chéo” là $i>k$, không phải $i\lt k$.<br>• Chỉ kiểm cấp 2 rồi kết luận (ví dụ không phải chứng minh).<br>• Quên nói đúng cho mọi cặp $i>k$ cố định.</div>`,
            say: "Các bẫy khi viết bài. Một: chỉ xét trường hợp j nhỏ hơn i mà quên trường hợp j lớn hơn hoặc bằng i, lập luận thiếu một nửa. Hai: nhầm chiều bất đẳng thức, phần dưới đường chéo là chỉ số dòng i lớn hơn chỉ số cột k. Ba: thử với ma trận cấp hai rồi kết luận, ví dụ số không phải chứng minh. Bốn: quên nói rằng lập luận đúng với mọi cặp i lớn hơn k được cố định ngay từ đầu." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 9", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Với $i>k$, mỗi số hạng $a_{ij}b_{jk}$ của $c_{ik}$ có thừa số bằng 0: $a_{ij}=0$ nếu $j\lt i$; $b_{jk}=0$ nếu $j\ge i$ (vì $j>k$). Vậy $AB$ tam giác trên, và $c_{ii}=a_{ii}b_{ii}$.</div>`,
            say: "Tóm tắt bài chín. Với i lớn hơn k, mỗi số hạng a i j nhân b j k của c i k đều có một thừa số bằng không: a i j bằng không nếu j nhỏ hơn i, còn b j k bằng không nếu j lớn hơn hoặc bằng i, vì lúc đó j lớn hơn k. Vậy A B là ma trận tam giác trên, và phần tử đường chéo c i i bằng a i i nhân b i i. Ba cách là ba cách nhìn: theo chỉ số, theo cột, và theo không gian con bất biến." },
          { html: R`<div class="callout">🎯 Đề thi: viết $c_{ik}=\sum_j a_{ij}b_{jk}$, cố định $i>k$, <b>chia hai trường hợp</b> $j\lt i$ và $j\ge i$, chỉ ra thừa số bằng 0. Thử lại bằng ma trận cấp 2.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Viết c i k bằng tổng a i j nhân b j k. Cố định i lớn hơn k. Chia hai trường hợp j nhỏ hơn i và j lớn hơn hoặc bằng i, chỉ ra thừa số bằng không ở mỗi trường hợp. Kết luận cho mọi cặp i, k. Có thời gian thì thử lại bằng ma trận cấp hai tổng quát. Em nên tự viết lại lời giải không nhìn video, rồi đối chiếu với cách một." }
        ]}
      ]}
    ]
  };
})();
