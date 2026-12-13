/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 10 (đề thi thật, chép nguyên văn từ “Đề ĐSTT I.pdf”, trang 4:
   đề thi kết thúc học phần HK1 năm học 2025–2026, 120 phút, 5 câu, đề gốc không ghi điểm).
   Mọi đáp số đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const D = window.DSTT; D.exams = D.exams || [];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const N = (t) => `<div class="callout">${t}</div>`;

  D.exams.push({
    id: 10, title: "Đề số 10 — đề thi HK1 2025–2026", icon: "🏛️", goc: true,
    src: "Đề thi kết thúc học phần HK1 năm học 2025–2026, ngành Toán học — chép nguyên văn (đề gốc 120 phút, 5 câu, không ghi điểm; thang điểm ở đây là gợi ý)",
    time: 120, pdf: "de-thi/de10.pdf",
    q: [
      /* ---------------- CÂU I — ĐA THỨC NỘI SUY (CHƯƠNG 5, mục 4.2) ---------------- */
      { n: 1, lbl: "I", pts: 1.5, ch: 5, topic: "Đa thức nội suy bậc ≤ 2 qua 3 mốc (mốc âm)", kb: ["4.2"],
        q: R`Tìm đa thức nội suy $P(x)\in\mathbb R_2[x]$ với các mốc nội suy và giá trị nội suy cho bởi bảng dữ liệu sau
$$\begin{array}{c|c|c|c}x&-1&1&3\\\hline P(x)&2&6&34\end{array}$$`,
        idea: R`Đặt $P(x)=a+bx+cx^2$, lập hệ Vandermonde với các mốc $-1,1,3$ (đôi một khác nhau ⇒ nghiệm duy nhất, mục 4.2). Hai mốc đối nhau $\pm1$ giúp tách nhanh: $P(1)-P(-1)=2b$.`,
        sol: H(R`Cách 1 — Hệ Vandermonde`) + S(
          R`$P(-1)=a-b+c=2$; $\;P(1)=a+b+c=6$; $\;P(3)=a+3b+9c=34$. Định thức Vandermonde $=(1-(-1))(3-(-1))(3-1)=16\ne0$ ⇒ nghiệm duy nhất <span class="why">(mục 4.2)</span>.`,
          R`Trừ hai phương trình đầu: $2b=4\Rightarrow b=2$; cộng: $a+c=4$.`,
          R`Phương trình 3: $a+9c=34-6=28$. Trừ $a+c=4$: $8c=24\Rightarrow c=3$, $a=1$.`,
          R`<b>Thử lại:</b> $P(-1)=3-2+1=2$ ✓; $P(1)=3+2+1=6$ ✓; $P(3)=27+6+1=34$ ✓.`) +
          H(R`Cách 2 — Lagrange (kiểm tra)`) + S(
          R`$P=2\cdot\dfrac{(x-1)(x-3)}{(-2)(-4)}+6\cdot\dfrac{(x+1)(x-3)}{(2)(-2)}+34\cdot\dfrac{(x+1)(x-1)}{(4)(2)}=\tfrac14(x^2-4x+3)-\tfrac32(x^2-2x-3)+\tfrac{17}4(x^2-1)$.`,
          R`Hệ số $x^2$: $\frac14-\frac32+\frac{17}4=3$; hệ số $x$: $-1+3=2$; hệ số tự do: $\frac34+\frac92-\frac{17}4=1$ ✓.`) +
          A(R`$P(x)=3x^2+2x+1$.`),
        rubric: [[R`Lập đúng hệ điều kiện nội suy`, 0.5], [R`Nêu lý do nghiệm duy nhất`, 0.25], [R`Giải đúng $a=1,\ b=2,\ c=3$`, 0.5], [R`Kết luận, thử lại`, 0.25]] },

      /* ---------------- CÂU II — ĐỊNH THỨC CẤP 4 ĐỐI XỨNG (CHƯƠNG 5) ---------------- */
      { n: 2, lbl: "II", pts: 2, ch: 5, topic: "Ma trận cấp 4 chứa x² — điều kiện khả nghịch (thực, phức)", kb: ["2.2", "2.3", "3.1", "3.2"],
        q: R`Tìm các giá trị thực và phức của $x$ để ma trận $A=\begin{pmatrix}1&x^2&x^2&3\\x^2&1&3&x^2\\x^2&3&1&x^2\\3&x^2&x^2&1\end{pmatrix}$ khả nghịch.`,
        idea: R`Đặt $a=x^2$. Mỗi dòng gồm các số $1,\ a,\ a,\ 3$ nên <b>tổng mỗi dòng bằng $2a+4$</b>: cộng mọi cột vào cột 1, đặt thừa số chung, rồi khử dòng. $A$ khả nghịch $\iff\det A\ne0$.`,
        sol: S(
          R`Đặt $a=x^2$. $C_1\to C_1+C_2+C_3+C_4$: cột 1 thành $(2a+4,\ 2a+4,\ 2a+4,\ 2a+4)$; đặt $2a+4$ ra ngoài <span class="why">(mục 3.1, 2.2)</span>:
$$\det A=(2a+4)\begin{vmatrix}1&a&a&3\\1&1&3&a\\1&3&1&a\\1&a&a&1\end{vmatrix}.$$`,
          R`$D_2-D_1$, $D_3-D_1$, $D_4-D_1$: các dòng mới $(0,\ 1-a,\ 3-a,\ a-3)$, $(0,\ 3-a,\ 1-a,\ a-3)$, $(0,\ 0,\ 0,\ -2)$.`,
          R`Khai triển theo cột 1 (mục 3.2) rồi theo dòng cuối $(0,0,-2)$:
$$\det A=(2a+4)\begin{vmatrix}1-a&3-a&a-3\\3-a&1-a&a-3\\0&0&-2\end{vmatrix}=(2a+4)(-2)\begin{vmatrix}1-a&3-a\\3-a&1-a\end{vmatrix}.$$`,
          R`$\begin{vmatrix}1-a&3-a\\3-a&1-a\end{vmatrix}=(1-a)^2-(3-a)^2=\big[(1-a)-(3-a)\big]\big[(1-a)+(3-a)\big]=(-2)(4-2a)$.`,
          R`Vậy $\det A=(2a+4)\cdot(-2)\cdot(-2)(4-2a)=16(a+2)(2-a)=16(4-a^2)=16(2-x^2)(2+x^2)$.`,
          R`<b>Thử lại:</b> $x=0$: $A$ có $\det=16\cdot4=64$; tính trực tiếp với $a=0$: ma trận $\begin{pmatrix}1&0&0&3\\0&1&3&0\\0&3&1&0\\3&0&0&1\end{pmatrix}$ tách thành hai khối $\begin{vmatrix}1&3\\3&1\end{vmatrix}^2=(-8)^2=64$ ✓.`,
          R`$\det A=0\iff x^2=2$ hoặc $x^2=-2\iff x=\pm\sqrt2$ hoặc $x=\pm i\sqrt2$.`) +
          A(R`$\det A=16(2-x^2)(2+x^2)=-16(x^4-4)$.<br><b>Trên $\mathbb R$:</b> khả nghịch $\iff x\ne\pm\sqrt2$.<br><b>Trên $\mathbb C$:</b> khả nghịch $\iff x\notin\{\sqrt2,\ -\sqrt2,\ i\sqrt2,\ -i\sqrt2\}$.`) +
          N(R`💡 Cách nhìn khác: các vector $(1,1,1,1)$, $(1,-1,-1,1)$, $(1,1,-1,-1)$, $(1,-1,1,-1)$ là “vector riêng” của $A$ với các hệ số $2a+4$, $4-2a$, $-2$, $-2$; tích bằng $\det A$. ⚠️ Bẫy: quên nghiệm phức $x=\pm i\sqrt2$ của $x^2=-2$.`),
        x: R`<b>Hằng đẳng thức (lớp 8):</b> $u^2-v^2=(u-v)(u+v)$. <b>Số phức (Chương 0):</b> $x^2=-2\iff x=\pm i\sqrt2$.`,
        rubric: [[R`Nêu khả nghịch $\iff\det\ne0$`, 0.25], [R`Cộng cột, đặt thừa số $2x^2+4$`, 0.5], [R`Khử và tính đúng $\det A=16(4-x^4)$`, 0.75], [R`Tìm đủ 4 nghiệm, kết luận trên $\mathbb R$ và $\mathbb C$`, 0.5]] },

      /* ---------------- CÂU III — ĐỊNH LÝ SỐ CHIỀU, KER/IM, KHÔNG GIAN CON (CHƯƠNG 4) ---------------- */
      { n: 3, lbl: "III", pts: 2.5, ch: 4, topic: "Chứng minh định lý số chiều; Ker f, Im f (ℝ⁴ → ℝ³); không gian con x₂ = x₄", kb: ["1.3", "2.4"],
        q: R`1. Cho $V$ và $V'$ là các không gian vector trên trường số $\mathbb K$, $f:V\longrightarrow V'$ là ánh xạ tuyến tính. Chứng minh $\dim_{\mathbb K}\operatorname{Im}f+\dim_{\mathbb K}\operatorname{Ker}f=\dim_{\mathbb K}V$.<br>
2. Xác định cơ sở và số chiều của $\operatorname{Ker}f$ và $\operatorname{Im}f$ đối với ánh xạ tuyến tính:
$$f:\mathbb R^4\to\mathbb R^3,\quad f(x_1,x_2,x_3,x_4)=(x_1+x_2+x_3,\ x_1-x_3+x_4,\ 2x_1+x_2+x_4).$$
3. Chứng minh $W=\{(x_1,x_2,x_3,x_4)\in\mathbb R^4:\ x_2=x_4\}$ là không gian vector con của $\mathbb R^4$ và tìm một cơ sở của $W$.`,
        idea: R`<b>1.</b> Định lý số chiều (mục 1.3): cơ sở Ker f bổ sung thành cơ sở của $V$; ảnh của phần bổ sung là cơ sở của Im f. <b>2.</b> Ma trận + khử Gauss. <b>3.</b> $W$ là tập nghiệm của một phương trình tuyến tính thuần nhất (= nhân của ánh xạ tuyến tính $x\mapsto x_2-x_4$) nên là không gian con; tham số hóa để có cơ sở.`,
        sol: H(R`1) Chứng minh định lý số chiều`) + S(
          R`Giả sử $\dim V=n$ hữu hạn (xem lưu ý). $\operatorname{Ker}f\subset V$ có cơ sở $(e_1,\dots,e_k)$; bổ sung thành cơ sở $(e_1,\dots,e_n)$ của $V$ <span class="why">(Chương 3, mục 2.3)</span>.`,
          R`<b>Sinh:</b> $y=f\big(\sum_{i=1}^na_ie_i\big)=\sum_{i=k+1}^na_if(e_i)$ vì $f(e_i)=0$ với $i\le k$; vậy $f(e_{k+1}),\dots,f(e_n)$ sinh $\operatorname{Im}f$.`,
          R`<b>Độc lập:</b> $\sum_{i>k}b_if(e_i)=0\Rightarrow\sum_{i>k}b_ie_i\in\operatorname{Ker}f\Rightarrow\sum_{i>k}b_ie_i=\sum_{i\le k}c_ie_i\Rightarrow$ mọi $b_i=0$ (do $(e_1,\dots,e_n)$ độc lập tuyến tính).`,
          R`Do đó $\dim\operatorname{Im}f=n-k$, tức $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$. $\blacksquare$`) +
          N(R`⚠️ <b>Lưu ý về đề:</b> ý 1 không ghi giả thiết “hữu hạn chiều”, nhưng định lý (dạng đẳng thức số tự nhiên như mục 1.3) cần $\dim V\lt\infty$. Khi trình bày hãy ghi “giả sử $V$ hữu hạn chiều”. ($V'$ không cần hữu hạn chiều.)`) +
          H(R`2) Ker f và Im f`) + S(
          R`$A=\begin{pmatrix}1&1&1&0\\1&0&-1&1\\2&1&0&1\end{pmatrix}$. $D_2-D_1$, $D_3-2D_1$: $\begin{pmatrix}1&1&1&0\\0&-1&-2&1\\0&-1&-2&1\end{pmatrix}$; $D_3-D_2$: dòng 3 bằng 0 ⇒ $\operatorname{rank}A=2$, cột trụ 1 và 2.`,
          R`<b>Ker f:</b> $x_1+x_2+x_3=0$, $-x_2-2x_3+x_4=0$; tự do $x_3=s$, $x_4=t$ ⇒ $x_2=t-2s$, $x_1=-x_2-x_3=s-t$.`,
          R`$\operatorname{Ker}f=\{s(1,-2,1,0)+t(-1,1,0,1)\}$, cơ sở $\{(1,-2,1,0),\ (-1,1,0,1)\}$, $\dim=2$. <b>Thử lại:</b> $f(1,-2,1,0)=(0,\ 1-1,\ 2-2)=0$ ✓; $f(-1,1,0,1)=(0,\ -1+1,\ -2+1+1)=0$ ✓.`,
          R`<b>Im f</b>: cơ sở là hai cột trụ $f(e_1)=(1,1,2)$, $f(e_2)=(1,0,1)$, $\dim=2$; $\operatorname{Im}f=\{(y_1,y_2,y_3):\ y_3=y_1+y_2\}$ (kiểm tra các cột $(1,-1,0)$, $(0,1,1)$ cũng thỏa ✓). $2+2=4$ ✓.`) +
          A(R`2) $\operatorname{Ker}f$: cơ sở $\{(1,-2,1,0),(-1,1,0,1)\}$, $\dim=2$. $\;\operatorname{Im}f$: cơ sở $\{(1,1,2),(1,0,1)\}$, $\dim=2$.`) +
          H(R`3) Không gian con $W$`) + S(
          R`$0=(0,0,0,0)\in W$. Nếu $u,v\in W$ ($u_2=u_4$, $v_2=v_4$) và $\lambda\in\mathbb R$ thì $(u+\lambda v)_2=u_2+\lambda v_2=u_4+\lambda v_4=(u+\lambda v)_4$ ⇒ $u+\lambda v\in W$. Vậy $W$ là không gian con <span class="why">(Chương 3, mục 1.2)</span>.`,
          R`Phần tử của $W$: $(x_1,x_2,x_3,x_2)=x_1(1,0,0,0)+x_2(0,1,0,1)+x_3(0,0,1,0)$ ⇒ ba vector này sinh $W$.`,
          R`Chúng độc lập tuyến tính: tổ hợp bằng 0 cho $x_1=x_2=x_3=0$ (đọc tọa độ 1, 2, 3). Vậy là cơ sở, $\dim W=3$.`) +
          A(R`3) $W$ là không gian con; cơ sở $\{(1,0,0,0),\ (0,1,0,1),\ (0,0,1,0)\}$, $\dim W=3$.`),
        rubric: [[R`Ý 1: cơ sở Ker f bổ sung thành cơ sở $V$`, 0.25], [R`Ý 1: sinh + độc lập, kết luận`, 0.75], [R`Ý 2: khử Gauss, cơ sở và số chiều Ker f`, 0.5], [R`Ý 2: cơ sở và số chiều Im f`, 0.5], [R`Ý 3: chứng minh $W$ là không gian con`, 0.25], [R`Ý 3: cơ sở của $W$`, 0.25]] },

      /* ---------------- CÂU IV — f(P) = P + P′ (CHƯƠNG 4) ---------------- */
      { n: 4, lbl: "IV", pts: 2.5, ch: 4, topic: "Cơ sở của ℝ₂[x]; ma trận của f(P) = P + P′ trong cơ sở B; tính song ánh", kb: ["2.2", "1.3", "1.5"],
        q: R`Trong $\mathbb R_2[x]$ (không gian các đa thức có bậc $\le2$) cho hệ vector
$$\mathcal B=(P_1=1+x,\ P_2=1+x^2,\ P_3=1+x+2x^2).$$
1. Chứng tỏ $\mathcal B$ là một cơ sở của $\mathbb R_2[x]$.<br>
2. Xác định $M_{\mathcal B}^{\mathcal B}(f)$, ma trận biểu diễn ánh xạ tuyến tính $f$ trong cơ sở $\mathcal B$, với
$$f:\mathbb R_2[x]\longrightarrow\mathbb R_2[x],\quad f(P)=P(x)+P'(x),$$
trong đó $P'(x)$ là đạo hàm của $P$ tại $x$.<br>
3. Kiểm tra tính song ánh của ánh xạ $f$.`,
        idea: R`<b>1.</b> Định thức ma trận tọa độ $\ne0$. <b>2.</b> Tính $f(P_j)$ rồi giải hệ tìm tọa độ trong $\mathcal B$ — cột $j$ của ma trận (mục 2.2). <b>3.</b> $f$ là tự đồng cấu của không gian hữu hạn chiều: song ánh $\iff$ đơn ánh $\iff\operatorname{Ker}f=\{0\}\iff\det M\ne0$ (mục 1.3, 1.5).`,
        sol: H(R`1) $\mathcal B$ là cơ sở`) + S(
          R`Tọa độ theo $(1,x,x^2)$: $P_1=(1,1,0)$, $P_2=(1,0,1)$, $P_3=(1,1,2)$; $\det\begin{pmatrix}1&1&1\\1&0&1\\0&1&2\end{pmatrix}=1(0-1)-1(2-0)+1(1-0)=-2\ne0$ ⇒ độc lập, 3 vector trong không gian 3 chiều ⇒ cơ sở.`) +
          H(R`2) $M_{\mathcal B}^{\mathcal B}(f)$`) + S(
          R`$f(P_1)=(1+x)+1=2+x$; $\;f(P_2)=(1+x^2)+2x=1+2x+x^2$; $\;f(P_3)=(1+x+2x^2)+(1+4x)=2+5x+2x^2$.`,
          R`$\alpha P_1+\beta P_2+\gamma P_3=(\alpha+\beta+\gamma)+(\alpha+\gamma)x+(\beta+2\gamma)x^2$. Với $Q=q_0+q_1x+q_2x^2$: $\beta=q_0-q_1$, $\gamma=\frac{q_2-\beta}{2}$, $\alpha=q_1-\gamma$.`,
          R`$2+x$: $\beta=1$, $\gamma=-\frac12$, $\alpha=\frac32$. Thử: $\frac32(1+x)+(1+x^2)-\frac12(1+x+2x^2)=2+x$ ✓.`,
          R`$1+2x+x^2$: $\beta=-1$, $\gamma=1$, $\alpha=1$. Thử: $(1+x)-(1+x^2)+(1+x+2x^2)=1+2x+x^2$ ✓.`,
          R`$2+5x+2x^2$: $\beta=-3$, $\gamma=\frac52$, $\alpha=\frac52$. Thử: $\frac52(1+x)-3(1+x^2)+\frac52(1+x+2x^2)=2+5x+2x^2$ ✓.`) +
          A(R`2) $M_{\mathcal B}^{\mathcal B}(f)=\begin{pmatrix}\frac32&1&\frac52\\1&-1&-3\\-\frac12&1&\frac52\end{pmatrix}$.`) +
          H(R`3) Tính song ánh`) + S(
          R`<b>Ker f:</b> giả sử $P\ne0$, $\deg P=d$. Vì $\deg P'\lt d$ nên $P+P'$ có cùng hệ số bậc $d$ với $P$, khác 0 ⇒ $f(P)\ne0$. Vậy $\operatorname{Ker}f=\{0\}$, $f$ đơn ánh.`,
          R`Định lý số chiều: $\dim\operatorname{Im}f=3-0=3$ ⇒ $\operatorname{Im}f=\mathbb R_2[x]$, $f$ toàn ánh. Vậy $f$ <b>song ánh</b> (đẳng cấu tuyến tính, mục 1.5).`,
          R`<b>Kiểm tra bằng ma trận:</b> $\det M_{\mathcal B}^{\mathcal B}(f)=1\ne0$ (cũng bằng định thức của ma trận $f$ trong cơ sở chính tắc $\begin{pmatrix}1&1&0\\0&1&2\\0&0&1\end{pmatrix}$, tam giác với đường chéo $1,1,1$ — hai ma trận đồng dạng).`) +
          A(R`3) $f$ là song ánh ($\operatorname{Ker}f=\{0\}$, $\det M=1\ne0$); ngược lại $f^{-1}(Q)=Q-Q'+Q''$.`) +
          N(R`💡 Kiểm tra $f^{-1}$: $f(Q-Q'+Q'')=(Q-Q'+Q'')+(Q'-Q''+Q''')=Q+Q'''=Q$ vì $\deg Q\le2$ ⇒ $Q'''=0$ ✓.`),
        x: R`<b>Đạo hàm (lớp 11):</b> $(1+x+2x^2)'=1+4x$; bậc của $P'$ nhỏ hơn bậc của $P$ (khi $\deg P\ge1$), còn $P'=0$ khi $P$ là hằng.`,
        rubric: [[R`Ý 1: định thức $-2\ne0$, kết luận cơ sở`, 0.5], [R`Ý 2: tính $f(P_1),f(P_2),f(P_3)$`, 0.25], [R`Ý 2: tọa độ trong $\mathcal B$, ma trận đúng`, 1], [R`Ý 3: Ker f = 0 (hoặc $\det\ne0$)`, 0.5], [R`Ý 3: kết luận song ánh có lập luận`, 0.25]] },

      /* ---------------- CÂU V — TỔNG TRỰC TIẾP TRONG KHÔNG GIAN HÀM (CHƯƠNG 3) ---------------- */
      { n: 5, lbl: "V", pts: 1.5, ch: 3, topic: "L(sin x) ⊕ L(cos x) trong không gian hàm; cơ sở sin(x+1), sin(x+2)", kb: ["3.1", "2.2", "1.3"],
        q: R`Trong không gian các hàm số xác định trên $\mathbb R$ chứng minh<br>
1. Tổng $L(\sin x)+L(\cos x)$ là tổng trực tiếp.<br>
2. Hệ $f_1=\sin(x+1)$, $f_2=\sin(x+2)$ là cơ sở của $L(\sin x)+L(\cos x)$.`,
        idea: R`<b>1.</b> Tổng hai không gian con là trực tiếp $\iff$ giao bằng $\{0\}$ (mục 3.1). Một hàm vừa bằng $a\sin x$ vừa bằng $b\cos x$ với <b>mọi</b> $x$: thay $x=0$, $x=\frac\pi2$. <b>2.</b> Ý 1 cho $(\sin x,\cos x)$ là cơ sở, số chiều 2; khai triển $\sin(x+k)$ theo công thức cộng, kiểm tra định thức tọa độ $\ne0$.`,
        sol: H(R`1) Tổng trực tiếp`) + S(
          R`$L(\sin x)=\{a\sin x\}$, $L(\cos x)=\{b\cos x\}$ là các không gian con <span class="why">(mục 1.3)</span>. Lấy $h\in L(\sin x)\cap L(\cos x)$: $h(x)=a\sin x=b\cos x$ với mọi $x\in\mathbb R$.`,
          R`Thay $x=0$: $0=b$. Thay $x=\frac\pi2$: $a=0$. Vậy $h=0$ (hàm không), tức $L(\sin x)\cap L(\cos x)=\{0\}$.`,
          R`Do đó tổng $L(\sin x)+L(\cos x)$ là tổng trực tiếp: $L(\sin x)\oplus L(\cos x)$ <span class="why">(mục 3.1)</span>.`) +
          H(R`2) Cơ sở $f_1,f_2$`) + S(
          R`Từ ý 1: nếu $a\sin x+b\cos x=0$ với mọi $x$ thì $a\sin x=-b\cos x$ thuộc giao nên $a=b=0$ ⇒ $(\sin x,\cos x)$ độc lập tuyến tính, là cơ sở của $U=L(\sin x)\oplus L(\cos x)$, $\dim U=2$.`,
          R`Công thức cộng: $f_1=\sin(x+1)=\cos1\cdot\sin x+\sin1\cdot\cos x$, $\;f_2=\sin(x+2)=\cos2\cdot\sin x+\sin2\cdot\cos x$ ⇒ $f_1,f_2\in U$, tọa độ theo $(\sin x,\cos x)$ là $(\cos1,\sin1)$ và $(\cos2,\sin2)$.`,
          R`$\begin{vmatrix}\cos1&\cos2\\\sin1&\sin2\end{vmatrix}=\cos1\sin2-\sin1\cos2=\sin(2-1)=\sin1\neq0$ (vì $0\lt1\lt\pi$).`,
          R`Vậy $f_1,f_2$ độc lập tuyến tính; hai vector độc lập trong không gian 2 chiều là cơ sở <span class="why">(mục 2.2–2.4 Chương 3)</span>. $\blacksquare$`) +
          A(R`1) $L(\sin x)\cap L(\cos x)=\{0\}$ ⇒ tổng trực tiếp. 2) $f_1,f_2\in U$ và định thức tọa độ $=\sin1\ne0$ ⇒ $(f_1,f_2)$ là cơ sở của $L(\sin x)\oplus L(\cos x)$.`) +
          N(R`⚠️ Bẫy: “$a\sin x=b\cos x$” là đẳng thức <b>hàm</b> (đúng với mọi $x$), không phải phương trình theo $x$. Không được chia cho $\cos x$ rồi kết luận $\tan x=\frac ba$.`),
        x: R`<b>Lượng giác (lớp 10–11):</b> $\sin(x+k)=\sin x\cos k+\cos x\sin k$; $\cos1\sin2-\sin1\cos2=\sin(2-1)$; $\sin1\ne0$ vì $1\in(0;\pi)$.`,
        rubric: [[R`Ý 1: lấy phần tử của giao, thay $x=0$, $x=\frac\pi2$`, 0.5], [R`Ý 1: kết luận tổng trực tiếp`, 0.25], [R`Ý 2: khai triển $f_1,f_2$ theo $\sin x,\cos x$`, 0.25], [R`Ý 2: định thức $\sin1\ne0$, $\dim=2$ ⇒ cơ sở`, 0.5]] }
    ]
  });
})();
