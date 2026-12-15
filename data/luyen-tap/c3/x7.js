/* Video giải bài — Chương 3, x7: Bài bổ sung 7 (bổ sung hệ a, b thành cơ sở của R^4, tìm phần bù đại số) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/x7"] = {
    id: "g-x7", title: "Bài bổ sung 7 — bổ sung hai vector thành cơ sở của không gian bốn chiều và chỉ ra một phần bù đại số", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 7</h3><div class="box q"><span class="lbl">Đề bài</span>Bổ sung hệ $a=(1,1,0,0)$, $b=(0,1,1,0)$ thành một cơ sở của $\mathbb R^4$, chỉ ra một phần bù đại số của $L(a,b)$.</div>`,
            say: "Chào em. Đây là video của bài bổ sung bảy, chương ba. Đề cho hai vector a bằng một một không không, và b bằng không một một không, trong R bốn. Yêu cầu có hai việc. Một là bổ sung hệ này thành một cơ sở của R bốn. Hai là chỉ ra một phần bù đại số của không gian sinh bởi a và b. Thầy sẽ giải thật chậm theo cách nên chọn, rồi xem hai cách còn lại." },
          { html: R`<div class="chips"><span class="chip c1">Hệ $\{a,b\}$: 2 vector</span><span class="chip c2">$\mathbb R^4$: $\dim=4$</span><span class="chip c3">Việc 1: bổ sung thành cơ sở</span><span class="chip c4">Việc 2: phần bù của $L(a,b)$</span></div><div class="callout">Gợi ý trong sách: “$a,b$ ĐLTT (Mệnh đề 2.4 iv)” và “thêm vector chính tắc cho ma trận có dạng tam giác”.</div>`,
            say: "Gạch chân dữ kiện. Hệ có hai vector, không gian có bốn chiều, nên cần thêm hai vector. Việc một là bổ sung thành cơ sở, việc hai là chỉ ra phần bù đại số. Gợi ý của đề rất rõ: a và b độc lập tuyến tính, theo Mệnh đề hai chấm bốn phần bốn, và ta chọn thêm các vector chính tắc sao cho ma trận các dòng có dạng tam giác. Thầy sẽ làm đúng hướng này." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 14: bổ sung — phần bù — thương</span><span class="chip c2">Ví dụ mẫu của dạng <b>trùng</b> bài này</span></div><div class="box warn"><span class="lbl">Dấu hiệu</span>“Bổ sung hệ … thành một cơ sở” + “phần bù đại số” ⇒ dùng Mệnh đề 2.4 (iv) và mục 3.2.</div>`,
            say: "Nhận diện. Chữ bổ sung hệ thành cơ sở, cộng với chữ phần bù đại số, là dấu hiệu của dạng mười bốn. Bài này trùng với ví dụ mẫu của dạng, nên nếu em đã học video dạng mười bốn thì đây là lúc luyện lại bằng một bài cụ thể. Căn cứ lý thuyết là Mệnh đề hai chấm bốn phần bốn và mục ba chấm hai của chương ba." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: bậc thang, thêm $e_j$ ở cột không trụ — Ch. III 2.4 (iv), §2.6, §3.2</span><span class="chip c2">Cách 2: thêm từng vector — Ch. III §2.2</span><span class="chip c3">Cách 3: kiểm bằng định thức cấp 4 — Ch. V §1.5, §3.1</span></div>`,
            say: "Bài có ba cách. Cách một: đưa về bậc thang rồi thêm vector chính tắc ở các cột không có trụ. Cách hai: thêm từng vector và kiểm vector đó không thuộc không gian sinh của hệ trước. Cách ba: chọn thử vector rồi kiểm bằng định thức cấp bốn, kiến thức chương năm. Thầy sẽ giải cách một thật chậm, hai cách còn lại ngắn hơn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Mệnh đề 2.4, phần bù và hạng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III — Mệnh đề 2.4</span>$\dim V=n$. (iii) $n$ vector ĐLTT là cơ sở. (iv) Hệ ĐLTT có $\lt n$ vector thì bổ sung được thành cơ sở.</div>`,
            say: "Công cụ thứ nhất, Mệnh đề hai chấm bốn của chương ba. Cho không gian n chiều. Phần ba: n vector độc lập tuyến tính là một cơ sở. Phần bốn: mọi hệ độc lập tuyến tính có ít hơn n vector đều bổ sung được thành cơ sở. Đề dùng phần bốn để đảm bảo bài làm được, và ta dùng phần ba để kết luận cơ sở." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §3.2 — phần bù đại số</span>$V_2$ là phần bù của $V_1$ nếu $V=V_1\oplus V_2$. Cách lấy: cơ sở $\mathcal B_1$ của $V_1$ bổ sung thành cơ sở $\mathcal B$ của $V$ ⇒ $V_2=L(\mathcal B\setminus\mathcal B_1)$.</div>`,
            say: "Công cụ thứ hai, mục ba chấm hai. Phần bù đại số của V một là không gian V hai sao cho V là tổng trực tiếp của V một và V hai. Cách tạo ra nó rất gọn: lấy cơ sở của V một, bổ sung thành cơ sở của V, rồi lấy không gian sinh bởi các vector vừa thêm. Như vậy việc hai của đề được giải ngay khi xong việc một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.6 — hạng</span>Với ma trận <b>bậc thang</b>, hạng $=$ số dòng khác không; các dòng khác không có <b>vị trí đầu</b> ở các cột khác nhau thì ĐLTT.</div>`,
            say: "Công cụ thứ ba, mục hai chấm sáu, về hạng. Với ma trận dạng bậc thang, hạng bằng số dòng khác không. Nói cách khác, các dòng khác không mà số khác không đầu tiên của chúng nằm ở các cột khác nhau thì độc lập tuyến tính. Đây chính là lý do ma trận tam giác trên với đường chéo khác không có hạng đủ." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Bậc thang: thêm e_j ở cột không có trụ", title: "Cách nên chọn, giải trọn vẹn (≈ 2 phút khi thi)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng minh $a,b$ ĐLTT. Lập ma trận hai dòng, chọn các vector chính tắc cần thêm. Lập ma trận bốn dòng và kết luận cơ sở. Chỉ ra phần bù đại số.</div>`,
            say: "Cách một, cách thầy khuyên chọn. Em hãy dừng video và thử làm theo cách này trước. Chứng minh a và b độc lập tuyến tính. Lập ma trận hai dòng, chọn các vector chính tắc cần thêm. Lập ma trận bốn dòng, kết luận cơ sở, rồi chỉ ra phần bù đại số. Làm xong em bấm tiếp để đối chiếu từng bước.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $b=\lambda a$. Tọa độ 1: $0=\lambda\cdot1$ ⇒ $\lambda=0$ ⇒ $b=O$, vô lý.</span></div><div class="step"><b class="n">2</b><span>$a=\mu b$ cũng vô lý: tọa độ 1 cho $1=\mu\cdot0$.</span></div>`,
            say: "Bước một: chứng minh a và b độc lập. Hai vector khác không độc lập khi không tỉ lệ. Giả sử b bằng lambda nhân a. So tọa độ thứ nhất: không bằng lambda nhân một, suy ra lambda bằng không, khi đó b bằng vector không, mâu thuẫn vì b khác không. Còn giả sử a bằng muy nhân b thì tọa độ thứ nhất cho một bằng muy nhân không, vô lý. Vậy hai vector không tỉ lệ." },
          { html: R`<div class="callout">$a,b$ không tỉ lệ ⇒ ĐLTT (Ch. III §2.2). Có $2\lt4$ vector ⇒ <b>bổ sung được</b> (Mệnh đề 2.4 iv) và cần thêm đúng $4-2=2$ vector.</div>`,
            say: "Hai vector không tỉ lệ thì độc lập tuyến tính, mục hai chấm hai. Hệ có hai vector, ít hơn bốn, nên theo Mệnh đề hai chấm bốn phần bốn nó bổ sung được thành cơ sở. Số vector cần thêm đúng bằng bốn trừ hai, tức hai vector. Nếu cuối bài em thêm số vector khác hai thì phải xem lại." },
          { html: R`<div class="step"><b class="n">3</b><span>Xếp $a$, $b$ thành hai dòng:</span></div>$$\begin{pmatrix}1&1&0&0\\0&1&1&0\end{pmatrix}$$`,
            say: "Bước ba: lập ma trận hai nhân bốn, dòng một là a, dòng hai là b. Ta muốn tìm hai dòng nữa sao cho ma trận bốn nhân bốn có dạng tam giác. Muốn vậy, trước hết ta nhìn xem hai dòng này bắt đầu từ cột nào." },
          { html: R`<div class="chips"><span class="chip c1">Dòng 1: vị trí đầu ở cột <b>1</b></span><span class="chip c2">Dòng 2: vị trí đầu ở cột <b>2</b></span><span class="chip c3">Cột 3, 4: chưa có dòng nào bắt đầu ở đây</span></div>`,
            say: "Dòng một có số khác không đầu tiên ở cột một. Dòng hai có số khác không đầu tiên ở cột hai, bên trái nó là số không. Như vậy hai dòng đã đứng bậc thang. Hai cột chưa có dòng nào bắt đầu là cột ba và cột bốn. Hai cột này chính là chỗ ta cần thêm vector." },
          { html: R`<div class="step"><b class="n">4</b><span>Thêm $e_3=(0,0,1,0)$ để có dòng bắt đầu ở cột 3; thêm $e_4=(0,0,0,1)$ để có dòng bắt đầu ở cột 4.</span></div><div class="callout">Không chọn $e_1,e_2$: cột 1, 2 đã có dòng bắt đầu ở đó.</div>`,
            say: "Bước bốn: thêm e ba, là không không một không, để có một dòng bắt đầu ở cột ba. Thêm e bốn, là không không không một, để có một dòng bắt đầu ở cột bốn. Chú ý ta không thêm e một và e hai, vì cột một và cột hai đã có dòng bắt đầu ở đó rồi. Thêm vào sẽ tạo hai dòng cùng vị trí đầu, không còn là bậc thang." },
          { html: R`$$\begin{pmatrix}1&1&0&0\\0&1&1&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$`,
            say: "Bước năm: viết ma trận bốn nhân bốn. Bốn dòng lần lượt là a, b, e ba, e bốn. Em đọc từng dòng: một một không không; không một một không; không không một không; không không không một. Mọi số dưới đường chéo đều bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Ma trận <b>tam giác trên</b>, đường chéo $1,1,1,1$ đều khác $0$.</span></div><div class="step"><b class="n">6</b><span>4 dòng khác không, vị trí đầu ở cột $1,2,3,4$ ⇒ <b>hạng $=4$</b> (§2.6).</span></div>`,
            say: "Bước sáu: ma trận tam giác trên, đường chéo gồm bốn số một, đều khác không. Bước bảy: cả bốn dòng đều khác không, và vị trí đầu của chúng ở các cột một, hai, ba, bốn, đôi một khác nhau. Do đó hạng của ma trận bằng bốn, theo mục hai chấm sáu. Nghĩa là bốn vector độc lập tuyến tính." },
          { html: R`<div class="callout">4 vector ĐLTT trong $\mathbb R^4$ ($\dim=4$) ⇒ <b>cơ sở</b> (Mệnh đề 2.4 iii). Cơ sở cần tìm: $\{a,\ b,\ e_3,\ e_4\}$.</div>`,
            say: "Bước tám: bốn vector độc lập tuyến tính trong không gian bốn chiều. Theo Mệnh đề hai chấm bốn phần ba, chúng là một cơ sở của R bốn. Vậy việc một xong: cơ sở cần tìm gồm a, b, e ba, e bốn. Em lưu ý ta không cần chứng minh hệ sinh riêng, vì đủ số vector và độc lập là đủ." },
          { html: R`<div class="step"><b class="n">7</b><span>Theo §3.2: $L(e_3,e_4)$ là một <b>phần bù đại số</b> của $L(a,b)$.</span></div><div class="callout">$\mathbb R^4=L(a,b)\oplus L(e_3,e_4)$, $\operatorname{codim}L(a,b)=2$.</div>`,
            say: "Bước chín, việc hai: theo mục ba chấm hai, không gian sinh bởi các vector vừa thêm, tức e ba và e bốn, là một phần bù đại số của không gian sinh bởi a và b. Viết gọn, R bốn bằng tổng trực tiếp của hai không gian sinh đó. Số đối chiều của không gian sinh bởi a, b bằng hai." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại giao</span>$L(a,b)\ni sa+tb=(s,\ s+t,\ t,\ 0)$. Nếu cũng thuộc $L(e_3,e_4)=\{(0,0,*,*)\}$ thì $s=0$, $s+t=0$ ⇒ $t=0$ ⇒ vector $=O$.</div>`,
            say: "Một bước thử lại cho chắc. Vector bất kỳ của không gian sinh bởi a và b là s, s cộng t, t, không. Nếu nó cũng thuộc không gian sinh bởi e ba và e bốn, vốn có hai tọa độ đầu bằng không, thì s bằng không và s cộng t bằng không, suy ra t cũng bằng không. Vậy giao chỉ có vector không, đúng với tổng trực tiếp." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại sinh đủ $\mathbb R^4$</span>$e_1=a-b+e_3$, $\ e_2=b-e_3$, cùng $e_3,e_4$ ⇒ cả $e_1,e_2,e_3,e_4$ nằm trong $L(a,b,e_3,e_4)$.</div>`,
            say: "Thử lại thứ hai: bốn vector có sinh ra cả R bốn không. Ta viết các vector chính tắc theo cơ sở mới. e một bằng a trừ b cộng e ba: một một không không trừ không một một không là một, không, trừ một, không, cộng e ba thành một, không, không, không, đúng. e hai bằng b trừ e ba, đúng. Còn e ba và e bốn có sẵn. Vậy mọi vector đều biểu diễn được." },
          { html: R`<div class="box sum"><span class="lbl">Cách trình bày trên giấy thi (≈ 2 phút)</span>① $a,b$ không tỉ lệ ⇒ ĐLTT, $2\lt4$ ⇒ bổ sung được.<br>② Thêm $e_3,e_4$: ma trận dòng tam giác, đường chéo $\neq0$ ⇒ hạng 4 ⇒ cơ sở.<br>③ Phần bù: $L(e_3,e_4)$.</div>`,
            say: "Tổng hợp thành bài làm ngắn để em viết lên giấy thi. Một: a và b không tỉ lệ nên độc lập, hai nhỏ hơn bốn nên bổ sung được. Hai: thêm e ba và e bốn, ma trận các dòng là tam giác với đường chéo khác không, nên hạng bốn, vậy là cơ sở. Ba: phần bù đại số là không gian sinh bởi e ba và e bốn. Bài làm này chỉ khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Thêm từng vector không thuộc không gian sinh", title: "Theo đúng chứng minh của Mệnh đề 2.4 (iv) (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Thử $e_3$: có thuộc $L(a,b)$ không? Rồi thử $e_4$ có thuộc $L(a,b,e_3)$ không? Giải bằng cách so sánh từng tọa độ.</div>`,
            say: "Cách hai, thêm từng vector, chính là lập luận chứng minh Mệnh đề hai chấm bốn phần bốn. Em hãy dừng video và thử làm theo cách này trước. Kiểm e ba có thuộc không gian sinh bởi a, b không, bằng cách so sánh từng tọa độ. Nếu không thuộc, thêm vào, rồi kiểm e bốn có thuộc không gian sinh bởi a, b, e ba không. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$e_3=sa+tb$ ⇒ $(0,0,1,0)=(s,\ s+t,\ t,\ 0)$.</span></div><div class="step"><b class="n">2</b><span>Tọa độ 1: $s=0$; tọa độ 3: $t=1$; tọa độ 2: $s+t=0$ ⇒ $1=0$, vô lý.</span></div>`,
            say: "Bước một: giả sử e ba bằng s a cộng t b, tức không không một không bằng s, s cộng t, t, không. Bước hai: tọa độ thứ nhất cho s bằng không. Tọa độ thứ ba cho t bằng một. Khi đó tọa độ thứ hai đòi hỏi s cộng t bằng không, tức một bằng không, vô lý. Vậy e ba không thuộc không gian sinh bởi a và b." },
          { html: R`<div class="callout">$a,b$ ĐLTT, $e_3\notin L(a,b)$ ⇒ $\{a,b,e_3\}$ ĐLTT. Tiếp: $e_4=sa+tb+ue_3$ ⇒ tọa độ 4: $1=0$, <b>vô lý</b> ⇒ $e_4\notin L(a,b,e_3)$.</div>`,
            say: "Thêm e ba vào thì ba vector a, b, e ba độc lập. Bước ba: giả sử e bốn bằng s a cộng t b cộng u e ba. Xét tọa độ thứ tư: vế trái là một, vế phải toàn số không, vì cả a, b, e ba đều có tọa độ thứ tư bằng không. Tức một bằng không, vô lý. Vậy e bốn không thuộc, và bốn vector a, b, e ba, e bốn độc lập tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả Cách 2</span>4 vector ĐLTT trong $\mathbb R^4$ ⇒ cơ sở $\{a,b,e_3,e_4\}$; phần bù $L(e_3,e_4)$. ≈ 4 phút, đúng đáp số Cách 1.</div>`,
            say: "Kết quả cách hai: cùng cơ sở a, b, e ba, e bốn, cùng phần bù. Cách này đúng và dễ hiểu, nhưng mất khoảng bốn phút vì phải giải hai hệ nhỏ. Nó đặc biệt hữu ích khi đề yêu cầu em chứng minh theo đúng cách giáo trình, hoặc khi hệ vector cho trước quá lộn xộn để nhìn ra bậc thang." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Chọn thử rồi kiểm bằng định thức cấp 4", title: "Mỗi lần thử một định thức (≈ 3 phút / lần)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Thêm $e_1,e_4$ vào $a,b$, lập ma trận $4\times4$ và tính định thức. Có phải là cơ sở không? Phần bù khi đó là gì?</div>`,
            say: "Cách ba, dùng định thức. Em hãy dừng video và thử làm theo cách này trước. Lần này đổi một chút: thêm e một và e bốn vào a, b. Lập ma trận bốn nhân bốn và tính định thức. Hỏi đó có phải là cơ sở không, và khi đó phần bù đại số là gì. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$\begin{vmatrix}1&1&0&0\\0&1&1&0\\1&0&0&0\\0&0&0&1\end{vmatrix}=1\cdot\begin{vmatrix}1&1&0\\0&1&1\\1&0&0\end{vmatrix}=1$$`,
            say: "Khai triển định thức theo dòng cuối. Dòng cuối chỉ có một số khác không là số một ở góc phải dưới, dấu cộng, nên định thức bằng định thức cấp ba còn lại. Định thức cấp ba đó, khai triển theo dòng ba, bằng một nhân định thức hai nhân hai một không, một một, là một. Vậy định thức bằng một, khác không." },
          { html: R`<div class="callout">$\det=1\neq0$ ⇒ $\{a,b,e_1,e_4\}$ là cơ sở (Ch. V §3.1) ⇒ $L(e_1,e_4)$ cũng là một phần bù đại số.</div>`,
            say: "Định thức khác không, nên bốn vector độc lập, và là một cơ sở. Phần bù khi đó là không gian sinh bởi e một và e bốn. Đây là phần bù khác với đáp số của cách một, nhưng cũng đúng, vì đề chỉ yêu cầu chỉ ra một phần bù. Phần bù không duy nhất, nên cả hai đáp số đều được điểm." },
          { html: R`<div class="step"><b class="n">3</b><span>Thêm $e_1,e_2$: $a=e_1+e_2$ ⇒ $\det=0$ ✗.</span></div><div class="step"><b class="n">4</b><span>Thêm $e_3,e_4$: tam giác ⇒ $\det=1$ ✔ (quay lại Cách 1).</span></div>`,
            say: "Đối chiếu thêm hai lần thử. Thêm e một và e hai: định thức bằng không, vì a bằng e một cộng e hai nên bốn dòng phụ thuộc. Cặp này sai. Thêm e ba và e bốn: ma trận tam giác nên định thức bằng một, trở lại cách một. Mỗi lần thử như vậy là một định thức cấp bốn, khoảng ba phút." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả Cách 3</span>Cặp bổ sung đúng: $\{e_3,e_4\}$, $\{e_1,e_4\}$ (và cả $\{e_2,e_4\}$); sai: $\{e_1,e_2\}$. Cách này tốt để <b>kiểm</b>, không tốt để <b>tìm</b>.</div>`,
            say: "Kết luận cách ba. Các cặp có e bốn đều cho cơ sở, riêng cặp e một, e hai thì sai. Em thấy cách này chính xác nhưng tốn thời gian, và không hướng dẫn em chọn vector nào ngay từ đầu. Nên dùng nó để kiểm lại đáp án của cách một khi còn dư thời gian, chứ đừng dùng làm cách chính." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Bậc thang + $e_j$</td><td>Ch. III 2.4(iv), §2.6, §3.2</td><td>≈ 2 phút</td><td>🏆 mặc định</td></tr><tr><td>2 Thêm từng vector</td><td>Ch. III §2.2</td><td>≈ 4 phút</td><td>đề đòi chứng minh theo giáo trình</td></tr><tr><td>3 Định thức</td><td>Ch. V §1.5, §3.1</td><td>≈ 3 phút / lần</td><td>kiểm lại, số chiều nhỏ</td></tr></table>`,
            say: "Bảng so sánh. Cách một, bậc thang và thêm vector chính tắc, khoảng hai phút, dùng chương ba. Cách hai, thêm từng vector, khoảng bốn phút, dùng mục hai chấm hai. Cách ba, định thức, khoảng ba phút một lần thử, dùng chương năm. Cách một nhanh nhất và không cần kiến thức của chương nào khác ngoài chương ba." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: $a,b$ đã bậc thang, chỉ cần thêm $e_3,e_4$ — 2 phút, kèm câu “ma trận tam giác, đường chéo khác 0 ⇒ hạng 4”. Phần bù $L(e_3,e_4)$.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách một, vì a và b đã ở dạng bậc thang sẵn, ta chỉ việc thêm e ba và e bốn rồi viết câu kết: ma trận tam giác, đường chéo khác không nên hạng bằng bốn. Phần bù đại số là không gian sinh bởi e ba và e bốn. Cả bài chỉ khoảng hai phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>Hệ ít vector, số nhỏ ⇒ <b>Cách 1</b>. Hệ chưa bậc thang ⇒ khử Gauss trước, rồi mới thêm $e_j$ ở cột không trụ. Đề đòi “chứng minh theo mệnh đề” ⇒ Cách 2. Còn thời gian ⇒ Cách 3 để kiểm.</div>`,
            say: "Quy tắc chung cho bài tương tự. Hệ có ít vector và số đơn giản thì dùng cách một. Nếu hệ chưa ở dạng bậc thang, hãy khử Gauss trước rồi mới thêm vector chính tắc ở các cột không có trụ. Nếu đề đòi chứng minh theo mệnh đề thì dùng cách hai. Còn thừa thời gian thì dùng cách ba để kiểm lại kết quả." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Cột 4 của $a,b$ toàn $0$ ⇒ <b>phải</b> thêm một vector có tọa độ 4 khác $0$ ⇒ có ngay $e_4$. Cột 3: chỉ $b$ có số $1$, còn lại cần $e_3$ để có vị trí đầu ở cột 3.</div>`,
            say: "Mẹo nhìn nhanh. Tọa độ thứ tư của a và b đều bằng không, nên chắc chắn phải thêm một vector có tọa độ thứ tư khác không, và e bốn là lựa chọn gọn nhất. Với cột ba, vector b có số một nhưng b đã dùng làm dòng bắt đầu ở cột hai, nên cần thêm e ba để có dòng bắt đầu ở cột ba. Nhìn hai cột này là ra đáp số trong mười giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Viết $e_1=a-b+e_3$ và $e_2=b-e_3$ ⇒ cả 4 vector chính tắc đều biểu diễn được qua $a,b,e_3,e_4$ ⇒ hệ sinh $\mathbb R^4$, 4 vector ⇒ cơ sở ✔.</div>`,
            say: "Thử lại mười giây: biểu diễn thử hai vector chính tắc còn lại. e một bằng a trừ b cộng e ba. e hai bằng b trừ e ba. Hai đẳng thức này em nhẩm kiểm từng tọa độ được ngay. Như vậy bốn vector mới sinh ra mọi vector chính tắc, nên sinh ra cả R bốn, và có đúng bốn vector, nên là cơ sở." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Thêm $e_1,e_2$ vì “trông tự nhiên” ⇒ sai, $a=e_1+e_2$.<br>• Chọn $e_3$ rồi quên $e_4$ (chỉ có 3 vector) — luôn đếm: phải ra 4.<br>• Nghĩ phần bù duy nhất, rồi lo vì đáp án khác sách: $L(e_1,e_4)$ cũng đúng.</div>`,
            say: "Các bẫy hay gặp trong bài này. Một: thêm e một và e hai chỉ vì nhìn tự nhiên, trong khi a bằng e một cộng e hai nên hệ phụ thuộc. Hai: thêm thiếu vector, chỉ được ba vector, nên cuối bài luôn phải đếm xem có đúng bốn không. Ba: lo lắng vì đáp án khác sách. Phần bù đại số không duy nhất, nên đáp án như không gian sinh bởi e một và e bốn vẫn đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khác</span>• Phần bù đại số <b>không</b> cần vuông góc với $L(a,b)$; không dùng tích vô hướng ở đây.<br>• Kết luận “cơ sở” cần đúng $\dim=4$ vector <b>và</b> ĐLTT, đừng chỉ nói “4 vector”.</div>`,
            say: "Hai bẫy nữa. Một: phần bù đại số không cần vuông góc, nên em không dùng tích vô hướng ở bài này. Phần bù trực giao là khái niệm khác, thuộc chương sau. Hai: khi kết luận cơ sở, em phải nêu cả hai điều, đủ bốn vector và độc lập tuyến tính. Chỉ nói bốn vector thì chưa đủ, vì bốn vector chưa chắc độc lập." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 7", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Cơ sở: $a$, $b$, $e_3$, $e_4$.<br>Phần bù: $L(e_3,e_4)$ (hoặc $L(e_1,e_4)$).<br>$\operatorname{codim}L(a,b)=2$.</div>`,
            say: "Tóm tắt bài bổ sung bảy. Cơ sở của R bốn gồm a, b, cộng hai vector chính tắc e ba và e bốn. Phần bù đại số của không gian sinh bởi a và b là không gian sinh bởi e ba và e bốn. Một phần bù khác cũng đúng là không gian sinh bởi e một và e bốn. Số đối chiều của không gian sinh bởi a, b bằng hai." }
        ]},
        { title: "Chiến lược khi thi", kind: "recap", steps: [
          { html: R`<div class="callout">🎯 Đề thi: <b>đếm</b> số vector cần thêm → <b>bậc thang</b> → thêm $e_j$ ở cột <b>không trụ</b> → “tam giác, đường chéo $\neq0$ ⇒ hạng đủ ⇒ cơ sở” → phần bù $=L$(vector thêm).</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Đếm số vector cần thêm. Đưa về bậc thang. Thêm vector chính tắc ở các cột không có trụ. Viết câu kết: ma trận tam giác, đường chéo khác không, hạng đủ, nên là cơ sở. Cuối cùng phần bù là không gian sinh bởi các vector vừa thêm. Em hãy làm lại bài này không xem video, rồi thử đổi hai vector khác và làm tiếp." }
        ]}
      ]}
    ]
  };
})();
