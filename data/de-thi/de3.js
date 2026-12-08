/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 3 (đề tự soạn theo cấu trúc đề mẫu)
   Thứ tự chương: Câu 1–C2 · Câu 2–C5 · Câu 3–C0 · Câu 4–C4 · Câu 5–C1 · Câu 6–C3. Đáp số đã kiểm bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const D = window.DSTT; D.exams = D.exams || [];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const N = (t) => `<div class="callout">${t}</div>`;

  D.exams.push({
    id: 3, title: "Đề số 3", icon: "🧮",
    src: "Đề tự soạn theo cấu trúc đề mẫu — nội dung trong giáo trình Tạ Lê Lợi",
    time: 90, pdf: "de-thi/de3.pdf",
    q: [
      /* ---------------- CÂU 1 — CHƯƠNG 2 ---------------- */
      { n: 1, pts: 1.5, ch: 2, topic: "Biện luận hạng của ma trận theo tham số – hệ thuần nhất", kb: ["2.8", "2.9", "3.6"],
        q: R`Cho ma trận $A=\begin{pmatrix}1&2&-1&1\\2&5&1&3\\1&3&m+1&m+1\\3&8&m+2&m^2-2m+6\end{pmatrix}$ ($m$ là tham số thực).<br>a) Biện luận hạng của $A$ theo $m$.<br>b) Với $m=2$, giải hệ phương trình $AX=0$.`,
        idea: R`Khử Gauss bằng các phép biến đổi <b>không chia cho biểu thức chứa $m$</b>, đưa $A$ về dạng bậc thang; hạng = số dòng khác 0, phụ thuộc vào việc các biểu thức $m-1$, $(m-1)(m-2)$ có bằng 0 hay không. Câu b dùng luôn dạng bậc thang vừa tìm.`,
        sol: H(R`a) Biện luận hạng`) + S(
          R`Khử cột 1: $D_2-2D_1=(0,1,3,1)$; $D_3-D_1=(0,1,m+2,m)$; $D_4-3D_1=(0,2,m+5,m^2-2m+3)$.`,
          R`Khử cột 2: $D_3-D_2=(0,0,m-1,m-1)$; $D_4-2D_2=(0,0,m-1,m^2-2m+1)=(0,0,m-1,(m-1)^2)$.`,
          R`Khử cột 3: $D_4-D_3=\big(0,0,0,(m-1)^2-(m-1)\big)=\big(0,0,0,(m-1)(m-2)\big)$. Dạng bậc thang:<br>$\begin{pmatrix}1&2&-1&1\\0&1&3&1\\0&0&m-1&m-1\\0&0&0&(m-1)(m-2)\end{pmatrix}$ <span class="why">(biến đổi sơ cấp không đổi hạng — mục 2.9)</span>.`,
          R`<b>$m\neq1$ và $m\neq2$:</b> 4 dòng khác 0 ⇒ $\operatorname{rank}A=4$.`,
          R`<b>$m=2$:</b> dòng 3 là $(0,0,1,1)\neq0$, dòng 4 bằng 0 ⇒ $\operatorname{rank}A=3$.`,
          R`<b>$m=1$:</b> dòng 3 và dòng 4 đều bằng 0 ⇒ $\operatorname{rank}A=2$.`,
          R`Đối chiếu: $\det A=(m-1)^2(m-2)$ (tích các phần tử trụ khi $m\ne1,2$) — bằng 0 đúng tại $m=1$, $m=2$ ✓.`) +
          A(R`a) $\operatorname{rank}A=4$ nếu $m\notin\{1;2\}$; $\operatorname{rank}A=3$ nếu $m=2$; $\operatorname{rank}A=2$ nếu $m=1$.`) +
          H(R`b) $m=2$: giải $AX=0$`) + S(
          R`Hệ tương đương với dạng bậc thang: $\begin{cases}x_1+2x_2-x_3+x_4=0\\x_2+3x_3+x_4=0\\x_3+x_4=0\end{cases}$ ($\operatorname{rank}=3\lt4$ ẩn ⇒ có 1 ẩn tự do — mục 3.6).`,
          R`Đặt $x_4=t$: $x_3=-t$; $x_2=-3x_3-x_4=3t-t=2t$; $x_1=-2x_2+x_3-x_4=-4t-t-t=-6t$.`,
          R`Thử lại phương trình 4 ($m=2$: hệ số $3,8,4,6$): $3(-6t)+8(2t)+4(-t)+6t=-18t+16t-4t+6t=0$ ✓.`) +
          A(R`b) $X=t\,(-6;\ 2;\ -1;\ 1)$, $t\in\mathbb R$.`),
        rubric: [[R`Khử Gauss đúng đến dạng bậc thang`, 0.5], [R`Biện luận đủ 3 trường hợp`, 0.5], [R`Câu b: nghiệm tổng quát đúng`, 0.5]] },

      /* ---------------- CÂU 2 — CHƯƠNG 5 ---------------- */
      { n: 2, pts: 2, ch: 5, topic: "Hệ Cramer theo tham số — công thức Cramer", kb: ["3.1", "4.2"],
        q: R`Cho hệ phương trình $\begin{cases}mx+y+z=1\\x+my+z=m\\x+y+mz=m^2\end{cases}$ ($m$ là tham số).<br>a) Tìm $m$ để hệ là hệ Cramer và giải hệ bằng công thức Cramer trong trường hợp đó.<br>b) Giải hệ khi $m=1$ và khi $m=-2$.`,
        idea: R`Hệ Cramer ⇔ ma trận hệ số vuông có $\det A\neq0$; khi đó $x_i=\dfrac{\det A_i}{\det A}$ với $A_i$ là $A$ thay cột $i$ bằng cột vế phải (mục 4.2). Định thức có <b>tổng mỗi dòng bằng nhau</b> ⇒ cộng các cột vào cột 1 rồi đặt thừa số chung.`,
        sol: H(R`a) Điều kiện hệ Cramer và nghiệm`) + S(
          R`$\det A=\begin{vmatrix}m&1&1\\1&m&1\\1&1&m\end{vmatrix}$: cộng cột 2, cột 3 vào cột 1 ⇒ cột 1 thành $(m+2)(1,1,1)^T$ ⇒ $\det A=(m+2)\begin{vmatrix}1&1&1\\1&m&1\\1&1&m\end{vmatrix}$. Trừ dòng 1 khỏi dòng 2, dòng 3: $(m+2)\begin{vmatrix}1&1&1\\0&m-1&0\\0&0&m-1\end{vmatrix}=(m+2)(m-1)^2$.`,
          R`Hệ Cramer $\iff\det A\neq0\iff m\neq1$ và $m\neq-2$.`,
          R`$\det A_1=\begin{vmatrix}1&1&1\\m&m&1\\m^2&1&m\end{vmatrix}=1(m^2-1)-1(m^2-m^2)+1(m-m^3)=m^2-1+m-m^3=-(m-1)^2(m+1)$.`,
          R`$\det A_2=\begin{vmatrix}m&1&1\\1&m&1\\1&m^2&m\end{vmatrix}=m(m^2-m^2)-1(m-1)+1(m^2-m)=(m-1)^2$.`,
          R`$\det A_3=\begin{vmatrix}m&1&1\\1&m&m\\1&1&m^2\end{vmatrix}=m(m^3-m)-1(m^2-m)+1(1-m)=m^4-2m^2+1=(m-1)^2(m+1)^2$.`,
          R`Công thức Cramer: $x=\dfrac{\det A_1}{\det A}=-\dfrac{m+1}{m+2}$, $\ y=\dfrac{\det A_2}{\det A}=\dfrac{1}{m+2}$, $\ z=\dfrac{\det A_3}{\det A}=\dfrac{(m+1)^2}{m+2}$.`,
          R`Thử lại phương trình 1: $mx+y+z=\dfrac{-m(m+1)+1+(m+1)^2}{m+2}=\dfrac{m+2}{m+2}=1$ ✓.`) +
          A(R`a) Hệ Cramer $\iff m\notin\{1;-2\}$; nghiệm $\left(-\dfrac{m+1}{m+2};\ \dfrac1{m+2};\ \dfrac{(m+1)^2}{m+2}\right)$.`) +
          H(R`b) Hai giá trị đặc biệt`) + S(
          R`<b>$m=1$:</b> cả ba phương trình đều là $x+y+z=1$ ⇒ vô số nghiệm $(1-s-t;\ s;\ t)$, $s,t\in\mathbb R$.`,
          R`<b>$m=-2$:</b> hệ $-2x+y+z=1$, $x-2y+z=-2$, $x+y-2z=4$. Cộng ba phương trình: $0=3$ — vô lý ⇒ hệ <b>vô nghiệm</b>.`) +
          A(R`b) $m=1$: vô số nghiệm $(1-s-t;\,s;\,t)$; $m=-2$: vô nghiệm.`) +
          N(R`⚠️ Bẫy: khi $\det A=0$ <b>không</b> được kết luận ngay “vô nghiệm” — phải xét riêng (mục 4.2 chỉ áp dụng khi $\det A\neq0$). Ở đây $m=1$ cho vô số nghiệm, $m=-2$ mới vô nghiệm.`),
        x: R`<b>Phân tích đa thức (lớp 8):</b> $m^3-m^2-m+1=m^2(m-1)-(m-1)=(m-1)^2(m+1)$; $m^4-2m^2+1=(m^2-1)^2$.`,
        rubric: [[R`Tính đúng $\det A=(m+2)(m-1)^2$`, 0.5], [R`Tính đúng $\det A_1$, $\det A_2$, $\det A_3$`, 0.5], [R`Nghiệm theo Cramer`, 0.5], [R`Hai trường hợp $m=1$, $m=-2$`, 0.5]] },

      /* ---------------- CÂU 3 — CHƯƠNG 0 ---------------- */
      { n: 3, pts: 1.5, ch: 0, topic: "Đa thức: Horner, nghiệm bội, phân tích trên ℝ và ℂ, số dư", kb: ["3.3", "3.5", "3.6", "3.7"],
        q: R`Cho đa thức $P(x)=x^4+ax^3+bx^2-5x+2$.<br>a) Tìm $a,b$ để $P(x)$ chia hết cho $(x-1)^2$. Với $a,b$ vừa tìm, phân tích $P(x)$ thành tích các đa thức bất khả quy trên $\mathbb R$ và trên $\mathbb C$.<br>b) Tìm số dư khi chia $x^{2026}$ cho $(x-1)^2(x+1)$.`,
        idea: R`$P$ chia hết cho $(x-1)^2$ ⇔ $1$ là nghiệm bội $\ge2$ ⇔ chia $P$ cho $x-1$ <b>hai lần liên tiếp bằng sơ đồ Horner</b> đều dư 0 (hoặc $P(1)=P'(1)=0$). Câu b: số dư có bậc $\lt3$: $r=\alpha x^2+\beta x+\gamma$; thay các nghiệm của số chia ($x=1$ bội 2 ⇒ dùng thêm đạo hàm, $x=-1$).`,
        sol: H(R`a) Tìm $a,b$ và phân tích`) + S(
          R`Horner chia $P$ cho $x-1$ (hệ số $1,\ a,\ b,\ -5,\ 2$): $b_0=1$; $b_1=a+1$; $b_2=b+a+1$; $b_3=-5+a+b+1=a+b-4$; số dư $r_1=2+a+b-4=a+b-2$.`,
          R`Thương $Q_1=x^3+(a+1)x^2+(a+b+1)x+(a+b-4)$. Horner lần hai: $Q_1(1)=1+(a+1)+(a+b+1)+(a+b-4)=3a+2b-1$.`,
          R`$(x-1)^2\mid P\iff r_1=0$ và $Q_1(1)=0$ <span class="why">(mục 3.5: $x-1\mid P$ ⇔ $P(1)=0$ — định lý Bézout)</span> $\iff\begin{cases}a+b=2\\3a+2b=1\end{cases}\iff a=-3,\ b=5$.`,
          R`Khi đó $Q_1=x^3-2x^2+3x-2$; chia tiếp cho $x-1$ (Horner: $1,\ -1,\ 2$, dư 0) ⇒ $P=(x-1)^2(x^2-x+2)$.`,
          R`$x^2-x+2$ có $\Delta=1-8=-7\lt0$ ⇒ bất khả quy trên $\mathbb R$ (mục 3.7); trên $\mathbb C$ có hai nghiệm $\dfrac{1\pm i\sqrt7}{2}$ (mục 3.6).`) +
          A(R`a) $a=-3$, $b=5$. Trên $\mathbb R$: $P=(x-1)^2(x^2-x+2)$; trên $\mathbb C$: $P=(x-1)^2\Big(x-\dfrac{1+i\sqrt7}2\Big)\Big(x-\dfrac{1-i\sqrt7}2\Big)$.`) +
          H(R`b) Số dư của $x^{2026}$ khi chia cho $(x-1)^2(x+1)$`) + S(
          R`Số chia bậc 3 ⇒ số dư bậc $\le2$ (mục 3.3): $x^{2026}=(x-1)^2(x+1)Q(x)+\alpha x^2+\beta x+\gamma$.`,
          R`Thay $x=1$: $\alpha+\beta+\gamma=1$. Thay $x=-1$: $\alpha-\beta+\gamma=1$.`,
          R`Đạo hàm hai vế: $2026x^{2025}=\big[(x-1)^2(x+1)Q\big]'+2\alpha x+\beta$; số hạng đầu vẫn chứa thừa số $x-1$ nên bằng 0 tại $x=1$ ⇒ $2\alpha+\beta=2026$.`,
          R`Trừ hai phương trình đầu: $2\beta=0\Rightarrow\beta=0$ ⇒ $\alpha=1013$, $\gamma=1-1013=-1012$.`) +
          A(R`b) Số dư là $1013x^2-1012$.`),
        x: R`<b>Đạo hàm (lớp 11):</b> $(x^n)'=nx^{n-1}$; $(uv)'=u'v+uv'$, nên $\big[(x-1)^2G(x)\big]'=(x-1)\big[2G+(x-1)G'\big]$ vẫn có nghiệm $x=1$. <b>Tam thức bậc hai (lớp 10):</b> $\Delta\lt0$ ⇒ vô nghiệm thực, nghiệm phức $\frac{-b\pm i\sqrt{-\Delta}}{2a}$.`,
        rubric: [[R`Horner hai lần / lập hệ điều kiện`, 0.25], [R`$a=-3$, $b=5$`, 0.25], [R`Phân tích trên $\mathbb R$ và $\mathbb C$`, 0.5], [R`Số dư $1013x^2-1012$`, 0.5]] },

      /* ---------------- CÂU 4 — CHƯƠNG 4 ---------------- */
      { n: 4, pts: 2, ch: 4, topic: "Ánh xạ tuyến tính trên không gian đa thức: ma trận, Ker, Im", kb: ["1.1", "1.3", "2.2"],
        q: R`Cho ánh xạ $f:\mathbb R_3[X]\to\mathbb R_3[X]$, $f(p)=p(X+1)-p(X)$, trong đó $\mathbb R_3[X]$ là không gian các đa thức hệ số thực bậc $\le3$.<br>a) Chứng minh $f$ là ánh xạ tuyến tính. Tìm ma trận của $f$ trong cơ sở chính tắc $\{1,X,X^2,X^3\}$.<br>b) Tìm một cơ sở và số chiều của $\operatorname{Ker}f$ và $\operatorname{Im}f$.<br>c) Tìm đa thức $p\in\mathbb R_3[X]$ thỏa $p(0)=0$ và $f(p)=X^2$. Từ đó suy ra công thức tính tổng $1^2+2^2+\cdots+n^2$.`,
        idea: R`Ma trận: tính ảnh của từng vector cơ sở rồi viết <b>hệ số</b> của ảnh thành <b>cột</b>. Ker: các cột cho biết $f(a_0+a_1X+a_2X^2+a_3X^3)$; Im: sinh bởi ảnh các vector cơ sở. Câu c: đặt $p=aX^3+bX^2+cX$, đồng nhất hệ số; rồi cộng các đẳng thức $p(k+1)-p(k)=k^2$ (tổng “xếp ống lồng”).`,
        sol: H(R`a) Tuyến tính và ma trận`) + S(
          R`Với $p,q\in\mathbb R_3[X]$, $\alpha,\beta\in\mathbb R$: $f(\alpha p+\beta q)=(\alpha p+\beta q)(X+1)-(\alpha p+\beta q)(X)=\alpha\big[p(X+1)-p(X)\big]+\beta\big[q(X+1)-q(X)\big]=\alpha f(p)+\beta f(q)$. Ngoài ra $\deg f(p)\le3$ nên $f$ đi vào $\mathbb R_3[X]$ ⇒ $f$ tuyến tính (mục 1.1).`,
          R`$f(1)=1-1=0$; $f(X)=(X+1)-X=1$; $f(X^2)=(X+1)^2-X^2=2X+1$; $f(X^3)=(X+1)^3-X^3=3X^2+3X+1$.`,
          R`Viết tọa độ theo $\{1,X,X^2,X^3\}$ thành cột (mục 2.2): $M=\begin{pmatrix}0&1&1&1\\0&0&2&3\\0&0&0&3\\0&0&0&0\end{pmatrix}$.`) +
          A(R`a) $M=\begin{pmatrix}0&1&1&1\\0&0&2&3\\0&0&0&3\\0&0&0&0\end{pmatrix}$.`) +
          H(R`b) $\operatorname{Ker}f$, $\operatorname{Im}f$`) + S(
          R`$p=a_0+a_1X+a_2X^2+a_3X^3\in\operatorname{Ker}f\iff M(a_0,a_1,a_2,a_3)^T=0\iff a_1+a_2+a_3=0,\ 2a_2+3a_3=0,\ 3a_3=0\iff a_1=a_2=a_3=0$.`,
          R`$\operatorname{Ker}f=\{a_0\}$ = các đa thức hằng $=L(1)$, $\dim\operatorname{Ker}f=1$.`,
          R`$\operatorname{Im}f=L\big(f(1),f(X),f(X^2),f(X^3)\big)=L\big(1,\ 2X+1,\ 3X^2+3X+1\big)$. Ba đa thức có bậc $0,1,2$ khác nhau ⇒ ĐLTT ⇒ là cơ sở; $\dim\operatorname{Im}f=3$ và $\operatorname{Im}f=\mathbb R_2[X]$.`,
          R`Kiểm tra định lý số chiều (mục 1.3): $1+3=4=\dim\mathbb R_3[X]$ ✓.`) +
          A(R`b) $\operatorname{Ker}f=L(1)$, $\dim=1$; $\operatorname{Im}f=\mathbb R_2[X]$ với cơ sở $\{1,\,2X+1,\,3X^2+3X+1\}$ (hoặc $\{1,X,X^2\}$), $\dim=3$.`) +
          H(R`c) Giải $f(p)=X^2$ và tính tổng bình phương`) + S(
          R`$p(0)=0$ ⇒ $p=aX^3+bX^2+cX$. Theo câu a: $f(p)=a(3X^2+3X+1)+b(2X+1)+c=3aX^2+(3a+2b)X+(a+b+c)$.`,
          R`Đồng nhất với $X^2$: $3a=1$, $3a+2b=0$, $a+b+c=0$ ⇒ $a=\frac13$, $b=-\frac12$, $c=\frac16$.`,
          R`$p=\dfrac{X^3}3-\dfrac{X^2}2+\dfrac X6=\dfrac{X(X-1)(2X-1)}{6}$ (nghiệm duy nhất vì $\operatorname{Ker}f$ chỉ gồm hằng số và ta đã ép $p(0)=0$).`,
          R`Với mỗi số nguyên $k$: $k^2=f(p)(k)=p(k+1)-p(k)$. Cộng từ $k=1$ đến $n$, các số hạng triệt tiêu xen kẽ: $1^2+2^2+\cdots+n^2=p(n+1)-p(1)=\dfrac{(n+1)n(2n+1)}6-0$.`) +
          A(R`c) $p=\dfrac{X(X-1)(2X-1)}6$; $\ 1^2+2^2+\cdots+n^2=\dfrac{n(n+1)(2n+1)}6$.`),
        x: R`<b>Hằng đẳng thức (lớp 8):</b> $(X+1)^2=X^2+2X+1$, $(X+1)^3=X^3+3X^2+3X+1$. <b>Tổng xếp ống lồng:</b> $\sum_{k=1}^n\big(u_{k+1}-u_k\big)=u_{n+1}-u_1$.`,
        rubric: [[R`Chứng minh tuyến tính`, 0.25], [R`Ma trận đúng`, 0.5], [R`Ker f đúng`, 0.25], [R`Im f đúng`, 0.25], [R`Tìm đúng $p$`, 0.5], [R`Suy ra công thức tổng`, 0.25]] },

      /* ---------------- CÂU 5 — CHƯƠNG 1 ---------------- */
      { n: 5, pts: 1.5, ch: 1, topic: "Đường thẳng và mặt phẳng: giao điểm, góc, hình chiếu", kb: ["3.5", "3.6", "4.1", "4.2", "4.3"],
        q: R`Trong không gian $Oxyz$ cho đường thẳng $d:\ \dfrac{x-1}{2}=\dfrac{y+1}{1}=\dfrac{z-2}{-1}$ và mặt phẳng $(P):\ x+2y+z-4=0$.<br>a) Chứng minh $d$ cắt $(P)$. Tìm giao điểm $I$ và tính góc giữa $d$ và $(P)$.<br>b) Viết phương trình hình chiếu vuông góc $d'$ của $d$ lên $(P)$.<br>c) Viết phương trình đường thẳng $\Delta$ nằm trong $(P)$, đi qua $I$ và vuông góc với $d$.`,
        idea: R`$d$ cắt $(P)$ ⇔ $\vec u\cdot\vec n\neq0$. Góc giữa đường và mặt: $\sin\varphi=\dfrac{|\vec u\cdot\vec n|}{\|\vec u\|\|\vec n\|}$. Hình chiếu $d'$ = giao tuyến của $(P)$ với mặt phẳng $(Q)$ chứa $d$ và vuông góc $(P)$ (pháp tuyến $[\vec u,\vec n]$). $\Delta$ vuông góc cả $\vec u$ và $\vec n$ ⇒ chỉ phương $[\vec u,\vec n]$.`,
        sol: H(R`a) Giao điểm và góc`) + S(
          R`$d$ qua $A(1;-1;2)$, chỉ phương $\vec u=(2;1;-1)$; $(P)$ có pháp tuyến $\vec n=(1;2;1)$. $\vec u\cdot\vec n=2+2-1=3\neq0$ ⇒ $d$ không song song và không nằm trong $(P)$ ⇒ $d$ cắt $(P)$.`,
          R`Thế $x=1+2t$, $y=-1+t$, $z=2-t$ vào $(P)$: $(1+2t)+2(-1+t)+(2-t)-4=3t-3=0\Rightarrow t=1$ ⇒ $I(3;0;1)$.`,
          R`$\sin\varphi=\dfrac{|\vec u\cdot\vec n|}{\|\vec u\|\,\|\vec n\|}=\dfrac{3}{\sqrt6\cdot\sqrt6}=\dfrac12$ ⇒ $\varphi=30^\circ$ <span class="why">(góc giữa đường và mặt phụ với góc giữa $\vec u$ và $\vec n$, nên dùng sin)</span>.`) +
          A(R`a) $I(3;0;1)$; góc $(d,(P))=30^\circ$.`) +
          H(R`b) Hình chiếu $d'$`) + S(
          R`$[\vec u,\vec n]=\left(\begin{vmatrix}1&-1\\2&1\end{vmatrix};\begin{vmatrix}-1&2\\1&1\end{vmatrix};\begin{vmatrix}2&1\\1&2\end{vmatrix}\right)=(3;-3;3)$, chọn $\vec n_Q=(1;-1;1)$.`,
          R`Mặt phẳng $(Q)$ chứa $d$, vuông góc $(P)$: qua $A(1;-1;2)$, pháp tuyến $\vec n_Q$: $(x-1)-(y+1)+(z-2)=0\iff x-y+z-4=0$.`,
          R`$d'=(P)\cap(Q)$: chỉ phương $[\vec n,\vec n_Q]=\left(\begin{vmatrix}2&1\\-1&1\end{vmatrix};\begin{vmatrix}1&1\\1&1\end{vmatrix};\begin{vmatrix}1&2\\1&-1\end{vmatrix}\right)=(3;0;-3)\parallel(1;0;-1)$, đi qua $I(3;0;1)$ (vì $I\in d\subset(Q)$ và $I\in(P)$).`,
          R`Kiểm tra bằng cách khác: hình chiếu của $A$ lên $(P)$ là $H\big(\frac32;0;\frac52\big)$ và $H$ nằm trên $d'$ (ứng với $t=-\frac32$) ✓.`) +
          A(R`b) $d':\ \begin{cases}x=3+t\\y=0\\z=1-t\end{cases}$`) +
          H(R`c) Đường thẳng $\Delta$`) + S(
          R`$\Delta\subset(P)$ ⇒ chỉ phương vuông góc $\vec n$; $\Delta\perp d$ ⇒ chỉ phương vuông góc $\vec u$ ⇒ chọn $[\vec u,\vec n]\parallel(1;-1;1)$.`,
          R`$\Delta$ qua $I(3;0;1)$. Kiểm tra $\Delta\subset(P)$: $(3+t)+2(-t)+(1+t)-4=0$ ✓.`) +
          A(R`c) $\Delta:\ \dfrac{x-3}{1}=\dfrac{y}{-1}=\dfrac{z-1}{1}$.`),
        rubric: [[R`Chứng minh cắt, tìm $I$`, 0.25], [R`Góc $30^\circ$`, 0.25], [R`Mặt phẳng $(Q)$`, 0.25], [R`Phương trình $d'$`, 0.5], [R`Phương trình $\Delta$`, 0.25]] },

      /* ---------------- CÂU 6 — CHƯƠNG 3 ---------------- */
      { n: 6, pts: 1.5, ch: 3, topic: "Hệ vector chứa tham số: độc lập tuyến tính, hạng, bổ sung thành cơ sở", kb: ["2.2", "2.4", "2.6", "3.2"],
        q: R`Trong $\mathbb R^4$ cho các vector $a_1=(1,1,0,1)$, $a_2=(1,2,1,0)$, $a_3=(2,3,1,m)$, $a_4=(1,0,m,2)$.<br>a) Tìm $m$ để $\{a_1,a_2,a_3,a_4\}$ là một cơ sở của $\mathbb R^4$.<br>b) Với $m=1$: tìm hạng và một cơ sở của $L(a_1,a_2,a_3,a_4)$, chỉ ra một hệ thức phụ thuộc tuyến tính giữa các vector; bổ sung cơ sở đó thành một cơ sở của $\mathbb R^4$.`,
        idea: R`4 vector trong $\mathbb R^4$ là cơ sở ⇔ ĐLTT ⇔ hạng bằng 4. Khử Gauss các dòng, <b>ghi lại phép biến đổi</b> để đọc ra hệ thức phụ thuộc khi một dòng bị triệt tiêu. Bổ sung thành cơ sở: thêm các vector chính tắc $e_j$ ở những cột không có phần tử trụ.`,
        sol: H(R`a) Điều kiện là cơ sở`) + S(
          R`Xếp thành dòng: $D_2-D_1=a_2-a_1=(0,1,1,-1)$; $D_3-2D_1=a_3-2a_1=(0,1,1,m-2)$; $D_4-D_1=a_4-a_1=(0,-1,m,1)$.`,
          R`Khử cột 2: $(a_3-2a_1)-(a_2-a_1)=a_3-a_1-a_2=(0,0,0,m-1)$; $(a_4-a_1)+(a_2-a_1)=a_4+a_2-2a_1=(0,0,m+1,0)$.`,
          R`Dạng bậc thang (đổi chỗ hai dòng cuối): $\begin{pmatrix}1&1&0&1\\0&1&1&-1\\0&0&m+1&0\\0&0&0&m-1\end{pmatrix}$ ⇒ $\det(a_1,a_2,a_3,a_4)=-(m+1)(m-1)$.`,
          R`Là cơ sở $\iff$ hạng bằng 4 $\iff(m+1)(m-1)\neq0\iff m\neq\pm1$ <span class="why">(Mệnh đề 2.4: 4 vector ĐLTT trong không gian 4 chiều là cơ sở)</span>.`) +
          A(R`a) $m\neq1$ và $m\neq-1$.`) +
          H(R`b) Trường hợp $m=1$`) + S(
          R`Với $m=1$: dòng $a_3-a_1-a_2=(0,0,0,0)$ ⇒ hệ thức phụ thuộc $a_3=a_1+a_2$ (thử: $(1,1,0,1)+(1,2,1,0)=(2,3,1,1)$ ✓).`,
          R`Các dòng còn lại $(1,1,0,1)$, $(0,1,1,-1)$, $(0,0,2,0)$ khác 0, dạng bậc thang ⇒ hạng bằng 3; một cơ sở của $L(a_1,a_2,a_3,a_4)$ là $\{a_1,a_2,a_4\}$ (ba dòng trên là tổ hợp của đúng $a_1,a_2,a_4$).`,
          R`Các phần tử trụ nằm ở cột 1, 2, 3 ⇒ thêm $e_4=(0,0,0,1)$ (trụ ở cột 4): 4 dòng $(1,1,0,1),(0,1,1,-1),(0,0,2,0),(0,0,0,1)$ có dạng bậc thang ⇒ ĐLTT ⇒ $\{a_1,a_2,a_4,e_4\}$ là cơ sở của $\mathbb R^4$ (định thức bằng $2\neq0$).`) +
          A(R`b) Hạng 3; cơ sở $\{a_1,a_2,a_4\}$; hệ thức $a_3=a_1+a_2$; bổ sung $e_4=(0,0,0,1)$ được cơ sở $\{a_1,a_2,a_4,e_4\}$.`) +
          N(R`💡 Với $m=-1$: dòng $a_4+a_2-2a_1=0$ ⇒ hệ thức $a_4=2a_1-a_2$ — cách đọc hệ thức từ phép biến đổi giống hệt.`),
        rubric: [[R`Khử Gauss đúng, điều kiện $m\ne\pm1$`, 0.5], [R`Hạng 3, cơ sở và hệ thức khi $m=1$`, 0.5], [R`Bổ sung thành cơ sở có giải thích`, 0.5]] }
    ]
  });
})();
