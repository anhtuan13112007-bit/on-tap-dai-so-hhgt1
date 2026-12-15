/* Video giải bài — Chương 3, d13: Dạng 13 — ví dụ mẫu: tổng, giao, tổng trực tiếp, công thức số chiều */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d13"] = {
    id: "g-d13", title: "Dạng 13 — tổng, giao, tổng trực tiếp của hai không gian con và công thức số chiều", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của dạng 13", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 13 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $\mathbb R^4$ cho $U=L(u_1,u_2)$, $W=L(w_1,w_2)$ với $u_1=(1,0,1,0)$, $u_2=(0,1,0,1)$, $w_1=(1,1,0,0)$, $w_2=(0,0,1,1)$.<br>Tìm $\dim(U+W)$, $\dim(U\cap W)$, một cơ sở của $U\cap W$; tổng có trực tiếp không?</div>`,
            say: "Chào em. Đây là video dạng mười ba của chương ba: tổng, giao, tổng trực tiếp của hai không gian con, và công thức số chiều. Ví dụ mẫu: trong R bốn, U là không gian sinh bởi u một bằng một, không, một, không và u hai bằng không, một, không, một. W là không gian sinh bởi w một bằng một, một, không, không và w hai bằng không, không, một, một. Cần tìm số chiều của U cộng W, số chiều và một cơ sở của U giao W, rồi xét tổng có trực tiếp không." },
          { html: R`<div class="chips"><span class="chip c1">① $\dim(U+W)$</span><span class="chip c2">② $\dim(U\cap W)$ và cơ sở</span><span class="chip c3">③ tổng trực tiếp?</span></div><div class="callout">Video này dạy <b>cả dạng</b>: ba câu hỏi quen thuộc, bốn cách làm, rồi quy tắc chọn cách. Ví dụ chỉ để minh họa từng cách. Muốn xem lời giải trọn bài thật chậm, em mở video Bài bổ sung 2.</div>`,
            say: "Video này thầy dạy cả dạng bài, không chỉ một ví dụ. Dạng này luôn xoay quanh ba câu hỏi: số chiều của tổng, số chiều và cơ sở của giao, và tổng có trực tiếp hay không. Thầy sẽ trình bày bốn cách làm, mỗi cách dùng ví dụ này để minh họa, rồi nói rõ khi nào chọn cách nào. Nếu em muốn xem lời giải trọn bài thật chậm, từng phép tính, thì mở video Bài bổ sung hai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Khi nào là dạng 13? Có mấy cách?", scenes: [
        { title: "Dấu hiệu và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu</span>Đề có <b>hai</b> không gian con $U$, $W$ và các chữ: “tổng”, “giao”, “tổng trực tiếp”, $\dim(U+W)$, $\dim(U\cap W)$.</div>`,
            say: "Nhận diện dạng mười ba. Dấu hiệu là đề cho hai không gian con, thường ký hiệu U và W, rồi hỏi về tổng U cộng W, giao U giao W, hay hỏi tổng có trực tiếp không. Chỉ cần thấy hai không gian con cùng xuất hiện với các chữ tổng và giao là em biết đang ở dạng này." },
          { html: R`<div class="chips"><span class="chip c1">$U,W$ cho bởi <b>hệ sinh</b> $L(\dots)$</span><span class="chip c2">$U,W$ cho bởi <b>phương trình</b></span></div><div class="callout">Việc đầu tiên: xem đề cho $U,W$ bằng gì. Hai dạng cho này dẫn tới hai cách tìm cơ sở của giao khác nhau.</div>`,
            say: "Việc đầu tiên khi gặp dạng này là xem đề cho hai không gian con bằng cái gì. Có hai kiểu. Kiểu thứ nhất: cho bằng hệ sinh, tức là viết L của một vài vector. Kiểu thứ hai: cho bằng phương trình, tức là các điều kiện trên tọa độ. Hai kiểu cho dẫn tới hai cách tìm cơ sở của giao khác nhau, và thầy sẽ làm cả hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hợp hệ sinh + Gauss — Ch. III §3.1, §2.6</span></div><div class="chips"><span class="chip c2">Cách 2: giải $au_1+bu_2=cw_1+dw_2$ — Ch. II §3.5</span></div><div class="chips"><span class="chip c3">Cách 3: phương trình rồi ghép hệ — Ch. III §1.2</span></div><div class="chips"><span class="chip c4">Cách 4: nhìn quan hệ giữa các vector</span></div>`,
            say: "Có bốn cách. Cách một: gộp hai hệ sinh, khử Gauss để lấy số chiều của tổng, rồi dùng công thức số chiều để ra số chiều của giao. Cách hai: giải trực tiếp phương trình a u một cộng b u hai bằng c w một cộng d w hai, ra cơ sở của giao. Cách ba: viết hai không gian bằng phương trình rồi ghép các phương trình lại. Cách bốn: nhìn bằng mắt một quan hệ giữa các vector." },
          { html: R`<div class="step"><b class="n">1</b><span>$U+W=L(\text{hợp hai hệ sinh})$: Gauss ⇒ $\dim(U+W)$</span></div><div class="step"><b class="n">2</b><span>$\dim(U\cap W)=\dim U+\dim W-\dim(U+W)$</span></div><div class="step"><b class="n">3</b><span>Cơ sở của giao: giải hệ (hệ sinh) hoặc ghép phương trình</span></div><div class="step"><b class="n">4</b><span>Trực tiếp $\iff U\cap W=\{O\}$</span></div>`,
            say: "Các bước chung của dạng. Bước một, tổng là không gian sinh bởi hợp hai hệ sinh, khử Gauss để biết số chiều. Bước hai, dùng công thức số chiều để suy ra số chiều của giao. Bước ba, muốn cơ sở cụ thể của giao thì giải hệ, hoặc ghép phương trình. Bước bốn, tổng trực tiếp khi và chỉ khi giao chỉ gồm vector không. Bốn bước này gói gọn cả dạng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Tổng, trực tiếp, công thức số chiều, hạng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §3.1 — tổng</span>$U+W=\{x_1+x_2:\ x_1\in U,\ x_2\in W\}=L(U\cup W)$. Là không gian con. Nếu $U=L(u_1,\dots)$, $W=L(w_1,\dots)$ thì $U+W=L(u_1,\dots,w_1,\dots)$.</div>`,
            say: "Lý thuyết. Một, chương ba mục ba chấm một. Tổng của hai không gian con là tập mọi vector dạng x một cộng x hai, với x một thuộc U, x hai thuộc W. Nó cũng bằng không gian sinh bởi hợp của U và W, và là một không gian con. Cho nên nếu U sinh bởi các u, W sinh bởi các w thì tổng U cộng W sinh bởi tất cả các u và w gộp lại. Đây là chìa khóa của cách một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §3.1 — tổng trực tiếp</span>$U+W$ là <b>trực tiếp</b> $\iff U\cap W=\{O\}\iff$ mỗi $x\in U+W$ viết <b>duy nhất</b> $x=x_1+x_2$.</div>`,
            say: "Hai, vẫn mục ba chấm một. Tổng gọi là trực tiếp khi giao của hai không gian con chỉ gồm vector không. Điều này tương đương với việc mỗi vector của tổng chỉ có đúng một cách viết thành x một cộng x hai. Em nhớ: giao luôn chứa vector không, nên điều kiện là giao chỉ gồm vector không, không phải giao rỗng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §3.2 — công thức số chiều</span>$$\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$$Giống $|A\cup B|=|A|+|B|-|A\cap B|$.</div>`,
            say: "Ba, mục ba chấm hai, công thức số chiều. Số chiều của tổng bằng số chiều của U cộng số chiều của W trừ số chiều của giao. Em nhớ như công thức đếm phần tử hai tập hợp ở lớp mười: phần chung bị đếm hai lần nên phải trừ đi một lần. Từ công thức này, biết ba đại lượng thì suy ra đại lượng còn lại." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.6 · Ch. II §3.5 · §1.2</span>• $\operatorname{rank}(a_1,\dots,a_m)=\dim L(a_1,\dots,a_m)$; xếp <b>dòng</b>, khử Gauss, đếm dòng khác 0.<br>• Hệ thuần nhất $n$ ẩn, hạng $r$: không gian nghiệm có $\dim=n-r$.<br>• $V_1\subset V_2$ và $\dim V_1=\dim V_2\Rightarrow V_1=V_2$.</div>`,
            say: "Bốn, ba mảnh lý thuyết nhỏ dùng cho các cách còn lại. Hạng của hệ vector bằng số chiều của không gian sinh, tính bằng cách xếp dòng rồi khử Gauss. Hệ thuần nhất n ẩn có hạng r thì không gian nghiệm có số chiều n trừ r, ở chương hai mục ba chấm năm. Và nếu một không gian con nằm trong không gian khác mà số chiều bằng nhau thì hai không gian bằng nhau." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — hợp hai hệ sinh, khử Gauss", title: "Số chiều của tổng, rồi công thức (≈ 5 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 1</span>Xếp $u_1,u_2,w_1,w_2$ thành bốn <b>dòng</b>, khử Gauss, tìm hạng. Rồi dùng công thức số chiều.</div>`,
            say: "Cách một, hợp hai hệ sinh rồi khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Xếp bốn vector u một, u hai, w một, w hai thành bốn dòng, khử Gauss để tìm hạng, nhờ đó có số chiều của tổng. Sau đó dùng công thức số chiều để tìm số chiều của giao. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\dim U=2$: $u_1,u_2$ không tỉ lệ ⇒ ĐLTT</span></div><p>Tương tự $w_1,w_2$ không tỉ lệ ⇒ $\dim W=2$.</p>`,
            say: "Bước một, số chiều của U và W. Hai vector u một, u hai không tỉ lệ, vì u một có tọa độ hai bằng không còn u hai thì khác không. Hai vector không tỉ lệ thì độc lập tuyến tính, và chúng sinh ra U, nên đó là cơ sở, số chiều của U bằng hai. Tương tự w một, w hai không tỉ lệ nên số chiều của W cũng bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$U+W=L(u_1,u_2,w_1,w_2)$ — xếp dòng:</span></div>$$\begin{pmatrix}1&0&1&0\\0&1&0&1\\1&1&0&0\\0&0&1&1\end{pmatrix}$$`,
            say: "Bước hai. Theo mục ba chấm một, U cộng W là không gian sinh bởi bốn vector gộp lại. Xếp bốn vector thành bốn dòng. Dòng một là u một, dòng hai là u hai, dòng ba là w một, dòng bốn là w hai. Bây giờ ta khử Gauss ma trận này." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3\to D_3-D_1-D_2$:</span></div>$$D_3:\ (0,0,-1,-1)$$`,
            say: "Bước ba. Dòng ba trừ dòng một trừ dòng hai. Tọa độ một: một trừ một trừ không bằng không. Tọa độ hai: một trừ không trừ một bằng không. Tọa độ ba: không trừ một trừ không bằng trừ một. Tọa độ bốn: không trừ không trừ một bằng trừ một. Dòng ba mới là không, không, trừ một, trừ một." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_4\to D_4+D_3$:</span></div>$$D_4:\ (0,0,1,1)+(0,0,-1,-1)=(0,0,0,0)$$`,
            say: "Bước bốn. Dòng bốn cộng dòng ba mới. Không cộng không bằng không, không cộng không bằng không, một cộng trừ một bằng không, một cộng trừ một bằng không. Dòng bốn trở thành dòng toàn số không. Nghĩa là w hai là thừa so với ba vector kia." },
          { html: R`<div class="box sum"><span class="lbl">Dạng bậc thang</span>$(1,0,1,0),\ (0,1,0,1),\ (0,0,-1,-1)$: 3 dòng khác 0 ⇒ $\dim(U+W)=3$.</div>`,
            say: "Kết luận bước này. Còn ba dòng khác không, là một, không, một, không; không, một, không, một; và không, không, trừ một, trừ một, đã ở dạng bậc thang. Hạng bằng ba, nên số chiều của tổng U cộng W bằng ba, nhỏ hơn bốn là số vector gộp lại." },
          { html: R`<div class="step"><b class="n">5</b><span>Công thức số chiều (§3.2):</span></div>$$\dim(U\cap W)=2+2-3=1$$`,
            say: "Bước năm, công thức số chiều. Số chiều của giao bằng số chiều của U cộng số chiều của W trừ số chiều của tổng, tức là hai cộng hai trừ ba bằng một. Vậy giao U giao W là một đường thẳng, không phải chỉ có vector không." },
          { html: R`<div class="callout"><b>Cách 1 cho:</b> $\dim U=\dim W=2$, $\dim(U+W)=3$, $\dim(U\cap W)=1$, tổng <b>không</b> trực tiếp ($3\neq2+2$). <b>Chưa cho</b> cơ sở của giao ⇒ cần Cách 2, 3 hoặc 4.</div>`,
            say: "Tổng kết cách một. Nó cho ta số chiều của U, của W, của tổng và của giao, và cho biết tổng không trực tiếp vì số chiều của tổng là ba, khác hai cộng hai. Nhưng cách một chưa cho cơ sở cụ thể của giao, vì công thức chỉ cho số chiều. Muốn cơ sở thì phải sang cách hai, ba hoặc bốn." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — giải au₁ + bu₂ = cw₁ + dw₂", title: "Cơ sở của giao khi cho bằng hệ sinh (≈ 4 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Một vector $x$ thuộc $U\cap W$ khi nào? Hãy viết $x$ theo hai hệ sinh rồi cho hai biểu thức bằng nhau.</div>`,
            say: "Cách hai, giải trực tiếp phương trình tìm vector chung. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: vector x thuộc giao khi x thuộc U và đồng thời x thuộc W. Hãy viết x là tổ hợp của u một, u hai và cũng là tổ hợp của w một, w hai, rồi cho hai biểu thức bằng nhau và giải hệ. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$x\in U\cap W\iff x=au_1+bu_2$ và $x=cw_1+dw_2$</span></div>$$au_1+bu_2=cw_1+dw_2$$`,
            say: "Bước một. Vector x thuộc giao khi và chỉ khi x viết được là a u một cộng b u hai, vì x thuộc U, và cũng viết được là c w một cộng d w hai, vì x thuộc W. Hai biểu thức cùng bằng x, nên chúng bằng nhau. Bốn ẩn là a, b, c, d." },
          { html: R`<div class="step"><b class="n">2</b><span>Tính hai vế theo tọa độ:</span></div>$$au_1+bu_2=(a,\ b,\ a,\ b)$$$$cw_1+dw_2=(c,\ c,\ d,\ d)$$`,
            say: "Bước hai, tính từng vế. Vế trái a u một cộng b u hai: tọa độ một là a, tọa độ hai là b, tọa độ ba là a, tọa độ bốn là b. Vế phải c w một cộng d w hai: tọa độ một là c, tọa độ hai là c, tọa độ ba là d, tọa độ bốn là d." },
          { html: R`<div class="step"><b class="n">3</b><span>Hai vector bằng nhau ⇒ bốn phương trình:</span></div>$$\begin{cases}a=c\\ b=c\\ a=d\\ b=d\end{cases}$$`,
            say: "Bước ba. Hai vector bằng nhau thì bốn tọa độ bằng nhau, cho bốn phương trình. Tọa độ một: a bằng c. Tọa độ hai: b bằng c. Tọa độ ba: a bằng d. Tọa độ bốn: b bằng d." },
          { html: R`<div class="step"><b class="n">4</b><span>Giải: $a=c=b=d$</span></div><p>Chỉ còn <b>một</b> ẩn tự do $t$: $a=b=c=d=t$.</p>`,
            say: "Bước bốn, giải hệ. Từ a bằng c và b bằng c suy ra a bằng b. Từ a bằng d suy ra d bằng a. Vậy cả bốn số a, b, c, d đều bằng nhau, đặt chung là t. Hệ chỉ có một ẩn tự do, tức là nghiệm là một đường thẳng, khớp với số chiều bằng một ở cách một." },
          { html: R`<div class="step"><b class="n">5</b><span>Thế lại: $x=t\,u_1+t\,u_2=(t,t,t,t)$</span></div><div class="box sum"><span class="lbl">Kết luận</span>$U\cap W=L\big((1,1,1,1)\big)$, cơ sở $\{(1,1,1,1)\}$, $\dim=1$.</div>`,
            say: "Bước năm. Thế a bằng b bằng t vào vế trái ta được x bằng t nhân u một cộng t nhân u hai, bằng t, t, t, t, tức t nhân vector một, một, một, một. Vậy giao U giao W gồm các bội của vector một, một, một, một. Cơ sở của giao là vector đó, số chiều bằng một." },
          { html: R`<div class="callout">Kiểm công thức theo chiều ngược: $\dim(U+W)=2+2-1=3$ — khớp Cách 1.<br><b>Lưu ý:</b> số ẩn tự do của hệ chỉ bằng $\dim(U\cap W)$ khi $u_1,u_2$ ĐLTT và $w_1,w_2$ ĐLTT.</div>`,
            say: "Kiểm tra bằng công thức theo chiều ngược: số chiều của tổng bằng hai cộng hai trừ một bằng ba, đúng bằng kết quả cách một. Một lưu ý quan trọng: số ẩn tự do của hệ chỉ bằng số chiều của giao khi các vector sinh của mỗi không gian độc lập tuyến tính. Ở đây u một, u hai độc lập, w một, w hai độc lập, nên đúng. Nếu đề cho hệ sinh thừa thì phải loại bớt trước." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — viết bằng phương trình rồi ghép hệ", title: "Khi $U,W$ cho bằng phương trình (≈ 4 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 3</span>Viết $U$ và $W$ bằng các phương trình trên $(x_1,x_2,x_3,x_4)$; rồi ghép hết phương trình lại để tìm $U\cap W$.</div>`,
            say: "Cách ba, viết bằng phương trình rồi ghép hệ. Em hãy dừng video và thử làm theo cách này trước. Hãy viết vector tổng quát của U theo hai tham số, đọc ra các phương trình mà tọa độ phải thỏa. Làm tương tự cho W. Sau đó giao của hai không gian là tập nghiệm của tất cả các phương trình ghép lại. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Vector tổng quát của $U$: $au_1+bu_2=(a,b,a,b)$</span></div><p>Vậy $x\in U\Rightarrow x_1=x_3$ và $x_2=x_4$.</p>`,
            say: "Bước một, viết U bằng phương trình. Vector tổng quát của U là a nhân u một cộng b nhân u hai, bằng a, b, a, b. Nhìn vào, tọa độ một bằng tọa độ ba, và tọa độ hai bằng tọa độ bốn. Vậy mọi vector của U thỏa x một bằng x ba và x hai bằng x bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>Chiều ngược lại: $x_1=x_3$, $x_2=x_4$ ⇒ $x=(x_1,x_2,x_1,x_2)=x_1u_1+x_2u_2\in U$</span></div><div class="box sum"><span class="lbl">$U$</span>$x_1=x_3,\ \ x_2=x_4$</div>`,
            say: "Bước hai, kiểm chiều ngược lại, bước này bắt buộc. Nếu một vector có tọa độ một bằng tọa độ ba và tọa độ hai bằng tọa độ bốn thì nó là x một, x hai, x một, x hai, tức là x một nhân u một cộng x hai nhân u hai, nằm trong U. Vậy U đúng bằng tập các vector thỏa hai phương trình đó. Hoặc em cũng có thể đếm số chiều: hai phương trình độc lập trong bốn ẩn cho không gian nghiệm hai chiều, bằng số chiều của U." },
          { html: R`<div class="step"><b class="n">3</b><span>Tương tự $W$: $cw_1+dw_2=(c,c,d,d)$</span></div><div class="box sum"><span class="lbl">$W$</span>$x_1=x_2,\ \ x_3=x_4$</div>`,
            say: "Bước ba, làm tương tự với W. Vector tổng quát của W là c w một cộng d w hai, bằng c, c, d, d. Tọa độ một bằng tọa độ hai, tọa độ ba bằng tọa độ bốn. Chiều ngược lại cũng đúng: x một, x một, x ba, x ba là x một nhân w một cộng x ba nhân w hai. Vậy W là tập thỏa x một bằng x hai và x ba bằng x bốn." },
          { html: R`<div class="step"><b class="n">4</b><span>$U\cap W$ = nghiệm của cả bốn phương trình:</span></div>$$\begin{cases}x_1=x_3\\ x_2=x_4\\ x_1=x_2\\ x_3=x_4\end{cases}$$`,
            say: "Bước bốn, ghép hệ. Vector thuộc giao khi thuộc cả U và W, tức thỏa đồng thời bốn phương trình: x một bằng x ba, x hai bằng x bốn, x một bằng x hai, x ba bằng x bốn. Đây là hệ thuần nhất bốn ẩn, bốn phương trình, ta giải nó." },
          { html: R`<div class="step"><b class="n">5</b><span>Giải: $x_2=x_1$, $x_3=x_1$, $x_4=x_2=x_1$</span></div><div class="box sum"><span class="lbl">Kết luận</span>$x=(t,t,t,t)$ ⇒ $U\cap W=L\big((1,1,1,1)\big)$, $\dim=1$.</div>`,
            say: "Bước năm. Từ phương trình thứ ba, x hai bằng x một. Từ phương trình thứ nhất, x ba bằng x một. Từ phương trình thứ hai, x bốn bằng x hai, cũng bằng x một. Vậy cả bốn tọa độ bằng nhau, vector có dạng t, t, t, t. Giao là các bội của một, một, một, một, số chiều bằng một." },
          { html: R`<div class="callout">Kiểm số chiều: bốn phương trình nhưng phụ thuộc nhau, hạng $=3$ ⇒ nghiệm có $\dim=4-3=1$ (Ch. II §3.5) ✔.<br>Khi đề cho <b>sẵn phương trình</b>: ghép hệ ngay, khỏi đổi sang hệ sinh.</div>`,
            say: "Kiểm lại số chiều: bốn phương trình này không độc lập, có một phương trình là hệ quả của ba cái kia, nên hạng của hệ bằng ba. Số chiều của không gian nghiệm bằng bốn trừ ba bằng một, đúng như các cách trước. Ưu điểm của cách ba: khi đề cho sẵn hai không gian bằng phương trình, em ghép hệ ngay mà không cần đổi sang hệ sinh." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — nhìn quan hệ giữa các vector", title: "$u_1+u_2=w_1+w_2$ (≈ 2 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 4</span>Cộng $u_1+u_2$ và cộng $w_1+w_2$. Em nhận ra điều gì?</div>`,
            say: "Cách bốn, nhìn quan hệ giữa các vector. Em hãy dừng video và thử làm theo cách này trước. Thầy gợi ý đơn giản: hãy cộng u một với u hai, rồi cộng w một với w hai, xem hai kết quả có liên hệ gì. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$u_1+u_2=(1,1,1,1)$ và $w_1+w_2=(1,1,1,1)$</span></div><div class="box sum"><span class="lbl">Phát hiện</span>$v=(1,1,1,1)=u_1+u_2=w_1+w_2$ ⇒ $v\in U$ và $v\in W$.</div>`,
            say: "Bước một. U một cộng u hai bằng một, không, một, không cộng không, một, không, một, được một, một, một, một. W một cộng w hai bằng một, một, không, không cộng không, không, một, một, cũng được một, một, một, một. Hai tổng bằng nhau! Vector v bằng một, một, một, một thuộc U vì là tổng hai vector của U, và thuộc W vì là tổng hai vector của W." },
          { html: R`<div class="step"><b class="n">2</b><span>$v\neq O$ nằm trong $U\cap W$ ⇒ $\dim(U\cap W)\ge1$ và tổng <b>không</b> trực tiếp</span></div>`,
            say: "Bước hai. Vector v khác vector không mà thuộc cả U lẫn W, nên giao có số chiều ít nhất là một, và tổng chắc chắn không trực tiếp. Chỉ với một phép cộng đơn giản, em đã biết đáp án cho câu hỏi tổng trực tiếp." },
          { html: R`<div class="step"><b class="n">3</b><span>$u_1+u_2-w_1-w_2=O$ ⇒ bốn vector PTTT ⇒ $\operatorname{rank}\le3$</span></div><p>$u_1,u_2,w_1$ ĐLTT: $\begin{vmatrix}1&0&1\\0&1&0\\1&1&0\end{vmatrix}=-1\neq0$ ⇒ $\operatorname{rank}\ge3$.</p>`,
            say: "Bước ba. Đẳng thức u một cộng u hai trừ w một trừ w hai bằng vector không là một quan hệ phụ thuộc, nên bốn vector phụ thuộc tuyến tính và hạng nhiều nhất là ba. Mặt khác, ba vector u một, u hai, w một có định thức các cột một, hai, ba bằng trừ một, khác không, nên độc lập, hạng ít nhất là ba. Vậy hạng đúng bằng ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$\dim(U+W)=3$ ⇒ $\dim(U\cap W)=2+2-3=1$ ⇒ $U\cap W=L(v)$, cơ sở $\{(1,1,1,1)\}$.</div>`,
            say: "Kết luận. Số chiều của tổng bằng ba, nên số chiều của giao bằng một. Vector v nằm trong giao, khác không, mà giao chỉ có một chiều, nên v là cơ sở của giao. Cách này chỉ mất khoảng hai phút, nhanh nhất, nhưng chỉ dùng được khi em nhìn ra quan hệ." }
        ]}
      ]},

      /* ================= TRỰC TIẾP ================= */
      { sec: "Kết luận — tổng có trực tiếp không?", title: "Hai tiêu chuẩn tương đương", scenes: [
        { title: "Tiêu chuẩn tổng trực tiếp", kind: "practice", steps: [
          { html: R`<div class="box thm"><span class="lbl">Tổng trực tiếp ⇔ ba điều kiện tương đương</span>(a) $U\cap W=\{O\}$ · (b) $\dim(U+W)=\dim U+\dim W$ · (c) hợp hai cơ sở là hệ ĐLTT.</div><div class="callout">Ví dụ: $U\cap W=L(v)\neq\{O\}$; $3\neq2+2$ ⇒ <b>không</b> trực tiếp.</div>`,
            say: "Phần kết luận về tổng trực tiếp. Có ba cách phát biểu tương đương. Một: giao chỉ gồm vector không. Hai: số chiều của tổng bằng số chiều của U cộng số chiều của W. Ba: hợp hai cơ sở là một hệ độc lập tuyến tính. Trong ví dụ, giao là đường thẳng sinh bởi một, một, một, một, khác vector không. Hơn nữa ba khác hai cộng hai. Vậy tổng không trực tiếp." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao không trực tiếp</span>Vector $v$ viết được <b>hai cách</b>: $v=(u_1+u_2)+O=O+(w_1+w_2)$ — một phần ở $U$, một phần ở $W$ — mất tính duy nhất.</div>`,
            say: "Hiểu theo cách khác: vector v có hai cách viết thành tổng của một phần tử của U và một phần tử của W. Cách thứ nhất là u một cộng u hai, cộng vector không của W. Cách thứ hai là vector không của U, cộng w một cộng w hai. Hai cách khác nhau, nên mất tính duy nhất, đúng là không trực tiếp." },
          { html: R`<div class="box ex"><span class="lbl">Để so sánh</span>$U'=L(e_1,e_2)$, $W'=L(e_3)$ trong $\mathbb R^3$: $\dim(U'+W')=3=2+1$ ⇒ <b>trực tiếp</b>, $U'\cap W'=\{O\}$.</div>`,
            say: "Để so sánh, thầy cho một ví dụ trực tiếp. Trong R ba, U phẩy là mặt phẳng sinh bởi e một, e hai và W phẩy là đường thẳng sinh bởi e ba. Tổng có số chiều ba, bằng hai cộng một, nên tổng trực tiếp và giao chỉ gồm vector không. Em thấy sự khác biệt: ở bài của ta số chiều của tổng bị hụt đi một so với hai cộng hai, chính là số chiều của giao." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh bốn cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Dùng khi</th></tr><tr><td>1 Gauss</td><td>III §3.1, §2.6</td><td>≈ 4 phút</td><td>cần $\dim(U+W)$</td></tr><tr><td>2 giải $au_1+bu_2=\dots$</td><td>III §3.1 · II §3.5</td><td>≈ 3 phút</td><td>cần cơ sở giao, cho hệ sinh</td></tr><tr><td>3 ghép phương trình</td><td>III §1.2 · II §3.5</td><td>≈ 3 phút</td><td>đề cho phương trình</td></tr><tr><td>4 nhìn quan hệ</td><td>III §2.2, §3.2</td><td>≈ 2 phút</td><td>vector có quan hệ đẹp</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh bốn cách. Cách một, khử Gauss, khoảng bốn phút, dùng khi cần số chiều của tổng. Cách hai, giải phương trình a u một cộng b u hai bằng c w một cộng d w hai, khoảng ba phút, dùng khi cần cơ sở của giao và đề cho hệ sinh. Cách ba, ghép phương trình, cũng khoảng ba phút, dùng khi đề cho sẵn phương trình. Cách bốn, nhìn quan hệ, khoảng hai phút, dùng khi các vector có quan hệ đẹp." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span>Thử <b>Cách 4</b> trước (nhìn tổng các vector, 30 giây). Trình bày chắc chắn: <b>Cách 1</b> cho $\dim(U+W)$ + <b>Cách 2</b> (hoặc 3) cho cơ sở của giao.</div>`,
            say: "Cách tối ưu khi thi. Em dành ba mươi giây nhìn xem các vector có quan hệ đẹp không, ví dụ tổng hai vector bằng tổng hai vector kia. Nếu có, em biết ngay vector chung. Còn khi viết bài, trình bày chắc chắn bằng cách một để có số chiều của tổng, cộng với cách hai, hoặc cách ba nếu đề cho phương trình, để có cơ sở của giao." },
          { html: R`<div class="callout">Quy tắc chung: <b>hỏi số chiều</b> ⇒ Gauss + công thức. <b>Hỏi cơ sở của giao</b> ⇒ hệ sinh: giải $\sum a_iu_i=\sum b_jw_j$; phương trình: ghép hệ. <b>Hỏi trực tiếp</b> ⇒ so $\dim(U+W)$ với $\dim U+\dim W$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Đề hỏi số chiều thì khử Gauss rồi dùng công thức, không cần tìm giao. Đề hỏi cơ sở của giao thì phụ thuộc cách cho: cho hệ sinh thì giải phương trình hai biểu thức bằng nhau, cho phương trình thì ghép hệ. Đề hỏi trực tiếp thì chỉ cần so số chiều của tổng với tổng hai số chiều, không cần tìm giao." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Cơ sở giao $v=(1,1,1,1)$: $v=u_1+u_2$ ✔ thuộc $U$ ($x_1=x_3$, $x_2=x_4$); $v=w_1+w_2$ ✔ thuộc $W$ ($x_1=x_2$, $x_3=x_4$).</div>`,
            say: "Mẹo thử lại trong mười giây. Lấy vector tìm được, một, một, một, một, kiểm nó thuộc cả hai không gian. Thuộc U vì bằng u một cộng u hai, hoặc vì x một bằng x ba và x hai bằng x bốn. Thuộc W vì bằng w một cộng w hai, hoặc vì x một bằng x hai và x ba bằng x bốn. Cả hai đều đúng, kết quả đáng tin." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Chặn số chiều trước khi tính</span>$\max(0,\ \dim U+\dim W-\dim V)\le\dim(U\cap W)\le\min(\dim U,\dim W)$. Ví dụ hai mặt phẳng trong $\mathbb R^3$: $2+2-3=1\Rightarrow$ giao luôn $\ge$ một đường thẳng.</div>`,
            say: "Mẹo nhìn nhanh về cận của số chiều giao. Số chiều của tổng không vượt quá số chiều của cả không gian, nên số chiều của giao ít nhất bằng số chiều của U cộng số chiều của W trừ số chiều không gian chứa. Và nhiều nhất bằng số nhỏ hơn trong hai số chiều. Ví dụ hai mặt phẳng trong R ba: hai cộng hai trừ ba bằng một, nên giao luôn chứa ít nhất một đường thẳng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Lấy giao hai <b>hệ sinh</b> $\{u_1,u_2\}\cap\{w_1,w_2\}=\varnothing$ rồi kết luận $U\cap W=\{O\}$ — <b>sai</b>.<br>• Nhầm $U+W$ với $U\cup W$ (hợp thường không là không gian con).<br>• Nghĩ giao “bằng rỗng” thì trực tiếp: giao luôn chứa $O$.</div>`,
            say: "Các bẫy hay gặp. Bẫy một, lấy giao của hai tập vector sinh, thấy rỗng, rồi kết luận giao hai không gian chỉ có vector không. Sai, vì giao không gian chứa cả những vector sinh ra từ tổ hợp, như một, một, một, một ở bài này. Bẫy hai, nhầm tổng với hợp. Bẫy ba, nghĩ giao bằng rỗng thì trực tiếp, nhưng giao hai không gian con luôn chứa vector không." },
          { html: R`<div class="box warn"><span class="lbl">Cơ sở của $U+W$</span>Không phải lúc nào cũng là hợp hai cơ sở: ở đây hợp có 4 vector nhưng $\dim(U+W)=3$ — phải bỏ phần phụ thuộc. Hợp hai cơ sở chỉ là cơ sở khi tổng <b>trực tiếp</b>.</div>`,
            say: "Một lưu ý cuối về cơ sở của tổng. Em đừng lấy hợp hai cơ sở làm cơ sở của tổng một cách máy móc. Ở bài này hợp có bốn vector nhưng số chiều của tổng chỉ bằng ba, nên phải bỏ đi một vector thừa. Hợp hai cơ sở chỉ là cơ sở của tổng khi tổng là trực tiếp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 13", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ</span>$\dim U=\dim W=2$; $\dim(U+W)=3$; $\dim(U\cap W)=1$, $U\cap W=L\big((1,1,1,1)\big)$; tổng <b>không</b> trực tiếp.</div>`,
            say: "Tóm tắt dạng mười ba. Với ví dụ mẫu: số chiều của U và của W đều bằng hai. Số chiều của tổng bằng ba. Số chiều của giao bằng một, giao là không gian sinh bởi vector một, một, một, một. Tổng không trực tiếp. Bốn cách cùng cho một kết quả." },
          { html: R`<div class="callout">🎯 Đề thi: ① hợp hai hệ sinh, Gauss ⇒ $\dim(U+W)$; ② công thức ⇒ $\dim(U\cap W)$; ③ hệ sinh: giải $\sum a_iu_i=\sum b_jw_j$ / phương trình: ghép hệ ⇒ cơ sở giao; ④ trực tiếp $\iff\dim(U+W)=\dim U+\dim W$. Trước hết nhìn xem có quan hệ như $u_1+u_2=w_1+w_2$ không.</div>`,
            say: "Chiến lược thi. Một, hợp hai hệ sinh và khử Gauss để lấy số chiều của tổng. Hai, dùng công thức số chiều để ra số chiều của giao. Ba, muốn cơ sở của giao thì giải phương trình hai biểu thức bằng nhau nếu cho hệ sinh, hoặc ghép phương trình nếu cho phương trình. Bốn, tổng trực tiếp khi số chiều của tổng bằng tổng hai số chiều. Và luôn nhìn trước xem có quan hệ đẹp không. Em nên làm lại bài này mà không xem video." }
        ]}
      ]}
    ]
  };
})();
