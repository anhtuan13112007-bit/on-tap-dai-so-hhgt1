/* Video giải bài — Chương 4, e12: Bài 12 — Giáo trình (a: xác định f; b: Im f, Ker f, số chiều) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e12"] = {
    id: "g-e12", title: "Bài 12 — Xác định f từ giá trị trên cơ sở, rồi tìm Im f, Ker f", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 12 — Giáo trình</h3><div class="box q">Cho $f:\mathbb R^3\to\mathbb R^2$ là ánh xạ tuyến tính sao cho $$f(1,0,0)=(1,2),\quad f(0,1,0)=(-1,1),\quad f(0,0,1)=(2,3).$$ a) Xác định $f(x_1,x_2,x_3)$.<br>b) Tìm $\operatorname{Im}f$ và $\operatorname{Ker}f$. Tính $\dim\operatorname{Ker}f$ và $\dim\operatorname{Im}f$.</div>`,
            say: "Chào em. Bài mười hai của giáo trình có hai ý. Cho f từ R ba vào R hai, là ánh xạ tuyến tính, biết ảnh của ba vectơ cơ sở chính tắc: f của e một bằng một, hai; f của e hai bằng trừ một, một; f của e ba bằng hai, ba. Ý a: viết công thức f của x một, x hai, x ba. Ý b: tìm ảnh, nhân, và số chiều của chúng. Thầy sẽ chỉ em nhiều cách và cách nhanh nhất." },
          { html: R`<div class="chips"><span class="chip c1">Nguồn $\mathbb R^3$ (3 cột)</span><span class="chip c2">Đích $\mathbb R^2$</span><span class="chip c3">3 vector $e_j$ chính tắc</span></div><div class="callout">Cần: công thức $f$ · $\operatorname{Im}f$ · $\operatorname{Ker}f$ · hai số chiều.</div>`,
            say: "Gạch chân dữ kiện. Không gian nguồn là R ba, nên ma trận sẽ có ba cột. Không gian đích là R hai, ma trận có hai dòng. Ba vectơ được cho giá trị chính là cơ sở chính tắc, nhờ vậy mọi thứ rất gọn. Cần tìm bốn thứ: công thức của f, ảnh, nhân, và hai số chiều." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Hai dạng ghép lại", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Ý a) — Dạng 4</span>Biết $f$ trên một <b>cơ sở</b> ⇒ xác định được $f$ (mục 2.1).</div><div class="box def"><span class="lbl">Ý b) — Dạng 5</span>Tìm $\operatorname{Ker}f$, $\operatorname{Im}f$, hạng (mục 1.3).</div>`,
            say: "Nhận diện. Ý a thuộc dạng bốn: biết giá trị của f trên một cơ sở thì xác định được f, theo mục hai chấm một. Ý b thuộc dạng năm: tìm nhân, ảnh, hạng, theo mục một chấm ba. Hai dạng này thường đi cùng nhau, nên bài này rất đáng học kỹ." },
          { html: R`<div class="chips"><span class="chip c1">a) Cách 1 · $f=\sum x_jf(e_j)$ (Ch. IV)</span><span class="chip c2">a) Cách 2 · ma trận $A=(f(e_1)\,f(e_2)\,f(e_3))$</span><span class="chip c3">b) Cách 2 · giải hệ (Ch. II)</span><span class="chip c4">b) Cách 3 · số chiều + tích có hướng (Ch. IV, I)</span></div>`,
            say: "Về cách giải. Ý a có hai cách trình bày: dùng trực tiếp công thức tổng x j nhân f của e j, hoặc lập ma trận chuẩn có các cột là f của e j rồi nhân. Ý b có hai cách tìm nhân: giải hệ phương trình, kiến thức chương hai; hoặc đếm số chiều rồi lấy tích có hướng của hai dòng, kiến thức chương bốn và chương một. Phần ảnh dùng định thức hai nhân hai của chương năm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại lý thuyết của từng cách", scenes: [
        { title: "Chương IV: xác định f, Ker, Im", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.1</span>$\{e_1,\dots,e_n\}$ cơ sở, $f_1,\dots,f_n$ tùy ý ⇒ có duy nhất $f$ tuyến tính với $f(e_i)=f_i$, và $$f(x)=x_1f(e_1)+\cdots+x_nf(e_n).$$</div>`,
            say: "Lý thuyết thứ nhất, chương bốn, mục hai chấm một. Nếu e một đến e n là một cơ sở, thì với các vectơ f một đến f n tùy ý, có duy nhất một ánh xạ tuyến tính f biến e i thành f i. Công thức của nó: f của x bằng x một nhân f của e một, cộng, cộng x n nhân f của e n. Đó là công thức em sẽ dùng cho ý a." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.3, §2.4</span>$\operatorname{Im}f=L\big(f(e_1),\dots,f(e_n)\big)$; $\operatorname{Ker}f=\{x:f(x)=O\}$. Định lý số chiều: $$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V=3.$$</div>`,
            say: "Lý thuyết thứ hai. Ảnh của f là không gian sinh bởi các f của e j, vì f của x chính là tổ hợp tuyến tính của chúng. Nhân là tập các x mà f của x bằng không. Định lý số chiều: số chiều của ảnh cộng số chiều của nhân bằng số chiều của không gian nguồn, ở đây bằng ba." }
        ]},
        { title: "Chương II, III, V, I", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 · Ch. V</span>Hai vector $u,v\in\mathbb R^2$ độc lập ⇔ không cùng phương ⇔ $\det(u\ v)\neq0$. Hai vector độc lập trong không gian $2$ chiều ⇒ cơ sở ⇒ sinh ra cả $\mathbb R^2$.</div>`,
            say: "Lý thuyết thứ ba, chương ba và chương năm. Hai vectơ trong R hai độc lập khi và chỉ khi không cùng phương, tức là định thức của chúng khác không. Hai vectơ độc lập trong không gian hai chiều thì là một cơ sở của không gian đó, nên sinh ra cả R hai. Ta sẽ dùng điều này để kết luận ảnh bằng R hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3 · Ch. I §3.5–3.6</span>$f(x)=Ax=0$ là hệ thuần nhất: giải bằng cộng đại số hoặc Gauss. Mỗi phương trình là $d_i\cdot x=0$ ($d_i$ = dòng của $A$) ⇒ $\operatorname{Ker}f\perp d_1,d_2$ ⇒ $\operatorname{Ker}f=L(d_1\times d_2)$ nếu hạng $2$.</div>`,
            say: "Lý thuyết thứ tư, chương hai và chương một. Phương trình f của x bằng không là một hệ thuần nhất, giải bằng cộng đại số hoặc Gauss, chương hai. Mỗi phương trình của hệ là tích vô hướng của một dòng của ma trận với x bằng không. Vậy x vuông góc với cả hai dòng, và nếu hạng bằng hai thì nhân là đường thẳng sinh bởi tích có hướng của hai dòng, chương một." }
        ]}
      ]},

      /* ================= Ý a ================= */
      { sec: "Ý a) — Cách 1: f(x) = Σ xⱼ f(eⱼ)", title: "Xác định công thức của f", scenes: [
        { title: "Em hãy tự thử ý a", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Viết $x=(x_1,x_2,x_3)$ theo $e_1,e_2,e_3$ rồi dùng tính tuyến tính để tính $f(x)$.</div>`,
            say: "Em hãy dừng video và thử làm ý a theo cách một: viết x theo ba vectơ cơ sở, rồi dùng tính tuyến tính của f để tìm f của x. Chỉ cần vài dòng. Xong thì bấm tiếp.", wait: 60 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Mọi $x\in\mathbb R^3$ viết duy nhất theo cơ sở chính tắc:</span></div>$$x=x_1e_1+x_2e_2+x_3e_3$$`,
            say: "Bước một. Mọi vectơ x trong R ba viết được duy nhất dưới dạng x một nhân e một, cộng x hai nhân e hai, cộng x ba nhân e ba, vì e một, e hai, e ba là cơ sở chính tắc, chương ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$f$ tuyến tính ⇒ $f$ của tổng = tổng của $f$, hằng số đưa ra ngoài:</span></div>$$f(x)=x_1f(e_1)+x_2f(e_2)+x_3f(e_3)$$`,
            say: "Bước hai. Vì f tuyến tính, f của một tổng bằng tổng các f, và hằng số đưa ra ngoài. Do đó f của x bằng x một nhân f của e một, cộng x hai nhân f của e hai, cộng x ba nhân f của e ba. Đây là mệnh đề hai chấm một." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay giá trị đề cho:</span></div>$$f(x)=x_1(1,2)+x_2(-1,1)+x_3(2,3)$$`,
            say: "Bước ba. Thay các giá trị đề cho: f của x bằng x một nhân một, hai; cộng x hai nhân trừ một, một; cộng x ba nhân hai, ba. Bây giờ chỉ còn là cộng các vectơ theo từng tọa độ." },
          { html: R`<div class="step"><b class="n">4</b><span>Tọa độ thứ nhất: cộng các số đứng đầu.</span></div>$$x_1\cdot1+x_2\cdot(-1)+x_3\cdot2=x_1-x_2+2x_3$$`,
            say: "Bước bốn. Cộng từng tọa độ. Tọa độ thứ nhất: x một nhân một, cộng x hai nhân trừ một, cộng x ba nhân hai. Rút gọn được x một trừ x hai cộng hai x ba. Đây là tọa độ thứ nhất của f của x." },
          { html: R`<div class="step"><b class="n">5</b><span>Tọa độ thứ hai: cộng các số đứng sau.</span></div>$$x_1\cdot2+x_2\cdot1+x_3\cdot3=2x_1+x_2+3x_3$$`,
            say: "Bước năm. Tọa độ thứ hai: x một nhân hai, cộng x hai nhân một, cộng x ba nhân ba. Rút gọn được hai x một cộng x hai cộng ba x ba. Đây là tọa độ thứ hai của f của x." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả ý a)</span>$$f(x_1,x_2,x_3)=(x_1-x_2+2x_3,\ \ 2x_1+x_2+3x_3)$$</div><div class="callout">Thử nhanh: $x=e_2=(0,1,0)$ cho $(-1,1)$ ✔ đúng $f(e_2)$.</div>`,
            say: "Kết luận ý a. F của x một, x hai, x ba bằng cặp: x một trừ x hai cộng hai x ba, và hai x một cộng x hai cộng ba x ba. Thử nhanh: thay x bằng e hai, tức là không, một, không, ta được trừ một, một, đúng bằng f của e hai đề cho. Cách một mất khoảng ba mươi giây." }
        ]}
      ]},
      { sec: "Ý a) — Cách 2: ma trận chuẩn", title: "Cách khác: lập ma trận A rồi nhân", scenes: [
        { title: "Ma trận có cột là f(eⱼ)", kind: "practice", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2</span>Ma trận chuẩn $A$ có cột $j$ là $f(e_j)$ (viết thành cột):</div>$$A=\begin{pmatrix}1&-1&2\\2&1&3\end{pmatrix}$$`,
            say: "Cách hai cho ý a: lập ma trận chuẩn. Ma trận A có cột thứ j là f của e j, viết thành cột, chương bốn mục hai chấm hai. Cột một là một, hai. Cột hai là trừ một, một. Cột ba là hai, ba. Ta được ma trận hai nhân ba: dòng một là một, trừ một, hai; dòng hai là hai, một, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$f(x)=Ax$: nhân từng dòng với cột $x$.</span></div>$$A\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}x_1-x_2+2x_3\\2x_1+x_2+3x_3\end{pmatrix}$$`,
            say: "Rồi f của x bằng A nhân x. Dòng một nhân với x cho x một trừ x hai cộng hai x ba. Dòng hai nhân với x cho hai x một cộng x hai cộng ba x ba. Cùng kết quả với cách một. Điểm lợi của cách hai là ta có sẵn ma trận A cho ý b." }
        ]}
      ]},

      /* ================= Ý b — Im ================= */
      { sec: "Ý b) — Im f và số chiều", title: "Ảnh của f: hai cột không cùng phương", scenes: [
        { title: "Em hãy tự thử ý b", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Im $f$ sinh bởi những vector nào? Có bao nhiêu vector độc lập? Từ đó suy ra $\dim\operatorname{Im}f$ và $\dim\operatorname{Ker}f$.</div>`,
            say: "Em hãy dừng video và thử ý b: ảnh của f sinh bởi những vectơ nào, trong đó có bao nhiêu vectơ độc lập, từ đó suy ra số chiều của ảnh, rồi dùng định lý số chiều suy ra số chiều của nhân. Hãy làm phần ảnh trước, phần nhân sau.", wait: 90 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>$\operatorname{Im}f=L\big(f(e_1),f(e_2),f(e_3)\big)$ vì $f(x)=\sum x_jf(e_j)$.</span></div>$$\operatorname{Im}f=L\big((1,2),(-1,1),(2,3)\big)$$`,
            say: "Bước một. Vì f của x bằng tổng x j nhân f của e j, nên mọi vectơ của ảnh là tổ hợp của ba vectơ f của e j. Vậy ảnh của f là không gian sinh bởi một, hai; trừ một, một; và hai, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Hai vector đầu có định thức:</span></div>$$\begin{vmatrix}1&-1\\2&1\end{vmatrix}=1\cdot1-(-1)\cdot2=1+2=3\neq0$$`,
            say: "Bước hai. Kiểm tra hai vectơ đầu có độc lập không, bằng định thức hai nhân hai, chương năm. Một nhân một trừ trừ một nhân hai bằng một cộng hai bằng ba, khác không. Vậy một, hai và trừ một, một không cùng phương, chúng độc lập." },
          { html: R`<div class="step"><b class="n">3</b><span>Hai vector độc lập trong $\mathbb R^2$ ($\dim=2$) ⇒ cơ sở của $\mathbb R^2$.</span></div>$$\operatorname{Im}f=\mathbb R^2,\quad\dim\operatorname{Im}f=\operatorname{rank}f=2$$`,
            say: "Bước ba. Hai vectơ độc lập trong không gian hai chiều là một cơ sở của không gian đó, chương ba. Suy ra ảnh của f chứa một cơ sở của R hai, tức ảnh bằng R hai, số chiều bằng hai, và hạng của f bằng hai. Do đó f là toàn ánh." },
          { html: R`<div class="step"><b class="n">4</b><span>Định lý số chiều (Ch. IV §1.3):</span></div>$$\dim\operatorname{Ker}f=\dim V-\dim\operatorname{Im}f=3-2=1$$`,
            say: "Bước bốn. Theo định lý số chiều, số chiều của nhân bằng số chiều của nguồn trừ số chiều của ảnh, tức ba trừ hai bằng một. Vậy nhân là một đường thẳng trong R ba. Bây giờ ta phải tìm vectơ chỉ phương của đường thẳng đó, bằng hai cách." }
        ]}
      ]},

      /* ================= Ý b — Ker, Cách 2 ================= */
      { sec: "Ý b) — Cách 2: giải hệ tìm Ker", title: "Giải hệ thuần nhất f(x) = 0", scenes: [
        { title: "Em hãy tự thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Viết hệ $f(x)=(0,0)$ gồm 2 phương trình 3 ẩn, giải (cộng đại số hoặc Gauss), đọc cơ sở của $\operatorname{Ker}f$.</div>`,
            say: "Em hãy dừng video và thử cách hai để tìm nhân: viết hệ f của x bằng không, hai phương trình ba ẩn, rồi giải bằng cộng đại số hoặc khử Gauss. Em đã biết nhân có số chiều một nên chỉ có một ẩn tự do.", wait: 90 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>$f(x)=(0,0)$ cho hệ:</span></div>$$\begin{cases}x_1-x_2+2x_3=0&(1)\\2x_1+x_2+3x_3=0&(2)\end{cases}$$`,
            say: "Bước một. Nhân là tập x để f của x bằng không vectơ, tức cả hai tọa độ bằng không. Ta được hệ hai phương trình: một, x một trừ x hai cộng hai x ba bằng không; hai, hai x một cộng x hai cộng ba x ba bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Hệ số của $x_2$ đối nhau ($-1$ và $+1$) ⇒ cộng (1) và (2):</span></div>$$3x_1+0\cdot x_2+5x_3=0\ \Rightarrow\ 3x_1+5x_3=0$$`,
            say: "Bước hai. Em nhìn thấy hệ số của x hai ở hai phương trình là trừ một và cộng một, đối nhau. Vậy cộng hai phương trình lại, x hai biến mất: một cộng hai bằng ba x một, hai cộng ba bằng năm x ba. Ta được ba x một cộng năm x ba bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$x_3$ là ẩn tự do. Đặt $x_3=3t$ để khỏi phân số:</span></div>$$3x_1=-5\cdot3t\ \Rightarrow\ x_1=-5t$$`,
            say: "Bước ba. Ẩn tự do là x ba. Để tránh phân số, đặt x ba bằng ba t. Khi đó ba x một bằng trừ năm nhân ba t, chia hai vế cho ba được x một bằng trừ năm t." },
          { html: R`<div class="step"><b class="n">4</b><span>Từ (1): $x_2=x_1+2x_3$.</span></div>$$x_2=-5t+2\cdot3t=-5t+6t=t$$`,
            say: "Bước bốn. Quay lại phương trình một: x hai bằng x một cộng hai x ba. Thay vào: trừ năm t cộng hai nhân ba t, bằng trừ năm t cộng sáu t, bằng t. Vậy x hai chính là t, không cần phân số." },
          { html: R`<div class="step"><b class="n">5</b><span>Nghiệm tổng quát:</span></div>$$x=(-5t,\ t,\ 3t)=t\,(-5,\ 1,\ 3)$$$$\operatorname{Ker}f=L\big((-5,1,3)\big),\quad\dim=1$$`,
            say: "Bước năm. Nghiệm tổng quát là trừ năm t, t, ba t, tức t nhân vectơ trừ năm, một, ba. Vậy nhân của f là không gian sinh bởi vectơ trừ năm, một, ba, số chiều bằng một, khớp với định lý số chiều." },
          { html: R`<div class="step"><b class="n">6</b><span>Thử lại $(-5,1,3)$ vào cả hai phương trình:</span></div>$$(1):\ -5-1+6=0\qquad(2):\ -10+1+9=0\ ✔$$`,
            say: "Thử lại. Phương trình một: trừ năm trừ một cộng sáu bằng không. Phương trình hai: trừ mười cộng một cộng chín bằng không. Cả hai đều đúng. Cách hai mất khoảng hai phút." },
          { html: R`<div class="box sum"><span class="lbl">Nếu muốn dùng Gauss (Ch. II)</span>$D_2-2D_1$ trên $\begin{pmatrix}1&-1&2\\2&1&3\end{pmatrix}$ cho $(0,\ 3,\ -1)$ ⇒ $x_3=3x_2$; $x_2=t$ ⇒ $x_3=3t$, $x_1=x_2-2x_3=-5t$. Cùng đáp số.</div>`,
            say: "Nếu em quen khử Gauss thì làm thế này. Lấy dòng hai trừ hai lần dòng một: hai trừ hai bằng không, một cộng hai bằng ba, ba trừ bốn bằng trừ một. Dòng mới là không, ba, trừ một, tức ba x hai trừ x ba bằng không, nên x ba bằng ba x hai. Đặt x hai bằng t, x ba bằng ba t, x một bằng x hai trừ hai x ba bằng trừ năm t. Cùng đáp số." }
        ]}
      ]},

      /* ================= Ý b — Ker, Cách 3 ================= */
      { sec: "Ý b) — Cách 3: số chiều + tích có hướng", title: "Ker bằng tích có hướng của hai dòng", scenes: [
        { title: "Em hãy tự thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Hai dòng của $A$ là $d_1=(1,-1,2)$, $d_2=(2,1,3)$. Tính $d_1\times d_2$ và kiểm tra nó thuộc $\operatorname{Ker}f$.</div>`,
            say: "Em hãy dừng video và thử cách ba: lấy hai dòng của ma trận A, tính tích có hướng của chúng, rồi kiểm tra vectơ đó có thuộc nhân không. Chú ý em lấy dòng của ma trận, không phải các vectơ f của e j.", wait: 60 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>$f(x)=0\iff d_1\cdot x=0$ và $d_2\cdot x=0$, với $d_1,d_2$ là các <b>dòng</b> của $A$.</span></div><div class="box warn"><span class="lbl">Lưu ý</span>Dòng của $A$ là hệ số trong công thức $f$: $(1,-1,2)$ và $(2,1,3)$. Đừng nhầm với $f(e_j)$ (là <b>cột</b>).</div>`,
            say: "Bước một. Phương trình f của x bằng không nghĩa là hai tích vô hướng, d một chấm x và d hai chấm x, đều bằng không, với d một, d hai là hai dòng của ma trận A. Chú ý: dòng của A là các hệ số trong công thức của f, một, trừ một, hai và hai, một, ba. Đừng nhầm với f của e j, đó là các cột." },
          { html: R`<div class="step"><b class="n">2</b><span>$d_1,d_2$ không cùng phương ($\dim\operatorname{Ker}=1$) ⇒ $x\perp d_1,d_2$ nên $x\parallel d_1\times d_2$.</span></div>`,
            say: "Bước hai. Hai dòng này không cùng phương, vì hạng bằng hai. Vectơ x vuông góc với cả hai dòng thì song song với tích có hướng của hai dòng. Mà nhân có số chiều một nên nhân chính là đường thẳng sinh bởi tích có hướng d một nhân d hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 1: $(-1)\cdot3-2\cdot1$.</span></div>$$(1,-1,2)\times(2,1,3):\quad c_1=(-1)(3)-(2)(1)=-3-2=-5$$`,
            say: "Bước ba, tính từng thành phần. Thành phần thứ nhất bằng y một nhân z hai trừ z một nhân y hai, tức trừ một nhân ba trừ hai nhân một, bằng trừ ba trừ hai bằng trừ năm." },
          { html: R`<div class="step"><b class="n">4</b><span>Thành phần 2: $2\cdot2-1\cdot3$.</span></div>$$c_2=(2)(2)-(1)(3)=4-3=1$$`,
            say: "Thành phần thứ hai bằng z một nhân x hai trừ x một nhân z hai, tức hai nhân hai trừ một nhân ba, bằng bốn trừ ba bằng một. Em để ý thành phần ở giữa viết theo thứ tự z nhân x trừ x nhân z, đừng viết ngược thành x nhân z trừ z nhân x." },
          { html: R`<div class="step"><b class="n">5</b><span>Thành phần 3: $1\cdot1-(-1)\cdot2$.</span></div>$$c_3=(1)(1)-(-1)(2)=1+2=3$$`,
            say: "Thành phần thứ ba bằng x một nhân y hai trừ y một nhân x hai, tức một nhân một trừ trừ một nhân hai, bằng một cộng hai bằng ba. Vậy tích có hướng là trừ năm, một, ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$$\operatorname{Ker}f=L\big((-5,1,3)\big),\quad\dim\operatorname{Ker}f=1$$ $f(-5,1,3)=(-5-1+6,\ -10+1+9)=(0,0)$ ✔</div>`,
            say: "Vậy nhân của f là không gian sinh bởi trừ năm, một, ba, đúng bằng kết quả cách hai. Thử lại bằng cách thay vào công thức của f: trừ năm trừ một cộng sáu bằng không; trừ mười cộng một cộng chín bằng không. Cách ba chỉ mất khoảng ba mươi giây đến một phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào dùng</b></td></tr><tr><td>a) $\sum x_jf(e_j)$</td><td>Ch. IV</td><td>≈ 30 giây</td><td>luôn dùng cho ý a</td></tr><tr><td>b) Giải hệ</td><td>Ch. II</td><td>≈ 2 phút</td><td>ma trận lớn, hạng thấp</td></tr><tr><td>b) Số chiều + $\times$</td><td>Ch. IV, I</td><td>≈ 1 phút</td><td>$2\times3$ hạng 2</td></tr></table>`,
            say: "Bảng so sánh. Với ý a, cách một dùng công thức tổng x j nhân f của e j, chương bốn, mất ba mươi giây, em luôn dùng. Với ý b, cách hai giải hệ, chương hai, mất khoảng hai phút, dùng khi ma trận lớn hơn hay hạng thấp. Cách ba đếm số chiều rồi tích có hướng, chương bốn và chương một, chỉ khoảng một phút, nhưng chỉ hợp với ma trận hai nhân ba có hạng hai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Bài này</span>a) Cách 1 (30 giây). b) <b>Cách 3</b>: định thức $2\times2\neq0$ ⇒ $\operatorname{Im}f=\mathbb R^2$, $\dim\operatorname{Ker}f=1$; Ker $=L(d_1\times d_2)$.</div><div class="callout">Quy tắc: ma trận <b>$2\times3$ hạng 2</b> ⇒ Ker = tích có hướng hai dòng. Ma trận lớn hơn hoặc hạng thấp hơn ⇒ giải hệ / Gauss.</div>`,
            say: "Vậy bài này: ý a dùng cách một, ba mươi giây. Ý b dùng cách ba: một định thức hai nhân hai khác không cho ảnh bằng R hai và số chiều nhân bằng một, rồi tích có hướng hai dòng cho nhân. Quy tắc chung: ma trận hai nhân ba hạng hai thì nhân là tích có hướng hai dòng. Còn ma trận lớn hơn, hoặc hạng thấp hơn, thì giải hệ hay khử Gauss." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, tránh lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo 1</span>$A$ cỡ $2\times3$ hạng $2$ ⇒ <b>Ker luôn là đường thẳng</b> sinh bởi tích có hướng hai dòng. Không cần giải hệ.</div><div class="box ex"><span class="lbl">⚡ Mẹo 2</span>Hạng $2$ của ma trận $2\times n$ ⇔ có một định thức con cấp $2$ khác $0$: hai cột đầu cho $3\neq0$ là đủ.</div>`,
            say: "Mẹo một. Với ma trận hai nhân ba có hạng hai, nhân luôn là một đường thẳng, sinh bởi tích có hướng hai dòng. Em không cần giải hệ. Mẹo hai. Hạng của ma trận hai dòng bằng hai khi và chỉ khi có một định thức con cấp hai khác không. Ở đây hai cột đầu cho định thức ba, khác không, là đủ để kết luận hạng hai, ảnh bằng R hai." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử lại trong 10–30 giây</span>• Thay vectơ vào cả hai phương trình: $f(-5,1,3)=(0,0)$.<br>• $\dim\operatorname{Im}+\dim\operatorname{Ker}=2+1=3$ = số cột ✔.<br>• Ý a: thay $e_1,e_2,e_3$ phải ra đúng ba giá trị đề cho.</div>`,
            say: "Cách thử lại nhanh. Thứ nhất, thay vectơ nhân vào cả hai tọa độ của f, phải ra không, không. Thứ hai, số chiều ảnh cộng số chiều nhân phải bằng số cột, ở đây hai cộng một bằng ba. Thứ ba, với ý a, thay lần lượt e một, e hai, e ba vào công thức vừa tìm, phải ra đúng ba giá trị đề cho ban đầu. Mất khoảng hai mươi giây." }
        ]},
        { title: "Lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1</span>Lấy <b>cột</b> thay vì <b>dòng</b> để tính tích có hướng: $(1,2)\times(-1,1)$ không có nghĩa trong $\mathbb R^2$. Tích có hướng dùng hai <b>dòng</b> $d_1,d_2\in\mathbb R^3$.</div><div class="box warn"><span class="lbl">Bẫy 2</span>$\dim\operatorname{Ker}f=$ số <b>cột</b> − hạng $=3-2=1$, không phải $2-2=0$.</div>`,
            say: "Bẫy một: lấy các cột thay vì các dòng để tính tích có hướng. Các cột chỉ có hai tọa độ, nằm trong R hai, tích có hướng không có nghĩa. Em phải lấy hai dòng, mỗi dòng có ba tọa độ. Bẫy hai: số chiều của nhân bằng số cột trừ hạng, bằng ba trừ hai bằng một, không phải hai trừ hai bằng không. Nhiều bạn lấy số dòng nên kết luận sai nhân bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3</span>Đề hỏi $\dim\operatorname{Im}f$ <b>và</b> $\dim\operatorname{Ker}f$: ghi cả hai số, không chỉ nêu tập sinh.<br>Ker có số chiều $1$ thì cơ sở chỉ gồm <b>một</b> vector khác $0$.</div>`,
            say: "Bẫy ba: đề yêu cầu tính cả hai số chiều, nên phải ghi rõ: số chiều của ảnh bằng hai, số chiều của nhân bằng một. Và khi số chiều của nhân bằng một, cơ sở chỉ có một vectơ khác không. Nếu em viết hai vectơ độc lập vào cơ sở của nhân, tức là đã làm sai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả Bài 12</span>a) $f(x_1,x_2,x_3)=(x_1-x_2+2x_3,\ 2x_1+x_2+3x_3)$.<br>b) $\operatorname{Im}f=\mathbb R^2$ ($\dim2$); $\operatorname{Ker}f=L\big((-5,1,3)\big)$ ($\dim1$); $2+1=3$ ✔.</div>`,
            say: "Tổng kết. Ý a: f của x một, x hai, x ba bằng cặp x một trừ x hai cộng hai x ba, hai x một cộng x hai cộng ba x ba. Ý b: ảnh bằng R hai, số chiều hai; nhân là không gian sinh bởi trừ năm, một, ba, số chiều một; và hai cộng một bằng ba, khớp với định lý số chiều." },
          { html: R`<div class="callout">① $f(x)=\sum x_jf(e_j)$; ② ma trận chuẩn: cột là $f(e_j)$; ③ $\dim\operatorname{Ker}=$ số cột − hạng; ④ $2\times3$ hạng 2: Ker = $L(d_1\times d_2)$; ⑤ luôn thử lại.</div>`,
            say: "Năm điều cần nhớ. Một: f của x bằng tổng x j nhân f của e j. Hai: ma trận chuẩn có các cột là f của e j. Ba: số chiều của nhân bằng số cột trừ hạng. Bốn: ma trận hai nhân ba hạng hai thì nhân sinh bởi tích có hướng hai dòng. Năm: luôn thử lại bằng cách thay vào. Em xem tiếp bài mười một để luyện thêm nhé." }
        ]}
      ]}
    ]
  };
})();
