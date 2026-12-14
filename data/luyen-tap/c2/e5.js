/* Video giải bài — Chương 2, e5: Bài 5 — Giáo trình (A^4 = I, B^3 = I nhưng (AB)^12 khác I) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e5"] = {
    id: "g-e5", title: "Bài 5 — A⁴ = I, B³ = I nhưng (AB)¹² khác I: ba cách và giải thích tại sao", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 5 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ và $B=\begin{pmatrix}0&1\\-1&-1\end{pmatrix}$.<br>Chứng minh $A^4=I$, $B^3=I$, nhưng $(AB)^{12}\neq I$. Giải thích tại sao.</div>`,
            say: "Chào em. Đây là video giải bài năm chương hai. Đề cho hai ma trận cấp hai. Ma trận A có dòng một là không, một; dòng hai là trừ một, không. Ma trận B có dòng một là không, một; dòng hai là trừ một, trừ một. Yêu cầu: chứng minh A mũ bốn bằng I, B mũ ba bằng I, nhưng tích A B mũ mười hai khác I, rồi giải thích tại sao." },
          { html: R`<div class="chips"><span class="chip c1">① $A^4=I$</span><span class="chip c2">② $B^3=I$</span><span class="chip c3">③ $(AB)^{12}\neq I$</span><span class="chip c4">④ Giải thích tại sao</span></div><div class="callout">Bẫy của đề: $A^{12}=I$ và $B^{12}=I$ nên dễ nghĩ $(AB)^{12}=I$. Đề muốn ta thấy điều đó <b>sai</b>, và nói rõ vì sao.</div>`,
            say: "Thầy gạch chân bốn việc: một, A mũ bốn bằng I; hai, B mũ ba bằng I; ba, A B mũ mười hai khác I; bốn, giải thích tại sao. Cái bẫy rất rõ: A mũ mười hai bằng I, B mũ mười hai bằng I, nên nhiều bạn nghĩ A B mũ mười hai cũng bằng I. Đề cố tình cho ví dụ để ta thấy suy nghĩ đó sai, và phải giải thích được lý do." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 — lũy thừa ma trận và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 4: tính lũy thừa $A^n$</span><span class="chip c2">Ma trận cấp 2, số nhỏ</span><span class="chip c3">Chứng minh $X^k=I$</span></div><div class="callout">Dấu hiệu: đề hỏi $X^k=I$ hoặc $(AB)^n$ với ma trận <b>cấp 2</b> ⇒ nghĩ đến <b>vết và định thức</b> (Bài 18).</div>`,
            say: "Nhận diện. Bài này thuộc dạng bốn, lũy thừa ma trận. Ba ma trận ở đây, A, B và A B, đều là cấp hai với số nhỏ. Đề hỏi mũ bao nhiêu thì bằng I. Dấu hiệu quen thuộc: ma trận cấp hai thì ta nên nghĩ ngay đến vết và định thức, tức là hệ thức ở Bài mười tám. Đó sẽ là công cụ xuyên suốt của video này." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tính trực tiếp + quy nạp</span><span class="chip c2">Cách 2: hệ thức Bài 18 🏆</span><span class="chip c3">Cách 3: hình học, phép quay</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: tính trực tiếp từng lũy thừa rồi quy nạp, dùng kiến thức chương hai mục hai chấm ba và hai chấm sáu. Cách hai: dùng hệ thức vết và định thức của Bài mười tám, kèm chương năm về định thức. Cách ba: nhìn bằng hình học, phép quay, chương hai Bài mười, mười một và chương bốn. Ta sẽ giải trọn cả ba, rồi so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các công cụ", scenes: [
        { title: "Nhân ma trận, lũy thừa, hệ thức Bài 18", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — Nhân ma trận</span>Phần tử $(i,k)$ của $XY$ = <b>dòng $i$ của $X$ nhân cột $k$ của $Y$</b>, cộng lại.<br>Nói chung $XY\neq YX$ (<b>không giao hoán</b>).</div>`,
            say: "Nhắc lại lý thuyết. Công cụ thứ nhất, chương hai mục hai chấm ba, nhân ma trận. Phần tử dòng i cột k của tích X Y bằng dòng i của X nhân với cột k của Y, rồi cộng các tích lại. Điều cần nhớ nhất cho bài này: nói chung X Y khác Y X, phép nhân ma trận không giao hoán." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.6 — Lũy thừa</span>$X^0=I$, $\ X^{k+1}=X^k\cdot X$.<br>Chứng minh công thức $X^n$ bằng <b>quy nạp</b>. Với số: $(-I)(-I)=I$.</div>`,
            say: "Công thức thứ hai, mục hai chấm sáu, lũy thừa. X mũ không là I, X mũ k cộng một bằng X mũ k nhân X. Muốn chứng minh một công thức cho X mũ n thì ta dùng quy nạp. Và một chi tiết nhỏ: trừ I nhân trừ I bằng I, vì trừ một nhân trừ một bằng một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 18 — vết và định thức</span>$X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$: $\ X^2-(a+d)X+(ad-bc)I=O$<br>tức $X^2-(\operatorname{tr}X)\,X+(\det X)\,I=O$.</div><div class="callout">Ngoài giáo trình nó có tên <b>Cayley–Hamilton cấp 2</b>; chứng minh bằng tính trực tiếp ở Bài 18.</div>`,
            say: "Công thức thứ ba, chương hai, Bài mười tám. Với ma trận cấp hai X, X bình phương trừ vết nhân X cộng định thức nhân I bằng ma trận không. Vết là tổng hai phần tử đường chéo a cộng d, định thức là a d trừ b c. Ngoài giáo trình, người ta gọi đây là định lý Cayley Hamilton cấp hai, nhưng ta đã chứng minh nó bằng tính trực tiếp ở Bài mười tám nên cứ yên tâm dùng." },
          { html: R`<div class="box def"><span class="lbl">Ch. II Bài 10–11 — Ma trận quay</span>$$A(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$$là phép quay góc $\theta$. Có $A(\theta)A(\varphi)=A(\theta+\varphi)$, nên $A(\theta)^n=A(n\theta)$.</div>`,
            say: "Công thức thứ tư, dành cho cách ba: ma trận quay A theta, với cos theta, trừ sin theta ở dòng một, sin theta, cos theta ở dòng hai. Đó là phép quay góc theta. Tích hai ma trận quay là ma trận quay của tổng góc, nên A theta mũ n bằng A của n theta. Ta sẽ chứng minh điều này ở bài mười một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tính trực tiếp + quy nạp", title: "Tính từng lũy thừa bằng dòng nhân cột (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $A^2$, $A^4$, $B^2$, $B^3$, $AB$ rồi $(AB)^{12}$ bằng dòng nhân cột.</div>`,
            say: "Cách một, tính trực tiếp rồi quy nạp. Em hãy dừng video và thử làm theo cách này trước. Tính A bình phương, A mũ bốn, B bình phương, B mũ ba, tích A B, rồi tìm quy luật của lũy thừa A B. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$A^2$: dòng × cột</span></div>$$A^2=\begin{pmatrix}0\cdot0+1\cdot(-1)&0\cdot1+1\cdot0\\(-1)\cdot0+0\cdot(-1)&(-1)\cdot1+0\cdot0\end{pmatrix}$$$$A^2=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=-I$$`,
            say: "Bước một, tính A bình phương. Phần tử một một: không nhân không cộng một nhân trừ một, bằng trừ một. Phần tử một hai: không nhân một cộng một nhân không, bằng không. Phần tử hai một: trừ một nhân không cộng không nhân trừ một, bằng không. Phần tử hai hai: trừ một nhân một cộng không nhân không, bằng trừ một. Vậy A bình phương bằng trừ I." },
          { html: R`<div class="step"><b class="n">2</b><span>$A^4=(A^2)^2$</span></div>$$A^4=(-I)(-I)=I$$<div class="callout">Ý ① xong: $A^4=I$.</div>`,
            say: "Bước hai. A mũ bốn bằng A bình phương, bình phương, tức là trừ I nhân trừ I. Trừ một nhân trừ một bằng một, và I nhân I bằng I. Vậy A mũ bốn bằng I. Ý thứ nhất đã xong, chỉ mất khoảng một phút." },
          { html: R`<div class="step"><b class="n">3</b><span>$B^2$: dòng × cột</span></div>$$B^2=\begin{pmatrix}0\cdot0+1\cdot(-1)&0\cdot1+1\cdot(-1)\\(-1)\cdot0+(-1)(-1)&(-1)\cdot1+(-1)(-1)\end{pmatrix}$$$$B^2=\begin{pmatrix}-1&-1\\1&0\end{pmatrix}$$`,
            say: "Bước ba, tính B bình phương. Phần tử một một: không nhân không cộng một nhân trừ một, bằng trừ một. Phần tử một hai: không nhân một cộng một nhân trừ một, bằng trừ một. Phần tử hai một: trừ một nhân không cộng trừ một nhân trừ một, bằng một. Phần tử hai hai: trừ một nhân một cộng trừ một nhân trừ một, trừ một cộng một, bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$B^3=B^2\cdot B$</span></div>$$B^3=\begin{pmatrix}(-1)\cdot0+(-1)(-1)&(-1)\cdot1+(-1)(-1)\\1\cdot0+0\cdot(-1)&1\cdot1+0\cdot(-1)\end{pmatrix}$$$$B^3=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I$$`,
            say: "Bước bốn, B mũ ba bằng B bình phương nhân B. Phần tử một một: trừ một nhân không cộng trừ một nhân trừ một, bằng một. Phần tử một hai: trừ một nhân một cộng trừ một nhân trừ một, bằng không. Phần tử hai một: một nhân không cộng không nhân trừ một, bằng không. Phần tử hai hai: một nhân một cộng không, bằng một. Vậy B mũ ba bằng I. Ý thứ hai xong." },
          { html: R`<div class="step"><b class="n">5</b><span>Tích $AB$</span></div>$$AB=\begin{pmatrix}0\cdot0+1\cdot(-1)&0\cdot1+1\cdot(-1)\\(-1)\cdot0+0\cdot(-1)&(-1)\cdot1+0\cdot(-1)\end{pmatrix}$$$$AB=\begin{pmatrix}-1&-1\\0&-1\end{pmatrix}=-N$$$$N=\begin{pmatrix}1&1\\0&1\end{pmatrix}$$`,
            say: "Bước năm, tính tích A B, phần quan trọng nhất. Phần tử một một: không nhân không cộng một nhân trừ một, bằng trừ một. Phần tử một hai: không nhân một cộng một nhân trừ một, bằng trừ một. Phần tử hai một: trừ một nhân không cộng không, bằng không. Phần tử hai hai: trừ một nhân một cộng không, bằng trừ một. Ta nhận ra A B bằng trừ N, với N là ma trận một, một, không, một." },
          { html: R`<div class="step"><b class="n">6</b><span>Dùng $(-1)^{12}=1$</span></div>$$(AB)^{12}=(-N)^{12}=(-1)^{12}N^{12}=N^{12}$$<div class="callout">Số $-1$ là số, đưa ra ngoài được. Còn lại: tính $N^{12}$.</div>`,
            say: "Bước sáu. Trừ N mũ mười hai bằng trừ một mũ mười hai nhân N mũ mười hai. Số trừ một là một số thực nên đưa ra ngoài được. Mười hai là số chẵn nên trừ một mũ mười hai bằng một. Vậy A B mũ mười hai bằng N mũ mười hai, bài toán quy về tính lũy thừa của N." },
          { html: R`<div class="step"><b class="n">7</b><span>Tính thử rồi đoán</span></div>$$N^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$$$$N^3=\begin{pmatrix}1&3\\0&1\end{pmatrix}$$$$\Rightarrow\ \text{đoán}\ N^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$$`,
            say: "Bước bảy, tính vài lũy thừa đầu rồi đoán quy luật. N bình phương có dòng một là một, hai; dòng hai là không, một. N mũ ba có dòng một là một, ba. Số ở góc trên bên phải đúng bằng số mũ. Ta đoán N mũ n có dòng một là một, n; dòng hai là không, một." },
          { html: R`<div class="step"><b class="n">8</b><span>Quy nạp: $N^{k+1}=N^k\cdot N$</span></div>$$\begin{pmatrix}1&k\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&k+1\\0&1\end{pmatrix}$$<div class="callout">$n=1$ đúng; giả sử đúng với $k$ ⇒ đúng với $k+1$.</div>`,
            say: "Bước tám, chứng minh bằng quy nạp. Với n bằng một thì đúng. Giả sử đúng với k, ta tính N mũ k cộng một bằng N mũ k nhân N. Phần tử một một là một; phần tử một hai là một nhân một cộng k nhân một, bằng k cộng một; hai phần tử hàng dưới là không và một. Vậy đúng với k cộng một, công thức đúng với mọi n." },
          { html: R`$$(AB)^{12}=N^{12}=\begin{pmatrix}1&12\\0&1\end{pmatrix}\neq I$$<div class="callout">Cách 1 ≈ 6 phút. Ý ③ xong: số $12$ ở góc trên phải khác $0$.</div>`,
            say: "Kết luận cách một. A B mũ mười hai bằng N mũ mười hai, có dòng một là một, mười hai; dòng hai là không, một. Phần tử dòng một cột hai bằng mười hai, khác không, nên ma trận này khác I. Cách một mất khoảng sáu phút, chắc chắn đủ điểm cho ba ý đầu. Còn ý giải thích, thầy làm sau cách ba." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hệ thức Bài 18 (vết và định thức)", title: "Chỉ cần vết và định thức (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Với mỗi ma trận $A$, $B$, $AB$: tìm vết, định thức, viết hệ thức $X^2-\operatorname{tr}X\cdot X+\det X\cdot I=O$.</div>`,
            say: "Cách hai, dùng hệ thức Bài mười tám. Em hãy dừng video và thử làm theo cách này trước. Với từng ma trận A, B và A B, tính vết và định thức, rồi viết hệ thức X bình phương trừ vết nhân X cộng định thức nhân I bằng không. Từ đó suy ra lũy thừa mong muốn. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận $A$</span></div>$$\operatorname{tr}A=0+0=0$$$$\det A=0\cdot0-1\cdot(-1)=1$$$$A^2-0\cdot A+1\cdot I=O\ \Rightarrow\ A^2=-I$$$$\Rightarrow\ A^4=(-I)^2=I$$`,
            say: "Ma trận A. Vết là không cộng không, bằng không. Định thức là không nhân không trừ một nhân trừ một, bằng một. Thay vào hệ thức Bài mười tám: A bình phương trừ không nhân A cộng một nhân I bằng không, tức là A bình phương bằng trừ I. Suy ra A mũ bốn bằng trừ I bình phương, bằng I. Ý thứ nhất xong trong nửa phút." },
          { html: R`<div class="step"><b class="n">2</b><span>Ma trận $B$</span></div>$$\operatorname{tr}B=0+(-1)=-1$$$$\det B=0\cdot(-1)-1\cdot(-1)=1$$$$B^2-(-1)B+1\cdot I=O\ \Rightarrow\ B^2+B+I=O$$`,
            say: "Ma trận B. Vết là không cộng trừ một, bằng trừ một. Định thức là không nhân trừ một trừ một nhân trừ một, bằng không cộng một, bằng một. Thay vào hệ thức: B bình phương trừ trừ một nhân B cộng I bằng không, tức là B bình phương cộng B cộng I bằng ma trận không." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân với $B-I$</span></div>$$B^3-I=(B-I)(B^2+B+I)=(B-I)\cdot O=O$$$$\Rightarrow\ B^3=I$$<div class="callout">Giống $x^3-1=(x-1)(x^2+x+1)$ trong số thực.</div>`,
            say: "Muốn có B mũ ba, ta nhân B trừ I với B bình phương cộng B cộng I. Khai triển, các số hạng B bình phương và B triệt tiêu nhau, còn B mũ ba trừ I. Mà biểu thức trong ngoặc bằng ma trận không nên tích bằng không. Vậy B mũ ba bằng I. Đây giống hệt hằng đẳng thức x mũ ba trừ một bằng x trừ một nhân x bình phương cộng x cộng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Ma trận $AB=\begin{pmatrix}-1&-1\\0&-1\end{pmatrix}$</span></div>$$\operatorname{tr}(AB)=-2$$$$\det(AB)=(-1)(-1)-(-1)\cdot0=1$$$$(AB)^2+2(AB)+I=O\iff(AB+I)^2=O$$`,
            say: "Ma trận A B. Ta đã tính ở cách một, A B có dòng một là trừ một, trừ một; dòng hai là không, trừ một. Vết bằng trừ hai. Định thức bằng trừ một nhân trừ một trừ trừ một nhân không, bằng một. Hệ thức cho A B bình phương cộng hai A B cộng I bằng không, đây chính là A B cộng I, bình phương, bằng ma trận không." },
          { html: R`<div class="step"><b class="n">5</b><span>Đặt $M=AB+I$</span></div>$$M=\begin{pmatrix}0&-1\\0&0\end{pmatrix}$$$$M^2=O$$$$AB=M-I$$`,
            say: "Đặt M bằng A B cộng I. Cộng I thì đường chéo đổi từ trừ một thành không, nên M có dòng một là không, trừ một; dòng hai là không, không. M bình phương bằng ma trận không, đúng như hệ thức vừa có. Và A B bằng M trừ I." },
          { html: R`<div class="step"><b class="n">6</b><span>Nhị thức (vì $M$ giao hoán với $I$)</span></div>$$(M-I)^{12}=(-I)^{12}+12\,M(-I)^{11}+\underbrace{\cdots}_{M^2=O}$$$$(AB)^{12}=I-12M$$`,
            say: "Tính M trừ I mũ mười hai. Vì I giao hoán với mọi ma trận nên dùng được nhị thức Newton. Số hạng đầu là trừ I mũ mười hai, bằng I. Số hạng thứ hai là mười hai nhân M nhân trừ I mũ mười một, bằng trừ mười hai M. Từ số hạng thứ ba trở đi chứa M bình phương nên bằng không. Vậy A B mũ mười hai bằng I trừ mười hai M." },
          { html: R`$$(AB)^{12}=\begin{pmatrix}1&0\\0&1\end{pmatrix}-12\begin{pmatrix}0&-1\\0&0\end{pmatrix}=\begin{pmatrix}1&12\\0&1\end{pmatrix}$$<div class="callout">Cách 2 ≈ 4 phút, trùng đáp số Cách 1. Không cần quy nạp.</div>`,
            say: "Thay M vào: I trừ mười hai nhân M. Mười hai nhân M có phần tử một hai bằng trừ mười hai, trừ đi thành cộng mười hai. Kết quả: dòng một là một, mười hai; dòng hai là không, một, khác I, trùng với cách một. Cách hai mất khoảng bốn phút và không phải đoán hay quy nạp." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hình học: phép quay và phép trượt", title: "Nhìn ra đáp số trong 2 phút", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>$A$ có dạng $A(\theta)$ với $\theta$ nào? Vậy $A^4$ là phép quay góc bao nhiêu?</div>`,
            say: "Cách ba, hình học. Em hãy dừng video và thử làm theo cách này trước. So sánh A với dạng ma trận quay A theta: cos theta bằng bao nhiêu, sin theta bằng bao nhiêu, từ đó góc theta là gì. Rồi nghĩ xem quay bốn lần góc đó thì ra góc bao nhiêu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\cos\theta=0$ và $-\sin\theta=1$ ⇒ $\sin\theta=-1$</span></div>$$\theta=-\dfrac\pi2:\ \ A=A\!\left(-\dfrac\pi2\right)$$$$A^4=A(-2\pi)=I$$`,
            say: "So sánh A với ma trận quay. Phần tử đường chéo bằng không nên cos theta bằng không. Phần tử dòng một cột hai là trừ sin theta, bằng một, nên sin theta bằng trừ một. Vậy theta bằng trừ pi trên hai, tức là quay trừ chín mươi độ. Quay bốn lần thì ra trừ hai pi, một vòng tròn đầy đủ, nên A mũ bốn bằng I." },
          { html: R`<div class="box def"><span class="lbl">$AB=-N$ là phép “trượt”</span>$N^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$: mỗi lần nhân thêm, số ở góc tăng 1.<br>Không bao giờ về $I$ (trừ $n=0$) ⇒ $(AB)^{12}\neq I$.</div>`,
            say: "Ma trận A B thì khác hẳn. Nó bằng trừ N, tam giác với đường chéo toàn một. Đây không phải phép quay mà là phép trượt: mỗi lần nhân thêm, số ở góc tăng thêm một đơn vị, nên không bao giờ quay về I. Mười hai lần thì số ở góc là mười hai. Cách ba chỉ cho ta thấy trước đáp số, khi viết bài ta vẫn dùng cách một hoặc hai." },
          { html: R`<div class="box sum"><span class="lbl">Còn $B^3=I$?</span>$B$ không phải ma trận quay chuẩn, nhưng $B^2+B+I=O$: đa thức $x^2+x+1$ có nghiệm phức là căn bậc ba của $1$ (Ch. 0). Hiểu thế, còn viết bài dùng Cách 2.</div>`,
            say: "Còn B mũ ba bằng I thì sao. B không phải ma trận quay chuẩn, nhưng ta đã có B bình phương cộng B cộng I bằng không, và đa thức x bình phương cộng x cộng một có nghiệm phức là căn bậc ba của một, kiến thức chương không về số phức. Điều này giải thích vì sao mũ ba thì về I. Để viết bài thì em vẫn dùng cách hai cho chắc." }
        ]}
      ]},

      /* ================= GIẢI THÍCH TẠI SAO ================= */
      { sec: "Giải thích tại sao", title: "Vì sao không gom được (AB)^12 thành A^12 · B^12", scenes: [
        { title: "Phép nhân ma trận không giao hoán", kind: "proof", steps: [
          { html: R`<div class="box warn"><span class="lbl">Lập luận sai</span>$A^{12}=(A^4)^3=I$, $\ B^{12}=(B^3)^4=I$.<br>Nếu $(AB)^{12}=A^{12}B^{12}$ thì sẽ bằng $I$. Nhưng ta vừa chứng minh $(AB)^{12}\neq I$.<br>⇒ đẳng thức $(AB)^{12}=A^{12}B^{12}$ <b>sai</b> với cặp $A,B$ này.</div>`,
            say: "Giải thích tại sao. A mũ mười hai bằng A mũ bốn, mũ ba, bằng I. B mũ mười hai bằng B mũ ba, mũ bốn, bằng I. Nếu A B mũ mười hai bằng A mũ mười hai nhân B mũ mười hai thì nó phải bằng I. Nhưng ta vừa chứng minh nó khác I. Vậy đẳng thức đó sai với hai ma trận này. Câu hỏi là vì sao sai." },
          { html: R`$$(AB)^2=A\,B\,A\,B$$$$A^2B^2=A\,A\,B\,B$$<div class="callout">Để biến $ABAB$ thành $AABB$ phải <b>đổi chỗ</b> $BA\to AB$ ở giữa — chỉ được khi $AB=BA$.</div>`,
            say: "Lý do nằm ở thứ tự. A B bình phương là A, B, A, B. Còn A bình phương nhân B bình phương là A, A, B, B. Để biến dãy thứ nhất thành dãy thứ hai, ta phải đổi chỗ B và A ở giữa, tức là thay B A bằng A B. Việc đó chỉ được phép khi A B bằng B A. Với ma trận, phép nhân không giao hoán nên không đổi chỗ tùy ý được." },
          { html: R`$$AB=\begin{pmatrix}-1&-1\\0&-1\end{pmatrix}$$$$BA=\begin{pmatrix}-1&0\\1&-1\end{pmatrix}$$$$AB\neq BA$$`,
            say: "Kiểm tra hai ma trận này có giao hoán không. A B có dòng một là trừ một, trừ một; dòng hai là không, trừ một. B A, tính dòng nhân cột, có dòng một là trừ một, không; dòng hai là một, trừ một. Hai ma trận khác nhau ở hai góc, nên A B khác B A. Đó là nguyên nhân sâu xa." },
          { html: R`$$(AB)^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$$$$A^2B^2=-B^2=\begin{pmatrix}1&1\\-1&0\end{pmatrix}$$<div class="box sum"><span class="lbl">Kết luận</span>$(AB)^n=A^nB^n$ <b>chỉ đúng khi $AB=BA$</b>. Ở đây $AB\neq BA$ nên sai ngay từ $n=2$.</div>`,
            say: "Thử ngay với mũ hai cho thấy hai vế khác nhau. A B bình phương là một, hai; không, một. Còn A bình phương nhân B bình phương bằng trừ B bình phương, là một, một; trừ một, không. Hai ma trận khác nhau. Kết luận: đẳng thức A B mũ n bằng A mũ n nhân B mũ n chỉ đúng khi A B bằng B A. Đây là câu giải thích em cần viết vào bài." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO? ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Trực tiếp + quy nạp</td><td>Ch. II §2.3, §2.6</td><td>≈ 6 phút</td><td>Chưa quen Bài 18</td></tr><tr><td>2 Hệ thức Bài 18</td><td>Ch. II Bài 18, Ch. V</td><td>≈ 4 phút</td><td>🏆 cấp 2, cả ba ma trận</td></tr><tr><td>3 Hình học</td><td>Ch. II Bài 10–11, Ch. IV</td><td>≈ 2 phút</td><td>Dự đoán, kiểm tra</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, tính trực tiếp và quy nạp, khoảng sáu phút, dùng khi em chưa quen Bài mười tám. Cách hai, hệ thức vết và định thức, khoảng bốn phút, nhanh và gọn nhất cho cả ba ma trận cấp hai. Cách ba, hình học, khoảng hai phút, dùng để dự đoán trước đáp số và kiểm tra lại, không dùng để viết bài." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b> (≈ 4 phút) cho cả ba ý đầu; nếu chưa quen thì <b>Cách 1</b> vẫn trọn điểm. Phần <b>giải thích</b> là bắt buộc: $AB\neq BA$ nên không gom được $A^{12}B^{12}$.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Ma trận cấp 2: <b>nhìn vết và định thức trước</b>.</div>`,
            say: "Cho bài này, thầy khuyên cách hai, khoảng bốn phút cho cả ba ý. Nếu chưa quen thì cách một vẫn đủ điểm. Nhưng dù chọn cách nào, phần giải thích là bắt buộc: A B khác B A nên không gom được A mũ mười hai nhân B mũ mười hai. Quy tắc chung khi gặp lũy thừa của ma trận cấp hai: nhìn vết và định thức trước tiên." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại trong 10–30 giây", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>Ma trận cấp 2: tính vết $t$ và định thức $\delta$.<br>• $t=0,\ \delta=1$ ⇒ $X^2=-I$ ⇒ $X^4=I$.<br>• $t=-1,\ \delta=1$ ⇒ $X^2+X+I=O$ ⇒ $X^3=I$.<br>• $t^2=4\delta$ (như $t=-2,\delta=1$) ⇒ $(X-\tfrac t2I)^2=O$.</div>`,
            say: "Mẹo nhìn nhanh. Gặp ma trận cấp hai, tính vết t và định thức delta. Nếu vết bằng không và định thức bằng một thì X bình phương bằng trừ I, nên X mũ bốn bằng I. Nếu vết bằng trừ một và định thức bằng một thì X bình phương cộng X cộng I bằng không, nên X mũ ba bằng I. Nếu t bình phương bằng bốn delta, như vết trừ hai và định thức một, thì X trừ nửa t nhân I, bình phương, bằng không, và ta dùng nhị thức." },
          { html: R`<div class="box q"><span class="lbl">Thử lại trong 10–30 giây</span>Tính $(AB)^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$: góc bằng $2=n$, khớp công thức $N^n$.<br>Nhìn $B$: vết $-1$, định thức $1$ ⇒ chắc chắn $B^3=I$.</div>`,
            say: "Thử lại trong mười đến ba mươi giây. Tính A B bình phương, ra một, hai; không, một, số ở góc bằng hai đúng bằng số mũ, khớp với công thức của N mũ n. Còn với B, chỉ cần nhìn: vết trừ một, định thức một, là biết ngay B mũ ba bằng I. Hai cách thử ngắn này giúp em yên tâm trước khi viết đáp số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Viết $(AB)^{12}=A^{12}B^{12}=I$ — chính là lập luận sai đề muốn bắt.<br>② Nghĩ $\det(AB)=1$ thì có lũy thừa nào đó bằng $I$ — sai.<br>③ Quên $(-1)^{12}=1$ khi bỏ dấu trừ của $-N$.</div>`,
            say: "Ba bẫy hay gặp. Một, viết A B mũ mười hai bằng A mũ mười hai nhân B mũ mười hai bằng I, đó chính là lập luận sai mà đề muốn bắt. Hai, thấy định thức của A B bằng một rồi nghĩ rằng có lũy thừa nào đó bằng I, sai, vì A B có định thức một mà chẳng lũy thừa nào về I. Ba, quên rằng trừ một mũ mười hai bằng một khi bỏ dấu trừ của trừ N." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều mang đi thi", scenes: [
        { title: "Tóm tắt bài 5", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$A^2=-I\Rightarrow A^4=I$; $\ B^3=I$; $\ AB=-N$.$$(AB)^{12}=\begin{pmatrix}1&12\\0&1\end{pmatrix}\neq I$$</div><div class="box def"><span class="lbl">Giải thích</span>$AB\neq BA$ ⇒ không gom được $(AB)^{12}=A^{12}B^{12}$.</div>`,
            say: "Tổng kết. Kết quả: A bình phương bằng trừ I nên A mũ bốn bằng I; B mũ ba bằng I; A B bằng trừ N nên A B mũ mười hai bằng một, mười hai; không, một, khác I. Lời giải thích: A B khác B A, nên không thể gom A B mũ mười hai thành A mũ mười hai nhân B mũ mười hai." },
          { html: R`<div class="chips"><span class="chip c1">Cấp 2 ⇒ vết, định thức</span><span class="chip c2">Cách 2 nhanh nhất ≈ 4 phút</span><span class="chip c3">Cách 3 để dự đoán</span><span class="chip c4">Luôn giải thích $AB\neq BA$</span></div>`,
            say: "Những điều mang đi thi. Ma trận cấp hai thì nhìn vết và định thức. Cách hai nhanh nhất, khoảng bốn phút. Cách ba hình học để dự đoán và kiểm tra. Và khi đề hỏi tại sao, luôn nói rõ: phép nhân ma trận không giao hoán, A B khác B A. Cảm ơn em đã theo dõi, hẹn gặp lại ở bài sau." }
        ]}
      ]}
    ]
  };
})();
