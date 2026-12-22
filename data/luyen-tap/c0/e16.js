/* Video giải bài — Chương 0, e16: Bài 16 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e16"] = {
    id: "g-e16", title: "Bài 16 — Tìm nghiệm hữu tỉ của ba đa thức: hạ bậc, tách chẵn lẻ và định vị bằng đồ thị", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Ba đa thức", kind: "hook", steps: [
          { html: R`<h3>Bài 16 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm nghiệm hữu tỉ:<br>1) $X^3-6X^2+15X-14$<br>2) $X^5-2X^4-4X^3+4X^2-5X+6$<br>3) $10X^4-13X^3+15X^2-18X-24$</div>`,
            say: "Chào em. Đây là video bài mười sáu của giáo trình: tìm nghiệm hữu tỉ của ba đa thức. Câu một là bậc ba. Câu hai là bậc năm. Câu ba là bậc bốn với các hệ số mười, trừ mười ba, mười lăm, trừ mười tám, trừ hai mươi tư. Độ khó tăng dần, và câu ba có một bất ngờ." },
          { html: R`<div class="chips"><span class="chip c1">Câu 1: $a_n=1$, $a_0=-14$</span><span class="chip c2">Câu 2: $a_n=1$, $a_0=6$</span><span class="chip c3">Câu 3: $a_n=10$, $a_0=-24$</span></div><div class="callout">Hệ số cao nhất bằng $1$ ⇒ nghiệm hữu tỉ (nếu có) là <b>số nguyên</b>.</div>`,
            say: "Gạch chân dữ kiện. Ở câu một và câu hai, hệ số cao nhất bằng một, nên mẫu số chỉ có thể là một: nghiệm hữu tỉ nếu có thì là số nguyên. Câu ba có hệ số cao nhất là mười và hệ số tự do là trừ hai mươi tư, danh sách ứng viên sẽ dài và có nhiều phân số." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 và bản đồ lời giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: tìm nghiệm hữu tỉ</span></div><div class="box def"><span class="lbl">Ba bước</span>Liệt kê ứng viên → thử bằng Horner, có nghiệm thì hạ bậc → kết luận đủ (có thể <b>không có</b>).</div>`,
            say: "Cả ba câu đều thuộc dạng mười một, tìm nghiệm hữu tỉ. Khung chung gồm ba bước: liệt kê ứng viên, thử bằng Horner và hạ bậc khi gặp nghiệm, rồi kết luận đầy đủ. Kết luận đầy đủ có thể là: đa thức này không có nghiệm hữu tỉ nào." },
          { html: R`<table class="mini"><tr><th>Câu</th><th>Cách 1</th><th>Cách 2</th></tr><tr><td>1</td><td>Horner</td><td>đặt $Y=X-2$</td></tr><tr><td>2</td><td>Horner liên tiếp</td><td>tách chẵn – lẻ</td></tr><tr><td>3</td><td>lọc rồi thử</td><td>đồ thị lồi<br>+ định vị</td></tr></table>`,
            say: "Mỗi câu có hai cách. Câu một: Horner, hoặc đổi biến để khử số hạng bậc hai. Câu hai: Horner liên tiếp, hoặc tách phần bậc chẵn và bậc lẻ. Câu ba: lọc ứng viên rồi thử, hoặc dùng đồ thị để khoanh vùng nghiệm thực, đây là phần trọng tâm của video." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công cụ cho sáu lời giải", scenes: [
        { title: "Định lý, Horner, bộ lọc, đồ thị lồi", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.8</span>$\dfrac pq$ tối giản là nghiệm ⇒ $p\mid a_0$, $q\mid a_n$.</div><div class="box thm"><span class="lbl">Ch. 0 §3.5</span>Horner; $c$ là nghiệm $\iff P=(X-c)Q$.</div>`,
            say: "Công cụ cơ bản. Mục ba chấm tám: phân số tối giản p trên q là nghiệm thì p chia hết hệ số tự do, q chia hết hệ số cao nhất. Mục ba chấm năm: sơ đồ Horner để thử và chia, cùng định lý Bézout, c là nghiệm khi đa thức chia hết cho x trừ c." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — bộ lọc</span>$\dfrac pq$ là nghiệm ⇒ $(p-q)\mid P(1)$ và $(p+q)\mid P(-1)$.</div>`,
            say: "Công cụ thứ hai nằm ngoài giáo trình, là bộ lọc ứng viên: nếu p trên q là nghiệm thì p trừ q phải chia hết giá trị tại một, và p cộng q phải chia hết giá trị tại trừ một. Bộ lọc này chỉ dùng để loại, không chứng minh được số nào là nghiệm." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao lọc được?</span>$X=1+t$: đa thức theo $t$ hệ số nguyên, hệ số tự do $P(1)$, nghiệm $t=\frac{p-q}q$ tối giản ⇒ $(p-q)\mid P(1)$.<br>$X=-1+t$ cho $(p+q)\mid P(-1)$.</div>`,
            say: "Vì sao đúng? Đặt x bằng một cộng t. Đa thức theo t vẫn hệ số nguyên, hệ số tự do là P của một, và có nghiệm t bằng p trừ q trên q, vẫn tối giản. Theo chính định lý mục ba chấm tám, p trừ q chia hết P của một. Đặt x bằng trừ một cộng t thì được điều kiện thứ hai." },
          { html: R`<div class="box thm"><span class="lbl">Giải tích lớp 12 (ngoài giáo trình)</span>$P''\gt0$ trên $\mathbb R$ ⇒ đồ thị lồi ⇒ $P$ có <b>nhiều nhất 2</b> nghiệm thực.<br>$P(a)P(b)\lt0$ ⇒ có nghiệm trong $(a,b)$.</div>`,
            say: "Công cụ cho câu ba, mượn từ giải tích, ngoài giáo trình đại số. Nếu đạo hàm cấp hai dương với mọi x thì đồ thị lồi, một đường lồi cắt trục hoành nhiều nhất hai lần. Và theo định lý giá trị trung gian, đa thức đổi dấu giữa a và b thì có nghiệm nằm giữa a và b." }
        ]}
      ]},

      /* ================= Ý 1 ================= */
      { sec: "Ý 1) — Cách 1", title: "Ứng viên và Horner (≈ 1,5 phút)", scenes: [
        { title: "Câu 1 bằng Horner", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 1</span>$X^3-6X^2+15X-14$: ứng viên nào? Có bỏ được số âm không?</div>`,
            say: "Câu một, cách một. Em hãy dừng video và thử làm theo cách này trước. Viết danh sách ứng viên, rồi nhìn dấu của các hệ số xem có bỏ được cả một nửa danh sách không, sau đó thử.", wait: 75 },
          { html: R`$$\pm1,\ \pm2,\ \pm7,\ \pm14$$<div class="callout">Hệ số đan dấu $+,-,+,-$: với $X\lt0$ mọi số hạng đều âm ⇒ $P(X)\lt0$. <b>Bỏ hết số âm.</b></div>`,
            say: "Ước của mười bốn là một, hai, bảy, mười bốn, cả hai dấu, tám ứng viên. Hệ số đan dấu cộng, trừ, cộng, trừ. Khi x âm thì x mũ ba âm, trừ sáu x bình âm, mười lăm x âm, và trừ mười bốn âm. Tổng luôn âm, nên không có nghiệm âm. Còn một, hai, bảy, mười bốn." },
          { html: R`$$P(1)=1-6+15-14=-4$$$$P(2)=8-24+30-14=0$$`,
            say: "Thử một: một trừ sáu cộng mười lăm trừ mười bốn bằng trừ bốn, khác không. Thử hai: tám trừ hai mươi tư cộng ba mươi trừ mười bốn bằng không. Vậy hai là một nghiệm hữu tỉ. Bây giờ hạ bậc ngay." },
          { html: R`<table class="mini"><tr><th></th><th>1</th><th>−6</th><th>15</th><th>−14</th></tr><tr><td>$c=2$</td><td>1</td><td>−4</td><td>7</td><td>0</td></tr></table>$$P=(X-2)(X^2-4X+7)$$`,
            say: "Horner với c bằng hai. Hạ một. Một nhân hai cộng trừ sáu bằng trừ bốn. Trừ bốn nhân hai cộng mười lăm bằng bảy. Bảy nhân hai cộng trừ mười bốn bằng không. Vậy đa thức bằng x trừ hai nhân x bình trừ bốn x cộng bảy." },
          { html: R`$$\Delta'=4-7=-3\lt0$$<div class="box sum"><span class="lbl">Câu 1</span>Nghiệm hữu tỉ duy nhất: $X=2$.</div>`,
            say: "Tam thức x bình trừ bốn x cộng bảy có delta phẩy bằng bốn trừ bảy, bằng trừ ba, âm, nên không có nghiệm thực. Kết luận câu một: đa thức có đúng một nghiệm hữu tỉ, là hai. Đây cũng là nghiệm thực duy nhất." }
        ]}
      ]},
      { sec: "Ý 1) — Cách 2", title: "Đổi biến Y = X − 2 (≈ 1 phút)", scenes: [
        { title: "Khử số hạng bậc hai", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Đặt $Y=X-2$ (vì $-\frac{b}{3a}=2$). Viết $P$ theo $Y$.</div>`,
            say: "Cách hai cho câu một. Em hãy dừng video và thử làm theo cách này trước. Đây là bước đầu của phương pháp Cardano ở mục ba chấm tám: đặt x bằng trừ b chia ba a cộng y, ở đây là hai cộng y, để số hạng bậc hai biến mất.", wait: 60 },
          { html: R`$$(Y+2)^3=Y^3+6Y^2+12Y+8$$$$-6(Y+2)^2=-6Y^2-24Y-24$$$$15(Y+2)-14=15Y+16$$`,
            say: "Khai triển từng phần. Y cộng hai tất cả mũ ba bằng y mũ ba cộng sáu y bình cộng mười hai y cộng tám. Trừ sáu nhân bình phương bằng trừ sáu y bình trừ hai mươi tư y trừ hai mươi tư. Phần còn lại bằng mười lăm y cộng mười sáu." },
          { html: R`$$P=Y^3+3Y=Y(Y^2+3)$$<div class="callout">$Y^2+3\gt0$ ⇒ nghiệm thực duy nhất $Y=0$, tức $X=2$ ✔</div>`,
            say: "Cộng lại: y mũ ba; sáu y bình trừ sáu y bình bằng không; mười hai y trừ hai mươi tư y cộng mười lăm y bằng ba y; tám trừ hai mươi tư cộng mười sáu bằng không. Còn y nhân y bình cộng ba. Nghiệm thực duy nhất là y bằng không, tức x bằng hai." }
        ]}
      ]},

      /* ================= Ý 2 ================= */
      { sec: "Ý 2) — Cách 1", title: "Horner liên tiếp (≈ 3 phút)", scenes: [
        { title: "Hạ từ bậc năm xuống bậc hai", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 2</span>$X^5-2X^4-4X^3+4X^2-5X+6$. Hạ bậc liên tiếp cho đến khi còn bậc 2.</div>`,
            say: "Câu hai, cách một. Em hãy dừng video và thử làm theo cách này trước. Lập ứng viên, thử, và mỗi lần trúng thì hạ bậc ngay rồi thử tiếp trên thương, cho đến khi còn bậc hai.", wait: 90 },
          { html: R`$$\pm1,\ \pm2,\ \pm3,\ \pm6$$$$P(1)=1-2-4+4-5+6=0$$<div class="callout">Tổng hệ số bằng $0$ ⇒ $X=1$ là nghiệm.</div>`,
            say: "Ước của sáu là một, hai, ba, sáu, cả hai dấu. Luôn tính tổng hệ số trước: một trừ hai trừ bốn cộng bốn trừ năm cộng sáu bằng không. Vậy một là nghiệm, ta được nghiệm đầu tiên mà gần như không mất công." },
          { html: R`<table class="mini"><tr><th>Hệ số</th><th>Tính ($c=1$)</th><th>Được</th></tr><tr><td>1</td><td>hạ xuống</td><td>1</td></tr><tr><td>−2</td><td>$1-2$</td><td>−1</td></tr><tr><td>−4</td><td>$-1-4$</td><td>−5</td></tr><tr><td>4</td><td>$-5+4$</td><td>−1</td></tr><tr><td>−5</td><td>$-1-5$</td><td>−6</td></tr><tr><td>6</td><td>$-6+6$</td><td>0</td></tr></table>`,
            say: "Horner với c bằng một, thầy viết theo cột dọc cho dễ xem. Hạ một. Một cộng trừ hai là trừ một. Trừ một cộng trừ bốn là trừ năm. Trừ năm cộng bốn là trừ một. Trừ một cộng trừ năm là trừ sáu. Trừ sáu cộng sáu là không. Thương có hệ số một, trừ một, trừ năm, trừ một, trừ sáu." },
          { html: R`$$Q_1=X^4-X^3-5X^2-X-6$$$$Q_1(3)=81-27-45-3-6=0$$<table class="mini"><tr><th></th><th>1</th><th>−1</th><th>−5</th><th>−1</th><th>−6</th></tr><tr><td>$c=3$</td><td>1</td><td>2</td><td>1</td><td>2</td><td>0</td></tr></table>`,
            say: "Thương bậc bốn có hệ số tự do trừ sáu. Thử ba: tám mươi mốt trừ hai mươi bảy trừ bốn mươi lăm trừ ba trừ sáu bằng không. Chia tiếp bằng Horner với c bằng ba, hàng kết quả là một, hai, một, hai, dư không." },
          { html: R`$$Q_2=X^3+2X^2+X+2$$<div class="callout">Hệ số đều dương ⇒ chỉ còn thử số âm: $-1,\ -2$.</div>$$Q_2(-2)=-8+8-2+2=0$$`,
            say: "Thương mới là x mũ ba cộng hai x bình cộng x cộng hai. Mọi hệ số dương nên không còn nghiệm dương. Hệ số tự do là hai, chỉ còn thử trừ một và trừ hai. Tại trừ hai: trừ tám cộng tám trừ hai cộng hai bằng không. Được nghiệm thứ ba." },
          { html: R`<table class="mini"><tr><th></th><th>1</th><th>2</th><th>1</th><th>2</th></tr><tr><td>$c=-2$</td><td>1</td><td>0</td><td>1</td><td>0</td></tr></table>$$P=(X-1)(X-3)(X+2)(X^2+1)$$<div class="box sum"><span class="lbl">Câu 2</span>Nghiệm hữu tỉ: $1,\ 3,\ -2$.</div>`,
            say: "Chia cho x cộng hai, được hàng một, không, một, dư không, tức thương x bình cộng một. Nhân tử này luôn dương. Vậy đa thức bằng x trừ một, nhân x trừ ba, nhân x cộng hai, nhân x bình cộng một. Ba nghiệm hữu tỉ là một, ba và trừ hai." }
        ]}
      ]},
      { sec: "Ý 2) — Cách 2", title: "Tách phần chẵn và phần lẻ (≈ 2 phút)", scenes: [
        { title: "Lộ nhân tử chung", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Phần lẻ $X^5-4X^3-5X$, phần chẵn $-2X^4+4X^2+6$. Tìm nhân tử chung.</div>`,
            say: "Cách hai cho câu hai. Em hãy dừng video và thử làm theo cách này trước. Gom các số hạng bậc lẻ, gom các số hạng bậc chẵn, phân tích từng nhóm theo x bình và tìm nhân tử chung.", wait: 75 },
          { html: R`$$X^5-4X^3-5X=X(X^4-4X^2-5)$$$$=X(X^2+1)(X^2-5)$$`,
            say: "Phần lẻ: đặt x ra ngoài, còn x mũ bốn trừ bốn x bình trừ năm. Coi x bình là ẩn t, tam thức t bình trừ bốn t trừ năm có nghiệm trừ một và năm. Vậy phần lẻ bằng x nhân x bình cộng một, nhân x bình trừ năm." },
          { html: R`$$-2X^4+4X^2+6=-2(X^4-2X^2-3)$$$$=-2(X^2+1)(X^2-3)$$`,
            say: "Phần chẵn: đặt trừ hai ra ngoài, còn x mũ bốn trừ hai x bình trừ ba. Tam thức theo t là t bình trừ hai t trừ ba, nghiệm trừ một và ba. Vậy phần chẵn bằng trừ hai nhân x bình cộng một, nhân x bình trừ ba. Nhân tử chung đã lộ ra: x bình cộng một." },
          { html: R`$$P=(X^2+1)\,\big[X(X^2-5)-2(X^2-3)\big]$$$$P=(X^2+1)(X^3-2X^2-5X+6)$$`,
            say: "Đặt x bình cộng một ra ngoài. Trong ngoặc còn x nhân x bình trừ năm, trừ hai nhân x bình trừ ba. Khai triển được x mũ ba trừ hai x bình trừ năm x cộng sáu. Từ bậc năm ta xuống thẳng bậc ba chỉ bằng gom nhóm." },
          { html: R`$$X^3-2X^2-5X+6$$$$=(X-1)(X-3)(X+2)$$<div class="callout">Tổng hệ số $0$ ⇒ có $X=1$; thương $X^2-X-6$ ✔</div>`,
            say: "Bậc ba này có tổng hệ số bằng không nên nhận nghiệm một. Chia Horner được thương x bình trừ x trừ sáu, có hai nghiệm ba và trừ hai. Cùng đáp số với cách một: một, ba, trừ hai, và tiết kiệm được khoảng một phút." }
        ]}
      ]},

      /* ================= Ý 3 ================= */
      { sec: "Ý 3) — Cách 1", title: "Lọc ứng viên rồi thử (≈ 8 phút)", scenes: [
        { title: "Bốn mươi ứng viên", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 3</span>$10X^4-13X^3+15X^2-18X-24$. Đếm ứng viên, tính $P(\pm1)$, lọc.</div>`,
            say: "Câu ba, cách một. Em hãy dừng video và thử làm theo cách này trước. Đếm xem có bao nhiêu ứng viên, tính giá trị tại một và trừ một, rồi dùng bộ lọc để rút ngắn danh sách.", wait: 120 },
          { html: R`$$p\mid24:\ 1,2,3,4,6,8,12,24$$$$q\mid10:\ 1,2,5,10$$<div class="callout">Phân số tối giản: $20$ số dương, tính cả dấu là <b>40</b>.</div>`,
            say: "Tử số chạy trong tám ước của hai mươi tư, mẫu số trong bốn ước của mười. Bỏ các phân số trùng nhau sau khi rút gọn: mẫu một có tám số, mẫu năm có tám số, mẫu hai và mẫu mười mỗi loại hai số. Tổng hai mươi số dương, kể cả dấu là bốn mươi ứng viên." },
          { html: R`$$P(1)=10-13+15-18-24=-30$$$$P(-1)=10+13+15+18-24=32$$`,
            say: "Tính giá trị tại một: mười trừ mười ba cộng mười lăm trừ mười tám trừ hai mươi tư bằng trừ ba mươi. Tại trừ một: mười cộng mười ba cộng mười lăm cộng mười tám trừ hai mươi tư bằng ba mươi hai. Một và trừ một không phải nghiệm." },
          { html: R`<div class="box def"><span class="lbl">Điều kiện giữ lại</span>$(p-q)\mid30$ và $(p+q)\mid32$</div><div class="box ex"><span class="lbl">Mẹo lọc nhanh</span>Lọc $(p+q)$ trước: ước của $32$ chỉ là lũy thừa của $2$.</div>`,
            say: "Ứng viên chỉ được giữ khi p trừ q chia hết ba mươi và p cộng q chia hết ba mươi hai. Nên lọc bằng tổng trước, vì ba mươi hai chỉ có các ước là lũy thừa của hai, điều kiện này rất khắt khe. Ví dụ ba phần hai có tổng năm, loại ngay." },
          { html: R`<div class="chips"><span class="chip c1">$-2$</span><span class="chip c2">$-\frac32$</span><span class="chip c3">$-\frac12$</span><span class="chip c4">$-\frac15$</span><span class="chip c5">$\frac35$</span><span class="chip c1">$3$</span></div><div class="callout">Từ $40$ còn $6$ số (đã bỏ $\pm1$).</div>`,
            say: "Lọc xong, ngoài một và trừ một đã loại, chỉ còn sáu số: trừ hai, trừ ba phần hai, trừ một phần hai, trừ một phần năm, ba phần năm, và ba. Từ bốn mươi xuống sáu. Bây giờ thay từng số vào đa thức." },
          { html: R`$$P(-2)=336$$$$P\left(-\tfrac32\right)=\tfrac{525}{4}$$$$P\left(-\tfrac12\right)=-9$$<div class="callout">$P(-2)=160+104+60+36-24$</div>`,
            say: "Tại trừ hai: một trăm sáu mươi cộng một trăm linh tư cộng sáu mươi cộng ba mươi sáu trừ hai mươi tư bằng ba trăm ba mươi sáu. Tại trừ ba phần hai được năm trăm hai mươi lăm phần tư. Tại trừ một phần hai được trừ chín. Cả ba khác không." },
          { html: R`$$P\left(-\tfrac15\right)=-\tfrac{492}{25}$$$$P\left(\tfrac35\right)=-\tfrac{3864}{125}$$$$P(3)=516$$<div class="box sum"><span class="lbl">Câu 3</span><b>Không có nghiệm hữu tỉ.</b></div>`,
            say: "Tại trừ một phần năm được trừ bốn trăm chín mươi hai phần hai mươi lăm. Tại ba phần năm được trừ ba nghìn tám trăm sáu mươi tư phần một trăm hai mươi lăm. Tại ba được năm trăm mười sáu. Không số nào bằng không, mà các số khác đã bị loại bằng điều kiện cần. Vậy đa thức không có nghiệm hữu tỉ." }
        ]}
      ]},
      { sec: "Ý 3) — Cách 2", title: "Đồ thị lồi và định vị nghiệm (≈ 4 phút)", scenes: [
        { title: "Nhiều nhất hai nghiệm thực", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $P''$, xét dấu. Rồi tìm hai khoảng chứa nghiệm thực.</div>`,
            say: "Cách hai cho câu ba, phần đáng học nhất. Em hãy dừng video và thử làm theo cách này trước. Lấy đạo hàm hai lần, xét dấu, rồi tính giá trị tại vài điểm đẹp để khoanh vùng các nghiệm thực.", wait: 120 },
          { html: R`$$P'(X)=40X^3-39X^2+30X-18$$$$P''(X)=120X^2-78X+30$$`,
            say: "Đạo hàm cấp một: bốn mươi x mũ ba trừ ba mươi chín x bình cộng ba mươi x trừ mười tám. Đạo hàm cấp hai: một trăm hai mươi x bình trừ bảy mươi tám x cộng ba mươi. Đạo hàm cấp hai là một tam thức, xét dấu rất dễ." },
          { html: R`$$\Delta=78^2-4\cdot120\cdot30$$$$=6084-14400\lt0$$<div class="callout">$P''\gt0$ mọi $X$ ⇒ đồ thị lồi ⇒ nhiều nhất <b>2</b> nghiệm thực.</div>`,
            say: "Biệt thức bằng bảy mươi tám bình trừ bốn nhân một trăm hai mươi nhân ba mươi, tức sáu nghìn không trăm tám mươi tư trừ mười bốn nghìn bốn trăm, âm. Hệ số đầu dương nên đạo hàm cấp hai luôn dương. Đồ thị lồi, cắt trục hoành nhiều nhất hai lần." },
          { html: R`<table class="mini"><tr><th>$X$</th><th>$P(X)$</th><th>Dấu</th></tr><tr><td>$-1$</td><td>32</td><td>+</td></tr><tr><td>$-\frac12$</td><td>−9</td><td>−</td></tr><tr><td>$1$</td><td>−30</td><td>−</td></tr><tr><td>$2$</td><td>56</td><td>+</td></tr></table>`,
            say: "Tính bốn giá trị. Tại trừ một là ba mươi hai, dương. Tại trừ một phần hai là trừ chín, âm. Tại một là trừ ba mươi, âm. Tại hai: một trăm sáu mươi trừ một trăm linh tư cộng sáu mươi trừ ba mươi sáu trừ hai mươi tư bằng năm mươi sáu, dương." },
          { html: R`<div class="box thm"><span class="lbl">Định vị</span>Đổi dấu ⇒ một nghiệm trong $\left(-1,-\frac12\right)$, một nghiệm trong $(1,2)$.<br>Nhiều nhất 2 ⇒ <b>đó là tất cả</b>.</div>`,
            say: "Đa thức đổi dấu từ dương sang âm giữa trừ một và trừ một phần hai, nên có một nghiệm trong khoảng đó. Lại đổi dấu từ âm sang dương giữa một và hai, có thêm một nghiệm. Đã đủ hai, mà nhiều nhất chỉ có hai, nên mọi nghiệm thực đều nằm trong hai khoảng này." },
          { html: R`<div class="box sum"><span class="lbl">Đối chiếu danh sách đã lọc</span>$-2,\ -\frac32,\ -\frac12,\ -\frac15,\ \frac35,\ 3$<br>Không số nào nằm <b>bên trong</b> hai khoảng.</div><div class="callout">$-\frac12$ là đầu mút và $P(-\frac12)=-9\ne0$.</div>`,
            say: "Một nghiệm hữu tỉ, nếu có, phải vừa nằm trong danh sách đã lọc, vừa là nghiệm thực, tức nằm trong một trong hai khoảng. Soát sáu số: không số nào lọt vào bên trong. Trừ một phần hai chỉ là đầu mút, và giá trị tại đó là trừ chín, khác không. Vậy không có nghiệm hữu tỉ." },
          { html: R`<div class="box pf"><span class="lbl">Kết luận câu 3</span>Đa thức $10X^4-13X^3+15X^2-18X-24$ <b>không có nghiệm hữu tỉ</b>; hai nghiệm thực của nó đều vô tỉ. $\quad\square$</div>`,
            say: "Kết luận: đa thức không có nghiệm hữu tỉ. Nó vẫn có đúng hai nghiệm thực, và vì không hữu tỉ nên cả hai là số vô tỉ. Lập luận chặt chẽ gồm ba mảnh: bộ lọc cần, đồ thị lồi cho nhiều nhất hai nghiệm, và định lý giá trị trung gian chỉ chỗ của hai nghiệm đó. Đề được giữ nguyên như giáo trình." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Câu</th><th>Cách</th><th>Chương</th><th>Giờ</th></tr><tr><td>1</td><td>Horner 🏆<br>$Y=X-2$</td><td>0</td><td>1,5 phút<br>1 phút</td></tr><tr><td>2</td><td>Horner<br>chẵn – lẻ 🏆</td><td>0</td><td>3 phút<br>2 phút</td></tr><tr><td>3</td><td>lọc + thử<br>đồ thị 🏆</td><td>0, giải tích</td><td>8 phút<br>4 phút</td></tr></table>`,
            say: "So sánh thời gian. Câu một: Horner khoảng một phút rưỡi, đổi biến khoảng một phút nhưng phải đoán đúng phép đổi. Câu hai: Horner ba phút, tách chẵn lẻ hai phút. Câu ba: lọc rồi thử tám phút, lọc rồi định vị chỉ bốn phút, giảm một nửa." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn</span>Câu 1: ứng viên + xét dấu.<br>Câu 2: tách chẵn – lẻ hoặc Horner.<br>Câu 3: lọc bằng $P(\pm1)$ rồi <b>định vị</b>.</div>`,
            say: "Chọn khi thi. Câu một: ứng viên kèm xét dấu rồi Horner. Câu hai: tách chẵn lẻ nếu nhìn ra, không thì Horner liên tiếp. Câu ba: lọc bằng giá trị tại một và trừ một rồi định vị, đỡ phải thay sáu số, trong đó có những phân số mẫu năm rất dễ tính nhầm." },
          { html: R`<div class="box def"><span class="lbl">Quy tắc chung</span>Danh sách ngắn ⇒ Horner. Danh sách dài ⇒ lọc. Vẫn dài hoặc nghi “không có” ⇒ khoanh vùng nghiệm thực.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự: danh sách ứng viên ngắn thì cứ Horner. Danh sách dài thì lọc trước. Nếu thử mãi không trúng và nghi là không có, hãy khoanh vùng nghiệm thực bằng dấu của đa thức, vì chỉ những ứng viên nằm trong vùng đó mới đáng thử. Nếu dùng kiến thức giải tích, nhớ viết rõ lập luận." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Luôn tính trước</span>$P(1)$ = tổng hệ số, và $P(-1)$: vừa thử hai ứng viên, vừa có số để lọc.</div><div class="box ex"><span class="lbl">Sau khi hạ bậc</span>Danh sách rút theo hệ số tự do mới.</div>`,
            say: "Hai mẹo tiết kiệm nhất. Luôn tính giá trị tại một và trừ một đầu tiên, vì vừa thử được hai ứng viên, vừa có số để lọc các ứng viên khác. Và sau mỗi lần hạ bậc, lập lại danh sách theo hệ số tự do mới, ở câu hai hệ số tự do giảm từ sáu xuống còn hai, nên số ứng viên ít đi rõ rệt." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy câu 3</span>• Chỉ thử số nguyên là <b>thiếu</b>: còn mẫu $2,5,10$.<br>• Thử vài số rồi kết luận “không có” là chưa đủ: phải loại <b>hết</b>.<br>• Không có nghiệm hữu tỉ ≠ vô nghiệm thực.</div>`,
            say: "Ba bẫy của câu ba. Một: chỉ thử số nguyên, bỏ sót các phân số mẫu hai, năm, mười. Hai: thử vài số không được rồi vội kết luận; muốn nói không có thì phải nêu lý do đã loại hết. Ba: nhầm không có nghiệm hữu tỉ với vô nghiệm, trong khi đa thức này có hai nghiệm thực." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 20 giây (câu 2)</span>Thay $X=2$ vào dạng tích:<br>$1\cdot(-1)\cdot4\cdot5=-20$<br>$P(2)=32-32-32+16-10+6=-20$ ✔</div>`,
            say: "Cách thử lại dạng phân tích trong hai mươi giây: thay một số chưa dùng vào cả hai dạng. Với câu hai, thay hai vào dạng tích: một nhân trừ một nhân bốn nhân năm bằng trừ hai mươi. Thay vào đa thức ban đầu: ba mươi hai trừ ba mươi hai trừ ba mươi hai cộng mười sáu trừ mười cộng sáu cũng bằng trừ hai mươi." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số ba câu", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>1) $2$<br>2) $1,\ 3,\ -2$<br>3) <b>không có</b> nghiệm hữu tỉ</div>`,
            say: "Đáp số ba câu. Câu một: nghiệm hữu tỉ duy nhất là hai. Câu hai: ba nghiệm hữu tỉ là một, ba và trừ hai. Câu ba: không có nghiệm hữu tỉ nào, và ta đã chứng minh điều đó chứ không chỉ thử vài số." },
          { html: R`<div class="callout">🎯 Ứng viên → xét dấu → $P(\pm1)$ → Horner, hạ bậc → nếu “không có” thì nêu rõ vì sao đã loại hết.</div>`,
            say: "Chuỗi việc cần nhớ: viết ứng viên, xét dấu, tính giá trị tại một và trừ một để lọc, thử bằng Horner và hạ bậc, cuối cùng nếu không có nghiệm thì nói rõ vì sao đã loại hết. Em hãy tự làm lại câu ba mà không nhìn video. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
