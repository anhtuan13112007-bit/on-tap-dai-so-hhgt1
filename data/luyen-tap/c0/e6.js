/* Video giải bài — Chương 0, e6: Bài 6 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e6"] = {
    id: "g-e6", title: "Bài 6 — Tổng 1 cộng ω và các lũy thừa đến bậc n trừ 1: bốn cách giải", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 6</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $\omega$ là một căn bậc $n$ của đơn vị. Tính$$1+\omega+\cdots+\omega^{n-1}$$</div>`,
            say: "Chào các bạn. Đây là video bài sáu của chương không. Đề bài: cho ô mê ga là một căn bậc n của đơn vị. Hãy tính tổng một, cộng ô mê ga, cộng ô mê ga bình, cứ thế cho đến ô mê ga mũ n trừ một. Đề rất ngắn, nhưng có một cái bẫy mà rất nhiều bạn mắc phải." },
          { html: R`<div class="chips"><span class="chip c1">Dữ kiện duy nhất: $\omega^n=1$</span><span class="chip c2">Tổng có $n$ số hạng</span></div><div class="callout">Chữ <b>“một”</b> căn: $\omega$ là căn <b>bất kỳ</b>, có thể là $1$, không nhất thiết là $\cos\frac{2\pi}{n}+i\sin\frac{2\pi}{n}$.</div>`,
            say: "Mình gạch chân. Cả đề chỉ cho đúng một dữ kiện: ô mê ga mũ n bằng một. Tổng cần tính có n số hạng, từ số mũ không đến số mũ n trừ một. Chú ý chữ một: ô mê ga là một căn bất kỳ. Nó có thể là số một, có thể là trừ một, không nhất thiết là căn có góc hai pi trên n. Lời giải chỉ được dùng ô mê ga mũ n bằng một." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ $n=4$</span>$\omega$ có thể là $1,\ i,\ -1,\ -i$.</div><div class="callout">Đáp số có giống nhau cho cả bốn không?</div>`,
            say: "Lấy ví dụ n bằng bốn. Khi đó ô mê ga có thể là một, i, trừ một, hoặc trừ i. Cả bốn đều là căn bậc bốn của một. Câu hỏi là bốn lựa chọn đó có cho cùng một đáp số không. Hãy giữ câu hỏi này trong đầu, ta sẽ trả lời ngay sau phần lý thuyết." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 6: tổng lũy thừa căn của đơn vị</span></div><div class="callout">Số hạng sau $=$ số hạng trước $\times\,\omega$ ⇒ <b>cấp số nhân</b> công bội $\omega$.</div>`,
            say: "Nhận diện. Đây là dạng sáu: tổng các lũy thừa của căn đơn vị. Dấu hiệu rất rõ: mỗi số hạng bằng số hạng trước nhân với ô mê ga. Đó chính là một cấp số nhân công bội ô mê ga. Bài này là nền móng cho bài bảy, bài mười một và các tổng lượng giác." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: cấp số nhân — Ch. 0 §2.5</span></div><div class="chips"><span class="chip c2">Cách 2: nhân tổng với $\omega$ — §1.4</span></div><div class="chips"><span class="chip c3">Cách 3: phân tích $X^n-1$ — §3.5</span></div><div class="chips"><span class="chip c4">Cách 4: đa giác đều — §2.5, Ch. I §1.2</span></div>`,
            say: "Bài này có bốn cách. Cách một, công thức tổng cấp số nhân. Cách hai, nhân tổng với ô mê ga, dựa vào tính chất của trường. Cách ba, phân tích đa thức x mũ n trừ một, thuộc phần đa thức của chương không. Cách bốn, hình học bằng vectơ, mượn kiến thức chương một, rất dễ nhớ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Căn của đơn vị, trường, đa thức, vectơ", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5</span>Căn bậc $n$ của 1:</div>$$\cos\frac{2k\pi}{n}+i\sin\frac{2k\pi}{n}$$<div class="callout">$k=0,\dots,n-1$. $k=0$ cho số $1$: luôn là một căn.</div>`,
            say: "Trước hết, mục hai chấm năm. Các căn bậc n của một gồm n số phức, modul bằng một, góc hai k pi chia n, với k từ không đến n trừ một. Trong đó k bằng không cho đúng số một. Như vậy số một luôn là một căn bậc n của đơn vị, với mọi n. Đây là trường hợp đặc biệt phải để ý." },
          { html: R`<div class="box thm"><span class="lbl">Cách 1 — cấp số nhân</span></div>$$1+q+\cdots+q^{n-1}=\frac{1-q^n}{1-q}$$<div class="callout">Chỉ khi $q\neq1$.</div>`,
            say: "Cho cách một: tổng cấp số nhân. Một cộng q cộng dần đến q mũ n trừ một bằng một trừ q mũ n, chia một trừ q. Điều kiện bắt buộc là q khác một, vì nếu q bằng một thì mẫu bằng không, công thức vô nghĩa." },
          { html: R`<div class="box thm"><span class="lbl">Cách 2 — Ch. 0 §1.4</span>$\mathbb C$ là trường, nên:</div>$$ab=0\implies a=0\ \text{hoặc}\ b=0$$<div class="callout">Vì nếu $a\neq0$, nhân hai vế với $a^{-1}$ được $b=0$.</div>`,
            say: "Cho cách hai, mục một chấm bốn. Tập số phức là một trường. Trong trường, tích hai số bằng không thì ít nhất một số bằng không. Lý do: nếu a khác không thì a có nghịch đảo, nhân hai vế của a b bằng không với nghịch đảo đó, ta được b bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Cách 3 — Ch. 0 §3.5</span>$1$ là nghiệm của $X^n-1$ ⇒</div>$$X^n-1=(X-1)Q(X)$$<div class="callout">$Q(X)=X^{n-1}+\cdots+X+1$</div>`,
            say: "Cho cách ba, mục ba chấm năm, định lý Bézout. Thay x bằng một vào x mũ n trừ một được không, nên một là nghiệm, và đa thức này chia hết cho x trừ một. Thương là x mũ n trừ một, cộng dần xuống đến x, cộng một. Thương ấy có đúng hình dạng của tổng ta cần." },
          { html: R`<div class="box thm"><span class="lbl">Cách 4 — Ch. I §1.2 và Ch. 0 §2.4</span>• Số phức $a+ib$ ↔ vectơ $(a,b)$; cộng số phức $=$ cộng vectơ.<br>• Nhân với $\omega$ ($|\omega|=1$) $=$ <b>quay</b> góc $\arg\omega$.</div>`,
            say: "Cho cách bốn. Mỗi số phức a cộng i b ứng với một vectơ có tọa độ a, b, và cộng số phức chính là cộng vectơ như ở chương một. Còn theo mục hai chấm bốn, nhân với một số phức có modul bằng một nghĩa là quay vectơ quanh gốc một góc bằng argument của số đó, không làm đổi độ dài." }
        ]}
      ]},

      /* ================= KHÁM PHÁ ================= */
      { sec: "Thử trường hợp nhỏ", title: "n = 4: bốn lựa chọn của ω", scenes: [
        { title: "Đoán đáp số trước khi chứng minh", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $1+\omega+\omega^2+\omega^3$ lần lượt với $\omega=1,\ i,\ -1,\ -i$.</div>`,
            say: "Bây giờ các bạn hãy dừng video và thử tính trước. Với n bằng bốn, tính tổng một cộng ô mê ga cộng ô mê ga bình cộng ô mê ga mũ ba, lần lượt cho ô mê ga bằng một, bằng i, bằng trừ một, và bằng trừ i. Tính tay, nhớ i bình bằng trừ một.", wait: 75 },
          { html: R`<div class="box ex"><span class="lbl">$\omega=1$</span>$1+1+1+1=4$</div><div class="box ex"><span class="lbl">$\omega=i$</span>$1+i-1-i=0$</div>`,
            say: "Với ô mê ga bằng một: bốn số hạng đều bằng một, tổng bằng bốn. Với ô mê ga bằng i: các số hạng là một, i, i bình bằng trừ một, i mũ ba bằng trừ i. Cộng lại, một trừ một bằng không, i trừ i bằng không, tổng bằng không." },
          { html: R`<div class="box ex"><span class="lbl">$\omega=-1$</span>$1-1+1-1=0$</div><div class="box ex"><span class="lbl">$\omega=-i$</span>$1-i-1+i=0$</div><div class="callout">Dự đoán: $\omega=1$ ⇒ $n$; $\omega\neq1$ ⇒ $0$.</div>`,
            say: "Với ô mê ga bằng trừ một: một trừ một cộng một trừ một, bằng không. Với ô mê ga bằng trừ i: một, trừ i, trừ một, cộng i, cũng bằng không. Vậy câu trả lời cho câu hỏi lúc đầu là không giống nhau: ô mê ga bằng một cho tổng bằng n, ba lựa chọn còn lại cho tổng bằng không. Giờ ta chứng minh tổng quát." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tổng cấp số nhân", title: "Chia hai trường hợp (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết đủ hai trường hợp $\omega=1$ và $\omega\neq1$.</div>`,
            say: "Cách một, tổng cấp số nhân. Các bạn hãy dừng video và thử làm theo cách này trước. Viết đầy đủ lời giải, chia hai trường hợp: ô mê ga bằng một và ô mê ga khác một. Ở mỗi trường hợp ghi rõ mình đã dùng điều gì.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Gọi $T=1+\omega+\cdots+\omega^{n-1}$.<br><b>Trường hợp $\omega=1$</b>:</span></div>$$T=1+1+\cdots+1=n$$`,
            say: "Gọi tổng cần tính là T. Trường hợp thứ nhất, ô mê ga bằng một. Lũy thừa nào của một cũng bằng một, nên T là tổng của n số một. Đếm số hạng: số mũ chạy từ không đến n trừ một, tổng cộng n số. Vậy T bằng n. Trường hợp này không được dùng công thức cấp số nhân." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Trường hợp $\omega\neq1$</b>: cấp số nhân công bội $\omega$, có $n$ số hạng.</span></div>$$T=\frac{1-\omega^n}{1-\omega}$$`,
            say: "Trường hợp thứ hai, ô mê ga khác một. Lúc này một trừ ô mê ga khác không nên được chia. Áp dụng công thức tổng cấp số nhân với số hạng đầu là một, công bội ô mê ga, n số hạng: T bằng một trừ ô mê ga mũ n, chia cho một trừ ô mê ga." },
          { html: R`<div class="step"><b class="n">3</b><span>Dùng dữ kiện $\omega^n=1$:</span></div>$$T=\frac{1-1}{1-\omega}=0$$`,
            say: "Đến đây mới dùng dữ kiện của đề. Ô mê ga là căn bậc n của đơn vị nên ô mê ga mũ n bằng một. Tử số bằng một trừ một, bằng không. Mẫu khác không. Vậy T bằng không. Lưu ý ta không hề cần biết ô mê ga cụ thể là căn nào." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span></div>$$T=\begin{cases}n, & \omega=1\\ 0, & \omega\neq1\end{cases}$$`,
            say: "Kết luận: tổng bằng n nếu ô mê ga bằng một, và bằng không nếu ô mê ga khác một. Đối chiếu với thử nghiệm n bằng bốn: ô mê ga bằng một cho bốn, ba căn còn lại cho không, hoàn toàn khớp." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhân tổng với ω", title: "Không cần phép chia (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $\omega T$ thành từng số hạng và so với $T$.</div>`,
            say: "Cách hai, nhân tổng với ô mê ga. Các bạn hãy dừng video và thử làm theo cách này trước. Viết ô mê ga nhân T ra từng số hạng, rồi so sánh với T xem số nào có mặt ở cả hai bên.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân phân phối vào từng số hạng:</span></div>$$\omega T=\omega+\omega^2+\cdots+\omega^{n}$$`,
            say: "Bước một: nhân ô mê ga vào từng số hạng của T, theo tính phân phối trong trường. Một thành ô mê ga, ô mê ga thành ô mê ga bình, cứ thế, số hạng cuối ô mê ga mũ n trừ một thành ô mê ga mũ n. Mọi số mũ tăng thêm một đơn vị." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay $\omega^n=1$, đưa lên đầu:</span></div>$$\omega T=1+\omega+\cdots+\omega^{n-1}$$$$\omega T=T$$`,
            say: "Bước hai: số hạng cuối ô mê ga mũ n bằng một. Đưa số một này lên đầu, ta được một cộng ô mê ga cộng dần đến ô mê ga mũ n trừ một, đúng bằng T ban đầu. Vậy ô mê ga nhân T bằng T. Các số hạng chỉ được xoay vòng, không thêm không bớt." },
          { html: R`<div class="step"><b class="n">3</b><span>Chuyển vế, đặt nhân tử chung:</span></div>$$(\omega-1)T=0$$<div class="callout">$\omega\neq1$ ⇒ $T=0$ (trường không có ước của 0).<br>$\omega=1$ ⇒ tính trực tiếp $T=n$.</div>`,
            say: "Bước ba: chuyển T sang vế trái rồi đặt nhân tử chung, được ô mê ga trừ một, nhân T, bằng không. Nếu ô mê ga khác một thì thừa số đầu khác không, nên T bằng không. Nếu ô mê ga bằng một thì đẳng thức này chỉ là không bằng không, không cho biết gì, ta phải tính trực tiếp, được T bằng n." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Phân tích đa thức", title: "Thay X bằng ω (≈ 1 phút)", scenes: [
        { title: "Một hằng đẳng thức, một phép thế", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Kiểm lại $X^n-1=(X-1)(X^{n-1}+\cdots+1)$, rồi chọn giá trị thay cho $X$.</div>`,
            say: "Cách ba, phân tích đa thức. Các bạn hãy dừng video và thử làm theo cách này trước. Kiểm lại hằng đẳng thức x mũ n trừ một bằng x trừ một, nhân với tổng các lũy thừa của x, rồi nghĩ xem nên thay x bằng số nào.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển vế phải: nhân với $X$</span></div>$$X^n+X^{n-1}+\cdots+X$$<div class="step"><b class="n">2</b><span>Nhân với $-1$</span></div>$$-X^{n-1}-\cdots-X-1$$`,
            say: "Kiểm lại hằng đẳng thức. Lấy x nhân với ngoặc tổng, được x mũ n, cộng x mũ n trừ một, cộng dần đến x. Lấy trừ một nhân với ngoặc tổng, được trừ x mũ n trừ một, trừ dần đến x, trừ một. Đây là hai dòng ta sẽ cộng lại với nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>Cộng hai dòng, các số hạng giữa triệt tiêu:</span></div>$$(X-1)(X^{n-1}+\cdots+1)=X^n-1$$`,
            say: "Cộng hai dòng: x mũ n trừ một ở dòng trên khử với trừ x mũ n trừ một ở dòng dưới, và cứ như thế cho đến x khử với trừ x. Chỉ còn lại x mũ n và trừ một. Vậy hằng đẳng thức đúng với mọi x, kể cả khi x là số phức." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay $X=\omega$:</span></div>$$(\omega-1)T=\omega^n-1=0$$<div class="callout">Lại được $(\omega-1)T=0$ ⇒ như Cách 2.</div>`,
            say: "Bây giờ thay x bằng ô mê ga. Ngoặc tổng trở thành T, vế phải là ô mê ga mũ n trừ một, bằng không. Ta được ô mê ga trừ một, nhân T, bằng không, đúng đẳng thức của cách hai. Kết luận y như cũ: ô mê ga khác một thì T bằng không, ô mê ga bằng một thì T bằng n." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Đa giác đều", title: "Hình ảnh để nhớ lâu", scenes: [
        { title: "Quay mà hình không đổi", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Vẽ 5 vectơ $1,\omega,\dots,\omega^4$ với $\omega$ góc $72^\circ$. Quay cả hình $72^\circ$ thì vectơ tổng thế nào?</div>`,
            say: "Cách bốn, hình học. Các bạn hãy dừng video và thử làm theo cách này trước. Lấy n bằng năm, ô mê ga có góc bảy mươi hai độ. Vẽ năm vectơ từ gốc tọa độ, rồi quay cả hình thêm bảy mươi hai độ. Hãy nghĩ xem vectơ tổng phải thỏa điều gì.", wait: 90 },
          { html: R`<svg viewBox="0 0 220 220" style="width:100%;max-width:240px;display:block;margin:0 auto" fill="none" stroke="currentColor"><circle cx="110" cy="110" r="75" opacity="0.35"/><polygon points="185,110 133.2,38.7 49.3,65.9 49.3,154.1 133.2,181.3" opacity="0.5"/><path d="M110 110L185 110M110 110L133.2 38.7M110 110L49.3 65.9M110 110L49.3 154.1M110 110L133.2 181.3" stroke-width="2.5"/><g fill="currentColor" stroke="none" font-size="15" text-anchor="middle"><text x="201" y="115">1</text><text x="139" y="26">ω</text><text x="34" y="60">ω²</text><text x="34" y="172">ω³</text><text x="139" y="204">ω⁴</text><text x="126" y="128">O</text></g></svg><div style="height:52px"></div>`,
            say: "Đây là hình vẽ. Năm số một, ô mê ga, ô mê ga bình, ô mê ga mũ ba, ô mê ga mũ bốn là năm vectơ dài bằng một, hai vectơ kề nhau lệch nhau bảy mươi hai độ. Đầu mút của chúng là năm đỉnh của một ngũ giác đều nội tiếp đường tròn đơn vị. Tổng T là tổng của năm vectơ này." },
          { html: R`<div class="step"><b class="n">1</b><span>Quay góc $72^\circ$: $1\to\omega\to\omega^2\to\cdots\to\omega^4\to1$.</span></div><div class="step"><b class="n">2</b><span>Tập 5 vectơ <b>không đổi</b> ⇒ tổng $T$ không đổi khi quay.</span></div>`,
            say: "Quay cả hình bảy mươi hai độ. Vectơ một đi đến chỗ ô mê ga, ô mê ga đến chỗ ô mê ga bình, cứ thế, và ô mê ga mũ bốn quay về một. Năm vectơ sau khi quay vẫn là đúng năm vectơ cũ. Do đó tổng của chúng sau khi quay cũng chính là tổng cũ." },
          { html: R`<div class="step"><b class="n">3</b><span>Vectơ quay $72^\circ$ mà vẫn là chính nó ⇒ chỉ có thể là $\vec0$.</span></div>$$T=0$$`,
            say: "Một vectơ khác không, quay bảy mươi hai độ quanh gốc, thì phải đổi hướng, không thể trùng lại chính nó. Vậy vectơ tổng chỉ có thể là vectơ không, nghĩa là T bằng không. Lập luận này không cần một phép tính nào, chỉ dùng tính đối xứng của đa giác đều." },
          { html: R`<div class="box thm"><span class="lbl">Tổng quát, $\omega\neq1$</span>Nhân với $\omega$ $=$ quay góc $\arg\omega\neq0$; nó chỉ hoán vị $1,\omega,\dots,\omega^{n-1}$ ⇒ $T=\vec0$.</div><div class="callout">Ví dụ $n=4$, $\omega=-1$: đi nhiều vòng $1,-1,1,-1$ — vẫn triệt tiêu.</div>`,
            say: "Tổng quát, với ô mê ga khác một, góc quay khác không nên lập luận vẫn đúng. Có thể các vectơ không tạo đủ n đỉnh khác nhau mà đi nhiều vòng, ví dụ n bằng bốn, ô mê ga bằng trừ một cho một, trừ một, một, trừ một. Phép quay một trăm tám mươi độ vẫn chỉ hoán vị chúng, và tổng vẫn bằng không. Đây thực chất là cách hai, viết bằng hình." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Cấp số nhân</td><td>0 §2.5</td><td>1 phút</td><td>quen nhất</td></tr><tr><td>2. Nhân $\omega$</td><td>0 §1.4</td><td>1 phút</td><td>an toàn nhất</td></tr><tr><td>3. Đa thức</td><td>0 §3.5</td><td>1 phút</td><td>đang học đa thức</td></tr><tr><td>4. Đa giác</td><td>0 §2.5, I</td><td>1 phút</td><td>để nhớ</td></tr></table>`,
            say: "So sánh bốn cách, cách nào cũng khoảng một phút. Cách một, cấp số nhân, quen thuộc nhất. Cách hai, nhân với ô mê ga, không có phép chia. Cách ba, phân tích đa thức, gắn với phần đa thức của chương. Cách bốn, hình học, chủ yếu để hiểu và nhớ, không nên viết làm lời giải chính nếu đề yêu cầu chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn: Cách 1 hoặc Cách 2</span>Ngang nhau. Cách 2 an toàn hơn vì <b>không có phép chia</b>, khỏi lo mẫu bằng 0.</div>`,
            say: "Cho bài này, chọn cách một hoặc cách hai, hai cách ngang nhau. Cách hai an toàn hơn một chút vì không có phép chia, không lo mẫu bằng không. Quy tắc chung: gặp tổng các lũy thừa liên tiếp thì nghĩ đến cấp số nhân, và nếu quên công thức thì nhân cả tổng với công bội rồi trừ đi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy lớn nhất</span>Chỉ ghi “tổng bằng $0$” là <b>mất điểm</b>. Phải đủ hai trường hợp.</div>`,
            say: "Bẫy lớn nhất của bài này: chỉ trả lời tổng bằng không. Câu đó sai khi ô mê ga bằng một, và sẽ bị trừ điểm. Đề nói một căn bậc n của đơn vị, mà số một cũng là một căn như thế. Vì vậy đáp số luôn phải có hai dòng." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử 10 giây</span>$n=2$, $\omega=-1$: $1-1=0$ ✔<br>$n=4$, $\omega=i$: $1+i-1-i=0$ ✔</div>`,
            say: "Cách thử lại mười giây. Lấy n bằng hai, ô mê ga bằng trừ một: một cộng trừ một bằng không. Lấy n bằng bốn, ô mê ga bằng i: một cộng i trừ một trừ i bằng không. Với ô mê ga bằng một thì tổng hiển nhiên bằng n. Chỉ cần vài giây là yên tâm." },
          { html: R`<div class="box warn"><span class="lbl">Đừng tự gán</span>$\omega$ là căn <b>bất kỳ</b>: không viết “$\omega=\cos\frac{2\pi}{n}+i\sin\frac{2\pi}{n}$”. Chỉ dùng $\omega^n=1$.</div>`,
            say: "Lỗi thứ hai: tự gán ô mê ga là căn có góc hai pi trên n rồi mới tính. Như vậy các bạn mới chứng minh cho một trường hợp riêng, chưa đủ. Đề cho ô mê ga bất kỳ, và cả bốn cách ở trên đều chỉ dùng đúng một điều là ô mê ga mũ n bằng một." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$1+\omega+\cdots+\omega^{n-1}=\begin{cases}n, & \omega=1\\ 0, & \omega\neq1\end{cases}$$`,
            say: "Đáp số bài sáu: tổng một cộng ô mê ga cộng dần đến ô mê ga mũ n trừ một bằng n khi ô mê ga bằng một, và bằng không khi ô mê ga khác một. Nhớ ghi đủ cả hai trường hợp khi viết vào bài thi." },
          { html: R`<div class="callout">🎯 Tổng cấp số nhân: <b>hỏi ngay “công bội có bằng 1 không?”</b>. Bài 7 dùng lại kết quả này với $q=\omega^p$.</div>`,
            say: "Điều cần mang vào phòng thi: trước mọi tổng cấp số nhân, hãy tự hỏi công bội có bằng một không. Ngay sau bài này, các bạn làm bài bảy: chỉ cần đặt q bằng ô mê ga mũ p là đưa được về đúng bài sáu. Cảm ơn các bạn đã xem." }
        ]}
      ]}
    ]
  };
})();
