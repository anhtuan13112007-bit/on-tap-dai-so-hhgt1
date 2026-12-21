/* Video giải bài — Chương 1, d10: Dạng 10 — góc giữa mặt–mặt, đường–đường, đường–mặt (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d10"] = {
    id: "g-d10", title: "Dạng 10 — Góc giữa hai mặt phẳng, hai đường thẳng, đường thẳng và mặt phẳng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 10 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tính góc giữa hai mặt phẳng<br>$P: x+y+z=3$<br>$P': 2x+y-z=4$</div>`,
            say: "Chào em. Đây là video về dạng mười trong chương một: các bài toán về góc. Ví dụ mẫu của dạng là tính góc giữa hai mặt phẳng. Mặt phẳng P có phương trình x cộng y cộng z bằng ba. Mặt phẳng P phẩy có phương trình hai x cộng y trừ z bằng bốn." },
          { html: R`<div class="chips"><span class="chip c1">2 mặt phẳng</span><span class="chip c2">đọc được ngay $\vec n$, $\vec n'$</span><span class="chip c3">hỏi góc trong $[0^\circ,90^\circ]$</span></div><div class="callout">Hai số ở vế phải ($3$ và $4$) <b>không ảnh hưởng</b> đến góc.</div>`,
            say: "Thầy gạch chân ba điều. Một: cả hai đối tượng đều là mặt phẳng, cho bằng phương trình, nên đọc được ngay hai vector pháp tuyến. Hai: góc giữa hai mặt phẳng luôn nằm trong đoạn từ không đến chín mươi độ. Ba: hai số ở vế phải chỉ làm mặt phẳng tịnh tiến, không làm nó nghiêng đi, nên không ảnh hưởng đến góc." },
          { html: R`<div class="box warn"><span class="lbl">Tránh trùng lặp</span>Ví dụ này cũng là <b>Bài 14a</b>. Video Bài 14 đã giải đủ a), b), c). Video này dạy <b>cả dạng</b> và thêm hai góc nhìn mới: công thức $\tan$ và cách dựng góc.</div>`,
            say: "Một lưu ý. Ví dụ này chính là ý a của bài mười bốn, và video bài mười bốn đã giải cả ba ý. Vì thế video này không chép lại video đó. Thầy sẽ dạy cả dạng, gồm ba loại góc, rồi giải ví dụ bằng ba cách. Trong đó hai cách mới là công thức tang và cách dựng góc như hình học không gian." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 10 gồm ba loại góc", scenes: [
        { title: "Nhận ra loại góc trước khi tính", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 10: góc</span><span class="chip c2">Từ khóa: “góc giữa …”</span></div><table class="mini"><tr><td><b>Góc giữa</b></td><td><b>Vector dùng</b></td><td><b>Lấy</b></td></tr><tr><td>mặt – mặt</td><td>$\vec n,\ \vec n'$</td><td>$\cos$</td></tr><tr><td>đường – đường</td><td>$\vec v,\ \vec v'$</td><td>$\cos$</td></tr><tr><td>đường – mặt</td><td>$\vec v,\ \vec n$</td><td>$\sin$</td></tr></table>`,
            say: "Nhận diện. Thấy chữ góc giữa thì đây là dạng mười. Dạng này có ba loại. Mặt với mặt: dùng hai vector pháp tuyến, lấy cô sin. Đường với đường: dùng hai vector chỉ phương, lấy cô sin. Đường với mặt: dùng một vector chỉ phương và một vector pháp tuyến, nhưng lấy sin. Em nhìn thật kỹ dòng cuối của bảng." },
          { html: R`<div class="step"><b class="n">1</b><span>Tìm vector pháp của mặt, chỉ phương của đường.</span></div><div class="step"><b class="n">2</b><span>Đường là giao hai mặt: $\vec v=\vec n_1\times\vec n_2$.</span></div><div class="step"><b class="n">3</b><span>Thay vào đúng công thức, có trị tuyệt đối.</span></div><div class="step"><b class="n">4</b><span>Đổi ra độ, hoặc để dạng $\arccos$, $\arcsin$.</span></div>`,
            say: "Các bước chung của dạng. Một: tìm vector pháp tuyến của mặt, vector chỉ phương của đường. Hai: nếu đường cho dưới dạng giao của hai mặt phẳng thì chỉ phương là tích hữu hướng của hai vector pháp tuyến. Ba: thay vào đúng công thức, nhớ trị tuyệt đối. Bốn: đổi ra độ, hoặc giữ nguyên dạng arccos, arcsin." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $\cos$ — 1 phút</span></div><div class="chips"><span class="chip c2">Cách 2: $\tan$ — 2 phút</span></div><div class="chips"><span class="chip c3">Cách 3: dựng góc — 5 phút</span></div>`,
            say: "Ví dụ mẫu có ba cách. Cách một dùng công thức cô sin, khoảng một phút. Cách hai dùng công thức tang, lấy độ dài tích hữu hướng chia trị tuyệt đối của tích vô hướng, khoảng hai phút. Cách ba dựng đúng góc giữa hai mặt phẳng như ở hình học lớp mười một, khoảng năm phút. Trước khi vào ví dụ, mình ôn lý thuyết và xem đủ ba loại góc." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại công cụ cho cả ba cách", scenes: [
        { title: "Tích vô hướng, tích hữu hướng, Bài toán 3", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — tích vô hướng</span>$$\langle\vec a,\vec b\rangle=a_1b_1+a_2b_2+a_3b_3$$$$\cos(\vec a,\vec b)=\frac{\langle\vec a,\vec b\rangle}{\|\vec a\|\,\|\vec b\|}$$</div>`,
            say: "Lý thuyết thứ nhất, chương một mục ba chấm năm, tích vô hướng. Tích vô hướng của a và b bằng tổng ba tích của các thành phần tương ứng. Cô sin của góc giữa hai vector bằng tích vô hướng chia cho tích hai độ dài. Góc giữa hai vector chạy từ không đến một trăm tám mươi độ, nên cô sin có thể âm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — Bài toán 3</span>$$\cos(P,P')=|\cos(\vec n,\vec n')|$$$$\cos(D,D')=|\cos(\vec v,\vec v')|$$$$\sin(D,P)=|\cos(\vec v,\vec n)|$$</div>`,
            say: "Lý thuyết thứ hai, Bài toán ba ở chương một mục bốn chấm ba. Cô sin của góc giữa hai mặt phẳng bằng trị tuyệt đối cô sin của góc giữa hai pháp tuyến. Với hai đường thẳng cũng vậy, thay pháp tuyến bằng chỉ phương. Riêng đường và mặt thì sin của góc bằng trị tuyệt đối cô sin của góc giữa chỉ phương và pháp tuyến. Trị tuyệt đối giữ cho góc luôn là góc nhọn hoặc vuông." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao đường – mặt dùng $\sin$</span>Gọi $\alpha$ là góc giữa đường và mặt, $\beta$ là góc nhọn giữa đường và pháp tuyến. Hai góc <b>phụ</b> nhau: $\alpha+\beta=90^\circ$, nên $\sin\alpha=\cos\beta$.</div>`,
            say: "Vì sao đường với mặt lại dùng sin. Gọi an pha là góc giữa đường thẳng và mặt phẳng, bê ta là góc nhọn giữa đường thẳng và pháp tuyến. Pháp tuyến vuông góc với mặt phẳng, nên hai góc này phụ nhau, tổng bằng chín mươi độ. Do đó sin của an pha bằng cô sin của bê ta. Em hiểu được hình này thì không bao giờ nhầm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — tích hữu hướng (cho Cách 2, 3)</span>$\vec a\times\vec b$ vuông góc với cả $\vec a$ và $\vec b$, và $$\|\vec a\times\vec b\|=\|\vec a\|\,\|\vec b\|\sin(\vec a,\vec b)$$</div>`,
            say: "Lý thuyết thứ ba, chương một mục ba chấm sáu, tích hữu hướng. Nó có hai tính chất mà hôm nay ta dùng. Một: tích hữu hướng của a và b vuông góc với cả a lẫn b, nhờ đó ta tìm được chỉ phương của giao tuyến và dựng được góc. Hai: độ dài của nó bằng tích hai độ dài nhân sin của góc giữa hai vector, nhờ đó ta có công thức tang." },
          { html: R`<div class="box def"><span class="lbl">Hình học lớp 11 — dựng góc hai mặt (cho Cách 3)</span>Hai mặt cắt nhau theo giao tuyến $d$. Trong mỗi mặt, lấy một đường <b>vuông góc với</b> $d$ tại cùng một điểm. Góc giữa hai đường đó là góc giữa hai mặt.</div>`,
            say: "Lý thuyết thứ tư, nhắc lại hình học không gian lớp mười một. Hai mặt phẳng cắt nhau theo giao tuyến d. Tại một điểm trên d, trong mỗi mặt ta kẻ một đường thẳng vuông góc với d. Góc giữa hai đường thẳng vừa kẻ chính là góc giữa hai mặt phẳng. Đây là định nghĩa gốc, và công thức pháp tuyến là cách tính tắt của nó." }
        ]}
      ]},

      /* ================= CẢ DẠNG ================= */
      { sec: "Cả dạng — hai loại góc còn lại", title: "Đường – mặt và đường – đường bằng số", scenes: [
        { title: "Đường thẳng và mặt phẳng: lấy sin", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đường $D$ có chỉ phương $\vec v=(0,1,1)$, mặt $P: x+y+z=3$. Tính góc giữa $D$ và $P$.</div>`,
            say: "Trước ví dụ mẫu, mình thử hai loại góc còn lại. Loại đường với mặt: đường D có chỉ phương không, một, một, còn mặt phẳng là P ở đề bài, x cộng y cộng z bằng ba. Em hãy dừng video và thử tính góc giữa D và P trước, chú ý chọn sin hay cô sin.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n=(1,1,1)$, $\ \langle\vec v,\vec n\rangle=0+1+1=2$</span></div><div class="step"><b class="n">2</b><span>$\|\vec v\|=\sqrt2$, $\ \|\vec n\|=\sqrt3$</span></div>$$\sin\alpha=\frac{2}{\sqrt2\sqrt3}=\frac{\sqrt6}3\ \Rightarrow\ \alpha\approx54{,}74^\circ$$`,
            say: "Vector pháp tuyến của P là một, một, một. Tích vô hướng của v và n bằng không cộng một cộng một, bằng hai. Độ dài v bằng căn hai, độ dài n bằng căn ba. Vậy sin an pha bằng hai chia căn sáu, tức căn sáu chia ba, xấp xỉ không phẩy tám một sáu. Góc an pha xấp xỉ năm mươi tư phẩy bảy tư độ." }
        ]},
        { title: "Hai đường thẳng: lấy trị tuyệt đối của cos", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Hai đường có chỉ phương $\vec v=(1,0,1)$ và $\vec v'=(0,1,-1)$. Tính góc giữa hai đường.</div>`,
            say: "Loại đường với đường: hai đường thẳng có chỉ phương một, không, một và không, một, trừ một. Em hãy dừng video và thử tính góc giữa hai đường. Để ý xem tích vô hướng mang dấu gì.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\langle\vec v,\vec v'\rangle=0+0-1=-1$</span></div><div class="step"><b class="n">2</b><span>$\|\vec v\|=\|\vec v'\|=\sqrt2$</span></div>$$\cos=\frac{|-1|}{\sqrt2\sqrt2}=\frac12\ \Rightarrow\ 60^\circ$$<div class="callout">Quên trị tuyệt đối sẽ ra $120^\circ$ — sai.</div>`,
            say: "Tích vô hướng bằng một nhân không, cộng không nhân một, cộng một nhân trừ một, bằng trừ một. Hai độ dài đều bằng căn hai. Cô sin của góc giữa hai đường bằng trị tuyệt đối trừ một chia hai, bằng một phần hai, nên góc bằng sáu mươi độ. Nếu quên trị tuyệt đối em sẽ ra một trăm hai mươi độ, đó là góc giữa hai vector chứ không phải góc giữa hai đường." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — công thức cos với hai pháp tuyến", title: "Ví dụ mẫu: cách nhanh nhất (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đọc $\vec n$, $\vec n'$, tính tích vô hướng, hai độ dài, rồi $\cos(P,P')$.</div>`,
            say: "Cách một của ví dụ mẫu. Em hãy dừng video và thử làm theo cách này trước. Đọc hai vector pháp tuyến từ hệ số của x, y, z. Tính tích vô hướng, tính hai độ dài, lập tỉ số, rồi bấm máy tìm góc.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n=(1,1,1)$, $\ \vec n'=(2,1,-1)$</span></div><div class="step"><b class="n">2</b><span>$\langle\vec n,\vec n'\rangle=2+1-1=2$</span></div>`,
            say: "Bước một: vector pháp tuyến của P là một, một, một; của P phẩy là hai, một, trừ một. Bước hai: tích vô hướng. Một nhân hai bằng hai, một nhân một bằng một, một nhân trừ một bằng trừ một. Cộng lại: hai cộng một trừ một bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$\|\vec n\|=\sqrt3$, $\ \|\vec n'\|=\sqrt{4+1+1}=\sqrt6$</span></div>$$\sqrt3\cdot\sqrt6=\sqrt{18}=3\sqrt2$$`,
            say: "Bước ba: độ dài. Độ dài n bằng căn của một cộng một cộng một, bằng căn ba. Độ dài n phẩy bằng căn của bốn cộng một cộng một, bằng căn sáu. Tích hai độ dài là căn ba nhân căn sáu, bằng căn mười tám, mà mười tám bằng chín nhân hai, nên bằng ba căn hai." },
          { html: R`$$\cos(P,P')=\frac{|2|}{3\sqrt2}=\frac{\sqrt2}3$$$$\widehat{(P,P')}=\arccos\frac{\sqrt2}3\approx61{,}87^\circ$$<div class="callout">Cách 1 xong trong khoảng 1 phút.</div>`,
            say: "Bước bốn: cô sin của góc bằng hai chia ba căn hai. Nhân cả tử và mẫu với căn hai rồi rút gọn, được căn hai chia ba, xấp xỉ không phẩy bốn bảy một bốn. Góc bằng arccos của căn hai chia ba, khoảng sáu mươi mốt phẩy tám bảy độ. Em nhớ để máy tính ở chế độ độ." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — công thức tan", title: "Tích hữu hướng chia tích vô hướng (≈ 2 phút)", scenes: [
        { title: "Vì sao có công thức tan", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Gọi $\theta=(\vec n,\vec n')$. Từ $|\cos\theta|$ và $\sin\theta$, hãy suy ra $\tan$ của góc giữa hai mặt rồi áp dụng.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Gọi tê ta là góc giữa hai vector pháp tuyến. Tích vô hướng cho em cô sin của tê ta, độ dài tích hữu hướng cho em sin của tê ta. Từ đó em hãy tự suy ra tang của góc giữa hai mặt, rồi áp dụng vào đề.", wait: 90 },
          { html: R`$$|\langle\vec n,\vec n'\rangle|=\|\vec n\|\,\|\vec n'\|\,|\cos\theta|$$$$\|\vec n\times\vec n'\|=\|\vec n\|\,\|\vec n'\|\,\sin\theta$$<div class="callout">Góc giữa hai mặt $\varphi$ là $\theta$ hoặc $180^\circ-\theta$.</div>`,
            say: "Hai đẳng thức. Trị tuyệt đối của tích vô hướng bằng tích hai độ dài nhân trị tuyệt đối cô sin tê ta. Độ dài tích hữu hướng bằng tích hai độ dài nhân sin tê ta. Góc phi giữa hai mặt phẳng bằng tê ta hoặc một trăm tám mươi độ trừ tê ta, nên sin của phi bằng sin tê ta, còn cô sin của phi bằng trị tuyệt đối cô sin tê ta." },
          { html: R`Chia hai đẳng thức, tích độ dài triệt tiêu: $$\tan\varphi=\frac{\|\vec n\times\vec n'\|}{|\langle\vec n,\vec n'\rangle|}$$<div class="callout">Nếu $\langle\vec n,\vec n'\rangle=0$ thì $\varphi=90^\circ$ (không chia).</div>`,
            say: "Chia đẳng thức thứ hai cho đẳng thức thứ nhất, tích hai độ dài triệt tiêu. Ta được tang của phi bằng độ dài tích hữu hướng chia trị tuyệt đối tích vô hướng. Lưu ý một trường hợp: nếu tích vô hướng bằng không thì không được chia, khi đó hai mặt vuông góc, góc bằng chín mươi độ." }
        ]},
        { title: "Áp dụng vào ví dụ", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n\times\vec n'=(1,1,1)\times(2,1,-1)$</span></div>$$\begin{aligned}c_1&=1\cdot(-1)-1\cdot1=-2\\c_2&=1\cdot2-1\cdot(-1)=3\\c_3&=1\cdot1-1\cdot2=-1\end{aligned}$$`,
            say: "Bước một: tính tích hữu hướng. Thành phần thứ nhất: một nhân trừ một trừ một nhân một, bằng trừ một trừ một, bằng trừ hai. Thành phần thứ hai: một nhân hai trừ một nhân trừ một, bằng hai cộng một, bằng ba. Thành phần thứ ba: một nhân một trừ một nhân hai, bằng trừ một. Vậy tích hữu hướng là trừ hai, ba, trừ một." },
          { html: R`<div class="step"><b class="n">2</b><span>$\|\vec n\times\vec n'\|=\sqrt{4+9+1}=\sqrt{14}$</span></div><div class="callout">Thử: $\ 14+2^2=18=3\cdot6$ ✔<br>tức $\|\vec n\times\vec n'\|^2$ cộng $\langle\vec n,\vec n'\rangle^2$<br>bằng $\|\vec n\|^2\|\vec n'\|^2$.</div>`,
            say: "Bước hai: độ dài bằng căn của bốn cộng chín cộng một, bằng căn mười bốn. Có một phép thử rất hay: bình phương độ dài tích hữu hướng cộng bình phương tích vô hướng phải bằng tích hai bình phương độ dài. Mười bốn cộng bốn bằng mười tám, và ba nhân sáu cũng bằng mười tám. Đúng." },
          { html: R`$$\tan\varphi=\frac{\sqrt{14}}{2}\ \Rightarrow\ \varphi=\arctan\frac{\sqrt{14}}2\approx61{,}87^\circ$$<div class="callout">Khớp Cách 1 ✔: $\tan^2\varphi=\dfrac{7}{2}=\dfrac1{\cos^2\varphi}-1$.</div>`,
            say: "Bước ba: tang của phi bằng căn mười bốn chia hai, xấp xỉ một phẩy tám bảy. Góc phi bằng arctang, khoảng sáu mươi mốt phẩy tám bảy độ, khớp với cách một. Có thể đối chiếu bằng công thức: tang bình phương bằng bảy phần hai, còn một chia cô sin bình phương trừ một cũng bằng chín phần hai trừ một, bằng bảy phần hai." },
          { html: R`<div class="box sum"><span class="lbl">Lợi thêm của Cách 2</span>$\vec n\times\vec n'=(-2,3,-1)$ là chỉ phương của giao tuyến. Một điểm chung ($z=0$): $(1,2,0)$.</div><div class="callout">Đề hỏi thêm “viết giao tuyến” là có ngay.</div>`,
            say: "Cách hai có một lợi thế. Vector trừ hai, ba, trừ một vừa tính chính là chỉ phương của giao tuyến. Cho z bằng không, giải x cộng y bằng ba và hai x cộng y bằng bốn, được x bằng một, y bằng hai. Vậy giao tuyến đi qua điểm một, hai, không. Nếu đề hỏi thêm giao tuyến thì em đã có sẵn đáp số." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — dựng góc theo giao tuyến", title: "Đi từ định nghĩa hình học (≈ 5 phút)", scenes: [
        { title: "Dựng hai đường vuông góc với giao tuyến", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm chỉ phương $\vec d$ của giao tuyến. Trong mỗi mặt, tìm một phương vuông góc với $\vec d$. Tính góc giữa hai phương đó.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Đầu tiên tìm chỉ phương d của giao tuyến. Sau đó, trong mặt P, tìm một vector vuông góc với d; trong mặt P phẩy, tìm một vector nữa vuông góc với d. Cuối cùng tính góc giữa hai đường thẳng mang hai vector ấy.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec d=\vec n\times\vec n'=(-2,3,-1)$, đường qua $I(1,2,0)$.</span></div><div class="step"><b class="n">2</b><span>Trong $P$: $\vec a\perp\vec d$ và $\vec a\perp\vec n$, nên chọn $\vec a=\vec d\times\vec n$.</span></div>`,
            say: "Bước một: giao tuyến có chỉ phương d bằng trừ hai, ba, trừ một và đi qua điểm I một, hai, không. Bước hai: ta cần một vector a nằm trong mặt P và vuông góc với giao tuyến. Nằm trong P nghĩa là vuông góc với n. Vuông góc với giao tuyến nghĩa là vuông góc với d. Vậy a chính là tích hữu hướng của d và n." },
          { html: R`$\vec a=(-2,3,-1)\times(1,1,1)$: $$\begin{aligned}a_1&=3\cdot1-(-1)\cdot1=4\\a_2&=(-1)\cdot1-(-2)\cdot1=1\\a_3&=(-2)\cdot1-3\cdot1=-5\end{aligned}$$<div class="callout">Thử: $4+1-5=0$ ✔ và $-8+3+5=0$ ✔</div>`,
            say: "Tính a. Thành phần thứ nhất: ba nhân một trừ trừ một nhân một, bằng ba cộng một, bằng bốn. Thành phần thứ hai: trừ một nhân một trừ trừ hai nhân một, bằng một. Thành phần thứ ba: trừ hai nhân một trừ ba nhân một, bằng trừ năm. Vậy a bằng bốn, một, trừ năm. Thử: tích với n bằng không, tích với d là trừ tám cộng ba cộng năm, cũng bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Trong $P'$: $\vec d\times\vec n'=(-2,-4,-8)$</span></div>$$\vec d\times\vec n'\parallel\vec b=(1,2,4)$$<div class="callout">Thử: $\langle\vec b,\vec n'\rangle=2+2-4=0$ ✔<br>$\langle\vec b,\vec d\rangle=-2+6-4=0$ ✔</div>`,
            say: "Bước ba: làm tương tự trong mặt P phẩy. Tích hữu hướng của d và n phẩy bằng trừ hai, trừ bốn, trừ tám. Ba số này cùng chia được cho trừ hai, nên chọn b bằng một, hai, bốn cho gọn. Thử lại: tích của b với n phẩy bằng hai cộng hai trừ bốn bằng không; tích của b với d bằng trừ hai cộng sáu trừ bốn cũng bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$\langle\vec a,\vec b\rangle=4+2-20=-14$</span></div><div class="step"><b class="n">5</b><span>$\|\vec a\|=\sqrt{16+1+25}=\sqrt{42}$, $\ \|\vec b\|=\sqrt{21}$</span></div>`,
            say: "Bước bốn: tích vô hướng của a và b bằng bốn nhân một cộng một nhân hai cộng trừ năm nhân bốn, tức bốn cộng hai trừ hai mươi, bằng trừ mười bốn. Bước năm: độ dài a bằng căn bốn mươi hai, độ dài b bằng căn của một cộng bốn cộng mười sáu, bằng căn hai mươi mốt." },
          { html: R`$$\cos\varphi=\frac{|-14|}{\sqrt{42}\sqrt{21}}=\frac{14}{21\sqrt2}=\frac{\sqrt2}3$$<div class="callout">$\varphi\approx61{,}87^\circ$ ✔. Tích vô hướng âm vì $\vec a,\vec b$ tạo góc tù; góc giữa hai đường lấy góc nhọn.</div>`,
            say: "Bước sáu: cô sin bằng mười bốn chia căn bốn mươi hai nhân căn hai mươi mốt. Tích đó bằng hai mươi mốt căn hai, nên cô sin bằng hai chia ba căn hai, tức căn hai chia ba. Vậy góc khoảng sáu mươi mốt phẩy tám bảy độ, đúng như hai cách trước. Tích vô hướng âm chỉ vì hai vector a, b tạo góc tù, ta lấy góc nhọn." },
          { html: R`<div class="box sum"><span class="lbl">Vì sao Cách 1 đúng?</span>Trong mặt vuông góc với $\vec d$, có cả $\vec n,\vec n',\vec a,\vec b$. $\vec a$ là $\vec n$ quay $90^\circ$, $\vec b$ cùng phương với $\vec n'$ quay $90^\circ$. Quay cùng một góc thì góc giữa hai đường không đổi.</div>`,
            say: "Bây giờ em hiểu vì sao cách một đúng. Bốn vector n, n phẩy, a, b đều nằm trong mặt phẳng vuông góc với giao tuyến. Vector a chính là n quay đi chín mươi độ, còn b cùng phương với n phẩy quay đi chín mươi độ theo cùng chiều. Quay cả hai cùng một góc thì góc giữa chúng không đổi. Vì thế góc giữa hai pháp tuyến cho đúng góc giữa hai mặt." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc của dạng", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 $\cos$</td><td>Ch. I<br>§3.5, §4.3</td><td>≈ 1 phút</td><td>🏆 luôn</td></tr><tr><td>2 $\tan$</td><td>Ch. I<br>§3.5, §3.6</td><td>≈ 2 phút</td><td>hỏi cả giao tuyến</td></tr><tr><td>3 dựng góc</td><td>§3.6,<br>lớp 11</td><td>≈ 5 phút</td><td>để hiểu, kiểm lại</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng công thức cô sin, khoảng một phút, luôn là lựa chọn đầu tiên. Cách hai dùng công thức tang, khoảng hai phút, có lợi khi đề hỏi luôn giao tuyến vì tích hữu hướng dùng lại được. Cách ba dựng góc, khoảng năm phút, chủ yếu để hiểu bản chất hoặc khi đề yêu cầu chỉ ra góc." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này và cả dạng</span><b>Cách 1</b>. Mặt – mặt: $\cos$ với $\vec n,\vec n'$. Đường – đường: $\cos$ với $\vec v,\vec v'$. Đường – mặt: $\sin$ với $\vec v,\vec n$.</div><div class="callout">Đường cho dạng giao hai mặt ⇒ tính $\vec v=\vec n_1\times\vec n_2$ trước (Bài 14b, c).</div>`,
            say: "Kết luận: cách một, luôn luôn. Với cả dạng, em viết bảng ba dòng ra nháp trước khi thay số: mặt với mặt lấy cô sin của hai pháp tuyến, đường với đường lấy cô sin của hai chỉ phương, đường với mặt lấy sin của chỉ phương và pháp tuyến. Đường cho dạng giao hai mặt thì tính chỉ phương bằng tích hữu hướng trước, như ý b và ý c của bài mười bốn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh, thử lại, bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Tích vô hướng bằng 0</span>• Mặt – mặt, đường – đường: góc $90^\circ$.<br>• Đường – mặt: góc $0^\circ$ (đường song song hoặc nằm trong mặt).</div>`,
            say: "Mẹo thứ nhất, nhìn trước tích vô hướng. Nếu bằng không, với mặt và mặt hoặc đường và đường thì chúng vuông góc, góc chín mươi độ. Nhưng với đường và mặt thì lại ngược: chỉ phương vuông góc với pháp tuyến nghĩa là đường song song với mặt hoặc nằm trong mặt, góc bằng không độ. Đừng nhầm hai tình huống này." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử nhanh đáp số ví dụ</span>$\cos\varphi\approx0{,}47\lt0{,}5=\cos60^\circ$, nên $\varphi$ hơi lớn hơn $60^\circ$. Đáp số $61{,}87^\circ$ ✔</div>`,
            say: "Mẹo thứ hai, thử đáp số trong mười giây. Cô sin khoảng không phẩy bốn bảy, hơi nhỏ hơn không phẩy năm, là cô sin của sáu mươi độ. Cô sin càng nhỏ thì góc càng lớn, nên góc phải hơi lớn hơn sáu mươi độ. Đáp số sáu mươi mốt phẩy tám bảy độ là hợp lý." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên trị tuyệt đối ⇒ ra góc tù.<br>• Đường – mặt mà dùng $\cos$ ⇒ ra góc phụ của đáp số đúng.<br>• Đưa vế phải $3$, $4$ vào vector pháp.<br>• Máy tính đang ở chế độ radian.</div>`,
            say: "Các bẫy hay gặp. Một: quên trị tuyệt đối, ra góc tù. Hai: góc đường và mặt mà dùng cô sin, khi đó em nhận được góc phụ của đáp số đúng, trông vẫn hợp lý nên rất khó phát hiện. Ba: kéo số ở vế phải vào vector pháp tuyến, trong khi pháp tuyến chỉ gồm hệ số của x, y, z. Bốn: máy tính để chế độ radian." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ dạng 10", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ mẫu</span>$$\cos(P,P')=\frac{\sqrt2}3$$$$\widehat{(P,P')}\approx61{,}87^\circ$$</div>`,
            say: "Tóm tắt. Đáp số ví dụ mẫu: cô sin của góc giữa hai mặt phẳng bằng căn hai chia ba, góc khoảng sáu mươi mốt phẩy tám bảy độ. Ta đã kiểm chứng bằng ba con đường: công thức cô sin, công thức tang và dựng góc theo giao tuyến, cả ba cho cùng một kết quả." },
          { html: R`<div class="callout">🎯 Đề thi: <b>mặt–mặt, đường–đường: $|\cos|$; đường–mặt: $\sin$</b>. Giao hai mặt ⇒ $\vec v=\vec n_1\times\vec n_2$. Góc luôn trong $[0^\circ,90^\circ]$.</div>`,
            say: "Chiến lược thi: mặt với mặt và đường với đường lấy trị tuyệt đối cô sin, đường với mặt lấy sin. Đường là giao của hai mặt thì tính chỉ phương bằng tích hữu hướng trước. Góc luôn nằm trong đoạn không đến chín mươi độ. Em hãy xem tiếp video bài mười bốn để luyện đủ ba ý, rồi tự làm lại hai ví dụ ngắn trong video này." }
        ]}
      ]}
    ]
  };
})();
