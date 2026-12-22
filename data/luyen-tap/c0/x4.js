/* Video giải bài — Chương 0, x4: Bổ sung */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/x4"] = {
    id: "g-x4", title: "Bài bổ sung 4 — Tổng cos x, cos 2x, đến cos nx: số phức, tổng triệt tiêu và quy nạp", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bổ sung 4</h3><div class="box q"><span class="lbl">Đề bài</span>Tính$$S=\cos x+\cos2x+\cdots+\cos nx$$với $x\neq2k\pi$.</div>`,
            say: "Chào các bạn. Đây là video bài bổ sung bốn của chương không. Tính tổng S bằng cô sin x, cộng cô sin hai x, cộng cho đến cô sin n x, với điều kiện x khác hai k pi. Mình sẽ giải bằng ba cách, trong đó có một cách dùng số phức và một cách chỉ dùng lượng giác lớp mười một." },
          { html: R`<div class="chips"><span class="chip c1">$n$ số hạng, $k$ từ $1$</span><span class="chip c2">góc cách đều $x$</span><span class="chip c3">$x\neq2k\pi$</span></div><div class="callout">$x\neq2k\pi$ ⇒ $\dfrac x2\neq k\pi$ ⇒ $\sin\dfrac x2\neq0$.</div>`,
            say: "Mình gạch chân. Tổng có n số hạng, bắt đầu từ k bằng một chứ không phải k bằng không. Các góc cách đều nhau một khoảng x. Điều kiện x khác hai k pi có nghĩa là x chia hai khác k pi, tức sin của x chia hai khác không. Đây là dấu hiệu rằng đáp số sẽ có sin x chia hai ở mẫu." },
          { html: R`<div class="box ex"><span class="lbl">Còn nếu $x=2k\pi$?</span>Mọi $\cos kx=1$ ⇒ $S=n$. Trường hợp này đề đã loại.</div>`,
            say: "Nói thêm cho đủ: nếu x bằng hai k pi thì mọi cô sin đều bằng một, tổng bằng n, rất đơn giản. Đề đã loại trường hợp này, nên từ giờ ta làm việc với sin x chia hai khác không." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 mở rộng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 6: tổng $\cos$ góc cách đều</span></div><div class="callout">$\cos kx=\operatorname{Re}(e^{ikx})$ ⇒ $S$ là <b>phần thực</b> của một cấp số nhân công bội $e^{ix}$.</div>`,
            say: "Nhận diện. Đây là dạng sáu mở rộng: tổng cô sin của các góc cách đều. Mỗi cô sin k x là phần thực của số phức e mũ i k x. Các số phức này lập thành một cấp số nhân công bội e mũ i x. Lần này công bội không nhất thiết là căn của đơn vị, nên tổng không còn bằng không nữa." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: số phức — Ch. 0 §2.4, §2.5</span></div><div class="chips"><span class="chip c2">Cách 2: nhân $2\sin\frac x2$ — lớp 11</span></div><div class="chips"><span class="chip c3">Cách 3: quy nạp — lớp 11</span></div>`,
            say: "Ba cách. Cách một, lấy phần thực của tổng cấp số nhân số phức. Cách hai, nhân cả tổng với hai sin x chia hai để các số hạng triệt tiêu dần. Cách ba, quy nạp theo n, dùng khi đã biết trước đáp số và cần chứng minh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công cụ cho từng cách", scenes: [
        { title: "Euler, nửa góc, tích thành tổng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.4 — Euler, de Moivre</span></div>$$e^{i\theta}=\cos\theta+i\sin\theta$$$$(e^{ix})^k=e^{ikx}$$`,
            say: "Cho cách một, mục hai chấm bốn. Ký hiệu e mũ i tê ta là viết gọn của cô sin tê ta cộng i sin tê ta. Nhân hai số như vậy thì cộng góc, nên e mũ i x, lũy thừa k, bằng e mũ i k x, đúng như công thức de Moivre." },
          { html: R`<div class="box def"><span class="lbl">Kỹ thuật “đặt nửa góc ra ngoài”</span></div>$$e^{i\theta}-1=e^{i\theta/2}\left(e^{i\theta/2}-e^{-i\theta/2}\right)$$$$e^{i\theta}-1=2i\sin\frac\theta2\,e^{i\theta/2}$$`,
            say: "Kỹ thuật quan trọng nhất của cách một: đặt nửa góc ra ngoài. Ta rút e mũ i tê ta chia hai làm nhân tử chung. Trong ngoặc còn e mũ i tê ta chia hai, trừ e mũ trừ i tê ta chia hai. Hai số này có cùng phần thực, phần ảo trái dấu, nên hiệu bằng hai i sin tê ta chia hai." },
          { html: R`<div class="box pf"><span class="lbl">Kiểm tra từng bước, đặt $a=\frac\theta2$</span></div>$$e^{ia}-e^{-ia}$$$$=(\cos a+i\sin a)-(\cos a-i\sin a)$$$$=2i\sin a$$`,
            say: "Kiểm tra cho chắc, đặt a bằng tê ta chia hai. e mũ i a bằng cô sin a cộng i sin a. e mũ trừ i a bằng cô sin a trừ i sin a, vì cô sin là hàm chẵn, sin là hàm lẻ. Lấy hiệu, hai cô sin a triệt tiêu, còn lại hai i sin a. Công thức này thay hiệu với số một bằng một tích, rất tiện khi chia." },
          { html: R`<div class="box thm"><span class="lbl">Cho Cách 2, 3 — tích thành tổng (lớp 11)</span></div>$$2\cos b\sin a=\sin(b+a)-\sin(b-a)$$<div class="box thm"><span class="lbl">Tổng thành tích</span></div>$$\sin A-\sin B=2\cos\frac{A+B}{2}\sin\frac{A-B}{2}$$`,
            say: "Cho cách hai và cách ba, ta cần hai công thức lớp mười một. Công thức tích thành tổng: hai cô sin b sin a bằng sin của b cộng a, trừ sin của b trừ a. Công thức tổng thành tích: sin lớn A trừ sin lớn B bằng hai cô sin của nửa tổng, nhân sin của nửa hiệu." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Phần thực của cấp số nhân", title: "Số phức và nửa góc (≈ 3 phút)", scenes: [
        { title: "Viết thành tổng số phức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Đặt $E=\sum_{k=1}^{n}e^{ikx}$. Tính $E$ bằng công thức cấp số nhân, rồi lấy phần thực.</div>`,
            say: "Cách một. Các bạn hãy dừng video và thử làm theo cách này trước. Đặt E là tổng e mũ i k x với k từ một đến n. Tính E bằng công thức cấp số nhân, rút gọn tử và mẫu bằng kỹ thuật nửa góc, rồi lấy phần thực.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$S=\operatorname{Re}E$ với</span></div>$$E=e^{ix}+e^{2ix}+\cdots+e^{inx}$$<div class="callout">Phần thực của tổng $=$ tổng các phần thực.</div>`,
            say: "Bước một. Đặt E bằng e mũ i x, cộng e mũ hai i x, cho đến e mũ i n x. Phần thực của e mũ i k x là cô sin k x, và phần thực của một tổng bằng tổng các phần thực, nên S bằng phần thực của E. Bài toán lượng giác đã đổi thành bài toán tính tổng số phức." },
          { html: R`<div class="step"><b class="n">2</b><span>Cấp số nhân: số hạng đầu $e^{ix}$, công bội $e^{ix}\neq1$, có $n$ số hạng.</span></div>$$E=e^{ix}\cdot\frac{e^{inx}-1}{e^{ix}-1}$$`,
            say: "Bước hai. E là cấp số nhân có số hạng đầu e mũ i x, công bội cũng e mũ i x, gồm n số hạng. Công bội khác một vì x khác hai k pi, nên được dùng công thức: E bằng số hạng đầu nhân với công bội mũ n trừ một, chia cho công bội trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>Tử: đặt nửa góc $\frac{nx}{2}$ ra ngoài</span></div>$$e^{inx}-1=2i\sin\frac{nx}{2}\,e^{inx/2}$$`,
            say: "Bước ba, xử lý tử số. Áp dụng kỹ thuật nửa góc với tê ta bằng n x. Ta đặt e mũ i n x chia hai ra ngoài, còn lại trong ngoặc là hiệu của hai số liên hợp. Kết quả: tử bằng hai i sin n x chia hai, nhân e mũ i n x chia hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Mẫu: đặt nửa góc $\frac{x}{2}$ ra ngoài</span></div>$$e^{ix}-1=2i\sin\frac{x}{2}\,e^{ix/2}$$<div class="callout">$\sin\frac x2\neq0$ nên mẫu khác $0$.</div>`,
            say: "Bước bốn, xử lý mẫu số tương tự với tê ta bằng x. Mẫu bằng hai i sin x chia hai, nhân e mũ i x chia hai. Vì sin x chia hai khác không nên mẫu này khác không, phép chia hợp lệ. Đây đúng là chỗ điều kiện của đề được sử dụng." },
          { html: R`<div class="step"><b class="n">5</b><span>Chia: $2i$ giản ước</span></div>$$\frac{e^{inx}-1}{e^{ix}-1}=\frac{\sin\frac{nx}{2}}{\sin\frac x2}\,e^{i(n-1)x/2}$$`,
            say: "Bước năm, chia tử cho mẫu. Hai i ở trên và dưới giản ước. Phần lũy thừa: e mũ i n x chia hai, chia cho e mũ i x chia hai, thì trừ góc, được e mũ i nhân n trừ một, nhân x chia hai. Còn lại phân số sin n x chia hai trên sin x chia hai, là một số thực." },
          { html: R`<div class="step"><b class="n">6</b><span>Nhân thêm $e^{ix}$: góc $x+\dfrac{(n-1)x}{2}=\dfrac{(n+1)x}{2}$</span></div>$$E=\frac{\sin\frac{nx}{2}}{\sin\frac x2}\,e^{i(n+1)x/2}$$`,
            say: "Bước sáu, đừng quên thừa số e mũ i x ở đầu. Nhân hai lũy thừa thì cộng góc: x cộng n trừ một nhân x chia hai bằng n cộng một, nhân x, chia hai. Vậy E bằng một số thực nhân với một số phức có góc n cộng một nhân x chia hai. Dạng này tách phần thực, phần ảo rất dễ." },
          { html: R`<div class="step"><b class="n">7</b><span>Lấy phần thực:</span></div>$$S=\frac{\sin\frac{nx}{2}\cos\frac{(n+1)x}{2}}{\sin\frac x2}$$`,
            say: "Bước bảy, lấy phần thực. Phân số sin trên sin là số thực, nên phần thực của E bằng phân số đó nhân cô sin của n cộng một nhân x chia hai. Vậy S bằng sin n x chia hai, nhân cô sin n cộng một x chia hai, tất cả chia sin x chia hai." },
          { html: R`<div class="box ex"><span class="lbl">Được thêm: phần ảo</span></div>$$\sum_{k=1}^{n}\sin kx=\frac{\sin\frac{nx}{2}\sin\frac{(n+1)x}{2}}{\sin\frac x2}$$`,
            say: "Quà tặng của cách một: lấy phần ảo của E, ta có ngay tổng sin x cộng sin hai x cho đến sin n x, bằng sin n x chia hai nhân sin n cộng một x chia hai, chia sin x chia hai. Một phép tính số phức cho hai công thức lượng giác cùng lúc." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tổng triệt tiêu", title: "Nhân với 2 sin x/2 (≈ 2 phút)", scenes: [
        { title: "Nhân, viết ra, triệt tiêu", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $2\sin\frac x2\cdot\cos kx$ thành hiệu hai sin, rồi cho $k=1,2,3,\dots,n$.</div>`,
            say: "Cách hai, nhanh nhất cho bài này. Các bạn hãy dừng video và thử làm theo cách này trước. Nhân một số hạng cô sin k x với hai sin x chia hai, đổi tích thành hiệu hai sin. Sau đó cho k bằng một, hai, ba đến n và cộng lại.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Công thức tích thành tổng, $b=kx$, $a=\frac x2$:</span></div>$$2\sin\frac x2\cos kx=\sin\left(k+\tfrac12\right)x-\sin\left(k-\tfrac12\right)x$$`,
            say: "Bước một. Áp dụng công thức tích thành tổng với b bằng k x và a bằng x chia hai. Ta được hai sin x chia hai, cô sin k x, bằng sin của k cộng một phần hai nhân x, trừ sin của k trừ một phần hai nhân x. Để ý hai góc này cách nhau đúng x." },
          { html: R`<div class="step"><b class="n">2</b><span>Ba dòng đầu:</span></div>$$k=1:\ \sin\tfrac{3x}{2}-\sin\tfrac{x}{2}$$$$k=2:\ \sin\tfrac{5x}{2}-\sin\tfrac{3x}{2}$$$$k=3:\ \sin\tfrac{7x}{2}-\sin\tfrac{5x}{2}$$`,
            say: "Bước hai, viết ra vài dòng đầu. Với k bằng một: sin ba x chia hai trừ sin x chia hai. Với k bằng hai: sin năm x chia hai trừ sin ba x chia hai. Với k bằng ba: sin bảy x chia hai trừ sin năm x chia hai. Nhìn kỹ: số dương của dòng trên xuất hiện lại với dấu trừ ở dòng dưới." },
          { html: R`<div class="step"><b class="n">3</b><span>Hai dòng cuối:</span></div>$$k=n-1:$$$$\sin\left(n-\tfrac12\right)x-\sin\left(n-\tfrac32\right)x$$$$k=n:$$$$\sin\left(n+\tfrac12\right)x-\sin\left(n-\tfrac12\right)x$$`,
            say: "Bước ba, viết hai dòng cuối. Với k bằng n trừ một: sin của n trừ một phần hai nhân x, trừ sin của n trừ ba phần hai nhân x. Với k bằng n: sin của n cộng một phần hai nhân x, trừ sin của n trừ một phần hai nhân x. Số dương của dòng áp chót lại bị dòng cuối khử." },
          { html: R`<div class="step"><b class="n">4</b><span>Cộng tất cả: chỉ còn hai số hạng.</span></div>$$2\sin\frac x2\cdot S=\sin\left(n+\tfrac12\right)x-\sin\frac x2$$`,
            say: "Bước bốn, cộng tất cả n dòng. Các số hạng ở giữa triệt tiêu từng đôi một, giống như khi cộng các hiệu liên tiếp. Chỉ còn số dương của dòng cuối, sin n cộng một phần hai nhân x, và số âm của dòng đầu, trừ sin x chia hai. Vế trái là hai sin x chia hai nhân S." },
          { html: R`<div class="step"><b class="n">5</b><span>Tổng thành tích:<br>$A=\left(n+\frac12\right)x$, $B=\frac x2$</span></div>$$\frac{A+B}{2}=\frac{(n+1)x}{2}$$$$\frac{A-B}{2}=\frac{nx}{2}$$$$VP=2\cos\frac{(n+1)x}{2}\sin\frac{nx}{2}$$`,
            say: "Bước năm, biến vế phải thành tích. Nửa tổng của hai góc: n cộng một phần hai, cộng một phần hai, là n cộng một, chia hai, nhân x. Nửa hiệu: n cộng một phần hai, trừ một phần hai, là n, chia hai, nhân x. Vậy vế phải bằng hai cô sin n cộng một x chia hai, nhân sin n x chia hai." },
          { html: R`<div class="step"><b class="n">6</b><span>Chia hai vế cho $2\sin\frac x2\neq0$:</span></div>$$S=\frac{\cos\frac{(n+1)x}{2}\sin\frac{nx}{2}}{\sin\frac x2}$$<div class="callout">Trùng Cách 1 ✔</div>`,
            say: "Bước sáu, chia hai vế cho hai sin x chia hai, được phép vì sin x chia hai khác không. Số hai giản ước. Ta được S bằng cô sin n cộng một x chia hai, nhân sin n x chia hai, chia sin x chia hai. Trùng hoàn toàn với cách một, mà không hề dùng số phức." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Quy nạp theo n", title: "Chứng minh khi đã biết đáp số (≈ 3 phút)", scenes: [
        { title: "Cơ sở và bước quy nạp", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Chứng minh bằng quy nạp:$$S_n=\frac{\sin\left(n+\frac12\right)x}{2\sin\frac x2}-\frac12$$</div>`,
            say: "Cách ba, quy nạp. Các bạn hãy dừng video và thử làm theo cách này trước. Ta dùng dạng tương đương của đáp số: S n bằng sin của n cộng một phần hai nhân x, chia hai sin x chia hai, rồi trừ một phần hai. Hãy kiểm tra n bằng một và làm bước quy nạp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$n=1$: tử chung là $\sin\frac{3x}{2}-\sin\frac x2$.</span></div>$$\sin\tfrac{3x}{2}-\sin\tfrac x2=2\cos x\sin\tfrac x2$$$$S_1=\cos x\ \ ✔$$`,
            say: "Bước một, n bằng một. Quy đồng vế phải được sin ba x chia hai trừ sin x chia hai, tất cả chia hai sin x chia hai. Theo công thức tổng thành tích, tử bằng hai cô sin x sin x chia hai. Giản ước, còn cô sin x, đúng bằng S một." },
          { html: R`<div class="step"><b class="n">2</b><span>Giả sử đúng với $n$. Khi đó</span></div>$$S_{n+1}=S_n+\cos(n+1)x$$`,
            say: "Bước hai, giả sử công thức đúng với n. Tổng đến n cộng một bằng tổng đến n cộng thêm đúng một số hạng cô sin của n cộng một nhân x. Ta sẽ thay S n bằng công thức giả thiết, rồi gộp số hạng mới vào phân số." },
          { html: R`<div class="step"><b class="n">3</b><span>Viết $\cos(n+1)x$ cùng mẫu:</span></div>$$\cos(n+1)x=\frac{\sin\left(n+\frac32\right)x-\sin\left(n+\frac12\right)x}{2\sin\frac x2}$$`,
            say: "Bước ba, dùng đúng công thức tích thành tổng của cách hai với k bằng n cộng một. Cô sin n cộng một x bằng hiệu của sin n cộng ba phần hai x và sin n cộng một phần hai x, chia cho hai sin x chia hai. Bây giờ hai phân số đã cùng mẫu." },
          { html: R`<div class="step"><b class="n">4</b><span>Cộng lại, $\sin\left(n+\frac12\right)x$ triệt tiêu:</span></div>$$S_{n+1}=\frac{\sin\left(n+\frac32\right)x}{2\sin\frac x2}-\frac12$$`,
            say: "Bước bốn, cộng S n với số hạng mới. Sin n cộng một phần hai x xuất hiện một lần dấu cộng, một lần dấu trừ, nên triệt tiêu. Còn lại sin n cộng ba phần hai x chia hai sin x chia hai, trừ một phần hai. Đó đúng là công thức với n cộng một. Quy nạp xong." },
          { html: R`<div class="box warn"><span class="lbl">Hạn chế</span>Quy nạp chỉ <b>kiểm chứng</b> đáp số đã biết, không giúp tìm ra đáp số.</div>`,
            say: "Cách ba chặt chẽ và không cần ý tưởng đặc biệt, nhưng có hạn chế lớn: phải biết trước đáp số mới làm được. Trong bài thi hỏi tính tổng, các bạn không thể bắt đầu bằng quy nạp. Nó hợp với đề dạng chứng minh đẳng thức đã cho sẵn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Số phức</td><td>Ch. 0 §2.4</td><td>3 phút</td><td>cả sin, cos</td></tr><tr><td>2. Triệt tiêu</td><td>lớp 11</td><td>2 phút</td><td>chỉ cos</td></tr><tr><td>3. Quy nạp</td><td>lớp 11</td><td>3 phút</td><td>đề cho sẵn đáp số</td></tr></table>`,
            say: "So sánh. Cách một, số phức, khoảng ba phút, đáng dùng khi cần cả tổng sin lẫn tổng cô sin. Cách hai, tổng triệt tiêu, khoảng hai phút, nhanh nhất khi chỉ hỏi tổng cô sin. Cách ba, quy nạp, khoảng ba phút, chỉ dùng khi đề đã cho sẵn công thức và yêu cầu chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này: Cách 2</span>2 phút, không cần số phức. Nếu đề hỏi cả $\sum\cos$ và $\sum\sin$, hoặc có hệ số $r^k$ ⇒ <b>Cách 1</b>.</div>`,
            say: "Cho bài này, đề chỉ hỏi tổng cô sin, chọn cách hai. Nếu đề hỏi cả tổng cô sin và tổng sin thì chọn cách một, tính một lần được cả hai. Nếu đề có thêm hệ số r mũ k, cũng nên dùng số phức, vì khi đó tổng vẫn là cấp số nhân công bội r nhân e mũ i x, còn cách triệt tiêu không áp dụng trực tiếp được." },
          { html: R`<div class="box def"><span class="lbl">Lưu ý khi có hệ số $r^k$</span>Công bội $re^{ix}$ với $r\neq1$: không đặt nửa góc được, mà nhân cả tử và mẫu với <b>liên hợp của mẫu</b>.</div>`,
            say: "Một lưu ý nhỏ: khi có hệ số r khác một, mẫu là r e mũ i x trừ một, không viết gọn bằng nửa góc được. Lúc đó ta nhân cả tử và mẫu với liên hợp của mẫu, như phép chia số phức ở mục hai chấm hai, rồi mới lấy phần thực." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử 15 giây: $n=3$, $x=\frac\pi2$</span>Trực tiếp: $0-1+0=-1$.<br>Công thức:</div>$$\frac{\sin\frac{3\pi}{4}\cos\pi}{\sin\frac\pi4}=-1\ \ ✔$$`,
            say: "Mẹo thử lại mười lăm giây: lấy n bằng ba, x bằng pi chia hai. Tính trực tiếp: cô sin chín mươi độ bằng không, cô sin một trăm tám mươi bằng trừ một, cô sin hai trăm bảy mươi bằng không, tổng trừ một. Theo công thức: sin ba pi phần tư nhân cô sin pi, chia sin pi phần tư, cũng bằng trừ một. Khớp." },
          { html: R`<div class="box ex"><span class="lbl">Thử nữa: $n=1$</span></div>$$\frac{\sin\frac x2\cos x}{\sin\frac x2}=\cos x\ \ ✔$$<div class="callout">$n=1$ là phép thử nhanh nhất: phải ra đúng $\cos x$.</div>`,
            say: "Phép thử nhanh hơn nữa: thay n bằng một vào công thức. Sin x chia hai nhân cô sin x, chia sin x chia hai, ra đúng cô sin x. Nếu các bạn lỡ viết n chia hai thay cho n cộng một chia hai trong cô sin, phép thử này phát hiện ngay." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1</span>Tổng bắt đầu từ $k=1$, không phải $k=0$. Bắt đầu từ $0$ thì cộng thêm $1$.</div><div class="box warn"><span class="lbl">Bẫy 2</span>Quên nêu $\sin\frac x2\neq0$ (chính là $x\neq2k\pi$) trước khi chia.</div>`,
            say: "Hai bẫy. Một, tổng của đề bắt đầu từ k bằng một; nếu đề khác bắt đầu từ k bằng không thì đáp số phải cộng thêm một, vì cô sin không bằng một. Hai, chia cho sin x chia hai mà không nói vì sao nó khác không. Hãy ghi một dòng: x khác hai k pi nên sin x chia hai khác không." },
          { html: R`<div class="callout">⚡ Dấu hiệu nhìn nhanh: góc <b>cách đều</b> ⇒ nhân $2\sin\frac{\text{công sai}}{2}$, hoặc viết thành cấp số nhân số phức.</div>`,
            say: "Dấu hiệu nhìn nhanh cho cả họ bài này: thấy tổng sin hoặc cô sin mà các góc cách đều nhau, thì hoặc nhân với hai sin của nửa công sai để tổng triệt tiêu, hoặc viết thành một cấp số nhân số phức. Hai hướng này luôn chạy được." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bổ sung 4", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box q"><span class="lbl">Đáp số, $x\neq2k\pi$</span></div>$$S=\frac{\sin\frac{nx}{2}\cos\frac{(n+1)x}{2}}{\sin\frac x2}$$`,
            say: "Đáp số: S bằng sin n x chia hai, nhân cô sin n cộng một x chia hai, tất cả chia sin x chia hai, với x khác hai k pi. Cách nhớ: sin của nửa số hạng nhân góc, cô sin của góc trung bình, chia sin của nửa góc." },
          { html: R`<div class="callout">🎯 Góc trung bình của $x,\dots,nx$ là $\dfrac{(n+1)x}{2}$ — đó là góc trong $\cos$.</div>`,
            say: "Để ý góc trong cô sin chính là trung bình cộng của góc đầu x và góc cuối n x. Nhớ được điều này thì khó mà viết nhầm. Các bạn hãy tự luyện thêm bằng cách tính tổng sin theo cách hai, nhân với hai sin x chia hai và đổi tích thành hiệu hai cô sin. Cảm ơn các bạn đã xem." }
        ]}
      ]}
    ]
  };
})();
