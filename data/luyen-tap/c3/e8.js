/* Video giải bài — Chương 3, e8: Bài 8 — Giáo trình (ba vector trong R^4 có hai tham số) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e8"] = {
    id: "g-e8", title: "Bài 8 — tìm hai tham số để ba vector trong R4 phụ thuộc tuyến tính và tìm hệ thức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 8 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $\mathbb R^4$ cho $x=(1,2,\alpha,1)$, $y=(\alpha,1,2,3)$, $z=(0,1,\beta,0)$. Xác định $\alpha,\beta$ để $x,y,z$ phụ thuộc tuyến tính. Tìm biểu thức liên hệ giữa $x,y,z$.</div>`,
            say: "Chào em. Đây là video bài tám, chương ba. Trong không gian R bốn cho ba vector. Vector x bằng một, hai, anpha, một. Vector y bằng anpha, một, hai, ba. Vector z bằng không, một, bêta, không. Hãy xác định anpha và bêta để ba vector này phụ thuộc tuyến tính, rồi tìm biểu thức liên hệ giữa x, y, z. Có hai yêu cầu: tìm hai tham số, và viết hệ thức." },
          { html: R`<div class="chips"><span class="chip c1">3 vector, $\mathbb R^4$</span><span class="chip c2">2 tham số $\alpha,\beta$</span><span class="chip c3">$z$ có <b>hai</b> tọa độ $0$</span></div><div class="callout">3 vector trong không gian <b>4 chiều</b> ⇒ ma trận $3\times4$ <b>không vuông</b> ⇒ không có định thức cấp 3 của cả ma trận.</div>`,
            say: "Thầy gạch chân điều quan trọng nhất. Ba vector nhưng nằm trong không gian bốn chiều, nên ma trận tọa độ là ba nhân bốn, không vuông. Vì vậy không có định thức của cả ma trận như ở bài mười, em không thể làm bằng một định thức. Và một chi tiết đáng chú ý: vector z có hai tọa độ bằng không, là tọa độ thứ nhất và thứ tư. Chi tiết này sẽ cho ta cách làm rất nhanh." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5, tình huống ít vector hơn số chiều", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 5: tham số</span><span class="chip c2">Tình huống (ii): $3\lt4$</span><span class="chip c3">+ tìm hệ thức</span></div>`,
            say: "Nhận diện. Đây là dạng năm, tìm tham số để hệ phụ thuộc tuyến tính, nhưng ở tình huống thứ hai: số vector ít hơn số chiều, ba nhỏ hơn bốn. Cách chuẩn của tình huống này là khử Gauss hoặc biểu diễn một vector qua các vector còn lại. Em sẽ thấy cách biểu diễn đặc biệt hiệu quả khi có vector nhiều số không như z. Đề còn yêu cầu hệ thức, tức bước cuối của dạng năm." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: định thức con — Ch. V §4.3</span><span class="chip c2">Cách 2: khử Gauss có tham số — Ch. II §2.9</span><span class="chip c3">Cách 3: $y=ax+cz$ — Ch. III §2.2</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: dùng định thức con, hạng bằng cấp lớn nhất của định thức con khác không, thuộc chương năm, mục bốn chấm ba. Cách hai: khử Gauss có tham số, chương hai và chương ba. Cách ba: nhận ra x và z hiển nhiên độc lập, rồi viết y qua x và z, theo nhận xét ở mục hai chấm hai chương ba. Thầy sẽ giải trọn cả ba để so sánh thời gian." },
          { html: R`<div class="box warn"><span class="lbl">Đoán trước cách nhanh nhất</span>$z=(0,1,\beta,0)$ có hai tọa độ $0$ ⇒ khi viết $y=ax+cz$, hai tọa độ đó chỉ còn <b>một ẩn $a$</b>. Em hãy giữ câu hỏi: tại sao như thế lại cho ra $\alpha$ ngay?</div>`,
            say: "Thầy gợi ý trước một điều và em nhớ để so sánh ở cuối. Vector z có tọa độ thứ nhất và thứ tư đều bằng không. Khi viết y bằng a nhân x cộng c nhân z, hai tọa độ đó của z biến mất, mỗi tọa độ chỉ còn lại ẩn a. Hãy giữ câu hỏi trong đầu: vì sao điều này cho ra anpha gần như ngay lập tức? Ta sẽ trả lời ở cách ba." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Hạng, định thức con, biểu diễn tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.6 · Ch. V §4.3 — hạng</span>$k$ vector PTTT $\iff$ hạng ma trận dòng $\lt k$. Hạng $=$ cấp lớn nhất của định thức con khác $0$. Với $3\times4$: PTTT $\iff$ <b>cả 4</b> định thức con cấp 3 đều bằng $0$.</div>`,
            say: "Lý thuyết thứ nhất, chương ba mục hai chấm sáu và chương năm mục bốn chấm ba. Ba vector phụ thuộc tuyến tính khi và chỉ khi hạng của ma trận dòng nhỏ hơn ba. Hạng bằng cấp lớn nhất của một định thức con khác không. Ma trận ba nhân bốn có bốn định thức con cấp ba, ứng với bốn cách chọn ba cột trong bốn cột. Phụ thuộc khi và chỉ khi cả bốn định thức này đều bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.9 · Ch. III §2.6 — khử Gauss</span>Cộng bội dòng khác <b>không đổi hạng</b>. Hạng = số dòng khác $O$ còn lại sau khi khử. Tham số: <b>không chia</b> cho biểu thức có thể bằng $0$.</div>`,
            say: "Lý thuyết thứ hai, chương hai mục hai chấm chín và chương ba mục hai chấm sáu. Cộng vào một dòng một bội của dòng khác thì hạng không đổi. Sau khi khử, hạng bằng số dòng khác không. Khi ma trận có tham số, ta không chia cho biểu thức chứa tham số vì biểu thức đó có thể bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 — Nhận xét</span>Nếu $x,z$ ĐLTT thì: $x,y,z$ PTTT $\iff y\in L(x,z)\iff y=ax+cz$.<br><i>Vì sao:</i> có $\lambda x+\mu y+\nu z=O$ không tầm thường mà $\mu=0$ thì $x,z$ PTTT — mâu thuẫn ⇒ $\mu\neq0$ ⇒ rút $y$.</div>`,
            say: "Lý thuyết thứ ba, nhận xét ở mục hai chấm hai. Nếu x và z độc lập thì x, y, z phụ thuộc khi và chỉ khi y nằm trong không gian sinh của x và z, tức y bằng a x cộng c z. Vì sao: giả sử có một tổ hợp bằng không không tầm thường. Nếu hệ số của y bằng không thì x và z phụ thuộc, mâu thuẫn. Vậy hệ số của y khác không, chia hai vế là rút được y." }
        ]}
      ]},

      /* ================= CÁCH 1 — ĐỊNH THỨC CON ================= */
      { sec: "Cách 1 — Định thức con cấp 3", title: "Cả bốn định thức con phải bằng 0 (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập ma trận dòng $3\times4$. Tính định thức con các cột $1,2,4$ (chỉ chứa $\alpha$) để tìm $\alpha$, rồi cột $2,3,4$ để tìm $\beta$. Nhớ kiểm cả hai định thức còn lại.</div>`,
            say: "Cách một, định thức con. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận dòng ba nhân bốn. Tính định thức con các cột một, hai, bốn, vì định thức này chỉ chứa anpha, từ đó tìm anpha. Sau đó tính định thức con các cột hai, ba, bốn để tìm bêta. Đừng quên kiểm cả hai định thức con còn lại.", wait: 90 },
          { html: R`$$\begin{pmatrix}1&2&\alpha&1\\\alpha&1&2&3\\0&1&\beta&0\end{pmatrix}$$<div class="callout">Dòng 1 $=x$, dòng 2 $=y$, dòng 3 $=z$. Bốn định thức con: cột $\{1,2,4\}$, $\{2,3,4\}$, $\{1,3,4\}$, $\{1,2,3\}$.</div>`,
            say: "Ma trận dòng: dòng một là x, dòng hai là y, dòng ba là z. Bốn định thức con cấp ba ứng với bốn bộ cột: một hai bốn; hai ba bốn; một ba bốn; và một hai ba. Ta bắt đầu với bộ có ít tham số nhất, là bộ một, hai, bốn, vì cột ba chứa cả anpha lẫn bêta bị bỏ ra ngoài." },
          { html: R`$$\Delta_{124}=\begin{vmatrix}1&2&1\\\alpha&1&3\\0&1&0\end{vmatrix}$$<div class="callout">Dòng 3 chỉ có một số khác 0 (ô $(3,2)=1$, dấu $-$) ⇒ khai triển theo dòng 3.</div>`,
            say: "Định thức con cột một, hai, bốn. Dòng một lấy các tọa độ thứ một, hai, bốn của x: một, hai, một. Dòng hai của y: anpha, một, ba. Dòng ba của z: không, một, không. Dòng ba chỉ có một phần tử khác không, là số một ở ô ba hai. Ô ba hai mang dấu trừ, nên khai triển theo dòng ba rất gọn." },
          { html: R`$$\Delta_{124}=-1\cdot\begin{vmatrix}1&1\\\alpha&3\end{vmatrix}=-(3-\alpha)=\alpha-3$$<div class="callout">$\Delta_{124}=0\iff\boxed{\alpha=3}$</div>`,
            say: "Khai triển: dấu trừ, nhân một, nhân định thức con bỏ dòng ba và cột hai, là một, một, anpha, ba. Định thức cấp hai bằng một nhân ba trừ một nhân anpha, bằng ba trừ anpha. Vậy delta một hai bốn bằng trừ ba trừ anpha, tức anpha trừ ba. Bằng không khi và chỉ khi anpha bằng ba. Đây là điều kiện bắt buộc." },
          { html: R`$$\Delta_{234}=\begin{vmatrix}2&\alpha&1\\1&2&3\\1&\beta&0\end{vmatrix}=1\cdot(3\alpha-2)+\beta\cdot(-5)+0$$`,
            say: "Định thức con cột hai, ba, bốn. Dòng một: hai, anpha, một. Dòng hai: một, hai, ba. Dòng ba: một, bêta, không. Khai triển theo dòng ba. Ô ba một, phần tử một, dấu cộng, định thức con anpha, một, hai, ba, bằng ba anpha trừ hai. Ô ba hai, phần tử bêta, dấu trừ, định thức con hai, một, một, ba, bằng năm, nên số hạng là trừ năm bêta. Ô ba ba bằng không." },
          { html: R`$$\Delta_{234}=3\alpha-5\beta-2$$<div class="callout">Thế $\alpha=3$: $\ 9-5\beta-2=7-5\beta=0\iff\boxed{\beta=\frac75}$</div>`,
            say: "Gom lại: delta hai ba bốn bằng ba anpha trừ năm bêta trừ hai. Đã có anpha bằng ba, thế vào: ba nhân ba bằng chín, chín trừ hai bằng bảy. Vậy bảy trừ năm bêta bằng không, suy ra bêta bằng bảy phần năm. Đến đây ta có cặp giá trị ứng viên, nhưng còn phải kiểm hai định thức con còn lại, vì phải cả bốn cùng bằng không." },
          { html: R`$$\Delta_{134}=\begin{vmatrix}1&\alpha&1\\\alpha&2&3\\0&\beta&0\end{vmatrix}=-\beta(3-\alpha)=\beta(\alpha-3)=0\ ✔$$`,
            say: "Kiểm định thức con cột một, ba, bốn. Dòng ba là không, bêta, không, chỉ có một phần tử khác không, ô ba hai, dấu trừ. Định thức con còn lại là một, một, anpha, ba, bằng ba trừ anpha. Vậy delta một ba bốn bằng trừ bêta nhân ba trừ anpha, tức bêta nhân anpha trừ ba. Với anpha bằng ba thì bằng không. Đúng." },
          { html: R`$$\Delta_{123}=\begin{vmatrix}1&2&\alpha\\\alpha&1&2\\0&1&\beta\end{vmatrix}=\alpha^2-2\alpha\beta+\beta-2$$<div class="callout">$\alpha=3,\ \beta=\frac75$: $\ 9-\frac{42}5+\frac75-2=7-7=0$ ✔</div>`,
            say: "Kiểm định thức con cột một, hai, ba. Khai triển theo dòng ba là không, một, bêta. Ô ba hai, dấu trừ, định thức con một, anpha, anpha, hai, bằng hai trừ anpha bình, cho số hạng anpha bình trừ hai. Ô ba ba, dấu cộng, bêta nhân định thức một, hai, anpha, một, tức bêta nhân một trừ hai anpha. Tổng: anpha bình trừ hai anpha bêta cộng bêta trừ hai. Thế anpha bằng ba, bêta bằng bảy phần năm: chín, trừ bốn mươi hai phần năm, cộng bảy phần năm, trừ hai, bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận về tham số</span>Cả 4 định thức con $=0$ ⇒ hạng $\le2$ ⇒ PTTT $\iff\alpha=3$, $\beta=\frac75$.</div><div class="callout">Còn thiếu: <b>hệ thức</b> liên hệ giữa $x,y,z$.</div>`,
            say: "Cả bốn định thức con cùng bằng không, nên hạng nhỏ hơn hoặc bằng hai, ba vector phụ thuộc. Và các điều kiện cần cho thấy chỉ có cặp anpha bằng ba, bêta bằng bảy phần năm. Nhưng đề còn yêu cầu hệ thức liên hệ, mà định thức con không cho hệ thức. Ta phải giải thêm hệ thuần nhất." },
          { html: R`<div class="step"><b class="n">1</b><span>$ax+by+cz=O$ với $x=(1,2,3,1)$, $y=(3,1,2,3)$, $z=(0,1,\frac75,0)$</span></div><div class="step"><b class="n">2</b><span>Tọa độ 1 (và 4): $a+3b=0$. Tọa độ 2: $2a+b+c=0$</span></div>`,
            say: "Thay anpha bằng ba, bêta bằng bảy phần năm: x bằng một, hai, ba, một; y bằng ba, một, hai, ba; z bằng không, một, bảy phần năm, không. Giải a x cộng b y cộng c z bằng không. Tọa độ thứ nhất cho a cộng ba b bằng không, tọa độ thứ tư cho đúng phương trình đó. Tọa độ thứ hai cho hai a cộng b cộng c bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Chọn $b=-1$: $a=3$; $\ c=-2a-b=-6+1=-5$</span></div><div class="step"><b class="n">4</b><span>Kiểm tọa độ 3: $3\cdot3+(-1)\cdot2+(-5)\cdot\frac75=9-2-7=0$ ✔</span></div>$$3x-y-5z=O$$`,
            say: "Hệ có nghiệm không tầm thường nên chọn b bằng trừ một. Khi đó a cộng ba nhân trừ một bằng không, nên a bằng ba. Từ phương trình hai: c bằng trừ hai a trừ b, bằng trừ sáu cộng một, bằng trừ năm. Kiểm tọa độ thứ ba: ba nhân ba bằng chín, trừ hai, trừ năm nhân bảy phần năm bằng trừ bảy, tổng bằng không. Hệ thức: ba x trừ y trừ năm z bằng không. Cách một mất khoảng năm phút." }
        ]}
      ]},

      /* ================= CÁCH 2 — GAUSS ================= */
      { sec: "Cách 2 — Khử Gauss có tham số", title: "Khử cột 1 rồi so sánh hai dòng còn lại (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khử cột 1 bằng $D_2-\alpha D_1$. Còn hai dòng có tọa độ 1 bằng 0: $y'$ và $z$. Hạng $\lt3$ nghĩa là gì với hai dòng này?</div>`,
            say: "Cách hai, khử Gauss có tham số. Em hãy dừng video và thử làm theo cách này trước. Lấy dòng một làm trụ, có số một ở đầu nên không phải chia. Khử cột một bằng dòng hai trừ anpha lần dòng một. Khi đó còn hai dòng có tọa độ thứ nhất bằng không. Em hãy tự hỏi: hạng nhỏ hơn ba có nghĩa gì với hai dòng đó?", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$y'=y-\alpha x=(0,\ 1-2\alpha,\ 2-\alpha^2,\ 3-\alpha)$</span></div>`,
            say: "Dòng hai trừ anpha lần dòng một. Anpha lần x là anpha, hai anpha, anpha bình, anpha. Tọa độ một: anpha trừ anpha bằng không. Tọa độ hai: một trừ hai anpha. Tọa độ ba: hai trừ anpha bình. Tọa độ bốn: ba trừ anpha. Dòng mới y phẩy là không, một trừ hai anpha, hai trừ anpha bình, ba trừ anpha." },
          { html: R`<div class="chips"><span class="chip c1">$x=(1,2,\alpha,1)$ — trụ</span><span class="chip c2">$y'=(0,1-2\alpha,2-\alpha^2,3-\alpha)$</span><span class="chip c3">$z=(0,1,\beta,0)$</span></div><div class="callout">Hạng $=1+\text{hạng}\{y',z\}$. PTTT $\iff$ hạng$\{y',z\}\le1\iff y'=kz$ (vì $z\neq O$).</div>`,
            say: "Bây giờ x còn số một ở tọa độ đầu, còn y phẩy và z đều có tọa độ đầu bằng không. Vậy hạng bằng một cộng hạng của hai dòng y phẩy và z. Hạng nhỏ hơn ba khi và chỉ khi hai dòng này có hạng nhỏ hơn hoặc bằng một, tức tỉ lệ. Vì z khác vector không, tọa độ hai bằng một, nên điều đó có nghĩa y phẩy bằng k nhân z với một số k nào đó." },
          { html: R`<div class="step"><b class="n">2</b><span>Tọa độ 4: $3-\alpha=k\cdot0=0\Rightarrow\boxed{\alpha=3}$</span></div><div class="step"><b class="n">3</b><span>Tọa độ 2: $1-2\alpha=k\cdot1\Rightarrow k=1-6=-5$</span></div>`,
            say: "So sánh từng tọa độ của y phẩy bằng k nhân z. Tọa độ thứ tư: ba trừ anpha bằng k nhân không, bằng không. Suy ra anpha bằng ba. Tọa độ thứ hai: một trừ hai anpha bằng k nhân một. Thế anpha bằng ba: một trừ sáu bằng trừ năm, vậy k bằng trừ năm." },
          { html: R`<div class="step"><b class="n">4</b><span>Tọa độ 3: $2-\alpha^2=k\beta\Rightarrow 2-9=-5\beta\Rightarrow\boxed{\beta=\frac75}$</span></div><div class="callout">Khi đó $y'=(0,-5,-7,0)=-5(0,1,\tfrac75,0)=-5z$ ✔</div>`,
            say: "Tọa độ thứ ba: hai trừ anpha bình bằng k nhân bêta. Thế anpha bằng ba và k bằng trừ năm: hai trừ chín bằng trừ bảy, bằng trừ năm bêta. Vậy bêta bằng bảy phần năm. Thử lại: y phẩy khi đó là không, trừ năm, trừ bảy, không, và đúng bằng trừ năm lần z, vì trừ năm nhân bảy phần năm bằng trừ bảy." },
          { html: R`<div class="step"><b class="n">5</b><span>$y'=-5z\iff y-3x=-5z$</span></div>$$3x-y-5z=O$$<div class="callout">Cách 2 ≈ 4 phút: hệ thức có luôn từ phép khử.</div>`,
            say: "Hệ thức có ngay từ phép khử. Y phẩy là y trừ ba x, nhờ anpha bằng ba, và bằng trừ năm z. Chuyển vế: y trừ ba x cộng năm z bằng không, hay ba x trừ y trừ năm z bằng không. Khớp với cách một. Cách hai khoảng bốn phút, nhanh hơn cách một vì không phải tính bốn định thức con, và cho luôn hệ thức." }
        ]}
      ]},

      /* ================= CÁCH 3 — BIỂU DIỄN ================= */
      { sec: "Cách 3 — Biểu diễn y qua x và z", title: "Cách nên chọn: ra anpha ngay từ tọa độ 1 và 4 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng tỏ $x,z$ không tỉ lệ. Viết $y=ax+cz$ rồi so sánh <b>từng tọa độ</b>. Bắt đầu với tọa độ 1 và 4 — chỉ có một ẩn.</div>`,
            say: "Cách ba, biểu diễn y qua x và z. Em hãy dừng video và thử làm theo cách này trước. Trước hết chứng tỏ x và z không tỉ lệ. Rồi viết y bằng a x cộng c z và so sánh từng tọa độ, bắt đầu từ tọa độ thứ nhất và thứ tư, vì ở hai tọa độ đó z đều bằng không nên chỉ có một ẩn là a.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$x$ có tọa độ 1 là $1\neq0$; $z\neq O$ có tọa độ 1 là $0$ ⇒ $x,z$ <b>không tỉ lệ</b> ⇒ ĐLTT.</span></div><div class="callout">Vậy $x,y,z$ PTTT $\iff y=ax+cz$ (Ch. III §2.2 Nhận xét).</div>`,
            say: "Bước một: x và z có độc lập không? Tọa độ thứ nhất của x là một, khác không. Tọa độ thứ nhất của z là không và z khác vector không. Nếu x bằng k nhân z thì tọa độ đầu cho một bằng không, vô lý; nếu z bằng k nhân x thì tọa độ đầu cho k bằng không, nên z bằng không, vô lý. Vậy x và z độc lập. Nhờ đó x, y, z phụ thuộc khi và chỉ khi y bằng a x cộng c z." },
          { html: R`$$(\alpha,1,2,3)=a(1,2,\alpha,1)+c(0,1,\beta,0)$$<div class="chips"><span class="chip c1">T1: $\alpha=a$</span><span class="chip c2">T2: $1=2a+c$</span><span class="chip c3">T3: $2=a\alpha+c\beta$</span><span class="chip c4">T4: $3=a$</span></div>`,
            say: "Viết y bằng a x cộng c z, so sánh bốn tọa độ. Tọa độ một: anpha bằng a nhân một cộng c nhân không, bằng a. Tọa độ hai: một bằng hai a cộng c. Tọa độ ba: hai bằng a anpha cộng c bêta. Tọa độ bốn: ba bằng a nhân một cộng c nhân không, bằng a. Hai phương trình T một và T bốn mỗi cái chỉ chứa a." },
          { html: R`<div class="step"><b class="n">2</b><span>T1: $a=\alpha$; T4: $a=3$ ⇒ <b>$\alpha=3$</b></span></div><div class="callout">Không cần tính định thức nào: hai tọa độ $0$ của $z$ cho $\alpha$ ngay.</div>`,
            say: "Từ tọa độ một, a bằng anpha. Từ tọa độ bốn, a bằng ba. Hai điều này chỉ cùng đúng nếu anpha bằng ba. Đây chính là câu trả lời cho câu hỏi thầy đặt ở đầu: vì z có hai tọa độ không, nên hai tọa độ đó chỉ chứa a, so sánh hai tọa độ là ra anpha. Không phải tính định thức nào." },
          { html: R`<div class="step"><b class="n">3</b><span>T2: $1=2\cdot3+c\Rightarrow\boxed{c=-5}$</span></div><div class="step"><b class="n">4</b><span>T3: $2=3\cdot3+(-5)\beta=9-5\beta\Rightarrow\boxed{\beta=\frac75}$</span></div>`,
            say: "Có a bằng ba, tọa độ hai cho một bằng hai nhân ba cộng c, tức một bằng sáu cộng c, vậy c bằng trừ năm. Tọa độ ba cho hai bằng a anpha cộng c bêta, tức ba nhân ba cộng trừ năm bêta, bằng chín trừ năm bêta. Suy ra năm bêta bằng bảy, bêta bằng bảy phần năm. Cả hai tham số đã có, cùng đáp số với hai cách trước." },
          { html: R`$$y=3x-5z\iff3x-y-5z=O$$<div class="callout">Thử: $y-3x+5z=(3-3,\ 1-6+5,\ 2-9+7,\ 3-3)=O$ ✔. Cách 3 ≈ 2 phút.</div>`,
            say: "Hệ thức có ngay: y bằng ba x trừ năm z, hay ba x trừ y trừ năm z bằng không. Thử lại với x bằng một, hai, ba, một; y bằng ba, một, hai, ba; z bằng không, một, bảy phần năm, không. Tọa độ một: ba trừ ba cộng không, bằng không. Tọa độ hai: một trừ sáu cộng năm bằng không. Tọa độ ba: hai trừ chín cộng bảy bằng không. Tọa độ bốn: ba trừ ba bằng không. Cách ba chỉ khoảng hai phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 định thức con</td><td>Ch. V §4.3</td><td>≈ 5 phút</td><td>Chỉ để kiểm</td></tr><tr><td>2 khử Gauss</td><td>Ch. II §2.9</td><td>≈ 4 phút</td><td>Không có vector đặc biệt</td></tr><tr><td>3 biểu diễn</td><td>Ch. III §2.2</td><td>≈ 2 phút</td><td>🏆 có vector nhiều 0</td></tr></table>`,
            say: "Bảng so sánh. Cách một, định thức con, khoảng năm phút: phải tính bốn định thức cấp ba có tham số rồi vẫn phải giải thêm hệ để có hệ thức. Cách hai, khử Gauss, khoảng bốn phút. Cách ba, biểu diễn y qua x và z, khoảng hai phút và cho luôn hệ thức. Chênh lệch gấp hai đến hai rưỡi lần." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 3</b>: $x,z$ hiển nhiên ĐLTT ⇒ PTTT $\iff y=ax+cz$. Tọa độ 1 và 4 của $z$ bằng 0 ⇒ ra $\alpha=3$ ngay; rồi $c=-5$, $\beta=\frac75$; được luôn $y=3x-5z$.</div>`,
            say: "Cho bài này, cách nên chọn là cách ba. Nhìn vector z có hai tọa độ không, nhận ra x và z hiển nhiên độc lập, rồi viết y qua x và z. Hai tọa độ không của z cho anpha bằng ba ngay lập tức, từ đó ra c bằng trừ năm, bêta bằng bảy phần năm, và hệ thức y bằng ba x trừ năm z. Cả bài khoảng hai phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>$k$ vector trong $K^n$ với $k\lt n$: chọn $k-1$ vector <b>hiển nhiên ĐLTT</b> (nhiều số 0, hoặc đầu tiên khác nhau), viết vector còn lại theo chúng. Chỉ dùng định thức con / Gauss khi không có vector “đẹp”.</div>`,
            say: "Quy tắc chung. Khi có k vector trong không gian n chiều mà k nhỏ hơn n, hãy tìm k trừ một vector hiển nhiên độc lập, chẳng hạn vector có nhiều số không hoặc hai vector mà tọa độ đầu một cái khác không, một cái bằng không. Rồi viết vector còn lại qua chúng và so sánh từng tọa độ, bắt đầu từ tọa độ chứa ít ẩn nhất. Nếu không có vector đẹp thì mới khử Gauss." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: nhìn số 0 trước</span>Quét các vector, tìm vector nhiều số 0 ($z$: tọa độ 1 và 4). Chọn tọa độ mà vector đó bằng 0 để giải trước: mỗi tọa độ chỉ còn ít ẩn.</div>`,
            say: "Mẹo thứ nhất, quét số không trước khi bắt tay làm. Bài này vector z có số không ở tọa độ một và bốn. Hãy chọn đúng hai tọa độ đó để giải trước vì chúng chỉ chứa một ẩn. Tọa độ còn lại để dành thử lại. Cách nhìn này làm ba phút tính toán thành ba mươi giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Thế $\alpha=3,\beta=\frac75$ rồi kiểm $y-3x+5z=O$ <b>cả 4 tọa độ</b>: $(0,\ 0,\ 0,\ 0)$ ✔. Bốn phép tính ngắn, bắt được mọi lỗi.</div>`,
            say: "Mẹo thứ hai, thử lại hai mươi giây. Thế anpha bằng ba, bêta bằng bảy phần năm, rồi kiểm y trừ ba x cộng năm z bằng không ở cả bốn tọa độ. Thầy đã làm ở trên, cả bốn tọa độ đều bằng không. Nếu có một tọa độ khác không, em biết ngay mình tính sai đâu đó ở hai tọa độ chưa dùng, và quay lại soát." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: một định thức con bằng 0 là chưa đủ</span>$\alpha=3,\ \beta=0$: $\Delta_{124}=0$ và $\Delta_{134}=0$, nhưng $\Delta_{234}=7\neq0$ ⇒ hạng $=3$, <b>ĐLTT</b>. Phải kiểm <b>cả 4</b> định thức con.</div>`,
            say: "Bẫy lớn nhất của cách một: chỉ một định thức con bằng không là chưa đủ. Ví dụ lấy anpha bằng ba và bêta bằng không. Khi đó định thức một hai bốn bằng không, định thức một ba bốn cũng bằng không vì có thừa số anpha trừ ba, nhưng định thức hai ba bốn bằng chín trừ hai bằng bảy, khác không. Hạng bằng ba, hệ độc lập. Em phải kiểm đủ cả bốn định thức con." },
          { html: R`<div class="box warn"><span class="lbl">Các bẫy khác</span>• Ma trận $3\times4$ <b>không có</b> định thức; đừng viết “$\det=0$”.<br>• Hệ thức phải ghi rõ: $3x-y-5z=O$ (hệ số không đồng thời $0$).<br>• Khử Gauss: không chia cho $1-2\alpha$ (có thể $=0$).</div>`,
            say: "Các bẫy khác. Một: ma trận ba nhân bốn không có định thức, đừng viết định thức bằng không cho cả ma trận. Hai: kết luận hệ thức phải viết rõ ba x trừ y trừ năm z bằng vector không, với các hệ số không đồng thời bằng không. Ba: khi khử Gauss, không chia cho một trừ hai anpha vì biểu thức này có thể bằng không. Cứ nhân chéo hoặc so sánh tọa độ thay vì chia." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$x,y,z$ PTTT $\iff\alpha=3,\ \beta=\dfrac75$. Hệ thức: $3x-y-5z=O$, tức $y=3x-5z$.</div>`,
            say: "Tóm tắt bài tám. Đáp số: ba vector phụ thuộc tuyến tính khi và chỉ khi anpha bằng ba và bêta bằng bảy phần năm. Khi đó có hệ thức ba x trừ y trừ năm z bằng vector không, tức y bằng ba x trừ năm z. Ba cách cùng ra kết quả: định thức con năm phút, khử Gauss bốn phút, biểu diễn y qua x và z chỉ hai phút." },
          { html: R`<div class="callout">🎯 Đề thi: ít vector hơn số chiều ⇒ <b>chọn $k-1$ vector hiển nhiên ĐLTT, viết vector còn lại theo chúng</b>, so sánh tọa độ có ít ẩn nhất trước · định thức con cần <b>đủ mọi</b> định thức · thử lại cả 4 tọa độ.</div>`,
            say: "Chiến lược thi. Khi số vector ít hơn số chiều, tìm các vector hiển nhiên độc lập và biểu diễn vector còn lại theo chúng, bắt đầu từ tọa độ có ít ẩn nhất. Nếu dùng định thức con thì phải kiểm đủ mọi định thức. Cuối cùng thử lại ở cả bốn tọa độ. Em hãy tự làm lại bài này không xem video, rồi đối chiếu đáp số anpha bằng ba, bêta bằng bảy phần năm." }
        ]}
      ]}
    ]
  };
})();
