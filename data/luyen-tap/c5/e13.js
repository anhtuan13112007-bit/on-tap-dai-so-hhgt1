/* Video giải bài — Chương 5, e13: Bài 13 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e13"] = {
    id: "g-e13", title: "Bài 13 — Tìm ma trận nghịch đảo của ba ma trận (cấp 2 và cấp 3)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 13 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm ma trận nghịch đảo của:<br>a) $\begin{pmatrix}0&1\\2&0\end{pmatrix}$<br>b) $\begin{pmatrix}1&1&2\\2&-1&3\\-1&4&0\end{pmatrix}$<br>c) $\begin{pmatrix}1&2&3\\1&-1&4\\1&1&2\end{pmatrix}$</div>`,
            say: "Chào em. Đây là video giải Bài mười ba của giáo trình, chương năm. Đề cho ba ma trận. Ý a là ma trận cấp hai: không, một; hai, không. Ý b là ma trận cấp ba: một, một, hai; hai, trừ một, ba; trừ một, bốn, không. Ý c cũng cấp ba: một, hai, ba; một, trừ một, bốn; một, một, hai. Yêu cầu: tìm ma trận nghịch đảo của từng ma trận. Thầy sẽ giải trọn cả ba ý, thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">a) cấp 2 — công thức gọn</span><span class="chip c2">b) cấp 3 — $\det$ nhỏ?</span><span class="chip c3">c) cấp 3 — $\det$ nhỏ?</span></div><div class="callout">Việc đầu tiên với mỗi ma trận: <b>tính $\det$</b>. Nếu $\det=0$ thì không có nghịch đảo.</div>`,
            say: "Thầy gạch chân. Ba ma trận có hai loại: một ma trận cấp hai và hai ma trận cấp ba. Với cấp hai ta có công thức rất gọn. Với cấp ba, việc đầu tiên là tính định thức xem nhỏ hay lớn, vì định thức quyết định cách chọn. Và với mỗi ma trận, điều đầu tiên phải làm là tính định thức: nếu định thức bằng không thì ma trận không có nghịch đảo, và mọi tính toán sau đó vô nghĩa." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 và quy tắc chọn cách", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10 — Ma trận ngược</span>Các bước: tính $\det A\neq0$ → bảng phần phụ $\tilde a_{ij}$ → <b>chuyển vị</b> → chia cho $\det A$ → kiểm $AA^{-1}=I$.</div><div class="chips"><span class="chip c1">Phụ hợp — Ch. V §4.1</span><span class="chip c2">Gauss–Jordan $(A\mid I)$ — Ch. II</span><span class="chip c3">Cấp 2: công thức / ánh xạ ngược</span></div>`,
            say: "Nhận diện. Bài này thuộc Dạng mười, ma trận ngược. Các cách là: ma trận phụ hợp của chương năm, mục bốn chấm một; khử Gauss Jordan của chương hai; và riêng ma trận cấp hai có thêm công thức gọn, hoặc nhìn ma trận như một ánh xạ rồi viết ánh xạ ngược. Ở video về Dạng mười, thầy đã giảng kỹ ma trận b với cả ba cách. Hôm nay ta giải trọn cả ba ý, và ý b sẽ đi nhanh hơn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chọn cách</span>$2\times2$ ⇒ luôn phụ hợp (công thức).<br>$3\times3$ ⇒ phụ hợp nếu $\det$ nhỏ; Gauss–Jordan nếu nhiều số 0.<br>Cấp $\ge4$ ⇒ Gauss–Jordan.</div>`,
            say: "Quy tắc chọn cách. Ma trận cấp hai: luôn dùng phụ hợp, tức công thức. Ma trận cấp ba: dùng phụ hợp nếu định thức nhỏ, còn nhiều số không thì Gauss Jordan. Cấp bốn trở lên: Gauss Jordan. Với bài này, ta sẽ thấy định thức của ý b bằng trừ một và của ý c bằng bốn, cả hai đều nhỏ, nên phụ hợp đều phù hợp. Riêng ý c, thầy sẽ làm thêm Gauss Jordan để em thấy hai cách ngang thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức", scenes: [
        { title: "Phụ hợp, công thức 2×2, Gauss–Jordan", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V Mệnh đề 4.1</span>$A$ khả nghịch $\iff\det A\neq0$; khi đó $A^{-1}=\dfrac1{\det A}\operatorname{adj}A$, với $\operatorname{adj}A={}^t(\tilde a_{ij})$, $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mệnh đề bốn chấm một. Ma trận vuông khả nghịch khi và chỉ khi định thức khác không, và khi đó nghịch đảo bằng một chia định thức, nhân ma trận phụ hợp. Ma trận phụ hợp là chuyển vị của bảng các phần phụ đại số a ngã i j, trong đó a ngã i j bằng trừ một mũ i cộng j nhân định thức của ma trận bỏ dòng i và cột j." },
          { html: R`<div class="box def"><span class="lbl">Trường hợp $2\times2$</span>$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$Đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia $\det$.</div>`,
            say: "Trường hợp riêng cấp hai. Nghịch đảo của ma trận a, b, c, d bằng một chia a d trừ b c, nhân ma trận d, trừ b, trừ c, a. Nói bằng lời: đổi chỗ hai phần tử đường chéo chính, đổi dấu hai phần tử đường chéo phụ, rồi chia cho định thức. Công thức này là trường hợp riêng của phụ hợp, vì phần phụ của ma trận cấp hai chỉ là các phần tử đơn lẻ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Gauss–Jordan</span>Khử $(A\mid I)\to(I\mid A^{-1})$ bằng các phép dòng: nhân dòng với $\lambda\neq0$; cộng bội dòng khác; đổi chỗ dòng.</div><div class="callout">Ma trận $A$ cấp 2 cũng là ánh xạ $u\mapsto Au$; $A^{-1}$ là ánh xạ ngược (Ch. IV).</div>`,
            say: "Lý thuyết thứ ba, chương hai, Gauss Jordan: ghép A với ma trận đơn vị, dùng các phép biến đổi dòng đưa khối bên trái về I thì khối bên phải là A nghịch đảo. Và một cách nhìn từ chương bốn: ma trận cấp hai là một ánh xạ tuyến tính biến vectơ u thành A u. Ma trận nghịch đảo chính là ánh xạ ngược, đưa vectơ về lại. Cách nhìn này giúp ta giải ý a trong vài giây." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: công thức 2×2", title: "Đổi chỗ, đổi dấu, chia cho định thức (≈ 1 phút)", scenes: [
        { title: "Ma trận cấp 2 bằng công thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ý a) $A=\begin{pmatrix}0&1\\2&0\end{pmatrix}$: dùng công thức $2\times2$. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý a, cách một: công thức cấp hai. Em hãy dừng video và thử làm theo cách này trước. Tính định thức, đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia cho định thức, rồi nhân thử A với kết quả để kiểm tra. Ma trận này có hai số không nên rất nhanh. Em làm xong thì bật lại để so sánh với thầy.", wait: 60 },
          { html: R`$$\det A=0\cdot0-1\cdot2=-2\neq0$$<div class="callout">Khác 0 ⇒ $A$ khả nghịch.</div>`,
            say: "Bước một, định thức. Phần tử đường chéo chính là không và không, tích bằng không. Phần tử đường chéo phụ là một và hai, tích bằng hai. Định thức bằng không trừ hai, bằng trừ hai, khác không, nên A khả nghịch." },
          { html: R`Ma trận $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ với $a=0,\ b=1,\ c=2,\ d=0$:$$\operatorname{adj}A=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=\begin{pmatrix}0&-1\\-2&0\end{pmatrix}$$`,
            say: "Bước hai, ma trận phụ hợp. Ở đây a bằng không, b bằng một, c bằng hai, d bằng không. Đổi chỗ a và d, vẫn là không và không. Đổi dấu b và c, được trừ một và trừ hai. Vậy adj A có dòng một là không, trừ một, dòng hai là trừ hai, không. Công thức cấp hai đã gồm sẵn phép chuyển vị, nên em không phải chuyển vị thêm lần nữa." },
          { html: R`$$A^{-1}=\frac1{-2}\begin{pmatrix}0&-1\\-2&0\end{pmatrix}=\begin{pmatrix}0&\tfrac12\\1&0\end{pmatrix}$$<div class="callout">Kiểm: dòng 1 $(0,1)$ × cột 1 $(0,1)$ $=1$; dòng 1 × cột 2 $(\tfrac12,0)$ $=0$ ✔.</div>`,
            say: "Bước ba, chia cho trừ hai. Dòng một: không chia trừ hai bằng không, trừ một chia trừ hai bằng một phần hai. Dòng hai: trừ hai chia trừ hai bằng một, không. Vậy A nghịch đảo là không, một phần hai; một, không. Kiểm tra: dòng một của A là không, một, nhân cột một là không, một, bằng một. Dòng một nhân cột hai là một phần hai, không, bằng không. Đúng, mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: nhìn ánh xạ ngược", title: "Viết ánh xạ ngược, 30 giây", scenes: [
        { title: "Ánh xạ ngược của (u, v) → (v, 2u)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$A\binom uv=\binom{?}{?}$. Nếu $(p,q)$ là kết quả, hãy rút ngược $(u,v)$ theo $(p,q)$. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý a, cách hai, nhìn ánh xạ ngược. Em hãy dừng video và thử làm theo cách này trước. Viết A nhân vectơ u, v ra hai tọa độ, gọi hai tọa độ đó là p và q, rồi rút ngược u và v theo p và q. Hệ số của p và q chính là các phần tử của A nghịch đảo.", wait: 60 },
          { html: R`$$A\binom uv=\binom{0\cdot u+1\cdot v}{2u+0\cdot v}=\binom v{2u}$$<div class="callout">Ánh xạ: lấy $v$ làm tọa độ trên, $2u$ làm tọa độ dưới.</div>`,
            say: "Nhân A với vectơ u, v: tọa độ trên bằng không nhân u cộng một nhân v, bằng v. Tọa độ dưới bằng hai nhân u cộng không nhân v, bằng hai u. Vậy A biến cặp u, v thành cặp v, hai u: nó đổi chỗ hai tọa độ, và nhân tọa độ đang đứng dưới với hai." },
          { html: R`Cho $\binom pq=\binom v{2u}$ ⇒ $v=p,\ u=\dfrac q2$:$$A^{-1}\binom pq=\binom{q/2}{p}\ \Rightarrow\ A^{-1}=\begin{pmatrix}0&\frac12\\1&0\end{pmatrix}$$`,
            say: "Rút ngược. Cho p bằng v và q bằng hai u. Vậy v bằng p, và u bằng q chia hai. Ánh xạ ngược biến cặp p, q thành cặp q chia hai, p. Đọc hệ số: tọa độ trên bằng không nhân p cộng một phần hai nhân q; tọa độ dưới bằng một nhân p cộng không nhân q. Ma trận là không, một phần hai; một, không, trùng cách một." },
          { html: R`<div class="box sum"><span class="lbl">Mẹo: ma trận “chéo phụ”</span>$$\begin{pmatrix}0&a\\b&0\end{pmatrix}^{-1}=\begin{pmatrix}0&\frac1b\\\frac1a&0\end{pmatrix}$$Đổi chỗ $a,b$ rồi lấy nghịch đảo từng số.</div>`,
            say: "Tổng quát thành một mẹo. Ma trận cấp hai có hai số không ở đường chéo chính, hai số a và b ở đường chéo phụ, thì nghịch đảo cũng có hai số không ở đường chéo chính, còn đường chéo phụ là một chia b và một chia a, vị trí đổi chỗ cho nhau. Với a bằng một và b bằng hai ta ra ngay không, một phần hai; một, không. Cách này chỉ mất ba mươi giây." }
        ]}
      ]},

      /* ================= Ý b) ================= */
      { sec: "Ý b) — Phụ hợp", title: "Ma trận cấp 3 có det = −1 (≈ 5 phút)", scenes: [
        { title: "Định thức và 9 phần phụ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ý b) $A=\begin{pmatrix}1&1&2\\2&-1&3\\-1&4&0\end{pmatrix}$: tính $\det A$, 9 phần phụ, chuyển vị, chia cho $\det A$. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý b, bằng phụ hợp. Em hãy dừng video và thử làm theo cách này trước. Tính định thức, lập chín phần phụ đại số có dấu bàn cờ, chuyển vị và chia cho định thức. Ma trận này có định thức bằng trừ một, nên nếu em tính đúng thì kết quả toàn số nguyên. Em làm xong rồi hãy bật lại để đối chiếu từng bước.", wait: 90 },
          { html: R`Sarrus: tích xuôi $=0-3+16=13$, tích ngược $=2+12+0=14$.$$\det A=13-14=-1\neq0$$<div class="callout">$\det=-1$ ⇒ $A^{-1}=-\operatorname{adj}A$, toàn số nguyên.</div>`,
            say: "Định thức bằng Sarrus. Ba tích xuôi: một nhân trừ một nhân không bằng không; một nhân ba nhân trừ một bằng trừ ba; hai nhân hai nhân bốn bằng mười sáu; tổng mười ba. Ba tích ngược: hai nhân trừ một nhân trừ một bằng hai; một nhân ba nhân bốn bằng mười hai; một nhân hai nhân không bằng không; tổng mười bốn. Định thức mười ba trừ mười bốn bằng trừ một, khác không, nên A khả nghịch." },
          { html: R`Hàng 1:$$\tilde a_{11}=+\begin{vmatrix}-1&3\\4&0\end{vmatrix}=-12$$$$\tilde a_{12}=-\begin{vmatrix}2&3\\-1&0\end{vmatrix}=-3$$$$\tilde a_{13}=+\begin{vmatrix}2&-1\\-1&4\end{vmatrix}=7$$`,
            say: "Hàng một của bảng phần phụ. Phần phụ một một: bỏ dòng một, cột một, định thức trừ một nhân không trừ ba nhân bốn bằng trừ mười hai, dấu cộng. Phần phụ một hai: bỏ dòng một, cột hai, định thức hai nhân không trừ ba nhân trừ một bằng ba, dấu trừ nên bằng trừ ba. Phần phụ một ba: định thức hai nhân bốn trừ trừ một nhân trừ một bằng tám trừ một bằng bảy, dấu cộng." },
          { html: R`Hàng 2:$$\tilde a_{21}=-\begin{vmatrix}1&2\\4&0\end{vmatrix}=8$$$$\tilde a_{22}=+\begin{vmatrix}1&2\\-1&0\end{vmatrix}=2$$$$\tilde a_{23}=-\begin{vmatrix}1&1\\-1&4\end{vmatrix}=-5$$`,
            say: "Hàng hai. Phần phụ hai một: bỏ dòng hai, cột một, định thức một nhân không trừ hai nhân bốn bằng trừ tám, dấu trừ nên bằng tám. Phần phụ hai hai: định thức một nhân không trừ hai nhân trừ một bằng hai, dấu cộng. Phần phụ hai ba: định thức một nhân bốn trừ một nhân trừ một bằng năm, dấu trừ nên bằng trừ năm." },
          { html: R`Hàng 3:$$\tilde a_{31}=+\begin{vmatrix}1&2\\-1&3\end{vmatrix}=5$$$$\tilde a_{32}=-\begin{vmatrix}1&2\\2&3\end{vmatrix}=1$$$$\tilde a_{33}=+\begin{vmatrix}1&1\\2&-1\end{vmatrix}=-3$$`,
            say: "Hàng ba. Phần phụ ba một: định thức một nhân ba trừ hai nhân trừ một bằng năm, dấu cộng. Phần phụ ba hai: định thức một nhân ba trừ hai nhân hai bằng trừ một, dấu trừ nên bằng một. Phần phụ ba ba: định thức một nhân trừ một trừ một nhân hai bằng trừ ba, dấu cộng. Vậy ta có đủ chín phần phụ." }
        ]},
        { title: "Chuyển vị, chia, kiểm", kind: "practice", steps: [
          { html: R`$$(\tilde a_{ij})=\begin{pmatrix}-12&-3&7\\8&2&-5\\5&1&-3\end{pmatrix}$$$$\operatorname{adj}A=\begin{pmatrix}-12&8&5\\-3&2&1\\7&-5&-3\end{pmatrix}$$`,
            say: "Bảng phần phụ có dòng một là trừ mười hai, trừ ba, bảy; dòng hai là tám, hai, trừ năm; dòng ba là năm, một, trừ ba. Chuyển vị, nghĩa là dòng thành cột: ma trận phụ hợp có dòng một là trừ mười hai, tám, năm; dòng hai là trừ ba, hai, một; dòng ba là bảy, trừ năm, trừ ba. Đây là chỗ dễ quên chuyển vị nhất." },
          { html: R`$$A^{-1}=\frac1{-1}\operatorname{adj}A=\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$$<div class="callout">Kiểm: dòng 3 $(-1,4,0)$ × cột 3 $(-5,-1,3)$ $=5-4+0=1$ ✔; dòng 2 × cột 3: $-10+1+9=0$ ✔.</div>`,
            say: "Chia cho trừ một, tức đổi dấu tất cả. A nghịch đảo có dòng một là mười hai, trừ tám, trừ năm; dòng hai là ba, trừ hai, trừ một; dòng ba là trừ bảy, năm, ba. Kiểm tra hai ô: dòng ba của A là trừ một, bốn, không, nhân cột ba là trừ năm, trừ một, ba: năm trừ bốn cộng không bằng một, đúng. Dòng hai là hai, trừ một, ba, nhân cột ba: trừ mười cộng một cộng chín bằng không, đúng." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1: phụ hợp", title: "Ma trận cấp 3 có det = 4, đưa 1/4 ra ngoài (≈ 6 phút)", scenes: [
        { title: "Định thức và 9 phần phụ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ý c) $A=\begin{pmatrix}1&2&3\\1&-1&4\\1&1&2\end{pmatrix}$: định thức, 9 phần phụ, chuyển vị. Chú ý: $\det=4$, kết quả có $\frac14$ — hãy <b>đưa $\frac14$ ra ngoài</b>. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý c, cách một, phụ hợp. Em hãy dừng video và thử làm theo cách này trước. Tính định thức, chín phần phụ, chuyển vị. Lần này định thức bằng bốn, nên kết quả có hệ số một phần tư. Lời khuyên của thầy: đừng nhân một phần tư vào từng ô, mà viết một phần tư ra ngoài dấu ngoặc ma trận, đỡ sai và đỡ mất thời gian.", wait: 90 },
          { html: R`Sarrus: tích xuôi $=1\cdot(-1)\cdot2+2\cdot4\cdot1+3\cdot1\cdot1=-2+8+3=9$.<br>Tích ngược $=3\cdot(-1)\cdot1+1\cdot4\cdot1+2\cdot1\cdot2=-3+4+4=5$.$$\det A=9-5=4$$`,
            say: "Định thức bằng Sarrus. Tích xuôi: một nhân trừ một nhân hai bằng trừ hai; hai nhân bốn nhân một bằng tám; ba nhân một nhân một bằng ba; tổng chín. Tích ngược: ba nhân trừ một nhân một bằng trừ ba; một nhân bốn nhân một bằng bốn; hai nhân một nhân hai bằng bốn; tổng năm. Định thức chín trừ năm bằng bốn, khác không, nên A khả nghịch." },
          { html: R`Hàng 1:$$\tilde a_{11}=+\begin{vmatrix}-1&4\\1&2\end{vmatrix}=-6$$$$\tilde a_{12}=-\begin{vmatrix}1&4\\1&2\end{vmatrix}=2$$$$\tilde a_{13}=+\begin{vmatrix}1&-1\\1&1\end{vmatrix}=2$$`,
            say: "Hàng một của bảng. Phần phụ một một: bỏ dòng một, cột một, định thức trừ một nhân hai trừ bốn nhân một bằng trừ sáu, dấu cộng. Phần phụ một hai: định thức một nhân hai trừ bốn nhân một bằng trừ hai, dấu trừ nên bằng hai. Phần phụ một ba: định thức một nhân một trừ trừ một nhân một bằng hai, dấu cộng." },
          { html: R`Hàng 2:$$\tilde a_{21}=-\begin{vmatrix}2&3\\1&2\end{vmatrix}=-1$$$$\tilde a_{22}=+\begin{vmatrix}1&3\\1&2\end{vmatrix}=-1$$$$\tilde a_{23}=-\begin{vmatrix}1&2\\1&1\end{vmatrix}=1$$`,
            say: "Hàng hai. Phần phụ hai một: bỏ dòng hai, cột một, định thức hai nhân hai trừ ba nhân một bằng một, dấu trừ nên bằng trừ một. Phần phụ hai hai: định thức một nhân hai trừ ba nhân một bằng trừ một, dấu cộng. Phần phụ hai ba: định thức một nhân một trừ hai nhân một bằng trừ một, dấu trừ nên bằng một." },
          { html: R`Hàng 3:$$\tilde a_{31}=+\begin{vmatrix}2&3\\-1&4\end{vmatrix}=11$$$$\tilde a_{32}=-\begin{vmatrix}1&3\\1&4\end{vmatrix}=-1$$$$\tilde a_{33}=+\begin{vmatrix}1&2\\1&-1\end{vmatrix}=-3$$`,
            say: "Hàng ba. Phần phụ ba một: định thức hai nhân bốn trừ ba nhân trừ một bằng tám cộng ba bằng mười một, dấu cộng. Phần phụ ba hai: định thức một nhân bốn trừ ba nhân một bằng một, dấu trừ nên bằng trừ một. Phần phụ ba ba: định thức một nhân trừ một trừ hai nhân một bằng trừ ba, dấu cộng. Đủ chín phần phụ." },
          { html: R`$$(\tilde a_{ij})=\begin{pmatrix}-6&2&2\\-1&-1&1\\11&-1&-3\end{pmatrix}$$<div class="callout">Kiểm $\det$: $1\cdot(-6)+2\cdot2+3\cdot2=4$ ✔ (dòng 1 × phần phụ dòng 1).</div>`,
            say: "Bảng phần phụ: dòng một trừ sáu, hai, hai; dòng hai trừ một, trừ một, một; dòng ba mười một, trừ một, trừ ba. Kiểm tra định thức lần hai bằng khai triển dòng một: một nhân trừ sáu, cộng hai nhân hai, cộng ba nhân hai, bằng trừ sáu cộng bốn cộng sáu bằng bốn. Trùng với Sarrus, nên dòng một chắc đúng." },
          { html: R`$$\operatorname{adj}A=\begin{pmatrix}-6&-1&11\\2&-1&-1\\2&1&-3\end{pmatrix}$$$$A^{-1}=\frac14\begin{pmatrix}-6&-1&11\\2&-1&-1\\2&1&-3\end{pmatrix}$$`,
            say: "Chuyển vị: dòng một của bảng thành cột một. Ma trận phụ hợp có dòng một là trừ sáu, trừ một, mười một; dòng hai là hai, trừ một, trừ một; dòng ba là hai, một, trừ ba. Rồi nhân với một phần tư của định thức, giữ một phần tư ở ngoài. Không nên nhân vào, vì trừ sáu chia bốn là trừ ba phần hai, dễ nhầm." },
          { html: R`Dòng 1 × cột 1: $\frac14(1\cdot(-6)+2\cdot2+3\cdot2)=1$ ✔<br>Dòng 2 × cột 3: $\frac14(1\cdot11+(-1)(-1)+4\cdot(-3))=0$ ✔<br>Dòng 3 × cột 2: $\frac14(-1+(-1)+2)=0$ ✔`,
            say: "Kiểm tra ba ô. Dòng một của A nhân cột một: một phần tư của trừ sáu cộng bốn cộng sáu, bằng một. Dòng hai là một, trừ một, bốn, nhân cột ba là mười một, trừ một, trừ ba: một phần tư của mười một cộng một trừ mười hai bằng không. Dòng ba là một, một, hai, nhân cột hai là trừ một, trừ một, một: một phần tư của trừ một trừ một cộng hai bằng không. Cả ba đều đúng." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 2 ================= */
      { sec: "Ý c) — Cách 2: Gauss–Jordan", title: "Khử (A | I), phân số dồn về cuối (≈ 6 phút)", scenes: [
        { title: "Khử Gauss–Jordan cho ý c", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ý c) khử $(A\mid I)\to(I\mid A^{-1})$. Cột 1 đã có trụ $1$. Em <b>dừng video</b> và thử, chú ý chọn trụ cột 2 sao cho không sinh phân số sớm.</div>`,
            say: "Ý c, cách hai, Gauss Jordan. Em hãy dừng video và thử làm theo cách này trước. Cột một đã có trụ bằng một ở dòng một, nên khử cột một rất dễ. Ở cột hai, hãy chọn trụ cho khéo, bằng một hoặc trừ một nếu có, để không phải chia ra phân số quá sớm. Em làm xong thì so với thầy nhé.", wait: 90 },
          { html: R`<div class="step"><b class="n">D1</b><span>$(1,2,3\mid1,0,0)$</span></div><div class="step"><b class="n">D2</b><span>$(1,-1,4\mid0,1,0)$</span></div><div class="step"><b class="n">D3</b><span>$(1,1,2\mid0,0,1)$</span></div>`,
            say: "Ghép A với ma trận đơn vị. Dòng một: một, hai, ba, và một, không, không. Dòng hai: một, trừ một, bốn, và không, một, không. Dòng ba: một, một, hai, và không, không, một. Cột một có ba số một liên tiếp, nên ta dùng dòng một làm trụ, trừ nó khỏi hai dòng còn lại." },
          { html: R`$D_2\to D_2-D_1,\quad D_3\to D_3-D_1$:<div class="step"><b class="n">D2</b><span>$(0,-3,1\mid-1,1,0)$</span></div><div class="step"><b class="n">D3</b><span>$(0,-1,-1\mid-1,0,1)$</span></div>`,
            say: "Bước một, khử cột một. Dòng hai trừ dòng một: một trừ một bằng không, trừ một trừ hai bằng trừ ba, bốn trừ ba bằng một; khối phải: không trừ một bằng trừ một, một trừ không bằng một, không. Dòng ba trừ dòng một: không, một trừ hai bằng trừ một, hai trừ ba bằng trừ một; khối phải: trừ một, không, một." },
          { html: R`Đổi chỗ $D_2\leftrightarrow D_3$ rồi $D_2\to-D_2$:<div class="step"><b class="n">D2</b><span>$(0,1,1\mid1,0,-1)$</span></div><div class="step"><b class="n">D3</b><span>$(0,-3,1\mid-1,1,0)$</span></div>`,
            say: "Hai trụ cột hai là trừ ba và trừ một. Ta chọn dòng ba làm trụ vì trừ một chia ra số nguyên. Đổi chỗ dòng hai và dòng ba, rồi đổi dấu dòng hai mới: không, một, một, và một, không, trừ một. Dòng ba lúc này là dòng hai cũ: không, trừ ba, một, và trừ một, một, không. Tránh được phép chia cho trừ ba." },
          { html: R`$D_1\to D_1-2D_2,\quad D_3\to D_3+3D_2$:<div class="step"><b class="n">D1</b><span>$(1,0,1\mid-1,0,2)$</span></div><div class="step"><b class="n">D3</b><span>$(0,0,4\mid2,1,-3)$</span></div>`,
            say: "Bước ba, khử cột hai. Dòng một trừ hai lần dòng hai: một, không, ba trừ hai bằng một; khối phải: một trừ hai bằng trừ một, không, không cộng hai bằng hai. Dòng ba cộng ba lần dòng hai: không, trừ ba cộng ba bằng không, một cộng ba bằng bốn; khối phải: trừ một cộng ba bằng hai, một, và không trừ ba bằng trừ ba." },
          { html: R`$D_3\to\frac14D_3$:$$(0,0,1\mid\tfrac12,\tfrac14,-\tfrac34)$$<div class="callout">Phân số chỉ xuất hiện ở bước này — đây là chỗ dễ sai.</div>`,
            say: "Bước bốn, chia dòng ba cho bốn: không, không, một, và một nửa, một phần tư, trừ ba phần tư. Em để ý, phân số lần đầu xuất hiện ở đây, vì định thức bằng bốn. Nếu không muốn có phân số giữa chừng, em có thể giữ dòng ba là không, không, bốn, và hai, một, trừ ba, rồi dùng bốn lần các dòng kia để khử. Nhưng chia luôn thường nhanh hơn." },
          { html: R`$D_2\to D_2-D_3,\quad D_1\to D_1-D_3$:<div class="step"><b class="n">D2</b><span>$(0,1,0\mid\tfrac12,-\tfrac14,-\tfrac14)$</span></div><div class="step"><b class="n">D1</b><span>$(1,0,0\mid-\tfrac32,-\tfrac14,\tfrac{11}4)$</span></div>`,
            say: "Bước năm, khử cột ba. Dòng hai trừ dòng ba: khối phải là một trừ một nửa bằng một nửa; không trừ một phần tư bằng trừ một phần tư; trừ một cộng ba phần tư bằng trừ một phần tư. Dòng một trừ dòng ba: trừ một trừ một nửa bằng trừ ba phần hai; không trừ một phần tư bằng trừ một phần tư; hai cộng ba phần tư bằng mười một phần tư." },
          { html: R`$$A^{-1}=\begin{pmatrix}-\tfrac32&-\tfrac14&\tfrac{11}4\\\tfrac12&-\tfrac14&-\tfrac14\\\tfrac12&\tfrac14&-\tfrac34\end{pmatrix}=\frac14\begin{pmatrix}-6&-1&11\\2&-1&-1\\2&1&-3\end{pmatrix}$$<div class="callout">✔ Trùng Cách 1: đưa $\frac14$ ra ngoài để dễ đối chiếu.</div>`,
            say: "Ba dòng cuối của khối phải: dòng một là trừ ba phần hai, trừ một phần tư, mười một phần tư; dòng hai là một nửa, trừ một phần tư, trừ một phần tư; dòng ba là một nửa, một phần tư, trừ ba phần tư. Đưa một phần tư ra ngoài: dòng một là trừ sáu, trừ một, mười một; dòng hai là hai, trừ một, trừ một; dòng ba là hai, một, trừ ba. Hoàn toàn trùng cách một. Mất khoảng sáu phút, ngang cách phụ hợp." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a) Công thức $2\times2$</td><td>V §4.1</td><td>≈ 1 phút</td><td>mọi cấp 2</td></tr><tr><td>a) Ánh xạ ngược</td><td>II · IV</td><td>≈ 30 giây</td><td>ma trận chéo phụ</td></tr><tr><td>b), c) Phụ hợp</td><td>V §4.1</td><td>≈ 6 phút/ý</td><td>$\det$ nhỏ</td></tr><tr><td>c) Gauss–Jordan</td><td>II</td><td>≈ 7 phút/ý</td><td>nhiều số 0, cấp $\ge4$</td></tr></table>`,
            say: "Bảng so sánh. Ý a, công thức cấp hai khoảng một phút, nhìn ánh xạ ngược thì chỉ ba mươi giây. Ý b và ý c, phụ hợp ở chương năm khoảng sáu phút mỗi ý. Gauss Jordan ở chương hai khoảng bảy phút mỗi ý, ngang nhau, và nên dùng khi ma trận nhiều số không hoặc cấp bốn trở lên. Với bài này định thức nhỏ nên hai cách xấp xỉ bằng nhau về thời gian." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) công thức $2\times2$ hoặc nhìn ánh xạ (vài giây).<br>b), c) <b>phụ hợp</b>: $\det$ là $-1$ và $4$, 9 định thức cấp 2 toàn số nguyên. Với c), đưa $\frac14$ ra ngoài, không nhân vào.</div>`,
            say: "Cho bài này, thầy chọn như sau. Ý a: công thức cấp hai, hoặc nhìn ánh xạ ngược, chỉ vài giây. Ý b và ý c: phụ hợp, vì định thức là trừ một và bốn, chín định thức cấp hai đều toàn số nguyên nhỏ, ít sai. Với ý c, nhớ đưa một phần tư ra ngoài, không nhân vào. Gauss Jordan cũng làm được với ngang thời gian, nên nếu em thạo Gauss Jordan hơn thì cứ dùng, miễn là kiểm tra lại." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① $2\times2$ ⇒ luôn phụ hợp (công thức).<br>② $3\times3$ ⇒ phụ hợp khi $\det$ nhỏ; nhiều số 0 ⇒ Gauss–Jordan.<br>③ Cấp $\ge4$ ⇒ Gauss–Jordan.<br>④ Có sin, cos, tham số ⇒ phụ hợp.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: cấp hai, luôn dùng công thức phụ hợp. Hai: cấp ba, nhìn định thức; nhỏ thì phụ hợp, còn nhiều số không thì Gauss Jordan. Ba: cấp bốn trở lên, Gauss Jordan. Bốn: ma trận có tham số hoặc hàm lượng giác thì ưu tiên phụ hợp, vì chỉ chia một lần cho định thức ở cuối, không phải xét trường hợp giữa chừng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>b) $\det=-1$ ⇒ $A^{-1}=-\operatorname{adj}A$, <b>toàn số nguyên</b>.<br>c) $\det=4$ ⇒ có $\frac14$ ra ngoài; ra phân số khác là sai.<br>Chéo phụ $\begin{pmatrix}0&a\\b&0\end{pmatrix}^{-1}=\begin{pmatrix}0&\frac1b\\\frac1a&0\end{pmatrix}$.</div>`,
            say: "Mẹo nhìn nhanh. Một: ở ý b, định thức bằng trừ một, nên nghịch đảo bằng trừ adj A, toàn số nguyên. Nếu em ra phân số thì chắc đã sai. Hai: ở ý c, định thức bằng bốn, nên kết quả là một phần tư nhân một ma trận nguyên, ra phân số khác như một phần ba hay một phần hai thì sai. Ba: ma trận cấp hai chéo phụ thì viết ngay nghịch đảo chéo phụ, đổi chỗ hai số rồi lấy nghịch đảo từng số." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 30 giây</span>Một dòng × một cột. Ví dụ b): dòng 1 $(1,1,2)$ × cột 1 $(12,3,-7)$ $=12+3-14=1$ ✔.<br>Ví dụ c): dòng 1 × cột 1 $\frac14(-6,2,2)$: $\frac14(-6+4+6)=1$ ✔.</div>`,
            say: "Cách thử lại ba mươi giây: nhân một dòng của A với một cột của A nghịch đảo. Ở ý b, dòng một là một, một, hai, nhân cột một của nghịch đảo là mười hai, ba, trừ bảy: mười hai cộng ba trừ mười bốn bằng một. Ở ý c, dòng một là một, hai, ba, nhân cột một là một phần tư của trừ sáu, hai, hai: một phần tư của trừ sáu cộng bốn cộng sáu bằng một. Nên thử cả một ô ngoài đường chéo để bắt lỗi dấu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — quên chuyển vị</span>Ý b) bảng phần phụ <b>không đối xứng</b> (có $\tilde a_{12}=-3\neq\tilde a_{21}=8$): quên chuyển vị sai ngay, lộ khi nhân thử.</div><div class="box warn"><span class="lbl">Bẫy 2 — dấu bàn cờ</span>Bốn ô $(1,2),(2,1),(2,3),(3,2)$ mang dấu $-$.</div>`,
            say: "Bẫy thứ nhất, và là lỗi hay gặp nhất: quên chuyển vị. Ở ý b, bảng phần phụ không đối xứng, vì phần phụ một hai bằng trừ ba, còn phần phụ hai một bằng tám. Nên nếu quên chuyển vị, kết quả sẽ sai và lộ ngay khi nhân thử. Bẫy thứ hai: dấu bàn cờ, bốn ô dòng một cột hai, dòng hai cột một, dòng hai cột ba, dòng ba cột hai mang dấu trừ. Quên dấu ở đó là lỗi phổ biến thứ hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — nhân $\frac14$ vào từng ô</span>Dễ ra $-\tfrac32$ thành $-6$ hay $-1.5$ lẫn lộn. Đưa $\frac14$ ra ngoài.</div><div class="callout">Gauss–Jordan: mọi phép dòng phải làm trên <b>cả hai khối</b> của $(A\mid I)$.</div>`,
            say: "Bẫy thứ ba: khi định thức bằng bốn, đừng nhân một phần tư vào từng ô. Em sẽ ghi trừ sáu chia bốn thành trừ ba phần hai, rồi quên mất ô khác, dễ sai. Giữ một phần tư ngoài ngoặc, so khớp với đáp án dạng nguyên dễ hơn. Nếu em dùng Gauss Jordan, nhớ mỗi phép biến đổi dòng phải áp dụng lên cả hai khối của ma trận ghép, quên một khối là sai cả kết quả." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 13", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $\begin{pmatrix}0&\frac12\\1&0\end{pmatrix}$<br>b) $\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$<br>c) $\frac14\begin{pmatrix}-6&-1&11\\2&-1&-1\\2&1&-3\end{pmatrix}$</div>`,
            say: "Tóm tắt Bài mười ba. Ý a: không, một phần hai; một, không. Ý b: định thức trừ một, nghịch đảo có dòng một là mười hai, trừ tám, trừ năm; dòng hai là ba, trừ hai, trừ một; dòng ba là trừ bảy, năm, ba. Ý c: định thức bốn, nghịch đảo bằng một phần tư nhân ma trận có dòng một là trừ sáu, trừ một, mười một; dòng hai là hai, trừ một, trừ một; dòng ba là hai, một, trừ ba." },
          { html: R`<div class="callout">🎯 Đề thi: cấp 2 ⇒ công thức; cấp 3 ⇒ nhìn $\det$ và số 0 rồi chọn phụ hợp hoặc Gauss–Jordan. Nhớ <b>chuyển vị</b>, dấu bàn cờ, đưa $\frac1{\det}$ ra ngoài, kiểm một dòng × một cột.</div>`,
            say: "Chiến lược thi. Gặp bài tìm ma trận nghịch đảo: cấp hai dùng công thức ngay, cấp ba nhìn định thức và số không rồi chọn phụ hợp hoặc Gauss Jordan. Luôn nhớ chuyển vị, dấu bàn cờ, giữ một chia định thức ở ngoài ngoặc, và kiểm tra bằng một dòng nhân một cột. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
