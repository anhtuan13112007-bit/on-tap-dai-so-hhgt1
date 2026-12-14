/* Video giải bài — Chương 5, x3: Bài bổ sung — Giải hệ bằng công thức Cramer (trình bày đủ 4 định thức) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/x3"] = {
    id: "g-x3", title: "Bài bổ sung 3 — giải hệ ba phương trình bằng công thức Cramer: trình bày đủ bốn định thức và cách kiểm nhanh", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 3</h3><div class="box q"><span class="lbl">Đề bài</span>Giải hệ phương trình bằng công thức Cramer: $$\begin{cases}2x-y+z=3\\x+y+z=6\\x-y+2z=5\end{cases}$$</div>`,
            say: "Chào em. Đây là video của bài bổ sung ba, chương năm. Đề cho hệ ba phương trình ba ẩn. Phương trình một: hai x trừ y cộng z bằng ba. Phương trình hai: x cộng y cộng z bằng sáu. Phương trình ba: x trừ y cộng hai z bằng năm. Yêu cầu: giải bằng công thức Cramer. Video này tập trung trình bày thật đầy đủ, thật chuẩn mực bốn định thức mà đề yêu cầu, để em làm bài thi không mất điểm nào." },
          { html: R`<div class="chips"><span class="chip c1">Hệ vuông $3\times3$</span><span class="chip c2">Đề <b>bắt buộc</b> dùng Cramer</span><span class="chip c3">Cần 4 định thức cấp 3</span></div><div class="callout">Khi đề ghi “bằng công thức Cramer” thì phải <b>viết ra</b> $\det A$, $\det A_1$, $\det A_2$, $\det A_3$ — giải bằng cách khác ra đúng đáp số vẫn có thể bị trừ điểm.</div>`,
            say: "Thầy gạch chân điều quan trọng nhất: đề ghi rõ bằng công thức Cramer. Nghĩa là em phải viết ra đủ bốn định thức: định thức A, định thức A một, A hai và A ba. Nếu em giải bằng cách cộng trừ rồi chỉ ghi đáp số, dù đúng vẫn có thể bị trừ gần hết điểm. Vì vậy video này không chạy nhanh, mà trình bày từng định thức thật rõ ràng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 12 — hệ Cramer</span>$n$ phương trình, $n$ ẩn, $\det A\neq0$ ⇒ nghiệm duy nhất $x_i=\dfrac{\det A_i}{\det A}$.</div><div class="callout">Bài này thuộc <b>Dạng 12</b> (xem video ví dụ của Dạng 12 để so sánh 5 cách).</div>`,
            say: "Nhận diện. Bài này thuộc dạng mười hai: hệ có số phương trình bằng số ẩn, và nếu định thức ma trận hệ số khác không thì có nghiệm duy nhất, tính bằng công thức Cramer. Video dạng mười hai đã so sánh năm cách giải. Còn video này đi sâu vào cách trình bày chuẩn của cách một, và hai cách còn lại dùng để kiểm tra." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Cramer — Ch. V §4.2</span><span class="chip c2">Cách 2: khử Gauss $(A\mid b)$ — Ch. II</span><span class="chip c3">Cách 3: cộng trừ — THPT</span></div>`,
            say: "Bài này có ba cách. Cách một: công thức Cramer, mục bốn chấm hai chương năm, dùng khai triển định thức theo dòng, mục ba chấm hai. Cách hai: khử Gauss ma trận mở rộng, kiến thức chương hai. Cách ba: cộng trừ phương trình, kiến thức trung học phổ thông. Đề yêu cầu cách một, còn hai cách sau là hai công cụ kiểm tra rất nhanh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Cramer và khai triển định thức", scenes: [
        { title: "Công thức Cramer và cách tính định thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Công thức Cramer</span>$Ax=b$, $A$ vuông cấp $n$, $\det A\neq0$:$$x_i=\frac{\det A_i}{\det A}$$$A_i$: thay <b>cột $i$</b> của $A$ bởi cột $b$.</div><div class="box warn"><span class="lbl">Lưu ý giáo trình (tr. 74)</span>Giáo trình in phân số <b>ngược</b>. Đúng: $x_i=\det A_i/\det A$.</div>`,
            say: "Lý thuyết, chương năm, mục bốn chấm hai. Nếu A là ma trận vuông cấp n có định thức khác không thì hệ A x bằng b có nghiệm duy nhất, trong đó ẩn thứ i bằng định thức A i chia cho định thức A, với A i là ma trận A sau khi thay cột thứ i bằng cột b. Lưu ý: giáo trình trang bảy mươi tư in phân số này bị ngược. Đúng là tử số định thức A i, mẫu số định thức A." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo dòng 1</span>$$\det=a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}$$$M_{1j}$: định thức cấp 2 sau khi bỏ dòng 1, cột $j$. Dấu: $+\ -\ +$.</div>`,
            say: "Để tính định thức cấp ba, ngoài Sarrus em có thể khai triển theo dòng một, mục ba chấm hai. Định thức bằng a một một nhân M một một, trừ a một hai nhân M một hai, cộng a một ba nhân M một ba. Ở đây M một j là định thức cấp hai còn lại sau khi bỏ dòng một và cột j. Dấu theo bàn cờ là cộng, trừ, cộng. Bài này thầy dùng cách khai triển, vì mỗi bước chỉ là một định thức cấp hai." },
          { html: R`<div class="box sum"><span class="lbl">Mẫu trình bày bài thi</span><div class="step"><b class="n">1</b><span>Tính $\det A\neq0$ ⇒ hệ Cramer.</span></div><div class="step"><b class="n">2</b><span>Viết $A_1,A_2,A_3$ và tính từng $\det A_i$.</span></div><div class="step"><b class="n">3</b><span>$x_i=\det A_i/\det A$; thử lại.</span></div></div>`,
            say: "Cấu trúc một bài làm chuẩn gồm ba bước. Bước một: tính định thức A và nêu rõ khác không, nên đây là hệ Cramer. Bước hai: viết rõ ba ma trận A một, A hai, A ba và tính từng định thức. Bước ba: tính ba ẩn bằng phép chia, rồi thử lại vào hệ. Giáo viên chấm điểm theo từng bước này, nên em đừng bỏ bước nào." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Công thức Cramer (đủ 4 định thức)", title: "Trình bày chuẩn mực, khai triển theo dòng 1 (≈ 8 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det A$; nếu khác 0 thì lập $A_1,A_2,A_3$ (thay cột bởi $(3,6,5)$) và tính từng $\det$, rồi chia.</div>`,
            say: "Cách một, công thức Cramer. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của ma trận hệ số, kiểm tra khác không. Rồi thay lần lượt cột một, cột hai, cột ba bởi cột vế phải ba, sáu, năm để tính ba định thức nữa. Em dùng khai triển theo dòng một hoặc Sarrus tùy ý. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận hệ số và cột vế phải</span></div>$$A=\begin{pmatrix}2&-1&1\\1&1&1\\1&-1&2\end{pmatrix},\quad b=\begin{pmatrix}3\\6\\5\end{pmatrix}$$`,
            say: "Bước một, đọc dữ kiện. Ma trận A có dòng một là hai, trừ một, một. Dòng hai là một, một, một. Dòng ba là một, trừ một, hai. Cột bên trái là hệ số của x, cột giữa của y, cột phải của z. Cột vế phải b là ba, sáu, năm." },
          { html: R`<div class="step"><b class="n">2</b><span>$\det A$ — khai triển dòng 1 $(2,-1,1)$</span></div>$$\det A=2\begin{vmatrix}1&1\\-1&2\end{vmatrix}-(-1)\begin{vmatrix}1&1\\1&2\end{vmatrix}+1\begin{vmatrix}1&1\\1&-1\end{vmatrix}$$`,
            say: "Bước hai, định thức A, khai triển theo dòng một. Phần tử đầu là hai, dấu cộng, định thức con gồm một, một ở trên và trừ một, hai ở dưới. Phần tử thứ hai là trừ một, dấu trừ, định thức con gồm một, một và một, hai. Phần tử thứ ba là một, dấu cộng, định thức con gồm một, một và một, trừ một. Em để ý ta bỏ dòng một và bỏ cột tương ứng với từng phần tử." },
          { html: R`$$\begin{vmatrix}1&1\\-1&2\end{vmatrix}=1\cdot2-1\cdot(-1)=3$$$$\begin{vmatrix}1&1\\1&2\end{vmatrix}=1\cdot2-1\cdot1=1$$$$\begin{vmatrix}1&1\\1&-1\end{vmatrix}=1\cdot(-1)-1\cdot1=-2$$`,
            say: "Tính ba định thức cấp hai, mỗi cái là tích đường chéo chính trừ tích đường chéo phụ. Cái thứ nhất: một nhân hai trừ một nhân trừ một, bằng hai cộng một, bằng ba. Cái thứ hai: một nhân hai trừ một nhân một, bằng hai trừ một, bằng một. Cái thứ ba: một nhân trừ một trừ một nhân một, bằng trừ một trừ một, bằng trừ hai." },
          { html: R`$$\det A=2\cdot3+1\cdot1+1\cdot(-2)=6+1-2=5\neq0$$<div class="callout">$\det A\neq0$ ⇒ <b>hệ Cramer</b>, có nghiệm duy nhất.</div>`,
            say: "Thay vào: hai nhân ba, cộng một nhân một, cộng một nhân trừ hai. Số hạng thứ hai có hai dấu trừ, trừ trước dấu ngoặc và trừ của phần tử trừ một, nên thành cộng. Tổng: sáu cộng một trừ hai, bằng năm. Định thức A bằng năm, khác không, nên là hệ Cramer và có nghiệm duy nhất. Bây giờ ta sang ba định thức còn lại." },
          { html: R`<div class="step"><b class="n">3</b><span>$A_1$: thay <b>cột 1</b> bởi $b$</span></div>$$\det A_1=\begin{vmatrix}3&-1&1\\6&1&1\\5&-1&2\end{vmatrix}=3\begin{vmatrix}1&1\\-1&2\end{vmatrix}+\begin{vmatrix}6&1\\5&2\end{vmatrix}+\begin{vmatrix}6&1\\5&-1\end{vmatrix}$$`,
            say: "Bước ba, định thức A một: thay cột một của A bằng ba, sáu, năm, hai cột còn lại giữ nguyên. Khai triển theo dòng một, các phần tử là ba, trừ một, một. Số hạng thứ nhất là ba nhân định thức một, một, trừ một, hai. Số hạng thứ hai, phần tử trừ một với dấu trừ, thành cộng định thức sáu, một, năm, hai. Số hạng thứ ba là cộng định thức sáu, một, năm, trừ một." },
          { html: R`$$\det A_1=3\cdot3+7+(-11)=9+7-11=5$$<div class="callout">$\begin{vmatrix}6&1\\5&2\end{vmatrix}=12-5=7$; $\ \begin{vmatrix}6&1\\5&-1\end{vmatrix}=-6-5=-11$.</div><b>$x=\dfrac{5}{5}=1$</b>`,
            say: "Tính các định thức cấp hai. Sáu nhân hai trừ một nhân năm, bằng mười hai trừ năm, bằng bảy. Sáu nhân trừ một trừ một nhân năm, bằng trừ sáu trừ năm, bằng trừ mười một. Định thức đầu đã có là ba. Vậy định thức A một bằng ba nhân ba cộng bảy cộng trừ mười một, bằng chín cộng bảy trừ mười một, bằng năm. Suy ra x bằng năm chia năm, bằng một." },
          { html: R`<div class="step"><b class="n">4</b><span>$A_2$: thay <b>cột 2</b> bởi $b$</span></div>$$\det A_2=\begin{vmatrix}2&3&1\\1&6&1\\1&5&2\end{vmatrix}=2\begin{vmatrix}6&1\\5&2\end{vmatrix}-3\begin{vmatrix}1&1\\1&2\end{vmatrix}+\begin{vmatrix}1&6\\1&5\end{vmatrix}$$`,
            say: "Bước bốn, định thức A hai: thay cột hai bằng ba, sáu, năm. Dòng một giờ là hai, ba, một. Khai triển theo dòng một: số hạng đầu là hai nhân định thức sáu, một, năm, hai. Số hạng thứ hai là trừ ba nhân định thức một, một, một, hai. Số hạng thứ ba là cộng một nhân định thức một, sáu, một, năm. Cẩn thận: cột hai của A đã bị thay, nên các định thức con khác lần trước." },
          { html: R`$$\det A_2=2\cdot7-3\cdot1+(-1)=14-3-1=10$$<div class="callout">$\begin{vmatrix}1&6\\1&5\end{vmatrix}=5-6=-1$.</div><b>$y=\dfrac{10}{5}=2$</b>`,
            say: "Định thức sáu, một, năm, hai bằng bảy, như ở trên. Định thức một, một, một, hai bằng một. Định thức một, sáu, một, năm bằng năm trừ sáu, bằng trừ một. Vậy định thức A hai bằng hai nhân bảy, trừ ba nhân một, cộng trừ một, tức mười bốn trừ ba trừ một, bằng mười. Suy ra y bằng mười chia năm, bằng hai." },
          { html: R`<div class="step"><b class="n">5</b><span>$A_3$: thay <b>cột 3</b> bởi $b$</span></div>$$\det A_3=\begin{vmatrix}2&-1&3\\1&1&6\\1&-1&5\end{vmatrix}=2\begin{vmatrix}1&6\\-1&5\end{vmatrix}+\begin{vmatrix}1&6\\1&5\end{vmatrix}+3\begin{vmatrix}1&1\\1&-1\end{vmatrix}$$`,
            say: "Bước năm, định thức A ba: thay cột ba bằng ba, sáu, năm. Dòng một giờ là hai, trừ một, ba. Số hạng đầu: hai nhân định thức một, sáu, trừ một, năm. Số hạng thứ hai: phần tử trừ một với dấu trừ thành cộng, nhân định thức một, sáu, một, năm. Số hạng thứ ba: ba nhân định thức một, một, một, trừ một. Em có thể tận dụng định thức đã tính trước đó." },
          { html: R`$$\det A_3=2\cdot11+(-1)+3\cdot(-2)=22-1-6=15$$<div class="callout">$\begin{vmatrix}1&6\\-1&5\end{vmatrix}=5+6=11$.</div><b>$z=\dfrac{15}{5}=3$</b>`,
            say: "Định thức một, sáu, trừ một, năm bằng năm cộng sáu, bằng mười một. Định thức một, sáu, một, năm bằng trừ một, vừa tính ở trên. Định thức một, một, một, trừ một bằng trừ hai. Vậy định thức A ba bằng hai nhân mười một, cộng trừ một, cộng ba nhân trừ hai, tức hai mươi hai trừ một trừ sáu, bằng mười lăm. Suy ra z bằng mười lăm chia năm, bằng ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận &amp; thử lại</span>$x=\dfrac{\det A_1}{\det A}=1,\ y=\dfrac{\det A_2}{\det A}=2,\ z=\dfrac{\det A_3}{\det A}=3$<br>$2-2+3=3$ ✔ · $1+2+3=6$ ✔ · $1-2+6=5$ ✔</div>`,
            say: "Kết luận cách một. Hệ có nghiệm duy nhất x bằng một, y bằng hai, z bằng ba. Thử lại vào cả ba phương trình. Phương trình một: hai nhân một trừ hai cộng ba bằng ba, đúng. Phương trình hai: một cộng hai cộng ba bằng sáu, đúng. Phương trình ba: một trừ hai cộng hai nhân ba, bằng một trừ hai cộng sáu, bằng năm, đúng. Cách một mất khoảng tám phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Khử Gauss", title: "Biến đổi dòng ma trận mở rộng, dùng để kiểm (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đổi chỗ để trụ là $1$, khử cột 1 rồi cột 2 để về bậc thang, thế ngược.</div>`,
            say: "Cách hai, khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận mở rộng, đổi chỗ hai dòng cho trụ là một, khử các số bên dưới, rồi đưa về bậc thang và thế ngược. Cách này thầy muốn em dùng làm nháp trong ba phút để biết trước đáp số. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$\left(\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&-1&2&5\end{array}\right)\xrightarrow[D_3-D_1]{D_2-2D_1}\left(\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&-2&1&-1\end{array}\right)$$`,
            say: "Bước một. Đổi chỗ dòng một và dòng hai, rồi khử cột một: dòng hai trừ hai lần dòng một, dòng ba trừ dòng một. Dòng hai thành không, trừ ba, trừ một, trừ chín. Dòng ba thành không, trừ hai, một, trừ một." },
          { html: R`$$D_2-D_3:\ \left(\begin{array}{ccc|c}1&1&1&6\\0&-1&-2&-8\\0&-2&1&-1\end{array}\right)\xrightarrow{D_3-2D_2}\left(\begin{array}{ccc|c}1&1&1&6\\0&-1&-2&-8\\0&0&5&15\end{array}\right)$$`,
            say: "Bước hai. Để tránh phân số, lấy dòng hai trừ dòng ba, được trụ trừ một: dòng hai là không, trừ một, trừ hai, trừ tám. Rồi dòng ba trừ hai lần dòng hai, thành không, không, năm, mười lăm. Dạng bậc thang đã xong." },
          { html: R`$$5z=15\Rightarrow z=3;\quad -y-6=-8\Rightarrow y=2;\quad x+2+3=6\Rightarrow x=1$$<div class="callout">Trùng Cách 1. Cách 2 ≈ 3 phút — nhưng <b>không đủ</b> theo yêu cầu của đề.</div>`,
            say: "Thế ngược. Từ năm z bằng mười lăm, z bằng ba. Trừ y trừ sáu bằng trừ tám, suy ra y bằng hai. x cộng hai cộng ba bằng sáu, suy ra x bằng một. Trùng cách một. Cách hai chỉ khoảng ba phút, nhưng với đề này nó không thay thế được cách một, vì đề bắt buộc dùng Cramer." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Cộng trừ phương trình", title: "Nháp 1 phút để biết trước đáp số (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Hệ số của $y$: $-1,1,-1$. Cộng (1)+(2) và (2)+(3) để khử $y$.</div>`,
            say: "Cách ba, cộng trừ phương trình. Em hãy dừng video và thử làm theo cách này trước. Hệ số của y là trừ một, một, trừ một, nên cộng phương trình một với phương trình hai, rồi phương trình hai với phương trình ba để y biến mất. Giải hệ hai ẩn x và z.", wait: 60 },
          { html: R`$$(1)+(2):\ 3x+2z=9$$$$(2)+(3):\ 2x+3z=11$$`,
            say: "Cộng phương trình một với phương trình hai: ba x cộng hai z bằng chín. Cộng phương trình hai với phương trình ba: hai x cộng ba z bằng mười một. Y đã bị khử." },
          { html: R`$$9x+6z=27,\quad 4x+6z=22\;\Rightarrow\;5x=5$$$$x=1,\ z=3,\ y=6-1-3=2$$<div class="callout">Nháp ≈ 1 phút: biết trước nghiệm $(1,2,3)$.</div>`,
            say: "Nhân phương trình đầu với ba, phương trình sau với hai, được chín x cộng sáu z bằng hai mươi bảy, và bốn x cộng sáu z bằng hai mươi hai. Trừ vế theo vế: năm x bằng năm, x bằng một. Thế vào, z bằng ba. Lấy phương trình hai: y bằng sáu trừ một trừ ba, bằng hai. Chỉ khoảng một phút, và ta đã biết trước nghiệm. Đây là mẹo làm nháp rất hay." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Cramer</td><td>Ch. V §4.2</td><td>≈ 6–8 phút</td><td>Đề yêu cầu Cramer</td></tr><tr><td>2. Gauss</td><td>Ch. II</td><td>≈ 3 phút</td><td>Đề chỉ ghi “giải hệ”</td></tr><tr><td>3. Cộng trừ</td><td>THPT</td><td>≈ 2 phút</td><td>Có hệ số $\pm1$; để nháp</td></tr></table>`,
            say: "Bảng so sánh. Cách một, Cramer, mất sáu đến tám phút, dùng khi đề yêu cầu. Cách hai, khử Gauss, khoảng ba phút, dùng khi đề chỉ ghi giải hệ phương trình. Cách ba, cộng trừ, khoảng hai phút, dùng khi có hệ số một hoặc trừ một, và dùng để nháp. Em thấy chênh lệch thời gian là gấp bốn lần, nhưng điểm thi nằm ở cách một." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề ghi “bằng công thức Cramer” ⇒ <b>phải</b> trình bày Cách 1 với đủ 4 định thức. Nháp Cách 3 trong 1 phút để biết trước $(1,2,3)$ và nhận ra ngay $\det A_i$ nào tính sai.</div>`,
            say: "Cho bài này, cách tối ưu khi thi không phải là cách nhanh nhất, mà là cách đúng yêu cầu. Đề ghi bằng công thức Cramer nên em bắt buộc làm cách một với đủ bốn định thức. Nhưng trước đó dành một phút làm nháp cách ba. Biết trước đáp số là một, hai, ba, em sẽ dự đoán được định thức A một, A hai, A ba là năm, mười, mười lăm, và nhận ra ngay khi tính sai." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Đề nêu tên phương pháp ⇒ làm đúng phương pháp đó.<br>② Đề chỉ ghi “giải hệ” ⇒ Gauss hoặc cộng trừ.<br>③ $\det A=0$ ⇒ không dùng Cramer, khử Gauss.<br>④ Có thể nháp bằng cách nhanh để kiểm.</div>`,
            say: "Quy tắc chung. Một: đề nêu tên phương pháp thì phải làm đúng phương pháp đó. Hai: đề chỉ ghi giải hệ thì dùng cách nhanh nhất, khử Gauss hoặc cộng trừ. Ba: nếu định thức A bằng không thì không dùng được Cramer, phải khử Gauss. Bốn: luôn có thể làm nháp bằng cách nhanh để kiểm tra đáp số của cách bắt buộc." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Dự đoán: $\det A_i=\det A\cdot x_i$</span>Biết nghiệm $(1,2,3)$ ⇒ $\det A_1,\det A_2,\det A_3=5\cdot1,\,5\cdot2,\,5\cdot3=5,10,15$ ✔</div>`,
            say: "Mẹo thứ nhất. Từ công thức Cramer, định thức A i bằng định thức A nhân ẩn thứ i. Nếu đã biết nghiệm từ cách nháp, em dự đoán trước ba định thức bằng năm lần một, năm lần hai, năm lần ba, tức là năm, mười, mười lăm. Khi tính xong bốn định thức mà thấy khớp thì yên tâm. Nếu lệch, em biết ngay định thức nào cần tính lại." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm 10 giây: tổng các $\det A_i$</span>Phương trình 2 là $x+y+z=6$ ⇒ $\det A_1+\det A_2+\det A_3=6\det A$.<br>$5+10+15=30=6\cdot5$ ✔</div>`,
            say: "Mẹo thứ hai, kiểm trong mười giây, và không cần biết trước nghiệm. Phương trình hai có hệ số toàn một, nghĩa là x cộng y cộng z bằng sáu. Nên tổng ba định thức A i phải bằng sáu lần định thức A. Ở đây năm cộng mười cộng mười lăm là ba mươi, sáu nhân năm cũng ba mươi. Khớp. Mẹo này bắt được đa số lỗi tính toán." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm $\det A$ bằng khai triển dòng khác</span>Dòng 2 $(1,1,1)$, dấu $-\ +\ -$:$$\det A=-\begin{vmatrix}-1&1\\-1&2\end{vmatrix}+\begin{vmatrix}2&1\\1&2\end{vmatrix}-\begin{vmatrix}2&-1\\1&-1\end{vmatrix}=1+3+1=5$$</div>`,
            say: "Mẹo thứ ba, kiểm định thức A bằng khai triển theo một dòng khác, chọn dòng hai là một, một, một cho dễ. Dấu bàn cờ của dòng hai là trừ, cộng, trừ. Các định thức con: trừ một, một, trừ một, hai bằng trừ một; hai, một, một, hai bằng ba; hai, trừ một, một, trừ một bằng trừ một. Tổng: trừ trừ một, cộng ba, trừ trừ một, bằng một cộng ba cộng một, bằng năm. Khớp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên kiểm $\det A\neq0$ rồi mới chia.<br>• Thay <b>dòng</b> thay vì <b>cột</b>; hoặc thay nhầm cột $i$.<br>• Sai dấu ở số hạng thứ hai khi khai triển: $-(-1)\cdot\ldots=+\ldots$<br>• Chép công thức in ngược của giáo trình.</div>`,
            say: "Các bẫy hay gặp. Một: quên kiểm định thức A khác không rồi mới chia. Hai: thay dòng thay vì cột, hoặc thay nhầm cột, ví dụ thay cột hai khi tính A một. Ba: sai dấu ở số hạng thứ hai khi khai triển, vì phần tử trừ một cùng với dấu trừ của bàn cờ thành dấu cộng. Bốn: chép công thức bị in ngược trong giáo trình. Em kiểm bốn lỗi này trước khi nộp bài." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài bổ sung 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\det A=5,\ \det A_1=5,\ \det A_2=10,\ \det A_3=15$<br>$(x,y,z)=(1,2,3)$</div><div class="callout">Cramer ≈ 6–8 phút (bắt buộc theo đề) · Gauss ≈ 3 phút · cộng trừ ≈ 2 phút (nháp).</div>`,
            say: "Tóm tắt. Bốn định thức là năm, năm, mười, mười lăm, nên nghiệm là x bằng một, y bằng hai, z bằng ba. Cách một mất sáu đến tám phút và là cách đề yêu cầu. Cách hai khoảng ba phút, cách ba khoảng hai phút, hai cách sau dùng để nháp và kiểm tra." },
          { html: R`<div class="callout">🎯 Đề thi: ghi “bằng Cramer” ⇒ tính $\det A\neq0$, rồi <b>đủ</b> 3 định thức thay cột; $x_i=\det A_i/\det A$. Kiểm: $\det A_i=5x_i$ hoặc $\sum\det A_i=6\det A$. Thử lại vào hệ.</div>`,
            say: "Chiến lược thi. Đề ghi bằng Cramer thì làm theo ba bước: tính định thức A khác không, tính đủ ba định thức thay cột, rồi chia. Kiểm bằng cách dự đoán định thức A i bằng định thức A nhân ẩn, hoặc bằng tổng các định thức A i. Cuối cùng thử lại vào hệ. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
