/* Video giải bài — Chương 3, d11: Dạng 11 — ví dụ mẫu (cơ sở và số chiều của không gian con cho bởi điều kiện) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d11"] = {
    id: "g-d11", title: "Dạng 11 — cơ sở và số chiều của không gian con cho bởi điều kiện (hệ thuần nhất): tham số hóa, định lý số chiều, kẹp số chiều", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 11 — Ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>$W=\{x\in\mathbb R^4:\ x_1+x_2+x_3+x_4=0\}$. Tìm $\dim W$ <i>(thầy tìm luôn một cơ sở của $W$)</i>.</div>`,
            say: "Chào em. Đây là video của dạng mười một ở chương ba, với ví dụ mẫu. Cho W là tập các vector x trong R bốn sao cho x một cộng x hai cộng x ba cộng x bốn bằng không. Yêu cầu: tìm số chiều của W. Vì đáp số mẫu có kèm cơ sở, nên thầy sẽ tìm luôn một cơ sở của W, vì đó mới là phần khó hơn." },
          { html: R`<div class="chips"><span class="chip c1">1 phương trình</span><span class="chip c2">4 ẩn</span><span class="chip c3">vế phải $=0$</span></div><div class="callout">W cho bởi <b>điều kiện</b>, không cho sẵn vector sinh. Việc cần làm: biến điều kiện thành hệ thuần nhất rồi đọc cơ sở từ nghiệm.</div>`,
            say: "Thầy gạch chân ba dữ kiện. Chỉ có một phương trình, có bốn ẩn, và vế phải bằng không. Chú ý W được cho bằng một điều kiện, chứ không cho sẵn các vector sinh. Vậy việc cần làm là biến điều kiện thành hệ phương trình thuần nhất, rồi từ tập nghiệm đọc ra cơ sở và số chiều." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Khi nào nhận ra Dạng 11", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 11 — dấu hiệu</span>$W=\{x\in K^n:\ Ax=O\}$; hoặc $W$ gồm các <b>ma trận</b> có vết $=0$, đối xứng…; các <b>đa thức</b> có $p(1)=0$…<br>Đề hỏi: <b>cơ sở</b>, $\dim W$.</div>`,
            say: "Nhận diện dạng. Dấu hiệu thứ nhất: W là tập các vector x trong K mũ n thỏa A x bằng O. Dấu hiệu thứ hai: W là một tập ma trận hoặc đa thức cho bởi điều kiện tuyến tính, ví dụ ma trận có vết bằng không, ma trận đối xứng, đa thức có p của một bằng không. Đề thì hỏi cơ sở và số chiều của W. Gặp tình huống này là dạng mười một." },
          { html: R`<div class="step"><b class="n">1</b><span>Viết điều kiện thành <b>hệ thuần nhất</b> theo tọa độ <i>(Ch. III §1.2 ví dụ b)</i></span></div><div class="step"><b class="n">2</b><span>Khử Gauss, chọn ẩn tự do; số ẩn tự do $=n-\operatorname{rank}A=\dim W$</span></div><div class="step"><b class="n">3</b><span>Cho từng ẩn tự do bằng $1$, các ẩn tự do khác bằng $0$ ⇒ cơ sở</span></div>`,
            say: "Ba bước chung của cả dạng. Bước một, viết điều kiện thành hệ thuần nhất theo tọa độ. Bước hai, khử Gauss, chọn ẩn tự do, số ẩn tự do bằng n trừ hạng của A, và đó chính là số chiều của W. Bước ba, cho lần lượt từng ẩn tự do bằng một, các ẩn tự do còn lại bằng không, ta được các vector của cơ sở. Cách một sẽ làm đúng ba bước này." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tham số hóa — Ch. III §1.2, Ch. II §3.6</span></div><div class="chips"><span class="chip c2">Cách 2: định lý số chiều $W=\operatorname{Ker}f$ — Ch. IV §1.3</span></div><div class="chips"><span class="chip c3">Cách 3: kẹp số chiều — Ch. III Mệnh đề 2.4 (v)</span></div>`,
            say: "Bài này có ba cách. Cách một, tham số hóa theo ẩn tự do, dùng chương ba mục một chấm hai và chương hai mục ba chấm sáu. Cách hai, dùng định lý số chiều ở chương bốn mục một chấm ba, coi W là hạt nhân của một ánh xạ tuyến tính. Cách ba, kẹp số chiều giữa hai chặn, chỉ dùng kiến thức chương ba. Ta sẽ giải trọn cả ba cách rồi so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Hệ thuần nhất, cơ sở, định lý số chiều", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III §1.2 ví dụ b · Ch. II §3.6 — cho Cách 1</span>Tập nghiệm của $Ax=O$ ($A\in Mat_K(m,n)$) là không gian con của $K^n$ và $\dim=n-\operatorname{rank}A=$ số ẩn tự do.</div>`,
            say: "Lý thuyết cho cách một. Chương ba mục một chấm hai ví dụ b, và chương hai mục ba chấm sáu. Tập nghiệm của hệ thuần nhất A x bằng O, với A là ma trận m nhân n, là không gian con của K mũ n. Số chiều của nó bằng n trừ hạng của A, cũng chính là số ẩn tự do. Cơ sở thu được bằng cách cho từng ẩn tự do bằng một, các ẩn tự do khác bằng không." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.2–2.4 — cho Cách 3</span>Cơ sở = hệ sinh + độc lập tuyến tính; số vector $=\dim$.<br><b>Mệnh đề 2.4 (v):</b> $W\subset V$ không gian con, $\dim W=\dim V$ ⇒ $W=V$. Trong không gian $\dim=k$, hệ $k$ vector ĐLTT là cơ sở.</div>`,
            say: "Lý thuyết cho cách ba, chương ba mục hai chấm hai đến hai chấm bốn. Cơ sở là hệ sinh và độc lập tuyến tính, số vector là số chiều. Mệnh đề hai chấm bốn ý v: nếu W là không gian con của V mà số chiều của hai không gian bằng nhau thì W bằng V. Hệ quả: trong không gian có số chiều k, mọi hệ k vector độc lập tuyến tính đều là cơ sở." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §1.3 — cho Cách 2</span>$f:V\to V'$ tuyến tính: $\dim V=\dim\operatorname{Ker}f+\dim\operatorname{Im}f$.<br>$\operatorname{Ker}f=\{x:\ f(x)=O\}$, $\operatorname{Im}f=f(V)$.</div>`,
            say: "Lý thuyết cho cách hai, chương bốn mục một chấm ba, định lý số chiều. Với f là ánh xạ tuyến tính từ V vào V phẩy, số chiều của V bằng số chiều hạt nhân của f cộng số chiều ảnh của f. Hạt nhân là tập các vector x có f của x bằng O, còn ảnh là tập các giá trị của f. Hạt nhân và ảnh đều là không gian con." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tham số hóa theo ẩn tự do", title: "Hệ thuần nhất, hạng 1, ba ẩn tự do (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết điều kiện thành $Ax=O$. Tìm hạng, ẩn tự do, số chiều. Giải ẩn trụ theo ẩn tự do, tách tham số để ra các vector cơ sở.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Viết điều kiện của W thành hệ A x bằng O, tìm hạng của A, các ẩn tự do và số chiều. Sau đó giải ẩn trụ theo các ẩn tự do, tách theo từng tham số để ra các vector của cơ sở. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$x_1+x_2+x_3+x_4=0\iff Ax=O$ với $A=(1\ 1\ 1\ 1)$, cỡ $1\times4$</span></div>`,
            say: "Bước một. Điều kiện x một cộng x hai cộng x ba cộng x bốn bằng không chính là hệ thuần nhất chỉ có một phương trình. Ma trận hệ số A có một dòng, bốn cột, gồm toàn số một. Vậy W là tập nghiệm của hệ thuần nhất A x bằng O, nên theo chương ba mục một chấm hai ví dụ b, W là không gian con của R bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>$A$ đã ở dạng bậc thang, có $1$ dòng khác $0$ ⇒ $\operatorname{rank}A=1$ <i>(Ch. II §2.9)</i></span></div>`,
            say: "Bước hai, tìm hạng. Ma trận A chỉ có một dòng và dòng đó khác không, nên nó đã ở dạng bậc thang rồi, không cần khử gì thêm. Hạng của ma trận bậc thang bằng số dòng khác không, theo chương hai mục hai chấm chín. Vậy hạng của A bằng một." },
          { html: R`<div class="step"><b class="n">3</b><span>Số ẩn tự do $=n-\operatorname{rank}A=4-1=3$ ⇒ $\dim W=3$</span></div><div class="callout">Ẩn trụ: $x_1$ (cột có phần tử trụ). Ẩn tự do: $x_2,x_3,x_4$.</div>`,
            say: "Bước ba, số chiều. Số ẩn tự do bằng số ẩn trừ hạng, tức là bốn trừ một, bằng ba. Vậy số chiều của W bằng ba. Cụ thể, phần tử trụ nằm ở cột một, nên x một là ẩn trụ, còn x hai, x ba, x bốn là ba ẩn tự do. Đến đây ta đã có đáp số của đề: số chiều của W bằng ba." },
          { html: R`<div class="step"><b class="n">4</b><span>Giải ẩn trụ theo các ẩn tự do:</span></div>$$x_1=-x_2-x_3-x_4$$`,
            say: "Bước bốn, giải ẩn trụ theo các ẩn tự do. Từ phương trình duy nhất, chuyển vế, x một bằng trừ x hai trừ x ba trừ x bốn. Ba ẩn x hai, x ba, x bốn nhận giá trị tùy ý, còn x một được xác định theo chúng." },
          { html: R`<div class="step"><b class="n">5</b><span>Nghiệm tổng quát, viết đủ bốn tọa độ:</span></div>$$x=(-x_2-x_3-x_4,\ x_2,\ x_3,\ x_4)$$`,
            say: "Bước năm, viết nghiệm tổng quát đủ bốn tọa độ. Tọa độ thứ nhất là trừ x hai trừ x ba trừ x bốn, tọa độ thứ hai là x hai, tọa độ thứ ba là x ba, tọa độ thứ tư là x bốn. Mỗi vector của W đều có dạng này, và ngược lại mỗi vector dạng này đều thuộc W." },
          { html: R`<div class="step"><b class="n">6</b><span>Tách theo từng tham số:</span></div>$$x=x_2(-1,1,0,0)+x_3(-1,0,1,0)+x_4(-1,0,0,1)$$`,
            say: "Bước sáu, tách theo từng tham số. Phần có x hai: trừ x hai ở tọa độ một và x hai ở tọa độ hai, nên là x hai nhân vector trừ một, một, không, không. Tương tự với x ba, ta được vector trừ một, không, một, không. Và với x bốn, vector trừ một, không, không, một. Vậy x là tổ hợp tuyến tính của ba vector này." },
          { html: R`<div class="chips"><span class="chip c1">$v_1=(-1,1,0,0)$</span><span class="chip c2">$v_2=(-1,0,1,0)$</span><span class="chip c3">$v_3=(-1,0,0,1)$</span></div><div class="callout">Mẹo: cho $x_2=1,x_3=x_4=0$ ⇒ $v_1$; cho $x_3=1$ ⇒ $v_2$; cho $x_4=1$ ⇒ $v_3$. Không cần tách dài.</div>`,
            say: "Đặt tên ba vector là v một, v hai, v ba. Thực ra em không cần tách dài như bước sáu. Chỉ cần cho x hai bằng một, x ba và x bốn bằng không, thì x một bằng trừ một, ta được v một. Cho x ba bằng một, các ẩn tự do khác bằng không, ta được v hai. Cho x bốn bằng một, ta được v ba. Đây là cách làm nhanh trong bài thi." },
          { html: R`<div class="step"><b class="n">7</b><span><b>Sinh</b>: bước 6 cho $x=x_2v_1+x_3v_2+x_4v_3$ với mọi $x\in W$ ⇒ $W=L(v_1,v_2,v_3)$</span></div>`,
            say: "Bước bảy, kiểm ba vector sinh ra W. Bước sáu đã chỉ ra mọi vector x thuộc W đều bằng x hai nhân v một cộng x ba nhân v hai cộng x bốn nhân v ba. Vậy W được sinh bởi v một, v hai, v ba. Ngoài ra mỗi vector này đều thuộc W, vì tổng các tọa độ của chúng đều bằng không." },
          { html: R`<div class="step"><b class="n">8</b><span><b>ĐLTT</b>: $c_1v_1+c_2v_2+c_3v_3=O$. Tọa độ 2 chỉ có $v_1$ đóng góp ⇒ $c_1=0$; tọa độ 3 ⇒ $c_2=0$; tọa độ 4 ⇒ $c_3=0$</span></div>`,
            say: "Bước tám, kiểm độc lập tuyến tính. Giả sử c một v một cộng c hai v hai cộng c ba v ba bằng O. Nhìn tọa độ thứ hai: chỉ có v một có tọa độ thứ hai khác không, nên c một bằng không. Nhìn tọa độ thứ ba: chỉ v hai có, nên c hai bằng không. Nhìn tọa độ thứ tư: chỉ v ba có, nên c ba bằng không. Vậy ba vector độc lập tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$\{v_1,v_2,v_3\}$ sinh và ĐLTT ⇒ <b>cơ sở</b> của $W$; $\dim W=3$, khớp với bước 3. Cách 1 ≈ 3 phút.</div>`,
            say: "Kết luận. Ba vector v một, v hai, v ba vừa sinh W vừa độc lập tuyến tính, nên là cơ sở của W. Số vector là ba, khớp với số ẩn tự do ở bước ba. Vậy số chiều của W bằng ba. Cách một mất khoảng ba phút khi trình bày đầy đủ, và khoảng một phút nếu em đã quen và viết thẳng cơ sở." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm bằng số</span>$x=(1,2,3,-6)$: tổng $=0$ ⇒ $x\in W$. Hệ số $x_2,x_3,x_4=2,3,-6$: $2v_1+3v_2-6v_3=(-2-3+6,\ 2,\ 3,\ -6)=(1,2,3,-6)$ ✔</div>`,
            say: "Kiểm bằng số. Lấy vector x bằng một, hai, ba, trừ sáu. Tổng các tọa độ bằng không nên x thuộc W. Các ẩn tự do là x hai bằng hai, x ba bằng ba, x bốn bằng trừ sáu. Tính hai v một cộng ba v hai trừ sáu v ba: tọa độ thứ nhất là trừ hai trừ ba cộng sáu, bằng một. Các tọa độ còn lại là hai, ba, trừ sáu. Đúng bằng x." },
          { html: R`<div class="box warn"><span class="lbl">Nếu hệ có nhiều phương trình</span>Khử Gauss trước; ẩn tự do là các ẩn <b>không</b> ở cột trụ; $\dim W=n-\operatorname{rank}A$ (hạng, <b>không</b> phải số phương trình). Bài bổ sung 1 là ví dụ.</div>`,
            say: "Một điều cần nhớ cho cả dạng. Ví dụ này chỉ có một phương trình nên không phải khử gì. Với hệ nhiều phương trình, em phải khử Gauss trước, ẩn tự do là các ẩn không nằm ở cột trụ, và số chiều bằng n trừ hạng. Chú ý là hạng, chứ không phải số phương trình, vì các phương trình có thể phụ thuộc nhau. Bài bổ sung một sẽ luyện trường hợp đó." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định lý số chiều: W = Ker f", title: "Tổng tọa độ là một ánh xạ tuyến tính toàn ánh (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tìm ánh xạ tuyến tính $f:\mathbb R^4\to\mathbb R$ sao cho $W=\operatorname{Ker}f$. Tính $\dim\operatorname{Im}f$, rồi dùng định lý số chiều.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Tìm một ánh xạ tuyến tính f từ R bốn vào R sao cho W chính là hạt nhân của f. Tính số chiều của ảnh của f, rồi áp dụng định lý số chiều ở chương bốn để suy ra số chiều của W. Sau đó thử nghĩ cách tìm ba vector của cơ sở. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $f:\mathbb R^4\to\mathbb R$, $f(x)=x_1+x_2+x_3+x_4$. Khi đó $W=\{x:\ f(x)=0\}=\operatorname{Ker}f$</span></div>`,
            say: "Bước một. Đặt f từ R bốn vào R, f của x bằng x một cộng x hai cộng x ba cộng x bốn, tức là tổng các tọa độ. Điều kiện xác định W nói rằng f của x bằng không. Vậy W chính là hạt nhân của f. Ý tưởng cách này: thay vì giải hệ, ta dùng định lý để đếm số chiều." },
          { html: R`<div class="step"><b class="n">2</b><span>$f$ tuyến tính: $f(\alpha x+\beta y)=\sum(\alpha x_i+\beta y_i)=\alpha f(x)+\beta f(y)$</span></div>`,
            say: "Bước hai, kiểm f là ánh xạ tuyến tính. Tọa độ của alpha x cộng beta y là alpha x i cộng beta y i. Cộng lại, tách tổng, ta được alpha nhân f của x cộng beta nhân f của y. Vậy f tuyến tính. Nhờ đó hạt nhân của f là không gian con và định lý số chiều dùng được." },
          { html: R`<div class="step"><b class="n">3</b><span>$f(e_1)=1\neq0$ ⇒ $\operatorname{Im}f\neq\{0\}$; mà $\operatorname{Im}f\subset\mathbb R$ ($\dim=1$) ⇒ $\operatorname{Im}f=\mathbb R$, $\dim\operatorname{Im}f=1$</span></div>`,
            say: "Bước ba, tìm ảnh của f. Lấy e một bằng một, không, không, không thì f của e một bằng một, khác không. Vậy ảnh của f không chỉ có số không. Ảnh của f là không gian con của R, mà R có số chiều bằng một, nên ảnh của f bằng cả R, và số chiều của ảnh bằng một. Ta nói f là toàn ánh." },
          { html: R`<div class="step"><b class="n">4</b><span>Định lý số chiều <i>(Ch. IV §1.3)</i>:</span></div>$$4=\dim\mathbb R^4=\dim W+\dim\operatorname{Im}f=\dim W+1$$`,
            say: "Bước bốn, áp dụng định lý số chiều. Số chiều của R bốn, bằng bốn, bằng số chiều của hạt nhân cộng số chiều của ảnh. Hạt nhân chính là W, ảnh có số chiều một. Vậy bốn bằng số chiều của W cộng một." },
          { html: R`<div class="callout">$\dim W=4-1=3$ — <b>không giải hệ phương trình nào</b>, chưa cần viết nghiệm.</div>`,
            say: "Suy ra số chiều của W bằng bốn trừ một, bằng ba. Em thấy chưa phải giải hệ phương trình nào, cũng chưa viết nghiệm. Đáp số số chiều đã có chỉ sau bốn bước ngắn. Phần còn lại là cơ sở, ta cần tìm ba vector độc lập tuyến tính nằm trong W." },
          { html: R`<div class="step"><b class="n">5</b><span>Chọn 3 vector có tổng tọa độ $=0$, dạng bậc thang:</span></div><div class="chips"><span class="chip c1">$u_1=(1,-1,0,0)$</span><span class="chip c2">$u_2=(0,1,-1,0)$</span><span class="chip c3">$u_3=(0,0,1,-1)$</span></div>`,
            say: "Bước năm, chọn ba vector hiển nhiên thuộc W. Ta chọn các vector có một số một và một số trừ một đứng cạnh nhau, vì tổng tọa độ bằng không. U một bằng một, trừ một, không, không. U hai bằng không, một, trừ một, không. U ba bằng không, không, một, trừ một. Mỗi vector có tổng các tọa độ bằng không nên đều thuộc W." },
          { html: R`<div class="step"><b class="n">6</b><span><b>ĐLTT</b>: $c_1u_1+c_2u_2+c_3u_3=(c_1,\ -c_1+c_2,\ -c_2+c_3,\ -c_3)=O$</span></div><div class="callout">Tọa độ 1 ⇒ $c_1=0$; tọa độ 2 ⇒ $c_2=0$; tọa độ 3 ⇒ $c_3=0$.</div>`,
            say: "Bước sáu, kiểm độc lập tuyến tính. Tổ hợp c một u một cộng c hai u hai cộng c ba u ba có bốn tọa độ lần lượt là c một, trừ c một cộng c hai, trừ c hai cộng c ba, và trừ c ba. Cho bằng O. Tọa độ thứ nhất cho c một bằng không. Thế vào tọa độ thứ hai được c hai bằng không. Thế vào tọa độ thứ ba được c ba bằng không. Vậy ba vector độc lập tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>3 vector ĐLTT trong không gian $\dim=3$ ⇒ cơ sở <i>(Ch. III §2.4)</i>. $\dim W=3$. Cách 2 ≈ 2 phút.</div>`,
            say: "Kết luận. Ba vector độc lập tuyến tính nằm trong không gian W có số chiều ba, nên chúng là cơ sở của W, theo chương ba mục hai chấm bốn. Số chiều của W bằng ba. Cách hai mất khoảng hai phút, nhanh hơn cách một một chút." },
          { html: R`<div class="box ex"><span class="lbl">Cơ sở khác nhưng cùng $W$</span>$v_1=-u_1$, $v_2=-u_1-u_2$, $v_3=-u_1-u_2-u_3$. Hai cơ sở biểu diễn được nhau ⇒ cùng sinh $W$.</div>`,
            say: "Nhận xét. Cơ sở u một, u hai, u ba khác cơ sở v một, v hai, v ba của cách một, nhưng cùng là cơ sở của W. Thật vậy, v một bằng trừ u một. V hai bằng trừ u một trừ u hai. V ba bằng trừ u một trừ u hai trừ u ba. Cơ sở của một không gian không duy nhất, nên đáp án khác đáp án mẫu vẫn đúng nếu đủ điều kiện." },
          { html: R`<div class="callout">Tổng quát: $f(x)=Ax$ ⇒ $\dim\operatorname{Im}f=\operatorname{rank}A$ ⇒ $\dim W=n-\operatorname{rank}A$ — cách 2 chính là công thức ở cách 1, nhưng bằng ngôn ngữ ánh xạ.</div>`,
            say: "Một liên hệ giữa hai chương. Nếu f của x bằng A x thì số chiều của ảnh bằng hạng của A, và định lý số chiều cho số chiều của W bằng n trừ hạng của A. Đó chính là công thức ở cách một. Cách hai chỉ là cùng một sự thật, nhìn dưới ngôn ngữ ánh xạ tuyến tính. Cách này mạnh khi điều kiện là một phương trình, nhưng với nhiều phương trình thì tính hạng vẫn phải khử Gauss." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Kẹp số chiều (chỉ dùng Ch. III)", title: "dim W ≤ 3 và dim W ≥ 3 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tìm một chặn trên và một chặn dưới của $\dim W$ chỉ bằng kiến thức chương III, hai chặn trùng nhau.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Chỉ dùng kiến thức chương ba, hãy tìm một chặn trên và một chặn dưới cho số chiều của W, sao cho hai chặn trùng nhau. Gợi ý: chặn trên nhờ chỉ ra một vector của R bốn không thuộc W, chặn dưới nhờ tìm vector độc lập tuyến tính trong W. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$(1,0,0,0)\notin W$ vì tổng tọa độ $=1\neq0$ ⇒ $W\neq\mathbb R^4$</span></div>`,
            say: "Bước một, chặn trên. Vector một, không, không, không có tổng tọa độ bằng một, khác không, nên không thuộc W. Vậy W là một tập con thật sự của R bốn, tức W khác R bốn. Nhớ W là không gian con của R bốn, vì nó là tập nghiệm của hệ thuần nhất." },
          { html: R`<div class="step"><b class="n">2</b><span>Mệnh đề 2.4 (v): nếu $\dim W=4=\dim\mathbb R^4$ thì $W=\mathbb R^4$. Mà $W\neq\mathbb R^4$ ⇒ $\dim W\le3$</span></div>`,
            say: "Bước hai. Theo mệnh đề hai chấm bốn ý v, nếu số chiều của W bằng bốn, bằng số chiều của R bốn, thì W bằng R bốn. Ta vừa biết W khác R bốn, nên số chiều của W không bằng bốn. Mà số chiều của không gian con không vượt quá bốn, vậy số chiều của W nhỏ hơn hoặc bằng ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Chặn dưới: $u_1=(1,-1,0,0)$, $u_2=(0,1,-1,0)$, $u_3=(0,0,1,-1)$ đều thuộc $W$ (tổng $=0$)</span></div>`,
            say: "Bước ba, chặn dưới. Ta tìm các vector độc lập tuyến tính nằm trong W. Chọn như ở cách hai: u một bằng một, trừ một, không, không; u hai bằng không, một, trừ một, không; u ba bằng không, không, một, trừ một. Cả ba có tổng tọa độ bằng không, nên thuộc W." },
          { html: R`<div class="step"><b class="n">4</b><span>Ma trận 3 dòng $u_1,u_2,u_3$ đã bậc thang (phần tử đầu mỗi dòng ở cột $1,2,3$) ⇒ ĐLTT</span></div>`,
            say: "Bước bốn, kiểm độc lập tuyến tính nhanh. Xếp ba vector thành ba dòng, các phần tử khác không đầu tiên lần lượt nằm ở cột một, cột hai, cột ba, nên đây là ma trận bậc thang không có dòng không. Hạng bằng ba, vậy ba vector độc lập tuyến tính. Cách chứng minh trực tiếp như ở cách hai cũng được." },
          { html: R`<div class="step"><b class="n">5</b><span>$W$ chứa hệ 3 vector ĐLTT ⇒ $\dim W\ge3$</span></div>`,
            say: "Bước năm. Trong không gian có số chiều d, mọi hệ độc lập tuyến tính có không quá d vector. W chứa một hệ ba vector độc lập tuyến tính, nên số chiều của W lớn hơn hoặc bằng ba. Đó là chặn dưới." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3</span>$3\le\dim W\le3$ ⇒ $\dim W=3$; $u_1,u_2,u_3$ ĐLTT, đúng 3 vector ⇒ cơ sở. Cách 3 ≈ 2 phút.</div>`,
            say: "Kẹp lại: ba nhỏ hơn hoặc bằng số chiều của W, nhỏ hơn hoặc bằng ba. Vậy số chiều của W bằng ba. Ba vector u một, u hai, u ba độc lập tuyến tính và đúng bằng số chiều, nên là cơ sở. Cách ba chỉ dùng chương ba, không cần hạng, không cần ánh xạ, nên rất hợp nếu em chưa nhớ chương bốn. Mất khoảng hai phút." },
          { html: R`<div class="callout">Điểm yếu: phải <b>đoán</b> đủ vector ĐLTT. Với hệ nhiều phương trình, chặn trên khó thấy ⇒ dùng Cách 1.</div>`,
            say: "Điểm yếu của cách ba. Em phải tự đoán được đủ vector độc lập tuyến tính nằm trong W, và phải biết chặn trên. Với một phương trình thì dễ, nhưng với hệ nhiều phương trình, chặn trên không nhìn ra ngay, nên khi đó em quay về cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 tham số hóa</td><td>Ch. III §1.2, Ch. II §3.6</td><td>≈ 3 phút</td><td>🏆 mặc định, mọi hệ</td></tr><tr><td>2 Ker f</td><td>Ch. IV §1.3</td><td>≈ 2 phút</td><td>1 điều kiện, cần dim</td></tr><tr><td>3 kẹp</td><td>Ch. III Mệnh đề 2.4</td><td>≈ 2 phút</td><td>chưa học Ch. IV</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, tham số hóa, dùng chương hai và chương ba, khoảng ba phút, là cách mặc định cho mọi hệ. Cách hai, hạt nhân và định lý số chiều, dùng chương bốn, khoảng hai phút, khi chỉ có một điều kiện và cần số chiều. Cách ba, kẹp số chiều, chỉ dùng chương ba, khoảng hai phút, hợp khi em chưa nhớ chương bốn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Chỉ cần $\dim$: <b>10 giây</b> — một điều kiện tuyến tính trên $\mathbb R^4$ ⇒ $\dim=3$. Cần cơ sở: <b>Cách 1</b> viết thẳng $v_1,v_2,v_3$ (≈ 1 phút), hoặc Cách 2/3 với $u_1,u_2,u_3$.</div>`,
            say: "Cho bài này. Nếu đề chỉ hỏi số chiều, em nhìn là ra ngay trong khoảng mười giây: một điều kiện tuyến tính trên R bốn, vế phải bằng không, nên số chiều bằng ba. Nhưng khi thi em vẫn phải viết lập luận, chọn cách hai hoặc cách một. Nếu cần cơ sở, cách một viết thẳng ba vector v một, v hai, v ba rất nhanh, mất khoảng một phút khi đã quen." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Mặc định <b>Cách 1</b>: điều kiện ⇒ hệ thuần nhất ⇒ ẩn tự do $=n-\operatorname{rank}$ ⇒ cho từng ẩn tự do bằng 1. Điều kiện chỉ là <b>một</b> phương trình ($\operatorname{tr}=0$, $p(1)=0$, tổng $=0$) ⇒ biết ngay $\dim=n-1$.</div>`,
            say: "Quy tắc chung cho cả dạng. Mặc định dùng cách một, một quy trình cho mọi bài: điều kiện thành hệ thuần nhất, ẩn tự do bằng n trừ hạng, cho từng ẩn tự do bằng một. Khi điều kiện chỉ là một phương trình, như vết bằng không, p của một bằng không, tổng tọa độ bằng không, em biết ngay số chiều bằng n trừ một, chỉ còn việc tìm n trừ một vector độc lập tuyến tính." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Cho một ẩn tự do bằng $1$, các ẩn tự do khác bằng $0$ ⇒ các vector thu được ĐLTT <b>tự động</b> (mỗi vector có một tọa độ $1$ mà các vector kia có $0$ ở đó).</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Khi cho một ẩn tự do bằng một và các ẩn tự do khác bằng không, các vector thu được độc lập tuyến tính một cách tự động. Lý do: mỗi vector có một tọa độ bằng một mà các vector còn lại có tọa độ ấy bằng không. Vì vậy em không cần chứng minh dài, chỉ cần nhìn các tọa độ của các ẩn tự do, nói một câu là xong." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>• Thay từng vector cơ sở vào phương trình: $(-1,1,0,0)$: $-1+1=0$ ✔.<br>• Đếm: số vector $=n-\operatorname{rank}$ ($4-1=3$). Ra số khác ⇒ sai.</div>`,
            say: "Cách thử lại đáp số trong ít giây. Thứ nhất, thay từng vector cơ sở vào phương trình, tổng tọa độ phải bằng không. Chẳng hạn trừ một cộng một cộng không cộng không bằng không, đúng. Thứ hai, đếm số vector: phải bằng n trừ hạng, ở đây bốn trừ một bằng ba. Nếu ra số khác thì chắc chắn đã khử hoặc chọn ẩn tự do sai." },
          { html: R`<div class="box ex"><span class="lbl">Ma trận, đa thức: đổi sang tọa độ trước</span>Vết $=0$ trong $Mat_{\mathbb R}(2)$: $A\leftrightarrow(a_{11},a_{12},a_{21},a_{22})$ thì điều kiện là $x_1+x_4=0$ — <b>một phương trình</b>, $\dim=3$.</div>`,
            say: "Mẹo thứ ba. Khi W là tập ma trận hoặc đa thức, đổi sang tọa độ trong K mũ n trước. Ví dụ ma trận hai nhân hai có vết bằng không: gọi tọa độ là a một một, a một hai, a hai một, a hai hai. Điều kiện vết bằng không trở thành x một cộng x bốn bằng không, vẫn là một phương trình bốn ẩn, nên số chiều bằng ba. Quy trình y hệt, các bài bổ sung sau sẽ luyện." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Nhầm $\dim W$ với số phương trình: phải là $n-\operatorname{rank}$ (các phương trình có thể phụ thuộc).<br>• Chọn ẩn <b>trụ</b> làm ẩn tự do.<br>• Quên kiểm các vector cơ sở thuộc $W$.<br>• Lấy vector $(1,0,0,0)$, $(0,1,0,0)$,… thay cho cơ sở: chúng <b>không</b> thuộc $W$.</div>`,
            say: "Các bẫy hay gặp. Một, nhầm số chiều của W với số phương trình, phải là n trừ hạng, vì các phương trình có thể phụ thuộc nhau. Hai, chọn nhầm ẩn trụ làm ẩn tự do. Ba, quên kiểm các vector cơ sở thuộc W. Bốn, lấy các vector đơn vị e một, e hai, e ba, e bốn làm cơ sở, trong khi chúng không thuộc W vì tổng tọa độ bằng một." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 11", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\dim W=3$; cơ sở $(-1,1,0,0)$, $(-1,0,1,0)$, $(-1,0,0,1)$ <i>(hoặc $(1,-1,0,0)$, $(0,1,-1,0)$, $(0,0,1,-1)$)</i>.</div>`,
            say: "Tóm tắt. Đáp số: số chiều của W bằng ba. Một cơ sở là ba vector trừ một, một, không, không; trừ một, không, một, không; và trừ một, không, không, một. Cơ sở gồm u một, u hai, u ba mà ta tìm ở cách hai và cách ba cũng đúng, vì cơ sở không duy nhất." },
          { html: R`<div class="callout">🎯 Đề thi Dạng 11: điều kiện ⇒ <b>hệ thuần nhất</b> ⇒ ẩn tự do $=n-\operatorname{rank}$ ⇒ <b>từng ẩn tự do bằng 1</b>. Một phương trình ⇒ $\dim=n-1$. Cuối cùng <b>thay lại</b> vào điều kiện.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Mọi bài dạng mười một đều theo ba bước: điều kiện thành hệ thuần nhất, ẩn tự do bằng n trừ hạng, cho từng ẩn tự do bằng một. Với một phương trình, số chiều bằng n trừ một. Cuối cùng thay lại vào điều kiện để kiểm. Em hãy tự làm lại bài này, rồi sang bài bổ sung một để luyện hệ nhiều phương trình." }
        ]}
      ]}
    ]
  };
})();
