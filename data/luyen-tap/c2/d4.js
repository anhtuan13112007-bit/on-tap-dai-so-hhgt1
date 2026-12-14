/* Video giải bài — Chương 2, d4: Dạng 4 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d4"] = {
    id: "g-d4", title: "Dạng 4 — tính lũy thừa Aⁿ của ma trận: đoán rồi quy nạp, tách λI + N, đa thức triệt tiêu, phép trượt", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của Dạng 4", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 4 — Lũy thừa ma trận</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Tính $\begin{pmatrix}1&1\\0&1\end{pmatrix}^n$.</div>`,
            say: "Chào em. Đây là video về dạng bốn của chương hai: tính lũy thừa của ma trận, tức tính A mũ n. Ví dụ mẫu rất ngắn: tính ma trận một, một; không, một, mũ n. Đề chỉ có một dòng, nhưng cách làm của dạng này dùng đi dùng lại trong rất nhiều đề thi, nên thầy sẽ giải thật chậm và chỉ cho em bốn cách khác nhau." },
          { html: R`<div class="callout">Video này trả lời 3 câu hỏi:<br>① <b>Nhận ra</b> dạng $A^n$ và đoán nhanh nên dùng cách nào?<br>② Mỗi cách làm <b>thế nào</b>, mất bao lâu?<br>③ Cách nào <b>nhanh nhất</b> khi đi thi?</div><div class="chips"><span class="chip c1">Đoán + quy nạp</span><span class="chip c2">$I+N$, Newton</span><span class="chip c3">Đa thức triệt tiêu</span><span class="chip c4">Phép trượt</span></div>`,
            say: "Video trả lời ba câu hỏi. Một: nhìn đề lũy thừa, làm sao nhận ra nên dùng cách nào. Hai: mỗi cách làm thế nào và mất bao lâu. Ba: cách nào nhanh nhất khi đi thi. Có bốn cách: đoán rồi quy nạp, tách thành I cộng N rồi dùng nhị thức Newton, dùng đa thức triệt tiêu từ Bài mười tám, và nhìn hình học bằng phép trượt của chương bốn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu và các bước chung của dạng", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Khi nào nhận ra Dạng 4</span>Đề có: tính $A^n$, tính $A^{2026}$; chứng minh $A^k=I$; ma trận quay; tìm mọi $A$ với $A^2=I$.</div><div class="callout">Từ khóa: <b>số mũ tổng quát $n$</b> hoặc <b>số mũ rất lớn</b> ⇒ không thể nhân từng lần.</div>`,
            say: "Khi nào nhận ra dạng bốn. Đề yêu cầu tính A mũ n với n tổng quát, hoặc A mũ hai nghìn không trăm hai mươi sáu, hoặc chứng minh A mũ k bằng I, hoặc liên quan đến ma trận quay. Từ khóa là số mũ tổng quát hay rất lớn. Khi đó em không thể nhân từng lần, mà phải tìm quy luật hoặc tìm một cấu trúc để đi tắt." },
          { html: R`<div class="box sum"><span class="lbl">Các bước chung của dạng</span><div class="step"><b class="n">1</b><span>Tính $A^2,A^3$ (mục 2.6) để <b>đoán</b> quy luật: tuần hoàn? $A^2=cA$? dạng $\lambda^n,\ n\lambda^{n-1}$?</span></div><div class="step"><b class="n">2</b><span>Chứng minh bằng <b>quy nạp</b>: $A^{k+1}=A^k\cdot A$.</span></div><div class="step"><b class="n">3</b><span>Nếu $A=\lambda I+N$, $N^2=O$: $A^n=\lambda^nI+n\lambda^{n-1}N$.</span></div></div>`,
            say: "Ba bước chung của dạng, em chép lại. Một: tính A bình phương và A lập phương để đoán quy luật, xem có tuần hoàn không, có A bình phương bằng c nhân A không, hay có dạng lambda mũ n và n lambda mũ n trừ một. Hai: chứng minh quy luật bằng quy nạp. Ba: nếu A bằng lambda I cộng N với N bình phương bằng không thì dùng nhị thức Newton." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đoán + quy nạp — Ch. II §2.6</span><span class="chip c2">Cách 2: $I+N$, Newton — Ch. II §2.3</span></div><div class="chips"><span class="chip c3">Cách 3: $A^2-2A+I=O$ — Ch. II Bài 18</span><span class="chip c4">Cách 4: phép trượt — Ch. IV</span></div>`,
            say: "Bốn cách của dạng này, kèm kiến thức cần dùng. Cách một, tính vài lũy thừa đầu, đoán rồi quy nạp, dùng mục hai chấm sáu. Cách hai, tách A thành I cộng N rồi khai triển Newton, dùng mục hai chấm ba. Cách ba, dùng hệ thức bậc hai của ma trận cấp hai ở Bài mười tám. Cách bốn, nhìn A như một phép biến đổi của mặt phẳng, kiến thức chương bốn." },
          { html: R`<table class="mini"><tr><td><b>Nhìn cấu trúc</b></td><td><b>Đi tắt</b></td></tr><tr><td>$A^2=cA$</td><td>$A^n=c^{n-1}A$</td></tr><tr><td>$A^k=\pm I$</td><td>tuần hoàn, lấy dư</td></tr><tr><td>$A=\lambda I+N$, $N^m=O$</td><td>Newton, $m$ số hạng</td></tr><tr><td>$A$ chéo</td><td>mỗi ô chéo mũ $n$</td></tr></table>`,
            say: "Bảng nhìn cấu trúc, đây là thứ em phải thuộc. Nếu A bình phương bằng c nhân A thì A mũ n bằng c mũ n trừ một nhân A. Nếu A mũ k bằng cộng hoặc trừ I thì các lũy thừa tuần hoàn, ta lấy số mũ chia dư. Nếu A bằng lambda I cộng N mà N mũ m bằng không thì khai triển Newton chỉ còn m số hạng. Nếu A là ma trận chéo thì mỗi phần tử chéo được lũy thừa n." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho bốn cách", scenes: [
        { title: "Lũy thừa, quy nạp, giao hoán và Newton", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.6 — lũy thừa</span>$A^0=I$, $A^1=A$, $A^k=\underbrace{AA\cdots A}_{k\text{ lần}}$, nên $A^{k+1}=A^k\cdot A$.</div><div class="box thm"><span class="lbl">Quy nạp (lớp 11)</span>Kiểm $n=1$; giả sử đúng với $k$ ⇒ chứng minh cho $k+1$ ⇒ đúng với mọi $n\geq1$.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm sáu. A mũ không bằng I, A mũ một bằng A, A mũ k là tích k thừa số A. Vì vậy A mũ k cộng một bằng A mũ k nhân A. Phương pháp quy nạp em đã học ở lớp mười một: kiểm tra với n bằng một, giả sử đúng với k, rồi chứng minh đúng với k cộng một. Khi đó công thức đúng với mọi n từ một trở đi." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — giao hoán</span>$(\lambda I)M=\lambda M=M(\lambda I)$ với <b>mọi</b> ma trận $M$ cùng cấp. Tức $\lambda I$ giao hoán với mọi ma trận.</div><div class="callout">Nhưng hai ma trận bất kỳ $A,B$ thường <b>không</b> giao hoán: $AB\neq BA$.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm ba. Ma trận lambda I nhân với một ma trận M bất kỳ cùng cấp, dù nhân bên trái hay bên phải, đều cho lambda nhân M. Nói cách khác lambda I giao hoán với mọi ma trận. Nhưng hai ma trận bất kỳ thì nói chung không giao hoán, A B thường khác B A. Chính tính giao hoán của lambda I là chìa khóa của Cách hai." },
          { html: R`<div class="box thm"><span class="lbl">Nhị thức Newton (lớp 10)</span>Nếu $XY=YX$ thì$$(X+Y)^n=\sum_{k=0}^{n}\binom nkX^{n-k}Y^k$$</div><div class="callout">Ma trận $N$ có $N^2=O$ gọi là <b>lũy linh</b>: mọi số hạng có $N^k$, $k\geq2$, đều bằng $O$.</div>`,
            say: "Lý thuyết thứ ba, nhị thức Newton em đã học ở lớp mười. Nếu hai ma trận X và Y giao hoán, thì X cộng Y mũ n bằng tổng, k chạy từ không đến n, của tổ hợp n chập k nhân X mũ n trừ k nhân Y mũ k. Ma trận N mà bình phương bằng ma trận không gọi là lũy linh. Khi đó mọi số hạng chứa N mũ k, với k từ hai trở lên, đều bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 18 — cấp 2</span>Với $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ đặt $t=a+d$ (vết), $\delta=ad-bc$ (định thức):$$A^2-tA+\delta I=O$$</div>`,
            say: "Lý thuyết thứ tư, hệ thức ở Bài mười tám của chương hai. Với ma trận cấp hai a, b; c, d, đặt t là tổng hai phần tử chéo, gọi là vết, và delta là a d trừ b c, gọi là định thức. Khi đó A bình phương trừ t nhân A cộng delta nhân I bằng ma trận không. Đây là bài trong chính chương hai, không phải kiến thức bên ngoài giáo trình." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV — ma trận của ánh xạ</span>$f:K^2\to K^2$, $f(v)=Av$: cột $j$ của $A$ là ảnh của vectơ cơ sở $e_j$. Hợp $f\circ f\circ\cdots\circ f$ ($n$ lần) có ma trận $A^n$.</div>`,
            say: "Lý thuyết thứ năm, chương bốn. Ma trận A cấp hai xác định ánh xạ f biến vectơ v thành A nhân v. Cột thứ j của A chính là ảnh của vectơ cơ sở thứ j. Và khi ta áp dụng f liên tiếp n lần, ánh xạ hợp có ma trận là A mũ n, vì tích ma trận tương ứng với hợp ánh xạ. Cách bốn sẽ dùng đúng ý này." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đoán rồi quy nạp (≈ 4 phút)", title: "Tính $A^2,A^3$, đoán, chứng minh", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $A^2$, $A^3$ với $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, đoán $A^n$ rồi chứng minh bằng quy nạp.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tính A bình phương, A lập phương với A là ma trận một, một; không, một. Quan sát các phần tử, đoán công thức của A mũ n, rồi chứng minh bằng quy nạp. Làm xong, bấm tiếp để đối chiếu với lời giải của thầy.", wait: 120 },
          { html: R`$$A^2=A\cdot A=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}$$<div class="callout">Dòng 1 × cột 1: $1\cdot1+1\cdot0=1$.<br>Dòng 1 × cột 2: $1\cdot1+1\cdot1=2$.</div>`,
            say: "Bước một, tính A bình phương bằng A nhân A, theo quy tắc dòng nhân cột. Ô góc trên trái: dòng một nhân cột một, một nhân một cộng một nhân không, bằng một. Ô góc trên phải: dòng một nhân cột hai, một nhân một cộng một nhân một, bằng hai. Em nhớ đọc từng phép nhân ra miệng để khỏi nhầm dòng với cột." },
          { html: R`<div class="callout">Dòng 2 × cột 1: $0\cdot1+1\cdot0=0$.<br>Dòng 2 × cột 2: $0\cdot1+1\cdot1=1$.</div>$$A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$$`,
            say: "Hai ô còn lại. Ô dưới trái: không nhân một cộng một nhân không, bằng không. Ô dưới phải: không nhân một cộng một nhân một, bằng một. Vậy A bình phương là ma trận một, hai; không, một. Em thấy chỉ có số ở góc trên bên phải thay đổi, từ một thành hai." },
          { html: R`$$A^3=A^2\cdot A=\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&3\\0&1\end{pmatrix}$$<div class="callout">Ô $(1,2)$: $1\cdot1+2\cdot1=3$.</div>`,
            say: "Bước hai, A lập phương bằng A bình phương nhân A. Ô góc trên phải: một nhân một cộng hai nhân một, bằng ba. Ba ô còn lại tính tương tự, vẫn là một, không, một. Vậy A lập phương là một, ba; không, một. Số ở góc trên phải lần lượt là một, hai, ba, đúng bằng số mũ." },
          { html: R`<div class="box ex"><span class="lbl">Đoán</span>$A^1,A^2,A^3$ có góc phải trên là $1,2,3$, các ô khác giữ nguyên:$$A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$$Đây mới chỉ là <b>dự đoán</b>, chưa phải chứng minh.</div>`,
            say: "Bước ba, đoán. Từ ba lũy thừa đầu, ta đoán A mũ n bằng ma trận một, n; không, một. Thầy nhấn mạnh: đây mới chỉ là dự đoán dựa trên vài trường hợp, chưa phải chứng minh. Bài thi tự luận không cho điểm phần đoán này, em bắt buộc phải chứng minh bằng quy nạp, nếu không sẽ mất gần hết điểm của câu." },
          { html: R`<div class="box pf"><span class="lbl">Quy nạp — cơ sở</span>$n=1$: $\begin{pmatrix}1&1\\0&1\end{pmatrix}=A$ ✔.<br><span class="lbl">Giả thiết</span>Với $n=k$: $A^k=\begin{pmatrix}1&k\\0&1\end{pmatrix}$.</div>`,
            say: "Chứng minh quy nạp. Cơ sở: với n bằng một, ma trận một, một; không, một chính là A, đúng. Giả thiết quy nạp: giả sử công thức đúng với n bằng k, tức là A mũ k bằng ma trận một, k; không, một. Bước tiếp theo, ta chứng minh công thức đúng với n bằng k cộng một." },
          { html: R`$$A^{k+1}=A^k\cdot A=\begin{pmatrix}1&k\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&k+1\\0&1\end{pmatrix}$$<div class="callout">Ô $(1,2)$: $1\cdot1+k\cdot1=k+1$. Dùng $A^{k+1}=A^kA$ (mục 2.6).</div>`,
            say: "Bước quy nạp. A mũ k cộng một bằng A mũ k nhân A, theo định nghĩa lũy thừa. Nhân hai ma trận, ô góc trên phải là một nhân một cộng k nhân một, bằng k cộng một. Các ô còn lại vẫn là một, không, một. Vậy A mũ k cộng một là ma trận một, k cộng một; không, một. Công thức đúng với k cộng một." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$$A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}\quad(n\geq1)$$</div><div class="callout">Thử nhanh: $n=2$ ⇒ $\begin{pmatrix}1&2\\0&1\end{pmatrix}$ trùng $A^2$ ở trên ✔.</div>`,
            say: "Kết luận cách một: A mũ n bằng ma trận một, n; không, một, với mọi n nguyên dương. Thử nhanh với n bằng hai ra đúng ma trận A bình phương đã tính. Cách này an toàn, mọi ma trận đều làm được, nhưng nó tốn thời gian ở chỗ đoán và chứng minh: khoảng bốn phút cho ma trận bé như thế này." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tách I + N, nhị thức Newton (≈ 2 phút)", title: "Cách nhanh cho ma trận có dạng λI + N", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $A=I+N$ với $N$ nào đó. Tính $N^2$, rồi dùng nhị thức Newton để tính $A^n$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết A bằng I cộng N, hỏi N là ma trận nào. Tính N bình phương. Sau đó dùng nhị thức Newton để khai triển I cộng N mũ n. Gợi ý: để dùng Newton, em phải nói được vì sao I và N giao hoán.", wait: 90 },
          { html: R`$$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}+\begin{pmatrix}0&1\\0&0\end{pmatrix}=I+N$$<div class="callout">Lấy $A$ trừ $I$: chỉ còn số $1$ ở ô $(1,2)$.</div>`,
            say: "Bước một, tách ma trận. Lấy A trừ I, ta được ma trận không, một; không, không, chỉ còn số một ở góc trên bên phải. Gọi ma trận đó là N. Vậy A bằng I cộng N. Chọn lambda bằng một vì các phần tử trên đường chéo của A đều bằng một. Thấy đường chéo bằng nhau, em nên nghĩ ngay đến cách tách này." },
          { html: R`$$N^2=\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O$$<div class="callout">Ô $(1,2)$: $0\cdot1+1\cdot0=0$. Các ô khác cũng bằng $0$.</div>`,
            say: "Bước hai, tính N bình phương. Ô góc trên phải: dòng một của N là không, một; cột hai của N là một, không. Không nhân một cộng một nhân không, bằng không. Ba ô còn lại cũng đều bằng không. Vậy N bình phương bằng ma trận không, N là ma trận lũy linh. Đây là điều kiện cốt lõi để Cách hai chạy." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao dùng được Newton</span>$IN=N=NI$ (mục 2.3: $I$ giao hoán với mọi ma trận) ⇒$$(I+N)^n=\sum_{k=0}^{n}\binom nkI^{n-k}N^k$$</div>`,
            say: "Bước ba, giải thích vì sao dùng được nhị thức Newton. I nhân N bằng N, và N nhân I cũng bằng N, nên I và N giao hoán, theo mục hai chấm ba. Chỉ khi giao hoán em mới được khai triển như số thực. Câu này em nên ghi vào bài thi, vì đó là chỗ giáo viên chấm kiểm tra. Khi đó I cộng N mũ n là tổng k từ không đến n của tổ hợp n chập k nhân N mũ k." },
          { html: R`$N^k=O$ với mọi $k\geq2$, nên chỉ còn hai số hạng đầu:$$A^n=I+nN$$<div class="callout">$\binom n0=1$ nhân $I$; $\binom n1=n$ nhân $N$.</div>`,
            say: "Bước bốn, rút gọn. N bình phương bằng không nên N mũ k cũng bằng không với mọi k từ hai trở lên. Tổng chỉ còn hai số hạng: số hạng k bằng không là tổ hợp n chập không bằng một nhân I, và số hạng k bằng một là n nhân N. Vậy A mũ n bằng I cộng n nhân N. Không cần đoán, không cần quy nạp." },
          { html: R`$$A^n=\begin{pmatrix}1&0\\0&1\end{pmatrix}+n\begin{pmatrix}0&1\\0&0\end{pmatrix}=\begin{pmatrix}1&n\\0&1\end{pmatrix}$$<div class="callout">Trùng Cách 1 ✔ — nhưng chỉ ≈ 2 phút.</div>`,
            say: "Bước năm, thay số. I là ma trận một, không; không, một, còn n nhân N là ma trận không, n; không, không. Cộng lại ta được ma trận một, n; không, một. Trùng với kết quả của Cách một, nhưng em chỉ mất khoảng hai phút và không phải lo chứng minh quy nạp. Đây là cách thầy khuyên em dùng ở bài này." },
          { html: R`<div class="box ex"><span class="lbl">Mở rộng — $A=\lambda I+N$, $N^2=O$</span>$$A^n=\lambda^nI+n\lambda^{n-1}N$$Ví dụ $\begin{pmatrix}3&1\\0&3\end{pmatrix}^n=\begin{pmatrix}3^n&n3^{n-1}\\0&3^n\end{pmatrix}$.</div>`,
            say: "Mở rộng cho dạng tổng quát. Nếu A bằng lambda I cộng N với N bình phương bằng không, thì A mũ n bằng lambda mũ n nhân I, cộng n nhân lambda mũ n trừ một nhân N. Ví dụ ma trận ba, một; không, ba mũ n bằng ma trận ba mũ n, n nhân ba mũ n trừ một; không, ba mũ n. Với lambda bằng một, ta quay về ví dụ của chúng ta." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đa thức triệt tiêu từ Bài 18 (≈ 4 phút)", title: "$A^2=2A-I$ rồi quy nạp theo $A$ và $I$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tính vết và định thức của $A$, viết hệ thức Bài 18, rút $A^2$ theo $A$ và $I$. Thử chứng minh $A^n=nA-(n-1)I$.</div>`,
            say: "Cách ba, dùng đa thức triệt tiêu của Bài mười tám. Em hãy dừng video và thử làm theo cách này trước. Tính vết và định thức của A, viết hệ thức A bình phương trừ vết nhân A cộng định thức nhân I bằng không, rồi rút A bình phương theo A và I. Sau đó thử chứng minh A mũ n bằng n A trừ n trừ một I.", wait: 120 },
          { html: R`Vết $t=1+1=2$; định thức $\delta=1\cdot1-1\cdot0=1$.$$A^2-2A+I=O$$`,
            say: "Bước một. Vết của A bằng một cộng một, bằng hai. Định thức của A bằng một nhân một trừ một nhân không, bằng một. Thay vào hệ thức Bài mười tám: A bình phương trừ hai A cộng I bằng ma trận không. Hệ thức này đúng với mọi ma trận cấp hai, và mỗi ma trận cấp hai có một hệ thức riêng như vậy." },
          { html: R`Kiểm: $A^2-2A+I=\begin{pmatrix}1&2\\0&1\end{pmatrix}-\begin{pmatrix}2&2\\0&2\end{pmatrix}+\begin{pmatrix}1&0\\0&1\end{pmatrix}=O$ ✔.$$\Longrightarrow\ A^2=2A-I$$`,
            say: "Kiểm tra bằng số, dùng A bình phương đã tính ở Cách một. Ma trận một, hai; không, một, trừ ma trận hai, hai; không, hai, cộng ma trận một, không; không, một. Ô góc trên trái: một trừ hai cộng một bằng không. Ô góc trên phải: hai trừ hai bằng không. Các ô còn lại cũng bằng không. Vậy A bình phương bằng hai A trừ I." },
          { html: R`<div class="box pf"><span class="lbl">Khẳng định</span>$A^n=nA-(n-1)I$ với mọi $n\geq1$.</div>$n=1$: $1\cdot A-0\cdot I=A$ ✔.<br>Giả sử đúng với $n=k$: $A^k=kA-(k-1)I$.`,
            say: "Khẳng định cần chứng minh: A mũ n bằng n nhân A trừ n trừ một nhân I. Thầy đoán công thức này từ A bình phương bằng hai A trừ I: với n bằng hai ta có hai A trừ một I, đúng. Cơ sở quy nạp: n bằng một, một nhân A trừ không nhân I bằng A, đúng. Giả thiết: A mũ k bằng k nhân A trừ k trừ một nhân I." },
          { html: R`$$A^{k+1}=A\cdot A^k=kA^2-(k-1)A=k(2A-I)-(k-1)A$$$$=(2k-k+1)A-kI=(k+1)A-kI$$`,
            say: "Bước quy nạp. A mũ k cộng một bằng A nhân A mũ k, bằng k nhân A bình phương trừ k trừ một nhân A. Thay A bình phương bằng hai A trừ I: k nhân hai A trừ I, trừ k trừ một nhân A. Gom hệ số của A: hai k trừ k cộng một, bằng k cộng một. Còn lại trừ k nhân I. Vậy A mũ k cộng một bằng k cộng một nhân A trừ k nhân I, đúng công thức." },
          { html: R`$$A^n=nA-(n-1)I=\begin{pmatrix}n&n\\0&n\end{pmatrix}-\begin{pmatrix}n-1&0\\0&n-1\end{pmatrix}=\begin{pmatrix}1&n\\0&1\end{pmatrix}$$<div class="callout">Trùng Cách 1, 2 ✔.</div>`,
            say: "Thay A bằng ma trận một, một; không, một. n nhân A là ma trận n, n; không, n. Trừ ma trận n trừ một trên đường chéo. Ô góc trên trái: n trừ n trừ một, bằng một. Ô góc trên phải: n trừ không, bằng n. Ô dưới phải bằng một. Vậy A mũ n là ma trận một, n; không, một, trùng hai cách trước." },
          { html: R`<div class="callout"><b>Đánh giá Cách 3:</b> vẫn phải quy nạp, nên không nhanh hơn Cách 1 ở bài này (≈ 4 phút). Nhưng <b>dùng được cho mọi ma trận $2\times2$</b>, kể cả khi không có dạng $\lambda I+N$: luôn có $A^n=\alpha_nA+\beta_nI$.</div>`,
            say: "Đánh giá Cách ba. Em vẫn phải quy nạp, nên ở bài này nó không nhanh hơn Cách một, khoảng bốn phút. Ưu điểm là cách này dùng được cho mọi ma trận cấp hai bất kỳ, kể cả ma trận không có dạng lambda I cộng N. Với ma trận cấp hai nào cũng có A mũ n bằng alpha n nhân A cộng beta n nhân I, và hai dãy hệ số tính được từ hệ thức của Bài mười tám." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Phép trượt, Chương IV (≈ 1 phút để đoán)", title: "Nhìn $A$ như một phép biến đổi của mặt phẳng", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Tính $A\binom xy$. Mỗi lần nhân với $A$, tọa độ đổi thế nào? Làm $n$ lần thì thành gì?</div>`,
            say: "Cách bốn, nhìn hình học. Em hãy dừng video và thử làm theo cách này trước. Tính A nhân vectơ cột x, y. Mỗi lần nhân với A thì tọa độ thay đổi thế nào? Nếu làm n lần liên tiếp thì vectơ thành gì? Từ đó đọc ra ma trận A mũ n. Cách này dùng để đoán rất nhanh, mất khoảng một phút.", wait: 60 },
          { html: R`$$A\binom xy=\begin{pmatrix}1&1\\0&1\end{pmatrix}\binom xy=\binom{x+y}{y}$$<div class="callout">Mỗi lần: tọa độ đầu <b>cộng thêm $y$</b>, tọa độ sau giữ nguyên ⇒ phép <b>trượt ngang</b>.</div>`,
            say: "Bước một. A nhân x, y bằng x cộng y, y. Dòng một của A là một, một nên cho x cộng y; dòng hai là không, một nên cho y. Vậy mỗi lần nhân với A, tọa độ thứ nhất cộng thêm y, còn tọa độ thứ hai giữ nguyên. Về hình học đây là phép trượt ngang: mỗi điểm bị đẩy sang phải một đoạn bằng độ cao của nó." },
          { html: R`Áp dụng $n$ lần: $y$ không đổi, mỗi lần cộng $y$:$$A^n\binom xy=\binom{x+ny}{y}$$`,
            say: "Bước hai. Áp dụng phép trượt n lần liên tiếp. Vì tọa độ thứ hai y không đổi, mỗi lần tọa độ thứ nhất lại cộng thêm đúng y. Sau n lần, tọa độ thứ nhất là x cộng n nhân y. Vậy A mũ n nhân x, y bằng x cộng n y, y. Đây là chỗ dùng ý của chương bốn: A mũ n là ma trận của phép hợp n lần." },
          { html: R`Cột 1 của $A^n$ = ảnh của $e_1=\binom10$: $\binom{1}{0}$.<br>Cột 2 của $A^n$ = ảnh của $e_2=\binom01$: $\binom{n}{1}$.$$A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$$`,
            say: "Bước ba, đọc ma trận. Cột một của A mũ n là ảnh của vectơ e một, bằng một, không: thay x bằng một, y bằng không, được một, không. Cột hai là ảnh của e hai, bằng không, một: thay x bằng không, y bằng một, được n, một. Ghép hai cột lại, A mũ n là ma trận một, n; không, một, đúng như ba cách trước." },
          { html: R`<div class="callout"><b>Lưu ý khi thi:</b> Cách 4 để <b>đoán</b> công thức trong 1 phút. Bài tự luận cần chứng minh chặt thì trình bày lại bằng Cách 1 hoặc Cách 2.</div>`,
            say: "Lưu ý quan trọng. Cách bốn giúp em đoán công thức rất nhanh, chỉ khoảng một phút, và giúp hiểu vì sao A mũ n có dạng đó. Nhưng khi làm bài tự luận, em phải trình bày lại bằng quy nạp ở Cách một hoặc bằng Newton ở Cách hai. Cách này chỉ nên dùng làm bước đoán và bước thử lại, đừng coi nó là lời giải hoàn chỉnh." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Đoán + quy nạp</td><td>II §2.6</td><td>≈ 4 phút</td></tr><tr><td>2. $I+N$, Newton</td><td>II §2.3</td><td>≈ 2 phút</td></tr><tr><td>3. $A^2-2A+I=O$</td><td>II Bài 18</td><td>≈ 4 phút</td></tr><tr><td>4. Phép trượt</td><td>IV</td><td>≈ 1 phút (đoán)</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Cách một, đoán rồi quy nạp, dùng mục hai chấm sáu của chương hai, khoảng bốn phút. Cách hai, tách I cộng N rồi Newton, dùng mục hai chấm ba, khoảng hai phút. Cách ba, đa thức triệt tiêu của Bài mười tám, khoảng bốn phút. Cách bốn, phép trượt của chương bốn, khoảng một phút nhưng chỉ để đoán, chưa phải lời giải đầy đủ." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span>Ma trận $\lambda I+N$ với $N^2=O$ ⇒ <b>Cách 2</b>: một dòng, nhớ ghi “vì $\lambda I$ giao hoán với $N$”. Cách 4 để thử lại, Cách 1 làm dự phòng.</div>`,
            say: "Cho ví dụ này, cách nhanh nhất là Cách hai. Ma trận có đường chéo bằng nhau và chỉ một số khác không ở trên đường chéo, nên là lambda I cộng N với N lũy linh. Em chỉ cần viết I cộng N, tính N bình phương bằng không, ghi câu vì I giao hoán với N, rồi khai triển Newton. Cách bốn dùng để đoán và thử lại, còn Cách một là phương án dự phòng khi không nhìn ra cấu trúc." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp $A^n$</span>① <b>Tính $A^2$ trước.</b><br>② $A^2=cA$ ⇒ $A^n=c^{n-1}A$.<br>③ $A^k=\pm I$ ⇒ tuần hoàn, lấy $n$ chia dư $k$.<br>④ $A=\lambda I+N$ ⇒ Newton.<br>⑤ Không có cấu trúc ⇒ đoán + quy nạp.</div>`,
            say: "Quy tắc chung khi gặp lũy thừa, em chép lại. Một: luôn tính A bình phương trước, chỉ mất ít thời gian mà cho em biết cấu trúc. Hai: nếu A bình phương bằng c nhân A thì A mũ n bằng c mũ n trừ một nhân A. Ba: nếu A mũ k bằng cộng hoặc trừ I thì tuần hoàn, lấy số mũ chia dư. Bốn: nếu A bằng lambda I cộng N thì dùng Newton. Năm: không có cấu trúc thì đoán rồi quy nạp." },
          { html: R`<div class="box ex"><span class="lbl">Hai ví dụ nhìn nhanh</span>$E=\begin{pmatrix}1&1\\1&1\end{pmatrix}$: $E^2=\begin{pmatrix}2&2\\2&2\end{pmatrix}=2E$ ⇒ $E^n=2^{n-1}E$.<br>$Q=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$: $Q^2=-I$ ⇒ $Q^4=I$ ⇒ $Q^{2026}=Q^2=-I$ vì $2026=4\cdot506+2$.</div>`,
            say: "Hai ví dụ để thấy quy tắc chạy ra sao. Ma trận E toàn số một cấp hai có E bình phương bằng hai E, nên E mũ n bằng hai mũ n trừ một nhân E. Ma trận Q là không, trừ một; một, không có Q bình phương bằng trừ I, nên Q mũ bốn bằng I. Hai nghìn không trăm hai mươi sáu bằng bốn nhân năm trăm lẻ sáu cộng hai, nên Q mũ hai nghìn không trăm hai mươi sáu bằng Q bình phương, bằng trừ I. Hai bài này làm chưa đến một phút." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Thay $n=0$ phải ra $I$, thay $n=1$ phải ra $A$, thay $n=2$ phải ra $A^2$ vừa tính.<br>$\begin{pmatrix}1&n\\0&1\end{pmatrix}$: $n=0$ ⇒ $I$ ✔; $n=1$ ⇒ $A$ ✔.</div>`,
            say: "Mẹo thử lại mười giây. Sau khi có công thức A mũ n, thay n bằng không phải ra ma trận đơn vị I, thay n bằng một phải ra chính A, và thay n bằng hai phải ra A bình phương em vừa tính. Với công thức của chúng ta, n bằng không cho một, không; không, một, đúng I. n bằng một cho một, một; không, một, đúng A. Hai phép thử này bắt được hầu hết lỗi tính toán." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Ma trận tam giác</span>Đường chéo của $A^n$ là <b>lũy thừa $n$ của các phần tử chéo</b> của $A$. Ở đây $1^n=1$ nên đường chéo vẫn là $1,1$ ✔.</div>`,
            say: "Mẹo thứ hai cho ma trận tam giác, tức ma trận có các số không nằm hết bên dưới hoặc bên trên đường chéo. Đường chéo của A mũ n luôn bằng các phần tử chéo của A, mỗi số lũy thừa n. Ở đây các phần tử chéo là một và một, một mũ n bằng một, nên đường chéo của kết quả vẫn là một và một. Nếu đáp số của em có đường chéo khác thì chắc chắn sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — lũy thừa từng phần tử</span>$\begin{pmatrix}1&1\\0&1\end{pmatrix}^n\ne\begin{pmatrix}1^n&1^n\\0^n&1^n\end{pmatrix}$. Phép nhân ma trận <b>không</b> phải nhân từng ô. Thử $n=2$: $A^2$ có ô $(1,2)$ bằng $2$, không phải $1$.</div>`,
            say: "Bẫy thứ nhất, lỗi rất hay gặp ở sinh viên năm nhất: lũy thừa từng phần tử của ma trận. Nhiều bạn viết A mũ n bằng ma trận một mũ n, một mũ n; không mũ n, một mũ n. Sai hoàn toàn, vì phép nhân ma trận không phải nhân từng ô. Em thử n bằng hai: A bình phương có ô góc trên phải bằng hai, không phải một. Chỉ ma trận chéo mới được lũy thừa từng ô." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — Newton khi không giao hoán</span>$(A+B)^n$ khai triển như số thực <b>chỉ khi</b> $AB=BA$. Với $A=\lambda I+N$ thì đúng, vì $\lambda I$ giao hoán với mọi ma trận. Hãy ghi câu này vào bài.</div>`,
            say: "Bẫy thứ hai: dùng nhị thức Newton khi hai ma trận không giao hoán. Với hai ma trận bất kỳ A và B, A cộng B bình phương bằng A bình phương cộng A B cộng B A cộng B bình phương, và không thể gộp A B với B A. Cách hai đúng vì I giao hoán với mọi ma trận. Khi viết bài, em nhớ ghi rõ câu giải thích này, vì đó là chỗ giáo viên trừ điểm nếu thiếu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — đoán mà không chứng minh</span>Đoán từ $A^2,A^3$ chưa phải chứng minh. Bài tự luận phải có <b>quy nạp</b> (Cách 1, 3) hoặc <b>lập luận Newton</b> (Cách 2). Đừng quên kiểm cơ sở $n=1$.</div>`,
            say: "Bẫy thứ ba: chỉ đoán mà không chứng minh. Quy luật nhìn đúng với ba trường hợp đầu chưa chắc đúng mãi mãi. Trong bài tự luận, em phải có quy nạp hoặc lập luận Newton có nêu điều kiện giao hoán. Và trong quy nạp, đừng quên bước cơ sở n bằng một. Thiếu cơ sở là mất điểm dù bước sau làm đúng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 4", scenes: [
        { title: "Tóm tắt dạng bài", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Nhìn thấy</b></td><td><b>Dùng</b></td></tr><tr><td>$A=\lambda I+N$, $N^2=O$</td><td>$\lambda^nI+n\lambda^{n-1}N$</td></tr><tr><td>$A^2=cA$</td><td>$A^n=c^{n-1}A$</td></tr><tr><td>$A^k=\pm I$</td><td>tuần hoàn</td></tr><tr><td>không cấu trúc</td><td>đoán + quy nạp</td></tr></table><div class="callout">Ví dụ mẫu: $\begin{pmatrix}1&1\\0&1\end{pmatrix}^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.</div>`,
            say: "Tóm tắt dạng bốn. Ma trận có dạng lambda I cộng N với N bình phương bằng không thì A mũ n bằng lambda mũ n I cộng n lambda mũ n trừ một N. Nếu A bình phương bằng c A thì A mũ n bằng c mũ n trừ một nhân A. Nếu A mũ k bằng cộng hoặc trừ I thì tuần hoàn. Không có cấu trúc thì đoán rồi quy nạp. Với ví dụ mẫu, A mũ n là ma trận một, n; không, một." },
          { html: R`<div class="callout">🎯 Đề thi: <b>tính $A^2$ ngay</b> để lộ cấu trúc. Chọn cách theo cấu trúc, <b>chứng minh</b> (quy nạp hoặc Newton có giao hoán), rồi <b>thử $n=0,1,2$</b>.<br>Cùng dạng: Bài x5 ($2I+N$ với $N^3=O$), Bài 10 ý c), Bài 11.</div>`,
            say: "Chiến lược thi cho dạng này. Việc đầu tiên là tính A bình phương để lộ cấu trúc. Chọn cách theo cấu trúc, rồi chứng minh bằng quy nạp hoặc bằng Newton có nói đến tính giao hoán. Cuối cùng thử lại với n bằng không, một và hai. Em muốn luyện thêm thì xem Bài x năm, ma trận hai I cộng N với N lập phương bằng không, hoặc Bài mười ý c. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
