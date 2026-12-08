/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 5 (đề tự soạn theo cấu trúc đề mẫu)
   Thứ tự chương: Câu 1–C4 · Câu 2–C2 · Câu 3–C1 · Câu 4–C5 · Câu 5–C3 · Câu 6–C0. Đáp số đã kiểm bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const D = window.DSTT; D.exams = D.exams || [];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const N = (t) => `<div class="callout">${t}</div>`;

  D.exams.push({
    id: 5, title: "Đề số 5", icon: "🧭",
    src: "Đề tự soạn theo cấu trúc đề mẫu — nội dung trong giáo trình Tạ Lê Lợi",
    time: 90, pdf: "de-thi/de5.pdf",
    q: [
      /* ---------------- CÂU 1 — CHƯƠNG 4 ---------------- */
      { n: 1, pts: 2, ch: 4, topic: "Đổi cơ sở cho tự đồng cấu: ma trận trong cơ sở mới, lũy thừa", kb: ["2.2", "2.3"],
        q: R`Cho ánh xạ tuyến tính $f:\mathbb R^3\to\mathbb R^3$, $f(x,y,z)=(2x+y+z,\ x+2y+z,\ x+y+2z)$.<br>a) Chứng minh $\mathcal B=\{u_1=(1,1,1),\ u_2=(1,-1,0),\ u_3=(1,0,-1)\}$ là một cơ sở của $\mathbb R^3$ và tìm ma trận của $f$ trong cơ sở $\mathcal B$.<br>b) Tính $f^n(x,y,z)$, trong đó $f^n=f\circ f\circ\cdots\circ f$ ($n$ lần).`,
        idea: R`Ma trận trong cơ sở mới: cột $j$ là tọa độ của $f(u_j)$ trong $\mathcal B$, hoặc dùng công thức $M_{\mathcal B}(f)=P^{-1}AP$ với $P$ là ma trận có các cột $u_1,u_2,u_3$. Nếu ma trận mới là <b>đường chéo</b> thì lũy thừa rất dễ: $A^n=P\,\operatorname{diag}(\lambda_i^n)\,P^{-1}$.`,
        sol: H(R`a) Cơ sở và ma trận trong $\mathcal B$`) + S(
          R`$P=\begin{pmatrix}1&1&1\\1&-1&0\\1&0&-1\end{pmatrix}$ (cột là $u_1,u_2,u_3$); $\det P=1(1-0)-1(-1-0)+1(0+1)=3\neq0$ ⇒ $\mathcal B$ là cơ sở.`,
          R`Tính ảnh: $f(u_1)=f(1,1,1)=(4,4,4)=4u_1$; $f(u_2)=f(1,-1,0)=(1,-1,0)=u_2$; $f(u_3)=f(1,0,-1)=(1,0,-1)=u_3$.`,
          R`Tọa độ trong $\mathcal B$: $f(u_1)\to(4,0,0)$, $f(u_2)\to(0,1,0)$, $f(u_3)\to(0,0,1)$. Xếp thành cột (mục 2.2): $M_{\mathcal B}(f)=\operatorname{diag}(4,1,1)$.`,
          R`Đối chiếu bằng công thức đổi cơ sở: $P^{-1}=\frac13\begin{pmatrix}1&1&1\\1&-2&1\\1&1&-2\end{pmatrix}$, và $P^{-1}AP=\operatorname{diag}(4,1,1)$ với $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$ ✓.`) +
          A(R`a) $M_{\mathcal B}(f)=\begin{pmatrix}4&0&0\\0&1&0\\0&0&1\end{pmatrix}$.`) +
          H(R`b) Tính $f^n$`) + S(
          R`Ma trận của $f^n$ trong $\mathcal B$ là $\big(M_{\mathcal B}(f)\big)^n=\operatorname{diag}(4^n,1,1)$ (mục 2.3: hợp ánh xạ ↔ tích ma trận).`,
          R`Viết $\operatorname{diag}(4^n,1,1)=I+(4^n-1)E_{11}$ ⇒ $A^n=P\big(I+(4^n-1)E_{11}\big)P^{-1}=I+(4^n-1)\,u_1\cdot\big(\text{dòng 1 của }P^{-1}\big)$.`,
          R`$u_1\cdot\frac13(1,1,1)=\frac13J$ với $J$ là ma trận toàn số 1 ⇒ $A^n=I+\dfrac{4^n-1}{3}J$.`,
          R`Kiểm tra $n=1$: $I+J=A$ ✓.`) +
          A(R`b) $f^n(x,y,z)=\Big(x+\dfrac{4^n-1}3s,\ \ y+\dfrac{4^n-1}3s,\ \ z+\dfrac{4^n-1}3s\Big)$ với $s=x+y+z$.`) +
          N(R`💡 Ý nghĩa: $u_1$ bị $f$ “kéo dãn” 4 lần, còn mọi vector trong mặt phẳng $x+y+z=0$ (sinh bởi $u_2,u_3$) giữ nguyên. Chọn đúng cơ sở làm ma trận trở nên đơn giản — đó là mục đích của việc đổi cơ sở.`),
        rubric: [[R`Chứng minh $\mathcal B$ là cơ sở`, 0.25], [R`Tính $f(u_j)$ và ma trận trong $\mathcal B$`, 0.75], [R`Ma trận của $f^n$ trong $\mathcal B$`, 0.25], [R`Chuyển về cơ sở chính tắc, ra $f^n$`, 0.75]] },

      /* ---------------- CÂU 2 — CHƯƠNG 2 ---------------- */
      { n: 2, pts: 1.5, ch: 2, topic: "Điều kiện có nghiệm của hệ tuyến tính – nghiệm tổng quát", kb: ["3.5", "3.6"],
        q: R`Cho hệ phương trình $\begin{cases}x_1+2x_2-x_3+x_4=a\\2x_1+5x_2+x_3+3x_4=b\\x_1+3x_2+2x_3+2x_4=c\\3x_1+7x_2+4x_4=d\end{cases}$<br>a) Tìm điều kiện của $a,b,c,d$ để hệ có nghiệm.<br>b) Giải hệ khi $a=1$, $b=3$, $c=2$, $d=4$; chỉ ra một nghiệm riêng và một hệ nghiệm cơ bản của hệ thuần nhất tương ứng.`,
        idea: R`Khử Gauss ma trận bổ sung, <b>mang theo</b> các chữ $a,b,c,d$ ở cột vế phải. Những dòng có vế trái bằng 0 cho ra điều kiện (mục 3.6: có nghiệm ⇔ $\operatorname{rank}A=\operatorname{rank}(A\mid b)$). Nghiệm tổng quát = nghiệm riêng + nghiệm tổng quát của hệ thuần nhất.`,
        sol: H(R`a) Điều kiện có nghiệm`) + S(
          R`$\left(\begin{array}{cccc|c}1&2&-1&1&a\\2&5&1&3&b\\1&3&2&2&c\\3&7&0&4&d\end{array}\right)\xrightarrow{D_2-2D_1,\ D_3-D_1,\ D_4-3D_1}\left(\begin{array}{cccc|c}1&2&-1&1&a\\0&1&3&1&b-2a\\0&1&3&1&c-a\\0&1&3&1&d-3a\end{array}\right)$.`,
          R`$D_3-D_2$, $D_4-D_2$: $\left(\begin{array}{cccc|c}1&2&-1&1&a\\0&1&3&1&b-2a\\0&0&0&0&a-b+c\\0&0&0&0&d-a-b\end{array}\right)$.`,
          R`$\operatorname{rank}A=2$. Hệ có nghiệm ⇔ $\operatorname{rank}(A\mid b)=2$ ⇔ hai số ở cột vế phải của hai dòng cuối bằng 0 (mục 3.6).`) +
          A(R`a) Hệ có nghiệm $\iff a-b+c=0$ và $d=a+b$.`) +
          H(R`b) Giải với $a=1$, $b=3$, $c=2$, $d=4$`) + S(
          R`Điều kiện: $1-3+2=0$ ✓, $4=1+3$ ✓ ⇒ có nghiệm; hệ tương đương: $x_1+2x_2-x_3+x_4=1$, $\ x_2+3x_3+x_4=1$.`,
          R`Ẩn tự do $x_3=s$, $x_4=t$: $x_2=1-3s-t$; $x_1=1-2x_2+x_3-x_4=1-2+6s+2t+s-t=-1+7s+t$.`,
          R`Nghiệm tổng quát: $(x_1,x_2,x_3,x_4)=(-1,1,0,0)+s(7,-3,1,0)+t(1,-1,0,1)$.`,
          R`Thử nghiệm riêng $(-1,1,0,0)$ vào phương trình 4: $-3+7=4$ ✓; vào phương trình 3: $-1+3=2$ ✓. Thử $(7,-3,1,0)$ vào phương trình thuần nhất 2: $14-15+1=0$ ✓.`) +
          A(R`b) Nghiệm riêng $(-1;1;0;0)$; hệ nghiệm cơ bản $\{(7,-3,1,0),\ (1,-1,0,1)\}$; nghiệm tổng quát $(-1+7s+t;\ 1-3s-t;\ s;\ t)$.`),
        rubric: [[R`Khử Gauss đúng, mang theo $a,b,c,d$`, 0.5], [R`Hai điều kiện có nghiệm`, 0.25], [R`Nghiệm tổng quát đúng`, 0.5], [R`Nghiệm riêng và hệ nghiệm cơ bản`, 0.25]] },

      /* ---------------- CÂU 3 — CHƯƠNG 1 ---------------- */
      { n: 3, pts: 1.5, ch: 1, topic: "Hai mặt phẳng: góc, giao tuyến, mặt phẳng chứa giao tuyến, mặt phân giác", kb: ["3.5", "3.6", "4.1", "4.2", "4.3"],
        q: R`Trong không gian $Oxyz$ cho hai mặt phẳng $(P):\ x-y+2z-1=0$ và $(Q):\ 2x+y+z-5=0$.<br>a) Chứng minh $(P)$ và $(Q)$ cắt nhau. Tính góc giữa $(P)$ và $(Q)$ và viết phương trình tham số của giao tuyến $\Delta$.<br>b) Viết phương trình mặt phẳng $(R)$ chứa $\Delta$ và vuông góc với mặt phẳng $(S):\ x+2y+3z=0$.<br>c) Viết phương trình các mặt phẳng phân giác của các góc tạo bởi $(P)$ và $(Q)$.`,
        idea: R`Hai pháp tuyến không cùng phương ⇒ cắt nhau; góc giữa hai mặt phẳng: $\cos\varphi=\dfrac{|\vec n_P\cdot\vec n_Q|}{\|\vec n_P\|\|\vec n_Q\|}$. Giao tuyến có chỉ phương $[\vec n_P,\vec n_Q]$, lấy một điểm bằng cách cho $z=0$. Mặt phẳng phân giác = tập điểm cách đều hai mặt phẳng.`,
        sol: H(R`a) Góc và giao tuyến`) + S(
          R`$\vec n_P=(1;-1;2)$, $\vec n_Q=(2;1;1)$ không tỉ lệ ⇒ $(P)$, $(Q)$ cắt nhau.`,
          R`$\cos\varphi=\dfrac{|2-1+2|}{\sqrt6\cdot\sqrt6}=\dfrac36=\dfrac12$ ⇒ $\varphi=60^\circ$.`,
          R`Chỉ phương của $\Delta$: $[\vec n_P,\vec n_Q]=\left(\begin{vmatrix}-1&2\\1&1\end{vmatrix};\begin{vmatrix}2&1\\1&2\end{vmatrix};\begin{vmatrix}1&-1\\2&1\end{vmatrix}\right)=(-3;3;3)\parallel(-1;1;1)$.`,
          R`Một điểm của $\Delta$: cho $z=0$: $x-y=1$, $2x+y=5$ ⇒ $x=2$, $y=1$ ⇒ $M(2;1;0)$.`) +
          A(R`a) Góc $60^\circ$; $\Delta:\ x=2-t,\ y=1+t,\ z=t$.`) +
          H(R`b) Mặt phẳng $(R)$`) + S(
          R`$(R)\supset\Delta$ ⇒ $\vec n_R\perp(-1;1;1)$; $(R)\perp(S)$ ⇒ $\vec n_R\perp\vec n_S=(1;2;3)$ ⇒ $\vec n_R=[(-1;1;1),(1;2;3)]=\left(\begin{vmatrix}1&1\\2&3\end{vmatrix};\begin{vmatrix}1&-1\\3&1\end{vmatrix};\begin{vmatrix}-1&1\\1&2\end{vmatrix}\right)=(1;4;-3)$.`,
          R`$(R)$ qua $M(2;1;0)$: $(x-2)+4(y-1)-3z=0\iff x+4y-3z-6=0$. Thử điểm $t=1$ của $\Delta$ là $(1;2;1)$: $1+8-3-6=0$ ✓.`) +
          A(R`b) $(R):\ x+4y-3z-6=0$.`) +
          H(R`c) Mặt phẳng phân giác`) + S(
          R`$M(x;y;z)$ cách đều $(P)$, $(Q)$ (mục 4.3): $\dfrac{|x-y+2z-1|}{\sqrt6}=\dfrac{|2x+y+z-5|}{\sqrt6}\iff x-y+2z-1=\pm(2x+y+z-5)$.`,
          R`Dấu “+”: $-x-2y+z+4=0\iff x+2y-z-4=0$. Dấu “−”: $3x+3z-6=0\iff x+z-2=0$.`,
          R`Kiểm tra: cả hai mặt chứa $M(2;1;0)$ ✓ và hai pháp tuyến $(1;2;-1)$, $(1;0;1)$ vuông góc với nhau ✓ (hai mặt phân giác luôn vuông góc).`) +
          A(R`c) $x+2y-z-4=0$ và $x+z-2=0$.`),
        rubric: [[R`Cắt nhau, góc $60^\circ$`, 0.25], [R`Giao tuyến $\Delta$`, 0.25], [R`Mặt phẳng $(R)$`, 0.5], [R`Hai mặt phân giác`, 0.5]] },

      /* ---------------- CÂU 4 — CHƯƠNG 5 ---------------- */
      { n: 4, pts: 1.5, ch: 5, topic: "Định thức cấp n có phần tử |i − j|", kb: ["2.2", "3.1", "3.2"],
        q: R`Cho ma trận vuông cấp $n$ ($n\ge2$) $A_n=(a_{ij})$ với $a_{ij}=|i-j|$, tức là
$$D_n=\det A_n=\begin{vmatrix}0&1&2&\cdots&n-1\\1&0&1&\cdots&n-2\\2&1&0&\cdots&n-3\\\vdots&\vdots&\vdots&\ddots&\vdots\\n-1&n-2&n-3&\cdots&0\end{vmatrix}.$$
a) Tính $D_4$.<br>b) Tính $D_n$.`,
        idea: R`Hai dòng liên tiếp khác nhau rất “đều”: $a_{ij}-a_{i+1,j}=-1$ nếu $j\le i$ và $=+1$ nếu $j\ge i+1$. Lấy <b>mỗi dòng trừ dòng kế dưới</b> (từ trên xuống) được các dòng chỉ gồm $\pm1$; sau đó cộng cột cuối vào các cột khác để tạo nhiều số 0, rồi khai triển theo cột 1.`,
        sol: H(R`a) Tính $D_4$`) + S(
          R`$D_4=\begin{vmatrix}0&1&2&3\\1&0&1&2\\2&1&0&1\\3&2&1&0\end{vmatrix}$. Lấy $D_1-D_2$, $D_2-D_3$, $D_3-D_4$ (theo thứ tự từ trên xuống, mỗi lần dùng dòng dưới <b>chưa</b> đổi): $\begin{vmatrix}-1&1&1&1\\-1&-1&1&1\\-1&-1&-1&1\\3&2&1&0\end{vmatrix}$.`,
          R`Cộng cột 4 vào cột 1, 2, 3: $\begin{vmatrix}0&2&2&1\\0&0&2&1\\0&0&0&1\\3&2&1&0\end{vmatrix}$ <span class="why">(cộng bội một cột vào cột khác không đổi định thức — mục 2.2)</span>.`,
          R`Khai triển theo cột 1 (chỉ có số 3 ở dòng 4): $D_4=(-1)^{4+1}\cdot3\cdot\begin{vmatrix}2&2&1\\0&2&1\\0&0&1\end{vmatrix}=-3\cdot4=-12$.`) +
          A(R`a) $D_4=-12$.`) +
          H(R`b) Tính $D_n$`) + S(
          R`Với $i=1,\dots,n-1$ lấy $D_i-D_{i+1}$ (dòng dưới chưa bị đổi): dòng mới $i$ có $|i-j|-|i+1-j|=-1$ nếu $j\le i$ và $=+1$ nếu $j\ge i+1$. Dòng $n$ giữ nguyên $(n-1,n-2,\dots,1,0)$.`,
          R`Cộng cột $n$ vào mọi cột $j\lt n$. Dòng $i\lt n$ có phần tử cuối là $1$ nên thành $(\underbrace{0,\dots,0}_{i},2,\dots,2,1)$; dòng $n$ có phần tử cuối là $0$ nên giữ nguyên $(n-1,\dots,1,0)$.`,
          R`Khai triển theo cột 1: chỉ có phần tử $n-1$ ở dòng $n$: $D_n=(-1)^{n+1}(n-1)\cdot\Delta$, với $\Delta$ là định thức cấp $n-1$ của ma trận <b>tam giác trên</b> có đường chéo $\underbrace{2,\dots,2}_{n-2},1$ ⇒ $\Delta=2^{n-2}$.`,
          R`Kiểm tra: $n=2$: $(-1)\cdot1\cdot1=-1=\begin{vmatrix}0&1\\1&0\end{vmatrix}$ ✓; $n=3$: $(+1)\cdot2\cdot2=4$ ✓; $n=4$: $-3\cdot4=-12$ ✓ (khớp câu a).`) +
          A(R`b) $D_n=(-1)^{n-1}(n-1)\,2^{n-2}$.`),
        rubric: [[R`Câu a: $D_4=-12$ (có trình bày)`, 0.5], [R`Biến đổi dòng đúng cho cấp $n$`, 0.5], [R`Biến đổi cột, khai triển, ra công thức`, 0.5]] },

      /* ---------------- CÂU 5 — CHƯƠNG 3 ---------------- */
      { n: 5, pts: 2, ch: 3, topic: "Không gian con của không gian đa thức: cơ sở, số chiều, bổ sung, tọa độ", kb: ["1.2", "2.2", "2.3", "2.4", "2.5"],
        q: R`Trong không gian $\mathbb R_3[X]$ các đa thức hệ số thực bậc $\le3$, cho $W=\{p\in\mathbb R_3[X]:\ p(1)=0\ \text{và}\ p(2)=p(0)\}$.<br>a) Chứng minh $W$ là không gian vector con của $\mathbb R_3[X]$. Tìm một cơ sở và số chiều của $W$.<br>b) Bổ sung cơ sở của $W$ ở câu a) thành một cơ sở của $\mathbb R_3[X]$.<br>c) Chứng minh $q=X^3+2X^2-8X+5\in W$ và tìm tọa độ của $q$ trong cơ sở của $W$ đã tìm.`,
        idea: R`Kiểm tra không gian con: chứa đa thức 0 và đóng với tổ hợp tuyến tính (điều kiện là các đẳng thức <b>tuyến tính</b> theo $p$). Viết $p=a+bX+cX^2+dX^3$: hai điều kiện thành hệ thuần nhất 2 phương trình 4 ẩn ⇒ 2 ẩn tự do ⇒ $\dim W=2$. Bổ sung: chọn thêm các đa thức sao cho ma trận hệ số có dạng bậc thang.`,
        sol: H(R`a) Không gian con, cơ sở, số chiều`) + S(
          R`Đa thức $0$ thỏa $0(1)=0$, $0(2)=0(0)$ ⇒ $0\in W$. Với $p,q\in W$, $\alpha,\beta\in\mathbb R$: $(\alpha p+\beta q)(1)=\alpha p(1)+\beta q(1)=0$ và $(\alpha p+\beta q)(2)-(\alpha p+\beta q)(0)=\alpha\big(p(2)-p(0)\big)+\beta\big(q(2)-q(0)\big)=0$ ⇒ $\alpha p+\beta q\in W$ ⇒ $W$ là không gian con (mục 1.2).`,
          R`$p=a+bX+cX^2+dX^3$: $p(1)=a+b+c+d=0$; $p(2)-p(0)=2b+4c+8d=0$.`,
          R`Ẩn tự do $c,d$: $b=-2c-4d$; $a=-b-c-d=c+3d$. Vậy $p=c(1-2X+X^2)+d(3-4X+X^3)$.`,
          R`$p_1=X^2-2X+1=(X-1)^2$ và $p_2=X^3-4X+3=(X-1)(X^2+X-3)$ sinh ra $W$ và ĐLTT (bậc khác nhau) ⇒ cơ sở; $\dim W=2$.`) +
          A(R`a) Cơ sở $\{X^2-2X+1,\ X^3-4X+3\}$, $\dim W=2$.`) +
          H(R`b) Bổ sung thành cơ sở của $\mathbb R_3[X]$`) + S(
          R`Viết tọa độ theo thứ tự $(X^3,X^2,X,1)$: $p_2\to(1,0,-4,3)$, $p_1\to(0,1,-2,1)$. Thêm $X\to(0,0,1,0)$ và $1\to(0,0,0,1)$.`,
          R`Bốn dòng $(1,0,-4,3),(0,1,-2,1),(0,0,1,0),(0,0,0,1)$ có dạng tam giác trên với đường chéo toàn 1 ⇒ ĐLTT; 4 vector trong không gian 4 chiều ⇒ cơ sở (Mệnh đề 2.4).`) +
          A(R`b) $\{X^2-2X+1,\ X^3-4X+3,\ X,\ 1\}$.`) +
          H(R`c) $q\in W$ và tọa độ`) + S(
          R`$q(1)=1+2-8+5=0$; $q(2)=8+8-16+5=5=q(0)$ ⇒ $q\in W$.`,
          R`$q=c\,p_1+d\,p_2$: so hệ số $X^3$: $d=1$; hệ số $X^2$: $c=2$. Thử: $2(X^2-2X+1)+(X^3-4X+3)=X^3+2X^2-8X+5$ ✓.`) +
          A(R`c) $[q]=(2;\,1)$ trong cơ sở $\{p_1,p_2\}$.`),
        x: R`<b>Đa thức (lớp 9–10):</b> tính giá trị $p(1)=a+b+c+d$, $p(0)=a$, $p(2)=a+2b+4c+8d$; phân tích $X^3-4X+3=(X-1)(X^2+X-3)$ bằng chia Horner.`,
        rubric: [[R`Chứng minh không gian con`, 0.5], [R`Cơ sở, số chiều của $W$`, 0.75], [R`Bổ sung thành cơ sở`, 0.25], [R`$q\in W$ và tọa độ`, 0.5]] },

      /* ---------------- CÂU 6 — CHƯƠNG 0 ---------------- */
      { n: 6, pts: 1.5, ch: 0, topic: "Phương trình bậc hai hệ số phức – phân tích phân thức đơn giản", kb: ["2.2", "3.6", "3.9"],
        q: R`a) Giải phương trình $z^2-(3+4i)z-1+7i=0$ trên $\mathbb C$.<br>b) Phân tích phân thức $F(x)=\dfrac{3x^2+1}{(x-1)^2(x^2+1)}$ thành tổng các phân thức đơn giản trên $\mathbb R$ và trên $\mathbb C$.`,
        idea: R`Phương trình bậc hai hệ số phức: vẫn dùng $\Delta=b^2-4ac$, nhưng phải tìm <b>căn bậc hai phức</b> $w=u+iv$ của $\Delta$ bằng cách giải $u^2-v^2=\operatorname{Re}\Delta$, $2uv=\operatorname{Im}\Delta$ (kèm $u^2+v^2=|\Delta|$). Phân thức: đặt dạng $\frac{A}{x-1}+\frac{B}{(x-1)^2}+\frac{Cx+D}{x^2+1}$, quy đồng rồi thay giá trị đặc biệt / đồng nhất hệ số.`,
        sol: H(R`a) Phương trình bậc hai`) + S(
          R`$\Delta=(3+4i)^2-4(-1+7i)=(9+24i-16)+4-28i=-3-4i$.`,
          R`Tìm $w=u+iv$ với $w^2=\Delta$: $u^2-v^2=-3$, $2uv=-4$, và $u^2+v^2=|\Delta|=\sqrt{9+16}=5$ ⇒ $u^2=1$, $v^2=4$; $uv=-2\lt0$ ⇒ $w=1-2i$ (hoặc $-1+2i$).`,
          R`$z=\dfrac{(3+4i)\pm(1-2i)}{2}$: $z_1=\dfrac{4+2i}2=2+i$, $z_2=\dfrac{2+6i}2=1+3i$.`,
          R`Thử bằng Viète: $z_1+z_2=3+4i$ ✓, $z_1z_2=(2+i)(1+3i)=2+6i+i-3=-1+7i$ ✓.`) +
          A(R`a) $z\in\{2+i;\ 1+3i\}$.`) +
          H(R`b) Phân thức đơn giản`) + S(
          R`Trên $\mathbb R$, $x^2+1$ bất khả quy (mục 3.9): $F=\dfrac{A}{x-1}+\dfrac{B}{(x-1)^2}+\dfrac{Cx+D}{x^2+1}$, tức $3x^2+1=A(x-1)(x^2+1)+B(x^2+1)+(Cx+D)(x-1)^2$.`,
          R`$x=1$: $4=2B\Rightarrow B=2$. Hệ số $x^3$: $0=A+C$. $x=0$: $1=-A+B+D\Rightarrow D=A-1$.`,
          R`$x=-1$: $4=-4A+2B+4(-C+D)=-4A+4+4(A+D)$ (vì $C=-A$) $=4+4D$ ⇒ $D=0$ ⇒ $A=1$, $C=-1$.`,
          R`Trên $\mathbb C$: $x^2+1=(x-i)(x+i)$ và $\dfrac{-x}{x^2+1}=\dfrac{\alpha}{x-i}+\dfrac{\beta}{x+i}$ với $\alpha=\dfrac{-i}{2i}=-\dfrac12$, $\beta=\dfrac{i}{-2i}=-\dfrac12$ (che thừa số rồi thay nghiệm).`,
          R`Thử lại tại $x=0$: $F(0)=1$ và $-1+2-0=1$ ✓.`) +
          A(R`b) Trên $\mathbb R$: $F=\dfrac1{x-1}+\dfrac2{(x-1)^2}-\dfrac{x}{x^2+1}$. Trên $\mathbb C$: $F=\dfrac1{x-1}+\dfrac2{(x-1)^2}-\dfrac{1/2}{x-i}-\dfrac{1/2}{x+i}$.`),
        x: R`<b>Định lý Viète (lớp 9):</b> $z_1+z_2=-\frac ba$, $z_1z_2=\frac ca$ — vẫn đúng trên $\mathbb C$ (mục 3.6). <b>Đồng nhất hệ số:</b> hai đa thức bằng nhau với mọi $x$ ⇔ các hệ số tương ứng bằng nhau.`,
        rubric: [[R`$\Delta=-3-4i$ và căn bậc hai $1-2i$`, 0.25], [R`Hai nghiệm đúng`, 0.25], [R`Dạng phân tích đúng trên $\mathbb R$`, 0.25], [R`Tìm đúng $A,B,C,D$`, 0.5], [R`Phân tích trên $\mathbb C$`, 0.25]] }
    ]
  });
})();
