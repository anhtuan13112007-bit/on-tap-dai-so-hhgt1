/* Video giải bài — Chương 2, e24: Bài 24 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e24"] = {
    id: "g-e24", title: "Bài 24 — giải ba hệ phương trình bằng khử Gauss, có biến tự do", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 24 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Dùng phương pháp khử Gauss giải các hệ phương trình:</div><b>a)</b>$$\begin{cases}-x_1+x_2+x_3=8\\x_1-x_2+x_3=4\\x_1+x_2-x_3=0\end{cases}$$<b>b)</b>$$\begin{cases}x_1+2x_2+x_3-x_4=4\\3x_2-x_3+x_4=3\\3x_1-x_2+2x_4=7\end{cases}$$`,
            say: "Chào em. Đây là video của bài hai mươi bốn, chương hai. Đề yêu cầu dùng phương pháp khử Gauss giải ba hệ phương trình. Hệ a là ba phương trình ba ẩn, với vế phải tám, bốn, không. Hệ b là ba phương trình bốn ẩn: x một cộng hai x hai cộng x ba trừ x bốn bằng bốn; ba x hai trừ x ba cộng x bốn bằng ba; ba x một trừ x hai cộng hai x bốn bằng bảy." },
          { html: R`<div class="box q"><span class="lbl">Hệ c)</span>$\begin{cases}x_1-x_2+x_3-x_4+5x_5=10\\-x_1+2x_2-3x_3+2x_4-x_5=-1\\x_3-x_4+x_5=2\end{cases}$</div><div class="chips"><span class="chip c1">a) 3 pt · 3 ẩn</span><span class="chip c2">b) 3 pt · 4 ẩn</span><span class="chip c3">c) 3 pt · 5 ẩn</span></div><div class="callout">Số ẩn lớn hơn số phương trình ở b), c) ⇒ sẽ có <b>biến tự do</b>.</div>`,
            say: "Hệ c là ba phương trình năm ẩn. Phương trình thứ ba chỉ chứa ba ẩn là x ba, x bốn, x năm. Thầy gạch chân: hệ a vuông, nghiệm duy nhất, đã gặp ở video dạng mười. Hệ b và hệ c có số ẩn nhiều hơn số phương trình, nên không thể có nghiệm duy nhất, và sẽ có biến tự do. Với b, c ta phải viết nghiệm tổng quát theo tham số." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 và các cách cho từng ý", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 10: giải hệ bằng khử Gauss</span><span class="chip c2">a) trùng ví dụ mẫu Dạng 10</span><span class="chip c3">b), c): hệ không vuông</span></div><div class="callout">Đề ghi rõ “<b>dùng phương pháp khử Gauss</b>” ⇒ Cách 1 là cách bắt buộc phải trình bày ở cả ba ý.</div>`,
            say: "Nhận diện. Bài thuộc dạng mười, giải hệ bằng khử Gauss. Ý a trùng đúng ví dụ mẫu của dạng mười, nên thầy làm nhanh hơn và em nên xem video dạng mười để học kỹ. Ý b và ý c là hệ không vuông, có biến tự do, nên thầy giải thật chậm. Vì đề ghi rõ dùng phương pháp khử Gauss, cách một là cách bắt buộc phải trình bày ở cả ba ý." },
          { html: R`<table class="mini"><tr><th>Ý</th><th>Cách 1</th><th>Cách 2</th></tr><tr><td>a)</td><td>Khử Gauss (Ch. II §3.5)</td><td>Cộng từng cặp (§3.3)</td></tr><tr><td>b)</td><td>Gauss, biến tự do $x_4=t$</td><td>Nghiệm riêng + thuần nhất (Ch. IV)</td></tr><tr><td>c)</td><td>Gauss, $x_4=t$, $x_5=s$</td><td>Dạng vectơ để kiểm (Ch. III–IV)</td></tr></table>`,
            say: "Mỗi ý có hai cách. Ý a: khử Gauss, và cách hai là cộng từng cặp phương trình, nhanh mà chỉ dùng được vì hệ số đẹp. Ý b: khử Gauss với biến tự do x bốn bằng t, và cách hai là nghiệm riêng cộng nghiệm của hệ thuần nhất, kiến thức ở chương bốn, cho nghiệm không còn phân số. Ý c: khử Gauss với hai biến tự do, và cách hai là viết nghiệm dạng vectơ để kiểm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Khử Gauss, biến tự do, cấu trúc tập nghiệm", scenes: [
        { title: "Lý thuyết cho cả hai cách", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5–3.6</span>Khử Gauss $(A\mid b)\to$ bậc thang, rồi thế ngược từ dưới lên. Gọi $r=\operatorname{rank}A$: các ẩn ứng với <b>cột trụ</b> giải theo $n-r$ ẩn còn lại (<b>biến tự do</b>). Số tham số $=n-r$.</div><div class="callout">Hệ $3\times4$ có $r\le3\lt4$ ⇒ <b>không bao giờ</b> có nghiệm duy nhất.</div>`,
            say: "Lý thuyết thứ nhất, chương hai, mục ba chấm năm và ba chấm sáu. Khử Gauss đưa ma trận mở rộng về bậc thang, rồi thế ngược từ dưới lên. Các ẩn ứng với cột trụ được giải theo những ẩn còn lại, gọi là biến tự do. Số tham số bằng số ẩn n trừ hạng r. Hệ ba phương trình bốn ẩn có hạng nhiều nhất là ba, nhỏ hơn bốn, nên không bao giờ có nghiệm duy nhất." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 · Ch. IV (Ker)</span>Nghiệm tổng quát của $Ax=b$ = <b>một nghiệm riêng</b> $x_p$ + <b>nghiệm tổng quát của hệ thuần nhất</b> $Ax=0$.<br>Vì $A(x_p+h)=b+0=b$. Tập nghiệm của $Ax=0$ là $\operatorname{Ker}A$, có số chiều $n-r$.</div>`,
            say: "Lý thuyết thứ hai, cho cách hai, ở mục ba chấm sáu và chương bốn. Nghiệm tổng quát của hệ A x bằng b bằng một nghiệm riêng cộng với nghiệm tổng quát của hệ thuần nhất A x bằng không. Lý do đơn giản: A nhân x p cộng h bằng b cộng không bằng b. Tập nghiệm của hệ thuần nhất gọi là hạch của A, ký hiệu Ker A, và có số chiều bằng n trừ r." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1 (khử Gauss)", title: "Hệ vuông: làm nhanh, xem video Dạng 10 để học kỹ (≈ 3 phút)", scenes: [
        { title: "Khử Gauss ý a)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập $(A\mid b)$, cộng dòng 1 vào dòng 2 và dòng 3, đổi dòng, thế ngược.</div>`,
            say: "Ý a, cách một. Ý này trùng ví dụ mẫu của dạng mười nên thầy làm nhanh. Em hãy dừng video và thử làm theo cách này trước: lập ma trận mở rộng, cộng dòng một vào dòng hai và dòng ba, đổi dòng nếu cần rồi thế ngược. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`$$\left(\begin{array}{rrr|r}-1&1&1&8\\1&-1&1&4\\1&1&-1&0\end{array}\right)\xrightarrow{D_2+D_1,\ D_3+D_1}\left(\begin{array}{rrr|r}-1&1&1&8\\0&0&2&12\\0&2&0&8\end{array}\right)$$`,
            say: "Lập ma trận mở rộng, trụ là trừ một ở góc. Dòng hai cộng dòng một: không, không, hai, gạch, mười hai. Dòng ba cộng dòng một: không, hai, không, gạch, tám. Tính từng số: một cộng trừ một bằng không, trừ một cộng một bằng không, một cộng một bằng hai, bốn cộng tám bằng mười hai; một cộng một bằng hai, trừ một cộng một bằng không, không cộng tám bằng tám." },
          { html: R`$$\left(\begin{array}{rrr|r}-1&1&1&8\\0&0&2&12\\0&2&0&8\end{array}\right)\xrightarrow{D_2\leftrightarrow D_3}\left(\begin{array}{rrr|r}-1&1&1&8\\0&2&0&8\\0&0&2&12\end{array}\right)$$<div class="callout">Ô $(2,2)=0$ ⇒ đổi dòng 2 với dòng 3 để trụ $2$.</div>`,
            say: "Ô hai hai bằng không nên không làm trụ được, ta đổi chỗ dòng hai với dòng ba. Ma trận bậc thang có ba trụ, hạng bằng ba bằng số ẩn, nên hệ có nghiệm duy nhất. Dòng ba cho hai x ba bằng mười hai, dòng hai cho hai x hai bằng tám, dòng một là trừ x một cộng x hai cộng x ba bằng tám." },
          { html: R`<div class="step"><b class="n">3</b><span>$x_3=6$, $\ x_2=4$, $\ x_1=x_2+x_3-8=4+6-8=2$.</span></div><div class="box sum"><span class="lbl">Đáp số a)</span>$(x_1,x_2,x_3)=(2,4,6)$. Thử: $-2+4+6=8$, $2-4+6=4$, $2+4-6=0$ ✔</div>`,
            say: "Thế ngược. Hai x ba bằng mười hai nên x ba bằng sáu. Hai x hai bằng tám nên x hai bằng bốn. Từ trừ x một cộng bốn cộng sáu bằng tám, ta có x một bằng bốn cộng sáu trừ tám, bằng hai. Nghiệm là hai, bốn, sáu. Thử lại: trừ hai cộng bốn cộng sáu bằng tám, hai trừ bốn cộng sáu bằng bốn, hai cộng bốn trừ sáu bằng không. Đúng cả ba." }
        ]}
      ]},
      { sec: "Ý a) — Cách 2 (cộng từng cặp)", title: "Một phút, dùng để kiểm (≈ 1 phút)", scenes: [
        { title: "Cộng từng cặp phương trình", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>(1)+(2): $2x_3=12$ ⇒ $x_3=6$. (1)+(3): $2x_2=8$ ⇒ $x_2=4$.</span></div><div class="step"><b class="n">2</b><span>(2)+(3): $2x_1=4$ ⇒ $x_1=2$.</span></div><div class="box sum">$(2,4,6)$ ✔ — trùng Cách 1.</div>`,
            say: "Cách hai, cộng từng cặp phương trình, mục ba chấm ba. Phương trình một cộng phương trình hai: x một và x hai triệt tiêu, còn hai x ba bằng mười hai, nên x ba bằng sáu. Một cộng ba: hai x hai bằng tám, x hai bằng bốn. Hai cộng ba: hai x một bằng bốn, x một bằng hai. Cũng ra hai, bốn, sáu, chỉ mất một phút. Chi tiết em xem video dạng mười." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1 (khử Gauss, biến tự do)", title: "3 phương trình, 4 ẩn: đặt x4 = t (≈ 7 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập $(A\mid b)$. Khử cột 1 và cột 2. Hạng bằng mấy? Có mấy biến tự do? Chọn ẩn nào làm tham số?</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng, khử cột một và cột hai. Rồi cho biết hạng bằng mấy, có mấy biến tự do, và chọn ẩn nào làm tham số. Gợi ý: nên chọn ẩn không ứng với cột trụ. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận mở rộng $(A\mid b)$, $A$ cỡ $3\times4$:</span></div>$$\left(\begin{array}{rrrr|r}1&2&1&-1&4\\0&3&-1&1&3\\3&-1&0&2&7\end{array}\right)$$`,
            say: "Bước một, lập ma trận mở rộng. Dòng một: một, hai, một, trừ một, gạch, bốn. Dòng hai: không, ba, trừ một, một, gạch, ba. Dòng ba: ba, trừ một, không, hai, gạch, bảy. Mỗi cột bên trái ứng với một ẩn x một đến x bốn. Trụ cột một là một ở góc, dòng hai đã có không ở cột một." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3-3D_1$: $(3-3,\ -1-6,\ 0-3,\ 2+3\mid7-12)$.</span></div>$$D_3-3D_1=(0,\ -7,\ -3,\ 5\mid-5)$$`,
            say: "Bước hai, khử cột một ở dòng ba. Dòng ba trừ ba lần dòng một. Ba trừ ba nhân một bằng không. Trừ một trừ ba nhân hai bằng trừ một trừ sáu bằng trừ bảy. Không trừ ba nhân một bằng trừ ba. Hai trừ ba nhân trừ một bằng hai cộng ba bằng năm. Vế phải bảy trừ ba nhân bốn bằng bảy trừ mười hai bằng trừ năm." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 2: trụ $3$ ở $D_2$. Tránh phân số: $3D_3+7D_2$ (nhân $D_3$ với 3 rồi cộng $7D_2$).</span></div>$$3D_3+7D_2=(0,\ 0,\ -16,\ 22\mid6)$$`,
            say: "Bước ba, khử cột hai. Trụ là ba ở dòng hai, còn số cần khử ở dòng ba là trừ bảy. Dùng dòng ba cộng bảy phần ba dòng hai thì ra phân số, nên ta nhân dòng ba với ba trước, rồi cộng bảy lần dòng hai. Trừ hai mươi mốt cộng hai mươi mốt bằng không. Trừ chín trừ bảy bằng trừ mười sáu. Mười lăm cộng bảy bằng hai mươi hai. Trừ mười lăm cộng hai mươi mốt bằng sáu." },
          { html: R`$$\left(\begin{array}{rrrr|r}1&2&1&-1&4\\0&3&-1&1&3\\0&0&-16&22&6\end{array}\right)$$<div class="box sum">Bậc thang: 3 trụ ở cột 1, 2, 3 ⇒ $r=3\lt4$ ⇒ <b>1 biến tự do</b>: ẩn ứng với cột không có trụ là $x_4$. Đặt $x_4=t$.</div>`,
            say: "Ma trận đã bậc thang với ba trụ ở cột một, cột hai, cột ba. Hạng bằng ba, số ẩn bằng bốn, nên có bốn trừ ba bằng một biến tự do. Cột bốn không có trụ, nên x bốn là biến tự do. Ta đặt x bốn bằng t, với t là số thực bất kỳ, rồi thế ngược từ dưới lên để tính x ba, x hai, x một theo t." },
          { html: R`<div class="step"><b class="n">4</b><span>Dòng 3: $-16x_3+22t=6$.</span></div>$$x_3=\frac{22t-6}{16}=\frac{11t-3}8$$`,
            say: "Dòng ba: trừ mười sáu x ba cộng hai mươi hai t bằng sáu. Chuyển vế: mười sáu x ba bằng hai mươi hai t trừ sáu. Chia cả hai vế cho mười sáu, rồi chia tử và mẫu cho hai, được x ba bằng mười một t trừ ba, tất cả chia tám." },
          { html: R`<div class="step"><b class="n">5</b><span>Dòng 2: $3x_2-x_3+t=3\Rightarrow3x_2=3+x_3-t$.</span></div>$$3x_2=\frac{24+11t-3-8t}8=\frac{21+3t}8\ \Rightarrow\ x_2=\frac{7+t}8$$`,
            say: "Dòng hai: ba x hai trừ x ba cộng t bằng ba. Chuyển vế: ba x hai bằng ba cộng x ba trừ t. Quy đồng mẫu tám: hai mươi bốn cộng mười một t trừ ba trừ tám t, tất cả chia tám, bằng hai mươi mốt cộng ba t, chia tám. Chia hai vế cho ba, ta có x hai bằng bảy cộng t, tất cả chia tám." },
          { html: R`<div class="step"><b class="n">6</b><span>Dòng 1: $x_1=4-2x_2-x_3+t$.</span></div>$$x_1=\frac{32-2(7+t)-(11t-3)+8t}8=\frac{21-5t}8$$`,
            say: "Dòng một: x một bằng bốn trừ hai x hai trừ x ba cộng t. Quy đồng mẫu tám: ba mươi hai trừ hai nhân bảy cộng t, trừ mười một t trừ ba, cộng tám t, tất cả chia tám. Ba mươi hai trừ mười bốn cộng ba bằng hai mươi mốt. Hệ số của t: trừ hai trừ mười một cộng tám bằng trừ năm. Vậy x một bằng hai mươi mốt trừ năm t, chia tám." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số b)</span>$(x_1,x_2,x_3,x_4)=\left(\dfrac{21-5t}8,\ \dfrac{7+t}8,\ \dfrac{11t-3}8,\ t\right)$, $t\in\mathbb R$.</div><div class="step"><b class="n">Kiểm</b><span>$t=1$: $(2,1,1,1)$ ⇒ $2+2+1-1=4$, $\ 3-1+1=3$, $\ 6-1+2=7$ ✔</span></div>`,
            say: "Đáp số ý b: x một bằng hai mươi mốt trừ năm t chia tám, x hai bằng bảy cộng t chia tám, x ba bằng mười một t trừ ba chia tám, x bốn bằng t, với t thuộc tập số thực, bậc tự do một. Thử với t bằng một, ta có hai, một, một, một. Phương trình một: hai cộng hai cộng một trừ một bằng bốn. Phương trình hai: ba trừ một cộng một bằng ba. Phương trình ba: sáu trừ một cộng hai bằng bảy. Đúng cả ba." }
        ]}
      ]},
      { sec: "Ý b) — Cách 2 (nghiệm riêng + thuần nhất)", title: "Tham số nguyên, không phân số (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng cùng ma trận bậc thang. Chọn $x_4=1$ để có một nghiệm riêng. Rồi cho vế phải bằng 0 và chọn $x_4$ sao cho không còn phân số.</div>`,
            say: "Ý b, cách hai: nghiệm riêng cộng nghiệm thuần nhất. Em hãy dừng video và thử làm theo cách này trước. Dùng ngay ma trận bậc thang vừa có. Chọn x bốn bằng một để được một nghiệm riêng. Rồi cho vế phải bằng không, chọn x bốn sao cho không còn phân số, để được nghiệm của hệ thuần nhất. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Nghiệm riêng: $x_4=1$. $-16x_3+22=6\Rightarrow x_3=1$; $\ 3x_2-1+1=3\Rightarrow x_2=1$; $\ x_1=4-2-1+1=2$.</span></div><div class="box sum">$x_p=(2,1,1,1)$ — thỏa hệ gốc (đã kiểm).</div>`,
            say: "Nghiệm riêng: cho x bốn bằng một. Từ dòng ba, trừ mười sáu x ba cộng hai mươi hai bằng sáu, nên x ba bằng một. Dòng hai: ba x hai trừ một cộng một bằng ba, nên x hai bằng một. Dòng một: x một bằng bốn trừ hai trừ một cộng một bằng hai. Nghiệm riêng là hai, một, một, một, và ta đã thử ở trên là thỏa hệ gốc." },
          { html: R`<div class="step"><b class="n">2</b><span>Hệ thuần nhất (vế phải $0$), cùng bậc thang: $-16x_3+22x_4=0$. Chọn $x_4=8$ ⇒ $x_3=11$.</span></div><div class="step"><b class="n">3</b><span>$3x_2-11+8=0\Rightarrow x_2=1$; $\ x_1=-2\cdot1-11+8=-5$.</span></div>`,
            say: "Nghiệm của hệ thuần nhất: cùng ma trận bậc thang nhưng vế phải bằng không. Dòng ba: trừ mười sáu x ba cộng hai mươi hai x bốn bằng không. Chọn x bốn bằng tám cho x ba bằng mười một, không có phân số. Dòng hai: ba x hai trừ mười một cộng tám bằng không, nên x hai bằng một. Dòng một: x một bằng trừ hai nhân một trừ mười một cộng tám, bằng trừ năm." },
          { html: R`<div class="box thm"><span class="lbl">Kiểm hệ thuần nhất với $h=(-5,1,11,8)$</span>$-5+2+11-8=0$ ✔ · $3-11+8=0$ ✔ · $-15-1+16=0$ ✔</div><div class="box sum"><span class="lbl">Đáp số b) — dạng khác</span>$x=(2,1,1,1)+s\,(-5,1,11,8)$, $s\in\mathbb R$.</div>`,
            say: "Kiểm vectơ chỉ phương vào hệ thuần nhất. Phương trình một: trừ năm cộng hai cộng mười một trừ tám bằng không. Phương trình hai: ba trừ mười một cộng tám bằng không. Phương trình ba: trừ mười lăm trừ một cộng mười sáu bằng không. Vậy nghiệm tổng quát là hai, một, một, một, cộng s nhân trừ năm, một, mười một, tám, với s tùy ý. Cùng tập nghiệm với cách một." },
          { html: R`<div class="callout">Liên hệ với Cách 1: $t=1+8s$. Thật vậy $x_1=\dfrac{21-5(1+8s)}8=2-5s$ ✔, $x_3=\dfrac{11(1+8s)-3}8=1+11s$ ✔. Hai đáp án <b>khác hình thức, cùng tập nghiệm</b>.</div>`,
            say: "Hai đáp án có khác nhau không? Không, chỉ khác tham số. Đặt t bằng một cộng tám s. Khi đó x một ở cách một bằng hai mươi mốt trừ năm nhân một cộng tám s, chia tám, bằng hai trừ năm s, khớp với cách hai. X ba bằng mười một nhân một cộng tám s trừ ba, chia tám, bằng một cộng mười một s, cũng khớp. Hai dạng nghiệm khác hình thức nhưng cùng tập nghiệm." }
        ]}
      ]},

      /* ================= Ý C — CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1 (khử Gauss, hai biến tự do)", title: "3 phương trình, 5 ẩn: đặt x4 = t, x5 = s (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Nhìn ma trận mở rộng: dòng 3 đã có hai số 0 đầu. Chỉ cần một phép biến đổi? Có mấy biến tự do?</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này trước. Nhìn ma trận mở rộng, dòng ba đã có hai số không đứng đầu. Em thử xem chỉ cần mấy phép biến đổi để ra bậc thang, và có mấy biến tự do. Vì ma trận có sáu cột nên thầy chỉ ghi từng dòng. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Ba dòng của $(A\mid b)$:</span></div>$$D_1=(1,\ -1,\ 1,\ -1,\ 5\mid10)$$$$D_2=(-1,\ 2,\ -3,\ 2,\ -1\mid-1)$$$$D_3=(0,\ 0,\ 1,\ -1,\ 1\mid2)$$`,
            say: "Ba dòng của ma trận mở rộng. Dòng một: một, trừ một, một, trừ một, năm, gạch, mười. Dòng hai: trừ một, hai, trừ ba, hai, trừ một, gạch, trừ một. Dòng ba: không, không, một, trừ một, một, gạch, hai. Trụ cột một là một ở dòng một. Dòng ba đã có không ở cột một, chỉ cần khử số trừ một ở dòng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2+D_1$: $(-1+1,\ 2-1,\ -3+1,\ 2-1,\ -1+5\mid-1+10)$.</span></div>$$D_2+D_1=(0,\ 1,\ -2,\ 1,\ 4\mid9)$$`,
            say: "Cộng dòng một vào dòng hai. Trừ một cộng một bằng không. Hai trừ một bằng một. Trừ ba cộng một bằng trừ hai. Hai trừ một bằng một. Trừ một cộng năm bằng bốn. Vế phải trừ một cộng mười bằng chín. Dòng hai mới là không, một, trừ hai, một, bốn, gạch, chín." },
          { html: R`<div class="box sum"><span class="lbl">Đã bậc thang</span>$D_1$: trụ cột 1 · $D_2$: trụ cột 2 · $D_3$: trụ cột 3. $r=3\lt5$ ⇒ $5-3=2$ biến tự do: $x_4=t$, $x_5=s$ (hai cột không có trụ).</div>`,
            say: "Chỉ một phép biến đổi mà đã bậc thang. Dòng một có trụ ở cột một, dòng hai có trụ ở cột hai, dòng ba có trụ ở cột ba, trụ lùi dần sang phải. Hạng bằng ba, số ẩn bằng năm, nên có năm trừ ba bằng hai biến tự do. Hai cột không có trụ là cột bốn và cột năm, nên ta đặt x bốn bằng t, x năm bằng s." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng 3: $x_3-t+s=2$.</span></div>$$x_3=2+t-s$$`,
            say: "Thế ngược từ dòng ba, vì dòng ba chỉ có một ẩn là x ba cùng hai biến tự do. X ba trừ x bốn cộng x năm bằng hai, tức là x ba trừ t cộng s bằng hai. Chuyển vế: x ba bằng hai cộng t trừ s." },
          { html: R`<div class="step"><b class="n">4</b><span>Dòng 2: $x_2-2x_3+t+4s=9\Rightarrow x_2=9+2x_3-t-4s$.</span></div>$$x_2=9+4+2t-2s-t-4s=13+t-6s$$`,
            say: "Dòng hai: x hai trừ hai x ba cộng x bốn cộng bốn x năm bằng chín. Chuyển vế: x hai bằng chín cộng hai x ba trừ t trừ bốn s. Thay x ba bằng hai cộng t trừ s: chín cộng bốn cộng hai t trừ hai s trừ t trừ bốn s. Gộp lại: mười ba cộng t trừ sáu s." },
          { html: R`<div class="step"><b class="n">5</b><span>Dòng 1: $x_1=10+x_2-x_3+t-5s$.</span></div>$$x_1=10+(13+t-6s)-(2+t-s)+t-5s=21+t-10s$$`,
            say: "Dòng một: x một trừ x hai cộng x ba trừ x bốn cộng năm x năm bằng mười. Chuyển vế: x một bằng mười cộng x hai trừ x ba cộng t trừ năm s. Thế x hai, x ba vào: mười cộng mười ba trừ hai bằng hai mươi mốt. Hệ số của t: một trừ một cộng một bằng một. Hệ số của s: trừ sáu cộng một trừ năm bằng trừ mười. Vậy x một bằng hai mươi mốt cộng t trừ mười s." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số c)</span>$(x_1,\dots,x_5)=(21+t-10s,\ 13+t-6s,\ 2+t-s,\ t,\ s)$, $t,s\in\mathbb R$.</div><div class="step"><b class="n">Kiểm</b><span>$t=s=0$: $(21,13,2,0,0)$ ⇒ $21-13+2=10$, $\ -21+26-6=-1$, $\ 2=2$ ✔</span></div>`,
            say: "Đáp số ý c: x một bằng hai mươi mốt cộng t trừ mười s, x hai bằng mười ba cộng t trừ sáu s, x ba bằng hai cộng t trừ s, x bốn bằng t, x năm bằng s, bậc tự do hai. Thử với t bằng không, s bằng không: hai mươi mốt trừ mười ba cộng hai bằng mười; trừ hai mươi mốt cộng hai mươi sáu trừ sáu bằng trừ một; và hai bằng hai. Đúng cả ba phương trình." }
        ]}
      ]},
      { sec: "Ý c) — Cách 2 (dạng vectơ)", title: "Tách theo tham số để kiểm (≈ 2 phút)", scenes: [
        { title: "Viết dạng vectơ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tách nghiệm thành: phần không chứa tham số + $t\cdot$(vectơ) + $s\cdot$(vectơ). Mỗi vectơ chỉ phương phải thỏa hệ <b>thuần nhất</b>.</div>`,
            say: "Ý c, cách hai, dạng vectơ. Em hãy dừng video và thử làm theo cách này trước. Tách nghiệm thành ba phần: phần không chứa tham số, cộng t nhân một vectơ, cộng s nhân một vectơ. Rồi kiểm mỗi vectơ chỉ phương có thỏa hệ thuần nhất không. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$x=(21,13,2,0,0)+t\,(1,1,1,1,0)+s\,(-10,-6,-1,0,1)$$<div class="callout">Nghiệm riêng ($t=s=0$) và <b>hai vectơ chỉ phương</b> — một mặt phẳng nghiệm, số chiều $n-r=2$.</div>`,
            say: "Gom theo tham số. Phần không có tham số là hai mươi mốt, mười ba, hai, không, không, chính là nghiệm riêng. Hệ số của t là một, một, một, một, không. Hệ số của s là trừ mười, trừ sáu, trừ một, không, một. Vậy tập nghiệm là mặt phẳng đi qua nghiệm riêng, sinh bởi hai vectơ chỉ phương, đúng bằng số chiều n trừ r bằng hai." },
          { html: R`<div class="step"><b class="n">1</b><span>$u=(1,1,1,1,0)$ vào vế trái: $1-1+1-1=0$; $\ -1+2-3+2=0$; $\ 1-1=0$ ✔</span></div><div class="step"><b class="n">2</b><span>$v=(-10,-6,-1,0,1)$: $-10+6-1+5=0$; $\ 10-12+3-1=0$; $\ -1+1=0$ ✔</span></div>`,
            say: "Kiểm vectơ u bằng một, một, một, một, không vào ba vế trái. Phương trình một: một trừ một cộng một trừ một bằng không. Phương trình hai: trừ một cộng hai trừ ba cộng hai bằng không. Phương trình ba: một trừ một bằng không. Kiểm vectơ v bằng trừ mười, trừ sáu, trừ một, không, một. Phương trình một: trừ mười cộng sáu trừ một cộng năm bằng không. Phương trình hai: mười trừ mười hai cộng ba trừ một bằng không. Phương trình ba: trừ một cộng một bằng không. Đúng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Ý</th><th>Cách 1: Gauss</th><th>Cách 2</th><th>Nên chọn</th></tr><tr><td>a)</td><td>≈ 4 ph</td><td>cộng cặp ≈ 1 ph</td><td>Gauss; cộng cặp để kiểm</td></tr><tr><td>b)</td><td>≈ 7 ph</td><td>riêng + thuần nhất ≈ 3 ph</td><td>Gauss; Cách 2 để kiểm</td></tr><tr><td>c)</td><td>≈ 5 ph</td><td>dạng vectơ ≈ 2 ph</td><td>Gauss; vectơ để kiểm</td></tr></table>`,
            say: "So sánh. Ý a: khử Gauss mất khoảng bốn phút, cộng từng cặp chỉ một phút. Ý b: khử Gauss khoảng bảy phút vì nhiều phân số, cách nghiệm riêng cộng nghiệm thuần nhất chỉ khoảng ba phút. Ý c: khử Gauss khoảng năm phút nhờ chỉ cần một phép biến đổi, dạng vectơ khoảng hai phút. Cách hai luôn nhanh hơn, nhưng đề yêu cầu cụ thể là khử Gauss." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cách nên chọn</span>Đề bắt “khử Gauss” ⇒ <b>trình bày Cách 1 cả ba ý</b>. Chọn biến tự do là các ẩn <b>không ứng với trụ</b>. Dùng Cách 2 để <b>kiểm</b>: nghiệm riêng thỏa hệ, các vectơ chỉ phương thỏa hệ thuần nhất.</div>`,
            say: "Cách nên chọn khi thi. Đề bắt dùng khử Gauss nên em trình bày cách một cho cả ba ý để lấy điểm. Chọn biến tự do là các ẩn không ứng với trụ, đó là cách làm chuẩn của giáo trình. Cách hai em dùng để kiểm: nghiệm riêng phải thỏa hệ gốc, và mỗi vectơ chỉ phương phải thỏa hệ thuần nhất. Kiểm kiểu này nhanh hơn thế ngược lại cả bài." },
          { html: R`<div class="callout">🎯 Quy tắc chung: <b>hệ không vuông</b> ⇒ Gauss, đặt tham số cho các ẩn không có trụ, đọc nghiệm dạng <b>riêng + thuần nhất</b>. Số tham số $=n-\operatorname{rank}A$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Hệ không vuông thì khử Gauss, đặt tham số cho các ẩn không có trụ, rồi đọc nghiệm dưới dạng nghiệm riêng cộng nghiệm thuần nhất để kiểm. Số tham số luôn bằng số ẩn trừ hạng của A. Nếu trong quá trình khử xuất hiện dòng không với vế phải khác không, hệ vô nghiệm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Đoán trước số tham số</span>$n-\operatorname{rank}A$: b) $4-3=1$, c) $5-3=2$. Ba phương trình độc lập, số ẩn nhiều hơn ⇒ tham số $=$ số ẩn $-3$.</div><div class="callout">Đếm tham số trước khi làm ⇒ biết ngay bao giờ đã xong.</div>`,
            say: "Mẹo thứ nhất: đoán trước số tham số. Ý b có bốn ẩn, hạng ba, nên một tham số. Ý c có năm ẩn, hạng ba, nên hai tham số. Khi em đếm được số tham số trước, em biết khi nào đáp số đã đủ. Nếu đáp số của em có ít hoặc nhiều tham số hơn, chắc chắn đã sai ở đâu đó." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử nhanh 10 giây</span>b) $t=1$ ⇒ $(2,1,1,1)$: $4$, $3$, $7$ ✔.<br>c) $t=s=0$ ⇒ $(21,13,2,0,0)$: $10$, $-1$, $2$ ✔.<br>Thử thêm một giá trị khác của tham số để chắc.</div>`,
            say: "Mẹo thứ hai: thử nhanh trong mười giây. Ý b, cho t bằng một ra hai, một, một, một, thế vào được bốn, ba, bảy, đúng. Ý c, cho t và s bằng không ra hai mươi mốt, mười ba, hai, không, không, thế vào được mười, trừ một, hai, đúng. Để chắc hơn, em thử thêm một giá trị khác của tham số, vì sai ở hệ số của tham số chỉ lộ ra khi tham số khác không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chọn $x_3$ làm biến tự do ở b) vẫn đúng nhưng ra phân số khó kiểm. Đáp án khác hình thức vẫn được điểm nếu đúng.<br>• Quên làm phép biến đổi cả cột $b$.<br>• Thế ngược sai dấu.<br>• Quên ghi $t,s\in\mathbb R$.</div>`,
            say: "Các bẫy hay gặp. Một: ở ý b, em chọn x ba làm biến tự do vẫn đúng, nhưng sẽ ra phân số khó kiểm, và đáp án khác hình thức vẫn được điểm nếu đúng. Hai: quên biến đổi cả cột vế phải. Ba: thế ngược sai dấu khi chuyển vế. Bốn: quên ghi tham số t, s thuộc tập số thực, đây là phần thiếu điểm rất hay gặp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 24", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $(2,4,6)$.<br>b) $\left(\frac{21-5t}8,\ \frac{7+t}8,\ \frac{11t-3}8,\ t\right)$, $t\in\mathbb R$.<br>c) $(21+t-10s,\ 13+t-6s,\ 2+t-s,\ t,\ s)$, $t,s\in\mathbb R$.</div>`,
            say: "Tóm tắt bài hai mươi bốn. Ý a: nghiệm duy nhất hai, bốn, sáu. Ý b: một tham số, x một bằng hai mươi mốt trừ năm t chia tám, x hai bằng bảy cộng t chia tám, x ba bằng mười một t trừ ba chia tám, x bốn bằng t. Ý c: hai tham số t và s, nghiệm là hai mươi mốt cộng t trừ mười s, mười ba cộng t trừ sáu s, hai cộng t trừ s, t, s." },
          { html: R`<div class="callout">🎯 Nhớ: <b>lập $(A\mid b)$ → khử Gauss → biến tự do là ẩn không có trụ → thế ngược → thử lại</b>. Tập nghiệm = nghiệm riêng + $\operatorname{Ker}A$ ($n-r$ chiều).</div>`,
            say: "Điều cần nhớ: lập ma trận mở rộng, khử Gauss, biến tự do là các ẩn không có trụ, thế ngược, rồi thử lại. Tập nghiệm của hệ bằng nghiệm riêng cộng với hạch của A, và hạch có số chiều bằng n trừ r. Em hãy tự làm lại ý b không xem video, rồi so đáp số, và thử đổi biến tự do sang x ba để thấy tập nghiệm không đổi." }
        ]}
      ]}
    ]
  };
})();
