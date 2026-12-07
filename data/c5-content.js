/* =========================================================
   CHƯƠNG 5 — ĐỊNH THỨC  (nội dung lý thuyết, dạng bài, video ôn nhanh)
   Nguồn: Giáo trình Đại số và Hình học giải tích 1 — Tạ Lê Lợi (ĐH Đà Lạt), trang 65–79
   ========================================================= */
(function () {
  const R = String.raw;
  window.DSTT = window.DSTT || { chapters: {} };

  window.DSTT.chapters[5] = {
    id: 5,
    code: "C5",
    title: "Định thức",
    subtitle: "Hoán vị – ký số · Tính chất đa tuyến tính, thay phiên · Khai triển · Ma trận ngược – Cramer · Hạng, thể tích",
    color: "#60a5fa",
    sourcePdf: "Chương 5.pdf",
    lecturePdf: "bai-giang/chuong5.pdf",
    /* Các mục nhỏ của giáo trình → mục lý thuyết (t) + video bài giảng (v) */
    sections: {
      "1.1": { title: "Hoán vị", t: "t1", v: "bg1" },
      "1.2": { title: "Nghịch thế", t: "t1", v: "bg1" },
      "1.3": { title: "Ký số", t: "t1", v: "bg1" },
      "1.4": { title: "Định thức của ma trận", t: "t2", v: "bg1" },
      "1.5": { title: "Định thức của một hệ vector", t: "t2", v: "bg1" },
      "2.1": { title: "Định thức của ma trận chuyển vị", t: "t3", v: "bg2" },
      "2.2": { title: "Tính đa tuyến tính, thay phiên (D1)–(D4), các hệ quả", t: "t3", v: "bg2" },
      "2.3": { title: "Định thức của tích, của ma trận ngược", t: "t4", v: "bg2" },
      "3.1": { title: "Tính định thức bằng biến đổi sơ cấp", t: "t5", v: "bg3" },
      "3.2": { title: "Khai triển theo dòng (cột)", t: "t6", v: "bg3" },
      "3.3": { title: "Công thức Laplace", t: "t6", v: "bg3" },
      "4.1": { title: "Công thức tính ma trận ngược", t: "t7", v: "bg4" },
      "4.2": { title: "Công thức Cramer, đa thức nội suy", t: "t8", v: "bg4" },
      "4.3": { title: "Tính hạng bằng tử thức", t: "t9", v: "bg4" },
      "4.4": { title: "Hướng – Định hướng", t: "t10", v: "bg4" },
      "4.5": { title: "Định thức và độ dài, diện tích, thể tích", t: "t10", v: "bg4" },
      "4.6": { title: "Wronskian", t: "t10", v: "bg4" }
    },
    goals: [
      R`Đếm <b>nghịch thế</b>, tính <b>ký số</b> $\epsilon(\sigma)$ của hoán vị; hiểu định nghĩa $\det A=\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)a_{\sigma(1)1}\cdots a_{\sigma(n)n}$ và quy tắc <b>Sarrus</b> cho cấp 3.`,
      R`Nắm vững tính chất <b>đa tuyến tính, thay phiên</b> (D1)–(D4), $\det{}^tA=\det A$, $\det AB=\det A\det B$, $\det(\lambda A)=\lambda^n\det A$; biết ảnh hưởng của từng phép biến đổi sơ cấp lên định thức.`,
      R`Tính định thức thành thạo bằng <b>biến đổi sơ cấp về tam giác</b> và <b>khai triển theo dòng/cột</b>; tính các định thức cấp $n$ đặc biệt (Vandermonde, tách tổng, truy hồi, ma trận khối).`,
      R`Dùng định thức để: xét <b>khả nghịch</b> và tính $A^{-1}=\frac{1}{\det A}\operatorname{adj}A$, giải <b>hệ Cramer</b>, tìm <b>đa thức nội suy</b>, tính <b>hạng</b> bằng tử thức.`,
      R`Hiểu ý nghĩa hình học: dấu của định thức là <b>hướng</b>, $|\det|$ là <b>diện tích / thể tích</b>, ma trận <b>Gram</b>; dùng <b>Wronskian</b> để chứng minh hệ hàm độc lập tuyến tính.`
    ],

    /* ---------- BẢN ĐỒ TƯ DUY ---------- */
    mindmap: {
      center: "Chương V",
      branches: [
        { name: "Hoán vị – định nghĩa", t: "t1", color: "#60a5fa", items: ["|Sₙ| = n!", "nghịch thế", "ε(σ) = (−1)^số nghịch thế", "det A = Σ ε(σ)a_σ(1)1⋯a_σ(n)n", "Sarrus (cấp 3)"] },
        { name: "Tính chất", t: "t3", color: "#22d3ee", items: ["det ᵗA = det A", "(D1)(D2) tuyến tính từng cột", "(D3) đổi chỗ ⇒ đổi dấu", "2 cột tỉ lệ ⇒ det = 0", "det AB = det A det B"] },
        { name: "Cách tính", t: "t5", color: "#34d399", items: ["Gauss về tam giác", "đếm số lần đổi chỗ", "khai triển dòng/cột", "dấu bàn cờ (−1)^(i+j)", "Vandermonde, Laplace"] },
        { name: "Ma trận ngược – Cramer", t: "t7", color: "#f472b6", items: ["ãᵢⱼ = (−1)^(i+j)det Aᵢⱼ", "adj A = ᵗ(ãᵢⱼ)", "A⁻¹ = adj A / det A", "xᵢ = det Aᵢ / det A", "nội suy Lagrange"] },
        { name: "Hạng – hình học", t: "t10", color: "#fbbf24", items: ["rank = cấp tử thức ≠ 0 lớn nhất", "dấu det = hướng", "|det| = thể tích", "Gram: V² = det ᵗAA", "Wronskian ≠ 0 ⇒ ĐLTT"] }
      ]
    },

    /* ---------- PHÒNG THÍ NGHIỆM ---------- */
    lab: [
      { icon: "🔀", title: "Hoán vị – nghịch thế – ký số", desc: R`Nhập một hoán vị như <b>3 1 4 2</b>: công cụ liệt kê các nghịch thế, tính $\epsilon(\sigma)$ và hạng tử tương ứng trong định thức. Liệt kê toàn bộ $\mathcal S_3$ để thấy 6 hạng tử của định thức cấp 3 (mục 1.1–1.4).`, widget: "perm" },
      { icon: "🪜", title: "Định thức bằng biến đổi sơ cấp (theo dõi dấu)", desc: R`Thuật toán mục 3.1: khử Gauss về tam giác trên, mỗi lần đổi chỗ hai dòng thì đổi dấu, cộng bội dòng thì không đổi; $\det$ = $(-1)^p\times$ tích đường chéo. Có sẵn ví dụ tr. 70, Bài 1, Bài 8a, Bài 9.`, widget: "detgauss" },
      { icon: "🧩", title: "Khai triển theo dòng / cột và quy tắc Sarrus", desc: R`Chọn dòng hoặc cột (hoặc để công cụ tự chọn chỗ nhiều số 0 nhất), xem từng hạng tử $(-1)^{i+j}a_{ij}\det A_{ij}$ (mục 3.2). Với ma trận cấp 3 có kiểm tra lại bằng Sarrus.`, widget: "laplace" },
      { icon: "🧾", title: "Quy tắc Cramer và đa thức nội suy", desc: R`Giải hệ vuông $Ax=b$ bằng $x_i=\dfrac{\det A_i}{\det A}$; hoặc nhập các điểm $(x_i,y_i)$ để tìm đa thức nội suy qua ma trận Vandermonde (mục 4.2, ví dụ tr. 74).`, widget: "cramer" },
      { icon: "🔁", title: "Ma trận phụ hợp và ma trận ngược", desc: R`Bảng phần phụ đại số $\tilde a_{ij}$, ma trận phụ hợp $\operatorname{adj}A$, kiểm tra $A\operatorname{adj}A=(\det A)I$ và $A^{-1}=\frac1{\det A}\operatorname{adj}A$ (mục 4.1; Bài 13, 14).`, widget: "adjinv" },
      { icon: "📐", title: "Định thức = diện tích, thể tích có hướng", desc: R`Vẽ hình bình hành tạo bởi $a_1,a_2$: tô xanh nếu cùng hướng chính tắc, đỏ nếu ngược hướng; $|\det|$ là diện tích, qua phép biến đổi $A$ diện tích nhân với $|\det A|$. Chế độ $\mathbb R^3$: diện tích qua ma trận Gram, thể tích khối hộp (mục 4.4, 4.5).`, widget: "detarea" }
    ],

    /* ---------- LÝ THUYẾT TÓM TẮT ---------- */
    theory: [
      {
        id: "t1", icon: "🔀", title: "Hoán vị — nghịch thế — ký số",
        blocks: [
          { type: "def", title: "1.1 Hoán vị", html: R`$J_n=\{1,2,\dots,n\}$. Một song ánh $\sigma:J_n\to J_n$ gọi là một <b>phép hoán vị</b>, viết $\begin{pmatrix}1&2&\cdots&n\\\sigma(1)&\sigma(2)&\cdots&\sigma(n)\end{pmatrix}$ hay gọn $\sigma(1)\sigma(2)\cdots\sigma(n)$. $\mathcal S_n$ là tập mọi hoán vị của $J_n$. Một <b>chuyển vị</b> là hoán vị chỉ đổi chỗ 2 phần tử.<br>Ví dụ $n=3$: $123,\ 213,\ 321,\ 132,\ 231,\ 312$.` },
          { type: "thm", title: "Mệnh đề", html: R`(i) $|\mathcal S_n|=n!$. (ii) $\mathcal S_n$ là một <b>nhóm</b> đối với phép hợp ánh xạ. (iii) Chuyển vị $\tau$ có $\tau^{-1}=\tau$. (iv) Mọi hoán vị là hợp của hữu hạn chuyển vị.` },
          { type: "def", title: "1.2 Nghịch thế — 1.3 Ký số", html: R`Cặp $(\sigma(i),\sigma(j))$ với $i\lt j$ và $\sigma(i)>\sigma(j)$ (số đứng trước <b>lớn hơn</b> số đứng sau) là một <b>nghịch thế</b>. Ví dụ $3\,1\,4\,2$ có các nghịch thế $(3,1),(3,2),(4,2)$.
            $$\epsilon(\sigma)=(-1)^{\text{số nghịch thế của }\sigma}=\prod_{1\le i\lt j\le n}\frac{\sigma(j)-\sigma(i)}{j-i}.$$
            $\sigma$ gọi là hoán vị <b>chẵn</b> nếu $\epsilon(\sigma)=+1$, <b>lẻ</b> nếu $\epsilon(\sigma)=-1$.` },
          { type: "thm", title: "Tính chất của ký số", html: R`(i) Chuyển vị $\tau$ có $\epsilon(\tau)=-1$ (đổi chỗ $p\lt q$ sinh ra $2(q-p)-1$ nghịch thế — số lẻ).<br>(ii) $\epsilon(\sigma\circ\sigma')=\epsilon(\sigma)\epsilon(\sigma')$, $\epsilon(\mathrm{id})=1$, $\epsilon(\sigma^{-1})=\epsilon(\sigma)$ — $\epsilon$ là <b>đồng cấu nhóm</b> $\mathcal S_n\to\{\pm1\}$.<br><i>Ý chứng minh (ii):</i> chia các cặp $i\lt j$ thành 3 nhóm $N_1,N_2,N_3$; số nghịch thế của $\sigma',\sigma,\sigma\circ\sigma'$ lần lượt là $N_2+N_3$, $N_1+N_2$, $N_1+N_3$; tổng hai số đầu chênh số thứ ba một số chẵn $2N_2$.` },
          { type: "tip", title: "Mẹo nhớ: đếm nghịch thế từ trái sang phải", html: R`Với mỗi số, đếm xem <b>bên phải nó có bao nhiêu số nhỏ hơn</b>, rồi cộng lại. Ví dụ $3\,1\,4\,2$: số 3 có 2 số nhỏ hơn bên phải (1, 2), số 1 có 0, số 4 có 1 (số 2) ⇒ $2+0+1=3$ nghịch thế ⇒ lẻ. Mỗi lần đổi chỗ hai số bất kỳ, tính chẵn lẻ <b>đảo lại</b>.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>Nghịch thế là cặp <b>số</b> $(\sigma(i),\sigma(j))$, không phải cặp vị trí; và chỉ xét $i\lt j$ (đếm mỗi cặp một lần).</li><li>Đổi chỗ hai số <b>không kề nhau</b> vẫn chỉ đổi dấu một lần (vẫn là một chuyển vị), dù số nghịch thế có thể thay đổi nhiều hơn 1.</li></ul>` }
        ]
      },
      {
        id: "t2", icon: "🧮", title: "Định nghĩa định thức — cấp 2, cấp 3, ma trận tam giác",
        blocks: [
          { type: "def", title: "1.4 Định thức của ma trận — 1.5 của hệ vector", html: R`Với $A=(a_{ij})\in Mat_K(n)$:
            $$\det A=\begin{vmatrix}a_{11}&\cdots&a_{1n}\\\vdots&&\vdots\\a_{n1}&\cdots&a_{nn}\end{vmatrix}=\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)\,a_{\sigma(1)1}a_{\sigma(2)2}\cdots a_{\sigma(n)n}.$$
            Với $n$ vector cột $a_1,\dots,a_n\in K^n$: $\det(a_1,\dots,a_n)=\det(a_1\ \cdots\ a_n)$ (định thức của ma trận có các cột đó).` },
          { type: "note", title: "Nhận xét", html: R`Tổng gồm $n!$ hạng tử; mỗi hạng tử là tích của $n$ phần tử <b>không cùng dòng, không cùng cột</b>, kèm dấu $\epsilon(\sigma)$. $\det A$ là đa thức thuần nhất bậc $n$ theo $n^2$ biến $a_{ij}$. Tính theo định nghĩa cần cỡ $n!$ phép tính — rất lớn.` },
          { type: "formula", title: "Cấp 2, cấp 3 (quy tắc Sarrus), ma trận tam giác", html: R`$$\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}=a_{11}a_{22}-a_{12}a_{21}$$
            $$\begin{vmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{vmatrix}=a_{11}a_{22}a_{33}+a_{21}a_{32}a_{13}+a_{31}a_{12}a_{23}-a_{13}a_{22}a_{31}-a_{23}a_{32}a_{11}-a_{33}a_{12}a_{21}$$
            $$\begin{vmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\0&a_{22}&\cdots&a_{2n}\\\vdots&&\ddots&\vdots\\0&0&\cdots&a_{nn}\end{vmatrix}=a_{11}a_{22}\cdots a_{nn}\quad(\text{tích đường chéo}).$$` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 67)", html: R`Công thức cấp 3 in số hạng thứ hai là $a_{21}a_{31}a_{13}$ (hai thừa số cùng cột 1 — không thể là một hạng tử). Đúng là $a_{21}a_{32}a_{13}$, ứng với hoán vị $\sigma=2\,3\,1$ ($\sigma(1)=2,\sigma(2)=3,\sigma(3)=1$, 2 nghịch thế ⇒ dấu $+$).` },
          { type: "tip", title: "Mẹo nhớ: Sarrus = “3 đường chéo xuôi trừ 3 đường chéo ngược”", html: R`Chép thêm cột 1, cột 2 sang bên phải ma trận: 3 đường chéo đi <b>xuống phải</b> mang dấu $+$, 3 đường chéo đi <b>xuống trái</b> mang dấu $-$. Đây chính là định thức của tích có hướng ở Chương I: $(\vec u,\vec v,\vec w)=\det(\vec u,\vec v,\vec w)$.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>Quy tắc Sarrus <b>chỉ đúng cho cấp 3</b>; cấp 4 có $24$ hạng tử chứ không phải $8$.</li><li>Ma trận tam giác <b>dưới</b> cũng có định thức bằng tích đường chéo (vì $\det{}^tA=\det A$).</li></ul>` }
        ]
      },
      {
        id: "t3", icon: "⚖️", title: "Tính chất: chuyển vị, đa tuyến tính, thay phiên",
        blocks: [
          { type: "thm", title: "2.1 Mệnh đề", html: R`$$\det{}^tA=\det A.$$ <i>Vì sao:</i> $\sigma\mapsto\sigma^{-1}$ là song ánh của $\mathcal S_n$ và $\epsilon(\sigma^{-1})=\epsilon(\sigma)$. Hệ quả: mọi tính chất phát biểu cho <b>cột</b> cũng đúng cho <b>dòng</b>.` },
          { type: "thm", title: "2.2 Định lý — tính đa tuyến tính, thay phiên", html: R`Xem $\det$ là hàm của $n$ cột $a_1,\dots,a_n$:
            <br>(D1) $\det(\dots,a_j+b_j,\dots)=\det(\dots,a_j,\dots)+\det(\dots,b_j,\dots)$;
            <br>(D2) $\det(\dots,\alpha a_j,\dots)=\alpha\det(\dots,a_j,\dots)$;
            <br>(D3) đổi chỗ hai cột: $\det(\dots,a_j,\dots,a_k,\dots)=-\det(\dots,a_k,\dots,a_j,\dots)$;
            <br>(D4) $\det(e_1,\dots,e_n)=1$.
            <br>(D1)(D2): <b>tuyến tính theo từng cột</b>; (D3): <b>phản đối xứng</b> (thay phiên).` },
          { type: "thm", title: "Các hệ quả", html: R`<b>Hệ quả 1.</b> $\det(a_{\sigma(1)},\dots,a_{\sigma(n)})=\epsilon(\sigma)\det(a_1,\dots,a_n)$.<br><b>Hệ quả 2.</b> $A$ có hai cột (dòng) <b>tỉ lệ</b>, hoặc một cột (dòng) <b>bằng 0</b> ⇒ $\det A=0$.<br><b>Hệ quả 3 (biến đổi sơ cấp).</b> 1. Đổi chỗ 2 cột (dòng): $\det B=-\det A$. 2. Nhân một cột (dòng) với $\alpha$: $\det B=\alpha\det A$. 3. Cộng vào một cột (dòng) bội của cột (dòng) khác: $\det B=\det A$.` },
          { type: "formula", title: "Định thức Vandermonde", html: R`$$\begin{vmatrix}1&x&x^2\\1&y&y^2\\1&z&z^2\end{vmatrix}=(y-x)(z-x)(z-y),\qquad V(x_0,\dots,x_n)=\begin{vmatrix}1&x_0&\cdots&x_0^n\\\vdots&\vdots&&\vdots\\1&x_n&\cdots&x_n^n\end{vmatrix}=\prod_{0\le i\lt j\le n}(x_j-x_i).$$
            $V\neq0\iff x_0,\dots,x_n$ đôi một khác nhau. <i>Cách tính:</i> $C_3-xC_2$, $C_2-xC_1$, rồi $D_2-D_1$, $D_3-D_1$, đặt nhân tử chung.` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 68)", html: R`Ví dụ Vandermonde cấp 3: dòng cuối in kết quả $(y-x)(z-x)(y-z)$, nhưng ngay bước trên là định thức tam giác có đường chéo $1,1,z-y$. Đúng là $(y-x)(z-x)(z-y)$ (khớp công thức tổng quát $\prod_{i\lt j}(x_j-x_i)$; đã kiểm tra bằng SymPy).` },
          { type: "tip", title: "Mẹo nhớ", html: R`“<b>Đổi chỗ — đổi dấu; nhân $\alpha$ — nhân $\alpha$; cộng bội — giữ nguyên</b>”. Ba tính chất này giống hệt diện tích có hướng: kéo xiên hình bình hành (cộng bội cạnh này vào cạnh kia) không làm đổi diện tích.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>$\det$ tuyến tính theo <b>từng cột riêng lẻ</b>, không tuyến tính theo cả ma trận: $\det(A+B)\neq\det A+\det B$ nói chung, và $\det(\alpha A)=\alpha^n\det A$ (mỗi cột góp một thừa số $\alpha$).</li><li>Phép biến đổi “$D_i\to\alpha D_i+\beta D_j$” nhân định thức với $\alpha$ (không giữ nguyên).</li></ul>` }
        ]
      },
      {
        id: "t4", icon: "✖️", title: "Định thức của tích, của ma trận ngược",
        blocks: [
          { type: "thm", title: "2.3 Mệnh đề", html: R`(i) $\det(AB)=\det A\cdot\det B$ với mọi $A,B\in Mat_K(n)$.<br>(ii) $A$ khả nghịch ⇒ $\det(A^{-1})=(\det A)^{-1}$ (vì $\det A^{-1}\det A=\det I_n=1$).<br><i>Ý chứng minh (i):</i> cột $j$ của $AB$ là $c_j=\sum_kb_{kj}a_k$; khai triển đa tuyến tính, các số hạng có hai chỉ số $k$ trùng nhau bằng 0, còn lại ứng với hoán vị $\sigma$ và cho $\epsilon(\sigma)\det(a_1,\dots,a_n)$.` },
          { type: "formula", title: "Các hệ quả hay dùng", html: R`$$\det(\lambda A)=\lambda^n\det A,\quad\det(A^k)=(\det A)^k,\quad\det(P^{-1}AP)=\det A,\quad\det(A^{-1}BA)=\det B.$$
            Ví dụ (Bài 3) $A,B\in Mat_K(4)$, $\det A=2$, $\det B=3$: $\det3A=3^4\cdot2=162$; $\det(AB^2A^{-1})=2\cdot9\cdot\frac12=9$; $\det\big(2(AB)^{-1}\big)=2^4\cdot\frac16=\frac83$.` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 69) và file bài tập", html: R`<ul><li>Chứng minh 2.3 in $c_j=a_1b_{j1}+\cdots+a_nb_{jn}=\sum_kb_{jk}a_k$; theo $c_{ij}=\sum_ka_{ik}b_{kj}$ đúng là $c_j=\sum_kb_{kj}a_k$. (Với cách in, giáo trình ra $\det{}^tB\det A$ — kết quả cuối vẫn đúng vì $\det{}^tB=\det B$.)</li><li>Bài 5a in “$\det(\lambda A)=\lambda n\det A$”; đúng là $\det(\lambda A)=\lambda^n\det A$ (thiếu dấu mũ).</li></ul>` },
          { type: "tip", title: "Mẹo nhớ", html: R`$\det$ biến <b>tích thành tích</b> — nên mọi công thức “đổi cơ sở” $P^{-1}AP$ đều giữ nguyên định thức: định thức là đại lượng của <b>ánh xạ</b> $f$, không phụ thuộc cơ sở (ký hiệu $\det f$).` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>$\det(A+B)\ne\det A+\det B$: lấy $A=B=I_2$ thì $\det2I_2=4\ne2$ (Bài 4a sai).</li><li>$\det(\lambda A)=\lambda\det A$ là <b>sai</b> khi $n\ge2$ — số mũ $n$ là cấp của ma trận.</li></ul>` }
        ]
      },
      {
        id: "t5", icon: "🪜", title: "Tính định thức bằng biến đổi sơ cấp",
        blocks: [
          { type: "formula", title: "3.1 Thuật toán", html: R`<b>Bước 1:</b> dùng biến đổi 1 (đổi chỗ hai dòng) và biến đổi 3 (cộng bội một dòng vào dòng khác) đưa $A$ về ma trận tam giác trên $B$.<br><b>Bước 2:</b> $$\det A=(-1)^p\cdot b_{11}b_{22}\cdots b_{nn},\quad p=\text{số lần đổi chỗ hai dòng}.$$` },
          { type: "ex", title: "Ví dụ (giáo trình, tr. 70)", html: R`$$\begin{vmatrix}3&5&7&2\\1&2&3&4\\-2&-3&3&2\\1&3&5&4\end{vmatrix}\overset{D_1\leftrightarrow D_2}{=}-\begin{vmatrix}1&2&3&4\\3&5&7&2\\-2&-3&3&2\\1&3&5&4\end{vmatrix}=-\begin{vmatrix}1&2&3&4\\0&-1&-2&-10\\0&1&9&10\\0&1&2&0\end{vmatrix}=-\begin{vmatrix}1&2&3&4\\0&-1&-2&-10\\0&0&7&0\\0&0&0&-10\end{vmatrix}=-70.$$` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 70, 72)", html: R`<ul><li>Bước $D_3+2D_1$ in dòng ba là $(0,1,9,12)$; đúng là $2+2\cdot4=10$, tức $(0,1,9,10)$, và bước sau là $(0,0,7,0)$ chứ không phải $(0,0,7,2)$. Kết quả $-70$ vẫn đúng vì chỉ đường chéo ảnh hưởng (đã kiểm tra bằng SymPy).</li><li>Tr. 72, đánh giá số phép toán: $(n-1)+\cdots+1=\frac{n(n-1)}2$ (giáo trình in $\frac{n(n+1)}2$). Kết luận $O(n^3)$ không đổi.</li></ul>` },
          { type: "note", title: "So sánh số phép toán", html: R`Khử Gauss cần cỡ $\frac23n^3$ phép tính; khai triển (hay định nghĩa) cần cỡ $n!$. Với $n=20$: nếu $n^3$ phép tính mất 1 giây thì $n!$ phép tính mất khoảng $8\cdot10^{10}$ giờ ≈ 9 triệu năm.` },
          { type: "tip", title: "Mẹo nhớ", html: R`Đưa dòng có phần tử đầu bằng $\pm1$ lên trên (đổi dấu một lần) để khử không phải dùng phân số. Ghi dấu “$-$” ngay trước định thức mỗi khi đổi chỗ dòng để không quên.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>Nếu chia một dòng cho $\alpha$ (biến đổi 2) thì phải <b>nhân</b> định thức với $\alpha$ để bù: $\det A=\alpha\det B$.</li><li>Phép “$D_2\to3D_2-D_1$” nhân định thức với $3$ — nên viết $D_2-\frac13D_1$, hoặc ghi nhớ hệ số bù.</li></ul>` }
        ]
      },
      {
        id: "t6", icon: "🧩", title: "Khai triển theo dòng, cột — công thức Laplace",
        blocks: [
          { type: "thm", title: "3.2 Công thức khai triển", html: R`$A_{ij}$ là ma trận con bỏ dòng $i$, cột $j$ của $A$.
            $$\text{theo dòng }i:\ \det A=\sum_{j=1}^n(-1)^{i+j}a_{ij}\det A_{ij},\qquad\text{theo cột }j:\ \det A=\sum_{i=1}^n(-1)^{i+j}a_{ij}\det A_{ij}.$$
            Dấu $(-1)^{i+j}$ theo “bàn cờ” $\begin{pmatrix}+&-&+&\cdots\\-&+&-&\cdots\\+&-&+&\cdots\end{pmatrix}$.<br><i>Ý chứng minh:</i> $\det(a_1,\dots,\underset{\text{cột }j}{e_i},\dots,a_n)=(-1)^{i+j}\det A_{ij}$ (đưa dòng $i$, cột $j$ về cuối bằng các chuyển vị kề nhau), rồi dùng tính tuyến tính theo cột $j$: $a_j=\sum_ia_{ij}e_i$.` },
          { type: "ex", title: "Ví dụ a (giáo trình, tr. 71): khai triển theo cột 2", html: R`$$\begin{vmatrix}1&2&3&4\\12&0&0&5\\11&0&0&6\\10&9&8&7\end{vmatrix}=-2\begin{vmatrix}12&0&5\\11&0&6\\10&8&7\end{vmatrix}+9\begin{vmatrix}1&3&4\\12&0&5\\11&0&6\end{vmatrix}=-2(-8)\cdot17+9(-3)\cdot17=-187.$$` },
          { type: "ex", title: "Ví dụ b: định thức ba đường chéo", html: R`$D_n$ có $\alpha+\beta$ trên đường chéo, $\alpha\beta$ ngay trên, $1$ ngay dưới. Khai triển theo cột 1: $D_n=(\alpha+\beta)D_{n-1}-\alpha\beta D_{n-2}$ ⇒ $D_n-\alpha D_{n-1}=\beta^{n-2}(D_2-\alpha D_1)=\beta^n$ ⇒
            $$D_n=\alpha^n+\alpha^{n-1}\beta+\cdots+\beta^n=\frac{\alpha^{n+1}-\beta^{n+1}}{\alpha-\beta}\ (\alpha\ne\beta).$$` },
          { type: "thm", title: "3.3 Công thức Laplace (khai triển theo $k$ dòng)", html: R`Cố định các dòng $I=(i_1\lt\cdots\lt i_k)$: $$\det A=\sum_{J=(j_1\lt\cdots\lt j_k)}(-1)^{(i_1+\cdots+i_k)+(j_1+\cdots+j_k)}\det A_{IJ}\det\tilde A_{IJ},$$ $A_{IJ}$ là ma trận con tạo bởi các dòng $I$, cột $J$; $\tilde A_{IJ}$ tạo bởi các dòng, cột còn lại. Thường dùng cho <b>ma trận chia khối</b>: $\det\begin{pmatrix}A&O\\C&D\end{pmatrix}=\det A\det D$ (Bài 11).` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 70)", html: R`Trong chứng minh khai triển, lời văn “hoán vị cột $i$ về cột cuối, dòng $j$ về dòng cuối” bị đổi vai chỉ số: vector $e_i$ nằm ở <b>cột $j$</b>, có số 1 ở <b>dòng $i$</b>; đúng là đưa cột $j$ và dòng $i$ về cuối. Số mũ $(-1)^{n-i+n-j}=(-1)^{i+j}$ không đổi.` },
          { type: "tip", title: "Mẹo nhớ", html: R`Chọn dòng/cột có <b>nhiều số 0 nhất</b>; nếu chưa có, dùng biến đổi 3 để “tạo số 0” trước rồi mới khai triển. Dấu ô $(i,j)$: $+$ nếu $i+j$ chẵn.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>Quên dấu $(-1)^{i+j}$: ô $(1,2)$, $(2,1)$, $(2,3)$… mang dấu $-$.</li><li>Khai triển theo dòng $i$ nhưng lấy phần tử của dòng $i$ nhân với phần phụ của dòng khác ⇒ ra $0$ (đó là định thức có hai dòng bằng nhau — dùng ở mục 4.1).</li></ul>` }
        ]
      },
      {
        id: "t7", icon: "🔁", title: "Ma trận phụ hợp và công thức ma trận ngược",
        blocks: [
          { type: "def", title: "4.1 Định nghĩa", html: R`<b>Phần phụ đại số</b> của $a_{ij}$: $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$. <b>Ma trận phụ hợp</b>: $$\operatorname{adj}(A)={}^t(\tilde a_{ij})\quad(\text{phần tử dòng }i\text{ cột }j\text{ của adj }A\text{ là }\tilde a_{ji}).$$` },
          { type: "thm", title: "Tính chất và Mệnh đề", html: R`$$\operatorname{adj}(A)\,A=A\,\operatorname{adj}(A)=(\det A)\,I_n.$$ (Phần tử $(i,j)$ của $A\operatorname{adj}A$ là $\sum_ka_{ik}\tilde a_{jk}$: bằng $\det A$ khi $i=j$ — khai triển dòng $i$; bằng $0$ khi $i\ne j$ — định thức có hai dòng giống nhau.)<br><b>Mệnh đề.</b> $A$ khả nghịch $\iff\det A\neq0$, và khi đó $$A^{-1}=\frac1{\det A}\operatorname{adj}(A).$$` },
          { type: "formula", title: "Cấp 2", html: R`$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\quad(ad-bc\neq0)$$ — “đổi chỗ đường chéo chính, đổi dấu đường chéo phụ”.` },
          { type: "ex", title: "Bài tập (giáo trình, tr. 73)", html: R`$\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}^{-1}=\dfrac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$ ($\det=4$, $\tilde a_{ii}=3$, $\tilde a_{ij}=-1$ khi $i\ne j$).` },
          { type: "tip", title: "Mẹo nhớ", html: R`Ba bước: <b>① bảng phần phụ</b> (nhớ dấu bàn cờ) → <b>② chuyển vị</b> → <b>③ chia cho $\det A$</b>. Kiểm tra nhanh: dòng 1 của $A$ nhân cột 1 của adj phải ra $\det A$, nhân các cột khác ra $0$.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>Quên <b>chuyển vị</b> bảng phần phụ (sai khi $A$ không đối xứng).</li><li>Công thức phụ hợp tốn nhiều phép tính ($n^2$ định thức cấp $n-1$); với số cụ thể cấp lớn nên dùng Gauss–Jordan (Chương II). Ưu điểm của công thức: cho <b>dạng tường minh</b> — rất hợp với bài có tham số (Bài 14).</li></ul>` }
        ]
      },
      {
        id: "t8", icon: "🧾", title: "Công thức Cramer — đa thức nội suy",
        blocks: [
          { type: "thm", title: "4.2 Công thức Cramer", html: R`Xét $Ax=b$ với $A\in Mat_K(n)$. Nếu $x$ là nghiệm thì $$x_i\det A=\det A_i\quad(i=1,\dots,n),$$ $A_i$ = ma trận $A$ thay <b>cột $i$</b> bởi cột $b$.<br><i>Vì sao:</i> $b=\sum_kx_ka_k$ ⇒ $\det A_1=\det(\sum_kx_ka_k,a_2,\dots,a_n)=x_1\det A$ (các số hạng $k\ge2$ có hai cột bằng nhau).<br><b>Hệ Cramer</b>: số phương trình = số ẩn và $\det A\neq0$ ⇒ nghiệm duy nhất $$x_i=\frac{\det A_i}{\det A}.$$` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 74)", html: R`Giáo trình in $x_i=\dfrac{\det A}{\det A_i}$ — bị đảo. Đúng là $x_i=\dfrac{\det A_i}{\det A}$ (suy trực tiếp từ $x_i\det A=\det A_i$; ví dụ ngay sau đó cũng tính theo cách đúng: $a=\frac12\det A_1$ với $\det A=2$).` },
          { type: "ex", title: "Ví dụ (giáo trình): parabol qua $(1,2),(2,3),(3,6)$", html: R`$P(x)=a+bx+cx^2$: $\begin{cases}a+b+c=2\\a+2b+4c=3\\a+3b+9c=6\end{cases}$, $\det A=V(1,2,3)=(2-1)(3-1)(3-2)=2$. Cramer: $a=\frac12\cdot6=3$, $b=\frac12\cdot(-4)=-2$, $c=\frac12\cdot2=1$ ⇒ $P(x)=3-2x+x^2$.` },
          { type: "thm", title: "Đa thức nội suy", html: R`Cho $n+1$ số <b>khác nhau</b> $x_0,\dots,x_n$ và $y_0,\dots,y_n$ tùy ý: tồn tại <b>duy nhất</b> đa thức $P$ bậc $\le n$ với $P(x_i)=y_i$ (ma trận hệ là Vandermonde, $\det\neq0$). <b>Công thức Lagrange:</b> $$P(x)=\sum_{i=0}^ny_i\prod_{k\neq i}\frac{x-x_k}{x_i-x_k}.$$` },
          { type: "tip", title: "Mẹo nhớ", html: R`“<b>Thay cột $i$ bằng vế phải</b>, chia cho định thức chính”. Với hệ 2 ẩn: $x=\dfrac{\begin{vmatrix}c_1&b_1\\c_2&b_2\end{vmatrix}}{\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}}$ — chính là cách giải hệ bằng định thức đã học ở THCS/THPT.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>$\det A=0$: <b>không</b> dùng được Cramer (hệ vô nghiệm hoặc vô số nghiệm) — phải khử Gauss.</li><li>Thay <b>cột</b> chứ không thay dòng; và đừng nhầm $A_i$ (thay cột) với $A_{ij}$ (bỏ dòng, cột).</li></ul>` }
        ]
      },
      {
        id: "t9", icon: "📶", title: "Tính hạng bằng tử thức (minor)",
        blocks: [
          { type: "def", title: "4.3 Tử thức", html: R`Cho $A\in Mat_K(m,n)$. Một <b>tử thức cấp $k$</b> ($k$-minor) là định thức của một ma trận con cấp $k$ (giao của $k$ dòng và $k$ cột của $A$).` },
          { type: "thm", title: "Mệnh đề", html: R`$\operatorname{rank}A$ = cấp cao nhất của các tử thức khác 0: $$\operatorname{rank}A=r\iff\text{có một tử thức cấp }r\neq0\text{ và mọi tử thức cấp }r+1\text{ bằng }0.$$ <b>Hệ quả.</b> Hạng = số cột độc lập tuyến tính = số dòng độc lập tuyến tính.<br><i>Ý chứng minh:</i> $r$ cột ĐLTT bổ sung được bằng các $e_j$ thành cơ sở ⇒ có $r$-minor $\neq0$; ngược lại tử thức cấp $r'\neq0$ ⇒ $r'$ cột tương ứng ĐLTT.` },
          { type: "ex", title: "Ví dụ (giáo trình, tr. 75)", html: R`$\operatorname{rank}\begin{pmatrix}1&2&3&4\\5&6&7&8\\6&8&10&12\end{pmatrix}=2$: có $\begin{vmatrix}1&2\\5&6\end{vmatrix}=-4\neq0$, và mọi tử thức cấp 3 bằng 0 (dòng 3 = dòng 1 + dòng 2). Chỉ cần kiểm các tử thức cấp 3 <b>bao quanh</b> tử thức cấp 2 đã chọn.` },
          { type: "formula", title: "Ma trận vuông", html: R`$A\in Mat_K(n)$: $\ \operatorname{rank}A=n\iff\det A\neq0\iff A$ khả nghịch $\iff$ các cột (dòng) ĐLTT $\iff Ax=0$ chỉ có nghiệm tầm thường.` },
          { type: "tip", title: "Mẹo nhớ", html: R`Với ma trận có <b>tham số</b>, tử thức rất tiện: tính định thức lớn nhất theo tham số, giá trị làm nó $\neq0$ cho hạng tối đa; tại các giá trị làm nó bằng 0, tìm một tử thức nhỏ hơn khác 0.` },
          { type: "warn", title: "Bẫy", html: R`Một tử thức cấp $r+1$ bằng 0 <b>chưa đủ</b> để kết luận hạng $\le r$: phải <b>mọi</b> tử thức cấp $r+1$ bằng 0 (hoặc ít nhất mọi tử thức bao quanh một tử thức cấp $r$ khác 0).` }
        ]
      },
      {
        id: "t10", icon: "📐", title: "Hướng, diện tích – thể tích, ma trận Gram, Wronskian",
        blocks: [
          { type: "def", title: "4.4 Hướng", html: R`$V$ là không gian vector thực $n$ chiều; $P$ là ma trận chuyển từ cơ sở $(e_i)$ sang $(f_j)$. Hai cơ sở <b>cùng hướng</b> nếu $\det P>0$, <b>ngược hướng</b> nếu $\det P\lt0$. Trong $\mathbb R^n$: $(e_1,\dots,e_n)$ cùng hướng chính tắc $\iff\det(e_1,\dots,e_n)>0$ — trong $\mathbb R^2$ là ngược chiều kim đồng hồ, trong $\mathbb R^3$ là <b>tam diện thuận</b>: $(u,v,w)$ thuận $\iff\det(u,v,w)>0$. Biến đổi $T$ <b>bảo toàn hướng</b> nếu $\det T>0$, <b>đảo hướng</b> nếu $\det T\lt0$.` },
          { type: "thm", title: "4.5 Diện tích, thể tích, ma trận Gram", html: R`$$\text{dt}(a_1,a_2)=\begin{vmatrix}\langle a_1,a_1\rangle&\langle a_1,a_2\rangle\\\langle a_2,a_1\rangle&\langle a_2,a_2\rangle\end{vmatrix}^{1/2},\qquad \text{tt}(a_1,a_2,a_3)=|\det(a_1,a_2,a_3)|.$$
            Tổng quát, với $A=(a_1\cdots a_k)$, ma trận <b>Gram</b> $G={}^tAA=(\langle a_i,a_j\rangle)$: $$V_k(a_1,\dots,a_k)=\sqrt{\det G(a_1,\dots,a_k)}=\sqrt{\det{}^tAA};\quad k=n:\ V=|\det A|.$$ $\det G\ge0$, $=0\iff a_1,\dots,a_k$ phụ thuộc tuyến tính.` },
          { type: "thm", title: "$|\det A|$ là hệ số co dãn thể tích", html: R`$T(x)=Ax$ biến hình bình hành $P$ tạo bởi $b_1,\dots,b_n$ thành $T(P)$ tạo bởi $Ab_1,\dots,Ab_n$: $$V(T(P))=|\det(AB)|=|\det A|\,V(P).$$ Ví dụ $T(x_1,x_2,x_3)=(x_1+x_3,\,2x_2,\,2x_1+5x_3)$: $|\det A|=6$ ⇒ ảnh của hình hộp cạnh $c$ có thể tích $6c^3$.` },
          { type: "ex", title: "Ví dụ (giáo trình, tr. 78)", html: R`$a_1=(3,1,0)$, $a_2=(1,3,2)$: $\,{}^tAA=\begin{pmatrix}10&6\\6&14\end{pmatrix}$ ⇒ $\text{dt}=\sqrt{140-36}=\sqrt{104}=2\sqrt{26}$ (cũng bằng $\|a_1\times a_2\|=\|(2,-6,8)\|$).` },
          { type: "def", title: "4.6 Wronskian", html: R`Với các hàm $f_0,\dots,f_n$ khả vi đủ cấp trên $[a,b]$: $$W(f_0,\dots,f_n)(x)=\begin{pmatrix}f_0(x)&\cdots&f_n(x)\\f_0'(x)&\cdots&f_n'(x)\\\vdots&&\vdots\\f_0^{(n)}(x)&\cdots&f_n^{(n)}(x)\end{pmatrix}.$$ Nếu có $x_0\in[a,b]$ với $\det W(x_0)\neq0$ thì hệ hàm <b>độc lập tuyến tính</b>. Ví dụ $\{x,\sin x,\cos x\}$: $\det W=-x$ khác 0 tại $x=1$.` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 76–78)", html: R`<ul><li>Tr. 76: trong chứng minh diện tích thiếu bình phương: đúng là $1-\dfrac{\langle a_1,a_2\rangle^2}{\langle a_1,a_1\rangle\langle a_2,a_2\rangle}$.</li><li>Tr. 77: “$(\det A)^2=\det(a_1,a_2,a_3)$” thiếu bình phương: $(\det A)^2=\det(a_1,a_2,a_3)^2=\text{tt}^2$. Chứng minh Gram $k=2$: phần tử dòng 2 phải là $\langle a_2,a_2'\rangle+\langle a_2,a_2^\perp\rangle$.</li><li>Tr. 78: in $\sqrt{140-60}$; đúng là $\sqrt{140-36}$ ($\det=10\cdot14-6^2$), kết quả $2\sqrt{26}$ in đúng. Công thức cuối in $V_k(P)=\sqrt{\det{}^tAA}\,V_k(P)$; đúng là $V_k(T(P))=\sqrt{\det{}^tAA}\,V_k(P)$; và $V(P)=|\det B|$ (có trị tuyệt đối).</li></ul>` },
          { type: "tip", title: "Mẹo nhớ", html: R`<b>Dấu</b> của định thức = hướng; <b>độ lớn</b> = thể tích. Ở Chương I: $|(\vec u,\vec v,\vec w)|$ là thể tích hình hộp, $\|\vec u\times\vec v\|$ là diện tích hình bình hành — chương này tổng quát hóa lên $\mathbb R^n$.` },
          { type: "warn", title: "Bẫy", html: R`Wronskian $\equiv0$ <b>không</b> suy ra phụ thuộc tuyến tính: $\{\sin^2x,\ |\sin x|\sin x,\ \sin x\}$ trên $[-1,1]$ độc lập tuyến tính nhưng Wronskian bằng 0 (tiêu chuẩn Wronskian chỉ là điều kiện <b>đủ</b> cho độc lập).` }
        ]
      }
    ],

    /* ---------- DẠNG BÀI ---------- */
    methods: [
      { id: "d1", tag: "Ký số", title: "Đếm nghịch thế, tính ký số; dấu của một hạng tử trong định thức",
        when: R`Cho hoán vị $\sigma$; hỏi số nghịch thế, chẵn/lẻ; hoặc hỏi hạng tử $a_{i_11}a_{i_22}\cdots$ có mặt trong $\det A$ với dấu gì.`,
        steps: [R`Viết $\sigma$ dạng dòng $\sigma(1)\sigma(2)\cdots\sigma(n)$; với mỗi số, đếm các số <b>nhỏ hơn đứng sau nó</b> (mục 1.2).`, R`Cộng lại được số nghịch thế $N$; $\epsilon(\sigma)=(-1)^N$ (mục 1.3).`, R`Hạng tử $a_{\sigma(1)1}\cdots a_{\sigma(n)n}$ (chỉ số cột $1,\dots,n$ theo thứ tự) có dấu $\epsilon(\sigma)$ (mục 1.4); nếu hai thừa số cùng dòng hoặc cùng cột thì <b>không</b> phải hạng tử.`],
        example: { q: R`Tính ký số của $\sigma=3\,1\,4\,2$ và cho biết dấu của hạng tử $a_{31}a_{12}a_{43}a_{24}$ trong định thức cấp 4.`, a: R`Nghịch thế $(3,1),(3,2),(4,2)$: 3 nghịch thế ⇒ $\epsilon(\sigma)=-1$. Hạng tử ứng với $\sigma$ nên mang dấu $-$: $-a_{31}a_{12}a_{43}a_{24}$.` },
        related: ["x1"] },
      { id: "d2", tag: "Cấp 2, 3", title: "Tính định thức cấp 2, cấp 3 (định nghĩa, quy tắc Sarrus)",
        when: R`Định thức cỡ nhỏ với số cụ thể hoặc có tham số.`,
        steps: [R`Cấp 2: $ad-bc$.`, R`Cấp 3: Sarrus — tổng 3 tích đường chéo xuôi trừ 3 tích đường chéo ngược (ví dụ 1.5a).`, R`Kiểm tra lại bằng khai triển theo một dòng có số 0 (mục 3.2).`],
        example: { q: R`(Bài 1) Tính $\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}$.`, a: R`Xuôi: $(-1)\cdot1\cdot3+1\cdot0\cdot0+(-1)\cdot2\cdot1=-5$. Ngược: $(-1)\cdot1\cdot0+(-1)\cdot0\cdot1+1\cdot2\cdot3=6$. $\det=-5-6=-11$.` },
        related: ["e1"] },
      { id: "d3", tag: "Biến đổi cột", title: R`Định thức sau khi biến đổi cột/dòng: tính $\det B$ theo $\det A$`,
        when: R`Cho $\det A$; $B$ thu được từ $A$ bằng cách nhân cột, đổi chỗ cột, cộng tổ hợp các cột (Bài 2).`,
        steps: [R`Viết từng cột của $B$ theo các cột của $A$.`, R`Dùng (D1)(D2) tách tổng, đưa hệ số ra ngoài; (D3) đổi chỗ ⇒ đổi dấu (Định lý 2.2).`, R`Bỏ các định thức có hai cột trùng/tỉ lệ (Hệ quả 2).`],
        example: { q: R`$\det(a_1\ a_2\ a_3\ a_4)=3$. Tính $\det(2a_1-a_2,\ 2a_2-a_3,\ a_3,\ a_4)$ (Bài 2c).`, a: R`Cộng bội cột 3 vào cột 2: $\det(2a_1-a_2,2a_2,a_3,a_4)$; rồi cộng bội cột 2: $\det(2a_1,2a_2,a_3,a_4)=4\cdot3=12$.` },
        related: ["e2"] },
      { id: "d4", tag: "Tích – ngược", title: R`Định thức của tích, nghịch đảo, $\lambda A$; mệnh đề đúng/sai`,
        when: R`Biết $\det A$, $\det B$; tính $\det(\lambda A)$, $\det(AB^kA^{-1})$, $\det({}^tA)$…; xét các phát biểu tổng quát (Bài 3, 4, 5).`,
        steps: [R`$\det(AB)=\det A\det B$, $\det A^{-1}=\frac1{\det A}$ (mục 2.3), $\det{}^tA=\det A$ (mục 2.1).`, R`$\det(\lambda A)=\lambda^n\det A$ ($n$ = cấp) — mỗi cột góp một $\lambda$ (D2).`, R`Phát biểu sai: đưa phản ví dụ nhỏ ($A=B=I_2$, ma trận chéo…).`],
        example: { q: R`(Bài 3) $A,B\in Mat_K(4)$, $\det A=2$, $\det B=3$. Tính $\det3A$, $\det(AB^2A^{-1})$, $\det\big(2(AB)^{-1}\big)$.`, a: R`$3^4\cdot2=162$; $2\cdot3^2\cdot\frac12=9$; $2^4\cdot\frac1{6}=\frac83$.` },
        related: ["e3", "e4", "e5", "x8"] },
      { id: "d5", tag: "Bằng 0, chia hết", title: "Chứng minh định thức bằng 0 hoặc chia hết cho một số",
        when: R`Định thức có cấu trúc: các cột lập cấp số cộng, cấp số nhân, tỉ lệ; các dòng ghép thành số có tính chia hết (Bài 6, 9).`,
        steps: [R`Tìm quan hệ tuyến tính giữa các cột (dòng): $C_3-C_2=C_2-C_1$, cột tỉ lệ…`, R`Dùng biến đổi 3 (không đổi định thức) để tạo một cột tỉ lệ với cột khác hoặc một cột bằng 0 ⇒ $\det=0$ (Hệ quả 2, 3).`, R`Chia hết: cộng $10^4C_1+10^3C_2+\cdots$ vào cột cuối để cột cuối thành các số; đặt thừa số chung ra ngoài (D2) — định thức còn lại có hệ số nguyên.`],
        example: { q: R`(Bài 6) Chứng minh $\begin{vmatrix}a+1&a+4&a+7\\a+2&a+5&a+8\\a+3&a+6&a+9\end{vmatrix}=0$ với mọi $a$.`, a: R`$C_3-C_2=(3,3,3)$ và $C_2-C_1=(3,3,3)$. Biến đổi $C_3\to C_3-C_2$, $C_2\to C_2-C_1$ được hai cột cuối bằng nhau ⇒ $\det=0$.` },
        related: ["e6", "e9"] },
      { id: "d6", tag: "Tam giác hóa", title: "Tính định thức bằng biến đổi sơ cấp về dạng tam giác",
        when: R`Định thức cấp $\ge4$ với số cụ thể, hoặc cấp $n$ có cấu trúc (Bài 1, 8).`,
        steps: [R`Chọn trụ $\pm1$ (đổi chỗ dòng nếu cần, ghi dấu $-$).`, R`Cộng bội dòng trụ vào các dòng dưới để khử (không đổi định thức) — mục 3.1.`, R`Khi được tam giác: $\det=(-1)^p\times$ tích đường chéo.`],
        example: { q: R`(Bài 8) Tính $\begin{vmatrix}1&2&3&\cdots&n\\-1&0&3&\cdots&n\\-1&-2&0&\cdots&n\\\vdots&&&\ddots&\vdots\\-1&-2&-3&\cdots&0\end{vmatrix}$.`, a: R`Cộng dòng 1 vào mọi dòng $i\ge2$: dòng $i$ thành $(0,\dots,0,i,2(i+1),\dots,2n)$ — tam giác trên với đường chéo $1,2,\dots,n$ ⇒ $\det=n!$.` },
        related: ["e1", "e8"] },
      { id: "d7", tag: "Khai triển", title: "Khai triển theo dòng hoặc cột",
        when: R`Có dòng/cột chứa nhiều số 0, hoặc định thức có tham số mà ta muốn giữ dạng tích.`,
        steps: [R`Chọn dòng/cột nhiều số 0 nhất (có thể tạo thêm số 0 bằng biến đổi 3).`, R`Viết $\det A=\sum(-1)^{i+j}a_{ij}\det A_{ij}$, chỉ giữ các $a_{ij}\neq0$ (mục 3.2).`, R`Tính các định thức con (Sarrus hoặc khai triển tiếp).`],
        example: { q: R`(Bài 1) Tính $\begin{vmatrix}2&1&-1&2\\3&0&0&1\\2&1&2&0\\3&1&1&2\end{vmatrix}$.`, a: R`Khai triển dòng 2: $-3\begin{vmatrix}1&-1&2\\1&2&0\\1&1&2\end{vmatrix}+1\cdot\begin{vmatrix}2&1&-1\\2&1&2\\3&1&1\end{vmatrix}=-3\cdot4+3=-9$.` },
        related: ["e1"] },
      { id: "d8", tag: "Cấp n", title: "Định thức cấp $n$: tách tổng, truy hồi, Vandermonde",
        when: R`Định thức cấp $n$ tổng quát: đường chéo “$1+a_i$”, ba đường chéo, lũy thừa $x_i^k$ (Bài 7, 8, ví dụ 3.2b).`,
        steps: [R`<b>Cộng tất cả các cột vào một cột</b> (hoặc trừ một dòng cho các dòng) để có nhân tử chung / nhiều số 0.`, R`<b>Truy hồi:</b> khai triển theo dòng/cột đầu được $D_n$ theo $D_{n-1},D_{n-2}$ rồi giải.`, R`<b>Vandermonde:</b> $\prod_{i\lt j}(x_j-x_i)$ (mục 2.2).`],
        example: { q: R`(Bài 7) Tính định thức cấp $n$ có $1+a_i$ ở ô $(i,i)$, các ô khác của cột $j$ bằng $a_j$.`, a: R`Cộng mọi cột vào cột 1: cột 1 thành $(1+s,\dots,1+s)$, $s=a_1+\cdots+a_n$; đưa $1+s$ ra ngoài, rồi trừ dòng 1 cho các dòng: được tam giác đường chéo $1$ ⇒ $\det=1+a_1+\cdots+a_n$.` },
        related: ["e7", "e8", "x2", "x6"] },
      { id: "d9", tag: "Khối", title: R`Ma trận chia khối, công thức Laplace, định thức qua $A\,{}^tA$`,
        when: R`Ma trận dạng $\begin{pmatrix}A&O\\C&D\end{pmatrix}$; ma trận có cấu trúc trực giao $A\,{}^tA=cI$ (Bài 10, 11).`,
        steps: [R`Khối tam giác: $\det\begin{pmatrix}A&O\\C&D\end{pmatrix}=\det A\det D$ (Laplace mục 3.3, khai triển theo các dòng của khối $A$).`, R`Nếu tính được $A\,{}^tA=cI_n$ thì $(\det A)^2=c^n$ (mục 2.1, 2.3); xác định dấu bằng một giá trị đặc biệt.`, R`Cẩn thận: $\det\begin{pmatrix}A&B\\C&D\end{pmatrix}\neq\det A\det D-\det B\det C$ nói chung.`],
        example: { q: R`Tìm ví dụ ma trận khối cấp 4 với $\det M\neq\det A\det D-\det B\det C$ (Bài 11).`, a: R`$A=D=O_2$, $B=C=I_2$: $M=\begin{pmatrix}O&I\\I&O\end{pmatrix}$ là ma trận hoán vị $3\,4\,1\,2$ (4 nghịch thế) ⇒ $\det M=1$, còn $\det A\det D-\det B\det C=0-1=-1$.` },
        related: ["e10", "e11"] },
      { id: "d10", tag: "Ma trận ngược", title: "Ma trận ngược bằng ma trận phụ hợp",
        when: R`Tìm $A^{-1}$ của ma trận cấp 2, 3 (Bài 13), chứng minh tính chất của $A^{-1}$ (Bài 12).`,
        steps: [R`Tính $\det A$; nếu $=0$ thì không khả nghịch (Mệnh đề 4.1).`, R`Lập bảng $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$, <b>chuyển vị</b> được $\operatorname{adj}A$.`, R`$A^{-1}=\frac1{\det A}\operatorname{adj}A$; kiểm tra $AA^{-1}=I$.`],
        example: { q: R`(Bài 13) Tìm nghịch đảo của $\begin{pmatrix}1&1&2\\2&-1&3\\-1&4&0\end{pmatrix}$.`, a: R`$\det=-1$; $(\tilde a_{ij})=\begin{pmatrix}-12&-3&7\\8&2&-5\\5&1&-3\end{pmatrix}$ ⇒ $A^{-1}=-\operatorname{adj}A=\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$.` },
        related: ["e12", "e13", "lt1"] },
      { id: "d11", tag: "Tham số", title: "Ma trận chứa tham số: khi nào khả nghịch, tìm ma trận ngược",
        when: R`Ma trận có tham số $x$, $m$…; hỏi điều kiện khả nghịch và $A^{-1}$ (Bài 14).`,
        steps: [R`Tính $\det A$ dưới dạng đa thức theo tham số và phân tích thành nhân tử.`, R`Khả nghịch $\iff\det A\neq0$ (Mệnh đề 4.1) ⇒ loại các nghiệm.`, R`Với các giá trị còn lại: $A^{-1}=\frac1{\det A}\operatorname{adj}A$ (giữ tham số).`],
        example: { q: R`(Bài 14) Với $x$ nào thì $\begin{pmatrix}2&x\\x&2\end{pmatrix}$ khả nghịch? Tính ma trận ngược.`, a: R`$\det=4-x^2\neq0\iff x\neq\pm2$; khi đó $A^{-1}=\dfrac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}$.` },
        related: ["e14"] },
      { id: "d12", tag: "Cramer", title: "Giải hệ Cramer; tìm đa thức nội suy",
        when: R`Hệ vuông $n$ phương trình $n$ ẩn có $\det A\neq0$; tìm đa thức qua $n+1$ điểm (mục 4.2).`,
        steps: [R`Tính $\det A$; nếu $\neq0$ là hệ Cramer.`, R`Lập $A_i$ = $A$ thay cột $i$ bởi $b$, tính $\det A_i$.`, R`$x_i=\dfrac{\det A_i}{\det A}$; thử lại vào hệ.`],
        example: { q: R`Giải $\begin{cases}2x-y+z=3\\x+y+z=6\\x-y+2z=5\end{cases}$ bằng công thức Cramer.`, a: R`$\det A=5$, $\det A_1=5$, $\det A_2=10$, $\det A_3=15$ ⇒ $(x,y,z)=(1,2,3)$.` },
        related: ["x3"] },
      { id: "d13", tag: "Hạng", title: "Tính hạng (có tham số) bằng tử thức",
        when: R`Tìm hạng của ma trận, đặc biệt khi có tham số; kiểm tra hệ vector ĐLTT bằng định thức (mục 4.3).`,
        steps: [R`Tìm một tử thức cấp $r$ khác 0.`, R`Xét các tử thức cấp $r+1$ <b>bao quanh</b> nó; nếu tất cả bằng 0 ⇒ hạng $=r$, nếu có một cái khác 0 ⇒ tăng $r$.`, R`Có tham số: giải phương trình “định thức lớn nhất $=0$” rồi xét riêng từng nghiệm.`],
        example: { q: R`Tìm hạng của $A=\begin{pmatrix}1&2&3\\2&4&m\\1&1&1\end{pmatrix}$ theo $m$.`, a: R`$\det A=m-6$. $m\neq6$: hạng 3. $m=6$: $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$ ⇒ hạng 2.` },
        related: ["x4"] },
      { id: "d14", tag: "Hình học", title: "Hướng, diện tích, thể tích, ma trận Gram; Wronskian",
        when: R`Xét hai cơ sở cùng hướng; tính diện tích hình bình hành, thể tích hình hộp, hệ số co dãn; chứng minh hệ hàm ĐLTT (mục 4.4–4.6).`,
        steps: [R`Hướng: dấu của $\det$ ma trận chuyển cơ sở (hoặc $\det(u,v,w)$).`, R`Diện tích / thể tích: $\sqrt{\det{}^tAA}$, với $k=n$ là $|\det A|$; ảnh qua $T$: nhân $|\det T|$.`, R`Hệ hàm: tính $\det W(x)$; khác 0 tại một điểm ⇒ ĐLTT.`],
        example: { q: R`Tính diện tích hình bình hành tạo bởi $a_1=(3,1,0)$, $a_2=(1,3,2)$ (ví dụ tr. 78).`, a: R`$\,{}^tAA=\begin{pmatrix}10&6\\6&14\end{pmatrix}$, $\det=140-36=104$ ⇒ $\text{dt}=\sqrt{104}=2\sqrt{26}$.` },
        related: ["x5", "x7", "lt2"] }
    ],

    videos: [],

    /* ---------- VIDEO ÔN NHANH ---------- */
    quickVideos: [
      {
        id: "v1", title: "Định thức là gì? trong 6 phút", icon: "🔀",
        scenes: [
          { title: "Hoán vị và ký số", steps: [
            { html: R`<h3>Hoán vị $3\,1\,4\,2$</h3><div class="chips"><span class="chip c4">(3,1)</span><span class="chip c4">(3,2)</span><span class="chip c4">(4,2)</span></div><div class="callout">3 nghịch thế ⇒ lẻ ⇒ $\epsilon(\sigma)=-1$</div>`, say: "Chào em. Muốn hiểu định thức, trước hết phải biết hoán vị và ký số. Hoán vị ba, một, bốn, hai có ba nghịch thế, tức ba cặp mà số đứng trước lớn hơn số đứng sau: ba với một, ba với hai, bốn với hai. Số nghịch thế lẻ nên ký số bằng trừ một." },
            { html: R`<div data-widget="perm" data-p="2 3 1"></div>`, say: "Thêm một ví dụ: hoán vị hai, ba, một có hai nghịch thế là hai với một và ba với một, nên là hoán vị chẵn, ký số cộng một." }
          ]},
          { title: "Định nghĩa", steps: [
            { html: R`<div class="big">$\det A=\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)a_{\sigma(1)1}\cdots a_{\sigma(n)n}$</div><div class="callout">$n!$ hạng tử, mỗi hạng tử lấy đúng một phần tử ở mỗi dòng, mỗi cột.</div>`, say: "Định thức của ma trận vuông cấp n là tổng của n giai thừa hạng tử. Mỗi hạng tử là tích của n phần tử nằm ở các dòng khác nhau và các cột khác nhau, mang dấu bằng ký số của hoán vị tương ứng." },
            { html: R`<div class="two"><div class="box ex"><span class="lbl">Cấp 2</span>$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$</div><div class="box ex"><span class="lbl">Cấp 3</span>Sarrus: 3 chéo xuôi $-$ 3 chéo ngược</div></div>`, say: "Cấp hai: a d trừ b c. Cấp ba có sáu hạng tử, nhớ bằng quy tắc Sarrus: ba đường chéo xuôi mang dấu cộng, ba đường chéo ngược mang dấu trừ. Chú ý Sarrus chỉ dùng cho cấp ba." }
          ]},
          { title: "Tóm tắt", steps: [
            { html: R`<div class="callout">🧠 Nghịch thế → ký số → $n!$ hạng tử. Ma trận tam giác: $\det$ = tích đường chéo.</div>`, say: "Tóm tắt: đếm nghịch thế để biết ký số, định thức là tổng n giai thừa hạng tử có dấu. Đặc biệt, định thức của ma trận tam giác bằng tích các phần tử trên đường chéo. Hẹn em ở video tiếp theo." }
          ]}
        ]
      },
      {
        id: "v2", title: "Ba phép biến đổi và định thức trong 6 phút", icon: "⚖️",
        scenes: [
          { title: "Ba quy tắc", steps: [
            { html: R`<div class="two"><div class="box warn"><span class="lbl">Đổi chỗ</span>2 dòng (cột) ⇒ đổi dấu</div><div class="box ex"><span class="lbl">Nhân α</span>1 dòng ⇒ $\det$ nhân $\alpha$</div></div><div class="box ok"><span class="lbl">Cộng bội</span>dòng này vào dòng khác ⇒ không đổi</div>`, say: "Ba quy tắc vàng. Đổi chỗ hai dòng hay hai cột thì định thức đổi dấu. Nhân một dòng với alpha thì định thức nhân với alpha. Cộng vào một dòng bội của dòng khác thì định thức không đổi. Và vì định thức của chuyển vị bằng chính nó, mọi điều nói cho dòng cũng đúng cho cột." },
            { html: R`<div class="callout">Hai dòng tỉ lệ hoặc một dòng bằng 0 ⇒ $\det=0$. $\det(\lambda A)=\lambda^n\det A$.</div>`, say: "Hệ quả: ma trận có hai dòng tỉ lệ, hoặc có một dòng toàn số không, thì định thức bằng không. Và nhớ kỹ: nhân cả ma trận cấp n với lambda thì định thức nhân với lambda mũ n, vì mỗi dòng góp một lambda." }
          ]},
          { title: "Tích và ngược", steps: [
            { html: R`<div class="big">$\det(AB)=\det A\det B,\quad\det A^{-1}=\dfrac1{\det A}$</div><div class="box ex"><span class="lbl">Bài 3</span>$\det A=2$, $\det B=3$, cấp 4: $\det3A=162$, $\det(AB^2A^{-1})=9$.</div>`, say: "Định thức của tích bằng tích các định thức, định thức của ma trận ngược bằng nghịch đảo của định thức. Bài ba: định thức của ba A bằng ba mũ bốn nhân hai bằng một trăm sáu mươi hai; định thức của A B bình A nghịch đảo bằng hai nhân chín nhân một phần hai bằng chín." },
            { html: R`<div class="callout">🧠 Đổi chỗ đổi dấu · nhân α nhân α · cộng bội giữ nguyên · $\det$ của tích bằng tích.</div>`, say: "Tóm tắt: đổi chỗ thì đổi dấu, nhân alpha thì nhân alpha, cộng bội thì giữ nguyên, và định thức của tích bằng tích các định thức. Hẹn gặp lại em." }
          ]}
        ]
      },
      {
        id: "v3", title: "Tính định thức nhanh trong 7 phút", icon: "🪜",
        scenes: [
          { title: "Đưa về tam giác", steps: [
            { html: R`<div class="box"><span class="lbl">Mục 3.1</span>Đổi chỗ dòng (đếm $p$ lần) + cộng bội dòng ⇒ tam giác. $\det=(-1)^p\times$ tích đường chéo.</div><div data-widget="detgauss" data-m="3 5 7 2;1 2 3 4;-2 -3 3 2;1 3 5 4"></div>`, say: "Cách thứ nhất, nhanh nhất cho ma trận số: khử Gauss về tam giác trên. Chỉ dùng đổi chỗ dòng và cộng bội dòng. Đếm số lần đổi chỗ là p, thì định thức bằng trừ một mũ p nhân tích đường chéo. Em bấm nút để xem từng bước trên ví dụ của giáo trình." }
          ]},
          { title: "Khai triển", steps: [
            { html: R`<div class="big">$\det A=\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$</div><div class="callout">Dấu bàn cờ $\begin{smallmatrix}+&-&+\\-&+&-\\+&-&+\end{smallmatrix}$ — chọn dòng/cột nhiều số 0.</div>`, say: "Cách thứ hai: khai triển theo một dòng hay một cột. Mỗi phần tử nhân với định thức con bỏ đi dòng và cột của nó, kèm dấu theo bàn cờ: cộng ở góc trên trái rồi xen kẽ. Luôn chọn dòng hoặc cột có nhiều số không nhất." },
            { html: R`<div data-widget="laplace" data-m="1 2 3 4;12 0 0 5;11 0 0 6;10 9 8 7" data-c="2"></div>`, say: "Ví dụ của giáo trình: cột hai chỉ có hai phần tử khác không là hai và chín, nên chỉ còn hai định thức con cấp ba. Kết quả bằng trừ một trăm tám mươi bảy." }
          ]},
          { title: "Tóm tắt", steps: [
            { html: R`<div class="callout">🧠 Số cụ thể, cấp lớn: Gauss. Nhiều số 0 hoặc có tham số: khai triển. Kết hợp: tạo số 0 rồi khai triển.</div>`, say: "Tóm tắt: ma trận số cấp lớn thì khử Gauss; có nhiều số không hoặc có tham số thì khai triển; thường kết hợp cả hai: dùng biến đổi sơ cấp tạo số không rồi mới khai triển. Hẹn gặp lại em." }
          ]}
        ]
      },
      {
        id: "v4", title: "Ma trận ngược và Cramer trong 6 phút", icon: "🔁",
        scenes: [
          { title: "Phụ hợp", steps: [
            { html: R`<div class="big">$A^{-1}=\dfrac{1}{\det A}\operatorname{adj}A,\quad\operatorname{adj}A={}^t(\tilde a_{ij})$</div><div class="callout">$\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$. Khả nghịch ⇔ $\det A\neq0$.</div>`, say: "Ma trận vuông khả nghịch khi và chỉ khi định thức khác không. Khi đó ma trận ngược bằng một phần định thức nhân ma trận phụ hợp. Ma trận phụ hợp là chuyển vị của bảng các phần phụ đại số, mỗi phần phụ bằng dấu bàn cờ nhân định thức con." },
            { html: R`<div class="box ex"><span class="lbl">Cấp 2</span>$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$</div>`, say: "Với cấp hai: đổi chỗ hai phần tử trên đường chéo chính, đổi dấu hai phần tử trên đường chéo phụ, rồi chia cho a d trừ b c." }
          ]},
          { title: "Cramer", steps: [
            { html: R`<div class="big">$x_i=\dfrac{\det A_i}{\det A}$</div><div class="callout">$A_i$: thay cột $i$ của $A$ bởi cột vế phải $b$. Chỉ dùng khi $\det A\neq0$.</div>`, say: "Công thức Cramer: với hệ vuông có định thức khác không, ẩn thứ i bằng định thức của ma trận thay cột i bởi cột vế phải, chia cho định thức chính. Lưu ý giáo trình in ngược phân số này, em nhớ tử số là định thức A i." },
            { html: R`<div class="callout">🧠 $\det\neq0$ ⇔ khả nghịch ⇔ hệ Cramer có nghiệm duy nhất. Nội suy: Vandermonde $\neq0$ ⇒ đa thức duy nhất.</div>`, say: "Tóm tắt: định thức khác không tương đương ma trận khả nghịch, tương đương hệ có nghiệm duy nhất. Áp dụng: qua n cộng một điểm có hoành độ khác nhau luôn có đúng một đa thức bậc không quá n. Hẹn gặp lại em." }
          ]}
        ]
      },
      {
        id: "v5", title: "Định thức và thể tích trong 5 phút", icon: "📐",
        scenes: [
          { title: "Dấu và độ lớn", steps: [
            { html: R`<div data-widget="detarea" data-a="3 1" data-b="1 2"></div><div class="callout">Dấu = hướng · độ lớn = diện tích</div>`, say: "Định thức của hai vectơ trong mặt phẳng là diện tích có hướng của hình bình hành chúng tạo ra. Với a một bằng ba, một và a hai bằng một, hai: định thức bằng năm, dương, nên hai vectơ theo thứ tự đó quay ngược chiều kim đồng hồ, cùng hướng chính tắc." },
            { html: R`<div class="box thm"><span class="lbl">4.5</span>$V(T(P))=|\det A|\,V(P)$; Gram: $V=\sqrt{\det{}^tAA}$</div>`, say: "Phép biến đổi tuyến tính với ma trận A nhân mọi thể tích với trị tuyệt đối định thức của A. Khi số vectơ ít hơn số chiều, thể tích được tính bằng căn bậc hai định thức ma trận Gram, ma trận các tích vô hướng." }
          ]},
          { title: "Wronskian", steps: [
            { html: R`<div class="box def"><span class="lbl">4.6</span>$\det W(f_0,\dots,f_n)(x_0)\neq0$ ⇒ hệ hàm ĐLTT. Ví dụ $\{x,\sin x,\cos x\}$: $\det W=-x$.</div>`, say: "Cuối cùng là Wronskian: ma trận gồm các hàm và đạo hàm của chúng. Nếu định thức Wronskian khác không tại một điểm thì hệ hàm độc lập tuyến tính. Chiều ngược lại không đúng. Hẹn gặp lại em." }
          ]}
        ]
      }
    ],

    /* ---------- FLASHCARD ---------- */
    flashcards: [
      { f: R`Số phần tử của $\mathcal S_n$`, b: R`$n!$` },
      { f: R`Nghịch thế của hoán vị $\sigma$`, b: R`Cặp $(\sigma(i),\sigma(j))$ với $i\lt j$ và $\sigma(i)>\sigma(j)$ (số trước lớn hơn số sau).` },
      { f: R`Ký số $\epsilon(\sigma)$`, b: R`$(-1)^{\text{số nghịch thế}}$; $+1$: hoán vị chẵn, $-1$: hoán vị lẻ.` },
      { f: R`Ký số của một chuyển vị`, b: R`$-1$ (đổi chỗ $p\lt q$ tạo $2(q-p)-1$ nghịch thế).` },
      { f: R`$\epsilon(\sigma\circ\sigma')=?$`, b: R`$\epsilon(\sigma)\epsilon(\sigma')$; và $\epsilon(\sigma^{-1})=\epsilon(\sigma)$.` },
      { f: R`Định nghĩa $\det A$`, b: R`$\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)a_{\sigma(1)1}\cdots a_{\sigma(n)n}$ — $n!$ hạng tử.` },
      { f: R`Quy tắc Sarrus`, b: R`Cấp 3: $a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}$.` },
      { f: R`Định thức ma trận tam giác`, b: R`Tích các phần tử trên đường chéo.` },
      { f: R`$\det{}^tA=?$`, b: R`$\det A$ (mục 2.1) — tính chất của cột cũng đúng cho dòng.` },
      { f: R`(D1)(D2)`, b: R`Tuyến tính theo từng cột: $\det(\dots,a_j+b_j,\dots)=\det(\dots,a_j,\dots)+\det(\dots,b_j,\dots)$, $\det(\dots,\alpha a_j,\dots)=\alpha\det(\dots)$.` },
      { f: R`(D3), (D4)`, b: R`(D3) đổi chỗ hai cột ⇒ đổi dấu; (D4) $\det(e_1,\dots,e_n)=1$.` },
      { f: R`Khi nào $\det A=0$ ngay?`, b: R`Có hai cột (dòng) tỉ lệ, hoặc một cột (dòng) bằng 0; tổng quát: các cột phụ thuộc tuyến tính.` },
      { f: R`Ba biến đổi sơ cấp và định thức`, b: R`Đổi chỗ: $-\det$; nhân $\alpha$: $\alpha\det$; cộng bội dòng khác: không đổi.` },
      { f: R`$\det(\lambda A)$ với $A$ cấp $n$`, b: R`$\lambda^n\det A$.` },
      { f: R`$\det(AB)$, $\det(A^{-1})$`, b: R`$\det A\det B$; $(\det A)^{-1}$.` },
      { f: R`$\det(P^{-1}AP)$`, b: R`$\det A$ — định thức không phụ thuộc cơ sở.` },
      { f: R`Định thức Vandermonde $V(x_0,\dots,x_n)$`, b: R`$\prod_{0\le i\lt j\le n}(x_j-x_i)$; $\neq0\iff$ các $x_i$ đôi một khác nhau.` },
      { f: R`Thuật toán 3.1`, b: R`Đưa về tam giác bằng đổi chỗ dòng ($p$ lần) và cộng bội dòng: $\det=(-1)^p\prod b_{ii}$.` },
      { f: R`Khai triển theo dòng $i$`, b: R`$\det A=\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$, $A_{ij}$ bỏ dòng $i$ cột $j$.` },
      { f: R`Dấu của ô $(i,j)$ khi khai triển`, b: R`$(-1)^{i+j}$: bàn cờ, ô $(1,1)$ dấu $+$.` },
      { f: R`$\det\begin{pmatrix}A&O\\C&D\end{pmatrix}$`, b: R`$\det A\cdot\det D$ ($A,D$ vuông) — công thức Laplace.` },
      { f: R`Phần phụ đại số $\tilde a_{ij}$`, b: R`$(-1)^{i+j}\det A_{ij}$.` },
      { f: R`Ma trận phụ hợp`, b: R`$\operatorname{adj}A={}^t(\tilde a_{ij})$; $A\operatorname{adj}A=\operatorname{adj}A\,A=(\det A)I$.` },
      { f: R`Công thức ma trận ngược`, b: R`$A^{-1}=\dfrac1{\det A}\operatorname{adj}A$, khi $\det A\neq0$.` },
      { f: R`Nghịch đảo ma trận $2\times2$`, b: R`$\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.` },
      { f: R`Công thức Cramer`, b: R`$x_i=\dfrac{\det A_i}{\det A}$, $A_i$ thay cột $i$ bởi $b$; cần $\det A\neq0$.` },
      { f: R`Đa thức nội suy`, b: R`$n+1$ điểm có hoành độ khác nhau ⇒ duy nhất $P$, $\deg P\le n$. Lagrange: $P=\sum y_i\prod_{k\ne i}\frac{x-x_k}{x_i-x_k}$.` },
      { f: R`Hạng qua tử thức`, b: R`$\operatorname{rank}A$ = cấp lớn nhất của tử thức khác 0.` },
      { f: R`Hai cơ sở cùng hướng`, b: R`$\det$ ma trận chuyển cơ sở $>0$.` },
      { f: R`Thể tích khối hộp tạo bởi $a_1,a_2,a_3\in\mathbb R^3$`, b: R`$|\det(a_1,a_2,a_3)|$.` },
      { f: R`Ma trận Gram và thể tích $k$ chiều`, b: R`$G={}^tAA=(\langle a_i,a_j\rangle)$; $V_k=\sqrt{\det G}$.` },
      { f: R`Hệ số co dãn thể tích của $T(x)=Ax$`, b: R`$|\det A|$: $V(T(P))=|\det A|V(P)$.` },
      { f: R`Wronskian và độc lập tuyến tính`, b: R`$\det W(x_0)\neq0$ tại một điểm ⇒ hệ hàm ĐLTT (chiều ngược lại sai).` }
    ],

    /* ---------- GHÉP CẶP ---------- */
    match: [
      [R`$|\mathcal S_4|$`, R`$24$`],
      [R`$\epsilon(3\,1\,4\,2)$`, R`$-1$`],
      [R`$\begin{vmatrix}a&b\\c&d\end{vmatrix}$`, R`$ad-bc$`],
      [R`Đổi chỗ hai dòng`, R`định thức đổi dấu`],
      [R`Cộng bội một dòng vào dòng khác`, R`định thức không đổi`],
      [R`$\det(\lambda A)$, $A$ cấp $n$`, R`$\lambda^n\det A$`],
      [R`$\det(AB)$`, R`$\det A\det B$`],
      [R`$\det{}^tA$`, R`$\det A$`],
      [R`$V(x,y,z)$`, R`$(y-x)(z-x)(z-y)$`],
      [R`$\tilde a_{ij}$`, R`$(-1)^{i+j}\det A_{ij}$`],
      [R`$A^{-1}$`, R`$\frac1{\det A}\operatorname{adj}A$`],
      [R`$x_i$ trong hệ Cramer`, R`$\det A_i/\det A$`],
      [R`Thể tích khối hộp`, R`$|\det(a_1,a_2,a_3)|$`],
      [R`$\det\begin{pmatrix}A&O\\C&D\end{pmatrix}$`, R`$\det A\det D$`]
    ]
  };
})();
