/* Video giải bài — Chương 0, d4: Dạng 4 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d4"] = {
    id: "g-d4", title: "Dạng 4 — Giải phương trình zⁿ = w: căn bậc n, phân tích nhân tử và phép quay", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 4 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Giải phương trình $z^3+1=0$.</div>`,
            say: "Chào em. Đây là video về dạng bốn của chương không: giải phương trình z mũ n bằng w, hay còn gọi là tính căn bậc n của số phức. Ví dụ mẫu là phương trình z mũ ba cộng một bằng không, cũng là câu đầu của bài ba trong giáo trình. Đề ngắn, nhưng có nhiều cách làm rất đáng học." },
          { html: R`<div class="chips"><span class="chip c1">$z^3=-1$</span><span class="chip c2">ẩn $z\in\mathbb C$</span><span class="chip c3">bậc 3 ⇒ <b>3 nghiệm</b></span></div><div class="callout">Trên $\mathbb C$, $z^n=w\neq0$ có đúng $n$ nghiệm phân biệt.</div>`,
            say: "Gạch chân ba điều. Một: phương trình viết lại được thành z mũ ba bằng trừ một. Hai: ẩn z chạy trên tập số phức, không chỉ số thực. Ba: bậc ba nên phải có đúng ba nghiệm. Nếu em chỉ viết z bằng trừ một rồi dừng thì sẽ mất gần hết điểm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra dạng 4", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 4 — khi nào nhận ra?</span>Phương trình $z^n=w$, hoặc cần tính $\sqrt[n]{w}$.</div><div class="step"><b class="n">1</b><span>$w=r(\cos\varphi+i\sin\varphi)$.</span></div><div class="step"><b class="n">2</b><span>$z_k$: modul $\sqrt[n]r$, góc $\frac{\varphi+2k\pi}n$, $k=0,\dots,n-1$.</span></div>`,
            say: "Khi nào nhận ra dạng này? Khi thấy phương trình z mũ n bằng một số w đã cho, hoặc đề bảo tính căn bậc n của số phức. Các bước chung: bước một, viết w dưới dạng lượng giác, tìm modul r và góc phi. Bước hai, mỗi nghiệm có modul là căn bậc n của r, góc bằng phi cộng hai k pi, tất cả chia n, với k chạy từ không đến n trừ một." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: công thức căn bậc $n$ — §2.5</span></div><div class="chips"><span class="chip c2">Cách 2: phân tích nhân tử — §3.5, §3.8</span></div><div class="chips"><span class="chip c3">Cách 3: một nghiệm rồi quay — §2.5</span></div>`,
            say: "Ví dụ này có ba cách. Cách một, công thức căn bậc n ở mục hai chấm năm, dùng được cho mọi bài. Cách hai, phân tích z mũ ba cộng một thành nhân tử, dùng lý thuyết đa thức ở mục ba chấm năm và ba chấm tám. Cách ba, tìm được một nghiệm rồi quay nó đi để ra các nghiệm còn lại." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công thức căn, căn đơn vị, đa thức", scenes: [
        { title: "Công thức căn bậc n (§2.5)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5 — cho Cách 1</span>$w=r(\cos\varphi+i\sin\varphi)\neq0$ có đúng $n$ căn bậc $n$:</div>$$z_k=\sqrt[n]r\left(\cos\theta_k+i\sin\theta_k\right)$$$$\theta_k=\frac{\varphi+2k\pi}n,\ k=0,\dots,n-1$$`,
            say: "Lý thuyết thứ nhất, mục hai chấm năm. Số w khác không có đúng n căn bậc n phân biệt. Căn thứ k có modul là căn bậc n của r, là căn thực dương, và góc bằng phi cộng hai k pi, chia n. Để ý phải chia cả phi lẫn hai k pi cho n. Giá trị k chỉ cần lấy từ không đến n trừ một, sau đó các góc lặp lại." },
          { html: R`<div class="callout">Các $z_k$ là $n$ đỉnh của một <b>đa giác đều</b> nội tiếp đường tròn bán kính $\sqrt[n]r$, hai đỉnh kề lệch nhau $\frac{2\pi}n$.</div>`,
            say: "Về hình học, các nghiệm là n đỉnh của một đa giác đều tâm gốc tọa độ, bán kính bằng căn bậc n của r. Đỉnh đầu tiên ở góc phi chia n, mỗi đỉnh tiếp theo quay thêm hai pi chia n. Vì vậy em chỉ cần tính nghiệm đầu tiên, các nghiệm sau cộng dần góc là xong." },
          { html: R`<div class="box def"><span class="lbl">§2.5 — cho Cách 3</span>Căn bậc 3 của đơn vị: $1,\ j,\ j^2$, với $j=-\frac12+i\frac{\sqrt3}2$, $j^3=1$.</div><div class="callout">Nếu $z_0^3=w$ thì $(z_0j)^3=z_0^3j^3=w$.</div>`,
            say: "Lý thuyết cho cách ba. Các căn bậc ba của một là một, j, và j bình phương, trong đó j bằng trừ một phần hai cộng căn ba chia hai i. Vì j mũ ba bằng một nên nếu z không là một nghiệm của z mũ ba bằng w, thì z không nhân j cũng là nghiệm. Đó là ý tưởng quay." },
          { html: R`<div class="box thm"><span class="lbl">§3.5, §3.8 — cho Cách 2</span>$z_0$ là nghiệm thì $P(z)$ chia hết cho $z-z_0$.</div>$$a^3+b^3=(a+b)(a^2-ab+b^2)$$<div class="callout">Tam thức bậc hai: $z=\frac{-B\pm\sqrt\Delta}{2A}$, với $\Delta\lt0$ thì $\sqrt\Delta=i\sqrt{|\Delta|}$.</div>`,
            say: "Lý thuyết cho cách hai. Theo mục ba chấm năm, nếu z không là nghiệm thì đa thức chia hết cho z trừ z không. Với tổng hai lập phương ta có ngay hằng đẳng thức a cộng b, nhân a bình trừ a b cộng b bình. Phần còn lại là tam thức bậc hai, đen ta âm thì căn của đen ta là i nhân căn của trị tuyệt đối đen ta." }
        ]}
      ]},

      /* ================= LUYỆN CẢ DẠNG ================= */
      { sec: "Luyện cả dạng — căn bậc hai đại số", title: "Ví dụ phụ: căn bậc hai của 3 + 4i", scenes: [
        { title: "Giải hệ ba phương trình", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm căn bậc hai của $3+4i$ dưới dạng $x+iy$, không dùng lượng giác.</div>`,
            say: "Trước ví dụ chính, ta luyện một kỹ thuật quan trọng của dạng này: căn bậc hai dạng đại số. Góc của ba cộng bốn i không đẹp, nên công thức lượng giác ra số khó đọc. Em hãy dừng video và thử làm theo cách này trước: đặt căn bằng x cộng i y rồi giải hệ.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$(x+iy)^2=x^2-y^2+2xyi=3+4i$</span></div>$$x^2-y^2=3$$$$2xy=4$$`,
            say: "Bước một, bình phương: x cộng i y tất cả bình phương bằng x bình trừ y bình cộng hai x y i. Cho bằng ba cộng bốn i. Hai số phức bằng nhau khi phần thực bằng nhau và phần ảo bằng nhau, mục hai chấm một. Vậy x bình trừ y bình bằng ba, và hai x y bằng bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy modul hai vế: $x^2+y^2=|3+4i|=5$.</span></div><div class="callout">Phương trình này là chiếc chìa khóa: cộng, trừ với (1) là xong.</div>`,
            say: "Bước hai, mẹo quan trọng: lấy modul hai vế. Modul của bình phương bằng x bình cộng y bình, còn modul của ba cộng bốn i bằng căn của chín cộng mười sáu, bằng năm. Vậy x bình cộng y bình bằng năm. Phương trình này giúp ta khỏi phải giải phương trình trùng phương." },
          { html: R`$$x^2=\frac{5+3}2=4,\quad y^2=\frac{5-3}2=1$$<div class="callout">$2xy=4>0$ ⇒ $x,y$ <b>cùng dấu</b>.</div>$$\sqrt{3+4i}=\pm(2+i)$$`,
            say: "Cộng phương trình một và phương trình modul: hai x bình bằng tám, x bình bằng bốn. Trừ cho nhau: hai y bình bằng hai, y bình bằng một. Vì hai x y bằng bốn, là số dương, nên x và y cùng dấu. Vậy căn bậc hai là cộng trừ của hai cộng i. Thử lại: hai cộng i bình phương bằng bốn cộng bốn i trừ một, bằng ba cộng bốn i." },
          { html: R`<div class="box ex"><span class="lbl">Đối chiếu</span>$3-4i$: $2xy=-4\lt0$ ⇒ trái dấu ⇒ $\pm(2-i)$.</div><div class="box warn"><span class="lbl">Nhớ</span>Căn bậc hai của số phức có <b>hai</b> giá trị đối nhau.</div>`,
            say: "Nếu đổi thành ba trừ bốn i thì x bình và y bình vẫn như cũ, nhưng hai x y bằng trừ bốn là số âm, nên x và y trái dấu, kết quả là cộng trừ của hai trừ i. Dấu của phần ảo quyết định việc ghép dấu. Và luôn nhớ có hai giá trị đối nhau, phải viết dấu cộng trừ." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Công thức căn bậc n", title: "Cách vạn năng (≈ 2 phút)", scenes: [
        { title: "Giải ví dụ mẫu", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết $-1$ dạng lượng giác, áp dụng công thức với $n=3$, $k=0,1,2$.</div>`,
            say: "Cách một, công thức căn bậc n. Em hãy dừng video và thử làm theo cách này trước. Viết trừ một dưới dạng lượng giác, áp dụng công thức với n bằng ba, lấy k bằng không, một, hai, rồi đổi ra dạng đại số. Xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$-1$ nằm trên trục thực, phần âm:</span></div>$$r=1,\ \varphi=\pi$$$$-1=\cos\pi+i\sin\pi$$`,
            say: "Bước một, chuyển vế được z mũ ba bằng trừ một. Số trừ một nằm trên trục thực, phía âm, nên modul bằng một, góc bằng pi. Viết trừ một bằng cô sin pi cộng i sin pi. Góc pi là giá trị chính, không lấy trừ pi." },
          { html: R`<div class="step"><b class="n">2</b><span>$\sqrt[3]1=1$, góc:</span></div>$$\theta_k=\frac{\pi+2k\pi}3$$$$\theta_0=\tfrac\pi3,\ \theta_1=\pi,\ \theta_2=\tfrac{5\pi}3$$`,
            say: "Bước hai, áp công thức. Căn bậc ba của một bằng một. Góc bằng pi cộng hai k pi, chia ba. Với k bằng không được pi trên ba. Với k bằng một được ba pi chia ba, bằng pi. Với k bằng hai được năm pi chia ba. Ba góc lần lượt cách nhau đúng hai pi trên ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$k=0$:</span></div>$$z_0=\cos\tfrac\pi3+i\sin\tfrac\pi3=\tfrac12+i\tfrac{\sqrt3}2$$<div class="step"><b class="n">4</b><span>$k=1$:</span></div>$$z_1=\cos\pi+i\sin\pi=-1$$`,
            say: "Bước ba, k bằng không: z không bằng cô sin pi trên ba cộng i sin pi trên ba, tức một phần hai cộng căn ba chia hai i. Bước bốn, k bằng một: z một bằng cô sin pi cộng i sin pi, bằng trừ một. Đây chính là nghiệm thực, nghiệm mà ai cũng nhìn ra." },
          { html: R`<div class="step"><b class="n">5</b><span>$k=2$: $\frac{5\pi}3$ ở góc IV.</span></div>$$z_2=\tfrac12-i\tfrac{\sqrt3}2$$<div class="callout">$z_2=\overline{z_0}$: vế phải thực ⇒ nghiệm đi theo cặp liên hợp.</div>`,
            say: "Bước năm, k bằng hai: góc năm pi chia ba nằm ở góc phần tư thứ tư, cô sin bằng một phần hai, sin bằng trừ căn ba chia hai. z hai bằng một phần hai trừ căn ba chia hai i. Đó là liên hợp của z không. Vì phương trình có hệ số thực nên các nghiệm ảo đi theo cặp liên hợp." },
          { html: R`<div class="box ex"><span class="lbl">Kết luận</span>$$z\in\left\{-1;\ \tfrac12\pm i\tfrac{\sqrt3}2\right\}$$</div>`,
            say: "Kết luận: phương trình có ba nghiệm là trừ một, một phần hai cộng căn ba chia hai i, và một phần hai trừ căn ba chia hai i. Ba nghiệm là ba đỉnh của một tam giác đều nội tiếp đường tròn đơn vị. Cách này mất khoảng hai phút và dùng được cho mọi n." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Phân tích nhân tử", title: "Hằng đẳng thức a³ + b³ (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Phân tích $z^3+1$ thành nhân tử bậc 1 và bậc 2.</div>`,
            say: "Cách hai, phân tích nhân tử. Em hãy dừng video và thử làm theo cách này trước. Dùng hằng đẳng thức tổng hai lập phương để tách đa thức, rồi giải từng nhân tử. Em sẽ thấy cách này rất nhanh.", wait: 60 },
          { html: R`$$z^3+1=(z+1)(z^2-z+1)$$<div class="callout">Tích bằng $0$ ⇔ một trong hai thừa số bằng $0$ ($\mathbb C$ là trường).</div>`,
            say: "Bước một, z mũ ba cộng một mũ ba bằng z cộng một, nhân z bình trừ z cộng một. Một tích bằng không khi và chỉ khi có ít nhất một thừa số bằng không, vì số phức lập thành một trường, không có ước của không. Vậy hoặc z cộng một bằng không, hoặc tam thức bằng không." },
          { html: R`<div class="step"><b class="n">1</b><span>$z+1=0$ ⇒ $z=-1$.</span></div><div class="step"><b class="n">2</b><span>$z^2-z+1=0$: $\Delta=1-4=-3$.</span></div>$$\sqrt\Delta=\pm i\sqrt3$$$$z=\frac{1\pm i\sqrt3}2$$`,
            say: "Thừa số thứ nhất cho z bằng trừ một. Thừa số thứ hai: đen ta bằng một trừ bốn, bằng trừ ba. Căn bậc hai của trừ ba là cộng trừ i căn ba. Theo công thức nghiệm, z bằng một cộng trừ i căn ba, tất cả chia hai. Ba nghiệm khớp hoàn toàn với cách một." },
          { html: R`<div class="box ex"><span class="lbl">Thử (Viète)</span>Tổng ba nghiệm:</div>$$-1+\tfrac12+\tfrac12=0$$<div class="callout">Phương trình không có số hạng $z^2$ ⇒ tổng nghiệm $=0$.</div>`,
            say: "Thử lại bằng định lý Viète ở mục ba chấm sáu. Phương trình z mũ ba cộng một không có số hạng z bình, nên tổng ba nghiệm bằng không. Trừ một cộng một phần hai cộng một phần hai bằng không, phần ảo triệt tiêu. Đáp số đúng. Cách hai chỉ mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Một nghiệm rồi quay", title: "Nhân với căn bậc 3 của đơn vị (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Thấy ngay $z_0=-1$. Hãy nhân nó với $1,j,j^2$.</div>`,
            say: "Cách ba, một nghiệm rồi quay. Em hãy dừng video và thử làm theo cách này trước. Nhẩm được ngay một nghiệm, rồi nhân nghiệm đó với ba căn bậc ba của đơn vị để ra ba nghiệm.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$z_0=-1$ vì $(-1)^3=-1$ ✔.</span></div><div class="step"><b class="n">2</b><span>Nghiệm còn lại: $-j$, $-j^2$.</span></div>$$j^2=-\tfrac12-i\tfrac{\sqrt3}2$$`,
            say: "Bước một, trừ một mũ ba bằng trừ một, nên z không bằng trừ một là một nghiệm. Bước hai, nhân z không với một, j và j bình phương. Ta đã biết j bằng trừ một phần hai cộng căn ba chia hai i. Còn j bình phương bằng liên hợp của j, tức trừ một phần hai trừ căn ba chia hai i." },
          { html: R`$$-j=\tfrac12-i\tfrac{\sqrt3}2$$$$-j^2=\tfrac12+i\tfrac{\sqrt3}2$$<div class="callout">Ba nghiệm: $-1,\ -j,\ -j^2$ — đúng đáp số.</div>`,
            say: "Trừ một nhân j bằng một phần hai trừ căn ba chia hai i. Trừ một nhân j bình phương bằng một phần hai cộng căn ba chia hai i. Cộng thêm chính trừ một, ta có đủ ba nghiệm. Về hình học, nhân với j là quay một góc hai pi trên ba quanh gốc tọa độ." },
          { html: R`<div class="box def"><span class="lbl">Dùng cho bài khác</span>$z^n=w$: tìm một nghiệm $z_0$ ⇒ mọi nghiệm là $z_0\,\omega^k$, với $\omega$ góc $\frac{2\pi}n$.</div>`,
            say: "Ý tưởng này tổng quát cho z mũ n bằng w: chỉ cần tìm một nghiệm z không, các nghiệm còn lại là z không nhân omega mũ k, với omega là căn bậc n của đơn vị có góc hai pi chia n, k từ một đến n trừ một. Rất tiện khi một nghiệm nhìn ra ngay, ví dụ z mũ bốn bằng mười sáu." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Mục</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Công thức</td><td>2.5</td><td>2 phút</td><td>mọi bài</td></tr><tr><td>2. Phân tích</td><td>3.5</td><td>1 phút</td><td>$n=3,4,6$</td></tr><tr><td>3. Quay</td><td>2.5</td><td>1 phút</td><td>thấy 1 nghiệm</td></tr></table>`,
            say: "Chọn cách nào? Công thức căn bậc n mất khoảng hai phút và dùng được cho mọi bài. Phân tích nhân tử mất khoảng một phút, hợp khi n bằng ba, bốn, sáu và vế phải là số thực. Quay một nghiệm cũng khoảng một phút, khi em nhẩm được ngay một nghiệm." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn: Cách 2</span>Quy tắc: $n=3,4,6$, vế phải thực ⇒ phân tích hoặc quay.<br>Vế phải phức, hoặc $n$ khác ⇒ <b>công thức</b> (Cách 1).</div>`,
            say: "Kết luận: với bài này chọn cách hai, vì chỉ một phút. Quy tắc chung: n bằng ba, bốn, sáu và vế phải là số thực thì phân tích nhân tử hoặc quay. Còn vế phải là số phức, hoặc n là số khác, thì dùng công thức căn bậc n, không cần suy nghĩ, chắc chắn ra đủ nghiệm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 10 giây</span>Tổng $n$ nghiệm của $z^n=w$ ($n\ge2$) bằng $0$.</div><div class="box def"><span class="lbl">Căn bậc 2</span>$x^2-y^2=a$, $2xy=b$, $x^2+y^2=|w|$. Dấu của $b$: cùng dấu hay trái dấu.</div>`,
            say: "Mẹo một: thử lại mười giây, tổng n nghiệm của z mũ n bằng w luôn bằng không khi n từ hai trở lên. Mẹo hai: với căn bậc hai dạng đại số, dùng ba phương trình gồm hiệu hai bình phương, hai x y, và tổng hai bình phương. Dấu của phần ảo cho biết x và y cùng dấu hay trái dấu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chỉ ghi $z=-1$ rồi dừng.<br>• Quên chia $2k\pi$ cho $n$.<br>• Quên khai căn modul: $|z|=\sqrt[n]r$.</div>`,
            say: "Ba bẫy. Một: chỉ ghi nghiệm thực rồi dừng, trong khi trên số phức phải có đủ n nghiệm. Hai: quên chia cả hai k pi cho n, khi đó các nghiệm trùng nhau. Ba: quên khai căn modul, nhất là khi modul của w khác một. Kiểm tra cuối cùng: đếm đủ n nghiệm phân biệt chưa." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $z^n=w$: viết $w$ dạng lượng giác.<br>② Đủ $n$ nghiệm, là đỉnh đa giác đều.<br>③ Bài nhỏ: phân tích hoặc quay.<br>④ Căn bậc 2: hệ 3 phương trình.</div>`,
            say: "Tổng kết. Một: gặp z mũ n bằng w, trước tiên viết w dưới dạng lượng giác. Hai: luôn có đủ n nghiệm, là các đỉnh của một đa giác đều. Ba: bài nhỏ, vế phải thực thì phân tích nhân tử hoặc quay sẽ nhanh hơn. Bốn: căn bậc hai dạng đại số thì dùng hệ ba phương trình." },
          { html: R`<div class="box q"><span class="lbl">Đáp số ví dụ</span></div>$$\left\{-1;\ \tfrac12\pm i\tfrac{\sqrt3}2\right\}$$`,
            say: "Đáp số của ví dụ mẫu: trừ một và một phần hai cộng trừ căn ba chia hai i. Ba cách cùng ra một kết quả. Em muốn luyện tiếp thì làm bài ba, có đủ các phương trình bậc năm, bậc sáu, bậc tám. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
