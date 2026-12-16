/* Video giải bài — Chương 1, e7: Bài 7 — Giáo trình (giao của ba mặt phẳng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e7"] = {
    id: "g-e7", title: "Bài 7 — Giao của ba mặt phẳng: bốn cách giải thật chậm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 7 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Xác định giao của 3 mặt phẳng:<br>$P_1: x-2y+z+3=0$<br>$P_2: 2x+y-z-2=0$<br>$P_3: 4x-3y+z+4=0$</div>`,
            say: "Chào em. Đây là video bài bảy, chương một. Xác định giao của ba mặt phẳng. P một: x trừ hai y cộng z cộng ba bằng không. P hai: hai x cộng y trừ z trừ hai bằng không. P ba: bốn x trừ ba y cộng z cộng bốn bằng không. Bài này giải được bằng bốn cách, thầy sẽ đi thật chậm từng cách để em so sánh." },
          { html: R`<div class="chips"><span class="chip c1">3 mặt = hệ 3 pt, 3 ẩn</span><span class="chip c2">Giao: điểm / đường / rỗng</span><span class="chip c3">Gợi ý đề: “có thể không có nghiệm duy nhất”</span></div><div class="callout">Hệ số các phương trình khá “đẹp” (toàn số nhỏ) ⇒ có thể có <b>liên hệ giữa các phương trình</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: giao của ba mặt phẳng là tập nghiệm của hệ ba phương trình ba ẩn. Hai: đáp số có thể là một điểm, một đường thẳng hoặc rỗng, và gợi ý của đề cũng nói có thể không có nghiệm duy nhất. Ba: các hệ số đều là số nhỏ, đây là dấu hiệu các phương trình có thể liên hệ với nhau, em nhớ điều này cho cách bốn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 — giao ba mặt phẳng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 9: giao các mặt phẳng</span><span class="chip c2">Loại A: giao 3 mặt</span><span class="chip c3">Ví dụ mẫu của dạng</span></div>`,
            say: "Nhận diện. Đây là dạng chín: giao các mặt phẳng, loại giao ba mặt. Bài bảy cũng là ví dụ mẫu của dạng này. Dấu hiệu nhận ra: đề cho ba phương trình bậc nhất ba ẩn và hỏi giao. Câu hỏi quan trọng nhất là loại giao: điểm, đường hay rỗng. Ai trả lời được câu này sớm thì làm rất nhanh." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khử ẩn</span><span class="chip c2">Cách 2: Gauss + hạng — Ch. II</span><span class="chip c3">Cách 3: $\det$ + $\vec n_1\times\vec n_2$ — Ch. V, I</span><span class="chip c4">Cách 4: $P_3=2P_1+P_2$ — Ch. III</span></div>`,
            say: "Bài này giải được bằng bốn cách. Cách một: khử ẩn bằng cộng đại số. Cách hai: ma trận mở rộng, khử Gauss, biện luận theo hạng, thuộc chương hai. Cách ba: định thức của chương năm, rồi tích hữu hướng của chương một. Cách bốn: nhìn ra phương trình thứ ba là tổ hợp tuyến tính của hai phương trình đầu, thuộc chương ba. Thầy sẽ tính cả bốn cách tới đáp số." },
          { html: R`<div class="box warn"><span class="lbl">Mục tiêu video</span>Biết <b>vì sao</b> mỗi cách đúng, đếm thời gian từng cách, và rút ra cách nhanh nhất khi thi.</div>`,
            say: "Mục tiêu của video này không chỉ là ra đáp số. Em cần hiểu vì sao mỗi cách đúng, biết mỗi cách mất bao lâu, và rút ra cách nhanh nhất khi đi thi. Ở mỗi cách, thầy sẽ nhắc em dừng video để tự làm trước. Em làm thật sự, rồi mới xem thầy làm, thì mới nhớ lâu." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Hệ phương trình, định thức, tích hữu hướng, tổ hợp tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — giao các mặt phẳng là nghiệm của hệ</span>Điểm $M\in P_1\cap P_2\cap P_3\iff$ tọa độ $M$ thỏa cả 3 phương trình. Giải hệ để biết giao.</div><div class="box thm"><span class="lbl">Ch. II §3.6 — Kronecker–Capelli</span>Có nghiệm $\iff r(A)=r(\bar A)$; số ẩn tự do $=3-r$.</div>`,
            say: "Lý thuyết thứ nhất. Chương một, mục bốn chấm ba: điểm M thuộc giao của ba mặt khi và chỉ khi tọa độ của M thỏa cả ba phương trình, nên tìm giao là giải hệ. Chương hai, mục ba chấm sáu, định lý Kronecker Capelli: hệ có nghiệm khi và chỉ khi hạng ma trận hệ số bằng hạng ma trận mở rộng, và số ẩn tự do bằng số ẩn trừ hạng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2, §4.2 — định thức</span>$\det\neq0\iff$ nghiệm duy nhất. $\det=0\Rightarrow$ không có nghiệm duy nhất (đường, mặt hoặc rỗng).</div><div class="box thm"><span class="lbl">Ch. I §3.6, §3.7</span>$\vec n_1\times\vec n_2$ là chỉ phương của $P_1\cap P_2$; $\ \det(\vec n_1,\vec n_2,\vec n_3)=\langle\vec n_3,\vec n_1\times\vec n_2\rangle$.</div>`,
            say: "Lý thuyết thứ hai. Chương năm: định thức hệ số khác không thì hệ có nghiệm duy nhất; bằng không thì không có nghiệm duy nhất, có thể là đường, mặt hoặc rỗng. Chương một, mục ba chấm sáu và ba chấm bảy: tích hữu hướng của hai pháp tuyến là chỉ phương của giao tuyến hai mặt, và định thức ba vector bằng tích vô hướng của vector thứ ba với tích hữu hướng của hai vector đầu." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2, Ch. II §3.3 — tổ hợp tuyến tính</span>Nếu $(A_3,B_3,C_3,D_3)=a\,(A_1,B_1,C_1,D_1)+b\,(A_2,B_2,C_2,D_2)$ thì mọi điểm thỏa $P_1,P_2$ đều thỏa $P_3$.</div>`,
            say: "Lý thuyết thứ ba, chương ba mục hai chấm hai và chương hai mục ba chấm ba. Nếu bộ bốn hệ số của phương trình thứ ba bằng a nhân bộ bốn hệ số của phương trình thứ nhất, cộng b nhân bộ bốn hệ số của phương trình thứ hai, thì phương trình thứ ba là hệ quả của hai phương trình đầu: điểm nào thỏa hai phương trình đầu cũng thỏa phương trình thứ ba." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử ẩn bằng cộng đại số", title: "Cộng trừ phương trình rồi đặt tham số (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chuyển hằng số sang vế phải, cộng trừ các phương trình để khử $z$, rồi đặt $x=t$.</div>`,
            say: "Cách một, khử ẩn bằng cộng đại số. Em hãy dừng video và thử làm theo cách này trước. Chuyển hằng số sang vế phải, cộng hoặc trừ các phương trình để khử bớt ẩn, rồi tìm cách đặt một ẩn bằng tham số t. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>(1) $\ x-2y+z=-3$</span></div><div class="step"><b class="n">2</b><span>(2) $\ 2x+y-z=2$</span></div><div class="step"><b class="n">3</b><span>(3) $\ 4x-3y+z=-4$</span></div>`,
            say: "Bước đầu: chuyển hằng số sang vế phải, đổi dấu. Phương trình một: x trừ hai y cộng z bằng trừ ba. Phương trình hai: hai x cộng y trừ z bằng hai. Phương trình ba: bốn x trừ ba y cộng z bằng trừ bốn. Hằng số cộng ba sang vế phải thành trừ ba, hằng số trừ hai thành cộng hai, hằng số cộng bốn thành trừ bốn." },
          { html: R`<div class="step"><b class="n">4</b><span>(1)+(2): $\ 3x-y+0z=-1$</span></div><div class="callout">Cộng vế theo vế: $x+2x=3x$; $\ -2y+y=-y$; $\ z-z=0$; $\ -3+2=-1$.</div>`,
            say: "Cộng phương trình một với phương trình hai để khử z, vì hai hệ số z đối nhau. X cộng hai x bằng ba x. Trừ hai y cộng y bằng trừ y. Z trừ z bằng không. Vế phải trừ ba cộng hai bằng trừ một. Ta được ba x trừ y bằng trừ một. Đặt tên là phương trình bốn." },
          { html: R`<div class="step"><b class="n">5</b><span>(3)$-$(1): $\ 3x-y+0z=-1$</span></div><div class="callout">Trừ vế theo vế: $4x-x=3x$; $\ -3y+2y=-y$; $\ z-z=0$; $\ -4+3=-1$.</div>`,
            say: "Bây giờ lấy phương trình ba trừ phương trình một, cũng khử được z. Bốn x trừ x bằng ba x. Trừ ba y trừ trừ hai y, tức trừ ba y cộng hai y, bằng trừ y. Z trừ z bằng không. Vế phải trừ bốn trừ trừ ba, tức trừ bốn cộng ba, bằng trừ một. Ta được ba x trừ y bằng trừ một, giống hệt phương trình bốn." },
          { html: R`<div class="box warn"><span class="lbl">Nhận xét then chốt</span>Hai phương trình thu được <b>giống hệt nhau</b> ⇒ ba phương trình chỉ còn <b>2 phương trình độc lập</b> ⇒ có <b>1 ẩn tự do</b> ⇒ giao không phải một điểm.</div>`,
            say: "Nhận xét then chốt: hai phương trình vừa thu được giống hệt nhau. Nghĩa là ba phương trình ban đầu thực chất chỉ còn hai phương trình độc lập. Ba ẩn, hai phương trình độc lập, còn một ẩn tự do. Vậy giao không thể là một điểm, mà là cả một đường thẳng. Đây là chỗ nhiều bạn dừng lại và kết luận vô nghiệm, đó là sai." },
          { html: R`<div class="step"><b class="n">6</b><span>Đặt $x=t$: $\ y=3x+1=1+3t$</span></div><div class="step"><b class="n">7</b><span>Từ (1): $z=-3-x+2y=-3-t+2(1+3t)=-3-t+2+6t=-1+5t$</span></div>`,
            say: "Đặt x bằng t. Từ ba x trừ y bằng trừ một suy ra y bằng ba x cộng một, tức y bằng một cộng ba t. Từ phương trình một, z bằng trừ ba trừ x cộng hai y. Thay vào: trừ ba trừ t cộng hai nhân, một cộng ba t. Hai nhân một cộng ba t bằng hai cộng sáu t. Gom lại: trừ ba cộng hai bằng trừ một, trừ t cộng sáu t bằng năm t. Vậy z bằng trừ một cộng năm t." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại cả ba phương trình với $(t,\,1+3t,\,-1+5t)$</span>(1): $t-2-6t-1+5t+3=0$ ✔<br>(2): $2t+1+3t+1-5t-2=0$ ✔<br>(3): $4t-3-9t-1+5t+4=0$ ✔</div>`,
            say: "Thử lại, bước không thể bỏ. Phương trình một: t trừ hai trừ sáu t trừ một cộng năm t cộng ba. Các số t: một trừ sáu cộng năm bằng không. Các số: trừ hai trừ một cộng ba bằng không. Phương trình hai: hệ số t là hai cộng ba trừ năm bằng không, số hạng tự do một cộng một trừ hai bằng không. Phương trình ba: bốn trừ chín cộng năm bằng không, và trừ ba trừ một cộng bốn bằng không. Cả ba đúng với mọi t." },
          { html: R`<div class="callout">Kết luận Cách 1: giao là <b>đường thẳng</b> $x=t,\ y=1+3t,\ z=-1+5t$ — qua $(0,1,-1)$, chỉ phương $(1,3,5)$. Mất ≈ 3 phút, nhưng phụ thuộc việc nhìn ra “hai phương trình trùng”.</div>`,
            say: "Kết luận cách một: giao là đường thẳng x bằng t, y bằng một cộng ba t, z bằng trừ một cộng năm t. Nó đi qua điểm không, một, trừ một, với chỉ phương một, ba, năm. Cách này mất khoảng ba phút. Nhược điểm là em phải tự nhìn ra hai phương trình trùng nhau; nếu số xấu hơn, rất dễ khử sai mà không biết." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ma trận mở rộng + khử Gauss", title: "Biện luận theo hạng, Kronecker–Capelli (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập ma trận mở rộng $3\times4$, khử Gauss về dạng bậc thang, đọc hạng hệ số và hạng mở rộng.</div>`,
            say: "Cách hai, ma trận mở rộng và khử Gauss, chương hai, mục ba chấm năm và ba chấm sáu. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng ba hàng bốn cột, khử Gauss về dạng bậc thang, rồi đọc hạng ma trận hệ số và hạng ma trận mở rộng.", wait: 60 },
          { html: R`$$\left(\begin{array}{rrr|r}1&-2&1&-3\\2&1&-1&2\\4&-3&1&-4\end{array}\right)$$<div class="callout">Ba cột đầu là hệ số $x,y,z$; cột cuối là vế phải.</div>`,
            say: "Lập ma trận mở rộng. Dòng một: một, trừ hai, một, và vế phải trừ ba. Dòng hai: hai, một, trừ một, vế phải hai. Dòng ba: bốn, trừ ba, một, vế phải trừ bốn. Ba cột đầu là hệ số của x, y, z. Cột cuối sau vạch đứng là vế phải. Phép khử Gauss chỉ dùng phép biến đổi dòng sơ cấp, không đổi tập nghiệm." },
          { html: R`$$D_2\to D_2-2D_1:\quad(0,\ 1+4,\ -1-2\mid2+6)=(0,\ 5,\ -3\mid8)$$`,
            say: "Phép thứ nhất: dòng hai trừ hai lần dòng một, để khử phần tử đầu dòng hai. Hai trừ hai nhân một bằng không. Một trừ hai nhân trừ hai, tức một cộng bốn, bằng năm. Trừ một trừ hai nhân một bằng trừ ba. Vế phải: hai trừ hai nhân trừ ba, tức hai cộng sáu, bằng tám. Dòng hai mới là không, năm, trừ ba, tám." },
          { html: R`$$D_3\to D_3-4D_1:\quad(0,\ -3+8,\ 1-4\mid-4+12)=(0,\ 5,\ -3\mid8)$$`,
            say: "Phép thứ hai: dòng ba trừ bốn lần dòng một. Bốn trừ bốn nhân một bằng không. Trừ ba trừ bốn nhân trừ hai, tức trừ ba cộng tám, bằng năm. Một trừ bốn nhân một bằng trừ ba. Vế phải: trừ bốn trừ bốn nhân trừ ba, tức trừ bốn cộng mười hai, bằng tám. Dòng ba mới cũng là không, năm, trừ ba, tám, giống hệt dòng hai mới." },
          { html: R`$$D_3\to D_3-D_2:\quad(0,0,0\mid0)$$$$\left(\begin{array}{rrr|r}1&-2&1&-3\\0&5&-3&8\\0&0&0&0\end{array}\right)$$`,
            say: "Phép thứ ba: dòng ba trừ dòng hai, cho dòng toàn số không, kể cả vế phải. Ta được ma trận bậc thang với hai dòng khác không. Chú ý ô cuối của dòng ba cũng bằng không, nghĩa là không có mâu thuẫn dạng không bằng một số khác không." },
          { html: R`<div class="box sum"><span class="lbl">Ch. II §3.6 — Kronecker–Capelli</span>$r(A)=2$, $r(\bar A)=2$: <b>bằng nhau</b> ⇒ có nghiệm. Số ẩn tự do $=3-2=1$ ⇒ giao là <b>một đường thẳng</b>.</div>`,
            say: "Đọc kết quả theo Kronecker Capelli. Hạng ma trận hệ số bằng hai, vì có hai dòng khác không. Hạng ma trận mở rộng cũng bằng hai. Hai hạng bằng nhau nên hệ có nghiệm. Số ẩn tự do bằng ba trừ hai bằng một. Vậy giao là một đường thẳng. Nếu hạng mở rộng bằng ba thì hệ vô nghiệm; ở đây thì không." },
          { html: R`<div class="step"><b class="n">1</b><span>Dòng 2: $5y-3z=8\Rightarrow y=\dfrac{8+3z}5$</span></div><div class="step"><b class="n">2</b><span>Dòng 1: $x=-3+2y-z=-3+\dfrac{16+6z}5-z=\dfrac{1+z}5$</span></div>`,
            say: "Muốn viết phương trình đường, thế ngược với z là ẩn tự do. Từ dòng hai: năm y trừ ba z bằng tám, nên y bằng tám cộng ba z, tất cả chia năm. Từ dòng một: x bằng trừ ba cộng hai y trừ z. Thay y: trừ ba cộng mười sáu cộng sáu z chia năm, trừ z. Quy đồng: trừ mười lăm cộng mười sáu cộng sáu z trừ năm z, chia năm, bằng một cộng z chia năm." },
          { html: R`<div class="callout">Nghiệm: $(x,y,z)=\left(\frac15,\frac85,0\right)+z\left(\frac15,\frac35,1\right)$. Chỉ phương $\left(\frac15,\frac35,1\right)\parallel(1,3,5)$ ✔ — cùng đường với Cách 1 (đặt $z=5t-1$ thì $x=t$).</div>`,
            say: "Nghiệm là điểm một phần năm, tám phần năm, không, cộng z nhân vector một phần năm, ba phần năm, một. Vector này nhân năm lên được một, ba, năm, cùng chỉ phương với cách một. Nếu đặt z bằng năm t trừ một thì x bằng t, y bằng một cộng ba t: đúng đường của cách một. Cách hai mất khoảng bốn phút, dài nhất, nhưng không cần may mắn nhìn ra gì cả." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức rồi tích hữu hướng", title: "Biết loại giao trong 30 giây (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det$ ba vector pháp. Nếu $=0$: tìm giao tuyến $P_1\cap P_2$ bằng $\vec n_1\times\vec n_2$ + một điểm, rồi thử điểm đó vào $P_3$.</div>`,
            say: "Cách ba, định thức rồi tích hữu hướng, chương năm và chương một. Em hãy dừng video và thử làm theo cách này trước. Tính định thức ba vector pháp. Nếu bằng không, tìm giao tuyến của P một và P hai bằng tích hữu hướng hai vector pháp cộng một điểm, rồi thử điểm đó vào P ba.", wait: 60 },
          { html: R`$$\begin{vmatrix}1&-2&1\\2&1&-1\\4&-3&1\end{vmatrix}$$<div class="callout">Dòng $i$ là vector pháp $\vec n_i$ của $P_i$: $(1,-2,1)$, $(2,1,-1)$, $(4,-3,1)$.</div>`,
            say: "Xếp ba vector pháp thành ba dòng. Vector pháp của P một là một, trừ hai, một. Của P hai là hai, một, trừ một. Của P ba là bốn, trừ ba, một. Định thức không đổi khi xếp theo dòng hay theo cột, vì định thức bằng định thức của ma trận chuyển vị. Ta khai triển theo dòng một." },
          { html: R`<div class="step"><b class="n">1</b><span>$+1\cdot\begin{vmatrix}1&-1\\-3&1\end{vmatrix}=1\cdot(1-3)=-2$</span></div><div class="step"><b class="n">2</b><span>$-(-2)\cdot\begin{vmatrix}2&-1\\4&1\end{vmatrix}=2\cdot(2+4)=12$</span></div><div class="step"><b class="n">3</b><span>$+1\cdot\begin{vmatrix}2&1\\4&-3\end{vmatrix}=1\cdot(-6-4)=-10$</span></div>`,
            say: "Số hạng thứ nhất: phần tử một, dấu cộng, nhân định thức con một, trừ một, trừ ba, một, bằng một nhân một trừ ba, tức trừ hai. Số hạng thứ hai: phần tử trừ hai, dấu trừ, nhân định thức con hai, trừ một, bốn, một, bằng hai cộng bốn, tức sáu. Trừ nhân trừ hai là cộng hai, nhân sáu, bằng mười hai. Số hạng thứ ba: phần tử một, dấu cộng, nhân hai nhân trừ ba trừ một nhân bốn, tức trừ mười." },
          { html: R`$$\det=-2+12-10=0$$<div class="callout">Thử lại bằng Sarrus: xuôi $1+(-6)+8=3$; ngược $4+3+(-4)=3$; $3-3=0$ ✔.</div>`,
            say: "Cộng ba số hạng: trừ hai cộng mười hai trừ mười bằng không. Định thức bằng không, nên hệ không có nghiệm duy nhất. Thử lại bằng Sarrus cho chắc. Ba tích xuôi: một nhân một nhân một bằng một; hai nhân trừ ba nhân một bằng trừ sáu; bốn nhân trừ hai nhân trừ một bằng tám; tổng ba. Ba tích ngược: bốn, ba và trừ bốn, tổng ba. Ba trừ ba bằng không. Hai cách khớp nhau." },
          { html: R`$$\vec n_1\times\vec n_2=(1,-2,1)\times(2,1,-1)=\big((-2)(-1)-1\cdot1,\ 1\cdot2-1\cdot(-1),\ 1\cdot1-(-2)\cdot2\big)$$$$=(1,3,5)\neq\vec O$$`,
            say: "Tích hữu hướng của hai vector pháp đầu. Thành phần đầu: trừ hai nhân trừ một bằng hai, trừ một nhân một bằng một, hai trừ một bằng một. Thành phần hai: một nhân hai bằng hai, trừ một nhân trừ một bằng một, hai cộng một bằng ba. Thành phần ba: một nhân một bằng một, trừ trừ hai nhân hai bằng cộng bốn, một cộng bốn bằng năm. Kết quả một, ba, năm, khác không, nên P một và P hai cắt nhau theo một đường thẳng." },
          { html: R`<div class="step"><b class="n">4</b><span>Cho $x=0$: $\ -2y+z=-3$ và $y-z=2$</span></div><div class="step"><b class="n">5</b><span>Cộng hai phương trình: $-y=-1\Rightarrow y=1$; $\ z=y-2=-1$</span></div><div class="callout">Điểm $(0,1,-1)$ thuộc $P_1\cap P_2$.</div>`,
            say: "Tìm một điểm của giao tuyến: cho x bằng không. Phương trình một thành trừ hai y cộng z bằng trừ ba. Phương trình hai thành y trừ z bằng hai. Cộng hai phương trình: trừ hai y cộng y bằng trừ y, z trừ z bằng không, vế phải trừ ba cộng hai bằng trừ một. Vậy y bằng một, rồi z bằng y trừ hai bằng trừ một. Điểm không, một, trừ một." },
          { html: R`<div class="step"><b class="n">6</b><span>Thử vào $P_3$: $\ 0-3\cdot1+(-1)+4=0$ ✔</span></div><div class="box sum"><span class="lbl">Vì sao $P_3$ chứa đường?</span>$\langle\vec n_3,\vec n_1\times\vec n_2\rangle=4-9+5=0=\det$ ⇒ $P_3$ song song hoặc chứa đường; có điểm chung ⇒ <b>chứa</b>.</div>`,
            say: "Thử điểm này vào P ba: không trừ ba nhân một cộng trừ một cộng bốn, bằng trừ ba trừ một cộng bốn, bằng không. Đúng. Vì sao đủ để kết luận? Tích vô hướng của pháp tuyến ba với chỉ phương một, ba, năm bằng bốn trừ chín cộng năm bằng không, nên P ba song song với đường hoặc chứa nó. Có một điểm chung nên P ba chứa cả đường." },
          { html: R`<div class="callout">Kết luận Cách 3: $P_1\cap P_2\cap P_3$ là đường qua $(0,1,-1)$, chỉ phương $(1,3,5)$: $x=t,\ y=1+3t,\ z=-1+5t$. Nhanh vì định thức báo trước loại giao.</div>`,
            say: "Kết luận cách ba: giao ba mặt là đường thẳng đi qua điểm không, một, trừ một, chỉ phương một, ba, năm, tức x bằng t, y bằng một cộng ba t, z bằng trừ một cộng năm t. Cách này khoảng ba phút. Ưu điểm lớn: ngay sau ba mươi giây tính định thức, em biết giao không phải một điểm, và không cần nhìn ra mẹo nào." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Nhìn ra phương trình thứ ba thừa", title: "Tổ hợp tuyến tính, chương III (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm $a,b$ để $(4,-3,1,4)=a(1,-2,1,3)+b(2,1,-1,-2)$. Dùng hai cột đầu, rồi thử hai cột còn lại.</div>`,
            say: "Cách bốn, nhìn ra phương trình thứ ba là tổ hợp của hai phương trình đầu, chương ba mục hai chấm hai. Em hãy dừng video và thử làm theo cách này trước. Tìm hai số a, b sao cho bộ bốn hệ số của P ba bằng a nhân bộ bốn hệ số của P một cộng b nhân bộ bốn hệ số của P hai. Dùng hai cột đầu để tìm a, b, rồi thử hai cột còn lại.", wait: 45 },
          { html: R`<div class="step"><b class="n">1</b><span>Cột $x$: $\ a+2b=4$</span></div><div class="step"><b class="n">2</b><span>Cột $y$: $\ -2a+b=-3\Rightarrow b=2a-3$</span></div><div class="step"><b class="n">3</b><span>Thế: $a+2(2a-3)=4\Rightarrow5a=10\Rightarrow a=2,\ b=1$</span></div>`,
            say: "Cột x: một nhân a cộng hai nhân b bằng bốn. Cột y: trừ hai nhân a cộng b bằng trừ ba, suy ra b bằng hai a trừ ba. Thế vào phương trình đầu: a cộng hai nhân, hai a trừ ba, bằng bốn. A cộng bốn a trừ sáu bằng bốn, năm a bằng mười, a bằng hai. Rồi b bằng hai nhân hai trừ ba, bằng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Cột $z$: $2\cdot1+1\cdot(-1)=1$ ✔</span></div><div class="step"><b class="n">5</b><span>Hằng số: $2\cdot3+1\cdot(-2)=4$ ✔</span></div><div class="box sum"><span class="lbl">Kết luận</span>$P_3=2P_1+P_2$. Điểm thỏa $P_1,P_2$ thì thỏa $P_3$ ⇒ giao ba mặt $=P_1\cap P_2$, là đường (vì $\vec n_1\nparallel\vec n_2$).</div>`,
            say: "Phải thử hai cột còn lại, vì a, b chỉ tìm từ hai cột. Cột z: hai nhân một cộng một nhân trừ một bằng một, đúng với hệ số z của P ba. Hằng số: hai nhân ba cộng một nhân trừ hai bằng bốn, đúng. Vậy P ba bằng hai P một cộng P hai. Giao ba mặt chính là giao của hai mặt đầu, một đường thẳng vì hai pháp tuyến không cùng phương." },
          { html: R`<div class="callout">Viết đường: dùng $\vec n_1\times\vec n_2=(1,3,5)$ và điểm $(0,1,-1)$ như Cách 3 (thêm ≈ 1 phút). Tổng Cách 4 ≈ 1–2 phút — nhanh nhất <b>nếu nhìn ra</b>.</div>`,
            say: "Muốn viết phương trình đường thì làm tiếp như cách ba: tích hữu hướng của hai pháp tuyến đầu cho chỉ phương, cộng một điểm. Thêm khoảng một phút. Tổng cách bốn khoảng một đến hai phút, nhanh nhất, nhưng chỉ khi em nhìn ra mối liên hệ. Nếu đoán mãi không ra thì chuyển ngay sang cách ba, đừng mất thêm thời gian." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Khử ẩn</td><td>Lớp 10, Ch. I</td><td>≈ 3 phút</td><td>Số đẹp, nhìn ra</td></tr><tr><td>2 Gauss + hạng</td><td>Ch. II §3.5–3.6</td><td>≈ 4 phút</td><td>Số xấu, an toàn</td></tr><tr><td>3 $\det$ + $\vec n_1\times\vec n_2$</td><td>Ch. V, Ch. I</td><td>≈ 3 phút</td><td>🏆 mặc định</td></tr><tr><td>4 $P_3=2P_1+P_2$</td><td>Ch. III §2.2</td><td>≈ 1 phút</td><td>🏆 nếu nhìn ra</td></tr></table>`,
            say: "Bảng so sánh. Cách một, khử ẩn, khoảng ba phút, cần nhìn ra hai phương trình trùng. Cách hai, Gauss và hạng, khoảng bốn phút, dài nhất nhưng chắc chắn nhất. Cách ba, định thức rồi tích hữu hướng, khoảng ba phút, biết ngay loại giao. Cách bốn, tổ hợp tuyến tính, khoảng một phút nhưng đòi hỏi nhìn ra. Chênh lệch giữa các cách là hai đến ba phút, nhưng nhân lên khi một đề có nhiều câu thì rất đáng kể." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 3</b>: $\det=0$ trong 30 giây báo trước giao không phải 1 điểm; rồi $\vec n_1\times\vec n_2$ + một điểm + thử vào $P_3$. Nếu nhìn ra $P_3=2P_1+P_2$ (Cách 4) thì chỉ cần một câu.</div>`,
            say: "Cho bài này, thầy khuyên cách ba: định thức bằng không trong ba mươi giây báo trước giao không phải một điểm, rồi tích hữu hướng cộng một điểm, rồi thử vào P ba. Nếu em tinh mắt nhìn ra P ba bằng hai P một cộng P hai thì chỉ cần viết một câu, đó là cách bốn. Cách hai là cách không cần may mắn, hãy dùng nó khi số xấu." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>① Tính $\det$ ba pháp tuyến. ② $\neq0$ ⇒ một điểm (Cramer/khử). ③ $=0$ ⇒ thử tổ hợp (10 giây); không ra ⇒ Gauss để phân biệt <b>đường / mặt / rỗng</b>.</div>`,
            say: "Quy tắc khi gặp bài tương tự. Bước một: tính định thức ba vector pháp. Bước hai: nếu khác không, giao là một điểm, giải bằng khử hoặc Cramer. Bước ba: nếu bằng không, thử ngay trong mười giây xem phương trình thứ ba có phải tổ hợp của hai phương trình đầu không. Nếu không ra, khử Gauss để phân biệt đường, mặt hay rỗng. Đừng bao giờ kết luận chỉ vì định thức bằng không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 1: thử tổ hợp trong đầu</span>Hệ số $x$ ba dòng: $1,\ 2,\ 4$ ⇒ $4=2\cdot1+1\cdot2$. Thử luôn: $y$: $2(-2)+1=-3$ ✔; $z$: $2-1=1$ ✔; hằng số: $6-2=4$ ✔ ⇒ $P_3=2P_1+P_2$.</div>`,
            say: "Mẹo thứ nhất: thử tổ hợp trong đầu. Ba hệ số của x trong ba phương trình là một, hai, bốn. Bốn bằng hai nhân một cộng một nhân hai, rất tự nhiên. Thử luôn hệ số y: hai nhân trừ hai cộng một bằng trừ ba, đúng. Hệ số z: hai nhân một trừ một bằng một, đúng. Hằng số: hai nhân ba trừ hai bằng bốn, đúng. Chỉ mất mười giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 2: định thức bằng tích hỗn hợp</span>$\det=\langle\vec n_3,\vec n_1\times\vec n_2\rangle$. Đã có $\vec n_1\times\vec n_2=(1,3,5)$ thì $\det=4\cdot1-3\cdot3+1\cdot5=0$ — một phép tính ngắn thay cho khai triển.</div>`,
            say: "Mẹo thứ hai: định thức ba vector bằng tích vô hướng của vector thứ ba với tích hữu hướng của hai vector đầu. Nếu em đã tính tích hữu hướng một, ba, năm để lấy chỉ phương, thì định thức bằng bốn nhân một trừ ba nhân ba cộng một nhân năm, bằng không. Một dòng thay cho cả khai triển, và vẫn đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Lấy $t=1$: điểm $(1,4,4)$.<br>$P_1$: $1-8+4+3=0$ ✔<br>$P_2$: $2+4-4-2=0$ ✔<br>$P_3$: $4-12+4+4=0$ ✔</div>`,
            say: "Cách thử lại đáp số trong hai mươi giây: lấy thêm một điểm của đường, ứng với t bằng một, ra điểm một, bốn, bốn. Thay vào P một: một trừ tám cộng bốn cộng ba bằng không. P hai: hai cộng bốn trừ bốn trừ hai bằng không. P ba: bốn trừ mười hai cộng bốn cộng bốn bằng không. Cả ba thỏa, đáp số đáng tin." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Thấy $\det=0$ rồi viết “hệ vô nghiệm”: <b>sai</b> — ở đây vô số nghiệm.<br>• Kết luận đường thẳng nhưng quên kiểm $P_3$ (Cách 3).<br>• Cộng trừ phương trình sai dấu khi hằng số ở vế trái.<br>• Đáp số “không duy nhất”: điểm $(0,1,-1)$ hay $(1,4,4)$ đều đúng.</div>`,
            say: "Các bẫy hay gặp. Một: thấy định thức bằng không rồi viết hệ vô nghiệm, sai, vì ở đây hệ có vô số nghiệm. Hai: ở cách ba, tìm giao tuyến của hai mặt đầu rồi kết luận luôn mà quên thử điểm vào mặt thứ ba. Ba: cộng trừ phương trình sai dấu khi hằng số còn ở vế trái. Bốn: đáp số không duy nhất, điểm không, một, trừ một hay điểm một, bốn, bốn đều đúng, miễn là chỉ phương tỉ lệ với một, ba, năm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 7", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$P_1\cap P_2\cap P_3$ là đường thẳng $x=t,\ y=1+3t,\ z=-1+5t$ — qua $(0,1,-1)$, chỉ phương $(1,3,5)$.</div><div class="chips"><span class="chip c1">$\det=0$</span><span class="chip c2">$r(A)=r(\bar A)=2$</span><span class="chip c3">$P_3=2P_1+P_2$</span></div>`,
            say: "Tóm tắt bài bảy. Đáp số: giao của ba mặt phẳng là đường thẳng x bằng t, y bằng một cộng ba t, z bằng trừ một cộng năm t, đi qua điểm không, một, trừ một với chỉ phương một, ba, năm. Ba dấu hiệu cùng nói một điều: định thức bằng không, hạng hệ số bằng hạng mở rộng bằng hai, và phương trình thứ ba bằng hai lần thứ nhất cộng thứ hai." },
          { html: R`<div class="callout">🎯 Đề thi: <b>$\det$ ba pháp tuyến trước</b> · $=0$ ⇒ thử tổ hợp 10 giây · không ra ⇒ Gauss · kết luận bằng phương trình tham số, thử thêm một điểm. Em hãy tự làm lại bài này không nhìn video.</div>`,
            say: "Chiến lược thi: tính định thức trước. Bằng không thì thử tổ hợp trong mười giây; không ra thì khử Gauss. Viết kết luận dưới dạng phương trình tham số, rồi thử thêm một điểm cho chắc. Em hãy tự làm lại bài này không nhìn video, bằng cách em thấy dễ nhất, rồi đối chiếu đáp số với đường thẳng đi qua không, một, trừ một, chỉ phương một, ba, năm." }
        ]}
      ]}
    ]
  };
})();
