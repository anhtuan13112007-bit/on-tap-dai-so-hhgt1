/* Video giải bài — Chương 3, e7: Bài 7 — Giáo trình (x có là tổ hợp tuyến tính của a, b?) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e7"] = {
    id: "g-e7", title: "Bài 7 — vector x có là tổ hợp tuyến tính của a và b? ba cách và cách thử lại", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 7 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $\mathbb R^3$ cho $a=(1,1,0)$, $b=(0,1,1)$, $x=(2,6,4)$. $x$ có là tổ hợp tuyến tính của $a,b$ không?</div>`,
            say: "Chào em. Đây là video của bài bảy chương ba. Đề cho ba vector trong không gian R ba. Vector a bằng một, một, không. Vector b bằng không, một, một. Vector x bằng hai, sáu, bốn. Câu hỏi: x có phải là tổ hợp tuyến tính của a và b hay không. Bài ngắn, nhưng giải được bằng ba cách ở ba chương khác nhau, nên thầy sẽ làm thật chậm cả ba." },
          { html: R`<div class="chips"><span class="chip c1">Không gian: $\mathbb R^3$</span><span class="chip c2">Cho: $a$, $b$, $x$</span><span class="chip c3">Hỏi: $\exists\,\alpha,\beta:\ x=\alpha a+\beta b$ ?</span></div><div class="callout">“$x$ là tổ hợp tuyến tính của $a,b$” $\iff$ <b>tồn tại</b> hai số $\alpha,\beta$ để $x=\alpha a+\beta b$.</div>`,
            say: "Thầy gạch chân câu hỏi cho đúng ngôn ngữ toán. X là tổ hợp tuyến tính của a và b nghĩa là tồn tại hai số anpha, bêta sao cho x bằng anpha nhân a cộng bêta nhân b. Chữ quan trọng là tồn tại. Nếu tìm được cặp số thì trả lời có, kèm luôn hệ số. Nếu chứng minh được không có cặp số nào thì trả lời không." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 3: biểu diễn tuyến tính</span><span class="chip c2">$x\in L(a,b)$ ?</span></div><div class="box ex"><span class="lbl">Dấu hiệu nhận ra</span>Đề hỏi “có là tổ hợp tuyến tính của …” hoặc “có thuộc $L(\dots)$” hoặc “biểu diễn $x$ qua …”.</div>`,
            say: "Nhận diện. Bài này thuộc dạng ba: biểu diễn tuyến tính. Dấu hiệu rất rõ: đề hỏi có là tổ hợp tuyến tính của một số vector cho trước. Nói cách khác, hỏi x có thuộc không gian sinh L của a, b hay không. Mỗi lần thấy cụm từ này, em nghĩ ngay đến việc viết x bằng anpha a cộng bêta b." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: so sánh tọa độ — Ch. III §2.1</span><span class="chip c2">Cách 2: ma trận mở rộng — Ch. II</span><span class="chip c3">Cách 3: tích hỗn hợp — Ch. I, V</span></div>`,
            say: "Có ba cách. Cách một: so sánh từng tọa độ, chỉ cần kiến thức mục hai chấm một của chính chương ba. Cách hai: lập ma trận mở rộng rồi khử Gauss, dùng chương hai với định lý Kronecker Capelli. Cách ba: dùng tích có hướng, tích hỗn hợp của chương một, hay định thức của chương năm. Ta sẽ làm trọn cả ba cho đến đáp số." },
          { html: R`<div class="box warn"><span class="lbl">Nhìn trước đề, 5 giây</span>$a=(1,1,0)$: tọa độ 3 bằng $0$. $b=(0,1,1)$: tọa độ 1 bằng $0$. Vậy tọa độ 1 của $x$ chỉ đến từ $a$, tọa độ 3 chỉ đến từ $b$.</div>`,
            say: "Trước khi giải, thầy dạy em nhìn đề năm giây. Vector a có tọa độ thứ ba bằng không, vector b có tọa độ thứ nhất bằng không. Nghĩa là tọa độ thứ nhất của tổ hợp chỉ do a góp, tọa độ thứ ba chỉ do b góp. Hai tọa độ này mỗi cái chứa một ẩn duy nhất, giải được ngay. Đây chính là lý do cách một nhanh nhất ở bài này." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Ba công cụ cho ba cách", scenes: [
        { title: "Tổ hợp tuyến tính, Kronecker–Capelli, tích hỗn hợp", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.1 — tổ hợp tuyến tính</span>$x$ là tổ hợp tuyến tính của $a_1,\dots,a_m$ nếu $x=\alpha_1a_1+\cdots+\alpha_ma_m$ với $\alpha_i\in K$. So sánh từng tọa độ hai vế ⇒ <b>hệ phương trình</b> ẩn $\alpha_i$.</div>`,
            say: "Công cụ thứ nhất, chương ba, mục hai chấm một. Vector x là tổ hợp tuyến tính của a một đến a m nếu x bằng tổng các anpha i nhân a i. Hai vector bằng nhau khi các tọa độ tương ứng bằng nhau. Vì vậy một đẳng thức vector trong R ba biến thành ba phương trình số, với ẩn là các hệ số anpha. Đây là toàn bộ nền tảng của cách một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.9, §3.6 — Kronecker–Capelli</span>Hệ $Ax=y$ có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A\mid y)$. Có nghiệm duy nhất $\iff$ hạng đó bằng số ẩn.</div><div class="callout">Ở đây $A=(a\ b)$ xếp theo <b>cột</b>, $y=x$.</div>`,
            say: "Công cụ thứ hai, chương hai, định lý Kronecker Capelli. Hệ A x bằng y có nghiệm khi và chỉ khi hạng của ma trận hệ số A bằng hạng của ma trận mở rộng A gạch y. Hạng này bằng số ẩn thì nghiệm duy nhất. Lưu ý then chốt: khi giải biểu diễn, các vector a và b xếp thành cột của ma trận hệ số. Cột, không phải dòng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6–3.7 · Ch. V §1.5 — đồng phẳng</span>$a,b$ không cùng phương: $x\in L(a,b)\iff a,b,x$ đồng phẳng $\iff(a\times b)\cdot x=0\iff\det(a,b,x)=0$.</div>`,
            say: "Công cụ thứ ba, chương một, mục ba chấm sáu và ba chấm bảy, kết hợp định thức chương năm. Nếu a và b không cùng phương thì không gian sinh của chúng là một mặt phẳng đi qua gốc. Vector x nằm trong mặt phẳng ấy khi ba vector a, b, x đồng phẳng, tức là tích hỗn hợp bằng không. Tích hỗn hợp chính là định thức ba nhân ba, và cũng bằng tích có hướng a nhân b rồi nhân vô hướng với x." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý</span>Cách 3 chỉ trả lời <b>có / không</b>. Muốn biết hệ số $\alpha,\beta$ vẫn phải giải hệ như Cách 1 hoặc Cách 2.</div>`,
            say: "Một lưu ý quan trọng về cách ba. Nó chỉ cho câu trả lời có hoặc không, giống như một cái máy báo đèn xanh đèn đỏ. Nếu đề yêu cầu tìm hệ số thì vẫn phải giải hệ như cách một hoặc cách hai. Đề bài này chỉ hỏi có là tổ hợp hay không, nhưng thầy vẫn sẽ tìm hệ số vì đó là cách thử lại chắc chắn nhất." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — So sánh từng tọa độ", title: "Ch. III §2.1 · hệ 3 phương trình, 2 ẩn (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $x=\alpha a+\beta b$, tính vế phải theo $\alpha,\beta$, so sánh từng tọa độ và <b>thử</b> bằng phương trình chưa dùng.</div>`,
            say: "Cách một, so sánh từng tọa độ. Em hãy dừng video và thử làm theo cách này trước. Viết x bằng anpha a cộng bêta b, tính vế phải thành một bộ ba số theo anpha và bêta, rồi so sánh với hai, sáu, bốn. Dùng hai tọa độ để tìm anpha, bêta, tọa độ còn lại để thử. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $x=\alpha a+\beta b$ với $\alpha,\beta\in\mathbb R$.</span></div>$$(2,6,4)=\alpha(1,1,0)+\beta(0,1,1)$$`,
            say: "Bước một. Giả sử x là tổ hợp tuyến tính, nghĩa là có hai số thực anpha, bêta sao cho x bằng anpha nhân a cộng bêta nhân b. Viết ra bằng tọa độ: hai, sáu, bốn bằng anpha nhân một, một, không, cộng bêta nhân không, một, một. Đây là điểm xuất phát, theo mục hai chấm một." },
          { html: R`<div class="step"><b class="n">2</b><span>Nhân số vào từng vector rồi cộng tọa độ tương ứng.</span></div>$$\alpha a+\beta b=(\alpha,\ \alpha+\beta,\ \beta)$$`,
            say: "Bước hai. Tính vế phải. Anpha nhân a bằng anpha, anpha, không. Bêta nhân b bằng không, bêta, bêta. Cộng từng tọa độ: tọa độ thứ nhất là anpha cộng không, bằng anpha. Tọa độ thứ hai là anpha cộng bêta. Tọa độ thứ ba là không cộng bêta, bằng bêta. Vậy vế phải là anpha, anpha cộng bêta, bêta." },
          { html: R`<div class="step"><b class="n">3</b><span>Hai vector bằng nhau $\iff$ ba tọa độ bằng nhau:</span></div>$$\begin{cases}\alpha=2\\ \alpha+\beta=6\\ \beta=4\end{cases}$$`,
            say: "Bước ba. Hai vector bằng nhau khi từng tọa độ bằng nhau. Ta được hệ ba phương trình hai ẩn. Phương trình một: anpha bằng hai. Phương trình hai: anpha cộng bêta bằng sáu. Phương trình ba: bêta bằng bốn. Hệ có nhiều phương trình hơn ẩn, nên chưa chắc có nghiệm. Đây là chỗ cần cẩn thận." },
          { html: R`<div class="step"><b class="n">4</b><span>Phương trình 1 và 3 mỗi cái chỉ có một ẩn ⇒ đọc ngay: $\alpha=2$, $\beta=4$.</span></div>`,
            say: "Bước bốn. Phương trình một và phương trình ba, mỗi cái chỉ chứa một ẩn, nên đọc được ngay. Anpha bằng hai, bêta bằng bốn. Giờ ta có một ứng viên là cặp hai và bốn. Nhưng mới dùng hai phương trình, còn phương trình thứ hai chưa dùng đến, nên chưa được kết luận gì cả." },
          { html: R`<div class="step"><b class="n">5</b><span><b>Thử</b> vào phương trình 2: $\alpha+\beta=2+4=6$ ✔</span></div><div class="callout">Phương trình 2 đúng ⇒ hệ có nghiệm ⇒ $x$ <b>là</b> tổ hợp tuyến tính.</div>`,
            say: "Bước năm, bước quyết định. Thử cặp hai và bốn vào phương trình thứ hai: anpha cộng bêta bằng hai cộng bốn bằng sáu, đúng bằng vế phải. Cả ba phương trình đều thỏa mãn, nên hệ có nghiệm. Nếu phương trình này sai, chẳng hạn ra bảy, thì hệ vô nghiệm và đáp án là không. Đây là bước không được bỏ." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$x=2a+4b$, nên $x$ <b>là</b> tổ hợp tuyến tính của $a,b$ (hay $x\in L(a,b)$).</div>`,
            say: "Kết luận cách một. Vector x bằng hai a cộng bốn b, nên x là tổ hợp tuyến tính của a và b, hay x thuộc L của a, b. Đáp số có kèm hệ số hai và bốn. Cách này mất khoảng một phút, không cần ma trận, không cần định thức, chỉ cần so sánh tọa độ." },
          { html: R`<div class="step"><b class="n">6</b><span>Thử lại bằng vector: $2a=(2,2,0)$, $4b=(0,4,4)$.</span></div>$$2a+4b=(2,6,4)=x\ \checkmark$$`,
            say: "Thử lại bằng chính vector, mất mười giây. Hai nhân a bằng hai, hai, không. Bốn nhân b bằng không, bốn, bốn. Cộng từng tọa độ: hai cộng không bằng hai, hai cộng bốn bằng sáu, không cộng bốn bằng bốn. Ra đúng hai, sáu, bốn, chính là x. Em nên tập thói quen thử lại như vậy ở mọi bài biểu diễn." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ma trận mở rộng và Kronecker–Capelli", title: "Ch. II §2.9, §3.6 · các vector xếp CỘT (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập ma trận mở rộng $(a\ b\mid x)$ với $a,b$ là <b>cột</b>; khử Gauss; so sánh hạng hai ma trận.</div>`,
            say: "Cách hai, ma trận mở rộng và Kronecker Capelli. Em hãy dừng video và thử làm theo cách này trước. Xếp a và b thành hai cột, thêm cột x ở bên phải sau một vạch, rồi khử Gauss bằng các phép biến đổi dòng. Cuối cùng so sánh hạng của ma trận hệ số và ma trận mở rộng. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Hệ $\alpha a+\beta b=x$ có ma trận mở rộng (cột 1 $=a$, cột 2 $=b$, cột 3 $=x$):</span></div>$$\left(\begin{array}{rr|r}1&0&2\\1&1&6\\0&1&4\end{array}\right)$$`,
            say: "Bước một. Hệ anpha a cộng bêta b bằng x tương ứng với ma trận mở rộng này. Cột một là a: một, một, không. Cột hai là b: không, một, một. Sau vạch là cột x: hai, sáu, bốn. Chú ý: các vector xếp thành cột, vì mỗi hàng của ma trận chính là một phương trình theo từng tọa độ. Xếp nhầm thành dòng là lỗi hay gặp nhất." },
          { html: R`<div class="step"><b class="n">2</b><span>Khử cột 1: $D_2\to D_2-D_1$.</span></div>$$\left(\begin{array}{rr|r}1&0&2\\0&1&4\\0&1&4\end{array}\right)$$`,
            say: "Bước hai. Khử phần tử ở dòng hai, cột một: lấy dòng hai trừ dòng một. Dòng hai mới: một trừ một bằng không, một trừ không bằng một, sáu trừ hai bằng bốn. Dòng một và dòng ba giữ nguyên. Ta được không, một, bốn ở dòng hai. Phần tử đầu cột một đã bằng không như mong muốn." },
          { html: R`<div class="step"><b class="n">3</b><span>Khử cột 2: $D_3\to D_3-D_2$.</span></div>$$\left(\begin{array}{rr|r}1&0&2\\0&1&4\\0&0&0\end{array}\right)$$`,
            say: "Bước ba. Lấy dòng ba trừ dòng hai. Không trừ không bằng không. Một trừ một bằng không. Bốn trừ bốn bằng không. Dòng ba thành toàn số không, kể cả sau vạch. Đây là dấu hiệu tốt: dòng không hoàn toàn nghĩa là phương trình thứ ba chỉ là hệ quả của hai phương trình đầu, không gây mâu thuẫn." },
          { html: R`<div class="box thm"><span class="lbl">Kronecker–Capelli</span>$\operatorname{rank}(a\ b)=2$ và $\operatorname{rank}(a\ b\mid x)=2$ ⇒ <b>có nghiệm</b>; bằng số ẩn $(=2)$ ⇒ nghiệm <b>duy nhất</b>.</div>`,
            say: "Tiếp theo, kết luận theo Kronecker Capelli. Phần ma trận hệ số có hai dòng khác không, nên hạng bằng hai. Ma trận mở rộng cũng có hai dòng khác không, nên hạng cũng bằng hai. Hai hạng bằng nhau thì hệ có nghiệm. Hạng này bằng số ẩn là hai, nên nghiệm duy nhất. Vậy x là tổ hợp tuyến tính của a và b, và cách biểu diễn là duy nhất." },
          { html: R`<div class="step"><b class="n">4</b><span>Đọc nghiệm từ hai dòng đầu:</span></div>$$\alpha=2,\qquad\beta=4$$`,
            say: "Bước bốn, đọc nghiệm. Dòng một cho anpha bằng hai. Dòng hai cho bêta bằng bốn. Vậy x bằng hai a cộng bốn b, khớp hoàn toàn với cách một. Hai cách độc lập cho cùng một đáp số, đó là một cách thử lại rất tốt nếu em còn thời gian trong phòng thi." },
          { html: R`<div class="callout">Cách 2 ≈ 2 phút: chậm hơn Cách 1, nhưng <b>chạy được</b> cho mọi số vector và mọi $K^n$, kể cả khi số xấu.</div>`,
            say: "Nhận xét cách hai. Mất khoảng hai phút, chậm hơn cách một. Nhưng điểm mạnh là nó là thuật toán, chạy được cho bao nhiêu vector và bao nhiêu chiều cũng được, kể cả khi các số xấu và không nhìn ra tọa độ nào chỉ chứa một ẩn. Còn cách một dựa vào may mắn của đề: mỗi tọa độ có nhiều số không." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tích có hướng, tích hỗn hợp", title: "Ch. I §3.6–3.7 · Ch. V §1.5 · x đồng phẳng với a, b? (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $a\times b$, rồi tích vô hướng $(a\times b)\cdot x$. Bằng 0 hay khác 0?</div>`,
            say: "Cách ba, hình học. Em hãy dừng video và thử làm theo cách này trước. Tính tích có hướng a nhân b bằng công thức ba thành phần, rồi tính tích vô hướng của kết quả với x. Nếu bằng không thì ba vector đồng phẳng, nếu khác không thì không. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$a=(1,1,0)$ và $b=(0,1,1)$ <b>không cùng phương</b> (không tỉ lệ) ⇒ $L(a,b)$ là một mặt phẳng qua gốc.</span></div>`,
            say: "Bước một. Kiểm tra a và b không cùng phương. Tọa độ thứ nhất của a là một, của b là không. Tọa độ thứ ba của a là không, của b là một. Không có số k nào để a bằng k nhân b, nên hai vector không cùng phương. Khi đó không gian sinh của a và b là một mặt phẳng đi qua gốc tọa độ, và bài toán thành: x có nằm trong mặt phẳng ấy không." },
          { html: R`<div class="step"><b class="n">2</b><span>Tích có hướng: $a\times b=\Big(\begin{vmatrix}1&0\\1&1\end{vmatrix},\ -\begin{vmatrix}1&0\\0&1\end{vmatrix},\ \begin{vmatrix}1&1\\0&1\end{vmatrix}\Big)$</span></div>$$a\times b=(1,\,-1,\,1)$$`,
            say: "Bước hai. Tính a nhân b. Thành phần thứ nhất: a hai nhân b ba trừ a ba nhân b hai, bằng một nhân một trừ không nhân một, bằng một. Thành phần thứ hai: a ba nhân b một trừ a một nhân b ba, bằng không trừ một, bằng trừ một. Thành phần thứ ba: a một nhân b hai trừ a hai nhân b một, bằng một trừ không, bằng một. Vậy a nhân b bằng một, trừ một, một." },
          { html: R`<div class="step"><b class="n">3</b><span>Tích vô hướng với $x=(2,6,4)$:</span></div>$$(a\times b)\cdot x=1\cdot2+(-1)\cdot6+1\cdot4=2-6+4=0$$`,
            say: "Bước ba. Nhân vô hướng với x bằng hai, sáu, bốn. Một nhân hai bằng hai. Trừ một nhân sáu bằng trừ sáu. Một nhân bốn bằng bốn. Cộng lại: hai trừ sáu cộng bốn bằng không. Tích hỗn hợp bằng không, nghĩa là x vuông góc với vector pháp tuyến a nhân b, tức là x nằm trong mặt phẳng sinh bởi a và b." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3</span>$(a\times b)\cdot x=0$ ⇒ $a,b,x$ đồng phẳng ⇒ $x\in L(a,b)$ ⇒ $x$ <b>là</b> tổ hợp tuyến tính của $a,b$.</div>`,
            say: "Kết luận cách ba. Tích hỗn hợp bằng không, nên ba vector đồng phẳng, và vì a, b không cùng phương nên x thuộc L của a, b. Vậy x là tổ hợp tuyến tính. Nhưng cách này chỉ trả lời có hoặc không, không cho hệ số hai và bốn. Muốn hệ số thì phải quay lại cách một." },
          { html: R`<div class="step"><b class="n">4</b><span>Cùng ý đó bằng định thức (Ch. V §1.5, xếp $a,b,x$ thành dòng):</span></div>$$\begin{vmatrix}1&1&0\\0&1&1\\2&6&4\end{vmatrix}=1(4-6)-1(0-2)+0=0$$`,
            say: "Cùng một ý, viết bằng định thức chương năm. Xếp a, b, x thành ba dòng, khai triển theo dòng một. Một nhân, bốn trừ sáu, bằng một nhân trừ hai, bằng trừ hai. Số hạng thứ hai: trừ một nhân, trong ngoặc không nhân bốn trừ một nhân hai, tức là trừ một nhân trừ hai, bằng cộng hai. Số hạng thứ ba nhân với không nên bằng không. Tổng: trừ hai cộng hai bằng không. Định thức bằng không, cùng kết luận." }
        ]}
      ]},

      /* ================= THỬ LẠI & HÌNH HỌC ================= */
      { sec: "Thử lại và hình học", title: "Mặt phẳng sinh bởi a, b và đối chứng khi đáp án là “không”", scenes: [
        { title: "Nhìn bằng hình học", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Phương trình mặt phẳng $L(a,b)$</span>Pháp tuyến $(1,-1,1)$, qua gốc: $X-Y+Z=0$.<br>$a$: $1-1+0=0$ ✔ · $b$: $0-1+1=0$ ✔ · $x$: $2-6+4=0$ ✔</div>`,
            say: "Giờ ta nhìn bài này bằng hình học. Mặt phẳng sinh bởi a và b đi qua gốc và có pháp tuyến là một, trừ một, một, nên phương trình là X trừ Y cộng Z bằng không. Thử ba điểm. Vector a: một trừ một cộng không bằng không, thuộc mặt phẳng. Vector b: không trừ một cộng một bằng không, thuộc mặt phẳng. Vector x: hai trừ sáu cộng bốn bằng không, cũng thuộc mặt phẳng." },
          { html: R`<div class="callout">Trong mặt phẳng đó, $x=2a+4b$ là <b>đường chéo hình bình hành</b> dựng trên $2a$ và $4b$. Hệ số $2,4$ chính là “tọa độ” của $x$ theo cặp $(a,b)$.</div>`,
            say: "Ý nghĩa hình học của hệ số. Trong mặt phẳng này, vector x là đường chéo của hình bình hành có hai cạnh là hai a và bốn b. Hệ số hai và bốn chính là tọa độ của x theo cặp a, b, và vì a, b không cùng phương nên cặp hệ số này là duy nhất. Cách ba cho biết x nằm trong mặt phẳng, cách một cho biết chính xác x nằm ở đâu trong mặt phẳng." }
        ]},
        { title: "Đối chứng: nếu đề đổi một số", kind: "recall", steps: [
          { html: R`<div class="box warn"><span class="lbl">Chỉ để hiểu — không phải đề thật</span>Đổi $x=(2,6,4)$ thành $x'=(2,6,5)$. Cách 1: $\alpha=2$, $\beta=5$, thử $\alpha+\beta=7\neq6$ ⇒ <b>không</b>.</div>`,
            say: "Để hiểu rõ hơn vì sao phải thử, ta làm một thí nghiệm, đây không phải đề thật. Đổi số cuối của x từ bốn thành năm. Cách một: tọa độ một cho anpha bằng hai, tọa độ ba cho bêta bằng năm. Thử tọa độ hai: hai cộng năm bằng bảy, khác sáu. Phương trình thứ hai sai, hệ vô nghiệm, vậy x phẩy không là tổ hợp tuyến tính." },
          { html: R`<div class="step"><b class="n">1</b><span>Cách 2: $\left(\begin{array}{rr|r}1&0&2\\0&1&4\\0&1&5\end{array}\right)\xrightarrow{D_3-D_2}\left(\begin{array}{rr|r}1&0&2\\0&1&4\\0&0&1\end{array}\right)$</span></div>`,
            say: "Cách hai cho cùng kết luận. Sau khi khử cột một, hai dòng cuối là không, một, bốn và không, một, năm. Lấy dòng ba trừ dòng hai được không, không, một. Dòng này nói không nhân anpha cộng không nhân bêta bằng một, tức là không bằng một, vô lý. Hạng ma trận hệ số là hai nhưng hạng ma trận mở rộng là ba, nên vô nghiệm." },
          { html: R`<div class="step"><b class="n">2</b><span>Cách 3: $(a\times b)\cdot x'=2-6+5=1\neq0$ ⇒ không đồng phẳng ⇒ <b>không</b>.</span></div>`,
            say: "Cách ba cũng đồng ý. Tích hỗn hợp bằng hai trừ sáu cộng năm bằng một, khác không, nên ba vector không đồng phẳng. Cả ba cách luôn nhất quán với nhau: có nghiệm thì cả ba nói có, vô nghiệm thì cả ba nói không. Thí nghiệm này cho em thấy ba hiện tượng: phương trình thử bị sai, dòng không bằng một số khác không, và tích hỗn hợp khác không, thực chất chỉ là một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "So sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Cho gì</th></tr><tr><td>1 So sánh tọa độ</td><td>III §2.1</td><td>≈ 1 phút</td><td>có/không + hệ số</td></tr><tr><td>2 Ma trận mở rộng</td><td>II §2.9, §3.6</td><td>≈ 2 phút</td><td>có/không + hệ số</td></tr><tr><td>3 Tích hỗn hợp</td><td>I §3.6, V §1.5</td><td>≈ 1 phút</td><td>chỉ có/không</td></tr></table>`,
            say: "Bây giờ so sánh. Cách một dùng kiến thức chương ba mục hai chấm một, mất khoảng một phút, cho cả có hoặc không lẫn hệ số. Cách hai dùng chương hai, mất khoảng hai phút, cũng cho đủ cả hai. Cách ba dùng chương một và chương năm, mất khoảng một phút nhưng chỉ cho có hoặc không, không cho hệ số." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn cho bài này</span><b>Cách 1</b>: tọa độ 1 và 3 mỗi cái một ẩn, tọa độ 2 để thử. Dưới 1 phút.</div><div class="callout">Dùng Cách 3 để <b>kiểm</b> trên giấy nháp nếu còn thời gian.</div>`,
            say: "Cách nhanh nhất cho bài này là cách một. Vì a có tọa độ ba bằng không, b có tọa độ một bằng không, nên hai tọa độ đó mỗi cái chỉ chứa một ẩn, đọc ngay ra hệ số, còn tọa độ hai dùng để thử. Dưới một phút là xong. Nếu còn thời gian, dùng cách ba trên giấy nháp để kiểm tra chéo, vì nó chỉ tốn một phép tính." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>• Ít vector, nhiều số 0 ⇒ <b>Cách 1</b>.<br>• Nhiều vector, số xấu ⇒ <b>Cách 2</b>.<br>• Chỉ hỏi có/không, 2 vector trong $\mathbb R^3$ hoặc có tham số ⇒ <b>Cách 3</b>.</div>`,
            say: "Quy tắc chung để chọn cách. Ít vector và có nhiều số không thì dùng cách một. Nhiều vector hoặc số xấu thì dùng cách hai vì nó là thuật toán chắc chắn. Chỉ hỏi có hoặc không, có hai vector trong R ba hoặc có tham số trong x, thì dùng cách ba: chỉ cần một định thức bằng không là ra điều kiện. Ba cách này thầy gom thành một tấm bản đồ để em chọn nhanh khi thi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mẹo 1 — ghi kết luận cho đủ</span>Viết rõ hệ số và câu kết: “$x=2a+4b$ nên $x$ là tổ hợp tuyến tính của $a,b$”. Nói rõ “hệ có nghiệm”.</div>`,
            say: "Mẹo thứ nhất, về cách trình bày. Kết luận phải ghi rõ hệ số: x bằng hai a cộng bốn b. Và nói rõ hệ có nghiệm nên x là tổ hợp tuyến tính của a và b. Chấm bài tự luận, thầy cô cần thấy câu kết đúng ngôn ngữ của đề, không chỉ là hai con số rời rạc." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo 2 — thử lại trong 10 giây</span>$2(1,1,0)+4(0,1,1)=(2,2,0)+(0,4,4)=(2,6,4)$ ✔<br>Hoặc: pháp tuyến $(1,-1,1)$ vuông góc $x$.</div>`,
            say: "Mẹo thứ hai, thử lại mười giây. Nhân hệ số vào từng vector rồi cộng, xem có ra x không. Hoặc nhanh hơn nữa, tính a nhân b rồi nhân vô hướng với x, nếu bằng không thì kết luận có của em là đúng. Thử bằng một cách khác với cách đã giải thì mới phát hiện được lỗi." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — bỏ bước thử</span>Giải $\alpha,\beta$ từ <b>hai</b> phương trình rồi kết luận ngay là <b>sai</b>. Phương trình còn lại mới quyết định có/không.</div>`,
            say: "Bẫy thứ nhất, và là bẫy chết người. Giải xong anpha, bêta từ hai phương trình rồi kết luận ngay là có. Sai! Hệ có ba phương trình mà chỉ hai ẩn, nên phương trình còn lại mới quyết định. Chính bước thử vào phương trình thứ hai là chỗ quyết định có hay không, đừng bao giờ bỏ qua." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — xếp dòng hay cột?</span>Giải <b>biểu diễn</b> / tìm hệ thức ⇒ vector xếp <b>cột</b>.<br>Tính <b>hạng</b> / cơ sở của $L$ ⇒ vector xếp <b>dòng</b>.</div>`,
            say: "Bẫy thứ hai, xếp dòng hay cột. Khi giải biểu diễn hoặc tìm hệ thức, mỗi hàng của ma trận là một phương trình theo tọa độ, nên các vector phải xếp thành cột. Khi chỉ tính hạng hoặc tìm cơ sở của không gian sinh, thì xếp thành dòng. Với bài này xếp dòng thì khử Gauss vẫn ra hạng đúng, nhưng sẽ không đọc được hệ số anpha, bêta." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — Cách 3 không cho hệ số</span>Tích hỗn hợp $=0$ chỉ nói $x\in L(a,b)$, và chỉ đúng khi $a,b$ <b>không cùng phương</b>.</div>`,
            say: "Bẫy thứ ba về cách ba. Tích hỗn hợp bằng không chỉ nói x thuộc L của a và b, không nói hệ số là bao nhiêu. Hơn nữa lập luận chỉ đúng khi a và b không cùng phương. Nếu a và b cùng phương thì tích có hướng bằng không với mọi x, kết luận không còn ý nghĩa. Luôn nhớ kiểm tra điều kiện này trước khi dùng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Nhắc lại những điều cần nhớ", scenes: [
        { title: "Tổng kết bài 7", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$x=2a+4b$ ⇒ $x$ <b>là</b> tổ hợp tuyến tính của $a,b$.</div><div class="chips"><span class="chip c1">C1: tọa độ ≈ 1 phút</span><span class="chip c2">C2: Gauss ≈ 2 phút</span><span class="chip c3">C3: $(a\times b)\cdot x=0$</span></div>`,
            say: "Tổng kết. Đáp số bài bảy: x bằng hai a cộng bốn b, nên x là tổ hợp tuyến tính của a và b. Ba cách: so sánh tọa độ, một phút; ma trận mở rộng và khử Gauss, hai phút; tích hỗn hợp bằng không, chỉ cho có hoặc không. Cả ba đều dẫn tới cùng kết luận." },
          { html: R`<div class="box thm"><span class="lbl">Ba điều nhớ</span>1. $x\in L(a,b)\iff$ hệ $\alpha a+\beta b=x$ có nghiệm.<br>2. Nhiều phương trình hơn ẩn ⇒ phải <b>thử</b> phương trình còn lại.<br>3. Biểu diễn ⇒ xếp <b>cột</b>; hạng ⇒ xếp <b>dòng</b>.</div>`,
            say: "Ba điều cần nhớ. Một: x thuộc L của a, b khi và chỉ khi hệ anpha a cộng bêta b bằng x có nghiệm. Hai: khi phương trình nhiều hơn ẩn thì phải thử phương trình còn lại, đó là bước quyết định. Ba: giải biểu diễn thì xếp vector thành cột, tính hạng thì xếp thành dòng. Em hãy làm lại bài này một lần không nhìn video, rồi thử đổi số để xem khi nào đáp án thành không. Hẹn gặp ở video sau." }
        ]}
      ]}
    ]
  };
})();
