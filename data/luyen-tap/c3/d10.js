/* Video giải bài — Chương 3, d10: Dạng 10 — ví dụ mẫu (hạng, cơ sở, số chiều của L(...)) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d10"] = {
    id: "g-d10", title: "Dạng 10 — Hạng của hệ vector, cơ sở và số chiều của không gian sinh", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 10 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $e_1=(1,0,2,1)$, $e_2=(1,2,1,0)$, $e_3=(3,2,5,2)$. Tìm hạng của hệ, một cơ sở và số chiều của $L(e_1,e_2,e_3)$.</div>`,
            say: "Chào em. Đây là video của dạng mười, chương ba: tính hạng của một hệ vector, rồi tìm cơ sở và số chiều của không gian sinh bởi hệ ấy. Ví dụ mẫu: trong R bốn, e một bằng một, không, hai, một; e hai bằng một, hai, một, không; e ba bằng ba, hai, năm, hai. Hãy tìm hạng của hệ, một cơ sở và số chiều của L của e một, e hai, e ba. Ví dụ này trùng một phần với bài mười bảy." },
          { html: R`<div class="chips"><span class="chip c1">3 yêu cầu: <b>hạng</b> · <b>cơ sở</b> · <b>$\dim L$</b></span><span class="chip c2">4 cách giải</span><span class="chip c3">cùng một đáp số</span></div><div class="callout">Video bài 17 đi qua ba hạng và hai không gian. Ở đây thầy dạy <b>cả dạng</b>, nhấn mạnh cách <b>xếp cột</b> cho cơ sở gồm vector gốc và cái bẫy <b>dòng — cột</b>.</div>`,
            say: "Thầy gạch chân ba yêu cầu: hạng, cơ sở, và số chiều. Cả ba nối với nhau vì số chiều của không gian sinh bằng hạng của hệ. Video bài mười bảy đã giải một bài khác, có nhiều ý hơn. Ở video này thầy dạy cả dạng bài. Có bốn cách giải, trong đó cách mới là xếp các vector thành cột để lấy được cơ sở gồm chính các vector của đề, và thầy sẽ nói kỹ cái bẫy nhầm dòng với cột." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra Dạng 10", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Từ khóa: “hạng”, “cơ sở”, “số chiều của $L(\dots)$”</span><span class="chip c2">Cho hệ vector số cụ thể</span><span class="chip c3">Số vector nhỏ</span></div>`,
            say: "Nhận diện. Dạng mười có từ khóa là hạng của hệ vector, cơ sở và số chiều của không gian sinh L. Đề cho một hệ vector cụ thể, thường trong K bốn hoặc K năm, và chỉ có ba hay bốn vector. Khác với dạng chín, ở đây không cho sẵn cơ sở. Ta phải tự tìm cơ sở, và hệ đã cho có thể phụ thuộc tuyến tính." },
          { html: R`<div class="step"><b class="n">1</b><span>Xếp mỗi vector thành một <b>dòng</b>, khử Gauss (mục 2.6).</span></div><div class="step"><b class="n">2</b><span>Hạng $=$ số dòng khác 0 $=\dim L$; các dòng khác 0 là một cơ sở.</span></div><div class="step"><b class="n">3</b><span>Muốn cơ sở gồm vector <b>gốc</b>: xếp <b>cột</b>, lấy các cột có trụ.</span></div>`,
            say: "Ba bước chung của dạng này theo giáo trình. Bước một, xếp mỗi vector thành một dòng, rồi khử Gauss theo sơ đồ mục hai chấm sáu. Bước hai, hạng bằng số dòng khác không, cũng là số chiều của L, và các dòng khác không chính là một cơ sở. Bước ba, nếu muốn cơ sở gồm chính các vector đã cho của đề thì xếp chúng thành cột, rồi lấy các vector ứng với cột có trụ." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: xếp dòng, khử Gauss — Ch. III §2.6 · Ch. II §2.9</span></div><div class="chips"><span class="chip c2">Cách 2: xếp cột, cơ sở gốc — Ch. III §2.6 · Ch. II §2.8–2.9</span></div><div class="chips"><span class="chip c3">Cách 3: định thức con — Ch. V §4.3</span></div><div class="chips"><span class="chip c4">Cách 4: nhìn quan hệ — Ch. III §2.2</span></div>`,
            say: "Vậy có bốn cách. Cách một, xếp dòng và khử Gauss. Cách hai, xếp cột, rút gọn, cơ sở gồm các vector gốc và đọc luôn hệ thức giữa các vector. Cách ba, định thức con, liên chương năm. Cách bốn, nhìn quan hệ giữa các vector, thử viết một vector qua các vector còn lại, dựa vào mục hai chấm hai. Ta sẽ giải trọn cả bốn để so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Hạng, biến đổi sơ cấp, dạng bậc thang, định thức con", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.6 — hạng</span>$$\operatorname{rank}(a_1,\dots,a_m)=\dim L(a_1,\dots,a_m)$$ = số vector ĐLTT cực đại của hệ. Do đó $\operatorname{rank}\le$ số vector và $\le$ số tọa độ.</div>`,
            say: "Lý thuyết. Một, định nghĩa hạng, mục hai chấm sáu. Hạng của hệ vector bằng số chiều của không gian sinh bởi hệ, cũng bằng số vector độc lập tuyến tính cực đại trong hệ. Từ đó hạng không vượt quá số vector, và cũng không vượt quá số tọa độ của mỗi vector. Ví dụ ba vector trong R bốn có hạng nhiều nhất là ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.6 — biến đổi sơ cấp giữ nguyên $L$</span>(1) đổi chỗ hai vector; (2) nhân một vector với $\alpha\neq0$; (3) cộng vào một vector một bội của vector khác — đều <b>không đổi</b> $L(a_1,\dots,a_m)$.</div><div class="callout">Các dòng khác 0 của dạng bậc thang luôn ĐLTT ⇒ là một cơ sở của $L$.</div>`,
            say: "Hai, ba phép biến đổi sơ cấp trên các vector. Đổi chỗ hai vector, nhân một vector với số khác không, và cộng vào một vector một bội của vector khác. Cả ba phép đều không làm đổi không gian sinh. Vì vậy khi khử Gauss các dòng, không gian sinh bởi các dòng không đổi. Và các dòng khác không của dạng bậc thang độc lập tuyến tính, nên chúng là một cơ sở của L." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.8–2.9 — xếp cột</span>Biến đổi sơ cấp trên <b>dòng</b> của ma trận $A=(a_1\cdots a_m)$ giữ nguyên các <b>hệ thức tuyến tính giữa các cột</b> (nghiệm của $\sum x_ja_j=O$ không đổi).<br>⇒ cột trụ ĐLTT; mỗi cột còn lại là tổ hợp của các cột trụ; hạng cột $=$ hạng dòng.</div>`,
            say: "Ba, vì sao xếp cột cho cơ sở gồm vector gốc. Khi ta biến đổi các dòng của ma trận có các cột là a một đến a m, nghiệm của hệ x một a một cộng đến x m a m bằng không không đổi. Nghĩa là mọi hệ thức tuyến tính giữa các cột được giữ nguyên. Vì thế các cột trụ vẫn độc lập, và mỗi cột còn lại vẫn là tổ hợp của các cột trụ với hệ số đọc ngay trên dạng rút gọn. Hạng theo cột bằng hạng theo dòng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 — định thức con</span>$\operatorname{rank}A=r\iff$ có một định thức con cấp $r$ khác 0 và <b>mọi</b> định thức con cấp $r+1$ bằng 0.</div>`,
            say: "Bốn, chương năm mục bốn chấm ba, tính hạng bằng định thức con. Hạng của ma trận bằng r khi và chỉ khi có một định thức con cấp r khác không, và mọi định thức con cấp r cộng một đều bằng không. Muốn chứng minh hạng lớn thì chỉ cần một định thức khác không. Muốn chứng minh hạng nhỏ thì phải tính cả loạt định thức, nên cách này tốn." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.2 — quan hệ tuyến tính</span>Hai vector ĐLTT $\iff$ <b>không tỉ lệ</b>. Nếu $e_3\in L(e_1,e_2)$ thì $L(e_1,e_2,e_3)=L(e_1,e_2)$.</div>`,
            say: "Năm, mục hai chấm hai. Hai vector độc lập tuyến tính khi và chỉ khi chúng không tỉ lệ với nhau. Và nếu một vector của hệ là tổ hợp tuyến tính của các vector còn lại thì có thể bỏ vector đó đi mà không đổi không gian sinh. Cách bốn của chúng ta dùng đúng hai điều này: tìm quan hệ e ba bằng a e một cộng b e hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Xếp dòng, khử Gauss", title: "Đếm dòng khác 0 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 1</span>Xếp $e_1,e_2,e_3$ thành <b>dòng</b>, khử Gauss. Hạng là số dòng khác 0; các dòng khác 0 là cơ sở.</div>`,
            say: "Cách một, xếp dòng và khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận ba dòng bốn cột, mỗi dòng là một vector. Khử Gauss: lấy dòng hai và dòng ba trừ đi bội của dòng một, rồi xem dòng nào về không. Đếm các dòng khác không. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Mỗi vector là một <b>dòng</b>:</span></div>$$\begin{pmatrix}1&0&2&1\\1&2&1&0\\3&2&5&2\end{pmatrix}$$`,
            say: "Bước một. Dòng một là e một: một, không, hai, một. Dòng hai là e hai: một, hai, một, không. Dòng ba là e ba: ba, hai, năm, hai. Lần này các vector là dòng, khác với bài tìm tọa độ ở dạng chín." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-D_1$:</span></div>$$D_2:\ (0,2,-1,-1)$$`,
            say: "Bước hai. Dòng hai trừ dòng một: một trừ một bằng không, hai trừ không bằng hai, một trừ hai bằng trừ một, không trừ một bằng trừ một. Dòng hai mới là không, hai, trừ một, trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3-3D_1$:</span></div>$$D_3:\ (0,2,-1,-1)$$`,
            say: "Bước ba. Dòng ba trừ ba lần dòng một: ba trừ ba bằng không, hai trừ không bằng hai, năm trừ sáu bằng trừ một, hai trừ ba bằng trừ một. Dòng ba mới cũng là không, hai, trừ một, trừ một, giống hệt dòng hai. Em nhớ nhìn xem hai dòng có trùng nhau không, vì đó là dấu hiệu hạng thấp." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3-D_2$:</span></div>$$\begin{pmatrix}1&0&2&1\\0&2&-1&-1\\0&0&0&0\end{pmatrix}$$`,
            say: "Bước bốn. Dòng ba trừ dòng hai cho dòng không, vì hai dòng bằng nhau. Ma trận đã ở dạng bậc thang: dòng một có trụ ở cột một, dòng hai có trụ ở cột hai, dòng ba là dòng không." },
          { html: R`<div class="box sum"><span class="lbl">Hạng và số chiều</span>2 dòng khác 0 ⇒ $\operatorname{rank}(e_1,e_2,e_3)=2$ ⇒ $\dim L(e_1,e_2,e_3)=2$.</div><div class="callout">Hạng $2<3$ ⇒ $e_1,e_2,e_3$ <b>phụ thuộc tuyến tính</b>.</div>`,
            say: "Bước năm. Có hai dòng khác không, nên hạng của hệ bằng hai, và số chiều của không gian sinh L bằng hai. Hạng bằng hai nhỏ hơn số vector là ba, nên ba vector e một, e hai, e ba phụ thuộc tuyến tính. Ba vector này không thể là cơ sở của L, vì cơ sở phải độc lập." },
          { html: R`<div class="box sum"><span class="lbl">Cơ sở (từ dòng khử)</span>$\{(1,0,2,1),\ (0,2,-1,-1)\}$ — hai dòng khác 0, ĐLTT (bậc thang) và sinh ra $L$ (biến đổi sơ cấp không đổi $L$).</div>`,
            say: "Bước sáu, cơ sở. Hai dòng khác không là một, không, hai, một và không, hai, trừ một, trừ một. Chúng độc lập tuyến tính vì có dạng bậc thang, và chúng sinh ra đúng L, vì ta chỉ dùng các phép biến đổi sơ cấp, không làm đổi không gian sinh. Vậy đây là một cơ sở. Chú ý: dòng thứ hai không phải vector gốc của đề, nó là e hai trừ e một." },
          { html: R`<div class="step"><b class="n">7</b><span>Thử lại: đọc hệ thức từ các phép biến đổi:</span></div>$$e_3-3e_1-(e_2-e_1)=O\ \Rightarrow\ e_3=2e_1+e_2$$$$2(1,0,2,1)+(1,2,1,0)=(3,2,5,2)\ ✔$$`,
            say: "Bước bảy, thử lại và rút ra một hệ thức. Dòng ba cuối cùng bằng e ba trừ ba e một, trừ đi e hai trừ e một, và bằng không. Suy ra e ba bằng hai e một cộng e hai. Thử: hai nhân một, không, hai, một cộng một, hai, một, không bằng ba, hai, năm, hai. Đúng bằng e ba. Hệ thức này sẽ cho ta cơ sở gốc ở cách hai." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Xếp cột, cơ sở gồm vector gốc", title: "Rút gọn rồi đọc cột trụ và hệ thức (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Xếp $e_1,e_2,e_3$ thành <b>cột</b> (ma trận $4\times3$), đưa về dạng bậc thang <b>rút gọn</b>. Cột trụ cho cơ sở; cột còn lại cho hệ thức.</div>`,
            say: "Cách hai, xếp cột và rút gọn. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận bốn dòng ba cột, mỗi cột là một vector. Dùng các phép biến đổi trên dòng đưa về dạng bậc thang rút gọn, tức là trụ bằng một và các số trên dưới trụ đều bằng không. Sau đó xem cột nào có trụ và cột còn lại đọc ra gì. Làm xong em bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Mỗi vector là một <b>cột</b>:</span></div>$$A=\begin{pmatrix}1&1&3\\0&2&2\\2&1&5\\1&0&2\end{pmatrix}$$`,
            say: "Bước một. Cột một là e một: một, không, hai, một. Cột hai là e hai: một, hai, một, không. Cột ba là e ba: ba, hai, năm, hai. Ma trận có bốn dòng, ba cột. Lần này các vector là cột." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3-2D_1$, $D_4-D_1$:</span></div>$$\begin{pmatrix}1&1&3\\0&2&2\\0&-1&-1\\0&-1&-1\end{pmatrix}$$`,
            say: "Bước hai, khử cột một dưới trụ. Dòng ba trừ hai lần dòng một: không, một trừ hai bằng trừ một, năm trừ sáu bằng trừ một. Dòng bốn trừ dòng một: không, không trừ một bằng trừ một, hai trừ ba bằng trừ một. Hai dòng cuối giống hệt nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_2\div2$:</span></div>$$\begin{pmatrix}1&1&3\\0&1&1\\0&-1&-1\\0&-1&-1\end{pmatrix}$$`,
            say: "Bước ba. Chia dòng hai cho hai để trụ thứ hai bằng một: hai chia hai bằng một, hai chia hai bằng một, nên dòng hai là không, một, một. Phép nhân một dòng với số khác không là phép biến đổi sơ cấp, được phép." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3+D_2$, $D_4+D_2$:</span></div>$$\begin{pmatrix}1&1&3\\0&1&1\\0&0&0\\0&0&0\end{pmatrix}$$`,
            say: "Bước bốn. Dòng ba cộng dòng hai: không, trừ một cộng một bằng không, trừ một cộng một bằng không. Dòng bốn cộng dòng hai cũng ra dòng không. Hai dòng cuối đã bằng không hoàn toàn." },
          { html: R`<div class="step"><b class="n">5</b><span>$D_1-D_2$ ⇒ dạng bậc thang rút gọn:</span></div>$$\begin{pmatrix}1&0&2\\0&1&1\\0&0&0\\0&0&0\end{pmatrix}$$`,
            say: "Bước năm, rút gọn. Dòng một trừ dòng hai: một, không, ba trừ một bằng hai. Ta có dạng bậc thang rút gọn: hai trụ ở cột một và cột hai, cột ba là hai, một, không, không. Hai trụ nên hạng bằng hai." },
          { html: R`<div class="box sum"><span class="lbl">Cơ sở gồm vector GỐC</span>Cột trụ: cột 1, cột 2 ⇒ cơ sở của $L$ là $\{e_1,e_2\}$ (hai vector của đề), $\operatorname{rank}=\dim L=2$.</div>`,
            say: "Bước sáu, đọc cơ sở. Cột một và cột hai có trụ. Các hệ thức giữa các cột được giữ nguyên qua phép biến đổi dòng, nên e một và e hai độc lập tuyến tính, và e ba là tổ hợp của chúng. Vậy cơ sở của L là e một, e hai, chính hai vector của đề. Hạng bằng hai, số chiều bằng hai." },
          { html: R`<div class="box sum"><span class="lbl">Đọc luôn hệ thức</span>Cột 3 $=(2,1,0,0)$ ⇒ $e_3=2e_1+1\cdot e_2$.$$2(1,0,2,1)+(1,2,1,0)=(3,2,5,2)\ ✔$$</div>`,
            say: "Bước bảy, đọc hệ thức. Cột ba của dạng rút gọn là hai, một, không, không. Đọc ngay: e ba bằng hai nhân e một cộng một nhân e hai. Em thấy cách này cho ngay cả cơ sở gồm vector gốc lẫn hệ thức giữa các vector, mà cách một chỉ cho sau khi suy ngược. Thử lại: hai e một cộng e hai bằng ba, hai, năm, hai, đúng bằng e ba." },
          { html: R`<div class="box warn"><span class="lbl">Đừng lẫn!</span>Các cột <b>đã khử</b> $(1,0,0,0)$, $(0,1,0,0)$ <b>không thuộc</b> $L$. Cơ sở là các cột <b>gốc</b> $e_1,e_2$ ở vị trí trụ — không phải cột đã khử.</div>`,
            say: "Một cảnh báo quan trọng. Các cột trụ của dạng rút gọn là một, không, không, không và không, một, không, không. Hai vector này không thuộc không gian L. Thật vậy, mọi vector của L có dạng a e một cộng b e hai, tức là a cộng b, hai b, hai a cộng b, a. Với một, không, không, không thì tọa độ hai cho b bằng không, tọa độ bốn cho a bằng không, mâu thuẫn với tọa độ một. Nên cơ sở phải lấy các vector gốc e một, e hai, đứng ở vị trí cột trụ, tuyệt đối không lấy các cột đã khử." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức con", title: "Liên chương V §4.3: bốn định thức cấp 3 (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 3</span>Ma trận $3\times4$ (dòng là $e_i$). Hạng $\le3$: tính các định thức con cấp 3, nếu đều bằng 0 thì thử cấp 2.</div>`,
            say: "Cách ba, định thức con. Em hãy dừng video và thử làm theo cách này trước. Ma trận ba dòng bốn cột có hạng nhiều nhất là ba. Hãy tính các định thức con cấp ba, mỗi định thức bỏ đi một cột. Nếu cả bốn đều bằng không thì hạng nhỏ hơn ba, và ta tìm một định thức con cấp hai khác không. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Bỏ cột 4 (giữ cột 1, 2, 3):</span></div>$$\begin{vmatrix}1&0&2\\1&2&1\\3&2&5\end{vmatrix}=1(10-2)-0+2(2-6)=8-8=0$$`,
            say: "Bước một. Giữ cột một, hai, ba, khai triển theo dòng một. Số một nhân với hai nhân năm trừ một nhân hai, tức mười trừ hai bằng tám. Số không nhân bất cứ gì cũng bằng không. Số hai nhân với hai trừ sáu, bằng hai nhân trừ bốn, bằng trừ tám. Tám trừ tám bằng không. Định thức bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Bỏ cột 3 (giữ cột 1, 2, 4):</span></div>$$\begin{vmatrix}1&0&1\\1&2&0\\3&2&2\end{vmatrix}=1(4-0)-0+1(2-6)=4-4=0$$`,
            say: "Bước hai. Giữ cột một, hai, bốn. Khai triển theo dòng một. Số một nhân với hai nhân hai trừ không nhân hai, bằng bốn. Số không bỏ qua. Số một nhân với một nhân hai trừ hai nhân ba, bằng hai trừ sáu, bằng trừ bốn. Bốn trừ bốn bằng không. Lại bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Bỏ cột 2 (giữ cột 1, 3, 4):</span></div>$$\begin{vmatrix}1&2&1\\1&1&0\\3&5&2\end{vmatrix}=1(2-0)-2(2-0)+1(5-3)=0$$`,
            say: "Bước ba. Giữ cột một, ba, bốn. Số một nhân với một nhân hai trừ không nhân năm, bằng hai. Trừ hai nhân với một nhân hai trừ không nhân ba, bằng trừ bốn. Số một nhân với một nhân năm trừ một nhân ba, bằng hai. Hai trừ bốn cộng hai bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>Bỏ cột 1 (giữ cột 2, 3, 4):</span></div>$$\begin{vmatrix}0&2&1\\2&1&0\\2&5&2\end{vmatrix}=0-2(4-0)+1(10-2)=0$$`,
            say: "Bước bốn. Giữ cột hai, ba, bốn. Số không bỏ qua. Trừ hai nhân với hai nhân hai trừ không nhân hai, bằng trừ tám. Số một nhân với hai nhân năm trừ một nhân hai, bằng tám. Trừ tám cộng tám bằng không. Cả bốn định thức con cấp ba đều bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Cấp 2 (dòng $e_1,e_2$; cột 1, 2):</span></div>$$\begin{vmatrix}1&0\\1&2\end{vmatrix}=2\neq0$$<div class="box sum"><span class="lbl">Kết luận</span>Mọi định thức cấp 3 $=0$, có định thức cấp 2 $\neq0$ ⇒ $\operatorname{rank}=2$ ⇒ $\dim L=2$.</div>`,
            say: "Bước năm. Lấy hai dòng đầu, hai cột đầu: một nhân hai trừ không nhân một bằng hai, khác không. Vậy mọi định thức con cấp ba bằng không, còn có một định thức con cấp hai khác không, nên hạng bằng hai và số chiều của L bằng hai. Cách này chỉ cho hạng và số chiều, chứ chưa cho cơ sở." },
          { html: R`<div class="step"><b class="n">6</b><span>Cơ sở: $e_1,e_2\in L$, không tỉ lệ, $\dim L=2$:</span></div><div class="box sum"><span class="lbl">Cơ sở</span>$\{e_1,e_2\}$ (hai vector ĐLTT trong không gian 2 chiều ⇒ cơ sở, Mệnh đề 2.4 iii). Cách này tốn <b>6 phút</b> — bốn định thức.</div>`,
            say: "Bước sáu. Muốn cơ sở thì thêm một lập luận: định thức cấp hai khác không cho thấy hai dòng e một, e hai độc lập tuyến tính. Hai vector độc lập thuộc không gian L có số chiều bằng hai nên chúng là cơ sở, theo mệnh đề hai chấm bốn phần ba. Vậy cơ sở là e một, e hai. Nhưng em thấy tốn mất sáu phút vì phải tính bốn định thức, rất chậm so với cách một." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Nhìn quan hệ", title: R`Thử $e_3=a\,e_1+b\,e_2$ bằng mắt (≈ 1 phút)`, scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 4</span>Nhìn các tọa độ: tìm $a,b$ với $e_3=a\,e_1+b\,e_2$. Gợi ý: tọa độ 2 của $e_1$ bằng 0.</div>`,
            say: "Cách bốn, nhìn quan hệ. Em hãy dừng video và thử làm theo cách này trước. Thử viết e ba bằng a nhân e một cộng b nhân e hai. Gợi ý: tọa độ thứ hai của e một bằng không, nên ở tọa độ đó chỉ còn hệ số của e hai. Rồi đối chiếu thêm hai tọa độ còn lại để thử. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Tọa độ 2 ($e_1$ có $0$):</span></div>$$2=a\cdot0+b\cdot2\ \Rightarrow\ b=1$$`,
            say: "Bước một. Xét tọa độ thứ hai. E một có tọa độ hai bằng không, e hai có tọa độ hai bằng hai, e ba có tọa độ hai bằng hai. Vậy hai bằng a nhân không cộng b nhân hai, suy ra b bằng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Tọa độ 1:</span></div>$$3=a\cdot1+b\cdot1=a+1\ \Rightarrow\ a=2$$`,
            say: "Bước hai. Xét tọa độ thứ nhất. E một và e hai đều có tọa độ một bằng một, e ba có tọa độ một bằng ba. Vậy ba bằng a cộng b, mà b bằng một nên a bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Thử hai tọa độ còn lại:</span></div>$$\text{tọa độ 3: }2\cdot2+1=5\ ✔,\qquad\text{tọa độ 4: }2\cdot1+0=2\ ✔$$`,
            say: "Bước ba, thử hai tọa độ chưa dùng. Tọa độ ba: hai nhân hai cộng một bằng năm, đúng bằng tọa độ ba của e ba. Tọa độ bốn: hai nhân một cộng không bằng hai, đúng bằng tọa độ bốn của e ba. Vậy e ba bằng hai e một cộng e hai là đúng ở cả bốn tọa độ." },
          { html: R`<div class="step"><b class="n">4</b><span>$e_3\in L(e_1,e_2)$ ⇒ $L(e_1,e_2,e_3)=L(e_1,e_2)$.</span></div><div class="step"><b class="n">5</b><span>$e_1,e_2$ <b>không tỉ lệ</b> (tọa độ 2: $0$ và $2$; tọa độ 1: $1$ và $1$) ⇒ ĐLTT.</span></div><div class="box sum"><span class="lbl">Kết luận</span>$\operatorname{rank}=2$, cơ sở $\{e_1,e_2\}$, $\dim L=2$.</div>`,
            say: "Bước bốn và năm, kết luận. Vì e ba thuộc không gian sinh bởi e một và e hai nên có thể bỏ e ba đi mà không đổi không gian sinh. Hai vector e một và e hai không tỉ lệ, vì tọa độ hai là không và hai, trong khi tọa độ một đều bằng một, nên độc lập tuyến tính. Vậy cơ sở là e một, e hai, hạng bằng hai, số chiều bằng hai. Toàn bộ chỉ khoảng một phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh bốn cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Cho gì</th></tr><tr><td>1 Xếp dòng</td><td>III §2.6<br>II §2.9</td><td>≈ 3 phút</td><td>hạng, $\dim$, cơ sở (dòng khử)</td></tr><tr><td>2 Xếp cột</td><td>III §2.6<br>II §2.8–2.9</td><td>≈ 4 phút</td><td>cơ sở <b>gốc</b> + hệ thức</td></tr><tr><td>3 Định thức con</td><td>V §4.3</td><td>≈ 6 phút</td><td>chỉ hạng</td></tr><tr><td>4 Nhìn quan hệ</td><td>III §2.2</td><td>≈ 1 phút</td><td>nhanh, cần mắt</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh bốn cách. Cách một, xếp dòng khử Gauss, khoảng ba phút, cho hạng, số chiều và cơ sở lấy từ các dòng đã khử. Cách hai, xếp cột, khoảng bốn phút, cho cơ sở gồm các vector gốc và hệ thức giữa các vector. Cách ba, định thức con, khoảng sáu phút, chỉ cho hạng. Cách bốn, nhìn quan hệ, chỉ khoảng một phút nhưng cần có mắt nhìn. Cả bốn cùng cho hạng hai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span>• Chỉ hỏi hạng / $\dim$ ⇒ <b>Cách 1</b>.<br>• Cơ sở phải gồm <b>vector của đề</b>, hoặc cần hệ thức ⇒ <b>Cách 2</b>.<br>• Nhiều số 0 ⇒ thử <b>Cách 4</b> trước (1 phút), rồi ghi bài bằng Cách 1 cho chắc.</div>`,
            say: "Cách tối ưu khi thi. Nếu đề chỉ hỏi hạng hoặc số chiều thì dùng cách một, ổn định và không dễ sai. Nếu đề đòi cơ sở gồm chính các vector của đề, hoặc đòi hệ thức giữa các vector, thì dùng cách hai. Nếu vector có nhiều tọa độ bằng không, như ở ví dụ này, em nhìn thử cách bốn trước, mất một phút, rồi trình bày bằng cách một cho chắc chắn." },
          { html: R`<div class="callout"><b>Quy tắc chung:</b> hệ 2 vector ⇒ chỉ xét tỉ lệ. $\ge3$ vector ⇒ Gauss. Định thức con chỉ dùng khi ma trận có <b>tham số</b> hoặc cần chứng minh hạng <b>lớn nhất có thể</b> (một định thức khác 0 là đủ). Đề đòi cơ sở của không gian sinh mà không nói rõ ⇒ ghi rõ cơ sở lấy từ dòng khử hay từ vector gốc.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Hệ hai vector thì chỉ cần xét tỉ lệ. Từ ba vector trở lên thì khử Gauss. Định thức con chỉ nên dùng khi ma trận có tham số, hoặc khi cần chứng minh hạng lớn nhất có thể, vì một định thức khác không là đủ. Còn chứng minh hạng nhỏ thì phải tính cả loạt, rất tốn. Và khi nộp bài, em nhớ ghi rõ cơ sở lấy từ các dòng đã khử hay từ các vector gốc." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 20 giây và bẫy dòng — cột", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 1: giới hạn của hạng</span>$\operatorname{rank}\le\min(\text{số vector},\ \text{số tọa độ})$. Ví dụ: 3 vector ⇒ hạng $\le3$; ma trận $3\times4$ ⇒ hạng $\le3$.</div><div class="box sum"><span class="lbl">⚡ Mẹo 2: hai dòng trùng nhau</span>Sau $D_2-D_1$, $D_3-3D_1$ thấy hai dòng giống hệt ⇒ hạng $\le2$ ngay.</div>`,
            say: "Mẹo một, giới hạn của hạng. Hạng không vượt quá số vector và cũng không vượt quá số tọa độ. Ba vector thì hạng nhiều nhất là ba. Mẹo hai, sau khi khử cột đầu, nếu thấy hai dòng giống hệt nhau thì biết ngay hạng nhỏ hơn số vector, và dòng đó sẽ về không ở bước kế tiếp. Nhìn ra sớm giúp em khỏi tính thừa." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử hệ thức 10 giây</span>$e_3=2e_1+e_2$: tổng tọa độ $e_1\to4$, $e_2\to4$, $e_3\to12=2\cdot4+4$ ✔. Rồi thử cả 4 tọa độ riêng: $(3,2,5,2)$ ✔.</div>`,
            say: "Mẹo thử lại mười giây: cộng các tọa độ của từng vector. E một có tổng bốn, e hai có tổng bốn, e ba có tổng mười hai. Hai nhân bốn cộng bốn bằng mười hai, khớp với hệ thức. Tổng khớp chưa đủ chắc, nên em thử thêm từng tọa độ riêng: ba, hai, năm, hai, đều đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy dòng — cột (quan trọng)</span>• Xếp <b>dòng</b> ⇒ cơ sở = các <b>dòng khử khác 0</b> (không phải vector gốc).<br>• Xếp <b>cột</b> ⇒ cơ sở = các <b>vector gốc</b> ở cột trụ — <b>không</b> phải các cột đã khử.<br>• Hạng thì dòng hay cột đều ra cùng một số.</div>`,
            say: "Bây giờ là bẫy quan trọng nhất của dạng này, bẫy dòng và cột. Nếu xếp dòng và khử, thì cơ sở là các dòng khác không sau khi khử, và chúng thường không phải là vector gốc của đề. Nếu xếp cột và rút gọn, thì cơ sở là các vector gốc nằm ở vị trí các cột trụ, chứ không phải các cột đã khử, vì các cột đã khử có thể còn không thuộc L. Riêng hạng thì xếp dòng hay xếp cột đều ra cùng một số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khác</span>• Lấy cả $e_1,e_2,e_3$ làm cơ sở của $L(e_1,e_2,e_3)$ — sai, chúng PTTT.<br>• Nhầm hạng với số vector.<br>• Định thức con: một định thức bằng 0 chưa đủ kết luận hạng nhỏ — phải xét <b>mọi</b> định thức cùng cấp.<br>• Xếp cột (như dạng 9) rồi đọc “dòng khác 0” làm cơ sở.</div>`,
            say: "Các bẫy còn lại. Một, lấy cả ba vector e một, e hai, e ba làm cơ sở của L, trong khi chúng phụ thuộc tuyến tính. Hai, nhầm hạng với số vector. Ba, với định thức con, chỉ một định thức bằng không thì chưa đủ để kết luận hạng nhỏ; phải xét tất cả các định thức cùng cấp. Bốn, vì đã quen xếp cột ở dạng chín nên xếp cột rồi đọc các dòng khác không làm cơ sở. Em hãy luôn tự hỏi: mình đang xếp dòng hay cột, và cơ sở lấy từ đâu." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 10", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\operatorname{rank}(e_1,e_2,e_3)=2$; $\dim L(e_1,e_2,e_3)=2$; cơ sở $\{e_1,e_2\}$ (hoặc từ dòng khử: $(1,0,2,1)$, $(0,2,-1,-1)$); hệ thức $e_3=2e_1+e_2$.</div><div class="callout">Bốn cách: xếp dòng · xếp cột · định thức con · nhìn quan hệ — cùng một đáp số.</div>`,
            say: "Tổng kết dạng mười. Hạng của hệ e một, e hai, e ba bằng hai, nên số chiều của L bằng hai. Một cơ sở là e một, e hai; nếu lấy từ các dòng đã khử thì là một, không, hai, một và không, hai, trừ một, trừ một. Hệ thức giữa các vector là e ba bằng hai e một cộng e hai. Bốn cách cùng cho một đáp số." },
          { html: R`<div class="callout">🎯 Đề thi: xếp <b>dòng</b> ⇒ khử ⇒ đếm dòng khác 0 (hạng, $\dim$). Cần cơ sở gốc/hệ thức ⇒ xếp <b>cột</b>, rút gọn, lấy vector gốc ở cột trụ. Nhiều số 0 ⇒ thử nhìn quan hệ trước. Luôn ghi rõ: cơ sở lấy từ đâu.</div>`,
            say: "Chiến lược khi thi. Xếp vector thành dòng, khử Gauss, đếm các dòng khác không để có hạng và số chiều. Nếu đề cần cơ sở gồm vector của đề hoặc cần hệ thức, xếp thành cột, rút gọn, lấy vector gốc ở vị trí cột trụ. Nếu vector có nhiều số không, thử nhìn quan hệ trước. Và luôn ghi rõ cơ sở em chọn lấy từ đâu. Em nên làm lại cả bài mà không xem video." }
        ]}
      ]}
    ]
  };
})();
