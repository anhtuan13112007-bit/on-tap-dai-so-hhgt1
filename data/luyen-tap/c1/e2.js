/* Video giải bài — Chương 1, e2: Bài 2 — Giáo trình (lập phương trình đường thẳng qua điểm và chỉ phương) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e2"] = {
    id: "g-e2", title: "Bài 2 — Lập phương trình đường thẳng: tham số, chính tắc, giao hai mặt phẳng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 2 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Lập phương trình đường thẳng qua $M_0(2,-1,3)$ và có vector chỉ phương $\vec v=(1,3,-2)$.</div>`,
            say: "Chào em. Đây là video bài hai, chương một. Đề rất ngắn: lập phương trình đường thẳng đi qua điểm M không có tọa độ hai, trừ một, ba, và có vector chỉ phương v bằng một, ba, trừ hai. Đề không nói dùng dạng phương trình nào, nên em có quyền chọn, và quan trọng hơn là em phải hiểu từng dạng nghĩa là gì." },
          { html: R`<div class="chips"><span class="chip c1">Điểm $M_0(2,-1,3)$</span><span class="chip c2">Chỉ phương $\vec v=(1,3,-2)$</span><span class="chip c3">Đề không chỉ định dạng</span></div><div class="callout">Đã có đủ <b>1 điểm + 1 chỉ phương</b> ⇒ đường thẳng được xác định hoàn toàn.</div>`,
            say: "Thầy gạch chân ba điều. Một: có sẵn một điểm. Hai: có sẵn một vector chỉ phương, và cả ba tọa độ của nó đều khác không, điều này sẽ quan trọng khi viết phương trình chính tắc. Ba: đề không chỉ định dạng nào. Một đường thẳng cần đúng một điểm và một chỉ phương, ta có đủ cả hai, nên chỉ còn việc viết ra." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 — lập phương trình đường thẳng", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — Đường thẳng</span>Đường thẳng $=$ <b>1 điểm $+$ 1 vector chỉ phương</b>. Bài này đã cho đúng hai thứ đó nên <b>chỉ có một hướng giải</b>.</div>`,
            say: "Nhận diện. Đây là dạng bảy: lập phương trình đường thẳng. Nhớ một câu: đường thẳng bằng một điểm cộng một vector chỉ phương. Bài này cho sẵn đúng hai thứ đó, nên thầy nói thẳng: bài này chỉ có một hướng giải, không có chuyện cách nhanh cách chậm về ý tưởng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tham số — Ch. I §4.1</span><span class="chip c2">Cách 2: chính tắc — Ch. I §4.1</span><span class="chip c3">Cách 3: giao hai mặt — Ch. I §4.2, §4.3</span></div><div class="callout">Ba “cách” chỉ là ba <b>cách trình bày</b> cùng một đường thẳng.</div>`,
            say: "Vậy ba cách là gì? Đó là ba cách trình bày cùng một đường thẳng. Cách một: dạng tham số. Cách hai: dạng chính tắc, khử tham số t. Cách ba: viết đường thẳng như giao của hai mặt phẳng, tức dạng tổng quát, dùng kiến thức mặt phẳng ở mục bốn chấm hai và bài toán một ở mục bốn chấm ba. Học ba dạng này và biết đổi qua lại là điều quan trọng nhất của bài." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Ba dạng phương trình đường thẳng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. I §4.1 — Đường thẳng</span>$\Delta$ qua $M_0$, chỉ phương $\vec v\neq\vec O$:<br>$M\in\Delta\iff\overrightarrow{M_0M}\parallel\vec v\iff\overrightarrow{M_0M}=t\vec v$, $t\in\mathbb R$.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục bốn chấm một. Đường thẳng đi qua M không, có vector chỉ phương v khác vector không. Điểm M thuộc đường thẳng khi và chỉ khi vector M không M song song với v, tức tồn tại số thực t sao cho vector M không M bằng t nhân v. Mọi dạng phương trình đều xuất phát từ đúng câu này." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1 — Tham số và chính tắc</span>Tham số: $x=x_0+ta$, $y=y_0+tb$, $z=z_0+tc$.<br>Chính tắc (khi $a,b,c\neq0$):</div>$$\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}$$`,
            say: "Viết vector M không M bằng t nhân v theo từng tọa độ, ta được phương trình tham số: x bằng x không cộng t a, y bằng y không cộng t b, z bằng z không cộng t c. Rút t ở cả ba phương trình rồi cho bằng nhau, ta được phương trình chính tắc. Điều kiện để chia được là a, b, c đều khác không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2, §4.3 Bài toán 1 — Giao hai mặt phẳng</span>Hệ hai phương trình bậc nhất với $\vec n_1\nparallel\vec n_2$ là một đường thẳng, chỉ phương $\vec v=\vec n_1\times\vec n_2$.</div><div class="callout">Một đường thẳng có <b>vô số</b> phương trình: đổi điểm, nhân $\vec v$ với số khác $0$, đổi cặp mặt phẳng.</div>`,
            say: "Lý thuyết thứ ba, chương một, mục bốn chấm hai và bài toán một. Hai phương trình bậc nhất mà hai vector pháp không song song thì cắt nhau theo một đường thẳng, có vector chỉ phương là tích hữu hướng của hai vector pháp. Và nhớ rằng một đường thẳng có vô số phương trình: đổi điểm, nhân chỉ phương với số khác không, hay chọn hai mặt phẳng khác đều đúng." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Phương trình tham số", title: "Điểm cộng t lần chỉ phương (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $\overrightarrow{M_0M}=t\vec v$ theo từng tọa độ và viết phương trình tham số.</div>`,
            say: "Cách một, phương trình tham số. Em hãy dừng video và thử làm theo cách này trước. Viết vector M không M bằng t nhân v theo từng tọa độ, rồi suy ra x, y, z theo t. Xong em bấm tiếp để đối chiếu với thầy.", wait: 60 },
          { html: R`$$M(x,y,z)\in\Delta\iff(x-2,\ y+1,\ z-3)=t\,(1,3,-2)$$<div class="callout">$\overrightarrow{M_0M}=M-M_0$ nên có $y-(-1)=y+1$.</div>`,
            say: "Điểm M x, y, z thuộc đường thẳng khi vector M không M bằng t nhân v. Vector M không M bằng tọa độ M trừ tọa độ M không: x trừ hai, y trừ trừ một tức y cộng một, z trừ ba. Còn t nhân v bằng t, ba t, trừ hai t. Chú ý y cộng một, vì tọa độ y của M không là trừ một." },
          { html: R`<div class="step"><b class="n">1</b><span>$x-2=t\ \Rightarrow\ x=2+t$</span></div><div class="step"><b class="n">2</b><span>$y+1=3t\ \Rightarrow\ y=-1+3t$</span></div><div class="step"><b class="n">3</b><span>$z-3=-2t\ \Rightarrow\ z=3-2t$</span></div>`,
            say: "So sánh từng tọa độ. Tọa độ thứ nhất: x trừ hai bằng t, nên x bằng hai cộng t. Tọa độ thứ hai: y cộng một bằng ba t, chuyển vế được y bằng trừ một cộng ba t. Tọa độ thứ ba: z trừ ba bằng trừ hai t, nên z bằng ba trừ hai t. Mỗi dòng đều dạng điểm đầu cộng t nhân thành phần chỉ phương." },
          { html: R`$$\begin{cases}x=2+t\\y=-1+3t\\z=3-2t\end{cases}$$<div class="callout">$t\in\mathbb R$. Đọc ngược: hằng số $=(2,-1,3)=M_0$, hệ số của $t$ $=(1,3,-2)=\vec v$.</div>`,
            say: "Vậy phương trình tham số là x bằng hai cộng t, y bằng trừ một cộng ba t, z bằng ba trừ hai t, với t thuộc tập số thực. Em nhìn ngược lại: cột hằng số hai, trừ một, ba chính là điểm M không; cột hệ số của t là một, ba, trừ hai chính là vector chỉ phương. Đọc điểm và chỉ phương từ phương trình tham số mất đúng ba giây." },
          { html: R`<table class="mini"><tr><th>$t$</th><th>Điểm</th></tr><tr><td>$0$</td><td>$(2,-1,3)=M_0$</td></tr><tr><td>$1$</td><td>$(3,2,1)$</td></tr><tr><td>$-1$</td><td>$(1,-4,5)$</td></tr><tr><td>$2$</td><td>$(4,5,-1)$</td></tr></table><div class="callout">$t$ là “số bước” đi từ $M_0$ theo hướng $\vec v$.</div>`,
            say: "Ý nghĩa của tham số t. Khi t bằng không ta ở đúng điểm M không. Khi t bằng một, ta đi một bước theo vector v: hai cộng một bằng ba, trừ một cộng ba bằng hai, ba trừ hai bằng một, được điểm ba, hai, một. Khi t bằng trừ một, ta đi ngược lại, được điểm một, trừ bốn, năm. Khi t bằng hai, được điểm bốn, năm, trừ một. Mỗi giá trị t cho một điểm của đường thẳng." },
          { html: R`<div class="box ex"><span class="lbl">Thử: $N(5,8,-3)$ có thuộc $\Delta$ không?</span>$\overrightarrow{M_0N}=(3,9,-6)=3\,\vec v$ ⇒ có, ứng với $t=3$.</div><div class="box warn">$P(1,2,3)$: $\overrightarrow{M_0P}=(-1,3,0)$ <b>không</b> tỉ lệ $\vec v$ ⇒ không thuộc.</div>`,
            say: "Cách thử một điểm có thuộc đường thẳng hay không. Lấy điểm N năm, tám, trừ ba. Vector M không N bằng năm trừ hai, tám cộng một, trừ ba trừ ba, tức ba, chín, trừ sáu. Đó đúng là ba nhân v, nên N thuộc đường thẳng, ứng với t bằng ba. Lấy điểm P một, hai, ba: vector M không P bằng trừ một, ba, không, không tỉ lệ với v, nên P không thuộc. Cách một mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Phương trình chính tắc", title: "Khử tham số t (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Từ phương trình tham số, rút $t$ ở cả ba phương trình rồi cho bằng nhau. Điều kiện nào cho phép chia?</div>`,
            say: "Cách hai, phương trình chính tắc. Em hãy dừng video và thử làm theo cách này trước. Từ ba phương trình tham số, rút t ở từng phương trình rồi cho ba biểu thức bằng nhau. Hãy tự hỏi: khi nào thì được phép chia? Xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$t=\dfrac{x-2}{1}$</span></div><div class="step"><b class="n">2</b><span>$t=\dfrac{y+1}{3}$</span></div><div class="step"><b class="n">3</b><span>$t=\dfrac{z-3}{-2}$</span></div><div class="callout">Chia được vì $1,3,-2$ đều khác $0$.</div>`,
            say: "Từ x bằng hai cộng t, ta có t bằng x trừ hai, chia một. Từ y bằng trừ một cộng ba t, ta có t bằng y cộng một, chia ba. Từ z bằng ba trừ hai t, ta có t bằng z trừ ba, chia trừ hai. Ta chia được vì các thành phần chỉ phương một, ba, trừ hai đều khác không. Đây chính là điều kiện của phương trình chính tắc." },
          { html: R`$$\frac{x-2}{1}=\frac{y+1}{3}=\frac{z-3}{-2}$$<div class="callout">Ý nghĩa: $\overrightarrow{M_0M}=(x-2,y+1,z-3)$ <b>tỉ lệ</b> với $\vec v=(1,3,-2)$.</div>`,
            say: "Ba biểu thức cùng bằng t nên bằng nhau: x trừ hai chia một, bằng y cộng một chia ba, bằng z trừ ba chia trừ hai. Ý nghĩa hình học của dạng chính tắc rất đơn giản: nó nói vector M không M có các tọa độ tỉ lệ với vector chỉ phương, tức hai vector song song. Dạng này không còn tham số t." },
          { html: R`<div class="box warn"><span class="lbl">Khi một thành phần của $\vec v$ bằng $0$</span>$\vec v=(1,3,0)$: không chia cho $0$.<br>$\dfrac{x-2}{1}=\dfrac{y+1}{3},\quad z=3$<br>$\vec v=(0,0,1)$: $x=2,\ y=-1$.</div>`,
            say: "Đề này may mắn, không có thành phần nào bằng không. Nhưng em phải biết trường hợp xấu. Nếu chỉ phương là một, ba, không thì thành phần thứ ba bằng không, tức z không đổi trên đường thẳng, z luôn bằng ba. Ta viết x trừ hai chia một bằng y cộng một chia ba, và riêng z bằng ba. Không bao giờ chia cho không. Nếu chỉ phương là không, không, một thì x bằng hai và y bằng trừ một." },
          { html: R`<div class="step"><b class="n">1</b><span>Đọc từ chính tắc: điểm $(2,-1,3)$ — <b>đổi dấu</b> số trong ngoặc.</span></div><div class="step"><b class="n">2</b><span>Chỉ phương $=$ các mẫu $(1,3,-2)$.</span></div><div class="callout">$\dfrac{y+1}{3}$: $y_0=-1$ chứ không phải $+1$.</div>`,
            say: "Cách đọc ngược từ phương trình chính tắc, rất hay ra trong đề thi. Điểm đi qua lấy từ các tử số, nhưng phải đổi dấu: x trừ hai cho x không bằng hai, y cộng một cho y không bằng trừ một, z trừ ba cho z không bằng ba. Vector chỉ phương lấy từ các mẫu số: một, ba, trừ hai. Sai dấu ở y không là lỗi hay gặp nhất." },
          { html: R`<div class="box ex"><span class="lbl">Thử 10 giây</span>$t=1$: điểm $(3,2,1)$ ⇒ $\dfrac{3-2}1=\dfrac{2+1}3=\dfrac{1-3}{-2}$, tức $1=1=1$ ✔</div>`,
            say: "Thử lại bằng điểm ứng với t bằng một, là ba, hai, một. Thay vào: ba trừ hai chia một bằng một. Hai cộng một chia ba bằng một. Một trừ ba chia trừ hai, là trừ hai chia trừ hai, bằng một. Ba tỉ số cùng bằng một nên điểm này thuộc đường thẳng. Cách hai mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Giao hai mặt phẳng", title: "Tách chính tắc thành hai phương trình (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Từ dạng chính tắc, lấy hai đẳng thức, nhân chéo để được hai phương trình bậc nhất. Kiểm tra bằng $\vec n_1\times\vec n_2$.</div>`,
            say: "Cách ba, giao hai mặt phẳng. Em hãy dừng video và thử làm theo cách này trước. Từ dạng chính tắc, lấy hai đẳng thức, nhân chéo để được hai phương trình bậc nhất ba ẩn, đó là hai mặt phẳng. Rồi kiểm tra bằng tích hữu hướng hai vector pháp. Xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`$$\frac{x-2}{1}=\frac{y+1}{3}\iff 3(x-2)=y+1\iff 3x-y-7=0$$<div class="callout">Mặt phẳng $(P_1)$ chứa $\Delta$ và song song $Oz$.</div>`,
            say: "Đẳng thức thứ nhất: x trừ hai chia một bằng y cộng một chia ba. Nhân chéo: ba nhân x trừ hai bằng y cộng một. Khai triển: ba x trừ sáu bằng y cộng một. Chuyển vế: ba x trừ y trừ bảy bằng không. Đây là mặt phẳng P một, nó không chứa z nên song song với trục Oz, và chứa đường thẳng của ta." },
          { html: R`$$\frac{x-2}{1}=\frac{z-3}{-2}\iff -2(x-2)=z-3\iff 2x+z-7=0$$<div class="callout">Mặt phẳng $(P_2)$ chứa $\Delta$ và song song $Oy$.</div>`,
            say: "Đẳng thức thứ hai: x trừ hai chia một bằng z trừ ba chia trừ hai. Nhân chéo: trừ hai nhân x trừ hai bằng z trừ ba. Khai triển: trừ hai x cộng bốn bằng z trừ ba. Chuyển vế: hai x cộng z trừ bảy bằng không. Đây là mặt phẳng P hai, không chứa y nên song song trục Oy. Vậy đường thẳng là giao của hai mặt phẳng này." },
          { html: R`$$\begin{cases}3x-y-7=0\\2x+z-7=0\end{cases}$$<div class="box ex"><span class="lbl">Thử $M_0(2,-1,3)$</span>$6+1-7=0$ ✔ &nbsp; $4+3-7=0$ ✔</div>`,
            say: "Vậy một phương trình của đường thẳng là hệ ba x trừ y trừ bảy bằng không và hai x cộng z trừ bảy bằng không. Thử điểm M không: ba nhân hai cộng một trừ bảy bằng không; hai nhân hai cộng ba trừ bảy bằng không. Cả hai đều đúng. Nhưng thử điểm chưa đủ, ta còn phải kiểm tra hướng của giao tuyến, ở bước sau." },
          { html: R`$$\begin{matrix}3&-1&0\\2&0&1\end{matrix}$$$$\vec n_1\times\vec n_2=(-1,-3,2)=-\vec v$$`,
            say: "Kiểm tra chỉ phương. Vector pháp n một là ba, trừ một, không; n hai là hai, không, một. Che cột một: trừ một nhân một trừ không nhân không, bằng trừ một. Che cột hai: ba nhân một trừ không nhân hai, bằng ba, đổi dấu thành trừ ba. Che cột ba: ba nhân không trừ trừ một nhân hai, bằng hai. Được trừ một, trừ ba, hai, đúng bằng trừ v. Vậy giao tuyến có đúng hướng v." },
          { html: R`$$2y+3z-7=0$$<div class="callout">Từ cặp $y,z$; $=3\cdot(2x+z-7)-2\cdot(3x-y-7)$ — tổ hợp tuyến tính của hai phương trình trên (Ch. III §2.2). Cùng một đường thẳng, nhiều hệ khác nhau.</div>`,
            say: "Một nhận xét thêm. Nếu lấy đẳng thức giữa y và z, ta được hai y cộng ba z trừ bảy bằng không, một mặt phẳng thứ ba cũng chứa đường thẳng. Nhưng nó chỉ là tổ hợp tuyến tính của hai mặt phẳng trước: ba lần phương trình hai trừ hai lần phương trình một. Vì thế chỉ cần hai trong ba phương trình, và có nhiều hệ cùng mô tả một đường thẳng. Cách ba mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>Tham số</td><td>Ch. I §4.1</td><td>1 phút</td><td>luôn viết được</td></tr><tr><td>Chính tắc</td><td>Ch. I §4.1</td><td>1 phút</td><td>khi $a,b,c\neq0$</td></tr><tr><td>Giao hai mặt</td><td>Ch. I §4.2, §4.3</td><td>2 phút</td><td>đề đòi dạng tổng quát</td></tr></table>`,
            say: "Chọn cách nào? Phương trình tham số: một phút, luôn viết được, không phụ thuộc thành phần nào bằng không. Phương trình chính tắc: một phút, nhưng chỉ khi cả ba thành phần chỉ phương khác không. Giao hai mặt phẳng: hai phút, dùng khi đề đòi dạng tổng quát, hoặc khi em cần để thi tiếp các bài khoảng cách, góc." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span>Bài chỉ có <b>một hướng</b> (điểm + chỉ phương); ba cách khác nhau ở <b>cách trình bày</b>. Viết <b>Cách 1</b>, thêm Cách 2 nếu muốn; đề không chỉ định dạng thì một dạng là đủ.</div><div class="callout">Quy tắc chung: đề đòi dạng nào thì viết dạng đó; không đòi thì viết tham số.</div>`,
            say: "Kết luận cho bài này. Bài chỉ có một hướng giải. Em viết cách một, phương trình tham số, mất một phút; muốn chắc ăn thì viết thêm dạng chính tắc. Đề không chỉ định dạng thì một dạng là đủ điểm. Quy tắc chung với bài tương tự: đề đòi dạng nào thì viết dạng đó, đề không đòi thì viết dạng tham số, vì nó đúng với mọi chỉ phương, kể cả khi có thành phần bằng không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử lại nhanh</span>① $t=0$ phải ra $M_0$; $t=1$ phải ra $M_0+\vec v=(3,2,1)$.<br>② Thay $(3,2,1)$ vào chính tắc: $1=1=1$.<br>③ Đường khác nhưng cùng đúng: $\vec v$ và $2\vec v$, hay đổi $M_0$ sang $(3,2,1)$.</div>`,
            say: "Mẹo thử lại, mười giây. Một: cho t bằng không phải ra đúng điểm M không, cho t bằng một phải ra điểm M không cộng v, là ba, hai, một. Hai: thay điểm đó vào dạng chính tắc, ba tỉ số phải cùng bằng một. Ba: đáp án của em có thể khác đáp án của bạn mà cùng đúng, ví dụ dùng chỉ phương hai v, hoặc dùng điểm ba, hai, một làm điểm xuất phát." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Sai dấu: $M_0(2,-1,3)$ cho $y+1$, không phải $y-1$.<br>• Chia cho $0$ khi có thành phần chỉ phương bằng $0$.<br>• Viết chính tắc nhưng quên điều kiện $a,b,c\neq0$.<br>• Nhầm chỉ phương với điểm khi đọc ngược.</div>`,
            say: "Bốn bẫy. Một: sai dấu, điểm có y bằng trừ một thì viết y cộng một. Hai: chia cho không khi có thành phần chỉ phương bằng không; khi đó viết riêng phương trình của tọa độ ấy. Ba: viết dạng chính tắc mà không kiểm tra ba thành phần đều khác không. Bốn: khi đọc ngược từ phương trình, lẫn lộn đâu là điểm, đâu là chỉ phương. Nhớ: tử số cho điểm, đổi dấu; mẫu số cho chỉ phương." },
          { html: R`<div class="callout">Nhìn nhanh: đề cho <b>điểm</b> và <b>chỉ phương</b> ⇒ không cần tính gì, chỉ viết. Hai dòng đầu của lời giải: $M_0=(2,-1,3)$, $\vec v=(1,3,-2)$.</div><div class="callout">Có chỉ phương, có thể kiểm bằng tích vô hướng: $\langle\vec v,\vec n\rangle=0$ với vector pháp của hai mặt phẳng ở Cách 3.</div>`,
            say: "Mẹo cuối. Khi đề cho sẵn điểm và chỉ phương, em không cần tính gì thêm, chỉ việc viết, nên đây là bài lấy điểm dễ nhất trong đề. Hai dòng đầu của lời giải là ghi lại điểm M không và vector v. Nếu viết dạng giao hai mặt phẳng, em kiểm tra bằng cách lấy tích vô hướng của v với từng vector pháp, phải bằng không. Với n một: ba trừ ba cộng không, bằng không." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Đường thẳng $=$ 1 điểm $+$ 1 chỉ phương: $\overrightarrow{M_0M}=t\vec v$.<br>② Tham số luôn viết được; chính tắc cần $a,b,c\neq0$.<br>③ Tử số cho điểm (đổi dấu), mẫu số cho chỉ phương.<br>④ Giao hai mặt: $\vec v=\vec n_1\times\vec n_2$.</div>`,
            say: "Tổng kết bốn điều. Một: đường thẳng là một điểm cộng một chỉ phương, vector M không M bằng t nhân v. Hai: phương trình tham số luôn viết được, phương trình chính tắc cần ba thành phần khác không. Ba: từ dạng chính tắc, tử số cho điểm nhớ đổi dấu, mẫu số cho chỉ phương. Bốn: nếu viết giao hai mặt phẳng thì chỉ phương là tích hữu hướng của hai vector pháp." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span>$\begin{cases}x=2+t\\y=-1+3t\\z=3-2t\end{cases}$ hay $\dfrac{x-2}1=\dfrac{y+1}3=\dfrac{z-3}{-2}$<br>hay $\begin{cases}3x-y-7=0\\2x+z-7=0\end{cases}$</div>`,
            say: "Đáp số. Dạng tham số: x bằng hai cộng t, y bằng trừ một cộng ba t, z bằng ba trừ hai t. Dạng chính tắc: x trừ hai chia một bằng y cộng một chia ba bằng z trừ ba chia trừ hai. Dạng tổng quát: ba x trừ y trừ bảy bằng không và hai x cộng z trừ bảy bằng không. Cảm ơn em đã xem, hẹn gặp ở video bài ba." }
        ]}
      ]}
    ]
  };
})();
