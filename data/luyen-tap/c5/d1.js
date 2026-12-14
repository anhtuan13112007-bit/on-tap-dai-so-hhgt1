/* Video giải bài — Chương 5, d1: Dạng 1 — ví dụ mẫu (ký số của σ = 3 1 4 2 và dấu của một hạng tử) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d1"] = {
    id: "g-d1", title: "Dạng 1 — Đếm nghịch thế, tính ký số và dấu của hạng tử trong định thức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 1 — Ký số, dấu của hạng tử</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Tính ký số của $\sigma=3\,1\,4\,2$ và cho biết dấu của hạng tử $a_{31}a_{12}a_{43}a_{24}$ trong định thức cấp 4.</div>`,
            say: "Chào em. Đây là video về cả dạng một của chương năm: tính ký số của một hoán vị và tìm dấu của một hạng tử trong định thức. Ví dụ mẫu: tính ký số của hoán vị sigma bằng ba, một, bốn, hai, rồi cho biết hạng tử a ba một, a một hai, a bốn ba, a hai bốn mang dấu gì trong định thức cấp bốn. Video này dạy cả dạng, nên thầy sẽ giải ví dụ bằng nhiều cách." },
          { html: R`<div class="chips"><span class="chip c1">cấp $n=4$</span><span class="chip c2">$\sigma=3\,1\,4\,2$</span><span class="chip c3">hạng tử $a_{31}a_{12}a_{43}a_{24}$</span></div><div class="callout">Hai câu hỏi: (1) $\epsilon(\sigma)=\,?$ (2) dấu của hạng tử. Đáp số: $\epsilon(\sigma)=-1$; hạng tử mang dấu $-$.</div>`,
            say: "Thầy gạch chân dữ kiện. Một: định thức cấp bốn, tức là hoán vị của các số từ một đến bốn. Hai: hoán vị sigma viết dưới dạng một dãy, sigma của một bằng ba, sigma của hai bằng một, sigma của ba bằng bốn, sigma của bốn bằng hai. Ba: hạng tử có bốn thừa số. Đáp số để em đối chiếu: ký số bằng âm một, và hạng tử mang dấu trừ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra dạng 1", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 1 — dấu hiệu nhận ra</span>Đề cho một <b>hoán vị</b> $\sigma$ và hỏi: số nghịch thế, chẵn hay lẻ, ký số $\epsilon(\sigma)$; hoặc cho một <b>tích $a_{i_11}a_{i_22}\cdots$</b> và hỏi hạng tử đó có mặt trong $\det A$ với dấu gì.</div>`,
            say: "Nhận diện dạng. Dấu hiệu thứ nhất: đề cho một hoán vị, tức một dãy số đôi một khác nhau, và hỏi số nghịch thế, hoặc chẵn lẻ, hoặc ký số. Dấu hiệu thứ hai: đề cho một tích của các phần tử a chỉ số dòng cột, và hỏi tích đó có là hạng tử của định thức hay không, nếu có thì dấu cộng hay dấu trừ. Cả hai đều quy về ký số của một hoán vị." },
          { html: R`<ol class="step-list"><li>Viết $\sigma$ dạng dòng; mỗi số đếm các số <b>nhỏ hơn đứng sau</b> nó (§1.2).</li><li>Cộng lại được $N$; $\epsilon(\sigma)=(-1)^N$ (§1.3).</li><li>Hạng tử $a_{\sigma(1)1}\cdots a_{\sigma(n)n}$ có dấu $\epsilon(\sigma)$ (§1.4).</li></ol>`,
            say: "Ba bước chung của cả dạng. Bước một: viết hoán vị thành một dãy, với mỗi số đếm xem bên phải nó có bao nhiêu số nhỏ hơn. Bước hai: cộng các số đếm lại được số nghịch thế N, ký số bằng âm một mũ N. Bước ba: với hạng tử, sắp các thừa số theo cột một, hai, ba, đến n, đọc chỉ số dòng để được hoán vị sigma, dấu của hạng tử chính là ký số của sigma." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đếm nghịch thế — §1.2–1.3</span><span class="chip c2">Cách 2: đổi chỗ hai số kề nhau — §1.3</span><span class="chip c3">Cách 3: chu trình (ngoài GT)</span><span class="chip c4">Cách 4: dấu hạng tử — §1.4</span></div>`,
            say: "Ví dụ này có bốn cách. Cách một: đếm nghịch thế, đúng như giáo trình. Cách hai: đếm số lần đổi chỗ hai số đứng kề nhau để đưa hoán vị về dãy một, hai, ba, bốn. Cách ba: phân tích hoán vị thành chu trình. Cách này nằm ngoài giáo trình, nhưng rất nhanh với hoán vị dài, thầy sẽ nói rõ ranh giới. Cách bốn: chuyên cho câu hỏi dấu của hạng tử, có thêm cách kiểm bằng sắp theo dòng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Hoán vị, nghịch thế, ký số, định thức, chu trình", scenes: [
        { title: "Hoán vị và nghịch thế", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §1.1–1.2</span>Hoán vị $\sigma$ của $J_n=\{1,\dots,n\}$ viết $\sigma(1)\sigma(2)\cdots\sigma(n)$. Cặp $(\sigma(i),\sigma(j))$ với $i\lt j$ mà $\sigma(i)>\sigma(j)$ là một <b>nghịch thế</b>: số đứng trước <b>lớn hơn</b> số đứng sau.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục một chấm một và một chấm hai. Hoán vị của các số từ một đến n là một dãy gồm đúng n số đó, mỗi số xuất hiện một lần. Nghịch thế là một cặp số trong dãy, mà số đứng trước lại lớn hơn số đứng sau. Chú ý: ta đếm cặp số, mỗi cặp một lần, chứ không đếm cặp vị trí." }
        ]},
        { title: "Ký số", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §1.3 — ký số</span>$$\epsilon(\sigma)=(-1)^{N},\quad N=\text{số nghịch thế của }\sigma.$$<br>$N$ chẵn ⇒ $\sigma$ chẵn, $\epsilon=+1$; $N$ lẻ ⇒ $\sigma$ lẻ, $\epsilon=-1$.</div>`,
            say: "Lý thuyết thứ hai, mục một chấm ba. Ký số của sigma bằng âm một mũ N, trong đó N là số nghịch thế. Nếu N chẵn thì sigma là hoán vị chẵn, ký số bằng dương một. Nếu N lẻ thì sigma là hoán vị lẻ, ký số bằng âm một. Như vậy muốn biết ký số, ta chỉ cần biết số nghịch thế chẵn hay lẻ, không cần biết chính xác bao nhiêu." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.3 — tính chất</span>(i) Chuyển vị $\tau$: $\epsilon(\tau)=-1$.<br>(ii) $\epsilon(\sigma\circ\sigma')=\epsilon(\sigma)\epsilon(\sigma')$, $\epsilon(\mathrm{id})=1$.<br>(iii) $\epsilon(\sigma^{-1})=\epsilon(\sigma)$.</div>`,
            say: "Ba tính chất của ký số, cũng ở mục một chấm ba. Một: chuyển vị, tức hoán vị chỉ đổi chỗ hai phần tử, có ký số âm một. Hai: ký số của hợp hai hoán vị bằng tích hai ký số, và hoán vị đồng nhất có ký số dương một. Ba: hoán vị ngược có cùng ký số với hoán vị ban đầu. Ba tính chất này là nền cho các cách hai, ba và bốn." }
        ]},
        { title: "Định thức và hạng tử", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §1.4</span>$$\det A=\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)\,a_{\sigma(1)1}a_{\sigma(2)2}\cdots a_{\sigma(n)n}.$$Mỗi hạng tử: $n$ phần tử <b>không cùng dòng, không cùng cột</b>, kèm dấu $\epsilon(\sigma)$.</div>`,
            say: "Lý thuyết thứ ba, mục một chấm bốn: định nghĩa định thức. Định thức là tổng, lấy trên mọi hoán vị sigma, của ký số của sigma nhân tích a sigma một một, a sigma hai hai, và cứ thế đến a sigma n n. Nhìn chỉ số cột chạy từ một đến n theo thứ tự, còn chỉ số dòng là hoán vị sigma. Mỗi hạng tử có n phần tử, không hai phần tử nào cùng dòng hay cùng cột." }
        ]},
        { title: "Chu trình (ngoài giáo trình)", kind: "concept", steps: [
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — chu trình</span>Đi theo $i\to\sigma(i)\to\sigma(\sigma(i))\to\cdots$ cho đến khi quay về $i$: được một <b>chu trình</b> độ dài $k$. Nó là tích của $k-1$ chuyển vị ⇒ góp $(-1)^{k-1}$ vào $\epsilon(\sigma)$.</div>`,
            say: "Lý thuyết thứ tư, và đây là phần ngoài giáo trình, thầy nói rõ để em biết. Giáo trình không dạy khái niệm chu trình. Nhưng nó là hệ quả trực tiếp của hai điều giáo trình có: mọi hoán vị là hợp của các chuyển vị, ở mục một chấm một, và ký số của chuyển vị bằng âm một, ở mục một chấm ba. Một chu trình độ dài k viết được thành k trừ một chuyển vị, nên góp thừa số âm một mũ k trừ một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đếm nghịch thế", title: "Đếm số nhỏ hơn đứng sau mỗi số (≈ 1 phút)", scenes: [
        { title: "Ký số của 3 1 4 2 bằng cách đếm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\epsilon(3\,1\,4\,2)$: với mỗi số, đếm các số nhỏ hơn nó đứng <b>bên phải</b>; cộng lại; lấy $(-1)^N$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: với mỗi số trong dãy ba, một, bốn, hai, đếm xem bên phải nó có bao nhiêu số nhỏ hơn nó, ghi số đếm dưới mỗi số, rồi cộng lại và lấy âm một mũ tổng đó.", wait: 60 },
          { html: R`$$\sigma=3\;1\;4\;2$$<div class="callout">Số $3$: bên phải có $1,4,2$. Nhỏ hơn $3$ là $1$ và $2$ ⇒ <b>2</b> nghịch thế $(3,1),(3,2)$.</div>`,
            say: "Số thứ nhất là ba. Bên phải nó có các số một, bốn, hai. Trong đó nhỏ hơn ba là số một và số hai, tức là hai số. Vậy số ba tạo ra hai nghịch thế, là cặp ba một và cặp ba hai." },
          { html: R`<div class="callout">Số $1$: bên phải $4,2$, không số nào nhỏ hơn $1$ ⇒ <b>0</b>.<br>Số $4$: bên phải chỉ có $2$, nhỏ hơn $4$ ⇒ <b>1</b> nghịch thế $(4,2)$.<br>Số $2$: không còn số nào bên phải ⇒ <b>0</b>.</div>`,
            say: "Số thứ hai là một. Bên phải là bốn và hai, không số nào nhỏ hơn một, nên đóng góp không. Số thứ ba là bốn. Bên phải chỉ có số hai, nhỏ hơn bốn, nên đóng góp một nghịch thế, là cặp bốn hai. Số cuối cùng là hai, bên phải không còn số nào, nên đóng góp không." },
          { html: R`$$N=2+0+1+0=3$$$$\epsilon(\sigma)=(-1)^3=-1$$<div class="callout">Ba nghịch thế: $(3,1),(3,2),(4,2)$ — khớp với giáo trình. $\sigma$ là hoán vị <b>lẻ</b>.</div>`,
            say: "Cộng lại: hai cộng không cộng một cộng không bằng ba. Số nghịch thế là ba, là số lẻ. Vậy ký số của sigma bằng âm một mũ ba, bằng âm một. Ba nghịch thế đó là ba một, ba hai và bốn hai, đúng như ví dụ trong giáo trình, mục một chấm hai. Đây là đáp số câu một: sigma là hoán vị lẻ." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đổi chỗ hai số kề nhau", title: "Đưa về 1 2 3 4 và đếm số lần đổi chỗ (≈ 1 phút)", scenes: [
        { title: "Đếm số lần đổi chỗ kề nhau", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Mỗi lần đổi chỗ hai số <b>đứng kề nhau</b> thì ký số đổi dấu. Cần bao nhiêu lần để đưa $3\,1\,4\,2$ về $1\,2\,3\,4$?</div>`,
            say: "Cách hai. Em hãy dừng video và thử trước. Gợi ý: mỗi lần đổi chỗ hai số đứng cạnh nhau, ký số đảo dấu. Hãy đổi chỗ liên tiếp để đưa ba, một, bốn, hai về dãy một, hai, ba, bốn, và đếm số lần đổi chỗ. Số lần chẵn thì ký số dương một, số lần lẻ thì ký số âm một.", wait: 60 },
          { html: R`<div class="callout">Vì sao đúng? Đổi chỗ hai số kề nhau chỉ thay đổi tình trạng của <b>chính cặp ấy</b> (nghịch thế ↔ không nghịch thế); các cặp khác giữ nguyên. Vậy $N$ tăng hoặc giảm đúng $1$ ⇒ tính chẵn lẻ <b>đảo</b> (§1.3).</div>`,
            say: "Trước hết hiểu vì sao cách này đúng. Khi đổi chỗ hai số đứng cạnh nhau, chỉ riêng cặp hai số đó đổi tình trạng: từ nghịch thế thành không nghịch thế hoặc ngược lại. Với bất kỳ số thứ ba nào, vị trí của nó so với hai số này vẫn như cũ. Vậy số nghịch thế tăng hoặc giảm đúng một, nên tính chẵn lẻ bị đảo." },
          { html: R`$$3\,1\,4\,2\ \longrightarrow\ \mathbf{1\,3}\,4\,2$$<div class="callout">Lần 1: đổi chỗ $3$ và $1$ (hai số đầu, kề nhau) — đưa số $1$ về đầu.</div>`,
            say: "Lần thứ nhất: số một đang ở vị trí thứ hai, ta đổi chỗ nó với số ba đứng ngay trước. Dãy trở thành một, ba, bốn, hai. Bây giờ số một đã ở đúng vị trí đầu tiên." },
          { html: R`$$1\,3\,4\,2\ \longrightarrow\ 1\,3\,\mathbf{2\,4}$$<div class="callout">Lần 2: đổi chỗ $4$ và $2$ (kề nhau) — đưa số $2$ lên trước số $4$.</div>`,
            say: "Lần thứ hai: số hai ở cuối, ta đổi chỗ nó với số bốn đứng ngay trước. Dãy trở thành một, ba, hai, bốn. Số bốn đã về đúng vị trí cuối." },
          { html: R`$$1\,3\,2\,4\ \longrightarrow\ 1\,\mathbf{2\,3}\,4$$<div class="callout">Lần 3: đổi chỗ $3$ và $2$ ⇒ đạt $1\,2\,3\,4$ (không có nghịch thế). Tổng: <b>3 lần</b>.</div>`,
            say: "Lần thứ ba: đổi chỗ ba và hai đứng cạnh nhau, ta được dãy một, hai, ba, bốn, dãy này không có nghịch thế nào. Tổng cộng ba lần đổi chỗ kề nhau." },
          { html: R`$$\epsilon(\sigma)=(-1)^3\cdot\epsilon(1\,2\,3\,4)=(-1)^3\cdot1=-1$$<div class="callout">Khớp Cách 1. Mỗi lần đổi chỗ một cặp kề đang nghịch thế, nên số lần đổi đúng bằng $N=3$.</div>`,
            say: "Kết luận: ba lần đảo dấu từ dãy một, hai, ba, bốn có ký số dương một, nên ký số của sigma bằng âm một mũ ba, bằng âm một. Khớp với cách một. Thực ra ở đây mỗi lần ta đổi chỗ một cặp kề nhau đang là nghịch thế, nên mỗi lần xóa đúng một nghịch thế, và số lần đổi chỗ đúng bằng số nghịch thế, là ba." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Phân tích chu trình", title: "Cách ngoài giáo trình, rất nhanh với hoán vị dài (≈ 1 phút)", scenes: [
        { title: "Tách chu trình", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Bắt đầu từ $1$, đi theo $1\to\sigma(1)\to\sigma(\sigma(1))\to\cdots$ cho đến khi quay về $1$. Chu trình dài bao nhiêu? Ký số là gì?</div>`,
            say: "Cách ba, cách chu trình. Em hãy dừng video và thử trước. Nhắc lại, cách này ngoài giáo trình, nhưng dùng đúng hai kiến thức của giáo trình. Gợi ý: xuất phát từ số một, xem sigma của một là gì, rồi sigma của số đó, cứ thế đến khi quay lại số một, và đếm độ dài chu trình.", wait: 60 },
          { html: R`$$\sigma(1)=3,\ \sigma(3)=4,\ \sigma(4)=2,\ \sigma(2)=1$$$$1\to3\to4\to2\to1$$`,
            say: "Làm cụ thể. Sigma của một bằng ba, sigma của ba bằng bốn, sigma của bốn bằng hai, sigma của hai bằng một, đã quay lại số một. Ta đi qua các số một, ba, bốn, hai rồi về một. Nhớ tra sigma theo vị trí trong dãy ba, một, bốn, hai: vị trí thứ ba là số bốn, vị trí thứ tư là số hai." },
          { html: R`<div class="callout">Một chu trình duy nhất, độ dài $k=4$, đủ cả $4$ số.<br>Chu trình độ dài $k$ = tích của $k-1=3$ chuyển vị ⇒ $\epsilon(\sigma)=(-1)^3=-1$.</div>`,
            say: "Chỉ có một chu trình, độ dài bốn, đã dùng hết cả bốn số. Chu trình độ dài k là tích của k trừ một chuyển vị, ở đây là ba chuyển vị. Mỗi chuyển vị ký số âm một, hợp lại bằng tích các ký số, theo mục một chấm ba. Vậy ký số của sigma bằng âm một mũ ba, bằng âm một. Khớp hai cách trên." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc gọn</span>$$\epsilon(\sigma)=(-1)^{\,n-c},\quad c=\text{số chu trình}$$(kể cả chu trình độ dài 1, tức số cố định $\sigma(i)=i$). Ở đây $n=4$, $c=1$ ⇒ $(-1)^3=-1$.</div>`,
            say: "Quy tắc gọn hơn: ký số bằng âm một mũ n trừ c, trong đó c là số chu trình, tính cả những số đứng yên, tức sigma của i bằng i, vì chúng là chu trình độ dài một. Ở bài này n bằng bốn, c bằng một, n trừ c bằng ba. Công thức này suy ra từ việc cộng k trừ một trên mọi chu trình, tổng các độ dài bằng n." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ để luyện</span>$\tau=2\,3\,1\,5\,4$: $1\to2\to3\to1$ (độ dài 3), $4\to5\to4$ (độ dài 2). $c=2$ ⇒ $\epsilon=(-1)^{5-2}=-1$.</div>`,
            say: "Thêm một ví dụ để thấy sức mạnh của cách này, hoán vị hai, ba, một, năm, bốn. Từ một đi sang hai, sang ba, rồi về một: chu trình độ dài ba. Từ bốn đi sang năm rồi về bốn: chu trình độ dài hai. Có hai chu trình, n bằng năm, nên năm trừ hai bằng ba, ký số bằng âm một." },
          { html: R`<div class="callout">Kiểm bằng Cách 1: $2\,3\,1\,5\,4$ có $1+1+0+1+0=3$ nghịch thế ⇒ lẻ ⇒ $-1$ ✔.<br>Hoán vị dài $2\,3\,4\,5\,6\,1$: một chu trình độ dài $6$ ⇒ $(-1)^5=-1$ (đếm: $5$ nghịch thế).</div>`,
            say: "Kiểm bằng cách một: hai, ba, một, năm, bốn có một cộng một cộng không cộng một cộng không bằng ba nghịch thế, lẻ, ký số âm một, khớp. Với hoán vị dài, chẳng hạn hai, ba, bốn, năm, sáu, một, chỉ có một chu trình độ dài sáu, ký số âm một mũ năm bằng âm một. Cách này nhanh hơn nhiều so với đếm từng cặp." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Dấu của hạng tử", title: "Sắp theo cột, kiểm theo dòng (≈ 1 phút)", scenes: [
        { title: "Dấu của a₃₁a₁₂a₄₃a₂₄", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xác định hạng tử $a_{31}a_{12}a_{43}a_{24}$ có là hạng tử của $\det A$ cấp 4 không, và mang dấu gì. Sắp các thừa số theo <b>chỉ số cột</b> $1,2,3,4$ rồi đọc chỉ số dòng.</div>`,
            say: "Cách bốn, dành cho câu hỏi thứ hai: dấu của hạng tử. Em hãy dừng video và thử trước. Gợi ý: kiểm tra xem các chỉ số dòng và các chỉ số cột có đôi một khác nhau không. Sau đó sắp các thừa số theo chỉ số cột một, hai, ba, bốn, rồi đọc chỉ số dòng để được hoán vị, dấu hạng tử là ký số của hoán vị đó.", wait: 90 },
          { html: R`<div class="callout">Chỉ số dòng: $3,1,4,2$ — đủ $1,2,3,4$, mỗi số một lần ✔.<br>Chỉ số cột: $1,2,3,4$ ✔.<br>Vậy đây <b>là</b> một hạng tử của $\det A$ (§1.4).</div>`,
            say: "Bước một, kiểm tra điều kiện của hạng tử. Chỉ số dòng của bốn thừa số là ba, một, bốn, hai, đủ bốn số từ một đến bốn, mỗi số một lần. Chỉ số cột là một, hai, ba, bốn, cũng đủ. Vậy không có hai thừa số nào cùng dòng hay cùng cột, đây đúng là một hạng tử của định thức cấp bốn. Bước này nhiều bạn quên." },
          { html: R`$$a_{\underline{3}\,1}\;a_{\underline{1}\,2}\;a_{\underline{4}\,3}\;a_{\underline{2}\,4}\ :\ \text{cột }1,2,3,4\ \Rightarrow\ \text{dòng }3,1,4,2$$$$\Rightarrow\ \text{hoán vị }\sigma=3\,1\,4\,2$$`,
            say: "Bước hai, đọc hoán vị. Các thừa số vốn đã viết theo thứ tự cột một, hai, ba, bốn. Chỉ số dòng đọc lần lượt là ba, một, bốn, hai. Vậy hạng tử có dạng a sigma một một, a sigma hai hai, a sigma ba ba, a sigma bốn bốn, với sigma bằng ba, một, bốn, hai. Chính là hoán vị ở câu một." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận câu 2</span>Dấu $=\epsilon(\sigma)=-1$ ⇒ trong $\det A$ có số hạng $$-\,a_{31}a_{12}a_{43}a_{24}.$$</div>`,
            say: "Bước ba, kết luận. Theo định nghĩa định thức, mục một chấm bốn, hạng tử ứng với sigma mang dấu ký số của sigma. Ký số đã tính ở câu một là âm một. Vậy trong khai triển định thức có số hạng âm a ba một, a một hai, a bốn ba, a hai bốn. Đáp số câu hai: dấu trừ." },
          { html: R`<div class="callout"><b>Kiểm theo dòng:</b> sắp theo dòng $1,2,3,4$: $a_{12}a_{24}a_{31}a_{43}$ ⇒ cột $2\,4\,1\,3=\sigma^{-1}$.<br>Nghịch thế: $2\to1$ (1), $4\to1,3$ (2), $1\to0$, $3\to0$ ⇒ $N=3$ ⇒ $-1$ ✔ ($\epsilon(\sigma^{-1})=\epsilon(\sigma)$).</div>`,
            say: "Cách kiểm lại. Sắp các thừa số theo chỉ số dòng một, hai, ba, bốn: a một hai, a hai bốn, a ba một, a bốn ba. Đọc chỉ số cột được hai, bốn, một, ba, đây là hoán vị ngược của sigma. Đếm nghịch thế: số hai có một số nhỏ hơn đứng sau, số bốn có hai, số một không, số ba không, tổng ba nghịch thế, lẻ, dấu trừ. Khớp, vì sigma ngược có cùng ký số với sigma." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Không cần sắp lại</span>Dấu hạng tử $=(-1)^{N(\text{dòng})+N(\text{cột})}$, đọc theo đúng thứ tự viết. Hạng tử viết lộn xộn $a_{24}a_{31}a_{12}a_{43}$: dòng $2\,3\,1\,4$ ($N=2$), cột $4\,1\,2\,3$ ($N=3$) ⇒ $(-1)^5=-1$ ✔.</div>`,
            say: "Mẹo mạnh nhất của cách bốn: không cần sắp lại gì cả. Cứ đọc chỉ số dòng theo thứ tự viết, đếm nghịch thế N dòng. Đọc chỉ số cột theo thứ tự viết, đếm nghịch thế N cột. Dấu bằng âm một mũ tổng hai số. Ví dụ viết lộn xộn: a hai bốn, a ba một, a một hai, a bốn ba. Dòng hai, ba, một, bốn có hai nghịch thế. Cột bốn, một, hai, ba có ba nghịch thế. Tổng năm, lẻ, dấu trừ." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Đếm nghịch thế</td><td>Ch. V §1.2–1.3</td><td>≈ 1 phút</td><td>$n\le6$ — mặc định</td></tr><tr><td>2. Đổi chỗ kề nhau</td><td>Ch. V §1.3</td><td>≈ 1 phút</td><td>để kiểm, hoán vị gần đồng nhất</td></tr><tr><td>3. Chu trình</td><td>ngoài giáo trình</td><td>≈ 1 phút</td><td>$n\ge8$ hoặc chỉ cần chẵn/lẻ</td></tr><tr><td>4. Dấu hạng tử</td><td>Ch. V §1.4</td><td>≈ 1 phút</td><td>đề cho tích $a_{ij}$</td></tr></table>`,
            say: "Bảng so sánh. Bốn cách đều khoảng một phút cho ví dụ này, vì hoán vị chỉ có bốn số. Cách một dùng mục một chấm hai và một chấm ba, là cách mặc định. Cách hai thích hợp để kiểm hoặc khi hoán vị gần với dãy đồng nhất. Cách ba nằm ngoài giáo trình, hữu ích khi hoán vị từ tám số trở lên. Cách bốn dùng riêng cho câu hỏi hạng tử." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: với $n\le6$, viết số đếm dưới mỗi số rồi cộng. Dấu hạng tử: <b>Cách 4</b> (sắp theo cột, đọc dòng). Kiểm thêm bằng chu trình nếu muốn chắc.</div>`,
            say: "Cho bài này, câu một dùng cách một, đếm từ trái sang phải, viết số đếm dưới mỗi số rồi cộng, đó là cách nhanh và an toàn nhất. Câu hai dùng cách bốn, sắp theo cột, đọc dòng. Nếu còn thời gian, kiểm lại bằng chu trình, chỉ mất chục giây." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Hoán vị ngắn ($n\le6$): đếm nghịch thế. ② Hoán vị dài hoặc chỉ cần chẵn/lẻ: chu trình, $(-1)^{n-c}$. ③ Hạng tử: kiểm đủ dòng cột, sắp theo cột, đọc dòng. ④ Nếu đề yêu cầu "số nghịch thế" thì phải đếm, chu trình không cho số này.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: hoán vị ngắn thì đếm nghịch thế. Hai: hoán vị dài, hoặc chỉ cần biết chẵn lẻ, thì dùng chu trình. Ba: với hạng tử, kiểm tra đủ dòng đủ cột, sắp theo cột rồi đọc dòng. Bốn, một lưu ý: nếu đề hỏi chính xác số nghịch thế thì bắt buộc phải đếm, vì chu trình chỉ cho biết chẵn hay lẻ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo — $\sigma$ và $\sigma^{-1}$ cùng ký số</span>Sắp theo <b>dòng</b> hay theo <b>cột</b> đều ra cùng dấu. Nhầm "dòng" với "cột" khi đọc $a_{31}$ <b>không</b> làm sai dấu — nhưng vẫn phải đọc đúng để kiểm đủ dòng cột.</div>`,
            say: "Mẹo thứ nhất. Hoán vị và hoán vị ngược luôn cùng ký số. Vì vậy, sắp theo dòng hay theo cột, em đều ra cùng một dấu. Nếu em lỡ đọc nhầm chỉ số dòng thành chỉ số cột của một thừa số, dấu cuối vẫn không đổi. Nhưng đừng chủ quan, vì kiểm tra điều kiện không cùng dòng không cùng cột thì vẫn cần đọc đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — chưa phải hạng tử</span>$a_{11}a_{21}a_{33}a_{44}$: hai thừa số cùng <b>cột 1</b> ⇒ <b>không</b> là hạng tử của $\det A$ (chỉ số dòng $1,2,3,4$ nhưng cột $1,1,3,4$ lặp). Kiểm điều này <b>trước</b> khi đếm.</div>`,
            say: "Bẫy thứ nhất, và là bẫy đề thi hay cài: tích không phải hạng tử. Ví dụ a một một, a hai một, a ba ba, a bốn bốn. Hai thừa số đầu cùng nằm ở cột một, nên tích này không xuất hiện trong định thức. Câu trả lời đúng là không phải hạng tử, chứ không phải dấu cộng hay dấu trừ. Em luôn kiểm điều kiện này trước khi đếm." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>Đếm theo hướng ngược: với mỗi số, đếm các số <b>lớn hơn đứng trước</b>.<br>$3\,1\,4\,2$: số $1$ có $3$ đứng trước ⇒ 1; số $4$ ⇒ 0; số $2$ có $3,4$ trước ⇒ 2. Tổng $3$ ✔.</div>`,
            say: "Mẹo thử lại mười lăm giây: đếm theo chiều ngược lại. Với mỗi số, đếm các số lớn hơn nó đứng phía trước. Dãy ba, một, bốn, hai: số ba không có số nào trước, đóng góp không. Số một có số ba đứng trước lớn hơn, một. Số bốn không có số lớn hơn đứng trước, không. Số hai có ba và bốn đứng trước, hai. Tổng là ba, khớp với đếm xuôi." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — đếm sót, đếm đôi</span>Mỗi cặp chỉ đếm <b>một lần</b>. Với $n=4$ tối đa $\binom42=6$ nghịch thế (dãy $4\,3\,2\,1$). Nếu đếm ra $N>6$ là chắc chắn sai. Hoán vị đồng nhất $N=0$.</div>`,
            say: "Bẫy thứ hai: đếm sót hoặc đếm hai lần một cặp. Với bốn số, có tất cả sáu cặp, nên số nghịch thế nhiều nhất là sáu, đạt được ở dãy bốn, ba, hai, một. Nếu em đếm ra bảy trở lên thì chắc chắn sai. Ngược lại dãy một, hai, ba, bốn có không nghịch thế. Hai mốc này giúp em kiểm nhanh kết quả." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — đổi chỗ không kề nhau</span>Đổi chỗ hai số <b>bất kỳ</b> vẫn đảo dấu <b>một lần</b>, nhưng số nghịch thế không nhất thiết thay đổi đúng 1. Cách 2 chỉ đếm "kề nhau" khi muốn số lần = $N$.</div>`,
            say: "Bẫy thứ ba về cách hai. Đổi chỗ hai số bất kỳ, kể cả không kề nhau, vẫn là một chuyển vị và vẫn làm ký số đổi dấu đúng một lần. Nhưng số nghịch thế có thể thay đổi nhiều hơn một. Vì vậy nếu em dùng đổi chỗ không kề nhau, hãy đếm số lần đổi để suy ra chẵn lẻ, đừng nhầm số lần đó với số nghịch thế." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 1", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\sigma=3\,1\,4\,2$: $N=2+0+1+0=3$ ⇒ $\epsilon(\sigma)=-1$. Hạng tử $a_{31}a_{12}a_{43}a_{24}$ ứng với $\sigma$ ⇒ có mặt trong $\det A$ với dấu $-$.</div>`,
            say: "Tóm tắt dạng một. Hoán vị ba, một, bốn, hai có hai cộng không cộng một cộng không bằng ba nghịch thế, nên ký số bằng âm một. Hạng tử a ba một, a một hai, a bốn ba, a hai bốn, sắp theo cột thì dòng là ba, một, bốn, hai, đúng là sigma, nên mang dấu trừ trong khai triển định thức cấp bốn." },
          { html: R`<div class="callout">🎯 Đề thi: ① kiểm đủ dòng cột; ② sắp theo cột, đọc dòng; ③ đếm "số nhỏ hơn đứng sau" (ngắn) hoặc chu trình $(-1)^{n-c}$ (dài); ④ $\sigma$ và $\sigma^{-1}$ cùng dấu.</div>`,
            say: "Chiến lược thi. Một: kiểm tra tích có đủ dòng đủ cột không. Hai: sắp theo cột, đọc chỉ số dòng ra hoán vị. Ba: hoán vị ngắn thì đếm số nhỏ hơn đứng sau, hoán vị dài thì dùng chu trình. Bốn: nhớ hoán vị và hoán vị ngược cùng dấu để kiểm tra. Video tiếp theo, bài bổ sung x một, giải trọn một bài cùng dạng với hoán vị năm số và hai hạng tử." }
        ]}
      ]}
    ]
  };
})();
