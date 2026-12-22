/* Video giải bài — Chương 0, d5: Dạng 5 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d5"] = {
    id: "g-d5", title: "Dạng 5 — Góc bội và hạ bậc: hai chiều biến đổi lượng giác bằng số phức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề ví dụ mẫu", kind: "hook", steps: [
          { html: R`<h3>Dạng 5 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Hạ bậc $\sin^3x$.</div>`,
            say: "Chào em. Đây là video về dạng năm của chương không: biểu diễn cos n x, sin n x và hạ bậc sin mũ n, cos mũ n. Ví dụ mẫu rất ngắn: hạ bậc sin mũ ba x. Nghĩa là viết sin mũ ba x thành tổng của các sin góc bội, không còn lũy thừa nào." },
          { html: R`<div class="chips"><span class="chip c1">Cho: lũy thừa $\sin^3x$</span><span class="chip c2">Cần: tổng $\sin kx$</span></div><div class="callout">Video dạy <b>cả dạng</b> với <b>hai chiều</b>:<br>① góc bội ⇒ lũy thừa<br>② lũy thừa ⇒ góc bội</div>`,
            say: "Thầy gạch chân hai điều. Đề cho một lũy thừa, và yêu cầu đổi sang các góc bội. Nhưng video này không chỉ giải một câu. Thầy dạy cả dạng, gồm hai chiều ngược nhau: chiều một, từ góc bội ra lũy thừa; chiều hai, từ lũy thừa ra góc bội. Mỗi lúc thầy sẽ nói rõ mình đang đi chiều nào, kèm thêm hai ví dụ phụ để em quen tay." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Phân biệt hai chiều", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Chiều 1: góc bội ⇒ lũy thừa</span>Cho $\cos nx,\ \sin nx$<br>Cần: viết theo $\cos x,\ \sin x$<br>Công cụ: <b>de Moivre + Newton</b> (Bài 4)</div>`,
            say: "Chiều một. Đề cho cos n x hoặc sin n x, tức là góc đã nhân lên n lần, và hỏi viết theo cos x, sin x. Ví dụ cos ba x bằng gì theo cos x. Công cụ chính là công thức de Moivre rồi khai triển nhị thức Newton. Bài bốn của giáo trình thuộc chiều này." },
          { html: R`<div class="box def"><span class="lbl">Chiều 2: lũy thừa ⇒ góc bội</span>Cho $\sin^nx,\ \cos^nx$<br>Cần: viết theo $\cos kx,\ \sin kx$<br>Công cụ: <b>công thức Euler</b> (Bài 5)</div>`,
            say: "Chiều hai, còn gọi là hạ bậc. Đề cho sin mũ n hoặc cos mũ n và hỏi viết thành tổng các cos k x, sin k x. Công cụ chính là công thức Euler. Bài năm của giáo trình thuộc chiều này, và ví dụ sin mũ ba x hôm nay chính là câu đầu của bài năm." },
          { html: R`<div class="callout">Mẹo nhận chiều: nhìn <b>chỗ đặt số $n$</b>.</div><div class="chips"><span class="chip c1">$n$ trong góc: $\cos nx$ ⇒ Chiều 1</span><span class="chip c2">$n$ ở số mũ: $\cos^nx$ ⇒ Chiều 2</span></div>`,
            say: "Mẹo nhận chiều cực nhanh: nhìn xem số n nằm ở đâu. Nếu n nằm trong góc, như cos n x, thì đề muốn đổi thành lũy thừa, tức chiều một. Nếu n nằm ở số mũ, như cos mũ n của x, thì đề muốn hạ bậc, tức chiều hai. Ví dụ của ta có số mũ ba, nên đang ở chiều hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Euler + Newton — Ch. 0 §2.4</span></div><div class="chips"><span class="chip c2">Cách 2: góc nhân ba — Toán 11</span></div><div class="chips"><span class="chip c3">Cách 3: hệ số bất định — Ch. II §3.5 · Ch. V §4.2</span></div>`,
            say: "Với sin mũ ba x, có ba cách. Cách một, công thức Euler cộng nhị thức Newton, chương không mục hai chấm bốn, là cách tổng quát. Cách hai, dùng công thức góc nhân ba của lớp mười một, rất nhanh. Cách ba, đặt hệ số chưa biết rồi giải hệ, dùng chương hai và chương năm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "de Moivre, Euler, Newton", scenes: [
        { title: "Công thức de Moivre và công thức Euler", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.4 — de Moivre (cho Chiều 1)</span>Với $r=1$:</div>$$(\cos x+i\sin x)^n$$$$=\cos nx+i\sin nx$$`,
            say: "Lý thuyết thứ nhất, chương không mục hai chấm bốn, công thức de Moivre. Một số phức có modul bằng một, góc x, lũy thừa n thì góc được nhân n lần. Tức là cos x cộng i sin x, tất cả mũ n, bằng cos n x cộng i sin n x. Đọc từ phải sang trái, góc bội được viết thành một lũy thừa." },
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §2.4 — Euler (cho Chiều 2)</span></div>$$e^{ix}=\cos x+i\sin x$$$$e^{-ix}=\cos x-i\sin x$$`,
            say: "Lý thuyết thứ hai, công thức Euler, cũng ở mục hai chấm bốn. e mũ i x là cách viết gọn của cos x cộng i sin x. Thay x bằng âm x, vì cos là hàm chẵn còn sin là hàm lẻ, ta được e mũ âm i x bằng cos x trừ i sin x. Hai số này là hai số phức liên hợp." },
          { html: R`<div class="step"><b class="n">1</b><span>Cộng hai công thức: $i\sin x$ triệt tiêu</span></div>$$\cos x=\frac{e^{ix}+e^{-ix}}{2}$$<div class="step"><b class="n">2</b><span>Trừ hai công thức: $\cos x$ triệt tiêu</span></div>$$\sin x=\frac{e^{ix}-e^{-ix}}{2i}$$`,
            say: "Từ hai công thức đó ta rút ra cos và sin. Cộng vế theo vế thì i sin x triệt tiêu, còn hai cos x, nên cos x bằng tổng hai số mũ chia hai. Trừ vế theo vế thì cos x triệt tiêu, còn hai i sin x, nên sin x bằng hiệu hai số mũ chia cho hai i. Chú ý mẫu của sin có chữ i." },
          { html: R`<div class="box thm"><span class="lbl">Ghép cặp (đọc ngược lại)</span></div>$$e^{ikx}+e^{-ikx}=2\cos kx$$$$e^{ikx}-e^{-ikx}=2i\sin kx$$`,
            say: "Thay x bằng k x trong hai công thức vừa rồi, ta được cặp công thức ghép. Tổng e mũ i k x và e mũ âm i k x bằng hai cos k x. Hiệu của chúng bằng hai i sin k x. Đây là chìa khóa của chiều hai: khai triển xong thì ghép hai số hạng đối xứng lại để ra một góc bội." }
        ]},
        { title: "Tam giác Pascal hiện dần", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Toán 10 — nhị thức Newton</span></div>$$(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k$$<div class="callout">Hệ số đọc từ <b>tam giác Pascal</b>.</div>`,
            say: "Lý thuyết thứ ba, nhị thức Newton của lớp mười. a cộng b tất cả mũ n bằng tổng của các số hạng: hệ số tổ hợp chập k của n, nhân a mũ n trừ k, nhân b mũ k, với k chạy từ không đến n. Các hệ số tổ hợp ấy ta không cần tính bằng công thức, mà đọc từ tam giác Pascal." },
          { html: R`<div style="text-align:center;font-size:1.15em">$n=0$: 1<br>$n=1$: 1 &nbsp; 1<br>$n=2$: 1 &nbsp; 2 &nbsp; 1</div><div class="callout">Mỗi số $=$ tổng hai số ngay trên nó; hai đầu luôn là 1.</div>`,
            say: "Xây tam giác Pascal từng hàng. Hàng không chỉ có một số một. Hàng một là một, một. Hàng hai là một, hai, một. Quy tắc: hai đầu mỗi hàng luôn là một, mỗi số ở giữa bằng tổng hai số đứng ngay trên nó. Số hai ở hàng hai chính là một cộng một." },
          { html: R`<div style="text-align:center;font-size:1.15em">$n=2$: 1 &nbsp; 2 &nbsp; 1<br>$n=3$: <b>1 &nbsp; 3 &nbsp; 3 &nbsp; 1</b></div><div class="callout">$3=1+2$ và $3=2+1$. Ta cần hàng 3 cho cả hai chiều.</div>`,
            say: "Hàng ba: hai đầu là một, giữa là một cộng hai bằng ba, và hai cộng một bằng ba. Vậy hàng ba là một, ba, ba, một. Đây đúng là hằng đẳng thức lập phương của tổng em học ở lớp tám. Cả ví dụ chính và hai ví dụ phụ hôm nay đều dùng hàng ba." },
          { html: R`<div class="box def"><span class="lbl">Lũy thừa của $i$ — chu kỳ 4</span></div>$$i^0=1$$$$i^1=i$$$$i^2=-1$$$$i^3=-i$$<div class="callout">$i^4=1$ rồi lặp lại.</div>`,
            say: "Lý thuyết thứ tư, lũy thừa của i. i mũ không bằng một. i mũ một bằng i. i bình phương bằng âm một. i mũ ba bằng i bình phương nhân i, tức âm i. i mũ bốn lại bằng một, rồi chu kỳ lặp lại. Nhớ chu kỳ này em sẽ hiểu vì sao các dấu cộng trừ xen kẽ nhau." }
        ]},
        { title: "Các bước chung của dạng", kind: "concept", steps: [
          { html: R`<div class="box sum"><span class="lbl">Chiều 1: góc bội ⇒ lũy thừa</span>① Viết $(c+is)^n$ với $c=\cos x$, $s=\sin x$.<br>② Khai triển Newton.<br>③ $\cos nx=$ phần thực, $\sin nx=$ phần ảo.</div>`,
            say: "Tóm lại thành quy trình. Chiều một, ba bước. Bước một, đặt c là cos x, s là sin x, viết c cộng i s tất cả mũ n. Bước hai, khai triển bằng nhị thức Newton. Bước ba, gom phần thực thì được cos n x, gom phần ảo thì được sin n x. Đó là vì hai số phức bằng nhau khi phần thực và phần ảo bằng nhau, mục hai chấm một." },
          { html: R`<div class="box sum"><span class="lbl">Chiều 2: lũy thừa ⇒ góc bội</span>① Thay $\cos x$ hoặc $\sin x$ bằng Euler.<br>② Khai triển Newton.<br>③ Ghép $e^{ikx}$ với $e^{-ikx}$ thành $2\cos kx$ hoặc $2i\sin kx$.</div>`,
            say: "Chiều hai cũng ba bước. Bước một, thay sin x hoặc cos x bằng công thức Euler. Bước hai, khai triển nhị thức Newton. Bước ba, ghép mỗi số hạng e mũ i k x với số hạng e mũ âm i k x thành hai cos k x hoặc hai i sin k x. Chú ý hai chiều là hai việc ngược nhau, đừng trộn công thức." }
        ]}
      ]},

      /* ================= VÍ DỤ PHỤ CHIỀU 1 ================= */
      { sec: "Chiều 1 — Ví dụ phụ cos 3x", title: "Góc bội thành lũy thừa", scenes: [
        { title: "Biểu diễn cos 3x qua cos x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ phụ — em tự làm trước</span>Viết $\cos3x$ chỉ theo $\cos x$, bằng de Moivre.</div>`,
            say: "Ta khởi động bằng chiều một, từ góc bội ra lũy thừa. Ví dụ phụ: viết cos ba x chỉ theo cos x. Em hãy dừng video và thử làm theo cách này trước: viết c cộng i s tất cả mũ ba, khai triển rồi lấy phần thực. Xong thì bấm tiếp.", wait: 60 },
          { html: R`$$\cos3x+i\sin3x=(c+is)^3$$$$=c^3+3c^2(is)$$$$\quad+3c(is)^2+(is)^3$$`,
            say: "Theo de Moivre, cos ba x cộng i sin ba x bằng c cộng i s tất cả mũ ba. Khai triển theo hàng ba của Pascal: c mũ ba, cộng ba c bình phương nhân i s, cộng ba c nhân i s bình phương, cộng i s mũ ba. Số mũ của c giảm dần từ ba, số mũ của i s tăng dần." },
          { html: R`$$3c^2(is)=3i\,c^2s$$$$3c(is)^2=-3cs^2$$$$(is)^3=-i\,s^3$$`,
            say: "Bây giờ tách lũy thừa của i ra. Số hạng hai là ba i c bình phương s, có chữ i. Số hạng ba có i bình phương bằng âm một, nên thành âm ba c s bình phương, là số thực. Số hạng bốn có i mũ ba bằng âm i, thành âm i s mũ ba." },
          { html: R`<div class="step"><b class="n">1</b><span>Phần thực (mũ của $s$ chẵn):</span></div>$$\cos3x=c^3-3cs^2$$<div class="step"><b class="n">2</b><span>Phần ảo (mũ của $s$ lẻ):</span></div>$$\sin3x=3c^2s-s^3$$`,
            say: "Gom lại. Phần thực gồm các số hạng có s mũ chẵn: c mũ ba trừ ba c s bình phương, đó là cos ba x. Phần ảo gồm các số hạng có s mũ lẻ: ba c bình phương s trừ s mũ ba, đó là sin ba x. Một phép khai triển cho ta cả hai công thức cùng lúc." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay $s^2=1-c^2$:</span></div>$$c^3-3c(1-c^2)$$$$\cos3x=4c^3-3c$$`,
            say: "Đề muốn chỉ theo cos x nên thay s bình phương bằng một trừ c bình phương. c mũ ba trừ ba c nhân một trừ c bình phương, bằng c mũ ba trừ ba c cộng ba c mũ ba. Gộp lại được bốn c mũ ba trừ ba c. Đây chính là công thức góc nhân ba quen thuộc." },
          { html: R`<div class="step"><b class="n">4</b><span>Làm tương tự cho sin, thay $c^2=1-s^2$:</span></div>$$\sin3x=3(1-s^2)s-s^3$$$$\sin3x=3s-4s^3$$<div class="box ex"><span class="lbl">Thử $x=\frac\pi2$</span>$3-4=-1=\sin\frac{3\pi}2$ ✔</div>`,
            say: "Tương tự với sin ba x, thay c bình phương bằng một trừ s bình phương: ba s trừ ba s mũ ba trừ s mũ ba, bằng ba s trừ bốn s mũ ba. Thử với x bằng pi phần hai: s bằng một, được ba trừ bốn bằng âm một, đúng bằng sin ba pi phần hai. Em nhớ công thức này, lát nữa ta dùng ngược lại." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Euler và Newton", title: "Chiều 2: lũy thừa thành góc bội (≈ 2 phút)", scenes: [
        { title: "Hạ bậc sin³x từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Thay $\sin x$ bằng công thức Euler, khai triển lập phương, ghép cặp.</div>`,
            say: "Bây giờ đổi chiều: chiều hai, từ lũy thừa ra góc bội. Đây là cách một, công thức Euler. Em hãy dừng video và thử làm theo cách này trước. Thay sin x bằng hiệu hai số mũ chia hai i, lấy lập phương, khai triển, rồi ghép hai số hạng đối xứng.", wait: 90 },
          { html: R`$$\sin^3x=\left(\frac{e^{ix}-e^{-ix}}{2i}\right)^3$$$$=\frac{(e^{ix}-e^{-ix})^3}{(2i)^3}$$`,
            say: "Bước một, thay công thức Euler vào. Sin mũ ba x bằng hiệu e mũ i x trừ e mũ âm i x, chia cho hai i, tất cả mũ ba. Lũy thừa của một thương bằng lũy thừa tử chia lũy thừa mẫu, nên ta tính riêng tử và mẫu." },
          { html: R`<div class="step"><b class="n">2</b><span>Mẫu số:</span></div>$$(2i)^3=2^3\cdot i^3$$$$=8\cdot(-i)=-8i$$`,
            say: "Bước hai, tính mẫu. Hai i tất cả mũ ba bằng hai mũ ba nhân i mũ ba. Hai mũ ba là tám, i mũ ba là âm i, nên mẫu bằng âm tám i. Đây là chỗ rất hay sai: nhiều bạn viết thành tám i và ra đáp số ngược dấu." },
          { html: R`<div class="step"><b class="n">3</b><span>Đặt $a=e^{ix}$, $b=e^{-ix}$, $ab=1$:</span></div>$$(a-b)^3=a^3-3a^2b$$$$\quad+3ab^2-b^3$$`,
            say: "Bước ba, khai triển tử. Đặt a là e mũ i x, b là e mũ âm i x. Hàng ba Pascal là một, ba, ba, một, còn vì có dấu trừ nên dấu xen kẽ cộng, trừ, cộng, trừ: a mũ ba trừ ba a bình b, cộng ba a b bình, trừ b mũ ba. Điểm đẹp là a nhân b bằng e mũ không, bằng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Dùng $ab=1$:</span></div>$$a^2b=a=e^{ix}$$$$ab^2=b=e^{-ix}$$<div class="callout">Tử $=e^{3ix}-3e^{ix}+3e^{-ix}-e^{-3ix}$</div>`,
            say: "Bước bốn, rút gọn. a bình phương b bằng a nhân a b, mà a b bằng một, nên còn a. Tương tự a b bình phương còn b. Vậy tử bằng e mũ ba i x, trừ ba e mũ i x, cộng ba e mũ âm i x, trừ e mũ âm ba i x. Bốn số hạng đã sẵn sàng để ghép cặp." },
          { html: R`<div class="step"><b class="n">5</b><span>Ghép đầu với cuối, giữa với giữa:</span></div>$$(e^{3ix}-e^{-3ix})$$$$\quad-3(e^{ix}-e^{-ix})$$$$=2i\sin3x-6i\sin x$$`,
            say: "Bước năm, ghép cặp. Số hạng đầu và cuối cho e mũ ba i x trừ e mũ âm ba i x, bằng hai i sin ba x. Hai số hạng giữa đặt trừ ba ra ngoài, còn e mũ i x trừ e mũ âm i x, bằng hai i sin x. Nhân với trừ ba được trừ sáu i sin x." },
          { html: R`<div class="step"><b class="n">6</b><span>Chia cho $-8i$:</span></div>$$\sin^3x=\frac{2i\sin3x-6i\sin x}{-8i}$$$$=\frac{3\sin x-\sin3x}{4}$$`,
            say: "Bước sáu, chia cho âm tám i. Chữ i ở tử và mẫu triệt tiêu, đúng như phải thế vì sin mũ ba x là số thực. Chia từng số hạng: hai chia âm tám được âm một phần bốn, âm sáu chia âm tám được ba phần bốn. Kết quả: ba sin x trừ sin ba x, tất cả chia bốn." },
          { html: R`<div class="box ex"><span class="lbl">Thử 2 giá trị</span>$x=\frac\pi2$: $\dfrac{3-(-1)}{4}=1$ ✔<br>$x=0$: $\dfrac{0-0}{4}=0$ ✔</div>`,
            say: "Thử lại ngay. Với x bằng pi phần hai, sin x bằng một, sin ba pi phần hai bằng âm một, nên vế phải bằng ba trừ âm một chia bốn, bằng một, đúng bằng sin mũ ba. Với x bằng không, hai vế đều bằng không. Chỉ mất mười giây mà biết chắc dấu không bị sai." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Công thức góc nhân ba", title: "Rút ngược từ Chiều 1 (≈ 20 giây)", scenes: [
        { title: "Giải phương trình theo sin³x", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Từ $\sin3x=3\sin x-4\sin^3x$, rút ra $\sin^3x$.</div>`,
            say: "Cách hai: công thức góc nhân ba. Em hãy dừng video và thử làm theo cách này trước. Chúng ta vừa chứng minh công thức sin ba x ở ví dụ chiều một. Hãy coi sin mũ ba x là ẩn và giải ra.", wait: 45 },
          { html: R`$$4\sin^3x=3\sin x-\sin3x$$$$\sin^3x=\frac{3\sin x-\sin3x}{4}$$<div class="callout">Trùng Cách 1, chỉ 2 dòng.</div>`,
            say: "Trong công thức sin ba x bằng ba sin x trừ bốn sin mũ ba x, chuyển bốn sin mũ ba x sang trái, chuyển sin ba x sang phải. Được bốn sin mũ ba x bằng ba sin x trừ sin ba x. Chia bốn là xong. Kết quả trùng hoàn toàn với cách một, chỉ mất hai dòng." },
          { html: R`<div class="box warn"><span class="lbl">Giới hạn của Cách 2</span>Chỉ nhanh khi mũ là <b>2 hoặc 3</b>.<br>Mũ $4,5,6,\dots$: không có công thức thuộc sẵn ⇒ quay về Cách 1.</div>`,
            say: "Nhưng cách hai có giới hạn. Nó chỉ nhanh khi số mũ là hai hoặc ba, vì ta thuộc công thức góc nhân đôi và nhân ba. Khi mũ là bốn, năm, sáu thì không có công thức nào thuộc sẵn, lúc ấy phải quay về công thức Euler. Vì thế cách một mới là cách tổng quát của cả dạng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hệ số bất định", title: "Đoán dạng kết quả rồi tìm hệ số (≈ 1,5 phút)", scenes: [
        { title: "Đặt ẩn A, B", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đặt $\sin^3x=A\sin x+B\sin3x$. Thay hai giá trị $x$, giải tìm $A,B$.</div>`,
            say: "Cách ba: hệ số bất định. Em hãy dừng video và thử làm theo cách này trước. Đặt sin mũ ba x bằng A sin x cộng B sin ba x, rồi thay hai giá trị đặc biệt của x để có hai phương trình.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">Vì sao đặt như vậy?</span>• $\sin^3x$ là hàm <b>lẻ</b> ⇒ chỉ có sin.<br>• Mũ $3$ lẻ ⇒ chỉ có góc <b>lẻ</b>, không quá $3$.<br>Đó là $\sin x$ và $\sin3x$.</div>`,
            say: "Vì sao dạng kết quả chỉ gồm sin x và sin ba x? Sin mũ ba x là hàm lẻ nên không chứa cos hay hằng số. Theo cách một, khai triển mũ ba cho các góc lẻ, lớn nhất là ba. Vậy chỉ còn hai góc là một và ba. Đoán đúng dạng là điều kiện để cách này đúng." },
          { html: R`<div class="step"><b class="n">1</b><span>$x=\dfrac\pi2$:</span></div>$$1=A\cdot1+B\cdot(-1)$$$$A-B=1$$`,
            say: "Thay x bằng pi phần hai. Vế trái sin mũ ba bằng một. Vế phải sin x bằng một, còn sin ba pi phần hai bằng âm một. Được một bằng A trừ B. Đó là phương trình thứ nhất." },
          { html: R`<div class="step"><b class="n">2</b><span>$x=\dfrac\pi6$:</span></div>$$\sin\frac\pi6=\frac12$$$$\frac18=\frac A2+B$$`,
            say: "Thay x bằng pi phần sáu. Sin pi phần sáu bằng một phần hai, lập phương lên được một phần tám. Sin ba lần pi phần sáu là sin pi phần hai bằng một. Vậy một phần tám bằng A chia hai cộng B. Đó là phương trình thứ hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Giải hệ: $B=A-1$</span></div>$$\frac A2+A-1=\frac18$$$$\frac32A=\frac98$$$$A=\frac34,\ B=-\frac14$$`,
            say: "Giải hệ hai ẩn, chương hai mục ba chấm năm, hoặc dùng công thức Cramer của chương năm. Từ phương trình một, B bằng A trừ một. Thế vào phương trình hai: ba phần hai A bằng một cộng một phần tám, bằng chín phần tám. Vậy A bằng ba phần bốn, suy ra B bằng âm một phần tư." },
          { html: R`$$\sin^3x=\tfrac34\sin x-\tfrac14\sin3x$$<div class="box ex"><span class="lbl">Thử giá trị thứ ba $x=\frac\pi4$</span>Trái: $\frac{\sqrt2}{4}$. Phải: $\frac34\cdot\frac{\sqrt2}2-\frac14\cdot\frac{\sqrt2}2=\frac{\sqrt2}4$ ✔</div>`,
            say: "Kết quả trùng với hai cách trước. Cần thử bằng một giá trị thứ ba chưa dùng, x bằng pi phần bốn. Vế trái là căn hai phần hai mũ ba, bằng căn hai phần bốn. Vế phải ba phần tư trừ một phần tư nhân căn hai phần hai, bằng một phần hai nhân căn hai phần hai, tức căn hai phần bốn. Khớp." }
        ]}
      ]},

      /* ================= VÍ DỤ PHỤ cos^3 ================= */
      { sec: "Chiều 2 — Ví dụ phụ cos³x", title: "Hạ bậc cos³x, đối chiếu với cos 3x", scenes: [
        { title: "Không còn chữ i ở mẫu", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ phụ — em tự làm trước</span>Hạ bậc $\cos^3x$ bằng Euler.</div>`,
            say: "Ví dụ phụ thứ hai, vẫn chiều hai: hạ bậc cos mũ ba x. Em hãy dừng video và thử làm theo cách này trước. Lần này thay cos x bằng tổng hai số mũ chia hai, chú ý mẫu không có chữ i.", wait: 75 },
          { html: R`$$\cos^3x=\frac{(e^{ix}+e^{-ix})^3}{8}$$$$=\frac{e^{3ix}+3e^{ix}+3e^{-ix}+e^{-3ix}}{8}$$`,
            say: "Cos mũ ba x bằng tổng e mũ i x cộng e mũ âm i x, chia hai, tất cả mũ ba. Mẫu là hai mũ ba bằng tám, không có chữ i. Tử khai triển theo hàng một, ba, ba, một, tất cả đều dấu cộng, và cũng dùng a b bằng một để rút gọn các số hạng giữa." },
          { html: R`$$=\frac{2\cos3x+6\cos x}{8}$$$$\cos^3x=\frac{3\cos x+\cos3x}{4}$$`,
            say: "Ghép đầu với cuối được hai cos ba x. Hai số hạng giữa là ba lần tổng e mũ i x và e mũ âm i x, tức sáu cos x. Chia cho tám: cos mũ ba x bằng ba cos x cộng cos ba x, tất cả chia bốn. So với sin thì toàn dấu cộng, không có chữ i." },
          { html: R`<div class="box ex"><span class="lbl">Đối chiếu với Chiều 1</span>$\cos3x=4c^3-3c$<br>⇒ $4c^3=3c+\cos3x$ ✔</div><div class="callout">Hai chiều là hai mặt của <b>cùng một</b> đẳng thức.</div>`,
            say: "Đối chiếu rất đẹp. Ở ví dụ chiều một, ta đã có cos ba x bằng bốn c mũ ba trừ ba c. Chuyển vế thì bốn c mũ ba bằng ba c cộng cos ba x, chia bốn ra đúng công thức vừa tìm. Hai chiều chỉ là hai cách đọc của cùng một đẳng thức, nên có thể dùng chiều này kiểm chiều kia." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Euler</td><td>0</td><td>2 phút</td><td>mũ từ 4</td></tr><tr><td>2. Góc nhân ba</td><td>Toán 11</td><td>20 giây</td><td>mũ 2, 3</td></tr><tr><td>3. Hệ số</td><td>II, V</td><td>1,5 phút</td><td>quên Euler</td></tr></table>`,
            say: "Chọn cách nào? Với sin mũ ba x hay cos mũ ba x, cách hai dùng công thức góc nhân ba chỉ hai mươi giây, nhanh nhất nếu em nhớ công thức. Cách một khoảng hai phút nhưng tổng quát cho mọi số mũ. Cách ba khoảng một phút rưỡi, phòng khi quên Euler nhưng đoán đúng được dạng kết quả." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung của dạng</span>• $\sin^3,\cos^3$: góc nhân ba (nếu nhớ).<br>• Mũ $\ge4$: <b>Euler</b>.<br>• $\cos nx,\sin nx$ (chiều ngược): <b>de Moivre + Newton</b>.</div>`,
            say: "Quy tắc chung của cả dạng. Mũ ba thì dùng công thức góc nhân ba nếu nhớ. Mũ từ bốn trở lên thì dùng công thức Euler, đó là cách an toàn nhất. Còn chiều ngược lại, từ cos n x sang lũy thừa, thì dùng de Moivre kết hợp nhị thức Newton, như ở bài bốn." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Quy luật chẵn lẻ", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Đoán dạng kết quả trước khi tính</span>• Mũ $n$ chẵn ⇒ góc chẵn và một hằng số.<br>• Mũ $n$ lẻ ⇒ chỉ góc lẻ.<br>• $\sin^n$: $n$ lẻ ra $\sin$, $n$ chẵn ra $\cos$.</div>`,
            say: "Mẹo quan trọng: đoán trước dạng của đáp số. Nếu mũ chẵn thì đáp số chỉ có các góc chẵn và một hằng số. Nếu mũ lẻ thì chỉ có các góc lẻ. Với sin, mũ lẻ thì ra các sin, mũ chẵn thì ra các cos. Nếu bài làm của em ra cái gì khác là chắc chắn sai." },
          { html: R`<div class="box ex"><span class="lbl">Thử 10 giây</span>Thay $x=0$, $x=\frac\pi4$, $x=\frac\pi2$ vào hai vế.</div>`,
            say: "Mẹo thử lại mười giây: thay x bằng không, x bằng pi phần bốn hoặc x bằng pi phần hai vào cả hai vế. Ví dụ với cos, tại x bằng không vế trái luôn bằng một, nên tổng các hệ số ở vế phải phải bằng một. Đó là phép thử nhanh nhất cho bài hạ bậc." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $(2i)^3=-8i$, không phải $8i$.<br>• $e^{ikx}-e^{-ikx}=2i\sin kx$, đừng quên $i$.<br>• Chiều 1 dùng $(c+is)^n$, Chiều 2 dùng Euler: đừng trộn.</div>`,
            say: "Ba bẫy hay gặp. Một: hai i tất cả mũ ba bằng âm tám i, không phải tám i. Hai: hiệu hai số mũ bằng hai i sin, đừng quên chữ i. Ba: chiều một dùng c cộng i s mũ n, chiều hai dùng công thức Euler, đừng trộn lẫn hai chiều với nhau." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $n$ trong góc ⇒ de Moivre + Newton.<br>② $n$ ở số mũ ⇒ Euler + Newton + ghép cặp.<br>③ Mũ 3: nhớ góc nhân ba.<br>④ Thử bằng giá trị đặc biệt.</div>`,
            say: "Tổng kết dạng năm. Một: n nằm trong góc thì dùng de Moivre rồi khai triển. Hai: n nằm ở số mũ thì dùng Euler, khai triển, rồi ghép cặp. Ba: với mũ ba nhớ ngay công thức góc nhân ba. Bốn: luôn thử bằng một giá trị đặc biệt trước khi chuyển câu." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$\sin^3x=\frac{3\sin x-\sin3x}{4}$$<div class="callout">Luyện thêm: Bài 4 (chiều 1), Bài 5 (chiều 2).</div>`,
            say: "Đáp số của ví dụ: sin mũ ba x bằng ba sin x trừ sin ba x, chia bốn. Em hãy luyện thêm bài bốn cho chiều một và bài năm cho chiều hai, cả hai đều có video giải chậm. Cảm ơn em đã xem, chúc em ôn tập thật tốt." }
        ]}
      ]}
    ]
  };
})();
