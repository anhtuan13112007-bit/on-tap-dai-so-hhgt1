/* Video giải bài — Chương 4, e17: Bài 17 — Giáo trình (đúng/sai về ánh xạ tuyến tính, độc lập tuyến tính, số chiều, đẳng cấu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e17"] = {
    id: "g-e17", title: "Bài 17 — Các mệnh đề đúng/sai về ánh xạ tuyến tính (ý a–e, g)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 17 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f:V\to V'$ tuyến tính. Đúng hay sai?<br>a) $v_1,\dots,v_k$ ĐLTT ⇒ $f(v_1),\dots,f(v_k)$ ĐLTT.<br>b) $v_1,\dots,v_k$ PTTT ⇒ $f(v_1),\dots,f(v_k)$ PTTT.<br>c) $f$ đơn ánh ⇒ $f$ biến hệ ĐLTT thành hệ ĐLTT.</div>`,
            say: "Chào em, hôm nay thầy và em giải Bài mười bảy của giáo trình, một bài đúng sai về ánh xạ tuyến tính. Cho f là ánh xạ tuyến tính từ V vào V phẩy. Ý a: nếu các vectơ v một đến v k độc lập tuyến tính thì ảnh của chúng cũng độc lập tuyến tính. Ý b: nếu các vectơ phụ thuộc tuyến tính thì ảnh của chúng phụ thuộc tuyến tính. Ý c: nếu f đơn ánh thì f biến hệ độc lập tuyến tính thành hệ độc lập tuyến tính." },
          { html: R`<div class="box q"><span class="lbl">Đề bài (tiếp)</span>d) $\dim V\gt\dim V'$ ⇒ $f$ không thể đơn ánh.<br>e) $\dim V\lt\dim V'$ ⇒ $f$ không thể toàn ánh.<br>g) $f$ đẳng cấu $\iff A$ khả nghịch, với $A$ là ma trận của $f$ trong cơ sở bất kỳ.</div><div class="callout">Đề in nhảy từ ý e) sang ý g): <b>không có ý f)</b> — giữ nguyên như giáo trình.</div>`,
            say: "Ý d: nếu số chiều của V lớn hơn số chiều của V phẩy thì f không thể đơn ánh. Ý e: nếu số chiều của V nhỏ hơn số chiều của V phẩy thì f không thể toàn ánh. Ý g: f là đẳng cấu khi và chỉ khi ma trận A của f khả nghịch, với A là ma trận biểu diễn của f trong cơ sở bất kỳ. Em chú ý: đề in nhảy từ ý e sang ý g, không có ý f. Đó là cách in trong giáo trình, ta giữ nguyên." },
          { html: R`<div class="chips"><span class="chip c1">Có 6 mệnh đề</span><span class="chip c2">Đúng ⇒ <b>chứng minh</b></span><span class="chip c3">Sai ⇒ <b>phản ví dụ</b></span></div><div class="callout">Mỗi ý chỉ 3–4 dòng, nhưng phải chọn <b>công cụ đúng</b>: ĐLTT/PTTT, định lý số chiều, hay ma trận.</div>`,
            say: "Cách làm một bài đúng sai trong thi tự luận rất rõ ràng. Với mệnh đề đúng, em phải chứng minh. Với mệnh đề sai, em chỉ cần một phản ví dụ cụ thể. Có sáu mệnh đề, mỗi ý chỉ cần ba đến bốn dòng, nhưng em phải chọn đúng công cụ cho từng ý. Trong video, thầy sẽ chỉ ra công cụ nào hợp với ý nào và dùng cách nào là nhanh nhất." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 — mệnh đề đúng/sai", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dấu hiệu nhận ra Dạng 6</span>“Các phát biểu sau đúng hay sai”, “$f$ không thể đơn ánh / toàn ánh”, so sánh $\dim V$ và $\dim V'$, ảnh của hệ ĐLTT. Công cụ: <b>Ker, Im, định lý số chiều</b>; phát biểu sai ⇒ phản ví dụ nhỏ.</div>`,
            say: "Làm sao nhận ra dạng bài? Đề hỏi các phát biểu đúng hay sai, có chữ không thể đơn ánh, không thể toàn ánh, so sánh số chiều của hai không gian, hay nói về ảnh của hệ độc lập tuyến tính. Đó là dạng sáu của chương bốn. Công cụ gồm nhân, ảnh, định lý số chiều. Còn với phát biểu sai, em đưa một phản ví dụ thật nhỏ." },
          { html: R`<table class="mini"><tr><td><b>Ý</b></td><td><b>Hướng</b></td><td><b>Công cụ</b></td></tr><tr><td>a)</td><td>Sai</td><td>Phản ví dụ ($f=0$)</td></tr><tr><td>b), c)</td><td>Đúng</td><td>Áp $f$ vào hệ thức</td></tr><tr><td>d), e)</td><td>Đúng</td><td>Số chiều / hạng</td></tr><tr><td>g)</td><td>Đúng</td><td>Ma trận hợp</td></tr></table>`,
            say: "Thầy lập bảng trước để em nhìn toàn cảnh. Ý a sai, ta dùng phản ví dụ với ánh xạ không. Ý b và c đúng, ta áp f vào hệ thức tuyến tính. Ý d và e đúng, ta dùng định lý số chiều hoặc hạng của ma trận. Ý g đúng, ta dùng ma trận của ánh xạ hợp." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: áp $f$ vào hệ thức (b, c)</span><span class="chip c2">Cách 2: định lý số chiều (d, e)</span><span class="chip c3">Cách 3: hạng ma trận (d, e)</span><span class="chip c4">Cách 4: phản ví dụ (a)</span></div>`,
            say: "Vậy video gồm bốn cách. Cách một, áp f vào hệ thức tuyến tính, dùng cho ý b và ý c. Cách hai, định lý số chiều, dùng cho ý d và ý e. Cách ba, hạng của ma trận ở chương hai, cũng cho ý d và ý e. Cách bốn, phản ví dụ, dành cho ý sai là ý a. Thầy làm ý a trước vì nó ngắn nhất, rồi lần lượt các ý còn lại, và ý g ở cuối." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho mọi ý", scenes: [
        { title: "Độc lập tuyến tính và ánh xạ tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III — ĐLTT / PTTT</span>$v_1,\dots,v_k$ <b>ĐLTT</b> nếu $\sum\lambda_iv_i=O\Rightarrow$ mọi $\lambda_i=0$. <b>PTTT</b> nếu tồn tại $\lambda_i$ <b>không đồng thời 0</b> với $\sum\lambda_iv_i=O$. Hệ chứa vector $O$ thì PTTT.</div>`,
            say: "Lý thuyết thứ nhất, chương ba. Hệ các vectơ v một đến v k độc lập tuyến tính nếu tổng lambda i nhân v i bằng vectơ không chỉ xảy ra khi mọi lambda bằng không. Hệ phụ thuộc tuyến tính nếu có các lambda không đồng thời bằng không mà tổng đó bằng vectơ không. Một hệ có chứa vectơ không thì luôn phụ thuộc tuyến tính, vì ta lấy hệ số một cho vectơ không và không cho các vectơ còn lại." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.1</span>$f$ tuyến tính ⇒ $f\big(\sum\lambda_iv_i\big)=\sum\lambda_if(v_i)$ và $f(O)=O$.</div><div class="box thm"><span class="lbl">Ch. IV §1.3 (Mệnh đề)</span>$f$ đơn ánh $\iff\operatorname{Ker}f=\{O\}$; $f$ toàn ánh $\iff\operatorname{Im}f=V'$.</div>`,
            say: "Lý thuyết thứ hai, chương bốn mục một chấm một. Ánh xạ tuyến tính bảo toàn tổ hợp tuyến tính: f của tổng lambda i v i bằng tổng lambda i f của v i, và f của vectơ không bằng vectơ không. Lý thuyết thứ ba, mục một chấm ba: f đơn ánh khi và chỉ khi nhân của f chỉ gồm vectơ không, và f toàn ánh khi và chỉ khi ảnh của f bằng cả không gian đích." }
        ]},
        { title: "Số chiều, hạng và ma trận", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 — Định lý số chiều</span>$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$, và $\operatorname{Im}f\subset V'$ ⇒ $\dim\operatorname{Im}f\le\dim V'$. Luôn có $\dim\operatorname{Im}f\le\dim V$.</div>`,
            say: "Lý thuyết thứ tư, định lý số chiều: số chiều của ảnh cộng số chiều của nhân bằng số chiều của nguồn. Hai hệ quả hay dùng. Một, ảnh nằm trong V phẩy nên số chiều của ảnh không quá số chiều của V phẩy. Hai, vì số chiều của nhân không âm nên số chiều của ảnh không quá số chiều của V. Đề giả sử các không gian hữu hạn chiều để các số chiều có nghĩa." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II / Ch. IV §2.2</span>Ma trận $A$ cỡ $m\times n$ có $\operatorname{rank}A\le\min(m,n)$; $\operatorname{rank}f=\operatorname{rank}A$; $\operatorname{Ker}f$ = nghiệm $Ax=0$, $\dim\operatorname{Ker}f=n-\operatorname{rank}A$.</div>`,
            say: "Lý thuyết thứ năm, chương hai và mục hai chấm hai. Một ma trận A cỡ m nhân n có hạng không vượt quá m và không vượt quá n. Hạng của f bằng hạng của ma trận A. Nhân của f là tập nghiệm của hệ A x bằng không, và số chiều của nhân bằng n trừ hạng của A, với n là số cột. Kiến thức này dùng cho cách ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.3 — hợp và ma trận</span>$M_{\mathcal B}^{\mathcal B''}(g\circ f)=M_{\mathcal B'}^{\mathcal B''}(g)\,M_{\mathcal B}^{\mathcal B'}(f)$, $M_{\mathcal B}^{\mathcal B}(\mathrm{id})=I$.<br>$f\mapsto M(f)$ là song ánh $L(V,V')\to Mat(m,n)$.</div>`,
            say: "Lý thuyết thứ sáu, mục hai chấm ba, dùng cho ý g. Ma trận của ánh xạ hợp g hợp f bằng tích hai ma trận, theo đúng thứ tự: ma trận của g nhân ma trận của f. Chú ý quy ước giáo trình: chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích. Ma trận của ánh xạ đồng nhất là ma trận đơn vị. Và phép gán mỗi ánh xạ tuyến tính với ma trận của nó là một song ánh." }
        ]}
      ]},

      /* ================= Ý a) ================= */
      { sec: "Ý a) — Cách 4: Phản ví dụ", title: "Ý a) sai: chỉ cần một ví dụ (≈ 1 phút)", scenes: [
        { title: "Tìm phản ví dụ cho ý a)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>“$v_1,\dots,v_k$ ĐLTT ⇒ $f(v_1),\dots,f(v_k)$ ĐLTT.” Hãy nghĩ ánh xạ tuyến tính <b>đơn giản nhất</b> có thể làm hỏng điều này.</div>`,
            say: "Ý a. Em hãy dừng video và thử làm theo cách này trước. Mệnh đề nói ảnh của hệ độc lập tuyến tính luôn độc lập tuyến tính. Em hãy nghĩ đến ánh xạ tuyến tính đơn giản nhất mà em biết, và xem nó có làm hỏng mệnh đề này không.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>Lấy $f=0:V\to V'$ (ánh xạ không, tuyến tính). $V=\mathbb R$, $k=1$, $v_1=1\neq O$: hệ $\{v_1\}$ <b>ĐLTT</b>.</span></div><div class="step"><b class="n">B2</b><span>$f(v_1)=O$ ⇒ hệ $\{O\}$ <b>PTTT</b> (vì $1\cdot O=O$).</span></div>`,
            say: "Bước một. Lấy f là ánh xạ không, biến mọi vectơ thành vectơ không, ánh xạ này tuyến tính. Lấy V bằng R, k bằng một, và v một bằng một, khác không. Một vectơ khác không thì tự nó độc lập tuyến tính. Bước hai. Ảnh f của v một bằng vectơ không, và hệ chỉ có vectơ không thì phụ thuộc tuyến tính, vì một nhân vectơ không bằng vectơ không với hệ số khác không." },
          { html: R`<div class="box pf"><span class="lbl">Phản ví dụ thứ hai — phép chiếu</span>$\pi:\mathbb R^2\to\mathbb R^2$, $\pi(x,y)=(x,0)$. Hệ $e_1,e_2$ ĐLTT, nhưng $\pi(e_1)=(1,0)$, $\pi(e_2)=(0,0)$ ⇒ PTTT.</div><div class="ans-line">Ý a) <b>SAI</b>.</div>`,
            say: "Một phản ví dụ thứ hai, để em thấy nó không chỉ đúng với ánh xạ không. Phép chiếu pi từ R hai vào R hai, biến x, y thành x, không. Hai vectơ e một, e hai độc lập tuyến tính. Nhưng pi của e một bằng một, không, còn pi của e hai bằng không, không. Hệ ảnh chứa vectơ không nên phụ thuộc tuyến tính. Vậy ý a sai. Một phản ví dụ là đủ điểm." }
        ]}
      ]},

      /* ================= Ý b), c) — CÁCH 1 ================= */
      { sec: "Ý b), c) — Cách 1: Áp f vào hệ thức tuyến tính", title: "Hai ý đúng, mỗi ý ba dòng (≈ 3 phút)", scenes: [
        { title: "Ý b) — ảnh của hệ PTTT", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>$v_1,\dots,v_k$ PTTT. Có $\lambda_i$ không đồng thời 0 với $\sum\lambda_iv_i=O$. Áp $f$ vào hệ thức này.</div>`,
            say: "Cách một, ý b. Em hãy dừng video và thử làm theo cách này trước. Hệ v một đến v k phụ thuộc tuyến tính, tức có hệ số lambda không đồng thời bằng không sao cho tổng bằng vectơ không. Hãy áp f vào hai vế của đẳng thức này và xem em thu được điều gì.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\sum_{i=1}^k\lambda_iv_i=O$ với $\lambda_i$ không đồng thời $0$.</span></div><div class="step"><b class="n">B2</b><span>Áp $f$: $f\big(\sum\lambda_iv_i\big)=f(O)=O$.</span></div>`,
            say: "Bước một. Vì hệ phụ thuộc tuyến tính, tồn tại lambda một đến lambda k không đồng thời bằng không, sao cho tổng lambda i nhân v i bằng vectơ không. Bước hai. Áp f vào hai vế. Vế phải là f của vectơ không, và vì f tuyến tính nên bằng vectơ không." },
          { html: R`<div class="step"><b class="n">B3</b><span>Tuyến tính: $f\big(\sum\lambda_iv_i\big)=\sum\lambda_if(v_i)$. Vậy $$\sum\lambda_if(v_i)=O.$$</span></div><div class="ans-line">Cùng các $\lambda_i$ không đồng thời 0 ⇒ $f(v_i)$ PTTT. Ý b) <b>ĐÚNG</b>.</div>`,
            say: "Bước ba. Vì f tuyến tính, vế trái bằng tổng lambda i nhân f của v i. Vậy tổng lambda i nhân f của v i bằng vectơ không, với đúng những hệ số lambda không đồng thời bằng không ban đầu. Đó chính là định nghĩa hệ f của v một đến f của v k phụ thuộc tuyến tính. Ý b đúng." }
        ]},
        { title: "Ý c) — đơn ánh giữ tính độc lập", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>$f$ đơn ánh, $v_i$ ĐLTT. Giả sử $\sum\lambda_if(v_i)=O$; chứng minh mọi $\lambda_i=0$.</div>`,
            say: "Ý c. Em hãy dừng video và thử làm theo cách này trước. Cho f đơn ánh và v i độc lập tuyến tính. Em giả sử tổng lambda i nhân f của v i bằng vectơ không, rồi chứng minh mọi lambda bằng không. Gợi ý: gom f ra ngoài, và dùng điều kiện nhân của f.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\sum\lambda_if(v_i)=O\Rightarrow f\big(\sum\lambda_iv_i\big)=O$ (tuyến tính).</span></div><div class="step"><b class="n">B2</b><span>$\Rightarrow\sum\lambda_iv_i\in\operatorname{Ker}f=\{O\}$ ($f$ đơn ánh).</span></div>`,
            say: "Bước một. Giả sử tổng lambda i nhân f của v i bằng vectơ không. Vì f tuyến tính, ta gom lại thành f của tổng lambda i v i bằng vectơ không. Bước hai. Vậy tổng lambda i v i thuộc nhân của f. Vì f đơn ánh nên nhân của f chỉ gồm vectơ không, theo mục một chấm ba." },
          { html: R`<div class="step"><b class="n">B3</b><span>$\sum\lambda_iv_i=O$ và $v_i$ ĐLTT ⇒ mọi $\lambda_i=0$.</span></div><div class="ans-line">$f(v_1),\dots,f(v_k)$ ĐLTT. Ý c) <b>ĐÚNG</b>.</div>`,
            say: "Bước ba. Tổng lambda i v i bằng vectơ không, mà các v i độc lập tuyến tính, nên mọi lambda i bằng không. Vậy hệ f của v i độc lập tuyến tính. Ý c đúng. Hai ý b và c mỗi ý chỉ ba dòng, và đều bắt đầu bằng cùng một thao tác: áp f vào, hoặc gom f ra ngoài." }
        ]}
      ]},

      /* ================= Ý d), e) — CÁCH 2 ================= */
      { sec: "Ý d), e) — Cách 2: Định lý số chiều", title: "So sánh số chiều của Ker và Im (≈ 2 phút)", scenes: [
        { title: "Ý d) và ý e) bằng định lý số chiều", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý d), e)</span>Dùng $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$ và $\operatorname{Im}f\subset V'$ để chứng minh d) và e).</div>`,
            say: "Cách hai, ý d và ý e. Em hãy dừng video và thử làm theo cách này trước. Hãy dùng định lý số chiều, cùng điều hiển nhiên là ảnh nằm trong không gian đích, để chứng minh hai ý này.", wait: 90 },
          { html: R`<div class="step"><b class="n">d1</b><span>$\operatorname{Im}f\subset V'$ ⇒ $\dim\operatorname{Im}f\le\dim V'$.</span></div><div class="step"><b class="n">d2</b><span>$\dim\operatorname{Ker}f=\dim V-\dim\operatorname{Im}f\ge\dim V-\dim V'\gt0.$</span></div>`,
            say: "Ý d. Bước một: ảnh của f là không gian con của V phẩy, nên số chiều của ảnh không quá số chiều của V phẩy. Bước hai: theo định lý số chiều, số chiều của nhân bằng số chiều của V trừ số chiều của ảnh, nên không nhỏ hơn số chiều của V trừ số chiều của V phẩy. Theo giả thiết hiệu này dương." },
          { html: R`<div class="step"><b class="n">d3</b><span>$\dim\operatorname{Ker}f\gt0$ ⇒ $\operatorname{Ker}f\neq\{O\}$ ⇒ $f$ <b>không đơn ánh</b>.</span></div><div class="ans-line">Ý d) <b>ĐÚNG</b>.</div>`,
            say: "Bước ba. Số chiều của nhân dương, nên nhân khác tập chỉ có vectơ không. Theo mục một chấm ba, f không đơn ánh. Ý d đúng. Nói bằng lời: không gian nguồn lớn hơn đích thì phải có vectơ khác không bị nén về không, nên f không thể đơn ánh." },
          { html: R`<div class="step"><b class="n">e1</b><span>$\dim\operatorname{Im}f=\dim V-\dim\operatorname{Ker}f\le\dim V$.</span></div><div class="step"><b class="n">e2</b><span>$\dim V\lt\dim V'$ ⇒ $\dim\operatorname{Im}f\lt\dim V'$ ⇒ $\operatorname{Im}f\neq V'$ ⇒ <b>không toàn ánh</b>.</span></div><div class="ans-line">Ý e) <b>ĐÚNG</b>.</div>`,
            say: "Ý e. Bước một: số chiều của ảnh bằng số chiều của V trừ số chiều của nhân, nên không vượt quá số chiều của V. Bước hai: theo giả thiết số chiều của V nhỏ hơn số chiều của V phẩy, nên số chiều của ảnh nhỏ hơn số chiều của V phẩy. Vậy ảnh khác V phẩy, f không toàn ánh. Ý e đúng. Nói bằng lời: nguồn nhỏ hơn đích thì không thể phủ kín đích." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ cụ thể để hình dung</span>d) $f:\mathbb R^3\to\mathbb R^2$, $f(x,y,z)=(x,y)$: $\operatorname{Ker}f=L(e_3)\neq\{O\}$.<br>e) $f:\mathbb R^2\to\mathbb R^3$, $f(x,y)=(x,y,0)$: $\operatorname{Im}f$ là mặt phẳng, không phải $\mathbb R^3$.</div>`,
            say: "Một ví dụ cụ thể để em hình dung. Ý d: f từ R ba vào R hai, f của x, y, z bằng x, y. Nhân của f là đường thẳng sinh bởi e ba, khác không, nên f không đơn ánh. Ý e: f từ R hai vào R ba, f của x, y bằng x, y, không. Ảnh chỉ là một mặt phẳng nằm trong R ba, không phủ kín R ba, nên f không toàn ánh." }
        ]}
      ]},

      /* ================= Ý d), e) — CÁCH 3 ================= */
      { sec: "Ý d), e) — Cách 3: Qua hạng ma trận", title: "Dùng kiến thức chương II về hạng (≈ 1 phút)", scenes: [
        { title: "Ý d) và ý e) bằng hạng của ma trận", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Gọi $A$ là ma trận cỡ $m\times n$ của $f$ ($n=\dim V$, $m=\dim V'$). Dùng $\operatorname{rank}A\le\min(m,n)$ để làm lại d), e).</div>`,
            say: "Cách ba, dùng kiến thức chương hai. Em hãy dừng video và thử làm theo cách này trước. Gọi A là ma trận của f, có m dòng và n cột, với n là số chiều của V và m là số chiều của V phẩy. Hãy dùng điều hạng của A không vượt quá m và không vượt quá n để làm lại ý d và ý e.", wait: 60 },
          { html: R`<div class="step"><b class="n">d)</b><span>$m\lt n$ ⇒ $\operatorname{rank}A\le m\lt n$ ⇒ hệ $Ax=0$ ($n$ ẩn) có $n-\operatorname{rank}A\gt0$ ẩn tự do ⇒ có <b>nghiệm khác $O$</b> ⇒ $\operatorname{Ker}f\neq\{O\}$.</span></div>`,
            say: "Ý d. Số chiều của V lớn hơn số chiều của V phẩy nghĩa là n lớn hơn m. Hạng của A không quá m, nên nhỏ hơn n. Hệ A x bằng không có n ẩn nên có n trừ hạng, một số dương, ẩn tự do. Do đó hệ có nghiệm khác không, tức nhân của f khác tập chỉ có vectơ không, f không đơn ánh." },
          { html: R`<div class="step"><b class="n">e)</b><span>$n\lt m$ ⇒ $\operatorname{rank}A\le n\lt m$ ⇒ $n$ cột của $A$ sinh không gian có $\dim\lt m$ ⇒ <b>không sinh hết $K^m$</b> ⇒ $f$ không toàn ánh.</span></div><div class="ans-line">Ý d), e) ĐÚNG (cách khác).</div>`,
            say: "Ý e. Số chiều của V nhỏ hơn số chiều của V phẩy nghĩa là n nhỏ hơn m. Hạng của A không quá n, nên nhỏ hơn m. Ảnh của f chính là không gian sinh bởi n cột của A, có số chiều bằng hạng, nhỏ hơn m. Vậy n cột đó không sinh hết K m, tức f không toàn ánh. Cách ba cho kết quả giống cách hai, thực chất là cùng một ý." },
          { html: R`<div class="box sum"><span class="lbl">Một cách nhìn nữa (Ch. III)</span>d): $f(e_1),\dots,f(e_n)$ là $n$ vector trong không gian $\dim m\lt n$ ⇒ PTTT ⇒ có $\lambda$ không đồng thời 0: $f\big(\sum\lambda_je_j\big)=O$, mà $\sum\lambda_je_j\neq O$ ⇒ Ker khác $\{O\}$.</div>`,
            say: "Một cách nhìn nữa, nối với ý b. Ở ý d, các ảnh f của e một đến f của e n là n vectơ trong không gian chỉ có m chiều, với m nhỏ hơn n. Theo chương ba, n vectơ trong không gian m chiều với n lớn hơn m thì phụ thuộc tuyến tính. Do đó có hệ số lambda không đồng thời bằng không với f của tổng lambda j e j bằng không. Mà tổng này khác không vì e j là cơ sở. Vậy nhân khác không." }
        ]}
      ]},

      /* ================= Ý g) ================= */
      { sec: "Ý g) — Ma trận của f⁻¹ và ma trận của hợp", title: "Đẳng cấu ⇔ ma trận khả nghịch (≈ 4 phút)", scenes: [
        { title: "Chiều (⇒): f đẳng cấu thì A khả nghịch", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý g), chiều (⇒)</span>$f$ đẳng cấu có ánh xạ ngược $f^{-1}$. Tính ma trận của $f^{-1}\circ f$ và $f\circ f^{-1}$ theo $A$ và ma trận của $f^{-1}$.</div>`,
            say: "Ý g. Em hãy dừng video và thử làm theo cách này trước. Với chiều thuận, f là đẳng cấu thì nó có ánh xạ ngược f mũ trừ một. Hãy tính ma trận của f mũ trừ một hợp f, và của f hợp f mũ trừ một, theo ma trận A và ma trận của f mũ trừ một. Nhớ quy ước chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$A=M_{\mathcal B}^{\mathcal B'}(f)$; $f^{-1}$ tuyến tính (§1.5), đặt $A'=M_{\mathcal B'}^{\mathcal B}(f^{-1})$.</span></div><div class="step"><b class="n">B2</b><span>$f^{-1}\circ f=\mathrm{id}_V$ ⇒ $A'A=M_{\mathcal B}^{\mathcal B}(\mathrm{id})=I$.</span></div>`,
            say: "Bước một. Gọi A là ma trận của f từ cơ sở B sang cơ sở B phẩy. Vì f là đẳng cấu nên f mũ trừ một cũng tuyến tính theo mục một chấm năm, đặt A phẩy là ma trận của nó từ B phẩy sang B. Bước hai. f mũ trừ một hợp f là ánh xạ đồng nhất trên V. Theo mục hai chấm ba, ma trận của hợp là tích hai ma trận, nên A phẩy nhân A bằng ma trận của đồng nhất, tức ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">B3</b><span>$f\circ f^{-1}=\mathrm{id}_{V'}$ ⇒ $AA'=I$.</span></div><div class="ans-line">$A$ khả nghịch, $A^{-1}=A'$.</div>`,
            say: "Bước ba. f hợp f mũ trừ một là ánh xạ đồng nhất trên V phẩy, nên A nhân A phẩy cũng bằng ma trận đơn vị. Có ma trận A phẩy nhân với A ra đơn vị ở cả hai phía, vậy A khả nghịch và nghịch đảo của A chính là ma trận của f mũ trừ một. Chiều thuận xong." }
        ]},
        { title: "Chiều (⇐): A khả nghịch thì f đẳng cấu", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B4</b><span>$A$ khả nghịch ⇒ $A$ vuông ⇒ $\dim V=\dim V'$. Theo §2.3 tồn tại $g:V'\to V$ tuyến tính với $M_{\mathcal B'}^{\mathcal B}(g)=A^{-1}$.</span></div>`,
            say: "Chiều ngược lại. Bước bốn. A khả nghịch thì A là ma trận vuông, nên hai không gian cùng số chiều. Theo mục hai chấm ba, phép gán ánh xạ cho ma trận là song ánh, nên tồn tại ánh xạ tuyến tính g từ V phẩy vào V có ma trận bằng A mũ trừ một." },
          { html: R`<div class="step"><b class="n">B5</b><span>$M(g\circ f)=A^{-1}A=I=M(\mathrm{id}_V)$ ⇒ $g\circ f=\mathrm{id}_V$. Tương tự $f\circ g=\mathrm{id}_{V'}$.</span></div><div class="ans-line">$f$ song ánh, $f^{-1}=g$ tuyến tính ⇒ $f$ đẳng cấu. Ý g) <b>ĐÚNG</b>.</div>`,
            say: "Bước năm. Ma trận của g hợp f bằng A mũ trừ một nhân A, bằng ma trận đơn vị, cũng là ma trận của ánh xạ đồng nhất. Vì phép gán là song ánh nên g hợp f bằng đồng nhất. Tương tự f hợp g cũng bằng đồng nhất. Vậy f song ánh với ánh xạ ngược g tuyến tính, tức f là đẳng cấu. Ý g đúng." },
          { html: R`<div class="box sum"><span class="lbl">Cách khác cho (⇐) — qua hạng (Ch. II)</span>$A$ khả nghịch ⇒ $\operatorname{rank}A=n=m$ ⇒ $Ax=0$ chỉ có nghiệm $0$ ⇒ $\operatorname{Ker}f=\{O\}$ (đơn ánh); $\operatorname{rank}f=m=\dim V'$ ⇒ toàn ánh. Song ánh tuyến tính ⇒ đẳng cấu (nhận xét §1.5).</div>`,
            say: "Cách khác cho chiều ngược lại, ngắn hơn, dùng hạng ở chương hai. Nếu A khả nghịch thì hạng của A bằng n và bằng m. Hệ A x bằng không chỉ có nghiệm không, nên nhân của f chỉ có vectơ không, f đơn ánh. Hạng của f bằng m, bằng số chiều của V phẩy, nên f toàn ánh. Song ánh và tuyến tính thì ánh xạ ngược tự động tuyến tính, nên f là đẳng cấu. Cách này nhanh hơn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Ý</b></td></tr><tr><td>1. Áp $f$</td><td>Ch. IV §1.1, §1.3</td><td>≈ 2 phút/ý</td><td>b, c</td></tr><tr><td>2. Số chiều</td><td>Ch. IV §1.3</td><td>≈ 1 phút</td><td>d, e</td></tr><tr><td>3. Hạng</td><td>Ch. II</td><td>≈ 1 phút</td><td>d, e</td></tr><tr><td>4. Phản ví dụ</td><td>—</td><td>≈ 10 giây</td><td>a</td></tr></table>`,
            say: "Bảng so sánh. Cách một, áp f vào hệ thức, dùng kiến thức mục một chấm một và một chấm ba, khoảng hai phút cho mỗi ý b và c. Cách hai, định lý số chiều, khoảng một phút cho ý d và e. Cách ba, dùng hạng của ma trận ở chương hai, cũng khoảng một phút, cho d và e. Cách bốn, phản ví dụ, chỉ khoảng mười giây cho ý a." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Mỗi ý 3–4 dòng: ý <b>sai</b> ⇒ phản ví dụ ($f=0$); ý <b>đúng</b> ⇒ Cách 1 (b, c) hoặc Cách 2 (d, e); g) dùng $M(f^{-1})M(f)=I$ (hoặc qua hạng).</div>`,
            say: "Cho bài này. Mỗi ý chỉ cần ba đến bốn dòng. Ý sai thì đưa phản ví dụ bằng ánh xạ không. Ý đúng thì dùng cách một cho ý b và c, cách hai cho ý d và e, còn ý g thì dùng ma trận của f mũ trừ một nhân ma trận của f bằng ma trận đơn vị, hoặc dùng hạng. Em không cần làm cả cách hai và cách ba cho cùng một ý, chỉ một cách là đủ điểm." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài đúng/sai</span>① Nghi <b>sai</b> ⇒ thử ngay $f=0$ hoặc phép chiếu (10 giây).<br>② Nói về ảnh của hệ vector ⇒ <b>áp $f$</b> vào hệ thức.<br>③ Nói về $\dim V$, $\dim V'$ ⇒ <b>định lý số chiều</b>.<br>④ Nói về ma trận ⇒ <b>hợp = tích</b>, $M(\mathrm{id})=I$.</div>`,
            say: "Quy tắc chung cho mọi bài đúng sai về ánh xạ tuyến tính. Một: nếu nghi ngờ mệnh đề sai, thử ngay ánh xạ không hoặc phép chiếu, mất mười giây. Hai: mệnh đề nói về ảnh của hệ vectơ, áp f vào hệ thức tuyến tính. Ba: mệnh đề nói về số chiều của hai không gian, dùng định lý số chiều. Bốn: mệnh đề nói về ma trận, dùng ma trận của hợp bằng tích và ma trận của đồng nhất là ma trận đơn vị." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Hai phản ví dụ vạn năng</span>• Ánh xạ $0$: Ker $=V$, Im $=\{O\}$ — hỏng “giữ ĐLTT”, “đơn ánh”, “toàn ánh”.<br>• Phép chiếu $(x,y)\mapsto(x,0)$: Ker $\neq\{O\}$, Im $\neq V'$ — hỏng cả đơn lẫn toàn ánh.</div>`,
            say: "Mẹo thứ nhất, hai phản ví dụ vạn năng. Ánh xạ không có nhân là cả không gian và ảnh chỉ có vectơ không. Nó làm hỏng gần như mọi mệnh đề kiểu: ánh xạ tuyến tính luôn giữ độc lập tuyến tính, luôn đơn ánh, luôn toàn ánh. Phép chiếu từ R hai lên trục hoành thì nhân khác không, ảnh khác cả không gian, nên hỏng cả tính đơn ánh lẫn toàn ánh. Gặp mệnh đề nghi sai, hãy thử hai ánh xạ này đầu tiên." },
          { html: R`<table class="mini"><tr><td><b>$f$ tuyến tính…</b></td><td><b>…giữ</b></td></tr><tr><td>bất kỳ</td><td>PTTT (ý b)</td></tr><tr><td>đơn ánh</td><td>ĐLTT (ý c)</td></tr><tr><td>toàn ánh</td><td>hệ sinh</td></tr><tr><td>đẳng cấu</td><td>cơ sở</td></tr></table>`,
            say: "Mẹo thứ hai, bảng nhớ nhanh: ánh xạ tuyến tính giữ cái gì. Ánh xạ tuyến tính bất kỳ giữ tính phụ thuộc tuyến tính, đó là ý b. Ánh xạ đơn ánh còn giữ cả tính độc lập tuyến tính, đó là ý c. Ánh xạ toàn ánh biến hệ sinh thành hệ sinh. Ánh xạ đẳng cấu vừa đơn vừa toàn ánh nên biến cơ sở thành cơ sở. Nhớ bảng này em sẽ đoán đúng sai của mọi mệnh đề tương tự." },
          { html: R`<div class="box"><span class="lbl">⚡ Thử lại đúng/sai trong 10 giây</span>Lấy $f:\mathbb R^3\to\mathbb R^2$, $f(x,y,z)=(x,y)$: $\operatorname{Ker}=L(e_3)$ ⇒ đúng với d). Lấy $f:\mathbb R^2\to\mathbb R^3$, $f(x,y)=(x,y,0)$ ⇒ đúng với e). Hai ví dụ nhỏ này không phản bác d), e).</div>`,
            say: "Mẹo thứ ba, thử lại bằng ví dụ nhỏ trong mười giây. Với ý d, lấy f từ R ba vào R hai, f của x, y, z bằng x, y: nhân là đường thẳng sinh bởi e ba nên f không đơn ánh, đúng như ý d nói. Với ý e, lấy f từ R hai vào R ba, f của x, y bằng x, y, không: ảnh là mặt phẳng nên f không toàn ánh, đúng như ý e. Ví dụ không thay cho chứng minh, nhưng giúp em tin vào đáp án trước khi viết." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chọn ý c) mà quên điều kiện <b>đơn ánh</b> (ý a) không có).<br>• Ý d), e) chỉ có nghĩa khi $\dim V,\dim V'$ <b>hữu hạn</b>.<br>• Ý g): “khả nghịch” chỉ hợp lý khi $A$ vuông; viết rõ $\dim V=\dim V'$.<br>• Đề <b>không có ý f)</b> — đừng làm thêm.</div>`,
            say: "Cuối cùng, bốn bẫy hay gặp. Một: ý a không có giả thiết đơn ánh nên sai, còn ý c có giả thiết đơn ánh nên đúng, đừng lẫn hai ý này. Hai: ý d và e chỉ có nghĩa khi số chiều hữu hạn, em nên ghi chú điều này. Ba: ở ý g, ma trận khả nghịch phải là ma trận vuông, nên cần nói hai không gian cùng số chiều. Bốn: đề không có ý f, em đừng làm thêm và cũng đừng đánh số lại." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 17", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) <b>Sai</b> ($f=0$) &nbsp; b) <b>Đúng</b> &nbsp; c) <b>Đúng</b><br>d) <b>Đúng</b> &nbsp; e) <b>Đúng</b> &nbsp; g) <b>Đúng</b><br><span class="hl">(Đề không có ý f.)</span></div>`,
            say: "Tóm tắt Bài mười bảy. Ý a sai, phản ví dụ là ánh xạ không. Ý b đúng, áp f vào hệ thức tuyến tính. Ý c đúng, nhờ nhân của f chỉ có vectơ không. Ý d đúng, nhờ định lý số chiều. Ý e đúng, vì ảnh có số chiều không vượt quá số chiều của nguồn. Ý g đúng, nhờ ma trận của hợp bằng tích. Đề không có ý f." },
          { html: R`<div class="callout">🎯 Đề thi: ý sai ⇒ phản ví dụ $f=0$ / phép chiếu. Ý b, c ⇒ <b>áp $f$</b>. Ý d, e ⇒ <b>số chiều</b>. Ý g ⇒ $M(f^{-1})M(f)=I$. Mỗi ý 3–4 dòng, không cần dài.</div>`,
            say: "Chiến lược khi thi. Ý sai thì đưa ngay phản ví dụ là ánh xạ không hoặc phép chiếu. Ý b và c thì áp f vào hệ thức tuyến tính. Ý d và e thì dùng định lý số chiều. Ý g thì dùng ma trận của f mũ trừ một nhân ma trận của f bằng ma trận đơn vị. Mỗi ý viết ba đến bốn dòng là đủ điểm. Chúc em làm bài tốt, hẹn gặp em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
