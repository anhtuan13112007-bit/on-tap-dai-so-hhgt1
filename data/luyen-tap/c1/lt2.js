/* Video giải bài — Chương 1, lt2: Ví dụ trong lý thuyết (mục 3.6) — tích hữu hướng của các vector đơn vị */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/lt2"] = {
    id: "g-lt2", title: "Ví dụ lý thuyết mục 3.6 — Tích hữu hướng của ba vector đơn vị: công thức tọa độ và vòng 1→2→3→1", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ trong lý thuyết — mục 3.6</h3><div class="box q"><span class="lbl">Đề bài</span>Dùng công thức tọa độ, kiểm tra $\vec e_1\times\vec e_1=\vec O$, $\vec e_1\times\vec e_2=\vec e_3$, $\vec e_1\times\vec e_3=-\vec e_2$, rồi suy ra $\vec e_2\times\vec e_3$, $\vec e_3\times\vec e_1$.</div>`,
            say: "Chào em. Đây là video về một ví dụ trong lý thuyết chương một, mục ba chấm sáu. Đề yêu cầu dùng công thức tọa độ để kiểm tra ba đẳng thức: e một nhân hữu hướng e một bằng vector không, e một nhân e hai bằng e ba, e một nhân e ba bằng trừ e hai. Sau đó suy ra e hai nhân e ba và e ba nhân e một." },
          { html: R`<div class="chips"><span class="chip c1">“Dùng công thức tọa độ”</span><span class="chip c2">3 phép kiểm tra</span><span class="chip c3">2 phép “suy ra”</span></div><div class="callout">Tổng cộng phải trả lời <b>5 tích</b>.</div>`,
            say: "Thầy gạch chân yêu cầu. Cụm từ dùng công thức tọa độ cho biết lời giải chính phải thay tọa độ vào công thức, không được chỉ nói theo hình vẽ. Có hai phần: ba phép kiểm tra, và hai phép suy ra. Tổng cộng năm tích. Bài ngắn nhưng kết quả của nó là bảng nhân dùng suốt học phần." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 — tích hữu hướng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">$\vec e_1=(1,0,0)$</span><span class="chip c2">$\vec e_2=(0,1,0)$</span><span class="chip c3">$\vec e_3=(0,0,1)$</span></div><div class="callout">Ba vector đơn vị trên ba trục $Ox,Oy,Oz$ (Ch. I §2.2).</div>`,
            say: "Nhận diện. Đây là dạng bốn, tính tích hữu hướng, trong trường hợp đơn giản nhất. Trước hết viết tọa độ: e một bằng một, không, không; e hai bằng không, một, không; e ba bằng không, không, một. Đây là ba vector đơn vị trên ba trục tọa độ, đã giới thiệu ở mục hai chấm hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: công thức tọa độ — Ch. I §2.2, §3.6</span><span class="chip c2">Cách 2: định thức hình thức — §3.6, Ch. V §2.2, §3.2</span><span class="chip c3">Cách 3: định nghĩa hình học — §2.1, §3.6</span></div>`,
            say: "Có ba cách. Cách một: công thức tọa độ, che cột, đúng như đề yêu cầu. Cách hai: viết tích hữu hướng thành định thức cấp ba có dòng đầu là e một, e hai, e ba, rồi dùng tính chất định thức ở chương năm. Cách ba: dùng định nghĩa hình học với tam diện thuận, hay nhất để kiểm lại dấu." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công cụ cho ba cách", scenes: [
        { title: "Công thức, tính chất, tam diện thuận", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — công thức tọa độ</span>$$\vec u\times\vec v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$$</div>`,
            say: "Lý thuyết thứ nhất, công thức tọa độ. Thành phần thứ nhất: u hai v ba trừ u ba v hai. Thành phần thứ hai: u ba v một trừ u một v ba. Thành phần thứ ba: u một v hai trừ u hai v một. Ở đây u là vector đứng trước dấu nhân, v là vector đứng sau; đổi vai là đổi dấu." },
          { html: R`<div class="box warn"><span class="lbl">Cách nhớ: che cột</span>Che cột $k$, tính định thức cấp 2 còn lại, dấu lần lượt $+,\,-,\,+$. <b>Thành phần giữa đổi dấu.</b></div>`,
            say: "Cách nhớ không cần học thuộc ba biểu thức: viết hai hàng tọa độ, muốn thành phần thứ k thì che cột thứ k và tính định thức cấp hai của phần còn lại, a d trừ b c. Dấu lần lượt là cộng, trừ, cộng. Nghĩa là riêng thành phần giữa phải đổi dấu. Cả bài này xoay quanh đúng điểm đó." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — phản giao hoán</span>$$\vec v\times\vec u=-\,\vec u\times\vec v$$Và $\vec u\times\vec u=\vec O$.</div>`,
            say: "Lý thuyết thứ hai, hai tính chất. Phản giao hoán: đổi thứ tự hai vector thì kết quả đổi dấu. Và một vector nhân hữu hướng với chính nó thì bằng vector không. Phản giao hoán là công cụ để suy ra e ba nhân e một từ e một nhân e ba mà không phải tính lại." },
          { html: R`<div class="box def"><span class="lbl">Định nghĩa hình học (§2.1, §3.6)</span>$\vec u\times\vec v$ vuông góc $\vec u,\vec v$; độ dài $\|\vec u\|\|\vec v\||\sin\varphi|$; $(\vec u,\vec v,\vec u\times\vec v)$ là <b>tam diện thuận</b>.</div>`,
            say: "Lý thuyết thứ ba, cho cách ba: định nghĩa hình học. Tích hữu hướng vuông góc với cả u và v, có độ dài bằng tích hai độ dài nhân sin góc xen giữa, và bộ ba u, v, tích của chúng là tam diện thuận, tức là theo quy tắc bàn tay phải. Ba trục Ox, Oy, Oz theo thứ tự đó là tam diện thuận." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Công thức tọa độ", title: "Lời giải chính theo yêu cầu đề (≈ 3 phút)", scenes: [
        { title: "Ba phép kiểm tra", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết hai hàng tọa độ cho $\vec e_1\times\vec e_1$, $\vec e_1\times\vec e_2$, $\vec e_1\times\vec e_3$, rồi che cột.</div>`,
            say: "Cách một, công thức tọa độ. Em hãy dừng video và thử làm theo cách này trước. Với mỗi tích trong ba tích đầu, viết hai hàng tọa độ, che từng cột, tính ba định thức cấp hai, nhớ đổi dấu thành phần giữa. Làm xong em bấm tiếp.", wait: 100 },
          { html: R`<h3>$\vec e_1\times\vec e_1$</h3>$$\begin{matrix}1&0&0\\1&0&0\end{matrix}$$$$(0-0,\ 0-0,\ 0-0)=\vec O$$`,
            say: "Tích thứ nhất: e một nhân e một. Hai hàng giống hệt nhau, đều là một, không, không. Che cột nào thì định thức cấp hai còn lại cũng có hai hàng giống nhau, nên a d trừ b c bằng không. Cả ba thành phần bằng không, kết quả là vector không. Đẳng thức thứ nhất được kiểm tra." },
          { html: R`<h3>$\vec e_1\times\vec e_2$</h3>$$\begin{matrix}1&0&0\\0&1&0\end{matrix}$$<div class="step"><b class="n">1</b><span>Thành phần 1: $0\cdot0-0\cdot1=0$</span></div>`,
            say: "Tích thứ hai: e một nhân e hai. Hàng trên một, không, không. Hàng dưới không, một, không. Che cột một, còn hàng trên không, không và hàng dưới một, không. Định thức bằng không nhân không trừ không nhân một, bằng không. Vậy thành phần thứ nhất bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Thành phần 2: $-(1\cdot0-0\cdot0)=0$</span></div><div class="step"><b class="n">3</b><span>Thành phần 3: $1\cdot1-0\cdot0=1$</span></div>$$\vec e_1\times\vec e_2=(0,0,1)=\vec e_3$$`,
            say: "Che cột hai: còn một, không ở trên và không, không ở dưới, định thức bằng không, đổi dấu vẫn là không. Che cột ba: còn một, không ở trên và không, một ở dưới, định thức bằng một nhân một trừ không nhân không, bằng một. Kết quả là không, không, một, đúng bằng e ba." },
          { html: R`<h3>$\vec e_1\times\vec e_3$</h3>$$\begin{matrix}1&0&0\\0&0&1\end{matrix}$$<div class="step"><b class="n">1</b><span>Thành phần 1: $0\cdot1-0\cdot0=0$</span></div>`,
            say: "Tích thứ ba: e một nhân e ba. Hàng trên một, không, không. Hàng dưới không, không, một. Che cột một, còn không, không ở trên và không, một ở dưới. Định thức bằng không nhân một trừ không nhân không, bằng không. Thành phần thứ nhất bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Thành phần 2 (<b>đổi dấu</b>)</span></div>$$-(1\cdot1-0\cdot0)=-1$$`,
            say: "Che cột hai: còn một, không ở trên và không, một ở dưới. Định thức bằng một nhân một trừ không nhân không, bằng một. Đây là thành phần giữa nên phải đổi dấu, thành trừ một. Đây chính là chỗ làm xuất hiện dấu trừ trong đẳng thức của đề. Quên đổi dấu là em ra cộng e hai, sai." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 3: $1\cdot0-0\cdot0=0$</span></div>$$\vec e_1\times\vec e_3=(0,-1,0)=-\vec e_2$$`,
            say: "Che cột ba: còn một, không ở trên và không, không ở dưới, định thức bằng không. Vậy e một nhân e ba bằng không, trừ một, không, tức là trừ e hai. Cả ba đẳng thức của đề đã được kiểm tra bằng công thức tọa độ." }
        ]},
        { title: "Hai phép suy ra", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\vec e_2\times\vec e_3$. Sau đó suy ra $\vec e_3\times\vec e_1$ <b>không cần che cột</b>.</div>`,
            say: "Đến phần suy ra. Em hãy dừng video và thử làm trước. Tính e hai nhân e ba bằng công thức. Còn e ba nhân e một, hãy nghĩ xem nó liên hệ thế nào với một tích đã tính ở trên, để không phải che cột lần nữa.", wait: 60 },
          { html: R`<h3>$\vec e_2\times\vec e_3$</h3>$$\begin{matrix}0&1&0\\0&0&1\end{matrix}$$$$(1\cdot1-0\cdot0,\ 0,\ 0)=\vec e_1$$`,
            say: "E hai nhân e ba: hàng trên không, một, không; hàng dưới không, không, một. Che cột một, định thức bằng một nhân một trừ không nhân không, bằng một. Che cột hai và cột ba, mỗi phần còn lại đều có một cột toàn số không, nên bằng không. Kết quả là một, không, không, tức e một." },
          { html: R`<h3>$\vec e_3\times\vec e_1$</h3>$$\vec e_3\times\vec e_1=-(\vec e_1\times\vec e_3)=-(-\vec e_2)=\vec e_2$$`,
            say: "E ba nhân e một: đây chính là e một nhân e ba viết ngược thứ tự. Theo tính phản giao hoán, nó bằng trừ của e một nhân e ba. Mà e một nhân e ba bằng trừ e hai. Trừ của trừ e hai là e hai. Vậy e ba nhân e một bằng e hai, chỉ một dòng." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$\vec e_1\times\vec e_1=\vec O$, $\vec e_1\times\vec e_3=-\vec e_2$<br>$\vec e_1\times\vec e_2=\vec e_3$<br>$\vec e_2\times\vec e_3=\vec e_1$<br>$\vec e_3\times\vec e_1=\vec e_2$</div>`,
            say: "Kết luận đầy đủ năm tích. E một nhân e một bằng vector không. E một nhân e hai bằng e ba. E một nhân e ba bằng trừ e hai. E hai nhân e ba bằng e một. E ba nhân e một bằng e hai. Ba đẳng thức dạng một hai ra ba, hai ba ra một, ba một ra hai tạo thành vòng rất dễ nhớ." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức hình thức", title: "Dùng tính chất định thức (≈ 2 phút)", scenes: [
        { title: "Viết thành định thức cấp ba", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $\vec e_1\times\vec e_2$ thành định thức có dòng 1 là $\vec e_1,\vec e_2,\vec e_3$ rồi khai triển theo dòng 1.</div>`,
            say: "Cách hai, định thức hình thức. Em hãy dừng video và thử làm theo cách này trước. Viết e một nhân e hai thành định thức cấp ba: dòng một là ba vector e một, e hai, e ba; dòng hai là tọa độ vector thứ nhất; dòng ba là tọa độ vector thứ hai. Rồi khai triển theo dòng một.", wait: 60 },
          { html: R`$$\vec e_1\times\vec e_2=\begin{vmatrix}\vec e_1&\vec e_2&\vec e_3\\1&0&0\\0&1&0\end{vmatrix}$$<div class="callout">Gọi là “hình thức” vì dòng 1 là vector, không phải số.</div>`,
            say: "Giáo trình viết tích hữu hướng dưới dạng này ở mục ba chấm sáu. Gọi là định thức hình thức vì dòng đầu gồm vector chứ không phải số; ta chỉ mượn quy tắc khai triển theo dòng, mục ba chấm hai của chương năm. Khai triển theo dòng một chính là che cột với dấu cộng, trừ, cộng." },
          { html: R`$$\vec e_1(0-0)-\vec e_2(0-0)+\vec e_3(1-0)=\vec e_3$$`,
            say: "Khai triển: e một nhân định thức con gồm không, không, một, không, bằng không. Trừ e hai nhân định thức con gồm một, không, không, không, cũng bằng không. Cộng e ba nhân định thức con gồm một, không, không, một, bằng một. Tổng còn lại là e ba, khớp với cách một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — tính chất định thức</span>• Hai dòng bằng nhau ⇒ định thức $=0$ ⇒ $\vec e_1\times\vec e_1=\vec O$.<br>• Đổi chỗ hai dòng ⇒ đổi dấu ⇒ $\vec e_3\times\vec e_1=-\,\vec e_1\times\vec e_3$.</div>`,
            say: "Ưu điểm của cách này: tính chất định thức ở chương năm, mục hai chấm hai, cho ngay hai kết quả mà không cần tính. Hai dòng bằng nhau thì định thức bằng không, nên e một nhân e một là vector không. Đổi chỗ dòng hai và dòng ba thì định thức đổi dấu, đó chính là tính phản giao hoán." },
          { html: R`$$\vec e_1\times\vec e_3=\begin{vmatrix}\vec e_1&\vec e_2&\vec e_3\\1&0&0\\0&0&1\end{vmatrix}=-\vec e_2$$`,
            say: "Kiểm luôn e một nhân e ba. Dòng hai là một, không, không; dòng ba là không, không, một. Số hạng của e một bằng không, số hạng của e ba bằng không. Số hạng của e hai là trừ e hai nhân định thức con gồm một, không, không, một, bằng một. Vậy kết quả là trừ e hai, đúng như đề." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định nghĩa hình học", title: "Vuông góc, độ dài, tam diện thuận (≈ 2 phút)", scenes: [
        { title: "Xác định phương, độ dài, chiều", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $\vec e_2\times\vec e_3$: tìm <b>phương</b>, <b>độ dài</b>, rồi <b>chiều</b>.</div>`,
            say: "Cách ba, định nghĩa hình học. Em hãy dừng video và thử làm theo cách này trước. Với e hai nhân e ba, lần lượt trả lời ba câu hỏi: vector đó nằm trên phương nào, độ dài bằng bao nhiêu, và hướng về phía nào.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Vuông góc $\vec e_2,\vec e_3$ ⇒ cùng phương $\vec e_1$.</span></div><div class="step"><b class="n">2</b><span>Độ dài $1\cdot1\cdot\sin90^\circ=1$ ⇒ $\pm\vec e_1$.</span></div>`,
            say: "Phương: vector phải vuông góc với cả e hai và e ba, tức vuông góc với mặt phẳng yOz, nên nằm trên trục Ox, cùng phương với e một. Độ dài: một nhân một nhân sin chín mươi độ, bằng một. Vậy chỉ còn hai khả năng: e một hoặc trừ e một." },
          { html: R`<div class="step"><b class="n">3</b><span>$(\vec e_2,\vec e_3,\vec e_1)$ là hoán vị vòng quanh của $(\vec e_1,\vec e_2,\vec e_3)$ ⇒ thuận ⇒ dấu $+$.</span></div>$$\vec e_2\times\vec e_3=\vec e_1$$`,
            say: "Chiều: bộ e hai, e ba, e một là hoán vị vòng quanh của bộ e một, e hai, e ba. Hoán vị vòng quanh giữ nguyên tính thuận nghịch, nên bộ này là tam diện thuận. Vậy phải chọn dấu cộng: e hai nhân e ba bằng e một. Em có thể dùng bàn tay phải để thử." },
          { html: R`<div class="box ex"><span class="lbl">Dấu trừ đến từ đâu?</span>$\vec e_1\times\vec e_3=\pm\vec e_2$; bộ $(\vec e_1,\vec e_3,\vec e_2)$ chỉ đổi chỗ hai vector ⇒ <b>nghịch</b>. Nên tích là $-\vec e_2$.</div>`,
            say: "Cũng lý luận đó giải thích dấu trừ trong đề. E một nhân e ba cùng phương e hai, độ dài một. Bộ e một, e ba, e hai chỉ khác bộ chuẩn ở chỗ đổi chỗ hai vector, nên là tam diện nghịch. Muốn được tam diện thuận phải đảo chiều, tức lấy trừ e hai. Khớp hoàn toàn với cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 tọa độ</td><td>Ch. I §3.6</td><td>≈ 3 phút</td><td>🏆 đề yêu cầu</td></tr><tr><td>2 định thức</td><td>Ch. V §2.2</td><td>≈ 2 phút</td><td>biện luận dấu</td></tr><tr><td>3 hình học</td><td>Ch. I §2.1</td><td>≈ 2 phút</td><td>kiểm lại dấu</td></tr></table>`,
            say: "Bảng so sánh. Cách một, công thức tọa độ, khoảng ba phút, là cách đề yêu cầu. Cách hai, định thức hình thức, khoảng hai phút, hay ở chỗ tính chất định thức cho ngay trường hợp vector không và đổi dấu. Cách ba, định nghĩa hình học, khoảng hai phút, dùng để kiểm lại dấu rất nhanh." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> cho ba phép kiểm tra. Phần “suy ra”: công thức (hoặc Cách 3) cho $\vec e_2\times\vec e_3$, <b>phản giao hoán</b> cho $\vec e_3\times\vec e_1$.</div>`,
            say: "Cho bài này, đề đã ghi rõ dùng công thức tọa độ, nên lời giải chính là cách một cho ba phép đầu. Phần suy ra: e hai nhân e ba tính bằng công thức hoặc lý luận hình học, còn e ba nhân e một dùng phản giao hoán, một dòng là xong. Cách ba để kiểm lại dấu trước khi nộp." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>• Đề chỉ định công cụ ⇒ làm đúng công cụ đó.<br>• Tích đã biết, cần thứ tự ngược ⇒ đổi dấu.<br>• Vector số cụ thể ⇒ che cột, rồi thử bằng tích vô hướng.</div>`,
            say: "Quy tắc chung. Đề chỉ định công cụ thì phải làm đúng công cụ đó, cách khác chỉ để kiểm tra. Khi đã biết u nhân v mà cần v nhân u thì đổi dấu, không tính lại. Còn với vector có số cụ thể thì che cột, sau đó thử kết quả bằng hai tích vô hướng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Vòng 1→2→3→1 và các lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Vòng tròn</span><div class="big">$1\to2\to3\to1$</div>Đi <b>thuận</b> vòng: dấu $+$. Đi <b>ngược</b>: dấu $-$. Trùng chỉ số: $\vec O$.</div>`,
            say: "Mẹo quan trọng nhất: vẽ vòng tròn một, hai, ba rồi quay về một. Nhân hai vector theo đúng chiều vòng thì được vector thứ ba với dấu cộng. Đi ngược vòng thì được vector thứ ba với dấu trừ. Hai chỉ số giống nhau thì được vector không. Ví dụ e một rồi e ba là đi ngược vòng, nên ra trừ e hai." },
          { html: R`<div class="box ex"><span class="lbl">Nhân tay không cần công thức</span>$$(\vec e_1+2\vec e_2)\times\vec e_3=-\vec e_2+2\vec e_1$$</div>`,
            say: "Ứng dụng của bảng nhân: tính tích hữu hướng bằng cách phân phối. Ví dụ e một cộng hai e hai, nhân với e ba. Phân phối được e một nhân e ba cộng hai lần e hai nhân e ba. Số hạng đầu là trừ e hai, số hạng sau là hai e một. Kết quả là hai, trừ một, không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $\vec e_1\times\vec e_3=+\vec e_2$: quên đổi dấu thành phần giữa.<br>• $\vec e_1\times\vec e_1=\vec O$ là <b>vector</b>; còn $\langle\vec e_1,\vec e_1\rangle=1$ là <b>số</b>.</div>`,
            say: "Hai bẫy. Một, lỗi phổ biến nhất: viết e một nhân e ba bằng cộng e hai do quên đổi dấu thành phần giữa. Hai: lẫn tích hữu hướng với tích vô hướng. E một nhân hữu hướng e một là vector không, có mũi tên; còn tích vô hướng của e một với chính nó là số một. Hai thứ hoàn toàn khác nhau." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Kết quả khác $\vec O$ phải vuông góc hai vector đầu và dài $1$.</div>`,
            say: "Cách thử lại trong mười giây: nếu hai vector khác nhau thì kết quả phải là một vector đơn vị trên đúng trục còn lại, vuông góc với hai vector ban đầu. Nếu em được một vector có thành phần trên trục của một trong hai vector nhân, chắc chắn đã che nhầm cột." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Bảng nhân ba vector đơn vị", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>$\vec e_1\times\vec e_2=\vec e_3$<br>$\vec e_2\times\vec e_3=\vec e_1$<br>$\vec e_3\times\vec e_1=\vec e_2$<br>Đảo thứ tự ⇒ đổi dấu; $\vec e_i\times\vec e_i=\vec O$.</div>`,
            say: "Tóm tắt. E một nhân e hai bằng e ba. E hai nhân e ba bằng e một. E ba nhân e một bằng e hai. Đảo thứ tự hai vector thì đổi dấu, và mỗi vector nhân hữu hướng với chính nó bằng vector không. Chỉ cần nhớ vòng tròn một hai ba là dựng lại được toàn bộ bảng." },
          { html: R`<div class="callout">🎯 Đề yêu cầu công thức tọa độ ⇒ che cột, đổi dấu giữa; phần “suy ra” ⇒ phản giao hoán. Xem tiếp: <b>bài tập mục 3.6</b> về độ dài $\|\vec u\times\vec v\|$.</div>`,
            say: "Khi thi, đề yêu cầu công thức tọa độ thì che cột và đổi dấu thành phần giữa, đến phần suy ra thì dùng tính phản giao hoán. Em hãy tự viết lại năm tích ra giấy mà không nhìn, rồi xem tiếp video bài tập mục ba chấm sáu, chứng minh công thức độ dài của tích hữu hướng." }
        ]}
      ]}
    ]
  };
})();
