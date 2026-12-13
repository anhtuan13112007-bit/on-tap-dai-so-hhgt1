/* Video giải bài — Chương 4, e7: Bài 7 — Giáo trình (a và b) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e7"] = {
    id: "g-e7", title: "Bài 7 — Xác định ánh xạ tuyến tính từ giá trị trên cơ sở (ý a và ý b)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 7 — Giáo trình</span>Một ánh xạ tuyến tính được hoàn toàn xác định bởi các giá trị trên cơ sở.<br>a) $f:\mathbb R^3\to\mathbb R$ tuyến tính, $f(1,0,1)=1$, $f(0,1,-2)=-1$, $f(-1,-1,0)=3$. Tính $f(a,b,c)$.<br>b) Xác định ánh xạ tuyến tính $T:\mathbb R^2\to\mathbb R^2$ thỏa $T(1,1)=(-1,1)$, $T(2,3)=(1,2)$.</div>`,
            say: "Chào em. Bài bảy trong giáo trình có hai ý. Ý a: f đi từ R ba vào R, tuyến tính, biết f của một, không, một bằng một; f của không, một, trừ hai bằng trừ một; f của trừ một, trừ một, không bằng ba; tính f của a, b, c. Ý b: xác định ánh xạ tuyến tính T từ R hai vào R hai, biết T của một, một bằng trừ một, một, và T của hai, ba bằng một, hai." },
          { html: R`<div class="two"><div class="box def"><span class="lbl">Ý a</span>nguồn $\mathbb R^3$ · đích $\mathbb R$<br>3 vectơ, 3 số</div><div class="box def"><span class="lbl">Ý b</span>nguồn $\mathbb R^2$ · đích $\mathbb R^2$<br>2 vectơ, 2 vectơ ảnh</div></div><div class="callout">Hai ý <b>khác kích thước</b> ⇒ cách tối ưu sẽ <b>khác nhau</b>.</div>`,
            say: "Gạch chân dữ kiện. Ý a có ba vectơ trong không gian ba chiều, ảnh là các số thực. Ý b có hai vectơ trong không gian hai chiều, ảnh là các vectơ của R hai. Hai ý khác nhau về kích thước ma trận, và điều đó làm cách giải nhanh nhất ở hai ý khác nhau. Đây chính là điểm chính của video hôm nay." },
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Em hãy <b>dừng video</b>, thử làm cả hai ý theo cách của em, rồi mình so sánh <b>4 cách</b>.</div>`,
            say: "Em hãy dừng video và tự làm thử cả hai ý theo cách em thấy tự nhiên nhất, kể cả khi chưa chắc đúng. Sau đó, thầy sẽ giải bằng bốn cách khác nhau và chỉ ra cách nào nhanh nhất cho từng ý, để em biết chọn cách khi đi thi.", wait: 75 }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Nhận diện — Dạng 4</span>Đề cho $f(v_1),\dots,f(v_n)$ với $v_1,\dots,v_n$ là <b>cơ sở</b>, hỏi công thức $f(x)$. Theo mục 2.1 (Ch. IV) $f$ tồn tại và <b>duy nhất</b>.</div>`,
            say: "Nhận diện: đề cho ảnh của các vectơ v một đến v n qua f, mà các vectơ này là một cơ sở, rồi hỏi công thức của f. Đây là dạng bốn của chương bốn. Theo mục hai chấm một, ánh xạ như vậy tồn tại và duy nhất, nên bài toán luôn có đáp án và đáp án là một." },
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Ý tưởng</b></td><td><b>Chương</b></td></tr><tr><td>1</td><td>đặt ẩn $f(e_j)$</td><td>IV §2.1</td></tr><tr><td>2</td><td>phân tích theo cơ sở</td><td>III</td></tr><tr><td>3</td><td>$A=F\,V^{-1}$</td><td>II, V</td></tr><tr><td>4</td><td>Gauss–Jordan theo dòng</td><td>II</td></tr></table>`,
            say: "Có bốn cách. Cách một: đặt ẩn là ảnh của các vectơ chính tắc, chương bốn. Cách hai: phân tích x theo cơ sở đã cho, dùng tọa độ của chương ba. Cách ba: ma trận A bằng F nhân V nghịch đảo, mà nghịch đảo hai nhân hai có thể tính bằng công thức phụ hợp của chương năm hoặc bằng Gauss Jordan của chương hai. Cách bốn: Gauss Jordan trực tiếp theo dòng." },
          { html: R`<div class="callout">Thầy sẽ giải: <b>ý a</b> bằng Cách 1 và Cách 4; <b>ý b</b> bằng Cách 2, Cách 3 và Cách 4. Cuối video có bảng chọn cách.</div>`,
            say: "Kế hoạch: ý a ta làm bằng cách một và cách bốn, để thấy hai ưu thế khác nhau. Ý b ta làm bằng cách hai, cách ba, trong đó so sánh công thức phụ hợp với Gauss Jordan, rồi thêm cách bốn để đối chiếu thời gian. Cuối video là bảng chọn cách và các mẹo thử lại." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại lý thuyết cho từng cách", scenes: [
        { title: "Mệnh đề 2.1, cơ sở, nghịch đảo", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, mục 2.1</span>Cho cơ sở $(e_1,\dots,e_n)$ và $f_1,\dots,f_n$ <b>tùy ý</b> ⇒ có <b>duy nhất</b> $f$ tuyến tính với $f(e_i)=f_i$, và $f\big(\sum x_ie_i\big)=\sum x_if_i$.</div>`,
            say: "Lý thuyết một, mục hai chấm một chương bốn: cho một cơ sở và các vectơ ảnh tùy ý, tồn tại duy nhất một ánh xạ tuyến tính gửi mỗi vectơ cơ sở đến ảnh đã cho, và f của tổng x i nhân e i bằng tổng x i nhân f i. Đây là nền tảng của cả bốn cách." },
          { html: R`<div class="box def"><span class="lbl">Ch. III · Ch. V</span>$n$ vectơ của $K^n$ là cơ sở $\iff\det\neq0$.<br>Ý a: $\det=-1$ ✔ · Ý b: $\begin{vmatrix}1&2\\1&3\end{vmatrix}=3-2=1$ ✔</div>`,
            say: "Lý thuyết hai, từ chương ba và chương năm: n vectơ trong K mũ n là cơ sở khi và chỉ khi định thức khác không. Ở ý a, định thức của ba vectơ bằng trừ một, khác không. Ở ý b, định thức hai nhân hai gồm một, hai, một, ba bằng một nhân ba trừ hai nhân một, bằng một, cũng khác không. Cả hai đều là cơ sở." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II · Ch. V · Ch. IV §2.2</span>$A\,V=F\ \Rightarrow\ A=F\,V^{-1}$.<br>$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (phụ hợp, $2\times2$).</div>`,
            say: "Lý thuyết ba: cột j của ma trận chuẩn A là f của e j, nên nếu V có cột là các vectơ cơ sở và F có cột là các ảnh thì A nhân V bằng F, suy ra A bằng F nhân V nghịch đảo. Với ma trận hai nhân hai, nghịch đảo tính bằng công thức phụ hợp của chương năm: đổi chỗ hai số trên đường chéo chính, đổi dấu hai số còn lại, rồi chia cho định thức." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1 · Đặt ẩn", title: "Ý a: đặt ẩn các giá trị trên cơ sở chính tắc", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý a, Cách 1: đặt $p=f(e_1)$, $q=f(e_2)$, $r=f(e_3)$ và lập hệ. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý a, cách một: đặt p, q, r lần lượt là f của e một, f của e hai, f của e ba, rồi lập hệ ba phương trình từ ba dữ kiện. Em dừng video và thử trước, chỉ mất khoảng hai phút.", wait: 75 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f$ tuyến tính từ $\mathbb R^3$ vào $\mathbb R$ ⇒ $f(a,b,c)=pa+qb+rc$.</span></div><div class="step"><b class="n">B2</b><span>Thay ba vectơ: $p+r=1$ · $q-2r=-1$ · $-p-q=3$.</span></div>`,
            say: "Vì f tuyến tính, f của a, b, c bằng p nhân a cộng q nhân b cộng r nhân c. Thay vectơ thứ nhất, một, không, một, ta có p cộng r bằng một. Thay vectơ thứ hai, không, một, trừ hai, ta có q trừ hai r bằng trừ một. Thay vectơ thứ ba, trừ một, trừ một, không, ta có trừ p trừ q bằng ba." },
          { html: R`<div class="step"><b class="n">B3</b><span>$p=1-r$, $q=2r-1$.</span></div><div class="step"><b class="n">B4</b><span>$-(1-r)-(2r-1)=-r=3$ ⇒ $r=-3$.</span></div><div class="step"><b class="n">B5</b><span>$p=1+3=4$, $q=-6-1=-7$.</span></div>`,
            say: "Từ phương trình một, p bằng một trừ r. Từ phương trình hai, q bằng hai r trừ một. Thế vào phương trình ba: trừ một cộng r, trừ hai r cộng một, bằng trừ r, và bằng ba. Suy ra r bằng trừ ba. Khi đó p bằng một cộng ba bằng bốn, và q bằng trừ sáu trừ một bằng trừ bảy." },
          { html: R`<div class="ans-line">$f(a,b,c)=4a-7b-3c$</div><div class="box ex"><span class="lbl">Thử lại</span>$4-3=1$ ✔ · $-7+6=-1$ ✔ · $-4+7=3$ ✔</div>`,
            say: "Vậy f của a, b, c bằng bốn a trừ bảy b trừ ba c. Thử lại: bốn trừ ba bằng một, trừ bảy cộng sáu bằng trừ một, trừ bốn cộng bảy bằng ba. Cả ba đúng. Cách một mất khoảng hai phút, rất gọn vì đích chỉ có một chiều." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 4 ================= */
      { sec: "Ý a) — Cách 4 · Gauss–Jordan", title: "Ý a: Gauss–Jordan theo dòng", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý a, Cách 4: xếp $(v_i\mid f(v_i))$ theo dòng rồi khử về $(e_j\mid f(e_j))$. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý a, cách bốn: xếp mỗi vectơ cùng ảnh của nó thành một dòng, rồi khử để vế trái thành các vectơ chính tắc. Em dừng video và thử. Gợi ý: vế phải luôn là f của vế trái, nhờ tính tuyến tính.", wait: 60 },
          { html: R`$$\left(\begin{array}{ccc|c}1&0&1&1\\0&1&-2&-1\\-1&-1&0&3\end{array}\right)$$<div class="callout">Mỗi dòng $v_i\mid f(v_i)$; vế phải luôn là $f$ của vế trái.</div>`,
            say: "Ma trận ban đầu: dòng một là một, không, một, vạch, một. Dòng hai là không, một, trừ hai, vạch, trừ một. Dòng ba là trừ một, trừ một, không, vạch, ba. Mỗi phép biến đổi dòng là một tổ hợp tuyến tính, nên vế phải luôn là f của vế trái." },
          { html: R`<div class="step"><b class="n">B1</b><span>$R_3\leftarrow R_3+R_1+R_2$: vế trái $(0,0,-1)$, vế phải $3+1+(-1)=3$.</span></div><div class="step"><b class="n">B2</b><span>$R_3\leftarrow-R_3$: $(0,0,1\mid-3)$ ⇒ $f(e_3)=-3$.</span></div>`,
            say: "Cộng dòng một và dòng hai vào dòng ba để khử hai số đầu. Vế trái: trừ một cộng một cộng không bằng không; trừ một cộng không cộng một bằng không; không cộng một cộng trừ hai bằng trừ một. Vế phải: ba cộng một cộng trừ một bằng ba. Đổi dấu dòng ba được e ba ở vế trái và trừ ba ở vế phải, nên f của e ba bằng trừ ba." },
          { html: R`<div class="step"><b class="n">B3</b><span>$R_1\leftarrow R_1-R_3$: $(1,0,0\mid1+3)=(1,0,0\mid4)$.</span></div><div class="step"><b class="n">B4</b><span>$R_2\leftarrow R_2+2R_3$: $(0,1,0\mid-1-6)=(0,1,0\mid-7)$.</span></div>`,
            say: "Dòng một trừ dòng ba: vế trái thành một, không, không; vế phải là một trừ trừ ba, bằng bốn. Vậy f của e một bằng bốn. Dòng hai cộng hai lần dòng ba: vế trái thành không, một, không; vế phải là trừ một cộng hai nhân trừ ba, bằng trừ bảy. Vậy f của e hai bằng trừ bảy." },
          { html: R`$$\left(\begin{array}{ccc|c}1&0&0&4\\0&1&0&-7\\0&0&1&-3\end{array}\right)$$<div class="ans-line">$f(a,b,c)=4a-7b-3c$</div>`,
            say: "Đọc kết quả: f của e một bằng bốn, f của e hai bằng trừ bảy, f của e ba bằng trừ ba, nên f của a, b, c bằng bốn a trừ bảy b trừ ba c, giống cách một. Cách bốn mất khoảng ba phút, hơi lâu hơn cách một ở ý a, nhưng sẽ vượt trội khi đích có nhiều chiều." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2 · Phân tích theo cơ sở", title: "Ý b: viết (x,y) theo cơ sở (1,1), (2,3)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý b, Cách 2: viết $(x,y)=\alpha(1,1)+\beta(2,3)$ rồi áp $T$. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý b, cách hai: viết x, y bằng anpha nhân vectơ một, một, cộng bêta nhân vectơ hai, ba, rồi áp T. Em dừng video và thử trước. Đây là cách dùng tọa độ của chương ba, trực quan vì chỉ có hai ẩn.", wait: 75 },
          { html: R`<div class="step"><b class="n">B1</b><span>$(x,y)=\alpha(1,1)+\beta(2,3)$ ⇒ $\alpha+2\beta=x$ và $\alpha+3\beta=y$.</span></div><div class="step"><b class="n">B2</b><span>Lấy dòng 2 trừ dòng 1: $\beta=y-x$.</span></div><div class="step"><b class="n">B3</b><span>$\alpha=x-2\beta=x-2(y-x)=3x-2y$.</span></div>`,
            say: "So sánh hai tọa độ: anpha cộng hai bêta bằng x, và anpha cộng ba bêta bằng y. Lấy phương trình hai trừ phương trình một, được bêta bằng y trừ x. Thế vào phương trình một: anpha bằng x trừ hai nhân y trừ x, bằng x trừ hai y cộng hai x, bằng ba x trừ hai y." },
          { html: R`<div class="step"><b class="n">B4</b><span>$T(x,y)=\alpha T(1,1)+\beta T(2,3)$ (tuyến tính).</span></div><div class="step"><b class="n">B5</b><span>$=(3x-2y)(-1,1)+(y-x)(1,2)$.</span></div>`,
            say: "Vì T tuyến tính, T của x, y bằng anpha nhân T của một, một, cộng bêta nhân T của hai, ba. Thay các giá trị: ba x trừ hai y, nhân vectơ trừ một, một; cộng y trừ x nhân vectơ một, hai. Bây giờ chỉ còn phải gom từng tọa độ." },
          { html: R`<div class="step"><b class="n">B6</b><span>Tọa độ 1: $-(3x-2y)+(y-x)=-3x+2y+y-x=-4x+3y$.</span></div><div class="step"><b class="n">B7</b><span>Tọa độ 2: $(3x-2y)+2(y-x)=3x-2y+2y-2x=x$.</span></div><div class="ans-line">$T(x,y)=(-4x+3y,\ x)$</div>`,
            say: "Tọa độ thứ nhất: trừ ba x cộng hai y, cộng y trừ x, bằng trừ bốn x cộng ba y. Tọa độ thứ hai: ba x trừ hai y, cộng hai y trừ hai x, bằng x. Vậy T của x, y bằng trừ bốn x cộng ba y, phẩy, x. Thử lại: T của hai, ba bằng trừ tám cộng chín, phẩy, hai, tức một, hai, đúng. Cách hai mất khoảng ba phút." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3 · A = F·V⁻¹", title: "Ý b: nghịch đảo 2×2 bằng phụ hợp (Ch. V) so với Gauss–Jordan (Ch. II)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý b, Cách 3: lập $V$ (cột $(1,1)$, $(2,3)$), $F$ (cột là ảnh), tính $V^{-1}$ rồi $A=FV^{-1}$. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý b, cách ba. Lập ma trận V có các cột là hai vectơ cơ sở, ma trận F có các cột là hai ảnh; tính V nghịch đảo rồi A bằng F nhân V nghịch đảo. Em dừng video và thử trước, và thử cả hai cách tính nghịch đảo để so sánh thời gian.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$V=\begin{pmatrix}1&2\\1&3\end{pmatrix}$ (cột $(1,1)$, $(2,3)$).</span></div><div class="step"><b class="n">B2</b><span>$F=\begin{pmatrix}-1&1\\1&2\end{pmatrix}$ (cột $T(1,1)=(-1,1)$, $T(2,3)=(1,2)$).</span></div>`,
            say: "Ma trận V có cột một là một, một và cột hai là hai, ba, nên dòng một của V là một, hai, dòng hai là một, ba. Ma trận F có cột một là T của một, một, tức trừ một, một, và cột hai là T của hai, ba, tức một, hai. Nên dòng một của F là trừ một, một, dòng hai là một, hai." },
          { html: R`<div class="step"><b class="n">B3</b><span>Phụ hợp (Ch. V): $\det V=1\cdot3-2\cdot1=1$.</span></div><div class="step"><b class="n">B4</b><span>$V^{-1}=\dfrac11\begin{pmatrix}3&-2\\-1&1\end{pmatrix}=\begin{pmatrix}3&-2\\-1&1\end{pmatrix}$.</span></div>`,
            say: "Cách một để tìm nghịch đảo, dùng phụ hợp của chương năm. Định thức của V bằng một nhân ba trừ hai nhân một, bằng một. Đổi chỗ hai số trên đường chéo chính: một và ba thành ba và một, tức ba đứng trên bên trái, một đứng dưới bên phải. Đổi dấu hai số còn lại: hai thành trừ hai, một thành trừ một. Chia cho một, giữ nguyên. Chỉ mất mười lăm giây." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — so sánh</span>Gauss–Jordan $(V\mid I)$: dòng 1 $(1,2\mid1,0)$, dòng 2 $(1,3\mid0,1)$.</div><div class="step"><b class="n">•</b><span>$R_2\leftarrow R_2-R_1$: $(0,1\mid-1,1)$.</span></div><div class="step"><b class="n">•</b><span>$R_1\leftarrow R_1-2R_2$: $(1,0\mid3,-2)$ ⇒ cùng kết quả.</span></div>`,
            say: "Để so sánh, thầy tính lại bằng Gauss Jordan của chương hai. Viết V cạnh ma trận đơn vị. Dòng hai trừ dòng một được không, một, vạch, trừ một, một. Dòng một trừ hai lần dòng hai được một, không, vạch, ba, trừ hai. Cùng kết quả, nhưng phải viết ba ma trận và làm hai phép biến đổi, tốn gấp ba lần công sức." },
          { html: R`<div class="box ex"><span class="lbl">Thử $VV^{-1}=I$</span>$\begin{pmatrix}1&2\\1&3\end{pmatrix}\begin{pmatrix}3&-2\\-1&1\end{pmatrix}=\begin{pmatrix}3-2&-2+2\\3-3&-2+3\end{pmatrix}=I$ ✔</div>`,
            say: "Thử lại cho chắc rằng V nhân V nghịch đảo bằng đơn vị: một nhân ba cộng hai nhân trừ một bằng một; một nhân trừ hai cộng hai nhân một bằng không; một nhân ba cộng ba nhân trừ một bằng không; một nhân trừ hai cộng ba nhân một bằng một. Đúng là ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">B5</b><span>Dòng 1 của $A$: $(-1,1)\cdot V^{-1}=(-1\cdot3+1\cdot(-1),\ -1\cdot(-2)+1\cdot1)=(-4,3)$.</span></div><div class="step"><b class="n">B6</b><span>Dòng 2 của $A$: $(1,2)\cdot V^{-1}=(3-2,\ -2+2)=(1,0)$.</span></div>`,
            say: "Bây giờ nhân F với V nghịch đảo. Dòng một của A: lấy dòng một của F là trừ một, một, nhân với V nghịch đảo. Phần tử thứ nhất: trừ một nhân ba, cộng một nhân trừ một, bằng trừ bốn. Phần tử thứ hai: trừ một nhân trừ hai, cộng một nhân một, bằng ba. Dòng hai của A: một, hai nhân V nghịch đảo: ba trừ hai bằng một, và trừ hai cộng hai bằng không." },
          { html: R`<div class="ans-line">$A=\begin{pmatrix}-4&3\\1&0\end{pmatrix}$ ⇒ $T(x,y)=(-4x+3y,\ x)$</div><div class="box ex"><span class="lbl">Thử lại</span>$A(1,1)^T=(-1,1)$ ✔ · $A(2,3)^T=(-8+9,\ 2)=(1,2)$ ✔</div>`,
            say: "Vậy A bằng ma trận trừ bốn, ba, một, không, nên T của x, y bằng trừ bốn x cộng ba y, phẩy, x. Thử lại: A nhân vectơ một, một bằng trừ một, một, đúng. A nhân vectơ hai, ba bằng trừ tám cộng chín, phẩy, hai, tức một, hai, đúng. Cách ba với công thức phụ hợp mất khoảng một phút rưỡi, nhanh nhất ở ý b." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 4 ================= */
      { sec: "Ý b) — Cách 4 · Gauss–Jordan", title: "Ý b: Gauss–Jordan theo dòng (đối chiếu)", scenes: [
        { title: "Đối chiếu bằng Gauss–Jordan", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý b, Cách 4: xếp $(1,1\mid-1,1)$ và $(2,3\mid1,2)$ thành hai dòng rồi khử. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý b, cách bốn, để đối chiếu thời gian. Xếp hai dòng: một, một, vạch, trừ một, một; và hai, ba, vạch, một, hai. Rồi khử để vế trái thành ma trận đơn vị. Em dừng video và thử.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$R_2\leftarrow R_2-2R_1$: $(2-2,\ 3-2\mid1+2,\ 2-2)=(0,1\mid3,0)$.</span></div><div class="step"><b class="n">B2</b><span>$R_1\leftarrow R_1-R_2$: $(1,0\mid-1-3,\ 1-0)=(1,0\mid-4,1)$.</span></div>`,
            say: "Dòng hai trừ hai lần dòng một: vế trái hai trừ hai bằng không, ba trừ hai bằng một; vế phải một trừ hai nhân trừ một, bằng ba, và hai trừ hai nhân một bằng không. Dòng một trừ dòng hai: vế trái thành một, không; vế phải là trừ một trừ ba bằng trừ bốn, và một trừ không bằng một." },
          { html: R`<div class="step"><b class="n">•</b><span>$T(e_1)=(-4,1)$, $T(e_2)=(3,0)$.</span></div><div class="ans-line">$T(x,y)=x(-4,1)+y(3,0)=(-4x+3y,\ x)$</div>`,
            say: "Đọc kết quả: T của e một bằng trừ bốn, một, và T của e hai bằng ba, không. Vậy T của x, y bằng x nhân trừ bốn, một, cộng y nhân ba, không, tức trừ bốn x cộng ba y, phẩy, x. Cách bốn mất khoảng hai phút, chậm hơn cách ba bằng phụ hợp một chút, nhưng lại không cần nhớ công thức nào." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1 đặt ẩn</td><td>IV</td><td>≈ 2′</td><td>đích $\mathbb R$ (ý a)</td></tr><tr><td>2 phân tích</td><td>III</td><td>≈ 3′</td><td>cơ sở nhỏ, ra dạng chữ</td></tr><tr><td>3 $FV^{-1}$</td><td>II, V</td><td>≈ 1,5′</td><td>$2\times2$ (ý b)</td></tr><tr><td>4 Gauss–Jordan</td><td>II</td><td>≈ 3′</td><td>$3\times3$, đích $\mathbb R^m$</td></tr></table>`,
            say: "Bảng so sánh. Cách một, đặt ẩn, chương bốn, khoảng hai phút, hợp với ý a vì đích là R. Cách hai, phân tích theo cơ sở, chương ba, khoảng ba phút, ổn khi cơ sở nhỏ. Cách ba, F nhân V nghịch đảo, chương hai và chương năm, chỉ khoảng một phút rưỡi, hợp với ma trận hai nhân hai như ý b. Cách bốn, Gauss Jordan, chương hai, khoảng ba phút, hợp với ma trận ba nhân ba mà đích có nhiều chiều." },
          { html: R`<div class="box sum"><span class="lbl">Nhanh nhất cho Bài 7</span>a) <b>Cách 1</b> (đích $\mathbb R$, 3 phương trình dễ thế).<br>b) <b>Cách 3</b> với nghịch đảo $2\times2$ bằng <b>phụ hợp</b>, rồi một phép nhân.</div>`,
            say: "Cách nhanh nhất cho Bài bảy: ý a dùng cách một vì đích chỉ có một chiều, ba phương trình dễ thế. Ý b dùng cách ba, với nghịch đảo hai nhân hai bằng công thức phụ hợp rồi một phép nhân ma trận. Hai ý hai cách khác nhau, nên đừng bám một cách duy nhất cho mọi bài." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung</span>Ma trận $2\times2$ ⇒ <b>phụ hợp</b> (Ch. V). Từ $3\times3$ ⇒ <b>Gauss–Jordan</b> (Ch. II): phụ hợp $3\times3$ cần 9 định thức con, dễ sai dấu. Đích $\mathbb R$ ⇒ đặt ẩn.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Ma trận hai nhân hai thì dùng công thức phụ hợp, vì chỉ cần định thức và đổi vị trí bốn số. Từ ba nhân ba trở lên thì dùng Gauss Jordan, vì phụ hợp ba nhân ba phải tính chín định thức con, rất dễ sai dấu. Còn khi đích chỉ là R thì cứ đặt ẩn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mẹo 1 — kiểm cơ sở</span>Tính $\det\neq0$ trước (ý a: $-1$; ý b: $1$). Nếu $\det=0$ thì $f$ có thể không tồn tại hoặc không duy nhất.</div><div class="box ex"><span class="lbl">Mẹo 2 — thử lại</span>Thay vào các vectơ đề cho: $T(2,3)=(-8+9,\ 2)=(1,2)$ ✔.</div>`,
            say: "Mẹo một: kiểm tra định thức khác không trước khi giải. Ở ý a định thức bằng trừ một, ở ý b bằng một. Nếu bằng không thì đề có thể mâu thuẫn hoặc thiếu dữ kiện. Mẹo hai: luôn thử lại bằng cách thay vào các vectơ đề cho. Ví dụ T của hai, ba bằng trừ tám cộng chín, phẩy, hai, tức một, hai, khớp với đề. Mất mười giây, tránh mất cả điểm." },
          { html: R`<div class="box def"><span class="lbl">Mẹo 3 — công thức nghịch đảo 2×2</span>$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$: <b>đổi chỗ</b> $a\leftrightarrow d$, <b>đổi dấu</b> $b,c$.</div>`,
            say: "Mẹo ba: thuộc lòng công thức nghịch đảo hai nhân hai. Đường chéo chính đổi chỗ cho nhau, hai số còn lại đổi dấu, rồi chia cho định thức a d trừ b c. Học một lần, dùng suốt học phần, vì nó xuất hiện cả ở bài đổi cơ sở lẫn bài cơ sở đối ngẫu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span><ul><li>Xếp vectơ thành <b>dòng</b> ở Cách 4 thì được $f(e_j)$ theo dòng, tức $\,{}^tA$.</li><li>Nhầm vị trí $b,c$ khi đổi dấu trong công thức $2\times2$.</li><li>$F$ phải có <b>cột</b> là ảnh, cùng thứ tự với cột của $V$.</li></ul></div>`,
            say: "Ba bẫy hay gặp. Một: ở cách bốn, nếu xếp vectơ thành dòng thì kết quả đọc ra theo dòng, tức ma trận chuyển vị. Hai: ở công thức hai nhân hai, nhầm vị trí của b và c, hoặc quên đổi dấu. Ba: ở cách ba, ma trận F phải có các cột là ảnh theo đúng thứ tự các cột của V, đổi thứ tự là ra sai ma trận." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt Bài 7", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>Biết $f$ trên một <b>cơ sở</b> ⇒ $f$ <b>duy nhất</b> (Ch. IV §2.1).</li><li>a) $f(a,b,c)=4a-7b-3c$ — Cách 1.</li><li>b) $T(x,y)=(-4x+3y,\ x)$, $A=\begin{pmatrix}-4&3\\1&0\end{pmatrix}$ — Cách 3.</li><li>$2\times2$: phụ hợp · $\ge3\times3$: Gauss–Jordan.</li></ul></div>`,
            say: "Tóm tắt Bài bảy. Biết f trên một cơ sở thì f duy nhất. Ý a: f của a, b, c bằng bốn a trừ bảy b trừ ba c, nên dùng cách một. Ý b: T của x, y bằng trừ bốn x cộng ba y, phẩy, x, với ma trận trừ bốn, ba, một, không, nên dùng cách ba. Nhớ quy tắc: hai nhân hai thì phụ hợp, từ ba nhân ba thì Gauss Jordan." },
          { html: R`<div class="callout">Luyện thêm: xem lại <b>Dạng 4</b>, rồi làm <b>Bài 12</b>. Luôn <b>thay lại vào đề</b> để thử trước khi nộp.</div>`,
            say: "Em hãy xem lại dạng bốn, rồi làm tiếp Bài mười hai, cũng là bài xác định ánh xạ từ ảnh của các vectơ chính tắc. Nhớ giải xong luôn thay lại vào đề để thử trước khi nộp bài. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
