/* Video giải bài — Chương 0, x2: Bài bổ sung 2 — luật giản ước và nghịch đảo của tích trong nhóm */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/x2"] = {
    id: "g-x2", title: "Bài bổ sung 2 — Luật giản ước và nghịch đảo của tích trong nhóm: chứng minh từng dấu bằng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 2</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $(G,\cdot)$ là nhóm. Chứng minh:<br>a) $ax=ay\Rightarrow x=y$ (luật giản ước);<br>b) $(xy)^{-1}=y^{-1}x^{-1}$.</div>`,
            say: "Chào em. Đây là video bài bổ sung hai, chương không. Cho G cùng phép nhân là một nhóm. Câu a, chứng minh nếu a x bằng a y thì x bằng y, gọi là luật giản ước. Câu b, chứng minh nghịch đảo của tích x y bằng nghịch đảo y nhân nghịch đảo x. Để ý thứ tự bị đảo." },
          { html: R`<div class="chips"><span class="chip c1">Cho: $G$ là nhóm</span><span class="chip c2">a) giản ước bên trái</span><span class="chip c3">b) nghịch đảo của tích</span></div>`,
            say: "Thầy gạch chân. Giả thiết duy nhất là G là nhóm, nghĩa là ta chỉ được dùng ba tiên đề của nhóm và các hệ quả của chúng. Không được dùng phép chia, không được dùng giao hoán, vì nhóm nói chung không giao hoán. Đó là luật chơi của bài này." },
          { html: R`<div class="callout">Mỗi dấu bằng phải ghi rõ dùng <b>tiên đề nào</b>: kết hợp, đơn vị, hay nghịch đảo.</div>`,
            say: "Nếu em thấy sợ kiểu bài chứng minh trừu tượng này, đừng lo. Nó giống như chơi xếp hình: mỗi nước đi chỉ có ba loại luật, là kết hợp, đơn vị và nghịch đảo. Thầy sẽ đọc tên luật ở từng dấu bằng, để em thấy không có gì bí ẩn cả." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Chứng minh tính chất của nhóm", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 14: cấu trúc đại số</span><span class="chip c2">Kỹ thuật: chèn đơn vị, chuyển ngoặc</span></div>`,
            say: "Nhận diện. Đây là chứng minh tính chất tổng quát của nhóm, gắn với dạng mười bốn về cấu trúc đại số. Kỹ thuật chính là chèn phần tử đơn vị vào, viết đơn vị thành tích của a nghịch đảo với a, rồi chuyển dấu ngoặc." },
          { html: R`<div class="chips"><span class="chip c3">a) Cách 1: nhân trái $a^{-1}$</span><span class="chip c4">a) Cách 2: ánh xạ</span><span class="chip c3">b) Cách 1: kiểm tra trực tiếp</span><span class="chip c4">b) Cách 2: giải phương trình</span></div>`,
            say: "Thầy nói thẳng: bài thuần lý thuyết này chỉ có một hướng, các cách khác nhau chủ yếu ở cách trình bày. Câu a có cách nhân trái nghịch đảo và cách nhìn qua ánh xạ. Câu b có cách kiểm tra trực tiếp và cách giải phương trình để tìm ra công thức." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Ba tiên đề của nhóm và tính duy nhất", scenes: [
        { title: "Nhóm và nghịch đảo", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §1.2 — nhóm</span><b>G1</b>: $(xy)z=x(yz)$<br><b>G2</b>: $ex=xe=x$<br><b>G3</b>: $x^{-1}x=xx^{-1}=e$</div>`,
            say: "Mục một chấm hai. Một nhóm thỏa ba điều. G một, kết hợp: x y rồi nhân z bằng x nhân y z. G hai, có phần tử đơn vị e: e x bằng x e bằng x. G ba, mọi phần tử x đều có nghịch đảo: x nghịch đảo nhân x bằng x nhân x nghịch đảo bằng e." },
          { html: R`<div class="box warn"><span class="lbl">Không có G4</span>Nhóm nói chung <b>không</b> giao hoán: $xy$ có thể khác $yx$.</div>`,
            say: "Chú ý không có tính giao hoán. Tích x y có thể khác tích y x. Vì thế khi nhân hai vế của đẳng thức với một phần tử, em phải nhân cùng một phía: nhân bên trái ở vế này thì cũng nhân bên trái ở vế kia." },
          { html: R`<div class="box thm"><span class="lbl">§1.1 — nghịch đảo là duy nhất</span>$x'=x'e=x'(xx'')$<br>$=(x'x)x''=ex''=x''$</div>`,
            say: "Mục một chấm một có nhận xét rất hữu ích: với phép toán kết hợp, nghịch đảo nếu có thì duy nhất. Giả sử x phẩy và x hai phẩy cùng là nghịch đảo của x. x phẩy bằng x phẩy nhân e, do đơn vị; bằng x phẩy nhân x x hai phẩy, do nghịch đảo; bằng x phẩy x rồi nhân x hai phẩy, do kết hợp; bằng e nhân x hai phẩy, rồi bằng x hai phẩy." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ nhóm</span>$(\mathbb Z,+)$: giản ước là $a+x=a+y\Rightarrow x=y$.<br>$(\mathbb R^*,\cdot)$: $ax=ay\Rightarrow x=y$.</div>`,
            say: "Ví dụ quen thuộc: trong tập số nguyên với phép cộng, luật giản ước là a cộng x bằng a cộng y thì x bằng y, em dùng từ lớp sáu. Trong tập số thực khác không với phép nhân, a x bằng a y thì x bằng y. Bài này chứng minh điều đó đúng cho mọi nhóm." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: nhân trái nghịch đảo", title: "Lời giải chính (≈ 1 phút)", scenes: [
        { title: "Chứng minh từng dấu bằng", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Từ $ax=ay$, hãy đi từ $x$ đến $y$: nhân bên trái với $a^{-1}$, ghi tên tiên đề ở mỗi bước.</div>`,
            say: "Câu a, cách một. Em hãy dừng video và thử làm theo cách này trước. Bắt đầu từ x, chèn phần tử đơn vị, viết đơn vị thành a nghịch đảo nhân a, chuyển ngoặc, dùng giả thiết, rồi làm ngược lại để về y.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$G$ là nhóm ⇒ $a$ có nghịch đảo $a^{-1}$ (G3).</span></div><div class="step"><b class="n">2</b><span>$x=ex$ &nbsp;(G2)</span></div>`,
            say: "Bước một: vì G là nhóm nên phần tử a có nghịch đảo a mũ trừ một, đó là tiên đề G ba. Đây là chỗ duy nhất làm cho luật giản ước đúng. Bước hai: viết x bằng e nhân x, vì e là phần tử đơn vị, tiên đề G hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$e=a^{-1}a$ &nbsp;(G3)</span></div>$$x=(a^{-1}a)\,x$$`,
            say: "Bước ba: theo G ba, e bằng a nghịch đảo nhân a. Ta thay e bằng tích đó, được x bằng, a nghịch đảo nhân a, rồi nhân x. Bây giờ a đã xuất hiện bên cạnh x, chuẩn bị ghép thành a x để dùng giả thiết." },
          { html: R`<div class="step"><b class="n">4</b><span>Kết hợp (G1)</span></div>$$=a^{-1}(ax)$$`,
            say: "Bước bốn: tiên đề kết hợp G một cho phép chuyển dấu ngoặc, a nghịch đảo nhân, a x. Nhờ vậy a x được gom thành một khối, và đó đúng là vế trái của giả thiết." },
          { html: R`<div class="step"><b class="n">5</b><span>Giả thiết $ax=ay$</span></div>$$=a^{-1}(ay)$$`,
            say: "Bước năm: thay a x bằng a y, vì giả thiết cho hai phần tử này bằng nhau. Đây là lần duy nhất dùng giả thiết. Biểu thức bây giờ chỉ còn chứa y, không còn x nữa, ta đi ngược lại để rút y ra." },
          { html: R`<div class="step"><b class="n">6</b><span>Kết hợp, nghịch đảo, đơn vị</span></div>$$=(a^{-1}a)\,y$$$$=ey=y$$<div class="callout">⇒ $x=y$. $\square$</div>`,
            say: "Bước sáu: chuyển ngoặc lại theo G một, được a nghịch đảo a nhân y. Theo G ba, a nghịch đảo a bằng e. Theo G hai, e nhân y bằng y. Đầu chuỗi là x, cuối chuỗi là y, vậy x bằng y. Xong câu a." }
        ]}
      ]},

      /* ================= Ý A — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: nhìn bằng ánh xạ", title: "Cùng phép tính, góc nhìn khác (≈ 1 phút)", scenes: [
        { title: "Ánh xạ có ánh xạ ngược", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $L_a(x)=ax$. Tìm ánh xạ "gỡ" lại $L_a$, suy ra $L_a$ đơn ánh.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Đặt ánh xạ L a biến x thành a x, từ G vào G. Tìm một ánh xạ gỡ lại việc nhân a, rồi suy ra L a là đơn ánh. Luật giản ước chính là tính đơn ánh đó.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$L_{a^{-1}}(x)=a^{-1}x$.</span></div>$$L_{a^{-1}}(L_a(x))=a^{-1}(ax)$$$$=(a^{-1}a)x=x$$`,
            say: "Xét thêm ánh xạ L của a nghịch đảo, biến x thành a nghịch đảo x. Thực hiện L a rồi L a nghịch đảo, được a nghịch đảo nhân a x. Theo kết hợp, bằng a nghịch đảo a nhân x, bằng e x, bằng x. Vậy hợp hai ánh xạ là ánh xạ đồng nhất." },
          { html: R`<div class="step"><b class="n">2</b><span>$L_a$ có nghịch đảo trái ⇒ $L_a$ <b>đơn ánh</b>:</span></div>$$ax=ay\Rightarrow x=y$$`,
            say: "Một ánh xạ mà ta gỡ lại được thì không thể biến hai phần tử khác nhau thành cùng một phần tử. Cụ thể, nếu L a x bằng L a y thì tác động L a nghịch đảo vào hai vế được x bằng y. Đó chính là luật giản ước. Phép tính bên trong hoàn toàn giống cách một." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: kiểm tra trực tiếp", title: "Lời giải chính (≈ 1,5 phút)", scenes: [
        { title: "Kiểm tra cả hai phía", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Muốn nói $z$ là nghịch đảo của $xy$ cần kiểm <b>hai</b> đẳng thức nào? Làm với $z=y^{-1}x^{-1}$.</div>`,
            say: "Câu b, cách một. Em hãy dừng video và thử làm theo cách này trước. Đề đã cho sẵn đáp án y nghịch đảo x nghịch đảo, em chỉ cần kiểm tra nó đúng là nghịch đảo của x y. Nhớ phải kiểm cả hai phía, và ghi tên tiên đề ở mỗi bước.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$xy\in G$ (đóng), đặt $z=y^{-1}x^{-1}\in G$.</span></div><div class="box def">Cần: $(xy)z=e$ và $z(xy)=e$.</div>`,
            say: "Bước một: vì G đóng nên x y thuộc G, và y nghịch đảo, x nghịch đảo đều tồn tại theo G ba, nên z bằng y nghịch đảo x nghịch đảo cũng thuộc G. Theo định nghĩa nghịch đảo ta cần hai đẳng thức: x y nhân z bằng e, và z nhân x y bằng e." },
          { html: R`<div class="step"><b class="n">2</b><span>Phía phải, kết hợp (G1)</span></div>$$(xy)(y^{-1}x^{-1})$$$$=x\big(y(y^{-1}x^{-1})\big)$$$$=x\big((yy^{-1})x^{-1}\big)$$`,
            say: "Bước hai, tính x y nhân z. Dùng kết hợp lần một, đưa x ra ngoài: x nhân, y nhân z. Dùng kết hợp lần hai trong ngoặc: y nhân y nghịch đảo x nghịch đảo bằng y y nghịch đảo, rồi nhân x nghịch đảo. Mục đích là để y đứng cạnh y nghịch đảo." },
          { html: R`<div class="step"><b class="n">3</b><span>G3, rồi G2, rồi G3</span></div>$$=x\,(e\,x^{-1})$$$$=x\,x^{-1}=e$$`,
            say: "Bước ba: theo G ba, y nhân y nghịch đảo bằng e. Theo G hai, e nhân x nghịch đảo bằng x nghịch đảo. Còn lại x nhân x nghịch đảo, lại theo G ba bằng e. Vậy phía thứ nhất đúng: x y nhân z bằng e." },
          { html: R`<div class="step"><b class="n">4</b><span>Phía trái (tương tự)</span></div>$$(y^{-1}x^{-1})(xy)$$$$=y^{-1}\big((x^{-1}x)\,y\big)$$$$=y^{-1}(ey)=e$$`,
            say: "Bước bốn, phía còn lại, z nhân x y. Kết hợp hai lần để gom x nghịch đảo với x: y nghịch đảo nhân, x nghịch đảo x rồi nhân y. Theo G ba, x nghịch đảo x bằng e. Theo G hai, e y bằng y. Cuối cùng y nghịch đảo nhân y bằng e." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận b)</span>$z$ là nghịch đảo của $xy$; nghịch đảo <b>duy nhất</b> ⇒ $(xy)^{-1}=y^{-1}x^{-1}$. $\square$</div>`,
            say: "Kết luận. z thỏa cả hai đẳng thức, nên z là một nghịch đảo của x y. Mà nghịch đảo là duy nhất theo nhận xét mục một chấm một. Vậy nghịch đảo của x y chính là y nghịch đảo x nghịch đảo. Câu cuối về tính duy nhất là chỗ nhiều bạn quên." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: giải phương trình", title: "Tìm ra công thức, không cần biết trước (≈ 1 phút)", scenes: [
        { title: "Giải (xy)z = e", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giải phương trình $(xy)z=e$ theo ẩn $z$. Dùng kết quả của câu a.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Giả sử chưa biết đáp án, hãy coi z là ẩn và giải phương trình x y nhân z bằng e. Nhân trái lần lượt với nghịch đảo của x, rồi của y.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$z=(xy)^{-1}$ tồn tại (G3) và $(xy)z=e$.</span></div><div class="step"><b class="n">2</b><span>Kết hợp: $x(yz)=e$.</span></div>`,
            say: "Bước một: phần tử x y thuộc G nên theo G ba nó có nghịch đảo, gọi là z, và x y nhân z bằng e. Bước hai: theo tính kết hợp, viết lại thành x nhân y z bằng e. Ta đã tách được x ra ngoài cùng bên trái." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân trái $x^{-1}$</span></div>$$x^{-1}\big(x(yz)\big)=x^{-1}e$$$$yz=x^{-1}$$`,
            say: "Bước ba: nhân hai vế bên trái với x nghịch đảo. Vế trái, theo kết hợp, nghịch đảo và đơn vị, còn lại y z. Vế phải, x nghịch đảo nhân e bằng x nghịch đảo, theo đơn vị. Vậy y z bằng x nghịch đảo." },
          { html: R`<div class="step"><b class="n">4</b><span>Nhân trái $y^{-1}$</span></div>$$z=y^{-1}x^{-1}$$<div class="callout">⇒ $(xy)^{-1}=y^{-1}x^{-1}$ ✔</div>`,
            say: "Bước bốn: nhân trái với y nghịch đảo, tương tự được z bằng y nghịch đảo nhân x nghịch đảo. Vì z là nghịch đảo của x y nên đẳng thức cần chứng minh đã ra. Cách này tìm ra công thức, rất có ích khi đề không cho trước đáp án." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1 nhân trái</td><td>≈ 1 phút</td><td>🏆</td></tr><tr><td>a2 ánh xạ</td><td>≈ 1 phút</td><td>hiểu sâu</td></tr><tr><td>b1 kiểm tra</td><td>≈ 1,5 phút</td><td>🏆</td></tr><tr><td>b2 giải pt</td><td>≈ 1 phút</td><td>không cho đáp án</td></tr></table>`,
            say: "So sánh. Câu a, nhân trái nghịch đảo khoảng một phút, là lựa chọn chính; cách ánh xạ cũng một phút, giúp hiểu sâu. Câu b, kiểm tra trực tiếp khoảng một phút rưỡi, nên chọn; giải phương trình khoảng một phút, hữu ích khi đề không cho trước công thức." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> cho cả hai câu: đề đã cho sẵn đẳng thức nên chỉ cần kiểm tra.</div>`,
            say: "Cho bài này, cách một cho cả hai câu. Đề đã đưa sẵn công thức, nên việc của em là kiểm tra, không phải đi tìm. Bài này chỉ có một hướng suy nghĩ, các cách còn lại chỉ là cách trình bày khác." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Muốn chứng minh $z=w^{-1}$: kiểm $wz=e$ và $zw=e$, rồi nêu tính duy nhất.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự: muốn chứng minh một phần tử z là nghịch đảo của w, chỉ cần kiểm tra w nhân z bằng e và z nhân w bằng e, rồi nêu rằng nghịch đảo duy nhất. Còn muốn giản ước thì nhân cả hai vế với nghịch đảo, cùng một phía." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Liên hệ, hình ảnh nhớ và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Đi tất rồi đi giày</span>Cởi: giày <b>trước</b>, tất <b>sau</b>.<br>$(xy)^{-1}=y^{-1}x^{-1}$</div>`,
            say: "Hình ảnh để nhớ thứ tự. Buổi sáng em đi tất trước rồi đi giày sau. Buổi tối cởi ra thì phải cởi giày trước, rồi mới cởi tất. Muốn hoàn tác hai việc liên tiếp thì hoàn tác theo thứ tự ngược lại. Cho nên nghịch đảo của x y là y nghịch đảo rồi mới x nghịch đảo." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.4 — ma trận</span>$A,B$ khả nghịch:<br>$$(AB)^{-1}=B^{-1}A^{-1}$$</div>`,
            say: "Liên hệ với chương hai, mục hai chấm bốn: với hai ma trận vuông khả nghịch A và B, nghịch đảo của A B bằng B nghịch đảo nhân A nghịch đảo. Đó chính là câu b của bài này, vì các ma trận khả nghịch cùng phép nhân lập thành một nhóm không giao hoán." },
          { html: R`<div class="box ex">$$x=\begin{pmatrix}1&1\\0&1\end{pmatrix}$$$$y=\begin{pmatrix}1&0\\1&1\end{pmatrix}$$</div>$$(xy)^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$$`,
            say: "Kiểm tra bằng ma trận cụ thể. Lấy x là ma trận dòng một một một, dòng hai không một. y là ma trận dòng một một không, dòng hai một một. Khi đó nghịch đảo của x y là ma trận dòng một một, trừ một, dòng hai trừ một, hai. Bằng đúng y nghịch đảo nhân x nghịch đảo." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: $x^{-1}y^{-1}$</span>$$x^{-1}y^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$$khác $(xy)^{-1}$. Chỉ bằng khi giao hoán.</div>`,
            say: "Còn nếu viết sai thứ tự, x nghịch đảo nhân y nghịch đảo, được ma trận dòng một hai, trừ một, dòng hai trừ một, một, khác hẳn. Hai thứ tự chỉ cho cùng kết quả khi x và y giao hoán với nhau, chẳng hạn trong nhóm Abel. Đừng bao giờ tự ý đổi chỗ khi chưa biết nhóm có giao hoán." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy câu a: nhân lệch phía</span>Nhân $a^{-1}$ bên trái ở cả hai vế, không trái một vế, phải vế kia.</div><div class="box ex">$\mathbb Z_6$: $[2][1]=[2][4]$ nhưng $[1]\ne[4]$.</div>`,
            say: "Bẫy của câu a: nhân nghịch đảo bên trái ở vế này nhưng bên phải ở vế kia là sai. Thêm một điều thú vị: trong Z sáu với phép nhân, lớp hai nhân lớp một bằng lớp hai nhân lớp bốn, mà lớp một khác lớp bốn. Giản ước hỏng vì lớp hai không khả nghịch, nên tiên đề G ba rất cần thiết." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>a) $ax=ay\Rightarrow x=y$<br>b) $(xy)^{-1}=y^{-1}x^{-1}$</div><div class="chips"><span class="chip c1">G1 kết hợp</span><span class="chip c2">G2 đơn vị</span><span class="chip c3">G3 nghịch đảo</span></div>`,
            say: "Tóm tắt. Trong mọi nhóm, ta được giản ước bên trái, và nghịch đảo của một tích bằng tích các nghịch đảo theo thứ tự ngược lại. Công cụ chỉ có ba tiên đề: kết hợp, đơn vị, nghịch đảo, cùng tính duy nhất của nghịch đảo." },
          { html: R`<div class="callout">🎯 Tự luyện: chứng minh giản ước bên phải $xa=ya\Rightarrow x=y$, và $(x^{-1})^{-1}=x$.</div>`,
            say: "Bài tự luyện: chứng minh luật giản ước bên phải, nếu x a bằng y a thì x bằng y, và chứng minh nghịch đảo của nghịch đảo x chính là x. Cả hai đều dùng đúng kỹ thuật của video này, em hãy ghi rõ tiên đề ở mỗi dấu bằng." }
        ]}
      ]}
    ]
  };
})();
