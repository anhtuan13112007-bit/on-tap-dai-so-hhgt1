/* Video giải bài — Chương 1, e4: Bài 4 — Giáo trình (điều kiện để hai đường thẳng song song) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e4"] = {
    id: "g-e4", title: "Bài 4 — Điều kiện của a, b để hai đường thẳng cùng tham số theo z song song", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 4 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Định điều kiện cho $a,b\in\mathbb R$ để hai đường thẳng sau song song:$$D:\begin{cases}x=2z+1\\y=az-2\end{cases}$$$$D':\begin{cases}x=bz-3\\y=4z+1\end{cases}$$</div>`,
            say: "Chào em. Đây là video bài bốn, chương một. Cho hai đường thẳng. Đường thẳng D có x bằng hai z cộng một, y bằng a z trừ hai. Đường thẳng D phẩy có x bằng b z trừ ba, y bằng bốn z cộng một. Hãy tìm điều kiện của a và b để hai đường thẳng này song song." },
          { html: R`<div class="chips"><span class="chip c1">Hai đường, cùng viết theo $z$</span><span class="chip c2">Hai tham số $a,b$</span><span class="chip c3">Yêu cầu: song song</span></div><div class="callout">Hai ẩn $a,b$ ⇒ đáp số là một <b>cặp giá trị</b>. “Song song” còn đòi hỏi <b>không trùng nhau</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: cả hai đường đều được cho theo biến z, x và y viết theo z. Hai: có hai tham số a và b, nên đáp số sẽ là một cặp giá trị của a và b. Ba: đề hỏi song song. Trong giáo trình, song song nghĩa là cùng phương và không trùng nhau, nên cuối bài em phải kiểm thêm điều kiện không trùng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — vị trí tương đối hai đường thẳng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: vị trí tương đối, tham số</span><span class="chip c2">Hai đường thẳng</span><span class="chip c3">Hỏi “song song”</span></div><div class="callout">Hai đường: xét $\vec v_1\times\vec v_2$ trước (cùng phương?), rồi mới xét (trùng hay không).</div>`,
            say: "Nhận diện. Đây là dạng tám: vị trí tương đối, điều kiện tham số. Cụ thể là vị trí hai đường thẳng. Với hai đường, bước đầu tiên luôn là hỏi hai vector chỉ phương có cùng phương không. Nếu cùng phương thì mới tới câu hỏi tiếp theo: hai đường trùng nhau hay song song thật sự. Bài này hỏi đúng tình huống đó." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: chỉ phương tỉ lệ + một điểm — Ch. I §4.3</span></div><div class="chips"><span class="chip c2">Cách 2: $\vec v\times\vec v'=\vec O$ — Ch. I §3.6</span></div><div class="chips"><span class="chip c3">Cách 3: so hệ số của $z$ — Ch. I §4.1</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: đặt z bằng t để đọc chỉ phương và một điểm, rồi cho hai chỉ phương tỉ lệ và kiểm điểm không chung. Cách hai: dùng tích hữu hướng của hai chỉ phương bằng vector không, thuộc mục ba chấm sáu. Cách ba: so sánh trực tiếp hệ số của z, đọc ngay từ đề. Em sẽ thấy cách ba nhanh nhất, nhưng cách một và hai giúp em hiểu vì sao." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Chỉ phương, song song, tích hữu hướng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. I §4.1 — đường dạng “theo $z$”</span>$\begin{cases}x=\alpha z+\beta\\y=\gamma z+\delta\end{cases}$ Đặt $z=t$: điểm $(\beta,\delta,0)$, chỉ phương $\vec v=(\alpha,\gamma,1)$.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục bốn chấm một. Đường thẳng cho dưới dạng x bằng anpha z cộng bêta, y bằng gamma z cộng đenta. Đặt z bằng t thì x bằng anpha t cộng bêta, y bằng gamma t cộng đenta, z bằng t. Đây là phương trình tham số. Điểm ứng với t bằng không là bêta, đenta, không. Chỉ phương là anpha, gamma, một: lấy hệ số của t ở từng tọa độ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — hai đường song song</span>$D\parallel D'\iff\vec v'=k\vec v$ (cùng phương) <b>và</b> $D\neq D'$ (không trùng).<br>Hai đường cùng phương mà có một điểm chung thì <b>trùng</b>.</div>`,
            say: "Lý thuyết thứ hai, mục bốn chấm ba. Hai đường thẳng song song khi và chỉ khi hai chỉ phương cùng phương, tức vector sau bằng k lần vector đầu, và hai đường không trùng nhau. Nếu hai đường cùng phương mà chỉ cần có một điểm chung thì chúng trùng. Vì vậy để loại trường hợp trùng, em chỉ cần chứng tỏ một điểm của đường này không thuộc đường kia." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — tích hữu hướng</span>$\vec u\times\vec v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$.<br>$\vec u\times\vec v=\vec O\iff\vec u,\vec v$ cùng phương.</div>`,
            say: "Lý thuyết thứ ba, mục ba chấm sáu, tích hữu hướng. Thành phần thứ nhất: u hai nhân v ba trừ u ba nhân v hai. Thành phần thứ hai: u ba nhân v một trừ u một nhân v ba. Thành phần thứ ba: u một nhân v hai trừ u hai nhân v một. Tích hữu hướng bằng vector không khi và chỉ khi hai vector cùng phương. Đây là công cụ cho cách hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Chỉ phương tỉ lệ và một điểm", title: "Đặt z bằng t, đọc điểm và chỉ phương (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $z=t$ để đọc $M,\vec v$ của $D$ và $M',\vec v'$ của $D'$. Cho $\vec v'=k\vec v$, tìm $a,b$. Rồi kiểm $M\notin D'$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Đặt z bằng t, đọc điểm và vector chỉ phương của đường D, rồi của đường D phẩy. Cho vector chỉ phương thứ hai bằng k lần vector thứ nhất để tìm a và b. Cuối cùng kiểm tra một điểm của D không nằm trên D phẩy. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$D$: $z=t$, $x=2t+1$, $y=at-2$ ⇒ $M(1,-2,0)$, $\vec v=(2,a,1)$.</span></div>`,
            say: "Bước một, đường D. Đặt z bằng t thì x bằng hai t cộng một, y bằng a t trừ hai, z bằng t. Điểm ứng với t bằng không là M có tọa độ một, trừ hai, không. Chỉ phương là các hệ số của t: hai, a, một. Vậy v bằng hai, a, một." },
          { html: R`<div class="step"><b class="n">2</b><span>$D'$: $z=t$, $x=bt-3$, $y=4t+1$ ⇒ $M'(-3,1,0)$, $\vec v'=(b,4,1)$.</span></div>`,
            say: "Bước hai, đường D phẩy. Đặt z bằng t thì x bằng b t trừ ba, y bằng bốn t cộng một, z bằng t. Điểm ứng với t bằng không là M phẩy có tọa độ trừ ba, một, không. Chỉ phương v phẩy bằng b, bốn, một. Em để ý: cả hai chỉ phương đều có thành phần cuối bằng một, đây là chìa khóa của bài này." },
          { html: R`<div class="step"><b class="n">3</b><span>$\vec v'=k\vec v$: $\ b=2k$, $\ 4=ka$, $\ 1=k\cdot1$.</span></div><div class="callout">Thành phần thứ 3 cho ngay $k=1$.</div>`,
            say: "Bước ba. Điều kiện cùng phương: v phẩy bằng k nhân v. So sánh từng thành phần. Thành phần thứ nhất: b bằng hai k. Thành phần thứ hai: bốn bằng k nhân a. Thành phần thứ ba: một bằng k nhân một, suy ra k bằng một ngay lập tức. Vì thành phần cuối của cả hai vector đều là một nên hệ số tỉ lệ buộc phải bằng một." },
          { html: R`<div class="step"><b class="n">4</b><span>$k=1$: $\ b=2\cdot1=2$, $\ 4=1\cdot a\Rightarrow a=4$.</span></div>`,
            say: "Bước bốn. Thay k bằng một. Thành phần thứ nhất: b bằng hai nhân một, bằng hai. Thành phần thứ hai: bốn bằng một nhân a, suy ra a bằng bốn. Vậy hai chỉ phương cùng phương khi và chỉ khi a bằng bốn và b bằng hai. Khi đó cả hai chỉ phương đều bằng hai, bốn, một, giống hệt nhau." },
          { html: R`<div class="step"><b class="n">5</b><span>Với $a=4,b=2$: $M(1,-2,0)\in D$. Trên $D'$, $z=0\Rightarrow x=2\cdot0-3=-3\neq1$.</span></div><div class="callout">$M\notin D'$ ⇒ hai đường <b>không trùng</b>.</div>`,
            say: "Bước năm, kiểm không trùng. Lấy điểm M có tọa độ một, trừ hai, không, thuộc D. Điểm M có z bằng không. Trên D phẩy, khi z bằng không thì x bằng hai nhân không trừ ba, bằng trừ ba. Mà hoành độ của M là một, khác trừ ba. Vậy M không nằm trên D phẩy, hai đường không trùng." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$D\parallel D'\iff a=4$ và $b=2$. Cách 1 ≈ 3 phút.</div>`,
            say: "Kết luận cách một: hai đường thẳng song song khi và chỉ khi a bằng bốn và b bằng hai. Cả hai điều kiện, chỉ phương cùng phương và không trùng, đều thỏa mãn. Cách này đầy đủ và rất an toàn, mất khoảng ba phút. Bây giờ ta xem cách hai." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tích hữu hướng bằng vector không", title: "Hai chỉ phương cùng phương khi tích hữu hướng bằng vector không (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\vec v\times\vec v'$ với $\vec v=(2,a,1)$, $\vec v'=(b,4,1)$ theo công thức ba thành phần, cho bằng $\vec O$.</div>`,
            say: "Cách hai, dùng tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Với v bằng hai, a, một và v phẩy bằng b, bốn, một, em tính tích hữu hướng theo công thức ba thành phần, rồi cho từng thành phần bằng không. Chú ý ghi cẩn thận dấu trừ ở mỗi thành phần.", wait: 90 },
          { html: R`$$\vec v\times\vec v'=(a\cdot1-1\cdot4,\ \ 1\cdot b-2\cdot1,\ \ 2\cdot4-a\cdot b)$$<div class="callout">Thế $u=(2,a,1)$, $v=(b,4,1)$ vào công thức Ch. I §3.6.</div>`,
            say: "Thế vào công thức. Thành phần thứ nhất: u hai nhân v ba trừ u ba nhân v hai, bằng a nhân một trừ một nhân bốn. Thành phần thứ hai: u ba nhân v một trừ u một nhân v ba, bằng một nhân b trừ hai nhân một. Thành phần thứ ba: u một nhân v hai trừ u hai nhân v một, bằng hai nhân bốn trừ a nhân b." },
          { html: R`$$\vec v\times\vec v'=(a-4,\ \ b-2,\ \ 8-ab)$$`,
            say: "Rút gọn từng thành phần. Thứ nhất: a trừ bốn. Thứ hai: b trừ hai. Thứ ba: tám trừ a b. Vậy tích hữu hướng của v và v phẩy bằng a trừ bốn, b trừ hai, tám trừ a b." },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec v\times\vec v'=\vec O\iff a-4=0,\ b-2=0,\ 8-ab=0$.</span></div><div class="step"><b class="n">2</b><span>$a=4$, $b=2\Rightarrow 8-ab=8-8=0$ ✔ (tự động)</span></div>`,
            say: "Cho cả ba thành phần bằng không. Từ thành phần thứ nhất: a bằng bốn. Từ thành phần thứ hai: b bằng hai. Thành phần thứ ba: tám trừ a nhân b, thay a bằng bốn, b bằng hai thì bằng tám trừ tám, bằng không. Đúng, tự động thỏa. Nghĩa là ba phương trình không mâu thuẫn nhau, hai chỉ phương cùng phương khi a bằng bốn và b bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Không trùng: $M(1,-2,0)\in D$ nhưng trên $D'$ với $z=0$ thì $x=-3\neq1$.</span></div><div class="box sum"><span class="lbl">Kết luận Cách 2</span>$a=4$, $b=2$. Cách 2 ≈ 3 phút.</div>`,
            say: "Còn lại là bước kiểm không trùng, giống hệt cách một. Điểm M có tọa độ một, trừ hai, không thuộc D. Trên D phẩy, khi z bằng không thì x bằng trừ ba, khác một, nên M không thuộc D phẩy. Kết luận a bằng bốn, b bằng hai. Cách hai không nhanh hơn cách một, vì phải tính ba thành phần tích hữu hướng, nhưng nó không cần đặt tham số." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — So hệ số của z", title: "Hai đường cùng tham số theo z: đọc thẳng từ đề (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Không đặt tham số. Nhìn hai hệ: khi $z$ tăng thêm 1 thì $x,y$ của mỗi đường tăng bao nhiêu? So sánh, rồi kiểm bộ hằng số.</div>`,
            say: "Cách ba, cách nhanh nhất. Em hãy dừng video và thử làm theo cách này trước. Không đặt tham số gì cả. Chỉ nhìn hai hệ phương trình: khi z tăng thêm một đơn vị thì x và y của mỗi đường thay đổi bao nhiêu? Hãy so sánh hai bộ hệ số, rồi so sánh hai bộ hằng số. Em thử xem bao nhiêu giây thì ra đáp số.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$D$: $(x,y)=(2,\ a)\cdot z+(1,\ -2)$</span></div><div class="step"><b class="n">2</b><span>$D'$: $(x,y)=(b,\ 4)\cdot z+(-3,\ 1)$</span></div>`,
            say: "Viết gọn mỗi đường. Đường D: cặp x, y bằng hai, a nhân z, cộng một, trừ hai. Đường D phẩy: cặp x, y bằng b, bốn nhân z, cộng trừ ba, một. Nói cách khác, mỗi đường là một cặp hệ số của z cộng một cặp hằng số. Cặp hệ số của z chính là phần ngang của vector chỉ phương, vì thành phần z của chỉ phương luôn bằng một." },
          { html: R`<div class="step"><b class="n">3</b><span>Song song $\iff$ hai cặp hệ số của $z$ <b>bằng nhau</b>: $(2,a)=(b,4)$.</span></div>$$b=2,\qquad a=4$$`,
            say: "Hai đường cùng cho theo z nên song song khi và chỉ khi hai cặp hệ số của z bằng nhau. Hai bằng b, tức b bằng hai, và a bằng bốn. Chỉ mất một dòng. Lý do đúng là cách một: chỉ phương hai đường đều có thành phần thứ ba bằng một, nên tỉ lệ nghĩa là bằng nhau." },
          { html: R`<div class="step"><b class="n">4</b><span>Không trùng: bộ hằng số $(1,-2)\neq(-3,1)$.</span></div><div class="callout">Hằng số cũng bằng nhau ⇒ hai đường <b>trùng</b>, không song song.</div>`,
            say: "Điều kiện không trùng. Hai bộ hằng số là một, trừ hai và trừ ba, một, hoàn toàn khác nhau, nên hai đường không trùng. Nếu như hai bộ hằng số cũng bằng nhau thì hai đường trùng nhau và đáp số sẽ khác. Em nhớ thủ tục: so hệ số của z trước, rồi so bộ hằng số." },
          { html: R`<div class="step"><b class="n">5</b><span>Kiểm tra: giao điểm phải có chung $z$:</span></div><div class="step"><b class="n">6</b><span>$2z+1=bz-3\Rightarrow(2-b)z=-4$</span></div><div class="step"><b class="n">7</b><span>$az-2=4z+1\Rightarrow(a-4)z=3$</span></div>`,
            say: "Thầy giải thích vì sao đúng, bằng cách tìm điểm chung. Hai đường cùng dùng z làm tọa độ thứ ba, nên một điểm chung phải có cùng z. Cho x bằng nhau: hai z cộng một bằng b z trừ ba, suy ra hai trừ b nhân z bằng trừ bốn. Cho y bằng nhau: a z trừ hai bằng bốn z cộng một, suy ra a trừ bốn nhân z bằng ba." },
          { html: R`<div class="step"><b class="n">8</b><span>$a=4,\ b=2$: $\ 0\cdot z=-4$ và $0\cdot z=3$ — <b>vô nghiệm</b></span></div><div class="box sum"><span class="lbl">Kết luận Cách 3</span>Không có điểm chung ⇒ song song. $a=4$, $b=2$. Cách 3 ≈ 1 phút.</div>`,
            say: "Thay a bằng bốn, b bằng hai. Hai trừ b bằng không, nên phương trình thứ nhất thành không nhân z bằng trừ bốn, vô lý. A trừ bốn bằng không, phương trình thứ hai thành không nhân z bằng ba, cũng vô lý. Hai đường không có điểm chung, và chỉ phương trùng nhau, nên song song. Cách ba mất khoảng một phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 chỉ phương + điểm</td><td>Ch. I §4.3</td><td>≈ 3 phút</td><td>Đường cho tổng quát</td></tr><tr><td>2 $\vec v\times\vec v'$</td><td>Ch. I §3.6</td><td>≈ 3 phút</td><td>Cần chắc chắn</td></tr><tr><td>3 so hệ số $z$</td><td>Ch. I §4.1</td><td>≈ 1 phút</td><td>🏆 cùng tham số $z$</td></tr></table>`,
            say: "Bảng so sánh. Cách một, chỉ phương cùng điểm, khoảng ba phút, dùng được cho mọi dạng cho đường thẳng. Cách hai, tích hữu hướng, cũng khoảng ba phút, hợp khi em muốn một phép kiểm tra máy móc. Cách ba, so hệ số của z, khoảng một phút, nhanh gấp ba, nhưng chỉ dùng được khi hai đường cùng được viết theo cùng một biến như bài này." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 3</b>: đọc thẳng hệ số của $z$ ($2=b$, $a=4$) và bộ hằng số khác nhau. Khi trình bày, <b>viết bằng ngôn ngữ Cách 1</b> (chỉ phương $+$ một điểm) để chặt chẽ.</div>`,
            say: "Cách nên chọn cho bài này là cách ba để ra đáp số trong một phút. Nhưng khi viết bài thi, em nên trình bày bằng ngôn ngữ của cách một: nêu chỉ phương của từng đường, cho chúng tỉ lệ, rồi kiểm tra một điểm không chung. Như vậy bài làm chặt chẽ và giám khảo thấy đủ lập luận, còn em thì nhờ cách ba mà không sai số." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Hai đường cùng dạng $x=\alpha z+\dots$, $y=\beta z+\dots$ ⇒ song song khi $(\alpha,\beta)$ trùng nhau và hằng số khác nhau. Đường cho dạng tổng quát (hai mặt phẳng) ⇒ Cách 1 hoặc 2.</div>`,
            say: "Quy tắc chung. Khi hai đường cùng dạng x bằng anpha z cộng một số, y bằng bêta z cộng một số, thì song song khi hai cặp anpha, bêta bằng nhau và bộ hằng số khác nhau. Nếu đường cho dưới dạng giao của hai mặt phẳng, hoặc dạng chính tắc với các mẫu số khác nhau, thì không còn so hệ số trực tiếp được, em dùng cách một hoặc cách hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: hai đường cùng tham số theo $z$</span>Chỉ phương luôn là $(\alpha,\gamma,1)$ ⇒ thành phần cuối <b>bằng 1</b> ⇒ hệ số tỉ lệ $k=1$ ⇒ chỉ cần <b>so bằng nhau</b> hai hệ số của $z$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Khi cả hai đường viết theo z, chỉ phương luôn có dạng anpha, gamma, một, nên thành phần cuối bằng một. Do đó hệ số tỉ lệ k luôn bằng một, và hai chỉ phương cùng phương chỉ khi chúng bằng nhau. Em khỏi cần giải hệ tỉ lệ, chỉ so bằng nhau hai cặp hệ số của z." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>$a=4,b=2$: $D:(2z+1,\ 4z-2)$; $D':(2z-3,\ 4z+1)$. Hiệu cùng $z$: $(4,\,-3)$ — <b>hằng số khác 0</b>, không đổi theo $z$ ⇒ hai đường song song, cách nhau một vector cố định.</div>`,
            say: "Mẹo thứ hai, thử lại trong hai mươi giây. Thay a bằng bốn, b bằng hai. Đường D có x bằng hai z cộng một, y bằng bốn z trừ hai. Đường D phẩy có x bằng hai z trừ ba, y bằng bốn z cộng một. Lấy D trừ D phẩy ở cùng z: x chênh bốn, y chênh trừ ba. Hiệu này là hằng số khác không, không phụ thuộc z. Hai đường luôn cách nhau một vector cố định, đúng là song song." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên kiểm “không trùng”. Nếu hằng số cũng bằng nhau thì là <b>trùng</b>.<br>• So nhầm hệ số: $x$ của $D$ ($2$) so với $x$ của $D'$ ($b$); $y$ của $D$ ($a$) so với $y$ của $D'$ ($4$).<br>• Quên rằng $a$ nằm ở $D$, còn $b$ ở $D'$ nên $a=4$, $b=2$ (không phải $a=2$).</div>`,
            say: "Các bẫy hay gặp. Một: quên kiểm không trùng, nếu hằng số cũng bằng nhau thì hai đường trùng chứ không song song. Hai: so nhầm vị trí. Hệ số z của x ở D là hai, so với b ở D phẩy. Hệ số z của y ở D là a, so với bốn ở D phẩy. Ba: hay viết ngược thành a bằng hai, b bằng bốn. Em kiểm bằng cách thế lại vào đề như mẹo vừa rồi." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 4", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$D\parallel D'\iff a=4$ và $b=2$.</div><div class="chips"><span class="chip c1">$\vec v=(2,a,1)$</span><span class="chip c2">$\vec v'=(b,4,1)$</span><span class="chip c3">$M(1,-2,0)\notin D'$</span></div>`,
            say: "Tóm tắt bài bốn. Đáp số: hai đường thẳng song song khi và chỉ khi a bằng bốn và b bằng hai. Chỉ phương của D là hai, a, một. Chỉ phương của D phẩy là b, bốn, một. Điểm M có tọa độ một, trừ hai, không thuộc D nhưng không thuộc D phẩy, nên hai đường không trùng." },
          { html: R`<div class="callout">🎯 Đề thi: hai đường cùng viết theo $z$ ⇒ <b>so hệ số của $z$</b> (1 phút), nhớ <b>kiểm hằng số khác nhau</b>. Trình bày bằng chỉ phương $+$ điểm. Thử lại bằng hiệu cùng $z$ là vector hằng.</div>`,
            say: "Chiến lược thi. Gặp hai đường viết theo cùng một biến thì so hệ số của biến đó, mất một phút. Luôn nhớ kiểm tra bộ hằng số khác nhau để loại trường hợp trùng. Trình bày bằng ngôn ngữ chỉ phương cộng một điểm. Thử lại bằng hiệu cùng z là vector hằng. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu a bằng bốn, b bằng hai." }
        ]}
      ]}
    ]
  };
})();
