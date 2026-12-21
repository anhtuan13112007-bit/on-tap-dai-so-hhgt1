/* Video giải bài — Chương 1, x3: Bài bổ sung 3 — giao điểm của đường thẳng và mặt phẳng */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/x3"] = {
    id: "g-x3", title: "Bài bổ sung 3 — Giao điểm của đường thẳng tham số và mặt phẳng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 3</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm giao điểm của đường thẳng $\Delta$ với mặt phẳng $P$:$$\Delta:\begin{cases}x=1+t\\y=2-t\\z=3t\end{cases}$$$$P: x+y+z-6=0$$</div>`,
            say: "Chào em. Đây là video của bài bổ sung ba, chương một. Đường thẳng đen ta cho bằng phương trình tham số: x bằng một cộng t, y bằng hai trừ t, z bằng ba t. Mặt phẳng P có phương trình x cộng y cộng z trừ sáu bằng không. Đề yêu cầu tìm giao điểm của đường thẳng và mặt phẳng." },
          { html: R`<div class="chips"><span class="chip c1">$\vec v=(1,-1,3)$</span><span class="chip c2">$M_0(1,2,0)$</span><span class="chip c3">$\vec n=(1,1,1)$</span></div><div class="callout">Đáp số là một <b>điểm</b> (ba tọa độ), không phải giá trị của $t$.</div>`,
            say: "Thầy gạch chân. Đường thẳng đi qua M không là một, hai, không, có vector chỉ phương một, trừ một, ba: đó là các số đi cùng t. Mặt phẳng có vector pháp tuyến một, một, một. Đề hỏi giao điểm, nên đáp số cuối cùng phải là một điểm có ba tọa độ, chứ không dừng ở giá trị của t." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Bài toán 2 — đường và mặt", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Giao đường – mặt</span><span class="chip c2">Bài toán 2 — Ch. I §4.3</span></div><div class="callout">Một điểm của $\Delta$ được xác định bởi <b>một</b> số $t$. Giao điểm ứng với $t$ làm điểm đó thỏa phương trình của $P$.</div>`,
            say: "Nhận diện. Đây là bài toán giao giữa đường thẳng và mặt phẳng, Bài toán hai trong chương một mục bốn chấm ba. Ý tưởng rất gọn: mỗi điểm trên đường thẳng được xác định bởi một số t. Giao điểm ứng với giá trị t làm cho điểm đó thỏa phương trình mặt phẳng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: thay tham số — 1 phút</span></div><div class="chips"><span class="chip c2">Cách 2: khử $t$ — 1 phút</span></div><div class="chips"><span class="chip c3">Cách 3: Cramer — 4 phút</span></div>`,
            say: "Bài có ba cách. Cách một thay tham số của đường thẳng vào phương trình mặt phẳng, khoảng một phút. Cách hai khử t để viết đường thẳng thành giao của hai mặt phẳng, rồi giải cùng phương trình của P, cũng khoảng một phút. Cách ba giải hệ ba phương trình bằng quy tắc Cramer ở chương năm, khoảng bốn phút." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Ý nghĩa của hệ số của t", scenes: [
        { title: "Một phương trình, ba khả năng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1, §4.3 — Bài toán 2</span>Thay $M_0+t\vec v$ vào $P$ được $$mt+c=0$$với $m=Aa+Bb+Cc$,<br>$c=Ax_0+By_0+Cz_0+D$.</div>`,
            say: "Lý thuyết chính, Bài toán hai. Đường qua M không với chỉ phương a, b, c. Thay điểm M không cộng t v vào phương trình mặt phẳng, ta được một phương trình dạng m t cộng c bằng không. Trong đó m là A a cộng B b cộng C c, tức tích vô hướng của pháp tuyến và chỉ phương, còn c là giá trị vế trái tại M không." },
          { html: R`<table class="mini"><tr><td><b>$m$</b></td><td><b>$c$</b></td><td><b>Nghiệm $t$</b></td><td><b>Vị trí</b></td></tr><tr><td>$\ne0$</td><td>bất kỳ</td><td>một</td><td>cắt</td></tr><tr><td>$=0$</td><td>$\ne0$</td><td>vô nghiệm</td><td>song song</td></tr><tr><td>$=0$</td><td>$=0$</td><td>mọi $t$</td><td>nằm trong</td></tr></table>`,
            say: "Phương trình bậc nhất m t cộng c bằng không có ba khả năng. Nếu m khác không thì có đúng một nghiệm t, đường cắt mặt tại một điểm. Nếu m bằng không và c khác không thì vô nghiệm, đường song song với mặt. Nếu cả m và c đều bằng không thì mọi t đều thỏa, đường nằm trong mặt." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao $m$ quyết định</span>$m=\langle\vec n,\vec v\rangle$. $m=0$ nghĩa là $\vec v\perp\vec n$: đường đi <b>dọc theo</b> mặt, không tiến lại gần cũng không ra xa mặt.</div>`,
            say: "Vì sao m đóng vai trò quyết định. m là tích vô hướng của pháp tuyến và chỉ phương. Nếu nó bằng không thì chỉ phương vuông góc với pháp tuyến, nghĩa là đường thẳng đi dọc theo mặt phẳng, không tiến gần mà cũng không rời xa. Lúc đó hoặc nó nằm luôn trong mặt, hoặc nó cách mặt một khoảng không đổi." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §3.5 · Ch. V §4.2 — cho Cách 2, 3</span>Khử $t$ biến $\Delta$ thành hai phương trình. Ghép với $P$ được hệ 3 ẩn. Nếu $\det\ne0$ thì Cramer: $$x=\frac{D_x}{D}$$$$y=\frac{D_y}{D}$$$$z=\frac{D_z}{D}$$</div>`,
            say: "Lý thuyết cho cách hai và cách ba. Khử t từ phương trình tham số, ta được đường thẳng dưới dạng hai phương trình bậc nhất. Ghép thêm phương trình mặt phẳng P thì có hệ ba phương trình ba ẩn, giải bằng khử Gauss ở chương hai, hoặc bằng quy tắc Cramer ở chương năm khi định thức khác không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — thay tham số vào mặt phẳng", title: "Một phương trình một ẩn (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Thay $x,y,z$ theo $t$ vào $P$, giải $t$, rồi tìm điểm.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Thay x, y, z theo t vào phương trình mặt phẳng, giải tìm t, rồi nhớ thay ngược vào đường thẳng để lấy tọa độ giao điểm.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Thay vào $x+y+z-6=0$:</span></div>$$(1+t)+(2-t)+3t-6=0$$`,
            say: "Bước một: thay vào vế trái của P. Chỗ x viết một cộng t, chỗ y viết hai trừ t, chỗ z viết ba t, rồi trừ sáu, tất cả bằng không. Em nên để từng cụm trong ngoặc để không nhầm dấu của y." },
          { html: R`<div class="step"><b class="n">2</b><span>Gom $t$: $\ t-t+3t=3t$</span></div><div class="step"><b class="n">3</b><span>Gom số: $\ 1+2-6=-3$</span></div>$$3t-3=0\ \Rightarrow\ t=1$$`,
            say: "Bước hai: gom các số hạng chứa t. Một t trừ một t cộng ba t bằng ba t. Bước ba: gom số tự do: một cộng hai trừ sáu bằng trừ ba. Phương trình còn ba t trừ ba bằng không, nên t bằng một. Hệ số của t bằng ba khác không, đúng là đường cắt mặt tại một điểm." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay $t=1$ vào $\Delta$:</span></div>$$x=1+1=2$$$$y=2-1=1$$$$z=3\cdot1=3$$<div class="callout">Thử: $2+1+3-6=0$ ✔. Giao điểm $(2,1,3)$.</div>`,
            say: "Bước bốn: thay t bằng một vào đường thẳng. x bằng một cộng một bằng hai, y bằng hai trừ một bằng một, z bằng ba nhân một bằng ba. Thử vào mặt phẳng: hai cộng một cộng ba trừ sáu bằng không. Vậy giao điểm là hai, một, ba." }
        ]},
        { title: "Đổi mặt phẳng để thấy ba khả năng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Vẫn đường $\Delta$ đó. Vị trí của $\Delta$ so với $x+y-6=0$, và so với $x+y-3=0$?</div>`,
            say: "Để hiểu hệ số của t, mình giữ nguyên đường thẳng và đổi mặt phẳng. Câu hỏi: đường đen ta nằm thế nào so với mặt x cộng y trừ sáu bằng không, và so với mặt x cộng y trừ ba bằng không. Em hãy dừng video và thử thay tham số trước.", wait: 60 },
          { html: R`<div class="box warn"><span class="lbl">Mặt $x+y-6=0$</span>$(1+t)+(2-t)-6=0$<br>tức $0\cdot t-3=0$: <b>vô nghiệm</b> ⇒ $\Delta$ song song với mặt.</div>`,
            say: "Với mặt x cộng y trừ sáu bằng không: thay vào được một cộng t cộng hai trừ t trừ sáu, tức không nhân t trừ ba bằng không. Không có t nào thỏa, nên đường thẳng không gặp mặt phẳng, nó song song với mặt. Ở đây m bằng không, c bằng trừ ba." },
          { html: R`<div class="box sum"><span class="lbl">Mặt $x+y-3=0$</span>$(1+t)+(2-t)-3=0$<br>tức $0\cdot t+0=0$: <b>đúng với mọi $t$</b> ⇒ $\Delta$ nằm trong mặt.</div>`,
            say: "Với mặt x cộng y trừ ba bằng không: thay vào được một cộng t cộng hai trừ t trừ ba, tức không bằng không, đúng với mọi t. Mọi điểm của đường đều thuộc mặt, nên đường nằm trong mặt phẳng. Ở đây cả m và c đều bằng không. Em để ý phương trình x cộng y bằng ba, ta sẽ gặp lại nó ở cách hai." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — khử t thành hệ phương trình", title: "Hai phương trình của đường ghép với P (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khử $t$ từ phương trình của $\Delta$ để được hai phương trình, rồi giải cùng $P$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Tìm hai hệ thức giữa x, y, z không còn t, rồi ghép với phương trình của P và giải hệ. Gợi ý: thử cộng x với y xem sao.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$x=1+t$, $y=2-t$. Cộng lại, $t$ triệt tiêu:</span></div>$$x+y=3$$<div class="step"><b class="n">2</b><span>$t=x-1$ thế vào $z=3t$:</span></div>$$3x-z=3$$`,
            say: "Bước một: cộng x và y, t triệt tiêu, được x cộng y bằng ba. Đây chính là mặt phẳng chứa đường thẳng mà ta vừa gặp. Bước hai: từ x bằng một cộng t suy ra t bằng x trừ một, thế vào z bằng ba t được z bằng ba x trừ ba, tức ba x trừ z bằng ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Thế $x+y=3$ vào $x+y+z=6$:</span></div>$$z=3$$<div class="step"><b class="n">4</b><span>$3x=3+z=6$, nên $x=2$; $\ y=3-x=1$</span></div>`,
            say: "Bước ba: trong phương trình của P, cụm x cộng y bằng đúng ba, nên ba cộng z bằng sáu, z bằng ba ngay. Bước bốn: ba x bằng ba cộng z bằng sáu, nên x bằng hai, rồi y bằng ba trừ hai bằng một. Giao điểm hai, một, ba, khớp cách một." },
          { html: R`<div class="callout">Cách 2 nhanh vì $\Delta$ có <b>tổng không đổi</b> $x+y=3$ và $P$ chứa đúng cụm $x+y$. Không có may mắn đó thì Cách 1 gọn hơn.</div>`,
            say: "Vì sao cách hai nhanh ở bài này: đường thẳng có tổng x cộng y không đổi, mà phương trình mặt phẳng lại chứa đúng cụm x cộng y, nên z hiện ra ngay. Đây là may mắn của đề. Gặp đường và mặt bất kỳ thì việc khử t tốn thêm công, cách một gọn hơn." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — quy tắc Cramer", title: "Giải hệ ba mặt phẳng (≈ 4 phút)", scenes: [
        { title: "Tính bốn định thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giải hệ bằng Cramer:<br>$x+y=3$<br>$3x-z=3$<br>$x+y+z=6$</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Dùng hệ ba phương trình: x cộng y bằng ba, ba x trừ z bằng ba, và x cộng y cộng z bằng sáu. Tính định thức hệ số, rồi ba định thức D x, D y, D z.", wait: 90 },
          { html: R`$$D=\begin{vmatrix}1&1&0\\3&0&-1\\1&1&1\end{vmatrix}$$$$=1\cdot(0+1)-1\cdot(3+1)=-3$$<div class="callout">$D\ne0$: hệ có đúng một nghiệm.</div>`,
            say: "Định thức hệ số, khai triển theo dòng một, số hạng thứ ba bằng không. Số hạng đầu: một nhân, không nhân một trừ trừ một nhân một, bằng một. Số hạng hai: trừ một nhân, ba nhân một trừ trừ một nhân một, bằng trừ bốn. Tổng bằng trừ ba, khác không, nên hệ có đúng một nghiệm." },
          { html: R`$$D_x=\begin{vmatrix}3&1&0\\3&0&-1\\6&1&1\end{vmatrix}$$$$=3\cdot1-1\cdot(3+6)=-6$$`,
            say: "D x: thay cột một bằng cột vế phải ba, ba, sáu. Khai triển dòng một: ba nhân, không nhân một trừ trừ một nhân một, bằng ba. Trừ một nhân, ba nhân một trừ trừ một nhân sáu, bằng trừ chín. Vậy D x bằng ba trừ chín, bằng trừ sáu." },
          { html: R`$$D_y=\begin{vmatrix}1&3&0\\3&3&-1\\1&6&1\end{vmatrix}$$$$=1\cdot(3+6)-3\cdot(3+1)=-3$$`,
            say: "D y: thay cột hai bằng cột vế phải. Khai triển dòng một: một nhân, ba nhân một trừ trừ một nhân sáu, bằng chín. Trừ ba nhân, ba nhân một trừ trừ một nhân một, bằng trừ mười hai. Vậy D y bằng chín trừ mười hai, bằng trừ ba." },
          { html: R`$$D_z=\begin{vmatrix}1&1&3\\3&0&3\\1&1&6\end{vmatrix}$$$$=1(-3)-1(15)+3(3)=-9$$`,
            say: "D z: thay cột ba bằng cột vế phải. Khai triển dòng một. Số hạng đầu: một nhân, không nhân sáu trừ ba nhân một, bằng trừ ba. Số hạng hai: trừ một nhân, ba nhân sáu trừ ba nhân một, bằng trừ mười lăm. Số hạng ba: ba nhân, ba nhân một trừ không, bằng chín. Tổng bằng trừ chín." },
          { html: R`$$x=\frac{-6}{-3}=2$$$$y=\frac{-3}{-3}=1$$$$z=\frac{-9}{-3}=3$$<div class="callout">Giao điểm $(2,1,3)$ ✔ — khớp Cách 1 và Cách 2.</div>`,
            say: "Theo Cramer, x bằng D x chia D bằng hai, y bằng D y chia D bằng một, z bằng D z chia D bằng ba. Giao điểm hai, một, ba, khớp hai cách trước. Lưu ý định thức D khác không cũng nói điều mà hệ số m khác không đã nói: đường cắt mặt tại đúng một điểm." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Thay $t$</td><td>Ch. I §4.1, §4.3</td><td>≈ 1 phút</td><td>🏆 mọi bài</td></tr><tr><td>2 Khử $t$</td><td>Ch. I, II §3.5</td><td>≈ 1 phút</td><td>tổng không đổi</td></tr><tr><td>3 Cramer</td><td>Ch. V §4.2</td><td>≈ 4 phút</td><td>đường là giao 2 mặt</td></tr></table>`,
            say: "Bảng so sánh. Cách một thay tham số, khoảng một phút, dùng được cho mọi bài. Cách hai khử t, khoảng một phút, nhanh ngang cách một khi đường có tổng không đổi như x cộng y bằng ba. Cách ba Cramer, khoảng bốn phút, chỉ đáng dùng khi đường đã cho sẵn dạng giao hai mặt phẳng." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này và cả loại bài</span><b>Cách 1</b>: một phương trình, một ẩn. Đường cho dạng giao hai mặt: giải hệ 3 ẩn (khử Gauss hoặc Cramer).</div>`,
            say: "Kết luận: chọn cách một cho mọi bài giao đường và mặt cho bằng tham số, vì chỉ có một phương trình một ẩn. Nếu đề cho đường dưới dạng giao của hai mặt phẳng thì không cần tham số hóa, ghép ngay thành hệ ba phương trình ba ẩn và giải bằng khử Gauss hoặc Cramer." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn trước đáp số và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Biết trước số giao điểm</span>$\langle\vec v,\vec n\rangle=1-1+3=3\ne0$ ⇒ đúng <b>một</b> giao điểm. Nếu bằng $0$: song song hoặc nằm trong.</div>`,
            say: "Mẹo nhìn nhanh. Trước khi thay, nhẩm tích vô hướng của chỉ phương và pháp tuyến: một trừ một cộng ba bằng ba, khác không. Vậy biết trước có đúng một giao điểm. Nếu tích này bằng không thì đừng cố giải t, hãy thử ngay điểm đi qua M không vào phương trình mặt: thỏa thì đường nằm trong mặt, không thỏa thì đường song song với mặt." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại — 10 giây</span>$2+1+3=6$ ✔ và $(2,1,3)$ ứng với $t=1$ ở cả ba tọa độ ✔</div>`,
            say: "Thử lại trong mười giây, hai việc. Một: thay điểm vào mặt phẳng, hai cộng một cộng ba bằng sáu. Hai: kiểm tra điểm thuộc đường thẳng, từ x bằng hai suy ra t bằng một, rồi y bằng hai trừ một bằng một và z bằng ba đều khớp. Phải thỏa cả hai mới đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Tìm được $t=1$ rồi dừng: đề hỏi <b>điểm</b>.<br>• Sai dấu ở $y=2-t$.<br>• Đọc nhầm $M_0$: $z=3t$ nên $z_0=0$, không phải $3$.</div>`,
            say: "Các bẫy hay gặp. Một: tìm được t bằng một rồi dừng, trong khi đề hỏi điểm, phải thay lại vào đường thẳng. Hai: quên dấu trừ ở y bằng hai trừ t. Ba: đọc nhầm điểm đi qua của đường thẳng: z bằng ba t nên điểm M không có cao độ bằng số không, còn số ba là thành phần của chỉ phương." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$t=1$, giao điểm $(2,1,3)$.</div><div class="chips"><span class="chip c1">$m\ne0$: cắt</span><span class="chip c2">$m=0$, $c\ne0$: song song</span><span class="chip c3">$m=c=0$: nằm trong</span></div>`,
            say: "Tóm tắt. Đáp số: giá trị t bằng một, giao điểm là hai, một, ba. Ghi nhớ ba khả năng theo phương trình m t cộng c bằng không: m khác không thì cắt tại một điểm; m bằng không mà c khác không thì song song; cả m và c bằng không thì đường nằm trong mặt." },
          { html: R`<div class="callout">🎯 Đề thi: <b>thay tham số vào mặt phẳng</b>, giải $t$, rồi <b>thay ngược</b> vào $\Delta$ để lấy điểm. Thử điểm vào $P$.</div>`,
            say: "Chiến lược thi: thay tham số vào mặt phẳng, giải tìm t, thay ngược vào đường thẳng để lấy điểm, rồi thử điểm vào mặt phẳng. Kỹ thuật này còn dùng lại ở bài hình chiếu và điểm đối xứng, nên em hãy luyện cho thật thành thạo. Em tự làm lại bài này không nhìn video nhé." }
        ]}
      ]}
    ]
  };
})();
