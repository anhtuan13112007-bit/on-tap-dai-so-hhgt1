/* Video giải bài — Chương 3, e17: Bài 17 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e17"] = {
    id: "g-e17", title: "Bài 17 — hạng của hệ vector, cơ sở và số chiều của không gian sinh: Gauss, định thức con hay tìm quan hệ bằng mắt", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 17 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $K^4$, cho $e_1=(1,0,2,1)$, $e_2=(1,2,1,0)$, $e_3=(3,2,5,2)$, $e_4=(6,6,9,2)$.<br>a) Tính hạng các hệ vector: $\{e_1,e_2\}$, $\{e_1,e_2,e_3\}$, $\{e_2,e_3,e_4\}$.<br>b) Tìm cơ sở và số chiều của không gian vector con: $L(e_1,e_2)$, $L(e_1,e_2,e_3)$.</div>`,
            say: "Chào em. Đây là video giải bài mười bảy, chương ba. Trong không gian K bốn, cho bốn vector: e một bằng một, không, hai, một. E hai bằng một, hai, một, không. E ba bằng ba, hai, năm, hai. E bốn bằng sáu, sáu, chín, hai. Ý a: tính hạng của ba hệ vector, gồm e một và e hai; e một, e hai, e ba; và e hai, e ba, e bốn. Ý b: tìm cơ sở và số chiều của hai không gian sinh, L của e một, e hai và L của e một, e hai, e ba." },
          { html: R`<div class="chips"><span class="chip c1">a) 3 hạng cần tính</span><span class="chip c2">b) 2 không gian: cơ sở + $\dim$</span><span class="chip c3">$K^4$: mỗi vector 4 tọa độ</span></div><div class="callout">Hai ý nối nhau: $\dim L=\operatorname{rank}$ của hệ sinh (Ch. III §2.6). Tính xong ý a, ý b gần như có sẵn.</div>`,
            say: "Thầy gạch chân. Ý a có ba hạng cần tính. Ý b có hai không gian, mỗi không gian cần một cơ sở và số chiều. Hai ý nối với nhau: số chiều của không gian sinh bởi một hệ vector chính là hạng của hệ ấy, theo định nghĩa hai chấm sáu. Cho nên tính xong ý a thì ý b gần như có sẵn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 — hạng, cơ sở, số chiều của L", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 10: hạng hệ vector</span><span class="chip c2">Từ khóa: “hạng”, “cơ sở”, “số chiều”, $L(\ldots)$</span></div>`,
            say: "Nhận diện. Bài thuộc dạng mười của chương ba: tính hạng hệ vector, tìm cơ sở và số chiều của không gian sinh. Từ khóa là các chữ hạng, cơ sở, số chiều, và ký hiệu L của các vector. Dạng này em sẽ gặp rất thường xuyên." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khử Gauss theo dòng — Ch. III §2.6 · Ch. II §2.9</span></div><div class="chips"><span class="chip c2">Cách 2: định thức con — Ch. V §4.3</span></div><div class="chips"><span class="chip c3">Cách 3: tìm quan hệ bằng mắt — Ch. III §2.2</span></div>`,
            say: "Bài có ba cách. Cách một, sơ đồ giáo trình mục hai chấm sáu: xếp vector thành dòng rồi khử Gauss. Cách hai, liên chương với chương năm: dùng định thức con để tính hạng. Cách ba: tìm bằng mắt quan hệ giữa các vector, ví dụ e ba bằng hai e một cộng e hai. Ta giải trọn cả ba cho ý a, rồi dùng kết quả để làm ý b." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Hạng, sơ đồ dòng, định thức con, quan hệ tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.6 — hạng và sơ đồ</span>$\operatorname{rank}(a_1,\dots,a_m)=\dim L(a_1,\dots,a_m)$.<br>Xếp mỗi vector thành một <b>dòng</b>, khử Gauss: hạng = số dòng khác 0, các dòng khác 0 là <b>cơ sở</b> của $L$.</div>`,
            say: "Lý thuyết. Một, chương ba mục hai chấm sáu. Hạng của hệ vector bằng số chiều của không gian sinh bởi chúng. Sơ đồ tính: xếp mỗi vector thành một dòng, khử Gauss. Hạng bằng số dòng khác không, và chính các dòng khác không đó là một cơ sở của không gian sinh. Em nhớ: xếp dòng, không phải cột." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.6 Mệnh đề — biến đổi sơ cấp</span>(1) đổi chỗ hai vector; (2) nhân một vector với số $\neq0$; (3) $a_i\to a_i+\alpha a_j$ — đều <b>không đổi</b> $L(a_1,\dots,a_m)$, nên không đổi hạng.</div>`,
            say: "Hai, vẫn mục hai chấm sáu. Ba phép biến đổi sơ cấp: đổi chỗ hai vector, nhân một vector với số khác không, cộng vào một vector một bội của vector khác. Cả ba phép đều không làm đổi không gian sinh, nên không đổi hạng. Đó là lý do khử Gauss tính được hạng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 — hạng bằng định thức con</span>$\operatorname{rank}A=r\iff$ có định thức con cấp $r$ <b>khác 0</b> và <b>mọi</b> định thức con cấp $r+1$ (nếu có) <b>bằng 0</b>.</div>`,
            say: "Ba, chương năm, mục bốn chấm ba. Hạng của ma trận bằng r khi và chỉ khi có một định thức con cấp r khác không, và mọi định thức con cấp r cộng một đều bằng không. Định thức con là định thức của ma trận vuông, lấy ra từ một số dòng và một số cột của ma trận. Ở đây ma trận có dòng là các vector, ba dòng bốn cột, nên định thức con cấp ba chọn ba trong bốn cột." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 Nhận xét</span>• Hệ PTTT $\iff$ có vector là tổ hợp của các vector còn lại.<br>• Hai vector PTTT $\iff$ <b>tỉ lệ</b>.<br>• Nếu $a_3\in L(a_1,a_2)$ thì $L(a_1,a_2,a_3)=L(a_1,a_2)$.</div>`,
            say: "Bốn, chương ba, mục hai chấm hai, nhận xét. Hệ phụ thuộc tuyến tính khi và chỉ khi có một vector là tổ hợp của các vector còn lại. Hai vector phụ thuộc tuyến tính khi và chỉ khi chúng tỉ lệ nhau. Và nếu vector thứ ba nằm trong không gian sinh của hai vector đầu thì thêm nó vào không đổi không gian sinh. Ba mệnh đề này dùng cho cách ba." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: khử Gauss theo dòng", title: "Xếp dòng, khử, đếm dòng khác 0 (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, cách 1</span>Với mỗi hệ: xếp các vector thành <b>dòng</b>, khử Gauss, đếm số dòng khác 0.</div>`,
            say: "Ý a, cách một, khử Gauss theo dòng. Em hãy dừng video và thử làm theo cách này trước. Với mỗi hệ ba hệ, xếp các vector thành dòng, khử Gauss, rồi đếm số dòng khác không. Gợi ý: ở hệ thứ hai, sau khi khử có hai dòng giống hệt nhau. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ $\{e_1,e_2\}$: $e_2-e_1=(0,2,-1,-1)\neq O$</span></div><p>Hai dòng khác 0 sau khử, và hai vector <b>không tỉ lệ</b> (tọa độ 2: $0$ và $2$ nhưng tọa độ 1 đều là $1$) ⇒ $\operatorname{rank}=2$.</p>`,
            say: "Bước một, hệ e một, e hai. Dòng hai trừ dòng một: một trừ một bằng không, hai trừ không bằng hai, một trừ hai bằng trừ một, không trừ một bằng trừ một. Ta được không, hai, trừ một, trừ một, khác không. Hai dòng khác không, hạng bằng hai. Nhìn nhanh cũng thấy: hai vector không tỉ lệ vì tọa độ một đều bằng một nhưng tọa độ hai là không và hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Hệ $\{e_1,e_2,e_3\}$: xếp dòng</span></div>$$\begin{aligned}D_1&:\ (1,0,2,1)\\D_2&:\ (1,2,1,0)\\D_3&:\ (3,2,5,2)\end{aligned}$$`,
            say: "Bước hai, hệ e một, e hai, e ba. Xếp thành ba dòng. Dòng một là e một: một, không, hai, một. Dòng hai là e hai: một, hai, một, không. Dòng ba là e ba: ba, hai, năm, hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_2-D_1$:</span></div>$$D_2:\ (0,2,-1,-1)$$`,
            say: "Bước ba, khử cột một. Dòng hai trừ dòng một: một trừ một bằng không; hai trừ không bằng hai; một trừ hai bằng trừ một; không trừ một bằng trừ một. Dòng hai mới là không, hai, trừ một, trừ một." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3-3D_1$:</span></div>$$D_3:\ (0,2,-1,-1)$$`,
            say: "Bước bốn. Dòng ba trừ ba lần dòng một: ba trừ ba bằng không; hai trừ không bằng hai; năm trừ sáu bằng trừ một; hai trừ ba bằng trừ một. Dòng ba mới cũng là không, hai, trừ một, trừ một. Giống hệt dòng hai!" },
          { html: R`<div class="step"><b class="n">5</b><span>$D_3-D_2=(0,0,0,0)$</span></div><div class="box sum"><span class="lbl">Hạng $\{e_1,e_2,e_3\}$</span>2 dòng khác 0 ⇒ $\operatorname{rank}=2$.</div>`,
            say: "Bước năm. Dòng ba trừ dòng hai bằng dòng toàn số không. Còn lại hai dòng khác không, vậy hạng của hệ e một, e hai, e ba bằng hai, nhỏ hơn số vector là ba. Nghĩa là ba vector phụ thuộc tuyến tính, một vector là thừa." },
          { html: R`<div class="step"><b class="n">6</b><span>Hệ $\{e_2,e_3,e_4\}$: xếp dòng</span></div>$$\begin{aligned}D_1&:\ (1,2,1,0)\\D_2&:\ (3,2,5,2)\\D_3&:\ (6,6,9,2)\end{aligned}$$`,
            say: "Bước sáu, hệ e hai, e ba, e bốn. Xếp thành ba dòng. Dòng một là e hai: một, hai, một, không. Dòng hai là e ba: ba, hai, năm, hai. Dòng ba là e bốn: sáu, sáu, chín, hai." },
          { html: R`<div class="step"><b class="n">7</b><span>$D_2-3D_1$ và $D_3-6D_1$:</span></div>$$D_2:\ (0,-4,2,2)$$$$D_3:\ (0,-6,3,2)$$`,
            say: "Bước bảy, khử cột một. Dòng hai trừ ba lần dòng một: ba trừ ba bằng không; hai trừ sáu bằng trừ bốn; năm trừ ba bằng hai; hai trừ không bằng hai. Dòng ba trừ sáu lần dòng một: sáu trừ sáu bằng không; sáu trừ mười hai bằng trừ sáu; chín trừ sáu bằng ba; hai trừ không bằng hai. Ta có hai dòng mới: không, trừ bốn, hai, hai và không, trừ sáu, ba, hai." },
          { html: R`<div class="step"><b class="n">8</b><span>Chia $D_2$ cho $-2$ (phép 2 của mục 2.6):</span></div>$$D_2:\ (0,2,-1,-1)$$`,
            say: "Bước tám. Để tránh phân số, chia dòng hai cho trừ hai. Phép nhân một dòng với số khác không không đổi không gian sinh. Không chia trừ hai bằng không; trừ bốn chia trừ hai bằng hai; hai chia trừ hai bằng trừ một; hai chia trừ hai bằng trừ một. Dòng hai là không, hai, trừ một, trừ một, chính là dòng của bước ba." },
          { html: R`<div class="step"><b class="n">9</b><span>$D_3+3D_2$:</span></div>$$D_3:\ (0,0,0,-1)\neq O$$`,
            say: "Bước chín. Dòng ba cộng ba lần dòng hai: không cộng ba nhân không bằng không; trừ sáu cộng ba nhân hai bằng không; ba cộng ba nhân trừ một bằng không; hai cộng ba nhân trừ một bằng trừ một. Dòng ba là không, không, không, trừ một. Dòng này khác không." },
          { html: R`<div class="box sum"><span class="lbl">Hạng $\{e_2,e_3,e_4\}$</span>Dạng bậc thang: $(1,2,1,0)$, $(0,2,-1,-1)$, $(0,0,0,-1)$ — 3 dòng khác 0 ⇒ $\operatorname{rank}=3$.</div><div class="callout"><b>Đáp số ý a:</b> $2,\ 2,\ 3$.</div>`,
            say: "Kết luận. Dạng bậc thang có ba dòng khác không: một, hai, một, không; không, hai, trừ một, trừ một; không, không, không, trừ một. Vậy hạng của hệ e hai, e ba, e bốn bằng ba, đúng bằng số vector, nên ba vector độc lập tuyến tính. Đáp số ý a: hạng lần lượt là hai, hai, ba." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: định thức con", title: "Liên chương V §4.3 (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, cách 2</span>$\{e_1,e_2,e_3\}$: tính các định thức con cấp 3 (chọn 3 trong 4 cột). $\{e_2,e_3,e_4\}$: tìm một định thức con cấp 3 khác 0.</div>`,
            say: "Ý a, cách hai, định thức con. Em hãy dừng video và thử làm theo cách này trước. Với hệ e một, e hai, e ba, có bốn định thức con cấp ba, ứng với bốn cách chọn ba trong bốn cột. Nếu cả bốn bằng không thì hạng nhỏ hơn ba. Với hệ e hai, e ba, e bốn, chỉ cần tìm một định thức con cấp ba khác không. Làm xong em bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$\{e_1,e_2\}$: định thức con cấp 2 (cột 1, 2)</span></div>$$\begin{vmatrix}1&0\\1&2\end{vmatrix}=1\cdot2-0\cdot1=2\neq0$$<p>Ma trận chỉ có 2 dòng ⇒ $\operatorname{rank}\le2$ ⇒ $\operatorname{rank}=2$.</p>`,
            say: "Bước một, hệ e một, e hai. Ma trận hai dòng bốn cột. Lấy định thức con cấp hai từ cột một và cột hai: một, không; một, hai. Định thức bằng một nhân hai trừ không nhân một, bằng hai, khác không. Hạng không thể vượt quá số dòng là hai, nên hạng bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$\{e_1,e_2,e_3\}$: định thức con cột 1, 2, 3</span></div>$$\begin{vmatrix}1&0&2\\1&2&1\\3&2&5\end{vmatrix}$$$$(10+4+0)-(12+2+0)=14-14=0$$`,
            say: "Bước hai, hệ e một, e hai, e ba, ma trận ba dòng bốn cột. Định thức con thứ nhất, lấy cột một, hai, ba. Sarrus: ba tích xuôi là mười, bốn, không, tổng mười bốn. Ba tích ngược là mười hai, hai, không, tổng mười bốn. Định thức bằng mười bốn trừ mười bốn, bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 1, 2, 4:</span></div>$$\begin{vmatrix}1&0&1\\1&2&0\\3&2&2\end{vmatrix}$$$$(4+2+0)-(6+0+0)=6-6=0$$`,
            say: "Bước ba, định thức con thứ hai, lấy cột một, hai, bốn. Ba tích xuôi: bốn, hai, không, tổng sáu. Ba tích ngược: sáu, không, không, tổng sáu. Định thức bằng sáu trừ sáu, bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>Cột 1, 3, 4:</span></div>$$\begin{vmatrix}1&2&1\\1&1&0\\3&5&2\end{vmatrix}$$$$(2+5+0)-(3+0+4)=7-7=0$$`,
            say: "Bước bốn, định thức con thứ ba, lấy cột một, ba, bốn. Ba tích xuôi: hai, năm, không, tổng bảy. Ba tích ngược: ba, không, bốn, tổng bảy. Định thức bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Cột 2, 3, 4:</span></div>$$\begin{vmatrix}0&2&1\\2&1&0\\2&5&2\end{vmatrix}$$$$(0+10+0)-(2+0+8)=10-10=0$$`,
            say: "Bước năm, định thức con thứ tư, lấy cột hai, ba, bốn. Ba tích xuôi: không, mười, không, tổng mười. Ba tích ngược: hai, không, tám, tổng mười. Định thức bằng không. Cả bốn định thức con cấp ba đều bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Hạng $\{e_1,e_2,e_3\}$</span>Cả <b>4</b> định thức con cấp 3 bằng 0 ⇒ $\operatorname{rank}\lt3$. Mà có định thức con cấp 2 khác 0 (bước 1) ⇒ $\operatorname{rank}=2$.</div>`,
            say: "Kết luận cho hệ thứ hai. Cả bốn định thức con cấp ba bằng không, nên hạng nhỏ hơn ba. Mà ở bước một ta có một định thức con cấp hai khác không, lấy từ hai dòng đầu và hai cột đầu. Vậy hạng bằng hai. Em chú ý: phải kiểm đủ cả bốn định thức, chỉ một cái bằng không thì chưa kết luận được." },
          { html: R`<div class="step"><b class="n">6</b><span>$\{e_2,e_3,e_4\}$: chọn cột 1, 2, 4</span></div>$$\begin{vmatrix}1&2&0\\3&2&2\\6&6&2\end{vmatrix}$$$$(4+0+24)-(0+12+12)=28-24=4\neq0$$`,
            say: "Bước sáu, hệ e hai, e ba, e bốn, các dòng là một, hai, một, không; ba, hai, năm, hai; sáu, sáu, chín, hai. Chọn cột một, hai, bốn. Ba tích xuôi: một nhân hai nhân hai bằng bốn; ba nhân sáu nhân không bằng không; sáu nhân hai nhân hai bằng hai mươi bốn. Tổng hai mươi tám. Ba tích ngược: không nhân hai nhân sáu bằng không; hai nhân sáu nhân một bằng mười hai; hai nhân hai nhân ba bằng mười hai. Tổng hai mươi bốn. Định thức bằng bốn." },
          { html: R`<div class="box sum"><span class="lbl">Hạng $\{e_2,e_3,e_4\}$</span>Có định thức con cấp 3 khác 0, hạng $\le3$ (3 dòng) ⇒ $\operatorname{rank}=3$.</div><div class="callout"><b>Đáp số ý a:</b> $2,\ 2,\ 3$ — trùng Cách 1.</div>`,
            say: "Kết luận. Có một định thức con cấp ba khác không, lại chỉ có ba dòng nên hạng không thể hơn ba. Vậy hạng bằng ba. Đáp số ý a theo cách hai là hai, hai, ba, trùng cách một. Em thấy: để chứng minh hạng bằng hai ta phải tính cả bốn định thức, rất tốn thời gian, còn chứng minh hạng bằng ba chỉ cần một định thức." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: tìm quan hệ bằng mắt", title: "$e_3=2e_1+e_2$ đọc từ tọa độ 0 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, cách 3</span>Tìm $a,b$ với $e_3=a\,e_1+b\,e_2$. Gợi ý: $e_1$ có tọa độ 2 bằng 0; $e_2$ có tọa độ 4 bằng 0.</div>`,
            say: "Ý a, cách ba, tìm quan hệ bằng mắt. Em hãy dừng video và thử làm theo cách này trước. Thầy gợi ý: thử viết e ba bằng a nhân e một cộng b nhân e hai. Để ý e một có tọa độ hai bằng không, e hai có tọa độ bốn bằng không, nên mỗi tọa độ ấy chỉ còn một hệ số cần tìm. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$e_3=a\,e_1+b\,e_2$: tọa độ 2 (chỉ $e_2$ có):</span></div>$$2=2b\ \Rightarrow\ b=1$$`,
            say: "Bước một. Xét tọa độ hai. E một có tọa độ hai bằng không, e hai có tọa độ hai bằng hai, e ba có tọa độ hai bằng hai. Vậy hai bằng hai nhân b, suy ra b bằng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Tọa độ 4 (chỉ $e_1$ có):</span></div>$$2=a\cdot1+b\cdot0\ \Rightarrow\ a=2$$`,
            say: "Bước hai. Xét tọa độ bốn. E một có tọa độ bốn bằng một, e hai có tọa độ bốn bằng không, e ba có tọa độ bốn bằng hai. Vậy hai bằng a nhân một, suy ra a bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Thử tọa độ 1 và 3 — bắt buộc:</span></div>$$\begin{aligned}\text{tọa độ 1: }&2\cdot1+1=3\ ✔\\\text{tọa độ 3: }&2\cdot2+1=5\ ✔\end{aligned}$$`,
            say: "Bước ba, thử lại hai tọa độ còn lại, vì ta mới dùng hai tọa độ để tìm a và b. Tọa độ một: hai nhân một cộng một bằng ba, đúng bằng tọa độ một của e ba. Tọa độ ba: hai nhân hai cộng một bằng năm, đúng bằng tọa độ ba của e ba. Vậy e ba bằng hai e một cộng e hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$e_3\in L(e_1,e_2)$ ⇒ thêm $e_3$ không tăng hạng:</span></div>$$\operatorname{rank}\{e_1,e_2,e_3\}=\operatorname{rank}\{e_1,e_2\}=2$$<p>$e_1,e_2$ không tỉ lệ ⇒ rank 2; $e_3$ thừa ⇒ $L(e_1,e_2,e_3)=L(e_1,e_2)$.</p>`,
            say: "Bước bốn. E ba nằm trong không gian sinh của e một và e hai, nên thêm e ba không tăng hạng. Hai vector e một, e hai không tỉ lệ nên hạng bằng hai. Vậy hạng của hệ e một, e hai, e ba bằng hai, và không gian sinh L của e một, e hai, e ba chính là L của e một, e hai. Hai hạng đầu của ý a xong." },
          { html: R`<div class="step"><b class="n">5</b><span>$\{e_2,e_3,e_4\}$: $L(e_2,e_3)=L(e_1,e_2)$ (vì $e_1=\tfrac12(e_3-e_2)$)</span></div><p>Thử $e_4=a\,e_1+b\,e_2$: tọa độ 2: $6=2b\Rightarrow b=3$.</p>`,
            say: "Bước năm, hệ e hai, e ba, e bốn. Từ e ba bằng hai e một cộng e hai, suy ra e một bằng một nửa của e ba trừ e hai. Vậy không gian sinh của e hai, e ba chính là không gian sinh của e một, e hai. Giờ thử xem e bốn có thuộc không gian đó không: viết e bốn bằng a e một cộng b e hai. Tọa độ hai: sáu bằng hai b, nên b bằng ba." },
          { html: R`<div class="step"><b class="n">6</b><span>Tọa độ 1: $6=a+b\Rightarrow a=3$. Tọa độ 4: $2=a\Rightarrow a=2$.</span></div><div class="box warn"><span class="lbl">Mâu thuẫn</span>$a=3$ và $a=2$ ⇒ $e_4\notin L(e_1,e_2)$.</div>`,
            say: "Bước sáu. Tọa độ một: sáu bằng a cộng b, mà b bằng ba nên a bằng ba. Nhưng tọa độ bốn cho: hai bằng a, tức a bằng hai. Hai giá trị của a mâu thuẫn nhau, nghĩa là không có a và b nào thỏa. Vậy e bốn không thuộc không gian sinh của e một và e hai." },
          { html: R`<div class="step"><b class="n">7</b><span>Cách nhìn khác: $e_4-3e_1-3e_2=(0,0,0,-1)\neq O$</span></div>`,
            say: "Bước bảy, một cách nhìn khác cho cùng kết luận. Trừ e bốn đi ba e một và ba e hai: sáu trừ ba trừ ba bằng không; sáu trừ không trừ sáu bằng không; chín trừ sáu trừ ba bằng không; hai trừ ba trừ không bằng trừ một. Ta được vector không, không, không, trừ một, khác vector không, tức e bốn lệch khỏi mặt phẳng sinh bởi e một và e hai đúng một đoạn như vậy." },
          { html: R`<div class="step"><b class="n">8</b><span>$e_2,e_3$ ĐLTT và $e_4\notin L(e_2,e_3)$ ⇒ $e_2,e_3,e_4$ ĐLTT</span></div><p>Nếu $\alpha e_2+\beta e_3+\gamma e_4=O$ với $\gamma\neq0$ thì $e_4\in L(e_2,e_3)$ — vô lý ⇒ $\gamma=0$ ⇒ $\alpha=\beta=0$.</p><div class="callout"><b>Hạng $=3$.</b> Đáp số ý a: $2,\ 2,\ 3$.</div>`,
            say: "Bước tám, kết luận. Hai vector e hai, e ba không tỉ lệ nên độc lập tuyến tính. Nếu có anpha e hai cộng bê ta e ba cộng gama e bốn bằng vector không mà gama khác không thì e bốn là tổ hợp của e hai, e ba, vô lý. Vậy gama bằng không, rồi anpha và bê ta cũng bằng không. Ba vector độc lập tuyến tính, hạng bằng ba. Đáp số ý a vẫn là hai, hai, ba." }
        ]}
      ]},

      /* ================= Ý b ================= */
      { sec: "Ý b) — cơ sở và số chiều", title: "Dùng ngay kết quả ý a (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Tìm một cơ sở và $\dim$ của $L(e_1,e_2)$ và của $L(e_1,e_2,e_3)$, dùng $e_3=2e_1+e_2$ và hạng ở ý a.</div>`,
            say: "Ý b, cơ sở và số chiều. Em hãy dừng video và thử làm theo cách này trước. Dùng kết quả ý a: hạng bằng số chiều của không gian sinh, và e ba bằng hai e một cộng e hai. Hãy chọn một cơ sở là các vector gốc, cho mỗi không gian. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$L(e_1,e_2)$: $e_1,e_2$ ĐLTT (không tỉ lệ) và sinh ra $L(e_1,e_2)$</span></div><div class="box sum"><span class="lbl">Kết luận</span>Cơ sở $\{e_1,e_2\}$, $\ \dim L(e_1,e_2)=2$.</div>`,
            say: "Bước một, không gian L của e một, e hai. Hai vector này độc lập tuyến tính, vì không tỉ lệ. Và chúng sinh ra chính không gian đó, theo định nghĩa. Một hệ vừa sinh vừa độc lập là cơ sở. Vậy cơ sở là e một, e hai, và số chiều bằng hai, trùng với hạng ở ý a." },
          { html: R`<div class="step"><b class="n">2</b><span>$e_3=2e_1+e_2\in L(e_1,e_2)$ ⇒ $L(e_1,e_2,e_3)=L(e_1,e_2)$</span></div><p>Vì $L(e_1,e_2)$ là không gian con chứa $e_1,e_2,e_3$ và $L(e_1,e_2,e_3)$ là không gian con <b>bé nhất</b> chứa chúng (Ch. III §1.3).</p>`,
            say: "Bước hai, không gian L của e một, e hai, e ba. Vì e ba bằng hai e một cộng e hai nên e ba thuộc không gian sinh của e một, e hai. Không gian L của e một, e hai chứa cả ba vector, mà L của ba vector là không gian con bé nhất chứa chúng, theo mục một chấm ba. Vậy L của ba vector nhỏ hơn hoặc bằng L của hai vector. Chiều ngược lại là hiển nhiên. Hai không gian bằng nhau." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$L(e_1,e_2,e_3)$ cũng có cơ sở $\{e_1,e_2\}$ và $\dim=2$ (bằng $\operatorname{rank}\{e_1,e_2,e_3\}=2$).</div><p>Bỏ vector <b>thừa</b> $e_3$; không được giữ cả ba.</p>`,
            say: "Kết luận cho không gian thứ hai. Nó có cơ sở e một, e hai, và số chiều bằng hai, đúng bằng hạng của hệ ba vector ở ý a. Em để ý: không được lấy cả ba vector e một, e hai, e ba làm cơ sở, vì chúng phụ thuộc tuyến tính, vector e ba là thừa." },
          { html: R`<div class="step"><b class="n">3</b><span>Cơ sở khác (từ Gauss, cách 1): các dòng khác 0</span></div>$$(1,0,2,1),\ (0,2,-1,-1)$$<p>Cũng là cơ sở của $L(e_1,e_2,e_3)$, $\dim=2$. Thật vậy $(0,2,-1,-1)=e_2-e_1$.</p>`,
            say: "Bước ba, một cơ sở khác. Từ cách một, các dòng khác không sau khi khử là một, không, hai, một, và không, hai, trừ một, trừ một. Đó cũng là một cơ sở của không gian L của e một, e hai, e ba, theo sơ đồ mục hai chấm sáu. Vector thứ hai bằng e hai trừ e một, nên nó nằm trong không gian. Cơ sở không duy nhất, nhưng số chiều luôn bằng hai." },
          { html: R`<div class="callout"><b>Đáp số ý b:</b> cả hai không gian đều có cơ sở $\{e_1,e_2\}$ và số chiều 2.</div>`,
            say: "Đáp số ý b: cả hai không gian L của e một, e hai và L của e một, e hai, e ba đều có cơ sở là e một, e hai, số chiều đều bằng hai. Chúng là cùng một không gian, một mặt phẳng hai chiều trong K bốn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th></tr><tr><td>1 Gauss theo dòng</td><td>III §2.6 · II §2.9</td><td>≈ 5 phút</td></tr><tr><td>2 Định thức con</td><td>V §4.3</td><td>≈ 5 phút</td></tr><tr><td>3 Quan hệ bằng mắt</td><td>III §2.2, §2.6</td><td>≈ 3 phút</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh thời gian cho ý a. Cách một, khử Gauss theo dòng, khoảng năm phút. Cách hai, định thức con, cũng khoảng năm phút, nhưng phải tính nhiều định thức. Cách ba, tìm quan hệ bằng mắt, khoảng ba phút. Cả ba cùng cho hạng hai, hai, ba." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span>Nhìn tọa độ 0 và thử <b>Cách 3</b> trước (vài chục giây); ghi bài bằng <b>Cách 1</b> cho chắc chắn. Ý b: dùng luôn $e_3=2e_1+e_2$ ⇒ cơ sở $\{e_1,e_2\}$, $\dim=2$.</div>`,
            say: "Cách tối ưu khi thi. Em nhìn các tọa độ không của vector trước: e một có tọa độ hai bằng không, e hai có tọa độ bốn bằng không, nên đọc hệ số được ngay. Thử cách ba trước, mất vài chục giây. Khi viết bài, trình bày cách một, khử Gauss, vì từng bước đều kiểm được. Ý b thì dùng luôn quan hệ e ba bằng hai e một cộng e hai." },
          { html: R`<div class="callout">Quy tắc chung: <b>hệ 2 vector</b> ⇒ chỉ xét tỉ lệ. <b>Số vector $\ge3$</b> ⇒ Gauss theo dòng. <b>Định thức con</b> ⇒ chỉ khi chứng minh hạng <b>lớn nhất</b> có thể (một định thức khác 0 là đủ) hoặc ma trận có <b>tham số</b>; chứng minh hạng <b>nhỏ</b> thì tính cả loạt — rất tốn.</div>`,
            say: "Quy tắc chung. Hệ hai vector thì chỉ cần xét tỉ lệ. Hệ từ ba vector trở lên thì khử Gauss theo dòng. Định thức con chỉ nên dùng khi muốn chứng minh hạng lớn nhất có thể, vì một định thức khác không là đủ, hoặc khi ma trận có tham số. Còn muốn chứng minh hạng nhỏ, như hạng hai của hệ ba vector ở đây, phải tính cả bốn định thức, rất tốn thời gian." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 20 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh: tìm tọa độ 0</span>$e_1$ có tọa độ 2 bằng 0, $e_2$ có tọa độ 4 bằng 0 ⇒ trong $e_3=a e_1+b e_2$, tọa độ 2 chỉ còn $b$, tọa độ 4 chỉ còn $a$ — đọc hệ số trong 10 giây.</div>`,
            say: "Mẹo nhìn nhanh số một: tìm các tọa độ bằng không. E một có tọa độ hai bằng không, nên ở tọa độ hai của tổ hợp chỉ còn hệ số của e hai. E hai có tọa độ bốn bằng không, nên ở tọa độ bốn chỉ còn hệ số của e một. Nhờ đó đọc hệ số trong mười giây mà không cần giải hệ." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: tổng tọa độ</span>$e_1\to4$, $e_2\to4$, $e_3\to12$: $2\cdot4+4=12$ ✔ — hợp với $e_3=2e_1+e_2$.<br>Thử cả 4 tọa độ: $(3,2,5,2)$ ✔.</div>`,
            say: "Mẹo thử lại mười giây: cộng bốn tọa độ của mỗi vector. E một có tổng một cộng không cộng hai cộng một bằng bốn. E hai có tổng một cộng hai cộng một cộng không bằng bốn. E ba có tổng ba cộng hai cộng năm cộng hai bằng mười hai. Hai nhân bốn cộng bốn bằng mười hai, khớp với quan hệ. Tổng khớp chưa đủ chắc, nên vẫn thử cả bốn tọa độ riêng: ba, hai, năm, hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quen xếp <b>cột</b> (như Bài 15, 16) rồi lấy các cột/dòng khác 0 làm cơ sở — <b>sai</b>: muốn đọc cơ sở của $L$ từ ma trận khử phải xếp <b>dòng</b>.<br>• Lấy cả $e_1,e_2,e_3$ làm cơ sở của $L(e_1,e_2,e_3)$ (PTTT).<br>• Hạng $\neq$ số vector.<br>• Định thức con: một cái bằng 0 chưa đủ.</div>`,
            say: "Các bẫy hay gặp. Một: đã quen xếp vector thành cột ở bài tọa độ, rồi dùng nguyên cách ấy để tìm cơ sở của không gian sinh. Hạng thì xếp dòng hay cột đều ra cùng một số, nhưng muốn đọc cơ sở của L từ các dòng khác không sau khi khử thì bắt buộc phải xếp dòng. Hai: lấy cả ba vector e một, e hai, e ba làm cơ sở, sai vì chúng phụ thuộc. Ba: nhầm hạng với số vector. Bốn: với định thức con, một định thức bằng không chưa đủ để kết luận hạng nhỏ." },
          { html: R`<div class="box warn"><span class="lbl">Hai loại cơ sở — đừng lẫn</span>Cơ sở từ <b>vector gốc</b>: $\{e_1,e_2\}$.<br>Cơ sở từ <b>dòng khử</b>: $\{(1,0,2,1),(0,2,-1,-1)\}$.<br>Đều đúng; nhưng không được nói “dòng khử” là “vector gốc”.</div>`,
            say: "Một lưu ý nữa về cơ sở. Có hai loại cơ sở đều đúng. Loại thứ nhất lấy từ các vector gốc của đề, như e một, e hai. Loại thứ hai lấy từ các dòng khác không sau khi khử Gauss, như một, không, hai, một và không, hai, trừ một, trừ một. Em dùng loại nào cũng được, nhưng đừng gọi dòng đã khử là vector gốc của đề, vì như vậy là sai tên." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 17", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $\operatorname{rank}\{e_1,e_2\}=2$, $\ \operatorname{rank}\{e_1,e_2,e_3\}=2$, $\ \operatorname{rank}\{e_2,e_3,e_4\}=3$.<br>b) $L(e_1,e_2)$ và $L(e_1,e_2,e_3)$: cơ sở $\{e_1,e_2\}$, $\dim=2$.</div>`,
            say: "Tóm tắt bài mười bảy. Ý a: hạng của ba hệ lần lượt là hai, hai, ba. Ý b: cả hai không gian L của e một, e hai và L của e một, e hai, e ba đều có cơ sở e một, e hai, số chiều bằng hai. Ba cách, Gauss, định thức con và quan hệ bằng mắt, cùng cho một kết quả." },
          { html: R`<div class="callout">🎯 Đề thi: xếp vector thành <b>dòng</b> ⇒ khử Gauss ⇒ đếm dòng khác 0 ⇒ ý b dùng quan hệ $e_3=2e_1+e_2$. Hạng 3: ví dụ định thức con cột 1, 2, 4 bằng $4\neq0$.</div>`,
            say: "Chiến lược thi: xếp vector thành dòng, khử Gauss, đếm dòng khác không. Với ý b thì dùng luôn quan hệ e ba bằng hai e một cộng e hai để chọn cơ sở trong các vector gốc. Muốn kiểm nhanh hạng ba, dùng một định thức con khác không, ở đây là định thức lấy cột một, hai, bốn bằng bốn. Em nên làm lại cả bài mà không xem video, và thử đoán trước quan hệ giữa các vector bằng cách nhìn các tọa độ không." }
        ]}
      ]}
    ]
  };
})();
