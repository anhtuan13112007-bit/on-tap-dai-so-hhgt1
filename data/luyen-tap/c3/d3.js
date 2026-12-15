/* Video giải bài — Chương 3, d3: Dạng 3 — ví dụ mẫu (biểu diễn tuyến tính, Bài 7) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d3"] = {
    id: "g-d3", title: "Dạng 3 — biểu diễn tuyến tính: x có thuộc L(a1,…,am)? nhận ra, ba cách, vô nghiệm và tham số", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của Dạng 3", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 3 — Biểu diễn tuyến tính</h3><div class="box q"><span class="lbl">Ví dụ mẫu (Bài 7)</span>Trong $\mathbb R^3$: $a=(1,1,0)$, $b=(0,1,1)$, $x=(2,6,4)$. $x$ có là tổ hợp tuyến tính của $a,b$ không?</div>`,
            say: "Chào em. Đây là video của dạng ba, biểu diễn tuyến tính. Ví dụ mẫu của dạng này là bài bảy. Trong không gian R ba cho a bằng một, một, không. B bằng không, một, một. X bằng hai, sáu, bốn. Hỏi x có là tổ hợp tuyến tính của a và b không. Video này dạy cả dạng: khi nào nhận ra, các bước chung, ba cách làm, và cả trường hợp không biểu diễn được." },
          { html: R`<div class="chips"><span class="chip c1">Phần 1: nhận ra dạng 3</span><span class="chip c2">Phần 2: ba cách giải ví dụ</span><span class="chip c3">Phần 3: vô nghiệm &amp; có tham số</span></div><div class="callout">Câu hỏi thật sự: <b>tồn tại</b> $\alpha,\beta$ sao cho $x=\alpha a+\beta b$ không?</div>`,
            say: "Thầy chia video thành ba phần. Phần một: nhận ra bài thuộc dạng ba. Phần hai: giải ví dụ này bằng ba cách. Phần ba: hai tình huống thường gặp khi thi, là trường hợp không biểu diễn được và trường hợp có tham số. Điều cần gạch chân: câu hỏi có là tổ hợp tuyến tính nghĩa là có tồn tại hai số anpha, bêta để x bằng anpha a cộng bêta b hay không." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Khi nào nhận ra Dạng 3? Các bước chung", scenes: [
        { title: "Ba kiểu câu hỏi của Dạng 3", kind: "recall", steps: [
          { html: R`<div class="box ex"><span class="lbl">Dấu hiệu nhận ra</span>• “$x$ có là <b>tổ hợp tuyến tính</b> của $a_1,\dots,a_m$ không?”<br>• “$x\in L(a_1,\dots,a_m)$?” · “biểu diễn $x$ qua …”<br>• “Tìm tham số để $x$ là tổ hợp tuyến tính của …”</div>`,
            say: "Nhận diện dạng ba. Ba kiểu câu hỏi hay gặp. Kiểu một: x có là tổ hợp tuyến tính của các vector cho trước không. Kiểu hai: x có thuộc L của a một đến a m không, hoặc hãy biểu diễn x qua các vector đó, tức là phải tìm hệ số. Kiểu ba: tìm tham số để x là tổ hợp tuyến tính. Cả ba kiểu đều quy về cùng một việc: giải hệ anpha một a một cộng đến anpha m a m bằng x." },
          { html: R`<div class="box thm"><span class="lbl">Các bước chung (Ch. III §2.1, Ch. II)</span><div class="step"><b class="n">1</b><span>Viết $x=\alpha_1a_1+\cdots+\alpha_ma_m$, so sánh từng tọa độ ⇒ hệ ẩn $\alpha_i$.</span></div><div class="step"><b class="n">2</b><span>Lập ma trận mở rộng $(a_1\cdots a_m\mid x)$, các $a_i$ xếp <b>cột</b>; khử Gauss.</span></div><div class="step"><b class="n">3</b><span>Hệ có nghiệm $\iff x\in L$; nghiệm cho hệ số.</span></div></div>`,
            say: "Các bước chung, theo giáo trình. Bước một: viết x bằng tổng anpha i nhân a i, so sánh từng tọa độ để được hệ phương trình với ẩn là các anpha. Bước hai: lập ma trận mở rộng, các vector a i xếp thành cột, khử Gauss bằng kiến thức chương hai. Bước ba: hệ có nghiệm khi và chỉ khi x thuộc L, và nghiệm chính là hệ số cần tìm." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: so sánh tọa độ — Ch. III</span><span class="chip c2">Cách 2: ma trận mở rộng — Ch. II</span><span class="chip c3">Cách 3: định thức / tích hỗn hợp — Ch. V, I</span></div>`,
            say: "Từ các bước chung ta có ba cách cụ thể. Cách một: so sánh tọa độ, dùng ngay mục hai chấm một chương ba. Cách hai: ma trận mở rộng và khử Gauss, chương hai. Cách ba: định thức hoặc tích hỗn hợp, chương năm và chương một. Mỗi cách có chỗ mạnh riêng, và video này sẽ chỉ ra cách nào nhanh nhất cho từng hoàn cảnh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Ba công cụ cho ba cách", scenes: [
        { title: "Tổ hợp tuyến tính, Kronecker–Capelli, đồng phẳng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.1 — Nhận xét</span>$x\in L(a_1,\dots,a_m)\iff$ hệ $\alpha_1a_1+\cdots+\alpha_ma_m=x$ <b>có nghiệm</b>. Hai vector bằng nhau $\iff$ các tọa độ bằng nhau.</div>`,
            say: "Công thức nền, chương ba mục hai chấm một. X thuộc không gian sinh L của các vector a i khi và chỉ khi hệ phương trình anpha một a một cộng đến anpha m a m bằng x có nghiệm. Hệ này lấy được bằng cách so sánh từng tọa độ hai vế, vì hai vector bằng nhau khi các tọa độ bằng nhau. Mỗi tọa độ cho một phương trình." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.9, §3.6 — Kronecker–Capelli</span>$Ax=y$ có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A\mid y)$. Sau khử Gauss: dòng $(0\ \cdots\ 0\mid c)$ với $c\neq0$ ⇒ <b>vô nghiệm</b>.</div>`,
            say: "Công cụ cho cách hai, định lý Kronecker Capelli của chương hai. Hệ A x bằng y có nghiệm khi và chỉ khi hạng của A bằng hạng của ma trận mở rộng. Nói bằng ngôn ngữ khử Gauss: nếu xuất hiện dòng có tất cả hệ số bằng không nhưng vế phải c khác không, tức là không bằng c, thì hệ vô nghiệm. Đó là dấu hiệu của không biểu diễn được." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6–3.7 · Ch. V §1.5 — đồng phẳng</span>$a,b$ không cùng phương: $x\in L(a,b)\iff\det(a,b,x)=0\iff(a\times b)\cdot x=0$.</div><div class="callout">Chỉ trả lời <b>có / không</b>; cần hệ số thì quay lại Cách 1 hoặc 2.</div>`,
            say: "Công cụ cho cách ba, chương một mục ba chấm sáu, ba chấm bảy và chương năm. Trong R ba, nếu a và b không cùng phương thì x thuộc L của a, b khi và chỉ khi ba vector đồng phẳng, tức định thức của ba vector bằng không, hay tích có hướng a nhân b nhân vô hướng với x bằng không. Cách này chỉ cho câu trả lời có hoặc không, không cho hệ số." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — So sánh từng tọa độ", title: "Ch. III §2.1 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $x=\alpha a+\beta b$, so sánh ba tọa độ, giải hai phương trình đơn giản nhất, thử phương trình còn lại.</div>`,
            say: "Ví dụ mẫu, cách một, so sánh từng tọa độ. Em hãy dừng video và thử làm theo cách này trước. Viết x bằng anpha a cộng bêta b, tính vế phải thành bộ ba số, so sánh với hai, sáu, bốn. Giải từ hai phương trình đơn giản nhất, rồi thử phương trình còn lại. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\alpha a+\beta b=(\alpha,\ \alpha+\beta,\ \beta)$ nên ta có hệ:</span></div>$$\begin{cases}\alpha=2\\ \alpha+\beta=6\\ \beta=4\end{cases}$$`,
            say: "Bước một. Tính anpha a cộng bêta b: tọa độ thứ nhất là anpha, tọa độ thứ hai là anpha cộng bêta, tọa độ thứ ba là bêta. Cho bằng hai, sáu, bốn thì có ba phương trình. Anpha bằng hai. Anpha cộng bêta bằng sáu. Bêta bằng bốn. Ba phương trình nhưng chỉ có hai ẩn, nên phải kiểm tra cẩn thận." },
          { html: R`<div class="step"><b class="n">2</b><span>PT 1 và PT 3 mỗi cái một ẩn: $\alpha=2$, $\beta=4$. <b>Thử</b> PT 2: $2+4=6$ ✔</span></div><div class="callout">Hệ có nghiệm ⇒ $x=2a+4b$ ⇒ $x\in L(a,b)$.</div>`,
            say: "Bước hai. Phương trình một và ba mỗi cái chỉ chứa một ẩn, nên anpha bằng hai và bêta bằng bốn. Rồi thử vào phương trình hai: hai cộng bốn bằng sáu, đúng. Vậy hệ có nghiệm và x bằng hai a cộng bốn b. Cách này dưới một phút nhờ a, b có nhiều số không. Nó là cách mặc định em nên thử trước khi nghĩ đến cách khác." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ma trận mở rộng + Gauss", title: "Ch. II §2.9, §3.6 · các vector xếp CỘT (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập $(a\ b\mid x)$ với $a,b$ là <b>cột</b>, khử Gauss, so sánh hạng hai ma trận.</div>`,
            say: "Cách hai, ma trận mở rộng. Em hãy dừng video và thử làm theo cách này trước. Xếp a và b thành hai cột, cột x sau vạch, khử Gauss bằng phép biến đổi dòng, rồi so sánh hạng của ma trận hệ số và ma trận mở rộng. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận mở rộng, rồi $D_2\to D_2-D_1$:</span></div>$$\left(\begin{array}{rr|r}1&0&2\\1&1&6\\0&1&4\end{array}\right)\to\left(\begin{array}{rr|r}1&0&2\\0&1&4\\0&1&4\end{array}\right)$$`,
            say: "Bước một. Cột một là a, cột hai là b, cột ba sau vạch là x. Lấy dòng hai trừ dòng một: một trừ một bằng không, một trừ không bằng một, sáu trừ hai bằng bốn. Dòng hai mới là không, một, bốn. Hai dòng còn lại giữ nguyên." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3\to D_3-D_2$ cho dòng không:</span></div>$$\left(\begin{array}{rr|r}1&0&2\\0&1&4\\0&0&0\end{array}\right)$$`,
            say: "Bước hai. Lấy dòng ba trừ dòng hai, ra toàn số không kể cả sau vạch. Vậy hạng ma trận hệ số bằng hai, hạng ma trận mở rộng cũng bằng hai. Theo Kronecker Capelli hệ có nghiệm, và hạng bằng số ẩn nên nghiệm duy nhất." },
          { html: R`<div class="step"><b class="n">3</b><span>Đọc nghiệm: $\alpha=2$, $\beta=4$ ⇒ $x=2a+4b$.</span></div><div class="callout">Cách 2 ≈ 2 phút — chậm hơn Cách 1 nhưng là thuật toán chạy mọi trường hợp.</div>`,
            say: "Bước ba. Đọc hai dòng đầu: anpha bằng hai, bêta bằng bốn. Cùng đáp số với cách một. Cách hai mất khoảng hai phút, chậm hơn cách một, nhưng nó là thuật toán, chạy được cho nhiều vector, số xấu, nhiều chiều. Cách một thì tùy may mắn của đề." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức / tích hỗn hợp", title: "Ch. V §1.5 · Ch. I §3.6–3.7 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $a\times b$ rồi $(a\times b)\cdot x$, hoặc định thức $\det(a,b,x)$.</div>`,
            say: "Cách ba, đồng phẳng. Em hãy dừng video và thử làm theo cách này trước. Tính tích có hướng a nhân b, rồi nhân vô hướng với x. Hoặc xếp a, b, x thành ba dòng và tính định thức ba nhân ba. Làm xong em bấm tiếp để đối chiếu.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>$a,b$ không tỉ lệ ⇒ $L(a,b)$ là mặt phẳng qua gốc. Tích có hướng:</span></div>$$a\times b=(1,-1,1)$$`,
            say: "Bước một. Hai vector a và b không tỉ lệ nhau, nên không gian sinh là một mặt phẳng qua gốc. Tính tích có hướng: thành phần một là một nhân một trừ không nhân một, bằng một. Thành phần hai là không nhân không trừ một nhân một, bằng trừ một. Thành phần ba là một nhân một trừ một nhân không, bằng một. Vậy a nhân b bằng một, trừ một, một." },
          { html: R`$$(a\times b)\cdot x=1\cdot2-1\cdot6+1\cdot4=0$$<div class="callout">$=0$ ⇒ $a,b,x$ đồng phẳng ⇒ $x\in L(a,b)$. Chỉ có/không; hệ số phải lấy từ Cách 1.</div>`,
            say: "Bước hai. Nhân vô hướng với x: một nhân hai bằng hai, trừ một nhân sáu bằng trừ sáu, một nhân bốn bằng bốn. Cộng lại hai trừ sáu cộng bốn bằng không. Vậy ba vector đồng phẳng, x thuộc L của a, b. Cách này nhanh nhưng chỉ cho có hoặc không, muốn biết hệ số hai và bốn thì phải quay về cách một." }
        ]}
      ]},

      /* ================= KHÔNG BIỂU DIỄN ĐƯỢC ================= */
      { sec: "Trường hợp không biểu diễn được", title: "Ví dụ giáo trình tr. 44–45: b = (7, 6, 1) có thuộc L(a1, a2)?", scenes: [
        { title: "Khử Gauss ra dòng 0 = −84", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (giáo trình tr. 44–45)</span>$a_1=(1,2,3)$, $a_2=(-2,-5,2)$, $b=(7,6,1)$. $b$ có là tổ hợp tuyến tính của $a_1,a_2$? Lập ma trận mở rộng (cột) và khử.</div>`,
            say: "Phần ba, trường hợp thứ nhất: không biểu diễn được. Đây là ví dụ trong giáo trình trang bốn mươi tư, bốn mươi lăm. A một bằng một, hai, ba. A hai bằng trừ hai, trừ năm, hai. Vector b bằng bảy, sáu, một. Em hãy dừng video và thử lập ma trận mở rộng với các vector xếp cột, khử Gauss và xem kết quả. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận mở rộng $(a_1\ a_2\mid b)$:</span></div>$$\left(\begin{array}{rr|r}1&-2&7\\2&-5&6\\3&2&1\end{array}\right)$$`,
            say: "Bước một. Cột một là a một: một, hai, ba. Cột hai là a hai: trừ hai, trừ năm, hai. Cột ba sau vạch là b: bảy, sáu, một. Ba dòng, mỗi dòng là một phương trình theo tọa độ. Ta khử để tìm xem hệ có nghiệm không." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-2D_1$, $D_3-3D_1$:</span></div>$$\left(\begin{array}{rr|r}1&-2&7\\0&-1&-8\\0&8&-20\end{array}\right)$$`,
            say: "Bước hai. Lấy dòng hai trừ hai lần dòng một: hai trừ hai bằng không, trừ năm cộng bốn bằng trừ một, sáu trừ mười bốn bằng trừ tám. Lấy dòng ba trừ ba lần dòng một: ba trừ ba bằng không, hai cộng sáu bằng tám, một trừ hai mươi mốt bằng trừ hai mươi. Cột một đã khử xong." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3+8D_2$:</span></div>$$\left(\begin{array}{rr|r}1&-2&7\\0&-1&-8\\0&0&-84\end{array}\right)$$`,
            say: "Bước ba. Lấy dòng ba cộng tám lần dòng hai: tám nhân trừ một bằng trừ tám, cộng với tám bằng không. Tám nhân trừ tám bằng trừ sáu mươi bốn, cộng trừ hai mươi bằng trừ tám mươi tư. Dòng ba thành không, không, sau vạch là trừ tám mươi tư." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu vô nghiệm</span>Dòng cuối: $0\cdot\alpha+0\cdot\beta=-84$, tức $0=-84$ (vô lý) ⇒ hệ vô nghiệm ⇒ $b$ <b>không</b> là tổ hợp tuyến tính của $a_1,a_2$.</div>`,
            say: "Kết luận. Dòng cuối nói không nhân anpha cộng không nhân bêta bằng trừ tám mươi tư, tức là không bằng trừ tám mươi tư, vô lý. Hệ vô nghiệm. Theo Kronecker Capelli: hạng ma trận hệ số là hai nhưng hạng ma trận mở rộng là ba. Vậy b không là tổ hợp tuyến tính của a một và a hai. Dấu hiệu cần thuộc: dòng không hệ số nhưng vế phải khác không." },
          { html: R`<div class="step"><b class="n">4</b><span>Cách 1 cho cùng kết quả: từ PT 1, 2: $\alpha=23$, $\beta=8$; PT 3: $3\cdot23+2\cdot8=85\neq1$ ✗.</span></div>`,
            say: "Kiểm lại bằng cách một, so sánh tọa độ. Phương trình một và hai cho anpha bằng hai mươi ba, bêta bằng tám. Thế vào phương trình ba: ba nhân hai mươi ba cộng hai nhân tám bằng tám mươi lăm, khác một. Chênh lệch tám mươi lăm trừ một bằng tám mươi tư, đúng bằng con số trừ tám mươi tư vừa thấy. Hai cách khớp nhau." },
          { html: R`<div class="step"><b class="n">5</b><span>Cách 3: $a_1\times a_2=(19,-8,-1)$, $(a_1\times a_2)\cdot b=133-48-1=84\neq0$ ⇒ không đồng phẳng.</span></div>`,
            say: "Cách ba cũng cho cùng kết luận. Tích có hướng của a một và a hai bằng mười chín, trừ tám, trừ một. Nhân vô hướng với b: mười chín nhân bảy bằng một trăm ba mươi ba, trừ tám nhân sáu bằng trừ bốn mươi tám, trừ một nhân một bằng trừ một. Tổng bằng tám mươi tư, khác không, nên b không nằm trong mặt phẳng sinh bởi a một, a hai." }
        ]}
      ]},

      /* ================= CÓ THAM SỐ ================= */
      { sec: "Trường hợp có tham số", title: "Hướng làm: tham số ở dòng cuối, hoặc cho định thức bằng 0", scenes: [
        { title: "Tìm tham số để biểu diễn được", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Minh họa hướng làm (không phải đề thật)</span>Giữ $a=(1,1,0)$, $b=(0,1,1)$, đổi $x=(2,6,m)$. Tìm $m$ để $x\in L(a,b)$.</div>`,
            say: "Trường hợp thứ hai: có tham số. Thầy chỉ nói hướng làm, bằng một ví dụ minh họa không phải đề thật. Giữ nguyên a và b, đổi vector x thành hai, sáu, m. Tìm m để x là tổ hợp tuyến tính của a và b. Có hai hướng, và cả hai đều rất ngắn nếu em đã quen với hai cách ở trên." },
          { html: R`<div class="step"><b class="n">1</b><span>Hướng 1 — Gauss, tham số ở cột $x$ nên rơi xuống <b>dòng cuối</b>:</span></div>$$\left(\begin{array}{rr|r}1&0&2\\0&1&4\\0&0&m-4\end{array}\right)$$`,
            say: "Hướng một, khử Gauss. Làm y hệt như trước, nhưng cột cuối là hai, sáu, m. Sau hai phép khử, dòng ba cuối cùng là không, không, m trừ bốn. Điều kiện để hệ có nghiệm là dòng này không được vô lý, tức là m trừ bốn phải bằng không. Tham số nằm ở cột x thì luôn rơi xuống dòng cuối, rất dễ đọc." },
          { html: R`<div class="step"><b class="n">2</b><span>Hướng 2 — định thức: $\det(a,b,x)=(a\times b)\cdot x=2-6+m=m-4$.</span></div><div class="callout">$m-4=0\iff m=4$ ⇒ $x\in L(a,b)$ đúng khi $m=4$ (khi đó $x=2a+4b$).</div>`,
            say: "Hướng hai, định thức. Tích có hướng a nhân b đã biết là một, trừ một, một. Nhân vô hướng với hai, sáu, m được hai trừ sáu cộng m, bằng m trừ bốn. Điều kiện đồng phẳng là m trừ bốn bằng không, nên m bằng bốn. Hai hướng cho cùng một biểu thức m trừ bốn, chỉ khác cách viết. Khi m bằng bốn thì x lại là hai a cộng bốn b như bài gốc." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc khi có tham số</span>• Tham số ở $x$ (hoặc ở một vector) và đúng $n$ vector trong $K^n$ (n=3: $\det(\dots)=0$).<br>• Nhiều vector hơn: Gauss, tham số xuống dòng cuối, cho dòng đó $=0$.</div>`,
            say: "Quy tắc chung khi có tham số. Nếu số vector đúng bằng số chiều, tức là ba vector trong R ba, thì chỉ cần cho một định thức bằng không, ra ngay điều kiện. Nếu số vector khác số chiều thì khử Gauss, đặt dòng chứa tham số xuống cuối, rồi cho dòng đó phù hợp, tức không được vô lý. Một mẹo quan trọng: không chia cho biểu thức chứa tham số khi khử, vì biểu thức đó có thể bằng không." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "So sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1 Tọa độ</td><td>III §2.1</td><td>≈ 1 phút</td><td>ít vector, nhiều số 0</td></tr><tr><td>2 Ma trận mở rộng</td><td>II §2.9, §3.6</td><td>≈ 2 phút</td><td>nhiều vector, số xấu</td></tr><tr><td>3 Định thức</td><td>V §1.5, I §3.6</td><td>≈ 1 phút</td><td>chỉ có/không, tham số</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, so sánh tọa độ, chương ba, khoảng một phút, dùng khi ít vector và có nhiều số không. Cách hai, ma trận mở rộng, chương hai, khoảng hai phút, dùng khi nhiều vector hoặc số xấu. Cách ba, định thức, chương năm và chương một, khoảng một phút, dùng khi chỉ hỏi có hoặc không, hoặc khi có tham số." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn cho ví dụ này</span><b>Cách 1</b> (dưới 1 phút): tọa độ 1 và 3 mỗi cái một ẩn, tọa độ 2 để <b>thử</b>.</div><div class="callout">Có tham số và hỏi có/không ⇒ Cách 3. Ví dụ tr. 44–45 (số xấu, không số 0) ⇒ Cách 2.</div>`,
            say: "Cho ví dụ mẫu này, cách nhanh nhất là cách một. Tọa độ một và tọa độ ba mỗi cái chỉ một ẩn, tọa độ hai để thử. Còn ví dụ trong giáo trình, các số xấu và không có số không nào, thì cách hai chắc chắn hơn. Và khi đề có tham số, chỉ hỏi có hoặc không, thì cách ba cho kết quả gọn nhất." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chọn nhanh</span>① Nhìn vector có nhiều số 0? ⇒ Cách 1.<br>② Đúng 3 vector trong $\mathbb R^3$ / có tham số? ⇒ Cách 3 (một định thức).<br>③ Còn lại ⇒ Cách 2.</div>`,
            say: "Quy tắc ba câu hỏi để chọn nhanh trong phòng thi. Câu một: các vector có nhiều số không không, nếu có thì cách một. Câu hai: có đúng ba vector trong R ba, hay có tham số, nếu có thì cách ba. Câu ba: các trường hợp còn lại thì cách hai. Thầy khuyên luôn trả lời câu một trước vì nó chỉ mất năm giây nhìn đề." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo 1 — luôn thử bằng phương trình chưa dùng</span>Ví dụ mẫu: $\alpha+\beta=6$ — đây là bước quyết định <b>có hay không</b>.</div>`,
            say: "Mẹo thứ nhất. Luôn thử lại bằng phương trình chưa dùng đến. Ở ví dụ mẫu đó là anpha cộng bêta bằng sáu. Dùng hai phương trình đầu để tìm hệ số, dùng phương trình còn lại để kiểm tra. Nếu sai thì kết luận là không, và chính bước thử này là bước quyết định có hay không." },
          { html: R`<div class="box warn"><span class="lbl">Mẹo 2 — xếp dòng hay cột?</span>Giải <b>biểu diễn</b> (tìm $\alpha_i$) ⇒ $a_i$ là <b>cột</b>.<br>Tính <b>hạng</b> / cơ sở của $L$ ⇒ $a_i$ là <b>dòng</b>.</div>`,
            say: "Mẹo thứ hai, cũng là bẫy lớn nhất của dạng này. Giải biểu diễn, tức là tìm các hệ số anpha i, thì các vector a i xếp thành cột, vì mỗi dòng của ma trận là một phương trình. Còn tính hạng hoặc tìm cơ sở của không gian sinh thì các vector xếp thành dòng. Nhầm hai kiểu xếp này thì khử Gauss sẽ cho kết quả hoàn toàn khác." },
          { html: R`<div class="box warn"><span class="lbl">Mẹo 3 — nhận ra “không biểu diễn được”</span>Sau khử, dòng $(0\ \cdots\ 0\mid c)$, $c\neq0$ ⇒ <b>không</b> (ví dụ tr. 44–45: $c=-84$).</div>`,
            say: "Mẹo thứ ba. Nhận ra không biểu diễn được. Sau khi khử Gauss, nếu gặp dòng các hệ số đều bằng không còn vế phải khác không, thì kết luận ngay là không. Ví dụ ở giáo trình ra trừ tám mươi tư. Còn dòng toàn số không, kể cả vế phải, thì chỉ là phương trình thừa, không ảnh hưởng đến việc có nghiệm." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10 giây</span>Có hệ số thì thay vào: $2a+4b=(2,2,0)+(0,4,4)=(2,6,4)=x$ ✔</div>`,
            say: "Cách thử lại trong mười giây. Khi đã có hệ số, nhân vào từng vector rồi cộng: hai a bằng hai, hai, không. Bốn b bằng không, bốn, bốn. Cộng lại hai, sáu, bốn, đúng bằng x. Khi kết luận không, nếu muốn chắc chắn hãy dùng thêm một cách khác, như tích hỗn hợp khác không, thì hai cách độc lập đồng ý với nhau." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: Cách 3 cần $a,b$ không cùng phương</span>Nếu $a,b$ cùng phương thì $a\times b=O$, tích hỗn hợp luôn $=0$ — kết luận vô nghĩa. Cách 3 cũng <b>không</b> cho hệ số.</div>`,
            say: "Bẫy cuối. Cách ba chỉ dùng được khi a và b không cùng phương. Nếu chúng cùng phương thì tích có hướng bằng vector không và tích hỗn hợp bằng không với mọi x, nên kết luận mất ý nghĩa. Ngoài ra cách ba không cho hệ số. Nếu đề yêu cầu biểu diễn x qua a, b thì bắt buộc phải làm cách một hoặc cách hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Nhắc lại những điều cần nhớ", scenes: [
        { title: "Tổng kết Dạng 3", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ mẫu</span>$x=2a+4b$ ⇒ $x$ <b>là</b> tổ hợp tuyến tính của $a,b$.</div><div class="chips"><span class="chip c1">Có nghiệm ⇒ biểu diễn được</span><span class="chip c2">Dòng $0=c\neq0$ ⇒ không</span><span class="chip c3">Tham số ⇒ dòng cuối / det</span></div>`,
            say: "Tổng kết dạng ba. Ví dụ mẫu có đáp số x bằng hai a cộng bốn b. Hệ có nghiệm thì biểu diễn được. Sau khử xuất hiện dòng không bằng một hằng số khác không thì không biểu diễn được. Có tham số thì cho dòng cuối hoặc định thức bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ba điều nhớ</span>1. $x\in L(a_1,\dots,a_m)\iff$ hệ $\sum\alpha_ia_i=x$ có nghiệm.<br>2. Biểu diễn ⇒ vector xếp <b>cột</b>; hạng ⇒ xếp <b>dòng</b>.<br>3. Luôn <b>thử</b> bằng phương trình còn thừa.</div>`,
            say: "Ba điều cần nhớ. Một: x thuộc L khi và chỉ khi hệ tổng anpha i a i bằng x có nghiệm. Hai: giải biểu diễn thì xếp cột, tính hạng thì xếp dòng. Ba: luôn thử bằng phương trình còn thừa, vì đó là bước quyết định. Em hãy làm lại ví dụ tr. bốn mươi tư bằng cách một rồi so với cách hai. Hẹn gặp em ở video bài bảy, nơi ta đi sâu hơn vào ví dụ này." }
        ]}
      ]}
    ]
  };
})();
