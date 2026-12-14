/* Video giải bài — Chương 2, x2: Bổ sung — biện luận theo m hạng của ma trận 3×4 (Dạng 9) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/x2"] = {
    id: "g-x2", title: "Bài bổ sung — Biện luận hạng ma trận theo tham số m: khử Gauss, quan hệ dòng, định thức con", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung (luyện Dạng 9)</h3><div class="box q"><span class="lbl">Đề bài</span>Biện luận theo $m$ hạng của ma trận $A=\begin{pmatrix}1&1&1&1\\1&2&3&4\\2&3&4&m\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là bài luyện thêm cho dạng chín, hạng của ma trận chứa tham số. Ma trận A có ba dòng, bốn cột: dòng một là một, một, một, một. Dòng hai là một, hai, ba, bốn. Dòng ba là hai, ba, bốn, và chữ m. Đề yêu cầu biện luận hạng theo m, nghĩa là với mỗi giá trị của m, hạng bằng bao nhiêu. Thầy sẽ giải thật chậm và chỉ ra cả ba cách." },
          { html: R`<div class="chips"><span class="chip c1">Ma trận $3\times4$</span><span class="chip c2">Tham số $m$ ở ô cuối $(3,4)$</span><span class="chip c3">Hỏi: $\operatorname{rank}A$ theo $m$</span></div><div class="callout">$\operatorname{rank}A\le\min(3,4)=3$.</div>`,
            say: "Thầy gạch chân ba điều. Một: ma trận ba nhân bốn nên hạng nhiều nhất là ba. Hai: tham số m chỉ nằm đúng ở một ô, ô cuối cùng, dòng ba cột bốn. Ba: đề hỏi hạng theo m. Chú ý vị trí của m ở góc cuối, vì điều này làm bài dễ hơn bài hai mươi hai nhiều: ta không cần đổi cột." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9: khi nào nhận ra, các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 9 — hạng chứa tham số</span>Đề bảo: biện luận hạng theo $m$, hoặc tìm $m$ để $\operatorname{rank}A=r$. Ma trận có <b>chữ</b> trong các ô.</div>`,
            say: "Nhận diện. Bài này thuộc dạng chín: ma trận có chứa chữ m, và đề bảo biện luận hạng theo m. Nếu em chưa xem video dạng chín thì nên xem trước, vì ở đó thầy dạy kỹ cả dạng với ví dụ có lambda ở giữa ma trận. Bài này là bản dễ hơn, vì tham số đã nằm ở góc cuối." },
          { html: R`<div class="step"><b class="n">1</b><span>Đưa tham số về <b>cuối</b>: ở đây $m$ đã ở ô $(3,4)$ ⇒ <b>không cần đổi cột</b>.</span></div><div class="step"><b class="n">2</b><span>Khử Gauss tới khi có dòng $(0,\dots,0,f(m))$.</span></div><div class="step"><b class="n">3</b><span>Tách $f(m)=0$ và $f(m)\neq0$; mỗi trường hợp đếm dòng khác 0.</span></div>`,
            say: "Ba bước chung của dạng chín. Bước một: đưa tham số về cuối ma trận. Ở bài này m đã ở ô cuối nên khỏi đổi cột. Bước hai: khử Gauss cho tới khi có dòng dạng các số không rồi biểu thức f của m. Bước ba: tách hai trường hợp, f bằng không và f khác không, và đếm số dòng khác không ở mỗi trường hợp. Tuyệt đối không chia cho biểu thức có chứa m." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khử Gauss — Ch. II §2.9</span><span class="chip c2">Cách 2: nhìn quan hệ dòng — Ch. III</span><span class="chip c3">Cách 3: định thức con cấp 3 — Ch. V §4.3</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: khử Gauss, ba phép biến đổi. Cách hai: nhìn quan hệ giữa các dòng, dòng một cộng dòng hai bằng hai, ba, bốn, năm, rất gần dòng ba, nên ra đáp số chỉ trong ba mươi giây. Cách ba: tính định thức con cấp ba ở chương năm. Thầy sẽ giải cả ba cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Gauss và hạng (Ch. II §2.8–2.9)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.8–2.9</span>Hạng $=$ số dòng khác 0 của dạng <b>bậc thang</b> (trụ lùi sang phải). Hạng $\le\min(\text{số dòng},\text{số cột})$.</div><div class="callout">Có tham số: mỗi $m$ cho một ma trận số riêng ⇒ hạng có thể đổi theo $m$.</div>`,
            say: "Lý thuyết cho cách một, chương hai mục hai chấm tám, hai chấm chín. Hạng của ma trận là số dòng khác không của dạng bậc thang, trong đó phần tử trụ của mỗi dòng nằm lùi về bên phải so với dòng trên. Hạng không vượt quá số dòng và số cột. Khi có tham số, mỗi giá trị của m cho một ma trận số khác nhau, nên hạng có thể thay đổi theo m." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy cốt lõi của Dạng 9</span>Không chia cho biểu thức chứa $m$ khi chưa biết nó có bằng 0 không. Nếu một dòng thành $(0,\dots,0,f(m))$ thì <b>xét riêng</b> $f(m)=0$ và $f(m)\neq0$.</div>`,
            say: "Bẫy của dạng chín: không được chia cho biểu thức có chứa m khi chưa biết nó bằng không hay không. Nếu sau khử xuất hiện một dòng toàn không ở các cột đầu và một biểu thức f của m ở cột cuối, thì ta xét riêng hai trường hợp: f bằng không, dòng đó biến mất, và f khác không, dòng đó là một dòng khác không." }
        ]},
        { title: "Cho cách 2 và cách 3: Ch. III §2.6 và Ch. V §4.3", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.6 — hạng hệ vector</span>Hạng ma trận $=\operatorname{rank}(D_1,D_2,D_3)=$ số dòng <b>ĐLTT cực đại</b>. Một dòng là <b>tổ hợp</b> của các dòng khác ⇒ hệ phụ thuộc.</div>`,
            say: "Lý thuyết cho cách hai, chương ba mục hai chấm sáu. Hạng của ma trận bằng hạng của hệ các dòng, tức là số dòng độc lập tuyến tính tối đa. Nếu một dòng là tổ hợp tuyến tính của các dòng còn lại thì hệ phụ thuộc tuyến tính và hạng nhỏ hơn số dòng. Hai dòng khác không không tỉ lệ thì độc lập." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 — định thức con</span>$\operatorname{rank}A=r$ ⇔ có một định thức con cấp $r$ khác 0 và <b>mọi</b> định thức con cấp $r+1$ bằng 0.</div><div class="callout">Ma trận $3\times4$ có <b>4</b> định thức con cấp 3 (bỏ lần lượt mỗi cột).</div>`,
            say: "Lý thuyết cho cách ba, chương năm mục bốn chấm ba. Hạng của A bằng r khi và chỉ khi có một định thức con cấp r khác không, và mọi định thức con cấp r cộng một bằng không. Ở đây ba nhân bốn, nên định thức con cấp ba lấy đủ ba dòng và ba trong bốn cột, có bốn định thức. Nếu một dòng là tổ hợp của các dòng khác thì cả bốn đều bằng không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử Gauss", title: "Cách chắc chắn (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khử Gauss ma trận $A$: ba phép biến đổi dòng. Dòng cuối ra dạng gì? Xét $m$ theo từng trường hợp.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Khử Gauss ma trận A, chỉ cần ba phép biến đổi dòng. Xem dòng cuối có dạng gì, rồi xét hạng theo từng trường hợp của m. Làm xong hãy bấm tiếp để đối chiếu với thầy.", wait: 120 },
          { html: R`$$A=\begin{pmatrix}1&1&1&1\\1&2&3&4\\2&3&4&m\end{pmatrix}$$<div class="callout">Trụ $a_{11}=1$ — số đẹp, không chứa $m$. Không cần đổi dòng, đổi cột.</div>`,
            say: "Bước một: nhìn ma trận. Phần tử trụ ở dòng một cột một bằng một, một số đẹp, không chứa m. Vậy ta dùng ngay dòng một làm dòng trụ, không cần đổi dòng, cũng không cần đổi cột vì m ở góc cuối." },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2-D_1$ (khử $a_{21}=1$):</span></div>$$(1,2,3,4)-(1,1,1,1)=(0,1,2,3)$$`,
            say: "Bước hai: khử số một ở dòng hai cột một bằng phép đê hai trừ đê một. Một trừ một bằng không. Hai trừ một bằng một. Ba trừ một bằng hai. Bốn trừ một bằng ba. Dòng hai mới là không, một, hai, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3-2D_1$ (khử $a_{31}=2$):</span></div>$$(2,3,4,m)-2(1,1,1,1)=(0,1,2,m-2)$$`,
            say: "Bước ba: khử số hai ở dòng ba cột một bằng phép đê ba trừ hai lần đê một. Hai lần dòng một là hai, hai, hai, hai. Hai trừ hai bằng không. Ba trừ hai bằng một. Bốn trừ hai bằng hai. M trừ hai. Dòng ba mới là không, một, hai, m trừ hai." },
          { html: R`$$\begin{pmatrix}1&1&1&1\\0&1&2&3\\0&1&2&m-2\end{pmatrix}$$<div class="callout">Cột 1 xong. Trụ thứ hai: $a_{22}=1$ (số, không chứa $m$).</div>`,
            say: "Ta viết lại ma trận. Cột một đã xong, dưới số một toàn là không. Trụ thứ hai là phần tử dòng hai cột hai, bằng một. Đây vẫn là một số thuần túy, không chứa m, nên ta chia, hay đúng hơn là khử, mà không lo phép chia cho biểu thức chứa m." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3-D_2$ (khử $a_{32}=1$):</span></div>$$(0,1,2,m-2)-(0,1,2,3)=(0,0,0,m-5)$$`,
            say: "Bước bốn: khử số một ở dòng ba cột hai bằng phép đê ba trừ đê hai. Không trừ không bằng không. Một trừ một bằng không. Hai trừ hai bằng không. M trừ hai trừ ba bằng m trừ năm. Dòng ba mới là không, không, không, m trừ năm. Tham số m đã gom về đúng một ô duy nhất." },
          { html: R`$$B=\begin{pmatrix}1&1&1&1\\0&1&2&3\\0&0&0&m-5\end{pmatrix}$$<div class="callout">Dòng 3 $=(0,0,0,m-5)$: <b>xét riêng</b> $m=5$ và $m\neq5$.</div>`,
            say: "Ta được ma trận B. Hai dòng đầu luôn khác không với mọi m, vì trụ là một. Dòng ba chỉ có một phần tử có thể khác không, là m trừ năm ở cột bốn. Đây chính là biểu thức f của m mà bước hai của dạng chín nói đến. Bây giờ ta tách hai trường hợp." },
          { html: R`<div class="step"><b class="n">4</b><span>$m\neq5$: $m-5\neq0$ ⇒ trụ dòng 3 ở <b>cột 4</b> ⇒ trụ ở cột 1, 2, 4 ⇒ <b>3</b> dòng khác 0.</span></div><div class="box ex"><span class="lbl">Kết luận 1</span>$m\neq5\ \Rightarrow\ \operatorname{rank}A=3$.</div>`,
            say: "Bước năm: trường hợp một, m khác năm. Khi đó m trừ năm khác không, dòng ba có phần tử trụ ở cột bốn, lùi sang phải so với trụ cột hai của dòng hai. Ba dòng đều khác không, trụ ở các cột một, hai, bốn, nên B là bậc thang thật sự với ba dòng khác không. Hạng bằng ba." },
          { html: R`<div class="step"><b class="n">5</b><span>$m=5$: dòng 3 $=(0,0,0,0)$ ⇒ <b>2</b> dòng khác 0 (trụ ở cột 1, 2).</span></div><div class="box ex"><span class="lbl">Kết luận 2</span>$m=5\ \Rightarrow\ \operatorname{rank}A=2$.</div>`,
            say: "Bước sáu: trường hợp hai, m bằng năm. Dòng ba là không, không, không, không, dòng toàn không, nằm dưới cùng. Còn hai dòng khác không với trụ ở cột một và cột hai. Hạng bằng hai. Đáp số: m bằng năm thì hạng hai, m khác năm thì hạng ba." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao đủ hai trường hợp?</span>Mọi số thực $m$ hoặc bằng 5 hoặc khác 5 — phủ kín. Ở các bước khử ta chỉ chia cho <b>số</b> ($a_{11}=1$, $a_{22}=1$), không chia cho biểu thức chứa $m$ nên không sót trường hợp ẩn.</div>`,
            say: "Hỏi: vì sao chỉ cần hai trường hợp là đủ? Vì mọi số thực m hoặc bằng năm hoặc khác năm, hai trường hợp phủ kín. Và trong cả quá trình khử, các trụ là một và một, không phải biểu thức chứa m, nên không có trường hợp ẩn nào bị bỏ sót. Đó là lý do ta nên chọn trụ là số khi có tham số." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhìn quan hệ giữa các dòng", title: "Ra đáp số trong 30 giây (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $D_1+D_2$ rồi so sánh với $D_3$. Chúng khác nhau ở ô nào?</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Cộng dòng một với dòng hai, từng phần tử, rồi so sánh kết quả với dòng ba. Hai dòng đó khác nhau ở ô nào? Thử trong vòng ba mươi giây.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cộng hai dòng đầu:</span></div>$$D_1+D_2=(1+1,\ 1+2,\ 1+3,\ 1+4)=(2,3,4,5)$$`,
            say: "Bước một: cộng dòng một với dòng hai. Một cộng một bằng hai. Một cộng hai bằng ba. Một cộng ba bằng bốn. Một cộng bốn bằng năm. Kết quả là hai, ba, bốn, năm. Em so sánh với dòng ba là hai, ba, bốn, m: ba ô đầu giống hệt nhau, chỉ ô cuối khác." },
          { html: R`<div class="step"><b class="n">2</b><span>Trừ đi:</span></div>$$D_3-D_1-D_2=(0,0,0,\ m-5)$$<div class="callout">$D_3-(D_1+D_2)=(2-2,\,3-3,\,4-4,\,m-5)$.</div>`,
            say: "Bước hai: lấy dòng ba trừ đi tổng dòng một và dòng hai. Hai trừ hai bằng không, ba trừ ba bằng không, bốn trừ bốn bằng không, và m trừ năm. Ta có ngay dòng không, không, không, m trừ năm, giống hệt kết quả cách một, mà chỉ dùng một phép biến đổi gộp." },
          { html: R`<div class="step"><b class="n">3</b><span>$m=5$: $D_3=D_1+D_2$ ⇒ hệ 3 dòng <b>phụ thuộc</b> ⇒ $\operatorname{rank}A\le2$.</span></div><div class="step"><b class="n">4</b><span>$D_1=(1,1,1,1)$, $D_2=(1,2,3,4)$ <b>không tỉ lệ</b> (tỉ số $1,\frac12$ khác nhau) ⇒ $\operatorname{rank}A\ge2$.</span></div>`,
            say: "Bước ba: nếu m bằng năm thì dòng ba bằng dòng một cộng dòng hai, ba dòng phụ thuộc tuyến tính, nên hạng nhỏ hơn hoặc bằng hai. Bước bốn: dòng một và dòng hai không tỉ lệ, vì tỉ số các phần tử đầu là một, nhưng tỉ số các phần tử thứ hai là một phần hai, khác nhau. Hai dòng độc lập, nên hạng ít nhất hai, với mọi m. Vậy m bằng năm thì hạng đúng bằng hai." },
          { html: R`<div class="step"><b class="n">5</b><span>$m\neq5$: $D_3-D_1-D_2=(0,0,0,m-5)\neq0$ nên $D_3\notin L(D_1,D_2)$ ⇒ ba dòng ĐLTT ⇒ <b>hạng 3</b>.</span></div><div class="box ex"><span class="lbl">Đáp số</span>$m=5$: $\operatorname{rank}A=2$; $m\neq5$: $\operatorname{rank}A=3$.</div>`,
            say: "Bước năm: nếu m khác năm thì dòng ba trừ dòng một trừ dòng hai khác không. Điều đó cho thấy dòng ba không là tổ hợp của dòng một và dòng hai, tổ hợp duy nhất có thể là tổng hai dòng, mà tổng này khác dòng ba ở ô cuối. Vậy ba dòng độc lập, hạng bằng ba. Cách hai xong sau chưa đầy một phút, nhanh nhất trong ba cách." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức con cấp 3", title: "Đúng nhưng dài hơn (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn cột 1, 2, 4 (cột chứa $m$) và tính định thức cấp 3. Nó bằng bao nhiêu?</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Chọn các cột một, hai, bốn, là các cột có chứa m, và tính định thức con cấp ba. Xem nó bằng biểu thức nào theo m.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Định thức con cột 1, 2, 4:</span></div>$$\Delta_{124}=\begin{vmatrix}1&1&1\\1&2&4\\2&3&m\end{vmatrix}$$`,
            say: "Bước một: viết định thức con từ các cột một, hai, bốn. Dòng một là một, một, một. Dòng hai là một, hai, bốn. Dòng ba là hai, ba, m. Ta khai triển theo dòng một, vì dòng này toàn số một nên tính nhẹ nhất." },
          { html: R`<div class="step"><b class="n">2</b><span>Khai triển theo dòng 1:</span></div>$$\Delta_{124}=1\,(2m-12)-1\,(m-8)+1\,(3-4)$$<div class="callout">$\begin{vmatrix}2&4\\3&m\end{vmatrix}=2m-12$; $\begin{vmatrix}1&4\\2&m\end{vmatrix}=m-8$; $\begin{vmatrix}1&2\\2&3\end{vmatrix}=-1$.</div>`,
            say: "Bước hai: khai triển. Phần tử thứ nhất, một, nhân định thức con hai, bốn, ba, m, bằng hai m trừ mười hai. Phần tử thứ hai, một, mang dấu trừ, nhân định thức con một, bốn, hai, m, bằng m trừ tám. Phần tử thứ ba, một, nhân định thức con một, hai, hai, ba, bằng ba trừ bốn, bằng trừ một." },
          { html: R`$$\Delta_{124}=(2m-12)-(m-8)-1=m-5$$`,
            say: "Bước ba: thu gọn. Hai m trừ mười hai, trừ m cộng tám, trừ một. Hai m trừ m bằng m. Trừ mười hai cộng tám trừ một bằng trừ năm. Vậy định thức bằng m trừ năm. Một biểu thức đơn giản, đúng như biểu thức f của m ở cách một và cách hai." },
          { html: R`<div class="box ex"><span class="lbl">Kết luận 1</span>$m\neq5$ ⇒ $\Delta_{124}=m-5\neq0$ ⇒ $\operatorname{rank}A\ge3$, mà $\le3$ ⇒ $\operatorname{rank}A=3$.</div>`,
            say: "Bước bốn: nếu m khác năm thì định thức con cấp ba khác không, nên theo chương năm hạng ít nhất bằng ba. Hạng không vượt quá số dòng là ba. Vậy hạng bằng ba. Chỉ một định thức đã xử lý trường hợp này." },
          { html: R`<table class="mini"><tr><th>Cột</th><th>Định thức</th><th>Tại $m=5$</th></tr><tr><td>1, 2, 3</td><td>$0$</td><td>0</td></tr><tr><td>1, 2, 4</td><td>$m-5$</td><td>0</td></tr><tr><td>1, 3, 4</td><td>$2(m-5)$</td><td>0</td></tr><tr><td>2, 3, 4</td><td>$m-5$</td><td>0</td></tr></table>`,
            say: "Bước năm: trường hợp m bằng năm, ta phải chứng tỏ cả bốn định thức cấp ba bằng không. Bảng cho bốn định thức: cột một, hai, ba bằng không với mọi m, vì ba cột này không chứa m và dòng ba bằng dòng một cộng dòng hai. Cột một, hai, bốn bằng m trừ năm. Cột một, ba, bốn bằng hai nhân m trừ năm. Cột hai, ba, bốn bằng m trừ năm. Tại m bằng năm cả bốn bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$m=5$: có định thức cấp 2 khác 0:</span></div>$$\begin{vmatrix}1&1\\1&2\end{vmatrix}=2-1=1\neq0$$<div class="box ex"><span class="lbl">Kết luận 2</span>$m=5\Rightarrow\operatorname{rank}A=2$.</div>`,
            say: "Bước sáu: tại m bằng năm, mọi định thức cấp ba bằng không nên hạng nhỏ hơn ba. Cần thêm một định thức cấp hai khác không để biết hạng đúng hai: lấy dòng một, dòng hai, cột một, cột hai. Định thức một, một, một, hai, bằng hai trừ một bằng một, khác không. Vậy hạng bằng hai. Cả ba cách cho cùng đáp số." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. Khử Gauss</td><td>Ch. II §2.9</td><td>≈ 3 phút</td><td><b>Trình bày bài thi</b></td></tr><tr><td>2. Quan hệ dòng</td><td>Ch. III</td><td>≈ 1 phút</td><td>nhìn ra $D_1+D_2$</td></tr><tr><td>3. Định thức con</td><td>Ch. V §4.3</td><td>≈ 2 phút</td><td>kiểm tra / dò</td></tr></table>`,
            say: "Chọn cách nào? Với bài này, cách hai nhanh nhất, khoảng một phút, vì nhìn ra ngay dòng một cộng dòng hai là hai, ba, bốn, năm, sát dòng ba. Cách một mất khoảng ba phút nhưng là cách trình bày chuẩn, đúng định nghĩa hạng ở chương hai. Cách ba mất khoảng hai phút, và để kết luận trường hợp m bằng năm phải kiểm cả bốn định thức." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Quy tắc chung khi thi</span>Trình bày <b>Cách 1</b> (ba phép); dùng <b>Cách 2</b> để nhìn ra đáp số <b>trước</b> (thử $D_3-D_1-D_2$). Tham số ở ô cuối ⇒ khử bình thường, <b>không đổi cột</b>.</div>`,
            say: "Quy tắc chung khi thi. Trình bày bài bằng cách một, chỉ ba phép biến đổi, vì đó là cách chặt chẽ nhất. Còn trong nháp, dùng cách hai để nhìn ra đáp số trước: thử lấy dòng ba trừ tổng các dòng trên. Biết đích rồi thì khử ít sai hơn. Và khi tham số nằm ở ô cuối thì cứ khử bình thường, không cần đổi cột." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và thử lại", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo nhìn nhanh</span><div class="step"><b class="n">1</b><span>Dòng 2 là cấp số cộng $1,2,3,4$; dòng 3 là $2,3,4,\ ?$ — nếu $?=5$ thì $D_3=D_1+D_2$.</span></div><div class="step"><b class="n">2</b><span>Hạng $\ge2$ với <b>mọi</b> $m$ ($D_1$, $D_2$ không tỉ lệ) ⇒ chỉ còn hỏi: <b>2 hay 3</b>?</span></div></div>`,
            say: "Mẹo nhìn nhanh. Thứ nhất, dòng hai là một, hai, ba, bốn, cấp số cộng. Dòng ba bắt đầu hai, ba, bốn, nên nếu số cuối là năm thì dòng ba trông như đếm tiếp, và bằng dòng một cộng dòng hai. Thứ hai, dòng một và dòng hai không tỉ lệ nên hạng ít nhất hai với mọi m. Câu hỏi thực sự chỉ còn: hạng hai hay ba." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Lấy một giá trị, ví dụ $m=0$: $D_3-D_1-D_2=(0,0,0,-5)\neq0$ ⇒ hạng 3 (khớp $m\neq5$). Lấy $m=5$: $D_3=(2,3,4,5)=D_1+D_2$ ⇒ hạng 2 ✔.</div>`,
            say: "Thử lại trong mười đến ba mươi giây. Lấy m bằng không, thuộc trường hợp m khác năm: dòng ba trừ dòng một trừ dòng hai là không, không, không, trừ năm, khác không, nên ba dòng độc lập, hạng ba, khớp đáp số. Lấy m bằng năm: dòng ba là hai, ba, bốn, năm, đúng bằng tổng dòng một và dòng hai, hạng hai. Thử hai giá trị đại diện cho hai trường hợp là đủ yên tâm." },
          { html: R`<div class="box warn"><span class="lbl">Lỗi hay gặp</span><div class="step"><b class="n">1</b><span>Kết luận “$m=5$ thì hạng 3”: nhầm — chính $m=5$ làm hạng <b>giảm</b> xuống 2.</span></div><div class="step"><b class="n">2</b><span>Chỉ xét $m=5$, quên nói rõ $m\neq5$ cho hạng 3.</span></div><div class="step"><b class="n">3</b><span>Quên $\operatorname{rank}\le\min(3,4)=3$ (ra hạng 4 là sai ngay).</span></div></div>`,
            say: "Ba lỗi hay gặp. Một: nhầm chiều, cho rằng m bằng năm thì hạng ba. Thực tế chính giá trị m bằng năm làm hạng giảm xuống hai. Hai: chỉ tìm giá trị đặc biệt m bằng năm rồi quên viết rõ trường hợp còn lại, m khác năm thì hạng ba, trong khi đề yêu cầu biện luận, phải nêu đủ cả hai. Ba: quên rằng hạng không vượt quá ba, ma trận ba dòng không thể có hạng bốn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ cả dạng", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$m=5$: $\operatorname{rank}A=2$. &nbsp; $m\neq5$: $\operatorname{rank}A=3$.</div><div class="callout">$D_2-D_1=(0,1,2,3)$; $D_3-2D_1=(0,1,2,m-2)$; $D_3-D_2=(0,0,0,m-5)$.</div>`,
            say: "Tổng kết. Đáp số của bài: m bằng năm thì hạng của A bằng hai, m khác năm thì hạng bằng ba. Ba phép khử là đê hai trừ đê một, đê ba trừ hai đê một, rồi đê ba trừ đê hai, dòng cuối ra không, không, không, m trừ năm. Em nhớ lại ba cách, cách nhanh nhất là nhìn dòng một cộng dòng hai." },
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ cả Dạng 9</span><div class="step"><b class="n">1</b><span>Ma trận có chữ ⇒ Dạng 9: <b>không chia</b> cho biểu thức chứa tham số.</span></div><div class="step"><b class="n">2</b><span>Tham số nên ở <b>cuối</b>; chọn trụ là <b>số</b>.</span></div><div class="step"><b class="n">3</b><span>Khử tới $(0,\dots,0,f(m))$; tách $f=0$ và $f\neq0$, đếm dòng khác 0.</span></div><div class="step"><b class="n">4</b><span>Nháp: $D_3-D_1-D_2$; định thức con để kiểm.</span></div></div>`,
            say: "Bốn ý cần nhớ của cả dạng chín. Một: ma trận có chữ thì tuyệt đối không chia cho biểu thức chứa tham số. Hai: đưa tham số về cuối và chọn trụ là số. Ba: khử cho tới khi có dòng không, không, đến biểu thức f của tham số, rồi tách hai trường hợp f bằng không và f khác không. Bốn: trong nháp, thử tổ hợp các dòng và định thức con để nhìn ra đáp số trước. Video dạng chín và bài hai mươi hai sẽ cho em thêm ví dụ khó hơn khi tham số nằm giữa ma trận." }
        ]}
      ]}
    ]
  };
})();
