/* Video giải bài — Chương 2, e3: Bài 3 — Giáo trình (đúng/sai: (A+B)(A−B), Ax=0 với mọi x, Ax=Bx với mọi x) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e3"] = {
    id: "g-e3", title: "Bài 3 — đúng hay sai: hằng đẳng thức (A+B)(A−B), và Ax = 0 với mọi x thì A = O", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 3 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Các mệnh đề sau đúng hay sai?<br>a) $A,B$ vuông cùng cấp ⇒ $(A+B)(A-B)=A^2-B^2$.<br>b) $A$ cấp $m\times n$. Nếu $Ax=0$ với mọi ma trận cột $x$ thì $A=O$.<br>c) $A,B$ cấp $m\times n$. Nếu $Ax=Bx$ với mọi ma trận cột $x$ thì $A=B$.</div>`,
            say: "Chào em. Đây là video của bài ba chương hai. Đề cho ba mệnh đề và hỏi mỗi mệnh đề đúng hay sai. Mệnh đề a: với A và B là hai ma trận vuông cùng cấp thì A cộng B nhân A trừ B bằng A bình phương trừ B bình phương. Mệnh đề b: A là ma trận m nhân n, nếu A nhân x bằng không với mọi ma trận cột x thì A bằng ma trận không. Mệnh đề c: nếu A x bằng B x với mọi x thì A bằng B." },
          { html: R`<div class="chips"><span class="chip c1">a) hằng đẳng thức — thứ tự có quan trọng?</span><span class="chip c2">b) “với mọi $x$” ⇒ chọn $x$ thích hợp</span><span class="chip c3">c) quy về b)</span></div><div class="callout">Quy tắc trả lời: <b>sai</b> ⇒ một phản ví dụ <b>tính đủ</b>; <b>đúng</b> ⇒ chứng minh <b>tổng quát</b>.</div>`,
            say: "Thầy gạch chân. Với mệnh đề a, ta nghi ngờ vì phép nhân ma trận không giao hoán, thứ tự các thừa số quan trọng. Với mệnh đề b và c có cụm với mọi x, ta sẽ thay x bằng những cột thật đặc biệt. Quy tắc trả lời câu đúng sai: nếu sai thì phải đưa một phản ví dụ và tính đủ hai vế; nếu đúng thì phải chứng minh tổng quát, thử vài ví dụ số không đủ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 — đúng/sai", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 3: tính chất phép nhân</span><span class="chip c2">a) khai triển + phản ví dụ</span><span class="chip c3">b), c) “với mọi $x$” ⇒ $e_j$</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng ba, tính chất phép nhân ma trận, loại đúng sai. Ý a là bẫy hằng đẳng thức: khai triển bằng tính chất phân phối rồi tìm phản ví dụ. Ý b và ý c có cụm với mọi x, dấu hiệu quen thuộc để thay x bằng các cột đơn vị e j. Ý c quy về ý b chỉ bằng một phép trừ." },
          { html: R`<div class="chips"><span class="chip c1">a1: khai triển phân phối — Ch. II §2.3</span><span class="chip c2">a2: phản ví dụ $E_{12},E_{21}$</span></div><div class="chips"><span class="chip c1">b1: thay $x=e_j$</span><span class="chip c2">b2: gom thành $A\,I_n$</span><span class="chip c3">b3: hạng và hạt nhân — Ch. III–IV</span></div><div class="chips"><span class="chip c1">c1: áp dụng b) cho $A-B$</span></div>`,
            say: "Các cách giải. Ý a có hai cách: cách một khai triển phân phối để thấy điều kiện đúng là A B bằng B A; cách hai đưa phản ví dụ bằng E một hai và E hai một. Ý b có ba cách: cách một thay x bằng e j; cách hai gom các e j thành ma trận đơn vị; cách ba dùng hạng và hạt nhân, kiến thức chương ba và chương bốn. Ý c có một cách là quy về ý b. Tổng cộng sáu cách." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu chọn nhanh</span>• Hằng đẳng thức quen thuộc với ma trận ⇒ <b>nghi sai</b>, khai triển xem có $AB$ lẫn $BA$ không.<br>• Cụm “với mọi $x$” ⇒ <b>thay $x=e_j$</b>.</div>`,
            say: "Hai dấu hiệu để nhìn ra hướng giải ngay. Một: hằng đẳng thức quen thuộc của số thực áp dụng cho ma trận, em hãy nghi ngờ nó sai, khai triển ra xem có xuất hiện A B và B A khác nhau không. Hai: cụm với mọi x thì thay x bằng các cột đơn vị e j để lấy ra từng cột của ma trận. Hai dấu hiệu này giải quyết gần như mọi câu đúng sai của dạng ba." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho các cách", scenes: [
        { title: "Phân phối, cột đơn vị, hạng và hạt nhân", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — phân phối, không giao hoán</span>$A(B+C)=AB+AC$, $\ (A+B)C=AC+BC$ — thứ tự giữ nguyên. $AB\neq BA$ nói chung.</div><div class="callout">$(A+B)(A-B)=A(A-B)+B(A-B)=A^2-AB+BA-B^2$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai, mục hai chấm ba. Phép nhân ma trận có tính chất phân phối cả hai phía, nhưng phải giữ nguyên thứ tự các thừa số. Và nói chung A B không bằng B A. Áp dụng: A cộng B nhân A trừ B, phân phối trái ta được A nhân A trừ B cộng B nhân A trừ B. Mở tiếp: A bình phương trừ A B cộng B A trừ B bình phương. Chú ý ở hạng tử thứ ba, B đứng trước A." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 ví dụ c — cột đơn vị</span>$e_j$: cột có 1 ở dòng $j$, còn lại 0. $$Ae_j=\text{cột }j\text{ của }A.$$ Vì $(Ae_j)_i=\sum_k a_{ik}(e_j)_k=a_{ij}$.</div>`,
            say: "Lý thuyết thứ hai, chương hai mục hai chấm ba, ví dụ c. Ký hiệu e j là ma trận cột có số một ở dòng j, còn lại là số không. Khi nhân A với e j, phần tử dòng i bằng tổng a i k nhân e j ở dòng k. Chỉ có k bằng j cho số hạng khác không, bằng a i j. Vậy A nhân e j chính là cột thứ j của A. Đây là công cụ chính của ý b và ý c." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II nhận xét tr. 32</span>$A\cdot I_n=(Ae_1\ \ Ae_2\ \cdots\ Ae_n)$ vì các cột của $I_n$ là $e_1,\dots,e_n$. Cột $k$ của $AB$ là $A\cdot(\text{cột }k\text{ của }B)$.</div>`,
            say: "Lý thuyết thứ ba, nhận xét ở trang ba mươi hai chương hai. Cột thứ k của tích A B bằng A nhân với cột thứ k của B. Vì các cột của ma trận đơn vị I n chính là e một, e hai, đến e n, nên A nhân I n có các cột là A e một, A e hai, đến A e n. Nhưng A nhân I n lại bằng A. Điều này cũng cho lại kết quả A e j là cột j, theo cách nhìn gọn hơn." },
          { html: R`<div class="box def"><span class="lbl">Ch. III–IV — hạt nhân và hạng</span>$\operatorname{Ker}A=\{x\in K^n: Ax=0\}$. Định lý số chiều:$$\operatorname{rank}A=n-\dim\operatorname{Ker}A$$ Và $\operatorname{rank}A=0\iff A=O$.</div>`,
            say: "Lý thuyết thứ tư, chương ba và chương bốn. Hạt nhân của A là tập các cột x thỏa A x bằng không. Định lý số chiều nói hạng của A bằng n trừ số chiều của hạt nhân. Hạng của A bằng không khi và chỉ khi mọi cột của A đều là vectơ không, tức A bằng ma trận không. Đây là lý thuyết nặng hơn, dùng cho cách ba của ý b. Ta bắt đầu giải từng ý." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: Khai triển phân phối", title: "Đúng khi nào? (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Khai triển $(A+B)(A-B)$ <b>giữ đúng thứ tự</b> rồi tìm điều kiện để bằng $A^2-B^2$.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Khai triển A cộng B nhân A trừ B bằng phân phối, nhớ giữ đúng thứ tự từng thừa số. Sau đó so sánh với A bình phương trừ B bình phương và tìm điều kiện để hai vế bằng nhau. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Phân phối trái: $(A+B)(A-B)=A(A-B)+B(A-B)$.</span></div>$$=A^2-AB+BA-B^2$$`,
            say: "Bước một. Phân phối thừa số bên trái: A cộng B nhân A trừ B bằng A nhân A trừ B cộng B nhân A trừ B. Phân phối tiếp từng nhóm: A nhân A trừ B được A bình phương trừ A B; B nhân A trừ B được B A trừ B bình phương. Cộng lại ta có A bình phương trừ A B cộng B A trừ B bình phương. Mỗi hạng tử đều giữ nguyên thứ tự." },
          { html: R`<div class="step"><b class="n">2</b><span>Bằng $A^2-B^2$ ⇔ $-AB+BA=O$ ⇔ $AB=BA$.</span></div><div class="callout">Vậy hằng đẳng thức chỉ đúng khi $A,B$ <b>giao hoán</b>.</div>`,
            say: "Bước hai. So sánh với A bình phương trừ B bình phương. Hai vế bằng nhau khi và chỉ khi trừ A B cộng B A bằng ma trận không, tức là A B bằng B A. Như vậy hằng đẳng thức chỉ đúng khi hai ma trận giao hoán. Nhưng đề phát biểu cho mọi cặp ma trận vuông cùng cấp, nên chỉ cần tìm một cặp không giao hoán là mệnh đề sai." },
          { html: R`<div class="box sum"><span class="lbl">Ý a, Cách 1</span>Mệnh đề a) <b>SAI</b> (nói chung), vì $(A+B)(A-B)-(A^2-B^2)=BA-AB\neq O$ khi $AB\neq BA$. Cần phản ví dụ — xem Cách 2. ≈ 1 phút.</div>`,
            say: "Kết luận cách một: mệnh đề a sai, vì hiệu giữa hai vế là B A trừ A B, khác ma trận không khi A B khác B A. Tuy nhiên chỉ nói vì không giao hoán là chưa đủ điểm: em phải đưa một phản ví dụ cụ thể với phép tính đầy đủ, ở cách hai." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: Phản ví dụ E12, E21", title: "Tính cả hai vế (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Lấy $A=E_{12}$, $B=E_{21}$. Tính $(A+B)(A-B)$ và $A^2-B^2$ từng phần tử rồi so sánh.</div>`,
            say: "Ý a, cách hai, phản ví dụ. Em hãy dừng video và thử làm theo cách này trước. Lấy A bằng E một hai và B bằng E hai một. Tính vế trái A cộng B nhân A trừ B và vế phải A bình phương trừ B bình phương, từng phần tử, rồi so sánh hai kết quả. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`$$A=\begin{pmatrix}0&1\\0&0\end{pmatrix},\ B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$$$$A+B=\begin{pmatrix}0&1\\1&0\end{pmatrix},\ A-B=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$$`,
            say: "Bước một. A có dòng một là không, một; dòng hai là không, không. B có dòng một là không, không; dòng hai là một, không. Cộng lại, A cộng B có dòng một là không, một; dòng hai là một, không. Trừ đi, A trừ B có dòng một là không, một; dòng hai là trừ một, không, vì không trừ một bằng trừ một ở phần tử dòng hai cột một." },
          { html: R`$$c_{11}=0\cdot0+1\cdot(-1)=-1$$$$c_{12}=0\cdot1+1\cdot0=0$$$$c_{21}=1\cdot0+0\cdot(-1)=0$$$$c_{22}=1\cdot1+0\cdot0=1$$`,
            say: "Bước hai, vế trái. Nhân A cộng B với A trừ B, nhân dòng với cột. Phần tử một một: không nhân không cộng một nhân trừ một, bằng trừ một. Phần tử một hai: không nhân một cộng một nhân không, bằng không. Phần tử hai một: một nhân không cộng không nhân trừ một, bằng không. Phần tử hai hai: một nhân một cộng không nhân không, bằng một." },
          { html: R`$$(A+B)(A-B)=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$$<div class="callout">$A^2=E_{12}E_{12}=O$, $\ B^2=E_{21}E_{21}=O$ ⇒ $A^2-B^2=O$.</div>`,
            say: "Vậy vế trái có dòng một là trừ một, không; dòng hai là không, một. Bước ba, vế phải. A bình phương bằng E một hai nhân E một hai, bằng ma trận không vì chỉ số giữa hai và một khác nhau. B bình phương bằng E hai một nhân E hai một cũng bằng ma trận không, chỉ số giữa là một và hai. Vậy A bình phương trừ B bình phương bằng ma trận không." },
          { html: R`$$(A+B)(A-B)=\begin{pmatrix}-1&0\\0&1\end{pmatrix}\neq O=A^2-B^2$$<div class="box sum"><span class="lbl">Ý a, Cách 2</span>Mệnh đề a) <b>SAI</b>. Khớp với Cách 1: $BA-AB=E_{22}-E_{11}$ chính là ma trận ở vế trái ✔. ≈ 1 phút.</div>`,
            say: "Kết luận. Vế trái có phần tử trừ một, vế phải bằng không, nên hai vế khác nhau. Mệnh đề a sai. Kiểm tra chéo với cách một: A B bằng E một hai nhân E hai một bằng E một một, B A bằng E hai một nhân E một hai bằng E hai hai. Hiệu B A trừ A B là E hai hai trừ E một một, có dòng một là trừ một, không; dòng hai là không, một. Đúng bằng kết quả vừa tính." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: thay x = e_j", title: "Lấy ra từng cột của A (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Thay $x=e_j$ ($j=1,\dots,n$) vào giả thiết $Ax=0$ và đọc xem $Ae_j$ là gì.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Giả thiết nói A x bằng không với mọi cột x, nên cũng đúng cho các cột đặc biệt e j. Hãy thay x bằng e j rồi xem A e j là gì, từ đó kết luận về A. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả thiết đúng với <b>mọi</b> cột $x\in K^n$ ⇒ đúng với $x=e_j$: $Ae_j=0$.</span></div><div class="callout">$e_j\in K^n$ là một ma trận cột $n\times1$ — hợp lệ.</div>`,
            say: "Bước một. Giả thiết đúng với mọi ma trận cột x có n dòng. Mà e j là một ma trận cột có n dòng, nên là một giá trị hợp lệ của x. Thay vào, ta được A e j bằng không với mỗi j từ một đến n. Em chỉ dùng n cột đặc biệt, còn giả thiết nói cho mọi cột, nên chắc chắn đủ." },
          { html: R`<div class="step"><b class="n">2</b><span>Mà $Ae_j$ = <b>cột $j$ của $A$</b> (Ch. II §2.3 ví dụ c). Vậy cột $j$ của $A$ bằng 0, $j=1,\dots,n$.</span></div>$$A=(0\ \ 0\ \cdots\ 0)=O$$`,
            say: "Bước hai. A e j chính là cột thứ j của A. Vậy cột thứ j của A bằng cột không với mọi j từ một đến n. Ma trận có mọi cột bằng không là ma trận không. Vậy A bằng ma trận không. Mệnh đề b đúng." },
          { html: R`<div class="box ex"><span class="lbl">Minh họa $2\times2$</span>$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$: $\ Ae_1=\binom ac$, $\ Ae_2=\binom bd$. Hai cột đều bằng 0 ⇒ $a=b=c=d=0$.</div><div class="box sum"><span class="lbl">Ý b, Cách 1</span>Mệnh đề b) <b>ĐÚNG</b>. ≈ 1 phút.</div>`,
            say: "Minh họa với ma trận hai nhân hai a, b, c, d. A nhân e một bằng cột a, c. A nhân e hai bằng cột b, d. Cả hai đều bằng không thì a, b, c, d đều bằng không. Kết luận cách một: mệnh đề b đúng, và chứng minh gọn. Nhớ nhấn mạnh trong bài làm rằng ta dùng đúng giả thiết với mọi x, chọn x là cột đơn vị." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: gom thành A·I_n", title: "Một dòng chứng minh (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Viết $A=A\cdot I_n$ và tách $I_n$ thành các cột $e_1,\dots,e_n$.</div>`,
            say: "Ý b, cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết A bằng A nhân ma trận đơn vị I n. Các cột của I n là e một, đến e n. Hãy tính A nhân I n theo từng cột, rồi dùng giả thiết để kết luận. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$A=A\,I_n=\big(Ae_1\ \ Ae_2\ \cdots\ Ae_n\big)=(0\ \ 0\ \cdots\ 0)=O$$`,
            say: "Ta có A bằng A nhân I n. Theo nhận xét ở trang ba mươi hai, cột thứ k của A I n là A nhân cột thứ k của I n, tức là A e k. Vậy A I n có các cột là A e một, A e hai, đến A e n. Theo giả thiết, mỗi A e k bằng không vì e k là một cột. Vậy mọi cột bằng không, nên A bằng ma trận không." },
          { html: R`<div class="box sum"><span class="lbl">Ý b, Cách 2</span>Mệnh đề b) <b>ĐÚNG</b>. Chỉ một dòng, dùng $AI_n=A$. ≈ 30 giây.</div>`,
            say: "Kết luận cách hai. Cùng một ý tưởng với cách một nhưng viết gọn thành một dòng nhờ A nhân I n bằng A. Cách này nhanh hơn một chút và đẹp hơn. Nếu em thấy cách một dễ hiểu hơn, cứ dùng cách một, vì điểm số như nhau." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: hạng và hạt nhân (Ch. III–IV)", title: "Số chiều hạt nhân bằng n (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Giả thiết cho biết $\operatorname{Ker}A$ là tập nào? Số chiều của nó? Rồi dùng định lý số chiều.</div>`,
            say: "Ý b, cách ba, dùng kiến thức của chương ba và chương bốn. Em hãy dừng video và thử làm theo cách này trước. Giả thiết cho biết hạt nhân của A là tập nào? Số chiều của nó là bao nhiêu? Sau đó dùng định lý số chiều để suy ra hạng của A. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$Ax=0$ với mọi $x\in K^n$ ⇒ $\operatorname{Ker}A=K^n$ ⇒ $\dim\operatorname{Ker}A=n$.</span></div><div class="step"><b class="n">2</b><span>$\operatorname{rank}A=n-n=0$.</span></div>`,
            say: "Bước một. Hạt nhân của A là tập mọi cột x có A x bằng không. Giả thiết nói mọi cột x trong K n đều thỏa, nên hạt nhân bằng cả K n, và số chiều của nó là n. Bước hai, theo định lý số chiều, hạng của A bằng n trừ số chiều hạt nhân, tức n trừ n, bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$\operatorname{rank}A=0$ ⇒ không gian cột chỉ có $\{0\}$ ⇒ mọi cột của $A$ bằng 0 ⇒ $A=O$.</span></div><div class="box sum"><span class="lbl">Ý b, Cách 3</span>Mệnh đề b) <b>ĐÚNG</b>. Đúng nhưng “dao mổ trâu” — cần lý thuyết nặng hơn cho một kết quả hiển nhiên. ≈ 1 phút.</div>`,
            say: "Bước ba. Hạng bằng không nghĩa là không gian sinh bởi các cột chỉ chứa vectơ không, nên mọi cột của A bằng không, và A là ma trận không. Mệnh đề b đúng. Cách này đúng nhưng dùng dao mổ trâu: ta phải đem định lý số chiều của chương bốn ra cho một kết quả mà chỉ cần thay x bằng e j là xong. Tuy vậy em cần biết, vì nó cho thấy mối liên hệ giữa các chương." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1: quy về ý b", title: "Áp dụng b) cho A − B (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c</span>Từ $Ax=Bx$ với mọi $x$, hãy đưa về dạng “một ma trận nhân $x$ bằng 0” rồi dùng ý b).</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này trước. Từ giả thiết A x bằng B x với mọi x, hãy chuyển vế để đưa về dạng một ma trận nhân với x bằng không, rồi dùng kết quả của ý b. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$Ax-Bx=(A-B)x=0$ với mọi $x$ (phân phối, Ch. II §2.3).</span></div><div class="callout">$A-B$ cũng là ma trận $m\times n$.</div>`,
            say: "Bước một. Chuyển vế: A x trừ B x bằng không. Đặt x làm thừa số chung bên phải theo tính chất phân phối: A trừ B nhân x bằng không, với mọi x. Chú ý A trừ B cũng là ma trận m nhân n, nên có đúng dạng giả thiết của ý b, và x vẫn đi qua mọi ma trận cột n dòng." },
          { html: R`<div class="step"><b class="n">2</b><span>Áp dụng b) cho ma trận $A-B$: $\ A-B=O$ ⇒ $A=B$.</span></div><div class="box sum"><span class="lbl">Ý c, Cách 1</span>Mệnh đề c) <b>ĐÚNG</b>. ≈ 30 giây.</div>`,
            say: "Bước hai. Áp dụng ý b cho ma trận A trừ B: A trừ B nhân x bằng không với mọi x, nên A trừ B bằng ma trận không, suy ra A bằng B. Mệnh đề c đúng. Cách nhìn khác: A e j bằng B e j nghĩa là cột j của A bằng cột j của B với mọi j, nên hai ma trận bằng nhau. Cả hai cách đều ngắn, dưới một phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý — Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1. Khai triển</td><td>Ch. II §2.3</td><td>≈ 1 phút</td><td>Chỉ ra điều kiện đúng</td></tr><tr><td>a2. $E_{12},E_{21}$</td><td>Ch. II §2.3</td><td>≈ 1 phút</td><td>Phản ví dụ bắt buộc</td></tr><tr><td>b1. $x=e_j$</td><td>Ch. II §2.3</td><td>≈ 1 phút</td><td>Chuẩn</td></tr><tr><td>b2. $A\,I_n$</td><td>Ch. II tr. 32</td><td>≈ 30 s</td><td>Nhanh nhất</td></tr></table>`,
            say: "Bảng so sánh. Ý a, cách một khai triển cho ta điều kiện đúng là A B bằng B A, khoảng một phút. Cách hai là phản ví dụ E một hai và E hai một, khoảng một phút, nhưng bắt buộc phải có khi trình bày. Ý b, cách một thay x bằng e j khoảng một phút, cách hai gom thành A nhân I n chỉ khoảng ba mươi giây." },
          { html: R`<table class="mini"><tr><td><b>Ý — Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>b3. $\operatorname{rank}$, $\operatorname{Ker}$</td><td>Ch. III–IV</td><td>≈ 1 phút</td><td>Muốn thấy mối liên hệ</td></tr><tr><td>c1. Quy về b)</td><td>Ch. II §2.3</td><td>≈ 30 s</td><td>Luôn dùng</td></tr></table>`,
            say: "Ý b, cách ba dùng hạng và hạt nhân, kiến thức chương ba và chương bốn, khoảng một phút, nhưng nặng hơn cần thiết. Ý c, quy về ý b bằng phép trừ, khoảng ba mươi giây, luôn nên dùng." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) khai triển + phản ví dụ $E_{12},E_{21}$; b) <b>Cách 2</b> ($AI_n$) hoặc Cách 1; c) quy về b). Cả bài ≈ 3–4 phút.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Câu đúng/sai: <b>sai</b> ⇒ phản ví dụ tính đủ từng phần tử; <b>đúng</b> ⇒ chứng minh tổng quát. Cụm “với mọi $x$” ⇒ $x=e_j$.</div>`,
            say: "Cho bài này, cách tối ưu là: ý a khai triển cho thấy điều kiện rồi đưa phản ví dụ E một hai và E hai một; ý b dùng cách hai hoặc cách một; ý c quy về ý b. Cả bài khoảng ba đến bốn phút. Quy tắc chung với câu đúng sai: sai thì phản ví dụ tính đủ từng phần tử, đúng thì chứng minh tổng quát; gặp với mọi x thì nghĩ ngay tới x bằng cột đơn vị e j." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo nhìn nhanh</span>• Hằng đẳng thức nào có $(A\pm B)$ nhân nhau ⇒ khai triển thấy $AB$ và $BA$ ⇒ <b>nghi sai</b>.<br>• “Với mọi $x$” ⇒ <b>thay vectơ đơn vị $e_j$</b> lấy từng cột.</div>`,
            say: "Mẹo nhìn nhanh. Một: thấy hằng đẳng thức có tích hai biểu thức chứa A và B, em khai triển ngay, nếu xuất hiện A B và B A đứng riêng thì nghi ngờ nó sai. Hai: thấy với mọi x thì thay x bằng các vectơ đơn vị e j để lấy ra từng cột. Cả hai mẹo này giải quyết bài ba trong vài giây nhận diện." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử lại 10–30 giây</span>Ý a): kiểm $AB$ và $BA$ có khác nhau không: $E_{12}E_{21}=E_{11}$, $\ E_{21}E_{12}=E_{22}$, khác nhau ⇒ hằng đẳng thức sai. Ý b): thử $A=E_{12}$, $x=e_1$: $Ae_1=0$ mà $A\neq O$ — vì <b>chỉ một</b> $x$ thì chưa đủ.</div>`,
            say: "Cách thử lại. Với ý a, kiểm tra nhanh A B và B A: E một hai nhân E hai một bằng E một một, E hai một nhân E một hai bằng E hai hai, hai kết quả khác nhau, nên hằng đẳng thức sai. Với ý b, lưu ý chữ mọi rất quan trọng: lấy A bằng E một hai và chỉ một cột x bằng e một thì A x bằng không, nhưng A khác ma trận không. Vì chỉ một x chưa đủ, phải với mọi x." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Kết luận sai chỉ bằng chữ “vì không giao hoán” — phải <b>tính ra</b> hai vế khác nhau.<br>• Ý a): chọn $A,B$ giao hoán (ví dụ $B=A$) rồi kết luận “đúng”. Thử vài ví dụ <b>không</b> chứng minh được mệnh đề đúng.<br>• Ý c): quên $A-B$ cũng cấp $m\times n$.</div>`,
            say: "Ba bẫy hay gặp. Bẫy thứ nhất: kết luận sai chỉ bằng chữ vì không giao hoán, thiếu phản ví dụ có tính toán, sẽ mất điểm. Bẫy thứ hai: chọn hai ma trận giao hoán, ví dụ B bằng A, thấy đẳng thức đúng rồi kết luận mệnh đề đúng. Thử vài ví dụ không chứng minh được mệnh đề đúng cho mọi cặp ma trận. Bẫy thứ ba ở ý c: quên nói A trừ B cũng là ma trận m nhân n nên mới áp dụng được ý b." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và ghi nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) <b>Sai</b> — $(A+B)(A-B)=A^2-AB+BA-B^2$; phản ví dụ $E_{12},E_{21}$.<br>b) <b>Đúng</b> — $Ae_j$ = cột $j$ của $A$.<br>c) <b>Đúng</b> — áp dụng b) cho $A-B$.</div>`,
            say: "Tóm tắt đáp số. Ý a sai: A cộng B nhân A trừ B bằng A bình phương trừ A B cộng B A trừ B bình phương, phản ví dụ là E một hai và E hai một. Ý b đúng: A e j là cột thứ j của A, nên mọi cột bằng không. Ý c đúng: áp dụng ý b cho ma trận A trừ B. Đây là đáp số của bài ba." },
          { html: R`<div class="callout">🎯 Đề thi đúng/sai: hằng đẳng thức ⇒ khai triển, thấy $AB$ khác $BA$ ⇒ <b>sai</b> + phản ví dụ nhiều số 0, tính đủ; “với mọi $x$” ⇒ $x=e_j$ hoặc $A\,I_n$; quy các ý sau về ý trước.</div>`,
            say: "Chiến lược thi. Gặp hằng đẳng thức với ma trận thì khai triển giữ đúng thứ tự, nếu thấy A B khác B A thì mệnh đề sai và em đưa phản ví dụ nhiều số không, tính đủ hai vế. Gặp với mọi x thì thay x bằng e j hoặc viết A nhân I n. Và nhớ quy các ý sau về ý trước, như ý c quy về ý b. Video tiếp theo là bài bốn, bắt lỗi trong một lập luận giản ước sai." }
        ]}
      ]}
    ]
  };
})();
