/* Video giải bài — Chương 0, e7: Bài 7 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e7"] = {
    id: "g-e7", title: "Bài 7 — Tổng lũy thừa bậc p của các căn bậc n của đơn vị: chứng minh chặt chẽ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 7</h3><div class="box q"><span class="lbl">Đề bài</span>$\omega_0,\dots,\omega_{n-1}$ là các căn bậc $n$ của đơn vị. Tính$$S=\omega_0^p+\omega_1^p+\cdots+\omega_{n-1}^p$$a) $p$ là bội của $n$;<br>b) $p$ không là bội của $n$.</div>`,
            say: "Chào các bạn. Đây là video bài bảy của chương không. Cho ô mê ga không đến ô mê ga n trừ một là các căn bậc n của đơn vị. Tính tổng S gồm lũy thừa bậc p của tất cả các căn, trong hai trường hợp. Ý a, p là bội của n. Ý b, p không là bội của n." },
          { html: R`<div class="chips"><span class="chip c1">Tổng trên <b>tất cả</b> $n$ căn</span><span class="chip c2">$p\in\mathbb N$</span></div><div class="callout">$p$ là bội của $n$ ⇔ $p=mn$ ⇔ $n\mid p$ (đọc: $n$ chia hết $p$).</div>`,
            say: "Mình gạch chân. Tổng lấy trên tất cả n căn, mỗi căn đúng một lần. Số mũ p là số tự nhiên. Nói p là bội của n nghĩa là p bằng m nhân n với m nguyên, ký hiệu n gạch đứng p, đọc là n chia hết p. Đề đã chia sẵn hai trường hợp, ta chỉ việc làm từng ý thật chặt chẽ." },
          { html: R`<div class="callout">Video Dạng 6 đã thử số và giới thiệu cả dạng. Video này tập trung vào <b>chứng minh chặt chẽ</b>: từng bước cần ghi gì để không bị bắt bẻ.</div>`,
            say: "Ví dụ mẫu của dạng sáu chính là bài này, và ở video đó mình đã thử n bằng bốn để đoán kết quả. Video hôm nay đi theo hướng khác: chứng minh thật chặt chẽ. Ta sẽ làm rõ từng khẳng định, đặc biệt là vì sao ô mê ga mũ p bằng một đúng khi và chỉ khi n chia hết p." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6, ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 6: tổng lũy thừa căn của đơn vị</span></div><div class="callout">Ý tưởng: đặt $q=\omega^p$ ⇒ $S=1+q+\cdots+q^{n-1}$ ⇒ đưa về <b>Bài 6</b>.</div>`,
            say: "Nhận diện. Đây là dạng sáu. Ý tưởng chính: nếu viết các căn thành lũy thừa của một căn nguyên thủy, thì S trở thành tổng cấp số nhân, công bội q bằng ô mê ga mũ p. Mà q lại là một căn bậc n của đơn vị, nên bài này đưa thẳng về bài sáu." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: cấp số nhân, $q=\omega^p$ — §2.5</span></div><div class="chips"><span class="chip c2">Cách 2: nhân $S$ với $\omega^p$ — §1.4</span></div><div class="chips"><span class="chip c3">Cách 3: gom số hạng bằng nhau — §2.5, Bài 6</span></div>`,
            say: "Có ba cách. Cách một, cấp số nhân công bội ô mê ga mũ p. Cách hai, nhân S với ô mê ga mũ p và thấy tổng không đổi. Cách ba, chỉ ra trong tổng có những giá trị nào, mỗi giá trị lặp bao nhiêu lần, rồi gom lại. Cả ba đều dùng chung một phần chuẩn bị mà ta làm kỹ ở mục lý thuyết." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Hai bổ đề dùng cho mọi cách", scenes: [
        { title: "Căn nguyên thủy và điều kiện bằng 1", kind: "proof", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5</span></div>$$\omega_k=\cos\frac{2k\pi}{n}+i\sin\frac{2k\pi}{n}$$<div class="callout">$k=0,1,\dots,n-1$: $n$ số phân biệt.</div>`,
            say: "Lý thuyết từ mục hai chấm năm: số một có đúng n căn bậc n phân biệt, căn thứ k có modul một và góc hai k pi chia n, k từ không đến n trừ một. Ta đánh số các căn theo thứ tự góc tăng dần. Vì tổng S lấy trên tất cả các căn, đánh số theo cách nào cũng cho cùng tổng." },
          { html: R`<div class="box def"><span class="lbl">Bổ đề 1</span>Đặt $\omega=\cos\frac{2\pi}{n}+i\sin\frac{2\pi}{n}$. Theo de Moivre (§2.4):</div>$$\omega^k=\cos\frac{2k\pi}{n}+i\sin\frac{2k\pi}{n}=\omega_k$$`,
            say: "Bổ đề một. Đặt ô mê ga là căn có góc hai pi trên n. Theo công thức de Moivre ở mục hai chấm bốn, lũy thừa bậc k của ô mê ga có góc bằng k lần hai pi trên n, tức hai k pi trên n. Đó chính là ô mê ga k. Vậy các căn là một, ô mê ga, ô mê ga bình, cho đến ô mê ga mũ n trừ một." },
          { html: R`<div class="box def"><span class="lbl">Bổ đề 2</span></div>$$\omega^p=1\iff n\mid p$$<div class="box pf"><span class="lbl">Cần nhớ</span>$\cos\theta+i\sin\theta=1$ ⇔ $\cos\theta=1$ và $\sin\theta=0$ ⇔ $\theta=2m\pi$, $m\in\mathbb Z$.</div>`,
            say: "Bổ đề hai là mấu chốt: ô mê ga mũ p bằng một khi và chỉ khi n chia hết p. Để chứng minh, ta nhớ rằng cô sin tê ta cộng i sin tê ta bằng một đúng khi phần thực cô sin tê ta bằng một và phần ảo sin tê ta bằng không, tức tê ta bằng hai m pi với m nguyên." },
          { html: R`<div class="step"><b class="n">1</b><span>$\omega^p$ có góc $\theta=\dfrac{2\pi p}{n}$.</span></div><div class="step"><b class="n">2</b><span>$\omega^p=1$ ⇔ $\dfrac{2\pi p}{n}=2m\pi$</span></div>$$\iff p=mn\iff n\mid p$$`,
            say: "Theo de Moivre, ô mê ga mũ p có góc hai pi p chia n. Vậy ô mê ga mũ p bằng một khi và chỉ khi hai pi p chia n bằng hai m pi. Giản ước hai pi ở hai vế, được p chia n bằng m, tức p bằng m nhân n. Đó đúng là n chia hết p. Các bước đều là tương đương nên bổ đề đúng cả hai chiều." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao phải chọn đúng $\omega$?</span>Bổ đề 2 dùng góc $\frac{2\pi}{n}$. Với $n=4$, căn $-1$ có $(-1)^2=1$ dù $4\nmid2$.</div>`,
            say: "Một lưu ý quan trọng. Bổ đề hai chỉ đúng vì ô mê ga là căn nguyên thủy, ở đây là căn có góc hai pi trên n. Nếu chọn một căn khác thì có thể sai. Ví dụ n bằng bốn, căn trừ một: trừ một bình bằng một, trong khi bốn không chia hết hai. Vì vậy lời giải phải ghi rõ ô mê ga là số nào." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Cấp số nhân công bội ω mũ p", title: "Lời giải chuẩn (≈ 2 phút)", scenes: [
        { title: "Chuẩn bị chung cho hai ý", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết $S$ dưới dạng $1+q+\cdots+q^{n-1}$ và tính $q^n$.</div>`,
            say: "Cách một. Các bạn hãy dừng video và thử làm theo cách này trước. Dùng bổ đề một để viết S thành tổng cấp số nhân, chỉ rõ công bội q, và tính q mũ n. Đó là phần chuẩn bị chung cho cả hai ý.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\omega_k^p=(\omega^k)^p=(\omega^p)^k$</span></div><div class="step"><b class="n">2</b><span>Đặt $q=\omega^p$:</span></div>$$S=\sum_{k=0}^{n-1}q^k=1+q+\cdots+q^{n-1}$$`,
            say: "Bước một: ô mê ga k mũ p bằng ô mê ga mũ k, tất cả mũ p, bằng ô mê ga mũ k p, rồi viết lại là ô mê ga mũ p, tất cả mũ k. Bước hai: đặt q bằng ô mê ga mũ p. Khi đó S bằng tổng q mũ k, với k từ không đến n trừ một, tức một cộng q cộng dần đến q mũ n trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>$q$ cũng là căn bậc $n$ của đơn vị:</span></div>$$q^n=(\omega^p)^n=(\omega^n)^p=1$$`,
            say: "Bước ba: tính q mũ n. Ô mê ga mũ p, mũ n, bằng ô mê ga mũ n, mũ p. Mà ô mê ga mũ n bằng một, nên q mũ n bằng một. Như vậy q cũng là một căn bậc n của đơn vị. Đây đúng là tình huống của bài sáu, với q đóng vai ô mê ga trong đề bài sáu." }
        ]},
        { title: "Ý a) và ý b)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, b</span>Trong mỗi trường hợp, $q$ bằng 1 hay khác 1? Vì sao?</div>`,
            say: "Bây giờ các bạn dừng video và thử làm ý a, ý b trước. Với mỗi ý, hãy trả lời: q bằng một hay khác một, và vì sao. Sau đó tính S. Chú ý lý do ở ý b, đây là chỗ hay bị viết thiếu nhất.", wait: 75 },
          { html: R`<div class="box ex"><span class="lbl">Ý a) $p=mn$</span></div>$$q=\omega^{mn}=(\omega^n)^m=1$$$$S=\underbrace{1+1+\cdots+1}_{n\text{ số}}=n$$`,
            say: "Ý a. p bằng m nhân n. Khi đó q bằng ô mê ga mũ m n, bằng ô mê ga mũ n tất cả mũ m, bằng một mũ m, bằng một. Công bội bằng một nên không được dùng công thức cấp số nhân. Mỗi số hạng bằng một, có n số hạng, vậy S bằng n." },
          { html: R`<div class="box ex"><span class="lbl">Ý b) $n\nmid p$</span>Theo Bổ đề 2: $\omega^p\neq1$, tức $q\neq1$.</div>$$S=\frac{1-q^n}{1-q}$$`,
            say: "Ý b. n không chia hết p. Theo chiều thuận của bổ đề hai, nếu q bằng một thì n phải chia hết p, trái giả thiết. Vậy q khác một, mẫu một trừ q khác không. Bây giờ mới được áp dụng công thức: S bằng một trừ q mũ n, chia một trừ q." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay $q^n=1$:</span></div>$$S=\frac{1-1}{1-q}=0$$<div class="box sum"><span class="lbl">Kết luận</span>a) $S=n$. &nbsp; b) $S=0$.</div>`,
            say: "Thay q mũ n bằng một vào tử, được một trừ một bằng không, mẫu khác không, nên S bằng không. Kết luận của bài: ý a, khi p là bội của n, S bằng n; ý b, khi p không là bội của n, S bằng không. Lời giải này đủ điểm và chỉ mất khoảng hai phút." },
          { html: R`<div class="box ex"><span class="lbl">Thử $n=3$, $p=2$</span>$q=\omega^2$, các số hạng:</div>$$1+\omega^2+\omega^4=1+\omega^2+\omega=0$$<div class="callout">Vì $\omega^4=\omega^3\cdot\omega=\omega$.</div>`,
            say: "Kiểm tra bằng số: n bằng ba, p bằng hai, ba không chia hết hai nên đáp số phải bằng không. Ba số hạng là một, ô mê ga bình, ô mê ga mũ bốn. Vì ô mê ga mũ ba bằng một nên ô mê ga mũ bốn bằng ô mê ga. Tổng là một cộng ô mê ga cộng ô mê ga bình, tổng ba căn bậc ba, bằng không. Đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhân S với ω mũ p", title: "Tổng không đổi (≈ 1,5 phút)", scenes: [
        { title: "Lý luận bằng hoán vị các số hạng", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Chứng minh $\omega^pS=S$, rồi suy ra $S$ khi $n\nmid p$.</div>`,
            say: "Cách hai. Các bạn hãy dừng video và thử làm theo cách này trước. Chứng minh rằng ô mê ga mũ p nhân S bằng S, rồi suy ra S trong trường hợp p không là bội của n. Trường hợp còn lại nhớ xử lý riêng.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\omega\,\omega_k=\omega_{k+1}$ với $k\le n-2$, và $\omega\,\omega_{n-1}=\omega^n=\omega_0$.</span></div><div class="callout">$k\mapsto$ chỉ số kế tiếp là một <b>hoán vị</b> của $\{0,\dots,n-1\}$.</div>`,
            say: "Bước một, mô tả phép nhân với ô mê ga. Khi k không vượt quá n trừ hai, ô mê ga nhân ô mê ga k bằng ô mê ga k cộng một. Còn khi k bằng n trừ một, tích bằng ô mê ga mũ n, bằng một, tức ô mê ga không. Như vậy mỗi căn đi đến đúng một căn khác, không trùng, không sót: đó là một hoán vị của n căn." },
          { html: R`<div class="step"><b class="n">2</b><span>Phân phối:</span></div>$$\omega^pS=\sum_{k=0}^{n-1}(\omega\,\omega_k)^p$$<div class="step"><b class="n">3</b><span>Vế phải là tổng cũ viết theo thứ tự khác:</span></div>$$\omega^pS=S$$`,
            say: "Bước hai: nhân ô mê ga mũ p vào từng số hạng, mỗi số hạng thành ô mê ga nhân ô mê ga k, tất cả mũ p. Bước ba: vì ô mê ga nhân ô mê ga k chạy qua đủ n căn, mỗi căn một lần, nên tổng này chính là S viết theo thứ tự khác. Phép cộng trong trường có tính giao hoán, đổi thứ tự không đổi tổng." },
          { html: R`<div class="step"><b class="n">4</b><span>Chuyển vế, đặt $S$ làm nhân tử chung:</span></div>$$(\omega^p-1)S=0$$<div class="callout">b) $n\nmid p$ ⇒ $\omega^p-1\neq0$ (Bổ đề 2) ⇒ $S=0$.<br>a) $n\mid p$ ⇒ $\omega_k^p=(\omega^p)^k=1$ ⇒ $S=n$.</div>`,
            say: "Bước bốn: ô mê ga mũ p trừ một, nhân S, bằng không. Ý b: n không chia hết p thì theo bổ đề hai, ô mê ga mũ p khác một, mà trường không có ước của không, nên S bằng không. Ý a: n chia hết p thì ô mê ga mũ p bằng một, đẳng thức trên vô dụng, ta tính trực tiếp mỗi số hạng bằng một, S bằng n." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Gom số hạng bằng nhau", title: "Cấu trúc bên trong tổng (≈ 3 phút)", scenes: [
        { title: "Chứng minh mỗi giá trị lặp đúng d lần", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Với $n=6$, $p=4$: liệt kê $\omega_k^4$, $k=0,\dots,5$.</div>`,
            say: "Cách ba, gom các số hạng bằng nhau. Các bạn hãy dừng video và thử làm theo cách này trước. Lấy n bằng sáu, p bằng bốn, liệt kê sáu số hạng ô mê ga mũ bốn k, rút gọn số mũ theo modulo sáu, rồi đếm số lần lặp.", wait: 75 },
          { html: R`<div class="box ex"><span class="lbl">$n=6$, $p=4$</span>Số mũ $4k$ chia 6 dư: $0,4,2,0,4,2$.</div>$$1,\ \omega^4,\ \omega^2,\ 1,\ \omega^4,\ \omega^2$$<div class="callout">$1,\omega^2,\omega^4$ là 3 căn bậc 3 ⇒ $S=2\cdot0=0$.</div>`,
            say: "Vì ô mê ga mũ sáu bằng một, chỉ cần lấy số dư của bốn k khi chia cho sáu. Với k từ không đến năm, số dư là không, bốn, hai, không, bốn, hai. Sáu số hạng gồm một, ô mê ga mũ bốn, ô mê ga bình, rồi lặp lại. Ba số đó là ba căn bậc ba của một, mỗi số hai lần, tổng bằng không." },
          { html: R`<div class="step"><b class="n">1</b><span>$d=\gcd(n,p)$, $n=dm$, $p=dp'$, $\gcd(m,p')=1$.</span></div>$$\omega_k^p=\cos\frac{2\pi kp'}{m}+i\sin\frac{2\pi kp'}{m}$$`,
            say: "Tổng quát. Gọi d là ước chung lớn nhất của n và p, viết n bằng d m, p bằng d p phẩy, với m và p phẩy nguyên tố cùng nhau. Góc của số hạng thứ k là hai pi k p chia n, rút gọn cho d được hai pi k p phẩy chia m. Vậy mọi số hạng đều là căn bậc m của một." },
          { html: R`<div class="step"><b class="n">2</b><span>$0\le j\lt k\lt m$ cho hai giá trị bằng nhau ⇒ $m\mid(k-j)p'$ ⇒ $m\mid(k-j)$: vô lý.</span></div><div class="callout">⇒ $m$ số hạng đầu là đủ $m$ căn bậc $m$.</div>`,
            say: "Bước hai, chứng minh m số hạng đầu khác nhau từng đôi. Giả sử số hạng thứ j và thứ k bằng nhau, với j nhỏ hơn k và cả hai nhỏ hơn m. Khi đó m chia hết k trừ j, nhân p phẩy. Vì m nguyên tố với p phẩy nên m phải chia hết k trừ j, vô lý vì hiệu này lớn hơn không và nhỏ hơn m. Vậy được đủ m căn bậc m." },
          { html: R`<div class="step"><b class="n">3</b><span>Tăng $k$ thêm $m$: góc thêm $2\pi p'$ ⇒ giá trị lặp lại.</span></div>$$S=d\cdot T_m$$<div class="callout">$T_m$: tổng các căn bậc $m$ của 1.</div>`,
            say: "Bước ba: khi tăng k thêm m đơn vị, góc tăng thêm hai pi p phẩy, là bội của hai pi, nên giá trị lặp lại. Dãy n số hạng gồm d đoạn giống hệt nhau, mỗi đoạn là đủ m căn bậc m. Vậy S bằng d nhân T m, với T m là tổng các căn bậc m của một." },
          { html: R`<div class="step"><b class="n">4</b><span>a) $n\mid p$ ⇒ $d=n$, $m=1$, $T_1=1$ ⇒ $S=n$.<br>b) $n\nmid p$ ⇒ $m\gt1$ ⇒ $T_m=0$ (Bài 6) ⇒ $S=0$.</span></div>`,
            say: "Bước bốn. Ý a: n chia hết p thì ước chung lớn nhất bằng n, nên m bằng một, chỉ có căn duy nhất là một, S bằng n nhân một, bằng n. Ý b: n không chia hết p thì d nhỏ hơn n, nên m lớn hơn một. Theo bài sáu, tổng các căn bậc m bằng không, nên S bằng không." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Cấp số nhân</td><td>0 §2.5</td><td>2 phút</td><td>mặc định</td></tr><tr><td>2. Nhân $\omega^p$</td><td>0 §1.4</td><td>1,5 phút</td><td>quên công thức</td></tr><tr><td>3. Gom nhóm</td><td>0 §2.5</td><td>3 phút</td><td>hỏi số lần lặp</td></tr></table>`,
            say: "So sánh. Cách một, cấp số nhân, khoảng hai phút, là lựa chọn mặc định. Cách hai, nhân với ô mê ga mũ p, khoảng một phút rưỡi, dùng được khi quên công thức. Cách ba, gom nhóm, khoảng ba phút, phải chứng minh thêm chuyện lặp, chỉ cần khi đề hỏi các giá trị lặp bao nhiêu lần." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn: Cách 1</span>Đưa về Bài 6 với $q=\omega^p$. Quên công thức cấp số nhân thì dùng <b>Cách 2</b>.</div>`,
            say: "Cho bài này, chọn cách một: đặt q bằng ô mê ga mũ p và đưa thẳng về bài sáu. Nếu quên công thức tổng cấp số nhân thì chuyển sang cách hai, lập luận vài dòng là xong. Quy tắc chung khi gặp bài tương tự: luôn biến tổng trên các căn thành tổng theo số mũ k." },
          { html: R`<div class="box def"><span class="lbl">Khung trình bày đủ điểm</span>① $\omega=\cos\frac{2\pi}{n}+i\sin\frac{2\pi}{n}$, $\omega_k=\omega^k$.<br>② $q=\omega^p$, $q^n=1$.<br>③ a) $q=1$ ⇒ $S=n$.<br>④ b) $q\neq1$ (nêu lý do) ⇒ $S=0$.</div>`,
            say: "Đây là khung trình bày để không mất điểm. Một, nêu rõ ô mê ga là căn có góc hai pi trên n và ô mê ga k bằng ô mê ga mũ k. Hai, đặt q, chỉ ra q mũ n bằng một. Ba, ý a, q bằng một nên S bằng n. Bốn, ý b, nêu lý do q khác một rồi mới dùng công thức, được S bằng không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử 15 giây với $n=2$</span>$S=1+(-1)^p$:<br>$p$ chẵn ⇒ $2$ &nbsp; ✔<br>$p$ lẻ ⇒ $0$ &nbsp; ✔</div>`,
            say: "Mẹo thử nhanh với n bằng hai. Hai căn là một và trừ một nên S bằng một cộng trừ một mũ p. p chẵn, tức là bội của hai, được hai, đúng bằng n. p lẻ được không. Công thức tổng quát khớp với trường hợp nhỏ này, nên yên tâm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1</span>Dùng $\dfrac{1-q^n}{1-q}$ khi $q=1$ ⇒ chia cho $0$.</div><div class="box warn"><span class="lbl">Bẫy 2</span>Viết $q\neq1$ mà không giải thích vì sao $n\nmid p$ ⇒ $q\neq1$.</div>`,
            say: "Hai bẫy hay gặp. Một, dùng công thức cấp số nhân ngay từ đầu cho cả hai ý, trong khi ở ý a công bội bằng một, mẫu bằng không. Hai, ở ý b viết q khác một mà không giải thích. Người chấm cần thấy lý do: q bằng một thì góc hai pi p chia n phải là bội của hai pi, tức n chia hết p." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3</span>Không nói $\omega$ là số nào. Phải ghi rõ $\omega=\cos\frac{2\pi}{n}+i\sin\frac{2\pi}{n}$ (căn <b>nguyên thủy</b>).</div><div class="callout">Khác Bài 6: ở đó $\omega$ là căn bất kỳ.</div>`,
            say: "Bẫy thứ ba: dùng chữ ô mê ga mà không định nghĩa. Ở bài bảy, ta tự chọn ô mê ga là căn nguyên thủy góc hai pi trên n, và chính nhờ vậy mới có bổ đề hai. Đừng lẫn với bài sáu, nơi ô mê ga là một căn bất kỳ và đáp số chia theo ô mê ga bằng một hay không." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box q"><span class="lbl">Đáp số</span>a) $p$ là bội của $n$: $S=n$.<br>b) $p$ không là bội của $n$: $S=0$.</div>`,
            say: "Đáp số bài bảy. Ý a, khi p là bội của n, S bằng n. Ý b, khi p không là bội của n, S bằng không. Với p bằng một và n từ hai trở lên, ta lại được tổng các căn bậc n của đơn vị bằng không." },
          { html: R`<div class="callout">🎯 Các căn $=$ lũy thừa của một căn nguyên thủy ⇒ tổng trên các căn $=$ cấp số nhân. Luyện tiếp: Bài 11 và Bổ sung 4.</div>`,
            say: "Ý tưởng cần mang theo: viết mọi căn thành lũy thừa của một căn nguyên thủy, thì tổng trên các căn trở thành một cấp số nhân. Các bạn luyện tiếp bài mười một và bài bổ sung bốn để thấy ý tưởng này sinh ra các công thức lượng giác. Cảm ơn các bạn đã xem." }
        ]}
      ]}
    ]
  };
})();
