/* Video giải bài — Chương 2, d8: Dạng 8 — ví dụ mẫu (hạng ma trận số, giáo trình tr. 34) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d8"] = {
    id: "g-d8", title: "Dạng 8 — Tính hạng ma trận số: khử Gauss, nhìn quan hệ giữa các dòng, định thức con (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 8</h3><div class="box q"><span class="lbl">Đề bài</span>Tính hạng của $A=\begin{pmatrix}1&0&2&2\\1&-1&3&-2\\2&-1&5&0\end{pmatrix}$ (ví dụ giáo trình, trang 34).</div>`,
            say: "Chào em. Đây là video của dạng tám, tính hạng của một ma trận số cụ thể. Ví dụ lấy từ giáo trình trang ba mươi bốn: ma trận A có ba dòng, bốn cột. Dòng một là một, không, hai, hai. Dòng hai là một, trừ một, ba, trừ hai. Dòng ba là hai, trừ một, năm, không. Thầy sẽ giải thật chậm, và dạy em cả dạng bài, với ba cách giải khác nhau." },
          { html: R`<div class="chips"><span class="chip c1">Ma trận $3\times4$</span><span class="chip c2">Toàn số cụ thể, không tham số</span><span class="chip c3">Hỏi: $\operatorname{rank}A$</span></div><div class="callout">Ngay từ đầu: $\operatorname{rank}A\le\min(3,4)=3$.</div>`,
            say: "Thầy gạch chân ba điều. Một: ma trận cỡ ba nhân bốn. Hai: toàn số cụ thể, không có chữ nào, nên đây là dạng tám chứ chưa phải dạng chín. Ba: đề hỏi hạng. Và có một nhận xét ngay từ đầu: hạng không vượt quá số nhỏ hơn trong số dòng và số cột. Ở đây là ba và bốn, nên hạng nhiều nhất là ba." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8: khi nào nhận ra, các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8 — khi nào dùng</span>Đề bảo: <b>tính hạng</b> của ma trận số cụ thể; <b>tìm dạng chuẩn</b> $PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$. Không có tham số.</div>`,
            say: "Nhận diện dạng tám. Em gặp dạng này khi đề bảo tính hạng của một ma trận số cụ thể, hoặc bảo tìm hai ma trận P và Q sao cho P A Q có dạng chuẩn. Dấu hiệu quan trọng: không có tham số. Nếu có chữ lambda hay m nằm trong ma trận thì đó là dạng chín, và thầy sẽ dạy ở video riêng." },
          { html: R`<div class="step"><b class="n">1</b><span>Chọn trụ ở cột trái nhất, ưu tiên số $\pm1$; đổi dòng nếu cần (§2.9).</span></div><div class="step"><b class="n">2</b><span>Khử mọi phần tử dưới trụ bằng $D_i-\alpha D_k$; lặp lại với ma trận con còn lại.</span></div><div class="step"><b class="n">3</b><span>Hạng $=$ số dòng khác 0 của dạng bậc thang.</span></div>`,
            say: "Ba bước chung của dạng tám. Bước một: chọn phần tử trụ ở cột trái nhất còn khác không, ưu tiên số một hoặc trừ một để khỏi dính phân số, nếu cần thì đổi dòng. Bước hai: khử các phần tử nằm dưới trụ bằng phép đê i trừ alpha đê k, rồi lặp lại với phần ma trận còn lại. Bước ba: đếm số dòng khác không của dạng bậc thang, đó chính là hạng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khử Gauss về bậc thang — Ch. II §2.8–2.9</span><span class="chip c2">Cách 2: nhìn quan hệ giữa các dòng — Ch. III §2.6</span><span class="chip c3">Cách 3: định thức con — Ch. V §4.3</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: khử Gauss về dạng bậc thang, đúng định nghĩa hạng ở chương hai. Cách hai: nhìn xem các dòng có liên hệ gì với nhau không, dùng khái niệm độc lập tuyến tính ở chương ba. Cách ba: dùng định thức con của chương năm, hạng bằng cấp lớn nhất của định thức con khác không. Thầy sẽ giải cả ba để em thấy cách nào nhanh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Bậc thang, thuật toán Gauss, hạng (Ch. II §2.8–2.9)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.8 — dạng bậc thang</span>Dòng toàn 0 nằm <b>dưới cùng</b>; phần tử khác 0 đầu tiên của mỗi dòng (<b>trụ</b>) lùi về <b>bên phải</b> so với dòng trên.</div>$$\begin{pmatrix}*&\times&\times&\times\\0&*&\times&\times\\0&0&0&0\end{pmatrix}\quad(*\neq0)$$`,
            say: "Lý thuyết thứ nhất, mục hai chấm tám. Ma trận có dạng bậc thang khi các dòng toàn số không nằm dưới cùng, và phần tử khác không đầu tiên của mỗi dòng, gọi là phần tử trụ, luôn lùi sang bên phải so với dòng ngay trên. Hình dung như một cầu thang đi xuống về bên phải. Ví dụ trên có hai trụ và một dòng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.9 — thuật toán Gauss</span><b>Mọi</b> ma trận đều đưa được về bậc thang bằng hữu hạn biến đổi sơ cấp trên dòng: chọn cột trái nhất có phần tử khác 0, đổi dòng để trụ khác 0, rồi khử các số phía dưới trụ.</div>`,
            say: "Mục hai chấm chín, thuật toán Gauss. Mọi ma trận đều đưa được về dạng bậc thang bằng hữu hạn phép biến đổi sơ cấp trên dòng. Cách làm: tìm cột trái nhất có số khác không, đổi dòng cho số đó đứng ở vị trí trụ, rồi dùng phép đê i trừ alpha nhân đê k để khử mọi số nằm dưới trụ. Xong thì chuyển sang phần ma trận con bên dưới và bên phải." },
          { html: R`<div class="box def"><span class="lbl">Định nghĩa hạng</span>$\operatorname{rank}A=r$ nếu đưa được $A$ về dạng bậc thang có <b>$r$ dòng khác 0</b> (hạng không phụ thuộc cách biến đổi).</div><div class="callout">Hạng $\le\min(\text{số dòng},\text{số cột})$.</div>`,
            say: "Và định nghĩa hạng của chương hai: hạng của A bằng r nếu đưa được A về dạng bậc thang có đúng r dòng khác không. Điều thú vị là kết quả không phụ thuộc cách em biến đổi, ai làm cách nào cũng ra cùng một số r. Chú ý hạng không bao giờ lớn hơn số dòng hay số cột." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 34)</span>Giáo trình in dòng trung gian sai dấu. Đúng là: $D_2-D_1=(0,-1,1,-4)$ và $D_3-2D_1=(0,-1,1,-4)$ — hai dòng dưới <b>bằng nhau</b>. Kết luận $\operatorname{rank}A=2$ vẫn đúng.</div>`,
            say: "Một lưu ý quan trọng. Ví dụ này trong giáo trình trang ba mươi bốn in ma trận trung gian bị sai dấu ở một dòng. Thầy đã tính lại: sau hai phép đê hai trừ đê một và đê ba trừ hai đê một, cả hai dòng dưới đều bằng không, trừ một, một, trừ bốn. Hai dòng bằng nhau, nên kết luận hạng bằng hai của giáo trình vẫn đúng. Thầy chỉ nêu lưu ý, không sửa đề." }
        ]},
        { title: "Cho cách 2 và cách 3: Ch. III §2.6 và Ch. V §4.3", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.6 — hạng hệ vector</span>$\operatorname{rank}(a_1,\dots,a_m)=\dim L(a_1,\dots,a_m)=$ số vectơ <b>ĐLTT cực đại</b> của hệ.</div><div class="callout">Biến đổi sơ cấp <b>không đổi</b> $L(a_1,\dots,a_m)$ ⇒ hạng ma trận $=$ hạng hệ các dòng.</div>`,
            say: "Lý thuyết cho cách hai, chương ba mục hai chấm sáu. Hạng của hệ vectơ là số chiều của không gian sinh bởi hệ, cũng là số vectơ độc lập tuyến tính tối đa trong hệ. Vì biến đổi sơ cấp không làm đổi không gian sinh, nên hạng của ma trận chính là hạng của hệ các dòng. Vậy muốn biết hạng, chỉ cần biết trong các dòng có bao nhiêu dòng độc lập." },
          { html: R`<div class="box thm"><span class="lbl">Nhận xét</span>Hệ phụ thuộc tuyến tính ⇔ có một vectơ là <b>tổ hợp tuyến tính</b> của các vectơ còn lại. Hai vectơ độc lập ⇔ <b>không tỉ lệ</b>.</div>`,
            say: "Hai nhận xét sẽ dùng. Một: hệ vectơ phụ thuộc tuyến tính khi và chỉ khi có một vectơ viết được thành tổ hợp tuyến tính của các vectơ còn lại, ví dụ dòng ba bằng dòng một cộng dòng hai. Hai: hai vectơ khác không là độc lập khi và chỉ khi chúng không tỉ lệ với nhau, tức là vectơ này không phải bội số của vectơ kia." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.3 — hạng bằng định thức con</span>$\operatorname{rank}A=r$ ⇔ có một định thức con cấp $r$ khác 0 và <b>mọi</b> định thức con cấp $r+1$ bằng 0.</div><div class="callout">Chỉ cần kiểm các định thức cấp $r+1$ <b>bao quanh</b> định thức cấp $r$ đã chọn.</div>`,
            say: "Lý thuyết cho cách ba, chương năm mục bốn chấm ba. Hạng của A bằng r khi và chỉ khi có một định thức con cấp r khác không, và mọi định thức con cấp r cộng một đều bằng không. Định thức con là định thức của ma trận con lấy từ một số dòng và cột. Có một mẹo tiết kiệm: chỉ cần kiểm các định thức cấp r cộng một bao quanh định thức cấp r đã chọn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử Gauss về bậc thang", title: "Luôn chắc chắn (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khử Gauss ma trận $A$: chọn trụ ở cột 1, khử các số phía dưới, rồi đếm số dòng khác 0.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Chọn trụ ở cột một, khử các số nằm dưới trụ, xem ma trận còn lại ra sao rồi đếm số dòng khác không. Làm xong hãy bấm tiếp để đối chiếu với thầy.", wait: 120 },
          { html: R`$$A=\begin{pmatrix}1&0&2&2\\1&-1&3&-2\\2&-1&5&0\end{pmatrix}$$<div class="callout">Cột 1: $a_{11}=1$ đã là trụ đẹp — không cần đổi dòng.</div>`,
            say: "Bước một: nhìn cột một. Phần tử đầu tiên, dòng một cột một, bằng một. Đây là trụ rất đẹp: khác không và bằng một nên khi khử sẽ không phát sinh phân số. Vậy không cần đổi dòng, ta giữ nguyên dòng một làm dòng trụ." },
          { html: R`<div class="step"><b class="n">1</b><span>Khử $a_{21}=1$: dùng $D_2-D_1$ (hệ số $\alpha=\frac{1}{1}=1$).</span></div>$$(1,-1,3,-2)-(1,0,2,2)=(0,-1,1,-4)$$`,
            say: "Bước hai: khử số một ở dòng hai cột một bằng phép đê hai trừ đê một. Hệ số alpha bằng một chia một, bằng một. Ta trừ từng phần tử: một trừ một bằng không. Trừ một trừ không bằng trừ một. Ba trừ hai bằng một. Trừ hai trừ hai bằng trừ bốn. Dòng hai mới là không, trừ một, một, trừ bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>Khử $a_{31}=2$: dùng $D_3-2D_1$ (hệ số $\alpha=\frac21=2$).</span></div>$$(2,-1,5,0)-2(1,0,2,2)=(0,-1,1,-4)$$`,
            say: "Bước ba: khử số hai ở dòng ba cột một bằng phép đê ba trừ hai lần đê một. Hai lần dòng một là hai, không, bốn, bốn. Hai trừ hai bằng không. Trừ một trừ không bằng trừ một. Năm trừ bốn bằng một. Không trừ bốn bằng trừ bốn. Dòng ba mới là không, trừ một, một, trừ bốn, giống hệt dòng hai mới." },
          { html: R`$$\begin{pmatrix}1&0&2&2\\0&-1&1&-4\\0&-1&1&-4\end{pmatrix}$$<div class="callout">Cột 1 xong: dưới trụ toàn số 0. Hai dòng dưới <b>bằng nhau</b> (đúng như phần Lưu ý).</div>`,
            say: "Ta viết lại ma trận sau hai phép biến đổi. Cột một đã xong, dưới số một toàn là không. Em nhìn kỹ hai dòng dưới: chúng giống hệt nhau, cùng là không, trừ một, một, trừ bốn. Đây chính là chỗ giáo trình in sai dấu, còn kết quả đúng là hai dòng bằng nhau. Dòng bằng nhau thì sắp có một dòng triệt tiêu." },
          { html: R`<div class="step"><b class="n">3</b><span>Trụ thứ hai: cột 2, dòng 2, $a_{22}=-1\neq0$. Khử $a_{32}=-1$ bằng $D_3-D_2$ (hệ số $\frac{-1}{-1}=1$).</span></div>`,
            say: "Bước bốn: sang vòng hai của thuật toán. Bỏ dòng một đi, nhìn phần ma trận còn lại. Cột trái nhất có số khác không là cột hai, và phần tử dòng hai cột hai bằng trừ một, khác không nên là trụ. Cần khử số trừ một ở dòng ba cột hai. Hệ số alpha bằng trừ một chia trừ một, bằng một, nên dùng phép đê ba trừ đê hai." },
          { html: R`$$(0,-1,1,-4)-(0,-1,1,-4)=(0,0,0,0)$$<div class="callout">Dòng 3 thành dòng 0.</div>`,
            say: "Thực hiện phép trừ. Không trừ không bằng không. Trừ một trừ trừ một bằng không. Một trừ một bằng không. Trừ bốn trừ trừ bốn bằng không. Cả bốn phần tử đều bằng không, nghĩa là dòng ba biến thành dòng toàn số không. Đúng như em dự đoán khi thấy hai dòng bằng nhau." },
          { html: R`$$B=\begin{pmatrix}1&0&2&2\\0&-1&1&-4\\0&0&0&0\end{pmatrix}$$<div class="callout">Bậc thang: trụ ở cột 1 và cột 2; dòng 0 nằm dưới cùng.</div>`,
            say: "Ta được ma trận B. Kiểm tra B có đúng là bậc thang không: trụ dòng một nằm ở cột một, trụ dòng hai nằm ở cột hai, lùi sang phải. Dòng toàn không nằm dưới cùng. Vậy B là bậc thang thật sự, ta mới được phép đếm dòng." },
          { html: R`<div class="box ex"><span class="lbl">Đáp số</span>$B$ có <b>2</b> dòng khác 0 ⇒ $\operatorname{rank}A=2$.</div>`,
            say: "Đếm số dòng khác không của B: dòng một khác không, dòng hai khác không, dòng ba bằng không. Có hai dòng khác không. Vậy hạng của A bằng hai. Đây là cách một, chắc chắn đúng, mất khoảng ba phút khi tính tay, và ba phép biến đổi." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao đếm dòng khác 0 là đúng?</span>Theo định nghĩa §2.9: hạng là số dòng khác 0 của dạng bậc thang. Các biến đổi sơ cấp không làm đổi hạng nên $\operatorname{rank}A=\operatorname{rank}B=2$.</div>`,
            say: "Hỏi: vì sao ta được kết luận như vậy? Vì theo định nghĩa ở mục hai chấm chín, hạng chính là số dòng khác không của dạng bậc thang, và các phép biến đổi sơ cấp không làm đổi hạng. Cho nên hạng của A bằng hạng của B, bằng hai. Em nhớ ghi rõ câu này khi trình bày bài thi." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhìn quan hệ giữa các dòng", title: "Nhanh nhất nếu thấy (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Thử cộng, trừ các dòng của $A$ bằng mắt: có dòng nào là tổ hợp của các dòng còn lại không?</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Nhìn ba dòng của A, thử cộng hai dòng với nhau, hoặc lấy dòng này trừ dòng kia, xem có dòng nào bằng tổ hợp của các dòng còn lại không. Thử trong khoảng hai mươi giây thôi.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Thử cộng hai dòng đầu: $D_1+D_2=(1+1,\ 0-1,\ 2+3,\ 2-2)$.</span></div>$$D_1+D_2=(2,-1,5,0)=D_3$$`,
            say: "Bước một: cộng dòng một với dòng hai, từng phần tử. Một cộng một bằng hai. Không cộng trừ một bằng trừ một. Hai cộng ba bằng năm. Hai cộng trừ hai bằng không. Kết quả là hai, trừ một, năm, không. Đây chính là dòng ba. Vậy dòng ba bằng dòng một cộng dòng hai." },
          { html: R`<div class="box thm"><span class="lbl">Hệ quả (Ch. III)</span>$D_3=D_1+D_2$ ⇒ hệ ba dòng <b>phụ thuộc tuyến tính</b> ⇒ $\operatorname{rank}A\le2$.</div>`,
            say: "Bước hai: dòng ba là tổ hợp tuyến tính của dòng một và dòng hai, nên ba dòng phụ thuộc tuyến tính. Theo chương ba, số vectơ độc lập tối đa nhỏ hơn ba, tức là hạng nhiều nhất là hai. Ta đã có chặn trên của hạng, chỉ còn phải xét xem hạng có đúng bằng hai không." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_1=(1,0,2,2)$ và $D_2=(1,-1,3,-2)$ có <b>tỉ lệ</b> không?</span></div><div class="callout">Ô thứ 2: $0$ và $-1$ ⇒ nếu $D_2=kD_1$ thì $-1=k\cdot0$, vô lý. Không tỉ lệ.</div>`,
            say: "Bước ba: kiểm tra hai dòng một và hai có tỉ lệ không. Nếu dòng hai bằng k nhân dòng một, thì xét phần tử thứ hai: trừ một phải bằng k nhân không, tức là trừ một bằng không, vô lý. Vậy hai dòng này không tỉ lệ, nên độc lập tuyến tính. Ta có ít nhất hai dòng độc lập." },
          { html: R`<div class="box ex"><span class="lbl">Đáp số</span>$\operatorname{rank}A\le2$ và hai dòng $D_1,D_2$ độc lập ⇒ $\operatorname{rank}A=2$.</div><div class="callout">Hạng $\ge2$ vì có 2 dòng ĐLTT; hạng $\le2$ vì $D_3=D_1+D_2$.</div>`,
            say: "Kết luận cách hai: hạng không nhỏ hơn hai vì có hai dòng độc lập, hạng không lớn hơn hai vì dòng ba bằng dòng một cộng dòng hai. Vậy hạng của A bằng hai. Cả cách này chỉ mất khoảng một phút, không phải biến đổi gì, nhưng điều kiện là em phải nhìn ra quan hệ giữa các dòng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức con", title: "Đúng nhưng hơi dài (≈ 2–6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm một định thức con cấp 2 khác 0, rồi kiểm các định thức con cấp 3 bao quanh nó.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Tìm một định thức con cấp hai khác không, rồi kiểm xem các định thức con cấp ba bao quanh nó có bằng không hay không.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Định thức con cấp 2 (dòng 1, 2; cột 1, 2):</span></div>$$\begin{vmatrix}1&0\\1&-1\end{vmatrix}=1\cdot(-1)-0\cdot1=-1\neq0$$`,
            say: "Bước một: chọn định thức con cấp hai từ dòng một, dòng hai, cột một, cột hai. Đó là định thức một, không, một, trừ một. Tính bằng tích đường chéo chính trừ tích đường chéo phụ: một nhân trừ một bằng trừ một, trừ không nhân một bằng không. Kết quả trừ một, khác không. Vậy hạng của A ít nhất bằng hai." },
          { html: R`<div class="box warn"><span class="lbl">Cần kiểm gì tiếp?</span>$A$ chỉ có 3 dòng nên định thức cấp 3 lấy cả 3 dòng, và 3 cột trong 4 cột. Bao quanh định thức cấp 2 đã chọn (cột 1, 2) chỉ có <b>hai</b>: thêm cột 3, hoặc thêm cột 4.</div>`,
            say: "Bước hai: để kết luận hạng bằng hai, ta phải chứng tỏ các định thức cấp ba bằng không. Ma trận chỉ có ba dòng nên định thức cấp ba lấy cả ba dòng, và ba cột trong bốn cột. Nếu không dùng mẹo thì có bốn định thức. Nhưng nhờ mệnh đề của chương năm, chỉ cần kiểm các định thức bao quanh định thức đã chọn, tức là hai định thức: thêm cột ba hoặc thêm cột bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>Thêm cột 3: khai triển theo dòng 1.</span></div>$$\begin{vmatrix}1&0&2\\1&-1&3\\2&-1&5\end{vmatrix}=1\cdot(-5+3)-0+2\cdot(-1+2)=0$$`,
            say: "Bước ba: tính định thức thứ nhất, các cột một, hai, ba. Khai triển theo dòng một. Số một nhân với định thức con trừ một, ba, trừ một, năm, bằng trừ năm cộng ba, bằng trừ hai, ra trừ hai. Số không bỏ qua. Số hai nhân với định thức con một, trừ một, hai, trừ một, bằng trừ một cộng hai, bằng một, ra hai. Tổng trừ hai cộng hai bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Thêm cột 4: khai triển theo dòng 1.</span></div>$$\begin{vmatrix}1&0&2\\1&-1&-2\\2&-1&0\end{vmatrix}=1\cdot(0-2)-0+2\cdot(-1+2)=0$$`,
            say: "Bước bốn: định thức thứ hai, các cột một, hai, bốn. Khai triển theo dòng một. Số một nhân với định thức con trừ một, trừ hai, trừ một, không, bằng không trừ hai, bằng trừ hai. Số hai nhân với định thức con một, trừ một, hai, trừ một, bằng một. Tổng là trừ hai cộng hai, bằng không. Cả hai định thức bao quanh đều bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Đáp số</span>Có định thức con cấp 2 khác 0, mọi định thức cấp 3 bao quanh bằng 0 ⇒ $\operatorname{rank}A=2$.</div><div class="callout">Nếu quên mệnh đề “bao quanh” thì phải tính cả 4 định thức cấp 3.</div>`,
            say: "Kết luận cách ba: có một định thức con cấp hai khác không, và mọi định thức cấp ba bao quanh nó bằng không. Theo chương năm, hạng bằng hai. Cách này đúng nhưng mất hai đến sáu phút, nhanh hay chậm tùy em có nhớ mệnh đề bao quanh hay không. Nếu quên thì phải tính cả bốn định thức cấp ba, rất dễ sai dấu." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. Khử Gauss</td><td>Ch. II §2.8–2.9</td><td>≈ 3 phút</td><td><b>Luôn chắc chắn</b></td></tr><tr><td>2. Quan hệ dòng</td><td>Ch. III §2.6</td><td>≈ 1 phút</td><td>nhìn ra $D_3=D_1+D_2$</td></tr><tr><td>3. Định thức con</td><td>Ch. V §4.3</td><td>≈ 2–6 phút</td><td>ma trận vuông, có tham số</td></tr></table>`,
            say: "Chọn cách nào? Với bài này, cách hai nhanh nhất, chỉ khoảng một phút, nếu em nhìn ra dòng ba bằng dòng một cộng dòng hai. Cách một mất khoảng ba phút nhưng luôn chắc chắn. Cách ba mất hai đến sáu phút, vì phải tìm một định thức khác không rồi kiểm nhiều định thức bao quanh. Nên với ma trận số, cách ba thường là cách chậm nhất." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Quy tắc chung khi thi</span>Dành <b>20 giây</b> thử cách 2 (cộng, trừ các dòng bằng mắt). Không thấy ⇒ <b>cách 1</b>: luôn chắc chắn và đúng định nghĩa hạng của Ch. II. Định thức chỉ tiện khi ma trận <b>vuông</b> hoặc có <b>tham số</b>.</div>`,
            say: "Quy tắc chung khi thi. Em dành hai mươi giây thử cách hai: cộng, trừ các dòng bằng mắt xem có dòng nào bằng tổng hay hiệu của các dòng khác không. Nếu không thấy gì thì chuyển ngay sang cách một, khử Gauss, vì nó luôn cho đáp số đúng và là định nghĩa của hạng ở chương hai. Định thức chỉ nên dùng khi ma trận vuông hoặc khi trong ma trận có tham số." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Nhìn nhanh và thử lại", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Ma trận</th><th>Nhìn bằng mắt</th><th>Hạng</th></tr><tr><td>$\begin{pmatrix}1&2&3\\2&4&6\\1&0&1\end{pmatrix}$</td><td>$D_2=2D_1$</td><td>2</td></tr><tr><td>$\begin{pmatrix}5&6&7&8\\9&10&11&12\\13&14&15&16\end{pmatrix}$</td><td>$D_2-D_1=D_3-D_2$</td><td>2</td></tr></table>`,
            say: "Mẹo nhìn nhanh, hai ví dụ để em luyện mắt. Ma trận thứ nhất, dòng hai gấp đôi dòng một nên hai dòng này tỉ lệ, còn dòng ba không tỉ lệ với dòng một, nên hạng bằng hai. Ma trận thứ hai là các số liên tiếp: dòng hai trừ dòng một bằng dòng ba trừ dòng hai, nên ba dòng phụ thuộc, hạng bằng hai. Dấu hiệu chung: nhiều số lặp lại, số chia hết cho nhau." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Sau khi có $B$: <b>cộng ngược</b>. Dòng 0 xuất hiện từ $D_3-D_2$ ⇒ $D_3=D_2'$ (sau biến đổi). Hoặc nhớ <b>$D_3=D_1+D_2$</b> rồi xác nhận từng cột: $1+1=2$, $0-1=-1$, $2+3=5$, $2-2=0$.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Sau khi khử Gauss ra hạng hai, em hãy thử luôn cách hai: cộng dòng một với dòng hai từng cột. Một cộng một bằng hai, không cộng trừ một bằng trừ một, hai cộng ba bằng năm, hai cộng trừ hai bằng không. Ra đúng dòng ba, vậy hạng nhỏ hơn ba chắc chắn, đáp số hai là đáng tin. Hai cách khác nhau cho cùng kết quả thì gần như chắc chắn đúng." },
          { html: R`<div class="box warn"><span class="lbl">Lỗi hay gặp</span><div class="step"><b class="n">1</b><span>Đếm số dòng khác 0 khi ma trận <b>chưa bậc thang</b>.</span></div><div class="step"><b class="n">2</b><span>Chép sai dấu khi trừ dòng (như chỗ giáo trình in sai).</span></div><div class="step"><b class="n">3</b><span>Quên $\operatorname{rank}A\le\min(m,n)$ — ra hạng 4 cho ma trận $3\times4$ là sai ngay.</span></div></div>`,
            say: "Ba lỗi hay gặp. Một: đếm số dòng khác không khi ma trận chưa thật sự là bậc thang, vì ma trận chưa bậc thang trông có thể có nhiều dòng khác không hơn hạng thật. Hai: sai dấu khi trừ dòng, thầy khuyên em viết rõ từng phần tử của phép trừ như thầy đã làm. Ba: quên rằng hạng không vượt quá số dòng và số cột, nên ma trận ba nhân bốn mà ra hạng bốn là chắc chắn sai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ cả dạng", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\operatorname{rank}A=2$.</div><div class="callout">$D_2-D_1$, $D_3-2D_1$: hai dòng dưới đều là $(0,-1,1,-4)$ ⇒ $D_3-D_2=0$. Cũng có $D_3=D_1+D_2$.</div>`,
            say: "Tổng kết. Đáp số của bài: hạng của A bằng hai. Sau hai phép đê hai trừ đê một và đê ba trừ hai đê một, hai dòng dưới đều là không, trừ một, một, trừ bốn, nên đê ba trừ đê hai ra dòng không. Cũng có thể nhìn thẳng: dòng ba bằng dòng một cộng dòng hai. Em nhớ lại ba cách và cách nào nhanh nhất." },
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ cả Dạng 8</span><div class="step"><b class="n">1</b><span>Số cụ thể, không tham số ⇒ Dạng 8; hạng $=$ số dòng khác 0 của <b>bậc thang</b>.</span></div><div class="step"><b class="n">2</b><span>Trụ $\pm1$ ở cột trái nhất; khử $D_i-\alpha D_k$.</span></div><div class="step"><b class="n">3</b><span>Thử 20 giây: có dòng nào là tổ hợp các dòng khác? $\operatorname{rank}\le\min(m,n)$.</span></div></div>`,
            say: "Ba ý cần nhớ của cả dạng tám. Một: đề cho ma trận số cụ thể, không có tham số, thì là dạng tám, hạng bằng số dòng khác không của dạng bậc thang. Hai: chọn trụ là một hoặc trừ một ở cột trái nhất, rồi khử bằng đê i trừ alpha đê k. Ba: thử hai mươi giây xem có dòng nào là tổ hợp của các dòng khác, và nhớ hạng không vượt quá số dòng, số cột. Video bài hai mươi hai và bài tập lý thuyết trang ba mươi bốn sẽ luyện thêm." }
        ]}
      ]}
    ]
  };
})();
