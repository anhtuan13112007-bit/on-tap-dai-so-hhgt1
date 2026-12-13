/* Video giải bài — Chương 4, x8: Bài bổ sung — D = đạo hàm trên R_2[X]: ma trận, Ker, Im, D^3 = 0 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/x8"] = {
    id: "g-x8", title: "Bài bổ sung — Phép đạo hàm trên R₂[X]: ma trận, Ker, Im và D³ = 0", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung — phép đạo hàm trên $\mathbb R_2[X]$</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $D:\mathbb R_2[X]\to\mathbb R_2[X]$, $D(P)=P'$. Tìm ma trận của $D$ trong cơ sở $(1,X,X^2)$, tìm $\operatorname{Ker}D$, $\operatorname{Im}D$ và chứng minh $D^3=0$.</div>`,
            say: "Chào em. Bài bổ sung hôm nay: cho D đi từ không gian các đa thức bậc không quá hai vào chính nó, D của P bằng P phẩy, tức là đạo hàm. Đề yêu cầu bốn việc: tìm ma trận của D trong cơ sở một, X, X bình phương; tìm nhân của D; tìm ảnh của D; và chứng minh D lập phương bằng không. Thầy sẽ đi thật chậm, từng ý một." },
          { html: R`<div class="chips"><span class="chip c1">$\mathbb R_2[X]$: đa thức bậc $\le2$</span><span class="chip c2">$D(P)=P'$</span><span class="chip c3">cơ sở $(1,X,X^2)$</span></div><div class="callout">Gạch chân: không gian có số chiều $\dim\mathbb R_2[X]=2+1=\mathbf 3$ (không phải 2!).</div>`,
            say: "Gạch chân các dữ kiện. Không gian là đa thức bậc không quá hai. Số chiều của nó bằng hai cộng một bằng ba, đừng nhầm là hai, vì ta có ba hệ số là hệ số tự do, hệ số của X và hệ số của X bình phương. Cơ sở đề cho gồm ba đa thức một, X, X bình phương. Vậy ma trận của D sẽ là ma trận ba nhân ba." },
          { html: R`<div class="box q"><span class="lbl">Bốn việc phải làm</span>① Ma trận $M$ của $D$.<br>② $\operatorname{Ker}D$.<br>③ $\operatorname{Im}D$.<br>④ $D^3=0$.</div><div class="callout">Phần tử: $P=a_0+a_1X+a_2X^2$ có tọa độ $(a_0,a_1,a_2)$.</div>`,
            say: "Bốn việc cần làm là: một, tìm ma trận M của D; hai, tìm nhân; ba, tìm ảnh; bốn, chứng minh D lập phương bằng không. Mỗi đa thức P bằng a không cộng a một nhân X cộng a hai nhân X bình phương có tọa độ trong cơ sở là a không, a một, a hai. Ta sẽ làm bài bằng hai cách và so sánh." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — ánh xạ trên đa thức / hàm", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8 — Ánh xạ trên không gian đa thức</span>$f$ cho bởi đạo hàm, nhân với đa thức, thế $X+h$…; cơ sở $1,X,X^2,\dots$ <b>Từ khóa:</b> “$\mathbb R_n[X]$”, “đạo hàm”.</div><div class="step"><b class="n">1</b><span>Tính ảnh <b>từng vectơ cơ sở</b>, viết theo cơ sở đích, xếp thành cột.</span></div><div class="step"><b class="n">2</b><span>Ker, Im, khả nghịch: đọc từ ma trận hoặc lập luận bậc đa thức.</span></div>`,
            say: "Bài này thuộc dạng tám: ánh xạ trên không gian đa thức hoặc không gian hàm. Từ khóa để nhận ra: kí hiệu R n của X và phép đạo hàm. Các bước chung gồm hai bước. Bước một: tính ảnh của từng vectơ cơ sở, viết theo cơ sở đích rồi xếp tọa độ thành cột. Bước hai: tìm nhân, ảnh, tính khả nghịch bằng cách đọc ma trận, hoặc lập luận bằng bậc của đa thức." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ma trận</span><span class="chip c2">Cách 2: lập luận trực tiếp</span></div><div class="callout">Cách 1: Ch. IV §2.2, §2.3, §1.3 (≈ 2 phút). Cách 2: lớp 12 (≈ 10 giây cho $D^3=0$).</div>`,
            say: "Với bài này có hai cách. Cách một dùng ma trận, kiến thức ở mục hai chấm hai, hai chấm ba và một chấm ba của chương bốn, mất khoảng hai phút. Cách hai là lập luận trực tiếp bằng kiến thức đạo hàm lớp mười hai, mất chừng mười giây cho phần D lập phương bằng không. Ta sẽ làm cả hai cách đến cùng." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo nhận ra</span>Đạo hàm làm <b>hạ bậc</b> đa thức: $\deg P'=\deg P-1$. Nên $D(1)=0$, ma trận có cột đầu bằng $0$ và các số khác 0 chỉ nằm <b>ngay trên</b> đường chéo.</div>`,
            say: "Một mẹo nhìn nhanh. Đạo hàm làm hạ bậc đa thức đi một bậc. Vì vậy, ảnh của một là không, ảnh của X là hằng số, ảnh của X bình phương là bậc nhất. Hệ quả: cột đầu của ma trận bằng không, và các số khác không chỉ nằm ngay phía trên đường chéo chính. Ma trận như vậy sẽ có nhiều tính chất đẹp mà ta sẽ thấy ở ý cuối." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho hai cách", scenes: [
        { title: "Đa thức, tọa độ, ma trận (Ch. III, Ch. IV §2.2)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III — Đa thức là vectơ</span>$\mathbb R_2[X]$ có cơ sở $(1,X,X^2)$, $\dim=3$. Tọa độ của $a_0+a_1X+a_2X^2$ là $(a_0,a_1,a_2)$.</div><div class="callout">Tổng quát: $\dim\mathbb R_n[X]=n+1$.</div>`,
            say: "Kiến thức thứ nhất, từ chương ba: đa thức là vectơ. Không gian R hai của X có cơ sở một, X, X bình phương và số chiều bằng ba. Tọa độ của đa thức a không cộng a một X cộng a hai X bình phương chính là ba hệ số a không, a một, a hai. Tổng quát, số chiều của R n của X bằng n cộng một, em đừng quên cộng một." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2 — Ma trận biểu diễn</span>Cột $j$ của $M_{\mathcal B}^{\mathcal B}(f)$ là <b>tọa độ của $f(b_j)$</b> trong cơ sở $\mathcal B$.</div><div class="callout">Chỉ số dưới = cơ sở nguồn, chỉ số trên = cơ sở đích.</div>`,
            say: "Kiến thức thứ hai, mục hai chấm hai: ma trận biểu diễn. Cột thứ j của ma trận là tọa độ của ảnh của vectơ cơ sở thứ j, tính trong cơ sở đích. Theo quy ước giáo trình, chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích. Ở bài này nguồn và đích cùng là cơ sở một, X, X bình phương." }
        ]},
        { title: "Nhân, ảnh, định lý số chiều (Ch. IV §1.3)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">§1.3 — Ker và Im</span>$\operatorname{Ker}f=\{x:f(x)=O\}$ ⇒ đọc từ <b>nghiệm của $Mx=0$</b>.<br>$\operatorname{Im}f$ ⇒ sinh bởi <b>các cột</b> của $M$ (qua tọa độ).</div>`,
            say: "Kiến thức thứ ba, mục một chấm ba. Nhân của f là tập các vectơ có ảnh bằng không; theo tọa độ, đó là nghiệm của hệ M nhân x bằng không. Ảnh của f là không gian sinh bởi các cột của ma trận, tức là sinh bởi các ảnh của vectơ cơ sở. Hai khái niệm này hay bị lẫn, nên em nhớ: nhân là nghiệm, ảnh là không gian sinh bởi cột." },
          { html: R`<div class="box thm"><span class="lbl">Định lý số chiều</span>$\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$ ($V$ là không gian <b>nguồn</b>).</div><div class="callout">Ở đây $\dim V=3$, $\dim\operatorname{Im}f=\operatorname{rank}M$.</div>`,
            say: "Kiến thức thứ tư, định lý số chiều: số chiều của nhân cộng số chiều của ảnh bằng số chiều của không gian nguồn. Ở bài này không gian nguồn có số chiều ba. Số chiều của ảnh bằng hạng của ma trận. Định lý này sẽ cho ta một phép thử rất nhanh sau khi tìm xong nhân và ảnh." }
        ]},
        { title: "Hợp ánh xạ ↔ tích ma trận (§2.3), đạo hàm (lớp 12)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">§2.3 — Hợp ↔ tích</span>$M(h\circ f)=M(h)M(f)$ ⇒ $M(D^k)=M^k$.</div><div class="callout">$D^3=D\circ D\circ D$ có ma trận $M^3$; $D^3=0\iff M^3=O$.</div>`,
            say: "Kiến thức thứ năm, mục hai chấm ba: hợp ánh xạ ứng với tích ma trận. Suy ra ma trận của D lũy thừa k bằng ma trận M lũy thừa k. Ở đây D lập phương là D hợp D hợp D, nên ma trận của nó là M lập phương, và D lập phương bằng ánh xạ không khi và chỉ khi M lập phương bằng ma trận không." },
          { html: R`<div class="box ex"><span class="lbl">Lớp 12</span>$(a_0+a_1X+a_2X^2)'=a_1+2a_2X$. Đạo hàm bằng $0$ trên cả khoảng ⇒ hàm hằng. Đạo hàm đa thức bậc $d\ge1$ có bậc $d-1$.</div>`,
            say: "Kiến thức cuối, từ lớp mười hai. Đạo hàm của a không cộng a một X cộng a hai X bình phương bằng a một cộng hai a hai X. Đạo hàm bằng không thì đa thức là hằng số. Và đạo hàm của một đa thức bậc d, với d từ một trở lên, là đa thức bậc d trừ một. Hai kiến thức này đủ cho Cách hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ma trận (ý a, b, c, d)", title: "Lập ma trận rồi đọc Ker, Im, M³ (≈ 2 phút)", scenes: [
        { title: "Ý a) Ma trận của D", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Tính $D(1)$, $D(X)$, $D(X^2)$, viết tọa độ trong cơ sở $(1,X,X^2)$ và xếp thành cột.</div>`,
            say: "Cách một, ý a. Em hãy dừng video và thử làm theo cách này trước. Tính D của một, D của X, D của X bình phương, viết tọa độ của từng kết quả trong cơ sở một, X, X bình phương, rồi xếp thành ba cột. Nhớ rằng D của một bằng đạo hàm của hằng số.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D(1)=0=0\cdot1+0\cdot X+0\cdot X^2$ ⇒ cột 1 là $(0,0,0)^T$.</span></div>`,
            say: "Bước một. D của một bằng đạo hàm của hằng số một, bằng không. Viết theo cơ sở: không nhân một cộng không nhân X cộng không nhân X bình phương. Vậy cột thứ nhất là cột toàn số không." },
          { html: R`<div class="step"><b class="n">B2</b><span>$D(X)=1=1\cdot1+0\cdot X+0\cdot X^2$ ⇒ cột 2 là $(1,0,0)^T$.</span></div>`,
            say: "Bước hai. D của X bằng đạo hàm của X, tức là một. Viết theo cơ sở: một nhân một cộng không nhân X cộng không nhân X bình phương. Cột thứ hai có tọa độ một, không, không." },
          { html: R`<div class="step"><b class="n">B3</b><span>$D(X^2)=2X=0\cdot1+2\cdot X+0\cdot X^2$ ⇒ cột 3 là $(0,2,0)^T$.</span></div>`,
            say: "Bước ba. D của X bình phương bằng hai X. Viết theo cơ sở: không nhân một cộng hai nhân X cộng không nhân X bình phương. Cột thứ ba có tọa độ không, hai, không." },
          { html: R`$$M=M_{\mathcal B}^{\mathcal B}(D)=\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$$<div class="callout">Ma trận <b>tam giác trên chặt</b>: đường chéo toàn 0.</div>`,
            say: "Bước bốn. Xếp ba cột lại, ta được ma trận không, một, không; không, không, hai; không, không, không. Đây là ma trận tam giác trên chặt: mọi phần tử từ đường chéo trở xuống đều bằng không. Ý a đã xong. Em nhớ rằng cột thứ nhất toàn số không là do D của một bằng không." }
        ]},
        { title: "Ý b) Ker D", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Giải hệ $M\,(x_1,x_2,x_3)^T=0$ rồi đổi tọa độ thành đa thức. Tìm $\dim\operatorname{Ker}D$.</div>`,
            say: "Ý b. Em hãy dừng video và tự giải: giải hệ M nhân x bằng không với x là cột ba tọa độ, rồi đổi nghiệm tìm được thành đa thức. Cuối cùng cho biết số chiều của nhân. Em nên viết hệ ba phương trình ra giấy trước khi giải.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$M\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}x_2\\2x_3\\0\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}$.</span></div>`,
            say: "Bước một. Nhân ma trận M với cột x một, x hai, x ba. Dòng một cho x hai. Dòng hai cho hai x ba. Dòng ba cho không. Đặt bằng cột không: x hai bằng không, hai x ba bằng không, và phương trình cuối không bằng không luôn đúng." },
          { html: R`<div class="step"><b class="n">B2</b><span>$x_2=0$, $x_3=0$, $x_1$ tự do ⇒ nghiệm $(t,0,0)$.</span></div><div class="step"><b class="n">B3</b><span>Tọa độ $(t,0,0)$ ứng với $P=t\cdot1+0\cdot X+0\cdot X^2=t$.</span></div>`,
            say: "Bước hai. Từ hệ, x hai bằng không, x ba bằng không, còn x một là ẩn tự do, đặt bằng t. Nghiệm có dạng t, không, không. Bước ba. Đổi tọa độ thành đa thức: t nhân một cộng không nhân X cộng không nhân X bình phương, tức là đa thức hằng t. Nhân của D gồm các đa thức hằng." },
          { html: R`<div class="ans-line">$\operatorname{Ker}D=L(1)=\{\text{đa thức hằng}\}$, $\dim=1$.</div><div class="callout">Kiểm: $\dim\operatorname{Ker}=3-\operatorname{rank}M=3-2=1$ ✔.</div>`,
            say: "Kết luận ý b. Nhân của D là không gian sinh bởi đa thức một, nghĩa là tập các đa thức hằng, và có số chiều bằng một. Kiểm tra bằng định lý số chiều: số chiều của nhân bằng ba trừ hạng của M, hạng của M bằng hai vì ma trận đã ở dạng bậc thang với hai dòng khác không, nên bằng một. Trùng khớp." }
        ]},
        { title: "Ý c) Im D", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Ảnh của $D$ sinh bởi các cột của $M$. Tìm một cơ sở của $\operatorname{Im}D$ và đổi thành đa thức.</div>`,
            say: "Ý c. Em hãy dừng video và thử làm: ảnh của D là không gian sinh bởi các cột của M. Hãy chọn các cột độc lập tuyến tính, nó sẽ là một cơ sở của ảnh, rồi đổi tọa độ thành đa thức. Nhớ lấy cột của ma trận gốc, không phải cột của ma trận đã biến đổi.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>Các cột của $M$: $(0,0,0)$, $(1,0,0)$, $(0,2,0)$. Cột 1 bằng $0$ nên bỏ; cột 2 và 3 <b>không cùng phương</b>.</span></div>`,
            say: "Bước một. Ba cột của M là cột không, cột một, không, không và cột không, hai, không. Cột thứ nhất bằng không nên bỏ đi. Hai cột còn lại không cùng phương vì chúng nằm trên hai trục khác nhau. Vậy hai cột này độc lập tuyến tính và hạng của M bằng hai." },
          { html: R`<div class="step"><b class="n">B2</b><span>Cột 2 ↔ đa thức $1$; cột 3 ↔ đa thức $2X$. Vậy $\operatorname{Im}D=L(1,2X)=L(1,X)$.</span></div><div class="ans-line">$\operatorname{Im}D=\mathbb R_1[X]$, $\dim=2$.</div>`,
            say: "Bước hai. Cột hai có tọa độ một, không, không, ứng với đa thức một. Cột ba có tọa độ không, hai, không, ứng với đa thức hai X. Vậy ảnh của D là không gian sinh bởi một và hai X, cũng là không gian sinh bởi một và X, tức là tập các đa thức bậc không quá một, có số chiều bằng hai." },
          { html: R`<div class="callout">Kiểm: $\dim\operatorname{Ker}+\dim\operatorname{Im}=1+2=3=\dim\mathbb R_2[X]$ ✔.</div><div class="callout">$\operatorname{Im}D\neq\mathbb R_2[X]$ ⇒ $D$ <b>không toàn ánh</b>, không khả nghịch ($\det M=0$).</div>`,
            say: "Kiểm tra bằng định lý số chiều: một cộng hai bằng ba, đúng bằng số chiều của không gian nguồn. Nhận xét thêm: ảnh của D chỉ là đa thức bậc không quá một, nhỏ hơn không gian R hai của X. Vậy D không toàn ánh, và cũng không đơn ánh, nên D không khả nghịch. Phù hợp với định thức của M bằng không." }
        ]},
        { title: "Ý d) Chứng minh D³ = 0", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý d)</span>Tính $M^2$ rồi $M^3$. Từ đó kết luận gì về $D^3$?</div>`,
            say: "Ý d. Em hãy dừng video và tính M bình phương rồi M lập phương. Hãy làm chậm từng phần tử, dòng nhân cột. Sau đó rút ra kết luận về D lập phương. Gợi ý: nhiều phần tử của tích sẽ bằng không ngay vì M có rất nhiều số không.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$M^2=M\cdot M$: dòng 1 của $M$ là $(0,1,0)$ ⇒ dòng 1 của $M^2$ = dòng 2 của $M$ = $(0,0,2)$.</span></div>`,
            say: "Bước một, tính M bình phương. Dòng một của M là không, một, không. Nhân dòng này với M nghĩa là lấy đúng dòng hai của M, vì chỉ có hệ số một đứng ở vị trí thứ hai. Vậy dòng một của M bình phương là không, không, hai." },
          { html: R`<div class="step"><b class="n">B2</b><span>Dòng 2 của $M$ là $(0,0,2)$ ⇒ dòng 2 của $M^2$ = $2\times$ dòng 3 của $M$ = $(0,0,0)$. Dòng 3 là $0$ ⇒ dòng 3 của $M^2$ là $0$.</span></div>$$M^2=\begin{pmatrix}0&0&2\\0&0&0\\0&0&0\end{pmatrix}$$`,
            say: "Bước hai. Dòng hai của M là không, không, hai, nên dòng hai của M bình phương bằng hai lần dòng ba của M, mà dòng ba là không, kết quả là không. Dòng ba của M toàn số không nên dòng ba của tích cũng toàn số không. Vậy M bình phương chỉ có một phần tử khác không là số hai ở góc trên bên phải." },
          { html: R`<div class="step"><b class="n">B3</b><span>$M^3=M^2\cdot M$: dòng 1 của $M^2$ là $(0,0,2)$ ⇒ $2\times$ dòng 3 của $M$ $=(0,0,0)$. Các dòng còn lại của $M^2$ bằng $0$.</span></div>$$M^3=O$$`,
            say: "Bước ba, tính M lập phương bằng M bình phương nhân M. Dòng một của M bình phương là không, không, hai, nên dòng một của tích bằng hai lần dòng ba của M, mà dòng ba của M bằng không, kết quả là không. Hai dòng còn lại của M bình phương đã bằng không nên tích cũng bằng không. Vậy M lập phương bằng ma trận không." },
          { html: R`<div class="ans-line">$M(D^3)=M^3=O\ \Rightarrow\ D^3=0$ (mục 2.3).</div><div class="callout">Thử: $M^2$ là ma trận của $D^2=P''$: $D^2(X^2)=2$ ↔ cột 3 của $M^2$ là $(2,0,0)^T$ ✔.</div>`,
            say: "Kết luận ý d. Ma trận của D lập phương là M lập phương, bằng ma trận không, nên D lập phương là ánh xạ không. Một phép thử đẹp: M bình phương là ma trận của đạo hàm cấp hai. Đạo hàm cấp hai của X bình phương bằng hai, hằng số hai có tọa độ hai, không, không, đúng bằng cột ba của M bình phương. Phép thử cho thấy ma trận ta tính là đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Lập luận trực tiếp", title: "Dùng đạo hàm và bậc đa thức, không lập ma trận (≈ 1 phút)", scenes: [
        { title: "Ker D và Im D trực tiếp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Không dùng ma trận: tìm $\operatorname{Ker}D$, $\operatorname{Im}D$ và chứng minh $D^3=0$ chỉ bằng tính chất của đạo hàm.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Không lập ma trận, chỉ dùng tính chất của đạo hàm và bậc của đa thức: tìm nhân, tìm ảnh, rồi chứng minh D lập phương bằng không. Phần cuối chỉ cần một câu.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$P=a_0+a_1X+a_2X^2$, $D(P)=a_1+2a_2X$. $D(P)=0\iff a_1=0,\ a_2=0$.</span></div><div class="ans-line">$\operatorname{Ker}D=\{a_0\}=L(1)$ (đa thức hằng).</div>`,
            say: "Bước một, nhân. Lấy đa thức P bằng a không cộng a một X cộng a hai X bình phương. Đạo hàm của nó là a một cộng hai a hai X. Đa thức này bằng không khi và chỉ khi hệ số a một bằng không và hai a hai bằng không, tức a một bằng không, a hai bằng không. Vậy P chỉ còn a không: nhân của D là các đa thức hằng." },
          { html: R`<div class="step"><b class="n">B2</b><span>$D(P)=a_1+2a_2X$ luôn có bậc $\le1$ ⇒ $\operatorname{Im}D\subset\mathbb R_1[X]$.</span></div>`,
            say: "Bước hai, ảnh. Đạo hàm a một cộng hai a hai X là đa thức bậc không quá một. Do đó ảnh của D nằm trong không gian các đa thức bậc không quá một. Đây mới là một chiều bao hàm, ta cần chiều ngược lại để kết luận hai tập bằng nhau." },
          { html: R`<div class="step"><b class="n">B3</b><span>Ngược lại, $Q=u+vX\in\mathbb R_1[X]$: chọn $P=uX+\frac v2X^2$, $D(P)=u+vX=Q$ ⇒ $Q\in\operatorname{Im}D$.</span></div><div class="ans-line">$\operatorname{Im}D=\mathbb R_1[X]$.</div>`,
            say: "Bước ba, chiều ngược lại. Lấy đa thức bất kỳ Q bằng u cộng v X bậc không quá một. Chọn P bằng u X cộng v phần hai X bình phương, tức là một nguyên hàm của Q, thì đạo hàm của P bằng u cộng v X, đúng bằng Q. Vậy Q thuộc ảnh của D. Hai chiều bao hàm cho ta ảnh của D bằng tập đa thức bậc không quá một." },
          { html: R`<div class="callout">Kiểm số chiều: $1+2=3$ ✔ (cùng kết quả Cách 1).</div>`,
            say: "Kiểm tra số chiều: nhân có số chiều một, ảnh có số chiều hai, tổng bằng ba, đúng bằng số chiều của không gian nguồn. Kết quả của Cách hai hoàn toàn trùng với Cách một, nhưng ta không phải lập ma trận, chỉ dùng đạo hàm." }
        ]},
        { title: "D³ = 0 trong một câu", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — D³ = 0</span>Chứng minh $D^3(P)=0$ với mọi $P\in\mathbb R_2[X]$ bằng một lập luận về bậc.</div>`,
            say: "Phần cuối của Cách hai: chứng minh D lập phương bằng không. Em hãy dừng video và nghĩ xem mỗi lần đạo hàm thì bậc của đa thức thay đổi thế nào, sau ba lần đạo hàm thì còn lại gì. Đây là câu chứng minh ngắn nhất của cả bài.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$P$ bậc $\le2$ ⇒ $P'$ bậc $\le1$ ⇒ $P''$ bậc $\le0$ (hằng) ⇒ $P'''=0$.</span></div><div class="ans-line">$D^3(P)=P'''=0$ với mọi $P\in\mathbb R_2[X]$ ⇒ $D^3=0$.</div>`,
            say: "Mỗi lần đạo hàm thì bậc giảm đi một. Đa thức P bậc không quá hai thì đạo hàm cấp một có bậc không quá một, đạo hàm cấp hai có bậc không quá không, tức là hằng số, và đạo hàm cấp ba của hằng số bằng không. Vậy với mọi P, D lập phương của P bằng đạo hàm cấp ba của P bằng không, nên D lập phương bằng ánh xạ không." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Ma trận</td><td>Ch. IV §2.2, §2.3, §1.3</td><td>≈ 2 phút</td><td>Đề hỏi ma trận, Ker, Im</td></tr><tr><td>2. Lập luận</td><td>Lớp 12 (đạo hàm, bậc)</td><td>≈ 10 giây cho $D^3=0$</td><td>Ý chứng minh $D^k=0$</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng ma trận, kiến thức ở chương bốn mục hai chấm hai, hai chấm ba và một chấm ba, khoảng hai phút cho cả bốn ý, dùng khi đề hỏi ma trận, nhân, ảnh. Cách hai dùng đạo hàm và bậc đa thức của lớp mười hai, chỉ khoảng mười giây cho ý D lập phương bằng không, và rất ngắn khi đề chỉ hỏi chứng minh đẳng thức dạng D mũ k bằng không." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Ma trận, Ker, Im: <b>Cách 1</b> (một ma trận trả lời cả ba ý). $D^3=0$: <b>Cách 2</b> (một câu), kèm $M^3=O$ để thử.</div>`,
            say: "Cho bài này, thầy khuyên chọn như sau. Với ý ma trận, nhân, ảnh, dùng Cách một: một ma trận trả lời cả ba ý. Riêng ý chứng minh D lập phương bằng không, dùng Cách hai chỉ một câu, rồi nếu còn thời gian ghi thêm M lập phương bằng ma trận không để tự kiểm. Làm như vậy bài đầy đủ trong khoảng ba phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Đề cho đa thức/hàm và phép đạo hàm ⇒ lập ma trận $\to$ đọc Ker, Im.<br>② Chứng minh $D^k=0$ ⇒ lập luận bậc đa thức (một câu).<br>③ Ma trận tam giác trên chặt cỡ $n$ ⇒ $M^n=O$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: đề cho đa thức hay hàm số cùng phép đạo hàm thì lập ma trận rồi đọc nhân và ảnh. Hai: chứng minh một lũy thừa của đạo hàm bằng không thì lập luận về bậc đa thức, chỉ một câu. Ba: ma trận tam giác trên chặt cỡ n nhân n luôn có lũy thừa n bằng ma trận không, em dùng để tự kiểm tra." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn ra ngay</span>Ma trận của đạo hàm trên $\mathbb R_n[X]$ ($1,X,\dots,X^n$): các số $1,2,\dots,n$ nằm <b>ngay trên</b> đường chéo, còn lại bằng 0. Ở bài này: $1,2$.</div><div class="callout">Vì $D(X^j)=jX^{j-1}$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Ma trận của phép đạo hàm trên các đa thức, trong cơ sở một, X, đến X mũ n, luôn có các số một, hai, đến n nằm ngay phía trên đường chéo chính, còn lại bằng không. Lý do là D của X mũ j bằng j nhân X mũ j trừ một. Với bài này là các số một và hai, và em có thể viết ma trận ngay không cần tính." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại</span>① $\dim\operatorname{Ker}+\dim\operatorname{Im}=3$.<br>② Lấy đa thức bất kỳ, ví dụ $P=2+3X+4X^2$: tọa độ $(2,3,4)$, $M\cdot(2,3,4)^T=(3,8,0)$ ↔ $3+8X=P'$ ✔.</div>`,
            say: "Mẹo thử lại thứ hai. Một: số chiều của nhân cộng số chiều của ảnh phải bằng ba. Hai: lấy một đa thức cụ thể, chẳng hạn hai cộng ba X cộng bốn X bình phương, tọa độ là hai, ba, bốn. Nhân M với cột này được ba, tám, không, tức đa thức ba cộng tám X. Đạo hàm trực tiếp của P cũng bằng ba cộng tám X. Đúng, nên ma trận đáng tin." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — Ker không phải $\{0\}$</span>$\operatorname{Ker}D$ là đa thức <b>hằng</b> (vì $D(1)=0$), không phải chỉ đa thức không. $D$ không đơn ánh.</div><div class="box warn"><span class="lbl">Bẫy 2 — $\dim\mathbb R_2[X]=3$</span>Không phải 2: nhớ <b>$n+1$</b>.</div>`,
            say: "Hai bẫy đầu. Bẫy thứ nhất: nhân của D không chỉ có đa thức không. Vì đạo hàm của hằng số bằng không nên mọi đa thức hằng đều thuộc nhân, và D không đơn ánh. Bẫy thứ hai: số chiều của R hai của X bằng ba chứ không phải hai, quy tắc là n cộng một. Quên cộng một thì định lý số chiều không còn khớp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — cơ sở của Im</span>Lấy các cột của $M$ <b>gốc</b> (đã đổi thành đa thức), không lấy cột sau khi biến đổi dòng.</div><div class="box warn"><span class="lbl">Bẫy 4 — thứ tự cột</span>Cột $j$ ứng với $D(b_j)$. Cột đầu ứng với $D(1)=0$, không bỏ sót.</div>`,
            say: "Hai bẫy sau. Bẫy thứ ba: khi tìm cơ sở của ảnh, phải lấy các cột của ma trận gốc, đổi thành đa thức. Nếu em biến đổi dòng thì cột đã thay đổi và không còn là ảnh. Bẫy thứ tư: nhớ xếp cột theo đúng thứ tự cơ sở, cột đầu ứng với D của một bằng không. Đừng bỏ cột đầu, vì nếu bỏ ma trận sẽ chỉ còn hai cột và sai cỡ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài D trên R₂[X]", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$M(D)=\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$; $\operatorname{Ker}D=\mathbb R$ (hằng), $\dim1$; $\operatorname{Im}D=\mathbb R_1[X]$, $\dim2$; $M^3=O\Rightarrow D^3=0$.</div>`,
            say: "Tóm tắt bài. Ma trận của D là không, một, không; không, không, hai; không, không, không. Nhân của D là các đa thức hằng, số chiều một. Ảnh của D là các đa thức bậc không quá một, số chiều hai. Và M lập phương bằng ma trận không, suy ra D lập phương bằng không, điều này cũng thấy ngay vì đạo hàm ba lần một đa thức bậc không quá hai thì bằng không." },
          { html: R`<div class="callout">🎯 Đề thi: Cách 1 cho ma trận, Ker, Im; Cách 2 cho $D^3=0$; nhớ $\dim\mathbb R_2[X]=3$ và $\operatorname{Ker}D$ là hằng số, không phải $\{0\}$.</div>`,
            say: "Chiến lược thi: dùng Cách một cho ma trận, nhân, ảnh; dùng Cách hai cho ý chứng minh D lập phương bằng không. Ghi nhớ hai điều: số chiều của R hai của X bằng ba, và nhân của D là các đa thức hằng chứ không phải chỉ có đa thức không. Hẹn gặp em ở video tiếp theo của Chương bốn." }
        ]}
      ]}
    ]
  };
})();
