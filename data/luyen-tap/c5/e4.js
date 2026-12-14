/* Video giải bài — Chương 5, e4: Bài 4 — Giáo trình (đúng/sai a–d về định thức, ma trận khả nghịch) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e4"] = {
    id: "g-e4", title: "Bài 4 — Bốn phát biểu đúng hay sai về định thức và ma trận khả nghịch", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 4 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A,B,C$ là các ma trận vuông cùng cấp. Các phát biểu sau đúng hay sai:<br>a) $\det(A+B)=\det A+\det B$.<br>b) Nếu $AB=AC$ và $\det A\neq0$ thì $B=C$.<br>c) Nếu tồn tại $k\in\mathbf N$ sao cho $A^k=O$ thì $\det A=0$.<br>d) Nếu $AB=I$ thì $BA=I$.</div>`,
            say: "Chào em. Đây là video giải bài bốn của giáo trình, gồm bốn phát biểu đúng hay sai. A, B, C là các ma trận vuông cùng cấp. Ý a: định thức của A cộng B bằng định thức của A cộng định thức của B. Ý b: nếu A B bằng A C và định thức của A khác không thì B bằng C. Ý c: nếu A mũ k bằng ma trận không với một số tự nhiên k nào đó thì định thức của A bằng không. Ý d: nếu A B bằng ma trận đơn vị thì B A cũng bằng ma trận đơn vị." },
          { html: R`<div class="chips"><span class="chip c1">a) có phép <b>cộng</b> trong $\det$</span><span class="chip c2">b) $AB=AC$, $\det A\neq0$</span><span class="chip c3">c) $A^k=O$</span><span class="chip c4">d) $AB=I$</span></div><div class="callout">Phát biểu <b>sai</b>: chỉ cần <b>một</b> phản ví dụ bằng số. Phát biểu <b>đúng</b>: phải chứng minh. Đáp số: a) sai; b), c), d) đúng.</div>`,
            say: "Thầy gạch chân. Mỗi ý là một phát biểu tổng quát, đúng với mọi ma trận vuông. Nếu phát biểu sai, ta chỉ cần đưa ra một phản ví dụ bằng số cụ thể. Nếu đúng, phải chứng minh cho mọi ma trận. Đáp số để em đối chiếu: ý a sai, ba ý b, c, d đều đúng. Điều kiện định thức của A khác không ở ý b là chìa khóa, và ma trận vuông ở ý d cũng vậy." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 và các cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 4 — mệnh đề đúng/sai về $\det$</span>Quy về hai công cụ: (i) $\det(XY)=\det X\det Y$; (ii) $\det A\neq0\iff A$ khả nghịch. Phát biểu sai ⇒ phản ví dụ nhỏ ($I_2$, ma trận chéo…).</div>`,
            say: "Nhận diện. Đây là dạng bốn: các phát biểu đúng hay sai về định thức và ma trận. Hai công cụ chính là định thức của tích bằng tích các định thức, và định thức khác không khi và chỉ khi ma trận khả nghịch. Phát biểu nào sai thì dùng phản ví dụ bằng ma trận cỡ hai nhân hai đơn giản, như ma trận đơn vị hay ma trận chéo." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: dùng $\det$ — Ch. V §2.3, §4.1</span><span class="chip c2">Cách 2: không dùng $\det$ — Ch. II, Ch. IV</span><span class="chip c3">Cách 3: phản ví dụ khác cho a)</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: dùng định thức của chương năm, mỗi ý chỉ hai đến ba dòng. Cách hai: không dùng định thức, dùng ma trận nghịch đảo của chương hai và đơn ánh song ánh của chương bốn, cho các ý b, c, d. Cách ba: một phản ví dụ khác cho ý a, để thấy nhiều phản ví dụ đều được, miễn là tính đúng. Thầy sẽ giải ý a trước, rồi lần lượt các ý b, c, d." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho các cách", scenes: [
        { title: "Chương V: định thức, tích và khả nghịch", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V, Mệnh đề 2.3</span>(i) $\det(XY)=\det X\cdot\det Y$; do đó $\det(A^k)=(\det A)^k$.<br>(ii) $\det(A^{-1})=\dfrac1{\det A}$.<br>$\det$ <b>không</b> cộng tính: nói chung $\det(A+B)\neq\det A+\det B$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mệnh đề hai chấm ba. Phần i: định thức của tích bằng tích các định thức, nên định thức của A mũ k bằng định thức của A mũ k. Phần ii: định thức của nghịch đảo bằng nghịch đảo của định thức. Điều cần nhớ: định thức không cộng tính, nghĩa là nói chung định thức của A cộng B khác định thức của A cộng định thức của B." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1, Mệnh đề 4.1</span>$A$ vuông. $A$ khả nghịch $\iff\det A\neq0$. Khi đó có $A^{-1}$ với $AA^{-1}=A^{-1}A=I$.</div>`,
            say: "Lý thuyết thứ hai, chương năm, mục bốn chấm một, mệnh đề bốn chấm một. Ma trận vuông A khả nghịch khi và chỉ khi định thức của A khác không. Khi đó có ma trận nghịch đảo, và A nhân A nghịch đảo, cũng như A nghịch đảo nhân A, đều bằng ma trận đơn vị. Đây là cầu nối giữa tính chất định thức và tính chất khả nghịch." }
        ]},
        { title: "Chương II và IV cho Cách 2", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II</span>Tích hai ma trận khả nghịch khả nghịch: $(XY)^{-1}=Y^{-1}X^{-1}$. Ma trận $O$ <b>không</b> khả nghịch ($OX=O\neq I$). Có thể nhân hai vế của một đẳng thức ma trận với cùng một ma trận <b>ở cùng một phía</b>.</div>`,
            say: "Lý thuyết thứ ba, chương hai, cho cách hai. Tích hai ma trận khả nghịch cũng khả nghịch, nghịch đảo là tích nghịch đảo theo thứ tự đảo ngược. Ma trận không không khả nghịch, vì ma trận không nhân với bất kỳ ma trận nào cũng ra ma trận không, không bao giờ ra ma trận đơn vị. Và ta nhân cả hai vế của một đẳng thức ma trận với cùng một ma trận, nhưng phải cùng một phía." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV — đơn ánh, song ánh</span>$f:K^n\to K^n$ tuyến tính: $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=n$. Nên <b>đơn ánh</b> ($\operatorname{Ker}f=0$) ⇒ $\dim\operatorname{Im}f=n$ ⇒ <b>toàn ánh</b>, tức <b>song ánh</b> ⇒ ma trận của $f$ khả nghịch.</div>`,
            say: "Lý thuyết thứ tư, chương bốn, định lý số chiều. Với ánh xạ tuyến tính f từ K n vào chính nó, số chiều của hạt nhân cộng số chiều của ảnh bằng n. Nếu f đơn ánh thì hạt nhân chỉ có vectơ không, nên số chiều của ảnh bằng n, tức ảnh là cả K n, f toàn ánh. Vậy đơn ánh kéo theo song ánh, và ma trận của f khả nghịch. Điều này chỉ đúng khi không gian nguồn và đích có cùng số chiều, tức ma trận vuông." }
        ]}
      ]},

      /* ================= Ý a) ================= */
      { sec: "Ý a) — Cách 1 (phản ví dụ)", title: "Phát biểu sai: đưa một phản ví dụ bằng số", scenes: [
        { title: "Ý a) với A = B = I₂", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Phát biểu “$\det(A+B)=\det A+\det B$” có vẻ đẹp nhưng nghi ngờ vì có phép <b>cộng</b>. Thử $A=B=I_2$.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này. Phát biểu có phép cộng bên trong định thức, và định thức không cộng tính, nên ta nghi ngờ phát biểu sai. Em thử bằng A và B đều là ma trận đơn vị cấp hai, tính hai vế và so sánh.", wait: 60 },
          { html: R`$$A=B=I_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}\ \Rightarrow\ \det A=\det B=1$$<div class="callout">Vế phải: $\det A+\det B=1+1=2$.</div>`,
            say: "Bước một, tính vế phải. A và B đều là ma trận đơn vị cấp hai. Định thức của ma trận đơn vị bằng một, theo tích đường chéo một nhân một. Vậy định thức của A bằng một, định thức của B bằng một, và vế phải là một cộng một bằng hai." },
          { html: R`$$A+B=\begin{pmatrix}2&0\\0&2\end{pmatrix},\qquad \det(A+B)=2\cdot2=4$$`,
            say: "Bước hai, tính vế trái. A cộng B là ma trận hai, không, không, hai, vì cộng từng phần tử: một cộng một bằng hai, các phần tử không giữ nguyên không. Định thức của ma trận chéo này bằng tích đường chéo, hai nhân hai bằng bốn." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý a)</span>$\det(A+B)=4\neq2=\det A+\det B$ ⇒ phát biểu <b>SAI</b>.</div>`,
            say: "Bước ba, so sánh. Vế trái bằng bốn, vế phải bằng hai, bốn khác hai. Vậy phát biểu ở ý a sai. Chỉ cần một phản ví dụ này là đủ để bác bỏ phát biểu tổng quát. Em nên chọn ma trận đơn vị vì tính nhanh và không nhầm." }
        ]}
      ]},

      /* ================= Ý b) ================= */
      { sec: "Ý b) — Cách 1 (dùng định thức)", title: "det A ≠ 0 ⇒ A khả nghịch ⇒ nhân trái A⁻¹", scenes: [
        { title: "Ý b) bằng Mệnh đề 4.1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Từ $\det A\neq0$ suy ra điều gì về $A$? Rồi nhân hai vế của $AB=AC$ với ma trận thích hợp, ở bên nào?</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này. Từ định thức của A khác không, em suy ra điều gì về A? Rồi dùng điều đó để nhân hai vế của đẳng thức A B bằng A C với một ma trận thích hợp. Chú ý nhân ở bên trái hay bên phải.", wait: 60 },
          { html: R`<div class="callout">$\det A\neq0$ ⇒ $A$ <b>khả nghịch</b> (Mệnh đề 4.1) ⇒ tồn tại $A^{-1}$ với $A^{-1}A=I$.</div>`,
            say: "Bước một. Theo mệnh đề bốn chấm một của chương năm, định thức của A khác không thì A khả nghịch. Vậy tồn tại ma trận A nghịch đảo thỏa A nghịch đảo nhân A bằng ma trận đơn vị. Đây là điều kiện để ta có thể rút A ở hai vế." },
          { html: R`$$AB=AC\ \Rightarrow\ A^{-1}(AB)=A^{-1}(AC)$$<div class="callout">Nhân <b>bên trái</b> cả hai vế với $A^{-1}$ (vì $A$ đứng bên trái $B$, $C$).</div>`,
            say: "Bước hai. Từ A B bằng A C, nhân bên trái cả hai vế với A nghịch đảo. Phải nhân bên trái, vì A đứng bên trái B và bên trái C. Ta được A nghịch đảo nhân A B bằng A nghịch đảo nhân A C." },
          { html: R`$$(A^{-1}A)B=(A^{-1}A)C\ \Rightarrow\ IB=IC\ \Rightarrow\ B=C$$`,
            say: "Bước ba, dùng tính kết hợp để nhóm A nghịch đảo với A. A nghịch đảo nhân A bằng ma trận đơn vị. Ma trận đơn vị nhân B bằng B, ma trận đơn vị nhân C bằng C. Vậy B bằng C." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b)</span>Phát biểu <b>ĐÚNG</b>: $\det A\neq0$ cho phép “rút gọn” $A$ ở bên trái.</div>`,
            say: "Kết luận ý b: phát biểu đúng. Điều kiện định thức của A khác không là điều kiện cần thiết để rút gọn A. Nếu định thức của A bằng không thì ta không rút gọn được, em sẽ thấy phản ví dụ ở phần mẹo." }
        ]}
      ]},

      /* ================= Ý c) ================= */
      { sec: "Ý c) — Cách 1 (dùng định thức)", title: "Lấy det hai vế A^k = O", scenes: [
        { title: "Ý c) bằng det(A^k) = (det A)^k", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Lấy định thức hai vế của $A^k=O$. Dùng $\det(A^k)=(\det A)^k$. Từ $(\det A)^k=0$ suy ra gì?</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này. Lấy định thức cả hai vế của đẳng thức A mũ k bằng ma trận không. Dùng định thức của A mũ k bằng định thức của A mũ k. Rồi từ một số mũ k bằng không, em kết luận gì về chính số đó.", wait: 60 },
          { html: R`$$A^k=O\ \Rightarrow\ \det(A^k)=\det O=0$$`,
            say: "Bước một, lấy định thức hai vế. Vế phải, định thức của ma trận không bằng không, vì ma trận không có một cột toàn số không. Vế trái là định thức của A mũ k." },
          { html: R`$$\det(A^k)=\det\underbrace{(A\cdots A)}_{k\text{ thừa số}}=(\det A)^k$$<div class="callout">Mệnh đề 2.3(i), áp dụng $k$ lần.</div>`,
            say: "Bước hai, A mũ k là tích của k thừa số A. Theo mệnh đề hai chấm ba phần i, định thức của tích bằng tích các định thức, nên định thức của A mũ k bằng định thức của A, nhân với chính nó k lần, tức định thức của A mũ k." },
          { html: R`$$(\det A)^k=0\ \Rightarrow\ \det A=0$$<div class="callout">Trường $K$ không có ước của 0: tích các số khác 0 thì khác 0.</div>`,
            say: "Bước ba. Vậy lũy thừa bậc k của định thức của A bằng không. Trong một trường, tích các số khác không thì khác không, nên một số mà lũy thừa k bằng không thì chính số đó phải bằng không. Vậy định thức của A bằng không. Kết luận ý c: phát biểu đúng." }
        ]}
      ]},

      /* ================= Ý d) ================= */
      { sec: "Ý d) — Cách 1 (dùng định thức)", title: "AB = I ⇒ det A ≠ 0 ⇒ B = A⁻¹ ⇒ BA = I", scenes: [
        { title: "Ý d) bằng định thức rồi nghịch đảo", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý d)</span>Lấy định thức của $AB=I$ để biết $A$ khả nghịch; rồi tìm $B$ theo $A^{-1}$.</div>`,
            say: "Ý d, cách một. Em hãy dừng video và thử làm theo cách này. Lấy định thức của A B bằng ma trận đơn vị để biết A có khả nghịch không. Rồi dùng A nghịch đảo để tìm B, và suy ra B A.", wait: 60 },
          { html: R`$$AB=I\ \Rightarrow\ \det A\cdot\det B=\det I=1$$<div class="callout">⇒ $\det A\neq0$ (nếu $\det A=0$ thì tích bằng $0\neq1$).</div>`,
            say: "Bước một, lấy định thức hai vế của A B bằng ma trận đơn vị. Vế trái là định thức của A nhân định thức của B, vế phải là định thức của ma trận đơn vị, bằng một. Tích hai số bằng một thì không số nào bằng không, nên định thức của A khác không." },
          { html: R`<div class="callout">$\det A\neq0$ ⇒ $A$ khả nghịch (Mệnh đề 4.1). Nhân trái $AB=I$ với $A^{-1}$:</div>$$A^{-1}(AB)=A^{-1}I\ \Rightarrow\ B=A^{-1}$$`,
            say: "Bước hai. Định thức của A khác không nên A khả nghịch. Nhân bên trái cả hai vế của A B bằng ma trận đơn vị với A nghịch đảo: vế trái là A nghịch đảo nhân A B bằng B, vế phải là A nghịch đảo nhân ma trận đơn vị bằng A nghịch đảo. Vậy B bằng A nghịch đảo." },
          { html: R`$$BA=A^{-1}A=I$$<div class="box sum"><span class="lbl">Kết luận ý d)</span>Phát biểu <b>ĐÚNG</b>: với ma trận <b>vuông</b>, nghịch đảo một phía đã là hai phía.</div>`,
            say: "Bước ba, B A bằng A nghịch đảo nhân A, bằng ma trận đơn vị theo định nghĩa của ma trận nghịch đảo. Kết luận ý d: phát biểu đúng. Ý nghĩa: với ma trận vuông, chỉ cần có nghịch đảo một phía là đã có nghịch đảo hai phía. Điều này chỉ đúng cho ma trận vuông." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Không dùng định thức", title: "Nghịch đảo (Ch. II) và đơn ánh – song ánh (Ch. IV) cho ý b, c, d", scenes: [
        { title: "Ý b) bằng đơn ánh", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Viết $A(B-C)=O$. Xét từng cột của $B-C$. Vì sao mỗi cột phải bằng 0?</div>`,
            say: "Cách hai, không dùng định thức để chứng minh. Ý b, em hãy dừng video và thử: chuyển A B bằng A C thành A nhân B trừ C bằng ma trận không, rồi xét từng cột của B trừ C. Vì sao mỗi cột đều phải bằng không? Gợi ý: nhớ ánh xạ x thành A x đơn ánh khi A khả nghịch.", wait: 90 },
          { html: R`$$AB=AC\ \Rightarrow\ A(B-C)=O$$<div class="callout">Giả thiết $\det A\neq0$ chỉ để biết $A$ khả nghịch ⇒ $x\mapsto Ax$ đơn ánh (Ch. IV).</div>`,
            say: "Bước một, chuyển vế ta có A nhân B trừ C bằng ma trận không. Giả thiết định thức của A khác không ở đây chỉ để cho ta biết A khả nghịch, và A khả nghịch thì ánh xạ x thành A x là đơn ánh: A x bằng không chỉ khi x bằng không. Phần chứng minh còn lại không dùng định thức." },
          { html: R`<div class="callout">Mỗi cột $x$ của $B-C$ thỏa $Ax=0$ ⇒ $x=0$ ⇒ mọi cột của $B-C$ bằng 0 ⇒ $B-C=O$ ⇒ $B=C$.</div>`,
            say: "Bước hai. Cột thứ j của A nhân B trừ C bằng A nhân cột thứ j của B trừ C, và bằng không. Vì A x bằng không chỉ khi x bằng không, nên cột thứ j của B trừ C bằng không, với mọi j. Vậy B trừ C bằng ma trận không, tức B bằng C. Ý b cũng cho kết quả đúng." }
        ]},
        { title: "Ý c) bằng phản chứng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Giả sử $A$ khả nghịch. Có thể có $A^k=O$ không?</div>`,
            say: "Ý c, cách hai. Em hãy dừng video và thử làm theo cách này. Giả sử A khả nghịch, rồi xét xem A mũ k có thể bằng ma trận không hay không. Gợi ý: tích của các ma trận khả nghịch có khả nghịch không, và ma trận không có khả nghịch không.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $A$ khả nghịch. Khi đó $A^k$ khả nghịch với nghịch đảo $(A^{-1})^k$.</span></div><div class="step"><b class="n">2</b><span>$O$ không khả nghịch ($OX=O\neq I$) nên $A^k\neq O$.</span></div>`,
            say: "Bước một. Giả sử A khả nghịch. Tích k thừa số A khả nghịch với nghịch đảo là tích k thừa số A nghịch đảo, nên A mũ k khả nghịch. Bước hai. Ma trận không không khả nghịch, vì ma trận không nhân với mọi ma trận X đều ra ma trận không, không ra ma trận đơn vị. Vậy A mũ k khác ma trận không, mâu thuẫn với giả thiết A mũ k bằng ma trận không." },
          { html: R`<div class="callout">Mâu thuẫn ⇒ $A$ <b>không</b> khả nghịch ⇒ $\det A=0$ (Mệnh đề 4.1 — chỉ ở bước cuối này dùng $\det$).</div>`,
            say: "Bước ba. Vậy A không khả nghịch. Theo mệnh đề bốn chấm một của chương năm, ma trận vuông không khả nghịch thì định thức bằng không. Chỉ ở bước cuối này ta nhắc đến định thức, vì đề hỏi về định thức. Phần chứng minh A không khả nghịch hoàn toàn dùng nhân ma trận ở chương hai." }
        ]},
        { title: "Ý d) bằng đơn ánh ⇒ song ánh", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý d)</span>Chứng minh $x\mapsto Bx$ đơn ánh, rồi dùng định lý số chiều để suy ra $B$ khả nghịch.</div>`,
            say: "Ý d, cách hai. Em hãy dừng video và thử làm theo cách này. Chứng minh ánh xạ x thành B x là đơn ánh bằng cách cho B x bằng không rồi suy ra x bằng không. Sau đó dùng định lý số chiều của chương bốn để kết luận B khả nghịch.", wait: 90 },
          { html: R`<div class="callout">Giả sử $Bx=0$. Khi đó $x=Ix=(AB)x=A(Bx)=A\cdot0=0$.</div><div class="callout">⇒ $\operatorname{Ker}L_B=0$ ⇒ $L_B:K^n\to K^n$ <b>đơn ánh</b>.</div>`,
            say: "Bước một. Giả sử B x bằng không. Viết x bằng ma trận đơn vị nhân x, mà ma trận đơn vị bằng A B, nên x bằng A B x, nhóm lại bằng A nhân B x, bằng A nhân không, bằng không. Vậy hạt nhân của ánh xạ x thành B x chỉ có vectơ không, nên ánh xạ này đơn ánh." },
          { html: R`<div class="callout">Ch. IV: $\dim\operatorname{Ker}+\dim\operatorname{Im}=n$ ⇒ $\dim\operatorname{Im}=n$ ⇒ $L_B$ toàn ánh ⇒ <b>song ánh</b> ⇒ $B$ khả nghịch.</div>`,
            say: "Bước hai. Ánh xạ này đi từ K n vào K n, theo định lý số chiều số chiều hạt nhân cộng số chiều ảnh bằng n. Hạt nhân có số chiều không nên ảnh có số chiều n, tức ảnh là cả K n. Vậy ánh xạ toàn ánh, do đó song ánh, và ma trận B khả nghịch. Chỗ này ta dùng B là ma trận vuông, để nguồn và đích cùng số chiều." },
          { html: R`$$AB=I\ \Rightarrow\ (AB)B^{-1}=B^{-1}\ \Rightarrow\ A=B^{-1}\ \Rightarrow\ BA=BB^{-1}=I$$`,
            say: "Bước ba. Có B khả nghịch, nhân bên phải cả hai vế của A B bằng ma trận đơn vị với B nghịch đảo: vế trái là A B B nghịch đảo bằng A, vế phải là B nghịch đảo. Vậy A bằng B nghịch đảo. Do đó B A bằng B nhân B nghịch đảo, bằng ma trận đơn vị. Ý d đúng, giống cách một nhưng không dùng định thức. Cách hai dài hơn cách một khoảng gấp đôi." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Phản ví dụ khác cho ý a)", title: "Nhiều phản ví dụ đều được (≈ 30 giây)", scenes: [
        { title: "Ý a) với hai ma trận chéo", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Tìm phản ví dụ mà $\det A+\det B=0$ nhưng $\det(A+B)\neq0$.</div>`,
            say: "Cách ba cho ý a. Em hãy dừng video và thử làm theo cách này: tìm hai ma trận mà tổng hai định thức bằng không nhưng định thức của tổng khác không. Gợi ý: hai ma trận suy biến, nhưng cộng lại thì khả nghịch.", wait: 60 },
          { html: R`$$A=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$$<div class="callout">$\det A=1\cdot0=0$, $\ \det B=0\cdot1=0$ ⇒ $\det A+\det B=0$.</div>`,
            say: "Chọn A là ma trận chéo một, không, và B là ma trận chéo không, một. Định thức của A bằng một nhân không bằng không. Định thức của B bằng không nhân một bằng không. Vậy tổng hai định thức bằng không." },
          { html: R`$$A+B=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2,\qquad \det(A+B)=1\neq0$$<div class="box sum"><span class="lbl">Kết luận</span>Phát biểu a) <b>SAI</b> — hai phản ví dụ cùng đến một kết luận.</div>`,
            say: "Cộng hai ma trận, ta được ma trận đơn vị cấp hai, định thức bằng một. Vậy định thức của A cộng B bằng một, khác không, trong khi tổng hai định thức bằng không. Phát biểu a sai, cùng kết luận với phản ví dụ ở cách một. Cách ba mất khoảng ba mươi giây, nhưng cách một với ma trận đơn vị còn dễ nghĩ ra hơn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Dùng $\det$</td><td>Ch. V §2.3, §4.1</td><td>≈ 4 phút</td><td>mặc định, 2–3 dòng/ý</td></tr><tr><td>2. Không dùng $\det$</td><td>Ch. II, Ch. IV</td><td>≈ 5 phút</td><td>đề cấm $\det$, hoặc hiểu sâu</td></tr><tr><td>3. Phản ví dụ khác</td><td>Ch. V ví dụ 1.5a</td><td>≈ 30 giây</td><td>kiểm ý a)</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng định thức của chương năm, khoảng bốn phút cho cả bốn ý, mỗi ý hai đến ba dòng. Cách hai không dùng định thức mà dùng nghịch đảo của chương hai và đơn ánh song ánh của chương bốn, khoảng năm phút. Cách ba chỉ là một phản ví dụ khác cho ý a, khoảng ba mươi giây." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> — mỗi ý 2–3 dòng. Ý “sai” chỉ cần <b>một</b> phản ví dụ bằng số cụ thể ($I_2$ là nhanh nhất). Cách 2 chỉ để hiểu sâu hoặc khi đề cấm dùng định thức.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách một. Ý a dùng phản ví dụ ma trận đơn vị cấp hai. Ý b rút A ở bên trái nhờ A khả nghịch. Ý c lấy định thức hai vế. Ý d lấy định thức để biết A khả nghịch rồi suy ra B A. Mỗi ý chỉ hai đến ba dòng. Cách hai hay về mặt hiểu biết nhưng dài hơn, em chỉ dùng khi đề cấm định thức." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Có phép <b>cộng</b> trong $\det$ ⇒ nghi sai, thử $I_2$. ② Có “$\det A\neq0$” ⇒ đổi sang “$A$ khả nghịch”, rút $A$. ③ Có lũy thừa ⇒ $(\det A)^k$. ④ Ý sai: <b>một</b> phản ví dụ số; ý đúng: chứng minh tổng quát.</div>`,
            say: "Quy tắc chung cho các bài đúng sai về định thức. Một: thấy phép cộng bên trong định thức thì nghi ngờ sai và thử ma trận đơn vị. Hai: thấy định thức khác không thì đổi sang A khả nghịch và rút A ở đúng bên. Ba: có lũy thừa thì dùng định thức của A mũ k bằng định thức của A mũ k. Bốn: ý sai thì chỉ một phản ví dụ bằng số, ý đúng thì phải chứng minh cho mọi ma trận." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>$\det$ <b>nhân tính</b> ($\det AB=\det A\det B$) nhưng <b>không cộng tính</b>. Thấy $\det(A+B)$ ⇒ nghĩ ngay đến “sai”; thấy $\det(AB)$, $\det(A^k)$ ⇒ thường là “đúng”.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Định thức nhân tính nhưng không cộng tính. Thấy định thức của A cộng B trong một phát biểu, em nghĩ ngay đến sai và đi tìm phản ví dụ. Thấy định thức của tích hay lũy thừa thì thường đúng. Mẹo này đúng cho phần lớn các câu đúng sai về định thức." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy ý b) — bỏ giả thiết thì sai</span>Nếu $\det A=0$ thì không rút gọn được. Ví dụ $A=\operatorname{diag}(1,0)$, $B=\operatorname{diag}(0,1)$, $C=O$: $AB=O=AC$ nhưng $B\neq C$. Nên $\det A\neq0$ là điều kiện cần.</div>`,
            say: "Bẫy thứ nhất ở ý b. Điều kiện định thức của A khác không là cần thiết. Lấy A là ma trận chéo một, không, B là ma trận chéo không, một, và C là ma trận không. Thì A B là ma trận không, A C cũng là ma trận không, nên A B bằng A C, nhưng B khác C. Hiểu ví dụ này giúp em nhớ tại sao đề cho định thức của A khác không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Ví dụ cho ý c)</span>$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ có $A^2=O$ và $\det A=0$ ✔. Không nhầm: $\det(A^k)=(\det A)^k$, <b>không phải</b> $k\det A$.</div>`,
            say: "Mẹo cho ý c. Ma trận không, một, không, không có bình phương bằng ma trận không, và định thức bằng không, khớp với phát biểu. Hãy nhớ định thức của A mũ k bằng định thức của A mũ k, là lũy thừa chứ không phải k nhân định thức của A. Nếu viết k nhân định thức thì kết luận từ không bằng không vẫn đúng nhưng em đã viết sai công thức." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy ý d) — chỉ đúng cho ma trận VUÔNG</span>$A=(1\ \ 0)$ ($1\times2$), $B=\begin{pmatrix}1\\0\end{pmatrix}$ ($2\times1$): $AB=(1)=I_1$ nhưng $BA=\begin{pmatrix}1&0\\0&0\end{pmatrix}\neq I_2$.</div>`,
            say: "Bẫy thứ hai ở ý d. Phát biểu chỉ đúng cho ma trận vuông. Nếu A là ma trận một dòng hai cột, một, không, và B là ma trận hai dòng một cột, một, không xếp dọc, thì A B là ma trận một nhân một, bằng một, tức ma trận đơn vị cấp một. Nhưng B A là ma trận hai nhân hai, một, không, không, không, khác ma trận đơn vị cấp hai. Đề bài cho ba ma trận vuông cùng cấp nên ý d đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy ý b) — nhân bên nào?</span>$AB=AC$: $A$ đứng <b>bên trái</b> $B,C$ ⇒ nhân $A^{-1}$ bên <b>trái</b>. Nhân bên phải thành $ABA^{-1}$ — không rút gọn được vì ma trận không giao hoán.</div>`,
            say: "Bẫy thứ ba ở ý b, nhân bên nào. A đứng bên trái B và C, nên ta phải nhân A nghịch đảo bên trái hai vế. Nếu nhân bên phải, ta được A B A nghịch đảo bằng A C A nghịch đảo, và không rút gọn được, vì ma trận nói chung không giao hoán. Quy tắc: nhân ở đúng phía mà thừa số cần rút đứng ở đó." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Mỗi ý “đúng” có thể thử bằng ma trận chéo: ý b) $A=\operatorname{diag}(2,3)$ rút được; ý d) $A=\operatorname{diag}(2,3)$, $B=\operatorname{diag}(\tfrac12,\tfrac13)$ ⇒ $BA=I$ ✔. Không thử được ý “sai” bằng cách này, vì phản ví dụ thật mới có giá trị.</div>`,
            say: "Mẹo thử lại mười giây. Với các ý đúng, em thử bằng ma trận chéo hai, ba cho ý b để xem có rút A được không, và cho ý d lấy B là ma trận chéo một phần hai, một phần ba, khi đó B A là ma trận đơn vị. Thử một ví dụ chỉ giúp em tin hơn, chưa phải chứng minh. Ngược lại, với ý sai, chỉ cần một phản ví dụ đúng là đã chứng minh xong." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 4", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) <b>Sai</b> ($A=B=I_2$: $4\neq2$) &nbsp; b) <b>Đúng</b> (nhân trái $A^{-1}$) &nbsp; c) <b>Đúng</b> ($(\det A)^k=0$) &nbsp; d) <b>Đúng</b> ($\det A\neq0$, $B=A^{-1}$).</div>`,
            say: "Tóm tắt bài bốn. Ý a sai, phản ví dụ A bằng B bằng ma trận đơn vị cấp hai: định thức của tổng bằng bốn, tổng hai định thức bằng hai. Ý b đúng, vì định thức của A khác không nên A khả nghịch, nhân bên trái với A nghịch đảo. Ý c đúng, vì định thức của A mũ k bằng không nên định thức của A bằng không. Ý d đúng, vì định thức của A khác không nên B bằng A nghịch đảo, và B A bằng ma trận đơn vị." },
          { html: R`<div class="callout">🎯 Đề thi: có phép cộng trong $\det$ ⇒ thử $I_2$; có “$\det\neq0$” ⇒ khả nghịch ⇒ nhân $A^{-1}$ đúng bên; luôn nhớ ý d) cần ma trận <b>vuông</b>.</div>`,
            say: "Chiến lược thi. Có phép cộng trong định thức thì thử ma trận đơn vị cấp hai. Có điều kiện định thức khác không thì đổi sang ma trận khả nghịch và nhân nghịch đảo ở đúng phía. Ý nào sai chỉ cần một phản ví dụ bằng số. Và nhớ ý d chỉ đúng cho ma trận vuông. Video tiếp theo là bài năm, ba công thức chứng minh về định thức." }
        ]}
      ]}
    ]
  };
})();
