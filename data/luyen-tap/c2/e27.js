/* Video giải bài — Chương 2, e27: Bài 27 — Giáo trình (biểu diễn Ax = b; tương thích ⇔ rank A = rank (A|b); số tham số n − rank A) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e27"] = {
    id: "g-e27", title: "Bài 27 — chứng minh hệ tuyến tính viết được dạng Ax bằng b, điều kiện tương thích theo hạng và số tham số của tập nghiệm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 27 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh mọi hệ phương trình tuyến tính $m$ phương trình, $n$ ẩn đều viết được dưới dạng $Ax=b$ ($A$ cấp $m\times n$, $x$ là cột các biến, $b$ là cột vế phải).<br>Suy ra: hệ <b>tương thích</b> ⇔ $\operatorname{rank}A=\operatorname{rank}(A\mid b)$. Khi đó tập nghiệm phụ thuộc $s=n-\operatorname{rank}A$ tham số.</div>`,
            say: "Chào em. Đây là video giải bài hai mươi bảy chương hai, một bài lý thuyết, tức là bài chứng minh. Đề gồm ba yêu cầu nối nhau. Thứ nhất, chứng minh mọi hệ m phương trình, n ẩn đều viết được dưới dạng A x bằng b. Thứ hai, suy ra hệ tương thích, nghĩa là có nghiệm, khi và chỉ khi hạng của A bằng hạng của ma trận mở rộng A gạch b. Thứ ba, khi đó tập nghiệm phụ thuộc n trừ hạng của A tham số." },
          { html: R`<div class="chips"><span class="chip c1">(i) Biểu diễn $Ax=b$</span><span class="chip c2">(ii) Tương thích ⇔ $\operatorname{rank}A=\operatorname{rank}(A\mid b)$</span><span class="chip c3">(iii) $s=n-\operatorname{rank}A$ tham số</span></div><div class="callout">“Tương thích” = <b>có ít nhất một nghiệm</b>. Phải chứng minh <b>cả hai chiều</b> của “⇔”.</div>`,
            say: "Thầy gạch chân ba phần: phần i là biểu diễn ma trận, phần ii là điều kiện tương thích theo hạng, phần iii là số tham số. Em nhớ tương thích nghĩa là có ít nhất một nghiệm. Và chữ khi và chỉ khi ở phần hai đòi hỏi chứng minh cả hai chiều: có nghiệm thì hai hạng bằng nhau, và hai hạng bằng nhau thì có nghiệm. Đây là định lý Kronecker Capelli." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Bài lý thuyết: một ý chính, hai cách trình bày", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: số nghiệm theo hạng</span><span class="chip c2">Bài <b>lý thuyết</b>: chứng minh</span></div><div class="callout">Khác bài tính toán: ở đây <b>không có nhiều cách giải khác hẳn nhau</b>. Chỉ có <b>một ý chính</b>; điều khác là <b>trình bày</b> bằng công cụ của chương nào.</div>`,
            say: "Nhận diện. Bài này thuộc dạng mười một, số nghiệm theo hạng, nhưng là bài lý thuyết. Thầy nói thẳng: khác với bài tính toán, bài chứng minh này không có nhiều cách giải khác hẳn nhau. Nó chỉ có một ý chính. Cái khác nhau giữa các cách là em trình bày ý chính đó bằng công cụ của chương nào. Thầy sẽ bày hai cách trình bày để em chọn." },
          { html: R`<div class="box sum"><span class="lbl">Ý chính duy nhất</span>Thêm cột $b$ vào $A$ chỉ có thể: <b>không đổi hạng</b> (⇒ có nghiệm) hoặc <b>tăng hạng đúng 1</b> (⇒ có phương trình $0=c\neq0$ ⇒ vô nghiệm).</div>`,
            say: "Ý chính là thế này. Khi thêm cột b vào ma trận A, hạng chỉ có hai khả năng: hoặc không đổi, khi đó hệ có nghiệm, hoặc tăng đúng một, khi đó xuất hiện phương trình không bằng một số khác không, hệ vô nghiệm. Mọi cách chứng minh đều quy về ý này." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Qua dạng bậc thang của $(A\mid b)$ 🏆</span><span class="chip c2">Cách 2: Không gian cột + định lý số chiều</span></div><div class="callout">Cách 1 chỉ cần Ch. II. Cách 2 cần Ch. III–IV.</div>`,
            say: "Hai cách trình bày. Cách một, qua dạng bậc thang của ma trận mở rộng, chỉ cần kiến thức chương hai, đúng chương đang học. Cách hai, qua không gian cột và định lý số chiều, cần kiến thức chương ba và chương bốn; cách này ngắn và đẹp, nhưng chỉ dùng được nếu đề thi cho phép dùng các chương sau." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho hai cách", scenes: [
        { title: "Nhân ma trận, bậc thang, hạng, số chiều", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — Nhân ma trận</span>$(AB)_{ik}=\sum_j a_{ij}b_{jk}$: <b>dòng $i$ của $A$ nhân cột $k$ của $B$</b>.<br>Với $B=x$ là một cột: $(Ax)_i=a_{i1}x_1+\cdots+a_{in}x_n$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục hai chấm ba, nhân ma trận. Phần tử dòng i, cột k của tích A B là tổng các tích a i j nhân b j k, tức là dòng i của A nhân với cột k của B. Khi B chỉ là một cột x, thì phần tử thứ i của A x bằng a i một nhân x một, cộng, và cứ thế, cộng a i n nhân x n." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.3–3.4, §2.8–2.9 — Gauss và hạng</span>• Biến đổi sơ cấp trên dòng của $(A\mid b)$ cho hệ <b>tương đương</b> (cùng tập nghiệm).<br>• Khử Gauss đưa $A$ về bậc thang $A'$; $\operatorname{rank}A=$ số dòng khác 0 của $A'$.</div>`,
            say: "Lý thuyết thứ hai, chương hai các mục ba chấm ba, ba chấm bốn, hai chấm tám và hai chấm chín. Biến đổi sơ cấp trên dòng của ma trận mở rộng cho ra một hệ tương đương, nghĩa là cùng tập nghiệm. Thuật toán Gauss đưa ma trận A về dạng bậc thang A phẩy, và hạng của A bằng số dòng khác không của A phẩy." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5–3.6 — Thế ngược</span>Bậc thang có $r$ dòng khác 0 ⇒ $r$ ẩn ứng với cột trụ; $n-r$ ẩn còn lại là <b>biến tự do</b>; giải ngược từ phương trình cuối lên.</div>`,
            say: "Lý thuyết thứ ba, chương hai mục ba chấm năm và ba chấm sáu. Với ma trận bậc thang có r dòng khác không, có r cột trụ, tương ứng r ẩn trụ. Các ẩn còn lại, n trừ r ẩn, gọi là biến tự do. Ta giải ngược từ phương trình cuối lên, mỗi ẩn trụ biểu diễn được theo các biến tự do." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.6 · Ch. IV §1.3, §2.4 — cho Cách 2</span>• $\operatorname{rank}A=\dim L(\text{các cột của }A)$.<br>• $\operatorname{Im}L_A=L(\text{cột})$; $\operatorname{Ker}L_A=\{x:Ax=0\}$.<br>• $\dim\operatorname{Im}+\dim\operatorname{Ker}=n$.</div>`,
            say: "Lý thuyết thứ tư, chỉ cho cách hai. Chương ba mục hai chấm sáu và chương bốn mục hai chấm bốn: hạng của ma trận bằng số chiều của không gian sinh bởi các cột. Chương bốn mục một chấm ba: ảnh của ánh xạ nhân với A là không gian sinh bởi các cột, nhân là tập nghiệm của A x bằng không, và định lý số chiều nói số chiều ảnh cộng số chiều nhân bằng n." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Qua dạng bậc thang của (A|b)", title: "Ch. II §3.2, §3.5–3.6 (≈ 8 phút)", scenes: [
        { title: "Phần (i): biểu diễn ma trận", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết hệ tổng quát, đặt $A$, $x$, $b$, rồi so sánh <b>dòng $i$ của $Ax$</b> với vế trái phương trình $i$.</div>`,
            say: "Cách một, qua dạng bậc thang. Em hãy dừng video và thử làm theo cách này trước. Với phần i, viết hệ tổng quát m phương trình n ẩn, đặt ma trận A, cột x, cột b, rồi so sánh dòng thứ i của tích A x với vế trái của phương trình thứ i. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ tổng quát $m$ phương trình, $n$ ẩn</span></div>$$a_{i1}x_1+a_{i2}x_2+\cdots+a_{in}x_n=b_i$$<div class="callout">Với $i=1,2,\dots,m$.</div>`,
            say: "Bước một. Hệ tổng quát có m phương trình, phương trình thứ i, với i chạy từ một đến m, là a i một nhân x một, cộng a i hai nhân x hai, cộng, đến, cộng a i n nhân x n, bằng b i. Các số a i j là hệ số, b i là vế phải." },
          { html: R`<div class="step"><b class="n">2</b><span>Đặt $A$, $x$, $b$</span></div>$$A=(a_{ij})\in Mat_K(m,n)$$$$x=\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}$$$$b=\begin{pmatrix}b_1\\\vdots\\b_m\end{pmatrix}$$`,
            say: "Bước hai. Đặt A là ma trận m dòng n cột có phần tử dòng i cột j là a i j. Đặt x là cột gồm các ẩn x một đến x n, và b là cột gồm các vế phải b một đến b m. Số cột của A bằng n, bằng số dòng của x, nên tích A x xác định, là một cột m phần tử." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng $i$ của $Ax$ (dòng × cột, §2.3)</span></div>$$(Ax)_i=a_{i1}x_1+a_{i2}x_2+\cdots+a_{in}x_n$$<div class="callout">Chính là <b>vế trái</b> của phương trình thứ $i$.</div>`,
            say: "Bước ba. Theo quy tắc dòng nhân cột, phần tử thứ i của A x bằng a i một nhân x một, cộng, đến, cộng a i n nhân x n. Đây chính xác là vế trái của phương trình thứ i của hệ." },
          { html: R`<div class="step"><b class="n">4</b><span>Hai cột bằng nhau ⇔ từng phần tử bằng nhau</span></div>$$Ax=b\iff(Ax)_i=b_i\ \ (i=1,\dots,m)$$<div class="callout">⇔ cả $m$ phương trình của hệ. Vậy <b>hệ ⇔ $Ax=b$</b>. Xong (i).</div>`,
            say: "Bước bốn. Hai cột bằng nhau khi và chỉ khi các phần tử cùng vị trí bằng nhau. Vậy A x bằng b khi và chỉ khi với mọi i, vế trái phương trình i bằng b i, tức là cả m phương trình của hệ đều thỏa. Do đó hệ tương đương với A x bằng b. Phần i xong. Em nhớ ghi thêm ma trận mở rộng A gạch b chứa toàn bộ thông tin của hệ." }
        ]},
        { title: "Phần (ii): tương thích ⇔ hạng bằng nhau", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — phần (ii)</span>Khử Gauss $(A\mid b)\to(A'\mid b')$. Xét các dòng $i\gt r$: hai khả năng của $b'_i$ cho hạng $(A\mid b)$ là bao nhiêu?</div>`,
            say: "Phần ii, đây là trọng tâm. Em hãy dừng video và thử làm trước. Khử Gauss ma trận mở rộng thành A phẩy gạch b phẩy, gọi r là hạng của A. Xét các dòng từ r cộng một trở xuống, vế phải b phẩy i có hai khả năng. Với mỗi khả năng, hãy tính hạng của ma trận mở rộng và kết luận hệ có nghiệm hay không.", wait: 120 },
          { html: R`<div class="step"><b class="n">5</b><span>Khử Gauss: $(A\mid b)\to(A'\mid b')$</span></div><div class="callout">Hệ mới <b>tương đương</b> (Mệnh đề 3.3). $A'$ bậc thang có $r=\operatorname{rank}A$ dòng khác 0.</div>`,
            say: "Bước năm. Dùng các biến đổi sơ cấp trên dòng, đưa ma trận mở rộng A gạch b về dạng A phẩy gạch b phẩy, trong đó A phẩy là bậc thang. Theo mệnh đề ba chấm ba, hệ mới tương đương hệ cũ, nên ta xét nghiệm trên hệ mới. A phẩy có r dòng khác không, và r chính là hạng của A." },
          { html: R`<div class="step"><b class="n">6</b><span>Các dòng $i\gt r$ của $A'$ toàn 0</span></div>$$\text{dòng }i\gt r\text{ của }(A'\mid b'):\quad(0\ \ 0\cdots0\mid b'_i)$$<div class="callout">Ứng với phương trình $0=b'_i$.</div>`,
            say: "Bước sáu. Từ dòng r cộng một đến dòng m, A phẩy toàn số không. Vậy dòng i của ma trận mở rộng mới có dạng không, không, đến không, gạch, b phẩy i. Phương trình tương ứng là không bằng b phẩy i. Mọi chuyện nằm ở việc các số b phẩy i này bằng không hay khác không." },
          { html: R`<div class="step"><b class="n">7</b><span>Trường hợp A: có $b'_i\neq0$ với $i\gt r$</span></div><div class="callout">Phương trình $0=b'_i\neq0$ vô lý ⇒ <b>vô nghiệm</b>.</div>$$\operatorname{rank}(A\mid b)=r+1$$`,
            say: "Trường hợp A, có một số b phẩy i khác không với i lớn hơn r. Phương trình không bằng b phẩy i khác không là vô lý, nên hệ vô nghiệm. Về hạng: ngoài r dòng khác không của A phẩy còn thêm dòng không, đến không, gạch, b phẩy i khác không, nên ma trận mở rộng có r cộng một dòng khác không, hạng r cộng một." },
          { html: R`<div class="step"><b class="n">8</b><span>Nếu có nhiều $b'_i\neq0$</span></div><div class="callout">Trừ bớt: $D_{i'}-\dfrac{b'_{i'}}{b'_i}D_i$ ⇒ chỉ còn <b>một</b> dòng $(0\cdots0\mid b'_i)$: vẫn bậc thang, <b>đúng $r+1$</b> dòng khác 0.</div>`,
            say: "Bước tám, một chi tiết nhỏ nhưng quan trọng. Nếu có nhiều dòng i với b phẩy i khác không, các dòng đó đều có tất cả hệ số bằng không và cùng có phần tử khác không ở cột cuối. Ta lấy dòng i phẩy trừ b phẩy i phẩy chia b phẩy i nhân dòng i, để chỉ còn một dòng như thế. Vẫn là bậc thang, và có đúng r cộng một dòng khác không, hạng bằng r cộng một." },
          { html: R`<div class="step"><b class="n">9</b><span>Trường hợp B: $b'_{r+1}=\cdots=b'_m=0$</span></div><div class="callout">Các dòng $i\gt r$ là $0=0$ ⇒ <b>bỏ được</b>. $(A'\mid b')$ có đúng $r$ dòng khác 0 ⇒ $\operatorname{rank}(A\mid b)=r$.</div>`,
            say: "Trường hợp B, mọi b phẩy i với i lớn hơn r đều bằng không. Khi đó các dòng từ r cộng một trở xuống là không bằng không, luôn đúng, ta bỏ được. Ma trận mở rộng chỉ còn r dòng khác không, nên hạng của A gạch b bằng r. Ta sẽ thấy ở phần iii rằng hệ có nghiệm." },
          { html: R`<div class="step"><b class="n">10</b><span>Hai trường hợp loại trừ nhau và vét hết</span></div><table class="mini"><tr><td><b>Trường hợp</b></td><td><b>$\operatorname{rank}(A\mid b)$</b></td><td><b>Nghiệm</b></td></tr><tr><td>A: có $b'_i\neq0$</td><td>$r+1$</td><td>vô nghiệm</td></tr><tr><td>B: mọi $b'_i=0$</td><td>$r$</td><td>có nghiệm</td></tr></table>`,
            say: "Bước mười. Hai trường hợp loại trừ nhau và vét hết mọi khả năng. Trường hợp A, hạng của ma trận mở rộng bằng r cộng một, hệ vô nghiệm. Trường hợp B, hạng bằng r, hệ có nghiệm. Vậy hạng của A gạch b chỉ có thể bằng r hoặc r cộng một, và hệ có nghiệm khi và chỉ khi hạng của A gạch b bằng r, tức bằng hạng của A. Đây là cả hai chiều của khi và chỉ khi." }
        ]},
        { title: "Phần (iii): số tham số", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">11</b><span>Hệ tương thích (TH B): $r$ ẩn trụ, $n-r$ biến tự do</span></div><div class="callout">Cột trụ ứng với $r$ ẩn; $n-r$ ẩn còn lại gán <b>giá trị tùy ý</b> $t_1,\dots,t_{n-r}$.</div>`,
            say: "Phần iii. Giả sử hệ tương thích, tức trường hợp B. Ma trận bậc thang có r dòng khác không, nên có đúng r cột trụ, ứng với r ẩn trụ. Còn lại n trừ r ẩn là biến tự do, ta cho chúng nhận giá trị tùy ý, gọi là t một đến t n trừ r." },
          { html: R`<div class="step"><b class="n">12</b><span>Thế ngược từ dòng cuối lên</span></div><div class="callout">Mỗi dòng khác 0 có trụ $\neq0$ ⇒ <b>giải ra duy nhất</b> ẩn trụ theo các ẩn đứng sau nó (đã biết). Vậy $r$ ẩn trụ được xác định bởi $t_1,\dots,t_{n-r}$.</div>`,
            say: "Thế ngược từ dòng cuối khác không lên trên. Mỗi dòng có hệ số trụ khác không, nên ta giải ra được duy nhất ẩn trụ của dòng đó theo các ẩn đứng sau, mà các ẩn này đã biết là biến tự do hoặc ẩn trụ đã tính. Vậy r ẩn trụ hoàn toàn xác định bởi n trừ r tham số t, và với mọi bộ tham số ta đều được một nghiệm." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận (iii)</span>Tập nghiệm phụ thuộc đúng $s=n-r=n-\operatorname{rank}A$ tham số.<br>$s=0$: nghiệm duy nhất; $s\ge1$: vô số nghiệm.</div>`,
            say: "Kết luận phần iii. Khi hệ tương thích, nghiệm phụ thuộc đúng n trừ r tham số, tức n trừ hạng của A. Nếu n trừ r bằng không thì nghiệm duy nhất. Nếu n trừ r lớn hơn hoặc bằng một thì có vô số nghiệm. Em nhớ số tham số là số ẩn trừ hạng, không phải số phương trình trừ hạng." }
        ]},
        { title: "Minh họa bằng số", kind: "practice", steps: [
          { html: R`<div class="box ex"><span class="lbl">Ví dụ TH A (vô nghiệm)</span>$$\begin{cases}x_1+x_2=1\\2x_1+2x_2=3\end{cases}$$<div class="callout">$D_2-2D_1$:</div>$$\left(\begin{array}{cc|c}1&1&1\\0&0&1\end{array}\right)$$⇒ dòng 2: $0=1$.</div><div class="callout">$\operatorname{rank}A=1$, $\operatorname{rank}(A\mid b)=2$ ⇒ vô nghiệm ✔.</div>`,
            say: "Minh họa bằng số, trường hợp A. Hệ x một cộng x hai bằng một, và hai x một cộng hai x hai bằng ba. Lấy dòng hai trừ hai lần dòng một, ta được dòng không, không, gạch, một, tức phương trình không bằng một, vô lý. Hạng của A bằng một, hạng của A gạch b bằng hai, hai hạng khác nhau, hệ vô nghiệm đúng như định lý." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ TH B (có nghiệm)</span>$$\begin{cases}x_1+x_2+x_3=3\\2x_1+x_2+3x_3=5\end{cases}$$<div class="callout">$D_2-2D_1$:</div>$$\left(\begin{array}{ccc|c}1&1&1&3\\0&-1&1&-1\end{array}\right)$$</div><div class="callout">$r=2=\operatorname{rank}(A\mid b)$, $n=3$ ⇒ $s=3-2=1$ tham số.</div>`,
            say: "Trường hợp B. Hệ x một cộng x hai cộng x ba bằng ba, và hai x một cộng x hai cộng ba x ba bằng năm. Lấy dòng hai trừ hai lần dòng một, được không, trừ một, một, gạch, trừ một. Ma trận bậc thang có hai dòng khác không, hạng của A và của A gạch b cùng bằng hai. Số ẩn n bằng ba, nên số tham số s bằng ba trừ hai, bằng một." },
          { html: R`<div class="step"><b class="n">·</b><span>Giải: $x_3=t$ tự do</span></div>$$x_2=1+t$$$$x_1=3-x_2-x_3=2-2t$$<div class="callout">Nghiệm $(2-2t,\ 1+t,\ t)$. Thử $t=0$: $2+1+0=3$ ✔, $4+1+0=5$ ✔.</div>`,
            say: "Giải ra. Từ dòng hai, trừ x hai cộng x ba bằng trừ một, nên x hai bằng một cộng x ba. Đặt x ba bằng t, thì x hai bằng một cộng t. Thế vào phương trình một, x một bằng ba trừ x hai trừ x ba, bằng hai trừ hai t. Nghiệm phụ thuộc đúng một tham số t. Thử t bằng không: hai cộng một cộng không bằng ba, bốn cộng một cộng không bằng năm, đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Qua không gian cột và định lý số chiều", title: "Ch. III §2.6 · Ch. IV §1.3, §2.4 (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $Ax$ theo các <b>cột</b> của $A$. Hệ có nghiệm ⇔ $b$ thuộc không gian gì? Rồi dùng định lý số chiều cho (iii).</div>`,
            say: "Cách hai, qua không gian cột. Em hãy dừng video và thử làm theo cách này trước. Phần i làm như cách một. Hãy viết tích A x theo các cột của A, suy ra hệ có nghiệm khi và chỉ khi b thuộc không gian nào, rồi so hạng. Với phần iii, dùng định lý số chiều của chương bốn. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Viết $Ax$ theo các cột $A_1,\dots,A_n$</span></div>$$Ax=x_1A_1+x_2A_2+\cdots+x_nA_n$$<div class="callout">Nhận xét tr. 32 (Ch. II §2.3): $Ax$ là <b>tổ hợp tuyến tính của các cột</b> với hệ số $x_j$.</div>`,
            say: "Bước một. Gọi A một đến A n là các cột của A. Từ quy tắc nhân ma trận, A x bằng x một nhân cột A một, cộng x hai nhân cột A hai, cộng, đến, cộng x n nhân cột A n. Nghĩa là A x là một tổ hợp tuyến tính của các cột của A, với các hệ số chính là các ẩn." },
          { html: R`<div class="step"><b class="n">2</b><span>Có nghiệm ⇔ $b$ là tổ hợp của các cột</span></div>$$\exists x:\ Ax=b\iff b\in L(A_1,\dots,A_n)$$<div class="callout">Ch. III: $L(\cdot)$ là không gian sinh = tập mọi tổ hợp tuyến tính.</div>`,
            say: "Bước hai. Hệ A x bằng b có nghiệm khi và chỉ khi tồn tại các số x một đến x n để tổ hợp tuyến tính của các cột bằng b, tức là b thuộc không gian sinh bởi các cột của A. Đây chỉ là đọc lại định nghĩa của không gian sinh, chương ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$b\in L(A_1..A_n)$ ⇔ thêm $b$ không đổi không gian</span></div>$$L(A_1,\dots,A_n)=L(A_1,\dots,A_n,b)$$<div class="callout">$\subset$ luôn đúng. $\supset$ ⇔ $b\in L(A_1..A_n)$ (vì $L$ là không gian con bé nhất chứa các vectơ đó).</div>`,
            say: "Bước ba. Không gian sinh của các cột A một đến A n luôn nằm trong không gian sinh của các cột đó cộng thêm b. Hai không gian bằng nhau khi và chỉ khi b thuộc không gian đầu, vì không gian sinh là không gian con bé nhất chứa các vectơ sinh. Vậy hệ có nghiệm khi và chỉ khi thêm b vào không làm không gian cột lớn lên." },
          { html: R`<div class="step"><b class="n">4</b><span>Bằng nhau ⇔ cùng số chiều</span></div>$$\operatorname{rank}A=\dim L(A_1,\dots,A_n)$$$$\operatorname{rank}(A\mid b)=\dim L(A_1,\dots,A_n,b)$$<div class="callout">Không gian nhỏ $\subset$ không gian lớn: <b>bằng nhau ⇔ cùng số chiều</b> ⇔ $\operatorname{rank}A=\operatorname{rank}(A\mid b)$.</div>`,
            say: "Bước bốn. Hạng của ma trận bằng số chiều không gian sinh bởi các cột, chương ba mục hai chấm sáu. Một không gian con nằm trong một không gian hữu hạn chiều khác thì hai không gian bằng nhau khi và chỉ khi cùng số chiều. Vậy có nghiệm khi và chỉ khi hạng của A bằng hạng của A gạch b. Phần ii xong, cả hai chiều cùng lúc." },
          { html: R`<div class="step"><b class="n">5</b><span>(iii) Tập nghiệm $=x_0+\operatorname{Ker}L_A$</span></div>$$Ax=b\iff A(x-x_0)=0$$$$S_b=x_0+\{x':\ Ax'=0\}$$<div class="callout">$x_0$ là một nghiệm riêng ($Ax_0=b$), tồn tại vì hệ tương thích.</div>`,
            say: "Bước năm, phần iii. Giả sử hệ tương thích, và x không là một nghiệm riêng. Khi đó A x bằng b tương đương A nhân x trừ x không bằng không. Vậy mọi nghiệm có dạng x không cộng x phẩy, với x phẩy thuộc tập nghiệm của hệ thuần nhất A x phẩy bằng không, chính là nhân của ánh xạ nhân với A." },
          { html: R`<div class="step"><b class="n">6</b><span>Định lý số chiều (Ch. IV §1.3)</span></div>$$\dim\operatorname{Im}+\dim\operatorname{Ker}=n$$$$\operatorname{Im}L_A=L(A_1..A_n)\ \Rightarrow\ \dim\operatorname{Im}=\operatorname{rank}A$$$$\Rightarrow\ \dim\operatorname{Ker}=n-\operatorname{rank}A$$`,
            say: "Bước sáu. Định lý số chiều chương bốn: số chiều của ảnh cộng số chiều của nhân bằng n. Ảnh của ánh xạ nhân với A là không gian sinh bởi các cột, nên số chiều của ảnh bằng hạng của A. Suy ra số chiều của nhân bằng n trừ hạng của A." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>Chọn cơ sở $v_1,\dots,v_s$ của $\operatorname{Ker}$, $s=n-\operatorname{rank}A$: mọi nghiệm là $x=x_0+t_1v_1+\cdots+t_sv_s$ ⇒ đúng $s$ tham số. Cách 2 ≈ 4 phút.</div>`,
            say: "Kết luận cách hai. Chọn một cơ sở v một đến v s của nhân, với s bằng n trừ hạng A. Mọi nghiệm viết được duy nhất dưới dạng x không cộng t một v một, cộng, đến, cộng t s v s. Vậy tập nghiệm phụ thuộc đúng s tham số. Cách hai ngắn hơn, khoảng bốn phút, nhưng dựa vào kiến thức chương ba và chương bốn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Bậc thang $(A\mid b)$</td><td>Ch. II §3.2–3.6</td><td>≈ 8 phút</td><td>🏆 Thi Ch. II</td></tr><tr><td>2 Không gian cột + số chiều</td><td>Ch. III–IV</td><td>≈ 4 phút</td><td>Được dùng chương sau</td></tr></table>`,
            say: "Bảng so sánh. Cách một, qua dạng bậc thang, dùng chương hai, khoảng tám phút, chọn khi thi chương hai vì chỉ dùng đúng công cụ của chương. Cách hai, qua không gian cột và số chiều, dùng chương ba và chương bốn, khoảng bốn phút, chọn khi đề thi cho phép dùng kiến thức các chương sau. Thầy nhắc lại: đây là hai cách trình bày của cùng một ý chính, không phải hai cách giải khác hẳn nhau." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: dùng đúng công cụ Ch. II, trình bày <b>đủ ba phần</b> (i), (ii) hai chiều, (iii).</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Bài “chứng minh” ở Ch. II ⇒ <b>khử Gauss</b> và so sánh <b>dòng khác 0</b> của $A'$ với $(A'\mid b')$.</div>`,
            say: "Cho bài này, thầy khuyên cách một, trình bày đủ ba phần: biểu diễn, điều kiện tương thích với đủ hai chiều, và số tham số. Quy tắc chung cho các bài chứng minh ở chương hai về hệ phương trình: khử Gauss, rồi so sánh số dòng khác không của A phẩy với của A phẩy gạch b phẩy. Cách hai là phương án dự phòng khi đề cho phép dùng chương sau." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại trong 10–30 giây", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>$\operatorname{rank}(A\mid b)\in\{r,\ r+1\}$ — thêm một cột làm hạng tăng <b>nhiều nhất 1</b>.<br>Vậy: <b>vô nghiệm ⇔ hạng tăng 1</b>; có nghiệm ⇔ hạng giữ nguyên.</div>`,
            say: "Mẹo nhìn nhanh. Khi thêm một cột vào ma trận, hạng chỉ có thể giữ nguyên hoặc tăng đúng một, không thể tăng hơn. Vậy hạng của A gạch b chỉ là r hoặc r cộng một. Vô nghiệm tương ứng với hạng tăng thêm một. Có nghiệm tương ứng với hạng giữ nguyên. Em chỉ cần nhớ hai khả năng này là chứng minh được." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Số tham số là $n-r$ (số <b>ẩn</b> trừ hạng), <b>không phải</b> $m-r$.<br>② Quên chứng minh phần (i), vào thẳng Gauss.<br>③ Chỉ chứng minh một chiều của “⇔”.<br>④ Khi nhiều $b'_i\neq0$, quên giải thích hạng vẫn là $r+1$.</div>`,
            say: "Bốn bẫy hay gặp. Một, số tham số là n trừ r, số ẩn trừ hạng, không phải số phương trình trừ hạng. Hai, bỏ qua phần i, vào thẳng khử Gauss. Ba, chỉ chứng minh một chiều của khi và chỉ khi; bài này cần cả hai chiều. Bốn, khi có nhiều b phẩy i khác không, quên giải thích rằng hạng vẫn chỉ tăng đúng một." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>$m=2$, $n=3$, $r=2$ ⇒ $s=3-2=1$: nghiệm $(2-2t,1+t,t)$ có <b>1</b> tham số ✔.<br>Nếu dùng nhầm $m-r=0$ sẽ ra “duy nhất” — sai, vì hệ có $t$.</div>`,
            say: "Cách thử lại nhanh bằng ví dụ nhỏ. Hệ hai phương trình ba ẩn với hạng hai: n trừ r bằng một, và ta đã thấy nghiệm có đúng một tham số t. Nếu em dùng nhầm công thức m trừ r thì ra không tham số, tức nghiệm duy nhất, mâu thuẫn với việc hệ có tham số t. Nhớ ví dụ nhỏ này là tránh được bẫy một." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều mang đi thi", scenes: [
        { title: "Tóm tắt bài 27", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>(i) Hệ ⇔ $Ax=b$. (ii) Tương thích ⇔ $\operatorname{rank}A=\operatorname{rank}(A\mid b)$. (iii) Khi đó $s=n-\operatorname{rank}A$ tham số.</div><div class="box def"><span class="lbl">Ý chính</span>Sau Gauss, dòng $(0\cdots0\mid b'_i)$ với $b'_i\neq0$ ⇒ vô nghiệm, hạng $r+1$; còn lại ⇒ hạng $r$, có nghiệm.</div>`,
            say: "Tổng kết. Phần i: hệ tương đương A x bằng b. Phần ii: hệ tương thích khi và chỉ khi hạng của A bằng hạng của A gạch b. Phần iii: khi đó nghiệm phụ thuộc n trừ hạng của A tham số. Ý chính của phần ii: sau khi khử Gauss, nếu có dòng không, đến không, gạch, một số khác không thì vô nghiệm và hạng tăng thêm một; nếu không thì hạng giữ nguyên và hệ có nghiệm." },
          { html: R`<div class="chips"><span class="chip c1">Dòng × cột ⇒ $Ax=b$</span><span class="chip c2">Hai chiều của “⇔”</span><span class="chip c3">$s=n-r$</span><span class="chip c4">Hạng thêm cột: $r$ hoặc $r+1$</span></div>`,
            say: "Những điều mang đi thi. Dùng quy tắc dòng nhân cột để biểu diễn A x bằng b. Chứng minh đủ hai chiều của khi và chỉ khi. Số tham số là n trừ r. Và hạng khi thêm cột b chỉ là r hoặc r cộng một. Cảm ơn em đã theo dõi, hẹn gặp lại ở bài sau." }
        ]}
      ]}
    ]
  };
})();
