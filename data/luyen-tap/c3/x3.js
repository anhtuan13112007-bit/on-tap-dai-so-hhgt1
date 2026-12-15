/* Video giải bài — Chương 3, x3: Bài bổ sung 3 (W = {p ∈ R3[X] : p(1)=0}: không gian con, cơ sở, phần bù, codim, không gian thương) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/x3"] = {
    id: "g-x3", title: "Bài bổ sung 3 — đa thức triệt tiêu tại 1: không gian con, cơ sở, phần bù đại số và không gian thương", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 3</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $W=\{p\in\mathbb R_3[X]:\ p(1)=0\}$.<br>a) Chứng minh $W$ là không gian con.<br>b) Tìm một cơ sở và $\dim W$.<br>c) Tìm một phần bù đại số của $W$ trong $\mathbb R_3[X]$, tính $\operatorname{codim}W$ và $\dim\mathbb R_3[X]/W$.</div>`,
            say: "Chào em. Đây là video của bài bổ sung ba, chương ba. Đề cho tập W gồm các đa thức p bậc nhỏ hơn hoặc bằng ba mà p của một bằng không. Ý a chứng minh W là không gian con. Ý b tìm một cơ sở và số chiều của W. Ý c tìm một phần bù đại số của W, tính số đối chiều, và số chiều của không gian thương R ba của X chia W. Ta giải trọn cả ba ý." },
          { html: R`<div class="chips"><span class="chip c1">$V=\mathbb R_3[X]$, $\dim V=4$</span><span class="chip c2">$W$: điều kiện $p(1)=0$ — <b>một</b> phương trình</span><span class="chip c3">a) không gian con · b) cơ sở · c) phần bù, codim, $V/W$</span></div><div class="callout">Đoán trước: một phương trình thuần nhất ⇒ $\dim W=4-1=3$, $\operatorname{codim}W=1$.</div>`,
            say: "Gạch chân dữ kiện. Không gian R ba của X có số chiều bốn, với cơ sở một, X, X bình, X ba. Tập W được cho bởi đúng một điều kiện tuyến tính thuần nhất là p của một bằng không. Vì vậy thầy đoán trước: số chiều của W là bốn trừ một bằng ba, số đối chiều bằng một. Biết đáp số trước giúp em kiểm lại bài làm khi giải." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 và năm cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Ý a: Dạng 2 (không gian con)</span><span class="chip c2">Ý b: cơ sở của tập cho bởi điều kiện</span><span class="chip c3">Ý c: Dạng 14 (phần bù, codim, thương)</span></div><div class="box warn"><span class="lbl">Dấu hiệu</span>“phần bù đại số”, “$\operatorname{codim}$”, “$V/W$” ⇒ Dạng 14; còn a), b) là kiến thức nền của Dạng 2 và 11.</div>`,
            say: "Nhận diện. Bài gồm ba ý với ba dạng khác nhau. Ý a là dạng hai: chứng minh một tập là không gian con. Ý b là tìm cơ sở của một tập cho bởi điều kiện. Ý c mới là dạng mười bốn, với các từ khóa phần bù đại số, số đối chiều và không gian thương. Hai ý đầu là kiến thức nền, ý c dùng lại kết quả của ý b." },
          { html: R`<div class="chips"><span class="chip c1">a1: tiêu chuẩn $\alpha p+\beta q$ — Ch. III §1.2</span><span class="chip c2">a2: $W=\operatorname{Ker}\varphi$ — Ch. IV §1.3</span><span class="chip c3">b3: khử $a_0$ — Ch. III §1.2</span><span class="chip c4">b4: Bézout $p=(X-1)q$ — Ch. 0 §3.5</span><span class="chip c5">c5: thêm đa thức không triệt tiêu tại 1 — Ch. III 2.4 (iv), §3.2, §3.4</span></div>`,
            say: "Năm cách. Ý a có hai cách: cách một dùng tiêu chuẩn tổ hợp, cách hai nhận ra W là hạt nhân của phép thế, kiến thức chương bốn. Ý b có hai cách: cách ba khử hệ số tự do, cách bốn dùng định lý Bézout của chương không, cho hai cơ sở khác nhau của cùng tập W. Ý c có một cách: bổ sung một đa thức không triệt tiêu tại một. Thầy sẽ làm lần lượt." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Không gian con, hạt nhân, bậc, Bézout", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — không gian con</span>$W\neq\varnothing$ là không gian con $\iff\forall p,q\in W,\ \forall\alpha,\beta:\ \alpha p+\beta q\in W$. Hệ quả: $O\in W$.</div>`,
            say: "Công cụ thứ nhất, chương ba mục một chấm hai. Tập W khác rỗng là không gian con khi và chỉ khi với mọi p, q trong W và mọi số anpha, bêta, tổ hợp anpha p cộng bêta q vẫn thuộc W. Hệ quả là vector không, ở đây là đa thức không, phải thuộc W. Công cụ này dùng cho ý a, cách một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 — hạt nhân, định lý số chiều</span>$\varphi:V\to U$ tuyến tính ⇒ $\operatorname{Ker}\varphi$ là không gian con của $V$, và $\dim V=\dim\operatorname{Ker}\varphi+\dim\operatorname{Im}\varphi$.</div>`,
            say: "Công cụ thứ hai, chương bốn mục một chấm ba. Nếu phi là ánh xạ tuyến tính từ V vào U thì hạt nhân của phi là không gian con của V. Ngoài ra có định lý số chiều: số chiều của V bằng số chiều của hạt nhân cộng số chiều của ảnh. Công cụ này cho ý a cách hai, và còn cho luôn số chiều của W." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 · Ch. 0 §3.1 — bậc và ĐLTT</span>Các đa thức khác không có <b>bậc đôi một khác nhau</b> thì ĐLTT.</div>`,
            say: "Công cụ thứ ba, chương ba mục hai chấm hai, kết hợp với bậc đa thức ở chương không mục ba chấm một. Các đa thức khác không mà bậc đôi một khác nhau thì độc lập tuyến tính. Lý do: trong một tổ hợp bằng không, hạng tử bậc cao nhất không thể bị các đa thức còn lại triệt tiêu, nên hệ số của nó phải bằng không. Em sẽ dùng nhận xét này cả hai lần ở ý b." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — Bézout</span>$p(c)=0\iff p=(X-c)\,q$ với $q$ là đa thức. Nếu $\deg p\le3$ thì $\deg q\le2$.</div>`,
            say: "Công cụ thứ tư, chương không mục ba chấm năm, định lý Bézout. Đa thức p nhận c làm nghiệm khi và chỉ khi p chia hết cho X trừ c, tức p bằng X trừ c nhân một đa thức q. Nếu bậc của p nhỏ hơn hoặc bằng ba thì bậc của q nhỏ hơn hoặc bằng hai. Công cụ này cho ý b cách bốn." },
          { html: R`<div class="box def"><span class="lbl">Ch. III 2.4, §3.2, §3.4 — bù, codim, thương</span>Bổ sung cơ sở của $W$ thành cơ sở của $V$; $L$(vector thêm) là phần bù; $\operatorname{codim}W=\dim V-\dim W=\dim V/W$; $[e]$ là cơ sở của $V/W$.</div>`,
            say: "Công cụ thứ năm, cho ý c. Lấy cơ sở của W, bổ sung thành cơ sở của cả không gian, rồi không gian sinh bởi các vector thêm vào là một phần bù đại số. Số đối chiều bằng số chiều của không gian trừ số chiều của W, và cũng bằng số chiều của không gian thương. Cơ sở của không gian thương là các lớp của vector thêm vào. Mục ba chấm hai và ba chấm bốn." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: tiêu chuẩn αp+βq", title: "Kiểm tra trực tiếp (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Kiểm đa thức $O\in W$. Lấy $p,q\in W$ và $\alpha,\beta\in\mathbb R$, tính $(\alpha p+\beta q)(1)$.</div>`,
            say: "Ý a, cách một, tiêu chuẩn tổ hợp. Em hãy dừng video và thử làm theo cách này trước. Kiểm đa thức không thuộc W. Rồi lấy p và q thuộc W, hai số thực anpha, bêta bất kỳ, tính giá trị của anpha p cộng bêta q tại điểm một, xem có bằng không không. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$O(1)=0$ ⇒ $O\in W$ ⇒ $W\neq\varnothing$.</span></div><div class="step"><b class="n">2</b><span>Lấy $p,q\in W$: $p(1)=0$, $q(1)=0$.</span></div>`,
            say: "Bước một: đa thức không có giá trị tại một bằng không, nên nó thuộc W, và W khác rỗng. Bước hai: lấy hai đa thức p, q bất kỳ thuộc W. Theo định nghĩa của W, p của một bằng không và q của một bằng không. Đó là hai giả thiết duy nhất ta được dùng." },
          { html: R`$$(\alpha p+\beta q)(1)=\alpha p(1)+\beta q(1)=\alpha\cdot0+\beta\cdot0=0$$<div class="callout">Phép “tính giá trị tại một điểm” tương thích với phép cộng đa thức và nhân với số.</div>`,
            say: "Bước ba: giá trị của anpha p cộng bêta q tại một bằng anpha nhân p của một cộng bêta nhân q của một. Thay giả thiết vào, được anpha nhân không cộng bêta nhân không, bằng không. Chỗ then chốt là việc thay X bằng một tương thích với phép cộng đa thức và phép nhân với số." },
          { html: R`<div class="callout">$\alpha p+\beta q$ vẫn thuộc $\mathbb R_3[X]$ (bậc $\le3$) và triệt tiêu tại 1 ⇒ thuộc $W$. Vậy $W$ <b>là</b> không gian con. ≈ 1 phút.</div>`,
            say: "Đa thức anpha p cộng bêta q vẫn có bậc nhỏ hơn hoặc bằng ba và triệt tiêu tại một, nên thuộc W. Kết luận: W là không gian con của R ba của X. Cách này luôn dùng được và mất khoảng một phút, nhưng nó chưa cho em biết số chiều của W." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: W = Ker của phép thế p ↦ p(1)", title: "Có luôn số chiều (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Định nghĩa $\varphi:\mathbb R_3[X]\to\mathbb R$, $\varphi(p)=p(1)$. Chứng minh $\varphi$ tuyến tính, toàn ánh, và nhận ra $W$ là gì của $\varphi$. Suy ra $\dim W$.</div>`,
            say: "Ý a, cách hai, dùng chương bốn. Em hãy dừng video và thử làm theo cách này trước. Định nghĩa phi của p bằng p của một. Chứng minh phi tuyến tính, chứng minh nó toàn ánh, rồi nhận ra W chính là gì của phi. Từ định lý số chiều, suy ra số chiều của W. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\varphi(\alpha p+\beta q)=(\alpha p+\beta q)(1)=\alpha\varphi(p)+\beta\varphi(q)$ ⇒ $\varphi$ tuyến tính.</span></div>`,
            say: "Bước một: phi tuyến tính. Phi của anpha p cộng bêta q là giá trị của tổ hợp đó tại một, bằng anpha nhân p của một cộng bêta nhân q của một, tức anpha phi của p cộng bêta phi của q. Đó là định nghĩa của ánh xạ tuyến tính, chương bốn mục một chấm một." },
          { html: R`<div class="step"><b class="n">2</b><span>$W=\{p:\varphi(p)=0\}=\operatorname{Ker}\varphi$ ⇒ <b>là không gian con</b> (Ch. IV §1.3).</span></div>`,
            say: "Bước hai: W gồm các đa thức p mà phi của p bằng không, nên W chính là hạt nhân của phi. Hạt nhân của ánh xạ tuyến tính luôn là không gian con, nên ý a xong, không cần kiểm gì thêm. Cách này nhanh về số dòng viết." },
          { html: R`<div class="step"><b class="n">3</b><span>$\varphi(1)=1$ ⇒ mọi số thực $c$ có $\varphi(c\cdot1)=c$ ⇒ $\operatorname{Im}\varphi=\mathbb R$, $\dim\operatorname{Im}\varphi=1$.</span></div>`,
            say: "Bước ba: phi toàn ánh. Đa thức hằng một có phi bằng một, nên với mọi số thực c, đa thức hằng c có phi bằng c. Vậy ảnh của phi là toàn bộ R, số chiều của ảnh bằng một." },
          { html: R`$$\dim W=\dim\mathbb R_3[X]-\dim\operatorname{Im}\varphi=4-1=3$$<div class="callout">Đúng dự đoán $\dim W=3$ — dùng luôn cho ý b. ≈ 2 phút.</div>`,
            say: "Bước bốn: theo định lý số chiều, số chiều của W bằng số chiều của R ba của X, là bốn, trừ số chiều của ảnh, là một, bằng ba. Đúng như dự đoán ban đầu. Ưu điểm của cách hai là cho luôn số chiều bằng ba, nên ở ý b em chỉ cần tìm ba đa thức thuộc W độc lập với nhau." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: khử hệ số tự do a₀", title: "Cơ sở thứ nhất: X−1, X²−1, X³−1 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Viết $p=a_0+a_1X+a_2X^2+a_3X^3$, thay $X=1$, rút $a_0$, rồi viết $p$ thành tổ hợp của ba đa thức. Chứng minh chúng là cơ sở.</div>`,
            say: "Ý b, cách ba. Em hãy dừng video và thử làm theo cách này trước. Viết đa thức p tổng quát theo bốn hệ số. Thay X bằng một để có phương trình cho các hệ số, rút hệ số tự do a không theo ba hệ số còn lại, rồi viết p thành tổ hợp của ba đa thức cố định. Cuối cùng chứng minh ba đa thức đó là cơ sở của W. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$p=a_0+a_1X+a_2X^2+a_3X^3$ ⇒ $p(1)=a_0+a_1+a_2+a_3$.</span></div><div class="step"><b class="n">2</b><span>$p\in W\iff a_0=-a_1-a_2-a_3$.</span></div>`,
            say: "Bước một: thay X bằng một, giá trị p của một bằng tổng bốn hệ số a không, a một, a hai, a ba. Bước hai: p thuộc W khi và chỉ khi tổng này bằng không, tức a không bằng trừ a một trừ a hai trừ a ba. Chỉ còn ba hệ số tự do là a một, a hai, a ba, khớp với số chiều ba." },
          { html: R`$$p=a_1(X-1)+a_2(X^2-1)+a_3(X^3-1)$$<div class="callout">Thế $a_0=-a_1-a_2-a_3$ rồi gom theo $a_1,a_2,a_3$.</div>`,
            say: "Bước ba: thế a không vào p. Ta được p bằng a một nhân X trừ một, cộng a hai nhân X bình trừ một, cộng a ba nhân X ba trừ một. Đó là gom các hạng tử chứa a một lại, chứa a hai lại, chứa a ba lại, và mỗi hạng tử a k nhân X mũ k luôn đi kèm trừ a k ở hệ số tự do." },
          { html: R`<div class="step"><b class="n">3</b><span>Mỗi $p\in W$ là tổ hợp của $X-1,\ X^2-1,\ X^3-1$ ⇒ chúng <b>sinh</b> $W$ (⊂).</span></div><div class="step"><b class="n">4</b><span>Cả ba đều triệt tiêu tại 1 ⇒ nằm trong $W$ (⊃).</span></div>`,
            say: "Bước bốn: mọi đa thức p thuộc W đều là tổ hợp tuyến tính của ba đa thức đó, nên chúng sinh ra W. Bước năm: ngược lại, ba đa thức này đều bằng không tại một, nên nằm trong W, và W là không gian con nên mọi tổ hợp của chúng cũng thuộc W. Vậy W đúng bằng không gian sinh của ba đa thức." },
          { html: R`<div class="step"><b class="n">5</b><span>Bậc của $X-1,\ X^2-1,\ X^3-1$ là $1,2,3$ — đôi một khác nhau ⇒ <b>ĐLTT</b>.</span></div><div class="box sum"><span class="lbl">Kết quả Cách 3</span>Cơ sở $\{X-1,\ X^2-1,\ X^3-1\}$, $\dim W=3$. ≈ 3 phút.</div>`,
            say: "Bước sáu: ba đa thức có bậc lần lượt là một, hai, ba, đôi một khác nhau, nên độc lập tuyến tính. Hệ sinh và độc lập, vậy là một cơ sở của W, và số chiều của W bằng ba, khớp với kết quả của cách hai ở ý a. Cách ba mất khoảng ba phút, và có ưu điểm là chứng minh luôn W là không gian sinh." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 4 ================= */
      { sec: "Ý b) — Cách 4: định lý Bézout p=(X−1)q", title: "Cơ sở thứ hai: X−1, X²−X, X³−X² (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Dùng Bézout: $p(1)=0\iff p=(X-1)q$. $q$ thuộc không gian nào? Viết $q$ theo cơ sở chính tắc rồi nhân với $X-1$, tìm một cơ sở của $W$.</div>`,
            say: "Ý b, cách bốn, dùng định lý Bézout của chương không. Em hãy dừng video và thử làm theo cách này trước. Bézout nói p của một bằng không khi và chỉ khi p bằng X trừ một nhân q. Hỏi q nằm trong không gian nào. Viết q theo cơ sở chính tắc của không gian đó, nhân với X trừ một, rồi tìm cơ sở của W. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$p\in W\iff p=(X-1)q$, $\deg p\le3$ ⇒ $q\in\mathbb R_2[X]$ <b>tùy ý</b>.</span></div>`,
            say: "Bước một: theo Bézout, p thuộc W khi và chỉ khi p bằng X trừ một nhân q với q là một đa thức nào đó. Vì p có bậc nhỏ hơn hoặc bằng ba nên q có bậc nhỏ hơn hoặc bằng hai. Và ngược lại, mọi q thuộc R hai của X đều cho một p thuộc W. Vậy q chạy khắp R hai của X." },
          { html: R`$$q=b_0+b_1X+b_2X^2\ \Rightarrow\ p=b_0(X-1)+b_1(X^2-X)+b_2(X^3-X^2)$$`,
            say: "Bước hai: viết q theo cơ sở chính tắc, b không cộng b một X cộng b hai X bình. Nhân với X trừ một: b không nhân X trừ một, cộng b một nhân X bình trừ X, cộng b hai nhân X ba trừ X bình. Vậy mọi p thuộc W là tổ hợp của X trừ một, X bình trừ X, và X ba trừ X bình." },
          { html: R`<div class="step"><b class="n">2</b><span>Bậc $1,2,3$ đôi một khác nhau ⇒ ĐLTT ⇒ $\{X-1,\ X^2-X,\ X^3-X^2\}$ là <b>cơ sở</b> của $W$, $\dim W=3$.</span></div>`,
            say: "Bước ba: ba đa thức này có bậc một, hai, ba, đôi một khác nhau, nên độc lập tuyến tính. Chúng sinh ra W theo bước hai. Vậy chúng là một cơ sở khác của W, và số chiều vẫn là ba. Lưu ý: số chiều ba cũng khớp với số chiều của R hai của X, vì phép nhân với X trừ một là song ánh từ R hai của X lên W." },
          { html: R`<div class="callout">Hai cơ sở của cùng $W$: $X^2-X=(X^2-1)-(X-1)$, $\ X^3-X^2=(X^3-1)-(X^2-1)$ ⇒ cơ sở thứ hai suy từ cơ sở thứ nhất bằng hiệu liên tiếp. ≈ 2 phút.</div>`,
            say: "Một nhận xét để em thấy hai cơ sở không mâu thuẫn. X bình trừ X bằng X bình trừ một, trừ đi X trừ một. Và X ba trừ X bình bằng X ba trừ một, trừ đi X bình trừ một. Tức cơ sở thứ hai là hiệu liên tiếp của cơ sở thứ nhất. Hai tập đa thức khác nhau nhưng cùng sinh ra W. Đề chỉ yêu cầu một cơ sở, nên cách nào cũng được." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 5 ================= */
      { sec: "Ý c) — Cách 5: bổ sung một đa thức không triệt tiêu tại 1", title: "Phần bù, số đối chiều, không gian thương (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c</span>Tìm một đa thức $r\notin W$ để $\{X-1,X^2-1,X^3-1,r\}$ là cơ sở của $\mathbb R_3[X]$. Suy ra phần bù, $\operatorname{codim}W$, $\dim\mathbb R_3[X]/W$.</div>`,
            say: "Ý c, cách năm. Em hãy dừng video và thử làm theo cách này trước. Tìm một đa thức r không thuộc W sao cho khi thêm r vào cơ sở của W ở ý b thì được cơ sở của R ba của X. Từ đó nêu phần bù đại số, số đối chiều của W, và số chiều của không gian thương. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Cần thêm $4-3=1$ đa thức $r$ với $r(1)\neq0$. Chọn $r=1$: $1(1)=1\neq0$ ⇒ $1\notin W$.</span></div>`,
            say: "Bước một: cơ sở của W có ba đa thức, cơ sở của R ba của X cần bốn, nên thêm đúng một đa thức r. Đa thức này phải không thuộc W, tức r của một khác không. Chọn đơn giản nhất r bằng đa thức hằng một: giá trị của nó tại một bằng một, khác không, nên một không thuộc W." },
          { html: R`<div class="step"><b class="n">2</b><span>$c\cdot1+a_1(X-1)+a_2(X^2-1)+a_3(X^3-1)=0$. Thay $X=1$: $c=0$.</span></div><div class="step"><b class="n">3</b><span>Còn $a_1(X-1)+a_2(X^2-1)+a_3(X^3-1)=0$ ⇒ $a_1=a_2=a_3=0$ (ĐLTT ý b).</span></div>`,
            say: "Bước hai: chứng minh bốn đa thức độc lập. Giả sử tổ hợp c nhân một cộng a một nhân X trừ một, và hai hạng tử kia, bằng đa thức không. Thay X bằng một: ba hạng tử cuối đều triệt tiêu, chỉ còn c bằng không. Bước ba: khi c bằng không, còn lại tổ hợp của ba đa thức ở ý b, độc lập, nên các hệ số a đều bằng không." },
          { html: R`<div class="callout">4 đa thức ĐLTT trong $\mathbb R_3[X]$ ($\dim=4$) ⇒ <b>cơ sở</b> (Mệnh đề 2.4 iii) ⇒ $L(1)$ = các đa thức hằng là một <b>phần bù đại số</b> của $W$ (§3.2).</div>`,
            say: "Bước bốn: bốn đa thức độc lập trong không gian bốn chiều thì là một cơ sở, theo Mệnh đề hai chấm bốn phần ba. Theo mục ba chấm hai, không gian sinh bởi vector vừa thêm, tức không gian sinh bởi đa thức một, gồm các đa thức hằng, là một phần bù đại số của W. Vậy R ba của X bằng tổng trực tiếp của W và các hằng số." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại giao</span>$c\cdot1\in W\Rightarrow c\cdot1(1)=c=0$ ⇒ $W\cap L(1)=\{O\}$; $\dim W+\dim L(1)=3+1=4$ ✔.</div>`,
            say: "Thử lại bằng giao. Một đa thức hằng c mà thuộc W thì giá trị tại một là c phải bằng không, nên đa thức đó là đa thức không. Vậy giao của W và không gian các hằng số chỉ có đa thức không. Cộng số chiều ba cộng một bằng bốn, đúng bằng số chiều của cả không gian. Tổng trực tiếp được kiểm." },
          { html: R`$$\operatorname{codim}W=\dim\mathbb R_3[X]-\dim W=4-3=1$$<div class="callout">Cũng bằng số vector thêm vào (chỉ một đa thức $1$).</div>`,
            say: "Bước năm: số đối chiều của W bằng số chiều của R ba của X trừ số chiều của W, bằng bốn trừ ba, bằng một. Con số này khớp với số vector ta đã thêm vào cơ sở, chỉ một đa thức, và khớp với dự đoán ban đầu: một phương trình thì số đối chiều bằng một." },
          { html: R`<div class="step"><b class="n">6</b><span>$\dim\mathbb R_3[X]/W=\operatorname{codim}W=1$, cơ sở $\{[1]\}$ (§3.4).</span></div>`,
            say: "Bước sáu: số chiều của không gian thương R ba của X chia W bằng số đối chiều của W, tức bằng một. Cơ sở của nó là lớp của đa thức một, vì một là cơ sở của phần bù. Nên không gian thương chỉ có một chiều, mọi lớp đều là bội của lớp của một." },
          { html: R`<div class="box sum"><span class="lbl">Lớp của $p$</span>$p-p(1)\in W$ ⇒ $[p]=p(1)\,[1]$. Ví dụ $p=3+2X-X^2+X^3$: $p(1)=5$ ⇒ $[p]=5[1]$.</div>`,
            say: "Một cách nhìn đẹp: với mọi đa thức p, hiệu p trừ p của một, là đa thức p trừ một hằng số, có giá trị tại một bằng không, nên thuộc W. Vậy lớp của p bằng p của một nhân lớp của một. Ví dụ p bằng ba cộng hai X trừ X bình cộng X ba: p của một bằng ba cộng hai trừ một cộng một bằng năm, nên lớp của p bằng năm lần lớp của một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>$L(X-1)$ <b>không</b> là phần bù: $X-1\in W$ ⇒ $L(X-1)\subset W$, giao $\neq\{O\}$. Phần bù đúng: $L(r)$ với $r(1)\neq0$ — ví dụ $L(1)$, $L(X)$ ($X(1)=1$).</div>`,
            say: "Cái bẫy của ý c: chọn không gian sinh bởi X trừ một làm phần bù. Sai, vì X trừ một đã nằm trong W, nên không gian sinh bởi nó nằm trong W, giao với W không phải chỉ vector không. Phần bù đúng phải sinh bởi một đa thức không triệt tiêu tại một, chẳng hạn một, hoặc X, vì X của một bằng một. Phần bù không duy nhất." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý / Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1 $\alpha p+\beta q$</td><td>Ch. III §1.2</td><td>≈ 1 phút</td><td>🏆 ý a</td></tr><tr><td>a2 Ker $\varphi$</td><td>Ch. IV §1.3</td><td>≈ 2 phút</td><td>cần luôn $\dim W$</td></tr><tr><td>b3 khử $a_0$</td><td>Ch. III §1.2</td><td>≈ 3 phút</td><td>🏆 ý b</td></tr><tr><td>b4 Bézout</td><td>Ch. 0 §3.5</td><td>≈ 2 phút</td><td>nhớ Bézout</td></tr><tr><td>c5 thêm $1$</td><td>Ch. III §3.2, §3.4</td><td>≈ 2 phút</td><td>🏆 ý c</td></tr></table>`,
            say: "Bảng so sánh năm cách. Ý a: cách một khoảng một phút, luôn dùng được; cách hai khoảng hai phút, dùng chương bốn và cho luôn số chiều. Ý b: cách ba khoảng ba phút, chỉ dùng kiến thức chương ba; cách bốn khoảng hai phút, dùng định lý Bézout của chương không. Ý c: cách năm khoảng hai phút, dùng mục ba chấm hai và ba chấm bốn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 1</b> (một dòng). b) <b>Cách 3 hoặc 4</b>; nếu đã làm a) bằng Cách 2 thì chỉ cần 3 đa thức thuộc $W$ có bậc khác nhau. c) <b>Cách 5</b>. Cả bài ≈ 6–7 phút.</div>`,
            say: "Cho bài này, thầy khuyên: ý a dùng cách một, chỉ một dòng. Ý b dùng cách ba hoặc cách bốn, đều hai đến ba phút. Nếu em đã dùng cách hai ở ý a thì đã biết số chiều bằng ba, ở ý b chỉ cần chỉ ra ba đa thức thuộc W có bậc khác nhau. Ý c dùng cách năm. Cả bài khoảng sáu đến bảy phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Điều kiện là <b>một</b> phương trình tuyến tính thuần nhất ⇒ $\dim W=\dim V-1$, $\operatorname{codim}=1$. Cơ sở: khử một ẩn, hoặc Bézout nếu điều kiện là “nghiệm”. Phần bù: thêm vector <b>không thuộc</b> $W$.</div>`,
            say: "Quy tắc chung cho bài tương tự. Điều kiện dạng một phương trình tuyến tính thuần nhất cho ta số chiều bằng số chiều của không gian trừ một, và số đối chiều bằng một. Muốn có cơ sở, khử một ẩn, hoặc dùng Bézout khi điều kiện là có nghiệm. Muốn có phần bù, thêm vào một vector không thuộc W, vì một vector ngoài W đã đủ để phủ phần còn thiếu." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Một điều kiện tuyến tính thuần nhất khác $0$ ⇒ $\dim W=\dim V-1$ — biết đáp số trước khi giải: $\dim W=3$, $\operatorname{codim}=1$.</div>`,
            say: "Mẹo nhìn nhanh số một. Một điều kiện tuyến tính thuần nhất, khác điều kiện luôn đúng, làm giảm đúng một chiều. Vậy ngay khi đọc đề, em biết số chiều của W là ba và số đối chiều là một, trước khi viết dòng nào. Đây là cách kiểm kết quả rất mạnh: nếu em ra số chiều khác ba thì chắc chắn đã sai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây — ý b</span>$X-1,\ X^2-1,\ X^3-1$ đều bằng $0$ tại $X=1$ ✔; có 3 đa thức $=\dim W$ ✔; bậc $1,2,3$ khác nhau ✔.</div>`,
            say: "Thử lại mười giây cho ý b. Một: thay X bằng một vào từng đa thức của cơ sở, đều ra không, nên thuộc W. Hai: đếm, có ba đa thức, đúng bằng số chiều ba. Ba: bậc một, hai, ba khác nhau, nên độc lập. Ba điều kiện đó đủ, theo Mệnh đề hai chấm bốn phần ba áp dụng cho không gian W có số chiều ba." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây — ý c</span>Phần bù chỉ cần $r$ với $r(1)\neq0$; kiểm $\{W\text{-cơ sở},r\}$ ĐLTT bằng cách <b>thay $X=1$</b>: chỉ $r$ còn lại ⇒ hệ số của $r$ bằng $0$.</div>`,
            say: "Thử lại mười giây cho ý c. Phần bù chỉ cần một đa thức r mà giá trị tại một khác không. Muốn kiểm hệ mới độc lập, em thay X bằng một vào tổ hợp bằng không: các đa thức của cơ sở W đều biến mất, chỉ còn hạng tử chứa r, nên hệ số của r bằng không, rồi phần còn lại độc lập sẵn theo ý b. Cách kiểm này rất gọn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chọn $L(X-1)$ làm phần bù — sai (nằm trong $W$).<br>• Nhầm $\dim\mathbb R_3[X]=3$; đúng là $4$ (có đơn thức $1=X^0$).<br>• Cơ sở của $W$ khác đáp án mẫu vẫn đúng nếu thuộc $W$, đủ 3 đa thức và ĐLTT.<br>• Nhầm $\dim V/W$ với $\dim W$.</div>`,
            say: "Các bẫy hay gặp. Một: chọn không gian sinh bởi X trừ một làm phần bù, sai vì nó nằm trong W. Hai: quên đơn thức một, nên cho rằng R ba của X có số chiều ba, đúng phải là bốn. Ba: lo lắng vì cơ sở khác đáp án mẫu. Cơ sở không duy nhất, miễn thuộc W, đủ ba đa thức và độc lập. Bốn: nhầm số chiều của không gian thương với số chiều của W; số thứ nhất bằng một, số thứ hai bằng ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $W$ là không gian con ($=\operatorname{Ker}\varphi$, $\varphi(p)=p(1)$).<br>b) Cơ sở $X-1,\ X^2-1,\ X^3-1$ (hoặc $X-1,\ X^2-X,\ X^3-X^2$); $\dim W=3$.<br>c) Phần bù $L(1)$; $\operatorname{codim}W=\dim\mathbb R_3[X]/W=1$.</div>`,
            say: "Tóm tắt bài bổ sung ba. Ý a: W là không gian con, vì nó là hạt nhân của phép thế p thành p của một. Ý b: cơ sở là X trừ một, X bình trừ một, X ba trừ một, hoặc cơ sở thứ hai là X trừ một, X bình trừ X, X ba trừ X bình, số chiều bằng ba. Ý c: phần bù đại số là các đa thức hằng, số đối chiều bằng một, không gian thương một chiều." },
          { html: R`<div class="callout">🎯 Đề thi: điều kiện <b>một phương trình thuần nhất</b> ⇒ không gian con, $\dim=\dim V-1$. Cơ sở: <b>khử một hệ số</b> hoặc Bézout. Phần bù: thêm đa thức <b>không thuộc</b> $W$ (ở đây $r(1)\neq0$). $\dim V/W=\operatorname{codim}W$.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Một phương trình tuyến tính thuần nhất cho không gian con có số chiều bằng số chiều không gian trừ một. Cơ sở tìm bằng cách khử một hệ số, hoặc dùng Bézout. Phần bù tìm bằng cách thêm một đa thức không thuộc W, và nhớ số chiều của không gian thương bằng số đối chiều. Em hãy làm lại cả ba ý không xem video, rồi thử đổi điều kiện thành p của hai bằng không." }
        ]}
      ]}
    ]
  };
})();
