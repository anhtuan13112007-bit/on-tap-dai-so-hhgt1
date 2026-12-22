/* Video giải bài — Chương 0, d9: Dạng 9 — Viète và các hệ thức đối xứng của nghiệm (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d9"] = {
    id: "g-d9", title: "Dạng 9 — Viète và hệ thức đối xứng của nghiệm: đưa về tổng và tích", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 9 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $x_1,x_2$ là hai nghiệm của $ax^2+bx+c=0$. Chứng minh:</div>$$a^2(x_1-x_2)^2=b^2-4ac$$`,
            say: "Chào em. Đây là video về dạng chín của chương không: định lý Viète và các hệ thức đối xứng của nghiệm. Ví dụ mẫu yêu cầu chứng minh: nếu x một và x hai là hai nghiệm của phương trình bậc hai a x bình cộng b x cộng c bằng không, thì a bình nhân bình phương của hiệu x một trừ x hai bằng b bình trừ bốn a c." },
          { html: R`<div class="chips"><span class="chip c1">cho: phương trình bậc 2</span></div><div class="chips"><span class="chip c2">biểu thức theo nghiệm</span></div><div class="chips"><span class="chip c3">cần: chỉ còn $a,b,c$</span></div><div class="callout">Ở đây $a\neq0$ (phương trình bậc 2). Nghiệm có thể là số phức, nghiệm kép thì $x_1=x_2$.</div>`,
            say: "Gạch chân dữ kiện. Đề cho một phương trình bậc hai, nên a khác không. Vế trái viết theo nghiệm x một, x hai. Vế phải chỉ còn các hệ số a, b, c. Việc của ta là đổi từ nghiệm sang hệ số. Lưu ý: đề không bảo nghiệm phải thực, nên chứng minh phải đúng cả khi nghiệm là số phức, và cả khi hai nghiệm trùng nhau." },
          { html: R`<div class="callout">Ví dụ này cũng chính là <b>Bài 12</b> của giáo trình. Vì vậy video này dạy <b>cả dạng</b>: biểu thức đối xứng ⇒ đưa về <b>tổng</b> và <b>tích</b>.</div>`,
            say: "Ví dụ này trùng với bài mười hai của giáo trình, bài đó có video riêng. Ở video này, thầy không chỉ giải một câu, mà dạy cả dạng: khi nào nhận ra, các bước chung, một bảng tra các biểu thức hay gặp, một ví dụ minh họa với số cụ thể, rồi mới giải ví dụ mẫu bằng bốn cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Khi nào là dạng 9?", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu nhận ra</span>Đề nói “nghiệm của phương trình…” rồi hỏi một đẳng thức về <b>tổng</b>, <b>tích</b>, <b>hiệu bình phương</b>, <b>biệt thức</b> của các nghiệm — mà <b>không bảo giải phương trình</b>.</div>`,
            say: "Nhận diện dạng. Em thấy đề nói: gọi x một, x hai, x ba là nghiệm của một phương trình, rồi yêu cầu chứng minh một đẳng thức, hoặc tính một giá trị theo các nghiệm đó, mà không bảo giải phương trình. Đấy là dạng chín. Ở đây ta không cần biết từng nghiệm, chỉ cần biết tổng và tích của chúng." },
          { html: R`<div class="box thm"><span class="lbl">Thế nào là đối xứng?</span>Biểu thức <b>đối xứng</b>: đổi chỗ các nghiệm cho nhau, giá trị không đổi.</div><div class="two"><div class="box ex"><span class="lbl">Đối xứng</span>$x_1^2+x_2^2$<br>$(x_1-x_2)^2$</div><div class="box warn"><span class="lbl">Không</span>$x_1-x_2$<br>$2x_1+x_2$</div></div>`,
            say: "Một khái niệm cần rõ: biểu thức đối xứng là biểu thức không đổi khi ta đổi chỗ các nghiệm cho nhau. x một bình cộng x hai bình là đối xứng. Bình phương của hiệu cũng đối xứng, vì đổi chỗ thì hiệu đổi dấu, nhưng bình phương lại như cũ. Còn chính hiệu x một trừ x hai thì không đối xứng, và hai x một cộng x hai cũng không." },
          { html: R`<div class="step"><b class="n">1</b><span>Viết $a_0z^n+\cdots+a_n=a_0\prod(z-z_k)$, đồng nhất hệ số.</span></div><div class="step"><b class="n">2</b><span>Viết biểu thức đối xứng qua $S_1=\sum z_k$, $S_2=\sum_{i\lt j}z_iz_j$, …</span></div><div class="step"><b class="n">3</b><span>Bậc 2: $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2$.</span></div>`,
            say: "Ba bước chung của dạng. Một: viết đa thức thành a không nhân tích các thừa số z trừ z k, rồi đồng nhất hệ số, đó chính là Viète. Hai: biểu diễn biểu thức đối xứng qua tổng các nghiệm, ký hiệu S một, và tổng các tích đôi một, ký hiệu S hai, và cứ thế. Ba: riêng bậc hai thì nhớ đẳng thức bình phương hiệu bằng bình phương tổng trừ bốn lần tích." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Viète — Ch. 0 §3.6</span></div><div class="chips"><span class="chip c2">Cách 2: công thức nghiệm — Ch. 0 §3.8</span></div><div class="chips"><span class="chip c3">Cách 3: $2ax_1+b$ — Ch. 0 §3.6</span></div><div class="chips"><span class="chip c4">Cách 4: Vandermonde — Ch. V §2.1–2.3</span></div>`,
            say: "Ví dụ mẫu có bốn cách. Cách một: Viète, mục ba chấm sáu chương không. Cách hai: công thức nghiệm bậc hai, mục ba chấm tám. Cách ba: một mẹo đại số, đưa hiệu hai nghiệm về biểu thức hai a x một cộng b. Cách bốn: định thức Vandermonde bình phương, lấy từ chương năm. Ta nhắc lý thuyết trước." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Viète, công thức nghiệm, định thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6 — Viète (cho Cách 1, 3)</span>$a_0z^n+\cdots+a_n=0$ có $n$ nghiệm trên $\mathbb C$ (kể cả bội):</div>$$z_1+\cdots+z_n=-\dfrac{a_1}{a_0}$$$$z_1z_2\cdots z_n=(-1)^n\dfrac{a_n}{a_0}$$`,
            say: "Lý thuyết thứ nhất, mục ba chấm sáu: định lý Viète. Phương trình bậc n có đúng n nghiệm phức, kể cả bội. Tổng các nghiệm bằng trừ a một chia a không. Tích các nghiệm bằng trừ một mũ n nhân a n chia a không. Nhớ kỹ hai dấu này: tổng luôn có dấu trừ, còn tích thì dấu phụ thuộc vào bậc." },
          { html: R`<div class="box def"><span class="lbl">Bậc 2</span>$ax^2+bx+c=0$:</div>$$x_1+x_2=-\dfrac ba$$$$x_1x_2=\dfrac ca$$<div class="callout">Ở đây $n=2$, $a_0=a$, $a_1=b$, $a_2=c$.</div>`,
            say: "Áp dụng cho bậc hai: a không là a, a một là b, a hai là c. Tổng hai nghiệm bằng trừ b chia a. Tích hai nghiệm bằng trừ một mũ hai nhân c chia a, mà trừ một bình bằng một, nên tích bằng c chia a. Đây là hai hệ thức em đã biết từ lớp chín, nay đúng cả với nghiệm phức." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.8 — Công thức nghiệm (cho Cách 2)</span>$r$ là một căn bậc hai của $b^2-4ac$ (có thể phức):</div>$$x_{1,2}=\dfrac{-b\pm r}{2a}$$`,
            say: "Lý thuyết thứ hai, mục ba chấm tám: công thức nghiệm bậc hai trên trường số phức. Gọi r là một căn bậc hai của b bình trừ bốn a c, r có thể là số phức. Khi đó hai nghiệm là trừ b cộng r chia hai a, và trừ b trừ r chia hai a. Công thức này đúng với mọi hệ số, không cần biệt thức dương." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.1, §2.3 (cho Cách 4)</span>$\det{}^tA=\det A$, $\ \det(AB)=\det A\det B$.<br>Suy ra:</div>$$\det(V\,{}^tV)=(\det V)^2$$`,
            say: "Lý thuyết thứ ba, từ chương năm. Định thức của ma trận chuyển vị bằng định thức của chính ma trận. Định thức của tích bằng tích các định thức. Ghép hai tính chất này, định thức của V nhân V chuyển vị bằng bình phương định thức của V. Đó là chìa khóa để biến bình phương của hiệu thành một định thức toàn tổng và tích." }
        ]}
      ]},

      /* ================= BẢNG TRA CỦA DẠNG ================= */
      { sec: "Bảng tra của dạng", title: "Biểu thức nào thì đổi ra tổng và tích thế nào?", scenes: [
        { title: "Các đẳng thức hay dùng", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự nghĩ trước</span>Đặt $S=x_1+x_2$, $P=x_1x_2$. Viết theo $S,P$:<br>① $x_1^2+x_2^2$<br>② $(x_1-x_2)^2$<br>③ $x_1^3+x_2^3$<br>④ $\dfrac1{x_1}+\dfrac1{x_2}$ (khi $P\neq0$)</div>`,
            say: "Bảng tra của dạng. Đặt S là tổng hai nghiệm, P là tích hai nghiệm. Em hãy dừng video và thử viết theo S và P bốn biểu thức sau: một, tổng hai bình phương. Hai, bình phương của hiệu. Ba, tổng hai lập phương. Bốn, tổng hai nghịch đảo, khi tích khác không. Viết xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="box def"><span class="lbl">① Tổng bình phương</span>Vì $(x_1+x_2)^2=x_1^2+x_2^2+2x_1x_2$:</div>$$x_1^2+x_2^2=S^2-2P$$`,
            say: "Một. Khai triển bình phương của tổng: bằng x một bình cộng x hai bình cộng hai x một x hai. Chuyển hai x một x hai sang, được tổng hai bình phương bằng S bình trừ hai P. Đây là công thức em sẽ dùng nhiều nhất, kể cả ở cách bốn." },
          { html: R`<div class="box def"><span class="lbl">② Bình phương hiệu</span></div>$$(x_1-x_2)^2=x_1^2+x_2^2-2x_1x_2$$$$=S^2-2P-2P$$$$=S^2-4P$$`,
            say: "Hai. Khai triển bình phương của hiệu: x một bình cộng x hai bình trừ hai x một x hai. Thay tổng bình phương bằng S bình trừ hai P, trừ thêm hai P nữa, được S bình trừ bốn P. Ví dụ mẫu của ta chính là đẳng thức này, rồi nhân thêm a bình." },
          { html: R`<div class="box def"><span class="lbl">③ Tổng lập phương</span></div>$$x_1^3+x_2^3=(x_1+x_2)^3-3x_1x_2(x_1+x_2)$$$$=S^3-3SP$$`,
            say: "Ba. Khai triển lập phương của tổng: x một mũ ba cộng x hai mũ ba cộng ba x một x hai nhân tổng. Chuyển phần thứ ba sang vế kia, được tổng hai lập phương bằng S mũ ba trừ ba nhân S nhân P." },
          { html: R`<div class="box def"><span class="lbl">④ Tổng nghịch đảo</span></div>$$\dfrac1{x_1}+\dfrac1{x_2}=\dfrac{x_1+x_2}{x_1x_2}=\dfrac SP$$<div class="callout">Cần $P\neq0$, tức $0$ không phải nghiệm.</div>`,
            say: "Bốn. Quy đồng mẫu: một chia x một cộng một chia x hai bằng x hai cộng x một chia x một x hai, tức S chia P. Nhớ điều kiện P khác không, nghĩa là số không không phải là nghiệm. Viết điều kiện này ra, thầy cô sẽ không trừ điểm." },
          { html: R`<table class="mini"><tr><th>Biểu thức</th><th>Theo $S,P$</th></tr><tr><td>$x_1^2+x_2^2$</td><td>$S^2-2P$</td></tr><tr><td>$(x_1-x_2)^2$</td><td>$S^2-4P$</td></tr><tr><td>$x_1^3+x_2^3$</td><td>$S^3-3SP$</td></tr><tr><td>$\frac1{x_1}+\frac1{x_2}$</td><td>$\frac SP$</td></tr></table><div class="callout">Tích các hiệu (bậc $\ge3$) ⇒ nghĩ tới $f'(x_i)$ hoặc Vandermonde (Bài 13).</div>`,
            say: "Gộp thành bảng cho em chụp lại. Với bậc cao hơn, bảng này đổi thành S một, S hai, S ba, nhưng ý tưởng giữ nguyên. Còn khi gặp tích của nhiều hiệu, ví dụ bình phương tích ba hiệu của phương trình bậc ba, thì nghĩ tới đạo hàm tại nghiệm, hoặc định thức Vandermonde. Đó là bài mười ba." }
        ]}
      ]},

      /* ================= VÍ DỤ MINH HỌA ================= */
      { sec: "Ví dụ minh họa của dạng", title: "Tính biểu thức mà không giải phương trình", scenes: [
        { title: "Phương trình có nghiệm phức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cho $x_1,x_2$ là nghiệm của $x^2-2x+5=0$. Không giải phương trình, tính $x_1^2+x_2^2$ và $x_1^3+x_2^3$.</div>`,
            say: "Một ví dụ minh họa trước khi vào ví dụ mẫu. Phương trình x bình trừ hai x cộng năm bằng không, gọi hai nghiệm là x một, x hai. Yêu cầu tính tổng hai bình phương và tổng hai lập phương, mà không giải phương trình. Em hãy dừng video và thử làm theo cách này trước.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Viète: $a=1$, $b=-2$, $c=5$</span></div>$$S=-\dfrac{-2}{1}=2$$$$P=\dfrac51=5$$<div class="callout">$b^2-4ac=-16\lt0$: hai nghiệm là số phức, Viète vẫn dùng được.</div>`,
            say: "Bước một, đọc hệ số: a bằng một, b bằng trừ hai, c bằng năm. Tổng S bằng trừ của trừ hai, tức là hai. Tích P bằng năm. Để ý biệt thức bằng bốn trừ hai mươi, bằng trừ mười sáu, âm. Nghiệm là số phức, nhưng Viète vẫn đúng, vì nó đúng trên trường số phức." },
          { html: R`<div class="step"><b class="n">2</b><span>Tổng bình phương</span></div>$$x_1^2+x_2^2=S^2-2P$$$$=2^2-2\cdot5=-6$$`,
            say: "Bước hai. Tổng hai bình phương bằng S bình trừ hai P. S bình là bốn, hai P là mười, bốn trừ mười bằng trừ sáu. Tổng bình phương âm, lạ quá phải không. Không sao, vì hai nghiệm không phải số thực, bình phương của số phức có thể có phần thực âm." },
          { html: R`<div class="step"><b class="n">3</b><span>Tổng lập phương</span></div>$$x_1^3+x_2^3=S^3-3SP$$$$=8-3\cdot2\cdot5=-22$$`,
            say: "Bước ba. Tổng hai lập phương bằng S mũ ba trừ ba S P. S mũ ba là tám. Ba nhân hai nhân năm là ba mươi. Tám trừ ba mươi bằng trừ hai mươi hai. Ta tính xong cả hai mà không cần giải phương trình." },
          { html: R`<div class="box ex"><span class="lbl">Kiểm lại (giải ra nghiệm)</span>$x_{1,2}=1\pm2i$.<br>$(1+2i)^2=-3+4i$<br>$x_1^2+x_2^2=2\cdot(-3)=-6$ ✔<br>$(x_1-x_2)^2=(4i)^2=-16=S^2-4P$ ✔</div>`,
            say: "Kiểm lại cho chắc: giải ra thì x bằng một cộng trừ hai i. Bình phương của một cộng hai i là trừ ba cộng bốn i. Nghiệm kia là liên hợp, bình phương cũng liên hợp, cộng lại bằng hai lần phần thực, là trừ sáu. Đúng. Hiệu hai nghiệm là bốn i, bình phương bằng trừ mười sáu, đúng bằng S bình trừ bốn P." },
          { html: R`<div class="box def"><span class="lbl">Bậc 3 cũng vậy</span>$x^3-6x^2+11x-6=0$:<br>$S_1=6$, $S_2=11$, $S_3=6$<br>$\sum x_i^2=S_1^2-2S_2=36-22=14$<br>(nghiệm $1,2,3$: $1+4+9=14$ ✔)</div>`,
            say: "Với phương trình bậc ba cũng vậy. Phương trình x mũ ba trừ sáu x bình cộng mười một x trừ sáu bằng không có tổng nghiệm bằng sáu, tổng tích đôi một bằng mười một, tích ba nghiệm bằng sáu. Tổng ba bình phương bằng S một bình trừ hai S hai, là ba mươi sáu trừ hai mươi hai, bằng mười bốn. Nghiệm thật là một, hai, ba, cộng bình phương đúng mười bốn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Viète", title: "Đưa về tổng và tích (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết $(x_1-x_2)^2$ theo $x_1+x_2$, $x_1x_2$; thay Viète; nhân $a^2$.</div>`,
            say: "Bây giờ vào ví dụ mẫu. Cách một: Viète. Em hãy dừng video và thử làm theo cách này trước. Viết bình phương hiệu theo tổng và tích, thay hệ thức Viète vào, rồi nhân hai vế với a bình.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Biến đổi hằng đẳng thức</span></div>$$(x_1-x_2)^2=x_1^2-2x_1x_2+x_2^2$$$$=(x_1+x_2)^2-4x_1x_2$$`,
            say: "Bước một, khai triển bình phương của hiệu: x một bình trừ hai x một x hai cộng x hai bình. Ta muốn xuất hiện bình phương của tổng. Bình phương của tổng có cộng hai x một x hai, ta đang có trừ hai, chênh nhau bốn lần x một x hai. Nên bình phương hiệu bằng bình phương tổng trừ bốn x một x hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay Viète</span></div>$$(x_1-x_2)^2=\left(-\dfrac ba\right)^2-4\cdot\dfrac ca$$$$=\dfrac{b^2}{a^2}-\dfrac{4c}a$$`,
            say: "Bước hai, thay Viète: tổng bằng trừ b chia a, tích bằng c chia a. Bình phương của trừ b chia a là b bình chia a bình, dấu trừ biến mất. Trừ bốn lần c chia a. Vậy bình phương hiệu bằng b bình chia a bình, trừ bốn c chia a." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân hai vế với $a^2$</span></div>$$a^2(x_1-x_2)^2=a^2\cdot\dfrac{b^2}{a^2}-a^2\cdot\dfrac{4c}a$$$$=b^2-4ac\quad\square$$`,
            say: "Bước ba, nhân cả hai vế với a bình. Số hạng đầu: a bình rút với a bình, còn b bình. Số hạng sau: a bình chia a còn a, được trừ bốn a c. Vậy a bình nhân bình phương hiệu bằng b bình trừ bốn a c, đúng điều phải chứng minh. Ba dòng là xong." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Công thức nghiệm", title: "Trừ hai nghiệm trực tiếp (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $x_1,x_2$ theo $r=\sqrt{b^2-4ac}$, trừ nhau, bình phương.</div>`,
            say: "Cách hai: công thức nghiệm. Em hãy dừng video và thử làm theo cách này trước. Viết hai nghiệm với r là một căn bậc hai của biệt thức, lấy hiệu, rồi bình phương.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Hai nghiệm, với $r^2=b^2-4ac$</span></div>$$x_1-x_2=\pm\left(\dfrac{-b+r}{2a}-\dfrac{-b-r}{2a}\right)=\pm\dfrac ra$$`,
            say: "Bước một. Hai nghiệm là trừ b cộng r và trừ b trừ r, cùng chia hai a. Lấy nghiệm này trừ nghiệm kia: trừ b triệt tiêu với cộng b, còn r trừ trừ r bằng hai r, chia hai a được r chia a. Dấu cộng trừ là vì ta không biết nghiệm nào đặt là x một." },
          { html: R`<div class="step"><b class="n">2</b><span>Bình phương — dấu $\pm$ biến mất</span></div>$$(x_1-x_2)^2=\dfrac{r^2}{a^2}$$$$a^2(x_1-x_2)^2=r^2=b^2-4ac\quad\square$$`,
            say: "Bước hai, bình phương: dấu cộng trừ biến mất, được r bình chia a bình. Nhân a bình thì còn r bình, mà r bình chính là b bình trừ bốn a c. Xong. Vì r được định nghĩa là một căn bậc hai, có thể phức, nên chứng minh này đúng cả khi biệt thức âm." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đặt hiệu vào 2ax₁ + b", title: "Dùng một nghiệm (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Chứng minh $2ax_1+b=a(x_1-x_2)$, rồi tính $(2ax_1+b)^2$ nhờ $ax_1^2+bx_1+c=0$.</div>`,
            say: "Cách ba: một mẹo đẹp. Em hãy dừng video và thử làm theo cách này trước. Chứng minh hai a x một cộng b bằng a nhân hiệu x một trừ x hai, rồi bình phương vế trái và dùng việc x một là nghiệm.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Từ $x_1+x_2=-\dfrac ba$ ⇒ $b=-a(x_1+x_2)$</span></div>$$2ax_1+b=2ax_1-ax_1-ax_2$$$$=a(x_1-x_2)$$`,
            say: "Bước một. Từ Viète, b bằng trừ a nhân tổng hai nghiệm. Thay vào hai a x một cộng b: hai a x một trừ a x một trừ a x hai. Gộp lại, còn a x một trừ a x hai, tức a nhân hiệu x một trừ x hai. Vậy bình phương vế trái chính là vế cần tính." },
          { html: R`<div class="step"><b class="n">2</b><span>Khai triển bình phương</span></div>$$(2ax_1+b)^2=4a^2x_1^2+4abx_1+b^2$$$$=4a(ax_1^2+bx_1+c)-4ac+b^2$$`,
            say: "Bước hai, khai triển: bốn a bình x một bình, cộng bốn a b x một, cộng b bình. Đặt bốn a ra ngoài hai số hạng đầu, và thêm bớt bốn a c để hiện ra đúng vế trái phương trình: bốn a nhân a x một bình cộng b x một cộng c, rồi trừ bốn a c, cộng b bình." },
          { html: R`<div class="step"><b class="n">3</b><span>$x_1$ là nghiệm ⇒ ngoặc bằng $0$</span></div>$$a^2(x_1-x_2)^2=b^2-4ac\quad\square$$<div class="callout">$2ax_1+b=f'(x_1)$ — cùng ý tưởng “đạo hàm tại nghiệm” của Bài 13.</div>`,
            say: "Bước ba. x một là nghiệm nên ngoặc bằng không, còn lại b bình trừ bốn a c. Ghép với bước một, ta được điều phải chứng minh. Để ý: hai a x một cộng b chính là đạo hàm của tam thức tại x một. Ý tưởng đạo hàm tại nghiệm sẽ trở lại rất mạnh ở bài mười ba." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Vandermonde", title: "Bình phương định thức (≈ 3 phút)", scenes: [
        { title: "Lập ma trận và nhân với chuyển vị", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Với $V$ hai dòng $(1,1)$, $(x_1,x_2)$: tính $\det V$, rồi $V\,{}^tV$.</div>`,
            say: "Cách bốn: định thức Vandermonde. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận V cấp hai, dòng một là một, một; dòng hai là x một, x hai. Tính định thức của V, rồi nhân V với chuyển vị của nó.", wait: 90 },
          { html: R`$$V=\begin{pmatrix}1&1\\x_1&x_2\end{pmatrix}$$$$\det V=x_2-x_1$$<div class="callout">$(\det V)^2=(x_1-x_2)^2$ — đúng đại lượng ta cần.</div>`,
            say: "Định thức cấp hai bằng tích đường chéo chính trừ tích đường chéo phụ: một nhân x hai trừ một nhân x một, bằng x hai trừ x một. Bình phương lên thì dấu không còn quan trọng, được đúng bình phương hiệu hai nghiệm, đại lượng ta cần." },
          { html: R`<div class="box warn"><span class="lbl">Đổi ký hiệu</span>Ở cách này đặt $S_k=x_1^k+x_2^k$ (<b>tổng lũy thừa</b>, không phải tổng tích đôi một ở bước chung).</div>$$V\,{}^tV=\begin{pmatrix}S_0&S_1\\S_1&S_2\end{pmatrix}$$`,
            say: "Lưu ý ký hiệu: riêng cách này ta gọi S k là tổng lũy thừa bậc k của hai nghiệm. Phần tử ở dòng i cột j của tích V nhân V chuyển vị là tích vô hướng dòng i với dòng j. Dòng một với dòng một được một cộng một, là S không bằng hai. Dòng một với dòng hai được S một. Dòng hai với dòng hai được S hai." },
          { html: R`$$\det(V\,{}^tV)=2S_2-S_1^2$$<div class="callout">Ch. V §2.3 và §2.1:<br>$\det(V\,{}^tV)=(\det V)^2$.</div>`,
            say: "Định thức của ma trận cấp hai này là hai nhân S hai trừ S một bình. Theo tính chất định thức của tích và của chuyển vị, nó bằng bình phương định thức V, tức bình phương hiệu hai nghiệm. Vậy chỉ cần tính S một và S hai theo hệ số." },
          { html: R`$$S_1=-\dfrac ba$$$$S_2=S_1^2-2\cdot\dfrac ca=\dfrac{b^2-2ac}{a^2}$$`,
            say: "S một là tổng hai nghiệm, bằng trừ b chia a. S hai là tổng bình phương, theo bảng tra bằng S một bình trừ hai lần tích, tức b bình chia a bình trừ hai c chia a, quy đồng được b bình trừ hai a c, chia a bình." },
          { html: R`$$2S_2-S_1^2=\dfrac{2b^2-4ac}{a^2}-\dfrac{b^2}{a^2}$$$$=\dfrac{b^2-4ac}{a^2}$$<div class="callout">Nhân $a^2$ ⇒ $a^2(x_1-x_2)^2=b^2-4ac$ $\square$</div>`,
            say: "Tính hai S hai trừ S một bình: hai nhân phân số được hai b bình trừ bốn a c chia a bình, trừ b bình chia a bình, còn b bình trừ bốn a c chia a bình. Nhân a bình vào, ta được điều phải chứng minh. Cách này dài hơn, nhưng tổng quát hóa được cho bậc ba." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Viète</td><td>0</td><td>1 phút</td><td>mặc định</td></tr><tr><td>2. Công thức nghiệm</td><td>0</td><td>1 phút</td><td>quên $S^2-4P$</td></tr><tr><td>3. $2ax_1+b$</td><td>0</td><td>1,5 phút</td><td>chỉ có một nghiệm</td></tr><tr><td>4. Vandermonde</td><td>V</td><td>3 phút</td><td>bậc 3 trở lên</td></tr></table>`,
            say: "Chọn cách nào? Viète khoảng một phút, là cách mặc định. Công thức nghiệm cũng một phút, hữu ích khi em quên đẳng thức bình phương hiệu. Cách ba khoảng một phút rưỡi, hay ở chỗ chỉ làm việc với một nghiệm. Vandermonde khoảng ba phút, phát huy sức mạnh khi lên bậc ba." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Biểu thức <b>đối xứng</b> của các nghiệm ⇒ đưa về tổng, tích (Viète), <b>không giải ra nghiệm</b>.<br>Tích các hiệu $x_i-x_j$ ⇒ nghĩ tới $f'(x_i)$ hoặc Vandermonde.</div>`,
            say: "Kết luận: với ví dụ này chọn cách một. Quy tắc chung của cả dạng: thấy biểu thức đối xứng của các nghiệm thì đổi sang tổng và tích bằng Viète, tuyệt đối không cần giải ra nghiệm. Còn khi gặp tích của các hiệu giữa các nghiệm, hãy nghĩ tới đạo hàm tại nghiệm hoặc định thức Vandermonde." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Ba đẳng thức và cách thử số", kind: "summary", steps: [
          { html: R`<div class="box def"><span class="lbl">Ba đẳng thức hay dùng</span>$x_1^2+x_2^2=S^2-2P$<br>$(x_1-x_2)^2=S^2-4P$<br>$x_1^3+x_2^3=S^3-3SP$</div>`,
            say: "Mẹo đầu tiên: thuộc ba đẳng thức này. Tổng bình phương bằng S bình trừ hai P. Bình phương hiệu bằng S bình trừ bốn P. Tổng lập phương bằng S mũ ba trừ ba S P. Ba dòng này giải quyết gần hết các câu hỏi bậc hai." },
          { html: R`<div class="box ex"><span class="lbl">Thử số 15 giây</span>$x^2-3x+2=0$: nghiệm $1,2$<br>$(1-2)^2=1$<br>$b^2-4ac=9-8=1$ ✔</div>`,
            say: "Mẹo thử lại: chọn một phương trình nghiệm đẹp. x bình trừ ba x cộng hai bằng không có nghiệm một và hai. Vế trái: một nhân bình phương của một trừ hai bằng một. Vế phải: chín trừ tám bằng một. Khớp. Chỉ mất mười lăm giây mà phát hiện ngay lỗi dấu hoặc quên hệ số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy dấu Viète</span>• Tổng $=-\dfrac ba$ (có dấu trừ).<br>• Tích của $n$ nghiệm có dấu $(-1)^n$.<br>• Quên nhân $a^2$ khi $a\neq1$.</div>`,
            say: "Bẫy thứ nhất là dấu. Tổng các nghiệm luôn có dấu trừ. Tích của n nghiệm có dấu trừ một mũ n, nên bậc ba thì tích bằng trừ số hạng tự do chia hệ số đầu. Bẫy thứ hai: khi a khác một mà quên nhân a bình, bài chứng minh sẽ sai ngay dòng cuối." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Đối xứng theo nghiệm ⇒ Viète.<br>② Thuộc ba đẳng thức theo $S,P$.<br>③ Nghiệm phức vẫn dùng Viète được.<br>④ Thử bằng phương trình nghiệm đẹp.</div>`,
            say: "Tổng kết. Một: biểu thức đối xứng theo các nghiệm thì đổi sang tổng và tích bằng Viète. Hai: thuộc ba đẳng thức theo S và P. Ba: Viète đúng cả khi nghiệm là số phức. Bốn: thử lại bằng một phương trình có nghiệm đẹp. Em muốn luyện thêm thì làm bài mười một, mười hai và mười ba." },
          { html: R`<div class="box q"><span class="lbl">Kết quả cần chứng minh</span></div>$$a^2(x_1-x_2)^2=b^2-4ac$$<div class="callout">Hệ quả: nghiệm kép $\iff b^2-4ac=0$.</div>`,
            say: "Đẳng thức ta vừa chứng minh bằng bốn cách: a bình nhân bình phương hiệu hai nghiệm bằng b bình trừ bốn a c. Từ đó thấy ngay: hai nghiệm trùng nhau khi và chỉ khi biệt thức bằng không. Cảm ơn em đã xem, chúc em ôn thi tốt." }
        ]}
      ]}
    ]
  };
})();
