/* Video giải bài — Chương 0, e13: Bài 13 — Giáo trình (biệt thức của x^3 + px + q) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e13"] = {
    id: "g-e13", title: "Bài 13 — Biệt thức của phương trình bậc ba: đạo hàm, Viète, Vandermonde", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 13 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>$x_1,x_2,x_3$ là nghiệm của $x^3+px+q=0$. Chứng minh:</div>$$(x_1-x_2)^2(x_1-x_3)^2(x_2-x_3)^2$$$$=-4p^3-27q^2$$`,
            say: "Chào em. Đây là video bài mười ba, chương không, bài khó nhất trong nhóm về Viète. Cho x một, x hai, x ba là ba nghiệm của phương trình x mũ ba cộng p x cộng q bằng không. Chứng minh tích ba bình phương của các hiệu đôi một bằng trừ bốn p mũ ba trừ hai mươi bảy q bình." },
          { html: R`<div class="chips"><span class="chip c1">thiếu số hạng $x^2$</span></div><div class="chips"><span class="chip c2">3 nghiệm (kể cả bội, phức)</span></div><div class="chips"><span class="chip c3">vế trái đối xứng</span></div><div class="callout">Gọi vế trái là $\Delta$. Ta <b>không</b> giải ra nghiệm (Cardano quá dài).</div>`,
            say: "Gạch chân. Một: phương trình không có số hạng x bình, nên tổng ba nghiệm bằng không, đây là món quà lớn. Hai: ba nghiệm có thể phức hoặc trùng nhau. Ba: vế trái đổi chỗ các nghiệm không đổi, tức đối xứng. Ta đặt vế trái là delta, và tuyệt đối không giải ra nghiệm bằng Cardano vì rất dài." },
          { html: R`<div class="box ex"><span class="lbl">Thử trước</span>$x^3-x=0$: nghiệm $0,1,-1$<br>$p=-1$, $q=0$<br>$\Delta=1\cdot1\cdot4=4$<br>$-4(-1)^3-27\cdot0=4$ ✔</div>`,
            say: "Thử một trường hợp cho tin trước khi chứng minh. x mũ ba trừ x bằng không có nghiệm không, một, trừ một; p bằng trừ một, q bằng không. Ba hiệu bình phương là một, một, bốn, tích bằng bốn. Vế phải: trừ bốn nhân trừ một mũ ba, là trừ bốn nhân trừ một, bằng bốn. Khớp." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 — tích các hiệu nghiệm", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 9 — hệ thức đối xứng</span>Tích các hiệu $x_i-x_j$ ⇒ nghĩ tới <b>$f'(x_i)$</b> hoặc <b>định thức Vandermonde</b>.</div>`,
            say: "Nhận diện: dạng chín, biểu thức đối xứng của nghiệm. Nhưng đây không phải tổng bình phương, mà là tích của các hiệu. Gặp tích các hiệu x i trừ x j, hãy nghĩ ngay tới hai công cụ: đạo hàm của đa thức tại nghiệm, hoặc định thức Vandermonde ở chương năm." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $f'(x_i)$, hạ bậc — §3.5, §3.6</span></div><div class="chips"><span class="chip c2">Cách 2: $f'(x_i)$, nhân thẳng — §3.6</span></div><div class="chips"><span class="chip c3">Cách 3: đưa về một nghiệm — §3.6</span></div><div class="chips"><span class="chip c4">Cách 4: Vandermonde — Ch. V §2.1–2.3</span></div>`,
            say: "Bài này có bốn cách. Cách một: đạo hàm, rồi dùng phương trình để hạ bậc; phải chia trường hợp. Cách hai: đạo hàm rồi nhân thẳng ba thừa số bằng Viète, không chia trường hợp, đây là cách trọng tâm. Cách ba: đưa mọi thứ về một nghiệm. Cách bốn: định thức Vandermonde, điểm liên chương." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Viète bậc ba, đạo hàm của tích", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6 — Viète</span>Đa thức $x^3+px+q$, với $a_1=0$:</div>$$x_1+x_2+x_3=0$$$$x_1x_2+x_1x_3+x_2x_3=p$$$$x_1x_2x_3=-q$$`,
            say: "Lý thuyết thứ nhất, mục ba chấm sáu: Viète cho bậc ba. So sánh x mũ ba cộng p x cộng q với tích ba thừa số. Vì không có số hạng x bình nên tổng ba nghiệm bằng không. Tổng ba tích đôi một bằng hệ số của x, là p. Tích ba nghiệm bằng trừ q, vì bậc lẻ nên mang dấu trừ." },
          { html: R`<div class="box thm"><span class="lbl">Đạo hàm của tích (lớp 11)</span></div>$$f=(x-x_1)(x-x_2)(x-x_3)$$$$f'(x_1)=(x_1-x_2)(x_1-x_3)$$<div class="callout">Hai số hạng còn lại chứa $(x-x_1)$ nên bằng $0$ tại $x_1$.</div>`,
            say: "Lý thuyết thứ hai, đạo hàm của tích ở lớp mười một. Đạo hàm của f gồm ba số hạng, mỗi số hạng đạo hàm một thừa số và giữ nguyên hai thừa số kia. Tại x bằng x một, hai số hạng còn chứa x trừ x một đều bằng không. Chỉ còn lại tích x một trừ x hai nhân x một trừ x ba. Đúng cả khi có nghiệm bội." },
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §3.5 — nghiệm</span>$x_i$ là nghiệm ⇒ $x_i^3=-px_i-q$ (hạ bậc 3 xuống bậc 1).</div><div class="box def"><span class="lbl">Ch. V §2.1–2.3</span>$\det{}^tA=\det A$, $\det(AB)=\det A\det B$, và định thức Vandermonde.</div>`,
            say: "Lý thuyết thứ ba. Mục ba chấm năm: x i là nghiệm thì x i mũ ba bằng trừ p x i trừ q. Nhờ vậy ta hạ được lũy thừa bậc ba xuống bậc một, rất hữu dụng ở cách một và cách bốn. Còn từ chương năm, ta cần định thức chuyển vị, định thức của tích, và công thức Vandermonde." }
        ]}
      ]},

      /* ================= BƯỚC CHUNG ================= */
      { sec: "Bước chung: tích ba đạo hàm bằng −Δ", title: "Dùng cho Cách 1 và Cách 2", scenes: [
        { title: "Đặt f và nhân ba đạo hàm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $f(x)=x^3+px+q$. Tính $f'(x_1)f'(x_2)f'(x_3)$ theo $\Delta$. Chú ý dấu!</div>`,
            say: "Bước chung cho cách một và cách hai. Đặt f của x bằng x mũ ba cộng p x cộng q. Em hãy dừng video và thử tính tích ba đạo hàm f phẩy tại ba nghiệm theo delta. Chú ý thật kỹ dấu cộng hay trừ.", wait: 60 },
          { html: R`$$f'(x_1)=(x_1-x_2)(x_1-x_3)$$$$f'(x_2)=(x_2-x_1)(x_2-x_3)$$$$f'(x_3)=(x_3-x_1)(x_3-x_2)$$`,
            say: "Theo công thức đạo hàm của tích: f phẩy tại x một bằng x một trừ x hai nhân x một trừ x ba. Tại x hai bằng x hai trừ x một nhân x hai trừ x ba. Tại x ba bằng x ba trừ x một nhân x ba trừ x hai. Mỗi nghiệm lấy hiệu với hai nghiệm còn lại, tổng cộng sáu thừa số." },
          { html: R`<div class="step"><b class="n">1</b><span>Ghép theo cặp:</span></div>$$(x_1-x_2)(x_2-x_1)=-(x_1-x_2)^2$$$$(x_1-x_3)(x_3-x_1)=-(x_1-x_3)^2$$$$(x_2-x_3)(x_3-x_2)=-(x_2-x_3)^2$$`,
            say: "Ghép sáu thừa số thành ba cặp. Cặp thứ nhất: x một trừ x hai nhân x hai trừ x một. Vì x hai trừ x một là đối của x một trừ x hai, tích bằng trừ bình phương. Cặp thứ hai x một với x ba cũng vậy, cặp thứ ba x hai với x ba cũng vậy. Mỗi cặp mang một dấu trừ." },
          { html: R`<div class="step"><b class="n">2</b><span>Ba dấu trừ: $(-1)^3=-1$.</span></div>$$f'(x_1)f'(x_2)f'(x_3)=-\Delta$$<div class="callout">⇒ $\Delta=-f'(x_1)f'(x_2)f'(x_3)$.</div>`,
            say: "Nhân ba cặp lại. Có ba dấu trừ, trừ một mũ ba bằng trừ một, còn tích ba bình phương chính là delta. Vậy tích ba đạo hàm bằng trừ delta. Đây là chỗ dễ sai dấu nhất của cả bài. Muốn chứng minh đề, ta chỉ cần chỉ ra tích ba đạo hàm bằng bốn p mũ ba cộng hai mươi bảy q bình." },
          { html: R`<div class="box def"><span class="lbl">Đạo hàm trực tiếp</span>$f'(x)=3x^2+p$, nên:</div>$$f'(x_i)=3x_i^2+p$$<div class="callout">Cần tính: $\prod(3x_i^2+p)$.</div>`,
            say: "Mặt khác đạo hàm trực tiếp f của x cho f phẩy bằng ba x bình cộng p. Thay x i vào, f phẩy tại x i bằng ba x i bình cộng p. Vậy bài toán quy về tính tích của ba số ba x i bình cộng p. Có hai cách tính tích này: hạ bậc ở cách một, hoặc nhân thẳng ở cách hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Hạ bậc bằng phương trình", title: "f'(xᵢ) thành phân thức (≈ 8 phút)", scenes: [
        { title: "Trường hợp p ≠ 0 và q ≠ 0", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Biến $3x_i^2+p$ thành $\dfrac{\ldots}{x_i}$ nhờ $x_i^3=-px_i-q$, rồi nhân ba phân thức.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Nhân và chia f phẩy cho x i để xuất hiện x i mũ ba, thay bằng trừ p x i trừ q. Sau đó nhân ba phân thức lại, và nhớ là phải chắc x i khác không.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $p\neq0$, $q\neq0$ ⇒ $x_i\neq0$.</span></div>$$f'(x_i)=\dfrac{3x_i^3+px_i}{x_i}$$$$=\dfrac{-2px_i-3q}{x_i}$$`,
            say: "Bước một. Giả sử p và q đều khác không. Khi đó không là nghiệm, vì f của không bằng q. Viết ba x i bình cộng p bằng ba x i mũ ba cộng p x i, chia x i. Thay x i mũ ba bằng trừ p x i trừ q: ba lần là trừ ba p x i trừ ba q. Cộng p x i, được trừ hai p x i trừ ba q." },
          { html: R`<div class="step"><b class="n">2</b><span>Mẫu: $x_1x_2x_3=-q$. Đặt $t=-\dfrac{3q}{2p}$:</span></div>$$-2px_i-3q=-2p(x_i-t)$$`,
            say: "Bước hai. Mẫu của tích là x một x hai x ba, theo Viète bằng trừ q. Còn tử, ta đặt nhân tử chung trừ hai p: trừ hai p x i trừ ba q bằng trừ hai p nhân x i trừ t, với t bằng trừ ba q chia hai p. Em nhân ngược lại để kiểm: trừ hai p nhân trừ t bằng hai p t, bằng trừ ba q, đúng." },
          { html: R`<div class="step"><b class="n">3</b><span>Tử của tích:</span></div>$$(-2p)^3\prod(x_i-t)$$<div class="callout">Vì $\prod(t-x_i)=f(t)$ nên $\prod(x_i-t)=-f(t)$.</div>$$=8p^3f(t)$$`,
            say: "Bước ba. Tích ba tử bằng trừ hai p mũ ba nhân tích ba hiệu x i trừ t. Nhưng f của t bằng tích ba hiệu t trừ x i, đổi dấu cả ba thì tích ba hiệu x i trừ t bằng trừ f của t. Trừ hai p mũ ba là trừ tám p mũ ba, nhân trừ f của t thành tám p mũ ba nhân f của t." },
          { html: R`<div class="step"><b class="n">4</b><span>Tính $8p^3f(t)=8p^3(t^3+pt+q)$ với $t=-\frac{3q}{2p}$:</span></div>$$8p^3\cdot t^3=-27q^3$$$$8p^3\cdot pt=-12p^3q$$$$8p^3\cdot q=8p^3q$$`,
            say: "Bước bốn, tính từng số hạng. t mũ ba bằng trừ hai mươi bảy q mũ ba chia tám p mũ ba, nhân tám p mũ ba được trừ hai mươi bảy q mũ ba. Số hạng thứ hai: tám p mũ bốn nhân t, bằng tám p mũ bốn nhân trừ ba q chia hai p, được trừ mười hai p mũ ba q. Số hạng thứ ba là tám p mũ ba q." },
          { html: R`<div class="step"><b class="n">5</b><span>Cộng lại:</span></div>$$\text{tử}=-27q^3-4p^3q$$$$\prod f'(x_i)=\dfrac{-27q^3-4p^3q}{-q}$$$$=27q^2+4p^3$$`,
            say: "Bước năm. Tử bằng trừ hai mươi bảy q mũ ba, cộng trừ mười hai cộng tám là trừ bốn p mũ ba q. Chia cho mẫu trừ q, rút được q vì q khác không: được hai mươi bảy q bình cộng bốn p mũ ba. Vậy delta bằng trừ tích đó, bằng trừ bốn p mũ ba trừ hai mươi bảy q bình." }
        ]},
        { title: "Trường hợp p = 0 hoặc q = 0", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">$q=0$</span>$x(x^2+p)=0$: nghiệm $0,\pm r$ với $r^2=-p$.</div>$$\Delta=r^2\cdot r^2\cdot4r^2=4r^6$$$$=4(-p)^3=-4p^3$$`,
            say: "Cách một đã chia cho x i và cho p, nên phải xét riêng. Trường hợp q bằng không: phương trình là x nhân x bình cộng p, nghiệm không, r và trừ r, với r bình bằng trừ p. Ba hiệu bình phương là r bình, r bình và bốn r bình, tích bốn r mũ sáu, bằng bốn nhân trừ p mũ ba, tức trừ bốn p mũ ba. Đúng." },
          { html: R`<div class="box warn"><span class="lbl">$p=0$</span>$x^3=-q$, $f'(x_i)=3x_i^2$.</div>$$\prod f'(x_i)=27(x_1x_2x_3)^2=27q^2$$$$\Delta=-27q^2$$<div class="callout">Cả ba trường hợp đều đúng $\square$</div>`,
            say: "Trường hợp p bằng không: f phẩy tại x i bằng ba x i bình. Tích ba đạo hàm bằng hai mươi bảy nhân bình phương tích ba nghiệm, mà tích ba nghiệm bằng trừ q, nên được hai mươi bảy q bình. Vậy delta bằng trừ hai mươi bảy q bình, khớp công thức. Cách một xong, khoảng tám phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhân thẳng bằng Viète", title: "Không chia trường hợp (≈ 5 phút)", scenes: [
        { title: "Khai triển ba thừa số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Đặt $a=x_1^2$, $b=x_2^2$, $c=x_3^2$. Khai triển $(3a+p)(3b+p)(3c+p)$ rồi tính $a+b+c$, $ab+ac+bc$, $abc$.</div>`,
            say: "Cách hai, cách trọng tâm. Em hãy dừng video và thử làm theo cách này trước. Đặt a, b, c là bình phương ba nghiệm. Khai triển tích ba thừa số ba a cộng p, ba b cộng p, ba c cộng p, rồi tính tổng, tổng tích đôi một và tích của a, b, c bằng Viète.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Hai thừa số đầu:</span></div>$$(3a+p)(3b+p)$$$$=9ab+3pa+3pb+p^2$$`,
            say: "Bước một, nhân hai thừa số đầu. Ba a nhân ba b được chín a b. Ba a nhân p được ba p a. p nhân ba b được ba p b. p nhân p được p bình. Vậy có bốn số hạng. Ta giữ nguyên, chưa gộp, để bước sau nhân tiếp với thừa số thứ ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Nhân với $3c$:</span></div>$$27abc+9pac+9pbc+3p^2c$$<div class="step"><b class="n">3</b><span>Nhân với $p$:</span></div>$$9pab+3p^2a+3p^2b+p^3$$`,
            say: "Bước hai, nhân bốn số hạng ấy với ba c: được hai mươi bảy a b c, chín p a c, chín p b c, ba p bình c. Bước ba, nhân bốn số hạng ấy với p: được chín p a b, ba p bình a, ba p bình b, và p mũ ba. Tổng cộng tám số hạng, đúng hai mũ ba lựa chọn." },
          { html: R`<div class="step"><b class="n">4</b><span>Nhóm theo số chữ:</span></div>$$\prod=27abc+9p(ab+ac+bc)$$$$\quad+3p^2(a+b+c)+p^3$$`,
            say: "Bước bốn, gom lại. Ba chữ: hai mươi bảy a b c. Hai chữ: chín p nhân tổng a b cộng a c cộng b c. Một chữ: ba p bình nhân tổng a cộng b cộng c. Không chữ: p mũ ba. Bây giờ chỉ còn tính ba đại lượng đối xứng của a, b, c, tức của các bình phương nghiệm." },
          { html: R`<div class="box def"><span class="lbl">Nhắc Viète</span>$\sum x_i=0$<br>$\sum x_ix_j=p$<br>$x_1x_2x_3=-q$</div>`,
            say: "Nhắc lại ba dữ liệu Viète để dùng liên tục: tổng ba nghiệm bằng không, tổng ba tích đôi một bằng p, tích ba nghiệm bằng trừ q. Cả ba đại lượng của a, b, c sẽ tính được từ đây, không cần biết từng nghiệm là gì." }
        ]},
        { title: "Tính ba đại lượng rồi thay", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">5</b><span>$a+b+c=\sum x_i^2$. Từ $(\sum x_i)^2=\sum x_i^2+2\sum x_ix_j$:</span></div>$$\sum x_i^2=0^2-2p=-2p$$`,
            say: "Bước năm, tổng bình phương. Bình phương của tổng ba nghiệm bằng tổng ba bình phương cộng hai lần tổng tích đôi một. Vế trái là không bình. Vậy tổng bình phương bằng không trừ hai p, bằng trừ hai p. Ta có a cộng b cộng c bằng trừ hai p." },
          { html: R`<div class="step"><b class="n">6</b><span>$ab+ac+bc=\sum x_i^2x_j^2$. Khai triển $(\sum x_ix_j)^2$:</span></div>$$\left(\sum x_ix_j\right)^2=\sum x_i^2x_j^2$$$$\quad+2x_1x_2x_3(x_1+x_2+x_3)$$`,
            say: "Bước sáu, tổng a b cộng a c cộng b c, tức tổng bình phương các tích đôi một. Bình phương của tổng x một x hai cộng x một x ba cộng x hai x ba gồm ba bình phương, cộng hai lần ba tích chéo. Mỗi tích chéo đều chứa đủ x một x hai x ba nhân thêm một nghiệm, nên gom được hai x một x hai x ba nhân tổng nghiệm." },
          { html: R`<div class="step"><b class="n">7</b><span>Tổng nghiệm bằng $0$ ⇒ phần chéo mất:</span></div>$$\sum x_i^2x_j^2=p^2$$<div class="callout">Vế trái $(\sum x_ix_j)^2=p^2$.</div>`,
            say: "Bước bảy. Tổng ba nghiệm bằng không, nên phần chéo biến mất hoàn toàn. Vế trái bằng p bình. Vậy tổng a b cộng a c cộng b c bằng p bình. Đây là chỗ nhiều bạn quên phần chéo, hoặc viết tổng bình phương tích bằng p bình mà không giải thích vì sao phần chéo bằng không." },
          { html: R`<div class="step"><b class="n">8</b><span>Tích:</span></div>$$abc=(x_1x_2x_3)^2=q^2$$`,
            say: "Bước tám, tích a b c bằng x một bình x hai bình x ba bình, bằng bình phương tích ba nghiệm, tức bình phương của trừ q, bằng q bình. Dấu trừ mất đi khi bình phương. Vậy đã đủ ba đại lượng: tổng bằng trừ hai p, tổng tích đôi một bằng p bình, tích bằng q bình." },
          { html: R`<div class="step"><b class="n">9</b><span>Thay vào công thức ở bước 4:</span></div>$$\prod f'(x_i)=27q^2+9p\cdot p^2$$$$\quad+3p^2(-2p)+p^3$$`,
            say: "Bước chín, thay vào. Số hạng đầu hai mươi bảy q bình. Số hạng thứ hai chín p nhân p bình. Số hạng thứ ba ba p bình nhân trừ hai p. Số hạng cuối p mũ ba. Viết từng số hạng ra, chưa vội gộp, để không sót dấu nào." },
          { html: R`$$=27q^2+9p^3-6p^3+p^3$$$$=27q^2+4p^3$$$$\Delta=-\prod f'(x_i)=-4p^3-27q^2\quad\square$$`,
            say: "Gộp các số hạng chứa p mũ ba: chín trừ sáu cộng một bằng bốn. Vậy tích ba đạo hàm bằng hai mươi bảy q bình cộng bốn p mũ ba. Lấy dấu trừ, delta bằng trừ bốn p mũ ba trừ hai mươi bảy q bình. Điều phải chứng minh. Ta không chia cho đại lượng nào, nên không phải xét trường hợp." },
          { html: R`<div class="box ex"><span class="lbl">Thử số</span>$x^3-7x+6=0$: nghiệm $1,2,-3$<br>$\Delta=1\cdot16\cdot25=400$<br>$-4(-343)-27\cdot36$<br>$=1372-972=400$ ✔</div>`,
            say: "Thử số. x mũ ba trừ bảy x cộng sáu có nghiệm một, hai, trừ ba; p bằng trừ bảy, q bằng sáu. Ba hiệu bình phương: một, mười sáu, hai mươi lăm, tích bằng bốn trăm. Vế phải: trừ bốn nhân trừ ba trăm bốn mươi ba được một nghìn ba trăm bảy mươi hai, trừ hai mươi bảy nhân ba mươi sáu là chín trăm bảy mươi hai, còn bốn trăm. Khớp." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đưa về một nghiệm", title: "Dùng hai nghiệm kia qua x₁ (≈ 5 phút)", scenes: [
        { title: "Biểu diễn theo x₁ rồi đặt y", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tính $x_2+x_3$, $x_2x_3$ theo $x_1,p$. Tính $(x_2-x_3)^2$ và $(x_1-x_2)(x_1-x_3)$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Nhờ Viète, tổng và tích của x hai, x ba viết được theo x một. Từ đó tính bình phương hiệu x hai trừ x ba và tích x một trừ x hai nhân x một trừ x ba.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Từ Viète:</span></div>$$x_2+x_3=-x_1$$$$x_2x_3=p-x_1(x_2+x_3)$$$$=x_1^2+p$$`,
            say: "Bước một. Tổng nghiệm bằng không cho x hai cộng x ba bằng trừ x một. Từ tổng tích đôi một: x hai x ba bằng p trừ x một nhân x hai cộng x ba, tức p trừ x một nhân trừ x một, bằng x một bình cộng p. Hai nghiệm kia đã được mô tả hoàn toàn qua x một." },
          { html: R`<div class="step"><b class="n">2</b><span>Dùng $(x_2-x_3)^2=S^2-4P$ (Bài 12):</span></div>$$(x_2-x_3)^2=x_1^2-4(x_1^2+p)$$$$=-3x_1^2-4p$$`,
            say: "Bước hai. Đẳng thức ở bài mười hai: bình phương hiệu bằng bình phương tổng trừ bốn lần tích. Tổng là trừ x một, bình phương là x một bình. Trừ bốn lần x một bình cộng p. Được trừ ba x một bình trừ bốn p." },
          { html: R`<div class="step"><b class="n">3</b><span>Tích hai hiệu chứa $x_1$:</span></div>$$(x_1-x_2)(x_1-x_3)$$$$=x_1^2-x_1(x_2+x_3)+x_2x_3$$$$=3x_1^2+p$$`,
            say: "Bước ba. Khai triển x một trừ x hai nhân x một trừ x ba: x một bình, trừ x một nhân x hai cộng x ba, cộng x hai x ba. Thay vào: x một bình cộng x một bình cộng x một bình cộng p, tức ba x một bình cộng p. Đúng bằng f phẩy tại x một." },
          { html: R`<div class="step"><b class="n">4</b><span>Đặt $y=x_1^2$:</span></div>$$\Delta=(3y+p)^2(-3y-4p)$$`,
            say: "Bước bốn. Delta là bình phương của tích hai hiệu chứa x một, nhân với bình phương hiệu x hai trừ x ba. Đặt y bằng x một bình, ta được delta bằng bình phương của ba y cộng p, nhân với trừ ba y trừ bốn p. Vế phải chỉ còn một ẩn y." },
          { html: R`<div class="step"><b class="n">5</b><span>Khai triển $(9y^2+6py+p^2)(-3y-4p)$:</span></div>$$=-27y^3-54py^2-27p^2y-4p^3$$$$=-27y(y+p)^2-4p^3$$`,
            say: "Bước năm, khai triển. Chín y bình cộng sáu p y cộng p bình, nhân trừ ba y trừ bốn p. Gom được trừ hai mươi bảy y mũ ba, trừ năm mươi tư p y bình, trừ hai mươi bảy p bình y, trừ bốn p mũ ba. Ba số hạng đầu có nhân tử chung trừ hai mươi bảy y, trong ngoặc là y cộng p bình phương." },
          { html: R`<div class="step"><b class="n">6</b><span>$y(y+p)^2=(x_1^3+px_1)^2$, mà $x_1^3+px_1=-q$:</span></div>$$y(y+p)^2=q^2$$$$\Delta=-27q^2-4p^3\quad\square$$`,
            say: "Bước sáu, bước đẹp nhất. y nhân y cộng p bình phương chính là bình phương của x một nhân x một bình cộng p, tức x một mũ ba cộng p x một. Vì x một là nghiệm, biểu thức đó bằng trừ q, bình phương là q bình. Vậy delta bằng trừ hai mươi bảy q bình trừ bốn p mũ ba. Xong." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Vandermonde (Ch. V)", title: "Δ = det(V·ᵗV) (≈ 5 phút)", scenes: [
        { title: "Vì sao V·ᵗV gồm các tổng lũy thừa", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Lập $V$ có 3 dòng là $1$, $x_i$, $x_i^2$. Tính $V\,{}^tV$ theo $S_k=\sum x_i^k$.</div>`,
            say: "Cách bốn, điểm liên chương với chương năm. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận V cấp ba: dòng một toàn số một, dòng hai là ba nghiệm, dòng ba là bình phương ba nghiệm. Rồi tính V nhân V chuyển vị theo các tổng lũy thừa.", wait: 90 },
          { html: R`$$V=\begin{pmatrix}1&1&1\\x_1&x_2&x_3\\x_1^2&x_2^2&x_3^2\end{pmatrix}$$<div class="callout">Ch. V §2.2: $\det V=(x_2-x_1)(x_3-x_1)(x_3-x_2)$.<br>(Giáo trình viết dạng chuyển vị, §2.1: cùng định thức.)</div>`,
            say: "Ma trận V này là chuyển vị của ma trận Vandermonde quen thuộc, mà chuyển vị không đổi định thức. Theo công thức Vandermonde, định thức V bằng x hai trừ x một, nhân x ba trừ x một, nhân x ba trừ x hai. Bình phương lên, mọi dấu biến mất và ta được đúng delta." },
          { html: R`<div class="step"><b class="n">1</b><span>$\Delta=(\det V)^2=\det(V\,{}^tV)$ (§2.1, §2.3).</span></div><div class="box def"><span class="lbl">Phần tử dòng $i$, cột $j$</span>($i,j=0,1,2$) là dòng $i$ nhân vô hướng dòng $j$:</div>$$\sum_{m=1}^3x_m^i\,x_m^j=S_{i+j}$$`,
            say: "Bước một. Theo định thức của tích và của chuyển vị, delta bằng định thức của V nhân V chuyển vị. Phần tử dòng i cột j là tích vô hướng của dòng i và dòng j của V. Đánh số từ không: dòng i gồm các lũy thừa i của ba nghiệm. Nhân hai lũy thừa cùng cơ số thì cộng số mũ, nên tổng bằng S chỉ số i cộng j." },
          { html: R`$$V\,{}^tV=\begin{pmatrix}S_0&S_1&S_2\\S_1&S_2&S_3\\S_2&S_3&S_4\end{pmatrix}$$<div class="callout">$S_k=x_1^k+x_2^k+x_3^k$. Đường chéo phụ cùng chỉ số: ma trận đối xứng.</div>`,
            say: "Vậy V nhân V chuyển vị có dòng một là S không, S một, S hai; dòng hai là S một, S hai, S ba; dòng ba là S hai, S ba, S bốn. Đó là lý do xuất hiện năm tổng lũy thừa từ S không đến S bốn. Ma trận đối xứng, mỗi đường chéo phụ cùng một chỉ số." },
          { html: R`<div class="step"><b class="n">2</b><span>Ba tổng đầu:</span></div>$$S_0=3$$$$S_1=0$$$$S_2=-2p$$`,
            say: "Bước hai, tính các tổng. S không là tổng ba lũy thừa bậc không, mỗi cái bằng một nên S không bằng ba. S một là tổng nghiệm bằng không. S hai là tổng bình phương, đã tính ở cách hai, bằng trừ hai p." },
          { html: R`<div class="step"><b class="n">3</b><span>Dùng $x_i^3=-px_i-q$ (nhân thêm $x_i$ cho bậc 4):</span></div>$$S_3=-pS_1-3q=-3q$$$$S_4=-pS_2-qS_1=2p^2$$`,
            say: "Bước ba. Cộng ba đẳng thức x i mũ ba bằng trừ p x i trừ q, được S ba bằng trừ p S một trừ ba q, mà S một bằng không, nên S ba bằng trừ ba q. Nhân đẳng thức với x i rồi cộng, được S bốn bằng trừ p S hai trừ q S một, bằng trừ p nhân trừ hai p, là hai p bình." },
          { html: R`$$V\,{}^tV=\begin{pmatrix}3&0&-2p\\0&-2p&-3q\\-2p&-3q&2p^2\end{pmatrix}$$`,
            say: "Thay số vào: dòng một là ba, không, trừ hai p; dòng hai là không, trừ hai p, trừ ba q; dòng ba là trừ hai p, trừ ba q, hai p bình. Delta chính là định thức của ma trận cấp ba này. Ta khai triển theo dòng một vì dòng này có một số không." }
        ]},
        { title: "Khai triển theo dòng 1", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">4</b><span>Số hạng cột 1:</span></div>$$\begin{vmatrix}-2p&-3q\\-3q&2p^2\end{vmatrix}=-4p^3-9q^2$$$$3\cdot(-4p^3-9q^2)=-12p^3-27q^2$$`,
            say: "Bước bốn. Theo mục ba chấm hai chương năm, số hạng của cột một là ba nhân định thức con. Định thức con bằng trừ hai p nhân hai p bình, trừ trừ ba q nhân trừ ba q, tức trừ bốn p mũ ba trừ chín q bình. Nhân ba được trừ mười hai p mũ ba trừ hai mươi bảy q bình." },
          { html: R`<div class="step"><b class="n">5</b><span>Cột 2 có số $0$. Cột 3, dấu $+$:</span></div>$$\begin{vmatrix}0&-2p\\-2p&-3q\end{vmatrix}=-4p^2$$$$(-2p)(-4p^2)=8p^3$$`,
            say: "Bước năm. Cột hai có phần tử bằng không nên bỏ. Cột ba mang dấu cộng vì một cộng ba là bốn, chẵn. Định thức con bằng không nhân trừ ba q, trừ trừ hai p nhân trừ hai p, bằng trừ bốn p bình. Nhân với trừ hai p được tám p mũ ba." },
          { html: R`<div class="step"><b class="n">6</b><span>Cộng:</span></div>$$\Delta=-12p^3-27q^2+8p^3$$$$=-4p^3-27q^2\quad\square$$`,
            say: "Bước sáu, cộng lại. Trừ mười hai p mũ ba cộng tám p mũ ba bằng trừ bốn p mũ ba, giữ trừ hai mươi bảy q bình. Vậy delta bằng trừ bốn p mũ ba trừ hai mươi bảy q bình. Cách bốn không chia trường hợp, ít dấu nguy hiểm, và cách làm này dùng được cho bậc cao hơn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Lưu ý</th></tr><tr><td>1. Hạ bậc</td><td>0</td><td>8 phút</td><td>xét $p,q=0$</td></tr><tr><td>2. Nhân thẳng</td><td>0</td><td>5 phút</td><td>chỉ Viète</td></tr><tr><td>3. Một nghiệm</td><td>0</td><td>5 phút</td><td>cần khai triển</td></tr><tr><td>4. Vandermonde</td><td>V</td><td>5 phút</td><td>khó sai dấu</td></tr></table>`,
            say: "So sánh. Cách một tám phút, lại phải xét riêng p bằng không và q bằng không. Cách hai năm phút, chỉ cần Viète. Cách ba năm phút, gọn nhưng cần nhìn ra y nhân y cộng p bình phương bằng q bình. Cách bốn năm phút, nếu đã học chương năm thì rất gọn." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 2</span>Ngắn, không chia trường hợp, chỉ dùng Viète.<br>Đã học Chương V: <b>Cách 4</b> gọn và khó sai dấu nhất.</div><div class="callout">Quy tắc chung: tích các hiệu ⇒ $f'(x_i)$ hoặc Vandermonde.</div>`,
            say: "Kết luận. Khi thi chương không, chọn cách hai: ngắn, không chia trường hợp, chỉ dùng Viète. Nếu đề thi cuối kỳ và em đã học chương năm, cách bốn gọn và ít sai dấu nhất. Quy tắc chung cho bài tương tự: gặp tích các hiệu nghiệm thì nghĩ tới đạo hàm tại nghiệm hoặc định thức Vandermonde." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo</span>$S_3,S_4$ tính nhờ $x_i^3=-px_i-q$.<br>Thử: $x^3-x$ ⇒ $\Delta=4$ ✔<br>Thử nghiệm kép: $x^3-3x+2$ ⇒ $108-108=0$ ✔</div>`,
            say: "Mẹo. Muốn tính tổng lũy thừa cao, đừng khai triển mà dùng chính phương trình để hạ bậc. Thử đáp số bằng x mũ ba trừ x, được bốn. Thử trường hợp nghiệm kép: x mũ ba trừ ba x cộng hai có nghiệm một, một, trừ hai; delta bằng không, và vế phải một trăm lẻ tám trừ một trăm lẻ tám cũng bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy dấu</span>• $\prod f'(x_i)=-\Delta$ (ba cặp đổi dấu).<br>• $x_1x_2x_3=-q$, không phải $q$.<br>• Cách 1: nhớ xét $p=0$, $q=0$.</div>`,
            say: "Bẫy. Một: tích ba đạo hàm bằng trừ delta, vì ba cặp đổi dấu. Quên dấu trừ là cả bài sai dấu. Hai: tích ba nghiệm bằng trừ q, không phải q. Ba: nếu làm cách một, nhớ xét riêng p bằng không và q bằng không, vì đã chia cho p và cho x i." },
          { html: R`<div class="box def"><span class="lbl">Ý nghĩa ($p,q$ thực)</span>$\Delta\gt0$: 3 nghiệm thực phân biệt<br>$\Delta\lt0$: 1 thực, 2 phức liên hợp<br>$\Delta=0$: có nghiệm bội</div><div class="callout">Liên hệ Cardano (§3.8):</div>$$\dfrac{q^2}4+\dfrac{p^3}{27}=-\dfrac{\Delta}{108}$$`,
            say: "Ý nghĩa để nhớ lâu, khi p và q thực. Delta dương thì có ba nghiệm thực phân biệt. Delta âm thì một nghiệm thực và hai nghiệm phức liên hợp. Delta bằng không thì có nghiệm bội. Và biểu thức dưới căn trong công thức Cardano chính là trừ delta chia một trăm lẻ tám, nên dấu của nó quyết định số nghiệm thực." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $\prod f'(x_i)=-\Delta$.<br>② $\sum x_i^2=-2p$, $\sum x_i^2x_j^2=p^2$.<br>③ $S_3=-3q$, $S_4=2p^2$.<br>④ $\Delta=(\det V)^2$.</div>`,
            say: "Tổng kết. Một: tích ba đạo hàm tại nghiệm bằng trừ delta. Hai: tổng bình phương nghiệm bằng trừ hai p, tổng bình phương các tích đôi một bằng p bình. Ba: S ba bằng trừ ba q, S bốn bằng hai p bình. Bốn: delta là bình phương định thức Vandermonde." },
          { html: R`<div class="box q"><span class="lbl">Đã chứng minh</span></div>$$\Delta=-4p^3-27q^2$$`,
            say: "Đẳng thức đã chứng minh bằng bốn cách: delta bằng trừ bốn p mũ ba trừ hai mươi bảy q bình. Em hãy tự làm lại cách hai một lần không nhìn lời giải, rồi thử cách bốn khi học xong chương năm. Cảm ơn em đã xem, chúc em ôn thi tốt." }
        ]}
      ]}
    ]
  };
})();
