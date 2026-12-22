/* Video giải bài — Chương 0, d8: Dạng 8 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d8"] = {
    id: "g-d8", title: "Dạng 8 — Tìm UCLN và hệ số Bézout U, V: Euclid, phân tích nhân tử, thay nghiệm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Cả dạng và ví dụ mẫu", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 8 — UCLN và hệ số Bézout</h3><div class="box q"><span class="lbl">Yêu cầu của dạng</span>Cho hai đa thức $P,Q$. Tìm $\gcd(P,Q)$, và nếu đề hỏi thì tìm thêm $U,V$ sao cho</div>$$UP+VQ=\gcd(P,Q)$$`,
            say: "Chào em. Đây là video về dạng tám của chương không: tìm ước chung lớn nhất của hai đa thức, và tìm hai đa thức U, V để U nhân P cộng V nhân Q bằng đúng ước chung lớn nhất đó. Video này dạy cả dạng trước, rồi mới giải ví dụ mẫu. Em cứ đi chậm, chỗ nào chưa rõ thì dừng lại xem lại." },
          { html: R`<div class="box q"><span class="lbl">Ví dụ mẫu</span>Tìm $\gcd(P,Q)$ với</div>$$P=X^6-7X^4+8X^3-7X+7$$$$Q=3X^5-7X^3+3X^2-7$$<div class="callout">Trùng ý a của Bài 9. Ví dụ này chỉ hỏi UCLN.</div>`,
            say: "Ví dụ mẫu cho P bằng X mũ sáu trừ bảy X mũ bốn cộng tám X mũ ba trừ bảy X cộng bảy, và Q bằng ba X mũ năm trừ bảy X mũ ba cộng ba X bình trừ bảy. Ví dụ chỉ hỏi ước chung lớn nhất. Phần tìm U, V thầy sẽ dạy trên một ví dụ nhỏ của giáo trình, số đẹp và dễ theo dõi." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra dạng 8", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Khi nào là dạng 8</span>Đề có chữ: “tìm UCLN”, “ước chung lớn nhất”, “nguyên tố cùng nhau”, hoặc “tìm $U,V$ sao cho $UP+VQ=\ldots$”.</div>`,
            say: "Nhận diện dạng rất dễ. Đề có chữ ước chung lớn nhất, hoặc hỏi hai đa thức có nguyên tố cùng nhau không, hoặc bảo tìm U, V thỏa đẳng thức U P cộng V Q bằng một cái gì đó, thì đó là dạng tám. Câu hỏi nguyên tố cùng nhau thực chất là hỏi ước chung lớn nhất có bằng một hay không." },
          { html: R`<div class="step"><b class="n">1</b><span>Chia Euclid liên tiếp; dư khác $0$ cuối cùng là UCLN.</span></div><div class="step"><b class="n">2</b><span>Lập $U_k,V_k$ song song với phép chia.</span></div><div class="step"><b class="n">3</b><span>Chia cho hệ số cao nhất để UCLN đơn hệ.</span></div><div class="step"><b class="n">4</b><span>Mẹo: thử phân tích nhân tử trước.</span></div>`,
            say: "Cả dạng có bốn bước chung. Một, chia Euclid liên tiếp cho đến khi dư bằng không, phần dư khác không cuối cùng là ước chung lớn nhất. Hai, nếu cần U, V thì lập bảng song song với các phép chia. Ba, chuẩn hóa: chia cho hệ số cao nhất để ước chung lớn nhất có hệ số đầu bằng một. Bốn, mẹo: trước khi chia, thử phân tích nhân tử xem có đoán nhanh được không." },
          { html: R`<div class="chips"><span class="chip c1">Tìm UCLN: Euclid</span><span class="chip c2">Nhóm hạng tử</span><span class="chip c3">Thử nghiệm</span></div><div class="chips"><span class="chip c4">Tìm $U,V$: đi ngược / bảng</span><span class="chip c5">Chia cho gcd rồi thay nghiệm</span></div>`,
            say: "Về cách làm. Để tìm ước chung lớn nhất, ta có thuật toán Euclid, cách nhóm hạng tử để phân tích, và cách phân tích một đa thức rồi thử nghiệm vào đa thức kia. Để tìm U, V, ta đi ngược các phép chia hoặc lập bảng, hoặc chia hai vế cho ước chung lớn nhất rồi thay nghiệm. Lát nữa em sẽ thấy đủ các cách này." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "UCLN, Euclid, Bézout, nghiệm chung", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §3.4 — UCLN</span>$D=\gcd(P,Q)$ nếu $D$ là ước chung, và mọi ước chung $C$ đều chia hết $D$.</div><div class="callout">UCLN xác định <b>sai khác một hằng số khác 0</b>. Ta chọn đa thức <b>đơn hệ</b>.</div>`,
            say: "Lý thuyết đầu tiên, mục ba chấm bốn. Đa thức D là ước chung lớn nhất của P và Q nếu D chia hết cả hai, và mọi ước chung khác đều chia hết D. Vì nhân D với một hằng số khác không thì nó vẫn chia hết, nên ước chung lớn nhất chỉ xác định sai khác một hằng số. Người ta chọn đa thức đơn hệ, nghĩa là hệ số cao nhất bằng một." },
          { html: R`<div class="box thm"><span class="lbl">Nguyên lý Euclid (§3.3, §3.4)</span>Nếu $P=Q_1Q+R$ thì</div>$$\gcd(P,Q)=\gcd(Q,R)$$<div class="callout">Bậc dư giảm dần ⇒ sau hữu hạn bước dư bằng $0$, mà $\gcd(R,0)=R$.</div>`,
            say: "Nguyên lý then chốt của thuật toán Euclid. Nếu P bằng thương nhân Q cộng dư R, thì ước chung lớn nhất của P và Q bằng ước chung lớn nhất của Q và R. Vì một đa thức chia hết Q và R thì chia hết P, và ngược lại. Mỗi lần chia, bậc của dư giảm, nên sau hữu hạn bước dư bằng không. Phần dư khác không cuối cùng là ước chung lớn nhất." },
          { html: R`<div class="box thm"><span class="lbl">Euclid mở rộng</span>Dãy $P_{k-2}=Q_{k-1}P_{k-1}+P_k$</div>$$U_k=U_{k-2}-Q_{k-1}U_{k-1}$$$$V_k=V_{k-2}-Q_{k-1}V_{k-1}$$<div class="callout">Đầu bảng: $U_0=1,V_0=0$ và $U_1=0,V_1=1$.</div>`,
            say: "Muốn có thêm U và V, ta đánh số dãy: P không là P, P một là Q, rồi các phần dư P hai, P ba. Ở mỗi dòng, U k bằng U của hai dòng trước trừ thương nhân U của dòng ngay trước. V k cũng vậy. Hai dòng đầu là một, không và không, một. Cách nhớ: U và V đi theo đúng công thức của phần dư." },
          { html: R`<div class="box thm"><span class="lbl">Đẳng thức Bézout</span>Ở mọi dòng của bảng: $P_k=U_kP+V_kQ$. Dòng cuối cùng cho:</div>$$UP+VQ=\gcd(P,Q)$$`,
            say: "Vì sao bảng đó đúng. Hai dòng đầu hiển nhiên đúng: P bằng một nhân P, Q bằng một nhân Q. Dòng sau là hiệu của dòng trước trước và thương nhân dòng trước, nên tính chất P k bằng U k nhân P cộng V k nhân Q được giữ nguyên. Tới dòng có dư khác không cuối cùng, ta được đẳng thức Bézout." },
          { html: R`<div class="box warn"><span class="lbl">Nhân hằng số khi chia</span>Chỉ cần <b>UCLN</b>: được nhân/chia phần dư với hằng số khác $0$ để khỏi phân số.</div><div class="callout">Cần <b>$U,V$</b>: phải <b>ghi lại</b> đã nhân bao nhiêu.</div>`,
            say: "Một điều rất quan trọng. Nếu chỉ cần ước chung lớn nhất, em được phép nhân hoặc chia phần dư với một hằng số khác không, để tránh phân số, vì ước chung lớn nhất không đổi. Nhưng nếu đề hỏi cả U và V, thì mỗi lần nhân hằng số phải ghi lại, nếu quên thì U, V sẽ sai đúng hằng số đó." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5, §3.6 — nghiệm chung</span>$D$ chia hết $P$ và $Q$ ⇒ mọi nghiệm của $D$ là nghiệm chung.</div><div class="callout">Trên $\mathbb C$: hai đa thức <b>không có nghiệm phức chung</b> ⇔ $\gcd=1$.</div>`,
            say: "Lý thuyết cho hai cách còn lại, mục ba chấm năm và ba chấm sáu. Nghiệm của ước chung lớn nhất chính là nghiệm chung của P và Q. Trên số phức, mọi đa thức bậc dương đều có nghiệm, nên hai đa thức không có nghiệm phức chung nào thì ước chung lớn nhất bằng một. Đó là cơ sở của cách thử nghiệm." }
        ]}
      ]},

      /* ================= LÀM QUEN U, V ================= */
      { sec: "Làm quen — Tìm U, V", title: "Ví dụ giáo trình: đi ngược, bảng và thay nghiệm", scenes: [
        { title: "Chia Euclid để tìm UCLN", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm $\gcd$ và $U,V$ với</div>$$P_0=X^4-2X^3-6X^2+12X+15$$$$P_1=X^3+X^2-4X-4$$`,
            say: "Trước khi vào ví dụ mẫu, ta tập tìm U, V trên ví dụ của giáo trình. P không bằng X mũ bốn trừ hai X mũ ba trừ sáu X bình cộng mười hai X cộng mười lăm. P một bằng X mũ ba cộng X bình trừ bốn X trừ bốn. Em hãy dừng video, chia Euclid liên tiếp, và thử tìm U, V trước khi xem tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Chia $P_0$ cho $P_1$, thương $X-3$:</span></div>$$(X-3)P_1=X^4-2X^3-7X^2+8X+12$$$$P_2=X^2+4X+3$$`,
            say: "Bước một, chia P không cho P một. Thương là X trừ ba. Nhân X trừ ba với P một được X mũ bốn trừ hai X mũ ba trừ bảy X bình cộng tám X cộng mười hai. Lấy P không trừ đi, còn X bình cộng bốn X cộng ba. Đó là phần dư thứ nhất, gọi là P hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Chia $P_1$ cho $P_2$, thương $X-3$:</span></div>$$(X-3)P_2=X^3+X^2-9X-9$$$$P_3=5X+5$$`,
            say: "Bước hai, chia P một cho P hai. Thương lại là X trừ ba. Nhân X trừ ba với X bình cộng bốn X cộng ba được X mũ ba cộng X bình trừ chín X trừ chín. Lấy P một trừ đi: trừ bốn X cộng chín X bằng năm X, trừ bốn cộng chín bằng năm. Vậy phần dư thứ hai là năm X cộng năm." },
          { html: R`<div class="step"><b class="n">3</b><span>$P_2=(X+1)(X+3)$ chia hết cho $5X+5$, dư $0$.</span></div>$$\gcd(P_0,P_1)=X+1$$<div class="callout">Chia $5X+5$ cho $5$ để được đơn hệ.</div>`,
            say: "Bước ba, chia P hai cho năm X cộng năm. P hai là X cộng một nhân X cộng ba, nên chia hết, dư bằng không. Vậy phần dư khác không cuối cùng là năm X cộng năm. Đổi sang đơn hệ, chia cho năm, ta được ước chung lớn nhất là X cộng một." }
        ]},
        { title: "Tìm U, V bằng cách đi ngược", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">4</b><span>Viết lại phép chia thứ hai:</span></div>$$5X+5=P_1-(X-3)P_2$$<div class="step"><b class="n">5</b><span>Thế $P_2=P_0-(X-3)P_1$:</span></div>$$5X+5=P_1-(X-3)\bigl[P_0-(X-3)P_1\bigr]$$`,
            say: "Bây giờ đi ngược. Từ phép chia thứ hai, phần dư năm X cộng năm bằng P một trừ X trừ ba nhân P hai. Mà từ phép chia thứ nhất, P hai bằng P không trừ X trừ ba nhân P một. Ta thế biểu thức này vào chỗ P hai. Lúc này vế phải chỉ còn P không và P một." },
          { html: R`<div class="step"><b class="n">6</b><span>Gom theo $P_0$ và $P_1$ (không khai triển $P_0,P_1$):</span></div>$$5X+5=(3-X)P_0+\bigl[1+(X-3)^2\bigr]P_1$$$$=(3-X)P_0+(X^2-6X+10)P_1$$`,
            say: "Gom lại theo P không và P một. Hệ số của P không là trừ X trừ ba, tức ba trừ X. Hệ số của P một là một cộng X trừ ba tất cả bình phương, bằng X bình trừ sáu X cộng mười. Chú ý: đừng bao giờ thay biểu thức cụ thể của P không và P một vào, cứ để nguyên kí hiệu thì mới gom được." },
          { html: R`<div class="step"><b class="n">7</b><span>Chia cả hai vế cho $5$:</span></div>$$U=\frac{3-X}{5}$$$$V=\frac{X^2-6X+10}{5}$$<div class="callout">$UP_0+VP_1=X+1$.</div>`,
            say: "Đề muốn vế phải là ước chung lớn nhất đơn hệ X cộng một, mà ta đang có năm X cộng năm, nên chia cả hai vế cho năm. Vậy U bằng ba trừ X, tất cả chia năm, và V bằng X bình trừ sáu X cộng mười, tất cả chia năm. Đây là chỗ hằng số phải được ghi lại cẩn thận." }
        ]},
        { title: "Cùng kết quả bằng bảng và bằng thay nghiệm", kind: "practice", steps: [
          { html: R`<table class="mini"><tr><th>$k$</th><th>$U_k$</th><th>$V_k$</th></tr><tr><td>0</td><td>$1$</td><td>$0$</td></tr><tr><td>1</td><td>$0$</td><td>$1$</td></tr><tr><td>2</td><td>$1$</td><td>$3-X$</td></tr><tr><td>3</td><td>$3-X$</td><td>$X^2-6X+10$</td></tr></table><div class="callout">Dòng 2, 3 đều dùng thương $X-3$.</div>`,
            say: "Cách trình bày thứ hai là bảng. Dòng không: một và không. Dòng một: không và một. Dòng hai: lấy dòng không trừ thương X trừ ba nhân dòng một, được một và ba trừ X. Dòng ba: lấy dòng một trừ X trừ ba nhân dòng hai, được ba trừ X và X bình trừ sáu X cộng mười. Dòng cuối trùng với cách đi ngược." },
          { html: R`<div class="box ex"><span class="lbl">Thử tại $X=0$</span>$P_0(0)=15$, $P_1(0)=-4$</div>$$3\cdot15+10\cdot(-4)=5$$<div class="callout">Khớp $5\cdot0+5=5$ ✔</div>`,
            say: "Thử lại trong mười giây bằng cách thay X bằng không. P không tại không bằng mười lăm, P một tại không bằng trừ bốn. Ba trừ X tại không bằng ba, X bình trừ sáu X cộng mười bằng mười. Ba nhân mười lăm cộng mười nhân trừ bốn bằng bốn mươi lăm trừ bốn mươi, bằng năm. Khớp với năm X cộng năm tại không." },
          { html: R`<div class="box thm"><span class="lbl">Cách khác: chia cho gcd</span></div>$$\frac{P_0}{X+1}=X^3-3X^2-3X+15$$$$\frac{P_1}{X+1}=X^2-4$$$$U\cdot(X^3-3X^2-3X+15)+V(X^2-4)=1$$`,
            say: "Cách tìm U, V thứ hai rất nhanh khi đa thức sau đẹp. Chia cả hai vế cho ước chung lớn nhất X cộng một. P không chia X cộng một được X mũ ba trừ ba X bình trừ ba X cộng mười lăm. P một chia X cộng một được X bình trừ bốn. Bây giờ cần U nhân đa thức thứ nhất cộng V nhân X bình trừ bốn bằng một." },
          { html: R`<div class="step"><b class="n">1</b><span>Tại $X=\pm2$ thì $X^2-4=0$, $V$ biến mất:</span></div>$$U(2)\cdot5=1$$$$U(-2)\cdot1=1$$<div class="step"><b class="n">2</b><span>$U$ bậc $1$ qua hai giá trị:</span></div>$$U=\frac{3-X}{5}\ \checkmark$$`,
            say: "Thay X bằng hai và bằng trừ hai, khi đó X bình trừ bốn bằng không nên số hạng chứa V biến mất. Đa thức thứ nhất tại hai bằng năm, tại trừ hai bằng một. Vậy U tại hai bằng một phần năm, U tại trừ hai bằng một. Đa thức bậc nhất đi qua hai giá trị đó chính là ba trừ X chia năm. Đúng kết quả lúc nãy." },
          { html: R`<div class="box sum"><span class="lbl">$U,V$ không duy nhất</span>Với mọi đa thức $T$:</div>$$\Bigl(U+T\tfrac{P_1}{D}\Bigr)P_0+\Bigl(V-T\tfrac{P_0}{D}\Bigr)P_1=D$$<div class="callout">$D=\gcd$. Đáp số khác bạn bè chưa chắc sai.</div>`,
            say: "Lưu ý U, V không duy nhất. Gọi D là ước chung lớn nhất. Nếu cộng thêm vào U một bội T nhân P một chia D, và bớt ở V một bội T nhân P không chia D, thì hai phần thêm bớt triệt tiêu nhau. Cho nên đáp số của em có thể khác bạn mà vẫn đúng. Muốn biết đúng sai thì khai triển thử lại." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Thuật toán Euclid", title: "Ví dụ mẫu: khử mẫu bằng cách nhân hằng số (≈ 5 phút)", scenes: [
        { title: "Phép chia thứ nhất", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Chia $P$ cho $Q$, rồi chia tiếp. Được nhân dư với hằng số vì chỉ cần UCLN.</div>$$P=X^6-7X^4+8X^3-7X+7$$$$Q=3X^5-7X^3+3X^2-7$$`,
            say: "Bây giờ tới ví dụ mẫu. Cách một: thuật toán Euclid. Em hãy dừng video và thử làm theo cách này trước. Bậc của P là sáu, bậc của Q là năm, nên chia P cho Q. Vì đề chỉ hỏi ước chung lớn nhất, em được nhân phần dư với hằng số tùy ý để tránh phân số.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>Thương đầu là $\frac X3$ ⇒ nhân $P$ với $3$:</span></div>$$3P=3X^6-21X^4+24X^3-21X+21$$$$XQ=3X^6-7X^4+3X^3-7X$$`,
            say: "Số hạng đầu của thương là X mũ sáu chia ba X mũ năm, tức X chia ba. Để khỏi phân số, ta nhân P với ba trước. Ba P bằng ba X mũ sáu trừ hai mươi mốt X mũ bốn cộng hai mươi bốn X mũ ba trừ hai mươi mốt X cộng hai mươi mốt. Còn X nhân Q bằng ba X mũ sáu trừ bảy X mũ bốn cộng ba X mũ ba trừ bảy X." },
          { html: R`<div class="step"><b class="n">2</b><span>Trừ từng hạng tử:</span></div>$$3P-XQ=-14X^4+21X^3-14X+21$$$$=-7\,(2X^4-3X^3+2X-3)$$<div class="callout">Đặt $R_1=2X^4-3X^3+2X-3$.</div>`,
            say: "Trừ hai đa thức. X mũ sáu triệt tiêu. X mũ bốn: trừ hai mươi mốt cộng bảy bằng trừ mười bốn. X mũ ba: hai mươi bốn trừ ba bằng hai mươi mốt. X: trừ hai mươi mốt cộng bảy bằng trừ mười bốn. Hằng số hai mươi mốt. Đặt trừ bảy ra ngoài, còn hai X mũ bốn trừ ba X mũ ba cộng hai X trừ ba. Gọi đó là R một." }
        ]},
        { title: "Phép chia thứ hai và thứ ba", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">3</b><span>Chia $Q$ cho $R_1$: nhân $Q$ với $4$.</span></div>$$4Q=12X^5-28X^3+12X^2-28$$$$6XR_1=12X^5-18X^4+12X^2-18X$$$$4Q-6XR_1=18X^4-28X^3+18X-28$$`,
            say: "Bước ba, chia Q cho R một. Số hạng đầu của Q là ba X mũ năm, của R một là hai X mũ bốn. Ta nhân Q với bốn để thương đẹp. Bốn Q trừ sáu X nhân R một: X mũ năm triệt tiêu, còn mười tám X mũ bốn trừ hai mươi tám X mũ ba cộng mười tám X trừ hai mươi tám." },
          { html: R`<div class="step"><b class="n">4</b><span>Trừ tiếp $9R_1$:</span></div>$$9R_1=18X^4-27X^3+18X-27$$$$4Q-(6X+9)R_1=-X^3-1$$<div class="callout">Đặt $R_2=X^3+1$.</div>`,
            say: "Bậc của hiệu vẫn là bốn, bằng bậc của R một, nên còn phải chia tiếp. Trừ đi chín lần R một, tức mười tám X mũ bốn trừ hai mươi bảy X mũ ba cộng mười tám X trừ hai mươi bảy. Kết quả còn trừ X mũ ba trừ một. Vậy phần dư, sau khi đổi dấu, là X mũ ba cộng một. Bậc ba nhỏ hơn bậc bốn nên dừng phép chia này." },
          { html: R`<div class="step"><b class="n">5</b><span>Chia $R_1$ cho $X^3+1$:</span></div>$$R_1-2X(X^3+1)=-3X^3-3$$$$-3X^3-3=-3(X^3+1)$$$$R_1=(2X-3)(X^3+1)$$`,
            say: "Bước năm, chia R một cho X mũ ba cộng một. Lần đầu lấy hai X: R một trừ hai X nhân X mũ ba cộng một, còn trừ ba X mũ ba trừ ba. Lần sau lấy trừ ba: phần còn lại đúng bằng trừ ba nhân X mũ ba cộng một. Vậy dư bằng không, và R một bằng hai X trừ ba nhân X mũ ba cộng một." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Dư khác $0$ cuối cùng: $X^3+1$ (đã đơn hệ).</div>$$\gcd(P,Q)=X^3+1$$`,
            say: "Dư bằng không, vậy phần dư khác không cuối cùng là X mũ ba cộng một. Hệ số cao nhất đã bằng một, không cần chia thêm. Kết luận: ước chung lớn nhất của P và Q là X mũ ba cộng một. Đúng đáp số của giáo trình. Cách này chắc chắn ra đáp số nhưng mất khoảng năm phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhóm hạng tử", title: "Phân tích trước (≈ 2 phút)", scenes: [
        { title: "Nhóm Q rồi nhóm P", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Nhóm hạng tử của $Q$ theo cặp. Nhìn hệ số $3,-7,3,-7$.</div>`,
            say: "Cách hai: phân tích nhân tử trước. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: nhìn các hệ số của Q là ba, trừ bảy, ba, trừ bảy. Hệ số lặp lại theo cặp là dấu hiệu rõ ràng để nhóm hạng tử.", wait: 75 },
          { html: R`$$Q=(3X^5+3X^2)-(7X^3+7)$$$$=3X^2(X^3+1)-7(X^3+1)$$$$=(X^3+1)(3X^2-7)$$`,
            say: "Nhóm số hạng bậc năm với bậc hai, và bậc ba với hằng số. Nhóm đầu đặt ba X bình ra ngoài, còn X mũ ba cộng một. Nhóm sau đặt trừ bảy ra ngoài, cũng còn X mũ ba cộng một. Vậy Q bằng X mũ ba cộng một nhân ba X bình trừ bảy." },
          { html: R`<div class="callout">Thử xem $P$ có chứa $X^3+1$ không: tách $8X^3=X^3+7X^3$.</div>$$P=X^3(X^3+1)-7X(X^3+1)+7(X^3+1)$$$$P=(X^3+1)(X^3-7X+7)$$`,
            say: "Bây giờ thử xem P có chứa X mũ ba cộng một không. Tách tám X mũ ba thành X mũ ba cộng bảy X mũ ba. Khi đó X mũ sáu cộng X mũ ba bằng X mũ ba nhân X mũ ba cộng một; trừ bảy X mũ bốn trừ bảy X bằng trừ bảy X nhân X mũ ba cộng một; bảy X mũ ba cộng bảy bằng bảy lần. Vậy P cũng chứa X mũ ba cộng một." },
          { html: R`<div class="step"><b class="n">1</b><span>Kiểm tra $3X^2-7$ và $X^3-7X+7$ không có nghiệm chung.</span></div>$$x^2=\tfrac73 \Rightarrow x^3-7x+7=7-\tfrac{14}{3}x$$<div class="callout">Bằng $0$ khi $x=\frac32$, nhưng $x^2=\frac94\neq\frac73$.</div>`,
            say: "Chưa được kết luận vội: còn phải kiểm tra hai thừa số còn lại có nghiệm chung không. Giả sử x là nghiệm của ba X bình trừ bảy, thì x bình bằng bảy phần ba, và x mũ ba bằng bảy phần ba x. Khi đó X mũ ba trừ bảy X cộng bảy bằng bảy trừ mười bốn phần ba x. Muốn bằng không thì x bằng ba phần hai, nhưng bình phương của nó là chín phần tư, khác bảy phần ba. Vậy không có nghiệm chung." },
          { html: R`$$\gcd(P,Q)=X^3+1$$<div class="callout">Hai thừa số còn lại nguyên tố cùng nhau ⇒ UCLN đúng là phần chung.</div>`,
            say: "Hai thừa số còn lại nguyên tố cùng nhau, cho nên phần chung lớn nhất đúng là X mũ ba cộng một. Cách này chỉ khoảng hai phút, chủ yếu là nhận ra được cách nhóm. Đừng quên bước kiểm tra hai thừa số còn lại, đây là chỗ thầy cô hay trừ điểm." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Thử nghiệm", title: "Phân tích đa thức dễ, thử vào đa thức khó (≈ 2 phút)", scenes: [
        { title: "Thử nghiệm của Q vào P", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đã có $Q=(X^3+1)(3X^2-7)$. Thay nghiệm của từng thừa số vào $P$.</div>`,
            say: "Cách ba: chỉ phân tích đa thức dễ, rồi thử nghiệm vào đa thức kia. Em hãy dừng video và thử làm theo cách này trước. Q phân tích dễ, còn P khó hơn, nên ta không cần phân tích P. Chỉ việc thay các nghiệm của Q vào P xem có triệt tiêu không.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Nghiệm $x$ của $X^3+1$: $x^3=-1$.</span></div>$$x^6=1,\quad x^4=-x$$$$P(x)=1+7x-8-7x+7=0$$<div class="callout">Ba nghiệm phức phân biệt đều triệt tiêu $P$ ⇒ $(X^3+1)\mid P$.</div>`,
            say: "Gọi x là nghiệm của X mũ ba cộng một, tức x mũ ba bằng trừ một. Khi đó x mũ sáu bằng một, x mũ bốn bằng x mũ ba nhân x bằng trừ x. Thay vào P: một, cộng bảy x, trừ tám, trừ bảy x, cộng bảy, bằng không. Cả ba nghiệm phức phân biệt đều là nghiệm của P, nên X mũ ba cộng một chia hết P." },
          { html: R`<div class="step"><b class="n">2</b><span>Nghiệm của $3X^2-7$: $x^2=\frac73$.</span></div>$$x^3=\tfrac73x$$$$x^4=\tfrac{49}{9},\quad x^6=\tfrac{343}{27}$$$$P(x)=\tfrac{35}{3}x-\tfrac{497}{27}$$<div class="callout">Bằng $0$ chỉ khi $x=\frac{71}{45}$, mà $x^2\neq\frac73$ ⇒ $P(x)\neq0$.</div>`,
            say: "Bây giờ thử nghiệm của ba X bình trừ bảy. Ta có x bình bằng bảy phần ba, nên x mũ ba bằng bảy phần ba x, x mũ bốn bằng bốn mươi chín phần chín, x mũ sáu bằng ba trăm bốn mươi ba phần hai mươi bảy. Thay vào P và gom lại được ba mươi lăm phần ba x trừ bốn trăm chín mươi bảy phần hai mươi bảy. Muốn bằng không thì x bằng bảy mươi mốt phần bốn mươi lăm, số này bình phương không bằng bảy phần ba." },
          { html: R`$$\gcd(P,Q)=X^3+1$$<div class="callout">Không phải chia đa thức nào. Nghiệm chung của $P,Q$ đúng là 3 nghiệm của $X^3+1$.</div>`,
            say: "Kết luận: nghiệm chung của P và Q đúng là ba nghiệm của X mũ ba cộng một, mỗi nghiệm đơn, nên ước chung lớn nhất là X mũ ba cộng một. Cách này không phải chia đa thức nào. Nó mạnh nhất khi một trong hai đa thức phân tích được ngay." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Euclid</td><td>0</td><td>5 phút</td><td>luôn được</td></tr><tr><td>2. Nhóm hạng tử</td><td>0</td><td>2 phút</td><td>hệ số lặp</td></tr><tr><td>3. Thử nghiệm</td><td>0</td><td>2 phút</td><td>1 đa thức dễ</td></tr></table>`,
            say: "Chọn cách nào? Euclid khoảng năm phút, luôn dùng được, nhưng dễ sai khi trừ. Nhóm hạng tử khoảng hai phút, hợp khi hệ số lặp lại. Thử nghiệm khoảng hai phút, hợp khi một đa thức phân tích được ngay. Cả ba đều thuộc kiến thức chương không." },
          { html: R`<div class="box sum"><span class="lbl">Ví dụ này: Cách 2</span>Quy tắc: dành <b>30 giây</b> thử nhóm hạng tử hoặc thử $\pm1$. Được thì phân tích, không được thì Euclid ngay.</div><div class="callout">Đề hỏi cả $U,V$: Euclid mở rộng, hoặc chia cho $\gcd$ rồi thay nghiệm (Bài 10).</div>`,
            say: "Với ví dụ này, chọn cách hai. Quy tắc chung cho cả dạng: dành ba mươi giây thử nhóm hạng tử hoặc thử nghiệm cộng trừ một. Được thì phân tích, không được thì chạy Euclid ngay, đừng loay hoay lâu. Nếu đề hỏi cả U và V thì dùng Euclid mở rộng, hoặc chia cho ước chung lớn nhất rồi thay nghiệm, như em sẽ gặp ở bài mười." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy của dạng", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Nhìn nhanh</span>Hệ số lặp $3,-7,3,-7$ ⇒ nhóm $2+2$.</div><div class="box ex"><span class="lbl">Thử lại</span>UCLN phải chia hết <b>cả hai</b> đa thức: thay $X^3=-1$ vào $P$ và $Q$ đều ra $0$.</div>`,
            say: "Mẹo nhìn nhanh: đa thức bốn hạng tử có hệ số lặp như ba, trừ bảy, ba, trừ bảy thì nhóm hai cộng hai ngay. Mẹo thử lại: ước chung lớn nhất phải chia hết cả hai đa thức. Với đáp số X mũ ba cộng một, em chỉ cần thay X mũ ba bằng trừ một vào P và vào Q, cả hai phải ra không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Nhân hằng số khi cần $U,V$ mà không ghi lại.<br>• Quên đổi sang <b>đơn hệ</b>.<br>• Dư cuối là hằng số khác $0$ ⇒ $\gcd=1$, không phải $0$.</div>`,
            say: "Ba bẫy hay gặp. Một: đã nhân hằng số lúc chia mà khi lập U, V lại quên, khiến đáp số lệch. Hai: quên đổi ước chung lớn nhất và cả U, V sang đơn hệ. Ba: nếu dãy Euclid kết thúc bằng một hằng số khác không, thì ước chung lớn nhất bằng một, chứ không phải không có, và cũng không phải bằng không." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $\gcd$ = dư khác $0$ cuối, đơn hệ.<br>② $U_k=U_{k-2}-Q_{k-1}U_{k-1}$, $V_k$ tương tự.<br>③ Cần $U,V$: ghi mọi hằng số.<br>④ Thử phân tích trước khi chia.</div>`,
            say: "Tổng kết dạng tám. Một: ước chung lớn nhất là phần dư khác không cuối cùng, viết ở dạng đơn hệ. Hai: U k và V k tính theo đúng công thức của phần dư. Ba: nếu cần U, V thì phải ghi lại mọi hằng số đã nhân. Bốn: thử phân tích nhân tử trước khi lao vào chia." },
          { html: R`<div class="box q"><span class="lbl">Đáp số ví dụ mẫu</span></div>$$\gcd(P,Q)=X^3+1$$<div class="callout">Luyện tiếp: Bài 9 và Bài 10.</div>`,
            say: "Đáp số của ví dụ mẫu là ước chung lớn nhất bằng X mũ ba cộng một. Em muốn luyện tiếp thì làm bài chín để tìm ước chung lớn nhất, và bài mười để tìm U, V cho đúng hai cặp đa thức đó. Chúc em làm tốt, cảm ơn em đã theo dõi." }
        ]}
      ]}
    ]
  };
})();
