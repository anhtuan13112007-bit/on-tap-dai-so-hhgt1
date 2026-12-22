/* Video giải bài — Chương 0, e4: Bài 4 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e4"] = {
    id: "g-e4", title: "Bài 4 — Góc bội thành lũy thừa: cos 5x, cos 8x, sin 6x, sin 9x", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<h3>Bài 4 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Biểu diễn $\cos5x,\ \cos8x$,<br>$\sin6x,\ \sin9x$<br>qua $\cos x,\ \sin x$.</div>`,
            say: "Chào em. Đây là video bài bốn, chương không. Đề yêu cầu viết bốn biểu thức: cos năm x, cos tám x, sin sáu x và sin chín x, chỉ qua cos x và sin x. Tức là góc đã bị nhân lên, ta phải đưa về các lũy thừa của cos x và sin x. Đây là chiều góc bội thành lũy thừa." },
          { html: R`<div class="chips"><span class="chip c1">$\cos5x$</span><span class="chip c2">$\cos8x$</span><span class="chip c3">$\sin6x$</span><span class="chip c4">$\sin9x$</span></div><div class="callout">Quy ước: $c=\cos x$, $s=\sin x$.<br>Đáp số được phép chứa cả $c$ và $s$.</div>`,
            say: "Thầy gạch chân hai điều. Một: có bốn câu, hai câu cos và hai câu sin, với số mũ khá lớn, đến chín. Hai: đề cho phép dùng cả cos x lẫn sin x, nên không bắt buộc đổi hết sang cos x. Để viết gọn, từ giờ thầy gọi c là cos x và s là sin x." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5, chiều 1", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 5 — Chiều 1</span>Góc bội $\cos nx,\sin nx$<br>⇒ lũy thừa của $\cos x,\sin x$.</div><div class="callout">Ngược với Bài 5 (chiều 2: hạ bậc).</div>`,
            say: "Nhận diện. Đây là dạng năm của chương không, chiều thứ nhất: từ góc bội ra lũy thừa. Số n nằm trong góc, như cos năm x. Đừng nhầm với bài năm, đó là chiều ngược lại: cho lũy thừa, hỏi góc bội. Hai bài dùng hai công cụ khác nhau." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: de Moivre + Newton — Ch. 0 §2.4</span></div><div class="chips"><span class="chip c2">Cách 2: truy hồi — Toán 11</span></div><div class="chips"><span class="chip c3">Cách 3: nhân đôi, nhân ba — Toán 11</span></div><div class="chips"><span class="chip c4">Cách 4: ma trận quay — Ch. II §2.6 · Ch. IV §1.2</span></div>`,
            say: "Bài này có bốn cách. Cách một, de Moivre kết hợp nhị thức Newton, chương không, là cách chính. Cách hai, công thức truy hồi từ công thức cộng của lớp mười một. Cách ba, dùng công thức góc nhân đôi và nhân ba. Cách bốn, lũy thừa ma trận quay, mượn kiến thức chương hai và chương bốn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công cụ cho từng cách", scenes: [
        { title: "de Moivre và lũy thừa của i", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.4 — de Moivre (cho Cách 1)</span></div>$$\cos nx+i\sin nx$$$$=(c+is)^n$$<div class="callout">Hai số phức bằng nhau ⇔ cùng phần thực, cùng phần ảo (§2.1).</div>`,
            say: "Lý thuyết cho cách một. Công thức de Moivre, mục hai chấm bốn: c cộng i s, tất cả mũ n, bằng cos n x cộng i sin n x. Khai triển vế bên phải ra, rồi so sánh phần thực với phần thực, phần ảo với phần ảo. Đó là nhờ mục hai chấm một: hai số phức bằng nhau khi và chỉ khi hai phần bằng nhau." },
          { html: R`<div class="box def"><span class="lbl">Lũy thừa của $i$</span></div>$$i^0=1,\quad i^1=i$$$$i^2=-1,\quad i^3=-i$$<div class="callout">$i^4=1$, rồi lặp theo chu kỳ $4$.</div>`,
            say: "Muốn tách được phần thực và phần ảo thì phải thuộc lũy thừa của i. i mũ không bằng một, i mũ một bằng i, i mũ hai bằng âm một, i mũ ba bằng âm i. Đến i mũ bốn lại bằng một, và cứ thế lặp theo chu kỳ bốn. Ví dụ i mũ sáu giống i mũ hai, bằng âm một." },
          { html: R`<table class="mini"><tr><th>$k$</th><th>$i^ks^k$</th><th>phần</th></tr><tr><td>0</td><td>$+1$</td><td>thực</td></tr><tr><td>1</td><td>$+is$</td><td>ảo</td></tr><tr><td>2</td><td>$-s^2$</td><td>thực</td></tr><tr><td>3</td><td>$-is^3$</td><td>ảo</td></tr><tr><td>4</td><td>$+s^4$</td><td>thực</td></tr></table>`,
            say: "Từ đó ta có quy luật dấu. Số mũ k chẵn thì số hạng là số thực, dấu của chúng lần lượt cộng, trừ, cộng, khi k bằng không, hai, bốn. Số mũ k lẻ thì số hạng chứa i, dấu cũng xen kẽ: cộng khi k bằng một, trừ khi k bằng ba, cộng khi k bằng năm. Đây là lý do các dấu đan nhau." }
        ]},
        { title: "Tam giác Pascal hiện dần", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Nhị thức Newton (Toán 10)</span></div>$$(c+is)^n=\sum_{k=0}^n\binom nk c^{n-k}(is)^k$$<div class="callout">Mũ của $c$ giảm, mũ của $s$ tăng.</div>`,
            say: "Nhị thức Newton của lớp mười: c cộng i s mũ n bằng tổng, với k từ không đến n, của hệ số tổ hợp chập k của n, nhân c mũ n trừ k, nhân i s mũ k. Trong mỗi số hạng, tổng số mũ của c và s luôn bằng n. Các hệ số tổ hợp ta lấy từ tam giác Pascal." },
          { html: R`<div style="text-align:center;font-size:1.1em">0: 1<br>1: 1 &nbsp; 1<br>2: 1 &nbsp; 2 &nbsp; 1<br>3: 1 &nbsp; 3 &nbsp; 3 &nbsp; 1</div><div class="callout">Số mới = tổng hai số ngay trên.</div>`,
            say: "Xây tam giác Pascal. Hàng không là một. Hàng một là một, một. Hàng hai là một, hai, một. Hàng ba là một, ba, ba, một. Quy tắc rất đơn giản: hai đầu luôn là một, mỗi số ở giữa bằng tổng hai số đứng ngay trên nó. Em không cần nhớ công thức tổ hợp." },
          { html: R`<div style="text-align:center;font-size:1.1em">4: 1 · 4 · 6 · 4 · 1<br><b>5: 1 · 5 · 10 · 10 · 5 · 1</b></div><div class="callout">Hàng 5 dùng cho $\cos5x$.</div>`,
            say: "Tiếp hàng bốn: một, bốn, sáu, bốn, một. Số bốn bằng một cộng ba, số sáu bằng ba cộng ba. Hàng năm: một, năm, mười, mười, năm, một. Mười bằng bốn cộng sáu. Hàng năm ta dùng cho cos năm x." },
          { html: R`<div style="text-align:center;font-size:1.1em"><b>6:</b> 1 · 6 · 15 · 20 · 15 · 6 · 1<br>7: 1 · 7 · 21 · 35 · 35 · 21 · 7 · 1</div><div class="callout">Hàng 6 dùng cho $\sin6x$.</div>`,
            say: "Hàng sáu: một, sáu, mười lăm, hai mươi, mười lăm, sáu, một. Hàng bảy: một, bảy, hai mốt, ba mươi lăm, ba mươi lăm, hai mốt, bảy, một. Hàng sáu cần cho sin sáu x, còn hàng bảy là bước đệm để đi tiếp lên hàng tám và hàng chín." },
          { html: R`<div style="text-align:center;font-size:1.1em"><b>8:</b> 1 · 8 · 28 · 56 · 70 · 56 · 28 · 8 · 1<br><b>9:</b> 1 · 9 · 36 · 84 · 126 · 126 · 84 · 36 · 9 · 1</div><div class="callout">Thử: tổng hàng $n$ bằng $2^n$.</div>`,
            say: "Hàng tám: một, tám, hai tám, năm sáu, bảy mươi, năm sáu, hai tám, tám, một. Hàng chín: một, chín, ba sáu, tám tư, một trăm hai sáu, lặp lại đối xứng. Mẹo kiểm tra: tổng các số của hàng n phải bằng hai mũ n. Hàng tám cộng lại được hai trăm năm mươi sáu, hàng chín được năm trăm mười hai." }
        ]},
        { title: "Công cụ cho Cách 2, 3, 4", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Cách 2 — truy hồi (Toán 11)</span></div>$$\begin{aligned}\cos(n+1)x&=2c\cos nx\\&\quad-\cos(n-1)x\end{aligned}$$$$\begin{aligned}\sin(n+1)x&=2c\sin nx\\&\quad-\sin(n-1)x\end{aligned}$$<div class="callout">Từ công thức cộng: cộng $\cos(nx+x)$ với $\cos(nx-x)$.</div>`,
            say: "Cho cách hai. Công thức cộng cho cos của n x cộng x và cos của n x trừ x. Cộng hai công thức lại, phần sin triệt tiêu, còn hai cos x nhân cos n x. Vậy cos của n cộng một x bằng hai c nhân cos n x trừ cos của n trừ một x. Công thức cho sin có dạng y hệt." },
          { html: R`<div class="box def"><span class="lbl">Cách 3 — nhân đôi, nhân ba</span></div>$$\cos2a=2\cos^2a-1$$$$\sin2a=2\sin a\cos a$$$$\sin3a=3\sin a-4\sin^3a$$$$\cos3a=4\cos^3a-3\cos a$$`,
            say: "Cho cách ba, các công thức góc nhân đôi và nhân ba. Cos hai a bằng hai cos bình a trừ một. Sin hai a bằng hai sin a cos a. Sin ba a bằng ba sin a trừ bốn sin mũ ba a. Cos ba a bằng bốn cos mũ ba a trừ ba cos a. Với a có thể là x, bốn x hay ba x đều được." },
          { html: R`<div class="box thm"><span class="lbl">Cách 4 — Ch. II §2.6, Ch. IV §1.2</span></div>$$Q=\begin{pmatrix}c&-s\\s&c\end{pmatrix}$$$$Q^n=\begin{pmatrix}\cos nx&-\sin nx\\\sin nx&\cos nx\end{pmatrix}$$<div class="callout">Quay $n$ lần góc $x$ = quay một góc $nx$.</div>`,
            say: "Cho cách bốn. Ma trận quay góc x có hai cột là c, s và trừ s, c, là phép biến đổi hình học ở chương bốn. Quay liên tiếp n lần cùng góc x tương đương quay một lần góc n x. Nên lũy thừa n của ma trận ấy, theo chương hai, chứa cos n x và sin n x ngay ở cột đầu." }
        ]}
      ]},

      /* ================= CÁCH 1 — cos5x ================= */
      { sec: "Cách 1 — de Moivre + Newton", title: "Một khuôn cho cả bốn câu (≈ 5 phút)", scenes: [
        { title: "Câu 1: cos 5x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cos 5x</span>Khai triển $(c+is)^5$ rồi lấy <b>phần thực</b>.</div>`,
            say: "Cách một, de Moivre kết hợp nhị thức Newton. Câu một là cos năm x. Em hãy dừng video và thử làm theo cách này trước. Viết c cộng i s tất cả mũ năm theo hàng năm của Pascal, rồi chỉ giữ lại phần thực, tức các số hạng có s mũ chẵn.", wait: 75 },
          { html: R`$$(c+is)^5=c^5+5c^4(is)$$$$\quad+10c^3(is)^2+10c^2(is)^3$$$$\quad+5c(is)^4+(is)^5$$`,
            say: "Khai triển theo hàng năm: một, năm, mười, mười, năm, một. Số mũ của c giảm từ năm về không, số mũ của i s tăng từ không đến năm. Có đúng sáu số hạng. Em viết đủ cả sáu, đừng vội bỏ số hạng nào." },
          { html: R`<div class="step"><b class="n">1</b><span>Phần thực: $k=0,2,4$, dấu $+,-,+$.</span></div>$$\cos5x=c^5-10c^3s^2$$$$\quad+5cs^4$$`,
            say: "Phần thực gồm k bằng không, hai, bốn. Số hạng k bằng không là c mũ năm. Số hạng k bằng hai có i bình phương bằng âm một, thành âm mười c mũ ba s bình phương. Số hạng k bằng bốn có i mũ bốn bằng một, thành cộng năm c s mũ bốn. Vậy đó là cos năm x." },
          { html: R`<div class="box ex"><span class="lbl">Thử $x=\frac\pi4$</span>$c=s=\frac{\sqrt2}{2}$:<br>$\dfrac{1-10+5}{(\sqrt2)^5}=-\dfrac{\sqrt2}{2}$<br>$\cos\dfrac{5\pi}4=-\dfrac{\sqrt2}{2}$ ✔</div>`,
            say: "Thử với x bằng pi phần bốn, khi đó c bằng s. Các số hạng đều có dạng một trên căn hai mũ năm, nên cộng hệ số: một trừ mười cộng năm bằng âm bốn. Âm bốn chia bốn căn hai là âm một trên căn hai. Còn cos năm pi phần bốn cũng bằng âm căn hai phần hai. Khớp." }
        ]},
        { title: "Câu 2: cos 8x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cos 8x</span>Chỉ cần các số hạng $k$ chẵn của $(c+is)^8$.</div>`,
            say: "Câu hai, cos tám x. Em hãy dừng video và thử làm theo cách này trước. Vì chỉ cần phần thực, em không cần viết cả chín số hạng: chỉ lấy k bằng không, hai, bốn, sáu, tám với hệ số hàng tám.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Hàng 8, vị trí chẵn: $1,28,70,28,1$</span></div><div class="step"><b class="n">2</b><span>Dấu: $+,-,+,-,+$</span></div>$$\begin{aligned}\cos8x&=c^8-28c^6s^2\\&\quad+70c^4s^4\\&\quad-28c^2s^6+s^8\end{aligned}$$`,
            say: "Hàng tám ở các vị trí chẵn là một, hai mươi tám, bảy mươi, hai mươi tám, một. Dấu đan nhau cộng, trừ, cộng, trừ, cộng. Vậy cos tám x bằng c mũ tám, trừ hai tám c mũ sáu s bình, cộng bảy mươi c mũ bốn s mũ bốn, trừ hai tám c bình s mũ sáu, cộng s mũ tám." },
          { html: R`<div class="box ex"><span class="lbl">Thử $x=\frac\pi4$</span></div>$$\frac{1-28+70-28+1}{16}$$$$=\frac{16}{16}=1=\cos2\pi$$`,
            say: "Thử x bằng pi phần bốn. Mỗi số hạng là một phần mười sáu nhân hệ số, vì c mũ tám bằng một phần mười sáu. Cộng hệ số: một trừ hai tám cộng bảy mươi trừ hai tám cộng một bằng mười sáu. Chia mười sáu được một, đúng bằng cos hai pi. Đáng tin rồi." }
        ]},
        { title: "Câu 3: sin 6x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — sin 6x</span>Lấy <b>phần ảo</b>: $k=1,3,5$ của $(c+is)^6$.</div>`,
            say: "Câu ba, sin sáu x. Đổi sang phần ảo. Em hãy dừng video và thử làm theo cách này trước. Với sin, em chỉ lấy các số hạng có k lẻ, tức k bằng một, ba, năm, rồi bỏ chữ i đi.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Hàng 6, vị trí lẻ: $6,20,6$</span></div>$$6c^5(is)=6i\,c^5s$$$$20c^3(is)^3=-20i\,c^3s^3$$$$6c(is)^5=6i\,cs^5$$`,
            say: "Hàng sáu là một, sáu, mười lăm, hai mươi, mười lăm, sáu, một. Các vị trí lẻ là sáu, hai mươi, sáu. Số hạng k bằng một là sáu i c mũ năm s. Số hạng k bằng ba có i mũ ba bằng âm i, là trừ hai mươi i c mũ ba s mũ ba. Số hạng k bằng năm có i mũ năm bằng i, là sáu i c s mũ năm." },
          { html: R`<div class="step"><b class="n">2</b><span>Bỏ $i$, giữ hệ số thực:</span></div>$$\sin6x=6c^5s-20c^3s^3$$$$\quad+6cs^5$$<div class="box ex"><span class="lbl">Thử $x=\frac\pi4$</span>$\dfrac{6-20+6}{8}=-1=\sin\dfrac{3\pi}2$ ✔</div>`,
            say: "Phần ảo là hệ số đứng cạnh i, nên bỏ chữ i: sin sáu x bằng sáu c mũ năm s, trừ hai mươi c mũ ba s mũ ba, cộng sáu c s mũ năm. Thử x bằng pi phần bốn: sáu trừ hai mươi cộng sáu bằng âm tám, chia cho căn hai mũ sáu bằng tám, được âm một, đúng bằng sin ba pi phần hai." }
        ]},
        { title: "Câu 4: sin 9x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — sin 9x</span>Hàng 9, các vị trí $k=1,3,5,7,9$.</div>`,
            say: "Câu bốn, sin chín x. Em hãy dừng video và thử làm theo cách này trước. Đây là câu dài nhất, nhưng vẫn cùng một khuôn: hàng chín của Pascal, lấy các vị trí lẻ, dấu xen kẽ bắt đầu bằng dấu cộng.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Vị trí lẻ của hàng 9:</span></div>$$9,\ 84,\ 126,\ 36,\ 1$$<div class="step"><b class="n">2</b><span>Dấu $i^k/i$: $+,-,+,-,+$</span></div>`,
            say: "Hàng chín là một, chín, ba sáu, tám tư, một hai sáu, một hai sáu, tám tư, ba sáu, chín, một. Vị trí một, ba, năm, bảy, chín lần lượt là chín, tám mươi tư, một trăm hai mươi sáu, ba mươi sáu, một. Dấu tương ứng là cộng, trừ, cộng, trừ, cộng, vì i mũ k chia i lặp theo một, trừ một." },
          { html: R`$$\begin{aligned}\sin9x&=9c^8s-84c^6s^3\\&\quad+126c^4s^5\\&\quad-36c^2s^7+s^9\end{aligned}$$<div class="box ex"><span class="lbl">Thử $x=\frac\pi2$</span>$c=0$, $s=1$: $\sin9x=1=\sin\frac{9\pi}2$ ✔</div>`,
            say: "Viết ra: sin chín x bằng chín c mũ tám s, trừ tám mươi tư c mũ sáu s mũ ba, cộng một trăm hai sáu c mũ bốn s mũ năm, trừ ba mươi sáu c bình s mũ bảy, cộng s mũ chín. Thử x bằng pi phần hai: c bằng không, s bằng một, chỉ còn s mũ chín bằng một, đúng bằng sin chín pi phần hai." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Truy hồi", title: "Đa thức theo cos x (≈ 4 phút cho cos 5x)", scenes: [
        { title: "Tính lần lượt cos 2x đến cos 5x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Dùng $\cos(n+1)x=2c\cos nx-\cos(n-1)x$, bắt đầu từ $\cos0=1$, $\cos x=c$, tính đến $\cos5x$.</div>`,
            say: "Cách hai: truy hồi. Em hãy dừng video và thử làm theo cách này trước. Bắt đầu với cos không x bằng một và cos một x bằng c, rồi lần lượt tính cos hai x, ba x, bốn x, năm x. Kết quả chỉ chứa c.", wait: 75 },
          { html: R`$$\cos2x=2c^2-1$$$$\cos3x=2c(2c^2-1)-c$$$$\cos3x=4c^3-3c$$`,
            say: "Cos hai x bằng hai c nhân cos x trừ cos không x, tức hai c bình trừ một. Cos ba x bằng hai c nhân cos hai x trừ cos x: hai c nhân hai c bình trừ một, rồi trừ c, được bốn c mũ ba trừ ba c. Em nhận ra công thức góc nhân ba chưa. Cứ thế nhân rồi trừ." },
          { html: R`$$\cos4x=2c(4c^3-3c)-(2c^2-1)$$$$\cos4x=8c^4-8c^2+1$$$$\cos5x=16c^5-20c^3+5c$$`,
            say: "Cos bốn x bằng hai c nhân cos ba x trừ cos hai x, được tám c mũ bốn trừ tám c bình cộng một. Cos năm x bằng hai c nhân cos bốn x trừ cos ba x: mười sáu c mũ năm trừ mười sáu c mũ ba cộng hai c, trừ tiếp bốn c mũ ba cộng ba c, còn mười sáu c mũ năm trừ hai mươi c mũ ba cộng năm c." },
          { html: R`<div class="box ex"><span class="lbl">Đối chiếu Cách 1</span>Thay $s^2=1-c^2$ vào<br>$c^5-10c^3s^2+5cs^4$<br>cũng ra $16c^5-20c^3+5c$ ✔</div>`,
            say: "Kết quả nhìn khác cách một nhưng bằng nhau. Nếu thay s bình bằng một trừ c bình vào công thức của cách một: c mũ năm trừ mười c mũ ba nhân một trừ c bình, cộng năm c nhân một trừ c bình tất cả bình phương, thu gọn ra đúng mười sáu c mũ năm trừ hai mươi c mũ ba cộng năm c." }
        ]},
        { title: "Đi tiếp đến cos 8x và các sin", kind: "practice", steps: [
          { html: R`$$\cos6x=32c^6-48c^4$$$$\quad+18c^2-1$$$$\cos7x=64c^7-112c^5$$$$\quad+56c^3-7c$$`,
            say: "Đi tiếp để lên tám x. Cos sáu x bằng hai c nhân cos năm x trừ cos bốn x, ra ba hai c mũ sáu trừ bốn tám c mũ bốn cộng mười tám c bình trừ một. Cos bảy x bằng hai c nhân cos sáu x trừ cos năm x, ra sáu tư c mũ bảy trừ một trăm mười hai c mũ năm cộng năm sáu c mũ ba trừ bảy c." },
          { html: R`$$\begin{aligned}\cos8x&=128c^8-256c^6\\&\quad+160c^4\\&\quad-32c^2+1\end{aligned}$$<div class="box ex"><span class="lbl">Thử $x=0$</span>$128-256+160-32+1=1$ ✔</div>`,
            say: "Cos tám x bằng hai c nhân cos bảy x trừ cos sáu x, được một trăm hai tám c mũ tám, trừ hai trăm năm sáu c mũ sáu, cộng một trăm sáu mươi c mũ bốn, trừ ba mươi hai c bình, cộng một. Thử x bằng không: cộng các hệ số phải ra một, và đúng là một." },
          { html: R`<div class="box def"><span class="lbl">Sin: $\sin nx=s\cdot P(c)$</span></div>$$\sin2x=2cs$$$$\sin6x=s(32c^5-32c^3+6c)$$`,
            say: "Với sin cũng truy hồi cùng công thức, bắt đầu từ sin không bằng không và sin x bằng s. Sin hai x bằng hai c s. Lần lượt tính đến sin sáu x được s nhân ba hai c mũ năm trừ ba hai c mũ ba cộng sáu c. Thay s bình bằng một trừ c bình vào cách một cũng ra đúng kết quả này." },
          { html: R`$$\begin{aligned}\sin9x=s\,(&256c^8-448c^6\\&+240c^4\\&-40c^2+1)\end{aligned}$$<div class="callout">Cách 2 phải đi đủ mọi bậc: chậm với $n$ lớn.</div>`,
            say: "Đi tiếp đến sin chín x thì được s nhân hai trăm năm sáu c mũ tám trừ bốn trăm bốn tám c mũ sáu cộng hai trăm bốn mươi c mũ bốn trừ bốn mươi c bình cộng một. Thử x bằng không: sin chín x bằng không vì s bằng không. Nhược điểm rõ ràng: phải đi qua mọi bậc trung gian." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Nhân đôi, nhân ba", title: "Nhảy bậc bằng công thức lớp 11 (≈ 2 phút mỗi câu)", scenes: [
        { title: "cos 8x và sin 6x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Dùng $8x=2\cdot4x$, $6x=2\cdot3x$, $9x=3\cdot3x$.</div>`,
            say: "Cách ba: công thức góc nhân đôi và nhân ba. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: tám x bằng hai lần bốn x, sáu x bằng hai lần ba x, chín x bằng ba lần ba x. Nhảy bậc nhanh hơn truy hồi.", wait: 60 },
          { html: R`$$\cos8x=2\cos^24x-1$$$$\cos4x=8c^4-8c^2+1$$$$\cos8x=2(8c^4-8c^2+1)^2-1$$`,
            say: "Cos tám x bằng hai cos bình bốn x trừ một. Mà cos bốn x đã biết là tám c mũ bốn trừ tám c bình cộng một, cũng có thể suy ra bằng cách nhân đôi hai lần. Thế vào: cos tám x bằng hai nhân bình phương của biểu thức đó, trừ một. Đó đã là đáp số, có thể để nguyên hoặc khai triển." },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển bình phương:</span></div>$$64c^8-128c^6+80c^4$$$$\quad-16c^2+1$$<div class="step"><b class="n">2</b><span>Nhân 2, trừ 1:</span></div>$$128c^8-256c^6+160c^4-32c^2+1$$`,
            say: "Bình phương tám c mũ bốn trừ tám c bình cộng một được sáu tư c mũ tám trừ một trăm hai tám c mũ sáu cộng tám mươi c mũ bốn trừ mười sáu c bình cộng một. Nhân hai rồi trừ một: một trăm hai tám, trừ hai trăm năm sáu, một trăm sáu mươi, trừ ba hai, cộng một. Đúng y cách hai." },
          { html: R`$$\sin6x=2\sin3x\cos3x$$$$=2(3s-4s^3)$$$$\quad\cdot(4c^3-3c)$$`,
            say: "Sin sáu x bằng hai sin ba x cos ba x. Dùng công thức góc nhân ba cho cả hai: sin ba x bằng ba s trừ bốn s mũ ba, cos ba x bằng bốn c mũ ba trừ ba c. Vậy sin sáu x bằng hai nhân tích của hai ngoặc đó. Gọn và khó sai, chỉ ba dòng." }
        ]},
        { title: "sin 9x và cos 5x", kind: "practice", steps: [
          { html: R`$$\sin9x=3\sin3x-4\sin^33x$$$$\sin3x=3s-4s^3$$$$\sin9x=3(3s-4s^3)$$$$\quad-4(3s-4s^3)^3$$`,
            say: "Sin chín x là sin ba lần của ba x, nên bằng ba sin ba x trừ bốn sin mũ ba của ba x. Mà sin ba x bằng ba s trừ bốn s mũ ba. Thế vào ta có ngay đáp số chỉ theo s, rất đẹp: ba nhân ngoặc trừ bốn nhân ngoặc mũ ba." },
          { html: R`<div class="step"><b class="n">1</b><span>$(3s-4s^3)^3$</span></div>$$=27s^3-108s^5+144s^7$$$$\quad-64s^9$$<div class="step"><b class="n">2</b><span>Gộp lại:</span></div>$$\begin{aligned}\sin9x&=9s-120s^3\\&\quad+432s^5-576s^7\\&\quad+256s^9\end{aligned}$$`,
            say: "Khai triển lập phương: hai bảy s mũ ba trừ một trăm lẻ tám s mũ năm cộng một trăm bốn tư s mũ bảy trừ sáu tư s mũ chín. Nhân với âm bốn rồi cộng chín s trừ mười hai s mũ ba: chín s, trừ một trăm hai mươi s mũ ba, cộng bốn trăm ba hai s mũ năm, trừ năm trăm bảy sáu s mũ bảy, cộng hai trăm năm sáu s mũ chín." },
          { html: R`<div class="box ex"><span class="lbl">Thử $x=\frac\pi2$</span>$s=1$: $9-120+432-576+256=1$ ✔</div><div class="box def"><span class="lbl">cos 5x: $5x=3x+2x$</span>$\cos3x\cos2x-\sin3x\sin2x$<br>cũng ra $16c^5-20c^3+5c$.</div>`,
            say: "Thử x bằng pi phần hai: s bằng một, cộng hệ số được một, đúng sin chín pi phần hai. Với cos năm x, không có công thức nhân năm, ta tách năm x thành ba x cộng hai x: cos ba x nhân cos hai x trừ sin ba x nhân sin hai x, rồi thế các công thức lên, cũng ra mười sáu c mũ năm trừ hai mươi c mũ ba cộng năm c." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Ma trận quay", title: "de Moivre viết bằng ma trận (≈ 5 phút)", scenes: [
        { title: "Bình phương liên tiếp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Tính $Q^2$, rồi $Q^4=(Q^2)^2$. Chỉ cần <b>cột đầu</b>.</div>`,
            say: "Cách bốn: ma trận quay. Em hãy dừng video và thử làm theo cách này trước. Tính Q bình phương, rồi Q mũ bốn bằng bình phương của Q bình. Ma trận quay chỉ cần giữ cột đầu, gồm cos và sin, vì cột kia suy ra ngay.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cột đầu của $Q^2$:</span></div>$$\cos2x=c^2-s^2$$$$\sin2x=2cs$$<div class="callout">Nhân hàng với cột, Ch. II §2.3.</div>`,
            say: "Nhân Q với Q theo quy tắc hàng nhân cột của chương hai. Phần tử đầu cột một là c nhân c cộng trừ s nhân s, tức c bình trừ s bình. Phần tử dưới là s nhân c cộng c nhân s, tức hai c s. Đó chính là cos hai x và sin hai x quen thuộc." },
          { html: R`<div class="step"><b class="n">2</b><span>$Q^4=Q^2\cdot Q^2$:</span></div>$$C_4=c^4-6c^2s^2+s^4$$$$S_4=4c^3s-4cs^3$$`,
            say: "Gọi C bốn và S bốn là cột đầu của Q mũ bốn. C bốn bằng C hai bình trừ S hai bình, tức c bình trừ s bình tất cả bình, trừ bốn c bình s bình, được c mũ bốn trừ sáu c bình s bình cộng s mũ bốn. S bốn bằng hai C hai S hai, được bốn c mũ ba s trừ bốn c s mũ ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$Q^5=Q^4Q$, $Q^6=Q^4Q^2$:</span></div>$$\cos5x=C_4c-S_4s$$$$\sin6x=S_4(c^2-s^2)$$$$\quad+C_4\cdot2cs$$`,
            say: "Muốn cos năm x, nhân Q mũ bốn với Q: cos năm x bằng C bốn nhân c trừ S bốn nhân s, khai triển ra c mũ năm trừ mười c mũ ba s bình cộng năm c s mũ bốn. Muốn sin sáu x, nhân Q mũ bốn với Q bình: sin sáu x bằng S bốn nhân C hai cộng C bốn nhân S hai, ra đúng cách một." },
          { html: R`<div class="step"><b class="n">4</b><span>$Q^8=(Q^4)^2$, $Q^9=Q^8Q$:</span></div>$$\cos8x=C_4^2-S_4^2$$$$\sin8x=2S_4C_4$$$$\sin9x=\sin8x\cdot c+\cos8x\cdot s$$`,
            say: "Cos tám x bằng C bốn bình trừ S bốn bình, khai triển ra đúng năm số hạng như cách một. Sin tám x bằng hai S bốn C bốn. Cuối cùng sin chín x, nhân Q mũ tám với Q, bằng sin tám x nhân c cộng cos tám x nhân s, ra đúng chín c mũ tám s và các số hạng sau." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. de Moivre</td><td>0</td><td>5 phút<br>cả bài</td><td>mặc định</td></tr><tr><td>2. Truy hồi</td><td>Toán 11</td><td>4 phút<br>cos 5x</td><td>chỉ cần $c$</td></tr><tr><td>3. Nhân đôi, ba</td><td>Toán 11</td><td>2 phút<br>mỗi câu</td><td>kiểm tra</td></tr><tr><td>4. Ma trận</td><td>II, IV</td><td>5 phút</td><td>hiểu sâu</td></tr></table>`,
            say: "Chọn cách nào? De Moivre kết hợp Newton mất khoảng năm phút cho cả bốn câu, là lựa chọn mặc định. Truy hồi mất bốn phút chỉ cho cos năm x, càng lên bậc cao càng lâu. Nhân đôi, nhân ba khoảng hai phút mỗi câu, hợp để kiểm tra. Ma trận quay đẹp về ý tưởng nhưng tính lâu." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Một khuôn cho mọi $n$: viết đúng hàng Pascal, chọn mũ chẵn (cos) hoặc lẻ (sin), dấu $+,-,+$.</div><div class="callout">Cách 3 để kiểm $\cos8x$, $\sin6x$.</div>`,
            say: "Với bài này, chọn cách một. Quy tắc chung cho mọi bài tương tự: góc n x thì viết hàng n của Pascal, lấy vị trí chẵn cho cos, vị trí lẻ cho sin, dấu xen kẽ bắt đầu bằng cộng. Nếu còn thời gian, dùng công thức góc nhân đôi để kiểm tra cos tám x và sin sáu x." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Nhớ vị trí</span>$\cos$: hệ số vị trí $0,2,4,\dots$<br>$\sin$: hệ số vị trí $1,3,5,\dots$<br>Cả hai bắt đầu bằng dấu $+$.</div><div class="callout">Tổng mũ của $c$ và $s$ luôn bằng $n$.</div>`,
            say: "Mẹo thứ nhất: cos lấy hệ số ở vị trí chẵn, sin lấy vị trí lẻ, cả hai đều bắt đầu bằng dấu cộng rồi đổi dấu liên tiếp. Mẹo thứ hai: trong mỗi số hạng, tổng số mũ của c và s luôn bằng n, thiếu hay thừa một đơn vị là em viết sai chỗ đó." },
          { html: R`<table class="mini"><tr><th>Thử</th><th>$c,s$</th><th>Kết quả</th></tr><tr><td>$x=0$</td><td>1, 0</td><td>cos = 1<br>sin = 0</td></tr><tr><td>$x=\frac\pi2$</td><td>0, 1</td><td>chỉ còn<br>số hạng $s^n$</td></tr><tr><td>$x=\frac\pi4$</td><td>bằng nhau</td><td>cộng hệ số</td></tr></table>`,
            say: "Ba phép thử cực nhanh. Tại x bằng không, c bằng một và s bằng không, nên công thức cos phải ra một và sin phải ra không. Tại x bằng pi phần hai, chỉ còn số hạng chứa toàn s. Tại x bằng pi phần bốn, c bằng s, nên chỉ cần cộng các hệ số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Đừng quên $i^2=-1$ khi đổi dấu.<br>• Sin phải bỏ chữ $i$.<br>• Đừng ép hết sang $\cos x$ nếu đề không yêu cầu.<br>• Kết quả hai cách nhìn khác nhau nhưng bằng nhau qua $s^2=1-c^2$.</div>`,
            say: "Bốn bẫy. Một: quên i bình phương bằng âm một, dấu sẽ sai. Hai: phần ảo là hệ số của i, không để chữ i trong đáp số sin. Ba: đề chỉ yêu cầu qua cos x và sin x, không cần đổi hết sang cos x. Bốn: đáp số hai cách trông khác nhau, đừng vội kết luận sai, hãy thay s bình bằng một trừ c bình để đối chiếu." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $\cos nx+i\sin nx=(c+is)^n$.<br>② Hàng Pascal cho hệ số.<br>③ Chẵn ⇒ cos, lẻ ⇒ sin, dấu đan.<br>④ Thử $x=0,\frac\pi4,\frac\pi2$.</div>`,
            say: "Tổng kết. Một: góc bội thì viết c cộng i s mũ n. Hai: hệ số lấy từ tam giác Pascal. Ba: số mũ chẵn của s cho cos, số mũ lẻ cho sin, dấu đan cộng trừ. Bốn: kiểm tra nhanh bằng ba giá trị của x, mỗi phép chỉ vài giây." },
          { html: R`$$\cos5x=c^5-10c^3s^2+5cs^4$$$$\begin{aligned}\cos8x&=c^8-28c^6s^2\\&\quad+70c^4s^4-28c^2s^6\\&\quad+s^8\end{aligned}$$`,
            say: "Đáp số câu một: cos năm x bằng c mũ năm trừ mười c mũ ba s bình cộng năm c s mũ bốn. Câu hai: cos tám x bằng c mũ tám trừ hai tám c mũ sáu s bình cộng bảy mươi c mũ bốn s mũ bốn trừ hai tám c bình s mũ sáu cộng s mũ tám." },
          { html: R`$$\sin6x=6c^5s-20c^3s^3$$$$\quad+6cs^5$$$$\begin{aligned}\sin9x&=9c^8s-84c^6s^3\\&\quad+126c^4s^5\\&\quad-36c^2s^7+s^9\end{aligned}$$`,
            say: "Câu ba: sin sáu x bằng sáu c mũ năm s trừ hai mươi c mũ ba s mũ ba cộng sáu c s mũ năm. Câu bốn: sin chín x bằng chín c mũ tám s trừ tám tư c mũ sáu s mũ ba cộng một trăm hai sáu c mũ bốn s mũ năm trừ ba sáu c bình s mũ bảy cộng s mũ chín. Cảm ơn em đã xem, chúc em thi tốt." }
        ]}
      ]}
    ]
  };
})();
