/* Video giải bài — Chương 2, d2: Dạng 2 — ví dụ mẫu (nhân ma trận) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d2"] = {
    id: "g-d2", title: "Dạng 2 — nhân ma trận: ghi cấp trước, dòng nhân cột, tích theo cột và theo dòng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 2 — Nhân ma trận (ví dụ mẫu)</h3><div class="box q"><span class="lbl">Đề bài</span>Tính $AB$ với $$A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix},\qquad B=\begin{pmatrix}0&1\\3&4\\1&2\end{pmatrix}.$$</div>`,
            say: "Chào em. Đây là video của dạng hai, nhân ma trận, chương hai. Ví dụ mẫu: tính tích A B. Ma trận A có hai dòng: dòng một là một, hai, ba; dòng hai là bốn, năm, sáu. Ma trận B có ba dòng: dòng một là không, một; dòng hai là ba, bốn; dòng ba là một, hai. Video này dạy cả dạng bài trước, rồi mới giải ví dụ, nên em cứ đi thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">$A$: 2 dòng, 3 cột</span><span class="chip c2">$B$: 3 dòng, 2 cột</span><span class="chip c3">Cần: $AB$</span></div><div class="callout">Việc đầu tiên khi thấy tích hai ma trận: <b>đếm dòng, đếm cột</b> của từng ma trận.</div>`,
            say: "Gạch chân dữ kiện. A có hai dòng, ba cột. B có ba dòng, hai cột. Việc đầu tiên khi thấy tích hai ma trận không phải là nhân ngay, mà là đếm dòng và đếm cột của từng ma trận. Số cột của A là ba, số dòng của B cũng là ba, hai số này bằng nhau, nên có hy vọng nhân được. Em nhớ thói quen này: ghi cấp trước." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 — nhận ra và ba bước chung", kind: "recall", steps: [
          { html: R`<div class="box warn"><span class="lbl">Khi nào nhận ra Dạng 2?</span>Đề yêu cầu tính $AB$, $BA$, $uv$, $vu$…; hỏi <b>tích có xác định không</b>, cấp của tích; hỏi một phần tử $c_{ik}$; hoặc chứng minh tính chất <b>dòng/cột</b> của $AB$.</div>`,
            say: "Khi nào em nhận ra dạng hai? Khi đề yêu cầu tính A B, B A, hoặc tích của một cột với một dòng. Khi đề hỏi tích có xác định không, hoặc cấp của tích là bao nhiêu. Khi đề hỏi một phần tử c i k của tích. Và cả khi đề bắt chứng minh một tính chất về dòng hoặc cột của tích. Chỉ cần thấy hai ma trận đứng cạnh nhau, đó là dạng hai." },
          { html: R`<div class="step"><b class="n">1</b><span>Viết cấp: $(m\times n)(n'\times p)$. Nhân được $\iff n=n'$; tích cấp $m\times p$.</span></div><div class="step"><b class="n">2</b><span>$c_{ik}$ = dòng $i$ của $A$ “nhân vô hướng” cột $k$ của $B$.</span></div><div class="step"><b class="n">3</b><span>Câu lý thuyết: dùng “dòng/cột của $AB$” (nhận xét trang 32).</span></div>`,
            say: "Ba bước chung của dạng này. Bước một: viết cấp, m nhân n, nhân n phẩy nhân p; nhân được khi n bằng n phẩy, và tích có cấp m nhân p. Bước hai: phần tử c i k bằng dòng i của A nhân vô hướng với cột k của B. Bước ba: với câu lý thuyết, dùng nhận xét ở trang ba mươi hai về dòng và cột của tích. Ba bước này dùng cho mọi bài của dạng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: dòng × cột (sơ đồ Falk) — Ch. II §2.3</span><span class="chip c2">Cách 2: theo cột — Ch. II tr. 32, Ch. III</span><span class="chip c3">Cách 3: theo dòng — Ch. II tr. 32</span></div>`,
            say: "Ví dụ này có ba cách làm. Cách một: tính từng phần tử bằng dòng nhân cột, xếp theo sơ đồ Falk, thuộc chương hai mục hai chấm ba. Cách hai: nhìn tích theo cột, mỗi cột của tích là một tổ hợp tuyến tính các cột của A, có dùng khái niệm của chương ba. Cách ba: nhìn tích theo dòng. Ta giải trọn cả ba cách để so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhân ma trận: định nghĩa, cấp, dòng và cột của tích", scenes: [
        { title: "Định nghĩa và sơ đồ cấp", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — Định nghĩa</span>$A=(a_{ij})$ cấp $m\times n$, $B=(b_{jk})$ cấp $n\times p$. Khi đó $AB=(c_{ik})$ cấp $m\times p$ với $$c_{ik}=\sum_{j=1}^{n}a_{ij}b_{jk}.$$</div>`,
            say: "Nhắc lại lý thuyết. Chương hai, mục hai chấm ba. Cho A cấp m nhân n, B cấp n nhân p. Tích A B là ma trận cấp m nhân p, phần tử dòng i cột k bằng tổng, với j chạy từ một đến n, của a i j nhân b j k. Em thấy chỉ số j chạy dọc theo dòng i của A và cũng chạy dọc theo cột k của B. Đó chính là quy tắc dòng nhân cột." },
          { html: R`$$(m\times\underbrace{n)\cdot(n}_{\text{phải bằng nhau}}\times p)\ \longrightarrow\ m\times p$$<div class="callout">Hai số <b>ở giữa</b> bằng nhau thì nhân được; hai số <b>ở ngoài</b> là cấp của tích.</div>`,
            say: "Sơ đồ cấp. Viết m nhân n, nhân n nhân p. Hai số ở giữa phải bằng nhau thì mới nhân được. Hai số ở ngoài, m và p, là số dòng và số cột của tích. Đây là mẹo kiểm tra mười giây, em nên làm trước mỗi phép nhân, vì đề thi rất hay có một phép nhân không xác định để thử xem em có kiểm tra cấp hay không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II nhận xét trang 32</span>Dòng $i$ của $AB$ $=$ (dòng $i$ của $A$)$\cdot B$.<br>Cột $k$ của $AB$ $=A\cdot$(cột $k$ của $B$).</div>`,
            say: "Nhận xét quan trọng ở trang ba mươi hai. Dòng i của tích A B bằng dòng i của A, nhân với cả ma trận B. Cột k của tích A B bằng ma trận A nhân với cột k của B. Hai câu này suy ra ngay từ công thức c i k, và chúng cho ta hai cách nhìn khác: nhìn tích theo dòng và nhìn tích theo cột. Em sẽ dùng chúng ở cách hai và cách ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III — tổ hợp tuyến tính</span>Viết $A=(a^{(1)}\ a^{(2)}\ a^{(3)})$ theo cột. Khi đó $$A\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=x_1a^{(1)}+x_2a^{(2)}+x_3a^{(3)}.$$</div>`,
            say: "Một cách đọc khác, dùng khái niệm của chương ba. Nếu viết A theo ba cột a một, a hai, a ba, thì A nhân một cột x chính là x một nhân a một, cộng x hai nhân a hai, cộng x ba nhân a ba. Đó là một tổ hợp tuyến tính các cột của A, với hệ số là các thành phần của x. Vì vậy cột của tích là tổ hợp các cột của A, hệ số lấy từ cột của B." },
          { html: R`<div class="box def"><span class="lbl">Sơ đồ Falk (cách xếp để khỏi nhầm)</span>$$\begin{array}{ccc|cc} & & & b_{11}&b_{12}\\ & & & b_{21}&b_{22}\\ & & & b_{31}&b_{32}\\\hline a_{11}&a_{12}&a_{13}&c_{11}&c_{12}\\a_{21}&a_{22}&a_{23}&c_{21}&c_{22}\end{array}$$</div>`,
            say: "Sơ đồ Falk. Đặt B ở phía trên bên phải, đặt A ở phía dưới bên trái. Tích A B nằm ở góc dưới bên phải. Ô c i k nằm đúng giao điểm của dòng i của A, nằm ngang bên trái, với cột k của B, nằm dọc phía trên. Chỉ cần nhìn thẳng sang trái và thẳng lên trên, em lấy hai dãy số rồi nhân từng cặp, cộng lại. Cách xếp này giúp khỏi nhầm dòng và cột." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Dòng × cột (sơ đồ Falk)", title: "Ghi cấp, rồi tính từng phần tử (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ghi cấp của $A$, $B$, $AB$; rồi tính 4 phần tử $c_{11},c_{12},c_{21},c_{22}$ bằng dòng × cột.</div>`,
            say: "Cách một, dòng nhân cột. Em hãy dừng video và thử làm theo cách này trước. Trước hết ghi cấp của A, của B và của tích. Sau đó tính bốn phần tử c một một, c một hai, c hai một, c hai hai, mỗi phần tử là dòng của A nhân vô hướng với cột của B. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$A$: $2\times3$; $B$: $3\times2$. Số giữa: $3=3$ ✔</span></div>$$AB\ \text{cấp}\ 2\times2$$`,
            say: "Bước một, ghi cấp. A có cấp hai nhân ba, B có cấp ba nhân hai. Hai số ở giữa đều bằng ba, nên tích A B xác định. Hai số ở ngoài là hai và hai, nên A B là ma trận cấp hai nhân hai, tức là có đúng bốn phần tử cần tính. Căn cứ: định nghĩa mục hai chấm ba, chỉ nhân được khi số cột của A bằng số dòng của B." },
          { html: R`$$\begin{array}{ccc|cc} & & & 0&1\\ & & & 3&4\\ & & & 1&2\\\hline 1&2&3&?&?\\4&5&6&?&?\end{array}$$`,
            say: "Bước hai, xếp sơ đồ Falk. B nằm trên bên phải: cột một là không, ba, một; cột hai là một, bốn, hai. A nằm bên trái: dòng một là một, hai, ba; dòng hai là bốn, năm, sáu. Bốn dấu hỏi ở góc dưới bên phải là bốn phần tử của tích. Mỗi dấu hỏi dùng một dòng của A và một cột của B." },
          { html: R`<div class="step"><b class="n">3</b><span>$c_{11}$ = dòng 1 của $A$ × cột 1 của $B$</span></div>$$c_{11}=1\cdot0+2\cdot3+3\cdot1=0+6+3=9$$`,
            say: "Phần tử c một một: dòng một của A là một, hai, ba; cột một của B là không, ba, một. Nhân từng cặp: một nhân không bằng không; hai nhân ba bằng sáu; ba nhân một bằng ba. Cộng lại: không cộng sáu cộng ba bằng chín. Vậy c một một bằng chín." },
          { html: R`<div class="step"><b class="n">4</b><span>$c_{12}$ = dòng 1 của $A$ × cột 2 của $B$</span></div>$$c_{12}=1\cdot1+2\cdot4+3\cdot2=1+8+6=15$$`,
            say: "Phần tử c một hai: vẫn dòng một của A, là một, hai, ba, nhưng bây giờ nhân với cột hai của B, là một, bốn, hai. Một nhân một bằng một; hai nhân bốn bằng tám; ba nhân hai bằng sáu. Cộng lại: một cộng tám cộng sáu bằng mười lăm. Vậy c một hai bằng mười lăm." },
          { html: R`<div class="step"><b class="n">5</b><span>$c_{21}$ = dòng 2 của $A$ × cột 1 của $B$</span></div>$$c_{21}=4\cdot0+5\cdot3+6\cdot1=0+15+6=21$$`,
            say: "Phần tử c hai một: dòng hai của A là bốn, năm, sáu, nhân với cột một của B là không, ba, một. Bốn nhân không bằng không; năm nhân ba bằng mười lăm; sáu nhân một bằng sáu. Cộng lại: không cộng mười lăm cộng sáu bằng hai mươi mốt. Vậy c hai một bằng hai mươi mốt." },
          { html: R`<div class="step"><b class="n">6</b><span>$c_{22}$ = dòng 2 của $A$ × cột 2 của $B$</span></div>$$c_{22}=4\cdot1+5\cdot4+6\cdot2=4+20+12=36$$`,
            say: "Phần tử c hai hai: dòng hai của A, bốn, năm, sáu, nhân với cột hai của B, một, bốn, hai. Bốn nhân một bằng bốn; năm nhân bốn bằng hai mươi; sáu nhân hai bằng mười hai. Cộng lại: bốn cộng hai mươi cộng mười hai bằng ba mươi sáu. Vậy c hai hai bằng ba mươi sáu." },
          { html: R`$$AB=\begin{pmatrix}9&15\\21&36\end{pmatrix}$$<div class="callout">Cách 1 ≈ 2 phút. Ghép đúng vị trí $(i,k)$: dòng 1 là $(9,15)$, dòng 2 là $(21,36)$.</div>`,
            say: "Ghép bốn phần tử vào đúng vị trí. Dòng một của tích là chín, mười lăm. Dòng hai của tích là hai mươi mốt, ba mươi sáu. Vậy A B bằng ma trận chín, mười lăm, hai mươi mốt, ba mươi sáu. Cách một mất khoảng hai phút, chắc chắn và dùng được cho mọi cấp. Bây giờ ta xem hai cách nhìn khác của cùng một tích." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Theo cột (tổ hợp các cột của A)", title: "Cột k của AB = A nhân cột k của B (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $A$ theo ba cột $a^{(1)},a^{(2)},a^{(3)}$. Cột 1 của $B$ là $(0,3,1)$: cột 1 của $AB$ là tổ hợp nào của ba cột này?</div>`,
            say: "Cách hai, tính theo cột. Em hãy dừng video và thử làm theo cách này trước. Viết A theo ba cột. Cột một của B là không, ba, một. Theo nhận xét trang ba mươi hai, cột một của tích bằng A nhân cột đó, nghĩa là không lần cột một của A, cộng ba lần cột hai của A, cộng một lần cột ba của A. Em thử tính hai cột của tích.", wait: 90 },
          { html: R`$$a^{(1)}=\binom14,\quad a^{(2)}=\binom25,\quad a^{(3)}=\binom36$$<div class="callout">Ba cột của $A$, mỗi cột có 2 thành phần.</div>`,
            say: "Trước hết viết A theo cột. Cột một của A là một, bốn. Cột hai của A là hai, năm. Cột ba của A là ba, sáu. Mỗi cột có hai thành phần, vì A có hai dòng. Đây là ba vectơ mà ta sẽ lấy tổ hợp tuyến tính, hệ số lấy từ cột của B." },
          { html: R`$$\text{cột 1 của }AB=0\binom14+3\binom25+1\binom36=\binom00+\binom{6}{15}+\binom36=\binom{9}{21}$$`,
            say: "Cột một của tích. Hệ số là không, ba, một, lấy từ cột một của B. Không lần một, bốn là không, không. Ba lần hai, năm là sáu, mười lăm. Một lần ba, sáu là ba, sáu. Cộng ba vectơ: thành phần trên là không cộng sáu cộng ba bằng chín; thành phần dưới là không cộng mười lăm cộng sáu bằng hai mươi mốt. Cột một của tích là chín, hai mươi mốt." },
          { html: R`$$\text{cột 2 của }AB=1\binom14+4\binom25+2\binom36=\binom14+\binom{8}{20}+\binom{6}{12}=\binom{15}{36}$$`,
            say: "Cột hai của tích. Hệ số lấy từ cột hai của B là một, bốn, hai. Một lần một, bốn là một, bốn. Bốn lần hai, năm là tám, hai mươi. Hai lần ba, sáu là sáu, mười hai. Cộng lại: một cộng tám cộng sáu bằng mười lăm; bốn cộng hai mươi cộng mười hai bằng ba mươi sáu. Cột hai của tích là mười lăm, ba mươi sáu." },
          { html: R`$$AB=\begin{pmatrix}9&15\\21&36\end{pmatrix}$$<div class="callout">Cách 2 ≈ 2 phút — khớp Cách 1. Ghép hai cột cạnh nhau.</div>`,
            say: "Ghép hai cột cạnh nhau: cột một là chín, hai mươi mốt, cột hai là mười lăm, ba mươi sáu. Kết quả trùng với cách một. Cách này đặc biệt có lợi khi đề chỉ hỏi một cột của tích: em tính đúng một cột là xong, khỏi phải tính cả ma trận." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Theo dòng (tổ hợp các dòng của B)", title: "Dòng i của AB = dòng i của A nhân B (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dòng 1 của $A$ là $(1,2,3)$: dòng 1 của $AB$ là tổ hợp nào của ba dòng của $B$?</div>`,
            say: "Cách ba, tính theo dòng. Em hãy dừng video và thử làm theo cách này trước. Dòng một của A là một, hai, ba. Theo nhận xét trang ba mươi hai, dòng một của tích bằng một lần dòng một của B, cộng hai lần dòng hai của B, cộng ba lần dòng ba của B. Ba dòng của B là không một; ba bốn; một hai. Em thử tính hai dòng của tích.", wait: 90 },
          { html: R`$$\text{dòng 1 của }AB=1(0,1)+2(3,4)+3(1,2)=(0,1)+(6,8)+(3,6)=(9,15)$$`,
            say: "Dòng một của tích. Hệ số là một, hai, ba. Một lần dòng một của B, là không, một, cho không, một. Hai lần dòng hai của B, là ba, bốn, cho sáu, tám. Ba lần dòng ba của B, là một, hai, cho ba, sáu. Cộng ba dòng: không cộng sáu cộng ba bằng chín; một cộng tám cộng sáu bằng mười lăm. Dòng một của tích là chín, mười lăm." },
          { html: R`$$\text{dòng 2 của }AB=4(0,1)+5(3,4)+6(1,2)=(0,4)+(15,20)+(6,12)=(21,36)$$`,
            say: "Dòng hai của tích. Hệ số lấy từ dòng hai của A là bốn, năm, sáu. Bốn lần không, một là không, bốn. Năm lần ba, bốn là mười lăm, hai mươi. Sáu lần một, hai là sáu, mười hai. Cộng lại: không cộng mười lăm cộng sáu bằng hai mươi mốt; bốn cộng hai mươi cộng mười hai bằng ba mươi sáu. Dòng hai của tích là hai mươi mốt, ba mươi sáu." },
          { html: R`$$AB=\begin{pmatrix}9&15\\21&36\end{pmatrix}$$<div class="callout">Cách 3 ≈ 2 phút — khớp. Tiện khi $B$ có ít cột và nhiều số 0.</div>`,
            say: "Ghép hai dòng lại, ta được chín, mười lăm, hai mươi mốt, ba mươi sáu. Khớp với hai cách trước. Cách này tiện khi B có ít cột hoặc nhiều số không, và khi đề chỉ hỏi một dòng của tích. Cả ba cách cùng ra một đáp số, nên em có thể dùng một cách để làm và một cách để kiểm tra." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chọn", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 dòng × cột (Falk)</td><td>Ch. II §2.3</td><td>≈ 2 phút</td><td>🏆 tính cả tích</td></tr><tr><td>2 theo cột</td><td>Ch. II tr. 32, Ch. III</td><td>≈ 2 phút</td><td>Hỏi một cột của tích</td></tr><tr><td>3 theo dòng</td><td>Ch. II tr. 32</td><td>≈ 2 phút</td><td>Hỏi một dòng; $B$ nhiều số 0</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, dòng nhân cột theo sơ đồ Falk, khoảng hai phút, dùng khi cần tính cả ma trận tích. Cách hai, theo cột, khoảng hai phút, dùng khi đề chỉ hỏi một cột của tích. Cách ba, theo dòng, khoảng hai phút, dùng khi đề chỉ hỏi một dòng, hoặc khi B có nhiều số không. Với ma trận nhỏ như thế này, ba cách xêm xêm nhau." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Cả ba cách đều ≈ 2 phút. Chọn <b>Cách 1</b>: <b>ghi cấp trước</b> (10 giây), rồi dòng × cột theo sơ đồ Falk. Dùng Cách 2 hoặc 3 để <b>kiểm tra</b>.</div>`,
            say: "Cho bài này, thầy chọn cách một: ghi cấp trước, mất mười giây, rồi tính dòng nhân cột theo sơ đồ Falk. Lý do: cách này chắc chắn nhất, ít phải nghĩ nhất, và là cách mà mọi người chấm bài đều quen đọc. Cách hai và cách ba nên dùng để kiểm tra lại, vì chúng là hai con đường độc lập, nếu ra cùng đáp số thì gần như chắc đúng." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① Luôn <b>ghi cấp trước</b>. ② Cần cả ma trận ⇒ dòng × cột (Falk). ③ Đề hỏi <b>một cột</b> ⇒ Cách 2; <b>một dòng</b> ⇒ Cách 3. ④ Bài chứng minh ⇒ dùng nhận xét tr. 32.</div>`,
            say: "Quy tắc chung cho bài tương tự. Một: luôn ghi cấp trước. Hai: cần tính cả ma trận thì dòng nhân cột theo sơ đồ Falk. Ba: nếu đề chỉ hỏi một cột của tích thì dùng cách hai, chỉ hỏi một dòng thì dùng cách ba, không cần tính cả ma trận. Bốn: gặp bài chứng minh về dòng hoặc cột của tích thì dùng ngay nhận xét ở trang ba mươi hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 20 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: nhân với vectơ toàn số 1</span>$B\binom11=(1,7,3)^T$ (tổng từng dòng của $B$). Rồi $A\,(1,7,3)^T=(1+14+9,\ 4+35+18)=(24,57)^T$.</div>`,
            say: "Mẹo thử lại hai mươi giây: nhân tích với vectơ toàn số một. Trước hết B nhân vectơ một một, chính là tổng từng dòng của B: không cộng một bằng một, ba cộng bốn bằng bảy, một cộng hai bằng ba. Được vectơ một, bảy, ba. Rồi A nhân vectơ đó: một cộng mười bốn cộng chín bằng hai mươi tư; bốn cộng ba mươi lăm cộng mười tám bằng năm mươi bảy." },
          { html: R`<div class="box sum"><span class="lbl">So với tổng từng dòng của $AB$</span>$9+15=24$ ✔ và $21+36=57$ ✔. Vì $(AB)\binom11=A\big(B\binom11\big)$ (tính kết hợp).</div>`,
            say: "Bây giờ so sánh với tổng từng dòng của tích vừa tính. Dòng một: chín cộng mười lăm bằng hai mươi tư, khớp. Dòng hai: hai mươi mốt cộng ba mươi sáu bằng năm mươi bảy, khớp. Lý do đúng: A B nhân vectơ một một bằng A nhân, B nhân vectơ một một, theo tính kết hợp. Nếu lệch số thì chắc chắn có phần tử sai, và dòng nào lệch thì sai ở dòng đó." },
          { html: R`<div class="box sum"><span class="lbl">⚡ $AB$ và $BA$ khác nhau cả cấp</span>$BA$ cấp $(3\times2)(2\times3)=3\times3$: $$BA=\begin{pmatrix}4&5&6\\19&26&33\\9&12&15\end{pmatrix}$$</div>`,
            say: "Mẹo thứ hai: A B và B A thường khác nhau, thậm chí khác cả cấp. Ở đây B A có cấp ba nhân hai, nhân hai nhân ba, tức là ba nhân ba, có chín phần tử, còn A B chỉ có bốn. Dòng một của B A là bốn, năm, sáu; dòng hai là mười chín, hai mươi sáu, ba mươi ba; dòng ba là chín, mười hai, mười lăm. Hai ma trận này khác nhau hoàn toàn." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Đếm công sức: $m\cdot n\cdot p$ phép nhân</span>$AB$: $2\cdot3\cdot2=12$ phép nhân số. Thấy ma trận có nhiều số 0 thì bỏ qua các phép nhân với 0.</div>`,
            say: "Mẹo thứ ba, ước lượng công sức. Tích hai ma trận cấp m nhân n và n nhân p cần m nhân n nhân p phép nhân số. Ở đây hai nhân ba nhân hai bằng mười hai phép nhân. Khi gặp ma trận lớn, em đếm trước để biết có nên đổi thứ tự nhóm hay không. Và khi thấy số không thì bỏ ngay phép nhân đó, như một nhân không hay bốn nhân không ở trên." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Nhân “dòng × dòng” theo thói quen: phải là dòng của trái, <b>cột</b> của phải.<br>• Quên ghi cấp ⇒ nhân cả tích <b>không xác định</b>.<br>• $AB=O$ <b>không</b> suy ra $A=O$ hoặc $B=O$.<br>• Viết $AB=BA$ — nói chung <b>sai</b>.</div>`,
            say: "Các bẫy hay gặp. Một: nhân dòng với dòng theo thói quen; phải là dòng của ma trận bên trái nhân với cột của ma trận bên phải. Hai: quên ghi cấp, rồi cố nhân hai ma trận mà tích không xác định. Ba: thấy A B bằng không thì kết luận A bằng không hoặc B bằng không, sai vì có ước của không. Bốn: viết A B bằng B A, nói chung là sai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$AB=\begin{pmatrix}9&15\\21&36\end{pmatrix}$$ Ba cách (dòng × cột, theo cột, theo dòng) cùng ra kết quả này.</div>`,
            say: "Tóm tắt dạng hai. Đáp số của ví dụ: A B bằng ma trận chín, mười lăm, hai mươi mốt, ba mươi sáu. Ba cách, dòng nhân cột, theo cột và theo dòng, cùng cho một kết quả. Điều thầy muốn em nhớ nhất không phải là con số, mà là thói quen: ghi cấp trước, rồi mới tính." },
          { html: R`<div class="callout">🎯 Đề thi: <b>ghi cấp</b> $(m\times n)(n\times p)$ → <b>Falk dòng × cột</b> → thử lại bằng <b>vectơ toàn số 1</b>. Hỏi một cột/dòng của tích → tính riêng cột/dòng đó.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Ghi cấp m nhân n, nhân n nhân p. Tính bằng dòng nhân cột, xếp theo sơ đồ Falk. Thử lại bằng cách nhân với vectơ toàn số một, mất chưa đến nửa phút. Nếu đề chỉ hỏi một cột hay một dòng của tích thì chỉ tính riêng cột hay dòng đó. Em nên làm lại ví dụ này mà không xem video, rồi đối chiếu với đáp số chín, mười lăm, hai mươi mốt, ba mươi sáu." }
        ]}
      ]}
    ]
  };
})();
