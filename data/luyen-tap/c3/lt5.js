/* Video giải bài — Chương 3, lt5: Bài tập trong lý thuyết — tr. 48 (Mệnh đề mục 2.6: biến đổi sơ cấp giữ nguyên không gian sinh) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/lt5"] = {
    id: "g-lt5", title: "Bài tập lý thuyết tr. 48 — ba phép biến đổi sơ cấp giữ nguyên không gian sinh", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập lý thuyết — tr. 48</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh Mệnh đề mục 2.6: với $i\neq j$, $\alpha\neq0$:<br>(1) $L(\dots,a_i,\dots,a_j,\dots)=L(\dots,a_j,\dots,a_i,\dots)$,<br>(2) $L(\dots,\alpha a_i,\dots)=L(\dots,a_i,\dots)$,<br>(3) $L(\dots,a_i+\alpha a_j,\dots)=L(\dots,a_i,\dots)$.</div>`,
            say: "Chào em. Đây là video bài tập lý thuyết ở trang bốn mươi tám. Đề yêu cầu chứng minh mệnh đề ở mục hai chấm sáu, gồm ba đẳng thức về không gian sinh. Một: đổi chỗ hai vector a i và a j thì không gian sinh không đổi. Hai: nhân vector a i với số lăm-đa khác không thì không gian sinh không đổi. Ba: thay a i bằng a i cộng lăm-đa nhân a j thì không gian sinh không đổi." },
          { html: R`<div class="chips"><span class="chip c1">Điều kiện: $i\neq j$</span><span class="chip c2">Điều kiện: $\alpha\neq0$</span><span class="chip c3">Mục tiêu: hai tập $L$ bằng nhau</span></div><div class="callout">Đây chính là ba <b>biến đổi sơ cấp</b> của khử Gauss, áp dụng cho các vector thay vì các dòng số.</div>`,
            say: "Thầy gạch chân. Hai điều kiện: chỉ số i khác chỉ số j, và hệ số lăm-đa khác không. Mục tiêu là chứng minh hai không gian sinh bằng nhau, tức hai tập hợp bằng nhau. Ba đẳng thức này chính là ba phép biến đổi sơ cấp mà em dùng khi khử Gauss: đổi chỗ, nhân với số khác không, cộng bội của một vector vào vector khác. Bài này giải thích vì sao khử Gauss không làm đổi không gian sinh." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Chứng minh lý thuyết, một hướng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 6: chứng minh lý thuyết về hệ vector</span><span class="chip c2">Một hướng duy nhất: hai bao hàm</span></div><div class="box ex"><span class="lbl">Dấu hiệu</span>Chứng minh $L(A)=L(B)$ ⇒ chứng minh $A\subset L(B)$ và $B\subset L(A)$ (như Bài 12).</div>`,
            say: "Nhận diện. Đây là bài chứng minh lý thuyết thuộc dạng sáu, và chỉ có một hướng đi tự nhiên: chứng minh hai không gian sinh bằng nhau bằng hai bao hàm. Dấu hiệu quen thuộc là đề bảo chứng minh L của hệ này bằng L của hệ kia. Em đã gặp kỹ thuật này ở bài mười hai, ở đó là hệ cụ thể, còn ở đây là hệ tổng quát." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hai bao hàm — Ch. III §1.3</span><span class="chip c2">Cách 2: ma trận sơ cấp khả nghịch — Ch. II §2.7, Ch. III §2.5</span></div><div class="callout">Hai cách là hai <b>cách trình bày</b> cùng một ý: mỗi vector của hệ này là tổ hợp của hệ kia, <b>và ngược lại</b>.</div>`,
            say: "Giáo trình cho hai cách trình bày. Cách một: trực tiếp hai bao hàm, dùng định nghĩa không gian sinh ở mục một chấm ba. Cách hai: viết hệ mới bằng hệ cũ nhân với một ma trận sơ cấp khả nghịch, dùng chương hai mục hai chấm bảy. Thầy nói rõ: đây không phải hai phương pháp khác nhau về bản chất, mà là hai cách trình bày cùng một ý tưởng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Không gian sinh, bổ đề hai bao hàm, tiên đề", scenes: [
        { title: "Bốn điều cần nhớ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.3 — không gian sinh</span>$L(A)=\{x_1e_1+\cdots+x_ne_n:\ x_i\in K\}$ là không gian con <b>bé nhất</b> chứa $A$. Là không gian con ⇒ đóng với cộng và nhân số.</div>`,
            say: "Điều thứ nhất, mục một chấm ba. Không gian sinh L của một hệ gồm mọi tổ hợp tuyến tính của hệ đó. Nó là không gian con bé nhất chứa hệ ấy. Vì là không gian con, nên cộng hai vector của L hay nhân một vector của L với một số vẫn còn trong L. Tính chất đóng này sẽ được dùng liên tục trong bài." },
          { html: R`<div class="box thm"><span class="lbl">Bổ đề hai bao hàm</span>Nếu $A\subset L(B)$ và $B\subset L(A)$ thì $L(A)=L(B)$.</div><div class="callout"><b>Vì sao:</b> $L(B)$ là không gian con chứa $A$, mà $L(A)$ là bé nhất ⇒ $L(A)\subset L(B)$. Đổi vai ⇒ $L(B)\subset L(A)$.</div>`,
            say: "Điều thứ hai, bổ đề hai bao hàm, rút ra từ tính bé nhất. Giả sử mỗi vector của A thuộc L của B. Khi đó L của B là một không gian con chứa A, mà L của A là không gian con bé nhất chứa A, nên L của A nằm trong L của B. Đổi vai trò của A và B ta được bao hàm ngược lại. Hai bao hàm cho hai tập bằng nhau." },
          { html: R`<div class="box def"><span class="lbl">Vector nằm trong hệ ⇒ thuộc $L$</span>$x=1x+0\cdot(\text{các vector khác})$ nên mỗi vector của một hệ thuộc $L$ của chính hệ đó.</div><div class="callout">Dùng (V8) $1x=x$, (5a) $0x=O$, (V3) $x+O=x$.</div>`,
            say: "Điều thứ ba. Mỗi vector của một hệ nằm trong không gian sinh của chính hệ đó: viết nó là một nhân chính nó, cộng không nhân các vector còn lại. Một nhân x bằng x theo tiên đề V tám, không nhân vector bằng vector không theo tính chất năm a, và x cộng vector không bằng x theo tiên đề V ba. Điều này giúp ta chỉ phải kiểm những vector khác nhau giữa hai hệ." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.7 — ma trận sơ cấp</span>Ba loại: đổi chỗ hai cột, nhân một cột với $\alpha\neq0$, cộng $\alpha\times$ (cột này) vào cột khác. Mỗi ma trận sơ cấp <b>khả nghịch</b> và nghịch đảo cũng sơ cấp.</div>`,
            say: "Điều thứ tư, dành cho cách hai, chương hai mục hai chấm bảy. Ma trận sơ cấp là ma trận thu được từ ma trận đơn vị bằng một phép biến đổi sơ cấp: đổi chỗ hai cột, nhân một cột với số khác không, hoặc cộng bội của một cột vào cột khác. Mỗi ma trận sơ cấp khả nghịch, và nghịch đảo của nó cũng là một ma trận sơ cấp. Hai điều này sẽ cho ta bao hàm ngược lại." }
        ]}
      ]},

      /* ================= CÁCH 1 — (1) ================= */
      { sec: "Cách 1 — Hai bao hàm: phép (1) đổi chỗ", title: "Ch. III §1.3 (≈ 1 phút)", scenes: [
        { title: "Phép (1) — giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — phép (1)</span>Hai hệ có gì khác nhau? Mỗi vector của hệ này có nằm trong hệ kia không?</div>`,
            say: "Cách một, phép một: đổi chỗ. Em hãy dừng video và thử làm theo cách này trước. Hãy so sánh hai hệ vector: chúng có cùng những vector không, chỉ khác thứ tự? Nếu có, thì mỗi vector của hệ này nằm trong không gian sinh của hệ kia như thế nào? Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $A=(\dots,a_i,\dots,a_j,\dots)$, $A'=(\dots,a_j,\dots,a_i,\dots)$: <b>cùng một tập vector</b>, chỉ đổi thứ tự.</span></div>`,
            say: "Bước một. Gọi A là hệ ban đầu, A phẩy là hệ sau khi đổi chỗ a i và a j. Hai hệ chứa đúng cùng những vector, chỉ khác thứ tự sắp xếp. Mọi vector khác a i và a j không thay đổi vị trí." },
          { html: R`<div class="step"><b class="n">2</b><span>Mỗi vector của $A'$ là một vector của $A$ ⇒ thuộc $L(A)$. Vậy $A'\subset L(A)$.</span></div><div class="step"><b class="n">3</b><span>Tương tự $A\subset L(A')$.</span></div><div class="box sum"><span class="lbl">Kết luận (1)</span>Hai bao hàm ⇒ $L(A)=L(A')$.</div>`,
            say: "Bước hai. Mỗi vector của A phẩy là một vector của A, nên thuộc L của A, theo điều thứ ba ở phần lý thuyết. Vậy A phẩy nằm trong L của A. Bước ba. Tương tự, mỗi vector của A nằm trong L của A phẩy. Theo bổ đề hai bao hàm, hai không gian sinh bằng nhau. Phép một xong, chỉ khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 1 — (2) ================= */
      { sec: "Cách 1 — Hai bao hàm: phép (2) nhân với α", title: "Ch. III §1.3 (≈ 1,5 phút)", scenes: [
        { title: "Phép (2) — giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — phép (2)</span>Hai hệ chỉ khác nhau ở một vector: $\alpha a_i$ so với $a_i$. Chứng minh mỗi vector này thuộc $L$ của hệ kia. Chỗ nào cần $\alpha\neq0$?</div>`,
            say: "Phép hai: nhân với lăm-đa. Em hãy dừng video và thử làm theo cách này trước. Hai hệ chỉ khác ở một vị trí: vector lăm-đa nhân a i trong hệ mới, vector a i trong hệ cũ. Hãy chứng minh vector khác nhau của hệ này thuộc L của hệ kia, và chỉ rõ chỗ nào cần lăm-đa khác không. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$A=(\dots,a_i,\dots)$, $A'=(\dots,\alpha a_i,\dots)$. Chỉ cần xét vị trí $i$ (các vector khác trùng nhau).</span></div><div class="step"><b class="n">2</b><span>$\alpha a_i\in L(A)$: tổ hợp tuyến tính với hệ số $\alpha$ tại $a_i$, $0$ ở chỗ khác.</span></div>`,
            say: "Bước một. Gọi A là hệ cũ, A phẩy là hệ mới. Mọi vector khác ở vị trí i của hai hệ trùng nhau, nên chỉ cần xét vị trí i. Bước hai. Vector lăm-đa nhân a i thuộc L của A, vì nó là một tổ hợp tuyến tính của A: hệ số lăm-đa tại a i, hệ số không tại các vector còn lại. Vậy A phẩy nằm trong L của A." },
          { html: R`<div class="step"><b class="n">3</b><span>$\alpha\neq0$ ⇒ có $\tfrac1\alpha\in K$. Khi đó:</span></div>$$a_i=1\cdot a_i=\Big(\tfrac1\alpha\cdot\alpha\Big)a_i=\tfrac1\alpha(\alpha a_i)$$<div class="callout">(V8), rồi (V7) $\beta(\alpha x)=(\beta\alpha)x$ với $\beta=\tfrac1\alpha$.</div>`,
            say: "Bước ba, chiều ngược lại, và đây là chỗ cần lăm-đa khác không. Vì lăm-đa khác không và K là trường nên tồn tại số một phần lăm-đa. Ta có a i bằng một nhân a i, theo tiên đề V tám. Số một bằng một phần lăm-đa nhân lăm-đa. Theo tiên đề V bảy, đó là một phần lăm-đa nhân, lăm-đa nhân a i. Vậy a i là tổ hợp tuyến tính của lăm-đa nhân a i, và nằm trong L của A phẩy." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận (2)</span>$A'\subset L(A)$ và $A\subset L(A')$ ⇒ $L(A)=L(A')$.</div><div class="callout">Nếu $\alpha=0$: $0\cdot a_i=O$, mất $a_i$ ⇒ <b>không</b> còn bao hàm ngược.</div>`,
            say: "Kết luận phép hai: hai bao hàm, nên hai không gian sinh bằng nhau. Để thấy vì sao cần lăm-đa khác không, thử lăm-đa bằng không: không nhân a i bằng vector không, hệ mới mất hẳn a i, và nói chung không khôi phục được a i nữa. Điều kiện lăm-đa khác không chính là chỗ ta chia được." }
        ]}
      ]},

      /* ================= CÁCH 1 — (3) ================= */
      { sec: "Cách 1 — Hai bao hàm: phép (3) cộng bội", title: "Ch. III §1.3 (≈ 2 phút)", scenes: [
        { title: "Phép (3) — giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — phép (3)</span>Chứng minh $a_i+\alpha a_j\in L(A)$ và $a_i\in L(A')$. Chỗ nào cần $i\neq j$?</div>`,
            say: "Phép ba: cộng bội. Em hãy dừng video và thử làm theo cách này trước. Hệ mới thay a i bằng a i cộng lăm-đa nhân a j. Chứng minh vector mới thuộc L của hệ cũ, rồi tìm cách viết a i qua hệ mới. Chú ý a j vẫn còn trong hệ mới nhờ i khác j. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$A=(\dots,a_i,\dots,a_j,\dots)$, $A'=(\dots,a_i+\alpha a_j,\dots,a_j,\dots)$. Vì $i\neq j$, vị trí $j$ vẫn là $a_j$.</span></div>`,
            say: "Bước một. Gọi A là hệ cũ, A phẩy là hệ mới chỉ thay a i bằng a i cộng lăm-đa nhân a j. Vì i khác j nên ở vị trí j của A phẩy vẫn là nguyên vector a j. Điều này quan trọng, vì nó cho phép ta dùng a j khi biểu diễn a i qua hệ mới." },
          { html: R`<div class="step"><b class="n">2</b><span>$A'\subset L(A)$: $a_i+\alpha a_j=1\cdot a_i+\alpha\cdot a_j$ là tổ hợp tuyến tính của $a_i,a_j\in A$; các vector khác trùng nhau.</span></div>`,
            say: "Bước hai. Vector a i cộng lăm-đa nhân a j bằng một nhân a i cộng lăm-đa nhân a j, là một tổ hợp tuyến tính của hai vector a i và a j của hệ cũ, nên thuộc L của A. Các vector khác của A phẩy trùng với của A. Vậy mọi vector của A phẩy nằm trong L của A, và ta có bao hàm thứ nhất." },
          { html: R`<div class="step"><b class="n">3</b><span>Chiều ngược lại: $a_i=(a_i+\alpha a_j)+(-\alpha)a_j$, mà cả $a_i+\alpha a_j$ và $a_j$ đều thuộc $A'$ ⇒ $a_i\in L(A')$.</span></div>`,
            say: "Bước ba, bao hàm ngược lại. Ta viết a i bằng vector mới cộng trừ lăm-đa nhân a j: đây là tổ hợp tuyến tính của hai vector a i cộng lăm-đa a j và a j, hệ số một và trừ lăm-đa. Cả hai vector đều thuộc hệ mới A phẩy, đặc biệt a j vẫn có mặt nhờ i khác j. Vậy a i thuộc L của A phẩy." },
          { html: R`<div class="step"><b class="n">4</b><span>Kiểm lại từng dấu bằng:</span></div>$$(a_i+\alpha a_j)+(-\alpha)a_j=a_i+\big(\alpha a_j+(-\alpha)a_j\big)=a_i+(\alpha-\alpha)a_j=a_i+0a_j=a_i+O=a_i$$`,
            say: "Bước bốn, kiểm lại từng bước bằng tiên đề. Dấu bằng thứ nhất: tính kết hợp, V hai. Dấu thứ hai: gộp hai số hạng chứa a j bằng tiên đề V năm, phân phối đối với tổng các số. Dấu thứ ba: lăm-đa trừ lăm-đa bằng không. Dấu thứ tư: không nhân a j bằng vector không, theo năm a. Cuối cùng a i cộng vector không bằng a i, theo V ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận (3)</span>$A'\subset L(A)$ và $A\subset L(A')$ ⇒ $L(A)=L(A')$.</div><div class="callout">Nếu $i=j$: $a_i+\alpha a_i=(1+\alpha)a_i$ — có thể $=O$ khi $\alpha=-1$, mất $a_i$.</div>`,
            say: "Kết luận phép ba: hai bao hàm, hai không gian sinh bằng nhau. Cả ba phép đã xong. Để thấy vì sao cần i khác j, thử i bằng j: a i cộng lăm-đa a i bằng một cộng lăm-đa, nhân a i. Khi lăm-đa bằng trừ một, vector mới bằng không, hệ mất a i. Ngoài ra, nếu hệ mới không còn a j thì ta không viết ngược lại được." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ma trận sơ cấp khả nghịch", title: "Ch. II §2.7 · Ch. III §2.5 (≈ 3 phút)", scenes: [
        { title: "Hệ mới = hệ cũ nhân ma trận sơ cấp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $m=2$, $i=1$, $j=2$: tìm ma trận $E$ sao cho $(a_1+\alpha a_2,\ a_2)=(a_1,\ a_2)E$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Với trường hợp nhỏ nhất, hai vector a một, a hai, thay a một bằng a một cộng lăm-đa a hai. Tìm ma trận hai nhân hai E để hệ mới bằng hàng a một, a hai nhân bên phải với E: mỗi cột của E là các hệ số biểu diễn một vector mới qua hệ cũ. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Cột $k$ của $E$ = hệ số biểu diễn vector mới thứ $k$ qua hệ cũ:</span></div>$$(a_1+\alpha a_2,\ a_2)=(a_1,\ a_2)\begin{pmatrix}1&0\\\alpha&1\end{pmatrix}$$`,
            say: "Bước một. Vector mới thứ nhất là một nhân a một, cộng lăm-đa nhân a hai: cột thứ nhất của E là một, lăm-đa. Vector mới thứ hai chính là a hai, bằng không nhân a một cộng một nhân a hai: cột thứ hai của E là không, một. Ma trận E là ma trận đơn vị cộng lăm-đa vào vị trí dòng hai, cột một, đúng là một ma trận sơ cấp." },
          { html: R`<div class="step"><b class="n">2</b><span>Tổng quát: $A'=A\cdot E$ ⇒ mỗi $a'_k=\sum_iE_{ik}a_i$ là tổ hợp của $a_i$ ⇒ $A'\subset L(A)$.</span></div><div class="callout">Ba loại $E$: (1) đổi chỗ hai cột của $I$; (2) $E_{ii}=\alpha$; (3) $E=I+\alpha E_{ji}$.</div>`,
            say: "Bước hai, tổng quát. Hệ mới A phẩy bằng hệ cũ A nhân bên phải với ma trận E. Nghĩa là mỗi vector mới là tổ hợp tuyến tính của các vector cũ, với hệ số là cột tương ứng của E. Vậy mỗi vector mới thuộc L của A, tức L của A phẩy nằm trong L của A. Ba phép biến đổi tương ứng ba loại ma trận sơ cấp: đổi chỗ, nhân lăm-đa vào đường chéo, và cộng lăm-đa vào một vị trí ngoài đường chéo." },
          { html: R`<div class="step"><b class="n">3</b><span>$E$ sơ cấp ⇒ khả nghịch, $E^{-1}$ cũng sơ cấp. Với $m=2$:</span></div>$$E^{-1}=\begin{pmatrix}1&0\\-\alpha&1\end{pmatrix},\quad A=A'E^{-1}$$`,
            say: "Bước ba. Ma trận sơ cấp khả nghịch, và nghịch đảo của nó cũng là ma trận sơ cấp. Trường hợp hai nhân hai: nghịch đảo của E là ma trận có trừ lăm-đa ở vị trí dòng hai cột một. Từ A phẩy bằng A nhân E, nhân bên phải hai vế với E nghịch đảo, ta được A bằng A phẩy nhân E nghịch đảo. Khi khai triển, ta dùng V năm, V sáu, V bảy để gom hệ số." },
          { html: R`<div class="step"><b class="n">4</b><span>$A=A'E^{-1}$ ⇒ mỗi $a_k$ là tổ hợp của $a'_i$ ⇒ $A\subset L(A')$. Kiểm: $a_1=(a_1+\alpha a_2)-\alpha a_2$ ✔.</span></div><div class="box sum"><span class="lbl">Kết luận Cách 2</span>$L(A')\subset L(A)$ và $L(A)\subset L(A')$ ⇒ $L(A)=L(A')$. Phép (1): $E$ là hoán vị, $E^{-1}=E$. Phép (2): $E^{-1}$ nhân $\tfrac1\alpha$.</div>`,
            say: "Bước bốn. Từ A bằng A phẩy nhân E nghịch đảo, mỗi vector cũ là tổ hợp của các vector mới, nên A nằm trong L của A phẩy. Kiểm với hai vector: a một bằng a một cộng lăm-đa a hai, trừ lăm-đa a hai, đúng như cách một. Hai bao hàm cho hai tập bằng nhau. Phép đổi chỗ: ma trận hoán vị là nghịch đảo của chính nó. Phép nhân lăm-đa: nghịch đảo nhân một phần lăm-đa, cần lăm-đa khác không." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh hai cách trình bày — cách tối ưu khi thi", scenes: [
        { title: "So sánh hai cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1 Hai bao hàm</td><td>III §1.3</td><td>≈ 4 phút</td><td>viết bài, mọi bài $L(A)=L(B)$</td></tr><tr><td>2 Ma trận sơ cấp</td><td>II §2.7, III §2.5</td><td>≈ 3 phút</td><td>hiểu Gauss giữ hạng</td></tr></table>`,
            say: "Bảng so sánh hai cách trình bày. Cách một, hai bao hàm, chương ba mục một chấm ba, khoảng bốn phút cho cả ba phép, dùng để viết bài. Cách hai, ma trận sơ cấp, chương hai mục hai chấm bảy và chương ba mục hai chấm năm, khoảng ba phút, gọn hơn nhưng cần quen với tích hàng vector nhân ma trận. Cả hai đều dựa trên cùng ý: hai bao hàm." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn cho bài này</span><b>Cách 1</b> — đúng gợi ý của đề và tinh thần §1.3: mỗi phép 1–2 dòng, ghi rõ vector nào thuộc $L$ nào. <b>Cách 2</b> để hiểu vì sao Gauss giữ hạng.</div>`,
            say: "Cách nên chọn khi thi cho bài này là cách một. Nó đúng với gợi ý của đề, và đúng tinh thần định nghĩa không gian sinh, mỗi phép chỉ một đến hai dòng, giám khảo thấy rõ vector nào thuộc không gian nào. Cách hai ngắn hơn nhưng cần giải thích ma trận sơ cấp và tích hàng vector nhân ma trận, dễ bị bắt lỗi thiếu chặt chẽ." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung</span>Chứng minh $L(A)=L(B)$ ⇒ <b>hai bao hàm</b>: mỗi vector của $A$ thuộc $L(B)$, mỗi vector của $B$ thuộc $L(A)$. Chỉ xét các vector <b>khác nhau</b> giữa hai hệ.</div>`,
            say: "Quy tắc chung cho mọi bài chứng minh hai không gian sinh bằng nhau. Chứng minh hai bao hàm: mỗi vector của hệ này viết được như tổ hợp của hệ kia, và ngược lại. Mẹo tiết kiệm thời gian: những vector có mặt ở cả hai hệ thì hiển nhiên thuộc cả hai không gian sinh, nên chỉ cần xét những vector khác nhau, thường chỉ một hoặc hai vector." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo 1 — hai điều kiện dễ quên</span>$\alpha\neq0$ (để chia $\tfrac1\alpha$) và $i\neq j$ (để $a_j$ vẫn còn trong hệ mới).</div>`,
            say: "Mẹo thứ nhất. Hai điều kiện dễ quên nhất. Lăm-đa khác không, để có số một phần lăm-đa mà viết a i trở lại. I khác j, để vector a j vẫn còn trong hệ mới mà viết a i bằng vector mới trừ lăm-đa a j. Khi trình bày, em chỉ rõ hai chỗ này, ghi chú vì sao cần, là giữ được điểm trọn vẹn." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây bằng số</span>$a_1=(1,0)$, $a_2=(0,1)$, $\alpha=2$: hệ mới $(1,2),(0,1)$. $a_1=(1,2)-2(0,1)=(1,0)$ ✔.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây, bằng một ví dụ số. Lấy a một bằng một, không, a hai bằng không, một, lăm-đa bằng hai. Hệ mới là một, hai và không, một. Khôi phục a một: lấy một, hai trừ hai nhân không, một, bằng một, hai trừ không, hai, bằng một, không. Đúng là a một. Ví dụ nhỏ này cho em thấy ý tưởng trước khi viết tổng quát." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy — thay $a_i$ bằng $0\cdot a_i+\beta a_j$</span>Không phải biến đổi sơ cấp: mất $a_i$ nên <b>không</b> khôi phục được. Nhân $0$ hoặc đồng nhất $a_i$ với $a_j$ làm giảm không gian sinh.</div>`,
            say: "Bẫy thứ nhất. Thay a i bằng không nhân a i cộng bêta nhân a j, tức bỏ hẳn a i, không phải biến đổi sơ cấp, vì không khôi phục được a i, không gian sinh có thể bị nhỏ đi. Ví dụ hai vector một, không và không, một, thay vector đầu bằng không nhân vector đầu cộng vector hai thì hệ mới chỉ sinh ra một đường thẳng. Biến đổi sơ cấp luôn phải khả nghịch." },
          { html: R`<div class="box ex"><span class="lbl">Hệ quả hay dùng</span>Khử Gauss theo <b>dòng</b> không đổi không gian sinh bởi các dòng ⇒ <b>không đổi hạng</b>, và các dòng khác 0 của dạng bậc thang là một cơ sở.</div>`,
            say: "Hệ quả quan trọng nhất của bài này. Khi khử Gauss theo dòng, mỗi bước là một biến đổi sơ cấp, nên không đổi không gian sinh bởi các dòng. Do đó không đổi hạng, và các dòng khác không của dạng bậc thang là một cơ sở của không gian sinh bởi các dòng ban đầu. Em sẽ dùng điều này mỗi lần tìm cơ sở và số chiều ở các bài sau." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Nhắc lại những điều cần nhớ", scenes: [
        { title: "Tổng kết bài lt5", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>Đổi chỗ, nhân $\alpha\neq0$, cộng $\alpha a_j$ vào $a_i$ ($i\neq j$) đều <b>không đổi</b> $L$.</div><div class="chips"><span class="chip c1">C1: hai bao hàm ≈ 4 phút</span><span class="chip c2">C2: ma trận sơ cấp ≈ 3 phút</span></div>`,
            say: "Tổng kết. Ba phép biến đổi sơ cấp đổi chỗ, nhân với số khác không, và cộng bội của vector này vào vector khác, đều không làm đổi không gian sinh. Hai cách trình bày: hai bao hàm bằng định nghĩa, hoặc ma trận sơ cấp khả nghịch. Cả hai cùng dựa trên một ý: hệ mới là tổ hợp của hệ cũ, và nhờ phép nghịch đảo, hệ cũ cũng là tổ hợp của hệ mới." },
          { html: R`<div class="box thm"><span class="lbl">Ba điều nhớ</span>1. $L(A)=L(B)\Leftarrow A\subset L(B)$ và $B\subset L(A)$.<br>2. Nhớ cần $\alpha\neq0$ và $i\neq j$.<br>3. Hệ quả: khử Gauss giữ nguyên không gian sinh các dòng, nên giữ hạng.</div>`,
            say: "Ba điều cần nhớ. Một: chứng minh hai không gian sinh bằng nhau bằng hai bao hàm. Hai: ba phép biến đổi cần hai điều kiện, lăm-đa khác không và i khác j. Ba: hệ quả là khử Gauss giữ nguyên không gian sinh của các dòng, nên giữ nguyên hạng. Em hãy tự viết lại chứng minh phép ba không nhìn video, rồi thử với ví dụ số. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
