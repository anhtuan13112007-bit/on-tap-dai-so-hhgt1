/* Video giải bài — Chương 4, x5: Bài bổ sung (ánh xạ liên hợp ᵗf(e₁* + 2e₂*) và ma trận ᵗA) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/x5"] = {
    id: "g-x5", title: "Bài bổ sung x5 — Ánh xạ liên hợp và ma trận chuyển vị", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung x5 — Ánh xạ liên hợp</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f:\mathbb R^3\to\mathbb R^2$, $f(x,y,z)=(x+y,\ y-z)$. Gọi $(e_1^*,e_2^*)$ là cơ sở đối ngẫu của cơ sở chính tắc của $\mathbb R^2$. Tính $\,{}^tf(e_1^*+2e_2^*)$ và kiểm chứng ma trận của $\,{}^tf$ là $\,{}^tA$.</div>`,
            say: "Chào em. Hôm nay thầy giải thật chậm một bài về ánh xạ liên hợp, chương bốn, mục ba chấm ba và ba chấm bốn. Đề cho f từ R ba vào R hai, f của x, y, z bằng x cộng y, phẩy, y trừ z. Gọi e một sao, e hai sao là cơ sở đối ngẫu của cơ sở chính tắc của R hai. Yêu cầu: tính chuyển vị f của e một sao cộng hai e hai sao, và kiểm chứng ma trận của chuyển vị f là chuyển vị của A." },
          { html: R`<div class="chips"><span class="chip c1">$f:\mathbb R^3\to\mathbb R^2$</span><span class="chip c2">$u=e_1^*+2e_2^*\in(\mathbb R^2)^*$</span><span class="chip c3">$\,{}^tf:(\mathbb R^2)^*\to(\mathbb R^3)^*$</span></div><div class="callout">$u$ là <b>phiếm hàm</b> trên $\mathbb R^2$; kết quả $\,{}^tf(u)$ là phiếm hàm trên $\mathbb R^3$.</div>`,
            say: "Gạch chân các dữ kiện. Một: f đi từ R ba vào R hai. Hai: u bằng e một sao cộng hai e hai sao là một phiếm hàm trên R hai. Ba: chuyển vị f đi ngược chiều, từ không gian đối ngẫu của R hai sang không gian đối ngẫu của R ba. Vậy kết quả cần tìm là một phiếm hàm trên R ba, nghĩa là một biểu thức dạng a x cộng b y cộng c z, chứ không phải một vectơ." },
          { html: R`<div class="box ex"><span class="lbl">Mục tiêu</span>a) Tìm $\,{}^tf(u)$ dưới dạng $px+qy+rz$.<br>b) Tìm ma trận của $\,{}^tf$ trong các cơ sở đối ngẫu chính tắc và so với $\,{}^tA$.</div>`,
            say: "Mục tiêu cụ thể. Ý a: tính chuyển vị f của u, viết dưới dạng p x cộng q y cộng r z. Ý b: tìm ma trận của chuyển vị f trong các cơ sở đối ngẫu chính tắc, rồi so với ma trận chuyển vị của A, trong đó A là ma trận của f. Ý a có hai cách, ý b làm một cách trực tiếp từ định nghĩa." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra dạng 14 — phần ánh xạ liên hợp", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — khi nào?</span>Đề có ký hiệu $\,{}^tf$ ($f$ có chữ $t$ phía trên bên trái), hoặc “ánh xạ liên hợp”, hoặc “phiếm hàm $u\circ f$”.</div><div class="callout">Ba việc thường hỏi: tính $\,{}^tf(u)$ · tìm ma trận của $\,{}^tf$ · tính chất $\,{}^t(h\circ f)={}^tf\circ{}^th$.</div>`,
            say: "Dấu hiệu nhận ra dạng mười bốn, phần ánh xạ liên hợp: đề có ký hiệu chuyển vị f, hoặc chữ ánh xạ liên hợp, hoặc nói đến phiếm hàm u hợp f. Thường người ra đề hỏi ba việc: tính chuyển vị f của một phiếm hàm cụ thể, tìm ma trận của chuyển vị f, hoặc hỏi tính chất về hợp thành. Bài x năm hỏi hai việc đầu." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: trực tiếp $u\circ f$</span><span class="chip c2">Cách 2: nhân ma trận $\,{}^tA$</span></div><div class="callout">⏱ Cách 1 ≈ 1 phút · Cách 2 ≈ 1 phút. Đề yêu cầu kiểm chứng ⇒ dùng Cách 1 để tính, Cách 2 để kiểm tra chéo.</div>`,
            say: "Ý a có hai cách. Cách một: tính trực tiếp bằng định nghĩa, chuyển vị f của u bằng u hợp f. Cách hai: dùng ma trận, lấy chuyển vị của A nhân với tọa độ của u. Mỗi cách mất khoảng một phút. Vì đề còn yêu cầu kiểm chứng ma trận, ta dùng Cách một để tính và Cách hai để kiểm tra chéo; hai kết quả phải trùng nhau." },
          { html: R`<div class="box"><span class="lbl">Bài liên quan</span>Bài x4 (cơ sở đối ngẫu, mục 3.2) · Dạng 2 (ma trận chuẩn $A$ của $f$) · Dạng 14.</div>`,
            say: "Bài này liên quan đến bài x bốn, nơi em đã học cơ sở đối ngẫu; và đến dạng hai, vì ta cần ma trận chuẩn A của f. Nếu em còn lúng túng về cơ sở đối ngẫu, hãy xem lại video x bốn trước. Bây giờ thầy nhắc lại lý thuyết cần dùng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho hai cách", scenes: [
        { title: "Chương IV mục 3 và chương II", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §3.1–3.2</span>Cơ sở đối ngẫu của cơ sở chính tắc: $e_i^*=pr_i$, tức $e_i^*(x_1,\dots,x_n)=x_i$. Mọi phiếm hàm $\varphi=\sum\varphi(e_i)\,e_i^*$.</div><div class="callout">Ví dụ: $e_1^*(a,b)=a$, $e_2^*(a,b)=b$ ⇒ $u=e_1^*+2e_2^*$ là $u(a,b)=a+2b$.</div>`,
            say: "Lý thuyết thứ nhất, mục ba chấm một và ba chấm hai. Đối với cơ sở chính tắc, các phiếm hàm đối ngẫu e i sao chính là phép lấy tọa độ thứ i: e một sao của a, b bằng a; e hai sao của a, b bằng b. Do đó u bằng e một sao cộng hai e hai sao là phiếm hàm biến a, b thành a cộng hai b. Đây là bước đầu tiên cần làm: viết u thành biểu thức tường minh." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §3.3 — ánh xạ liên hợp</span>$f\in L_K(V,V')$ ⇒ $\,{}^tf:V'^*\to V^*$,$$\,{}^tf(u)=u\circ f,\ \text{ tức }\ (\,{}^tf(u))(x)=u(f(x)).$$</div><div class="callout">Đi <b>ngược chiều</b> $f$: nhận phiếm hàm của $V'$, trả phiếm hàm của $V$.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm ba, định nghĩa ánh xạ liên hợp. Với f từ V vào V phẩy, chuyển vị f đi từ V phẩy sao vào V sao, và chuyển vị f của u bằng u hợp f. Nghĩa là, tính tại vectơ x thì lấy f của x trước, rồi áp dụng u vào kết quả. Chú ý chiều: chuyển vị f nhận phiếm hàm trên V phẩy và trả về phiếm hàm trên V; nó đi ngược chiều với f." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §3.4 — ma trận của $\,{}^tf$</span>$$M_{\mathcal B'^*}^{\mathcal B^*}(\,{}^tf)={}^t\Big(M_{\mathcal B}^{\mathcal B'}(f)\Big)$$ Cột $k$ của ma trận $\,{}^tf$ = <b>dòng</b> $k$ của $A$.</div>`,
            say: "Lý thuyết thứ ba, mục ba chấm bốn. Ma trận của chuyển vị f, tính trong các cơ sở đối ngẫu, bằng ma trận chuyển vị của ma trận A của f. Theo quy ước giáo trình, chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích, nên với chuyển vị f, nguồn là cơ sở đối ngẫu B phẩy sao. Nói bằng lời: cột thứ k của ma trận chuyển vị f chính là dòng thứ k của A." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2 — ma trận $A$ của $f$</span>$A$ có cột $j$ là $f(e_j)$; cũng là hệ số của $x,y,z$ đọc <b>theo dòng</b>.</div><div class="box def"><span class="lbl">Ch. II — chuyển vị và nhân ma trận</span>$\,{}^tA$: dòng $\leftrightarrow$ cột. $(AX)_i=\sum_ja_{ij}x_j$. Cỡ: $A$ là $2\times3$ ⇒ $\,{}^tA$ là $3\times2$.</div>`,
            say: "Lý thuyết thứ tư, từ mục hai chấm hai và chương hai. Ma trận A của f có cột thứ j là f của e j, hoặc ta đọc các hệ số của x, y, z theo từng dòng. Ma trận chuyển vị đổi dòng thành cột. Và nhớ cỡ ma trận: A cỡ hai nhân ba, vì f đi từ R ba vào R hai; do đó chuyển vị A cỡ ba nhân hai, đúng với việc chuyển vị f đi từ R hai sao sang R ba sao." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: trực tiếp u∘f", title: "Thế $f(x,y,z)$ vào $u$ (≈ 1 phút)", scenes: [
        { title: "Tính ᵗf(u) = u∘f", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, viết $u(a,b)$ tường minh rồi tính $u(f(x,y,z))$ và rút gọn.</div>`,
            say: "Ý a, Cách một. Em hãy dừng video lại và thử làm theo cách này trước: viết u của a, b thành biểu thức rõ ràng, sau đó thay a bằng x cộng y và b bằng y trừ z vào, rồi rút gọn. Xong hoặc bí thì bấm tiếp, thầy sẽ làm từng bước cùng em.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Viết $u$ tường minh:</span></div>$$u(a,b)=e_1^*(a,b)+2e_2^*(a,b)=a+2b$$`,
            say: "Bước một: viết u tường minh. U của a, b bằng e một sao của a, b cộng hai nhân e hai sao của a, b, bằng a cộng hai b. Đây là phiếm hàm trên R hai, nhận hai số a, b và trả về một số." },
          { html: R`<div class="step"><b class="n">2</b><span>Theo định nghĩa (Ch. IV §3.3):</span></div>$$(\,{}^tf(u))(x,y,z)=u\big(f(x,y,z)\big)=u(x+y,\ y-z)$$`,
            say: "Bước hai: dùng định nghĩa. Chuyển vị f của u, tính tại x, y, z, bằng u của f của x, y, z. Mà f của x, y, z là cặp x cộng y, phẩy, y trừ z. Vậy ta cần tính u tại cặp này: a bằng x cộng y, còn b bằng y trừ z." },
          { html: R`<div class="step"><b class="n">3</b><span>Thế $a=x+y$, $b=y-z$ vào $u(a,b)=a+2b$:</span></div>$$u(x+y,\,y-z)=(x+y)+2(y-z)$$`,
            say: "Bước ba: thay vào công thức u của a, b bằng a cộng hai b. A là x cộng y, b là y trừ z. Ta được x cộng y, cộng hai nhân y trừ z. Chú ý dấu ngoặc: hai nhân cả y trừ z, nên hai nhân y và trừ hai nhân z." },
          { html: R`<div class="step"><b class="n">4</b><span>Rút gọn:</span></div>$$x+y+2y-2z=x+3y-2z$$<div class="callout">$\,{}^tf(u)=x+3y-2z=e_1^*+3e_2^*-2e_3^*$ (trong $(\mathbb R^3)^*$)</div>`,
            say: "Bước bốn: rút gọn. X cộng y cộng hai y trừ hai z bằng x cộng ba y trừ hai z. Vậy chuyển vị f của u là phiếm hàm x cộng ba y trừ hai z trên R ba. Trong cơ sở đối ngẫu chính tắc của R ba sao, nó có tọa độ một, ba, trừ hai. Đây là đáp số ý a, mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: nhân ma trận ᵗA", title: R`Lấy $\,{}^tA$ nhân tọa độ của $u$ (≈ 1 phút)`, scenes: [
        { title: "Dùng ma trận chuyển vị", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, viết ma trận $A$ của $f$, chuyển vị thành $\,{}^tA$ rồi nhân với $\begin{pmatrix}1\\2\end{pmatrix}$ (tọa độ của $u$).</div>`,
            say: "Ý a, Cách hai. Em hãy dừng video lại và thử làm theo cách này trước: đọc ma trận A của f từ công thức, lấy chuyển vị, rồi nhân với cột một, hai, chính là tọa độ của u trong cơ sở đối ngẫu. Kết quả là tọa độ của chuyển vị f của u trong cơ sở đối ngẫu của R ba.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đọc $A$ theo <b>dòng</b>: dòng 1 là hệ số của $x+y$, dòng 2 là hệ số của $y-z$:</span></div>$$A=\begin{pmatrix}1&1&0\\0&1&-1\end{pmatrix}$$`,
            say: "Bước một: lập A. Tọa độ thứ nhất của f là x cộng y, hệ số của x, y, z là một, một, không: đó là dòng một. Tọa độ thứ hai là y trừ z, hệ số là không, một, trừ một: đó là dòng hai. Vậy A là ma trận hai nhân ba: một, một, không ở dòng trên; không, một, trừ một ở dòng dưới." },
          { html: R`<div class="step"><b class="n">2</b><span>Chuyển vị: dòng thành cột.</span></div>$$\,{}^tA=\begin{pmatrix}1&0\\1&1\\0&-1\end{pmatrix}$$<div class="callout">Cỡ $3\times2$.</div>`,
            say: "Bước hai: chuyển vị. Dòng một của A là một, một, không trở thành cột một của chuyển vị A. Dòng hai của A là không, một, trừ một trở thành cột hai. Vậy chuyển vị A là ma trận ba nhân hai: một, không; một, một; không, trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>Tọa độ của $u=1\cdot e_1^*+2\cdot e_2^*$ là $\begin{pmatrix}1\\2\end{pmatrix}$. Nhân:</span></div>$$\,{}^tA\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}1\cdot1+0\cdot2\\1\cdot1+1\cdot2\\0\cdot1+(-1)\cdot2\end{pmatrix}$$`,
            say: "Bước ba: u bằng một nhân e một sao cộng hai nhân e hai sao nên tọa độ của u là cột một, hai. Nhân chuyển vị A với cột này. Dòng một: một nhân một cộng không nhân hai. Dòng hai: một nhân một cộng một nhân hai. Dòng ba: không nhân một cộng trừ một nhân hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Tính số:</span></div>$$\begin{pmatrix}1+0\\1+2\\0-2\end{pmatrix}=\begin{pmatrix}1\\3\\-2\end{pmatrix}$$<div class="callout">⇒ $\,{}^tf(u)=1\cdot e_1^*+3e_2^*-2e_3^*=x+3y-2z$ — trùng Cách 1 ✔</div>`,
            say: "Bước bốn: tính số. Dòng một: một cộng không bằng một. Dòng hai: một cộng hai bằng ba. Dòng ba: không trừ hai bằng trừ hai. Được cột một, ba, trừ hai, nghĩa là chuyển vị f của u bằng e một sao cộng ba e hai sao trừ hai e ba sao, tức là x cộng ba y trừ hai z. Trùng hoàn toàn với Cách một." }
        ]}
      ]},

      /* ================= Ý b) ================= */
      { sec: "Ý b) — Kiểm chứng ma trận của ᵗf là ᵗA", title: R`Tính $\,{}^tf(e_k^*)$ từ định nghĩa, xếp thành cột`, scenes: [
        { title: "Tìm ma trận của ᵗf từ định nghĩa", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ Em hãy dừng video, tính $\,{}^tf(e_1^*)$ và $\,{}^tf(e_2^*)$ bằng $u\circ f$, tìm tọa độ trong $(e_1^*,e_2^*,e_3^*)$ của $\mathbb R^3$, xếp thành cột.</div>`,
            say: "Ý b, kiểm chứng. Em hãy dừng video lại và thử làm theo cách này trước: tính chuyển vị f của e một sao và chuyển vị f của e hai sao trực tiếp bằng định nghĩa, tìm tọa độ của chúng trong cơ sở đối ngẫu chính tắc của R ba, rồi xếp hai tọa độ thành hai cột. So sánh với chuyển vị A.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận của $\,{}^tf$: cột $k$ là tọa độ của $\,{}^tf(e_k^*)$ trong $(e_1^*,e_2^*,e_3^*)$.</span></div><div class="callout">Giống dạng 2: cột = ảnh của vectơ cơ sở — ở đây cơ sở là $e_1^*,e_2^*$.</div>`,
            say: "Bước một: nhớ lại cách lập ma trận của một ánh xạ tuyến tính: cột thứ k là tọa độ của ảnh của vectơ cơ sở thứ k. Ở đây ánh xạ là chuyển vị f, các vectơ cơ sở là e một sao và e hai sao của R hai, và tọa độ lấy trong cơ sở đối ngẫu chính tắc của R ba. Vậy ta cần tính hai ảnh." },
          { html: R`<div class="step"><b class="n">2</b><span>$u=e_1^*$:</span></div>$$(\,{}^tf(e_1^*))(x,y,z)=e_1^*(x+y,\,y-z)=x+y$$<div class="callout">Tọa độ: $x+y=1\cdot e_1^*+1\cdot e_2^*+0\cdot e_3^*$ ⇒ $(1,1,0)$.</div>`,
            say: "Bước hai: chuyển vị f của e một sao tính tại x, y, z bằng e một sao của cặp x cộng y, phẩy, y trừ z. E một sao lấy tọa độ thứ nhất, nên ra x cộng y. Tọa độ trong cơ sở đối ngẫu của R ba là hệ số của x, y, z, tức là một, một, không. Đây là cột thứ nhất." },
          { html: R`<div class="step"><b class="n">3</b><span>$u=e_2^*$:</span></div>$$(\,{}^tf(e_2^*))(x,y,z)=e_2^*(x+y,\,y-z)=y-z$$<div class="callout">Tọa độ: $(0,\,1,\,-1)$.</div>`,
            say: "Bước ba: chuyển vị f của e hai sao tính tại x, y, z bằng e hai sao của cặp x cộng y, phẩy, y trừ z. E hai sao lấy tọa độ thứ hai, nên ra y trừ z. Hệ số của x, y, z là không, một, trừ một. Đây là cột thứ hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Xếp hai cột:</span></div>$$M(\,{}^tf)=\begin{pmatrix}1&0\\1&1\\0&-1\end{pmatrix}={}^tA\ \checkmark$$<div class="callout">Quy tắc: cột $k$ của ma trận $\,{}^tf$ = dòng $k$ của $A$.</div>`,
            say: "Bước bốn: xếp hai cột lại được ma trận ba nhân hai: một, không; một, một; không, trừ một. Đó chính xác là chuyển vị A mà ta đã lập ở Cách hai. Vậy ma trận của chuyển vị f bằng chuyển vị của A, đúng như mục ba chấm bốn. Quy tắc dễ nhớ: cột thứ k của ma trận chuyển vị f chính là dòng thứ k của A." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm tra chéo bằng tuyến tính</span>$\,{}^tf(e_1^*+2e_2^*)=\,{}^tf(e_1^*)+2\,{}^tf(e_2^*)=(x+y)+2(y-z)=x+3y-2z$ ✔</div>`,
            say: "Bước năm: một phép kiểm tra chéo rất đẹp. Vì chuyển vị f là ánh xạ tuyến tính, chuyển vị f của e một sao cộng hai e hai sao bằng chuyển vị f của e một sao cộng hai lần chuyển vị f của e hai sao. Tức là x cộng y, cộng hai nhân y trừ z, bằng x cộng ba y trừ hai z. Lại ra cùng đáp số: ba con đường, một kết quả." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. $u\circ f$ trực tiếp</td><td>Ch. IV 3.3</td><td>≈ 1 phút</td><td>Đề cho $u$ và công thức $f$</td></tr><tr><td>2. $\,{}^tA\cdot[u]$</td><td>Ch. IV 3.4, Ch. II</td><td>≈ 1 phút</td><td>Có sẵn $A$, nhiều $u$</td></tr></table>`,
            say: "Bảng so sánh. Cách một: tính trực tiếp u hợp f, dùng mục ba chấm ba, khoảng một phút, dùng khi đề cho sẵn u và công thức của f. Cách hai: nhân chuyển vị A với tọa độ của u, dùng mục ba chấm bốn và chương hai, cũng khoảng một phút, dùng khi đã có ma trận A, hoặc cần tính chuyển vị f cho nhiều phiếm hàm u khác nhau." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Tính bằng <b>Cách 1</b>; kiểm chứng bằng <b>Cách 2</b> và phần ý b (cột $k$ của $\,{}^tA$ = dòng $k$ của $A$).</div><div class="box warn"><span class="lbl">Quy tắc chung</span>① Một phiếm hàm $u$ cụ thể ⇒ thế $f$ vào $u$.<br>② Nhiều $u$ hoặc đề hỏi ma trận ⇒ lập $A$, chuyển vị.<br>③ Luôn kiểm tra cỡ: $A$ là $m\times n$ ⇒ $\,{}^tA$ là $n\times m$.</div>`,
            say: "Kết luận cho bài này: tính bằng Cách một cho nhanh và ít sai; rồi dùng Cách hai cùng với phần kiểm chứng ở ý b để kiểm tra chéo, đúng như đề yêu cầu. Quy tắc chung: gặp một phiếm hàm u cụ thể thì thế f vào u; gặp nhiều phiếm hàm hoặc đề hỏi ma trận thì lập A rồi chuyển vị; và luôn kiểm tra cỡ ma trận: A cỡ m nhân n thì chuyển vị A cỡ n nhân m." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại bằng giá trị trên $e_j$ (15 giây)</span>Tọa độ của $\varphi$ trong cơ sở đối ngẫu chính là $\varphi(e_j)$ (Ch. IV §3.2). Với $\varphi=\,{}^tf(u)$: $\varphi(e_j)=u(f(e_j))$.<br>$f(e_1)=(1,0)$, $f(e_2)=(1,1)$, $f(e_3)=(0,-1)$ ⇒ $u=a+2b$ cho $1,\ 3,\ -2$ ✔</div>`,
            say: "Mẹo thứ nhất, thử lại trong mười lăm giây. Tọa độ của một phiếm hàm trong cơ sở đối ngẫu chính là giá trị của nó trên các vectơ cơ sở. Với phi bằng chuyển vị f của u, phi của e j bằng u của f của e j. Ta có f của e một là một, không; f của e hai là một, một; f của e ba là không, trừ một. Áp dụng u của a, b bằng a cộng hai b, được một, ba và trừ hai. Đúng bằng tọa độ đã tìm." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử bằng một điểm</span>$(x,y,z)=(1,1,1)$: $f=(2,0)$, $u(2,0)=2$; công thức $1+3-2=2$ ✔</div><div class="box sum"><span class="lbl">⚡ Kiểm tra cỡ</span>$f:\mathbb R^3\to\mathbb R^2$ ⇒ $\,{}^tf:(\mathbb R^2)^*\to(\mathbb R^3)^*$ ⇒ $\,{}^tA$ là $3\times2$; kết quả có <b>3</b> tọa độ.</div>`,
            say: "Mẹo thứ hai: thử bằng một điểm. Lấy x, y, z bằng một, một, một. F của điểm này là hai, không, và u của hai, không bằng hai cộng không, bằng hai. Công thức x cộng ba y trừ hai z cho một cộng ba trừ hai, bằng hai. Khớp. Mẹo thứ ba: kiểm tra cỡ. Vì chuyển vị f đi từ đối ngẫu của R hai sang đối ngẫu của R ba, kết quả phải có ba tọa độ, và chuyển vị A phải cỡ ba nhân hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — nhầm chiều</span>Kết luận “$\,{}^tf(u)\in\mathbb R^2$” hay “$\,{}^tf$ nhận vectơ của $\mathbb R^3$” là <b>sai</b>. $\,{}^tf$ nhận phiếm hàm của $\mathbb R^2$ và trả phiếm hàm của $\mathbb R^3$.</div><div class="box warn"><span class="lbl">Bẫy 2 — dùng $A$ thay vì $\,{}^tA$</span>$A(1,2)^T$ không nhân được ($2\times3$ nhân $2\times1$). Dùng $\,{}^tA$ ($3\times2$).</div>`,
            say: "Bẫy thứ nhất: nhầm chiều. Chuyển vị f nhận phiếm hàm trên R hai và trả về phiếm hàm trên R ba; không phải vectơ của R hai hay R ba. Bẫy thứ hai: dùng ma trận A thay cho chuyển vị A. Phép nhân A với cột một, hai thậm chí không thực hiện được, vì A cỡ hai nhân ba còn cột chỉ có hai số. Nếu em thấy phép nhân không khớp cỡ, hãy nghĩ đến việc chuyển vị." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — thứ tự hợp thành</span>$\,{}^tf(u)=u\circ f$ (<b>$u$ ngoài, $f$ trong</b>). $f\circ u$ không có nghĩa: $u$ trả về một số, không đưa vào $f$ được.</div><div class="box warn"><span class="lbl">Bẫy 4 — mất dấu ngoặc</span>$u(f)=(x+y)+2(y-z)$, không phải $x+y+2y-z$.</div>`,
            say: "Bẫy thứ ba: nhầm thứ tự. Chuyển vị f của u bằng u hợp f, nghĩa là f chạy trước, u chạy sau. Còn f hợp u vô nghĩa, vì u trả về một số thực, không đưa vào f được. Bẫy thứ tư: mất dấu ngoặc khi thay vào. Hai nhân y trừ z là hai y trừ hai z, nên kết quả đúng là x cộng ba y trừ hai z; nếu quên nhân hai cho z, em sẽ ra x cộng ba y trừ z, sai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài x5", scenes: [
        { title: "Tóm tắt bài x5", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $\,{}^tf(e_1^*+2e_2^*)=x+3y-2z=e_1^*+3e_2^*-2e_3^*$.<br>b) Ma trận của $\,{}^tf$ là $\begin{pmatrix}1&0\\1&1\\0&-1\end{pmatrix}={}^tA$ ✔.</div>`,
            say: "Tổng kết bài x năm. Ý a: chuyển vị f của e một sao cộng hai e hai sao bằng x cộng ba y trừ hai z, tức tọa độ một, ba, trừ hai trong cơ sở đối ngẫu của R ba. Ý b: ma trận của chuyển vị f gồm hai cột một, một, không và không, một, trừ một, đúng bằng chuyển vị của A." },
          { html: R`<div class="box"><span class="lbl">Ba điều phải nhớ</span><div class="step"><b class="n">1</b><span>$\,{}^tf(u)=u\circ f$ — thế $f$ vào $u$.</span></div><div class="step"><b class="n">2</b><span>$\,{}^tf$ đi <b>ngược chiều</b>; ma trận là $\,{}^tA$ (cột $k$ = dòng $k$ của $A$).</span></div><div class="step"><b class="n">3</b><span>Thử: $\varphi(e_j)=u(f(e_j))$.</span></div></div>`,
            say: "Ba điều cần nhớ. Một: chuyển vị f của u bằng u hợp f, tức là thế f vào u. Hai: chuyển vị f đi ngược chiều, và ma trận của nó là chuyển vị của A, trong đó cột thứ k bằng dòng thứ k của A. Ba: thử lại bằng cách tính giá trị trên các vectơ cơ sở, phi của e j bằng u của f của e j. Em hãy xem lại video dạng mười bốn để thấy toàn bộ dạng bài. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
