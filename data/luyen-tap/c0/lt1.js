/* Video giải bài — Chương 0, lt1: Bài tập trong lý thuyết (tr. 11) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/lt1"] = {
    id: "g-lt1", title: "Bài tập lý thuyết trang 11 — Hai phương trình bậc ba: khi Cardano phải đi qua số phức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập lý thuyết — trang 11</h3><div class="box q"><span class="lbl">Đề bài</span>Giải các phương trình<br>1) $x^3-15x-4=0$<br>2) $-2x^3+18x^2-42x+10=0$</div>`,
            say: "Chào em. Đây là video bài tập trong phần lý thuyết, trang mười một, chương không. Đề yêu cầu giải hai phương trình bậc ba. Phương trình một: x lập phương trừ mười lăm x trừ bốn bằng không. Phương trình hai: trừ hai x lập phương cộng mười tám x bình trừ bốn mươi hai x cộng mười bằng không. Bài này nằm ngay sau phần công thức Cardano của giáo trình." },
          { html: R`<div class="chips"><span class="chip c1">Hệ số nguyên</span><span class="chip c2">Câu 2: hệ số cao nhất $-2$</span></div><div class="callout">Câu 1 là ví dụ kinh điển: <b>nghiệm thực</b> nhưng Cardano đi qua <b>số phức</b>.</div>`,
            say: "Gạch chân. Cả hai đều có hệ số nguyên. Câu hai có hệ số cao nhất bằng trừ hai, nên ta chia cả phương trình cho trừ hai trước cho gọn. Câu một rất đặc biệt: cả ba nghiệm đều thực, thế mà công thức Cardano lại buộc ta đi qua số phức. Đó là lý do bài này đáng xem kỹ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 và các cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 10: phương trình bậc 3</span></div><div class="box def"><span class="lbl">Câu 1</span>Cách 1: thử nghiệm nguyên.<br>Cách 2: Cardano qua số phức.<br>Cách 3: lượng giác.</div><div class="box def"><span class="lbl">Câu 2</span>Cách 1: chia $-2$, thử nghiệm.<br>Cách 2: tịnh tiến rồi Cardano.</div>`,
            say: "Nhận diện: dạng mười, phương trình bậc ba. Câu một có ba cách. Cách một, thử nghiệm nguyên. Cách hai, Cardano, phải tính căn bậc ba của số phức. Cách ba, phương pháp lượng giác, là kiến thức lớp mười một. Câu hai có hai cách: chia trừ hai rồi thử nghiệm, hoặc tịnh tiến rồi dùng Cardano." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nghiệm hữu tỉ, Cardano, căn bậc ba phức", scenes: [
        { title: "Công cụ cho các cách", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">§3.8, §3.5 — cho cách thử</span>Nghiệm nguyên (hệ số cao nhất $1$) là ước của hệ số tự do; rồi chia Horner.</div>`,
            say: "Lý thuyết cho cách thử nghiệm. Mục ba chấm tám: khi hệ số nguyên và hệ số cao nhất bằng một, nghiệm nguyên phải là ước của hệ số tự do. Mục ba chấm năm cho ta chia Horner để hạ bậc." },
          { html: R`<div class="box def"><span class="lbl">§3.8 — Cardano cho $x^3+px+q=0$</span>$x=u+v$, $uv=-\frac p3$,</div>$$u^3,v^3=-\dfrac q2\pm\sqrt{\dfrac{q^2}4+\dfrac{p^3}{27}}$$<div class="callout">Nếu dưới căn <b>âm</b> thì $u^3,v^3$ là số phức.</div>`,
            say: "Lý thuyết cho Cardano, mục ba chấm tám. Đặt x bằng u cộng v với u v bằng trừ p chia ba, thì u lập phương và v lập phương là trừ q chia hai cộng trừ căn của q bình chia bốn cộng p lập phương chia hai mươi bảy. Điều hay ở đây: nếu biểu thức dưới căn âm thì u lập phương và v lập phương là các số phức, và ta phải khai căn bậc ba của số phức." },
          { html: R`<div class="box def"><span class="lbl">§2.3, §2.5 — căn bậc ba phức</span>Nếu $w^3=z$ thì $|w|=\sqrt[3]{|z|}$.</div><div class="callout">Đã có một căn $w$ ⇒ hai căn kia: $jw$, $j^2w$ với $j=-\frac12+i\frac{\sqrt3}2$.</div>`,
            say: "Lý thuyết về căn bậc ba phức, mục hai chấm ba và hai chấm năm. Modul của căn bằng căn bậc ba của modul số đã cho, vì modul của tích bằng tích modul. Nhờ đó ta đoán được độ lớn của căn. Và một khi có một căn w, hai căn còn lại là j w và j bình phương w, với j là căn bậc ba nguyên thủy của một." },
          { html: R`<div class="box thm"><span class="lbl">Toán lớp 11 — cho cách lượng giác</span></div>$$4\cos^3\theta-3\cos\theta=\cos3\theta$$`,
            say: "Lý thuyết cho cách lượng giác, đây là công thức góc nhân ba lớp mười một: bốn cos lập phương theta trừ ba cos theta bằng cos ba theta. Vế trái là một đa thức bậc ba theo cos theta, nên nếu đổi biến khéo, phương trình bậc ba biến thành một phương trình cos." }
        ]}
      ]},

      /* ================= Ý 1 CÁCH 1 ================= */
      { sec: "Ý 1 — Cách 1: Thử nghiệm nguyên", title: "Câu 1 — cách nhanh nhất", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 1, Cách 1</span>Thử ước của $4$ trong $x^3-15x-4$.</div>`,
            say: "Câu một, cách một: thử nghiệm nguyên. Em hãy dừng video và thử làm theo cách này trước. Liệt kê ước của bốn, thử, chia Horner rồi giải tam thức còn lại.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Ước của $4$: $\pm1,\pm2,\pm4$.</span></div><div class="step"><b class="n">2</b><span>$x=4$: $64-60-4=0$ ✔</span></div><div class="step"><b class="n">3</b><span>Horner: $(x-4)(x^2+4x+1)=0$</span></div>`,
            say: "Ước của bốn là cộng trừ một, cộng trừ hai, cộng trừ bốn. Thử bốn: sáu mươi bốn trừ sáu mươi trừ bốn bằng không. Vậy bốn là nghiệm. Horner với c bằng bốn: hệ số một, không, trừ mười lăm, trừ bốn cho ra một, bốn, một, dư không. Thương là x bình cộng bốn x cộng một." },
          { html: R`$$x^2+4x+1=0$$$$\Delta'=4-1=3$$$$x=-2\pm\sqrt3$$<div class="callout">Ba nghiệm <b>thực</b>: $4,\ -2+\sqrt3,\ -2-\sqrt3$.</div>`,
            say: "Giải x bình cộng bốn x cộng một bằng không: delta phẩy bằng bốn trừ một bằng ba. Nghiệm là trừ hai cộng trừ căn ba. Như vậy câu một có ba nghiệm đều thực: bốn, trừ hai cộng căn ba và trừ hai trừ căn ba. Em ghi nhớ điều này, sắp tới Cardano sẽ ra đúng ba số này qua số phức." }
        ]}
      ]},

      /* ================= Ý 1 CÁCH 2 ================= */
      { sec: "Ý 1 — Cách 2: Cardano qua số phức", title: "Câu 1 — đoán căn bậc ba của 2 + 11i", scenes: [
        { title: "Tìm u³ và v³", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 1, Cách 2</span>Tính $p,q$, biểu thức dưới căn, $u^3$, $v^3$; rồi đoán căn bậc ba.</div>`,
            say: "Câu một, cách hai: Cardano. Em hãy dừng video và thử làm theo cách này trước. Đọc p và q, tính biểu thức dưới căn, viết u lập phương và v lập phương, rồi thử tìm một số phức u có lập phương bằng đúng số đó.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>$p=-15$, $q=-4$</span></div>$$\dfrac{q^2}4+\dfrac{p^3}{27}=4-125=-121$$`,
            say: "Bước một: p bằng trừ mười lăm, q bằng trừ bốn. Q bình chia bốn bằng mười sáu chia bốn bằng bốn. P lập phương chia hai mươi bảy bằng p chia ba tất cả lập phương, tức trừ năm lập phương bằng trừ một trăm hai mươi lăm. Tổng bằng trừ một trăm hai mươi mốt, là số âm." },
          { html: R`<div class="step"><b class="n">2</b><span>$-121=(11i)^2$</span></div>$$u^3=2+11i$$$$v^3=2-11i$$`,
            say: "Bước hai: căn bậc hai của trừ một trăm hai mươi mốt là mười một i, vì i bình bằng trừ một. Trừ q chia hai bằng hai. Vậy u lập phương bằng hai cộng mười một i, v lập phương bằng hai trừ mười một i. Hai số này liên hợp nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>Đoán $u=a+bi$. Modul:</span></div>$$|2+11i|=\sqrt{125}=(\sqrt5)^3$$$$a^2+b^2=5$$`,
            say: "Bước ba: đoán u bằng a cộng b i. Modul của hai cộng mười một i bằng căn của bốn cộng một trăm hai mươi mốt, bằng căn một trăm hai mươi lăm, tức là căn năm lập phương. Vậy modul của u bằng căn năm, nghĩa là a bình cộng b bình bằng năm. Với a, b nguyên thì chỉ có hai và một." },
          { html: R`<div class="step"><b class="n">4</b><span>$(a+bi)^3=a(a^2-3b^2)+b(3a^2-b^2)i$</span></div><div class="callout">Ứng viên: $\pm2\pm i$, $\pm1\pm2i$. Thử $a=2,b=1$.</div>`,
            say: "Bước bốn: khai triển lập phương của a cộng b i, phần thực bằng a nhân a bình trừ ba b bình, phần ảo bằng b nhân ba a bình trừ b bình. Phần thực phải bằng hai. Với a bằng hai, b bằng một: hai nhân bốn trừ ba bằng hai, đúng. Đây là ứng viên đáng thử." },
          { html: R`<div class="step"><b class="n">5</b><span>Kiểm:</span></div>$$(2+i)^3=8+12i-6-i$$$$=2+11i$$<div class="box ex"><span class="lbl">Kết luận</span>$u=2+i$, $v=2-i$.</div>`,
            say: "Bước năm: kiểm lại. Hai cộng i tất cả lập phương bằng tám cộng mười hai i cộng sáu i bình cộng i lập phương, bằng tám cộng mười hai i trừ sáu trừ i, bằng hai cộng mười một i. Đúng rồi. Vậy u bằng hai cộng i. Do v lập phương là liên hợp, v bằng hai trừ i." },
          { html: R`<div class="step"><b class="n">6</b><span>Kiểm $uv$:</span></div>$$(2+i)(2-i)=5=-\dfrac p3$$$$x_1=u+v=4$$`,
            say: "Bước sáu: kiểm tra tích u v bằng hai cộng i nhân hai trừ i, bằng bốn cộng một bằng năm, đúng bằng trừ p chia ba. Vậy nghiệm thứ nhất bằng u cộng v bằng bốn, là số thực, hai phần ảo triệt tiêu nhau. Đúng như cách thử nghiệm." },
          { html: R`<div class="step"><b class="n">7</b><span>Hai nghiệm kia:</span></div>$$-\dfrac{u+v}2\pm i\dfrac{\sqrt3}2(u-v)$$$$u-v=2i$$$$x_{2,3}=-2\mp\sqrt3$$`,
            say: "Bước bảy: hai nghiệm còn lại theo công thức trừ u cộng v chia hai cộng trừ i căn ba chia hai nhân u trừ v. Trừ u cộng v chia hai bằng trừ hai. U trừ v bằng hai i, nên i căn ba chia hai nhân hai i bằng trừ căn ba. Vậy hai nghiệm là trừ hai trừ căn ba và trừ hai cộng căn ba." }
        ]},
        { title: "Vì sao ba nghiệm đều thực", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Giải thích</span>$p,q$ thực, dưới căn âm: $v=\bar u$, nên</div>$$x=u+\bar u=2\,\mathrm{Re}\,u$$<div class="callout">Ba căn $u$, $ju$, $j^2u$ cho ba số <b>thực</b>.</div>`,
            say: "Vì sao ba nghiệm đều thực? Khi dưới căn âm, u lập phương và v lập phương liên hợp nhau nên u và v có cùng modul. Tích u v lại bằng trừ p chia ba là số thực dương, do đó v phải bằng liên hợp của u. Khi đó u cộng v bằng hai lần phần thực của u, luôn là số thực. Ba căn bậc ba u, j u, j bình phương u cho ba giá trị thực khác nhau." }
        ]}
      ]},

      /* ================= Ý 1 CÁCH 3 ================= */
      { sec: "Ý 1 — Cách 3: Lượng giác", title: "Câu 1 — đặt x theo cos", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đặt $x=2\sqrt5\cos\theta$ rồi dùng $\cos3\theta$.</div>`,
            say: "Câu một, cách ba: lượng giác. Em hãy dừng video và thử làm theo cách này trước. Đặt x bằng hai căn năm cos theta, thay vào phương trình, rồi dùng công thức cos ba theta.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$x=2\sqrt5\cos\theta$:</span></div>$$x^3-15x=10\sqrt5\,\cos3\theta$$`,
            say: "Bước một: với x bằng hai căn năm cos theta thì x lập phương bằng bốn mươi căn năm cos lập phương, còn mười lăm x bằng ba mươi căn năm cos. Đặt mười căn năm ra ngoài, còn bốn cos lập phương trừ ba cos, chính là cos ba theta. Vậy vế trái thành mười căn năm cos ba theta." },
          { html: R`<div class="step"><b class="n">2</b><span>$10\sqrt5\cos3\theta=4$</span></div>$$\cos3\theta=\dfrac{2\sqrt5}{25}$$$$x=2\sqrt5\cos\!\left(\theta_0+\dfrac{2k\pi}3\right)$$`,
            say: "Bước hai: phương trình trở thành mười căn năm cos ba theta bằng bốn, nên cos ba theta bằng hai căn năm chia hai mươi lăm. Gọi theta không là một góc thỏa mãn chia ba, thì ba nghiệm ứng với theta không cộng hai k pi chia ba, k bằng không, một, hai. Tính gần đúng được bốn, trừ không phẩy hai bảy và trừ ba phẩy bảy ba." },
          { html: R`<div class="callout">Liên hệ Cách 2: $u=2+i$ có modul $\sqrt5$, argument $\theta_0$<br>với $\cos\theta_0=\frac{2}{\sqrt5}$.</div><div class="box ex"><span class="lbl">Khi nào dùng</span>Ba nghiệm thực nhưng không có nghiệm hữu tỉ.</div>`,
            say: "Liên hệ rất đẹp: góc theta không chính là argument của số hai cộng i ở cách hai, vì cos của nó bằng hai chia căn năm, cho x bằng bốn. Cách lượng giác hữu ích khi phương trình có ba nghiệm thực nhưng không có nghiệm hữu tỉ nào để đoán. Đây là kiến thức ngoài giáo trình." }
        ]}
      ]},

      /* ================= Ý 2 CÁCH 1 ================= */
      { sec: "Ý 2 — Cách 1: Chia −2, thử nghiệm", title: "Câu 2 — cách nhanh nhất", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 2, Cách 1</span>Chia cho $-2$, thử ước của hệ số tự do.</div>`,
            say: "Câu hai, cách một. Em hãy dừng video và thử làm theo cách này trước. Chia cả phương trình cho trừ hai để hệ số cao nhất bằng một, rồi thử các ước của hệ số tự do và chia Horner.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Chia cho $-2$:</span></div>$$x^3-9x^2+21x-5=0$$<div class="callout">Hệ số đan dấu ⇒ không có nghiệm âm; thử $1,5$.</div>`,
            say: "Bước một: chia từng hệ số cho trừ hai, được x lập phương trừ chín x bình cộng hai mươi mốt x trừ năm bằng không. Hệ số đan dấu cộng trừ cộng trừ, nên thay x âm thì mọi số hạng cùng âm, không thể bằng không. Vậy chỉ cần thử một và năm." },
          { html: R`<div class="step"><b class="n">2</b><span>$x=5$: $125-225+105-5=0$ ✔</span></div><div class="step"><b class="n">3</b><span>$(x-5)(x^2-4x+1)=0$</span></div>$$x=5$$$$x=2\pm\sqrt3$$`,
            say: "Bước hai: thử một được tám, chưa được. Thử năm: một trăm hai mươi lăm trừ hai trăm hai mươi lăm cộng một trăm linh năm trừ năm bằng không. Bước ba: Horner cho thương x bình trừ bốn x cộng một, delta phẩy bằng ba, nghiệm hai cộng trừ căn ba. Tập nghiệm gồm năm, hai cộng căn ba, hai trừ căn ba." }
        ]}
      ]},

      /* ================= Ý 2 CÁCH 2 ================= */
      { sec: "Ý 2 — Cách 2: Tịnh tiến rồi Cardano", title: "Câu 2 — đặt x = X + 3", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu 2, Cách 2</span>Từ $x^3-9x^2+21x-5=0$ đặt $x=X+3$ rồi dùng Cardano.</div>`,
            say: "Câu hai, cách hai. Em hãy dừng video và thử làm theo cách này trước. Từ phương trình đã chia trừ hai, đặt x bằng X cộng ba để mất số hạng bình phương, rồi giải bằng Cardano. Nhớ trả về x.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$x=X-\frac{-9}3=X+3$</span></div>$$X^3-6X+4=0$$`,
            say: "Bước một: b bằng trừ chín nên x bằng X cộng ba. Khai triển X cộng ba lập phương, trừ chín nhân X cộng ba bình phương, cộng hai mươi mốt nhân X cộng ba, trừ năm. Rút gọn còn X lập phương trừ sáu X cộng bốn bằng không. P bằng trừ sáu, q bằng bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>Dưới căn:</span></div>$$4-8=-4=(2i)^2$$$$u^3=-2+2i$$$$v^3=-2-2i$$`,
            say: "Bước hai: q bình chia bốn bằng bốn, p chia ba tất cả lập phương bằng trừ tám, tổng bằng trừ bốn, là bình phương của hai i. Vậy u lập phương bằng trừ hai cộng hai i, v lập phương bằng trừ hai trừ hai i. Lại là số phức, vì có ba nghiệm thực." },
          { html: R`<div class="step"><b class="n">3</b><span>Modul: $\sqrt8=(\sqrt2)^3$ ⇒ $a^2+b^2=2$</span></div>$$(1+i)^3=-2+2i$$<div class="callout">$u=1+i$, $v=1-i$, $uv=2=-\frac p3$ ✔</div>`,
            say: "Bước ba: modul của trừ hai cộng hai i bằng căn tám, là căn hai lập phương, nên a bình cộng b bình bằng hai, thử các số cộng trừ một cộng trừ i. Một cộng i lập phương bằng một cộng i nhân hai i, bằng trừ hai cộng hai i, đúng. Vậy u bằng một cộng i, v bằng một trừ i, tích bằng hai, khớp." },
          { html: R`<div class="step"><b class="n">4</b><span>$X=u+v=2$</span></div><div class="step"><b class="n">5</b><span>Chia: $X^2+2X-2=0$</span></div>$$X=-1\pm\sqrt3$$`,
            say: "Bước bốn: X bằng u cộng v bằng hai. Bước năm: chia X lập phương trừ sáu X cộng bốn cho X trừ hai được X bình cộng hai X trừ hai, delta phẩy bằng ba, nên X bằng trừ một cộng trừ căn ba." },
          { html: R`<div class="box sum"><span class="lbl">Trả về $x=X+3$</span>$x=5,\ 2+\sqrt3,\ 2-\sqrt3$</div>`,
            say: "Bước cuối quan trọng: cộng ba vào mỗi nghiệm X. Được x bằng năm, hai cộng căn ba và hai trừ căn ba. Trùng cách một, nhưng tốn gấp ba lần thời gian, nên chỉ làm khi đề bắt buộc dùng Cardano." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Câu, cách</th><th>Kiến thức</th><th>Thời gian</th></tr><tr><td>1: thử nghiệm</td><td>§3.5, §3.8</td><td>1,5 phút</td></tr><tr><td>1: Cardano</td><td>§3.8, §2.5</td><td>4 phút</td></tr><tr><td>1: lượng giác</td><td>lớp 11</td><td>4 phút</td></tr><tr><td>2: thử nghiệm</td><td>§3.5, §3.8</td><td>1,5 phút</td></tr><tr><td>2: Cardano</td><td>§3.8</td><td>5 phút</td></tr></table>`,
            say: "Chọn cách nào? Câu một: thử nghiệm khoảng một phút rưỡi, Cardano bốn phút, lượng giác bốn phút. Câu hai: thử nghiệm một phút rưỡi, Cardano năm phút. Thử nghiệm nguyên thắng cả hai câu." },
          { html: R`<div class="box sum"><span class="lbl">Cách tối ưu</span><b>Thử nghiệm nguyên</b> cho cả hai câu.</div><div class="callout">Bài nằm trong phần Cardano ⇒ cũng phải làm được Cách 2: mấu chốt là đoán $\sqrt[3]{2+11i}$.</div>`,
            say: "Cách tối ưu khi thi là thử nghiệm nguyên cho cả hai câu. Tuy nhiên bài này nằm ngay trong phần công thức Cardano, nên em cũng cần biết làm cách hai, và mấu chốt của nó là đoán căn bậc ba của hai cộng mười một i. Với phương trình bậc ba tương tự, cứ thử nghiệm trước, không được mới dùng công thức." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Đoán $\sqrt[3]{z}$</span>① Tính $|z|$ ⇒ $a^2+b^2=(\sqrt[3]{|z|})^2$.<br>② Thử vài số nguyên, so phần thực.<br>③ Kiểm $uv=-\frac p3$.</div>`,
            say: "Mẹo đoán căn bậc ba phức. Một, tính modul của số dưới căn, lấy căn bậc ba rồi bình phương, đó chính là a bình cộng b bình. Hai, thử vài cặp số nguyên và so phần thực. Ba, nhớ kiểm u v bằng trừ p chia ba để chọn đúng cặp. Ở đây hai cộng i cho modul căn năm, một cộng i cho modul căn hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Thấy căn số âm rồi kết luận “vô nghiệm”.<br>• Dưới căn âm ($p,q$ thực) ⇒ <b>ba nghiệm thực</b> phân biệt.<br>• Quên chia cả vế cho $-2$ ở câu 2.</div>`,
            say: "Ba bẫy. Một: thấy căn bậc hai của số âm rồi vội kết luận vô nghiệm, hoàn toàn sai. Hai: thực tế khi p, q thực mà dưới căn âm thì phương trình có ba nghiệm thực phân biệt. Ba: ở câu hai nếu chia cho trừ hai thì phải chia tất cả hệ số, và nhớ đổi dấu cả hằng số." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>1) $4,\ -2\pm\sqrt3$<br>2) $5,\ 2\pm\sqrt3$</div>`,
            say: "Đáp số. Câu một: bốn, và trừ hai cộng trừ căn ba. Câu hai: năm, và hai cộng trừ căn ba. Em thử bằng Viète: câu một tổng ba nghiệm bằng không, câu hai tổng ba nghiệm bằng chín, đều khớp." },
          { html: R`<div class="box q"><span class="lbl">Ghi nhớ</span>① Thử nghiệm nguyên trước.<br>② Cardano với dưới căn âm ⇒ tính căn bậc ba phức bằng modul.<br>③ Ba nghiệm thực vẫn đi qua $\mathbb C$.</div>`,
            say: "Ba điều nhớ. Một, luôn thử nghiệm nguyên trước. Hai, khi Cardano ra căn của số âm thì dùng modul để đoán căn bậc ba phức. Ba, phương trình có ba nghiệm thực vẫn phải đi qua trường số phức, đây chính là một trong những lý do lịch sử khiến số phức ra đời. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
