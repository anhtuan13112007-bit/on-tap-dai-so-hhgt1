/* Video giải bài — Chương 0, e8: Bài 8 — Giáo trình (tìm thương và dư) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e8"] = {
    id: "g-e8", title: "Bài 8 — Tìm thương và dư của hai phép chia: đặt tính, hệ số bất định, Horner", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 8 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm thương và dư của phép chia:<br>a) $2X^4-3X^3+4X^2-5X+6$<br>cho $X^2-3X+1$;<br>b) $X^4-2X^3+4X^2-6X+8$<br>cho $X-1$.</div>`,
            say: "Chào em. Đây là video bài tám chương không. Đề yêu cầu tìm thương và dư của hai phép chia. Ý a: chia hai X mũ bốn trừ ba X mũ ba cộng bốn X bình trừ năm X cộng sáu cho X bình trừ ba X cộng một. Ý b: chia X mũ bốn trừ hai X mũ ba cộng bốn X bình trừ sáu X cộng tám cho X trừ một." },
          { html: R`<div class="chips"><span class="chip c1">a) số chia bậc 2</span><span class="chip c2">b) số chia bậc 1</span></div><div class="callout">Hai ý nhìn giống nhau nhưng số chia khác bậc ⇒ <b>công cụ tốt nhất khác nhau</b>.</div>`,
            say: "Thầy gạch chân điểm khác nhau quan trọng nhất. Ở ý a số chia có bậc hai, ở ý b số chia có bậc một. Hai ý nhìn rất giống nhau, nhưng vì bậc số chia khác nhau nên công cụ nhanh nhất cũng khác nhau. Đó là ý đồ của bài này." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 và các cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — Chia đa thức, tìm dư</span>Đáp số gồm $Q$ và $R$ với $\deg R$ nhỏ hơn bậc số chia.</div><div class="callout">a) $R$ có dạng $cX+d$.<br>b) $R$ là một số.</div>`,
            say: "Nhận diện. Bài này thuộc dạng bảy, chia đa thức và tìm dư. Trước khi tính, em dự đoán hình dạng của dư. Ý a, số chia bậc hai nên dư có bậc không quá một, dạng c X cộng d. Ý b, số chia bậc một nên dư là một số. Dự đoán trước giúp em biết lúc nào phải dừng." },
          { html: R`<div class="chips"><span class="chip c1">a) Cách 1: đặt tính</span></div><div class="chips"><span class="chip c2">a) Cách 2: hệ số bất định</span></div><div class="chips"><span class="chip c3">a) Cách 3: thay $X^2=3X-1$</span></div><div class="chips"><span class="chip c4">b) Horner · đặt tính · $P(1)$</span></div>`,
            say: "Có tất cả các cách sau. Ý a có ba cách: đặt tính chia Euclid, hệ số bất định, và mẹo thay X bình bằng ba X trừ một để lấy riêng phần dư. Ý b cũng có ba cách: sơ đồ Horner, đặt tính, và tính giá trị tại một. Ta đi lần lượt từng ý." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Euclid, đồng nhất hệ số, Horner", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.3 — Phép chia Euclid</span>Có <b>duy nhất</b> $Q,R$ sao cho</div>$$P_0=QP_1+R$$$$\deg R\lt\deg P_1$$<div class="callout">Lặp: <b>chia – nhân – trừ – hạ</b>.</div>`,
            say: "Lý thuyết thứ nhất, mục ba chấm ba. Chia P không cho P một khác không, có duy nhất thương Q và dư R sao cho P không bằng Q nhân P một cộng R, và bậc của R nhỏ hơn bậc của P một. Thuật toán gồm bốn động tác lặp lại: chia, nhân, trừ, hạ." },
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §3.2 — cho hệ số bất định</span>Hai đa thức bằng nhau $\iff$ hệ số <b>cùng bậc</b> bằng nhau.</div><div class="callout">$\deg Q=4-2=2$ ⇒<br>$Q=2X^2+aX+b$, $R=cX+d$.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm hai: hai đa thức bằng nhau khi và chỉ khi hệ số cùng bậc bằng nhau. Ngoài ra, bậc của tích bằng tổng các bậc, nên thương của ý a có bậc bốn trừ hai bằng hai. Hệ số cao nhất phải là hai, còn lại đặt ẩn a, b, c, d rồi so hệ số." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — Horner và Bézout</span>Chia cho $X-c$:<br>$b_{n-1}=a_n$, $b_{k-1}=a_k+cb_k$.<br>Dư bằng $P(c)$.</div>`,
            say: "Lý thuyết thứ ba dùng cho ý b, mục ba chấm năm. Sơ đồ Horner khi chia cho X trừ c: hạ hệ số đầu, rồi mỗi hệ số mới bằng hệ số của P cộng c nhân hệ số vừa tìm. Và định lý Bézout: dư của phép chia cho X trừ c bằng P của c." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: đặt tính", title: "Chia, nhân, trừ, hạ (≈ 2 phút)", scenes: [
        { title: "Lượt 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, Cách 1</span>Đặt tính chia $2X^4-3X^3+4X^2-5X+6$ cho $X^2-3X+1$.</div>`,
            say: "Ý a, cách một: đặt tính. Em hãy dừng video và thử làm theo cách này trước. Mỗi lượt em chia hạng tử cao nhất cho X bình, nhân ngược lại với cả ba hạng tử của số chia, trừ, rồi hạ. Dừng khi phần còn lại có bậc nhỏ hơn hai.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Chia:</b> $2X^4:X^2=2X^2$<br>⇒ hạng tử đầu của $Q$.</span></div>`,
            say: "Lượt một, động tác chia. Lấy hạng tử cao nhất của số bị chia là hai X mũ bốn, chia cho hạng tử cao nhất của số chia là X bình, được hai X bình. Viết hai X bình vào ô thương, đó là hạng tử đầu tiên của Q." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Nhân</b> với cả số chia:</span></div>$$2X^2(X^2-3X+1)$$$$=2X^4-6X^3+2X^2$$`,
            say: "Động tác nhân. Lấy hai X bình nhân với cả số chia: hai X bình nhân X bình bằng hai X mũ bốn; hai X bình nhân trừ ba X bằng trừ sáu X mũ ba; hai X bình nhân một bằng hai X bình. Viết tích này thẳng cột với số bị chia." },
          { html: R`<div class="step"><b class="n">3</b><span><b>Trừ</b> (đổi dấu mọi hạng tử):<br>bậc 3: $-3+6=3$<br>bậc 2: $4-2=2$</span></div><div class="callout"><b>Hạ</b> $-5X+6$, còn:</div>$$3X^3+2X^2-5X+6$$`,
            say: "Trừ, nhớ đổi dấu cả ba hạng tử thành trừ hai X mũ bốn, cộng sáu X mũ ba, trừ hai X bình, rồi cộng. Bậc bốn triệt tiêu. Bậc ba: trừ ba cộng sáu bằng ba. Bậc hai: bốn trừ hai bằng hai. Hạ trừ năm X cộng sáu xuống, phần còn lại là ba X mũ ba cộng hai X bình trừ năm X cộng sáu." }
        ]},
        { title: "Lượt 2 và lượt 3", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">4</b><span><b>Chia:</b> $3X^3:X^2=3X$<br><b>Nhân:</b></span></div>$$3X(X^2-3X+1)$$$$=3X^3-9X^2+3X$$`,
            say: "Lượt hai. Chia: ba X mũ ba chia X bình bằng ba X, viết tiếp vào thương. Nhân: ba X nhân X bình bằng ba X mũ ba; ba X nhân trừ ba X bằng trừ chín X bình; ba X nhân một bằng ba X." },
          { html: R`<div class="step"><b class="n">5</b><span><b>Trừ:</b><br>bậc 2: $2+9=11$<br>bậc 1: $-5-3=-8$</span></div><div class="callout">Còn lại:</div>$$11X^2-8X+6$$`,
            say: "Trừ: đổi dấu tích thành trừ ba X mũ ba, cộng chín X bình, trừ ba X. Bậc ba triệt tiêu. Bậc hai: hai cộng chín bằng mười một. Bậc một: trừ năm trừ ba bằng trừ tám. Hạ số sáu. Phần còn lại là mười một X bình trừ tám X cộng sáu." },
          { html: R`<div class="step"><b class="n">6</b><span><b>Chia:</b> $11X^2:X^2=11$<br><b>Nhân:</b></span></div>$$11(X^2-3X+1)$$$$=11X^2-33X+11$$`,
            say: "Lượt ba. Chia: mười một X bình chia X bình bằng mười một, đó là hệ số tự do của thương. Nhân: mười một nhân X bình trừ ba X cộng một bằng mười một X bình trừ ba mươi ba X cộng mười một." },
          { html: R`<div class="step"><b class="n">7</b><span><b>Trừ:</b><br>bậc 1: $-8+33=25$<br>tự do: $6-11=-5$</span></div>$$25X-5$$<div class="callout">Bậc $1\lt2$ ⇒ <b>dừng</b>.</div>`,
            say: "Trừ: đổi dấu thành trừ mười một X bình, cộng ba mươi ba X, trừ mười một. Bậc hai triệt tiêu. Bậc một: trừ tám cộng ba mươi ba bằng hai mươi lăm. Số tự do: sáu trừ mười một bằng trừ năm. Phần còn lại hai mươi lăm X trừ năm có bậc một, nhỏ hơn hai, nên dừng." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả ý a</span></div>$$Q=2X^2+3X+11$$$$R=25X-5$$<div class="callout">Thử $X=1$: $P(1)=4$, và $(-1)\cdot16+20=4$ ✔</div>`,
            say: "Kết quả ý a: thương là hai X bình cộng ba X cộng mười một, dư là hai mươi lăm X trừ năm. Thử nhanh tại X bằng một: số bị chia bằng hai trừ ba cộng bốn trừ năm cộng sáu là bốn. Vế phải: số chia bằng trừ một, thương bằng mười sáu, dư bằng hai mươi, được bốn. Khớp." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: hệ số bất định", title: "So hệ số hai vế (≈ 2 phút)", scenes: [
        { title: "Đặt ẩn rồi đồng nhất", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, Cách 2</span>Viết $P=(X^2-3X+1)(2X^2+aX+b)+cX+d$ rồi so hệ số.</div>`,
            say: "Ý a, cách hai: hệ số bất định. Em hãy dừng video và thử làm theo cách này trước. Viết số bị chia bằng số chia nhân thương cộng dư, với thương là hai X bình cộng a X cộng b, dư là c X cộng d. Khai triển rồi so hệ số từ bậc cao xuống.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt đúng dạng:</span></div>$$Q=2X^2+aX+b$$$$R=cX+d$$<div class="callout">Hệ số $2$ đã biết: $X^2\cdot2X^2=2X^4$.</div>`,
            say: "Bước một, đặt dạng. Thương bậc hai, hệ số cao nhất phải là hai, vì X bình nhân hai X bình mới cho hai X mũ bốn. Dư bậc không quá một. Vậy chỉ còn bốn ẩn a, b, c, d, và ta có đúng bốn hệ số còn lại để so." },
          { html: R`<div class="step"><b class="n">2</b><span>Gom theo bậc của $(X^2-3X+1)Q+R$:</span></div><table class="mini"><tr><th>Bậc</th><th>Vế phải</th><th>Vế trái</th></tr><tr><td>3</td><td>$a-6$</td><td>$-3$</td></tr><tr><td>2</td><td>$b-3a+2$</td><td>$4$</td></tr><tr><td>1</td><td>$a-3b+c$</td><td>$-5$</td></tr><tr><td>0</td><td>$b+d$</td><td>$6$</td></tr></table>`,
            say: "Bước hai, khai triển và gom theo bậc. Bậc ba: X bình nhân a X và trừ ba X nhân hai X bình, được a trừ sáu. Bậc hai: b, trừ ba a, cộng hai. Bậc một: a, trừ ba b, cộng c. Bậc không: b cộng d. Cột bên phải của bảng là hệ số tương ứng của số bị chia." },
          { html: R`<div class="step"><b class="n">3</b><span>Giải từ trên xuống:<br>$a-6=-3$ ⇒ $a=3$<br>$b-9+2=4$ ⇒ $b=11$</span></div>`,
            say: "Bước ba, giải lần lượt. Phương trình bậc ba: a trừ sáu bằng trừ ba, suy ra a bằng ba. Phương trình bậc hai: thay a bằng ba, được b trừ chín cộng hai bằng bốn, suy ra b bằng mười một. Mỗi phương trình chỉ thêm đúng một ẩn mới." },
          { html: R`<div class="step"><b class="n">4</b><span>$3-33+c=-5$ ⇒ $c=25$<br>$11+d=6$ ⇒ $d=-5$</span></div>$$Q=2X^2+3X+11$$$$R=25X-5$$`,
            say: "Bậc một: ba trừ ba mươi ba cộng c bằng trừ năm, tức c trừ ba mươi bằng trừ năm, vậy c bằng hai mươi lăm. Bậc không: mười một cộng d bằng sáu, vậy d bằng trừ năm. Ra đúng thương và dư của cách một. Hệ này giải được từ trên xuống, không cần khử Gauss." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: chỉ lấy dư", title: "Thay X bình bằng 3X trừ 1 (≈ 1,5 phút)", scenes: [
        { title: "Hạ bậc liên tiếp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a, Cách 3</span>Từ số chia bằng $0$: $X^2=3X-1$. Hãy hạ $X^3$, $X^4$ xuống bậc 1.</div>`,
            say: "Ý a, cách ba: chỉ tìm dư. Em hãy dừng video và thử làm theo cách này trước. Coi số chia bằng không, tức X bình bằng ba X trừ một, rồi dùng quy tắc đó để hạ X mũ ba và X mũ bốn xuống còn bậc một.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Vì sao được thay?</span></div>$$X^2=(X^2-3X+1)+(3X-1)$$<div class="callout">$X^2$ và $3X-1$ sai khác một bội của số chia ⇒ <b>cùng dư</b>.</div>`,
            say: "Vì sao được phép thay? X bình bằng số chia cộng với ba X trừ một. Phần số chia chia hết, không đóng góp vào dư. Nên khi chia cho số chia, X bình và ba X trừ một có cùng phần dư. Đây không phải phương trình tìm X, mà chỉ là quy tắc tính dư." },
          { html: R`<div class="step"><b class="n">2</b><span>$X^3=X\cdot X^2$</span></div>$$X^3\to3X^2-X$$$$\to3(3X-1)-X=8X-3$$`,
            say: "Hạ X mũ ba. X mũ ba bằng X nhân X bình, thay được X nhân ba X trừ một, bằng ba X bình trừ X. Vẫn còn X bình, thay tiếp: ba nhân ba X trừ một, trừ X, bằng tám X trừ ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$X^4=X\cdot X^3$</span></div>$$X^4\to8X^2-3X$$$$\to8(3X-1)-3X=21X-8$$`,
            say: "Hạ X mũ bốn. Lấy kết quả của X mũ ba nhân thêm X: tám X bình trừ ba X. Lại thay X bình: tám nhân ba X trừ một, trừ ba X, bằng hai mươi mốt X trừ tám. Mỗi bậc chỉ cần nhân X rồi thay một lần." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay vào số bị chia:</span></div>$$R=2(21X-8)-3(8X-3)$$$$\quad+4(3X-1)-5X+6$$<div class="callout">Hệ số $X$: $42-24+12-5=25$<br>Tự do: $-16+9-4+6=-5$</div>`,
            say: "Thay tất cả vào số bị chia. Hai nhân hai mươi mốt X trừ tám, trừ ba nhân tám X trừ ba, cộng bốn nhân ba X trừ một, trừ năm X, cộng sáu. Hệ số của X: bốn mươi hai trừ hai mươi bốn cộng mười hai trừ năm bằng hai mươi lăm. Số tự do: trừ mười sáu cộng chín trừ bốn cộng sáu bằng trừ năm." },
          { html: R`$$R=25X-5$$<div class="box ex"><span class="lbl">Ghi nhớ</span>Cách 3 chỉ cho <b>dư</b>. Dùng để kiểm tra dư của Cách 1 rất tốt, vì tính theo đường hoàn toàn khác.</div>`,
            say: "Ta được dư hai mươi lăm X trừ năm, trùng khớp hoàn toàn. Cách này không cho thương, nhưng là phép kiểm tra rất đáng giá, vì nó tính theo một con đường hoàn toàn khác với đặt tính. Nếu hai cách ra cùng dư thì em gần như chắc chắn làm đúng." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: Horner", title: "Hạ, nhân, cộng (≈ 40 giây)", scenes: [
        { title: "Bảng Horner", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, Cách 1</span>Lập bảng Horner với $c=1$.</div>`,
            say: "Sang ý b, cách một: Horner. Em hãy dừng video và thử làm theo cách này trước. Số chia là X trừ một nên c bằng một. Viết đủ năm hệ số rồi hạ, nhân, cộng.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$c=1$; hạ $1$; rồi<br>$1\cdot1-2=-1$<br>$-1\cdot1+4=3$</span></div><table class="horner"><tr><td></td><td>1</td><td>−2</td><td>4</td><td>−6</td><td>8</td></tr><tr><td>c=1</td><td>1</td><td>−1</td><td>3</td><td></td><td></td></tr></table>`,
            say: "Hệ số của số bị chia là một, trừ hai, bốn, trừ sáu, tám. Hạ số một. Một nhân một cộng trừ hai bằng trừ một. Trừ một nhân một cộng bốn bằng ba. Ta đã có ba hệ số đầu của thương." },
          { html: R`<div class="step"><b class="n">2</b><span>$3\cdot1-6=-3$<br>$-3\cdot1+8=5$</span></div><table class="horner"><tr><td></td><td>1</td><td>−2</td><td>4</td><td>−6</td><td>8</td></tr><tr><td>c=1</td><td>1</td><td>−1</td><td>3</td><td>−3</td><td class="hl">5</td></tr></table>`,
            say: "Tiếp tục. Ba nhân một cộng trừ sáu bằng trừ ba. Trừ ba nhân một cộng tám bằng năm. Số cuối cùng năm là phần dư, bốn số trước nó là các hệ số của thương." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả ý b</span></div>$$Q=X^3-X^2+3X-3$$$$R=5$$`,
            say: "Vậy thương của ý b là X mũ ba trừ X bình cộng ba X trừ ba, dư là năm. So với ý a, ta mất chưa đến một phút. Đó là lợi thế của sơ đồ Horner khi số chia là bậc một dạng X trừ c." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: đặt tính", title: "Bốn lượt chia (≈ 2 phút)", scenes: [
        { title: "Đối chiếu với Horner", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, Cách 2</span>Đặt tính chia cho $X-1$, so các hệ số với bảng Horner.</div>`,
            say: "Ý b, cách hai: đặt tính. Em hãy dừng video và thử làm theo cách này trước. Làm giống ý a, rồi để ý các hệ số xuất hiện trong lúc chia so với bảng Horner vừa lập.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$X^4:X=X^3$; trừ $X^4-X^3$<br>còn $-X^3+4X^2-6X+8$</span></div><div class="step"><b class="n">2</b><span>$-X^3:X=-X^2$; trừ $-X^3+X^2$<br>còn $3X^2-6X+8$</span></div>`,
            say: "Lượt một: X mũ bốn chia X được X mũ ba, nhân với X trừ một rồi trừ; bậc ba trừ hai cộng một bằng trừ một. Lượt hai: trừ X mũ ba chia X được trừ X bình, nhân ra trừ X mũ ba cộng X bình, trừ đi; bậc hai bốn trừ một bằng ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$3X^2:X=3X$; trừ $3X^2-3X$<br>còn $-3X+8$</span></div><div class="step"><b class="n">4</b><span>$-3X:X=-3$; trừ $-3X+3$<br>còn $5$</span></div>`,
            say: "Lượt ba: ba X bình chia X được ba X, trừ ba X bình trừ ba X; bậc một trừ sáu cộng ba bằng trừ ba. Lượt bốn: trừ ba X chia X được trừ ba, trừ trừ ba X cộng ba; số tự do tám trừ ba bằng năm. Bậc không nhỏ hơn một nên dừng." },
          { html: R`$$Q=X^3-X^2+3X-3$$$$R=5$$<div class="callout">Đúng nhưng viết dài gấp ba Horner.</div>`,
            say: "Ghép lại được thương X mũ ba trừ X bình cộng ba X trừ ba, dư năm, khớp với Horner. Các hệ số một, trừ một, ba, trừ ba, năm xuất hiện y hệt. Đặt tính không sai, chỉ là viết dài gấp ba, lại dễ nhầm dấu ở mỗi lần trừ." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: tính P(1)", title: "Dư theo định lý Bézout (≈ 10 giây)", scenes: [
        { title: "Chỉ cần dư", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b, Cách 3</span>Tìm dư mà không chia.</div>`,
            say: "Ý b, cách ba. Em hãy dừng video và thử làm theo cách này trước. Không chia gì cả, hãy tìm dư chỉ bằng một phép thay số. Gợi ý: nghĩ xem giá trị nào của X làm cho số chia bằng không.", wait: 60 },
          { html: R`$$P(1)=1-2+4-6+8=5$$<div class="box thm"><span class="lbl">Ch. 0 §3.5 — Bézout</span>Dư khi chia cho $X-1$ là $P(1)$.</div>`,
            say: "Theo định lý Bézout, dư khi chia cho X trừ một bằng P của một. Thay X bằng một, ta chỉ việc cộng các hệ số: một trừ hai cộng bốn trừ sáu cộng tám bằng năm. Đúng bằng dư đã tìm." },
          { html: R`<div class="callout">Đề chỉ hỏi dư ⇒ dừng.<br>Cần thương: $P-5=(X-1)Q$, nhưng dùng Horner vẫn nhanh hơn.</div>`,
            say: "Nếu đề chỉ hỏi dư thì dừng ở đây, mười giây là xong. Còn đề này hỏi cả thương, nên ta vẫn cần Horner. Cách ba lúc này đóng vai trò kiểm tra số cuối của bảng Horner." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Cho</th><th>Thời gian</th></tr><tr><td>a1. Đặt tính</td><td>$Q$, $R$</td><td>2 phút</td></tr><tr><td>a2. Bất định</td><td>$Q$, $R$</td><td>2 phút</td></tr><tr><td>a3. Thay $X^2$</td><td>chỉ $R$</td><td>1,5 phút</td></tr><tr><td>b1. Horner</td><td>$Q$, $R$</td><td>40 giây</td></tr><tr><td>b2. Đặt tính</td><td>$Q$, $R$</td><td>2 phút</td></tr><tr><td>b3. $P(1)$</td><td>chỉ $R$</td><td>10 giây</td></tr></table>`,
            say: "So sánh các cách. Ý a: đặt tính và hệ số bất định đều khoảng hai phút và cho cả thương lẫn dư; cách thay X bình nhanh hơn một chút nhưng chỉ cho dư. Ý b: Horner bốn mươi giây, đặt tính hai phút, còn tính P của một chỉ mười giây nhưng chỉ cho dư. Kiến thức đều ở chương không, mục ba." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span><b>Ý a: đặt tính</b>, kiểm dư bằng Cách 3.<br><b>Ý b: Horner.</b><br>Quy tắc: số chia bậc 1 ⇒ Horner; bậc $\ge2$ ⇒ đặt tính.</div>`,
            say: "Kết luận. Ý a chọn đặt tính, nếu còn thời gian thì kiểm dư bằng cách thay X bình. Ý b chọn Horner. Quy tắc chung khi gặp bài tương tự: số chia bậc một thì Horner, bậc hai trở lên thì đặt tính. Hệ số bất định là phương án dự phòng, hoặc dùng khi đề có tham số." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 10 giây tại $X=1$ (ý a)</span>$P(1)=4$<br>Vế phải:<br>$(1-3+1)(2+3+11)+25-5$<br>$=-16+20=4$ ✔</div>`,
            say: "Mẹo thử lại mười giây: thay X bằng một vào đẳng thức chia của ý a. Vế trái là bốn. Vế phải: số chia tại một bằng trừ một, thương bằng hai cộng ba cộng mười một là mười sáu, dư bằng hai mươi lăm trừ năm là hai mươi. Trừ mười sáu cộng hai mươi bằng bốn. Khớp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Trừ phải đổi dấu <b>mọi</b> hạng tử:<br>$-3X^3-(-6X^3)=3X^3$.<br>• Dừng khi bậc dư <b>nhỏ hơn</b> bậc số chia.</div>`,
            say: "Hai bẫy hay gặp nhất. Một: khi trừ phải đổi dấu mọi hạng tử. Ví dụ trừ ba X mũ ba trừ đi trừ sáu X mũ ba phải ra ba X mũ ba, không phải trừ chín X mũ ba. Hai: chỉ dừng khi bậc phần còn lại nhỏ hơn bậc số chia; hai mươi lăm X trừ năm bậc một, nhỏ hơn hai, nên dừng." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo nhìn nhanh</span>Nhìn bậc số chia trước khi đặt bút.<br>$\deg Q=\deg P-\deg$ (số chia).<br>a) $4-2=2$ &nbsp; b) $4-1=3$</div>`,
            say: "Mẹo nhìn nhanh. Trước khi đặt bút, em tính bậc của thương: lấy bậc số bị chia trừ bậc số chia. Ý a thương bậc hai, ý b thương bậc ba. Nếu làm xong mà bậc thương khác con số này thì chắc chắn đã sót một lượt chia hoặc viết thiếu hệ số." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box q"><span class="lbl">Đáp số ý a</span></div>$$Q=2X^2+3X+11$$$$R=25X-5$$`,
            say: "Tổng kết. Đáp số ý a: thương là hai X bình cộng ba X cộng mười một, dư là hai mươi lăm X trừ năm. Phép chia cho đa thức bậc hai này ta làm bằng đặt tính, và đã kiểm lại bằng hệ số bất định cùng mẹo thay X bình." },
          { html: R`<div class="box q"><span class="lbl">Đáp số ý b</span></div>$$Q=X^3-X^2+3X-3$$$$R=5$$<div class="callout">Bậc 1 ⇒ Horner · bậc $\ge2$ ⇒ đặt tính · chỉ cần dư ⇒ thay.</div>`,
            say: "Đáp số ý b: thương là X mũ ba trừ X bình cộng ba X trừ ba, dư năm. Điều mang theo vào phòng thi: nhìn bậc số chia để chọn công cụ, đổi dấu cẩn thận khi trừ, và luôn thử lại bằng một giá trị X đơn giản. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
