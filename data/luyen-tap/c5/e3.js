/* Video giải bài — Chương 5, e3: Bài 3 — Giáo trình (det 3A, det AB²A⁻¹, det 2(AB)⁻¹ cho ma trận cấp 4) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e3"] = {
    id: "g-e3", title: "Bài 3 — Định thức của 3A, AB²A⁻¹ và 2(AB)⁻¹ với ma trận cấp 4", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 3 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A,B\in Mat_K(4)$. Giả sử $\det A=2$, $\det B=3$. Tính $\det 3A$, $\ \det AB^2A^{-1}$, $\ \det\big(2(AB)^{-1}\big)$.</div>`,
            say: "Chào em. Đây là video giải bài ba của giáo trình. Đề cho A và B là hai ma trận vuông cấp bốn, định thức của A bằng hai, định thức của B bằng ba. Cần tính ba số: định thức của ba A, định thức của A nhân B bình phương nhân A nghịch đảo, và định thức của hai nhân nghịch đảo của tích A B." },
          { html: R`<div class="chips"><span class="chip c1">cấp $n=4$</span><span class="chip c2">$\det A=2$</span><span class="chip c3">$\det B=3$</span></div><div class="callout">Ba biểu thức: $3A$ — $AB^2A^{-1}$ — $2(AB)^{-1}$. Đáp số cần tìm: $162$, $9$, $\frac83$.</div>`,
            say: "Thầy gạch chân dữ kiện. Một: cấp của ma trận là bốn, chữ số này rất quan trọng ở câu đầu và câu cuối. Hai: định thức của A bằng hai. Ba: định thức của B bằng ba. Ta không biết A và B cụ thể, chỉ biết định thức, nên phải dùng các tính chất của định thức. Đáp số sau khi làm xong để em đối chiếu: một trăm sáu mươi hai, chín, và tám phần ba." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 và hai cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 4 — dấu hiệu nhận ra</span>Biết $\det A$, $\det B$; hỏi $\det$ của một biểu thức chứa <b>số nhân với ma trận</b> ($\lambda A$), <b>tích</b> ($AB$, $AB^2$), <b>nghịch đảo</b> ($A^{-1}$, $(AB)^{-1}$).</div>`,
            say: "Nhận diện. Đây là dạng bốn: cho định thức của hai ma trận, hỏi định thức của biểu thức tạo từ chúng. Dấu hiệu là có số nhân với ma trận, như ba A và hai nhân nghịch đảo của A B, có tích như A B bình phương, và có nghịch đảo. Với mỗi dấu hiệu có một công thức riêng, ta chỉ việc áp dụng từng cái." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ba tính chất $\lambda^n$, tích, nghịch đảo — Ch. V §2.2–2.3</span><span class="chip c2">Cách 2: thử bằng ma trận chéo cụ thể — Ch. V ví dụ 1.5b</span></div>`,
            say: "Bài này có hai cách. Cách một: dùng ba tính chất của định thức: nhân cả ma trận với lambda thì nhân lambda mũ n, định thức của tích bằng tích định thức, và định thức của nghịch đảo bằng nghịch đảo của định thức. Cách hai: chọn hai ma trận chéo cụ thể có đúng định thức hai và ba, tính định thức trực tiếp. Hai cách này không thật sự khác nhau về ý tưởng, nên cách hai chủ yếu dùng để kiểm tra." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho hai cách", scenes: [
        { title: "Ba tính chất của định thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — (D2)</span>Đưa hệ số ra khỏi <b>một cột</b>: $\det(\dots,\alpha u,\dots)=\alpha\det(\dots,u,\dots)$.<br>Nhân <b>cả</b> ma trận cấp $n$ với $\lambda$: có $n$ cột bị nhân ⇒ $$\det(\lambda A)=\lambda^n\det A.$$</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục hai chấm hai, tính chất D hai: hệ số của một cột đưa ra ngoài, mỗi cột đưa ra một lần. Khi nhân cả ma trận cấp n với lambda, thì cả n cột đều bị nhân với lambda, nên ta đưa ra n lần lambda. Vậy định thức của lambda A bằng lambda mũ n nhân định thức của A, với n là cấp của ma trận." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V, Mệnh đề 2.3(i)</span>$\det(XY)=\det X\cdot\det Y$ với hai ma trận vuông cùng cấp. Mở rộng cho nhiều thừa số: $\det(XYZ)=\det X\det Y\det Z$.</div>`,
            say: "Lý thuyết thứ hai, chương năm, mệnh đề hai chấm ba, phần i. Định thức của tích hai ma trận vuông cùng cấp bằng tích hai định thức. Áp dụng liên tiếp, tích nhiều ma trận cũng có định thức bằng tích các định thức. Chú ý: bản thân các ma trận nói chung không giao hoán, nhưng định thức là các con số nên giao hoán được." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V, Mệnh đề 2.3(ii)</span>$AA^{-1}=I$ ⇒ $\det A\cdot\det A^{-1}=1$ ⇒ $$\det A^{-1}=\frac1{\det A}.$$</div>`,
            say: "Lý thuyết thứ ba, mệnh đề hai chấm ba, phần ii. Từ A nhân A nghịch đảo bằng ma trận đơn vị, lấy định thức hai vế và dùng định thức của tích: định thức của A nhân định thức của A nghịch đảo bằng một, vì định thức của ma trận đơn vị là một. Suy ra định thức của A nghịch đảo bằng một chia cho định thức của A. Điều kiện: định thức của A phải khác không." },
          { html: R`<div class="box def"><span class="lbl">Ch. V ví dụ 1.5b — ma trận chéo</span>$\det\operatorname{diag}(d_1,\dots,d_n)=d_1d_2\cdots d_n$; tích hai ma trận chéo là ma trận chéo, các ma trận chéo <b>giao hoán</b> với nhau.</div>`,
            say: "Lý thuyết thứ tư, cho cách hai. Ma trận chéo có định thức bằng tích các phần tử trên đường chéo, theo ví dụ một chấm năm b của chương năm. Tích hai ma trận chéo cũng là ma trận chéo, và hai ma trận chéo luôn giao hoán với nhau. Nhờ đó ta tính được các biểu thức như A B bình phương nhân A nghịch đảo rất gọn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Dùng tính chất", title: "λⁿ, định thức của tích, định thức của nghịch đảo (≈ 2 phút)", scenes: [
        { title: "Câu 1: det(3A)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cả ba câu. Câu 1: $\det 3A$ với $A$ cấp 4. Nhớ: mỗi cột bị nhân sẽ cho một thừa số.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này cho cả ba câu. Gợi ý: câu một, nhân ma trận cấp bốn với ba thì có bao nhiêu cột bị nhân với ba. Câu hai, tách tích thành các thừa số rồi dùng định thức của tích. Câu ba, nghịch đảo của tích A B có định thức là gì, rồi đến hệ số hai.", wait: 120 },
          { html: R`$$3A=(3a_1,\ 3a_2,\ 3a_3,\ 3a_4)$$<div class="callout">Mỗi cột của $A$ bị nhân với 3 ⇒ <b>bốn</b> cột đều bị nhân.</div>`,
            say: "Câu một. Ma trận A có bốn cột a một đến a bốn. Nhân A với ba nghĩa là nhân từng cột với ba, nên cột của ba A là ba a một, ba a hai, ba a ba, ba a bốn. Cả bốn cột đều bị nhân, đừng chỉ nghĩ đến một cột." },
          { html: R`$$\det(3a_1,3a_2,3a_3,3a_4)=3\det(a_1,3a_2,3a_3,3a_4)=\dots=3^4\det A$$<div class="callout">(D2) lần lượt cho cột 1, 2, 3, 4: <b>bốn</b> thừa số 3.</div>`,
            say: "Theo D hai, đưa ba ra khỏi cột một, được một thừa số ba. Đưa ba ra khỏi cột hai, thêm một thừa số ba. Cứ thế bốn lần, ta có ba mũ bốn nhân định thức của a một, a hai, a ba, a bốn, tức là ba mũ bốn nhân định thức của A. Ba mũ bốn vì cấp là bốn, không phải ba nhân định thức." },
          { html: R`$$3^4=3\cdot3\cdot3\cdot3=81,\qquad \det 3A=81\cdot2=162$$`,
            say: "Tính số. Ba nhân ba bằng chín, chín nhân ba bằng hai mươi bảy, hai mươi bảy nhân ba bằng tám mươi mốt. Vậy ba mũ bốn bằng tám mươi mốt. Định thức của ba A bằng tám mươi mốt nhân hai, bằng một trăm sáu mươi hai. Đây là đáp số câu một." },
          { html: R`<div class="callout">Cách khác (kiểm): $3A=(3I)A$, $\det(3I)=3^4=81$ (ma trận chéo) ⇒ $\det3A=81\cdot2=162$ ✔ (Mệnh đề 2.3 và ví dụ 1.5b).</div>`,
            say: "Có một cách kiểm khác trong vòng mười giây. Viết ba A bằng ma trận ba nhân ma trận đơn vị, nhân với A. Ma trận ba I là ma trận chéo với bốn số ba, định thức là ba mũ bốn bằng tám mươi mốt. Theo định thức của tích, định thức của ba A bằng tám mươi mốt nhân hai, bằng một trăm sáu mươi hai. Hai cách khớp." }
        ]},
        { title: "Câu 2: det(AB²A⁻¹)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 2</span>Viết $AB^2A^{-1}$ thành tích các thừa số, rồi lấy định thức từng thừa số.</div>`,
            say: "Câu hai, định thức của A nhân B bình phương nhân A nghịch đảo. Em hãy dừng video một chút, thử viết biểu thức này thành tích các thừa số rồi lấy định thức từng thừa số. Chú ý B bình phương nghĩa là B nhân B, có hai thừa số B.", wait: 60 },
          { html: R`$$AB^2A^{-1}=A\cdot B\cdot B\cdot A^{-1}$$$$\det(AB^2A^{-1})=\det A\cdot\det B\cdot\det B\cdot\det A^{-1}$$`,
            say: "Bước một, viết B bình phương là B nhân B, nên biểu thức là A nhân B nhân B nhân A nghịch đảo, bốn thừa số. Theo mệnh đề hai chấm ba phần i, định thức của tích bằng tích các định thức: định thức của A, nhân định thức của B, nhân định thức của B, nhân định thức của A nghịch đảo." },
          { html: R`$$\det A=2,\quad \det B=3,\quad \det A^{-1}=\frac1{\det A}=\frac12$$`,
            say: "Bước hai, thay giá trị từng thừa số. Định thức của A là hai. Định thức của B là ba, xuất hiện hai lần. Định thức của A nghịch đảo là một chia cho định thức của A, bằng một phần hai, theo mệnh đề hai chấm ba phần ii." },
          { html: R`$$\det(AB^2A^{-1})=2\cdot3\cdot3\cdot\frac12=18\cdot\frac12=9$$`,
            say: "Bước ba, nhân lại. Hai nhân ba bằng sáu, sáu nhân ba bằng mười tám, mười tám nhân một phần hai bằng chín. Đáp số câu hai là chín. Em thấy ngay: hai và một phần hai triệt tiêu nhau, chỉ còn ba nhân ba bằng chín, tức định thức của B bình phương." }
        ]},
        { title: "Câu 3: det(2(AB)⁻¹)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 3</span>$2(AB)^{-1}$: có số 2 nhân cả ma trận cấp 4 <b>và</b> có nghịch đảo của tích. Xử lý số 2 trước hay nghịch đảo trước?</div>`,
            say: "Câu ba, định thức của hai nhân nghịch đảo của A B. Em hãy dừng video một chút và thử. Câu này gộp hai việc của câu một và câu hai: số hai nhân cả ma trận cấp bốn, và ma trận là nghịch đảo của một tích. Em tự hỏi: xử lý việc nào trước thì gọn.", wait: 60 },
          { html: R`$$\det\big(2(AB)^{-1}\big)=2^4\cdot\det\big((AB)^{-1}\big)$$<div class="callout">$(AB)^{-1}$ cũng là ma trận cấp 4 ⇒ bốn cột bị nhân với 2 ⇒ $2^4$.</div>`,
            say: "Bước một, xử lý số hai ở ngoài. Ma trận AB nghịch đảo cũng là ma trận cấp bốn, nên nhân nó với hai là nhân cả bốn cột với hai. Theo D hai bốn lần, định thức bằng hai mũ bốn nhân định thức của A B nghịch đảo. Hai mũ bốn là mười sáu." },
          { html: R`$$\det\big((AB)^{-1}\big)=\frac1{\det(AB)}=\frac1{\det A\cdot\det B}=\frac1{2\cdot3}=\frac16$$`,
            say: "Bước hai, định thức của nghịch đảo của A B. Theo mệnh đề hai chấm ba phần ii, bằng một chia cho định thức của A B. Định thức của A B bằng định thức của A nhân định thức của B, bằng hai nhân ba, bằng sáu. Vậy định thức của A B nghịch đảo bằng một phần sáu." },
          { html: R`$$\det\big(2(AB)^{-1}\big)=16\cdot\frac16=\frac{16}6=\frac83$$`,
            say: "Bước ba, nhân lại: mười sáu nhân một phần sáu bằng mười sáu phần sáu. Rút gọn cho hai, ta được tám phần ba. Đáp số câu ba là tám phần ba. Tóm lại ba đáp số của cách một: một trăm sáu mươi hai, chín, và tám phần ba. Cả ba câu mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Thử bằng ma trận chéo", title: "Chọn A = diag(2,1,1,1), B = diag(3,1,1,1) để kiểm (≈ 2 phút)", scenes: [
        { title: "Ma trận chéo giao hoán", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn hai ma trận chéo cấp 4 có $\det A=2$, $\det B=3$. Tính trực tiếp ba định thức.</div>`,
            say: "Cách hai, thử bằng ma trận cụ thể. Em hãy dừng video và thử làm theo cách này. Gợi ý: chọn A và B là ma trận chéo cấp bốn có định thức đúng hai và ba, chẳng hạn A là chéo với bốn số trên đường chéo có tích bằng hai. Rồi tính trực tiếp ba ma trận cần tìm và lấy định thức. Cách này dùng để kiểm kết quả của cách một.", wait: 90 },
          { html: R`<div class="callout">Đáp số chỉ phụ thuộc $\det A,\det B$ (nhờ Cách 1) ⇒ mọi cặp $A,B$ có đúng hai định thức ấy đều cho cùng đáp số.</div>$$A=\operatorname{diag}(2,1,1,1),\qquad B=\operatorname{diag}(3,1,1,1)$$`,
            say: "Bước một, chọn ma trận. Vì đáp số chỉ phụ thuộc vào định thức của A và của B, nên mọi cặp ma trận có đúng định thức hai và ba đều cho cùng đáp số. Ta chọn A là ma trận chéo hai, một, một, một, có định thức hai. B là ma trận chéo ba, một, một, một, có định thức ba. Hai ma trận chéo này giao hoán với nhau." },
          { html: R`$$3A=\operatorname{diag}(6,3,3,3),\qquad \det3A=6\cdot3\cdot3\cdot3$$$$6\cdot27=162\ \checkmark$$`,
            say: "Bước hai, câu một. Ba A là ma trận chéo sáu, ba, ba, ba, vì nhân từng phần tử với ba. Định thức bằng tích đường chéo: sáu nhân ba nhân ba nhân ba. Ba nhân ba nhân ba bằng hai mươi bảy, sáu nhân hai mươi bảy bằng một trăm sáu mươi hai. Khớp với cách một." },
          { html: R`$$AB^2A^{-1}=B^2A\,A^{-1}=B^2=\operatorname{diag}(9,1,1,1)$$$$\det=9\cdot1\cdot1\cdot1=9\ \checkmark$$`,
            say: "Bước ba, câu hai. Vì A và B đều là ma trận chéo nên giao hoán, ta chuyển A sang bên cạnh A nghịch đảo: A B bình phương A nghịch đảo bằng B bình phương nhân A nhân A nghịch đảo, bằng B bình phương. B bình phương là ma trận chéo chín, một, một, một, định thức bằng chín. Khớp với cách một." },
          { html: R`$$AB=\operatorname{diag}(6,1,1,1),\quad (AB)^{-1}=\operatorname{diag}\big(\tfrac16,1,1,1\big)$$$$2(AB)^{-1}=\operatorname{diag}\big(\tfrac13,2,2,2\big)$$`,
            say: "Bước bốn, câu ba, tìm ma trận trước. A B là ma trận chéo sáu, một, một, một. Nghịch đảo của ma trận chéo là ma trận chéo các số nghịch đảo: một phần sáu, một, một, một. Nhân với hai: hai nhân một phần sáu bằng một phần ba, và hai nhân một bằng hai. Ta được ma trận chéo một phần ba, hai, hai, hai." },
          { html: R`$$\det\big(2(AB)^{-1}\big)=\frac13\cdot2\cdot2\cdot2=\frac83\ \checkmark$$`,
            say: "Bước năm, định thức bằng tích đường chéo: một phần ba nhân hai nhân hai nhân hai. Hai nhân hai nhân hai bằng tám, nhân một phần ba bằng tám phần ba. Khớp với cách một. Cách hai cho đúng ba đáp số, nhưng nó chỉ là kiểm tra, vì nó chưa chứng minh tính tổng quát, em chỉ dùng khi còn dư thời gian." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Ba tính chất</td><td>Ch. V §2.2–2.3</td><td>≈ 2 phút</td><td>luôn dùng để trình bày</td></tr><tr><td>2. Ma trận chéo</td><td>Ch. V ví dụ 1.5b</td><td>≈ 2 phút</td><td>để kiểm, nhất là $\lambda^n$</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng ba tính chất của chương năm, khoảng hai phút, và là cách duy nhất có thể viết trong bài làm vì nó chứng minh tổng quát. Cách hai dùng ma trận chéo cụ thể, cũng khoảng hai phút, chỉ để kiểm tra kết quả, nhất là chỗ lambda mũ n mà em hay nhầm." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> để trình bày; <b>Cách 2</b> để kiểm trong 1 phút nếu nghi ngờ (nhất là chỗ $\lambda^n$). Ba câu cùng mẫu: biến biểu thức về tích các $\det A,\det B$ và một lũy thừa $\lambda^n$.</div>`,
            say: "Cho bài này, trình bày bằng cách một, và nếu nghi ngờ chỗ lambda mũ n thì kiểm bằng cách hai chỉ trong một phút. Ba câu cùng một mẫu: đưa biểu thức về tích của định thức A, định thức B, cộng với một thừa số lambda mũ n nếu có số nhân với cả ma trận." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Gặp số $\lambda$ nhân cả ma trận cấp $n$ ⇒ $\lambda^n$. ② Gặp tích ⇒ nhân các $\det$ (thứ tự tự do). ③ Gặp nghịch đảo ⇒ lấy $\dfrac1{\det}$. ④ Kiểm bằng ma trận chéo.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: có số lambda nhân cả ma trận cấp n thì ra lambda mũ n, n là cấp. Hai: có tích thì nhân các định thức, và thứ tự không quan trọng vì định thức là số. Ba: có nghịch đảo thì lấy một chia cho định thức. Bốn: kiểm bằng ma trận chéo. Bốn bước này đủ cho mọi bài dạng bốn trong đề thi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — $\lambda^n$, không phải $\lambda$</span>$\det(3A)=3^{\mathbf4}\det A=162$, <b>không phải</b> $3\cdot2=6$. $n$ là <b>cấp</b> ma trận (ở đây $4$). Thử với $A=I_4$: $\det(3I_4)=81$.</div>`,
            say: "Bẫy thứ nhất và là lỗi hay gặp nhất: viết định thức của ba A bằng ba nhân định thức của A, ra sáu. Đúng phải là ba mũ n, n là cấp của ma trận, ở đây là bốn. Cách thử mười giây: lấy A là ma trận đơn vị cấp bốn, ba nhân ma trận đơn vị là ma trận chéo ba, ba, ba, ba, định thức tám mươi mốt, rõ ràng không phải ba." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo — định thức là số nên giao hoán được</span>$\det(AB^2A^{-1})=\det A\cdot\det B^2\cdot\det A^{-1}=\det B^2=9$ dù $A,B$ <b>không</b> giao hoán: $\det A$ và $\det A^{-1}$ triệt tiêu nhau. Nói cách khác $\det(AXA^{-1})=\det X$.</div>`,
            say: "Mẹo nhìn nhanh thứ hai. Các ma trận nói chung không giao hoán, nhưng định thức là các con số, nên ta nhân thứ tự nào cũng được. Vì vậy định thức của A nhân X nhân A nghịch đảo luôn bằng định thức của X: hai và một phần hai triệt tiêu nhau. Ở câu hai, X là B bình phương, định thức là chín. Em nhìn ngay ra chín mà không cần viết, đó là quy tắc kẹp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — vị trí số 2 và nghịch đảo</span>$\det\big(2(AB)^{-1}\big)=2^4\cdot\frac16=\frac83$. Nhưng $\det\big((2AB)^{-1}\big)=\dfrac1{2^4\cdot6}=\dfrac1{96}$. Đọc kỹ ngoặc!</div>`,
            say: "Bẫy thứ hai, vị trí số hai. Đề viết hai nhân nghịch đảo của A B, nên số hai nằm ngoài nghịch đảo, cho hai mũ bốn nhân một phần sáu bằng tám phần ba. Nếu đề viết nghịch đảo của hai A B thì số hai nằm trong, định thức là một chia cho mười sáu nhân sáu, bằng một phần chín mươi sáu. Hai biểu thức khác hẳn nhau, em đọc kỹ ngoặc." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>Kiểm từng đáp số: $162=81\cdot2$ ✔; $9=\det B^2$ ✔ (cặp $A,A^{-1}$ triệt tiêu); $\dfrac83$: $16\cdot\dfrac16=2{,}67$ ✔. Đáp số thứ ba phải <b>không nguyên</b> vì $\det(AB)=6$ nằm ở mẫu.</div>`,
            say: "Mẹo thử lại mười lăm giây. Câu một: tám mươi mốt nhân hai bằng một trăm sáu mươi hai, đúng. Câu hai: chín bằng định thức của B bình phương, vì cặp A và A nghịch đảo triệt tiêu. Câu ba: có nghịch đảo của A B nên định thức A B bằng sáu nằm ở mẫu, đáp số phải là phân số. Nếu em ra số nguyên ở câu ba thì chắc chắn đã quên lấy nghịch đảo." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — thứ tự nghịch đảo của tích</span>$(AB)^{-1}=B^{-1}A^{-1}$ (đảo thứ tự). Nhưng với $\det$ thì thứ tự không quan trọng: $\det(B^{-1}A^{-1})=\det(A^{-1}B^{-1})=\dfrac1{6}$. Chỉ <b>ma trận</b> mới bị đảo.</div>`,
            say: "Bẫy thứ ba, nghịch đảo của tích. Với ma trận, nghịch đảo của A B bằng B nghịch đảo nhân A nghịch đảo, thứ tự bị đảo. Nếu em viết nhầm thứ tự, ma trận sai nhưng định thức vẫn là một phần sáu, vì định thức không phụ thuộc thứ tự. Vì vậy ở bài này em không cần lo về thứ tự, nhưng ở các bài tính ma trận nghịch đảo em phải đảo đúng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\det3A=3^4\cdot2=162$ &nbsp;·&nbsp; $\det AB^2A^{-1}=2\cdot3\cdot3\cdot\tfrac12=9$ &nbsp;·&nbsp; $\det\big(2(AB)^{-1}\big)=2^4\cdot\tfrac16=\tfrac83$</div>`,
            say: "Tóm tắt bài ba. Định thức của ba A bằng ba mũ bốn nhân hai, bằng một trăm sáu mươi hai. Định thức của A B bình phương A nghịch đảo bằng hai nhân ba nhân ba nhân một phần hai, bằng chín. Định thức của hai nhân nghịch đảo của A B bằng hai mũ bốn nhân một phần sáu, bằng tám phần ba. Ba đáp số: một trăm sáu mươi hai, chín, tám phần ba." },
          { html: R`<div class="callout">🎯 Đề thi: $\lambda$ nhân ma trận cấp $n$ ⇒ $\lambda^n$; tích ⇒ nhân $\det$; nghịch đảo ⇒ $\dfrac1{\det}$; kiểm bằng ma trận chéo.</div>`,
            say: "Chiến lược thi. Có số nhân với ma trận cấp n thì lấy lambda mũ n. Có tích thì nhân các định thức. Có nghịch đảo thì lấy một chia cho định thức. Kiểm lại bằng ma trận chéo trong một phút nếu còn thời gian. Video tiếp theo là bài bốn, các phát biểu đúng sai về định thức và ma trận, với nhiều cách chứng minh khác nhau." }
        ]}
      ]}
    ]
  };
})();
