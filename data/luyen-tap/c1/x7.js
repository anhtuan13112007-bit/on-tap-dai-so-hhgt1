/* Video giải bài — Chương 1, x7: Bổ sung (mặt phẳng chứa đường thẳng và song song đường thẳng khác) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/x7"] = {
    id: "g-x7", title: "Bài bổ sung 7 — Lập phương trình mặt phẳng chứa một đường thẳng và song song một đường thẳng khác", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 7</h3><div class="box q"><span class="lbl">Đề bài</span>Lập phương trình mặt phẳng chứa đường thẳng $D:\ x=1+t,\ y=2t,\ z=-1+t$ và song song với đường thẳng $D'$ có chỉ phương $\vec v'=(2,-1,1)$.</div>`,
            say: "Chào em. Đây là video bài bổ sung bảy, chương một. Đề yêu cầu lập phương trình mặt phẳng chứa đường thẳng D, có phương trình tham số x bằng một cộng t, y bằng hai t, z bằng trừ một cộng t, và song song với đường thẳng D phẩy có chỉ phương v phẩy bằng hai, trừ một, một." },
          { html: R`<div class="chips"><span class="chip c1">chứa $D$ ⇒ điểm $+$ chỉ phương</span><span class="chip c2">song song $D'$ ⇒ thêm chỉ phương</span></div><div class="callout">$D$: điểm $M_0(1,0,-1)$, $\vec v=(1,2,1)$.<br>Đề <b>chỉ cho chỉ phương</b> của $D'$, không cho điểm của $D'$.</div>`,
            say: "Thầy gạch chân. Cụm chứa đường D cho ta hai thứ: một điểm và một chỉ phương của mặt phẳng. Đọc từ tham số, điểm là một, không, trừ một, chỉ phương là một, hai, một. Cụm song song với D phẩy cho thêm một chỉ phương nữa. Chú ý đề chỉ cho chỉ phương của D phẩy, không cho điểm nào của nó." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 6 — Mặt phẳng</span>Có $M_0(1,0,-1)$ và hai chỉ phương $\vec v,\vec v'$ <b>không tỉ lệ</b> ⇒ xác định đúng một mặt phẳng.</div>`,
            say: "Nhận diện. Đây là dạng sáu, lập phương trình mặt phẳng. Sau khi đọc đề ta có một điểm và hai chỉ phương. Vector một, hai, một và vector hai, trừ một, một không tỉ lệ, nên chúng xác định đúng một mặt phẳng. Bài trở thành bài quen thuộc: mặt phẳng qua điểm với hai chỉ phương." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tích hữu hướng — Ch. I §3.6, §4.2</span></div><div class="chips"><span class="chip c2">Cách 2: định thức — Ch. I §3.7, Ch. V §3.2</span></div><div class="chips"><span class="chip c3">Cách 3: khử tham số — Ch. I §4.2, Ch. II §3.5</span></div><div class="chips"><span class="chip c4">Cách 4: chùm mặt phẳng — <b>ngoài giáo trình</b></span></div>`,
            say: "Có bốn cách. Cách một, tích hữu hướng. Cách hai, định thức cấp ba. Cách ba, viết phương trình tham số rồi khử hai tham số. Cách bốn, dùng chùm mặt phẳng đi qua D, đây là kiến thức ngoài giáo trình, thầy giới thiệu thêm để em tham khảo." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Phương trình mặt phẳng, song song, tham số, chùm", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2</span>Mặt phẳng qua $M_0$, vector pháp $\vec n=(A,B,C)$:</div>$$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$$<div class="callout">Đường song song (hoặc nằm trong) $P$ ⇒ chỉ phương của nó $\perp\vec n$.</div>`,
            say: "Nhắc lại, chương một mục bốn chấm hai. Mặt phẳng qua M không với vector pháp A, B, C có phương trình A nhân x trừ x không, cộng B nhân y trừ y không, cộng C nhân z trừ z không, bằng không. Một đường thẳng song song hoặc nằm trong mặt phẳng thì chỉ phương của nó vuông góc với vector pháp." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — cho Cách 1</span>$\vec n=\vec v\times\vec v'$ vuông góc cả $\vec v$ lẫn $\vec v'$.</div><div class="box def"><span class="lbl">Ch. I §3.7 · Ch. V §3.2 — cho Cách 2</span>$M\in P\iff$ định thức của $\overrightarrow{M_0M},\vec v,\vec v'$ bằng $0$.</div>`,
            say: "Cho cách một: tích hữu hướng của v và v phẩy vuông góc với cả hai, nên chính là vector pháp. Cho cách hai: điểm M thuộc mặt phẳng khi ba vector M không M, v, v phẩy đồng phẳng, tức định thức cấp ba lập từ tọa độ của chúng bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 · Ch. II §3.5 — cho Cách 3</span></div>$$M=M_0+s\vec v+t\vec v'$$<div class="callout">Khử $s,t$ từ ba phương trình tọa độ.</div>`,
            say: "Cho cách ba: mọi điểm M của mặt phẳng viết được dạng M không cộng s nhân v cộng t nhân v phẩy. Đó là ba phương trình theo hai tham số s và t. Khử được s và t thì còn một phương trình chỉ chứa x, y, z." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — cho Cách 4</span>Nếu $D$ là giao của $F=0$ và $G=0$, thì mọi mặt phẳng chứa $D$ có dạng</div>$$\alpha F+\beta G=0$$<div class="callout">$\alpha,\beta$ không đồng thời bằng $0$. Gọi là <b>chùm mặt phẳng</b>.</div>`,
            say: "Cho cách bốn, là kiến thức ngoài giáo trình. Nếu đường D là giao của hai mặt phẳng F bằng không và G bằng không, thì mọi mặt phẳng chứa D đều viết được dạng alpha F cộng beta G bằng không, với alpha và beta không cùng bằng không. Họ mặt phẳng đó gọi là chùm mặt phẳng qua D." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tích hữu hướng", title: "Vector pháp bằng tích hai chỉ phương (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Đọc $M_0,\vec v$ từ $D$; tính $\vec n=\vec v\times\vec v'$; viết phương trình.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Đọc điểm và chỉ phương của D từ phương trình tham số, tính tích hữu hướng của hai chỉ phương bằng che cột, rồi viết phương trình mặt phẳng.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$t=0$: $M_0(1,0,-1)$; hệ số của $t$: $\vec v=(1,2,1)$</span></div>`,
            say: "Bước một. Muốn đọc một điểm trên D, cho t bằng không: x bằng một, y bằng không, z bằng trừ một. Vậy M không là một, không, trừ một. Chỉ phương là hệ số của t trong ba phương trình: một, hai, một. Chú ý y bằng hai t nên tọa độ y của điểm là không." },
          { html: R`$$\begin{matrix}1&2&1\\2&-1&1\end{matrix}$$$$n_1=2\cdot1-1\cdot(-1)=3$$$$n_2=-(1\cdot1-1\cdot2)=1$$$$n_3=1\cdot(-1)-2\cdot2=-5$$`,
            say: "Bước hai, tính tích hữu hướng. Hàng trên là một, hai, một, hàng dưới là hai, trừ một, một. Che cột một: hai nhân một trừ một nhân trừ một, bằng ba. Che cột hai: một trừ hai bằng trừ một, đổi dấu thành một. Che cột ba: một nhân trừ một trừ hai nhân hai, bằng trừ năm." },
          { html: R`$$\vec n=(3,1,-5)$$<div class="box ex"><span class="lbl">Thử 10 giây</span>$\langle\vec n,\vec v\rangle=3+2-5=0$ ✔<br>$\langle\vec n,\vec v'\rangle=6-1-5=0$ ✔</div>`,
            say: "Vậy vector pháp n bằng ba, một, trừ năm. Thử ngay: n nhân v bằng ba cộng hai trừ năm bằng không, tốt. n nhân v phẩy bằng sáu trừ một trừ năm bằng không, tốt. Vector pháp vuông góc với cả hai chỉ phương." },
          { html: R`<div class="step"><b class="n">3</b><span>Qua $M_0(1,0,-1)$:</span></div>$$3(x-1)+y-5(z+1)=0$$$$3x+y-5z-8=0$$`,
            say: "Bước ba, viết phương trình qua M không: ba nhân x trừ một, cộng một nhân y, trừ năm nhân z cộng một, bằng không. Khai triển: trừ ba và trừ năm cộng lại được trừ tám. Phương trình là ba x cộng y trừ năm z trừ tám bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Thử hai điểm của $D$</span>$t=0$, $(1,0,-1)$: $3+5-8=0$ ✔<br>$t=1$, $(2,2,0)$: $6+2-8=0$ ✔</div><div class="callout">Hai điểm của $D$ thuộc $P$ ⇒ cả $D$ nằm trong $P$.</div>`,
            say: "Kiểm tra mặt phẳng có chứa D không. Lấy hai điểm của D. Với t bằng không: ba cộng năm trừ tám bằng không. Với t bằng một, điểm hai, hai, không: sáu cộng hai trừ tám bằng không. Hai điểm phân biệt của D cùng thuộc mặt phẳng thì cả đường D nằm trong mặt phẳng. Cách một mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức", title: "Ba vector đồng phẳng (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết định thức cấp 3 với dòng 1 là $\overrightarrow{M_0M}$, hai dòng sau là $\vec v,\vec v'$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết định thức cấp ba: dòng một là vector M không M, hai dòng sau là v và v phẩy. Cho định thức bằng không và khai triển theo dòng một.", wait: 60 },
          { html: R`$$\begin{vmatrix}x-1&y&z+1\\1&2&1\\2&-1&1\end{vmatrix}=0$$<div class="callout">$\overrightarrow{M_0M}=(x-1,\ y,\ z+1)$.</div>`,
            say: "Vector M không M bằng x trừ một, y, z cộng một. Đặt làm dòng một, dòng hai là một, hai, một, dòng ba là hai, trừ một, một. Ba vector đồng phẳng vì cùng thuộc mặt phẳng, nên định thức này bằng không." },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển theo dòng 1:</span></div>$$3(x-1)+1\cdot y-5(z+1)=0$$$$3x+y-5z-8=0$$`,
            say: "Khai triển theo dòng một, dấu cộng, trừ, cộng. Định thức con của x trừ một là hai cộng một bằng ba. Của y là một trừ hai bằng trừ một, kèm dấu trừ thành cộng một. Của z cộng một là trừ một trừ bốn bằng trừ năm. Ra ba x cộng y trừ năm z trừ tám bằng không, giống cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Khử hai tham số", title: "Không cần tích hữu hướng (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Viết $x,y,z$ theo $s,t$; rút $t$ từ $x-z$; rút $s$; thế vào $y$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Viết phương trình tham số của mặt phẳng với hai tham số s và t, rút s, t từ hai phương trình rồi thế vào phương trình còn lại.", wait: 90 },
          { html: R`$$\begin{cases}x=1+s+2t\\y=2s-t\\z=-1+s+t\end{cases}$$<div class="callout">Hệ số của $s$ là $\vec v$, của $t$ là $\vec v'$.</div>`,
            say: "Phương trình tham số của mặt phẳng: x bằng một cộng s cộng hai t, y bằng hai s trừ t, z bằng trừ một cộng s cộng t. Phần s lấy từ chỉ phương v, phần t lấy từ chỉ phương v phẩy." },
          { html: R`<div class="step"><b class="n">1</b><span>(1) $-$ (3):</span></div>$$x-z=2+t$$$$t=x-z-2$$`,
            say: "Bước một. Lấy phương trình một trừ phương trình ba: s trừ s bằng không, nên s biến mất. Một trừ trừ một bằng hai, hai t trừ t bằng t. Vậy x trừ z bằng hai cộng t, tức t bằng x trừ z trừ hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Từ (3): $s=z+1-t$</span></div>$$s=2z-x+3$$`,
            say: "Bước hai. Từ phương trình ba, s bằng z cộng một trừ t. Thay t: z cộng một trừ x cộng z cộng hai, bằng hai z trừ x cộng ba. Vậy s bằng hai z trừ x cộng ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Thế vào (2): $y=2s-t$</span></div>$$y=-3x+5z+8$$$$3x+y-5z-8=0$$`,
            say: "Bước ba. y bằng hai s trừ t. Hai s là bốn z trừ hai x cộng sáu; trừ t là trừ x cộng z cộng hai. Cộng lại: trừ ba x cộng năm z cộng tám. Chuyển vế được ba x cộng y trừ năm z trừ tám bằng không, đúng như hai cách trên." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Chùm mặt phẳng (ngoài giáo trình)", title: "Mọi mặt phẳng chứa D (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Viết $D$ thành giao hai mặt phẳng, lập chùm, rồi dùng điều kiện $\vec n\perp\vec v'$.</div>`,
            say: "Cách bốn, kiến thức ngoài giáo trình. Em hãy dừng video và thử làm theo cách này trước. Đổi D thành giao của hai mặt phẳng, viết chùm mặt phẳng chứa D, rồi chọn mặt phẳng có vector pháp vuông góc với v phẩy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$t=x-1$, thay vào $y=2t$ và $z=-1+t$:</span></div>$$F=2x-y-2=0$$$$G=x-z-2=0$$`,
            say: "Bước một, đổi D sang giao hai mặt phẳng. Từ x bằng một cộng t ta có t bằng x trừ một. Thay vào y bằng hai t được hai x trừ y trừ hai bằng không. Thay vào z bằng trừ một cộng t được z bằng x trừ hai, tức x trừ z trừ hai bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Mặt chứa $D$: $\alpha F+\beta G=0$</span></div>$$\vec n=(2\alpha+\beta,\ -\alpha,\ -\beta)$$`,
            say: "Bước hai. Mọi mặt phẳng chứa D có dạng alpha nhân F cộng beta nhân G bằng không. Gom các hệ số của x, y, z ta được vector pháp: hệ số x là hai alpha cộng beta, hệ số y là trừ alpha, hệ số z là trừ beta." },
          { html: R`<div class="step"><b class="n">3</b><span>Song song $D'$ ⇒ $\langle\vec n,\vec v'\rangle=0$:</span></div>$$2(2\alpha+\beta)+\alpha-\beta=0$$$$5\alpha+\beta=0$$`,
            say: "Bước ba. Mặt phẳng song song D phẩy nên vector pháp vuông góc v phẩy bằng hai, trừ một, một. Tích vô hướng: hai nhân hai alpha cộng beta, cộng alpha, trừ beta, bằng không. Gọn lại được năm alpha cộng beta bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$\alpha=1$, $\beta=-5$:</span></div>$$(2x-y-2)-5(x-z-2)=0$$$$-3x-y+5z+8=0$$<div class="callout">Nhân $-1$: $3x+y-5z-8=0$ ✔</div>`,
            say: "Bước bốn, chọn alpha bằng một thì beta bằng trừ năm. Thay vào: hai x trừ y trừ hai, trừ năm x cộng năm z cộng mười, bằng trừ ba x trừ y cộng năm z cộng tám bằng không. Nhân với trừ một được đúng phương trình ở ba cách trên. Cách này dài hơn vì phải đổi dạng của D trước." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Tích hữu hướng</td><td>I</td><td>2 phút</td><td>mặc định</td></tr><tr><td>2. Định thức</td><td>I, V</td><td>2 phút</td><td>ra thẳng phương trình</td></tr><tr><td>3. Khử $s,t$</td><td>I, II</td><td>3 phút</td><td>quên che cột</td></tr><tr><td>4. Chùm</td><td>ngoài GT</td><td>4 phút</td><td>$D$ là giao 2 mặt</td></tr></table>`,
            say: "Chọn cách nào? Tích hữu hướng và định thức đều khoảng hai phút. Khử tham số ba phút. Chùm mặt phẳng bốn phút ở bài này, vì D cho dạng tham số nên phải đổi trước. Chùm chỉ lợi khi D đã cho sẵn là giao hai mặt phẳng." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span><b>“chứa đường $D$”</b> ⇒ 1 điểm $+$ 1 chỉ phương.<br><b>“song song đường $D'$”</b> ⇒ thêm 1 chỉ phương.<br>⇒ đủ để tính $\vec n=\vec v\times\vec v'$.</div>`,
            say: "Nên chọn cách một. Quy tắc nhớ: cụm chứa đường D cho một điểm và một chỉ phương; cụm song song đường D phẩy cho thêm một chỉ phương. Đủ hai chỉ phương thì tích hữu hướng cho vector pháp. Trình bày ngắn, chỉ ba dòng, ít sai nhất." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 20 giây</span>$\langle\vec n,\vec v\rangle=3+2-5=0$<br>$\langle\vec n,\vec v'\rangle=6-1-5=0$<br>$(1,0,-1)$ và $(2,2,0)$ thỏa phương trình ✔</div>`,
            say: "Mẹo thử lại. Vector pháp ba, một, trừ năm phải vuông góc với cả hai chỉ phương. Hai điểm của D, ứng với t bằng không và t bằng một, phải thỏa phương trình. Chỉ hai mươi giây là kiểm được cả việc chứa D lẫn song song D phẩy." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về $D'$</span>Đề chỉ cho chỉ phương $\vec v'$. Nếu cho đủ $D'$, lấy một điểm của $D'$ thử: <b>không</b> thuộc $P$ thì $D'\parallel P$; thuộc $P$ thì $D'$ <b>nằm trong</b> $P$.</div>`,
            say: "Lưu ý quan trọng. Đề bài này chỉ cho chỉ phương của D phẩy, nên không kiểm được gì thêm. Nếu gặp đề cho đầy đủ D phẩy, em lấy một điểm của D phẩy thế vào mặt phẳng. Không thỏa thì D phẩy song song thật sự. Thỏa thì D phẩy nằm trong mặt phẳng, phải nói rõ trong bài." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Lấy điểm trên $D'$ thay vì trên $D$.<br>• Đọc sai $M_0$: $y=2t$ ⇒ $y_0=0$; $z=-1+t$ ⇒ $z_0=-1$.<br>• Quên đổi dấu thành phần giữa.</div>`,
            say: "Ba bẫy. Một: điểm phải lấy trên D, vì D nằm trong mặt phẳng; không lấy trên D phẩy vì D phẩy chỉ song song. Hai: đọc nhầm điểm, y bằng hai t thì tung độ là không, z bằng trừ một cộng t thì cao độ là trừ một. Ba: quên đổi dấu thành phần giữa khi che cột." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Chứa $D$: điểm và $\vec v$ lấy từ $D$.<br>② Song song $D'$: thêm $\vec v'$.<br>③ $\vec n=\vec v\times\vec v'$, qua điểm của $D$.<br>④ Thử: $\vec n\perp\vec v,\vec v'$, thay điểm.</div>`,
            say: "Tổng kết bốn ý. Một: mặt phẳng chứa D thì lấy điểm và chỉ phương từ D. Hai: song song D phẩy thì lấy thêm chỉ phương của D phẩy. Ba: vector pháp là tích hữu hướng của hai chỉ phương, viết phương trình qua điểm của D. Bốn: thử bằng tích vô hướng và thay điểm." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$3x+y-5z-8=0$$`,
            say: "Đáp số: ba x cộng y trừ năm z trừ tám bằng không. Cả bốn cách cùng cho một mặt phẳng, nên em yên tâm về kết quả. Cảm ơn em đã xem, hẹn gặp ở video bài bổ sung tám." }
        ]}
      ]}
    ]
  };
})();
