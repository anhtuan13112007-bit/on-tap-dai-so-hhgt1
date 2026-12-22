/* Video giải bài — Chương 0, e11: Bài 11 — Giáo trình (tổng và tích các nghiệm; tổng cos, sin cách đều) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e11"] = {
    id: "g-e11", title: "Bài 11 — Tổng và tích các nghiệm: Viète, rồi suy ra tổng cos và sin", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 11 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài — phần 1</span>Chứng minh tổng $S$ và tích $P$ các nghiệm của $a_0z^n+a_1z^{n-1}+\cdots+a_n=0$ là:</div>$$S=-\dfrac{a_1}{a_0}$$$$P=(-1)^n\dfrac{a_n}{a_0}$$`,
            say: "Chào em. Đây là video bài mười một, chương không. Phần một: chứng minh tổng S và tích P các nghiệm của phương trình bậc n, với hệ số a không, a một, đến a n, được cho bởi: S bằng trừ a một chia a không, còn P bằng trừ một mũ n nhân a n chia a không." },
          { html: R`<div class="box q"><span class="lbl">Đề bài — phần 2</span><b>Suy ra:</b></div>$$\sum_{k=1}^{n-1}\cos\dfrac{2k\pi}n=-1$$$$\sum_{k=1}^{n-1}\sin\dfrac{2k\pi}n=0$$`,
            say: "Phần hai: từ đó suy ra tổng cos của hai k pi chia n, với k chạy từ một đến n trừ một, bằng trừ một; còn tổng sin tương ứng bằng không. Đây là hai công thức lượng giác rất đẹp, và ta sẽ chứng minh chúng bằng chính hai công thức ở phần một." },
          { html: R`<div class="chips"><span class="chip c1">$a_0\neq0$, bậc $n$</span></div><div class="chips"><span class="chip c2">chữ “suy ra” ⇒ dùng phần 1</span></div><div class="chips"><span class="chip c3">tổng từ $k=1$, thiếu $k=0$</span></div><div class="callout">Phần 2 cần $n\ge2$.</div>`,
            say: "Gạch chân ba chỗ. Một: a không khác không, nên đa thức đúng là bậc n. Hai: chữ suy ra, nghĩa là phần hai phải dựa vào phần một. Ba: tổng trong đề chạy từ k bằng một, chứ không từ k bằng không. Ngoài ra phần hai cần n lớn hơn hoặc bằng hai; với n bằng một thì tổng rỗng, công thức không còn đúng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 (Viète), phần 2 liên quan dạng 6", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 9 — Viète</span>Phần 1: <b>đồng nhất hệ số</b> của $a_0z^n+\cdots$ và $a_0\prod(z-z_k)$.</div><div class="box def"><span class="lbl">Dạng 6 — căn bậc $n$ của 1</span>Phần 2: tổng cos, sin cách đều ⇒ nghĩ tới $z^n-1$.</div>`,
            say: "Nhận diện. Phần một thuộc dạng chín, định lý Viète: viết đa thức dưới dạng tích các thừa số rồi so sánh hệ số. Phần hai thuộc dạng sáu: gặp tổng cos, sin với góc cách đều hai pi chia n, phải nghĩ ngay tới các căn bậc n của một, tức nghiệm của z mũ n trừ một." },
          { html: R`<p><b>Phần 1</b></p><div class="chips"><span class="chip c1">Cách 1: đồng nhất hệ số — §3.6</span></div><div class="chips"><span class="chip c2">Cách 2: quy nạp — §3.5, §3.6</span></div><p><b>Phần 2</b></p><div class="chips"><span class="chip c3">Cách 1: Viète cho $z^n-1$ — §2.5, §3.6</span></div><div class="chips"><span class="chip c4">Cách 2: cấp số nhân — §2.5</span></div><div class="chips"><span class="chip c5">Cách 3: lượng giác lớp 11</span></div>`,
            say: "Có nhiều cách. Phần một: đồng nhất hệ số sau khi phân tích thành nhân tử, hoặc quy nạp theo bậc. Phần hai: dùng Viète cho z mũ n trừ một, đúng theo chữ suy ra của đề; hoặc tổng cấp số nhân; hoặc hoàn toàn không dùng số phức, chỉ dùng lượng giác lớp mười một. Tất cả đều ở chương không." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Phân tích đa thức, khai triển tích", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6 — Định lý cơ bản</span>Đa thức bậc $n$ trên $\mathbb C$ có đúng $n$ nghiệm (kể cả bội):</div>$$f(z)=a_0(z-z_1)(z-z_2)\cdots(z-z_n)$$`,
            say: "Lý thuyết thứ nhất, mục ba chấm sáu: định lý cơ bản của đại số. Mọi đa thức bậc n trên trường số phức có đúng n nghiệm, tính cả bội, nên viết được thành a không nhân tích n thừa số z trừ z k. Đây là xương sống của cả phần một. Lưu ý: nghiệm bội được viết lặp lại đúng số lần." },
          { html: R`<div class="box def"><span class="lbl">Đồng nhất hệ số (lớp 8–9)</span>Hai đa thức bằng nhau ⇔ hệ số cùng bậc bằng nhau.</div><div class="box def"><span class="lbl">Khai triển tích</span>Mỗi ngoặc $(z-z_k)$ chọn <b>một</b> trong hai: $z$ hoặc $-z_k$, rồi nhân lại.</div>`,
            say: "Lý thuyết thứ hai. Hai đa thức bằng nhau khi và chỉ khi các hệ số cùng bậc bằng nhau. Và để khai triển tích n ngoặc, em hình dung: ở mỗi ngoặc ta chọn đúng một trong hai số hạng, hoặc z, hoặc trừ z k, rồi nhân n lựa chọn đó với nhau. Cộng tất cả các khả năng lại là ra khai triển." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5 — Căn bậc $n$ của 1</span>$z^n=1$ có $n$ nghiệm phân biệt:</div>$$\omega_k=\cos\dfrac{2k\pi}n+i\sin\dfrac{2k\pi}n$$<div class="callout">$k=0,1,\dots,n-1$. Riêng $\omega_0=1$.</div>`,
            say: "Lý thuyết thứ ba, mục hai chấm năm: các căn bậc n của một. Phương trình z mũ n bằng một có n nghiệm phân biệt, là cos của hai k pi chia n cộng i sin của hai k pi chia n, với k từ không đến n trừ một. Chúng là n đỉnh của một đa giác đều trên đường tròn đơn vị. Riêng k bằng không cho nghiệm bằng một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.4 — de Moivre (cho Cách 2 phần 2)</span></div>$$\omega_1^k=\omega_k$$<div class="box def"><span class="lbl">Cấp số nhân</span></div>$$1+q+\cdots+q^{n-1}=\dfrac{1-q^n}{1-q}\quad(q\neq1)$$`,
            say: "Lý thuyết thứ tư. Theo công thức de Moivre, mục hai chấm bốn, omega một mũ k đúng bằng omega k, vì góc được nhân lên k lần. Và tổng cấp số nhân một cộng q cộng đến q mũ n trừ một bằng một trừ q mũ n chia một trừ q, khi q khác một." }
        ]}
      ]},

      /* ================= PHẦN 1 — CÁCH 1 ================= */
      { sec: "Phần 1 — Cách 1: Đồng nhất hệ số", title: "Phân tích ra nhân tử rồi so sánh (≈ 3 phút)", scenes: [
        { title: "Công thức tổng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Phần 1, Cách 1</span>Viết $f=a_0\prod(z-z_k)$, tìm hệ số $z^{n-1}$ và hệ số tự do của vế phải.</div>`,
            say: "Phần một, cách một: đồng nhất hệ số. Em hãy dừng video và thử làm theo cách này trước. Viết đa thức thành tích a không nhân các thừa số z trừ z k, rồi xem hệ số của z mũ n trừ một và hệ số tự do ở vế phải là gì.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Gọi $z_1,\dots,z_n$ là các nghiệm (kể cả bội). Theo §3.6:</span></div>$$a_0z^n+a_1z^{n-1}+\cdots+a_n$$$$=a_0(z-z_1)\cdots(z-z_n)$$`,
            say: "Bước một. Gọi z một đến z n là n nghiệm, tính cả bội. Theo mục ba chấm sáu, đa thức vế trái bằng a không nhân tích của z trừ z một, z trừ z hai, cho đến z trừ z n. Đẳng thức này đúng với mọi số phức z, nên ta được quyền so sánh hệ số hai vế." },
          { html: R`<div class="step"><b class="n">2</b><span>Số hạng $z^{n-1}$: chọn $z$ ở $n-1$ ngoặc, chọn $-z_k$ ở <b>một</b> ngoặc.</span></div><div class="callout">Ngoặc được chọn $-z_k$ có thể là bất kỳ ngoặc nào ⇒ có $n$ cách.</div>`,
            say: "Bước hai: tìm số hạng chứa z mũ n trừ một. Muốn được lũy thừa n trừ một thì ở n trừ một ngoặc ta chọn z, và đúng một ngoặc ta chọn trừ z k. Ngoặc đặc biệt ấy có thể là ngoặc thứ nhất, thứ hai, hay thứ n, nên có n số hạng tất cả." },
          { html: R`$$\text{hệ số }z^{n-1}\text{ của tích:}$$$$-(z_1+z_2+\cdots+z_n)$$<div class="callout">Ví dụ $n=2$: $(z-z_1)(z-z_2)=z^2-(z_1+z_2)z+z_1z_2$.</div>`,
            say: "Cộng n số hạng ấy lại: hệ số của z mũ n trừ một trong tích là trừ tổng z một cộng z hai đến z n. Em thử với n bằng hai để tin: z trừ z một nhân z trừ z hai bằng z bình trừ tổng nhân z cộng tích. Hệ số của z đúng là trừ tổng hai nghiệm." },
          { html: R`<div class="step"><b class="n">3</b><span>So sánh hệ số $z^{n-1}$ hai vế:</span></div>$$a_1=-a_0(z_1+\cdots+z_n)$$$$S=-\dfrac{a_1}{a_0}\quad\square$$`,
            say: "Bước ba, so sánh. Vế trái, hệ số của z mũ n trừ một là a một. Vế phải là a không nhân trừ tổng các nghiệm. Vậy a một bằng trừ a không S. Vì a không khác không nên chia được: S bằng trừ a một chia a không. Đó là công thức thứ nhất." }
        ]},
        { title: "Công thức tích", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">4</b><span>Hệ số tự do: thay $z=0$ vào hai vế.</span></div>$$a_n=a_0(0-z_1)(0-z_2)\cdots(0-z_n)$$$$a_n=a_0(-1)^nz_1z_2\cdots z_n$$`,
            say: "Bước bốn: hệ số tự do. Cách nhanh nhất là thay z bằng không vào cả hai vế. Vế trái mọi số hạng chứa z đều mất, còn a n. Vế phải mỗi ngoặc còn trừ z k, có n dấu trừ, nên gom lại thành trừ một mũ n nhân tích các nghiệm, rồi nhân a không." },
          { html: R`<div class="step"><b class="n">5</b><span>Chia cho $a_0(-1)^n\neq0$:</span></div>$$P=\dfrac{a_n}{(-1)^na_0}$$$$P=(-1)^n\dfrac{a_n}{a_0}\quad\square$$<div class="callout">Vì $\dfrac1{(-1)^n}=(-1)^n$.</div>`,
            say: "Bước năm. P là tích các nghiệm, bằng a n chia trừ một mũ n nhân a không. Vì một chia trừ một mũ n cũng bằng trừ một mũ n, do trừ một chỉ lấy hai giá trị là một và trừ một, nên P bằng trừ một mũ n nhân a n chia a không. Phần một đã chứng minh xong." },
          { html: R`<div class="box ex"><span class="lbl">Thử</span>$n=2$: $S=-\frac ba$, $P=\frac ca$ ✔<br>$n=3$: $x^3-6x^2+11x-6$: $S=6$<br>$P=(-1)^3(-6)=6$ ✔ (nghiệm $1,2,3$)</div>`,
            say: "Thử lại. Với bậc hai ta được đúng công thức lớp chín: tổng trừ b chia a, tích c chia a. Với bậc ba, x mũ ba trừ sáu x bình cộng mười một x trừ sáu có nghiệm một, hai, ba: tổng là sáu, công thức cho trừ của trừ sáu; tích là sáu, công thức cho trừ một nhân trừ sáu, cũng bằng sáu." }
        ]}
      ]},

      /* ================= PHẦN 1 — CÁCH 2 ================= */
      { sec: "Phần 1 — Cách 2: Quy nạp theo bậc", title: "Chặt chẽ cho câu hỏi “vì sao khai triển thế” (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Đặt $S,P$ là tổng và tích của $z_1,\dots,z_n$. Chứng minh bằng quy nạp:</div>$$\prod(z-z_k)=z^n-Sz^{n-1}+\cdots+(-1)^nP$$`,
            say: "Phần một, cách hai: quy nạp. Em hãy dừng video và thử làm theo cách này trước. Chứng minh rằng tích các z trừ z k bằng z mũ n trừ S nhân z mũ n trừ một, cộng và trừ các số hạng giữa, cộng trừ một mũ n nhân P. Đi từ n trừ một lên n.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Cơ sở $n=1$:</span></div>$$z-z_1$$<div class="callout">Hệ số dẫn đầu $1$, $S=z_1$, số hạng tự do $(-1)^1z_1$ ✔</div>`,
            say: "Bước một, cơ sở quy nạp. Với n bằng một, tích chỉ có z trừ z một. Ở đây S bằng z một, P bằng z một, và số hạng tự do trừ z một đúng bằng trừ một mũ một nhân P. Mệnh đề đúng." },
          { html: R`<div class="step"><b class="n">2</b><span>Giả sử đúng với $n-1$ nghiệm, tổng $S'$, tích $P'$:</span></div>$$g(z)=z^{n-1}-S'z^{n-2}+\cdots$$$$\qquad+(-1)^{n-1}P'$$`,
            say: "Bước hai, giả thiết quy nạp. Giả sử tích n trừ một thừa số đầu, ta gọi là g của z, bằng z mũ n trừ một, trừ S phẩy nhân z mũ n trừ hai, và các số hạng giữa, cộng trừ một mũ n trừ một nhân P phẩy. S phẩy và P phẩy là tổng và tích của n trừ một số đầu." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân thêm: $g(z)(z-z_n)$. Hệ số $z^{n-1}$:</span></div>$$(-z_n)\cdot1+1\cdot(-S')$$$$=-(S'+z_n)=-S$$`,
            say: "Bước ba. Nhân g với z trừ z n. Số hạng z mũ n trừ một đến từ hai nguồn: z mũ n trừ một nhân trừ z n, và trừ S phẩy z mũ n trừ hai nhân z. Cộng lại được trừ của S phẩy cộng z n. Mà S phẩy cộng z n chính là tổng của cả n số, tức S." },
          { html: R`<div class="step"><b class="n">4</b><span>Số hạng tự do:</span></div>$$(-1)^{n-1}P'\cdot(-z_n)$$$$=(-1)^nP'z_n=(-1)^nP$$`,
            say: "Bước bốn, số hạng tự do chỉ đến từ một nguồn: hằng số của g nhân với trừ z n. Được trừ một mũ n trừ một nhân trừ một, bằng trừ một mũ n, nhân P phẩy z n. Mà P phẩy nhân z n chính là tích cả n số, tức P. Quy nạp hoàn tất." },
          { html: R`<div class="step"><b class="n">5</b><span>Nhân $a_0$ và so sánh với đề:</span></div>$$a_1=-a_0S$$$$a_n=(-1)^na_0P$$<div class="callout">Ra đúng $S,P$ như Cách 1 $\square$</div>`,
            say: "Bước năm. Đa thức đã cho bằng a không nhân tích ta vừa khai triển. So sánh hệ số: a một bằng trừ a không S, còn a n bằng trừ một mũ n a không P. Chuyển vế ra đúng hai công thức như cách một. Cách quy nạp dài hơn, nhưng chặt chẽ nếu thầy cô hỏi vì sao khai triển được như thế." }
        ]}
      ]},

      /* ================= PHẦN 2 — CÁCH 1 ================= */
      { sec: "Phần 2 — Cách 1: Viète cho zⁿ − 1", title: "Đúng với chữ “suy ra” (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Phần 2, Cách 1</span>Áp dụng công thức tổng ở phần 1 cho $z^n-1=0$, $n\ge2$.</div>`,
            say: "Phần hai, cách một, đây là cách đúng theo yêu cầu suy ra của đề. Em hãy dừng video và thử làm theo cách này trước. Áp dụng công thức tổng nghiệm cho phương trình z mũ n trừ một bằng không, với n từ hai trở lên, rồi tách phần thực, phần ảo.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$z^n-1$ có $a_0=1$, $a_n=-1$, còn <b>$a_1=0$</b> vì $n\ge2$.</span></div>$$S=-\dfrac{a_1}{a_0}=0$$`,
            say: "Bước một. Viết z mũ n trừ một theo dạng tổng quát: a không bằng một, a n bằng trừ một, còn các hệ số ở giữa bằng không. Đặc biệt a một, hệ số của z mũ n trừ một, bằng không vì n lớn hơn hoặc bằng hai. Theo phần một, tổng các nghiệm bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Nghiệm của $z^n-1$ là các $\omega_k$ (§2.5):</span></div>$$\sum_{k=0}^{n-1}\left(\cos\tfrac{2k\pi}n+i\sin\tfrac{2k\pi}n\right)=0$$`,
            say: "Bước hai. Theo mục hai chấm năm, n nghiệm của z mũ n trừ một chính là cos hai k pi chia n cộng i sin hai k pi chia n, với k từ không đến n trừ một. Chúng đôi một khác nhau nên mỗi nghiệm đơn, không sợ đếm sai. Vậy tổng của n số này bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Tách số hạng $k=0$: $\cos0+i\sin0=1$.</span></div>$$1+\sum_{k=1}^{n-1}\left(\cos\tfrac{2k\pi}n+i\sin\tfrac{2k\pi}n\right)=0$$`,
            say: "Bước ba, đề chỉ cho tổng từ k bằng một, nên ta tách số hạng k bằng không ra. Số hạng đó là cos không cộng i sin không, bằng một. Vậy một cộng tổng còn lại bằng không. Đừng quên bước này, đây là chỗ sai phổ biến nhất của bài." },
          { html: R`<div class="step"><b class="n">4</b><span>Tổng còn lại $=-1=-1+0i$. Số phức bằng nhau ⇔ phần thực, phần ảo bằng nhau:</span></div>$$\sum_{k=1}^{n-1}\cos\dfrac{2k\pi}n=-1$$$$\sum_{k=1}^{n-1}\sin\dfrac{2k\pi}n=0\quad\square$$`,
            say: "Bước bốn. Tổng còn lại bằng trừ một, mà trừ một viết là trừ một cộng không i. Hai số phức bằng nhau khi phần thực bằng nhau và phần ảo bằng nhau. Phần thực cho tổng cos bằng trừ một, phần ảo cho tổng sin bằng không. Đúng điều phải chứng minh." },
          { html: R`<div class="box ex"><span class="lbl">Thử $n=3$</span>$\cos120^\circ+\cos240^\circ$<br>$=-\frac12-\frac12=-1$ ✔<br>$\sin120^\circ+\sin240^\circ=0$ ✔</div><div class="box ex"><span class="lbl">Thử $n=4$</span>$0+(-1)+0=-1$ ✔</div>`,
            say: "Thử số. Với n bằng ba, cos một trăm hai mươi độ và cos hai trăm bốn mươi độ đều bằng trừ một nửa, cộng lại trừ một; hai sin đối nhau cộng lại bằng không. Với n bằng bốn, ba góc chín mươi, một trăm tám mươi, hai trăm bảy mươi độ có cos là không, trừ một, không, tổng trừ một." }
        ]}
      ]},

      /* ================= PHẦN 2 — CÁCH 2 ================= */
      { sec: "Phần 2 — Cách 2: Cấp số nhân", title: "Cách của Bài 6 (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Phần 2, Cách 2</span>Đặt $\omega=\cos\frac{2\pi}n+i\sin\frac{2\pi}n$. Tính $1+\omega+\cdots+\omega^{n-1}$.</div>`,
            say: "Phần hai, cách hai: cấp số nhân. Em hãy dừng video và thử làm theo cách này trước. Đặt omega là cos hai pi chia n cộng i sin hai pi chia n, rồi tính tổng một cộng omega đến omega mũ n trừ một.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$n\ge2$ ⇒ $\omega\neq1$, và $\omega^n=1$ (de Moivre).</span></div>$$\sum_{k=0}^{n-1}\omega^k=\dfrac{1-\omega^n}{1-\omega}=0$$`,
            say: "Bước một. Vì n từ hai trở lên, góc hai pi chia n lớn hơn không và không quá pi, nên omega khác một, mẫu số khác không. Theo de Moivre, omega mũ n bằng cos hai pi cộng i sin hai pi, bằng một. Tử số bằng không, nên tổng bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>$\omega^k=\omega_k$ (§2.4); bỏ $\omega^0=1$:</span></div>$$\sum_{k=1}^{n-1}\omega^k=-1$$<div class="callout">Phần thực: tổng cos $=-1$; phần ảo: tổng sin $=0$.</div>`,
            say: "Bước hai. Theo de Moivre, omega mũ k chính là cos hai k pi chia n cộng i sin hai k pi chia n. Bỏ số hạng k bằng không bằng một, tổng từ một đến n trừ một bằng trừ một. Lấy phần thực và phần ảo là ra hai công thức. Cách này không cần phần một, nhưng đề đòi suy ra nên chỉ để kiểm tra." }
        ]}
      ]},

      /* ================= PHẦN 2 — CÁCH 3 ================= */
      { sec: "Phần 2 — Cách 3: Không dùng số phức", title: "Lượng giác lớp 11 (≈ 4 phút)", scenes: [
        { title: "Tổng sin: ghép cặp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Phần 2, Cách 3</span>Sin: đổi chỉ số $k\to n-k$. Cos: nhân cả tổng với $2\sin\frac\pi n$.</div>`,
            say: "Phần hai, cách ba: hoàn toàn không dùng số phức. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: với tổng sin, ghép số hạng k với số hạng n trừ k. Với tổng cos, nhân cả tổng với hai sin của pi chia n rồi dùng công thức biến tích thành hiệu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $T=\sum_{k=1}^{n-1}\sin\frac{2k\pi}n$. Thay $k$ bởi $n-k$ (vẫn chạy $1\to n-1$):</span></div>$$\sin\dfrac{2(n-k)\pi}n=\sin\left(2\pi-\dfrac{2k\pi}n\right)$$$$=-\sin\dfrac{2k\pi}n$$`,
            say: "Bước một. Gọi T là tổng sin. Khi k chạy từ một đến n trừ một thì n trừ k cũng chạy đúng các giá trị đó, chỉ theo thứ tự ngược. Sin của hai n trừ k pi chia n bằng sin của hai pi trừ góc hai k pi chia n, mà sin của hai pi trừ góc bằng trừ sin góc." },
          { html: R`<div class="step"><b class="n">2</b><span>Suy ra $T=-T$:</span></div>$$2T=0$$$$T=0\quad\square$$`,
            say: "Bước hai. Viết lại tổng T theo chỉ số mới, mỗi số hạng đổi dấu, nên T bằng trừ T. Vậy hai T bằng không, suy ra T bằng không. Tổng sin xong, rất gọn, chỉ cần tính đối xứng." },
          { html: R`<div class="step"><b class="n">3</b><span>Tổng cos: dùng</span></div>$$2\sin\dfrac\pi n\cos\dfrac{2k\pi}n$$$$=\sin\dfrac{(2k+1)\pi}n-\sin\dfrac{(2k-1)\pi}n$$`,
            say: "Bước ba, tổng cos. Dùng công thức hai sin a cos b bằng sin của b cộng a trừ sin của b trừ a, với a là pi chia n, b là hai k pi chia n. Được sin của hai k cộng một nhân pi chia n, trừ sin của hai k trừ một nhân pi chia n. Hai góc này cách nhau đúng một nấc." },
          { html: R`<div class="step"><b class="n">4</b><span>Cộng $k=1\to n-1$: các số hạng giữa triệt tiêu.</span></div><div class="box ex"><span class="lbl">Thấy rõ với $n=4$</span>$(\sin\frac{3\pi}4-\sin\frac\pi4)$<br>$+(\sin\frac{5\pi}4-\sin\frac{3\pi}4)$<br>$+(\sin\frac{7\pi}4-\sin\frac{5\pi}4)$</div>`,
            say: "Bước bốn, cộng theo k. Đây là tổng kiểu dây chuyền. Lấy n bằng bốn để thấy: số hạng đầu là sin ba pi trên bốn trừ sin pi trên bốn, số hạng hai là sin năm pi trên bốn trừ sin ba pi trên bốn. Sin ba pi trên bốn cộng rồi trừ, mất đi. Cứ thế, chỉ còn số cuối trừ số đầu." },
          { html: R`<div class="step"><b class="n">5</b><span>Còn lại:</span></div>$$\sin\dfrac{(2n-1)\pi}n-\sin\dfrac\pi n$$$$=\sin\left(2\pi-\dfrac\pi n\right)-\sin\dfrac\pi n$$$$=-2\sin\dfrac\pi n$$`,
            say: "Bước năm. Tổng hai sin pi chia n nhân tổng cos bằng sin của hai n trừ một nhân pi chia n, trừ sin pi chia n. Góc đầu bằng hai pi trừ pi chia n, sin của nó bằng trừ sin pi chia n. Vậy vế phải bằng trừ hai sin pi chia n." },
          { html: R`<div class="step"><b class="n">6</b><span>$n\ge2$ ⇒ $\sin\frac\pi n\neq0$, chia được:</span></div>$$2\sin\dfrac\pi n\cdot C=-2\sin\dfrac\pi n$$$$C=-1\quad\square$$`,
            say: "Bước sáu. Gọi C là tổng cos. Ta có hai sin pi chia n nhân C bằng trừ hai sin pi chia n. Vì n từ hai trở lên, góc pi chia n nằm trong nửa khoảng từ không đến pi trên hai, sin dương khác không, nên chia được. C bằng trừ một. Cách ba đúng nhưng dài nhất." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>P1: đồng nhất</td><td>Ch. 0</td><td>3 phút</td><td>mặc định</td></tr><tr><td>P1: quy nạp</td><td>Ch. 0</td><td>5 phút</td><td>bị hỏi vặn</td></tr><tr><td>P2: Viète</td><td>Ch. 0</td><td>1,5 phút</td><td>đề “suy ra”</td></tr><tr><td>P2: cấp số nhân</td><td>Ch. 0</td><td>1,5 phút</td><td>kiểm tra</td></tr><tr><td>P2: lượng giác</td><td>lớp 11</td><td>4 phút</td><td>quên số phức</td></tr></table>`,
            say: "So sánh. Phần một: đồng nhất hệ số ba phút là mặc định; quy nạp năm phút dành khi cần chặt chẽ. Phần hai: Viète một phút rưỡi, đúng với chữ suy ra. Cấp số nhân cũng một phút rưỡi, dùng để kiểm tra. Lượng giác thuần bốn phút, chỉ dùng khi quên số phức." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span><b>Phần 1:</b> Cách 1 (đồng nhất hệ số).<br><b>Phần 2:</b> đề ghi “suy ra” ⇒ phải dùng <b>Viète cho $z^n-1$</b>.</div><div class="callout">Quy tắc chung: tổng cos, sin góc cách đều ⇒ căn bậc $n$ của 1.</div>`,
            say: "Kết luận. Phần một chọn đồng nhất hệ số. Phần hai bắt buộc theo chữ suy ra: dùng Viète cho z mũ n trừ một, không được thay bằng cách khác kẻo mất điểm. Quy tắc chung: gặp tổng cos hay sin với các góc cách đều, nghĩ ngay tới các căn bậc n của một." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo</span>• Hệ số tự do: thay $z=0$ vào hai vế.<br>• Thử $n=3$: $-\frac12-\frac12=-1$ ✔<br>• Thử $n=4$: $0-1+0=-1$ ✔</div>`,
            say: "Mẹo. Một: muốn lấy hệ số tự do, cứ thay z bằng không vào hai vế, khỏi phải khai triển. Hai: thử lại đáp số phần hai bằng n bằng ba hoặc n bằng bốn, chỉ mất mười giây mà phát hiện ngay lỗi dấu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Tổng chạy từ $k=1$: quên trừ $1$ sẽ ra $0$.<br>• Cần $n\ge2$: với $n=1$, $z-1$ có $a_1=-1\neq0$.<br>• Tích nghiệm có dấu $(-1)^n$.</div>`,
            say: "Bẫy. Một: tổng trong đề thiếu số hạng k bằng không, quên trừ một thì ra không. Hai: phải ghi n từ hai trở lên; với n bằng một, đa thức z trừ một có hệ số ở vị trí a một là trừ một chứ không phải không. Ba: tích nghiệm có dấu trừ một mũ n, đừng quên." },
          { html: R`<div class="callout">Hình ảnh: $n$ đỉnh đa giác đều tâm $O$ ⇒ tổng các vectơ đỉnh bằng $\vec O$.</div><div class="box ex"><span class="lbl">Thêm</span>Tích $n$ căn bậc $n$ của 1:</div>$$P=(-1)^n\cdot(-1)=(-1)^{n+1}$$`,
            say: "Để nhớ: các căn bậc n của một là đỉnh đa giác đều tâm gốc tọa độ, nên tổng các vectơ đỉnh bằng vectơ không, đó là vì sao tổng nghiệm bằng không. Thêm một kết quả từ công thức tích: tích n căn bậc n của một bằng trừ một mũ n nhân trừ một, tức trừ một mũ n cộng một. Với n bằng hai, một nhân trừ một bằng trừ một, khớp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $f=a_0\prod(z-z_k)$, so sánh hệ số.<br>② $S=-\frac{a_1}{a_0}$, $P=(-1)^n\frac{a_n}{a_0}$.<br>③ $z^n-1$ ($n\ge2$): $S=0$.<br>④ Tách $k=0$, rồi lấy phần thực, ảo.</div>`,
            say: "Tổng kết. Một: phân tích đa thức thành nhân tử và so sánh hệ số. Hai: tổng nghiệm bằng trừ a một chia a không, tích nghiệm bằng trừ một mũ n nhân a n chia a không. Ba: với z mũ n trừ một và n từ hai trở lên, tổng nghiệm bằng không. Bốn: tách số hạng k bằng không, rồi lấy phần thực và phần ảo." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$\sum_{k=1}^{n-1}\cos\dfrac{2k\pi}n=-1$$$$\sum_{k=1}^{n-1}\sin\dfrac{2k\pi}n=0$$`,
            say: "Kết quả cuối: tổng cos bằng trừ một, tổng sin bằng không, với mọi n từ hai trở lên. Em muốn luyện thêm thì làm bài sáu, bài bảy về căn của đơn vị, và bài mười hai, mười ba về Viète. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
