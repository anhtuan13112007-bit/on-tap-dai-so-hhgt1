/* Video giải bài — Chương 4, d3: Dạng 3 — ví dụ mẫu (Ma trận của phép biến đổi hình học: đối xứng, quay, chiếu, vị tự) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d3"] = {
    id: "g-d3", title: "Dạng 3 — Ma trận của phép biến đổi hình học (ví dụ: đối xứng qua y = √3x)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 3 — ví dụ mẫu (Bài 9d)</span>Tìm ma trận của phép đối xứng qua đường thẳng $y=\sqrt3x$ trong $\mathbb R^2$ (đối với cơ sở chính tắc).</div>`,
            say: "Chào em. Hôm nay mình học dạng ba của chương bốn: tìm ma trận của một phép biến đổi hình học trong mặt phẳng. Ví dụ mẫu là bài chín d trong giáo trình: tìm ma trận của phép đối xứng qua đường thẳng y bằng căn ba nhân x, đối với cơ sở chính tắc của R hai. Video này đi thật chậm, từng phép tính một." },
          { html: R`<div class="chips"><span class="chip c1">① phép <b>đối xứng</b></span><span class="chip c2">② qua đường thẳng <b>đi qua gốc</b> $O$</span><span class="chip c3">③ ma trận trong cơ sở <b>chính tắc</b></span></div><div class="callout">Ba dữ kiện cần gạch chân. Dữ kiện ③ có nghĩa: <b>cột $j$ của ma trận là ảnh của $e_j$</b>.</div>`,
            say: "Em gạch chân ba dữ kiện. Một: đây là phép đối xứng. Hai: đường thẳng đi qua gốc tọa độ, nên phép đối xứng này là một ánh xạ tuyến tính, có ma trận. Ba: ma trận lấy trong cơ sở chính tắc. Dữ kiện thứ ba rất quan trọng, nó có nghĩa là cột thứ j của ma trận chính là ảnh của vectơ e j. Chỉ cần tìm ảnh của e một và e hai là xong bài." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra dạng bài", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu nhận ra Dạng 3</span>Đề nói: <b>đối xứng</b>, <b>quay</b>, <b>chiếu</b>, <b>vị tự</b>… trong $\mathbb R^2$, với đường thẳng hoặc tâm là <b>gốc tọa độ</b>. Yêu cầu: tìm <b>ma trận</b>.</div>`,
            say: "Làm sao nhận ra dạng ba? Đề nói tới một phép biến đổi hình học trong mặt phẳng: đối xứng qua đường thẳng, quay quanh gốc, chiếu vuông góc lên đường thẳng, hay vị tự tâm gốc. Và đề yêu cầu tìm ma trận. Điều kiện cần là đường thẳng hoặc tâm phải là gốc tọa độ, nếu không phép biến đổi không tuyến tính." },
          { html: R`<table class="mini"><tr><td><b>Phép</b></td><td><b>Ma trận chuẩn</b></td><td><b>$\det$</b></td></tr><tr><td>Quay góc $\varphi$</td><td>$\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$</td><td>$1$</td></tr><tr><td>Đối xứng qua $Ox$</td><td>$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$</td><td>$-1$</td></tr><tr><td>Vị tự tỉ số $k$</td><td>$kI_2$</td><td>$k^2$</td></tr><tr><td>Chiếu lên $Ox$</td><td>$\begin{pmatrix}1&0\\0&0\end{pmatrix}$</td><td>$0$</td></tr></table>`,
            say: "Một vài ma trận nên thuộc. Phép quay góc phi có hai cột là cô sin phi, sin phi và trừ sin phi, cô sin phi, định thức bằng một. Đối xứng qua trục Ox là đường chéo một, trừ một, định thức trừ một. Vị tự tỉ số k là k nhân ma trận đơn vị. Phép chiếu lên Ox là đường chéo một, không, định thức bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Các bước chung của dạng (giáo trình mục 2.2)</span><div class="step"><b class="n">1</b><span>Tìm ảnh của $e_1=(1,0)$ và $e_2=(0,1)$.</span></div><div class="step"><b class="n">2</b><span>Xếp $f(e_1)$, $f(e_2)$ làm <b>hai cột</b>.</span></div><div class="step"><b class="n">3</b><span>Thử lại: đối xứng có $A^2=I$, $\det A=-1$.</span></div></div>`,
            say: "Ba bước chung của cả dạng. Bước một: tìm ảnh của e một bằng một, không và e hai bằng không, một. Bước hai: xếp hai ảnh đó thành hai cột của ma trận. Bước ba: thử lại. Với phép đối xứng thì ma trận bình phương bằng ma trận đơn vị và định thức bằng trừ một. Cái khó duy nhất là bước một, và đó là nơi các cách giải khác nhau." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1 · pháp tuyến</span><span class="chip c2">Cách 2 · góc $2\theta$</span><span class="chip c3">Cách 3 · quay–đối xứng–quay</span><span class="chip c4">Cách 4 · $2P-I$</span></div><div class="callout">Bài này có <b>4 cách</b>. Có cách xong trong <b>30 giây</b>, có cách mất <b>4 phút</b>.</div>`,
            say: "Bài này giải được bằng bốn cách. Cách một dùng pháp tuyến: trừ hai lần hình chiếu lên pháp tuyến. Cách hai dùng công thức góc hai théta của lượng giác. Cách ba dùng hợp của ba phép: quay, đối xứng qua Ox, quay lại, dùng kiến thức mục hai chấm ba về tích ma trận. Cách bốn là mẹo: đối xứng bằng hai lần phép chiếu trừ đi ma trận đơn vị. Có cách chỉ mất ba mươi giây, có cách mất bốn phút." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho từng cách", scenes: [
        { title: "Ma trận biểu diễn và tích vô hướng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2 — ma trận chuẩn</span>$f:\mathbb R^2\to\mathbb R^2$ tuyến tính. Ma trận chuẩn là $$A=\big(f(e_1)\ \big|\ f(e_2)\big).$$ Khi đó $f(x)=Ax$ với mọi $x$.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm hai của chương bốn. Nếu f là ánh xạ tuyến tính từ R hai vào R hai thì ma trận chuẩn của nó có cột thứ nhất là f của e một và cột thứ hai là f của e hai. Khi đó f của x bằng A nhân x với mọi x. Đây là chìa khóa của cả dạng bài." },
          { html: R`<div class="box def"><span class="lbl">Vector lớp 10 · Ch. I — hình chiếu</span>Tích vô hướng $u\cdot v=u_1v_1+u_2v_2$. Hình chiếu vuông góc của $x$ lên phương $u$: $$\operatorname{proj}_u(x)=\frac{u\cdot x}{u\cdot u}\,u.$$</div>`,
            say: "Lý thuyết thứ hai, kiến thức vectơ lớp mười và chương một. Tích vô hướng của u và v bằng u một nhân v một cộng u hai nhân v hai. Hình chiếu vuông góc của x lên phương của vectơ u bằng tích vô hướng u với x, chia tích vô hướng u với u, rồi nhân với u." },
          { html: R`<div class="box thm"><span class="lbl">Điểm đối xứng</span>Đường thẳng $d$ có pháp tuyến $n$. Hình chiếu của $x$ lên $n$ là $p$; hình chiếu của $x$ lên $d$ là $x-p$. Điểm đối xứng: $$x'=x-2p=x-2\frac{n\cdot x}{n\cdot n}\,n.$$</div>`,
            say: "Điểm đối xứng. Cho đường thẳng d có pháp tuyến n. Phân tích x thành hai phần: phần p theo phương pháp tuyến và phần x trừ p nằm trên đường thẳng. Điểm đối xứng giữ nguyên phần trên đường thẳng và đảo dấu phần pháp tuyến, nên bằng x trừ p trừ p, tức x trừ hai lần p. Vậy x phẩy bằng x trừ hai nhân tích vô hướng n x chia n n, nhân n." }
        ]},
        { title: "Lượng giác và tích ma trận", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Lượng giác lớp 10–11</span>Đường thẳng đi qua $O$ có hệ số góc $m=\tan\theta$ tạo với $Ox$ góc $\theta$. $$\cos2\theta=\cos^2\theta-\sin^2\theta$$$$\sin2\theta=2\sin\theta\cos\theta$$ Tại $120^\circ$: $\cos=-\frac12$, $\sin=\frac{\sqrt3}2$.</div>`,
            say: "Lý thuyết thứ ba, lượng giác. Đường thẳng đi qua gốc với hệ số góc m thì m bằng tang của góc théta mà nó tạo với trục Ox. Cô sin của hai théta bằng cô sin bình trừ sin bình, sin của hai théta bằng hai sin cô sin. Cần nhớ thêm giá trị ở một trăm hai mươi độ: cô sin bằng trừ một phần hai, sin bằng căn ba chia hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.3 — hợp ↔ tích</span>$M(g\circ f)=M(g)\,M(f)$. Phép <b>áp dụng trước</b> nằm <b>bên phải</b>. Quay: $R_\varphi R_\psi=R_{\varphi+\psi}$, $R_{-\varphi}=R_\varphi^{-1}$.</div>`,
            say: "Lý thuyết thứ tư, mục hai chấm ba. Ma trận của phép hợp g sau f bằng ma trận của g nhân ma trận của f. Chú ý thứ tự: phép nào áp dụng trước thì đứng bên phải. Với phép quay, quay phi rồi quay psi là quay phi cộng psi, và quay góc âm phi chính là phép ngược của quay phi. Cách ba của bài này dùng đúng kiến thức đó." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Pháp tuyến: trừ hai lần hình chiếu", title: "Cách tổng quát, dùng được cho mọi đường thẳng", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Lấy pháp tuyến $n$ của đường thẳng, dùng $f(v)=v-2\frac{n\cdot v}{n\cdot n}n$, tính $f(e_1)$, $f(e_2)$.</div>`,
            say: "Cách một. Trước khi xem, em hãy dừng video và thử làm: lấy pháp tuyến của đường thẳng, dùng công thức x trừ hai lần hình chiếu lên pháp tuyến để tính ảnh của e một và e hai, rồi xếp cột. Làm xong hoặc bị kẹt thì bấm tiếp để xem thầy làm từng bước.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đưa phương trình về dạng $ax+by=0$.</span></div>$$y=\sqrt3x\iff\sqrt3\,x-y=0$$`,
            say: "Bước một: đưa phương trình đường thẳng về dạng a x cộng b y bằng không. Y bằng căn ba x tương đương căn ba x trừ y bằng không. Đọc hệ số, a bằng căn ba, b bằng trừ một." },
          { html: R`<div class="step"><b class="n">2</b><span>Pháp tuyến là vector hệ số $(a,b)$.</span></div>$$n=(\sqrt3,\,-1)$$$$n\cdot n=3+1=4$$`,
            say: "Bước hai: pháp tuyến của đường thẳng là vectơ gồm hai hệ số, n bằng căn ba, trừ một. Tích vô hướng n với chính nó bằng căn ba bình cộng trừ một bình, tức ba cộng một, bằng bốn. Vì sao pháp tuyến là hệ số? Vì mọi điểm trên đường thẳng thỏa tích vô hướng n với x bằng không, tức vuông góc với n." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay $n\cdot n=4$ vào công thức.</span></div>$$f(v)=v-\frac{2\,(n\cdot v)}{4}\,n=v-\frac{n\cdot v}{2}\,n$$`,
            say: "Bước ba: thay n n bằng bốn vào công thức. Hai chia bốn là một phần hai, nên f của v bằng v trừ một phần hai nhân tích vô hướng n v, nhân n. Công thức này dùng cho mọi vectơ v, ta chỉ cần cho v lần lượt là e một và e hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$v=e_1=(1,0)$: $n\cdot e_1=\sqrt3\cdot1+(-1)\cdot0=\sqrt3$.</span></div>$$f(e_1)=(1,0)-\frac{\sqrt3}2(\sqrt3,-1)$$`,
            say: "Bước bốn: tính ảnh của e một. Tích vô hướng n với e một bằng căn ba nhân một cộng trừ một nhân không, bằng căn ba. Vậy f của e một bằng một, không trừ căn ba chia hai nhân vectơ căn ba, trừ một." },
          { html: R`<div class="step"><b class="n">5</b><span>Tính từng tọa độ.</span></div>$$\text{tọa độ 1: }1-\frac{\sqrt3\cdot\sqrt3}2=1-\frac32=-\frac12$$$$\text{tọa độ 2: }0+\frac{\sqrt3}2=\frac{\sqrt3}2$$$$f(e_1)=\Big(-\frac12,\ \frac{\sqrt3}2\Big)$$`,
            say: "Bước năm: tính từng tọa độ. Tọa độ thứ nhất: một trừ căn ba nhân căn ba chia hai, căn ba nhân căn ba bằng ba, nên một trừ ba phần hai bằng trừ một phần hai. Tọa độ thứ hai: không trừ căn ba chia hai nhân trừ một, bằng cộng căn ba chia hai. Vậy f của e một là trừ một phần hai, căn ba phần hai." },
          { html: R`<div class="step"><b class="n">6</b><span>$v=e_2=(0,1)$: $n\cdot e_2=\sqrt3\cdot0+(-1)\cdot1=-1$.</span></div>$$f(e_2)=(0,1)-\frac{-1}2(\sqrt3,-1)=(0,1)+\Big(\frac{\sqrt3}2,-\frac12\Big)$$`,
            say: "Bước sáu: tính ảnh của e hai. Tích vô hướng n với e hai bằng căn ba nhân không cộng trừ một nhân một, bằng trừ một. Vậy f của e hai bằng không, một trừ trừ một phần hai nhân n. Trừ nhân trừ thành cộng, nên là không, một cộng căn ba phần hai, trừ một phần hai." },
          { html: R`<div class="step"><b class="n">7</b><span>Cộng từng tọa độ.</span></div>$$f(e_2)=\Big(\frac{\sqrt3}2,\ 1-\frac12\Big)=\Big(\frac{\sqrt3}2,\ \frac12\Big)$$`,
            say: "Bước bảy: cộng từng tọa độ. Tọa độ thứ nhất là không cộng căn ba phần hai, bằng căn ba phần hai. Tọa độ thứ hai là một trừ một phần hai bằng một phần hai. Vậy f của e hai bằng căn ba phần hai, một phần hai." },
          { html: R`<div class="step"><b class="n">8</b><span>Xếp $f(e_1)$, $f(e_2)$ làm hai cột (§2.2).</span></div>$$A=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}$$`,
            say: "Bước tám: xếp hai ảnh thành hai cột của ma trận. Cột thứ nhất là trừ một phần hai, căn ba phần hai. Cột thứ hai là căn ba phần hai, một phần hai. Đây là đáp số của bài. Bây giờ ta thử lại ngay." },
          { html: R`<div class="box ok"><span class="lbl">Thử lại 10 giây</span>Chỉ phương $(1,\sqrt3)$: $A\binom1{\sqrt3}=\binom{-\frac12+\frac32}{\frac{\sqrt3}2+\frac{\sqrt3}2}=\binom1{\sqrt3}$ ✔ (đứng yên).<br>Pháp tuyến $n=(\sqrt3,-1)$: $An=(-\sqrt3,\,1)=-n$ ✔ (đổi dấu).</div>`,
            say: "Thử lại. Điểm nằm trên đường thẳng phải đứng yên: nhân A với vectơ một, căn ba. Dòng một: trừ một phần hai cộng căn ba phần hai nhân căn ba, bằng trừ một phần hai cộng ba phần hai, bằng một. Dòng hai: căn ba phần hai cộng căn ba phần hai bằng căn ba. Vậy ra đúng một, căn ba. Còn pháp tuyến thì đổi dấu: A nhân n ra trừ căn ba, một, đúng bằng trừ n." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Công thức góc 2θ", title: "Cách nhanh nhất khi góc đẹp", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Tìm góc $\theta$ của đường thẳng với $Ox$, rồi viết ma trận $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$.</div>`,
            say: "Cách hai. Em dừng video và thử: tìm góc théta mà đường thẳng y bằng căn ba x tạo với Ox, rồi thay vào ma trận có dòng một là cô sin hai théta, sin hai théta, dòng hai là sin hai théta, trừ cô sin hai théta. Thử xong thì bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ số góc $=\tan\theta$.</span></div>$$\tan\theta=\sqrt3\ \Rightarrow\ \theta=60^\circ$$`,
            say: "Bước một: đường thẳng y bằng căn ba x có hệ số góc căn ba. Hệ số góc chính là tang của góc théta tạo với Ox. Tang théta bằng căn ba, suy ra théta bằng sáu mươi độ. Đây là góc đẹp, nên cách này rất nhanh." },
          { html: R`<div class="step"><b class="n">2</b><span>Vì sao ma trận có dạng đó?</span></div><div class="box pf">$e_1$ ở góc $0$; sau đối xứng ở góc $2\theta-0=2\theta$ ⇒ $f(e_1)=(\cos2\theta,\sin2\theta)$.<br>$e_2$ ở góc $90^\circ$; sau đối xứng ở góc $2\theta-90^\circ$ ⇒ $f(e_2)=(\sin2\theta,\,-\cos2\theta)$.</div>`,
            say: "Bước hai: vì sao ma trận có dạng đó? Đối xứng qua đường thẳng góc théta biến điểm ở góc anpha thành điểm ở góc hai théta trừ anpha. Với e một, góc không, ảnh ở góc hai théta, tọa độ cô sin hai théta, sin hai théta. Với e hai, góc chín mươi độ, ảnh ở góc hai théta trừ chín mươi độ, tọa độ là sin hai théta và trừ cô sin hai théta." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính $2\theta=120^\circ$.</span></div>$$\cos120^\circ=-\frac12$$$$\sin120^\circ=\frac{\sqrt3}2$$`,
            say: "Bước ba: hai théta bằng một trăm hai mươi độ. Cô sin một trăm hai mươi độ bằng trừ cô sin sáu mươi độ, bằng trừ một phần hai. Sin một trăm hai mươi độ bằng sin sáu mươi độ, bằng căn ba chia hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay vào ma trận.</span></div>$$A=\begin{pmatrix}\cos120^\circ&\sin120^\circ\\\sin120^\circ&-\cos120^\circ\end{pmatrix}=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}$$`,
            say: "Bước bốn: thay vào ma trận. Phần tử một một là cô sin một trăm hai mươi độ, bằng trừ một phần hai. Hai phần tử chéo là sin một trăm hai mươi độ, bằng căn ba phần hai. Phần tử hai hai là trừ cô sin một trăm hai mươi độ, bằng cộng một phần hai. Kết quả trùng với cách một, và chỉ mất ba mươi giây." },
          { html: R`<div class="box ok"><span class="lbl">Kiểm tra nhanh</span>$\det A=-\frac14-\frac34=-1$ ✔ &nbsp;·&nbsp; vết $=-\frac12+\frac12=0$ ✔.</div>`,
            say: "Kiểm tra nhanh bằng định thức: trừ một phần hai nhân một phần hai trừ căn ba phần hai bình, bằng trừ một phần tư trừ ba phần tư, bằng trừ một. Đúng là định thức của phép đối xứng. Vết cũng bằng không." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hợp quay · đối xứng · quay", title: "Dùng tích ma trận (Ch. IV §2.3)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Viết $f=R_{60^\circ}\circ S_{Ox}\circ R_{-60^\circ}$ và nhân ba ma trận.</div>`,
            say: "Cách ba. Ý tưởng: xoay đường thẳng về trục Ox, đối xứng qua Ox, rồi xoay ngược trở lại. Em dừng video và thử nhân ba ma trận: quay sáu mươi độ, đối xứng qua Ox, quay trừ sáu mươi độ. Chú ý thứ tự nhân.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>Ba phép, theo thứ tự <b>áp dụng</b>:</span></div><div class="box ex">① quay $-60^\circ$ (đưa đường thẳng về $Ox$) → ② đối xứng qua $Ox$ → ③ quay $+60^\circ$.<br>Tích ma trận: $A=R_{60^\circ}\cdot S_{Ox}\cdot R_{-60^\circ}$ (phép đầu nằm bên <b>phải</b>).</div>`,
            say: "Bước một: ba phép theo thứ tự áp dụng. Đầu tiên quay trừ sáu mươi độ, đưa đường thẳng về trùng Ox. Sau đó đối xứng qua Ox. Cuối cùng quay cộng sáu mươi độ để trả đường thẳng về chỗ cũ. Theo mục hai chấm ba, ma trận là tích R sáu mươi nhân S nhân R trừ sáu mươi, phép áp dụng đầu tiên đứng bên phải cùng." },
          { html: R`<div class="step"><b class="n">2</b><span>Hai ma trận quay, với $\cos60^\circ=\frac12$, $\sin60^\circ=\frac{\sqrt3}2$:</span></div>$$R_{60^\circ}=\begin{pmatrix}\frac12&-\frac{\sqrt3}2\\\frac{\sqrt3}2&\frac12\end{pmatrix}$$$$R_{-60^\circ}=\begin{pmatrix}\frac12&\frac{\sqrt3}2\\-\frac{\sqrt3}2&\frac12\end{pmatrix}$$`,
            say: "Bước hai: viết hai ma trận quay. Với cô sin sáu mươi độ bằng một phần hai và sin sáu mươi độ bằng căn ba phần hai. Quay cộng sáu mươi độ có dòng một là một phần hai, trừ căn ba phần hai, dòng hai là căn ba phần hai, một phần hai. Quay trừ sáu mươi độ thì đổi dấu hai phần tử chéo phụ." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân trước $S_{Ox}\cdot R_{-60^\circ}$: ma trận $S_{Ox}=\operatorname{diag}(1,-1)$ chỉ <b>đổi dấu dòng 2</b>.</span></div>$$S_{Ox}R_{-60^\circ}=\begin{pmatrix}\frac12&\frac{\sqrt3}2\\\frac{\sqrt3}2&-\frac12\end{pmatrix}$$`,
            say: "Bước ba: nhân hai ma trận bên phải trước. Ma trận đối xứng qua Ox là đường chéo một, trừ một, nên nhân vào bên trái chỉ làm đổi dấu dòng hai. Dòng một giữ nguyên là một phần hai, căn ba phần hai. Dòng hai là trừ căn ba phần hai, một phần hai, đổi dấu thành căn ba phần hai, trừ một phần hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Nhân $R_{60^\circ}$ với kết quả — <b>dòng 1</b>:</span></div>$$\tfrac12\cdot\tfrac12+\big(-\tfrac{\sqrt3}2\big)\tfrac{\sqrt3}2=\tfrac14-\tfrac34=-\tfrac12$$$$\tfrac12\cdot\tfrac{\sqrt3}2+\big(-\tfrac{\sqrt3}2\big)\big(-\tfrac12\big)=\tfrac{\sqrt3}4+\tfrac{\sqrt3}4=\tfrac{\sqrt3}2$$`,
            say: "Bước bốn: nhân R sáu mươi với ma trận vừa tìm, tính dòng một. Phần tử một một: một phần hai nhân một phần hai, cộng trừ căn ba phần hai nhân căn ba phần hai, bằng một phần tư trừ ba phần tư, bằng trừ một phần hai. Phần tử một hai: một phần hai nhân căn ba phần hai, cộng trừ căn ba phần hai nhân trừ một phần hai, bằng căn ba phần tư cộng căn ba phần tư, bằng căn ba phần hai." },
          { html: R`<div class="step"><b class="n">5</b><span><b>Dòng 2</b> của $R_{60^\circ}$ là $\big(\frac{\sqrt3}2,\ \frac12\big)$:</span></div>$$\tfrac{\sqrt3}2\cdot\tfrac12+\tfrac12\cdot\tfrac{\sqrt3}2=\tfrac{\sqrt3}2$$$$\tfrac{\sqrt3}2\cdot\tfrac{\sqrt3}2+\tfrac12\big(-\tfrac12\big)=\tfrac34-\tfrac14=\tfrac12$$`,
            say: "Bước năm: dòng hai. Phần tử hai một: căn ba phần hai nhân một phần hai cộng một phần hai nhân căn ba phần hai, bằng căn ba phần hai. Phần tử hai hai: căn ba phần hai nhân căn ba phần hai, cộng một phần hai nhân trừ một phần hai, bằng ba phần tư trừ một phần tư, bằng một phần hai." },
          { html: R`<div class="step"><b class="n">6</b><span>Ghép bốn phần tử:</span></div>$$A=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}$$<div class="callout">Cùng kết quả — nhưng mất khoảng <b>4 phút</b>, 16 phép nhân số.</div>`,
            say: "Bước sáu: ghép bốn phần tử lại, ta được đúng ma trận ở hai cách trước. Cách này đúng nhưng mất khoảng bốn phút và nhiều phép nhân số, dễ nhầm dấu. Giá trị của nó là giúp em hiểu vì sao công thức hai théta đúng, chứ không phải để dùng trong phòng thi." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Đối xứng = 2·chiếu − I", title: "Mẹo nối phép chiếu và phép đối xứng", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Gọi $H$ là hình chiếu của $x$ lên đường thẳng. Chứng tỏ $x'=2H-x$, rồi viết ma trận qua $P=\dfrac{u\,{}^tu}{{}^tu\,u}$.</div>`,
            say: "Cách bốn là cách thêm. Em dừng video và thử: gọi H là hình chiếu vuông góc của x lên đường thẳng, thì điểm đối xứng x phẩy bằng hai H trừ x. Từ đó viết ma trận đối xứng qua ma trận phép chiếu P. Thử xong thì bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$H$ là trung điểm của $x$ và $x'$.</span></div>$$H=\frac{x+x'}2\ \Rightarrow\ x'=2H-x$$$$H=Px\ \Rightarrow\ x'=(2P-I)x$$`,
            say: "Bước một: hình chiếu H là trung điểm của đoạn nối x và điểm đối xứng x phẩy. Từ H bằng x cộng x phẩy chia hai, suy ra x phẩy bằng hai H trừ x. Nếu P là ma trận phép chiếu thì H bằng P nhân x, nên x phẩy bằng hai P trừ I, nhân x. Ma trận đối xứng bằng hai P trừ I." },
          { html: R`<div class="step"><b class="n">2</b><span>Chỉ phương $u=(1,\sqrt3)$, $u\cdot u=1+3=4$.</span></div>$$P=\frac{u\,{}^tu}{4}=\frac14\begin{pmatrix}1&\sqrt3\\\sqrt3&3\end{pmatrix}$$`,
            say: "Bước hai: đường thẳng y bằng căn ba x có vectơ chỉ phương u bằng một, căn ba. Tích vô hướng u với u bằng một cộng ba bằng bốn. Ma trận phép chiếu là u nhân u chuyển vị, chia bốn: cột u nhân hàng u, được ma trận có dòng một là một, căn ba, dòng hai là căn ba, ba, tất cả chia bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính $2P-I$.</span></div>$$2P-I=\frac12\begin{pmatrix}1&\sqrt3\\\sqrt3&3\end{pmatrix}-\begin{pmatrix}1&0\\0&1\end{pmatrix}=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}$$`,
            say: "Bước ba: tính hai P trừ I. Hai nhân P bằng một phần hai nhân ma trận một, căn ba, căn ba, ba. Trừ ma trận đơn vị: phần tử một một là một phần hai trừ một bằng trừ một phần hai; phần tử hai hai là ba phần hai trừ một bằng một phần hai; hai phần tử chéo vẫn là căn ba phần hai. Kết quả giống hệt ba cách trước." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh bốn cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1 · pháp tuyến</td><td>Vector lớp 10, Ch. IV §2.2</td><td>≈ 3 phút</td><td>đường thẳng bất kỳ</td></tr><tr><td>2 · góc $2\theta$</td><td>Lượng giác</td><td>≈ 30 giây</td><td>góc đẹp</td></tr><tr><td>3 · hợp</td><td>Ch. IV §2.3</td><td>≈ 4 phút</td><td>để hiểu</td></tr><tr><td>4 · $2P-I$</td><td>Ch. II nhân ma trận</td><td>≈ 1 phút</td><td>đã có $P$</td></tr></table>`,
            say: "So sánh bốn cách. Cách một, pháp tuyến, mất khoảng ba phút, dùng được cho mọi đường thẳng. Cách hai, góc hai théta, chỉ khoảng ba mươi giây khi góc đẹp. Cách ba, hợp ba phép, mất bốn phút, chủ yếu để hiểu. Cách bốn, hai P trừ I, khoảng một phút, tiện khi bài đã yêu cầu hoặc đã có ma trận phép chiếu." },
          { html: R`<div class="box warn"><span class="lbl">🏆 Nên chọn khi thi</span>Góc đẹp ($30^\circ,45^\circ,60^\circ,90^\circ$…) ⇒ <b>Cách 2</b>.<br>Đường thẳng hệ số bất kỳ (ví dụ $3x-4y=0$) ⇒ <b>Cách 1</b>.<br>Cách 3 chỉ để hiểu vì sao công thức đúng.</div>`,
            say: "Cách nên chọn khi thi cho bài này là cách hai: nhận ra tang théta bằng căn ba, suy ra sáu mươi độ, viết ma trận ngay trong ba mươi giây. Quy tắc chung: gặp góc đẹp như ba mươi, bốn lăm, sáu mươi, chín mươi độ thì dùng cách hai. Gặp đường thẳng hệ số xấu như ba x trừ bốn y bằng không thì dùng cách một. Cách ba để hiểu, không dùng khi thi." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc theo loại phép</span><ul><li><b>Đối xứng</b>: góc đẹp → công thức $2\theta$; không thì pháp tuyến.</li><li><b>Quay</b>: đọc ngay hai cột $(\cos\varphi,\sin\varphi)$, $(-\sin\varphi,\cos\varphi)$.</li><li><b>Chiếu</b>: $P=\dfrac{u\,{}^tu}{{}^tu\,u}$.</li><li><b>Vị tự</b>: $kI_2$.</li></ul></div>`,
            say: "Quy tắc theo từng loại phép. Phép đối xứng: góc đẹp dùng công thức hai théta, còn lại dùng pháp tuyến. Phép quay: đọc ngay hai cột là cô sin phi, sin phi và trừ sin phi, cô sin phi. Phép chiếu: u nhân u chuyển vị, chia u chuyển vị nhân u. Phép vị tự: k nhân ma trận đơn vị. Học thuộc bốn dòng này là làm được cả dạng ba." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử nhanh, tránh lỗi hay gặp", scenes: [
        { title: "Phép thử 10–30 giây", kind: "summary", steps: [
          { html: R`<div class="box ok"><span class="lbl">⚡ Thử lại trong 10 giây</span>① Vector chỉ phương của đường thẳng phải <b>đứng yên</b>: $A\,u=u$.<br>② Pháp tuyến phải <b>đổi dấu</b>: $A\,n=-n$.</div>`,
            say: "Mẹo thứ nhất, phép thử mười giây. Với phép đối xứng, vectơ chỉ phương của đường thẳng nằm trên đường thẳng nên phải đứng yên: A nhân u bằng u. Còn pháp tuyến thì bị lật sang phía bên kia nên đổi dấu: A nhân n bằng trừ n. Hai phép thử này chỉ cần nhân hai vectơ, ra đúng là chắc chắn không sai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Đặc điểm của ma trận đối xứng qua đường thẳng</span><ul><li>$\det A=-1$ (đảo hướng).</li><li>$A^2=I$ (làm hai lần = không làm gì).</li><li>$A={}^tA$ (đối xứng qua đường chéo).</li><li>Vết $=0$.</li></ul></div>`,
            say: "Mẹo thứ hai, bốn đặc điểm. Định thức bằng trừ một. Ma trận bình phương bằng ma trận đơn vị, vì đối xứng hai lần thì trở về chỗ cũ. Ma trận bằng chuyển vị của chính nó. Và vết, tức tổng hai phần tử đường chéo, bằng không. Chỉ cần liếc thấy một trong bốn điều này sai là em biết ngay mình tính nhầm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Nhầm $(a,b)$ <b>pháp tuyến</b> với <b>chỉ phương</b> ⇒ ra đối xứng qua đường vuông góc (dấu ngược).<br>② Quên nhân đôi: dùng $v-\operatorname{proj}$ thay vì $v-2\operatorname{proj}$ ⇒ ra phép chiếu.<br>③ Dùng $\theta$ thay vì $2\theta$.</div>`,
            say: "Ba bẫy hay gặp. Bẫy một: nhầm hệ số a, b với chỉ phương, trong khi đó là pháp tuyến, kết quả ra phép đối xứng qua đường vuông góc, tức cả ma trận bị đổi dấu. Bẫy hai: quên nhân đôi, dùng v trừ hình chiếu thay vì v trừ hai lần hình chiếu, kết quả ra phép chiếu chứ không phải phép đối xứng. Bẫy ba: dùng théta thay vì hai théta." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy cột – dòng &amp; phân biệt quay với đối xứng</span>Ma trận quay có dạng $\begin{pmatrix}c&-s\\s&c\end{pmatrix}$, $\det=+1$. Ma trận đối xứng có dạng $\begin{pmatrix}c&s\\s&-c\end{pmatrix}$, $\det=-1$. Ma trận quay <b>không</b> đối xứng qua đường chéo, nên xếp nhầm hàng/cột là sai.</div>`,
            say: "Cuối cùng, đừng lẫn phép quay với phép đối xứng. Ma trận quay có dạng c, trừ s, s, c, định thức cộng một. Ma trận đối xứng qua đường thẳng có dạng c, s, s, trừ c, định thức trừ một. Ma trận phép đối xứng thì bằng chuyển vị của nó nên xếp nhầm hàng cột không sai, nhưng ma trận quay thì sai ngay, nên luôn nhớ ảnh của e j là cột thứ j." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Cần nhớ khi gặp Dạng 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$A=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\[2pt]\frac{\sqrt3}2&\frac12\end{pmatrix}$$Cột 1 $=f(e_1)$, cột 2 $=f(e_2)$.</div>`,
            say: "Tổng kết. Đáp số của bài: ma trận phép đối xứng qua đường thẳng y bằng căn ba x có dòng một là trừ một phần hai, căn ba phần hai, dòng hai là căn ba phần hai, một phần hai. Cột một là ảnh của e một, cột hai là ảnh của e hai." },
          { html: R`<div class="box sum"><span class="lbl">Ba điều phải nhớ</span><ul><li>Ma trận chuẩn: <b>cột $j$ = $f(e_j)$</b> (Ch. IV §2.2).</li><li>Đối xứng: <b>Cách 2</b> nếu góc đẹp, <b>Cách 1</b> nếu không.</li><li>Thử: chỉ phương đứng yên, pháp tuyến đổi dấu, $\det=-1$, $A^2=I$.</li></ul></div>`,
            say: "Ba điều phải nhớ. Một: ma trận chuẩn có cột thứ j là ảnh của e j. Hai: phép đối xứng qua đường thẳng thì dùng công thức góc hai théta nếu góc đẹp, dùng pháp tuyến nếu đường thẳng có hệ số xấu. Ba: luôn thử lại trong mười giây, chỉ phương đứng yên, pháp tuyến đổi dấu, định thức trừ một, bình phương bằng ma trận đơn vị. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
