/* Video giải bài — Chương 3, x6: Bài bổ sung 6 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/x6"] = {
    id: "g-x6", title: "Bài bổ sung 6 — tìm tham số để vector thuộc không gian sinh và viết tổ hợp tuyến tính: Gauss, tích hỗn hợp hay phương trình mặt phẳng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 6</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm $m$ để $v=(1,m,3)$ thuộc $L(a_1,a_2)$ với $a_1=(1,1,1)$, $a_2=(1,2,3)$, và khi đó viết $v$ thành tổ hợp tuyến tính của $a_1,a_2$.</div>`,
            say: "Chào em. Đây là video giải bài bổ sung sáu, chương ba. Cho hai vector a một bằng một, một, một và a hai bằng một, hai, ba. Vector v bằng một, m, ba, trong đó m là một tham số. Đề yêu cầu hai việc: tìm m để v thuộc không gian sinh bởi a một và a hai, và khi đó viết v thành tổ hợp tuyến tính của a một và a hai." },
          { html: R`<div class="chips"><span class="chip c1">Tham số $m$ chỉ ở <b>một</b> tọa độ của $v$</span><span class="chip c2">2 việc: tìm $m$ + tìm hệ số</span><span class="chip c3">$a_1,a_2$ không chứa $m$</span></div><div class="callout">Quan sát then chốt: $m$ chỉ nằm ở tọa độ thứ hai của $v$. Hai tọa độ còn lại của $v$ là số cụ thể.</div>`,
            say: "Thầy gạch chân. Điểm then chốt của đề là tham số m chỉ nằm ở một chỗ: tọa độ thứ hai của vector v. Hai vector a một, a hai hoàn toàn là số cụ thể, và hai tọa độ còn lại của v cũng vậy. Quan sát này sẽ cho ta một cách giải rất nhanh. Đề có hai việc: tìm m, rồi tìm hệ số của tổ hợp tuyến tính. Ta giải bằng bốn cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 — biểu diễn tuyến tính", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 3: $x\in L(a_1,\dots,a_m)$?</span><span class="chip c2">Từ khóa: “thuộc $L(\dots)$”, “tổ hợp tuyến tính”</span><span class="chip c3">có <b>tham số</b></span></div><div class="callout">$v\in L(a_1,a_2)\iff v=\alpha a_1+\beta a_2$ với một cặp $(\alpha,\beta)$ nào đó $\iff$ hệ có nghiệm.</div>`,
            say: "Nhận diện. Bài thuộc dạng ba của chương ba: một vector có là tổ hợp tuyến tính của các vector cho trước hay không. Từ khóa là thuộc L, và viết thành tổ hợp tuyến tính. Ở đây có thêm một tham số m. Theo định nghĩa, v thuộc L của a một, a hai khi và chỉ khi tồn tại alpha, beta với v bằng alpha a một cộng beta a hai, tức là một hệ phương trình có nghiệm." },
          { html: R`<div class="step"><b class="n">1</b><span>Viết $x=\alpha_1a_1+\cdots+\alpha_ma_m$, so sánh từng tọa độ ⇒ hệ ẩn $\alpha_i$.</span></div><div class="step"><b class="n">2</b><span>Ma trận mở rộng $(a_1\cdots a_m\mid x)$, $a_i$ là <b>cột</b>; khử Gauss.</span></div><div class="step"><b class="n">3</b><span>Hệ có nghiệm ⇔ $x\in L$; nghiệm là các hệ số.</span></div>`,
            say: "Ba bước chung của dạng ba theo giáo trình. Bước một, viết x bằng alpha một a một cộng đến alpha m a m, so sánh từng tọa độ để được hệ phương trình với các ẩn alpha. Bước hai, lập ma trận mở rộng với các vector a là cột, rồi khử Gauss ở chương hai. Bước ba, hệ có nghiệm khi và chỉ khi x thuộc L, và nghiệm chính là các hệ số cần tìm." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ma trận mở rộng + Gauss — Ch. II §3.6 · Ch. III §2.1</span></div><div class="chips"><span class="chip c2">Cách 2: tích hỗn hợp — Ch. I §3.6–3.7 · Ch. V §1.5</span></div><div class="chips"><span class="chip c3">Cách 3: dùng tọa độ không chứa $m$ — Ch. III §2.1</span></div><div class="chips"><span class="chip c4">Cách 4: phương trình mặt phẳng — Ch. I §4.2 · Ch. III §2.4</span></div>`,
            say: "Có bốn cách. Cách một, ma trận mở rộng và khử Gauss, chương hai mục ba chấm sáu, kết hợp chương ba mục hai chấm một. Cách hai, tích hỗn hợp, liên chương một mục ba chấm sáu và ba chấm bảy, và chương năm. Cách ba, dùng các tọa độ không chứa m để tìm hệ số trước. Cách bốn, lập phương trình của mặt phẳng sinh bởi a một, a hai, liên chương một mục bốn chấm hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Tổ hợp tuyến tính, Kronecker–Capelli, tích hỗn hợp, mặt phẳng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.1 — tổ hợp tuyến tính</span>$v\in L(a_1,a_2)\iff$ hệ $\alpha a_1+\beta a_2=v$ có nghiệm. Trong $K^n$: $a_i$ xếp <b>cột</b> trong $(a_1\ a_2\mid v)$.</div><div class="callout">Nếu $a_1,a_2$ ĐLTT thì hệ số $(\alpha,\beta)$ là <b>duy nhất</b>.</div>`,
            say: "Lý thuyết. Một, chương ba mục hai chấm một. Vector v thuộc L của a một, a hai khi và chỉ khi hệ phương trình alpha a một cộng beta a hai bằng v có nghiệm. Trong K n ta lập ma trận mở rộng với a một, a hai là các cột. Nếu a một, a hai độc lập tuyến tính thì hệ số alpha, beta, nếu có, là duy nhất, theo định nghĩa của tọa độ ở mục hai chấm năm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 — Kronecker–Capelli</span>$Ax=b$ có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A\mid b)$. Sau khi khử, nếu có dòng $(0\ 0\mid c)$ với $c\neq0$ thì <b>vô nghiệm</b>; dòng $(0\ 0\mid0)$ thì bỏ được.</div>`,
            say: "Hai, chương hai mục ba chấm sáu, định lý Kronecker–Capelli. Hệ A x bằng b có nghiệm khi và chỉ khi hạng của A bằng hạng của ma trận mở rộng. Trên thực hành: sau khi khử Gauss, nếu xuất hiện dòng không, không, c với c khác không thì hệ vô nghiệm. Nếu dòng đó là không, không, không thì ta bỏ nó đi. Với tham số m, ta cho c bằng không để hệ có nghiệm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6–3.7 — tích hữu hướng, hỗn hợp</span>$u\times v\neq O\iff u,v$ không song song. $u,v,w$ <b>đồng phẳng</b> $\iff(u,v,w)=\langle u\times v,\ w\rangle=0$.<br>Với $u,v$ không song song: $w\in L(u,v)\iff(u,v,w)=0$.</div>`,
            say: "Ba, chương một, mục ba chấm sáu và ba chấm bảy. Tích hữu hướng u nhân v khác vector không khi và chỉ khi u và v không song song. Ba vector u, v, w đồng phẳng khi và chỉ khi tích hỗn hợp của chúng bằng không, tức là tích hữu hướng của u và v nhân vô hướng với w bằng không. Vậy nếu u, v không song song thì w thuộc L của u, v khi và chỉ khi tích hỗn hợp bằng không. Chương năm cho cùng điều bằng định thức." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 — phương trình mặt phẳng</span>Mặt phẳng qua gốc $O$ có hai vector chỉ phương $u,v$ có vector pháp $\vec n=u\times v=(A,B,C)$ và phương trình $Ax+By+Cz=0$.</div><div class="callout">$L(a_1,a_2)$ ($a_1,a_2$ không song song) chính là <b>mặt phẳng qua $O$</b> (Ch. III §1.3, mẹo nhớ). Hai không gian con cùng số chiều, cái này chứa cái kia ⇒ bằng nhau (Mệnh đề 2.4 v).</div>`,
            say: "Bốn, chương một mục bốn chấm hai. Mặt phẳng đi qua gốc, có hai vector chỉ phương u và v, thì có vector pháp tuyến là tích hữu hướng u nhân v, bằng A, B, C, và phương trình A x cộng B y cộng C z bằng không. Mà không gian sinh bởi hai vector không song song chính là mặt phẳng đi qua gốc. Còn nếu hai không gian con có cùng số chiều và cái này chứa trong cái kia thì chúng bằng nhau, theo mệnh đề hai chấm bốn phần năm." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ma trận mở rộng, Gauss", title: "Điều kiện có nghiệm từ dòng cuối (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 1</span>Lập $(a_1\ a_2\mid v)$, khử Gauss. Dòng cuối phải bằng $(0\ 0\mid0)$ thì hệ mới có nghiệm. Từ đó tìm $m$ và hệ số.</div>`,
            say: "Cách một, ma trận mở rộng và khử Gauss. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận mở rộng ba dòng ba cột, với a một, a hai là hai cột đầu và v là cột cuối. Khử Gauss, chú ý dòng cuối: để hệ có nghiệm thì dòng cuối phải bằng không, không, không. Từ đó tìm m, rồi giải ra hai hệ số. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận mở rộng, $a_i$ xếp <b>cột</b>:</span></div>$$\left(\begin{array}{rr|r}1&1&1\\1&2&m\\1&3&3\end{array}\right)$$`,
            say: "Bước một. Cột một là a một: một, một, một. Cột hai là a hai: một, hai, ba. Cột cuối là v: một, m, ba. Em nhớ các vector xếp thành cột, không phải dòng. Tham số m nằm ở dòng hai của cột cuối, và ta sẽ mang nó theo trong các phép khử." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-D_1$:</span></div>$$D_2:\ (0,\ 1\mid m-1)$$`,
            say: "Bước hai, khử cột một dưới trụ. Dòng hai trừ dòng một: một trừ một bằng không, hai trừ một bằng một, và vế phải m trừ một. Dòng hai mới là không, một, rồi m trừ một. Tham số m vẫn còn nằm ở vế phải." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3-D_1$:</span></div>$$D_3:\ (0,\ 2\mid2)$$`,
            say: "Bước ba. Dòng ba trừ dòng một: một trừ một bằng không, ba trừ một bằng hai, và vế phải ba trừ một bằng hai. Dòng ba mới là không, hai, rồi hai. Dòng này không chứa m, em để ý để lát nữa dùng." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3-2D_2$:</span></div>$$\left(\begin{array}{rr|r}1&1&1\\0&1&m-1\\0&0&4-2m\end{array}\right)$$`,
            say: "Bước bốn. Dòng ba trừ hai lần dòng hai: không, hai trừ hai bằng không, và vế phải hai trừ hai nhân m trừ một, bằng hai trừ hai m cộng hai, bằng bốn trừ hai m. Dòng cuối là không, không, rồi bốn trừ hai m." },
          { html: R`<div class="step"><b class="n">5</b><span>Có nghiệm $\iff$ dòng cuối $(0\ 0\mid4-2m)$ là dòng 0:</span></div>$$4-2m=0\ \Rightarrow\ m=2$$<p>Nếu $m\neq2$: $\operatorname{rank}A=2\lt\operatorname{rank}(A\mid v)=3$ ⇒ vô nghiệm ⇒ $v\notin L$.</p>`,
            say: "Bước năm, điều kiện có nghiệm. Theo Kronecker–Capelli, hệ có nghiệm khi hạng ma trận hệ số bằng hạng ma trận mở rộng. Ở đây hạng ma trận hệ số là hai, nên dòng cuối phải bằng không, tức bốn trừ hai m bằng không, suy ra m bằng hai. Nếu m khác hai thì dòng cuối là không, không, rồi một số khác không, hệ vô nghiệm, và v không thuộc L." },
          { html: R`<div class="step"><b class="n">6</b><span>Với $m=2$: dòng 2 cho $\beta$, dòng 1 cho $\alpha$:</span></div>$$\beta=m-1=1,\qquad\alpha=1-\beta=0$$`,
            say: "Bước sáu, tìm hệ số với m bằng hai. Dòng hai cho beta bằng m trừ một, bằng hai trừ một, bằng một. Dòng một cho alpha cộng beta bằng một, nên alpha bằng một trừ một, bằng không. Hệ có đúng một nghiệm, alpha bằng không, beta bằng một." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$m=2$ và $v=(1,2,3)=0\cdot a_1+1\cdot a_2=a_2$.</div><div class="callout">Thử lại: $a_2=(1,2,3)$ chính là $v$ khi $m=2$ ✔.</div>`,
            say: "Kết luận. Với m bằng hai thì v bằng một, hai, ba, và v bằng không nhân a một cộng một nhân a hai, tức v chính là a hai. Thử lại bằng mắt: a hai là một, hai, ba, đúng bằng v khi m bằng hai. Cách một mất khoảng ba phút, kết quả chắc chắn, nhưng phải dựng cả ma trận mở rộng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tích hỗn hợp", title: "Liên chương I: $v$ đồng phẳng với $a_1,a_2$ (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Tính $a_1\times a_2$. Nếu khác $O$, dùng $(a_1\times a_2)\cdot v=0$ để tìm $m$. Hệ số tìm thêm sau.</div>`,
            say: "Cách hai, tích hỗn hợp. Em hãy dừng video và thử làm theo cách này trước. Tính tích hữu hướng của a một và a hai. Nếu nó khác vector không thì a một, a hai không song song. Khi đó v thuộc L của a một, a hai khi và chỉ khi tích hữu hướng ấy nhân vô hướng với v bằng không. Giải ra m. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Tích hữu hướng $a_1\times a_2$:</span></div>$$a_1\times a_2=(1\cdot3-1\cdot2,\ 1\cdot1-1\cdot3,\ 1\cdot2-1\cdot1)=(1,-2,1)$$`,
            say: "Bước một. Dùng công thức chéo với a một bằng một, một, một và a hai bằng một, hai, ba. Thành phần thứ nhất: tọa độ hai của a một nhân tọa độ ba của a hai, trừ tọa độ ba của a một nhân tọa độ hai của a hai, tức một nhân ba trừ một nhân hai, bằng một. Thành phần thứ hai: một nhân một trừ một nhân ba, bằng trừ hai. Thành phần thứ ba: một nhân hai trừ một nhân một, bằng một." },
          { html: R`<div class="step"><b class="n">2</b><span>$a_1\times a_2\neq O$ ⇒ $a_1,a_2$ không song song ⇒ ĐLTT, $L(a_1,a_2)$ là mặt phẳng.</span></div>`,
            say: "Bước hai. Tích hữu hướng là một, trừ hai, một, khác vector không, nên a một và a hai không song song, tức là độc lập tuyến tính. Bước kiểm tra này quan trọng: nếu hai vector song song thì tích hỗn hợp luôn bằng không và điều kiện đồng phẳng không còn nói lên điều gì." },
          { html: R`<div class="step"><b class="n">3</b><span>$v\in L(a_1,a_2)\iff(a_1,a_2,v)=\langle a_1\times a_2,v\rangle=0$:</span></div>$$(1,-2,1)\cdot(1,m,3)=1-2m+3=4-2m$$`,
            say: "Bước ba. Điều kiện đồng phẳng: tích vô hướng của một, trừ hai, một với một, m, ba bằng không. Tính: một nhân một bằng một; trừ hai nhân m bằng trừ hai m; một nhân ba bằng ba. Tổng bằng một trừ hai m cộng ba, tức bốn trừ hai m." },
          { html: R`<div class="step"><b class="n">4</b><span>$4-2m=0$:</span></div>$$m=2$$`,
            say: "Bước bốn. Cho bốn trừ hai m bằng không, chuyển vế được hai m bằng bốn, suy ra m bằng hai. Kết quả này trùng với cách một. Chỉ mất khoảng một phút cho việc tìm m, ít hơn nhiều so với dựng cả ma trận mở rộng." },
          { html: R`<div class="step"><b class="n">5</b><span>Hệ số: tích hỗn hợp <b>không</b> cho hệ số. Với $m=2$, $v=(1,2,3)=a_2$:</span></div><div class="box sum"><span class="lbl">Kết quả</span>$m=2$, $v=0\cdot a_1+1\cdot a_2$ (hệ số duy nhất vì $a_1,a_2$ ĐLTT).</div>`,
            say: "Bước năm, tìm hệ số. Tích hỗn hợp chỉ trả lời có hay không, không cho hệ số. Nhưng với m bằng hai thì v bằng một, hai, ba, đúng bằng a hai, nên v bằng không nhân a một cộng một nhân a hai. Vì a một, a hai độc lập tuyến tính nên hệ số này là duy nhất. Tổng cộng cách hai mất khoảng hai phút, nhanh hơn cách một nhưng cần thêm bước nhìn ra v bằng a hai." },
          { html: R`<div class="callout"><b>Lưu ý:</b> dùng $\det(a_1,a_2,v)=0$ (Ch. V §1.5) cũng được, cùng kết quả $4-2m$. Nhưng tích hữu hướng $(1,-2,1)$ còn dùng lại ở Cách 4.</div>`,
            say: "Một lưu ý. Em cũng có thể dùng định thức ba nhân ba của ba vector a một, a hai, v, theo chương năm mục một chấm năm, và cũng ra bốn trừ hai m. Nhưng tích hữu hướng còn cho thêm một thứ quý: vector một, trừ hai, một chính là hệ số của phương trình mặt phẳng ở cách bốn. Em nhớ giữ lại kết quả này." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tọa độ không chứa m", title: "Giải bằng hai tọa độ rồi thay vào tọa độ có $m$ (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 3</span>Viết $v=\alpha a_1+\beta a_2$ theo từng tọa độ. Hai phương trình <b>không chứa $m$</b> cho $\alpha,\beta$; phương trình còn lại cho $m$.</div>`,
            say: "Cách ba, dùng các tọa độ không chứa m. Em hãy dừng video và thử làm theo cách này trước. Viết v bằng alpha a một cộng beta a hai, theo từng tọa độ để có ba phương trình. Có hai phương trình không chứa m: giải chúng để tìm alpha và beta. Rồi thay vào phương trình còn lại để tìm m. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$v=\alpha a_1+\beta a_2$ theo từng tọa độ:</span></div>$$\begin{cases}\alpha+\beta=1&(\text{tọa độ }1)\\\alpha+2\beta=m&(\text{tọa độ }2)\\\alpha+3\beta=3&(\text{tọa độ }3)\end{cases}$$`,
            say: "Bước một. Tọa độ thứ nhất: alpha nhân một cộng beta nhân một bằng một. Tọa độ thứ hai: alpha cộng hai beta bằng m. Tọa độ thứ ba: alpha cộng ba beta bằng ba. Phương trình thứ hai là phương trình duy nhất chứa m." },
          { html: R`<div class="step"><b class="n">2</b><span>Trừ tọa độ 3 cho tọa độ 1:</span></div>$$(\alpha+3\beta)-(\alpha+\beta)=3-1\ \Rightarrow\ 2\beta=2\ \Rightarrow\ \beta=1$$`,
            say: "Bước hai. Lấy phương trình thứ ba trừ phương trình thứ nhất: alpha trừ alpha bằng không, ba beta trừ beta bằng hai beta, và vế phải ba trừ một bằng hai. Vậy hai beta bằng hai, suy ra beta bằng một." },
          { html: R`<div class="step"><b class="n">3</b><span>Thế vào tọa độ 1:</span></div>$$\alpha=1-\beta=0$$`,
            say: "Bước ba. Thế beta bằng một vào phương trình thứ nhất, phương trình tọa độ một: alpha cộng một bằng một, suy ra alpha bằng một trừ một, bằng không. Đến đây ta đã có cả hai hệ số mà chưa dùng đến m." },
          { html: R`<div class="step"><b class="n">4</b><span>Thế vào tọa độ 2 (có $m$):</span></div>$$m=\alpha+2\beta=0+2\cdot1=2$$`,
            say: "Bước bốn. Bây giờ mới dùng phương trình thứ hai, phương trình có m. Thế alpha bằng không, beta bằng một vào: m bằng không cộng hai nhân một, bằng hai. Vậy m bằng hai, trùng với hai cách trước." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$m=2$, $v=0\cdot a_1+1\cdot a_2$.</div><div class="callout"><b>Vì sao đúng?</b> $a_1,a_2$ ĐLTT ⇒ nếu $v\in L$ thì hệ số duy nhất nên <b>phải</b> thỏa hai phương trình đầu, tức $(\alpha,\beta)=(0,1)$. Hệ số này thỏa phương trình thứ hai $\iff m=2$.</div>`,
            say: "Kết luận, và vì sao lập luận này đúng. Hai vector a một, a hai độc lập tuyến tính, nên nếu v thuộc L thì hệ số là duy nhất. Hệ số ấy bắt buộc thỏa hai phương trình không chứa m, nên chỉ có thể là alpha bằng không, beta bằng một. Cặp số này thỏa phương trình thứ hai khi và chỉ khi m bằng hai. Vậy m bằng hai, và v bằng không nhân a một cộng một nhân a hai. Chỉ khoảng một phút, và ra luôn cả m lẫn hệ số." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Phương trình mặt phẳng", title: "Liên chương I: $L(a_1,a_2)$ là mặt phẳng $x-2y+z=0$ (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 4</span>$L(a_1,a_2)$ là mặt phẳng qua gốc. Viết phương trình của nó (vector pháp là $a_1\times a_2$), rồi thay $v=(1,m,3)$ vào.</div>`,
            say: "Cách bốn, phương trình mặt phẳng. Em hãy dừng video và thử làm theo cách này trước. Không gian sinh bởi a một, a hai là một mặt phẳng đi qua gốc. Lập phương trình mặt phẳng đó, với vector pháp tuyến là tích hữu hướng của a một và a hai. Rồi thay tọa độ của v vào phương trình. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$a_1,a_2$ không song song ⇒ $L(a_1,a_2)$ là mặt phẳng qua $O$ (Ch. III §1.3).</span></div><div class="step"><b class="n">2</b><span>Vector pháp: $\vec n=a_1\times a_2=(1,-2,1)$ (đã tính ở Cách 2).</span></div>`,
            say: "Bước một. Hai vector a một, a hai không song song, nên không gian sinh của chúng là mặt phẳng đi qua gốc tọa độ. Bước hai. Vector pháp tuyến của mặt phẳng là tích hữu hướng của a một và a hai, đã tính ở cách hai, bằng một, trừ hai, một." },
          { html: R`<div class="step"><b class="n">3</b><span>Phương trình tổng quát (Ch. I §4.2), qua $O$ nên không có hằng số:</span></div>$$x-2y+z=0$$`,
            say: "Bước ba. Mặt phẳng đi qua gốc với vector pháp một, trừ hai, một có phương trình x trừ hai y cộng z bằng không. Vì mặt phẳng đi qua gốc nên không có hạng tử hằng." },
          { html: R`<div class="step"><b class="n">4</b><span>Thử $a_1,a_2$ thuộc mặt phẳng:</span></div>$$a_1:\ 1-2+1=0\ ✔,\qquad a_2:\ 1-4+3=0\ ✔$$`,
            say: "Bước bốn, thử lại phương trình. Thay a một bằng một, một, một: một trừ hai cộng một bằng không, đúng. Thay a hai bằng một, hai, ba: một trừ bốn cộng ba bằng không, đúng. Vậy cả hai vector thuộc mặt phẳng vừa lập." },
          { html: R`<div class="step"><b class="n">5</b><span>$v=(1,m,3)$ thuộc mặt phẳng:</span></div>$$1-2m+3=0\ \Rightarrow\ m=2$$`,
            say: "Bước năm. Thay v bằng một, m, ba vào phương trình: một trừ hai m cộng ba bằng không. Suy ra m bằng hai. Trong ba dòng, đây là dòng ngắn nhất, nhưng nó giống hệt bước tính tích hỗn hợp ở cách hai." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$m=2$, $v=(1,2,3)=a_2$ ⇒ $v=0\cdot a_1+1\cdot a_2$.</div>`,
            say: "Bước sáu. Với m bằng hai, v bằng một, hai, ba, trùng a hai, nên v bằng không nhân a một cộng một nhân a hai. Cách này mất khoảng ba mươi giây khi em đã quen." },
          { html: R`<div class="callout"><b>Cách lập phương trình không cần tích hữu hướng:</b> tọa độ của $a_1$ ($1,1,1$) và $a_2$ ($1,2,3$) đều là <b>cấp số cộng</b>, tức $x+z=2y$. Tập $W=\{x+z=2y\}$ là không gian con 2 chiều chứa $L(a_1,a_2)$ ⇒ $W=L(a_1,a_2)$ (Mệnh đề 2.4 v). Với $v$: $1+3=2m\Rightarrow m=2$.</div>`,
            say: "Và một cách lập phương trình khác không cần tích hữu hướng. Để ý tọa độ của a một là một, một, một, và của a hai là một, hai, ba, đều lập thành cấp số cộng, tức là x cộng z bằng hai y. Tập các vector thỏa điều kiện đó là một không gian con hai chiều chứa cả a một và a hai. Hai không gian cùng chiều hai và cái này chứa cái kia nên bằng nhau. Với v: một cộng ba bằng hai m, suy ra m bằng hai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh bốn cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Cho gì</th></tr><tr><td>1 Gauss</td><td>II §3.6<br>III §2.1</td><td>≈ 3 phút</td><td>$m$ và hệ số</td></tr><tr><td>2 Tích hỗn hợp</td><td>I §3.6–3.7<br>V §1.5</td><td>≈ 2 phút</td><td>chỉ $m$</td></tr><tr><td>3 Tọa độ không chứa $m$</td><td>III §2.1</td><td>≈ 1 phút</td><td>$m$ và hệ số</td></tr><tr><td>4 Mặt phẳng</td><td>I §4.2<br>III §2.4</td><td>≈ 30 giây</td><td>chỉ $m$</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh bốn cách. Cách một, Gauss, khoảng ba phút, cho cả m lẫn hệ số. Cách hai, tích hỗn hợp, khoảng hai phút, chỉ cho m. Cách ba, dùng các tọa độ không chứa m, khoảng một phút, cho cả m lẫn hệ số. Cách bốn, phương trình mặt phẳng, khoảng ba mươi giây, chỉ cho m. Cả bốn cùng ra m bằng hai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 3</b>: tham số $m$ chỉ ở <b>một</b> tọa độ ⇒ giải bằng các tọa độ còn lại rồi thay vào — một phút, ra cả $m$ lẫn hệ số. Cách 1 là cách trình bày chuẩn khi $m$ rải ở nhiều chỗ. Cách 4 để <b>thử lại</b> $m$ trong 30 giây.</div>`,
            say: "Cách tối ưu khi thi. Em chọn cách ba: tham số m chỉ nằm ở một tọa độ, nên giải bằng các tọa độ còn lại để có hệ số, rồi thay vào tọa độ có m. Chỉ khoảng một phút mà ra cả m lẫn hệ số, đúng hai yêu cầu của đề. Nếu tham số rải ở nhiều chỗ thì dùng cách một, trình bày chuẩn. Cách bốn thì em dùng để thử lại giá trị m, chỉ mất ba mươi giây." },
          { html: R`<div class="callout"><b>Quy tắc chung:</b> đề hỏi cả <b>$m$ và hệ số</b> ⇒ Cách 3 hoặc Cách 1 (cho hệ số). Chỉ hỏi <b>$m$ để $v\in L$</b> với $L$ là mặt phẳng trong $\mathbb R^3$ ⇒ tích hỗn hợp / phương trình mặt phẳng. Từ 3 vector trở lên hay $K^n$ với $n\ge4$ ⇒ Gauss (Cách 1), vì tích hỗn hợp chỉ có trong $\mathbb R^3$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Nếu đề hỏi cả tham số lẫn hệ số, dùng cách ba khi tham số chỉ ở một chỗ, còn không thì dùng cách một. Nếu đề chỉ hỏi tham số để v thuộc mặt phẳng trong R ba, tích hỗn hợp hoặc phương trình mặt phẳng rất nhanh. Còn khi có từ ba vector trở lên, hoặc không gian có số chiều từ bốn trở lên, thì chỉ còn cách một là dùng được, vì tích hỗn hợp chỉ có trong R ba." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 1: nhìn $v$ khi đã biết $m$</span>Với $m=2$: $v=(1,2,3)=a_2$. Đáp số hệ số $(0,1)$ thử trong 5 giây, không cần tính.</div><div class="box sum"><span class="lbl">⚡ Mẹo 2: cấp số cộng</span>$a_1,a_2$ có tọa độ là cấp số cộng ⇒ $v$ thuộc $L$ khi tọa độ của $v$ cũng vậy: $(1,m,3)$ cấp số cộng $\iff m=\frac{1+3}2=2$.</div>`,
            say: "Mẹo một. Khi đã biết m bằng hai, em nhìn vector v bằng một, hai, ba và nhận ra ngay nó trùng a hai. Vậy hệ số là không và một, thử trong năm giây. Mẹo hai, để ý các tọa độ của a một và a hai đều lập thành cấp số cộng. Vậy v thuộc L khi tọa độ của v cũng lập thành cấp số cộng, tức là m bằng trung bình của một và ba, bằng hai. Em nhìn ra đáp số ngay mà không cần tính." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Vector $a_1\times a_2=(1,-2,1)$</span>Chính là hệ số của phương trình $x-2y+z=0$: một phép tính cho cả Cách 2 lẫn Cách 4. Tích vô hướng $(1,-2,1)\cdot v$ chỉ cho <b>có/không</b>, không cho hệ số.</div>`,
            say: "Mẹo ba. Vector một, trừ hai, một, là tích hữu hướng của a một và a hai, đồng thời là bộ hệ số của phương trình mặt phẳng x trừ hai y cộng z bằng không. Một phép tính dùng được cho cả cách hai lẫn cách bốn. Nhưng em nhớ rằng tích vô hướng này chỉ trả lời có hay không, tức là chỉ cho m, chứ không cho hệ số của tổ hợp tuyến tính." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Xếp $a_1,a_2$ thành <b>dòng</b> rồi khử — không đọc được hệ số $\alpha,\beta$. Phải xếp <b>cột</b>.<br>• Quên kiểm $a_1\times a_2\neq O$ trước khi dùng tích hỗn hợp.<br>• Chỉ trả lời “$m=2$” mà <b>quên viết tổ hợp</b> $v=0\cdot a_1+1\cdot a_2$ (đề yêu cầu cả hai).</div>`,
            say: "Các bẫy hay gặp. Một, xếp a một, a hai thành dòng rồi khử Gauss. Khi đó em không đọc được hệ số alpha, beta nữa, vì các hệ số tổ hợp nằm ở cột. Phải xếp các vector thành cột. Hai, dùng tích hỗn hợp mà quên kiểm tra a một, a hai không song song; nếu hai vector song song thì tích hỗn hợp luôn bằng không và điều kiện vô nghĩa. Ba, chỉ ghi m bằng hai mà quên viết tổ hợp tuyến tính, trong khi đề yêu cầu cả hai việc." },
          { html: R`<div class="box warn"><span class="lbl">Hệ số bằng 0 vẫn là hệ số</span>$v=0\cdot a_1+1\cdot a_2$ là biểu diễn <b>hợp lệ</b> (đừng nghi ngờ vì có hệ số 0). Nếu $m\neq2$ thì $v\notin L(a_1,a_2)$ — không tồn tại biểu diễn nào.</div>`,
            say: "Một lưu ý cuối. Hệ số bằng không không có gì sai: v bằng không nhân a một cộng một nhân a hai là một biểu diễn hoàn toàn hợp lệ, chỉ là v trùng a hai. Đừng nghi ngờ đáp số chỉ vì thấy số không. Ngược lại, nếu m khác hai thì v không thuộc L của a một, a hai, nghĩa là không có bất kỳ biểu diễn nào, dù em cố tìm hệ số." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$v\in L(a_1,a_2)\iff m=2$; khi đó $v=(1,2,3)=0\cdot a_1+1\cdot a_2=a_2$.</div><div class="callout">Bốn cách: Gauss · tích hỗn hợp · tọa độ không chứa $m$ · phương trình mặt phẳng $x-2y+z=0$ — cùng một đáp số.</div>`,
            say: "Tóm tắt bài bổ sung sáu. Vector v thuộc không gian sinh bởi a một, a hai khi và chỉ khi m bằng hai. Khi đó v bằng một, hai, ba, và v bằng không nhân a một cộng một nhân a hai, tức là chính a hai. Bốn cách là Gauss, tích hỗn hợp, dùng các tọa độ không chứa m, và phương trình mặt phẳng x trừ hai y cộng z bằng không. Cả bốn cùng cho một đáp số." },
          { html: R`<div class="callout">🎯 Đề thi: tham số chỉ ở <b>một</b> tọa độ ⇒ giải bằng các tọa độ còn lại, thay vào tọa độ có $m$ (1 phút). Tham số nhiều chỗ ⇒ $(a_1\ a_2\mid v)$ với $a_i$ là <b>cột</b>, dòng cuối $=0$. Thử lại bằng mặt phẳng $x-2y+z=0$.</div>`,
            say: "Chiến lược khi thi. Nếu tham số chỉ nằm ở một tọa độ, giải bằng các tọa độ còn lại để có hệ số, rồi thay vào tọa độ có tham số, mất khoảng một phút. Nếu tham số rải ở nhiều chỗ thì lập ma trận mở rộng với các vector là cột, khử Gauss và cho dòng cuối bằng không. Cuối cùng thử lại bằng phương trình mặt phẳng. Em nên tự làm lại bài này mà không xem video." }
        ]}
      ]}
    ]
  };
})();
