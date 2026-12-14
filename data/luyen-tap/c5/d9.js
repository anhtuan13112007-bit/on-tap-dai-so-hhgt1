/* Video giải bài — Chương 5, d9: Dạng 9 — ví dụ mẫu (ma trận chia khối: phản ví dụ của Bài 11) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d9"] = {
    id: "g-d9", title: "Dạng 9 — Ma trận chia khối và phản ví dụ của Bài 11 (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 9</h3><div class="box q"><span class="lbl">Đề bài (Bài 11)</span>Tìm ví dụ ma trận cấp 4 chia khối $M=\begin{pmatrix}A&B\\C&D\end{pmatrix}$, với $A,B,C,D$ là các ma trận vuông cấp 2, sao cho $$\det M\neq\det A\det D-\det B\det C.$$</div>`,
            say: "Chào em. Đây là video của dạng chín, ma trận chia khối. Đề yêu cầu tìm một ví dụ ma trận cấp bốn, chia thành bốn khối A, B, C, D, mỗi khối là ma trận vuông cấp hai, sao cho định thức của M khác định thức A nhân định thức D trừ định thức B nhân định thức C. Nói cách khác, ta phải chỉ ra rằng công thức a d trừ b c của ma trận hai nhân hai không còn đúng khi các phần tử là khối." },
          { html: R`<div class="chips"><span class="chip c1">$M$ cấp 4, gồm 4 khối cấp 2</span><span class="chip c2">Cần $\det M\neq\det A\det D-\det B\det C$</span><span class="chip c3">Chỉ cần MỘT ví dụ</span></div><div class="callout">Ta được tự chọn $A,B,C,D$ ⇒ chọn thật đơn giản ($O$ và $I_2$) để tính không nhầm.</div>`,
            say: "Thầy gạch chân. Một: M cấp bốn, gồm bốn khối vuông cấp hai. Hai: cần định thức của M khác một biểu thức cho trước. Ba: đề chỉ đòi một ví dụ, nên ta được tự do chọn bốn khối, và nên chọn thật đơn giản, như ma trận không và ma trận đơn vị, để tính không nhầm. Phần khó nhất còn lại là tính định thức của M thật chính xác, và ở đây có tới ba cách làm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 và ba tình huống", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 9 — Ma trận chia khối</span>① Khối tam giác: $\det\begin{pmatrix}A&O\\C&D\end{pmatrix}=\det A\det D$.<br>② Nếu $A\,{}^tA=c\,I_n$ thì $(\det A)^2=c^n$.<br>③ Cảnh báo: $\det\begin{pmatrix}A&B\\C&D\end{pmatrix}\neq\det A\det D-\det B\det C$ nói chung.</div>`,
            say: "Nhận diện dạng chín, ma trận chia khối. Dạng này có ba tình huống. Một: ma trận khối tam giác, có một khối ngoài đường chéo bằng không, thì định thức bằng tích định thức của hai khối chéo. Hai: ma trận mà nhân với chuyển vị của nó cho ra một bội của ma trận đơn vị, thì lấy định thức hai vế. Ba: một cảnh báo, công thức a d trừ b c của cấp hai không dùng được cho ma trận khối. Ví dụ hôm nay chính là cảnh báo thứ ba." },
          { html: R`<div class="step"><b class="n">B1</b><span>Có khối $O$ ngoài đường chéo ⇒ Laplace (mục 3.3): $\det=\det A\det D$.</span></div><div class="step"><b class="n">B2</b><span>Tính được $A\,{}^tA=cI_n$ ⇒ $(\det A)^2=c^n$ (mục 2.1, 2.3), rồi chọn dấu.</span></div><div class="step"><b class="n">B3</b><span>Không có công thức “$ad-bc$” cho khối.</span></div>`,
            say: "Các bước chung của dạng. Bước một: nếu có một khối nằm ngoài đường chéo bằng ma trận không, dùng công thức Laplace, khai triển theo các dòng của khối trên, ra tích hai định thức. Bước hai: nếu tính được A nhân A chuyển vị bằng c nhân ma trận đơn vị, thì bình phương định thức của A bằng c mũ n, sau đó xác định dấu bằng một giá trị đặc biệt. Bước ba: cẩn thận, không có công thức a d trừ b c cho ma trận khối." }
        ]},
        { title: "Chọn khối và các cách tính", kind: "recall", steps: [
          { html: R`<div class="box ex"><span class="lbl">Chọn khối</span>$A=D=O_2$, $B=C=I_2$:</div>$$M=\begin{pmatrix}0&0&1&0\\0&0&0&1\\1&0&0&0\\0&1&0&0\end{pmatrix}$$<div class="callout">Vế phải: $\det A\det D-\det B\det C=0\cdot0-1\cdot1=-1$.</div>`,
            say: "Ta chọn A và D là ma trận không cấp hai, còn B và C là ma trận đơn vị cấp hai. Khi đó M có bốn số một: ở dòng một cột ba, dòng hai cột bốn, dòng ba cột một, dòng bốn cột hai, còn lại toàn số không. Vế phải của đề: định thức A bằng không, định thức D bằng không, định thức B và định thức C đều bằng một, nên vế phải bằng không nhân không trừ một nhân một, tức trừ một. Giờ ta phải tính định thức của M và hy vọng khác trừ một." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hoán vị, nghịch thế — Ch. V §1.3–1.4</span><span class="chip c2">Cách 2: đổi chỗ dòng về $I_4$ — Ch. V §2.2</span><span class="chip c3">Cách 3: Laplace theo 2 dòng đầu — Ch. V §3.3</span></div>`,
            say: "Có ba cách tính định thức của M. Cách một: dùng định nghĩa bằng hoán vị và nghịch thế, chương năm mục một chấm ba và một chấm bốn. Cách hai: đổi chỗ các dòng để đưa M về ma trận đơn vị cấp bốn, dùng tính chất đổi chỗ hai dòng của chương năm mục hai. Cách ba: công thức Laplace, khai triển theo hai dòng đầu, chương năm mục ba chấm ba. Cả ba đều phải ra cùng một kết quả." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Định nghĩa, tính chất (D3), Laplace", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §1.3–1.4 — định nghĩa</span>$$\det A=\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)\,a_{\sigma(1)1}a_{\sigma(2)2}\cdots a_{\sigma(n)n}$$<b>Nghịch thế</b>: cặp $i\lt j$ mà $\sigma(i)>\sigma(j)$. $\epsilon(\sigma)=(-1)^{\text{số nghịch thế}}$. Mỗi hạng tử lấy đúng một phần tử ở mỗi cột và mỗi dòng.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục một chấm ba và một chấm bốn. Định thức bằng tổng, lấy trên mọi hoán vị xích ma của n phần tử, của ký số của xích ma nhân tích các phần tử a xích ma một cột một, a xích ma hai cột hai, và cứ thế. Nghịch thế của một hoán vị là một cặp vị trí i nhỏ hơn j mà giá trị đứng trước lại lớn hơn giá trị đứng sau. Ký số bằng trừ một mũ số nghịch thế. Mỗi hạng tử lấy đúng một phần tử ở mỗi cột và mỗi dòng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — tính chất (D3)</span>Đổi chỗ hai dòng (hoặc hai cột) ⇒ định thức <b>đổi dấu</b>. Và $\det I_n=1$.</div><div class="callout">Hệ quả: đưa $M$ về $I$ bằng $p$ lần đổi chỗ dòng ⇒ $\det M=(-1)^p$.</div>`,
            say: "Lý thuyết thứ hai, chương năm, mục hai chấm hai, tính chất D ba. Khi đổi chỗ hai dòng thì định thức đổi dấu. Còn định thức của ma trận đơn vị bằng một. Hệ quả rất tiện: nếu ta đưa được M về ma trận đơn vị chỉ bằng p lần đổi chỗ dòng, thì định thức của M bằng trừ một mũ p. Ta sẽ dùng chính hệ quả này ở cách hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.3 — Laplace theo $k$ dòng</span>Cố định tập dòng $I$ ($k$ dòng). Khi đó $$\det A=\sum_{J}(-1)^{\Sigma I+\Sigma J}\det A_{I,J}\cdot\det A_{\bar I,\bar J}$$ $J$ chạy trên các tập $k$ cột; $\Sigma I$ = tổng chỉ số dòng; $\bar I,\bar J$ = phần còn lại.</div>`,
            say: "Lý thuyết thứ ba, chương năm, mục ba chấm ba, công thức Laplace. Ta cố định một tập gồm k dòng, gọi là I. Định thức bằng tổng, lấy trên mọi tập J gồm k cột, của dấu trừ một mũ tổng chỉ số các dòng trong I cộng tổng chỉ số các cột trong J, nhân định thức con cấp k lấy ở các dòng I và các cột J, nhân định thức con bù, tức phần còn lại của ma trận sau khi bỏ các dòng I và các cột J." },
          { html: R`<div class="box warn"><span class="lbl">Kết quả của Bài 11 (video riêng)</span>$\det\begin{pmatrix}A&O\\C&D\end{pmatrix}=\det A\det D$. Với $B=O$ hoặc $C=O$ công thức “$\det A\det D-\det B\det C$” vẫn đúng; ngoài ra thì <b>không</b>.</div>`,
            say: "Lý thuyết thứ tư, kết quả của Bài mười một mà em sẽ có video riêng: ma trận khối tam giác có định thức bằng tích định thức hai khối chéo. Vì thế khi một trong hai khối ngoài đường chéo bằng không, công thức a d trừ b c vẫn cho kết quả đúng. Còn khi cả B lẫn C đều khác không thì không có gì bảo đảm. Vậy phản ví dụ phải có cả B và C khác không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Hoán vị và định nghĩa", title: "Tìm hạng tử khác 0 duy nhất (≈ 2 phút)", scenes: [
        { title: "Một hạng tử, bốn nghịch thế", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Trong định nghĩa, hạng tử nào của $\det M$ khác 0? Ứng với hoán vị nào? Đếm nghịch thế và tính $\epsilon(\sigma)$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này. Nhìn từng cột của M, tìm phần tử khác không ở mỗi cột. Từ đó viết ra hoán vị xích ma duy nhất cho hạng tử khác không, đếm số nghịch thế của nó và tính ký số. Sau đó kết luận định thức của M.", wait: 90 },
          { html: R`$$M=\begin{pmatrix}0&0&1&0\\0&0&0&1\\1&0&0&0\\0&1&0&0\end{pmatrix}$$<div class="step"><b class="n">B1</b><span>Cột 1: số 1 ở dòng 3 ⇒ $\sigma(1)=3$. Cột 2: dòng 4 ⇒ $\sigma(2)=4$.</span></div><div class="step"><b class="n">B2</b><span>Cột 3: dòng 1 ⇒ $\sigma(3)=1$. Cột 4: dòng 2 ⇒ $\sigma(4)=2$.</span></div>`,
            say: "Bước một, đọc từng cột. Cột một chỉ có một số khác không, là số một ở dòng ba, nên xích ma của một bằng ba. Cột hai chỉ có số một ở dòng bốn, nên xích ma của hai bằng bốn. Cột ba có số một ở dòng một, nên xích ma của ba bằng một. Cột bốn có số một ở dòng hai, nên xích ma của bốn bằng hai. Mỗi cột chỉ có một lựa chọn khác không, nên chỉ có một hạng tử sống sót trong tổng định nghĩa." },
          { html: R`<div class="callout">Hạng tử duy nhất khác 0: $a_{31}a_{42}a_{13}a_{24}=1\cdot1\cdot1\cdot1=1$, ứng với $\sigma=3\,4\,1\,2$.</div><div class="box def"><span class="lbl">Vì sao chỉ một hạng tử?</span>Mọi hoán vị khác chọn ít nhất một phần tử 0 trong một cột ⇒ tích bằng 0.</div>`,
            say: "Bước hai. Hạng tử duy nhất khác không là a ba một nhân a bốn hai nhân a một ba nhân a hai bốn, bằng một nhân một nhân một nhân một, bằng một. Ứng với hoán vị ba, bốn, một, hai. Vì sao các hoán vị khác bị loại? Vì chỉ cần một cột chọn nhầm phần tử không, tích đã bằng không. Mỗi cột chỉ có đúng một phần tử khác không, nên chỉ có một cách chọn không bị loại." },
          { html: R`$\sigma=3\,4\,1\,2$. Các cặp $(i,j)$ với $i\lt j$ và $\sigma(i)>\sigma(j)$:<div class="chips"><span class="chip c1">$(3,1)$</span><span class="chip c2">$(3,2)$</span><span class="chip c3">$(4,1)$</span><span class="chip c4">$(4,2)$</span></div><div class="callout">Còn lại: $3\lt4$ và $1\lt2$ không phải nghịch thế ⇒ <b>4 nghịch thế</b>.</div>`,
            say: "Bước ba, đếm nghịch thế của hoán vị ba, bốn, một, hai. Số ba đứng trước số một và số hai, đều nhỏ hơn ba: hai nghịch thế. Số bốn đứng trước số một và số hai, cũng đều nhỏ hơn bốn: thêm hai nghịch thế. Cặp ba rồi bốn, và cặp một rồi hai, đã đúng thứ tự tăng nên không phải nghịch thế. Tổng cộng bốn nghịch thế. Em nhớ đếm đủ bốn cặp, đừng chỉ đếm hai." },
          { html: R`$$\epsilon(\sigma)=(-1)^4=+1\ \Rightarrow\ \det M=(+1)\cdot1=1$$<div class="callout">Vế phải $=-1$ ⇒ $\det M=1\neq-1$ ✔ — đây là phản ví dụ cần tìm.</div>`,
            say: "Bước bốn. Số nghịch thế là bốn, chẵn, nên ký số bằng cộng một. Định thức của M bằng cộng một nhân hạng tử bằng một, tức bằng một. Mà vế phải của đề bằng trừ một. Vậy định thức M bằng một khác trừ một, ví dụ này đúng là phản ví dụ cần tìm. Cách một mất khoảng hai phút, đúng nhưng phải đọc cột và đếm nghịch thế cẩn thận." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đổi chỗ dòng về I₄", title: "Đếm số lần đổi chỗ (≈ 30 giây)", scenes: [
        { title: "Hai lần đổi chỗ là xong", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đổi chỗ các dòng của $M$ để được $I_4$. Cần mấy lần đổi? Suy ra $\det M$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này. Hãy đổi chỗ các dòng của M để được ma trận đơn vị cấp bốn, đếm số lần đổi chỗ, rồi dùng quy tắc mỗi lần đổi chỗ hai dòng thì định thức đổi dấu để suy ra định thức của M.", wait: 60 },
          { html: R`$$M\ \xrightarrow{\,D_1\leftrightarrow D_3\,}\ M_1=\begin{pmatrix}1&0&0&0\\0&0&0&1\\0&0&1&0\\0&1&0&0\end{pmatrix}$$<div class="callout">Dòng 1 của $M_1$ là $(1,0,0,0)$ ✔. Một lần đổi chỗ ⇒ $\det M_1=-\det M$.</div>`,
            say: "Bước một. Dòng một của M là không, không, một, không, còn dòng ba là một, không, không, không. Đổi chỗ dòng một với dòng ba. Dòng một mới là một, không, không, không, đúng như ma trận đơn vị, và dòng ba mới là không, không, một, không, cũng đã đúng chỗ. Đổi chỗ một lần nên định thức đổi dấu: định thức M một bằng trừ định thức M." },
          { html: R`$$M_1\ \xrightarrow{\,D_2\leftrightarrow D_4\,}\ I_4=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$<div class="callout">Hai lần đổi chỗ: $\det I_4=(-1)^2\det M$.</div>`,
            say: "Bước hai. Trong M một, dòng hai là không, không, không, một, còn dòng bốn là không, một, không, không. Đổi chỗ dòng hai với dòng bốn, ta được ma trận đơn vị cấp bốn. Đây là lần đổi chỗ thứ hai, nên định thức lại đổi dấu một lần nữa. Vậy định thức của I bốn bằng trừ một bình phương nhân định thức M." },
          { html: R`$$1=\det I_4=(-1)^2\det M\ \Rightarrow\ \det M=1$$<div class="callout">$1\neq-1$ ⇒ phản ví dụ ✔. Cách này chỉ mất khoảng 30 giây.</div>`,
            say: "Bước ba. Định thức của ma trận đơn vị bằng một, vậy một bằng trừ một bình phương nhân định thức M, tức định thức M bằng một. So với vế phải trừ một, hai số khác nhau, nên ví dụ đúng là phản ví dụ. Cách hai chỉ mất khoảng ba mươi giây và không cần nhớ định nghĩa nào phức tạp. Chỉ cần đếm số lần đổi chỗ, hai lần, là chẵn, nên không đổi dấu." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Laplace theo hai dòng đầu", title: "Chỉ một định thức con khác 0 (≈ 1 phút)", scenes: [
        { title: "Chọn hai dòng đầu, tìm cặp cột khác 0", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khai triển Laplace theo hai dòng đầu: có bao nhiêu cặp cột $J$ cho định thức con cấp 2 khác 0? Tính dấu.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này. Khai triển Laplace theo hai dòng đầu của M. Có sáu cặp cột J có thể chọn. Hãy xem cặp nào cho định thức con cấp hai khác không, tính dấu và định thức con bù, rồi kết luận.", wait: 60 },
          { html: R`Hai dòng đầu: $(0,0,1,0)$ và $(0,0,0,1)$. Cột 1, cột 2 của hai dòng này <b>toàn số 0</b>.<div class="callout">Định thức con cấp 2 chứa cột 1 hoặc cột 2 có một cột 0 ⇒ bằng 0. Chỉ còn $J=\{3,4\}$.</div>$$\det M_{\{1,2\},\{3,4\}}=\begin{vmatrix}1&0\\0&1\end{vmatrix}=1$$`,
            say: "Bước một. Hai dòng đầu của M là không, không, một, không và không, không, không, một. Cột một và cột hai của hai dòng này toàn số không. Bất kỳ cặp cột nào chứa cột một hoặc cột hai đều cho định thức con có một cột không, nên bằng không. Vậy chỉ còn cặp cột ba và bốn. Định thức con tương ứng là hai dòng, hai cột, một không không một, bằng một." },
          { html: R`<div class="step"><b class="n">B2</b><span>Dấu: $(-1)^{(1+2)+(3+4)}=(-1)^{10}=+1$.</span></div><div class="step"><b class="n">B3</b><span>Định thức con bù: dòng 3, 4 và cột 1, 2 là $I_2$, $\det=1$.</span></div><div class="callout">$\det M=(+1)\cdot1\cdot1=1\neq-1$ ✔.</div>`,
            say: "Bước hai, dấu. Tổng chỉ số dòng là một cộng hai bằng ba, tổng chỉ số cột là ba cộng bốn bằng bảy, tổng là mười, nên dấu là trừ một mũ mười, bằng cộng một. Bước ba, định thức con bù là phần còn lại ở dòng ba, dòng bốn và cột một, cột hai, đó là ma trận đơn vị cấp hai, định thức bằng một. Vậy định thức M bằng cộng một nhân một nhân một, bằng một, khác trừ một. Cách ba mất khoảng một phút." }
        ]}
      ]},

      /* ================= CẢ DẠNG ================= */
      { sec: "Cả dạng — khối tam giác", title: "Công thức khối tam giác trên một ví dụ số", scenes: [
        { title: "Ví dụ khối tam giác cấp 4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$N=\begin{pmatrix}1&2&0&0\\3&4&0&0\\5&6&1&2\\7&8&3&4\end{pmatrix}$. Nhận ra các khối và tính $\det N$ rất nhanh.</div>`,
            say: "Bây giờ ta xem lại cả dạng, để em dùng được khi gặp đề khác. Tình huống đầu: khối tam giác. Em hãy dừng video và thử: cho ma trận N cấp bốn như trên. Hãy nhận ra các khối A, B, C, D, rồi tính định thức của N thật nhanh, không cần khai triển cả cấp bốn.", wait: 60 },
          { html: R`$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=O$, $D=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $C=\begin{pmatrix}5&6\\7&8\end{pmatrix}$.<div class="callout">$B=O$ ⇒ khối tam giác dưới: $\det N=\det A\det D$ — khối $C$ không ảnh hưởng.</div>`,
            say: "Hai dòng đầu chỉ có số khác không ở hai cột đầu, nên khối B ở góc trên bên phải là ma trận không. Ta có khối tam giác. A là một, hai, ba, bốn. D cũng là một, hai, ba, bốn. Còn khối C ở góc dưới trái là năm, sáu, bảy, tám, nhưng theo công thức khối tam giác, C hoàn toàn không ảnh hưởng đến định thức." },
          { html: R`$$\det A=1\cdot4-2\cdot3=-2$$$$\det D=1\cdot4-2\cdot3=-2$$$$\det N=(-2)(-2)=4$$<div class="callout">Kiểm bằng Laplace theo 2 dòng đầu: chỉ $J=\{1,2\}$, dấu $(-1)^{3+3}=+1$ ⇒ cùng kết quả $4$.</div>`,
            say: "Định thức A bằng một nhân bốn trừ hai nhân ba, bằng trừ hai. Định thức D cũng bằng trừ hai. Vậy định thức N bằng trừ hai nhân trừ hai, bằng bốn. Kiểm tra bằng Laplace theo hai dòng đầu: chỉ cặp cột một và hai cho định thức con khác không, dấu là trừ một mũ ba cộng ba, bằng cộng, ra cùng kết quả bốn. Chỉ mất chưa đến một phút, thay vì khai triển cấp bốn." }
        ]}
      ]},
      { sec: "Cả dạng — A nhân A chuyển vị", title: "Kỹ thuật A nhân A chuyển vị bằng c nhân I, ví dụ cấp 2", scenes: [
        { title: "Ma trận cấp 2 có dạng a, b, trừ b, a", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$B=\begin{pmatrix}a&b\\-b&a\end{pmatrix}$. Tính $B\,{}^tB$, suy ra $(\det B)^2$ rồi $\det B$ (nhớ chọn dấu).</div>`,
            say: "Tình huống thứ hai: nhân với chuyển vị. Em hãy dừng video và thử với ma trận cấp hai B, a, b, trừ b, a. Hãy tính B nhân B chuyển vị, từ đó suy ra bình phương định thức của B, rồi định thức của B, và nhớ lập luận chọn dấu. Đây là bản thu nhỏ của Bài mười, với ma trận cấp bốn.", wait: 60 },
          { html: R`$$B\,{}^tB=\begin{pmatrix}a&b\\-b&a\end{pmatrix}\begin{pmatrix}a&-b\\b&a\end{pmatrix}=\begin{pmatrix}a^2+b^2&0\\0&a^2+b^2\end{pmatrix}$$<div class="callout">Ngoài đường chéo: $a(-b)+b\cdot a=0$ và $(-b)a+a\cdot b=0$.</div>`,
            say: "Phần tử đường chéo thứ nhất là a nhân a cộng b nhân b, bằng a bình cộng b bình. Phần tử đường chéo thứ hai là trừ b nhân trừ b cộng a nhân a, cũng bằng a bình cộng b bình. Phần tử ngoài đường chéo là a nhân trừ b cộng b nhân a, bằng không, và tương tự cái còn lại cũng bằng không. Vậy B nhân B chuyển vị bằng a bình cộng b bình nhân ma trận đơn vị cấp hai." },
          { html: R`$(\det B)^2=\det(B\,{}^tB)=(a^2+b^2)^2$ ⇒ $\det B=\pm(a^2+b^2)$.<div class="callout">Chọn dấu: $a=1$, $b=0$ ⇒ $B=I_2$, $\det=1=+(1+0)$ ⇒ dấu $+$. Vậy $\det B=a^2+b^2$.</div>`,
            say: "Lấy định thức hai vế: định thức B nhân định thức B chuyển vị bằng bình phương định thức B, và định thức của c nhân ma trận đơn vị cấp hai là c bình phương. Vậy bình phương định thức B bằng a bình cộng b bình, tất cả bình phương, nên định thức B bằng cộng hoặc trừ a bình cộng b bình. Chọn dấu: tại a bằng một, b bằng không thì B là ma trận đơn vị, định thức bằng một, nên lấy dấu cộng. Kiểm trực tiếp: a nhân a trừ b nhân trừ b cũng bằng a bình cộng b bình." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Hoán vị, nghịch thế</td><td>Ch. V §1.3–1.4</td><td>≈ 2 phút</td><td>ma trận ít số khác 0</td></tr><tr><td>2. Đổi chỗ dòng về $I_4$</td><td>Ch. V §2.2</td><td>≈ 30 giây</td><td>ma trận hoán vị</td></tr><tr><td>3. Laplace 2 dòng</td><td>Ch. V §3.3</td><td>≈ 1 phút</td><td>có khối $O$</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng định nghĩa, khoảng hai phút, cần đếm nghịch thế chính xác. Cách hai đếm số lần đổi chỗ dòng để về ma trận đơn vị, khoảng ba mươi giây, chỉ hợp khi mỗi dòng và mỗi cột có đúng một số một, tức ma trận hoán vị. Cách ba dùng công thức Laplace, khoảng một phút, rất hợp khi có khối không, và cũng là cách để chứng minh công thức khối tam giác." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b>: $M$ là ma trận hoán vị; đổi $D_1\leftrightarrow D_3$, $D_2\leftrightarrow D_4$ (2 lần) ⇒ $I_4$ ⇒ $\det M=(-1)^2=1$. Xong trong 30 giây.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách hai. M là ma trận hoán vị, mỗi dòng và mỗi cột có đúng một số một. Chỉ cần đổi chỗ dòng một với dòng ba, dòng hai với dòng bốn, hai lần đổi chỗ là về ma trận đơn vị, nên định thức bằng trừ một bình phương, bằng một. Em làm xong trong khoảng ba mươi giây, trong khi cách một phải đếm nghịch thế. Hai cách còn lại dùng để thử lại." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Ma trận khối có $O$ ngoài đường chéo ⇒ công thức khối tam giác / Laplace.<br>② Ma trận hoán vị ⇒ đếm số lần đổi chỗ dòng.<br>③ $A\,{}^tA=cI$ ⇒ bình phương định thức, rồi chọn dấu.<br>④ Muốn bác bỏ công thức ⇒ phản ví dụ với $O$ và $I$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: ma trận khối có khối không ngoài đường chéo thì dùng công thức khối tam giác hoặc Laplace. Hai: ma trận hoán vị thì đếm số lần đổi chỗ dòng để về ma trận đơn vị. Ba: nếu A nhân A chuyển vị bằng c nhân ma trận đơn vị thì lấy định thức hai vế rồi chọn dấu. Bốn: muốn bác bỏ một công thức thì tìm phản ví dụ, và chọn các khối là ma trận không hoặc ma trận đơn vị cho dễ tính." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh: ma trận hoán vị</span>Mỗi dòng, mỗi cột có đúng một số 1 ⇒ $\det=\pm1$. Đếm $p$ lần đổi chỗ để về $I$: $\det=(-1)^p$.</div><div class="callout">Ở đây $p=2$ ⇒ $\det M=+1$.</div>`,
            say: "Mẹo nhìn nhanh. Ma trận mà mỗi dòng và mỗi cột có đúng một số một, còn lại là số không, gọi là ma trận hoán vị, và định thức của nó chỉ có thể là một hoặc trừ một. Muốn biết dấu, đếm số lần đổi chỗ dòng để về ma trận đơn vị: chẵn thì cộng một, lẻ thì trừ một. Ở bài này cần hai lần, nên định thức là cộng một." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Vì sao cần khối cấp 2?</span>$\begin{pmatrix}O&I_k\\I_k&O\end{pmatrix}$ cần $k$ lần đổi chỗ ⇒ $\det=(-1)^k$, còn vế phải luôn $=-1$.<br>$k=1$: $(-1)=(-1)$ trùng. $k=2$: $+1\neq-1$ ✔.</div>`,
            say: "Một câu hỏi hay: vì sao đề đòi các khối cấp hai? Với khối cấp k, ma trận không, I, I, không cần k lần đổi chỗ dòng, nên định thức bằng trừ một mũ k, còn vế phải luôn bằng trừ một. Với k bằng một, đó chính là ma trận hai nhân hai không, một, một, không, định thức trừ một, trùng vế phải, không phải phản ví dụ. Với k bằng hai, định thức bằng một, khác trừ một. Vì vậy phải lấy khối cấp chẵn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — chọn khối “quá đẹp” mà không phải phản ví dụ</span>$A=B=C=D=I_2$ ⇒ $M$ có hai dòng giống nhau ⇒ $\det M=0$; vế phải $=1\cdot1-1\cdot1=0$ — <b>trùng</b>, không dùng được.</div><div class="callout">Thử lại 10 giây: tính cả hai vế trước khi kết luận.</div>`,
            say: "Bẫy thứ nhất. Đừng chọn bừa các khối. Nếu em chọn cả bốn khối đều là ma trận đơn vị cấp hai, thì M có hai dòng giống nhau, nên định thức bằng không. Vế phải bằng một nhân một trừ một nhân một, cũng bằng không. Hai vế trùng nhau, nên đó không phải phản ví dụ. Vì vậy sau khi chọn khối, em luôn tính cả hai vế và so sánh, chỉ mất khoảng mười giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — đếm nghịch thế thiếu / dấu Laplace</span>• $3\,4\,1\,2$ có <b>4</b> nghịch thế (không phải 2).<br>• Laplace theo 2 dòng đầu: dấu $(-1)^{(1+2)+(3+4)}$, cộng <b>cả hai tổng</b>.</div>`,
            say: "Bẫy thứ hai. Khi đếm nghịch thế của ba, bốn, một, hai, em phải đếm đủ bốn cặp. Nhiều bạn chỉ đếm hai cặp, tình cờ vẫn ra số chẵn, nhưng cách đếm sai sẽ hại em ở bài khác. Khi dùng Laplace, dấu là trừ một mũ tổng chỉ số dòng cộng tổng chỉ số cột, em phải cộng cả hai tổng. Và nhớ lại cảnh báo của cả dạng: công thức a d trừ b c chỉ đúng khi B hoặc C bằng không." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 9", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$A=D=O_2$, $B=C=I_2$: $M=\begin{pmatrix}O&I_2\\I_2&O\end{pmatrix}$ có $\det M=1$, nhưng $\det A\det D-\det B\det C=-1$. Vậy $\det M\neq\det A\det D-\det B\det C$.</div><div class="callout">Ba cách: hoán vị $3\,4\,1\,2$ (4 nghịch thế) · đổi chỗ 2 lần dòng ⇒ $I_4$ · Laplace 2 dòng đầu.</div>`,
            say: "Tóm tắt dạng chín. Đáp số của ví dụ: lấy A và D là ma trận không cấp hai, B và C là ma trận đơn vị cấp hai. Khi đó định thức của M bằng một, còn định thức A nhân định thức D trừ định thức B nhân định thức C bằng trừ một, hai số khác nhau. Ba cách tính định thức M: hoán vị ba, bốn, một, hai với bốn nghịch thế, đổi chỗ dòng hai lần về ma trận đơn vị, và Laplace theo hai dòng đầu." },
          { html: R`<div class="callout">🎯 Đề thi: khối có $O$ ⇒ $\det A\det D$; ma trận hoán vị ⇒ đếm số lần đổi chỗ; $A\,{}^tA=cI$ ⇒ $(\det A)^2=c^n$ rồi chọn dấu; phản ví dụ ⇒ $O$ và $I$, thử cả hai vế.</div>`,
            say: "Chiến lược thi. Thấy khối không ngoài đường chéo thì nghĩ ngay đến tích hai định thức. Thấy ma trận hoán vị thì đếm số lần đổi chỗ dòng. Thấy A nhân A chuyển vị ra bội của ma trận đơn vị thì bình phương định thức rồi chọn dấu. Cần phản ví dụ thì chọn ma trận không và ma trận đơn vị, và nhớ thử cả hai vế. Các video tiếp theo là Bài mười, Bài mười một và Bài mười hai, nơi từng kỹ thuật này được chứng minh đầy đủ." }
        ]}
      ]}
    ]
  };
})();
