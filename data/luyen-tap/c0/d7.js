/* Video giải bài — Chương 0, d7: Dạng 7 — Chia đa thức, Horner, tìm dư (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d7"] = {
    id: "g-d7", title: "Dạng 7 — Chia đa thức, Horner, tìm dư: chọn đúng công cụ trong 5 giây", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 7 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Chia $X^4-2X^3+4X^2-6X+8$ cho $X-1$.</div>`,
            say: "Chào em. Đây là video về dạng bảy của chương không: chia đa thức, sơ đồ Horner và tìm dư. Ví dụ mẫu yêu cầu chia đa thức X mũ bốn, trừ hai X mũ ba, cộng bốn X bình, trừ sáu X, cộng tám, cho đa thức X trừ một. Chia nghĩa là phải tìm ra thương và phần dư." },
          { html: R`<div class="chips"><span class="chip c1">Số bị chia: bậc 4</span><span class="chip c2">Số chia: $X-1$, bậc 1</span><span class="chip c3">Cần: thương $Q$, dư $R$</span></div><div class="callout">Ví dụ này cũng là ý b của Bài 8. Video này dạy <b>cả dạng</b>: khi nào Horner, khi nào đặt tính, khi nào chỉ tính $P(c)$.</div>`,
            say: "Thầy gạch chân dữ kiện. Số bị chia có bậc bốn. Số chia là X trừ một, bậc một, đây là dấu hiệu rất quan trọng. Cần tìm thương Q và dư R. Ví dụ này cũng là ý b của bài tám, nên video này không chỉ giải một phép chia mà dạy cả dạng: khi nào dùng Horner, khi nào phải đặt tính, khi nào chỉ cần thay số." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu và ba công cụ", kind: "recall", steps: [
          { html: R`<div class="box ex"><span class="lbl">Dấu hiệu của Dạng 7</span>“Tìm thương và dư”<br>“Tính $P(c)$”<br>“Tìm dư khi chia cho …”<br>“Chứng tỏ $P$ chia hết cho …”</div>`,
            say: "Nhận diện. Đề thuộc dạng bảy khi có một trong các câu sau. Tìm thương và dư. Tính giá trị P tại c. Tìm dư khi chia cho một đa thức nào đó. Hoặc chứng tỏ đa thức này chia hết cho đa thức kia, vì chia hết nghĩa là dư bằng không. Thấy các câu đó, em nhìn ngay vào bậc của số chia." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Horner — Ch. 0 §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: đặt tính chia Euclid — §3.3</span></div><div class="chips"><span class="chip c3">Cách 3: tính $P(1)$ (Bézout) — §3.5</span></div>`,
            say: "Ví dụ này có ba cách. Cách một, sơ đồ Horner, ở mục ba chấm năm. Cách hai, đặt tính chia Euclid, ở mục ba chấm ba, dùng được cho mọi số chia. Cách ba, tính giá trị của đa thức tại một, theo định lý Bézout, cách này cho thẳng số dư. Ta sẽ làm cả ba để so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Phép chia Euclid, Horner, định lý Bézout", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.3 — cho Cách 2</span>Với $P_1\neq0$, có <b>duy nhất</b> $Q,R$:</div>$$P_0=QP_1+R$$$$\deg R\lt\deg P_1$$`,
            say: "Lý thuyết thứ nhất, mục ba chấm ba, phép chia Euclid. Cho số bị chia P không và số chia P một khác không, luôn có duy nhất một thương Q và một dư R sao cho P không bằng Q nhân P một cộng R, trong đó bậc của R nhỏ hơn bậc của P một. Chữ duy nhất giúp ta yên tâm: cách nào cũng phải ra cùng một đáp số." },
          { html: R`<div class="callout">Số chia bậc 1 ⇒ dư bậc $\lt1$ ⇒ dư là <b>một số</b>.<br>Số chia bậc 2 ⇒ dư có dạng $aX+b$.</div>`,
            say: "Hệ quả cần nhớ ngay. Nếu số chia có bậc một thì dư có bậc nhỏ hơn một, tức dư chỉ là một hằng số. Nếu số chia có bậc hai thì dư có dạng a X cộng b, trong đó a và b có thể bằng không. Biết trước hình dạng của dư giúp em phát hiện sai rất nhanh." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — Horner, cho Cách 1</span>Chia $P$ cho $X-c$:</div>$$b_{n-1}=a_n$$$$b_{k-1}=a_k+c\,b_k$$$$r=a_0+c\,b_0$$<div class="callout">Lời nhớ: <b>hạ – nhân $c$ – cộng</b>.</div>`,
            say: "Lý thuyết thứ hai, sơ đồ Horner, mục ba chấm năm. Chia cho X trừ c thì hệ số cao nhất của thương bằng đúng hệ số cao nhất của P, ta gọi là hạ xuống. Mỗi hệ số tiếp theo bằng hệ số tương ứng của P cộng với c nhân hệ số vừa tìm. Số cuối cùng là dư. Lời nhớ ba chữ: hạ, nhân c, cộng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — Bézout, cho Cách 3</span>Dư khi chia $P$ cho $X-c$ là $P(c)$.</div>$$P=(X-c)Q+r$$<div class="callout">Thay $X=c$ ⇒ $P(c)=0\cdot Q(c)+r=r$.</div>`,
            say: "Lý thuyết thứ ba, định lý Bézout: dư của phép chia P cho X trừ c chính là P của c. Vì sao? Viết P bằng X trừ c nhân Q cộng r, với r là hằng số. Thay X bằng c thì thừa số X trừ c bằng không, cả cụm đầu biến mất, còn lại P của c bằng r. Chứng minh chỉ một dòng." }
        ]}
      ]},

      /* ================= BẢNG TRA CỦA DẠNG ================= */
      { sec: "Bảng tra của dạng", title: "Số chia nào thì dùng công cụ nào?", scenes: [
        { title: "Khi nào Horner, đặt tính, thay số", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự nghĩ trước</span>Chọn công cụ cho mỗi việc:<br>① chia cho $X+2$<br>② chia cho $X^2+X+1$<br>③ chỉ hỏi dư khi chia cho $X-3$<br>④ chia cho $2X-1$</div>`,
            say: "Trước khi giải, ta học bảng tra của cả dạng. Em hãy dừng video và thử chọn công cụ cho bốn việc sau. Một, chia cho X cộng hai. Hai, chia cho X bình cộng X cộng một. Ba, chỉ hỏi dư khi chia cho X trừ ba. Bốn, chia cho hai X trừ một. Nghĩ xong em bấm tiếp.", wait: 75 },
          { html: R`<table class="mini"><tr><th>Việc cần làm</th><th>Công cụ</th></tr><tr><td>chia cho $X-c$</td><td>Horner</td></tr><tr><td>chia cho bậc $\ge2$</td><td>đặt tính</td></tr><tr><td>chỉ hỏi dư</td><td>thay nghiệm</td></tr></table><div class="callout">Nhìn <b>bậc số chia</b> trước, rồi xem đề hỏi <b>thương</b> hay chỉ hỏi <b>dư</b>.</div>`,
            say: "Bảng tra chỉ có ba dòng. Chia cho X trừ c thì dùng Horner. Chia cho đa thức bậc hai trở lên thì đặt tính. Còn nếu đề chỉ hỏi dư thì thay nghiệm của số chia vào số bị chia. Vì vậy em luôn nhìn bậc số chia trước, rồi xem đề có cần thương hay chỉ cần dư." },
          { html: R`<div class="box ex"><span class="lbl">Minh họa: khuyết bậc, chia cho $X+2$</span>$X^4-5X^2+3X+2$</div><table class="horner"><tr><td></td><td>1</td><td>0</td><td>−5</td><td>3</td><td>2</td></tr><tr><td>−2</td><td>1</td><td>−2</td><td>−1</td><td>5</td><td class="hl">−8</td></tr></table>`,
            say: "Minh họa thứ nhất, rất hay sai. Chia X mũ bốn trừ năm X bình cộng ba X cộng hai cho X cộng hai. Đa thức này khuyết bậc ba, nên trong bảng phải ghi số không: một, không, trừ năm, ba, hai. X cộng hai bằng X trừ trừ hai, nên c bằng trừ hai. Hạ một, rồi được trừ hai, trừ một, năm, và dư trừ tám." },
          { html: R`$$Q=X^3-2X^2-X+5$$$$R=-8$$<div class="box ex"><span class="lbl">Thử</span>$P(-2)=16-20-6+2$<br>$P(-2)=-8$ ✔</div><div class="callout">Quên số $0$: bảng ra dư $-32$, <span class="bad">sai hoàn toàn</span>.</div>`,
            say: "Vậy thương là X mũ ba trừ hai X bình trừ X cộng năm, dư trừ tám. Thử lại: P của trừ hai bằng mười sáu, trừ hai mươi, trừ sáu, cộng hai, đúng bằng trừ tám. Nếu em quên ghi số không, bảng chỉ còn bốn hệ số và ra dư trừ ba mươi hai, sai hoàn toàn, vì đó là phép chia của một đa thức khác." },
          { html: R`<div class="box ex"><span class="lbl">Minh họa: chia cho $2X-1$</span>$2X^3+X^2-X+1$, lấy $c=\tfrac12$</div><table class="horner"><tr><td></td><td>2</td><td>1</td><td>−1</td><td>1</td></tr><tr><td>c=½</td><td>2</td><td>2</td><td>0</td><td class="hl">1</td></tr></table>$$Q=X^2+X,\quad R=1$$<div class="callout">Thương trong bảng <b>chia cho 2</b>, dư giữ nguyên.</div>`,
            say: "Minh họa thứ hai: chia hai X mũ ba cộng X bình trừ X cộng một cho hai X trừ một. Lấy c bằng một phần hai, bảng cho hai, hai, không, dư một. Đó mới là phép chia cho X trừ một phần hai. Vì hai X trừ một bằng hai lần X trừ một phần hai, em chia thương cho hai, được X bình cộng X, còn dư một giữ nguyên." },
          { html: R`<div class="box ex"><span class="lbl">Minh họa: đặt tính, bậc 2</span>$X^3+2X^2-X+3$ cho $X^2+X+1$</div><div class="step"><b class="n">1</b><span>$X^3:X^2=X$; trừ $X^3+X^2+X$<br>còn $X^2-2X+3$</span></div><div class="step"><b class="n">2</b><span>$X^2:X^2=1$; trừ $X^2+X+1$<br>còn $-3X+2$</span></div>`,
            say: "Minh họa thứ ba: số chia bậc hai thì Horner không dùng được, ta đặt tính. Lượt một: X mũ ba chia X bình bằng X; nhân X với số chia rồi trừ, còn X bình trừ hai X cộng ba. Lượt hai: X bình chia X bình bằng một; trừ số chia, còn trừ ba X cộng hai. Bậc một nhỏ hơn hai nên dừng." },
          { html: R`$$Q=X+1$$$$R=-3X+2$$<div class="callout">Dư có dạng $aX+b$, đúng như dự đoán. Bài 8 ý a là phép chia kiểu này, có video riêng.</div>`,
            say: "Vậy thương là X cộng một và dư là trừ ba X cộng hai. Dư có dạng a X cộng b đúng như ta đã dự đoán. Phép chia cho đa thức bậc hai dài hơn thì em xem video bài tám. Bây giờ ta quay lại ví dụ mẫu, số chia là X trừ một, và giải bằng cả ba cách." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Sơ đồ Horner", title: "Hạ, nhân, cộng (≈ 40 giây khi thi)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Lập bảng Horner chia $X^4-2X^3+4X^2-6X+8$ cho $X-1$. Đọc ra $Q$ và $R$.</div>`,
            say: "Cách một: sơ đồ Horner. Em hãy dừng video và thử làm theo cách này trước. Viết hàng hệ số của số bị chia, xác định c, rồi hạ, nhân c, cộng cho đến hết. Cuối cùng đọc ra thương và dư từ hàng dưới.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Số chia $X-c=X-1$ ⇒ $c=1$.<br>Hệ số đủ 5 số: $1,-2,4,-6,8$.</span></div><table class="horner"><tr><td></td><td>1</td><td>−2</td><td>4</td><td>−6</td><td>8</td></tr><tr><td>c=1</td><td></td><td></td><td></td><td></td><td></td></tr></table>`,
            say: "Bước một, chuẩn bị bảng. Số chia là X trừ một, so với X trừ c thì c bằng một. Hàng trên viết đủ năm hệ số, từ bậc bốn xuống bậc không: một, trừ hai, bốn, trừ sáu, tám. Dấu trừ đi liền với hệ số, không được bỏ quên." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Hạ</b> hệ số đầu: $b_3=1$.</span></div><table class="horner"><tr><td></td><td>1</td><td>−2</td><td>4</td><td>−6</td><td>8</td></tr><tr><td>c=1</td><td class="hl">1</td><td></td><td></td><td></td><td></td></tr></table>`,
            say: "Bước hai, hạ. Hệ số đầu tiên của số bị chia là một, ta chép nguyên xuống hàng dưới. Đó là hệ số của X mũ ba trong thương, vì X mũ bốn chia cho X bằng X mũ ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân rồi cộng:<br>$1\cdot1+(-2)=-1$</span></div><table class="horner"><tr><td></td><td>1</td><td>−2</td><td>4</td><td>−6</td><td>8</td></tr><tr><td>c=1</td><td>1</td><td class="hl">−1</td><td></td><td></td><td></td></tr></table>`,
            say: "Bước ba, nhân rồi cộng. Lấy số vừa viết là một nhân với c là một, được một. Cộng với hệ số ở ngay cột tiếp theo phía trên là trừ hai, được trừ một. Viết trừ một xuống cột thứ hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$(-1)\cdot1+4=3$<br>$3\cdot1+(-6)=-3$</span></div><table class="horner"><tr><td></td><td>1</td><td>−2</td><td>4</td><td>−6</td><td>8</td></tr><tr><td>c=1</td><td>1</td><td>−1</td><td class="hl">3</td><td class="hl">−3</td><td></td></tr></table>`,
            say: "Bước bốn, lặp lại hai lần. Trừ một nhân một bằng trừ một, cộng bốn bằng ba. Sau đó ba nhân một bằng ba, cộng trừ sáu bằng trừ ba. Mỗi lần chỉ dùng số vừa viết ở hàng dưới và số ở hàng trên của cột mới." },
          { html: R`<div class="step"><b class="n">5</b><span>$(-3)\cdot1+8=5$</span></div><table class="horner"><tr><td></td><td>1</td><td>−2</td><td>4</td><td>−6</td><td>8</td></tr><tr><td>c=1</td><td>1</td><td>−1</td><td>3</td><td>−3</td><td class="hl">5</td></tr></table>`,
            say: "Bước năm, cột cuối. Trừ ba nhân một bằng trừ ba, cộng tám bằng năm. Số nằm ở cột cuối cùng này không thuộc thương nữa, nó chính là phần dư. Em nên đóng khung nó lại để khỏi nhầm." },
          { html: R`<div class="box sum"><span class="lbl">Đọc kết quả</span>Bốn số đầu: hệ số của thương (bậc 3 đến 0).<br>Số cuối: dư.</div>$$Q=X^3-X^2+3X-3$$$$R=5$$`,
            say: "Đọc kết quả. Bốn số đầu một, trừ một, ba, trừ ba là các hệ số của thương. Thương có bậc ba, nhỏ hơn số bị chia đúng một bậc. Vậy thương là X mũ ba trừ X bình cộng ba X trừ ba, còn dư là năm. Toàn bộ chỉ là bốn lần nhân và bốn lần cộng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đặt tính chia Euclid", title: "Chia, nhân, trừ, hạ (≈ 2 phút)", scenes: [
        { title: "Bốn lượt chia", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Đặt tính chia $X^4-2X^3+4X^2-6X+8$ cho $X-1$. Cẩn thận đổi dấu khi trừ.</div>`,
            say: "Cách hai: đặt tính chia Euclid. Em hãy dừng video và thử làm theo cách này trước. Mỗi lượt có bốn động tác: chia hạng tử cao nhất, nhân ngược lại với số chia, trừ, rồi hạ các hạng tử còn lại. Chú ý khi trừ phải đổi dấu cả hai hạng tử.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Chia:</b> $X^4:X=X^3$.<br><b>Nhân:</b></span></div>$$X^3(X-1)=X^4-X^3$$`,
            say: "Lượt một, chia: hạng tử cao nhất của số bị chia là X mũ bốn, chia cho hạng tử cao nhất của số chia là X, được X mũ ba. Đó là hạng tử đầu của thương. Nhân: X mũ ba nhân X trừ một bằng X mũ bốn trừ X mũ ba." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Trừ</b> (đổi dấu rồi cộng):<br>bậc 4: $1-1=0$<br>bậc 3: $-2+1=-1$</span></div><div class="callout">Còn lại (đã <b>hạ</b>):</div>$$-X^3+4X^2-6X+8$$`,
            say: "Trừ và hạ. Trừ X mũ bốn trừ X mũ ba nghĩa là cộng trừ X mũ bốn cộng X mũ ba. Cột bậc bốn: một trừ một bằng không. Cột bậc ba: trừ hai cộng một bằng trừ một. Hạ các hạng tử còn lại, được trừ X mũ ba cộng bốn X bình trừ sáu X cộng tám." },
          { html: R`<div class="step"><b class="n">3</b><span><b>Chia:</b> $-X^3:X=-X^2$.<br><b>Nhân:</b></span></div>$$-X^2(X-1)=-X^3+X^2$$`,
            say: "Lượt hai, chia: trừ X mũ ba chia X bằng trừ X bình, viết tiếp vào thương. Nhân: trừ X bình nhân X trừ một bằng trừ X mũ ba cộng X bình. Chú ý trừ nhân trừ thành cộng, chỗ này nhiều bạn viết nhầm." },
          { html: R`<div class="step"><b class="n">4</b><span><b>Trừ:</b> bậc 2: $4-1=3$</span></div><div class="callout">Còn lại:</div>$$3X^2-6X+8$$`,
            say: "Trừ: đổi dấu tích thành X mũ ba trừ X bình rồi cộng. Bậc ba triệt tiêu. Bậc hai: bốn trừ một bằng ba. Hạ phần còn lại, được ba X bình trừ sáu X cộng tám." },
          { html: R`<div class="step"><b class="n">5</b><span><b>Chia:</b> $3X^2:X=3X$<br><b>Nhân:</b> $3X(X-1)=3X^2-3X$<br><b>Trừ:</b> $-6+3=-3$</span></div>$$-3X+8$$`,
            say: "Lượt ba. Ba X bình chia X bằng ba X. Nhân ba X với X trừ một được ba X bình trừ ba X. Trừ: đổi dấu thành trừ ba X bình cộng ba X. Bậc hai triệt tiêu, bậc một: trừ sáu cộng ba bằng trừ ba. Còn lại trừ ba X cộng tám." },
          { html: R`<div class="step"><b class="n">6</b><span><b>Chia:</b> $-3X:X=-3$<br><b>Nhân:</b> $-3(X-1)=-3X+3$<br><b>Trừ:</b> $8-3=5$</span></div><div class="callout">$5$ có bậc $0\lt1$ ⇒ <b>dừng</b>.</div>`,
            say: "Lượt bốn. Trừ ba X chia X bằng trừ ba. Nhân trừ ba với X trừ một được trừ ba X cộng ba. Trừ: đổi dấu thành ba X trừ ba rồi cộng. Bậc một triệt tiêu, tám trừ ba bằng năm. Năm có bậc không, nhỏ hơn bậc của số chia, nên dừng." },
          { html: R`$$Q=X^3-X^2+3X-3$$$$R=5$$<div class="box ex"><span class="lbl">So sánh</span>Hệ số $1,-1,3,-3$ và dư $5$ trùng hàng dưới của bảng Horner.</div>`,
            say: "Ghép các hạng tử của thương lại: X mũ ba trừ X bình cộng ba X trừ ba, dư năm, trùng khớp với cách một. Em để ý các hệ số xuất hiện trong lúc đặt tính chính là các số ở hàng dưới của bảng Horner. Horner thật ra là đặt tính được viết gọn lại, bỏ hết chữ X." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tính P(1)", title: "Chỉ cần dư thì thay số (≈ 10 giây)", scenes: [
        { title: "Dùng định lý Bézout", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Không chia, hãy tìm dư. Sau đó thử nghĩ cách lấy lại thương.</div>`,
            say: "Cách ba: tính giá trị tại một. Em hãy dừng video và thử làm theo cách này trước. Không đặt tính, không lập bảng, hãy tìm số dư chỉ bằng một phép thay số. Nếu còn thời gian thì thử nghĩ xem làm sao lấy lại được cả thương.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Định lý Bézout: $R=P(1)$.</span></div>$$P(1)=1-2+4-6+8$$$$P(1)=5$$`,
            say: "Số chia là X trừ một, nên dư bằng P của một. Thay X bằng một, mọi lũy thừa đều bằng một, nên P của một chính là tổng các hệ số: một trừ hai cộng bốn trừ sáu cộng tám. Một trừ hai bằng trừ một, cộng bốn bằng ba, trừ sáu bằng trừ ba, cộng tám bằng năm." },
          { html: R`<div class="step"><b class="n">2</b><span>Muốn có thương: $P-5=(X-1)Q$.</span></div>$$P-5=X^4-2X^3+4X^2-6X+3$$<div class="callout">Thử: $1-2+4-6+3=0$ ✔</div>`,
            say: "Đề chỉ hỏi dư thì dừng ở đây. Còn muốn có thương, ta chú ý rằng P trừ năm phải chia hết cho X trừ một. P trừ năm bằng X mũ bốn trừ hai X mũ ba cộng bốn X bình trừ sáu X cộng ba. Thử thay một vào: được không, đúng là chia hết." },
          { html: R`<div class="step"><b class="n">3</b><span>Tách để ra nhân tử $X-1$:</span></div>$$(X^4-X^3)-(X^3-X^2)$$$$+\,3(X^2-X)-3(X-1)$$$$=(X-1)(X^3-X^2+3X-3)$$`,
            say: "Tách các hạng tử thành từng cặp: X mũ bốn trừ X mũ ba, trừ đi X mũ ba trừ X bình, cộng ba lần X bình trừ X, trừ ba lần X trừ một. Cặp nào cũng chứa X trừ một. Đặt X trừ một ra ngoài, phần còn lại là X mũ ba trừ X bình cộng ba X trừ ba, đúng là thương." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả Cách 3</span></div>$$R=P(1)=5$$<div class="callout">Lấy dư: rất nhanh. Lấy cả thương bằng cách tách: chậm và dễ rối hơn Horner.</div>`,
            say: "Vậy cách ba cho dư bằng năm trong khoảng mười giây, đây là thế mạnh thật sự của nó. Nhưng để lấy thương thì phải tách khéo, chậm và dễ rối hơn Horner. Cho nên cách ba dùng khi đề chỉ hỏi dư, hoặc dùng để kiểm tra lại dư mà Horner đã tính." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Mục</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Horner</td><td>3.5</td><td>40 giây</td><td>chia cho $X-c$</td></tr><tr><td>2. Đặt tính</td><td>3.3</td><td>2 phút</td><td>mọi số chia</td></tr><tr><td>3. $P(1)$</td><td>3.5</td><td>10 giây</td><td>chỉ hỏi dư</td></tr></table>`,
            say: "Chọn cách nào? Horner khoảng bốn mươi giây, cho cả thương và dư, dùng khi chia cho X trừ c. Đặt tính khoảng hai phút, dùng được cho mọi số chia nhưng viết dài. Tính P của một chỉ mười giây nhưng chỉ cho dư. Cả ba đều thuộc mục ba chấm ba và ba chấm năm của chương không." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Chia cho $X-c$ ⇒ <b>Horner</b>.<br>Chia cho bậc $\ge2$ ⇒ <b>đặt tính</b>.<br>Chỉ hỏi dư ⇒ <b>thay nghiệm</b> của số chia.</div>`,
            say: "Kết luận: với ví dụ này chọn cách một, Horner, vì đề cần cả thương. Quy tắc chung cho cả dạng rất gọn. Chia cho X trừ c thì Horner. Chia cho đa thức bậc hai trở lên thì đặt tính. Chỉ hỏi dư thì thay nghiệm của số chia vào. Nhớ ba dòng này là không bao giờ chọn nhầm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo chọn $c$</span>Chia cho $X+c$ ⇒ đặt số $-c$ vào Horner.<br>Chia cho $2X-1$ ⇒ Horner với $\tfrac12$, rồi chia thương cho $2$; dư giữ nguyên.</div>`,
            say: "Mẹo thứ nhất, chọn đúng c: số đặt vào Horner là nghiệm của số chia. Chia cho X cộng hai thì đặt trừ hai. Chia cho hai X trừ một thì đặt một phần hai, sau đó chia thương cho hai, còn dư giữ nguyên, vì dư không bị ảnh hưởng bởi việc đổi số chia sai khác một hằng số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Thiếu bậc nào phải ghi hệ số $0$.<br>• Đặt tính: trừ phải đổi dấu <b>mọi</b> hạng tử.<br>• Số cuối bảng là <b>dư</b>, không phải hệ số của thương.</div>`,
            say: "Ba bẫy. Một: thiếu bậc nào thì phải ghi hệ số không vào bảng, như minh họa chia cho X cộng hai lúc nãy. Hai: khi đặt tính, phép trừ phải đổi dấu mọi hạng tử của tích, không chỉ hạng tử đầu. Ba: số cuối cùng của bảng Horner là dư, đừng viết nó vào thương." },
          { html: R`<div class="box ex"><span class="lbl">Thử 10 giây</span>Số cuối của bảng phải bằng $P(c)$:<br>$P(1)=1-2+4-6+8=5$ ✔</div><div class="callout">Kiểm thương: thay $X=0$:<br>$(-1)\cdot(-3)+5=8=P(0)$ ✔</div>`,
            say: "Cách thử lại. Kiểm tra dư bằng cách ba: tính nhẩm P của một một cách độc lập, phải bằng số cuối của bảng. Kiểm tra thương bằng cách thay X bằng không vào đẳng thức chia: số chia bằng trừ một, thương bằng trừ ba, tích bằng ba, cộng dư năm được tám, đúng bằng hệ số tự do của số bị chia." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $P_0=QP_1+R$, $\deg R\lt\deg P_1$.<br>② Horner: hạ – nhân $c$ – cộng.<br>③ Dư khi chia cho $X-c$ là $P(c)$.<br>④ Khuyết bậc ⇒ ghi $0$.</div>`,
            say: "Tổng kết. Một: phép chia Euclid cho duy nhất một thương và một dư, bậc dư nhỏ hơn bậc số chia. Hai: Horner là hạ, nhân c, cộng. Ba: dư khi chia cho X trừ c bằng P của c. Bốn: đa thức khuyết bậc nào phải ghi hệ số không vào bậc đó." },
          { html: R`<div class="box q"><span class="lbl">Đáp số ví dụ</span></div>$$Q=X^3-X^2+3X-3$$$$R=5=P(1)$$`,
            say: "Đáp số của ví dụ mẫu: thương là X mũ ba trừ X bình cộng ba X trừ ba, dư là năm, đúng bằng P của một. Em muốn luyện thêm thì làm bài tám, bài tập lý thuyết chia cho X trừ c, và bài bổ sung sáu về dư của X mũ một trăm. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
