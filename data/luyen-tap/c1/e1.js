/* Video giải bài — Chương 1, e1: Bài 1 — Giáo trình (lập phương trình mặt phẳng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e1"] = {
    id: "g-e1", title: "Bài 1 — Lập phương trình mặt phẳng: tích hữu hướng, định thức, giải hệ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 1 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Lập phương trình mặt phẳng:<br>a) Qua $M_0(3,-1,4)$, có các vector chỉ phương $\vec u=(1,3,-1)$, $\vec v=(-1,2,2)$.<br>b) Qua $A(4,-1,3)$, $B(3,2,1)$, $C(-1,3,2)$.<br>c) Qua $A(a,0,0)$, $B(0,b,0)$, $C(0,0,c)$.</div>`,
            say: "Chào em. Đây là video bài một, chương một. Đề yêu cầu lập phương trình mặt phẳng, ba ý. Ý a: qua điểm M không, có hai chỉ phương u và v. Ý b: qua ba điểm A, B, C cụ thể. Ý c: qua ba điểm trên ba trục tọa độ, tọa độ là các chữ a, b, c." },
          { html: R`<div class="chips"><span class="chip c1">a) điểm + 2 chỉ phương</span><span class="chip c2">b) 3 điểm cụ thể</span><span class="chip c3">c) 3 điểm có chữ $a,b,c$</span></div><div class="callout">Cả ba ý cùng một ý tưởng: tìm <b>vector pháp</b> $\vec n$. Ý c còn phải <b>xét điều kiện</b> của $a,b,c$.</div>`,
            say: "Thầy gạch chân ba điều. Một: cả ba ý cùng một ý tưởng, là tìm vector pháp. Hai: ý b và ý c cho ba điểm, nên ta tự tạo hai vector chỉ phương. Ba: ý c có chữ a, b, c, nên phải nói rõ khi nào mặt phẳng tồn tại và khi nào dùng được phương trình đoạn chắn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 — lập phương trình mặt phẳng", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 6 — Mặt phẳng</span>Mặt phẳng $=$ <b>1 điểm $+$ 1 vector pháp $\vec n$</b>. Cho hai chỉ phương $\vec u,\vec v$ thì $\vec n=\vec u\times\vec v$. Cho ba điểm thì $\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AC}$.</div>`,
            say: "Đây là dạng sáu: lập phương trình mặt phẳng. Nhớ một câu: mặt phẳng bằng một điểm cộng một vector pháp. Đề cho hai chỉ phương u và v thì vector pháp là tích hữu hướng của u và v. Đề cho ba điểm A, B, C thì lấy hai chỉ phương là vector AB và vector AC." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tích hữu hướng — Ch. I §3.6</span><span class="chip c2">Cách 2: định thức — Ch. I §3.7, Ch. V</span><span class="chip c3">Cách 3: giải hệ — Ch. II §3.5</span></div>`,
            say: "Bài này có nhiều cách, thầy làm từng cách cho từng ý. Cách một: tích hữu hướng, chương một mục ba chấm sáu, nhanh nhất. Cách hai: định thức, chương một và chương năm. Cách ba: giải hệ, chương hai. Ý b còn có định thức cấp bốn, ý c còn có phương trình đoạn chắn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Phương trình mặt phẳng, tích hữu hướng, định thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 — Phương trình mặt phẳng</span>$P$ qua $M_0$, chỉ phương $\vec u,\vec v$ không song song:<br>$M\in P\iff(\overrightarrow{M_0M},\vec u,\vec v)=0$.<br>Với $\vec n=\vec u\times\vec v=(A,B,C)$:</div>$$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$$`,
            say: "Lý thuyết thứ nhất, chương một, mục bốn chấm hai. Mặt phẳng qua M không, có hai chỉ phương u và v không song song. M thuộc mặt phẳng khi ba vector M không M, u, v đồng phẳng, tức tích hỗn hợp bằng không. Gọi n là tích hữu hướng của u và v, tọa độ A, B, C. Phương trình là A nhân x trừ x không, cộng B nhân y trừ y không, cộng C nhân z trừ z không, bằng không." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §3.6 — Tích hữu hướng, “che cột”</span>Viết hai hàng $\begin{matrix}u_1&u_2&u_3\\v_1&v_2&v_3\end{matrix}$. Che cột $k$, lấy định thức cấp 2 còn lại; <b>thành phần giữa đổi dấu</b>.</div>$$\vec u\times\vec v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$$`,
            say: "Lý thuyết thứ hai, chương một, mục ba chấm sáu: tích hữu hướng. Công thức đầy đủ khó nhớ, nên em dùng mẹo che cột. Viết hai hàng tọa độ thẳng cột. Thành phần thứ nhất: che cột một, lấy định thức cấp hai phần còn lại. Thành phần thứ ba: che cột ba. Thành phần giữa: che cột hai, lấy định thức rồi đổi dấu. Đổi dấu thành phần giữa là điều phải nhớ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.7 · Ch. V §3.2 — Tích hỗn hợp là định thức</span>$(\vec w,\vec u,\vec v)=\begin{vmatrix}w_1&w_2&w_3\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}$, khai triển theo dòng 1 với dấu $+,-,+$.<br>Trừ bội của một dòng vào dòng khác: định thức <b>không đổi</b>.</div>`,
            say: "Lý thuyết thứ ba, chương một mục ba chấm bảy và chương năm mục ba chấm hai. Tích hỗn hợp chính là định thức cấp ba của tọa độ. Khai triển theo dòng một, dấu cộng, trừ, cộng; các định thức cấp hai nhân với dòng một đúng là các số che cột. Thêm một tính chất: trừ dòng này cho dòng kia thì định thức không đổi, ta cần nó ở định thức cấp bốn." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5 — Hệ thuần nhất</span>Hệ $2$ phương trình, $3$ ẩn, vế phải $0$: luôn có <b>vô số nghiệm</b>. Chọn một ẩn, giải hai ẩn còn lại theo ẩn đó.</div><div class="callout">$\vec n\perp\vec u,\vec v\iff\langle\vec n,\vec u\rangle=\langle\vec n,\vec v\rangle=0$ — chính là một hệ thuần nhất.</div>`,
            say: "Lý thuyết thứ tư, chương hai mục ba chấm năm: hệ thuần nhất. Hệ hai phương trình ba ẩn với vế phải bằng không luôn có vô số nghiệm tỉ lệ nhau; ta chọn một ẩn rồi giải hai ẩn còn lại. Dùng được vì n vuông góc với u và v nghĩa là hai tích vô hướng bằng không." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: Tích hữu hướng", title: "Che cột rồi viết phương trình (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Tính $\vec n=\vec u\times\vec v$ bằng cách che cột, rồi viết phương trình mặt phẳng qua $M_0(3,-1,4)$ và khai triển.</div>`,
            say: "Ý a, cách một: tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Tính vector pháp n bằng che cột, rồi viết phương trình qua điểm M không và khai triển gọn. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Viết hai hàng thẳng cột; che cột 1</span></div>$$\begin{matrix}1&3&-1\\-1&2&2\end{matrix}$$$$n_1=\begin{vmatrix}3&-1\\2&2\end{vmatrix}$$$$=3\cdot2-(-1)\cdot2=8$$`,
            say: "Bước một. Hàng trên là u: một, ba, trừ một. Hàng dưới là v: trừ một, hai, hai. Che cột một, còn ba, trừ một ở trên và hai, hai ở dưới. Định thức bằng ba nhân hai, trừ, trừ một nhân hai. Sáu trừ trừ hai bằng tám. Vậy n một bằng tám." },
          { html: R`<div class="step"><b class="n">2</b><span>Che cột 2, rồi <b>đổi dấu</b></span></div>$$n_2=-\begin{vmatrix}1&-1\\-1&2\end{vmatrix}$$$$=-\bigl(1\cdot2-(-1)(-1)\bigr)=-1$$`,
            say: "Bước hai. Che cột hai, giữ cột một và cột ba: hàng trên một, trừ một; hàng dưới trừ một, hai. Định thức bằng một nhân hai, trừ, trừ một nhân trừ một, tức hai trừ một, bằng một. Đây là thành phần giữa nên phải đổi dấu: n hai bằng trừ một. Quên đổi dấu ở đây là lỗi phổ biến nhất." },
          { html: R`<div class="step"><b class="n">3</b><span>Che cột 3</span></div>$$n_3=\begin{vmatrix}1&3\\-1&2\end{vmatrix}$$$$=1\cdot2-3\cdot(-1)=5$$`,
            say: "Bước ba. Che cột ba: hàng trên một, ba; hàng dưới trừ một, hai. Định thức bằng một nhân hai, trừ ba nhân trừ một. Hai trừ trừ ba, bằng hai cộng ba, bằng năm. Vậy n ba bằng năm." },
          { html: R`$$\vec n=(8,-1,5)$$<div class="box ex"><span class="lbl">Thử 10 giây</span>$\langle\vec n,\vec u\rangle=8-3-5=0$ ✔ &nbsp; $\langle\vec n,\vec v\rangle=-8-2+10=0$ ✔</div>`,
            say: "Bước bốn, thử lại ngay. Vector pháp phải vuông góc với cả u và v. n nhân u: tám, cộng trừ ba, cộng trừ năm, bằng không. n nhân v: trừ tám, trừ hai, cộng mười, bằng không. Hai con số không này cho em yên tâm đi tiếp." },
          { html: R`<div class="step"><b class="n">5</b><span>Viết phương trình qua $M_0(3,-1,4)$</span></div>$$8(x-3)-(y+1)+5(z-4)=0$$<div class="callout">$y_0=-1$ nên $y-y_0=y+1$.</div>`,
            say: "Bước năm, viết phương trình theo mục bốn chấm hai: tám nhân x trừ ba, trừ một nhân y cộng một, cộng năm nhân z trừ bốn, bằng không. Chú ý y không bằng trừ một, nên y trừ y không thành y cộng một. Sai dấu chỗ này rất hay gặp." },
          { html: R`$$8x-24-y-1+5z-20=0\iff 8x-y+5z-45=0$$<div class="box ex"><span class="lbl">Thử $M_0$</span>$24+1+20-45=0$ ✔</div>`,
            say: "Bước sáu, khai triển: trừ hai mươi bốn, trừ một, trừ hai mươi, bằng trừ bốn mươi lăm. Phương trình là tám x trừ y cộng năm z trừ bốn mươi lăm bằng không. Thử bằng M không: hai mươi bốn cộng một cộng hai mươi trừ bốn mươi lăm bằng không. Cách một mất khoảng hai phút." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: Định thức", title: "Tích hỗn hợp bằng không (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Viết điều kiện $M\in P$ bằng định thức cấp 3 rồi khai triển theo dòng 1.</div>`,
            say: "Ý a, cách hai: định thức. Em hãy dừng video và thử làm theo cách này trước. Viết định thức cấp ba với dòng một là M không M, hai dòng sau là u và v, rồi khai triển theo dòng một. Xong em bấm tiếp.", wait: 60 },
          { html: R`$$\begin{vmatrix}x-3&y+1&z-4\\1&3&-1\\-1&2&2\end{vmatrix}=0$$<div class="callout">Dòng 1: $\overrightarrow{M_0M}=(x-3,y+1,z-4)$. Dòng 2, 3: $\vec u$, $\vec v$.</div>`,
            say: "Theo mục bốn chấm hai, tích hỗn hợp của M không M, u, v bằng không. M không M có tọa độ x trừ ba, y cộng một, z trừ bốn. Dòng hai là u: một, ba, trừ một. Dòng ba là v: trừ một, hai, hai. Theo chương năm, tích hỗn hợp chính là định thức cấp ba này." },
          { html: R`<div class="step"><b class="n">1</b><span>$(x-3)\cdot\begin{vmatrix}3&-1\\2&2\end{vmatrix}=8(x-3)$</span></div><div class="step"><b class="n">2</b><span>$-(y+1)\cdot\begin{vmatrix}1&-1\\-1&2\end{vmatrix}=-(y+1)$</span></div><div class="step"><b class="n">3</b><span>$(z-4)\cdot\begin{vmatrix}1&3\\-1&2\end{vmatrix}=5(z-4)$</span></div>$$8x-y+5z-45=0$$<div class="callout">Các số ở dòng 1 chính là $\vec u\times\vec v=(8,-1,5)$. Cách 2 $=$ Cách 1 viết bằng định thức.</div>`,
            say: "Khai triển theo dòng một, dấu cộng, trừ, cộng. Hệ số của x trừ ba là định thức che cột một, bằng tám. Hệ số của y cộng một là định thức che cột hai, bằng một, đã có dấu trừ đứng trước. Hệ số của z trừ bốn là định thức che cột ba, bằng năm. Ba số tám, một, năm chính là ba số ở cách một. Ra tám x trừ y cộng năm z trừ bốn mươi lăm bằng không. Cách hai là cách một viết bằng định thức, không nhanh hơn." }
        ]}
      ]},

      /* ================= Ý a) — CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: Giải hệ", title: "Vector pháp vuông góc với hai chỉ phương (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Đặt $\vec n=(A,B,C)$, viết $\vec n\perp\vec u$ và $\vec n\perp\vec v$ thành hệ, giải theo một ẩn.</div>`,
            say: "Ý a, cách ba: giải hệ, dành cho em chưa nhớ công thức tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Đặt n bằng A, B, C, viết n vuông góc với u và với v thành hai phương trình, rồi giải theo một ẩn.", wait: 60 },
          { html: R`$$\begin{cases}A+3B-C=0\\-A+2B+2C=0\end{cases}$$<div class="callout">$\langle\vec n,\vec u\rangle=0$, $\langle\vec n,\vec v\rangle=0$ — hệ thuần nhất, Ch. II §3.5.</div>`,
            say: "Vì n vuông góc với u: A cộng ba B trừ C bằng không. Vì n vuông góc với v: trừ A, cộng hai B, cộng hai C bằng không. Đây là hệ thuần nhất hai phương trình ba ẩn, ta chỉ cần một nghiệm khác không." },
          { html: R`$$5B+C=0\implies C=-5B$$$$A=-3B+C=-3B-5B=-8B$$`,
            say: "Cộng hai phương trình vế theo vế: A trừ A bằng không, ba B cộng hai B bằng năm B, trừ C cộng hai C bằng C. Được năm B cộng C bằng không, suy ra C bằng trừ năm B. Thế vào phương trình đầu: A bằng trừ ba B cộng C, bằng trừ tám B." },
          { html: R`$$B=-1\implies\vec n=(8,-1,5)$$$$8x-y+5z-45=0$$<div class="callout">Chọn $B=1$ ra $(-8,1,-5)$ — cũng đúng, vì $\vec n$ không duy nhất.</div>`,
            say: "Chọn B bằng trừ một, được A bằng tám, C bằng năm. Vậy n bằng tám, trừ một, năm, phương trình vẫn là tám x trừ y cộng năm z trừ bốn mươi lăm bằng không. Chọn B bằng một cũng đúng, ra vector đối. Cách ba mất khoảng ba phút." }
        ]}
      ]},

      /* ================= Ý b) — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: Tích hữu hướng", title: "Tích hữu hướng của AB và AC (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Qua $A(4,-1,3)$, $B(3,2,1)$, $C(-1,3,2)$: tính $\overrightarrow{AB}$, $\overrightarrow{AC}$, tích hữu hướng, viết phương trình và thử $B$, $C$.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Tính vector AB và AC, ngọn trừ gốc, rồi tích hữu hướng, viết phương trình qua A và thử lại bằng hai điểm B, C. Nhớ đổi dấu thành phần giữa.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=(3-4,\ 2+1,\ 1-3)=(-1,3,-2)$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{AC}=(-1-4,\ 3+1,\ 2-3)=(-5,4,-1)$</span></div>`,
            say: "Vector AB bằng B trừ A: ba trừ bốn bằng trừ một, hai trừ trừ một bằng ba, một trừ ba bằng trừ hai. Vậy AB bằng trừ một, ba, trừ hai. Vector AC: trừ một trừ bốn bằng trừ năm, ba cộng một bằng bốn, hai trừ ba bằng trừ một. Vậy AC bằng trừ năm, bốn, trừ một. Hai vector không tỉ lệ nên ba điểm không thẳng hàng." },
          { html: R`$$\begin{matrix}-1&3&-2\\-5&4&-1\end{matrix}$$$$n_1=\begin{vmatrix}3&-2\\4&-1\end{vmatrix}$$$$=3(-1)-(-2)4=-3+8=5$$`,
            say: "Che cột một: hàng trên ba, trừ hai; hàng dưới bốn, trừ một. Định thức bằng ba nhân trừ một, trừ, trừ hai nhân bốn. Trừ ba, trừ trừ tám, tức trừ ba cộng tám, bằng năm. Vậy n một bằng năm." },
          { html: R`$$n_2=-\begin{vmatrix}-1&-2\\-5&-1\end{vmatrix}$$$$=-\bigl((-1)(-1)-(-2)(-5)\bigr)=-(1-10)=9$$`,
            say: "Che cột hai: hàng trên trừ một, trừ hai; hàng dưới trừ năm, trừ một. Định thức bằng trừ một nhân trừ một, trừ, trừ hai nhân trừ năm; tức một trừ mười, bằng trừ chín. Thành phần giữa đổi dấu, nên n hai bằng chín." },
          { html: R`$$n_3=\begin{vmatrix}-1&3\\-5&4\end{vmatrix}$$$$=(-1)4-3(-5)=-4+15=11$$$$\vec n=(5,9,11)$$`,
            say: "Che cột ba: hàng trên trừ một, ba; hàng dưới trừ năm, bốn. Định thức bằng trừ một nhân bốn, trừ ba nhân trừ năm, tức trừ bốn cộng mười lăm, bằng mười một. Vậy vector pháp n bằng năm, chín, mười một." },
          { html: R`$$5(x-4)+9(y+1)+11(z-3)=0$$$$5x+9y+11z-44=0$$`,
            say: "Viết phương trình qua A bốn, trừ một, ba: năm nhân x trừ bốn, cộng chín nhân y cộng một, cộng mười một nhân z trừ ba, bằng không. Các số: trừ hai mươi, cộng chín, trừ ba mươi ba, bằng trừ bốn mươi bốn. Phương trình là năm x cộng chín y cộng mười một z trừ bốn mươi bốn bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Thử 20 giây</span>$B$: $15+18+11-44=0$ ✔<br>$C$: $-5+27+22-44=0$ ✔</div><div class="callout">Cách 1 $\approx$ 3 phút. Thử bằng hai điểm còn lại là kiểm tra mạnh nhất.</div>`,
            say: "Thử bằng hai điểm còn lại, vì A đã dùng để viết phương trình. Điểm B: mười lăm, cộng mười tám, cộng mười một, trừ bốn mươi bốn, bằng không. Điểm C: trừ năm, cộng hai mươi bảy, cộng hai mươi hai, trừ bốn mươi bốn, bằng không. Cả hai đều đúng." }
        ]}
      ]},

      /* ================= Ý b) — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: Thay ba điểm", title: "Hệ thuần nhất 3 phương trình, 4 ẩn (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Thay tọa độ $A,B,C$ vào $Ax+By+Cz+D=0$, khử $D$ bằng cách trừ từng cặp, giải theo $C$.</div>`,
            say: "Ý b, cách hai: thay ba điểm vào phương trình tổng quát. Em hãy dừng video và thử làm theo cách này trước. Viết ba phương trình, khử D bằng cách trừ từng cặp, rồi giải theo một ẩn. Cách này dài, nhiều phân số, để em thấy vì sao người ta thích tích hữu hướng.", wait: 60 },
          { html: R`$$\begin{cases}4A-B+3C+D=0\\3A+2B+C+D=0\\-A+3B+2C+D=0\end{cases}$$<div class="callout">3 phương trình, 4 ẩn, vế phải $0$ ⇒ vô số nghiệm (Ch. II §3.5).</div>`,
            say: "Thay lần lượt ba điểm. Điểm A cho bốn A trừ B cộng ba C cộng D bằng không. Điểm B cho ba A cộng hai B cộng C cộng D bằng không. Điểm C cho trừ A cộng ba B cộng hai C cộng D bằng không. Ba phương trình bốn ẩn, vế phải không, nên có vô số nghiệm." },
          { html: R`$$\begin{cases}A-3B+2C=0\\4A-B-C=0\end{cases}$$<div class="callout">Phương trình 1 $-$ phương trình 2, rồi phương trình 2 $-$ phương trình 3: $D$ biến mất.</div>`,
            say: "Phương trình một trừ phương trình hai: bốn A trừ ba A bằng A; trừ B trừ hai B bằng trừ ba B; ba C trừ C bằng hai C. Được A trừ ba B cộng hai C bằng không. Phương trình hai trừ phương trình ba cho bốn A trừ B trừ C bằng không. Hai phương trình mới không còn D." },
          { html: R`$$B=4A-C\implies -11A+5C=0$$$$A=\dfrac5{11}C$$$$B=4A-C=\dfrac9{11}C$$`,
            say: "Từ phương trình sau, rút B bằng bốn A trừ C. Thế vào phương trình trước: A trừ mười hai A, cộng ba C, cộng hai C, bằng không. Trừ mười một A cộng năm C bằng không, nên A bằng năm phần mười một C. Rồi B bằng hai mươi phần mười một C trừ C, bằng chín phần mười một C." },
          { html: R`$$D=-4A+B-3C=-4C$$$$C=11\implies(A,B,C,D)=(5,9,11,-44)$$`,
            say: "D bằng trừ bốn A, cộng B, trừ ba C. Trừ hai mươi phần mười một cộng chín phần mười một bằng trừ một; trừ một trừ ba bằng trừ bốn. Vậy D bằng trừ bốn C. Chọn C bằng mười một, được năm, chín, mười một, trừ bốn mươi tư. Cùng đáp số, nhưng mất khoảng năm phút." }
        ]}
      ]},

      /* ================= Ý b) — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: Định thức cấp 4", title: "Bốn điểm đồng phẳng (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Viết định thức cấp 4 có cột cuối toàn số 1, trừ dòng 2 khỏi các dòng khác để tạo cột 0, rồi khai triển theo cột 4.</div>`,
            say: "Ý b, cách ba: định thức cấp bốn có cột toàn số một. Em hãy dừng video và thử làm theo cách này trước. Đừng khai triển cấp bốn thẳng, rất dễ sai. Hãy trừ một dòng cho các dòng còn lại để tạo nhiều số không ở cột cuối, rồi khai triển theo cột đó.", wait: 60 },
          { html: R`$$\begin{vmatrix}x&y&z&1\\4&-1&3&1\\3&2&1&1\\-1&3&2&1\end{vmatrix}=0$$<div class="callout">Bốn điểm $M,A,B,C$ đồng phẳng ⇔ định thức cấp 4 bằng $0$ (Ch. V §4.5: định thức ↔ thể tích).</div>`,
            say: "Viết điểm M là x, y, z và ba điểm A, B, C thành bốn dòng, mỗi dòng thêm số một ở cuối. Bốn điểm M, A, B, C đồng phẳng khi thể tích tứ diện bằng không, tức định thức này bằng không, theo chương năm mục bốn chấm năm. Giờ ta tính định thức một cách thông minh." },
          { html: R`$$\begin{vmatrix}x-4&y+1&z-3&0\\4&-1&3&1\\-1&3&-2&0\\-5&4&-1&0\end{vmatrix}=0$$<div class="callout">$R_1\to R_1-R_2$, $R_3\to R_3-R_2$, $R_4\to R_4-R_2$: định thức không đổi (Ch. V §3.2).</div>`,
            say: "Giữ dòng hai, lấy dòng một, dòng ba, dòng bốn lần lượt trừ dòng hai. Theo chương năm, định thức không đổi. Dòng một thành x trừ bốn, y cộng một, z trừ ba, không. Dòng ba thành trừ một, ba, trừ hai, không. Dòng bốn thành trừ năm, bốn, trừ một, không. Cột bốn chỉ còn một số một, ở dòng hai." },
          { html: R`$$(+1)\cdot\begin{vmatrix}x-4&y+1&z-3\\-1&3&-2\\-5&4&-1\end{vmatrix}=0$$<div class="callout">Dấu $(-1)^{2+4}=+$. Ba dòng còn lại: $\overrightarrow{AM}$, $\overrightarrow{AB}$, $\overrightarrow{AC}$.</div>`,
            say: "Khai triển theo cột bốn. Số một ở dòng hai, cột bốn, dấu là trừ một mũ sáu, bằng cộng. Còn lại định thức cấp ba bỏ dòng hai và cột bốn. Ba dòng này là vector AM, AB, AC. Vậy định thức cấp bốn thực chất quay về tích hỗn hợp của AM, AB, AC bằng không, tức cách hai." },
          { html: R`$$(x-4)\cdot5-(y+1)\cdot(-9)+(z-3)\cdot11=0$$$$5x+9y+11z-44=0$$`,
            say: "Khai triển theo dòng một. Hệ số của x trừ bốn là định thức che cột một, bằng năm. Hệ số của y cộng một là định thức che cột hai, bằng trừ chín, kèm dấu trừ nên thành cộng chín. Hệ số của z trừ ba bằng mười một. Ra năm, chín, mười một như cũ. Đẹp về hình thức, nhưng chậm." }
        ]}
      ]},

      /* ================= Ý c) — CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1: Tích hữu hướng", title: "Ra (bc, ca, ab) và điều kiện tồn tại (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Với $A(a,0,0)$, $B(0,b,0)$, $C(0,0,c)$: tính $\overrightarrow{AB}\times\overrightarrow{AC}$ theo chữ, viết phương trình; rồi trả lời: khi nào có mặt phẳng?</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này trước. Tọa độ là chữ nhưng cách làm y hệt: tính AB, AC, tích hữu hướng bằng che cột, viết phương trình. Rồi nghĩ thêm một câu: với những giá trị nào của a, b, c thì có mặt phẳng?", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=(-a,\ b,\ 0)$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{AC}=(-a,\ 0,\ c)$</span></div>$$\begin{matrix}-a&b&0\\-a&0&c\end{matrix}$$`,
            say: "Vector AB bằng B trừ A: không trừ a bằng trừ a, b trừ không bằng b, không trừ không bằng không. Vậy AB bằng trừ a, b, không. Vector AC bằng trừ a, không, c. Viết hai hàng thẳng cột rồi che cột như ở ý a, chỉ khác là các số bây giờ là chữ." },
          { html: R`$$n_1=\begin{vmatrix}b&0\\0&c\end{vmatrix}=bc$$$$n_2=-\begin{vmatrix}-a&0\\-a&c\end{vmatrix}$$$$=-\bigl((-a)c-0\bigr)=ac$$`,
            say: "Che cột một: định thức b, không, không, c bằng b nhân c, bằng bc. Che cột hai: hàng trên trừ a, không; hàng dưới trừ a, c. Định thức bằng trừ a nhân c, trừ không, bằng trừ ac. Thành phần giữa đổi dấu nên n hai bằng cộng ac." },
          { html: R`$$n_3=\begin{vmatrix}-a&b\\-a&0\end{vmatrix}$$$$=(-a)\cdot0-b(-a)=ab$$$$\vec n=(bc,\ ca,\ ab)$$`,
            say: "Che cột ba: hàng trên trừ a, b; hàng dưới trừ a, không. Định thức bằng trừ a nhân không, trừ b nhân trừ a, bằng ab. Vậy vector pháp n bằng bc, ca, ab. Em thấy đẹp: mỗi thành phần là tích hai chữ còn lại, thành phần của trục nào thì thiếu chữ của trục đó." },
          { html: R`$$bc(x-a)+ca\,y+ab\,z=0\iff bcx+cay+abz=abc$$`,
            say: "Viết phương trình qua A: bc nhân x trừ a, cộng ca nhân y, cộng ab nhân z, bằng không. Chuyển vế: bc x cộng ca y cộng ab z bằng bc nhân a, tức abc. Công thức này đúng với mọi a, b, c miễn là vector pháp khác không. Ta xét điều kiện ở bước sau." },
          { html: R`<div class="box warn"><span class="lbl">Điều kiện tồn tại</span>$\vec n=(bc,ca,ab)\neq\vec O\iff$ <b>ít nhất hai</b> trong ba số $a,b,c$ khác $0$.<br>Chỉ một số khác $0$ (hoặc cả ba bằng $0$): các điểm trùng nhau, không xác định mặt phẳng.</div>`,
            say: "Điều kiện tồn tại. Vector pháp phải khác không, tức bc, ca, ab không cùng bằng không. Cả ba tích cùng bằng không khi có ít nhất hai trong ba số a, b, c bằng không. Vậy cần ít nhất hai số khác không. Nếu chỉ một số khác không, ví dụ chỉ a, thì B và C đều trùng gốc tọa độ, không xác định một mặt phẳng." }
        ]}
      ]},

      /* ================= Ý c) — CÁCH 2 ================= */
      { sec: "Ý c) — Cách 2: Phương trình đoạn chắn", title: "Đoán rồi thử, khi abc khác 0 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Giả sử $abc\neq0$. Thử $\dfrac xa+\dfrac yb+\dfrac zc=1$ có phải mặt phẳng đi qua $A,B,C$ không?</div>`,
            say: "Ý c, cách hai: đoán phương trình đoạn chắn rồi thử. Em hãy dừng video và thử làm theo cách này trước. Giả sử a, b, c đều khác không. Kiểm tra xem phương trình x chia a, cộng y chia b, cộng z chia c, bằng một, có phải mặt phẳng qua cả ba điểm không.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Bậc nhất, hệ số $\left(\frac1a,\frac1b,\frac1c\right)\neq\vec O$ ⇒ một mặt phẳng.</span></div><div class="step"><b class="n">2</b><span>$A$: $\frac aa=1$ ✔, $\ B$: $\frac bb=1$ ✔, $\ C$: $\frac cc=1$ ✔</span></div>`,
            say: "Một: phương trình bậc nhất, hệ số một phần a, một phần b, một phần c không cùng bằng không, nên là một mặt phẳng. Hai: thay A là a, không, không, được a chia a bằng một, đúng. Thay B được b chia b bằng một, thay C được c chia c bằng một, đều đúng. Vậy mặt phẳng này đi qua cả ba điểm." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{AB}=(-a,b,0)$ và $\overrightarrow{AC}=(-a,0,c)$ <b>không tỉ lệ</b> vì $b\neq0$, $c\neq0$.</span></div><div class="callout">Ba điểm không thẳng hàng ⇒ qua chúng có <b>đúng một</b> mặt phẳng ⇒ đây là mặt phẳng cần tìm.</div>`,
            say: "Còn phải nói vì sao đây là mặt phẳng duy nhất. Vì b và c khác không nên AB và AC không tỉ lệ, tức ba điểm không thẳng hàng. Qua ba điểm không thẳng hàng có đúng một mặt phẳng, nên mặt phẳng vừa kiểm tra chính là mặt phẳng cần tìm. Bước lập luận này không được bỏ khi viết bài." },
          { html: R`<div class="box warn"><span class="lbl">Khi có một số bằng $0$</span>Không viết được $\frac xa$ nếu $a=0$. Ví dụ $a=0$ ($b,c\neq0$): $A\equiv O$, Cách 1 cho $bcx=0$, tức $x=0$.</div><div class="callout">Nhân $abc$ vào đoạn chắn ⇒ $bcx+cay+abz=abc$ — khớp Cách 1.</div>`,
            say: "Nhân hai vế phương trình đoạn chắn với abc, ta được bc x cộng ca y cộng ab z bằng abc, khớp cách một. Nhưng nếu một số bằng không thì không chia được. Ví dụ a bằng không: ba điểm là O, B, C, nằm trong mặt phẳng x bằng không, và cách một cho bc x bằng không. Muốn đủ mọi trường hợp, nên trình bày theo cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>Tích hữu hướng</td><td>Ch. I §3.6</td><td>2–3 phút</td><td>a), b), c) — luôn dùng</td></tr><tr><td>Định thức<br>(tích hỗn hợp)</td><td>Ch. I §3.7, Ch. V</td><td>2 phút</td><td>a) — nhớ công thức</td></tr><tr><td>Giải hệ</td><td>Ch. II §3.5</td><td>3–5 phút</td><td>a), b) — quên tích hữu hướng</td></tr><tr><td>Định thức cấp 4</td><td>Ch. V §3.2, §4.5</td><td>4–6 phút</td><td>b) — chỉ để hiểu</td></tr><tr><td>Đoạn chắn</td><td>Ch. I §4.2</td><td>1–2 phút</td><td>c) — khi $abc\neq0$</td></tr></table>`,
            say: "Chọn cách nào? Tích hữu hướng: hai đến ba phút, dùng cho cả ba ý. Định thức tích hỗn hợp: hai phút, thực chất giống cách một. Giải hệ: ba đến năm phút, khi em quên công thức. Định thức cấp bốn: bốn đến sáu phút, chỉ để hiểu. Đoạn chắn: một đến hai phút, chỉ cho ý c khi abc khác không." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi</span>a), b): <b>Cách 1</b> kèm thử $\vec n\perp\vec u,\vec v$ hoặc thay $B,C$.<br>c): <b>Cách 2</b> (nói rõ $abc\neq0$) hoặc Cách 1 nếu muốn đủ mọi trường hợp.</div><div class="callout">Quy tắc chung: gặp “mặt phẳng qua …” là tính $\vec u\times\vec v$ trước.</div>`,
            say: "Kết luận cho bài này. Ý a và ý b: chọn cách một kèm bước thử lại. Ý c: nếu đề cho abc khác không thì viết đoạn chắn rồi kiểm ba điểm, mất một phút; nếu không thì dùng cách một để xử lý mọi trường hợp. Quy tắc chung: gặp mặt phẳng qua điểm với hai chỉ phương, hoặc qua ba điểm, việc đầu tiên là tính tích hữu hướng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử lại nhanh</span>① $\langle\vec n,\vec u\rangle=0$ và $\langle\vec n,\vec v\rangle=0$ (10 giây).<br>② Thay hai điểm còn lại vào phương trình cuối.<br>③ Đoạn chắn: thay $A,B,C$ ra $1=1$.</div><div class="callout">$\vec n$ <b>không duy nhất</b>: nhân hay chia cả bộ cho số khác $0$ vẫn đúng.</div>`,
            say: "Mẹo thử lại, chưa đến nửa phút. Một: vector pháp phải có tích vô hướng bằng không với cả hai chỉ phương. Hai: với ba điểm, thay hai điểm còn lại vào phương trình cuối. Ba: với đoạn chắn, thay ba điểm ra một bằng một. Vector pháp không duy nhất: em ra năm, chín, mười một còn bạn ra mười, mười tám, hai mươi hai thì cả hai đều đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên đổi dấu thành phần giữa khi che cột.<br>• $y_0=-1$ ⇒ viết $y+1$, không phải $y-1$.<br>• Ba điểm: lấy $\overrightarrow{AB}$, $\overrightarrow{AC}$ <b>cùng gốc</b>.<br>• Ý c: quên điều kiện $abc\neq0$ cho đoạn chắn.</div><div class="callout">Nhìn nhanh: ba điểm trên ba trục, mỗi điểm một tọa độ ⇒ nghĩ ngay đoạn chắn.</div>`,
            say: "Bốn bẫy. Một: quên đổi dấu thành phần giữa khi che cột, lỗi này hỏng cả bài. Hai: điểm có y bằng trừ một thì viết y cộng một. Ba: với ba điểm, lấy AB và AC cùng gốc A. Bốn: ở ý c, quên nói abc khác không khi dùng đoạn chắn sẽ mất điểm. Mẹo nhìn nhanh: ba điểm trên ba trục, mỗi điểm một tọa độ, nghĩ ngay đến đoạn chắn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Mặt phẳng $=$ 1 điểm $+$ $\vec n=\vec u\times\vec v$; ba điểm ⇒ $\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AC}$.<br>② Che cột, <b>thành phần giữa đổi dấu</b>.<br>③ Thử: $\vec n\perp\vec u,\vec v$ hoặc thay các điểm.<br>④ Ý c: $(bc,ca,ab)$; đoạn chắn chỉ khi $abc\neq0$.</div>`,
            say: "Tổng kết bốn điều. Một: mặt phẳng là điểm cộng vector pháp, bằng tích hữu hướng của hai chỉ phương; với ba điểm, lấy AB và AC. Hai: che cột và đổi dấu thành phần giữa. Ba: luôn thử lại bằng tích vô hướng hoặc thay điểm. Bốn: ở ý c, vector pháp là bc, ca, ab, đoạn chắn chỉ khi abc khác không." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span>a) $8x-y+5z-45=0$<br>b) $5x+9y+11z-44=0$<br>c) $bcx+cay+abz=abc$ (ít nhất hai số $a,b,c\neq0$); nếu $abc\neq0$: $\dfrac xa+\dfrac yb+\dfrac zc=1$.</div>`,
            say: "Đáp số. Ý a: tám x trừ y cộng năm z trừ bốn mươi lăm bằng không. Ý b: năm x cộng chín y cộng mười một z trừ bốn mươi bốn bằng không. Ý c: bc x cộng ca y cộng ab z bằng abc, với ít nhất hai trong ba số a, b, c khác không; khi abc khác không viết được dạng đoạn chắn. Hẹn gặp ở video bài hai." }
        ]}
      ]}
    ]
  };
})();
