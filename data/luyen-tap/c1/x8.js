/* Video giải bài — Chương 1, x8: Bổ sung (đường thẳng qua M, vuông góc và cắt đường thẳng D) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/x8"] = {
    id: "g-x8", title: "Bài bổ sung 8 — Đường thẳng qua một điểm, vuông góc và cắt một đường thẳng cho trước", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 8</h3><div class="box q"><span class="lbl">Đề bài</span>Lập phương trình đường thẳng đi qua $M(1,1,1)$, vuông góc và cắt đường thẳng $D:\ x=t,\ y=1+t,\ z=2t$.</div>`,
            say: "Chào em. Đây là video bài bổ sung tám, chương một. Đề yêu cầu lập phương trình đường thẳng đi qua điểm M một, một, một, vuông góc với đường thẳng D và cắt đường thẳng D. Đường D cho bằng tham số: x bằng t, y bằng một cộng t, z bằng hai t." },
          { html: R`<div class="chips"><span class="chip c1">qua $M$</span><span class="chip c2">vuông góc $D$</span><span class="chip c3">cắt $D$</span></div><div class="callout">“Vuông góc <b>và</b> cắt” ⇒ <b>duy nhất</b> một đường.<br>Chỉ “vuông góc” ⇒ <b>vô số</b> đường.</div>`,
            say: "Thầy gạch chân ba yêu cầu: đi qua M, vuông góc với D, và cắt D. Chữ và ở đây rất quan trọng. Nếu đề chỉ bảo vuông góc thì có vô số đường qua M vuông góc với D, chúng phủ kín cả một mặt phẳng. Thêm điều kiện cắt D thì chỉ còn đúng một đường duy nhất." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — Đường thẳng</span>Đã có điểm $M$, cần tìm chỉ phương. Đường cần tìm cắt $D$ tại $H$ và vuông góc $D$ ⇒ $H$ là <b>hình chiếu</b> của $M$ lên $D$.</div>`,
            say: "Nhận diện. Đây là dạng bảy, lập phương trình đường thẳng. Điểm đã có sẵn là M, ta cần chỉ phương. Đường cần tìm cắt D tại một điểm H và vuông góc với D tại đó, nghĩa là M H vuông góc với D. Vậy H chính là hình chiếu vuông góc của M lên D." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tìm $H\in D$ — Ch. I §3.5, §4.1</span></div><div class="chips"><span class="chip c2">Cách 2: mặt phẳng $\perp D$ — Ch. I §4.2, §4.3 Bài toán 2</span></div><div class="chips"><span class="chip c3">Cách 3: giao hai mặt — Ch. I §3.6, §4.2, §4.3 Bài toán 1</span></div>`,
            say: "Có ba cách. Cách một, viết tọa độ H theo tham số rồi dùng tích vô hướng. Cách hai, dựng mặt phẳng qua M vuông góc với D, mặt này cắt D tại H. Cách ba, viết đường cần tìm thành giao của hai mặt phẳng mà không cần tìm H. Ta giải trọn cả ba cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Vuông góc, mặt phẳng, giao tuyến", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5, §4.1 — cho Cách 1</span>$D$ qua $M_0$, chỉ phương $\vec v$.<br>$H\in D\iff H=M_0+t\vec v$.<br>$MH\perp D\iff\langle\overrightarrow{MH},\vec v\rangle=0$.</div>`,
            say: "Lý thuyết cho cách một. Điểm H nằm trên D khi H bằng M không cộng t nhân v. Đường M H vuông góc với D khi tích vô hướng của vector M H với chỉ phương v bằng không. Thế H theo t vào, ta được một phương trình bậc nhất ẩn t." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2, §4.3 Bài toán 2 — cho Cách 2</span>Mặt $Q$ qua $M$, $\perp D$ có vector pháp $\vec v$. $H=D\cap Q$.</div><div class="box def"><span class="lbl">Ch. I §4.3 Bài toán 1 — cho Cách 3</span>Đường $=Q\cap R$, với $R$ chứa $M$ và $D$.</div>`,
            say: "Lý thuyết cho cách hai: mặt phẳng Q qua M vuông góc với D nhận chỉ phương v của D làm vector pháp. Giao của đường D với Q chính là H. Lý thuyết cho cách ba: đường cần tìm vừa nằm trong Q, vừa nằm trong mặt phẳng R chứa M và D, nên là giao tuyến của hai mặt đó." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tìm chân vuông góc H", title: "Một phương trình ẩn t (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết $H=(t,1+t,2t)$, lập $\overrightarrow{MH}$, giải $\langle\overrightarrow{MH},\vec v\rangle=0$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Lấy điểm H tổng quát trên D theo tham số t, lập vector M H, cho nó vuông góc với chỉ phương của D, giải ra t, rồi viết đường thẳng M H.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec v=(1,1,2)$; $H=(t,\ 1+t,\ 2t)$</span></div>`,
            say: "Bước một. Chỉ phương của D là hệ số của t: một, một, hai. Vì H nằm trên D nên H có tọa độ t, một cộng t, hai t. Cả H chỉ phụ thuộc một ẩn t, đó là lợi thế của dạng tham số." },
          { html: R`<div class="step"><b class="n">2</b><span>$\overrightarrow{MH}=H-M$:</span></div>$$\overrightarrow{MH}=(t-1,\ t,\ 2t-1)$$`,
            say: "Bước hai, vector M H bằng tọa độ H trừ tọa độ M. Hoành độ: t trừ một. Tung độ: một cộng t trừ một, bằng t. Cao độ: hai t trừ một. Vậy M H bằng t trừ một, t, hai t trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>$\langle\overrightarrow{MH},\vec v\rangle=0$:</span></div>$$(t-1)+t+2(2t-1)=0$$$$6t-3=0$$`,
            say: "Bước ba. Cho M H vuông góc với v. Nhân từng cặp tọa độ: t trừ một nhân một, cộng t nhân một, cộng hai t trừ một nhân hai. Gộp lại: t cộng t cộng bốn t là sáu t, trừ một trừ hai là trừ ba. Vậy sáu t trừ ba bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$t=\dfrac12$ ⇒ $H$</span></div>$$H\left(\tfrac12,\tfrac32,1\right)$$`,
            say: "Bước bốn. Giải được t bằng một phần hai. Thay vào H: hoành độ một phần hai, tung độ một cộng một phần hai bằng ba phần hai, cao độ bằng một. Vậy H là một phần hai, ba phần hai, một." },
          { html: R`$$\overrightarrow{MH}=\left(-\tfrac12,\tfrac12,0\right)$$<div class="callout">Cùng phương $(-1,1,0)$: nhân với $2$ cho gọn.</div>`,
            say: "Bước năm. Vector M H bằng H trừ M: một phần hai trừ một là trừ một phần hai, ba phần hai trừ một là một phần hai, một trừ một là không. Nhân hai cho gọn được chỉ phương trừ một, một, không." },
          { html: R`<div class="step"><b class="n">6</b><span>Qua $M(1,1,1)$, chỉ phương $(-1,1,0)$:</span></div>$$\begin{cases}x=1-t\\y=1+t\\z=1\end{cases}$$`,
            say: "Bước sáu, viết đường thẳng qua M một, một, một với chỉ phương trừ một, một, không. x bằng một trừ t, y bằng một cộng t, z bằng một. Vì chỉ phương có thành phần bằng không nên z giữ nguyên bằng một, và không viết được dạng chính tắc đầy đủ." },
          { html: R`<div class="box ex"><span class="lbl">Thử</span>$\langle(-1,1,0),(1,1,2)\rangle=0$ ✔<br>$t=\frac12$ trên đường mới: $\left(\frac12,\frac32,1\right)=H$ ✔</div>`,
            say: "Thử lại hai yêu cầu. Vuông góc: trừ một nhân một, cộng một nhân một, cộng không nhân hai, bằng không. Cắt: thay t bằng một phần hai vào đường vừa tìm được điểm một phần hai, ba phần hai, một, đúng là H thuộc D. Cách một mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Mặt phẳng qua M vuông góc D", title: "Giao với D để được H (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết mặt phẳng $Q$ qua $M$ vuông góc $D$, tìm $D\cap Q$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết mặt phẳng Q đi qua M và vuông góc với D, rồi tìm giao điểm của D với Q. Giao điểm đó chính là H.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$Q$ có $\vec n=\vec v=(1,1,2)$:</span></div>$$(x-1)+(y-1)+2(z-1)=0$$$$x+y+2z-4=0$$`,
            say: "Bước một. Q vuông góc với D nên vector pháp của Q là chỉ phương của D: một, một, hai. Qua M một, một, một: x trừ một, cộng y trừ một, cộng hai nhân z trừ một, bằng không. Gọn lại được x cộng y cộng hai z trừ bốn bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay $D$ vào $Q$:</span></div>$$t+(1+t)+4t-4=0$$$$6t-3=0,\ t=\tfrac12$$`,
            say: "Bước hai, thay phương trình tham số của D vào Q. t cộng một cộng t cộng bốn t trừ bốn bằng không, tức sáu t trừ ba bằng không, t bằng một phần hai. Đúng phương trình ở cách một, vì bản chất hai cách giống nhau." },
          { html: R`$$H\left(\tfrac12,\tfrac32,1\right)$$<div class="box ex"><span class="lbl">Đường $MH$</span>$x=1-t,\ y=1+t,\ z=1$</div>`,
            say: "Ta được H một phần hai, ba phần hai, một, và viết đường thẳng M H như cách một: x bằng một trừ t, y bằng một cộng t, z bằng một. Cách hai hợp khi em quen dùng mặt phẳng, thời gian tương đương cách một, khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Giao hai mặt phẳng", title: "Không cần tìm H (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Viết $Q$ (qua $M$, $\perp D$) và $R$ (chứa $M$ và $D$). Đường cần tìm là $Q\cap R$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Đường cần tìm nằm trong mặt Q ở cách hai, và nằm trong mặt R chứa điểm M và đường D. Hãy lập mặt R, rồi kết luận đường cần tìm là giao của Q và R.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$R$ chứa $D$ và $M$: $M_0(0,1,0)\in D$, $\overrightarrow{M_0M}=(1,0,1)$</span></div>`,
            say: "Bước một, mặt phẳng R. Lấy trên D điểm M không ứng với t bằng không: không, một, không. Mặt R chứa D nên có chỉ phương v bằng một, một, hai; chứa thêm M nên có chỉ phương M không M bằng một, không, một." },
          { html: R`$$\vec n_R=\vec v\times\overrightarrow{M_0M}=(1,1,-1)$$<div class="callout">Che cột: $1$, rồi $-(1-2)=1$, rồi $0-1=-1$.</div>`,
            say: "Bước hai, vector pháp của R. Hàng trên một, một, hai, hàng dưới một, không, một. Che cột một: một nhân một trừ hai nhân không, bằng một. Che cột hai: một nhân một trừ hai nhân một bằng trừ một, đổi dấu thành một. Che cột ba: không trừ một bằng trừ một." },
          { html: R`$$R:\ x+(y-1)-z=0$$$$x+y-z-1=0$$<div class="box ex"><span class="lbl">Thử $M$</span>$1+1-1-1=0$ ✔</div>`,
            say: "Bước ba, viết R qua M không: x cộng y trừ một trừ z bằng không, hay x cộng y trừ z trừ một bằng không. Thử điểm M: một cộng một trừ một trừ một bằng không, đúng, mặt R chứa cả M và D." },
          { html: R`<div class="box sum"><span class="lbl">Đường cần tìm</span></div>$$\begin{cases}x+y+2z-4=0\\x+y-z-1=0\end{cases}$$`,
            say: "Bước bốn, kết luận. Đường cần tìm là giao của Q và R: x cộng y cộng hai z trừ bốn bằng không, và x cộng y trừ z trừ một bằng không. Đề cho phép viết đường thẳng dưới dạng này, hoàn toàn đúng và không phải tính phân số nào." },
          { html: R`$$(1,1,2)\times(1,1,-1)=(-3,3,0)$$<div class="box ex"><span class="lbl">Thử</span>Cùng phương $(-1,1,0)$ ✔</div>`,
            say: "Kiểm lại bằng chỉ phương của giao tuyến: tích hữu hướng của một, một, hai và một, một, trừ một cho trừ ba, ba, không, cùng phương với trừ một, một, không. Trùng chỉ phương đã tìm ở cách một, và cả hai mặt đều chứa M, nên đúng là cùng một đường thẳng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Tìm $H$</td><td>I</td><td>3 phút</td><td>mặc định</td></tr><tr><td>2. Mặt $\perp D$</td><td>I</td><td>3 phút</td><td>quen mặt phẳng</td></tr><tr><td>3. Giao 2 mặt</td><td>I</td><td>4 phút</td><td>tránh phân số</td></tr></table>`,
            say: "Chọn cách nào? Tìm chân vuông góc H mất khoảng ba phút, là lựa chọn mặc định, cho ra luôn điểm H nếu đề còn hỏi thêm. Dùng mặt phẳng vuông góc cũng ba phút. Giao hai mặt phẳng bốn phút, tránh được phân số nhưng phải tính thêm một tích hữu hướng." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Nhẩm $t$ bằng công thức hình chiếu:</div>$$t=\frac{\langle\overrightarrow{M_0M},\vec v\rangle}{\|\vec v\|^2}=\frac36=\frac12$$`,
            say: "Nên chọn cách một, và nhẩm t bằng công thức hình chiếu: t bằng tích vô hướng của M không M với v, chia cho độ dài v bình phương. Ở đây M không M là một, không, một, tích với một, một, hai bằng ba; độ dài v bình phương bằng sáu. Vậy t bằng ba phần sáu, tức một phần hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Kiểm $M\notin D$ trước</span>$x=1$ ⇒ $t=1$ ⇒ $y=2\neq1$ ✔<br>Nếu $M\in D$ thì $H\equiv M$, cách này không dùng được.</div>`,
            say: "Mẹo đầu tiên: kiểm tra M có nằm trên D không. Hoành độ một ứng với t bằng một, khi đó tung độ bằng hai, khác một, nên M không thuộc D. Nếu M nằm trên D thì H trùng M, vector M H bằng không, không lấy làm chỉ phương được, và khi đó có vô số đường thỏa đề." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: chọn bừa $\vec u\perp\vec v$</span>$(2,0,-1)\perp(1,1,2)$ nhưng đường qua $M$ theo hướng này <b>không cắt</b> $D$.</div><div class="callout">“Vuông góc <b>và cắt</b>” ⇒ phải đi qua hình chiếu $H$.</div>`,
            say: "Bẫy lớn nhất: chỉ nghĩ đến điều kiện vuông góc rồi chọn bừa một vector vuông góc với v, ví dụ hai, không, trừ một. Vector này đúng là vuông góc, nhưng đường qua M theo hướng đó không cắt D. Muốn vừa vuông góc vừa cắt thì đường phải đi qua hình chiếu H." },
          { html: R`<div class="box ex"><span class="lbl">Thử 20 giây</span>① $\langle\vec u,\vec v\rangle=0$<br>② Giao điểm với $D$ có thật<br>③ Đường đi qua $M$ ($t=0$)</div>`,
            say: "Thử lại ba điều trong hai mươi giây. Một: chỉ phương đường tìm được vuông góc với chỉ phương của D. Hai: đường đó thật sự cắt D, tức tìm được giao điểm. Ba: đường đi qua M, cho t bằng không phải ra đúng một, một, một." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Vuông góc và cắt ⇒ đi qua hình chiếu $H$.<br>② $H=M_0+t\vec v$, $\langle\overrightarrow{MH},\vec v\rangle=0$.<br>③ Đường cần tìm là $MH$.<br>④ Chỉ “vuông góc” ⇒ vô số đường.</div>`,
            say: "Tổng kết. Một: vuông góc và cắt thì đường phải đi qua hình chiếu H của M lên D. Hai: viết H theo tham số, cho M H vuông góc với chỉ phương D. Ba: đường cần tìm là M H. Bốn: nếu đề chỉ yêu cầu vuông góc thì có vô số đường." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$\begin{cases}x=1-t\\y=1+t\\z=1\end{cases}$$<div class="callout">Hoặc: $x+y+2z-4=0$ và $x+y-z-1=0$.</div>`,
            say: "Đáp số: x bằng một trừ t, y bằng một cộng t, z bằng một. Viết dạng giao hai mặt phẳng x cộng y cộng hai z trừ bốn bằng không và x cộng y trừ z trừ một bằng không cũng đúng. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
