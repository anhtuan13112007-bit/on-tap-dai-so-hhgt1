/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 1 (chép nguyên văn đề mẫu của giảng viên: "ĐỀ SỐ 3")
   q = đề; idea = hướng suy nghĩ; sol = lời giải chi tiết; kb = mục giáo trình của chương ch;
   x = kiến thức ngoài giáo trình; rubric = thang điểm gợi ý. Mọi đáp số đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const D = window.DSTT; D.exams = D.exams || [];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const N = (t) => `<div class="callout">${t}</div>`;

  D.exams.push({
    id: 1, title: "Đề số 1 — đề mẫu", icon: "📜",
    src: "Chép nguyên văn đề mẫu của giảng viên (bản gốc ghi “ĐỀ SỐ 3”)",
    time: 90, pdf: "de-thi/de1.pdf",
    q: [
      /* ---------------- CÂU 1 — CHƯƠNG 0 ---------------- */
      { n: 1, pts: 1.5, ch: 0, topic: "Thuật toán Euclid – đẳng thức Bézout", kb: ["3.3", "3.4"],
        q: R`Tìm các đa thức $U,V$ sao cho $UP+VQ=GCD(P,Q)$, trong đó: $P=4x^4-5x^2-2x-1$ và $Q=2x^3+x^2-3x-2$.`,
        idea: R`Đây là dạng “tìm UCLN và hệ số Bézout”. Làm <b>thuật toán Euclid</b>: chia liên tiếp, số dư cuối cùng khác 0 (chuẩn hóa hệ số cao nhất bằng 1) là $GCD(P,Q)$. Sau đó <b>đi ngược</b> các đẳng thức chia để viết $GCD$ dưới dạng $UP+VQ$.`,
        sol: H(R`Bước 1 — Thuật toán Euclid`) + S(
          R`<b>Chia $P$ cho $Q$.</b> $4x^4:2x^3=2x$; $2x\cdot Q=4x^4+2x^3-6x^2-4x$; lấy $P$ trừ đi: $-2x^3+x^2+2x-1$. Tiếp: $-2x^3:2x^3=-1$; $-Q=-2x^3-x^2+3x+2$; trừ tiếp: $2x^2-x-3$ (bậc $2\lt3$ nên dừng).<br>$\Rightarrow P=(2x-1)\,Q+R_1,\quad R_1=2x^2-x-3.$`,
          R`<b>Chia $Q$ cho $R_1$.</b> $2x^3:2x^2=x$; $x\cdot R_1=2x^3-x^2-3x$; $Q-xR_1=2x^2-2$. Tiếp: $2x^2:2x^2=1$; $(2x^2-2)-R_1=x+1$.<br>$\Rightarrow Q=(x+1)\,R_1+R_2,\quad R_2=x+1.$`,
          R`<b>Chia $R_1$ cho $R_2$.</b> $2x^2-x-3=(x+1)(2x-3)$, dư $0$ <span class="why">(thử: $x=-1$ là nghiệm của $R_1$ vì $2+1-3=0$)</span>.`,
          R`Số dư khác 0 cuối cùng là $R_2=x+1$, đã có hệ số cao nhất bằng 1 ⇒ $GCD(P,Q)=x+1$ <span class="why">(mục 3.4: UCLN là đa thức dạng chuẩn, số dư cuối khác 0 của thuật toán Euclid)</span>.`) +
          H(R`Bước 2 — Đi ngược để có đẳng thức Bézout`) + S(
          R`Từ phép chia thứ hai: $x+1=Q-(x+1)R_1$.`,
          R`Từ phép chia thứ nhất: $R_1=P-(2x-1)Q$. Thế vào: $x+1=Q-(x+1)\big[P-(2x-1)Q\big]=-(x+1)P+\big[1+(x+1)(2x-1)\big]Q$.`,
          R`Rút gọn: $1+(x+1)(2x-1)=1+2x^2+x-1=2x^2+x$. Vậy $\;-(x+1)\,P+(2x^2+x)\,Q=x+1$.`,
          R`<b>Thử lại:</b> $P=(x+1)(4x^3-4x^2-x-1)$, $Q=(x+1)(2x^2-x-2)$; $-(x+1)P+x(2x+1)Q=(x+1)\big[-P+(4x^4-5x^2-2x)\big]=(x+1)\cdot1=x+1$ ✓.`) +
          A(R`$GCD(P,Q)=x+1$; $\;U=-x-1,\quad V=2x^2+x$.`) +
          N(R`💡 $U,V$ không duy nhất: $U'=U+T\dfrac{Q}{x+1}$, $V'=V-T\dfrac{P}{x+1}$ (với $T$ tùy ý) cũng thỏa. Đáp án trên là cặp có $\deg U\lt\deg Q-\deg GCD$, $\deg V\lt\deg P-\deg GCD$ — cặp “nhỏ nhất” do thuật toán Euclid sinh ra.`),
        rubric: [[R`Chia đúng $P$ cho $Q$ (thương $2x-1$, dư $2x^2-x-3$)`, 0.25], [R`Chia đúng $Q$ cho $R_1$ và $R_1$ cho $R_2$`, 0.25], [R`Kết luận $GCD=x+1$`, 0.25], [R`Đi ngược, tìm được $U=-x-1$, $V=2x^2+x$`, 0.5], [R`Thử lại / trình bày chặt`, 0.25]] },

      /* ---------------- CÂU 2 — CHƯƠNG 1 ---------------- */
      { n: 2, pts: 1.5, ch: 1, topic: "Hai đường thẳng chéo nhau – khoảng cách – đường vuông góc chung", kb: ["3.6", "3.7", "4.1", "4.3"],
        q: R`Trong không gian $Oxyz$ cho hai đường thẳng $d_1:\ \dfrac{x-2}{1}=\dfrac{y-3}{1}=\dfrac{z-2}{2}$; $\quad d_2:\ \dfrac{x-1}{2}=\dfrac{y-5}{-1}=\dfrac{z+3}{1}$.<br>a) Chứng minh rằng $d_1$ và $d_2$ chéo nhau. Tính khoảng cách giữa $d_1$ và $d_2$.<br>b) Lập phương trình đường vuông góc chung của $d_1$ và $d_2$.`,
        idea: R`Đọc từ phương trình chính tắc: một điểm và một vector chỉ phương của mỗi đường. <b>Chéo nhau</b> ⇔ tích hỗn hợp $[\vec u_1,\vec u_2]\cdot\overrightarrow{M_1M_2}\neq0$. Khoảng cách = thể tích hình hộp chia diện tích đáy. Đường vuông góc chung: lấy $M\in d_1$, $N\in d_2$ theo tham số, ép $\overrightarrow{MN}$ vuông góc với cả hai vector chỉ phương.`,
        sol: H(R`a) Chứng minh chéo nhau và tính khoảng cách`) + S(
          R`$d_1$ qua $M_1(2;3;2)$, vector chỉ phương $\vec u_1=(1;1;2)$; $d_2$ qua $M_2(1;5;-3)$, vector chỉ phương $\vec u_2=(2;-1;1)$ <span class="why">(đọc từ mẫu số của phương trình chính tắc, mục 4.1)</span>.`,
          R`Tích hữu hướng (mục 3.6): $[\vec u_1,\vec u_2]=\left(\begin{vmatrix}1&2\\-1&1\end{vmatrix};\begin{vmatrix}2&1\\1&2\end{vmatrix};\begin{vmatrix}1&1\\2&-1\end{vmatrix}\right)=(3;3;-3)\neq\vec0$ ⇒ $\vec u_1,\vec u_2$ không cùng phương.`,
          R`$\overrightarrow{M_1M_2}=(-1;2;-5)$. Tích hỗn hợp (mục 3.7): $[\vec u_1,\vec u_2]\cdot\overrightarrow{M_1M_2}=3\cdot(-1)+3\cdot2+(-3)(-5)=-3+6+15=18\neq0$.`,
          R`Ba vector $\vec u_1,\vec u_2,\overrightarrow{M_1M_2}$ không đồng phẳng ⇒ $d_1$, $d_2$ <b>chéo nhau</b> <span class="why">(nếu cắt nhau hoặc song song thì hai đường cùng nằm trên một mặt phẳng, khi đó tích hỗn hợp bằng 0)</span>.`,
          R`Khoảng cách (mục 4.3): $d(d_1,d_2)=\dfrac{\big|[\vec u_1,\vec u_2]\cdot\overrightarrow{M_1M_2}\big|}{\big\|[\vec u_1,\vec u_2]\big\|}=\dfrac{18}{\sqrt{9+9+9}}=\dfrac{18}{3\sqrt3}=2\sqrt3$ <span class="why">(thể tích hình hộp dựng trên 3 vector chia cho diện tích đáy = chiều cao)</span>.`) +
          A(R`a) $d_1$, $d_2$ chéo nhau; $d(d_1,d_2)=2\sqrt3$.`) +
          H(R`b) Đường vuông góc chung`) + S(
          R`Lấy $M\in d_1$: $M(2+t;\,3+t;\,2+2t)$ và $N\in d_2$: $N(1+2s;\,5-s;\,-3+s)$. Khi đó $\overrightarrow{MN}=(-1+2s-t;\ 2-s-t;\ -5+s-2t)$.`,
          R`$MN$ là đoạn vuông góc chung ⇔ $\overrightarrow{MN}\cdot\vec u_1=0$ và $\overrightarrow{MN}\cdot\vec u_2=0$:<br>• $(-1+2s-t)+(2-s-t)+2(-5+s-2t)=3s-6t-9=0\iff s-2t=3$;<br>• $2(-1+2s-t)-(2-s-t)+(-5+s-2t)=6s-3t-9=0\iff 2s-t=3$.`,
          R`Giải hệ: từ $s=2t+3$ thế vào $2s-t=3$: $4t+6-t=3\Rightarrow t=-1$, $s=1$.`,
          R`$M(1;2;0)$, $N(3;4;-2)$, $\overrightarrow{MN}=(2;2;-2)=2(1;1;-1)$ — cùng phương với $[\vec u_1,\vec u_2]=(3;3;-3)$ ✓. Kiểm tra: $MN=\sqrt{4+4+4}=2\sqrt3$ đúng bằng khoảng cách ở câu a ✓.`,
          R`Đường vuông góc chung qua $M(1;2;0)$, vector chỉ phương $(1;1;-1)$.`) +
          A(R`b) $\Delta:\ \dfrac{x-1}{1}=\dfrac{y-2}{1}=\dfrac{z}{-1}$ (chân đường vuông góc chung: $M(1;2;0)\in d_1$, $N(3;4;-2)\in d_2$).`) +
          N(R`💡 Cách khác cho câu b: $\Delta$ là giao tuyến của mặt phẳng chứa $d_1$ và $[\vec u_1,\vec u_2]$ với mặt phẳng chứa $d_2$ và $[\vec u_1,\vec u_2]$. Cách dùng tham số như trên cho luôn tọa độ hai chân đường vuông góc.`),
        rubric: [[R`Xác định điểm, vector chỉ phương; tính $[\vec u_1,\vec u_2]$`, 0.25], [R`Tích hỗn hợp $\ne0$ ⇒ chéo nhau`, 0.25], [R`Khoảng cách $2\sqrt3$`, 0.25], [R`Lập hệ điều kiện vuông góc, tìm $t=-1$, $s=1$`, 0.5], [R`Viết phương trình đường vuông góc chung`, 0.25]] },

      /* ---------------- CÂU 3 — CHƯƠNG 2 ---------------- */
      { n: 3, pts: 2, ch: 2, topic: "Giải và biện luận hệ phương trình tuyến tính theo tham số", kb: ["3.2", "3.5", "3.6"],
        q: R`Giải và biện luận hệ phương trình sau ($m$ là tham số):
$$\begin{cases}x_1-x_2+x_3+2x_4=1\\2x_1-x_2+4x_3+3x_4=4\\x_1+x_2+6x_3+mx_4=6\\x_1+x_2+7x_3+(m^2+2m-4)x_4=m+5\end{cases}$$`,
        idea: R`Khử Gauss trên <b>ma trận bổ sung</b> $(A\mid b)$, cố gắng để tham số $m$ dồn xuống dòng cuối. Sau đó so sánh $\operatorname{rank}A$ và $\operatorname{rank}(A\mid b)$ (mục 3.6): bằng nhau và bằng số ẩn ⇒ nghiệm duy nhất; bằng nhau nhưng nhỏ hơn số ẩn ⇒ vô số nghiệm; khác nhau ⇒ vô nghiệm.`,
        sol: S(
          R`Ma trận bổ sung: $\left(\begin{array}{cccc|c}1&-1&1&2&1\\2&-1&4&3&4\\1&1&6&m&6\\1&1&7&m^2+2m-4&m+5\end{array}\right)$.`,
          R`Khử cột 1: $D_2-2D_1$, $D_3-D_1$, $D_4-D_1$:<br>$\left(\begin{array}{cccc|c}1&-1&1&2&1\\0&1&2&-1&2\\0&2&5&m-2&5\\0&2&6&m^2+2m-6&m+4\end{array}\right)$.`,
          R`Khử cột 2: $D_3-2D_2$, $D_4-2D_2$:<br>$\left(\begin{array}{cccc|c}1&-1&1&2&1\\0&1&2&-1&2\\0&0&1&m&1\\0&0&2&m^2+2m-4&m\end{array}\right)$.`,
          R`Khử cột 3: $D_4-2D_3$: dòng cuối thành $\big(0\ 0\ 0\ \ m^2+2m-4-2m\ \big|\ m-2\big)=\big(0\ 0\ 0\ \ m^2-4\ \big|\ m-2\big)$.<br>Hệ tương đương: $\begin{cases}x_1-x_2+x_3+2x_4=1\\x_2+2x_3-x_4=2\\x_3+mx_4=1\\(m-2)(m+2)\,x_4=m-2\end{cases}$`,
          R`<b>Trường hợp $m\neq\pm2$:</b> $\operatorname{rank}A=\operatorname{rank}(A\mid b)=4$ = số ẩn ⇒ nghiệm duy nhất. Giải ngược: $x_4=\dfrac{1}{m+2}$; $x_3=1-mx_4=\dfrac{2}{m+2}$; $x_2=2-2x_3+x_4=\dfrac{2m+4-4+1}{m+2}=\dfrac{2m+1}{m+2}$; $x_1=1+x_2-x_3-2x_4=\dfrac{(m+2)+(2m+1)-2-2}{m+2}=\dfrac{3m-1}{m+2}$.`,
          R`<b>Trường hợp $m=-2$:</b> dòng cuối là $0\cdot x_4=-4$ — vô lý; $\operatorname{rank}A=3\neq\operatorname{rank}(A\mid b)=4$ ⇒ hệ <b>vô nghiệm</b>.`,
          R`<b>Trường hợp $m=2$:</b> dòng cuối là $0=0$; $\operatorname{rank}A=\operatorname{rank}(A\mid b)=3\lt4$ ⇒ <b>vô số nghiệm</b>, một ẩn tự do $x_4=t$: $x_3=1-2t$; $x_2=2-2(1-2t)+t=5t$; $x_1=1+5t-(1-2t)-2t=5t$.`,
          R`<b>Thử lại</b> ($m=2$, phương trình 4 có hệ số $m^2+2m-4=4$, vế phải $7$): $5t+5t+7(1-2t)+4t=7$ ✓.`) +
          A(R`• $m\neq\pm2$: nghiệm duy nhất $\left(\dfrac{3m-1}{m+2};\ \dfrac{2m+1}{m+2};\ \dfrac{2}{m+2};\ \dfrac{1}{m+2}\right)$.<br>• $m=-2$: vô nghiệm.<br>• $m=2$: vô số nghiệm $(5t;\ 5t;\ 1-2t;\ t)$, $t\in\mathbb R$.`),
        rubric: [[R`Khử Gauss đúng đến dạng bậc thang, dòng cuối $(m^2-4)x_4=m-2$`, 0.75], [R`$m\ne\pm2$: nghiệm duy nhất đúng`, 0.5], [R`$m=-2$: vô nghiệm (lập luận hạng)`, 0.25], [R`$m=2$: nghiệm tổng quát đúng`, 0.5]] },

      /* ---------------- CÂU 4 — CHƯƠNG 3 ---------------- */
      { n: 4, pts: 2, ch: 3, topic: "Chứng minh cơ sở – tọa độ của vector theo cơ sở", kb: ["2.2", "2.3", "2.4", "2.5"],
        q: R`Trong $\mathbb R^4$ cho tập: $B=\{(1,0,1,1);\ (-1,2,3,1);\ (-1,1,3,0);\ (1,2,-1,1)\}$.<br>a) Chứng minh rằng $B$ là cơ sở của $\mathbb R^4$.<br>b) Tìm tọa độ của vector $x=(3,3,1,4)$ trong cơ sở trên.`,
        idea: R`$\dim\mathbb R^4=4$ và $B$ có đúng 4 vector, nên chỉ cần chứng minh $B$ <b>độc lập tuyến tính</b> (Mệnh đề 2.4). Xếp 4 vector thành các dòng rồi khử Gauss: hạng 4 ⇔ ĐLTT. Tọa độ: giải hệ $x=\alpha b_1+\beta b_2+\gamma b_3+\delta b_4$.`,
        sol: H(R`a) $B$ là cơ sở`) + S(
          R`Xếp các vector thành dòng: $\begin{pmatrix}1&0&1&1\\-1&2&3&1\\-1&1&3&0\\1&2&-1&1\end{pmatrix}$.`,
          R`$D_2+D_1$, $D_3+D_1$, $D_4-D_1$: $\begin{pmatrix}1&0&1&1\\0&2&4&2\\0&1&4&1\\0&2&-2&0\end{pmatrix}$. Đổi chỗ $D_2\leftrightarrow D_3$ cho dễ khử: $\begin{pmatrix}1&0&1&1\\0&1&4&1\\0&2&4&2\\0&2&-2&0\end{pmatrix}$.`,
          R`$D_3-2D_2$, $D_4-2D_2$: $\begin{pmatrix}1&0&1&1\\0&1&4&1\\0&0&-4&0\\0&0&-10&-2\end{pmatrix}$; rồi $D_4-\frac52D_3$: dòng cuối $(0\ 0\ 0\ -2)$.`,
          R`Dạng bậc thang có 4 dòng khác 0 ⇒ hạng của hệ bằng 4 ⇒ 4 vector <b>độc lập tuyến tính</b> <span class="why">(biến đổi sơ cấp dòng không đổi hạng — mục 2.6; định thức tương ứng $=-8\neq0$)</span>.`,
          R`$B$ gồm $4=\dim\mathbb R^4$ vector ĐLTT ⇒ $B$ là cơ sở của $\mathbb R^4$ <span class="why">(Mệnh đề 2.4: trong không gian $n$ chiều, $n$ vector ĐLTT là một cơ sở)</span>.`) +
          H(R`b) Tọa độ của $x=(3,3,1,4)$`) + S(
          R`Tìm $\alpha,\beta,\gamma,\delta$ với $x=\alpha(1,0,1,1)+\beta(-1,2,3,1)+\gamma(-1,1,3,0)+\delta(1,2,-1,1)$, tức là hệ<br>$\begin{cases}\alpha-\beta-\gamma+\delta=3&(1)\\2\beta+\gamma+2\delta=3&(2)\\\alpha+3\beta+3\gamma-\delta=1&(3)\\\alpha+\beta+\delta=4&(4)\end{cases}$`,
          R`$(4)-(1)$: $2\beta+\gamma=1$. So với $(2)$: $2\delta=3-1=2\Rightarrow\delta=1$.`,
          R`$(3)-(1)$: $4\beta+4\gamma-2\delta=-2\Rightarrow4\beta+4\gamma=0\Rightarrow\gamma=-\beta$. Thế vào $2\beta+\gamma=1$: $\beta=1$, $\gamma=-1$.`,
          R`Từ $(4)$: $\alpha=4-\beta-\delta=2$.`,
          R`<b>Thử lại:</b> $2(1,0,1,1)+(-1,2,3,1)-(-1,1,3,0)+(1,2,-1,1)=(3,3,1,4)$ ✓.`) +
          A(R`a) $B$ là cơ sở của $\mathbb R^4$. b) $[x]_B=(2;\ 1;\ -1;\ 1)$.`),
        rubric: [[R`Lập luận: đủ 4 vector, cần chứng minh ĐLTT`, 0.25], [R`Khử Gauss đúng, hạng 4 ⇒ ĐLTT ⇒ cơ sở`, 0.75], [R`Lập đúng hệ tìm tọa độ`, 0.25], [R`Giải đúng $(2,1,-1,1)$ và thử lại`, 0.75]] },

      /* ---------------- CÂU 5 — CHƯƠNG 4 ---------------- */
      { n: 5, pts: 2, ch: 4, topic: "Im f, Ker f, định lý số chiều, tổng trực tiếp", kb: ["1.3", "2.4"],
        q: R`Cho $f:\mathbb R^4\to\mathbb R^4$ là ánh xạ tuyến tính xác định bởi:
$$f(x_1,x_2,x_3,x_4)=(x_1+2x_2+x_3-x_4;\ x_1+x_2-x_3+2x_4;\ x_2+2x_3-3x_4;\ 3x_1+4x_2-x_3+3x_4).$$
a) Tìm $\operatorname{Im}f$ và $\operatorname{Ker}f$.<br>b) Tính $\dim\operatorname{Ker}f$, $\dim\operatorname{Im}f$ và chứng minh rằng $\mathbb R^4=\operatorname{Im}f\oplus\operatorname{Ker}f$.`,
        idea: R`$\operatorname{Im}f=L\big(f(e_1),\dots,f(e_4)\big)$ = không gian sinh bởi các <b>cột</b> của ma trận $A$ ⇒ khử Gauss trên các dòng của $\,{}^tA$. $\operatorname{Ker}f$ = nghiệm của hệ thuần nhất $AX=0$. Muốn chứng minh tổng trực tiếp: ghép cơ sở của $\operatorname{Im}f$ và $\operatorname{Ker}f$ thành 4 vector, kiểm tra chúng là cơ sở của $\mathbb R^4$.`,
        sol: H(R`a) Tìm $\operatorname{Im}f$`) + S(
          R`Ma trận của $f$ trong cơ sở chính tắc: $A=\begin{pmatrix}1&2&1&-1\\1&1&-1&2\\0&1&2&-3\\3&4&-1&3\end{pmatrix}$; $f(e_1)=(1,1,0,3)$, $f(e_2)=(2,1,1,4)$, $f(e_3)=(1,-1,2,-1)$, $f(e_4)=(-1,2,-3,3)$.`,
          R`$\operatorname{Im}f=L(f(e_1),f(e_2),f(e_3),f(e_4))$ <span class="why">(mục 1.3: ảnh của một hệ sinh là hệ sinh của ảnh)</span>. Xếp thành dòng và khử Gauss: $D_2-2D_1=(0,-1,1,-2)$, $D_3-D_1=(0,-2,2,-4)=2(0,-1,1,-2)$, $D_4+D_1=(0,3,-3,6)=-3(0,-1,1,-2)$.`,
          R`Còn đúng 2 dòng khác 0 ⇒ $\operatorname{Im}f=L\big((1,1,0,3),(0,1,-1,2)\big)$, $\dim\operatorname{Im}f=2$.`,
          R`(Mô tả bằng phương trình) $y\in\operatorname{Im}f\iff y=\alpha(1,1,0,3)+\beta(0,1,-1,2)\iff y_3=y_1-y_2$ và $y_4=y_1+2y_2$.`) +
          H(R`a) Tìm $\operatorname{Ker}f$`) + S(
          R`$x\in\operatorname{Ker}f\iff AX=0$: $\begin{cases}x_1+2x_2+x_3-x_4=0\\x_1+x_2-x_3+2x_4=0\\x_2+2x_3-3x_4=0\\3x_1+4x_2-x_3+3x_4=0\end{cases}$`,
          R`$D_2-D_1$: $-x_2-2x_3+3x_4=0$ (chính là $-D_3$); $D_4-3D_1$: $-2x_2-4x_3+6x_4=0$ (là $-2D_3$). Hệ chỉ còn: $x_1+2x_2+x_3-x_4=0$, $x_2+2x_3-3x_4=0$.`,
          R`Ẩn tự do $x_3,x_4$: $x_2=-2x_3+3x_4$; $x_1=-2x_2-x_3+x_4=3x_3-5x_4$.`,
          R`$\operatorname{Ker}f=\{(3x_3-5x_4,\ -2x_3+3x_4,\ x_3,\ x_4)\}=L\big((3,-2,1,0),\,(-5,3,0,1)\big)$; hai vector này ĐLTT (nhìn 2 tọa độ cuối) ⇒ là cơ sở.`) +
          A(R`$\operatorname{Im}f=L\big((1,1,0,3),(0,1,-1,2)\big)$; $\operatorname{Ker}f=L\big((3,-2,1,0),(-5,3,0,1)\big)$.`) +
          H(R`b) Số chiều và tổng trực tiếp`) + S(
          R`$\dim\operatorname{Ker}f=2$, $\dim\operatorname{Im}f=2$; kiểm tra định lý số chiều: $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=4=\dim\mathbb R^4$ ✓.`,
          R`Xét 4 vector $u_1=(1,1,0,3)$, $u_2=(0,1,-1,2)$, $v_1=(3,-2,1,0)$, $v_2=(-5,3,0,1)$. Định thức của ma trận có các dòng $u_1,u_2,v_1,v_2$ bằng $-8\neq0$ (khử Gauss) ⇒ 4 vector ĐLTT ⇒ là cơ sở của $\mathbb R^4$.`,
          R`Do đó $\mathbb R^4=L(u_1,u_2)+L(v_1,v_2)=\operatorname{Im}f+\operatorname{Ker}f$, và vì $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=4=\dim\mathbb R^4$ nên $\operatorname{Im}f\cap\operatorname{Ker}f=\{0\}$ <span class="why">(công thức số chiều mục 3.2 Chương III: $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$)</span>.`,
          R`Kết luận: $\mathbb R^4=\operatorname{Im}f\oplus\operatorname{Ker}f$.`) +
          A(R`$\dim\operatorname{Ker}f=\dim\operatorname{Im}f=2$; $\mathbb R^4=\operatorname{Im}f\oplus\operatorname{Ker}f$.`) +
          N(R`⚠️ Bẫy: định lý số chiều <b>không</b> tự cho $V=\operatorname{Im}f\oplus\operatorname{Ker}f$. Ví dụ $f(x,y)=(y,0)$ có $\operatorname{Im}f=\operatorname{Ker}f=L(e_1)$. Phải kiểm tra giao bằng $\{0\}$ (hoặc ghép cơ sở như trên).`),
        rubric: [[R`Tìm đúng cơ sở $\operatorname{Im}f$`, 0.5], [R`Tìm đúng cơ sở $\operatorname{Ker}f$`, 0.5], [R`Số chiều + định lý số chiều`, 0.25], [R`Chứng minh $\operatorname{Im}f\cap\operatorname{Ker}f=\{0\}$ (hoặc ghép thành cơ sở) ⇒ tổng trực tiếp`, 0.75]] },

      /* ---------------- CÂU 6 — CHƯƠNG 5 ---------------- */
      { n: 6, pts: 1, ch: 5, topic: "Định thức cấp n ba đường chéo — công thức truy hồi", kb: ["3.2"],
        q: R`Hãy tính định thức cấp $n$:
$$D_n=\begin{vmatrix}x+3&3&0&\cdots&0&0\\x&x+3&3&\cdots&0&0\\0&x&x+3&\cdots&0&0\\\vdots&\vdots&\vdots&\ddots&\vdots&\vdots\\0&0&0&\cdots&x+3&3\\0&0&0&\cdots&x&x+3\end{vmatrix}_n,\quad x\in\mathbb R.$$`,
        idea: R`Ma trận <b>ba đường chéo</b>: khai triển theo dòng 1 (mục 3.2) cho công thức truy hồi $D_n=(x+3)D_{n-1}-3xD_{n-2}$. Phương trình đặc trưng $r^2-(x+3)r+3x=0$ có hai nghiệm $r=x$, $r=3$ — gợi ý tách thành hai dãy cấp số nhân.`,
        sol: S(
          R`Khai triển theo dòng 1: $D_n=(x+3)\,D_{n-1}-3\cdot\det M_{12}$, trong đó $M_{12}$ là ma trận bỏ dòng 1, cột 2. Cột đầu của $M_{12}$ là $(x,0,\dots,0)^T$, khai triển tiếp theo cột này: $\det M_{12}=x\,D_{n-2}$.`,
          R`Vậy $D_n=(x+3)D_{n-1}-3x\,D_{n-2}$ với $n\ge3$; $D_1=x+3$; $D_2=(x+3)^2-3x=x^2+3x+9$.`,
          R`Viết lại $D_n-xD_{n-1}=3\,(D_{n-1}-xD_{n-2})$ ⇒ dãy $D_n-xD_{n-1}$ là cấp số nhân công bội 3: $D_n-xD_{n-1}=3^{n-2}(D_2-xD_1)=3^{n-2}\cdot9=3^n$.`,
          R`Tương tự $D_n-3D_{n-1}=x\,(D_{n-1}-3D_{n-2})$ ⇒ $D_n-3D_{n-1}=x^{n-2}(D_2-3D_1)=x^{n-2}\cdot x^2=x^n$.`,
          R`<b>Nếu $x\neq3$:</b> trừ hai đẳng thức: $(3-x)D_{n-1}=3^n-x^n$ ⇒ $D_{n-1}=\dfrac{3^n-x^n}{3-x}$, tức $D_n=\dfrac{3^{n+1}-x^{n+1}}{3-x}$.`,
          R`<b>Nếu $x=3$:</b> $D_n-3D_{n-1}=3^n$ ⇒ $\dfrac{D_n}{3^n}-\dfrac{D_{n-1}}{3^{n-1}}=1$ ⇒ $\dfrac{D_n}{3^n}=\dfrac{D_1}{3}+(n-1)=n+1$ ⇒ $D_n=(n+1)3^n$.`,
          R`Kiểm tra $n=1$: $\frac{9-x^2}{3-x}=x+3$ ✓; $n=2$: $\frac{27-x^3}{3-x}=x^2+3x+9$ ✓.`) +
          A(R`$D_n=\displaystyle\sum_{k=0}^{n}x^k3^{n-k}=\begin{cases}\dfrac{3^{n+1}-x^{n+1}}{3-x},&x\neq3\\(n+1)\,3^n,&x=3\end{cases}$`),
        x: R`<b>Cấp số nhân (lớp 11):</b> dãy $u_n=q\,u_{n-1}$ có $u_n=q^{n-k}u_k$; tổng $1+q+\cdots+q^n=\frac{q^{n+1}-1}{q-1}$ ($q\neq1$). Hằng đẳng thức $a^{n+1}-b^{n+1}=(a-b)(a^n+a^{n-1}b+\cdots+b^n)$.`,
        rubric: [[R`Khai triển, lập đúng công thức truy hồi và $D_1$, $D_2$`, 0.5], [R`Giải truy hồi đúng cả hai trường hợp $x\ne3$, $x=3$`, 0.5]] }
    ]
  });
})();
