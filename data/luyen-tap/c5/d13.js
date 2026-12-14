/* Video giải bài — Chương 5, d13: Dạng 13 — ví dụ mẫu (hạng bằng tử thức bao quanh; ma trận không vuông; tham số) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d13"] = {
    id: "g-d13", title: "Dạng 13 — tìm hạng bằng tử thức bao quanh, ma trận không vuông và có tham số (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 13</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm hạng của $$A=\begin{pmatrix}1&2&3\\2&4&m\\1&1&1\end{pmatrix}$$ theo tham số $m$.</div>`,
            say: "Chào em. Đây là video của dạng mười ba: tìm hạng của ma trận bằng tử thức. Ví dụ mẫu là ma trận A cấp ba có chứa tham số m. Dòng một là một, hai, ba. Dòng hai là hai, bốn, m. Dòng ba là một, một, một. Yêu cầu: tìm hạng của A, tùy theo giá trị của m. Video này dạy cả dạng bài, nên trước khi giải ví dụ, thầy sẽ minh họa phương pháp trên một ma trận không vuông." },
          { html: R`<div class="chips"><span class="chip c1">Ma trận vuông $3\times3$</span><span class="chip c2">Chứa tham số $m$ ở ô $(2,3)$</span><span class="chip c3">Hỏi hạng <b>theo $m$</b> ⇒ phải chia trường hợp</span></div><div class="callout">Chữ “theo $m$” báo hiệu: đáp số là <b>nhiều trường hợp</b>, tách ở giá trị làm định thức bằng 0.</div>`,
            say: "Thầy gạch chân ba điều. Một: ma trận vuông cấp ba, nên chỉ có đúng một tử thức cấp ba là chính định thức. Hai: tham số m nằm ở ô dòng hai cột ba. Ba: đề hỏi hạng theo m, nghĩa là đáp số sẽ gồm nhiều trường hợp, và các trường hợp tách nhau ở những giá trị của m làm định thức bằng không. Đây là dấu hiệu nhận ra bài hạng có tham số." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 13 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 13 — Hạng bằng tử thức</span><b>Khi nào:</b> tìm hạng, nhất là có tham số; hoặc kiểm hệ vectơ ĐLTT bằng định thức.<br><div class="step"><b class="n">1</b><span>Tìm một tử thức cấp $r$ khác 0.</span></div><div class="step"><b class="n">2</b><span>Xét các tử thức cấp $r+1$ <b>bao quanh</b> nó: tất cả bằng 0 ⇒ hạng $=r$; có một cái khác 0 ⇒ tăng $r$.</span></div></div>`,
            say: "Nhận diện dạng mười ba. Dạng này xuất hiện khi đề yêu cầu tìm hạng của ma trận, nhất là khi có tham số, hoặc kiểm tra một hệ vectơ có độc lập tuyến tính hay không bằng định thức. Các bước chung. Bước một: tìm một tử thức cấp r khác không. Bước hai: xét các tử thức cấp r cộng một bao quanh nó. Nếu tất cả đều bằng không thì hạng bằng r, còn có một cái khác không thì ta tăng r lên một và lặp lại." },
          { html: R`<div class="box thm"><span class="lbl">Bước 3 — khi có tham số</span>Giải phương trình “định thức lớn nhất $=0$” rồi xét <b>riêng</b> từng nghiệm. Giá trị tham số còn lại cho hạng lớn nhất.</div><div class="chips"><span class="chip c1">Cách 1: tử thức — Ch. V §4.3</span><span class="chip c2">Cách 2: khử Gauss bậc thang — Ch. II</span><span class="chip c3">Cách 3: quan hệ giữa các dòng — Ch. III</span></div>`,
            say: "Bước ba khi có tham số: giải phương trình định thức lớn nhất bằng không, rồi xét riêng từng nghiệm. Với các giá trị tham số còn lại, hạng là lớn nhất có thể. Bài này giải được bằng ba cách. Cách một: tử thức, mục bốn chấm ba chương năm. Cách hai: khử Gauss về bậc thang, chương hai. Cách ba: nhìn quan hệ phụ thuộc giữa các dòng, chương ba về độc lập tuyến tính." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu chọn cách</span>Ma trận <b>vuông có tham số</b> ⇒ tử thức (một $\det$ cho mọi trường hợp).<br>Ma trận <b>không vuông</b> hoặc cỡ lớn ⇒ khử Gauss thường nhanh hơn.<br>Thấy dòng <b>tỉ lệ</b> ⇒ nhìn là ra hạng giảm.</div>`,
            say: "Dấu hiệu chọn cách. Ma trận vuông có tham số thì dùng tử thức, vì chỉ một định thức cho ngay mọi trường hợp. Ma trận không vuông hoặc cỡ lớn thì khử Gauss thường nhanh hơn, vì xét nhiều tử thức rất mệt. Nếu nhìn thấy hai dòng tỉ lệ thì hạng giảm, em có thể nhận ra ngay. Bây giờ ta ôn lý thuyết rồi minh họa phương pháp." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Tử thức, hạng, tử thức bao quanh", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §4.3 — Tử thức</span>$A$ có $m$ dòng, $n$ cột. <b>Tử thức cấp $k$</b> là định thức của ma trận con cấp $k$ tạo bởi giao của $k$ dòng và $k$ cột của $A$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục bốn chấm ba: tử thức. Cho ma trận A có m dòng, n cột. Chọn k dòng và k cột, giữ lại các phần tử ở giao của chúng, ta được một ma trận vuông cấp k. Định thức của nó gọi là tử thức cấp k của A. Ma trận không vuông vẫn có tử thức, chỉ là không có định thức của chính nó." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề — hạng qua tử thức</span>$$\operatorname{rank}A=r\iff\text{có tử thức cấp }r\neq0\text{ và mọi tử thức cấp }r+1\text{ bằng }0$$Hệ quả: $\operatorname{rank}A\le\min(m,n)$; hạng = số dòng ĐLTT = số cột ĐLTT.</div>`,
            say: "Mệnh đề chính: hạng của A bằng r khi và chỉ khi có một tử thức cấp r khác không, và mọi tử thức cấp r cộng một đều bằng không. Hệ quả: hạng không vượt quá số dòng và số cột, và hạng chính là số dòng độc lập tuyến tính, cũng bằng số cột độc lập tuyến tính. Ý chứng minh: tử thức cấp r khác không nghĩa là r cột tương ứng độc lập." },
          { html: R`<div class="box thm"><span class="lbl">Tử thức bao quanh — rút gọn công việc</span>Nếu đã có tử thức cấp $r$ khác 0, chỉ cần xét các tử thức cấp $r+1$ <b>chứa nó</b>. Số tử thức bao quanh: $(m-r)(n-r)$.</div><div class="box warn"><span class="lbl">Bẫy</span>Chỉ <b>một</b> tử thức cấp $r+1$ bằng 0 thì <b>chưa đủ</b> kết luận hạng $\le r$.</div>`,
            say: "Điều làm phương pháp nhanh gọn là tử thức bao quanh. Nếu đã có tử thức cấp r khác không, ta chỉ cần xét các tử thức cấp r cộng một chứa nó, tức là thêm đúng một dòng và một cột. Số tử thức như vậy là m trừ r nhân n trừ r. Nhưng cẩn thận bẫy: chỉ một tử thức cấp r cộng một bằng không thì chưa đủ kết luận. Phải tất cả các tử thức bao quanh đều bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Hạng bằng khử Gauss</span>Biến đổi dòng sơ cấp <b>không đổi hạng</b>. Về bậc thang: hạng = số dòng <b>khác 0</b>.</div><div class="box thm"><span class="lbl">Ch. III — Độc lập tuyến tính</span>$\operatorname{rank}A=$ số dòng ĐLTT. Hai dòng tỉ lệ ⇒ phụ thuộc ⇒ hạng giảm.</div>`,
            say: "Hai lý thuyết còn lại cho cách hai và cách ba. Chương hai: các phép biến đổi dòng sơ cấp không làm đổi hạng. Khi đã đưa về dạng bậc thang, hạng bằng số dòng khác không. Chương ba: hạng bằng số dòng độc lập tuyến tính, nên nếu có hai dòng tỉ lệ, hoặc một dòng là tổ hợp của các dòng khác, thì hạng giảm. Giờ ta minh họa trên ma trận không vuông." }
        ]}
      ]},

      /* ================= MINH HỌA 3x4 ================= */
      { sec: "Minh họa — ma trận 3×4", title: "Tử thức bao quanh trên ma trận không vuông", scenes: [
        { title: "Hạng của ma trận 3×4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ví dụ giáo trình tr. 75</span>Tìm hạng $$B=\begin{pmatrix}1&2&3&4\\5&6&7&8\\6&8&10&12\end{pmatrix}$$ Gợi ý: tử thức góc trên trái, rồi các tử thức cấp 3 bao quanh.</div>`,
            say: "Trước khi giải ví dụ có tham số, thầy minh họa phương pháp trên một ma trận không vuông, ví dụ ở trang bảy mươi lăm giáo trình. Ma trận B có ba dòng, bốn cột: một, hai, ba, bốn; năm, sáu, bảy, tám; sáu, tám, mười, mười hai. Em hãy dừng video và thử tìm hạng bằng tử thức bao quanh. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Tử thức cấp 2 ở góc trên trái (dòng 1, 2; cột 1, 2)</span></div>$$\begin{vmatrix}1&2\\5&6\end{vmatrix}=1\cdot6-2\cdot5=-4\neq0$$<div class="callout">$\Rightarrow\operatorname{rank}B\ge2$</div>`,
            say: "Bước một, tìm tử thức cấp hai khác không. Lấy góc trên trái, dòng một, dòng hai, cột một, cột hai: một, hai ở trên, năm, sáu ở dưới. Định thức bằng một nhân sáu trừ hai nhân năm, bằng sáu trừ mười, bằng trừ bốn. Khác không. Vậy hạng của B ít nhất là hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Các tử thức cấp 3 <b>bao quanh</b> nó</span></div><div class="callout">Phải chứa dòng 1, 2 và cột 1, 2 ⇒ thêm dòng 3 và <b>một</b> cột trong $\{3,4\}$: chỉ có $(3-2)(4-2)=2$ tử thức: cột $\{1,2,3\}$ và cột $\{1,2,4\}$ (thay vì cả 4 tử thức cấp 3).</div>`,
            say: "Bước hai, các tử thức cấp ba bao quanh tử thức vừa chọn. Chúng phải chứa dòng một, dòng hai, cột một, cột hai, nên chỉ cần thêm dòng ba và một cột trong hai cột còn lại là cột ba hoặc cột bốn. Vậy chỉ có hai tử thức cần xét: cột một, hai, ba và cột một, hai, bốn. Thay vì phải tính cả bốn tử thức cấp ba của ma trận. Công thức m trừ r nhân n trừ r, bằng một nhân hai, bằng hai." },
          { html: R`$$\begin{vmatrix}1&2&3\\5&6&7\\6&8&10\end{vmatrix}$$<div class="callout">Sarrus: xuôi $60+120+84=264$; ngược $108+56+100=264$ ⇒ $\det=0$.</div>`,
            say: "Tử thức thứ nhất, cột một, hai, ba. Sarrus. Ba tích xuôi: một nhân sáu nhân mười bằng sáu mươi; năm nhân tám nhân ba bằng một trăm hai mươi; sáu nhân hai nhân bảy bằng tám mươi tư. Tổng là hai trăm sáu mươi bốn. Ba tích ngược: ba nhân sáu nhân sáu bằng một trăm lẻ tám; bảy nhân tám nhân một bằng năm mươi sáu; mười nhân hai nhân năm bằng một trăm. Tổng cũng là hai trăm sáu mươi bốn. Hiệu bằng không." },
          { html: R`$$\begin{vmatrix}1&2&4\\5&6&8\\6&8&12\end{vmatrix}$$<div class="callout">Xuôi: $72+160+96=328$; ngược: $144+64+120=328$ ⇒ $\det=0$.</div>`,
            say: "Tử thức thứ hai, cột một, hai, bốn. Ba tích xuôi: một nhân sáu nhân mười hai bằng bảy mươi hai; năm nhân tám nhân bốn bằng một trăm sáu mươi; sáu nhân hai nhân tám bằng chín mươi sáu. Tổng ba trăm hai mươi tám. Ba tích ngược: bốn nhân sáu nhân sáu bằng một trăm bốn mươi bốn; tám nhân tám nhân một bằng sáu mươi tư; mười hai nhân hai nhân năm bằng một trăm hai mươi. Tổng cũng ba trăm hai mươi tám. Hiệu bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Tử thức cấp 2 $=-4\neq0$ và <b>cả hai</b> tử thức cấp 3 bao quanh bằng 0 ⇒ $\operatorname{rank}B=2$.</div>`,
            say: "Kết luận. Có tử thức cấp hai khác không, và cả hai tử thức cấp ba bao quanh nó đều bằng không. Theo mệnh đề, hạng của B bằng hai. Em để ý ta chỉ tính hai định thức cấp ba, không phải bốn. Đó là sức mạnh của tử thức bao quanh." },
          { html: R`<div class="box thm"><span class="lbl">Vì sao đúng — nhìn vào dòng</span>Dòng 3 $=$ dòng 1 $+$ dòng 2: $(1+5,\,2+6,\,3+7,\,4+8)=(6,8,10,12)$ ✔<br>⇒ <b>mọi</b> tử thức cấp 3 (chứa cả 3 dòng) có dòng 3 = tổng hai dòng trên ⇒ bằng 0.</div>`,
            say: "Vì sao ra không? Nhìn vào các dòng. Dòng một cộng dòng hai: một cộng năm bằng sáu, hai cộng sáu bằng tám, ba cộng bảy bằng mười, bốn cộng tám bằng mười hai. Đúng bằng dòng ba. Vậy dòng ba là tổ hợp của hai dòng đầu, và mọi tử thức cấp ba, vì phải chứa cả ba dòng, đều có một dòng bằng tổng hai dòng kia nên bằng không. Thầy đã kiểm bằng phần mềm: cả bốn tử thức cấp ba đều bằng không." },
          { html: R`<div class="box sum"><span class="lbl">So sánh nhanh: khử Gauss</span>$D_2-5D_1=(0,-4,-8,-12)$, $D_3-6D_1=(0,-4,-8,-12)$ ⇒ $D_3-D_2=0$ ⇒ <b>2 dòng khác 0</b> ⇒ hạng 2. Chưa đến 1 phút.</div>`,
            say: "So sánh với khử Gauss. Dòng hai trừ năm lần dòng một, ra không, trừ bốn, trừ tám, trừ mười hai. Dòng ba trừ sáu lần dòng một, cũng ra không, trừ bốn, trừ tám, trừ mười hai. Hai dòng này giống nhau, nên dòng ba trừ dòng hai bằng không. Còn hai dòng khác không, hạng bằng hai. Chưa đến một phút, nhanh hơn tử thức. Đây là lý do với ma trận không vuông, Gauss thường là lựa chọn tốt." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tử thức", title: "Một định thức cho mọi trường hợp (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ví dụ mẫu</span>Tính $\det A$ theo $m$. Với $m$ làm $\det A\neq0$ ⇒ hạng? Với $m$ làm $\det A=0$: thay $m$ vào, tìm tử thức cấp 2 khác 0.</div>`,
            say: "Bây giờ giải ví dụ mẫu. Cách một, tử thức. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của A theo tham số m. Với những m làm định thức khác không thì hạng bằng ba. Với m làm định thức bằng không, thay m vào ma trận, rồi tìm một tử thức cấp hai khác không. Làm xong em bấm tiếp để đối chiếu.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>$\det A$ — Sarrus, xuôi</span></div>$$1\cdot4\cdot1+2\cdot1\cdot3+1\cdot2\cdot m=4+6+2m=10+2m$$`,
            say: "Bước một, định thức A bằng Sarrus. Ba tích xuôi: a một một nhân a hai hai nhân a ba ba bằng một nhân bốn nhân một, bằng bốn. Tích thứ hai, a hai một, a ba hai, a một ba, bằng hai nhân một nhân ba, bằng sáu. Tích thứ ba, a ba một, a một hai, a hai ba, bằng một nhân hai nhân m, bằng hai m. Tổng xuôi là mười cộng hai m." },
          { html: R`<div class="step"><b class="n">2</b><span>$\det A$ — Sarrus, ngược</span></div>$$3\cdot4\cdot1+m\cdot1\cdot1+1\cdot2\cdot2=12+m+4=16+m$$$$\det A=(10+2m)-(16+m)=m-6$$`,
            say: "Bước hai, ba tích ngược. Tích thứ nhất, a một ba, a hai hai, a ba một, bằng ba nhân bốn nhân một, bằng mười hai. Tích thứ hai, a hai ba, a ba hai, a một một, bằng m nhân một nhân một, bằng m. Tích thứ ba, a ba ba, a một hai, a hai một, bằng một nhân hai nhân hai, bằng bốn. Tổng ngược là mười sáu cộng m. Định thức bằng mười cộng hai m, trừ cả cụm mười sáu cộng m, bằng m trừ sáu." },
          { html: R`<div class="box sum"><span class="lbl">Trường hợp $m\neq6$</span>$\det A=m-6\neq0$ ⇒ có tử thức cấp 3 khác 0 ⇒ $\operatorname{rank}A=3$.</div>`,
            say: "Trường hợp thứ nhất: m khác sáu. Khi đó định thức A bằng m trừ sáu khác không. Ma trận có ba dòng nên không thể có tử thức cấp bốn. Có một tử thức cấp ba khác không, nên hạng bằng ba, hạng lớn nhất có thể." },
          { html: R`<div class="box q"><span class="lbl">Trường hợp $m=6$</span>$$A=\begin{pmatrix}1&2&3\\2&4&6\\1&1&1\end{pmatrix}$$$\det A=0$ ⇒ mọi tử thức cấp 3 bằng 0 ⇒ $\operatorname{rank}A\le2$.</div>`,
            say: "Trường hợp thứ hai: m bằng sáu. Thay vào ma trận, dòng hai thành hai, bốn, sáu. Định thức A bằng không. Ma trận chỉ có một tử thức cấp ba duy nhất là chính định thức A, nên mọi tử thức cấp ba đều bằng không. Suy ra hạng nhiều nhất là hai. Việc còn lại là tìm một tử thức cấp hai khác không." },
          { html: R`$$\begin{vmatrix}1&2\\1&1\end{vmatrix}=1\cdot1-2\cdot1=-1\neq0$$<div class="callout">Dòng 1, 3 và cột 1, 2 — <b>không chứa</b> tham số. ⇒ $\operatorname{rank}A=2$.</div>`,
            say: "Chọn dòng một và dòng ba, cột một và cột hai: một, hai ở trên, một, một ở dưới. Định thức bằng một nhân một trừ hai nhân một, bằng trừ một. Khác không. Vậy hạng ít nhất hai, nhiều nhất hai, nên bằng hai. Em để ý: tử thức này lấy từ dòng một và dòng ba, không chứa tham số, nên tính nhanh và không bị ảnh hưởng bởi m." },
          { html: R`<table class="mini"><tr><td><b>$m$</b></td><td><b>$\det A$</b></td><td><b>Hạng</b></td></tr><tr><td>$m\neq6$</td><td>$m-6\neq0$</td><td>$3$</td></tr><tr><td>$m=6$</td><td>$0$</td><td>$2$</td></tr></table><div class="callout">Cách 1 ≈ 2 phút.</div>`,
            say: "Đáp số cách một. Khi m khác sáu, định thức khác không, hạng bằng ba. Khi m bằng sáu, định thức bằng không và có tử thức cấp hai khác không, hạng bằng hai. Cách này mất khoảng hai phút, và quan trọng là đã chia đúng hai trường hợp." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Khử Gauss về bậc thang", title: "Đếm số dòng khác 0 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khử cột 1 bằng $D_2-2D_1$, $D_3-D_1$; sắp thành bậc thang; xét $m=6$ và $m\neq6$.</div>`,
            say: "Cách hai, khử Gauss về bậc thang. Em hãy dừng video và thử làm theo cách này trước. Dùng dòng một làm trụ để khử cột một ở dòng hai và dòng ba. Sắp xếp các dòng thành bậc thang, rồi xem số dòng khác không thay đổi thế nào theo m. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$D_2-2D_1:\ (2,4,m)-(2,4,6)=(0,0,m-6)$$$$D_3-D_1:\ (1,1,1)-(1,2,3)=(0,-1,-2)$$`,
            say: "Dòng hai trừ hai lần dòng một: hai trừ hai, bốn trừ bốn, m trừ sáu, được không, không, m trừ sáu. Dòng ba trừ dòng một: một trừ một, một trừ hai, một trừ ba, được không, trừ một, trừ hai. Hai phép này cộng bội của dòng khác nên không đổi hạng." },
          { html: R`$$\begin{pmatrix}1&2&3\\2&4&m\\1&1&1\end{pmatrix}\to\begin{pmatrix}1&2&3\\0&-1&-2\\0&0&m-6\end{pmatrix}$$<div class="callout">Đổi chỗ $D_2\leftrightarrow D_3$ để thành bậc thang. Trụ: $1,\ -1,\ m-6$.</div>`,
            say: "Đổi chỗ dòng hai và dòng ba cho đúng dạng bậc thang. Ta được dòng một là một, hai, ba. Dòng hai là không, trừ một, trừ hai. Dòng ba là không, không, m trừ sáu. Hai trụ đầu là một và trừ một, luôn khác không. Trụ thứ ba là m trừ sáu, phụ thuộc vào m." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$m\neq6$: 3 dòng khác 0 ⇒ hạng $3$.<br>$m=6$: dòng cuối $=0$ ⇒ 2 dòng khác 0 ⇒ hạng $2$.</div><div class="callout">Cách 2 ≈ 2 phút, <b>không cần tìm tử thức</b>; trụ $m-6$ chính là $\det A$ (đến dấu).</div>`,
            say: "Đọc kết quả. Nếu m khác sáu thì trụ thứ ba khác không, ba dòng khác không, hạng bằng ba. Nếu m bằng sáu thì dòng cuối bằng không, còn hai dòng khác không, hạng bằng hai. Em để ý trụ cuối m trừ sáu chính là định thức A, đến dấu, đúng như tích các trụ: một nhân trừ một nhân m trừ sáu, nhân thêm trừ một vì đổi chỗ hai dòng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Nhìn quan hệ giữa các dòng", title: "Dòng tỉ lệ và độc lập tuyến tính (≈ 1–2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>So dòng 2 $(2,4,m)$ với $2\times$ dòng 1. Khi nào hai dòng tỉ lệ? Còn khi nào ba dòng ĐLTT?</div>`,
            say: "Cách ba, nhìn quan hệ giữa các dòng, kiến thức chương ba. Em hãy dừng video và thử làm theo cách này trước. So sánh dòng hai là hai, bốn, m với hai lần dòng một là hai, bốn, sáu. Hai dòng này tỉ lệ khi nào? Và khi chúng không tỉ lệ thì ba dòng có độc lập tuyến tính không?", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$m=6$: dòng 2 $=2\cdot$dòng 1</span></div>$$\text{dòng 2}=(2,4,6)=2\cdot(1,2,3)$$<div class="callout">⇒ phụ thuộc ⇒ $\operatorname{rank}\le2$. Dòng 1, 3 không tỉ lệ ⇒ $\operatorname{rank}\ge2$ ⇒ <b>hạng $=2$</b>.</div>`,
            say: "Bước một. Khi m bằng sáu, dòng hai là hai, bốn, sáu, bằng hai lần dòng một. Hai dòng phụ thuộc tuyến tính nên hạng nhiều nhất là hai. Mặt khác, dòng một là một, hai, ba và dòng ba là một, một, một không tỉ lệ với nhau, nên chúng độc lập, hạng ít nhất là hai. Vậy hạng bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$m\neq6$: ba dòng ĐLTT?</span></div>$$\alpha(1,2,3)+\beta(2,4,m)+\gamma(1,1,1)=0\Rightarrow\begin{cases}\alpha+2\beta+\gamma=0\\2\alpha+4\beta+\gamma=0\\3\alpha+m\beta+\gamma=0\end{cases}$$`,
            say: "Bước hai, khi m khác sáu, ta phải chứng minh ba dòng độc lập, chỗ này cách ba cần thêm lập luận. Giả sử alpha nhân dòng một cộng beta nhân dòng hai cộng gamma nhân dòng ba bằng không. Đọc theo từng cột ta được hệ ba phương trình: alpha cộng hai beta cộng gamma bằng không; hai alpha cộng bốn beta cộng gamma bằng không; ba alpha cộng m beta cộng gamma bằng không." },
          { html: R`<div class="callout">(2)−(1): $\alpha+2\beta=0$ ⇒ từ (1): $\gamma=0$ và $\alpha=-2\beta$.<br>(3): $-6\beta+m\beta+0=(m-6)\beta=0$ ⇒ $\beta=0$ vì $m\neq6$ ⇒ $\alpha=0$.</div><div class="box sum">Chỉ có nghiệm $(0,0,0)$ ⇒ 3 dòng ĐLTT ⇒ $\operatorname{rank}A=3$.</div>`,
            say: "Giải hệ. Lấy phương trình hai trừ phương trình một: alpha cộng hai beta bằng không. Thế vào phương trình một: gamma bằng không, và alpha bằng trừ hai beta. Phương trình ba trở thành trừ sáu beta cộng m beta, bằng m trừ sáu nhân beta, bằng không. Vì m khác sáu nên beta bằng không, suy ra alpha bằng không. Chỉ có nghiệm tầm thường, ba dòng độc lập, hạng bằng ba. Cách ba nhanh với m bằng sáu nhưng phải lập luận thêm khi m khác sáu." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Tử thức</td><td>Ch. V §4.3</td><td>≈ 2 phút</td><td>Vuông, có tham số</td></tr><tr><td>2. Gauss bậc thang</td><td>Ch. II</td><td>≈ 2 phút</td><td>Không vuông, cỡ lớn</td></tr><tr><td>3. Quan hệ dòng</td><td>Ch. III</td><td>≈ 1–2 phút</td><td>Thấy dòng tỉ lệ; để kiểm</td></tr></table>`,
            say: "Bảng so sánh. Cách một, tử thức, khoảng hai phút, hợp ma trận vuông có tham số. Cách hai, khử Gauss, khoảng hai phút, hợp ma trận không vuông hoặc cỡ lớn. Cách ba, quan hệ giữa các dòng, khoảng một đến hai phút, hợp khi nhìn thấy dòng tỉ lệ, và rất tiện để kiểm đáp số. Với ma trận ba nhân bốn ở phần minh họa, Gauss chưa đến một phút, còn tử thức mất khoảng ba phút." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Ma trận <b>vuông</b> có tham số ⇒ <b>Cách 1</b>: một $\det=m-6$ cho ngay hạng 3 mọi $m\neq6$, rồi chỉ xét riêng $m=6$. Dùng Cách 3 để kiểm: $m=6$ ⇒ dòng 2 $=2\cdot$dòng 1.</div>`,
            say: "Cho bài này, thầy khuyên cách một. Ma trận vuông có tham số, chỉ cần một định thức bằng m trừ sáu là biết ngay hạng bằng ba với mọi m khác sáu. Rồi chỉ phải xét riêng một giá trị m bằng sáu. Cách ba dùng để kiểm: khi m bằng sáu, dòng hai đúng bằng hai lần dòng một, nên hạng giảm, khớp với kết quả." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Vuông có tham số ⇒ $\det$ theo tham số, xét riêng nghiệm.<br>② Không vuông / cỡ lớn ⇒ khử Gauss, đếm dòng khác 0.<br>③ Bài hỏi “ĐLTT không?” ⇒ cùng cách, hạng $=$ số vectơ ⇒ ĐLTT.<br>④ Thấy dòng tỉ lệ ⇒ hạng giảm ngay.</div>`,
            say: "Quy tắc chung. Một: ma trận vuông có tham số thì tính định thức theo tham số và xét riêng các nghiệm. Hai: ma trận không vuông hoặc cỡ lớn thì khử Gauss rồi đếm dòng khác không. Ba: bài hỏi hệ vectơ có độc lập tuyến tính không thì cùng cách, hạng bằng số vectơ nghĩa là độc lập. Bốn: nhìn thấy dòng tỉ lệ hoặc một dòng là tổng của các dòng khác thì hạng giảm ngay." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử bằng một giá trị cụ thể</span>$m=0$: $\det\begin{pmatrix}1&2&3\\2&4&0\\1&1&1\end{pmatrix}$ — khai triển cột 2 hoặc Sarrus: $m-6=-6\neq0$ ⇒ hạng 3 ✔. Một giá trị thử đủ bắt lỗi dấu ở $\det$.</div>`,
            say: "Mẹo thử lại thứ nhất: thay một giá trị cụ thể của m. Với m bằng không, định thức theo công thức là trừ sáu. Em kiểm trực tiếp bằng Sarrus: tổng xuôi là bốn cộng sáu cộng không, bằng mười; tổng ngược là mười hai cộng không cộng bốn, bằng mười sáu; hiệu bằng trừ sáu. Khớp. Chỉ cần một giá trị là bắt được lỗi dấu ở công thức định thức theo m." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Tìm tử thức cấp 2 khác 0 nhanh</span>Chọn hai dòng và hai cột <b>không chứa tham số</b> (ở đây dòng 1, 3, cột 1, 2): tính 1 lần là xong. Ma trận ít số 0, nhiều số $\pm1$ thì càng dễ.</div>`,
            say: "Mẹo thứ hai: khi định thức bằng không, tìm tử thức cấp hai khác không ở vị trí không chứa tham số. Ở đây ô chứa tham số là dòng hai cột ba, nên ta tránh dòng hai. Chọn dòng một, dòng ba và hai cột đầu là xong, một lần tính. Mẹo này tiết kiệm được việc phải thay tham số rồi tính lại nhiều lần." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Hạng không vượt quá cỡ</span>$\operatorname{rank}A\le\min(\text{số dòng},\text{số cột})$. Ma trận $3\times4$ có hạng $\le3$: <b>không cần</b> xét tử thức cấp 4 (không tồn tại).</div>`,
            say: "Mẹo thứ ba: hạng không bao giờ vượt quá số dòng và số cột. Ma trận ba nhân bốn có hạng nhiều nhất là ba, nên ta không phải nghĩ đến tử thức cấp bốn, loại tử thức đó không tồn tại. Biết giới hạn trên giúp em dừng đúng lúc, không tính thừa." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chưa xét riêng $m=6$ mà kết luận luôn “hạng 3” hoặc “hạng 2”.<br>• Một tử thức cấp $r+1$ bằng 0 ⇒ kết luận hạng $r$ <b>(sai!)</b>: phải <b>mọi</b> tử thức bao quanh.<br>• Chọn tử thức cấp 2 nhưng không kiểm khác 0.<br>• Khi $\det=0$, quên thay tham số rồi mới tìm tử thức con.</div>`,
            say: "Các bẫy hay gặp. Một: chưa xét riêng giá trị m làm định thức bằng không mà đã kết luận luôn. Hai: thấy một tử thức cấp r cộng một bằng không rồi kết luận hạng bằng r, sai. Phải mọi tử thức bao quanh đều bằng không. Ba: chọn tử thức cấp hai mà quên kiểm nó khác không. Bốn: khi định thức bằng không thì quên thay giá trị tham số vào ma trận trước khi tìm tử thức con. Em nhớ bốn bẫy này." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 13", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Ví dụ: $\det A=m-6$. $m\neq6$ ⇒ hạng $3$; $m=6$ ⇒ tử thức $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$ ⇒ hạng $2$.<br>Minh họa: $\operatorname{rank}\begin{pmatrix}1&2&3&4\\5&6&7&8\\6&8&10&12\end{pmatrix}=2$.</div>`,
            say: "Tóm tắt dạng mười ba. Với ví dụ mẫu, định thức A bằng m trừ sáu. Khi m khác sáu, hạng bằng ba. Khi m bằng sáu, có tử thức cấp hai bằng trừ một khác không, hạng bằng hai. Với ma trận ba nhân bốn ở phần minh họa, hạng bằng hai, vì có tử thức cấp hai bằng trừ bốn và các tử thức cấp ba bao quanh đều bằng không." },
          { html: R`<div class="callout">🎯 Đề thi: <b>vuông + tham số</b> ⇒ $\det$ theo tham số → xét riêng nghiệm → tìm tử thức cấp thấp hơn khác 0. <b>Không vuông</b> ⇒ khử Gauss. Luôn nhớ: phải <b>mọi</b> tử thức bao quanh bằng 0.</div>`,
            say: "Chiến lược thi. Ma trận vuông có tham số thì tính định thức theo tham số, xét riêng từng nghiệm, rồi tìm tử thức cấp thấp hơn khác không. Ma trận không vuông thì khử Gauss. Luôn nhớ phải mọi tử thức bao quanh đều bằng không mới kết luận được hạng. Video tiếp theo là dạng mười bốn, hướng, diện tích và thể tích." }
        ]}
      ]}
    ]
  };
})();
