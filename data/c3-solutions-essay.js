/* =========================================================
   CHƯƠNG 3 — LỜI GIẢI CHI TIẾT BÀI TỰ LUẬN
   idea = hướng suy nghĩ; sol = lời giải từng bước (giải thích vì sao); kb = mục giáo trình; x = kiến thức ngoài giáo trình
   Mọi đáp số đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[3];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const W = (t) => `<div class="callout" style="border-color:#f87171">⚠️ ${t}</div>`;
  const XC = R`<b>Giải tích (lớp 11–12, Giải tích 1):</b> tổng và tích một số với hàm liên tục / khả vi / khả tích / bị chặn vẫn có tính chất đó; tổng hai chuỗi lũy thừa có bán kính hội tụ $R_1,R_2>0$ hội tụ ít nhất trên $|x|\lt\min(R_1,R_2)$.`;
  const XL = R`<b>Giới hạn dãy số (lớp 11):</b> $u_n\to a$, $v_n\to b$ ⇒ $\alpha u_n+\beta v_n\to\alpha a+\beta b$. Bất đẳng thức tam giác $|a+b|\le|a|+|b|$.`;
  const XD = R`<b>Đạo hàm (lớp 11–12):</b> $(e^{kx})'=ke^{kx}$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$, đạo hàm của tổng bằng tổng các đạo hàm. Đẳng thức đúng với mọi $x$ trong một khoảng thì lấy đạo hàm hai vế vẫn đúng.`;
  const XT = R`<b>Công thức nhân đôi (lớp 11):</b> $\cos2x=2\cos^2x-1$ ⇔ $\cos^2x=\frac{1+\cos2x}2$.`;
  const XDET = R`<b>Định thức (Chương I, Chương V):</b> cấp 2: $ad-bc$; cấp 3: khai triển theo dòng 1 với dấu $+,-,+$. $n$ vector trong $K^n$ ĐLTT ⇔ định thức ma trận tọa độ khác 0.`;
  const XG = R`<b>Thuật toán Gauss (Chương II):</b> biến đổi sơ cấp trên dòng đưa ma trận về bậc thang; hạng = số dòng khác 0; hệ thuần nhất $n$ ẩn có $n-r$ ẩn tự do.`;
  const XP = R`<b>Đa thức (Chương 0):</b> đa thức bằng 0 ⇔ mọi hệ số bằng 0; hai đa thức bằng nhau ⇔ đồng nhất hệ số. Đa thức 0 không có bậc. Đạo hàm của hạng tử bậc cao nhất $a_nX^n$ là $na_nX^{n-1}$.`;
  const XTA = R`<b>Công thức Taylor cho đa thức (Giải tích) và nhị thức Newton (lớp 10):</b> $P(X+h)=\sum_{k=0}^n\frac{h^k}{k!}P^{(k)}(X)$ đúng tuyệt đối với đa thức bậc $n$. Kiểm chứng với $P=X^m$: $(X+h)^m=\sum_k\binom mkh^kX^{m-k}$ và $\frac{1}{k!}(X^m)^{(k)}=\frac{m!}{k!(m-k)!}X^{m-k}=\binom mkX^{m-k}$; cộng tuyến tính cho mọi $P$.`;
  const XM = R`<b>Ma trận (Chương II):</b> phép cộng và nhân số có 8 tính chất (giao hoán, kết hợp, ma trận $O$, ma trận đối, phân phối…); chuyển vị: $\,{}^t(\alpha A+\beta B)=\alpha\,{}^tA+\beta\,{}^tB$, $\,{}^t({}^tA)=A$.`;
  const XE = R`<b>Quan hệ tương đương (Chương 0):</b> phản xạ, đối xứng, bắc cầu; chia tập thành các lớp tương đương rời nhau.`;

  const E = {
    e1: { kb: ["1.1", "1.2"], x: XC,
      idea: R`Phần đầu: mọi tiên đề đúng “<b>tại từng điểm $x$</b>” vì chúng đúng với số thực. Phần sau: với mỗi tập con, hỏi “hàm 0 có thuộc không, tổng và bội có giữ tính chất không” (mục 1.2). Chỉ tập “không âm” bị hỏng khi nhân với số âm.`,
      sol: H(R`Tập $F(\mathbb R)$ các hàm $\mathbb R\to\mathbb R$ là không gian vector`) + S(R`Phép toán: $(f+g)(x)=f(x)+g(x)$, $(\alpha f)(x)=\alpha f(x)$ — kết quả vẫn là hàm $\mathbb R\to\mathbb R$ (đóng).`,
          R`(V1), (V2): $(f+g)(x)=f(x)+g(x)=g(x)+f(x)=(g+f)(x)$ với mọi $x$; tương tự tính kết hợp — vì phép cộng số thực giao hoán, kết hợp.`,
          R`(V3): hàm $O(x)\equiv0$ thỏa $f+O=f$. (V4): $(-f)(x)=-f(x)$ thỏa $f+(-f)=O$.`,
          R`(V5)–(V8): tại mỗi $x$: $(\alpha+\beta)f(x)=\alpha f(x)+\beta f(x)$, $\alpha(f(x)+g(x))=\alpha f(x)+\alpha g(x)$, $\alpha(\beta f(x))=(\alpha\beta)f(x)$, $1f(x)=f(x)$ ⇒ đủ 8 tiên đề (mục 1.1).`) +
        H(R`Các tập con (dùng tiêu chuẩn mục 1.2: $\alpha f+\beta g\in W$)`) + S(R`a) Hàm liên tục: $\alpha f+\beta g$ liên tục ⇒ <b>là</b> không gian con.`,
          R`b) Hàm không âm: $f\equiv1\ge0$ nhưng $(-1)f\equiv-1$ âm ⇒ <b>không</b>.`,
          R`c) Hàm hằng: $f\equiv a$, $g\equiv b$ ⇒ $\alpha f+\beta g\equiv\alpha a+\beta b$ hằng ⇒ <b>là</b>.`,
          R`d) Hàm khả vi: $(\alpha f+\beta g)'=\alpha f'+\beta g'$ tồn tại ⇒ <b>là</b>.`,
          R`e) Hàm khả tích trên $[a,b]$: $\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg$ tồn tại ⇒ <b>là</b>.`,
          R`f) Hàm biểu diễn được bằng chuỗi lũy thừa tại 0 với bán kính hội tụ dương: $\alpha\sum a_nx^n+\beta\sum b_nx^n=\sum(\alpha a_n+\beta b_n)x^n$ hội tụ khi $|x|\lt\min(R_1,R_2)$ ⇒ <b>là</b>; hàm 0 là chuỗi mọi hệ số 0.`,
          R`g) Hàm bị chặn: $|f|\le M$, $|g|\le M'$ ⇒ $|\alpha f+\beta g|\le|\alpha|M+|\beta|M'$ ⇒ <b>là</b>.`) +
        A(R`$F(\mathbb R)$ là không gian vector; a), c), d), e), f), g) là không gian con; b) không phải.`) },
    e2: { kb: ["1.2"], x: XD,
      idea: R`a) là tập nghiệm của phương trình vi phân <b>tuyến tính thuần nhất</b> (Ví dụ e mục 1.2). b) có vế phải $x\neq0$ ⇒ “không thuần nhất”, giống hệ $Ax=b$ với $b\neq O$: không chứa $O$.`,
      sol: H(R`a) $W_1=\{f:f''+f=0\}$`) + S(R`Hàm 0 thỏa $0''+0=0$ ⇒ $W_1\neq\varnothing$.`,
          R`Với $f,g\in W_1$: $(\alpha f+\beta g)''+(\alpha f+\beta g)=\alpha(f''+f)+\beta(g''+g)=\alpha\cdot0+\beta\cdot0=0$ (đạo hàm tuyến tính).`,
          R`⇒ $\alpha f+\beta g\in W_1$ ⇒ $W_1$ là không gian con (mục 1.2).`) +
        H(R`b) $W_2=\{f:f''+f=x\}$`) + S(R`Hàm 0: $0''+0=0$, phải bằng $x$ với mọi $x\in[a,b]$ — sai tại mọi $x\neq0$ (đoạn $[a,b]$ có $a\lt b$ nên chứa điểm khác 0) ⇒ $O\notin W_2$.`,
          R`Cách khác: $f,g\in W_2$ ⇒ $(f+g)''+(f+g)=2x\neq x$ ⇒ không đóng với phép cộng.`) +
        A(R`a) là không gian con; b) không là không gian con.`) },
    e3: { kb: ["1.2"], x: XM,
      idea: R`a) điều kiện “$a_{11}=0$” tuyến tính thuần nhất. b) “hệ số nguyên” không bền khi nhân với số không nguyên.`,
      sol: H(R`a)`) + S(R`$O\in W_1$ (phần tử $(1,1)$ bằng 0).`, R`$A,B\in W_1$: phần tử $(1,1)$ của $\alpha A+\beta B$ là $\alpha a_{11}+\beta b_{11}=0$ (phép toán ma trận theo từng phần tử — Chương II) ⇒ $\alpha A+\beta B\in W_1$.`) +
        H(R`b)`) + S(R`Lấy $A=E_{11}$ (phần tử $(1,1)$ bằng 1, còn lại 0) $\in W_2$, $\alpha=\frac12\in K$.`, R`$\frac12E_{11}$ có phần tử $\frac12\notin\mathbb Z$ ⇒ không đóng với nhân số ⇒ không là không gian con.`) +
        A(R`a) là không gian con; b) không.`) },
    e4: { kb: ["1.1", "1.2"], x: XL,
      idea: R`$S$ giống $\mathbb R^n$ nhưng có vô hạn tọa độ — mọi tiên đề đúng vì đúng ở từng số hạng. Hai tập con dùng tính chất của giới hạn và của dãy bị chặn.`,
      sol: H(R`$S$ là không gian vector`) + S(R`Phép toán theo từng số hạng cho kết quả là dãy số thực (đóng).`, R`(V1)–(V8) đúng ở số hạng thứ $n$ với mọi $n$ vì đúng với số thực; $O=(0,0,\dots)$, $-u=(-u_n)$ (xem dạng 1).`) +
        H(R`a) Dãy hội tụ`) + S(R`Dãy 0 hội tụ về 0.`, R`$u_n\to a$, $v_n\to b$ ⇒ $\alpha u_n+\beta v_n\to\alpha a+\beta b$ ⇒ hội tụ ⇒ <b>là</b> không gian con.`) +
        H(R`b) Dãy bị chặn`) + S(R`Dãy 0 bị chặn.`, R`$|u_n|\le M$, $|v_n|\le M'$ ⇒ $|\alpha u_n+\beta v_n|\le|\alpha|M+|\beta|M'$ ⇒ <b>là</b> không gian con.`) +
        A(R`$S$ là không gian vector; cả a) và b) đều là không gian con.`) },
    e5: { kb: ["1.2"], x: "",
      idea: R`Ba điều kiện: tuyến tính thuần nhất (là), “$=1$” (không chứa $O$), “tích $=0$” (không đóng với phép cộng khi $n\ge2$).`,
      sol: H(R`a)`) + S(R`$O$ có tổng tọa độ 0.`, R`$\sum(\alpha x_i+\beta y_i)=\alpha\sum x_i+\beta\sum y_i=0$ ⇒ <b>là</b> không gian con.`) +
        H(R`b)`) + S(R`$O$ có tổng $0\neq1$ ⇒ $O\notin W$ ⇒ <b>không</b>.`) +
        H(R`c)`) + S(R`Với $n\ge2$: $x=(1,0,\dots,0)$, $y=(0,1,\dots,1)$ đều có tích 0.`, R`$x+y=(1,\dots,1)$ có tích 1 ⇒ <b>không</b> là không gian con.`, R`(Trường hợp $n=1$: tập là $\{0\}$ — không gian con tầm thường.)`) +
        A(R`Chỉ a) là không gian con (c) là không gian con chỉ khi $n=1$).`) },
    e6: { kb: ["1.2"], x: XP,
      idea: R`a) “giá trị tại 0” tuyến tính: $(\alpha p+\beta q)(0)=\alpha p(0)+\beta q(0)$. b) đa thức 0 không có bậc $k$, và bậc có thể tụt khi cộng.`,
      sol: H(R`a)`) + S(R`Đa thức 0 có $p(0)=0$.`, R`$(\alpha p+\beta q)(0)=\alpha\cdot0+\beta\cdot0=0$ ⇒ <b>là</b> không gian con (đó là các đa thức không có hệ số tự do).`) +
        H(R`b)`) + S(R`Đa thức 0 không có bậc $k$ ⇒ $O\notin W$.`, R`Với $k\ge1$: $X^k$ và $1-X^k$ đều có bậc $k$ nhưng tổng là $1$ bậc 0 ⇒ không đóng với phép cộng.`) +
        A(R`a) là không gian con; b) không.`) },
    e7: { kb: ["2.1"], x: R`<b>Giải hệ bậc nhất (lớp 10):</b> so sánh từng tọa độ, giải hai phương trình rồi thử vào phương trình còn lại.`,
      idea: R`$x$ là tổ hợp tuyến tính của $a,b$ ⇔ hệ $\alpha a+\beta b=x$ có nghiệm (Nhận xét mục 2.1).`,
      sol: S(R`$\alpha a+\beta b=\alpha(1,1,0)+\beta(0,1,1)=(\alpha,\ \alpha+\beta,\ \beta)$.`, R`Cho bằng $(2,6,4)$: $\alpha=2$ (tọa độ 1), $\beta=4$ (tọa độ 3).`, R`Kiểm tọa độ 2: $\alpha+\beta=6$ ✔ ⇒ hệ có nghiệm.`) + A(R`Có: $x=2a+4b$.`) },
    e8: { kb: ["2.2", "2.6"], x: XDET,
      idea: R`3 vector trong $\mathbb R^4$ PTTT ⇔ hạng ma trận $3\times4$ nhỏ hơn 3 ⇔ <b>mọi</b> định thức con cấp 3 bằng 0 (hoặc khử Gauss). Chọn định thức con ít tham số nhất trước.`,
      sol: S(R`Ma trận dòng $\begin{pmatrix}1&2&\alpha&1\\\alpha&1&2&3\\0&1&\beta&0\end{pmatrix}$ (sơ đồ mục 2.6).`,
          R`Định thức con các cột 1, 2, 4: $\begin{vmatrix}1&2&1\\\alpha&1&3\\0&1&0\end{vmatrix}$; khai triển theo dòng 3: $-1\cdot\begin{vmatrix}1&1\\\alpha&3\end{vmatrix}=-(3-\alpha)=\alpha-3$ ⇒ cần $\alpha=3$.`,
          R`Với $\alpha=3$, các cột 2, 3, 4: $\begin{vmatrix}2&3&1\\1&2&3\\1&\beta&0\end{vmatrix}=2(0-3\beta)-3(0-3)+1(\beta-2)=7-5\beta$ ⇒ cần $\beta=\frac75$.`,
          R`Kiểm tra hai định thức con còn lại với $\alpha=3,\beta=\frac75$: cột 1, 2, 3: $\alpha^2-2\alpha\beta+\beta-2=9-\frac{42}5+\frac75-2=0$ ✔; cột 1, 3, 4: $\beta(\alpha-3)=0$ ✔ ⇒ hạng 2 ⇒ PTTT.`,
          R`Hệ thức: giải $ax+by+cz=O$: tọa độ 1: $a+3b=0$; tọa độ 2: $2a+b+c=0$. Chọn $b=-1$ ⇒ $a=3$, $c=-5$. Kiểm tọa độ 3: $3\cdot3-2-5\cdot\frac75=0$ ✔, tọa độ 4: $3-3=0$ ✔.`) +
        A(R`$\alpha=3$, $\beta=\frac75$; khi đó $3x-y-5z=O$ (tức $y=3x-5z$).`) },
    e9: { kb: ["2.2"], x: XDET,
      idea: R`Không có tọa độ cụ thể: giả sử tổ hợp bằng $O$, gom hệ số theo $e_1,e_2,e_3$, dùng tính ĐLTT của $e_i$ để được hệ thuần nhất cho các $\lambda$. Hệ chỉ có nghiệm 0 ⇔ ma trận hệ số có định thức $\neq0$.`,
      sol: H(R`a) $e_1,\ e_1+e_2,\ e_1+e_2+e_3$`) + S(R`$\lambda_1e_1+\lambda_2(e_1+e_2)+\lambda_3(e_1+e_2+e_3)=(\lambda_1+\lambda_2+\lambda_3)e_1+(\lambda_2+\lambda_3)e_2+\lambda_3e_3=O$.`, R`$e_i$ ĐLTT ⇒ $\lambda_3=0$, $\lambda_2+\lambda_3=0$, $\lambda_1+\lambda_2+\lambda_3=0$ ⇒ $\lambda_1=\lambda_2=\lambda_3=0$ ⇒ <b>ĐLTT</b>.`) +
        H(R`b) $e_1+e_2,\ e_2+e_3,\ e_3+e_1$`) + S(R`Gom hệ số: $(\lambda_1+\lambda_3)e_1+(\lambda_1+\lambda_2)e_2+(\lambda_2+\lambda_3)e_3=O$ ⇒ $\lambda_1+\lambda_3=\lambda_1+\lambda_2=\lambda_2+\lambda_3=0$.`, R`Cộng lại: $2(\lambda_1+\lambda_2+\lambda_3)=0$ ⇒ tổng bằng 0 ⇒ trừ đi từng phương trình: $\lambda_2=\lambda_3=\lambda_1=0$ ⇒ <b>ĐLTT</b> (định thức hệ số bằng 2).`) +
        H(R`c) $e_1+e_2,\ e_1+e_3,\ e_3$`) + S(R`$(\lambda_1+\lambda_2)e_1+\lambda_1e_2+(\lambda_2+\lambda_3)e_3=O$ ⇒ $\lambda_1=0$, $\lambda_2=0$, $\lambda_3=0$ ⇒ <b>ĐLTT</b>.`) +
        A(R`Cả ba hệ đều độc lập tuyến tính.`) },
    e10: { kb: ["2.4", "2.5"], x: XDET,
      idea: R`Đồng nhất đa thức với vector hệ số (mục 2.5). 3 vector trong không gian 3 chiều: ĐLTT ⇔ định thức khác 0.`,
      sol: S(R`Theo cơ sở $(1,X,X^2)$: $p\leftrightarrow(1,1,2)$, $q\leftrightarrow(1,3,1)$, $r\leftrightarrow(m,1,-2)$ (tương ứng 1–1 giữ phép toán, Nhận xét mục 2.5).`,
          R`$\alpha p+\beta q+\gamma r=0$ ⇔ hệ thuần nhất có ma trận các cột là ba vector trên; ĐLTT ⇔ ma trận khả nghịch ⇔ $\det\neq0$.`,
          R`$\begin{vmatrix}1&1&2\\1&3&1\\m&1&-2\end{vmatrix}=1\cdot(3\cdot(-2)-1\cdot1)-1\cdot(1\cdot(-2)-1\cdot m)+2\cdot(1\cdot1-3m)=-7+2+m+2-6m=-5m-3$.`,
          R`$-5m-3\neq0\iff m\neq-\frac35$. (Với $m=-\frac35$: $p,q,r$ PTTT.)`) + A(R`$m\neq-\frac35$.`) },
    e11: { kb: ["1.3", "2.2"], x: "",
      idea: R`$y$ nằm trong $L(x,y)$, nên nằm trong $L(x,z)$ ⇒ $y$ biểu diễn được qua $x,z$ ⇒ PTTT. Điều ngược lại: PTTT chỉ nói “có một vector thừa”, chưa chắc $y,z$ “thay được cho nhau”.`,
      sol: H(R`Chiều thuận`) + S(R`$y\in L(x,y)$ (mục 1.3) $=L(x,z)$ ⇒ $y=\alpha x+\beta z$ với $\alpha,\beta\in K$.`, R`⇒ $\alpha x+(-1)y+\beta z=O$, hệ số của $y$ là $-1\neq0$ ⇒ $x,y,z$ PTTT (định nghĩa 2.2).`) +
        H(R`Điều ngược lại: <b>sai</b>`) + S(R`Trong $\mathbb R^2$: $x=(1,0)$, $y=(2,0)$, $z=(0,1)$. Ba vector trong $\mathbb R^2$ ⇒ PTTT (Mệnh đề 2.4 ii).`, R`$L(x,y)$ là trục hoành, $L(x,z)=\mathbb R^2$ ⇒ $L(x,y)\neq L(x,z)$.`) +
        A(R`Chiều thuận đúng; điều ngược lại sai.`) },
    e12: { kb: ["1.3"], x: XT,
      idea: R`$L(A)$ là không gian con <b>bé nhất</b> chứa $A$ ⇒ muốn $L(A)=L(B)$ chỉ cần $A\subset L(B)$ và $B\subset L(A)$. Dùng công thức nhân đôi.`,
      sol: S(R`$\varphi_0=\cos0x=1=\psi_0$, $\varphi_1=\cos x=\psi_1$.`,
          R`$\varphi_2(x)=\cos2x=2\cos^2x-1=2\psi_2(x)-\psi_0(x)$ ⇒ $\varphi_2\in L(\psi_0,\psi_1,\psi_2)$. Vậy $\varphi_0,\varphi_1,\varphi_2\in L(\psi_0,\psi_1,\psi_2)$, mà $L(\varphi_0,\varphi_1,\varphi_2)$ là không gian con bé nhất chứa chúng ⇒ $L(\varphi)\subset L(\psi)$.`,
          R`$\psi_2(x)=\cos^2x=\frac12+\frac12\cos2x=\frac12\varphi_0+\frac12\varphi_2$ ⇒ $\psi_0,\psi_1,\psi_2\in L(\varphi)$ ⇒ $L(\psi)\subset L(\varphi)$.`,
          R`Hai bao hàm ngược chiều ⇒ bằng nhau.`) + A(R`$L(\varphi_0,\varphi_1,\varphi_2)=L(\psi_0,\psi_1,\psi_2)$.`) },
    e13: { kb: ["1.1", "2.2"], x: XD,
      idea: R`Vector không của $C[a,b]$ là hàm 0: đẳng thức tổ hợp đúng <b>với mọi</b> $x\in[a,b]$, nên được lấy đạo hàm. Khử dần từng hàm.`,
      sol: H(R`a) $e^x,e^{2x},e^{3x}$`) + S(R`Giả sử $\alpha e^x+\beta e^{2x}+\gamma e^{3x}=0$ với mọi $x\in[a,b]$. Chia cho $e^x>0$: $\alpha+\beta e^x+\gamma e^{2x}=0$.`,
          R`Đạo hàm: $\beta e^x+2\gamma e^{2x}=0$ ⇒ chia $e^x$: $\beta+2\gamma e^x=0$ ⇒ đạo hàm: $2\gamma e^x=0$ ⇒ $\gamma=0$.`,
          R`Thay lại: $\beta=0$, rồi $\alpha=0$ ⇒ ĐLTT. (Kiểm tra bằng SymPy: định thức Wronski $W=2e^{6x}\neq0$.)`) +
        H(R`b) $\sin x,\cos x,e^x$`) + S(R`Giả sử $\alpha\sin x+\beta\cos x+\gamma e^x=0$ (1) với mọi $x\in[a,b]$.`,
          R`Đạo hàm hai lần: $-\alpha\sin x-\beta\cos x+\gamma e^x=0$ (2). Cộng (1) và (2): $2\gamma e^x=0$ ⇒ $\gamma=0$.`,
          R`Còn $\alpha\sin x+\beta\cos x=0$ (3); đạo hàm: $\alpha\cos x-\beta\sin x=0$ (4).`,
          R`Bình phương (3), (4) rồi cộng: $(\alpha^2+\beta^2)(\sin^2x+\cos^2x)=0$ ⇒ $\alpha^2+\beta^2=0$ ⇒ $\alpha=\beta=0$ ⇒ ĐLTT. (Wronski $=-2e^x\neq0$.)`) +
        A(R`Cả hai hệ hàm đều độc lập tuyến tính.`) },
    e14: { kb: ["2.3", "2.4"], x: R`<b>Giải hệ 2 ẩn (lớp 9–10):</b> nhân PT1 với $d$, PT2 với $c$ rồi trừ để khử $y$ — cách làm của quy tắc Cramer.`,
      idea: R`$\dim\mathbb R^2=2$: hai vector là cơ sở ⇔ ĐLTT (Mệnh đề 2.4 iii) ⇔ hệ thuần nhất $2\times2$ chỉ có nghiệm 0 ⇔ $ad-bc\neq0$.`,
      sol: S(R`Hai vector trong không gian 2 chiều: cơ sở ⇔ ĐLTT (Mệnh đề 2.4 iii; một hệ 2 vector ĐLTT là cơ sở, và cơ sở thì ĐLTT).`,
          R`Xét $x(a,b)+y(c,d)=(0,0)$: $\begin{cases}ax+cy=0\\bx+dy=0\end{cases}$. Lấy $d\cdot$PT1 $-c\cdot$PT2: $(ad-bc)x=0$; lấy $a\cdot$PT2 $-b\cdot$PT1: $(ad-bc)y=0$.`,
          R`(⇐) Nếu $ad-bc\neq0$ ⇒ $x=y=0$ ⇒ ĐLTT ⇒ cơ sở.`,
          R`(⇒) Nếu $ad-bc=0$: $(x,y)=(d,-b)$ cho $ad-bc=0$ và $bd-db=0$ ⇒ là nghiệm; nếu $(d,-b)=(0,0)$ dùng $(c,-a)$; nếu $a=b=c=d=0$ thì $(1,1)$. Luôn có nghiệm khác 0 ⇒ PTTT ⇒ không là cơ sở. Phản đảo: cơ sở ⇒ $ad-bc\neq0$.`) +
        A(R`$(a,b),(c,d)$ là cơ sở của $\mathbb R^2$ $\iff ad-bc\neq0$.`) },
    e15: { kb: ["2.4", "2.5"], x: XG,
      idea: R`Sơ đồ mục 2.5: $(e_1\ e_2\ e_3\mid x)\to(I_3\mid x_{\mathcal B})$. Nếu vế trái về được $I_3$ (hạng 3) thì $\mathcal B$ là cơ sở, cột cuối là tọa độ.`,
      sol: H(R`a) Cơ sở chính tắc`) + S(R`$(e_1\ e_2\ e_3)=I_3$ đã là ma trận đơn vị ⇒ cơ sở (Ví dụ b mục 2.2).`, R`$x=(1,2,3)=1e_1+2e_2+3e_3$ ⇒ $x_{\mathcal B}=(1,2,3)$.`) +
        H(R`b)`) + S(R`$\left(\begin{array}{rrr|r}1&1&1&6\\1&1&2&9\\1&2&3&14\end{array}\right)\xrightarrow{D_2-D_1,\ D_3-D_1}\left(\begin{array}{rrr|r}1&1&1&6\\0&0&1&3\\0&1&2&8\end{array}\right)\xrightarrow{D_2\leftrightarrow D_3}\left(\begin{array}{rrr|r}1&1&1&6\\0&1&2&8\\0&0&1&3\end{array}\right)$.`,
          R`3 trụ ⇒ hạng 3 ⇒ $e_1,e_2,e_3$ ĐLTT, 3 vector trong $\mathbb R^3$ ⇒ cơ sở (Mệnh đề 2.4 iii).`,
          R`$D_2-2D_3$, $D_1-D_3$: $(1,1,0\mid3)$, $(0,1,0\mid2)$; $D_1-D_2$: $(1,0,0\mid1)$ ⇒ $(I_3\mid(1,2,3))$.`,
          R`Thử lại: $(1,1,1)+2(1,1,2)+3(1,2,3)=(6,9,14)$ ✔.`) +
        A(R`a) $x_{\mathcal B}=(1,2,3)$; b) $x_{\mathcal B}=(1,2,3)$.`) },
    e16: { kb: ["2.4", "2.5"], x: XG,
      idea: R`Như Bài 15 với ma trận mở rộng $4\times5$; Gauss–Jordan cho cả việc kiểm tra cơ sở lẫn tọa độ.`,
      sol: S(R`$\left(\begin{array}{rrrr|r}1&2&1&1&7\\2&3&2&3&14\\-1&0&1&-1&-1\\-2&-1&4&0&2\end{array}\right)$ (các $e_i$ là cột).`,
          R`$D_2-2D_1$, $D_3+D_1$, $D_4+2D_1$: $\left(\begin{array}{rrrr|r}1&2&1&1&7\\0&-1&0&1&0\\0&2&2&0&6\\0&3&6&2&16\end{array}\right)$.`,
          R`$D_3+2D_2$, $D_4+3D_2$: $(0,0,2,2\mid6)$, $(0,0,6,5\mid16)$; $D_4-3D_3$: $(0,0,0,-1\mid-2)$ ⇒ 4 trụ ⇒ hạng 4 ⇒ cơ sở.`,
          R`Thế ngược: $x_4=2$; $2x_3+2x_4=6$ ⇒ $x_3=1$; $-x_2+x_4=0$ ⇒ $x_2=2$; $x_1+2x_2+x_3+x_4=7$ ⇒ $x_1=7-4-1-2=0$.`,
          R`Thử lại: $0e_1+2(2,3,0,-1)+(1,2,1,4)+2(1,3,-1,0)=(7,14,-1,2)$ ✔.`) +
        A(R`$(e_1,\dots,e_4)$ là cơ sở; $x_{\mathcal B}=(0,2,1,2)$.`) },
    e17: { kb: ["2.6", "2.3"], x: XG,
      idea: R`Sơ đồ mục 2.6: xếp vector thành dòng, khử Gauss, đếm dòng khác 0. Để thấy quan hệ, thử biểu diễn $e_3$ qua $e_1,e_2$.`,
      sol: H(R`a) Hạng`) + S(R`$\{e_1,e_2\}$: hai vector không tỉ lệ (tọa độ 2: $0$ và $2$, tọa độ 1: $1$ và $1$) ⇒ hạng 2.`,
          R`$\{e_1,e_2,e_3\}$: $D_2-D_1=(0,2,-1,-1)$, $D_3-3D_1=(0,2,-1,-1)$, $D_3-D_2=0$ ⇒ hạng 2; thật vậy $e_3=2e_1+e_2$.`,
          R`$\{e_2,e_3,e_4\}$: dòng $(1,2,1,0)$, $(3,2,5,2)$, $(6,6,9,2)$; $D_2-3D_1=(0,-4,2,2)$, $D_3-6D_1=(0,-6,3,2)$; $D_3-\frac32D_2=(0,0,0,-1)$ ⇒ hạng 3.`) +
        H(R`b) Cơ sở và số chiều`) + S(R`$L(e_1,e_2)$: $e_1,e_2$ ĐLTT và sinh ra $L(e_1,e_2)$ ⇒ cơ sở $\{e_1,e_2\}$, $\dim=2$.`,
          R`$L(e_1,e_2,e_3)$: vì $e_3=2e_1+e_2\in L(e_1,e_2)$ nên $L(e_1,e_2,e_3)=L(e_1,e_2)$ ⇒ cơ sở $\{e_1,e_2\}$, $\dim=2$ (hoặc cơ sở từ dạng bậc thang: $(1,0,2,1),(0,2,-1,-1)$).`) +
        A(R`a) $2,\ 2,\ 3$. b) Cả hai không gian đều có cơ sở $\{e_1,e_2\}$, số chiều 2.`) },
    e18: { kb: ["1.1", "2.2", "2.3"], x: XM,
      idea: R`8 tiên đề chính là các tính chất của phép cộng, nhân số ma trận (Chương II). Cơ sở: các ma trận $E_{ij}$ “chỉ có một số 1”, vì $A=\sum a_{ij}E_{ij}$ và cách viết duy nhất.`,
      sol: S(R`<b>Không gian vector:</b> Chương II mục 2.1–2.2: $A+B=B+A$, $(A+B)+C=A+(B+C)$, $A+O=A$, $A+(-A)=O$, $\alpha(\beta A)=(\alpha\beta)A$, $(\alpha+\beta)A=\alpha A+\beta A$, $\alpha(A+B)=\alpha A+\alpha B$, $1A=A$ ⇒ đủ (V1)–(V8).`,
          R`<b>Hệ sinh:</b> với $A=(a_{ij})$: $A=\sum_{i=1}^m\sum_{j=1}^na_{ij}E_{ij}$ (phần tử $(i,j)$ của vế phải chỉ nhận đóng góp từ $E_{ij}$).`,
          R`<b>ĐLTT:</b> $\sum\lambda_{ij}E_{ij}=O$ ⇔ ma trận $(\lambda_{ij})=O$ ⇔ mọi $\lambda_{ij}=0$.`,
          R`Vậy $\{E_{ij}\}$ là cơ sở (mục 2.2), có $m\cdot n$ phần tử ⇒ $\dim Mat_K(m,n)=mn$ (mục 2.3).`) +
        A(R`$\dim Mat_K(m,n)=mn$, cơ sở chính tắc $\{E_{ij}:1\le i\le m,\ 1\le j\le n\}$.`) },
    e19: { kb: ["2.3", "2.4"], x: XM,
      idea: R`Một không gian $n^2$ chiều không chứa được $n^2+1$ vector ĐLTT. Hệ thức phụ thuộc giữa $I,A,\dots,A^{n^2}$ chính là một đa thức triệt tiêu $A$. Câu b) chỉ là chuyển vế và đặt nhân tử chung.`,
      sol: H(R`a)`) + S(R`$\dim Mat_K(n)=n^2$ (Bài 18). Xét $n^2+1$ ma trận $I,A,A^2,\dots,A^{n^2}$.`,
          R`Theo Mệnh đề 2.4 (ii), hệ hơn $n^2$ vector là PTTT ⇒ có $a_0,\dots,a_{n^2}$ không đồng thời bằng 0 với $a_0I+a_1A+\cdots+a_{n^2}A^{n^2}=O$.`,
          R`Đặt $k$ là chỉ số lớn nhất với $a_k\neq0$: $P(X)=a_0+a_1X+\cdots+a_kX^k\neq0$, $\deg P=k\le n^2$, $P(A)=O$.`) +
        H(R`b)`) + S(R`Nếu $a_0\neq0$ thì $k\ge1$ (vì $a_0I\neq O$). Từ $P(A)=O$: $a_1A+\cdots+a_kA^k=-a_0I$.`,
          R`Đặt $A$ làm nhân tử: $A(a_1I+a_2A+\cdots+a_kA^{k-1})=-a_0I$ ⇒ $A\cdot\left[-\frac1{a_0}(a_1I+\cdots+a_kA^{k-1})\right]=I$.`,
          R`Vì $A$ giao hoán với các lũy thừa của chính nó, cũng có $\left[-\frac1{a_0}(\cdots)\right]\cdot A=I$ ⇒ theo định nghĩa ma trận ngược (Chương II mục 2.4): $A^{-1}=-\frac1{a_0}(a_1I+a_2A+\cdots+a_kA^{k-1})$.`) +
        W(R`Phần lý thuyết tr. 47 in công thức này <b>thiếu dấu trừ</b>; công thức đúng là công thức của Bài 19b như trên.`) +
        A(R`a) Tồn tại $P\neq0$, $\deg P\le n^2$, $P(A)=O$. b) $A^{-1}=-\frac1{a_0}(a_1I+\cdots+a_kA^{k-1})$.`) },
    e20: { kb: ["2.3", "2.4", "2.5"], x: XP,
      idea: R`$\dim\mathbb R_3[X]=4$: cơ sở phải có <b>đúng 4</b> vector ĐLTT. Tọa độ: đồng nhất hệ số.`,
      sol: H(R`Hệ $\{1,X,X^2,X^3\}$`) + S(R`Cơ sở tự nhiên (Ví dụ d mục 2.3).`, R`$p=1\cdot1+1\cdot X+1\cdot X^2+0\cdot X^3$ ⇒ tọa độ $(1,1,1,0)$.`) +
        H(R`Hệ $\{X+4,X^2-1,X^3-X\}$`) + S(R`Chỉ có 3 vector, mà $\dim\mathbb R_3[X]=4$ ⇒ không sinh ra $\mathbb R_3[X]$ (Bài 22d) ⇒ <b>không</b> là cơ sở. (Hệ này vẫn ĐLTT — hạng 3 — nhưng thiếu một vector, chẳng hạn bổ sung $1$ sẽ được cơ sở.)`) +
        H(R`Hệ $\{1,X+1,X^2+1,X^3+1\}$`) + S(R`Ma trận tọa độ (cột) theo $(1,X,X^2,X^3)$: $\begin{pmatrix}1&1&1&1\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$ tam giác trên, đường chéo 1 ⇒ hạng 4 ⇒ ĐLTT, 4 vector ⇒ cơ sở.`,
          R`$a+b(X+1)+c(X^2+1)+d(X^3+1)=(a+b+c+d)+bX+cX^2+dX^3=1+X+X^2$ ⇒ $d=0$, $c=1$, $b=1$, $a=1-1-1-0=-1$.`) +
        A(R`$\{1,X,X^2,X^3\}$: tọa độ $(1,1,1,0)$; $\{X+4,X^2-1,X^3-X\}$ không là cơ sở; $\{1,X+1,X^2+1,X^3+1\}$: tọa độ $(-1,1,1,0)$.`) },
    e21: { kb: ["2.3", "2.4", "2.5"], x: XTA,
      idea: R`a) đếm cơ sở $1,\dots,X^n$. b) Hệ có $n+1$ đa thức với các bậc <b>khác nhau</b> $n,n-1,\dots,0$ ⇒ ĐLTT (nhìn hạng tử bậc cao nhất). c) Công thức Taylor cho đa thức chính là cách viết $Q$ theo các đạo hàm của $P$.`,
      sol: H(R`a)`) + S(R`Cơ sở $\{1,X,\dots,X^n\}$ (Ví dụ d mục 2.3) ⇒ $\dim\mathbb R_n[X]=n+1$.`) +
        H(R`b)`) + S(R`$P=a_nX^n+\cdots$, $a_n\neq0$ ⇒ $P^{(k)}$ có hạng tử cao nhất $\frac{n!}{(n-k)!}a_nX^{n-k}\neq0$ ⇒ $\deg P^{(k)}=n-k$ ($k=0,\dots,n$).`,
          R`Giả sử $\lambda_0P+\lambda_1P'+\cdots+\lambda_nP^{(n)}=0$. Hệ số của $X^n$ chỉ đến từ $P$: $\lambda_0a_n=0$ ⇒ $\lambda_0=0$. Khi đó hệ số $X^{n-1}$ chỉ đến từ $P'$ ⇒ $\lambda_1=0$; cứ thế ⇒ mọi $\lambda_k=0$ ⇒ ĐLTT.`,
          R`$n+1$ vector ĐLTT trong không gian $n+1$ chiều ⇒ cơ sở (Mệnh đề 2.4 iii).`) +
        H(R`c)`) + S(R`Công thức Taylor cho đa thức: $Q(X)=P(X+h)=P(X)+hP'(X)+\frac{h^2}{2!}P''(X)+\cdots+\frac{h^n}{n!}P^{(n)}(X)$.`,
          R`Đây là cách viết $Q$ thành tổ hợp tuyến tính của $\mathcal B$; tọa độ duy nhất (mục 2.5) ⇒ $Q_{\mathcal B}=\left(1,h,\frac{h^2}{2!},\dots,\frac{h^n}{n!}\right)$.`,
          R`Kiểm tra bằng SymPy với $P=X^3-2X^2+5X+1$: $P(X+h)-\sum_{k=0}^3\frac{h^k}{k!}P^{(k)}(X)=0$ ✔.`) +
        A(R`a) $n+1$. b) $\mathcal B$ là cơ sở. c) $Q_{\mathcal B}=\left(1,\ h,\ \frac{h^2}{2!},\ \dots,\ \frac{h^n}{n!}\right)$.`) },
    e22: { kb: ["1.2", "2.2", "2.4"], x: "",
      idea: R`Câu tổng quát: đúng thì dẫn ra từ Mệnh đề 2.4; sai thì một phản ví dụ nhỏ trong $\mathbb R^2$ là đủ.`,
      sol: S(R`a) <b>Sai.</b> $W=\{(t,0)\}\subset\mathbb R^2$, $x=(0,1)$, $y=(0,-1)$: $x+y=O\in W$ nhưng $x,y\notin W$.`,
          R`b) <b>Sai.</b> $S=\{(1,0),(2,0)\}\subset\mathbb R^2$, $m=2\le2$ nhưng $2(1,0)-(2,0)=O$.`,
          R`c) <b>Đúng.</b> $\dim K^n=n$, Mệnh đề 2.4 (ii).`,
          R`d) <b>Đúng.</b> $\dim L(S)\le m\lt n=\dim K^n$ ⇒ $L(S)\neq K^n$ (Mệnh đề 2.4 i, v).`,
          R`e) <b>Sai.</b> $S_1=\{(1,0)\}$, $S_2=\{(2,0)\}$ đều ĐLTT nhưng hợp PTTT.`,
          R`f) <b>Sai.</b> $W_1=W_2=\mathbb R^2$, $\mathcal B_1=\{(1,0),(0,1)\}$, $\mathcal B_2=\{(1,1),(1,-1)\}$: $\mathcal B_1\cap\mathcal B_2=\varnothing$ không là cơ sở của $W_1\cap W_2=\mathbb R^2$.`) +
        A(R`a) S; b) S; c) Đ; d) Đ; e) S; f) S.`) },

    lt1: { kb: ["1.1"], x: "",
      idea: R`Chỉ dùng 8 tiên đề và các tính chất (1), (2), (5) đã chứng minh. Mỗi bước ghi rõ tiên đề nào.`,
      sol: H(R`(3) Giản ước`) + S(R`$x+z=y+z$ ⇒ cộng hai vế với $-z$: $(x+z)+(-z)=(y+z)+(-z)$.`, R`(V2): $x+(z+(-z))=y+(z+(-z))$; (V4): $x+O=y+O$; (V3): $x=y$.`) +
        H(R`(4) Chuyển vế`) + S(R`$x+y=z$ ⇒ cộng $-y$: $x+(y+(-y))=z+(-y)$ ⇒ $x+O=z-y$ ⇒ $x=z-y$.`) +
        H(R`(5b) $\alpha O=O$`) + S(R`$\alpha O\overset{(V3)}=\alpha(O+O)\overset{(V6)}=\alpha O+\alpha O$.`, R`Vậy $O+\alpha O=\alpha O+\alpha O$; giản ước (3) ⇒ $O=\alpha O$.`) +
        H(R`(6) $(-1)x=-x$`) + S(R`$x+(-1)x\overset{(V8)}=1x+(-1)x\overset{(V5)}=(1+(-1))x=0x\overset{(5)}=O$.`, R`Vậy $(-1)x$ có tính chất của vector đối; theo (2) vector đối là duy nhất ⇒ $(-1)x=-x$.`) +
        A(R`Các tính chất (3), (4), (5), (6) suy ra từ 8 tiên đề.`) },
    lt2: { kb: ["1.3"], x: "",
      idea: R`Hai việc: tập $M$ các tổ hợp tuyến tính là <b>một</b> không gian con chứa $A$; và nó nằm trong <b>mọi</b> không gian con chứa $A$ ⇒ nó bé nhất.`,
      sol: S(R`Đặt $M=\{x_1e_1+\cdots+x_ne_n\}$. $M$ chứa $e_i$ (cho $x_i=1$, các hệ số khác 0).`,
          R`$M$ là không gian con: $\alpha\sum x_ie_i+\beta\sum y_ie_i=\sum(\alpha x_i+\beta y_i)e_i\in M$ (dùng V2, V5, V6, V7).`,
          R`Nếu $W$ là không gian con chứa $A$ thì $W$ đóng với cộng và nhân số ⇒ chứa mọi $x_1e_1+\cdots+x_ne_n$ ⇒ $M\subset W$.`,
          R`Vậy $M$ là không gian con bé nhất chứa $A$, tức $M=L(A)$ (mục 1.3).`) + A(R`$L(e_1,\dots,e_n)=\{x_1e_1+\cdots+x_ne_n:x_i\in K\}$.`) },
    lt3: { kb: ["2.1", "2.4"], x: XP,
      idea: R`Vô hạn chiều = không có hệ sinh hữu hạn. Với đa thức: một hệ hữu hạn có bậc lớn nhất $d$, không tạo ra được $X^{d+1}$.`,
      sol: H(R`$K[X]$`) + S(R`Giả sử $K[X]=L(p_1,\dots,p_k)$; đặt $d=\max\deg p_i$.`, R`Mọi tổ hợp tuyến tính của $p_i$ có bậc $\le d$, nhưng $X^{d+1}\in K[X]$ có bậc $d+1$ ⇒ mâu thuẫn ⇒ không có hệ sinh hữu hạn.`) +
        H(R`$F[a,b]$`) + S(R`Nếu $\dim F[a,b]=N$ hữu hạn thì mọi hệ hơn $N$ vector PTTT (Mệnh đề 2.4 ii).`, R`Nhưng các hàm $1,x,\dots,x^N$ ($N+1$ hàm) ĐLTT trên $[a,b]$: $\sum c_kx^k=0$ với mọi $x\in[a,b]$ ⇒ đa thức có vô số nghiệm ⇒ là đa thức 0 ⇒ mọi $c_k=0$. Mâu thuẫn.`) +
        A(R`$K[X]$ và $F[a,b]$ vô hạn chiều.`) },
    lt4: { kb: ["2.2"], x: XP,
      idea: R`Hệ sinh: viết phần tử tổng quát thành tổ hợp tuyến tính. ĐLTT: tổ hợp bằng 0 ⇒ mọi hệ số 0.`,
      sol: S(R`a) $x=(x_1,\dots,x_n)=x_1e_1+\cdots+x_ne_n$ ⇒ hệ sinh; $\sum x_ie_i=O$ ⇔ $(x_1,\dots,x_n)=O$ ⇔ mọi $x_i=0$ ⇒ ĐLTT.`,
          R`b) Mọi $p\in K_n[X]$ có dạng $a_0+a_1X+\cdots+a_nX^n$ ⇒ hệ sinh; $\sum a_kX^k=0$ (đa thức 0) ⇔ mọi $a_k=0$ ⇒ ĐLTT.`,
          R`c) Mọi đa thức là tổng <b>hữu hạn</b> $\sum a_kX^k$ ⇒ hệ sinh (mục 1.3 với $A$ vô hạn); mọi họ hữu hạn $X^{k_1},\dots,X^{k_r}$ ĐLTT như b) ⇒ cơ sở (B2).`) + A(R`Ba hệ đều là cơ sở.`) },
    lt5: { kb: ["2.6", "1.3"], x: "",
      idea: R`Hai không gian sinh bằng nhau ⇔ mỗi vector của hệ này thuộc không gian sinh bởi hệ kia (vì $L$ là không gian con bé nhất).`,
      sol: S(R`(1) Đổi chỗ: hai hệ có cùng tập vector ⇒ cùng tập tổ hợp tuyến tính.`,
          R`(2) $\alpha a_i\in L(\dots,a_i,\dots)$ và $a_i=\frac1\alpha(\alpha a_i)\in L(\dots,\alpha a_i,\dots)$ (cần $\alpha\neq0$) ⇒ hai không gian sinh chứa nhau.`,
          R`(3) $a_i+\alpha a_j\in L(\dots,a_i,\dots,a_j,\dots)$; ngược lại $a_i=(a_i+\alpha a_j)-\alpha a_j\in L(\dots,a_i+\alpha a_j,\dots,a_j,\dots)$ (cần $i\neq j$ để $a_j$ vẫn còn trong hệ).`,
          R`Do đó hạng ($=\dim L$) không đổi qua các biến đổi sơ cấp ⇒ dùng được thuật toán Gauss để tính hạng hệ vector.`) + A(R`Không gian sinh (và hạng) không đổi qua 3 biến đổi sơ cấp.`) },
    lt6: { kb: ["3.4"], x: XE,
      idea: R`Mọi thứ quy về “$W$ là không gian con”: chứa $O$, đóng với phép cộng, nhân số, lấy đối.`,
      sol: H(R`a) Quan hệ tương đương`) + S(R`Phản xạ: $x-x=O\in W$.`, R`Đối xứng: $x-y\in W$ ⇒ $y-x=(-1)(x-y)\in W$.`, R`Bắc cầu: $x-y\in W$, $y-z\in W$ ⇒ $x-z=(x-y)+(y-z)\in W$.`) +
        H(R`b) Phép toán hợp cách`) + S(R`$[x]=[x']$, $[y]=[y']$ ⇒ $x-x',\ y-y'\in W$ ⇒ $(x+y)-(x'+y')=(x-x')+(y-y')\in W$ ⇒ $[x+y]=[x'+y']$.`, R`$\alpha x-\alpha x'=\alpha(x-x')\in W$ ⇒ $[\alpha x]=[\alpha x']$.`, R`Vậy kết quả $[x]+[y]$, $\alpha[x]$ không phụ thuộc cách chọn đại diện.`) +
        A(R`Đồng dư modulo $W$ là quan hệ tương đương và các phép toán trên $V/W$ được định nghĩa hợp cách.`) },

    x1: { kb: ["1.2", "2.3"], x: XG,
      idea: R`Không gian nghiệm hệ thuần nhất: khử Gauss, số chiều = số ẩn tự do; cơ sở lấy bằng cách cho lần lượt từng ẩn tự do bằng 1.`,
      sol: S(R`$\begin{pmatrix}1&2&-1&1\\2&4&-1&3\\1&2&1&3\end{pmatrix}\xrightarrow{D_2-2D_1,\ D_3-D_1}\begin{pmatrix}1&2&-1&1\\0&0&1&1\\0&0&2&2\end{pmatrix}\xrightarrow{D_3-2D_2}\begin{pmatrix}1&2&-1&1\\0&0&1&1\\0&0&0&0\end{pmatrix}$.`,
          R`Hạng 2, trụ ở cột 1 và 3 ⇒ ẩn tự do $x_2=s$, $x_4=t$.`,
          R`$x_3=-t$; $x_1=-2s+x_3-t=-2s-2t$.`,
          R`$x=s(-2,1,0,0)+t(-2,0,-1,1)$; hai vector này ĐLTT (tọa độ 2 và 4) ⇒ cơ sở.`) + A(R`$\dim W=2$, cơ sở $(-2,1,0,0)$, $(-2,0,-1,1)$.`) },
    x2: { kb: ["3.1", "3.2", "2.6"], x: R`<b>Đếm phần tử (lớp 10):</b> $|A\cup B|=|A|+|B|-|A\cap B|$.`,
      idea: R`$\dim(U+W)$ = hạng của hợp hai hệ sinh; giao suy ra từ công thức số chiều; cơ sở giao: tìm vector biểu diễn được theo cả hai hệ.`,
      sol: S(R`$u_1,u_2$ không tỉ lệ ⇒ $\dim U=2$; tương tự $\dim W=2$.`,
          R`Xếp dòng $u_1,u_2,w_1,w_2$: $D_3-D_1-D_2=(0,0,-1,-1)$; $D_4+D_3=0$ ⇒ hạng 3 ⇒ $\dim(U+W)=3$.`,
          R`Công thức mục 3.2: $\dim(U\cap W)=2+2-3=1$.`,
          R`$u_1+u_2=(1,1,1,1)=w_1+w_2$ ⇒ vector này thuộc cả $U$ và $W$, khác $O$ ⇒ cơ sở của $U\cap W$ (không gian 1 chiều).`,
          R`$U\cap W\neq\{O\}$ ⇒ tổng không trực tiếp (mục 3.1).`) + A(R`$\dim U=\dim W=2$, $\dim(U+W)=3$, $U\cap W=L((1,1,1,1))$, không trực tiếp.`) },
    x3: { kb: ["1.2", "2.3", "3.2", "3.4"], x: XP,
      idea: R`$p(1)=a_0+a_1+a_2+a_3=0$ là phương trình tuyến tính thuần nhất ⇒ không gian con 3 chiều. Phần bù cần 1 chiều, chọn đa thức không triệt tiêu tại 1.`,
      sol: S(R`a) $(\alpha p+\beta q)(1)=\alpha p(1)+\beta q(1)=0$ ⇒ không gian con.`,
          R`b) $p(1)=0$ ⇔ $a_0=-a_1-a_2-a_3$ ⇒ $p=a_1(X-1)+a_2(X^2-1)+a_3(X^3-1)$. Ba đa thức này có bậc khác nhau ⇒ ĐLTT ⇒ cơ sở, $\dim W=3$.`,
          R`c) Bổ sung $1$: $\{X-1,X^2-1,X^3-1,1\}$ sinh ra cả $1,X,X^2,X^3$ ⇒ cơ sở của $\mathbb R_3[X]$ ⇒ $L(1)$ (các đa thức hằng) là một phần bù (mục 3.2).`,
          R`$\operatorname{codim}W=4-3=1$; $\dim\mathbb R_3[X]/W=1$ (mục 3.4).`) + A(R`$\dim W=3$, cơ sở $X-1,X^2-1,X^3-1$; phần bù $L(1)$; $\operatorname{codim}W=\dim\mathbb R_3[X]/W=1$.`) },
    x4: { kb: ["2.4", "2.5"], x: XP,
      idea: R`Ma trận tọa độ tam giác ⇒ cơ sở; tìm tọa độ bằng đồng nhất hệ số từ bậc cao xuống.`,
      sol: S(R`Tọa độ theo $(1,X,X^2)$: $(1,0,0)$, $(1,1,0)$, $(1,1,1)$; ma trận cột $\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$ tam giác, đường chéo 1 ⇒ hạng 3 ⇒ cơ sở.`,
          R`$a\cdot1+b(1+X)+c(1+X+X^2)=(a+b+c)+(b+c)X+cX^2=3+2X-X^2$.`,
          R`$c=-1$; $b+c=2$ ⇒ $b=3$; $a+b+c=3$ ⇒ $a=1$.`,
          R`Thử lại: $1+3+3X-1-X-X^2=3+2X-X^2$ ✔.`) + A(R`$p_{\mathcal B}=(1,3,-1)$.`) },
    x5: { kb: ["1.2", "2.3", "3.1"], x: XM,
      idea: R`Chuyển vị là phép toán tuyến tính nên $S,T$ là không gian con. Mỗi ma trận = phần đối xứng + phần phản xứng, và hai phần chỉ chung nhau ma trận 0.`,
      sol: S(R`$\,{}^t(\alpha A+\beta B)=\alpha\,{}^tA+\beta\,{}^tB$ ⇒ nếu $A,B\in S$ thì $=\alpha A+\beta B$; tương tự với $T$ ⇒ $S,T$ là không gian con.`,
          R`$S$: $\begin{pmatrix}a&b\\b&c\end{pmatrix}=aE_{11}+b(E_{12}+E_{21})+cE_{22}$ ⇒ cơ sở $E_{11},E_{12}+E_{21},E_{22}$, $\dim S=3$.`,
          R`$T$: $a_{ii}=-a_{ii}$ ⇒ $a_{ii}=0$; $\begin{pmatrix}0&b\\-b&0\end{pmatrix}=b(E_{12}-E_{21})$ ⇒ $\dim T=1$.`,
          R`$A=\frac12(A+{}^tA)+\frac12(A-{}^tA)$ với phần đầu thuộc $S$, phần sau thuộc $T$ ⇒ $Mat(2)=S+T$.`,
          R`$A\in S\cap T$ ⇒ $A={}^tA=-A$ ⇒ $A=O$ ⇒ tổng trực tiếp (mục 3.1). Kiểm tra số chiều: $3+1=4=\dim Mat(2)$ ✔.`) + A(R`$\dim S=3$, $\dim T=1$, $Mat_{\mathbb R}(2)=S\oplus T$.`) },
    x6: { kb: ["2.1"], x: XG,
      idea: R`$v\in L(a_1,a_2)$ ⇔ hệ $(a_1\ a_2\mid v)$ có nghiệm ⇔ không có dòng $0=c\neq0$ sau khi khử.`,
      sol: S(R`$\left(\begin{array}{rr|r}1&1&1\\1&2&m\\1&3&3\end{array}\right)\xrightarrow{D_2-D_1,\ D_3-D_1}\left(\begin{array}{rr|r}1&1&1\\0&1&m-1\\0&2&2\end{array}\right)\xrightarrow{D_3-2D_2}\left(\begin{array}{rr|r}1&1&1\\0&1&m-1\\0&0&4-2m\end{array}\right)$.`,
          R`Có nghiệm ⇔ $4-2m=0$ ⇔ $m=2$.`,
          R`Với $m=2$: $x_2=1$, $x_1=1-1=0$ ⇒ $v=0\cdot a_1+1\cdot a_2$ (thật vậy $v=(1,2,3)=a_2$).`) + A(R`$m=2$; $v=a_2$.`) },
    x7: { kb: ["2.4", "3.2"], x: "",
      idea: R`Mệnh đề 2.4 (iv): bổ sung vector chính tắc sao cho ma trận các dòng có dạng tam giác với đủ trụ.`,
      sol: S(R`$a,b$ không tỉ lệ ⇒ ĐLTT, $2\lt4$ vector ⇒ bổ sung được.`,
          R`Thêm $e_3=(0,0,1,0)$, $e_4=(0,0,0,1)$: ma trận dòng $\begin{pmatrix}1&1&0&0\\0&1&1&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$ tam giác trên, đường chéo khác 0 ⇒ hạng 4.`,
          R`4 vector ĐLTT trong $\mathbb R^4$ ⇒ cơ sở (Mệnh đề 2.4 iii).`,
          R`Theo chứng minh mục 3.2: $L(e_3,e_4)$ là một phần bù của $L(a,b)$, tức $\mathbb R^4=L(a,b)\oplus L(e_3,e_4)$.`) + A(R`Cơ sở $a,b,e_3,e_4$; phần bù $L(e_3,e_4)$.`) },
    x8: { kb: ["1.2", "2.3"], x: XM,
      idea: R`Vết bằng 0 là một phương trình tuyến tính thuần nhất trên 4 tọa độ ⇒ $\dim=3$; tách theo tham số tự do để có cơ sở.`,
      sol: S(R`$a_{11}+a_{22}=0$ ⇒ $A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}=a(E_{11}-E_{22})+bE_{12}+cE_{21}$.`,
          R`Ba ma trận $E_{11}-E_{22}$, $E_{12}$, $E_{21}$ sinh ra $W$ và ĐLTT (tổ hợp bằng $O$ ⇒ $a=b=c=0$).`) + A(R`$\dim W=3$, cơ sở $E_{11}-E_{22},\ E_{12},\ E_{21}$.`) }
  };
  C.essay.forEach((q) => { const o = E[q.id]; if (o) Object.assign(q, o); });
})();
