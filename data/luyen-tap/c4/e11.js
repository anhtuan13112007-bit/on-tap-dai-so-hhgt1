/* Video giải bài — Chương 4, e11: Bài 11 — Giáo trình (Ker, Im, hạng của ba ma trận) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e11"] = {
    id: "g-e11", title: "Bài 11 — Ker, Im, hạng của ba ma trận (2×2, 3×3, 3×4)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 11 — Giáo trình</h3><div class="box q">$f:\mathbb R^m\to\mathbb R^n$ có ma trận chuẩn $A$. Xác định $\operatorname{Im}f$, $\operatorname{Ker}f$, $\operatorname{rank}f$ nếu $A$ lần lượt là: $$(1)\ \begin{pmatrix}1&-2\\-3&6\end{pmatrix}$$ $$(2)\ \begin{pmatrix}2&1&2\\2&2&1\\2&3&0\end{pmatrix}$$ $$(3)\ \begin{pmatrix}1&2&3&-1\\3&5&8&-2\\1&1&2&0\end{pmatrix}$$</div>`,
            say: "Chào em. Bài mười một của giáo trình cho ba ma trận A khác nhau, và với mỗi ma trận phải xác định ảnh, nhân và hạng của ánh xạ f có ma trận chuẩn là A. Ma trận thứ nhất cỡ hai nhân hai, ma trận thứ hai cỡ ba nhân ba, ma trận thứ ba cỡ ba nhân bốn. Thầy sẽ giải trọn cả ba, bằng nhiều cách, và chỉ cho em cách nhanh nhất cho từng ma trận." },
          { html: R`<div class="chips"><span class="chip c1">(1) $2\times2$ ⇒ $\mathbb R^2\to\mathbb R^2$</span><span class="chip c2">(2) $3\times3$ ⇒ $\mathbb R^3\to\mathbb R^3$</span><span class="chip c3">(3) $3\times4$ ⇒ $\mathbb R^4\to\mathbb R^3$</span></div><div class="callout">Số <b>cột</b> của $A$ = $m$ = số chiều không gian <b>nguồn</b>: 2, 3, 4.</div>`,
            say: "Gạch chân dữ kiện. Đề nói f đi từ R m vào R n, nên số cột của ma trận chính là m, số chiều của không gian nguồn: ma trận một có hai cột, ma trận hai có ba cột, ma trận ba có bốn cột. Số này rất quan trọng, vì định lý số chiều dùng số cột. Đặc biệt ma trận thứ ba có bốn cột nhưng chỉ ba dòng, em đừng nhầm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 — và các cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 5 — Ker, Im, hạng</span>Cho ma trận $A$, hỏi $\operatorname{Ker}f$, $\operatorname{Im}f$, rank: <b>Ker</b> = nghiệm $Ax=0$; <b>Im</b> = $L(\text{cột của }A)$; kiểm $\dim\operatorname{Im}+\dim\operatorname{Ker}=$ số cột.</div>`,
            say: "Nhận diện. Đây là dạng năm của chương bốn: cho ma trận, hỏi nhân, ảnh, hạng. Nhân là tập nghiệm của hệ A x bằng không. Ảnh là không gian sinh bởi các cột của A. Và luôn kiểm tra lại: số chiều ảnh cộng số chiều nhân bằng số cột." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1 · Gauss theo dòng (Ch. II)</span><span class="chip c2">Cách 2 · Im bằng $\,{}^tA$ (Ch. III)</span><span class="chip c3">Cách 3 · det + tích có hướng (Ch. V, I)</span></div><div class="callout">Ma trận (1): nhìn là ra · (2): Cách 3 · (3): Cách 1.</div>`,
            say: "Về cách giải có ba cách. Cách một: khử Gauss theo dòng một lần, chương hai, dùng được mọi cỡ. Cách hai: tìm ảnh bằng cách khử Gauss trên ma trận chuyển vị, chương ba. Cách ba: định thức chương năm và tích có hướng chương một, chỉ dùng được cho ma trận vuông hạng thấp hơn một đơn vị và ma trận hai dòng ba cột. Thầy giải từng ma trận và sẽ so sánh ở cuối." }
        ]},
        { title: "Lý thuyết nhắc lại", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 · §2.4</span>$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$ (= số cột). $\operatorname{rank}f=\dim\operatorname{Im}f=\operatorname{rank}A$.</div><div class="box def"><span class="lbl">Ch. II · Ch. III §2.6</span>Biến đổi dòng giữ nghiệm của $Ax=0$ và quan hệ giữa các cột; hạng dòng = hạng cột ⇒ khử $\,{}^tA$ cho cơ sở Im.</div>`,
            say: "Nhắc lý thuyết. Một: định lý số chiều, chương bốn: số chiều ảnh cộng số chiều nhân bằng số cột. Hạng của f bằng số chiều ảnh và bằng hạng của ma trận. Hai: chương hai, biến đổi dòng giữ nguyên nghiệm của hệ A x bằng không và các quan hệ giữa cột. Ba: chương ba, hạng dòng bằng hạng cột, nên khử Gauss trên A chuyển vị cho cơ sở của ảnh." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 · Ch. I §3.5–3.6</span>$\operatorname{rank}A$ = cấp lớn nhất của định thức con khác $0$. $Ax=0\iff x\perp$ mọi dòng ⇒ nếu có hai dòng độc lập trong $\mathbb R^3$ (hạng 2): $\operatorname{Ker}f=L(d_1\times d_2)$.</div>`,
            say: "Bốn: chương năm, hạng bằng cấp lớn nhất của định thức con khác không. Năm: chương một, hệ A x bằng không nghĩa là x vuông góc với mọi dòng, nên với ma trận ba cột có hạng hai, nhân là đường thẳng sinh bởi tích có hướng của hai dòng độc lập. Đó là toàn bộ vũ khí cho cả ba ma trận." }
        ]}
      ]},

      /* ================= MA TRẬN (1) ================= */
      { sec: "Ma trận (1) — Cách 1: Gauss", title: "A = (1 −2; −3 6), f: R² → R²", scenes: [
        { title: "Em hãy tự thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>$A=\begin{pmatrix}1&-2\\-3&6\end{pmatrix}$. Khử Gauss rồi đọc Ker, Im, rank.</div>`,
            say: "Em hãy dừng video và thử làm ma trận thứ nhất theo cách một: khử Gauss rồi đọc nhân, ảnh, hạng. Ma trận chỉ hai nhân hai nên rất nhanh. Viết nháp từng phép biến đổi dòng, xong thì bấm tiếp để đối chiếu với thầy.", wait: 60 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Trụ là $1$ ở dòng 1. $D_2\to D_2+3D_1$:</span></div>$$(-3,6)+3(1,-2)=(-3+3,\ 6-6)=(0,0)$$$$\begin{pmatrix}1&-2\\0&0\end{pmatrix}$$`,
            say: "Trụ là số một ở dòng một. Để khử số trừ ba ở dòng hai, lấy dòng hai cộng ba lần dòng một. Trừ ba cộng ba nhân một bằng không. Sáu cộng ba nhân trừ hai, bằng sáu trừ sáu, bằng không. Dòng hai thành không hết. Bậc thang chỉ có một dòng khác không, nên hạng bằng một." },
          { html: R`<div class="box sum"><span class="lbl">Hạng</span>$\operatorname{rank}f=1$. Trụ ở cột 1; $x_2$ tự do ⇒ $\dim\operatorname{Ker}f=2-1=1$.</div><div class="step"><b class="n">2</b><span>Ker: $x_2=t$, dòng 1: $x_1-2x_2=0\Rightarrow x_1=2t$.</span></div>$$\operatorname{Ker}f=L\big((2,1)\big)$$`,
            say: "Hạng của f bằng một. Trụ chỉ ở cột một, nên x hai là ẩn tự do, số chiều nhân bằng số cột trừ hạng, hai trừ một bằng một. Đặt x hai bằng t. Dòng một cho x một trừ hai x hai bằng không, nên x một bằng hai t. Vậy nhân là không gian sinh bởi vectơ hai, một." },
          { html: R`<div class="step"><b class="n">3</b><span>Im: trụ ở cột 1 ⇒ lấy cột 1 của $A$ <b>gốc</b>.</span></div>$$\operatorname{Im}f=L\big((1,-3)\big),\quad\dim=1$$<div class="box warn"><span class="lbl">Bẫy</span>Không lấy cột $(1,0)$ của ma trận đã khử: mọi vector của Im có dạng $(u,-3u)$, mà $(1,0)$ thì không.</div>`,
            say: "Ảnh: trụ ở cột một, nên lấy cột một của ma trận A gốc, là một, trừ ba. Ảnh là không gian sinh bởi một, trừ ba. Bẫy: đừng lấy cột một, không của ma trận đã khử. Mọi vectơ của ảnh có dạng u, trừ ba u, còn một, không thì không có dạng đó." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm lại</span>$1+1=2$ = số cột ✔. $A(2,1)^T=(2-2,\ -6+6)=(0,0)$ ✔</div>`,
            say: "Kiểm lại. Số chiều ảnh một, số chiều nhân một, tổng bằng hai, đúng bằng số cột. Thử vectơ nhân: hai trừ hai bằng không, trừ sáu cộng sáu bằng không. Đúng. Cách một cho ma trận thứ nhất mất khoảng hai phút." }
        ]}
      ]},
      { sec: "Ma trận (1) — Cách 3: nhìn tỉ lệ + định thức", title: "Hạng 1 trong 10 giây", scenes: [
        { title: "Em hãy tự thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Hai dòng (hoặc hai cột) của $A$ có tỉ lệ không? Tính $\det A$. Suy ra hạng.</div>`,
            say: "Em hãy dừng video và nhìn ma trận thứ nhất: hai dòng có tỉ lệ với nhau không, hai cột có tỉ lệ không, và định thức bằng bao nhiêu? Từ đó suy ra hạng mà không cần khử.", wait: 60 }
        ]},
        { title: "Giải nhanh", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>$D_2=-3\,D_1$: $-3\cdot1=-3$, $-3\cdot(-2)=6$ ✔. Định thức:</span></div>$$\det A=1\cdot6-(-2)(-3)=6-6=0$$<div class="callout">$A\neq0$ nên $\operatorname{rank}A\ge1$; $\det A=0$ ⇒ <b>$\operatorname{rank}f=1$</b>.</div>`,
            say: "Nhìn thấy ngay dòng hai bằng trừ ba lần dòng một: trừ ba nhân một bằng trừ ba, trừ ba nhân trừ hai bằng sáu. Định thức: một nhân sáu trừ trừ hai nhân trừ ba, bằng sáu trừ sáu bằng không. Ma trận khác không nên hạng ít nhất là một, định thức bằng không nên hạng nhỏ hơn hai. Vậy hạng bằng một, và chỉ mất mười giây." },
          { html: R`<div class="step"><b class="n">2</b><span>Ker $\perp$ dòng $(1,-2)$. Trong $\mathbb R^2$, vector vuông góc $(a,b)$ là $(b,-a)$ ⇒ $(-2,-1)\parallel(2,1)$.</span></div><div class="step"><b class="n">3</b><span>Cột 2 $=-2\cdot$ cột 1 ⇒ $\operatorname{Im}f=L((1,-3))$. (Cách 2: $\,{}^tA$ có dòng 2 $=-2\cdot$ dòng 1 ⇒ cùng kết quả.)</span></div>`,
            say: "Nhân vuông góc với dòng một, hai, trừ hai là đủ, vì dòng hai tỉ lệ. Trong R hai, vectơ vuông góc với a, b là b, trừ a, ở đây là trừ hai, trừ một, song song với hai, một. Ảnh: cột hai bằng trừ hai lần cột một, nên ảnh sinh bởi cột một, tức một, trừ ba. Cách hai, khử trên chuyển vị, cũng cho dòng hai bằng trừ hai lần dòng một, cùng kết luận." }
        ]}
      ]},

      /* ================= MA TRẬN (2) ================= */
      { sec: "Ma trận (2) — Cách 1: Gauss", title: "A = (2 1 2; 2 2 1; 2 3 0), f: R³ → R³", scenes: [
        { title: "Em hãy tự thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>$A=\begin{pmatrix}2&1&2\\2&2&1\\2&3&0\end{pmatrix}$. Khử Gauss về bậc thang rồi đọc Ker, Im, rank.</div>`,
            say: "Em hãy dừng video và thử làm ma trận thứ hai theo cách một: khử Gauss về bậc thang, rồi đọc nhân, ảnh và hạng. Chú ý trụ nào ở cột nào, vì nó quyết định cột nào của A làm cơ sở ảnh. Làm xong hoặc bí thì bấm tiếp.", wait: 90 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Khử cột 1 bằng trụ $2$: $D_2-D_1$ và $D_3-D_1$.</span></div>$$D_2-D_1=(0,1,-1)\qquad D_3-D_1=(0,2,-2)$$`,
            say: "Trụ đầu là số hai. Lấy dòng hai trừ dòng một: hai trừ hai bằng không, hai trừ một bằng một, một trừ hai bằng trừ một. Lấy dòng ba trừ dòng một: hai trừ hai bằng không, ba trừ một bằng hai, không trừ hai bằng trừ hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3-2D_2=(0,2,-2)-(0,2,-2)=(0,0,0)$:</span></div>$$\begin{pmatrix}2&1&2\\0&1&-1\\0&0&0\end{pmatrix}\quad\Rightarrow\quad\operatorname{rank}f=2$$`,
            say: "Trụ thứ hai là số một ở dòng hai. Lấy dòng ba trừ hai lần dòng hai: hai trừ hai bằng không, trừ hai trừ trừ hai bằng không. Dòng ba bằng không hết. Hai dòng khác không, vậy hạng bằng hai, trụ ở cột một và cột hai, số chiều nhân bằng ba trừ hai bằng một." },
          { html: R`<div class="step"><b class="n">3</b><span>Ker: $x_3=t$; dòng 2: $x_2=t$; dòng 1: $2x_1+t+2t=0$.</span></div>$$x_1=-\tfrac32t\ \Rightarrow\ t=2:\ (-3,2,2)\qquad\operatorname{Ker}f=L\big((-3,2,2)\big)$$`,
            say: "Nhân: đặt x ba bằng t. Dòng hai cho x hai trừ x ba bằng không, nên x hai bằng t. Dòng một cho hai x một cộng x hai cộng hai x ba bằng không, tức hai x một cộng ba t bằng không, nên x một bằng trừ ba phần hai t. Chọn t bằng hai cho nguyên: vectơ trừ ba, hai, hai. Vậy nhân là không gian sinh bởi trừ ba, hai, hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Im: trụ ở cột 1, 2 ⇒ cột 1, 2 của $A$ <b>gốc</b>.</span></div>$$\operatorname{Im}f=L\big((2,2,2),\ (1,2,3)\big),\quad\dim=2$$<div class="callout">$\dim\operatorname{Im}+\dim\operatorname{Ker}=2+1=3$ ✔</div>`,
            say: "Ảnh: trụ ở cột một và cột hai, nên lấy hai cột đó của A gốc: hai, hai, hai và một, hai, ba. Số chiều ảnh hai. Kiểm tra: hai cộng một bằng ba, đúng bằng số cột. Nhớ là không lấy cột của ma trận bậc thang, vì phép khử dòng làm đổi các cột. Cách một mất khoảng ba phút." }
        ]}
      ]},
      { sec: "Ma trận (2) — Cách 2: Im bằng chuyển vị", title: "Khử ma trận chuyển vị", scenes: [
        { title: "Em hãy tự thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Viết $\,{}^tA$ (dòng = cột của $A$), khử Gauss, đọc cơ sở của $\operatorname{Im}f$.</div>`,
            say: "Em hãy dừng video và thử cách hai cho phần ảnh của ma trận thứ hai: viết chuyển vị, khử Gauss, đọc các dòng khác không làm cơ sở. Nhớ rằng cách này chỉ cho ảnh, không cho nhân.", wait: 60 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Dòng = cột của $A$; chia $D_1$ cho $2$:</span></div>$$\,{}^tA=\begin{pmatrix}2&2&2\\1&2&3\\2&1&0\end{pmatrix}\to\begin{pmatrix}1&1&1\\1&2&3\\2&1&0\end{pmatrix}$$`,
            say: "Dòng của chuyển vị là các cột của A: hai, hai, hai; một, hai, ba; hai, một, không. Chia dòng một cho hai được một, một, một. Nhân hay chia một dòng cho số khác không không làm đổi không gian sinh bởi các dòng, chương ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-D_1=(0,1,2)$; $D_3-2D_1=(0,-1,-2)$; $D_3+D_2=0$.</span></div>$$\operatorname{Im}f=L\big((1,1,1),(0,1,2)\big)=L\big((1,0,-1),(0,1,2)\big)$$`,
            say: "Dòng hai trừ dòng một ra không, một, hai. Dòng ba trừ hai lần dòng một ra không, trừ một, trừ hai. Cộng dòng ba với dòng hai ra toàn không. Còn hai dòng: một, một, một và không, một, hai, và nếu lấy dòng một trừ dòng hai thì ra một, không, trừ một. Vậy ảnh có cơ sở một, không, trừ một và không, một, hai." },
          { html: R`<div class="box sum"><span class="lbl">Đối chiếu Cách 1</span>$(1,0,-1)=c_1-c_2$ ✔. Mặt phẳng $\operatorname{Im}f$: $u-2v+w=0$; thử 3 cột: $2-4+2=0$, $1-4+3=0$, $2-2+0=0$ ✔. Cách 2 chỉ cho Im (≈ 3 phút).</div>`,
            say: "Đối chiếu với cách một. Một, không, trừ một bằng cột một trừ cột hai của A: hai trừ một, hai trừ hai, hai trừ ba, đúng. Cả hai cơ sở nằm trong mặt phẳng u trừ hai v cộng w bằng không. Thử ba cột của A: hai trừ bốn cộng hai bằng không, một trừ bốn cộng ba bằng không, hai trừ hai cộng không bằng không. Nhớ là cách hai chỉ cho ảnh, không cho nhân." }
        ]}
      ]},
      { sec: "Ma trận (2) — Cách 3: định thức + tích có hướng", title: "Nhanh nhất cho ma trận 3×3 hạng 2", scenes: [
        { title: "Em hãy tự thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Tính $\det A$ và một định thức con cấp 2; rồi $d_1\times d_2$ cho Ker.</div>`,
            say: "Em hãy dừng video và thử cách ba cho ma trận thứ hai: tính định thức, một định thức con cấp hai, rồi tích có hướng của hai dòng đầu để ra nhân. Ảnh thì chọn hai cột không cùng phương.", wait: 60 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển theo dòng 1:</span></div>$$\det A=2(0-3)-1(0-2)+2(6-4)=-6+2+4=0$$<div class="callout">Định thức con $\begin{vmatrix}2&1\\2&2\end{vmatrix}=2\neq0$ ⇒ $\operatorname{rank}f=2$.</div>`,
            say: "Khai triển theo dòng một: hai nhân không trừ ba, bằng trừ sáu; trừ một nhân không trừ hai, bằng cộng hai; cộng hai nhân sáu trừ bốn, bằng bốn. Cộng lại trừ sáu cộng hai cộng bốn bằng không. Định thức con cấp hai ở góc là hai nhân hai trừ một nhân hai bằng hai, khác không. Vậy hạng bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$\operatorname{Ker}f=L(d_1\times d_2)$, $d_1=(2,1,2)$, $d_2=(2,2,1)$:</span></div>$$(1\cdot1-2\cdot2,\ \ 2\cdot2-2\cdot1,\ \ 2\cdot2-1\cdot2)=(-3,\ 2,\ 2)$$`,
            say: "Nhân vuông góc với hai dòng đầu. Tích có hướng của hai, một, hai và hai, hai, một: thành phần một là một nhân một trừ hai nhân hai bằng trừ ba; thành phần hai là hai nhân hai trừ hai nhân một bằng hai; thành phần ba là hai nhân hai trừ một nhân hai bằng hai. Ra trừ ba, hai, hai, khớp cách một." },
          { html: R`<div class="step"><b class="n">3</b><span>Im: hai cột không cùng phương $(2,2,2)$, $(1,2,3)$ (hạng 2).</span></div><div class="box sum"><span class="lbl">Thử</span>Dòng 3 vuông góc: $(2,3,0)\cdot(-3,2,2)=-6+6+0=0$ ✔. Cách 3 chỉ ≈ 1 phút.</div>`,
            say: "Ảnh có số chiều hai, nên lấy hai cột không cùng phương là hai, hai, hai và một, hai, ba. Thử lại: dòng ba, hai, ba, không, nhân vô hướng với trừ ba, hai, hai bằng trừ sáu cộng sáu cộng không bằng không. Đúng. Cách ba mất khoảng một phút, nhanh hơn cách một ba lần." }
        ]}
      ]},

      /* ================= MA TRẬN (3) ================= */
      { sec: "Ma trận (3) — Cách 1: Gauss–Jordan", title: "A = (1 2 3 −1; 3 5 8 −2; 1 1 2 0), f: R⁴ → R³", scenes: [
        { title: "Em hãy tự thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>$A$ cỡ $3\times4$: khử Gauss–Jordan về dạng rút gọn, đọc Ker (nhiều ẩn tự do), Im, rank.</div>`,
            say: "Em hãy dừng video và thử ma trận thứ ba theo cách một: khử Gauss–Jordan về dạng rút gọn, đọc nhân, lần này có nhiều ẩn tự do, rồi đọc ảnh và hạng. Ma trận có ba dòng, bốn cột.", wait: 90 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Trụ $1$ ở dòng 1. $D_2-3D_1$ và $D_3-D_1$:</span></div>$$D_2-3D_1=(0,-1,-1,1)\qquad D_3-D_1=(0,-1,-1,1)$$`,
            say: "Trụ là số một ở dòng một. Dòng hai trừ ba lần dòng một: ba trừ ba bằng không, năm trừ sáu bằng trừ một, tám trừ chín bằng trừ một, trừ hai cộng ba bằng một. Dòng ba trừ dòng một: một trừ một bằng không, một trừ hai bằng trừ một, hai trừ ba bằng trừ một, không cộng một bằng một. Hai dòng mới giống hệt nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3-D_2=(0,0,0,0)$.</span></div>$$\begin{pmatrix}1&2&3&-1\\0&-1&-1&1\\0&0&0&0\end{pmatrix}\ \Rightarrow\ \operatorname{rank}f=2$$<div class="callout">Trụ ở cột 1, 2; ẩn tự do $x_3,x_4$ ⇒ $\dim\operatorname{Ker}f=4-2=2$.</div>`,
            say: "Lấy dòng ba trừ dòng hai được toàn số không. Còn hai dòng khác không, nên hạng bằng hai. Trụ ở cột một và hai, hai cột ba và bốn không có trụ nên x ba và x bốn là hai ẩn tự do. Số chiều nhân bằng số cột trừ hạng, bốn trừ hai bằng hai. Chú ý: ma trận có bốn cột nên lấy bốn trừ hai, không phải ba trừ hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Gauss–Jordan: $D_2\to-D_2$, rồi $D_1\to D_1-2D_2$.</span></div>$$\begin{pmatrix}1&2&3&-1\\0&1&1&-1\end{pmatrix}\to\begin{pmatrix}1&0&1&1\\0&1&1&-1\end{pmatrix}$$`,
            say: "Để đọc nghiệm cho dễ, đưa về dạng rút gọn. Nhân dòng hai với trừ một được không, một, một, trừ một. Rồi dòng một trừ hai lần dòng hai: một trừ không bằng một, hai trừ hai bằng không, ba trừ hai bằng một, trừ một cộng hai bằng một. Ta được dòng một là một, không, một, một và dòng hai là không, một, một, trừ một." },
          { html: R`<div class="step"><b class="n">4</b><span>Đọc nghiệm: $x_1+x_3+x_4=0$ và $x_2+x_3-x_4=0$. Đặt $x_3=s$, $x_4=t$:</span></div>$$x_1=-s-t,\qquad x_2=-s+t$$`,
            say: "Đọc hệ. Dòng một cho x một cộng x ba cộng x bốn bằng không. Dòng hai cho x hai cộng x ba trừ x bốn bằng không. Đặt hai ẩn tự do là x ba bằng s và x bốn bằng t. Khi đó x một bằng trừ s trừ t, và x hai bằng trừ s cộng t." },
          { html: R`<div class="step"><b class="n">5</b><span>Tách theo $s,t$:</span></div>$$(x_1,x_2,x_3,x_4)=s\,(-1,-1,1,0)+t\,(-1,1,0,1)$$$$\operatorname{Ker}f=L\big((-1,-1,1,0),\ (-1,1,0,1)\big),\ \dim=2$$`,
            say: "Tách theo s và t. Hệ số của s là trừ một, trừ một, một, không. Hệ số của t là trừ một, một, không, một. Hai vectơ này độc lập, vì hai tọa độ cuối của chúng là một, không và không, một. Vậy nhân có cơ sở gồm hai vectơ đó, số chiều hai, đúng như đã tính." },
          { html: R`<div class="step"><b class="n">6</b><span>Im: cột 1, 2 của $A$ <b>gốc</b> (trụ ở cột 1, 2).</span></div>$$\operatorname{Im}f=L\big((1,3,1),\ (2,5,1)\big),\quad\dim=2=\operatorname{rank}f$$`,
            say: "Ảnh: trụ ở cột một và hai, nên lấy hai cột đầu của A gốc: một, ba, một và hai, năm, một. Số chiều ảnh bằng hai, bằng hạng. Ảnh là một mặt phẳng trong R ba." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm lại</span>$2+2=4$ = số cột ✔.<br>$A(-1,-1,1,0)^T$: $-1-2+3=0$; $-3-5+8=0$; $-1-1+2=0$ ✔.<br>$A(-1,1,0,1)^T$: $-1+2-1=0$; $-3+5-2=0$; $-1+1+0=0$ ✔.</div>`,
            say: "Kiểm lại. Hai cộng hai bằng bốn, đúng bằng số cột. Thử vectơ nhân thứ nhất: dòng một cho trừ một trừ hai cộng ba bằng không; dòng hai cho trừ ba trừ năm cộng tám bằng không; dòng ba cho trừ một trừ một cộng hai bằng không. Vectơ thứ hai: trừ một cộng hai trừ một bằng không; trừ ba cộng năm trừ hai bằng không; trừ một cộng một cộng không bằng không. Cả hai đúng." }
        ]}
      ]},
      { sec: "Ma trận (3) — Cách 2: Im bằng chuyển vị", title: "Khử ma trận chuyển vị 4×3", scenes: [
        { title: "Em hãy tự thử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Viết $\,{}^tA$ cỡ $4\times3$ (4 dòng = 4 cột của $A$) rồi khử Gauss.</div>`,
            say: "Em hãy dừng video và thử cách hai cho ảnh của ma trận thứ ba: viết chuyển vị với bốn dòng, là bốn cột của A, rồi khử Gauss. Dự đoán trước có mấy dòng khác không còn lại.", wait: 60 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>$\,{}^tA$ có 4 dòng: $(1,3,1)$, $(2,5,1)$, $(3,8,2)$, $(-1,-2,0)$. Khử cột 1:</span></div>$$D_2-2D_1=(0,-1,-1)$$$$D_3-3D_1=(0,-1,-1)$$$$D_4+D_1=(0,1,1)$$`,
            say: "Bốn dòng của chuyển vị là bốn cột của A: một, ba, một; hai, năm, một; ba, tám, hai; trừ một, trừ hai, không. Khử cột một với trụ là một. Dòng hai trừ hai lần dòng một ra không, trừ một, trừ một. Dòng ba trừ ba lần dòng một ra không, trừ một, trừ một. Dòng bốn cộng dòng một ra không, một, một." },
          { html: R`<div class="step"><b class="n">2</b><span>Ba dòng dưới đều tỉ lệ $(0,1,1)$ ⇒ chỉ còn một dòng. Khử $D_1-3\cdot(0,1,1)$:</span></div>$$\operatorname{Im}f=L\big((1,0,-2),\ (0,1,1)\big)$$<div class="callout">$\dim\operatorname{Im}f=2$</div>`,
            say: "Ba dòng phía dưới đều tỉ lệ với không, một, một, nên khử xong chỉ còn một dòng. Cùng dòng một, là hai dòng khác không, hạng bằng hai. Lấy dòng một trừ ba lần không, một, một: một, ba trừ ba, một trừ ba, được một, không, trừ hai. Vậy ảnh có cơ sở một, không, trừ hai và không, một, một." },
          { html: R`<div class="box sum"><span class="lbl">Đối chiếu Cách 1</span>$(1,0,-2)=-5(1,3,1)+3(2,5,1)$ ✔. Ảnh là mặt phẳng $2u-v+w=0$: $(1,3,1)$: $2-3+1=0$; $(2,5,1)$: $4-5+1=0$; $(1,0,-2)$: $2-2=0$ ✔. Cách 2 ≈ 3 phút, chỉ cho Im.</div>`,
            say: "Đối chiếu. Trừ năm lần cột một cộng ba lần cột hai: trừ năm cộng sáu, trừ mười lăm cộng mười lăm, trừ năm cộng ba, ra một, không, trừ hai. Đúng. Ảnh là mặt phẳng hai u trừ v cộng w bằng không: cả cột một, cột hai và hai vectơ mới đều thỏa. Cách hai chỉ cho ảnh, nhân thì vẫn phải giải hệ." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Cách nhanh nhất cho từng ma trận", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ma trận</b></td><td><b>Cách nhanh nhất</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>(1) $2\times2$</td><td>tỉ lệ + det</td><td>Ch. V</td><td>≈ 10–30 giây</td></tr><tr><td>(2) $3\times3$</td><td>Cách 3: det + $\times$</td><td>Ch. V, I</td><td>≈ 1 phút</td></tr><tr><td>(3) $3\times4$</td><td>Cách 1: Gauss–Jordan</td><td>Ch. II</td><td>≈ 3 phút</td></tr></table>`,
            say: "Tổng hợp. Ma trận một, hai nhân hai: nhìn hai dòng tỉ lệ và tính định thức, mười đến ba mươi giây, kiến thức chương năm. Ma trận hai, ba nhân ba hạng hai: cách ba, định thức cộng tích có hướng, khoảng một phút. Ma trận ba, ba nhân bốn: cách một, khử Gauss–Jordan, khoảng ba phút, vì ma trận không vuông nên không có định thức, và nhân có hai chiều nên tích có hướng không đủ." },
          { html: R`<div class="callout">🏆 <b>Quy tắc chung</b>: ma trận $2\times2$ ⇒ định thức; $3\times3$ hạng 2 hoặc $2\times3$ hạng 2 ⇒ tích có hướng hai dòng; mọi ma trận còn lại (không vuông, hạng thấp, từ $3\times4$ trở lên) ⇒ Gauss–Jordan.</div><div class="callout">$\det A\neq0$ ⇒ Ker $=\{O\}$, Im = cả không gian: xong ngay.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Ma trận hai nhân hai thì dùng định thức. Ma trận ba nhân ba hạng hai, hoặc hai nhân ba hạng hai, thì dùng tích có hướng của hai dòng. Mọi ma trận còn lại, không vuông, hoặc hạng thấp, hoặc từ ba nhân bốn trở lên, thì dùng Gauss–Jordan. Và nếu định thức khác không thì nhân chỉ gồm vectơ không, ảnh là cả không gian, xong ngay." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, tránh lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo 1 — nhìn quan hệ giữa các cột (Ch. III)</span>Ma trận (3): $c_3=c_1+c_2$ ($1+2=3,\ 3+5=8,\ 1+1=2$) và $c_4=c_1-c_2$. Suy ra ngay hạng $2$ và $c_1+c_2-c_3=0$, $c_1-c_2-c_4=0$.</div>`,
            say: "Mẹo nhìn nhanh, dùng chương ba. Với ma trận thứ ba, em thử xem cột có liên hệ gì không. Cột ba bằng cột một cộng cột hai: một cộng hai bằng ba, ba cộng năm bằng tám, một cộng một bằng hai. Cột bốn bằng cột một trừ cột hai: một trừ hai bằng trừ một, ba trừ năm bằng trừ hai, một trừ một bằng không. Vậy chỉ hai cột đầu độc lập, hạng bằng hai." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Đọc luôn Ker từ quan hệ cột</span>$c_1+c_2-c_3=0$ ⇒ $A\,(1,1,-1,0)^T=0$; $c_1-c_2-c_4=0$ ⇒ $A\,(1,-1,0,-1)^T=0$. Hai vector này là $-(-1,-1,1,0)$ và $-(-1,1,0,1)$ ✔.</div>`,
            say: "Mỗi quan hệ giữa các cột chính là một vectơ của nhân. Cột một cộng cột hai trừ cột ba bằng không, nghĩa là A nhân vectơ một, một, trừ một, không bằng không. Cột một trừ cột hai trừ cột bốn bằng không, nghĩa là A nhân vectơ một, trừ một, không, trừ một bằng không. Hai vectơ này chính là đối của hai vectơ cơ sở ta tìm được bằng Gauss. Em đọc được nhân trong vài giây." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Ma trận (1) và (2)</span>(1): hai dòng tỉ lệ ⇒ hạng 1. (2): mỗi cột là cấp số cộng nên $D_1-2D_2+D_3=0$ ⇒ $\det A=0$ ngay.</div>`,
            say: "Còn hai ma trận kia. Ma trận một: hai dòng tỉ lệ, hạng bằng một. Ma trận hai: ba dòng hai, một, hai; hai, hai, một; hai, ba, không, mỗi cột là một cấp số cộng nên dòng một trừ hai lần dòng hai cộng dòng ba bằng không, định thức bằng không ngay." }
        ]},
        { title: "Lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1</span>Lấy cột của ma trận <b>đã khử</b> làm cơ sở Im — <b>sai</b>. Luôn lấy cột của $A$ gốc ở vị trí trụ.</div><div class="box warn"><span class="lbl">Bẫy 2</span>$\dim\operatorname{Ker}=$ số <b>cột</b> − hạng: (1) $2-1$, (2) $3-2$, (3) $4-2=2$ (không phải $3-2$).</div>`,
            say: "Các bẫy. Bẫy một: lấy cột của ma trận đã khử làm cơ sở ảnh là sai, luôn lấy cột của A gốc ở vị trí trụ. Bẫy hai: số chiều nhân bằng số cột trừ hạng. Ma trận một: hai trừ một. Ma trận hai: ba trừ hai. Ma trận ba: bốn trừ hai bằng hai, chứ không phải ba trừ hai. Nhiều bạn nhìn số dòng nên kết luận nhân chỉ có một chiều." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3</span>Ma trận (3) có <b>hai</b> ẩn tự do ⇒ Ker có <b>hai</b> vector cơ sở; Ker không phải một đường thẳng nên không dùng tích có hướng.</div><div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Nhân từng vector của Ker với $A$ phải ra $0$; $\dim\operatorname{Im}+\dim\operatorname{Ker}=$ số cột; mọi cột của $A$ thuộc Im.</div>`,
            say: "Bẫy ba: ma trận thứ ba có hai ẩn tự do, nên nhân có hai vectơ cơ sở và là một mặt phẳng, không phải đường thẳng. Tích có hướng của hai dòng không dùng được ở đây. Cuối cùng, cách thử lại nhanh: nhân từng vectơ của nhân với A phải ra không; số chiều ảnh cộng số chiều nhân bằng số cột; và mọi cột của A phải thuộc ảnh. Mất khoảng ba mươi giây." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>A</b></td><td><b>rank</b></td><td><b>Ker</b></td><td><b>Im</b></td></tr><tr><td>(1)</td><td>1</td><td>$L((2,1))$</td><td>$L((1,-3))$</td></tr><tr><td>(2)</td><td>2</td><td>$L((-3,2,2))$</td><td>$L((2,2,2),$<br>$(1,2,3))$</td></tr><tr><td>(3)</td><td>2</td><td>$L((-1,-1,1,0),$<br>$(-1,1,0,1))$</td><td>$L((1,3,1),$<br>$(2,5,1))$</td></tr></table>`,
            say: "Tổng kết kết quả. Ma trận một: hạng một, nhân sinh bởi hai, một, ảnh sinh bởi một, trừ ba. Ma trận hai: hạng hai, nhân sinh bởi trừ ba, hai, hai, ảnh sinh bởi hai, hai, hai và một, hai, ba. Ma trận ba: hạng hai, nhân sinh bởi hai vectơ trừ một, trừ một, một, không và trừ một, một, không, một, ảnh sinh bởi một, ba, một và hai, năm, một. Cả ba đều thỏa định lý số chiều." },
          { html: R`<div class="callout">① Ker = nghiệm $Ax=0$ · ② Im = cột của $A$ <b>gốc</b> tại vị trí trụ · ③ $\dim\operatorname{Ker}=$ số cột − hạng · ④ chọn cách theo cỡ ma trận · ⑤ luôn thử lại.</div>`,
            say: "Năm điều cần nhớ. Một: nhân là nghiệm của hệ A x bằng không. Hai: ảnh lấy cột của A gốc ở vị trí trụ. Ba: số chiều nhân bằng số cột trừ hạng. Bốn: chọn cách theo cỡ ma trận, hai nhân hai dùng định thức, ba nhân ba hạng hai dùng tích có hướng, còn lại dùng Gauss–Jordan. Năm: luôn thử lại. Em xem tiếp bài mười hai nhé." }
        ]}
      ]}
    ]
  };
})();
