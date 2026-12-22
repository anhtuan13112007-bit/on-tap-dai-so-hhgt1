/* Video giải bài — Chương 0, e19: Bài 19 — Giáo trình (phân tích bảy phân thức trên ℂ và ℝ) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e19"] = {
    id: "g-e19", title: "Bài 19 — Phân tích bảy phân thức thành phân thức đơn giản trên ℂ và ℝ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Bảy phân thức", kind: "hook", steps: [
          { html: R`<h3>Bài 19 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Phân tích trên $\mathbb C$, rồi trên $\mathbb R$:<br>1) $\dfrac{X^2+1}{X(X^2-1)}$<br>2) $\dfrac{2}{(X-1)(X-2)(X-3)}$<br>3) $\dfrac{X^5-X^3-X^2}{X^2-1}$<br>4) $\dfrac{4X^3}{(X^2+1)^2}$</div>`,
            say: "Chào em. Đây là video bài mười chín: phân tích bảy phân thức thành phân thức đơn giản, trên C rồi trên R. Câu một là X bình cộng một chia X nhân X bình trừ một. Câu hai có mẫu ba nhân tử. Câu ba tử bậc năm. Câu bốn mẫu là bình phương của X bình cộng một." },
          { html: R`<div class="box q">5) $\dfrac{X^6-X^2+1}{(X-1)^3}$<br>6) $\dfrac{3X^2+3X}{X^3-3X-2}$<br>7) $\dfrac{X^5}{(X^4-1)^2}$</div><div class="callout">Câu 1, 2, 3, 6 đi nhanh bằng cách tối ưu. Dành thời gian cho câu 4, 5, 7.</div>`,
            say: "Câu năm có nghiệm bội ba. Câu sáu phải phân tích mẫu bậc ba. Câu bảy là khó nhất, mẫu bậc tám. Thầy sẽ đi nhanh các câu một, hai, ba, sáu bằng cách tối ưu, và dành thời gian cho câu bốn, năm, bảy." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Mỗi câu một dấu hiệu", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><th>Câu</th><th>Dấu hiệu</th></tr><tr><td>1, 2</td><td>nghiệm đơn</td></tr><tr><td>3</td><td>bậc tử $\ge$ bậc mẫu</td></tr><tr><td>4</td><td>tam thức bội</td></tr><tr><td>5</td><td>nghiệm bội 3</td></tr><tr><td>6</td><td>rút gọn được</td></tr><tr><td>7</td><td>hàm lẻ, chứa $X^4$</td></tr></table>`,
            say: "Nhận diện nhanh. Câu một, hai: nghiệm đơn. Câu ba: bậc tử lớn hơn mẫu, phải chia. Câu bốn: tam thức bội hai. Câu năm: nghiệm bội ba. Câu sáu: tử và mẫu có nhân tử chung. Câu bảy: hàm lẻ, mẫu theo X mũ bốn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Quy trình và công thức", kind: "concept", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ch. 0 §3.9 — 4 bước</span>① phần nguyên ② phân tích mẫu ③ dạng tổng quát ④ tìm hệ số.</div><div class="box def"><span class="lbl">Nghiệm đơn $a$ (Bài 18)</span>$A=\dfrac{P(a)}{Q'(a)}$ — chính là “che nhân tử”.</div>`,
            say: "Lý thuyết, chương không mục ba chấm chín. Bốn bước: lấy phần nguyên, phân tích mẫu, viết dạng tổng quát, tìm hệ số. Với nghiệm đơn a, hệ số bằng P của a chia Q phẩy a như bài mười tám, thực hành bằng cách che nhân tử." },
          { html: R`<div class="box thm"><span class="lbl">§3.5, §3.6 — nghiệm bội</span>Bội $m$ cần đủ $\dfrac{a_1}{X-c},\dots,\dfrac{a_m}{(X-c)^m}$.</div><div class="box thm"><span class="lbl">§3.7 — trên $\mathbb R$</span>Tam thức vô nghiệm: tử $bX+c$.</div>`,
            say: "Nghiệm bội m, theo mục ba chấm năm và ba chấm sáu, phải viết đủ m phân thức từ lũy thừa một đến m. Trên R, theo mục ba chấm bảy, tam thức không nghiệm thực cho tử bậc nhất b X cộng c." },
          { html: R`<div class="callout">Công cụ khác: chia Euclid §3.3, sơ đồ Horner §3.5, khử Gauss (Ch. II §3.5) cho hệ số bất định.<br>Câu nào mọi nghiệm của mẫu đều thực thì kết quả trên $\mathbb C$ và $\mathbb R$ <b>giống nhau</b>.</div>`,
            say: "Thêm ba công cụ: chia Euclid ở mục ba chấm ba, sơ đồ Horner ở mục ba chấm năm, và khử Gauss của chương hai cho hệ số bất định. Nhớ: nếu mọi nghiệm của mẫu đều thực thì kết quả trên C và trên R giống hệt nhau." }
        ]}
      ]},

      /* ================= CÂU 1 ================= */
      { sec: "Câu 1 — Cách 1: Che nhân tử", title: "Ba nghiệm đơn 0, 1, −1 (≈ 45 giây)", scenes: [
        { title: "Giải và kiểm tra", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 1</span></div>$$\dfrac{X^2+1}{X(X^2-1)}$$`,
            say: "Câu một. Em hãy dừng video và thử làm theo cách này trước. Phân tích mẫu, rồi che nhân tử để tìm ba hệ số. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`$$X(X^2-1)=X(X-1)(X+1)$$$$\dfrac AX+\dfrac B{X-1}+\dfrac C{X+1}$$<div class="callout">Che: $A=\dfrac{1}{-1}=-1$, $B=\dfrac{2}{2}=1$, $C=\dfrac{2}{2}=1$.</div>`,
            say: "Mẫu bằng X nhân X trừ một nhân X cộng một, bậc tử nhỏ hơn mẫu. Che X, thay không: một chia trừ một, A bằng trừ một. Che X trừ một, thay một: hai chia hai, B bằng một. Che X cộng một, thay trừ một: hai chia hai, C bằng một." },
          { html: R`$$-\dfrac1X+\dfrac1{X-1}+\dfrac1{X+1}$$<div class="box ex"><span class="lbl">Thử $X=2$</span>Trái: $\dfrac56$. Phải: $-\dfrac12+1+\dfrac13=\dfrac56$ ✔</div><div class="callout">Trên $\mathbb C$ và $\mathbb R$ như nhau.</div>`,
            say: "Kết quả: trừ một chia X, cộng một chia X trừ một, cộng một chia X cộng một, giống nhau trên C và R. Thử X bằng hai: vế trái năm phần sáu; vế phải trừ một phần hai cộng một cộng một phần ba, cũng năm phần sáu." },
          { html: R`<div class="box def"><span class="lbl">Cách 2 — $P/Q'$</span>$Q'=3X^2-1$: $\dfrac{1}{-1}$, $\dfrac22$, $\dfrac22$.</div><div class="box def"><span class="lbl">Cách 3 — hệ số bất định</span>$A+B+C=1$, $B-C=0$, $-A=1$<br>⇒ $A=-1$, $B=C=1$.</div>`,
            say: "Hai cách khác để đối chiếu. Công thức đạo hàm: Q phẩy bằng ba X bình trừ một, ra trừ một, một, một. Hệ số bất định: A cộng B cộng C bằng một, B trừ C bằng không, trừ A bằng một. Ra cùng đáp số nhưng lâu hơn." }
        ]}
      ]},

      /* ================= CÂU 2 ================= */
      { sec: "Câu 2 — Cách 1: Che nhân tử", title: "Ba nghiệm đơn 1, 2, 3 (≈ 45 giây)", scenes: [
        { title: "Giải và kiểm tra", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 2</span></div>$$\dfrac{2}{(X-1)(X-2)(X-3)}$$`,
            say: "Câu hai. Em hãy dừng video và thử làm theo cách này trước. Mẫu đã phân tích sẵn, em chỉ cần che ba lần.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Che $X-1$: $\dfrac{2}{(-1)(-2)}=1$</span></div><div class="step"><b class="n">2</b><span>Che $X-2$: $\dfrac{2}{1\cdot(-1)}=-2$</span></div><div class="step"><b class="n">3</b><span>Che $X-3$: $\dfrac{2}{2\cdot1}=1$</span></div>`,
            say: "Che X trừ một, thay một: hai chia trừ một nhân trừ hai, bằng một. Che X trừ hai, thay hai: hai chia một nhân trừ một, bằng trừ hai. Che X trừ ba, thay ba: hai chia hai nhân một, bằng một." },
          { html: R`$$\dfrac1{X-1}-\dfrac2{X-2}+\dfrac1{X-3}$$<div class="box ex"><span class="lbl">Thử</span>Tổng hệ số: $1-2+1=0$ ✔<br>$X=0$: hai vế đều $-\dfrac13$ ✔</div>`,
            say: "Kết quả: một chia X trừ một, trừ hai chia X trừ hai, cộng một chia X trừ ba. Thử: tổng ba hệ số bằng không, và tại X bằng không cả hai vế đều bằng trừ một phần ba." },
          { html: R`<div class="box def"><span class="lbl">Cách 2 — $P/Q'$</span>$Q'=3X^2-12X+11$: $\dfrac22$, $\dfrac2{-1}$, $\dfrac22$.</div><div class="box def"><span class="lbl">Cách 3 — hệ số bất định</span>$A+B+C=0$, $5A+4B+3C=0$,<br>$6A+3B+2C=2$ ⇒ $(1,-2,1)$.</div>`,
            say: "Cách đạo hàm cho Q phẩy tại một, hai, ba là hai, trừ một, hai, nên được một, trừ hai, một. Cách hệ số bất định đưa về hệ ba ẩn, khử Gauss cũng ra một, trừ hai, một. Chi tiết em xem video dạng mười ba." }
        ]}
      ]},

      /* ================= CÂU 3 ================= */
      { sec: "Câu 3 — Cách 1: Thêm bớt ở tử", title: "Bậc tử lớn hơn bậc mẫu (≈ 1 phút)", scenes: [
        { title: "Lấy phần nguyên", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 3</span></div>$$\dfrac{X^5-X^3-X^2}{X^2-1}$$`,
            say: "Câu ba. Em hãy dừng video và thử làm theo cách này trước. Đừng che ngay: tử bậc năm lớn hơn mẫu bậc hai, phải tách phần nguyên trước.", wait: 60 },
          { html: R`$$X^5-X^3=X^3(X^2-1)$$$$X^2=(X^2-1)+1$$$$f=X^3-1-\dfrac{1}{X^2-1}$$<div class="callout">$f$ là phân thức đã cho.</div>`,
            say: "Thêm bớt cho xuất hiện mẫu. X mũ năm trừ X mũ ba bằng X mũ ba nhân mẫu. Còn X bình bằng mẫu cộng một. Vậy phân thức bằng X mũ ba trừ một, trừ một chia X bình trừ một. Phần nguyên là X mũ ba trừ một." },
          { html: R`$$X^3-1-\dfrac1{2(X-1)}+\dfrac1{2(X+1)}$$<div class="box ex"><span class="lbl">Thử $X=0$</span>Trái: $0$. Phải: $-1+\dfrac12+\dfrac12=0$ ✔</div>`,
            say: "Che nhân tử cho một chia X bình trừ một, được một nửa và trừ một nửa. Có dấu trừ đứng trước, nên kết quả là X mũ ba trừ một, trừ một nửa chia X trừ một, cộng một nửa chia X cộng một. Thử X bằng không: hai vế đều bằng không." },
          { html: R`<div class="box def"><span class="lbl">Cách 2 — chia Euclid (§3.3)</span>$X^5-X^3-X^2=(X^3-1)(X^2-1)-1$<br>⇒ cùng kết quả.</div>`,
            say: "Cách còn lại là chia Euclid đúng quy trình: thương bằng X mũ ba trừ một, dư bằng trừ một, rồi tách phần dư như trên. Lâu hơn khoảng một phút, nhưng luôn làm được khi không nhìn ra cách thêm bớt." }
        ]}
      ]},

      /* ================= CÂU 4 ================= */
      { sec: "Câu 4 — Cách 1: Thêm bớt ở tử", title: "Tam thức bội hai (≈ 3 phút)", scenes: [
        { title: "Trên ℝ rồi trên ℂ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 4</span></div>$$\dfrac{4X^3}{(X^2+1)^2}$$<div class="callout">Gợi ý: viết $4X^3$ theo $X^2+1$.</div>`,
            say: "Câu bốn. Em hãy dừng video và thử làm theo cách này trước. Mẫu là bình phương tam thức không nghiệm thực. Hãy viết tử bốn X mũ ba theo X bình cộng một, rồi tách.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Dạng trên $\mathbb R$:</span></div>$$\dfrac{aX+b}{X^2+1}+\dfrac{cX+d}{(X^2+1)^2}$$<div class="step"><b class="n">2</b><span>$4X^3=4X(X^2+1)-4X$</span></div>`,
            say: "Trên R, dạng tổng quát có hai phân thức với tử bậc nhất. Ta không cần giải hệ. Để ý bốn X mũ ba bằng bốn X nhân X bình cộng một, trừ bốn X. Số hạng đầu chia cho mẫu sẽ giản ước được một lần tam thức." },
          { html: R`$$\dfrac{4X^3}{(X^2+1)^2}=\dfrac{4X}{X^2+1}-\dfrac{4X}{(X^2+1)^2}$$<div class="box ex"><span class="lbl">Thử $X=1$</span>Trái: $1$. Phải: $2-1=1$ ✔</div>`,
            say: "Chia từng số hạng: bốn X chia X bình cộng một, trừ bốn X chia bình phương của X bình cộng một. Đó là đáp số trên R. Thử X bằng một: vế trái bằng một, vế phải bằng hai trừ một, cũng bằng một." },
          { html: R`<div class="step"><b class="n">3</b><span>Sang $\mathbb C$: $X^2+1=(X-i)(X+i)$.</span></div>$$\dfrac1{X-i}+\dfrac1{X+i}=\dfrac{2X}{X^2+1}$$$$\dfrac{4X}{X^2+1}=\dfrac2{X-i}+\dfrac2{X+i}$$`,
            say: "Sang C, mẫu phân tích thành X trừ i nhân X cộng i. Cộng một chia X trừ i với một chia X cộng i được hai X chia X bình cộng một. Vậy số hạng đầu bốn X chia tam thức bằng hai chia X trừ i cộng hai chia X cộng i." },
          { html: R`<div class="step"><b class="n">4</b><span>$(X+i)^2-(X-i)^2=4iX$</span></div>$$\dfrac{4X}{(X^2+1)^2}=\dfrac{-i}{(X-i)^2}+\dfrac{i}{(X+i)^2}$$`,
            say: "Số hạng sau: bình phương X cộng i trừ bình phương X trừ i bằng bốn i X. Chia cho tích hai bình phương rồi chia i, được trừ i chia bình phương X trừ i, cộng i chia bình phương X cộng i." },
          { html: R`$$\begin{aligned}f={}&\dfrac2{X-i}+\dfrac2{X+i}\\&+\dfrac{i}{(X-i)^2}-\dfrac{i}{(X+i)^2}\end{aligned}$$<div class="callout">Hệ số tại $-i$ là <b>liên hợp</b> của hệ số tại $i$: $\overline 2=2$, $\overline{i}=-i$.</div>`,
            say: "Trừ số hạng sau, kết quả trên C: hai chia X trừ i, cộng hai chia X cộng i, cộng i chia bình phương X trừ i, trừ i chia bình phương X cộng i. Hệ số tại trừ i là liên hợp của hệ số tại i, vì phân thức có hệ số thực." },
          { html: R`<div class="box def"><span class="lbl">Cách 2 — hệ số bất định</span>$(aX+b)(X^2+1)+cX+d=4X^3$<br>$a=4$, $b=0$, $a+c=0$, $b+d=0$<br>⇒ $c=-4$, $d=0$.</div>`,
            say: "Cách hệ số bất định: nhân lên được a X cộng b nhân X bình cộng một, cộng c X cộng d, bằng bốn X mũ ba. Đồng nhất được a bằng bốn, b bằng không, c bằng trừ bốn, d bằng không, cùng đáp số trên R. Cách này lâu gấp đôi." }
        ]}
      ]},

      /* ================= CÂU 5 ================= */
      { sec: "Câu 5 — Cách 1: Horner liên tiếp", title: "Nghiệm bội ba tại 1 (≈ 1,5 phút)", scenes: [
        { title: "Ba lần chia cho X − 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 5</span></div>$$\dfrac{X^6-X^2+1}{(X-1)^3}$$<div class="callout">Chia tử cho $X-1$ ba lần liên tiếp.</div>`,
            say: "Câu năm. Em hãy dừng video và thử làm theo cách này trước. Mẫu là lập phương của X trừ một, hãy chia Horner tử cho X trừ một ba lần liên tiếp và ghi lại ba số dư. Nhớ ghi đủ hệ số bằng không.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">Vì sao số dư là hệ số?</span>$P=(X-1)Q_1+r_0$<br>$Q_1=(X-1)Q_2+r_1$<br>$Q_2=(X-1)Q_3+r_2$</div>`,
            say: "Giải thích trước. Chia tử cho X trừ một được thương Q một, dư r không. Chia Q một được thương Q hai, dư r một. Chia Q hai được thương Q ba, dư r hai. Mỗi lần dư là một hằng số." },
          { html: R`$$\begin{aligned}P={}&(X-1)^3Q_3+r_2(X-1)^2\\&+r_1(X-1)+r_0\end{aligned}$$$$\begin{aligned}\dfrac{P}{(X-1)^3}={}&Q_3+\dfrac{r_2}{X-1}\\&+\dfrac{r_1}{(X-1)^2}+\dfrac{r_0}{(X-1)^3}\end{aligned}$$`,
            say: "Thế ngược lại: P bằng lập phương X trừ một nhân Q ba, cộng r hai nhân bình phương, cộng r một nhân X trừ một, cộng r không. Chia cho mẫu: Q ba là phần nguyên, còn r hai, r một, r không lần lượt nằm trên lũy thừa một, hai, ba." },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ số tử: $1,0,0,0,-1,0,1$. Lần 1:</span></div>$$1,1,1,1,0,0\ \ \text{dư } 1$$<div class="callout">Mỗi số $=$ số trước $\times1\,+$ hệ số.</div>`,
            say: "Lần một. Hệ số tử là một, không, không, không, trừ một, không, một. Hạ số một, rồi mỗi số mới bằng số trước cộng hệ số tiếp theo: một, một, một, một, không, không, và số cuối là một. Dư r không bằng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia $1,1,1,1,0,0$:</span></div>$$1,2,3,4,4\ \ \text{dư } 4$$`,
            say: "Lần hai, chia thương một, một, một, một, không, không. Được một, hai, ba, bốn, bốn, và số cuối bằng bốn cộng không là bốn. Dư r một bằng bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia $1,2,3,4,4$:</span></div>$$1,3,6,10\ \ \text{dư } 14$$`,
            say: "Lần ba, chia một, hai, ba, bốn, bốn. Được một, ba, sáu, mười, và số cuối mười cộng bốn bằng mười bốn. Dư r hai bằng mười bốn. Thương cuối cùng là một, ba, sáu, mười." },
          { html: R`$$\begin{aligned}f={}&X^3+3X^2+6X+10\\&+\dfrac{14}{X-1}+\dfrac{4}{(X-1)^2}\\&+\dfrac{1}{(X-1)^3}\end{aligned}$$<div class="box ex"><span class="lbl">Thử $X=0$</span>$10-14+4-1=-1$ ✔</div>`,
            say: "Đọc kết quả: phần nguyên X mũ ba cộng ba X bình cộng sáu X cộng mười, cộng mười bốn chia X trừ một, cộng bốn chia bình phương, cộng một chia lập phương. Thử X bằng không: mười trừ mười bốn cộng bốn trừ một bằng trừ một, đúng." },
          { html: R`<div class="box def"><span class="lbl">Cách 2 — đặt $Y=X-1$</span>$(Y+1)^6-(Y+1)^2+1$</div>$$\begin{aligned}={}&Y^6+6Y^5+15Y^4+20Y^3\\&+14Y^2+4Y+1\end{aligned}$$<div class="callout">Chia $Y^3$ ⇒ cùng kết quả.</div>`,
            say: "Cách khác là đặt Y bằng X trừ một, khai triển tử theo Y: Y mũ sáu cộng sáu Y mũ năm, mười lăm Y mũ bốn, hai mươi Y mũ ba, mười bốn Y bình, bốn Y, cộng một. Chia cho Y mũ ba ra cùng kết quả nhưng lâu khoảng bốn phút." }
        ]}
      ]},

      /* ================= CÂU 6 ================= */
      { sec: "Câu 6 — Cách 1: Rút gọn rồi che", title: "Phân tích mẫu trước (≈ 1,5 phút)", scenes: [
        { title: "Rút gọn nhân tử chung", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 6</span></div>$$\dfrac{3X^2+3X}{X^3-3X-2}$$`,
            say: "Câu sáu. Em hãy dừng video và thử làm theo cách này trước. Tìm nghiệm của mẫu bằng cách thử ước của hai, phân tích mẫu, rồi xem tử có chung nhân tử không.", wait: 60 },
          { html: R`$$X^3-3X-2=(X-2)(X+1)^2$$$$3X^2+3X=3X(X+1)$$$$f=\dfrac{3X}{(X-2)(X+1)}$$`,
            say: "Thử trừ một và hai đều là nghiệm, mẫu bằng X trừ hai nhân bình phương X cộng một. Tử bằng ba X nhân X cộng một. Rút một nhân tử X cộng một, còn ba X chia X trừ hai nhân X cộng một, chỉ còn nghiệm đơn." },
          { html: R`$$f=\dfrac{2}{X-2}+\dfrac{1}{X+1}$$<div class="box ex"><span class="lbl">Thử $X=0$</span>$\dfrac2{-2}+1=0$ ✔</div>`,
            say: "Che X trừ hai, thay hai: sáu chia ba bằng hai. Che X cộng một, thay trừ một: trừ ba chia trừ ba bằng một. Kết quả hai chia X trừ hai cộng một chia X cộng một. Tại X bằng không cả hai vế bằng không." },
          { html: R`<div class="box def"><span class="lbl">Cách 2 — không rút gọn</span>$\dfrac{A}{X-2}+\dfrac{B}{X+1}+\dfrac{C}{(X+1)^2}$<br>$A=2$; che $(X+1)^2$: $C=0$;<br>$A+B=3$ ⇒ $B=1$.</div>`,
            say: "Nếu không rút gọn, phải viết ba hệ số. A bằng mười tám chia chín, là hai. Che bình phương X cộng một tại trừ một được C bằng không. Tổng hệ số bậc nhất A cộng B bằng ba, nên B bằng một. Cùng đáp số." }
        ]}
      ]},

      /* ================= CÂU 7 ================= */
      { sec: "Câu 7 — Cách 1: Đặt t = X²", title: "Mẫu bậc tám, tách từng lớp (≈ 5 phút)", scenes: [
        { title: "Đổi biến rồi tách", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 7</span></div>$$\dfrac{X^5}{(X^4-1)^2}$$<div class="callout">Gợi ý: $X^5=X\cdot X^4$, đặt $t=X^2$.</div>`,
            say: "Câu bảy. Em hãy dừng video và thử làm theo cách này trước. Mẫu chỉ chứa X mũ bốn, tử là X nhân X mũ bốn. Hãy đặt t bằng X bình rồi tách theo t trước.", wait: 60 },
          { html: R`$$\dfrac{X^5}{(X^4-1)^2}=X\cdot\dfrac{t^2}{(t^2-1)^2}$$$$\dfrac{t}{t^2-1}=\dfrac12\left(\dfrac1{t-1}+\dfrac1{t+1}\right)$$`,
            say: "Phân thức bằng X nhân t bình chia bình phương của t bình trừ một. Phần theo t là bình phương của t chia t bình trừ một. Mà t chia t bình trừ một bằng một nửa của tổng một chia t trừ một và một chia t cộng một." },
          { html: R`$$\begin{aligned}\dfrac{t^2}{(t^2-1)^2}={}&\dfrac14\left[\dfrac1{(t-1)^2}\right.\\&\left.+\dfrac1{(t+1)^2}+\dfrac{2}{t^2-1}\right]\end{aligned}$$<div class="callout">Và $\dfrac{2}{t^2-1}=\dfrac1{t-1}-\dfrac1{t+1}$.</div>`,
            say: "Bình phương đẳng thức đó: được một phần tư của một chia bình phương t trừ một, cộng một chia bình phương t cộng một, cộng hai chia t bình trừ một. Số hạng cuối lại bằng một chia t trừ một trừ một chia t cộng một." },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân lại $X$, trả $t=X^2$:</span></div>$$f=\dfrac14\,(u-v+w+z)$$$$u=\dfrac{X}{X^2-1},\quad v=\dfrac{X}{X^2+1}$$$$w=\dfrac{X}{(X^2-1)^2}$$$$z=\dfrac{X}{(X^2+1)^2}$$`,
            say: "Nhân lại với X và thay t bằng X bình. f bằng một phần tư của bốn số hạng: X chia X bình trừ một, trừ X chia X bình cộng một, cộng X chia bình phương X bình trừ một, cộng X chia bình phương X bình cộng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Tách tiếp các số hạng có $X^2-1$:</span></div>$$\dfrac{X}{X^2-1}=\dfrac12\left(\dfrac1{X-1}+\dfrac1{X+1}\right)$$$$\dfrac{X}{(X^2-1)^2}$$$$=\dfrac14\left(\dfrac1{(X-1)^2}-\dfrac1{(X+1)^2}\right)$$`,
            say: "Hai số hạng có X bình trừ một còn tách tiếp. X chia X bình trừ một bằng một nửa tổng hai phân thức bậc một. X chia bình phương X bình trừ một bằng một phần tư hiệu hai phân thức bình phương, vì bình phương X cộng một trừ bình phương X trừ một bằng bốn X." },
          { html: R`$$\begin{aligned}f={}&\dfrac1{8(X-1)}+\dfrac1{16(X-1)^2}\\&+\dfrac1{8(X+1)}-\dfrac1{16(X+1)^2}\\&-\dfrac{X}{4(X^2+1)}+\dfrac{X}{4(X^2+1)^2}\end{aligned}$$`,
            say: "Ghép lại, đây là kết quả trên R: một phần tám và một phần mười sáu tại X trừ một; một phần tám và trừ một phần mười sáu tại X cộng một; rồi trừ X chia bốn lần X bình cộng một, cộng X chia bốn lần bình phương của nó." },
          { html: R`<div class="box ex"><span class="lbl">Thử $X=2$</span>Trái: $\dfrac{32}{225}$. Phải cũng $\dfrac{32}{225}$ ✔</div><div class="callout">Thử nhanh: hệ số bậc nhất $\dfrac18+\dfrac18-\dfrac14=0$ ✔</div>`,
            say: "Thử nhanh mười giây: bậc tử kém mẫu ba, nên tổng hệ số bậc nhất bằng không: một phần tám cộng một phần tám trừ một phần tư bằng không. Thử kỹ hơn với X bằng hai, cả hai vế đều là ba mươi hai phần hai trăm hai mươi lăm." },
          { html: R`<div class="step"><b class="n">3</b><span>Sang $\mathbb C$, theo câu 4:</span></div>$$-\dfrac{X}{4(X^2+1)}$$$$=-\dfrac1{8(X-i)}-\dfrac1{8(X+i)}$$$$\dfrac{X}{4(X^2+1)^2}$$$$=\dfrac{-i}{16(X-i)^2}+\dfrac{i}{16(X+i)^2}$$`,
            say: "Trên C, bốn số hạng đầu giữ nguyên. Hai số hạng cuối tách như câu bốn: trừ X chia bốn lần tam thức thành trừ một phần tám tại i và tại trừ i. Số hạng bình phương thành trừ i phần mười sáu tại i và cộng i phần mười sáu tại trừ i, hai hệ số liên hợp nhau." },
          { html: R`$$\begin{aligned}f={}&\dfrac1{8(X-1)}+\dfrac1{16(X-1)^2}\\&+\dfrac1{8(X+1)}-\dfrac1{16(X+1)^2}\\&-\dfrac1{8(X-i)}-\dfrac{i}{16(X-i)^2}\\&-\dfrac1{8(X+i)}+\dfrac{i}{16(X+i)^2}\end{aligned}$$`,
            say: "Đây là kết quả đầy đủ trên C, gồm tám phân thức ứng với bốn nghiệm một, trừ một, i, trừ i, mỗi nghiệm bội hai. Hai dòng cuối là liên hợp của nhau, đúng như dự đoán cho phân thức hệ số thực." }
        ]},
        { title: "Cách 2: hệ số bất định", kind: "practice", steps: [
          { html: R`<div class="box def"><span class="lbl">Câu 7 — Cách 2, hàm lẻ</span>$\dfrac{A}{X-1}+\dfrac{A}{X+1}+\dfrac{B}{(X-1)^2}-\dfrac{B}{(X+1)^2}$<br>$+\dfrac{cX}{X^2+1}+\dfrac{dX}{(X^2+1)^2}$</div>`,
            say: "Cách hai để đối chiếu: vì hàm lẻ, hệ số tại một và trừ một bằng nhau ở bậc một, đối nhau ở bậc hai, còn trên tam thức tử chỉ còn dạng c X và d X. Từ sáu phân thức chỉ còn bốn ẩn." },
          { html: R`<div class="step"><b class="n">1</b><span>Che $(X-1)^2$: $B=\dfrac1{16}$</span></div><div class="step"><b class="n">2</b><span>Che $(X^2+1)^2$ tại $i$: $d=\dfrac14$</span></div><div class="step"><b class="n">3</b><span>$X\to\infty$: $2A+c=0$; thay $X=2$: $A=\dfrac18$, $c=-\dfrac14$</span></div>`,
            say: "Che bình phương X trừ một được B bằng một phần mười sáu. Che bình phương tam thức tại i được d bằng một phần tư. Nhân với X rồi cho ra vô cùng được hai A cộng c bằng không. Thay X bằng hai được A bằng một phần tám, c bằng trừ một phần tư. Lâu hơn, khoảng bảy phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Câu</th><th>Nên chọn</th><th>Thời gian</th></tr><tr><td>1, 2</td><td>che nhân tử</td><td>45 giây</td></tr><tr><td>3, 4</td><td>thêm bớt ở tử</td><td>1–3 phút</td></tr><tr><td>5</td><td>Horner liên tiếp</td><td>1,5 phút</td></tr><tr><td>6</td><td>rút gọn, che</td><td>1,5 phút</td></tr><tr><td>7</td><td>đặt $t=X^2$</td><td>5 phút</td></tr></table>`,
            say: "Chọn cách nào? Câu một, hai: che nhân tử, bốn mươi lăm giây mỗi câu. Câu ba, bốn: thêm bớt ở tử. Câu năm: Horner liên tiếp, một phút rưỡi. Câu sáu: rút gọn rồi che. Câu bảy: đặt t bằng X bình, khoảng năm phút." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung</span>So bậc → rút gọn → xét chẵn, lẻ → mẫu theo $X^2$ thì đặt $t=X^2$.<br><b>Hệ số bất định</b> là phương án cuối: luôn được nhưng chậm.</div>`,
            say: "Quy tắc chung khi gặp phân thức mới: so bậc trước, rút gọn, xem chẵn lẻ để giảm số ẩn, mẫu chỉ theo X bình thì đổi biến. Hệ số bất định là phương án cuối, luôn làm được nhưng chậm nhất." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại 5–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 5 giây</span>Bậc tử $\le$ bậc mẫu $-2$ ⇒ tổng hệ số bậc nhất bằng $0$.<br>Luôn thay thêm một điểm, ví dụ $X=0$ hoặc $X=2$.</div>`,
            say: "Mẹo thử. Nếu bậc tử nhỏ hơn mẫu ít nhất hai, tổng các hệ số bậc nhất phải bằng không, như câu hai là một trừ hai cộng một. Sau đó thay thêm một điểm như không hoặc hai là đủ yên tâm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Quên phần nguyên (câu 3, 5).<br>• Nghiệm bội: thiếu lũy thừa thấp.<br>• Tam thức: tử phải là $bX+c$.<br>• Trên $\mathbb C$: hệ số tại $-i$ là liên hợp tại $i$.</div>`,
            say: "Bốn bẫy. Quên phần nguyên ở câu ba và năm. Với nghiệm bội, quên lũy thừa thấp. Trên tam thức lại đặt tử là hằng số. Sang C thì quên lấy liên hợp, trong khi hệ số tại trừ i luôn là liên hợp của hệ số tại i." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số cả bảy câu", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số 1–3</span></div>$$1)\ -\dfrac1X+\dfrac1{X-1}+\dfrac1{X+1}$$$$2)\ \dfrac1{X-1}-\dfrac2{X-2}+\dfrac1{X-3}$$$$3)\ X^3-1-\dfrac1{2(X-1)}+\dfrac1{2(X+1)}$$`,
            say: "Tổng kết đáp số. Câu một: trừ một chia X, cộng hai phân thức tại một và trừ một. Câu hai: hệ số một, trừ hai, một. Câu ba: phần nguyên X mũ ba trừ một, cộng trừ một nửa tại một và cộng một nửa tại trừ một." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số 4–6 (trên $\mathbb R$)</span></div>$$4)\ \dfrac{4X}{X^2+1}-\dfrac{4X}{(X^2+1)^2}$$$$5)\ X^3+3X^2+6X+10+\dfrac{14}{X-1}$$$$+\dfrac4{(X-1)^2}+\dfrac1{(X-1)^3}$$$$6)\ \dfrac2{X-2}+\dfrac1{X+1}$$`,
            say: "Câu bốn trên R: bốn X chia tam thức, trừ bốn X chia bình phương tam thức. Trên C, thay bằng hai tại i và trừ i, cùng với i và trừ i ở lũy thừa hai. Câu năm: phần nguyên và ba hệ số mười bốn, bốn, một. Câu sáu: hai phân thức." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số 7 (trên $\mathbb R$)</span></div>$$\dfrac1{8(X-1)}+\dfrac1{16(X-1)^2}$$$$+\dfrac1{8(X+1)}-\dfrac1{16(X+1)^2}$$$$-\dfrac{X}{4(X^2+1)}+\dfrac{X}{4(X^2+1)^2}$$<div class="callout">Trên $\mathbb C$: tách hai số hạng cuối tại $\pm i$.</div>`,
            say: "Câu bảy trên R gồm sáu phân thức như trên màn hình; trên C hai số hạng cuối tách tiếp tại i và trừ i. Em nhớ cách đặt t bằng X bình rồi tách từng lớp. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
