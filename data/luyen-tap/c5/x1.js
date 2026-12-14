/* Video giải bài — Chương 5, x1: Bổ sung — ký số của σ = 2 4 1 5 3 và dấu của hai hạng tử trong định thức cấp 5 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/x1"] = {
    id: "g-x1", title: "Bổ sung — Ký số của hoán vị 2 4 1 5 3 và dấu hai hạng tử trong định thức cấp 5", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bổ sung x1 — Dạng 1</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm số nghịch thế và ký số của $\sigma=2\,4\,1\,5\,3$. Hạng tử $a_{21}a_{42}a_{13}a_{54}a_{35}$ có mặt trong định thức cấp 5 với dấu gì? Hạng tử $a_{12}a_{21}a_{33}a_{44}a_{55}$ thì sao?</div>`,
            say: "Chào em. Đây là video bài bổ sung x một, cùng dạng với dạng một vừa học. Đề cho hoán vị sigma bằng hai, bốn, một, năm, ba. Yêu cầu có ba phần: tìm số nghịch thế và ký số của sigma; xét hạng tử a hai một, a bốn hai, a một ba, a năm bốn, a ba năm trong định thức cấp năm mang dấu gì; và hạng tử a một hai, a hai một, a ba ba, a bốn bốn, a năm năm thì sao." },
          { html: R`<div class="chips"><span class="chip c1">cấp $n=5$</span><span class="chip c2">$\sigma=2\,4\,1\,5\,3$</span><span class="chip c3">hai hạng tử</span></div><div class="callout">Ba kết quả cần tìm: $N$ và $\epsilon(\sigma)$; dấu của hạng tử 1; dấu của hạng tử 2. Đáp số: $N=4$, $\epsilon=+1$; dấu $+$; dấu $-$.</div>`,
            say: "Thầy gạch chân dữ kiện. Một: cấp năm, hoán vị có năm số. Hai: hoán vị sigma. Ba: hai hạng tử cần xét, mỗi hạng tử có năm thừa số. Với ví dụ này, ngoài tính dấu, ta còn phải kiểm tra xem đó có đúng là hạng tử hay không. Đáp số để em đối chiếu: bốn nghịch thế, ký số dương một, hạng tử thứ nhất dấu cộng, hạng tử thứ hai dấu trừ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 1 — dấu hiệu</span>Cho hoán vị, hỏi số nghịch thế và ký số; cho tích $a_{i_11}a_{i_22}\cdots$, hỏi dấu trong $\det A$. Hai phần của đề này đúng là hai dấu hiệu đó.</div>`,
            say: "Nhận diện. Đề cho một hoán vị và hỏi số nghịch thế, ký số: đó là dấu hiệu thứ nhất của dạng một. Đề cho tích các phần tử a chỉ số dòng cột và hỏi dấu trong định thức: dấu hiệu thứ hai. Bài này gom cả hai. Ai đã xem video dạng một thì chỉ việc áp dụng, ở đây thầy giải trọn từng ý thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đếm nghịch thế, sắp theo cột — §1.2–1.4</span><span class="chip c2">Cách 2: chu trình / chuyển vị (ngoài GT)</span><span class="chip c3">Cách 3: $(-1)^{N(\text{dòng})+N(\text{cột})}$ — §1.4</span></div>`,
            say: "Bài này có ba cách. Cách một: đếm nghịch thế cho sigma, rồi sắp các thừa số theo chỉ số cột để đọc hoán vị. Cách hai: chu trình và chuyển vị. Cách này nằm ngoài giáo trình, nhưng suy ra từ kiến thức giáo trình, thầy sẽ nói rõ. Hạng tử thứ hai là một chuyển vị, nên cách này cho đáp số tức thì. Cách ba: không sắp lại, dùng tổng số nghịch thế của dãy dòng và dãy cột." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nghịch thế, ký số, hạng tử, chu trình", scenes: [
        { title: "Nghịch thế và ký số", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §1.2–1.3</span>Nghịch thế: cặp $(\sigma(i),\sigma(j))$, $i\lt j$, $\sigma(i)>\sigma(j)$. $$\epsilon(\sigma)=(-1)^{N},\quad N=\text{số nghịch thế}.$$ Chuyển vị có $\epsilon=-1$; $\epsilon(\sigma^{-1})=\epsilon(\sigma)$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục một chấm hai và một chấm ba. Nghịch thế là cặp số trong dãy mà số đứng trước lớn hơn số đứng sau. Ký số bằng âm một mũ N, N là số nghịch thế. Ký số của một chuyển vị là âm một, và hoán vị ngược có cùng ký số với hoán vị ban đầu." }
        ]},
        { title: "Hạng tử trong định thức", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §1.4</span>$$\det A=\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)\,a_{\sigma(1)1}a_{\sigma(2)2}\cdots a_{\sigma(n)n}.$$Hạng tử: $n$ phần tử <b>mỗi dòng một, mỗi cột một</b>; sắp theo cột $1,\dots,n$ thì dãy dòng là $\sigma$, dấu là $\epsilon(\sigma)$.</div>`,
            say: "Lý thuyết thứ hai, mục một chấm bốn. Định thức là tổng, lấy trên mọi hoán vị sigma, của ký số nhân tích a sigma một một đến a sigma n n. Một hạng tử đúng nghĩa phải có mỗi dòng đúng một thừa số và mỗi cột đúng một thừa số. Khi sắp các thừa số theo thứ tự cột một đến n, dãy chỉ số dòng chính là hoán vị sigma, và dấu là ký số của sigma." }
        ]},
        { title: "Chu trình và chuyển vị (ngoài giáo trình)", kind: "concept", steps: [
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — chu trình</span>Chu trình độ dài $k$ = tích $k-1$ chuyển vị ⇒ ký số $(-1)^{k-1}$. Toàn hoán vị: $\epsilon(\sigma)=(-1)^{\,n-c}$, $c$ = số chu trình (số cố định tính là chu trình độ dài 1).<br>Hoán vị chỉ khác đồng nhất ở <b>hai</b> vị trí = một chuyển vị ⇒ $\epsilon=-1$.</div>`,
            say: "Lý thuyết thứ ba, phần ngoài giáo trình, thầy nói rõ. Chu trình là đường đi i đến sigma của i đến sigma của sigma của i, cho đến khi quay lại i. Chu trình độ dài k là tích của k trừ một chuyển vị, nên góp thừa số âm một mũ k trừ một. Suy ra ký số của cả hoán vị bằng âm một mũ n trừ c, c là số chu trình. Và hoán vị chỉ khác đồng nhất đúng ở hai vị trí chính là một chuyển vị, ký số âm một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đếm nghịch thế, sắp theo cột", title: "Cách theo giáo trình (≈ 2 phút)", scenes: [
        { title: "Ý a) Số nghịch thế và ký số của σ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Với $\sigma=2\,4\,1\,5\,3$: với mỗi số, đếm số nhỏ hơn đứng sau; cộng lại; tính $\epsilon(\sigma)$.</div>`,
            say: "Cách một, ý đầu tiên: số nghịch thế và ký số của sigma bằng hai, bốn, một, năm, ba. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: với từng số, đếm các số nhỏ hơn nó nằm bên phải, viết dưới mỗi số, rồi cộng lại và lấy âm một mũ tổng.", wait: 90 },
          { html: R`$$\sigma=2\;4\;1\;5\;3$$<div class="callout">Số $2$: bên phải $4,1,5,3$; nhỏ hơn $2$ chỉ có $1$ ⇒ <b>1</b> nghịch thế $(2,1)$.</div>`,
            say: "Số thứ nhất là hai. Bên phải nó có bốn, một, năm, ba. Số nhỏ hơn hai chỉ có số một. Vậy số hai tạo ra một nghịch thế, là cặp hai một." },
          { html: R`<div class="callout">Số $4$: bên phải $1,5,3$; nhỏ hơn $4$: $1$ và $3$ ⇒ <b>2</b> nghịch thế $(4,1),(4,3)$.<br>Số $1$: bên phải $5,3$, không số nào nhỏ hơn ⇒ <b>0</b>.</div>`,
            say: "Số thứ hai là bốn. Bên phải có một, năm, ba. Nhỏ hơn bốn là số một và số ba, tức hai số, nên hai nghịch thế là bốn một và bốn ba. Số thứ ba là một. Bên phải là năm và ba, không số nào nhỏ hơn một, đóng góp không." },
          { html: R`<div class="callout">Số $5$: bên phải chỉ có $3<5$ ⇒ <b>1</b> nghịch thế $(5,3)$.<br>Số $3$: không còn số nào bên phải ⇒ <b>0</b>.</div>`,
            say: "Số thứ tư là năm. Bên phải chỉ có số ba, nhỏ hơn năm, đóng góp một nghịch thế là năm ba. Số cuối cùng là ba, bên phải không còn gì, đóng góp không." },
          { html: R`$$N=1+2+0+1+0=4$$$$\epsilon(\sigma)=(-1)^4=+1$$<div class="callout">Bốn nghịch thế: $(2,1),(4,1),(4,3),(5,3)$. $\sigma$ là hoán vị <b>chẵn</b>.</div>`,
            say: "Cộng lại: một cộng hai cộng không cộng một cộng không bằng bốn. Có bốn nghịch thế, đó là hai một, bốn một, bốn ba và năm ba. Bốn là số chẵn, nên ký số của sigma bằng âm một mũ bốn, bằng dương một. Sigma là hoán vị chẵn. Đáp số ý a: bốn nghịch thế, ký số dương một." }
        ]},
        { title: "Ý b) Dấu của a₂₁a₄₂a₁₃a₅₄a₃₅", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Kiểm tra $a_{21}a_{42}a_{13}a_{54}a_{35}$ có phải hạng tử không; sắp theo cột $1,\dots,5$; đọc hoán vị dòng; kết luận dấu.</div>`,
            say: "Ý b, hạng tử thứ nhất. Em hãy dừng video và thử trước. Gợi ý ba bước: kiểm tra chỉ số dòng và chỉ số cột có đủ năm số khác nhau không; sắp các thừa số theo cột từ một đến năm; đọc chỉ số dòng để được hoán vị rồi so với sigma.", wait: 90 },
          { html: R`<div class="callout">Chỉ số dòng: $2,4,1,5,3$ — đủ $1..5$ ✔.<br>Chỉ số cột: $1,2,3,4,5$ ✔.<br>⇒ đây <b>là</b> một hạng tử của $\det A$ cấp 5.</div>`,
            say: "Bước một, kiểm điều kiện hạng tử. Chỉ số dòng là hai, bốn, một, năm, ba, đủ năm số từ một đến năm, mỗi số một lần. Chỉ số cột là một, hai, ba, bốn, năm, cũng đủ. Vậy tích này không có hai thừa số nào cùng dòng hay cùng cột, nó đúng là một hạng tử của định thức cấp năm." },
          { html: R`$$a_{\underline2 1}\,a_{\underline4 2}\,a_{\underline1 3}\,a_{\underline5 4}\,a_{\underline3 5}\ \Rightarrow\ \text{dòng theo cột }1..5:\ 2,4,1,5,3=\sigma$$`,
            say: "Bước hai, sắp theo cột. Các thừa số đã nằm đúng thứ tự cột một, hai, ba, bốn, năm. Chỉ số dòng lần lượt là hai, bốn, một, năm, ba. Đó chính là dãy sigma ở ý a. Nên hạng tử này là a sigma một một, a sigma hai hai, và tiếp tục, với đúng sigma ấy." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b)</span>Dấu $=\epsilon(\sigma)=+1$ ⇒ trong $\det A$ có số hạng $+\,a_{21}a_{42}a_{13}a_{54}a_{35}$ (theo §1.4).</div>`,
            say: "Bước ba, kết luận. Theo mục một chấm bốn, hạng tử ứng với sigma mang dấu ký số của sigma. Ở ý a ta đã tính ký số bằng dương một. Vậy hạng tử này có mặt trong định thức với dấu cộng. Đáp số ý b: dấu cộng." }
        ]},
        { title: "Ý c) Dấu của a₁₂a₂₁a₃₃a₄₄a₅₅", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Làm tương tự với $a_{12}a_{21}a_{33}a_{44}a_{55}$. Chú ý: <b>chưa</b> đúng cột thứ tự, phải sắp lại trước khi đọc dòng.</div>`,
            say: "Ý c, hạng tử thứ hai. Em hãy dừng video và thử trước, cùng ba bước như ý b. Chú ý: ở hạng tử này các thừa số viết theo thứ tự dòng, chứ không theo thứ tự cột. Em phải sắp lại theo cột trước khi đọc chỉ số dòng.", wait: 90 },
          { html: R`<div class="callout">Chỉ số dòng: $1,2,3,4,5$ ✔. Chỉ số cột: $2,1,3,4,5$ ✔ (đủ, không lặp).<br>⇒ đây <b>là</b> một hạng tử của $\det A$.</div>`,
            say: "Bước một, kiểm điều kiện. Chỉ số dòng là một, hai, ba, bốn, năm, đủ. Chỉ số cột là hai, một, ba, bốn, năm, cũng đủ năm số khác nhau. Vậy đây là một hạng tử của định thức cấp năm." },
          { html: R`$$\text{cột }1:\ a_{21},\ \text{cột }2:\ a_{12},\ \text{cột }3:\ a_{33},\ \text{cột }4:\ a_{44},\ \text{cột }5:\ a_{55}$$$$\Rightarrow\ \text{dòng }\ 2\,1\,3\,4\,5$$`,
            say: "Bước hai, sắp theo cột. Cột một chứa thừa số a hai một, dòng hai. Cột hai chứa thừa số a một hai, dòng một. Cột ba chứa a ba ba, cột bốn chứa a bốn bốn, cột năm chứa a năm năm. Đọc các chỉ số dòng theo thứ tự cột: hai, một, ba, bốn, năm." },
          { html: R`<div class="callout">$\pi=2\,1\,3\,4\,5$: nghịch thế duy nhất $(2,1)$ ⇒ $N=1$ ⇒ $\epsilon(\pi)=-1$.</div><div class="box sum"><span class="lbl">Kết luận ý c)</span>Hạng tử mang dấu $-$: $-\,a_{12}a_{21}a_{33}a_{44}a_{55}$.</div>`,
            say: "Bước ba, đếm nghịch thế của hoán vị hai, một, ba, bốn, năm. Số hai có một số nhỏ hơn đứng sau là số một. Các số còn lại không có. Vậy chỉ một nghịch thế, ký số âm một. Hạng tử thứ hai mang dấu trừ. Đáp số ý c: dấu trừ." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chu trình / chuyển vị", title: "Ngoài giáo trình, nhìn ra dấu gần như tức thì (≈ 1 phút)", scenes: [
        { title: "Chu trình của σ và chuyển vị của hạng tử 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tách $\sigma=2\,4\,1\,5\,3$ thành chu trình; tính $(-1)^{n-c}$. Hạng tử 2 ứng với hoán vị $2\,1\,3\,4\,5$: đó là hoán vị gì?</div>`,
            say: "Cách hai, cách chu trình. Nhắc lại, ngoài giáo trình nhưng dựa trên hai kiến thức của giáo trình. Em hãy dừng video và thử trước. Gợi ý: xuất phát từ số một, đi theo sigma của một, sigma của số đó, cho đến khi về một. Rồi đếm số chu trình c và dùng âm một mũ n trừ c. Với hạng tử hai, hãy nhìn xem hoán vị hai, một, ba, bốn, năm khác đồng nhất ở đâu.", wait: 90 },
          { html: R`$$\sigma(1)=2,\ \sigma(2)=4,\ \sigma(4)=5,\ \sigma(5)=3,\ \sigma(3)=1$$$$1\to2\to4\to5\to3\to1$$`,
            say: "Bắt đầu từ số một. Sigma của một bằng hai. Sigma của hai bằng bốn, vì số ở vị trí thứ hai là bốn. Sigma của bốn bằng năm. Sigma của năm bằng ba. Sigma của ba bằng một, đã quay về. Ta đi qua một, hai, bốn, năm, ba rồi về một." },
          { html: R`<div class="callout">Một chu trình duy nhất, độ dài $5$, hết cả $5$ số: $c=1$.<br>$\epsilon(\sigma)=(-1)^{5-1}=(-1)^4=+1$ ✔ — khớp Cách 1.</div>`,
            say: "Chỉ có một chu trình, độ dài năm, dùng hết cả năm số, nên c bằng một. Ký số bằng âm một mũ năm trừ một, bằng âm một mũ bốn, bằng dương một. Khớp hoàn toàn với đếm nghịch thế ở cách một. Mà cách này không cần đếm từng cặp." },
          { html: R`<div class="callout">Hạng tử 1 ứng với đúng $\sigma$ ⇒ dấu $+$.<br>Hạng tử 2 ứng với $\pi=2\,1\,3\,4\,5$: chỉ <b>đổi chỗ 1 và 2</b>, còn $3,4,5$ giữ nguyên ⇒ $\pi=(1\,2)$ là một chuyển vị ⇒ $\epsilon=-1$.</div>`,
            say: "Hạng tử thứ nhất ứng đúng với sigma, nên dấu bằng ký số của sigma, dấu cộng. Hạng tử thứ hai ứng với hoán vị hai, một, ba, bốn, năm. Hoán vị này chỉ đổi chỗ số một và số hai, các số ba, bốn, năm đứng yên. Vậy đó là một chuyển vị, ký số âm một, dấu trừ. Em thấy ngay không cần đếm." },
          { html: R`<div class="callout">Kiểm bằng công thức: $\pi$ có chu trình $(1\,2)$ và ba số cố định ⇒ $c=4$ ⇒ $(-1)^{5-4}=-1$ ✔.</div>`,
            say: "Kiểm bằng công thức n trừ c. Hoán vị hai, một, ba, bốn, năm có một chu trình độ dài hai và ba chu trình độ dài một là ba số đứng yên. Vậy có bốn chu trình, năm trừ bốn bằng một, ký số âm một. Khớp. Với cách hai, cả ba ý chỉ mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Không sắp lại: (−1)^{N(dòng)+N(cột)}", title: "Đọc thẳng theo thứ tự viết (≈ 1 phút)", scenes: [
        { title: "Tổng nghịch thế của dãy dòng và dãy cột", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với mỗi hạng tử, đọc dãy chỉ số dòng và dãy chỉ số cột <b>theo thứ tự viết</b>, đếm nghịch thế mỗi dãy, rồi tính $(-1)^{N(\text{dòng})+N(\text{cột})}$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử trước. Gợi ý: không sắp lại gì cả. Với mỗi hạng tử, đọc dãy chỉ số dòng và dãy chỉ số cột theo đúng thứ tự thừa số được viết, đếm nghịch thế của từng dãy, cộng hai số đó, rồi lấy âm một mũ tổng.", wait: 90 },
          { html: R`<div class="callout">Vì sao đúng? Đổi chỗ hai thừa số trong tích đổi <b>cả</b> hai dãy cùng một chuyển vị ⇒ $N(\text{dòng})+N(\text{cột})$ đổi chẵn lẻ <b>hai</b> lần ⇒ giữ nguyên. Khi cột đã là $1..n$: $N(\text{cột})=0$, trở về Cách 1.</div>`,
            say: "Vì sao cách này đúng. Đổi chỗ hai thừa số trong tích là đổi chỗ hai số trong dãy dòng và đồng thời hai số tương ứng trong dãy cột. Mỗi dãy đảo chẵn lẻ một lần, tổng hai lần nên giữ nguyên chẵn lẻ. Nếu sắp theo cột thì dãy cột là một đến n, không có nghịch thế, và ta trở về cách một." },
          { html: R`<div class="callout"><b>Hạng tử 1:</b> $a_{21}a_{42}a_{13}a_{54}a_{35}$<br>dòng $2,4,1,5,3$: $N=4$; cột $1,2,3,4,5$: $N=0$.<br>$(-1)^{4+0}=+1$ ✔.</div>`,
            say: "Hạng tử thứ nhất: dãy dòng hai, bốn, một, năm, ba có bốn nghịch thế như đã đếm ở ý a. Dãy cột một, hai, ba, bốn, năm có không nghịch thế. Tổng bốn, chẵn, dấu cộng." },
          { html: R`<div class="callout"><b>Hạng tử 2:</b> $a_{12}a_{21}a_{33}a_{44}a_{55}$<br>dòng $1,2,3,4,5$: $N=0$; cột $2,1,3,4,5$: $N=1$.<br>$(-1)^{0+1}=-1$ ✔.</div>`,
            say: "Hạng tử thứ hai: dãy dòng một, hai, ba, bốn, năm không có nghịch thế. Dãy cột hai, một, ba, bốn, năm có đúng một nghịch thế là hai một. Tổng bằng một, lẻ, dấu trừ. Khớp hai cách trước." },
          { html: R`<div class="callout"><b>Viết lại hạng tử 1 theo dòng:</b> $a_{13}a_{21}a_{35}a_{42}a_{54}$<br>dòng $1,2,3,4,5$: $N=0$; cột $3,1,5,2,4$: $N=2+0+2+0+0=4$ ⇒ $+1$ ✔ ($3\,1\,5\,2\,4=\sigma^{-1}$).</div>`,
            say: "Thử một thứ tự viết khác của cùng hạng tử một, sắp theo dòng: a một ba, a hai một, a ba năm, a bốn hai, a năm bốn. Dãy dòng một đến năm không có nghịch thế. Dãy cột là ba, một, năm, hai, bốn: số ba có hai số nhỏ hơn đứng sau, số một không, số năm có hai, hai số còn lại không. Tổng bốn, chẵn, dấu cộng. Vẫn nhất quán, vì dãy này là hoán vị ngược của sigma." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Đếm + sắp theo cột</td><td>Ch. V §1.2–1.4</td><td>≈ 2 phút</td><td>mặc định, trình bày</td></tr><tr><td>2. Chu trình</td><td>ngoài giáo trình</td><td>≈ 1 phút</td><td>hạng tử "gần đường chéo"</td></tr><tr><td>3. $(-1)^{N+N}$</td><td>Ch. V §1.4</td><td>≈ 1 phút</td><td>tích viết lộn xộn</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng mục một chấm hai đến một chấm bốn, khoảng hai phút, đầy đủ và an toàn. Cách hai dùng chu trình, ngoài giáo trình, khoảng một phút, rất nhanh với hạng tử gần đường chéo như hạng tử thứ hai. Cách ba, không sắp lại, khoảng một phút, tiện khi tích viết lộn xộn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> cho ký số của $\sigma$ (đếm, viết số đếm dưới mỗi số). Hạng tử 2 "gần đường chéo": <b>Cách 2</b> thấy ngay một chuyển vị ⇒ $-$. Luôn kiểm đủ dòng–cột trước.</div>`,
            say: "Cho bài này: ký số của sigma tính bằng cách một, viết số đếm dưới mỗi số rồi cộng. Hạng tử thứ hai gần với đường chéo, nên nhìn ra ngay đó là một chuyển vị, dấu trừ, không cần đếm. Điều quan trọng là bước kiểm tra đủ dòng đủ cột phải làm đầu tiên cho cả hai hạng tử." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Kiểm đủ dòng–cột. ② Sắp theo cột, đọc dòng ⇒ hoán vị. ③ Hoán vị khác đồng nhất ở đúng 2 vị trí ⇒ dấu $-$. ④ Ngắn thì đếm, dài thì chu trình $(-1)^{n-c}$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: kiểm đủ dòng đủ cột. Hai: sắp theo cột, đọc dòng ra hoán vị. Ba: nếu hoán vị chỉ khác đồng nhất ở đúng hai vị trí thì đó là chuyển vị, dấu trừ. Bốn: hoán vị ngắn thì đếm nghịch thế, hoán vị dài thì dùng chu trình." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — phải kiểm có là hạng tử không</span>Đề dễ cài tích có hai thừa số cùng dòng hoặc cùng cột. Khi đó <b>không</b> có dấu nào cả — tích không có mặt trong $\det A$. Hai hạng tử ở đề này đều hợp lệ.</div>`,
            say: "Bẫy thứ nhất. Đề thi hay cài một tích mà hai thừa số cùng dòng hoặc cùng cột. Khi đó tích đó không phải hạng tử, nó không xuất hiện trong định thức, và không hỏi dấu gì nữa. Ở bài này cả hai tích đều hợp lệ, nhưng em luôn kiểm tra điều đó trước, mất năm giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo — viết số đếm dưới mỗi số</span>$$\begin{array}{ccccc}2&4&1&5&3\\1&2&0&1&0\end{array}\ \Rightarrow\ 1+2+0+1+0=4$$Số cuối luôn là $0$ ⇒ không cần đếm.</div>`,
            say: "Mẹo đếm không sót. Viết dãy hoán vị, bên dưới mỗi số viết số đếm các số nhỏ hơn đứng sau. Số cuối cùng bao giờ cũng đóng góp không, nên khỏi cần đếm. Dòng dưới là một, hai, không, một, không, cộng lại bằng bốn. Nhìn bảng hai dòng, em soát lại rất dễ." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>Đếm ngược: mỗi số, đếm các số <b>lớn hơn đứng trước</b>: $2,4,1,5,3\to0,0,2,0,2$. Tổng $4$ ✔ (cùng $N$, vì mỗi nghịch thế được đếm đúng một lần từ hai phía).</div>`,
            say: "Thử lại mười lăm giây bằng cách đếm ngược. Với mỗi số, đếm các số lớn hơn đứng phía trước. Số hai không có số nào trước. Số bốn chỉ có số hai đứng trước, nhỏ hơn bốn, nên đóng góp không. Số một có hai và bốn đứng trước, hai. Số năm không có số lớn hơn đứng trước, không. Số ba có bốn và năm đứng trước, hai. Tổng bốn, trùng với đếm xuôi." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — chỉ số $a_{21}$: dòng 2, cột 1</span>Chỉ số <b>đầu</b> là dòng, chỉ số <b>sau</b> là cột. Sắp theo <b>cột</b> thì mới đọc dòng ra $\sigma$ (đúng định nghĩa §1.4). Nhầm dòng–cột chỉ cho $\sigma^{-1}$ — cùng dấu, nhưng điều kiện "đủ dòng–cột" vẫn phải đọc đúng.</div>`,
            say: "Bẫy thứ hai: đọc chỉ số. Trong a hai một, chữ số đầu là chỉ số dòng, chữ số sau là chỉ số cột. Sắp theo cột rồi đọc dòng, ta ra đúng hoán vị sigma của định nghĩa. Nếu nhầm, ta ra hoán vị ngược, nhưng may là cùng dấu. Tuy vậy bài kiểm tra điều kiện đủ dòng đủ cột vẫn cần đọc đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo — chuyển vị nhìn là biết</span>Hoán vị khác đồng nhất đúng ở hai vị trí ⇒ một chuyển vị ⇒ dấu $-$. Hoán vị là một <b>chu trình độ dài 3</b> (như $2\,3\,1\,4\,5$) ⇒ dấu $+$ (2 chuyển vị); độ dài 4 ⇒ dấu $-$; độ dài 5 ⇒ dấu $+$.</div>`,
            say: "Mẹo nhìn nhanh cuối cùng. Hoán vị khác đồng nhất đúng ở hai vị trí là một chuyển vị, dấu trừ. Nếu hoán vị chỉ có một chu trình độ dài ba, như hai, ba, một, bốn, năm, thì dấu cộng, vì hai chuyển vị. Chu trình độ dài bốn dấu trừ. Chu trình độ dài năm dấu cộng, đúng như sigma của bài này. Độ dài lẻ cho dấu cộng, độ dài chẵn cho dấu trừ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài x1", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\sigma=2\,4\,1\,5\,3$: $N=4$ ⇒ $\epsilon(\sigma)=+1$ (4 nghịch thế $(2,1),(4,1),(4,3),(5,3)$).<br>$a_{21}a_{42}a_{13}a_{54}a_{35}$: dấu $+$. $\ a_{12}a_{21}a_{33}a_{44}a_{55}$: dấu $-$.</div>`,
            say: "Tóm tắt bài x một. Hoán vị hai, bốn, một, năm, ba có bốn nghịch thế là hai một, bốn một, bốn ba, năm ba, nên ký số bằng dương một. Hạng tử thứ nhất ứng đúng với sigma, nên mang dấu cộng trong định thức cấp năm. Hạng tử thứ hai sắp theo cột cho dòng hai, một, ba, bốn, năm, là một chuyển vị, nên mang dấu trừ." },
          { html: R`<div class="callout">🎯 Đề thi: ① kiểm đủ dòng–cột; ② sắp theo cột, đọc dòng; ③ đếm "nhỏ hơn đứng sau" hoặc chu trình $(-1)^{n-c}$; ④ chuyển vị ⇒ $-$; ⑤ $\sigma,\sigma^{-1}$ cùng dấu.</div>`,
            say: "Chiến lược thi. Kiểm đủ dòng đủ cột trước. Sắp theo cột rồi đọc dòng để ra hoán vị. Đếm nghịch thế bằng số nhỏ hơn đứng sau, hoặc dùng chu trình khi hoán vị dài. Nhận ra chuyển vị thì kết luận dấu trừ ngay. Và nhớ hoán vị với hoán vị ngược cùng dấu, để tự kiểm bằng cách sắp theo dòng. Chúc em làm tốt dạng một trong đề thi." }
        ]}
      ]}
    ]
  };
})();
