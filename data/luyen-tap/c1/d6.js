/* Video giải bài — Chương 1, d6: Dạng 6 — Lập phương trình mặt phẳng (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d6"] = {
    id: "g-d6", title: "Dạng 6 — Lập phương trình mặt phẳng: bảng tra vector pháp và cách khử hai tham số", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 6 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Lập phương trình mặt phẳng qua $M_0(3,-1,4)$, có chỉ phương $\vec u=(1,3,-1)$, $\vec v=(-1,2,2)$.</div>`,
            say: "Chào em. Đây là video về dạng sáu của chương một: lập phương trình mặt phẳng. Ví dụ mẫu cho mặt phẳng đi qua điểm M không có tọa độ ba, trừ một, bốn, với hai vector chỉ phương u bằng một, ba, trừ một, và v bằng trừ một, hai, hai. Yêu cầu là viết phương trình của mặt phẳng đó." },
          { html: R`<div class="chips"><span class="chip c1">1 điểm $M_0$</span><span class="chip c2">2 chỉ phương $\vec u,\vec v$</span><span class="chip c3">cần: vector pháp $\vec n$</span></div><div class="callout">Ví dụ này trùng ý a của Bài 1. Video này dạy <b>cả dạng</b>: dữ kiện nào ⇒ lấy $\vec n$ thế nào, và đào sâu cách <b>khử hai tham số</b>.</div>`,
            say: "Ví dụ này chính là ý a của bài một, thầy đã giải chi tiết ở video bài một. Vì vậy video hôm nay không chép lại, mà dạy cả dạng. Em sẽ học một bảng tra: đề cho dữ kiện nào thì lấy vector pháp bằng cách nào. Sau đó mình đào sâu một cách mới lạ hơn là khử hai tham số, không cần tích hữu hướng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 6 — Mặt phẳng</span>Mặt phẳng $=$ <b>1 điểm $+$ 1 vector pháp</b> $\vec n=(A,B,C)\neq\vec O$.</div>$$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$$<div class="callout">Từ khóa: “lập phương trình mặt phẳng”, “qua”, “song song”, “vuông góc”, “chứa”.</div>`,
            say: "Nhận diện. Thấy câu lập phương trình mặt phẳng là em biết ngay đây là dạng sáu. Cả dạng chỉ xoay quanh một công thức: mặt phẳng bằng một điểm cộng một vector pháp. Có điểm x không, y không, z không và vector pháp A, B, C khác không thì viết A nhân x trừ x không, cộng B nhân y trừ y không, cộng C nhân z trừ z không, bằng không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tích hữu hướng — Ch. I §3.6, §4.2</span></div><div class="chips"><span class="chip c2">Cách 2: định thức — Ch. I §3.7, §4.2 · Ch. V §3.2</span></div><div class="chips"><span class="chip c3">Cách 3: khử $s,t$ — Ch. I §4.2 · Ch. II §3.5</span></div><div class="chips"><span class="chip c4">Cách 4: giải hệ tìm $\vec n$ — Ch. I §3.5 · Ch. II §3.5</span></div>`,
            say: "Ví dụ này có bốn cách. Cách một, tích hữu hướng của u và v, ở chương một. Cách hai, định thức cấp ba, chương một và chương năm. Cách ba, viết phương trình tham số rồi khử hai tham số, dùng chương một và chương hai. Cách bốn, giải hệ hai phương trình để tìm vector pháp, chương một và chương hai. Trước khi giải, ta học bảng tra." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Vector pháp, tích hỗn hợp, phương trình tham số, hệ tương thích", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — cho Cách 1</span>$\vec u\times\vec v$ vuông góc với cả $\vec u$ và $\vec v$.</div>$$\vec u\times\vec v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$$<div class="callout">Nhớ bằng “che cột”; <b>thành phần giữa đổi dấu</b>.</div>`,
            say: "Lý thuyết cho cách một. Chương một, mục ba chấm sáu: tích hữu hướng của u và v là một vector vuông góc với cả u lẫn v. Vì mặt phẳng nhận u và v làm chỉ phương, vector vuông góc với cả hai chính là vector pháp. Khi tính, em che lần lượt từng cột, lấy định thức cấp hai, và nhớ đổi dấu thành phần giữa." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.7, §4.2 · Ch. V §3.2 — cho Cách 2</span>$M\in P\iff\overrightarrow{M_0M},\vec u,\vec v$ đồng phẳng $\iff$ tích hỗn hợp bằng $0$, tức một <b>định thức cấp 3</b> bằng $0$.</div>`,
            say: "Lý thuyết cho cách hai. Điểm M nằm trong mặt phẳng khi và chỉ khi ba vector M không M, u, v đồng phẳng. Theo mục ba chấm bảy, ba vector đồng phẳng khi tích hỗn hợp bằng không. Mà tích hỗn hợp chính là định thức cấp ba lập từ tọa độ của ba vector, tính theo khai triển ở chương năm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 — cho Cách 3</span>Phương trình tham số:</div>$$M=M_0+s\vec u+t\vec v,\quad s,t\in\mathbb R$$<div class="box def"><span class="lbl">Ch. II §3.5</span>$M$ thuộc $P$ $\iff$ hệ ẩn $s,t$ <b>có nghiệm</b>. Khử $s,t$ là ra phương trình theo $x,y,z$.</div>`,
            say: "Lý thuyết cho cách ba. Mục bốn chấm hai: mọi điểm M của mặt phẳng viết được dưới dạng M không cộng s nhân u cộng t nhân v, với s và t là hai số thực tùy ý. Nói cách khác, điểm M thuộc mặt phẳng khi hệ ba phương trình hai ẩn s, t có nghiệm. Nếu ta khử được s và t thì còn lại đúng một đẳng thức giữa x, y, z." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — cho Cách 4</span>$\vec n\perp\vec u\iff\langle\vec n,\vec u\rangle=0$.</div><div class="callout">Hai điều kiện vuông góc ⇒ hệ thuần nhất 2 phương trình, 3 ẩn $A,B,C$: luôn có nghiệm khác $\vec O$.</div>`,
            say: "Lý thuyết cho cách bốn. Hai vector vuông góc khi tích vô hướng bằng không, mục ba chấm năm. Vector pháp n phải vuông góc với u và với v, cho ta hai phương trình với ba ẩn A, B, C, vế phải đều bằng không. Đó là hệ thuần nhất, số ẩn nhiều hơn số phương trình nên chắc chắn có nghiệm khác không." }
        ]}
      ]},

      /* ================= BẢNG TRA CỦA DẠNG ================= */
      { sec: "Bảng tra của dạng", title: "Dữ kiện nào thì lấy vector pháp thế nào?", scenes: [
        { title: "Năm kiểu đề hay gặp", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự nghĩ trước</span>Với mỗi dữ kiện, em lấy $\vec n$ ở đâu?<br>① qua 3 điểm<br>② vuông góc một đường thẳng<br>③ song song một mặt phẳng<br>④ chứa đường $D$, song song $D'$<br>⑤ cắt ba trục tọa độ</div>`,
            say: "Bảng tra của dạng. Em hãy dừng video và thử trả lời trước: với mỗi kiểu dữ kiện thì vector pháp lấy ở đâu. Kiểu một, qua ba điểm. Kiểu hai, vuông góc với một đường thẳng. Kiểu ba, song song với một mặt phẳng. Kiểu bốn, chứa đường D và song song đường D phẩy. Kiểu năm, cắt ba trục tọa độ. Nghĩ xong em bấm tiếp.", wait: 75 },
          { html: R`<div class="box def"><span class="lbl">① Qua ba điểm</span>$\vec n=\overrightarrow{AB}\times\overrightarrow{AC}$, điểm là $A$.</div><div class="box ex"><span class="lbl">Minh họa</span>$A(3,-1,4)$, $B(4,2,3)$, $C(2,1,6)$: $\overrightarrow{AB}=(1,3,-1)$, $\overrightarrow{AC}=(-1,2,2)$ — đúng $\vec u,\vec v$ của ví dụ ⇒ cùng mặt phẳng.</div>`,
            say: "Kiểu một: qua ba điểm A, B, C. Lấy hai vector cùng gốc là AB và AC, tích hữu hướng của chúng là vector pháp. Minh họa: A là ba, trừ một, bốn; B là bốn, hai, ba; C là hai, một, sáu. Khi đó AB đúng bằng u và AC đúng bằng v của ví dụ, nên mặt phẳng qua ba điểm này chính là mặt phẳng ta đang tìm." },
          { html: R`<div class="box def"><span class="lbl">② Vuông góc đường $d$</span>$\vec n=$ chỉ phương của $d$.</div><div class="box ex"><span class="lbl">Minh họa</span>Qua $M_0$, vuông góc $d:\ x=1+2t,\ y=-t,\ z=3+t$<br>$\vec n=(2,-1,1)$<br>$2x-y+z-11=0$</div>`,
            say: "Kiểu hai: mặt phẳng vuông góc với một đường thẳng d. Khi đó chỉ phương của d chính là vector pháp, không phải tính gì. Minh họa: qua M không, vuông góc đường có chỉ phương hai, trừ một, một. Viết hai nhân x trừ ba, trừ một nhân y cộng một, cộng một nhân z trừ bốn, bằng không, gọn thành hai x trừ y cộng z trừ mười một bằng không." },
          { html: R`<div class="box def"><span class="lbl">③ Song song mặt $Q$</span>Lấy lại $\vec n_Q$, chỉ đổi số hạng tự do $D$.</div><div class="box ex"><span class="lbl">Minh họa</span>Qua $M_0$, song song $x-2y+3z+1=0$:<br>$x-2y+3z+D=0$, thay $M_0$: $17+D=0$<br>$x-2y+3z-17=0$</div>`,
            say: "Kiểu ba: song song với mặt phẳng Q đã cho. Hai mặt song song có chung vector pháp, nên giữ nguyên các hệ số của x, y, z, chỉ đổi số hạng tự do D. Minh họa: song song với x trừ hai y cộng ba z cộng một bằng không, thay M không vào được ba cộng hai cộng mười hai bằng mười bảy, nên D bằng trừ mười bảy." },
          { html: R`<div class="box def"><span class="lbl">④ Chứa $D$, song song $D'$</span>$\vec n=\vec v\times\vec v'$, điểm lấy <b>trên $D$</b>.</div><div class="box ex"><span class="lbl">Minh họa</span>$D$ qua $(0,1,2)$, $\vec v=(1,0,1)$; $\vec v'=(0,1,1)$<br>$\vec n=(-1,-1,1)$<br>$x+y-z+1=0$</div>`,
            say: "Kiểu bốn: chứa đường D và song song đường D phẩy. Đường D cho ta một điểm và một chỉ phương; đường D phẩy cho thêm chỉ phương thứ hai. Vậy vector pháp là tích hữu hướng của hai chỉ phương. Minh họa: D qua không, một, hai với chỉ phương một, không, một; D phẩy có chỉ phương không, một, một. Kết quả là x cộng y trừ z cộng một bằng không." },
          { html: R`<div class="box def"><span class="lbl">⑤ Chắn ba trục tại $a,b,c\neq0$</span></div>$$\frac xa+\frac yb+\frac zc=1$$<div class="box ex"><span class="lbl">Minh họa</span>Qua $(2,0,0)$, $(0,3,0)$, $(0,0,6)$:<br>$3x+2y+z-6=0$</div>`,
            say: "Kiểu năm: mặt phẳng cắt ba trục tại các tọa độ a, b, c đều khác không. Dùng ngay phương trình đoạn chắn: x chia a cộng y chia b cộng z chia c bằng một. Minh họa: qua ba điểm trên trục có tọa độ hai, ba, sáu. Viết x chia hai cộng y chia ba cộng z chia sáu bằng một, nhân sáu được ba x cộng hai y cộng z trừ sáu bằng không." },
          { html: R`<table class="mini"><tr><th>Dữ kiện</th><th>Vector pháp</th></tr><tr><td>2 chỉ phương</td><td>$\vec u\times\vec v$</td></tr><tr><td>3 điểm</td><td>$\overrightarrow{AB}\times\overrightarrow{AC}$</td></tr><tr><td>⊥ đường</td><td>$\vec v$ của đường</td></tr><tr><td>∥ mặt $Q$</td><td>$\vec n_Q$</td></tr><tr><td>chứa $D$, ∥ $D'$</td><td>$\vec v\times\vec v'$</td></tr><tr><td>chắn 3 trục</td><td>đoạn chắn</td></tr></table>`,
            say: "Gộp lại thành một bảng. Cho hai chỉ phương: lấy tích hữu hướng. Cho ba điểm: tích hữu hướng của AB và AC. Vuông góc đường: lấy chỉ phương của đường. Song song mặt: lấy vector pháp của mặt đó. Chứa đường này, song song đường kia: tích hữu hướng hai chỉ phương. Chắn ba trục: dùng đoạn chắn. Ví dụ của ta thuộc dòng đầu tiên." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tích hữu hướng", title: "Che cột rồi viết phương trình (≈ 2 phút)", scenes: [
        { title: "Giải gọn để đối chiếu", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $\vec n=\vec u\times\vec v$, viết phương trình qua $M_0$, khai triển.</div>`,
            say: "Cách một: tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Che cột để tính vector pháp, viết phương trình qua điểm M không rồi khai triển. Cách này đã làm rất kỹ ở video bài một, nên thầy đi gọn để làm mốc so sánh với các cách sau.", wait: 60 },
          { html: R`$$\begin{matrix}1&3&-1\\-1&2&2\end{matrix}$$$$n_1=3\cdot2-(-1)\cdot2=8$$$$n_2=-\bigl(1\cdot2-(-1)(-1)\bigr)=-1$$$$n_3=1\cdot2-3\cdot(-1)=5$$`,
            say: "Che cột một: ba nhân hai trừ trừ một nhân hai, bằng sáu cộng hai là tám. Che cột hai: một nhân hai trừ trừ một nhân trừ một bằng một, đổi dấu thành trừ một. Che cột ba: một nhân hai trừ ba nhân trừ một, bằng hai cộng ba là năm. Vậy vector pháp n bằng tám, trừ một, năm." },
          { html: R`$$8(x-3)-(y+1)+5(z-4)=0$$$$8x-y+5z-45=0$$<div class="box ex"><span class="lbl">Thử</span>$\langle\vec n,\vec u\rangle=8-3-5=0$ ✔<br>$\langle\vec n,\vec v\rangle=-8-2+10=0$ ✔</div>`,
            say: "Viết phương trình: tám nhân x trừ ba, trừ y cộng một, cộng năm nhân z trừ bốn, bằng không. Khai triển được tám x trừ y cộng năm z trừ bốn mươi lăm bằng không. Thử: n nhân u bằng tám trừ ba trừ năm bằng không; n nhân v bằng trừ tám trừ hai cộng mười bằng không. Đây là đáp số chuẩn để so với ba cách còn lại." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức", title: "Ba vector đồng phẳng (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Lập định thức cấp 3 có dòng 1 là $\overrightarrow{M_0M}$, hai dòng dưới là $\vec u,\vec v$; khai triển theo dòng 1.</div>`,
            say: "Cách hai: định thức. Em hãy dừng video và thử làm theo cách này trước. Dòng một của định thức là tọa độ của vector M không M, hai dòng dưới là u và v. Cho định thức bằng không rồi khai triển theo dòng một.", wait: 60 },
          { html: R`$$\begin{vmatrix}x-3&y+1&z-4\\1&3&-1\\-1&2&2\end{vmatrix}=0$$<div class="callout">$\overrightarrow{M_0M}=(x-3,\ y+1,\ z-4)$.</div>`,
            say: "Vector M không M bằng tọa độ M trừ tọa độ M không: x trừ ba, y cộng một, z trừ bốn. Đặt làm dòng một, dòng hai là một, ba, trừ một, dòng ba là trừ một, hai, hai. Ba vector đồng phẳng nên định thức này bằng không. Đó đã là phương trình của mặt phẳng, chỉ cần khai triển." },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển theo dòng 1, dấu $+,-,+$:</span></div>$$8(x-3)-1\cdot(y+1)+5(z-4)=0$$$$8x-y+5z-45=0$$`,
            say: "Khai triển theo dòng một với dấu cộng, trừ, cộng. Định thức con của x trừ ba là sáu cộng hai bằng tám. Của y cộng một là hai trừ một bằng một, đứng sau dấu trừ. Của z trừ bốn là hai cộng ba bằng năm. Ra đúng tám x trừ y cộng năm z trừ bốn mươi lăm bằng không. Ba con số tám, trừ một, năm chính là vector pháp của cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Khử hai tham số", title: "Không cần tích hữu hướng (≈ 3 phút)", scenes: [
        { title: "Viết tham số rồi khử bằng cộng đại số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Viết $x,y,z$ theo $s,t$ từ $M=M_0+s\vec u+t\vec v$. Rút $s,t$ từ hai phương trình, thế vào phương trình còn lại.</div>`,
            say: "Cách ba: khử hai tham số, đây là phần trọng tâm của video. Em hãy dừng video và thử làm theo cách này trước. Viết x, y, z theo hai tham số s và t. Sau đó dùng hai phương trình để rút s và t, rồi thế vào phương trình còn lại. Phương trình thu được chỉ chứa x, y, z.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$M=M_0+s\vec u+t\vec v$, viết từng tọa độ:</span></div>$$\begin{cases}x=3+s-t\\y=-1+3s+2t\\z=4-s+2t\end{cases}$$`,
            say: "Bước một, viết phương trình tham số theo từng tọa độ. x bằng ba cộng s nhân một cộng t nhân trừ một, tức ba cộng s trừ t. y bằng trừ một cộng ba s cộng hai t. z bằng bốn trừ s cộng hai t. Hệ số của s là các tọa độ của u, hệ số của t là các tọa độ của v." },
          { html: R`<div class="step"><b class="n">2</b><span>Chọn cặp phương trình dễ khử: (1) và (3), vì hệ số của $s$ là $+1$ và $-1$.</span></div><div class="callout">Phương trình (2) giữ lại để thế vào sau cùng.</div>`,
            say: "Bước hai, chọn cặp phương trình thông minh. Nhìn hệ số của s: phương trình một có cộng một, phương trình ba có trừ một. Cộng hai phương trình này thì s biến mất ngay, không phải nhân thêm gì. Phương trình hai có hệ số to hơn nên ta giữ lại, chỉ thế vào ở bước cuối." },
          { html: R`<div class="step"><b class="n">3</b><span>(1) $+$ (3):</span></div>$$x+z=7+t$$$$t=x+z-7$$`,
            say: "Bước ba, cộng phương trình một với phương trình ba. Vế trái là x cộng z. Vế phải: ba cộng bốn bằng bảy, s trừ s bằng không, trừ t cộng hai t bằng t. Vậy x cộng z bằng bảy cộng t, suy ra t bằng x cộng z trừ bảy. Ta đã biểu diễn được tham số thứ nhất theo x và z." },
          { html: R`<div class="step"><b class="n">4</b><span>Từ (1): $s=x-3+t$</span></div>$$s=x-3+(x+z-7)$$$$s=2x+z-10$$`,
            say: "Bước bốn, tìm s từ phương trình một. Chuyển vế được s bằng x trừ ba cộng t. Thay t bằng x cộng z trừ bảy vào: x trừ ba cộng x cộng z trừ bảy. Gộp lại, hai x, cộng z, trừ mười. Vậy s bằng hai x cộng z trừ mười." },
          { html: R`<div class="step"><b class="n">5</b><span>Thế $s,t$ vào (2):</span></div>$$y=-1+3(2x+z-10)+2(x+z-7)$$$$y=8x+5z-45$$`,
            say: "Bước năm, thế cả s và t vào phương trình hai, phương trình chưa dùng đến. y bằng trừ một, cộng ba nhân hai x cộng z trừ mười, cộng hai nhân x cộng z trừ bảy. Hệ số của x: sáu cộng hai bằng tám. Hệ số của z: ba cộng hai bằng năm. Số tự do: trừ một trừ ba mươi trừ mười bốn bằng trừ bốn mươi lăm." },
          { html: R`$$8x-y+5z-45=0$$<div class="box ex"><span class="lbl">Thử $M_0$</span>$x=3,\ z=4$: $t=0$, $s=0$ ✔</div><div class="callout">Vector pháp $(8,-1,5)$ tự hiện ra, không cần tích hữu hướng.</div>`,
            say: "Chuyển y sang vế phải, ta được tám x trừ y cộng năm z trừ bốn mươi lăm bằng không, đúng đáp số. Thử nhanh bằng M không: x bằng ba, z bằng bốn cho t bằng không và s bằng không, khớp vì M không ứng với hai tham số bằng không. Em thấy vector pháp tám, trừ một, năm tự hiện ra." }
        ]},
        { title: "Cùng cách đó bằng khử Gauss", kind: "practice", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §3.5–3.6</span>Coi $s,t$ là ẩn, $x,y,z$ là hằng số. Ma trận mở rộng:</div>$$\left(\begin{array}{rr|r}1&-1&x-3\\3&2&y+1\\-1&2&z-4\end{array}\right)$$`,
            say: "Muốn làm thật bài bản theo chương hai, em coi s và t là ẩn, còn x, y, z coi như hằng số. Ba phương trình hai ẩn cho ma trận mở rộng ba dòng: dòng một là một, trừ một, x trừ ba; dòng hai là ba, hai, y cộng một; dòng ba là trừ một, hai, z trừ bốn." },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2-3D_1$ và $D_3+D_1$:</span></div>$$\left(\begin{array}{rr|r}1&-1&x-3\\0&5&y-3x+10\\0&1&x+z-7\end{array}\right)$$`,
            say: "Khử cột một. Dòng hai trừ ba lần dòng một: hai cộng ba bằng năm, còn vế phải y cộng một trừ ba x cộng chín, bằng y trừ ba x cộng mười. Dòng ba cộng dòng một: hai trừ một bằng một, còn vế phải z trừ bốn cộng x trừ ba, bằng x cộng z trừ bảy." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-5D_3$: dòng $(0\ 0\mid\ y-8x-5z+45)$</span></div><div class="callout">Hệ có nghiệm $\iff$ vế phải của dòng $(0\ 0)$ bằng $0$ (Ch. II §3.6):</div>$$y-8x-5z+45=0$$`,
            say: "Lấy dòng hai trừ năm lần dòng ba. Hai hệ số của s và t đều thành không. Vế phải là y trừ ba x cộng mười, trừ năm x, trừ năm z, cộng ba mươi lăm, bằng y trừ tám x trừ năm z cộng bốn mươi lăm. Hệ có nghiệm khi và chỉ khi số này bằng không. Đổi dấu là được đúng phương trình mặt phẳng." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Giải hệ tìm vector pháp", title: "Hai điều kiện vuông góc (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Đặt $\vec n=(A,B,C)$, viết $\vec n\perp\vec u$, $\vec n\perp\vec v$, giải theo $B$.</div>`,
            say: "Cách bốn: giải hệ tìm vector pháp. Em hãy dừng video và thử làm theo cách này trước. Đặt n bằng A, B, C, viết hai điều kiện vuông góc thành hai phương trình, rồi giải theo ẩn B.", wait: 60 },
          { html: R`$$\begin{cases}A+3B-C=0\\-A+2B+2C=0\end{cases}$$$$5B+C=0$$<div class="callout">Cộng hai phương trình khử $A$: $C=-5B$, rồi $A=C-3B=-8B$.</div>`,
            say: "Vuông góc với u: A cộng ba B trừ C bằng không. Vuông góc với v: trừ A cộng hai B cộng hai C bằng không. Cộng hai phương trình thì A triệt tiêu, được năm B cộng C bằng không, vậy C bằng trừ năm B. Thế vào phương trình đầu: A bằng C trừ ba B, bằng trừ tám B." },
          { html: R`$$B=-1\Rightarrow\vec n=(8,-1,5)$$$$8x-y+5z-45=0$$<div class="callout">Cách này phải tìm $\vec n$ rồi mới viết phương trình: thêm một chặng.</div>`,
            say: "Chọn B bằng trừ một, được vector pháp tám, trừ một, năm, rồi viết phương trình qua M không như cách một, ra tám x trừ y cộng năm z trừ bốn mươi lăm bằng không. Cách bốn đúng nhưng thực chất là tính tích hữu hướng bằng tay dài hơn, chỉ nên dùng khi em quên công thức che cột." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Tích hữu hướng</td><td>I</td><td>2 phút</td><td>mặc định</td></tr><tr><td>2. Định thức</td><td>I, V</td><td>2 phút</td><td>ra thẳng phương trình</td></tr><tr><td>3. Khử $s,t$</td><td>I, II</td><td>3 phút</td><td>đề cho dạng tham số</td></tr><tr><td>4. Giải hệ</td><td>I, II</td><td>3 phút</td><td>quên che cột</td></tr></table>`,
            say: "Chọn cách nào? Tích hữu hướng khoảng hai phút, là lựa chọn mặc định. Định thức cũng hai phút, cho ra thẳng phương trình. Khử hai tham số khoảng ba phút, rất hợp khi đề cho sẵn mặt phẳng ở dạng tham số và hỏi dạng tổng quát. Giải hệ khoảng ba phút, phòng khi em quên mẹo che cột." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Bảng tra: <b>3 điểm</b> ⇒ $\overrightarrow{AB}\times\overrightarrow{AC}$; <b>⊥ đường</b> ⇒ chỉ phương đường; <b>∥ mặt</b> ⇒ giữ $\vec n$, đổi $D$; <b>chứa $D$, ∥ $D'$</b> ⇒ $\vec v\times\vec v'$; <b>chắn 3 trục</b> ⇒ đoạn chắn.</div>`,
            say: "Kết luận: với ví dụ này chọn cách một. Quy tắc chung cho cả dạng là bảng tra. Ba điểm thì tích hữu hướng của AB và AC. Vuông góc đường thì lấy chỉ phương của đường. Song song mặt thì giữ vector pháp, đổi số hạng tự do. Chứa đường này, song song đường kia thì tích hữu hướng hai chỉ phương, bài bổ sung bảy là ví dụ. Chắn ba trục thì đoạn chắn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 10 giây</span>$\langle\vec n,\vec u\rangle=8-3-5=0$<br>$\langle\vec n,\vec v\rangle=-8-2+10=0$<br>Thay $M_0$: $24+1+20-45=0$ ✔</div><div class="callout">$\vec n$ có ước chung thì rút gọn ngay: vector tỉ lệ vẫn đúng.</div>`,
            say: "Mẹo thử lại mười giây. Lấy vector pháp nhân vô hướng với hai chỉ phương, đều phải ra không. Rồi thay điểm M không vào phương trình cuối: hai mươi bốn cộng một cộng hai mươi trừ bốn mươi lăm bằng không. Nếu vector pháp có ước chung, ví dụ hai, bốn, sáu, em rút gọn thành một, hai, ba cho gọn số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $M_0(3,-1,4)$: viết $y+1$, không phải $y-1$.<br>• Quên đổi dấu thành phần giữa.<br>• $\vec u\times\vec v=\vec O$: hai vector cùng phương ⇒ <b>chưa xác định</b> được mặt phẳng.</div>`,
            say: "Ba bẫy. Một: điểm có y bằng trừ một thì trong phương trình phải viết y cộng một. Hai: quên đổi dấu thành phần giữa khi che cột. Ba: nếu tích hữu hướng ra vector không thì hai chỉ phương cùng phương, dữ kiện đó chưa xác định được mặt phẳng, em phải xem lại đề hoặc tìm thêm một phương khác." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Mặt phẳng $=$ 1 điểm $+$ $\vec n$.<br>② Đọc dữ kiện ⇒ tra bảng lấy $\vec n$.<br>③ Đề cho dạng tham số: khử $s,t$ (cộng đại số hoặc Gauss).<br>④ Thử: $\vec n\perp$ chỉ phương, thay điểm.</div>`,
            say: "Tổng kết. Một: mặt phẳng là một điểm cộng một vector pháp. Hai: đọc dữ kiện rồi tra bảng để biết lấy vector pháp ở đâu. Ba: gặp dạng tham số thì khử s và t, bằng cộng đại số hoặc khử Gauss. Bốn: luôn thử bằng tích vô hướng và thay điểm, chỉ mất vài giây mà tránh mất điểm." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$8x-y+5z-45=0$$`,
            say: "Đáp số của ví dụ: tám x trừ y cộng năm z trừ bốn mươi lăm bằng không. Bốn cách cùng ra một kết quả. Em muốn luyện thêm thì làm bài một, bài chín và bài bổ sung bảy. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
