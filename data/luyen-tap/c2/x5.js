/* Video giải bài — Chương 2, x5: Bổ sung — tính A^n với A = 2I + N cấp 3 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/x5"] = {
    id: "g-x5", title: "Bài bổ sung x5 — tính lũy thừa Aⁿ của ma trận cấp 3 có dạng 2I + N với N³ = O", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung x5</h3><div class="box q"><span class="lbl">Đề bài</span>Tính $A^n$ với $A=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là video giải bài bổ sung x năm của chương hai. Đề yêu cầu tính A mũ n với A là ma trận cấp ba: hàng một là hai, một, không; hàng hai là không, hai, một; hàng ba là không, không, hai. Đây là bài cùng dạng với ví dụ mẫu của dạng bốn, chỉ khác là ma trận lớn hơn, cấp ba, nên cần thêm một số hạng trong khai triển." },
          { html: R`<div class="chips"><span class="chip c1">Đường chéo toàn $2$</span><span class="chip c2">Chỉ có số $1$ ngay trên đường chéo</span><span class="chip c3">Còn lại là $0$</span></div><div class="callout">Thầy gạch chân ba điều: đường chéo <b>bằng nhau</b> ($2,2,2$), các số khác $0$ nằm sát đường chéo, phần dưới toàn $0$ ⇒ nghĩ ngay <b>$A=2I+N$</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: đường chéo gồm ba số hai bằng nhau. Hai: các số khác không chỉ là hai số một nằm ngay sát phía trên đường chéo. Ba: toàn bộ phần dưới đường chéo là không. Ba dấu hiệu này gợi ngay ý tách A thành hai I cộng một ma trận N, mà ta hy vọng N sẽ lũy linh, tức một lũy thừa nào đó của N bằng ma trận không." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 và số cách thật sự", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 4: lũy thừa $A^n$</span><span class="chip c2">Cùng dạng ví dụ mẫu $\begin{pmatrix}1&1\\0&1\end{pmatrix}^n$</span></div><div class="callout">Khác ở chỗ: $\lambda=2$ và ma trận cấp $3$ ⇒ $N^2\neq O$ nhưng $N^3=O$ ⇒ khai triển Newton có <b>3 số hạng</b>.</div>`,
            say: "Nhận diện. Bài thuộc dạng bốn, tính lũy thừa A mũ n, cùng dạng với ví dụ mẫu một, một; không, một mũ n. Điểm khác là lambda bằng hai thay vì một, và ma trận cấp ba. Khi đó N bình phương chưa bằng không nhưng N lập phương sẽ bằng không, nên khai triển Newton có ba số hạng thay vì hai. Phần lý thuyết chung của dạng, thầy đã trình bày kỹ trong video Dạng bốn." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $2I+N$, Newton — Ch. II §2.3</span><span class="chip c2">Cách 2: tính $A^2,A^3$, đoán, quy nạp — Ch. II §2.6</span></div><div class="callout">Thầy nói thẳng: bài này chỉ có <b>2 cách thật sự khác nhau</b>. Viết $A=2\big(I+\tfrac12N\big)$ vẫn chỉ là Cách 1.</div>`,
            say: "Bài này có mấy cách? Thầy nói thẳng để em khỏi mất công tìm: chỉ có hai cách thật sự khác nhau. Cách một, tách A thành hai I cộng N rồi dùng nhị thức Newton, kiến thức mục hai chấm ba. Cách hai, tính A bình phương, A lập phương, đoán rồi chứng minh bằng quy nạp, mục hai chấm sáu. Còn viết A bằng hai nhân I cộng nửa N vẫn chỉ là Cách một, đổi cách viết chứ không đổi ý." },
          { html: R`<div class="callout">Cách chéo hóa $A=PDP^{-1}$ <b>không dùng được</b>: $A$ chỉ có một giá trị $2$ ở đường chéo mà không phải ma trận chéo, nên $A$ không chéo hóa được. Đó cũng là lý do bài này dùng $I+N$.</div>`,
            say: "Một câu hỏi em có thể nghĩ đến: sao không chéo hóa ma trận? Thầy trả lời luôn. Ma trận này có mọi phần tử chéo bằng hai nhưng lại không phải ma trận chéo, nó không chéo hóa được. Vì vậy cách chéo hóa không dùng được ở đây, và đó chính là lý do ta phải tách thành hai I cộng N. Em nhớ: A khác ma trận chéo mà có đường chéo bằng nhau thì nghĩ đến Newton." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho hai cách", scenes: [
        { title: "Giao hoán, Newton, lũy linh, quy nạp", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — giao hoán</span>$(\lambda I)M=\lambda M=M(\lambda I)$ với mọi ma trận $M$ cùng cấp. Do đó $2I$ giao hoán với $N$.</div><div class="box thm"><span class="lbl">Nhị thức Newton</span>$XY=YX$ ⇒ $(X+Y)^n=\sum_{k=0}^{n}\binom nkX^{n-k}Y^k$.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm ba. Ma trận lambda I nhân với ma trận M bất kỳ, bên trái hay bên phải, đều bằng lambda M, nên lambda I giao hoán với mọi ma trận. Do đó hai I giao hoán với N. Nhị thức Newton: nếu X và Y giao hoán thì X cộng Y mũ n bằng tổng, k từ không đến n, của tổ hợp n chập k nhân X mũ n trừ k nhân Y mũ k. Bắt buộc phải giao hoán." },
          { html: R`<div class="box def"><span class="lbl">Tổ hợp cần dùng</span>$\binom n0=1,\quad\binom n1=n,\quad\binom n2=\dfrac{n(n-1)}2$.</div><div class="box def"><span class="lbl">Ch. II §2.6 — lũy thừa</span>$A^{k+1}=A^kA$. Quy nạp: kiểm $n=1$, giả sử đúng $k$, chứng minh $k+1$.</div>`,
            say: "Lý thuyết thứ hai. Ba tổ hợp cần dùng: n chập không bằng một, n chập một bằng n, và n chập hai bằng n nhân n trừ một chia hai. Còn lũy thừa ma trận, mục hai chấm sáu, A mũ k cộng một bằng A mũ k nhân A. Phương pháp quy nạp: kiểm tra với n bằng một, giả sử đúng với k, rồi chứng minh đúng với k cộng một. Cách hai của chúng ta sẽ dùng đúng hai điều này." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tách 2I + N, nhị thức Newton (≈ 4 phút)", title: "Cách nhanh và chắc", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết $A=2I+N$, tính $N^2$, $N^3$, rồi khai triển $(2I+N)^n$ bằng Newton.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Viết A bằng hai I cộng N, tìm ma trận N. Tính N bình phương, N lập phương. Rồi khai triển hai I cộng N mũ n bằng nhị thức Newton, chú ý nói rõ vì sao được dùng Newton. Làm xong, bấm tiếp để đối chiếu với lời giải của thầy.", wait: 120 },
          { html: R`$$A-2I=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}=N\ \Longrightarrow\ A=2I+N$$<div class="callout">Trừ $2$ ở ba ô chéo; các ô khác giữ nguyên.</div>`,
            say: "Bước một, tách ma trận. Lấy A trừ hai I, tức là trừ hai ở ba ô trên đường chéo. Ta được ma trận không, một, không; không, không, một; không, không, không. Gọi đó là N. Vậy A bằng hai I cộng N. Ma trận N chỉ có hai số một nằm ngay trên đường chéo, còn lại là không." },
          { html: R`$$N^2=N\cdot N=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$$<div class="callout">Chỉ ô $(1,3)$: dòng 1 của $N$ $(0,1,0)$ × cột 3 của $N$ $(0,1,0)$ $=1$.</div>`,
            say: "Bước hai, tính N bình phương. Chỉ ô góc trên phải khác không. Dòng một của N là không, một, không. Cột ba của N là không, một, không. Nhân vô hướng: không nhân không cộng một nhân một cộng không nhân không, bằng một. Tám ô còn lại đều bằng không. Em thấy số một đã dịch xa đường chéo thêm một bậc." },
          { html: R`$$N^3=N^2\cdot N=O$$<div class="callout">Dòng 1 của $N^2$ $(0,0,1)$ × mỗi cột của $N$ đều $=0$ (hàng 3 của $N$ toàn $0$).</div>`,
            say: "Bước ba, tính N lập phương bằng N bình phương nhân N. Chỉ dòng một của N bình phương khác không, nó là không, không, một. Nhân với từng cột của N, em chỉ cần xem phần tử thứ ba của mỗi cột, mà dòng ba của N toàn số không, nên mọi tích đều bằng không. Vậy N lập phương bằng ma trận không. N lũy linh bậc ba, nên khai triển chỉ còn ba số hạng." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao dùng được Newton</span>$2I\cdot N=2N=N\cdot2I$ (mục 2.3) ⇒ $2I$ và $N$ <b>giao hoán</b>.$$A^n=(2I+N)^n=\sum_{k=0}^{n}\binom nk(2I)^{n-k}N^k$$</div>`,
            say: "Bước bốn, giải thích vì sao dùng được Newton, câu này em phải ghi vào bài thi. Hai I nhân N bằng hai N, và N nhân hai I cũng bằng hai N, nên hai I giao hoán với N, theo mục hai chấm ba. Vì vậy ta được khai triển A mũ n bằng tổng, k từ không đến n, của tổ hợp n chập k nhân hai I mũ n trừ k nhân N mũ k." },
          { html: R`$N^k=O$ với $k\geq3$ ⇒ chỉ còn $k=0,1,2$:$$A^n=2^nI+\binom n1\,2^{n-1}N+\binom n2\,2^{n-2}N^2$$`,
            say: "Bước năm, rút gọn. Vì N lập phương bằng không, nên N mũ k cũng bằng không với mọi k từ ba trở lên. Tổng chỉ còn ba số hạng, ứng với k bằng không, một và hai. Số hạng k bằng không là hai mũ n nhân I. Số hạng k bằng một là n nhân hai mũ n trừ một nhân N. Số hạng k bằng hai là tổ hợp n chập hai nhân hai mũ n trừ hai nhân N bình phương." },
          { html: R`$2^nI=\begin{pmatrix}2^n&0&0\\0&2^n&0\\0&0&2^n\end{pmatrix}$<div class="callout">Đường chéo: $2^n,2^n,2^n$.</div>$n2^{n-1}N=\begin{pmatrix}0&n2^{n-1}&0\\0&0&n2^{n-1}\\0&0&0\end{pmatrix}$`,
            say: "Bước sáu, viết từng ma trận. Số hạng thứ nhất, hai mũ n nhân I, là ma trận chéo có ba phần tử chéo đều bằng hai mũ n. Số hạng thứ hai, n nhân hai mũ n trừ một nhân N, đặt n nhân hai mũ n trừ một vào hai ô ngay trên đường chéo, là ô một hai và ô hai ba, còn lại là không." },
          { html: R`$\binom n22^{n-2}N^2=\begin{pmatrix}0&0&\frac{n(n-1)}2\,2^{n-2}\\0&0&0\\0&0&0\end{pmatrix}$`,
            say: "Số hạng thứ ba, tổ hợp n chập hai nhân hai mũ n trừ hai nhân N bình phương. Vì N bình phương chỉ có số một ở góc trên phải, nên số hạng này chỉ có ô góc trên phải khác không, bằng n nhân n trừ một chia hai, nhân hai mũ n trừ hai. Tám ô còn lại bằng không. Bây giờ ta chỉ việc cộng ba ma trận lại." },
          { html: R`$$A^n=\begin{pmatrix}2^n&n2^{n-1}&\frac{n(n-1)}2\,2^{n-2}\\0&2^n&n2^{n-1}\\0&0&2^n\end{pmatrix}$$`,
            say: "Cộng ba ma trận theo từng ô. Đường chéo là hai mũ n. Hai ô sát trên đường chéo là n nhân hai mũ n trừ một. Ô góc trên phải là n nhân n trừ một chia hai, nhân hai mũ n trừ hai. Phần dưới đường chéo toàn không. Đây là đáp số của bài. Quy ước khi n bằng một hoặc n bằng không thì tổ hợp n chập hai bằng không, nên công thức vẫn đúng." },
          { html: R`<div class="callout"><b>Thử:</b> $n=1$: $\binom12=0$ ⇒ đường chéo $2$, hai ô sát $1\cdot2^0=1$, góc $0$ ⇒ đúng $A$ ✔.<br>$n=2$: $\begin{pmatrix}4&4&1\\0&4&4\\0&0&4\end{pmatrix}$ ✔ (góc: $\frac{2\cdot1}2\cdot1=1$).</div>`,
            say: "Thử lại. Với n bằng một, tổ hợp một chập hai bằng không, ô góc bằng không, hai ô sát bằng một nhân hai mũ không bằng một, đường chéo bằng hai: đúng là ma trận A. Với n bằng hai, đường chéo bốn, hai ô sát hai nhân hai, bằng bốn, ô góc bằng hai nhân một chia hai, nhân hai mũ không, bằng một. Ta được ma trận bốn, bốn, một; không, bốn, bốn; không, không, bốn. Khớp với A bình phương tính trực tiếp." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tính A², A³, đoán, quy nạp (≈ 10 phút)", title: "Cách dự phòng, dài hơn nhiều", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $A^2,A^3,A^4$, quan sát đường chéo và các đường song song với nó, đoán $A^n$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Tính A bình phương, A lập phương và A mũ bốn bằng cách nhân trực tiếp. Quan sát đường chéo và hai đường song song với nó phía trên, rồi đoán công thức của A mũ n. Đây là cách dự phòng, thầy nói trước là nó dài hơn nhiều so với Cách một.", wait: 120 },
          { html: R`$$A^2=A\cdot A=\begin{pmatrix}4&4&1\\0&4&4\\0&0&4\end{pmatrix}$$<div class="callout">Hàng 1: $(2,1,0)\cdot$ cột 2 $(1,2,0)=2+2=4$; $\cdot$ cột 3 $(0,1,2)=1$.</div>`,
            say: "Bước một, A bình phương. Hàng một của A là hai, một, không. Nhân với cột một là hai, không, không, được bốn. Nhân với cột hai là một, hai, không: hai nhân một cộng một nhân hai, bằng bốn. Nhân với cột ba là không, một, hai: không cộng một nhân một cộng không, bằng một. Hàng hai và hàng ba tính tương tự, ta được ma trận bốn, bốn, một; không, bốn, bốn; không, không, bốn." },
          { html: R`$$A^3=A^2\cdot A=\begin{pmatrix}8&12&6\\0&8&12\\0&0&8\end{pmatrix}$$<div class="callout">Ô $(1,2)$: $4\cdot1+4\cdot2=12$. Ô $(1,3)$: $4\cdot0+4\cdot1+1\cdot2=6$.</div>`,
            say: "Bước hai, A lập phương bằng A bình phương nhân A. Hàng một của A bình phương là bốn, bốn, một. Ô một hai: bốn nhân một cộng bốn nhân hai, bằng mười hai. Ô một ba: bốn nhân không cộng bốn nhân một cộng một nhân hai, bằng sáu. Đường chéo là tám. Hàng hai có tám, mười hai. Vậy A lập phương là tám, mười hai, sáu; không, tám, mười hai; không, không, tám." },
          { html: R`$$A^4=A^3\cdot A=\begin{pmatrix}16&32&24\\0&16&32\\0&0&16\end{pmatrix}$$<div class="callout">Ô $(1,2)$: $8+24=32$. Ô $(1,3)$: $12+12=24$.</div>`,
            say: "Bước ba, A mũ bốn bằng A lập phương nhân A. Hàng một của A lập phương là tám, mười hai, sáu. Ô một hai: tám nhân một cộng mười hai nhân hai, bằng ba mươi hai. Ô một ba: mười hai nhân một cộng sáu nhân hai, bằng hai mươi bốn. Đường chéo là mười sáu. Ta có đủ bốn lũy thừa đầu để đoán quy luật, tuy mất khá nhiều thời gian." },
          { html: R`<table class="mini"><tr><td>$n$</td><td>$(1,1)$</td><td>$(1,2)$</td><td>$(1,3)$</td></tr><tr><td>1</td><td>2</td><td>1</td><td>0</td></tr><tr><td>2</td><td>4</td><td>4</td><td>1</td></tr><tr><td>3</td><td>8</td><td>12</td><td>6</td></tr><tr><td>4</td><td>16</td><td>32</td><td>24</td></tr></table>`,
            say: "Ta lập bảng cho hàng một. Ô một một: hai, bốn, tám, mười sáu, rõ ràng là hai mũ n. Ô một hai: một, bốn, mười hai, ba mươi hai. Ô một ba: không, một, sáu, hai mươi bốn. Hai ô sát đường chéo ở hàng hai giống ô một hai, và các ô trên cùng một đường song song với đường chéo luôn bằng nhau. Đó là một quan sát hữu ích." },
          { html: R`$(1,2)$ chia cho $2^{n-1}$: $\ 1,2,3,4\ \Rightarrow\ n2^{n-1}$.<br>$(1,3)$ chia cho $2^{n-2}$: $\ 0,1,3,6\ \Rightarrow\ \dfrac{n(n-1)}2$ (số tam giác).`,
            say: "Muốn đoán, ta chia cho lũy thừa của hai. Ô một hai chia cho hai mũ n trừ một cho dãy một, hai, ba, bốn, tức là n, vậy ô này bằng n nhân hai mũ n trừ một. Ô một ba chia cho hai mũ n trừ hai cho dãy không, một, ba, sáu, đó là các số tam giác, bằng n nhân n trừ một chia hai. Đây là bước khó nhất của cách này, nếu không chia thì rất khó nhìn ra." },
          { html: R`<div class="box ex"><span class="lbl">Đoán</span>$$A^n=\begin{pmatrix}2^n&n2^{n-1}&\frac{n(n-1)}2\,2^{n-2}\\0&2^n&n2^{n-1}\\0&0&2^n\end{pmatrix}$$</div><div class="callout">Mới là <b>dự đoán</b> ⇒ phải chứng minh quy nạp.</div>`,
            say: "Ta đoán A mũ n có dạng: đường chéo hai mũ n, hai ô sát n nhân hai mũ n trừ một, ô góc n nhân n trừ một chia hai nhân hai mũ n trừ hai. Đây mới chỉ là dự đoán, đúng cho bốn giá trị đầu. Trong bài thi tự luận, em phải chứng minh bằng quy nạp. Cơ sở n bằng một thì đã thử, ra đúng A, nên ta chuyển sang bước quy nạp." },
          { html: R`Giả sử $A^k$ có dạng trên. Khi đó $A^{k+1}=A^kA$. Hàng 1 của $A^k$: $\big(2^k,\ k2^{k-1},\ \tbinom k22^{k-2}\big)$.<br>Ô $(1,1)$: $2^k\cdot2=2^{k+1}$ ✔.<br>Ô $(1,2)$: $2^k\cdot1+k2^{k-1}\cdot2=(k+1)2^k$ ✔.`,
            say: "Bước quy nạp. Giả sử A mũ k có dạng đã đoán, ta tính A mũ k cộng một bằng A mũ k nhân A. Xét hàng một của A mũ k, gồm hai mũ k, k nhân hai mũ k trừ một, và tổ hợp k chập hai nhân hai mũ k trừ hai. Ô một một: hai mũ k nhân hai, bằng hai mũ k cộng một, đúng. Ô một hai: hai mũ k nhân một cộng k hai mũ k trừ một nhân hai, bằng k cộng một nhân hai mũ k, đúng." },
          { html: R`Ô $(1,3)$ (hàng 1 × cột 3 $(0,1,2)$):$$k2^{k-1}+2\binom k22^{k-2}=2^{k-1}\left(k+\binom k2\right)$$$$=2^{k-1}\cdot\frac{k(k+1)}2=\binom{k+1}22^{k-1}$$`,
            say: "Ô một ba, quan trọng nhất. Hàng một của A mũ k nhân cột ba của A là không, một, hai, được k nhân hai mũ k trừ một cộng hai nhân tổ hợp k chập hai nhân hai mũ k trừ hai. Đặt hai mũ k trừ một ra ngoài: k cộng tổ hợp k chập hai, bằng k nhân k cộng một chia hai. Đó đúng là tổ hợp k cộng một chập hai. Vậy ô này bằng tổ hợp k cộng một chập hai nhân hai mũ k cộng một trừ hai, đúng công thức." },
          { html: R`Hàng 2, hàng 3 của $A^{k+1}$ lặp lại hàng 1 dịch đi một, hai ô (các ô trên mỗi đường song song với đường chéo bằng nhau) ⇒ công thức đúng với $k+1$ ⇒ đúng với mọi $n\geq1$.`,
            say: "Hàng hai và hàng ba tính tương tự, chúng chính là hàng một dịch sang phải một và hai ô, vì A và các lũy thừa của nó là ma trận tam giác trên có các ô trên mỗi đường song song với đường chéo bằng nhau. Vậy công thức đúng với k cộng một. Kết hợp với cơ sở n bằng một, công thức đúng với mọi n nguyên dương. Ta thu được đáp số trùng Cách một." },
          { html: R`<div class="callout"><b>Đánh giá:</b> Cách 2 mất ≈ 10 phút (3 phép nhân ma trận cấp $3$ + đoán + quy nạp có $\binom k2$), trong khi Cách 1 chỉ ≈ 4 phút và chắc chắn. Cách 2 chỉ dùng để <b>kiểm</b> với $n=2,3$.</div>`,
            say: "Đánh giá Cách hai. Em đã thấy ba phép nhân ma trận cấp ba, một bước đoán cần chia lũy thừa của hai, và một bước quy nạp có tổ hợp. Tất cả khoảng mười phút, so với bốn phút của Cách một. Cách hai chỉ nên dùng để kiểm tra kết quả của Cách một với n bằng hai và n bằng ba, hoặc khi em thật sự không nhìn ra cấu trúc hai I cộng N." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td></tr><tr><td>1. $2I+N$, Newton</td><td>II §2.3</td><td>≈ 4 phút</td></tr><tr><td>2. Đoán + quy nạp</td><td>II §2.6</td><td>≈ 10 phút</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, tách hai I cộng N rồi Newton, dùng mục hai chấm ba, khoảng bốn phút. Cách hai, tính các lũy thừa đầu, đoán và quy nạp, dùng mục hai chấm sáu, khoảng mười phút. Chênh lệch hơn gấp đôi, và Cách hai còn có nhiều chỗ dễ sai: nhầm hệ số trong mỗi phép nhân cấp ba, quên chia cho lũy thừa của hai khi đoán, tính sai tổ hợp ở bước quy nạp." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1.</b> Nhanh, chắc, ít tính toán. Cách 2 chỉ để <b>kiểm</b> với $n=2$ và $n=3$ khi còn thời gian.</div>`,
            say: "Cho bài này, cách nhanh nhất là Cách một. Em chỉ cần tính N, N bình phương, N lập phương, nêu lý do giao hoán, rồi viết ba số hạng Newton. Cách hai nên để dành kiểm tra kết quả với n bằng hai và n bằng ba, nếu còn thời gian. Còn nếu em không nhìn ra cấu trúc hai I cộng N thì đó mới là lúc phải dùng đoán rồi quy nạp." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>$A=\lambda I+N$ với $N^m=O$ ⇒ Newton có đúng $m$ số hạng:$$A^n=\sum_{k=0}^{m-1}\binom nk\lambda^{n-k}N^k$$Cấp $2$: $m=2$ (Dạng 4). Cấp $3$ kiểu này: $m=3$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Nếu A bằng lambda I cộng N với N mũ m bằng không, thì khai triển Newton có đúng m số hạng, k chạy từ không đến m trừ một. Ma trận cấp hai kiểu một, một; không, một có m bằng hai, đó là dạng bốn. Ma trận cấp ba kiểu này có m bằng ba, đó là bài x năm. Nói chung ma trận cấp p có số một sát đường chéo thì m bằng p." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>$n=1$ ⇒ phải ra $A$ (góc $\binom12=0$). $n=2$ ⇒ góc $1$, hai ô sát $4$, đường chéo $4$.<br>Vết: $\operatorname{tr}A^n=3\cdot2^n$ ✔.</div>`,
            say: "Mẹo thử lại. Thay n bằng một, phải ra chính A, và ô góc bằng không vì tổ hợp một chập hai bằng không. Thay n bằng hai, phải ra ma trận bốn, bốn, một; không, bốn, bốn; không, không, bốn. Và vết của A mũ n, tức tổng ba phần tử chéo, phải bằng ba nhân hai mũ n. Ba phép thử này mất chưa đến nửa phút và bắt được hầu hết lỗi." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Cấu trúc của kết quả</span>Các ô trên mỗi đường song song với đường chéo <b>bằng nhau</b>: $(1,1)=(2,2)=(3,3)$ và $(1,2)=(2,3)$. Số hạng $N^k$ chỉ chiếm đường thứ $k$ phía trên đường chéo.</div>`,
            say: "Mẹo nhìn cấu trúc. Trong kết quả, các ô trên cùng một đường song song với đường chéo phải bằng nhau: ba ô chéo bằng nhau, hai ô sát trên đường chéo bằng nhau. Số hạng chứa N mũ k chỉ nằm trên đường thứ k phía trên đường chéo. Nhờ vậy em biết ngay mỗi số hạng của Newton ứng với vị trí nào, và nếu đáp số lệch cấu trúc này thì chắc chắn có lỗi." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Quên số hạng $\binom n2\lambda^{n-2}N^2$ vì chỉ nhớ công thức hai số hạng của Dạng 4.<br>② Viết $\binom n2 2^{n-2}$ thành $2^{n-2}\cdot n$ hoặc quên chia $2$.<br>③ Dùng Newton mà không nêu $2I$ giao hoán với $N$.</div>`,
            say: "Các bẫy hay gặp. Một: quên số hạng thứ ba, tổ hợp n chập hai nhân lambda mũ n trừ hai nhân N bình phương, vì chỉ nhớ công thức hai số hạng của ví dụ cấp hai. Hai: viết tổ hợp n chập hai thành n nhân hai mũ n trừ hai, quên chia cho hai. Ba: dùng Newton mà không nêu hai I giao hoán với N. Cả ba lỗi đều làm mất điểm, nhất là lỗi thứ ba vì đó là điều kiện của công thức." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy — nhớ lẫn</span>$A^n\neq\begin{pmatrix}2^n&1&0\\0&2^n&1\\0&0&2^n\end{pmatrix}$ — không được lũy thừa từng ô, và không được giữ nguyên các số $1$.<br>Thử $n=2$: góc phải của $A^2$ là $1$, ô sát là $4$, không phải $1$.</div>`,
            say: "Bẫy nhớ lẫn thứ hai. Có bạn cho rằng chỉ có đường chéo lũy thừa lên, còn các số một giữ nguyên. Sai. Thử n bằng hai là thấy ngay: A bình phương có ô sát đường chéo bằng bốn, không phải một, và ô góc bằng một chứ không phải không. Phép nhân ma trận trộn các ô với nhau, nên tuyệt đối không lũy thừa từng ô, trừ ma trận chéo." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài x5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Bước</b></td><td><b>Nội dung</b></td></tr><tr><td>1</td><td>$A=2I+N$, $N^2\neq O$, $N^3=O$</td></tr><tr><td>2</td><td>$2I$ giao hoán với $N$ ⇒ Newton</td></tr><tr><td>3</td><td>$A^n=2^nI+n2^{n-1}N+\binom n22^{n-2}N^2$</td></tr></table><div class="callout">Đáp số: đường chéo $2^n$; hai ô sát $n2^{n-1}$; ô góc $\frac{n(n-1)}2\,2^{n-2}$.</div>`,
            say: "Tóm tắt bài x năm. Bước một, tách A bằng hai I cộng N, tính N bình phương khác không, N lập phương bằng không. Bước hai, nêu hai I giao hoán với N và dùng Newton. Bước ba, ba số hạng: hai mũ n nhân I, n nhân hai mũ n trừ một nhân N, và tổ hợp n chập hai nhân hai mũ n trừ hai nhân N bình phương. Đường chéo hai mũ n, hai ô sát n hai mũ n trừ một, ô góc n n trừ một chia hai nhân hai mũ n trừ hai." },
          { html: R`<div class="callout">🎯 Đề thi: thấy đường chéo bằng nhau và số $1$ sát đường chéo ⇒ <b>$\lambda I+N$, Newton</b>. Luôn ghi câu “$\lambda I$ giao hoán với $N$”, rồi thử $n=1$ và $n=2$.<br>Xem thêm: video <b>Dạng 4</b> (cấp 2, bốn cách) và Bài 10 ý c).</div>`,
            say: "Chiến lược thi. Thấy đường chéo bằng nhau và các số một sát đường chéo thì nghĩ ngay đến lambda I cộng N rồi Newton. Luôn ghi câu lambda I giao hoán với N, và cuối cùng thử lại với n bằng một và n bằng hai. Em muốn xem bốn cách cho trường hợp cấp hai thì xem video Dạng bốn, hoặc ý c của Bài mười. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
