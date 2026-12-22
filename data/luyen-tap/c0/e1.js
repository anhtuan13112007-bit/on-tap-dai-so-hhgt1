/* Video giải bài — Chương 0, e1: Bài 1 — Giáo trình (phần thực, phần ảo) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e1"] = {
    id: "g-e1", title: "Bài 1 — Phần thực, phần ảo: sáu câu với liên hợp, de Moivre và căn bậc hai", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 1 — tìm phần thực, phần ảo</h3><div class="box q"><span class="lbl">Ba câu đầu</span></div>$$\text{1)}\ \dfrac{1-i}{1+i}$$$$\text{2)}\ \dfrac{(1+2i)^3-(1-i)^3}{(3+2i)^3-(2+i)^3}$$$$\text{3)}\ (1+i\sqrt3)^5$$`,
            say: "Chào em. Đây là bài một của chương không: tìm phần thực và phần ảo của sáu số phức. Câu một là một phép chia đơn giản. Câu hai là một phân thức có bốn lập phương. Câu ba là một cộng i căn ba, mũ năm." },
          { html: R`<div class="box q"><span class="lbl">Ba câu sau</span></div>$$\text{4)}\ \left(-\tfrac12\pm i\tfrac{\sqrt3}2\right)^{24}$$$$\text{5)}\ (1+i)^n+(1-i)^n$$$$\text{6)}\ \sqrt{3+i\sqrt3}$$`,
            say: "Câu bốn là trừ một phần hai cộng trừ i căn ba phần hai, mũ hai mươi bốn. Câu năm là tổng một cộng i mũ n và một trừ i mũ n. Câu sáu là căn bậc hai của ba cộng i căn ba. Đáp số mỗi câu phải tách rõ phần thực và phần ảo." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Sáu câu, ba công cụ", scenes: [
        { title: "Chia việc và chia thời gian", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><th>Câu</th><th>Công cụ</th></tr><tr><td>1, 2</td><td>chia: liên hợp</td></tr><tr><td>3, 4, 5</td><td>lũy thừa: de Moivre</td></tr><tr><td>6</td><td>căn bậc hai: giải hệ</td></tr></table><div class="callout">Câu 1, 4: nhanh. Câu 2, 6: cần cẩn thận nhất.</div>`,
            say: "Nhận diện. Câu một và câu hai có phép chia, dùng liên hợp. Câu ba, bốn, năm là lũy thừa, dùng de Moivre hoặc mẹo tách mũ. Câu sáu là căn bậc hai, đặt ẩn rồi giải hệ. Khi thi, câu một và bốn làm thật nhanh, dành thời gian cho câu hai và câu sáu." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ cho sáu câu", scenes: [
        { title: "Liên hợp, de Moivre, căn bậc hai", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §2.1, §2.2</span>$z=a+ib$: $\operatorname{Re}z=a$, $\operatorname{Im}z=b$ (số thực).<br>$z\bar z=a^2+b^2$<br>Chia: nhân liên hợp của mẫu.</div>`,
            say: "Mục hai chấm một và hai chấm hai. Số phức a cộng i b có phần thực a, phần ảo b, cả hai là số thực. Một số nhân liên hợp của nó được a bình cộng b bình. Muốn chia thì nhân cả tử và mẫu với liên hợp của mẫu." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.3, §2.4</span>$z=r(\cos\varphi+i\sin\varphi)$<br>$z^n=r^n(\cos n\varphi+i\sin n\varphi)$</div>`,
            say: "Mục hai chấm ba và hai chấm bốn. Viết số phức dưới dạng modul r và góc phi. Theo de Moivre, nâng lên mũ n thì modul thành r mũ n, còn góc nhân với n. Đây là công cụ cho câu ba và câu bốn, năm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5 — Căn bậc hai</span>$w=x+iy$, $w^2=a+ib$:<br>$x^2-y^2=a$<br>$2xy=b$<br>$x^2+y^2=\sqrt{a^2+b^2}$</div>`,
            say: "Mục hai chấm năm. Tìm căn bậc hai của a cộng i b là tìm w bằng x cộng i y có bình phương bằng số đó. So phần thực, phần ảo được x bình trừ y bình bằng a, hai x y bằng b. So modul được thêm x bình cộng y bình bằng modul của số đã cho." },
          { html: R`<div class="box ex"><span class="lbl">Hằng số nên thuộc</span>$(1\pm i)^2=\pm2i$<br>$(1+i\sqrt3)^3=-8$<br>$i^3=-i$, $i^4=1$</div>`,
            say: "Vài hằng số nên thuộc. Một cộng trừ i bình bằng cộng trừ hai i. Một cộng i căn ba lập phương bằng trừ tám. i lập phương bằng trừ i, i mũ bốn bằng một. Sai dấu ở đây là hỏng cả câu." }
        ]}
      ]},

      /* ================= CÂU 1 ================= */
      { sec: "Câu 1 — Cách 1: Liên hợp", title: "Nhân liên hợp của mẫu", scenes: [
        { title: "Câu 1 — giải chuẩn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 1</span>$$\dfrac{1-i}{1+i}$$</div>`,
            say: "Câu một. Em hãy dừng video và thử làm theo cách này trước: nhân tử và mẫu với liên hợp của mẫu, rồi đọc phần thực, phần ảo. Câu này rất nhanh, đừng quá ba mươi giây.", wait: 60 },
          { html: R`$$\frac{(1-i)^2}{(1+i)(1-i)}=\frac{-2i}{2}=-i$$<div class="box sum">$\operatorname{Re}=0$, $\operatorname{Im}=-1$</div>`,
            say: "Liên hợp của một cộng i là một trừ i. Tử là một trừ i bình, bằng một trừ hai i trừ một, là trừ hai i. Mẫu bằng một cộng một là hai. Thương bằng trừ i. Vậy phần thực bằng không, phần ảo bằng trừ một." }
        ]}
      ]},

      { sec: "Câu 1 — Cách 2 và 3: Nhìn bội, lượng giác", title: "Kiểm tra trong vài giây", scenes: [
        { title: "Hai cách kiểm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 1, Cách 2 và 3</span>Kiểm lại $-i$ bằng cách nhân với mẫu, rồi bằng lượng giác.</div>`,
            say: "Câu một còn hai cách kiểm. Em hãy dừng video và thử làm theo cách này trước: tìm số mà nhân với mẫu thì ra tử, rồi thử lại bằng modul và góc. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="box ex"><span class="lbl">Cách 2 — nhìn ra bội</span>$-i(1+i)=1-i$<br>⇒ thương $=-i$ ✔</div><div class="box ex"><span class="lbl">Cách 3 — lượng giác</span>cùng modul $\sqrt2$, góc $-\frac\pi4-\frac\pi4=-\frac\pi2$<br>⇒ $-i$ ✔</div>`,
            say: "Cách hai: nhận ra trừ i nhân một cộng i đúng bằng một trừ i, nên thương là trừ i. Cách ba: tử và mẫu cùng modul căn hai, góc trừ pi trên bốn và pi trên bốn, trừ góc được trừ pi trên hai, cũng ra trừ i." }
        ]}
      ]},

      /* ================= CÂU 2 ================= */
      { sec: "Câu 2 — Cách 1: Khai triển", title: "Khai triển bốn lập phương", scenes: [
        { title: "Tử số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 2, Cách 1</span>Tính riêng tử, riêng mẫu, rồi mới chia.</div>`,
            say: "Câu hai, cách một: khai triển. Em hãy dừng video và thử làm theo cách này trước. Tính riêng bốn lập phương theo hằng đẳng thức, gộp thành tử và mẫu, rồi nhân liên hợp.", wait: 90 },
          { html: R`$$(1+2i)^3$$$$=1+3(2i)+3(2i)^2+(2i)^3$$$$=1+6i-12-8i$$$$=-11-2i$$`,
            say: "Lập phương thứ nhất: một, cộng ba lần hai i, cộng ba lần hai i bình, cộng hai i lập phương. Hai i bình bằng trừ bốn, nhân ba là trừ mười hai. Hai i lập phương bằng trừ tám i. Gom lại được trừ mười một, trừ hai i." },
          { html: R`$$(1-i)^3=1-3i+3i^2-i^3$$$$=1-3i-3+i$$$$=-2-2i$$`,
            say: "Lập phương thứ hai, của một trừ i: một, trừ ba i, cộng ba i bình, trừ i lập phương. Ba i bình là trừ ba. i lập phương bằng trừ i, nên trừ i lập phương là cộng i. Kết quả là trừ hai, trừ hai i." },
          { html: R`<div class="box ex"><span class="lbl">Tử</span></div>$$(-11-2i)-(-2-2i)$$$$=-9$$`,
            say: "Tử là hiệu hai kết quả: trừ mười một trừ hai i, trừ đi trừ hai trừ hai i. Đổi dấu khi bỏ ngoặc: phần ảo triệt tiêu, phần thực là trừ mười một cộng hai, bằng trừ chín. Tử là số thực, rất đẹp." }
        ]},
        { title: "Mẫu số và phép chia", kind: "practice", steps: [
          { html: R`$$(3+2i)^3$$$$=27+54i+36i^2+8i^3$$$$=-9+46i$$`,
            say: "Lập phương thứ ba, của ba cộng hai i: hai mươi bảy, cộng năm mươi tư i, cộng ba mươi sáu i bình, cộng tám i lập phương. Tức là hai mươi bảy cộng năm mươi tư i, trừ ba mươi sáu, trừ tám i. Được trừ chín cộng bốn mươi sáu i." },
          { html: R`$$(2+i)^3=8+12i+6i^2+i^3$$$$=2+11i$$<div class="box ex"><span class="lbl">Mẫu</span></div>$$(-9+46i)-(2+11i)$$$$=-11+35i$$`,
            say: "Lập phương thứ tư, của hai cộng i: tám cộng mười hai i, cộng sáu i bình, cộng i lập phương, bằng hai cộng mười một i. Mẫu là hiệu: trừ chín trừ hai là trừ mười một, bốn mươi sáu trừ mười một là ba mươi lăm i." },
          { html: R`$$\frac{-9}{-11+35i}=\frac{-9(-11-35i)}{11^2+35^2}$$$$=\frac{99+315i}{1346}$$<div class="box sum">$\operatorname{Re}=\dfrac{99}{1346}$, $\operatorname{Im}=\dfrac{315}{1346}$</div>`,
            say: "Nhân tử và mẫu với liên hợp trừ mười một trừ ba mươi lăm i. Mẫu là một trăm hai mươi mốt cộng một nghìn hai trăm hai mươi lăm, bằng một nghìn ba trăm bốn mươi sáu. Tử là chín mươi chín cộng ba trăm mười lăm i. Đó là phần thực và phần ảo." }
        ]}
      ]},

      { sec: "Câu 2 — Cách 2: Hiệu hai lập phương", title: "Dùng a³ − b³ để nhẹ tính toán", scenes: [
        { title: "Hằng đẳng thức lớp 8", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 2, Cách 2</span></div>$$a^3-b^3=(a-b)(a^2+ab+b^2)$$<div class="callout">Áp dụng cho tử và mẫu.</div>`,
            say: "Cách hai: hiệu hai lập phương. Em hãy dừng video và thử làm theo cách này trước. Cả tử lẫn mẫu đều có dạng a lập phương trừ b lập phương. Hãy phân tích và tính hai thừa số.", wait: 75 },
          { html: R`<div class="box ex"><span class="lbl">Tử: $a=1+2i$, $b=1-i$</span>$a-b=3i$<br>$a^2=-3+4i$<br>$ab=3+i$<br>$b^2=-2i$</div>$$a^2+ab+b^2=3i$$$$3i\cdot3i=-9$$`,
            say: "Với tử, a trừ b bằng ba i. a bình là trừ ba cộng bốn i, a b là ba cộng i, b bình là trừ hai i. Cộng ba số: phần thực bằng không, phần ảo bằng ba, được ba i. Tử bằng ba i nhân ba i, là trừ chín." },
          { html: R`<div class="box ex"><span class="lbl">Mẫu: $a=3+2i$, $b=2+i$</span>$a-b=1+i$<br>$a^2+ab+b^2=12+23i$</div>$$(1+i)(12+23i)$$$$=-11+35i$$`,
            say: "Với mẫu, a trừ b bằng một cộng i. a bình là năm cộng mười hai i, a b là bốn cộng bảy i, b bình là ba cộng bốn i, tổng là mười hai cộng hai mươi ba i. Nhân với một cộng i được trừ mười một cộng ba mươi lăm i. Khớp cách một, số nhỏ hơn hẳn." }
        ]}
      ]},

      /* ================= CÂU 3 ================= */
      { sec: "Câu 3 — Cách 1: De Moivre", title: "Đổi sang lượng giác", scenes: [
        { title: "Modul 2, góc π/3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 3</span></div>$$(1+i\sqrt3)^5$$`,
            say: "Câu ba. Em hãy dừng video và thử làm theo cách này trước: đổi cơ số sang dạng lượng giác, áp dụng de Moivre, rồi đổi lại dạng đại số. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`$$r=\sqrt{1+3}=2,\ \varphi=\frac\pi3$$$$32\left(\cos\frac{5\pi}3+i\sin\frac{5\pi}3\right)$$`,
            say: "Modul là căn của một cộng ba, bằng hai. Cos phi bằng một phần hai, sin phi bằng căn ba phần hai, nên phi bằng pi chia ba. De Moivre: modul hai mũ năm là ba mươi hai, góc là năm pi chia ba." },
          { html: R`$$\cos\frac{5\pi}3=\frac12$$$$\sin\frac{5\pi}3=-\frac{\sqrt3}2$$<div class="box sum">$16-16\sqrt3\,i$<br>$\operatorname{Re}=16$, $\operatorname{Im}=-16\sqrt3$</div>`,
            say: "Năm pi chia ba ở góc phần tư thứ tư, cos bằng một phần hai, sin bằng trừ căn ba phần hai. Nhân với ba mươi hai được mười sáu trừ mười sáu căn ba i. Phần thực mười sáu, phần ảo trừ mười sáu căn ba." }
        ]}
      ]},

      { sec: "Câu 3 — Cách 2: Gom mũ 3", title: "Dùng lập phương bằng trừ tám", scenes: [
        { title: "Tách 5 = 3 + 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 3, Cách 2</span>Tách $5=3+2$ và dùng $(1+i\sqrt3)^3=-8$.</div>`,
            say: "Câu ba còn cách ngắn hơn. Em hãy dừng video và thử làm theo cách này trước: tách số mũ năm thành ba cộng hai, rồi dùng lập phương bằng trừ tám. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$(1+i\sqrt3)^5=(-8)(1+i\sqrt3)^2$$$$=-8(-2+2\sqrt3\,i)$$$$=16-16\sqrt3\,i$$`,
            say: "Cách hai: tách năm thành ba cộng hai. Phần mũ ba bằng trừ tám. Phần bình phương bằng một, cộng hai i căn ba, trừ ba, tức trừ hai cộng hai căn ba i. Nhân với trừ tám được mười sáu trừ mười sáu căn ba i, khớp cách một." }
        ]}
      ]},

      /* ================= CÂU 4 ================= */
      { sec: "Câu 4 — Cách 1: De Moivre", title: "Modul bằng 1", scenes: [
        { title: "Cả hai dấu cộng trừ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 4</span></div>$$\left(-\tfrac12\pm i\tfrac{\sqrt3}2\right)^{24}$$`,
            say: "Câu bốn. Em hãy dừng video và thử làm theo cách này trước. Chú ý dấu cộng trừ nghĩa là có hai số, em phải trả lời cho cả hai. Làm xong em bấm tiếp. Rồi đối chiếu.", wait: 60 },
          { html: R`$$r=1,\ \varphi=\pm\frac{2\pi}3$$$$24\cdot\left(\pm\frac{2\pi}3\right)=\pm16\pi$$<div class="box sum">Bằng $1$: $\operatorname{Re}=1$, $\operatorname{Im}=0$</div>`,
            say: "Modul bằng căn của một phần tư cộng ba phần tư, là một. Góc là cộng trừ hai pi chia ba. Mũ hai mươi bốn thì góc thành cộng trừ mười sáu pi, đúng tám vòng tròn. Vậy cả hai số đều cho kết quả bằng một, phần thực một, phần ảo không." }
        ]}
      ]},

      { sec: "Câu 4 — Cách 2: Căn bậc ba của đơn vị", title: "Một dòng là xong", scenes: [
        { title: "z³ = 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 4, Cách 2</span>Đặt $z=-\frac12\pm i\frac{\sqrt3}2$. Tính $z^3$, rồi suy ra $z^{24}$.</div>`,
            say: "Câu bốn còn cách một dòng. Em hãy dừng video và thử làm theo cách này trước: tính z lập phương, rồi suy ra z mũ hai mươi bốn. Làm xong em bấm tiếp. Rồi đối chiếu.", wait: 60 },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.5</span>Hai số này là nghiệm của $z^2+z+1=0$<br>⇒ $z^3=1$</div>$$z^{24}=(z^3)^8=1$$`,
            say: "Cách hai: hai số này chính là hai căn bậc ba khác một của đơn vị, nghiệm của z bình cộng z cộng một bằng không. Vậy z lập phương bằng một. Hai mươi bốn chia hết cho ba, nên z mũ hai mươi bốn bằng một mũ tám, bằng một." }
        ]}
      ]},

      /* ================= CÂU 5 ================= */
      { sec: "Câu 5 — Cách 2: Hai lần phần thực", title: "Cách nên chọn", scenes: [
        { title: "Liên hợp cùng mũ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 5</span></div>$$(1+i)^n+(1-i)^n$$`,
            say: "Câu năm, thầy làm cách nhanh nhất trước, đánh số là cách hai theo bảng các cách. Em hãy dừng video và thử làm theo cách này trước: để ý hai cơ số là liên hợp của nhau.", wait: 60 },
          { html: R`$$1+i=\sqrt2\left(\cos\frac\pi4+i\sin\frac\pi4\right)$$<div>Tổng hai số bằng:</div>$$2\operatorname{Re}(1+i)^n$$$$=2^{\frac n2+1}\cos\frac{n\pi}4$$`,
            say: "Một trừ i là liên hợp của một cộng i, nên số hạng sau là liên hợp của số hạng trước, tổng bằng hai lần phần thực. Modul căn hai, góc pi trên bốn, nên tổng bằng hai mũ, n phần hai cộng một, nhân cos của n pi chia bốn. Phần ảo bằng không." }
        ]}
      ]},

      { sec: "Câu 5 — Cách 1 và 3: De Moivre, truy hồi", title: "Đối chiếu và thử lại", scenes: [
        { title: "Hai cách còn lại", kind: "practice", steps: [
          { html: R`<div class="box ex"><span class="lbl">Cách 1</span>Viết hai lần de Moivre rồi cộng:</div>$$2^{n/2}\left(\cos\frac{n\pi}4\pm i\sin\frac{n\pi}4\right)$$<div class="callout">$\pm i\sin$ triệt tiêu.</div>`,
            say: "Cách một: viết de Moivre cho cả một cộng i và một trừ i, chỉ khác dấu trước i sin. Cộng lại thì phần sin triệt tiêu, phần cos nhân đôi, ra đúng công thức trên. Dài hơn cách hai một chút." },
          { html: R`<div class="box ex"><span class="lbl">Cách 3 — thử lại</span>$S_n=2S_{n-1}-2S_{n-2}$<br>$S_0=2$, $S_1=2$<br>$S_2=0$, $S_3=-4$</div>$$2^{5/2}\cos\frac{3\pi}4=-4\ ✔$$`,
            say: "Cách ba: hai số có tổng hai và tích hai, nên theo Viète tổng cần tính thỏa S n bằng hai S n trừ một, trừ hai S n trừ hai. Được hai, hai, không, trừ bốn. Công thức với n bằng ba cũng cho trừ bốn. Đây là cách thử rất chắc." }
        ]}
      ]},

      /* ================= CÂU 6 ================= */
      { sec: "Câu 6 — Cách 1: Hệ đại số", title: "Đặt w = x + iy", scenes: [
        { title: "Ba phương trình", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Câu 6</span>Tìm $w=x+iy$ ($x,y$ thực) sao cho $w^2=3+i\sqrt3$.</div>`,
            say: "Câu sáu, cách một. Em hãy dừng video và thử làm theo cách này trước. Đặt w bằng x cộng i y, bình phương, so phần thực, phần ảo, và nhớ thêm phương trình modul.", wait: 120 },
          { html: R`$$x^2-y^2=3$$$$2xy=\sqrt3$$$$x^2+y^2=\sqrt{9+3}=2\sqrt3$$`,
            say: "w bình bằng x bình trừ y bình, cộng hai x y nhân i. So với ba cộng i căn ba: x bình trừ y bình bằng ba, hai x y bằng căn ba. Modul của w bình bằng x bình cộng y bình, bằng căn của chín cộng ba, là hai căn ba." },
          { html: R`$$x^2=\frac{3+2\sqrt3}{2}$$$$y^2=\frac{2\sqrt3-3}{2}$$<div class="callout">Cả hai đều dương. $2xy\gt0$ ⇒ $x,y$ <b>cùng dấu</b>.</div>`,
            say: "Cộng phương trình một và ba được hai x bình bằng ba cộng hai căn ba. Trừ thì được hai y bình bằng hai căn ba trừ ba, số này dương vì hai căn ba xấp xỉ ba phẩy bốn sáu. Vì hai x y dương nên x và y cùng dấu." },
          { html: R`<div class="box sum"><span class="lbl">Hai căn bậc hai</span></div>$$w=\pm\left(\sqrt{\tfrac{3+2\sqrt3}{2}}+i\sqrt{\tfrac{2\sqrt3-3}{2}}\right)$$`,
            say: "Cùng dấu thì hoặc cả hai cùng dương, hoặc cả hai cùng âm. Vậy có hai căn bậc hai đối nhau. Phần thực bằng cộng trừ căn của, ba cộng hai căn ba chia hai. Phần ảo bằng căn của, hai căn ba trừ ba chia hai, cùng dấu với phần thực." }
        ]}
      ]},

      { sec: "Câu 6 — Cách 2: Lượng giác", title: "Công thức căn bậc hai", scenes: [
        { title: "Góc chia đôi", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $3+i\sqrt3$ dạng lượng giác rồi lấy căn bậc hai.</div>`,
            say: "Câu sáu, cách hai: lượng giác. Em hãy dừng video và thử làm theo cách này trước: tìm modul, góc của ba cộng i căn ba, rồi áp dụng công thức căn bậc hai.", wait: 60 },
          { html: R`$$3+i\sqrt3=2\sqrt3\left(\cos\frac\pi6+i\sin\frac\pi6\right)$$$$w=\pm\sqrt[4]{12}\left(\cos\frac\pi{12}+i\sin\frac\pi{12}\right)$$`,
            say: "Modul là hai căn ba, góc là pi chia sáu. Theo mục hai chấm năm, căn bậc hai có modul bằng căn của hai căn ba, tức căn bậc bốn của mười hai, góc bằng pi chia mười hai, và một căn nữa đối với nó." },
          { html: R`<div class="box ex"><span class="lbl">Khớp Cách 1</span></div>$$2\sqrt3\cos^2\frac\pi{12}$$$$=\sqrt3\left(1+\frac{\sqrt3}2\right)=\frac{3+2\sqrt3}2$$`,
            say: "Kiểm tra: bình phương phần thực bằng hai căn ba nhân cos bình pi trên mười hai. Dùng hạ bậc, cos bình bằng một cộng cos pi trên sáu, chia hai. Thu gọn được ba cộng hai căn ba, chia hai, đúng x bình ở cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Cách nhanh cho từng câu", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Câu</th><th>Nên chọn</th><th>Thời gian</th></tr><tr><td>1</td><td>liên hợp</td><td>30 giây</td></tr><tr><td>2</td><td>$a^3-b^3$</td><td>3 phút</td></tr><tr><td>3</td><td>gom mũ 3</td><td>45 giây</td></tr><tr><td>4</td><td>$z^3=1$</td><td>15 giây</td></tr><tr><td>5</td><td>$2\operatorname{Re}(z^n)$</td><td>1 phút</td></tr><tr><td>6</td><td>hệ đại số</td><td>2 phút</td></tr></table>`,
            say: "Chọn cách nào? Câu một: liên hợp. Câu hai: hiệu hai lập phương, ba phút thay vì năm phút. Câu ba và bốn: gom mũ ba. Câu năm: hai lần phần thực. Câu sáu: đề hỏi phần thực, phần ảo dạng đại số nên giải hệ, lượng giác chỉ để kiểm tra." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung</span>Chia ⇒ liên hợp.<br>Mũ lớn ⇒ lượng giác hoặc gom mũ.<br>Căn bậc hai ⇒ hệ ba phương trình.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự: có phép chia thì nhân liên hợp; mũ lớn thì dùng lượng giác, hoặc gom mũ nếu cơ số đẹp; căn bậc hai thì lập hệ ba phương trình x bình trừ y bình, hai x y, x bình cộng y bình." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Bốn hằng số</span>$(1\pm i)^2=\pm2i$<br>$(1\pm i\sqrt3)^3=-8$<br>$j^3=1$, $i^4=1$</div><div class="callout">$j=-\frac12+i\frac{\sqrt3}2$</div>`,
            say: "Bốn hằng số giúp nhìn ra ngay: một cộng trừ i bình bằng cộng trừ hai i. Một cộng trừ i căn ba lập phương bằng trừ tám. Số j, tức trừ một phần hai cộng i căn ba phần hai, có lập phương bằng một. Và i mũ bốn bằng một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Căn bậc hai có <b>hai</b> giá trị đối nhau.<br>• $(2i)^2=-4$, $(2i)^3=-8i$.<br>• $\operatorname{Im}(-i)=-1$: phần ảo là số thực.</div>`,
            say: "Ba bẫy. Một: căn bậc hai của số phức có hai giá trị đối nhau, phải ghi dấu cộng trừ cho cả cặp. Hai: hai i bình bằng trừ bốn, hai i lập phương bằng trừ tám i, sai dấu chỗ này là hỏng câu hai. Ba: phần ảo là số thực, không kèm chữ i." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số sáu câu", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Câu 1 đến 3</span>1) $-i$<br>2) $\dfrac{99+315i}{1346}$<br>3) $16-16\sqrt3\,i$</div>`,
            say: "Tổng kết đáp số. Câu một: trừ i. Câu hai: chín mươi chín cộng ba trăm mười lăm i, chia một nghìn ba trăm bốn mươi sáu. Câu ba: mười sáu trừ mười sáu căn ba i." },
          { html: R`<div class="box sum"><span class="lbl">Câu 4 đến 6</span>4) $1$<br>5) $2^{\frac n2+1}\cos\dfrac{n\pi}4$<br>6) $\pm(x+iy)$ với</div>$$x=\sqrt{\tfrac{3+2\sqrt3}{2}}$$$$y=\sqrt{\tfrac{2\sqrt3-3}{2}}$$`,
            say: "Câu bốn: bằng một. Câu năm: hai mũ, n phần hai cộng một, nhân cos n pi chia bốn. Câu sáu: cộng trừ x cộng i y, với x bằng căn của ba cộng hai căn ba chia hai, y bằng căn của hai căn ba trừ ba chia hai. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
