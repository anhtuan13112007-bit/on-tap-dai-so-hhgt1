/* Video giải bài — Chương 0, e9: Bài 9 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e9"] = {
    id: "g-e9", title: "Bài 9 — Tìm UCLN của hai cặp đa thức: Euclid, phân tích và thử nghiệm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 9 — Ý a)</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm UCLN của</div>$$P=X^6-7X^4+8X^3-7X+7$$$$Q=3X^5-7X^3+3X^2-7$$`,
            say: "Chào em. Đây là video bài chín của chương không. Đề yêu cầu tìm ước chung lớn nhất của hai cặp đa thức. Ý a: P bằng X mũ sáu trừ bảy X mũ bốn cộng tám X mũ ba trừ bảy X cộng bảy, và Q bằng ba X mũ năm trừ bảy X mũ ba cộng ba X bình trừ bảy." },
          { html: R`<h3>Bài 9 — Ý b)</h3>$$\begin{aligned}P=\;&X^5+X^4-X^3\\&-3X^2-3X-1\end{aligned}$$$$\begin{aligned}Q=\;&X^4-2X^3-X^2\\&-2X-1\end{aligned}$$<div class="callout">Chỉ hỏi UCLN ⇒ được nhân phần dư với hằng số khác $0$.</div>`,
            say: "Ý b: P bằng X mũ năm cộng X mũ bốn trừ X mũ ba trừ ba X bình trừ ba X trừ một, Q bằng X mũ bốn trừ hai X mũ ba trừ X bình trừ hai X trừ một. Thầy gạch chân: đề chỉ hỏi ước chung lớn nhất, không hỏi U, V, nên khi chia ta được phép nhân phần dư với hằng số khác không cho đỡ phân số." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 và các hướng làm", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8 — UCLN</span>Từ khóa “tìm UCLN” ⇒ Euclid, hoặc phân tích nhân tử / tìm nghiệm chung.</div><div class="callout">Ý a có hệ số lặp lại $3,-7,3,-7$. Ý b thì không, nhưng $P(-1)$ đáng thử.</div>`,
            say: "Nhận diện: đây là dạng tám, tìm ước chung lớn nhất. Có hai hướng lớn: thuật toán Euclid, hoặc phân tích nhân tử rồi tìm nghiệm chung. Nhìn qua ta thấy ý a có hệ số lặp lại theo cặp, rất đáng nhóm. Ý b không đẹp như vậy, nhưng thử X bằng trừ một thì P triệt tiêu, gợi ý phân tích được." },
          { html: R`<div class="chips"><span class="chip c1">a-1: Euclid</span><span class="chip c2">a-2: Nhóm hạng tử</span><span class="chip c3">a-3: Thử nghiệm</span></div><div class="chips"><span class="chip c4">b-1: Euclid hệ số nguyên</span><span class="chip c5">b-2: Phân tích $P$, thử vào $Q$</span></div>`,
            say: "Ý a có ba cách: Euclid, nhóm hạng tử, và phân tích Q rồi thử nghiệm vào P. Ý b có hai cách: Euclid với hệ số nguyên, và phân tích P rồi thử các nghiệm vào Q. Em hãy chú ý xem cách nào nhanh nhất cho mỗi ý, vì đó chính là câu trả lời cho phòng thi." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Euclid, nghiệm chung, Horner", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.3, §3.4 — Euclid</span>$P=Q_1Q+R$ ⇒ $\gcd(P,Q)=\gcd(Q,R)$. UCLN = dư khác $0$ cuối (đơn hệ).</div><div class="callout">Nhân dư với $c\neq0$ không đổi UCLN.</div>`,
            say: "Lý thuyết cho cách Euclid, mục ba chấm ba và ba chấm bốn. Nếu P bằng thương nhân Q cộng R thì ước chung lớn nhất của P và Q bằng ước chung lớn nhất của Q và R. Lặp lại cho tới khi dư bằng không. Phần dư khác không cuối cùng là đáp số. Nhân phần dư với hằng số khác không không làm đổi gì cả." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — Bézout và Horner</span>$X-c$ chia hết $P$ ⇔ $P(c)=0$. Sơ đồ Horner cho thương.</div><div class="callout">§3.6: trên $\mathbb C$, không có nghiệm chung ⇔ $\gcd=1$.</div>`,
            say: "Lý thuyết cho cách phân tích. Theo định lý Bézout ở mục ba chấm năm, X trừ c chia hết P khi và chỉ khi P tại c bằng không, và sơ đồ Horner cho ta thương. Theo mục ba chấm sáu, trên số phức mỗi đa thức bậc dương đều có nghiệm, nên hai đa thức không có nghiệm phức chung thì ước chung lớn nhất là một." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1", title: "Thuật toán Euclid (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Chia $P$ cho $Q$, khử mẫu bằng $3P-XQ$. Chia tiếp đến khi dư bằng $0$.</div>`,
            say: "Ý a, cách một: thuật toán Euclid. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: để khỏi phân số, thay vì chia P cho Q hãy tính ba P trừ X nhân Q, rồi chia tiếp Q cho phần dư vừa được.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Khử $X^6$:</span></div>$$3P-XQ=-14X^4+21X^3-14X+21$$$$=-7(2X^4-3X^3+2X-3)$$<div class="callout">$R_1=2X^4-3X^3+2X-3$</div>`,
            say: "Bước một: ba P trừ X nhân Q. Hai đa thức đều có ba X mũ sáu nên triệt tiêu. Còn trừ hai mươi mốt cộng bảy bằng trừ mười bốn X mũ bốn, hai mươi bốn trừ ba bằng hai mươi mốt X mũ ba, rồi trừ mười bốn X cộng hai mươi mốt. Đặt trừ bảy ra ngoài, được R một bằng hai X mũ bốn trừ ba X mũ ba cộng hai X trừ ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia $Q$ cho $R_1$ (nhân $Q$ với $4$):</span></div>$$4Q-6XR_1=18X^4-28X^3+18X-28$$$$4Q-(6X+9)R_1=-X^3-1$$`,
            say: "Bước hai: chia Q cho R một. Nhân Q với bốn được mười hai X mũ năm và các hạng tử khác, trừ sáu X nhân R một còn mười tám X mũ bốn trừ hai mươi tám X mũ ba cộng mười tám X trừ hai mươi tám. Trừ tiếp chín lần R một, còn trừ X mũ ba trừ một. Vậy phần dư, sau khi đổi dấu, là R hai bằng X mũ ba cộng một." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia $R_1$ cho $R_2=X^3+1$:</span></div>$$R_1=(2X-3)(X^3+1)$$<div class="callout">Dư $0$ ⇒ dừng.</div>$$\gcd(P,Q)=X^3+1$$`,
            say: "Bước ba: chia R một cho X mũ ba cộng một. Để ý R một bằng X mũ ba nhân hai X trừ ba, cộng hai X trừ ba, tức là hai X trừ ba nhân X mũ ba cộng một. Dư bằng không nên dừng. Phần dư khác không cuối cùng là X mũ ba cộng một, đã đơn hệ. Vậy ước chung lớn nhất là X mũ ba cộng một." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2", title: "Nhóm hạng tử (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Nhóm hạng tử của $Q$, rồi tìm cùng nhân tử đó trong $P$.</div>`,
            say: "Cách hai: nhóm hạng tử. Em hãy dừng video và thử làm theo cách này trước. Nhóm các hạng tử của Q theo cặp để lộ ra một nhân tử chung, sau đó thử tìm đúng nhân tử đó trong P.", wait: 60 },
          { html: R`$$Q=3X^2(X^3+1)-7(X^3+1)$$$$=(X^3+1)(3X^2-7)$$<hr>$$P=X^3(X^3+1)-7X(X^3+1)+7(X^3+1)$$$$=(X^3+1)(X^3-7X+7)$$`,
            say: "Q gồm ba X mũ năm cộng ba X bình, và trừ bảy X mũ ba trừ bảy. Đặt nhân tử được X mũ ba cộng một nhân ba X bình trừ bảy. Với P, tách tám X mũ ba thành X mũ ba cộng bảy X mũ ba, rồi nhóm ba cặp, mỗi cặp đều có nhân tử X mũ ba cộng một. Được P bằng X mũ ba cộng một nhân X mũ ba trừ bảy X cộng bảy." },
          { html: R`<div class="step"><b class="n">1</b><span>Hai thừa số còn lại: tại $x^2=\frac73$</span></div>$$x^3-7x+7=7-\tfrac{14}{3}x\neq0$$<div class="callout">vì $x\neq\frac32$. Vậy $\gcd(P,Q)=X^3+1$.</div>`,
            say: "Kiểm tra hai thừa số còn lại. Nếu x là nghiệm của ba X bình trừ bảy thì x bình bằng bảy phần ba, nên x mũ ba trừ bảy x cộng bảy bằng bảy trừ mười bốn phần ba x. Nó chỉ bằng không khi x bằng ba phần hai, mà ba phần hai bình phương là chín phần tư. Không khớp. Vậy chúng không có nghiệm chung và ước chung lớn nhất đúng là X mũ ba cộng một." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3", title: "Phân tích Q, thử nghiệm vào P (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Dùng $Q=(X^3+1)(3X^2-7)$, thay nghiệm vào $P$.</div>`,
            say: "Cách ba: chỉ phân tích đa thức dễ là Q, rồi thử nghiệm vào P. Em hãy dừng video và thử làm theo cách này trước. Lấy từng thừa số của Q, giả sử x là nghiệm rồi thay vào P.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$x^3=-1$ ⇒ $x^4=-x$, $x^6=1$:</span></div>$$P(x)=1+7x-8-7x+7=0$$<div class="callout">⇒ $(X^3+1)\mid P$.</div>`,
            say: "Với x mũ ba bằng trừ một, ta có x mũ bốn bằng trừ x và x mũ sáu bằng một. Thay vào P được một cộng bảy x trừ tám trừ bảy x cộng bảy, bằng không. Ba nghiệm phức phân biệt của X mũ ba cộng một đều là nghiệm của P, nên X mũ ba cộng một chia hết P, dù ta chưa chia lần nào." },
          { html: R`<div class="step"><b class="n">2</b><span>Nghiệm của $3X^2-7$: $x^2=\frac73$.</span></div>$$x^3=\tfrac73x$$$$x^4=\tfrac{49}{9},\quad x^6=\tfrac{343}{27}$$$$P(x)=\tfrac{35}{3}x-\tfrac{497}{27}$$<div class="callout">Bằng $0$ chỉ khi $x=\frac{71}{45}$, mà $x^2\neq\frac73$ ⇒ $P(x)\neq0$.</div>$$\gcd(P,Q)=X^3+1$$`,
            say: "Bây giờ thử nghiệm của ba X bình trừ bảy. Ta có x bình bằng bảy phần ba, nên x mũ ba bằng bảy phần ba x, x mũ bốn bằng bốn mươi chín phần chín, x mũ sáu bằng ba trăm bốn mươi ba phần hai mươi bảy. Thay vào P và gom lại được ba mươi lăm phần ba x trừ bốn trăm chín mươi bảy phần hai mươi bảy. Muốn bằng không thì x bằng bảy mươi mốt phần bốn mươi lăm, số này bình phương không bằng bảy phần ba. Vậy ước chung lớn nhất là X mũ ba cộng một." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1", title: "Euclid với hệ số nguyên (≈ 7 phút)", scenes: [
        { title: "Hai phép chia đầu", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 1</span>Chia Euclid liên tiếp, mỗi lần nhân lên một hằng số để hệ số vẫn nguyên.</div>`,
            say: "Ý b, cách một: Euclid với hệ số nguyên. Em hãy dừng video và thử làm theo cách này trước. Đừng giữ phân số: mỗi lần chia, hãy nhân đa thức bị chia với một hằng số thích hợp để thương và dư vẫn nguyên.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Chia $P$ cho $Q$, thương $X+3$:</span></div>$$(X+3)Q=X^5+X^4-7X^3-\cdots$$$$P-(X+3)Q=6X^3+2X^2+4X+2$$<div class="callout">$=2R_1$, $R_1=3X^3+X^2+2X+1$.</div>`,
            say: "Bước một: chia P cho Q, thương là X cộng ba. Nhân X cộng ba với Q được X mũ năm cộng X mũ bốn trừ bảy X mũ ba trừ năm X bình trừ bảy X trừ ba. Lấy P trừ đi còn sáu X mũ ba cộng hai X bình cộng bốn X cộng hai. Bỏ hằng số hai, được R một bằng ba X mũ ba cộng X bình cộng hai X cộng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia $9Q$ cho $R_1$, thương $3X-7$:</span></div>$$9Q-(3X-7)R_1=-(8X^2+7X+2)$$<div class="callout">$R_2=8X^2+7X+2$.</div>`,
            say: "Bước hai: chia Q cho R một. Số hạng đầu X mũ bốn chia ba X mũ ba là một phần ba X, nên ta nhân Q với chín cho gọn. Thương là ba X trừ bảy. Trừ đi thì còn trừ tám X bình trừ bảy X trừ hai. Đổi dấu, được R hai bằng tám X bình cộng bảy X cộng hai." }
        ]},
        { title: "Hai phép chia cuối", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">3</b><span>Chia $64R_1$ cho $R_2$, thương $24X-13$:</span></div>$$64R_1-(24X-13)R_2=171X+90$$$$=9(19X+10)$$`,
            say: "Bước ba: chia R một cho R hai. Ta nhân R một với sáu mươi bốn, thương là hai mươi bốn X trừ mười ba. Trừ hai vế thì X mũ ba và X bình triệt tiêu, còn một trăm bảy mươi mốt X cộng chín mươi, bằng chín nhân mười chín X cộng mười. Vậy phần dư thứ ba là mười chín X cộng mười." },
          { html: R`<div class="step"><b class="n">4</b><span>Chỉ cần thử $R_2$ tại nghiệm $x=-\frac{10}{19}$ của $19X+10$:</span></div>$$R_2\Bigl(-\tfrac{10}{19}\Bigr)=\tfrac{800-1330+722}{361}$$$$=\tfrac{192}{361}\neq0$$`,
            say: "Bước bốn: không cần chia nốt. Theo định lý Bézout, dư khi chia R hai cho mười chín X cộng mười chính là giá trị R hai tại trừ mười phần mười chín. Tính: tám trăm trừ một nghìn ba trăm ba mươi cộng bảy trăm hai mươi hai, chia ba trăm sáu mươi mốt, bằng một trăm chín mươi hai phần ba trăm sáu mươi mốt, khác không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Dư khác $0$ cuối là một <b>hằng số khác $0$</b>.</div>$$\gcd(P,Q)=1$$<div class="callout">$P,Q$ nguyên tố cùng nhau.</div>`,
            say: "Phần dư cuối cùng là một hằng số khác không. Phép chia tiếp theo sẽ dư không, nên ước chung lớn nhất đơn hệ bằng một. Hai đa thức nguyên tố cùng nhau. Cách này mất khoảng bảy phút, nhiều chỗ dễ sai dấu, nên em phải kiểm tra lại từng phép trừ." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2", title: "Phân tích P, thử nghiệm vào Q (≈ 4 phút)", scenes: [
        { title: "Phân tích P", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b, Cách 2</span>Thử $P(-1)$, dùng Horner, phân tích thương. Rồi thay từng nghiệm vào $Q$.</div>`,
            say: "Ý b, cách hai: phân tích P trước. Em hãy dừng video và thử làm theo cách này trước. Thử X bằng trừ một vào P, dùng sơ đồ Horner lấy thương, rồi phân tích thương. Cuối cùng thay các nghiệm của P vào Q.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$P(-1)=-1+1+1-3+3-1=0$.</span></div><div class="step"><b class="n">2</b><span>Horner tại $-1$:</span></div>$$1,\ 0,\ -1,\ -2,\ -1\ |\ 0$$`,
            say: "Tính P tại trừ một: trừ một cộng một cộng một trừ ba cộng ba trừ một, bằng không. Vậy X cộng một chia hết P. Dùng Horner tại trừ một với hệ số một, một, trừ một, trừ ba, trừ ba, trừ một, ta được thương có hệ số một, không, trừ một, trừ hai, trừ một, dư bằng không." },
          { html: R`$$\frac{P}{X+1}=X^4-X^2-2X-1$$$$=X^4-(X+1)^2$$$$=(X^2-X-1)(X^2+X+1)$$`,
            say: "Thương là X mũ bốn trừ X bình trừ hai X trừ một. Để ý X bình cộng hai X cộng một chính là X cộng một tất cả bình phương. Vậy thương bằng X mũ bốn trừ bình phương của X cộng một, là hiệu hai bình phương, tách thành X bình trừ X trừ một nhân X bình cộng X cộng một." }
        ]},
        { title: "Thử nghiệm vào Q", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">3</b><span>Nghiệm $-1$:</span></div>$$Q(-1)=1+2-1+2-1=3\neq0$$`,
            say: "Bây giờ thử từng nhóm nghiệm vào Q. Nghiệm trừ một: Q tại trừ một bằng một cộng hai trừ một cộng hai trừ một, bằng ba, khác không. Vậy X cộng một không phải ước của Q. Chú ý: dấu khi thay số âm vào lũy thừa lẻ rất dễ sai." },
          { html: R`<div class="step"><b class="n">4</b><span>$x^2+x+1=0$ ⇒ $x^3=1$, $x^4=x$:</span></div>$$Q(x)=x-2-x^2-2x-1$$$$=-(x^2+x+1)-2=-2\neq0$$`,
            say: "Gọi x là nghiệm của X bình cộng X cộng một. Nhân hai vế với x trừ một ta được x mũ ba bằng một, nên x mũ bốn bằng x. Thay vào Q: x trừ hai trừ x bình trừ hai x trừ một. Gom thành trừ x bình cộng x cộng một, trừ thêm hai. Vì x bình cộng x cộng một bằng không nên Q tại x bằng trừ hai, khác không." },
          { html: R`<div class="step"><b class="n">5</b><span>$x^2=x+1$ ⇒ $x^3=2x+1$, $x^4=3x+2$:</span></div>$$Q(x)=-4x-2$$<div class="callout">Bằng $0$ ⇔ $x=-\frac12$, mà $\frac14+\frac12-1\neq0$. Vậy $Q(x)\neq0$.</div>`,
            say: "Gọi x là nghiệm của X bình trừ X trừ một, tức x bình bằng x cộng một. Khi đó x mũ ba bằng hai x cộng một, x mũ bốn bằng ba x cộng hai. Thay vào Q rồi gom lại được trừ bốn x trừ hai. Nó chỉ bằng không khi x bằng trừ một phần hai, nhưng số này không phải nghiệm của X bình trừ X trừ một. Vậy Q tại x khác không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Không nghiệm nào của $P$ triệt tiêu $Q$ ⇒ không có nghiệm phức chung.</div>$$\gcd(P,Q)=1$$`,
            say: "Cả năm nghiệm của P đều không làm Q bằng không, nên P và Q không có nghiệm phức chung. Vậy ước chung lớn nhất bằng một, đúng kết quả của cách một. Cách này chỉ mất khoảng bốn phút, ít phép tính với số lớn hơn hẳn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>a1. Euclid</td><td>0</td><td>5 phút</td><td>dự phòng</td></tr><tr><td>a2. Nhóm</td><td>0</td><td>2 phút</td><td>nên chọn</td></tr><tr><td>a3. Thử</td><td>0</td><td>2 phút</td><td>1 đa thức dễ</td></tr><tr><td>b1. Euclid</td><td>0</td><td>7 phút</td><td>bí phân tích</td></tr><tr><td>b2. Phân tích</td><td>0</td><td>4 phút</td><td>nên chọn</td></tr></table>`,
            say: "Chọn cách nào? Ý a: Euclid mất năm phút, nhóm hạng tử hai phút, thử nghiệm hai phút. Ý b: Euclid bảy phút, phân tích P rồi thử nghiệm bốn phút. Tổng nếu chọn khéo chỉ khoảng sáu phút, còn làm Euclid cả hai ý thì mất khoảng mười hai phút." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span><b>a)</b> nhóm hạng tử.<br><b>b)</b> Cách 2 nếu thấy nghiệm $-1$ của $P$; không thì Euclid hệ số nguyên, đừng giữ phân số.</div>`,
            say: "Kết luận: ý a chọn nhóm hạng tử. Ý b chọn cách hai nếu em nhìn ra nghiệm trừ một của P; nếu không nhìn ra thì làm Euclid với hệ số nguyên, đừng giữ phân số. Quy tắc chung: chỉ cần phân tích một trong hai đa thức, rồi thử nghiệm vào đa thức kia là đủ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Nhìn nhanh</span>Hệ số lặp $3,-7,3,-7$ ⇒ nhóm $2+2$. Thử $x=\pm1$ trước.</div><div class="box ex"><span class="lbl">Thử lại câu a</span>Thay $X^3=-1$ vào cả $P$ và $Q$ đều ra $0$.</div>`,
            say: "Mẹo nhìn nhanh: hệ số lặp lại như ba, trừ bảy, ba, trừ bảy thì nhóm hai cộng hai. Luôn thử X bằng một và trừ một trước khi làm gì nặng. Thử lại ý a trong hai mươi giây: thay X mũ ba bằng trừ một vào P và Q, cả hai đều ra không thì X mũ ba cộng một đúng là ước chung." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chỉ cần UCLN thì được nhân hằng số; Bài 10 cần $U,V$ thì phải ghi lại.<br>• Dư cuối là hằng số khác $0$ ⇒ $\gcd=1$, không phải “không có” hay “$0$”.<br>• Quên kiểm tra hai thừa số còn lại.</div>`,
            say: "Ba bẫy. Một: ở bài này được nhân hằng số thoải mái, nhưng bài mười hỏi U, V thì phải ghi lại hằng số đã nhân. Hai: dãy Euclid kết thúc bằng hằng số khác không nghĩa là ước chung lớn nhất bằng một, không phải bằng không. Ba: khi phân tích được cả hai, đừng quên kiểm tra phần còn lại không có nghiệm chung." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$\text{a) }\gcd(P,Q)=X^3+1$$$$\text{b) }\gcd(P,Q)=1$$`,
            say: "Đáp số: ý a, ước chung lớn nhất là X mũ ba cộng một; ý b, ước chung lớn nhất là một. Điều cần nhớ: thử phân tích trước, nếu không được thì Euclid, và với hệ số phải nhân hằng số cho đỡ phân số. Bài mười sẽ dùng đúng hai cặp này để tìm U, V, nên hãy giữ nháp các phép chia của em." }
        ]}
      ]}
    ]
  };
})();
