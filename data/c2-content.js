/* =========================================================
   CHƯƠNG 2 — MA TRẬN · PHƯƠNG PHÁP KHỬ GAUSS  (nội dung lý thuyết, dạng bài, video ôn nhanh)
   Nguồn: Giáo trình Đại số và Hình học giải tích 1 — Tạ Lê Lợi (ĐH Đà Lạt), trang 27–39
   ========================================================= */
(function () {
  const R = String.raw;
  window.DSTT = window.DSTT || { chapters: {} };

  window.DSTT.chapters[2] = {
    id: 2,
    code: "C2",
    title: "Ma trận – Phương pháp khử Gauss",
    subtitle: "Ma trận · Phép toán ma trận · Biến đổi sơ cấp & hạng · Hệ phương trình tuyến tính · Gauss–Jordan",
    color: "#34d399",
    sourcePdf: "Chương 2.pdf",
    lecturePdf: "bai-giang/chuong2.pdf",
    /* Các mục nhỏ của giáo trình → mục lý thuyết (t) + video bài giảng (v) */
    sections: {
      "1.1": { title: "Định nghĩa ma trận, ma trận bằng nhau, tập Mat(m,n)", t: "t1", v: "bg1" },
      "1.2": { title: "Các ma trận đặc biệt", t: "t1", v: "bg1" },
      "2.1": { title: "Cộng ma trận", t: "t2", v: "bg2" },
      "2.2": { title: "Nhân một số với ma trận", t: "t2", v: "bg2" },
      "2.3": { title: "Nhân ma trận", t: "t3", v: "bg2" },
      "2.4": { title: "Ma trận ngược", t: "t4", v: "bg2" },
      "2.5": { title: "Phép chuyển vị ma trận", t: "t5", v: "bg2" },
      "2.6": { title: "Lũy thừa ma trận", t: "t5", v: "bg2" },
      "2.7": { title: "Biến đổi sơ cấp, ma trận sơ cấp", t: "t6", v: "bg2" },
      "2.8": { title: "Ma trận dạng bậc thang", t: "t7", v: "bg2" },
      "2.9": { title: "Thuật toán Gauss, hạng của ma trận", t: "t7", v: "bg2" },
      "2.10": { title: "Định lý dạng chuẩn PAQ", t: "t7", v: "bg2" },
      "3.1": { title: "Hệ phương trình tuyến tính", t: "t8", v: "bg3" },
      "3.2": { title: "Biểu diễn ma trận Ax = b", t: "t8", v: "bg3" },
      "3.3": { title: "Các phép biến đổi tương đương của hệ", t: "t8", v: "bg3" },
      "3.4": { title: "Định lý: đưa hệ về dạng bậc thang", t: "t8", v: "bg3" },
      "3.5": { title: "Phương pháp khử Gauss", t: "t9", v: "bg3" },
      "3.6": { title: "Biện luận số nghiệm theo hạng", t: "t9", v: "bg3" },
      "3.7": { title: "Phương pháp Gauss–Jordan tính ma trận ngược", t: "t10", v: "bg3" }
    },
    goals: [
      R`Hiểu <b>ma trận</b> $A=(a_{ij})_{m\times n}$, các ma trận đặc biệt (không, vuông, đường chéo, đơn vị, tam giác) và các phép toán: <b>cộng, nhân số, nhân ma trận, chuyển vị, lũy thừa</b>.`,
      R`Nắm vững quy tắc <b>“dòng × cột”</b> của phép nhân, điều kiện nhân được, và các tính chất: kết hợp, phân phối, <b>không giao hoán</b>, có ước của không.`,
      R`Biết <b>ma trận ngược</b>, tính chất $(AB)^{-1}=B^{-1}A^{-1}$, $({}^tA)^{-1}={}^t(A^{-1})$, và tìm $A^{-1}$ bằng <b>Gauss–Jordan</b> $(A\mid I)\to(I\mid A^{-1})$.`,
      R`Thành thạo 3 <b>biến đổi sơ cấp</b>, <b>thuật toán Gauss</b> đưa ma trận về <b>dạng bậc thang</b>, tính <b>hạng</b> (kể cả có tham số).`,
      R`Giải hệ $Ax=b$ bằng <b>phương pháp khử Gauss</b> và <b>biện luận</b>: duy nhất nghiệm / vô số nghiệm (bậc tự do $n-r$) / vô nghiệm.`
    ],

    /* ---------- BẢN ĐỒ TƯ DUY ---------- */
    mindmap: {
      center: "Chương II",
      branches: [
        { name: "Ma trận", t: "t1", color: "#34d399", items: ["A = (aᵢⱼ) cấp m×n", "Mat_K(m,n)", "vuông, đường chéo", "đơn vị Iₙ", "tam giác trên/dưới"] },
        { name: "Phép toán", t: "t3", color: "#fb923c", items: ["A + B, αA", "AB: dòng × cột", "AB ≠ BA", "ᵗA, ᵗ(AB) = ᵗB ᵗA", "Aᵏ"] },
        { name: "Ma trận ngược", t: "t4", color: "#2dd4bf", items: ["XA = AX = I", "(AB)⁻¹ = B⁻¹A⁻¹", "Gl_K(n)", "2×2: (1/(ad−bc))·…", "Gauss–Jordan"] },
        { name: "Biến đổi sơ cấp & hạng", t: "t7", color: "#fbbf24", items: ["Dᵢ↔Dⱼ, αDᵢ, Dᵢ+αDⱼ", "ma trận sơ cấp", "bậc thang", "rank = số dòng ≠ 0", "PAQ = (I_r 0; 0 0)"] },
        { name: "Hệ phương trình", t: "t9", color: "#f472b6", items: ["Ax = b", "(A | b) → bậc thang", "r = m = n: duy nhất", "r < n: bậc tự do n − r", "0 = b ≠ 0: vô nghiệm"] }
      ]
    },

    /* ---------- PHÒNG THÍ NGHIỆM ---------- */
    lab: [
      { icon: "🧮", title: "Máy tính ma trận", desc: R`Cộng, trừ, $\alpha A+\beta B$, nhân $AB$ / $BA$ (hiện cách tính <b>từng phần tử</b> “dòng × cột”, báo khi không nhân được), chuyển vị, lũy thừa $A^k$, nghịch đảo — kết quả <b>phân số chính xác</b>.`, widget: "matcalc" },
      { icon: "🪜", title: "Khử Gauss từng bước & tính hạng", desc: R`Nhập ma trận (hoặc ma trận mở rộng), xem <b>từng phép biến đổi dòng</b> $D_i\leftrightarrow D_j$, $D_i-\alpha D_k$ theo đúng thuật toán Gauss (mục 2.9), dạng bậc thang, phần tử trụ và hạng. Có chế độ Gauss–Jordan.`, widget: "gauss" },
      { icon: "🎯", title: "Giải và biện luận hệ phương trình", desc: R`Nhập $(A\mid b)$: công cụ khử Gauss, so sánh $\operatorname{rank}A$ với $\operatorname{rank}(A\mid b)$, chỉ ra <b>trường hợp 1 / 2 / 3a / 3b</b> (mục 3.6) và viết <b>nghiệm tổng quát</b> theo biến tự do.`, widget: "linsys" },
      { icon: "🔁", title: "Gauss–Jordan tìm ma trận ngược", desc: R`Biến đổi $(A\mid I)\to(I\mid A^{-1})$ từng bước (mục 3.7); báo “không khả nghịch” khi $\operatorname{rank}A \lt n$; kiểm tra lại $AA^{-1}=I$.`, widget: "gaussinv" },
      { icon: "🧱", title: "Ma trận sơ cấp = biến đổi sơ cấp", desc: R`Chọn một biến đổi sơ cấp trên dòng hoặc cột: xem ma trận sơ cấp $E$, ma trận ngược $E^{-1}$, và kiểm chứng Mệnh đề: biến đổi dòng = nhân <b>trái</b> với $E$, biến đổi cột = nhân <b>phải</b>.`, widget: "elem" }
    ],

    /* ---------- LÝ THUYẾT TÓM TẮT ---------- */
    theory: [
      {
        id: "t1", icon: "🧱", title: "Ma trận — định nghĩa và các ma trận đặc biệt",
        blocks: [
          { type: "def", title: "1.1 Định nghĩa", html: R`Một $m\times n$ <b>ma trận</b> (ma trận cấp $m\times n$) trên trường $K$ ($K=\mathbb R$ hay $\mathbb C$) là một bảng số gồm $m$ <b>dòng</b>, $n$ <b>cột</b>:
            $$A=(a_{ij})_{m\times n}=$$ $$\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{pmatrix},\qquad a_{ij}\in K$$
            $a_{ij}$ là <b>phần tử dòng $i$ cột $j$</b>. Ký hiệu $Mat_K(m,n)$ là tập mọi $m\times n$ ma trận trên $K$.` },
          { type: "def", title: "Hai ma trận bằng nhau", html: R`$A=B$ khi chúng <b>cùng cấp</b> và <b>mọi phần tử cùng vị trí bằng nhau</b>: $a_{ij}=b_{ij}$ với mọi $i,j$.` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`Ma trận cột $m\times1$, ma trận dòng $1\times n$. <b>Ma trận liên thuộc</b> của đồ thị: $a_{ij}$ = số đường nối đỉnh $V_i$ với $V_j$. <b>Ô vuông kỳ ảo</b> cấp 3: $\begin{pmatrix}6&1&8\\7&5&3\\2&9&4\end{pmatrix}$ — tổng mỗi dòng, mỗi cột, mỗi đường chéo đều bằng $15$.` },
          { type: "def", title: "1.2 Các ma trận đặc biệt", html: R`<ul><li><b>Ma trận không</b> $O_{m\times n}$: mọi $a_{ij}=0$.</li><li><b>Ma trận vuông cấp $n$</b>: cấp $n\times n$; $Mat_K(n,n)=Mat_K(n)$.</li><li><b>Ma trận đường chéo</b>: vuông, $a_{ij}=0$ khi $i\neq j$; ký hiệu $\operatorname{diag}(a_{11},\dots,a_{nn})$.</li><li><b>Ma trận đơn vị</b> $I_n$: đường chéo với mọi $a_{ii}=1$.</li><li><b>Tam giác trên</b> (tam giác dưới): vuông, $a_{ij}=0$ khi $i>j$ (khi $i \lt j$).</li></ul>` },
          { type: "tip", title: "Mẹo nhớ: “dòng trước, cột sau”", html: R`Cấp $m\times n$ và chỉ số $a_{ij}$ luôn đọc <b>dòng trước, cột sau</b> (như “hàng ghế $i$, số ghế $j$” trong rạp chiếu phim). <b>Tam giác trên</b> = các số khác 0 nằm <b>trên</b> (và trên) đường chéo, phía <b>dưới</b> toàn số 0: $a_{ij}=0$ khi $i>j$ (chỉ số dòng lớn hơn ⇒ nằm dưới).` },
          { type: "warn", title: "Bẫy hay gặp", html: R`Ma trận $2\times3$ và $3\times2$ là <b>khác cấp</b> — không bao giờ bằng nhau, không cộng được. Ma trận là một <b>bảng số</b>, không phải một số (khác với định thức ở Chương V: $\begin{vmatrix}\cdot\end{vmatrix}$ là một số).` }
        ]
      },
      {
        id: "t2", icon: "➕", title: "Cộng ma trận và nhân một số với ma trận",
        blocks: [
          { type: "def", title: "2.1 Cộng ma trận", html: R`Với $A=(a_{ij}),B=(b_{ij})\in Mat_K(m,n)$: $\ A+B=(a_{ij}+b_{ij})\in Mat_K(m,n)$ — cộng <b>từng phần tử cùng vị trí</b>.` },
          { type: "thm", title: "Tính chất phép cộng", html: R`(i) $A+B=B+A$; $\ $(ii) $(A+B)+C=A+(B+C)$; $\ $(iii) $A+O=O+A=A$. Ma trận đối $-A=(-a_{ij})$ cho $A+(-A)=O$.` },
          { type: "def", title: "2.2 Nhân một số với ma trận", html: R`Với $\alpha\in K$: $\ \alpha A=(\alpha a_{ij})$ — nhân $\alpha$ vào <b>mọi phần tử</b>.` },
          { type: "thm", title: "Tính chất", html: R`(i) $\alpha(\beta A)=(\alpha\beta)A$; $\ $(ii) $(\alpha+\beta)A=\alpha A+\beta A$; $\ $(iii) $\alpha(A+B)=\alpha A+\alpha B$.<br>Cùng với tính chất phép cộng, $Mat_K(m,n)$ thỏa đủ <b>8 tiên đề</b> — nó sẽ là một <b>không gian vector</b> (Chương III).` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`$$3\begin{pmatrix}1&2&x\\0&-1&-2\end{pmatrix}-2\begin{pmatrix}1&1&y\\1&0&1\end{pmatrix}=\begin{pmatrix}1&4&3x-2y\\-2&-3&-8\end{pmatrix}.$$` },
          { type: "tip", title: "Mẹo nhớ", html: R`Cộng và nhân số với ma trận giống hệt cộng và nhân số với <b>vector tọa độ</b> ở Chương I — chỉ là các tọa độ được xếp thành bảng. Muốn tìm ẩn trong đẳng thức ma trận: <b>so sánh từng vị trí</b> ⇒ được hệ phương trình.` },
          { type: "warn", title: "Bẫy", html: R`$\alpha A$ nhân $\alpha$ vào <b>tất cả</b> phần tử (khác với định thức ở Chương V: nhân một số vào định thức chỉ nhân vào <b>một</b> dòng). Không cộng được hai ma trận khác cấp.` }
        ]
      },
      {
        id: "t3", icon: "✖️", title: "Nhân ma trận — quy tắc “dòng × cột”",
        blocks: [
          { type: "def", title: "2.3 Định nghĩa", html: R`Cho $A=(a_{ij})\in Mat_K(m,n)$, $B=(b_{jk})\in Mat_K(n,p)$. Tích $AB=(c_{ik})\in Mat_K(m,p)$ với
            $$c_{ik}=a_{i1}b_{1k}+a_{i2}b_{2k}+\cdots+a_{in}b_{nk}=\sum_{j=1}^n a_{ij}b_{jk}.$$
            <b>Chỉ định nghĩa $AB$ khi số cột của $A$ = số dòng của $B$</b> $(=n)$.` },
          { type: "formula", title: "Sơ đồ cấp", html: R`$$(m\times\underbrace{n)\cdot(n}_{\text{bằng nhau}}\times p)\ \longrightarrow\ m\times p$$ Phần tử $c_{ik}$ = (dòng $i$ của $A$)·(cột $k$ của $B$) — nhân tương ứng rồi cộng, như <b>tích vô hướng</b> ở Chương I.` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`$\begin{pmatrix}a_1&\cdots&a_n\end{pmatrix}\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}=a_1x_1+\cdots+a_nx_n$ (ma trận $1\times1$).<br>$\,{}^te_iA$ = dòng $i$ của $A$; $Ae_j$ = cột $j$ của $A$ ⇒ $I_mA=A$, $AI_n=A$.` },
          { type: "thm", title: "Tính chất (khi các phép toán có nghĩa)", html: R`(i) $A(BC)=(AB)C$ (kết hợp); $\ $(ii) $(A+A')B=AB+A'B$; $\ $(iii) $A(B+B')=AB+AB'$; $\ $(iv) <b>nói chung $AB\neq BA$</b>.<br>Ví dụ giáo trình: $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$ cho $AB=A$ nhưng $BA=O$.` },
          { type: "note", title: "Nhận xét quan trọng (trang 32)", html: R`Dòng $i$ của $AB$ = (dòng $i$ của $A$)$\cdot B$; cột $k$ của $AB$ = $A\cdot$(cột $k$ của $B$). Hệ quả: $B$ có một cột bằng 0 ⇒ cột đó của $AB$ bằng 0; $B$ có hai cột bằng nhau ⇒ $AB$ cũng vậy (Bài 8).` },
          { type: "tip", title: "Mẹo nhớ: “ngón trái ngang, ngón phải dọc”", html: R`Tay trái lướt <b>ngang</b> theo dòng $i$ của $A$, tay phải lướt <b>dọc</b> theo cột $k$ của $B$, nhân từng cặp rồi cộng ⇒ được $c_{ik}$. Kiểm tra cấp trước: viết $(m\times n)(n\times p)$, hai số “ở giữa” phải bằng nhau, hai số “ở ngoài” là cấp của tích.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>$AB=O$ <b>không</b> suy ra $A=O$ hoặc $B=O$ (có “ước của không”).</li><li>$AB=AC$, $A\neq O$ <b>không</b> suy ra $B=C$ (không được “giản ước”, trừ khi $A$ khả nghịch).</li><li>$(A+B)^2=A^2+AB+BA+B^2$, <b>khác</b> $A^2+2AB+B^2$; $(A+B)(A-B)\neq A^2-B^2$ nói chung.</li></ul>` }
        ]
      },
      {
        id: "t4", icon: "🔄", title: "Ma trận ngược (ma trận khả nghịch)",
        blocks: [
          { type: "def", title: "2.4 Định nghĩa", html: R`$A\in Mat_K(n)$ (vuông) gọi là <b>khả nghịch</b> nếu tồn tại $X\in Mat_K(n)$ sao cho $XA=AX=I_n$. Khi đó $X$ <b>duy nhất</b>, gọi là <b>ma trận ngược</b> của $A$, ký hiệu $A^{-1}$: $\ A^{-1}A=AA^{-1}=I_n$.<br>$Gl_K(n)$ = tập các ma trận vuông cấp $n$ khả nghịch.` },
          { type: "thm", title: "Tính chất", html: R`Cho $A,B\in Gl_K(n)$. Khi đó $A^{-1},B^{-1},AB\in Gl_K(n)$ và
            $$\text{(i) }(A^{-1})^{-1}=A,\qquad \text{(ii) }(AB)^{-1}=B^{-1}A^{-1}.$$
            <i>Chứng minh (ii):</i> $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I$; tương tự $(B^{-1}A^{-1})(AB)=I$. $\square$` },
          { type: "formula", title: "Ma trận vuông cấp 2 (Bài 18)", html: R`$$A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\ ad-bc\neq0\ \Longrightarrow\ A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$ Ví dụ giáo trình: $\begin{pmatrix}2&1\\3&2\end{pmatrix}^{-1}=\begin{pmatrix}2&-1\\-3&2\end{pmatrix}$. Ma trận $\begin{pmatrix}1&1\\2&2\end{pmatrix}$ không khả nghịch.` },
          { type: "note", title: "Tìm ma trận ngược bằng đa thức ma trận", html: R`Nếu tìm được hệ thức $A^2+pA+qI=O$ với $q\neq0$ thì $A\left(-\frac1q(A+pI)\right)=I$ ⇒ $A^{-1}=-\frac1q(A+pI)$. Ví dụ Bài 17: $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ thỏa $A^2=A+2I$ ⇒ $A\cdot\frac12(A-I)=I$ ⇒ $A^{-1}=\frac12(A-I)$.` },
          { type: "warn", title: "Lưu ý về giáo trình (Bài 17)", html: R`Đề Bài 17 yêu cầu chứng minh $A^2=A+I$ với $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$. Tính trực tiếp: $A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=A+2I$ (phần tử chéo là $0\cdot0+1\cdot1+1\cdot1=2$). Vậy hệ thức đúng là $A^2=A+2I$ và $A^{-1}=\frac12(A-I)$ (đã kiểm tra bằng SymPy). Đề được giữ nguyên trên web.` },
          { type: "tip", title: "Mẹo nhớ: “cởi áo”", html: R`$(AB)^{-1}=B^{-1}A^{-1}$ — <b>đảo thứ tự</b> như mặc áo sơ mi rồi áo khoác: lúc cởi phải cởi áo khoác trước. Tương tự $\,{}^t(AB)={}^tB\,{}^tA$. Ma trận $2\times2$: “<b>đổi chỗ</b> đường chéo chính, <b>đổi dấu</b> đường chéo phụ, chia cho $ad-bc$”.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>Chỉ ma trận <b>vuông</b> mới bàn tới khả nghịch; không có “phép chia ma trận” $\frac BA$ — phải viết rõ $A^{-1}B$ hay $BA^{-1}$ (hai cái khác nhau!).</li><li>$(A+B)^{-1}\neq A^{-1}+B^{-1}$; thậm chí $A,B$ khả nghịch mà $A+B$ không khả nghịch ($B=-A$, Bài 12).</li></ul>` }
        ]
      },
      {
        id: "t5", icon: "↔️", title: "Chuyển vị và lũy thừa ma trận",
        blocks: [
          { type: "def", title: "2.5 Phép chuyển vị", html: R`$A=(a_{ij})\in Mat_K(m,n)$ có <b>ma trận chuyển vị</b> $\,{}^tA=({}^ta_{ji})\in Mat_K(n,m)$ với $\,{}^ta_{ji}=a_{ij}$ — <b>dòng của $A$ thành cột của $\,{}^tA$</b>.<br>Ví dụ: $\,{}^t\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$.` },
          { type: "thm", title: "Tính chất", html: R`(i) $\,{}^t(A+B)={}^tA+{}^tB$; $\ $(ii) $\,{}^t(\alpha A)=\alpha\,{}^tA$; $\ $(iii) $\,{}^t(AC)={}^tC\,{}^tA$; $\ $(iv) $\,{}^t(D^{-1})=({}^tD)^{-1}$.<br><i>Chứng minh (iv):</i> từ (iii), $\,{}^tD\,{}^t(D^{-1})={}^t(D^{-1}D)={}^tI_n=I_n$, tương tự $\,{}^t(D^{-1})\,{}^tD=I_n$. $\square$` },
          { type: "def", title: "2.6 Lũy thừa", html: R`$A$ vuông cấp $n$, $k\in\mathbb N$: $\ A^0=I_n$, $A^1=A$, $A^k=\underbrace{AA\cdots A}_{k\text{ lần}}$.` },
          { type: "formula", title: "Hai công thức (giáo trình, chứng minh bằng quy nạp)", html: R`$$\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}^k=\begin{pmatrix}\cos k\varphi&-\sin k\varphi\\\sin k\varphi&\cos k\varphi\end{pmatrix},\qquad \operatorname{diag}(\lambda_1,\dots,\lambda_n)^k=\operatorname{diag}(\lambda_1^k,\dots,\lambda_n^k).$$` },
          { type: "note", title: "Kỹ thuật tính $A^n$", html: R`① Tính $A^2,A^3,A^4$ ⇒ <b>đoán</b> công thức ⇒ <b>chứng minh quy nạp</b> $A^{k+1}=A^kA$.<br>② Tách $A=\lambda I+N$ với $N^p=O$; vì $\lambda I$ giao hoán với $N$ nên dùng được <b>nhị thức Newton</b>: $\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}^n=\begin{pmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{pmatrix}$.<br>③ $A^2=cA$ ⇒ $A^n=c^{n-1}A$: $\begin{pmatrix}1&1\\1&1\end{pmatrix}^n=2^{n-1}\begin{pmatrix}1&1\\1&1\end{pmatrix}$.` },
          { type: "tip", title: "Mẹo nhớ", html: R`Chuyển vị = “<b>lật qua đường chéo chính</b>” (đường chéo đứng yên). Ma trận quay góc $\varphi$ lũy thừa $k$ = quay góc $k\varphi$ — giống <b>công thức Moivre</b> $(\cos\varphi+i\sin\varphi)^k$ ở Chương 0.` },
          { type: "warn", title: "Bẫy", html: R`$\,{}^t(AB)={}^tB\,{}^tA$ (đảo thứ tự), <b>không</b> phải $\,{}^tA\,{}^tB$ (thậm chí $\,{}^tA\,{}^tB$ có thể không nhân được). $(AB)^k\neq A^kB^k$ khi $AB\neq BA$ — Bài 5: $A^4=I$, $B^3=I$ nhưng $(AB)^{12}\neq I$.` }
        ]
      },
      {
        id: "t6", icon: "🪄", title: "Biến đổi sơ cấp và ma trận sơ cấp",
        blocks: [
          { type: "def", title: "2.7 Ba phép biến đổi sơ cấp", html: R`<b>Biến đổi 1</b> — chuyển vị (đổi chỗ) hai dòng (cột): $D_i\leftrightarrow D_j$ ($C_i\leftrightarrow C_j$).<br><b>Biến đổi 2</b> — nhân một dòng (cột) với một số <b>khác không</b>: $\alpha D_i$ ($\alpha C_i$), $\alpha\neq0$.<br><b>Biến đổi 3</b> — cộng một dòng (cột) với bội của một dòng (cột) <b>khác</b>: $D_i+\alpha D_j$ ($C_i+\alpha C_j$), $i\neq j$.<br>$B$ <b>tương đương sơ cấp</b> với $A$, ký hiệu $A\to B$, nếu $B$ nhận được từ $A$ qua hữu hạn biến đổi sơ cấp.` },
          { type: "thm", title: "Mệnh đề (trang 32)", html: R`Cho $A\in Mat_K(m,n)$. (i) Nếu $d$ là biến đổi sơ cấp trên <b>dòng</b> thì $d(A)=d(I_m)\,A$ (nhân <b>bên trái</b>). (ii) Nếu $c$ là biến đổi sơ cấp trên <b>cột</b> thì $c(A)=A\,c(I_n)$ (nhân <b>bên phải</b>).<br><b>Ma trận sơ cấp</b> = ma trận nhận được từ ma trận đơn vị bằng <b>một</b> biến đổi sơ cấp.` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`$$\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&a&b&c\\2&d&e&f\\3&g&h&i\end{pmatrix}=\begin{pmatrix}2&d&e&f\\1&a&b&c\\3&g&h&i\end{pmatrix}\ (D_1\leftrightarrow D_2),\qquad \begin{pmatrix}1&2&3\\x&y&z\\t&u&v\end{pmatrix}\begin{pmatrix}1&0&\alpha\\0&1&0\\0&0&1\end{pmatrix}=\begin{pmatrix}1&2&3+\alpha\\x&y&z+\alpha x\\t&u&v+\alpha t\end{pmatrix}\ (C_3+\alpha C_1).$$` },
          { type: "formula", title: "Ma trận ngược của ma trận sơ cấp (Bài 13)", html: R`Mỗi biến đổi sơ cấp có phép <b>ngược</b> cùng loại: $D_i\leftrightarrow D_j$ ngược là chính nó; $\alpha D_i$ ngược là $\frac1\alpha D_i$; $D_i+\alpha D_j$ ngược là $D_i-\alpha D_j$. Do đó mọi ma trận sơ cấp đều <b>khả nghịch</b> và ma trận ngược cũng là ma trận sơ cấp.` },
          { type: "tip", title: "Mẹo nhớ: “trái – dòng, phải – cột”", html: R`Muốn làm gì với <b>dòng</b> của $A$: làm điều đó với $I_m$ được $E$, rồi đặt $E$ <b>bên trái</b>: $EA$. Muốn làm với <b>cột</b>: đặt <b>bên phải</b>: $AE$. (Chữ “D” dòng – “T” trái đều là phụ âm đứng trước; “C” cột – “P” phải.)` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>Nhân dòng với $\alpha=0$ <b>không</b> phải biến đổi sơ cấp (làm mất thông tin, không đảo ngược được).</li><li>“$D_i+\alpha D_j$” chỉ <b>thay dòng $i$</b>, dòng $j$ giữ nguyên. Viết “$2D_2-3D_1$” là gộp hai phép ($2D_2$ rồi $D_2-3D_1$) — được phép nhưng phải ghi rõ.</li><li>Biến đổi trên <b>cột</b> làm thay đổi tập nghiệm khi giải hệ — chỉ dùng biến đổi <b>dòng</b> trên $(A\mid b)$.</li></ul>` }
        ]
      },
      {
        id: "t7", icon: "🪜", title: "Dạng bậc thang, thuật toán Gauss, hạng",
        blocks: [
          { type: "def", title: "2.8 Ma trận dạng bậc thang", html: R`$A$ có <b>dạng bậc thang</b> nếu: trên dòng $i$, các phần tử phía trái $a_{ij}$ đều bằng 0 ⇒ trên cột $j$ mọi phần tử phía dưới $a_{ij}$ đều bằng 0. Tức là:
            <ul><li>các dòng toàn 0 (nếu có) nằm <b>dưới cùng</b>;</li><li>phần tử khác 0 đầu tiên của mỗi dòng (<b>phần tử trụ</b>, ký hiệu $*$) nằm <b>lùi về bên phải</b> so với dòng trên.</li></ul>
            $$\begin{pmatrix}*&\times&\times&\times&\times\\0&0&*&\times&\times\\0&0&0&*&\times\\0&0&0&0&0\end{pmatrix}\quad(*\neq0)$$` },
          { type: "thm", title: "2.9 Mệnh đề — Thuật toán Gauss", html: R`<b>Mọi ma trận đều đưa được về dạng bậc thang</b> bằng hữu hạn biến đổi sơ cấp trên dòng. Thuật toán (vòng thứ $k$, $k-1$ dòng đầu đã bậc thang):
            <ul><li>TH1: mọi phần tử ở các dòng $i\ge k$ bằng 0 ⇒ xong.</li><li>TH2: tìm cột <b>trái nhất</b> $j(k)$ có phần tử khác 0 ở các dòng $i\ge k$. <b>Bước 1:</b> $D_i\leftrightarrow D_k$ để $a_{kj(k)}\neq0$. <b>Bước 2:</b> khử các phần tử dưới trụ: $D_i-\alpha_iD_k$ với $\alpha_i=\dfrac{a_{ij(k)}}{a_{kj(k)}}$ ($i>k$). <b>Bước 3:</b> tăng $k$.</li></ul>` },
          { type: "def", title: "Hạng của ma trận", html: R`$\operatorname{rank}A=r$ nếu dùng biến đổi sơ cấp đưa được $A$ về dạng bậc thang có <b>$r$ dòng khác không</b>. (Hạng không phụ thuộc cách biến đổi — chứng minh ở các chương sau.)
            $$A\longrightarrow B\ (\text{bậc thang}),\qquad \operatorname{rank}A=\text{số dòng khác 0 của }B.$$` },
          { type: "ex", title: "Ví dụ (giáo trình, trang 34)", html: R`$$\begin{pmatrix}1&0&2&2\\1&-1&3&-2\\2&-1&5&0\end{pmatrix}\xrightarrow{D_2-D_1,\ D_3-2D_1}\begin{pmatrix}1&0&2&2\\0&-1&1&-4\\0&-1&1&-4\end{pmatrix}\xrightarrow{D_3-D_2}\begin{pmatrix}1&0&2&2\\0&-1&1&-4\\0&0&0&0\end{pmatrix}\Rightarrow\operatorname{rank}A=2.$$` },
          { type: "warn", title: "Lưu ý về giáo trình (trang 34)", html: R`Ở ví dụ tính hạng, ma trận trung gian in là $\begin{pmatrix}1&0&2&2\\0&1&1&4\\0&1&-1&4\end{pmatrix}$ — sai dấu. Thực tế $D_2-D_1=(0,-1,1,-4)$ và $D_3-2D_1=(0,-1,1,-4)$ (hai dòng <b>bằng nhau</b>, nên $D_3-D_2$ cho dòng 0). Kết luận $\operatorname{rank}A=2$ vẫn đúng.` },
          { type: "thm", title: "2.10 Định lý (dạng chuẩn)", html: R`$\operatorname{rank}A=r$ ⇔ tồn tại hữu hạn biến đổi sơ cấp trên dòng <b>và cột</b> để $A\to\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$ ⇔ tồn tại $P\in Gl_K(m)$, $Q\in Gl_K(n)$ sao cho $PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$.<br><i>Hướng dẫn:</i> $P$ = tích các ma trận sơ cấp của phép biến đổi dòng, $Q$ = tích các ma trận sơ cấp của phép biến đổi cột.` },
          { type: "tip", title: "Mẹo nhớ: “bậc thang = cầu thang đi xuống bên phải”", html: R`Vẽ đường gấp khúc ngay dưới các trụ: nó phải giống <b>cầu thang</b>, mỗi bậc lùi sang phải <b>ít nhất</b> một cột và đi xuống <b>đúng</b> một dòng. <b>Hạng = số bậc thang.</b> Tính tay: chọn trụ là $\pm1$ nếu có (đổi dòng lên trên) để tránh phân số.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>Đếm số dòng khác 0 <b>chỉ khi</b> đã thật sự bậc thang; ma trận chưa bậc thang có thể “trông” có nhiều dòng khác 0.</li><li>Có tham số: <b>không được chia</b> cho biểu thức có thể bằng 0 (ví dụ chia cho $\lambda-3$) — phải tách trường hợp.</li><li>$\operatorname{rank}A\le\min(m,n)$.</li></ul>` }
        ]
      },
      {
        id: "t8", icon: "🧮", title: "Hệ phương trình tuyến tính — biểu diễn ma trận",
        blocks: [
          { type: "def", title: "3.1 Định nghĩa", html: R`Hệ $m$ phương trình, $n$ ẩn trên $K$:
            $$\begin{cases}a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=b_1\\\quad\vdots\\a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n=b_m\end{cases}\qquad a_{ij},b_i\in K.$$
            $b_1=\cdots=b_m=0$: hệ <b>thuần nhất</b>. Bộ $(x_1,\dots,x_n)\in K^n$ thỏa mọi phương trình là một <b>nghiệm</b>. Hệ <b>tương thích</b> nếu có nghiệm.` },
          { type: "def", title: "3.2 Biểu diễn ma trận", html: R`Đặt $A=(a_{ij})_{m\times n}$ (ma trận hệ số), $x=\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}$, $b=\begin{pmatrix}b_1\\\vdots\\b_m\end{pmatrix}$: hệ viết gọn là $\boxed{Ax=b}$. <b>Ma trận mở rộng</b> $(A\mid b)$ chứa toàn bộ thông tin của hệ.` },
          { type: "note", title: "Phương pháp thế", html: R`Nếu $a_{11}\neq0$: $x_1=\frac1{a_{11}}(b_1-a_{12}x_2-\cdots-a_{1n}x_n)$; thế vào các phương trình còn lại được hệ $m-1$ phương trình, $n-1$ ẩn… Đơn giản nhưng cồng kềnh với hệ lớn ⇒ dùng khử Gauss.` },
          { type: "thm", title: "3.3 Mệnh đề — biến đổi tương đương", html: R`Ba phép biến đổi sau đưa hệ về hệ <b>tương đương</b> (cùng tập nghiệm): đổi chỗ hai phương trình; nhân một phương trình với một số khác 0; cộng một phương trình với bội của phương trình khác. Chúng chính là <b>biến đổi sơ cấp trên dòng</b> của $(A\mid b)$.` },
          { type: "thm", title: "3.4 Định lý", html: R`Mọi hệ phương trình tuyến tính, bằng các phép biến đổi sơ cấp, đều tương đương với một hệ có dạng bậc thang, tức $A'x=b'$ với $A'$ dạng bậc thang.` },
          { type: "tip", title: "Mẹo nhớ", html: R`Lớp 10 em đã giải hệ 3 ẩn bằng “cộng đại số” — đó chính là biến đổi 3. Bây giờ chỉ việc <b>bỏ tên ẩn</b>, viết các hệ số thành bảng $(A\mid b)$ cho gọn, rồi làm y hệt.` },
          { type: "warn", title: "Bẫy", html: R`Biến đổi trên $(A\mid b)$ phải làm <b>cả cột $b$</b>. Không dùng biến đổi <b>cột</b> (đổi cột = đổi tên ẩn, phải ghi nhớ thứ tự ẩn; cộng cột thì làm sai tập nghiệm).` }
        ]
      },
      {
        id: "t9", icon: "🎯", title: "Phương pháp khử Gauss và biện luận",
        blocks: [
          { type: "def", title: "3.5 Phương pháp khử Gauss", html: R`Giải $Ax=b$, $A\in Mat_K(m,n)$, $b\in K^m$:<br><b>Bước 1:</b> dùng thuật toán Gauss: $(A\mid b)\to(A'\mid b')$, $A'$ dạng bậc thang.<br><b>Bước 2:</b> giải $A'x=b'$ bằng <b>phương pháp thế ngược</b> (từ phương trình cuối lên).` },
          { type: "thm", title: "3.6 Biện luận ($m$ phương trình, $n$ ẩn, $r=\operatorname{rank}A$)", html: R`<ul><li><b>TH1:</b> $r=m=n$ ⇒ hệ có <b>duy nhất nghiệm</b>.</li><li><b>TH2:</b> $r=m \lt n$ ⇒ <b>vô số nghiệm</b>: các ẩn ứng với cột trụ $x_{j(1)},\dots,x_{j(r)}$ giải theo $n-r$ ẩn còn lại (<b>biến tự do</b>); $n-r$ là <b>bậc tự do</b>.</li><li><b>TH3:</b> $r \lt m$: (3a) $b'_{r+1}=\cdots=b'_m=0$ ⇒ có nghiệm, bậc tự do $n-r$; (3b) có $b'_i\neq0$ với $i>r$ ⇒ <b>vô nghiệm</b> (phương trình $0=b'_i$).</li></ul>` },
          { type: "formula", title: "Gọn lại (Bài 27 — định lý Kronecker–Capelli)", html: R`$$Ax=b\text{ có nghiệm}\iff\operatorname{rank}A=\operatorname{rank}(A\mid b);\qquad\text{khi đó nghiệm phụ thuộc }s=n-\operatorname{rank}A\text{ tham số}.$$ $s=0$: duy nhất nghiệm; $s>0$: vô số nghiệm. Hệ <b>thuần nhất</b> luôn có nghiệm $x=0$.` },
          { type: "ex", title: "Ví dụ (giáo trình, trang 37–38)", html: R`Hệ 4 phương trình, 5 ẩn với hai cột vế phải. Sau khử Gauss, dòng cuối là $(0\ 0\ 0\ 0\ 0\mid 45\mid 0)$: với cột đầu có $0=45$ ⇒ <b>vô nghiệm</b>; với cột sau ⇒ nghiệm tổng quát $\left(\tfrac12-\tfrac12x_3-2x_5,\ -21-x_3-26x_5,\ x_3,\ -8-8x_5,\ x_5\right)$, bậc tự do 2.` },
          { type: "warn", title: "Lưu ý về giáo trình (trang 37–38)", html: R`Trong ví dụ giải đồng thời 2 hệ: hệ số của $x_5$ ở phương trình đầu là $+2$ nhưng ma trận mở rộng in $-2$; ở cột $b$ thứ hai dòng 4 phải là $-13$ rồi $-16$ (in $13$, $16$); ma trận cuối dòng 3 phải là $-20$ (in $20$). Dòng thế ngược phải là $x_2=3-x_3+3x_4-2x_5$ và $x_1=3+\tfrac12x_2-x_4+3x_5$. <b>Nghiệm tổng quát cuối cùng in đúng</b> (đã kiểm tra bằng SymPy).` },
          { type: "tip", title: "Mẹo nhớ: “so hạng — đếm ẩn”", html: R`① $\operatorname{rank}A \lt \operatorname{rank}(A\mid b)$: vô nghiệm (có dòng “$0=$ số khác 0”). ② Bằng nhau và $=n$ (số ẩn): duy nhất. ③ Bằng nhau và $ \lt n$: vô số, bậc tự do = <b>số ẩn trừ số trụ</b> = số cột không có trụ.` },
          { type: "warn", title: "Bẫy khi biện luận theo tham số", html: R`<ul><li>Không chia cho biểu thức chứa tham số khi chưa xét nó $\neq0$.</li><li>Hệ 3 phương trình 4 ẩn <b>không bao giờ</b> có nghiệm duy nhất (vì $r\le3 \lt 4$).</li><li>Đọc kỹ: “vô nghiệm” ≠ “không có nghiệm duy nhất” (còn trường hợp vô số nghiệm).</li></ul>` }
        ]
      },
      {
        id: "t10", icon: "🔁", title: "Phương pháp Gauss–Jordan tính ma trận ngược",
        blocks: [
          { type: "note", title: "3.7 Nhận xét", html: R`Tìm $A^{-1}$ ⇔ giải đồng thời $n$ hệ $AX_i=e_i$ ($e_i$ = cột thứ $i$ của $I_n$). Khi đó $A^{-1}=(X_1\ \cdots\ X_n)$. Vì các hệ có chung ma trận $A$, ta khử một lần trên $(A\mid I_n)$.` },
          { type: "def", title: "Thuật toán Gauss–Jordan", html: R`<b>Input:</b> $A\in Mat_K(n)$. <b>Output:</b> $A$ có khả nghịch? Nếu có, $A^{-1}$.<br><b>Bước 1:</b> thuật toán Gauss trên $(A\mid I)$ đưa $A$ về dạng tam giác. Nếu $\operatorname{rank}A \lt n$ (có phần tử chéo bằng 0) ⇒ $A$ <b>không khả nghịch</b>. Nếu $\operatorname{rank}A=n$: chia dòng $i$ cho $a_{ii}$ để đường chéo bằng 1.<br><b>Bước 2:</b> khử các phần tử phía trên đường chéo, từ dòng áp cuối lên ($i=n-1,\dots,1$), bằng $D_i-a_{ik}D_k$ ($k=n,\dots,i+1$), được $(I_n\mid X)$. Khi đó $A^{-1}=X$.` },
          { type: "warn", title: "Lưu ý về giáo trình (trang 38)", html: R`Ở Bước 2 giáo trình in hệ số $\alpha_{ik}=a_{ik}^{-1}$. Vì sau Bước 1 các phần tử chéo đã bằng 1, để khử $a_{ik}$ phải dùng $D_i-a_{ik}D_k$, tức $\alpha_{ik}=a_{ik}$ (không có số mũ $-1$).` },
          { type: "ex", title: "Ví dụ (giáo trình, trang 39)", html: R`$$A=\begin{pmatrix}0&1&2\\2&-1&1\\-1&1&0\end{pmatrix}:\ (A\mid I)\xrightarrow{D_1\leftrightarrow D_3,\ -D_1,\ \dots}\left(\begin{array}{ccc|ccc}1&0&0&-1&2&3\\0&1&0&-1&2&4\\0&0&1&1&-1&-2\end{array}\right)\Rightarrow A^{-1}=\begin{pmatrix}-1&2&3\\-1&2&4\\1&-1&-2\end{pmatrix}.$$` },
          { type: "thm", title: "Nhận xét — các điều kiện tương đương", html: R`Cho $A$ vuông cấp $n$. Các điều sau <b>tương đương</b>: (1) $A$ khả nghịch; (2) $\operatorname{rank}A=n$; (3) biến đổi sơ cấp được $A\to I_n$; (4) với mọi $b$, $Ax=b$ có duy nhất nghiệm.` },
          { type: "tip", title: "Mẹo nhớ: “bên trái thành I thì bên phải thành A⁻¹”", html: R`Viết $(A\mid I)$, chỉ dùng biến đổi <b>dòng</b>, làm đồng thời hai nửa. Khi nửa trái thành $I$, nửa phải chính là $A^{-1}$. Luôn <b>thử lại</b> $AA^{-1}=I$ (nhân một dòng với một cột là đủ phát hiện sai).` },
          { type: "warn", title: "Bẫy", html: R`Không được trộn biến đổi cột vào Gauss–Jordan. Nếu nửa trái xuất hiện một dòng toàn 0 thì <b>dừng</b>: ma trận không khả nghịch (ví dụ Bài 35, ma trận đầu: tổng ba dòng bằng 0).` }
        ]
      }
    ],

    /* ---------- DẠNG BÀI ---------- */
    methods: [
      { id: "d1", tag: "Phép toán", title: "Cộng, nhân số, đẳng thức ma trận (tìm ẩn)",
        when: R`Tính $\alpha A+\beta B$; tìm các ẩn $x,y,\dots$ để hai ma trận bằng nhau hoặc thỏa một đẳng thức cộng/nhân số.`,
        steps: [R`Kiểm tra <b>cùng cấp</b> (mục 2.1).`, R`Tính từng phần tử: $(\alpha A+\beta B)_{ij}=\alpha a_{ij}+\beta b_{ij}$ (mục 2.1, 2.2).`, R`Đẳng thức ma trận ⇔ <b>bằng nhau từng vị trí</b> (mục 1.1) ⇒ giải hệ phương trình các ẩn.`],
        example: { q: R`Tìm $x,y$ để $\begin{pmatrix}x+y&1\\2&x-y\end{pmatrix}=\begin{pmatrix}5&1\\2&1\end{pmatrix}$.`, a: R`So sánh vị trí $(1,1)$ và $(2,2)$: $x+y=5$, $x-y=1$ ⇒ $x=3$, $y=2$.` },
        related: ["x7", "e1"] },
      { id: "d2", tag: "Nhân ma trận", title: "Nhân ma trận: điều kiện, tính tích, dòng/cột của tích",
        when: R`Tính $AB$, $BA$, $uv$, $vu$…; hỏi tích có xác định không, cấp của tích, một phần tử $c_{ik}$; chứng minh tính chất dòng/cột của $AB$.`,
        steps: [R`Viết cấp: $(m\times n)(n'\times p)$ — nhân được ⇔ $n=n'$; tích cấp $m\times p$ (mục 2.3).`, R`$c_{ik}$ = dòng $i$ của $A$ “nhân vô hướng” cột $k$ của $B$.`, R`Câu hỏi lý thuyết: dùng “dòng $i$ của $AB$ = (dòng $i$ của $A$)$B$, cột $k$ của $AB$ = $A$(cột $k$ của $B$)”.`],
        example: { q: R`Tính $AB$ với $A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$, $B=\begin{pmatrix}0&1\\3&4\\1&2\end{pmatrix}$.`, a: R`Cấp $(2\times3)(3\times2)\to2\times2$. $c_{11}=0+6+3=9$, $c_{12}=1+8+6=15$, $c_{21}=0+15+6=21$, $c_{22}=4+20+12=36$ ⇒ $AB=\begin{pmatrix}9&15\\21&36\end{pmatrix}$.` },
        related: ["e1", "e8", "e9"] },
      { id: "d3", tag: "Tính chất", title: "Tính chất phép nhân: không giao hoán, ước của 0, phản ví dụ, mệnh đề đúng/sai",
        when: R`Tìm ví dụ $A\neq O$ mà $A^2=O$; $AB=AC$ mà $B\neq C$; xét đúng/sai các “hằng đẳng thức”; tìm ma trận giao hoán với mọi ma trận.`,
        steps: [R`Thử với ma trận $2\times2$ có nhiều số 0, đặc biệt các ma trận $E_{ij}$ (chỉ một phần tử bằng 1).`, R`Khai triển cẩn thận: $(A+B)(A-B)=A^2-AB+BA-B^2$; chỉ bằng $A^2-B^2$ khi $AB=BA$.`, R`Mệnh đề “với mọi $x$”: thay $x=e_j$ (cột đơn vị) để lấy ra từng cột.`],
        example: { q: R`Tìm $A\neq O$ cấp 2 sao cho $A^2=O$.`, a: R`$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$: $A^2=\begin{pmatrix}0\cdot0+1\cdot0&0\cdot1+1\cdot0\\0&0\end{pmatrix}=O$.` },
        related: ["e2", "e3", "e4", "e6", "e7"] },
      { id: "d4", tag: "Lũy thừa", title: R`Tính lũy thừa $A^n$ (quy nạp, tách $\lambda I+N$, $A^2=cA$)`,
        when: R`Tính $A^n$, $A^{2026}$; chứng minh $A^k=I$; ma trận quay; tìm mọi $A$ với $A^2=I$.`,
        steps: [R`Tính $A^2,A^3$ (mục 2.6) để đoán quy luật (tuần hoàn? $A^2=cA$? dạng $\lambda^n, n\lambda^{n-1}$?).`, R`Chứng minh bằng quy nạp: $A^{k+1}=A^k\cdot A$.`, R`Nếu $A=\lambda I+N$, $N^2=O$: $A^n=\lambda^nI+n\lambda^{n-1}N$ (nhị thức Newton, vì $\lambda I$ giao hoán với $N$).`],
        example: { q: R`Tính $\begin{pmatrix}1&1\\0&1\end{pmatrix}^n$.`, a: R`$A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $A^3=\begin{pmatrix}1&3\\0&1\end{pmatrix}$; đoán $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$; quy nạp: $\begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&n+1\\0&1\end{pmatrix}$.` },
        related: ["e5", "e10", "e11", "e19", "x5"] },
      { id: "d5", tag: "Ma trận ngược", title: R`Ma trận ngược bằng định nghĩa, công thức $2\times2$, đa thức ma trận`,
        when: R`Chứng minh $A$ khả nghịch và tìm $A^{-1}$ khi biết hệ thức (ví dụ $A^2=A+2I$, $A^k=O$); biểu diễn $Q^{-1}$ qua $P,R$; ma trận $2\times2$.`,
        steps: [R`Định nghĩa (mục 2.4): chỉ cần tìm $X$ với $AX=I$ <b>và</b> $XA=I$.`, R`Từ hệ thức, đưa về dạng $A\cdot(\dots)=I$; với $2\times2$: $A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`, R`Dùng $(AB)^{-1}=B^{-1}A^{-1}$, nhân hai vế bên trái/phải đúng phía.`],
        example: { q: R`Cho $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$. Tính $A^2$, suy ra $A^{-1}$ (Bài 17).`, a: R`$A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=A+2I$ ⇒ $A(A-I)=2I=(A-I)A$ ⇒ $A^{-1}=\frac12(A-I)=\frac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$. (Giáo trình in $A^2=A+I$ — xem lưu ý ở Lý thuyết.)` },
        related: ["e12", "e14", "e16", "e17", "e18"] },
      { id: "d6", tag: "Chuyển vị", title: R`Chuyển vị: tính $\,{}^tA$, dùng $\,{}^t(AB)={}^tB\,{}^tA$`,
        when: R`Tính $\,{}^tA$, $\,{}^t(A+B)$, $\,{}^tC\,D$; chứng minh đẳng thức có chuyển vị; ma trận đối xứng $\,{}^tA=A$.`,
        steps: [R`Dòng $i$ của $A$ thành cột $i$ của $\,{}^tA$; cấp $m\times n\to n\times m$ (mục 2.5).`, R`Dùng (i)–(iv) của mục 2.5; nhớ <b>đảo thứ tự</b> khi chuyển vị một tích.`, R`Đối xứng: kiểm tra $\,{}^tM=M$.`],
        example: { q: R`Kiểm tra $\,{}^t(AB)={}^tB\,{}^tA$ với $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $B=\begin{pmatrix}1&0\\3&1\end{pmatrix}$.`, a: R`$AB=\begin{pmatrix}7&2\\3&1\end{pmatrix}$ ⇒ $\,{}^t(AB)=\begin{pmatrix}7&3\\2&1\end{pmatrix}$; $\,{}^tB\,{}^tA=\begin{pmatrix}1&3\\0&1\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}7&3\\2&1\end{pmatrix}$ ✔.` },
        related: ["x6", "e1"] },
      { id: "d7", tag: "Biến đổi sơ cấp", title: "Biến đổi sơ cấp, ma trận sơ cấp, đưa ma trận về I",
        when: R`Viết ma trận sơ cấp, ma trận ngược của nó; giải thích $EA$; đưa ma trận về $I$; tìm quan hệ $B^{-1}$, $A^{-1}$ khi $B$ là $A$ đổi dòng.`,
        steps: [R`Áp dụng phép biến đổi lên $I$ để được $E$ (mục 2.7); $E^{-1}$ = ma trận của phép biến đổi ngược.`, R`Biến đổi dòng = nhân trái, biến đổi cột = nhân phải.`, R`Đưa về $I$: làm thuật toán Gauss–Jordan; ghi rõ từng phép.`],
        example: { q: R`Viết ma trận sơ cấp cấp 3 của phép $D_2-2D_1$ và ma trận ngược của nó.`, a: R`$E=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}$ (làm $D_2-2D_1$ trên $I_3$); phép ngược $D_2+2D_1$ ⇒ $E^{-1}=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}$.` },
        related: ["lt1", "lt2", "e13", "e15", "e20", "e21"] },
      { id: "d8", tag: "Hạng", title: "Đưa về bậc thang, tính hạng ma trận",
        when: R`Tính $\operatorname{rank}A$ với ma trận số cụ thể; tìm dạng chuẩn $PAQ$.`,
        steps: [R`Chọn trụ ở cột trái nhất (ưu tiên số $\pm1$, đổi dòng nếu cần — mục 2.9).`, R`Khử mọi phần tử dưới trụ bằng $D_i-\alpha D_k$; lặp lại với ma trận con còn lại.`, R`Hạng = số dòng khác 0 của dạng bậc thang.`],
        example: { q: R`Tính hạng của $A=\begin{pmatrix}1&0&2&2\\1&-1&3&-2\\2&-1&5&0\end{pmatrix}$ (ví dụ giáo trình).`, a: R`$D_2-D_1$, $D_3-2D_1$: hai dòng dưới đều là $(0,-1,1,-4)$; $D_3-D_2$ cho dòng 0 ⇒ $\operatorname{rank}A=2$.` },
        related: ["e22", "lt3"] },
      { id: "d9", tag: "Hạng", title: "Hạng ma trận chứa tham số",
        when: R`Tìm $\lambda$ (hay $m$) để $\operatorname{rank}A$ bằng giá trị cho trước, biện luận hạng theo tham số.`,
        steps: [R`Đưa tham số về <b>cuối ma trận</b> (đổi dòng/cột hợp lý) để tránh chia cho biểu thức chứa tham số.`, R`Khử Gauss tới khi một dòng có dạng (các số 0, $f(\lambda)$, …).`, R`Xét $f(\lambda)=0$ và $f(\lambda)\neq0$ riêng; với mỗi trường hợp đếm số dòng khác 0.`],
        example: { q: R`Biện luận hạng của $A=\begin{pmatrix}1&\lambda&-1&2\\2&-1&\lambda&5\\1&10&-6&1\end{pmatrix}$ (Bài 22).`, a: R`Đổi cột để cột không chứa $\lambda$ lên trước: dùng cột 1, 4, 3 ⇒ khử được dòng cuối $(0,0,3-\lambda,\dots)$; các định thức con cấp 3 đều chứa nhân tử $\lambda-3$ ⇒ $\lambda=3$: $\operatorname{rank}A=2$; $\lambda\neq3$: $\operatorname{rank}A=3$.` },
        related: ["e22", "x2"] },
      { id: "d10", tag: "Khử Gauss", title: "Giải hệ phương trình bằng phương pháp khử Gauss",
        when: R`Giải hệ cụ thể (vuông hoặc không vuông), viết nghiệm tổng quát; giải đồng thời nhiều hệ cùng ma trận hệ số.`,
        steps: [R`Lập ma trận mở rộng $(A\mid b)$ (mục 3.2).`, R`Khử Gauss về bậc thang (mục 3.5, bước 1) — ghi rõ từng phép biến đổi.`, R`Thế ngược từ phương trình cuối; ẩn không ứng với trụ là biến tự do (mục 3.6). Thử lại nghiệm.`],
        example: { q: R`Giải $\begin{cases}-x_1+x_2+x_3=8\\x_1-x_2+x_3=4\\x_1+x_2-x_3=0\end{cases}$ (Bài 24a).`, a: R`$D_2+D_1$: $2x_3=12$; $D_3+D_1$: $2x_2=8$ ⇒ $x_3=6$, $x_2=4$, $x_1=x_2+x_3-8=2$. Nghiệm $(2,4,6)$.` },
        related: ["e23", "e24", "e29"] },
      { id: "d11", tag: "Biện luận", title: "Biện luận hệ phương trình theo tham số; số nghiệm theo hạng",
        when: R`Tìm tham số để hệ vô nghiệm / có nghiệm duy nhất / vô số nghiệm; xét mọi khả năng của tập nghiệm theo $m,n,r$.`,
        steps: [R`Khử Gauss trên $(A\mid b)$, giữ các biểu thức chứa tham số ở cuối.`, R`Tìm giá trị làm hệ số trụ bằng 0; xét riêng từng giá trị đó.`, R`Kết luận theo mục 3.6: so sánh $\operatorname{rank}A$, $\operatorname{rank}(A\mid b)$ và số ẩn $n$.`],
        example: { q: R`Tìm $a$ để $\begin{cases}x_1+ax_2=2\\ax_1+2ax_2=4\end{cases}$ vô nghiệm (Bài 26b).`, a: R`$D_2-aD_1$: $(2a-a^2)x_2=4-2a$, tức $a(2-a)x_2=2(2-a)$. $a=0$: $0=4$ vô nghiệm. $a=2$: $0=0$ vô số nghiệm. $a\neq0,2$: duy nhất. Vậy $a=0$.` },
        related: ["e26", "e27", "e28", "e30", "x3"] },
      { id: "d12", tag: "Gauss–Jordan", title: R`Tìm ma trận ngược bằng Gauss–Jordan $(A\mid I)\to(I\mid A^{-1})$`,
        when: R`Tìm $A^{-1}$ cấp 3, 4; xét tham số để $A$ khả nghịch; tìm $A^{-1}$ bằng cách giải hệ $AX=I$.`,
        steps: [R`Lập $(A\mid I_n)$ (mục 3.7).`, R`Gauss xuống: nếu có dòng 0 ở nửa trái ⇒ không khả nghịch; ngược lại chia để đường chéo bằng 1.`, R`Khử ngược lên trên; đọc $A^{-1}$ ở nửa phải; thử lại $AA^{-1}=I$.`],
        example: { q: R`Tìm ma trận ngược của $A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&1\end{pmatrix}$.`, a: R`$D_3-D_1$; $D_3+D_2$ ⇒ trụ $2$; $\frac12D_3$; $D_2-D_3$; $D_1-D_2$ ⇒ $A^{-1}=\frac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$.` },
        related: ["e34", "e35", "e36", "x1"] },
      { id: "d13", tag: "Phương trình ma trận", title: R`Giải phương trình ma trận $AX=C$, $XA=C$`,
        when: R`Tìm ma trận $X$ thỏa $AX=C$ hoặc $XA=C$ ($A$ khả nghịch hoặc không).`,
        steps: [R`Nếu $A$ khả nghịch: $AX=C\iff X=A^{-1}C$; $XA=C\iff X=CA^{-1}$ (nhân <b>đúng phía</b>).`, R`Nếu $A$ không vuông/không khả nghịch: mỗi cột $X_j$ thỏa $AX_j=C_j$ ⇒ giải đồng thời bằng khử Gauss trên $(A\mid C)$.`, R`Thử lại $AX=C$.`],
        example: { q: R`Giải $AX=C$ với $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$, $C=\begin{pmatrix}1&0\\2&1\end{pmatrix}$.`, a: R`$A^{-1}=\frac1{-1}\begin{pmatrix}5&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$ ⇒ $X=A^{-1}C=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$.` },
        related: ["e25", "x4"] },
      { id: "d14", tag: "Ứng dụng", title: "Ứng dụng: nội suy đa thức, xác định hằng số",
        when: R`Tìm đa thức qua các điểm cho trước, đa thức thỏa điều kiện giá trị và đạo hàm, hằng số $c_i$ của hàm $c_1e^{\lambda_1x}+\cdots$.`,
        steps: [R`Đặt các hệ số chưa biết làm ẩn.`, R`Mỗi điều kiện cho một phương trình <b>tuyến tính</b> theo các ẩn.`, R`Giải hệ bằng khử Gauss; thử lại các điều kiện.`],
        example: { q: R`Tìm đa thức bậc $\le2$ qua $(0,1)$, $(1,3)$, $(2,7)$.`, a: R`$P=a+bX+cX^2$: $a=1$; $a+b+c=3$; $a+2b+4c=7$ ⇒ $b+c=2$, $2b+4c=6$ ⇒ $c=1$, $b=1$. $P=X^2+X+1$.` },
        related: ["e31", "e32", "e33"] }
    ],

    /* video bài giảng dài nằm ở c2-video-1.js … c2-video-3.js */
    videos: [],
    quickVideos: [
      {
        id: "v1", title: "Ma trận và các phép toán trong 6 phút", icon: "🧱",
        scenes: [
          { title: "Ma trận là gì?", steps: [
            { html: R`<h3>Ma trận = bảng số $m$ dòng, $n$ cột</h3><div class="big">$A=(a_{ij})_{m\times n}$</div><div class="chips"><span class="chip c1">$i$: dòng</span><span class="chip c2">$j$: cột</span><span class="chip c3">$Mat_K(m,n)$</span></div>`, say: "Chào em. Chương hai mở đầu bằng một khái niệm rất quen: bảng số. Một ma trận cấp m nhân n là một bảng gồm m dòng và n cột. Phần tử a i j nằm ở dòng i, cột j. Luôn nhớ: dòng trước, cột sau. Tập tất cả ma trận cấp m nhân n trên trường K ký hiệu là Mat K của m, n." },
            { html: R`<div class="box"><span class="lbl">Ma trận đặc biệt</span>$O$ (không) · vuông cấp $n$ · $\operatorname{diag}(\lambda_1,\dots,\lambda_n)$ · $I_n$ (đơn vị) · tam giác trên ($a_{ij}=0$ khi $i>j$)</div>`, say: "Các ma trận đặc biệt: ma trận không có mọi phần tử bằng không; ma trận vuông có số dòng bằng số cột; ma trận đường chéo chỉ khác không trên đường chéo chính; ma trận đơn vị I n có đường chéo toàn số một; ma trận tam giác trên có mọi phần tử phía dưới đường chéo bằng không." }
          ]},
          { title: "Cộng và nhân số", steps: [
            { html: R`<div class="big">$A+B=(a_{ij}+b_{ij}),\qquad \alpha A=(\alpha a_{ij})$</div><div class="box ex">$3\begin{pmatrix}1&2\\0&-1\end{pmatrix}-2\begin{pmatrix}1&1\\1&0\end{pmatrix}=\begin{pmatrix}1&4\\-2&-3\end{pmatrix}$</div>`, say: "Cộng hai ma trận cùng cấp thì cộng từng phần tử cùng vị trí. Nhân một số với ma trận thì nhân số đó vào mọi phần tử. Ví dụ ba nhân ma trận thứ nhất trừ hai nhân ma trận thứ hai: một nhân ba trừ hai bằng một, hai nhân ba trừ hai bằng bốn, và cứ thế cho từng vị trí." },
            { html: R`<div class="box warn"><span class="lbl">Bẫy</span>Hai ma trận <b>khác cấp</b> thì không cộng được và không bằng nhau.</div>`, say: "Bẫy đầu tiên: hai ma trận khác cấp thì không cộng được, và cũng không bao giờ bằng nhau." }
          ]},
          { title: "Nhân ma trận: dòng × cột", steps: [
            { html: R`<div class="big">$(m\times n)(n\times p)\to m\times p,\qquad c_{ik}=\sum_j a_{ij}b_{jk}$</div>`, say: "Phép nhân ma trận là phép toán quan trọng nhất. Chỉ nhân được A với B khi số cột của A bằng số dòng của B. Tích có cấp m nhân p. Phần tử c i k bằng dòng i của A nhân cột k của B: nhân từng cặp tương ứng rồi cộng lại, giống tích vô hướng." },
            { html: R`<div class="box ex">$\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}2&1\\4&3\end{pmatrix}$, nhưng $\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&2\\3&4\end{pmatrix}=\begin{pmatrix}3&4\\1&2\end{pmatrix}$.</div><div class="callout">⚠️ $AB\neq BA$ nói chung!</div>`, say: "Ví dụ: nhân bên phải với ma trận hoán vị thì đổi chỗ hai cột, nhân bên trái thì đổi chỗ hai dòng. Hai kết quả khác nhau. Vậy phép nhân ma trận không giao hoán. Đây là điều khác biệt lớn nhất so với phép nhân số." },
            { html: R`<div class="box warn"><span class="lbl">3 bẫy</span>$AB=O\not\Rightarrow A=O$ hoặc $B=O$ · $AB=AC\not\Rightarrow B=C$ · $(A+B)^2=A^2+AB+BA+B^2$</div>`, say: "Ba bẫy cần nhớ: tích bằng không chưa chắc một thừa số bằng không; không được giản ước hai vế; và bình phương của tổng phải viết đủ A B cộng B A, không gộp thành hai A B." }
          ]},
          { title: "Chuyển vị và lũy thừa", steps: [
            { html: R`<div class="big">$\,{}^t(AB)={}^tB\,{}^tA,\qquad A^0=I,\ A^k=A\cdots A$</div>`, say: "Chuyển vị biến dòng thành cột. Chuyển vị của một tích bằng tích các chuyển vị theo thứ tự ngược lại. Lũy thừa: A mũ không bằng I, A mũ k là tích k lần A." },
            { html: R`<div class="callout">🧠 Tóm tắt: <b>cùng cấp</b> mới cộng · <b>cột trái = dòng phải</b> mới nhân · <b>đảo thứ tự</b> khi chuyển vị hay nghịch đảo một tích.</div>`, say: "Tóm tắt video: cùng cấp mới cộng; số cột bên trái bằng số dòng bên phải mới nhân; và nhớ đảo thứ tự khi chuyển vị hay lấy nghịch đảo một tích. Chúc em học tốt!" }
          ]}
        ]
      },
      {
        id: "v2", title: "Ma trận ngược trong 6 phút", icon: "🔄",
        scenes: [
          { title: "Định nghĩa", steps: [
            { html: R`<h3>$A$ khả nghịch ⇔ có $X$: $XA=AX=I_n$</h3><div class="big">$X=A^{-1}$ (duy nhất)</div>`, say: "Với số thực, số khác không có nghịch đảo. Với ma trận vuông A, ta gọi A khả nghịch nếu có ma trận X sao cho X A và A X đều bằng ma trận đơn vị. X là duy nhất, gọi là ma trận ngược, ký hiệu A mũ trừ một." },
            { html: R`<div class="box thm"><span class="lbl">Tính chất</span>$(A^{-1})^{-1}=A,\quad (AB)^{-1}=B^{-1}A^{-1},\quad ({}^tA)^{-1}={}^t(A^{-1})$</div>`, say: "Ba tính chất: nghịch đảo của nghịch đảo là chính nó; nghịch đảo của tích bằng tích các nghịch đảo theo thứ tự ngược lại, như cởi áo khoác trước rồi mới cởi áo sơ mi; và nghịch đảo giao hoán được với chuyển vị." }
          ]},
          { title: "Công thức cấp 2", steps: [
            { html: R`<div class="big">$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$</div>`, say: "Với ma trận vuông cấp hai, nếu a d trừ b c khác không thì ma trận ngược bằng một chia a d trừ b c, nhân với ma trận: đổi chỗ hai phần tử trên đường chéo chính, đổi dấu hai phần tử trên đường chéo phụ." },
            { html: R`<div class="box ex">$\begin{pmatrix}2&1\\5&3\end{pmatrix}^{-1}=\dfrac11\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$. Thử: $\begin{pmatrix}2&1\\5&3\end{pmatrix}\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=I$ ✔</div>`, say: "Ví dụ: ma trận hai, một, năm, ba có a d trừ b c bằng sáu trừ năm bằng một. Ma trận ngược là ba, trừ một, trừ năm, hai. Nhân thử lại được ma trận đơn vị." }
          ]},
          { title: "Đa thức ma trận", steps: [
            { html: R`<div class="box"><span class="lbl">Bài 17</span>$A^2=A+2I$ ⇒ $A(A-I)=2I=(A-I)A$ ⇒ $A^{-1}=\frac12(A-I)$. <i>(Giáo trình in $A^2=A+I$, tính lại thấy $A^2=A+2I$.)</i></div><div class="box"><span class="lbl">Bài 16</span>$A^k=O$ ⇒ $(I-A)(I+A+\cdots+A^{k-1})=I-A^k=I$.</div>`, say: "Khi biết một hệ thức đa thức của A, ta tìm nghịch đảo không cần tính toán nhiều. Ở bài mười bảy, tính trực tiếp thấy A bình phương bằng A cộng hai I, giáo trình in thiếu số hai. Chuyển vế được A nhân A trừ I bằng hai I, vậy nghịch đảo là một phần hai của A trừ I. Nếu A mũ k bằng không, thì I trừ A nhân tổng I cộng A cộng đến A mũ k trừ một bằng I, giống hằng đẳng thức một trừ q mũ k." },
            { html: R`<div class="callout">🧠 Không có phép chia ma trận: $AX=C\Rightarrow X=A^{-1}C$; $XA=C\Rightarrow X=CA^{-1}$.</div>`, say: "Lưu ý cuối: không có phép chia ma trận. Nếu A X bằng C thì nhân bên trái với A nghịch đảo; nếu X A bằng C thì nhân bên phải. Hai kết quả này nói chung khác nhau." }
          ]}
        ]
      },
      {
        id: "v3", title: "Biến đổi sơ cấp, bậc thang và hạng", icon: "🪜",
        scenes: [
          { title: "Ba biến đổi sơ cấp", steps: [
            { html: R`<div class="chips"><span class="chip c1">1. $D_i\leftrightarrow D_j$</span><span class="chip c2">2. $\alpha D_i\ (\alpha\neq0)$</span><span class="chip c3">3. $D_i+\alpha D_j$</span></div><div class="box">Biến đổi dòng = nhân <b>trái</b> với ma trận sơ cấp $E=d(I_m)$.</div>`, say: "Có ba biến đổi sơ cấp trên dòng: đổi chỗ hai dòng; nhân một dòng với một số khác không; cộng vào một dòng một bội của dòng khác. Làm một biến đổi dòng lên A giống như nhân bên trái A với ma trận sơ cấp, là ma trận đơn vị đã chịu đúng biến đổi đó." }
          ]},
          { title: "Thuật toán Gauss", steps: [
            { html: R`<div data-widget="gauss" data-m="1 0 2 2;1 -1 3 -2;2 -1 5 0"></div>`, say: "Thuật toán Gauss: tìm cột trái nhất có phần tử khác không, đổi dòng để phần tử đó lên làm trụ, rồi khử hết các phần tử phía dưới trụ. Lặp lại với phần còn lại. Em bấm nút bước tiếp để xem từng bước trên ví dụ của giáo trình." },
            { html: R`<div class="big">$\operatorname{rank}A$ = số dòng khác 0 của dạng bậc thang</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (trang 34)</span>Hai dòng trung gian đúng ra đều là $(0,-1,1,-4)$; hạng $=2$.</div>`, say: "Hạng của ma trận là số dòng khác không sau khi đưa về dạng bậc thang. Ở ví dụ này hạng bằng hai. Lưu ý giáo trình in sai dấu hai dòng trung gian, đúng ra cả hai đều là không, trừ một, một, trừ bốn, nên trừ nhau được dòng không." }
          ]},
          { title: "Hạng có tham số", steps: [
            { html: R`<div class="box ex">$\begin{pmatrix}1&1&1&1\\1&2&3&4\\2&3&4&m\end{pmatrix}\to\begin{pmatrix}1&1&1&1\\0&1&2&3\\0&0&0&m-5\end{pmatrix}$</div><div class="callout">$m=5$: hạng 2 · $m\neq5$: hạng 3</div>`, say: "Với tham số, ta khử sao cho tham số dồn về cuối. Ở ví dụ này, sau khử dòng cuối là không, không, không, m trừ năm. Nếu m bằng năm, dòng cuối bằng không và hạng là hai; nếu m khác năm thì hạng là ba. Tuyệt đối không chia cho m trừ năm khi chưa xét nó khác không." }
          ]}
        ]
      },
      {
        id: "v4", title: "Giải hệ bằng khử Gauss trong 7 phút", icon: "🎯",
        scenes: [
          { title: "Ax = b", steps: [
            { html: R`<div class="big">$\begin{cases}a_{11}x_1+\cdots+a_{1n}x_n=b_1\\\cdots\\a_{m1}x_1+\cdots+a_{mn}x_n=b_m\end{cases}\iff Ax=b$</div>`, say: "Mọi hệ phương trình tuyến tính viết gọn được thành A x bằng b, với A là ma trận hệ số, x là cột ẩn và b là cột vế phải. Toàn bộ thông tin nằm trong ma trận mở rộng A gạch b." },
            { html: R`<div class="step"><b class="n">B1</b><span>$(A\mid b)\to(A'\mid b')$ bậc thang (chỉ biến đổi <b>dòng</b>)</span></div><div class="step"><b class="n">B2</b><span>Thế ngược từ phương trình cuối</span></div>`, say: "Phương pháp khử Gauss gồm hai bước. Bước một, dùng biến đổi sơ cấp trên dòng đưa ma trận mở rộng về dạng bậc thang. Bước hai, giải hệ bậc thang bằng cách thế ngược từ phương trình cuối lên." }
          ]},
          { title: "Ví dụ", steps: [
            { html: R`<div class="box q"><span class="lbl">Bài 24a</span>$\begin{cases}-x_1+x_2+x_3=8\\x_1-x_2+x_3=4\\x_1+x_2-x_3=0\end{cases}$</div><div class="box">$D_2+D_1$: $2x_3=12$; $\ D_3+D_1$: $2x_2+0x_3=8$ ⇒ $x_3=6,\ x_2=4,\ x_1=2$.</div>`, say: "Ví dụ bài hai mươi bốn a. Cộng dòng hai với dòng một, các ẩn x một và x hai triệt tiêu, còn hai x ba bằng mười hai. Cộng dòng ba với dòng một được hai x hai bằng tám. Vậy x ba bằng sáu, x hai bằng bốn, thế vào phương trình đầu được x một bằng hai." }
          ]},
          { title: "Biện luận", steps: [
            { html: R`<table class="grid-t"><tr><th>Điều kiện</th><th>Kết luận</th></tr><tr><td>$\operatorname{rank}A \lt \operatorname{rank}(A\mid b)$</td><td>vô nghiệm</td></tr><tr><td>$\operatorname{rank}A=\operatorname{rank}(A\mid b)=n$</td><td>duy nhất nghiệm</td></tr><tr><td>$\operatorname{rank}A=\operatorname{rank}(A\mid b)=r \lt n$</td><td>vô số nghiệm, bậc tự do $n-r$</td></tr></table>`, say: "Biện luận: nếu hạng của A nhỏ hơn hạng của ma trận mở rộng, nghĩa là có dòng không bằng một số khác không, hệ vô nghiệm. Nếu hai hạng bằng nhau và bằng số ẩn, hệ có duy nhất nghiệm. Nếu hai hạng bằng nhau và nhỏ hơn số ẩn, hệ vô số nghiệm với bậc tự do bằng số ẩn trừ hạng." },
            { html: R`<div class="callout">🧠 Hệ 3 phương trình 4 ẩn không bao giờ có nghiệm duy nhất. Hệ thuần nhất luôn có nghiệm $x=0$.</div>`, say: "Hai hệ quả nhanh: hệ ba phương trình bốn ẩn không bao giờ có nghiệm duy nhất vì hạng tối đa là ba. Hệ thuần nhất luôn có ít nhất nghiệm tầm thường bằng không." }
          ]}
        ]
      },
      {
        id: "v5", title: "Gauss–Jordan tìm ma trận ngược", icon: "🔁",
        scenes: [
          { title: "Ý tưởng", steps: [
            { html: R`<div class="big">$(A\mid I_n)\xrightarrow{\text{biến đổi dòng}}(I_n\mid A^{-1})$</div>`, say: "Tìm ma trận ngược của A chính là giải đồng thời n hệ A X i bằng e i. Vì các hệ chung ma trận A nên ta viết A cạnh ma trận đơn vị, rồi dùng biến đổi dòng. Khi nửa trái thành I thì nửa phải chính là A nghịch đảo." }
          ]},
          { title: "Ví dụ giáo trình", steps: [
            { html: R`<div class="box">$A=\begin{pmatrix}0&1&2\\2&-1&1\\-1&1&0\end{pmatrix}$ ⇒ $A^{-1}=\begin{pmatrix}-1&2&3\\-1&2&4\\1&-1&-2\end{pmatrix}$</div>`, say: "Ví dụ trong giáo trình: ma trận không, một, hai; hai, trừ một, một; trừ một, một, không. Đổi dòng một với dòng ba, đổi dấu, khử xuống, rồi khử ngược lên, ta được ma trận ngược trừ một, hai, ba; trừ một, hai, bốn; một, trừ một, trừ hai." },
            { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (trang 38)</span>Bước 2 dùng $D_i-a_{ik}D_k$ (giáo trình in $a_{ik}^{-1}$).</div><div class="callout">Thử lại: dòng 1 của $A$ × cột 1 của $A^{-1}$: $0\cdot(-1)+1\cdot(-1)+2\cdot1=1$ ✔</div>`, say: "Lưu ý, ở bước hai giáo trình in hệ số alpha bằng a i k mũ trừ một, đúng ra là a i k, vì đường chéo đã bằng một. Luôn thử lại bằng cách nhân một dòng của A với một cột của ma trận ngược." }
          ]},
          { title: "Tương đương", steps: [
            { html: R`<div class="box thm"><span class="lbl">Nhận xét</span>$A$ khả nghịch ⇔ $\operatorname{rank}A=n$ ⇔ $A\to I_n$ ⇔ $Ax=b$ có duy nhất nghiệm với mọi $b$.</div>`, say: "Cuối cùng, bốn điều tương đương với ma trận vuông A: A khả nghịch; hạng của A bằng n; biến đổi sơ cấp được A thành ma trận đơn vị; và với mọi b, hệ A x bằng b có duy nhất nghiệm. Chúc em ôn tập tốt chương hai!" }
          ]}
        ]
      }
    ],

    /* ---------- FLASHCARD ---------- */
    flashcards: [
      { f: R`Ma trận cấp $m\times n$ là gì? $a_{ij}$ nằm ở đâu?`, b: R`Bảng số $m$ dòng, $n$ cột; $a_{ij}$ ở <b>dòng $i$, cột $j$</b>.` },
      { f: R`Khi nào $A=B$?`, b: R`Cùng cấp và $a_{ij}=b_{ij}$ với mọi $i,j$.` },
      { f: R`Ma trận tam giác trên`, b: R`Ma trận vuông có $a_{ij}=0$ khi $i>j$ (mọi phần tử dưới đường chéo bằng 0).` },
      { f: R`Ma trận đơn vị $I_n$`, b: R`Ma trận đường chéo cấp $n$ có mọi phần tử chéo bằng 1; $I_mA=A=AI_n$.` },
      { f: R`Điều kiện để tích $AB$ xác định; cấp của $AB$`, b: R`Số cột của $A$ = số dòng của $B$. $(m\times n)(n\times p)\to m\times p$.` },
      { f: R`Công thức phần tử $c_{ik}$ của $AB$`, b: R`$c_{ik}=\sum_{j=1}^n a_{ij}b_{jk}$ = dòng $i$ của $A$ × cột $k$ của $B$.` },
      { f: R`Bốn tính chất phép nhân ma trận`, b: R`$A(BC)=(AB)C$; $(A+A')B=AB+A'B$; $A(B+B')=AB+AB'$; nói chung $AB\neq BA$.` },
      { f: R`Ví dụ $AB\neq BA$ (giáo trình)`, b: R`$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$: $AB=A$, $BA=O$.` },
      { f: R`$(A+B)^2$ bằng gì?`, b: R`$A^2+AB+BA+B^2$ (chỉ bằng $A^2+2AB+B^2$ khi $AB=BA$).` },
      { f: R`Định nghĩa ma trận khả nghịch`, b: R`$A$ vuông, tồn tại $X$ với $XA=AX=I_n$; $X=A^{-1}$ duy nhất.` },
      { f: R`$(AB)^{-1}=\ ?$`, b: R`$B^{-1}A^{-1}$ (đảo thứ tự).` },
      { f: R`Nghịch đảo của $\begin{pmatrix}a&b\\c&d\end{pmatrix}$`, b: R`$\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$, khi $ad-bc\neq0$.` },
      { f: R`$\,{}^t(AC)=\ ?$ và $\,{}^t(D^{-1})=\ ?$`, b: R`$\,{}^t(AC)={}^tC\,{}^tA$; $\ {}^t(D^{-1})=({}^tD)^{-1}$.` },
      { f: R`$\operatorname{diag}(\lambda_1,\dots,\lambda_n)^k$`, b: R`$\operatorname{diag}(\lambda_1^k,\dots,\lambda_n^k)$.` },
      { f: R`$\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}^k$`, b: R`$\begin{pmatrix}\cos k\varphi&-\sin k\varphi\\\sin k\varphi&\cos k\varphi\end{pmatrix}$ (quay góc $k\varphi$).` },
      { f: R`$\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}^n$`, b: R`$\begin{pmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{pmatrix}$.` },
      { f: R`Ba phép biến đổi sơ cấp trên dòng`, b: R`$D_i\leftrightarrow D_j$; $\ \alpha D_i$ với $\alpha\neq0$; $\ D_i+\alpha D_j$ ($i\neq j$).` },
      { f: R`Mệnh đề về biến đổi sơ cấp và phép nhân`, b: R`Biến đổi dòng: $d(A)=d(I_m)A$ (nhân trái). Biến đổi cột: $c(A)=A\,c(I_n)$ (nhân phải).` },
      { f: R`Ma trận sơ cấp; ma trận ngược của nó`, b: R`Nhận từ $I$ bằng một biến đổi sơ cấp. Ngược: $D_i\leftrightarrow D_j$ (chính nó), $\frac1\alpha D_i$, $D_i-\alpha D_j$.` },
      { f: R`Ma trận dạng bậc thang`, b: R`Dòng 0 ở dưới cùng; phần tử khác 0 đầu tiên (trụ) của mỗi dòng lùi sang phải so với dòng trên.` },
      { f: R`Hạng của ma trận`, b: R`Số dòng khác 0 của dạng bậc thang nhận được bằng biến đổi sơ cấp; $\operatorname{rank}A\le\min(m,n)$.` },
      { f: R`Định lý 2.10 (dạng chuẩn)`, b: R`$\operatorname{rank}A=r$ ⇔ có $P,Q$ khả nghịch: $PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$.` },
      { f: R`Hệ tương thích; hệ thuần nhất`, b: R`Tương thích: có nghiệm. Thuần nhất: mọi $b_i=0$ (luôn có nghiệm $0$).` },
      { f: R`Hai bước của phương pháp khử Gauss`, b: R`(1) $(A\mid b)\to(A'\mid b')$ bậc thang bằng biến đổi dòng; (2) giải $A'x=b'$ bằng thế ngược.` },
      { f: R`Biện luận: TH1, TH2, TH3 ($r=\operatorname{rank}A$)`, b: R`$r=m=n$: duy nhất. $r=m \lt n$: vô số, bậc tự do $n-r$. $r \lt m$: có nghiệm nếu $b'_{r+1}=\cdots=b'_m=0$, ngược lại vô nghiệm.` },
      { f: R`Định lý Kronecker–Capelli (Bài 27)`, b: R`$Ax=b$ có nghiệm ⇔ $\operatorname{rank}A=\operatorname{rank}(A\mid b)$; nghiệm phụ thuộc $n-\operatorname{rank}A$ tham số.` },
      { f: R`Bậc tự do, biến tự do`, b: R`Biến tự do: ẩn ở cột không có trụ. Bậc tự do $=n-r$ = số biến tự do.` },
      { f: R`Thuật toán Gauss–Jordan tìm $A^{-1}$`, b: R`$(A\mid I)\to(I\mid X)$ bằng biến đổi dòng ⇒ $A^{-1}=X$; nếu nửa trái có dòng 0 ⇒ không khả nghịch.` },
      { f: R`4 điều kiện tương đương với “$A$ khả nghịch”`, b: R`$\operatorname{rank}A=n$; $A\to I_n$; $Ax=b$ có duy nhất nghiệm với mọi $b$; (và $A$ khả nghịch).` },
      { f: R`$A^k=O$ ⇒ $(I-A)^{-1}=\ ?$`, b: R`$I+A+A^2+\cdots+A^{k-1}$.` },
      { f: R`$PQR=I$ ⇒ $Q^{-1}=\ ?$`, b: R`$Q^{-1}=RP$ (vì $P^{-1}=QR$ ⇒ $QRP=I$).` }
    ],

    /* ---------- GHÉP CẶP ---------- */
    match: [
      [R`Cấp của $AB$, $A\in Mat(2,3)$, $B\in Mat(3,4)$`, R`$2\times4$`],
      [R`$\begin{pmatrix}1&2\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}$`, R`$(11)$`],
      [R`$\begin{pmatrix}1\\2\end{pmatrix}\begin{pmatrix}3&4\end{pmatrix}$`, R`$\begin{pmatrix}3&4\\6&8\end{pmatrix}$`],
      [R`$\begin{pmatrix}2&1\\5&3\end{pmatrix}^{-1}$`, R`$\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$`],
      [R`$\begin{pmatrix}1&1\\0&1\end{pmatrix}^n$`, R`$\begin{pmatrix}1&n\\0&1\end{pmatrix}$`],
      [R`$(AB)^{-1}$`, R`$B^{-1}A^{-1}$`],
      [R`$\,{}^t(AB)$`, R`$\,{}^tB\,{}^tA$`],
      [R`Phép ngược của $D_2+3D_1$`, R`$D_2-3D_1$`],
      [R`Biến đổi dòng của $A$`, R`nhân trái với $d(I_m)$`],
      [R`$\operatorname{rank}\begin{pmatrix}1&2\\2&4\end{pmatrix}$`, R`$1$`],
      [R`$\operatorname{rank}A \lt \operatorname{rank}(A\mid b)$`, R`hệ vô nghiệm`],
      [R`$\operatorname{rank}A=\operatorname{rank}(A\mid b)=n$`, R`nghiệm duy nhất`],
      [R`5 ẩn, $\operatorname{rank}A=\operatorname{rank}(A\mid b)=3$`, R`bậc tự do $2$`],
      [R`$A^2=A+I$`, R`$A^{-1}=A-I$`]
    ]
  };
})();
