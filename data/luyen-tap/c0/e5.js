/* Video giải bài — Chương 0, e5: Bài 5 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e5"] = {
    id: "g-e5", title: "Bài 5 — Hạ bậc sin³x, sin⁴x, cos⁵x, cos⁶x: Euler, lượng giác và hệ số bất định", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<h3>Bài 5 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Biểu diễn<br>$\sin^3x,\ \sin^4x$,<br>$\cos^5x,\ \cos^6x$<br>qua $\cos kx,\ \sin kx$.</div>`,
            say: "Chào em. Đây là video bài năm, chương không. Đề yêu cầu viết bốn lũy thừa, sin mũ ba x, sin mũ bốn x, cos mũ năm x và cos mũ sáu x, qua các cos k x và sin k x. Nghĩa là kết quả không còn lũy thừa, chỉ còn các góc bội. Người ta gọi đó là hạ bậc." },
          { html: R`<div class="chips"><span class="chip c1">$\sin^3x$</span><span class="chip c2">$\sin^4x$</span><span class="chip c3">$\cos^5x$</span><span class="chip c4">$\cos^6x$</span></div><div class="callout">Bốn câu cùng một khuôn. Mũ càng cao, công thức lượng giác càng dài ⇒ cần cách tổng quát.</div>`,
            say: "Thầy gạch chân hai điều. Bốn câu cùng một kiểu, nên làm một khuôn rồi lặp lại. Số mũ tăng dần đến sáu, nên nếu chỉ dùng công thức lớp mười một thì rất dài và dễ sai. Ta cần một công cụ tổng quát, đó là công thức Euler." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5, chiều 2", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 5 — Chiều 2: hạ bậc</span>Lũy thừa $\sin^nx,\cos^nx$<br>⇒ tổng các góc bội $\cos kx,\sin kx$.</div><div class="callout">Ngược với Bài 4 (góc bội ⇒ lũy thừa).</div>`,
            say: "Nhận diện. Đây là dạng năm của chương không, chiều thứ hai: từ lũy thừa ra góc bội. Số n nằm ở số mũ. Bài bốn là chiều ngược lại, dùng de Moivre. Bài năm này dùng công thức Euler. Đừng trộn hai công cụ với nhau." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Euler + Newton — Ch. 0 §2.4</span></div><div class="chips"><span class="chip c2">Cách 2: hạ bậc nhiều lần — Toán 11</span></div><div class="chips"><span class="chip c3">Cách 3: hệ số bất định — Ch. II §3.5</span></div>`,
            say: "Bài này có ba cách. Cách một, công thức Euler kết hợp nhị thức Newton, chương không, là cách chuẩn. Cách hai, hạ bậc nhiều lần bằng công thức lớp mười một. Cách ba, đặt hệ số chưa biết rồi giải hệ tuyến tính của chương hai. Ta làm cả ba để so sánh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công cụ cho từng cách", scenes: [
        { title: "Công thức Euler và ghép cặp", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §2.4 — Euler (cho Cách 1)</span></div>$$\cos x=\frac{e^{ix}+e^{-ix}}2$$$$\sin x=\frac{e^{ix}-e^{-ix}}{2i}$$<div class="callout">Sin có chữ $i$ ở mẫu, cos thì không.</div>`,
            say: "Lý thuyết cho cách một. e mũ i x bằng cos x cộng i sin x, còn e mũ âm i x bằng cos x trừ i sin x. Cộng hai công thức rồi chia hai được cos x. Trừ rồi chia hai i được sin x. Nhớ kỹ: mẫu của sin là hai i, mẫu của cos chỉ là hai." },
          { html: R`<div class="box thm"><span class="lbl">Ghép cặp đối xứng</span></div>$$e^{ikx}+e^{-ikx}=2\cos kx$$$$e^{ikx}-e^{-ikx}=2i\sin kx$$<div class="callout">Và $e^{ix}\cdot e^{-ix}=1$.</div>`,
            say: "Đọc ngược hai công thức với góc k x: tổng hai số mũ đối nhau bằng hai cos k x, hiệu bằng hai i sin k x. Thêm một điều quan trọng: e mũ i x nhân e mũ âm i x bằng e mũ không, bằng một. Nhờ đó các số hạng giữa rút gọn rất nhanh." }
        ]},
        { title: "Tam giác Pascal hiện dần", kind: "concept", steps: [
          { html: R`<div style="text-align:center;font-size:1.1em">0: 1<br>1: 1 · 1<br>2: 1 · 2 · 1<br><b>3: 1 · 3 · 3 · 1</b></div><div class="callout">Số giữa $=$ tổng hai số trên. Hàng 3: $\sin^3x$.</div>`,
            say: "Hệ số khai triển đọc từ tam giác Pascal, ta xây dần. Hàng không là một. Hàng một là một, một. Hàng hai là một, hai, một. Hàng ba là một, ba, ba, một. Mỗi số ở giữa bằng tổng hai số đứng ngay trên nó. Hàng ba dùng cho sin mũ ba." },
          { html: R`<div style="text-align:center;font-size:1.1em"><b>4:</b> 1 · 4 · 6 · 4 · 1<br><b>5:</b> 1 · 5 · 10 · 10 · 5 · 1<br><b>6:</b> 1 · 6 · 15 · 20 · 15 · 6 · 1</div><div class="callout">Hàng chẵn có <b>số đứng giữa</b>: 6, 20.</div>`,
            say: "Hàng bốn: một, bốn, sáu, bốn, một. Hàng năm: một, năm, mười, mười, năm, một. Hàng sáu: một, sáu, mười lăm, hai mươi, mười lăm, sáu, một. Để ý hàng chẵn luôn có một số đứng giữa, như sáu và hai mươi. Số này không ghép cặp với ai, lát nữa rất dễ sai." },
          { html: R`<div class="box warn"><span class="lbl">Lũy thừa của mẫu</span></div>$$(2i)^3=-8i$$$$(2i)^4=16$$$$2^5=32,\quad 2^6=64$$`,
            say: "Chuẩn bị sẵn các mẫu số. Với sin: hai i tất cả mũ ba bằng tám nhân i mũ ba, tức âm tám i. Hai i mũ bốn bằng mười sáu nhân i mũ bốn, bằng mười sáu. Với cos không có i: hai mũ năm bằng ba mươi hai, hai mũ sáu bằng sáu mươi tư." }
        ]},
        { title: "Công cụ cho Cách 2 và Cách 3", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Cách 2 — Toán 11</span></div>$$\sin^2a=\frac{1-\cos2a}2$$$$\cos^2a=\frac{1+\cos2a}2$$$$\begin{aligned}\cos a\cos b=\tfrac12[&\cos(a-b)\\&+\cos(a+b)]\end{aligned}$$`,
            say: "Cho cách hai. Công thức hạ bậc: sin bình a bằng một trừ cos hai a chia hai, cos bình a bằng một cộng cos hai a chia hai. Và công thức tích thành tổng: cos a cos b bằng nửa tổng cos của a trừ b và cos của a cộng b. Cứ hạ từ từ đến khi hết lũy thừa." },
          { html: R`<div class="box thm"><span class="lbl">Cách 3 — Ch. II §3.5</span>Đặt đáp số thành $A+B\cos2x+\dots$ với hệ số chưa biết, thay vài giá trị $x$ ⇒ <b>hệ tuyến tính</b> ⇒ giải bằng khử Gauss.</div>`,
            say: "Cho cách ba. Ta biết trước dạng của đáp số, chỉ chưa biết hệ số. Đặt chúng là A, B, C, rồi thay vài giá trị đặc biệt của x. Mỗi giá trị cho một phương trình bậc nhất theo A, B, C. Giải hệ tuyến tính bằng khử Gauss của chương hai là xong." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Euler + Newton", title: "Khai triển rồi ghép cặp (≈ 1,5 phút mỗi câu)", scenes: [
        { title: "Câu 1: sin³x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 1</span>Hạ bậc $\sin^3x$ bằng Euler.</div>`,
            say: "Cách một, câu một: sin mũ ba x. Em hãy dừng video và thử làm theo cách này trước. Thay sin x bằng công thức Euler, lấy mũ ba, khai triển bằng hàng ba rồi ghép cặp.", wait: 60 },
          { html: R`$$\sin^3x=\frac{(e^{ix}-e^{-ix})^3}{-8i}$$$$=\frac{e^{3ix}-3e^{ix}+3e^{-ix}-e^{-3ix}}{-8i}$$`,
            say: "Mẫu là hai i mũ ba, bằng âm tám i. Tử khai triển theo một, ba, ba, một, dấu xen kẽ vì có dấu trừ. Số hạng thứ hai còn e mũ i x, số hạng thứ ba còn e mũ âm i x, do tích e mũ i x nhân e mũ âm i x bằng một." },
          { html: R`<div class="step"><b class="n">1</b><span>Ghép: $2i\sin3x-6i\sin x$</span></div>$$\sin^3x=\frac{2i\sin3x-6i\sin x}{-8i}$$$$=\frac{3\sin x-\sin3x}{4}$$`,
            say: "Ghép đầu với cuối được hai i sin ba x. Hai số hạng giữa đặt trừ ba ra ngoài được trừ sáu i sin x. Chia cho âm tám i, chữ i triệt tiêu, ta được ba sin x trừ sin ba x, chia bốn. Câu một xong." }
        ]},
        { title: "Câu 2: sin⁴x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 2</span>Hạ bậc $\sin^4x$. Chú ý số hạng giữa.</div>`,
            say: "Câu hai: sin mũ bốn x. Em hãy dừng video và thử làm theo cách này trước. Dùng hàng bốn, mẫu là mười sáu, và chú ý số hạng đứng giữa không ghép cặp.", wait: 60 },
          { html: R`$$(e^{ix}-e^{-ix})^4$$$$=e^{4ix}-4e^{2ix}+6$$$$\quad-4e^{-2ix}+e^{-4ix}$$`,
            say: "Đặt a là e mũ i x, b là e mũ âm i x. a trừ b mũ bốn bằng a mũ bốn trừ bốn a mũ ba b cộng sáu a bình b bình trừ bốn a b mũ ba cộng b mũ bốn. Vì a b bằng một nên a mũ ba b còn a bình, a bình b bình còn một, a b mũ ba còn b bình." },
          { html: R`<div class="step"><b class="n">1</b><span>Ghép hai cặp, số $6$ để riêng:</span></div>$$2\cos4x-8\cos2x+6$$<div class="step"><b class="n">2</b><span>Chia $16$:</span></div>$$\sin^4x=\frac{3-4\cos2x+\cos4x}{8}$$`,
            say: "Ghép e mũ bốn i x với e mũ âm bốn i x được hai cos bốn x. Ghép hai số hạng âm bốn được trừ bốn nhân hai cos hai x, tức trừ tám cos hai x. Số sáu đứng một mình, không nhân hai. Chia mười sáu rồi rút gọn cho hai: ba trừ bốn cos hai x cộng cos bốn x, chia tám." },
          { html: R`<div class="box ex"><span class="lbl">Thử</span>$x=0$: $\dfrac{3-4+1}{8}=0$ ✔<br>$x=\frac\pi2$: $\dfrac{3+4+1}{8}=1$ ✔</div>`,
            say: "Thử lại hai điểm. Tại x bằng không, sin bằng không, vế phải ba trừ bốn cộng một cũng bằng không. Tại x bằng pi phần hai, sin bằng một, cos hai x bằng âm một, cos bốn x bằng một, được ba cộng bốn cộng một chia tám bằng một." }
        ]},
        { title: "Câu 3: cos⁵x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 3</span>Hạ bậc $\cos^5x$, hàng 5 của Pascal.</div>`,
            say: "Câu ba: cos mũ năm x. Em hãy dừng video và thử làm theo cách này trước. Với cos, mọi dấu đều cộng và mẫu là ba mươi hai.", wait: 60 },
          { html: R`$$(e^{ix}+e^{-ix})^5$$$$=e^{5ix}+5e^{3ix}+10e^{ix}$$$$\quad+10e^{-ix}+5e^{-3ix}+e^{-5ix}$$`,
            say: "Khai triển theo hàng năm: một, năm, mười, mười, năm, một. Sau khi dùng a b bằng một, các số mũ còn lại là năm, ba, một, âm một, âm ba, âm năm. Chỉ có các số lẻ, đúng như dự đoán với mũ lẻ. Và tất cả đều dấu cộng." },
          { html: R`$$=2\cos5x+10\cos3x+20\cos x$$$$\begin{aligned}\cos^5x=\tfrac1{16}(&\cos5x+5\cos3x\\&+10\cos x)\end{aligned}$$`,
            say: "Ghép ba cặp: hai cos năm x, năm lần hai cos ba x tức mười cos ba x, mười lần hai cos x tức hai mươi cos x. Chia cho ba mươi hai rồi rút gọn cho hai: cos năm x cộng năm cos ba x cộng mười cos x, chia mười sáu. Thử x bằng không: một cộng năm cộng mười bằng mười sáu, được một." }
        ]},
        { title: "Câu 4: cos⁶x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 4</span>Hạ bậc $\cos^6x$, hàng 6 của Pascal.</div>`,
            say: "Câu bốn: cos mũ sáu x. Em hãy dừng video và thử làm theo cách này trước. Hàng sáu có số hai mươi đứng giữa, đừng nhân nó lên gấp đôi.", wait: 60 },
          { html: R`$$(e^{ix}+e^{-ix})^6$$$$=e^{6ix}+6e^{4ix}+15e^{2ix}+20$$$$\quad+15e^{-2ix}+6e^{-4ix}+e^{-6ix}$$`,
            say: "Khai triển theo hàng sáu: một, sáu, mười lăm, hai mươi, mười lăm, sáu, một. Các số mũ lần lượt là sáu, bốn, hai, không, âm hai, âm bốn, âm sáu. Số hạng hai mươi ứng với số mũ không nên là một hằng số, đứng ở chính giữa." },
          { html: R`$$=2\cos6x+12\cos4x$$$$\quad+30\cos2x+20$$$$\begin{aligned}\cos^6x=\tfrac1{32}(&10+15\cos2x\\&+6\cos4x+\cos6x)\end{aligned}$$`,
            say: "Ghép cặp: hai cos sáu x, mười hai cos bốn x, ba mươi cos hai x, và số hai mươi giữ nguyên. Chia cho sáu mươi tư, rút gọn cho hai: cos sáu x cộng sáu cos bốn x cộng mười lăm cos hai x cộng mười, tất cả chia ba mươi hai." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hạ bậc nhiều lần", title: "Công thức lớp 11 (≈ 3 phút mỗi câu)", scenes: [
        { title: "sin³x và sin⁴x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Hạ bậc $\sin^3x$ rồi $\sin^4x$ bằng công thức $\sin^2$, $\cos^2$.</div>`,
            say: "Cách hai: hạ bậc nhiều lần bằng công thức lượng giác. Em hãy dừng video và thử làm theo cách này trước. Ví dụ sin mũ bốn bằng bình phương của sin bình, rồi hạ bậc tiếp lần nữa.", wait: 60 },
          { html: R`$$\sin^3x=\sin x\cdot\frac{1-\cos2x}{2}$$$$\sin x\cos2x=\frac{\sin3x-\sin x}{2}$$$$\sin^3x=\frac{3\sin x-\sin3x}{4}$$`,
            say: "Sin mũ ba x bằng sin x nhân sin bình x, tức sin x nhân một trừ cos hai x chia hai. Tích sin x cos hai x đổi thành nửa hiệu sin ba x và sin x. Thế vào và gom lại được ba sin x trừ sin ba x chia bốn, trùng cách một." },
          { html: R`$$\sin^4x=\left(\frac{1-\cos2x}2\right)^2$$$$=\frac{1-2\cos2x+\cos^22x}{4}$$`,
            say: "Sin mũ bốn là sin bình tất cả bình phương. Thay sin bình bằng một trừ cos hai x chia hai rồi bình phương, mẫu thành bốn, tử là một trừ hai cos hai x cộng cos bình hai x. Vẫn còn một lũy thừa, ta hạ bậc lần nữa." },
          { html: R`$$\cos^22x=\frac{1+\cos4x}{2}$$$$\sin^4x=\frac{3-4\cos2x+\cos4x}{8}$$`,
            say: "Cos bình hai x bằng một cộng cos bốn x chia hai. Thế vào: tử là một trừ hai cos hai x cộng một nửa cộng một nửa cos bốn x. Nhân tử và mẫu với hai: ba trừ bốn cos hai x cộng cos bốn x, chia tám. Đúng kết quả cũ." }
        ]},
        { title: "cos⁵x", kind: "practice", steps: [
          { html: R`$$\cos^5x=\cos x\left(\frac{1+\cos2x}{2}\right)^2$$$$=\cos x\cdot\frac{3+4\cos2x+\cos4x}{8}$$`,
            say: "Cos mũ năm bằng cos x nhân cos bình x tất cả bình phương. Bình phương một cộng cos hai x chia hai, hạ bậc cos bình hai x tiếp, được ba cộng bốn cos hai x cộng cos bốn x chia tám. Sau đó nhân tất cả với cos x." },
          { html: R`$$\cos x\cos2x=\frac{\cos x+\cos3x}{2}$$$$\cos x\cos4x=\frac{\cos3x+\cos5x}{2}$$`,
            say: "Ta cần hai phép tích thành tổng. Cos x nhân cos hai x bằng nửa tổng cos x và cos ba x. Cos x nhân cos bốn x bằng nửa tổng cos ba x và cos năm x. Đây là phần dễ nhầm nhất của cách hai, em viết ra từng dòng." },
          { html: R`$$\begin{aligned}\cos^5x=\tfrac1{16}(&10\cos x+5\cos3x\\&+\cos5x)\end{aligned}$$<div class="callout">Trùng Cách 1, nhưng nhiều bước hơn.</div>`,
            say: "Thế hai công thức vào: ba cos x cộng hai cos x cộng hai cos ba x cộng nửa cos ba x cộng nửa cos năm x, tất cả chia tám. Gom lại: năm cos x, hai phẩy năm cos ba x, nửa cos năm x. Nhân hai tử và mẫu: mười cos x cộng năm cos ba x cộng cos năm x, chia mười sáu." }
        ]},
        { title: "cos⁶x", kind: "practice", steps: [
          { html: R`$$\cos^6x=\left(\frac{1+\cos2x}{2}\right)^3$$$$=\frac{1+3t+3t^2+t^3}{8}$$<div class="callout">với $t=\cos2x$.</div>`,
            say: "Cos mũ sáu là cos bình tất cả mũ ba. Đặt t là cos hai x, ta có một cộng t chia hai tất cả mũ ba, khai triển thành một cộng ba t cộng ba t bình cộng t mũ ba, chia tám. Còn phải hạ t bình và t mũ ba." },
          { html: R`$$t^2=\frac{1+\cos4x}{2}$$$$t^3=\frac{3\cos2x+\cos6x}{4}$$<div class="callout">$t^3$: công thức $\cos^3$ với góc $2x$.</div>`,
            say: "t bình bằng cos bình hai x, bằng một cộng cos bốn x chia hai. t mũ ba dùng công thức cos mũ ba với góc hai x: ba cos hai x cộng cos sáu x, chia bốn. Đó chính là công thức hạ bậc cos mũ ba đã học ở ví dụ của dạng." },
          { html: R`$$\begin{aligned}\cos^6x=\tfrac1{32}(&10+15\cos2x\\&+6\cos4x+\cos6x)\end{aligned}$$<div class="callout">Trùng Cách 1.</div>`,
            say: "Cộng lại: số tự do một cộng ba phần hai bằng năm phần hai. Hệ số cos hai x là ba cộng ba phần tư bằng mười lăm phần tư. Cos bốn x là ba phần hai, cos sáu x là một phần tư. Chia tám được mười, mười lăm, sáu, một, tất cả chia ba mươi hai." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hệ số bất định", title: "Đoán dạng rồi giải hệ (≈ 4 phút)", scenes: [
        { title: "Câu 4: cos⁶x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đặt $\cos^6x=A+B\cos2x+C\cos4x+D\cos6x$, thay $x=0,\frac\pi2,\frac\pi4,\frac\pi3$.</div>`,
            say: "Cách ba: hệ số bất định. Em hãy dừng video và thử làm theo cách này trước. Vì mũ sáu chẵn nên đáp số chỉ có hằng số, cos hai x, cos bốn x và cos sáu x. Thay bốn giá trị x để được bốn phương trình.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$x=0$:</span></div>$$A+B+C+D=1$$<div class="step"><b class="n">2</b><span>$x=\dfrac\pi2$:</span></div>$$A-B+C-D=0$$`,
            say: "Thay x bằng không: mọi cos đều bằng một, vế trái bằng một. Thay x bằng pi phần hai: cos hai x bằng âm một, cos bốn x bằng một, cos sáu x bằng âm một, còn cos mũ sáu bằng không. Được hai phương trình đầu." },
          { html: R`<div class="step"><b class="n">3</b><span>$x=\dfrac\pi4$:</span></div>$$A-C=\frac18$$<div class="step"><b class="n">4</b><span>$x=\dfrac\pi3$:</span></div>$$A-\frac B2-\frac C2+D=\frac1{64}$$`,
            say: "Thay x bằng pi phần bốn: cos hai x bằng không, cos bốn x bằng âm một, cos sáu x bằng không, còn cos mũ sáu bằng một phần tám. Thay x bằng pi phần ba: cos hai x và cos bốn x đều bằng âm một phần hai, cos sáu x bằng một, vế trái bằng một phần sáu mươi tư." },
          { html: R`<div class="step"><b class="n">5</b><span>(1)+(2): $A+C=\dfrac12$</span></div>$$A=\frac5{16},\quad C=\frac3{16}$$<div class="step"><b class="n">6</b><span>(1)−(2): $B+D=\dfrac12$</span></div>`,
            say: "Cộng hai phương trình đầu được hai A cộng hai C bằng một, tức A cộng C bằng một phần hai. Kết hợp A trừ C bằng một phần tám: A bằng năm phần mười sáu, C bằng ba phần mười sáu. Trừ hai phương trình đầu được B cộng D bằng một phần hai." },
          { html: R`<div class="step"><b class="n">7</b><span>Thế vào (4):</span></div>$$D-\frac B2=-\frac{13}{64}$$$$B=\frac{15}{32},\quad D=\frac1{32}$$<div class="callout">Ra đúng đáp số Cách 1 ✔</div>`,
            say: "Thế A và C vào phương trình bốn được D trừ B chia hai bằng âm mười ba phần sáu mươi tư. Kết hợp B cộng D bằng một phần hai, giải ra B bằng mười lăm phần ba mươi hai, D bằng một phần ba mươi hai. Đổi về mẫu ba mươi hai thì đúng đáp số của hai cách trước." }
        ]},
        { title: "Ba câu còn lại", kind: "practice", steps: [
          { html: R`<div class="box def"><span class="lbl">Cùng cách làm</span>$\sin^4x=A+B\cos2x+C\cos4x$: thay $0,\frac\pi2,\frac\pi4$<br>⇒ $A=\frac38,\ B=-\frac12,\ C=\frac18$.</div>`,
            say: "Ba câu còn lại làm y hệt. Sin mũ bốn đặt A cộng B cos hai x cộng C cos bốn x, thay ba giá trị không, pi phần hai, pi phần bốn, được A bằng ba phần tám, B bằng âm một phần hai, C bằng một phần tám. Quy đồng mẫu tám thì đúng kết quả cũ." },
          { html: R`<div class="box def"><span class="lbl">$\cos^5x$</span>$A\cos x+B\cos3x+C\cos5x$: thay $0,\frac\pi3,\frac\pi4$<br>⇒ $\frac58,\ \frac5{16},\ \frac1{16}$.</div><div class="box def"><span class="lbl">$\sin^3x$</span>$A\sin x+B\sin3x$: thay $\frac\pi2,\frac\pi6$<br>⇒ $\frac34,\ -\frac14$.</div>`,
            say: "Cos mũ năm đặt A cos x cộng B cos ba x cộng C cos năm x, thay không, pi phần ba, pi phần bốn. Đừng thay pi phần hai vì mọi cos lẻ đều bằng không, phương trình vô dụng. Sin mũ ba chỉ cần hai giá trị pi phần hai và pi phần sáu." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian<br>mỗi câu</th><th>Khi dùng</th></tr><tr><td>1. Euler</td><td>0</td><td>1,5 phút</td><td>mũ từ 4</td></tr><tr><td>2. Hạ bậc</td><td>Toán 11</td><td>3 phút</td><td>mũ 2, 3</td></tr><tr><td>3. Hệ số</td><td>II</td><td>4 phút</td><td>kiểm tra</td></tr></table>`,
            say: "Chọn cách nào? Euler khoảng một phút rưỡi mỗi câu, mũ càng lớn càng lợi. Hạ bậc bằng công thức lượng giác khoảng ba phút, chỉ tiện khi mũ hai hoặc ba. Hệ số bất định khoảng bốn phút vì phải giải hệ, nhưng rất tốt để kiểm tra một đáp số đã có." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Euler cho mũ $\ge4$</span>Viết hàng Pascal, ghép số đầu với số cuối; số đứng giữa (mũ chẵn) để riêng, <b>không</b> nhân 2.</div><div class="callout">$\sin^3x$: suy từ $\sin3x$ (20 giây).</div>`,
            say: "Với bài này, câu sin mũ ba nhanh nhất là dùng công thức sin ba x. Ba câu còn lại dùng Euler. Quy tắc chung: viết hàng Pascal, ghép số đầu với số cuối, ghép dần vào giữa. Nếu mũ chẵn thì số đứng giữa để riêng, tuyệt đối không nhân hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử $x=0$ (mọi $\cos=1$)</span>$\cos^5$: $\dfrac{10+5+1}{16}=1$ ✔<br>$\cos^6$: $\dfrac{10+15+6+1}{32}=1$ ✔<br>$\sin^4$: $\dfrac{3-4+1}8=0$ ✔</div>`,
            say: "Mẹo thử lại mười giây. Thay x bằng không, mọi cos đều bằng một. Cos mũ năm: mười cộng năm cộng một chia mười sáu bằng một. Cos mũ sáu: mười cộng mười lăm cộng sáu cộng một chia ba mươi hai bằng một. Sin mũ bốn: ba trừ bốn cộng một bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Quy luật</span>• $n$ lẻ ⇒ góc lẻ, $n$ chẵn ⇒ góc chẵn + hằng số.<br>• $\sin^n$: lẻ ⇒ $\sin$, chẵn ⇒ $\cos$.<br>• $\cos^n$: mẫu $2^{n-1}$ sau khi rút gọn.</div>`,
            say: "Quy luật nhìn nhanh. Mũ lẻ chỉ có góc lẻ, mũ chẵn chỉ có góc chẵn và một hằng số. Sin mũ lẻ ra sin, sin mũ chẵn ra cos. Với cos mũ n, sau khi ghép cặp và rút gọn thì mẫu là hai mũ n trừ một: mũ năm mẫu mười sáu, mũ sáu mẫu ba mươi hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• $(2i)^3=-8i$, $(2i)^4=16$.<br>• $\sin^4$: dấu $1,-4,6,-4,1$.<br>• Số giữa của hàng chẵn không nhân đôi.</div>`,
            say: "Ba bẫy. Một: hai i mũ ba là âm tám i, còn hai i mũ bốn là mười sáu, không còn i. Hai: với sin mũ bốn, dấu đan nhau một, trừ bốn, sáu, trừ bốn, một. Ba: số đứng giữa của hàng chẵn, như sáu và hai mươi, không ghép cặp nên không nhân hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Thay Euler.<br>② Khai triển theo Pascal.<br>③ Ghép $e^{ikx}$ với $e^{-ikx}$.<br>④ Rút gọn, thử $x=0$.</div>`,
            say: "Tổng kết, bốn bước. Một: thay sin hoặc cos bằng công thức Euler. Hai: khai triển theo hàng Pascal. Ba: ghép số hạng e mũ i k x với e mũ âm i k x thành cos hoặc sin của k x. Bốn: rút gọn rồi thử bằng x bằng không." },
          { html: R`$$\sin^3x=\frac{3\sin x-\sin3x}{4}$$$$\sin^4x=\frac{3-4\cos2x+\cos4x}{8}$$`,
            say: "Đáp số câu một: sin mũ ba x bằng ba sin x trừ sin ba x, chia bốn. Đáp số câu hai: sin mũ bốn x bằng ba trừ bốn cos hai x cộng cos bốn x, chia tám." },
          { html: R`$$\begin{aligned}\cos^5x=\tfrac1{16}(&10\cos x+5\cos3x\\&+\cos5x)\end{aligned}$$$$\begin{aligned}\cos^6x=\tfrac1{32}(&10+15\cos2x\\&+6\cos4x+\cos6x)\end{aligned}$$`,
            say: "Đáp số câu ba: cos mũ năm x bằng mười cos x cộng năm cos ba x cộng cos năm x, chia mười sáu. Câu bốn: cos mũ sáu x bằng mười cộng mười lăm cos hai x cộng sáu cos bốn x cộng cos sáu x, chia ba mươi hai. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
