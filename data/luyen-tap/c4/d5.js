/* Video giải bài — Chương 4, d5: Dạng 5 — Tìm Ker f, Im f, hạng của f (ví dụ mẫu = Bài 11, ma trận thứ hai) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d5"] = {
    id: "g-d5", title: "Dạng 5 — Tìm Ker f, Im f, hạng của f (cơ sở và số chiều)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 5 — Ker, Im, hạng</h3><div class="box q"><span class="lbl">Ví dụ mẫu (Bài 11)</span>$f:\mathbb R^3\to\mathbb R^3$ có ma trận chuẩn $$A=\begin{pmatrix}2&1&2\\2&2&1\\2&3&0\end{pmatrix}.$$ Tìm $\operatorname{Ker}f$, $\operatorname{Im}f$, $\operatorname{rank}f$ (cơ sở và số chiều).</div>`,
            say: "Chào em. Hôm nay mình học dạng năm của chương bốn: tìm nhân, ảnh và hạng của một ánh xạ tuyến tính. Đề cho ánh xạ f từ R ba vào R ba, có ma trận chuẩn là ma trận A cỡ ba nhân ba như trên. Yêu cầu: tìm cơ sở và số chiều của Ker f, của Im f, và hạng của f. Thầy sẽ không chỉ giải một cách, mà chỉ cho em mọi cách và cách nhanh nhất khi đi thi." },
          { html: R`<div class="chips"><span class="chip c1">Nguồn: $\mathbb R^3$ (3 cột)</span><span class="chip c2">Cần: Ker</span><span class="chip c3">Cần: Im</span><span class="chip c4">Cần: rank</span></div><div class="callout">Mỗi yêu cầu đều phải nói <b>cơ sở</b> và <b>số chiều</b>, không chỉ ghi “bằng $L(\dots)$”.</div>`,
            say: "Trước khi làm, em gạch chân dữ kiện. Một: ma trận có ba cột, nghĩa là không gian nguồn là R ba, số chiều nguồn bằng ba. Điều này sẽ cần cho định lý số chiều. Hai: ba yêu cầu là Ker, Im và hạng. Ba: đề đòi cơ sở và số chiều, nên kết luận phải nêu rõ vectơ cơ sở, không chỉ viết chữ bằng không gian sinh." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Khi nào nhận ra dạng 5", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu nhận ra</span>Đề cho $f$ bằng <b>công thức</b> hoặc bằng <b>ma trận $A$</b> và hỏi: cơ sở, số chiều của $\operatorname{Ker}f$, $\operatorname{Im}f$, hoặc $\operatorname{rank}f$.</div><div class="callout">Từ khóa: “tìm nhân”, “tìm ảnh”, “xác định hạng”, “cơ sở và số chiều của Ker, Im”.</div>`,
            say: "Làm sao nhận ra dạng này? Đề cho ánh xạ tuyến tính f, bằng công thức hoặc bằng ma trận, rồi hỏi: tìm cơ sở, số chiều của nhân, của ảnh, hoặc hỏi hạng. Những từ khóa em cần để ý là: tìm nhân, tìm ảnh, xác định hạng. Cứ thấy các từ này, em biết ngay mình đang ở dạng năm." },
          { html: R`<div class="step"><b class="n">1</b><span>Lập ma trận chuẩn $A$ (nếu đề cho công thức).</span></div><div class="step"><b class="n">2</b><span><b>Ker:</b> giải $Ax=0$, nghiệm theo ẩn tự do ⇒ cơ sở.</span></div><div class="step"><b class="n">3</b><span><b>Im:</b> $L(\text{các cột của }A)$, chọn cơ sở.</span></div><div class="step"><b class="n">4</b><span>Kiểm: $\dim\operatorname{Im}+\dim\operatorname{Ker}=$ số cột.</span></div>`,
            say: "Các bước chung của dạng này gồm bốn việc. Một: lập ma trận chuẩn A nếu đề cho công thức. Hai: tìm Ker bằng cách giải hệ A x bằng không, ra nghiệm theo ẩn tự do rồi đọc cơ sở. Ba: tìm Im, là không gian sinh bởi các cột của A, rồi chọn cơ sở. Bốn: kiểm tra bằng định lý số chiều, số chiều của Im cộng số chiều của Ker bằng số cột." }
        ]},
        { title: "Bài này giải được bằng mấy cách?", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Cách 1 · Gauss theo dòng (Ch. II)</span><span class="chip c2">Cách 2 · Im bằng Gauss trên $\,{}^tA$ (Ch. III)</span><span class="chip c3">Cách 3 · Định thức + tích có hướng (Ch. V, Ch. I)</span></div><div class="callout">Cả ba cách đều kiểm lại bằng <b>định lý số chiều</b> (Ch. IV §1.3).</div>`,
            say: "Bài này giải được bằng ba cách, và dùng kiến thức của nhiều chương. Cách một: khử Gauss theo dòng một lần, kiến thức chương hai. Cách hai: tìm Im bằng cách khử Gauss trên ma trận chuyển vị, kiến thức chương ba về hạng dòng bằng hạng cột. Cách ba: dùng định thức của chương năm để biết hạng, rồi tích có hướng của chương một để ra Ker. Cuối cùng, cả ba cách đều kiểm lại bằng định lý số chiều." },
          { html: R`<div class="callout">🏆 Với ma trận $3\times3$ hạng $2$: <b>Cách 3</b> nhanh nhất (≈ 1 phút). Thầy sẽ làm cả ba cách để em thấy sự chênh lệch.</div>`,
            say: "Thầy tiết lộ trước một chút: với ma trận ba nhân ba có hạng hai như bài này, cách ba nhanh nhất, chỉ khoảng một phút. Nhưng thầy vẫn sẽ làm đủ cả ba cách, vì lúc thi em sẽ gặp ma trận khác, và khi đó cách một mới là cách an toàn. Em cần thấy rõ mỗi cách mạnh ở đâu, yếu ở đâu." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại lý thuyết của từng cách", scenes: [
        { title: "Chương IV: Ker, Im, định lý số chiều", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.3</span>$\operatorname{Ker}f=\{x\in V:\ f(x)=O\}$, $\operatorname{Im}f=\{f(x):\ x\in V\}$. Với $f(x)=Ax$:<br>• $\operatorname{Ker}f$ = tập nghiệm của $Ax=0$.<br>• $\operatorname{Im}f=L(\text{các cột của }A)$, vì $Ax=x_1c_1+\cdots+x_nc_n$.</div>`,
            say: "Lý thuyết thứ nhất, chương bốn, mục một chấm ba. Nhân của f là tập các vectơ x mà f của x bằng không vectơ. Ảnh của f là tập mọi giá trị f của x. Khi f của x bằng A nhân x, nhân chính là tập nghiệm của hệ A x bằng không. Còn ảnh là không gian sinh bởi các cột của A, vì A nhân x bằng x một nhân cột một, cộng x hai nhân cột hai, và cứ thế." },
          { html: R`<div class="box thm"><span class="lbl">Định lý số chiều</span>$$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$$ $V$ là không gian <b>nguồn</b> = số <b>cột</b> của $A$. Và $\operatorname{rank}f=\dim\operatorname{Im}f=\operatorname{rank}A$ (mục 2.4).</div>`,
            say: "Lý thuyết thứ hai là định lý số chiều: số chiều của ảnh cộng số chiều của nhân bằng số chiều của không gian nguồn, tức là số cột của ma trận A. Hạng của f chính là số chiều của ảnh, và bằng hạng của ma trận A. Em nhớ: số chiều của nhân bằng số cột trừ hạng. Số cột, không phải số dòng." }
        ]},
        { title: "Chương II và III: Gauss, hạng dòng, hạng cột", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II — Gauss</span>Biến đổi sơ cấp trên <b>dòng</b> giữ nguyên tập nghiệm của $Ax=0$ và giữ nguyên các <b>quan hệ giữa các cột</b>. Hạng = số dòng khác $0$ của dạng bậc thang.</div><div class="callout">⇒ cột trụ của $A$ <b>gốc</b> là cơ sở của $\operatorname{Im}f$.</div>`,
            say: "Lý thuyết thứ ba, chương hai. Biến đổi sơ cấp trên dòng giữ nguyên tập nghiệm của hệ A x bằng không, và cũng giữ nguyên mọi quan hệ phụ thuộc giữa các cột. Hạng là số dòng khác không của dạng bậc thang. Hệ quả quan trọng: cột nào chứa trụ thì cột đó của ma trận A gốc, chứ không phải ma trận đã khử, sẽ là cơ sở của ảnh." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.6</span>Hạng dòng = hạng cột: $\operatorname{rank}A=\operatorname{rank}\,{}^tA$. Biến đổi dòng <b>không đổi không gian sinh bởi các dòng</b>. Các dòng của $\,{}^tA$ chính là các cột của $A$.</div>`,
            say: "Lý thuyết thứ tư, chương ba, mục hạng của hệ vector. Hạng dòng bằng hạng cột, nên A và A chuyển vị có cùng hạng. Biến đổi sơ cấp trên dòng không làm đổi không gian sinh bởi các dòng. Mà các dòng của A chuyển vị lại chính là các cột của A. Vậy nếu khử Gauss trên A chuyển vị, các dòng khác không còn lại sinh ra đúng ảnh Im f." }
        ]},
        { title: "Chương V và I: định thức, tích có hướng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 — tử thức</span>$\operatorname{rank}A$ = cấp lớn nhất của một định thức con khác $0$. Với $A$ vuông cấp $n$: $\det A=0\iff\operatorname{rank}A\lt n$.</div>`,
            say: "Lý thuyết thứ năm, chương năm, mục tính hạng bằng tử thức. Hạng của ma trận bằng cấp lớn nhất của một định thức con khác không. Với ma trận vuông cấp n, định thức bằng không khi và chỉ khi hạng nhỏ hơn n. Nhờ vậy, tính hai định thức là em biết hạng, không cần khử Gauss." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 và §3.5</span>$u\times v$ vuông góc với cả $u$ và $v$; $u\times v\neq0$ nếu $u,v$ không cùng phương. Mặt khác $Ax=0\iff d_i\cdot x=0$ với mọi dòng $d_i$ của $A$.</div>`,
            say: "Lý thuyết thứ sáu, chương một. Tích có hướng của hai vectơ vuông góc với cả hai vectơ đó, và khác không nếu hai vectơ không cùng phương. Mặt khác, hệ A x bằng không nghĩa là tích vô hướng của x với từng dòng của A đều bằng không, tức x vuông góc với mọi dòng. Ghép hai ý lại: nếu A có hạng hai, Ker là đường thẳng sinh bởi tích có hướng của hai dòng." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gauss theo dòng một lần", title: "Khử Gauss đọc cả Ker và Im", scenes: [
        { title: "Em hãy tự thử cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Khử Gauss $A=\begin{pmatrix}2&1&2\\2&2&1\\2&3&0\end{pmatrix}$ về dạng bậc thang, rồi đọc Ker và Im.</div>`,
            say: "Em hãy dừng video và thử làm theo cách một trước: khử Gauss ma trận A về dạng bậc thang, rồi đọc nhân và ảnh. Viết nháp từng phép biến đổi dòng. Làm xong hoặc bị kẹt thì bấm tiếp để đối chiếu với thầy.", wait: 120 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Trụ đầu tiên là $2$ ở dòng 1. Khử cột 1: $D_2\to D_2-D_1$.</span></div>$$D_2-D_1=(2-2,\ 2-1,\ 1-2)=(0,\ 1,\ -1)$$`,
            say: "Bắt đầu. Trụ đầu tiên là số hai ở dòng một, cột một. Để khử các số hai bên dưới, lấy dòng hai trừ dòng một. Hai trừ hai bằng không. Hai trừ một bằng một. Một trừ hai bằng trừ một. Dòng hai mới là không, một, trừ một." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3\to D_3-D_1$.</span></div>$$D_3-D_1=(2-2,\ 3-1,\ 0-2)=(0,\ 2,\ -2)$$`,
            say: "Tiếp theo lấy dòng ba trừ dòng một. Hai trừ hai bằng không. Ba trừ một bằng hai. Không trừ hai bằng trừ hai. Dòng ba mới là không, hai, trừ hai. Em thấy dòng ba mới gấp đôi dòng hai mới, nên bước sau sẽ triệt tiêu hoàn toàn." },
          { html: R`<div class="step"><b class="n">3</b><span>Trụ thứ hai là $1$ ở dòng 2. $D_3\to D_3-2D_2$.</span></div>$$(0,\ 2,\ -2)-2(0,\ 1,\ -1)=(0,\ 0,\ 0)$$$$\begin{pmatrix}2&1&2\\0&1&-1\\0&0&0\end{pmatrix}$$`,
            say: "Trụ thứ hai là số một ở dòng hai, cột hai. Lấy dòng ba trừ hai lần dòng hai: hai trừ hai nhân một bằng không, trừ hai trừ hai nhân trừ một bằng không. Dòng ba thành không hết. Ta được ma trận bậc thang với hai dòng khác không." },
          { html: R`<div class="box sum"><span class="lbl">Hạng</span>Bậc thang có <b>2</b> dòng khác $0$ ⇒ $\operatorname{rank}f=2$.<br>Trụ ở cột 1 và cột 2; cột 3 không có trụ ⇒ $x_3$ là ẩn tự do.<br>$\dim\operatorname{Ker}f=3-2=1$.</div>`,
            say: "Đọc kết quả. Có hai dòng khác không, vậy hạng của f bằng hai. Trụ nằm ở cột một và cột hai, cột ba không có trụ, nên x ba là ẩn tự do, chỉ có một ẩn tự do. Số chiều của Ker bằng số cột trừ hạng, ba trừ hai bằng một. Em chú ý: lấy số cột trừ hạng, đừng lấy số dòng." },
          { html: R`<div class="step"><b class="n">4</b><span>Ker: đặt $x_3=t$. Dòng 2 của bậc thang: $x_2-x_3=0$.</span></div>$$x_2=x_3=t$$`,
            say: "Bây giờ giải hệ thuần nhất từ dưới lên. Đặt x ba bằng t. Dòng hai của ma trận bậc thang cho phương trình x hai trừ x ba bằng không, suy ra x hai bằng x ba, bằng t. Dòng ba toàn số không nên không cho thêm điều kiện." },
          { html: R`<div class="step"><b class="n">5</b><span>Dòng 1: $2x_1+x_2+2x_3=0$, thay $x_2=x_3=t$.</span></div>$$2x_1+3t=0\ \Rightarrow\ x_1=-\tfrac32t$$`,
            say: "Thế vào dòng một: hai x một cộng x hai cộng hai x ba bằng không. Với x hai bằng t và x ba bằng t, ta được hai x một cộng ba t bằng không. Suy ra x một bằng trừ ba phần hai t." },
          { html: R`<div class="step"><b class="n">6</b><span>Chọn $t=2$ cho khỏi phân số:</span></div>$$x=(-3,\ 2,\ 2)$$$$\operatorname{Ker}f=L\big((-3,2,2)\big)$$`,
            say: "Nghiệm tổng quát là t nhân vectơ trừ ba phần hai, một, một. Để tránh phân số, chọn t bằng hai, ta được vectơ trừ ba, hai, hai. Vậy Ker f là không gian sinh bởi một vectơ trừ ba, hai, hai. Một vectơ khác không thì độc lập, nên nó là cơ sở, số chiều bằng một, khớp với tính ở trên." },
          { html: R`<div class="step"><b class="n">7</b><span><b>Im:</b> trụ ở cột 1, 2 ⇒ lấy cột 1, 2 của $A$ <b>gốc</b>.</span></div>$$\operatorname{Im}f=L\big((2,2,2),\ (1,2,3)\big)$$<div class="box warn"><span class="lbl">Bẫy</span>Không lấy cột của ma trận đã khử: $(2,0,0)$, $(1,1,0)$ <b>không</b> thuộc $\operatorname{Im}f$.</div>`,
            say: "Bây giờ tìm ảnh. Trụ ở cột một và cột hai, nên ta lấy cột một và cột hai của ma trận A gốc, tức là hai, hai, hai và một, hai, ba. Bẫy lớn nhất của dạng này: nhiều bạn lấy cột của ma trận đã khử, hai, không, không và một, một, không. Các vectơ đó không thuộc Im f, vì phép khử dòng làm thay đổi các cột. Chỉ vị trí của trụ là dùng được." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm lại</span>$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=2+1=3$ ✔ (số cột)<br>$A\,(-3,2,2)^T$: $-6+2+4=0$; $-6+4+2=0$; $-6+6+0=0$ ✔</div>`,
            say: "Kiểm lại. Số chiều của ảnh là hai, số chiều của nhân là một, tổng bằng ba, đúng bằng số cột. Thử vectơ trong nhân: dòng một cho trừ sáu cộng hai cộng bốn bằng không. Dòng hai cho trừ sáu cộng bốn cộng hai bằng không. Dòng ba cho trừ sáu cộng sáu cộng không bằng không. Cả ba đều bằng không, cách một xong, hết khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Im bằng Gauss trên chuyển vị", title: "Khử ma trận chuyển vị để tìm Im", scenes: [
        { title: "Em hãy tự thử cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Viết $\,{}^tA$ (các dòng là các cột của $A$), khử Gauss, lấy các dòng khác $0$ làm cơ sở của $\operatorname{Im}f$.</div>`,
            say: "Em hãy dừng video và thử cách hai: viết ma trận A chuyển vị, tức là xếp các cột của A thành dòng, rồi khử Gauss. Các dòng khác không còn lại là một cơ sở của ảnh. Cách này chỉ cho ảnh, nhân thì vẫn phải tìm bằng cách khác.", wait: 90 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Các dòng của $\,{}^tA$ là các cột của $A$:</span></div>$$\,{}^tA=\begin{pmatrix}2&2&2\\1&2&3\\2&1&0\end{pmatrix}$$`,
            say: "Viết A chuyển vị. Dòng một là cột một của A: hai, hai, hai. Dòng hai là cột hai của A: một, hai, ba. Dòng ba là cột ba của A: hai, một, không. Ba dòng này sinh ra đúng không gian ảnh, nhờ chương ba: biến đổi dòng không đổi không gian sinh bởi các dòng." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia $D_1$ cho $2$ (nhân với số khác $0$ không đổi không gian sinh):</span></div>$$D_1\to\tfrac12D_1=(1,\ 1,\ 1)$$`,
            say: "Chia dòng một cho hai, ta được một, một, một. Nhân một dòng với số khác không không làm đổi không gian sinh, nên bước này hợp lệ. Mục đích là có trụ bằng một cho dễ tính." },
          { html: R`<div class="step"><b class="n">3</b><span>Khử cột 1: $D_2-D_1$ và $D_3-2D_1$.</span></div>$$D_2-D_1=(0,\ 1,\ 2)\qquad D_3-2D_1=(0,\ -1,\ -2)$$`,
            say: "Khử cột một. Dòng hai trừ dòng một: một trừ một bằng không, hai trừ một bằng một, ba trừ một bằng hai. Được không, một, hai. Dòng ba trừ hai lần dòng một: hai trừ hai bằng không, một trừ hai bằng trừ một, không trừ hai bằng trừ hai. Được không, trừ một, trừ hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3+D_2$ (với $D_2=(0,1,2)$):</span></div>$$(0,-1,-2)+(0,1,2)=(0,0,0)$$$$\text{còn lại: }(1,1,1),\ (0,1,2)$$`,
            say: "Cộng dòng ba với dòng hai: không cộng không, trừ một cộng một, trừ hai cộng hai, đều bằng không. Dòng ba biến mất, còn lại hai dòng: một, một, một và không, một, hai. Hai dòng khác không nên hạng bằng hai, khớp với cách một." },
          { html: R`<div class="step"><b class="n">5</b><span>Rút gọn cho đẹp: $D_1-D_2=(1,0,-1)$.</span></div>$$\operatorname{Im}f=L\big((1,0,-1),\ (0,1,2)\big)$$`,
            say: "Cho dạng đẹp, lấy dòng một trừ dòng hai: một trừ không, một trừ một, một trừ hai, được một, không, trừ một. Vậy ảnh của f là không gian sinh bởi hai vectơ một, không, trừ một và không, một, hai. Đây là một cơ sở khác, nhưng cùng sinh một mặt phẳng với cơ sở ở cách một." },
          { html: R`<div class="box sum"><span class="lbl">Đối chiếu với Cách 1</span>$(1,0,-1)=c_1-c_2=(2,2,2)-(1,2,3)$ ✔<br>$-c_1+2c_2=(-2+2,\ -2+4,\ -2+6)=(0,2,4)=2\,(0,1,2)$ ✔</div>`,
            say: "Đối chiếu với cách một. Vectơ một, không, trừ một bằng cột một trừ cột hai: hai trừ một bằng một, hai trừ hai bằng không, hai trừ ba bằng trừ một, đúng. Còn không, hai, bốn bằng trừ cột một cộng hai lần cột hai: trừ hai cộng hai, trừ hai cộng bốn, trừ hai cộng sáu, ra không, hai, bốn, đúng bằng hai lần không, một, hai. Hai cơ sở sinh cùng một không gian." },
          { html: R`<div class="box warn"><span class="lbl">Nhận xét</span>Cách 2 cho cơ sở “đẹp” của Im nhưng <b>không</b> cho Ker. Muốn cả hai thì Cách 1 tiết kiệm hơn: khử một lần.</div>`,
            say: "Nhận xét. Cách hai cho cơ sở đẹp của ảnh, nhưng không cho nhân. Nếu đề hỏi cả nhân lẫn ảnh thì phải làm thêm một lần khử nữa, nên cách một tiết kiệm hơn. Cách hai chỉ đáng dùng khi đề chỉ hỏi ảnh, hoặc khi em cần cơ sở dạng bậc thang để so với đáp án. Cách hai mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức + tích có hướng", title: "Hạng bằng định thức, Ker bằng tích có hướng", scenes: [
        { title: "Em hãy tự thử cách 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dừng video</span>Tính $\det A$ và một định thức con cấp 2 để biết hạng; rồi tính tích có hướng của hai dòng đầu.</div>`,
            say: "Em hãy dừng video và thử cách ba: tính định thức của A, rồi một định thức con cấp hai khác không để kết luận hạng, sau đó tính tích có hướng của hai dòng đầu để ra nhân. Ảnh thì chọn hai cột không cùng phương.", wait: 90 }
        ]},
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển $\det A$ theo dòng 1:</span></div>$$\det A=2(2\cdot0-1\cdot3)-1(2\cdot0-1\cdot2)+2(2\cdot3-2\cdot2)$$`,
            say: "Tính định thức bằng khai triển theo dòng một. Số hạng thứ nhất: hai nhân định thức con hai nhân không trừ một nhân ba. Số hạng thứ hai: trừ một nhân định thức con hai nhân không trừ một nhân hai. Số hạng thứ ba: cộng hai nhân định thức con hai nhân ba trừ hai nhân hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Tính từng số hạng:</span></div>$$\det A=2(-3)-(-2)+2(2)=-6+2+4=0$$`,
            say: "Tính từng số hạng. Hai nhân trừ ba bằng trừ sáu. Trừ một nhân trừ hai bằng cộng hai. Hai nhân hai bằng bốn. Cộng lại: trừ sáu cộng hai cộng bốn bằng không. Vậy định thức bằng không, nên hạng nhỏ hơn ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Định thức con cấp 2 (góc trên trái):</span></div>$$\begin{vmatrix}2&1\\2&2\end{vmatrix}=2\cdot2-1\cdot2=2\neq0$$<div class="callout">⇒ $\operatorname{rank}A\ge2$, kết hợp $\det A=0$ ⇒ <b>$\operatorname{rank}A=2$</b>, $\dim\operatorname{Ker}f=3-2=1$.</div>`,
            say: "Bây giờ tìm một định thức con cấp hai khác không. Lấy góc trên bên trái: hai nhân hai trừ một nhân hai bằng hai, khác không. Vậy hạng ít nhất là hai. Kết hợp với định thức bằng không nên hạng nhỏ hơn ba, ta kết luận hạng đúng bằng hai. Số chiều của Ker bằng ba trừ hai bằng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Ker vuông góc với mọi dòng. Hai dòng đầu $d_1=(2,1,2)$, $d_2=(2,2,1)$ không cùng phương ⇒ $\operatorname{Ker}f=L(d_1\times d_2)$.</span></div>`,
            say: "Bây giờ tìm nhân. Hệ A x bằng không nghĩa là x vuông góc với từng dòng. Hai dòng đầu, hai, một, hai và hai, hai, một, không cùng phương. Vectơ x vuông góc với cả hai thì song song với tích có hướng của chúng. Nhân có số chiều một, nên chính là đường thẳng sinh bởi tích có hướng d một nhân d hai." },
          { html: R`<div class="step"><b class="n">5</b><span>Tích có hướng $(2,1,2)\times(2,2,1)$:</span></div>$$\big(1\cdot1-2\cdot2,\ \ 2\cdot2-2\cdot1,\ \ 2\cdot2-1\cdot2\big)=(-3,\ 2,\ 2)$$`,
            say: "Tính tích có hướng. Thành phần thứ nhất: một nhân một trừ hai nhân hai bằng trừ ba. Thành phần thứ hai: hai nhân hai trừ hai nhân một bằng hai. Thành phần thứ ba: hai nhân hai trừ một nhân hai bằng hai. Ra trừ ba, hai, hai, đúng bằng kết quả cách một. Chỉ mất chừng ba mươi giây." },
          { html: R`<div class="step"><b class="n">6</b><span>Dòng 3 cũng phải vuông góc với $(-3,2,2)$:</span></div>$$(2,3,0)\cdot(-3,2,2)=-6+6+0=0\ ✔$$`,
            say: "Kiểm tra dòng ba: tích vô hướng của hai, ba, không với trừ ba, hai, hai bằng trừ sáu cộng sáu cộng không, bằng không. Đúng, vì hạng bằng hai, dòng ba phụ thuộc hai dòng đầu nên tự động vuông góc." },
          { html: R`<div class="step"><b class="n">7</b><span>Im: hạng $2$, chọn hai cột không cùng phương: $c_1=(2,2,2)$, $c_2=(1,2,3)$.</span></div>$$\operatorname{Im}f=L\big((2,2,2),\ (1,2,3)\big),\quad \dim=2$$`,
            say: "Cuối cùng là ảnh. Ảnh có số chiều bằng hạng, tức bằng hai. Ta chọn hai cột không cùng phương: cột một hai, hai, hai và cột hai một, hai, ba. Hai vectơ độc lập nằm trong không gian hai chiều thì là cơ sở, theo chương ba. Xong cách ba, tổng cộng khoảng một phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào dùng</b></td></tr><tr><td>1 Gauss</td><td>Ch. II</td><td>≈ 3 phút</td><td>mọi cỡ, nhất là $3\times4$ trở lên</td></tr><tr><td>2 $\,{}^tA$</td><td>Ch. III</td><td>≈ 3 phút</td><td>chỉ hỏi Im</td></tr><tr><td>3 det + $\times$</td><td>Ch. V, I</td><td>≈ 1 phút</td><td>$3\times3$ hạng 2; $2\times3$ hạng 2</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng chương hai, mất khoảng ba phút, dùng được cho mọi cỡ ma trận, nhất là khi ma trận từ ba nhân bốn trở lên. Cách hai dùng chương ba, cũng khoảng ba phút, chỉ nên dùng khi đề chỉ hỏi ảnh. Cách ba dùng chương năm và chương một, khoảng một phút, nhưng chỉ hợp với ma trận ba nhân ba hạng hai, hoặc hai nhân ba hạng hai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Bài này</span><b>Cách 3</b>: $\det A=0$, minor $2\ne0$ ⇒ hạng 2; Ker $=L(d_1\times d_2)$; Im = hai cột không cùng phương. Rồi <b>thử lại</b> bằng $\dim\operatorname{Im}+\dim\operatorname{Ker}=3$.</div><div class="callout">Quy tắc chung: <b>$3\times3$, hạng 2 ⇒ Cách 3; ma trận lớn hơn hoặc hạng thấp ⇒ Cách 1.</b></div>`,
            say: "Vậy với bài này, cách nhanh nhất là cách ba: một phút, đủ cả nhân lẫn ảnh. Em kết thúc bằng phép thử định lý số chiều. Quy tắc chung cho các bài tương tự: ma trận ba nhân ba hạng hai thì dùng cách ba. Ma trận lớn hơn, ví dụ ba nhân bốn, hoặc hạng thấp hơn hai, thì dùng cách một, vì tích có hướng chỉ cho một đường thẳng." },
          { html: R`<div class="box warn"><span class="lbl">Các trường hợp đặc biệt</span>• $\det A\neq0$ ⇒ $\operatorname{Ker}f=\{O\}$, $\operatorname{Im}f=\mathbb R^3$, rank $3$: xong ngay.<br>• Ma trận $2\times2$: $\det=0$ ⇒ hạng $\le1$.<br>• Hạng $1$ ($3$ cột): Ker là mặt phẳng, dùng Gauss.</div>`,
            say: "Còn vài trường hợp đặc biệt nên nhớ. Nếu định thức khác không thì nhân chỉ gồm vectơ không, ảnh là cả không gian, hạng bằng ba, xong ngay. Với ma trận hai nhân hai, định thức bằng không thì hạng nhỏ hơn hoặc bằng một. Còn nếu ma trận ba cột có hạng một, nhân là cả một mặt phẳng, tích có hướng không dùng được, lúc đó quay về cách một." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, tránh lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh hạng", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo 1</span>Ba dòng của $A$: $(2,1,2),(2,2,1),(2,3,0)$ — mỗi cột lập thành <b>cấp số cộng</b> ⇒ $D_1-2D_2+D_3=0$ ⇒ $\det A=0$ ngay, không cần tính.</div><div class="callout">Hai dòng (cột) tỉ lệ, hay một dòng là tổ hợp của hai dòng kia ⇒ hạng giảm.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Nhìn ba dòng của A: cột thứ hai là một, hai, ba, tăng đều một đơn vị; cột thứ ba là hai, một, không, giảm đều một đơn vị. Cả ba cột đều lập thành cấp số cộng, nên dòng một trừ hai lần dòng hai cộng dòng ba bằng không. Dòng ba là tổ hợp của hai dòng đầu, suy ra định thức bằng không, không cần tính." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo 2 — thử Im trong 10 giây</span>Vectơ pháp tuyến của Im: $(2,2,2)\times(1,2,3)\propto(1,-2,1)$. Mọi cột của $A$ phải thỏa $u-2v+w=0$:<br>$(2,2,2)$: $2-4+2=0$ ✔; $(1,2,3)$: $1-4+3=0$ ✔; $(2,1,0)$: $2-2+0=0$ ✔.</div>`,
            say: "Mẹo thứ hai, thử ảnh trong mười giây. Ảnh là một mặt phẳng, vectơ pháp tuyến của nó song song với tích có hướng của hai cột, ra một, trừ hai, một. Vậy mọi vectơ trong ảnh thỏa u trừ hai v cộng w bằng không. Thử ba cột của A: hai trừ bốn cộng hai bằng không. Một trừ bốn cộng ba bằng không. Hai trừ hai cộng không bằng không. Cả ba cột đều thỏa, vậy ảnh đúng là mặt phẳng này." }
        ]},
        { title: "Bẫy hay gặp", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1</span>Cơ sở của Im: lấy cột của $A$ <b>gốc</b> (vị trí trụ), không lấy cột của ma trận đã khử. Ở bài này $(2,0,0)\notin\operatorname{Im}f$ vì $2-0+0\neq0$.</div>`,
            say: "Bây giờ các bẫy. Bẫy một: lấy cột của ma trận đã khử làm cơ sở ảnh là sai. Ví dụ hai, không, không không thuộc ảnh, vì thay vào phương trình mặt phẳng u trừ hai v cộng w, ta được hai, khác không. Chỉ cần nhớ: trụ chỉ cho em biết cột nào, còn vectơ phải lấy từ ma trận gốc." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2</span>$\dim\operatorname{Ker}f$ = số <b>cột</b> − hạng (không phải số dòng − hạng).<br>Ví dụ $A$ cỡ $2\times3$ hạng 2: $\dim\operatorname{Ker}=3-2=1$.</div><div class="box warn"><span class="lbl">Bẫy 3</span>Quên nêu <b>cơ sở</b>: viết rõ $L(\dots)$ và số chiều. Kết quả có phân số thì nhân lên cho nguyên.</div>`,
            say: "Bẫy hai: số chiều của nhân bằng số cột trừ hạng, không phải số dòng trừ hạng. Với ma trận hai nhân ba có hạng hai thì nhân có số chiều ba trừ hai bằng một. Bẫy ba: quên nêu cơ sở và số chiều. Đề đòi cơ sở thì phải viết rõ không gian sinh bởi các vectơ nào, và chọn tham số sao cho vectơ có tọa độ nguyên cho đẹp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ của dạng 5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$\operatorname{rank}f=2$ · $\operatorname{Ker}f=L\big((-3,2,2)\big)$, $\dim=1$ · $\operatorname{Im}f=L\big((2,2,2),(1,2,3)\big)$, $\dim=2$ · $2+1=3$ ✔</div><div class="chips"><span class="chip c1">Gauss: Ker + Im</span><span class="chip c2">$\,{}^tA$: chỉ Im</span><span class="chip c3">det + $\times$: nhanh nhất</span></div>`,
            say: "Tổng kết. Kết quả của bài mẫu: hạng của f bằng hai, nhân là không gian sinh bởi vectơ trừ ba, hai, hai, số chiều một, ảnh là không gian sinh bởi hai, hai, hai và một, hai, ba, số chiều hai, và hai cộng một bằng ba. Ba cách: Gauss cho cả nhân và ảnh; chuyển vị chỉ cho ảnh; định thức cộng tích có hướng nhanh nhất." },
          { html: R`<div class="callout">Nhớ 4 điều: ① Ker = nghiệm $Ax=0$ · ② Im = cột của $A$ <b>gốc</b> tại vị trí trụ · ③ $\dim\operatorname{Ker}=$ số cột − hạng · ④ luôn kiểm $\dim\operatorname{Im}+\dim\operatorname{Ker}=$ số cột.</div>`,
            say: "Bốn điều cần nhớ. Một: nhân là tập nghiệm của hệ A x bằng không. Hai: ảnh lấy các cột của A gốc ở vị trí trụ. Ba: số chiều của nhân bằng số cột trừ hạng. Bốn: luôn kiểm tra lại bằng định lý số chiều, số chiều ảnh cộng số chiều nhân bằng số cột. Em xem tiếp các bài mười một, mười hai để luyện thêm nhé." }
        ]}
      ]}
    ]
  };
})();
