/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 4 (đề tự soạn theo cấu trúc đề mẫu)
   Thứ tự chương: Câu 1–C3 · Câu 2–C4 · Câu 3–C5 · Câu 4–C0 · Câu 5–C2 · Câu 6–C1. Đáp số đã kiểm bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const D = window.DSTT; D.exams = D.exams || [];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const N = (t) => `<div class="callout">${t}</div>`;

  D.exams.push({
    id: 4, title: "Đề số 4", icon: "🔁",
    src: "Đề tự soạn theo cấu trúc đề mẫu — nội dung trong giáo trình Tạ Lê Lợi",
    time: 90, pdf: "de-thi/de4.pdf",
    q: [
      /* ---------------- CÂU 1 — CHƯƠNG 3 ---------------- */
      { n: 1, pts: 1.5, ch: 3, topic: "Ma trận chuyển cơ sở – công thức đổi tọa độ", kb: ["2.4", "2.5"],
        q: R`Trong $\mathbb R^3$ cho hai hệ vector $\mathcal B=\{u_1=(1,1,0),\ u_2=(0,1,1),\ u_3=(1,1,1)\}$ và $\mathcal B'=\{v_1=(1,1,2),\ v_2=(1,2,1),\ v_3=(1,2,2)\}$.<br>a) Chứng minh $\mathcal B$ và $\mathcal B'$ đều là cơ sở của $\mathbb R^3$. Tìm ma trận chuyển $T$ từ cơ sở $\mathcal B$ sang cơ sở $\mathcal B'$.<br>b) Vector $x$ có tọa độ trong cơ sở $\mathcal B$ là $(1;\,2;\,-1)$. Tìm $x$ và tọa độ của $x$ trong cơ sở $\mathcal B'$.`,
        idea: R`Ma trận chuyển $T$ từ $\mathcal B$ sang $\mathcal B'$ có <b>cột $j$ = tọa độ của $v_j$ trong $\mathcal B$</b>; tìm cả ba cột cùng lúc bằng Gauss–Jordan $(u_1\,u_2\,u_3\mid v_1\,v_2\,v_3)\to(I\mid T)$ (các vector viết thành cột). Công thức đổi tọa độ: $[x]_{\mathcal B}=T\,[x]_{\mathcal B'}$.`,
        sol: H(R`a) Cơ sở và ma trận chuyển`) + S(
          R`$\det(u_1,u_2,u_3)=\begin{vmatrix}1&0&1\\1&1&1\\0&1&1\end{vmatrix}=1(1-1)-0+1(1-0)=1\neq0$; $\ \det(v_1,v_2,v_3)=\begin{vmatrix}1&1&1\\1&2&2\\2&1&2\end{vmatrix}=1(4-2)-1(2-4)+1(1-4)=1\neq0$ ⇒ mỗi hệ gồm 3 vector ĐLTT trong $\mathbb R^3$ ⇒ là cơ sở (Mệnh đề 2.4).`,
          R`Lập $\left(\begin{array}{ccc|ccc}1&0&1&1&1&1\\1&1&1&1&2&2\\0&1&1&2&1&2\end{array}\right)$ (cột = các vector $u_j$ rồi $v_j$).`,
          R`$D_2-D_1$: $(0\ 1\ 0\mid0\ 1\ 1)$. Rồi $D_3-D_2$: $(0\ 0\ 1\mid2\ 0\ 1)$. Rồi $D_1-D_3$: $(1\ 0\ 0\mid-1\ 1\ 0)$.`,
          R`Vế trái là $I_3$ ⇒ vế phải là $T$. Kiểm tra cột 1: $-u_1+0u_2+2u_3=(-1+2,\,-1+2,\,0+2)=(1,1,2)=v_1$ ✓.`) +
          A(R`a) $T=\begin{pmatrix}-1&1&0\\0&1&1\\2&0&1\end{pmatrix}$.`) +
          H(R`b) Tìm $x$ và $[x]_{\mathcal B'}$`) + S(
          R`$x=1\cdot u_1+2u_2-u_3=(1+0-1,\ 1+2-1,\ 0+2-1)=(0,2,1)$.`,
          R`$[x]_{\mathcal B}=T[x]_{\mathcal B'}$ ⇒ giải $T\,y=(1,2,-1)^T$: $-y_1+y_2=1$; $y_2+y_3=2$; $2y_1+y_3=-1$.`,
          R`Từ phương trình 1: $y_2=1+y_1$; phương trình 2: $y_3=2-y_2=1-y_1$; phương trình 3: $2y_1+1-y_1=-1\Rightarrow y_1=-2$, $y_2=-1$, $y_3=3$.`,
          R`(Tương đương $[x]_{\mathcal B'}=T^{-1}[x]_{\mathcal B}$ với $T^{-1}=\begin{pmatrix}1&-1&1\\2&-1&1\\-2&2&-1\end{pmatrix}$.) Thử: $-2v_1-v_2+3v_3=(-2-1+3,\,-2-2+6,\,-4-1+6)=(0,2,1)$ ✓.`) +
          A(R`b) $x=(0,2,1)$; $[x]_{\mathcal B'}=(-2;\,-1;\,3)$.`) +
          N(R`⚠️ Bẫy: đừng nhầm chiều. $T$ đổi tọa độ <b>mới → cũ</b>: $[x]_{\mathcal B}=T[x]_{\mathcal B'}$. Muốn tọa độ trong cơ sở mới phải dùng $T^{-1}$ (hoặc giải hệ).`),
        rubric: [[R`Chứng minh hai hệ là cơ sở`, 0.25], [R`Tìm đúng $T$`, 0.5], [R`Tìm $x$`, 0.25], [R`Tìm đúng $[x]_{\mathcal B'}$`, 0.5]] },

      /* ---------------- CÂU 2 — CHƯƠNG 4 ---------------- */
      { n: 2, pts: 1.5, ch: 4, topic: "Ánh xạ tuyến tính xác định bởi giá trị trên cơ sở – đẳng cấu, ánh xạ ngược", kb: ["1.5", "2.1", "2.2", "2.3"],
        q: R`Cho $f:\mathbb R^3\to\mathbb R^3$ là ánh xạ tuyến tính thỏa $f(1,1,0)=(3,1,3)$, $f(0,1,1)=(2,2,3)$, $f(1,0,1)=(1,1,2)$.<br>a) Tìm biểu thức $f(x,y,z)$ và ma trận của $f$ trong cơ sở chính tắc.<br>b) Chứng minh $f$ là một đẳng cấu tuyến tính và tìm $f^{-1}(x,y,z)$.`,
        idea: R`$\{(1,1,0),(0,1,1),(1,0,1)\}$ là một cơ sở nên $f$ được xác định duy nhất (mục 2.1). Viết $(x,y,z)=\alpha u_1+\beta u_2+\gamma u_3$, khi đó $f(x,y,z)=\alpha f(u_1)+\beta f(u_2)+\gamma f(u_3)$. $f$ đẳng cấu ⇔ ma trận vuông khả nghịch ⇔ $\det\neq0$; ma trận của $f^{-1}$ là $A^{-1}$.`,
        sol: H(R`a) Biểu thức của $f$`) + S(
          R`Đặt $u_1=(1,1,0)$, $u_2=(0,1,1)$, $u_3=(1,0,1)$; $\det(u_1,u_2,u_3)=2\neq0$ ⇒ cơ sở, nên $f$ được xác định duy nhất (mục 2.1).`,
          R`Giải $(x,y,z)=\alpha u_1+\beta u_2+\gamma u_3$: $\alpha+\gamma=x$, $\alpha+\beta=y$, $\beta+\gamma=z$. Cộng ba phương trình: $\alpha+\beta+\gamma=\frac{x+y+z}2$ ⇒ $\alpha=\dfrac{x+y-z}2$, $\beta=\dfrac{-x+y+z}2$, $\gamma=\dfrac{x-y+z}2$.`,
          R`$f(x,y,z)=\alpha(3,1,3)+\beta(2,2,3)+\gamma(1,1,2)$. Thành phần 1: $3\alpha+2\beta+\gamma=\frac{3(x+y-z)+2(-x+y+z)+(x-y+z)}2=\frac{2x+4y}2=x+2y$.`,
          R`Thành phần 2: $\alpha+2\beta+\gamma=\frac{(x+y-z)+2(-x+y+z)+(x-y+z)}2=\frac{2y+2z}2=y+z$. Thành phần 3: $3\alpha+3\beta+2\gamma=\frac{2x+4y+2z}2=x+2y+z$.`,
          R`Kiểm tra: $f(1,1,0)=(3,1,3)$ ✓, $f(0,1,1)=(2,2,3)$ ✓, $f(1,0,1)=(1,1,2)$ ✓.`) +
          A(R`a) $f(x,y,z)=(x+2y,\ y+z,\ x+2y+z)$; $A=\begin{pmatrix}1&2&0\\0&1&1\\1&2&1\end{pmatrix}$.`) +
          H(R`b) Đẳng cấu và ánh xạ ngược`) + S(
          R`$\det A=1(1-2)-2(0-1)+0=1\neq0$ ⇒ $A$ khả nghịch ⇒ $\operatorname{Ker}f=\{0\}$, $f$ đơn ánh, và theo định lý số chiều $f$ toàn ánh ⇒ $f$ là đẳng cấu (mục 1.5).`,
          R`Tìm $A^{-1}$ (Gauss–Jordan hoặc phụ hợp): $(A\mid I)$: $D_3-D_1$: $(0\ 0\ 1\mid-1\ 0\ 1)$; $D_2-D_3$: $(0\ 1\ 0\mid1\ 1\ -1)$; $D_1-2D_2$: $(1\ 0\ 0\mid-1\ -2\ 2)$ ⇒ $A^{-1}=\begin{pmatrix}-1&-2&2\\1&1&-1\\-1&0&1\end{pmatrix}$.`,
          R`Ma trận của $f^{-1}$ là $A^{-1}$ (mục 2.3) ⇒ $f^{-1}(x,y,z)=(-x-2y+2z,\ x+y-z,\ -x+z)$.`,
          R`Thử: $f^{-1}(1,0,0)=(-1,1,-1)$ và $f(-1,1,-1)=(-1+2,\ 1-1,\ -1+2-1)=(1,0,0)$ ✓.`) +
          A(R`b) $f$ là đẳng cấu; $f^{-1}(x,y,z)=(-x-2y+2z,\ x+y-z,\ -x+z)$.`),
        rubric: [[R`Biểu diễn $(x,y,z)$ theo cơ sở`, 0.25], [R`Biểu thức $f$ và ma trận đúng`, 0.5], [R`Lập luận đẳng cấu`, 0.25], [R`$f^{-1}$ đúng`, 0.5]] },

      /* ---------------- CÂU 3 — CHƯƠNG 5 ---------------- */
      { n: 3, pts: 2, ch: 5, topic: "Ma trận phụ hợp và ma trận ngược có tham số", kb: ["2.3", "3.2", "4.1"],
        q: R`Cho ma trận $A=\begin{pmatrix}1&0&m\\2&1&0\\0&m&1\end{pmatrix}$, $m\in\mathbb R$.<br>a) Tính $\det A$. Chứng minh $A$ khả nghịch với mọi $m$.<br>b) Tìm $A^{-1}$ bằng phương pháp ma trận phụ hợp.<br>c) Tính $\det(\operatorname{adj}A)$ và $\det\big(2A^{-1}\,{}^tA\big)$. Tìm tất cả $m$ để mọi phần tử của $A^{-1}$ đều là số nguyên.`,
        idea: R`Khai triển theo dòng 1 (có một số 0). $A^{-1}=\frac1{\det A}\operatorname{adj}A$ với $\operatorname{adj}A$ là <b>chuyển vị</b> của bảng phần phụ đại số $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$. Câu c dùng $\det(AB)=\det A\det B$, $\det(\lambda A)=\lambda^n\det A$, $\det{}^tA=\det A$ và $A\operatorname{adj}A=(\det A)I$.`,
        sol: H(R`a) Định thức`) + S(
          R`Khai triển dòng 1: $\det A=1\cdot\begin{vmatrix}1&0\\m&1\end{vmatrix}-0+m\begin{vmatrix}2&1\\0&m\end{vmatrix}=1+2m^2$.`,
          R`$1+2m^2\ge1\gt0$ với mọi $m$ ⇒ $\det A\neq0$ ⇒ $A$ khả nghịch (mục 4.1).`) +
          A(R`a) $\det A=2m^2+1\gt0$.`) +
          H(R`b) Ma trận phụ hợp`) + S(
          R`Phần phụ đại số dòng 1: $\tilde a_{11}=+\begin{vmatrix}1&0\\m&1\end{vmatrix}=1$; $\tilde a_{12}=-\begin{vmatrix}2&0\\0&1\end{vmatrix}=-2$; $\tilde a_{13}=+\begin{vmatrix}2&1\\0&m\end{vmatrix}=2m$.`,
          R`Dòng 2: $\tilde a_{21}=-\begin{vmatrix}0&m\\m&1\end{vmatrix}=m^2$; $\tilde a_{22}=+\begin{vmatrix}1&m\\0&1\end{vmatrix}=1$; $\tilde a_{23}=-\begin{vmatrix}1&0\\0&m\end{vmatrix}=-m$.`,
          R`Dòng 3: $\tilde a_{31}=+\begin{vmatrix}0&m\\1&0\end{vmatrix}=-m$; $\tilde a_{32}=-\begin{vmatrix}1&m\\2&0\end{vmatrix}=2m$; $\tilde a_{33}=+\begin{vmatrix}1&0\\2&1\end{vmatrix}=1$.`,
          R`<b>Chuyển vị</b> bảng phần phụ: $\operatorname{adj}A=\begin{pmatrix}1&m^2&-m\\-2&1&2m\\2m&-m&1\end{pmatrix}$.`,
          R`Kiểm tra: dòng 1 của $A$ nhân cột 1 của $\operatorname{adj}A$: $1+0+2m^2=\det A$ ✓; dòng 2 nhân cột 1: $2-2+0=0$ ✓.`) +
          A(R`b) $A^{-1}=\dfrac1{2m^2+1}\begin{pmatrix}1&m^2&-m\\-2&1&2m\\2m&-m&1\end{pmatrix}$.`) +
          H(R`c) Các định thức và điều kiện nguyên`) + S(
          R`Từ $A\operatorname{adj}A=(\det A)I_3$: $\det A\cdot\det(\operatorname{adj}A)=(\det A)^3$ ⇒ $\det(\operatorname{adj}A)=(\det A)^2=(2m^2+1)^2$ (mục 2.3).`,
          R`$\det\big(2A^{-1}\,{}^tA\big)=2^3\det(A^{-1})\det({}^tA)=8\cdot\dfrac1{\det A}\cdot\det A=8$ <span class="why">($\det(\lambda B)=\lambda^3\det B$ với ma trận cấp 3; $\det{}^tA=\det A$)</span>.`,
          R`Phần tử $(1,1)$ của $A^{-1}$ là $\dfrac1{2m^2+1}\in(0;1]$. Muốn là số nguyên thì phải bằng 1 ⇒ $m=0$. Ngược lại $m=0$: $A^{-1}=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}$ — mọi phần tử nguyên ✓.`) +
          A(R`c) $\det(\operatorname{adj}A)=(2m^2+1)^2$; $\det(2A^{-1}\,{}^tA)=8$; $m=0$.`),
        rubric: [[R`$\det A$ và lập luận khả nghịch`, 0.25], [R`9 phần phụ đại số đúng dấu`, 0.5], [R`Chuyển vị, $A^{-1}$ đúng`, 0.5], [R`$\det(\operatorname{adj}A)$, $\det(2A^{-1}\,{}^tA)$`, 0.5], [R`Điều kiện nguyên $m=0$`, 0.25]] },

      /* ---------------- CÂU 4 — CHƯƠNG 0 ---------------- */
      { n: 4, pts: 1.5, ch: 0, topic: "Nhóm: kiểm tra tiên đề, phương trình trong nhóm, lũy thừa", kb: ["1.1", "1.2"],
        q: R`Trên tập $G=\mathbb R\setminus\{-1\}$ xét phép toán $a*b=a+b+ab$.<br>a) Chứng minh $(G,*)$ là một nhóm giao hoán.<br>b) Giải phương trình $2*x*5=71$ trong $G$.<br>c) Với $x\in G$ và $n$ nguyên dương, tính $x^{(n)}=\underbrace{x*x*\cdots*x}_{n\ \text{lần}}$.`,
        idea: R`Mẹo: $a*b+1=a+b+ab+1=(a+1)(b+1)$. Nhờ đẳng thức này, mọi tiên đề (đóng, kết hợp, đơn vị, nghịch đảo) quy về tính chất của phép nhân số thực khác 0. Phương trình và lũy thừa cũng tính qua đại lượng $a+1$.`,
        sol: H(R`a) $(G,*)$ là nhóm giao hoán`) + S(
          R`<b>Đóng (phép toán hai ngôi trên $G$, mục 1.1):</b> $a,b\neq-1$ ⇒ $a*b+1=(a+1)(b+1)\neq0$ ⇒ $a*b\neq-1$, tức $a*b\in G$.`,
          R`<b>Giao hoán:</b> $a*b=a+b+ab=b+a+ba=b*a$.`,
          R`<b>Kết hợp:</b> $(a*b)*c+1=\big((a*b)+1\big)(c+1)=(a+1)(b+1)(c+1)$, và $a*(b*c)+1=(a+1)\big((b*c)+1\big)=(a+1)(b+1)(c+1)$ ⇒ $(a*b)*c=a*(b*c)$.`,
          R`<b>Phần tử trung lập:</b> $a*e=a\iff e(1+a)=0\iff e=0$ (vì $a\neq-1$); $0\in G$.`,
          R`<b>Phần tử đối xứng:</b> $a*a'=0\iff(a+1)(a'+1)=1\iff a'=\dfrac1{a+1}-1=-\dfrac{a}{a+1}$; $a'\neq-1$ vì $\frac1{a+1}\neq0$ ⇒ $a'\in G$.`,
          R`Vậy $(G,*)$ là nhóm giao hoán (mục 1.2).`) +
          A(R`a) Nhóm giao hoán, đơn vị $e=0$, nghịch đảo $a'=-\dfrac a{a+1}$.`) +
          H(R`b) Giải $2*x*5=71$`) + S(
          R`$2*x*5+1=(2+1)(x+1)(5+1)=18(x+1)$. Phương trình $\iff18(x+1)=72\iff x+1=4\iff x=3\in G$.`,
          R`Thử: $2*3=2+3+6=11$; $11*5=11+5+55=71$ ✓.`) +
          A(R`b) $x=3$.`) +
          H(R`c) Tính $x^{(n)}$`) + S(
          R`Quy nạp: $x^{(1)}+1=x+1$; nếu $x^{(n-1)}+1=(x+1)^{n-1}$ thì $x^{(n)}+1=x^{(n-1)}*x+1=(x^{(n-1)}+1)(x+1)=(x+1)^n$.`,
          R`Vậy $x^{(n)}=(x+1)^n-1$ (luôn khác $-1$ vì $x+1\neq0$).`) +
          A(R`c) $x^{(n)}=(x+1)^n-1$.`) +
          N(R`💡 Bản chất: ánh xạ $\varphi(a)=a+1$ biến $(G,*)$ thành nhóm nhân $(\mathbb R\setminus\{0\},\cdot)$, vì $\varphi(a*b)=\varphi(a)\varphi(b)$. Mọi phép tính trong $G$ trở thành phép nhân thông thường.`),
        x: R`<b>Quy nạp toán học (lớp 11)</b> và phép biến đổi $a+b+ab+1=(a+1)(b+1)$ (phân tích thành nhân tử, lớp 8).`,
        rubric: [[R`Đóng, giao hoán, kết hợp`, 0.5], [R`Đơn vị, nghịch đảo (có kiểm tra thuộc $G$)`, 0.25], [R`Câu b: $x=3$`, 0.25], [R`Câu c: $(x+1)^n-1$ có chứng minh`, 0.5]] },

      /* ---------------- CÂU 5 — CHƯƠNG 2 ---------------- */
      { n: 5, pts: 2, ch: 2, topic: "Lũy thừa ma trận – đa thức triệt tiêu và ma trận ngược", kb: ["2.3", "2.4", "2.6"],
        q: R`Cho ma trận $A=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$.<br>a) Tính $A^n$ với $n$ nguyên dương.<br>b) Chứng minh $A^3-6A^2+12A-8I=0$. Từ đó suy ra $A$ khả nghịch và tìm $A^{-1}$.`,
        idea: R`Tách $A=2I+N$ với $N$ là ma trận “lũy linh” ($N^3=0$). Vì $2I$ giao hoán với $N$ nên được dùng <b>nhị thức Newton</b>, và chỉ còn 3 số hạng đầu. Câu b: $A^3-6A^2+12A-8I=(A-2I)^3=N^3$. Từ một đẳng thức $A\cdot B=cI$ ($c\neq0$) suy ra $A^{-1}=\frac1cB$.`,
        sol: H(R`a) Tính $A^n$`) + S(
          R`$A=2I+N$ với $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$; $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$; $N^3=0$ (nhân trực tiếp).`,
          R`$(2I)N=N(2I)=2N$ ⇒ hai ma trận giao hoán nên khai triển nhị thức Newton được: $A^n=\sum_{k=0}^n\binom nk(2I)^{n-k}N^k$ <span class="why">(nếu không giao hoán thì $(X+Y)^2\neq X^2+2XY+Y^2$ — mục 2.6)</span>.`,
          R`Vì $N^k=0$ với $k\ge3$: $A^n=2^nI+n2^{n-1}N+\binom n2 2^{n-2}N^2$.`,
          R`$\binom n22^{n-2}=\frac{n(n-1)}2\cdot2^{n-2}=n(n-1)2^{n-3}$.`,
          R`Kiểm tra $n=2$: công thức cho $\begin{pmatrix}4&4&1\\0&4&4\\0&0&4\end{pmatrix}$, nhân trực tiếp $A\cdot A$ cũng ra như vậy ✓.`) +
          A(R`a) $A^n=\begin{pmatrix}2^n&n2^{n-1}&n(n-1)2^{n-3}\\0&2^n&n2^{n-1}\\0&0&2^n\end{pmatrix}$.`) +
          H(R`b) Đa thức triệt tiêu và $A^{-1}$`) + S(
          R`$A-2I=N$ ⇒ $(A-2I)^3=N^3=0$. Khai triển ($A$ giao hoán với $I$): $(A-2I)^3=A^3-3A^2(2I)+3A(2I)^2-(2I)^3=A^3-6A^2+12A-8I$ ⇒ $A^3-6A^2+12A-8I=0$.`,
          R`Chuyển vế: $A(A^2-6A+12I)=8I$ và $(A^2-6A+12I)A=8I$ ⇒ $A$ khả nghịch, $A^{-1}=\frac18(A^2-6A+12I)$ (mục 2.4).`,
          R`$A^2=\begin{pmatrix}4&4&1\\0&4&4\\0&0&4\end{pmatrix}$ ⇒ $A^2-6A+12I=\begin{pmatrix}4&-2&1\\0&4&-2\\0&0&4\end{pmatrix}$.`,
          R`Kiểm tra dòng 1 của $A$ nhân $A^{-1}$: $(2,1,0)\cdot\big(\frac12,0,0\big)=1$, $(2,1,0)\cdot\big(-\frac14,\frac12,0\big)=0$ ✓.`) +
          A(R`b) $A^{-1}=\dfrac18\begin{pmatrix}4&-2&1\\0&4&-2\\0&0&4\end{pmatrix}=\begin{pmatrix}\frac12&-\frac14&\frac18\\0&\frac12&-\frac14\\0&0&\frac12\end{pmatrix}$.`) +
          N(R`💡 Thú vị: thay $n=-1$ vào công thức câu a: $2^{-1}$, $-1\cdot2^{-2}=-\frac14$, $(-1)(-2)2^{-4}=\frac18$ — đúng bằng $A^{-1}$!`),
        x: R`<b>Nhị thức Newton (lớp 10):</b> $(a+b)^n=\sum_{k=0}^n\binom nka^{n-k}b^k$, $\binom nk=\frac{n!}{k!(n-k)!}$; áp dụng được cho ma trận khi $XY=YX$. Hằng đẳng thức $(a-b)^3=a^3-3a^2b+3ab^2-b^3$.`,
        rubric: [[R`Tách $A=2I+N$, tính $N^2$, $N^3=0$`, 0.5], [R`Lập luận giao hoán, nhị thức Newton, ra $A^n$`, 0.75], [R`Chứng minh đẳng thức`, 0.25], [R`Suy ra khả nghịch và $A^{-1}$ đúng`, 0.5]] },

      /* ---------------- CÂU 6 — CHƯƠNG 1 ---------------- */
      { n: 6, pts: 1.5, ch: 1, topic: "Điểm và đường thẳng: khoảng cách, hình chiếu, đối xứng, mặt phẳng chứa", kb: ["3.5", "3.6", "4.1", "4.2", "4.3"],
        q: R`Trong không gian $Oxyz$ cho điểm $A(5;-2;1)$ và đường thẳng $d:\ \begin{cases}x=1+2t\\y=-1+t\\z=2t\end{cases}$.<br>a) Tính khoảng cách từ $A$ đến $d$. Tìm tọa độ hình chiếu vuông góc $H$ của $A$ trên $d$ và điểm $A'$ đối xứng với $A$ qua $d$.<br>b) Viết phương trình đường thẳng $\Delta$ đi qua $A$, vuông góc và cắt $d$; viết phương trình mặt phẳng $(\alpha)$ chứa $A$ và $d$.`,
        idea: R`Khoảng cách điểm – đường: $d(A,d)=\dfrac{\|[\overrightarrow{M_0A},\vec u]\|}{\|\vec u\|}$ (diện tích hình bình hành chia đáy). Hình chiếu $H=M_0+t\vec u$ với $\overrightarrow{HA}\perp\vec u$. $\Delta$ chính là đường $AH$; mặt phẳng chứa $A$ và $d$ có pháp tuyến $[\overrightarrow{M_0A},\vec u]$.`,
        sol: H(R`a) Khoảng cách, hình chiếu, đối xứng`) + S(
          R`$d$ qua $M_0(1;-1;0)$, chỉ phương $\vec u=(2;1;2)$, $\|\vec u\|=3$. $\overrightarrow{M_0A}=(4;-1;1)$.`,
          R`$[\overrightarrow{M_0A},\vec u]=\left(\begin{vmatrix}-1&1\\1&2\end{vmatrix};\begin{vmatrix}1&4\\2&2\end{vmatrix};\begin{vmatrix}4&-1\\2&1\end{vmatrix}\right)=(-3;-6;6)$, độ dài $\sqrt{9+36+36}=9$.`,
          R`$d(A,d)=\dfrac{9}{3}=3$ (mục 4.3).`,
          R`$H=(1+2t;\,-1+t;\,2t)$, $\overrightarrow{HA}=(4-2t;\,-1-t;\,1-2t)$. $\overrightarrow{HA}\cdot\vec u=2(4-2t)+(-1-t)+2(1-2t)=9-9t=0\Rightarrow t=1$ ⇒ $H(3;0;2)$.`,
          R`Kiểm tra: $AH=\sqrt{4+4+1}=3$ ✓. $H$ là trung điểm $AA'$ ⇒ $A'=2H-A=(1;2;3)$.`) +
          A(R`a) $d(A,d)=3$; $H(3;0;2)$; $A'(1;2;3)$.`) +
          H(R`b) Đường thẳng $\Delta$ và mặt phẳng $(\alpha)$`) + S(
          R`$\Delta$ đi qua $A$ và $H$ (vì $AH\perp d$ và $H\in d$): chỉ phương $\overrightarrow{AH}=(-2;2;1)$.`,
          R`$(\alpha)$ chứa $A$ và $d$: pháp tuyến $\vec n=-\frac13[\overrightarrow{M_0A},\vec u]=(1;2;-2)$, qua $A$: $(x-5)+2(y+2)-2(z-1)=0\iff x+2y-2z+1=0$.`,
          R`Kiểm tra: $M_0$: $1-2-0+1=0$ ✓; $\vec n\cdot\vec u=2+2-4=0$ ✓ (nên $d\subset(\alpha)$).`) +
          A(R`b) $\Delta:\ \dfrac{x-5}{-2}=\dfrac{y+2}{2}=\dfrac{z-1}{1}$; $\ (\alpha):\ x+2y-2z+1=0$.`),
        rubric: [[R`Khoảng cách bằng tích hữu hướng`, 0.25], [R`Hình chiếu $H$`, 0.25], [R`Điểm đối xứng $A'$`, 0.25], [R`Đường thẳng $\Delta$`, 0.25], [R`Mặt phẳng $(\alpha)$`, 0.5]] }
    ]
  });
})();
