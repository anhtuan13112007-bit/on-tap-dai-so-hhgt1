/* Video giải bài — Chương 0, x5: Bổ sung */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/x5"] = {
    id: "g-x5", title: "Bài bổ sung 5 — Tìm đa thức thực bậc ba khi biết một nghiệm phức: ba cách giải", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 5</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm đa thức $P\in\mathbb R[X]$ bậc 3 nhận $1+i$ và $2$ làm nghiệm, và $P(0)=4$.</div>`,
            say: "Chào em. Đây là video bài bổ sung năm của chương không. Đề yêu cầu tìm đa thức P hệ số thực, bậc ba, nhận một cộng i và hai làm nghiệm, đồng thời giá trị của P tại không bằng bốn. Ta sẽ giải bằng ba cách rồi chọn cách nhanh nhất." },
          { html: R`<div class="chips"><span class="chip c1">$P\in\mathbb R[X]$: hệ số <b>thực</b></span><span class="chip c2">$\deg P=3$</span><span class="chip c3">$P(1+i)=0$, $P(2)=0$</span><span class="chip c4">$P(0)=4$</span></div><div class="callout">Chữ $\mathbb R$ là dữ kiện quan trọng nhất, rất dễ đọc lướt qua.</div>`,
            say: "Gạch chân bốn dữ kiện. Một: P thuộc R ngoặc vuông X, tức mọi hệ số là số thực. Hai: bậc đúng bằng ba. Ba: hai nghiệm cho sẵn là một cộng i và hai. Bốn: P tại không bằng bốn. Dữ kiện hệ số thực rất dễ bị đọc lướt, nhưng thiếu nó thì bài không giải được." },
          { html: R`<div class="box q"><span class="lbl">Đếm ẩn</span>Đa thức bậc 3 có $4$ hệ số. Ta cần $4$ điều kiện. Đề cho mấy điều kiện?</div>`,
            say: "Thử đếm. Đa thức bậc ba có bốn hệ số, nên cần bốn điều kiện. Nhìn qua thì đề chỉ cho ba: hai nghiệm và một giá trị. Điều kiện thứ tư ẩn ở đâu đó. Nó nằm trong chữ hệ số thực: một nghiệm phức kéo theo một nghiệm nữa." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dựng đa thức từ nghiệm", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu</span>“Đa thức <b>thực</b>” + cho một nghiệm <b>phức</b> ⇒ nghĩ ngay tới nghiệm <b>liên hợp</b> (§3.7).</div>`,
            say: "Dấu hiệu nhận dạng: đề nói đa thức thực và cho một nghiệm phức. Gặp hai điều đó cùng lúc, em phải bật ngay ý nghiệm liên hợp ở mục ba chấm bảy. Đây là dạng dựng đa thức khi biết nghiệm, thuộc nhóm đa thức trên trường thực." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: dạng nhân tử — Ch. 0 §3.7, §3.6</span></div><div class="chips"><span class="chip c2">Cách 2: Viète — Ch. 0 §3.6</span></div><div class="chips"><span class="chip c3">Cách 3: hệ tuyến tính — Ch. II §3.5</span></div>`,
            say: "Ba cách. Cách một: viết đa thức dưới dạng tích các nhân tử ứng với nghiệm. Cách hai: dùng định lý Viète để ra các hệ số. Cách ba: coi các hệ số là ẩn, lập hệ phương trình tuyến tính rồi giải bằng khử Gauss của chương hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Liên hợp, phân tích, Viète, khử Gauss", scenes: [
        { title: "Nghiệm liên hợp và lý do", kind: "proof", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.7</span>$P\in\mathbb R[X]$, $P(c)=0$ ⇒ $P(\bar c)=0$.<br>Với $c=1+i$: $\bar c=1-i$ cũng là nghiệm.</div>`,
            say: "Định lý ở mục ba chấm bảy: đa thức hệ số thực mà nhận số phức c làm nghiệm thì cũng nhận liên hợp của c làm nghiệm. Ở đây c bằng một cộng i, liên hợp của nó là một trừ i. Vậy một trừ i cũng là nghiệm, đó chính là điều kiện thứ tư bị giấu." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao? (§2.2)</span>$\overline{z+w}=\bar z+\bar w$, $\overline{zw}=\bar z\,\bar w$, và $\bar a_k=a_k$ khi $a_k$ thực. Lấy liên hợp $P(c)=0$:</div>$$\sum a_k\,\bar c^{\,k}=0$$`,
            say: "Vì sao đúng? Liên hợp đi qua được phép cộng và phép nhân, theo mục hai chấm hai. Lấy liên hợp cả hai vế của đẳng thức P của c bằng không. Các hệ số là số thực nên liên hợp của chúng là chính chúng, chỉ c bị đổi thành c liên hợp. Kết quả là P của c liên hợp bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Điều kiện bắt buộc</span>Chỗ $\bar a_k=a_k$ cần hệ số <b>thực</b>. Hệ số phức thì định lý <b>sai</b>.</div><div class="box ex"><span class="lbl">Phản ví dụ</span>$X-i$ có nghiệm $i$ nhưng không có nghiệm $-i$.</div>`,
            say: "Chứng minh trên chỉ chạy được khi các hệ số thực. Nếu hệ số là số phức thì định lý sai. Phản ví dụ đơn giản nhất: đa thức x trừ i nhận i làm nghiệm, nhưng thay trừ i vào được trừ hai i, khác không. Cho nên trong bài làm phải nói rõ: vì P hệ số thực." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6</span>Đa thức bậc $3$ có nghiệm $c_1,c_2,c_3$:</div>$$P=a(X-c_1)(X-c_2)(X-c_3)$$<div class="callout">$a\ne0$ là hệ số cao nhất, chưa biết.</div>`,
            say: "Công cụ thứ hai, mục ba chấm sáu: trên trường số phức, đa thức bậc n phân tích được thành hệ số cao nhất nhân n nhân tử bậc một ứng với các nghiệm. Bậc ba mà đã biết ba nghiệm thì chỉ còn đúng một số chưa biết là hệ số a. Đừng bao giờ quên chữ a này." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6 — Viète bậc 3</span>$P=aX^3+bX^2+cX+d$:<br>$\sum c_i=-\dfrac ba$<br>$\sum_{i\lt j}c_ic_j=\dfrac ca$<br>$c_1c_2c_3=-\dfrac da$</div>`,
            say: "Công cụ cho cách hai là định lý Viète bậc ba. Tổng ba nghiệm bằng trừ b chia a. Tổng các tích đôi một bằng c chia a. Tích ba nghiệm bằng trừ d chia a. Dấu đan xen trừ, cộng, trừ. Công cụ cho cách ba là phương pháp khử Gauss, mục ba chấm năm của chương hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Dạng nhân tử", title: "Lời giải chính (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết đủ ba nghiệm, lập $P=a(\ldots)$, ghép cặp liên hợp, rồi tìm $a$ từ $P(0)=4$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Viết ra đủ ba nghiệm, lập dạng tích có hệ số a, nhân hai nhân tử liên hợp lại với nhau, rồi dùng điều kiện P tại không để tìm a.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$P\in\mathbb R[X]$, $P(1+i)=0$ ⇒ $P(1-i)=0$.</span></div><div class="step"><b class="n">2</b><span>Ba nghiệm khác nhau: $2$, $1+i$, $1-i$.</span></div>`,
            say: "Bước một: vì P hệ số thực và nhận một cộng i nên P cũng nhận một trừ i. Bước hai: ta có ba nghiệm khác nhau là hai, một cộng i và một trừ i. Đa thức bậc ba có nhiều nhất ba nghiệm, nên đây là toàn bộ, không còn nghiệm nào khác." },
          { html: R`$$P=a(X-2)(X-1-i)(X-1+i)$$<div class="callout">$a\ne0$ vì $\deg P=3$.</div>`,
            say: "Bước ba: viết dạng phân tích. P bằng a nhân x trừ hai, nhân x trừ một trừ i, nhân x trừ một cộng i. Số a khác không để bậc đúng bằng ba. Chú ý dấu: nghiệm là một cộng i thì nhân tử là x trừ cả cụm một cộng i." },
          { html: R`<div class="step"><b class="n">4</b><span>Ghép cặp liên hợp:</span></div>$$\big((X-1)-i\big)\big((X-1)+i\big)$$$$=(X-1)^2+1$$$$=X^2-2X+2$$`,
            say: "Bước bốn: nhân hai nhân tử liên hợp. Coi x trừ một là một khối, ta có khối trừ i nhân khối cộng i, bằng khối bình trừ i bình, mà i bình bằng trừ một nên được khối bình cộng một. Khai triển được x bình trừ hai x cộng hai, hệ số thực hoàn toàn." },
          { html: R`<div class="step"><b class="n">5</b><span>Thay $X=0$:</span></div>$$P(0)=a\cdot(-2)\cdot2=-4a$$$$-4a=4\Rightarrow a=-1$$`,
            say: "Bước năm: dùng điều kiện còn lại. Thay x bằng không: a nhân trừ hai, nhân hai, bằng trừ bốn a. Cho bằng bốn thì a bằng trừ một. Hệ số cao nhất là số âm, hoàn toàn hợp lệ, đề không hề bắt đa thức phải có hệ số đầu bằng một." },
          { html: R`$$P=-(X-2)(X^2-2X+2)$$$$P=-X^3+4X^2-6X+4$$`,
            say: "Bước sáu: khai triển. X trừ hai nhân x bình trừ hai x cộng hai bằng x mũ ba, trừ hai x bình, cộng hai x, trừ hai x bình, cộng bốn x, trừ bốn. Gộp lại được x mũ ba trừ bốn x bình cộng sáu x trừ bốn. Đổi dấu: P bằng trừ x mũ ba cộng bốn x bình trừ sáu x cộng bốn." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại</span>$P(2)=-8+16-12+4=0$ ✔<br>$P(0)=4$ ✔</div>`,
            say: "Thử lại. Tại hai: trừ tám cộng mười sáu trừ mười hai cộng bốn bằng không, đúng. Tại không được bốn, đúng. Còn nghiệm một cộng i thì nằm sẵn trong nhân tử x bình trừ hai x cộng hai. Cách một mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Viète", title: "Ra thẳng các hệ số (≈ 1,5 phút)", scenes: [
        { title: "Tổng, tổng tích, tích", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính tổng, tổng tích đôi một, tích của $2$, $1+i$, $1-i$.</div>`,
            say: "Cách hai, dùng Viète. Em hãy dừng video và thử làm theo cách này trước. Vẫn cần đủ ba nghiệm. Tính tổng, tổng các tích đôi một, và tích, rồi ghép vào khung đa thức bậc ba.", wait: 90 },
          { html: R`$$S_1=2+(1+i)+(1-i)=4$$$$S_3=2(1+i)(1-i)=4$$`,
            say: "Tổng ba nghiệm: hai cộng một cộng i cộng một trừ i, phần ảo triệt tiêu, được bốn. Tích ba nghiệm: một cộng i nhân một trừ i bằng hai, nhân thêm hai được bốn." },
          { html: R`$$S_2=2(1+i)+2(1-i)+(1+i)(1-i)$$$$S_2=4+2=6$$`,
            say: "Tổng các tích đôi một gồm ba tích. Hai nhân một cộng i, cộng hai nhân một trừ i, hai số này liên hợp nên tổng là bốn. Thêm tích của cặp liên hợp là hai. Tất cả bằng sáu. Ba con số đều thực, đúng như mong đợi với đa thức thực." },
          { html: R`$$P=a\,(X^3-4X^2+6X-4)$$$$P(0)=-4a=4\Rightarrow a=-1$$$$P=-X^3+4X^2-6X+4$$`,
            say: "Ghép vào khung: a nhân x mũ ba, trừ tổng nhân x bình, cộng tổng tích nhân x, trừ tích. Được a nhân x mũ ba trừ bốn x bình cộng sáu x trừ bốn. Thay x bằng không: trừ bốn a bằng bốn, a bằng trừ một. Cùng đáp số, khoảng một phút rưỡi." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hệ phương trình tuyến tính", title: "Liên chương: dùng khử Gauss (≈ 3 phút)", scenes: [
        { title: "Hệ số là ẩn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>$P=aX^3+bX^2+cX+4$. Viết $P(2)=0$ và $P(1+i)=0$ (tách phần thực, phần ảo).</div>`,
            say: "Cách ba, không cần nhớ tính chất nghiệm liên hợp. Em hãy dừng video và thử làm theo cách này trước. P tại không bằng bốn cho ngay hệ số tự do là bốn. Còn ba ẩn a, b, c. Dùng hai nghiệm đã cho, nhớ tách phần thực và phần ảo.", wait: 120 },
          { html: R`$$(1+i)^2=2i$$$$(1+i)^3=2i(1+i)=-2+2i$$`,
            say: "Chuẩn bị hai lũy thừa. Một cộng i bình bằng một cộng hai i trừ một, bằng hai i. Một cộng i mũ ba bằng hai i nhân một cộng i, bằng hai i cộng hai i bình, tức trừ hai cộng hai i." },
          { html: R`$$a(-2+2i)+b(2i)+c(1+i)+4=0$$$$(-2a+c+4)+(2a+2b+c)\,i=0$$`,
            say: "Thay vào P tại một cộng i. Gom phần thực: trừ hai a cộng c cộng bốn. Gom phần ảo: hai a cộng hai b cộng c. Một số phức bằng không khi cả phần thực lẫn phần ảo bằng không. Để tách được như vậy, ta đã dùng việc a, b, c là số thực." },
          { html: R`$$\begin{cases}8a+4b+2c=-4\\-2a+c=-4\\2a+2b+c=0\end{cases}$$<div class="callout">Phương trình đầu từ $P(2)=0$.</div>`,
            say: "Cùng với P tại hai bằng không, tức tám a cộng bốn b cộng hai c bằng trừ bốn, ta có ba phương trình ba ẩn. Một điều kiện phức đã tự tách thành hai điều kiện thực, đủ số phương trình mà không cần gọi tên nghiệm liên hợp." },
          { html: R`$$\left(\begin{array}{rrr|r}2&2&1&0\\-2&0&1&-4\\8&4&2&-4\end{array}\right)$$<div class="callout">Đưa phương trình phần ảo lên đầu cho dễ khử.</div>`,
            say: "Viết ma trận mở rộng theo chương hai. Thầy đưa phương trình phần ảo lên dòng một vì hệ số đầu của nó là hai, còn hệ số đầu của hai dòng kia đều chia hết cho hai. Dòng hai là phương trình phần thực, dòng ba là phương trình từ nghiệm hai." },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2+D_1$, $D_3-4D_1$:</span></div>$$\left(\begin{array}{rrr|r}2&2&1&0\\0&2&2&-4\\0&-4&-2&-4\end{array}\right)$$<div class="step"><b class="n">2</b><span>$D_3+2D_2$: $\ (0\ \ 0\ \ 2\mid-12)$</span></div>`,
            say: "Khử cột một: dòng hai cộng dòng một được không, hai, hai, trừ bốn. Dòng ba trừ bốn lần dòng một được không, trừ bốn, trừ hai, trừ bốn. Khử cột hai: dòng ba cộng hai lần dòng hai được không, không, hai, trừ mười hai." },
          { html: R`$$c=-6$$$$2b+2c=-4\Rightarrow b=4$$$$2a+2b+c=0\Rightarrow a=-1$$$$P=-X^3+4X^2-6X+4$$`,
            say: "Thế ngược. Hai c bằng trừ mười hai nên c bằng trừ sáu. Hai b trừ mười hai bằng trừ bốn nên b bằng bốn. Hai a cộng tám trừ sáu bằng không nên a bằng trừ một. Kết quả trùng hai cách trước, nhưng tốn khoảng ba phút." }
        ]}
      ]},

      /* ================= HỆ SỐ THỰC ================= */
      { sec: "Nếu bỏ chữ “thực”", title: "Vì sao đề phải ghi hệ số thực", scenes: [
        { title: "Vô số đa thức hệ số phức", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Em nghĩ thử</span>Nếu chỉ cho $P\in\mathbb C[X]$, ba điều kiện kia có xác định được $P$ không?</div>`,
            say: "Một câu hỏi để hiểu sâu. Giả sử đề chỉ nói P hệ số phức, còn ba điều kiện giữ nguyên, thì có tìm được đúng một đa thức không? Em hãy dừng video suy nghĩ, gợi ý: nghiệm thứ ba bây giờ được phép là số gì?", wait: 60 },
          { html: R`$$P=a(X-2)(X-1-i)(X-r)$$<div class="box ex"><span class="lbl">Chọn $r=2$</span>$a=-\dfrac{1-i}{2}$, vẫn có $P(0)=4$.</div>`,
            say: "Khi đó nghiệm thứ ba r không bị ép là một trừ i nữa. Chọn r tùy ý khác không, rồi tính a theo điều kiện P tại không bằng bốn là xong. Ví dụ r bằng hai thì a bằng trừ, một trừ i, chia hai. Mỗi giá trị của r cho một đa thức khác nhau." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Hệ số phức: <b>vô số</b> đáp án. Hệ số thực: buộc $r=1-i$, đáp án <b>duy nhất</b>.</div>`,
            say: "Vậy với hệ số phức, bài có vô số đáp án, còn hệ số thực buộc r bằng một trừ i và đáp án là duy nhất. Với r bằng một trừ i thì công thức cho đúng a bằng trừ một như đã tìm. Đó là lý do chữ R trong đề không phải để trang trí." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Nhân tử</td><td>Ch. 0</td><td>≈ 2 phút</td><td>mặc định</td></tr><tr><td>2. Viète</td><td>Ch. 0</td><td>≈ 1,5 phút</td><td>cần hệ số ngay</td></tr><tr><td>3. Hệ Gauss</td><td>Ch. II</td><td>≈ 3 phút</td><td>điều kiện không phải nghiệm</td></tr></table>`,
            say: "So sánh ba cách. Dạng nhân tử khoảng hai phút, là lựa chọn mặc định. Viète khoảng một phút rưỡi, ra thẳng hệ số nhưng dễ nhầm dấu. Hệ phương trình khoảng ba phút, chậm nhất, nhưng dùng được cả khi điều kiện không phải là nghiệm, ví dụ cho giá trị của đa thức tại vài điểm." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 1</b>: dạng nhân tử làm bài toán còn đúng một ẩn $a$.</div><div class="box def"><span class="lbl">Quy tắc chung</span>Biết đủ nghiệm ⇒ dạng nhân tử. Chỉ biết giá trị ⇒ hệ tuyến tính.</div>`,
            say: "Chọn cách một, vì dạng nhân tử đưa bài toán về đúng một ẩn a, rất khó sai. Quy tắc chung: khi biết đủ các nghiệm thì dùng dạng nhân tử. Khi đề chỉ cho giá trị tại các điểm, không cho nghiệm, thì đặt hệ số làm ẩn và giải hệ tuyến tính." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Viết nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Viết thẳng</span></div>$$(X-c)(X-\bar c)=X^2-2\,\mathrm{Re}(c)\,X+|c|^2$$<div class="callout">$c=1+i$: $\mathrm{Re}(c)=1$, $|c|^2=2$ ⇒ $X^2-2X+2$.</div>`,
            say: "Mẹo quan trọng nhất: tích hai nhân tử liên hợp bằng x bình, trừ hai lần phần thực của c nhân x, cộng bình phương modul của c. Với c bằng một cộng i, phần thực là một, bình phương modul là hai, viết thẳng x bình trừ hai x cộng hai, không cần nhân phân phối." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên hệ số $a$: được $P(0)=-4\ne4$.<br>• Viết $X^2+2X+2$ (sai dấu).<br>• Dùng liên hợp khi hệ số không thực.</div>`,
            say: "Ba bẫy. Một: quên hệ số a, mặc định a bằng một, khi đó P tại không bằng trừ bốn, không đúng bốn. Hai: viết sai dấu số hạng giữa thành cộng hai x, khi đó nghiệm lại là trừ một cộng trừ i. Ba: dùng nghiệm liên hợp mà không kiểm tra hệ số có thực không." },
          { html: R`<div class="box ex"><span class="lbl">Thử 20 giây</span>$P(1+i)$ $=-(-2+2i)+4(2i)-6(1+i)+4$ $=0$ ✔</div><div class="callout">Phần thực $2-6+4=0$; phần ảo $-2+8-6=0$.</div>`,
            say: "Thử lại nghiệm phức trong hai mươi giây, dùng hai lũy thừa đã tính. Phần thực: hai trừ sáu cộng bốn bằng không. Phần ảo: trừ hai cộng tám trừ sáu bằng không. Vậy P tại một cộng i đúng bằng không, đáp số chắc chắn đúng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và ghi nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span></div>$$P=-X^3+4X^2-6X+4$$$$P=-(X-2)(X^2-2X+2)$$`,
            say: "Đáp số: P bằng trừ x mũ ba cộng bốn x bình trừ sáu x cộng bốn, cũng viết được là trừ, x trừ hai, nhân x bình trừ hai x cộng hai. Ba cách đều cho cùng một kết quả." },
          { html: R`<div class="callout">🎯 Hệ số thực + nghiệm phức ⇒ thêm liên hợp → $P=a\cdot(\ldots)$ → tìm $a$ → thử lại.</div>`,
            say: "Ghi nhớ chuỗi bốn bước: hệ số thực và một nghiệm phức thì thêm ngay nghiệm liên hợp, viết dạng tích có hệ số a, tìm a từ điều kiện còn lại, rồi thử lại. Em hãy tự làm lại bài này mà không nhìn video. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
