/* Video giải bài — Chương 3, e16: Bài 16 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e16"] = {
    id: "g-e16", title: "Bài 16 — chứng minh cơ sở của R4 và tìm tọa độ: Gauss rồi thế ngược, không dùng Cramer cho cấp 4", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 16 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tương tự bài trên cho $\mathbb R^4$: $e_1=(1,2,-1,-2)$, $e_2=(2,3,0,-1)$, $e_3=(1,2,1,4)$, $e_4=(1,3,-1,0)$, $x=(7,14,-1,2)$.</div>`,
            say: "Chào em. Đây là video giải bài mười sáu, chương ba. Đề nói: tương tự bài trên, nhưng cho không gian R bốn. Tức là phải chứng minh bốn vector là một cơ sở của R bốn, rồi tìm tọa độ của x. Các vector: e một bằng một, hai, trừ một, trừ hai. E hai bằng hai, ba, không, trừ một. E ba bằng một, hai, một, bốn. E bốn bằng một, ba, trừ một, không. Và x bằng bảy, mười bốn, trừ một, hai." },
          { html: R`<div class="chips"><span class="chip c1">4 vector trong $\mathbb R^4$</span><span class="chip c2">2 việc: <b>cơ sở?</b> + <b>tọa độ</b></span><span class="chip c3">Ma trận mở rộng $4\times5$</span></div><div class="callout">So với Bài 15: cùng dạng, nhưng $n=4$ — chọn cách <b>khác</b> hẳn.</div>`,
            say: "Thầy gạch chân. Có bốn vector trong không gian bốn chiều. Có hai việc: chứng minh cơ sở và tìm tọa độ. Ma trận mở rộng sẽ có bốn dòng năm cột. Điều quan trọng là: cùng dạng với bài mười lăm nhưng số chiều là bốn, và chính vì vậy cách nên chọn khác hẳn. Đó là bài học lớn nhất của video này." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 — tọa độ theo cơ sở, n = 4", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 9: tọa độ theo cơ sở</span><span class="chip c2">$n=4$ vector trong $\mathbb R^4$</span><span class="chip c3">Từ khóa: “cơ sở”, “tọa độ”</span></div>`,
            say: "Nhận diện. Vẫn là dạng chín của chương ba, tìm tọa độ theo cơ sở. Có đúng bốn vector trong không gian bốn chiều, nên theo mệnh đề hai chấm bốn phần ba, chỉ cần kiểm độc lập tuyến tính, tức hạng bằng bốn, thì đã là cơ sở." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Gauss + thế ngược — Ch. III §2.5 · Ch. II §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: định thức cấp 4 + Cramer — Ch. V §3.1–3.2, §4.2</span></div>`,
            say: "Bài này có hai cách. Cách một, theo sơ đồ giáo trình: Gauss trên ma trận mở rộng rồi thế ngược. Cách hai, liên chương với chương năm: định thức cấp bốn để kiểm cơ sở, rồi quy tắc Cramer để ra tọa độ. Ta sẽ giải trọn cả hai và đo chênh lệch thời gian. Cách tối ưu sẽ rất rõ ràng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Sơ đồ tọa độ, tam giác hóa, Cramer", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.5 + Mệnh đề 2.4 iii</span>$(e_1\ e_2\ e_3\ e_4\mid x)\to(\text{bậc thang}\mid\cdot)$, các $e_i$ xếp <b>cột</b>.<br>Có <b>4 trụ</b> ⇒ hạng 4 ⇒ $e_i$ ĐLTT ⇒ 4 vector trong $\mathbb R^4$ là <b>cơ sở</b>.</div>`,
            say: "Lý thuyết. Một, chương ba mục hai chấm năm và mệnh đề hai chấm bốn. Lập ma trận mở rộng, các vector xếp thành cột, thêm cột x. Khử Gauss đến dạng bậc thang. Nếu vế trái có bốn trụ thì hạng bằng bốn, bốn vector độc lập tuyến tính, và bốn vector độc lập trong không gian bốn chiều là một cơ sở." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5 — hệ bậc thang, thế ngược</span>Khi vế trái là tam giác trên: giải từ <b>dòng cuối lên dòng đầu</b>, mỗi dòng cho thêm một ẩn.</div>`,
            say: "Hai, chương hai mục ba chấm năm, hệ có dạng bậc thang. Khi vế trái đã là tam giác trên, ta giải từ dòng cuối lên dòng đầu. Dòng cuối chỉ còn một ẩn, tìm được ngay. Thế nó vào dòng áp chót, tìm ẩn tiếp theo, và cứ thế đi lên. Đó gọi là thế ngược." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2, §3.1 — định thức bằng khử</span>Cộng bội dòng khác vào một dòng: <b>không đổi</b> $\det$. Ma trận tam giác: $\det=$ tích đường chéo.</div>`,
            say: "Ba, chương năm, mục hai chấm hai và ba chấm một. Cộng vào một dòng một bội của dòng khác thì định thức không đổi. Ma trận tam giác thì định thức bằng tích các phần tử trên đường chéo. Hai điều này cho phép tính định thức cấp bốn bằng khử, thay vì khai triển hai mươi bốn hạng tử." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Cramer, cấp 4</span>$x_j=\dfrac{\det A_j}{\det A}$, $j=1,\dots,4$: cần <b>5 định thức cấp 4</b> ($\det A$ và 4 định thức $\det A_j$).</div>`,
            say: "Bốn, chương năm, mục bốn chấm hai, quy tắc Cramer. Tọa độ thứ j bằng định thức A j chia định thức A. Với bốn ẩn, em cần tất cả năm định thức cấp bốn: một định thức A và bốn định thức A j. Hãy nhớ con số năm này, vì nó giải thích vì sao cách hai chậm." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gauss + thế ngược", title: "Một lần khử cho cả hai việc (≈ 7 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 1</span>Lập $(e_1\ e_2\ e_3\ e_4\mid x)$, khử Gauss xuống bậc thang rồi thế ngược. Chọn trụ cột 1 là số 1.</div>`,
            say: "Cách một, Gauss và thế ngược. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng bốn dòng năm cột, các vector xếp thành cột. Khử cột một bằng các phép dòng i trừ k lần dòng một với k nguyên, rồi cột hai, cột ba. Cuối cùng thế ngược. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Lập ma trận mở rộng, <b>mỗi cột là một $e_i$</b>; viết từng dòng:</span></div>$$\begin{aligned}D_1&:\ (1,2,1,1\mid7)\\D_2&:\ (2,3,2,3\mid14)\\D_3&:\ (-1,0,1,-1\mid-1)\\D_4&:\ (-2,-1,4,0\mid2)\end{aligned}$$`,
            say: "Bước một, lập ma trận mở rộng. Cột một là e một: một, hai, trừ một, trừ hai. Cột hai là e hai: hai, ba, không, trừ một. Cột ba là e ba: một, hai, một, bốn. Cột bốn là e bốn: một, ba, trừ một, không. Cột năm là x: bảy, mười bốn, trừ một, hai. Thầy viết ra từng dòng cho dễ nhìn. Dòng một: một, hai, một, một, rồi bảy. Dòng hai: hai, ba, hai, ba, rồi mười bốn. Dòng ba: trừ một, không, một, trừ một, rồi trừ một. Dòng bốn: trừ hai, trừ một, bốn, không, rồi hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-2D_1$ (trụ cột 1 là số 1 ở $D_1$):</span></div>$$D_2:\ (0,-1,0,1\mid0)$$`,
            say: "Bước hai, khử cột một. Dòng hai trừ hai lần dòng một. Hai trừ hai nhân một bằng không. Ba trừ hai nhân hai bằng trừ một. Hai trừ hai nhân một bằng không. Ba trừ hai nhân một bằng một. Mười bốn trừ hai nhân bảy bằng không. Dòng hai mới là không, trừ một, không, một, rồi không." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3+D_1$:</span></div>$$D_3:\ (0,2,2,0\mid6)$$`,
            say: "Bước ba. Dòng ba cộng dòng một. Trừ một cộng một bằng không. Không cộng hai bằng hai. Một cộng một bằng hai. Trừ một cộng một bằng không. Trừ một cộng bảy bằng sáu. Dòng ba mới là không, hai, hai, không, rồi sáu." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_4+2D_1$:</span></div>$$D_4:\ (0,3,6,2\mid16)$$`,
            say: "Bước bốn. Dòng bốn cộng hai lần dòng một. Trừ hai cộng hai bằng không. Trừ một cộng hai nhân hai, bằng ba. Bốn cộng hai nhân một, bằng sáu. Không cộng hai nhân một, bằng hai. Hai cộng hai nhân bảy, bằng mười sáu. Dòng bốn mới là không, ba, sáu, hai, rồi mười sáu." },
          { html: R`<div class="step"><b class="n">5</b><span>Khử cột 2 với trụ $-1$ ở $D_2$: $D_3+2D_2$</span></div>$$D_3:\ (0,0,2,2\mid6)$$`,
            say: "Bước năm, khử cột hai. Trụ là trừ một ở dòng hai. Dòng ba cộng hai lần dòng hai. Hai cộng hai nhân trừ một, bằng không. Hai cộng hai nhân không, bằng hai. Không cộng hai nhân một, bằng hai. Sáu cộng hai nhân không, bằng sáu. Dòng ba mới là không, không, hai, hai, rồi sáu." },
          { html: R`<div class="step"><b class="n">6</b><span>$D_4+3D_2$:</span></div>$$D_4:\ (0,0,6,5\mid16)$$`,
            say: "Bước sáu. Dòng bốn cộng ba lần dòng hai. Ba cộng ba nhân trừ một, bằng không. Sáu cộng ba nhân không, bằng sáu. Hai cộng ba nhân một, bằng năm. Mười sáu cộng không, bằng mười sáu. Dòng bốn mới là không, không, sáu, năm, rồi mười sáu." },
          { html: R`<div class="step"><b class="n">7</b><span>Khử cột 3 với trụ $2$ ở $D_3$: $D_4-3D_3$</span></div>$$D_4:\ (0,0,0,-1\mid-2)$$`,
            say: "Bước bảy, khử cột ba. Trụ là hai ở dòng ba. Dòng bốn trừ ba lần dòng ba. Sáu trừ ba nhân hai bằng không. Năm trừ ba nhân hai, bằng trừ một. Mười sáu trừ ba nhân sáu, bằng mười sáu trừ mười tám, bằng trừ hai. Dòng bốn mới là không, không, không, trừ một, rồi trừ hai." },
          { html: R`<div class="step"><b class="n">8</b><span>Dạng bậc thang:</span></div>$$\begin{aligned}D_1&:\ (1,2,1,1\mid7)\\D_2&:\ (0,-1,0,1\mid0)\\D_3&:\ (0,0,2,2\mid6)\\D_4&:\ (0,0,0,-1\mid-2)\end{aligned}$$<p><b>4 trụ</b> ⇒ hạng 4 ⇒ ĐLTT ⇒ <b>cơ sở</b> (Mệnh đề 2.4 iii).</p>`,
            say: "Bước tám. Ta có dạng bậc thang với bốn dòng khác không và bốn trụ: một, trừ một, hai, trừ một. Hạng bằng bốn, nên bốn vector độc lập tuyến tính. Bốn vector độc lập trong không gian bốn chiều là một cơ sở, theo mệnh đề hai chấm bốn phần ba. Việc thứ nhất của đề bài xong." },
          { html: R`<div class="step"><b class="n">9</b><span>Thế ngược — dòng 4: $-x_4=-2$</span></div>$$x_4=2$$`,
            say: "Bước chín, thế ngược, bắt đầu từ dòng cuối. Dòng bốn nói: trừ x bốn bằng trừ hai. Nhân hai vế với trừ một, ta được x bốn bằng hai. Chú ý dấu: hai vế cùng âm thì x bốn dương. Dòng cuối chỉ có một ẩn nên giải được ngay." },
          { html: R`<div class="step"><b class="n">10</b><span>Dòng 3: $2x_3+2x_4=6$</span></div>$$x_3=\frac{6-2\cdot2}{2}=1$$`,
            say: "Bước mười, dòng ba: hai x ba cộng hai x bốn bằng sáu. Thay x bốn bằng hai: hai x ba cộng bốn bằng sáu, nên hai x ba bằng sáu trừ bốn, bằng hai, và x ba bằng một. Mỗi dòng đi lên chỉ thêm đúng một ẩn mới, nhờ dạng bậc thang." },
          { html: R`<div class="step"><b class="n">11</b><span>Dòng 2: $-x_2+x_4=0$</span></div>$$x_2=x_4=2$$`,
            say: "Bước mười một, dòng hai: trừ x hai cộng x bốn bằng không. Vậy x hai bằng x bốn, bằng hai. Bước này không cần x ba, vì hệ số của x ba ở dòng hai bằng không. Dòng hai chỉ chứa hai ẩn, x hai và x bốn, mà x bốn đã biết." },
          { html: R`<div class="step"><b class="n">12</b><span>Dòng 1: $x_1+2x_2+x_3+x_4=7$</span></div>$$x_1=7-4-1-2=0$$`,
            say: "Bước mười hai, dòng một: x một cộng hai x hai cộng x ba cộng x bốn bằng bảy. Thay x hai bằng hai, x ba bằng một, x bốn bằng hai: x một cộng bốn cộng một cộng hai bằng bảy. Vậy x một bằng bảy trừ bốn trừ một trừ hai, bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$x_{\mathcal B}=(0,2,1,2)$</div><div class="step"><b class="n">13</b><span>Thử lại: $0e_1+2e_2+e_3+2e_4$</span></div>$$(4,6,0,-2)+(1,2,1,4)+(2,6,-2,0)=(7,14,-1,2)\ ✔$$`,
            say: "Kết quả: tọa độ của x là không, hai, một, hai. Bước mười ba, thử lại. Hai nhân e hai là bốn, sáu, không, trừ hai. E ba là một, hai, một, bốn. Hai nhân e bốn là hai, sáu, trừ hai, không. Cộng theo từng tọa độ: bốn cộng một cộng hai bằng bảy; sáu cộng hai cộng sáu bằng mười bốn; không cộng một trừ hai bằng trừ một; trừ hai cộng bốn cộng không bằng hai. Ra đúng x." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — định thức cấp 4 + Cramer", title: "Liên chương V: năm định thức cấp 4 (≈ 15 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Tính $\det A$ ($A$ có các cột $e_i$) bằng khử. Nếu $\neq0$ thì tính 4 định thức $A_j$ để dùng Cramer.</div>`,
            say: "Cách hai, định thức và Cramer. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của ma trận A, các cột là bốn vector e, bằng cách khử về tam giác. Nếu khác không thì tính tiếp bốn định thức, thay lần lượt từng cột bằng x. Thầy cảnh báo trước: em sẽ thấy mệt. Làm xong em bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận $A$ có cột $e_1,\dots,e_4$:</span></div>$$A=\begin{pmatrix}1&2&1&1\\2&3&2&3\\-1&0&1&-1\\-2&-1&4&0\end{pmatrix}$$`,
            say: "Bước một. Ma trận A bốn nhân bốn, các cột là e một, e hai, e ba, e bốn. Dòng một: một, hai, một, một. Dòng hai: hai, ba, hai, ba. Dòng ba: trừ một, không, một, trừ một. Dòng bốn: trừ hai, trừ một, bốn, không. Ta tính định thức bằng cách khử, vì khai triển trực tiếp có hai mươi bốn hạng tử." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-2D_1$, $D_3+D_1$, $D_4+2D_1$ — không đổi $\det$:</span></div>$$\begin{pmatrix}1&2&1&1\\0&-1&0&1\\0&2&2&0\\0&3&6&2\end{pmatrix}$$`,
            say: "Bước hai, khử cột một. Ba phép dòng hai trừ hai lần dòng một, dòng ba cộng dòng một, dòng bốn cộng hai lần dòng một. Chúng chỉ cộng bội của dòng khác nên không đổi định thức, theo chương năm mục hai chấm hai. Ma trận mới có cột một là một, không, không, không." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3+2D_2$, $D_4+3D_2$, rồi $D_4-3D_3$:</span></div>$$\begin{pmatrix}1&2&1&1\\0&-1&0&1\\0&0&2&2\\0&0&0&-1\end{pmatrix}$$`,
            say: "Bước ba. Dòng ba cộng hai lần dòng hai, dòng bốn cộng ba lần dòng hai, rồi dòng bốn trừ ba lần dòng ba. Đây là đúng các phép của cách một, nên ta được cùng ma trận tam giác trên. Các phần tử trên đường chéo là một, trừ một, hai, trừ một." },
          { html: R`<div class="step"><b class="n">4</b><span>$\det A=$ tích đường chéo:</span></div>$$\det A=1\cdot(-1)\cdot2\cdot(-1)=2$$<div class="box sum"><span class="lbl">Việc 1 xong</span>$\det A=2\neq0$ ⇒ $A$ khả nghịch ⇒ <b>cơ sở</b>.</div>`,
            say: "Bước bốn. Chỉ dùng phép cộng bội dòng, không đổi chỗ dòng nào, nên định thức A bằng tích đường chéo: một nhân trừ một nhân hai nhân trừ một, bằng hai. Định thức khác không, nên ma trận A khả nghịch và bốn vector là một cơ sở. Việc thứ nhất xong, nhưng tọa độ vẫn chưa có." },
          { html: R`<div class="step"><b class="n">5</b><span>Cramer cần $\det A_j$: thay cột $j$ bằng $x$</span></div><p>Áp dụng <b>cùng 6 phép dòng</b> cho cột $x=(7,14,-1,2)$:</p>$$x\ \longmapsto\ (7,\ 0,\ 6,\ -2)$$`,
            say: "Bước năm, tính các định thức A j. Mẹo để đỡ khổ: áp dụng cùng sáu phép dòng lên cột x, vì các phép này không đổi định thức của ma trận nào. Cột x bằng bảy, mười bốn, trừ một, hai. Dòng hai trừ hai lần dòng một: mười bốn trừ mười bốn, bằng không. Dòng ba cộng dòng một: sáu. Dòng bốn cộng hai lần dòng một: mười sáu. Rồi dòng ba, dòng bốn thêm bớt như trước, cuối cùng cột x trở thành bảy, không, sáu, trừ hai." },
          { html: R`<div class="step"><b class="n">6</b><span>$\det A_1$ (thay cột 1 bằng $x$ đã khử):</span></div>$$\det A_1=\begin{vmatrix}7&2&1&1\\0&-1&0&1\\6&0&2&2\\-2&0&0&-1\end{vmatrix}=0$$`,
            say: "Bước sáu, định thức A một: thay cột một bằng cột x đã khử. Để tính, cộng hai lần dòng hai vào dòng một, cột hai chỉ còn đúng một phần tử khác không là trừ một. Khai triển theo cột hai, còn định thức cấp ba của bảy, một, ba; sáu, hai, hai; trừ hai, không, trừ một. Tính ra bằng không. Vậy định thức A một bằng không." },
          { html: R`<div class="step"><b class="n">7</b><span>$\det A_2$ (thay cột 2): khai triển cột 1</span></div>$$\det A_2=\begin{vmatrix}1&7&1&1\\0&0&0&1\\0&6&2&2\\0&-2&0&-1\end{vmatrix}$$$$=\begin{vmatrix}0&0&1\\6&2&2\\-2&0&-1\end{vmatrix}=4$$`,
            say: "Bước bảy, định thức A hai. Cột một chỉ có một phần tử khác không là một, nên khai triển theo cột một, còn định thức cấp ba của không, không, một; sáu, hai, hai; trừ hai, không, trừ một. Khai triển theo dòng một, chỉ có phần tử một ở góc phải: một nhân định thức hai nhân hai sáu, hai, trừ hai, không, bằng không nhân sáu trừ hai nhân trừ hai, bằng bốn." },
          { html: R`<div class="step"><b class="n">8</b><span>$\det A_3$ (thay cột 3): khai triển cột 1</span></div>$$\det A_3=\begin{vmatrix}1&2&7&1\\0&-1&0&1\\0&0&6&2\\0&0&-2&-1\end{vmatrix}$$$$=-\begin{vmatrix}6&2\\-2&-1\end{vmatrix}=2$$`,
            say: "Bước tám, định thức A ba. Cột một lại chỉ có phần tử một, khai triển theo cột một. Còn định thức cấp ba mà cột một là trừ một, không, không, nên bằng trừ một nhân định thức hai nhân hai sáu, hai, trừ hai, trừ một. Định thức hai nhân hai bằng trừ sáu cộng bốn, bằng trừ hai. Nhân với trừ một, được hai." },
          { html: R`<div class="step"><b class="n">9</b><span>$\det A_4$ (thay cột 4): ma trận tam giác</span></div>$$\det A_4=1\cdot(-1)\cdot2\cdot(-2)=4$$`,
            say: "Bước chín, định thức A bốn. Thay cột bốn bằng cột x đã khử thì ma trận vẫn là tam giác trên, đường chéo là một, trừ một, hai, trừ hai. Định thức bằng một nhân trừ một nhân hai nhân trừ hai, bằng bốn." },
          { html: R`<div class="step"><b class="n">10</b><span>Cramer: $x_j=\det A_j/\det A$, $\ \det A=2$</span></div>$$x_1=\tfrac02=0$$$$x_2=\tfrac42=2$$$$x_3=\tfrac22=1$$$$x_4=\tfrac42=2$$<div class="box sum"><span class="lbl">Kết quả</span>$x_{\mathcal B}=(0,2,1,2)$ — trùng Cách 1.</div>`,
            say: "Bước mười, áp dụng Cramer. X một bằng không chia hai, bằng không. X hai bằng bốn chia hai, bằng hai. X ba bằng hai chia hai, bằng một. X bốn bằng bốn chia hai, bằng hai. Tọa độ là không, hai, một, hai, trùng với cách một." },
          { html: R`<div class="box warn"><span class="lbl">Nhận xét về thời gian</span>Ở đây ta đã <b>tái dùng</b> các phép dòng của $\det A$ cho bốn $\det A_j$ — nhờ đó mới ≈ 8 phút. Tính <b>từ đầu</b> năm định thức cấp 4 mất ≈ 15 phút; mà khi đã khử xong $\det A$ thì <b>thế ngược</b> đã ra tọa độ.</div>`,
            say: "Nhận xét về thời gian. Thầy đã dùng một mẹo: tái sử dụng các phép dòng của định thức A cho cả bốn định thức A j. Nhờ đó cách hai mới còn khoảng tám phút. Nếu tính từ đầu từng định thức cấp bốn thì mất khoảng mười lăm phút, và rất dễ nhầm dấu. Nhưng nghĩ kỹ: khi đã khử xong định thức A, chỉ cần thêm cột x và thế ngược là xong, đó chính là cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh hai cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th></tr><tr><td>1 Gauss + thế ngược</td><td>III §2.5 · II §3.5</td><td>≈ 7 phút</td></tr><tr><td>2 det cấp 4 + Cramer</td><td>V §3.1–3.2, §4.2</td><td>≈ 15 phút</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh. Cách một, Gauss và thế ngược, khoảng bảy phút. Cách hai, định thức cấp bốn và Cramer, khoảng mười lăm phút, tức chậm gấp đôi, vì phải tính năm định thức cấp bốn. Kết quả cả hai cùng là không, hai, một, hai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 1</b> — một lần khử ma trận $4\times5$ cho cả hai việc: chứng minh cơ sở và ra tọa độ.</div>`,
            say: "Cách tối ưu cho bài này: cách một. Một lần khử ma trận bốn dòng năm cột là đủ cho cả hai câu hỏi của đề bài. Cách hai chỉ cho em biết là cơ sở, còn tọa độ thì vẫn phải giải thêm." },
          { html: R`<div class="callout"><b>Quy tắc chung:</b> $n\ge4$ ⇒ <b>không bao giờ dùng Cramer</b> (cần $n+1$ định thức cấp $n$). Cramer chỉ hợp lý khi $n=2$ hoặc $n=3$ và chỉ cần <b>một</b> tọa độ.</div>`,
            say: "Quy tắc chung rất đáng nhớ. Từ bốn chiều trở lên, không bao giờ dùng Cramer, vì với n ẩn cần n cộng một định thức cấp n. Cramer chỉ hợp lý khi n bằng hai hoặc ba, và khi đề chỉ hỏi đúng một tọa độ. Còn mọi bài tìm tọa độ ở cấp bốn trở lên, em cứ lập ma trận mở rộng và khử Gauss." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 20 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo khử không phân số</span>Chọn trụ cột 1 là số $\pm1$ ở góc và khử bằng $D_i-kD_1$ với $k$ <b>nguyên</b>. Nếu trụ không đẹp, đổi chỗ hai dòng trước khi khử.</div>`,
            say: "Mẹo nhìn nhanh số một: tránh phân số. Ở bài này góc trên bên trái là số một, nên khử cột một chỉ bằng các hệ số nguyên. Nếu trụ không đẹp thì đổi chỗ hai dòng để có một số một hoặc trừ một ở góc, trước khi khử. Một bài toán cấp bốn mà dính phân số là dễ sai nhất." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại bắt buộc (20 giây)</span>$0e_1+2e_2+e_3+2e_4=(7,14,-1,2)$ ✔. Hoặc thử vào <b>dòng gốc chưa dùng</b>: dòng 2 gốc $2\cdot0+3\cdot2+2\cdot1+3\cdot2=14$ ✔.</div>`,
            say: "Mẹo thử lại, bắt buộc với bài cấp bốn. Cách một: ghép lại tổ hợp không nhân e một cộng hai nhân e hai cộng e ba cộng hai nhân e bốn, được bảy, mười bốn, trừ một, hai. Cách hai, nhanh hơn: thay nghiệm vào một dòng của ma trận gốc, chưa dùng khi thế ngược. Dòng hai gốc: hai nhân không, cộng ba nhân hai, cộng hai nhân một, cộng ba nhân hai, bằng không cộng sáu cộng hai cộng sáu, bằng mười bốn. Đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Xếp $e_i$ thành <b>dòng</b>: sai ngay (ma trận này không đối xứng).<br>• Khi khử, quên <b>cập nhật cột cuối</b>.<br>• Thế ngược sai dấu: $-x_4=-2\Rightarrow x_4=+2$.<br>• Có dòng 0 ở vế trái (hạng $\lt4$) ⇒ <b>không phải cơ sở</b> — dừng lại.</div>`,
            say: "Các bẫy hay gặp. Một: xếp các vector thành dòng thay vì cột. Khác với bài mười lăm, ma trận này không đối xứng nên sai là ra kết quả sai ngay. Hai: khi khử, chỉ biến đổi bốn cột đầu mà quên cột cuối, nên nhớ phép dòng áp dụng cho cả năm cột. Ba: thế ngược sai dấu, trừ x bốn bằng trừ hai thì x bốn bằng cộng hai. Bốn: nếu vế trái xuất hiện một dòng toàn số không thì hạng nhỏ hơn bốn, hệ không phải cơ sở, dừng lại và không tìm tọa độ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 16", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\det(e_1,\dots,e_4)=2\neq0$ (hạng 4) ⇒ $(e_1,\dots,e_4)$ là <b>cơ sở</b> của $\mathbb R^4$; $\ x_{\mathcal B}=(0,2,1,2)$.</div>`,
            say: "Tóm tắt bài mười sáu. Đáp số: bốn vector là một cơ sở của R bốn, vì hạng bằng bốn, hay định thức bằng hai khác không. Tọa độ của x theo cơ sở này là không, hai, một, hai. Hai cách cho cùng kết quả nhưng cách một nhanh gấp đôi." },
          { html: R`<div class="callout">🎯 Đề thi: $n\ge4$ ⇒ <b>ma trận mở rộng $4\times5$, Gauss rồi thế ngược</b> · $e_i$ xếp <b>cột</b> · khử bằng hệ số nguyên · <b>thử lại</b> bằng tổ hợp tuyến tính.</div>`,
            say: "Chiến lược thi: từ bốn chiều trở lên, lập ma trận mở rộng với các vector xếp thành cột, khử Gauss bằng hệ số nguyên, thế ngược, rồi thử lại bằng tổ hợp tuyến tính. Em nên làm lại bài này mà không xem video, và thử luôn một lần thay trụ khác để thấy khử có nhiều đường nhưng kết quả chỉ có một." }
        ]}
      ]}
    ]
  };
})();
