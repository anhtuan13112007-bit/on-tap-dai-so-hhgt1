/* Video giải bài — Chương 5, d4: Dạng 4 — ví dụ mẫu (Bài 3: det 3A, det AB²A⁻¹, det 2(AB)⁻¹ với ma trận cấp 4) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d4"] = {
    id: "g-d4", title: "Dạng 4 — Định thức của tích, nghịch đảo, λA và cách bác bỏ mệnh đề bằng phản ví dụ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 4 — Tích, nghịch đảo, $\lambda A$</h3><div class="box q"><span class="lbl">Ví dụ mẫu (Bài 3)</span>$A,B\in Mat_K(4)$, $\det A=2$, $\det B=3$. Tính $\det3A$, $\ \det(AB^2A^{-1})$, $\ \det\big(2(AB)^{-1}\big)$.</div>`,
            say: "Chào em. Đây là video về cả dạng bốn của chương năm: tính định thức của các biểu thức tạo từ hai ma trận mà ta chỉ biết định thức. Ví dụ mẫu chính là bài ba của giáo trình: A và B cấp bốn, định thức A bằng hai, định thức B bằng ba, tính định thức của ba A, của A B bình phương A nghịch đảo, và của hai nhân nghịch đảo của A B. Bài ba đã có một video giải rất chậm riêng, ở đây thầy tập trung vào cả dạng." },
          { html: R`<div class="chips"><span class="chip c1">cấp $n=4$</span><span class="chip c2">$\det A=2$</span><span class="chip c3">$\det B=3$</span></div><div class="callout">Đáp số: $162$, $\ 9$, $\ \dfrac83$. Video này còn dạy: bốn công thức của cả dạng, cách bác bỏ mệnh đề (Bài 4), lưu ý Bài 5 và bài bổ sung x8.</div>`,
            say: "Đáp số để em đối chiếu: một trăm sáu mươi hai, chín, và tám phần ba. Video này còn dạy thêm ba việc. Một: bốn công thức làm nên cả dạng. Hai: cách bác bỏ một mệnh đề đúng sai bằng phản ví dụ, như bài bốn. Ba: nhắc bài năm, nơi đề in thiếu dấu mũ lambda mũ n, và bài bổ sung x tám về ma trận phản đối xứng, cùng một khuôn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 4 — dấu hiệu nhận ra</span>Đề <b>chỉ cho định thức</b> (hoặc cho tính chất tổng quát) của $A,B$, rồi hỏi $\det$ của một <b>biểu thức</b>: có số nhân ($\lambda A$), tích ($AB$, $AB^k$), nghịch đảo ($A^{-1}$), chuyển vị ($\,{}^tA$). Hoặc: cho một <b>mệnh đề</b> về định thức, hỏi đúng hay sai.</div>`,
            say: "Nhận diện dạng. Dấu hiệu quan trọng nhất: đề không cho các phần tử của ma trận, chỉ cho định thức, hoặc cho một tính chất tổng quát. Rồi hỏi định thức của một biểu thức có số nhân, tích, nghịch đảo hay chuyển vị. Dấu hiệu thứ hai: đề cho vài mệnh đề về định thức và ma trận, hỏi mệnh đề nào đúng, nào sai. Gặp hai dấu hiệu này, em biết ngay là dạng bốn." },
          { html: R`<ol class="step-list"><li>Đọc <b>cấp $n$</b> của ma trận (rất quan trọng cho $\lambda^n$).</li><li>"Dịch" từng phép trong biểu thức sang công thức định thức (bảng 4 công thức).</li><li>Thay số, rút gọn. Mệnh đề sai ⇒ phản ví dụ nhỏ.</li></ol>`,
            say: "Ba bước chung. Bước một: đọc cấp n của ma trận, vì số nhân với ma trận sẽ cho lambda mũ n. Bước hai: dịch từng phép trong biểu thức sang công thức của định thức, thầy sẽ cho em một bảng bốn công thức. Bước ba: thay số rồi rút gọn. Nếu là mệnh đề mà em nghi sai, thì tìm một phản ví dụ thật nhỏ, như ma trận đơn vị cấp hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: bốn công thức — §2.1–2.3</span><span class="chip c2">Cách 2: $\lambda A=(\lambda I)A$ — §2.3, 1.5b</span><span class="chip c3">Cách 3: ma trận chéo, phản ví dụ — 1.5b</span></div>`,
            say: "Dạng này có ba cách, đều nằm trong giáo trình chương năm. Cách một: bốn công thức, cách trình bày chuẩn. Cách hai: viết lambda A thành tích lambda nhân ma trận đơn vị, nhân A, để hiểu vì sao có lambda mũ n. Cách ba: chọn ma trận chéo cụ thể để kiểm kết quả, và cũng chính là công cụ để bác bỏ mệnh đề bằng phản ví dụ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Bốn công thức của cả dạng", scenes: [
        { title: "Bốn công thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.3 — tích và nghịch đảo</span>$$\det(AB)=\det A\cdot\det B$$$$\det A^{-1}=\frac1{\det A}\quad(\det A\neq0)$$</div>`,
            say: "Hai công thức đầu, mục hai chấm ba. Định thức của tích hai ma trận vuông cùng cấp bằng tích hai định thức. Và định thức của ma trận nghịch đảo bằng một chia cho định thức, với điều kiện định thức khác không. Công thức thứ hai suy ra từ công thức thứ nhất, vì A nhân A nghịch đảo bằng ma trận đơn vị, có định thức một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.1 và §2.2 (D2)</span>$$\det{}^tA=\det A$$$$\det(\lambda A)=\lambda^n\det A\quad(n=\text{cấp})$$</div>`,
            say: "Hai công thức còn lại. Định thức của ma trận chuyển vị bằng định thức của ma trận gốc, mục hai chấm một. Và định thức của lambda A bằng lambda mũ n nhân định thức của A, với n là cấp của ma trận. Công thức này đến từ tính chất D hai, mỗi cột đưa lambda ra một lần, mà ma trận cấp n có n cột." },
          { html: R`<div class="box thm"><span class="lbl">Hệ quả hay dùng</span>$$\det(A^k)=(\det A)^k$$$$\det(P^{-1}AP)=\det A$$$$\det(A+B)\ \text{không có công thức!}$$</div>`,
            say: "Ba hệ quả hay gặp. Định thức của A mũ k bằng định thức của A mũ k, áp dụng công thức tích k lần. Định thức của P nghịch đảo A P bằng định thức của A, vì định thức của P và của P nghịch đảo triệt tiêu nhau. Và một lưu ý quan trọng: không có công thức cho định thức của tổng A cộng B. Gặp tổng là phải cẩn thận, thường mệnh đề đó sai." },
          { html: R`<div class="box def"><span class="lbl">Ch. V ví dụ 1.5b — ma trận chéo</span>$\det\operatorname{diag}(d_1,\dots,d_n)=d_1\cdots d_n$. Tích hai ma trận chéo là ma trận chéo; các ma trận chéo giao hoán. $\operatorname{diag}(d_1,\dots,d_n)^{-1}=\operatorname{diag}(\tfrac1{d_1},\dots,\tfrac1{d_n})$.</div>`,
            say: "Lý thuyết cuối, dành cho cách hai và cách ba, ví dụ một chấm năm b. Định thức của ma trận chéo bằng tích các phần tử trên đường chéo. Tích hai ma trận chéo là ma trận chéo, và các ma trận chéo giao hoán với nhau. Nghịch đảo của ma trận chéo là ma trận chéo các số nghịch đảo, miễn là mọi phần tử đường chéo khác không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Bốn công thức", title: "Dịch từng phép sang công thức (≈ 2 phút)", scenes: [
        { title: "Bảng dịch và ba câu của ví dụ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cả ba câu của ví dụ. Với mỗi câu, ghi ra phép nào trong biểu thức tương ứng với công thức nào, rồi mới thay số.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này cho cả ba câu. Gợi ý: với mỗi câu, ghi ra từng phép nằm trong biểu thức, và phép đó ứng với công thức nào trong bốn công thức. Chỉ khi đó mới thay số. Cuối cùng so với đáp số một trăm sáu mươi hai, chín, tám phần ba.", wait: 120 },
          { html: R`<table class="mini"><tr><td><b>Trong biểu thức</b></td><td><b>Thành</b></td></tr><tr><td>$\lambda X$ ($X$ cấp $n$)</td><td>$\lambda^n\det X$</td></tr><tr><td>$XY$, $X^k$</td><td>$\det X\det Y$, $(\det X)^k$</td></tr><tr><td>$X^{-1}$</td><td>$\dfrac1{\det X}$</td></tr><tr><td>$\,{}^tX$</td><td>$\det X$</td></tr></table>`,
            say: "Đây là bảng dịch, em nên thuộc. Gặp số lambda nhân với ma trận cấp n, thành lambda mũ n nhân định thức. Gặp tích hoặc lũy thừa, thành tích các định thức hoặc lũy thừa của định thức. Gặp nghịch đảo, thành một chia cho định thức. Gặp chuyển vị, giữ nguyên định thức. Bốn dòng này đủ cho mọi bài của dạng." },
          { html: R`<div class="callout"><b>Câu 1.</b> $3A$: số $3$ nhân ma trận cấp $4$ ⇒ $3^4\det A$.</div>$$3^4\cdot2=81\cdot2=162$$`,
            say: "Câu một. Ba nhân ma trận A cấp bốn, nên theo dòng đầu của bảng, định thức bằng ba mũ bốn nhân định thức của A. Ba mũ bốn bằng tám mươi mốt. Tám mươi mốt nhân hai bằng một trăm sáu mươi hai. Đáp số câu một." },
          { html: R`<div class="callout"><b>Câu 2.</b> $AB^2A^{-1}=A\cdot B\cdot B\cdot A^{-1}$: tích 4 thừa số ⇒ $\det A\cdot(\det B)^2\cdot\dfrac1{\det A}$.</div>$$2\cdot3^2\cdot\frac12=9$$`,
            say: "Câu hai. A B bình phương A nghịch đảo là tích bốn ma trận. Theo dòng hai và dòng ba của bảng, định thức bằng định thức A, nhân định thức B bình phương, nhân một chia cho định thức A. Thay số: hai nhân ba bình phương nhân một phần hai. Hai nhân một phần hai bằng một, còn lại ba bình phương bằng chín." },
          { html: R`<div class="callout"><b>Câu 3.</b> $2\,(AB)^{-1}$: số $2$ nhân ma trận cấp $4$ ⇒ $2^4\det(AB)^{-1}$, và $\det(AB)^{-1}=\dfrac1{\det A\det B}=\dfrac16$.</div>$$2^4\cdot\frac16=\frac{16}6=\frac83$$`,
            say: "Câu ba. Số hai nhân với ma trận A B nghịch đảo, cấp bốn, nên được hai mũ bốn, bằng mười sáu, nhân định thức của A B nghịch đảo. Định thức của A B nghịch đảo bằng một chia cho định thức A B, bằng một chia cho hai nhân ba, bằng một phần sáu. Mười sáu nhân một phần sáu bằng mười sáu phần sáu, rút gọn thành tám phần ba." },
          { html: R`<div class="box ex"><span class="lbl">Luyện thêm</span>$A,B$ cấp 3, $\det A=2$, $\det B=-3$. Tính $\det\big(2\,{}^tA\,B^{-1}\big)$.<br>$2^3\cdot\det{}^tA\cdot\dfrac1{\det B}=8\cdot2\cdot\dfrac1{-3}=-\dfrac{16}3$.</div>`,
            say: "Một ví dụ luyện thêm có đủ cả bốn dạng phép. A và B cấp ba, định thức A bằng hai, định thức B bằng âm ba. Tính định thức của hai nhân chuyển vị của A nhân B nghịch đảo. Số hai nhân ma trận cấp ba cho hai mũ ba bằng tám. Chuyển vị giữ định thức hai. B nghịch đảo cho một chia âm ba. Tích: tám nhân hai nhân một chia âm ba bằng âm mười sáu phần ba." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Viết λA = (λI)A", title: "Hiểu vì sao có λⁿ (≈ 1 phút)", scenes: [
        { title: "Tách số λ thành ma trận λI", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $3A=(3I_4)A$ và $2(AB)^{-1}=(2I_4)(AB)^{-1}$. Dùng định thức của tích và định thức của ma trận chéo để tính câu 1 và câu 3.</div>`,
            say: "Cách hai. Em hãy dừng video và thử trước. Gợi ý: số ba nhân ma trận A có thể viết thành ma trận ba nhân I cấp bốn, rồi nhân với A. Dùng định thức của tích và định thức của ma trận chéo, tính lại câu một và câu ba. Cách này không nhanh hơn, nhưng giúp em hiểu vì sao có lũy thừa n.", wait: 90 },
          { html: R`$$3A=(3I_4)\,A,\qquad 3I_4=\operatorname{diag}(3,3,3,3)$$$$\det(3I_4)=3\cdot3\cdot3\cdot3=3^4=81$$`,
            say: "Ba I bốn là ma trận chéo có bốn số ba trên đường chéo. Định thức bằng tích đường chéo, ba nhân ba nhân ba nhân ba, bằng ba mũ bốn, bằng tám mươi mốt. Chữ số bốn ở số mũ chính là số phần tử trên đường chéo, tức cấp của ma trận." },
          { html: R`$$\det(3A)=\det(3I_4)\cdot\det A=81\cdot2=162$$<div class="callout">Khớp Cách 1. Số mũ $n$ chính là <b>số phần tử trên đường chéo</b> của $\lambda I_n$.</div>`,
            say: "Theo định thức của tích, định thức của ba A bằng định thức của ba I nhân định thức của A, bằng tám mươi mốt nhân hai, bằng một trăm sáu mươi hai. Khớp cách một. Vậy lambda mũ n chỉ là định thức của ma trận lambda I, có n phần tử lambda trên đường chéo." },
          { html: R`$$2(AB)^{-1}=(2I_4)(AB)^{-1}$$$$\det=2^4\cdot\frac1{\det A\det B}=16\cdot\frac16=\frac83$$`,
            say: "Câu ba làm tương tự. Hai nhân A B nghịch đảo bằng hai I bốn nhân A B nghịch đảo. Định thức bằng hai mũ bốn nhân một chia cho định thức A B, bằng mười sáu nhân một phần sáu, bằng tám phần ba. Khớp. Cách hai chỉ là cách giải thích của cách một, nên không cho thêm gì về tốc độ." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Ma trận chéo và phản ví dụ", title: "Kiểm đáp số và bác bỏ mệnh đề (≈ 1 phút)", scenes: [
        { title: "Thử bằng ma trận chéo cụ thể", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn $A=\operatorname{diag}(2,1,1,1)$, $B=\operatorname{diag}(3,1,1,1)$. Tính trực tiếp ba định thức và so với $162$, $9$, $\frac83$.</div>`,
            say: "Cách ba, thử bằng ma trận chéo cụ thể. Em hãy dừng video và thử. Gợi ý: chọn A là ma trận chéo hai, một, một, một và B là ma trận chéo ba, một, một, một. Ma trận chéo giao hoán, nên tính trực tiếp ba ma trận rồi lấy định thức theo tích đường chéo. So với ba đáp số.", wait: 90 },
          { html: R`$$3A=\operatorname{diag}(6,3,3,3),\quad \det=6\cdot27=162$$$$AB^2A^{-1}=B^2=\operatorname{diag}(9,1,1,1),\quad\det=9$$`,
            say: "Ba A là ma trận chéo sáu, ba, ba, ba, định thức sáu nhân hai mươi bảy bằng một trăm sáu mươi hai. Vì ma trận chéo giao hoán, A B bình phương A nghịch đảo bằng B bình phương, là ma trận chéo chín, một, một, một, định thức bằng chín. Hai đáp số đầu khớp." },
          { html: R`$$AB=\operatorname{diag}(6,1,1,1),\ (AB)^{-1}=\operatorname{diag}(\tfrac16,1,1,1)$$$$2(AB)^{-1}=\operatorname{diag}(\tfrac13,2,2,2),\ \det=\tfrac13\cdot8=\tfrac83$$`,
            say: "A B là ma trận chéo sáu, một, một, một. Nghịch đảo là ma trận chéo một phần sáu, một, một, một. Nhân với hai được ma trận chéo một phần ba, hai, hai, hai. Định thức là một phần ba nhân hai mũ ba, bằng tám phần ba. Khớp đáp số thứ ba. Cách này đóng vai kiểm tra trong một phút." }
        ]},
        { title: "Bác bỏ mệnh đề bằng phản ví dụ (Bài 4)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (Bài 4)</span>Đúng hay sai: a) $\det(A+B)=\det A+\det B$. b) $AB=AC$ ⇒ $B=C$ (không cho $\det A\neq0$).</div>`,
            say: "Phần mở rộng của dạng, bài bốn của giáo trình: đúng hay sai về các mệnh đề định thức. Em hãy dừng video và thử với hai mệnh đề. Mệnh đề a: định thức của A cộng B bằng định thức A cộng định thức B. Mệnh đề b: nếu A B bằng A C thì B bằng C, lần này bỏ điều kiện định thức A khác không. Gợi ý: tìm phản ví dụ nhỏ bằng ma trận chéo cấp hai.", wait: 90 },
          { html: R`<div class="callout"><b>a) Sai.</b> $A=B=I_2$:<br>$\det(A+B)=\det\begin{pmatrix}2&0\\0&2\end{pmatrix}=4$, còn $\det A+\det B=1+1=2$.</div>`,
            say: "Mệnh đề a sai, phản ví dụ rất nhỏ. Lấy A và B đều là ma trận đơn vị cấp hai. Tổng là ma trận chéo hai, hai, có định thức bốn. Trong khi định thức A cộng định thức B bằng một cộng một bằng hai. Bốn khác hai, mệnh đề bị bác bỏ. Chỉ một phản ví dụ là đủ." },
          { html: R`<div class="callout"><b>b) Sai</b> nếu bỏ $\det A\neq0$. $A=\operatorname{diag}(1,0)$, $B=\operatorname{diag}(1,1)$, $C=\operatorname{diag}(1,2)$:<br>$AB=AC=\operatorname{diag}(1,0)$ nhưng $B\neq C$.</div>`,
            say: "Mệnh đề b, khi bỏ điều kiện định thức khác không thì sai. Lấy A là ma trận chéo một, không, có định thức không. B là chéo một, một, và C là chéo một, hai. Nhân A với B ra ma trận chéo một, không. Nhân A với C cũng ra ma trận chéo một, không. Nhưng B khác C. Còn khi định thức A khác không thì A khả nghịch, nhân trái hai vế với A nghịch đảo ra B bằng C, đó là lý do đề có điều kiện." },
          { html: R`<div class="box warn"><span class="lbl">Cách bác bỏ nhanh</span>Thử theo thứ tự: $I_2$ → $\operatorname{diag}(1,0)$ → $\operatorname{diag}(a,b)$ → ma trận $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$. Mệnh đề <b>đúng</b> thì phải chứng minh bằng công thức, không dùng ví dụ.</div>`,
            say: "Quy trình bác bỏ mệnh đề. Thử lần lượt các ma trận nhỏ: ma trận đơn vị cấp hai, rồi ma trận chéo có số không, rồi ma trận chéo tổng quát. Nếu ví dụ nào cho kết quả trái với mệnh đề thì kết luận sai. Nhưng nhớ: nếu mọi ví dụ đều thỏa, vẫn chưa kết luận đúng được. Mệnh đề đúng bắt buộc phải chứng minh bằng công thức." }
        ]},
        { title: "Cùng khuôn: Bài 5 và bài bổ sung x8", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bài 5 — đề in thiếu dấu mũ</span>Đề in "$\det(\lambda A)=\lambda n\det A$": thiếu mũ. Đúng là $\lambda^n\det A$. Thử $A=I_2$, $\lambda=3$: $\det(3I_2)=9$, còn $\lambda n=6$.</div>`,
            say: "Một lưu ý quan trọng về bài năm. Đề bài in công thức định thức của lambda A bằng lambda n nhân định thức, nghĩa là thiếu dấu mũ. Công thức đúng là lambda mũ n. Em kiểm bằng ma trận đơn vị cấp hai với lambda bằng ba: định thức của ba I hai bằng chín, còn lambda nhân n bằng sáu. Hai số khác nhau, nên khi làm bài phải chứng minh lambda mũ n." },
          { html: R`<div class="box sum"><span class="lbl">Bài x8 — cùng khuôn</span>Ma trận phản đối xứng $\,{}^tA=-A$, cấp $n$ lẻ: lấy $\det$ hai vế, dùng $\det{}^tA=\det A$ và $\det(-A)=(-1)^n\det A$ ⇒ $\det A=0$. Xem video riêng của bài x8.</div>`,
            say: "Bài bổ sung x tám cũng cùng khuôn. Cho ma trận phản đối xứng, tức chuyển vị của A bằng âm A, cấp n lẻ, chứng minh định thức bằng không. Ta lấy định thức hai vế, dùng định thức chuyển vị bằng định thức, và định thức của âm A bằng âm một mũ n nhân định thức A. Chính là công thức lambda mũ n với lambda bằng âm một. Video riêng của bài x tám sẽ làm chi tiết." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Bốn công thức</td><td>Ch. V §2.1–2.3</td><td>≈ 2 phút</td><td>luôn dùng để trình bày</td></tr><tr><td>2. $\lambda A=(\lambda I)A$</td><td>Ch. V §2.3, 1.5b</td><td>≈ 1 phút</td><td>để hiểu $\lambda^n$</td></tr><tr><td>3. Ma trận chéo</td><td>Ch. V 1.5b</td><td>≈ 1 phút</td><td>kiểm đáp số, phản ví dụ</td></tr></table>`,
            say: "Bảng so sánh. Cách một, bốn công thức của chương năm mục hai chấm một đến hai chấm ba, khoảng hai phút cho cả ba câu, và là cách duy nhất có thể trình bày trong bài làm vì nó là chứng minh tổng quát. Cách hai khoảng một phút, giúp hiểu lambda mũ n. Cách ba khoảng một phút, dùng để kiểm đáp số và là công cụ bác bỏ mệnh đề." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> để trình bày (mỗi câu một dòng). <b>Cách 3</b> để kiểm trong 1 phút nếu nghi ngờ $\lambda^n$, và để bác bỏ mệnh đề sai bằng phản ví dụ ($I_2$, ma trận chéo).</div>`,
            say: "Cho ví dụ này, trình bày bằng cách một, mỗi câu một dòng. Nếu còn nghi ngờ chỗ lambda mũ n thì kiểm bằng cách ba trong một phút. Và khi đề cho mệnh đề cần xét đúng sai, cách ba cho phản ví dụ nhanh nhất." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Đọc cấp $n$. ② $\lambda X\to\lambda^n$; $XY\to$ nhân; $X^{-1}\to\frac1{\det}$; $\,{}^tX\to$ giữ. ③ Mệnh đề: <b>đúng</b> ⇒ chứng minh bằng $\det$; <b>sai</b> ⇒ phản ví dụ nhỏ. ④ $\det(A+B)$: nghĩ ngay "sai".</div>`,
            say: "Quy tắc chung cho dạng bốn. Một: đọc cấp n. Hai: dịch từng phép sang công thức theo bảng bốn dòng. Ba: với mệnh đề, nếu đúng thì chứng minh bằng định thức, nếu sai thì tìm phản ví dụ nhỏ. Bốn: gặp định thức của tổng thì nghĩ ngay là sai, vì không có công thức. Bốn quy tắc này đủ cho mọi bài của dạng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — $\det(3A)\neq3\det A$</span>$\det(3A)=3^{4}\det A$ khi $n=4$. Luôn hỏi "cấp mấy?". Thử $A=I$: $\det(3I_4)=81$, không phải $3$.</div>`,
            say: "Bẫy thứ nhất, lỗi số một của dạng này: viết định thức ba A bằng ba nhân định thức A. Phải là ba mũ n. Cách thử mười giây: lấy A là ma trận đơn vị cấp bốn, ba I bốn có định thức tám mươi mốt, không phải ba. Em luôn tự hỏi cấp mấy rồi mới viết số mũ." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo — định thức là số, giao hoán</span>$\det(AXA^{-1})=\det A\cdot\det X\cdot\frac1{\det A}=\det X$ dù $AX\neq XA$. Câu 2: $\det(AB^2A^{-1})=\det B^2=9$ <b>nhìn ra ngay</b>, không cần $\det A$.</div>`,
            say: "Mẹo nhìn nhanh thứ hai. Dù các ma trận không giao hoán, định thức là các con số nên giao hoán. Vì vậy định thức của A X A nghịch đảo luôn bằng định thức của X, vì định thức A và định thức A nghịch đảo triệt tiêu nhau. Ở câu hai, X là B bình phương, định thức là chín. Em nhìn ra ngay mà không cần dùng định thức A bằng hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — vị trí của số nhân</span>$\det\big(2(AB)^{-1}\big)=2^4\cdot\frac16=\frac83$. Nhưng $\det\big((2AB)^{-1}\big)=\frac1{2^4\cdot6}=\frac1{96}$. Đọc kỹ ngoặc.</div>`,
            say: "Bẫy thứ hai, vị trí của số nhân. Hai nhân nghịch đảo của A B cho tám phần ba. Nhưng nghịch đảo của hai A B thì số hai nằm trong nghịch đảo, định thức là một chia cho mười sáu nhân sáu, bằng một phần chín mươi sáu. Hai biểu thức khác hẳn nhau, em đọc kỹ ngoặc." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>Có nghịch đảo ⇒ đáp số có mẫu $\det$; không nghịch đảo thì là số nguyên (khi $\det A,\det B$ nguyên). Câu 1 và 2 nguyên, câu 3 phải là phân số: $\frac83$ ✔.</div>`,
            say: "Mẹo thử lại mười lăm giây về dạng của đáp số. Biểu thức có nghịch đảo thì đáp số có mẫu số là định thức. Không có nghịch đảo, mà định thức A và B nguyên, thì đáp số phải nguyên. Câu một và câu hai ra nguyên, một trăm sáu mươi hai và chín. Câu ba có nghịch đảo nên là phân số, tám phần ba. Nếu em ra số nguyên ở câu ba thì đã quên nghịch đảo." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — tổng và điều kiện khả nghịch</span>$\det(A+B)$ không có công thức. $\det A^{-1}=\frac1{\det A}$ chỉ khi $\det A\neq0$; còn $(AB)^{-1}=B^{-1}A^{-1}$ (<b>đảo thứ tự</b>) nhưng $\det$ thì không phụ thuộc thứ tự.</div>`,
            say: "Bẫy thứ ba. Một: không có công thức cho định thức của tổng, đừng tự chế. Hai: công thức một chia định thức chỉ dùng khi định thức khác không, tức khi ma trận khả nghịch. Ba: nghịch đảo của tích A B bằng B nghịch đảo nhân A nghịch đảo, thứ tự bị đảo. Nhưng với định thức thì thứ tự không quan trọng, nên ở dạng này em không phải lo chuyện đó." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 4", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\det3A=3^4\cdot2=162$ &nbsp;·&nbsp; $\det AB^2A^{-1}=2\cdot9\cdot\tfrac12=9$ &nbsp;·&nbsp; $\det\big(2(AB)^{-1}\big)=2^4\cdot\tfrac16=\tfrac83$</div>`,
            say: "Tóm tắt dạng bốn qua ví dụ mẫu. Định thức của ba A bằng ba mũ bốn nhân hai, bằng một trăm sáu mươi hai. Định thức của A B bình phương A nghịch đảo bằng hai nhân chín nhân một phần hai, bằng chín. Định thức của hai nhân nghịch đảo của A B bằng hai mũ bốn nhân một phần sáu, bằng tám phần ba." },
          { html: R`<div class="callout">🎯 Đề thi: bốn công thức $\det(AB)$, $\det A^{-1}$, $\det{}^tA$, $\det(\lambda A)=\lambda^n\det A$. Mệnh đề đúng: chứng minh bằng $\det$. Mệnh đề sai: phản ví dụ $I_2$, ma trận chéo. Kiểm bằng ma trận chéo.</div>`,
            say: "Chiến lược thi. Thuộc bốn công thức, nhớ lambda mũ n với n là cấp. Mệnh đề đúng thì chứng minh bằng định thức, mệnh đề sai thì cho phản ví dụ nhỏ như ma trận đơn vị cấp hai hoặc ma trận chéo. Kiểm bằng ma trận chéo nếu còn thời gian. Nhớ rằng bài năm in thiếu dấu mũ, và bài x tám có cùng khuôn lấy định thức hai vế." }
        ]}
      ]}
    ]
  };
})();
