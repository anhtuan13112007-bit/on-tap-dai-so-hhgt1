/* Video giải bài — Chương 5, d8: Dạng 8 — ví dụ mẫu (Bài 7: định thức cấp n, đường chéo 1 + a_i) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d8"] = {
    id: "g-d8", title: "Dạng 8 — Định thức cấp n: cộng cột, tách tổng, truy hồi, Vandermonde", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 8 — ví dụ mẫu (Bài 7)</h3><div class="box q"><span class="lbl">Đề bài</span>Tính định thức cấp $n$ có $1+a_i$ ở ô $(i,i)$, các ô khác của cột $j$ bằng $a_j$: $$\begin{vmatrix}1+a_1&a_2&a_3&\cdots&a_n\\a_1&1+a_2&a_3&\cdots&a_n\\\vdots&\vdots&\vdots&&\vdots\\a_1&a_2&a_3&\cdots&1+a_n\end{vmatrix}$$</div>`,
            say: "Chào em. Đây là video về dạng tám của chương năm: định thức cấp n. Thầy sẽ dạy cả dạng, tức là cách nhận ra từng loại định thức cấp n và hướng giải của mỗi loại, rồi giải ví dụ mẫu. Ví dụ mẫu là bài bảy: định thức có một cộng a i ở đường chéo, và mọi ô khác trong cột j đều bằng a j. Video bài bảy riêng đã giải chi tiết, nên ở đây thầy làm gọn và nhấn mạnh việc nhận dạng." },
          { html: R`<div class="chips"><span class="chip c1">Cấp $n$ — đáp số là công thức theo $n$</span><span class="chip c2">Ô $(i,j)$ $=\delta_{ij}+a_j$</span><span class="chip c3">Mọi dòng có cùng tổng $1+s$, $s=a_1+\cdots+a_n$</span></div><div class="callout">Ba họ của Dạng 8: <b>các dòng cùng tổng</b> · <b>ba đường chéo</b> · <b>lũy thừa $t^k$</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: đây là định thức cấp n tổng quát, nên đáp số là một công thức theo n và các a i. Hai: ô dòng i cột j bằng a j, cộng thêm một nếu i bằng j. Ba: mỗi dòng có cùng tổng một cộng a một cộng đến a n, ta đặt s bằng a một cộng đến a n. Dạng tám có ba họ chính: các dòng cùng tổng, ba đường chéo, và lũy thừa. Bài này thuộc họ thứ nhất." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận dạng trong 10 giây", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Dấu hiệu</b></td><td><b>Hướng giải</b></td><td><b>Mục</b></td></tr><tr><td>Các dòng (cột) <b>cùng tổng</b></td><td>cộng mọi cột vào cột 1</td><td>§2.2, §3.1</td></tr><tr><td><b>Ba đường chéo</b></td><td>khai triển cột 1 ⇒ truy hồi</td><td>§3.2</td></tr><tr><td>Dòng $1,t,t^2,\dots$</td><td>công thức Vandermonde</td><td>§2.2</td></tr></table>`,
            say: "Nhận diện. Dạng tám có ba họ, và em có thể nhận ra trong mười giây. Họ thứ nhất: các dòng hoặc các cột có cùng tổng, thì cộng tất cả các cột vào một cột, dùng mục hai chấm hai và ba chấm một. Họ thứ hai: chỉ có ba đường chéo khác không, thì khai triển cột một để có truy hồi, mục ba chấm hai. Họ thứ ba: các dòng là lũy thừa liên tiếp một, t, t bình phương, thì dùng công thức Vandermonde, mục hai chấm hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: cộng mọi cột vào cột 1</span><span class="chip c2">Cách 2: tách thành tổng — (D1)(D2)</span><span class="chip c3">Cách 3: truy hồi (ba đường chéo)</span><span class="chip c4">Cách 4: Vandermonde</span><span class="chip c5">Cách 5: thử $n=1,2,3$ để kiểm</span></div>`,
            say: "Năm cách của dạng này. Cách một: cộng mọi cột vào cột một, dùng cho họ các dòng cùng tổng, và là cách giải bài bảy nhanh nhất. Cách hai: tách thành tổng bằng D một, D hai, bắt buộc nếu đề ghi phân tích thành tổng. Cách ba: truy hồi, dùng cho ba đường chéo. Cách bốn: Vandermonde cho lũy thừa. Cách năm: thử n bằng một, hai, ba để kiểm đáp số, dùng cho mọi bài. Thầy sẽ giải bài bảy bằng cách một và hai, rồi minh họa ngắn cách ba và bốn." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu của bài này</span>• Cột $j$ chỉ khác $a_j\mathbf1$ ở <b>một ô</b>: ô $(j,j)$ cộng thêm $1$.<br>• <b>Mọi dòng cùng tổng</b> $1+s$ ⇒ <b>Cách 1</b>.<br>• Đề ghi “phân tích thành tổng” ⇒ <b>Cách 2</b>.</div>`,
            say: "Dấu hiệu của bài bảy. Một: mỗi cột j chỉ khác vectơ a j nhân vectơ toàn một ở đúng một ô, ô đường chéo, được cộng thêm một. Hai: mọi dòng có cùng tổng một cộng s, dấu hiệu rõ nhất để cộng mọi cột vào cột một. Ba: nếu đề ghi rõ là phân tích thành tổng thì em phải làm cách hai. Nếu đề chỉ ghi tính định thức thì cách một nhanh hơn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho năm cách", scenes: [
        { title: "Biến đổi sơ cấp, tuyến tính theo cột, khai triển, Vandermonde", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 Hệ quả 3, (D2) và §3.1 — cho Cách 1</span>• Cộng vào một cột (dòng) bội của cột (dòng) khác: $\det$ <b>không đổi</b>.<br>• Cột có thừa số chung $\alpha$: đưa $\alpha$ ra ngoài (D2).<br>• Ma trận tam giác: $\det=$ <b>tích đường chéo</b>.</div>`,
            say: "Lý thuyết thứ nhất, cho cách một. Hệ quả ba của mục hai chấm hai: cộng vào một cột hoặc một dòng một bội của cột hoặc dòng khác thì định thức không đổi. Tính chất D hai: thừa số chung của một cột được đưa ra ngoài định thức. Và mục ba chấm một: định thức của ma trận tam giác bằng tích các phần tử trên đường chéo." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — cho Cách 2</span>(D1) cột là tổng ⇒ tách thành tổng hai định thức; (D2) đưa hằng số ra.<br>Hệ quả 2: hai cột <b>bằng nhau</b> (tỉ lệ) ⇒ $\det=0$. (D4): $\det I_n=1$.</div>`,
            say: "Lý thuyết thứ hai, cho cách hai. Tính chất D một: nếu một cột là tổng của hai vectơ thì định thức bằng tổng hai định thức, mỗi cái thay cột đó bằng một vectơ, các cột khác giữ nguyên. Hệ quả hai: hai cột bằng nhau hoặc tỉ lệ thì định thức bằng không. Và tính chất D bốn: định thức của ma trận đơn vị bằng một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 và §2.2 — cho Cách 3, 4</span>Khai triển cột $j$: $\det A=\sum_i(-1)^{i+j}a_{ij}\det A_{ij}$.<br>Vandermonde: $V(x_1,\dots,x_n)=\prod_{i\lt j}(x_j-x_i)$, $\neq0\iff x_i$ đôi một khác nhau.</div>`,
            say: "Lý thuyết thứ ba, cho cách ba và cách bốn. Khai triển theo cột j, mục ba chấm hai: tổng, theo i, của trừ một mũ i cộng j, nhân a i j, nhân định thức con bỏ dòng i cột j. Và công thức Vandermonde, mục hai chấm hai: định thức mà mỗi dòng là một, t, t bình phương, bằng tích mọi hiệu x j trừ x i với i nhỏ hơn j; nó khác không khi và chỉ khi các x đôi một khác nhau." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Cộng mọi cột vào cột 1", title: "Các dòng cùng tổng (≈ 2 phút)", scenes: [
        { title: "Khởi động với số cụ thể n = 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=3$, $a=(1,2,3)$: tính tổng từng dòng, cộng mọi cột vào cột 1, đưa nhân tử chung ra, rồi đưa về tam giác.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này, trước hết với số cụ thể: n bằng ba, a bằng một, hai, ba. Tính tổng từng dòng; cộng mọi cột vào cột một; đưa nhân tử chung của cột một ra ngoài; rồi đưa phần còn lại về tam giác. Ta sẽ so sánh với kết quả tổng quát một cộng a một cộng a hai cộng a ba, tức bảy.", wait: 90 },
          { html: R`$$\begin{vmatrix}2&2&3\\1&3&3\\1&2&4\end{vmatrix}$$<div class="callout">Tổng dòng 1: $2+2+3=7$; dòng 2: $1+3+3=7$; dòng 3: $1+2+4=7$.</div>`,
            say: "Với a bằng một, hai, ba, định thức là hai, hai, ba; một, ba, ba; một, hai, bốn. Tổng dòng một: hai cộng hai cộng ba bằng bảy. Tổng dòng hai: một cộng ba cộng ba bằng bảy. Tổng dòng ba: một cộng hai cộng bốn bằng bảy. Cả ba dòng đều có tổng bảy, đây là dấu hiệu để cộng mọi cột vào cột một." },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_1\to C_1+C_2+C_3$ (không đổi $\det$):</span></div>$$\begin{vmatrix}7&2&3\\7&3&3\\7&2&4\end{vmatrix}=7\begin{vmatrix}1&2&3\\1&3&3\\1&2&4\end{vmatrix}$$`,
            say: "Bước một. Cộng cột hai và cột ba vào cột một. Cột một mới là bảy, bảy, bảy, đúng bằng tổng từng dòng. Các cột còn lại giữ nguyên. Phép này không đổi định thức. Rồi đưa thừa số bảy ra ngoài, theo D hai, cột một còn lại toàn số một." },
          { html: R`<div class="step"><b class="n">B2</b><span>$D_2\to D_2-D_1$, $D_3\to D_3-D_1$:</span></div>$$7\begin{vmatrix}1&2&3\\0&1&0\\0&0&1\end{vmatrix}=7\cdot1=7$$`,
            say: "Bước hai. Lấy dòng hai và dòng ba trừ đi dòng một. Dòng hai: một trừ một bằng không; ba trừ hai bằng một; ba trừ ba bằng không. Dòng ba: không; hai trừ hai bằng không; bốn trừ ba bằng một. Ma trận là tam giác trên với đường chéo toàn một, định thức bằng một. Vậy kết quả bảy nhân một bằng bảy, đúng bằng một cộng một cộng hai cộng ba." }
        ]},
        { title: "Tổng quát cho n bất kỳ", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B1</b><span>Mỗi dòng có tổng $1+s$. $C_1\to C_1+C_2+\cdots+C_n$, rồi (D2) đưa $(1+s)$ ra:</span></div>$$(1+s)\begin{vmatrix}1&a_2&a_3&\cdots&a_n\\1&1+a_2&a_3&\cdots&a_n\\\vdots&\vdots&\vdots&&\vdots\\1&a_2&a_3&\cdots&1+a_n\end{vmatrix}$$`,
            say: "Tổng quát. Mỗi dòng có tổng một cộng s, với s bằng a một cộng đến a n. Cộng mọi cột vào cột một, cột một thành toàn số một cộng s, không đổi định thức. Đưa một cộng s ra ngoài theo D hai, cột một còn toàn số một. Ta chỉ đưa ra ngoài chứ không chia, nên phép này đúng kể cả khi một cộng s bằng không." },
          { html: R`<div class="step"><b class="n">B2</b><span>$D_i\to D_i-D_1$ ($i\ge2$): dòng $i$ thành $e_i$ — các $a_j$ <b>triệt tiêu</b>.</span></div>$$\det=(1+s)\begin{vmatrix}1&a_2&a_3&\cdots&a_n\\0&1&0&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\0&0&0&\cdots&1\end{vmatrix}$$`,
            say: "Lấy mỗi dòng i từ hai trở đi trừ đi dòng một. Ở cột một, cả hai dòng đều là một nên hiệu bằng không. Ở cột j từ hai trở đi, dòng i có a j cộng một nếu i bằng j, còn dòng một có a j, nên hiệu chỉ còn một ở ô đường chéo và không ở những chỗ khác. Các a j triệt tiêu. Dòng i thành e i, và ma trận thành tam giác trên, đường chéo toàn số một." },
          { html: R`$$\det=(1+s)\cdot1$$<div class="box sum"><span class="lbl">Đáp số Bài 7</span>$1+a_1+a_2+\cdots+a_n$</div>`,
            say: "Định thức bằng một cộng s nhân một, tức một cộng a một cộng a hai cộng đến a n. Cách một chỉ mất khoảng hai phút. Ba chữ cần nhớ cho cả dạng: nhìn thấy các dòng cùng tổng thì cộng mọi cột vào cột một, đưa nhân tử chung ra, rồi trừ dòng một cho các dòng còn lại để tạo số không." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tách thành tổng (đề yêu cầu)", title: "Tách bằng (D1)(D2) (≈ 4 phút)", scenes: [
        { title: "Tách n cột thành 2^n định thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết cột $j=e_j+a_j\mathbf1$; tách bằng (D1)(D2); chỉ ra những định thức nào bằng $0$ và tính những định thức còn lại.</div>`,
            say: "Cách hai, bắt buộc khi đề ghi phân tích thành tổng. Em hãy dừng video và thử làm theo cách này: viết cột j là e j cộng a j nhân vectơ toàn một; tách bằng D một và D hai; xem những định thức nào bằng không vì có hai cột bằng nhau; và tính những định thức còn lại.", wait: 90 },
          { html: R`<div class="callout">Cột $j=e_j+a_j\mathbf1$ ⇒ tách $n$ cột được $2^n$ định thức; mỗi cột <b>chọn $e_j$ hoặc $a_j\mathbf1$</b>.</div>$$\det=\sum\det(\text{cột }j\text{ chọn }e_j\text{ hoặc }a_j\mathbf1)$$`,
            say: "Cột j của định thức bằng e j, là vectơ có số một ở vị trí j, cộng với a j nhân vectơ toàn số một. Mỗi cột có hai lựa chọn: lấy e j hoặc lấy a j nhân vectơ một. Có n cột nên có hai mũ n định thức. Hầu hết chúng sẽ bằng không, nên ta không phải tính hết." },
          { html: R`<div class="box sum"><span class="lbl">Loại và giữ</span>• Chọn $\mathbf1$ ở <b>từ 2 cột trở lên</b> ⇒ hai cột bằng nhau ⇒ $0$.<br>• Không chọn cột nào: $\det I=1$.<br>• Chọn đúng cột $j$: $a_j\det(e_1,\dots,\mathbf1,\dots,e_n)=a_j$.</div>`,
            say: "Phân loại theo số cột chọn vectơ toàn số một. Từ hai cột trở lên: hai cột đều là vectơ một, bằng nhau, nên định thức bằng không. Không chọn cột nào: các cột là e một đến e n, định thức bằng một. Đúng một cột j: được a j nhân định thức có cột j là vectơ một, các cột khác là e i. Định thức này bằng một, vì trừ các cột e i khỏi cột j ta được e j, và ma trận trở thành ma trận đơn vị." },
          { html: R`$$\det=1+a_1\cdot1+a_2\cdot1+\cdots+a_n\cdot1$$<div class="box sum"><span class="lbl">Đáp số</span>$1+a_1+\cdots+a_n$ ✔ (trùng Cách 1)</div>`,
            say: "Cộng lại: một, cộng a một nhân một, cộng a hai nhân một, đến a n nhân một. Kết quả là một cộng a một cộng đến a n, trùng với cách một. Cách hai mất khoảng bốn phút, lâu gấp đôi cách một, nhưng em phải dùng khi đề yêu cầu phân tích thành tổng, vì làm cách khác có thể bị trừ điểm do không theo yêu cầu." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Truy hồi (họ ba đường chéo)", title: "Minh họa: ba đường chéo 2, 1, 1 (≈ 3 phút)", scenes: [
        { title: "Họ thứ hai của Dạng 8", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$D_n$ là định thức cấp $n$ có $2$ trên đường chéo, $1$ kề trên và kề dưới. Khai triển cột 1 để tìm $D_n$ theo $D_{n-1},D_{n-2}$.</div>`,
            say: "Cách ba dành cho họ thứ hai của dạng tám, không phải bài bảy. Bài bảy không có ba đường chéo, nên không dùng truy hồi được. Em hãy dừng video và thử làm với định thức ba đường chéo: hai trên đường chéo, một kề trên và kề dưới. Khai triển theo cột một để tìm D n theo D n trừ một và D n trừ hai.", wait: 60 },
          { html: R`<div class="callout">Cột 1 chỉ có 2 phần tử khác $0$: ô $(1,1)=2$ (dấu $+$), ô $(2,1)=1$ (dấu $-$).</div>$$D_n=2\underbrace{M_{11}}_{D_{n-1}}-1\cdot\underbrace{M_{21}}_{D_{n-2}}=2D_{n-1}-D_{n-2}$$`,
            say: "Cột một chỉ có hai phần tử khác không: hai ở ô một một, dấu cộng; một ở ô hai một, dấu trừ. Định thức con bỏ dòng một cột một cùng dạng, cấp n trừ một, là D n trừ một. Định thức con bỏ dòng hai cột một có dòng một là một, không, không, khai triển tiếp ra D n trừ hai. Vậy D n bằng hai D n trừ một trừ D n trừ hai." },
          { html: R`<div class="callout">$D_1=2$, $D_2=\begin{vmatrix}2&1\\1&2\end{vmatrix}=3$ ⇒ $D_n-D_{n-1}=D_{n-1}-D_{n-2}=\cdots=D_2-D_1=1$.</div>$$D_n=D_1+(n-1)\cdot1=n+1$$`,
            say: "Giải truy hồi. D một bằng hai, D hai bằng hai nhân hai trừ một, bằng ba. Từ truy hồi, D n trừ D n trừ một bằng D n trừ một trừ D n trừ hai, và cứ thế đến D hai trừ D một bằng một. Vậy dãy D n là cấp số cộng công sai một. D n bằng D một cộng n trừ một nhân một, bằng n cộng một. Bài này giải đầy đủ ở video bài bổ sung sáu, với bốn cách." },
          { html: R`<div class="box sum"><span class="lbl">Thử $n=3$</span>$D_3=2D_2-D_1=6-2=4=3+1$ ✔<br>Sarrus trực tiếp: $8-4=4$ ✔</div>`,
            say: "Thử với n bằng ba. Theo truy hồi, D ba bằng hai nhân D hai trừ D một, bằng hai nhân ba trừ hai, bằng bốn. Dùng Sarrus trực tiếp: tám trừ bốn bằng bốn. Hai kết quả khớp, và bằng ba cộng một. Em hãy nhớ: truy hồi là họ riêng của ba đường chéo, còn bài bảy giải bằng cộng cột hoặc tách tổng." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Vandermonde (họ lũy thừa)", title: "Minh họa: V(1, 2, 3, 4) = 12 (≈ 1 phút)", scenes: [
        { title: "Họ thứ ba của Dạng 8", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\begin{vmatrix}1&1&1&1\\1&2&4&8\\1&3&9&27\\1&4&16&64\end{vmatrix}$ bằng công thức Vandermonde.</div>`,
            say: "Cách bốn dành cho họ thứ ba: lũy thừa. Em hãy dừng video và thử làm với định thức cấp bốn: một, một, một, một; một, hai, bốn, tám; một, ba, chín, hai mươi bảy; một, bốn, mười sáu, sáu mươi bốn. Xác định các số t của từng dòng, rồi dùng công thức Vandermonde, đếm đủ các thừa số.", wait: 60 },
          { html: R`<div class="callout">Dòng $i$ là $(1,t,t^2,t^3)$ với $t=1,2,3,4$ ⇒ $V(1,2,3,4)$, có $\binom42=6$ thừa số.</div>$$V=(2-1)(3-1)(4-1)(3-2)(4-2)(4-3)$$`,
            say: "Dòng một là một mũ không đến một mũ ba, t bằng một. Dòng hai là hai mũ không đến hai mũ ba, t bằng hai. Tương tự t bằng ba và t bằng bốn. Vậy đây là Vandermonde của một, hai, ba, bốn, có sáu thừa số vì tổ hợp chập hai của bốn bằng sáu. Viết theo thứ tự số sau trừ số trước: hai trừ một, ba trừ một, bốn trừ một, ba trừ hai, bốn trừ hai, bốn trừ ba." },
          { html: R`$$V=1\cdot2\cdot3\cdot1\cdot2\cdot1=12$$<div class="box sum"><span class="lbl">Đáp số</span>$12$ — bài này giải trọn bốn cách ở video bài bổ sung hai.</div>`,
            say: "Các thừa số bằng một, hai, ba, một, hai, một. Nhân lại: một nhân hai bằng hai; nhân ba bằng sáu; nhân một vẫn là sáu; nhân hai bằng mười hai; nhân một vẫn là mười hai. Vậy định thức bằng mười hai. Ở video bài bổ sung hai, thầy giải trọn bài này bằng bốn cách, kèm cả định thức cấp ba tổng quát." }
        ]}
      ]},

      /* ================= CÁCH 5 ================= */
      { sec: "Cách 5 — Thử n = 1, 2 để kiểm Bài 7", title: "Kiểm đáp số trong 1 phút", scenes: [
        { title: "Thử n = 1, n = 2 và a = 0", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính trực tiếp định thức của Bài 7 khi $n=1$ và $n=2$; và khi mọi $a_j=0$. So với $1+a_1+\cdots+a_n$.</div>`,
            say: "Cách năm, cách kiểm tra, dùng được cho mọi bài của dạng tám. Em hãy dừng video và thử làm theo cách này: tính trực tiếp định thức bài bảy khi n bằng một và n bằng hai; và khi mọi a j bằng không. So sánh với đáp số một cộng a một cộng đến a n.", wait: 60 },
          { html: R`<div class="step"><b class="n">$n=1$</b><span>$|1+a_1|=1+a_1$ ✔</span></div><div class="step"><b class="n">$n=2$</b><span>$(1+a_1)(1+a_2)-a_1a_2=1+a_1+a_2$ ✔</span></div><div class="step"><b class="n">$a=0$</b><span>$\det I=1$ ✔</span></div>`,
            say: "Khi n bằng một, định thức chỉ có phần tử một cộng a một, đúng bằng một cộng a một. Khi n bằng hai, dùng a d trừ b c: một cộng a một nhân một cộng a hai, trừ a hai nhân a một, bằng một cộng a một cộng a hai, vì a một a hai triệt tiêu. Khi mọi a j bằng không, định thức là ma trận đơn vị, bằng một, đúng với đáp số. Cả ba phép thử đều khớp. Chú ý đây chỉ là kiểm, không thay thế được chứng minh." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Cộng mọi cột vào cột 1</td><td>Ch. V §2.2, §3.1</td><td>≈ 2 phút</td><td>dòng cùng tổng</td></tr><tr><td>2. Tách thành tổng</td><td>Ch. V §2.2</td><td>≈ 5 phút</td><td>đề yêu cầu</td></tr><tr><td>3. Truy hồi</td><td>Ch. V §3.2</td><td>≈ 5 phút</td><td>ba đường chéo</td></tr><tr><td>4. Vandermonde</td><td>Ch. V §2.2</td><td>≈ 1 phút</td><td>lũy thừa</td></tr><tr><td>5. Thử $n=1,2,3$</td><td>Ch. V 1.5a</td><td>≈ 1 phút</td><td>kiểm đáp số</td></tr></table>`,
            say: "Bảng so sánh. Cách một, cộng mọi cột vào cột một, khoảng hai phút, dành cho các dòng cùng tổng. Cách hai, tách thành tổng, khoảng năm phút, bắt buộc nếu đề yêu cầu. Cách ba, truy hồi, khoảng năm phút, dành cho định thức ba đường chéo. Cách bốn, Vandermonde, khoảng một phút, dành cho lũy thừa. Cách năm, thử n bằng một, hai, ba, khoảng một phút, dùng để kiểm trong mọi trường hợp." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này (Bài 7)</span>Đề chỉ ghi “tính” ⇒ <b>Cách 1</b> (≈ 2 phút, các dòng cùng tổng). Đề ghi “phân tích thành tổng” ⇒ <b>bắt buộc Cách 2</b>. Luôn dành 1 phút thử $n=1,2$ (Cách 5).</div>`,
            say: "Cho bài này, quyết định phụ thuộc vào câu chữ của đề. Đề chỉ ghi tính định thức thì dùng cách một, hai phút là xong. Đề ghi rõ phân tích thành tổng thì bắt buộc dùng cách hai, vì dùng cách khác có thể bị trừ điểm. Dù chọn cách nào, em hãy dành một phút thử n bằng một và hai để kiểm đáp số trước khi nộp." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho Dạng 8</span>① <b>Các dòng cùng tổng</b> ⇒ Cách 1.<br>② <b>Ba đường chéo</b> ⇒ Cách 3.<br>③ <b>Lũy thừa</b> ⇒ Cách 4.<br>④ Đề ghi “phân tích thành tổng” ⇒ Cách 2.<br>⑤ Luôn thử $n=1,2$.</div>`,
            say: "Quy tắc chung cho mọi bài tương tự. Một: các dòng cùng tổng, dùng cách một. Hai: ba đường chéo, dùng truy hồi, cách ba. Ba: các dòng là lũy thừa, dùng Vandermonde, cách bốn. Bốn: nếu đề ghi phân tích thành tổng thì dùng cách hai. Năm: luôn thử n bằng một và hai. Em chỉ cần nhận ra dấu hiệu trong mười giây, là chọn được cách nhanh nhất." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Dấu hiệu nhìn nhanh</span>Cộng nhẩm tổng <b>một dòng</b> rồi so sánh với dòng khác: giống nhau ⇒ cộng mọi cột vào cột 1. Hoặc tổng của các <b>cột</b> giống nhau ⇒ cộng mọi dòng vào dòng 1.</div>`,
            say: "Mẹo nhìn nhanh. Khi gặp định thức cấp n, em cộng nhẩm tổng của một dòng, rồi xem các dòng khác có cùng tổng đó không. Nếu có, cộng mọi cột vào cột một. Nếu thay vào đó các cột có cùng tổng thì làm đối xứng: cộng mọi dòng vào dòng một. Mẹo này chỉ mất vài giây và thường biến một bài khó thành bài hai phút." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>$n=2$: $(1+a_1)(1+a_2)-a_1a_2=1+a_1+a_2$.<br>$a_j=0\ \forall j$: $\det I=1$ ✔. Đáp số cấp $n$ luôn phải đúng với $n=1$.</div>`,
            say: "Thử lại trong mười giây. Cách thứ nhất: thay n bằng hai và dùng a d trừ b c. Cách thứ hai: cho mọi a j bằng không, định thức là ma trận đơn vị, bằng một, và đáp số một cộng tổng các a j cũng bằng một. Nguyên tắc chung: đáp số cấp n phải đúng với n bằng một, nên em hãy thử ngay sau khi tìm ra công thức." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — nhân đường chéo</span>Đáp số <b>không phải</b> $\prod(1+a_i)$: định thức không tam giác. Với $n=2$ số hạng $a_1a_2$ <b>triệt tiêu</b>.</div>`,
            say: "Bẫy thứ nhất, và là lỗi rất hay gặp: nhân các phần tử trên đường chéo để được tích của một cộng a i. Ma trận này không phải ma trận tam giác nên không được làm như vậy. Với n bằng hai, tích đường chéo còn thiếu số hạng trừ a một a hai. Số hạng a một a hai triệt tiêu, nên đáp số chỉ là tổng, không phải tích." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — đưa thừa số ra rồi quên nhân lại</span>Sau khi cộng mọi cột vào cột 1: cột 1 là $(1+s)\cdot\mathbf1$. Nhớ nhân $(1+s)$ lại ở đáp số. Chỉ <b>đưa ra</b>, không chia.</div>`,
            say: "Bẫy thứ hai. Sau khi cộng mọi cột vào cột một và đưa thừa số một cộng s ra ngoài, em phải nhớ giữ thừa số này ở đáp số, đừng để mất. Phép đưa ra ngoài theo D hai không phải phép chia nên không cần điều kiện một cộng s khác không. Với truy hồi và Vandermonde thì nhớ thử n bằng một, hai, và đếm đủ thừa số theo kiểu sau trừ trước." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số Bài 7</span>$1+a_1+a_2+\cdots+a_n$</div><div class="callout">Dạng 8: <b>cùng tổng</b> ⇒ cộng cột; <b>ba đường chéo</b> ⇒ truy hồi ($D_n=n+1$ cho $2,1,1$); <b>lũy thừa</b> ⇒ Vandermonde ($V(1,2,3,4)=12$).</div>`,
            say: "Tóm tắt dạng tám. Ví dụ mẫu bài bảy có đáp số một cộng a một cộng đến a n, giải nhanh nhất bằng cách cộng mọi cột vào cột một. Ba họ của dạng này: các dòng cùng tổng thì cộng cột; ba đường chéo thì truy hồi, ví dụ hai, một, một cho n cộng một; lũy thừa thì Vandermonde, ví dụ cho một, hai, ba, bốn bằng mười hai." },
          { html: R`<div class="callout">🎯 Đề thi: nhận dạng trong 10 giây ⇒ chọn cách ⇒ <b>luôn thử $n=1,2$</b>. Đề ghi “phân tích thành tổng” thì bắt buộc tách thành tổng.</div>`,
            say: "Chiến lược thi. Đọc đề, nhận dạng họ trong mười giây, chọn cách nhanh nhất theo bảng. Nếu đề ghi rõ phân tích thành tổng thì em bắt buộc tách thành tổng. Cuối cùng, luôn thử n bằng một và hai để kiểm đáp số. Em xem thêm video bài tám, bài bổ sung hai và bài bổ sung sáu để luyện cả ba họ. Hẹn gặp lại em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
