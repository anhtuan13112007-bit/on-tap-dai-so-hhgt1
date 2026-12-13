/* Video giải bài — Chương 4, e10: Bài 10 — Giáo trình (ba ma trận M_B^B, M_C^C, M_C^B của f trong K^3) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e10"] = {
    id: "g-e10", title: "Bài 10 — Ba ma trận biểu diễn M_B^B, M_C^C, M_C^B và so sánh các cách tìm P⁻¹", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 10 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $K^3$ cho $\mathcal B$ là cơ sở chính tắc và $\mathcal C=\big((1,1,0),(0,1,1),(1,0,1)\big)$. Cho $f:K^3\to K^3$, $f(x,y,z)=(x+y,\ x+y+z,\ z)$. Xác định các ma trận biểu diễn $f$: $M_{\mathcal B}^{\mathcal B}(f)$, $M_{\mathcal C}^{\mathcal C}(f)$, $M_{\mathcal C}^{\mathcal B}(f)$.</div>`,
            say: "Chào em. Bài mười của giáo trình. Trong K ba, B là cơ sở chính tắc, còn C là cơ sở gồm ba vectơ: c một bằng một, một, không; c hai bằng không, một, một; c ba bằng một, không, một. Ánh xạ f từ K ba vào K ba cho bởi f của x, y, z bằng x cộng y, rồi x cộng y cộng z, rồi z. Ta cần tìm ba ma trận: M nguồn B đích B, M nguồn C đích C, và M nguồn C đích B. Thầy sẽ lấy K là R." },
          { html: R`<div class="chips"><span class="chip c1">$M_{\mathcal B}^{\mathcal B}$: nguồn B, đích B</span><span class="chip c2">$M_{\mathcal C}^{\mathcal B}$: nguồn C, đích B</span><span class="chip c3">$M_{\mathcal C}^{\mathcal C}$: nguồn C, đích C</span></div><div class="callout">Quy ước giáo trình: chỉ số <b>dưới</b> = cơ sở <b>nguồn</b>, chỉ số <b>trên</b> = cơ sở <b>đích</b>. Cả ba ma trận cỡ $3\times3$.</div>`,
            say: "Thầy gạch chân và nhắc lại quy ước. Chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích. Vậy M nguồn B đích B là ma trận chuẩn của f. M nguồn C đích B nhận tọa độ trong C và trả kết quả trong cơ sở chính tắc, nên cột là f của c j viết theo tọa độ chính tắc. M nguồn C đích C nhận tọa độ trong C và trả kết quả trong C. Cả ba đều cỡ ba nhân ba." },
          { html: R`<div class="box warn"><span class="lbl">Bài này khác ví dụ mẫu ở đâu?</span>Cỡ $3\times3$ ⇒ tìm $P^{-1}$ bằng <b>phụ hợp</b> (9 định thức con) hay <b>Gauss–Jordan</b>? Đây là chỗ để <b>so sánh thời gian</b> các cách.</div>`,
            say: "Điều làm bài này đáng xem kỹ: cỡ ma trận là ba nhân ba. Ở ví dụ mẫu hai nhân hai, công thức phụ hợp rất nhanh. Với ba nhân ba, ta phải tính chín định thức con, nên ta sẽ so sánh nghiêm túc: tìm P nghịch đảo bằng phụ hợp, bằng Gauss Jordan, hoặc khử thẳng ghép P với A P không cần nghịch đảo. Hãy chú ý xem cách nào mất ít bước nhất." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 với ba ma trận", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10</span>Với $A=M_{\mathcal B}^{\mathcal B}(f)$ và $P$ có <b>cột là $\mathcal C$</b>: $$M_{\mathcal C}^{\mathcal B}(f)=AP,\qquad M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP.$$ Bài hỏi cả $M_{\mathcal B}^{\mathcal B}=A$.</div>`,
            say: "Nhận diện dạng mười. Ta biết ma trận chuẩn A là M nguồn B đích B. Ma trận P có các cột là các vectơ của C. Khi đó M nguồn C đích B bằng A P, và M nguồn C đích C bằng P nghịch đảo A P. Vậy ba ma trận của đề có quan hệ rất chặt: tính A trước, rồi A P, rồi từ A P tính tiếp P nghịch đảo A P. Làm theo thứ tự này sẽ tiết kiệm nhiều phép tính." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tọa độ trực tiếp theo C — Ch. III</span><span class="chip c2">Cách 2: $P^{-1}$ bằng phụ hợp — Ch. V</span><span class="chip c3">Cách 3: $P^{-1}$ bằng Gauss–Jordan — Ch. II</span><span class="chip c4">Cách 4: khử $(P\mid AP)$ — Ch. II</span></div>`,
            say: "Riêng ma trận M nguồn C đích C có bốn cách. Cách một: tìm công thức tọa độ trong C một lần, áp vào từng f của c j, dùng chương ba. Cách hai: P nghịch đảo A P, với P nghịch đảo bằng phụ hợp của chương năm. Cách ba: cũng P nghịch đảo A P, nhưng P nghịch đảo tìm bằng Gauss Jordan của chương hai. Cách bốn: khử Gauss Jordan ghép P với A P, không cần P nghịch đảo." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho bốn cách", scenes: [
        { title: "Công thức hợp và phụ hợp", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.2, §2.3</span>Cột $j$ của $M_{\mathcal C}^{\mathcal B}(f)$ là $f(c_j)$ theo tọa độ chính tắc, nên $M_{\mathcal C}^{\mathcal B}=AP$. Đổi đích sang $\mathcal C$: nhân thêm $P^{-1}$ bên trái ⇒ $M_{\mathcal C}^{\mathcal C}=P^{-1}AP$.</div>`,
            say: "Lý thuyết thứ nhất, chương bốn, mục hai chấm hai và hai chấm ba. Cột thứ j của M nguồn C đích B là f của c j, viết theo tọa độ chính tắc. Ghép các cột lại, đó là A nhân P. Muốn đổi đích sang cơ sở C, ta đổi tọa độ chính tắc sang tọa độ C, tức là nhân thêm P nghịch đảo ở bên trái. Vậy M nguồn C đích C bằng P nghịch đảo A P." },
          { html: R`<div class="box def"><span class="lbl">Ch. V — phụ hợp</span>$C_{ij}=(-1)^{i+j}\det(\text{bỏ dòng }i,\text{ cột }j)$; $\operatorname{adj}P={}^t(C_{ij})$; $$P^{-1}=\frac1{\det P}\operatorname{adj}P.$$ $\det P=\sum_j p_{1j}C_{1j}$ (khai triển theo dòng 1).</div>`,
            say: "Lý thuyết thứ hai, chương năm, phụ hợp. Phần bù đại số C i j bằng trừ một mũ i cộng j, nhân định thức của ma trận con khi bỏ dòng i và cột j. Ma trận phụ hợp là chuyển vị của ma trận các phần bù đại số. Nghịch đảo của P bằng ma trận phụ hợp chia cho định thức của P. Định thức tính bằng cách khai triển theo dòng một: tổng của p một j nhân C một j." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Gauss–Jordan</span>$(P\mid I)\to(I\mid P^{-1})$. Tổng quát: $(P\mid X)\to(I\mid P^{-1}X)$, nên với $X=AP$: $$(P\mid AP)\to(I\mid P^{-1}AP).$$</div>`,
            say: "Lý thuyết thứ ba, chương hai, Gauss Jordan. Khử P ghép ma trận đơn vị thì được ma trận đơn vị ghép P nghịch đảo. Tổng quát hơn, khử P ghép một ma trận X bất kỳ thì được ma trận đơn vị ghép P nghịch đảo nhân X. Chọn X bằng A P, ta thu được ngay P nghịch đảo A P, mà không cần biết riêng P nghịch đảo là gì. Đó là Cách bốn." },
          { html: R`<div class="box def"><span class="lbl">Ch. III — tọa độ trong $\mathcal C$</span>$(u,v,w)=a\,c_1+b\,c_2+c\,c_3$ ⇔ hệ ba phương trình ba ẩn $a,b,c$ — có nghiệm duy nhất vì $\mathcal C$ là cơ sở ($\det P\neq0$).</div>`,
            say: "Lý thuyết thứ tư, chương ba, tọa độ. Vì C là cơ sở của K ba nên mọi vectơ u, v, w viết duy nhất thành a nhân c một, cộng b nhân c hai, cộng c nhân c ba. Đó là hệ ba phương trình ba ẩn a, b, c, có nghiệm duy nhất vì định thức của P khác không. Nếu tìm công thức tổng quát của a, b, c theo u, v, w một lần, ta dùng được cho cả ba cột. Đó là Cách một." }
        ]}
      ]},

      /* ================= Ý 1 ================= */
      { sec: "Ý 1 — M_B^B(f) = A", title: "Ma trận chuẩn: đọc theo dòng (≈ 30 giây)", scenes: [
        { title: "Đọc dòng từ công thức của f", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý 1</span>Viết $M_{\mathcal B}^{\mathcal B}(f)$ bằng cách đọc hệ số của $x,y,z$ trong ba tọa độ của $f(x,y,z)$.</div>`,
            say: "Ý một, ma trận chuẩn. Em hãy dừng video và tự viết M nguồn B đích B của f: đọc hệ số của x, y, z trong từng tọa độ của f của x, y, z. Ba tọa độ cho ba dòng.", wait: 60 },
          { html: R`<div class="step"><b class="n">D1</b><span>$x+y=1x+1y+0z$ ⇒ $(1\ 1\ 0)$</span></div><div class="step"><b class="n">D2</b><span>$x+y+z$ ⇒ $(1\ 1\ 1)$</span></div><div class="step"><b class="n">D3</b><span>$z=0x+0y+1z$ ⇒ $(0\ 0\ 1)$</span></div>`,
            say: "Tọa độ thứ nhất là x cộng y, tức một nhân x cộng một nhân y cộng không nhân z, nên dòng một là một, một, không. Tọa độ thứ hai là x cộng y cộng z, hệ số một, một, một, nên dòng hai là một, một, một. Tọa độ thứ ba là z, hệ số không, không, một, nên dòng ba là không, không, một." },
          { html: R`$$M_{\mathcal B}^{\mathcal B}(f)=A=\begin{pmatrix}1&1&0\\1&1&1\\0&0&1\end{pmatrix}$$<div class="callout">Kiểm tra: $f(e_3)=f(0,0,1)=(0,1,1)$ = cột 3 ✔</div>`,
            say: "Vậy M nguồn B đích B bằng ma trận A có dòng một là một, một, không; dòng hai là một, một, một; dòng ba là không, không, một. Kiểm tra bằng cột: f của không, không, một bằng không cộng không, không cộng không cộng một, một, tức không, một, một, đúng bằng cột thứ ba của A." }
        ]}
      ]},

      /* ================= Ý 2 ================= */
      { sec: "Ý 2 — M_C^B(f) = AP", title: "Các cột là f(c_j) theo tọa độ chính tắc (≈ 1 phút)", scenes: [
        { title: "Tính f(c₁), f(c₂), f(c₃)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý 2</span>Tính $f(c_1),f(c_2),f(c_3)$ và xếp thành cột để được $M_{\mathcal C}^{\mathcal B}(f)$.</div>`,
            say: "Ý hai, M nguồn C đích B. Nguồn là C nên có ba cột ứng với c một, c hai, c ba. Đích là chính tắc nên không cần đổi tọa độ. Em hãy dừng video và tự tính f của ba vectơ của C rồi xếp thành cột.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(1,1,0)=(1+1,\ 1+1+0,\ 0)=(2,2,0)$</span></div><div class="step"><b class="n">B2</b><span>$f(0,1,1)=(0+1,\ 0+1+1,\ 1)=(1,2,1)$</span></div><div class="step"><b class="n">B3</b><span>$f(1,0,1)=(1+0,\ 1+0+1,\ 1)=(1,2,1)$</span></div>`,
            say: "Tính từng ảnh. f của một, một, không: tọa độ đầu một cộng một bằng hai; tọa độ hai một cộng một cộng không bằng hai; tọa độ ba bằng không. Được hai, hai, không. f của không, một, một: không cộng một bằng một; không cộng một cộng một bằng hai; z bằng một. Được một, hai, một. f của một, không, một: một cộng không bằng một; một cộng không cộng một bằng hai; z bằng một. Cũng được một, hai, một." },
          { html: R`$$M_{\mathcal C}^{\mathcal B}(f)=AP=\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}$$<div class="callout">$f(c_2)=f(c_3)$ ⇒ hai cột cuối giống nhau.</div>`,
            say: "Xếp ba ảnh thành ba cột. Cột một là hai, hai, không. Cột hai là một, hai, một. Cột ba cũng là một, hai, một. Ta được M nguồn C đích B, và đây cũng chính là tích A nhân P. Có hai cột cuối giống nhau, vì f của c hai bằng f của c ba. Ma trận này sẽ được dùng lại ở ý ba, nên em hãy ghi nhớ nó." }
        ]}
      ]},

      /* ================= Ý 3 — CÁCH 1 ================= */
      { sec: "Ý 3 — Cách 1: tọa độ trực tiếp theo C", title: "Giải hệ một lần để có công thức tọa độ (≈ 5 phút)", scenes: [
        { title: "Công thức tọa độ trong C", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý 3, cách 1</span>Với $(u,v,w)$ bất kỳ, giải $a\,c_1+b\,c_2+c\,c_3=(u,v,w)$ để có $a,b,c$ theo $u,v,w$. Rồi áp vào $f(c_1),f(c_2),f(c_3)$.</div>`,
            say: "Ý ba, ma trận M nguồn C đích C. Cách một. Em hãy dừng video và thử làm theo cách này: giải hệ a nhân c một cộng b nhân c hai cộng c nhân c ba bằng u, v, w, tìm a, b, c theo u, v, w. Sau đó áp công thức vào ba ảnh hai, hai, không; một, hai, một; và một, hai, một.", wait: 60 },
          { html: R`$$a(1,1,0)+b(0,1,1)+c(1,0,1)=(a+c,\ a+b,\ b+c)$$$$\begin{cases}a+c=u\\a+b=v\\b+c=w\end{cases}$$`,
            say: "Khai triển vế trái. Tọa độ đầu: a nhân một cộng b nhân không cộng c nhân một, bằng a cộng c. Tọa độ hai: a cộng b. Tọa độ ba: b cộng c. Ta có hệ: a cộng c bằng u; a cộng b bằng v; b cộng c bằng w. Hệ này có tính đối xứng nên không cần khử Gauss, chỉ cần cộng cả ba phương trình." },
          { html: R`<div class="step"><b class="n">B1</b><span>Cộng 3 phương trình: $2(a+b+c)=u+v+w$, nên $a+b+c=\frac{u+v+w}2$.</span></div><div class="step"><b class="n">B2</b><span>$a=(a+b+c)-(b+c)=\frac{u+v+w}2-w=\frac{u+v-w}2$.</span></div>`,
            say: "Bước một. Cộng ba phương trình vế theo vế: mỗi ẩn xuất hiện hai lần, nên hai nhân a cộng b cộng c bằng u cộng v cộng w. Vậy a cộng b cộng c bằng u cộng v cộng w, chia hai. Bước hai. a bằng tổng a cộng b cộng c trừ đi b cộng c, mà b cộng c bằng w. Vậy a bằng u cộng v cộng w chia hai, trừ w, bằng u cộng v trừ w, chia hai." },
          { html: R`$$b=\frac{-u+v+w}2,\qquad c=\frac{u-v+w}2$$<div class="callout">$b=(a+b+c)-(a+c)=\frac{u+v+w}2-u$; $c=(a+b+c)-(a+b)=\frac{u+v+w}2-v$.</div>`,
            say: "Tương tự. b bằng tổng a cộng b cộng c trừ đi a cộng c, mà a cộng c bằng u. Vậy b bằng u cộng v cộng w chia hai, trừ u, bằng trừ u cộng v cộng w, chia hai. Còn c bằng tổng trừ a cộng b, mà a cộng b bằng v. Vậy c bằng u trừ v cộng w, chia hai. Ba công thức này dùng cho mọi cột." },
          { html: R`<div class="step"><b class="n">B3</b><span>$f(c_1)=(2,2,0)$: $a=\frac{2+2-0}2=2$, $b=\frac{-2+2+0}2=0$, $c=\frac{2-2+0}2=0$.</span></div><div class="callout">Cột 1 của $M_{\mathcal C}^{\mathcal C}$: $(2,0,0)$.</div>`,
            say: "Bước ba, áp vào cột một, f của c một bằng hai, hai, không. a bằng hai cộng hai trừ không, chia hai, bằng hai. b bằng trừ hai cộng hai cộng không, chia hai, bằng không. c bằng hai trừ hai cộng không, chia hai, bằng không. Vậy cột thứ nhất là hai, không, không. Nghĩa là f của c một bằng hai c một." },
          { html: R`<div class="step"><b class="n">B4</b><span>$f(c_2)=(1,2,1)$: $a=\frac{1+2-1}2=1$, $b=\frac{-1+2+1}2=1$, $c=\frac{1-2+1}2=0$.</span></div><div class="callout">Cột 2 và cột 3 (cùng ảnh): $(1,1,0)$.</div>`,
            say: "Bước bốn, cột hai: f của c hai bằng một, hai, một. a bằng một cộng hai trừ một, chia hai, bằng một. b bằng trừ một cộng hai cộng một, chia hai, bằng một. c bằng một trừ hai cộng một, chia hai, bằng không. Cột hai là một, một, không. Cột ba có cùng ảnh nên cũng là một, một, không. Kiểm tra: một nhân c một cộng một nhân c hai bằng một, hai, một, đúng." },
          { html: R`$$M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$$`,
            say: "Xếp ba cột: dòng một hai, một, một; dòng hai không, một, một; dòng ba không, không, không. Đó là M nguồn C đích C. Cách một mất khoảng năm phút, trong đó phần tìm công thức tọa độ chiếm gần một nửa. Chú ý dòng cuối toàn số không: f không có thành phần theo c ba." }
        ]}
      ]},

      /* ================= Ý 3 — CÁCH 2 ================= */
      { sec: "Ý 3 — Cách 2: P⁻¹AP với P⁻¹ bằng phụ hợp", title: "Định thức, 9 phần bù đại số, chuyển vị (≈ 6 phút)", scenes: [
        { title: "Tính det P và ma trận phụ hợp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Với $P=\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$: tính $\det P$, chín phần bù đại số $C_{ij}$, $\operatorname{adj}P$ và $P^{-1}$.</div>`,
            say: "Cách hai: P nghịch đảo A P với P nghịch đảo bằng phụ hợp. Ma trận P có dòng một là một, không, một; dòng hai là một, một, không; dòng ba là không, một, một, vì các cột là c một, c hai, c ba. Em hãy dừng video và thử tính định thức, chín phần bù đại số, ma trận phụ hợp và P nghịch đảo. Hãy tự cảm nhận xem cách này tốn bao nhiêu công sức.", wait: 60 },
          { html: R`<div class="step"><b class="n">C11</b><span>$+\det\begin{pmatrix}1&0\\1&1\end{pmatrix}=1$</span></div><div class="step"><b class="n">C12</b><span>$-\det\begin{pmatrix}1&0\\0&1\end{pmatrix}=-1$</span></div><div class="step"><b class="n">C13</b><span>$+\det\begin{pmatrix}1&1\\0&1\end{pmatrix}=1$</span></div>`,
            say: "Bước một, dòng một của ma trận phần bù đại số. C một một: bỏ dòng một và cột một, còn ma trận một, không; một, một, định thức bằng một nhân một trừ không nhân một, bằng một, dấu cộng. C một hai: bỏ dòng một cột hai, còn một, không; không, một, định thức bằng một, dấu trừ nên bằng trừ một. C một ba: bỏ dòng một cột ba, còn một, một; không, một, định thức bằng một, dấu cộng." },
          { html: R`<div class="step"><b class="n">C21</b><span>$-\det\begin{pmatrix}0&1\\1&1\end{pmatrix}=-(-1)=1$</span></div><div class="step"><b class="n">C22</b><span>$+\det\begin{pmatrix}1&1\\0&1\end{pmatrix}=1$</span></div><div class="step"><b class="n">C23</b><span>$-\det\begin{pmatrix}1&0\\0&1\end{pmatrix}=-1$</span></div>`,
            say: "Bước hai, dòng hai. C hai một: bỏ dòng hai cột một, còn không, một; một, một, định thức bằng không nhân một trừ một nhân một, bằng trừ một, dấu trừ nên C hai một bằng một. C hai hai: còn một, một; không, một, định thức bằng một, dấu cộng. C hai ba: còn một, không; không, một, định thức bằng một, dấu trừ nên bằng trừ một." },
          { html: R`<div class="step"><b class="n">C31</b><span>$+\det\begin{pmatrix}0&1\\1&0\end{pmatrix}=-1$</span></div><div class="step"><b class="n">C32</b><span>$-\det\begin{pmatrix}1&1\\1&0\end{pmatrix}=-(-1)=1$</span></div><div class="step"><b class="n">C33</b><span>$+\det\begin{pmatrix}1&0\\1&1\end{pmatrix}=1$</span></div>`,
            say: "Bước ba, dòng ba. C ba một: bỏ dòng ba cột một, còn không, một; một, không, định thức bằng không trừ một, bằng trừ một, dấu cộng nên bằng trừ một. C ba hai: còn một, một; một, không, định thức bằng trừ một, dấu trừ nên bằng một. C ba ba: còn một, không; một, một, định thức bằng một, dấu cộng. Đã xong chín phần bù đại số." },
          { html: R`$$\det P=1\cdot C_{11}+0\cdot C_{12}+1\cdot C_{13}=1+1=2$$$$\operatorname{adj}P={}^t\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}=\begin{pmatrix}1&1&-1\\-1&1&1\\1&-1&1\end{pmatrix}$$`,
            say: "Định thức: khai triển theo dòng một, một nhân C một một cộng không nhân C một hai cộng một nhân C một ba, bằng một cộng một, bằng hai. Ma trận phụ hợp là chuyển vị của ma trận phần bù đại số: các dòng của ma trận phần bù trở thành các cột. Ta được dòng một một, một, trừ một; dòng hai trừ một, một, một; dòng ba một, trừ một, một. Đừng quên bước chuyển vị." },
          { html: R`$$P\cdot\operatorname{adj}P=\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}\begin{pmatrix}1&1&-1\\-1&1&1\\1&-1&1\end{pmatrix}=\begin{pmatrix}2&0&0\\0&2&0\\0&0&2\end{pmatrix}$$<div class="callout">$P^{-1}=\frac12\operatorname{adj}P$ ✔</div>`,
            say: "Thử lại ngay: P nhân ma trận phụ hợp phải bằng định thức nhân ma trận đơn vị, tức hai nhân I ba. Dòng một nhân cột một: một nhân một cộng một nhân một bằng hai; nhân cột hai: một trừ một bằng không; nhân cột ba: trừ một cộng một bằng không. Hai dòng còn lại làm tương tự, đều ra hai ở đường chéo và không ở nơi khác. Vậy P nghịch đảo bằng một phần hai nhân ma trận phụ hợp." },
          { html: R`$$\operatorname{adj}P\cdot AP=\begin{pmatrix}1&1&-1\\-1&1&1\\1&-1&1\end{pmatrix}\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}=\begin{pmatrix}4&2&2\\0&2&2\\0&0&0\end{pmatrix}$$`,
            say: "Bước cuối, nhân ma trận phụ hợp với A P đã có ở ý hai. Dòng một: một nhân hai cộng một nhân hai trừ một nhân không, bằng bốn; một cộng hai trừ một bằng hai; một cộng hai trừ một bằng hai. Dòng hai: trừ hai cộng hai cộng không bằng không; trừ một cộng hai cộng một bằng hai; và hai. Dòng ba: hai trừ hai cộng không bằng không; một trừ hai cộng một bằng không; và không." },
          { html: R`$$M_{\mathcal C}^{\mathcal C}(f)=\frac12\begin{pmatrix}4&2&2\\0&2&2\\0&0&0\end{pmatrix}=\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$$<div class="callout">Quên chia cho $\det P=2$ là lỗi hay gặp.</div>`,
            say: "Chia mỗi phần tử cho hai, vì P nghịch đảo có hệ số một phần hai. Ta được dòng một hai, một, một; dòng hai không, một, một; dòng ba không, không, không. Trùng với cách một. Nhưng nhìn lại: cách hai mất tới sáu phút, với chín định thức con và nhiều phép nhân, nhiều chỗ để sai dấu. Em sẽ thấy cách ba và cách bốn gọn hơn." }
        ]}
      ]},

      /* ================= Ý 3 — CÁCH 3 ================= */
      { sec: "Ý 3 — Cách 3: P⁻¹ bằng Gauss–Jordan", title: "Khử (P | I) rồi nhân (≈ 6 phút)", scenes: [
        { title: "Khử (P | I) → (I | P⁻¹)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 3</span>Khử Gauss–Jordan $(P\mid I_3)$ để tìm $P^{-1}$, rồi nhân $P^{-1}(AP)$.</div>`,
            say: "Cách ba: P nghịch đảo tìm bằng Gauss Jordan. Em hãy dừng video và thử: ghép P với ma trận đơn vị cấp ba, khử cho khối trái thành ma trận đơn vị. Khối phải sẽ là P nghịch đảo. Xong rồi mới nhân với A P. Chú ý đã có P nghịch đảo từ cách hai để em kiểm tra.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">$(P\mid I_3)$ — mỗi dòng viết ngang</span><div class="step"><b class="n">D1</b><span>$(1\ 0\ 1\mid 1\ 0\ 0)$</span></div><div class="step"><b class="n">D2</b><span>$(1\ 1\ 0\mid 0\ 1\ 0)$</span></div><div class="step"><b class="n">D3</b><span>$(0\ 1\ 1\mid 0\ 0\ 1)$</span></div></div>`,
            say: "Lập sơ đồ ba dòng. D một: một, không, một, vạch, một, không, không. D hai: một, một, không, vạch, không, một, không. D ba: không, một, một, vạch, không, không, một. Khối bên trái là P, khối bên phải là ma trận đơn vị cấp ba. Vì sáu cột khó nhìn, ta chỉ viết các dòng thay đổi ở mỗi bước." },
          { html: R`<div class="step"><b class="n">D2</b><span>$D_2\to D_2-D_1$: $(0\ 1\ -1\mid -1\ 1\ 0)$</span></div><div class="step"><b class="n">D3</b><span>$D_3\to D_3-D_2$: $(0\ 0\ \ 2\mid \ \ 1\ -1\ 1)$</span></div>`,
            say: "Phép biến đổi một: D hai trừ D một. Một trừ một bằng không; một trừ không bằng một; không trừ một bằng trừ một; rồi không trừ một bằng trừ một, một trừ không bằng một, không trừ không bằng không. D hai mới là không, một, trừ một, vạch, trừ một, một, không. Phép hai: D ba trừ D hai mới. Không, không, hai, vạch, một, trừ một, một." },
          { html: R`<div class="step"><b class="n">D3</b><span>$D_3\to\tfrac12D_3$: $(0\ 0\ 1\mid \tfrac12\ -\tfrac12\ \tfrac12)$</span></div><div class="step"><b class="n">D1</b><span>$D_1\to D_1-D_3$: $(1\ 0\ 0\mid \tfrac12\ \ \tfrac12\ -\tfrac12)$</span></div><div class="step"><b class="n">D2</b><span>$D_2\to D_2+D_3$: $(0\ 1\ 0\mid -\tfrac12\ \ \tfrac12\ \ \tfrac12)$</span></div>`,
            say: "Phép ba: chia D ba cho hai, được không, không, một, vạch, một phần hai, trừ một phần hai, một phần hai. Phép bốn: D một trừ D ba: một, không, không, vạch, một trừ một phần hai bằng một phần hai; không cộng một phần hai bằng một phần hai; không trừ một phần hai bằng trừ một phần hai. Phép năm: D hai cộng D ba: không, một, không, vạch, trừ một cộng một phần hai bằng trừ một phần hai; một trừ một phần hai bằng một phần hai; không cộng một phần hai bằng một phần hai." },
          { html: R`$$P^{-1}=\dfrac12\begin{pmatrix}1&1&-1\\-1&1&1\\1&-1&1\end{pmatrix}$$<div class="callout">Trùng $\frac12\operatorname{adj}P$ ở Cách 2 ✔ — nhưng chỉ cần <b>5 phép biến đổi dòng</b>, không phải 9 định thức con.</div>`,
            say: "Khối bên phải là P nghịch đảo, bằng một phần hai nhân ma trận một, một, trừ một; trừ một, một, một; một, trừ một, một. Trùng khớp với một phần hai ma trận phụ hợp ở cách hai. Nhưng ở đây ta chỉ cần năm phép biến đổi dòng, với toàn số đơn giản, thay vì chín định thức con. Phép nhân P nghịch đảo với A P làm giống hệt cách hai, nên ta không lặp lại." },
          { html: R`$$M_{\mathcal C}^{\mathcal C}(f)=P^{-1}(AP)=\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$$`,
            say: "Nhân P nghịch đảo với A P như ở cách hai, ta được kết quả hai, một, một; không, một, một; không, không, không. Cách ba mất khoảng sáu phút: năm phép khử cộng với một phép nhân ba nhân ba. Nó ít sai dấu hơn phụ hợp, nhưng vẫn phải tìm P nghịch đảo rồi nhân ma trận. Cách bốn sẽ bỏ luôn bước tìm P nghịch đảo." }
        ]}
      ]},

      /* ================= Ý 3 — CÁCH 4 ================= */
      { sec: "Ý 3 — Cách 4: khử (P | AP) một lần", title: "Không cần P⁻¹ — cách tối ưu (≈ 4 phút)", scenes: [
        { title: "Khử (P | AP) → (I | P⁻¹AP)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 4</span>Ghép $P$ với $AP=M_{\mathcal C}^{\mathcal B}(f)$ ở ý 2 và khử Gauss–Jordan để khối trái thành $I_3$.</div>`,
            say: "Cách bốn, cách tối ưu. Em hãy dừng video và thử: ghép P với A P, mà em đã có từ ý hai, rồi khử Gauss Jordan cho khối bên trái thành ma trận đơn vị cấp ba. Khối bên phải sẽ ra thẳng kết quả. Số phép biến đổi dòng bằng đúng khi tìm P nghịch đảo, nhưng ta không phải nhân thêm.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">$(P\mid AP)$ — mỗi dòng viết ngang</span><div class="step"><b class="n">D1</b><span>$(1\ 0\ 1\mid 2\ 1\ 1)$</span></div><div class="step"><b class="n">D2</b><span>$(1\ 1\ 0\mid 2\ 2\ 2)$</span></div><div class="step"><b class="n">D3</b><span>$(0\ 1\ 1\mid 0\ 1\ 1)$</span></div></div>`,
            say: "Lập sơ đồ. Ba cột bên trái là P: D một một, không, một; D hai một, một, không; D ba không, một, một. Ba cột bên phải là A P: D một hai, một, một; D hai hai, hai, hai; D ba không, một, một. Đây chính là ma trận M nguồn C đích B mà ta đã tìm ở ý hai, nên không phải tính gì thêm." },
          { html: R`<div class="step"><b class="n">D2</b><span>$D_2\to D_2-D_1$: $(0\ 1\ -1\mid 0\ 1\ 1)$</span></div><div class="step"><b class="n">D3</b><span>$D_3\to D_3-D_2$: $(0\ 0\ \ 2\mid 0\ 0\ 0)$</span></div>`,
            say: "Phép một: D hai trừ D một. Một trừ một bằng không; một trừ không bằng một; không trừ một bằng trừ một; hai trừ hai bằng không; hai trừ một bằng một; hai trừ một bằng một. D hai mới là không, một, trừ một, vạch, không, một, một. Phép hai: D ba trừ D hai mới: không, không, hai, vạch, không trừ không, một trừ một, một trừ một, tức không, không, không." },
          { html: R`<div class="step"><b class="n">D3</b><span>$D_3\to\tfrac12D_3$: $(0\ 0\ 1\mid 0\ 0\ 0)$</span></div><div class="step"><b class="n">D1</b><span>$D_1\to D_1-D_3$: $(1\ 0\ 0\mid 2\ 1\ 1)$</span></div><div class="step"><b class="n">D2</b><span>$D_2\to D_2+D_3$: $(0\ 1\ 0\mid 0\ 1\ 1)$</span></div>`,
            say: "Phép ba: chia D ba cho hai, được không, không, một, vạch, không, không, không. Phép bốn: D một trừ D ba, vì D ba có vế phải toàn không nên D một chỉ đổi ở khối trái: một, không, không, vạch, hai, một, một. Phép năm: D hai cộng D ba, vế phải vẫn là không, một, một, khối trái thành không, một, không. Khối bên trái đã là ma trận đơn vị." },
          { html: R`<div class="box sum"><span class="lbl">Khối phải là $P^{-1}AP$ — kết quả ngay</span>$$M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$$</div>`,
            say: "Khối bên phải chính là kết quả: hai, một, một; không, một, một; không, không, không. Trùng với ba cách trước. Cách bốn mất khoảng bốn phút, và rất gọn: không cần định thức, không cần nghịch đảo, không phải nhân hai ma trận ba nhân ba. Vì dòng ba của A P rất đẹp, nhiều phép khử chỉ là tính trên các số không." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Ghi chú</b></td></tr><tr><td>1. Tọa độ trực tiếp</td><td>Ch. III</td><td>≈ 5 phút</td><td>giải hệ 1 lần</td></tr><tr><td>2. $P^{-1}$ phụ hợp</td><td>Ch. V, IV §2.3</td><td>≈ 6 phút</td><td>9 định thức con</td></tr><tr><td>3. $P^{-1}$ Gauss–Jordan</td><td>Ch. II</td><td>≈ 6 phút</td><td>5 phép khử + nhân</td></tr><tr><td>4. Khử $(P\mid AP)$</td><td>Ch. II, IV §2.2</td><td>≈ 4 phút</td><td>không cần $P^{-1}$</td></tr></table>`,
            say: "Bảng so sánh, bốn cách cho ma trận M nguồn C đích C. Cách một dùng chương ba, khoảng năm phút. Cách hai dùng chương năm và công thức hợp, khoảng sáu phút, vì chín định thức con. Cách ba dùng chương hai, cũng khoảng sáu phút: năm phép khử rồi một phép nhân. Cách bốn dùng chương hai, khoảng bốn phút, nhanh nhất vì không cần nghịch đảo và đã có sẵn A P." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Làm $M_{\mathcal C}^{\mathcal B}=AP$ trước (chỉ là các $f(c_j)$), rồi <b>Cách 4</b>: khử $(P\mid AP)\to(I\mid P^{-1}AP)$. <b>Không cần $P^{-1}$</b>, không phải nhân thêm.</div>`,
            say: "Cho bài này, cách tối ưu là cách bốn. Làm ý hai trước, vì nó chỉ là tính f của ba vectơ của C, ta được A P. Rồi khử P ghép A P thẳng ra M nguồn C đích C. Không cần nghịch đảo, không cần định thức, không phải nhân hai ma trận ba nhân ba. Bốn phút cho cả ba ma trận. Cách một cũng ổn nếu em thích dùng công thức tọa độ, vì hệ đối xứng nên giải nhanh." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chọn cách tìm $P^{-1}$ hoặc $P^{-1}AP$</span>① $2\times2$ ⇒ <b>phụ hợp</b> (1 công thức, vài giây).<br>② $3\times3$ trở lên ⇒ <b>Gauss–Jordan</b>, tốt nhất là $(P\mid AP)$.<br>③ Phụ hợp $3\times3$ cần 9 định thức con ⇒ dễ sai dấu, <b>tránh</b> khi thi.</div>`,
            say: "Quy tắc chung. Một: ma trận hai nhân hai thì dùng phụ hợp, đúng như ở ví dụ mẫu. Hai: từ ba nhân ba trở lên thì dùng Gauss Jordan, và tốt nhất là ghép P với A P để khỏi tìm nghịch đảo. Ba: phụ hợp cỡ ba nhân ba cần chín định thức con, dễ sai dấu và dễ quên chuyển vị, nên khi thi hãy tránh. Còn nếu đề chỉ hỏi P nghịch đảo thì ghép P với ma trận đơn vị." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Hai cột giống nhau</span>$f(c_2)=f(c_3)$ ⇒ hai cột cuối của $M_{\mathcal C}^{\mathcal B}$ <b>và</b> của $M_{\mathcal C}^{\mathcal C}$ giống nhau ⇒ $\det=0$ (khớp với $\det A=0$).<br>Vì $c_2-c_3=(-1,1,0)\in\operatorname{Ker}f$: $f(-1,1,0)=(0,0,0)$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Hiệu c hai trừ c ba bằng trừ một, một, không, và f của vectơ này bằng trừ một cộng một, trừ một cộng một cộng không, không, tức không, không, không. Nên vectơ này thuộc nhân của f, và f của c hai bằng f của c ba. Hệ quả: hai cột cuối của cả hai ma trận bằng nhau, định thức bằng không, khớp với định thức của A bằng không. Nếu kết quả của em có hai cột cuối khác nhau thì sai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: $PM=AP$</span>$$\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}=\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}=AP\ \checkmark$$</div>`,
            say: "Mẹo thử lại thứ hai, hai mươi giây: nhân P với kết quả phải ra A P. Dòng một của P là một, không, một nhân với các cột của M ra hai, một, một. Dòng hai là một, một, không ra hai, hai, hai. Dòng ba là không, một, một ra không, một, một. Đúng bằng A P. Kiểm tra này chỉ dùng một phép nhân, không dùng nghịch đảo, nên không bị lỗi lây từ bước tìm P nghịch đảo." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — quy ước chỉ số và thứ tự</span>$M_{\mathcal C}^{\mathcal B}$: dưới = nguồn $\mathcal C$, trên = đích $\mathcal B$ ⇒ $AP$ (không phải $P^{-1}A$). Và $M_{\mathcal C}^{\mathcal C}=P^{-1}AP$, <b>không phải</b> $PAP^{-1}$.</div>`,
            say: "Bẫy thứ nhất, về quy ước. M nguồn C đích B nhận tọa độ trong C và trả kết quả trong cơ sở chính tắc, nên bằng A P, chứ không phải P nghịch đảo A. Còn P nghịch đảo A là M nguồn B đích C, một ma trận khác. Và M nguồn C đích C bằng P nghịch đảo A P, không phải P A P nghịch đảo. Cách nhớ: P đứng sát A ở bên phải để chuyển tọa độ vào, P nghịch đảo đứng ngoài cùng để chuyển kết quả ra." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — phụ hợp và $P$ xếp dòng</span>• Quên <b>chuyển vị</b> ma trận phần bù đại số, hoặc quên dấu bàn cờ $(-1)^{i+j}$.<br>• Quên chia cho $\det P=2$.<br>• $P$ phải xếp theo <b>cột</b>. Ở bài này $\,{}^tP\neq P$, nên xếp dòng cho kết quả sai.</div>`,
            say: "Bẫy thứ hai gồm ba lỗi. Một: ở cách hai, quên chuyển vị ma trận phần bù đại số, hoặc quên dấu bàn cờ trừ một mũ i cộng j. Hai: quên chia cho định thức bằng hai, nên kết quả gấp đôi. Ba: xếp các vectơ của C thành dòng thay vì cột của P. Khác với ví dụ mẫu, ở bài này P chuyển vị khác P nên lỗi này lộ ra ngay, và kết quả sai hoàn toàn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 10", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$M_{\mathcal B}^{\mathcal B}=\begin{pmatrix}1&1&0\\1&1&1\\0&0&1\end{pmatrix}$, $M_{\mathcal C}^{\mathcal B}=\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}$, $M_{\mathcal C}^{\mathcal C}=\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$</div>`,
            say: "Tóm tắt Bài mười. M nguồn B đích B là một, một, không; một, một, một; không, không, một. M nguồn C đích B là hai, một, một; hai, hai, hai; không, một, một. M nguồn C đích C là hai, một, một; không, một, một; không, không, không. Phương pháp: A đọc theo dòng, A P là các cột f của c j, rồi khử P ghép A P cho ra M nguồn C đích C." },
          { html: R`<div class="callout">🎯 Đề thi: $A$ → $AP$ (các $f(c_j)$) → khử <b>$(P\mid AP)$</b>; $2\times2$ thì phụ hợp, $\ge3\times3$ thì Gauss–Jordan; thử lại bằng $PM=AP$ và hai cột giống nhau.</div>`,
            say: "Chiến lược thi. Làm theo thứ tự A, rồi A P bằng cách tính f của các vectơ của C, rồi khử P ghép A P. Nhớ quy tắc chọn: hai nhân hai dùng phụ hợp, từ ba nhân ba dùng Gauss Jordan. Thử lại bằng P nhân M bằng A P, và để ý các cột trùng nhau. Chúc em làm tốt bài thi, và hẹn gặp ở các video tiếp theo của chương bốn." }
        ]}
      ]}
    ]
  };
})();
