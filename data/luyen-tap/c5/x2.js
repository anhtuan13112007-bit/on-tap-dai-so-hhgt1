/* Video giải bài — Chương 5, x2: Bài bổ sung — Định thức Vandermonde V(1,2,3,4) và V(a,b,c) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/x2"] = {
    id: "g-x2", title: "Bài bổ sung — Định thức Vandermonde cấp 4 và cấp 3", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung — Vandermonde</h3><div class="box q"><span class="lbl">Đề bài</span>Tính $$\begin{vmatrix}1&1&1&1\\1&2&4&8\\1&3&9&27\\1&4&16&64\end{vmatrix}$$ và $$\begin{vmatrix}1&a&a^2\\1&b&b^2\\1&c&c^2\end{vmatrix}$$ Khi nào định thức thứ hai bằng 0?</div>`,
            say: "Chào em. Đây là video giải bài bổ sung số hai của chương năm. Đề có hai định thức. Định thức thứ nhất cấp bốn, toàn số. Định thức thứ hai cấp ba, có các chữ a, b, c. Đề còn hỏi thêm một câu nữa: khi nào định thức thứ hai bằng không. Thầy sẽ giải thật chậm, và chỉ cho em bốn cách làm khác nhau, em nhớ ghi chép nhé." },
          { html: R`<div class="chips"><span class="chip c1">Dòng $i$ có dạng $(1,t,t^2,t^3)$</span><span class="chip c2">Dòng 2: $t=2$; dòng 3: $t=3$; dòng 4: $t=4$</span><span class="chip c3">Cấp 3: $t=a,b,c$</span></div><div class="callout">Ba việc phải trả lời: ① định thức cấp 4, ② định thức cấp 3 tổng quát, ③ khi nào bằng $0$.</div>`,
            say: "Thầy gạch chân ba điều. Một: mỗi dòng của định thức đều có dạng một, t, t bình phương, t lập phương, tức là các lũy thừa liên tiếp của một số t. Ở định thức thứ nhất, bốn dòng ứng với t bằng một, hai, ba, bốn. Hai: định thức thứ hai cũng thế, với t bằng a, b, c. Ba: đề hỏi thêm điều kiện để định thức thứ hai bằng không, vậy ta cần một công thức tổng quát." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — định thức Vandermonde", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8 — định thức cấp $n$</span>Định thức mà mỗi dòng là $(1,t,t^2,\dots,t^{n-1})$ gọi là định thức <b>Vandermonde</b>. Giá trị: tích các hiệu <b>(sau) trừ (trước)</b> của mọi cặp $t_i,t_j$.</div>`,
            say: "Nhận diện. Bài này thuộc dạng tám: định thức cấp n đặc biệt. Cụ thể đây là định thức Vandermonde, loại mà mỗi dòng là các lũy thừa liên tiếp một, t, t bình phương, và cứ thế. Giáo trình cho công thức rất đẹp: định thức bằng tích của tất cả các hiệu, lấy số đứng sau trừ đi số đứng trước, qua mọi cặp. Nhận ra dạng này là em đã đi được nửa đường." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: công thức Vandermonde — Ch. V §2.2</span><span class="chip c2">Cách 2: khử Gauss, đưa thừa số ra — Ch. V §3.1</span><span class="chip c3">Cách 3: lập luận đa thức — Ch. V + Ch. 0 §3.5</span><span class="chip c4">Cách 4: Sarrus (chỉ cấp 3) — Ch. V 1.5a</span></div>`,
            say: "Bài này giải được bằng bốn cách. Cách một: dùng ngay công thức Vandermonde ở mục hai chấm hai. Cách hai: khử Gauss, tức trừ dòng một cho các dòng khác rồi đưa thừa số ra ngoài, dùng mục ba chấm một. Cách ba: lập luận bằng đa thức, dùng cả kiến thức nghiệm đa thức ở chương không. Cách bốn: quy tắc Sarrus, nhưng chỉ cho định thức cấp ba." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận dạng</span>• Mỗi dòng (hoặc cột) là $1,t,t^2,\dots$ — <b>lũy thừa liên tiếp</b> bắt đầu từ $t^0=1$.<br>• Cột đầu toàn số $1$, cột sau là bình phương, lập phương của cột trước.<br>• Có thể cho dạng chuyển vị: cột là $(1,t,t^2)$.</div>`,
            say: "Dấu hiệu nhận dạng. Một: các dòng là lũy thừa liên tiếp của cùng một số, bắt đầu từ t mũ không bằng một. Hai: cột đầu toàn số một, cột sau là các số ở cột trước nâng lên bình phương, lập phương. Ba: đề có thể cho dạng chuyển vị, khi đó các cột mới là lũy thừa, và định thức chuyển vị bằng định thức ban đầu nên công thức vẫn đúng. Cứ thấy dạng này thì nghĩ ngay Vandermonde." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho bốn cách", scenes: [
        { title: "Công thức Vandermonde và lưu ý về giáo trình", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — Định thức Vandermonde</span>$$V(x_0,\dots,x_n)=\prod_{0\le i\lt j\le n}(x_j-x_i)$$ $V\neq0\iff$ các $x_i$ <b>đôi một khác nhau</b>. Cấp 3: $(y-x)(z-x)(z-y)$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục hai chấm hai. Định thức Vandermonde của các số x không, đến x n bằng tích, lấy theo mọi cặp chỉ số i nhỏ hơn j, của hiệu x j trừ x i. Định thức này khác không khi và chỉ khi các số x đôi một khác nhau. Với cấp ba và ba số x, y, z, kết quả là y trừ x, nhân z trừ x, nhân z trừ y." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 68)</span>Dòng cuối của ví dụ giáo trình in $(y-x)(z-x)(y-z)$. Đúng là $(y-x)(z-x)(\mathbf{z-y})$: bước trước đó là tam giác có đường chéo $1,1,z-y$. Ta <b>không sửa đề</b>, chỉ nhớ dùng thừa số đúng.</div>`,
            say: "Lưu ý quan trọng về giáo trình. Ở trang sáu mươi tám, dòng cuối của ví dụ Vandermonde cấp ba in thừa số cuối là y trừ z. Nhưng ngay bước trước đó, định thức tam giác có đường chéo là một, một, z trừ y. Vậy đúng phải là z trừ y, khớp với công thức tổng quát. Đây chỉ là lỗi in, thầy ghi chú để em không bị sai dấu khi đối chiếu." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2, §3.1 — các tính chất dùng cho Cách 2, 3</span>• Cộng bội dòng khác vào một dòng: $\det$ không đổi.<br>• Dòng có thừa số chung: đưa ra ngoài (D2).<br>• Hai dòng bằng nhau ⇒ $\det=0$.<br>• Khai triển theo cột 1 (§3.2).</div>`,
            say: "Lý thuyết thứ hai, cho cách hai và cách ba. Một: cộng vào một dòng một bội của dòng khác thì định thức không đổi. Hai: nếu một dòng có thừa số chung thì đưa thừa số ra ngoài, theo tính chất D hai. Ba: hai dòng bằng nhau thì định thức bằng không. Bốn: khai triển theo cột một, mục ba chấm hai, khi cột này chỉ có một phần tử khác không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — nghiệm và phân tích đa thức</span>Đa thức $P$ bậc $\le2$ có hai nghiệm <b>khác nhau</b> $a,b$ thì $P(c)=k(c-a)(c-b)$ với $k$ là hệ số của $c^2$.</div><div class="box def"><span class="lbl">Ch. V ví dụ 1.5a — Sarrus</span>Cấp 3: ba tích đường chéo xuôi trừ ba tích đường chéo ngược.</div>`,
            say: "Lý thuyết thứ ba. Cho cách ba cần kiến thức chương không, mục ba chấm năm: nếu một đa thức bậc không quá hai có hai nghiệm khác nhau a và b, thì nó bằng k nhân c trừ a nhân c trừ b, với k là hệ số của c bình phương. Cho cách bốn cần quy tắc Sarrus của ví dụ một chấm năm a, dùng cho định thức cấp ba: ba tích đường chéo xuôi trừ ba tích đường chéo ngược." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Công thức Vandermonde (nhanh nhất)", title: "Áp dụng thẳng công thức (≈ 1 phút)", scenes: [
        { title: "Ý a) — định thức cấp 4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Xác định các số $t$ của bốn dòng, liệt kê <b>mọi cặp</b>, viết từng hiệu “sau trừ trước”, rồi nhân lại.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này cho định thức cấp bốn: xác định các số t ứng với bốn dòng; liệt kê mọi cặp; viết từng hiệu theo kiểu số đứng sau trừ số đứng trước; rồi nhân tất cả lại. Hãy đếm xem có bao nhiêu thừa số, và so với đáp số thầy sắp công bố.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>Dòng 1: $(1,1,1,1)$ ⇒ $t=1$.<br>Dòng 2: $(1,2,4,8)$ ⇒ $t=2$.</span></div><div class="step"><b class="n">B2</b><span>Dòng 3: $(1,3,9,27)$ ⇒ $t=3$.<br>Dòng 4: $(1,4,16,64)$ ⇒ $t=4$.</span></div>`,
            say: "Bước một: tìm các số t. Dòng một là một, một, một, một: đó là một mũ không, một mũ một, một mũ hai, một mũ ba, nên t bằng một. Dòng hai là một, hai, bốn, tám, tức hai mũ không đến hai mũ ba, nên t bằng hai. Dòng ba là một, ba, chín, hai mươi bảy, t bằng ba. Dòng bốn là một, bốn, mười sáu, sáu mươi bốn, t bằng bốn. Vậy đây là Vandermonde của bốn số một, hai, ba, bốn." },
          { html: R`<div class="callout">$\binom42=6$ cặp $(i\lt j)$: $(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)$ — mỗi cặp một thừa số.</div>$$V(1,2,3,4)=(2-1)(3-1)(4-1)(3-2)(4-2)(4-3)$$`,
            say: "Bước hai: viết công thức. Bốn số cho sáu cặp, vì tổ hợp chập hai của bốn bằng sáu. Các cặp là: một với hai, một với ba, một với bốn, hai với ba, hai với bốn, ba với bốn. Mỗi cặp cho một thừa số theo kiểu số sau trừ số trước. Vậy định thức bằng: hai trừ một, nhân ba trừ một, nhân bốn trừ một, nhân ba trừ hai, nhân bốn trừ hai, nhân bốn trừ ba." },
          { html: R`$$=1\cdot2\cdot3\cdot1\cdot2\cdot1=12$$<div class="box sum"><span class="lbl">Đáp số ý a)</span>$12$</div>`,
            say: "Bước ba: tính từng thừa số. Hai trừ một bằng một. Ba trừ một bằng hai. Bốn trừ một bằng ba. Ba trừ hai bằng một. Bốn trừ hai bằng hai. Bốn trừ ba bằng một. Nhân lại: một nhân hai bằng hai, nhân ba bằng sáu, nhân một bằng sáu, nhân hai bằng mười hai, nhân một bằng mười hai. Vậy định thức thứ nhất bằng mười hai. Cả ý a chỉ mất khoảng một phút." }
        ]},
        { title: "Ý b) và câu hỏi khi nào bằng 0", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Với ba số $a,b,c$, viết ba thừa số của $V(a,b,c)$; rồi tìm điều kiện để tích này bằng $0$.</div>`,
            say: "Bây giờ ý b. Em hãy dừng video và thử làm: với ba số a, b, c, viết ra ba thừa số của định thức Vandermonde cấp ba, theo thứ tự số sau trừ số trước. Sau đó tìm điều kiện để tích này bằng không, và giải thích điều kiện đó bằng một lập luận hình học đơn giản về các dòng của định thức.", wait: 60 },
          { html: R`<div class="callout">Ba cặp: $(a,b)$, $(a,c)$, $(b,c)$.</div>$$V(a,b,c)=(b-a)(c-a)(c-b)$$`,
            say: "Ba số a, b, c cho ba cặp: a với b, a với c, b với c. Mỗi cặp một thừa số, số sau trừ số trước. Vậy định thức bằng b trừ a, nhân c trừ a, nhân c trừ b. Chú ý thứ tự: thừa số cuối là c trừ b, không phải b trừ c. Em nhớ quy tắc sau trừ trước để không bị sai dấu." },
          { html: R`$$V(a,b,c)=0\iff b=a\ \text{hoặc}\ c=a\ \text{hoặc}\ c=b$$<div class="box sum"><span class="lbl">Kết luận</span>$V=0\iff$ <b>có ít nhất hai trong ba số $a,b,c$ bằng nhau</b>.</div>`,
            say: "Một tích bằng không khi và chỉ khi có một thừa số bằng không. Thừa số b trừ a bằng không khi b bằng a. Thừa số c trừ a bằng không khi c bằng a. Thừa số c trừ b bằng không khi c bằng b. Vậy định thức bằng không khi và chỉ khi có ít nhất hai trong ba số a, b, c bằng nhau. Nói cách khác, nó khác không khi và chỉ khi a, b, c đôi một khác nhau." },
          { html: R`<div class="callout">Giải thích: $b=a$ ⇒ dòng 1 và dòng 2 <b>giống hệt nhau</b> ⇒ $\det=0$. Chiều ngược lại do công thức tích.</div><div class="box sum"><span class="lbl">Đáp số ý b)</span>$V(a,b,c)=(b-a)(c-a)(c-b)$; bằng $0$ khi và chỉ khi $a,b,c$ không đôi một khác nhau.</div>`,
            say: "Giải thích bằng định thức: nếu b bằng a thì dòng một và dòng hai của định thức giống hệt nhau, nên định thức bằng không theo hệ quả hai. Tương tự với hai cặp còn lại. Chiều ngược lại, tức nếu định thức bằng không thì có hai số bằng nhau, nhờ công thức tích. Tóm lại ý b có đáp số: tích ba thừa số, và bằng không khi và chỉ khi a, b, c không đôi một khác nhau." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Khử Gauss rồi đưa thừa số ra", title: "Không cần nhớ công thức (≈ 4 phút)", scenes: [
        { title: "Ý a) — cấp 4, từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lấy mỗi dòng 2, 3, 4 trừ dòng 1; khai triển theo cột 1; đưa thừa số chung ra khỏi các dòng của định thức cấp 3.</div>`,
            say: "Cách hai, dành cho khi em quên công thức. Em hãy dừng video và thử làm theo cách này: lấy dòng hai, dòng ba, dòng bốn lần lượt trừ đi dòng một; khai triển định thức theo cột một; rồi đưa các thừa số chung ra khỏi từng dòng của định thức cấp ba còn lại. Kết quả phải ra mười hai như cách một.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D_i\to D_i-D_1$ ($i=2,3,4$): định thức không đổi.</span></div>$$\begin{vmatrix}1&1&1&1\\0&1&3&7\\0&2&8&26\\0&3&15&63\end{vmatrix}$$`,
            say: "Bước một. Trừ dòng một cho mỗi dòng còn lại. Dòng hai: một trừ một bằng không, hai trừ một bằng một, bốn trừ một bằng ba, tám trừ một bằng bảy. Dòng ba: không, hai, tám, hai mươi sáu, vì ba trừ một là hai, chín trừ một là tám, hai mươi bảy trừ một là hai mươi sáu. Dòng bốn: không, ba, mười lăm, sáu mươi ba. Phép cộng bội dòng không đổi định thức." },
          { html: R`<div class="step"><b class="n">B2</b><span>Khai triển cột 1: chỉ còn ô $(1,1)=1$, dấu $+$.</span></div>$$\det=\begin{vmatrix}1&3&7\\2&8&26\\3&15&63\end{vmatrix}$$`,
            say: "Bước hai. Cột một bây giờ chỉ còn một phần tử khác không, là số một ở dòng một. Khai triển theo cột một với dấu cộng, ta được định thức cấp ba, bỏ dòng một và cột một: dòng một là một, ba, bảy; dòng hai là hai, tám, hai mươi sáu; dòng ba là ba, mười lăm, sáu mươi ba." },
          { html: R`<div class="step"><b class="n">B3</b><span>(D2): đưa $2$ ra khỏi dòng 2, đưa $3$ ra khỏi dòng 3.</span></div>$$=2\cdot3\begin{vmatrix}1&3&7\\1&4&13\\1&5&21\end{vmatrix}$$`,
            say: "Bước ba. Dòng hai là hai, tám, hai mươi sáu: cả ba số đều chia hết cho hai, đưa hai ra ngoài còn một, bốn, mười ba. Dòng ba là ba, mười lăm, sáu mươi ba: đều chia hết cho ba, đưa ba ra ngoài còn một, năm, hai mươi mốt. Hai nhân ba bằng sáu đứng ngoài. Em để ý cột một lại toàn số một, gần giống Vandermonde." },
          { html: R`<div class="step"><b class="n">B4</b><span>$D_2-D_1$, $D_3-D_1$:</span></div>$$=6\begin{vmatrix}1&3&7\\0&1&6\\0&2&14\end{vmatrix}=6\cdot(1\cdot14-6\cdot2)$$`,
            say: "Bước bốn. Lại trừ dòng một cho dòng hai và dòng ba. Dòng hai: không, bốn trừ ba bằng một, mười ba trừ bảy bằng sáu. Dòng ba: không, năm trừ ba bằng hai, hai mươi mốt trừ bảy bằng mười bốn. Khai triển cột một, còn định thức cấp hai: một nhân mười bốn trừ sáu nhân hai. Mười bốn trừ mười hai bằng hai." },
          { html: R`$$=6\cdot2=12$$<div class="box sum"><span class="lbl">Đáp số ý a)</span>$12$ — trùng Cách 1</div>`,
            say: "Vậy định thức bằng sáu nhân hai bằng mười hai, đúng như cách một. Cách hai mất khoảng bốn phút, lâu hơn nhiều. Nhưng nó có ưu điểm lớn: em không cần nhớ công thức, chỉ dùng các phép biến đổi quen thuộc. Và nhờ đưa thừa số ra ngoài, các số trong định thức cấp ba nhỏ hơn, bớt nguy cơ nhầm." }
        ]},
        { title: "Ý b) — cấp 3 với chữ", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B1</b><span>$D_2-D_1$, $D_3-D_1$ rồi khai triển cột 1:</span></div>$$\det=\begin{vmatrix}b-a&b^2-a^2\\c-a&c^2-a^2\end{vmatrix}$$`,
            say: "Làm tương tự cho ý b. Trừ dòng một cho dòng hai và dòng ba. Dòng hai thành: không, b trừ a, b bình phương trừ a bình phương. Dòng ba thành: không, c trừ a, c bình phương trừ a bình phương. Khai triển theo cột một, ta được định thức cấp hai, với dòng một là b trừ a và b bình phương trừ a bình phương, dòng hai là c trừ a và c bình phương trừ a bình phương." },
          { html: R`<div class="callout">$b^2-a^2=(b-a)(b+a)$, $c^2-a^2=(c-a)(c+a)$ ⇒ đưa $(b-a)$ khỏi dòng 1, $(c-a)$ khỏi dòng 2.</div>$$=(b-a)(c-a)\begin{vmatrix}1&b+a\\1&c+a\end{vmatrix}$$`,
            say: "Bây giờ dùng hằng đẳng thức hiệu hai bình phương: b bình phương trừ a bình phương bằng b trừ a nhân b cộng a. Tương tự c bình phương trừ a bình phương bằng c trừ a nhân c cộng a. Vậy dòng một có thừa số chung b trừ a, dòng hai có thừa số chung c trừ a. Đưa hai thừa số này ra ngoài, còn định thức cấp hai là một, b cộng a, một, c cộng a." },
          { html: R`$$\begin{vmatrix}1&b+a\\1&c+a\end{vmatrix}=(c+a)-(b+a)=c-b$$<div class="box sum"><span class="lbl">Đáp số ý b)</span>$(b-a)(c-a)(c-b)$ ✔</div>`,
            say: "Định thức cấp hai còn lại bằng một nhân c cộng a, trừ b cộng a nhân một, bằng c trừ b. Vậy định thức ban đầu bằng b trừ a, nhân c trừ a, nhân c trừ b, đúng khớp công thức. Cách hai còn là cách chứng minh công thức Vandermonde cấp ba, và nó cho thấy thừa số cuối là c trừ b chứ không phải b trừ c." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Lập luận đa thức", title: "Chứng minh công thức, dùng nghiệm của đa thức (≈ 3 phút)", scenes: [
        { title: "Coi c là biến, tìm hai nghiệm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Coi $a,b$ cố định, $c$ là biến: $P(c)=V(a,b,c)$. Hỏi $P$ có bậc mấy? Tìm hai nghiệm của $P$ và hệ số của $c^2$.</div>`,
            say: "Cách ba, một cách rất đẹp, đặc biệt khi đề yêu cầu chứng minh công thức. Em hãy dừng video và thử làm: coi a, b là hai số cố định, còn c là biến, đặt P của c bằng định thức Vandermonde của a, b, c. Hỏi P là đa thức bậc mấy theo c; tìm hai nghiệm của P; và tìm hệ số của c bình phương.", wait: 60 },
          { html: R`<div class="callout">Khai triển theo <b>dòng 3</b> $(1,c,c^2)$: $P(c)=\alpha+\beta c+\gamma c^2$, với $\alpha,\beta,\gamma$ chỉ phụ thuộc $a,b$ ⇒ $P$ là đa thức bậc $\le2$ theo $c$.</div>`,
            say: "Bước một. Khai triển định thức theo dòng ba, là dòng một, c, c bình phương. Mỗi số hạng là một phần tử của dòng ba nhân với định thức con chỉ chứa a và b. Vậy P của c bằng anpha cộng bê ta nhân c cộng gama nhân c bình phương, với anpha, bê ta, gama chỉ phụ thuộc a và b. Do đó P là đa thức theo c, bậc không quá hai." },
          { html: R`<div class="step"><b class="n">B2</b><span>$c=a$ ⇒ dòng 3 $=$ dòng 1 ⇒ $P(a)=0$.</span></div><div class="step"><b class="n">B3</b><span>$c=b$ ⇒ dòng 3 $=$ dòng 2 ⇒ $P(b)=0$.</span></div>`,
            say: "Bước hai. Thay c bằng a: dòng ba trở thành một, a, a bình phương, giống hệt dòng một. Hai dòng bằng nhau nên định thức bằng không, vậy P của a bằng không. Bước ba. Thay c bằng b: dòng ba giống hệt dòng hai, nên P của b bằng không. Vậy a và b là hai nghiệm của đa thức P." },
          { html: R`<div class="step"><b class="n">B4</b><span>Hệ số của $c^2$ = phần phụ đại số của ô $(3,3)$ (dấu $+$):</span></div>$$\gamma=\begin{vmatrix}1&a\\1&b\end{vmatrix}=b-a$$`,
            say: "Bước bốn. Hệ số của c bình phương là gama, tức phần tử c bình phương ở ô ba ba nhân với định thức con bỏ dòng ba cột ba. Dấu của ô ba ba là cộng, vì ba cộng ba bằng sáu là số chẵn. Định thức con là một, a, một, b, bằng b trừ a. Vậy hệ số của c bình phương bằng b trừ a." },
          { html: R`<div class="callout">Nếu $a\neq b$: $P$ bậc 2, hai nghiệm khác nhau $a,b$ ⇒ $P(c)=(b-a)(c-a)(c-b)$.<br>Nếu $a=b$: hai dòng đầu bằng nhau ⇒ $P\equiv0$, công thức cũng cho $0$ ✔.</div><div class="box sum"><span class="lbl">Đáp số ý b)</span>$(b-a)(c-a)(c-b)$</div>`,
            say: "Kết luận. Nếu a khác b, thì P là đa thức bậc hai, có hai nghiệm khác nhau là a và b, và hệ số cao nhất là b trừ a, nên P của c bằng b trừ a nhân c trừ a nhân c trừ b. Nếu a bằng b thì hai dòng đầu bằng nhau, định thức bằng không với mọi c, và công thức cũng cho không. Vậy công thức đúng trong mọi trường hợp." }
        ]},
        { title: "Áp dụng cho cấp 4 — kiểm lại 12", kind: "practice", steps: [
          { html: R`<div class="callout">Cấp 4: $P(x)=V(1,2,3,x)$ bậc $\le3$ theo $x$; $P(1)=P(2)=P(3)=0$; hệ số $x^3$ là $V(1,2,3)=2$.</div>$$P(x)=2(x-1)(x-2)(x-3)\ \Rightarrow\ P(4)=2\cdot3\cdot2\cdot1=12$$`,
            say: "Cùng lập luận áp dụng cho cấp bốn, rất nhanh. Đặt P của x là định thức Vandermonde của một, hai, ba, x. P là đa thức bậc không quá ba theo x, có ba nghiệm là một, hai, ba vì khi đó có hai dòng bằng nhau. Hệ số của x lập phương là định thức Vandermonde của một, hai, ba, bằng hai. Vậy P của x bằng hai nhân x trừ một, x trừ hai, x trừ ba. Thay x bằng bốn: hai nhân ba nhân hai nhân một bằng mười hai. Khớp đáp số." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Sarrus (chỉ cho cấp 3)", title: "Khai triển rồi phân tích nhân tử (≈ 4 phút)", scenes: [
        { title: "Sarrus cho ý b)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết 3 tích xuôi và 3 tích ngược của định thức cấp 3 ở ý b), rồi phân tích tổng thu được thành nhân tử.</div>`,
            say: "Cách bốn, dùng quy tắc Sarrus, chỉ áp dụng được cho định thức cấp ba, tức ý b; định thức cấp bốn thì không dùng được Sarrus. Em hãy dừng video và thử làm theo cách này: viết ba tích đường chéo xuôi, ba tích đường chéo ngược, lấy hiệu; rồi phân tích kết quả thành nhân tử. Thầy cảnh báo trước: bước phân tích rất dễ sai.", wait: 60 },
          { html: R`$$+:\ bc^2+ab^2+a^2c$$ $$-:\ a^2b+b^2c+ac^2$$`,
            say: "Ba tích xuôi: một nhân b nhân c bình phương, bằng b c bình phương. Rồi a nhân b bình phương nhân một, bằng a b bình phương. Rồi a bình phương nhân một nhân c, bằng a bình phương c. Ba tích ngược: a bình phương nhân b nhân một, bằng a bình phương b. Rồi một nhân b bình phương nhân c, bằng b bình phương c. Rồi a nhân một nhân c bình phương, bằng a c bình phương." },
          { html: R`<div class="callout">Nhóm theo lũy thừa của $c$:<br>$c^2(b-a)$ ; $\ -c(b^2-a^2)$ ; $\ ab(b-a)$.</div>$$=(b-a)\big[c^2-(a+b)c+ab\big]$$`,
            say: "Bây giờ phân tích, và mẹo là nhóm theo lũy thừa của c. Các số hạng chứa c bình phương: b c bình phương trừ a c bình phương bằng c bình phương nhân b trừ a. Các số hạng chứa c: a bình phương c trừ b bình phương c bằng trừ c nhân b bình phương trừ a bình phương. Số hạng không có c: a b bình phương trừ a bình phương b bằng a b nhân b trừ a. Đưa b trừ a làm thừa số chung." },
          { html: R`$$c^2-(a+b)c+ab=(c-a)(c-b)$$<div class="box sum"><span class="lbl">Đáp số ý b)</span>$(b-a)(c-a)(c-b)$ ✔</div>`,
            say: "Tam thức trong ngoặc là c bình phương trừ a cộng b nhân c cộng a b. Hai số có tổng là a cộng b và tích là a b chính là a và b, nên nó bằng c trừ a nhân c trừ b. Vậy kết quả là b trừ a, nhân c trừ a, nhân c trừ b, khớp với các cách trước. Cách này chạy được nhưng dài, và dễ sai dấu khi nhóm, nên không phải lựa chọn tốt." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Công thức Vandermonde</td><td>Ch. V §2.2</td><td>≈ 1 phút</td><td>mặc định</td></tr><tr><td>2. Khử Gauss</td><td>Ch. V §3.1</td><td>≈ 4 phút</td><td>quên công thức</td></tr><tr><td>3. Lập luận đa thức</td><td>Ch. V, Ch. 0 §3.5</td><td>≈ 3 phút</td><td>đề yêu cầu chứng minh</td></tr><tr><td>4. Sarrus</td><td>Ch. V 1.5a</td><td>≈ 4 phút</td><td>chỉ cấp 3, dễ sai</td></tr></table>`,
            say: "Bảng so sánh. Cách một, công thức Vandermonde của mục hai chấm hai, khoảng một phút, là cách mặc định. Cách hai, khử Gauss và đưa thừa số ra ngoài, khoảng bốn phút, dùng khi em quên công thức. Cách ba, lập luận đa thức với kiến thức chương không, khoảng ba phút, dùng khi đề yêu cầu chứng minh công thức. Cách bốn, Sarrus, khoảng bốn phút, chỉ dùng cho cấp ba và dễ sai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Thấy dòng $1,t,t^2,\dots$ ⇒ <b>Cách 1</b>, viết đủ các thừa số theo thứ tự “sau trừ trước”. Đề yêu cầu chứng minh ⇒ Cách 3.</div>`,
            say: "Cho bài này, nhanh nhất là cách một. Em thấy các dòng là một, t, t bình phương, thì dùng ngay công thức Vandermonde, viết đủ các thừa số theo thứ tự số sau trừ số trước. Cả hai ý a và b chỉ mất khoảng hai phút. Nếu đề yêu cầu chứng minh công thức thay vì tính, thì dùng cách ba, hoặc cách hai nếu em quen khử Gauss hơn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Các dòng (cột) là lũy thừa liên tiếp ⇒ Vandermonde.<br>② Số thừa số $=\binom n2$ — đếm lại.<br>③ Không nhớ công thức ⇒ Cách 2; chứng minh ⇒ Cách 3.<br>④ Luôn kiểm bằng giá trị số nhỏ.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: các dòng hoặc các cột là lũy thừa liên tiếp thì nghĩ ngay Vandermonde. Hai: số thừa số bằng tổ hợp chập hai của n, hãy đếm lại để không sót. Ba: nếu không nhớ công thức thì khử Gauss; nếu đề yêu cầu chứng minh thì lập luận đa thức. Bốn: luôn kiểm bằng một giá trị số nhỏ, như thầy sẽ chỉ ở phần sau." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Điều kiện bằng 0</span>$V=0\iff$ hai trong các $x_i$ <b>bằng nhau</b> (hai dòng trùng). Nhìn đề là biết định thức có bằng $0$ hay không, không cần tính.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Định thức Vandermonde bằng không khi và chỉ khi có hai số x i bằng nhau, vì khi đó hai dòng giống hệt nhau. Vậy chỉ cần nhìn các số t là biết định thức có bằng không hay không. Ví dụ nếu đề cho các số t là một, hai, hai, bốn thì em kết luận bằng không ngay, không cần tính gì cả." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây — ý b)</span>Cho $(a,b,c)=(0,1,2)$:<br>$\begin{vmatrix}1&0&0\\1&1&1\\1&2&4\end{vmatrix}=4-2=2$<br>Công thức: $(1-0)(2-0)(2-1)=2$ ✔</div>`,
            say: "Thử lại trong hai mươi giây cho ý b. Chọn a, b, c bằng không, một, hai. Định thức có dòng một là một, không, không, nên khai triển ra bằng định thức con một, một, hai, bốn, tức bốn trừ hai bằng hai. Công thức cho một trừ không, nhân hai trừ không, nhân hai trừ một, bằng một nhân hai nhân một bằng hai. Hai kết quả khớp nhau, em yên tâm về dấu và thứ tự thừa số." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại ý a) bằng đệ quy</span>$V(1,2,3,4)=V(1,2,3)\cdot(4-1)(4-2)(4-3)=2\cdot6=12$ ✔</div>`,
            say: "Thử lại ý a bằng một mẹo đệ quy. Định thức Vandermonde của một, hai, ba, bốn bằng định thức Vandermonde của một, hai, ba, nhân với ba thừa số mới có số bốn: bốn trừ một, bốn trừ hai, bốn trừ ba. Định thức của một, hai, ba bằng hai trừ một, nhân ba trừ một, nhân ba trừ hai, bằng một nhân hai nhân một, bằng hai. Còn ba thừa số mới nhân lại bằng ba, hai, một, tức sáu. Hai nhân sáu bằng mười hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — sai dấu thừa số cuối</span>Giáo trình in nhầm $(y-z)$; đúng là $(z-y)$. Luôn viết “số sau trừ số trước”; sai dấu là sai đáp số.</div>`,
            say: "Bẫy thứ nhất, liên quan đến lỗi in của giáo trình. Thừa số cuối của định thức cấp ba phải là z trừ y, không phải y trừ z. Em cứ nhớ nguyên tắc số đứng sau trừ số đứng trước, và áp dụng nhất quán cho mọi cặp, thì sẽ không bao giờ sai dấu. Nếu em đối chiếu với trang sáu mươi tám của giáo trình và thấy khác, đó là lỗi in, không phải em sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — thứ tự dòng, thiếu thừa số</span>• Đổi chỗ hai dòng ⇒ định thức <b>đổi dấu</b> — công thức chỉ đúng khi dòng xếp theo $t_0,t_1,\dots$.<br>• Cấp $n$ có $\binom n2$ thừa số: cấp 4 có 6 — đếm lại.</div>`,
            say: "Bẫy thứ hai. Công thức Vandermonde chỉ đúng khi các dòng được xếp theo thứ tự của các số t. Nếu đề cho các dòng theo thứ tự khác, đổi chỗ hai dòng thì định thức đổi dấu, em phải đếm số lần đổi. Và hãy đếm số thừa số: cấp bốn có sáu thừa số, cấp ba có ba. Thiếu một thừa số là sai kết quả, nên đếm lại bằng tổ hợp chập hai của n." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$V(1,2,3,4)=12$<br>$V(a,b,c)=(b-a)(c-a)(c-b)$, bằng $0\iff$ có hai số trong $a,b,c$ bằng nhau.</div><div class="callout">Công thức: $V(x_0,\dots,x_n)=\prod_{i\lt j}(x_j-x_i)$ — <b>sau trừ trước</b>.</div>`,
            say: "Tóm tắt bài bổ sung hai. Đáp số: định thức cấp bốn bằng mười hai; định thức cấp ba bằng b trừ a, nhân c trừ a, nhân c trừ b, và bằng không khi và chỉ khi trong ba số a, b, c có hai số bằng nhau. Công thức tổng quát là tích, theo mọi cặp, của số sau trừ số trước. Nhớ lưu ý: giáo trình in nhầm thừa số cuối, đúng phải là z trừ y." },
          { html: R`<div class="callout">🎯 Đề thi: thấy lũy thừa liên tiếp ⇒ Vandermonde, đếm đủ $\binom n2$ thừa số, kiểm bằng số nhỏ. Quên công thức ⇒ khử Gauss; cần chứng minh ⇒ lập luận đa thức.</div>`,
            say: "Chiến lược thi. Thấy các dòng hoặc cột là lũy thừa liên tiếp, thì dùng công thức Vandermonde, viết đủ các thừa số, sau trừ trước, rồi kiểm bằng một giá trị số nhỏ. Nếu quên công thức thì khử Gauss: trừ dòng một, đưa thừa số ra. Nếu đề yêu cầu chứng minh thì lập luận bằng đa thức, coi một biến là ẩn và tìm các nghiệm. Hẹn gặp lại em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
