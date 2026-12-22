/* Video giải bài — Chương 0, e14: Bài 14 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e14"] = {
    id: "g-e14", title: "Bài 14 — Giải bốn phương trình bậc ba: thử nghiệm nguyên, Viète và Cardano có tịnh tiến", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 14 — giải trên $\mathbb C$</h3><div class="box q"><span class="lbl">Đề bài</span>a) $x^3-6x+9=0$<br>b) $x^3+45x-98=0$<br>c) $x^3+9x^2+18x+28=0$<br>d) $x^3+6x^2+30x+25=0$</div>`,
            say: "Chào em. Đây là video bài mười bốn của giáo trình. Đề yêu cầu giải bốn phương trình bậc ba trên trường số phức. Câu a: x lập phương trừ sáu x cộng chín. Câu b: x lập phương cộng bốn mươi lăm x trừ chín mươi tám. Câu c: x lập phương cộng chín x bình cộng mười tám x cộng hai mươi tám. Câu d: x lập phương cộng sáu x bình cộng ba mươi x cộng hai mươi lăm." },
          { html: R`<div class="chips"><span class="chip c1">Đều hệ số cao nhất $1$</span><span class="chip c2">Hệ số nguyên</span></div><div class="callout">Đề chỉ nói “giải” ⇒ được chọn cách nào cũng được. Mỗi câu phải đủ <b>ba</b> nghiệm.</div>`,
            say: "Gạch chân dữ kiện. Cả bốn phương trình đều có hệ số nguyên và hệ số cao nhất bằng một, nên nghiệm nguyên nếu có là ước của hệ số tự do. Đề chỉ yêu cầu giải, không ép dùng Cardano, nên ta chọn đường nhanh nhất. Nhưng mỗi câu phải đủ ba nghiệm trên trường số phức." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 và bốn cách", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 10: phương trình bậc 3</span></div><div class="box ex"><span class="lbl">Dấu hiệu</span>Hệ số nguyên, nhỏ ⇒ rất có thể có nghiệm nguyên.</div>`,
            say: "Nhận diện. Đây là dạng mười, phương trình bậc ba. Dấu hiệu quan trọng: hệ số nguyên và không quá lớn, lại là bài tập trong giáo trình, nên khả năng cao mỗi câu có một nghiệm nguyên đẹp. Ta thử trước khi nghĩ tới công thức." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: thử nghiệm + Horner — §3.8, §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: một nghiệm + Viète — §3.6</span></div><div class="chips"><span class="chip c3">Cách 3: Cardano — §3.8</span></div><div class="chips"><span class="chip c4">Cách 4: hằng đẳng thức ba biến</span></div>`,
            say: "Có bốn cách. Cách một, thử nghiệm nguyên rồi chia Horner. Cách hai, có một nghiệm rồi thì dùng Viète lập phương trình bậc hai cho hai nghiệm còn lại. Cách ba, Cardano, với câu c và câu d phải tịnh tiến trước. Cách bốn, hằng đẳng thức ba biến, hợp cho câu a và câu b vì chúng khuyết x bình phương." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nghiệm nguyên, Viète, Cardano", scenes: [
        { title: "Công cụ cho các cách", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">§3.8, §3.5 — cho Cách 1</span>Nghiệm nguyên là ước của hệ số tự do. Có $x_1$ ⇒ chia $x-x_1$ bằng Horner, còn tam thức bậc 2.</div>`,
            say: "Lý thuyết cho cách một. Mục ba chấm tám: với đa thức hệ số nguyên, hệ số cao nhất bằng một, nghiệm nguyên phải là ước của hệ số tự do. Mục ba chấm năm: nếu x một là nghiệm thì đa thức chia hết cho x trừ x một, và Horner cho ngay thương là một tam thức bậc hai." },
          { html: R`<div class="box thm"><span class="lbl">§3.6 — cho Cách 2</span>$x^3+bx^2+cx+d$ có nghiệm $x_1,x_2,x_3$:</div>$$x_1+x_2+x_3=-b$$$$x_1x_2x_3=-d$$`,
            say: "Lý thuyết cho cách hai, định lý Viète ở mục ba chấm sáu. Phương trình bậc ba hệ số cao nhất bằng một có ba nghiệm trên trường phức, tổng ba nghiệm bằng trừ b, tích ba nghiệm bằng trừ d. Biết x một rồi thì tổng và tích của hai nghiệm kia tính được ngay." },
          { html: R`<div class="box def"><span class="lbl">§3.8 — cho Cách 3</span>$x=X-\dfrac b3$ đưa về $X^3+pX+q=0$; $X=u+v$, $uv=-\frac p3$.</div>$$u^3,v^3=-\dfrac q2\pm\sqrt{\dfrac{q^2}4+\dfrac{p^3}{27}}$$`,
            say: "Lý thuyết cho cách ba. Đổi biến x bằng X trừ b chia ba để mất số hạng bình phương. Sau đó đặt X bằng u cộng v với điều kiện u v bằng trừ p chia ba. Khi đó u lập phương và v lập phương bằng trừ q chia hai, cộng trừ căn của q bình chia bốn cộng p lập phương chia hai mươi bảy. Video dạng mười giải thích kỹ vì sao." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Thử nghiệm nguyên + Horner", title: "Cả bốn câu", scenes: [
        { title: "Câu a", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu a</span>$x^3-6x+9=0$. Thử ước của $9$ rồi Horner.</div>`,
            say: "Câu a. Em hãy dừng video và thử làm theo cách này trước. Liệt kê các ước của chín, thử lần lượt, tìm được nghiệm thì chia Horner và giải tam thức còn lại. Xong em bấm tiếp.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Ước của $9$: $\pm1,\pm3,\pm9$.</span></div><div class="step"><b class="n">2</b><span>$x=-3$: $-27+18+9=0$ ✔</span></div>`,
            say: "Các ước của chín là cộng trừ một, cộng trừ ba, cộng trừ chín. Thử một được bốn, thử trừ một được mười bốn, thử ba được mười tám, chưa phải. Thử trừ ba: trừ hai mươi bảy, cộng mười tám, cộng chín, bằng không. Vậy trừ ba là nghiệm." },
          { html: R`<div class="step"><b class="n">3</b><span>Horner $c=-3$, hệ số $1,0,-6,9$:</span></div><div class="box ex"><span class="lbl">Dòng kết quả</span>$1,\ -3,\ 3,\ 0$</div><div class="callout">$(x+3)(x^2-3x+3)=0$</div>`,
            say: "Chia Horner với c bằng trừ ba, hệ số là một, không, trừ sáu, chín. Hạ một. Trừ ba nhân một cộng không bằng trừ ba. Trừ ba nhân trừ ba trừ sáu bằng ba. Trừ ba nhân ba cộng chín bằng không. Thương là x bình trừ ba x cộng ba." },
          { html: R`<div class="step"><b class="n">4</b><span>$x^2-3x+3=0$: $\Delta=9-12=-3$</span></div>$$x=\dfrac{3\pm i\sqrt3}{2}$$`,
            say: "Giải tam thức: delta bằng chín trừ mười hai bằng trừ ba, căn bậc hai là i căn ba. Vậy hai nghiệm còn lại là ba cộng trừ i căn ba tất cả chia hai. Đáp số câu a: trừ ba, và ba cộng trừ i căn ba chia hai." }
        ]},
        { title: "Câu b", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu b</span>$x^3+45x-98=0$. Nghiệm thực phải dương.</div>`,
            say: "Câu b. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: đa thức luôn tăng và tại không thì âm, nên nghiệm thực phải dương. Thử các ước dương của chín mươi tám từ nhỏ tới lớn.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$x=2$: $8+90-98=0$ ✔</span></div><div class="step"><b class="n">2</b><span>$(x-2)(x^2+2x+49)=0$</span></div>$$x=2$$$$x=-1\pm4\sqrt3\,i$$`,
            say: "Thử hai: tám cộng chín mươi trừ chín mươi tám bằng không. Horner với c bằng hai cho thương x bình cộng hai x cộng bốn mươi chín. Delta phẩy bằng một trừ bốn mươi chín, bằng trừ bốn mươi tám, nên hai nghiệm còn lại là trừ một cộng trừ bốn căn ba i. Câu này trùng ví dụ mẫu dạng mười." }
        ]},
        { title: "Câu c", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu c</span>$x^3+9x^2+18x+28=0$. Hệ số toàn dương, nghiệm nằm phía nào?</div>`,
            say: "Câu c. Em hãy dừng video và thử làm theo cách này trước. Để ý mọi hệ số đều dương, thì x dương không thể làm biểu thức bằng không. Vậy em chỉ cần thử các ước âm của hai mươi tám.", wait: 60 },
          { html: R`<div class="box ex"><span class="lbl">Mẹo loại (ngoài giáo trình)</span>Nghiệm nguyên $x_1$ thì $(x_1-1)$ chia hết $P(1)=56$.</div><div class="callout">Ước âm: $-1,-2,-4,-7,-14,-28$. Chỉ còn $-1,-7$.</div>`,
            say: "Một mẹo loại nhanh ngoài giáo trình: nếu x một là nghiệm nguyên thì x một trừ một chia hết giá trị đa thức tại một, ở đây bằng năm mươi sáu. Trong các ước âm, trừ hai cho trừ ba không chia hết năm mươi sáu, trừ bốn cho trừ năm cũng vậy, mười bốn và hai mươi tám cũng bị loại. Chỉ còn trừ một và trừ bảy." },
          { html: R`<div class="step"><b class="n">1</b><span>$x=-1$: $-1+9-18+28=18\ne0$</span></div><div class="step"><b class="n">2</b><span>$x=-7$:</span></div>$$-343+441-126+28=0$$`,
            say: "Thử trừ một: trừ một cộng chín trừ mười tám cộng hai mươi tám bằng mười tám, chưa được. Thử trừ bảy: trừ ba trăm bốn mươi ba cộng bốn trăm bốn mươi mốt trừ một trăm hai mươi sáu cộng hai mươi tám bằng không. Vậy trừ bảy là nghiệm." },
          { html: R`<div class="step"><b class="n">3</b><span>Horner $c=-7$, hệ số $1,9,18,28$:</span></div><div class="box ex"><span class="lbl">Dòng kết quả</span>$1,\ 2,\ 4,\ 0$</div>$$x^2+2x+4=0$$$$x=-1\pm i\sqrt3$$`,
            say: "Horner với c bằng trừ bảy: hạ một; trừ bảy cộng chín bằng hai; trừ mười bốn cộng mười tám bằng bốn; trừ hai mươi tám cộng hai mươi tám bằng không. Thương là x bình cộng hai x cộng bốn. Delta phẩy bằng một trừ bốn, bằng trừ ba, nên hai nghiệm còn lại là trừ một cộng trừ i căn ba." }
        ]},
        { title: "Câu d", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — câu d</span>$x^3+6x^2+30x+25=0$.</div>`,
            say: "Câu d. Em hãy dừng video và thử làm theo cách này trước. Hệ số cũng toàn dương, nên chỉ thử các ước âm của hai mươi lăm, gồm trừ một, trừ năm, trừ hai mươi lăm.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$x=-1$: $-1+6-30+25=0$ ✔</span></div><div class="step"><b class="n">2</b><span>Horner: $(x+1)(x^2+5x+25)=0$</span></div>`,
            say: "Thử trừ một ngay: trừ một cộng sáu trừ ba mươi cộng hai mươi lăm bằng không. Trúng ngay lần đầu. Horner với c bằng trừ một: hạ một, trừ một cộng sáu bằng năm, trừ năm cộng ba mươi bằng hai mươi lăm, trừ hai mươi lăm cộng hai mươi lăm bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$x^2+5x+25=0$: $\Delta=25-100=-75$</span></div>$$x=\dfrac{-5\pm5\sqrt3\,i}{2}$$`,
            say: "Giải tam thức x bình cộng năm x cộng hai mươi lăm: delta bằng hai mươi lăm trừ một trăm, bằng trừ bảy mươi lăm. Căn bậc hai của trừ bảy mươi lăm là năm căn ba i. Vậy nghiệm là trừ năm cộng trừ năm căn ba i tất cả chia hai. Đáp số câu d: trừ một và hai nghiệm này." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Một nghiệm + Viète", title: "Không cần bảng Horner", scenes: [
        { title: "Viète cho câu a và c", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Có $x_1$ rồi, tính tổng và tích của $x_2,x_3$ từ Viète (câu a, c, d).</div>`,
            say: "Cách hai: một nghiệm rồi Viète. Em hãy dừng video và thử làm theo cách này trước. Với mỗi câu, em đã có nghiệm x một. Từ tổng và tích ba nghiệm, suy ra tổng và tích của hai nghiệm kia, rồi lập phương trình bậc hai cho chúng.", wait: 60 },
          { html: R`<div class="step"><b class="n">a</b><span>$x_1=-3$, tổng $3$, tích $\frac{-9}{-3}=3$</span></div>$$t^2-3t+3=0$$<div class="step"><b class="n">b</b><span>$x_1=2$: tổng $-2$, tích $49$</span></div>`,
            say: "Câu a: tổng ba nghiệm bằng không, nên hai nghiệm kia có tổng bằng ba. Tích ba nghiệm bằng trừ chín, chia cho trừ ba được tích hai nghiệm kia bằng ba. Lập ngay t bình trừ ba t cộng ba. Câu b: tổng bằng trừ hai, tích chín mươi tám chia hai bằng bốn mươi chín, được t bình cộng hai t cộng bốn mươi chín." },
          { html: R`<div class="step"><b class="n">c</b><span>$x_1=-7$: tổng $-9+7=-2$, tích $\frac{-28}{-7}=4$</span></div><div class="step"><b class="n">d</b><span>$x_1=-1$: tổng $-6+1=-5$, tích $\frac{-25}{-1}=25$</span></div>`,
            say: "Câu c: tổng ba nghiệm bằng trừ chín, trừ đi trừ bảy còn trừ hai. Tích ba nghiệm bằng trừ hai mươi tám, chia cho trừ bảy được bốn. Câu d: tổng ba nghiệm bằng trừ sáu, trừ đi trừ một còn trừ năm. Tích ba nghiệm bằng trừ hai mươi lăm, chia cho trừ một được hai mươi lăm. Ra đúng các tam thức như cách một, nhanh hơn chừng nửa phút mỗi câu." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Cardano", title: "Tịnh tiến rồi giải (chi tiết câu c)", scenes: [
        { title: "Câu c — tịnh tiến", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3, câu c</span>Đặt $x=X-3$, rút gọn rồi giải $X^3+pX+q=0$ bằng Cardano.</div>`,
            say: "Cách ba: Cardano, thầy làm thật kỹ câu c vì câu này phải tịnh tiến. Em hãy dừng video và thử làm theo cách này trước. Đặt x bằng X trừ ba, khai triển, đưa về dạng khuyết bình phương, rồi giải bằng Cardano. Cuối cùng nhớ trả về x.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$x=X-\frac b3=X-3$. Khai triển:</span></div>$$(X-3)^3=X^3-9X^2+27X-27$$$$9(X-3)^2=9X^2-54X+81$$`,
            say: "Bước một: b bằng chín nên x bằng X trừ ba. Khai triển X trừ ba lập phương được X lập phương trừ chín X bình cộng hai mươi bảy X trừ hai mươi bảy. Còn chín nhân X trừ ba bình phương được chín X bình trừ năm mươi bốn X cộng tám mươi mốt." },
          { html: R`$$18(X-3)+28=18X-26$$$$X^3+0X^2-9X+28=0$$`,
            say: "Số hạng còn lại: mười tám nhân X trừ ba cộng hai mươi tám bằng mười tám X trừ hai mươi sáu. Cộng ba kết quả: bình phương triệt tiêu, hệ số X là hai mươi bảy trừ năm mươi bốn cộng mười tám bằng trừ chín, hằng số là trừ hai mươi bảy cộng tám mươi mốt trừ hai mươi sáu bằng hai mươi tám." },
          { html: R`<div class="step"><b class="n">2</b><span>$p=-9$, $q=28$</span></div>$$\dfrac{q^2}4+\dfrac{p^3}{27}=196-27=169$$`,
            say: "Bước hai: p bằng trừ chín, q bằng hai mươi tám. Q bình chia bốn bằng bảy trăm tám mươi bốn chia bốn, bằng một trăm chín mươi sáu. P lập phương chia hai mươi bảy bằng trừ bảy trăm hai mươi chín chia hai mươi bảy, bằng trừ hai mươi bảy. Tổng bằng một trăm sáu mươi chín, là mười ba bình phương." },
          { html: R`<div class="step"><b class="n">3</b><span>$u^3=-14+13=-1$</span></div><div class="step"><b class="n">4</b><span>$v^3=-14-13=-27$</span></div>$$u=-1$$$$v=-3$$`,
            say: "Bước ba: trừ q chia hai bằng trừ mười bốn. Vậy u lập phương bằng trừ mười bốn cộng mười ba bằng trừ một. V lập phương bằng trừ mười bốn trừ mười ba bằng trừ hai mươi bảy. Căn bậc ba thực: u bằng trừ một, v bằng trừ ba." },
          { html: R`<div class="box ex"><span class="lbl">Kiểm $uv$</span>$uv=3=-\dfrac{p}{3}$ ✔</div>$$X=u+v=-4$$$$x=X-3=-7$$`,
            say: "Kiểm tra bắt buộc: u v bằng trừ một nhân trừ ba bằng ba, đúng bằng trừ p chia ba. Vậy X bằng u cộng v bằng trừ bốn. Nhưng X chưa phải đáp số. Phải trả về x bằng X trừ ba, được trừ bảy. Trùng với cách một." },
          { html: R`<div class="step"><b class="n">5</b><span>Hai nghiệm kia:</span></div>$$X=-\dfrac{u+v}2\pm i\dfrac{\sqrt3}2(u-v)$$$$X=2\pm i\sqrt3$$<div class="callout">$x=X-3=-1\pm i\sqrt3$</div>`,
            say: "Hai nghiệm còn lại theo công thức gọn: trừ u cộng v chia hai bằng hai, còn u trừ v bằng trừ một trừ trừ ba bằng hai, nên được cộng trừ i căn ba. Vậy X bằng hai cộng trừ i căn ba. Trả về x bằng X trừ ba, được trừ một cộng trừ i căn ba. Đúng như Horner." }
        ]},
        { title: "Các câu còn lại bằng Cardano", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Kết quả trung gian</span>a) $\frac{81}4-8=\frac{49}4$; $u=-1$, $v=-2$ ⇒ $x=-3$.<br>b) $u=5$, $v=-3$ ⇒ $x=2$.</div>`,
            say: "Ba câu còn lại em tự đối chiếu các số trung gian. Câu a: biểu thức dưới căn bằng tám mươi mốt phần tư trừ tám, bằng bốn mươi chín phần tư; u bằng trừ một, v bằng trừ hai, x bằng trừ ba. Câu b: u bằng năm, v bằng trừ ba, x bằng hai." },
          { html: R`<div class="box ex"><span class="lbl">Câu d: $x=X-2$</span>$X^3+18X-19=0$<br>$\frac{361}4+216=\frac{1225}4$<br>$u=3$, $v=-2$ ⇒ $X=1$, $x=-1$.</div>`,
            say: "Câu d: đặt x bằng X trừ hai, được X lập phương cộng mười tám X trừ mười chín. Biểu thức dưới căn bằng ba trăm sáu mươi mốt phần tư cộng hai trăm mười sáu, bằng một nghìn hai trăm hai mươi lăm phần tư, căn bằng ba mươi lăm phần hai. Suy ra u bằng ba, v bằng trừ hai, X bằng một, x bằng trừ một." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Hằng đẳng thức ba biến", title: "Cho câu a và b", scenes: [
        { title: "Phân tích trực tiếp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Câu a, b khuyết $x^2$: tìm $a,b$ với $-3ab=p$, $a^3+b^3=q$.</div>`,
            say: "Cách bốn: hằng đẳng thức x lập phương cộng a lập phương cộng b lập phương trừ ba a b x. Em hãy dừng video và thử làm theo cách này trước. Câu a và câu b khuyết bình phương, nên em tìm hai số a, b sao cho trừ ba a b bằng hệ số của x và tổng lập phương bằng hằng số.", wait: 60 },
          { html: R`<div class="step"><b class="n">a</b><span>$ab=2$, $a^3+b^3=9$ ⇒ $a=1$, $b=2$</span></div>$$(x+3)(x^2-3x+3)=0$$<div class="step"><b class="n">b</b><span>$a=-5$, $b=3$ ⇒ $(x-2)(x^2+2x+49)=0$</span></div>`,
            say: "Câu a: trừ ba a b bằng trừ sáu nên a b bằng hai, và a lập phương cộng b lập phương bằng chín. Đoán được a bằng một, b bằng hai. Thừa số bậc nhất là x cộng ba. Câu b: a b bằng trừ mười lăm, tổng lập phương trừ chín mươi tám, a bằng trừ năm, b bằng ba, thừa số bậc nhất là x trừ hai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Thời gian mỗi câu</th><th>Khi dùng</th></tr><tr><td>1. Thử + Horner</td><td>2 phút</td><td>mặc định</td></tr><tr><td>2. Viète</td><td>1,5 phút</td><td>đã có $x_1$</td></tr><tr><td>3. Cardano</td><td>4 phút</td><td>đề ép, hoặc không có nghiệm đẹp</td></tr><tr><td>4. Hằng đẳng thức</td><td>1 phút</td><td>khuyết $x^2$, đoán được</td></tr></table>`,
            say: "Chọn cách nào? Thử nghiệm và Horner khoảng hai phút mỗi câu, là cách mặc định. Đã có một nghiệm thì Viète chỉ khoảng một phút rưỡi. Cardano khoảng bốn phút, dùng khi đề bắt buộc hoặc không có nghiệm hữu tỉ. Hằng đẳng thức chỉ một phút nhưng chỉ khi khuyết bình phương và đoán được." },
          { html: R`<div class="box sum"><span class="lbl">Cách tối ưu cho Bài 14</span>Thử nghiệm nguyên, rồi Viète hoặc Horner. Chỉ dùng Cardano khi đề bắt buộc hoặc khi không có nghiệm hữu tỉ.</div>`,
            say: "Với bài mười bốn, cách tối ưu là thử nghiệm nguyên rồi dùng Viète hoặc Horner, cả bốn câu chỉ mất chừng sáu tới tám phút. Cardano chỉ nên dùng khi đề yêu cầu rõ, như bài nào ghi giải bằng Cardano, hoặc khi phương trình không có nghiệm hữu tỉ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Chọn số để thử</span>Hệ số toàn dương ⇒ chỉ thử số <b>âm</b>.<br>c) $-1,-7$; d) $-1,-5,-25$.</div>`,
            say: "Mẹo một: khi mọi hệ số đều dương thì chỉ thử số âm, giảm một nửa số ứng viên. Câu c sau mẹo loại chỉ còn trừ một và trừ bảy. Câu d chỉ có trừ một, trừ năm, trừ hai mươi lăm. Nhờ đó mỗi câu chỉ thử một hoặc hai lần." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại bằng tổng ba nghiệm</span>d) $-1+\dfrac{-5}{2}\cdot2=-6=-b$ ✔<br>c) $-7-2=-9=-b$ ✔</div>`,
            say: "Mẹo hai: thử lại trong mười giây bằng tổng ba nghiệm. Câu d: trừ một cộng hai lần trừ năm phần hai, bằng trừ sáu, đúng bằng trừ b. Câu c: trừ bảy cộng hai lần trừ một bằng trừ chín, đúng bằng trừ b. Nếu tổng sai là có lỗi tính ở tam thức." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Câu c: $X=-4$ chưa phải đáp số, $x=X-3=-7$.<br>• $u,v$ phải thỏa $uv=-\frac p3$.<br>• Không viết “vô nghiệm” khi $\Delta\lt0$: trên $\mathbb C$ còn 2 nghiệm.</div>`,
            say: "Ba bẫy. Một: trong câu c, tìm ra X bằng trừ bốn thì chưa xong, phải trả về x bằng trừ bảy. Hai: u và v không được chọn tùy ý, phải thỏa u v bằng trừ p chia ba. Ba: delta âm không có nghĩa là vô nghiệm, trên trường số phức vẫn còn hai nghiệm liên hợp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số bốn câu", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $-3,\ \dfrac{3\pm i\sqrt3}{2}$<br>b) $2,\ -1\pm4\sqrt3\,i$<br>c) $-7,\ -1\pm i\sqrt3$<br>d) $-1,\ \dfrac{-5\pm5\sqrt3\,i}{2}$</div>`,
            say: "Tổng kết đáp số. Câu a: trừ ba, và ba cộng trừ i căn ba chia hai. Câu b: hai, và trừ một cộng trừ bốn căn ba i. Câu c: trừ bảy, và trừ một cộng trừ i căn ba. Câu d: trừ một, và trừ năm cộng trừ năm căn ba i chia hai." },
          { html: R`<div class="box q"><span class="lbl">Ghi nhớ</span>① Thử nghiệm nguyên trước.<br>② Horner hoặc Viète hạ bậc.<br>③ Cardano: tịnh tiến, kiểm $uv$, trả về $x$.</div>`,
            say: "Ba điều mang đi. Một, gặp phương trình bậc ba hệ số nguyên thì thử nghiệm nguyên trước. Hai, có một nghiệm thì hạ bậc bằng Horner hoặc Viète. Ba, khi phải dùng Cardano: tịnh tiến để mất bình phương, kiểm tra u v bằng trừ p chia ba, và cuối cùng trả về x. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
