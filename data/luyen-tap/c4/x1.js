/* Video giải bài — Chương 4, x1: Bài bổ sung — Ker, Im và hỏi f có là đẳng cấu không */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/x1"] = {
    id: "g-x1", title: "Bài bổ sung — Ker, Im của f và f có là đẳng cấu không?", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung — Ker, Im, đẳng cấu</h3><div class="box q">Cho $f:\mathbb R^3\to\mathbb R^3$, $$f(x,y,z)=(x+2y-z,\ \ y+z,\ \ x+y-2z).$$ Tìm cơ sở và số chiều của $\operatorname{Ker}f$, $\operatorname{Im}f$. $f$ có là đẳng cấu không?</div>`,
            say: "Chào em. Bài này cho ánh xạ f từ R ba vào R ba, bằng công thức: tọa độ thứ nhất là x cộng hai y trừ z; tọa độ thứ hai là y cộng z; tọa độ thứ ba là x cộng y trừ hai z. Yêu cầu: tìm cơ sở và số chiều của nhân, của ảnh, rồi trả lời f có là đẳng cấu không. Thầy sẽ chỉ em nhiều cách giải, và cách trả lời câu đẳng cấu nhanh nhất." },
          { html: R`<div class="chips"><span class="chip c1">Cho bằng <b>công thức</b></span><span class="chip c2">$\mathbb R^3\to\mathbb R^3$ (cùng số chiều)</span><span class="chip c3">Cần: Ker, Im</span><span class="chip c4">Cần: đẳng cấu?</span></div><div class="callout">Đề cho công thức, nên bước đầu tiên là <b>lập ma trận chuẩn</b>.</div>`,
            say: "Gạch chân dữ kiện. Một: f cho bằng công thức, nên việc đầu tiên là lập ma trận chuẩn. Hai: nguồn và đích đều là R ba, cùng số chiều. Điều này rất quan trọng, vì khi cùng số chiều thì đẳng cấu tương đương với nhân chỉ có vectơ không. Ba: cần nhân, ảnh với cơ sở và số chiều. Bốn: câu hỏi đẳng cấu ở cuối." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 ghép với dạng 6", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 5 — Ker, Im, hạng</span>Lập ma trận chuẩn $A$; Ker = nghiệm $Ax=0$; Im = $L(\text{cột của }A)$; kiểm $\dim\operatorname{Im}+\dim\operatorname{Ker}=3$.</div><div class="box def"><span class="lbl">Dạng 6 — Đẳng cấu</span>$f$ đẳng cấu = song ánh tuyến tính. Cùng số chiều: đẳng cấu $\iff\operatorname{Ker}f=\{O\}$.</div>`,
            say: "Nhận diện. Bài này ghép hai dạng. Dạng năm: lập ma trận chuẩn, nhân là nghiệm của hệ A x bằng không, ảnh là không gian sinh bởi các cột, và kiểm tra bằng định lý số chiều. Dạng sáu: đẳng cấu là ánh xạ tuyến tính song ánh. Khi nguồn và đích có cùng số chiều, f là đẳng cấu khi và chỉ khi nhân chỉ gồm vectơ không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1 · Gauss một lần (Ch. II)</span><span class="chip c2">Cách 2 · $\det$ + tích có hướng (Ch. V, I)</span><span class="chip c3">Cách 3 · Im bằng $\,{}^tA$ (Ch. III)</span></div><div class="callout">🏆 Câu “có đẳng cấu không” trả lời bằng $\det A=0$ trong 1 phút.</div>`,
            say: "Bài này có ba cách. Cách một: khử Gauss một lần, dùng chương hai, đọc được cả nhân, ảnh và hạng. Cách hai: dùng định thức của chương năm để trả lời đẳng cấu và biết hạng, rồi tích có hướng của chương một để tìm nhân. Cách ba: tìm ảnh bằng khử Gauss trên ma trận chuyển vị, chương ba. Thầy tiết lộ trước: câu đẳng cấu trả lời được trong một phút bằng định thức." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại lý thuyết của từng cách", scenes: [
        { title: "Chương IV: Ker, Im, đẳng cấu", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.3</span>$f(x)=Ax$: $\operatorname{Ker}f$ = nghiệm $Ax=0$; $\operatorname{Im}f=L(\text{cột của }A)$. Định lý số chiều: $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V=$ số cột.</div>`,
            say: "Lý thuyết thứ nhất, chương bốn, mục một chấm ba. Khi f của x bằng A nhân x, nhân là tập nghiệm của hệ A x bằng không, ảnh là không gian sinh bởi các cột của A. Định lý số chiều: số chiều ảnh cộng số chiều nhân bằng số chiều của không gian nguồn, tức số cột của A." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 Hệ quả 1 · §1.5</span>Đẳng cấu = song ánh tuyến tính. Nếu $\dim V=\dim V'$ thì: đơn ánh $\iff$ toàn ánh $\iff$ song ánh $\iff\operatorname{Ker}f=\{O\}$. Tương đương: $A$ khả nghịch $\iff\det A\neq0$.</div>`,
            say: "Lý thuyết thứ hai. Đẳng cấu là ánh xạ tuyến tính song ánh, mục một chấm năm. Hệ quả một của mục một chấm ba: nếu hai không gian có cùng số chiều thì đơn ánh, toàn ánh, song ánh đều tương đương với nhau, và tương đương với nhân bằng không vectơ. Nói bằng ma trận: f là đẳng cấu khi và chỉ khi ma trận A khả nghịch, tức định thức của A khác không." }
        ]},
        { title: "Chương II, III, V, I", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Gauss · Ch. III §2.6</span>Biến đổi dòng giữ tập nghiệm của $Ax=0$ ⇒ cho Ker; cột trụ của $A$ <b>gốc</b> là cơ sở Im. Hạng dòng = hạng cột: khử $\,{}^tA$ (dòng = cột của $A$) cho cơ sở Im.</div>`,
            say: "Lý thuyết thứ ba, chương hai và chương ba. Biến đổi sơ cấp trên dòng giữ nguyên tập nghiệm của hệ A x bằng không, nên cho ta nhân. Các cột chứa trụ của ma trận A gốc là cơ sở của ảnh. Ở chương ba, hạng dòng bằng hạng cột, nên khử Gauss trên ma trận chuyển vị, các dòng là cột của A, cũng cho ảnh." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 · Ch. I §3.6</span>$\operatorname{rank}A$ = cấp lớn nhất của định thức con khác $0$. $Ax=0\iff d_i\cdot x=0$ ⇒ hạng 2 ($3$ cột) thì $\operatorname{Ker}f=L(d_1\times d_2)$.</div>`,
            say: "Lý thuyết thứ tư, chương năm và chương một. Hạng của ma trận bằng cấp lớn nhất của định thức con khác không. Hệ A x bằng không nghĩa là x vuông góc với từng dòng. Nên nếu ma trận có ba cột và hạng hai thì nhân là đường thẳng sinh bởi tích có hướng của hai dòng độc lập." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gauss theo dòng một lần", title: "Lập ma trận, khử Gauss, đọc Ker và Im", scenes: [
        { title: "Em hãy tự thử cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Lập ma trận chuẩn $A$ từ công thức, khử Gauss, đọc Ker, Im, rồi trả lời câu đẳng cấu.</div>`,
            say: "Em hãy dừng video và thử làm theo cách một trước: lập ma trận chuẩn từ công thức, khử Gauss, đọc nhân và ảnh, rồi trả lời xem f có là đẳng cấu không. Xong hoặc bí thì bấm tiếp.", wait: 120 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Mỗi tọa độ của $f(x,y,z)$ cho một <b>dòng</b>: hệ số của $x,y,z$.</span></div>$$A=\begin{pmatrix}1&2&-1\\0&1&1\\1&1&-2\end{pmatrix}$$`,
            say: "Bước một, lập ma trận chuẩn. Mỗi tọa độ của f cho một dòng: hệ số của x, y, z. Tọa độ thứ nhất là x cộng hai y trừ z, cho dòng một, hai, trừ một. Tọa độ thứ hai là y cộng z, cho dòng không, một, một. Tọa độ thứ ba là x cộng y trừ hai z, cho dòng một, một, trừ hai. Em nhớ đọc theo dòng, đừng viết ngược thành cột." },
          { html: R`<div class="step"><b class="n">2</b><span>Trụ đầu là $1$ ở dòng 1. Khử cột 1: $D_3\to D_3-D_1$.</span></div>$$(1,1,-2)-(1,2,-1)=(0,\ -1,\ -1)$$`,
            say: "Bước hai, khử Gauss. Trụ đầu là số một ở dòng một. Dòng hai đã có số không ở cột một. Chỉ cần xử lý dòng ba: dòng ba trừ dòng một. Một trừ một bằng không. Một trừ hai bằng trừ một. Trừ hai trừ trừ một bằng trừ một. Dòng ba mới là không, trừ một, trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>Trụ thứ hai là $1$ ở dòng 2. $D_3\to D_3+D_2$.</span></div>$$(0,-1,-1)+(0,1,1)=(0,0,0)$$$$\begin{pmatrix}1&2&-1\\0&1&1\\0&0&0\end{pmatrix}$$`,
            say: "Bước ba. Trụ thứ hai là số một ở dòng hai. Lấy dòng ba cộng dòng hai: không cộng không, trừ một cộng một, trừ một cộng một, đều bằng không. Dòng ba biến mất. Ta được ma trận bậc thang với hai dòng khác không." },
          { html: R`<div class="box sum"><span class="lbl">Hạng</span>2 dòng khác $0$ ⇒ $\operatorname{rank}f=2$. Trụ ở cột 1, 2; ẩn tự do $z$.<br>$\dim\operatorname{Im}f=2$, $\dim\operatorname{Ker}f=3-2=1$.</div>`,
            say: "Đọc kết quả. Hai dòng khác không nên hạng bằng hai. Trụ ở cột một và hai, cột ba không có trụ nên z là ẩn tự do. Số chiều của ảnh bằng hạng, bằng hai. Số chiều của nhân bằng số cột trừ hạng, ba trừ hai bằng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Ker: đặt $z=t$. Dòng 2: $y+z=0$.</span></div>$$y=-z=-t$$`,
            say: "Bước bốn, tìm nhân. Đặt z bằng t. Dòng hai của bậc thang là y cộng z bằng không, suy ra y bằng trừ z, bằng trừ t. Dòng ba toàn số không nên không cho thêm điều kiện nào." },
          { html: R`<div class="step"><b class="n">5</b><span>Dòng 1: $x+2y-z=0\Rightarrow x=-2y+z$.</span></div>$$x=-2(-t)+t=2t+t=3t$$`,
            say: "Dòng một: x cộng hai y trừ z bằng không, suy ra x bằng trừ hai y cộng z. Thay y bằng trừ t và z bằng t: trừ hai nhân trừ t bằng hai t, cộng t, bằng ba t. Vậy x bằng ba t." },
          { html: R`<div class="step"><b class="n">6</b><span>Nghiệm tổng quát $(3t,\ -t,\ t)=t\,(3,-1,1)$:</span></div>$$\operatorname{Ker}f=L\big((3,-1,1)\big),\quad\dim=1$$<div class="callout">Thử: $f(3,-1,1)=(3-2-1,\ -1+1,\ 3-1-2)=(0,0,0)$ ✔</div>`,
            say: "Nghiệm tổng quát là ba t, trừ t, t, tức t nhân vectơ ba, trừ một, một. Vậy nhân của f là không gian sinh bởi ba, trừ một, một, số chiều một. Thử ngay: ba trừ hai trừ một bằng không; trừ một cộng một bằng không; ba trừ một trừ hai bằng không. Đúng." },
          { html: R`<div class="step"><b class="n">7</b><span>Im: trụ ở cột 1, 2 ⇒ lấy cột 1, 2 của $A$ <b>gốc</b>.</span></div>$$\operatorname{Im}f=L\big((1,0,1),\ (2,1,1)\big),\quad\dim=2$$`,
            say: "Bước bảy, tìm ảnh. Trụ ở cột một và cột hai, nên lấy hai cột đó của ma trận A gốc. Cột một là một, không, một. Cột hai là hai, một, một. Hai vectơ này không cùng phương nên độc lập. Vậy ảnh là không gian sinh bởi một, không, một và hai, một, một, số chiều hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>Không lấy cột của ma trận đã khử $(1,0,0)$, $(2,1,0)$. Mặt phẳng $\operatorname{Im}f$ có phương trình $u-v-w=0$, mà $(1,0,0)$ cho $1\neq0$ ⇒ <b>không</b> thuộc Im.</div>`,
            say: "Một bẫy lớn. Nhiều bạn lấy các cột của ma trận đã khử, một, không, không và hai, một, không, làm cơ sở ảnh. Sai. Ảnh là mặt phẳng u trừ v trừ w bằng không, vectơ một, không, không cho một khác không nên không thuộc ảnh. Phép khử dòng làm thay đổi các cột, chỉ vị trí cột trụ là dùng được." },
          { html: R`<div class="step"><b class="n">8</b><span>Kiểm tra số chiều: $\dim\operatorname{Im}+\dim\operatorname{Ker}=2+1=3$ = số cột ✔.</span></div><div class="step"><b class="n">9</b><span><b>Đẳng cấu?</b> $\operatorname{Ker}f=L((3,-1,1))\neq\{O\}$ ⇒ $f$ không đơn ánh ⇒ <b>không là đẳng cấu</b>.</span></div>`,
            say: "Bước tám, kiểm tra: hai cộng một bằng ba, bằng số cột. Bước chín, câu cuối: f có là đẳng cấu không? Nhân của f chứa vectơ ba, trừ một, một khác không, nên f không đơn ánh, do đó không phải song ánh, vậy f không là đẳng cấu. Cũng có thể nói hạng bằng hai nhỏ hơn ba nên f không toàn ánh. Cách một mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức + tích có hướng", title: "Đẳng cấu bằng định thức, Ker bằng tích có hướng", scenes: [
        { title: "Em hãy tự thử cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Tính $\det A$ để trả lời câu đẳng cấu; tìm một định thức con khác $0$ để biết hạng; tính $d_1\times d_2$ cho Ker.</div>`,
            say: "Em hãy dừng video và thử cách hai: tính định thức của A để trả lời câu đẳng cấu, tìm một định thức con cấp hai khác không để biết hạng, rồi tính tích có hướng hai dòng đầu cho nhân. Ảnh thì lấy hai cột không cùng phương.", wait: 90 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển $\det A$ theo dòng 1:</span></div>$$\det A=1\,(1\cdot(-2)-1\cdot1)-2\,(0\cdot(-2)-1\cdot1)+(-1)(0\cdot1-1\cdot1)$$`,
            say: "Bước một, tính định thức, khai triển theo dòng một. Số hạng thứ nhất: một nhân định thức con một nhân trừ hai trừ một nhân một. Số hạng thứ hai: trừ hai nhân định thức con không nhân trừ hai trừ một nhân một. Số hạng thứ ba: trừ một nhân định thức con không nhân một trừ một nhân một." },
          { html: R`<div class="step"><b class="n">2</b><span>Tính từng số hạng:</span></div>$$\det A=1\cdot(-3)-2\cdot(-1)+(-1)(-1)=-3+2+1=0$$`,
            say: "Tính từng số hạng. Một nhân trừ ba bằng trừ ba. Trừ hai nhân trừ một bằng cộng hai. Trừ một nhân trừ một bằng cộng một. Cộng lại: trừ ba cộng hai cộng một bằng không. Vậy định thức của A bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Trả lời câu đẳng cấu</span>$\det A=0$ ⇒ $A$ không khả nghịch ⇒ $f$ <b>không là đẳng cấu</b> (Ch. IV §1.5, Ch. V). Xong câu hỏi cuối chỉ trong ≈ 1 phút.</div>`,
            say: "Kết luận ngay. Định thức bằng không nghĩa là A không khả nghịch, nên f không là đẳng cấu, theo chương bốn mục một chấm năm và chương năm. Câu hỏi cuối cùng của đề đã xong, chỉ mất khoảng một phút, không cần khử Gauss." },
          { html: R`<div class="step"><b class="n">3</b><span>Định thức con cấp 2 (góc trên trái):</span></div>$$\begin{vmatrix}1&2\\0&1\end{vmatrix}=1\cdot1-2\cdot0=1\neq0$$<div class="callout">⇒ $\operatorname{rank}A\ge2$; cùng $\det A=0$ ⇒ <b>$\operatorname{rank}A=2$</b>, $\dim\operatorname{Ker}=1$.</div>`,
            say: "Bước ba, tìm hạng. Lấy định thức con cấp hai ở góc trên bên trái: một nhân một trừ hai nhân không bằng một, khác không. Vậy hạng ít nhất là hai. Kết hợp với định thức bằng không nên hạng nhỏ hơn ba, vậy hạng đúng bằng hai. Số chiều của ảnh là hai và của nhân là một." },
          { html: R`<div class="step"><b class="n">4</b><span>$\operatorname{Ker}f\perp d_1=(1,2,-1)$, $d_2=(0,1,1)$ ⇒ $\operatorname{Ker}f=L(d_1\times d_2)$.</span></div>$$d_1\times d_2:\ \ c_1=2\cdot1-(-1)\cdot1=3$$`,
            say: "Bước bốn, tìm nhân. Nhân vuông góc với mọi dòng, nên nằm trên đường thẳng sinh bởi tích có hướng của hai dòng độc lập d một bằng một, hai, trừ một, và d hai bằng không, một, một. Thành phần thứ nhất: hai nhân một trừ trừ một nhân một, bằng hai cộng một bằng ba." },
          { html: R`<div class="step"><b class="n">5</b><span>Hai thành phần còn lại:</span></div>$$c_2=(-1)\cdot0-1\cdot1=-1\qquad c_3=1\cdot1-2\cdot0=1$$$$\operatorname{Ker}f=L\big((3,-1,1)\big)$$`,
            say: "Thành phần thứ hai: trừ một nhân không trừ một nhân một, bằng trừ một. Thành phần thứ ba: một nhân một trừ hai nhân không, bằng một. Tích có hướng là ba, trừ một, một, đúng bằng kết quả cách một. Nhân là không gian sinh bởi ba, trừ một, một." },
          { html: R`<div class="step"><b class="n">6</b><span>Dòng 3 cũng vuông góc: $(1,1,-2)\cdot(3,-1,1)=3-1-2=0$ ✔.</span></div><div class="step"><b class="n">7</b><span>Im: hạng $2$, chọn hai cột không cùng phương: $(1,0,1)$ và $(2,1,1)$ (tọa độ thứ hai là $0$ và $1$ nên không tỉ lệ).</span></div>`,
            say: "Kiểm tra dòng ba: tích vô hướng của một, một, trừ hai với ba, trừ một, một bằng ba trừ một trừ hai bằng không. Đúng. Cuối cùng là ảnh. Hạng bằng hai nên ta chọn hai cột không cùng phương. Cột một là một, không, một; cột hai là hai, một, một. Tọa độ thứ hai của chúng là không và một, nên hai cột không tỉ lệ. Vậy ảnh có cơ sở là hai cột này. Cách hai mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Im bằng Gauss trên chuyển vị", title: "Tìm cơ sở Im bằng ma trận chuyển vị", scenes: [
        { title: "Em hãy tự thử cách 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Viết $\,{}^tA$ (dòng = cột của $A$), khử Gauss, lấy các dòng khác $0$ làm cơ sở $\operatorname{Im}f$.</div>`,
            say: "Em hãy dừng video và thử cách ba cho phần ảnh: viết ma trận A chuyển vị, khử Gauss, lấy các dòng khác không làm cơ sở của ảnh. Xong thì so với hai cột em đã chọn ở cách một xem có cùng một mặt phẳng không.", wait: 60 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Các dòng của $\,{}^tA$ là các cột của $A$:</span></div>$$\,{}^tA=\begin{pmatrix}1&0&1\\2&1&1\\-1&1&-2\end{pmatrix}$$`,
            say: "Bước một. Dòng một của A chuyển vị là cột một của A: một, không, một. Dòng hai là cột hai của A: hai, một, một. Dòng ba là cột ba của A: trừ một, một, trừ hai. Ba dòng này sinh ra đúng ảnh của f, nhờ hạng dòng bằng hạng cột." },
          { html: R`<div class="step"><b class="n">2</b><span>Khử cột 1: $D_2-2D_1$ và $D_3+D_1$.</span></div>$$D_2-2D_1=(0,\ 1,\ -1)\qquad D_3+D_1=(0,\ 1,\ -1)$$`,
            say: "Bước hai, khử cột một. Dòng hai trừ hai lần dòng một: hai trừ hai bằng không, một trừ không bằng một, một trừ hai bằng trừ một. Dòng ba cộng dòng một: trừ một cộng một bằng không, một cộng không bằng một, trừ hai cộng một bằng trừ một. Cả hai đều ra không, một, trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3\to D_3-D_2=(0,0,0)$. Còn lại:</span></div>$$\operatorname{Im}f=L\big((1,0,1),\ (0,1,-1)\big),\quad\dim=2$$`,
            say: "Bước ba. Lấy dòng ba trừ dòng hai được toàn số không. Còn lại hai dòng khác không: một, không, một và không, một, trừ một. Vậy ảnh là không gian sinh bởi hai vectơ này, số chiều bằng hai. Đây là cơ sở bậc thang, đẹp hơn cơ sở ở cách một." },
          { html: R`<div class="box sum"><span class="lbl">Đối chiếu với Cách 1</span>$(0,1,-1)=(2,1,1)-2\,(1,0,1)$ ✔ (cột 2 trừ hai lần cột 1).<br>Cả hai cơ sở nằm trong mặt phẳng $u-v-w=0$: $(0,1,-1)$: $0-1+1=0$ ✔.</div>`,
            say: "Đối chiếu với cách một. Vectơ không, một, trừ một bằng cột hai trừ hai lần cột một: hai trừ hai bằng không, một trừ không bằng một, một trừ hai bằng trừ một. Đúng. Cả hai cơ sở đều thỏa phương trình mặt phẳng u trừ v trừ w bằng không, nên cùng sinh một ảnh. Cách ba chỉ cho ảnh và mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào dùng</b></td></tr><tr><td>1 Gauss</td><td>Ch. II</td><td>≈ 3 phút</td><td>ma trận lớn / hạng thấp</td></tr><tr><td>2 det + $\times$</td><td>Ch. V, I</td><td>≈ 1 phút</td><td>$3\times3$ hạng 2; hỏi đẳng cấu</td></tr><tr><td>3 $\,{}^tA$</td><td>Ch. III</td><td>≈ 2 phút</td><td>chỉ hỏi Im</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng chương hai, khoảng ba phút, an toàn cho mọi ma trận. Cách hai dùng chương năm và chương một, khoảng một phút, rất hợp khi ma trận ba nhân ba có hạng hai, và khi đề hỏi có đẳng cấu hay không. Cách ba dùng chương ba, khoảng hai phút, chỉ nên dùng khi đề chỉ hỏi ảnh." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Bài này</span>Câu đẳng cấu: $\det A=0$ (Ch. V) ⇒ không. Ker: tích có hướng $d_1\times d_2$. Im: hai cột không cùng phương. Cuối cùng kiểm $2+1=3$.</div><div class="callout">Quy tắc: $f:\mathbb R^n\to\mathbb R^n$ hỏi đẳng cấu ⇒ <b>tính $\det A$ đầu tiên</b>. $\neq0$: đẳng cấu, xong. $=0$: không; rồi mới tìm Ker, Im nếu đề cần.</div>`,
            say: "Với bài này, cách tối ưu là cách hai. Câu đẳng cấu trả lời bằng định thức bằng không. Nhân bằng tích có hướng hai dòng. Ảnh lấy hai cột không cùng phương. Rồi kiểm tra hai cộng một bằng ba. Quy tắc chung cho bài tương tự: khi f đi từ R n vào R n và đề hỏi đẳng cấu, em tính định thức trước. Khác không thì đẳng cấu, xong, nhân bằng không, ảnh là cả không gian. Bằng không thì không đẳng cấu, và tìm nhân, ảnh nếu đề đòi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, tránh lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo 1 — nhìn ra hạng ≤ 2 trong 5 giây</span>Tọa độ thứ nhất $-$ tọa độ thứ hai: $(x+2y-z)-(y+z)=x+y-2z$ = tọa độ thứ ba. Vậy dòng 3 = dòng 1 − dòng 2 ⇒ $\det A=0$ ngay.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Trừ tọa độ thứ hai khỏi tọa độ thứ nhất: x cộng hai y trừ z, trừ y cộng z, ra x cộng y trừ hai z, đúng bằng tọa độ thứ ba. Vậy dòng ba bằng dòng một trừ dòng hai. Dòng ba là tổ hợp của hai dòng đầu, nên định thức bằng không, và f không là đẳng cấu. Em chỉ cần nhìn, không cần tính." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo 2 — đọc ngay Im</span>Từ mẹo 1: mọi $f(x,y,z)=(u,v,w)$ có $w=u-v$. Vậy $\operatorname{Im}f\subset\{(u,\,v,\,u-v)\}$, mặt phẳng $2$ chiều, và $\operatorname{Im}f$ có $\dim2$ ⇒ bằng đúng mặt phẳng này, cơ sở $(1,0,1)$, $(0,1,-1)$.</div>`,
            say: "Mẹo thứ hai: đọc ngay ảnh. Từ mẹo một, mọi vectơ u, v, w của ảnh đều có w bằng u trừ v. Tập các vectơ như vậy là một mặt phẳng, hai chiều, với cơ sở một, không, một và không, một, trừ một: cho u bằng một, v bằng không thì w bằng một; cho u bằng không, v bằng một thì w bằng trừ một. Mà ảnh có số chiều hai, nên bằng đúng mặt phẳng này. Mười lăm giây là xong phần ảnh." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử lại 10–30 giây</span>• $f(3,-1,1)=(0,0,0)$ ✔.<br>• $2+1=3$ = số cột ✔.<br>• Mọi cột của $A$ thỏa $u-v-w=0$: $(1,0,1)$, $(2,1,1)$, $(-1,1,-2)$ ✔.</div>`,
            say: "Thử lại trong ba mươi giây. Một: thay ba, trừ một, một vào công thức của f, ra không, không, không. Hai: số chiều ảnh cộng số chiều nhân bằng hai cộng một, bằng ba, đúng bằng số cột. Ba: ba cột của A đều thỏa u trừ v trừ w bằng không. Cột thứ ba: trừ một trừ một cộng hai bằng không, đúng. Vậy kết quả đáng tin." }
        ]},
        { title: "Lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1</span>Lấy cột của ma trận <b>đã khử</b> làm cơ sở Im — sai ($(1,0,0)\notin\operatorname{Im}f$).</div><div class="box warn"><span class="lbl">Bẫy 2</span>$\dim\operatorname{Ker}=$ số <b>cột</b> − hạng.</div>`,
            say: "Các lỗi hay gặp. Bẫy một: lấy cột của ma trận đã khử làm cơ sở ảnh, như vectơ một, không, không, là sai vì nó không thuộc ảnh. Bẫy hai: số chiều của nhân bằng số cột trừ hạng. Ở bài này ba cột, hạng hai, số chiều nhân bằng một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3</span>Lập ma trận: <b>dòng</b> $i$ là hệ số của tọa độ thứ $i$. Viết ngược thành cột (lấy chuyển vị) thì Ker, Im đổi hết.</div><div class="box warn"><span class="lbl">Bẫy 4</span>Đẳng cấu $\iff\det A\neq0$ chỉ khi hai không gian <b>cùng số chiều</b>. $\det A=0$ ⇒ <b>không</b> đẳng cấu.</div>`,
            say: "Bẫy ba: khi lập ma trận chuẩn từ công thức, mỗi tọa độ của f là một dòng. Nếu em viết ngược thành cột, tức là lấy ma trận chuyển vị, thì nhân và ảnh đều sai. Bẫy bốn: tiêu chuẩn định thức khác không chỉ dùng được khi hai không gian có cùng số chiều, như bài này R ba vào R ba. Định thức bằng không thì chắc chắn không đẳng cấu." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$\operatorname{Ker}f=L\big((3,-1,1)\big)$, $\dim=1$ · $\operatorname{Im}f=L\big((1,0,1),(2,1,1)\big)$, $\dim=2$ · $2+1=3$ ✔ · $f$ <b>không</b> là đẳng cấu ($\operatorname{Ker}f\neq\{O\}$, $\det A=0$).</div>`,
            say: "Tổng kết. Nhân của f là không gian sinh bởi ba, trừ một, một, số chiều một. Ảnh của f là không gian sinh bởi một, không, một và hai, một, một, số chiều hai. Hai cộng một bằng ba. Và f không là đẳng cấu, vì nhân khác không, hay định thức của A bằng không." },
          { html: R`<div class="callout">① Công thức → ma trận: dòng = hệ số · ② Ker = nghiệm $Ax=0$ · ③ Im = cột của $A$ <b>gốc</b> · ④ $\det A$ = 0 ⇒ không đẳng cấu · ⑤ luôn kiểm $\dim\operatorname{Im}+\dim\operatorname{Ker}=$ số cột.</div>`,
            say: "Năm điều cần nhớ. Một: từ công thức lập ma trận theo dòng. Hai: nhân là nghiệm của A x bằng không. Ba: ảnh lấy các cột của A gốc ở vị trí trụ. Bốn: định thức bằng không thì không đẳng cấu. Năm: luôn kiểm tra số chiều ảnh cộng số chiều nhân bằng số cột. Em xem tiếp ví dụ mẫu của dạng năm và bài mười một nhé." }
        ]}
      ]}
    ]
  };
})();
