/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 6 (đề tự soạn theo cấu trúc đề mẫu)
   Thứ tự chương: Câu 1–C5 · Câu 2–C3 · Câu 3–C4 · Câu 4–C1 · Câu 5–C0 · Câu 6–C2. Đáp số đã kiểm bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const D = window.DSTT; D.exams = D.exams || [];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const N = (t) => `<div class="callout">${t}</div>`;

  D.exams.push({
    id: 6, title: "Đề số 6", icon: "🏁",
    src: "Đề tự soạn theo cấu trúc đề mẫu — nội dung trong giáo trình Tạ Lê Lợi",
    time: 90, pdf: "de-thi/de6.pdf",
    q: [
      /* ---------------- CÂU 1 — CHƯƠNG 5 ---------------- */
      { n: 1, pts: 1.5, ch: 5, topic: "Phương trình định thức (Vandermonde) – định thức cấp n hai tham số", kb: ["2.1", "2.2", "3.2"],
        q: R`a) Giải phương trình $\begin{vmatrix}1&x&x^2&x^3\\1&1&1&1\\1&2&4&8\\1&3&9&27\end{vmatrix}=0$.<br>b) Cho $a\neq b$. Tính định thức cấp $n$: $\ D_n=\begin{vmatrix}x&a&a&\cdots&a\\b&x&a&\cdots&a\\b&b&x&\cdots&a\\\vdots&\vdots&\vdots&\ddots&\vdots\\b&b&b&\cdots&x\end{vmatrix}$ (trên đường chéo là $x$, phía trên là $a$, phía dưới là $b$).`,
        idea: R`a) Khai triển theo dòng 1 thấy vế trái là đa thức bậc $\le3$ theo $x$; thay $x=1,2,3$ thì có hai dòng bằng nhau. b) Tách cột cuối $=(a,\dots,a,a)^T+(0,\dots,0,x-a)^T$ để có truy hồi $D_n=(x-a)D_{n-1}+a(x-b)^{n-1}$; <b>chuyển vị</b> đổi vai trò $a,b$ mà không đổi định thức ⇒ có thêm một công thức thứ hai; khử $D_{n-1}$.`,
        sol: H(R`a) Phương trình định thức`) + S(
          R`Khai triển theo dòng 1 (mục 3.2): vế trái $=c_0+c_1x+c_2x^2+c_3x^3$ — đa thức bậc $\le3$, với $c_3=(-1)^{1+4}\begin{vmatrix}1&1&1\\1&2&4\\1&3&9\end{vmatrix}=-2$ (Sarrus: $18+4+3-2-12-9=2$).`,
          R`Thay $x=1$: dòng 1 trùng dòng 2 ⇒ định thức bằng 0 (mục 2.2). Tương tự $x=2$ (trùng dòng 3), $x=3$ (trùng dòng 4). Vậy $1,2,3$ là ba nghiệm của đa thức bậc 3 có hệ số cao nhất $-2$.`,
          R`Do đó vế trái $=-2(x-1)(x-2)(x-3)$ (đúng bằng công thức Vandermonde $\prod_{i\lt j}(x_j-x_i)$ với $x_1=x$, $x_2=1$, $x_3=2$, $x_4=3$).`) +
          A(R`a) $x\in\{1;\,2;\,3\}$.`) +
          H(R`b) Định thức $D_n$`) + S(
          R`Tách cột $n$: $(a,\dots,a,x)^T=(a,\dots,a,a)^T+(0,\dots,0,x-a)^T$ ⇒ $D_n=\Delta_n+(x-a)D_{n-1}$ (tính chất (D1), mục 2.2; định thức thứ hai khai triển theo cột cuối).`,
          R`Trong $\Delta_n$ (cột cuối toàn $a$): lấy $D_i-D_n$ với $i\lt n$. Dòng $D_n$ của $\Delta_n$ là $(b,\dots,b,a)$ nên dòng mới $i$ có: các vị trí $j\lt i$ bằng $0$, vị trí $j=i$ bằng $x-b$, vị trí $i\lt j\lt n$ bằng $a-b$, vị trí cuối bằng $0$.`,
          R`Khai triển $\Delta_n$ theo cột cuối (chỉ còn $a$ ở dòng $n$): $\Delta_n=a\cdot(x-b)^{n-1}$ (định thức tam giác trên cấp $n-1$ có đường chéo $x-b$).`,
          R`Vậy $D_n=(x-a)D_{n-1}+a(x-b)^{n-1}$ $\ (1)$. Ma trận chuyển vị có $b$ ở trên, $a$ ở dưới, và $\det{}^tM=\det M$ (mục 2.1) ⇒ đổi vai $a\leftrightarrow b$: $D_n=(x-b)D_{n-1}+b(x-a)^{n-1}$ $\ (2)$.`,
          R`Nhân $(1)$ với $x-b$, $(2)$ với $x-a$ rồi trừ: $(x-b)D_n-(x-a)D_n=a(x-b)^n-b(x-a)^n$ ⇒ $(a-b)D_n=a(x-b)^n-b(x-a)^n$.`,
          R`Kiểm tra $n=1$: $\frac{a(x-b)-b(x-a)}{a-b}=x$ ✓; $n=2$: $\frac{a(x-b)^2-b(x-a)^2}{a-b}=x^2-ab$ ✓.`) +
          A(R`b) $D_n=\dfrac{a(x-b)^n-b(x-a)^n}{a-b}$.`),
        rubric: [[R`Câu a: lập luận đa thức bậc 3 / Vandermonde, ra 3 nghiệm`, 0.5], [R`Tách cột, công thức truy hồi (1)`, 0.5], [R`Dùng chuyển vị có (2), khử ra $D_n$`, 0.5]] },

      /* ---------------- CÂU 2 — CHƯƠNG 3 ---------------- */
      { n: 2, pts: 2, ch: 3, topic: "Không gian con của không gian ma trận: tổng, giao, tổng trực tiếp", kb: ["1.2", "2.3", "3.1", "3.2"],
        q: R`Trong không gian $M_2(\mathbb R)$ các ma trận vuông cấp 2, cho $W_1=\{A:\ {}^tA=A\}$ (ma trận đối xứng) và $W_2=\{A:\ \operatorname{tr}A=0\}$ (vết bằng 0).<br>a) Chứng minh $W_1$, $W_2$ là các không gian con của $M_2(\mathbb R)$. Tìm cơ sở và số chiều của chúng.<br>b) Tìm cơ sở và số chiều của $W_1\cap W_2$ và $W_1+W_2$. Tổng $W_1+W_2$ có phải là tổng trực tiếp không?<br>c) Cho $W_3=\{A:\ {}^tA=-A\}$. Chứng minh $M_2(\mathbb R)=W_1\oplus W_3$.`,
        idea: R`Cả ba điều kiện đều <b>tuyến tính</b> theo $A$ ($\,{}^t(\alpha A+\beta B)=\alpha{}^tA+\beta{}^tB$, $\operatorname{tr}$ tuyến tính) nên cho không gian con. Viết ma trận tổng quát thỏa điều kiện rồi tách theo các tham số tự do để có cơ sở. Tổng: dùng công thức số chiều; tổng trực tiếp ⇔ giao bằng $\{0\}$.`,
        sol: H(R`a) Không gian con, cơ sở, số chiều`) + S(
          R`$0\in W_1$; nếu $\,{}^tA=A$, $\,{}^tB=B$ thì $\,{}^t(\alpha A+\beta B)=\alpha A+\beta B$ ⇒ $W_1$ là không gian con. Tương tự $\operatorname{tr}(\alpha A+\beta B)=\alpha\operatorname{tr}A+\beta\operatorname{tr}B=0$ ⇒ $W_2$ là không gian con (mục 1.2).`,
          R`$A\in W_1\iff A=\begin{pmatrix}a&b\\b&d\end{pmatrix}=a\begin{pmatrix}1&0\\0&0\end{pmatrix}+b\begin{pmatrix}0&1\\1&0\end{pmatrix}+d\begin{pmatrix}0&0\\0&1\end{pmatrix}$. Ba ma trận này ĐLTT (tổ hợp bằng 0 ⇒ $a=b=d=0$) ⇒ cơ sở $\{E_{11},\ E_{12}+E_{21},\ E_{22}\}$, $\dim W_1=3$.`,
          R`$A\in W_2\iff A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}=a(E_{11}-E_{22})+bE_{12}+cE_{21}$ ⇒ cơ sở $\{E_{11}-E_{22},\ E_{12},\ E_{21}\}$, $\dim W_2=3$.`) +
          A(R`a) $\dim W_1=\dim W_2=3$ với các cơ sở như trên.`) +
          H(R`b) Giao và tổng`) + S(
          R`$A\in W_1\cap W_2\iff A=\begin{pmatrix}a&b\\b&-a\end{pmatrix}=a(E_{11}-E_{22})+b(E_{12}+E_{21})$ ⇒ cơ sở $\{E_{11}-E_{22},\ E_{12}+E_{21}\}$, $\dim(W_1\cap W_2)=2$.`,
          R`Công thức số chiều (mục 3.2): $\dim(W_1+W_2)=3+3-2=4=\dim M_2(\mathbb R)$ ⇒ $W_1+W_2=M_2(\mathbb R)$, cơ sở $\{E_{11},E_{12},E_{21},E_{22}\}$.`,
          R`$W_1\cap W_2\neq\{0\}$ ⇒ tổng <b>không</b> là tổng trực tiếp (mục 3.1).`) +
          A(R`b) $\dim(W_1\cap W_2)=2$; $W_1+W_2=M_2(\mathbb R)$ (4 chiều); không phải tổng trực tiếp.`) +
          H(R`c) $M_2(\mathbb R)=W_1\oplus W_3$`) + S(
          R`$W_3$ là không gian con (lập luận như a); $\,{}^tA=-A\iff A=\begin{pmatrix}0&b\\-b&0\end{pmatrix}=b(E_{12}-E_{21})$ ⇒ $\dim W_3=1$.`,
          R`$A\in W_1\cap W_3$ ⇒ $A={}^tA=-A$ ⇒ $2A=0$ ⇒ $A=0$. Vậy $W_1\cap W_3=\{0\}$ và $\dim(W_1+W_3)=3+1-0=4$ ⇒ $W_1+W_3=M_2(\mathbb R)$.`,
          R`Kết luận $M_2(\mathbb R)=W_1\oplus W_3$; cụ thể mỗi $A=\underbrace{\tfrac12(A+{}^tA)}_{\in W_1}+\underbrace{\tfrac12(A-{}^tA)}_{\in W_3}$.`) +
          A(R`c) $M_2(\mathbb R)=W_1\oplus W_3$.`),
        rubric: [[R`Chứng minh $W_1$, $W_2$ là không gian con`, 0.25], [R`Cơ sở, số chiều $W_1$, $W_2$`, 0.5], [R`$W_1\cap W_2$ và $W_1+W_2$, kết luận không trực tiếp`, 0.75], [R`Câu c`, 0.5]] },

      /* ---------------- CÂU 3 — CHƯƠNG 4 ---------------- */
      { n: 3, pts: 1.5, ch: 4, topic: "Không gian đối ngẫu: cơ sở đối ngẫu, biểu diễn phiếm hàm", kb: ["3.1", "3.2"],
        q: R`Trong $\mathbb R^3$ cho $\mathcal B=\{u_1=(1,1,0),\ u_2=(0,1,1),\ u_3=(1,2,2)\}$.<br>a) Chứng minh $\mathcal B$ là cơ sở của $\mathbb R^3$ và tìm cơ sở đối ngẫu $\mathcal B^*=\{u_1^*,u_2^*,u_3^*\}$.<br>b) Biểu diễn phiếm hàm $\varphi(x,y,z)=2x-y+3z$ theo cơ sở $\mathcal B^*$.<br>c) Tìm phiếm hàm tuyến tính $\psi$ trên $\mathbb R^3$ thỏa $\psi(u_1)=1$, $\psi(u_2)=-1$, $\psi(u_3)=2$.`,
        idea: R`$u_i^*$ là phiếm hàm “lấy tọa độ thứ $i$ trong $\mathcal B$”: $u_i^*(u_j)=\delta_{ij}$ (mục 3.2). Giải $(x,y,z)=\alpha u_1+\beta u_2+\gamma u_3$ là có ngay $u_1^*=\alpha$, $u_2^*=\beta$, $u_3^*=\gamma$ (chúng là các dòng của $P^{-1}$). Mọi phiếm hàm: $\varphi=\sum_i\varphi(u_i)\,u_i^*$.`,
        sol: H(R`a) Cơ sở đối ngẫu`) + S(
          R`$\det(u_1,u_2,u_3)=\begin{vmatrix}1&0&1\\1&1&2\\0&1&2\end{vmatrix}=1(2-2)-0+1(1-0)=1\neq0$ ⇒ $\mathcal B$ là cơ sở.`,
          R`Giải $(x,y,z)=\alpha u_1+\beta u_2+\gamma u_3$: $\alpha+\gamma=x$; $\alpha+\beta+2\gamma=y$; $\beta+2\gamma=z$.`,
          R`Trừ phương trình 2 cho 3: $\alpha=y-z$. Khi đó $\gamma=x-\alpha=x-y+z$; $\beta=z-2\gamma=-2x+2y-z$.`,
          R`Theo định nghĩa (mục 3.2), $u_1^*(x,y,z)=\alpha$, $u_2^*(x,y,z)=\beta$, $u_3^*(x,y,z)=\gamma$.`,
          R`Kiểm tra $u_i^*(u_j)=\delta_{ij}$: $u_1^*(u_1)=1-0=1$, $u_1^*(u_2)=1-1=0$, $u_1^*(u_3)=2-2=0$; $u_2^*(u_2)=0+2-1=1$; $u_3^*(u_3)=1-2+2=1$; … ✓.`) +
          A(R`a) $u_1^*(x,y,z)=y-z$; $\ u_2^*(x,y,z)=-2x+2y-z$; $\ u_3^*(x,y,z)=x-y+z$.`) +
          H(R`b) Biểu diễn $\varphi$`) + S(
          R`$\varphi(u_1)=2-1+0=1$; $\varphi(u_2)=0-1+3=2$; $\varphi(u_3)=2-2+6=6$.`,
          R`$\varphi=\varphi(u_1)u_1^*+\varphi(u_2)u_2^*+\varphi(u_3)u_3^*=u_1^*+2u_2^*+6u_3^*$ <span class="why">(hai phiếm hàm tuyến tính bằng nhau khi bằng nhau trên một cơ sở)</span>.`,
          R`Thử: $(y-z)+2(-2x+2y-z)+6(x-y+z)=2x-y+3z$ ✓.`) +
          A(R`b) $\varphi=u_1^*+2u_2^*+6u_3^*$.`) +
          H(R`c) Phiếm hàm $\psi$`) + S(
          R`$\psi=\psi(u_1)u_1^*+\psi(u_2)u_2^*+\psi(u_3)u_3^*=u_1^*-u_2^*+2u_3^*$.`,
          R`$\psi(x,y,z)=(y-z)-(-2x+2y-z)+2(x-y+z)=4x-3y+2z$. Thử: $\psi(u_1)=4-3=1$ ✓, $\psi(u_2)=-3+2=-1$ ✓, $\psi(u_3)=4-6+4=2$ ✓.`) +
          A(R`c) $\psi(x,y,z)=4x-3y+2z$.`),
        rubric: [[R`Chứng minh cơ sở`, 0.25], [R`Cơ sở đối ngẫu đúng`, 0.5], [R`Biểu diễn $\varphi$`, 0.25], [R`Tìm $\psi$`, 0.5]] },

      /* ---------------- CÂU 4 — CHƯƠNG 1 ---------------- */
      { n: 4, pts: 1.5, ch: 1, topic: "Đường thẳng cắt hai đường thẳng chéo nhau", kb: ["3.6", "3.7", "4.1", "4.2", "4.3"],
        q: R`Trong không gian $Oxyz$ cho hai đường thẳng $d_1:\ \begin{cases}x=1+t\\y=2t\\z=3-t\end{cases}$, $\ d_2:\ \begin{cases}x=2+s\\y=1-s\\z=2s\end{cases}$ và điểm $M(5;0;1)$.<br>a) Chứng minh $d_1$ và $d_2$ chéo nhau. Viết phương trình mặt phẳng $(P)$ chứa $d_1$ và song song với $d_2$.<br>b) Viết phương trình đường thẳng $\Delta$ đi qua $M$ và cắt cả $d_1$ lẫn $d_2$.<br>c) Viết phương trình đường thẳng song song với trục $Oz$ và cắt cả $d_1$ lẫn $d_2$.`,
        idea: R`Chéo nhau ⇔ tích hỗn hợp khác 0. Mặt phẳng chứa $d_1$, song song $d_2$: pháp tuyến $[\vec u_1,\vec u_2]$. Đường qua $M$ cắt $d_1$, $d_2$: nằm trong mặt phẳng $(\alpha)$ qua $M$ chứa $d_1$ ⇒ cắt $d_2$ tại giao điểm $N$ của $d_2$ với $(\alpha)$, và $\Delta=MN$. Câu c: lấy hai điểm trên $d_1$, $d_2$ theo tham số, ép vector nối chúng cùng phương $(0;0;1)$.`,
        sol: H(R`a) Chéo nhau và mặt phẳng $(P)$`) + S(
          R`$d_1$ qua $A_1(1;0;3)$, $\vec u_1=(1;2;-1)$; $d_2$ qua $A_2(2;1;0)$, $\vec u_2=(1;-1;2)$.`,
          R`$[\vec u_1,\vec u_2]=\left(\begin{vmatrix}2&-1\\-1&2\end{vmatrix};\begin{vmatrix}-1&1\\2&1\end{vmatrix};\begin{vmatrix}1&2\\1&-1\end{vmatrix}\right)=(3;-3;-3)$; $\overrightarrow{A_1A_2}=(1;1;-3)$; tích hỗn hợp $=3-3+9=9\neq0$ ⇒ chéo nhau (mục 3.7).`,
          R`$(P)$ qua $A_1$, pháp tuyến $\frac13[\vec u_1,\vec u_2]=(1;-1;-1)$: $(x-1)-y-(z-3)=0\iff x-y-z+2=0$. Vì $A_2$: $2-1-0+2=3\neq0$ nên $d_2\not\subset(P)$, do đó $d_2\parallel(P)$ ✓.`) +
          A(R`a) Chéo nhau; $(P):\ x-y-z+2=0$.`) +
          H(R`b) Đường thẳng $\Delta$ qua $M$`) + S(
          R`Mặt phẳng $(\alpha)$ qua $M$ chứa $d_1$: $\overrightarrow{A_1M}=(4;0;-2)$, pháp tuyến $[\vec u_1,\overrightarrow{A_1M}]=\left(\begin{vmatrix}2&-1\\0&-2\end{vmatrix};\begin{vmatrix}-1&1\\-2&4\end{vmatrix};\begin{vmatrix}1&2\\4&0\end{vmatrix}\right)=(-4;-2;-8)\parallel(2;1;4)$.`,
          R`$(\alpha):\ 2(x-1)+y+4(z-3)=0\iff2x+y+4z-14=0$ (thử $M$: $10+0+4-14=0$ ✓).`,
          R`Giao của $d_2$ với $(\alpha)$: $2(2+s)+(1-s)+8s-14=9s-9=0\Rightarrow s=1$ ⇒ $N(3;0;2)$.`,
          R`$\Delta=MN$: chỉ phương $\overrightarrow{MN}=(-2;0;1)$. $\Delta$ không song song $d_1$ và cùng nằm trong $(\alpha)$ nên cắt $d_1$: tại $k=2$ được $(1;0;3)=A_1\in d_1$ ✓.`) +
          A(R`b) $\Delta:\ x=5-2k,\ y=0,\ z=1+k$ (cắt $d_1$ tại $(1;0;3)$, cắt $d_2$ tại $(3;0;2)$).`) +
          H(R`c) Đường thẳng song song $Oz$`) + S(
          R`Lấy $P_1(1+t;2t;3-t)\in d_1$, $P_2(2+s;1-s;2s)\in d_2$. $\overrightarrow{P_1P_2}\parallel(0;0;1)$ ⇔ hoành độ và tung độ bằng nhau: $1+t=2+s$, $2t=1-s$.`,
          R`Từ $s=t-1$: $2t=2-t\Rightarrow t=\frac23$, $s=-\frac13$ ⇒ $P_1\big(\frac53;\frac43;\frac73\big)$, $P_2\big(\frac53;\frac43;-\frac23\big)$ (khác nhau nên xác định một đường thẳng).`) +
          A(R`c) $x=\dfrac53,\ y=\dfrac43,\ z=k$ ($k\in\mathbb R$).`),
        rubric: [[R`Chéo nhau (tích hỗn hợp)`, 0.25], [R`Mặt phẳng $(P)$`, 0.25], [R`Mặt phẳng $(\alpha)$ và điểm $N$`, 0.5], [R`Phương trình $\Delta$`, 0.25], [R`Câu c`, 0.25]] },

      /* ---------------- CÂU 5 — CHƯƠNG 0 ---------------- */
      { n: 5, pts: 1.5, ch: 0, topic: "Nghiệm hữu tỉ, phân tích trên ℚ, ℝ, ℂ – định lý Viète", kb: ["3.5", "3.6", "3.7", "3.8"],
        q: R`a) Tìm các nghiệm hữu tỉ của đa thức $P(x)=2x^4-x^3-2x^2+13x-6$. Phân tích $P(x)$ thành tích các đa thức bất khả quy trên $\mathbb R$ và trên $\mathbb C$.<br>b) Gọi $x_1,x_2,x_3$ là ba nghiệm phức của phương trình $x^3-2x^2+3x-5=0$. Tính $S_2=x_1^2+x_2^2+x_3^2$, $\ S_3=x_1^3+x_2^3+x_3^3$ và $T=\dfrac1{x_1^2}+\dfrac1{x_2^2}+\dfrac1{x_3^2}$.`,
        idea: R`Nghiệm hữu tỉ $\frac pq$ (tối giản) của đa thức hệ số nguyên phải có $p\mid a_0=-6$, $q\mid a_n=2$ (mục 3.8) ⇒ thử các ứng viên bằng sơ đồ Horner. Câu b: không giải phương trình! Dùng Viète $\sigma_1,\sigma_2,\sigma_3$ và các đẳng thức đối xứng; với $S_3$ dùng chính phương trình: $x_i^3=2x_i^2-3x_i+5$.`,
        sol: H(R`a) Nghiệm hữu tỉ và phân tích`) + S(
          R`Ứng viên: $\pm1,\pm2,\pm3,\pm6,\pm\frac12,\pm\frac32$. Thử: $P(1)=6\neq0$, $P(-1)=-18\ne0$; $P\big(\frac12\big)=\frac18-\frac18-\frac12+\frac{13}2-6=0$ ✓; $P(-2)=32+8-8-26-6=0$ ✓.`,
          R`Horner chia cho $x-\frac12$ (hệ số $2,-1,-2,13,-6$): $2;\ 0;\ -2;\ 12;\ 0$ ⇒ thương $2x^3-2x+12$. Chia tiếp cho $x+2$: $2;\ -4;\ 6;\ 0$ ⇒ thương $2x^2-4x+6=2(x^2-2x+3)$.`,
          R`$P=\big(x-\tfrac12\big)(x+2)\cdot2(x^2-2x+3)=(2x-1)(x+2)(x^2-2x+3)$. Tam thức $x^2-2x+3$ có $\Delta'=1-3=-2\lt0$ ⇒ vô nghiệm thực ⇒ $P$ chỉ có 2 nghiệm hữu tỉ là $\frac12$ và $-2$.`,
          R`Trên $\mathbb R$: $x^2-2x+3$ bất khả quy (mục 3.7). Trên $\mathbb C$: nghiệm $1\pm i\sqrt2$ (mục 3.6).`) +
          A(R`a) Nghiệm hữu tỉ: $\frac12;\ -2$. $\ \mathbb R$: $P=(2x-1)(x+2)(x^2-2x+3)$; $\ \mathbb C$: $P=2\big(x-\frac12\big)(x+2)(x-1-i\sqrt2)(x-1+i\sqrt2)$.`) +
          H(R`b) Các tổng đối xứng`) + S(
          R`Viète (mục 3.6): $\sigma_1=x_1+x_2+x_3=2$; $\sigma_2=x_1x_2+x_2x_3+x_3x_1=3$; $\sigma_3=x_1x_2x_3=5$.`,
          R`$S_2=\sigma_1^2-2\sigma_2=4-6=-2$ <span class="why">(âm được vì có hai nghiệm phức không thực)</span>.`,
          R`Mỗi nghiệm thỏa $x_i^3=2x_i^2-3x_i+5$. Cộng ba đẳng thức: $S_3=2S_2-3\sigma_1+15=-4-6+15=5$.`,
          R`$T=\dfrac{x_2^2x_3^2+x_3^2x_1^2+x_1^2x_2^2}{(x_1x_2x_3)^2}$; tử số $=\sigma_2^2-2\sigma_1\sigma_3=9-20=-11$ ⇒ $T=-\dfrac{11}{25}$.`) +
          A(R`b) $S_2=-2$; $\ S_3=5$; $\ T=-\dfrac{11}{25}$.`),
        x: R`<b>Hằng đẳng thức (lớp 8):</b> $(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$; áp dụng cho $a=x_2x_3$, $b=x_3x_1$, $c=x_1x_2$: $(ab+bc+ca)=x_1x_2x_3(x_1+x_2+x_3)=\sigma_3\sigma_1$.`,
        rubric: [[R`Ứng viên nghiệm hữu tỉ, tìm $\frac12$, $-2$`, 0.25], [R`Phân tích trên $\mathbb R$, $\mathbb C$`, 0.5], [R`$S_2$, $S_3$`, 0.5], [R`$T$`, 0.25]] },

      /* ---------------- CÂU 6 — CHƯƠNG 2 ---------------- */
      { n: 6, pts: 2, ch: 2, topic: "Ma trận giao hoán – phương trình ma trận X² = A", kb: ["2.3", "2.6"],
        q: R`Cho ma trận $A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$.<br>a) Tìm tất cả các ma trận $X\in M_3(\mathbb R)$ giao hoán với $A$, tức là $AX=XA$.<br>b) Tìm tất cả các ma trận $X\in M_3(\mathbb R)$ thỏa mãn $X^2=A$.`,
        idea: R`$A=I+N$ với $N$ lũy linh; $AX=XA\iff NX=XN$. Nhân $N$ bên trái làm <b>dịch các dòng lên</b>, nhân bên phải làm <b>dịch các cột sang phải</b> ⇒ so sánh từng phần tử. Câu b: nếu $X^2=A$ thì $XA=X^3=AX$ — tức $X$ giao hoán với $A$, nên $X$ có dạng ở câu a; chỉ còn giải hệ ba ẩn.`,
        sol: H(R`a) Ma trận giao hoán với $A$`) + S(
          R`$A=I+N$, $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$. Vì $IX=XI$ nên $AX=XA\iff NX=XN$.`,
          R`Với $X=(x_{ij})$: $NX=\begin{pmatrix}x_{21}&x_{22}&x_{23}\\x_{31}&x_{32}&x_{33}\\0&0&0\end{pmatrix}$, $\ XN=\begin{pmatrix}0&x_{11}&x_{12}\\0&x_{21}&x_{22}\\0&x_{31}&x_{32}\end{pmatrix}$ (mục 2.3).`,
          R`So sánh: $x_{21}=0$, $x_{22}=x_{11}$, $x_{23}=x_{12}$; $x_{31}=0$, $x_{32}=x_{21}=0$, $x_{33}=x_{22}=x_{11}$; dòng 3: $x_{31}=x_{32}=0$ (đã có).`,
          R`Đặt $x_{11}=a$, $x_{12}=b$, $x_{13}=c$ tự do: $X=\begin{pmatrix}a&b&c\\0&a&b\\0&0&a\end{pmatrix}=aI+bN+cN^2$.`) +
          A(R`a) $X=\begin{pmatrix}a&b&c\\0&a&b\\0&0&a\end{pmatrix}$, $a,b,c\in\mathbb R$ tùy ý.`) +
          H(R`b) Giải $X^2=A$`) + S(
          R`Nếu $X^2=A$ thì $XA=X\cdot X^2=X^3=X^2\cdot X=AX$ ⇒ theo câu a, $X=aI+bN+cN^2$.`,
          R`$I,N,N^2$ giao hoán với nhau và $N^3=0$ ⇒ $X^2=a^2I+2abN+(b^2+2ac)N^2$ <span class="why">(khai triển như bình phương một tổng, bỏ các số hạng chứa $N^3$, $N^4$ — mục 2.6)</span>.`,
          R`$X^2=A=I+N$ ⇔ (vì $I,N,N^2$ ĐLTT) $a^2=1$, $2ab=1$, $b^2+2ac=0$.`,
          R`$a=1$: $b=\frac12$, $c=-\frac{b^2}{2a}=-\frac18$. $\ a=-1$: $b=-\frac12$, $c=\frac18$.`,
          R`Thử: $\big(I+\frac12N-\frac18N^2\big)^2=I+N+\big(\frac14-\frac14\big)N^2=I+N$ ✓.`) +
          A(R`b) Có đúng hai ma trận: $X=\pm\begin{pmatrix}1&\frac12&-\frac18\\0&1&\frac12\\0&0&1\end{pmatrix}$.`) +
          N(R`💡 So sánh với khai triển $\sqrt{1+t}=1+\frac12t-\frac18t^2+\cdots$: thay $t=N$ (với $N^3=0$) ra đúng nghiệm trên.`),
        x: R`<b>Hằng đẳng thức (lớp 8):</b> $(a+b+c)^2=a^2+b^2+c^2+2ab+2bc+2ca$ — dùng được cho ma trận khi các số hạng giao hoán với nhau.`,
        rubric: [[R`Tính $NX$, $XN$ đúng`, 0.5], [R`Kết luận dạng $X$ ở câu a`, 0.5], [R`Lập luận $X$ giao hoán với $A$`, 0.25], [R`Hệ $a^2=1$, $2ab=1$, $b^2+2ac=0$`, 0.5], [R`Hai nghiệm`, 0.25]] }
    ]
  });
})();
