/* Video giải bài — Chương 0, lt4: Bài tập trong lý thuyết (tr. 7) — chia P cho X − c */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/lt4"] = {
    id: "g-lt4", title: "Bài tập lý thuyết trang 7 — Chia đa thức tổng quát cho X − c: từ đâu ra sơ đồ Horner", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập trong lý thuyết — tr. 7</h3><div class="box q"><span class="lbl">Đề bài</span>Thực hiện phép chia<br>$P(X)=a_0+a_1X+\cdots+a_nX^n$<br>cho $X-c$.</div>`,
            say: "Chào em. Đây là video bài tập trong phần lý thuyết, trang bảy, chương không. Đề yêu cầu thực hiện phép chia đa thức P bằng a không cộng a một X, cộng dần đến a n X mũ n, cho đa thức X trừ c. Đề không cho con số nào, tất cả đều là chữ." },
          { html: R`<div class="chips"><span class="chip c1">$a_k$: hệ số của $X^k$</span><span class="chip c2">số chia bậc 1</span><span class="chip c3">cần: $Q$ và dư $r$</span></div><div class="callout">“Thực hiện phép chia” = tìm <b>công thức</b> các hệ số của thương và dư.</div>`,
            say: "Thầy gạch chân dữ kiện. A k là hệ số của X mũ k, chỉ số trùng với số mũ. Số chia X trừ c có bậc một. Cần tìm thương Q và dư r. Với bài toàn chữ, thực hiện phép chia nghĩa là tìm công thức tính từng hệ số của thương, và công thức của dư." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Bài tổng quát của Dạng 7", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — bản tổng quát</span>Kết quả chính là <b>sơ đồ Horner</b>.</div><div class="callout">Chiến thuật: làm thử $n=2$, $n=3$ rồi mới viết cho $n$ bất kỳ.</div>`,
            say: "Nhận diện. Đây là dạng bảy, chia đa thức, nhưng ở dạng tổng quát, và đáp số của nó chính là sơ đồ Horner mà em vẫn dùng. Gặp bài toàn chữ, đừng viết dấu ba chấm ngay. Hãy làm thử với n bằng hai, n bằng ba để thấy quy luật, sau đó mới viết cho n bất kỳ." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hệ số bất định</span></div><div class="chips"><span class="chip c2">Cách 2: phân tích $X^k-c^k$</span></div><div class="chips"><span class="chip c3">Cách 3: đặt tính, nhìn quy luật</span></div>`,
            say: "Có ba cách. Cách một, hệ số bất định: đặt thương với hệ số chưa biết rồi so hệ số hai vế. Cách hai, phân tích hiệu X mũ k trừ c mũ k thành nhân tử. Cách ba, đặt tính chia như với số, rồi nhìn ra quy luật của các hệ số." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Euclid, đồng nhất hệ số, hằng đẳng thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.3 — Phép chia Euclid</span></div>$$P=(X-c)Q+r$$<div class="callout">$\deg r\lt1$ ⇒ $r$ là <b>hằng số</b>.<br>$\deg Q=n-1$.<br>$Q,r$ tồn tại và <b>duy nhất</b>.</div>`,
            say: "Lý thuyết thứ nhất, mục ba chấm ba. Chia P cho X trừ c ta có P bằng X trừ c nhân Q cộng r. Dư có bậc nhỏ hơn một nên là hằng số. Thương có bậc n trừ một. Và cặp Q, r là duy nhất, nên hễ tìm được một cặp thỏa đẳng thức thì đó chính là đáp số." },
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §3.2 — cho Cách 1</span>Hai đa thức bằng nhau $\iff$ hệ số cùng bậc bằng nhau.</div><div class="box def"><span class="lbl">Ch. II §3.5</span>Hệ dạng tam giác: giải lần lượt, mỗi lần một ẩn.</div>`,
            say: "Lý thuyết thứ hai, cho cách một. Hai đa thức bằng nhau khi hệ số của từng bậc bằng nhau. Hệ phương trình thu được có dạng tam giác, như sau khi khử Gauss ở chương hai, nên ta giải lần lượt từ trên xuống, mỗi phương trình cho đúng một ẩn." },
          { html: R`<div class="box thm"><span class="lbl">Hằng đẳng thức — cho Cách 2</span></div>$$X^2-c^2=(X-c)(X+c)$$$$X^3-c^3=(X-c)(X^2+cX+c^2)$$<div class="callout">Mọi $k\ge1$: $X^k-c^k$ chia hết cho $X-c$.</div>`,
            say: "Lý thuyết thứ ba, cho cách hai. X bình trừ c bình bằng X trừ c nhân X cộng c. X mũ ba trừ c mũ ba bằng X trừ c nhân X bình cộng c X cộng c bình. Tổng quát, X mũ k trừ c mũ k luôn chia hết cho X trừ c, và thừa số còn lại gồm k hạng tử." }
        ]}
      ]},

      /* ================= THỬ VỚI n = 2 ================= */
      { sec: "Làm thử n = 2", title: "Nhìn quy luật bằng trường hợp nhỏ", scenes: [
        { title: "Chia tam thức bậc hai", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chia $a_2X^2+a_1X+a_0$ cho $X-c$. Đặt $Q=b_1X+b_0$.</div>`,
            say: "Khởi động với n bằng hai. Em hãy dừng video và thử làm trước. Chia a hai X bình cộng a một X cộng a không cho X trừ c. Đặt thương là b một X cộng b không, dư là r, rồi so hệ số hai vế.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển $(X-c)(b_1X+b_0)+r$:</span></div>$$b_1X^2+(b_0-cb_1)X$$$$+\,(r-cb_0)$$`,
            say: "Khai triển. X trừ c nhân b một X cộng b không, rồi cộng r. Bậc hai có b một. Bậc một có b không trừ c b một, vì X nhân b không và trừ c nhân b một X. Bậc không có r trừ c b không. Đó là toàn bộ vế phải." },
          { html: R`<div class="step"><b class="n">2</b><span>So hệ số, giải từ trên xuống:</span></div>$$b_1=a_2$$$$b_0=a_1+cb_1$$$$r=a_0+cb_0$$`,
            say: "So hệ số. Bậc hai cho b một bằng a hai. Bậc một: a một bằng b không trừ c b một, chuyển vế được b không bằng a một cộng c b một. Bậc không: a không bằng r trừ c b không, chuyển vế được r bằng a không cộng c b không." },
          { html: R`<div class="box ex"><span class="lbl">Quy luật</span><b>Hạ</b> $a_2$; rồi mỗi số mới = hệ số của $P$ + $c\times$ số vừa tìm.</div>$$r=a_0+ca_1+c^2a_2=P(c)$$`,
            say: "Em thấy quy luật chưa. Đầu tiên hạ a hai xuống. Sau đó mỗi số mới bằng hệ số tương ứng của P cộng c nhân số vừa tìm. Và nếu thay dần vào, r bằng a không cộng c a một cộng c bình a hai, chính là P của c. Đúng như định lý Bézout." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Hệ số bất định", title: "Từ n = 3 đến n bất kỳ (≈ 3 phút)", scenes: [
        { title: "Trường hợp n = 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Với $n=3$ rồi với $n$ tổng quát: đặt $Q=b_{n-1}X^{n-1}+\cdots+b_0$, so hệ số.</div>`,
            say: "Cách một: hệ số bất định. Em hãy dừng video và thử làm theo cách này trước. Làm với n bằng ba cho quen, rồi viết cho n bất kỳ. Để ý kỹ chỉ số: hệ số của thương lệch một bậc so với hệ số của P.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>$n=3$: $Q=b_2X^2+b_1X+b_0$.</span></div><table class="mini"><tr><th>Bậc</th><th>$(X-c)Q+r$</th><th>$P$</th></tr><tr><td>3</td><td>$b_2$</td><td>$a_3$</td></tr><tr><td>2</td><td>$b_1-cb_2$</td><td>$a_2$</td></tr><tr><td>1</td><td>$b_0-cb_1$</td><td>$a_1$</td></tr><tr><td>0</td><td>$r-cb_0$</td><td>$a_0$</td></tr></table>`,
            say: "N bằng ba, thương là b hai X bình cộng b một X cộng b không. Khai triển rồi gom: bậc ba có b hai. Bậc hai có b một trừ c b hai. Bậc một có b không trừ c b một. Bậc không có r trừ c b không. Cột cuối là hệ số của P cùng bậc." },
          { html: R`<div class="step"><b class="n">2</b><span>Giải từ bậc cao:</span></div>$$b_2=a_3$$$$b_1=a_2+cb_2$$$$b_0=a_1+cb_1$$$$r=a_0+cb_0$$`,
            say: "Giải từ bậc cao xuống. B hai bằng a ba. B một bằng a hai cộng c b hai. B không bằng a một cộng c b một. R bằng a không cộng c b không. Mỗi dòng chỉ dùng số ở dòng ngay trên nó, nên không bao giờ bị tắc." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay ngược để có dạng tường minh:</span></div>$$b_1=a_2+ca_3$$$$b_0=a_1+ca_2+c^2a_3$$<div class="callout">$r=a_0+ca_1+c^2a_2+c^3a_3$<br>$r=P(c)$</div>`,
            say: "Thay ngược lên. B một bằng a hai cộng c a ba. B không bằng a một cộng c a hai cộng c bình a ba. Còn r bằng a không cộng c a một cộng c bình a hai cộng c mũ ba a ba, đúng bằng giá trị P tại c. Mỗi lần xuống một bậc, lũy thừa của c tăng thêm một." }
        ]},
        { title: "Trường hợp n bất kỳ", kind: "proof", steps: [
          { html: R`<div class="step"><b class="n">4</b><span>Tổng quát:</span></div>$$Q=b_{n-1}X^{n-1}+\cdots+b_0$$$$P=(X-c)Q+r$$`,
            say: "Bây giờ viết cho n bất kỳ. Vì P có bậc n và số chia bậc một, thương có dạng b n trừ một X mũ n trừ một, cộng dần đến b không. Ta cần P bằng X trừ c nhân Q cộng r. Việc còn lại là tính hệ số của vế phải ở một bậc k bất kỳ." },
          { html: R`<div class="step"><b class="n">5</b><span>Hệ số của $X^k$ trong $(X-c)Q$ gồm <b>hai nguồn</b>:</span></div>$$X\cdot b_{k-1}X^{k-1}$$$$-c\cdot b_kX^k$$<div class="callout">⇒ hệ số là $b_{k-1}-cb_k$.</div>`,
            say: "Hệ số của X mũ k trong tích đến từ hai nguồn. Nguồn thứ nhất: X nhân với hạng tử b k trừ một X mũ k trừ một. Nguồn thứ hai: trừ c nhân với hạng tử b k X mũ k. Cộng lại, hệ số là b k trừ một, trừ c b k. Đây là chỗ chỉ số lệch một bậc." },
          { html: R`<div class="step"><b class="n">6</b><span>Đồng nhất:</span></div>$$a_n=b_{n-1}$$$$a_k=b_{k-1}-cb_k$$$$a_0=r-cb_0$$<div class="callout">Dòng giữa: $1\le k\le n-1$.</div>`,
            say: "Đồng nhất hệ số. Bậc n chỉ có một nguồn, nên a n bằng b n trừ một. Các bậc ở giữa, k từ một đến n trừ một: a k bằng b k trừ một trừ c b k. Bậc không cũng chỉ có một nguồn từ tích, cộng thêm dư: a không bằng r trừ c b không. Ba dòng này phải viết riêng." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span></div>$$b_{n-1}=a_n$$$$b_{k-1}=a_k+cb_k$$$$r=a_0+cb_0$$<div class="callout">Tính lần lượt $b_{n-1},b_{n-2},\dots,b_0$, rồi $r$.</div>`,
            say: "Chuyển vế ta được kết quả. B n trừ một bằng a n. B k trừ một bằng a k cộng c b k, áp dụng cho k chạy từ n trừ một xuống một. Cuối cùng r bằng a không cộng c b không. Đây chính là ba động tác hạ, nhân c, cộng của sơ đồ Horner." },
          { html: R`<div class="box pf"><span class="lbl">Thêm một dòng: $r=P(c)$</span>Thay $X=c$ vào $P=(X-c)Q+r$:</div>$$P(c)=0\cdot Q(c)+r=r\qquad\square$$`,
            say: "Nên kết thúc bằng nhận xét: thay X bằng c vào đẳng thức chia, thừa số X trừ c bằng không, nên P của c bằng r. Vậy dư chính là giá trị của đa thức tại c, đây là định lý Bézout. Trình bày đến đây là trọn điểm." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Phân tích Xᵏ − cᵏ", title: "Công thức tường minh cho từng hệ số (≈ 3 phút)", scenes: [
        { title: "Dùng hằng đẳng thức", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Xét $P(X)-P(c)$, tách thành từng $a_k(X^k-c^k)$.</div>`,
            say: "Cách hai: phân tích nhân tử. Em hãy dừng video và thử làm theo cách này trước. Xét hiệu P của X trừ P của c, viết thành tổng các hạng tử a k nhân X mũ k trừ c mũ k, rồi rút thừa số X trừ c ra ngoài.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Số hạng $a_0$ triệt tiêu:</span></div>$$P(X)-P(c)=\sum_{k=1}^na_k(X^k-c^k)$$`,
            say: "Bước một, trừ hai biểu thức theo từng hạng tử. Số hạng a không có ở cả hai nên triệt tiêu. Còn lại tổng theo k từ một đến n của a k nhân hiệu X mũ k trừ c mũ k. Chỗ nào cũng có hiệu hai lũy thừa cùng số mũ." },
          { html: R`<div class="step"><b class="n">2</b><span>Mỗi hiệu có nhân tử $X-c$:</span></div>$$X^k-c^k=(X-c)\,S_k$$$$S_k=X^{k-1}+cX^{k-2}+\cdots+c^{k-1}$$`,
            say: "Bước hai, dùng hằng đẳng thức: X mũ k trừ c mũ k bằng X trừ c nhân S k, trong đó S k bằng X mũ k trừ một, cộng c X mũ k trừ hai, cộng dần đến c mũ k trừ một. Em kiểm bằng cách nhân ra: các hạng tử giữa triệt tiêu từng đôi." },
          { html: R`<div class="step"><b class="n">3</b><span>Đặt $X-c$ ra ngoài:</span></div>$$P(X)=(X-c)\sum_{k=1}^na_kS_k+P(c)$$<div class="callout">Vậy $Q=\sum a_kS_k$, $r=P(c)$.</div>`,
            say: "Bước ba, đặt X trừ c làm thừa số chung và chuyển P của c sang. P bằng X trừ c nhân tổng các a k S k, cộng P của c. Đẳng thức này đúng dạng chia Euclid, dư là hằng số. Vì thương và dư là duy nhất, thương chính là tổng đó, còn dư bằng P của c." },
          { html: R`<div class="step"><b class="n">4</b><span>Gom hệ số của $X^j$: trong $S_k$ nó là $c^{k-1-j}$, với mọi $k\gt j$.</span></div>$$b_j=\sum_{k=j+1}^na_kc^{\,k-1-j}$$`,
            say: "Bước bốn, gom theo bậc. Hạng tử X mũ j xuất hiện trong S k khi k lớn hơn j, với hệ số c mũ k trừ một trừ j. Vậy b j bằng tổng theo k từ j cộng một đến n của a k nhân c mũ k trừ một trừ j. Đây là công thức tường minh, không cần tính lần lượt." },
          { html: R`<div class="box ex"><span class="lbl">Đối chiếu $n=3$</span>$b_2=a_3$<br>$b_1=a_2+ca_3$<br>$b_0=a_1+ca_2+c^2a_3$</div><div class="callout">Trùng với Cách 1 ✔</div>`,
            say: "Đối chiếu với n bằng ba. J bằng hai chỉ có a ba. J bằng một có a hai cộng c a ba. J bằng không có a một cộng c a hai cộng c bình a ba. Trùng hoàn toàn với cách một. Cách hai cho công thức đẹp, còn cách một cho quy trình tính nhanh." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đặt tính, nhìn quy luật", title: "Chia như với số (≈ 3 phút)", scenes: [
        { title: "Đặt tính với n = 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đặt tính chia $a_3X^3+a_2X^2+a_1X+a_0$ cho $X-c$.</div>`,
            say: "Cách ba: đặt tính. Em hãy dừng video và thử làm theo cách này trước. Chia như phép chia đa thức bình thường với n bằng ba, giữ nguyên các chữ a, rồi quan sát hạng tử cao nhất còn lại sau mỗi lượt.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Chia:</b> $a_3X^3:X=a_3X^2$<br><b>Nhân:</b> $a_3X^3-ca_3X^2$<br><b>Trừ, hạ:</b></span></div>$$(a_2+ca_3)X^2+a_1X+a_0$$`,
            say: "Lượt một. Chia: a ba X mũ ba chia X bằng a ba X bình. Nhân với X trừ c được a ba X mũ ba trừ c a ba X bình. Trừ: đổi dấu thì trừ c a ba X bình thành cộng. Hạ phần còn lại, hạng tử đầu có hệ số a hai cộng c a ba." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Chia:</b> được $b_1X$ với<br>$b_1=a_2+ca_3$<br><b>Trừ</b> $b_1X^2-cb_1X$:</span></div>$$(a_1+cb_1)X+a_0$$`,
            say: "Lượt hai. Đặt b một bằng a hai cộng c a ba cho gọn. Chia được b một X. Nhân với X trừ c được b một X bình trừ c b một X. Trừ đi, bậc hai triệt tiêu, hạng tử bậc một có hệ số a một cộng c b một, còn lại a không." },
          { html: R`<div class="step"><b class="n">3</b><span><b>Chia:</b> được $b_0=a_1+cb_1$<br><b>Trừ</b> $b_0X-cb_0$:</span></div>$$r=a_0+cb_0$$<div class="callout">Bậc $0$ ⇒ dừng.</div>`,
            say: "Lượt ba. Đặt b không bằng a một cộng c b một, chia được b không. Nhân ra b không X trừ c b không rồi trừ, bậc một triệt tiêu, còn a không cộng c b không. Đây là hằng số, bậc nhỏ hơn bậc số chia, nên dừng. Đó chính là dư r." },
          { html: R`<div class="box sum"><span class="lbl">Quy luật mỗi lượt</span>Hệ số mới = hệ số của $P$<br>$+\;c\times$ hệ số vừa tìm.</div><div class="callout">Lặp $n$ lượt cho bậc $n$.</div>`,
            say: "Quy luật lộ ra rõ: mỗi lượt, hệ số mới bằng hệ số tiếp theo của P cộng c nhân hệ số vừa tìm. Với bậc n thì lặp đúng n lượt. Muốn trình bày chặt cho n bất kỳ, em phát biểu quy luật này rồi quy nạp theo số lượt, hoặc đơn giản hơn là dùng cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Được gì</th></tr><tr><td>1. Bất định</td><td>§3.3; Ch. II</td><td>3 phút</td><td>truy hồi</td></tr><tr><td>2. $X^k-c^k$</td><td>§3.5</td><td>3 phút</td><td>tường minh</td></tr><tr><td>3. Đặt tính</td><td>§3.3</td><td>3 phút</td><td>quy luật</td></tr></table>`,
            say: "So sánh ba cách, thời gian tương đương nhau, khoảng ba phút. Hệ số bất định cho công thức truy hồi, gọn và chặt chẽ. Phân tích hiệu lũy thừa cho công thức tường minh của từng hệ số. Đặt tính giúp nhìn ra quy luật nhưng khó viết chặt chẽ cho n bất kỳ." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Kết luận phải đủ:<br>$b_{n-1}=a_n$<br>$b_{k-1}=a_k+cb_k$<br>$r=a_0+cb_0=P(c)$</div>`,
            say: "Kết luận: chọn cách một, vì trình bày gọn và ra đúng sơ đồ Horner. Quy tắc chung khi gặp bài chia tổng quát: đặt thương với hệ số bất định rồi so hệ số. Nhớ kết luận đủ hai phần: công thức các hệ số b của thương, và dư r bằng P của c." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại và lỗi chỉ số", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử bằng $n=2$</span></div>$$(X-c)(a_2X+a_1+ca_2)$$$$+\,a_0+ca_1+c^2a_2$$<div class="callout">Nhân ra, rút gọn phải được đúng $P$ ✔</div>`,
            say: "Mẹo thử công thức: lấy n bằng hai. Đẳng thức cần kiểm là X trừ c nhân, ngoặc a hai X cộng a một cộng c a hai, rồi cộng thêm a không cộng c a một cộng c bình a hai. Nhân ra, các hạng tử chứa c triệt tiêu hết, còn lại đúng tam thức ban đầu." },
          { html: R`<div class="box ex"><span class="lbl">Thử bằng số</span>$2X^3-X^2+3X+4$, $c=2$</div><table class="horner"><tr><td></td><td>2</td><td>−1</td><td>3</td><td>4</td></tr><tr><td>c=2</td><td>2</td><td>3</td><td>9</td><td class="hl">22</td></tr></table><div class="callout">$P(2)=16-4+6+4=22$ ✔</div>`,
            say: "Thử bằng số cho chắc. Chia hai X mũ ba trừ X bình cộng ba X cộng bốn cho X trừ hai. Hạ hai; hai nhân hai trừ một bằng ba; ba nhân hai cộng ba bằng chín; chín nhân hai cộng bốn bằng hai mươi hai. Tính trực tiếp P của hai: mười sáu trừ bốn cộng sáu cộng bốn cũng bằng hai mươi hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy chỉ số</span>$b_{k-1}$ (hệ số của $X^{k-1}$ trong $Q$) đi với $a_k$: lệch <b>một</b> bậc.<br>Viết nhầm $b_k=a_k+cb_{k+1}$ là sai.</div>`,
            say: "Bẫy lớn nhất là chỉ số. B k trừ một, hệ số của X mũ k trừ một trong thương, đi với a k của số bị chia, hai chỉ số lệch nhau đúng một bậc. Nếu viết b k bằng a k cộng c b k cộng một là sai. Kiểm ngay bằng dòng đầu: b n trừ một phải bằng a n." },
          { html: R`<div class="box ex"><span class="lbl">Nhớ nhanh</span>Vì sao $r=P(c)$: thay $X=c$.<br>Đề hỏi “$X-c$ có chia hết $P$ không” ⇒ tính $P(c)$.</div>`,
            say: "Một hệ quả nên nhớ. Vì dư bằng P của c, nên muốn biết X trừ c có chia hết P hay không, em chỉ cần tính P của c, bằng không thì chia hết. Còn khi số chia là X cộng c, hãy thay c bằng trừ c trong mọi công thức vừa lập." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span></div>$$b_{n-1}=a_n$$$$b_{k-1}=a_k+cb_k$$$$r=a_0+cb_0=P(c)$$`,
            say: "Tổng kết. Chia P cho X trừ c: hệ số cao nhất của thương bằng a n; mỗi hệ số sau bằng a k cộng c nhân hệ số trước; dư bằng a không cộng c b không, chính là P của c. Ba dòng đó là toàn bộ sơ đồ Horner." },
          { html: R`<div class="callout">Phương pháp chung: <b>thử $n$ nhỏ</b> → thấy quy luật → viết tổng quát bằng hệ số bất định → thử lại.</div>`,
            say: "Phương pháp mang sang bài khác: gặp bài toàn chữ thì thử với n nhỏ để thấy quy luật, viết tổng quát bằng hệ số bất định, rồi thử lại bằng một ví dụ số. Em luyện tiếp bài tám để dùng Horner, và bài bổ sung sáu về tìm dư. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
