/* Video giải bài — Chương 3, e15: Bài 15 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e15"] = {
    id: "g-e15", title: "Bài 15 — chứng minh cơ sở của R3 và tìm tọa độ: Gauss–Jordan, định thức Cramer hay ma trận nghịch đảo", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 15 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh $(e_1,e_2,e_3)$ là một cơ sở của $\mathbb R^3$, tìm tọa độ vector $x$ đối với cơ sở này.<br>a) $e_1=(1,0,0)$, $e_2=(0,1,0)$, $e_3=(0,0,1)$, $x=(1,2,3)$.<br>b) $e_1=(1,1,1)$, $e_2=(1,1,2)$, $e_3=(1,2,3)$, $x=(6,9,14)$.</div>`,
            say: "Chào em. Đây là video giải bài mười lăm, chương ba. Đề yêu cầu hai việc: chứng minh ba vector e một, e hai, e ba là một cơ sở của R ba, rồi tìm tọa độ của vector x đối với cơ sở này. Ý a: ba vector là một không không, không một không, không không một, và x bằng một, hai, ba. Ý b: e một bằng một, một, một; e hai bằng một, một, hai; e ba bằng một, hai, ba; x bằng sáu, chín, mười bốn." },
          { html: R`<div class="chips"><span class="chip c1">a) cơ sở chính tắc — đọc ngay</span><span class="chip c2">b) ba vector “lạ” — phải làm thật</span><span class="chip c3">2 việc: <b>cơ sở?</b> + <b>tọa độ</b></span></div><div class="callout">Thầy dồn thời gian cho <b>ý b</b>. Ý a chỉ cần nhận ra ma trận đơn vị.</div>`,
            say: "Thầy gạch chân. Ý a là cơ sở chính tắc quen thuộc, đọc ngay là xong. Ý b là ba vector lạ, phải làm thật sự. Và mỗi ý có hai việc phải trả lời: một, hệ có phải cơ sở không; hai, tọa độ của x là bao nhiêu. Video này dồn phần lớn thời gian cho ý b, giải bằng ba cách để em so sánh." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 — tọa độ theo cơ sở", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 9: tìm tọa độ theo cơ sở</span><span class="chip c2">Từ khóa: “cơ sở”, “tọa độ”</span><span class="chip c3">$n=3$ vector trong $\mathbb R^3$</span></div>`,
            say: "Nhận diện. Bài thuộc dạng chín của chương ba: tìm tọa độ của vector theo một cơ sở. Từ khóa là hai chữ cơ sở và tọa độ. Đặc điểm: có đúng ba vector trong không gian ba chiều. Điều này quan trọng, vì theo mệnh đề hai chấm bốn phần ba, ba vector độc lập tuyến tính trong không gian ba chiều là tự động một cơ sở, ta chỉ cần kiểm độc lập tuyến tính." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Gauss–Jordan — Ch. III §2.5, Ch. II §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: định thức + Cramer — Ch. V §1.5, §4.2</span></div><div class="chips"><span class="chip c3">Cách 3: ma trận nghịch đảo $P^{-1}x$ — Ch. II §2.4, §3.7</span></div>`,
            say: "Ý b có ba cách. Cách một, theo sơ đồ của giáo trình, mục hai chấm năm: Gauss–Jordan trên ma trận mở rộng. Cách hai, liên chương với chương năm: định thức để kiểm cơ sở và quy tắc Cramer để ra tọa độ. Cách ba, liên chương với chương hai: tính ma trận nghịch đảo P rồi nhân P nghịch đảo với x. Ta sẽ giải trọn cả ba để thấy chênh lệch thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Cơ sở, tọa độ, Gauss–Jordan, Cramer, ma trận nghịch đảo", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.5 — tọa độ theo cơ sở</span>$x=x_1e_1+x_2e_2+x_3e_3$ ⇒ $x_{\mathcal B}=(x_1,x_2,x_3)$ (duy nhất).<br>Sơ đồ: Gauss–Jordan: các $e_i$ xếp <b>cột</b>.$$(e_1\ e_2\ e_3\mid x)\to(I_3\mid x_{\mathcal B})$$</div>`,
            say: "Lý thuyết. Một, chương ba mục hai chấm năm. Nếu x bằng x một e một cộng x hai e hai cộng x ba e ba thì bộ ba x một, x hai, x ba là tọa độ của x theo cơ sở B, và nó duy nhất. Sơ đồ của giáo trình: lập ma trận mở rộng với các vector e xếp thành cột, thêm cột x, rồi Gauss–Jordan để vế trái thành ma trận đơn vị. Cột cuối chính là tọa độ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.5 Nhận xét + Mệnh đề 2.4 iii</span>$(e_1,e_2,e_3)$ là cơ sở của $\mathbb R^3$ $\iff$ $\operatorname{rank}=3$ $\iff$ $A=(e_1\ e_2\ e_3)$ khả nghịch $\iff\det A\neq0$.</div>`,
            say: "Hai, nhận xét ở mục hai chấm năm kèm mệnh đề hai chấm bốn. Ba vector là cơ sở của R ba khi và chỉ khi hạng ma trận bằng ba, khi và chỉ khi ma trận A có các cột là ba vector ấy khả nghịch, khi và chỉ khi định thức khác không. Bốn điều kiện này tương đương nhau, và chúng nối chương ba với chương hai và chương năm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — quy tắc Cramer</span>$\det A\neq0$ ⇒ nghiệm của $Ax=b$ là $x_j=\dfrac{\det A_j}{\det A}$, trong đó $A_j$ là $A$ thay <b>cột $j$</b> bằng $b$.</div>`,
            say: "Ba, chương năm, mục bốn chấm hai, quy tắc Cramer. Nếu định thức A khác không thì hệ A nhân x bằng b có nghiệm duy nhất, và nghiệm thứ j bằng định thức A j chia định thức A. Ở đây A j là ma trận A nhưng cột thứ j được thay bằng cột b. Với bài này, b chính là vector x cần tìm tọa độ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.4, §3.7 — ma trận nghịch đảo</span>$Ax_{\mathcal B}=x\Rightarrow x_{\mathcal B}=A^{-1}x$.<br>Tìm $A^{-1}$ bằng Gauss–Jordan:$$(A\mid I)\to(I\mid A^{-1})$$</div>`,
            say: "Bốn, chương hai, mục hai chấm bốn và ba chấm bảy. Gọi P là ma trận có các cột là e một, e hai, e ba. Điều kiện x bằng tổ hợp tuyến tính chính là P nhân tọa độ bằng x. Nếu P khả nghịch thì tọa độ bằng P nghịch đảo nhân x. Muốn có P nghịch đảo, ta đưa ma trận P ghép với ma trận đơn vị về dạng ma trận đơn vị ghép với P nghịch đảo." }
        ]}
      ]},

      /* ================= Ý a ================= */
      { sec: "Ý a) — đọc ngay", title: "Cơ sở chính tắc (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>$e_1=(1,0,0)$, $e_2=(0,1,0)$, $e_3=(0,0,1)$, $x=(1,2,3)$. Cơ sở không? Tọa độ của $x$?</div>`,
            say: "Ý a. Em hãy dừng video và thử làm theo cách này trước. Thầy gợi ý: xếp ba vector thành cột, nhìn xem ma trận có dạng quen thuộc không. Rồi viết x thành tổ hợp của ba vector. Em làm xong thì bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Xếp $e_1,e_2,e_3$ thành cột:</span></div>$$(e_1\ e_2\ e_3)=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=I_3$$`,
            say: "Bước một. Xếp ba vector thành ba cột, ta được ma trận một không không, không một không, không không một. Đây chính là ma trận đơn vị cấp ba, ma trận có số một trên đường chéo và số không ở mọi chỗ khác." },
          { html: R`<div class="step"><b class="n">2</b><span>$I_3$ có hạng 3 ⇒ $e_1,e_2,e_3$ ĐLTT ⇒ <b>cơ sở</b> (Mệnh đề 2.4 iii)</span></div>`,
            say: "Bước hai. Ma trận đơn vị có ba trụ, hạng bằng ba, nên ba vector độc lập tuyến tính. Ba vector độc lập trong không gian ba chiều là một cơ sở, theo mệnh đề hai chấm bốn phần ba. Thực ra đây là cơ sở chính tắc mà giáo trình đã nêu ở mục hai chấm hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$x=(1,2,3)=1\cdot e_1+2\cdot e_2+3\cdot e_3$</span></div><div class="box sum"><span class="lbl">Kết luận ý a</span>$x_{\mathcal B}=(1,2,3)$ — trùng với chính các số của $x$.</div>`,
            say: "Bước ba. Vector x bằng một, hai, ba, và đúng bằng một nhân e một cộng hai nhân e hai cộng ba nhân e ba. Vậy tọa độ của x là một, hai, ba. Với cơ sở chính tắc, tọa độ trùng với chính các số trong ngoặc của vector. Ý a xong trong chưa đầy một phút." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: Gauss–Jordan", title: "Một lần khử cho cả hai việc (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, cách 1</span>Lập $(e_1\ e_2\ e_3\mid x)$ với các vector là <b>cột</b>, khử về $(I_3\mid x_{\mathcal B})$.</div>`,
            say: "Ý b, cách một, Gauss–Jordan. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng ba hàng bốn cột, với e một, e hai, e ba là ba cột đầu và x là cột cuối. Khử xuống tam giác, rồi khử ngược lên cho vế trái thành ma trận đơn vị. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Lập ma trận mở rộng, các $e_i$ xếp <b>cột</b>:</span></div>$$\left(\begin{array}{rrr|r}1&1&1&6\\1&1&2&9\\1&2&3&14\end{array}\right)$$`,
            say: "Bước một, lập ma trận mở rộng. Cột một là e một: một, một, một. Cột hai là e hai: một, một, hai. Cột ba là e ba: một, hai, ba. Cột cuối là x: sáu, chín, mười bốn. Em chú ý: các vector xếp thành cột, không phải dòng." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-D_1$, $D_3-D_1$ để khử cột 1:</span></div>$$\left(\begin{array}{rrr|r}1&1&1&6\\0&0&1&3\\0&1&2&8\end{array}\right)$$`,
            say: "Bước hai, khử cột một dưới trụ. Dòng hai trừ dòng một: một trừ một bằng không, một trừ một bằng không, hai trừ một bằng một, chín trừ sáu bằng ba. Dòng ba trừ dòng một: không, hai trừ một bằng một, ba trừ một bằng hai, mười bốn trừ sáu bằng tám. Ta được dòng hai là không, không, một, ba; dòng ba là không, một, hai, tám." },
          { html: R`<div class="step"><b class="n">3</b><span>Trụ cột 2 ở dòng 2 bằng 0 ⇒ đổi chỗ $D_2\leftrightarrow D_3$:</span></div>$$\left(\begin{array}{rrr|r}1&1&1&6\\0&1&2&8\\0&0&1&3\end{array}\right)$$`,
            say: "Bước ba. Ở dòng hai, vị trí cột hai bằng không, không dùng làm trụ được. Ta đổi chỗ dòng hai và dòng ba. Đổi chỗ hai dòng là phép biến đổi sơ cấp được phép, nghiệm không đổi. Bây giờ ma trận đã là dạng tam giác trên với ba trụ đều bằng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Ba trụ ⇒ $\operatorname{rank}=3$ ⇒ $e_1,e_2,e_3$ ĐLTT</span></div><div class="box sum"><span class="lbl">Việc 1 xong</span>3 vector ĐLTT trong $\mathbb R^3$ ⇒ <b>cơ sở</b> (Mệnh đề 2.4 iii).</div>`,
            say: "Bước bốn, việc thứ nhất của đề bài xong. Vế trái có ba trụ, nên hạng bằng ba, ba vector độc lập tuyến tính. Ba vector độc lập trong không gian ba chiều là một cơ sở. Ta chứng minh được cơ sở chỉ nhờ một lần khử, chưa cần tính định thức." },
          { html: R`<div class="step"><b class="n">5</b><span>$D_2-2D_3$, rồi $D_1-D_3$:</span></div>$$\left(\begin{array}{rrr|r}1&1&0&3\\0&1&0&2\\0&0&1&3\end{array}\right)$$`,
            say: "Bước năm, khử ngược lên. Dòng hai trừ hai lần dòng ba: không, một, hai trừ hai bằng không, tám trừ sáu bằng hai. Dòng một trừ dòng ba: một, một, một trừ một bằng không, sáu trừ ba bằng ba. Ta có dòng hai là không, một, không, hai và dòng một là một, một, không, ba." },
          { html: R`<div class="step"><b class="n">6</b><span>$D_1-D_2$:</span></div>$$\left(\begin{array}{rrr|r}1&0&0&1\\0&1&0&2\\0&0&1&3\end{array}\right)$$`,
            say: "Bước sáu. Dòng một trừ dòng hai: một, một trừ một bằng không, không, ba trừ hai bằng một. Vế trái đã là ma trận đơn vị, đúng như sơ đồ mục hai chấm năm." },
          { html: R`<div class="step"><b class="n">7</b><span>Đọc cột cuối:</span></div><div class="box sum"><span class="lbl">Việc 2 xong</span>$x_{\mathcal B}=(1,2,3)$</div>`,
            say: "Bước bảy, đọc kết quả. Cột cuối là một, hai, ba. Vậy tọa độ của x theo cơ sở B là một, hai, ba. Thầy nhấn mạnh: cùng một lần khử đã cho cả hai thứ, vừa chứng minh được cơ sở, vừa ra tọa độ." },
          { html: R`<div class="step"><b class="n">8</b><span>Thử lại 20 giây: $1e_1+2e_2+3e_3$</span></div>$$(1,1,1)+(2,2,4)+(3,6,9)=(6,9,14)\ ✔$$`,
            say: "Bước tám, thử lại. Một nhân e một là một, một, một. Hai nhân e hai là hai, hai, bốn. Ba nhân e ba là ba, sáu, chín. Cộng ba vector theo từng tọa độ: một cộng hai cộng ba bằng sáu; một cộng hai cộng sáu bằng chín; một cộng bốn cộng chín bằng mười bốn. Ra đúng x bằng sáu, chín, mười bốn." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: định thức + Cramer", title: "Liên chương V: det rồi ba định thức (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, cách 2</span>Tính $\det(e_1\ e_2\ e_3)$ bằng Sarrus, rồi thay lần lượt từng cột bằng $x$.</div>`,
            say: "Ý b, cách hai, định thức và Cramer. Em hãy dừng video và thử làm theo cách này trước. Thầy gợi ý: tính định thức ma trận có ba cột là e một, e hai, e ba bằng Sarrus. Nếu khác không thì dùng Cramer: thay lần lượt cột một, cột hai, cột ba bằng cột x, tính ba định thức nữa. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận có cột $e_i$, định thức:</span></div>$$\det A=\begin{vmatrix}1&1&1\\1&1&2\\1&2&3\end{vmatrix}$$`,
            say: "Bước một. Ma trận A có ba cột là e một, e hai, e ba, tức ba dòng là một, một, một; một, một, hai; một, hai, ba. Ta tính định thức của nó bằng quy tắc Sarrus, chương năm, ví dụ một chấm năm." },
          { html: R`<div class="step"><b class="n">2</b><span>Sarrus: (3 tích xuôi) − (3 tích ngược)</span></div>$$(3+2+2)-(1+4+3)=7-8=-1$$`,
            say: "Bước hai. Ba tích xuôi: một nhân một nhân ba bằng ba; một nhân hai nhân một bằng hai; một nhân một nhân hai bằng hai. Tổng bằng bảy. Ba tích ngược: một nhân một nhân một bằng một; hai nhân hai nhân một bằng bốn; ba nhân một nhân một bằng ba. Tổng bằng tám. Định thức bằng bảy trừ tám, bằng trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>$\det A=-1\neq0$ ⇒ $A$ khả nghịch ⇒ <b>cơ sở</b></span></div><p>Chương III §2.5 Nhận xét · Mệnh đề 2.4 iii.</p>`,
            say: "Bước ba. Định thức bằng trừ một, khác không, nên ma trận A khả nghịch, ba cột độc lập tuyến tính, và ba vector là một cơ sở của R ba. Việc thứ nhất xong, và ta cũng đã có mẫu số chung cho ba tọa độ: mẫu số bằng trừ một." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay cột 1 bằng $x$:</span></div>$$\begin{vmatrix}6&1&1\\9&1&2\\14&2&3\end{vmatrix}$$$$(18+18+28)-(14+24+27)=64-65=-1$$`,
            say: "Bước bốn, thay cột một bằng x. Ba tích xuôi: sáu nhân một nhân ba bằng mười tám; chín nhân hai nhân một bằng mười tám; mười bốn nhân một nhân hai bằng hai mươi tám. Tổng sáu mươi bốn. Ba tích ngược: một nhân một nhân mười bốn bằng mười bốn; hai nhân hai nhân sáu bằng hai mươi bốn; ba nhân một nhân chín bằng hai mươi bảy. Tổng sáu mươi lăm. Định thức bằng trừ một." },
          { html: R`<div class="step"><b class="n">5</b><span>Thay cột 2 bằng $x$:</span></div>$$\begin{vmatrix}1&6&1\\1&9&2\\1&14&3\end{vmatrix}$$$$(27+14+12)-(9+28+18)=53-55=-2$$`,
            say: "Bước năm, thay cột hai bằng x. Ba tích xuôi: một nhân chín nhân ba bằng hai mươi bảy; một nhân mười bốn nhân một bằng mười bốn; một nhân sáu nhân hai bằng mười hai. Tổng năm mươi ba. Ba tích ngược: một nhân chín nhân một bằng chín; hai nhân mười bốn nhân một bằng hai mươi tám; ba nhân sáu nhân một bằng mười tám. Tổng năm mươi lăm. Định thức bằng trừ hai." },
          { html: R`<div class="step"><b class="n">6</b><span>Thay cột 3 bằng $x$:</span></div>$$\begin{vmatrix}1&1&6\\1&1&9\\1&2&14\end{vmatrix}$$$$(14+12+9)-(6+18+14)=35-38=-3$$`,
            say: "Bước sáu, thay cột ba bằng x. Ba tích xuôi: một nhân một nhân mười bốn bằng mười bốn; một nhân hai nhân sáu bằng mười hai; một nhân một nhân chín bằng chín. Tổng ba mươi lăm. Ba tích ngược: sáu nhân một nhân một bằng sáu; chín nhân hai nhân một bằng mười tám; mười bốn nhân một nhân một bằng mười bốn. Tổng ba mươi tám. Định thức bằng trừ ba." },
          { html: R`<div class="step"><b class="n">7</b><span>Cramer: $x_j=\det A_j/\det A$</span></div>$$x_1=\frac{-1}{-1}=1$$$$x_2=\frac{-2}{-1}=2$$$$x_3=\frac{-3}{-1}=3$$<div class="box sum"><span class="lbl">Kết quả</span>$x_{\mathcal B}=(1,2,3)$ — trùng Cách 1.</div>`,
            say: "Bước bảy, áp dụng quy tắc Cramer. x một bằng trừ một chia trừ một, bằng một. x hai bằng trừ hai chia trừ một, bằng hai. x ba bằng trừ ba chia trừ một, bằng ba. Tọa độ là một, hai, ba, trùng với cách một. Nhưng em thấy: ta phải tính bốn định thức cấp ba, và mỗi cái tám phép nhân, nên chậm hơn rõ rệt." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: ma trận nghịch đảo", title: "Liên chương II: P^{-1} rồi nhân với x (≈ 7 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, cách 3</span>$P=(e_1\ e_2\ e_3)$. Tìm $P^{-1}$ bằng $(P\mid I)\to(I\mid P^{-1})$, rồi tính $P^{-1}x$.</div>`,
            say: "Ý b, cách ba, ma trận nghịch đảo. Em hãy dừng video và thử làm theo cách này trước. Gọi P là ma trận có các cột là e một, e hai, e ba. Tìm P nghịch đảo bằng cách đưa P ghép với ma trận đơn vị về dạng ma trận đơn vị ghép với P nghịch đảo. Rồi nhân P nghịch đảo với cột x. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ghép $(P\mid I)$ — ma trận $3\times6$, viết từng dòng:</span></div>$$\begin{aligned}D_1&:\ (1,1,1\mid1,0,0)\\D_2&:\ (1,1,2\mid0,1,0)\\D_3&:\ (1,2,3\mid0,0,1)\end{aligned}$$`,
            say: "Bước một. Ghép ma trận P với ma trận đơn vị, thành ma trận ba dòng sáu cột. Thầy viết từng dòng cho dễ nhìn. Dòng một: một, một, một, rồi một, không, không. Dòng hai: một, một, hai, rồi không, một, không. Dòng ba: một, hai, ba, rồi không, không, một." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-D_1$, $D_3-D_1$, rồi đổi chỗ $D_2\leftrightarrow D_3$:</span></div>$$\begin{aligned}D_1&:\ (1,1,1\mid1,0,0)\\D_2&:\ (0,1,2\mid-1,0,1)\\D_3&:\ (0,0,1\mid-1,1,0)\end{aligned}$$`,
            say: "Bước hai, khử cột một rồi đổi chỗ. Dòng hai trừ dòng một cho không, không, một, rồi trừ một, một, không. Dòng ba trừ dòng một cho không, một, hai, rồi trừ một, không, một. Đổi chỗ hai dòng này như ở cách một, ta được dạng tam giác. Dòng hai là không, một, hai, rồi trừ một, không, một. Dòng ba là không, không, một, rồi trừ một, một, không." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_2-2D_3$ (khử ngược):</span></div>$$D_2:\ (0,1,0\mid1,-2,1)$$`,
            say: "Bước ba, khử ngược. Dòng hai trừ hai lần dòng ba. Phần bên trái: không, một, hai trừ hai bằng không. Phần bên phải: trừ một trừ hai nhân trừ một, bằng một; không trừ hai nhân một, bằng trừ hai; một trừ hai nhân không, bằng một. Dòng hai mới: không, một, không, rồi một, trừ hai, một." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_1-D_3$, rồi $D_1-D_2$:</span></div>$$\begin{aligned}D_1&:\ (1,0,0\mid1,1,-1)\\D_2&:\ (0,1,0\mid1,-2,1)\\D_3&:\ (0,0,1\mid-1,1,0)\end{aligned}$$`,
            say: "Bước bốn. Dòng một trừ dòng ba cho một, một, không, rồi hai, trừ một, không. Sau đó dòng một trừ dòng hai cho một, không, không, rồi một, một, trừ một. Vế trái đã là ma trận đơn vị. Ba dòng còn lại là các dòng của vế phải." },
          { html: R`<div class="step"><b class="n">5</b><span>Đọc nửa phải:</span></div>$$P^{-1}=\begin{pmatrix}1&1&-1\\1&-2&1\\-1&1&0\end{pmatrix}$$`,
            say: "Bước năm. Nửa bên phải chính là P nghịch đảo: dòng một là một, một, trừ một; dòng hai là một, trừ hai, một; dòng ba là trừ một, một, không. Đến đây ta cũng đã biết P khả nghịch, tức ba vector là cơ sở." },
          { html: R`<div class="step"><b class="n">6</b><span>$x_{\mathcal B}=P^{-1}x$, từng dòng nhân với $(6,9,14)$:</span></div>$$1\cdot6+1\cdot9-1\cdot14=1$$$$1\cdot6-2\cdot9+1\cdot14=2$$$$-1\cdot6+1\cdot9+0\cdot14=3$$`,
            say: "Bước sáu, nhân P nghịch đảo với cột x. Dòng một: một nhân sáu cộng một nhân chín trừ một nhân mười bốn, bằng sáu cộng chín trừ mười bốn, bằng một. Dòng hai: sáu trừ hai nhân chín cộng mười bốn, bằng sáu trừ mười tám cộng mười bốn, bằng hai. Dòng ba: trừ sáu cộng chín cộng không, bằng ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$x_{\mathcal B}=(1,2,3)$ — trùng hai cách trước.</div><div class="callout">Tính $P^{-1}$ là phần việc <b>thừa</b> nếu đề chỉ có <b>một</b> vector $x$.</div>`,
            say: "Tọa độ là một, hai, ba, trùng hai cách trước. Nhưng em thấy: ta tính cả ma trận P nghịch đảo, chín phần tử, chỉ để nhân với một cột. Nếu đề chỉ cho một vector x thì phần việc tính P nghịch đảo là thừa. Cách này chỉ lợi khi phải tìm tọa độ của nhiều vector khác nhau theo cùng một cơ sở." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th></tr><tr><td>1 Gauss–Jordan</td><td>III §2.5 · II §3.5</td><td>≈ 4 phút</td></tr><tr><td>2 det + Cramer</td><td>V §1.5, §4.2</td><td>≈ 6 phút</td></tr><tr><td>3 $P^{-1}x$</td><td>II §2.4, §3.7</td><td>≈ 7 phút</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh thời gian cho ý b. Cách một, Gauss–Jordan, khoảng bốn phút. Cách hai, định thức và Cramer, khoảng sáu phút vì phải tính bốn định thức cấp ba. Cách ba, ma trận nghịch đảo, khoảng bảy phút vì phải tính cả P nghịch đảo. Kết quả của cả ba cách đều là một, hai, ba." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 1</b>: một lần khử cho cả hai việc — chứng minh cơ sở <b>và</b> ra tọa độ, không cần $P^{-1}$, không cần định thức.</div>`,
            say: "Cách tối ưu khi thi cho bài này: cách một. Lý do thứ nhất, một lần khử làm được cả hai việc đề yêu cầu, vừa chứng minh cơ sở vừa ra tọa độ. Lý do thứ hai, phép biến đổi toàn là cộng trừ số nguyên nhỏ, ít sai. Ý a thì chỉ cần nhận ra ma trận đơn vị, mất một phút." },
          { html: R`<div class="callout">Quy tắc chung: <b>một vector</b> ⇒ Gauss–Jordan. <b>Nhiều vector, cùng cơ sở</b> ⇒ $P^{-1}$ (tính một lần, nhân nhiều lần). <b>Chỉ cần một tọa độ</b>, $n\le3$ ⇒ Cramer. <b>$n\ge4$</b> ⇒ không dùng Cramer.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Chỉ có một vector cần tìm tọa độ: Gauss–Jordan. Có nhiều vector theo cùng một cơ sở: tính P nghịch đảo một lần rồi nhân nhiều lần. Chỉ cần đúng một tọa độ và số chiều nhỏ, hai hoặc ba: Cramer, vì chỉ phải tính hai định thức. Còn từ bốn chiều trở lên thì không dùng Cramer, bài sau em sẽ thấy rõ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 20 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>• Ý a: ma trận $(e_1\ e_2\ e_3)=I$ ⇒ tọa độ chính là $x$.<br>• Ý b: cả ba $e_i$ có <b>tọa độ đầu bằng 1</b> ⇒ $x_1+x_2+x_3=6$ (tọa độ đầu của $x$) — kiểm ngay: $1+2+3=6$ ✔.</div>`,
            say: "Mẹo nhìn nhanh. Ý a: nếu ba vector xếp cột ra ma trận đơn vị thì tọa độ chính là các số của x, đọc ngay. Ý b: để ý ba vector e đều có tọa độ đầu bằng một. Vậy tọa độ đầu của x, bằng sáu, phải bằng tổng ba hệ số. Kết quả một, hai, ba có tổng bằng sáu. Đúng ngay, chưa cần tính gì thêm." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Tổ hợp ngược: $1e_1+2e_2+3e_3=(6,9,14)$ ✔ — thay vào <b>cả ba</b> tọa độ, không chỉ một.</div>`,
            say: "Mẹo thử lại hai mươi giây, luôn bắt buộc. Ta thay tọa độ vừa tìm được vào tổ hợp tuyến tính một nhân e một cộng hai nhân e hai cộng ba nhân e ba, rồi so với x. Phải kiểm cả ba tọa độ, không chỉ một, vì sai một chữ số ở dòng ba vẫn có thể khớp hai dòng đầu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Xếp $e_i$ thành <b>dòng</b>: bài này $P$ đối xứng nên không lộ — nhưng bài sau sẽ sai!<br>• Gặp trụ bằng 0: <b>đổi chỗ dòng</b>, đừng bỏ cuộc.<br>• Sarrus: tổng ngược phải trừ cả cụm.<br>• Chưa chứng minh cơ sở đã nói “tọa độ”.</div>`,
            say: "Các bẫy hay gặp. Một: xếp các vector thành dòng thay vì cột. Riêng bài này, ma trận P đối xứng nên xếp dòng hay cột đều ra cùng kết quả, em sẽ không phát hiện lỗi. Nhưng bài sau thì sai ngay, nên cứ tập thói quen xếp cột. Hai: gặp trụ bằng không thì đổi chỗ dòng. Ba: Sarrus phải trừ cả cụm tổng ngược. Bốn: phải chứng minh hệ là cơ sở rồi mới nói đến tọa độ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 15", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $(e_1,e_2,e_3)=$ cơ sở chính tắc; $x_{\mathcal B}=(1,2,3)$.<br>b) $\det=-1\neq0$ ⇒ cơ sở; $x_{\mathcal B}=(1,2,3)$.</div>`,
            say: "Tóm tắt bài mười lăm. Ý a: ba vector là cơ sở chính tắc, tọa độ của x là một, hai, ba. Ý b: ba vector là cơ sở, hạng ba hay định thức bằng trừ một khác không, và tọa độ của x cũng là một, hai, ba. Ý b có ba cách cùng ra một kết quả: Gauss–Jordan, Cramer, và ma trận nghịch đảo." },
          { html: R`<div class="callout">🎯 Đề thi: lập $(e_1\ e_2\ e_3\mid x)$ với $e_i$ xếp <b>cột</b> ⇒ Gauss–Jordan ⇒ $(I\mid x_{\mathcal B})$ ⇒ <b>thử lại</b> bằng tổ hợp tuyến tính.</div>`,
            say: "Chiến lược thi: lập ma trận mở rộng với các vector xếp thành cột, Gauss–Jordan đưa về ma trận đơn vị ghép với cột tọa độ, rồi thử lại bằng tổ hợp tuyến tính. Em nên làm lại ý b mà không xem video, rồi thử đổi thứ tự cơ sở thành e ba, e một, e hai và xem tọa độ thay đổi thế nào. Hẹn em ở video của bài mười sáu, cùng dạng nhưng trong không gian bốn chiều." }
        ]}
      ]}
    ]
  };
})();
