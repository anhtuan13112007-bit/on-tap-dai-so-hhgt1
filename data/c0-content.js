/* =========================================================
   CHƯƠNG 0 — KIẾN THỨC CHUẨN BỊ  (nội dung lý thuyết, video, dạng bài)
   Nguồn: Giáo trình Đại số và Hình học giải tích 1 — Tạ Lê Lợi (ĐH Đà Lạt)
   ========================================================= */
(function () {
  const R = String.raw;
  window.DSTT = window.DSTT || { chapters: {} };

  window.DSTT.chapters[0] = {
    id: 0,
    code: "C0",
    title: "Kiến thức chuẩn bị",
    subtitle: "Nhóm – Vành – Trường · Số phức · Đa thức · Phân thức",
    color: "#22d3ee",
    sourcePdf: "Chương 0.pdf",
    lecturePdf: "bai-giang/chuong0.pdf",
    /* Các mục nhỏ của giáo trình: tên, id mục lý thuyết (t) và id video bài giảng (v) — dùng cho khung “Kiến thức sử dụng” */
    sections: {
      "1.1": { title: "Phép toán hai ngôi", t: "t1", v: "bg1" },
      "1.2": { title: "Nhóm", t: "t1", v: "bg1" },
      "1.3": { title: "Vành", t: "t1", v: "bg1" },
      "1.4": { title: "Trường, đặc số", t: "t1", v: "bg1" },
      "2.1": { title: "Số phức: định nghĩa", t: "t2", v: "bg2" },
      "2.2": { title: "Các phép toán, liên hợp, phép chia", t: "t2", v: "bg2" },
      "2.3": { title: "Biểu diễn số phức: modul, argument", t: "t3", v: "bg2" },
      "2.4": { title: "Nhân dạng lượng giác, công thức de Moivre", t: "t3", v: "bg2" },
      "2.5": { title: "Căn bậc n của số phức", t: "t4", v: "bg2" },
      "3.1": { title: "Đa thức: định nghĩa, bậc", t: "t5", v: "bg3" },
      "3.2": { title: "Các phép toán trên đa thức", t: "t5", v: "bg3" },
      "3.3": { title: "Phép chia Euclid", t: "t5", v: "bg3" },
      "3.4": { title: "Ước chung lớn nhất, đẳng thức Bézout", t: "t6", v: "bg3" },
      "3.5": { title: "Nghiệm, Horner, định lý Bézout, nghiệm bội", t: "t7", v: "bg3" },
      "3.6": { title: "Đa thức trên trường phức (ĐL cơ bản, Viète)", t: "t8", v: "bg3" },
      "3.7": { title: "Đa thức trên trường thực", t: "t8", v: "bg3" },
      "3.8": { title: "Giải phương trình bằng căn thức, nghiệm hữu tỉ", t: "t9", v: "bg3" },
      "3.9": { title: "Phân thức, phân tích thành phân thức đơn giản", t: "t10", v: "bg3" }
    },
    goals: [
      R`Phân biệt được <b>nhóm, vành, trường</b>; kiểm tra một cấu trúc có phải nhóm/vành/trường không; tính <b>đặc số</b>.`,
      R`Thành thạo số phức ở 3 dạng: <b>đại số</b> $a+ib$, <b>hình học</b> $(a,b)$, <b>lượng giác</b> $r(\cos\varphi+i\sin\varphi)$.`,
      R`Dùng <b>công thức de Moivre</b> để tính lũy thừa, khai <b>căn bậc $n$</b>, biến đổi lượng giác.`,
      R`Chia Euclid, tìm <b>UCLN</b> và hệ số <b>Bézout</b> $UP+VQ=\gcd(P,Q)$; sơ đồ <b>Horner</b>.`,
      R`Giải phương trình bậc 3, 4 (Cardano, Ferrari), tìm <b>nghiệm hữu tỉ</b>, phân tích đa thức trên $\mathbb C$ và $\mathbb R$.`,
      R`Phân tích <b>phân thức</b> thành tổng các phân thức đơn giản trên $\mathbb C$ và $\mathbb R$.`
    ],

    /* ---------- BẢN ĐỒ TƯ DUY ---------- */
    mindmap: {
      center: "Chương 0",
      branches: [
        { name: "Cấu trúc đại số", t: "t1", color: "#a78bfa", items: ["Phép toán hai ngôi", "Nhóm (G1–G4)", "Vành (R1–R3)", "Trường (F1–F9)", "Đặc số char(K)"] },
        { name: "Số phức", t: "t2", color: "#22d3ee", items: ["Dạng đại số a+ib", "Liên hợp, chia", "Modul & Argument", "De Moivre", "Căn bậc n"] },
        { name: "Đa thức", t: "t5", color: "#34d399", items: ["Chia Euclid", "UCLN & Bézout", "Horner", "Nghiệm bội", "ĐL cơ bản đại số"] },
        { name: "Phương trình", t: "t9", color: "#fbbf24", items: ["Bậc 2: Δ", "Bậc 3: Cardano", "Bậc 4: Ferrari", "Nghiệm hữu tỉ p/q", "Abel–Galois (bậc ≥ 5)"] },
        { name: "Phân thức", t: "t10", color: "#f472b6", items: ["Phần nguyên A(X)", "Trên ℂ: a/(X−c)^j", "Trên ℝ: (bX+c)/(X²+pX+q)^j", "Hệ số bất định", "A = P(a)/Q'(a)"] }
      ]
    },

    /* ---------- PHÒNG THÍ NGHIỆM (widget trong assets/js/widgets.js) ---------- */
    lab: [
      { icon: "🧭", title: "Mặt phẳng phức", desc: R`Kéo điểm $z$: xem modul, argument, dạng lượng giác, $\bar z$ và đường xoắn $z, z^2,\dots,z^n$ (de Moivre).`, widget: "plane", opts: { a: -1, b: 1 } },
      { icon: "🌸", title: "Căn bậc n — đa giác đều", desc: R`Giải $z^n=w$: các nghiệm là đỉnh đa giác đều.`, widget: "roots", opts: { n: 6, a: -27, b: 0 } },
      { icon: "➗", title: "Chia đa thức & Horner", widget: "division" },
      { icon: "🔗", title: "Euclid mở rộng — UCLN & Bézout", widget: "euclid" },
      { icon: "🎯", title: "Tìm nghiệm hữu tỉ", widget: "rational" },
      { icon: "🧮", title: "Giải bậc 3 bằng Cardano", widget: "cardano" }
    ],

    /* ---------- LÝ THUYẾT TÓM TẮT ---------- */
    theory: [
      {
        id: "t1", icon: "🧱", title: "Các cấu trúc đại số cơ bản",
        blocks: [
          { type: "def", title: "Phép toán hai ngôi", html: R`Cho tập $A$. Một <b>phép toán hai ngôi</b> trên $A$ là một ánh xạ $\star: A\times A\to A,\ (x,y)\mapsto x\star y$.
            <ul>
              <li><b>Kết hợp:</b> $(x\star y)\star z = x\star(y\star z),\ \forall x,y,z$.</li>
              <li><b>Giao hoán:</b> $x\star y = y\star x,\ \forall x,y$.</li>
              <li><b>Phần tử đơn vị</b> $e$: $x\star e = e\star x = x,\ \forall x$ (lối cộng gọi là phần tử <b>không</b> $0$, lối nhân là $1$).</li>
              <li><b>Khả nghịch:</b> $x$ có $x'$ với $x\star x'=x'\star x=e$ (lối cộng: phần tử <b>đối</b> $-x$; lối nhân: <b>nghịch đảo</b> $x^{-1}$).</li>
            </ul>` },
          { type: "note", title: "Tính duy nhất", html: R`Phần tử đơn vị (nếu có) là <b>duy nhất</b>: $e_1=e_1\star e_2=e_2$.<br>Nếu $\star$ kết hợp thì nghịch đảo (nếu có) là <b>duy nhất</b>: $x'=x'\star(x\star x'')=(x'\star x)\star x''=x''$.` },
          { type: "def", title: "Nhóm", html: R`$(G,\star)$, $G\neq\varnothing$, là <b>nhóm</b> nếu: <b>(G1)</b> $\star$ kết hợp; <b>(G2)</b> có phần tử đơn vị; <b>(G3)</b> mọi phần tử đều khả nghịch.<br>Thêm <b>(G4)</b> $\star$ giao hoán thì $G$ là <b>nhóm giao hoán (nhóm Abel)</b>.` },
          { type: "tip", title: "Mẹo nhớ: Nhóm = “K – Đ – N”", html: R`<b>K</b>ết hợp – <b>Đ</b>ơn vị – <b>N</b>ghịch đảo. Thêm <b>G</b>iao hoán ⇒ <b>Abel</b>. <br><i>“Không Đủ Nghịch đảo thì Không thành Nhóm”.</i>` },
          { type: "ex", title: "Ví dụ", html: R`$(\mathbb N,+)$ <b>không</b> là nhóm (thiếu phần tử đối). $(\mathbb Z,+),(\mathbb Q,+),(\mathbb R,+)$ là nhóm Abel. $(\mathbb Z,\cdot)$, $(\mathbb Q,\cdot)$ không là nhóm vì $0$ không có nghịch đảo. Tập các song ánh $X\to X$ với phép hợp là một nhóm, nói chung <b>không</b> giao hoán.` },
          { type: "def", title: "Vành", html: R`$(R,+,\cdot)$ là <b>vành</b> nếu: <b>(R1)</b> $(R,+)$ là nhóm Abel; <b>(R2)</b> phép nhân kết hợp; <b>(R3)</b> phân phối hai phía: $x(y+z)=xy+xz$, $(y+z)x=yx+zx$.<br>Phép nhân giao hoán ⇒ <b>vành giao hoán</b>.` },
          { type: "ex", title: "Ví dụ", html: R`$\mathbb Z,\mathbb Q,\mathbb R$ là các vành giao hoán. $\mathbb Z_p$ (các lớp đồng dư mod $p$) với $[m]+[n]=[m+n]$, $[m][n]=[mn]$ là vành giao hoán.` },
          { type: "def", title: "Trường", html: R`<b>Trường</b> là vành giao hoán có đơn vị $1\neq 0$ và <b>mọi phần tử khác $0$ đều có nghịch đảo</b>. Đầy đủ 9 tiên đề (F1)–(F9): cộng kết hợp, có $0$, có đối, cộng giao hoán; nhân kết hợp, có $1\ne0$, $x\neq0$ có $x^{-1}$, nhân giao hoán; phân phối.` },
          { type: "ex", title: "Ví dụ", html: R`$(\mathbb Z,+,\cdot)$ <b>không</b> là trường ($2$ không có nghịch đảo trong $\mathbb Z$). $\mathbb Q,\mathbb R,\mathbb C$ là trường. $\mathbb Z_p$ là trường $\iff p$ <b>nguyên tố</b>. Ví dụ $\mathbb Z_6$ không là trường vì $[2][3]=[0]$.` },
          { type: "def", title: "Đặc số", html: R`<b>Đặc số</b> $\operatorname{char}(K)$ là số tự nhiên dương bé nhất $n$ sao cho $\underbrace{1+\cdots+1}_{n\text{ lần}}=0$; nếu không có $n$ như vậy thì $\operatorname{char}(K)=0$.<br>$\operatorname{char}\mathbb Q=\operatorname{char}\mathbb R=0$, $\operatorname{char}\mathbb Z_p=p$. Trong $\mathbb Z_2$: $1+1=0$ !` },
          { type: "tip", title: "Bậc thang cấu trúc", html: R`<div class="ladder"><span>Nhóm</span>→<span>Nhóm Abel</span>→<span>Vành</span>→<span>Vành giao hoán</span>→<span>Trường</span></div>Mỗi bậc <b>thêm</b> điều kiện. Trường là “vành tốt nhất”: chia được cho mọi phần tử khác 0.` },
          { type: "warn", title: "Bẫy thường gặp", html: R`Kiểm tra nghịch đảo trong trường thì <b>bỏ phần tử $0$</b>. Nhưng kiểm tra $(G,\cdot)$ là nhóm thì <b>không được bỏ</b> — vì vậy $(\mathbb Q,\cdot)$ không là nhóm còn $(\mathbb Q\setminus\{0\},\cdot)$ là nhóm.` }
        ]
      },
      {
        id: "t2", icon: "🔢", title: "Số phức — dạng đại số",
        blocks: [
          { type: "def", title: "Định nghĩa", html: R`Đơn vị ảo $i$ thỏa $i^2=-1$. $\mathbb C=\{z=a+ib:\ a,b\in\mathbb R\}$; $a=\operatorname{Re}z$ (phần thực), $b=\operatorname{Im}z$ (phần ảo). $z_1=z_2\iff \operatorname{Re}z_1=\operatorname{Re}z_2$ và $\operatorname{Im}z_1=\operatorname{Im}z_2$.` },
          { type: "formula", title: "Phép toán", html: R`$$(a+ib)+(c+id)=(a+c)+i(b+d)$$ $$(a+ib)(c+id)=(ac-bd)+i(ad+bc)$$ $$\dfrac{a+ib}{c+id}=\dfrac{ac+bd}{c^2+d^2}+i\,\dfrac{bc-ad}{c^2+d^2}\quad(c+id\neq0)$$` },
          { type: "def", title: "Liên hợp", html: R`$\bar z=a-ib$. Tính chất: $\bar{\bar z}=z$, $\overline{z_1+z_2}=\bar z_1+\bar z_2$, $\overline{z_1z_2}=\bar z_1\,\bar z_2$, và $z\bar z=a^2+b^2=|z|^2$.` },
          { type: "tip", title: "Mẹo chia số phức", html: R`<b>Nhân cả tử và mẫu với liên hợp của mẫu</b>: $\dfrac{2-5i}{3+4i}=\dfrac{(2-5i)(3-4i)}{3^2+4^2}=\dfrac{-14-23i}{25}$.` },
          { type: "tip", title: "Lũy thừa của i — chu kỳ 4", html: R`$i^1=i,\ i^2=-1,\ i^3=-i,\ i^4=1$. Vậy $i^n=i^{\,n\bmod 4}$. Ví dụ $i^{2026}=i^{2}=-1$. Và $(1+i)^2=2i$, $(1-i)^2=-2i$ — rất hay dùng!` },
          { type: "thm", title: "Mệnh đề", html: R`$(\mathbb C,+,\cdot)$ là một <b>trường</b>: $0=0+i0$, $-z=-a-ib$, $1=1+i0$, và $z^{-1}=\dfrac1z=\dfrac{a}{a^2+b^2}-i\,\dfrac{b}{a^2+b^2}$ với $z\neq0$.` }
        ]
      },
      {
        id: "t3", icon: "🧭", title: "Dạng lượng giác — Modul, Argument, de Moivre",
        blocks: [
          { type: "def", title: "Ba dạng biểu diễn", html: R`<b>Đại số:</b> $z=a+ib$. <b>Hình học:</b> $z=(a,b)\in\mathbb R^2$ (cộng số phức = cộng vectơ). <b>Lượng giác:</b> $z=r(\cos\varphi+i\sin\varphi)$ với
            $$r=|z|=\sqrt{a^2+b^2}\ (\text{modul}),\qquad \cos\varphi=\frac{a}{r},\ \sin\varphi=\frac{b}{r}\ (\varphi=\operatorname{Arg}z).$$` },
          { type: "def", title: "Giá trị chính", html: R`$\operatorname{Arg}z$ có vô số giá trị sai khác $2k\pi$; giá trị thuộc $(-\pi,\pi]$ gọi là <b>giá trị chính</b> $\arg z$: $\operatorname{Arg}z=\arg z+2k\pi$.` },
          { type: "tip", title: "Cách tìm argument nhanh — “xem góc phần tư”", html: R`Tính $\tan\varphi=\dfrac ba$ rồi <b>nhìn dấu của $a,b$</b> để chọn góc phần tư. Ví dụ: $-1+i$ (góc II) ⇒ $\arg=\dfrac{3\pi}{4}$; $-1-i\sqrt3$ (góc III) ⇒ $\arg=-\dfrac{2\pi}{3}$; $\sqrt3-i$ (góc IV) ⇒ $\arg=-\dfrac{\pi}{6}$.` },
          { type: "warn", title: "Lưu ý về một ví dụ trong giáo trình", html: R`Giáo trình (trang 5) ghi $\sqrt3-i$ có $\arg z=-\dfrac{\pi}{3}$. Thực ra từ $\tan\varphi=-\dfrac1{\sqrt3}$ và $\operatorname{Re}z>0$ ta được $\arg z=-\dfrac{\pi}{6}$, tức $\sqrt3-i=2\left(\cos(-\tfrac{\pi}{6})+i\sin(-\tfrac{\pi}{6})\right)$. Kiểm tra: $2\cos(-\tfrac\pi6)=\sqrt3$, $2\sin(-\tfrac\pi6)=-1$ ✔.` },
          { type: "thm", title: "Nhân – chia ở dạng lượng giác", html: R`$$|z_1z_2|=|z_1||z_2|,\qquad \operatorname{Arg}(z_1z_2)=\operatorname{Arg}z_1+\operatorname{Arg}z_2$$ <b>Nhân modul, cộng góc</b>; chia thì <b>chia modul, trừ góc</b>. Hình học: nhân với $r(\cos\varphi+i\sin\varphi)$ là <b>co dãn tỉ số $r$ rồi quay góc $\varphi$</b>.` },
          { type: "formula", title: "Công thức de Moivre", html: R`$$\big(r(\cos\varphi+i\sin\varphi)\big)^n=r^n(\cos n\varphi+i\sin n\varphi),\quad n\in\mathbb N$$` },
          { type: "ex", title: "Ví dụ", html: R`$(1+i\sqrt3)^5=\big(2(\cos\tfrac\pi3+i\sin\tfrac\pi3)\big)^5=32\left(\cos\tfrac{5\pi}3+i\sin\tfrac{5\pi}3\right)=16-16\sqrt3\,i$.` },
          { type: "tip", title: "Công thức Euler (ký hiệu gọn, rất tiện)", html: R`Viết gọn $\cos\varphi+i\sin\varphi=e^{i\varphi}$. Khi đó $\cos\varphi=\dfrac{e^{i\varphi}+e^{-i\varphi}}2$, $\sin\varphi=\dfrac{e^{i\varphi}-e^{-i\varphi}}{2i}$ — dùng để <b>hạ bậc</b> $\sin^n x,\cos^n x$. Còn khai triển $(\cos x+i\sin x)^n$ bằng nhị thức Newton để biểu diễn $\cos nx,\sin nx$ qua $\cos x,\sin x$.` }
        ]
      },
      {
        id: "t4", icon: "🌸", title: "Căn bậc n của số phức",
        blocks: [
          { type: "def", title: "Định nghĩa", html: R`Căn bậc $n$ của $z$ là số $w$ thỏa $w^n=z$.` },
          { type: "formula", title: "Công thức", html: R`Nếu $z=r(\cos\varphi+i\sin\varphi)\neq0$ thì $z$ có <b>đúng $n$</b> căn bậc $n$ phân biệt: $$w_k=\sqrt[n]{r}\left(\cos\Big(\frac{\varphi}{n}+\frac{2k\pi}{n}\Big)+i\sin\Big(\frac{\varphi}{n}+\frac{2k\pi}{n}\Big)\right),\quad k=0,1,\dots,n-1.$$` },
          { type: "tip", title: "Hình ảnh để nhớ", html: R`Các $w_k$ là <b>$n$ đỉnh của một đa giác đều</b> nội tiếp đường tròn tâm $O$, bán kính $\sqrt[n]{r}$. Đỉnh đầu tiên ở góc $\varphi/n$, mỗi đỉnh tiếp theo quay thêm $2\pi/n$. <br>➡️ Thử ngay ở tab <b>Phòng thí nghiệm</b>!` },
          { type: "ex", title: "Căn bậc n của đơn vị", html: R`Các căn bậc $n$ của $1$ là $1,\omega_n,\omega_n^2,\dots,\omega_n^{n-1}$ với $\omega_n=\cos\frac{2\pi}n+i\sin\frac{2\pi}n$. Tính chất: $1+\omega+\cdots+\omega^{n-1}=0$ nếu $\omega\ne1$.` },
          { type: "ex", title: "Ví dụ: $\sqrt[3]{1+i}$", html: R`$1+i=\sqrt2\left(\cos\frac\pi4+i\sin\frac\pi4\right)$ ⇒ $w_k=2^{1/6}\left(\cos(\frac{\pi}{12}+\frac{2k\pi}{3})+i\sin(\frac{\pi}{12}+\frac{2k\pi}{3})\right)$, $k=0,1,2$: góc $\frac\pi{12},\frac{3\pi}4,\frac{17\pi}{12}$. Ta có $w_1=\omega_3w_0$, $w_2=\omega_3^2w_0$.` },
          { type: "warn", title: "Bẫy", html: R`Đừng quên chia <b>cả $2k\pi$</b> cho $n$, và lấy $\sqrt[n]{r}$ là căn <b>thực dương</b> của modul. Kết quả phải có <b>đủ $n$</b> nghiệm.` }
        ]
      },
      {
        id: "t5", icon: "➗", title: "Đa thức & phép chia Euclid",
        blocks: [
          { type: "def", title: "Đa thức", html: R`Đa thức trên trường $K$: $P(X)=a_0+a_1X+\cdots+a_nX^n$, $a_k\in K$. Nếu $a_n\neq0$: $\deg P=n$, $a_n=\operatorname{lc}P$ (hệ số cao nhất). Quy ước $\deg 0=-\infty$. $K[X]$ là tập các đa thức trên $K$.` },
          { type: "formula", title: "Phép toán", html: R`$$\sum a_kX^k+\sum b_kX^k=\sum(a_k+b_k)X^k,\qquad \Big(\sum a_iX^i\Big)\Big(\sum b_jX^j\Big)=\sum_k c_kX^k,\ c_k=\sum_{i+j=k}a_ib_j$$ $K[X]$ là <b>vành giao hoán</b>, và $\deg(PQ)=\deg P+\deg Q$.` },
          { type: "thm", title: "Phép chia Euclid", html: R`Với $P_0,P_1\in K[X]$, $P_1\neq0$, tồn tại <b>duy nhất</b> $Q,R$: $$P_0=QP_1+R,\qquad \deg R<\deg P_1.$$ $Q$ là <b>thương</b>, $R$ là <b>phần dư</b>.` },
          { type: "tip", title: "Thuật toán “chia – nhân – trừ – hạ”", html: R`Lặp: lấy hạng tử cao nhất của số bị chia <b>chia</b> cho hạng tử cao nhất của số chia ($\frac{\operatorname{lc}(R_k)}{\operatorname{lc}(P_1)}X^{n_k}$) → <b>nhân</b> ngược lại với $P_1$ → <b>trừ</b> → dừng khi $\deg R<\deg P_1$.` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`$X^4-2X^3-6X^2+12X+15=(X^3+X^2-4X-4)(X-3)+X^2+4X+3$.` }
        ]
      },
      {
        id: "t6", icon: "🔗", title: "Ước chung lớn nhất & đẳng thức Bézout",
        blocks: [
          { type: "def", title: "Ước – UCLN", html: R`$D\mid P$ nếu $P=AD$. $D=\gcd(P_0,P_1)$ nếu $D$ là ước chung, và mọi ước chung $C$ đều chia hết $D$. UCLN xác định <b>sai khác một hằng số khác 0</b> (thường chọn đa thức <b>đơn hệ</b> — hệ số cao nhất bằng 1).` },
          { type: "thm", title: "Nguyên lý then chốt", html: R`Nếu $P_0=QP_1+R$ thì $\gcd(P_0,P_1)=\gcd(P_1,R)$, và $\gcd(R,0)=R$. ⇒ <b>UCLN là phần dư khác 0 cuối cùng</b> của dãy chia Euclid.` },
          { type: "formula", title: "Thuật toán Euclid mở rộng", html: R`Dãy $P_{k-2}=Q_{k-1}P_{k-1}+P_k$. Song song tính $$U_0=1,V_0=0;\ U_1=0,V_1=1;\quad U_k=U_{k-2}-Q_{k-1}U_{k-1},\ V_k=V_{k-2}-Q_{k-1}V_{k-1}$$ thì luôn có $P_k=U_kP_0+V_kP_1$. Ở bước cuối: $U_mP_0+V_mP_1=P_m=\gcd(P_0,P_1)$.` },
          { type: "thm", title: "Đẳng thức Bézout", html: R`Với mọi $P_0,P_1\in K[X]$, tồn tại $U,V\in K[X]$: $$\gcd(P_0,P_1)=U P_0+V P_1.$$ <span class="muted">(Giáo trình in nhầm $V(X)P_2(X)$, đúng là $V(X)P_1(X)$.)</span>` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`$P_0=X^4-2X^3-6X^2+12X+15$, $P_1=X^3+X^2-4X-4$: <br>$P_0=(X-3)P_1+(X^2+4X+3)$; $P_1=(X-3)(X^2+4X+3)+(5X+5)$; $X^2+4X+3=\frac15(X+3)(5X+5)+0$.<br>⇒ $\gcd=5X+5$ (hay $X+1$) và $(-X+3)P_0+(X^2-6X+10)P_1=5X+5$.` },
          { type: "tip", title: "Mẹo tính tay", html: R`Có thể <b>nhân phần dư với hằng số khác 0</b> để tránh phân số (UCLN chỉ xác định sai khác hằng số) — nhưng khi cần $U,V$ chính xác thì phải giữ đúng hằng số!` }
        ]
      },
      {
        id: "t7", icon: "🎯", title: "Nghiệm, Horner, định lý Bézout, nghiệm bội",
        blocks: [
          { type: "formula", title: "Sơ đồ Horner", html: R`$$P(c)=(\cdots((a_nc+a_{n-1})c+a_{n-2})c+\cdots+a_1)c+a_0$$ Bảng Horner: hạ $b_{n-1}=a_n$, rồi $b_{k-1}=b_k\,c+a_k$. Các số $b$ là hệ số của <b>thương</b> khi chia cho $X-c$, số cuối là <b>dư</b> $=P(c)$.` },
          { type: "thm", title: "Định lý Bézout", html: R`$c$ là nghiệm của $P$ $\iff$ $P(X)=(X-c)Q(X)$. (Vì $P=(X-c)Q+r$ ⇒ $P(c)=r$.) <br>⇒ Đa thức bậc $n$ có <b>không quá $n$</b> nghiệm. <b>Dư của phép chia $P$ cho $X-c$ là $P(c)$.</b>` },
          { type: "def", title: "Nghiệm bội", html: R`$c$ là <b>nghiệm bội $m$</b> nếu $P=(X-c)^mP_1$ với $P_1(c)\neq0$ (chia hết cho $(X-c)^m$ nhưng không chia hết cho $(X-c)^{m+1}$).` },
          { type: "tip", title: "Mẹo kiểm tra bội", html: R`Chia Horner <b>liên tiếp</b> cho $X-c$ đến khi dư khác 0: số lần dư bằng 0 chính là bội. (Hoặc dùng đạo hàm: $c$ bội $m$ ⇔ $P(c)=P'(c)=\dots=P^{(m-1)}(c)=0\ne P^{(m)}(c)$ khi char $K=0$.)` }
        ]
      },
      {
        id: "t8", icon: "🌐", title: "Đa thức trên ℂ và trên ℝ",
        blocks: [
          { type: "thm", title: "Định lý cơ bản của đại số", html: R`Mọi đa thức bậc $>0$ trên $\mathbb C$ đều có nghiệm phức. Hệ quả: $P\in\mathbb C[X]$ bậc $n$ có <b>đúng $n$ nghiệm kể cả bội</b>: $$P(X)=a_n(X-c_1)^{m_1}\cdots(X-c_s)^{m_s},\quad m_1+\cdots+m_s=n.$$` },
          { type: "thm", title: "Đa thức thực", html: R`Cho $P\in\mathbb R[X]$: <br>(i) $c$ là nghiệm ⇒ $\bar c$ cũng là nghiệm (nghiệm phức đi theo <b>cặp liên hợp</b>).<br>(ii) $P=a_n(X-c_1)^{m_1}\cdots(X-c_r)^{m_r}(X^2+p_1X+q_1)^{n_1}\cdots(X^2+p_sX+q_s)^{n_s}$ với các tam thức <b>vô nghiệm thực</b>.<br>(iii) $\deg P$ <b>lẻ</b> ⇒ $P$ có nghiệm thực.` },
          { type: "tip", title: "Ghép cặp liên hợp", html: R`$(X-c)(X-\bar c)=X^2-2\operatorname{Re}(c)X+|c|^2$. Ví dụ $c=2+i$: $X^2-4X+5$. Với $c=e^{i\theta}$: $X^2-2\cos\theta\,X+1$ — dùng để phân tích $X^n\pm1$ trên $\mathbb R$.` },
          { type: "formula", title: "Định lý Viète", html: R`Với $a_0z^n+a_1z^{n-1}+\cdots+a_n=0$ có nghiệm $z_1,\dots,z_n$: $$z_1+\cdots+z_n=-\frac{a_1}{a_0},\qquad z_1z_2\cdots z_n=(-1)^n\frac{a_n}{a_0}.$$` }
        ]
      },
      {
        id: "t9", icon: "🧮", title: "Giải phương trình đa thức",
        blocks: [
          { type: "formula", title: "Bậc 2 trên ℂ", html: R`$ax^2+bx+c=0$: tìm $r$ là <b>một căn bậc hai</b> của $\Delta=b^2-4ac$ (có thể là số phức). Nghiệm $x=\dfrac{-b\pm r}{2a}$.` },
          { type: "formula", title: "Bậc 3: Cardano", html: R`Chia cho $a$, đặt $x=X-\dfrac{b}{3a}$ đưa về $X^3+pX+q=0$. Đặt $X=u+v$ với $uv=-\dfrac p3$: $$u^3+v^3=-q,\quad u^3v^3=-\frac{p^3}{27}\ \Rightarrow\ u^3,v^3 \text{ là nghiệm của } t^2+qt-\frac{p^3}{27}=0.$$ $$x=-\frac{b}{3a}+\sqrt[3]{-\frac q2+\sqrt{\frac{q^2}4+\frac{p^3}{27}}}+\sqrt[3]{-\frac q2-\sqrt{\frac{q^2}4+\frac{p^3}{27}}}$$ Ba nghiệm: $u_0+v_0,\ ju_0+j^2v_0,\ j^2u_0+jv_0$ với $j=\cos\frac{2\pi}3+i\sin\frac{2\pi}3$, chọn $u_0v_0=-\frac p3$.` },
          { type: "warn", title: "Thực hành", html: R`Công thức Cardano có thể cho biểu thức “khó chịu” dù nghiệm đẹp: $x^3-21x+20=0$ có nghiệm $1,4,-5$ nhưng Cardano cho $\sqrt[3]{-10+i\sqrt{243}}+\sqrt[3]{-10-i\sqrt{243}}$. ⇒ <b>Luôn thử nghiệm hữu tỉ trước!</b>` },
          { type: "formula", title: "Bậc 4: Ferrari", html: R`Đưa về $X^4+pX^2+qX+r=0$ (đặt $x=X-\frac b{4a}$). Phân tích $(X^2+\alpha X+\beta)(X^2-\alpha X+\gamma)$: $\beta+\gamma=p+\alpha^2$, $\beta\gamma=r$, $\gamma-\beta=\dfrac q\alpha$ ⇒ $\alpha^2$ là nghiệm của phương trình bậc 3 $\alpha^2(p+\alpha^2)^2-4r\alpha^2-q^2=0$. <br><span class="muted">(Giáo trình trang 11 in số hạng cuối là $-q$; tính lại từ $(\beta+\gamma)^2-(\gamma-\beta)^2=4\beta\gamma$ thì đúng là $-q^2$.)</span>` },
          { type: "note", title: "Bậc ≥ 5", html: R`Abel (1802–1829): không có công thức nghiệm tổng quát bằng căn thức cho bậc $\ge5$. Galois (1811–1832) dùng lý thuyết nhóm đưa ra tiêu chuẩn. Ví dụ $x^5-x-1=0$ không giải được bằng căn thức.` },
          { type: "thm", title: "Nghiệm hữu tỉ của đa thức hệ số nguyên", html: R`$P=a_0+a_1X+\cdots+a_nX^n\in\mathbb Z[X]$. Nếu $\dfrac pq$ ($\gcd(p,q)=1$) là nghiệm thì <b>$p\mid a_0$</b> (hệ số tự do) và <b>$q\mid a_n$</b> (hệ số cao nhất).` },
          { type: "tip", title: "Quy trình 3 bước", html: R`① Liệt kê ứng viên $\pm\frac{\text{ước } a_0}{\text{ước } a_n}$ ② Thử bằng Horner (nhanh!) ③ Gặp nghiệm thì chia ra, hạ bậc rồi giải tiếp.` }
        ]
      },
      {
        id: "t10", icon: "🧩", title: "Phân thức & phân tích thành phân thức đơn giản",
        blocks: [
          { type: "def", title: "Phân thức", html: R`$\dfrac{P}{Q}$ với $P,Q\in K[X]$, $Q\neq0$. $\dfrac PQ=\dfrac{P_1}{Q_1}\iff PQ_1=P_1Q$.` },
          { type: "thm", title: "Định lý phân tích", html: R`Nếu $Q=Q_1^{k_1}\cdots Q_s^{k_s}$ với các $Q_i$ đôi một nguyên tố cùng nhau thì tồn tại <b>duy nhất</b>: $$\frac PQ=A+\sum_{i=1}^s\sum_{j=1}^{k_i}\frac{P_{ij}}{Q_i^{\,j}},\quad \deg P_{ij}<\deg Q_i.$$` },
          { type: "formula", title: "Trên ℂ và trên ℝ", html: R`<b>Trên $\mathbb C$:</b> $\dfrac{P}{Q}=A(X)+\sum_i\sum_{j=1}^{m_i}\dfrac{a_{ij}}{(X-c_i)^j}$. <br><b>Trên $\mathbb R$:</b> thêm các khối $\dfrac{b_{ij}X+c_{ij}}{(X^2+p_iX+q_i)^j}$ ứng với tam thức vô nghiệm thực.` },
          { type: "tip", title: "Quy trình 4 bước", html: R`① $\deg P\ge\deg Q$ thì <b>chia Euclid</b> lấy phần nguyên $A$. ② Phân tích $Q$ thành nhân tử. ③ Viết <b>dạng tổng quát</b> với hệ số chưa biết. ④ Tìm hệ số: <b>che nhân tử</b> (nghiệm đơn: $A=\dfrac{P(a)}{Q'(a)}$), thay giá trị đặc biệt, hoặc <b>đồng nhất hệ số</b> (hệ số bất định).` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`$X^5-X^2=X^2(X-1)(X^2+X+1)$: $$\frac1{X^5-X^2}=\frac0X-\frac1{X^2}+\frac1{3(X-1)}-\frac{X-1}{3(X^2+X+1)}.$$` }
        ]
      }
    ],

    /* ---------- CÁC DẠNG BÀI & PHƯƠNG PHÁP ---------- */
    methods: [
      { id: "d1", tag: "Số phức", title: "Tính phần thực, phần ảo (dạng đại số)",
        when: R`Biểu thức gồm cộng, nhân, chia, lũy thừa nhỏ của số phức.`,
        steps: [R`Khai triển bằng hằng đẳng thức, thay $i^2=-1$ (nhớ $i^n$ tuần hoàn chu kỳ 4).`, R`Phép chia: nhân tử và mẫu với <b>liên hợp của mẫu</b>.`, R`Gom về dạng $a+ib$ ⇒ đọc $\operatorname{Re},\operatorname{Im}$.`],
        example: { q: R`Tính $\dfrac{1-i}{1+i}$.`, a: R`$\dfrac{(1-i)^2}{(1+i)(1-i)}=\dfrac{1-2i+i^2}{2}=\dfrac{-2i}{2}=-i$. Vậy $\operatorname{Re}=0,\ \operatorname{Im}=-1$.` },
        related: ["e1"] },
      { id: "d2", tag: "Số phức", title: "Tìm modul và argument; chuyển sang dạng lượng giác",
        when: R`Cần $|z|$, $\arg z$, hoặc chuẩn bị tính lũy thừa / căn.`,
        steps: [R`$r=\sqrt{a^2+b^2}$.`, R`Tìm $\varphi$ từ $\cos\varphi=\frac ar$, $\sin\varphi=\frac br$ (xét dấu $a,b$ để chọn góc phần tư). Giá trị chính trong $(-\pi,\pi]$.`, R`Với tích/thương/lũy thừa: <b>nhân modul – cộng góc</b>, rồi đưa góc về $(-\pi,\pi]$.`],
        example: { q: R`Tìm modul và argument của $\left(\dfrac{1+i\sqrt3}{1-i}\right)^{20}$.`, a: R`$1+i\sqrt3=2e^{i\pi/3}$, $1-i=\sqrt2e^{-i\pi/4}$ ⇒ thương $=\sqrt2\,e^{i7\pi/12}$. Lũy thừa 20: modul $2^{10}=1024$, góc $\frac{140\pi}{12}=\frac{35\pi}3=12\pi-\frac\pi3$ ⇒ $\arg=-\frac\pi3$.` },
        related: ["e2"] },
      { id: "d3", tag: "Số phức", title: "Tính lũy thừa lớn bằng de Moivre",
        when: R`$(a+ib)^n$ với $n$ lớn, hoặc $n$ tổng quát.`,
        steps: [R`Đưa cơ số về dạng lượng giác $r(\cos\varphi+i\sin\varphi)$.`, R`Áp dụng $r^n(\cos n\varphi+i\sin n\varphi)$.`, R`Rút gọn góc $n\varphi$ theo chu kỳ $2\pi$, tính giá trị.`],
        example: { q: R`Tính $(1+i)^n+(1-i)^n$.`, a: R`$1\pm i=\sqrt2e^{\pm i\pi/4}$ ⇒ tổng $=2^{n/2}\left(e^{in\pi/4}+e^{-in\pi/4}\right)=2^{\frac n2+1}\cos\frac{n\pi}4$ (số thực).` },
        related: ["e1", "e2"] },
      { id: "d4", tag: "Số phức", title: "Giải phương trình $z^n=w$ (căn bậc n)",
        when: R`Phương trình dạng $z^n=w$ hoặc cần tính $\sqrt[n]{w}$.`,
        steps: [R`Viết $w=r(\cos\varphi+i\sin\varphi)$.`, R`$z_k=\sqrt[n]r\left(\cos\frac{\varphi+2k\pi}n+i\sin\frac{\varphi+2k\pi}n\right)$, $k=0,\dots,n-1$.`, R`Liệt kê đủ $n$ nghiệm; nếu góc đẹp thì đổi ra dạng đại số.`, R`<b>Căn bậc 2 dạng đại số:</b> giải $(x+iy)^2=a+ib$ ⇔ $x^2-y^2=a$, $2xy=b$, $x^2+y^2=|w|$.`],
        example: { q: R`Giải $z^3+1=0$.`, a: R`$-1=\cos\pi+i\sin\pi$ ⇒ $z_k=\cos\frac{\pi+2k\pi}3+i\sin\frac{\pi+2k\pi}3$: $\ \frac12+i\frac{\sqrt3}2,\ -1,\ \frac12-i\frac{\sqrt3}2$.` },
        related: ["e3", "e1"] },
      { id: "d5", tag: "Lượng giác", title: "Biểu diễn $\cos nx,\sin nx$ và hạ bậc $\sin^n x,\cos^n x$",
        when: R`Bài 4, 5: đổi qua lại giữa lũy thừa và góc bội.`,
        steps: [R`<b>Góc bội → lũy thừa:</b> $\cos nx+i\sin nx=(\cos x+i\sin x)^n$, khai triển nhị thức Newton, tách phần thực/ảo.`, R`<b>Lũy thừa → góc bội (hạ bậc):</b> $\cos x=\frac{e^{ix}+e^{-ix}}2$, $\sin x=\frac{e^{ix}-e^{-ix}}{2i}$, khai triển rồi ghép $e^{ikx}+e^{-ikx}=2\cos kx$, $e^{ikx}-e^{-ikx}=2i\sin kx$.`],
        example: { q: R`Hạ bậc $\sin^3x$.`, a: R`$\sin^3x=\dfrac{(e^{ix}-e^{-ix})^3}{(2i)^3}=\dfrac{(e^{3ix}-e^{-3ix})-3(e^{ix}-e^{-ix})}{-8i}=\dfrac{2i\sin3x-6i\sin x}{-8i}=\dfrac{3\sin x-\sin3x}4$.` },
        related: ["e4", "e5"] },
      { id: "d6", tag: "Số phức", title: "Tổng các lũy thừa căn bậc n của đơn vị",
        when: R`Tính $1+\omega+\cdots+\omega^{n-1}$, $\sum\omega_k^p$, tổng $\cos,\sin$ cách đều.`,
        steps: [R`Dùng tổng cấp số nhân $1+q+\cdots+q^{n-1}=\dfrac{1-q^n}{1-q}$ ($q\neq1$).`, R`Phân biệt trường hợp $q=1$ (tổng bằng $n$) và $q\neq1$, $q^n=1$ (tổng bằng 0).`, R`Lấy phần thực/ảo để ra tổng $\cos$, $\sin$.`],
        example: { q: R`$S=\omega_0^p+\cdots+\omega_{n-1}^p$.`, a: R`$\omega_k=\omega^k$ ⇒ $S=\sum(\omega^p)^k$. Nếu $n\mid p$: $\omega^p=1$ ⇒ $S=n$. Nếu $n\nmid p$: $S=\frac{1-(\omega^p)^n}{1-\omega^p}=0$.` },
        related: ["e6", "e7", "e11"] },
      { id: "d7", tag: "Đa thức", title: "Chia đa thức, Horner, tìm dư",
        when: R`Tìm thương và dư; tính $P(c)$; dư khi chia cho $X-c$.`,
        steps: [R`Chia cho đa thức bậc $\ge2$: đặt tính chia “chia – nhân – trừ – hạ”.`, R`Chia cho $X-c$: dùng <b>Horner</b>, dư $=P(c)$.`, R`Kiểm tra: $\deg R<\deg P_1$ và $P_0=QP_1+R$.`],
        example: { q: R`Chia $X^4-2X^3+4X^2-6X+8$ cho $X-1$.`, a: R`Horner với $c=1$: $1\,|\,-1\,|\,3\,|\,-3\,|\,5$ ⇒ $Q=X^3-X^2+3X-3$, dư $R=5=P(1)$.` },
        related: ["e8"] },
      { id: "d8", tag: "Đa thức", title: "Tìm UCLN và hệ số Bézout $U,V$",
        when: R`$\gcd(P,Q)$ và $UP+VQ=\gcd(P,Q)$.`,
        steps: [R`Thực hiện chia Euclid liên tiếp đến khi dư bằng 0; phần dư khác 0 cuối là UCLN.`, R`Lập bảng $Q_k$, $U_k=U_{k-2}-Q_{k-1}U_{k-1}$, $V_k=V_{k-2}-Q_{k-1}V_{k-1}$.`, R`Chuẩn hóa: chia cả $U,V$ cho hệ số cao nhất của $P_m$ để có UCLN đơn hệ.`, R`<b>Mẹo:</b> phân tích nhân tử trước (nếu thấy nghiệm chung) để đoán UCLN nhanh.`],
        example: { q: R`$\gcd(X^6-7X^4+8X^3-7X+7,\ 3X^5-7X^3+3X^2-7)$.`, a: R`Euclid: dư 1 là $-\frac{14}3X^4+7X^3-\frac{14}3X+7$, dư 2 là $-\frac14(X^3+1)$, dư 3 bằng 0 ⇒ $\gcd=X^3+1$.` },
        related: ["e9", "e10"] },
      { id: "d9", tag: "Đa thức", title: "Viète & các hệ thức đối xứng của nghiệm",
        when: R`Chứng minh đẳng thức về tổng, tích, biệt thức của nghiệm.`,
        steps: [R`Viết $a_0z^n+\cdots+a_n=a_0\prod(z-z_k)$, đồng nhất hệ số.`, R`Biểu diễn biểu thức đối xứng qua $S_1=\sum z_k$, $S_2=\sum_{i<j}z_iz_j$, …`, R`Với $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2$.`],
        example: { q: R`Chứng minh $a^2(x_1-x_2)^2=b^2-4ac$.`, a: R`$a^2\left[(x_1+x_2)^2-4x_1x_2\right]=a^2\left[\frac{b^2}{a^2}-\frac{4c}a\right]=b^2-4ac$.` },
        related: ["e11", "e12", "e13"] },
      { id: "d10", tag: "Phương trình", title: "Giải phương trình bậc 3, bậc 4",
        when: R`Phương trình bậc 3, 4 trên $\mathbb C$.`,
        steps: [R`<b>Thử nghiệm hữu tỉ trước</b> (ước hệ số tự do / ước hệ số cao nhất).`, R`Có nghiệm $x_0$ ⇒ chia Horner, còn phương trình bậc thấp hơn.`, R`Không có nghiệm đẹp: bậc 3 dùng <b>Cardano</b>; bậc 4 thử tách thành tích 2 tam thức (Ferrari) hoặc nhóm hạng tử.`],
        example: { q: R`Giải $x^3+45x-98=0$ bằng Cardano.`, a: R`$p=45,q=-98$: $\frac{q^2}4+\frac{p^3}{27}=2401+3375=5776=76^2$. $u^3=49+76=125\Rightarrow u=5$; $v^3=49-76=-27\Rightarrow v=-3$ ($uv=-15=-\frac p3$ ✔). Nghiệm $x=2$; còn $x^2+2x+49=0\Rightarrow x=-1\pm4\sqrt3\,i$.` },
        related: ["e14", "e15", "lt1", "lt2"] },
      { id: "d11", tag: "Phương trình", title: "Tìm nghiệm hữu tỉ",
        when: R`Đa thức hệ số nguyên.`,
        steps: [R`Liệt kê $\pm p/q$ với $p\mid a_0$, $q\mid a_n$.`, R`Thử bằng Horner; nghiệm nào đúng thì hạ bậc.`, R`Kết luận đủ (có thể <b>không có</b> nghiệm hữu tỉ nào).`],
        example: { q: R`Nghiệm hữu tỉ của $3x^4+5x^3+x^2+5x-2$.`, a: R`Ứng viên $\pm1,\pm2,\pm\frac13,\pm\frac23$. Thử: $x=\frac13$ và $x=-2$ là nghiệm. $P=(3x-1)(x+2)(x^2+1)$.` },
        related: ["e16", "lt3"] },
      { id: "d12", tag: "Đa thức", title: "Phân tích thành thừa số trên ℂ rồi trên ℝ",
        when: R`$X^n\pm1$, đa thức có nghiệm là căn của đơn vị…`,
        steps: [R`Tìm tất cả nghiệm phức (căn bậc $n$).`, R`Trên $\mathbb C$: $P=a_n\prod(X-c_k)$.`, R`Trên $\mathbb R$: ghép cặp liên hợp $(X-e^{i\theta})(X-e^{-i\theta})=X^2-2\cos\theta X+1$.`],
        example: { q: R`Phân tích $X^4+1$.`, a: R`Nghiệm $e^{\pm i\pi/4},e^{\pm3i\pi/4}$. Trên $\mathbb R$: $(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$.` },
        related: ["e17"] },
      { id: "d13", tag: "Phân thức", title: "Phân tích phân thức đơn giản",
        when: R`Tách $\dfrac PQ$ thành tổng các phân thức đơn giản (chuẩn bị cho tích phân ở Giải tích!).`,
        steps: [R`Nếu $\deg P\ge\deg Q$: chia lấy phần nguyên.`, R`Phân tích $Q$, viết dạng tổng quát.`, R`Nghiệm đơn $a$: hệ số $=\dfrac{P(a)}{Q'(a)}$ (che nhân tử).`, R`Nghiệm bội / tam thức: thay giá trị, đồng nhất hệ số, hoặc nhân rồi cho $X\to\infty$.`],
        example: { q: R`$\dfrac{2}{(X-1)(X-2)(X-3)}$.`, a: R`Che nhân tử: $A=\frac{2}{(1-2)(1-3)}=1$, $B=\frac2{(2-1)(2-3)}=-2$, $C=\frac2{(3-1)(3-2)}=1$ ⇒ $\frac1{X-1}-\frac2{X-2}+\frac1{X-3}$.` },
        related: ["e18", "e19"] },
      { id: "d14", tag: "Cấu trúc", title: "Kiểm tra nhóm / vành / trường",
        when: R`Cho tập và phép toán, hỏi có phải nhóm, vành, trường không.`,
        steps: [R`Kiểm tra phép toán <b>đóng</b> (ánh xạ vào chính $A$).`, R`Lần lượt kiểm tra từng tiên đề; muốn bác bỏ chỉ cần <b>một phản ví dụ</b>.`, R`Với $\mathbb Z_n$: là trường ⇔ $n$ nguyên tố (tìm ước của 0 khi $n$ hợp số).`],
        example: { q: R`$\mathbb Z_6$ có là trường không?`, a: R`Không: $[2]\neq0,[3]\ne0$ nhưng $[2][3]=[6]=[0]$ nên $[2]$ không thể khả nghịch (nếu có $[2]^{-1}$ thì $[3]=[2]^{-1}[2][3]=[0]$, vô lý).` },
        related: ["x1", "x2"] }
    ],

    /* ---------- VIDEO BÀI GIẢNG ----------
       videos: bài giảng dài theo từng mục giáo trình — nạp từ data/c0-video-1.js, c0-video-2.js, c0-video-3.js
       quickVideos: video ôn nhanh 5–7 phút */
    videos: [],
    quickVideos: [
      {
        id: "v1", title: "Nhóm – Vành – Trường trong 6 phút", icon: "🧱",
        scenes: [
          { title: "Phép toán hai ngôi", steps: [
            { html: R`<h3>Phép toán hai ngôi</h3><div class="big">$\star: A\times A\to A$</div>`, say: "Chào mừng bạn đến với chương không. Mọi thứ bắt đầu từ khái niệm phép toán hai ngôi: đó là một ánh xạ biến mỗi cặp phần tử x, y của tập A thành một phần tử x sao y cũng nằm trong A." },
            { html: R`<ul class="reveal"><li>🔁 Kết hợp: $(x\star y)\star z=x\star(y\star z)$</li><li>↔️ Giao hoán: $x\star y=y\star x$</li></ul>`, say: "Phép toán có thể có tính kết hợp, nghĩa là có thể bỏ ngoặc tùy ý; và tính giao hoán, nghĩa là đổi chỗ hai phần tử không làm thay đổi kết quả." },
            { html: R`<ul class="reveal"><li>🎯 Đơn vị $e$: $x\star e=e\star x=x$</li><li>🔄 Nghịch đảo $x'$: $x\star x'=x'\star x=e$</li></ul>`, say: "Phần tử đơn vị e là phần tử không làm thay đổi ai cả. Phần tử x phẩy gọi là nghịch đảo của x nếu x sao x phẩy bằng e. Viết theo lối cộng, ta gọi là phần tử không và phần tử đối; viết theo lối nhân, ta gọi là số một và nghịch đảo." },
            { html: R`<div class="callout">💡 Đơn vị nếu có thì <b>duy nhất</b>: $e_1=e_1\star e_2=e_2$</div>`, say: "Một nhận xét nhỏ nhưng đẹp: phần tử đơn vị nếu có thì duy nhất, vì e một bằng e một sao e hai, và lại bằng e hai." }
          ]},
          { title: "Nhóm = K – Đ – N", steps: [
            { html: R`<h3>Nhóm $(G,\star)$</h3><div class="chips"><span class="chip c1">G1 · Kết hợp</span><span class="chip c2">G2 · Đơn vị</span><span class="chip c3">G3 · Nghịch đảo</span></div>`, say: "Một nhóm là một tập khác rỗng cùng một phép toán thỏa ba điều kiện: kết hợp, có đơn vị, và mọi phần tử đều có nghịch đảo. Hãy nhớ bằng ba chữ cái: K, Đ, N." },
            { html: R`<div class="chips"><span class="chip c4">G4 · Giao hoán ⇒ nhóm Abel</span></div>`, say: "Nếu có thêm tính giao hoán, ta gọi là nhóm giao hoán, hay nhóm Abel, theo tên nhà toán học Na Uy Niels Abel." },
            { html: R`<table class="mini"><tr><td>$(\mathbb N,+)$</td><td class="no">✗ thiếu phần tử đối</td></tr><tr><td>$(\mathbb Z,+)$</td><td class="yes">✓ nhóm Abel</td></tr><tr><td>$(\mathbb Q,\cdot)$</td><td class="no">✗ số 0 không có nghịch đảo</td></tr><tr><td>$(\mathbb Q\setminus\{0\},\cdot)$</td><td class="yes">✓ nhóm Abel</td></tr></table>`, say: "Thử vài ví dụ. N với phép cộng không phải nhóm vì không có số đối. Z với phép cộng là nhóm Abel. Q với phép nhân không phải nhóm vì số không không có nghịch đảo, nhưng bỏ số không đi thì lại là nhóm." }
          ]},
          { title: "Vành và Trường", steps: [
            { html: R`<h3>Vành $(R,+,\cdot)$</h3><ul class="reveal"><li>R1: $(R,+)$ là nhóm Abel</li><li>R2: nhân kết hợp</li><li>R3: phân phối hai phía</li></ul>`, say: "Vành có hai phép toán. Với phép cộng, nó là một nhóm Abel. Phép nhân có tính kết hợp, và phân phối hai phía đối với phép cộng. Ví dụ: Z, Q, R, và Z p." },
            { html: R`<h3>Trường $K$</h3><div class="callout">Vành giao hoán, có $1\neq0$, và <b>mọi $x\neq0$ đều có $x^{-1}$</b></div>`, say: "Trường là một vành giao hoán có đơn vị khác không, và mọi phần tử khác không đều có nghịch đảo. Nói nôm na: trường là nơi ta cộng, trừ, nhân, chia thoải mái, miễn là không chia cho không." },
            { html: R`<table class="mini"><tr><td>$\mathbb Q,\mathbb R,\mathbb C$</td><td class="yes">✓ trường</td></tr><tr><td>$\mathbb Z$</td><td class="no">✗ ($2^{-1}\notin\mathbb Z$)</td></tr><tr><td>$\mathbb Z_p$, $p$ nguyên tố</td><td class="yes">✓ trường</td></tr><tr><td>$\mathbb Z_6$</td><td class="no">✗ $[2][3]=[0]$</td></tr></table>`, say: "Q, R, C là các trường. Z không phải trường vì hai không có nghịch đảo nguyên. Z p là trường khi và chỉ khi p là số nguyên tố; chẳng hạn Z sáu không phải trường vì hai nhân ba bằng không." }
          ]},
          { title: "Đặc số", steps: [
            { html: R`<h3>Đặc số $\operatorname{char}K$</h3><div class="big">$\underbrace{1+1+\cdots+1}_{n}=0$</div>`, say: "Đặc số của một trường là số n dương nhỏ nhất sao cho cộng n lần số một thì được số không. Nếu không có n như vậy, đặc số bằng không." },
            { html: R`<div class="chips"><span class="chip c2">char ℚ = char ℝ = 0</span><span class="chip c3">char ℤ<sub>p</sub> = p</span><span class="chip c5">trong ℤ<sub>2</sub>: 1+1=0 !</span></div><div class="ladder"><span>Nhóm</span>→<span>Abel</span>→<span>Vành</span>→<span>Vành giao hoán</span>→<span>Trường</span></div>`, say: "Q và R có đặc số không, còn Z p có đặc số p. Tóm lại, hãy nhớ bậc thang: nhóm, nhóm Abel, vành, vành giao hoán, rồi trường. Mỗi bậc thêm một điều kiện. Hẹn gặp lại ở bài số phức!" }
          ]}
        ]
      },
      {
        id: "v2", title: "Số phức: dạng đại số & phép chia", icon: "🔢",
        scenes: [
          { title: "Đơn vị ảo i", steps: [
            { html: R`<h3>Đơn vị ảo</h3><div class="big">$i^2=-1$</div>`, say: "Phương trình x bình cộng một bằng không vô nghiệm trên R. Ta thêm vào một số mới, ký hiệu i, thỏa i bình phương bằng âm một." },
            { html: R`<div class="big">$z=a+ib,\quad a=\operatorname{Re}z,\ b=\operatorname{Im}z$</div>`, say: "Mỗi số phức có dạng z bằng a cộng i b, trong đó a là phần thực, b là phần ảo. Hai số phức bằng nhau khi phần thực bằng nhau và phần ảo bằng nhau." },
            { html: R`<div class="cycle"><span>$i$</span><span>$-1$</span><span>$-i$</span><span>$1$</span></div><p>$i^n$ lặp lại sau mỗi 4 bước ⇒ $i^{2026}=i^2=-1$</p>`, say: "Lũy thừa của i lặp lại theo chu kỳ bốn: i, trừ một, trừ i, một. Muốn tính i mũ hai nghìn không trăm hai mươi sáu, chỉ cần lấy hai nghìn không trăm hai mươi sáu chia bốn dư hai, nên kết quả là âm một." }
          ]},
          { title: "Cộng, nhân, liên hợp", steps: [
            { html: R`$$(a+ib)(c+id)=(ac-bd)+i(ad+bc)$$`, say: "Cộng thì cộng phần thực với phần thực, phần ảo với phần ảo. Nhân thì nhân như đa thức thông thường rồi thay i bình phương bằng âm một." },
            { html: R`<div class="callout">Liên hợp: $\bar z=a-ib$, &nbsp; $z\bar z=a^2+b^2$</div>`, say: "Số phức liên hợp của a cộng i b là a trừ i b. Điều kỳ diệu là z nhân z ngang luôn là số thực dương a bình cộng b bình. Đây chính là chìa khóa để chia số phức." }
          ]},
          { title: "Chia số phức", steps: [
            { html: R`$$\frac{2-5i}{3+4i}=\frac{(2-5i)(3-4i)}{(3+4i)(3-4i)}$$`, say: "Muốn chia, ta nhân cả tử và mẫu với liên hợp của mẫu. Ví dụ hai trừ năm i chia ba cộng bốn i: nhân trên dưới với ba trừ bốn i." },
            { html: R`$$=\frac{6-8i-15i+20i^2}{9+16}=\frac{-14-23i}{25}$$`, say: "Tử số bằng sáu trừ hai mươi ba i cộng hai mươi i bình, tức là âm mười bốn trừ hai mươi ba i. Mẫu bằng chín cộng mười sáu bằng hai mươi lăm." },
            { html: R`<div class="callout">🎯 Bài 1a: $\dfrac{1-i}{1+i}=\dfrac{(1-i)^2}{2}=\dfrac{-2i}{2}=-i$</div>`, say: "Áp dụng ngay cho bài một a: một trừ i chia một cộng i bằng một trừ i bình phương chia hai, bằng trừ hai i chia hai, bằng trừ i. Vậy phần thực bằng không, phần ảo bằng âm một." }
          ]}
        ]
      },
      {
        id: "v3", title: "Dạng lượng giác – de Moivre – Căn bậc n", icon: "🌸",
        scenes: [
          { title: "Modul và argument", steps: [
            { html: R`<div data-widget="plane" data-a="-1" data-b="1"></div>`, say: "Mỗi số phức a cộng i b là một điểm trên mặt phẳng. Khoảng cách từ gốc tọa độ đến điểm đó gọi là modul, ký hiệu r. Góc tạo với trục thực gọi là argument, ký hiệu phi." },
            { html: R`$$z=r(\cos\varphi+i\sin\varphi),\quad r=\sqrt{a^2+b^2}$$`, say: "Khi đó z bằng r nhân cos phi cộng i sin phi. Đây là dạng lượng giác. Giá trị chính của argument được chọn trong nửa khoảng từ trừ pi đến pi." },
            { html: R`<div class="callout">$-1+i$: $r=\sqrt2$, góc phần tư II ⇒ $\arg=\dfrac{3\pi}4$</div>`, say: "Ví dụ, trừ một cộng i có modul căn hai. Điểm này nằm ở góc phần tư thứ hai nên argument bằng ba pi trên bốn, chứ không phải trừ pi trên bốn. Luôn nhìn dấu của a và b để chọn đúng góc." }
          ]},
          { title: "Nhân modul – cộng góc", steps: [
            { html: R`$$|z_1z_2|=|z_1||z_2|,\qquad \operatorname{Arg}(z_1z_2)=\operatorname{Arg}z_1+\operatorname{Arg}z_2$$`, say: "Khi nhân hai số phức: modul thì nhân với nhau, còn góc thì cộng lại. Về hình học, nhân với một số phức là co dãn rồi quay." },
            { html: R`<div class="big">$(r(\cos\varphi+i\sin\varphi))^n=r^n(\cos n\varphi+i\sin n\varphi)$</div>`, say: "Nhân n lần ta được công thức de Moivre: lũy thừa n thì modul mũ n, góc nhân n." },
            { html: R`$$(1+i\sqrt3)^5=2^5\Big(\cos\tfrac{5\pi}3+i\sin\tfrac{5\pi}3\Big)=16-16\sqrt3\,i$$`, say: "Ví dụ một cộng i căn ba có modul hai và góc pi trên ba. Mũ năm cho modul ba mươi hai và góc năm pi trên ba. Kết quả là mười sáu trừ mười sáu căn ba i." }
          ]},
          { title: "Căn bậc n — đa giác đều", steps: [
            { html: R`$$w_k=\sqrt[n]r\Big(\cos\frac{\varphi+2k\pi}{n}+i\sin\frac{\varphi+2k\pi}{n}\Big),\ k=0,\dots,n-1$$`, say: "Ngược lại, căn bậc n của z: modul là căn bậc n thực của r, góc là phi cộng hai k pi, tất cả chia n, với k chạy từ không đến n trừ một. Vậy có đúng n căn." },
            { html: R`<div data-widget="roots" data-n="3" data-a="-1" data-b="0"></div>`, say: "Các căn này là đỉnh của một đa giác đều n cạnh. Chẳng hạn z mũ ba bằng trừ một có ba nghiệm: trừ một, và một phần hai cộng trừ i căn ba trên hai, tạo thành một tam giác đều nội tiếp đường tròn đơn vị." },
            { html: R`<div class="callout">🌟 $1+\omega+\omega^2+\cdots+\omega^{n-1}=0$ khi $\omega^n=1,\ \omega\neq1$</div>`, say: "Một kết quả hay dùng: tổng các căn bậc n của đơn vị bằng không, vì đó là tổng cấp số nhân với công bội omega khác một. Lấy phần thực ta suy ra tổng các cos hai k pi trên n bằng âm một." }
          ]}
        ]
      },
      {
        id: "v4", title: "Đa thức: chia Euclid, UCLN, Horner", icon: "➗",
        scenes: [
          { title: "Phép chia Euclid", steps: [
            { html: R`<div class="big">$P_0=QP_1+R,\quad \deg R<\deg P_1$</div>`, say: "Với hai đa thức P không và P một khác không, luôn tồn tại duy nhất thương Q và dư R sao cho P không bằng Q nhân P một cộng R, với bậc của R nhỏ hơn bậc của P một." },
            { html: R`<div class="chips"><span class="chip c1">① Chia</span><span class="chip c2">② Nhân</span><span class="chip c3">③ Trừ</span><span class="chip c4">④ Hạ</span></div>`, say: "Thuật toán gồm bốn động tác lặp lại: chia hạng tử cao nhất, nhân ngược lại, trừ đi, rồi hạ xuống. Dừng khi bậc của dư nhỏ hơn bậc số chia." },
            { html: R`$$2X^4-3X^3+4X^2-5X+6=(X^2-3X+1)(2X^2+3X+11)+25X-5$$`, say: "Ví dụ bài tám: chia hai X mũ bốn trừ ba X mũ ba cộng bốn X bình trừ năm X cộng sáu cho X bình trừ ba X cộng một, ta được thương hai X bình cộng ba X cộng mười một, dư hai mươi lăm X trừ năm." }
          ]},
          { title: "Horner & định lý Bézout", steps: [
            { html: R`<table class="horner"><tr><td></td><td>1</td><td>−2</td><td>4</td><td>−6</td><td>8</td></tr><tr><td>c = 1</td><td>1</td><td>−1</td><td>3</td><td>−3</td><td class="hl">5</td></tr></table>`, say: "Chia cho X trừ c thì dùng sơ đồ Horner: hạ hệ số đầu, rồi lần lượt nhân với c và cộng với hệ số kế tiếp. Với X mũ bốn trừ hai X mũ ba cộng bốn X bình trừ sáu X cộng tám chia cho X trừ một, ta được thương X mũ ba trừ X bình cộng ba X trừ ba, dư năm." },
            { html: R`<div class="callout">Định lý Bézout: dư của $P$ chia $X-c$ bằng $P(c)$. &nbsp; $c$ là nghiệm ⇔ $(X-c)\mid P$</div>`, say: "Định lý Bézout: dư khi chia P cho X trừ c chính là P của c. Do đó c là nghiệm khi và chỉ khi P chia hết cho X trừ c." }
          ]},
          { title: "UCLN & đẳng thức Bézout", steps: [
            { html: R`<div class="big">$\gcd(P_0,P_1)=\gcd(P_1,R)$</div>`, say: "Để tìm ước chung lớn nhất, ta dùng nhận xét: ước chung lớn nhất của P không và P một bằng ước chung lớn nhất của P một và phần dư R. Cứ chia liên tiếp, phần dư khác không cuối cùng chính là ước chung lớn nhất." },
            { html: R`$$U_k=U_{k-2}-Q_{k-1}U_{k-1},\quad V_k=V_{k-2}-Q_{k-1}V_{k-1}$$`, say: "Song song đó, ta tính hai dãy U và V bằng công thức truy hồi này, bắt đầu từ U không bằng một, V không bằng không, U một bằng không, V một bằng một." },
            { html: R`<div class="callout">$UP_0+VP_1=\gcd(P_0,P_1)$ &nbsp;— đẳng thức Bézout</div>`, say: "Ở bước cuối, ta thu được U và V thỏa U P không cộng V P một bằng ước chung lớn nhất. Đó là đẳng thức Bézout, sẽ dùng lại rất nhiều khi phân tích phân thức." }
          ]},
          { title: "Đa thức trên ℂ và ℝ", steps: [
            { html: R`<div class="callout">Định lý cơ bản: đa thức bậc $n\ge1$ trên $\mathbb C$ có <b>đúng $n$ nghiệm</b> kể cả bội</div>`, say: "Định lý cơ bản của đại số: mọi đa thức bậc dương trên trường số phức đều có nghiệm. Suy ra đa thức bậc n có đúng n nghiệm phức, kể cả bội." },
            { html: R`$$(X-c)(X-\bar c)=X^2-2\operatorname{Re}(c)X+|c|^2$$`, say: "Với đa thức hệ số thực, nghiệm phức đi theo cặp liên hợp. Ghép mỗi cặp lại ta được một tam thức bậc hai hệ số thực vô nghiệm thực. Hệ quả: đa thức thực bậc lẻ luôn có nghiệm thực." }
          ]}
        ]
      },
      {
        id: "v5", title: "Giải phương trình & phân thức đơn giản", icon: "🧩",
        scenes: [
          { title: "Nghiệm hữu tỉ", steps: [
            { html: R`<div class="big">$\dfrac pq$ là nghiệm ⇒ $p\mid a_0,\ q\mid a_n$</div>`, say: "Với đa thức hệ số nguyên, nếu p trên q tối giản là nghiệm thì p là ước của hệ số tự do, q là ước của hệ số cao nhất. Vì vậy chỉ có hữu hạn ứng viên để thử." },
            { html: R`<div class="callout">$3x^4+5x^3+x^2+5x-2$: thử $\pm1,\pm2,\pm\tfrac13,\pm\tfrac23$ ⇒ nghiệm $\tfrac13,\ -2$</div>`, say: "Ví dụ ba x mũ bốn cộng năm x mũ ba cộng x bình cộng năm x trừ hai: ứng viên là cộng trừ một, cộng trừ hai, cộng trừ một phần ba, cộng trừ hai phần ba. Thử bằng Horner ta thấy một phần ba và trừ hai là nghiệm." }
          ]},
          { title: "Cardano cho bậc 3", steps: [
            { html: R`<div class="big">$X^3+pX+q=0,\quad X=u+v,\ uv=-\tfrac p3$</div>`, say: "Phương trình bậc ba sau khi tịnh tiến có dạng X mũ ba cộng p X cộng q bằng không. Đặt X bằng u cộng v với u v bằng trừ p trên ba." },
            { html: R`$$u^3+v^3=-q,\quad u^3v^3=-\frac{p^3}{27}$$`, say: "Khi đó u mũ ba và v mũ ba là hai nghiệm của một phương trình bậc hai. Giải ra rồi khai căn bậc ba." },
            { html: R`<div class="callout">$x^3+45x-98=0$: $u^3=125,\ v^3=-27$ ⇒ $x=5-3=2$</div>`, say: "Ví dụ x mũ ba cộng bốn mươi lăm x trừ chín mươi tám: u mũ ba bằng một trăm hai mươi lăm, v mũ ba bằng trừ hai mươi bảy, nên u bằng năm, v bằng trừ ba, và x bằng hai. Chia cho x trừ hai, giải phương trình bậc hai còn lại ta được trừ một cộng trừ bốn căn ba i." }
          ]},
          { title: "Phân thức đơn giản", steps: [
            { html: R`$$\frac PQ=A(X)+\sum\frac{a_{ij}}{(X-c_i)^j}+\sum\frac{b_{ij}X+c_{ij}}{(X^2+p_iX+q_i)^j}$$`, say: "Mọi phân thức thực đều phân tích duy nhất thành phần nguyên A cộng các phân thức đơn giản: loại một có mẫu là lũy thừa của X trừ c, loại hai có mẫu là lũy thừa của tam thức vô nghiệm." },
            { html: R`<div class="callout">Nghiệm đơn $a$ của $Q$: hệ số $\dfrac{A}{X-a}$ là $A=\dfrac{P(a)}{Q'(a)}$ — <b>che nhân tử</b></div>`, say: "Mẹo cực nhanh cho nghiệm đơn: hệ số ứng với một trên X trừ a bằng P của a chia Q phẩy của a. Đây chính là bài mười tám trong giáo trình." },
            { html: R`$$\frac{2}{(X-1)(X-2)(X-3)}=\frac1{X-1}-\frac2{X-2}+\frac1{X-3}$$`, say: "Ví dụ: hai chia tích X trừ một, X trừ hai, X trừ ba. Che lần lượt từng nhân tử ta được các hệ số một, trừ hai, và một. Chúc mừng bạn đã hoàn thành chương không! Hãy sang phần luyện tập nhé." }
          ]}
        ]
      }
    ],

    /* ---------- FLASHCARD ---------- */
    flashcards: [
      { f: R`Nhóm cần những tiên đề nào?`, b: R`(G1) kết hợp, (G2) có đơn vị, (G3) mọi phần tử khả nghịch. Thêm (G4) giao hoán ⇒ nhóm Abel. <b>K–Đ–N</b>.` },
      { f: R`Vành $(R,+,\cdot)$ là gì?`, b: R`$(R,+)$ nhóm Abel; nhân kết hợp; nhân phân phối hai phía đối với cộng.` },
      { f: R`Trường là gì?`, b: R`Vành giao hoán có đơn vị $1\neq0$ và mọi phần tử khác 0 đều có nghịch đảo.` },
      { f: R`Khi nào $\mathbb Z_n$ là trường?`, b: R`Khi và chỉ khi $n$ là số nguyên tố.` },
      { f: R`Đặc số của $\mathbb Q$, $\mathbb R$, $\mathbb Z_p$?`, b: R`$0,\ 0,\ p$.` },
      { f: R`$i^n$ = ?`, b: R`Chu kỳ 4: $i^{4k}=1,\ i^{4k+1}=i,\ i^{4k+2}=-1,\ i^{4k+3}=-i$.` },
      { f: R`Công thức chia $\dfrac{a+ib}{c+id}$`, b: R`$\dfrac{ac+bd}{c^2+d^2}+i\dfrac{bc-ad}{c^2+d^2}$ — nhân tử, mẫu với liên hợp của mẫu.` },
      { f: R`$z\bar z$ = ?`, b: R`$a^2+b^2=|z|^2$ (số thực không âm).` },
      { f: R`Modul và argument của $z=a+ib$`, b: R`$r=\sqrt{a^2+b^2}$; $\cos\varphi=a/r$, $\sin\varphi=b/r$; giá trị chính $\arg z\in(-\pi,\pi]$.` },
      { f: R`$\arg(-1-i\sqrt3)$ = ?`, b: R`$-\dfrac{2\pi}3$ (góc phần tư III).` },
      { f: R`Công thức de Moivre`, b: R`$(r(\cos\varphi+i\sin\varphi))^n=r^n(\cos n\varphi+i\sin n\varphi)$.` },
      { f: R`Căn bậc $n$ của $r(\cos\varphi+i\sin\varphi)$`, b: R`$w_k=\sqrt[n]r\big(\cos\frac{\varphi+2k\pi}n+i\sin\frac{\varphi+2k\pi}n\big)$, $k=0..n-1$ — $n$ đỉnh đa giác đều.` },
      { f: R`Tổng các căn bậc $n$ của đơn vị ($n\ge2$)`, b: R`Bằng $0$.` },
      { f: R`$\cos x$ và $\sin x$ theo $e^{ix}$`, b: R`$\cos x=\frac{e^{ix}+e^{-ix}}2$, $\sin x=\frac{e^{ix}-e^{-ix}}{2i}$.` },
      { f: R`$\sin^3x$ hạ bậc`, b: R`$\dfrac{3\sin x-\sin3x}4$.` },
      { f: R`$\cos^3 x$ hạ bậc`, b: R`$\dfrac{3\cos x+\cos3x}4$.` },
      { f: R`$\deg(PQ)$ = ?`, b: R`$\deg P+\deg Q$ (trên một trường).` },
      { f: R`Phép chia Euclid`, b: R`$P_0=QP_1+R$, $\deg R<\deg P_1$, $Q,R$ duy nhất.` },
      { f: R`UCLN tìm bằng cách nào?`, b: R`Chia Euclid liên tiếp; phần dư khác 0 cuối cùng là UCLN (sai khác hằng số).` },
      { f: R`Đẳng thức Bézout (đa thức)`, b: R`Tồn tại $U,V$: $UP_0+VP_1=\gcd(P_0,P_1)$.` },
      { f: R`Truy hồi $U_k, V_k$`, b: R`$U_0=1,V_0=0,U_1=0,V_1=1$; $U_k=U_{k-2}-Q_{k-1}U_{k-1}$, $V_k=V_{k-2}-Q_{k-1}V_{k-1}$.` },
      { f: R`Định lý Bézout (nghiệm)`, b: R`$c$ là nghiệm của $P$ ⇔ $P=(X-c)Q$. Dư khi chia $P$ cho $X-c$ là $P(c)$.` },
      { f: R`Sơ đồ Horner`, b: R`$b_{n-1}=a_n$, $b_{k-1}=b_kc+a_k$; số cuối là $P(c)$.` },
      { f: R`Nghiệm bội $m$`, b: R`$P=(X-c)^mP_1$, $P_1(c)\neq0$.` },
      { f: R`Định lý cơ bản của đại số`, b: R`Mọi đa thức bậc $>0$ trên $\mathbb C$ có nghiệm phức ⇒ có đúng $n$ nghiệm kể cả bội.` },
      { f: R`Đa thức thực có nghiệm $c\notin\mathbb R$ thì…`, b: R`$\bar c$ cũng là nghiệm; $P$ chia hết cho $X^2-2\operatorname{Re}(c)X+|c|^2$.` },
      { f: R`Đa thức thực bậc lẻ`, b: R`Luôn có ít nhất một nghiệm thực.` },
      { f: R`Viète: tổng và tích nghiệm của $a_0z^n+a_1z^{n-1}+\cdots+a_n$`, b: R`$S=-\frac{a_1}{a_0}$, $P=(-1)^n\frac{a_n}{a_0}$.` },
      { f: R`Nghiệm hữu tỉ $\frac pq$ của đa thức hệ số nguyên`, b: R`$p\mid a_0$ (hệ số tự do), $q\mid a_n$ (hệ số cao nhất).` },
      { f: R`Cardano: $X^3+pX+q=0$`, b: R`$X=u+v$, $uv=-\frac p3$, $u^3+v^3=-q$ ⇒ $u^3,v^3$ là nghiệm của $t^2+qt-\frac{p^3}{27}=0$.` },
      { f: R`Biệt thức của $x^3+px+q$`, b: R`$(x_1-x_2)^2(x_1-x_3)^2(x_2-x_3)^2=-4p^3-27q^2$.` },
      { f: R`Hệ số của $\frac{A}{X-a}$ khi $a$ là nghiệm đơn của $Q$`, b: R`$A=\dfrac{P(a)}{Q'(a)}$.` },
      { f: R`$X^n-1$ trên $\mathbb R$ ghép cặp thế nào?`, b: R`$(X-e^{i\theta})(X-e^{-i\theta})=X^2-2\cos\theta\,X+1$, $\theta=\frac{2k\pi}n$.` }
    ],

    /* ---------- GHÉP CẶP (mini game) ---------- */
    match: [
      [R`$i^{2026}$`, R`$-1$`],
      [R`$|3-4i|$`, R`$5$`],
      [R`$\arg(-1+i)$`, R`$\frac{3\pi}4$`],
      [R`$\frac{1-i}{1+i}$`, R`$-i$`],
      [R`$(1+i)^2$`, R`$2i$`],
      [R`$\operatorname{char}\mathbb Z_{11}$`, R`$11$`],
      [R`$\overline{2+3i}$`, R`$2-3i$`],
      [R`Dư của $X^3+1$ chia $X-2$`, R`$9$`],
      [R`$\gcd(X^2-1,X^2-3X+2)$`, R`$X-1$`],
      [R`Số nghiệm phức của $z^8=1+i$`, R`$8$`],
      [R`$\sum$ căn bậc 5 của 1`, R`$0$`],
      [R`$(\cos\frac\pi6+i\sin\frac\pi6)^3$`, R`$i$`],
      [R`$[3]^{-1}$ trong $\mathbb Z_5$`, R`$[2]$`],
      [R`$\deg(PQ)$, $\deg P=3,\deg Q=4$`, R`$7$`]
    ]
  };
})();
