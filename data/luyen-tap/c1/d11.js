/* Video giải bài — Chương 1, d11: Dạng 11 — khoảng cách điểm–mặt phẳng, hình chiếu, mặt phân giác (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d11"] = {
    id: "g-d11", title: "Dạng 11 — Khoảng cách từ điểm đến mặt phẳng, hình chiếu, điểm đối xứng, mặt phân giác", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 11 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tính khoảng cách từ $A(3,-1,2)$ đến mặt phẳng<br>$P: 2x+6y-z=7$</div>`,
            say: "Chào em. Đây là video về dạng mười một trong chương một: khoảng cách từ điểm đến mặt phẳng, hình chiếu và mặt phân giác. Ví dụ mẫu: tính khoảng cách từ điểm A có tọa độ ba, trừ một, hai đến mặt phẳng P có phương trình hai x cộng sáu y trừ z bằng bảy." },
          { html: R`<div class="chips"><span class="chip c1">$A(3,-1,2)$</span><span class="chip c2">$\vec n=(2,6,-1)$</span><span class="chip c3">vế phải $7\ne0$</span></div><div class="callout">Muốn dùng công thức phải <b>chuyển $7$ sang vế trái</b>: $2x+6y-z-7=0$.</div>`,
            say: "Thầy gạch chân. Điểm A đã có tọa độ. Vector pháp tuyến đọc được ngay là hai, sáu, trừ một. Vế phải của phương trình bằng bảy, khác không, nên muốn dùng công thức thì phải chuyển bảy sang vế trái thành trừ bảy. Đây là chỗ hay sai nhất của cả dạng." },
          { html: R`<div class="box warn"><span class="lbl">Tránh trùng lặp</span>Ví dụ này cũng là <b>Bài 13a</b> (video Bài 13 đã làm kỹ Cách 1, Cách 2). Video này dạy <b>cả dạng</b> và thêm hai cách mới: chiếu vector lên $\vec n$, mặt phẳng song song.</div>`,
            say: "Một lưu ý. Ví dụ mẫu này là ý a của bài mười ba, video bài mười ba đã giải kỹ bằng công thức và bằng hình chiếu. Vì vậy ở đây hai cách đó thầy đi gọn, còn tập trung vào cả dạng và hai cách mới: chiếu một vector lên pháp tuyến, và dựng mặt phẳng song song đi qua điểm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 11 gồm những câu hỏi nào?", scenes: [
        { title: "Năm câu hỏi cùng một gốc", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Khoảng cách điểm – mặt</span><span class="chip c2">Hình chiếu $H$</span><span class="chip c3">Điểm đối xứng $A'$</span><span class="chip c4">Hai mặt song song</span><span class="chip c5">Mặt phân giác</span></div>`,
            say: "Nhận diện. Dạng mười một gồm năm câu hỏi có chung một gốc: khoảng cách từ điểm đến mặt phẳng, hình chiếu vuông góc của điểm lên mặt, điểm đối xứng qua mặt, khoảng cách giữa hai mặt phẳng song song, và mặt phân giác của hai mặt phẳng. Chúng đều xoay quanh vector pháp tuyến." },
          { html: R`<div class="step"><b class="n">1</b><span>Đưa mặt về dạng $Ax+By+Cz+D=0$.</span></div><div class="step"><b class="n">2</b><span>Mặt cho bằng điểm + 2 chỉ phương: tính $\vec n$ trước.</span></div><div class="step"><b class="n">3</b><span>Dùng công thức khoảng cách hoặc hình chiếu.</span></div>`,
            say: "Các bước chung. Một: đưa phương trình mặt phẳng về dạng A x cộng B y cộng C z cộng D bằng không. Hai: nếu mặt cho bằng một điểm và hai chỉ phương thì tính vector pháp tuyến bằng tích hữu hướng trước. Ba: dùng công thức khoảng cách, hoặc công thức hình chiếu, tùy đề hỏi gì." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: công thức — 30 giây</span></div><div class="chips"><span class="chip c2">Cách 2: hình chiếu $H$ — 3 phút</span></div><div class="chips"><span class="chip c3">Cách 3: chiếu $\overrightarrow{M_0A}$ lên $\vec n$ — 1 phút</span></div><div class="chips"><span class="chip c4">Cách 4: mặt song song qua $A$ — 30 giây</span></div>`,
            say: "Ví dụ mẫu có bốn cách. Cách một, công thức khoảng cách, ba mươi giây. Cách hai, tìm hình chiếu H rồi đo đoạn A H, khoảng ba phút. Cách ba, lấy một điểm trên mặt phẳng rồi chiếu vector nối lên pháp tuyến, khoảng một phút. Cách bốn, dựng mặt phẳng qua A song song với P rồi tính khoảng cách giữa hai mặt, khoảng ba mươi giây." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại công cụ cho từng cách", scenes: [
        { title: "Bài toán 4, hình chiếu vector, mặt song song", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — Bài toán 4 (Cách 1, 2)</span>$$d(M_0,P)=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$$Hình chiếu: $H=M_0+t\vec n$ với $$t=-\frac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}$$</div>`,
            say: "Lý thuyết cho cách một và cách hai, Bài toán bốn ở chương một mục bốn chấm ba. Khoảng cách bằng trị tuyệt đối của vế trái sau khi thay tọa độ điểm, chia độ dài vector pháp tuyến. Hình chiếu H bằng điểm đó cộng t nhân n, với t bằng trừ giá trị vế trái chia bình phương độ dài n. Em chú ý dấu trừ trong công thức của t." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — hình chiếu vector (Cách 3)</span>Với $M_0\in P$: khoảng cách bằng độ dài hình chiếu của $\overrightarrow{M_0A}$ lên phương $\vec n$: $$d=\frac{|\langle\overrightarrow{M_0A},\vec n\rangle|}{\|\vec n\|}$$</div>`,
            say: "Lý thuyết cho cách ba, chương một mục ba chấm năm. Lấy một điểm bất kỳ trên mặt phẳng và gọi nó là M không. Đoạn đi từ M không đến A có thể đi xiên, nhưng phần vuông góc với mặt của nó, tức hình chiếu lên pháp tuyến, chính là khoảng cách cần tìm. Độ dài hình chiếu bằng trị tuyệt đối tích vô hướng chia độ dài n." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2, §4.3 — mặt song song (Cách 4)</span>Mặt song song với $P$ có cùng $(A,B,C)$. Hai mặt cùng $(A,B,C)$: $$d=\frac{|D_1-D_2|}{\sqrt{A^2+B^2+C^2}}$$</div>`,
            say: "Lý thuyết cho cách bốn, chương một mục bốn chấm hai và bốn chấm ba. Mặt phẳng song song với P có cùng bộ hệ số A, B, C, chỉ khác hằng số. Khoảng cách giữa hai mặt phẳng như vậy bằng trị tuyệt đối hiệu hai hằng số chia độ dài pháp tuyến. Công thức này suy ra từ Bài toán bốn: lấy một điểm trên mặt này rồi tính khoảng cách đến mặt kia." },
          { html: R`<div class="box def"><span class="lbl">Mặt phân giác — chỉ nêu ý</span>Điểm thuộc mặt phân giác thì <b>cách đều</b> hai mặt $P_1,P_2$: $$d(M,P_1)=d(M,P_2)$$Phá trị tuyệt đối bằng hai dấu $\pm$, được <b>hai</b> mặt.</div>`,
            say: "Về mặt phân giác, thầy chỉ nêu ý, chi tiết có ở video bài mười lăm. Điểm M thuộc mặt phân giác khi nó cách đều hai mặt phẳng đã cho. Viết hai công thức khoảng cách bằng nhau, rồi phá trị tuyệt đối với cả dấu cộng và dấu trừ, ta được hai mặt phân giác. Lấy thiếu một dấu là mất một nửa đáp số." }
        ]}
      ]},

      /* ================= CẢ DẠNG ================= */
      { sec: "Cả dạng — đối xứng và hai mặt song song", title: "Hai câu hỏi đi kèm thường gặp", scenes: [
        { title: "Hai ví dụ ngắn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính khoảng cách giữa hai mặt song song<br>$x+2y+2z-1=0$<br>$2x+4y+4z+4=0$</div>`,
            say: "Trước ví dụ mẫu, mình thử một câu trong dạng: khoảng cách giữa hai mặt phẳng song song. Mặt thứ nhất là x cộng hai y cộng hai z trừ một bằng không. Mặt thứ hai là hai x cộng bốn y cộng bốn z cộng bốn bằng không. Em hãy dừng video và thử làm trước, cẩn thận bộ hệ số của hai mặt.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Chia mặt thứ hai cho $2$: $x+2y+2z+2=0$</span></div><div class="step"><b class="n">2</b><span>$D_1=-1$, $D_2=2$, $\|\vec n\|=\sqrt{1+4+4}=3$</span></div>$$d=\frac{|-1-2|}{3}=1$$`,
            say: "Công thức chỉ dùng được khi hai mặt có cùng bộ hệ số, nên chia phương trình thứ hai cho hai: x cộng hai y cộng hai z cộng hai bằng không. Lúc này D một bằng trừ một, D hai bằng hai. Độ dài pháp tuyến bằng căn chín, bằng ba. Khoảng cách bằng trị tuyệt đối trừ một trừ hai chia ba, bằng một." },
          { html: R`<div class="box def"><span class="lbl">Điểm đối xứng qua mặt</span>$H$ là trung điểm của $AA'$, nên $A'=A+2t\vec n$, với đúng số $t$ dùng cho hình chiếu $H=A+t\vec n$.</div>`,
            say: "Câu hỏi đi kèm thứ hai là điểm đối xứng. Điểm A phẩy đối xứng với A qua mặt phẳng khi hình chiếu H là trung điểm của đoạn A A phẩy. Vì H bằng A cộng t n, nên A phẩy bằng A cộng hai t n. Vậy chỉ cần một giá trị t là có cả hình chiếu lẫn điểm đối xứng. Ta sẽ dùng ngay ở cách hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — công thức khoảng cách", title: "Thay tọa độ, chia độ dài pháp tuyến (≈ 30 giây)", scenes: [
        { title: "Giải gọn từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chuyển $7$ sang vế trái, thay tọa độ $A$, chia cho $\|\vec n\|$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Chuyển bảy sang vế trái, thay tọa độ A vào, lấy trị tuyệt đối, rồi chia cho độ dài vector pháp tuyến.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$P: 2x+6y-z-7=0$</span></div><div class="step"><b class="n">2</b><span>Thay $A$: $\ 6-6-2-7=-9$</span></div><div class="step"><b class="n">3</b><span>$\|\vec n\|=\sqrt{4+36+1}=\sqrt{41}$</span></div>`,
            say: "Phương trình chuẩn: hai x cộng sáu y trừ z trừ bảy bằng không. Thay tọa độ A: hai nhân ba bằng sáu, sáu nhân trừ một bằng trừ sáu, trừ z là trừ hai, rồi trừ bảy. Tổng bằng trừ chín. Độ dài pháp tuyến bằng căn của bốn cộng ba mươi sáu cộng một, bằng căn bốn mươi mốt." },
          { html: R`$$d=\frac{|-9|}{\sqrt{41}}=\frac{9}{\sqrt{41}}\approx1{,}41$$<div class="callout">Đáp số ví dụ mẫu: $d=\dfrac{9}{\sqrt{41}}$.</div>`,
            say: "Vậy khoảng cách bằng trị tuyệt đối trừ chín chia căn bốn mươi mốt, tức chín chia căn bốn mươi mốt, xấp xỉ một phẩy bốn mốt. Chỉ ba dòng là xong. Ba cách còn lại phải cho cùng con số này." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — hình chiếu H", title: "Đi dọc pháp tuyến đến mặt phẳng (≈ 3 phút)", scenes: [
        { title: "Tìm H rồi đo AH", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $H=A+t\vec n$, thay vào $P$ tìm $t$. Từ đó có $H$, $d$ và điểm đối xứng $A'$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết H bằng A cộng t nhân n, thay vào phương trình mặt phẳng để tìm t. Sau đó tính H, khoảng cách, và làm thêm điểm đối xứng A phẩy cho đủ dạng.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$H=(3+2t,\ -1+6t,\ 2-t)$</span></div><div class="step"><b class="n">2</b><span>$H\in P$: $\ 2(3+2t)+6(-1+6t)-(2-t)-7=0$</span></div>$$41t-9=0\ \Rightarrow\ t=\frac9{41}$$`,
            say: "Tọa độ của H là ba cộng hai t, trừ một cộng sáu t, hai trừ t. Thay vào phương trình mặt: hai lần thành phần đầu, cộng sáu lần thành phần hai, trừ thành phần ba, trừ bảy. Các số hạng chứa t cộng lại được bốn mươi mốt t, số hạng tự do bằng trừ chín. Vậy t bằng chín phần bốn mươi mốt." },
          { html: R`$$H=\left(\frac{141}{41},\ \frac{13}{41},\ \frac{73}{41}\right)$$$$d=|t|\,\|\vec n\|=\frac{9}{41}\sqrt{41}=\frac9{\sqrt{41}}$$`,
            say: "Thay t vào, hình chiếu H có tọa độ một trăm bốn mươi mốt, mười ba, bảy mươi ba, tất cả chia bốn mươi mốt. Khoảng cách A H bằng độ dài của t nhân n, tức trị tuyệt đối t nhân độ dài n, bằng chín phần bốn mươi mốt nhân căn bốn mươi mốt, rút gọn thành chín chia căn bốn mươi mốt. Khớp cách một." },
          { html: R`<div class="step"><b class="n">3</b><span>$A'=A+2t\vec n$</span></div>$$A'=\left(\frac{159}{41},\ \frac{67}{41},\ \frac{64}{41}\right)$$<div class="callout">Thử: trung điểm $AA'$ đúng bằng $H$ ✔</div>`,
            say: "Thêm điểm đối xứng: A phẩy bằng A cộng hai t n, với hai t bằng mười tám phần bốn mươi mốt. Ta được một trăm năm mươi chín, sáu mươi bảy, sáu mươi tư, tất cả chia bốn mươi mốt. Thử thành phần đầu: ba là một trăm hai mươi ba phần bốn mươi mốt, cộng một trăm năm mươi chín rồi chia đôi được một trăm bốn mươi mốt. Đúng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — chiếu vector nối lên pháp tuyến", title: "Chọn một điểm trên mặt phẳng (≈ 1 phút)", scenes: [
        { title: "Ý tưởng và tính toán", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm một điểm $M_0$ dễ nhất trên $P$, lập $\overrightarrow{M_0A}$, rồi chiếu lên $\vec n$.</div>`,
            say: "Cách ba, cách mới thứ nhất. Em hãy dừng video và thử làm theo cách này trước. Chọn một điểm M không thật dễ trên mặt phẳng P, lập vector từ M không đến A, rồi tính độ dài hình chiếu của vector đó lên vector pháp tuyến.", wait: 60 },
          { html: R`<div class="callout">Trong tam giác vuông $M_0HA$: cạnh huyền $M_0A$, cạnh góc vuông $AH\parallel\vec n$, nên $d=M_0A\cdot|\cos(\overrightarrow{M_0A},\vec n)|$.</div>$$d=\frac{|\langle\overrightarrow{M_0A},\vec n\rangle|}{\|\vec n\|}$$`,
            say: "Vì sao đúng. Gọi H là hình chiếu của A. Tam giác M không H A vuông tại H, cạnh huyền là M không A, còn cạnh A H song song với pháp tuyến. Vậy A H bằng M không A nhân trị tuyệt đối cô sin của góc giữa M không A và n. Thay cô sin bằng tích vô hướng chia hai độ dài, độ dài M không A triệt tiêu, còn lại công thức này." },
          { html: R`<div class="step"><b class="n">1</b><span>Cho $x=y=0$: $z=-7$, nên $M_0(0,0,-7)\in P$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{M_0A}=(3,-1,9)$</span></div>`,
            say: "Bước một: tìm điểm trên P bằng cách cho x và y bằng không, khi đó trừ z bằng bảy, z bằng trừ bảy. Vậy M không là không, không, trừ bảy. Bước hai: vector M không A bằng A trừ M không, là ba, trừ một, và hai trừ trừ bảy bằng chín." },
          { html: R`<div class="step"><b class="n">3</b><span>$\langle\overrightarrow{M_0A},\vec n\rangle=6-6-9=-9$</span></div>$$d=\frac{|-9|}{\sqrt{41}}=\frac9{\sqrt{41}}$$`,
            say: "Bước ba: tích vô hướng của M không A với n. Ba nhân hai bằng sáu, trừ một nhân sáu bằng trừ sáu, chín nhân trừ một bằng trừ chín. Tổng bằng trừ chín. Khoảng cách bằng chín chia căn bốn mươi mốt, trùng hai cách trước. Em thấy con số trừ chín chính là giá trị vế trái tại A đã tính ở cách một." },
          { html: R`<div class="box sum"><span class="lbl">Đổi điểm $M_0$ vẫn thế</span>$M_1(1,1,1)$ cũng thuộc $P$: $\overrightarrow{M_1A}=(2,-2,1)$,<br>$\langle\overrightarrow{M_1A},\vec n\rangle=4-12-1=-9$ ✔</div>`,
            say: "Kết quả không phụ thuộc điểm em chọn. Lấy thử M một là một, một, một: hai cộng sáu trừ một bằng bảy, nên điểm này cũng thuộc P. Vector M một A bằng hai, trừ hai, một. Tích vô hướng với n bằng bốn trừ mười hai trừ một, lại bằng trừ chín. Em cứ chọn điểm nào tính nhanh nhất." },
          { html: R`<div class="box sum"><span class="lbl">Dùng khi mặt cho bằng điểm + 2 chỉ phương</span>Đã có sẵn $M_0$; lấy $\vec n=\vec u\times\vec v$ rồi áp dụng ngay, không cần viết phương trình. Ví dụ Bài 13b: $d=\dfrac4{\sqrt{330}}$.</div>`,
            say: "Cách ba mạnh nhất khi mặt phẳng được cho bằng một điểm và hai chỉ phương. Khi đó điểm M không đã có sẵn, em chỉ cần tính n bằng tích hữu hướng u nhân v rồi áp dụng công thức, không phải viết phương trình mặt. Ở ý b của bài mười ba, làm như vậy ra bốn chia căn ba trăm ba mươi." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — mặt phẳng qua A song song với P", title: "Đổi thành khoảng cách hai mặt (≈ 30 giây)", scenes: [
        { title: "Ý tưởng “so hai mức” và tính toán", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết mặt $Q$ qua $A$ song song $P$, rồi tính khoảng cách giữa $P$ và $Q$.</div>`,
            say: "Cách bốn, cách mới thứ hai. Em hãy dừng video và thử làm theo cách này trước. Viết phương trình mặt phẳng Q đi qua A và song song với P. Khoảng cách từ A đến P chính là khoảng cách giữa hai mặt Q và P. Em tính nó.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Tính vế trái tại $A$: $\ 2\cdot3+6(-1)-2=-2$</span></div><div class="step"><b class="n">2</b><span>$Q: 2x+6y-z=-2$</span></div>`,
            say: "Mặt Q song song với P nên có dạng hai x cộng sáu y trừ z bằng một hằng số. Q đi qua A nên hằng số đó chính là giá trị của vế trái tại A: sáu trừ sáu trừ hai bằng trừ hai. Vậy Q là hai x cộng sáu y trừ z bằng trừ hai. Không cần làm gì thêm." },
          { html: R`$$d=\frac{|7-(-2)|}{\|\vec n\|}=\frac{9}{\sqrt{41}}$$<div class="callout">Nhẩm được trong đầu: $A$ ở mức $-2$, mặt $P$ ở mức $7$, chênh $9$.</div>`,
            say: "Khoảng cách giữa hai mặt bằng trị tuyệt đối bảy trừ trừ hai chia độ dài n, bằng chín chia căn bốn mươi mốt. Em có thể nhẩm: A đang ở mức trừ hai, mặt P ở mức bảy, hai mức chênh nhau chín đơn vị, chia cho độ dài pháp tuyến là xong. Đây thực chất là công thức của cách một viết theo cách khác." },
          { html: R`<div class="box sum"><span class="lbl">Vì sao chia cho $\|\vec n\|$?</span>Đi một đoạn $s$ theo hướng $\dfrac{\vec n}{\|\vec n\|}$ thì $2x+6y-z$ tăng đúng $s\,\|\vec n\|$. Muốn tăng $9$: $s=\dfrac9{\|\vec n\|}$.</div>`,
            say: "Hiểu trực giác: đi một đoạn dài s theo hướng pháp tuyến thì biểu thức hai x cộng sáu y trừ z tăng thêm đúng s nhân độ dài n. Muốn tăng từ trừ hai lên bảy, tức tăng chín, thì quãng đường phải bằng chín chia độ dài n. Hiểu như vậy em sẽ nhớ công thức khoảng cách mà không cần học thuộc." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc của dạng", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Công thức</td><td>Ch. I §4.3</td><td>≈ 30 giây</td><td>🏆 chỉ hỏi $d$</td></tr><tr><td>2 Hình chiếu</td><td>Ch. I §4.1, §4.3</td><td>≈ 3 phút</td><td>hỏi $H$, $A'$</td></tr><tr><td>3 Chiếu lên $\vec n$</td><td>Ch. I §3.5</td><td>≈ 1 phút</td><td>điểm + 2 chỉ phương</td></tr><tr><td>4 Mặt song song</td><td>Ch. I §4.2, §4.3</td><td>≈ 30 giây</td><td>nhẩm, kiểm lại</td></tr></table>`,
            say: "Bảng so sánh. Cách một, công thức, ba mươi giây, dùng khi chỉ hỏi khoảng cách. Cách hai, hình chiếu, ba phút, dùng khi đề hỏi H hoặc điểm đối xứng. Cách ba, chiếu lên pháp tuyến, một phút, hợp khi mặt cho bằng điểm và hai chỉ phương. Cách bốn, mặt song song, ba mươi giây, hợp để nhẩm và kiểm lại." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung của dạng</span>• Chỉ hỏi $d$: Cách 1.<br>• Hỏi $H$ hoặc $A'$: Cách 2, $A'=A+2t\vec n$.<br>• Điểm + 2 chỉ phương: $\vec n=\vec u\times\vec v$, rồi Cách 3.<br>• Phân giác: $d_1=d_2$, lấy cả $\pm$ (Bài 15).</div>`,
            say: "Quy tắc chung. Chỉ hỏi khoảng cách thì dùng cách một. Hỏi hình chiếu hay điểm đối xứng thì dùng cách hai, nhớ A phẩy bằng A cộng hai t n. Mặt cho bằng điểm và hai chỉ phương thì tính n bằng tích hữu hướng rồi dùng cách ba. Hỏi mặt phân giác thì cho hai khoảng cách bằng nhau và lấy cả hai dấu, xem bài mười lăm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử $H$</span>$$\frac{282+78-73}{41}=\frac{287}{41}=7\ \text{✔}$$</div><div class="callout">Dấu của $t$: tại $A$ vế trái bằng $-2\lt7$ nên phải đi <b>theo</b> chiều $\vec n$, tức $t\gt0$ ✔</div>`,
            say: "Mẹo thử lại. Thay H vào phương trình: hai nhân một trăm bốn mươi mốt bằng hai trăm tám mươi hai, sáu nhân mười ba bằng bảy mươi tám, trừ bảy mươi ba, được hai trăm tám mươi bảy, chia bốn mươi mốt đúng bằng bảy. Dấu của t cũng phải hợp lý: tại A vế trái bằng trừ hai, nhỏ hơn bảy, nên phải đi theo chiều pháp tuyến, t dương." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Hai mặt song song</span>Đưa về <b>cùng</b> bộ $(A,B,C)$ rồi mới lấy $$d=\frac{|D_1-D_2|}{\|\vec n\|}$$</div>`,
            say: "Mẹo thứ hai, với hai mặt song song. Luôn đưa hai phương trình về cùng một bộ hệ số A, B, C rồi mới lấy hiệu hai hằng số. Nếu một mặt có hệ số gấp đôi mặt kia mà em trừ thẳng hai hằng số thì kết quả sai hoàn toàn, như ví dụ ngắn ở đầu video." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên chuyển $7$ sang vế trái: tính ra $|6-6-2|=2$ là <b>sai</b>.<br>• Quên trị tuyệt đối.<br>• Chia cho $\|\vec n\|^2$ khi tính $d$ (bình phương chỉ dùng cho $t$).<br>• Phân giác mà chỉ lấy một dấu.</div>`,
            say: "Các bẫy hay gặp. Bẫy số một: quên chuyển bảy sang vế trái, tử số ra hai thay vì chín, sai. Hai: quên trị tuyệt đối, ra khoảng cách âm. Ba: chia cho bình phương độ dài pháp tuyến khi tính khoảng cách, trong khi bình phương chỉ dùng để tính t. Bốn: tìm mặt phân giác mà chỉ lấy một dấu, mất một mặt." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ dạng 11", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ mẫu</span>$$d(A,P)=\frac9{\sqrt{41}}\approx1{,}41$$<br>Bốn cách cho cùng kết quả.</div>`,
            say: "Tóm tắt. Đáp số ví dụ mẫu: khoảng cách từ A đến P bằng chín chia căn bốn mươi mốt, xấp xỉ một phẩy bốn mốt. Bốn cách là công thức, hình chiếu, chiếu lên pháp tuyến và mặt song song, đều ra cùng một kết quả, vì chúng chỉ là bốn cách nhìn của cùng một ý: đo theo phương pháp tuyến." },
          { html: R`<div class="callout">🎯 Đề thi: <b>chuyển vế, thay tọa độ, chia $\|\vec n\|$</b>. Hỏi $H$, $A'$: $H=A+t\vec n$, $A'=A+2t\vec n$. Phân giác: nhớ $\pm$.</div>`,
            say: "Chiến lược thi: chuyển vế, thay tọa độ, chia độ dài pháp tuyến. Đề hỏi hình chiếu thì H bằng A cộng t n, hỏi điểm đối xứng thì A cộng hai t n. Mặt phân giác thì nhớ cả hai dấu. Em hãy xem tiếp video bài mười ba và bài mười lăm, rồi tự làm lại ví dụ này bằng ít nhất hai cách." }
        ]}
      ]}
    ]
  };
})();
