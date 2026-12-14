/* Video giải bài — Chương 2, e7: Bài 7 — Giáo trình (A^2+I khác O khi n lẻ) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e7"] = {
    id: "g-e7", title: "Bài 7 — chứng minh A bình phương cộng I khác O khi n lẻ (phản chứng bằng định thức)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 7 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh rằng $A^2+I\neq O$ nếu $A$ là $n\times n$ ma trận thực và $n$ là số lẻ.</div>`,
            say: "Chào em. Đây là video của bài bảy, chương hai, trong giáo trình. Đề yêu cầu chứng minh rằng A bình phương cộng I khác ma trận không, nếu A là ma trận thực cấp n nhân n và n là số lẻ. Đây là một bài chứng minh, không phải bài tính, nên điều quan trọng là tìm ra ý tưởng. Thầy sẽ đi chậm từng bước và chỉ ra vì sao hai chữ thực và lẻ đều không thể bỏ." },
          { html: R`<div class="chips"><span class="chip c1">$A$ ma trận <b>thực</b></span><span class="chip c2">$n$ <b>lẻ</b></span><span class="chip c3">Cần chứng minh: $\neq O$</span></div><div class="callout">Hai giả thiết “thực” và “lẻ” chắc chắn đều được dùng. Hãy tự hỏi: <b>phép toán nào làm lộ ra tính chẵn lẻ của $n$?</b></div>`,
            say: "Thầy gạch chân ba chỗ. Thứ nhất, A là ma trận thực, mọi phần tử là số thực. Thứ hai, n là số lẻ. Thứ ba, ta phải chứng minh một điều khác không, nghĩa là có ít nhất một phần tử của A bình phương cộng I khác không. Trong một bài chứng minh, mọi giả thiết đề cho đều phải được dùng. Hãy tự hỏi phép toán nào có thể làm lộ ra tính chẵn lẻ của n. Câu trả lời là định thức." },
          { html: R`<div class="box ex"><span class="lbl">Thử với $n$ nhỏ</span>$n=1$: $A=(a)$, $a^2+1\ge1>0$ nên $A^2+I\neq O$ ✔.<br>$n=2$ <b class="bad">không đúng</b>: $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ có $A^2=-I$.</div>`,
            say: "Thử với n nhỏ cho chắc. Với n bằng một, A là một số a, và a bình phương cộng một lớn hơn hoặc bằng một nên khác không. Đúng. Với n bằng hai, mệnh đề sai: lấy A là không, trừ một, một, không, tính ra A bình phương bằng trừ ma trận đơn vị, tức là A bình phương cộng I bằng không. Vậy giả thiết n lẻ là thật sự cần thiết, và lời giải phải dùng đến nó." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 và hai cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 3: tính chất phép nhân, phản ví dụ</span><span class="chip c2">Chứng minh “$\neq$” ⇒ phản chứng</span><span class="chip c3">Lẻ + thực ⇒ định thức</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng ba, tính chất của phép nhân ma trận. Muốn chứng minh một điều khác thì cách tự nhiên nhất là phản chứng: giả sử bằng, rồi dẫn tới điều vô lý. Và dấu hiệu lẻ cộng thực gợi ý ngay công cụ định thức, vì định thức của trừ đơn vị cấp n là trừ một mũ n, phụ thuộc chẵn lẻ của n." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: lấy định thức hai vế — Ch. V §2</span><span class="chip c2">Cách 2: giá trị riêng thực — ngoài giáo trình</span></div>`,
            say: "Có hai cách. Cách một, lấy định thức hai vế của đẳng thức A bình phương bằng trừ đơn vị, dùng kiến thức chương năm, tính chất định thức của tích. Cách hai, dùng giá trị riêng thực: một đa thức thực bậc lẻ luôn có nghiệm thực. Thầy nói rõ: cách hai nằm ngoài giáo trình, em chỉ nên xem để hiểu sâu hơn, còn khi thi hãy dùng cách một, ngắn hơn nhiều." },
          { html: R`<div class="box warn"><span class="lbl">Khung phản chứng</span>Giả sử $A^2+I=O$ ⇒ $A^2=-I_n$ ⇒ (biến đổi hai vế) ⇒ <b>mâu thuẫn</b> ⇒ $A^2+I\neq O$.</div>`,
            say: "Khung của bài phản chứng, em chép vào vở. Giả sử A bình phương cộng I bằng ma trận không. Chuyển vế thành A bình phương bằng trừ ma trận đơn vị. Biến đổi hai vế bằng một phép toán nào đó, ở đây là định thức, cho đến khi có mâu thuẫn. Từ mâu thuẫn ta kết luận giả sử sai, nên A bình phương cộng I khác không. Giờ ta nhắc lại lý thuyết cần dùng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Định thức của tích; định thức của $cI_n$; giá trị riêng", scenes: [
        { title: "Nhắc lại các công cụ cho hai cách", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2 — định thức của tích</span>$$\det(AB)=\det A\cdot\det B$$ Hệ quả: $\det(A^2)=(\det A)^2$. Nếu $A$ có phần tử <b>thực</b> thì $\det A$ là số thực (tổng các tích của phần tử).</div>`,
            say: "Công cụ thứ nhất, chương năm, mục hai: định thức của tích bằng tích các định thức. Với A nhân A thì định thức của A bình phương bằng định thức của A, bình phương. Thêm một ý nhỏ: định thức được định nghĩa bằng tổng của các tích phần tử của ma trận, nên nếu mọi phần tử của A là số thực thì định thức của A cũng là số thực. Đó là chỗ dùng giả thiết thực." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V — ma trận chéo / tam giác</span>$\det$ = tích các phần tử trên đường chéo. Vậy $$\det(cI_n)=c^n,\qquad\det(-I_n)=(-1)^n$$</div>`,
            say: "Công cụ thứ hai, cũng ở chương năm: định thức của ma trận chéo hoặc ma trận tam giác bằng tích các phần tử trên đường chéo. Ma trận c nhân đơn vị cấp n có n phần tử chéo bằng c, nên định thức bằng c mũ n. Với c bằng trừ một, định thức của trừ đơn vị cấp n bằng trừ một mũ n. Ví dụ cấp ba: trừ một nhân trừ một nhân trừ một, bằng trừ một." },
          { html: R`<div class="box thm"><span class="lbl">$(-1)^n$ phụ thuộc chẵn lẻ</span>$n$ lẻ: $(-1)^n=-1$.<br>$n$ chẵn: $(-1)^n=+1$.<br>Số thực bình phương luôn $\ge0$.</div>`,
            say: "Công cụ thứ ba là hai sự thật rất đơn giản. Một, trừ một mũ n bằng trừ một khi n lẻ và bằng một khi n chẵn. Hai, bình phương của một số thực luôn lớn hơn hoặc bằng không. Hai sự thật này gặp nhau ở chỗ: một số thực bình phương không thể bằng trừ một. Đó chính là mâu thuẫn ta sẽ tìm. Bây giờ làm cách một." },
          { html: R`<div class="box def"><span class="lbl">Cho Cách 2 — ngoài giáo trình</span>$p(\lambda)=\det(A-\lambda I)$: đa thức bậc $n$. Đa thức thực bậc <b>lẻ</b> có nghiệm thực (Ch. 0). $\det(A-\lambda I)=0$ ⇒ tồn tại $v\neq0$: $Av=\lambda v$ (Ch. V, Ch. IV).</div>`,
            say: "Để chuẩn bị cho cách hai, nhắc các công cụ. Đa thức đặc trưng p của lambda bằng định thức của A trừ lambda nhân đơn vị, là đa thức bậc n. Đa thức hệ số thực bậc lẻ luôn có nghiệm thực, kiến thức của chương không. Nếu định thức bằng không thì ma trận không khả nghịch, hệ thuần nhất có nghiệm khác không, tức tồn tại vectơ v khác không với A v bằng lambda v. Phần này nằm ngoài giáo trình." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Lấy định thức hai vế", title: "Phản chứng: $(\\det A)^2\\ge0$ nhưng $\\det(-I_n)=-1$ (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giả sử $A^2+I=O$. Chuyển vế, lấy định thức hai vế, tính từng vế, tìm mâu thuẫn.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Giả sử A bình phương cộng I bằng ma trận không. Chuyển vế để có A bình phương bằng trừ đơn vị. Lấy định thức hai vế, tính riêng vế trái và vế phải. Em để ý: ở đâu dùng đến n lẻ, ở đâu dùng đến thực. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử ngược lại: $A^2+I=O$.</span></div>$$A^2=-I_n$$`,
            say: "Bước một, phản chứng. Giả sử điều ta cần chứng minh là sai, tức là A bình phương cộng I bằng ma trận không. Chuyển I sang vế phải: A bình phương bằng trừ ma trận đơn vị cấp n. Phép chuyển vế này hợp lệ vì phép cộng ma trận có phần tử đối giống như phép cộng số." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy định thức hai vế.</span></div>$$\det(A^2)=\det(-I_n)$$`,
            say: "Bước hai, lấy định thức của cả hai vế. Hai ma trận bằng nhau thì định thức bằng nhau, nên ta có định thức của A bình phương bằng định thức của trừ đơn vị cấp n. Từ đây tính hai vế độc lập với nhau. Vế trái xử lý bằng định thức của tích, vế phải xử lý bằng định thức của ma trận chéo." },
          { html: R`<div class="step"><b class="n">3</b><span>Vế trái: định thức của tích (Ch. V §2).</span></div>$$\det(A^2)=\det(A\cdot A)=\det A\cdot\det A=(\det A)^2$$`,
            say: "Bước ba, vế trái. A bình phương là A nhân A. Theo chương năm mục hai, định thức của tích bằng tích các định thức. Do đó định thức của A bình phương bằng định thức của A nhân định thức của A, tức là định thức của A, bình phương. Đây là bình phương của một con số, chưa nói con số đó thuộc loại nào." },
          { html: R`<div class="step"><b class="n">4</b><span>$A$ thực ⇒ $\det A\in\mathbb R$ ⇒ bình phương không âm.</span></div>$$(\det A)^2\ge0$$`,
            say: "Bước bốn, dùng giả thiết thực. A có mọi phần tử là số thực, định thức là tổng các tích của các phần tử đó, nên là một số thực. Bình phương của một số thực luôn lớn hơn hoặc bằng không. Vậy vế trái, định thức của A bình phương, không âm. Đây là chỗ dùng giả thiết ma trận thực. Nếu A là ma trận phức thì định thức có thể là số phức và bình phương có thể âm." },
          { html: R`<div class="step"><b class="n">5</b><span>Vế phải: $-I_n$ là ma trận chéo với $n$ số $-1$.</span></div>$$\det(-I_n)=\underbrace{(-1)(-1)\cdots(-1)}_{n\text{ thừa số}}=(-1)^n$$`,
            say: "Bước năm, vế phải. Trừ ma trận đơn vị là ma trận chéo, có n phần tử trên đường chéo, mỗi phần tử bằng trừ một. Định thức của ma trận chéo bằng tích các phần tử chéo, nên bằng trừ một nhân với chính nó n lần, tức trừ một mũ n. Ví dụ n bằng ba thì trừ một nhân trừ một nhân trừ một, bằng trừ một." },
          { html: R`<div class="step"><b class="n">6</b><span>$n$ lẻ ⇒ $(-1)^n=-1$.</span></div>$$\det(-I_n)=-1$$`,
            say: "Bước sáu, dùng giả thiết n lẻ. Trừ một mũ một số lẻ bằng trừ một. Ví dụ trừ một mũ một bằng trừ một, mũ ba bằng trừ một, mũ năm bằng trừ một. Vậy vế phải bằng trừ một. Đây là chỗ duy nhất dùng giả thiết n lẻ. Nếu n chẵn, trừ một mũ n bằng một và sẽ không có mâu thuẫn nào." },
          { html: R`<div class="step"><b class="n">7</b><span>Ghép hai vế.</span></div>$$0\le(\det A)^2=\det(A^2)=\det(-I_n)=-1$$<div class="callout bad">Vô lý: $0\le-1$.</div>`,
            say: "Bước bảy, ghép hai vế lại. Vế trái, định thức của A bình phương, bằng định thức của A bình phương và không âm. Vế phải bằng trừ một. Hai vế bằng nhau, nên một số không âm bằng trừ một, và điều đó vô lý. Mâu thuẫn xuất hiện, nghĩa là giả sử ban đầu là sai." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1 (≈ 2 phút)</span>Vậy $A^2+I\neq O$ khi $A$ là ma trận thực cấp $n$ lẻ. $\blacksquare$</div>`,
            say: "Kết luận cách một: A bình phương cộng I khác ma trận không với mọi ma trận thực cấp lẻ. Cả bài chỉ cần bốn dòng và khoảng hai phút. Dùng đúng hai tính chất: định thức của tích, và định thức của ma trận chéo. Hai giả thiết của đề đều xuất hiện: thực ở chỗ bình phương không âm, lẻ ở chỗ trừ một mũ n bằng trừ một." },
          { html: R`<div class="step"><b class="n">8</b><span>Kiểm số: $A=\begin{pmatrix}1&2&0\\0&1&1\\2&0&1\end{pmatrix}$ ($n=3$)</span></div>$$\det A=5,\quad A^2=\begin{pmatrix}1&4&2\\2&1&2\\4&4&1\end{pmatrix},\quad\det(A^2)=25=5^2$$`,
            say: "Để chắc chắn, kiểm bằng một ví dụ số cấp ba. Lấy A là một, hai, không; không, một, một; hai, không, một. Khai triển theo dòng một: một nhân một, trừ hai nhân trừ hai, bằng một cộng bốn, được năm. Định thức của A là năm. Tính A bình phương, ra ma trận một, bốn, hai; hai, một, hai; bốn, bốn, một, có định thức hai mươi lăm, đúng bằng năm bình phương. Công thức định thức của tích nghiệm đúng." },
          { html: R`$$A^2+I=\begin{pmatrix}2&4&2\\2&2&2\\4&4&2\end{pmatrix}\neq O$$<div class="callout">Ma trận này có nhiều phần tử khác 0 — đúng như bài chứng minh dự đoán.</div>`,
            say: "Cộng thêm I vào A bình phương: ta được hai, bốn, hai; hai, hai, hai; bốn, bốn, hai. Rõ ràng khác ma trận không, hợp với kết luận của bài. Dĩ nhiên một ví dụ không chứng minh được gì, nhưng nó giúp ta tin vào công thức và cho thấy cách làm chạy được trên số cụ thể." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao $n$ chẵn thì thất bại?</span>$n=2$: $\det(-I_2)=(-1)^2=+1$ và $(\det A)^2=1$ khả dĩ — không mâu thuẫn. Quả có $\begin{pmatrix}0&-1\\1&0\end{pmatrix}^2=-I$ (Bài 5).</div>`,
            say: "Đối chiếu với trường hợp n chẵn để thấy lời giải đúng chỗ. Với n bằng hai, định thức của trừ đơn vị cấp hai bằng trừ một mũ hai, bằng một. Vế trái định thức của A bình phương không âm, cùng bằng một thì không có gì mâu thuẫn. Và quả thật ma trận không, trừ một, một, không bình phương lên bằng trừ đơn vị, như trong bài năm. Lời giải của ta phân biệt đúng giữa n chẵn và n lẻ." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giá trị riêng thực (ngoài giáo trình)", title: "Đa thức bậc lẻ có nghiệm thực (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng $p(\lambda)=\det(A-\lambda I)$ có bậc $n$ lẻ ⇒ có nghiệm thực $\lambda$. Từ đó tìm vectơ $v\neq0$ rồi tính $A^2v$ theo hai cách.</div>`,
            say: "Cách hai, nhắc lại là ngoài giáo trình. Em hãy dừng video và thử làm theo cách này trước. Dùng đa thức đặc trưng bậc n lẻ để có một giá trị riêng thực lambda và một vectơ v khác không với A v bằng lambda v. Rồi tính A bình phương nhân v theo hai cách: một lần theo lambda, một lần theo giả thiết A bình phương bằng trừ đơn vị. Làm xong em bấm tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$p(\lambda)=\det(A-\lambda I)$ là đa thức <b>thực</b> bậc $n$ lẻ.</span></div><div class="callout">Hệ số cao nhất $(-1)^n=-1$ ⇒ $p(\lambda)\to+\infty$ khi $\lambda\to-\infty$ và $p(\lambda)\to-\infty$ khi $\lambda\to+\infty$.</div>`,
            say: "Bước một. Đa thức đặc trưng p của lambda, bằng định thức của A trừ lambda nhân đơn vị, có hệ số thực và bậc n lẻ. Hệ số bậc cao nhất là trừ một mũ n, bằng trừ một. Do đó khi lambda tiến tới trừ vô cực, p tiến tới cộng vô cực, và khi lambda tiến tới cộng vô cực, p tiến tới trừ vô cực. Hai đầu trái dấu nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>Hàm liên tục đổi dấu ⇒ có nghiệm thực $\lambda_0$.</span></div>$$p(\lambda_0)=\det(A-\lambda_0I)=0$$`,
            say: "Bước hai. Một hàm đa thức liên tục, mà hai đầu trái dấu thì cắt trục hoành ít nhất một lần, nên có nghiệm thực, ta gọi là lambda không. Đây chính là kiến thức đa thức bậc lẻ có nghiệm thực của chương không. Vậy định thức của A trừ lambda không nhân I bằng không. Chú ý bước này dùng giả thiết n lẻ. Với n chẵn, đa thức có thể không có nghiệm thực nào." },
          { html: R`<div class="step"><b class="n">3</b><span>$\det=0$ ⇒ $A-\lambda_0I$ không khả nghịch ⇒ hệ thuần nhất có nghiệm $v\neq0$.</span></div>$$Av=\lambda_0v,\quad v\in\mathbb R^n,\ v\neq0$$`,
            say: "Bước ba. Định thức bằng không nên ma trận A trừ lambda không nhân I không khả nghịch, theo chương năm. Khi đó hệ phương trình thuần nhất với ma trận này có nghiệm khác không, theo chương bốn là hạt nhân khác không. Gọi nghiệm đó là v, vectơ thực khác không. Ta có A v bằng lambda không nhân v. Vectơ v thực vì ma trận và lambda không đều thực." },
          { html: R`<div class="step"><b class="n">4</b><span>Tính $A^2v$ theo $\lambda_0$:</span></div>$$A^2v=A(Av)=A(\lambda_0v)=\lambda_0Av=\lambda_0^2v$$`,
            say: "Bước bốn, tính A bình phương nhân v bằng cách nhân thêm một lần A. A bình phương nhân v bằng A nhân, trong ngoặc, A v, tức là A nhân, trong ngoặc, lambda không nhân v. Đưa số lambda không ra ngoài, ta được lambda không nhân A v. Thay A v bằng lambda không nhân v, được lambda không bình phương nhân v." },
          { html: R`<div class="step"><b class="n">5</b><span>Tính $A^2v$ theo giả thiết phản chứng $A^2=-I$:</span></div>$$A^2v=-Iv=-v$$`,
            say: "Bước năm, tính cũng A bình phương nhân v, nhưng theo giả thiết phản chứng. Nếu A bình phương bằng trừ đơn vị thì A bình phương nhân v bằng trừ I nhân v, tức trừ v. Vậy ta có hai biểu thức cho cùng một vectơ: lambda không bình phương nhân v, và trừ v. Cho hai biểu thức bằng nhau." },
          { html: R`$$\lambda_0^2v=-v\ \Rightarrow\ (\lambda_0^2+1)\,v=0$$<div class="callout">$v\neq0$ ⇒ $\lambda_0^2+1=0$ ⇒ $\lambda_0^2=-1$.</div>`,
            say: "Chuyển vế: lambda không bình phương cộng một, nhân v, bằng vectơ không. Vì v khác không nên thừa số lambda không bình phương cộng một phải bằng không, suy ra lambda không bình phương bằng trừ một. Đây là điều vô lý với số thực lambda không, vì bình phương của số thực không thể âm. Mâu thuẫn xuất hiện, nên giả sử sai." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>$\lambda_0\in\mathbb R$ mà $\lambda_0^2=-1$: vô lý ⇒ $A^2+I\neq O$. $\blacksquare$<br>Cách này dài hơn và dùng thêm kiến thức ngoài giáo trình.</div>`,
            say: "Kết luận cách hai: số thực lambda không có bình phương bằng trừ một là điều vô lý, nên A bình phương cộng I khác không. Cách này cho ta hiểu sâu hơn: A bình phương bằng trừ đơn vị nghĩa là mọi giá trị riêng bình phương bằng trừ một, tức phải là số phức, mà ma trận thực cấp lẻ luôn có ít nhất một giá trị riêng thực. Nhưng nó dài hơn và nằm ngoài giáo trình, nên khi thi em hãy dùng cách một." },
          { html: R`<div class="step"><b class="n">6</b><span>Kiểm bằng ví dụ $n=3$: $A=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&c\end{pmatrix}$</span></div>$$A^2+I=\begin{pmatrix}0&0&0\\0&0&0\\0&0&c^2+1\end{pmatrix}\neq O$$`,
            say: "Kiểm bằng một ví dụ cấp ba, thấy cách hai hoạt động ra sao. Lấy A là ma trận có một khối quay cấp hai ở góc trên và số thực c ở góc dưới. A bình phương cộng I có hai dòng đầu bằng không, nhưng phần tử cuối là c bình phương cộng một, luôn lớn hơn hoặc bằng một. Giá trị riêng thực chính là c, ứng với vectơ v là cột ba cơ sở, và nó chặn không cho A bình phương bằng trừ đơn vị." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1: lấy định thức</td><td>Ch. V §2</td><td>≈ 2 phút</td><td>🏆 mọi bài thi</td></tr><tr><td>2: giá trị riêng thực</td><td>Ch. 0, IV, V (ngoài GT)</td><td>≈ 4 phút</td><td>Hiểu sâu, kiểm tra</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, lấy định thức hai vế, khoảng hai phút, dùng chương năm, mục hai, nên là cách nên chọn cho mọi bài thi. Cách hai, giá trị riêng thực, khoảng bốn phút, dùng kiến thức chương không, chương bốn, chương năm, một phần nằm ngoài giáo trình. Nó phù hợp để hiểu sâu hơn, hoặc làm phương án kiểm tra, nhưng không cần thiết trong phòng thi. Cách một nhanh gấp đôi và không có rủi ro dùng kiến thức ngoài đề." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: bốn dòng — giả sử $A^2=-I$ ⇒ $\det$ hai vế ⇒ $(\det A)^2\ge0$ và $\det(-I_n)=(-1)^n=-1$ ⇒ mâu thuẫn. Chỉ cần $\det(AB)=\det A\det B$ và $\det(cI_n)=c^n$.</div>`,
            say: "Cho bài này, chọn cách một. Bài làm gồm bốn dòng: giả sử A bình phương bằng trừ đơn vị, lấy định thức hai vế, vế trái là bình phương của số thực nên không âm, vế phải là trừ một mũ n bằng trừ một, mâu thuẫn. Chỉ dùng hai công thức: định thức của tích bằng tích các định thức, và định thức của c nhân đơn vị cấp n bằng c mũ n. Nhớ nói rõ dùng thực ở đâu và dùng lẻ ở đâu." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>Đề có “$n$ <b>lẻ</b>” hoặc “$n$ chẵn” + chứng minh một đẳng thức ma trận <b>không thể xảy ra</b> ⇒ lấy <b>định thức</b> hai vế, so $(-1)^n$, $c^n$, bình phương số thực.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Khi đề cho n lẻ hoặc n chẵn và bảo chứng minh một đẳng thức ma trận không thể xảy ra, em lấy định thức của hai vế. Hãy so sánh các đại lượng như trừ một mũ n, c mũ n, hoặc bình phương của số thực. Cách này cũng dùng để chứng minh một ma trận không khả nghịch hay một hệ thức vô nghiệm. Em ghi vào sổ tay quy tắc này, thầy tin nó sẽ cứu em ít nhất một câu." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 1: nhìn từ khóa</span>“$n$ lẻ” + ma trận <b>thực</b> + đẳng thức không thể xảy ra ⇒ nghĩ ngay <b>định thức</b> và dấu $(-1)^n$.</div>`,
            say: "Mẹo nhìn nhanh số một. Khi thấy hai từ khóa n lẻ và ma trận thực cùng xuất hiện, em nghĩ ngay đến định thức và dấu trừ một mũ n. Đây là kiểu bài gặp lại nhiều lần: chỉ cần hai giây nhận ra từ khóa là đã biết hướng. Nếu đề chỉ nói n lẻ mà ma trận có thể phức, định thức không còn dùng được như thế, và ta phải nghĩ lại." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 2: tìm phản ví dụ khi bỏ một giả thiết</span>Bỏ “$n$ lẻ”: $\begin{pmatrix}0&-1\\1&0\end{pmatrix}^2=-I$ (Bài 5).<br>Bỏ “thực”: $A=(i)$, $n=1$: $A^2+I=(i^2+1)=(0)$.</div>`,
            say: "Mẹo số hai, kiểm tra từng giả thiết có cần không bằng cách bỏ nó đi và tìm phản ví dụ. Bỏ n lẻ: ma trận không, trừ một, một, không có bình phương bằng trừ đơn vị, như bài năm. Bỏ ma trận thực: lấy n bằng một, A là số phức i, thì A bình phương cộng I bằng i bình phương cộng một, bằng không. Cả hai giả thiết đều cần, và em có thể ghi nhận xét này vào cuối bài để thể hiện mình hiểu bản chất." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây bằng $n=3$</span>Lấy $A=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&c\end{pmatrix}$: khối đầu cho $-I_2$ nhưng ô cuối $c^2+1\ge1>0$ ⇒ không bao giờ ra $O$ ✔.</div>`,
            say: "Cách thử lại mười lăm giây với n bằng ba. Muốn A bình phương bằng trừ đơn vị cấp ba, ta thử ghép một khối quay cấp hai với một số thực c. Khối quay cho trừ đơn vị cấp hai đúng ý. Nhưng ô còn lại là c bình phương, và c bình phương cộng một luôn dương, không thể bằng không. Phần lẻ ra, phần tử cuối cùng, chính là thứ làm bài toán bất khả thi với số thực. Điều này khớp với kết quả của bài." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Viết $\det(-I_n)=-\det I_n=-1$ cho <b>mọi</b> $n$ — sai! $\det(-I_n)=(-1)^n$, chỉ bằng $-1$ khi $n$ lẻ.<br>• Quên nói $\det A$ là số <b>thực</b> trước khi kết luận $(\det A)^2\ge0$.<br>• Viết $\det(A^2)=2\det A$ (nhầm với nhân đôi).<br>• Chỉ thử vài ma trận số rồi kết luận — ví dụ số <b>không</b> thay được chứng minh tổng quát.</div>`,
            say: "Các bẫy hay gặp. Một, viết định thức của trừ đơn vị bằng trừ định thức đơn vị cho mọi n, sai. Định thức của trừ đơn vị cấp n bằng trừ một mũ n, chỉ bằng trừ một khi n lẻ; định thức không đưa dấu trừ ra ngoài như vậy, mỗi dòng đưa ra một lần. Hai, quên nói định thức của A là số thực trước khi kết luận bình phương không âm. Ba, viết định thức của A bình phương bằng hai lần định thức của A, nhầm với nhân đôi. Bốn, chỉ thử vài ma trận số rồi kết luận, trong khi ví dụ số không thay được chứng minh tổng quát." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 7", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Chứng minh gọn</span>Giả sử $A^2=-I_n$ ⇒ $(\det A)^2=\det(-I_n)=(-1)^n=-1$ ($n$ lẻ), mà $(\det A)^2\ge0$ ($A$ thực) ⇒ vô lý. Vậy $A^2+I\neq O$.</div>`,
            say: "Tóm tắt bài bảy. Chứng minh bằng phản chứng: giả sử A bình phương bằng trừ ma trận đơn vị. Lấy định thức hai vế. Vế trái là định thức của A bình phương, không âm vì A là ma trận thực. Vế phải là trừ một mũ n, bằng trừ một vì n lẻ. Một số không âm không thể bằng trừ một, nên mâu thuẫn, và A bình phương cộng I khác ma trận không. Giá trị riêng thực là cách thứ hai nhưng nằm ngoài giáo trình." },
          { html: R`<div class="callout">🎯 Đề thi: <b>lẻ + thực ⇒ định thức hai vế</b>; $\det(cI_n)=c^n$; ghi nhận xét: bỏ “lẻ” hoặc bỏ “thực” thì có phản ví dụ ($\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, hoặc $A=(i)$).</div>`,
            say: "Chiến lược thi, nhắc lại lần cuối. Thấy lẻ cộng thực thì lấy định thức hai vế. Nhớ định thức của c nhân đơn vị cấp n bằng c mũ n. Cuối bài, em ghi một nhận xét ngắn: nếu bỏ giả thiết lẻ hoặc bỏ giả thiết thực thì mệnh đề sai, có phản ví dụ, vừa thể hiện hiểu bài vừa dễ lấy điểm cộng. Em nên tự làm lại bài mà không xem video, rồi đối chiếu với bốn dòng chứng minh." }
        ]}
      ]}
    ]
  };
})();
