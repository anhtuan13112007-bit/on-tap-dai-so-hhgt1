/* =========================================================
   CHƯƠNG 4 — ÁNH XẠ TUYẾN TÍNH  (nội dung lý thuyết, dạng bài, video ôn nhanh)
   Nguồn: Giáo trình Đại số và Hình học giải tích 1 — Tạ Lê Lợi (ĐH Đà Lạt), trang 53–63
   ========================================================= */
(function () {
  const R = String.raw;
  window.DSTT = window.DSTT || { chapters: {} };

  window.DSTT.chapters[4] = {
    id: 4,
    code: "C4",
    title: "Ánh xạ tuyến tính",
    subtitle: "Ánh xạ tuyến tính · Ker – Im – Định lý số chiều · Ma trận biểu diễn · Hạng · Không gian đối ngẫu",
    color: "#f472b6",
    sourcePdf: "Chương 4.pdf",
    lecturePdf: "bai-giang/chuong4.pdf",
    /* Các mục nhỏ của giáo trình → mục lý thuyết (t) + video bài giảng (v) */
    sections: {
      "1.1": { title: "Định nghĩa ánh xạ tuyến tính, tính chất", t: "t1", v: "bg1" },
      "1.2": { title: "Ví dụ: L_A, phép biến đổi hình học, đạo hàm – tích phân", t: "t2", v: "bg1" },
      "1.3": { title: "Im – Ker – hạng, định lý số chiều", t: "t3", v: "bg1" },
      "1.4": { title: "Áp dụng vào hệ phương trình tuyến tính", t: "t4", v: "bg1" },
      "1.5": { title: "Đẳng cấu tuyến tính", t: "t5", v: "bg1" },
      "2.1": { title: "Ánh xạ tuyến tính xác định bởi giá trị trên cơ sở", t: "t6", v: "bg2" },
      "2.2": { title: "Ma trận biểu diễn ánh xạ tuyến tính", t: "t7", v: "bg2" },
      "2.3": { title: "Quan hệ giữa ánh xạ tuyến tính và ma trận", t: "t8", v: "bg2" },
      "2.4": { title: "Hạng của ma trận, hệ vector, ánh xạ", t: "t9", v: "bg2" },
      "3.1": { title: "Không gian đối ngẫu, phiếm hàm tuyến tính", t: "t10", v: "bg3" },
      "3.2": { title: "Cơ sở đối ngẫu", t: "t10", v: "bg3" },
      "3.3": { title: "Ánh xạ liên hợp", t: "t10", v: "bg3" },
      "3.4": { title: "Ma trận của ánh xạ liên hợp", t: "t10", v: "bg3" }
    },
    goals: [
      R`Hiểu định nghĩa <b>ánh xạ tuyến tính</b> (L1), (L2) hay gọn là $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$; biết kiểm tra và đưa <b>phản ví dụ</b> (tịnh tiến, $xy$, $\sin x$ …).`,
      R`Tìm <b>Im f</b>, <b>Ker f</b>, <b>rank f</b> bằng thuật toán Gauss; dùng <b>định lý số chiều</b> $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$ để xét đơn ánh, toàn ánh, đẳng cấu.`,
      R`Áp dụng vào hệ phương trình: định lý <b>Kronecker–Capelli</b>, cấu trúc tập nghiệm $S_b=x_0+S_0$ là một phẳng $(n-\operatorname{rank}A)$ chiều.`,
      R`Xác định ánh xạ tuyến tính từ giá trị trên một cơ sở; lập <b>ma trận biểu diễn</b> $M_{\mathcal B}^{\mathcal B'}(f)$ bằng sơ đồ Gauss–Jordan $(f_1\cdots f_m\mid f(e_1)\cdots f(e_n))\to(I_m\mid M)$; đổi cơ sở $P^{-1}AP$.`,
      R`Nắm tương ứng <b>ánh xạ ↔ ma trận</b> (tổng ↔ tổng, hợp ↔ tích), hạng của ma trận / hệ vector / ánh xạ, và <b>không gian đối ngẫu</b>: cơ sở đối ngẫu, ánh xạ liên hợp có ma trận là ma trận chuyển vị.`
    ],

    /* ---------- BẢN ĐỒ TƯ DUY ---------- */
    mindmap: {
      center: "Chương IV",
      branches: [
        { name: "Ánh xạ tuyến tính", t: "t1", color: "#f472b6", items: ["f(x+y) = f(x)+f(y)", "f(αx) = αf(x)", "f(O) = O", "L_A(x) = Ax", "đạo hàm, tích phân"] },
        { name: "Ker – Im", t: "t3", color: "#22d3ee", items: ["Ker f = f⁻¹(O)", "Im f = L(cột của A)", "rank f = dim Im f", "dim Im + dim Ker = dim V", "Ker = 0 ⇔ đơn ánh"] },
        { name: "Hệ phương trình", t: "t4", color: "#a78bfa", items: ["Kronecker–Capelli", "rank A = rank(A b)", "S_b = x₀ + S₀", "(n − rank A)-phẳng"] },
        { name: "Ma trận biểu diễn", t: "t7", color: "#34d399", items: ["cột j = f(eⱼ)_B'", "y_B' = M x_B", "(B'|f(B)) → (I|M)", "hợp ↔ tích", "P⁻¹AP"] },
        { name: "Đối ngẫu", t: "t10", color: "#fbbf24", items: ["V* = L(V, K)", "eᵢ*(eⱼ) = δᵢⱼ", "dim V* = dim V", "ᵗf(u) = u∘f", "ma trận ᵗA"] }
      ]
    },

    /* ---------- PHÒNG THÍ NGHIỆM ---------- */
    lab: [
      { icon: "🪞", title: "Phép biến đổi hình học trong mặt phẳng", desc: R`Chọn phép đối xứng, quay, vị tự, chiếu, trượt… và xem <b>hình vuông đơn vị</b> cùng chữ <b>F</b> biến thành gì. Cột 1, cột 2 của ma trận chuẩn chính là $f(e_1)$, $f(e_2)$ (mục 1.2c, 2.2; Bài 1, 2, 9). Dấu của $\det$ cho biết hình có bị lật không.`, widget: "geomap" },
      { icon: "🎯", title: "Xác định ánh xạ từ giá trị trên một cơ sở", desc: R`Nhập cơ sở $v_1,\dots,v_n$ và ảnh $f(v_i)$: công cụ khử Gauss–Jordan $(v_i\mid f(v_i))\to(I\mid{}^tA)$ để ra $f(e_j)$, ma trận chuẩn $A$ và công thức $f(x,y,z)$ (mục 2.1; Bài 7, 12).`, widget: "fromBasis" },
      { icon: "🕳️", title: "Ker – Im – hạng & định lý số chiều", desc: R`Nhập ma trận $A$ của $f:K^n\to K^m$: khử Gauss từng bước, cơ sở của $\operatorname{Ker}f$ và $\operatorname{Im}f$, kiểm chứng $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=n$, kết luận đơn ánh / toàn ánh / đẳng cấu (mục 1.3; Bài 11, 12, 15).`, widget: "kerim" },
      { icon: "🧮", title: "Ma trận biểu diễn trong cặp cơ sở", desc: R`Sơ đồ mục 2.2: $(f_1\cdots f_m\mid f(e_1)\cdots f(e_n))\xrightarrow{\text{Gauss–Jordan}}(I_m\mid M_{\mathcal B}^{\mathcal B'})$. Có chế độ <b>đa thức</b>: nhập $f(1),f(X),\dots$ để ra ma trận trong cơ sở chính tắc (Bài 8, 10, 15, 16, ví dụ 2.2d, 2.2f).`, widget: "linmap" },
      { icon: "🔄", title: "Đổi cơ sở: $P^{-1}AP$", desc: R`Cho tự đồng cấu $f$ với ma trận chuẩn $A$ và cơ sở mới $\mathcal C$: tính $P$, $P^{-1}$, $AP$ và $M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$ (hệ quả của công thức hợp mục 2.3). Thấy được khi nào ma trận mới là <b>ma trận chéo</b>.`, widget: "chbase" },
      { icon: "🪪", title: "Cơ sở đối ngẫu", desc: R`Nhập cơ sở $\mathcal B$ của $K^n$: các phiếm hàm $e_i^*$ là <b>các dòng của $P^{-1}$</b>. Viết một phiếm hàm $\varphi$ bất kỳ theo $\mathcal B^*$: $\varphi=\sum\varphi(e_i)e_i^*$ (mục 3.2).`, widget: "dualbasis" }
    ],

    /* ---------- LÝ THUYẾT TÓM TẮT ---------- */
    theory: [
      {
        id: "t1", icon: "🧭", title: "Ánh xạ tuyến tính — định nghĩa và tính chất",
        blocks: [
          { type: "def", title: "1.1 Định nghĩa", html: R`Cho $V,V'$ là các không gian vector trên cùng trường $K$. Ánh xạ $f:V\to V'$ gọi là <b>$K$-tuyến tính</b> nếu với mọi $x,y\in V$, $\alpha\in K$:
            $$\text{(L1)}\ \ f(x+y)=f(x)+f(y),\qquad \text{(L2)}\ \ f(\alpha x)=\alpha f(x).$$
            <b>Nhận xét:</b> (L1)(L2) tương đương với (L): $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$ với mọi $x,y\in V$, $\alpha,\beta\in K$.` },
          { type: "note", title: "Thuật ngữ", html: R`Ánh xạ tuyến tính còn gọi là <b>đồng cấu tuyến tính</b> hay <b>toán tử tuyến tính</b>. Nếu $V=V'$: <b>tự đồng cấu</b>. Nếu $V'=K$: <b>phiếm hàm tuyến tính</b> (dạng tuyến tính). Ký hiệu $L_K(V,V')$ là tập mọi ánh xạ tuyến tính $V\to V'$, $L_K(V)=L_K(V,V)$.` },
          { type: "thm", title: "Tính chất", html: R`Với $f\in L_K(V,V')$:
            $$f(O)=O,\qquad f\Big(\sum_{i=1}^n\alpha_iv_i\Big)=\sum_{i=1}^n\alpha_if(v_i)\quad(v_i\in V,\ \alpha_i\in K).$$
            <i>Vì sao $f(O)=O$:</i> $f(O)=f(0\cdot O)\overset{(L2)}=0\cdot f(O)=O$.` },
          { type: "tip", title: "Mẹo nhớ: “tuyến tính = giữ nguyên tổ hợp tuyến tính”", html: R`Ánh xạ tuyến tính là ánh xạ <b>đi xuyên qua</b> mọi tổ hợp tuyến tính: “ảnh của tổ hợp = tổ hợp của các ảnh”. Ở $K^n\to K^m$, ánh xạ tuyến tính là ánh xạ mà mỗi tọa độ của ảnh là một <b>biểu thức bậc nhất, không có hằng số tự do</b> theo $x_1,\dots,x_n$, ví dụ $(x-y+2z,\ 3x+z)$.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>Kiểm tra nhanh $f(O)=O$ trước: phép <b>tịnh tiến</b> $f(x)=x+a$ ($a\neq O$) có $f(O)=a\neq O$ ⇒ <b>không</b> tuyến tính, dù ở lớp 11 nó là “phép dời hình”.</li><li>$f(O)=O$ <b>chưa đủ</b>: $f(x,y)=xy$, $g(x,y)=\sin x$ đều có $f(0,0)=0$ nhưng không tuyến tính ($f(2(1,1))=4\neq2f(1,1)=2$).</li><li>Hàm số bậc nhất $y=ax+b$ ở THPT chỉ tuyến tính (theo nghĩa đại số) khi $b=0$.</li></ul>` }
        ]
      },
      {
        id: "t2", icon: "🪞", title: "Các ví dụ quan trọng: $L_A$, phép biến đổi hình học, đạo hàm",
        blocks: [
          { type: "ex", title: "1.2 Ví dụ (giáo trình)", html: R`<ul><li>a) Ánh xạ không $O_V$, ánh xạ đồng nhất $\mathrm{id}_V$.</li><li>b) <b>Ánh xạ sinh bởi ma trận</b> $A\in Mat_K(m,n)$: $L_A:K^n\to K^m$, $L_A(x)=Ax$ (tuyến tính do tính chất phân phối của phép nhân ma trận). Mục 2.2 chứng minh <b>mọi</b> ánh xạ tuyến tính $K^n\to K^m$ đều có dạng này.</li><li>d) Đạo hàm, tích phân là các ánh xạ tuyến tính.</li><li>e) Ánh xạ không tuyến tính gọi là <b>phi tuyến</b>: đa thức bậc $\ge2$, $\sin$, $\cos$, $\exp$, $\log$…</li></ul>` },
          { type: "formula", title: "c) Phép biến đổi hình học trong $\mathbb R^2$ (ma trận chuẩn)", html: R`$$\underbrace{\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}}_{\text{co dãn trục}}\quad\underbrace{\begin{pmatrix}1&0\\0&-1\end{pmatrix}}_{\text{đối xứng qua }Ox_1}\quad\underbrace{\begin{pmatrix}-1&0\\0&1\end{pmatrix}}_{\text{đối xứng qua }Ox_2}\quad\underbrace{\begin{pmatrix}-1&0\\0&-1\end{pmatrix}}_{\text{đối xứng tâm }O}$$
            $$\underbrace{\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}}_{\text{quay góc }\varphi}\qquad\underbrace{\begin{pmatrix}1&0\\0&0\end{pmatrix}}_{\text{chiếu lên }Ox_1}$$` },
          { type: "formula", title: "Đối xứng qua đường thẳng (bài tập tr. 54, Bài 9)", html: R`Đối xứng qua đường thẳng $ax_1+bx_2=0$ (pháp tuyến $n=(a,b)$): $f(x)=x-2\dfrac{n\cdot x}{n\cdot n}\,n$, ma trận
            $$\frac1{a^2+b^2}\begin{pmatrix}b^2-a^2&-2ab\\-2ab&a^2-b^2\end{pmatrix}=\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$$
            với $\theta$ là góc của đường thẳng với $Ox$. Ví dụ $y=\sqrt3x$ ($\theta=60^\circ$): $\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\\frac{\sqrt3}2&\frac12\end{pmatrix}$.` },
          { type: "ex", title: "Đạo hàm và tích phân (Bài 4, 5)", html: R`$D:C^1[a,b]\to C[a,b]$, $D(f)=f'$; $D:K_n[X]\to K_{n-1}[X]$; $I:C[a,b]\to\mathbb R$, $I(f)=\int_a^bf(x)\,dx$; $J:C[a,b]\to C^1[a,b]$, $J(f)(x)=\int_a^xf(t)\,dt$. Toán tử vi phân $L(f)=a_0f+a_1f'+\cdots+a_nf^{(n)}$ cũng tuyến tính.` },
          { type: "tip", title: "Mẹo nhớ: “cột = ảnh của vector đơn vị”", html: R`Muốn viết ma trận của một phép biến đổi hình học, <b>không cần nhớ công thức</b>: chỉ cần hỏi “$e_1=(1,0)$ đi đâu? $e_2=(0,1)$ đi đâu?” rồi xếp hai ảnh đó làm <b>hai cột</b>. Ví dụ quay $90^\circ$: $e_1\mapsto(0,1)$, $e_2\mapsto(-1,0)$ ⇒ $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>Phép vị tự <b>tâm khác gốc</b>, phép quay <b>tâm khác gốc</b> không tuyến tính (gốc không đứng yên). Giáo trình chỉ xét phép biến đổi giữ gốc $O$.</li><li>Đối xứng qua $y=x$ là $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ (đổi chỗ $x,y$), đừng nhầm với quay $90^\circ$.</li></ul>` }
        ]
      },
      {
        id: "t3", icon: "🕳️", title: "Ảnh, nhân, hạng — Định lý số chiều",
        blocks: [
          { type: "def", title: "1.3 Định nghĩa", html: R`Cho $f\in L_K(V,V')$.
            $$\operatorname{Im}f=f(V)=\{f(x):x\in V\}\ (\text{ảnh}),\qquad \operatorname{Ker}f=f^{-1}(O)=\{x\in V:f(x)=O\}\ (\text{nhân}).$$
            $\operatorname{rank}f=\dim\operatorname{Im}f$ gọi là <b>hạng</b> của $f$; $\dim\operatorname{Ker}f$ gọi là <b>số khuyết</b> của $f$.` },
          { type: "thm", title: "Mệnh đề", html: R`(1) Nếu $W\subset V$ là không gian con thì $f(W)$ là không gian con; nếu $W'\subset V'$ là không gian con thì $f^{-1}(W')$ là không gian con. Do đó $\operatorname{Im}f\subset V'$, $\operatorname{Ker}f\subset V$ là các không gian con.<br>(2) $\operatorname{Ker}f=\{O\}\iff f$ <b>đơn ánh</b>; $\operatorname{Im}f=V'\iff f$ <b>toàn ánh</b>.` },
          { type: "formula", title: "Với $f=L_A$, $A=(a_1\cdots a_n)$ (các cột)", html: R`$$L_A(x)=Ax=x_1a_1+\cdots+x_na_n,\qquad \operatorname{Im}L_A=L(a_1,\dots,a_n),\qquad \operatorname{Ker}L_A=\{x:Ax=0\}.$$` },
          { type: "ex", title: "Ví dụ (giáo trình, tr. 55)", html: R`$f:\mathbb R^4\to\mathbb R^3$, $f(x,y,z,t)=(x-y+z+t,\ x+2z-t,\ x+y+3z-3t)$, $A=\begin{pmatrix}1&-1&1&1\\1&0&2&-1\\1&1&3&-3\end{pmatrix}$.<br><b>Im f:</b> khử Gauss các dòng của $\,{}^tA$ ⇒ cơ sở $(1,1,1)$, $(0,1,2)$, $\operatorname{rank}f=2$.<br><b>Ker f:</b> khử Gauss $A$ ⇒ $y=-z+2t$, $x=-2z+t$ ⇒ cơ sở $(-2,-1,1,0)$, $(1,2,0,1)$, $\dim\operatorname{Ker}f=2$. Kiểm tra: $2+2=4=\dim\mathbb R^4$ ✔.` },
          { type: "thm", title: "Định lý (số chiều)", html: R`Nếu $V$ hữu hạn chiều thì
            $$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V.$$
            <i>Ý chứng minh:</i> lấy cơ sở $e_1,\dots,e_p$ của $\operatorname{Ker}f$, bổ sung thành cơ sở $e_1,\dots,e_n$ của $V$; khi đó $f(e_{p+1}),\dots,f(e_n)$ là cơ sở của $\operatorname{Im}f$ (sinh: $f(x)=\sum_{i>p}x_if(e_i)$ vì $f(e_i)=O$ với $i\le p$; ĐLTT: $\sum_{i>p}x_if(e_i)=O\Rightarrow\sum_{i>p}x_ie_i\in\operatorname{Ker}f=L(e_1,\dots,e_p)\Rightarrow x_i=0$).` },
          { type: "thm", title: "Hệ quả", html: R`<b>Hệ quả 1.</b> Nếu $\dim V=\dim V'$ (hữu hạn) thì: $f$ đơn ánh $\iff f$ toàn ánh $\iff f$ song ánh $\iff\operatorname{Ker}f=\{O\}$.<br><b>Hệ quả 2 (định lý về đồng cấu).</b> $\bar f:V/\operatorname{Ker}f\to\operatorname{Im}f$, $\bar f([x])=f(x)$ là song ánh tuyến tính.` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 55)", html: R`Trong ví dụ trên, ma trận $\,{}^tA$ in dòng thứ tư là $(1,-1,3)$; đúng là $(1,-1,-3)$ (cột thứ tư của $A$) — bước sau in $(0,-2,-4)$ khớp với $-3$. Ở phần tìm Ker, ma trận sau bước một in phần tử cuối dòng một là $-1$; đúng là $1$ (dòng một không đổi). Kết quả cuối của giáo trình đúng (đã kiểm tra bằng SymPy).` },
          { type: "tip", title: "Mẹo nhớ: “bảo toàn số chiều”", html: R`$\dim V$ chiều đi vào thì: một phần bị “bóp” về $O$ (Ker), phần còn lại “sống sót” thành ảnh (Im) — <b>không chiều nào mất đi</b>. Với ma trận $A$ cỡ $m\times n$: $\operatorname{rank}A$ + (số ẩn tự do của $Ax=0$) $=n$ = <b>số cột</b>.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>$\operatorname{Im}L_A$ sinh bởi <b>các cột</b> của $A$, còn $\operatorname{Ker}L_A$ là nghiệm của $Ax=0$ — đừng lẫn. Cơ sở của Im: lấy <b>các cột của $A$ ban đầu</b> ứng với cột có trụ (hoặc các dòng khác 0 sau khi khử Gauss $\,{}^tA$), không lấy cột của ma trận bậc thang.</li><li>Định lý số chiều dùng $\dim V$ (không gian <b>nguồn</b>), không phải $\dim V'$.</li></ul>` }
        ]
      },
      {
        id: "t4", icon: "🧩", title: "Áp dụng vào hệ phương trình tuyến tính",
        blocks: [
          { type: "thm", title: "1.4 Định lý Kronecker–Capelli", html: R`Hệ $Ax=b$ ($A\in Mat_K(m,n)$) <b>tương thích</b> (có nghiệm) khi và chỉ khi $$\operatorname{rank}A=\operatorname{rank}(A\ b).$$
            <i>Vì sao:</i> $Ax=x_1a_1+\cdots+x_na_n=b$ có nghiệm $\iff b\in L(a_1,\dots,a_n)\iff L(a_1,\dots,a_n)=L(a_1,\dots,a_n,b)\iff$ hai hạng bằng nhau.` },
          { type: "formula", title: "Biện luận", html: R`$$\begin{array}{lcl}\operatorname{rank}A\lt\operatorname{rank}(A\ b)&\iff&\text{vô nghiệm}\\ \operatorname{rank}A=\operatorname{rank}(A\ b)=n&\iff&\text{nghiệm duy nhất}\\ \operatorname{rank}A=\operatorname{rank}(A\ b)\lt n&\iff&\text{vô số nghiệm, bậc tự do }n-\operatorname{rank}A\end{array}$$` },
          { type: "thm", title: "Cấu trúc tập nghiệm", html: R`(i) $S_0=\{x:Ax=0\}=\operatorname{Ker}L_A$ là không gian vector $(n-\operatorname{rank}A)$ chiều.<br>(ii) Nếu $x_0$ là một <b>nghiệm riêng</b> ($Ax_0=b$) thì $$S_b=x_0+S_0=\{x_0+x':\ Ax'=0\}$$ là một <b>phẳng</b> $(n-\operatorname{rank}A)$ chiều, song song với $S_0$. (Vì $Ax=b\iff A(x-x_0)=0$.)` },
          { type: "def", title: "Biểu diễn hình học", html: R`Tập nghiệm của một phương trình $a_1x_1+\cdots+a_nx_n=b$ (các $a_j$ không đồng thời bằng 0) là một <b>siêu phẳng</b> của $K^n$, song song với không gian con $(n-1)$ chiều $a_1x_1+\cdots+a_nx_n=0$. Tập nghiệm của hệ $m$ phương trình là <b>giao của $m$ siêu phẳng</b>. 1-phẳng là đường thẳng, 2-phẳng là mặt phẳng.` },
          { type: "ex", title: "Ví dụ", html: R`$\begin{cases}x_1+x_2+x_3=3\\x_1-x_2+3x_3=1\end{cases}$: $\operatorname{rank}A=\operatorname{rank}(A\ b)=2\lt3$. Nghiệm riêng $x_0=(2,1,0)$; $S_0=L\big((-2,1,1)\big)$ ⇒ $S_b=\{(2,1,0)+t(-2,1,1)\}$ — một <b>đường thẳng</b> trong $\mathbb R^3$ (giao của hai mặt phẳng).` },
          { type: "tip", title: "Mẹo nhớ: “nghiệm tổng quát = nghiệm riêng + nghiệm thuần nhất”", html: R`Giống phương trình vi phân tuyến tính ở Giải tích: <b>một</b> nghiệm riêng cộng với <b>mọi</b> nghiệm của hệ thuần nhất. Trong $\mathbb R^3$ (Chương I): giao hai mặt phẳng cắt nhau là đường thẳng $M_0+t\vec u$ — $M_0$ là nghiệm riêng, $t\vec u$ là $S_0$.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>$S_b$ với $b\neq0$ <b>không</b> là không gian con (không chứa $O$) — nó là một phẳng, “tịnh tiến” của $S_0$.</li><li>Số chiều của tập nghiệm là $n-\operatorname{rank}A$ ($n$ = <b>số ẩn</b>), không phải $m-\operatorname{rank}A$.</li></ul>` }
        ]
      },
      {
        id: "t5", icon: "🔁", title: "Đẳng cấu tuyến tính",
        blocks: [
          { type: "def", title: "1.5 Định nghĩa", html: R`$f:V\to V'$ là <b>đẳng cấu tuyến tính</b> nếu $f$ song ánh và $f$, $f^{-1}$ tuyến tính. $V$, $V'$ <b>đẳng cấu</b> ($V\cong V'$) nếu có một đẳng cấu giữa chúng. Đẳng cấu $V\to V$ gọi là <b>tự đẳng cấu</b> (biến đổi tuyến tính); tập các tự đẳng cấu $Gl_K(V)$ là <b>nhóm tuyến tính</b>.<br><b>Nhận xét:</b> nếu $f$ song ánh và tuyến tính thì $f^{-1}$ tự động tuyến tính.` },
          { type: "thm", title: "Định lý (đẳng cấu)", html: R`Hai không gian vector hữu hạn chiều trên cùng trường $K$ đẳng cấu $\iff$ chúng có <b>cùng số chiều</b>. Đặc biệt mọi không gian $n$ chiều đều đẳng cấu với $K^n$ qua $x\mapsto x_{\mathcal B}$ (tọa độ theo một cơ sở $\mathcal B$).` },
          { type: "ex", title: "Ví dụ", html: R`$K_n[X]\ni a_0+a_1X+\cdots+a_nX^n\longleftrightarrow(a_0,a_1,\dots,a_n)\in K^{n+1}$: nhờ đẳng cấu này ta xét tính chất tuyến tính của đa thức qua <b>vector hệ số</b> (như đã làm ở Chương III). Tương tự $Mat_K(m,n)\cong K^{mn}$, $\mathbb C\cong\mathbb R^2$ (trên $\mathbb R$).` },
          { type: "tip", title: "Mẹo nhớ", html: R`“Đẳng cấu = đổi tên phần tử mà không đổi phép toán”. Với $\dim V=\dim V'=n$, để chứng minh $f$ đẳng cấu chỉ cần <b>một</b> điều: $\operatorname{Ker}f=\{O\}$ (Hệ quả 1), hoặc ma trận biểu diễn khả nghịch ($\det\neq0$).` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>$\dim V\ne\dim V'$ ⇒ <b>không thể</b> đẳng cấu: $\dim V>\dim V'$ ⇒ không đơn ánh; $\dim V\lt\dim V'$ ⇒ không toàn ánh (Bài 17d, e).</li><li>Với đẳng cấu $f$: $\operatorname{Ker}f^{-1}=\{O\}$ nên $\dim\operatorname{Ker}f^{-1}=0\neq n=\dim\operatorname{Im}f$ (Bài 14c sai).</li></ul>` }
        ]
      },
      {
        id: "t6", icon: "🎯", title: "Ánh xạ tuyến tính được xác định bởi giá trị trên cơ sở",
        blocks: [
          { type: "thm", title: "2.1 Mệnh đề", html: R`Cho $\{e_1,\dots,e_n\}$ là cơ sở của $V$ và $f_1,\dots,f_n\in V'$ <b>tùy ý</b>. Tồn tại <b>duy nhất</b> ánh xạ tuyến tính $f:V\to V'$ với $f(e_i)=f_i$, đó là
            $$f\Big(\sum_{i=1}^nx_ie_i\Big)=\sum_{i=1}^nx_if_i.$$` },
          { type: "ex", title: "Ví dụ (giáo trình, tr. 58)", html: R`$f:\mathbb R^2\to\mathbb R^2$, $f(e_1)=(2,4)$, $f(e_2)=(3,-2)$: $f(x)=x_1f(e_1)+x_2f(e_2)=(2x_1+3x_2,\ 4x_1-2x_2)$.` },
          { type: "formula", title: "Khi cơ sở không phải chính tắc (Bài 7)", html: R`Biết $f(v_i)=w_i$ với $v_1,\dots,v_n$ là cơ sở của $K^n$. Hai cách:
            <ul><li><b>Cách 1:</b> viết $x=\sum c_iv_i$ (giải hệ tìm $c_i$ theo $x$), rồi $f(x)=\sum c_iw_i$.</li><li><b>Cách 2 (ma trận):</b> $A(v_1\cdots v_n)=(w_1\cdots w_n)$ ⇒ $A=W V^{-1}$; hay Gauss–Jordan trên dòng: $(v_i\mid w_i)\to(I\mid f(e_j))$.</li></ul>
            Bài 7a: $f(a,b,c)=4a-7b-3c$. Bài 7b: $T(x,y)=(-4x+3y,\ x)$.` },
          { type: "tip", title: "Mẹo nhớ", html: R`“Biết ảnh của <b>một cơ sở</b> là biết <b>tất cả</b>” — giống như biết hai điểm thì xác định đường thẳng. Vì vậy ánh xạ tuyến tính giữa không gian hữu hạn chiều chỉ cần <b>hữu hạn</b> số liệu: $n$ vector ảnh.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>Các $v_i$ phải là <b>cơ sở</b>: nếu chúng phụ thuộc tuyến tính thì các giá trị cho trước có thể mâu thuẫn (không tồn tại $f$) hoặc không đủ (không duy nhất).</li><li>Trong Cách 2, nếu xếp $v_i$ thành <b>dòng</b> thì kết quả bên phải là các <b>dòng</b> $f(e_j)$, tức $\,{}^tA$; phải chuyển vị để có $A$.</li></ul>` }
        ]
      },
      {
        id: "t7", icon: "🧮", title: "Ma trận biểu diễn ánh xạ tuyến tính",
        blocks: [
          { type: "def", title: "2.2 Định nghĩa", html: R`Cho $\mathcal B=(e_1,\dots,e_n)$ cơ sở của $V$, $\mathcal B'=(f_1,\dots,f_m)$ cơ sở của $V'$, $f(e_j)=\sum_{i=1}^ma_{ij}f_i$. <b>Ma trận biểu diễn</b> của $f$ trong cặp cơ sở $\mathcal B,\mathcal B'$:
            $$M_{\mathcal B}^{\mathcal B'}(f)=\big(f(e_1)_{\mathcal B'}\ \cdots\ f(e_n)_{\mathcal B'}\big)=(a_{ij})\in Mat_K(m,n).$$
            <b>Cột thứ $j$ là tọa độ của $f(e_j)$ trong $\mathcal B'$.</b> Chỉ số dưới = cơ sở <b>nguồn</b>, chỉ số trên = cơ sở <b>đích</b>.` },
          { type: "thm", title: "Công thức tọa độ", html: R`$$y=f(x)\iff y_{\mathcal B'}=M_{\mathcal B}^{\mathcal B'}(f)\,x_{\mathcal B}\qquad\Big(y_i=\sum_{j=1}^na_{ij}x_j\Big).$$` },
          { type: "formula", title: "Sơ đồ tính (giáo trình)", html: R`Với $f:K^n\to K^m$: viết tọa độ các vector theo <b>cột</b> rồi Gauss–Jordan
            $$(f_1\cdots f_m\mid f(e_1)\cdots f(e_n))\longrightarrow(I_m\mid M_{\mathcal B}^{\mathcal B'}).$$` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`<ul><li>a) Ánh xạ không ↔ ma trận $O$; b) $\mathrm{id}_V$ trong <b>cùng</b> một cơ sở ↔ $I$.</li><li>c) $f:K^n\to K^m$ trong cơ sở chính tắc: $f(x)=Ax$ với $A$ là ma trận biểu diễn. Phép nhúng $i(x)=(x,0)$: $\begin{pmatrix}I_n\\O\end{pmatrix}$; phép chiếu $p(x,y)=x$: $(I_{n_1}\ O)$.</li><li>d) $f(x_1,x_2,x_3)=(2x_1-x_2+2x_3,\ 3x_1-x_2-x_3)$, $\mathcal B=((1,0,0),(1,1,1),(1,-1,1))$, $\mathcal B'=((1,1),(1,2))$: $$\left(\begin{array}{cc|ccc}1&1&2&3&5\\1&2&3&1&3\end{array}\right)\to\left(\begin{array}{cc|ccc}1&0&1&5&7\\0&1&1&-2&-2\end{array}\right)\Rightarrow M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}1&5&7\\1&-2&-2\end{pmatrix}.$$</li><li>e) $w(z)=(a+ib)z$ trên $\mathbb C=\mathbb R^2$, cơ sở $\{1,i\}$: $\begin{pmatrix}a&-b\\b&a\end{pmatrix}=r\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$ — co dãn tỉ số $r$ và quay góc $\varphi$.</li><li>f) $T(f)=X^2f''-2f'+Xf$, $K_2[X]\to K_3[X]$: $T(1)=X$, $T(X)=X^2-2$, $T(X^2)=X^3+2X^2-4X$ ⇒ $A=\begin{pmatrix}0&-2&0\\1&0&-4\\0&1&2\\0&0&1\end{pmatrix}$.</li></ul>` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 58–60)", html: R`<ul><li>Tr. 58: tổng in $\sum_{i=1}^n\big(\sum_{j=1}^ma_{ij}x_j\big)f_i$, đúng là $\sum_{i=1}^m\big(\sum_{j=1}^na_{ij}x_j\big)f_i$ (vì $i\le m$, $j\le n$).</li><li>Tr. 59, ví dụ d: cột thứ ba in $(3,2)$; đúng là $(7,-2)$ vì $f(e_3)=f(1,-1,1)=(5,3)=7f_1-2f_2$. Bước Gauss giữa in phần tử $2$ ở dòng hai, đúng là $3-5=-2$. Đã kiểm tra bằng SymPy.</li><li>Tr. 60, ví dụ f: tọa độ $T(1)_{\mathcal B'}$ in $(0,1,0,1)$; đúng là $(0,1,0,0)$ vì $T(1)=X$ (ma trận $A$ in đúng).</li></ul>` },
          { type: "tip", title: "Mẹo nhớ: “ảnh của cơ sở cũ, tọa độ theo cơ sở mới, xếp thành cột”", html: R`Ba bước: ① tính $f(e_1),\dots,f(e_n)$; ② tìm tọa độ của chúng trong $\mathcal B'$; ③ xếp làm <b>cột</b>. Cỡ ma trận = $(\dim V')\times(\dim V)$ = (số chiều đích) × (số chiều nguồn).` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>Xếp tọa độ thành <b>dòng</b> là sai — ra ma trận chuyển vị.</li><li>Quên đổi sang tọa độ trong $\mathcal B'$: cột phải là $f(e_j)_{\mathcal B'}$, không phải $f(e_j)$ (trừ khi $\mathcal B'$ chính tắc).</li><li>$M_{\mathcal C}^{\mathcal B}$ (nguồn $\mathcal C$, đích $\mathcal B$) khác $M_{\mathcal B}^{\mathcal C}$ (Bài 10).</li></ul>` }
        ]
      },
      {
        id: "t8", icon: "🔗", title: "Quan hệ giữa ánh xạ tuyến tính và ma trận — hợp, đổi cơ sở",
        blocks: [
          { type: "thm", title: "2.3 Mệnh đề", html: R`Với $f,g:V\to V'$, $h:V'\to V''$ tuyến tính, $\alpha\in K$ và các cơ sở $\mathcal B,\mathcal B',\mathcal B''$:
            $$M_{\mathcal B}^{\mathcal B'}(f+g)=M_{\mathcal B}^{\mathcal B'}(f)+M_{\mathcal B}^{\mathcal B'}(g),\qquad M_{\mathcal B}^{\mathcal B'}(\alpha f)=\alpha M_{\mathcal B}^{\mathcal B'}(f),$$
            $$M_{\mathcal B}^{\mathcal B''}(h\circ f)=M_{\mathcal B'}^{\mathcal B''}(h)\,M_{\mathcal B}^{\mathcal B'}(f).$$
            <i>Ý chứng minh (hợp):</i> $f(e_j)=\sum_kb_{kj}e'_k$, $h(e'_k)=\sum_ia_{ik}e''_i$ ⇒ $h\circ f(e_j)=\sum_i\big(\sum_ka_{ik}b_{kj}\big)e''_i$ — đúng công thức nhân ma trận.` },
          { type: "thm", title: "Định lý", html: R`$M:L_K(V,V')\to Mat_K(m,n)$, $f\mapsto M_{\mathcal B}^{\mathcal B'}(f)$ là một <b>đẳng cấu tuyến tính</b>. Suy ra $$\dim L_K(V,V')=\dim Mat_K(m,n)=mn.$$` },
          { type: "formula", title: "Hệ quả (mở rộng): ánh xạ ngược và đổi cơ sở", html: R`<ul><li>$f$ đẳng cấu $\iff M_{\mathcal B}^{\mathcal B'}(f)$ khả nghịch, và $M_{\mathcal B'}^{\mathcal B}(f^{-1})=\big(M_{\mathcal B}^{\mathcal B'}(f)\big)^{-1}$ (vì $f^{-1}\circ f=\mathrm{id}$).</li><li><b>Đổi cơ sở</b> cho tự đồng cấu: với $P=M_{\mathcal C}^{\mathcal B}(\mathrm{id})$ (cột là tọa độ các vector của $\mathcal C$ trong $\mathcal B$): $$M_{\mathcal C}^{\mathcal C}(f)=P^{-1}\,M_{\mathcal B}^{\mathcal B}(f)\,P,\qquad M_{\mathcal C}^{\mathcal B}(f)=M_{\mathcal B}^{\mathcal B}(f)\,P.$$</li></ul>` },
          { type: "ex", title: "Ví dụ (Bài 10)", html: R`$f(x,y,z)=(x+y,\ x+y+z,\ z)$, $\mathcal C=((1,1,0),(0,1,1),(1,0,1))$: $A=M_{\mathcal B}^{\mathcal B}(f)=\begin{pmatrix}1&1&0\\1&1&1\\0&0&1\end{pmatrix}$, $M_{\mathcal C}^{\mathcal B}(f)=AP=\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}$, $M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP=\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$.` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 60)", html: R`Trong chứng minh, dòng “$(f+g)(e_j)_{\mathcal B'}=f(e_j)_{\mathcal B'}$” in thiếu số hạng; đúng là $(f+g)(e_j)_{\mathcal B'}=f(e_j)_{\mathcal B'}+g(e_j)_{\mathcal B'}$.` },
          { type: "tip", title: "Mẹo nhớ: “đọc từ phải sang trái, chỉ số khít nhau”", html: R`$M_{\mathcal B'}^{\mathcal B''}(h)\,M_{\mathcal B}^{\mathcal B'}(f)$: chỉ số trên của ma trận bên phải ($\mathcal B'$) <b>khớp</b> chỉ số dưới của ma trận bên trái — như “domino”. Hợp $h\circ f$ làm $f$ trước nên ma trận của $f$ đứng <b>bên phải</b>.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>$M(h\circ f)=M(h)M(f)$, <b>không phải</b> $M(f)M(h)$ — phép nhân ma trận không giao hoán.</li><li>Trong $P^{-1}AP$, $P$ có <b>cột</b> là các vector cơ sở mới; viết nhầm thành $PAP^{-1}$ là ra ma trận của $f$ trong một cơ sở khác.</li></ul>` }
        ]
      },
      {
        id: "t9", icon: "📶", title: "Hạng của ma trận, hệ vector, ánh xạ tuyến tính",
        blocks: [
          { type: "def", title: "2.4 Định nghĩa", html: R`<ul><li>$\operatorname{rank}A$ = số <b>cột</b> độc lập tuyến tính (tối đại) của $A$.</li><li>$\operatorname{rank}(a_1,\dots,a_n)=\dim L(a_1,\dots,a_n)$.</li><li>$\operatorname{rank}f=\dim\operatorname{Im}f$.</li></ul>Ba khái niệm khớp nhau: $\operatorname{rank}f$ = hạng ma trận biểu diễn $f$ trong <b>cơ sở bất kỳ</b>; hạng một hệ vector = hạng ma trận có các cột là tọa độ các vector trong một cơ sở bất kỳ.` },
          { type: "thm", title: "Tính hạng bằng biến đổi sơ cấp", html: R`Hạng không đổi qua biến đổi sơ cấp trên dòng hay cột, nhờ <b>Mệnh đề:</b> với $A\in Mat_K(m,n)$, $B\in Mat_K(n,p)$:
            $$B\text{ khả nghịch}\Rightarrow\operatorname{rank}(AB)=\operatorname{rank}A,\qquad A\text{ khả nghịch}\Rightarrow\operatorname{rank}(AB)=\operatorname{rank}B.$$
            <i>Chứng minh:</i> $\operatorname{rank}AB=\dim\operatorname{Im}(L_A\circ L_B)=\dim L_A(\operatorname{Im}L_B)$. $B$ khả nghịch ⇒ $\operatorname{Im}L_B=K^n$ ⇒ bằng $\dim\operatorname{Im}L_A$. $A$ khả nghịch ⇒ $L_A$ song ánh giữ nguyên số chiều ⇒ bằng $\dim\operatorname{Im}L_B$.` },
          { type: "thm", title: "Hệ quả", html: R`$\operatorname{rank}A=r\iff$ bằng biến đổi sơ cấp đưa được $A$ về dạng $\begin{pmatrix}I_r&*\\O&O\end{pmatrix}$. Nếu $A$ có dạng bậc thang thì $\operatorname{rank}A$ = số dòng khác 0. Chương sau: $\operatorname{rank}A$ = số dòng độc lập tuyến tính.` },
          { type: "tip", title: "Mẹo nhớ", html: R`Nhân với ma trận <b>khả nghịch</b> (bên nào cũng được) = đổi cơ sở / biến đổi sơ cấp ⇒ <b>hạng không đổi</b>. Vì thế $\operatorname{rank}(P^{-1}AP)=\operatorname{rank}A$. Tổng quát: $\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$.` },
          { type: "warn", title: "Bẫy", html: R`Nhân với ma trận <b>không</b> khả nghịch có thể làm giảm hạng: $A=\begin{pmatrix}1&0\\0&1\end{pmatrix}$, $B=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ ⇒ $\operatorname{rank}AB=1\lt2$.` }
        ]
      },
      {
        id: "t10", icon: "🪪", title: "Không gian đối ngẫu — cơ sở đối ngẫu — ánh xạ liên hợp",
        blocks: [
          { type: "def", title: "3.1 Định nghĩa", html: R`$V^*=L_K(V,K)$ gọi là <b>không gian đối ngẫu</b> của $V$; mỗi $\varphi\in V^*$ là một <b>phiếm hàm tuyến tính</b> (dạng tuyến tính).<br>Ví dụ: a) phép chiếu $pr_i=e_i^*:K^n\to K$, $pr_i(x_1,\dots,x_n)=x_i$; b) hàm Dirac $\delta:F(\mathbb R)\to\mathbb R$, $\delta(f)=f(0)$.` },
          { type: "thm", title: "3.2 Cơ sở đối ngẫu", html: R`Cho $\mathcal B=(e_1,\dots,e_n)$ cơ sở của $V$. Định nghĩa $e_i^*\in V^*$ bởi $e_i^*(e_j)=\delta_{ij}$ ($=1$ nếu $i=j$, $=0$ nếu $i\ne j$). Khi đó $\mathcal B^*=(e_1^*,\dots,e_n^*)$ là một cơ sở của $V^*$ — <b>cơ sở đối ngẫu</b> của $\mathcal B$, và
            $$\varphi=\varphi(e_1)e_1^*+\cdots+\varphi(e_n)e_n^*\quad\forall\varphi\in V^*,\qquad e_i^*(x)=x_i\ (\text{tọa độ thứ }i\text{ của }x).$$
            <b>Nhận xét:</b> $\dim V^*=\dim V$ (khi $V$ hữu hạn chiều).` },
          { type: "formula", title: "Tính cơ sở đối ngẫu trong $K^n$", html: R`Gọi $P$ là ma trận có <b>cột</b> là $e_1,\dots,e_n$. Phiếm hàm $e_i^*$ ứng với <b>dòng thứ $i$ của $P^{-1}$</b> (vì $P^{-1}P=I$ nghĩa là dòng $i$ của $P^{-1}$ nhân cột $j$ của $P$ bằng $\delta_{ij}$).<br>Ví dụ $e_1=(1,1)$, $e_2=(1,2)$: $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ ⇒ $e_1^*(x,y)=2x-y$, $e_2^*(x,y)=-x+y$.` },
          { type: "def", title: "3.3 Ánh xạ liên hợp", html: R`Với $f\in L_K(V,V')$, <b>ánh xạ liên hợp</b> $\,{}^tf:V'^*\to V^*$, $\,{}^tf(u)=u\circ f$. Tính chất: (i) $\,{}^t(f+g)={}^tf+{}^tg$; (ii) $\,{}^t(\alpha f)=\alpha\,{}^tf$; (iii) $\,{}^t(h\circ f)={}^tf\circ{}^th$; (iv) $\,{}^t(f^{-1})=({}^tf)^{-1}$.` },
          { type: "thm", title: "3.4 Ma trận của ánh xạ liên hợp", html: R`$$M_{\mathcal B'^*}^{\mathcal B^*}({}^tf)={}^t\Big(M_{\mathcal B}^{\mathcal B'}(f)\Big).$$
            <i>Chứng minh:</i> nếu $f(e_j)=\sum_ia_{ij}f_i$ thì $\,{}^tf(f_k^*)(e_j)=f_k^*(f(e_j))=a_{kj}$, nên $\,{}^tf(f_k^*)=\sum_ja_{kj}e_j^*$: cột thứ $k$ của ma trận $\,{}^tf$ là <b>dòng</b> thứ $k$ của $A$.` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 63)", html: R`Tính chất (i) in “$\,{}^t(f+g)={}^tf+6\,{}^tg$”; hệ số 6 là lỗi in, đúng là $\,{}^t(f+g)={}^tf+{}^tg$ (vì $u\circ(f+g)=u\circ f+u\circ g$ do $u$ tuyến tính).` },
          { type: "tip", title: "Mẹo nhớ: “đối ngẫu = đọc tọa độ”, “liên hợp = chuyển vị”", html: R`$e_i^*$ là cái máy <b>đọc tọa độ thứ $i$</b> trong cơ sở $\mathcal B$. Ánh xạ liên hợp “đi ngược chiều” ($V'^*\to V^*$) và ma trận của nó là <b>chuyển vị</b> — nên $\,{}^t(h\circ f)={}^tf\circ{}^th$ giống $\,{}^t(AB)={}^tB\,{}^tA$.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>$e_i^*$ phụ thuộc <b>cả cơ sở</b>, không chỉ vector $e_i$: đổi $e_2$ có thể làm thay đổi $e_1^*$.</li><li>$\,{}^tf$ đi từ $V'^*$ về $V^*$ (ngược chiều $f$); ma trận cỡ $n\times m$.</li></ul>` }
        ]
      }
    ],

    /* ---------- DẠNG BÀI ---------- */
    methods: [
      { id: "d1", tag: "Tuyến tính?", title: "Kiểm tra một ánh xạ có tuyến tính không (hoặc đưa phản ví dụ)",
        when: R`Cho công thức $f(x)$ trên $K^n$, trên không gian đa thức, hàm số…; hỏi $f$ có tuyến tính.`,
        steps: [R`Thử nhanh $f(O)=O$: nếu sai ⇒ <b>không</b> tuyến tính (tính chất mục 1.1).`, R`Chứng minh (L): $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$ với $x,y,\alpha,\beta$ <b>tùy ý</b>; ở $K^n$: mỗi tọa độ là biểu thức bậc nhất thuần nhất ⇒ tuyến tính (ví dụ 1.2b).`, R`Nếu nghi ngờ: tìm phản ví dụ <b>cụ thể</b> cho (L1) hoặc (L2) (thường lấy $\alpha=2$ hoặc $\alpha=-1$).`],
        example: { q: R`Ánh xạ nào tuyến tính: $f(x)=x+a$ ($a\neq0$) trên $\mathbb R^n$; $g(x,y)=xy$ trên $\mathbb R^2$; $h(x_1,x_2)=(x_2,x_1)$? (Bài 1)`, a: R`$f(O)=a\neq O$ ⇒ không. $g(2,2)=4\neq2g(1,1)=2$ ⇒ không. $h(\alpha x+\beta y)=(\alpha x_2+\beta y_2,\alpha x_1+\beta y_1)=\alpha h(x)+\beta h(y)$ ⇒ tuyến tính.` },
        related: ["e1", "e3", "e4", "e5", "lt5"] },
      { id: "d2", tag: "Ma trận chuẩn", title: "Viết ánh xạ tuyến tính $K^n\to K^m$ dưới dạng nhân ma trận",
        when: R`Cho $f$ bằng công thức tọa độ; yêu cầu tìm $A$ với $f(x)=Ax$ (ma trận trong cơ sở chính tắc).`,
        steps: [R`Tính $f(e_1),\dots,f(e_n)$ với $e_j$ là vector đơn vị (cơ sở chính tắc).`, R`Xếp chúng làm <b>các cột</b> của $A$ (mục 2.2, ví dụ c); hoặc: dòng $i$ của $A$ = các hệ số của $x_1,\dots,x_n$ trong tọa độ thứ $i$ của $f(x)$.`, R`Kiểm tra lại bằng một vector cụ thể: $A x$ phải bằng $f(x)$.`],
        example: { q: R`Viết phép quay góc $\varphi$: $f(x,y)=(x\cos\varphi-y\sin\varphi,\ x\sin\varphi+y\cos\varphi)$ dạng ma trận (Bài 2).`, a: R`$f(e_1)=(\cos\varphi,\sin\varphi)$, $f(e_2)=(-\sin\varphi,\cos\varphi)$ ⇒ $A=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$, $f(x)=Ax$.` },
        related: ["e2", "e3", "e9"] },
      { id: "d3", tag: "Hình học", title: "Ma trận của phép biến đổi hình học (đối xứng, quay, chiếu, vị tự)",
        when: R`Phép đối xứng qua đường thẳng, quay, chiếu, co dãn, vị tự trong $\mathbb R^2$ (tâm / đường thẳng đi qua gốc).`,
        steps: [R`Xác định ảnh của $e_1=(1,0)$ và $e_2=(0,1)$ bằng hình vẽ hoặc công thức $f(x)=x-2\frac{n\cdot x}{n\cdot n}n$ (đối xứng qua đường có pháp tuyến $n$).`, R`Xếp $f(e_1)$, $f(e_2)$ làm hai cột (mục 2.2).`, R`Kiểm tra: đối xứng có $A^2=I$, $\det A=-1$; quay có $\det A=1$; chiếu có $A^2=A$.`],
        example: { q: R`Ma trận phép đối xứng qua đường thẳng $y=\sqrt3x$ (Bài 9d).`, a: R`Đường thẳng tạo góc $\theta=60^\circ$ với $Ox$, ma trận $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\\frac{\sqrt3}2&\frac12\end{pmatrix}$.` },
        related: ["e9", "lt1", "x7"] },
      { id: "d4", tag: "Từ cơ sở", title: "Xác định ánh xạ tuyến tính khi biết giá trị trên một cơ sở",
        when: R`Cho $f(v_1),\dots,f(v_n)$ với $v_1,\dots,v_n$ là một cơ sở; tìm $f(x)$ tổng quát hoặc $f$ tại một vector cụ thể.`,
        steps: [R`Kiểm $v_1,\dots,v_n$ là cơ sở (mục 2.1 cần điều này).`, R`Biểu diễn $x=c_1v_1+\cdots+c_nv_n$ (giải hệ với vế phải là $x$), rồi $f(x)=\sum c_if(v_i)$ (mục 2.1).`, R`Hoặc dùng ma trận: Gauss–Jordan trên các dòng $(v_i\mid f(v_i))\to(I\mid f(e_j))$, rồi $A$ có cột $f(e_j)$.`],
        example: { q: R`$f:\mathbb R^3\to\mathbb R$ tuyến tính, $f(1,0,1)=1$, $f(0,1,-2)=-1$, $f(-1,-1,0)=3$. Tính $f(a,b,c)$ (Bài 7a).`, a: R`$f(a,b,c)=pa+qb+rc$ với $p+r=1$, $q-2r=-1$, $-p-q=3$ ⇒ $p=4$, $q=-7$, $r=-3$. Vậy $f(a,b,c)=4a-7b-3c$.` },
        related: ["e7", "e12"] },
      { id: "d5", tag: "Ker – Im", title: "Tìm Ker f, Im f, hạng của f (cơ sở và số chiều)",
        when: R`Cho $f$ bằng công thức hoặc ma trận $A$; yêu cầu cơ sở, số chiều của $\operatorname{Ker}f$, $\operatorname{Im}f$, $\operatorname{rank}f$.`,
        steps: [R`Lập ma trận chuẩn $A$ (dạng 2).`, R`<b>Ker:</b> giải $Ax=0$ bằng Gauss; nghiệm tổng quát theo ẩn tự do ⇒ cơ sở (mục 1.3).`, R`<b>Im:</b> $=L(\text{cột của }A)$; lấy các cột của $A$ ứng với cột có trụ (hoặc khử Gauss $\,{}^tA$, lấy các dòng khác 0). Kiểm tra $\dim\operatorname{Im}+\dim\operatorname{Ker}=n$.`],
        example: { q: R`$f:\mathbb R^3\to\mathbb R^3$ có $A=\begin{pmatrix}2&1&2\\2&2&1\\2&3&0\end{pmatrix}$. Tìm Ker, Im, rank (Bài 11).`, a: R`Gauss: $\to\begin{pmatrix}2&1&2\\0&1&-1\\0&0&0\end{pmatrix}$, rank 2. $\operatorname{Ker}f=L\big((-3,2,2)\big)$; $\operatorname{Im}f=L\big((2,2,2),(1,2,3)\big)$. $2+1=3$ ✔.` },
        related: ["e11", "e12", "x1"] },
      { id: "d6", tag: "Định lý số chiều", title: "Đơn ánh, toàn ánh, đẳng cấu — dùng định lý số chiều; mệnh đề đúng/sai",
        when: R`Hỏi $f$ có đơn/toàn/song ánh; các phát biểu tổng quát về ảnh của hệ ĐLTT, so sánh số chiều.`,
        steps: [R`Đơn ánh $\iff\operatorname{Ker}f=\{O\}$; toàn ánh $\iff\operatorname{rank}f=\dim V'$ (mục 1.3).`, R`Dùng $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$: biết một đại lượng suy ra cái kia; $\dim V=\dim V'$ thì đơn ánh ⇔ toàn ánh (Hệ quả 1).`, R`Phát biểu sai: đưa phản ví dụ nhỏ (ánh xạ không, phép chiếu).`],
        example: { q: R`$f:\mathbb R_3[X]\to\mathbb R_2[X]$, $f(P)=P(X+h)-P(X+k)$, $h\neq k$. Chứng minh $f$ toàn ánh và tìm Ker (Bài 13).`, a: R`$P\in\operatorname{Ker}f\iff P(X+h)=P(X+k)$ ⇒ $P$ tuần hoàn chu kỳ $h-k\neq0$ ⇒ $P$ hằng. Vậy $\operatorname{Ker}f=\mathbb R$ (đa thức hằng), $\dim=1$ ⇒ $\operatorname{rank}f=4-1=3=\dim\mathbb R_2[X]$ ⇒ toàn ánh.` },
        related: ["e13", "e14", "e17", "lt3", "x6"] },
      { id: "d7", tag: "Ma trận biểu diễn", title: "Ma trận biểu diễn trong cặp cơ sở bất kỳ (sơ đồ Gauss–Jordan)",
        when: R`Cho $f:K^n\to K^m$ và các cơ sở $\mathcal B$, $\mathcal B'$ không chính tắc; tìm $M_{\mathcal B}^{\mathcal B'}(f)$.`,
        steps: [R`Tính $f(e_1),\dots,f(e_n)$ với $e_j\in\mathcal B$.`, R`Lập $(f_1\cdots f_m\mid f(e_1)\cdots f(e_n))$ (cột), Gauss–Jordan về $(I_m\mid M)$ (sơ đồ mục 2.2).`, R`Kiểm tra một cột: $\sum_ia_{ij}f_i=f(e_j)$.`],
        example: { q: R`$f(x,y,z)=(x,y+z)$, $\mathcal B=((0,1,1),(1,0,1),(1,1,0))$, $\mathcal B'=((1,1),(1,-1))$. Tìm $M_{\mathcal B}^{\mathcal B'}(f)$ (Bài 8a).`, a: R`$f(e_1)=(0,2)$, $f(e_2)=(1,1)$, $f(e_3)=(1,1)$. $(0,2)=1\cdot(1,1)-1\cdot(1,-1)$; $(1,1)=1\cdot(1,1)+0$. Vậy $M=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$.` },
        related: ["e8", "e10"] },
      { id: "d8", tag: "Đa thức – hàm", title: "Ma trận của ánh xạ trên không gian đa thức / không gian hàm",
        when: R`$f$ cho bởi đạo hàm, nhân với đa thức, thế $X+h$…; cơ sở $1,X,X^2,\dots$ hoặc $e^x,e^{2x},\dots$`,
        steps: [R`Chứng minh tuyến tính (dạng 1) nhờ tính tuyến tính của đạo hàm / phép nhân.`, R`Tính ảnh <b>từng vector cơ sở</b>: $f(1),f(X),f(X^2),\dots$ và viết theo cơ sở đích; xếp tọa độ thành cột (mục 2.2, ví dụ f).`, R`Ker, Im, khả nghịch: đọc từ ma trận (hạng, $\det$), hoặc lập luận bậc đa thức.`],
        example: { q: R`$f(P)=(X+2)P(X)$, $\mathbb R_3[X]\to\mathbb R_4[X]$. Ma trận trong cơ sở chính tắc và Ker (Bài 15).`, a: R`$f(X^j)=2X^j+X^{j+1}$ ⇒ $A=\begin{pmatrix}2&0&0&0\\1&2&0&0\\0&1&2&0\\0&0&1&2\\0&0&0&1\end{pmatrix}$, hạng 4 ⇒ $\operatorname{Ker}f=\{0\}$ (cũng thấy ngay: $(X+2)P=0\Rightarrow P=0$).` },
        related: ["e6", "e15", "e16", "lt4", "x8"] },
      { id: "d9", tag: "Hợp – ngược", title: "Hợp ánh xạ, ánh xạ ngược ↔ tích ma trận, ma trận nghịch đảo",
        when: R`Tính ma trận của $h\circ f$, $f+g$, $\alpha f$, $f^{-1}$; chứng minh khả nghịch và tìm $f^{-1}$.`,
        steps: [R`Lấy ma trận biểu diễn của từng ánh xạ trong các cơ sở <b>khớp nhau</b>.`, R`$M(h\circ f)=M(h)M(f)$, $M(f+g)=M(f)+M(g)$ (mục 2.3).`, R`$f$ khả nghịch $\iff M(f)$ khả nghịch; $M(f^{-1})=M(f)^{-1}$ (tính bằng Gauss–Jordan, Chương II).`],
        example: { q: R`$V=L(e^x,e^{2x},e^{3x})$, $D(f)=f'$. Chứng minh $D$ khả nghịch, tính $D^{-1}(e^{2x})$ (Bài 6).`, a: R`$D(e^{kx})=ke^{kx}$ ⇒ ma trận $\operatorname{diag}(1,2,3)$ khả nghịch ⇒ $D$ khả nghịch, $D^{-1}$ có ma trận $\operatorname{diag}(1,\frac12,\frac13)$ ⇒ $D^{-1}(e^{2x})=\frac12e^{2x}$.` },
        related: ["e6", "e17"] },
      { id: "d10", tag: "Đổi cơ sở", title: R`Đổi cơ sở cho tự đồng cấu: $M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$`,
        when: R`Biết $A=M_{\mathcal B}^{\mathcal B}(f)$ (thường $\mathcal B$ chính tắc) và cơ sở mới $\mathcal C$; tìm $M_{\mathcal C}^{\mathcal C}(f)$, $M_{\mathcal C}^{\mathcal B}(f)$, $M_{\mathcal B}^{\mathcal C}(f)$.`,
        steps: [R`Lập $P$ có <b>cột</b> là các vector của $\mathcal C$ (tọa độ trong $\mathcal B$).`, R`Theo công thức hợp (mục 2.3): $M_{\mathcal C}^{\mathcal B}(f)=AP$, $M_{\mathcal B}^{\mathcal C}(f)=P^{-1}A$, $M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$.`, R`Có thể làm trực tiếp bằng sơ đồ mục 2.2: $(c_1\,c_2\,c_3\mid f(c_1)\,f(c_2)\,f(c_3))\to(I\mid M_{\mathcal C}^{\mathcal C})$.`],
        example: { q: R`$f(x,y)=(x+y,\ -2x+4y)$, $\mathcal C=((1,1),(1,2))$. Tìm $M_{\mathcal C}^{\mathcal C}(f)$.`, a: R`$f(1,1)=(2,2)=2c_1$, $f(1,2)=(3,6)=3c_2$ ⇒ $M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ (ma trận chéo).` },
        related: ["e10", "x2"] },
      { id: "d11", tag: "Hệ phương trình", title: "Hệ phương trình: Kronecker–Capelli, cấu trúc nghiệm $x_0+S_0$",
        when: R`Xét hệ $Ax=b$ có nghiệm không, số chiều tập nghiệm, viết nghiệm dạng “nghiệm riêng + không gian nghiệm thuần nhất”.`,
        steps: [R`Khử Gauss $(A\mid b)$, so sánh $\operatorname{rank}A$ và $\operatorname{rank}(A\ b)$ (mục 1.4).`, R`Nếu tương thích: tìm một nghiệm riêng $x_0$ (cho ẩn tự do bằng 0).`, R`Tìm cơ sở $S_0$ của $Ax=0$ ($n-\operatorname{rank}A$ vector) ⇒ $S_b=x_0+S_0$, một $(n-\operatorname{rank}A)$-phẳng.`],
        example: { q: R`Mô tả tập nghiệm $x_1+x_2+x_3=3$, $x_1-x_2+3x_3=1$.`, a: R`Hạng $2=2\lt3$ ⇒ có nghiệm, 1-phẳng (đường thẳng). $x_0=(2,1,0)$, $S_0=L((-2,1,1))$ ⇒ $S_b=\{(2-2t,\ 1+t,\ t)\}$.` },
        related: ["x3"] },
      { id: "d12", tag: "Đẳng cấu", title: R`Đẳng cấu, số chiều của $L_K(V,V')$, nhận dạng không gian đẳng cấu`,
        when: R`Hỏi hai không gian có đẳng cấu; $\dim L_K(V,V')$, $\dim V^*$; chứng minh một ánh xạ là đẳng cấu.`,
        steps: [R`Đẳng cấu $\iff$ cùng số chiều (Định lý 1.5).`, R`$\dim L_K(V,V')=\dim V\cdot\dim V'$ (Định lý 2.3); $\dim V^*=\dim V$.`, R`Chứng minh $f$ đẳng cấu: cùng số chiều + $\operatorname{Ker}f=\{O\}$, hoặc ma trận biểu diễn khả nghịch.`],
        example: { q: R`$\mathbb R_3[X]$ và $Mat_{\mathbb R}(2,2)$ có đẳng cấu không? $\dim L(\mathbb R^3,\mathbb R^2)=?$`, a: R`Cùng số chiều 4 ⇒ đẳng cấu (ví dụ $a_0+a_1X+a_2X^2+a_3X^3\mapsto\begin{pmatrix}a_0&a_1\\a_2&a_3\end{pmatrix}$). $\dim L(\mathbb R^3,\mathbb R^2)=3\cdot2=6$.` },
        related: ["e14", "lt5"] },
      { id: "d13", tag: "Hạng", title: "Hạng của tích ma trận, hạng qua biến đổi sơ cấp",
        when: R`So sánh $\operatorname{rank}(AB)$ với $\operatorname{rank}A$, $\operatorname{rank}B$; hạng của $P^{-1}AP$; giải thích vì sao biến đổi sơ cấp giữ hạng.`,
        steps: [R`Viết $\operatorname{rank}AB=\dim L_A(\operatorname{Im}L_B)$ (mục 2.4).`, R`Ma trận khả nghịch ↔ song ánh ⇒ giữ nguyên số chiều ⇒ hạng không đổi.`, R`Tổng quát: $\operatorname{rank}AB\le\min(\operatorname{rank}A,\operatorname{rank}B)$ vì $\operatorname{Im}(L_AL_B)\subset\operatorname{Im}L_A$ và $\dim L_A(W)\le\dim W$.`],
        example: { q: R`$A$ cỡ $3\times3$ có hạng 2, $P$ khả nghịch. Tính $\operatorname{rank}(P^{-1}AP)$.`, a: R`$P$ khả nghịch ⇒ $\operatorname{rank}(AP)=\operatorname{rank}A=2$; $P^{-1}$ khả nghịch ⇒ $\operatorname{rank}(P^{-1}(AP))=2$.` },
        related: ["x6"] },
      { id: "d14", tag: "Đối ngẫu", title: "Cơ sở đối ngẫu, ánh xạ liên hợp và ma trận chuyển vị",
        when: R`Cho cơ sở $\mathcal B$ của $K^n$: tìm $e_i^*$; viết một phiếm hàm theo $\mathcal B^*$; tính $\,{}^tf(u)$ và ma trận của $\,{}^tf$.`,
        steps: [R`$e_i^*$ = dòng $i$ của $P^{-1}$, $P$ có cột là $e_j$ (từ $e_i^*(e_j)=\delta_{ij}$, mục 3.2).`, R`$\varphi=\sum_i\varphi(e_i)e_i^*$ (chứng minh 3.2).`, R`$\,{}^tf(u)=u\circ f$; ma trận của $\,{}^tf$ trong các cơ sở đối ngẫu là $\,{}^tA$ (mục 3.4).`],
        example: { q: R`Tìm cơ sở đối ngẫu của $e_1=(1,1)$, $e_2=(1,2)$ trong $\mathbb R^2$.`, a: R`$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ ⇒ $e_1^*(x,y)=2x-y$, $e_2^*(x,y)=-x+y$. Kiểm tra $e_1^*(e_1)=1$, $e_1^*(e_2)=0$ ✔.` },
        related: ["x4", "x5"] }
    ],

    videos: [],

    /* ---------- VIDEO ÔN NHANH ---------- */
    quickVideos: [
      {
        id: "v1", title: "Ánh xạ tuyến tính trong 6 phút", icon: "🧭",
        scenes: [
          { title: "Định nghĩa", steps: [
            { html: R`<h3>Ánh xạ tuyến tính = ánh xạ “giữ tổ hợp tuyến tính”</h3><div class="big">$f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$</div><div class="chips"><span class="chip c1">(L1) giữ phép cộng</span><span class="chip c2">(L2) giữ phép nhân số</span></div>`, say: "Chào em. Chương bốn nghiên cứu những ánh xạ giữa hai không gian vectơ mà tôn trọng hai phép toán: ảnh của một tổng bằng tổng các ảnh, và ảnh của alpha nhân x bằng alpha nhân ảnh của x. Gộp lại: ảnh của một tổ hợp tuyến tính bằng tổ hợp tuyến tính của các ảnh. Ánh xạ như vậy gọi là ánh xạ tuyến tính." },
            { html: R`<div class="two"><div class="box ok">✔ $(x_1,x_2)\mapsto(x_2,x_1)$<br>✔ $x\mapsto Ax$<br>✔ đạo hàm, tích phân</div><div class="box warn">✘ $x\mapsto x+a$ ($f(O)\neq O$)<br>✘ $(x,y)\mapsto xy$<br>✘ $\sin x$, $e^x$</div></div>`, say: "Ví dụ tuyến tính: đổi chỗ hai tọa độ, nhân với một ma trận, lấy đạo hàm, lấy tích phân. Ví dụ không tuyến tính: phép tịnh tiến vì nó không giữ gốc, tích x nhân y vì có bậc hai, các hàm sin, mũ, logarit. Mẹo kiểm tra nhanh: ánh xạ tuyến tính luôn biến vectơ không thành vectơ không." }
          ]},
          { title: "Ma trận chuẩn", steps: [
            { html: R`<div class="big">$A=\big(f(e_1)\ \ f(e_2)\ \cdots\ f(e_n)\big)$</div><div class="callout">Cột $j$ = ảnh của vector đơn vị $e_j$. Khi đó $f(x)=Ax$.</div>`, say: "Mọi ánh xạ tuyến tính từ K mũ n vào K mũ m đều là phép nhân với một ma trận A. Cách tìm A rất đơn giản: tính ảnh của từng vectơ đơn vị e một, e hai, cho đến e n, rồi xếp chúng làm các cột." },
            { html: R`<div class="box ex"><span class="lbl">Quay 90°</span>$e_1\mapsto(0,1)$, $e_2\mapsto(-1,0)$ ⇒ $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$</div><div data-widget="geomap" data-a="rot" data-phi="90"></div>`, say: "Ví dụ phép quay chín mươi độ quanh gốc. Vectơ e một quay thành không, một; vectơ e hai quay thành trừ một, không. Xếp hai ảnh này làm hai cột ta được ma trận không, trừ một, một, không. Trên hình, hình vuông đơn vị và chữ F đều quay đi chín mươi độ." }
          ]},
          { title: "Tóm tắt", steps: [
            { html: R`<div class="callout">🧠 Tuyến tính ⇔ giữ tổ hợp tuyến tính · luôn $f(O)=O$ · ở $K^n$: $f(x)=Ax$, cột là $f(e_j)$.</div>`, say: "Tóm tắt: ánh xạ tuyến tính giữ mọi tổ hợp tuyến tính, luôn biến vectơ không thành vectơ không, và trên K mũ n nó chính là phép nhân với ma trận chuẩn mà các cột là ảnh của các vectơ đơn vị. Hẹn em ở video tiếp theo." }
          ]}
        ]
      },
      {
        id: "v2", title: "Ker, Im và định lý số chiều trong 6 phút", icon: "🕳️",
        scenes: [
          { title: "Ker và Im", steps: [
            { html: R`<div class="two"><div class="box def"><span class="lbl">Ker f</span>$\{x:f(x)=O\}$ — những gì bị “bóp” về $O$</div><div class="box def"><span class="lbl">Im f</span>$\{f(x):x\in V\}$ — những gì $f$ “chạm tới”</div></div>`, say: "Nhân của f, ký hiệu Ker f, là tập các vectơ bị f biến thành vectơ không. Ảnh của f, ký hiệu Im f, là tập mọi giá trị f có thể nhận. Cả hai đều là không gian con: Ker nằm trong không gian nguồn, Im nằm trong không gian đích." },
            { html: R`<div class="box"><span class="lbl">Với $f(x)=Ax$</span>$\operatorname{Ker}f$: nghiệm của $Ax=0$. $\operatorname{Im}f=L(\text{các cột của }A)$.</div><div data-widget="kerim" data-m="1 -2;-3 6"></div>`, say: "Khi f là nhân với ma trận A, nhân của f chính là tập nghiệm của hệ thuần nhất A x bằng không, còn ảnh của f là không gian sinh bởi các cột của A. Với ma trận một, trừ hai, trừ ba, sáu trong bài mười một, hạng bằng một, nhân có số chiều một." }
          ]},
          { title: "Định lý số chiều", steps: [
            { html: R`<div class="big">$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$</div><div class="callout">Đơn ánh ⇔ $\operatorname{Ker}f=\{O\}$ · Toàn ánh ⇔ $\operatorname{rank}f=\dim V'$.</div>`, say: "Định lý số chiều: số chiều của ảnh cộng số chiều của nhân bằng số chiều không gian nguồn. Không chiều nào mất đi: phần bị bóp về không là Ker, phần sống sót là Im. f đơn ánh khi nhân chỉ gồm vectơ không; f toàn ánh khi hạng bằng số chiều không gian đích." },
            { html: R`<div class="box ex"><span class="lbl">Ví dụ</span>$f:\mathbb R^5\to\mathbb R^3$ toàn ánh ⇒ $\dim\operatorname{Ker}f=5-3=2$. Nếu $\dim V=\dim V'$: đơn ánh ⇔ toàn ánh ⇔ song ánh.</div>`, say: "Ví dụ: một ánh xạ tuyến tính toàn ánh từ R năm lên R ba thì nhân có số chiều năm trừ ba bằng hai. Đặc biệt khi hai không gian cùng số chiều, đơn ánh, toàn ánh và song ánh là một: chỉ cần kiểm tra nhân bằng không." }
          ]},
          { title: "Hệ phương trình", steps: [
            { html: R`<div class="callout">Kronecker–Capelli: $Ax=b$ có nghiệm ⇔ $\operatorname{rank}A=\operatorname{rank}(A\ b)$. Khi đó $S_b=x_0+S_0$, $\dim S_0=n-\operatorname{rank}A$.</div>`, say: "Áp dụng vào hệ phương trình: hệ A x bằng b có nghiệm khi và chỉ khi hạng của A bằng hạng của ma trận mở rộng. Khi đó tập nghiệm bằng một nghiệm riêng cộng với không gian nghiệm của hệ thuần nhất, có số chiều bằng số ẩn trừ hạng. Hẹn gặp lại em." }
          ]}
        ]
      },
      {
        id: "v3", title: "Ma trận biểu diễn trong 7 phút", icon: "🧮",
        scenes: [
          { title: "Định nghĩa", steps: [
            { html: R`<div class="big">$M_{\mathcal B}^{\mathcal B'}(f)=\big(f(e_1)_{\mathcal B'}\cdots f(e_n)_{\mathcal B'}\big)$</div><div class="callout">Dưới = cơ sở nguồn, trên = cơ sở đích. $y_{\mathcal B'}=M\,x_{\mathcal B}$.</div>`, say: "Khi chọn cơ sở B cho không gian nguồn và cơ sở B phẩy cho không gian đích, ánh xạ tuyến tính f được mã hóa bằng một ma trận: cột thứ j là tọa độ của ảnh f của e j trong cơ sở B phẩy. Chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích. Tọa độ của ảnh bằng ma trận nhân tọa độ của vectơ." },
            { html: R`<div class="box"><span class="lbl">Sơ đồ</span>$(f_1\cdots f_m\mid f(e_1)\cdots f(e_n))\xrightarrow{\text{Gauss–Jordan}}(I_m\mid M)$</div>`, say: "Sơ đồ tính trong giáo trình: viết các vectơ của cơ sở đích làm cột bên trái, các ảnh f của e j làm cột bên phải, rồi khử Gauss Jordan cho đến khi bên trái thành ma trận đơn vị. Khi đó bên phải chính là ma trận cần tìm." }
          ]},
          { title: "Ví dụ Bài 8a", steps: [
            { html: R`<div class="box ex">$f(x,y,z)=(x,y+z)$; $\mathcal B=((0,1,1),(1,0,1),(1,1,0))$, $\mathcal B'=((1,1),(1,-1))$:<br>$f(e_1)=(0,2)=f_1-f_2$, $f(e_2)=f(e_3)=(1,1)=f_1$ ⇒ $M=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$</div>`, say: "Ví dụ bài tám a. Ảnh của ba vectơ cơ sở là không, hai; một, một; và một, một. Viết theo cơ sở mới: không, hai bằng f một trừ f hai, còn một, một chính là f một. Xếp tọa độ thành cột ta được ma trận một, một, một trên dòng đầu và trừ một, không, không ở dòng hai." }
          ]},
          { title: "Hợp và đổi cơ sở", steps: [
            { html: R`<div class="big">$M(h\circ f)=M(h)\,M(f)$</div><div class="callout">Đổi cơ sở: $M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$, cột của $P$ là các vector của $\mathcal C$.</div>`, say: "Tổng ánh xạ ứng với tổng ma trận, hợp ánh xạ ứng với tích ma trận, theo đúng thứ tự: ma trận của h hợp f bằng ma trận của h nhân ma trận của f. Hệ quả: khi đổi sang cơ sở C, ma trận của tự đồng cấu trở thành P nghịch đảo nhân A nhân P, với P có các cột là các vectơ của C." },
            { html: R`<div class="callout">🧠 Cột = ảnh của cơ sở nguồn, viết theo cơ sở đích · hợp ↔ tích · đổi cơ sở $P^{-1}AP$.</div>`, say: "Tóm tắt: ma trận biểu diễn có các cột là tọa độ của ảnh các vectơ cơ sở nguồn theo cơ sở đích; hợp ánh xạ ứng với tích ma trận; đổi cơ sở cho bởi P nghịch đảo A P. Hẹn gặp lại em." }
          ]}
        ]
      },
      {
        id: "v4", title: "Xác định ánh xạ từ giá trị trên cơ sở trong 5 phút", icon: "🎯",
        scenes: [
          { title: "Mệnh đề 2.1", steps: [
            { html: R`<div class="box thm"><span class="lbl">2.1</span>Cho cơ sở $e_1,\dots,e_n$ và $f_1,\dots,f_n$ tùy ý: có <b>duy nhất</b> $f$ tuyến tính với $f(e_i)=f_i$, $f(\sum x_ie_i)=\sum x_if_i$.</div>`, say: "Một ánh xạ tuyến tính hoàn toàn được xác định bởi giá trị của nó trên một cơ sở. Cho trước ảnh của từng vectơ cơ sở một cách tùy ý, có đúng một ánh xạ tuyến tính nhận các giá trị đó: f của tổng x i e i bằng tổng x i f i." },
            { html: R`<div class="box ex"><span class="lbl">Bài 7b</span>$T(1,1)=(-1,1)$, $T(2,3)=(1,2)$. $(x,y)=(3x-2y)(1,1)+(y-x)(2,3)$ ⇒ $T(x,y)=(3x-2y)(-1,1)+(y-x)(1,2)=(-4x+3y,\ x)$.</div>`, say: "Bài bảy b. Trước hết viết x, y theo cơ sở một, một và hai, ba: hệ số là ba x trừ hai y và y trừ x. Sau đó thay ảnh vào: T của x, y bằng ba x trừ hai y nhân trừ một, một, cộng y trừ x nhân một, hai, rút gọn được trừ bốn x cộng ba y, và x." }
          ]},
          { title: "Tóm tắt", steps: [
            { html: R`<div class="callout">🧠 Biết ảnh của một cơ sở là biết tất cả. Cách nhanh: Gauss–Jordan $(v_i\mid f(v_i))\to(I\mid f(e_j))$.</div>`, say: "Tóm tắt: biết ảnh của một cơ sở là biết toàn bộ ánh xạ. Cách nhanh trên máy: xếp mỗi dòng là một vectơ cơ sở và ảnh của nó, khử Gauss Jordan bên trái về ma trận đơn vị, bên phải sẽ là ảnh của các vectơ đơn vị. Hẹn gặp lại em." }
          ]}
        ]
      },
      {
        id: "v5", title: "Không gian đối ngẫu trong 5 phút", icon: "🪪",
        scenes: [
          { title: "Phiếm hàm và cơ sở đối ngẫu", steps: [
            { html: R`<div class="box def"><span class="lbl">3.1–3.2</span>$V^*=L_K(V,K)$. Cơ sở đối ngẫu: $e_i^*(e_j)=\delta_{ij}$; $e_i^*(x)$ = tọa độ thứ $i$ của $x$.</div>`, say: "Không gian đối ngẫu V sao gồm mọi phiếm hàm tuyến tính, tức ánh xạ tuyến tính từ V vào trường số K. Với mỗi cơ sở e một đến e n, các phiếm hàm e i sao nhận giá trị một tại e i và không tại các e j khác lập thành cơ sở đối ngẫu. Thực chất e i sao là cái máy đọc tọa độ thứ i." },
            { html: R`<div class="box ex">$e_1=(1,1)$, $e_2=(1,2)$: $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ ⇒ $e_1^*=2x-y$, $e_2^*=-x+y$.</div>`, say: "Trong K mũ n, cơ sở đối ngẫu là các dòng của ma trận nghịch đảo P trừ một, trong đó P có các cột là các vectơ cơ sở. Với e một bằng một, một và e hai bằng một, hai, ta được e một sao bằng hai x trừ y và e hai sao bằng trừ x cộng y." }
          ]},
          { title: "Ánh xạ liên hợp", steps: [
            { html: R`<div class="big">$\,{}^tf(u)=u\circ f,\qquad M({}^tf)={}^tM(f)$</div>`, say: "Ánh xạ liên hợp của f biến một phiếm hàm u trên không gian đích thành phiếm hàm u hợp f trên không gian nguồn. Trong các cơ sở đối ngẫu, ma trận của nó là chuyển vị của ma trận của f. Tóm lại: đối ngẫu là đọc tọa độ, liên hợp là chuyển vị. Hẹn gặp lại em." }
          ]}
        ]
      }
    ],

    /* ---------- FLASHCARD ---------- */
    flashcards: [
      { f: R`Định nghĩa ánh xạ tuyến tính`, b: R`$f:V\to V'$ với (L1) $f(x+y)=f(x)+f(y)$ và (L2) $f(\alpha x)=\alpha f(x)$; tương đương $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$.` },
      { f: R`$f(O)=?$ với $f$ tuyến tính`, b: R`$f(O)=O$. Hệ quả: tịnh tiến $x\mapsto x+a$ ($a\neq O$) không tuyến tính.` },
      { f: R`Tự đồng cấu, phiếm hàm tuyến tính là gì?`, b: R`Tự đồng cấu: ánh xạ tuyến tính $V\to V$. Phiếm hàm tuyến tính (dạng tuyến tính): ánh xạ tuyến tính $V\to K$.` },
      { f: R`$L_A$ là gì?`, b: R`$L_A:K^n\to K^m$, $L_A(x)=Ax$ với $A\in Mat_K(m,n)$. Mọi ánh xạ tuyến tính $K^n\to K^m$ đều có dạng này.` },
      { f: R`Ma trận phép quay góc $\varphi$`, b: R`$\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$` },
      { f: R`Ma trận đối xứng qua $Ox$, $Oy$, $y=x$`, b: R`$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$, $\begin{pmatrix}0&1\\1&0\end{pmatrix}$.` },
      { f: R`Ma trận đối xứng qua đường thẳng góc $\theta$ với $Ox$`, b: R`$\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$` },
      { f: R`$\operatorname{Ker}f$ và $\operatorname{Im}f$`, b: R`$\operatorname{Ker}f=\{x:f(x)=O\}\subset V$; $\operatorname{Im}f=\{f(x)\}\subset V'$ — đều là không gian con.` },
      { f: R`$\operatorname{rank}f$ và số khuyết`, b: R`$\operatorname{rank}f=\dim\operatorname{Im}f$; số khuyết $=\dim\operatorname{Ker}f$.` },
      { f: R`Định lý số chiều`, b: R`$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$ ($V$ là không gian <b>nguồn</b>, hữu hạn chiều).` },
      { f: R`Đơn ánh / toàn ánh qua Ker, Im`, b: R`Đơn ánh $\iff\operatorname{Ker}f=\{O\}$; toàn ánh $\iff\operatorname{Im}f=V'$.` },
      { f: R`Hệ quả 1 (cùng số chiều)`, b: R`$\dim V=\dim V'$: đơn ánh ⇔ toàn ánh ⇔ song ánh ⇔ $\operatorname{Ker}f=\{O\}$.` },
      { f: R`$\operatorname{Im}L_A$, $\operatorname{Ker}L_A$`, b: R`$\operatorname{Im}L_A=L(\text{các cột của }A)$; $\operatorname{Ker}L_A$ = tập nghiệm của $Ax=0$.` },
      { f: R`Định lý Kronecker–Capelli`, b: R`$Ax=b$ có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A\ b)$.` },
      { f: R`Cấu trúc tập nghiệm của $Ax=b$`, b: R`$S_b=x_0+S_0$, $x_0$ nghiệm riêng, $S_0=\operatorname{Ker}L_A$; là một phẳng $(n-\operatorname{rank}A)$ chiều.` },
      { f: R`Đẳng cấu tuyến tính`, b: R`Song ánh tuyến tính (khi đó $f^{-1}$ tự động tuyến tính).` },
      { f: R`Khi nào hai không gian hữu hạn chiều đẳng cấu?`, b: R`Khi và chỉ khi có cùng số chiều; mọi không gian $n$ chiều đẳng cấu với $K^n$.` },
      { f: R`Mệnh đề 2.1`, b: R`Ánh xạ tuyến tính xác định duy nhất bởi ảnh của một cơ sở: $f(\sum x_ie_i)=\sum x_if(e_i)$; ảnh có thể chọn tùy ý.` },
      { f: R`$M_{\mathcal B}^{\mathcal B'}(f)$: cột thứ $j$ là gì?`, b: R`Tọa độ của $f(e_j)$ trong cơ sở $\mathcal B'$. Cỡ $(\dim V')\times(\dim V)$.` },
      { f: R`Công thức tọa độ của $y=f(x)$`, b: R`$y_{\mathcal B'}=M_{\mathcal B}^{\mathcal B'}(f)\,x_{\mathcal B}$.` },
      { f: R`Sơ đồ tìm ma trận biểu diễn ($K^n\to K^m$)`, b: R`$(f_1\cdots f_m\mid f(e_1)\cdots f(e_n))\xrightarrow{\text{Gauss–Jordan}}(I_m\mid M_{\mathcal B}^{\mathcal B'})$.` },
      { f: R`Ma trận của hợp $h\circ f$`, b: R`$M_{\mathcal B}^{\mathcal B''}(h\circ f)=M_{\mathcal B'}^{\mathcal B''}(h)\,M_{\mathcal B}^{\mathcal B'}(f)$.` },
      { f: R`$\dim L_K(V,V')$`, b: R`$=\dim V\cdot\dim V'=mn$ (đẳng cấu $L_K(V,V')\cong Mat_K(m,n)$).` },
      { f: R`Đổi cơ sở cho tự đồng cấu`, b: R`$M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$, $P$ có cột là tọa độ các vector của $\mathcal C$.` },
      { f: R`Ma trận của $f^{-1}$`, b: R`$M_{\mathcal B'}^{\mathcal B}(f^{-1})=\big(M_{\mathcal B}^{\mathcal B'}(f)\big)^{-1}$.` },
      { f: R`Hạng của tích với ma trận khả nghịch`, b: R`$B$ khả nghịch ⇒ $\operatorname{rank}AB=\operatorname{rank}A$; $A$ khả nghịch ⇒ $\operatorname{rank}AB=\operatorname{rank}B$.` },
      { f: R`Ba khái niệm hạng`, b: R`Hạng ma trận (số cột ĐLTT), hạng hệ vector ($\dim L$), hạng ánh xạ ($\dim\operatorname{Im}$) — trùng nhau qua ma trận biểu diễn.` },
      { f: R`Không gian đối ngẫu $V^*$`, b: R`$V^*=L_K(V,K)$; $\dim V^*=\dim V$ (hữu hạn chiều).` },
      { f: R`Cơ sở đối ngẫu`, b: R`$e_i^*(e_j)=\delta_{ij}$; $\varphi=\sum\varphi(e_i)e_i^*$; trong $K^n$: $e_i^*$ = dòng $i$ của $P^{-1}$.` },
      { f: R`Ánh xạ liên hợp $\,{}^tf$`, b: R`$\,{}^tf:V'^*\to V^*$, $\,{}^tf(u)=u\circ f$; ma trận trong cơ sở đối ngẫu là $\,{}^tA$.` },
      { f: R`$\,{}^t(h\circ f)=?$`, b: R`$\,{}^tf\circ{}^th$ (đảo thứ tự, giống $\,{}^t(AB)={}^tB\,{}^tA$).` },
      { f: R`Ma trận của $D(P)=P'$ trên $\mathbb R_2[X]$, cơ sở $1,X,X^2$`, b: R`$\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$; $\operatorname{Ker}D$ = đa thức hằng, $\operatorname{Im}D=\mathbb R_1[X]$.` }
    ],

    /* ---------- GHÉP CẶP ---------- */
    match: [
      [R`Quay $90^\circ$`, R`$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$`],
      [R`Đối xứng qua $y=x$`, R`$\begin{pmatrix}0&1\\1&0\end{pmatrix}$`],
      [R`Đối xứng qua $Ox$`, R`$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$`],
      [R`Chiếu lên $Ox$`, R`$\begin{pmatrix}1&0\\0&0\end{pmatrix}$`],
      [R`Đối xứng qua tâm $O$`, R`$\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$`],
      [R`$\dim\operatorname{Im}f+\dim\operatorname{Ker}f$`, R`$\dim V$`],
      [R`$f$ đơn ánh`, R`$\operatorname{Ker}f=\{O\}$`],
      [R`$Ax=b$ có nghiệm`, R`$\operatorname{rank}A=\operatorname{rank}(A\ b)$`],
      [R`$\dim L_K(\mathbb R^3,\mathbb R^2)$`, R`$6$`],
      [R`$M(h\circ f)$`, R`$M(h)\,M(f)$`],
      [R`$M_{\mathcal C}^{\mathcal C}(f)$`, R`$P^{-1}AP$`],
      [R`$e_i^*(e_j)$`, R`$\delta_{ij}$`],
      [R`Ma trận của $\,{}^tf$`, R`$\,{}^tA$`],
      [R`$\operatorname{Im}L_A$`, R`$L(\text{các cột của }A)$`]
    ]
  };
})();
