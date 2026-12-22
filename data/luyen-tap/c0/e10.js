/* Video giải bài — Chương 0, e10: Bài 10 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e10"] = {
    id: "g-e10", title: "Bài 10 — Tìm U, V của đẳng thức Bézout: đi ngược Euclid, thay nghiệm, hệ số bất định", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 10 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Với $P,Q$ ở Bài 9, tìm $U,V$ sao cho</div>$$UP+VQ=\gcd(P,Q)$$<b>a)</b>$$P=X^6-7X^4+8X^3-7X+7$$$$Q=3X^5-7X^3+3X^2-7$$`,
            say: "Chào em. Đây là video bài mười chương không. Với hai cặp đa thức ở bài chín, ta tìm U và V để U nhân P cộng V nhân Q bằng ước chung lớn nhất. Ý a: P bằng X mũ sáu trừ bảy X mũ bốn cộng tám X mũ ba trừ bảy X cộng bảy, Q bằng ba X mũ năm trừ bảy X mũ ba cộng ba X bình trừ bảy." },
          { html: R`<b>b)</b>$$\begin{aligned}P=\;&X^5+X^4-X^3\\&-3X^2-3X-1\end{aligned}$$$$\begin{aligned}Q=\;&X^4-2X^3-X^2\\&-2X-1\end{aligned}$$<div class="callout">Bài 9: $\gcd$ lần lượt là $X^3+1$ và $1$.</div>`,
            say: "Ý b: P bằng X mũ năm cộng X mũ bốn trừ X mũ ba trừ ba X bình trừ ba X trừ một, còn Q bằng X mũ bốn trừ hai X mũ ba trừ X bình trừ hai X trừ một. Từ bài chín ta biết ước chung lớn nhất: ý a là X mũ ba cộng một, ý b là một. Bây giờ khác bài chín ở chỗ: mọi hằng số đã nhân phải được ghi lại cẩn thận." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 và các hướng làm", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">a-1: đi ngược Euclid</span><span class="chip c2">a-2: chia gcd, thay nghiệm</span><span class="chip c3">a-3: hệ số bất định</span></div><div class="chips"><span class="chip c4">b-1: bảng $U_k,V_k$</span><span class="chip c5">b-2: thay nghiệm của $P$</span></div>`,
            say: "Vẫn là dạng tám, nhưng phần khó là tìm U, V. Ý a có ba cách: đi ngược các phép chia Euclid, chia cả hai vế cho ước chung lớn nhất rồi thay nghiệm, và hệ số bất định. Ý b có hai cách: bảng Euclid mở rộng, và thay nghiệm của P. Cuối video ta chọn cách nhanh nhất cho từng ý." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Bézout, bậc của U và V, nghiệm", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.4 — Euclid mở rộng</span>$P_{k-2}=Q_{k-1}P_{k-1}+P_k$ thì</div>$$U_k=U_{k-2}-Q_{k-1}U_{k-1}$$$$V_k=V_{k-2}-Q_{k-1}V_{k-1}$$<div class="callout">Luôn có $P_k=U_kP+V_kQ$.</div>`,
            say: "Lý thuyết cho cách đi ngược và cách bảng, mục ba chấm bốn. Đánh số P không là P, P một là Q, rồi các phần dư. U và V của dòng mới bằng U, V hai dòng trước trừ thương nhân U, V dòng ngay trước. Nhờ vậy, mỗi phần dư đều viết được thành U nhân P cộng V nhân Q." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.4 — bậc nhỏ nhất</span>Đặt $D=\gcd$, $A=P/D$, $B=Q/D$. Ta có $UA+VB=1$, và có đúng một cặp với</div>$$\deg U\lt\deg B,\quad\deg V\lt\deg A$$`,
            say: "Lý thuyết cho cách hai và ba. Gọi D là ước chung lớn nhất, chia đẳng thức cho D được U nhân A cộng V nhân B bằng một, với A, B nguyên tố cùng nhau. Trong các cặp U, V, có đúng một cặp thỏa bậc U nhỏ hơn bậc B và bậc V nhỏ hơn bậc A. Đó là cặp ta tìm, và nó chính là kết quả của Euclid mở rộng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 · Ch. V §4.2 (nội suy)</span>Tại nghiệm $x$ của $A$: $V(x)B(x)=1$.<br>Đa thức bậc $\lt n$ được xác định bởi giá trị tại $n$ điểm phân biệt.</div>`,
            say: "Ý tưởng thay nghiệm. Nếu x là nghiệm của A thì số hạng U A bằng không, nên V tại x nhân B tại x bằng một, tức V tại x bằng một chia B tại x. Một đa thức bậc nhỏ hơn n được xác định hoàn toàn bởi giá trị tại n điểm phân biệt. Đây là ý tưởng đa thức nội suy ở chương năm." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1", title: "Đi ngược thuật toán Euclid (≈ 6 phút)", scenes: [
        { title: "Lấy lại phép chia ở Bài 9 và đi ngược", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý a, Cách 1</span>Từ Bài 9: $R_1=2X^4-3X^3+2X-3$. Viết $X^3+1$ qua $P,Q$.</div>`,
            say: "Ý a, cách một: đi ngược thuật toán Euclid. Em hãy dừng video và thử làm theo cách này trước. Ở bài chín, ta đã có R một bằng hai X mũ bốn trừ ba X mũ ba cộng hai X trừ ba. Bây giờ hãy viết X mũ ba cộng một theo P và Q.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Phép chia 1 (hằng số ghi đầy đủ):</span></div>$$3P-XQ=-7R_1$$$$R_1=\frac{XQ-3P}{7}$$`,
            say: "Bước một. Phép chia đầu tiên là ba P trừ X nhân Q bằng trừ bảy R một. Vì đề hỏi U, V nên ta giữ nguyên số bảy này. Giải ra R một: bằng X nhân Q trừ ba P, tất cả chia bảy. Đây là lúc nhiều bạn bỏ mất số bảy." },
          { html: R`<div class="step"><b class="n">2</b><span>Phép chia 2:</span></div>$$4Q-(6X+9)R_1=-(X^3+1)$$$$X^3+1=(6X+9)R_1-4Q$$`,
            say: "Bước hai. Phép chia thứ hai là bốn Q trừ sáu X cộng chín nhân R một bằng trừ X mũ ba cộng một. Đổi dấu cả hai vế: X mũ ba cộng một bằng sáu X cộng chín nhân R một, trừ bốn Q. Vế trái là ước chung lớn nhất, đúng thứ ta cần." },
          { html: R`<div class="step"><b class="n">3</b><span>Thế $R_1$, gom theo $P$ và $Q$:</span></div>$$X^3+1=\frac{(6X+9)(XQ-3P)}{7}-4Q$$$$U=-\frac{3(6X+9)}{7}$$`,
            say: "Bước ba: thay R một vào. Vế phải gồm sáu X cộng chín nhân X Q trừ ba P, chia bảy, rồi trừ bốn Q. Hệ số của P là trừ ba nhân sáu X cộng chín chia bảy. Đó chính là U, ta được U bằng trừ mười tám X cộng hai mươi bảy, tất cả chia bảy." },
          { html: R`<div class="step"><b class="n">4</b><span>Hệ số của $Q$:</span></div>$$V=\frac{X(6X+9)}{7}-4$$$$=\frac{6X^2+9X-28}{7}$$`,
            say: "Bước bốn: hệ số của Q là X nhân sáu X cộng chín, chia bảy, rồi trừ bốn. Quy đồng mẫu bảy: sáu X bình cộng chín X trừ hai mươi tám, tất cả chia bảy. Chú ý số bốn từ bốn Q phải nhân lên thành hai mươi tám khi quy đồng." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span></div>$$U=-\frac{18X+27}{7}$$$$V=\frac{6X^2+9X-28}{7}$$<div class="callout">Thử $X=0$: $-\frac{27}{7}\cdot7+(-4)(-7)=1$ ✔</div>`,
            say: "Kết quả: U bằng trừ mười tám X trừ hai mươi bảy chia bảy, V bằng sáu X bình cộng chín X trừ hai mươi tám chia bảy. Thử tại X bằng không: U bằng trừ hai mươi bảy phần bảy, P bằng bảy, tích là trừ hai mươi bảy. V bằng trừ bốn, Q bằng trừ bảy, tích là hai mươi tám. Tổng bằng một, đúng bằng X mũ ba cộng một tại không." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2", title: "Chia cho gcd rồi thay nghiệm (≈ 4 phút)", scenes: [
        { title: "Chia rồi thay nghiệm của 3X² − 7", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Chia hai vế cho $X^3+1$, rồi thay nghiệm của $3X^2-7$.</div>`,
            say: "Cách hai: chia cho ước chung lớn nhất trước. Em hãy dừng video và thử làm theo cách này trước. Chia cả hai vế cho X mũ ba cộng một, rồi chọn thừa số bậc thấp nhất để thay nghiệm, số hạng kia sẽ biến mất.", wait: 75 },
          { html: R`$$U(X^3-7X+7)+V(3X^2-7)=1$$<div class="callout">$\deg U\lt2$, $\deg V\lt3$. Nghiệm $x$ của $3X^2-7$: $x^2=\frac73$.</div>`,
            say: "Chia hai vế cho X mũ ba cộng một, được U nhân X mũ ba trừ bảy X cộng bảy, cộng V nhân ba X bình trừ bảy, bằng một. Số đã nhỏ hẳn đi. Bậc U nhỏ hơn hai, bậc V nhỏ hơn ba. Khi x bình bằng bảy phần ba thì số hạng chứa V bằng không." },
          { html: R`<div class="step"><b class="n">1</b><span>$x^3=\frac73x$ nên</span></div>$$x^3-7x+7=7-\tfrac{14}{3}x$$$$U(x)=\frac{1}{7-\frac{14}{3}x}=\frac{3}{7(3-2x)}$$`,
            say: "Với x bình bằng bảy phần ba, x mũ ba bằng bảy phần ba x, nên x mũ ba trừ bảy x cộng bảy bằng bảy trừ mười bốn phần ba x. Vậy U tại x bằng một chia cho số đó, gọn lại là ba chia bảy nhân ba trừ hai x." },
          { html: R`<div class="step"><b class="n">2</b><span>Nhân liên hợp $(3+2x)$:</span></div>$$U(x)=\frac{3(3+2x)}{7(9-4x^2)}$$$$9-4x^2=9-\tfrac{28}{3}=-\tfrac13$$$$U=-\frac{9(2X+3)}{7}$$`,
            say: "Khử mẫu chứa x bằng cách nhân tử và mẫu với ba cộng hai x. Mẫu còn bảy nhân chín trừ bốn x bình. Chín trừ bốn nhân bảy phần ba bằng trừ một phần ba. Vậy U tại x bằng trừ chín nhân hai x cộng ba, chia bảy. Đẳng thức này đúng tại hai nghiệm của ba X bình trừ bảy, mà U bậc nhất, nên U chính là đa thức đó." },
          { html: R`<div class="step"><b class="n">3</b><span>Tìm $V=\dfrac{1-U\,(X^3-7X+7)}{3X^2-7}$</span></div>$$(2X+3)(X^3-7X+7)$$$$=2X^4+3X^3-14X^2-7X+21$$`,
            say: "Bước ba tìm V bằng một phép chia. V bằng một trừ U nhân X mũ ba trừ bảy X cộng bảy, chia cho ba X bình trừ bảy. Trước hết nhân hai X cộng ba với đa thức đó, được hai X mũ bốn cộng ba X mũ ba trừ mười bốn X bình trừ bảy X cộng hai mươi mốt." },
          { html: R`$$1-U(X^3-7X+7)=\tfrac17\,N$$$$\begin{aligned}N=\;&18X^4+27X^3-126X^2\\&-63X+196\end{aligned}$$$$N=(3X^2-7)(6X^2+9X-28)$$<div class="callout">$V=\frac{6X^2+9X-28}{7}$ ✔</div>`,
            say: "Nhân với chín phần bảy rồi cộng một, ta được một phần bảy của N, với N bằng mười tám X mũ bốn cộng hai mươi bảy X mũ ba trừ một trăm hai mươi sáu X bình trừ sáu mươi ba X cộng một trăm chín mươi sáu. Chia N cho ba X bình trừ bảy được sáu X bình cộng chín X trừ hai mươi tám, dư không. Đúng V của cách một." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3", title: "Hệ số bất định (≈ 5 phút)", scenes: [
        { title: "Đặt ẩn và giải hệ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đặt $U=aX+b$, $V=cX^2+dX+e$ trong đẳng thức đã chia.</div>`,
            say: "Cách ba: hệ số bất định. Em hãy dừng video và thử làm theo cách này trước. Vì biết bậc, đặt U bằng a X cộng b, V bằng c X bình cộng d X cộng e, rồi khai triển và so hệ số hai vế.", wait: 60 },
          { html: R`$$a+3c=0$$$$b+3d=0$$$$-7a-7c+3e=0$$$$7a-7b-7d=0$$$$7b-7e=1$$<div class="callout">Lần lượt hệ số $X^4,X^3,X^2,X,1$.</div>`,
            say: "Khai triển U nhân X mũ ba trừ bảy X cộng bảy cộng V nhân ba X bình trừ bảy, rồi đồng nhất với một. Hệ số X mũ bốn cho a cộng ba c bằng không. X mũ ba: b cộng ba d bằng không. X bình: trừ bảy a trừ bảy c cộng ba e bằng không. Bậc nhất: bảy a trừ bảy b trừ bảy d bằng không. Hằng số: bảy b trừ bảy e bằng một." },
          { html: R`<div class="step"><b class="n">1</b><span>$a=-3c$, $b=-3d$; phương trình bậc nhất ⇒ $d=\frac32c$, rồi $e=-\frac{14}{3}c$.</span></div>$$7b-7e=\tfrac76c=1\Rightarrow c=\tfrac67$$`,
            say: "Giải: a bằng trừ ba c, b bằng trừ ba d. Thế vào phương trình bậc nhất được d bằng ba phần hai c. Từ phương trình X bình, e bằng trừ mười bốn phần ba c. Cuối cùng phương trình hằng số cho bảy phần sáu c bằng một, tức c bằng sáu phần bảy." },
          { html: R`$$a=-\tfrac{18}{7},\quad b=-\tfrac{27}{7}$$$$d=\tfrac97,\quad e=-4$$<div class="callout">$U,V$ trùng hai cách trước ✔</div>`,
            say: "Thay ngược lại: a bằng trừ mười tám phần bảy, b bằng trừ hai mươi bảy phần bảy, d bằng chín phần bảy, e bằng trừ bốn. Ghép lại đúng U và V đã tìm ở hai cách trước. Cách này năm phương trình, năm ẩn, thường lâu hơn cách thay nghiệm." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1", title: "Bảng Euclid mở rộng (≈ 15 phút, phân số nặng)", scenes: [
        { title: "Thương và vài dòng đầu của bảng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 1</span>Lập bảng $U_k,V_k$ theo các thương của phép chia Euclid (giữ đúng phân số).</div>`,
            say: "Ý b, cách một: bảng Euclid mở rộng. Em hãy dừng video và thử làm theo cách này trước. Lần này không được bỏ hằng số, mỗi thương phải lấy đúng từ phép chia của P cho Q, và của các phần dư tiếp theo.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Các thương (chia đúng, không bỏ hằng số):</span></div>$$Q_1=X+3,\quad Q_2=\tfrac X6-\tfrac7{18}$$$$Q_3=-\tfrac{27X}{4}+\tfrac{117}{32}$$$$Q_4=-\tfrac{256X}{1539}-\tfrac{1696}{29241}$$<div class="callout">Dư cuối: $-\frac{64}{1083}$.</div>`,
            say: "Bốn thương của dãy chia đúng là: X cộng ba; X chia sáu trừ bảy phần mười tám; trừ hai mươi bảy X chia bốn cộng một trăm mười bảy phần ba mươi hai; rồi một thương với mẫu rất lớn. Phần dư khác không cuối cùng là hằng số trừ sáu mươi bốn phần một nghìn không trăm tám mươi ba. Em thấy phân số tăng rất nhanh." },
          { html: R`<div class="step"><b class="n">2</b><span>Dòng 2 (dùng $Q_1$):</span></div>$$U_2=1,\quad V_2=-(X+3)$$<div class="step"><b class="n">3</b><span>Dòng 3 (dùng $Q_2$):</span></div>$$U_3=-\tfrac X6+\tfrac7{18}$$$$V_3=\tfrac{X^2}{6}+\tfrac X9-\tfrac16$$`,
            say: "Hai dòng đầu bảng là một, không và không, một. Dòng hai bằng dòng không trừ Q một nhân dòng một, cho U hai bằng một và V hai bằng trừ X cộng ba. Dòng ba bằng dòng một trừ Q hai nhân dòng hai: U ba bằng trừ X chia sáu cộng bảy phần mười tám, V ba bằng X bình chia sáu cộng X chia chín trừ một phần sáu." },
          { html: R`<div class="step"><b class="n">4</b><span>Dòng 4:</span></div>$$U_4=-\tfrac{9X^2}{8}+\tfrac{207X}{64}-\tfrac{27}{64}$$<div class="step"><b class="n">5</b><span>Dòng 5 rồi chia cho $-\frac{64}{1083}$:</span></div>$$U=\frac{19X^3-48X^2+5X-37}{6}$$`,
            say: "Dòng bốn tính tương tự, được U bốn bằng trừ chín X bình chia tám cộng hai trăm lẻ bảy X chia sáu mươi bốn trừ hai mươi bảy phần sáu mươi bốn, và V bốn bậc ba. Tiếp tục tới dòng năm rồi chia tất cả cho dư cuối, được U bằng mười chín X mũ ba trừ bốn mươi tám X bình cộng năm X trừ ba mươi bảy, tất cả chia sáu." },
          { html: R`$$\begin{aligned}V=-\tfrac16(&19X^4+9X^3-25X^2\\&-44X-31)\end{aligned}$$<div class="callout">Mất khoảng 15 phút, rất dễ sai phân số. Đi thi phải trình bày đủ bảng để được điểm từng bước.</div>`,
            say: "Và V bằng trừ một phần sáu của mười chín X mũ bốn cộng chín X mũ ba trừ hai mươi lăm X bình trừ bốn mươi bốn X trừ ba mươi mốt. Cách này đúng nhưng nặng, khoảng mười lăm phút. Nếu đi thi buộc phải dùng nó, hãy ghi đủ từng dòng bảng, vì sai ở cuối vẫn được điểm các bước đúng." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2", title: "Thay nghiệm của P (≈ 8 phút)", scenes: [
        { title: "Vì sao tại nghiệm của P thì VQ = 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 2</span>Dùng $P=(X+1)(X^2+X+1)(X^2-X-1)$. Tìm $V$ trên từng nhân tử.</div>`,
            say: "Ý b, cách hai: thay nghiệm của P. Đây là trọng tâm của video, nên ta đi thật chậm. Em hãy dừng video và thử làm theo cách này trước. Dùng phân tích P đã tìm ở bài chín: X cộng một, nhân X bình cộng X cộng một, nhân X bình trừ X trừ một.", wait: 90 },
          { html: R`<div class="box thm"><span class="lbl">Ý tưởng</span>$U P+VQ=1$. Nếu $P(x)=0$ thì</div>$$U(x)\cdot0+V(x)Q(x)=1$$$$V(x)=\frac{1}{Q(x)}$$<div class="callout">$P$ có $5$ nghiệm phân biệt, $V$ có bậc $\le4$ ⇒ $V$ được xác định.</div>`,
            say: "Vì sao tại nghiệm của P thì V nhân Q bằng một? Đẳng thức U P cộng V Q bằng một đúng với mọi X. Thay x là nghiệm của P thì số hạng U P bằng không, nên chỉ còn V tại x nhân Q tại x bằng một. P có năm nghiệm phân biệt, còn V có bậc tối đa bốn, vừa đủ năm giá trị để xác định." },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân tử $X+1$, $x=-1$:</span></div>$$Q(-1)=3\Rightarrow V(-1)=\tfrac13$$<div class="step"><b class="n">2</b><span>Nhân tử $X^2+X+1$: Bài 9 có $Q(x)=-2$</span></div>$$V(x)=-\tfrac12$$`,
            say: "Trên nhân tử thứ nhất: nghiệm trừ một, Q tại trừ một bằng ba, nên V tại trừ một bằng một phần ba. Trên nhân tử thứ hai: ở bài chín ta đã tính được Q tại nghiệm của X bình cộng X cộng một bằng trừ hai. Vậy V tại đó bằng trừ một phần hai, một hằng số." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân tử $X^2-X-1$: $x^2=x+1$, $Q(x)=-4x-2$. Tìm $V=ax+b$:</span></div>$$(-4x-2)(ax+b)=1$$<div class="callout">Thay $x^2=x+1$:<br>$6a+4b=0$, $4a+2b=-1$.</div>`,
            say: "Trên nhân tử thứ ba: nghiệm thỏa x bình bằng x cộng một, và Q bằng trừ bốn x trừ hai. Ta cần nghịch đảo của nó, tìm dưới dạng a x cộng b. Nhân ra rồi thay x bình bằng x cộng một: hệ số của x cho sáu a cộng bốn b bằng không, hằng số cho bốn a cộng hai b bằng trừ một." },
          { html: R`$$a=-1,\quad b=\tfrac32$$$$V(x)=\tfrac32-x$$<div class="box ex"><span class="lbl">Thử</span>$(-4x-2)(\frac32-x)=4x^2-4x-3$<br>$=4(x+1)-4x-3=1$ ✔</div>`,
            say: "Giải hệ được a bằng trừ một, b bằng ba phần hai. Vậy V trên nhân tử này bằng ba phần hai trừ x. Thử lại: trừ bốn x trừ hai nhân ba phần hai trừ x bằng bốn x bình trừ bốn x trừ ba. Thay x bình bằng x cộng một thì còn đúng một." }
        ]},
        { title: "Ghép ba điều kiện để dựng V", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">4</b><span>Đã khớp nhân tử 2 nếu viết</span></div>$$V=-\tfrac12+(X^2+X+1)\,W$$<div class="callout">$\deg V\le4$ ⇒ $\deg W\le2$: 3 ẩn, còn 3 điều kiện.</div>`,
            say: "Bây giờ ghép. Viết V bằng trừ một phần hai cộng X bình cộng X cộng một nhân W. Tại nghiệm của X bình cộng X cộng một, số hạng sau bằng không, nên điều kiện trên nhân tử hai tự động đúng. V bậc tối đa bốn nên W bậc tối đa hai, có ba hệ số, đúng bằng số điều kiện còn lại." },
          { html: R`<div class="step"><b class="n">5</b><span>Trên $x^2=x+1$: $x^2+x+1=2x+2$.</span></div>$$-\tfrac12+(2x+2)W=\tfrac32-x$$$$W=\frac{2-x}{2x+2}=\frac{5-3x}{2}$$`,
            say: "Trên nhân tử ba, x bình cộng x cộng một bằng hai x cộng hai. Phương trình thành trừ một phần hai cộng hai x cộng hai nhân W bằng ba phần hai trừ x, suy ra W bằng hai trừ x chia hai x cộng hai. Dùng hệ số bất định như trên, được W bằng năm trừ ba x chia hai. Thử: nhân lại với hai x cộng hai ra đúng hai trừ x." },
          { html: R`<div class="step"><b class="n">6</b><span>Thêm bội của $X^2-X-1$ (không đổi giá trị trên nhân tử 3):</span></div>$$W=\frac{5-3X}{2}+k(X^2-X-1)$$`,
            say: "Vậy W bằng năm trừ ba X chia hai cộng k nhân X bình trừ X trừ một. Số hạng thêm vào triệt tiêu tại nghiệm của nhân tử ba, nên không phá điều kiện đã có. Còn đúng một ẩn k, và còn đúng một điều kiện chưa dùng, là tại trừ một." },
          { html: R`<div class="step"><b class="n">7</b><span>$V(-1)=-\frac12+1\cdot W(-1)=\frac13$</span></div>$$W(-1)=\tfrac56$$$$W(-1)=4+k$$$$k=-\tfrac{19}{6}$$`,
            say: "Tại trừ một, X bình cộng X cộng một bằng một, nên V tại trừ một bằng trừ một phần hai cộng W tại trừ một, và phải bằng một phần ba. Vậy W tại trừ một bằng năm phần sáu. Mặt khác W tại trừ một bằng bốn cộng k. Suy ra k bằng năm phần sáu trừ bốn, bằng trừ mười chín phần sáu." }
        ]},
        { title: "Khai triển, tìm U và thử lại", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">8</b><span>Hai tích cần dùng:</span></div>$$(X^2+X+1)(5-3X)$$$$=-3X^3+2X^2+2X+5$$$$(X^2+X+1)(X^2-X-1)$$$$=X^4-X^2-2X-1$$`,
            say: "Khai triển. Tích thứ nhất của X bình cộng X cộng một với năm trừ ba X là trừ ba X mũ ba cộng hai X bình cộng hai X cộng năm. Tích thứ hai với X bình trừ X trừ một chính là P chia X cộng một, bằng X mũ bốn trừ X bình trừ hai X trừ một." },
          { html: R`$$V=-\tfrac12+\frac{-3X^3+2X^2+2X+5}{2}$$$$-\tfrac{19}{6}(X^4-X^2-2X-1)$$<div class="callout">Quy đồng mẫu $6$.</div>$$\begin{aligned}6V=\;&-19X^4-9X^3+25X^2\\&+44X+31\end{aligned}$$`,
            say: "Ghép lại: V bằng trừ một phần hai, cộng tích thứ nhất chia hai, trừ mười chín phần sáu nhân tích thứ hai. Quy đồng mẫu sáu: hệ số X mũ bốn trừ mười chín, X mũ ba trừ chín, X bình sáu cộng mười chín bằng hai mươi lăm, X sáu cộng ba mươi tám bằng bốn mươi bốn, hằng số trừ ba cộng mười lăm cộng mười chín bằng ba mươi mốt." },
          { html: R`<div class="step"><b class="n">9</b><span>$U$ bậc $\le3$: $6UP=6(1-VQ)$. So 4 hệ số đầu.</span></div>$$6(1-VQ)=19X^8-29X^7$$$$-62X^6-41X^5+\cdots$$`,
            say: "Tìm U mà không cần chia dài. U bậc tối đa ba, và sáu U P bằng sáu trừ sáu V Q. Ta chỉ cần bốn hệ số cao nhất của vế phải: mười chín X mũ tám, trừ hai mươi chín X mũ bảy, trừ sáu mươi hai X mũ sáu, trừ bốn mươi mốt X mũ năm. Các hệ số này chỉ phụ thuộc bốn hạng tử đầu của V và Q." },
          { html: R`<div class="step"><b class="n">10</b><span>Đặt $6U=aX^3+bX^2+cX+d$:</span></div>$$a=19$$$$a+b=-29\Rightarrow b=-48$$$$-a+b+c=-62\Rightarrow c=5$$$$-3a-b+c+d=-41$$$$d=-37$$`,
            say: "Đặt sáu U bằng a X mũ ba cộng b X bình cộng c X cộng d rồi nhân với P. Hệ số X mũ tám cho a bằng mười chín. X mũ bảy cho a cộng b bằng trừ hai mươi chín nên b bằng trừ bốn mươi tám. X mũ sáu cho c bằng năm. X mũ năm cho d bằng trừ ba mươi bảy." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả ý b</span></div>$$U=\frac{19X^3-48X^2+5X-37}{6}$$$$\begin{aligned}V=-\tfrac16(&19X^4+9X^3-25X^2\\&-44X-31)\end{aligned}$$<div class="callout">Trùng Cách 1 ✔</div>`,
            say: "Vậy U bằng mười chín X mũ ba trừ bốn mươi tám X bình cộng năm X trừ ba mươi bảy, chia sáu, và V bằng trừ một phần sáu của mười chín X mũ bốn cộng chín X mũ ba trừ hai mươi lăm X bình trừ bốn mươi bốn X trừ ba mươi mốt. Đúng kết quả của bảng Euclid ở cách một." },
          { html: R`<div class="box ex"><span class="lbl">Thử tại $X=0$</span>$P(0)=Q(0)=-1$</div>$$U(0)=-\tfrac{37}{6},\quad V(0)=\tfrac{31}{6}$$$$\tfrac{37}{6}-\tfrac{31}{6}=1\ ✔$$`,
            say: "Thử lại tại X bằng không. P và Q tại không đều bằng trừ một. U tại không bằng trừ ba mươi bảy phần sáu, V tại không bằng ba mươi mốt phần sáu. U P cộng V Q bằng ba mươi bảy phần sáu trừ ba mươi mốt phần sáu, bằng một. Đúng rồi, và phép thử này chỉ mất mười giây." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th></tr><tr><td>a1. Đi ngược</td><td>0</td><td>6 phút</td></tr><tr><td>a2. Thay nghiệm</td><td>0</td><td>4 phút</td></tr><tr><td>a3. Bất định</td><td>0, II</td><td>5 phút</td></tr><tr><td>b1. Bảng $U,V$</td><td>0</td><td>15 phút</td></tr><tr><td>b2. Thay nghiệm</td><td>0, V</td><td>8 phút</td></tr></table>`,
            say: "Chọn cách nào? Ý a: đi ngược sáu phút, chia cho ước chung rồi thay nghiệm bốn phút, hệ số bất định năm phút. Ý b: bảng Euclid khoảng mười lăm phút với phân số rất nặng, còn thay nghiệm của P khoảng tám phút với số nhỏ hơn hẳn." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span><b>a)</b> Cách 2: chia cho $\gcd$ trước.<br><b>b)</b> Cách 2 nếu phân tích được $P$; không thì bảng $U_k,V_k$, trình bày đủ bước.</div>`,
            say: "Kết luận: ý a chọn cách hai, chia cho ước chung lớn nhất trước, số nhỏ hẳn đi. Ý b chọn cách hai nếu phân tích được P; nếu không phân tích được thì dùng bảng và trình bày đủ các bước. Quy tắc chung: muốn tính nhẹ thì luôn chia cho ước chung trước, và tận dụng nghiệm của một trong hai đa thức." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Kiểm bậc, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Kiểm bậc</span>$\deg U\lt\deg\frac Q{\gcd}$, $\deg V\lt\deg\frac P{\gcd}$<br>a) $1\lt2$, $2\lt3$<br>b) $3\lt4$, $4\lt5$ ✔</div><div class="box ex"><span class="lbl">Thử $X=0$</span>mất 10 giây.</div>`,
            say: "Hai mẹo kiểm tra. Một: kiểm bậc. Bậc U phải nhỏ hơn bậc của Q chia ước chung, bậc V nhỏ hơn bậc của P chia ước chung: ý a là một nhỏ hơn hai và hai nhỏ hơn ba, ý b là ba nhỏ hơn bốn và bốn nhỏ hơn năm. Hai: thay X bằng không, mười giây là biết đúng sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $U,V$ <b>không duy nhất</b>: cộng $T\frac Q{\gcd}$ vào $U$, bớt $T\frac P{\gcd}$ ở $V$ vẫn đúng.<br>• Bài 9 đã nhân hằng số thì ở đây phải ghi lại hằng số đó.</div>`,
            say: "Hai bẫy. Một: U, V không duy nhất. Cộng vào U một bội của Q chia ước chung và bớt ở V đúng bội đó của P chia ước chung thì đẳng thức vẫn đúng, nên đáp số khác bạn chưa chắc sai. Hai: ở bài chín ta nhân hằng số thoải mái, còn ở đây phải tính lại đúng hằng số đó, nếu không đáp số lệch." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box q"><span class="lbl">Đáp số a)</span></div>$$U=-\frac{18X+27}{7}$$$$V=\frac{6X^2+9X-28}{7}$$<div class="box q"><span class="lbl">Đáp số b)</span></div>$$U=\frac{19X^3-48X^2+5X-37}{6}$$$$\begin{aligned}V=-\tfrac16(&19X^4+9X^3-25X^2\\&-44X-31)\end{aligned}$$`,
            say: "Tổng kết. Ý a: U bằng trừ mười tám X trừ hai mươi bảy chia bảy, V bằng sáu X bình cộng chín X trừ hai mươi tám chia bảy. Ý b: U bằng mười chín X mũ ba trừ bốn mươi tám X bình cộng năm X trừ ba mươi bảy chia sáu, V bằng trừ một phần sáu của đa thức bậc bốn trên màn hình. Cảm ơn em đã theo dõi, hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
