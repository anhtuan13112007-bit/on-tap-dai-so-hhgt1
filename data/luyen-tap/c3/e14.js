/* Video giải bài — Chương 3, e14: Bài 14 — Giáo trình (hai vector của R^2 là cơ sở khi và chỉ khi ad - bc khác 0) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e14"] = {
    id: "g-e14", title: "Bài 14 — chứng minh hai vector của R2 là cơ sở khi và chỉ khi ad trừ bc khác 0", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 14 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh các vector $(a,b),\ (c,d)\in\mathbb R^2$ tạo thành cơ sở khi và chỉ khi $ad-bc\neq0$.</div>`,
            say: "Chào em. Đây là video bài mười bốn, chương ba. Đề bài: chứng minh hai vector a, b và c, d trong mặt phẳng R hai tạo thành một cơ sở khi và chỉ khi a d trừ b c khác không. Đây là bài chứng minh, không có số để tính, và là một câu có hai chiều: khi và chỉ khi. Em phải chứng minh cả chiều thuận lẫn chiều ngược." },
          { html: R`<div class="chips"><span class="chip c1">Bài chứng minh</span><span class="chip c2">“khi và chỉ khi” ⇒ <b>hai chiều</b></span><span class="chip c3">$\dim\mathbb R^2=2$</span></div><div class="callout">Hai chiều: (⇐) $ad-bc\neq0\Rightarrow$ cơ sở; (⇒) cơ sở $\Rightarrow ad-bc\neq0$ — thường làm bằng <b>phản đảo</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: đây là bài chứng minh. Hai: có hai chiều cần chứng minh, chiều mũi tên về bên trái, từ điều kiện suy ra cơ sở, và chiều mũi tên về bên phải, từ cơ sở suy ra điều kiện. Chiều thứ hai thường làm bằng phản đảo: giả sử a d trừ b c bằng không rồi chỉ ra không phải cơ sở. Ba: số chiều của R hai bằng hai, và đó là chìa khóa để bỏ bớt việc." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Chứng minh một điều kiện cơ sở bằng ĐLTT", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: cơ sở, số chiều</span><span class="chip c2">Dạng 5 phiên bản tổng quát</span><span class="chip c3">Hai vector trong $K^2$</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng cơ sở và số chiều, và cũng là phiên bản tổng quát của dạng năm: thay vì cho số cụ thể, ta cho a, b, c, d tùy ý. Kết quả đẹp: hai vector trong mặt phẳng là cơ sở khi và chỉ khi a d trừ b c khác không. Chính công thức này, ở bài mười, ta đã dùng dưới dạng định thức." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khử ẩn hệ $2\times2$ — Ch. III §2.2</span><span class="chip c2">Cách 2: tỉ lệ tọa độ</span><span class="chip c3">Cách 3: định thức, tích có hướng</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: dùng định nghĩa độc lập tuyến tính, lập hệ hai phương trình hai ẩn và khử ẩn như hồi lớp mười, đúng tinh thần chương ba. Cách hai: dùng ý hai vector phụ thuộc khi và chỉ khi cùng phương, chia các trường hợp. Cách ba: viện dẫn định thức ở chương năm hoặc tích có hướng ở chương một. Thầy sẽ giải trọn ba cách." },
          { html: R`<div class="box warn"><span class="lbl">Cách trình bày cho bài thi</span>Bài chứng minh: <b>Cách 1</b> là bài làm chuẩn. Cách 3 chỉ để nhớ, vì nó dùng kết quả tổng quát <b>chứa chính bài này</b>.</div>`,
            say: "Thầy nói trước kết luận cho phần thi. Với bài chứng minh này, cách một là bài làm chuẩn. Cách ba rất ngắn nhưng nó dựa vào định lý ở chương năm: n vector trong không gian n chiều độc lập khi và chỉ khi định thức khác không. Với n bằng hai, định lý đó chính là bài này, nên nếu dùng cách ba để chứng minh thì bị coi là lập luận vòng tròn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Cơ sở, ĐLTT, hệ thuần nhất", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.3, Mệnh đề 2.4 (iii)</span>Trong không gian $\dim=n$: hệ $n$ vector là cơ sở $\iff$ ĐLTT $\iff$ hệ sinh. Với $\mathbb R^2$ ($\dim=2$): <b>hai vector là cơ sở $\iff$ ĐLTT</b>.</div>`,
            say: "Lý thuyết thứ nhất, chương ba, mục hai chấm ba và mệnh đề hai chấm bốn phần ba. Trong không gian có số chiều n, một hệ gồm đúng n vector là cơ sở khi và chỉ khi nó độc lập tuyến tính, và cũng khi và chỉ khi nó là hệ sinh. Với mặt phẳng R hai, số chiều bằng hai, nên hai vector là cơ sở khi và chỉ khi độc lập. Từ đây chỉ cần xét độc lập, khỏi kiểm hệ sinh." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 — định nghĩa</span>$u,v$ ĐLTT $\iff$ ($xu+yv=O\Rightarrow x=y=0$). PTTT $\iff$ <b>tồn tại</b> $(x,y)\neq(0,0)$ với $xu+yv=O$.</div>`,
            say: "Lý thuyết thứ hai, định nghĩa ở mục hai chấm hai. Hai vector u và v độc lập khi từ x u cộng y v bằng vector không suy ra x bằng y bằng không. Ngược lại, phụ thuộc khi tồn tại một cặp x, y khác cặp không, thỏa x u cộng y v bằng vector không. Để chứng minh phụ thuộc, em chỉ cần chỉ ra một cặp như vậy, một ví dụ cụ thể." },
          { html: R`<div class="box thm"><span class="lbl">Giải hệ $2\times2$ (lớp 10) · Nhận xét Ch. III §2.2</span>Khử ẩn: nhân hai phương trình với số thích hợp rồi trừ. Hệ 2 vector PTTT $\iff$ một vector là bội của vector kia.</div>`,
            say: "Lý thuyết thứ ba. Từ lớp mười: để giải hệ hai phương trình hai ẩn, ta nhân hai phương trình với các số thích hợp rồi trừ cho nhau để khử một ẩn. Đó là toàn bộ công cụ của cách một. Và nhận xét ở mục hai chấm hai chương ba, dùng cho cách hai: hệ hai vector phụ thuộc khi và chỉ khi một vector là bội của vector kia." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử ẩn trong hệ 2×2", title: "Đủ hai chiều, có phương án dự phòng (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập hệ $x(a,b)+y(c,d)=(0,0)$. Khử $y$ để được $(ad-bc)x=0$, khử $x$ để được $(ad-bc)y=0$. Từ đó chứng minh <b>cả hai chiều</b>.</div>`,
            say: "Cách một, khử ẩn trong hệ hai nhân hai. Em hãy dừng video và thử làm theo cách này trước. Lập hệ phương trình từ x nhân vector a, b cộng y nhân vector c, d bằng vector không. Khử y để ra a d trừ b c nhân x bằng không, khử x để ra a d trừ b c nhân y bằng không. Rồi suy ra cả hai chiều. Chiều khó hơn là nếu a d trừ b c bằng không thì phải chỉ ra một nghiệm khác không.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$\dim\mathbb R^2=2$ ⇒ hai vector là cơ sở $\iff$ ĐLTT (Mệnh đề 2.4 iii).</span></div><div class="callout">Việc cần làm: $(a,b),(c,d)$ ĐLTT $\iff ad-bc\neq0$.</div>`,
            say: "Bước một: đưa bài toán về độc lập tuyến tính. Số chiều của R hai bằng hai, nên theo mệnh đề hai chấm bốn phần ba, hai vector là cơ sở khi và chỉ khi chúng độc lập tuyến tính. Vậy đề trở thành: chứng minh hai vector a, b và c, d độc lập khi và chỉ khi a d trừ b c khác không." },
          { html: R`$$x(a,b)+y(c,d)=(0,0)\iff\begin{cases}ax+cy=0&(1)\\bx+dy=0&(2)\end{cases}$$`,
            say: "Bước hai: lập hệ. Tổ hợp x nhân a, b cộng y nhân c, d bằng không, không. Tọa độ thứ nhất: a x cộng c y bằng không, gọi là phương trình một. Tọa độ thứ hai: b x cộng d y bằng không, gọi là phương trình hai. Độc lập nghĩa là hệ này chỉ có nghiệm x bằng y bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$d\cdot(1)-c\cdot(2)$: $\ adx+cdy-bcx-cdy=0$</span></div>$$(ad-bc)\,x=0$$`,
            say: "Bước ba: khử y. Nhân phương trình một với d, nhân phương trình hai với c, rồi trừ. Phương trình một nhân d: a d x cộng c d y. Phương trình hai nhân c: b c x cộng c d y. Trừ hai vế: số hạng c d y triệt tiêu, còn a d x trừ b c x bằng không, tức a d trừ b c, nhân x, bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$a\cdot(2)-b\cdot(1)$: $\ abx+ady-abx-bcy=0$</span></div>$$(ad-bc)\,y=0$$`,
            say: "Bước bốn: khử x. Nhân phương trình hai với a, nhân phương trình một với b, rồi trừ. Phương trình hai nhân a: a b x cộng a d y. Phương trình một nhân b: a b x cộng b c y. Trừ: số hạng a b x triệt tiêu, còn a d y trừ b c y bằng không, tức a d trừ b c, nhân y, bằng không." },
          { html: R`<div class="box pf"><span class="lbl">Chiều (⇐)</span>$ad-bc\neq0\Rightarrow x=0,\ y=0$ (chia cho số khác $0$) ⇒ hệ chỉ có nghiệm $0$ ⇒ ĐLTT ⇒ <b>cơ sở</b>.</div>`,
            say: "Chiều thứ nhất, từ điều kiện suy ra cơ sở. Nếu a d trừ b c khác không thì từ bước ba và bước bốn, chia cho số khác không, ta được x bằng không và y bằng không. Hệ chỉ có nghiệm không, nên hai vector độc lập, và theo bước một, chúng là cơ sở. Chiều này xong gọn, chỉ cần hai phép khử." },
          { html: R`<div class="box pf"><span class="lbl">Chiều (⇒) bằng phản đảo</span>Giả sử $ad-bc=0$. Chỉ cần <b>một</b> nghiệm $(x,y)\neq(0,0)$ ⇒ PTTT ⇒ không là cơ sở.</div><div class="callout">Thử $(x,y)=(d,-b)$.</div>`,
            say: "Chiều thứ hai, từ cơ sở suy ra điều kiện. Ta chứng minh phản đảo: giả sử a d trừ b c bằng không, ta chỉ ra hai vector phụ thuộc, bằng cách chỉ ra một nghiệm khác không của hệ. Em đã biết hệ này chắc chắn có nghiệm nào đó khi a d trừ b c bằng không, nhưng phải cụ thể. Thầy thử đề xuất cặp x bằng d và y bằng trừ b." },
          { html: R`<div class="step"><b class="n">5</b><span>(1): $a\cdot d+c\cdot(-b)=ad-bc=0$ ✔</span></div><div class="step"><b class="n">6</b><span>(2): $b\cdot d+d\cdot(-b)=bd-bd=0$ ✔</span></div>`,
            say: "Kiểm cặp d, trừ b vào hai phương trình. Phương trình một: a nhân d cộng c nhân trừ b, bằng a d trừ b c, bằng không theo giả thiết. Phương trình hai: b nhân d cộng d nhân trừ b, bằng b d trừ b d, bằng không. Cả hai thỏa, nên cặp d, trừ b là một nghiệm. Nhưng nó chỉ có ích nếu khác cặp không, tức là d và b không đồng thời bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Phương án dự phòng</span>Nếu $(d,-b)=(0,0)$ (tức $b=d=0$): dùng $(x,y)=(c,-a)$: (1) $ac-ca=0$; (2) $bc-da=-(ad-bc)=0$.<br>Nếu cả $(c,-a)=(0,0)$ thì $a=b=c=d=0$: dùng $(1,1)$.</div>`,
            say: "Phương án dự phòng, bước quan trọng và hay bị quên. Nếu b và d cùng bằng không thì cặp d, trừ b là cặp không, vô dụng. Khi đó dùng cặp c, trừ a. Phương trình một: a c trừ c a bằng không. Phương trình hai: b c trừ d a, bằng trừ a d trừ b c, bằng không. Nếu cả c và a cũng bằng không thì cả bốn số a, b, c, d đều bằng không, hệ thành không bằng không, và cặp một, một là một nghiệm khác không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Trường hợp nào cũng có $(x,y)\neq(0,0)$ ⇒ PTTT ⇒ không là cơ sở. Vậy cơ sở $\Rightarrow ad-bc\neq0$. Cùng chiều (⇐): <b>cơ sở $\iff ad-bc\neq0$</b>. ≈ 5 phút.</div>`,
            say: "Kết luận cách một. Nếu a d trừ b c bằng không thì trong mọi trường hợp đều có một nghiệm khác không, hai vector phụ thuộc, không phải cơ sở. Phản đảo cho ta chiều: nếu là cơ sở thì a d trừ b c khác không. Cộng với chiều thứ nhất, ta được khi và chỉ khi. Cách một mất khoảng năm phút, đủ chặt chẽ và không viện dẫn kiến thức chương năm." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tỉ lệ tọa độ", title: "Hai vector PTTT khi và chỉ khi cùng phương (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng: $u,v$ PTTT $\iff$ một vector là bội của vector kia. (a) PTTT $\Rightarrow ad-bc=0$. (b) $ad-bc=0\Rightarrow$ PTTT — chia trường hợp $(a,b)=O$, $a\neq0$, $a=0$.</div>`,
            say: "Cách hai, tỉ lệ tọa độ. Em hãy dừng video và thử làm theo cách này trước. Dùng ý: hai vector phụ thuộc khi và chỉ khi một vector là bội của vector kia. Phần một: nếu phụ thuộc thì a d trừ b c bằng không. Phần hai: nếu a d trừ b c bằng không thì phụ thuộc, và phải chia các trường hợp: vector a, b bằng vector không; a khác không; a bằng không.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Từ $(c,d)=k(a,b)$: $\ ad-bc=a\cdot kb-b\cdot ka=0$</span></div><div class="step"><b class="n">2</b><span>Từ $(a,b)=k(c,d)$: $\ ad-bc=kc\cdot d-kd\cdot c=0$</span></div>`,
            say: "Phần một: giả sử hai vector phụ thuộc, tức một vector là bội của vector kia. Trường hợp c, d bằng k nhân a, b: c bằng k a, d bằng k b. Thế vào: a d trừ b c bằng a nhân k b trừ b nhân k a, bằng không. Trường hợp a, b bằng k nhân c, d: a bằng k c, b bằng k d. Thế vào: k c d trừ k d c, bằng không. Cả hai trường hợp đều cho a d trừ b c bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Giả sử $ad-bc=0$. <b>Trường hợp 1</b>: $(a,b)=O$ ⇒ hệ chứa $O$ ⇒ PTTT.</span></div>`,
            say: "Phần hai: giả sử a d trừ b c bằng không, chứng minh phụ thuộc. Trường hợp một: vector a, b bằng vector không. Một hệ chứa vector không thì phụ thuộc, vì ta lấy hệ số một cho vector không và hệ số không cho vector còn lại. Xong trường hợp này." },
          { html: R`<div class="step"><b class="n">4</b><span><b>Trường hợp 2</b>: $a\neq0$. Đặt $k=\frac ca$: $\ ka=c$; $\ kb=\frac{bc}a=\frac{ad}a=d$</span></div>$$(c,d)=\frac ca\,(a,b)\Rightarrow\text{PTTT}$$`,
            say: "Trường hợp hai: a khác không. Đặt k bằng c chia a. Khi đó k nhân a bằng c, đúng tọa độ thứ nhất. Tọa độ thứ hai: k nhân b bằng b c chia a. Từ giả thiết a d bằng b c, nên b c chia a bằng a d chia a, bằng d. Vậy c, d bằng k nhân a, b. Hai vector tỉ lệ, nên phụ thuộc." },
          { html: R`<div class="step"><b class="n">5</b><span><b>Trường hợp 3</b>: $a=0$, $(a,b)\neq O\Rightarrow b\neq0$. Từ $ad=bc$: $0=bc\Rightarrow c=0$.</span></div>$$(c,d)=(0,d)=\frac db\,(0,b)=\frac db\,(a,b)\Rightarrow\text{PTTT}$$`,
            say: "Trường hợp ba: a bằng không. Vì a, b không phải vector không nên b khác không. Giả thiết a d bằng b c thành không bằng b c, mà b khác không, nên c bằng không. Khi đó c, d bằng không, d, và bằng d chia b nhân không, b, tức d chia b nhân a, b. Lại tỉ lệ, nên phụ thuộc. Cả ba trường hợp đều ra phụ thuộc." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>PTTT $\iff ad-bc=0$, mà cơ sở $\iff$ ĐLTT ⇒ cơ sở $\iff ad-bc\neq0$. ≈ 4 phút nhưng phải xét <b>3 trường hợp</b> — dễ sót.</div>`,
            say: "Kết luận cách hai. Hai vector phụ thuộc khi và chỉ khi a d trừ b c bằng không. Vì cơ sở tương đương độc lập, ta có cơ sở khi và chỉ khi a d trừ b c khác không. Cách hai mất khoảng bốn phút và dễ sót trường hợp, đặc biệt trường hợp vector a, b bằng không, vì vậy kém an toàn hơn cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức, tích có hướng", title: "Gọn nhưng chỉ để nhớ kết quả (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xếp $(a,b),(c,d)$ thành cột của một ma trận $2\times2$. Viết định thức. Rồi tính tích có hướng $(a,b,0)\times(c,d,0)$ trong $\mathbb R^3$.</div>`,
            say: "Cách ba, định thức và tích có hướng. Em hãy dừng video và thử làm theo cách này trước. Xếp hai vector thành hai cột của ma trận hai nhân hai, viết định thức. Sau đó thử một cách hình học: nhúng vào R ba, tính tích có hướng của a, b, không và c, d, không. Em xem kết quả có liên hệ gì với a d trừ b c.", wait: 60 },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.5</span>$n$ vector trong $K^n$ ĐLTT $\iff\det\neq0$. Với $n=2$: $\begin{vmatrix}a&c\\b&d\end{vmatrix}=ad-bc$ ⇒ ĐLTT $\iff ad-bc\neq0$.</div>`,
            say: "Theo chương năm, mục một chấm năm: n vector trong không gian K mũ n độc lập khi và chỉ khi định thức ma trận tọa độ khác không. Với n bằng hai, ma trận có hai cột a, b và c, d, định thức bằng a d trừ b c. Vậy độc lập khi và chỉ khi a d trừ b c khác không, và cơ sở khi và chỉ khi độc lập vì số chiều bằng hai." },
          { html: R`$$(a,b,0)\times(c,d,0)=(0,\ 0,\ ad-bc)$$<div class="callout">Hai vector cùng phương $\iff$ tích có hướng $=O$ (Ch. I §3.6) $\iff ad-bc=0$.</div>`,
            say: "Cách hình học, chương một, mục ba chấm sáu. Tích có hướng của a, b, không và c, d, không: thành phần thứ nhất là b nhân không trừ không nhân d, bằng không. Thành phần thứ hai là không nhân c trừ a nhân không, bằng không. Thành phần thứ ba là a d trừ b c. Hai vector cùng phương khi và chỉ khi tích có hướng bằng vector không, tức a d trừ b c bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao chỉ để nhớ</span>Định lý Ch. V với $n=2$ <b>chính là</b> bài này ⇒ dùng nó để chứng minh là <b>lập luận vòng</b>. Chỉ dùng khi đề cho phép dùng Ch. V. ≈ 1 phút.</div>`,
            say: "Vì sao cách ba chỉ để nhớ. Định lý ở chương năm với n bằng hai chính là bài mười bốn này. Nếu đề bắt chứng minh mà em viện dẫn định lý đó, thì giống như dùng kết luận để chứng minh kết luận. Cách ba hay ở chỗ giúp em nhớ công thức nhanh, và dùng được khi đề chỉ hỏi vận dụng. Còn bài chứng minh thì dùng cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 khử ẩn hệ 2×2</td><td>Ch. III §2.2</td><td>≈ 5 phút</td><td>🏆 bài chứng minh</td></tr><tr><td>2 tỉ lệ tọa độ</td><td>Ch. III §2.2</td><td>≈ 4 phút</td><td>Nhiều trường hợp</td></tr><tr><td>3 định thức / tích có hướng</td><td>Ch. V §1.5 · Ch. I §3.6</td><td>≈ 1 phút</td><td>Để nhớ, để dùng</td></tr></table>`,
            say: "Bảng so sánh. Cách một, khử ẩn trong hệ hai nhân hai, khoảng năm phút, dùng kiến thức chương ba và lớp mười. Cách hai, tỉ lệ tọa độ, khoảng bốn phút nhưng phải chia ba trường hợp. Cách ba, định thức hoặc tích có hướng, khoảng một phút nhưng viện dẫn chương năm, chương một. Về thời gian, cách ba nhanh nhất, nhưng không dùng được để chứng minh bài này." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: một câu then chốt ($\dim=2$ ⇒ cơ sở $\iff$ ĐLTT), hai phép khử, rồi hai chiều với <b>phương án dự phòng</b> $(d,-b)$, $(c,-a)$, $(1,1)$. Cách 3 chỉ để nhớ kết quả.</div>`,
            say: "Cho bài này, cách nên chọn là cách một. Bài làm gồm ba phần: câu then chốt rằng số chiều bằng hai nên cơ sở tương đương độc lập; hai phép khử ẩn ra a d trừ b c nhân x bằng không và nhân y bằng không; và hai chiều, trong đó chiều phản đảo cần chỉ ra nghiệm khác không với phương án dự phòng. Cách ba chỉ để nhớ kết quả." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài chứng minh tương tự</span>Bài “$\iff$” về cơ sở/ĐLTT: ① đưa về <b>ĐLTT</b> nhờ số chiều; ② lập hệ thuần nhất; ③ khử ẩn; ④ chiều thuận dùng chia, chiều ngược <b>chỉ ra nghiệm khác 0</b>.</div>`,
            say: "Quy tắc chung cho các bài chứng minh tương đương về cơ sở hoặc độc lập tuyến tính. Một: dùng số chiều để đưa về độc lập tuyến tính. Hai: lập hệ thuần nhất. Ba: khử ẩn như ở lớp mười. Bốn: chiều có điều kiện khác không thì chia, còn chiều ngược lại thì phản đảo và chỉ ra cụ thể một nghiệm khác không. Nhớ làm đủ cả hai chiều." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: câu then chốt</span>Luôn mở đầu bằng: “$\dim\mathbb R^2=2$ nên hai vector là cơ sở $\iff$ ĐLTT (Mệnh đề 2.4 iii)”. Khỏi kiểm hệ sinh, tiết kiệm nửa bài.</div>`,
            say: "Mẹo thứ nhất. Luôn mở đầu bằng câu then chốt: số chiều của R hai bằng hai nên hai vector là cơ sở khi và chỉ khi độc lập, theo mệnh đề hai chấm bốn phần ba. Em khỏi phải kiểm tra hệ sinh, tiết kiệm gần nửa bài. Giám khảo cũng nhìn câu này để biết em hiểu vì sao chỉ cần xét độc lập." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây bằng số</span>$(1,2),(3,4)$: $ad-bc=4-6=-2\neq0$ ⇒ cơ sở. $(1,2),(2,4)$: $4-4=0$; nghiệm $(d,-b)=(4,-2)$: $4(1,2)-2(2,4)=(0,0)$ ✔</div>`,
            say: "Mẹo thứ hai, thử lại bằng số cụ thể. Hai vector một, hai và ba, bốn: a d trừ b c bằng bốn trừ sáu, bằng trừ hai, khác không, nên là cơ sở. Hai vector một, hai và hai, bốn rõ ràng tỉ lệ: a d trừ b c bằng bốn trừ bốn, bằng không. Nghiệm d, trừ b là bốn, trừ hai: bốn nhân một, hai trừ hai nhân hai, bốn, bằng không, không. Công thức đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chỉ làm <b>một chiều</b> rồi kết luận “$\iff$”.<br>• Chiều (⇒): $(d,-b)$ có thể là $(0,0)$ — cần $(c,-a)$ hoặc $(1,1)$.<br>• Viết “hệ có nghiệm” thay vì <b>nghiệm khác 0</b>.<br>• Dùng định thức (Cách 3) để chứng minh chính định lý định thức.</div>`,
            say: "Các bẫy hay gặp. Một: chỉ chứng minh một chiều rồi kết luận khi và chỉ khi, thiếu nửa bài. Hai: ở chiều phản đảo, nghiệm d, trừ b có thể là cặp không, phải có phương án dự phòng c, trừ a, và cuối cùng là một, một. Ba: viết hệ có nghiệm là thiếu, vì hệ thuần nhất luôn có nghiệm không, phải nói nghiệm khác không. Bốn: dùng định thức để chứng minh định lý về định thức là lập luận vòng." },
          { html: R`<div class="box warn"><span class="lbl">Nhớ công thức</span>$ad-bc$ = (tích đường chéo chính) $-$ (tích đường chéo phụ) của ma trận có <b>cột</b> $(a,b)$ và $(c,d)$. Xếp dòng hay cột đều cho cùng kết quả.</div>`,
            say: "Cách nhớ công thức: a d trừ b c là tích đường chéo chính trừ tích đường chéo phụ của ma trận có cột một là a, b và cột hai là c, d. Xếp thành dòng hay thành cột đều cho cùng kết quả, vì định thức không đổi khi chuyển vị. Lưu ý đây là a nhân d trừ b nhân c, đừng viết nhầm thành a nhân c trừ b nhân d." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 14", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$(a,b),(c,d)$ là cơ sở của $\mathbb R^2\iff ad-bc\neq0$.</div><div class="chips"><span class="chip c1">$\dim=2$ ⇒ cơ sở $\iff$ ĐLTT</span><span class="chip c2">$(ad-bc)x=0=(ad-bc)y$</span><span class="chip c3">(⇒): $(d,-b),(c,-a),(1,1)$</span></div>`,
            say: "Tóm tắt bài mười bốn. Kết quả: hai vector a, b và c, d là cơ sở của R hai khi và chỉ khi a d trừ b c khác không. Chứng minh gồm ba ý: số chiều bằng hai nên cơ sở tương đương độc lập; khử ẩn ra a d trừ b c nhân x bằng không và nhân y bằng không; và chiều ngược lại chỉ ra nghiệm khác không với phương án dự phòng d, trừ b; c, trừ a; một, một." },
          { html: R`<div class="callout">🎯 Đề thi: bài “$\iff$” ⇒ làm <b>đủ hai chiều</b> · mở đầu bằng $\dim$ · khử ẩn như lớp 10 · phản đảo thì <b>chỉ ra nghiệm khác 0 cụ thể</b> · nhớ phương án dự phòng. Cách 3 chỉ để nhớ.</div>`,
            say: "Chiến lược thi. Gặp bài khi và chỉ khi, làm đủ hai chiều. Mở đầu bằng số chiều, khử ẩn như lớp mười. Chiều phản đảo thì chỉ ra một nghiệm khác không cụ thể, nhớ phương án dự phòng. Cách định thức chỉ để nhớ công thức. Em hãy tự viết lại toàn bộ bài chứng minh, đặc biệt đoạn phương án dự phòng, rồi đối chiếu với video." }
        ]}
      ]}
    ]
  };
})();
