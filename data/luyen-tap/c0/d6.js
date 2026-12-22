/* Video giải bài — Chương 0, d6: Dạng 6 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d6"] = {
    id: "g-d6", title: "Dạng 6 — Tổng các lũy thừa căn bậc n của đơn vị: cấp số nhân, tách q = 1, lấy phần thực và phần ảo", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 6 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Gọi $\omega_0,\dots,\omega_{n-1}$ là các căn bậc $n$ của đơn vị. Tính$$S=\omega_0^p+\cdots+\omega_{n-1}^p$$</div>`,
            say: "Chào các bạn. Đây là video về dạng sáu của chương không: tổng các lũy thừa của căn bậc n của đơn vị. Ví dụ mẫu như sau. Gọi ô mê ga không, cho đến ô mê ga n trừ một, là các căn bậc n của số một. Hãy tính tổng S, gồm lũy thừa bậc p của tất cả các căn đó." },
          { html: R`<div class="chips"><span class="chip c1">$n$: số căn</span><span class="chip c2">$p$: số mũ</span><span class="chip c3">$S$: tổng $n$ số phức</span></div><div class="callout">“Căn bậc $n$ của đơn vị” nghĩa là số phức $w$ thỏa $w^n=1$. Có đúng $n$ số như vậy.</div>`,
            say: "Mình gạch chân ba dữ kiện. Số n cho biết có bao nhiêu căn. Số p là số mũ, là một số tự nhiên cho trước. Còn S là tổng của n số phức. Căn bậc n của đơn vị là số phức mà lũy thừa bậc n bằng một, và trên tập số phức có đúng n số như thế. Ta chưa biết p, nên đáp số sẽ phụ thuộc vào quan hệ giữa p và n." },
          { html: R`<div class="callout">Video này dạy <b>cả dạng</b>: tổng cấp số nhân, tách trường hợp $q=1$, rồi lấy phần thực, phần ảo. Ví dụ này cũng là Bài 7; video Bài 7 đi sâu vào chứng minh chặt chẽ.</div>`,
            say: "Ví dụ này trùng với bài bảy của giáo trình. Vì vậy video hôm nay tập trung vào cả dạng: nhận ra cấp số nhân, nhớ tách trường hợp công bội bằng một, rồi lấy phần thực và phần ảo để ra tổng cô sin, tổng sin. Phần chứng minh thật chặt chẽ từng chi tiết thì các bạn xem thêm ở video bài bảy." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu của Dạng 6</span>• $1+\omega+\cdots+\omega^{n-1}$<br>• $\sum\omega_k^p$<br>• Tổng $\cos$, $\sin$ của các góc <b>cách đều nhau</b></div>`,
            say: "Khi nào nhận ra dạng này. Thứ nhất, đề cho tổng một, cộng ô mê ga, cộng ô mê ga bình, cho đến ô mê ga mũ n trừ một. Thứ hai, đề hỏi tổng lũy thừa của tất cả các căn bậc n. Thứ ba, đề hỏi tổng cô sin hoặc tổng sin của những góc cách đều nhau, ví dụ hai pi trên n, bốn pi trên n, sáu pi trên n, và cứ thế tiếp." },
          { html: R`<div class="step"><b class="n">1</b><span>Cấp số nhân: $\dfrac{1-q^n}{1-q}$ khi $q\neq1$.</span></div><div class="step"><b class="n">2</b><span>$q=1$: tổng $=n$.<br>$q\neq1$, $q^n=1$: tổng $=0$.</span></div><div class="step"><b class="n">3</b><span>Lấy phần thực, phần ảo ⇒ tổng $\cos$, $\sin$.</span></div>`,
            say: "Cả dạng đi theo ba bước chung. Bước một, viết tổng thành một cấp số nhân có công bội q. Bước hai, tách hai trường hợp: nếu q bằng một thì mọi số hạng bằng một nên tổng bằng n; nếu q khác một mà q mũ n bằng một thì tổng bằng không. Bước ba, nếu đề hỏi tổng lượng giác thì lấy phần thực hoặc phần ảo của đẳng thức vừa được." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: cấp số nhân — Ch. 0 §2.5</span></div><div class="chips"><span class="chip c2">Cách 2: nhân $S$ với $\omega^p$ — §1.4, §2.5</span></div><div class="chips"><span class="chip c3">Cách 3: gom số hạng bằng nhau — §2.5, Bài 6</span></div>`,
            say: "Ví dụ này có ba cách. Cách một, dùng công thức tổng cấp số nhân. Cách hai, không cần công thức: nhân S với ô mê ga mũ p rồi thấy tổng không đổi. Cách ba, xem cụ thể những số hạng nào bằng nhau rồi gom lại. Trước khi làm tổng quát, mình sẽ thử với n bằng bốn để thấy tận mắt kết quả." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Căn của đơn vị, de Moivre, cấp số nhân", scenes: [
        { title: "Công cụ cần nhớ", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5 — căn bậc $n$ của 1</span></div>$$\omega_k=\cos\frac{2k\pi}{n}+i\sin\frac{2k\pi}{n}$$<div class="callout">$k=0,1,\dots,n-1$. Trên mặt phẳng phức: $n$ đỉnh đa giác đều trên đường tròn đơn vị.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm năm. Các căn bậc n của một có modul bằng một, và góc bằng hai k pi chia n, với k chạy từ không đến n trừ một. Trên mặt phẳng phức, chúng là n đỉnh của một đa giác đều nằm trên đường tròn đơn vị, đỉnh đầu tiên là số một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.4 — de Moivre</span>Đặt $\omega=\cos\frac{2\pi}{n}+i\sin\frac{2\pi}{n}$. Khi đó:</div>$$\omega_k=\omega^k$$<div class="callout">$\omega$ này gọi là căn <b>nguyên thủy</b>: các lũy thừa của nó cho đủ $n$ căn.</div>`,
            say: "Lý thuyết thứ hai, công thức de Moivre ở mục hai chấm bốn. Gọi ô mê ga là căn có góc hai pi trên n. Lũy thừa bậc k của nó có góc bằng k lần hai pi trên n, đúng bằng góc của ô mê ga k. Vậy ô mê ga k bằng ô mê ga mũ k. Số ô mê ga này được gọi là căn nguyên thủy, vì chỉ cần lũy thừa nó lên là ra đủ cả n căn." },
          { html: R`<div class="box thm"><span class="lbl">Cấp số nhân (lớp 11) — dùng được trên $\mathbb C$</span></div>$$1+q+\cdots+q^{n-1}=\frac{1-q^n}{1-q}$$<div class="callout">Điều kiện: $q\neq1$. Vì $\mathbb C$ là trường (Ch. 0 §1.4) nên chia cho $1-q\neq0$ được.</div>`,
            say: "Lý thuyết thứ ba, tổng cấp số nhân đã học ở lớp mười một. Một cộng q, cộng dần đến q mũ n trừ một, bằng một trừ q mũ n, chia cho một trừ q. Công thức này dùng được với số phức vì tập số phức là một trường, mục một chấm bốn: mọi số khác không đều có nghịch đảo. Nhưng nhớ điều kiện q khác một, nếu không thì mẫu bằng không." }
        ]}
      ]},

      /* ================= THỬ n = 4 ================= */
      { sec: "Thử với n = 4", title: "Liệt kê rồi lũy thừa: p = 1, 2, 3, 4", scenes: [
        { title: "Nhìn tận mắt trước khi tổng quát", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=4$: viết 4 căn của 1, rồi tính $S$ khi $p=1,2,3,4$.</div>`,
            say: "Bây giờ các bạn hãy dừng video và tự làm trước. Lấy n bằng bốn. Viết ra bốn căn bậc bốn của một, sau đó lũy thừa từng số lên bậc một, bậc hai, bậc ba, bậc bốn, rồi cộng lại. Chỉ cần nhớ i bình bằng trừ một. Làm xong bấm tiếp để đối chiếu.", wait: 100 },
          { html: R`<div class="box def"><span class="lbl">Bốn căn bậc 4 của 1</span></div>$$1,\quad i,\quad -1,\quad -i$$<div class="callout">Góc: $0$, $\frac{\pi}{2}$, $\pi$, $\frac{3\pi}{2}$. Đó là 4 đỉnh hình vuông.</div>`,
            say: "Bốn căn bậc bốn của một là: một, i, trừ một, trừ i. Góc của chúng lần lượt là không, pi trên hai, pi, ba pi trên hai, tạo thành bốn đỉnh của một hình vuông. Ở đây căn nguyên thủy ô mê ga chính là i, và bốn căn lần lượt là i mũ không, i mũ một, i mũ hai, i mũ ba." },
          { html: R`<div class="step"><b class="n">1</b><span>$p=1$: giữ nguyên bốn số.</span></div>$$S=1+i+(-1)+(-i)=0$$`,
            say: "Với p bằng một, ta cộng chính bốn số đó. Một cộng trừ một bằng không, i cộng trừ i bằng không. Vậy tổng bằng không. Hình ảnh là bốn vectơ chỉ về bốn hướng đông, bắc, tây, nam, từng cặp đối nhau nên triệt tiêu." },
          { html: R`<div class="step"><b class="n">2</b><span>$p=2$: bình phương từng số.</span></div>$$1,\ -1,\ 1,\ -1$$$$S=0$$`,
            say: "Với p bằng hai, ta bình phương từng số. Một bình bằng một, i bình bằng trừ một, trừ một bình bằng một, trừ i bình bằng trừ một. Được dãy một, trừ một, một, trừ một, tổng bằng không. Để ý: các giá trị bắt đầu lặp lại, chỉ còn hai giá trị, mỗi giá trị xuất hiện hai lần." },
          { html: R`<div class="step"><b class="n">3</b><span>$p=3$: lập phương từng số.</span></div>$$1,\ -i,\ -1,\ i$$$$S=0$$`,
            say: "Với p bằng ba, ta lập phương. Một mũ ba bằng một. i mũ ba bằng trừ i. Trừ một mũ ba bằng trừ một. Trừ i mũ ba bằng i. Dãy là một, trừ i, trừ một, i. Vẫn là đủ bốn căn nhưng đổi thứ tự, nên tổng vẫn bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$p=4$: mũ 4 từng số.</span></div>$$1,\ 1,\ 1,\ 1$$$$S=4$$`,
            say: "Với p bằng bốn thì khác hẳn. Mỗi số trong bốn số đều là căn bậc bốn của một, nên mũ bốn lên đều bằng một. Tổng bằng một cộng một cộng một cộng một, bằng bốn, đúng bằng n. Đây là trường hợp p chia hết cho n." },
          { html: R`<table class="mini"><tr><th>$p$</th><th>Các số hạng</th><th>$S$</th></tr><tr><td>1</td><td>$1,i,-1,-i$</td><td>0</td></tr><tr><td>2</td><td>$1,-1,1,-1$</td><td>0</td></tr><tr><td>3</td><td>$1,-i,-1,i$</td><td>0</td></tr><tr><td>4</td><td>$1,1,1,1$</td><td>4</td></tr></table><div class="callout">Dự đoán: $S=n$ nếu $n\mid p$, còn lại $S=0$.</div>`,
            say: "Gộp lại thành bảng. Ba dòng đầu tổng bằng không, chỉ dòng p bằng bốn tổng bằng bốn. Từ đó ta dự đoán: nếu n chia hết p thì S bằng n, còn không thì S bằng không. Ký hiệu gạch đứng đọc là chia hết. Một ví dụ số chưa phải chứng minh, nên bây giờ ta làm tổng quát." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Cấp số nhân công bội q", title: "Lời giải chuẩn khi đi thi (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Đặt $\omega_k=\omega^k$, viết $\omega_k^p$ theo $q=\omega^p$, rồi tính tổng. Nhớ xét $q=1$.</div>`,
            say: "Cách một, cấp số nhân. Các bạn hãy dừng video và thử làm theo cách này trước. Dùng ô mê ga k bằng ô mê ga mũ k, đặt q bằng ô mê ga mũ p, viết S thành tổng một cộng q cộng q bình, rồi tính. Nhớ xem khi nào q bằng một.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đổi mỗi số hạng:</span></div>$$\omega_k^p=(\omega^k)^p=(\omega^p)^k$$<div class="callout">Đổi thứ tự hai số mũ vì $(\omega^k)^p=\omega^{kp}=(\omega^p)^k$.</div>`,
            say: "Bước một, viết lại số hạng tổng quát. Ô mê ga k mũ p bằng ô mê ga mũ k, tất cả mũ p. Lũy thừa của lũy thừa thì nhân hai số mũ, được ô mê ga mũ k nhân p. Mà k nhân p bằng p nhân k, nên viết lại thành ô mê ga mũ p, tất cả mũ k. Đây là bước đổi vai trò hai số mũ, rất quan trọng." },
          { html: R`<div class="step"><b class="n">2</b><span>Đặt $q=\omega^p$. Cho $k=0,1,\dots,n-1$:</span></div>$$S=1+q+q^2+\cdots+q^{n-1}$$<div class="callout">Cấp số nhân $n$ số hạng, công bội $q$.</div>`,
            say: "Bước hai, đặt q bằng ô mê ga mũ p. Khi k bằng không, số hạng là một; k bằng một, số hạng là q; k bằng hai, số hạng là q bình; cuối cùng là q mũ n trừ một. Vậy S đúng là tổng của một cấp số nhân gồm n số hạng, công bội q." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính sẵn $q^n$:</span></div>$$q^n=\omega^{pn}=(\omega^n)^p=1^p=1$$`,
            say: "Bước ba, tính trước q mũ n. q mũ n bằng ô mê ga mũ p nhân n. Đổi thứ tự hai số mũ, được ô mê ga mũ n, tất cả mũ p. Mà ô mê ga là căn bậc n của một, nên ô mê ga mũ n bằng một. Một mũ p vẫn bằng một. Vậy q mũ n luôn bằng một, không phụ thuộc p." },
          { html: R`<div class="step"><b class="n">4</b><span><b>Trường hợp $q=1$</b>: xét trước.</span></div>$$q=1\iff\omega^p=1\iff n\mid p$$$$S=1+1+\cdots+1=n$$`,
            say: "Bước bốn, xét riêng trường hợp q bằng một. Vì ô mê ga là căn nguyên thủy, góc của ô mê ga mũ p là hai p pi chia n. Góc này là bội của hai pi đúng khi p chia n là số nguyên, tức n chia hết p. Khi đó mọi số hạng đều bằng một, có n số hạng, nên S bằng n." },
          { html: R`<div class="step"><b class="n">5</b><span><b>Trường hợp $q\neq1$</b>, tức $n\nmid p$:</span></div>$$S=\frac{1-q^n}{1-q}$$$$S=\frac{1-1}{1-q}=0$$`,
            say: "Bước năm, trường hợp q khác một, tức n không chia hết p. Lúc này được dùng công thức cấp số nhân. Tử là một trừ q mũ n, mà q mũ n bằng một như đã tính, nên tử bằng không. Mẫu là một trừ q khác không. Không chia cho một số khác không bằng không. Vậy S bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span></div>$$S=\begin{cases}n, & n\mid p\\ 0, & n\nmid p\end{cases}$$<div class="callout">Khớp bảng $n=4$ ✔</div>`,
            say: "Kết luận. S bằng n nếu n chia hết p, và S bằng không nếu n không chia hết p. Đối chiếu với bảng n bằng bốn: p bằng một, hai, ba cho không, p bằng bốn cho bốn, khớp hoàn toàn. Đây là lời giải chuẩn để viết vào bài thi, chỉ mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhân S với ω mũ p", title: "Tổng không đổi (≈ 1,5 phút)", scenes: [
        { title: "Không cần công thức cấp số nhân", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $\omega^p\cdot S$ và so với $S$.</div>`,
            say: "Cách hai: nhân S với ô mê ga mũ p. Các bạn hãy dừng video và thử làm theo cách này trước. Nhân cả tổng với ô mê ga mũ p, xem mỗi căn biến thành căn nào, rồi so tổng mới với tổng cũ. Gợi ý: nhân với ô mê ga là quay sang đỉnh kế tiếp của đa giác.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân với $\omega$ chỉ chuyển sang căn kế tiếp:</span></div>$$\omega\cdot\omega_k=\omega_{k+1}$$<div class="callout">Căn cuối: $\omega\cdot\omega_{n-1}=\omega^n=\omega_0$.</div>`,
            say: "Bước một. Ô mê ga nhân ô mê ga mũ k bằng ô mê ga mũ k cộng một, tức là căn kế tiếp. Riêng căn cuối cùng, ô mê ga nhân ô mê ga mũ n trừ một bằng ô mê ga mũ n, bằng một, quay về căn đầu tiên. Vậy phép nhân với ô mê ga chỉ xáo lại vị trí của n căn, không làm mất căn nào." },
          { html: R`<div class="step"><b class="n">2</b><span>Lũy thừa $p$:</span></div>$$\omega^p\cdot\omega_k^p=(\omega\,\omega_k)^p=\omega_{k+1}^p$$<div class="callout">Cộng theo $k$: được đúng $n$ số hạng cũ, đổi thứ tự.</div>`,
            say: "Bước hai. Nhân một số hạng của S với ô mê ga mũ p: vì tích hai lũy thừa cùng số mũ bằng lũy thừa của tích, ta được ô mê ga nhân ô mê ga k, tất cả mũ p, bằng ô mê ga k cộng một, mũ p. Khi cộng theo mọi k, ta lại được đúng các số hạng của S, chỉ khác thứ tự." },
          { html: R`<div class="step"><b class="n">3</b><span>Suy ra:</span></div>$$\omega^pS=S$$$$(\omega^p-1)S=0$$`,
            say: "Bước ba. Vậy ô mê ga mũ p nhân S bằng chính S. Chuyển vế và đặt S làm nhân tử chung, được ô mê ga mũ p trừ một, nhân S, bằng không. Trong một trường, tích bằng không thì ít nhất một thừa số bằng không, không có ước của không." },
          { html: R`<div class="step"><b class="n">4</b><span>$n\nmid p$: $\omega^p\neq1$ ⇒ $S=0$.</span></div><div class="step"><b class="n">5</b><span>$n\mid p$: $\omega^p=1$, mỗi $\omega_k^p=1$ ⇒ $S=n$.</span></div>`,
            say: "Bước bốn, nếu n không chia hết p thì ô mê ga mũ p khác một, thừa số thứ nhất khác không, buộc S bằng không. Bước năm, nếu n chia hết p thì đẳng thức vừa rồi là không nhân S bằng không, chẳng cho thông tin gì. Khi đó ta tính trực tiếp: mỗi số hạng bằng một nên S bằng n. Đừng quên nhánh này." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Gom các số hạng bằng nhau", title: "Thấy rõ cấu trúc (≈ 3 phút)", scenes: [
        { title: "Ước chung lớn nhất của n và p", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Với $n=6$, $p=2$: viết 6 số hạng $\omega_k^2$. Có mấy giá trị khác nhau, mỗi giá trị lặp mấy lần?</div>`,
            say: "Cách ba: gom các số hạng bằng nhau. Các bạn hãy dừng video và thử làm theo cách này trước. Lấy n bằng sáu, p bằng hai, viết ra sáu số hạng ô mê ga k bình phương. Đếm xem có mấy giá trị khác nhau và mỗi giá trị lặp lại mấy lần.", wait: 75 },
          { html: R`<div class="box ex"><span class="lbl">$n=6$, $p=2$</span>Gọi $\varepsilon=\omega^2$, góc $\frac{2\pi}{3}$. Sáu số hạng:</div>$$1,\ \varepsilon,\ \varepsilon^2,\ 1,\ \varepsilon,\ \varepsilon^2$$<div class="callout">3 căn bậc 3 của 1, mỗi căn 2 lần ⇒ $S=2\cdot0=0$.</div>`,
            say: "Với n bằng sáu, đặt ép si lon bằng ô mê ga bình, có góc hai pi trên ba, là căn bậc ba của một. Sáu số hạng là một, ép si lon, ép si lon bình, rồi lại một, ép si lon, ép si lon bình. Ba căn bậc ba của một, mỗi căn xuất hiện đúng hai lần. Tổng ba căn bậc ba bằng không, nên S bằng hai nhân không, bằng không." },
          { html: R`<div class="step"><b class="n">1</b><span>Tổng quát: đặt $d=\gcd(n,p)$.</span></div>$$m=\frac{n}{d},\qquad p'=\frac{p}{d}$$<div class="callout">$\gcd(m,p')=1$ và $\omega_k^p$ có góc $\dfrac{2\pi kp'}{m}$.</div>`,
            say: "Tổng quát. Gọi d là ước chung lớn nhất của n và p, đặt m bằng n chia d, và p phẩy bằng p chia d. Hai số m và p phẩy nguyên tố cùng nhau. Góc của số hạng thứ k là hai pi k p chia n; rút gọn cho d ở tử và mẫu, được hai pi k p phẩy chia m. Vậy mỗi số hạng là một căn bậc m của một." },
          { html: R`<div class="step"><b class="n">2</b><span>$k=0,\dots,m-1$: các số $kp'$ có số dư khác nhau khi chia $m$ ⇒ đủ $m$ căn bậc $m$.</span></div><div class="step"><b class="n">3</b><span>$k=0,\dots,n-1$ gồm $d$ đoạn dài $m$ ⇒ mỗi căn lặp $d$ lần.</span></div>`,
            say: "Vì p phẩy nguyên tố với m, nên khi k chạy từ không đến m trừ một, các tích k nhân p phẩy cho đủ m số dư khác nhau khi chia cho m, tức là đủ m căn bậc m. Sau đó mọi thứ lặp lại theo chu kỳ m. Mà n bằng d lần m, nên có đúng d chu kỳ, mỗi căn bậc m xuất hiện d lần." },
          { html: R`<div class="step"><b class="n">4</b><span>Gọi $T_m$ là tổng các căn bậc $m$ của 1:</span></div>$$S=d\cdot T_m$$<div class="callout">$m\gt1$: $T_m=0$ ⇒ $S=0$.<br>$m=1$: $T_1=1$, $d=n$ ⇒ $S=n$. Mà $m=1\iff n\mid p$.</div>`,
            say: "Vậy S bằng d nhân tổng các căn bậc m của một. Theo bài sáu, nếu m lớn hơn một thì tổng đó bằng không, nên S bằng không. Nếu m bằng một thì chỉ có một căn là số một, d bằng n, nên S bằng n. Mà m bằng một đúng khi ước chung lớn nhất bằng n, tức n chia hết p. Lại ra đúng kết quả cũ." }
        ]}
      ]},

      /* ================= PHẦN THỰC, PHẦN ẢO ================= */
      { sec: "Lấy phần thực, phần ảo", title: "Bước 3 của dạng: tổng cos, tổng sin", scenes: [
        { title: "Từ số phức sang lượng giác", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Từ kết quả của $S$, tính hai tổng với $k=0,\dots,n-1$:$$C=\sum\cos\frac{2\pi kp}{n}$$$$D=\sum\sin\frac{2\pi kp}{n}$$</div>`,
            say: "Bây giờ là bước thứ ba của dạng. Các bạn hãy dừng video và thử làm trước. Từ kết quả của S, hãy suy ra hai tổng: tổng C gồm cô sin của hai pi k p chia n, và tổng D gồm sin của cùng các góc ấy, với k chạy từ không đến n trừ một.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>De Moivre:</span></div>$$\omega_k^p=\cos\frac{2\pi kp}{n}+i\sin\frac{2\pi kp}{n}$$$$S=C+iD$$<div class="callout">$S$ luôn là số <b>thực</b> ($n$ hoặc $0$).</div>`,
            say: "Theo de Moivre, ô mê ga k mũ p bằng cô sin của hai pi k p chia n, cộng i nhân sin của góc đó. Cộng theo k, phần thực gom lại thành C, phần ảo gom lại thành D, nên S bằng C cộng i D. Mà ta đã biết S bằng n hoặc bằng không, đều là số thực." },
          { html: R`<div class="step"><b class="n">2</b><span>Hai số phức bằng nhau ⇔ cùng phần thực, cùng phần ảo (Ch. 0 §2.1):</span></div>$$D=0$$$$C=\begin{cases}n, & n\mid p\\ 0, & n\nmid p\end{cases}$$`,
            say: "Hai số phức bằng nhau khi phần thực bằng nhau và phần ảo bằng nhau, mục hai chấm một. So phần ảo: D bằng không, với mọi p. So phần thực: C bằng n nếu n chia hết p, và bằng không nếu n không chia hết p. Một đẳng thức số phức cho cùng lúc hai đẳng thức lượng giác." },
          { html: R`<div class="box ex"><span class="lbl">Hệ quả hay gặp: $p=1$, $n\ge2$, bỏ số hạng $k=0$</span></div>$$\sum_{k=1}^{n-1}\cos\frac{2k\pi}{n}=-1$$$$\sum_{k=1}^{n-1}\sin\frac{2k\pi}{n}=0$$`,
            say: "Hệ quả hay gặp nhất, cũng là phần cuối của bài mười một. Lấy p bằng một, n từ hai trở lên. Số hạng k bằng không có cô sin bằng một, sin bằng không. Tách nó ra khỏi tổng C bằng không, ta được tổng cô sin từ k bằng một đến n trừ một bằng trừ một. Còn tổng sin vẫn bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Thử $n=5$</span></div>$$2\cos72^\circ+2\cos144^\circ=-1$$<div class="callout">$\cos72^\circ\approx0{,}309$, $\cos144^\circ\approx-0{,}809$<br>$2(0{,}309-0{,}809)=-1$ ✔</div>`,
            say: "Thử với n bằng năm. Bốn góc là bảy mươi hai, một trăm bốn mươi bốn, hai trăm mười sáu và hai trăm tám mươi tám độ. Cô sin đối xứng qua trục thực nên tổng bằng hai lần cô sin bảy mươi hai cộng hai lần cô sin một trăm bốn mươi bốn. Thay số: hai nhân, không phẩy ba không chín trừ không phẩy tám không chín, bằng trừ một. Đúng." },
          { html: R`<div class="callout">Góc <b>không</b> chia đều cả vòng tròn, ví dụ $x,2x,\dots,nx$ với $x$ tùy ý: vẫn là cấp số nhân, công bội $e^{ix}$ — xem bài Bổ sung 4.</div>`,
            say: "Còn nếu các góc cách đều nhưng không chia đều cả vòng tròn, chẳng hạn x, hai x, ba x, cho đến n x với x tùy ý, thì ta vẫn làm y như vậy: đó là phần thực của một cấp số nhân công bội e mũ i x. Lúc này q mũ n không còn bằng một, tổng không bằng không mà được một biểu thức lượng giác. Các bạn xem bài bổ sung bốn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Cấp số nhân</td><td>0 §2.5</td><td>2 phút</td><td>mặc định</td></tr><tr><td>2. Nhân $\omega^p$</td><td>0 §1.4</td><td>1,5 phút</td><td>quên công thức</td></tr><tr><td>3. Gom nhóm</td><td>0 §2.5</td><td>3 phút</td><td>hiểu cấu trúc</td></tr></table>`,
            say: "So sánh ba cách. Cách một, cấp số nhân, khoảng hai phút, là lựa chọn mặc định. Cách hai, nhân với ô mê ga mũ p, khoảng một phút rưỡi, dùng khi quên công thức hoặc muốn tránh phép chia. Cách ba, gom nhóm, khoảng ba phút, lâu hơn nhưng cho thấy rõ những số hạng nào lặp lại." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn: Cách 1</span>Tổng lũy thừa liên tiếp ⇒ cấp số nhân, <b>tách $q=1$ trước</b>.<br>Tổng $\cos$, $\sin$ góc cách đều ⇒ lấy phần thực, phần ảo của tổng đó.</div>`,
            say: "Kết luận: chọn cách một, lời giải chuẩn, ít phải giải thích. Quy tắc chung cho cả dạng: thấy tổng các lũy thừa liên tiếp thì nghĩ ngay đến cấp số nhân, và tách trường hợp công bội bằng một trước. Thấy tổng cô sin, tổng sin của các góc cách đều thì coi chúng là phần thực, phần ảo của một tổng số phức, như bài mười một và bài bổ sung bốn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử 15 giây với $n=2$</span>Hai căn $1,-1$:</div>$$S=1+(-1)^p$$<div class="callout">$p$ chẵn: $S=2=n$ ✔<br>$p$ lẻ: $S=0$ ✔</div>`,
            say: "Mẹo thử nhanh trong mười lăm giây: lấy n bằng hai. Hai căn là một và trừ một, nên S bằng một cộng trừ một mũ p. Nếu p chẵn, tức hai chia hết p, S bằng hai, đúng bằng n. Nếu p lẻ, S bằng không. Công thức của ta khớp. Trước khi nộp bài, nên thử một trường hợp nhỏ như vậy." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1: chia cho 0</span>Dùng $\dfrac{1-q^n}{1-q}$ khi $q=1$ là sai. Luôn tách $q=1$ <b>trước</b>.</div><div class="box warn"><span class="lbl">Bẫy 2: thiếu nhánh</span>Viết “$S=0$” mà quên $S=n$.</div>`,
            say: "Bẫy thứ nhất, cũng là bẫy phổ biến nhất: dùng công thức cấp số nhân ngay cả khi q bằng một, lúc đó mẫu bằng không. Vì vậy hãy tách trường hợp q bằng một lên đầu. Bẫy thứ hai, nhớ mang máng rằng tổng các căn bằng không rồi viết luôn S bằng không, bỏ mất nhánh S bằng n khi n chia hết p." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3: $\omega$ là số nào?</span>$\omega^p=1\iff n\mid p$ chỉ đúng cho căn <b>nguyên thủy</b>. Ví dụ $n=4$, $\omega=-1$: $\omega^2=1$ dù $4\nmid2$.</div>`,
            say: "Bẫy thứ ba: không nói rõ ô mê ga là số nào. Điều kiện ô mê ga mũ p bằng một khi và chỉ khi n chia hết p chỉ đúng cho căn nguyên thủy, ở đây ta chọn căn có góc hai pi trên n. Nếu lấy n bằng bốn mà ô mê ga là trừ một thì ô mê ga bình đã bằng một, dù bốn không chia hết hai. Hãy ghi rõ cách chọn ngay đầu lời giải." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $\omega_k=\omega^k$, $\omega$ căn nguyên thủy.<br>② $S=\sum q^k$ với $q=\omega^p$, $q^n=1$.<br>③ $q=1$ ⇒ $n$; $q\neq1$ ⇒ $0$.<br>④ Phần thực, phần ảo ⇒ tổng $\cos$, $\sin$.</div>`,
            say: "Tổng kết dạng sáu. Một, viết các căn thành lũy thừa của một căn nguyên thủy. Hai, đưa tổng về cấp số nhân công bội q, và để ý q mũ n bằng một. Ba, q bằng một thì tổng bằng n, q khác một thì tổng bằng không. Bốn, lấy phần thực, phần ảo để được các đẳng thức lượng giác." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$S=\begin{cases}n, & n\mid p\\ 0, & n\nmid p\end{cases}$$<div class="callout">Luyện thêm: Bài 6, Bài 7, Bài 11.</div>`,
            say: "Đáp số của ví dụ: S bằng n khi n chia hết p, và S bằng không khi n không chia hết p. Để luyện thêm, các bạn làm bài sáu, bài bảy, bài mười một và bài bổ sung bốn. Cảm ơn các bạn đã xem." }
        ]}
      ]}
    ]
  };
})();
