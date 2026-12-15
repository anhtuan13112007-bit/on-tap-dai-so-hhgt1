/* Video giải bài — Chương 3, e12: Bài 12 — Giáo trình (L(cos kx) = L(cos^k x)) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e12"] = {
    id: "g-e12", title: "Bài 12 — hai không gian sinh bởi các hàm cos kx và cos mũ k của x bằng nhau", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 12 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong không gian các hàm $\mathbb R\to\mathbb R$, đặt $\varphi_k(x)=\cos kx$, $\ \psi_k(x)=\cos^kx$. Chứng minh $$L(\varphi_0,\varphi_1,\varphi_2)=L(\psi_0,\psi_1,\psi_2).$$</div>`,
            say: "Chào em. Đây là video của bài mười hai chương ba. Trong không gian các hàm số thực xác định trên toàn bộ trục số, ta đặt phi k của x bằng cos của k x, và psi k của x bằng cos x lũy thừa k. Đề yêu cầu chứng minh không gian sinh bởi phi không, phi một, phi hai bằng không gian sinh bởi psi không, psi một, psi hai." },
          { html: R`<div class="chips"><span class="chip c1">$\varphi_0=\cos0x=1$, $\ \psi_0=\cos^0x=1$</span><span class="chip c2">$\varphi_1=\psi_1=\cos x$</span><span class="chip c3">$\varphi_2=\cos2x$, $\ \psi_2=\cos^2x$</span></div><div class="callout">Hai hệ chỉ khác nhau ở <b>phần tử cuối</b>: $\cos2x$ so với $\cos^2x$. Công cụ: <b>công thức nhân đôi</b>.</div>`,
            say: "Thầy gạch chân dữ kiện bằng cách viết rõ ba hàm của mỗi hệ. Phi không bằng cos không x, tức hàm hằng một, và psi không cũng là hàm hằng một. Phi một và psi một đều là cos x. Hai hệ chỉ khác nhau ở phần tử cuối: cos hai x và cos bình x. Mối liên hệ giữa hai hàm này chính là công thức nhân đôi mà em đã học ở lớp mười một." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 — phần không gian sinh, ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 7: không gian hàm</span><span class="chip c2">Phần “không gian sinh”: $L(A)=L(B)$</span></div><div class="box warn"><span class="lbl">Dấu hiệu</span>Đề cho hai hệ hàm $A,B$ và yêu cầu <b>chứng minh $L(A)=L(B)$</b> ⇒ hai bao hàm, mỗi chiều dùng một công thức lượng giác.</div>`,
            say: "Nhận diện. Đây là dạng bảy, phần không gian sinh bởi các hàm. Dấu hiệu rất rõ: đề cho hai hệ hàm và yêu cầu chứng minh hai không gian sinh bằng nhau. Tư tưởng chung là hai bao hàm ngược chiều, và mỗi chiều dùng một công thức lượng giác để biểu diễn hàm này qua hàm kia. Ở bài này, công thức đó chỉ có một: công thức nhân đôi." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hai bao hàm — Ch. III §1.3</span><span class="chip c2">Cách 2: ma trận chuyển $T$ — Ch. III §2.5, Ch. II §2.4</span><span class="chip c3">Cách 3: một bao hàm + số chiều — Ch. III §2.3</span></div>`,
            say: "Ba cách giải. Cách một: chứng minh hai bao hàm ngược chiều, dùng định nghĩa không gian sinh là không gian con bé nhất, chương ba mục một chấm ba. Cách hai: lập ma trận chuyển giữa hai hệ, chỉ ra ma trận khả nghịch, dùng kiến thức chương hai mục hai chấm bốn. Cách ba: chứng minh một bao hàm, rồi so sánh số chiều bằng mệnh đề hai chấm bốn. Ta giải trọn cả ba để thấy cách nào nhanh nhất." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Không gian sinh, nhân đôi, ma trận chuyển, số chiều", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.3 — $L(A)$ là không gian con bé nhất</span>$L(A)$ = không gian con <b>bé nhất</b> chứa $A$. Do đó: $A\subset L(B)\ \Rightarrow\ L(A)\subset L(B)$.</div>`,
            say: "Công cụ thứ nhất, chương ba mục một chấm ba. Không gian sinh L của A là không gian con bé nhất chứa A. Hệ quả rất hay dùng: nếu mọi phần tử của A đều nằm trong L của B, thì L của A nằm trong L của B. Vì L của B là một không gian con chứa A, còn L của A là không gian con bé nhất chứa A nên nó phải nhỏ hơn." },
          { html: R`<div class="box thm"><span class="lbl">Lớp 11 — công thức nhân đôi</span>$\cos2x=2\cos^2x-1\iff\cos^2x=\dfrac12+\dfrac12\cos2x$.</div>`,
            say: "Công cụ thứ hai, lượng giác lớp mười một. Cos hai x bằng hai cos bình x trừ một. Chuyển vế chia hai, ta có công thức ngược: cos bình x bằng một phần hai cộng một phần hai cos hai x. Hai công thức này là hai chiều của cùng một đẳng thức, và đây là chìa khóa cho hai bao hàm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.5 + Ch. II §2.4 — ma trận chuyển</span>Nếu $(\varphi_0,\varphi_1,\varphi_2)=(\psi_0,\psi_1,\psi_2)\,T$ với $T$ <b>khả nghịch</b> thì $(\psi)=(\varphi)\,T^{-1}$: mỗi hệ là tổ hợp của hệ kia.</div>`,
            say: "Công cụ thứ ba, ma trận chuyển, chương ba mục hai chấm năm và chương hai mục hai chấm bốn. Nếu ta viết được hệ phi bằng hệ psi nhân một ma trận T, trong đó cột j của T chứa hệ số của phi j theo các psi, và T khả nghịch, thì nhân hai vế với T nghịch đảo ta được hệ psi bằng hệ phi nhân T nghịch đảo. Tức mỗi hệ là tổ hợp tuyến tính của hệ còn lại." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III Mệnh đề 2.4 (v)</span>$W\subset V$ không gian con, $V$ hữu hạn chiều: $\dim W\le\dim V$, và <b>dấu “=” xảy ra $\iff W=V$</b>. Hệ $m$ vector sinh ra không gian có $\dim\le m$.</div>`,
            say: "Công cụ thứ tư, chương ba, mệnh đề hai chấm bốn phần năm. Nếu W là không gian con của V, V hữu hạn chiều, thì số chiều của W nhỏ hơn hoặc bằng số chiều của V, và dấu bằng xảy ra khi và chỉ khi W bằng V. Ngoài ra, không gian sinh bởi m vector có số chiều không vượt quá m. Cách ba sẽ dùng mệnh đề này." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Hai bao hàm ngược chiều", title: "Dùng công thức nhân đôi hai lần (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chiều 1: viết $\varphi_0,\varphi_1,\varphi_2$ qua $\psi_0,\psi_1,\psi_2$. Chiều 2: viết $\psi_0,\psi_1,\psi_2$ qua $\varphi_0,\varphi_1,\varphi_2$. Kết luận bằng ý “$L$ là không gian con bé nhất”.</div>`,
            say: "Cách một, hai bao hàm ngược chiều. Em hãy dừng video và thử làm theo cách này trước. Chiều thứ nhất: viết mỗi hàm phi qua các hàm psi, dùng công thức cos hai x bằng hai cos bình x trừ một. Chiều thứ hai: viết mỗi hàm psi qua các hàm phi, dùng công thức ngược. Rồi kết luận hai bao hàm cho đẳng thức. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\varphi_0(x)=\cos0=1=\psi_0(x)$, $\ \varphi_1(x)=\cos x=\psi_1(x)$.</span></div>`,
            say: "Bước một: các phần tử giống nhau ở hai hệ. Phi không của x là cos của không, bằng một, và bằng psi không của x. Phi một của x bằng cos x và bằng psi một của x. Vậy phi không bằng psi không, phi một bằng psi một. Ta chỉ cần nói một câu cho hai hàm này, không phải làm gì thêm." },
          { html: R`<div class="step"><b class="n">2</b><span>$\varphi_2(x)=\cos2x=2\cos^2x-1$</span></div>$$\varphi_2=2\psi_2-\psi_0$$`,
            say: "Bước hai: phi hai của x bằng cos hai x. Theo công thức nhân đôi, bằng hai cos bình x trừ một. Cos bình x là psi hai của x, và một là psi không của x. Vậy phi hai bằng hai lần psi hai trừ psi không, một đẳng thức giữa các hàm, đúng với mọi số thực x." },
          { html: R`<div class="step"><b class="n">3</b><span>Cả ba hàm $\varphi_0,\varphi_1,\varphi_2$ đều thuộc $L(\psi_0,\psi_1,\psi_2)$.</span></div><div class="callout">$L(\varphi)$ là không gian con <b>bé nhất</b> chứa $\varphi_0,\varphi_1,\varphi_2$ ⇒ $\ L(\varphi)\subset L(\psi)$.</div>`,
            say: "Bước ba: phi không bằng psi không, phi một bằng psi một, phi hai bằng hai psi hai trừ psi không. Cả ba đều là tổ hợp tuyến tính của psi, tức thuộc L của psi. Mà L của phi là không gian con bé nhất chứa ba hàm phi, nên L của phi nằm trong L của psi. Đó là bao hàm thứ nhất." },
          { html: R`<div class="step"><b class="n">4</b><span>$\cos^2x=\dfrac{1+\cos2x}2=\dfrac12\cdot1+\dfrac12\cos2x$</span></div>$$\psi_2=\tfrac12\varphi_0+\tfrac12\varphi_2$$`,
            say: "Bước bốn, chiều ngược lại. Từ công thức nhân đôi, cos bình x bằng một cộng cos hai x, tất cả chia hai. Tức cos bình x bằng một phần hai nhân một, cộng một phần hai nhân cos hai x. Một là phi không, cos hai x là phi hai. Vậy psi hai bằng một phần hai phi không cộng một phần hai phi hai." },
          { html: R`<div class="step"><b class="n">5</b><span>$\psi_0=\varphi_0$, $\ \psi_1=\varphi_1$, $\ \psi_2=\tfrac12\varphi_0+\tfrac12\varphi_2$ ⇒ $\psi_0,\psi_1,\psi_2\in L(\varphi)$</span></div>`,
            say: "Bước năm: psi không bằng phi không, psi một bằng phi một, psi hai bằng một phần hai phi không cộng một phần hai phi hai. Cả ba hàm psi đều là tổ hợp tuyến tính của các hàm phi, nên thuộc L của phi. Lập luận y hệt bước ba: L của psi là không gian con bé nhất chứa các psi, nên L của psi nằm trong L của phi." },
          { html: R`$$L(\varphi_0,\varphi_1,\varphi_2)\subset L(\psi_0,\psi_1,\psi_2)\ \text{ và }\ L(\psi_0,\psi_1,\psi_2)\subset L(\varphi_0,\varphi_1,\varphi_2)$$<div class="callout">Hai bao hàm ngược chiều ⇒ <b>bằng nhau</b>. Cách 1 ≈ 3 phút.</div>`,
            say: "Kết luận: có hai bao hàm ngược chiều, nên hai không gian sinh bằng nhau. Em nhớ phải nói rõ cả hai chiều, chỉ một chiều là thiếu. Cách này chỉ dùng đúng một công thức nhân đôi, viết theo hai hướng, mất khoảng ba phút, và là cách trình bày chuẩn nhất của chương ba." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ma trận chuyển khả nghịch", title: "T có det = 2 ≠ 0 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập ma trận $T$ ($3\times3$) sao cho $(\varphi_0,\varphi_1,\varphi_2)=(\psi_0,\psi_1,\psi_2)T$: cột $j$ ghi hệ số của $\varphi_j$ theo $\psi_0,\psi_1,\psi_2$. Tính $\det T$.</div>`,
            say: "Cách hai, ma trận chuyển. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận T cỡ ba nhân ba: cột thứ j chứa các hệ số của phi j khi viết theo psi không, psi một, psi hai. Rồi tính định thức của T. Nếu khác không thì T khả nghịch. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\varphi_0=1\psi_0+0\psi_1+0\psi_2$ ⇒ cột 1 $=(1,0,0)$</span></div><div class="step"><b class="n">2</b><span>$\varphi_1=0\psi_0+1\psi_1+0\psi_2$ ⇒ cột 2 $=(0,1,0)$</span></div>`,
            say: "Bước một và hai: viết cột. Phi không bằng một lần psi không, cộng không lần psi một, cộng không lần psi hai, nên cột một là một, không, không. Phi một bằng không lần psi không, một lần psi một, không lần psi hai, nên cột hai là không, một, không. Hai cột đầu giống ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">3</b><span>$\varphi_2=-1\psi_0+0\psi_1+2\psi_2$ ⇒ cột 3 $=(-1,0,2)$</span></div>$$T=\begin{pmatrix}1&0&-1\\0&1&0\\0&0&2\end{pmatrix}$$`,
            say: "Bước ba: phi hai bằng trừ một lần psi không, cộng không lần psi một, cộng hai lần psi hai, lấy từ đẳng thức phi hai bằng hai psi hai trừ psi không. Cột ba là trừ một, không, hai. Ghép ba cột lại ta được ma trận T gồm dòng một là một, không, trừ một; dòng hai là không, một, không; dòng ba là không, không, hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$T$ tam giác trên ⇒ $\det T=1\cdot1\cdot2=2\neq0$ ⇒ $T$ <b>khả nghịch</b> (Ch. II §2.4).</span></div>`,
            say: "Bước bốn: T là ma trận tam giác trên, nên định thức bằng tích các phần tử trên đường chéo, một nhân một nhân hai, bằng hai. Định thức khác không, nên T khả nghịch, theo chương hai mục hai chấm bốn. Phép tính này chỉ mất vài giây vì ma trận quá thưa." },
          { html: R`<div class="step"><b class="n">5</b><span>$(\psi)=(\varphi)\,T^{-1}$, $\ T^{-1}=\begin{pmatrix}1&0&\tfrac12\\0&1&0\\0&0&\tfrac12\end{pmatrix}$</span></div>`,
            say: "Bước năm: vì T khả nghịch, nhân hai vế bên phải với T nghịch đảo, ta được hệ psi bằng hệ phi nhân T nghịch đảo. Tính T nghịch đảo: dòng ba chia hai, rồi cộng dòng ba vào dòng một. Kết quả: dòng một là một, không, một phần hai; dòng hai là không, một, không; dòng ba là không, không, một phần hai. Cột ba cho đúng psi hai bằng nửa phi không cộng nửa phi hai." },
          { html: R`<div class="callout">$(\varphi)=(\psi)T$ ⇒ mỗi $\varphi_j\in L(\psi)$ ⇒ $L(\varphi)\subset L(\psi)$.<br>$(\psi)=(\varphi)T^{-1}$ ⇒ mỗi $\psi_j\in L(\varphi)$ ⇒ $L(\psi)\subset L(\varphi)$.<br>⇒ <b>$L(\varphi)=L(\psi)$</b>. Cách 2 ≈ 2 phút.</div>`,
            say: "Kết luận. Từ hệ phi bằng hệ psi nhân T, mỗi hàm phi là tổ hợp của các hàm psi, nên L của phi nằm trong L của psi. Từ hệ psi bằng hệ phi nhân T nghịch đảo, mỗi hàm psi là tổ hợp của các hàm phi, nên L của psi nằm trong L của phi. Vậy hai không gian bằng nhau. Cách hai mất khoảng hai phút, nhưng thực chất vẫn dùng công thức nhân đôi để lập T." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Một bao hàm + số chiều", title: "Chứng minh ĐLTT rồi so sánh dim (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng bao hàm $L(\varphi)\subset L(\psi)$ (Cách 1, bước 3). Chứng minh $1,\cos x,\cos2x$ ĐLTT (thay $x=0,\frac\pi2,\pi$), suy ra $\dim L(\varphi)=3$, rồi so sánh với $\dim L(\psi)$.</div>`,
            say: "Cách ba, một bao hàm cộng số chiều. Em hãy dừng video và thử làm theo cách này trước. Đã có bao hàm L phi nằm trong L psi. Hãy chứng minh ba hàm một, cos x, cos hai x độc lập tuyến tính bằng cách thay x bằng không, pi chia hai và pi, từ đó suy ra số chiều của L phi bằng ba, rồi so sánh với số chiều của L psi. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $\alpha+\beta\cos x+\gamma\cos2x=0$ với <b>mọi</b> $x\in\mathbb R$ (hàm 0 của không gian hàm).</span></div><div class="callout">Hàm xác định trên cả $\mathbb R$ ⇒ được thay <b>mọi</b> giá trị $x$.</div>`,
            say: "Bước một: giả sử một tổ hợp của ba hàm bằng hàm không, tức anpha cộng bêta cos x cộng gamma cos hai x bằng không với mọi x thực. Vì không gian ở đây là các hàm xác định trên toàn bộ trục số, ta được tự do thay bất kỳ giá trị nào của x, vì đẳng thức đúng với mọi x." },
          { html: R`<div class="step"><b class="n">2</b><span>$x=0$: $\ \alpha+\beta+\gamma=0$</span></div><div class="step"><b class="n">3</b><span>$x=\pi$: $\ \alpha-\beta+\gamma=0$</span></div><div class="step"><b class="n">4</b><span>$x=\frac\pi2$: $\ \alpha-\gamma=0$</span></div>`,
            say: "Bước hai, x bằng không: cos không bằng một, cos không bằng một, nên anpha cộng bêta cộng gamma bằng không. Bước ba, x bằng pi: cos pi bằng trừ một, cos hai pi bằng một, nên anpha trừ bêta cộng gamma bằng không. Bước bốn, x bằng pi chia hai: cos bằng không, cos pi bằng trừ một, nên anpha trừ gamma bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>(2) − (3): $2\beta=0\Rightarrow\beta=0$. Còn $\alpha+\gamma=0$ và $\alpha-\gamma=0$ ⇒ $\alpha=\gamma=0$.</span></div>`,
            say: "Bước năm: lấy phương trình hai trừ phương trình ba, được hai bêta bằng không, suy ra bêta bằng không. Còn lại anpha cộng gamma bằng không và anpha trừ gamma bằng không. Cộng hai phương trình này ta được hai anpha bằng không, nên anpha bằng không, rồi gamma bằng không. Vậy ba hàm một, cos x, cos hai x độc lập tuyến tính." },
          { html: R`<div class="step"><b class="n">6</b><span>$\varphi_0,\varphi_1,\varphi_2$ ĐLTT ⇒ là cơ sở của $L(\varphi)$ ⇒ $\dim L(\varphi)=3$.</span></div>`,
            say: "Bước sáu: ba hàm phi độc lập tuyến tính và sinh ra L của phi, nên chúng là một cơ sở của L phi. Do đó số chiều của L phi bằng ba. Đây là chỗ cách ba tốn thêm thời gian: ta phải chứng minh độc lập tuyến tính, điều mà cách một và cách hai không cần." },
          { html: R`<div class="step"><b class="n">7</b><span>$L(\psi)$ sinh bởi 3 hàm ⇒ $\dim L(\psi)\le3$. Mà $L(\varphi)\subset L(\psi)$ ⇒ $3=\dim L(\varphi)\le\dim L(\psi)\le3$.</span></div>`,
            say: "Bước bảy: L của psi sinh bởi ba hàm nên số chiều không vượt quá ba. Vì L phi nằm trong L psi nên số chiều của L phi, bằng ba, nhỏ hơn hoặc bằng số chiều của L psi, mà số này nhỏ hơn hoặc bằng ba. Vậy số chiều của L psi đúng bằng ba." },
          { html: R`<div class="callout">$L(\varphi)\subset L(\psi)$ và $\dim L(\varphi)=\dim L(\psi)=3$ ⇒ (Mệnh đề 2.4 v) $L(\varphi)=L(\psi)$. Cách 3 ≈ 5 phút.</div>`,
            say: "Kết luận: L phi là không gian con của L psi, hai không gian cùng số chiều ba, nên theo mệnh đề hai chấm bốn phần năm chúng bằng nhau. Cách ba đúng nhưng dài nhất, mất khoảng năm phút, vì phải thêm chứng minh độc lập tuyến tính. Em nên biết cách này để hiểu tư tưởng, nhưng không nên chọn khi đi thi." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Hai bao hàm</td><td>Ch. III §1.3</td><td>≈ 3 phút</td><td>🏆 mặc định</td></tr><tr><td>2 Ma trận $T$</td><td>Ch. III §2.5, Ch. II §2.4</td><td>≈ 2 phút</td><td>Hệ nhiều hàm, đọc $T$ ngay</td></tr><tr><td>3 Một bao hàm + dim</td><td>Ch. III §2.3–2.4</td><td>≈ 5 phút</td><td>Chỉ để hiểu</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, hai bao hàm, khoảng ba phút, kiến thức chương ba mục một chấm ba. Cách hai, ma trận chuyển, khoảng hai phút, hợp khi hệ có nhiều hàm và em đọc được ma trận ngay. Cách ba, một bao hàm cộng số chiều, khoảng năm phút, chủ yếu để hiểu tư tưởng. Cả ba đều xuất phát từ công thức nhân đôi." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: chỉ cần một công thức $\cos2x=2\cos^2x-1$ viết theo hai chiều. Phần tử giống nhau ($\varphi_0=\psi_0$, $\varphi_1=\psi_1$) nói một câu.</div>`,
            say: "Cho bài này, thầy chọn cách một. Chỉ cần một công thức nhân đôi, viết theo hai chiều: cos hai x bằng hai cos bình x trừ một, và cos bình x bằng nửa cộng nửa cos hai x. Hai phần tử giống nhau ở hai hệ chỉ cần nói một câu. Trình bày gọn, đúng định nghĩa không gian sinh, không dính chứng minh độc lập tuyến tính." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung: chứng minh $L(A)=L(B)$</span>① Mỗi phần tử của $A$ thuộc $L(B)$ <b>và</b> mỗi phần tử của $B$ thuộc $L(A)$. ② Tìm công thức nối hai hệ (lượng giác, đa thức, tổng/hiệu). ③ Hệ cùng số vector và $T$ khả nghịch ⇒ Cách 2.</div>`,
            say: "Quy tắc chung khi gặp bài chứng minh hai không gian sinh bằng nhau. Một: mỗi phần tử của hệ này thuộc không gian sinh của hệ kia, và ngược lại, tức hai bao hàm. Hai: tìm công thức nối hai hệ, có thể là lượng giác, đa thức, hay phép cộng trừ các vector. Ba: nếu hai hệ cùng số vector và ma trận chuyển khả nghịch thì dùng cách hai cho nhanh." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh: so hai hệ từng cặp</span>Đặt hai hệ cạnh nhau: $(1,\cos x,\cos2x)$ và $(1,\cos x,\cos^2x)$. Hai cặp đầu <b>trùng</b>, chỉ còn một cặp cần công thức.</div>`,
            say: "Mẹo nhìn nhanh số một. Viết hai hệ cạnh nhau: một, cos x, cos hai x và một, cos x, cos bình x. Hai phần tử đầu trùng nhau, nên cả bài chỉ còn đúng một cặp cần công thức nối: cos hai x và cos bình x. Nhìn ra điều này trong năm giây giúp em khỏi viết ma trận hay làm gì phức tạp." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: thay một giá trị</span>$x=\frac\pi3$: $\cos2x=-\tfrac12$ và $2\cos^2x-1=2\cdot\tfrac14-1=-\tfrac12$ ✔.<br>$x=\frac\pi3$: $\cos^2x=\tfrac14$ và $\tfrac12+\tfrac12\cdot(-\tfrac12)=\tfrac14$ ✔.</div>`,
            say: "Thử lại mười giây: thay x bằng pi chia ba. Cos hai x là cos hai pi chia ba, bằng trừ một phần hai. Còn hai cos bình x trừ một bằng hai nhân một phần tư trừ một, cũng bằng trừ một phần hai, khớp. Với công thức ngược: cos bình x bằng một phần tư, và một phần hai cộng một phần hai nhân trừ một phần hai bằng một phần tư, khớp." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: kiểm ma trận $T$ bằng tích</span>$T\cdot T^{-1}$: dòng 1 của $T$ nhân cột 3 của $T^{-1}$ $=1\cdot\tfrac12+0+(-1)\cdot\tfrac12=0$ ✔; dòng 3 nhân cột 3 $=2\cdot\tfrac12=1$ ✔.</div>`,
            say: "Thử lại mười lăm giây cho cách hai: nhân T với T nghịch đảo ở các ô dễ nhất. Dòng một của T nhân cột ba của T nghịch đảo: một nhân một phần hai, cộng không, cộng trừ một nhân một phần hai, bằng không, đúng. Dòng ba của T nhân cột ba: hai nhân một phần hai bằng một, đúng. Hai ô này đủ để bắt lỗi tính nghịch đảo." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chỉ chứng minh <b>một</b> bao hàm rồi kết luận bằng nhau — thiếu.<br>• Nhầm $\cos^2x$ với $\cos x^2$ hoặc $\cos2x$ với $\cos^2x$.<br>• Viết sai dấu: $\cos2x=2\cos^2x-1$ (không phải $1-2\cos^2x$).<br>• Cách 3: quên chứng minh $\varphi_0,\varphi_1,\varphi_2$ ĐLTT trước khi nói $\dim=3$.</div>`,
            say: "Các bẫy hay gặp. Một: chỉ chứng minh một bao hàm rồi kết luận bằng nhau, thiếu một chiều. Hai: nhầm cos bình x với cos của x bình, hoặc nhầm cos hai x với cos bình x, hai hàm này khác nhau hoàn toàn. Ba: viết sai dấu công thức nhân đôi, cos hai x bằng hai cos bình x trừ một, không phải một trừ hai cos bình x. Bốn: ở cách ba, quên chứng minh độc lập tuyến tính trước khi nói số chiều bằng ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 12", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\varphi_2=2\psi_2-\psi_0$ và $\psi_2=\tfrac12\varphi_0+\tfrac12\varphi_2$ ⇒ $$L(\varphi_0,\varphi_1,\varphi_2)=L(\psi_0,\psi_1,\psi_2).$$</div>`,
            say: "Tóm tắt bài mười hai. Hai đẳng thức then chốt: phi hai bằng hai psi hai trừ psi không, và psi hai bằng một phần hai phi không cộng một phần hai phi hai. Hai đẳng thức này cho hai bao hàm ngược chiều, nên hai không gian sinh bằng nhau. Cách hai cho cùng kết quả bằng ma trận chuyển T có định thức hai, và cách ba bằng so sánh số chiều bằng ba." },
          { html: R`<div class="callout">🎯 Đề thi: chứng minh $L(A)=L(B)$ ⇒ <b>hai bao hàm</b> bằng một công thức nối hai hệ (Cách 1). Nhớ nói <b>cả hai chiều</b>. Thử lại bằng cách thay một giá trị $x$ cụ thể.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Khi gặp bài chứng minh hai không gian sinh bằng nhau, tìm công thức nối hai hệ, rồi chứng minh hai bao hàm ngược chiều, nhớ nói đủ cả hai chiều. Cuối cùng thử lại bằng cách thay một giá trị cụ thể của x vào công thức. Em nên làm lại bài này mà không xem video, mất khoảng ba phút." }
        ]}
      ]}
    ]
  };
})();
