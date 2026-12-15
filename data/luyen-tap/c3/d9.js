/* Video giải bài — Chương 3, d9: Dạng 9 — ví dụ mẫu (tọa độ theo cơ sở) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d9"] = {
    id: "g-d9", title: "Dạng 9 — Tìm tọa độ của vector theo một cơ sở: bốn cách và cách nhanh nhất", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 9 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $e_1=(1,1,1)$, $e_2=(1,1,2)$, $e_3=(1,2,3)$ và $x=(6,9,14)$. Chứng minh $\mathcal B=(e_1,e_2,e_3)$ là cơ sở của $\mathbb R^3$ rồi tìm tọa độ $x_{\mathcal B}$.</div>`,
            say: "Chào em. Đây là video của dạng chín, chương ba: tìm tọa độ của một vector theo một cơ sở. Ví dụ mẫu: e một bằng một, một, một; e hai bằng một, một, hai; e ba bằng một, hai, ba; vector x bằng sáu, chín, mười bốn. Hãy chứng minh ba vector này là cơ sở của R ba rồi tìm tọa độ của x theo cơ sở ấy. Ví dụ này trùng với ý b của bài mười lăm." },
          { html: R`<div class="chips"><span class="chip c1">Dạng 9 — cả một DẠNG, không chỉ một bài</span><span class="chip c2">4 cách giải</span><span class="chip c3">có cách chỉ cần 2 phút</span></div><div class="callout">Video bài 15 đã giải ví dụ này bằng Gauss–Jordan, Cramer và ma trận nghịch đảo. Ở đây thầy dạy <b>cả dạng</b> và nhấn mạnh cách mới: <b>trừ các phương trình liền kề</b>.</div>`,
            say: "Thầy nói rõ mục tiêu. Video bài mười lăm đã giải ví dụ này theo ba cách. Video này khác: thầy dạy cả dạng bài, tức là em nhận ra dạng này khi nào, các bước chung là gì, và có bốn cách giải để em chọn. Có một cách mới, trừ các phương trình liền kề, chỉ mất khoảng hai phút. Em xem hết để biết nên chọn cách nào khi đi thi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra Dạng 9", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Từ khóa: “tọa độ của $x$ theo cơ sở”</span><span class="chip c2">Cho sẵn một hệ $e_1,\dots,e_n$</span><span class="chip c3">Cho sẵn một vector $x$</span></div><div class="callout">Câu hỏi luôn là: tìm các số $x_1,\dots,x_n$ để $x=x_1e_1+\cdots+x_ne_n$.</div>`,
            say: "Nhận diện. Dạng chín có ba dấu hiệu. Một, đề hỏi tọa độ của vector x theo một cơ sở. Hai, đề cho sẵn một hệ vector e một đến e n. Ba, đề cho sẵn vector x. Thực chất câu hỏi luôn là tìm các số x một, x hai, đến x n sao cho x bằng x một nhân e một cộng đến x n nhân e n. Đó là một hệ phương trình tuyến tính." },
          { html: R`<div class="step"><b class="n">1</b><span>Kiểm $\mathcal B$ là cơ sở (Mệnh đề 2.4 iii).</span></div><div class="step"><b class="n">2</b><span>Lập $(e_1\cdots e_n\mid x)$, Gauss–Jordan về $(I_n\mid x_{\mathcal B})$.</span></div><div class="step"><b class="n">3</b><span>Thử lại: $x=x_1e_1+\cdots+x_ne_n$.</span></div>`,
            say: "Ba bước chung của dạng này, theo giáo trình. Bước một, kiểm tra hệ đã cho là cơ sở, dựa vào mệnh đề hai chấm bốn phần ba. Bước hai, lập ma trận mở rộng với các vector e xếp thành cột, thêm cột x, rồi khử Gauss–Jordan đến khi vế trái thành ma trận đơn vị; cột cuối là tọa độ. Bước ba, thử lại bằng cách nhân tọa độ với các vector rồi cộng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Gauss–Jordan — Ch. III §2.5 · Ch. II §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: trừ phương trình liền kề — Ch. II §3.3</span></div><div class="chips"><span class="chip c3">Cách 3: định thức + Cramer — Ch. V §1.5, §4.2</span></div><div class="chips"><span class="chip c4">Cách 4: $x_{\mathcal B}=P^{-1}x$ — Ch. II §3.7</span></div>`,
            say: "Có bốn cách. Cách một, Gauss–Jordan trên ma trận mở rộng, đúng sơ đồ giáo trình, chương ba mục hai chấm năm và chương hai mục ba chấm năm. Cách hai, trừ các phương trình liền kề, dùng phép biến đổi tương đương của hệ, chương hai mục ba chấm ba. Cách ba, định thức và công thức Cramer, chương năm. Cách bốn, tính ma trận nghịch đảo P rồi nhân với x, chương hai mục ba chấm bảy." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Tọa độ, cơ sở, Gauss–Jordan, Cramer, ma trận nghịch đảo", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.5 — tọa độ</span>$\mathcal B=(e_1,\dots,e_n)$ cơ sở có thứ tự. Mọi $x$ có <b>duy nhất</b> $(x_1,\dots,x_n)$ với $x=x_1e_1+\cdots+x_ne_n$; đó là $x_{\mathcal B}$.</div><div class="callout">Tồn tại vì $\mathcal B$ là hệ sinh; duy nhất vì $\mathcal B$ ĐLTT. Đổi thứ tự $e_i$ thì đổi thứ tự tọa độ.</div>`,
            say: "Lý thuyết. Một, định nghĩa tọa độ, chương ba mục hai chấm năm. Cho cơ sở có thứ tự e một đến e n. Mọi vector x đều viết được duy nhất thành x một e một cộng đến x n e n, và bộ các số ấy gọi là tọa độ của x theo cơ sở. Tồn tại vì cơ sở là hệ sinh, duy nhất vì cơ sở độc lập tuyến tính. Chú ý: đổi thứ tự các vector thì tọa độ cũng đổi thứ tự." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.5 Nhận xét + Mệnh đề 2.4 iii</span>$n$ vector trong $\mathbb R^n$ là cơ sở $\iff$ ĐLTT $\iff\operatorname{rank}=n\iff\det\neq0$ $\iff$ hệ $x_1e_1+\cdots=b$ có nghiệm <b>duy nhất</b> với mọi $b$.</div>`,
            say: "Hai, cách kiểm tra cơ sở. Với đúng n vector trong R n, ta chỉ cần kiểm độc lập tuyến tính, vì số vector đã bằng số chiều. Độc lập tuyến tính tương đương với hạng bằng n, tương đương định thức khác không. Nhận xét ở mục hai chấm năm còn cho một cách nữa: hệ x một e một cộng đến bằng b có nghiệm duy nhất với mọi b. Đặc biệt với b bằng không mà chỉ có nghiệm không là đủ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5 — Gauss–Jordan</span>Các $e_i$ là các <b>cột hệ số</b> của hệ $x_1e_1+x_2e_2+x_3e_3=x$.$$(e_1\ e_2\ e_3\mid x)\to(I_3\mid x_{\mathcal B})$$</div>`,
            say: "Ba, vì sao các vector e xếp thành cột. Đẳng thức x bằng x một e một cộng x hai e hai cộng x ba e ba, viết theo từng tọa độ, là một hệ ba phương trình ba ẩn. Hệ số của ẩn x một chính là các tọa độ của e một, nên e một là cột hệ số thứ nhất. Do đó ma trận mở rộng có ba cột đầu là e một, e hai, e ba và cột cuối là x. Khử Gauss–Jordan thì cột cuối cho ngay nghiệm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.3 — biến đổi tương đương</span>Trừ hai phương trình cho nhau, hoặc cộng bội của phương trình này vào phương trình khác, thì hệ mới có <b>cùng tập nghiệm</b>.</div><div class="callout">Cách 2 chính là Gauss “bằng mắt”: không vẽ ma trận, chỉ trừ các phương trình giống nhau.</div>`,
            say: "Bốn, chương hai mục ba chấm ba. Trừ hai phương trình của một hệ cho nhau, hoặc cộng vào phương trình này một bội của phương trình khác, thì hệ mới có cùng tập nghiệm với hệ cũ. Cách hai của chúng ta dùng đúng phép biến đổi này. Nó giống khử Gauss, chỉ khác là ta không vẽ ma trận mà viết trực tiếp các phương trình, nên rất nhanh khi các phương trình giống nhau nhiều hệ số." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Cramer</span>$\det A\neq0$ ⇒ $Ax=b$ có nghiệm duy nhất $x_j=\dfrac{\det A_j}{\det A}$, với $A_j$ là $A$ thay <b>cột $j$</b> bằng $b$.</div>`,
            say: "Năm, chương năm mục bốn chấm hai, quy tắc Cramer. Nếu định thức A khác không thì hệ A nhân x bằng b có nghiệm duy nhất, và nghiệm thứ j bằng định thức A j chia định thức A, trong đó A j là ma trận A với cột thứ j được thay bằng cột b. Ở bài này A có các cột là e một, e hai, e ba, còn b chính là x." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.7 — ma trận nghịch đảo</span>$P=(e_1\ e_2\ e_3)$, $Px_{\mathcal B}=x$ ⇒ $x_{\mathcal B}=P^{-1}x$. Tìm $P^{-1}$: $(P\mid I)\to(I\mid P^{-1})$.</div><div class="callout">Có $P^{-1}$ một lần thì đổi tọa độ cho <b>mọi</b> vector chỉ bằng một phép nhân.</div>`,
            say: "Sáu, chương hai mục ba chấm bảy. Gọi P là ma trận có các cột là e một, e hai, e ba. Điều kiện x bằng tổ hợp tuyến tính chính là P nhân tọa độ bằng x. Nếu P khả nghịch thì tọa độ bằng P nghịch đảo nhân x. Muốn có P nghịch đảo ta ghép P với ma trận đơn vị rồi khử Gauss–Jordan. Có P nghịch đảo rồi thì đổi tọa độ cho vector nào cũng chỉ là một phép nhân." },
          { html: R`<div class="box def"><span class="lbl">Đa thức, ma trận</span>Đa thức trong $K_n[X]$: đổi sang <b>vector hệ số</b> theo $(1,X,\dots,X^n)$ rồi làm như trong $K^n$. Hai đa thức bằng nhau $\iff$ các hệ số bằng nhau (Ch. 0 §3.1).</div><div class="callout">Cơ sở đa thức kiểu $1,\ 1+X,\ 1+X+X^2$ cho ma trận <b>tam giác</b> ⇒ đồng nhất hệ số từ bậc cao xuống (xem Bài bổ sung 4).</div>`,
            say: "Bảy, khi cơ sở không phải vector số. Với đa thức hay ma trận, ta đổi sang vector hệ số theo cơ sở chính tắc, rồi làm như trong K n. Hai đa thức bằng nhau khi và chỉ khi các hệ số tương ứng bằng nhau. Nếu cơ sở dạng một, một cộng X, một cộng X cộng X bình phương thì ma trận hệ số là tam giác, và ta đồng nhất hệ số từ bậc cao xuống bậc thấp, rất nhanh. Cách này có trong video bài bổ sung bốn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gauss–Jordan", title: "Một lần khử cho cả hai việc (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 1</span>Lập $(e_1\ e_2\ e_3\mid x)$ với các $e_i$ là <b>cột</b>, khử Gauss–Jordan về $(I_3\mid x_{\mathcal B})$.</div>`,
            say: "Cách một, Gauss–Jordan. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng ba hàng, bốn cột, với e một, e hai, e ba là ba cột đầu và x là cột cuối. Khử xuống tam giác, rồi khử ngược lên cho vế trái thành ma trận đơn vị. Đọc cột cuối. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Lập ma trận mở rộng, $e_i$ xếp <b>cột</b>:</span></div>$$\left(\begin{array}{rrr|r}1&1&1&6\\1&1&2&9\\1&2&3&14\end{array}\right)$$`,
            say: "Bước một. Cột một là e một: một, một, một. Cột hai là e hai: một, một, hai. Cột ba là e ba: một, hai, ba. Cột cuối là x: sáu, chín, mười bốn. Em nhớ các vector xếp thành cột, không phải thành dòng." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-D_1$, $D_3-D_1$:</span></div>$$\left(\begin{array}{rrr|r}1&1&1&6\\0&0&1&3\\0&1&2&8\end{array}\right)$$`,
            say: "Bước hai, khử cột một dưới trụ. Dòng hai trừ dòng một: không, không, một, ba. Dòng ba trừ dòng một: không, một, hai, tám. Mười bốn trừ sáu bằng tám, chín trừ sáu bằng ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Ô $(2,2)=0$ ⇒ đổi chỗ $D_2\leftrightarrow D_3$:</span></div>$$\left(\begin{array}{rrr|r}1&1&1&6\\0&1&2&8\\0&0&1&3\end{array}\right)$$<div class="box sum"><span class="lbl">Cơ sở</span>3 trụ ⇒ hạng 3 ⇒ ĐLTT ⇒ <b>cơ sở</b> (Mệnh đề 2.4 iii).</div>`,
            say: "Bước ba. Ô hàng hai cột hai bằng không nên không làm trụ được, ta đổi chỗ dòng hai và dòng ba. Bây giờ ma trận tam giác trên với ba trụ bằng một. Vậy hạng bằng ba, ba vector độc lập tuyến tính, và vì ở trong không gian ba chiều nên chúng là một cơ sở. Việc thứ nhất xong." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_2-2D_3$, $D_1-D_3$:</span></div>$$\left(\begin{array}{rrr|r}1&1&0&3\\0&1&0&2\\0&0&1&3\end{array}\right)$$`,
            say: "Bước bốn, khử ngược lên. Dòng hai trừ hai lần dòng ba: không, một, không, tám trừ sáu bằng hai. Dòng một trừ dòng ba: một, một, không, sáu trừ ba bằng ba." },
          { html: R`<div class="step"><b class="n">5</b><span>$D_1-D_2$, rồi đọc cột cuối:</span></div>$$\left(\begin{array}{rrr|r}1&0&0&1\\0&1&0&2\\0&0&1&3\end{array}\right)$$<div class="box sum"><span class="lbl">Kết quả</span>$x_{\mathcal B}=(1,2,3)$</div>`,
            say: "Bước năm. Dòng một trừ dòng hai: một, không, không, ba trừ hai bằng một. Vế trái là ma trận đơn vị. Đọc cột cuối: tọa độ của x theo cơ sở B là một, hai, ba. Một lần khử cho cả hai việc: vừa chứng minh được cơ sở, vừa tìm được tọa độ." },
          { html: R`<div class="step"><b class="n">6</b><span>Thử lại 20 giây:</span></div>$$1\cdot e_1+2\cdot e_2+3\cdot e_3=(1,1,1)+(2,2,4)+(3,6,9)=(6,9,14)\ ✔$$`,
            say: "Bước sáu, thử lại. Một nhân e một là một, một, một. Hai nhân e hai là hai, hai, bốn. Ba nhân e ba là ba, sáu, chín. Cộng theo từng tọa độ: một cộng hai cộng ba bằng sáu; một cộng hai cộng sáu bằng chín; một cộng bốn cộng chín bằng mười bốn. Đúng bằng x." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Trừ các phương trình liền kề", title: "Khử bằng mắt: nhanh nhất cho ví dụ này (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Viết hệ ba phương trình theo từng tọa độ. Nhìn xem phương trình nào giống nhau nhiều hệ số rồi <b>trừ chúng cho nhau</b>.</div>`,
            say: "Cách hai, trừ các phương trình liền kề. Em hãy dừng video và thử làm theo cách này trước. Thầy gợi ý: viết x bằng x một e một cộng x hai e hai cộng x ba e ba theo từng tọa độ để được ba phương trình. Rồi nhìn hệ số: phương trình nào giống nhau ở nhiều chỗ thì trừ cho nhau, ẩn sẽ biến mất rất nhanh. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Viết hệ theo từng tọa độ:</span></div>$$\begin{cases}x_1+x_2+x_3=6&(1)\\x_1+x_2+2x_3=9&(2)\\x_1+2x_2+3x_3=14&(3)\end{cases}$$`,
            say: "Bước một. Tọa độ thứ nhất của x bằng x một nhân một cộng x hai nhân một cộng x ba nhân một, bằng sáu. Tọa độ thứ hai: x một nhân một cộng x hai nhân một cộng x ba nhân hai bằng chín. Tọa độ thứ ba: x một cộng hai x hai cộng ba x ba bằng mười bốn. Đây chính là các dòng của ma trận mở rộng ở cách một." },
          { html: R`<div class="step"><b class="n">2</b><span>Kiểm cơ sở: cùng hệ nhưng vế phải $=0$:</span></div>$$\begin{cases}x_1+x_2+x_3=0\\x_1+x_2+2x_3=0\\x_1+2x_2+3x_3=0\end{cases}$$`,
            say: "Bước hai, kiểm tra cơ sở. Ba vector độc lập tuyến tính khi và chỉ khi hệ thuần nhất, vế phải bằng không, chỉ có nghiệm tầm thường. Ta viết lại hệ với vế phải bằng không, và sẽ khử bằng đúng các phép trừ mà ta định dùng ở dưới." },
          { html: R`<div class="step"><b class="n">3</b><span>$(2)-(1)$ ⇒ $x_3=0$; $(3)-(2)$ ⇒ $x_2+x_3=0$ ⇒ $x_2=0$; $(1)$ ⇒ $x_1=0$.</span></div><div class="box sum"><span class="lbl">Cơ sở</span>Chỉ có nghiệm $0$ ⇒ ĐLTT ⇒ 3 vector trong $\mathbb R^3$ là <b>cơ sở</b>.</div>`,
            say: "Bước ba. Phương trình hai trừ phương trình một cho x ba bằng không. Phương trình ba trừ phương trình hai cho x hai cộng x ba bằng không, mà x ba bằng không nên x hai bằng không. Thay vào phương trình một cho x một bằng không. Hệ chỉ có nghiệm không, nên ba vector độc lập tuyến tính, và theo mệnh đề hai chấm bốn phần ba chúng là một cơ sở của R ba." },
          { html: R`<div class="step"><b class="n">4</b><span>$(2)-(1)$: hai vế trừ nhau</span></div>$$x_3=9-6=3$$`,
            say: "Bước bốn, quay lại hệ thật. Phương trình hai trừ phương trình một. Vế trái: x một trừ x một bằng không, x hai trừ x hai bằng không, hai x ba trừ x ba bằng x ba. Vế phải: chín trừ sáu bằng ba. Vậy x ba bằng ba, chỉ trong một dòng." },
          { html: R`<div class="step"><b class="n">5</b><span>$(3)-(2)$: hai vế trừ nhau</span></div>$$x_2+x_3=14-9=5$$`,
            say: "Bước năm. Phương trình ba trừ phương trình hai. Vế trái: x một trừ x một bằng không, hai x hai trừ x hai bằng x hai, ba x ba trừ hai x ba bằng x ba. Vế phải: mười bốn trừ chín bằng năm. Ta được x hai cộng x ba bằng năm." },
          { html: R`<div class="step"><b class="n">6</b><span>Thế $x_3=3$, rồi thế vào $(1)$:</span></div>$$x_2=5-3=2,\qquad x_1=6-2-3=1$$<div class="box sum"><span class="lbl">Kết quả</span>$x_{\mathcal B}=(1,2,3)$ — trùng Cách 1, nhưng chỉ ~2 phút.</div>`,
            say: "Bước sáu. Thế x ba bằng ba vào x hai cộng x ba bằng năm, được x hai bằng năm trừ ba bằng hai. Thế cả hai vào phương trình một: x một bằng sáu trừ hai trừ ba, bằng một. Tọa độ là một, hai, ba, trùng với cách một, nhưng không cần vẽ ma trận và không đổi chỗ dòng nào." },
          { html: R`<div class="callout"><b>Mở rộng:</b> với vế phải $b_1,b_2,b_3$ bất kỳ: $x_3=b_2-b_1$, $\ x_2=b_1-2b_2+b_3$, $\ x_1=b_1+b_2-b_3$. Ba công thức này chính là <b>ba dòng của $P^{-1}$</b> (Cách 4).</div>`,
            say: "Một nhận xét đẹp. Nếu làm đúng các phép trừ ấy với vế phải tổng quát b một, b hai, b ba, ta được x ba bằng b hai trừ b một, x hai bằng b một trừ hai b hai cộng b ba, x một bằng b một cộng b hai trừ b ba. Ba công thức này chính là ba dòng của ma trận P nghịch đảo ở cách bốn. Vậy cách hai thực chất là tính P nghịch đảo bằng mắt." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức + Cramer", title: "Liên chương V: bốn định thức cấp 3 (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 3</span>Tính $\det(e_1\ e_2\ e_3)$ bằng Sarrus. Nếu khác 0: thay lần lượt từng cột bằng $x$ rồi chia.</div>`,
            say: "Cách ba, định thức và Cramer. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của ma trận có ba cột là e một, e hai, e ba bằng quy tắc Sarrus. Nếu khác không thì đó là cơ sở, rồi thay lần lượt cột một, cột hai, cột ba bằng cột x, tính thêm ba định thức nữa và chia cho định thức đầu. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Sarrus: (3 tích xuôi) − (3 tích ngược)</span></div>$$\det A=\begin{vmatrix}1&1&1\\1&1&2\\1&2&3\end{vmatrix}=(3+2+2)-(1+4+3)=-1$$<div class="box sum"><span class="lbl">Cơ sở</span>$\det A\neq0$ ⇒ <b>cơ sở</b>.</div>`,
            say: "Bước một. Ba tích xuôi: một nhân một nhân ba bằng ba; một nhân hai nhân một bằng hai; một nhân một nhân hai bằng hai; tổng là bảy. Ba tích ngược: một nhân một nhân một bằng một; hai nhân hai nhân một bằng bốn; ba nhân một nhân một bằng ba; tổng là tám. Bảy trừ tám bằng trừ một, khác không, nên A khả nghịch và ba vector là cơ sở." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay cột 1 bằng $x$:</span></div>$$\begin{vmatrix}6&1&1\\9&1&2\\14&2&3\end{vmatrix}=(18+18+28)-(14+24+27)=-1$$`,
            say: "Bước hai, thay cột một bằng x. Ba tích xuôi: sáu nhân một nhân ba bằng mười tám; chín nhân hai nhân một bằng mười tám; mười bốn nhân một nhân hai bằng hai mươi tám; tổng sáu mươi bốn. Ba tích ngược: mười bốn, hai mươi bốn, hai mươi bảy; tổng sáu mươi lăm. Định thức bằng trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay cột 2 bằng $x$:</span></div>$$\begin{vmatrix}1&6&1\\1&9&2\\1&14&3\end{vmatrix}=(27+14+12)-(9+28+18)=-2$$`,
            say: "Bước ba, thay cột hai bằng x. Ba tích xuôi: hai mươi bảy, mười bốn, mười hai; tổng năm mươi ba. Ba tích ngược: chín, hai mươi tám, mười tám; tổng năm mươi lăm. Năm mươi ba trừ năm mươi lăm bằng trừ hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay cột 3 bằng $x$:</span></div>$$\begin{vmatrix}1&1&6\\1&1&9\\1&2&14\end{vmatrix}=(14+12+9)-(6+18+14)=-3$$`,
            say: "Bước bốn, thay cột ba bằng x. Ba tích xuôi: mười bốn, mười hai, chín; tổng ba mươi lăm. Ba tích ngược: sáu, mười tám, mười bốn; tổng ba mươi tám. Ba mươi lăm trừ ba mươi tám bằng trừ ba." },
          { html: R`<div class="step"><b class="n">5</b><span>Cramer $x_j=\det A_j/\det A$:</span></div>$$x_1=\frac{-1}{-1}=1,\quad x_2=\frac{-2}{-1}=2,\quad x_3=\frac{-3}{-1}=3$$<div class="box sum"><span class="lbl">Kết quả</span>$x_{\mathcal B}=(1,2,3)$ — bốn định thức, gấp ba lần thời gian Cách 2.</div>`,
            say: "Bước năm, áp dụng Cramer. x một bằng trừ một chia trừ một bằng một. x hai bằng trừ hai chia trừ một bằng hai. x ba bằng trừ ba chia trừ một bằng ba. Cùng kết quả một, hai, ba. Nhưng em thấy ta phải tính bốn định thức cấp ba, mỗi cái sáu tích, nên chậm hơn rõ rệt. Cách này hợp khi chỉ cần một tọa độ." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Ma trận nghịch đảo", title: R`Liên chương II: $x_{\mathcal B}=P^{-1}x$ (≈ 7 phút)`, scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 4</span>$P=(e_1\ e_2\ e_3)$. Tìm $P^{-1}$ bằng $(P\mid I)\to(I\mid P^{-1})$, rồi tính $P^{-1}x$.</div>`,
            say: "Cách bốn, ma trận nghịch đảo. Em hãy dừng video và thử làm theo cách này trước. Gọi P là ma trận có các cột là e một, e hai, e ba. Ghép P với ma trận đơn vị, khử Gauss–Jordan để được P nghịch đảo. Rồi nhân P nghịch đảo với cột x. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$P$ và $(P\mid I)$ — viết từng dòng:</span></div>$$P=\begin{pmatrix}1&1&1\\1&1&2\\1&2&3\end{pmatrix}$$$$\begin{array}{l}D_1:(1,1,1\mid1,0,0)\\D_2:(1,1,2\mid0,1,0)\\D_3:(1,2,3\mid0,0,1)\end{array}$$`,
            say: "Bước một. Ma trận P có cột một là một, một, một; cột hai là một, một, hai; cột ba là một, hai, ba. Ghép với ma trận đơn vị bên phải ta có ba dòng, mỗi dòng sáu số. Dòng một: một, một, một, rồi một, không, không. Dòng hai: một, một, hai, rồi không, một, không. Dòng ba: một, hai, ba, rồi không, không, một." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-D_1$, $D_3-D_1$, rồi đổi chỗ $D_2\leftrightarrow D_3$:</span></div>$$\begin{array}{l}D_2:(0,1,2\mid-1,0,1)\\D_3:(0,0,1\mid-1,1,0)\end{array}$$`,
            say: "Bước hai. Dòng hai trừ dòng một cho không, không, một, rồi trừ một, một, không. Dòng ba trừ dòng một cho không, một, hai, rồi trừ một, không, một. Ô hàng hai cột hai bằng không nên ta đổi chỗ dòng hai và dòng ba. Dòng hai mới là không, một, hai, trừ một, không, một; dòng ba mới là không, không, một, trừ một, một, không." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_2-2D_3$, $D_1-D_3$:</span></div>$$\begin{array}{l}D_1:(1,1,0\mid2,-1,0)\\D_2:(0,1,0\mid1,-2,1)\end{array}$$`,
            say: "Bước ba, khử ngược. Dòng hai trừ hai lần dòng ba: không, một, không, rồi trừ một trừ hai nhân trừ một bằng một, không trừ hai nhân một bằng trừ hai, một trừ hai nhân không bằng một. Dòng một trừ dòng ba: một, một, không, rồi một cộng một bằng hai, không trừ một bằng trừ một, không." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_1-D_2$ ⇒ có $(I\mid P^{-1})$:</span></div>$$P^{-1}=\begin{pmatrix}1&1&-1\\1&-2&1\\-1&1&0\end{pmatrix}$$`,
            say: "Bước bốn. Dòng một trừ dòng hai: một, không, không, rồi hai trừ một bằng một, trừ một cộng hai bằng một, không trừ một bằng trừ một. Vậy P nghịch đảo có ba dòng: một, một, trừ một; một, trừ hai, một; trừ một, một, không. Để ý: các dòng này trùng ba công thức em thấy ở cuối cách hai." },
          { html: R`<div class="step"><b class="n">5</b><span>Nhân $P^{-1}$ với $x=(6,9,14)$ (dòng nhân cột):</span></div>$$x_1=6+9-14=1,\ \ x_2=6-18+14=2,\ \ x_3=-6+9=3$$<div class="box sum"><span class="lbl">Kết quả</span>$x_{\mathcal B}=(1,2,3)$. $\ \det P\neq0$ ⇒ cơ sở.</div>`,
            say: "Bước năm. Dòng một nhân x: sáu cộng chín trừ mười bốn bằng một. Dòng hai nhân x: sáu trừ mười tám cộng mười bốn bằng hai. Dòng ba nhân x: trừ sáu cộng chín cộng không bằng ba. Tọa độ là một, hai, ba. Vì P khả nghịch nên các cột độc lập tuyến tính, tức là cơ sở. Cách này mất bảy phút, đáng dùng khi phải đổi tọa độ cho nhiều vector." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh bốn cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Dùng khi</th></tr><tr><td>1 Gauss–Jordan</td><td>III §2.5<br>II §3.5</td><td>≈ 4 phút</td><td>trình bày chuẩn</td></tr><tr><td>2 Trừ liền kề</td><td>II §3.3</td><td>≈ 2 phút</td><td>PT giống nhau nhiều hệ số</td></tr><tr><td>3 Cramer</td><td>V §1.5, §4.2</td><td>≈ 6 phút</td><td>chỉ cần 1 tọa độ</td></tr><tr><td>4 $P^{-1}x$</td><td>II §3.7</td><td>≈ 7 phút</td><td>nhiều vector $x$</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh bốn cách cho ví dụ này. Cách một, Gauss–Jordan, khoảng bốn phút. Cách hai, trừ các phương trình liền kề, khoảng hai phút. Cách ba, định thức và Cramer, khoảng sáu phút. Cách bốn, ma trận nghịch đảo, khoảng bảy phút. Cả bốn cùng ra một, hai, ba. Cách hai nhanh nhất vì ba phương trình giống nhau ở nhiều hệ số." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span>Ví dụ này: <b>Cách 2</b> (≈ 2 phút) vì các phương trình chỉ khác nhau một chút. Trình bày chuẩn, ít sai: <b>Cách 1</b>. Kiểm cơ sở: dùng luôn bước khử để chỉ ra hạng 3 hoặc hệ thuần nhất chỉ có nghiệm 0.</div>`,
            say: "Cách tối ưu khi thi. Với ví dụ này, chọn cách hai, khoảng hai phút, vì phương trình hai chỉ khác phương trình một ở một hệ số, phương trình ba chỉ khác phương trình hai ở hai hệ số. Nếu muốn trình bày chuẩn mực, ít rủi ro, em dùng cách một. Phần chứng minh cơ sở em không cần tính định thức riêng, mà lấy luôn kết quả khử: hạng bằng ba, hoặc hệ thuần nhất chỉ có nghiệm không." },
          { html: R`<div class="callout"><b>Quy tắc chung:</b> một vector $x$ ⇒ Gauss–Jordan (hoặc trừ liền kề nếu các phương trình na ná nhau). Cơ sở đa thức dạng tam giác ⇒ <b>đồng nhất hệ số từ bậc cao xuống</b>. Nhiều vector cần đổi tọa độ ⇒ tính một lần $P^{-1}$. Cramer chỉ khi đề hỏi một tọa độ riêng lẻ.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Chỉ một vector x thì khử Gauss–Jordan, hoặc trừ các phương trình liền kề nếu chúng na ná nhau. Cơ sở là đa thức dạng tam giác thì đồng nhất hệ số từ bậc cao xuống bậc thấp. Cần đổi tọa độ cho nhiều vector thì tính một lần P nghịch đảo rồi nhân. Cramer chỉ nên dùng khi đề chỉ hỏi một tọa độ riêng lẻ, hoặc hệ có tham số." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 20 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh, cách thử lại, lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Nhân tọa độ với từng $e_i$ rồi cộng:$$1e_1+2e_2+3e_3=(6,9,14)$$ Đúng bằng $x$ thì chắc chắn đúng, không cần xem lại phép khử.</div>`,
            say: "Mẹo thử lại. Sau khi có tọa độ, em nhân từng tọa độ với vector tương ứng rồi cộng lại, mất khoảng hai mươi giây. Ở đây một nhân e một cộng hai nhân e hai cộng ba nhân e ba ra đúng sáu, chín, mười bốn. Nếu đúng bằng x thì kết quả chắc chắn đúng, em không cần soát lại các bước khử." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh theo kiểu cơ sở</span>• Cơ sở <b>chính tắc</b>: tọa độ = chính các số trong ngoặc.<br>• Đa thức $1,\ 1+X,\ 1+X+X^2$: tọa độ của $a_0+a_1X+a_2X^2$ là $(a_0-a_1,\ a_1-a_2,\ a_2)$ (hiệu liên tiếp).<br>• Các $e_i$ có nhiều số 0 ⇒ tọa độ cuối đọc ngay.</div>`,
            say: "Mẹo nhìn nhanh theo kiểu cơ sở. Cơ sở chính tắc thì tọa độ chính là các số trong ngoặc. Với cơ sở đa thức một, một cộng X, một cộng X cộng X bình phương, tọa độ của a không cộng a một X cộng a hai X bình phương là a không trừ a một, a một trừ a hai, a hai: toàn là hiệu liên tiếp. Còn nếu các vector e có nhiều số không thì có tọa độ đọc được ngay." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Xếp $e_i$ thành <b>dòng</b> khi tìm tọa độ — sai: phải là <b>cột</b>.<br>• Quên <b>kiểm cơ sở</b> mà đã nói “tọa độ”.<br>• Đổi thứ tự $e_i$ nhưng giữ thứ tự tọa độ.<br>• Nhầm $x_{\mathcal B}$ với $x$ (chỉ trùng ở cơ sở chính tắc).</div>`,
            say: "Các bẫy hay gặp. Một, xếp các vector e thành dòng khi tìm tọa độ. Sai, phải xếp thành cột, vì đẳng thức là tổ hợp của các cột. Còn khi tìm hạng hay cơ sở của không gian sinh thì mới xếp dòng. Hai, quên kiểm tra hệ là cơ sở mà đã nói tọa độ. Ba, đổi thứ tự các vector trong cơ sở mà không đổi thứ tự tọa độ. Bốn, nhầm tọa độ theo cơ sở B với chính vector x; chúng chỉ trùng nhau với cơ sở chính tắc." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy về số lượng</span>Đủ $n$ vector trong $K^n$ thì chỉ cần kiểm ĐLTT. Thiếu hoặc thừa vector (ví dụ 2 hay 4 vector trong $\mathbb R^3$) ⇒ <b>không</b> là cơ sở ⇒ không có “tọa độ” để tìm.</div>`,
            say: "Một bẫy nữa về số lượng. Nếu có đúng n vector trong K n thì chỉ cần kiểm độc lập tuyến tính. Nhưng nếu đề cho hai vector hay bốn vector trong R ba thì hệ đó không thể là cơ sở, vì cơ sở của R ba luôn có đúng ba vector. Khi đó ta không nói tới tọa độ theo hệ ấy. Em nên đếm số vector trước khi làm bất cứ phép tính nào." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 9", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\mathcal B=(e_1,e_2,e_3)$ là cơ sở của $\mathbb R^3$ (hạng 3, $\det=-1\neq0$) và $x_{\mathcal B}=(1,2,3)$.</div><div class="callout">Bốn cách: Gauss–Jordan · trừ liền kề · Cramer · $P^{-1}x$ — cùng một đáp số.</div>`,
            say: "Tổng kết dạng chín. Hệ e một, e hai, e ba là một cơ sở của R ba, vì hạng bằng ba, hay định thức bằng trừ một khác không. Tọa độ của x theo cơ sở này là một, hai, ba. Bốn cách là Gauss–Jordan, trừ các phương trình liền kề, Cramer và ma trận nghịch đảo, cùng cho một đáp số." },
          { html: R`<div class="callout">🎯 Đề thi: ① đếm vector ② kiểm cơ sở (hạng 3) ③ khử Gauss–Jordan với $e_i$ là <b>cột</b> hoặc trừ liền kề ④ thử lại bằng $x_1e_1+\cdots+x_ne_n$. Nhiều vector ⇒ $P^{-1}$; đa thức tam giác ⇒ đồng nhất hệ số.</div>`,
            say: "Chiến lược khi thi. Một, đếm số vector. Hai, kiểm tra cơ sở bằng hạng ba. Ba, khử Gauss–Jordan với các vector e là cột, hoặc trừ các phương trình liền kề nếu chúng giống nhau. Bốn, thử lại bằng cách nhân tọa độ với các vector. Nhiều vector cần đổi tọa độ thì dùng P nghịch đảo; cơ sở đa thức tam giác thì đồng nhất hệ số. Em nên tự làm lại cả bài mà không xem video." }
        ]}
      ]}
    ]
  };
})();
