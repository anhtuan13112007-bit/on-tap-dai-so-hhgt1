/* Video giải bài — Chương 2, e22: Bài 22 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e22"] = {
    id: "g-e22", title: "Bài 22 — tính hạng năm ma trận bằng cách đưa về dạng bậc thang", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 22 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Hạng của $A$ là số dòng khác 0 của dạng bậc thang. Tính hạng các ma trận bằng cách đưa về dạng bậc thang:</div>$$(1)\ \begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$$$$(2)\ \begin{pmatrix}0&2&-4&1&1\\1&-1&2&3&-1\\2&0&-2&0&1\\0&3&5&-2&0\end{pmatrix}$$$$(3)\ \begin{pmatrix}1&-2&3&-1&5\\-1&2&-3&2&-1\\0&0&1&-1&1\end{pmatrix}$$`,
            say: "Chào em. Đây là video của bài hai mươi hai, chương hai. Đề cho năm ma trận và yêu cầu tính hạng bằng cách đưa về dạng bậc thang. Ma trận một là ma trận ba nhân ba, các phần tử đều cộng trừ một. Ma trận hai cỡ bốn nhân năm. Ma trận ba cỡ ba nhân năm. Hạng là số dòng khác không của dạng bậc thang." },
          { html: R`$$(4)\ \begin{pmatrix}1&\lambda&-1&2\\2&-1&\lambda&5\\1&10&-6&1\end{pmatrix}$$<div class="box q"><span class="lbl">(5) Ma trận $m\times n$</span>Dòng thứ $k$ là $(kn+1,\ kn+2,\ \dots,\ kn+n)$, với $k=1,\dots,m$.</div><div class="callout">Ma trận 1–3: số cụ thể · Ma trận 4: có <b>tham số $\lambda$</b> · Ma trận 5: <b>tổng quát</b>.</div>`,
            say: "Ma trận bốn có tham số lambda, cỡ ba nhân bốn. Ma trận năm là ma trận tổng quát m nhân n, dòng thứ k gồm các số liên tiếp từ k n cộng một đến k n cộng n. Thầy gạch chân: ba ma trận đầu là số cụ thể, ma trận bốn có tham số nên phải biện luận, ma trận năm có chữ nên phải làm tổng quát. Video dài vì có năm ma trận, mình đi từng ma trận một." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8, Dạng 9 và hai cách cho mỗi ma trận", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: hạng bằng Gauss</span><span class="chip c2">Dạng 9: hạng có tham số (ma trận 4)</span></div><div class="callout">Mỗi ma trận có <b>2 cách</b>: Cách 1 là <b>Gauss</b> (đúng yêu cầu đề), Cách 2 là <b>kiến thức chương khác</b> để kiểm hoặc làm nhanh.</div>`,
            say: "Nhận diện. Đề nói tính hạng bằng cách đưa về dạng bậc thang, đó là dạng tám. Ma trận bốn có tham số nên thuộc dạng chín. Với mỗi ma trận, thầy trình bày hai cách. Cách một là khử Gauss, đúng yêu cầu của đề. Cách hai dùng kiến thức ở chương khác, để kiểm lại hoặc để làm nhanh hơn." },
          { html: R`<table class="mini"><tr><th>Ma trận</th><th>Cách 1</th><th>Cách 2</th></tr><tr><td>1</td><td>Gauss</td><td>Định thức (Ch. V)</td></tr><tr><td>2</td><td>Gauss, đổi $D_1\leftrightarrow D_2$</td><td>Định thức con cấp 4</td></tr><tr><td>3</td><td>Gauss, 1 phép</td><td>Định thức con cấp 3</td></tr><tr><td>4</td><td>Đổi cột + Gauss</td><td>Định thức con dò $\lambda$</td></tr><tr><td>5</td><td>Trừ hai dòng liền kề</td><td>Không gian dòng (Ch. III)</td></tr></table>`,
            say: "Đây là kế hoạch cho cả video. Ma trận một: Gauss, rồi kiểm bằng định thức. Ma trận hai: Gauss có đổi dòng, và cách hai là một định thức con cấp bốn. Ma trận ba: Gauss chỉ một phép. Ma trận bốn: đổi cột rồi Gauss, và dùng định thức con để dò giá trị đặc biệt của lambda. Ma trận năm: trừ hai dòng liền kề, và cách hai nhìn theo không gian dòng ở chương ba." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Bậc thang, Gauss, hạng — và công cụ ở Ch. III, Ch. V", scenes: [
        { title: "Lý thuyết cho cả hai cách", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.8–2.9 — bậc thang và Gauss</span><b>Bậc thang</b>: dòng toàn 0 nằm dưới cùng; phần tử khác 0 đầu mỗi dòng (<b>trụ</b>) lùi về bên phải so với dòng trên. <b>Gauss</b>: lấy cột trái nhất có số khác 0; đổi dòng để trụ $\neq0$; khử phía dưới bằng $D_i-\dfrac{a_{ij}}{a_{kj}}D_k$. <b>Hạng</b> = số dòng khác 0.</div>`,
            say: "Lý thuyết thứ nhất, chương hai, mục hai chấm tám và hai chấm chín. Ma trận bậc thang: các dòng toàn không nằm dưới cùng, và phần tử khác không đầu tiên của mỗi dòng, gọi là trụ, lùi dần sang bên phải. Thuật toán Gauss: lấy cột trái nhất còn số khác không, đổi dòng để có trụ khác không, rồi khử mọi phần tử bên dưới trụ. Hạng bằng số dòng khác không của dạng bậc thang." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Định lý 2.10</span>Hạng <b>không đổi</b> khi biến đổi sơ cấp trên dòng <b>và cả trên cột</b>. Luôn có $\operatorname{rank}A\le\min(m,n)$.</div>`,
            say: "Lý thuyết thứ hai, định lý hai chấm mười: hạng không đổi khi ta biến đổi sơ cấp trên dòng, và cũng không đổi khi biến đổi trên cột. Vì thế khi tính hạng, em được đổi chỗ các cột. Chú ý: khi giải hệ phương trình thì không được tự ý đổi cột, nhưng với bài hạng thì được. Và hạng luôn nhỏ hơn hoặc bằng số dòng, cũng nhỏ hơn hoặc bằng số cột." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 và Ch. III §2.6</span>• $\operatorname{rank}A$ = <b>cấp lớn nhất</b> của một định thức con khác 0.<br>• $\operatorname{rank}A$ = số chiều của không gian sinh bởi các <b>dòng</b> (số dòng độc lập tuyến tính tối đa).</div>`,
            say: "Lý thuyết thứ ba, cho cách hai. Ở chương năm, mục bốn chấm ba: hạng bằng cấp lớn nhất của một định thức con khác không. Ở chương ba, mục hai chấm sáu: hạng bằng số chiều của không gian sinh bởi các dòng, tức là số dòng độc lập tuyến tính tối đa. Hai ý này cho ta những cách kiểm rất nhanh, nhưng đề bắt đưa về bậc thang nên Gauss là cách trình bày chính." }
        ]}
      ]},

      /* ================= MA TRẬN 1 ================= */
      { sec: "Ma trận 1 — Cách 1 (Gauss)", title: "Hạng ma trận 1 bằng khử Gauss (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đưa ma trận 1 về bậc thang. Gợi ý: trụ là $-1$ ở góc; cộng dòng 1 vào dòng 2 và dòng 3.</div>`,
            say: "Ma trận một, cách một, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: trụ là trừ một ở góc trên trái. Cộng dòng một vào dòng hai và vào dòng ba để khử cột một. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Trụ $-1$ ở ô $(1,1)$. $D_2+D_1$: $(1-1,\ -1+1,\ 1+1)=(0,0,2)$.</span></div>$$\begin{pmatrix}-1&1&1\\0&0&2\\1&1&-1\end{pmatrix}$$`,
            say: "Trụ cột một là trừ một, khác không nên dùng được. Khử số một ở dòng hai bằng cách cộng dòng một vào dòng hai. Một cộng trừ một bằng không. Trừ một cộng một bằng không. Một cộng một bằng hai. Dòng hai mới là không, không, hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3+D_1$: $(1-1,\ 1+1,\ -1+1)=(0,2,0)$.</span></div>$$\begin{pmatrix}-1&1&1\\0&0&2\\0&2&0\end{pmatrix}$$`,
            say: "Tiếp theo khử số một ở dòng ba, cũng bằng cách cộng dòng một vào dòng ba. Một cộng trừ một bằng không. Một cộng một bằng hai. Trừ một cộng một bằng không. Dòng ba mới là không, hai, không." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 2: ô $(2,2)=0$, ô $(3,2)=2\neq0$ ⇒ đổi $D_2\leftrightarrow D_3$.</span></div>$$\begin{pmatrix}-1&1&1\\0&2&0\\0&0&2\end{pmatrix}$$`,
            say: "Sang cột hai. Ở dòng hai, số này bằng không nên không làm trụ được. Dòng ba có số hai khác không, nên ta đổi chỗ dòng hai với dòng ba. Ta được ma trận trừ một, một, một; không, hai, không; không, không, hai." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ma trận 1</span>Ma trận đã bậc thang, 3 trụ (trừ một, hai, hai), không dòng nào bằng 0 ⇒ $\operatorname{rank}=3$.</div>`,
            say: "Ma trận này đã là dạng bậc thang, có ba trụ là trừ một, hai và hai, không có dòng nào bằng không. Vậy hạng của ma trận một bằng ba, đúng bằng số dòng, là giá trị lớn nhất có thể." }
        ]}
      ]},
      { sec: "Ma trận 1 — Cách 2 (định thức)", title: "Sarrus: định thức khác 0 ⇒ hạng 3 (≈ 1 phút)", scenes: [
        { title: "Kiểm bằng định thức", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Sarrus: $(-1)(-1)(-1)+1\cdot1\cdot1+1\cdot1\cdot1-1\cdot(-1)\cdot1-(-1)\cdot1\cdot1-1\cdot1\cdot(-1)$</span></div>$$\det=-1+1+1+1+1+1=4$$`,
            say: "Cách hai, dùng chương năm. Ma trận vuông ba nhân ba nên tính định thức bằng quy tắc Sarrus. Ba tích theo đường chéo chính: trừ một, một, một. Ba tích theo đường chéo phụ, lấy dấu trừ: mỗi tích đều cho cộng một. Tổng là trừ một cộng một cộng một cộng một cộng một cộng một, bằng bốn." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$\det A=4\neq0$ ⇒ có định thức con cấp 3 khác 0 ⇒ $\operatorname{rank}A=3$ (khớp Gauss).</div>`,
            say: "Định thức bằng bốn, khác không. Cái định thức con cấp ba duy nhất của ma trận ba nhân ba là chính nó, nên hạng bằng ba, khớp với kết quả của Gauss. Cách này chỉ mất một phút, rất hợp để kiểm lại ma trận vuông." }
        ]}
      ]},

      /* ================= MA TRẬN 2 ================= */
      { sec: "Ma trận 2 — Cách 1 (Gauss)", title: "Ma trận 4×5: đổi dòng rồi khử từng cột (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ô $(1,1)=0$ nên chưa có trụ. Đổi dòng 1 với dòng 2 rồi khử lần lượt cột 1, 2, 3.</div>`,
            say: "Ma trận hai, cách một. Em hãy dừng video và thử làm theo cách này trước. Ô trên trái bằng không nên chưa có trụ. Gợi ý: đổi dòng một với dòng hai, rồi khử lần lượt cột một, cột hai, cột ba. Để cho nhanh, thầy chỉ ghi các dòng thay đổi. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Ô $(1,1)=0$ ⇒ đổi $D_1\leftrightarrow D_2$ để trụ $=1$.</span></div>$$D_1=(1,\ -1,\ 2,\ 3,\ -1)$$$$D_2=(0,\ 2,\ -4,\ 1,\ 1)$$`,
            say: "Ô trên trái bằng không nên không thể làm trụ. Ta đổi chỗ dòng một với dòng hai. Dòng một mới là một, trừ một, hai, ba, trừ một, có trụ bằng một, rất thuận lợi. Dòng hai mới là không, hai, trừ bốn, một, một. Dòng ba và dòng bốn giữ nguyên." },
          { html: R`<div class="step"><b class="n">2</b><span>Khử cột 1: $D_4$ đã có 0. $D_3-2D_1$:</span></div>$$D_3-2D_1=(0,\ 2,\ -6,\ -6,\ 3)$$`,
            say: "Khử cột một. Dòng bốn đã có số không ở cột một. Dòng ba trừ hai lần dòng một. Hai trừ hai bằng không. Không trừ trừ hai bằng hai. Trừ hai trừ bốn bằng trừ sáu. Không trừ sáu bằng trừ sáu. Một cộng hai bằng ba. Dòng ba mới là không, hai, trừ sáu, trừ sáu, ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 2: trụ $2$ ở $D_2$. $D_3-D_2$:</span></div>$$D_3-D_2=(0,\ 0,\ -2,\ -7,\ 2)$$`,
            say: "Sang cột hai, trụ là hai ở dòng hai. Khử số hai ở dòng ba bằng cách lấy dòng ba trừ dòng hai. Hai trừ hai bằng không. Trừ sáu trừ trừ bốn bằng trừ hai. Trừ sáu trừ một bằng trừ bảy. Ba trừ một bằng hai. Dòng ba là không, không, trừ hai, trừ bảy, hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_4-\frac32D_2$ (vì $3\div2=\frac32$):</span></div>$$D_4-\tfrac32D_2=(0,\ 0,\ 11,\ -\tfrac72,\ -\tfrac32)$$`,
            say: "Khử số ba ở dòng bốn: lấy dòng bốn trừ ba phần hai lần dòng hai. Năm trừ ba phần hai nhân trừ bốn bằng năm cộng sáu bằng mười một. Trừ hai trừ ba phần hai nhân một bằng trừ bảy phần hai. Không trừ ba phần hai nhân một bằng trừ ba phần hai. Dòng bốn là không, không, mười một, trừ bảy phần hai, trừ ba phần hai." },
          { html: R`<div class="step"><b class="n">5</b><span>Cột 3: trụ $-2$ ở $D_3$. $D_4+\frac{11}2D_3$:</span></div>$$D_4+\tfrac{11}2D_3=(0,\ 0,\ 0,\ -42,\ \tfrac{19}2)$$`,
            say: "Cột ba, trụ là trừ hai ở dòng ba. Khử mười một ở dòng bốn: dòng bốn cộng mười một phần hai lần dòng ba. Mười một phần hai nhân trừ hai bằng trừ mười một, nên cột ba thành không. Trừ bảy phần hai cộng mười một phần hai nhân trừ bảy, bằng trừ bốn mươi hai. Trừ ba phần hai cộng mười một phần hai nhân hai bằng mười chín phần hai." },
          { html: R`$$\begin{pmatrix}1&-1&2&3&-1\\0&2&-4&1&1\\0&0&-2&-7&2\\0&0&0&-42&\tfrac{19}2\end{pmatrix}$$<div class="box sum">Bậc thang, 4 trụ ở cột 1, 2, 3, 4 ⇒ $\operatorname{rank}=4$.</div>`,
            say: "Ma trận đã bậc thang. Bốn trụ nằm ở cột một, hai, ba, bốn, không có dòng nào bằng không. Vậy hạng của ma trận hai bằng bốn. Ma trận chỉ có bốn dòng nên hạng không thể lớn hơn bốn, tức là ta đạt giá trị lớn nhất." }
        ]}
      ]},
      { sec: "Ma trận 2 — Cách 2 (định thức con cấp 4)", title: "Một định thức con cấp 4 khác 0 (≈ 3 phút)", scenes: [
        { title: "Khai triển theo dòng 3", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Lấy cột 1–4. Khai triển theo <b>dòng 3</b> $(2,0,-2,0)$ vì có hai số 0:</span></div>$$\det=2\cdot\begin{vmatrix}2&-4&1\\-1&2&3\\3&5&-2\end{vmatrix}-2\cdot\begin{vmatrix}0&2&1\\1&-1&3\\0&3&-2\end{vmatrix}$$`,
            say: "Cách hai. Ma trận có bốn dòng, nên chỉ cần tìm một định thức con cấp bốn khác không là hạng bằng bốn. Lấy bốn cột đầu. Dòng ba của nó là hai, không, trừ hai, không, có hai số không, nên khai triển theo dòng ba cho gọn. Dấu của hai ô này đều là cộng. Ta được hai nhân một định thức cấp ba, trừ hai nhân một định thức cấp ba khác." },
          { html: R`<div class="step"><b class="n">2</b><span>Sarrus cho hai định thức cấp 3: $-77$ và $7$.</span></div>$$\det=2\cdot(-77)-2\cdot7=-168\neq0$$<div class="box sum">⇒ $\operatorname{rank}A=4$ (khớp Gauss).</div>`,
            say: "Tính hai định thức cấp ba bằng quy tắc Sarrus, được trừ bảy mươi bảy và bảy. Vậy định thức cấp bốn bằng hai nhân trừ bảy mươi bảy, trừ hai nhân bảy, bằng trừ một trăm năm mươi tư trừ mười bốn, bằng trừ một trăm sáu mươi tám, khác không. Hạng bằng bốn, khớp với Gauss. Nhưng cách này không nhanh hơn Gauss, vì phải tính định thức cấp bốn." }
        ]}
      ]},

      /* ================= MA TRẬN 3 ================= */
      { sec: "Ma trận 3 — Cách 1 (Gauss)", title: "Ma trận 3×5: chỉ một phép (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Nhìn $D_1$ và $D_2$: hai dòng này có quan hệ gì? Một phép biến đổi có đủ không?</div>`,
            say: "Ma trận ba, cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: nhìn dòng một và dòng hai, em có thấy quan hệ gì không? Thử một phép biến đổi rồi xem ma trận đã bậc thang chưa. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Trụ $1$ ở góc. $D_2+D_1$:</span></div>$$D_2+D_1=(0,\ 0,\ 0,\ 1,\ 4)$$`,
            say: "Trụ cột một là một ở góc. Dòng hai là trừ một, hai, trừ ba, hai, trừ một, nên cộng dòng một vào dòng hai. Trừ một cộng một bằng không. Hai cộng trừ hai bằng không. Trừ ba cộng ba bằng không. Hai cộng trừ một bằng một. Trừ một cộng năm bằng bốn. Dòng hai mới là không, không, không, một, bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2=(0,0,0,1,4)$ có 3 số 0 đầu, $D_3=(0,0,1,-1,1)$ chỉ có 2 ⇒ đổi $D_2\leftrightarrow D_3$.</span></div>$$\begin{pmatrix}1&-2&3&-1&5\\0&0&1&-1&1\\0&0&0&1&4\end{pmatrix}$$`,
            say: "Bây giờ dòng hai có ba số không đứng đầu, còn dòng ba chỉ có hai số không đứng đầu. Để các trụ lùi dần về bên phải, ta đổi chỗ dòng hai với dòng ba. Ta được ma trận một, trừ hai, ba, trừ một, năm; không, không, một, trừ một, một; không, không, không, một, bốn." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ma trận 3</span>Bậc thang, trụ ở cột 1, 3, 4; không có dòng 0 ⇒ $\operatorname{rank}=3$.</div>`,
            say: "Đây là dạng bậc thang, ba trụ nằm ở cột một, cột ba, cột bốn. Cả ba dòng đều khác không, nên hạng bằng ba. Nhận xét: ma trận có ba dòng nên ba là hạng lớn nhất có thể, và ta chỉ cần đúng một phép cộng dòng." }
        ]}
      ]},
      { sec: "Ma trận 3 — Cách 2 (định thức con cấp 3)", title: "Cột 1, 3, 4: định thức bằng −1 (≈ 1 phút)", scenes: [
        { title: "Kiểm bằng định thức con", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Chọn cột 1, 3, 4 (đúng cột trụ):</span></div>$$\begin{vmatrix}1&3&-1\\-1&-3&2\\0&1&-1\end{vmatrix}=-1\neq0$$<div class="box sum">⇒ $\operatorname{rank}A=3$ (cấp 3 là tối đa).</div>`,
            say: "Cách hai. Ma trận có ba dòng, nên chỉ cần một định thức con cấp ba khác không. Chọn cột một, ba, bốn, chính là các cột trụ vừa tìm được. Khai triển theo cột một: một nhân ba trừ hai, trừ trừ một nhân trừ ba cộng một. Được một trừ hai bằng trừ một, khác không. Vậy hạng bằng ba, khớp với Gauss." }
        ]}
      ]},

      /* ================= MA TRẬN 4 ================= */
      { sec: "Ma trận 4 — Cách 1 (đổi cột + Gauss)", title: "Có λ: đưa λ về cuối rồi khử (≈ 4 phút)", scenes: [
        { title: "Giải gọn — học kỹ ở video Dạng 9", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Muốn khử mà không phải chia cho biểu thức chứa $\lambda$: hãy đổi thứ tự cột sao cho $\lambda$ nằm ở cuối.</div>`,
            say: "Ma trận bốn có tham số lambda. Thầy làm gọn ở đây, phần học kỹ nằm ở video dạng chín. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: đổi thứ tự cột để lambda nằm ở cuối, nhờ đó khi khử ta không phải chia cho biểu thức chứa lambda. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Đổi cột thành thứ tự $(1,4,3,2)$ (Định lý 2.10: hạng không đổi).</span></div>$$\begin{pmatrix}1&2&-1&\lambda\\2&5&\lambda&-1\\1&1&-6&10\end{pmatrix}$$`,
            say: "Đổi cột thành thứ tự cột một, cột bốn, cột ba, cột hai. Theo định lý hai chấm mười, đổi cột không làm đổi hạng. Dòng một là một, hai, trừ một, lambda. Dòng hai là hai, năm, lambda, trừ một. Dòng ba là một, một, trừ sáu, mười. Bây giờ lambda ở hai cột cuối." },
          { html: R`<div class="step"><b class="n">2</b><span>Trụ $1$ ở góc. Khử cột 1:</span></div>$$D_2-2D_1=(0,\ 1,\ \lambda+2,\ -1-2\lambda)$$$$D_3-D_1=(0,\ -1,\ -5,\ 10-\lambda)$$`,
            say: "Khử cột một. Dòng hai trừ hai lần dòng một: hai trừ hai bằng không, năm trừ bốn bằng một, lambda trừ hai nhân trừ một bằng lambda cộng hai, trừ một trừ hai lambda. Dòng ba trừ dòng một: không, trừ một, trừ năm, và mười trừ lambda." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 2: trụ $1$ ở $D_2$. $D_3+D_2$:</span></div>$$D_3+D_2=(0,\ 0,\ \lambda-3,\ 9-3\lambda)=(\lambda-3)(0,0,1,-3)$$`,
            say: "Cột hai, trụ là một ở dòng hai. Cộng dòng hai vào dòng ba. Trừ một cộng một bằng không. Trừ năm cộng lambda cộng hai bằng lambda trừ ba. Mười trừ lambda cộng trừ một trừ hai lambda bằng chín trừ ba lambda. Dòng ba bằng lambda trừ ba nhân không, không, một, trừ ba." },
          { html: R`<table class="mini"><tr><th>Trường hợp</th><th>Dòng 3</th><th>Hạng</th></tr><tr><td>$\lambda\neq3$</td><td>khác 0</td><td>$3$</td></tr><tr><td>$\lambda=3$</td><td>bằng 0</td><td>$2$</td></tr></table><div class="callout">Hai dòng đầu luôn khác 0. <b>Dạng 9</b>: xem video riêng để học kỹ cách biện luận.</div>`,
            say: "Biện luận. Nếu lambda khác ba thì dòng ba khác không, ba dòng đều khác không, hạng bằng ba. Nếu lambda bằng ba thì dòng ba bằng không, còn hai dòng đầu khác không, hạng bằng hai. Nhớ là không được chia cho lambda trừ ba trước khi xét nó có bằng không hay không. Em xem video dạng chín để học kỹ cách làm dạng này." }
        ]}
      ]},
      { sec: "Ma trận 4 — Cách 2 (định thức con dò λ)", title: "Định thức 3−λ và kiểm 3D1−D2=D3 (≈ 2 phút)", scenes: [
        { title: "Dò giá trị đặc biệt", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Cột 1, 3, 4 (ít $\lambda$ nhất):</span></div>$$\begin{vmatrix}1&-1&2\\2&\lambda&5\\1&-6&1\end{vmatrix}=3-\lambda$$<div class="callout">$\lambda\neq3$ ⇒ có định thức con cấp 3 khác 0 ⇒ $\operatorname{rank}=3$.</div>`,
            say: "Cách hai. Chọn ba cột chứa ít lambda nhất, cột một, ba, bốn. Khai triển theo dòng một, định thức này bằng ba trừ lambda. Nếu lambda khác ba thì định thức con cấp ba này khác không, nên hạng bằng ba. Chỉ còn phải xét lambda bằng ba, và đây là giá trị đặc biệt cần để ý." },
          { html: R`<div class="step"><b class="n">2</b><span>$\lambda=3$: $3D_1-D_2=(3-2,\ 9+1,\ -3-3,\ 6-5)=(1,10,-6,1)=D_3$ ✔</span></div><div class="box sum">⇒ $\operatorname{rank}\le2$; minor $\begin{vmatrix}1&2\\2&5\end{vmatrix}=1\neq0$ (cột 1, 4) ⇒ $\operatorname{rank}=2$.</div>`,
            say: "Với lambda bằng ba, thử xem dòng ba có phải tổ hợp của hai dòng đầu không. Ba lần dòng một trừ dòng hai: ba trừ hai bằng một; chín cộng một bằng mười; trừ ba trừ ba bằng trừ sáu; sáu trừ năm bằng một. Đúng bằng dòng ba. Vậy hạng nhỏ hơn hoặc bằng hai, và định thức con cột một, cột bốn bằng một nên hạng đúng bằng hai." }
        ]}
      ]},

      /* ================= MA TRẬN 5 ================= */
      { sec: "Ma trận 5 — Cách 1 (trừ hai dòng liền kề)", title: "Ma trận tổng quát m×n (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lấy dòng $k$ trừ dòng $k-1$. Kết quả có gì đặc biệt? Từ đó đếm số dòng khác 0.</div>`,
            say: "Ma trận năm, cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: lấy dòng k trừ dòng k trừ một, em sẽ thấy kết quả rất đặc biệt, rồi từ đó đếm số dòng khác không còn lại. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Thử với $m=3$, $n=3$: dòng $(4,5,6),(7,8,9),(10,11,12)$.</span></div>$$D_2-D_1=(3,3,3),\qquad D_3-D_2=(3,3,3)$$`,
            say: "Cho dễ thấy, thử với ba dòng ba cột: các dòng là bốn, năm, sáu; bảy, tám, chín; mười, mười một, mười hai. Dòng hai trừ dòng một bằng ba, ba, ba. Dòng ba trừ dòng hai cũng bằng ba, ba, ba. Hai hiệu bằng nhau. Ta đoán trường hợp tổng quát cũng như vậy." },
          { html: R`<div class="step"><b class="n">2</b><span>Tổng quát: $(kn+j)-((k-1)n+j)=n$.</span></div>$$D_k-D_{k-1}=n\,(1,1,\dots,1)$$<div class="callout">Làm từ <b>dưới lên</b>: $D_m-D_{m-1}$, …, $D_2-D_1$ ⇒ mọi dòng từ thứ 2 trở xuống đều thành $n(1,\dots,1)$.</div>`,
            say: "Tổng quát: phần tử thứ j của dòng k là k n cộng j. Của dòng k trừ một là k trừ một nhân n cộng j. Hiệu của hai phần tử cùng cột luôn bằng n. Vậy dòng k trừ dòng k trừ một bằng n nhân dãy toàn số một. Ta làm từ dưới lên để mỗi phép dùng dòng cũ: sau đó mọi dòng từ dòng hai trở xuống đều thành n nhân dãy một." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_k-D_2=0$ với mọi $k\ge3$ (hai dòng giống nhau).</span></div><div class="box ex">Còn lại: $D_1=(n+1,\dots,2n)$ và $D_2=n(1,\dots,1)$.</div>`,
            say: "Bây giờ các dòng từ dòng hai trở xuống giống hệt nhau, đều bằng n nhân dãy một. Lấy dòng k trừ dòng hai với mọi k từ ba trở đi thì được dòng không. Chỉ còn hai dòng: dòng một là n cộng một đến hai n, và dòng hai là n nhân dãy một." },
          { html: R`<div class="step"><b class="n">4</b><span>Nếu $n\ge2$: $D_1$ có $n+1\neq n+2$ — hai phần tử khác nhau, còn bội của $(1,\dots,1)$ thì mọi phần tử bằng nhau ⇒ <b>không tỉ lệ</b>.</span></div>$$D_2-\tfrac{n}{n+1}D_1=-\tfrac n{n+1}(0,1,2,\dots,n-1)\neq0$$`,
            say: "Hai dòng này có tỉ lệ nhau không? Nếu n lớn hơn hoặc bằng hai thì dòng một có hai phần tử đầu là n cộng một và n cộng hai, khác nhau, còn bội của dãy toàn số một thì mọi phần tử bằng nhau. Vậy không tỉ lệ. Khử tiếp ta được một dòng khác không nữa. Ta có bậc thang với đúng hai dòng khác không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ma trận 5</span>$m\ge2,\ n\ge2$: $\operatorname{rank}=2$. &nbsp; $m=1$ hoặc $n=1$: $\operatorname{rank}=1$.</div>`,
            say: "Kết luận: nếu m và n đều lớn hơn hoặc bằng hai thì hạng bằng hai. Còn hai trường hợp suy biến cần nói riêng. Nếu m bằng một thì chỉ có một dòng khác không, hạng bằng một. Nếu n bằng một thì ma trận là một cột các số khác không, hạng cũng bằng một. Quên hai trường hợp này là mất điểm." }
        ]}
      ]},
      { sec: "Ma trận 5 — Cách 2 (không gian dòng)", title: "Mọi dòng thuộc một mặt phẳng: Ch. III (≈ 2 phút)", scenes: [
        { title: "Nhìn theo không gian dòng", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $u=(1,1,\dots,1)$. Dòng $k$ hơn dòng 1 đúng $(k-1)n$ ở mọi cột:</span></div>$$D_k=D_1+(k-1)\,n\,u$$`,
            say: "Cách hai, dùng chương ba. Đặt u là vectơ toàn số một. Dòng k hơn dòng một đúng k trừ một nhân n ở mọi cột. Vậy dòng k bằng dòng một cộng k trừ một nhân n nhân u. Nghĩa là mọi dòng đều là tổ hợp tuyến tính của chỉ hai vectơ: dòng một và u." },
          { html: R`<div class="box sum">Mọi dòng thuộc $L(D_1,u)$ ⇒ $\operatorname{rank}\le2$. Khi $n\ge2$: $D_1,u$ độc lập tuyến tính ⇒ $\operatorname{rank}=2$. Khi $m=1$ hoặc $n=1$: $\operatorname{rank}=1$.</div>`,
            say: "Không gian sinh bởi các dòng nằm trong không gian sinh bởi dòng một và u, số chiều nhiều nhất là hai, nên hạng nhỏ hơn hoặc bằng hai. Khi n lớn hơn hoặc bằng hai thì dòng một và u độc lập tuyến tính vì không tỉ lệ, nên hạng đúng bằng hai. Hai trường hợp m bằng một hoặc n bằng một cho hạng bằng một. Cách này chỉ vài dòng, nhanh hơn Gauss." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Ma trận</th><th>Gauss</th><th>Cách 2</th><th>Nên chọn</th></tr><tr><td>1</td><td>≈ 2 ph</td><td>≈ 1 ph (det)</td><td>Gauss, det để kiểm</td></tr><tr><td>2</td><td>≈ 5 ph</td><td>≈ 3 ph (det cấp 4)</td><td>Gauss</td></tr><tr><td>3</td><td>≈ 1 ph</td><td>≈ 1 ph</td><td>Gauss</td></tr><tr><td>4</td><td>≈ 4 ph</td><td>≈ 2 ph</td><td>dò $\lambda$ rồi Gauss</td></tr><tr><td>5</td><td>≈ 4 ph</td><td>≈ 2 ph</td><td>Cách 2 để kiểm</td></tr></table>`,
            say: "So sánh. Ma trận một và ma trận ba: Gauss chỉ mất một đến hai phút, định thức chỉ để kiểm. Ma trận hai: Gauss khoảng năm phút, định thức cấp bốn cũng không nhanh hơn, nên chọn Gauss. Ma trận bốn: dùng định thức con để dò trước giá trị đặc biệt lambda bằng ba, rồi mới khử. Ma trận năm: cách hai ngắn hơn nhưng cách một mới đúng yêu cầu đề." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cách nên chọn</span>Đề ghi “bằng cách đưa về dạng bậc thang” ⇒ <b>trình bày Gauss cho cả 5 ma trận</b>. Định thức chỉ để <b>kiểm</b> (ma trận 1, 3) hoặc <b>dò tham số</b> (ma trận 4). Ma trận tổng quát: luôn thử <b>trừ hai dòng liền kề</b>.</div>`,
            say: "Cách nên chọn khi thi. Đề đã nói rõ bằng cách đưa về dạng bậc thang, nên em phải trình bày Gauss cho cả năm ma trận để lấy trọn điểm. Định thức chỉ dùng để kiểm lại, hoặc để dò giá trị đặc biệt của tham số. Với ma trận tổng quát, em luôn thử trừ hai dòng liền kề trước, vì các dòng thường hơn kém nhau một hằng số." },
          { html: R`<div class="callout">🎯 Quy tắc chung: <b>số cụ thể, vuông</b> ⇒ Gauss + det kiểm · <b>có tham số</b> ⇒ đưa tham số xuống cuối, dò bằng định thức con · <b>có chữ $m,n$</b> ⇒ tìm quy luật giữa các dòng.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Ma trận số cụ thể thì khử Gauss, ma trận vuông thì thêm định thức để kiểm. Ma trận có tham số thì đưa tham số xuống cuối bằng cách đổi cột, và dò giá trị đặc biệt bằng định thức con. Ma trận có chữ m và n thì tìm quy luật giữa các dòng, thường là hiệu hai dòng liền kề." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>• Trụ $0$ ở góc (ma trận 2) ⇒ <b>đổi dòng</b>, đừng chia.<br>• Ưu tiên trụ $\pm1$ để tránh phân số.<br>• $\operatorname{rank}\le\min(m,n)$: ma trận 2 tối đa 4, ma trận 3 tối đa 3 — đủ trụ là dừng.</div>`,
            say: "Mẹo nhìn nhanh. Một: nếu ô trên trái bằng không thì đổi dòng ngay, đừng cố chia. Hai: ưu tiên chọn trụ bằng một hoặc trừ một để tránh phân số, ma trận hai nếu không đổi dòng thì phải làm với phân số. Ba: hạng không vượt quá số dòng và số cột. Ma trận hai tối đa là bốn, ma trận ba tối đa là ba, khi tìm đủ trụ thì em có thể dừng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>Ma trận 4, $\lambda=3$: $3D_1-D_2=D_3$ ⇒ ba dòng phụ thuộc ⇒ hạng $\le2$.<br>Ma trận 1: $\det=4\neq0$. Ma trận 3: có định thức con cấp 3 khác 0.</div>`,
            say: "Cách thử lại nhanh. Với ma trận bốn, thay lambda bằng ba rồi thử xem dòng ba có bằng ba lần dòng một trừ dòng hai không. Đúng thì hạng nhỏ hơn hoặc bằng hai. Với ma trận một, tính định thức bằng Sarrus. Với ma trận ba, một định thức con cấp ba khác không là đủ. Mỗi phép kiểm mất chưa tới nửa phút." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chia cho $\lambda-3$ mà chưa xét $\lambda=3$.<br>• Đếm số dòng khác 0 khi ma trận <b>chưa bậc thang</b>.<br>• Ma trận 5: quên trường hợp $m=1$ hoặc $n=1$.<br>• Đổi cột khi tính hạng thì được, nhưng đừng đổi cột khi giải hệ.</div>`,
            say: "Các bẫy hay gặp. Một: chia cho lambda trừ ba mà chưa xét trường hợp lambda bằng ba. Hai: đếm số dòng khác không khi ma trận chưa thật sự bậc thang. Ba: ở ma trận năm, quên trường hợp m bằng một hoặc n bằng một. Bốn: đổi cột chỉ được dùng khi tính hạng, còn khi giải hệ phương trình thì đổi cột là đổi tên ẩn, em đừng nhầm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 22", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp án</span>$(1)$: $\operatorname{rank}=3$ &nbsp; $(2)$: $\operatorname{rank}=4$ &nbsp; $(3)$: $\operatorname{rank}=3$<br>$(4)$: $\lambda=3\Rightarrow2$; $\lambda\neq3\Rightarrow3$<br>$(5)$: $2$ (với $m,n\ge2$); $1$ nếu $m=1$ hoặc $n=1$.</div>`,
            say: "Tóm tắt bài hai mươi hai. Ma trận một có hạng ba. Ma trận hai có hạng bốn. Ma trận ba có hạng ba. Ma trận bốn: lambda bằng ba thì hạng hai, lambda khác ba thì hạng ba. Ma trận năm có hạng hai khi m và n đều lớn hơn hoặc bằng hai, và hạng một khi m bằng một hoặc n bằng một." },
          { html: R`<div class="callout">🎯 Nhớ: <b>Gauss</b> (trụ ±1, đổi dòng khi trụ 0) · <b>tham số</b> ⇒ đổi cột đưa về cuối, xét riêng giá trị làm trụ bằng 0 · <b>kiểm</b> bằng định thức con (Ch. V) hoặc không gian dòng (Ch. III).</div>`,
            say: "Ba điều cần nhớ. Một: khử Gauss, chọn trụ bằng một hoặc trừ một, trụ bằng không thì đổi dòng. Hai: ma trận có tham số thì đổi cột để tham số xuống cuối, rồi xét riêng giá trị làm trụ bằng không. Ba: kiểm lại bằng định thức con ở chương năm, hoặc nhìn không gian dòng ở chương ba. Em hãy tự làm lại ma trận hai không xem video, rồi so với đáp án." }
        ]}
      ]}
    ]
  };
})();
