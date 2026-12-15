/* Video giải bài — Chương 3, lt6: Nhận xét trong lý thuyết — tr. 51 (đồng dư modulo W là quan hệ tương đương; phép toán trên V/W hợp cách) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/lt6"] = {
    id: "g-lt6", title: "Nhận xét lý thuyết tr. 51 — đồng dư modulo W là quan hệ tương đương và phép toán trên không gian thương hợp cách", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Nhận xét lý thuyết tr. 51</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $W$ là không gian con của $V$. Chứng minh:<br>a) quan hệ $x\equiv y\pmod W\iff x-y\in W$ là <b>quan hệ tương đương</b>;<br>b) nếu $[x]=[x']$, $[y]=[y']$ thì $[x+y]=[x'+y']$ và $[\alpha x]=[\alpha x']$ (phép toán trên $V/W$ <b>hợp cách</b>).</div>`,
            say: "Chào em. Đây là video của bài lý thuyết sáu, một nhận xét ở trang năm mươi mốt của giáo trình chương ba. Cho W là không gian con của V. Ý a: chứng minh quan hệ đồng dư modulo W, nghĩa là x đồng dư y khi x trừ y thuộc W, là một quan hệ tương đương. Ý b: nếu lớp của x bằng lớp của x phẩy, lớp của y bằng lớp của y phẩy, thì lớp của tổng và lớp của tích với số cũng bằng nhau." },
          { html: R`<div class="chips"><span class="chip c1">Giả thiết: $W$ là <b>không gian con</b> của $V$</span><span class="chip c2">a) phản xạ · đối xứng · bắc cầu</span><span class="chip c3">b) cộng và nhân số không phụ thuộc đại diện</span></div><div class="callout">Toàn bài chỉ dùng <b>một</b> dữ kiện: $W$ chứa $O$, đóng với phép cộng và phép nhân với số.</div>`,
            say: "Thầy gạch chân dữ kiện. Giả thiết duy nhất là W là không gian con của V. Ý a cần ba tính chất: phản xạ, đối xứng, bắc cầu. Ý b cần hai đẳng thức về lớp. Điều đáng chú ý là cả bài chỉ dùng đúng một tính chất của W: nó chứa vector không, đóng với phép cộng, đóng với phép nhân một số. Mỗi dòng chứng minh sẽ gọi tên tính chất nào được dùng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Một hướng, hai cách trình bày", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 14, phần “không gian thương” — Ch. III §3.4</span><span class="chip c2">Bài lý thuyết: <b>một hướng</b> chứng minh</span></div><div class="box warn"><span class="lbl">Dấu hiệu</span>“quan hệ tương đương”, “hợp cách”, “không phụ thuộc đại diện” ⇒ kiểm từ <b>tính chất của $W$</b>.</div>`,
            say: "Nhận diện. Bài này nằm trong dạng mười bốn, phần không gian thương, mục ba chấm bốn. Đây là bài lý thuyết nên chỉ có một hướng chứng minh. Các từ khóa quan hệ tương đương, hợp cách, không phụ thuộc vào đại diện, đều cho em một chiến lược chung: quy mọi thứ về tính chất của W, chứ không tính toán số." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: kiểm trực tiếp từ hiệu $x-y\in W$ — Ch. III §3.4 · Ch. 0 (quan hệ tương đương)</span><span class="chip c2">Cách 2: qua mô tả lớp $[x]=x+W$ — Ch. III §3.4</span></div>`,
            say: "Có hai cách trình bày cùng một hướng. Cách một: làm việc với hiệu, tức là viết x đồng dư y bằng điều kiện x trừ y thuộc W, và kiểm từng tính chất. Cách hai: làm việc với mô tả của lớp là x cộng W, tức tập mọi vector x cộng w với w thuộc W. Hai cách chứng minh cùng một điều, không phải hai phương pháp khác nhau." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ cho dễ hình dung</span>$V=\mathbb R^2$, $W=L((1,0))$ (trục hoành). Lớp $[(1,2)]$ = đường thẳng nằm ngang $y=2$. $[(1,2)]=[(5,2)]$ vì $(1,2)-(5,2)=(-4,0)\in W$.</div>`,
            say: "Một ví dụ cho dễ hình dung. Lấy V là mặt phẳng R hai, và W là trục hoành. Lớp của vector một, hai là cả đường thẳng nằm ngang có tung độ bằng hai. Vector năm, hai nằm trên cùng đường thẳng đó, và quả thật hiệu của hai vector là trừ bốn, không, thuộc trục hoành. Vậy hai vector là hai đại diện của cùng một lớp." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh các khái niệm", scenes: [
        { title: "Quan hệ tương đương, không gian con, lớp, hợp cách", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Quan hệ tương đương (Ch. 0, kiến thức nền)</span>$\sim$ trên tập $X$ là quan hệ <b>tương đương</b> nếu: phản xạ $x\sim x$; đối xứng $x\sim y\Rightarrow y\sim x$; bắc cầu $x\sim y,\ y\sim z\Rightarrow x\sim z$.</div>`,
            say: "Khái niệm thứ nhất, quan hệ tương đương, kiến thức nền từ chương không, giống như đồng dư modulo n trong tập các số nguyên. Một quan hệ trên tập X là quan hệ tương đương nếu có ba tính chất. Phản xạ: mọi x liên hệ với chính nó. Đối xứng: x liên hệ y thì y liên hệ x. Bắc cầu: x liên hệ y, y liên hệ z thì x liên hệ z." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.2 — không gian con</span>$W$ là không gian con của $V$: (1) $O\in W$; (2) $u,v\in W\Rightarrow u+v\in W$; (3) $u\in W,\ \alpha\in\mathbb R\Rightarrow\alpha u\in W$. Hệ quả: $-u=(-1)u\in W$.</div>`,
            say: "Khái niệm thứ hai, không gian con, chương ba mục một chấm hai. W là không gian con của V khi nó chứa vector không, đóng với phép cộng, và đóng với phép nhân một số. Hệ quả hay dùng: nếu u thuộc W thì vector đối của u, bằng trừ một nhân u, cũng thuộc W. Ba tính chất này sẽ lần lượt đóng vai trò chính trong chứng minh." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §3.4 — lớp tương đương</span>$[x]=x+W=\{x+w:\ w\in W\}$. Hai lớp hoặc <b>trùng</b> hoặc <b>rời nhau</b>; $[x]=[x']\iff x-x'\in W$.</div>`,
            say: "Khái niệm thứ ba, mục ba chấm bốn. Lớp của x là tập mọi vector có dạng x cộng w với w thuộc W. Với một quan hệ tương đương, hai lớp hoặc trùng nhau hoặc không có phần tử chung. Và lớp của x bằng lớp của x phẩy khi và chỉ khi x trừ x phẩy thuộc W. Tính chất hai lớp trùng hoặc rời là hệ quả của ý a, nên ý a phải làm trước." },
          { html: R`<div class="box warn"><span class="lbl">“Hợp cách” là gì?</span>Phép toán trên lớp được định nghĩa qua <b>đại diện</b>: $[x]+[y]:=[x+y]$. Muốn định nghĩa này hợp lệ, kết quả <b>không được phụ thuộc</b> việc chọn $x,y$ trong lớp. Ví dụ hỏng: $f([x])=x_1$ ở $\mathbb R^2/L((1,0))$: $[(1,2)]=[(5,2)]$ mà $1\neq5$.</div>`,
            say: "Khái niệm cuối cùng: hợp cách. Phép cộng lớp được định nghĩa bằng cách lấy một đại diện của mỗi lớp rồi cộng đại diện. Để định nghĩa này có nghĩa, kết quả không được phụ thuộc vào việc ta chọn đại diện nào. Ví dụ phản mặt: định nghĩa f của lớp x là tọa độ thứ nhất của x. Nhưng lớp của một, hai bằng lớp của năm, hai mà tọa độ thứ nhất là một và năm, khác nhau. Định nghĩa f hỏng, không hợp cách." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Kiểm trực tiếp từ “W là không gian con”", title: "Mỗi tính chất một dòng (≈ 4 phút)", scenes: [
        { title: "Ý a) Quan hệ tương đương", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Dùng $x\equiv y\iff x-y\in W$. Chứng minh phản xạ, đối xứng, bắc cầu; mỗi tính chất cần dùng tính chất nào của $W$?</div>`,
            say: "Cách một, ý a. Em hãy dừng video và thử làm theo cách này trước. Dùng định nghĩa x đồng dư y khi x trừ y thuộc W. Chứng minh lần lượt ba tính chất phản xạ, đối xứng, bắc cầu, và ở mỗi tính chất, hãy ghi rõ đã dùng tính chất nào của không gian con W. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Phản xạ:</b> $x-x=O\in W$ ⇒ $x\equiv x$.</span></div><div class="callout">Dùng: $W$ <b>chứa $O$</b>.</div>`,
            say: "Phản xạ. Với mọi vector x, hiệu x trừ x bằng vector không. Vì W là không gian con nên chứa vector không, suy ra x đồng dư x. Ở dòng này em dùng tính chất vector không thuộc W." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Đối xứng:</b> $x\equiv y$ ⇒ $x-y\in W$ ⇒ $y-x=(-1)(x-y)\in W$ ⇒ $y\equiv x$.</span></div><div class="callout">Dùng: $W$ <b>đóng với nhân số</b> (số $-1$).</div>`,
            say: "Đối xứng. Giả sử x đồng dư y, tức x trừ y thuộc W. Khi đó y trừ x bằng trừ một nhân x trừ y, là tích của số trừ một với một vector của W, nên vẫn thuộc W. Suy ra y đồng dư x. Ở dòng này em dùng tính chất W đóng với phép nhân với một số, ở đây là số trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span><b>Bắc cầu:</b> $x-y\in W$, $y-z\in W$ ⇒ $x-z=(x-y)+(y-z)\in W$ ⇒ $x\equiv z$.</span></div><div class="callout">Dùng: $W$ <b>đóng với phép cộng</b>.</div>`,
            say: "Bắc cầu. Giả sử x đồng dư y và y đồng dư z, tức x trừ y thuộc W và y trừ z thuộc W. Ta viết x trừ z bằng x trừ y cộng y trừ z, tổng của hai vector thuộc W, nên thuộc W vì W đóng với phép cộng. Vậy x đồng dư z. Ba tính chất lần lượt dùng ba tính chất của không gian con." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý a</span>Phản xạ ⇐ $O\in W$; đối xứng ⇐ đóng với nhân số; bắc cầu ⇐ đóng với cộng ⇒ $\equiv$ là quan hệ tương đương, và $V$ chia thành các lớp $[x]$.</div>`,
            say: "Kết luận ý a: quan hệ đồng dư modulo W là quan hệ tương đương, và nó chia V thành các lớp, mỗi lớp là một tập x cộng W. Em nên ghi một bảng nhỏ ở cuối bài: phản xạ nhờ vector không, đối xứng nhờ nhân số, bắc cầu nhờ phép cộng. Giáo viên chấm thích nhìn thấy bảng này vì nó cho thấy em hiểu vì sao." }
        ]},
        { title: "Ý b) Phép toán hợp cách", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Giả sử $[x]=[x']$, $[y]=[y']$, $\alpha\in\mathbb R$. Tính $(x+y)-(x'+y')$ và $\alpha x-\alpha x'$ theo $x-x'$, $y-y'$.</div>`,
            say: "Cách một, ý b. Em hãy dừng video và thử làm theo cách này trước. Giả sử lớp của x bằng lớp của x phẩy, lớp của y bằng lớp của y phẩy, và anpha là một số thực. Hãy biểu diễn hiệu x cộng y trừ x phẩy cộng y phẩy, và hiệu anpha x trừ anpha x phẩy, qua các hiệu x trừ x phẩy và y trừ y phẩy. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$[x]=[x']$, $[y]=[y']$ ⇒ $x-x'\in W$ và $y-y'\in W$.</span></div><div class="callout">Hai giả thiết này là toàn bộ dữ kiện được dùng.</div>`,
            say: "Bước một: lớp của x bằng lớp của x phẩy nghĩa là x trừ x phẩy thuộc W. Tương tự y trừ y phẩy thuộc W. Đây là hai giả thiết duy nhất, và ta dùng chúng ngay sau đây. Em nhớ luôn mở đầu bằng câu giả sử hai lớp bằng nhau, chính là dấu hiệu của bài hợp cách." },
          { html: R`$$(x+y)-(x'+y')=(x-x')+(y-y')\in W$$<div class="callout">Dùng: $W$ <b>đóng với phép cộng</b> ⇒ $[x+y]=[x'+y']$.</div>`,
            say: "Bước hai: hiệu của tổng x cộng y và tổng x phẩy cộng y phẩy bằng x trừ x phẩy cộng y trừ y phẩy, là tổng của hai vector thuộc W, nên thuộc W vì W đóng với phép cộng. Suy ra tổng x cộng y đồng dư tổng x phẩy cộng y phẩy, tức hai lớp của hai tổng bằng nhau." },
          { html: R`$$\alpha x-\alpha x'=\alpha(x-x')\in W$$<div class="callout">Dùng: $W$ <b>đóng với nhân số</b> ⇒ $[\alpha x]=[\alpha x']$.</div>`,
            say: "Bước ba: hiệu anpha x trừ anpha x phẩy bằng anpha nhân x trừ x phẩy, là tích của số anpha với một vector của W, nên thuộc W vì W đóng với phép nhân với số. Suy ra lớp của anpha x bằng lớp của anpha x phẩy. Hai đẳng thức của ý b đã xong." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận ý b</span>Kết quả của $[x]+[y]=[x+y]$ và $\alpha[x]=[\alpha x]$ <b>không phụ thuộc đại diện</b> ⇒ định nghĩa hợp cách ⇒ $V/W$ có phép toán xác định tốt.</div>`,
            say: "Kết luận ý b: phép cộng lớp và phép nhân lớp với một số không phụ thuộc cách chọn đại diện, nghĩa là các định nghĩa lớp của x cộng lớp của y bằng lớp của x cộng y, và anpha nhân lớp của x bằng lớp của anpha x, là hợp cách. Nhờ đó V chia W mới có phép toán xác định tốt, và mới nói được về không gian thương." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Qua mô tả lớp [x] = x + W", title: "Nhìn các lớp như tập hợp (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Dùng $[x]=x+W$: nếu $x'\in[x]$ thì $x'=x+w_1$ với $w_1\in W$. Tương tự $y'=y+w_2$. Chứng minh $x'+y'\in[x+y]$ và $\alpha x'\in[\alpha x]$.</div>`,
            say: "Cách hai, mô tả lớp như một tập hợp. Em hãy dừng video và thử làm theo cách này trước. Lớp của x là tập x cộng w với w thuộc W. Nên nếu x phẩy cùng lớp với x thì x phẩy bằng x cộng w một với w một thuộc W. Tương tự y phẩy bằng y cộng w hai. Hãy chứng minh x phẩy cộng y phẩy thuộc lớp của x cộng y, và anpha x phẩy thuộc lớp của anpha x. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$[x]=\{x+w:\ w\in W\}$; $[x]=[x']\iff x'\in x+W$.</span></div><div class="step"><b class="n">2</b><span>$x'=x+w_1$, $\ y'=y+w_2$ với $w_1,w_2\in W$.</span></div>`,
            say: "Bước một: lớp của x là tập mọi vector x cộng w, với w chạy khắp W, và hai lớp bằng nhau khi x phẩy thuộc x cộng W. Bước hai: từ giả thiết, tồn tại hai vector w một và w hai thuộc W sao cho x phẩy bằng x cộng w một, và y phẩy bằng y cộng w hai. Đó là cách đọc giả thiết bằng tập hợp thay vì bằng hiệu." },
          { html: R`$$x'+y'=(x+y)+(w_1+w_2),\qquad w_1+w_2\in W$$`,
            say: "Bước ba: cộng hai đẳng thức. x phẩy cộng y phẩy bằng x cộng y, cộng w một cộng w hai. Vì W đóng với phép cộng nên w một cộng w hai thuộc W. Vậy x phẩy cộng y phẩy có dạng x cộng y cộng một vector của W, tức nó thuộc lớp của x cộng y." },
          { html: R`$$\alpha x'=\alpha x+\alpha w_1,\qquad \alpha w_1\in W$$`,
            say: "Bước bốn: nhân đẳng thức x phẩy bằng x cộng w một với anpha. Ta được anpha x phẩy bằng anpha x cộng anpha w một. Vì W đóng với phép nhân với số nên anpha w một thuộc W, và anpha x phẩy thuộc lớp của anpha x. Cách làm song song hoàn toàn với phép cộng." },
          { html: R`<div class="callout">$x'+y'\in[x+y]$ và $\alpha x'\in[\alpha x]$; hai lớp có phần tử chung thì <b>trùng</b> (hệ quả của ý a) ⇒ $[x'+y']=[x+y]$, $[\alpha x']=[\alpha x]$.</div>`,
            say: "Bước năm: x phẩy cộng y phẩy thuộc lớp của x cộng y, vì vậy lớp của x phẩy cộng y phẩy có phần tử chung với lớp của x cộng y. Hai lớp có phần tử chung thì trùng nhau, đó là hệ quả của ý a, nên chúng bằng nhau. Tương tự với anpha x phẩy. Đây là chỗ em phải nhớ viện dẫn ý a, nếu quên thì chứng minh còn thiếu một bước." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả Cách 2</span>Cùng kết luận: phép toán trên $V/W$ hợp cách. Cách này “trực quan” hơn nhưng phải viện dẫn thêm “hai lớp có phần tử chung thì trùng”. ≈ 4 phút.</div>`,
            say: "Kết quả cách hai: cùng kết luận với cách một, phép toán trên V chia W hợp cách. Cách này trực quan hơn vì nhìn lớp như một tập hợp, nhưng em phải thêm một câu viện dẫn là hai lớp có phần tử chung thì trùng nhau, nên tốn khoảng bốn phút, bằng cách một về thời gian nhưng dễ sót ý hơn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Kiểm qua hiệu</td><td>Ch. III §3.4 · Ch. 0</td><td>≈ 4 phút</td><td>🏆 mặc định</td></tr><tr><td>2 Qua $x+W$</td><td>Ch. III §3.4</td><td>≈ 4 phút</td><td>muốn “nhìn” bằng tập hợp</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, kiểm qua hiệu, dùng kiến thức quan hệ tương đương và mục ba chấm bốn, khoảng bốn phút, ngắn gọn và an toàn. Cách hai, qua mô tả lớp x cộng W, cùng mục ba chấm bốn, khoảng bốn phút, hợp khi em quen nhìn lớp như một tập hợp. Hai cách mất thời gian gần như nhau." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> — mỗi tính chất một dòng, mỗi dòng viện dẫn <b>một</b> tính chất của $W$ (chứa $O$, đóng với nhân $-1$, đóng với cộng). Không cần viện dẫn thêm gì.</div>`,
            say: "Cho bài này, thầy khuyên cách một. Mỗi tính chất của quan hệ tương đương chỉ một dòng, và mỗi dòng viện dẫn đúng một tính chất của W: chứa vector không, đóng với nhân số trừ một, đóng với phép cộng. Cách một không đòi viện dẫn thêm định lý nào khác, nên ít rủi ro mất điểm nhất." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Bài “định nghĩa hợp cách / không phụ thuộc đại diện” ⇒ mở đầu bằng “giả sử $[x]=[x']$, $[y]=[y']$” ⇒ đổi sang <b>hiệu thuộc $W$</b> ⇒ tách hiệu thành tổng các hiệu quen thuộc.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Bài nói về hợp cách hay không phụ thuộc vào đại diện thì luôn mở đầu bằng câu giả sử các lớp bằng nhau. Sau đó đổi sang ngôn ngữ hiệu thuộc W. Cuối cùng tách hiệu cần chứng minh thành tổng hoặc bội của các hiệu đã biết thuộc W. Cùng một khuôn này dùng cho nhiều bài thương khác, ví dụ nhóm thương hay vành thương." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>“Hợp cách” = kết quả <b>không phụ thuộc đại diện</b>. Luôn mở đầu: giả sử $[x]=[x']$, $[y]=[y']$. Giống đồng dư modulo $n$ trong $\mathbb Z$ (Ch. 0): $a\equiv a'$, $b\equiv b'\Rightarrow a+b\equiv a'+b'$.</div>`,
            say: "Mẹo nhìn nhanh số một. Nhớ rằng hợp cách có nghĩa là kết quả không phụ thuộc đại diện, và luôn mở đầu bằng câu giả sử hai lớp bằng nhau. Em cũng có thể liên hệ với đồng dư modulo n trong tập số nguyên ở chương không: a đồng dư a phẩy, b đồng dư b phẩy thì a cộng b đồng dư a phẩy cộng b phẩy. Cấu trúc chứng minh hoàn toàn giống nhau." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây bằng số</span>$V=\mathbb R^2$, $W=L((1,0))$; $x=(1,2)$, $x'=(5,2)$, $y=(3,4)$, $y'=(0,4)$. $(x+y)-(x'+y')=(4,6)-(5,6)=(-1,0)\in W$ ✔; $2x-2x'=(2,4)-(10,4)=(-8,0)\in W$ ✔.</div>`,
            say: "Thử lại hai mươi giây bằng số. Lấy mặt phẳng R hai và W là trục hoành. Chọn x bằng một, hai; x phẩy bằng năm, hai; y bằng ba, bốn; y phẩy bằng không, bốn. Các hiệu x trừ x phẩy và y trừ y phẩy đều nằm trên trục hoành. Tổng x cộng y là bốn, sáu và tổng x phẩy cộng y phẩy là năm, sáu, hiệu là trừ một, không, thuộc trục hoành. Gấp đôi: hiệu là trừ tám, không, cũng thuộc W." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — $W$ chỉ là tập con</span>$V=\mathbb R$, $W=[0,1]$ (không phải không gian con): $x\equiv y\iff x-y\in[0,1]$ <b>không đối xứng</b>: $1-0=1\in W$ nhưng $0-1=-1\notin W$.</div>`,
            say: "Bẫy thứ nhất: quên rằng cần W là không gian con. Nếu W chỉ là tập con bất kỳ thì quan hệ có thể không còn là quan hệ tương đương. Ví dụ V bằng R, W bằng đoạn từ không đến một. Một trừ không bằng một thuộc W, nhưng không trừ một bằng trừ một không thuộc W, nên tính đối xứng sai. Vì vậy mỗi dòng chứng minh phải nói rõ dùng tính chất nào của W." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — thiếu “hai lớp trùng hoặc rời”</span>Ở Cách 2 chứng minh $x'+y'\in[x+y]$ chưa đủ: phải thêm “hai lớp có phần tử chung thì bằng nhau” (hệ quả ý a) để kết luận $[x'+y']=[x+y]$.<br><b>Bẫy 3</b>: chỉ chứng minh phép cộng, quên phép nhân với số.</div>`,
            say: "Bẫy thứ hai, ở cách hai: chứng minh x phẩy cộng y phẩy thuộc lớp của x cộng y thì chưa đủ. Em phải thêm câu hai lớp có phần tử chung thì bằng nhau, hệ quả của ý a, rồi mới kết luận hai lớp bằng nhau. Bẫy thứ ba: chỉ chứng minh phép cộng mà quên phép nhân với số. Đề yêu cầu cả hai, và mỗi phép một dòng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài lý thuyết 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>a) $x\equiv y\pmod W\iff x-y\in W$ là quan hệ tương đương: $O\in W$ (phản xạ), đóng với nhân $-1$ (đối xứng), đóng với cộng (bắc cầu).<br>b) $(x+y)-(x'+y')=(x-x')+(y-y')\in W$, $\ \alpha x-\alpha x'=\alpha(x-x')\in W$ ⇒ phép toán trên $V/W$ hợp cách.</div>`,
            say: "Tóm tắt bài lý thuyết sáu. Ý a: quan hệ đồng dư modulo W là quan hệ tương đương, nhờ ba tính chất của không gian con: chứa vector không cho phản xạ, đóng với nhân số trừ một cho đối xứng, đóng với phép cộng cho bắc cầu. Ý b: hiệu của các tổng và hiệu của các tích với số đều tách thành hiệu quen thuộc thuộc W, nên phép toán trên V chia W hợp cách." },
          { html: R`<div class="callout">🎯 Đề thi: “quan hệ tương đương” ⇒ <b>3 dòng</b>, mỗi dòng ghi tính chất của $W$ được dùng. “Hợp cách” ⇒ <b>giả sử cùng lớp ⇒ hiệu thuộc $W$ ⇒ tách hiệu</b>. Nhớ cả <b>phép nhân với số</b>.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Gặp quan hệ tương đương thì viết ba dòng, mỗi dòng ghi rõ dùng tính chất nào của W. Gặp hợp cách thì giả sử các lớp bằng nhau, đổi sang hiệu thuộc W, rồi tách hiệu cần chứng minh. Đừng quên phép nhân với số. Em hãy làm lại cả hai ý mà không xem video, rồi thử kiểm bằng ví dụ số trên trục hoành." }
        ]}
      ]}
    ]
  };
})();
