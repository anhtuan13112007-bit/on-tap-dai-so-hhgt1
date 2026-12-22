/* Video giải bài — Chương 0, x3: Bổ sung — phương trình bậc hai hệ số phức */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/x3"] = {
    id: "g-x3", title: "Bài bổ sung 3 — Phương trình bậc hai hệ số phức: tìm căn bậc hai của biệt thức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 3</h3><div class="box q"><span class="lbl">Đề bài</span>Giải phương trình $z^2-(3+4i)z-1+7i=0$.</div>`,
            say: "Chào em. Đây là video bài bổ sung ba của chương không. Đề yêu cầu giải phương trình z bình phương trừ, ba cộng bốn i, nhân z, trừ một cộng bảy i, bằng không. Đây là phương trình bậc hai, nhưng hệ số của nó là số phức, nên có vài điều khác với phương trình bậc hai em học ở phổ thông." },
          { html: R`<div class="chips"><span class="chip c1">$a=1$</span><span class="chip c2">$b=-(3+4i)$</span><span class="chip c3">$c=-1+7i$</span></div><div class="callout">Hệ số <b>phức</b> ⇒ hai nghiệm <b>không</b> liên hợp nhau.</div>`,
            say: "Đọc hệ số thật cẩn thận. Hệ số a bằng một. Hệ số b bằng trừ, ba cộng bốn i, có dấu trừ đứng trước. Hệ số c bằng trừ một cộng bảy i. Vì hệ số là số phức chứ không phải số thực, hai nghiệm nói chung không liên hợp với nhau, không được suy nghiệm này từ nghiệm kia bằng phép liên hợp." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 — căn bậc n", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 4: căn bậc $n$</span></div><div class="box ex"><span class="lbl">Dấu hiệu</span>Bậc 2 trên $\mathbb C$ ⇒ mấu chốt là tìm <b>căn bậc hai của $\Delta$</b>.</div>`,
            say: "Nhận diện. Bài này thuộc dạng bốn, căn bậc n của số phức, ở trường hợp n bằng hai. Phương trình bậc hai trên trường số phức giải y như trên số thực, chỉ khác là biệt thức delta là số phức, nên mấu chốt là tìm được một căn bậc hai của delta." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $\Delta$ + giải hệ $x,y$</span></div><div class="chips"><span class="chip c2">Cách 2: nhìn ra $\Delta$ là bình phương</span></div><div class="chips"><span class="chip c3">Cách 3: đoán bằng Viète</span></div>`,
            say: "Có ba cách. Cách một, tính delta rồi giải hệ phương trình để tìm căn bậc hai dạng x cộng i y. Cách hai, nhìn ra delta là bình phương của một số quen thuộc. Cách ba, đoán hai nghiệm bằng định lý Viète. Cách một là cách tổng quát, luôn làm được." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công thức nghiệm, căn bậc hai, Viète", scenes: [
        { title: "Vì sao công thức nghiệm vẫn đúng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Tách bình phương</span></div>$$z^2+bz+c=\left(z+\dfrac b2\right)^2-\dfrac{\Delta}4$$$$\Delta=b^2-4c$$`,
            say: "Vì sao công thức nghiệm vẫn đúng trên trường số phức. Ta tách bình phương: z bình cộng b z cộng c bằng z cộng b chia hai tất cả bình phương, trừ delta chia bốn, với delta bằng b bình trừ bốn c. Phép biến đổi này chỉ dùng cộng, trừ, nhân, chia, nên đúng trong mọi trường, kể cả số phức." },
          { html: R`<div class="box thm"><span class="lbl">§3.8</span>Nếu $r^2=\Delta$ thì</div>$$z=\dfrac{-b\pm r}{2a}$$<div class="callout">Chỉ cần <b>một</b> căn $r$: căn kia là $-r$, đã có trong dấu $\pm$.</div>`,
            say: "Mục ba chấm tám: nếu r là một căn bậc hai của delta thì nghiệm là trừ b cộng trừ r tất cả chia hai a. Mỗi số phức khác không có đúng hai căn bậc hai đối nhau là r và trừ r, nên chỉ cần tìm một căn, dấu cộng trừ lo phần còn lại." },
          { html: R`<div class="box def"><span class="lbl">§2.3, §2.5 — căn bậc hai dạng đại số</span>$(x+iy)^2=A+Bi$:</div>$$x^2-y^2=A$$$$2xy=B$$$$x^2+y^2=|A+Bi|$$`,
            say: "Cách tìm căn bậc hai dạng đại số. Viết r bằng x cộng i y. Bình phương lên, phần thực là x bình trừ y bình, phần ảo là hai x y. So sánh với A cộng B i được hai phương trình. Thêm phương trình thứ ba từ modul: x bình cộng y bình bằng modul của số dưới căn, giúp giải rất nhanh." },
          { html: R`<div class="box thm"><span class="lbl">§3.6 — Viète</span></div>$$z_1+z_2=-\dfrac ba$$$$z_1z_2=\dfrac ca$$`,
            say: "Lý thuyết cuối, định lý Viète ở mục ba chấm sáu, đúng trên trường số phức: tổng hai nghiệm bằng trừ b chia a, tích bằng c chia a. Trong bài này tổng phải bằng ba cộng bốn i, tích phải bằng trừ một cộng bảy i. Ta dùng nó để thử lại, hoặc để đoán nghiệm." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Biệt thức và căn bậc hai phức", title: "Cách tổng quát (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $\Delta$, tìm $r=x+iy$ với $r^2=\Delta$, rồi viết nghiệm.</div>`,
            say: "Cách một: tính biệt thức rồi tìm căn bậc hai. Em hãy dừng video và thử làm theo cách này trước. Tính delta cẩn thận, đặt căn bằng x cộng i y, lập ba phương trình, giải ra x y, chú ý dấu, rồi viết hai nghiệm.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>$(3+4i)^2$:</span></div>$$9+24i+16i^2=-7+24i$$`,
            say: "Bước một, tính bình phương của ba cộng bốn i. Theo hằng đẳng thức: chín cộng hai nhân ba nhân bốn i tức hai mươi bốn i, cộng mười sáu i bình. Vì i bình bằng trừ một nên mười sáu i bình bằng trừ mười sáu. Kết quả trừ bảy cộng hai mươi bốn i, không phải hai mươi lăm." },
          { html: R`<div class="step"><b class="n">2</b><span>$-4ac=-4(-1+7i)$:</span></div>$$4-28i$$`,
            say: "Bước hai, tính trừ bốn a c. Với a bằng một, c bằng trừ một cộng bảy i, trừ bốn nhân trừ một bằng bốn, trừ bốn nhân bảy i bằng trừ hai mươi tám i. Được bốn trừ hai mươi tám i. Lỗi hay gặp là quên đổi dấu ở đây." },
          { html: R`<div class="step"><b class="n">3</b><span>Cộng lại:</span></div>$$\Delta=-7+24i+4-28i$$$$\Delta=-3-4i$$`,
            say: "Bước ba: delta bằng trừ bảy cộng hai mươi bốn i cộng bốn trừ hai mươi tám i. Phần thực: trừ bảy cộng bốn bằng trừ ba. Phần ảo: hai mươi bốn trừ hai mươi tám bằng trừ bốn. Vậy delta bằng trừ ba trừ bốn i, gọn hẳn." },
          { html: R`<div class="step"><b class="n">4</b><span>$r=x+iy$, $r^2=\Delta$:</span></div>$$x^2-y^2=-3$$$$2xy=-4$$$$x^2+y^2=5$$`,
            say: "Bước bốn: lập ba phương trình. Phần thực: x bình trừ y bình bằng trừ ba. Phần ảo: hai x y bằng trừ bốn. Modul: x bình cộng y bình bằng modul của trừ ba trừ bốn i, tức căn của chín cộng mười sáu, bằng năm." },
          { html: R`<div class="step"><b class="n">5</b><span>Cộng và trừ hai phương trình đầu, cuối:</span></div>$$x^2=1$$$$y^2=4$$`,
            say: "Bước năm: cộng phương trình thực với phương trình modul, được hai x bình bằng hai, nên x bình bằng một. Lấy modul trừ phương trình thực, được hai y bình bằng tám, nên y bình bằng bốn. Vậy x bằng cộng trừ một, y bằng cộng trừ hai." },
          { html: R`<div class="step"><b class="n">6</b><span>Chọn dấu: $xy=-2\lt0$</span></div><div class="box ex"><span class="lbl">Một căn</span>$r=1-2i$</div>`,
            say: "Bước sáu: chọn dấu. Từ hai x y bằng trừ bốn ta có x y bằng trừ hai, là số âm, nên x và y trái dấu. Chọn x bằng một thì y bằng trừ hai, được r bằng một trừ hai i. Căn còn lại là trừ một cộng hai i, đã nằm trong dấu cộng trừ." },
          { html: R`<div class="step"><b class="n">7</b><span>Kiểm $r$:</span></div>$$(1-2i)^2=1-4i-4=-3-4i$$`,
            say: "Bước bảy: kiểm lại căn vừa tìm. Một trừ hai i tất cả bình phương bằng một trừ bốn i cộng bốn i bình, tức một trừ bốn i trừ bốn, bằng trừ ba trừ bốn i, đúng bằng delta. Kiểm này chỉ mất mười giây mà tránh sai dây chuyền." },
          { html: R`<div class="step"><b class="n">8</b><span>$z=\dfrac{(3+4i)\pm(1-2i)}{2}$</span></div>$$z_1=\dfrac{4+2i}2=2+i$$$$z_2=\dfrac{2+6i}2=1+3i$$`,
            say: "Bước tám: áp công thức, trừ b bằng ba cộng bốn i, chia hai a bằng hai. Lấy dấu cộng: ba cộng một bằng bốn, bốn i trừ hai i bằng hai i, chia hai được hai cộng i. Lấy dấu trừ: ba trừ một bằng hai, bốn i cộng hai i bằng sáu i, chia hai được một cộng ba i." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span></div>$$z_1=2+i$$$$z_2=1+3i$$`,
            say: "Vậy phương trình có hai nghiệm là hai cộng i và một cộng ba i. Em để ý hai nghiệm này không liên hợp với nhau, khác hẳn phương trình bậc hai hệ số thực. Đây là lời giải chuẩn để trình bày khi thi." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhìn ra Δ là bình phương", title: "Rút ngắn bước tìm căn (≈ 1,5 phút)", scenes: [
        { title: "Phân tích delta", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $-3-4i$ thành $(\ldots)^2$ mà không giải hệ.</div>`,
            say: "Cách hai: nhìn ra delta là bình phương. Em hãy dừng video và thử làm theo cách này trước. Tìm cách viết trừ ba trừ bốn i thành hiệu dạng một bình trừ hai nhân một nhân hai i cộng hai i tất cả bình.", wait: 75 },
          { html: R`$$-3-4i=1-4-4i$$$$=1^2-2\cdot1\cdot2i+(2i)^2$$$$=(1-2i)^2$$`,
            say: "Tách trừ ba thành một trừ bốn. Khi đó trừ ba trừ bốn i bằng một trừ bốn i trừ bốn. Một chính là một bình, trừ bốn i bằng trừ hai nhân một nhân hai i, và trừ bốn bằng hai i tất cả bình. Vậy được đúng một trừ hai i tất cả bình phương, khỏi phải giải hệ." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo tổng quát</span>Tách $\frac B2=mn$ sao cho $m^2-n^2=A$. Ở đây $mn=-2$, $m^2-n^2=-3$ ⇒ $m=1,\ n=-2$.</div>`,
            say: "Mẹo tổng quát: muốn căn bậc hai của A cộng B i, tìm hai số m, n có tích bằng B chia hai và hiệu bình phương bằng A. Ở đây tích bằng trừ hai, m bình trừ n bình bằng trừ ba, thử ra m bằng một và n bằng trừ hai. Vậy r bằng một trừ hai i." },
          { html: R`$$r=1-2i$$$$z=\dfrac{3+4i\pm r}{2}$$<div class="callout">Ra $2+i$ và $1+3i$.</div>`,
            say: "Có r bằng một trừ hai i thì làm tiếp như cách một, được hai nghiệm hai cộng i và một cộng ba i. Cách này tiết kiệm khoảng một phút rưỡi, nhưng nếu delta không đẹp thì quay lại giải hệ." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đoán bằng Viète", title: "Đoán nghiệm số nguyên phức (≈ 1 phút)", scenes: [
        { title: "Dùng tổng, tích và modul", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tìm hai số có tổng $3+4i$, tích $-1+7i$.</div>`,
            say: "Cách ba: đoán bằng Viète. Em hãy dừng video và thử làm theo cách này trước. Tìm hai số phức có phần thực và phần ảo nguyên, tổng bằng ba cộng bốn i, tích bằng trừ một cộng bảy i. Gợi ý: nhìn modul của tích.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$|z_1z_2|^2=1+49=50$</span></div><div class="callout">$50=5\cdot10$ ⇒ $|z_1|^2=5$, $|z_2|^2=10$.</div>`,
            say: "Modul của tích bằng tích modul, nên bình phương modul cũng nhân được. Bình phương modul của trừ một cộng bảy i bằng một cộng bốn mươi chín bằng năm mươi. Tách năm mươi thành năm nhân mười là cách cân nhất: một nghiệm có bình phương modul năm, nghiệm kia mười." },
          { html: R`<div class="step"><b class="n">2</b><span>Số có $|z|^2=5$: $\pm2\pm i$, $\pm1\pm2i$</span></div><div class="step"><b class="n">3</b><span>Số có $|z|^2=10$: $\pm3\pm i$, $\pm1\pm3i$</span></div>`,
            say: "Số có phần nguyên mà bình phương modul bằng năm là các số cộng trừ hai cộng trừ i, và cộng trừ một cộng trừ hai i. Số có bình phương modul bằng mười là cộng trừ ba cộng trừ i, và cộng trừ một cộng trừ ba i. Ta chọn một cặp có tổng bằng ba cộng bốn i." },
          { html: R`$$(2+i)+(1+3i)=3+4i$$$$(2+i)(1+3i)=-1+7i$$<div class="callout">Khớp ✔</div>`,
            say: "Cặp hai cộng i và một cộng ba i cho tổng ba cộng bốn i, đúng. Kiểm tích: hai cộng sáu i cộng i cộng ba i bình, tức hai cộng bảy i trừ ba, bằng trừ một cộng bảy i, đúng. Hai nghiệm tìm được. Cách này nhanh nhất nếu đoán trúng, nhưng không nên trông cậy khi nghiệm không nguyên." }
        ]}
      ]},

      /* ================= THỬ LẠI ================= */
      { sec: "Thử lại đáp số", title: "Thay nghiệm và thấy vì sao không liên hợp", scenes: [
        { title: "Thay vào phương trình", kind: "practice", steps: [
          { html: R`$$(2+i)^2=3+4i$$$$(3+4i)(2+i)=2+11i$$$$3+4i-2-11i-1+7i=0$$`,
            say: "Thử lại nghiệm hai cộng i. Bình phương bằng ba cộng bốn i. Tích ba cộng bốn i với hai cộng i bằng hai cộng mười một i. Phương trình thành ba cộng bốn i, trừ hai trừ mười một i, trừ một cộng bảy i. Phần thực: ba trừ hai trừ một bằng không. Phần ảo: bốn trừ mười một cộng bảy bằng không. Đúng." },
          { html: R`<div class="box warn"><span class="lbl">Thử liên hợp $\bar z=2-i$</span></div>$$(2-i)^2=3-4i$$$$3-4i-(10+5i)-1+7i$$$$=-8-2i\ne0$$`,
            say: "Kiểm chứng điều em hay nhầm. Thay liên hợp hai trừ i vào: bình phương là ba trừ bốn i, còn ba cộng bốn i nhân hai trừ i bằng mười cộng năm i. Kết quả là trừ tám trừ hai i, khác không. Vậy liên hợp không phải nghiệm, vì phương trình có hệ số phức." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. $\Delta$ + hệ</td><td>3 phút</td><td>mặc định</td></tr><tr><td>2. Nhìn bình phương</td><td>1,5 phút</td><td>$\Delta$ số nhỏ</td></tr><tr><td>3. Đoán Viète</td><td>1 phút</td><td>nghiệm nguyên</td></tr></table>`,
            say: "Chọn cách nào? Cách một, delta rồi giải hệ, khoảng ba phút, là cách mặc định. Cách hai, nhìn ra bình phương, khoảng một phút rưỡi, dùng khi delta là số nhỏ. Cách ba đoán bằng Viète chỉ một phút nhưng chỉ khi nghiệm có phần thực và phần ảo nguyên." },
          { html: R`<div class="box sum"><span class="lbl">Cách tối ưu</span><b>Cách 1</b>, nhưng dành 10 giây thử <b>Cách 2</b> khi tìm $\sqrt\Delta$. Viète để kiểm tra.</div>`,
            say: "Kết luận cho bài này và các bài tương tự: trình bày cách một, nhưng khi tính căn bậc hai của delta thì dành mười giây thử nhìn ra bình phương. Dùng Viète để kiểm tra đáp số, không nên dựa vào đoán để làm lời giải." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 15 giây</span>Tổng: $(2+i)+(1+3i)=3+4i$ ✔<br>Tích: $(2+i)(1+3i)=-1+7i$ ✔</div>`,
            say: "Mẹo thử lại mười lăm giây: dùng Viète. Tổng hai nghiệm phải bằng ba cộng bốn i, tích phải bằng trừ một cộng bảy i. Cả hai đều khớp thì chắc chắn đáp số đúng, không cần thay vào phương trình." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• $(3+4i)^2=-7+24i$, không phải $9+16$.<br>• $-4(-1+7i)=4-28i$.<br>• Không suy nghiệm bằng liên hợp.</div>`,
            say: "Ba bẫy. Một: bình phương của ba cộng bốn i là trừ bảy cộng hai mươi bốn i, không phải chín cộng mười sáu. Hai: trừ bốn nhân trừ một cộng bảy i là bốn trừ hai mươi tám i. Ba: đây là phương trình hệ số phức, đừng suy nghiệm kia bằng liên hợp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $\Delta=b^2-4ac$.<br>② $\sqrt\Delta$: giải $x^2-y^2=A$, $2xy=B$, $x^2+y^2=|\Delta|$.<br>③ $z=\frac{-b\pm r}{2a}$.<br>④ Thử bằng Viète.</div>`,
            say: "Tổng kết bốn bước. Một, tính delta. Hai, tìm một căn bậc hai của delta bằng hệ ba phương trình, thêm phương trình modul cho nhanh. Ba, viết nghiệm trừ b cộng trừ r chia hai a. Bốn, thử lại bằng Viète." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$z=2+i$$$$z=1+3i$$`,
            say: "Đáp số: z bằng hai cộng i, và z bằng một cộng ba i. Em muốn luyện thêm dạng căn bậc n thì xem lại phần dạng bốn và bài ba của giáo trình. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
