/* Video giải bài — Chương 4, d9: Dạng 9 — Hợp ánh xạ, ánh xạ ngược ↔ tích ma trận, ma trận nghịch đảo (ví dụ mẫu = Bài 6) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d9"] = {
    id: "g-d9", title: "Dạng 9 — Hợp ánh xạ, ánh xạ ngược và tích ma trận, ma trận nghịch đảo", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề ví dụ mẫu và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 9 — Hợp ánh xạ, ánh xạ ngược</h3><div class="box q"><span class="lbl">Ví dụ mẫu (Bài 6)</span>$V=L(e^x,e^{2x},e^{3x})$, $D(f)=f'$. Chứng minh $D$ khả nghịch, tính $D^{-1}(e^{2x})$.</div>`,
            say: "Chào em. Video hôm nay nói về cả một dạng bài, dạng chín của chương bốn: hợp ánh xạ, ánh xạ ngược, và mối liên hệ với tích ma trận, ma trận nghịch đảo. Thầy sẽ trình bày cả dạng trước, rồi mới giải ví dụ mẫu. Ví dụ là Bài sáu: V là không gian sinh bởi e mũ x, e mũ hai x, e mũ ba x, D là phép đạo hàm. Chứng minh D khả nghịch và tính D mũ trừ một của e mũ hai x." },
          { html: R`<div class="chips"><span class="chip c1">$V=L(e^x,e^{2x},e^{3x})$</span><span class="chip c2">$D(f)=f'$</span><span class="chip c3">chứng minh khả nghịch</span><span class="chip c4">tính $D^{-1}$</span></div><div class="callout">Từ khóa dạng 9: <b>“khả nghịch”</b>, <b>“$f^{-1}$”</b>, <b>“$h\circ f$”</b>.</div>`,
            say: "Gạch chân các dữ kiện của đề. Có không gian V do ba hàm sinh ra, có ánh xạ D là đạo hàm, và hai yêu cầu: chứng minh khả nghịch, rồi tính ánh xạ ngược tại một hàm. Những cụm từ như khả nghịch, ánh xạ ngược, hay hợp của hai ánh xạ, chính là từ khóa để em nhận ra dạng chín ngay từ lúc đọc đề." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 9: khi nào dùng, các bước chung, có mấy cách", scenes: [
        { title: "Khi nào dùng dạng 9", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 9 — khi nào?</span>Tính ma trận của $h\circ f$, $f+g$, $\alpha f$, $f^{-1}$; hoặc chứng minh $f$ khả nghịch và tìm $f^{-1}$.</div>`,
            say: "Dạng chín dùng khi đề yêu cầu một trong các việc sau: tính ma trận của hợp ánh xạ h hợp f, của tổng f cộng g, của tích f với một số alpha, hoặc của ánh xạ ngược f mũ trừ một; hoặc chứng minh một ánh xạ khả nghịch rồi tìm ánh xạ ngược của nó. Tất cả đều quy về phép toán trên ma trận." },
          { html: R`<div class="step"><b class="n">1</b><span>Lập ma trận của từng ánh xạ trong các cơ sở <b>khớp nhau</b>.</span></div><div class="step"><b class="n">2</b><span>$M(h\circ f)=M(h)M(f)$, $M(f+g)=M(f)+M(g)$ (§2.3).</span></div><div class="step"><b class="n">3</b><span>$f$ khả nghịch $\iff M(f)$ khả nghịch; $M(f^{-1})=M(f)^{-1}$ (Gauss–Jordan, Ch. II).</span></div>`,
            say: "Ba bước chung của dạng này. Bước một: lập ma trận biểu diễn của từng ánh xạ, trong các cơ sở khớp nhau, nghĩa là cơ sở đích của ánh xạ này là cơ sở nguồn của ánh xạ kia. Bước hai: hợp ánh xạ ứng với tích ma trận, tổng ánh xạ ứng với tổng ma trận. Bước ba: ánh xạ khả nghịch khi và chỉ khi ma trận khả nghịch, và ma trận của ánh xạ ngược là ma trận nghịch đảo." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ma trận chéo</span><span class="chip c2">Cách 2: Ker = 0 + cùng số chiều</span><span class="chip c3">Cách 3: đoán nguyên hàm rồi thử</span></div><div class="callout">Với ví dụ mẫu: 3 cách, thời gian ≈ 2 phút · 2 phút · 20 giây.</div>`,
            say: "Với ví dụ mẫu này có ba cách. Cách một dùng ma trận chéo, mất khoảng hai phút. Cách hai chứng minh nhân bằng không rồi dùng cùng số chiều, cũng khoảng hai phút. Cách ba đoán nguyên hàm nằm trong V rồi thử, chỉ khoảng hai mươi giây. Cuối video thầy sẽ so sánh và nói rõ cách nào nên chọn khi đi thi." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo nhận ra nhanh</span>Cơ sở gồm các hàm mà phép toán cho ra <b>bội của chính nó</b> ($e^{kx}\mapsto ke^{kx}$) ⇒ ma trận <b>chéo</b> ⇒ nghịch đảo từng phần tử.</div>`,
            say: "Mẹo nhận ra nhanh. Khi ánh xạ biến mỗi vectơ cơ sở thành một bội của chính nó, như đạo hàm biến e mũ k x thành k nhân e mũ k x, thì ma trận là ma trận chéo, và nghịch đảo của nó chỉ là nghịch đảo từng phần tử chéo. Đó là trường hợp đẹp nhất của dạng chín, và đề thi rất thích cho trường hợp đẹp này." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức: tổng, hợp, nghịch đảo", scenes: [
        { title: "Phép toán trên ánh xạ ↔ phép toán trên ma trận (Ch. IV §2.3)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">§2.3 — Từ điển ánh xạ ↔ ma trận</span>$M(f+g)=M(f)+M(g)$, $M(\alpha f)=\alpha M(f)$,<br>$M_{\mathcal B}^{\mathcal B''}(h\circ f)=M_{\mathcal B'}^{\mathcal B''}(h)\,M_{\mathcal B}^{\mathcal B'}(f)$.</div>`,
            say: "Kiến thức thứ nhất, mục hai chấm ba của chương bốn: từ điển giữa ánh xạ và ma trận. Tổng hai ánh xạ ứng với tổng hai ma trận. Nhân ánh xạ với một số alpha ứng với nhân ma trận với số đó. Và hợp ánh xạ ứng với tích ma trận, theo đúng thứ tự: ma trận của h hợp f bằng ma trận của h nhân ma trận của f." },
          { html: R`<div class="callout">Điều kiện khớp: cơ sở <b>đích</b> của $f$ ($\mathcal B'$) = cơ sở <b>nguồn</b> của $h$. Quy ước: chỉ số dưới = nguồn, chỉ số trên = đích.</div><div class="box warn"><span class="lbl">Thứ tự</span>$h\circ f$ làm $f$ <b>trước</b> ⇒ $M(h)$ đứng bên <b>trái</b>.</div>`,
            say: "Hai điều cần nhớ khi dùng công thức hợp. Thứ nhất, các cơ sở phải khớp: cơ sở đích của f phải trùng với cơ sở nguồn của h, giống như hai toa tàu phải nối đúng ga. Thứ hai, thứ tự: h hợp f nghĩa là làm f trước rồi h sau, nên ma trận của h đứng bên trái trong tích, ma trận của f đứng bên phải." },
          { html: R`<div class="box ex"><span class="lbl">Minh họa: $D\circ D$ trên $V$</span>$M(D)=\operatorname{diag}(1,2,3)$ ⇒ $M(D^2)=M^2=\operatorname{diag}(1,4,9)$.</div><div class="callout">Kiểm tra: $D^2(e^{2x})=(2e^{2x})'=4e^{2x}$, đúng cột 2 là $(0,4,0)^T$ ✔.</div>`,
            say: "Một ví dụ minh họa ngay trên bài này. Hợp D với chính nó là đạo hàm cấp hai. Ma trận của D bình phương là bình phương ma trận, tức ma trận chéo một, bốn, chín. Kiểm tra bằng trực tiếp: đạo hàm cấp hai của e mũ hai x là bốn nhân e mũ hai x, khớp với cột thứ hai không, bốn, không. Công thức hợp ứng với tích ma trận đã được kiểm chứng." }
        ]},
        { title: "Khả nghịch ↔ ma trận khả nghịch (Ch. IV §1.3, §1.5, §2.3)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">§2.3 — Ánh xạ ngược</span>$f$ là đẳng cấu $\iff M_{\mathcal B}^{\mathcal B'}(f)$ khả nghịch, và $M_{\mathcal B'}^{\mathcal B}(f^{-1})=\big(M_{\mathcal B}^{\mathcal B'}(f)\big)^{-1}$.</div><div class="callout">Vì $f^{-1}\circ f=\mathrm{id}$ ⇒ $M(f^{-1})M(f)=I$.</div>`,
            say: "Kiến thức thứ hai, về ánh xạ ngược. Ánh xạ f là đẳng cấu, tức khả nghịch, khi và chỉ khi ma trận biểu diễn của nó khả nghịch, và ma trận của f mũ trừ một là nghịch đảo của ma trận của f. Chú ý chỉ số: nếu f đi từ cơ sở B sang cơ sở B phẩy thì f mũ trừ một đi ngược lại, từ B phẩy sang B." },
          { html: R`<div class="box thm"><span class="lbl">§1.3 Hệ quả 1</span>$\dim V=\dim V'$: $f$ đơn ánh $\iff$ toàn ánh $\iff$ song ánh $\iff\operatorname{Ker}f=\{O\}$.</div><div class="callout">Điều kiện cần của khả nghịch: $\dim V=\dim V'$, ma trận phải <b>vuông</b>.</div>`,
            say: "Kiến thức thứ ba, hệ quả một của định lý số chiều. Khi hai không gian cùng số chiều, thì đơn ánh, toàn ánh, song ánh và nhân bằng vectơ không là bốn điều tương đương. Nhắc thêm: điều kiện cần để khả nghịch là hai không gian cùng số chiều, tức ma trận biểu diễn phải là ma trận vuông. Ma trận không vuông thì không thể khả nghịch." }
        ]},
        { title: "Ba cách tìm ma trận nghịch đảo (Ch. II, Ch. V)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">① Ma trận chéo</span>$\operatorname{diag}(a,b,c)^{-1}=\operatorname{diag}\big(\frac1a,\frac1b,\frac1c\big)$ nếu $a,b,c\neq0$. Ví dụ $\operatorname{diag}(1,2,3)^{-1}=\operatorname{diag}(1,\frac12,\frac13)$.</div>`,
            say: "Ba cách tìm ma trận nghịch đảo, em cần thuộc để chọn nhanh. Cách thứ nhất, ma trận chéo: nghịch đảo từng phần tử trên đường chéo, miễn là chúng khác không. Ví dụ ma trận chéo một, hai, ba có nghịch đảo là ma trận chéo một, một phần hai, một phần ba. Cách này gần như không mất thời gian." },
          { html: R`<div class="box def"><span class="lbl">② Ma trận $2\times2$ — phụ hợp (Ch. V)</span>$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.</div><div class="callout">Ví dụ $P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$: $\det=2-1=1$ ⇒ $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$.</div>`,
            say: "Cách thứ hai, ma trận hai nhân hai, dùng công thức phụ hợp của chương năm. Nghịch đảo bằng một phần định thức, nhân với ma trận mà hai phần tử trên đường chéo đổi chỗ, hai phần tử còn lại đổi dấu. Ví dụ ma trận một, một, một, hai có định thức hai trừ một bằng một, nên nghịch đảo là hai, trừ một, trừ một, một. Mất khoảng mười giây." },
          { html: R`<div class="box def"><span class="lbl">③ Từ $3\times3$ — Gauss–Jordan (Ch. II)</span>Khử $(M\mid I)\to(I\mid M^{-1})$. Ví dụ $M=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$.</div><div class="step"><b class="n">a</b><span>$D_2\leftarrow D_2-D_3$: dòng 2 của khối phải là $(0,1,-1)$.</span></div><div class="step"><b class="n">b</b><span>$D_1\leftarrow D_1-D_2$: dòng 1 của khối phải là $(1,-1,1)$.</span></div>`,
            say: "Cách thứ ba, từ ba nhân ba trở lên mà không chéo, dùng khử Gauss–Jordan: ghép ma trận với ma trận đơn vị rồi biến đổi dòng sao cho khối bên trái thành ma trận đơn vị, khối bên phải sẽ là ma trận nghịch đảo. Ví dụ ma trận tam giác một, một, không, không, một, một, không, không, một. Trừ dòng ba khỏi dòng hai, rồi trừ dòng hai mới khỏi dòng một." },
          { html: R`$$M^{-1}=\begin{pmatrix}1&-1&1\\0&1&-1\\0&0&1\end{pmatrix}$$<div class="callout">Thử: dòng 1 của $M$ nhân cột 3 của $M^{-1}$: $1\cdot1+1\cdot(-1)+0\cdot1=0$ ✔.</div>`,
            say: "Kết quả: ma trận nghịch đảo có các dòng là một, trừ một, một; không, một, trừ một; không, không, một. Thử lại một phần tử: lấy dòng một của M là một, một, không nhân với cột ba của ma trận nghịch đảo là một, trừ một, một, ta được một nhân một cộng một nhân trừ một cộng không nhân một bằng không, đúng như phần tử dòng một cột ba của ma trận đơn vị." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ma trận chéo", title: "Lập ma trận của D rồi nghịch đảo (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Lập ma trận của $D$ trong cơ sở $(e^x,e^{2x},e^{3x})$, kết luận khả nghịch và tính $D^{-1}(e^{2x})$.</div>`,
            say: "Cách một cho ví dụ mẫu. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận của D trong cơ sở gồm e mũ x, e mũ hai x, e mũ ba x, kết luận D khả nghịch rồi tính D mũ trừ một của e mũ hai x. Thử tay năm phút rồi quay lại đối chiếu với thầy.", wait: 120 },
          { html: R`<div class="step"><b class="n">B1</b><span>$e^x,e^{2x},e^{3x}$ ĐLTT (Ch. III, Bài 13a) ⇒ $\mathcal B$ là cơ sở của $V$, $\dim V=3$.</span></div>`,
            say: "Bước một. Ba hàm e mũ x, e mũ hai x, e mũ ba x độc lập tuyến tính, theo chương ba, bài mười ba a. Chúng sinh ra V nên là một cơ sở của V, và số chiều của V bằng ba. Đây là bước đầu bắt buộc phải ghi trong bài làm." },
          { html: R`<div class="step"><b class="n">B2</b><span>$D(e^{kx})=k\,e^{kx}$ ⇒ cột $k$ có đúng một số $k$ ở dòng $k$.</span></div>$$M_{\mathcal B}^{\mathcal B}(D)=\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix}$$`,
            say: "Bước hai. Đạo hàm của e mũ k x bằng k nhân e mũ k x. Vậy cột thứ k của ma trận có đúng một số k nằm ở dòng thứ k, và các chỗ khác bằng không. Với k bằng một, hai, ba, ta có ma trận chéo một, hai, ba. Đây là ma trận biểu diễn D trong cơ sở B, theo mục hai chấm hai." },
          { html: R`<div class="step"><b class="n">B3</b><span>$\det M=1\cdot2\cdot3=6\neq0$ ⇒ $M$ khả nghịch ⇒ $D$ khả nghịch (§2.3).</span></div><div class="callout">Việc 1 xong: $D$ khả nghịch.</div>`,
            say: "Bước ba. Định thức của ma trận chéo bằng tích ba phần tử chéo, một nhân hai nhân ba bằng sáu, khác không. Vậy ma trận khả nghịch, suy ra D khả nghịch theo mục hai chấm ba. Việc thứ nhất của đề đã xong chỉ sau ba bước." },
          { html: R`$$M\big(D^{-1}\big)=M^{-1}=\begin{pmatrix}1&0&0\\0&\frac12&0\\0&0&\frac13\end{pmatrix}$$<div class="callout">Quy tắc ①: nghịch đảo từng phần tử chéo.</div>`,
            say: "Bước bốn. Ma trận của D mũ trừ một là ma trận nghịch đảo. Vì là ma trận chéo, ta nghịch đảo từng phần tử: một thành một, hai thành một phần hai, ba thành một phần ba. Em không cần dùng Gauss–Jordan, và cũng không cần dùng công thức phụ hợp." },
          { html: R`<div class="step"><b class="n">B5</b><span>Cột 2 của $M^{-1}$ là $(0,\frac12,0)^T$ ⇒ $D^{-1}(e^{2x})=0\cdot e^x+\frac12e^{2x}+0\cdot e^{3x}=\dfrac12e^{2x}$.</span></div>`,
            say: "Bước năm. Đề hỏi D mũ trừ một của e mũ hai x, tức là phần tử thứ hai của cơ sở. Ta đọc cột thứ hai của ma trận nghịch đảo: không, một phần hai, không. Nghĩa là D mũ trừ một của e mũ hai x bằng một phần hai nhân e mũ hai x. Đáp số của ví dụ mẫu." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ker = 0 và cùng số chiều", title: "Đơn ánh rồi song ánh (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Chứng minh $\operatorname{Ker}D=\{0\}$ rồi dùng cùng số chiều. Sau đó tìm $g\in V$ với $D(g)=e^{2x}$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Chứng minh nhân của D chỉ có hàm không, rồi dùng cùng số chiều để suy ra song ánh. Sau đó tìm hàm g thuộc V sao cho D của g bằng e mũ hai x. Cách này không cần lập ma trận, chỉ cần tính đạo hàm.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f=ae^x+be^{2x}+ce^{3x}$, $D(f)=ae^x+2be^{2x}+3ce^{3x}=0$.</span></div>`,
            say: "Bước một. Lấy hàm f trong nhân của D. Hàm f nằm trong V nên có dạng a e mũ x cộng b e mũ hai x cộng c e mũ ba x. D của f bằng a e mũ x cộng hai b e mũ hai x cộng ba c e mũ ba x, và ta cho nó bằng hàm không." },
          { html: R`<div class="step"><b class="n">B2</b><span>ĐLTT ⇒ $a=0,\ 2b=0,\ 3c=0$ ⇒ $f=0$: $\operatorname{Ker}D=\{0\}$.</span></div><div class="step"><b class="n">B3</b><span>$D:V\to V$ cùng số chiều ⇒ đơn ánh ⇒ song ánh ⇒ khả nghịch (Hệ quả 1).</span></div>`,
            say: "Bước hai. Ba hàm độc lập tuyến tính nên các hệ số a, hai b, ba c đều bằng không. Do đó f là hàm không và nhân của D chỉ gồm hàm không, tức D đơn ánh. Bước ba. D đi từ V vào V, cùng số chiều, nên đơn ánh kéo theo song ánh, và D khả nghịch theo hệ quả một của định lý số chiều." },
          { html: R`<div class="step"><b class="n">B4</b><span>Tìm $g$: $ae^x+2be^{2x}+3ce^{3x}=e^{2x}$ ⇒ $a=0,\ 2b=1,\ 3c=0$.</span></div><div class="ans-line">$D^{-1}(e^{2x})=g=\dfrac12e^{2x}$</div>`,
            say: "Bước bốn. Tìm g bằng a e mũ x cộng b e mũ hai x cộng c e mũ ba x sao cho D của g bằng e mũ hai x. Đồng nhất hệ số, vì ba hàm độc lập tuyến tính: a bằng không, hai b bằng một, ba c bằng không. Vậy b bằng một phần hai và g bằng một phần hai e mũ hai x. Trùng kết quả của Cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đoán nguyên hàm trong V rồi thử", title: "Phép thử nhanh (≈ 20 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tìm $g\in V$ sao cho $g'=e^{2x}$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Tìm một hàm g nằm trong V sao cho đạo hàm của g bằng e mũ hai x. Hãy nghĩ đến nguyên hàm của lớp mười hai, rồi nhớ kiểm tra hàm tìm được có nằm trong V không.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\Big(\dfrac12e^{2x}\Big)'=e^{2x}$ và $\dfrac12e^{2x}\in V$ ✔.</span></div><div class="callout">Vì $D$ song ánh nên $g=\dfrac12e^{2x}$ là nghịch ảnh <b>duy nhất</b>.</div>`,
            say: "Bước một. Đạo hàm của một phần hai e mũ hai x bằng e mũ hai x, và hàm một phần hai e mũ hai x nằm trong V vì là bội của một hàm cơ sở. Vậy g bằng một phần hai e mũ hai x thỏa mãn. Vì D là song ánh, theo Cách hai, nghịch ảnh duy nhất, nên đây chính là D mũ trừ một của e mũ hai x." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: không có “+ C”</span>$D^{-1}(e^{2x})\neq\frac12e^{2x}+C$ với $C\neq0$, vì hàm hằng khác $0$ <b>không thuộc</b> $V$.</div>`,
            say: "Bước hai, một cái bẫy. Nhiều bạn viết thêm cộng hằng số C như khi tìm nguyên hàm. Sai, vì ánh xạ ngược phải cho ra hàm thuộc V, mà hàm hằng khác không không thuộc V. Đáp số chỉ là một phần hai e mũ hai x, không có cộng C." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Ma trận chéo</td><td>Ch. IV §2.2, §2.3</td><td>≈ 2 phút</td><td>Đề hỏi cả khả nghịch lẫn $D^{-1}$</td></tr><tr><td>2. Ker = 0</td><td>Ch. IV §1.3</td><td>≈ 2 phút</td><td>Chỉ chứng minh khả nghịch</td></tr><tr><td>3. Nguyên hàm</td><td>Lớp 12</td><td>≈ 20 giây</td><td>Thử lại, hoặc chỉ cần $D^{-1}$</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng mục hai chấm hai và hai chấm ba của chương bốn, khoảng hai phút, dùng khi đề hỏi cả khả nghịch lẫn ánh xạ ngược. Cách hai dùng hệ quả định lý số chiều, khoảng hai phút, dùng khi chỉ cần chứng minh khả nghịch. Cách ba dùng nguyên hàm lớp mười hai, khoảng hai mươi giây, dùng để thử lại hoặc khi chỉ cần tính ánh xạ ngược." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> làm được cả hai ý chỉ trong một bước lập ma trận. Dùng <b>Cách 3</b> để thử lại.</div>`,
            say: "Cho ví dụ mẫu này, cách tối ưu là Cách một, vì một ma trận chéo trả lời được cả hai ý của đề. Em nên viết Cách một làm lời giải chính, rồi thêm một dòng theo Cách ba để thử lại kết quả. Cách hai chỉ nên dùng khi đề chỉ hỏi khả nghịch mà không muốn lập ma trận." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung về nghịch đảo</span>① Ma trận <b>chéo</b> ⇒ nghịch đảo từng phần tử.<br>② Ma trận $2\times2$ ⇒ <b>phụ hợp</b>.<br>③ Từ $3\times3$ không chéo ⇒ <b>Gauss–Jordan</b>.</div><div class="callout">Hợp ánh xạ ⇒ nhân ma trận, $h$ đứng <b>bên trái</b>.</div>`,
            say: "Quy tắc chung cho mọi bài của dạng chín. Ma trận chéo thì nghịch đảo từng phần tử. Ma trận hai nhân hai thì dùng công thức phụ hợp. Từ ba nhân ba trở lên mà không chéo thì dùng Gauss–Jordan. Còn khi đề cho hợp ánh xạ thì nhân ma trận, nhớ ma trận của ánh xạ làm sau đứng bên trái. Nắm bốn quy tắc này là em xử lý được mọi bài của dạng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại nhanh</span>Nhân $M\cdot M^{-1}$ phải ra $I$: $\operatorname{diag}(1,2,3)\cdot\operatorname{diag}(1,\frac12,\frac13)=\operatorname{diag}(1,1,1)$ ✔.<br>Hoặc lấy <b>đạo hàm</b> hàm vừa tìm: phải ra hàm đầu bài.</div>`,
            say: "Mẹo thử lại trong mười giây. Cách thứ nhất, nhân ma trận với ma trận nghịch đảo vừa tìm, phải được ma trận đơn vị. Với ma trận chéo thì nhân từng phần tử: một nhân một, hai nhân một phần hai, ba nhân một phần ba, đều bằng một. Cách thứ hai, lấy đạo hàm hàm vừa tìm, phải ra đúng hàm ban đầu của đề." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — thêm “+ C”</span>Trong $V$ không có hằng số khác $0$, nên $D^{-1}(e^{2x})=\frac12e^{2x}$, không cộng $C$.</div><div class="box warn"><span class="lbl">Bẫy 2 — sai thứ tự hợp</span>$M(h\circ f)=M(h)M(f)$, không phải $M(f)M(h)$. Tích ma trận <b>không giao hoán</b>.</div>`,
            say: "Hai bẫy hay gặp. Bẫy thứ nhất: thêm hằng số C vào ánh xạ ngược. Trong V không có hằng số khác không, nên đáp số không có cộng C. Bẫy thứ hai: sai thứ tự khi hợp ánh xạ. Ma trận của h hợp f bằng ma trận của h nhân ma trận của f, không được đảo lại, vì tích ma trận không có tính giao hoán." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — cơ sở không khớp / không vuông</span>Chỉ nhân được $M(h)M(f)$ khi cơ sở đích của $f$ = cơ sở nguồn của $h$. Ma trận <b>không vuông</b> thì không có nghịch đảo.</div>`,
            say: "Bẫy thứ ba: dùng cơ sở không khớp nhau, hoặc tìm nghịch đảo của ma trận không vuông. Chỉ được nhân hai ma trận khi cơ sở đích của ánh xạ thứ nhất trùng với cơ sở nguồn của ánh xạ thứ hai. Và một ma trận không vuông, tức hai không gian khác số chiều, thì không bao giờ khả nghịch, nên đừng cố tìm nghịch đảo." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 9", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ mẫu</span>$M(D)=\operatorname{diag}(1,2,3)$ khả nghịch ⇒ $D$ khả nghịch; $M(D^{-1})=\operatorname{diag}(1,\frac12,\frac13)$ ⇒ $D^{-1}(e^{2x})=\dfrac12e^{2x}$.</div><div class="callout">Từ điển: $M(h\circ f)=M(h)M(f)$ · $M(f^{-1})=M(f)^{-1}$.</div>`,
            say: "Tóm tắt dạng chín. Đáp số ví dụ mẫu: ma trận của D là ma trận chéo một, hai, ba, khả nghịch, nên D khả nghịch. Ma trận của D mũ trừ một là ma trận chéo một, một phần hai, một phần ba, suy ra D mũ trừ một của e mũ hai x bằng một phần hai e mũ hai x. Và từ điển quan trọng: hợp ánh xạ ứng với tích ma trận, ánh xạ ngược ứng với ma trận nghịch đảo." },
          { html: R`<div class="callout">🎯 Đề thi dạng 9: lập ma trận trong cơ sở phù hợp ⇒ chọn cách nghịch đảo theo kích thước (chéo / $2\times2$ / Gauss–Jordan) ⇒ thử lại bằng $MM^{-1}=I$ hoặc đạo hàm.</div>`,
            say: "Chiến lược thi cho dạng chín: lập ma trận trong cơ sở phù hợp, chọn cách nghịch đảo theo kích thước và dạng ma trận, là chéo, hai nhân hai, hay Gauss–Jordan, rồi thử lại bằng tích bằng ma trận đơn vị hoặc bằng đạo hàm. Hẹn gặp em ở video tiếp theo, và em hãy xem thêm video Bài sáu để làm bài đầy đủ cả ba giá trị D mũ trừ một." }
        ]}
      ]}
    ]
  };
})();
