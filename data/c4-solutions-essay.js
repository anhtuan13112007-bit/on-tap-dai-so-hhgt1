/* =========================================================
   CHƯƠNG 4 — LỜI GIẢI CHI TIẾT BÀI TỰ LUẬN
   idea = hướng suy nghĩ; sol = lời giải từng bước (giải thích vì sao); kb = mục giáo trình; x = kiến thức ngoài giáo trình
   Mọi đáp số đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[4];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const W = (t) => `<div class="callout" style="border-color:#f87171">⚠️ ${t}</div>`;
  const XT = R`<b>Lượng giác (lớp 10–11):</b> $\sin(\alpha+\beta)\neq\sin\alpha+\sin\beta$ nói chung; $\cos2\theta=\cos^2\theta-\sin^2\theta$, $\sin2\theta=2\sin\theta\cos\theta$; $\cos120^\circ=-\frac12$, $\sin120^\circ=\frac{\sqrt3}2$.`;
  const XD = R`<b>Đạo hàm – tích phân (lớp 11–12):</b> $(\alpha f+\beta g)'=\alpha f'+\beta g'$, $(\alpha f+\beta g)^{(k)}=\alpha f^{(k)}+\beta g^{(k)}$; $\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg$; $(e^{kx})'=ke^{kx}$.`;
  const XG = R`<b>Thuật toán Gauss (Chương II):</b> biến đổi sơ cấp trên dòng đưa về bậc thang; hạng = số dòng khác 0; hệ thuần nhất $n$ ẩn có $n-r$ ẩn tự do; biến đổi dòng không làm thay đổi quan hệ tuyến tính giữa các <b>cột</b>.`;
  const XH = R`<b>Giải hệ bậc nhất (lớp 9–10):</b> phương pháp thế hoặc cộng đại số.`;
  const XP = R`<b>Đa thức (Chương 0):</b> đồng nhất hệ số; $\deg(PQ)=\deg P+\deg Q$ ⇒ $PQ=0$ kéo theo $P=0$ hoặc $Q=0$; đa thức khác 0 bậc $n$ có không quá $n$ nghiệm; nhị thức Newton $(X+h)^3=X^3+3hX^2+3h^2X+h^3$.`;
  const XV = R`<b>Vector lớp 10:</b> tích vô hướng $\vec u\cdot\vec v=u_1v_1+u_2v_2$; hình chiếu vuông góc của $\vec x$ lên phương $\vec u$ là $\frac{\vec u\cdot\vec x}{\vec u\cdot\vec u}\vec u$; $M'$ đối xứng với $M$ qua $d$ ⇔ trung điểm $MM'$ là hình chiếu $H$ của $M$ lên $d$, tức $\vec{OM'}=2\vec{OH}-\vec{OM}$.`;
  const XK = R`<b>Không gian vector (Chương III):</b> cơ sở, tọa độ duy nhất; $\dim K^n=n$, $\dim K_n[X]=n+1$; không gian con có cùng số chiều với không gian chứa nó thì bằng nó (Mệnh đề 2.4 v); $e^x,e^{2x},e^{3x}$ ĐLTT (Bài 13a).`;
  const XM = R`<b>Ma trận (Chương II):</b> $(AB)_{ij}=\sum_ka_{ik}b_{kj}$; $A(\alpha X+\beta Y)=\alpha AX+\beta AY$; $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$; $\det$ ma trận tam giác = tích đường chéo.`;
  const XF = R`<b>Ánh xạ (Chương 0):</b> đơn ánh: $f(x)=f(y)\Rightarrow x=y$; toàn ánh: mọi phần tử của tập đích có tạo ảnh; song ánh có ánh xạ ngược $f^{-1}$ với $f\circ f^{-1}=\mathrm{id}$, $f^{-1}\circ f=\mathrm{id}$.`;

  const E = {
    e1: { kb: ["1.1", "1.2"], x: XT,
      idea: R`Thử $f(O)=O$ để loại nhanh phép tịnh tiến. Với các phép biến đổi hình học còn lại, mỗi tọa độ của ảnh là biểu thức <b>bậc nhất, không hệ số tự do</b> ⇒ tuyến tính (giống $L_A$ ở ví dụ 1.2b). Với các hàm ở f): tìm một phản ví dụ cụ thể cho (L1) hoặc (L2).`,
      sol: H(R`a) Phép tịnh tiến $f(x)=x+a$`) + S(R`$f(O)=O+a=a$. Nếu $a\neq O$ thì $f(O)\neq O$, trái với tính chất $f(O)=O$ của ánh xạ tuyến tính (mục 1.1) ⇒ <b>không</b> tuyến tính. (Nếu $a=O$ thì $f=\mathrm{id}$, tuyến tính.)`) +
        H(R`b), d) $f(x)=-x$ và $f(x)=kx$`) + S(R`$f(\alpha x+\beta y)=k(\alpha x+\beta y)=\alpha(kx)+\beta(ky)=\alpha f(x)+\beta f(y)$ (tiên đề phân phối V6, V7 của Chương III) ⇒ <b>tuyến tính</b>; b) là trường hợp $k=-1$.`) +
        H(R`c) $f(x_1,x_2)=(x_2,x_1)$`) + S(R`$f(\alpha x+\beta y)=(\alpha x_2+\beta y_2,\ \alpha x_1+\beta y_1)=\alpha(x_2,x_1)+\beta(y_2,y_1)$ ⇒ <b>tuyến tính</b>.`) +
        H(R`e) Phép quay`) + S(R`Mỗi tọa độ $x\cos\varphi-y\sin\varphi$, $x\sin\varphi+y\cos\varphi$ là bậc nhất thuần nhất theo $(x,y)$ ($\varphi$ cố định) ⇒ $f(x)=Ax$ với $A=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$ ⇒ <b>tuyến tính</b> (ví dụ 1.2b).`) +
        H(R`f) $f(x,y)=xy$, $g(x,y)=\sin x$, $h(x,y)=e^x\ln(1+|y|)$`) + S(R`$f(2\cdot(1,1))=f(2,2)=4$ nhưng $2f(1,1)=2$ ⇒ vi phạm (L2).`, R`$g(\pi/2,0)+g(\pi/2,0)=2$ nhưng $g(\pi,0)=\sin\pi=0$ ⇒ vi phạm (L1).`, R`$h(0,-1)=1\cdot\ln2=\ln2$ nhưng $-h(0,1)=-\ln2$ ⇒ vi phạm (L2) với $\alpha=-1$.`) +
        A(R`Tuyến tính: b), c), d), e). Không tuyến tính: a) (khi $a\neq O$), và cả ba hàm $f,g,h$ ở f).`) },
    e2: { kb: ["1.2", "2.2"], x: XT,
      idea: R`Ma trận chuẩn có <b>cột thứ $j$ là $f(e_j)$</b> (ví dụ c mục 2.2). Chỉ cần tính ảnh của các vector đơn vị.`,
      sol: S(R`b) $f(x)=-x$: $f(e_j)=-e_j$ ⇒ $f(x)=(-I_n)x$.`,
          R`c) $f(e_1)=(0,1)$, $f(e_2)=(1,0)$ ⇒ $f\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}$.`,
          R`d) $f(e_j)=ke_j$ ⇒ $f(x)=(kI_n)x$.`,
          R`e) $f(e_1)=(\cos\varphi,\sin\varphi)$, $f(e_2)=(-\sin\varphi,\cos\varphi)$ ⇒ $f\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$.`,
          R`Kiểm tra mỗi trường hợp bằng phép nhân dòng × cột: ví dụ e) dòng 1: $x\cos\varphi-y\sin\varphi$ ✔.`) +
        A(R`$-I_n$; $\begin{pmatrix}0&1\\1&0\end{pmatrix}$; $kI_n$; $\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$.`) },
    e3: { kb: ["1.2", "2.1", "2.2"], x: XM,
      idea: R`Hai chiều. “⇐”: phép nhân ma trận phân phối với phép cộng và giao hoán với nhân số. “⇒”: biểu diễn $x$ qua cơ sở chính tắc, dùng tính tuyến tính và đặt $A=(f(e_1)\cdots f(e_n))$.`,
      sol: H(R`(⇐)`) + S(R`Giả sử $f(x)=AX$. Với $x,y\in K^n$, $\alpha,\beta\in K$: $f(\alpha x+\beta y)=A(\alpha X+\beta Y)=\alpha AX+\beta AY=\alpha f(x)+\beta f(y)$ <span class="why">(tính chất phân phối và nhân số của ma trận, Chương II)</span> ⇒ $f$ thỏa (L).`) +
        H(R`(⇒)`) + S(R`Giả sử $f$ tuyến tính. Gọi $e_1,\dots,e_n$ là cơ sở chính tắc của $K^n$ và đặt $A=(f(e_1)\ \cdots\ f(e_n))\in Mat_K(m,n)$ (mỗi $f(e_j)\in K^m$ viết thành cột).`,
          R`Với $x=(x_1,\dots,x_n)=\sum_jx_je_j$: $f(x)=\sum_jx_jf(e_j)$ (tính chất mục 1.1).`,
          R`Mặt khác $AX=x_1\cdot(\text{cột }1)+\cdots+x_n\cdot(\text{cột }n)=\sum_jx_jf(e_j)$ (nhân ma trận với cột = tổ hợp các cột). Vậy $f(x)=AX$.`) +
        A(R`$f$ tuyến tính $\iff f(x)=AX$; khi đó $A$ duy nhất, chính là ma trận có cột $f(e_j)$.`) },
    e4: { kb: ["1.2"], x: XD,
      idea: R`Đạo hàm và tích phân đều “tách được tổng, kéo được hằng số ra ngoài” — đó chính là (L1), (L2). Chỉ cần chọn không gian nguồn mà phép toán xác định được và không gian đích chứa được kết quả.`,
      sol: S(R`<b>Đạo hàm</b> $D(f)=f'$: tuyến tính vì $(\alpha f+\beta g)'=\alpha f'+\beta g'$. Ví dụ: $D:C^1[a,b]\to C[a,b]$; $D:C^\infty(\mathbb R)\to C^\infty(\mathbb R)$ (tự đồng cấu); $D:K_n[X]\to K_{n-1}[X]$ (hoặc $K_n[X]\to K_n[X]$).`,
          R`<b>Tích phân xác định</b> $I(f)=\int_a^bf(x)\,dx$: $I:C[a,b]\to\mathbb R$ (hay $R[a,b]\to\mathbb R$) là một phiếm hàm tuyến tính.`,
          R`<b>Tích phân cận trên thay đổi</b> $J(f)(x)=\int_a^xf(t)\,dt$: $J:C[a,b]\to C^1[a,b]$, tuyến tính và $D\circ J=\mathrm{id}$.`,
          R`<b>Nguyên hàm trên đa thức</b>: $K_n[X]\to K_{n+1}[X]$, $X^k\mapsto\frac{X^{k+1}}{k+1}$ (chọn hằng số 0).`) +
        A(R`Đạo hàm: $C^1[a,b]\to C[a,b]$, $K_n[X]\to K_{n-1}[X]$…; tích phân: $C[a,b]\to\mathbb R$, $C[a,b]\to C^1[a,b]$…`) },
    e5: { kb: ["1.1", "1.2"], x: XD,
      idea: R`Mỗi ánh xạ $f\mapsto a_kf^{(k)}$ là tuyến tính (đạo hàm cấp $k$ tuyến tính, nhân với một hàm cố định cũng tuyến tính); tổng của các ánh xạ tuyến tính là tuyến tính.`,
      sol: W(R`<b>Lưu ý về đề bài:</b> đề ghi “cho $a_1,\dots,a_n\in C[a,b]$” nhưng công thức có cả $a_0$; hiểu là $a_0,a_1,\dots,a_n\in C[a,b]$.`) +
        S(R`$L$ xác định: $f\in C^n[a,b]$ ⇒ $f^{(k)}$ liên tục với $k\le n$ ⇒ $a_kf^{(k)}\in C[a,b]$ ⇒ $L(f)\in C[a,b]$.`,
          R`Với $f,g\in C^n[a,b]$, $\alpha,\beta\in\mathbb R$: $(\alpha f+\beta g)^{(k)}=\alpha f^{(k)}+\beta g^{(k)}$ (đạo hàm tuyến tính, áp dụng $k$ lần).`,
          R`$L(\alpha f+\beta g)=\sum_{k=0}^na_k(\alpha f^{(k)}+\beta g^{(k)})=\alpha\sum_ka_kf^{(k)}+\beta\sum_ka_kg^{(k)}=\alpha L(f)+\beta L(g)$.`) +
        A(R`$L$ là ánh xạ tuyến tính (Nhận xét mục 1.1). Hệ quả: tập nghiệm của phương trình vi phân $L(f)=0$ là $\operatorname{Ker}L$ — một không gian con.`) },
    e6: { kb: ["1.5", "2.2", "2.3"], x: XD + "<br>" + XK,
      idea: R`Lập ma trận của $D$ trong cơ sở $(e^x,e^{2x},e^{3x})$: vì $D(e^{kx})=ke^{kx}$ nên ma trận là <b>đường chéo</b> $\operatorname{diag}(1,2,3)$ — khả nghịch. Nghịch đảo của ma trận chéo chỉ cần nghịch đảo từng phần tử chéo.`,
      sol: S(R`$e^x,e^{2x},e^{3x}$ ĐLTT (Chương III, Bài 13a) và sinh ra $V$ ⇒ là cơ sở $\mathcal B$, $\dim V=3$.`,
          R`$D$ tuyến tính (đạo hàm tuyến tính) và $D(V)\subset V$ vì $D(ae^x+be^{2x}+ce^{3x})=ae^x+2be^{2x}+3ce^{3x}\in V$.`,
          R`Ma trận (mục 2.2): $D(e^x)=1\cdot e^x$, $D(e^{2x})=2e^{2x}$, $D(e^{3x})=3e^{3x}$ ⇒ $M_{\mathcal B}^{\mathcal B}(D)=\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix}$, $\det=6\neq0$.`,
          R`Ma trận khả nghịch ⇒ $D$ là đẳng cấu (Bài 17g), $M(D^{-1})=M(D)^{-1}=\operatorname{diag}(1,\frac12,\frac13)$ (mục 2.3). Cách khác: $\operatorname{Ker}D=\{0\}$ vì $ae^x+2be^{2x}+3ce^{3x}=0\Rightarrow a=2b=3c=0$; cùng số chiều ⇒ song ánh (Hệ quả 1).`,
          R`Đọc các cột của $M(D^{-1})$: $D^{-1}(e^x)=e^x$, $D^{-1}(e^{2x})=\frac12e^{2x}$, $D^{-1}(e^{3x})=\frac13e^{3x}$. Thử: $\big(\frac13e^{3x}\big)'=e^{3x}$ ✔.`) +
        A(R`$D$ khả nghịch; $D^{-1}(e^x)=e^x$, $D^{-1}(e^{2x})=\frac12e^{2x}$, $D^{-1}(e^{3x})=\frac13e^{3x}$.`) },
    e7: { kb: ["2.1"], x: XH,
      idea: R`Mục 2.1: ánh xạ tuyến tính xác định duy nhất bởi ảnh của một cơ sở. a) Đặt ẩn là $f(e_1),f(e_2),f(e_3)$ rồi giải hệ. b) Viết $(x,y)$ theo cơ sở $(1,1),(2,3)$ rồi thay ảnh.`,
      sol: H(R`a)`) + S(R`Ba vector $(1,0,1)$, $(0,1,-2)$, $(-1,-1,0)$ có định thức $-1\neq0$ ⇒ là cơ sở ⇒ $f$ tồn tại duy nhất.`,
          R`Đặt $p=f(1,0,0)$, $q=f(0,1,0)$, $r=f(0,0,1)$ ⇒ $f(a,b,c)=pa+qb+rc$.`,
          R`$p+r=1$, $q-2r=-1$, $-p-q=3$ ⇒ $p=1-r$, $q=2r-1$, $-(1-r)-(2r-1)=-r=3$ ⇒ $r=-3$, $p=4$, $q=-7$.`) + A(R`$f(a,b,c)=4a-7b-3c$.`) +
        H(R`b)`) + S(R`$(1,1)$, $(2,3)$ có định thức $3-2=1\neq0$ ⇒ cơ sở của $\mathbb R^2$.`,
          R`$(x,y)=\alpha(1,1)+\beta(2,3)$: $\alpha+2\beta=x$, $\alpha+3\beta=y$ ⇒ $\beta=y-x$, $\alpha=x-2\beta=3x-2y$.`,
          R`$T(x,y)=\alpha T(1,1)+\beta T(2,3)=(3x-2y)(-1,1)+(y-x)(1,2)=(-4x+3y,\ x)$.`,
          R`Thử: $T(1,1)=(-1,1)$ ✔, $T(2,3)=(-8+9,\ 2)=(1,2)$ ✔.`) + A(R`$T(x,y)=(-4x+3y,\ x)$, ma trận chuẩn $\begin{pmatrix}-4&3\\1&0\end{pmatrix}$.`) },
    e8: { kb: ["2.2"], x: XH,
      idea: R`Cơ sở chính tắc: đọc ngay hệ số. Cặp $\mathcal B,\mathcal B'$: tính ảnh của 3 vector của $\mathcal B$, đổi sang tọa độ theo $\mathcal B'$ bằng công thức $(u,v)=\frac{u+v}2(1,1)+\frac{u-v}2(1,-1)$, xếp thành cột.`,
      sol: S(R`Tọa độ trong $\mathcal B'$: $(u,v)=a(1,1)+b(1,-1)$ ⇔ $a+b=u$, $a-b=v$ ⇔ $a=\frac{u+v}2$, $b=\frac{u-v}2$.`) +
        H(R`a) $f(x,y,z)=(x,y+z)$`) + S(R`Chính tắc: $\begin{pmatrix}1&0&0\\0&1&1\end{pmatrix}$.`,
          R`$f(0,1,1)=(0,2)\to(1,-1)$; $f(1,0,1)=(1,1)\to(1,0)$; $f(1,1,0)=(1,1)\to(1,0)$.`) + A(R`$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$.`) +
        H(R`b) $f(x,y,z)=(x+y+z,\ x+2y+3z)$`) + S(R`Chính tắc: $\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}$.`,
          R`$f(0,1,1)=(2,5)\to\big(\frac72,-\frac32\big)$; $f(1,0,1)=(2,4)\to(3,-1)$; $f(1,1,0)=(2,3)\to\big(\frac52,-\frac12\big)$.`) + A(R`$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}\frac72&3&\frac52\\-\frac32&-1&-\frac12\end{pmatrix}$.`) },
    e9: { kb: ["1.2", "2.2"], x: XV + "<br>" + XT,
      idea: R`Ảnh của $e_1$, $e_2$ xếp thành cột. a)–c) nhìn hình là thấy; d) dùng công thức đối xứng qua đường có pháp tuyến $n$, hoặc công thức góc $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$.`,
      sol: S(R`a) $Ox$: $(x,y)\mapsto(x,-y)$ ⇒ $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.`,
          R`b) $Oy$: $(x,y)\mapsto(-x,y)$ ⇒ $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$.`,
          R`c) $y=x$: $(x,y)\mapsto(y,x)$ ⇒ $\begin{pmatrix}0&1\\1&0\end{pmatrix}$.`,
          R`d) $y=\sqrt3x\iff\sqrt3x-y=0$, pháp tuyến $n=(\sqrt3,-1)$, $n\cdot n=4$. Đối xứng: $f(v)=v-2\frac{n\cdot v}{4}n$ <span class="why">(trừ hai lần hình chiếu lên pháp tuyến)</span>.`,
          R`$f(e_1)=(1,0)-\frac{2\sqrt3}{4}(\sqrt3,-1)=\big(1-\frac32,\ \frac{\sqrt3}2\big)=\big(-\frac12,\frac{\sqrt3}2\big)$; $f(e_2)=(0,1)-\frac{2\cdot(-1)}4(\sqrt3,-1)=\big(\frac{\sqrt3}2,\ 1-\frac12\big)=\big(\frac{\sqrt3}2,\frac12\big)$.`,
          R`Kiểm tra: điểm $(1,\sqrt3)$ trên đường thẳng là điểm bất động ✔; $\det=-1$ ✔.`) +
        A(R`a) $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ b) $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$ c) $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ d) $\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\\frac{\sqrt3}2&\frac12\end{pmatrix}$.`) },
    e10: { kb: ["2.2", "2.3"], x: XM,
      idea: R`Theo quy ước giáo trình $M_{\mathcal B}^{\mathcal B'}$: chỉ số <b>dưới là cơ sở nguồn</b>, chỉ số <b>trên là cơ sở đích</b>. Cột của $M_{\mathcal C}^{\mathcal B}$ là $f(c_j)$ viết theo cơ sở chính tắc ($=AP$); $M_{\mathcal C}^{\mathcal C}$ cần thêm bước đổi tọa độ sang $\mathcal C$ ($=P^{-1}AP$).`,
      sol: S(R`$M_{\mathcal B}^{\mathcal B}(f)$: $f(e_1)=(1,1,0)$, $f(e_2)=(1,1,0)$, $f(e_3)=(0,1,1)$ ⇒ $A=\begin{pmatrix}1&1&0\\1&1&1\\0&0&1\end{pmatrix}$.`,
          R`$M_{\mathcal C}^{\mathcal B}(f)$: $f(1,1,0)=(2,2,0)$, $f(0,1,1)=(1,2,1)$, $f(1,0,1)=(1,2,1)$ ⇒ $\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}=AP$ với $P=\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$.`,
          R`$M_{\mathcal C}^{\mathcal C}(f)$: viết $f(c_j)$ theo $\mathcal C$. Tọa độ của $(u,v,w)$ trong $\mathcal C$: giải $a(1,1,0)+b(0,1,1)+c(1,0,1)=(u,v,w)$ ⇒ $a=\frac{u+v-w}2$, $b=\frac{-u+v+w}2$, $c=\frac{u-v+w}2$.`,
          R`$(2,2,0)\to(2,0,0)$; $(1,2,1)\to(1,1,0)$; $(1,2,1)\to(1,1,0)$. Thử: $1\cdot c_1+1\cdot c_2=(1,2,1)$ ✔.`,
          R`Kiểm tra bằng công thức $P^{-1}AP$ (SymPy) ✔.`) +
        A(R`$M_{\mathcal B}^{\mathcal B}(f)=\begin{pmatrix}1&1&0\\1&1&1\\0&0&1\end{pmatrix}$, $M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$, $M_{\mathcal C}^{\mathcal B}(f)=\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}$.`) },
    e11: { kb: ["1.3", "2.4"], x: XG,
      idea: R`$\operatorname{Ker}f$: giải $Ax=0$. $\operatorname{Im}f$: các cột của $A$ ở vị trí cột có trụ. Lưu ý $f:\mathbb R^m\to\mathbb R^n$ trong đề nên $A$ có $m$ cột; kiểm tra $\dim\operatorname{Im}+\dim\operatorname{Ker}$ = số cột.`,
      sol: H(R`(1) $A=\begin{pmatrix}1&-2\\-3&6\end{pmatrix}$, $f:\mathbb R^2\to\mathbb R^2$`) + S(R`$D_2+3D_1$: $\begin{pmatrix}1&-2\\0&0\end{pmatrix}$, hạng 1.`, R`Ker: $x_1=2x_2$ ⇒ $L((2,1))$. Im: cột 1 ⇒ $L((1,-3))$. $1+1=2$ ✔.`) +
        A(R`$\operatorname{rank}f=1$, $\operatorname{Im}f=L((1,-3))$, $\operatorname{Ker}f=L((2,1))$.`) +
        H(R`(2) $A=\begin{pmatrix}2&1&2\\2&2&1\\2&3&0\end{pmatrix}$`) + S(R`$D_2-D_1$, $D_3-D_1$, rồi $D_3-2D_2$: $\begin{pmatrix}2&1&2\\0&1&-1\\0&0&0\end{pmatrix}$, hạng 2, trụ ở cột 1, 2.`, R`Ker: $x_2=x_3=t$, $x_1=-\frac32t$ ⇒ $L((-3,2,2))$. Im: $L((2,2,2),(1,2,3))$. $2+1=3$ ✔.`) +
        A(R`$\operatorname{rank}f=2$, $\operatorname{Im}f=L((2,2,2),(1,2,3))$, $\operatorname{Ker}f=L((-3,2,2))$.`) +
        H(R`(3) $A=\begin{pmatrix}1&2&3&-1\\3&5&8&-2\\1&1&2&0\end{pmatrix}$, $f:\mathbb R^4\to\mathbb R^3$`) + S(R`$D_2-3D_1$, $D_3-D_1$: $\begin{pmatrix}1&2&3&-1\\0&-1&-1&1\\0&-1&-1&1\end{pmatrix}$; $D_3-D_2$ và Gauss–Jordan: $\begin{pmatrix}1&0&1&1\\0&1&1&-1\\0&0&0&0\end{pmatrix}$, hạng 2.`,
          R`Ker: $x_3=s$, $x_4=t$: $x_1=-s-t$, $x_2=-s+t$ ⇒ $L((-1,-1,1,0),(-1,1,0,1))$.`, R`Im: cột 1, 2 ⇒ $L((1,3,1),(2,5,1))$. $2+2=4$ ✔.`) +
        A(R`$\operatorname{rank}f=2$, $\operatorname{Im}f=L((1,3,1),(2,5,1))$, $\operatorname{Ker}f=L((-1,-1,1,0),(-1,1,0,1))$.`) },
    e12: { kb: ["2.1", "1.3"], x: XH,
      idea: R`a) mục 2.1: $f(x)=x_1f(e_1)+x_2f(e_2)+x_3f(e_3)$. b) Im sinh bởi ba ảnh; Ker là nghiệm của hệ 2 phương trình 3 ẩn; kiểm tra bằng định lý số chiều.`,
      sol: H(R`a)`) + S(R`$f(x_1,x_2,x_3)=x_1(1,2)+x_2(-1,1)+x_3(2,3)$.`) + A(R`$f(x_1,x_2,x_3)=(x_1-x_2+2x_3,\ 2x_1+x_2+3x_3)$.`) +
        H(R`b)`) + S(R`$\operatorname{Im}f=L((1,2),(-1,1),(2,3))$; $(1,2)$, $(-1,1)$ không cùng phương ($1\cdot1-2\cdot(-1)=3\neq0$) ⇒ $\dim\operatorname{Im}f=2$ ⇒ $\operatorname{Im}f=\mathbb R^2$.`,
          R`Ker: $x_1-x_2+2x_3=0$, $2x_1+x_2+3x_3=0$. Cộng: $3x_1+5x_3=0$; đặt $x_3=3t$: $x_1=-5t$, $x_2=x_1+2x_3=t$ ⇒ $\operatorname{Ker}f=L((-5,1,3))$.`,
          R`Định lý số chiều: $2+1=3$ ✔.`) + A(R`$\operatorname{Im}f=\mathbb R^2$ ($\dim2$), $\operatorname{Ker}f=L((-5,1,3))$ ($\dim1$).`) },
    e13: { kb: ["1.1", "1.3"], x: XP,
      idea: R`Hạng tử bậc 3 bị triệt tiêu trong hiệu nên ảnh có bậc $\le2$. Tìm Ker trước ($P(X+h)=P(X+k)$ ⇒ $P$ hằng), rồi định lý số chiều cho $\operatorname{rank}f=3=\dim\mathbb R_2[X]$ ⇒ toàn ánh.`,
      sol: H(R`a) $f$ xác định và tuyến tính`) + S(R`Với $P=a_0+a_1X+a_2X^2+a_3X^3$: hệ số của $X^3$ trong $P(X+h)$ và $P(X+k)$ đều là $a_3$ ⇒ triệt tiêu trong hiệu ⇒ $f(P)\in\mathbb R_2[X]$. Cụ thể (SymPy): $f(P)=3a_3(h-k)X^2+\big(2a_2(h-k)+3a_3(h^2-k^2)\big)X+a_1(h-k)+a_2(h^2-k^2)+a_3(h^3-k^3)$.`,
          R`$f(\alpha P+\beta Q)=(\alpha P+\beta Q)(X+h)-(\alpha P+\beta Q)(X+k)=\alpha f(P)+\beta f(Q)$ (thế biến giữ tổng và tích với hằng số).`) +
        H(R`b) Ker và toàn ánh`) + S(R`$P\in\operatorname{Ker}f\iff P(X+h)=P(X+k)$. Đặt $d=h-k\neq0$: $P(Y+d)=P(Y)$ với mọi $Y$ ⇒ $P(nd)=P(0)$ với mọi $n\in\mathbb N$ ⇒ $P-P(0)$ có vô số nghiệm ⇒ $P$ hằng.`,
          R`Ngược lại mọi hằng số đều thuộc Ker ⇒ $\operatorname{Ker}f=\{c\}\cong\mathbb R$, $\dim\operatorname{Ker}f=1$.`,
          R`Định lý số chiều: $\dim\operatorname{Im}f=4-1=3=\dim\mathbb R_2[X]$ ⇒ $\operatorname{Im}f=\mathbb R_2[X]$ ⇒ toàn ánh. (Kiểm tra: ma trận $\begin{pmatrix}0&h-k&h^2-k^2&h^3-k^3\\0&0&2(h-k)&3(h^2-k^2)\\0&0&0&3(h-k)\end{pmatrix}$ có hạng 3.)`) +
        A(R`$f$ tuyến tính, toàn ánh; $\operatorname{Ker}f$ = tập các đa thức hằng.`) },
    e14: { kb: ["1.3", "1.5"], x: XF,
      idea: R`Đẳng cấu là song ánh ⇒ Ker tầm thường, Im là cả không gian. Với c) để ý $f^{-1}$ cũng là đẳng cấu nên Ker của nó cũng tầm thường.`,
      sol: S(R`a) $f$ đơn ánh ⇔ $\operatorname{Ker}f=0$ (Mệnh đề mục 1.3) ⇒ <b>Đúng</b>.`,
          R`b) $f$ toàn ánh ⇒ $\operatorname{Im}f=\mathbb R^n$ ⇒ $\dim=n$ ⇒ <b>Đúng</b>.`,
          R`c) $f^{-1}$ là đẳng cấu ⇒ $\operatorname{Ker}f^{-1}=0$ ⇒ $\dim\operatorname{Ker}f^{-1}=0$; còn $\dim\operatorname{Im}f=n\ge1$ ⇒ <b>Sai</b>. (Đúng ra: $\dim\operatorname{Ker}f^{-1}=\dim\operatorname{Ker}f$, $\dim\operatorname{Im}f^{-1}=\dim\operatorname{Im}f$.)`) +
        A(R`a) Đúng; b) Đúng; c) Sai.`) },
    e15: { kb: ["1.1", "2.2", "1.3"], x: XP,
      idea: R`Nhân với một đa thức cố định là tuyến tính. Ma trận: tính $f(X^j)=2X^j+X^{j+1}$, xếp tọa độ thành cột (ma trận $5\times4$). Ker: $(X+2)P=0\Rightarrow P=0$.`,
      sol: H(R`a)`) + S(R`$\deg P\le3$ ⇒ $\deg(X+2)P\le4$ ⇒ $f(P)\in\mathbb R_4[X]$.`, R`$f(\alpha P+\beta Q)=(X+2)(\alpha P+\beta Q)=\alpha(X+2)P+\beta(X+2)Q$ (phân phối) ⇒ tuyến tính.`) +
        H(R`b)`) + S(R`$f(1)=2+X$, $f(X)=2X+X^2$, $f(X^2)=2X^2+X^3$, $f(X^3)=2X^3+X^4$.`, R`Tọa độ theo $(1,X,X^2,X^3,X^4)$ làm cột (mục 2.2).`) +
        A(R`$M(f)=\begin{pmatrix}2&0&0&0\\1&2&0&0\\0&1&2&0\\0&0&1&2\\0&0&0&1\end{pmatrix}$.`) +
        H(R`c)`) + S(R`$(X+2)P=0$, mà $X+2\neq0$ ⇒ $P=0$ (tích hai đa thức khác 0 khác 0). Khớp: ma trận có hạng 4 (4 dòng cuối tạo khối tam giác với đường chéo 1).`) +
        A(R`$\operatorname{Ker}f=\{0\}$ — $f$ đơn ánh, $\operatorname{rank}f=4$ (không toàn ánh lên $\mathbb R_4[X]$).`) },
    e16: { kb: ["1.1", "2.2", "1.3"], x: XP + "<br>" + XD,
      idea: R`Làm y như Bài 15: chứng minh tuyến tính, tính $f(1)$, $f(X)$, $f(X^2)$, xếp thành cột ma trận $4\times3$, rồi giải $f(P)=0$. (Chú ý: đề có $-2P$, khác ví dụ 2.2f có $-2P'$.)`,
      sol: H(R`a) Tuyến tính`) + S(R`$P\mapsto P''$, nhân với $X^2$, nhân với $X$, nhân với $-2$ đều tuyến tính; tổng các ánh xạ tuyến tính là tuyến tính.`, R`$\deg P\le2$ ⇒ $X^2P''$ bậc $\le2$, $XP$ bậc $\le3$ ⇒ $f(P)\in\mathbb R_3[X]$.`) +
        H(R`b) Ma trận`) + S(R`$f(1)=0-2+X=-2+X$; $f(X)=0-2X+X^2$; $f(X^2)=X^2\cdot2-2X^2+X^3=X^3$.`, R`Tổng quát $f(a_0+a_1X+a_2X^2)=-2a_0+(a_0-2a_1)X+a_1X^2+a_2X^3$.`) +
        A(R`$M(f)=\begin{pmatrix}-2&0&0\\1&-2&0\\0&1&0\\0&0&1\end{pmatrix}$.`) +
        H(R`c) Ker`) + S(R`$f(P)=0\iff-2a_0=0$, $a_0-2a_1=0$, $a_1=0$, $a_2=0$ ⇒ $a_0=a_1=a_2=0$.`) + A(R`$\operatorname{Ker}f=\{0\}$, $\operatorname{rank}f=3$.`) },
    e17: { kb: ["1.1", "1.3", "2.3"], x: XF,
      idea: R`a) sai (ánh xạ không). b), c) áp dụng $f$ vào hệ thức tuyến tính. d), e) định lý số chiều. g) ma trận của hợp là tích, ma trận của $\mathrm{id}$ là $I$.`,
      sol: W(R`<b>Lưu ý về đề bài:</b> đề in nhảy từ ý e) sang ý g) (không có ý f)); giữ nguyên thứ tự như giáo trình.`) +
        S(R`a) <b>Sai.</b> $f=0$, $v_1\neq O$: $f(v_1)=O$ là hệ PTTT.`,
          R`b) <b>Đúng.</b> Có $\lambda_i$ không đồng thời 0 với $\sum\lambda_iv_i=O$ ⇒ $\sum\lambda_if(v_i)=f(O)=O$ ⇒ $f(v_i)$ PTTT.`,
          R`c) <b>Đúng.</b> $\sum\lambda_if(v_i)=O\Rightarrow f(\sum\lambda_iv_i)=O\Rightarrow\sum\lambda_iv_i\in\operatorname{Ker}f=\{O\}\Rightarrow\lambda_i=0$ (vì $v_i$ ĐLTT).`,
          R`d) <b>Đúng.</b> $\dim\operatorname{Ker}f=\dim V-\dim\operatorname{Im}f\ge\dim V-\dim V'>0$ ⇒ Ker khác 0 ⇒ không đơn ánh.`,
          R`e) <b>Đúng.</b> $\dim\operatorname{Im}f\le\dim V\lt\dim V'$ ⇒ $\operatorname{Im}f\neq V'$.`,
          R`g) <b>Đúng</b> (hữu hạn chiều). Nếu $f$ đẳng cấu: $M_{\mathcal B'}^{\mathcal B}(f^{-1})M_{\mathcal B}^{\mathcal B'}(f)=M_{\mathcal B}^{\mathcal B}(\mathrm{id})=I$ và tương tự chiều kia ⇒ $A$ khả nghịch. Ngược lại nếu $A$ khả nghịch, ánh xạ $g$ có ma trận $A^{-1}$ (mục 2.3: $M$ là đẳng cấu nên tồn tại $g$) thỏa $M(g\circ f)=A^{-1}A=I=M(\mathrm{id})$ ⇒ $g\circ f=\mathrm{id}$, tương tự $f\circ g=\mathrm{id}$ ⇒ $f$ song ánh.`) +
        A(R`a) Sai; b) Đúng; c) Đúng; d) Đúng; e) Đúng; g) Đúng.`) },

    lt1: { kb: ["1.2", "2.2"], x: XV,
      idea: R`Điểm đối xứng = điểm ban đầu trừ đi <b>hai lần</b> hình chiếu của nó lên pháp tuyến $n=(a,b)$ (vì đi qua đường thẳng rồi đi tiếp một đoạn bằng thế). Ma trận: tính ảnh của $e_1,e_2$.`,
      sol: S(R`Gọi $d:ax_1+bx_2=0$, pháp tuyến $n=(a,b)$. Hình chiếu của $x$ lên phương $n$: $p=\frac{n\cdot x}{n\cdot n}n$; hình chiếu của $x$ lên $d$ là $x-p$.`,
          R`Điểm đối xứng $x'$ thỏa trung điểm $\frac{x+x'}2=x-p$ ⇒ $x'=x-2p=x-2\frac{ax_1+bx_2}{a^2+b^2}(a,b)$.`,
          R`Tuyến tính vì $x\mapsto n\cdot x$ tuyến tính. $f(e_1)=(1,0)-\frac{2a}{a^2+b^2}(a,b)=\frac{(b^2-a^2,\ -2ab)}{a^2+b^2}$; $f(e_2)=\frac{(-2ab,\ a^2-b^2)}{a^2+b^2}$.`,
          R`Kiểm tra với $Ox$ ($a=0,b=1$): $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ ✔; với $y=\sqrt3x$ ($a=\sqrt3,b=-1$): $\frac14\begin{pmatrix}-2&2\sqrt3\\2\sqrt3&2\end{pmatrix}$ ✔ (Bài 9d).`) +
        A(R`$f(x)=x-2\dfrac{ax_1+bx_2}{a^2+b^2}(a,b)$, ma trận $\dfrac1{a^2+b^2}\begin{pmatrix}b^2-a^2&-2ab\\-2ab&a^2-b^2\end{pmatrix}$.`) },
    lt2: { kb: ["1.3"], x: XK,
      idea: R`Dùng tiêu chuẩn không gian con (Chương III, 1.2): lấy hai phần tử, chứng minh tổ hợp tuyến tính của chúng vẫn ở trong tập; tính tuyến tính của $f$ “chuyển” tổ hợp qua $f$.`,
      sol: H(R`(i) $f(W)$`) + S(R`$O=f(O)\in f(W)$ nên $f(W)\neq\varnothing$.`, R`Lấy $y_1=f(x_1)$, $y_2=f(x_2)$ với $x_1,x_2\in W$: $\alpha y_1+\beta y_2=f(\alpha x_1+\beta x_2)$ và $\alpha x_1+\beta x_2\in W$ ($W$ không gian con) ⇒ $\in f(W)$.`) +
        H(R`(ii) $f^{-1}(W')$`) + S(R`$f(O)=O\in W'$ ⇒ $O\in f^{-1}(W')$.`, R`$x_1,x_2\in f^{-1}(W')$ ⇒ $f(\alpha x_1+\beta x_2)=\alpha f(x_1)+\beta f(x_2)\in W'$ ⇒ $\alpha x_1+\beta x_2\in f^{-1}(W')$.`) +
        S(R`Áp dụng (i) với $W=V$: $\operatorname{Im}f=f(V)$ là không gian con; (ii) với $W'=\{O\}$: $\operatorname{Ker}f=f^{-1}(O)$ là không gian con.`) +
        A(R`$f(W)$, $f^{-1}(W')$, $\operatorname{Im}f$, $\operatorname{Ker}f$ đều là không gian con.`) },
    lt3: { kb: ["1.3"], x: XF,
      idea: R`Mấu chốt: $f(x)=f(y)\iff f(x-y)=O\iff x-y\in\operatorname{Ker}f$. Hai ảnh trùng nhau đúng khi hiệu của hai vector rơi vào Ker.`,
      sol: S(R`(⇐ của i) Giả sử $\operatorname{Ker}f=\{O\}$. Nếu $f(x)=f(y)$ thì $f(x-y)=f(x)-f(y)=O$ ⇒ $x-y\in\operatorname{Ker}f$ ⇒ $x=y$ ⇒ đơn ánh.`,
          R`(⇒ của i) Giả sử $f$ đơn ánh. Nếu $x\in\operatorname{Ker}f$ thì $f(x)=O=f(O)$ ⇒ $x=O$ ⇒ $\operatorname{Ker}f=\{O\}$.`,
          R`(ii) $\operatorname{Im}f=V'$ nghĩa là mọi $y\in V'$ có dạng $f(x)$ — đúng định nghĩa toàn ánh.`) +
        A(R`$\operatorname{Ker}f=\{O\}\iff f$ đơn ánh; $\operatorname{Im}f=V'\iff f$ toàn ánh.`) },
    lt4: { kb: ["2.2"], x: XD + "<br>" + XM,
      idea: R`Tính hai vế độc lập rồi so sánh từng tọa độ: vế trái bằng phép nhân ma trận, vế phải bằng định nghĩa của $T$.`,
      sol: S(R`$p=a_0+a_1X+a_2X^2$: $p'=a_1+2a_2X$, $p''=2a_2$.`,
          R`$T(p)=X^2\cdot2a_2-2(a_1+2a_2X)+X(a_0+a_1X+a_2X^2)=-2a_1+(a_0-4a_2)X+(a_1+2a_2)X^2+a_2X^3$.`,
          R`⇒ $T(p)_{\mathcal B'}=(-2a_1,\ a_0-4a_2,\ a_1+2a_2,\ a_2)$.`,
          R`$A\,p_{\mathcal B}=\begin{pmatrix}0&-2&0\\1&0&-4\\0&1&2\\0&0&1\end{pmatrix}\begin{pmatrix}a_0\\a_1\\a_2\end{pmatrix}=\begin{pmatrix}-2a_1\\a_0-4a_2\\a_1+2a_2\\a_2\end{pmatrix}$ — trùng khớp ✔ (đúng công thức $y_{\mathcal B'}=M\,x_{\mathcal B}$ mục 2.2).`) +
        A(R`$A\,p(X)_{\mathcal B}=T(p(X))_{\mathcal B'}=(-2a_1,\ a_0-4a_2,\ a_1+2a_2,\ a_2)$.`) },
    lt5: { kb: ["1.5"], x: XF,
      idea: R`Muốn chứng minh $f^{-1}(\alpha x'+\beta y')=\alpha f^{-1}(x')+\beta f^{-1}(y')$: tính $f$ của vế phải (dùng $f$ tuyến tính) rồi áp $f^{-1}$.`,
      sol: S(R`Cho $x',y'\in V'$, đặt $x=f^{-1}(x')$, $y=f^{-1}(y')$, tức $f(x)=x'$, $f(y)=y'$.`,
          R`$f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)=\alpha x'+\beta y'$ (vì $f$ tuyến tính).`,
          R`Áp $f^{-1}$ hai vế: $\alpha x+\beta y=f^{-1}(\alpha x'+\beta y')$, tức $f^{-1}(\alpha x'+\beta y')=\alpha f^{-1}(x')+\beta f^{-1}(y')$.`) +
        A(R`$f^{-1}$ tuyến tính, nên song ánh tuyến tính là đẳng cấu.`) },

    x1: { kb: ["1.3", "1.5"], x: XG,
      idea: R`Lập ma trận chuẩn, khử Gauss một lần là đọc được cả Ker (nghiệm) lẫn Im (cột trụ). Đẳng cấu ⇔ Ker = 0.`,
      sol: S(R`$A=\begin{pmatrix}1&2&-1\\0&1&1\\1&1&-2\end{pmatrix}$. $D_3-D_1$: $(0,-1,-1)$; $D_3+D_2$: $(0,0,0)$ ⇒ bậc thang $\begin{pmatrix}1&2&-1\\0&1&1\\0&0&0\end{pmatrix}$, hạng 2.`,
          R`Ker: $z=t$, $y=-t$, $x=-2y+z=3t$ ⇒ $\operatorname{Ker}f=L((3,-1,1))$. Thử: $f(3,-1,1)=(3-2-1,\ -1+1,\ 3-1-2)=(0,0,0)$ ✔.`,
          R`Im: cột 1, 2 của $A$: $(1,0,1)$, $(2,1,1)$.`,
          R`$\operatorname{Ker}f\neq\{0\}$ ⇒ không đơn ánh ⇒ không đẳng cấu (và $\det A=0$).`) +
        A(R`$\operatorname{Ker}f=L((3,-1,1))$, $\dim1$; $\operatorname{Im}f=L((1,0,1),(2,1,1))$, $\dim2$; không đẳng cấu.`) },
    x2: { kb: ["2.2", "2.3"], x: XM,
      idea: R`Cách trực tiếp: viết $f(c_j)$ theo $\mathcal C$. Cách công thức: $P^{-1}AP$. Vì ma trận mới chéo, lũy thừa rất dễ: $A^n=PD^nP^{-1}$ (vì $f^n$ có ma trận $A^n$ theo công thức hợp).`,
      sol: S(R`Trực tiếp: $f(1,1)=(2,2)=2c_1$, $f(1,2)=(3,6)=3c_2$ ⇒ $D=M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&0\\0&3\end{pmatrix}$.`,
          R`Công thức: $A=\begin{pmatrix}1&1\\-2&4\end{pmatrix}$, $P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$, $P^{-1}AP=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ ✔.`,
          R`$A=PDP^{-1}$ ⇒ $A^n=PD^nP^{-1}$ (các $P^{-1}P$ ở giữa triệt tiêu) $=\begin{pmatrix}1&1\\1&2\end{pmatrix}\begin{pmatrix}2^n&0\\0&3^n\end{pmatrix}\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$.`,
          R`$=\begin{pmatrix}2^{n+1}-3^n&3^n-2^n\\2^{n+1}-2\cdot3^n&2\cdot3^n-2^n\end{pmatrix}$. Thử $n=1$: $\begin{pmatrix}1&1\\-2&4\end{pmatrix}$ ✔.`) +
        A(R`$M_{\mathcal C}^{\mathcal C}(f)=\operatorname{diag}(2,3)$; $f^n(x,y)=\big((2^{n+1}-3^n)x+(3^n-2^n)y,\ (2^{n+1}-2\cdot3^n)x+(2\cdot3^n-2^n)y\big)$.`) },
    x3: { kb: ["1.4"], x: XG,
      idea: R`So sánh hai hạng (Kronecker–Capelli); nghiệm = một nghiệm riêng + không gian nghiệm thuần nhất có số chiều $n-\operatorname{rank}A$.`,
      sol: S(R`$\left(\begin{array}{rrr|r}1&1&1&3\\1&-1&3&1\end{array}\right)\to\left(\begin{array}{rrr|r}1&1&1&3\\0&-2&2&-2\end{array}\right)$ ⇒ $\operatorname{rank}A=\operatorname{rank}(A\ b)=2$ ⇒ có nghiệm.`,
          R`Nghiệm riêng ($x_3=0$): $x_2=1$, $x_1=2$ ⇒ $x_0=(2,1,0)$.`,
          R`$S_0$: $x_2=x_3$, $x_1=-x_2-x_3=-2x_3$ ⇒ $S_0=L((-2,1,1))$, $\dim=3-2=1$.`,
          R`Hình học: giao của hai mặt phẳng không song song trong $\mathbb R^3$ là một đường thẳng qua $(2,1,0)$, chỉ phương $(-2,1,1)$ — khớp Chương I (chỉ phương = tích có hướng của hai pháp tuyến: $(1,1,1)\times(1,-1,3)=(4,-2,-2)$ cùng phương ✔).`) +
        A(R`$S_b=(2,1,0)+L((-2,1,1))$ — một 1-phẳng (đường thẳng).`) },
    x4: { kb: ["3.2"], x: XM,
      idea: R`$e_i^*$ là các dòng của $P^{-1}$ ($P$ có cột $e_1,e_2$). Để viết $\varphi$ theo cơ sở đối ngẫu chỉ cần tính $\varphi(e_1)$, $\varphi(e_2)$.`,
      sol: S(R`$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $\det P=1$, $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$.`,
          R`$e_1^*(x,y)=2x-y$, $e_2^*(x,y)=-x+y$. Thử: $e_1^*(1,1)=1$, $e_1^*(1,2)=0$, $e_2^*(1,1)=0$, $e_2^*(1,2)=1$ ✔.`,
          R`$\varphi(e_1)=3+5=8$, $\varphi(e_2)=3+10=13$ ⇒ $\varphi=8e_1^*+13e_2^*$ (chứng minh 3.2).`,
          R`Thử: $8(2x-y)+13(-x+y)=3x+5y$ ✔.`) +
        A(R`$e_1^*=2x-y$, $e_2^*=-x+y$; $\varphi=8e_1^*+13e_2^*$.`) },
    x5: { kb: ["3.3", "3.4"], x: XM,
      idea: R`$\,{}^tf(u)=u\circ f$: thay $f(x,y,z)$ vào $u$. Ma trận của $f$ là $A$; vector tọa độ của $u$ trong cơ sở đối ngẫu là $(1,2)$; ma trận $\,{}^tA$ nhân $(1,2)$ phải ra tọa độ của $\,{}^tf(u)$.`,
      sol: S(R`$u=e_1^*+2e_2^*$: $u(a,b)=a+2b$.`,
          R`$\,{}^tf(u)(x,y,z)=u(f(x,y,z))=(x+y)+2(y-z)=x+3y-2z$.`,
          R`$A=\begin{pmatrix}1&1&0\\0&1&-1\end{pmatrix}$, $\,{}^tA\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}1&0\\1&1\\0&-1\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}1\\3\\-2\end{pmatrix}$ — đúng là tọa độ của $x+3y-2z$ trong cơ sở đối ngẫu chính tắc của $(\mathbb R^3)^*$ ✔ (mục 3.4).`) +
        A(R`$\,{}^tf(e_1^*+2e_2^*)=x+3y-2z=e_1^*+3e_2^*-2e_3^*$.`) },
    x6: { kb: ["2.4", "1.3"], x: XK,
      idea: R`Viết hạng của tích như số chiều của ảnh của hợp hai ánh xạ, rồi so sánh với từng ảnh. Ảnh của một không gian con qua ánh xạ tuyến tính có số chiều không vượt quá nó (định lý số chiều áp dụng cho $f$ hạn chế trên không gian con).`,
      sol: S(R`$\operatorname{rank}AB=\dim\operatorname{Im}(L_A\circ L_B)=\dim L_A(\operatorname{Im}L_B)$ (như chứng minh mục 2.4).`,
          R`$L_A(\operatorname{Im}L_B)\subset L_A(K^n)=\operatorname{Im}L_A$ ⇒ $\operatorname{rank}AB\le\operatorname{rank}A$ (không gian con có số chiều không lớn hơn).`,
          R`Áp định lý số chiều cho $L_A$ hạn chế trên $W=\operatorname{Im}L_B$: $\dim L_A(W)=\dim W-\dim(W\cap\operatorname{Ker}L_A)\le\dim W=\operatorname{rank}B$.`) +
        A(R`$\operatorname{rank}AB\le\min(\operatorname{rank}A,\operatorname{rank}B)$.`) },
    x7: { kb: ["1.2", "1.3", "2.3"], x: XV,
      idea: R`Chiếu lên đường có chỉ phương $u=(1,2)$: $x\mapsto\frac{u\cdot x}{u\cdot u}u$. Ker là đường vuông góc, Im là chính đường thẳng; chiếu hai lần không đổi gì nên $P^2=P$.`,
      sol: S(R`$f(x)=\frac{x_1+2x_2}{5}(1,2)$ ⇒ $f(e_1)=\frac15(1,2)$, $f(e_2)=\frac25(1,2)$ ⇒ $P=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$.`,
          R`Ker: $x_1+2x_2=0$ ⇒ $L((-2,1))$ (đường thẳng vuông góc với $y=2x$). Im: $L((1,2))$. $1+1=2$ ✔.`,
          R`$P^2=\frac1{25}\begin{pmatrix}1+4&2+8\\2+8&4+16\end{pmatrix}=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}=P$ ✔ (với mọi $x$, $f(x)$ đã nằm trên đường nên chiếu lần nữa không đổi).`) +
        A(R`$P=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$, $\operatorname{Ker}=L((-2,1))$, $\operatorname{Im}=L((1,2))$, $P^2=P$.`) },
    x8: { kb: ["2.2", "2.3", "1.3"], x: XD,
      idea: R`Ma trận: ảnh của $1,X,X^2$ xếp cột. $D^3$ ứng với $M^3$ (công thức hợp); hoặc lý luận: đạo hàm ba lần đa thức bậc $\le2$ thì ra 0.`,
      sol: S(R`$D(1)=0$, $D(X)=1$, $D(X^2)=2X$ ⇒ $M=\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$.`,
          R`Ker: $P'=0\iff P$ hằng ⇒ $\operatorname{Ker}D=L(1)$. Im: $L(D(1),D(X),D(X^2))=L(1,2X)=\mathbb R_1[X]$. $1+2=3$ ✔.`,
          R`$M^2=\begin{pmatrix}0&0&2\\0&0&0\\0&0&0\end{pmatrix}$, $M^3=O$ ⇒ $D^3=0$ (mục 2.3).`) +
        A(R`$M(D)=\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$, $\operatorname{Ker}D=\mathbb R$, $\operatorname{Im}D=\mathbb R_1[X]$, $D^3=0$.`) }
  };
  C.essay.forEach((q) => { const o = E[q.id]; if (o) Object.assign(q, o); });
})();
