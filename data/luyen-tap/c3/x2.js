/* Video giải bài — Chương 3, x2: Bài bổ sung 2 — dim U, dim W, dim(U+W), dim(U∩W), cơ sở của giao, tổng trực tiếp? */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/x2"] = {
    id: "g-x2", title: "Bài bổ sung 2 — số chiều của tổng và giao, cơ sở của giao và xét tổng trực tiếp", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 2</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $\mathbb R^4$ cho $U=L(u_1,u_2)$, $W=L(w_1,w_2)$ với $u_1=(1,0,1,0)$, $u_2=(0,1,0,1)$, $w_1=(1,1,0,0)$, $w_2=(0,0,1,1)$. Tìm $\dim U$, $\dim W$, $\dim(U+W)$, $\dim(U\cap W)$ và một cơ sở của $U\cap W$. Tổng $U+W$ có trực tiếp không?</div>`,
            say: "Chào em. Đây là video giải trọn bài bổ sung hai của chương ba. Trong R bốn, U là không gian sinh bởi u một bằng một, không, một, không và u hai bằng không, một, không, một. W là không gian sinh bởi w một bằng một, một, không, không và w hai bằng không, không, một, một. Đề yêu cầu tìm số chiều của U, của W, của tổng U cộng W, của giao U giao W, một cơ sở của giao, và xét xem tổng có trực tiếp không." },
          { html: R`<div class="chips"><span class="chip c1">(1) $\dim U$</span><span class="chip c1">(2) $\dim W$</span><span class="chip c2">(3) $\dim(U+W)$</span><span class="chip c3">(4) $\dim(U\cap W)$</span><span class="chip c4">(5) cơ sở của $U\cap W$</span><span class="chip c5">(6) trực tiếp?</span></div><div class="callout">Sáu câu hỏi nhỏ. Gợi ý của đề: để ý $u_1+u_2$ và $w_1+w_2$.</div>`,
            say: "Thầy gạch chân. Đề thực chất có sáu câu hỏi nhỏ: một, số chiều của U. Hai, số chiều của W. Ba, số chiều của tổng. Bốn, số chiều của giao. Năm, một cơ sở của giao. Sáu, tổng có trực tiếp không. Đề còn có một gợi ý rất đáng giá: hãy để ý tổng u một cộng u hai và tổng w một cộng w hai. Thầy sẽ dùng gợi ý này ngay ở phần đầu." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 13 — tổng và giao", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 13: tổng – giao – trực tiếp</span><span class="chip c2">Từ khóa: $U+W$, $U\cap W$, “trực tiếp”</span></div><div class="callout">$U,W$ cho bằng <b>hệ sinh</b> ⇒ gộp hệ sinh để được tổng; giao cần thêm một bước.</div>`,
            say: "Nhận diện. Bài thuộc dạng mười ba của chương ba: tổng, giao, tổng trực tiếp. Từ khóa là các ký hiệu U cộng W, U giao W và chữ trực tiếp. Hai không gian con được cho bằng hệ sinh, nên tổng thì lấy dễ, vì chỉ cần gộp hai hệ sinh, còn giao thì cần thêm một bước." },
          { html: R`<div class="chips"><span class="chip c4">Cách 4: nhìn $u_1+u_2=w_1+w_2$ — 30 giây</span></div><div class="chips"><span class="chip c1">Cách 1: Gauss — Ch. III §2.6, §3.2</span></div><div class="chips"><span class="chip c2">Cách 2: giải $au_1+bu_2=cw_1+dw_2$ — Ch. II §3.5</span></div><div class="chips"><span class="chip c3">Cách 3: đổi sang phương trình — Ch. III §1.2</span></div>`,
            say: "Bài có bốn cách. Thầy sẽ đi theo thứ tự nên dùng khi thi: trước hết cách bốn, nhìn quan hệ giữa các vector, mất khoảng ba mươi giây. Rồi cách một, khử Gauss để có số chiều một cách chắc chắn. Rồi cách hai, giải phương trình để có cơ sở của giao. Cuối cùng cách ba, đổi hai không gian sang phương trình, để em thấy một con đường khác." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Tổng, giao, công thức số chiều, trực tiếp", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §3.1</span>$U+W=L(\text{hợp hai hệ sinh})$. Tổng <b>trực tiếp</b> $\iff U\cap W=\{O\}$.</div><div class="box thm"><span class="lbl">Ch. III §3.2</span>$\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$.</div>`,
            say: "Lý thuyết. Một, mục ba chấm một: tổng của hai không gian con là không gian sinh bởi hợp hai hệ sinh. Tổng là trực tiếp khi và chỉ khi giao chỉ gồm vector không. Hai, mục ba chấm hai: công thức số chiều, số chiều của tổng bằng số chiều của U cộng số chiều của W trừ số chiều của giao. Đây là hai mệnh đề chính của bài." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 · §2.6</span>• Hai vector PTTT $\iff$ tỉ lệ.<br>• Hệ PTTT $\iff$ có vector là tổ hợp của các vector còn lại.<br>• $\operatorname{rank}=\dim L$; khử Gauss theo <b>dòng</b>.</div>`,
            say: "Ba mảnh nữa, mục hai chấm hai và hai chấm sáu. Hai vector phụ thuộc tuyến tính khi và chỉ khi chúng tỉ lệ. Một hệ phụ thuộc khi có một vector là tổ hợp của các vector còn lại. Hạng của hệ vector bằng số chiều của không gian sinh, và tính hạng bằng cách khử Gauss với các vector xếp thành dòng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5 · Ch. III §1.2</span>• Hệ thuần nhất $n$ ẩn, hạng $r$: nghiệm có $\dim=n-r$.<br>• Không gian con có thể mô tả bằng <b>phương trình</b> tọa độ.</div>`,
            say: "Hai mảnh cuối, cho cách hai và cách ba. Hệ phương trình thuần nhất n ẩn, hạng r, thì không gian nghiệm có số chiều n trừ r, ở chương hai mục ba chấm năm. Và một không gian con của R bốn có thể mô tả bằng các phương trình trên tọa độ, theo chương ba mục một chấm hai." }
        ]}
      ]},

      /* ================= CÁCH 4 — NHÌN TRƯỚC ================= */
      { sec: "Cách 4 — nhìn quan hệ trước (30 giây)", title: "Đọc gợi ý của đề: $u_1+u_2$ và $w_1+w_2$", scenes: [
        { title: "Nhìn trước khi tính", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 4</span>Tính $u_1+u_2$ và $w_1+w_2$. Từ đó em đoán được những câu hỏi nào của đề?</div>`,
            say: "Cách bốn, nhìn trước khi tính. Em hãy dừng video và thử làm theo cách này trước. Thầy muốn em làm đúng như gợi ý của đề: tính u một cộng u hai, tính w một cộng w hai, rồi tự hỏi từ hai kết quả đó đoán được những gì về giao và về tổng trực tiếp. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$u_1+u_2$</span></div>$$(1,0,1,0)+(0,1,0,1)=(1,1,1,1)$$`,
            say: "Bước một. U một cộng u hai, cộng từng tọa độ. Tọa độ một: một cộng không bằng một. Tọa độ hai: không cộng một bằng một. Tọa độ ba: một cộng không bằng một. Tọa độ bốn: không cộng một bằng một. Kết quả là một, một, một, một." },
          { html: R`<div class="step"><b class="n">2</b><span>$w_1+w_2$</span></div>$$(1,1,0,0)+(0,0,1,1)=(1,1,1,1)$$`,
            say: "Bước hai. W một cộng w hai. Tọa độ một: một cộng không bằng một. Tọa độ hai: một cộng không bằng một. Tọa độ ba: không cộng một bằng một. Tọa độ bốn: không cộng một bằng một. Kết quả cũng là một, một, một, một. Hai tổng bằng nhau." },
          { html: R`<div class="box sum"><span class="lbl">Đoán ngay</span>$v=(1,1,1,1)\in U$ (là $u_1+u_2$) và $v\in W$ (là $w_1+w_2$), $v\neq O$ ⇒ $v\in U\cap W$.<br>⇒ $U\cap W\neq\{O\}$ ⇒ <b>không trực tiếp</b>; $\dim(U\cap W)\ge1$.</div>`,
            say: "Bước ba, rút ra kết luận dự đoán. Vector v bằng một, một, một, một vừa là tổng hai vector của U nên thuộc U, vừa là tổng hai vector của W nên thuộc W, và khác vector không. Vậy v thuộc giao, giao khác vector không, tổng không trực tiếp, và số chiều của giao ít nhất là một. Đây mới là dự đoán, ta sẽ chứng minh chặt chẽ bằng các cách sau." },
          { html: R`<div class="callout">Đây là cách <b>nhanh nhất</b>, nhưng mới cho $\dim(U\cap W)\ge1$. Muốn khẳng định $=1$ phải biết $\dim(U+W)=3$ — làm ở Cách 1.</div>`,
            say: "Em lưu ý: cách bốn nhanh nhất, nhưng mới cho ta biết số chiều của giao ít nhất là một. Muốn khẳng định chính xác bằng một, em phải biết số chiều của tổng bằng ba. Đó là việc của cách một, và chắc chắn hơn khi viết bài thi. Ta sang cách một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — khử Gauss (câu 1 đến câu 4)", title: R`Từ $\dim U$ đến $\dim(U\cap W)$ (≈ 6 phút)`, scenes: [
        { title: "Giải thật chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 1 đến câu 4</span>Tìm $\dim U$, $\dim W$ bằng tỉ lệ; xếp bốn vector thành dòng, khử Gauss tìm $\dim(U+W)$; rồi dùng công thức §3.2 cho $\dim(U\cap W)$.</div>`,
            say: "Cách một, khử Gauss, trả lời câu một đến câu bốn. Em hãy dừng video và thử làm theo cách này trước. Số chiều của U và W xét bằng tỉ lệ. Rồi xếp bốn vector thành dòng, khử Gauss để có số chiều của tổng. Cuối cùng dùng công thức số chiều để ra số chiều của giao. Làm xong em bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Câu 1: $u_2=k\,u_1$ có thể không?</span></div><p>Tọa độ 2: $1=k\cdot0$ — <b>vô lý</b> ⇒ không tỉ lệ ⇒ $u_1,u_2$ ĐLTT ⇒ $\dim U=2$.</p>`,
            say: "Câu một, số chiều của U. Hỏi u hai có bằng k nhân u một với số k nào không. Xét tọa độ hai: u hai có tọa độ hai bằng một, còn k nhân tọa độ hai của u một là k nhân không bằng không. Một bằng không, vô lý. Vậy hai vector không tỉ lệ, nên độc lập tuyến tính. Chúng lại sinh ra U, nên là cơ sở, và số chiều của U bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Câu 2: $w_2=k\,w_1$ có thể không?</span></div><p>Tọa độ 3: $1=k\cdot0$ — vô lý ⇒ $w_1,w_2$ ĐLTT ⇒ $\dim W=2$.</p>`,
            say: "Câu hai, số chiều của W, làm tương tự. Hỏi w hai có bằng k nhân w một không. Xét tọa độ ba: w hai có tọa độ ba bằng một, còn tọa độ ba của w một bằng không, nên k nhân không bằng không. Một bằng không là vô lý. Hai vector không tỉ lệ, độc lập tuyến tính, nên số chiều của W cũng bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Câu 3: $U+W=L(u_1,u_2,w_1,w_2)$ — xếp dòng</span></div>$$\begin{pmatrix}1&0&1&0\\0&1&0&1\\1&1&0&0\\0&0&1&1\end{pmatrix}$$`,
            say: "Câu ba, số chiều của tổng. Theo mục ba chấm một, U cộng W sinh bởi bốn vector gộp lại. Xếp thành bốn dòng theo thứ tự u một, u hai, w một, w hai. Ta sẽ biến dòng ba và dòng bốn thật cẩn thận, từng phép một." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3\to D_3-D_1$:</span></div>$$(1,1,0,0)-(1,0,1,0)=(0,1,-1,0)$$`,
            say: "Phép thứ nhất: dòng ba trừ dòng một. Tọa độ một: một trừ một bằng không. Tọa độ hai: một trừ không bằng một. Tọa độ ba: không trừ một bằng trừ một. Tọa độ bốn: không trừ không bằng không. Dòng ba mới là không, một, trừ một, không." },
          { html: R`<div class="step"><b class="n">5</b><span>$D_3\to D_3-D_2$:</span></div>$$(0,1,-1,0)-(0,1,0,1)=(0,0,-1,-1)$$`,
            say: "Phép thứ hai: dòng ba trừ dòng hai. Tọa độ một: không trừ không bằng không. Tọa độ hai: một trừ một bằng không. Tọa độ ba: trừ một trừ không bằng trừ một. Tọa độ bốn: không trừ một bằng trừ một. Dòng ba bây giờ là không, không, trừ một, trừ một." },
          { html: R`<div class="step"><b class="n">6</b><span>$D_4\to D_4+D_3$:</span></div>$$(0,0,1,1)+(0,0,-1,-1)=(0,0,0,0)$$`,
            say: "Phép thứ ba: dòng bốn cộng dòng ba. Không cộng không bằng không, không cộng không bằng không, một cộng trừ một bằng không, một cộng trừ một bằng không. Dòng bốn thành dòng không. Điều đó có nghĩa là w hai nằm trong không gian sinh của ba vector còn lại." },
          { html: R`<div class="box sum"><span class="lbl">Câu 3</span>Còn 3 dòng khác 0: $(1,0,1,0)$, $(0,1,0,1)$, $(0,0,-1,-1)$ ⇒ $\operatorname{rank}=3$ ⇒ $\dim(U+W)=3$.</div>`,
            say: "Kết quả câu ba. Còn ba dòng khác không đã ở dạng bậc thang: một, không, một, không; không, một, không, một; không, không, trừ một, trừ một. Hạng bằng ba, nên số chiều của tổng U cộng W bằng ba." },
          { html: R`<div class="step"><b class="n">7</b><span>Câu 4: công thức §3.2</span></div>$$\dim(U\cap W)=\dim U+\dim W-\dim(U+W)=2+2-3=1$$`,
            say: "Câu bốn, số chiều của giao. Theo công thức ở mục ba chấm hai: số chiều của U giao W bằng số chiều của U cộng số chiều của W trừ số chiều của tổng, bằng hai cộng hai trừ ba, bằng một. Đúng với dự đoán ở cách bốn: giao ít nhất một chiều, và đúng bằng một chiều." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — giải au₁ + bu₂ = cw₁ + dw₂ (câu 5)", title: "Tìm cơ sở của giao (≈ 5 phút)", scenes: [
        { title: "Giải thật chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 5</span>Tìm tất cả vector $x\in U\cap W$ bằng cách giải $au_1+bu_2=cw_1+dw_2$. Giao một chiều ⇒ nghiệm phải có đúng một ẩn tự do.</div>`,
            say: "Câu năm, cơ sở của giao, theo cách hai. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: vector x thuộc giao khi nó vừa là tổ hợp của u một, u hai, vừa là tổ hợp của w một, w hai. Hãy cho hai tổ hợp bằng nhau và giải hệ bốn ẩn a, b, c, d. Em đã biết giao một chiều, nên nghiệm phải có đúng một ẩn tự do. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$x\in U\cap W\iff\exists\,a,b,c,d:\ x=au_1+bu_2=cw_1+dw_2$</span></div>`,
            say: "Bước một. Theo định nghĩa của không gian sinh, x thuộc U khi và chỉ khi tồn tại a, b để x bằng a u một cộng b u hai. Và x thuộc W khi và chỉ khi tồn tại c, d để x bằng c w một cộng d w hai. Vậy x thuộc giao khi tồn tại bốn số a, b, c, d sao cho hai biểu thức đó đều bằng x, tức bằng nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>Vế trái, theo từng tọa độ:</span></div>$$au_1+bu_2=a(1,0,1,0)+b(0,1,0,1)=(a,b,a,b)$$`,
            say: "Bước hai, tính vế trái. A nhân một, không, một, không cộng b nhân không, một, không, một. Tọa độ một: a nhân một cộng b nhân không bằng a. Tọa độ hai: a nhân không cộng b nhân một bằng b. Tọa độ ba lại bằng a, tọa độ bốn lại bằng b. Vế trái là a, b, a, b." },
          { html: R`<div class="step"><b class="n">3</b><span>Vế phải, theo từng tọa độ:</span></div>$$cw_1+dw_2=c(1,1,0,0)+d(0,0,1,1)=(c,c,d,d)$$`,
            say: "Bước ba, tính vế phải. C nhân một, một, không, không cộng d nhân không, không, một, một. Tọa độ một bằng c, tọa độ hai bằng c, tọa độ ba bằng d, tọa độ bốn bằng d. Vế phải là c, c, d, d." },
          { html: R`<div class="step"><b class="n">4</b><span>$(a,b,a,b)=(c,c,d,d)$ ⇒</span></div>$$a=c,\qquad b=c$$$$a=d,\qquad b=d$$`,
            say: "Bước bốn, cho hai vế bằng nhau từng tọa độ. Tọa độ một cho a bằng c. Tọa độ hai cho b bằng c. Tọa độ ba cho a bằng d. Tọa độ bốn cho b bằng d. Bốn phương trình, bốn ẩn." },
          { html: R`<div class="step"><b class="n">5</b><span>Giải hệ</span></div><p>$a=c$ và $b=c$ ⇒ $a=b$; $a=d$ ⇒ $d=a$. Vậy $a=b=c=d=t$ — <b>một</b> ẩn tự do ✔.</p>`,
            say: "Bước năm, giải hệ. Từ a bằng c và b bằng c, suy ra a bằng b. Từ a bằng d suy ra d bằng a. Vậy cả bốn số bằng nhau, đặt là t, với t là số thực tùy ý. Hệ có đúng một ẩn tự do, khớp với số chiều của giao bằng một mà ta đã tính ở cách một." },
          { html: R`<div class="step"><b class="n">6</b><span>Thế lại vào $x=au_1+bu_2$:</span></div>$$x=t\,u_1+t\,u_2=(t,t,t,t)=t\,(1,1,1,1)$$`,
            say: "Bước sáu. Thế a bằng b bằng t vào vế trái: x bằng t nhân u một cộng t nhân u hai, bằng t, t, t, t, tức là t nhân vector một, một, một, một. Mọi vector của giao đều là bội của một, một, một, một." },
          { html: R`<div class="box sum"><span class="lbl">Câu 5</span>$U\cap W=L\big((1,1,1,1)\big)$ — cơ sở $\{(1,1,1,1)\}$.</div><div class="callout">Thử lại: $(1,1,1,1)=1\cdot u_1+1\cdot u_2=1\cdot w_1+1\cdot w_2$ ✔ ($a=b=c=d=1$).</div>`,
            say: "Kết luận câu năm. Giao U giao W bằng không gian sinh bởi vector một, một, một, một, và một cơ sở của giao là chính vector đó. Thử lại ngay: với t bằng một, vector này bằng u một cộng u hai và cũng bằng w một cộng w hai, đúng như cách bốn đã phát hiện." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — đổi sang phương trình rồi ghép hệ", title: "Một con đường khác cho câu 4, câu 5 (≈ 3 phút)", scenes: [
        { title: "Giải nhanh", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 3</span>Từ vector tổng quát $(a,b,a,b)$ của $U$ và $(c,c,d,d)$ của $W$, đọc ra phương trình của mỗi không gian rồi ghép lại.</div>`,
            say: "Cách ba, đổi sang phương trình. Em hãy dừng video và thử làm theo cách này trước. Vector tổng quát của U ở cách hai là a, b, a, b, vector tổng quát của W là c, c, d, d. Hãy đọc ra các phương trình tọa độ của từng không gian, rồi ghép lại để tìm giao. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Từ $(a,b,a,b)$: $\ U=\{x_1=x_3,\ x_2=x_4\}$</span></div><div class="step"><b class="n">2</b><span>Từ $(c,c,d,d)$: $\ W=\{x_1=x_2,\ x_3=x_4\}$</span></div><div class="callout">Hai chiều ngược lại đều đúng: $(x_1,x_2,x_1,x_2)=x_1u_1+x_2u_2$ và $(x_1,x_1,x_3,x_3)=x_1w_1+x_3w_2$.</div>`,
            say: "Bước một và hai. Từ vector a, b, a, b, ta đọc ra U là tập các vector có tọa độ một bằng tọa độ ba và tọa độ hai bằng tọa độ bốn. Từ vector c, c, d, d, ta đọc ra W là tập các vector có tọa độ một bằng tọa độ hai và tọa độ ba bằng tọa độ bốn. Chiều ngược lại cũng đúng, vì vector x một, x hai, x một, x hai chính là x một nhân u một cộng x hai nhân u hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Ghép: $x_1=x_3=x_4=x_2$ ⇒ $x=(t,t,t,t)$</span></div><p>Bốn phương trình có hạng 3 ⇒ nghiệm có $\dim=4-3=1$ ✔.</p>`,
            say: "Bước ba, ghép hệ. Vector thuộc giao phải thỏa cả bốn phương trình. Từ x một bằng x ba và x ba bằng x bốn, rồi x bốn bằng x hai, ta được cả bốn tọa độ bằng nhau. Vậy vector có dạng t, t, t, t. Bốn phương trình phụ thuộc nhau và có hạng ba, nên không gian nghiệm có số chiều bốn trừ ba bằng một. Kết quả vẫn như cũ." }
        ]}
      ]},

      /* ================= CÂU 6 ================= */
      { sec: "Câu 6 — tổng có trực tiếp không?", title: "Hai cách kiểm, cùng một kết luận", scenes: [
        { title: "Kết luận về tổng trực tiếp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 6</span>Dùng $\dim(U+W)$ và $\dim U+\dim W$, hoặc dùng $U\cap W$, để kết luận. Hãy nêu cả hai.</div>`,
            say: "Câu sáu, tổng có trực tiếp không. Em hãy dừng video và thử làm theo cách này trước. Có hai cách kết luận, và em nên nêu cả hai. Một cách so số chiều của tổng với tổng hai số chiều. Một cách xem giao có chỉ gồm vector không hay không. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Theo số chiều: $\dim(U+W)=3$, $\dim U+\dim W=4$</span></div><p>$3\neq4$ ⇒ tổng <b>không</b> trực tiếp (Ch. III §3.2).</p>`,
            say: "Cách thứ nhất, theo số chiều. Tổng có số chiều ba, còn số chiều của U cộng số chiều của W bằng hai cộng hai bằng bốn. Ba khác bốn, nên tổng không trực tiếp. Em nhớ tiêu chuẩn: trực tiếp khi và chỉ khi hai số này bằng nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>Theo giao: $U\cap W=L\big((1,1,1,1)\big)\neq\{O\}$ ⇒ không trực tiếp (Ch. III §3.1)</span></div>`,
            say: "Cách thứ hai, theo giao. Giao bằng không gian sinh bởi vector một, một, một, một, mà vector này khác vector không, nên giao không chỉ gồm vector không. Theo mục ba chấm một, tổng không trực tiếp. Hai cách cùng cho một kết luận, khớp nhau." }
        ]}
      ]},

      /* ================= BÀI GIẢI MẪU ================= */
      { sec: "Trình bày bài thi", title: "Viết gọn trong một trang", scenes: [
        { title: "Bài giải mẫu và bảng đáp án", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Bài giải mẫu</span>$u_1,u_2$ không tỉ lệ ⇒ $\dim U=2$; tương tự $\dim W=2$.<br>Gauss: $D_3-D_1-D_2=(0,0,-1,-1)$, $D_4+D_3=O$ ⇒ hạng $3$ ⇒ $\dim(U+W)=3$.<br>§3.2: $\dim(U\cap W)=2+2-3=1$.<br>$u_1+u_2=(1,1,1,1)=w_1+w_2\in U\cap W$ ⇒ cơ sở.<br>$3\neq4$ ⇒ không trực tiếp.</div>`,
            say: "Đây là cách viết gọn bài thi, vừa một trang. Hai vector sinh của U không tỉ lệ nên số chiều bằng hai, tương tự cho W. Khử Gauss ra hạng ba nên số chiều của tổng bằng ba. Công thức số chiều cho giao một chiều. Vector một, một, một, một vừa bằng u một cộng u hai, vừa bằng w một cộng w hai, nên thuộc giao, và là cơ sở. Ba khác bốn nên không trực tiếp." },
          { html: R`<table class="mini"><tr><th>Câu</th><th>Hỏi</th><th>Đáp số</th></tr><tr><td>1</td><td>$\dim U$</td><td>2</td></tr><tr><td>2</td><td>$\dim W$</td><td>2</td></tr><tr><td>3</td><td>$\dim(U+W)$</td><td>3</td></tr><tr><td>4</td><td>$\dim(U\cap W)$</td><td>1</td></tr><tr><td>5</td><td>cơ sở của giao</td><td>$(1,1,1,1)$</td></tr><tr><td>6</td><td>trực tiếp?</td><td>không</td></tr></table>`,
            say: "Bảng đáp án để em đối chiếu. Câu một, số chiều của U bằng hai. Câu hai, số chiều của W bằng hai. Câu ba, số chiều của tổng bằng ba. Câu bốn, số chiều của giao bằng một. Câu năm, cơ sở của giao là vector một, một, một, một. Câu sáu, tổng không trực tiếp." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh bốn cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th></tr><tr><td>4 Nhìn quan hệ</td><td>III §2.2, §3.2</td><td>≈ 2 phút</td></tr><tr><td>3 Phương trình</td><td>III §1.2 · II §3.5</td><td>≈ 3 phút</td></tr><tr><td>2 Giải hệ $a,b,c,d$</td><td>III §3.1 · II §3.5</td><td>≈ 3 phút</td></tr><tr><td>1 Gauss</td><td>III §3.2, §2.6</td><td>≈ 4 phút</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh thời gian cho cả bài. Cách bốn, nhìn quan hệ, khoảng hai phút và là cách nhanh nhất. Cách ba, đổi sang phương trình, khoảng ba phút. Cách hai, giải hệ bốn ẩn a, b, c, d, cũng khoảng ba phút. Cách một, khử Gauss, khoảng bốn phút. Cả bốn cách đều cho cùng đáp số." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span>Nhìn ra $u_1+u_2=w_1+w_2$ (<b>Cách 4</b>, 30 giây) rồi kết luận bằng công thức số chiều. Trình bày chắc chắn: <b>Cách 1</b> cho $\dim(U+W)$ + <b>Cách 2</b> cho cơ sở giao. Không cần xét trực tiếp riêng: $U\cap W\neq\{O\}$.</div>`,
            say: "Cách tối ưu khi thi cho bài này. Nhìn ra u một cộng u hai bằng w một cộng w hai, mất ba mươi giây, rồi kết luận bằng công thức số chiều. Để bài làm chắc chắn, trình bày cách một cho số chiều của tổng, cộng cách hai cho cơ sở của giao. Còn câu trực tiếp thì không cần làm riêng, vì giao khác vector không là xong." },
          { html: R`<div class="callout">Quy tắc cho bài tương tự: $U,W$ cho bằng hệ sinh, bậc nhỏ ⇒ <b>cộng các vector sinh theo cặp</b> xem có vector chung không; sau đó Gauss để chắc chắn. $U,W$ cho bằng phương trình ⇒ ghép hệ ngay.</div>`,
            say: "Quy tắc cho bài tương tự. Khi hai không gian cho bằng hệ sinh gồm vài vector, em thử cộng các vector sinh theo từng cặp để xem có vector chung không, rồi khử Gauss cho chắc. Khi hai không gian cho bằng phương trình thì ghép hệ phương trình ngay, không cần chuyển sang hệ sinh." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>$(1,1,1,1)=u_1+u_2$ ✔ và $=w_1+w_2$ ✔. Hoặc kiểm phương trình: $x_1=x_3$, $x_2=x_4$ ✔; $x_1=x_2$, $x_3=x_4$ ✔.</div>`,
            say: "Mẹo thử lại trong mười giây. Lấy vector đáp số, một, một, một, một. Kiểm nó bằng u một cộng u hai, và bằng w một cộng w hai. Hoặc kiểm bằng phương trình: tọa độ một bằng tọa độ ba, tọa độ hai bằng tọa độ bốn, tọa độ một bằng tọa độ hai, tọa độ ba bằng tọa độ bốn. Cả bốn đẳng thức đều đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm chéo ba đáp số</span>$2+2-1=3$: ba số $\dim U+\dim W-\dim(U\cap W)=\dim(U+W)$ phải khớp với nhau; lệch ⇒ tính sai.</div>`,
            say: "Mẹo kiểm chéo. Ba đáp số số chiều của tổng, số chiều của giao và số chiều của hai không gian phải khớp công thức: hai cộng hai trừ một bằng ba. Nếu em ra số chiều của tổng là ba mà số chiều của giao là hai, thì chắc chắn có chỗ sai. Việc này chỉ mất vài giây và bắt được nhiều lỗi tính toán." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Lấy giao hai <b>hệ sinh</b> $\{u_1,u_2\}\cap\{w_1,w_2\}=\varnothing$ rồi nói $U\cap W=\{O\}$ — <b>sai</b>.<br>• Nhầm $U+W$ với $U\cup W$.<br>• Kết luận $\dim(U+W)=4$ vì có 4 vector — quên tính hạng.</div>`,
            say: "Các bẫy hay gặp. Một, lấy giao của hai tập vector sinh, thấy rỗng, rồi kết luận giao hai không gian chỉ có vector không. Đây là lỗi nặng nhất, vì giao hai không gian chứa cả các tổ hợp. Hai, nhầm tổng với hợp. Ba, thấy có bốn vector nên cho rằng số chiều của tổng bằng bốn, quên tính hạng, trong khi hạng chỉ bằng ba." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: đếm ẩn tự do</span>Số ẩn tự do của hệ $au_1+bu_2=cw_1+dw_2$ bằng $\dim(U\cap W)$ <b>chỉ khi</b> $u_1,u_2$ ĐLTT và $w_1,w_2$ ĐLTT (đã kiểm ở câu 1, 2).</div>`,
            say: "Một bẫy tinh tế khi dùng cách hai. Số ẩn tự do của hệ chỉ bằng số chiều của giao khi các vector sinh của mỗi không gian độc lập tuyến tính. Ở bài này ta đã kiểm điều đó ở câu một và câu hai, nên yên tâm. Nếu một hệ sinh có vector thừa thì số ẩn tự do sẽ lớn hơn số chiều thật của giao." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\dim U=\dim W=2$, $\dim(U+W)=3$, $\dim(U\cap W)=1$; cơ sở của $U\cap W$: $(1,1,1,1)$; tổng <b>không</b> trực tiếp.</div>`,
            say: "Tóm tắt bài bổ sung hai. Số chiều của U và của W đều bằng hai. Số chiều của tổng bằng ba. Số chiều của giao bằng một, với cơ sở là vector một, một, một, một. Tổng không trực tiếp. Bốn cách, nhìn quan hệ, khử Gauss, giải hệ, và phương trình, cùng cho một kết quả." },
          { html: R`<div class="callout">🎯 Đề thi: <b>nhìn</b> $u_1+u_2=w_1+w_2$ ⇒ Gauss tìm $\dim(U+W)$ ⇒ công thức §3.2 ⇒ cơ sở giao từ $au_1+bu_2=cw_1+dw_2$ ⇒ so $\dim(U+W)$ với $\dim U+\dim W$.</div>`,
            say: "Chiến lược thi: nhìn trước các tổng u một cộng u hai và w một cộng w hai, rồi khử Gauss tìm số chiều của tổng, dùng công thức số chiều cho giao, tìm cơ sở giao bằng phương trình a u một cộng b u hai bằng c w một cộng d w hai, và cuối cùng so số chiều của tổng với tổng hai số chiều để kết luận trực tiếp. Em nên làm lại cả bài mà không xem video." }
        ]}
      ]}
    ]
  };
})();
