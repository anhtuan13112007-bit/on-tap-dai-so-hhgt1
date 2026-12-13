/* Video giải bài — Chương 4, e9: Bài 9 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e9"] = {
    id: "g-e9", title: "Bài 9 — Ma trận phép đối xứng qua đường thẳng (Ox, Oy, y = x, y = √3x)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 9 — Giáo trình</span>$f:\mathbb R^2\to\mathbb R^2$ là phép đối xứng qua đường thẳng $l$. Tìm ma trận của $f$ trong cơ sở chính tắc khi $l$ là:<br>a) trục $Ox$ &nbsp; b) trục $Oy$ &nbsp; c) phân giác $y=x$ &nbsp; d) đường thẳng $y=\sqrt3x$.</div>`,
            say: "Chào em. Đây là bài chín của giáo trình. Cho f là phép đối xứng qua đường thẳng l trong mặt phẳng. Tìm ma trận của f trong cơ sở chính tắc, khi l lần lượt là: a, trục Ox; b, trục Oy; c, đường phân giác y bằng x; d, đường thẳng y bằng căn ba nhân x. Video này giải trọn cả bốn ý, thật chậm, và chỉ ra ý nào làm trong mười giây, ý nào cần tính." },
          { html: R`<div class="chips"><span class="chip c1">phép <b>đối xứng</b> qua đường thẳng</span><span class="chip c2">4 đường thẳng, <b>đều qua gốc</b></span><span class="chip c3">ma trận <b>chuẩn</b>: cột $j$ = $f(e_j)$</span></div><div class="callout">Cả bốn ý có chung một việc: tìm $f(e_1)$ và $f(e_2)$ rồi xếp thành cột.</div>`,
            say: "Gạch chân ba dữ kiện. Một: phép đối xứng qua đường thẳng. Hai: bốn đường thẳng đều đi qua gốc tọa độ, nên phép đối xứng là tuyến tính và có ma trận. Ba: ma trận chuẩn có cột thứ j là ảnh của e j. Cả bốn ý có chung một việc: tìm ảnh của e một, e hai rồi xếp thành hai cột. Khác nhau chỉ ở chỗ tìm ảnh bằng cách nào." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra Dạng 3", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 3 — ma trận phép biến đổi hình học</span>Đề nói <b>đối xứng / quay / chiếu</b> trong $\mathbb R^2$ và hỏi <b>ma trận</b> ⇒ tìm $f(e_1),f(e_2)$ rồi xếp cột (Ch. IV §2.2).</div>`,
            say: "Bài này thuộc dạng ba của chương bốn: ma trận của phép biến đổi hình học. Dấu hiệu là đề nói về đối xứng, quay hoặc chiếu trong mặt phẳng và hỏi ma trận. Cách làm chung là tìm ảnh của hai vectơ cơ sở rồi xếp cột, theo mục hai chấm hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1 · nhìn ảnh $e_1,e_2$</span><span class="chip c2">Cách 2 · pháp tuyến</span><span class="chip c3">Cách 3 · góc $2\theta$</span><span class="chip c4">Cách 4 · hợp quay–đối xứng–quay</span></div><div class="callout">a), b), c): <b>10 giây mỗi ý</b> bằng Cách 1. d): Cách 3 chỉ <b>30 giây</b>.</div>`,
            say: "Bài này có bốn cách. Cách một: nhìn hình ảnh của e một và e hai, dùng cho ba ý đầu, mỗi ý chỉ khoảng mười giây. Cách hai: dùng pháp tuyến, trừ hai lần hình chiếu. Cách ba: dùng công thức góc hai théta. Cách bốn: hợp của quay, đối xứng qua Ox, quay lại. Ba cách sau dùng cho ý d. Cách ba nhanh nhất, ba mươi giây." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho từng cách", scenes: [
        { title: "Ma trận chuẩn và đối xứng qua đường thẳng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2 — ma trận chuẩn</span>$A=\big(f(e_1)\ \big|\ f(e_2)\big)$, $e_1=(1,0)$, $e_2=(0,1)$, và $f(x)=Ax$.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm hai chương bốn. Ma trận chuẩn của f có cột thứ nhất là f của e một và cột thứ hai là f của e hai, với e một bằng một, không và e hai bằng không, một. Khi đó f của x bằng A nhân x." },
          { html: R`<div class="box thm"><span class="lbl">Cách 2 — vector lớp 10, Ch. I</span>Đường thẳng có pháp tuyến $n$: $$f(v)=v-2\,\frac{n\cdot v}{n\cdot n}\,n.$$ (điểm đối xứng = trừ <b>hai lần</b> hình chiếu lên pháp tuyến)</div>`,
            say: "Lý thuyết cho cách hai, kiến thức vectơ lớp mười và chương một. Nếu đường thẳng có pháp tuyến n thì ảnh của v qua phép đối xứng bằng v trừ hai lần hình chiếu của v lên n. Hình chiếu của v lên n bằng tích vô hướng n v chia tích vô hướng n n, nhân n. Vì sao hai lần: phần theo phương n bị đảo dấu, nên từ cộng p thành trừ p, tức trừ đi hai p." },
          { html: R`<div class="box thm"><span class="lbl">Cách 3 — lượng giác</span>Đường thẳng qua $O$ tạo góc $\theta$ với $Ox$ ($\tan\theta$ = hệ số góc): $$S_\theta=\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}.$$</div>`,
            say: "Lý thuyết cho cách ba. Đường thẳng đi qua gốc, tạo với Ox góc théta, thì ma trận phép đối xứng có dòng một là cô sin hai théta, sin hai théta, dòng hai là sin hai théta, trừ cô sin hai théta. Hệ số góc của đường thẳng chính là tang của góc théta." },
          { html: R`<div class="box thm"><span class="lbl">Cách 4 — Ch. IV §2.3</span>$M(g\circ f)=M(g)\,M(f)$ (phép áp trước nằm bên <b>phải</b>). Quay: $R_\varphi=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$, $R_\varphi^{-1}=R_{-\varphi}$.</div>`,
            say: "Lý thuyết cho cách bốn, mục hai chấm ba. Ma trận của hợp hai phép bằng tích hai ma trận, phép áp dụng trước đứng bên phải. Ma trận quay góc phi có dòng một là cô sin phi, trừ sin phi, dòng hai là sin phi, cô sin phi, và phép ngược của quay phi là quay trừ phi." }
        ]}
      ]},

      /* ================= Ý a, b, c — CÁCH 1 ================= */
      { sec: "Ý a), b), c) — Cách 1: nhìn hình ảnh của e₁, e₂", title: "Ba ý đầu: mỗi ý 10 giây", scenes: [
        { title: "Ý a) Đối xứng qua trục Ox", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý a)</span>Phép đối xứng qua $Ox$ biến $(1,0)$ và $(0,1)$ thành gì? Xếp cột.</div>`,
            say: "Ý a, đối xứng qua trục Ox. Em dừng video và tự làm: vẽ hai điểm một, không và không, một, rồi xem phép đối xứng qua trục hoành biến chúng thành điểm nào. Sau đó xếp cột.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$e_1=(1,0)$ <b>nằm trên $Ox$</b> ⇒ đứng yên.</span></div>$$f(e_1)=(1,0)$$`,
            say: "Bước một: điểm một, không nằm ngay trên trục Ox. Điểm nằm trên trục đối xứng thì đứng yên. Vậy f của e một bằng một, không." },
          { html: R`<div class="step"><b class="n">2</b><span>$e_2=(0,1)$ nằm phía trên, đối xứng qua $Ox$ là phía dưới.</span></div>$$f(e_2)=(0,-1)$$`,
            say: "Bước hai: điểm không, một nằm phía trên trục Ox, một đơn vị. Đối xứng qua Ox là lật xuống phía dưới cùng khoảng cách, được không, trừ một. Tổng quát: x, y biến thành x, trừ y." },
          { html: R`<div class="step"><b class="n">3</b><span>Xếp hai cột.</span></div>$$A_a=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$`,
            say: "Bước ba: xếp hai ảnh thành hai cột. Cột một là một, không. Cột hai là không, trừ một. Ma trận là đường chéo một, trừ một. Định thức bằng trừ một, đúng là phép đối xứng." }
        ]},
        { title: "Ý b) Đối xứng qua trục Oy", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý b)</span>Tương tự cho trục $Oy$.</div>`,
            say: "Ý b, đối xứng qua trục Oy, trục tung. Em dừng video và làm tương tự ý a: tìm ảnh của e một và e hai rồi xếp cột.", wait: 45 },
          { html: R`<div class="step"><b class="n">1</b><span>$e_1=(1,0)$ ở bên phải $Oy$ ⇒ lật sang trái.</span></div>$$f(e_1)=(-1,0)$$`,
            say: "Bước một: điểm một, không nằm bên phải trục Oy, cách trục một đơn vị. Lật sang bên trái cùng khoảng cách được trừ một, không." },
          { html: R`<div class="step"><b class="n">2</b><span>$e_2=(0,1)$ <b>nằm trên $Oy$</b> ⇒ đứng yên.</span></div>$$f(e_2)=(0,1)$$`,
            say: "Bước hai: điểm không, một nằm ngay trên trục Oy nên đứng yên. Tổng quát: x, y biến thành trừ x, y." },
          { html: R`<div class="step"><b class="n">3</b><span>Xếp hai cột.</span></div>$$A_b=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$$`,
            say: "Bước ba: cột một là trừ một, không; cột hai là không, một. Ma trận là đường chéo trừ một, một, định thức trừ một." }
        ]},
        { title: "Ý c) Đối xứng qua phân giác y = x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý c)</span>Đối xứng qua $y=x$ biến $(x,y)$ thành điểm nào? Thử với $(1,0)$.</div>`,
            say: "Ý c, đối xứng qua đường phân giác y bằng x. Em dừng video và thử: điểm một, không nằm ở đâu sau khi lật qua đường phân giác? Gợi ý: nó nằm trên trục Oy.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Hai điểm $(x,y)$ và $(y,x)$ có trung điểm $\big(\frac{x+y}2,\frac{x+y}2\big)$ <b>nằm trên $y=x$</b>.</span></div><div class="callout">Và vector nối chúng $(y-x,\,x-y)\parallel(1,-1)\perp(1,1)$ ⇒ đối xứng qua $y=x$ là $(x,y)\mapsto(y,x)$.</div>`,
            say: "Bước một: vì sao đối xứng qua y bằng x là đổi chỗ hai tọa độ? Hai điểm x, y và y, x có trung điểm là x cộng y chia hai ở cả hai tọa độ, nằm trên đường y bằng x. Và vectơ nối hai điểm cùng phương với một, trừ một, vuông góc với đường phân giác. Cả hai điều kiện của đối xứng đều đúng." },
          { html: R`<div class="step"><b class="n">2</b><span>Áp dụng "đổi chỗ" cho hai vector cơ sở.</span></div>$$f(e_1)=f(1,0)=(0,1)$$$$f(e_2)=f(0,1)=(1,0)$$`,
            say: "Bước hai: áp dụng quy tắc đổi chỗ. F của một, không bằng không, một. F của không, một bằng một, không. Hai vectơ cơ sở đổi chỗ cho nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>Xếp hai cột.</span></div>$$A_c=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$`,
            say: "Bước ba: cột một là không, một; cột hai là một, không. Ma trận có số không ở đường chéo chính và số một ở đường chéo phụ. Định thức không nhân không trừ một nhân một, bằng trừ một. Bình phương ma trận ra ma trận đơn vị. Ba ý đầu xong." }
        ]}
      ]},

      /* ================= Ý d — CÁCH 2 ================= */
      { sec: "Ý d) — Cách 2: pháp tuyến, trừ hai lần hình chiếu", title: "Đường y = √3x không còn nhìn hình được", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý d), cách 2</span>Đưa $y=\sqrt3x$ về $ax+by=0$, lấy $n=(a,b)$, tính $f(e_1)$, $f(e_2)$ bằng $v-2\frac{n\cdot v}{n\cdot n}n$.</div>`,
            say: "Ý d: đường thẳng y bằng căn ba x. Ở đây không nhìn hình ra được nữa. Em dừng video và thử cách hai: đưa phương trình về dạng a x cộng b y bằng không, lấy pháp tuyến n bằng a, b, rồi dùng công thức trừ hai lần hình chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đưa về dạng $ax+by=0$.</span></div>$$y=\sqrt3x\iff\sqrt3\,x-y=0\ \Rightarrow\ n=(\sqrt3,-1)$$$$n\cdot n=3+1=4$$`,
            say: "Bước một: y bằng căn ba x tương đương căn ba x trừ y bằng không. Pháp tuyến là vectơ hệ số, n bằng căn ba, trừ một. Tích vô hướng n n bằng căn ba bình cộng một, bằng ba cộng một, bằng bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>Công thức với $n\cdot n=4$.</span></div>$$f(v)=v-\frac{2(n\cdot v)}4\,n=v-\frac{n\cdot v}2\,n$$`,
            say: "Bước hai: thay n n bằng bốn. Hai chia bốn là một phần hai. Vậy f của v bằng v trừ một phần hai nhân tích vô hướng n v, nhân n." },
          { html: R`<div class="step"><b class="n">3</b><span>$e_1=(1,0)$: $n\cdot e_1=\sqrt3$.</span></div>$$f(e_1)=(1,0)-\frac{\sqrt3}2(\sqrt3,-1)=\Big(1-\frac32,\ \frac{\sqrt3}2\Big)$$$$f(e_1)=\Big(-\frac12,\ \frac{\sqrt3}2\Big)$$`,
            say: "Bước ba: ảnh của e một. Tích vô hướng n với e một bằng căn ba. Vậy f của e một bằng một, không trừ căn ba chia hai nhân căn ba, trừ một. Tọa độ thứ nhất: một trừ ba phần hai, bằng trừ một phần hai. Tọa độ thứ hai: cộng căn ba phần hai. Vậy f của e một bằng trừ một phần hai, căn ba phần hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$e_2=(0,1)$: $n\cdot e_2=-1$.</span></div>$$f(e_2)=(0,1)+\frac12(\sqrt3,-1)=\Big(\frac{\sqrt3}2,\ 1-\frac12\Big)$$$$f(e_2)=\Big(\frac{\sqrt3}2,\ \frac12\Big)$$`,
            say: "Bước bốn: ảnh của e hai. Tích vô hướng n với e hai bằng trừ một. Vậy f của e hai bằng không, một cộng một phần hai nhân căn ba, trừ một. Tọa độ thứ nhất là căn ba phần hai. Tọa độ thứ hai là một trừ một phần hai, bằng một phần hai. Vậy f của e hai bằng căn ba phần hai, một phần hai." },
          { html: R`<div class="step"><b class="n">5</b><span>Xếp hai cột.</span></div>$$A_d=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}$$`,
            say: "Bước năm: xếp thành hai cột. Dòng một là trừ một phần hai, căn ba phần hai. Dòng hai là căn ba phần hai, một phần hai. Cách này mất khoảng ba phút." }
        ]}
      ]},

      /* ================= Ý d — CÁCH 3 ================= */
      { sec: "Ý d) — Cách 3: công thức góc 2θ", title: "Cách nhanh nhất: 30 giây", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý d), cách 3</span>Tìm $\theta$ rồi thay vào $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$.</div>`,
            say: "Cách ba. Em dừng video, tìm góc théta rồi thay vào ma trận có dòng một là cô sin hai théta, sin hai théta và dòng hai là sin hai théta, trừ cô sin hai théta.", wait: 45 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ số góc $=\tan\theta$.</span></div>$$\tan\theta=\sqrt3\ \Rightarrow\ \theta=60^\circ$$$$2\theta=120^\circ$$`,
            say: "Bước một: hệ số góc của đường thẳng là căn ba, nên tang théta bằng căn ba, suy ra théta bằng sáu mươi độ, và hai théta bằng một trăm hai mươi độ." },
          { html: R`<div class="step"><b class="n">2</b><span>Giá trị lượng giác của $120^\circ$.</span></div>$$\cos120^\circ=-\frac12$$$$\sin120^\circ=\frac{\sqrt3}2$$`,
            say: "Bước hai: cô sin một trăm hai mươi độ bằng trừ một phần hai. Sin một trăm hai mươi độ bằng căn ba chia hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay vào ma trận.</span></div>$$A_d=\begin{pmatrix}\cos120^\circ&\sin120^\circ\\\sin120^\circ&-\cos120^\circ\end{pmatrix}=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}$$`,
            say: "Bước ba: thay vào. Hai phần tử chéo là sin một trăm hai mươi độ, bằng căn ba phần hai. Phần tử đầu là cô sin, trừ một phần hai. Phần tử cuối là trừ cô sin, bằng một phần hai. Cùng đáp số với cách hai, mà chỉ mất ba mươi giây." },
          { html: R`<div class="box ok"><span class="lbl">Dùng công thức này để thử lại a), b), c)</span>$\theta=0$: $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ ✔ &nbsp; $\theta=90^\circ$: $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$ ✔ &nbsp; $\theta=45^\circ$: $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ✔</div>`,
            say: "Công thức này còn dùng để thử lại ba ý đầu. Trục Ox có théta bằng không: cô sin không là một, sin không là không, ra đường chéo một, trừ một. Trục Oy có théta bằng chín mươi độ: hai théta là một trăm tám mươi độ, ra đường chéo trừ một, một. Phân giác có théta bằng bốn lăm độ: hai théta là chín mươi độ, cô sin bằng không, sin bằng một, ra ma trận đổi chỗ. Cả ba trùng với kết quả cách một." }
        ]}
      ]},

      /* ================= Ý d — CÁCH 4 ================= */
      { sec: "Ý d) — Cách 4: hợp quay · đối xứng · quay", title: "Dùng tích ma trận (Ch. IV §2.3)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý d), cách 4</span>Nhân $R_{60^\circ}\cdot S_{Ox}\cdot R_{-60^\circ}$.</div>`,
            say: "Cách bốn, cách dài nhất. Ý tưởng: xoay đường thẳng về Ox, đối xứng qua Ox, xoay ngược lại. Em dừng video và nhân ba ma trận R sáu mươi, S Ox, R trừ sáu mươi, nhớ thứ tự phép áp dụng trước đứng bên phải.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Ba ma trận ($\cos60^\circ=\frac12$, $\sin60^\circ=\frac{\sqrt3}2$).</span></div>$$R_{60^\circ}=\begin{pmatrix}\frac12&-\frac{\sqrt3}2\\\frac{\sqrt3}2&\frac12\end{pmatrix}$$$$S_{Ox}R_{-60^\circ}=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}\frac12&\frac{\sqrt3}2\\-\frac{\sqrt3}2&\frac12\end{pmatrix}$$`,
            say: "Bước một: viết các ma trận. R sáu mươi có dòng một là một phần hai, trừ căn ba phần hai, dòng hai là căn ba phần hai, một phần hai. Ma trận R trừ sáu mươi đổi dấu hai phần tử phụ. Nhân S Ox vào bên trái chỉ đổi dấu dòng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$S_{Ox}R_{-60^\circ}$: dòng 2 đổi dấu.</span></div>$$S_{Ox}R_{-60^\circ}=\begin{pmatrix}\frac12&\frac{\sqrt3}2\\\frac{\sqrt3}2&-\frac12\end{pmatrix}$$`,
            say: "Bước hai: kết quả của S Ox nhân R trừ sáu mươi. Dòng một giữ nguyên là một phần hai, căn ba phần hai. Dòng hai là căn ba phần hai, trừ một phần hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$R_{60^\circ}\times$ kết quả, <b>dòng 1</b>.</span></div>$$\tfrac12\cdot\tfrac12-\tfrac{\sqrt3}2\cdot\tfrac{\sqrt3}2=\tfrac14-\tfrac34=-\tfrac12$$$$\tfrac12\cdot\tfrac{\sqrt3}2+\tfrac{\sqrt3}2\cdot\tfrac12=\tfrac{\sqrt3}2$$`,
            say: "Bước ba: nhân R sáu mươi với kết quả, tính dòng một. Phần tử đầu: một phần hai nhân một phần hai trừ căn ba phần hai nhân căn ba phần hai, bằng một phần tư trừ ba phần tư, bằng trừ một phần hai. Phần tử thứ hai: một phần hai nhân căn ba phần hai cộng căn ba phần hai nhân một phần hai, bằng căn ba phần hai." },
          { html: R`<div class="step"><b class="n">4</b><span><b>Dòng 2</b> của $R_{60^\circ}$ là $\big(\frac{\sqrt3}2,\frac12\big)$.</span></div>$$\tfrac{\sqrt3}2\cdot\tfrac12+\tfrac12\cdot\tfrac{\sqrt3}2=\tfrac{\sqrt3}2$$$$\tfrac{\sqrt3}2\cdot\tfrac{\sqrt3}2-\tfrac12\cdot\tfrac12=\tfrac34-\tfrac14=\tfrac12$$`,
            say: "Bước bốn: dòng hai. Phần tử đầu: căn ba phần hai nhân một phần hai cộng một phần hai nhân căn ba phần hai, bằng căn ba phần hai. Phần tử sau: căn ba phần hai nhân căn ba phần hai trừ một phần hai nhân một phần hai, bằng ba phần tư trừ một phần tư, bằng một phần hai." },
          { html: R`<div class="step"><b class="n">5</b><span>Ghép lại.</span></div>$$A_d=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}$$<div class="callout">Cùng kết quả — nhưng mất khoảng <b>4 phút</b>.</div>`,
            say: "Bước năm: ghép lại ta được đúng ma trận như hai cách trước. Cách này mất bốn phút, nhưng giúp hiểu vì sao công thức hai théta đúng: quay, đối xứng, quay ngược là phép đối xứng qua đường thẳng góc sáu mươi độ." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1 · nhìn hình</td><td>Hình học lớp 10</td><td>10 giây/ý</td><td>trục $Ox$, $Oy$, $y=x$</td></tr><tr><td>2 · pháp tuyến</td><td>Vector, Ch. I</td><td>≈ 3 phút</td><td>hệ số xấu</td></tr><tr><td>3 · góc $2\theta$</td><td>Lượng giác</td><td>≈ 30 giây</td><td>góc đẹp</td></tr><tr><td>4 · hợp</td><td>Ch. IV §2.3</td><td>≈ 4 phút</td><td>để hiểu</td></tr></table>`,
            say: "So sánh. Cách một, nhìn hình, mười giây mỗi ý, chỉ dùng cho ba đường đặc biệt Ox, Oy, y bằng x. Cách hai, pháp tuyến, ba phút, dùng được cho mọi đường thẳng. Cách ba, góc hai théta, ba mươi giây, dùng khi góc đẹp. Cách bốn, hợp ba phép, bốn phút, chỉ để hiểu." },
          { html: R`<div class="box warn"><span class="lbl">🏆 Nên chọn khi thi</span>a), b), c): <b>Cách 1</b> (10 giây/ý). d): <b>Cách 3</b> ($60^\circ$ là góc đẹp).<br>Công thức góc $2\theta$ cũng cho lại a) ($\theta=0$), b) ($\theta=90^\circ$), c) ($\theta=45^\circ$) — dùng để <b>thử</b>.</div>`,
            say: "Cách nên chọn cho bài này: ba ý a, b, c dùng cách một, mỗi ý mười giây. Ý d dùng cách ba vì sáu mươi độ là góc đẹp, ba mươi giây. Công thức hai théta còn cho lại cả ba ý đầu, nên dùng để thử. Cả bài chưa đến hai phút, còn lại nhiều thời gian soát bài." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span><ul><li>Đường thẳng là $Ox$, $Oy$, $y=\pm x$ ⇒ <b>nhìn hình</b>.</li><li>Góc đẹp $30^\circ,60^\circ,\dots$ ⇒ <b>công thức $2\theta$</b>.</li><li>Hệ số xấu ($3x-4y=0$) ⇒ <b>pháp tuyến</b>.</li></ul></div>`,
            say: "Quy tắc chung cho bài tương tự. Đường thẳng là Ox, Oy hoặc y bằng cộng trừ x thì nhìn hình. Đường thẳng có góc đẹp như ba mươi, sáu mươi độ thì dùng công thức hai théta. Đường thẳng có hệ số xấu, ví dụ ba x trừ bốn y bằng không, thì dùng pháp tuyến. Cách bốn không dùng khi thi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử nhanh, tránh lỗi hay gặp", scenes: [
        { title: "Phép thử và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ok"><span class="lbl">⚡ Thử ý d) trong 10 giây</span>$A\binom1{\sqrt3}=\binom{-\frac12+\frac32}{\frac{\sqrt3}2+\frac{\sqrt3}2}=\binom1{\sqrt3}$ ✔ (điểm trên đường thẳng đứng yên).<br>$A\binom{\sqrt3}{-1}=\binom{-\sqrt3}{1}$ ✔ (pháp tuyến đổi dấu).</div>`,
            say: "Mẹo thử ý d trong mười giây. Điểm một, căn ba nằm trên đường thẳng, phải đứng yên. Nhân ma trận với nó: dòng một ra trừ một phần hai cộng ba phần hai, bằng một; dòng hai ra căn ba phần hai cộng căn ba phần hai, bằng căn ba. Đúng là đứng yên. Pháp tuyến căn ba, trừ một thì phải đổi dấu, ra trừ căn ba, một. Đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mọi phép đối xứng trục</span><ul><li>$\det A=-1$, $A^2=I$, $A={}^tA$, vết $=0$.</li><li>Ba ma trận a), b), c) <b>đều thỏa</b>: ví dụ $\begin{pmatrix}0&1\\1&0\end{pmatrix}^2=I$.</li></ul></div>`,
            say: "Mọi phép đối xứng qua đường thẳng đều có định thức trừ một, bình phương bằng ma trận đơn vị, bằng chuyển vị của chính nó và có vết bằng không. Ba ma trận ở ý a, b, c đều thỏa. Ví dụ ma trận đổi chỗ bình phương lên ra ma trận đơn vị. Thấy một ma trận vi phạm thì em biết ngay mình viết sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Lẫn ý b) với ý a): đối xứng qua $Oy$ đổi dấu <b>$x$</b>, qua $Ox$ đổi dấu <b>$y$</b>.<br>② Dùng chỉ phương thay pháp tuyến trong công thức ⇒ dấu ngược.<br>③ Dùng $\theta$ thay vì $2\theta$ (ý d cho $60^\circ$ sai, phải dùng $120^\circ$).<br>④ Quên nhân đôi ⇒ ra phép chiếu.</div>`,
            say: "Bốn bẫy hay gặp. Một: lẫn ý b với ý a, nhớ đối xứng qua Oy thì đổi dấu x, còn qua Ox đổi dấu y. Hai: dùng chỉ phương thay vì pháp tuyến trong công thức, ra kết quả dấu ngược. Ba: dùng théta thay vì hai théta, ở ý d thì dùng sáu mươi độ thay vì một trăm hai mươi độ. Bốn: quên nhân đôi nên ra phép chiếu chứ không phải phép đối xứng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và điều cần nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số Bài 9</span>a) $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ &nbsp; b) $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$ &nbsp; c) $\begin{pmatrix}0&1\\1&0\end{pmatrix}$<br>d) $\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}$</div>`,
            say: "Tổng kết đáp số. Ý a: đường chéo một, trừ một. Ý b: đường chéo trừ một, một. Ý c: ma trận đổi chỗ, không, một, một, không. Ý d: dòng một là trừ một phần hai, căn ba phần hai; dòng hai là căn ba phần hai, một phần hai." },
          { html: R`<div class="box sum"><span class="lbl">Ba điều phải nhớ</span><ul><li>Cột $j$ của ma trận chuẩn $=f(e_j)$ (Ch. IV §2.2).</li><li>Đường đặc biệt ⇒ nhìn hình; góc đẹp ⇒ $2\theta$; hệ số xấu ⇒ pháp tuyến.</li><li>Thử: chỉ phương đứng yên, pháp tuyến đổi dấu, $\det=-1$, $A^2=I$.</li></ul></div>`,
            say: "Ba điều phải nhớ. Một: cột thứ j của ma trận chuẩn là ảnh của e j. Hai: đường đặc biệt thì nhìn hình, góc đẹp thì dùng công thức hai théta, hệ số xấu thì dùng pháp tuyến. Ba: luôn thử lại bằng chỉ phương đứng yên, pháp tuyến đổi dấu, định thức trừ một, bình phương bằng ma trận đơn vị. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
