/* Video giải bài — Chương 4, d12: Dạng 12 — ví dụ mẫu (Đẳng cấu, số chiều của L(V,V'): R_3[X] và Mat(2,2); dim L(R^3,R^2)) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d12"] = {
    id: "g-d12", title: "Dạng 12 — Đẳng cấu và số chiều của L(V,V′)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ mẫu · Dạng 12</span>a) $\mathbb R_3[X]$ và $Mat_{\mathbb R}(2,2)$ có đẳng cấu không?<br>b) Tính $\dim L(\mathbb R^3,\mathbb R^2)$.</div>`,
            say: "Chào em. Hôm nay là một dạng bài ngắn nhưng rất hay ra thi: đẳng cấu và số chiều của không gian các ánh xạ tuyến tính. Đề có hai câu hỏi. Câu một: không gian các đa thức bậc nhỏ hơn hoặc bằng ba, ký hiệu R ba của X, và không gian các ma trận hai nhân hai trên R, có đẳng cấu với nhau không? Câu hai: tính số chiều của không gian L của R ba vào R hai." },
          { html: R`<div class="chips"><span class="chip c1">$\mathbb R_3[X]$: bậc $\le3$</span><span class="chip c2">$Mat(2,2)$: 2 hàng 2 cột</span><span class="chip c3">$L(\mathbb R^3,\mathbb R^2)$: ánh xạ tuyến tính</span></div><div class="callout">Cả hai câu đều quy về <b>đếm số chiều</b>.</div>`,
            say: "Gạch chân dữ kiện. Có ba không gian xuất hiện: đa thức bậc nhỏ hơn hoặc bằng ba, ma trận hai nhân hai, và không gian các ánh xạ tuyến tính từ R ba vào R hai. Chìa khóa của cả hai câu hỏi nằm ở một việc duy nhất: đếm số chiều. Còn đếm thế nào cho nhanh và không sai thì thầy sẽ nói kỹ." },
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Em <b>dừng video</b>, tự đếm số chiều của ba không gian trên và trả lời hai câu hỏi.</div>`,
            say: "Em hãy dừng video và tự đếm số chiều của ba không gian vừa nêu, rồi thử trả lời hai câu hỏi. Chú ý một bẫy quen thuộc: số chiều của không gian đa thức bậc nhỏ hơn hoặc bằng n không phải là n. Hãy xem em có rơi vào bẫy này không.", wait: 60 }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu nhận ra</span>Đề hỏi “hai không gian có <b>đẳng cấu</b> không”, “$\dim L_K(V,V')$”, “$\dim V^*$”, hoặc yêu cầu <b>chứng minh</b> một ánh xạ là đẳng cấu.</div>`,
            say: "Dấu hiệu nhận ra dạng này. Đề hỏi hai không gian có đẳng cấu hay không. Hoặc đề hỏi số chiều của không gian L của V vào V phẩy, hay số chiều của không gian đối ngẫu. Hoặc đề yêu cầu chứng minh một ánh xạ cho trước là đẳng cấu. Gặp bất kỳ dấu hiệu nào, em nghĩ ngay đến chuyện đếm số chiều." },
          { html: R`<div class="step"><b class="n">1</b><span>Đẳng cấu $\iff$ <b>cùng số chiều</b> (Định lý 1.5).</span></div><div class="step"><b class="n">2</b><span>$\dim L_K(V,V')=\dim V\cdot\dim V'$ (Định lý 2.3); $\dim V^*=\dim V$.</span></div><div class="step"><b class="n">3</b><span>Chứng minh $f$ đẳng cấu: cùng số chiều + $\operatorname{Ker}f=\{O\}$, hoặc ma trận khả nghịch.</span></div>`,
            say: "Ba bước chung. Một: hai không gian hữu hạn chiều đẳng cấu khi và chỉ khi cùng số chiều, đó là định lý một chấm năm của chương bốn. Hai: số chiều của L của V vào V phẩy bằng tích hai số chiều, định lý hai chấm ba; và số chiều của không gian đối ngẫu bằng số chiều của V. Ba: để chứng minh f là đẳng cấu, kiểm tra cùng số chiều và nhân bằng không, hoặc ma trận biểu diễn khả nghịch." },
          { html: R`<table class="mini"><tr><td><b>Câu</b></td><td><b>Cách</b></td><td><b>Kiến thức</b></td></tr><tr><td>a)</td><td>1 so sánh số chiều</td><td>Ch. IV §1.5</td></tr><tr><td>a)</td><td>2 chỉ ra đẳng cấu cụ thể</td><td>Ch. IV §1.3, 1.5</td></tr><tr><td>a)</td><td>3 qua tọa độ</td><td>Ch. III</td></tr><tr><td>b)</td><td>qua ma trận · đếm tham số · cơ sở</td><td>Ch. IV §2.1–2.3</td></tr></table>`,
            say: "Câu a có ba cách. Cách một: so sánh số chiều, nhanh nhất, chương bốn mục một chấm năm. Cách hai: chỉ ra một đẳng cấu cụ thể, cần khi đề yêu cầu chỉ rõ đẳng cấu. Cách ba: đi qua ánh xạ tọa độ của chương ba. Câu b cũng có ba cách: đi qua ma trận, đếm số tham số tự do, hoặc viết ra một cơ sở tường minh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại lý thuyết cho từng cách", scenes: [
        { title: "Định lý đẳng cấu và số chiều", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, Định lý 1.5</span>Hai không gian hữu hạn chiều trên cùng $K$ đẳng cấu $\iff$ <b>cùng số chiều</b>. Mọi không gian $n$ chiều đẳng cấu $K^n$ qua $x\mapsto x_{\mathcal B}$ (tọa độ).</div>`,
            say: "Lý thuyết một: định lý đẳng cấu, mục một chấm năm. Hai không gian hữu hạn chiều trên cùng một trường đẳng cấu khi và chỉ khi chúng cùng số chiều. Đặc biệt, mọi không gian n chiều đều đẳng cấu với K mũ n, qua ánh xạ gửi một vectơ đến tọa độ của nó trong một cơ sở. Khái niệm tọa độ này quen thuộc từ chương ba." },
          { html: R`<table class="mini"><tr><td><b>Không gian</b></td><td><b>Cơ sở</b></td><td><b>$\dim$</b></td></tr><tr><td>$K^n$</td><td>$e_1,\dots,e_n$</td><td>$n$</td></tr><tr><td>$K_n[X]$</td><td>$1,X,\dots,X^n$</td><td>$n+1$</td></tr><tr><td>$Mat(m,n)$</td><td>$E_{ij}$ (ô $(i,j)$ bằng 1)</td><td>$mn$</td></tr></table>`,
            say: "Lý thuyết hai: số chiều của các không gian quen thuộc, từ chương ba. K mũ n có số chiều n, với cơ sở chính tắc. Không gian đa thức bậc nhỏ hơn hoặc bằng n có cơ sở một, X, đến X mũ n, tức n cộng một phần tử, nên số chiều là n cộng một. Không gian ma trận m nhân n có cơ sở gồm các ma trận E i j, có đúng một ô bằng một còn lại bằng không, nên số chiều là m nhân n." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, Định lý 2.3 · mục 2.2</span>$f\mapsto M_{\mathcal B}^{\mathcal B'}(f)$ là <b>đẳng cấu</b> $L_K(V,V')\to Mat_K(m,n)$ ⇒ $\dim L_K(V,V')=mn=\dim V\cdot\dim V'$.</div>`,
            say: "Lý thuyết ba: định lý hai chấm ba. Ánh xạ gửi f đến ma trận biểu diễn của nó trong cặp cơ sở đã chọn là một đẳng cấu từ L của V vào V phẩy lên không gian ma trận m nhân n, với n là số chiều của V và m là số chiều của V phẩy. Hệ quả: số chiều của L của V vào V phẩy bằng m nhân n, tức tích hai số chiều." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, mục 1.3 — Hệ quả 1</span>Nếu $\dim V=\dim V'$ (hữu hạn) thì: $f$ đơn ánh $\iff f$ toàn ánh $\iff f$ song ánh $\iff\operatorname{Ker}f=\{O\}$.</div><div class="callout">Dùng cho Cách 2: cùng số chiều + $\operatorname{Ker}=\{O\}$ ⇒ đẳng cấu.</div>`,
            say: "Lý thuyết bốn, dùng cho cách hai: hệ quả một của mục một chấm ba. Nếu hai không gian cùng số chiều hữu hạn thì f đơn ánh, toàn ánh, song ánh, và nhân bằng không đều tương đương nhau. Nhờ đó chỉ cần chứng minh f tuyến tính và nhân bằng không là xong, không phải chứng minh toàn ánh riêng." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1 · So sánh số chiều", title: "Ý a: đếm số chiều", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý a, Cách 1: tìm cơ sở của $\mathbb R_3[X]$ và của $Mat(2,2)$, đếm. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý a, cách một. Hãy tìm một cơ sở của mỗi không gian rồi đếm số phần tử. Em dừng video và thử trước. Cách này chỉ mất khoảng mười giây nhưng cần đếm đúng.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\mathbb R_3[X]$ có cơ sở $(1,X,X^2,X^3)$.</span></div><div class="callout">4 phần tử ⇒ $\dim\mathbb R_3[X]=3+1=4$.</div>`,
            say: "Không gian đa thức bậc nhỏ hơn hoặc bằng ba có cơ sở là một, X, X bình, X mũ ba. Mọi đa thức bậc nhỏ hơn hoặc bằng ba đều viết duy nhất dưới dạng a không cộng a một X cộng a hai X bình cộng a ba X mũ ba. Có bốn phần tử, nên số chiều là bốn. Chú ý: ba cộng một, chứ không phải ba." },
          { html: R`<div class="step"><b class="n">B2</b><span>$Mat(2,2)$ có cơ sở $E_{11},E_{12},E_{21},E_{22}$.</span></div><div class="callout">4 phần tử ⇒ $\dim Mat(2,2)=2\cdot2=4$.</div>`,
            say: "Không gian ma trận hai nhân hai có cơ sở gồm bốn ma trận: E mười một, E mười hai, E hai mươi mốt, E hai mươi hai, mỗi ma trận có đúng một ô bằng một còn lại bằng không. Số chiều là hai nhân hai bằng bốn." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$\dim\mathbb R_3[X]=4=\dim Mat(2,2)$ ⇒ <b>đẳng cấu</b> (Định lý 1.5).</div>`,
            say: "Cả hai có số chiều bằng bốn, theo định lý một chấm năm, hai không gian đẳng cấu với nhau. Cách một cho câu trả lời chỉ trong khoảng mười giây. Nếu đề chỉ hỏi có đẳng cấu hay không thì đến đây là đủ bài." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2 · Đẳng cấu cụ thể", title: "Ý a: chỉ ra một đẳng cấu", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý a, Cách 2: đề nghị “chỉ ra một đẳng cấu”. Em <b>dừng video</b>, thử tự đặt $\varphi:\mathbb R_3[X]\to Mat(2,2)$ và chứng minh.</div>`,
            say: "Ý a, cách hai. Nếu đề yêu cầu chỉ ra một đẳng cấu cụ thể thì chỉ so sánh số chiều là chưa đủ. Em hãy dừng video, tự đặt một ánh xạ phi từ R ba của X vào ma trận hai nhân hai, và chứng minh nó là đẳng cấu.", wait: 90 },
          { html: R`<div class="callout">$\varphi(a_0+a_1X+a_2X^2+a_3X^3)=\begin{pmatrix}a_0&a_1\\a_2&a_3\end{pmatrix}$</div><div class="step"><b class="n">•</b><span>Xếp 4 hệ số vào 4 ô, theo thứ tự đọc.</span></div>`,
            say: "Ta đặt phi của đa thức a không cộng a một X cộng a hai X bình cộng a ba X mũ ba bằng ma trận có dòng một là a không, a một, và dòng hai là a hai, a ba. Nghĩa là xếp bốn hệ số vào bốn ô theo thứ tự đọc chữ, từ trái sang phải, từ trên xuống dưới. Cần kiểm tra ba điều: tuyến tính, nhân bằng không, và hai không gian cùng số chiều." },
          { html: R`<div class="step"><b class="n">B1</b><span>Lấy $P=\sum a_iX^i$, $Q=\sum b_iX^i$. Hệ số của $\alpha P+\beta Q$ là $\alpha a_i+\beta b_i$.</span></div><div class="step"><b class="n">B2</b><span>$\varphi(\alpha P+\beta Q)=\begin{pmatrix}\alpha a_0+\beta b_0&\alpha a_1+\beta b_1\\\alpha a_2+\beta b_2&\alpha a_3+\beta b_3\end{pmatrix}=\alpha\varphi(P)+\beta\varphi(Q)$.</span></div>`,
            say: "Kiểm tra tuyến tính. Lấy hai đa thức P và Q với hệ số a i và b i. Đa thức anpha P cộng bêta Q có hệ số thứ i là anpha a i cộng bêta b i. Do đó phi của anpha P cộng bêta Q là ma trận có bốn ô là anpha a i cộng bêta b i. Tách ma trận này thành anpha nhân ma trận của P cộng bêta nhân ma trận của Q. Vậy phi tuyến tính." },
          { html: R`<div class="step"><b class="n">B3</b><span>$\varphi(P)=O\Rightarrow a_0=a_1=a_2=a_3=0\Rightarrow P=0$.</span></div><div class="callout">$\operatorname{Ker}\varphi=\{0\}$ ⇒ $\varphi$ đơn ánh.</div>`,
            say: "Kiểm tra nhân. Nếu phi của P bằng ma trận không thì cả bốn ô đều bằng không, nghĩa là a không, a một, a hai, a ba đều bằng không, tức P là đa thức không. Vậy nhân của phi chỉ có đa thức không, phi đơn ánh." },
          { html: R`<div class="step"><b class="n">B4</b><span>$\dim\mathbb R_3[X]=\dim Mat(2,2)=4$ và $\varphi$ đơn ánh ⇒ $\varphi$ toàn ánh (Hệ quả 1, §1.3).</span></div><div class="callout">$\varphi$ song ánh, tuyến tính ⇒ <b>đẳng cấu</b>.</div>`,
            say: "Hai không gian cùng số chiều bằng bốn và phi đơn ánh, theo hệ quả một của mục một chấm ba thì phi cũng toàn ánh. Vậy phi là song ánh tuyến tính, tức là đẳng cấu. Nhắc lại: nếu f song ánh và tuyến tính thì f nghịch đảo tự động tuyến tính, nên không cần kiểm tra thêm." },
          { html: R`<div class="box ex"><span class="lbl">Ánh xạ ngược</span>$\varphi^{-1}\begin{pmatrix}m_{11}&m_{12}\\m_{21}&m_{22}\end{pmatrix}=m_{11}+m_{12}X+m_{21}X^2+m_{22}X^3$.</div>`,
            say: "Ta cũng viết được ngay ánh xạ ngược: ma trận m mười một, m mười hai, m hai mươi mốt, m hai mươi hai được gửi về đa thức m mười một cộng m mười hai X cộng m hai mươi mốt X bình cộng m hai mươi hai X mũ ba. Cách hai mất khoảng hai phút, và cho ta một đẳng cấu tường minh." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3 · Qua tọa độ", title: "Ý a: ghép hai ánh xạ tọa độ", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý a, Cách 3: chứng minh cả hai không gian đẳng cấu với $\mathbb R^4$ rồi suy ra. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý a, cách ba. Hãy chỉ ra rằng cả hai không gian đều đẳng cấu với R bốn, rồi suy ra chúng đẳng cấu với nhau. Em dừng video và thử trước, cách này chỉ mất khoảng một phút.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$c_1:\mathbb R_3[X]\to\mathbb R^4$, $P\mapsto(a_0,a_1,a_2,a_3)$ là đẳng cấu (tọa độ theo $1,X,X^2,X^3$).</span></div><div class="step"><b class="n">B2</b><span>$c_2:Mat(2,2)\to\mathbb R^4$, $M\mapsto(m_{11},m_{12},m_{21},m_{22})$ là đẳng cấu.</span></div>`,
            say: "Ánh xạ tọa độ thứ nhất c một gửi đa thức đến bộ bốn hệ số a không, a một, a hai, a ba, là một đẳng cấu từ R ba của X lên R bốn. Ánh xạ tọa độ thứ hai c hai gửi ma trận đến bộ bốn ô m mười một, m mười hai, m hai mươi mốt, m hai mươi hai, là một đẳng cấu từ ma trận hai nhân hai lên R bốn. Đây là nội dung định lý một chấm năm." },
          { html: R`<div class="callout">$\varphi=c_2^{-1}\circ c_1$: hợp của các đẳng cấu là <b>đẳng cấu</b>.</div><div class="box sum"><span class="lbl">Suy ra</span>$\mathbb R_3[X]\cong\mathbb R^4\cong Mat(2,2)$.</div>`,
            say: "Ghép lại: c hai nghịch đảo hợp với c một là một đẳng cấu từ R ba của X sang ma trận hai nhân hai, vì nghịch đảo và hợp của các đẳng cấu vẫn là đẳng cấu. Thực ra đây chính là ánh xạ phi ở cách hai. Cách ba tiện khi cần liên hệ nhiều không gian với nhau: chỉ cần đưa tất cả về R mũ số chiều." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1 · Qua ma trận", title: "Ý b: L(R³,R²) đẳng cấu Mat(2,3)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý b, Cách 1: $f\mapsto M(f)$ biến $L(\mathbb R^3,\mathbb R^2)$ thành không gian ma trận nào? Em <b>dừng video</b> và thử.</div>`,
            say: "Ý b, cách một. Mỗi ánh xạ tuyến tính f từ R ba vào R hai có ma trận biểu diễn trong cơ sở chính tắc. Hỏi đó là ma trận cỡ nào, và có bao nhiêu chiều? Em dừng video và thử trước.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f:\mathbb R^3\to\mathbb R^2$ ⇒ $A=M(f)$ có <b>2 hàng, 3 cột</b> (cột $j$ là $f(e_j)\in\mathbb R^2$).</span></div><div class="callout">Quy tắc: số hàng = $\dim$ đích = 2; số cột = $\dim$ nguồn = 3.</div>`,
            say: "Ma trận của f có mỗi cột là f của e j, mà f của e j là vectơ của R hai, nên mỗi cột có hai phần tử. Có ba cột vì nguồn có ba vectơ cơ sở. Vậy A có hai hàng, ba cột. Quy tắc nhớ: số hàng bằng số chiều của không gian đích, số cột bằng số chiều của không gian nguồn." },
          { html: R`<div class="step"><b class="n">B2</b><span>$f\mapsto M(f)$ là đẳng cấu $L(\mathbb R^3,\mathbb R^2)\to Mat(2,3)$ (Định lý 2.3).</span></div><div class="box sum"><span class="lbl">Kết luận</span>$\dim L(\mathbb R^3,\mathbb R^2)=\dim Mat(2,3)=2\cdot3=6$.</div>`,
            say: "Theo định lý hai chấm ba, ánh xạ gửi f đến ma trận của nó là một đẳng cấu từ L của R ba vào R hai lên không gian ma trận hai nhân ba. Số chiều của không gian ma trận hai nhân ba là hai nhân ba bằng sáu. Vậy số chiều của L của R ba vào R hai bằng sáu. Cách một mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2 · Đếm tham số", title: "Ý b: f được xác định bởi 3 vectơ của R²", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý b, Cách 2: $f$ được xác định bởi những dữ kiện nào (mục 2.1)? Có bao nhiêu số tự do? Em <b>dừng video</b> và thử.</div>`,
            say: "Ý b, cách hai. Theo mục hai chấm một, một ánh xạ tuyến tính được xác định hoàn toàn bởi ảnh của một cơ sở, và ảnh có thể chọn tùy ý. Hỏi: để cho một ánh xạ f cần chọn bao nhiêu số thực tự do? Em dừng video và thử đếm.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f$ ↔ bộ ba $\big(f(e_1),f(e_2),f(e_3)\big)$, mỗi $f(e_j)\in\mathbb R^2$ <b>tùy ý</b> (mục 2.1).</span></div><div class="step"><b class="n">B2</b><span>Mỗi vectơ $\mathbb R^2$ có 2 tọa độ tự do ⇒ $3\times2=6$ số tự do.</span></div>`,
            say: "Ánh xạ f tương ứng một một với bộ ba vectơ f của e một, f của e hai, f của e ba, mỗi vectơ là phần tử tùy ý của R hai. Mỗi vectơ của R hai có hai tọa độ tự do. Có ba vectơ, nên tổng cộng ba nhân hai bằng sáu số thực tự do." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$L(\mathbb R^3,\mathbb R^2)\cong(\mathbb R^2)^3\cong\mathbb R^6$ ⇒ $\dim=6$.</div>`,
            say: "Vậy không gian L của R ba vào R hai đẳng cấu với R hai lũy thừa ba, tức đẳng cấu với R sáu, và số chiều là sáu. Kết quả trùng với cách một. Cách hai mất khoảng ba mươi giây, rất tiện vì không cần nhớ định lý hai chấm ba, chỉ cần hiểu mục hai chấm một." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3 · Cơ sở tường minh", title: "Ý b: viết ra 6 ánh xạ cơ sở", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Ý b, Cách 3: viết ra một <b>cơ sở</b> của $L(\mathbb R^3,\mathbb R^2)$. Em <b>dừng video</b> và thử.</div>`,
            say: "Ý b, cách ba, dành cho ai muốn chắc chắn nhất: viết hẳn ra một cơ sở của không gian L của R ba vào R hai rồi đếm. Em dừng video và thử trước, gợi ý là mượn cơ sở E i j của ma trận.", wait: 60 },
          { html: R`<div class="callout">$f_{ij}(x_1,x_2,x_3)=x_j\,e'_i$, $\ i=1,2$; $\ j=1,2,3$ (ma trận $E_{ij}$ cỡ $2\times3$).</div><div class="step"><b class="n">•</b><span>Ví dụ: $f_{21}(x_1,x_2,x_3)=(0,\ x_1)$.</span></div>`,
            say: "Với i bằng một hoặc hai, và j bằng một, hai hoặc ba, đặt f i j của x một, x hai, x ba bằng x j nhân vectơ e phẩy i của R hai. Ví dụ f hai một của x một, x hai, x ba bằng không, x một. Đó là ánh xạ có ma trận E i j cỡ hai nhân ba. Có hai nhân ba bằng sáu ánh xạ như vậy." },
          { html: R`<div class="step"><b class="n">B1</b><span><b>Sinh:</b> $f=\sum a_{ij}f_{ij}$ với $a_{ij}$ là các ô của $M(f)$.</span></div><div class="step"><b class="n">B2</b><span><b>ĐLTT:</b> $\sum c_{ij}f_{ij}=0$; tính tại $e_k$: $\sum_ic_{ik}e'_i=0$ ⇒ $c_{ik}=0$.</span></div><div class="box sum"><span class="lbl">Kết luận</span>6 ánh xạ là cơ sở ⇒ $\dim L(\mathbb R^3,\mathbb R^2)=6$.</div>`,
            say: "Kiểm tra là cơ sở. Sinh: mọi f bằng tổng a i j nhân f i j, với a i j là các ô của ma trận của f. Độc lập tuyến tính: nếu tổng c i j nhân f i j bằng không, tính tại vectơ e k ta được tổng theo i của c i k nhân e phẩy i bằng không, mà e phẩy một và e phẩy hai độc lập, nên mọi c i k bằng không. Vậy sáu ánh xạ là một cơ sở, số chiều bằng sáu. Cách này chắc chắn nhưng dài." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>a1 số chiều</td><td>IV §1.5</td><td>≈ 10″</td><td>hỏi có đẳng cấu</td></tr><tr><td>a2 cụ thể</td><td>IV §1.3</td><td>≈ 2′</td><td>“chỉ ra đẳng cấu”</td></tr><tr><td>a3 tọa độ</td><td>III</td><td>≈ 1′</td><td>nhiều không gian</td></tr><tr><td>b $\dim L$</td><td>IV §2.3</td><td>≈ 30″</td><td>$\dim V\cdot\dim V'$</td></tr></table>`,
            say: "Bảng so sánh. Câu a, cách một, so sánh số chiều, mất khoảng mười giây, dùng khi đề chỉ hỏi có đẳng cấu hay không. Cách hai, chỉ ra đẳng cấu cụ thể, khoảng hai phút, dùng khi đề yêu cầu chỉ ra đẳng cấu. Cách ba, qua tọa độ, khoảng một phút, tiện khi có nhiều không gian cần so sánh. Câu b: dùng công thức số chiều bằng tích hai số chiều, khoảng ba mươi giây." },
          { html: R`<div class="box sum"><span class="lbl">Nhanh nhất cho bài này</span>a) <b>Cách 1</b> (10 giây): $4=4$ ⇒ đẳng cấu.<br>b) $\dim L(\mathbb R^3,\mathbb R^2)=3\cdot2=6$ (30 giây).</div><div class="callout">Đề hỏi “<b>có</b> đẳng cấu không” ⇒ Cách 1. Đề yêu cầu “<b>chỉ ra</b> một đẳng cấu” ⇒ Cách 2.</div>`,
            say: "Cách nhanh nhất cho bài này: câu a dùng cách một, so sánh bốn bằng bốn, mười giây. Câu b dùng ngay công thức ba nhân hai bằng sáu. Quy tắc chung: đề hỏi có đẳng cấu hay không thì chỉ cần so sánh số chiều. Đề yêu cầu chỉ ra một đẳng cấu thì phải viết ánh xạ và chứng minh theo cách hai. Đọc kỹ động từ của đề để chọn cách." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Bảng số chiều, mẹo nhìn nhanh, lỗi hay gặp", scenes: [
        { title: "Bảng số chiều các không gian quen thuộc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Không gian</b></td><td><b>$\dim$</b></td><td><b>Ví dụ</b></td></tr><tr><td>$K^n$</td><td>$n$</td><td>$\mathbb R^3\to3$</td></tr><tr><td>$K_n[X]$</td><td>$n+1$</td><td>$\mathbb R_3[X]\to4$</td></tr><tr><td>$Mat(m,n)$</td><td>$mn$</td><td>$Mat(2,3)\to6$</td></tr><tr><td>$L(V,V')$</td><td>$\dim V\cdot\dim V'$</td><td>$L(\mathbb R^3,\mathbb R^2)\to6$</td></tr><tr><td>$V^*$</td><td>$\dim V$</td><td>$(\mathbb R^3)^*\to3$</td></tr></table>`,
            say: "Bảng số chiều em nên thuộc lòng. K mũ n có số chiều n. Đa thức bậc nhỏ hơn hoặc bằng n có số chiều n cộng một. Ma trận m nhân n có số chiều m nhân n. L của V vào V phẩy có số chiều là tích số chiều của V và V phẩy. Không gian đối ngẫu có cùng số chiều với V. Ví dụ R ba có ba, R ba của X có bốn, ma trận hai nhân ba có sáu, L của R ba vào R hai có sáu, đối ngẫu của R ba có ba." },
          { html: R`<div class="box thm"><span class="lbl">Mẹo nhìn nhanh</span>$\mathbb R_3[X]\cong Mat(2,2)\cong\mathbb R^4$; $\ L(\mathbb R^3,\mathbb R^2)\cong Mat(2,3)\cong\mathbb R^6\cong\mathbb R_5[X]$. Mọi không gian cùng $\dim$ đều “giống nhau”.</div>`,
            say: "Mẹo nhìn nhanh: nhìn ra các không gian có cùng số chiều thì mọi chuyện đơn giản. R ba của X, ma trận hai nhân hai, R bốn cùng bốn chiều nên đẳng cấu nhau. L của R ba vào R hai, ma trận hai nhân ba, R sáu và đa thức bậc nhỏ hơn hoặc bằng năm cùng sáu chiều nên đẳng cấu nhau. Đẳng cấu nghĩa là đổi tên phần tử mà không đổi phép toán." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span><ul><li>$\dim K_n[X]=n+1$, <b>không phải</b> $n$.</li><li>$\dim L(\mathbb R^3,\mathbb R^2)=3\cdot2=6$, <b>không phải</b> $3+2=5$.</li><li>$\dim V\neq\dim V'$ ⇒ <b>không thể</b> đẳng cấu: $\mathbb R_2[X]$ (3 chiều) và $Mat(2,2)$ (4 chiều).</li></ul></div>`,
            say: "Ba bẫy hay gặp. Một: số chiều của đa thức bậc nhỏ hơn hoặc bằng n là n cộng một, rất hay quên cộng một. Hai: số chiều của L của V vào V phẩy là tích chứ không phải tổng, ba nhân hai bằng sáu, không phải năm. Ba: số chiều khác nhau thì không thể đẳng cấu, ví dụ đa thức bậc nhỏ hơn hoặc bằng hai có ba chiều, ma trận hai nhân hai có bốn chiều, nên hai không gian này không đẳng cấu." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10 giây</span>Với $\varphi$ ở Cách 2: $\varphi(1)=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $\varphi(X)=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $\varphi(X^2)=\begin{pmatrix}0&0\\1&0\end{pmatrix}$, $\varphi(X^3)=\begin{pmatrix}0&0\\0&1\end{pmatrix}$: <b>cơ sở</b> đi thành <b>cơ sở</b> ✔.</div>`,
            say: "Cách thử lại nhanh một đẳng cấu: xem nó có biến cơ sở thành cơ sở không. Phi của một là ma trận chỉ có ô một một bằng một. Phi của X là ma trận chỉ có ô một hai bằng một. Phi của X bình chỉ có ô hai một bằng một. Phi của X mũ ba chỉ có ô hai hai bằng một. Bốn ma trận này đúng là cơ sở của không gian ma trận hai nhân hai, vậy phi là đẳng cấu." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt dạng 12", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>Đẳng cấu $\iff$ <b>cùng số chiều</b>.</li><li>$\dim\mathbb R_3[X]=4=\dim Mat(2,2)$ ⇒ đẳng cấu.</li><li>$\dim L(V,V')=\dim V\cdot\dim V'$ ⇒ $\dim L(\mathbb R^3,\mathbb R^2)=6$.</li><li>Học thuộc bảng số chiều; coi chừng $n+1$ và tích (không phải tổng).</li></ul></div>`,
            say: "Tóm tắt. Hai không gian hữu hạn chiều đẳng cấu khi và chỉ khi cùng số chiều. Đa thức bậc nhỏ hơn hoặc bằng ba và ma trận hai nhân hai cùng bốn chiều nên đẳng cấu. Số chiều của L của V vào V phẩy là tích hai số chiều, nên L của R ba vào R hai có sáu chiều. Em hãy học thuộc bảng số chiều, và coi chừng hai bẫy: n cộng một, và phép nhân thay vì phép cộng." },
          { html: R`<div class="callout">Bài tiếp theo: <b>Bài 14</b> — đúng hay sai về đẳng cấu ($\operatorname{Ker}f$, $\operatorname{Im}f$, $f^{-1}$). Chỉ cần nhớ: đẳng cấu ⇒ $\operatorname{Ker}=0$, $\operatorname{Im}=$ cả không gian.</div>`,
            say: "Bài tiếp theo là Bài mười bốn, về các phát biểu đúng sai liên quan đến đẳng cấu: nhân, ảnh và ánh xạ ngược. Em chỉ cần nhớ: đẳng cấu thì nhân bằng không và ảnh là cả không gian. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
