/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 2 (đề tự soạn theo cấu trúc đề mẫu)
   Thứ tự chương: Câu 1–C1 · Câu 2–C0 · Câu 3–C3 · Câu 4–C2 · Câu 5–C5 · Câu 6–C4. Đáp số đã kiểm bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const D = window.DSTT; D.exams = D.exams || [];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const N = (t) => `<div class="callout">${t}</div>`;

  D.exams.push({
    id: 2, title: "Đề số 2", icon: "📐",
    src: "Đề tự soạn theo cấu trúc đề mẫu — nội dung trong giáo trình Tạ Lê Lợi",
    time: 90, pdf: "de-thi/de2.pdf",
    q: [
      /* ---------------- CÂU 1 — CHƯƠNG 1 ---------------- */
      { n: 1, pts: 1.5, ch: 1, topic: "Tứ diện: tích hỗn hợp, thể tích, đường cao, hình chiếu, đối xứng", kb: ["3.6", "3.7", "4.2", "4.3"],
        q: R`Trong không gian $Oxyz$ cho bốn điểm $A(1;0;2)$, $B(3;1;0)$, $C(1;2;0)$, $D(3;5;5)$.<br>a) Chứng minh rằng $A,B,C,D$ không đồng phẳng. Tính thể tích tứ diện $ABCD$ và độ dài đường cao kẻ từ $D$.<br>b) Tìm tọa độ hình chiếu vuông góc $H$ của $D$ lên mặt phẳng $(ABC)$ và tọa độ điểm $D'$ đối xứng với $D$ qua mặt phẳng $(ABC)$.`,
        idea: R`Bốn điểm đồng phẳng ⇔ tích hỗn hợp $[\overrightarrow{AB},\overrightarrow{AC}]\cdot\overrightarrow{AD}=0$. Thể tích tứ diện $=\frac16$ trị tuyệt đối tích hỗn hợp; đường cao $h=\dfrac{3V}{S_{ABC}}$. Vector $[\overrightarrow{AB},\overrightarrow{AC}]$ cũng là vector pháp tuyến của $(ABC)$ ⇒ viết phương trình mặt phẳng, rồi tìm $H$ trên đường thẳng qua $D$ vuông góc $(ABC)$.`,
        sol: H(R`a) Không đồng phẳng, thể tích, đường cao`) + S(
          R`$\overrightarrow{AB}=(2;1;-2)$, $\overrightarrow{AC}=(0;2;-2)$, $\overrightarrow{AD}=(2;5;3)$.`,
          R`$[\overrightarrow{AB},\overrightarrow{AC}]=\left(\begin{vmatrix}1&-2\\2&-2\end{vmatrix};\begin{vmatrix}-2&2\\-2&0\end{vmatrix};\begin{vmatrix}2&1\\0&2\end{vmatrix}\right)=(2;4;4)$ <span class="why">(mục 3.6, chú ý dấu ở thành phần giữa: định thức của cột 3, cột 1)</span>.`,
          R`Tích hỗn hợp (mục 3.7): $[\overrightarrow{AB},\overrightarrow{AC}]\cdot\overrightarrow{AD}=2\cdot2+4\cdot5+4\cdot3=36\neq0$ ⇒ $A,B,C,D$ <b>không đồng phẳng</b>.`,
          R`$V_{ABCD}=\dfrac16\cdot|36|=6$ <span class="why">(thể tích hình hộp dựng trên 3 cạnh là $|$tích hỗn hợp$|$, tứ diện bằng $\frac16$ hình hộp)</span>.`,
          R`$S_{ABC}=\dfrac12\big\|[\overrightarrow{AB},\overrightarrow{AC}]\big\|=\dfrac12\sqrt{4+16+16}=3$ ⇒ $h_D=\dfrac{3V}{S_{ABC}}=\dfrac{18}{3}=6$.`) +
          A(R`a) Không đồng phẳng; $V=6$; đường cao từ $D$ bằng $6$.`) +
          H(R`b) Hình chiếu $H$ và điểm đối xứng $D'$`) + S(
          R`Mặt phẳng $(ABC)$ qua $A(1;0;2)$, pháp tuyến $\vec n=\frac12(2;4;4)=(1;2;2)$: $(x-1)+2y+2(z-2)=0\iff x+2y+2z-5=0$ (thử $B$: $3+2+0-5=0$ ✓; $C$: $1+4+0-5=0$ ✓).`,
          R`Kiểm tra lại đường cao bằng công thức khoảng cách (mục 4.3): $d(D,(ABC))=\dfrac{|3+10+10-5|}{\sqrt{1+4+4}}=\dfrac{18}{3}=6$ ✓.`,
          R`Đường thẳng qua $D$ vuông góc với $(ABC)$: $x=3+k$, $y=5+2k$, $z=5+2k$. Thế vào mặt phẳng: $(3+k)+2(5+2k)+2(5+2k)-5=18+9k=0\Rightarrow k=-2$.`,
          R`$H(1;1;1)$. $H$ là trung điểm $DD'$ ⇒ $D'=2H-D=(2-3;\,2-5;\,2-5)=(-1;-3;-3)$.`) +
          A(R`b) $H(1;1;1)$, $D'(-1;-3;-3)$.`),
        rubric: [[R`Tính đúng $[\overrightarrow{AB},\overrightarrow{AC}]$`, 0.25], [R`Tích hỗn hợp $\ne0$ ⇒ không đồng phẳng`, 0.25], [R`$V=6$, $h=6$`, 0.25], [R`Phương trình $(ABC)$`, 0.25], [R`Tìm $H$`, 0.25], [R`Tìm $D'$`, 0.25]] },

      /* ---------------- CÂU 2 — CHƯƠNG 0 ---------------- */
      { n: 2, pts: 1.5, ch: 0, topic: "Số phức: dạng lượng giác, de Moivre, căn bậc n", kb: ["2.3", "2.4", "2.5"],
        q: R`a) Tính $w=\left(\dfrac{1+i\sqrt3}{1-i}\right)^{24}$.<br>b) Giải phương trình $z^4=-8+8\sqrt3\,i$ trên $\mathbb C$ (viết các nghiệm dưới dạng đại số) và cho biết các điểm biểu diễn nghiệm tạo thành hình gì trên mặt phẳng phức.`,
        idea: R`Lũy thừa bậc cao ⇒ chuyển tử và mẫu sang <b>dạng lượng giác</b>, chia thì chia modul – trừ argument, rồi dùng <b>de Moivre</b>. Phương trình $z^n=w$: viết $w=r(\cos\varphi+i\sin\varphi)$, các nghiệm là $\sqrt[n]r\big(\cos\frac{\varphi+k2\pi}{n}+i\sin\frac{\varphi+k2\pi}{n}\big)$, $k=0,\dots,n-1$.`,
        sol: H(R`a) Tính $w$`) + S(
          R`$1+i\sqrt3$: modul $\sqrt{1+3}=2$, $\cos\varphi=\frac12$, $\sin\varphi=\frac{\sqrt3}2$ ⇒ $1+i\sqrt3=2\big(\cos\frac\pi3+i\sin\frac\pi3\big)$.`,
          R`$1-i$: modul $\sqrt2$, $\cos\varphi=\frac1{\sqrt2}$, $\sin\varphi=-\frac1{\sqrt2}$ ⇒ $1-i=\sqrt2\big(\cos(-\frac\pi4)+i\sin(-\frac\pi4)\big)$.`,
          R`Chia (mục 2.4: chia modul, trừ argument): $\dfrac{1+i\sqrt3}{1-i}=\sqrt2\Big(\cos\big(\tfrac\pi3+\tfrac\pi4\big)+i\sin\big(\tfrac\pi3+\tfrac\pi4\big)\Big)=\sqrt2\big(\cos\frac{7\pi}{12}+i\sin\frac{7\pi}{12}\big)$.`,
          R`De Moivre: $w=(\sqrt2)^{24}\big(\cos(24\cdot\frac{7\pi}{12})+i\sin(24\cdot\frac{7\pi}{12})\big)=2^{12}(\cos14\pi+i\sin14\pi)=4096$ <span class="why">($14\pi$ là bội của $2\pi$ nên $\cos14\pi=1$, $\sin14\pi=0$)</span>.`) +
          A(R`a) $w=4096$.`) +
          H(R`b) Giải $z^4=-8+8\sqrt3\,i$`) + S(
          R`$|-8+8\sqrt3 i|=\sqrt{64+192}=16$; $\cos\varphi=-\frac12$, $\sin\varphi=\frac{\sqrt3}2$ ⇒ $\varphi=\frac{2\pi}3$. Vậy $-8+8\sqrt3 i=16\big(\cos\frac{2\pi}3+i\sin\frac{2\pi}3\big)$.`,
          R`Căn bậc 4 (mục 2.5): $z_k=\sqrt[4]{16}\Big(\cos\dfrac{\frac{2\pi}3+k2\pi}{4}+i\sin\dfrac{\frac{2\pi}3+k2\pi}{4}\Big)=2\Big(\cos\big(\tfrac\pi6+\tfrac{k\pi}2\big)+i\sin\big(\tfrac\pi6+\tfrac{k\pi}2\big)\Big)$, $k=0,1,2,3$.`,
          R`$k=0$: góc $\frac\pi6$: $z_0=2(\frac{\sqrt3}2+\frac12i)=\sqrt3+i$.<br>$k=1$: góc $\frac{2\pi}3$: $z_1=-1+\sqrt3\,i$.<br>$k=2$: góc $\frac{7\pi}6$: $z_2=-\sqrt3-i$.<br>$k=3$: góc $\frac{5\pi}3$: $z_3=1-\sqrt3\,i$.`,
          R`Thử lại $z_0$: $(\sqrt3+i)^2=2+2\sqrt3 i$; $(2+2\sqrt3i)^2=4-12+8\sqrt3i=-8+8\sqrt3i$ ✓.`,
          R`Bốn nghiệm có cùng modul 2, argument cách đều nhau $\frac{\pi}{2}$ ⇒ là 4 đỉnh của một <b>hình vuông</b> nội tiếp đường tròn tâm $O$ bán kính 2 (cạnh $2\sqrt2$).`) +
          A(R`b) $z\in\{\sqrt3+i;\ -1+\sqrt3 i;\ -\sqrt3-i;\ 1-\sqrt3 i\}$ — bốn đỉnh một hình vuông nội tiếp đường tròn tâm $O$, bán kính 2.`),
        x: R`<b>Giá trị lượng giác của góc đặc biệt (lớp 10):</b> $\cos\frac\pi6=\frac{\sqrt3}2,\ \sin\frac\pi6=\frac12$; $\cos\frac{2\pi}3=-\frac12,\ \sin\frac{2\pi}3=\frac{\sqrt3}2$; $\cos$, $\sin$ tuần hoàn chu kỳ $2\pi$.`,
        rubric: [[R`Dạng lượng giác của $1+i\sqrt3$ và $1-i$`, 0.25], [R`Áp dụng de Moivre, $w=4096$`, 0.5], [R`Dạng lượng giác của $-8+8\sqrt3i$, công thức căn bậc 4`, 0.25], [R`Bốn nghiệm dạng đại số đúng`, 0.25], [R`Nhận xét hình vuông`, 0.25]] },

      /* ---------------- CÂU 3 — CHƯƠNG 3 ---------------- */
      { n: 3, pts: 2, ch: 3, topic: "Tổng và giao của hai không gian con — công thức số chiều", kb: ["1.2", "1.3", "2.6", "3.1", "3.2"],
        q: R`Trong $\mathbb R^4$ cho $W_1=L(a_1,a_2,a_3)$ với $a_1=(1,-1,0,2)$, $a_2=(3,0,3,3)$, $a_3=(5,-2,3,7)$ và
$$W_2=\{(x_1,x_2,x_3,x_4)\in\mathbb R^4:\ x_1+x_2-x_3=0,\ x_2-x_4=0\}.$$
a) Tìm một cơ sở và số chiều của $W_1$ và của $W_2$.<br>b) Tìm một cơ sở và số chiều của $W_1+W_2$ và của $W_1\cap W_2$.`,
        idea: R`$W_1$ cho bởi <b>hệ sinh</b> ⇒ khử Gauss các dòng để lấy hạng. $W_2$ cho bởi <b>phương trình</b> ⇒ giải hệ thuần nhất, ẩn tự do sinh ra cơ sở. $W_1+W_2=L(\text{cơ sở }W_1\cup\text{cơ sở }W_2)$. Giao: lấy vector tổng quát của $W_1$ rồi ép thỏa phương trình của $W_2$; kiểm tra bằng $\dim(W_1\cap W_2)=\dim W_1+\dim W_2-\dim(W_1+W_2)$.`,
        sol: H(R`a) Cơ sở của $W_1$, $W_2$`) + S(
          R`Xếp $a_1,a_2,a_3$ thành dòng: $D_2-3D_1=(0,3,3,-3)$, $D_3-5D_1=(0,3,3,-3)$; rồi $D_3-D_2=0$. Hạng bằng 2 <span class="why">(mục 2.6: biến đổi sơ cấp không đổi không gian sinh)</span>; ta thấy $a_3=2a_1+a_2$.`,
          R`$W_1=L(a_1,a_2)$, $a_1,a_2$ không tỉ lệ ⇒ ĐLTT ⇒ cơ sở $\{a_1,a_2\}$, $\dim W_1=2$.`,
          R`$W_2$: từ hệ, $x_4=x_2$, $x_3=x_1+x_2$ với $x_1,x_2$ tự do: $(x_1,x_2,x_1+x_2,x_2)=x_1(1,0,1,0)+x_2(0,1,1,1)$.`,
          R`Cơ sở của $W_2$: $\{b_1=(1,0,1,0),\ b_2=(0,1,1,1)\}$ (ĐLTT vì nhìn hai tọa độ đầu), $\dim W_2=2$.`) +
          A(R`a) $W_1$: cơ sở $\{(1,-1,0,2),(3,0,3,3)\}$, $\dim W_1=2$; $W_2$: cơ sở $\{(1,0,1,0),(0,1,1,1)\}$, $\dim W_2=2$.`) +
          H(R`b) Tổng và giao`) + S(
          R`$W_1+W_2=L(a_1,a_2,b_1,b_2)$ (mục 3.1). Khử Gauss các dòng $a_1,\ \frac13(a_2-3a_1)=(0,1,1,-1),\ b_1,\ b_2$:<br>$b_1-a_1=(0,1,1,-2)$; trừ $(0,1,1,-1)$ được $(0,0,0,-1)$; $b_2-(0,1,1,-1)=(0,0,0,2)$, trừ tiếp ⇒ $0$.`,
          R`Hạng bằng 3 ⇒ $\dim(W_1+W_2)=3$, một cơ sở là $\{a_1,a_2,b_1\}$ (hoặc $\{(1,-1,0,2),(0,1,1,-1),(0,0,0,1)\}$).`,
          R`Công thức số chiều (mục 3.2): $\dim(W_1\cap W_2)=2+2-3=1$.`,
          R`Tìm cụ thể: $x\in W_1\iff x=\alpha a_1+\beta a_2=(\alpha+3\beta,\ -\alpha,\ 3\beta,\ 2\alpha+3\beta)$. Thế vào phương trình của $W_2$:<br>• $x_1+x_2-x_3=(\alpha+3\beta)-\alpha-3\beta=0$ — luôn đúng;<br>• $x_2-x_4=-\alpha-2\alpha-3\beta=-3(\alpha+\beta)=0\iff\beta=-\alpha$.`,
          R`Vậy $x=\alpha(a_1-a_2)=\alpha(-2,-1,-3,-1)$ ⇒ $W_1\cap W_2=L\big((2,1,3,1)\big)$. Thử: $2+1-3=0$, $1-1=0$ ✓.`) +
          A(R`b) $\dim(W_1+W_2)=3$, cơ sở $\{a_1,a_2,b_1\}$ (thực ra $W_1+W_2=\{x:\ x_1+x_2-x_3=0\}$); $\dim(W_1\cap W_2)=1$, cơ sở $\{(2,1,3,1)\}$.`) +
          N(R`💡 Mọi vector $a_1,a_2,b_1,b_2$ đều thỏa $x_1+x_2-x_3=0$, nên $W_1+W_2$ nằm trong siêu phẳng này (3 chiều); số chiều bằng 3 ⇒ trùng siêu phẳng. Đây là cách kiểm tra nhanh kết quả.`),
        rubric: [[R`Cơ sở, số chiều $W_1$`, 0.5], [R`Cơ sở, số chiều $W_2$`, 0.5], [R`Cơ sở, số chiều $W_1+W_2$`, 0.5], [R`Cơ sở, số chiều $W_1\cap W_2$`, 0.5]] },

      /* ---------------- CÂU 4 — CHƯƠNG 2 ---------------- */
      { n: 4, pts: 2, ch: 2, topic: "Ma trận ngược bằng Gauss–Jordan – phương trình ma trận", kb: ["2.4", "3.7"],
        q: R`Cho các ma trận $A=\begin{pmatrix}1&1&0&2\\2&3&1&4\\1&2&2&3\\0&1&2&2\end{pmatrix}$ và $B=\begin{pmatrix}1&0&1&0\\0&1&0&1\end{pmatrix}$.<br>a) Chứng minh $A$ khả nghịch và tìm $A^{-1}$ bằng phương pháp Gauss–Jordan.<br>b) Tìm ma trận $X$ thỏa mãn $XA=B$.`,
        idea: R`Gauss–Jordan (mục 3.7): biến đổi sơ cấp <b>dòng</b> trên $(A\mid I_4)$ đến khi vế trái thành $I_4$; vế phải là $A^{-1}$. Nếu giữa chừng xuất hiện một dòng 0 ở vế trái thì $A$ không khả nghịch. Phương trình $XA=B$: nhân <b>bên phải</b> hai vế với $A^{-1}$.`,
        sol: H(R`a) Tìm $A^{-1}$`) + S(
          R`$(A\mid I)=\left(\begin{array}{cccc|cccc}1&1&0&2&1&0&0&0\\2&3&1&4&0&1&0&0\\1&2&2&3&0&0&1&0\\0&1&2&2&0&0&0&1\end{array}\right)$.`,
          R`Cột 1: $D_2-2D_1$, $D_3-D_1$: $\left(\begin{array}{cccc|cccc}1&1&0&2&1&0&0&0\\0&1&1&0&-2&1&0&0\\0&1&2&1&-1&0&1&0\\0&1&2&2&0&0&0&1\end{array}\right)$.`,
          R`Cột 2 (trụ ở $D_2$): $D_1-D_2$, $D_3-D_2$, $D_4-D_2$: $\left(\begin{array}{cccc|cccc}1&0&-1&2&3&-1&0&0\\0&1&1&0&-2&1&0&0\\0&0&1&1&1&-1&1&0\\0&0&1&2&2&-1&0&1\end{array}\right)$.`,
          R`Cột 3 (trụ ở $D_3$): $D_1+D_3$, $D_2-D_3$, $D_4-D_3$: $\left(\begin{array}{cccc|cccc}1&0&0&3&4&-2&1&0\\0&1&0&-1&-3&2&-1&0\\0&0&1&1&1&-1&1&0\\0&0&0&1&1&0&-1&1\end{array}\right)$.`,
          R`Cột 4 (trụ ở $D_4$): $D_1-3D_4$, $D_2+D_4$, $D_3-D_4$: $\left(\begin{array}{cccc|cccc}1&0&0&0&1&-2&4&-3\\0&1&0&0&-2&2&-2&1\\0&0&1&0&0&-1&2&-1\\0&0&0&1&1&0&-1&1\end{array}\right)$.`,
          R`Vế trái đã thành $I_4$ ⇒ $A$ khả nghịch <span class="why">(mục 3.7: $A$ đưa được về $I$ bằng biến đổi sơ cấp dòng ⇔ $A$ khả nghịch)</span>, và vế phải là $A^{-1}$.`,
          R`Kiểm tra một phần tử: dòng 1 của $A$ nhân cột 1 của $A^{-1}$: $1\cdot1+1\cdot(-2)+0\cdot0+2\cdot1=1$ ✓.`) +
          A(R`a) $A^{-1}=\begin{pmatrix}1&-2&4&-3\\-2&2&-2&1\\0&-1&2&-1\\1&0&-1&1\end{pmatrix}$.`) +
          H(R`b) Giải $XA=B$`) + S(
          R`$B$ cấp $2\times4$, $A$ cấp $4\times4$ ⇒ $X$ cấp $2\times4$. Nhân bên phải hai vế với $A^{-1}$: $XAA^{-1}=BA^{-1}\Rightarrow X=BA^{-1}$ <span class="why">(phép nhân ma trận không giao hoán; viết $A^{-1}B$ là sai và thậm chí không xác định)</span>.`,
          R`Dòng 1 của $B$ là $(1,0,1,0)$ ⇒ dòng 1 của $X$ = dòng 1 + dòng 3 của $A^{-1}$ $=(1,-3,6,-4)$.`,
          R`Dòng 2 của $B$ là $(0,1,0,1)$ ⇒ dòng 2 của $X$ = dòng 2 + dòng 4 của $A^{-1}$ $=(-1,2,-3,2)$.`,
          R`Thử lại dòng 1 của $XA$: $(1,-3,6,-4)\cdot$ cột 1 của $A$ $=1-6+6-0=1$ ✓, cột 2: $1-9+12-4=0$ ✓.`) +
          A(R`b) $X=\begin{pmatrix}1&-3&6&-4\\-1&2&-3&2\end{pmatrix}$.`),
        x: R`<b>Nhân ma trận theo dòng (Chương II, mục 2.3):</b> dòng $i$ của $BC$ là tổ hợp tuyến tính các dòng của $C$ với hệ số là các phần tử của dòng $i$ của $B$ — giúp tính $BA^{-1}$ rất nhanh.`,
        rubric: [[R`Gauss–Jordan đúng các bước, kết luận khả nghịch`, 0.75], [R`$A^{-1}$ đúng`, 0.5], [R`Lập luận $X=BA^{-1}$ (nhân bên phải)`, 0.25], [R`Tính đúng $X$`, 0.5]] },

      /* ---------------- CÂU 5 — CHƯƠNG 5 ---------------- */
      { n: 5, pts: 1.5, ch: 5, topic: "Định thức cấp n: tách cột, truy hồi", kb: ["2.2", "3.1"],
        q: R`Cho định thức cấp $n$:
$$D_n=\begin{vmatrix}1+a_1&1&1&\cdots&1\\1&1+a_2&1&\cdots&1\\1&1&1+a_3&\cdots&1\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&1&1&\cdots&1+a_n\end{vmatrix}.$$
a) Tính $D_n$ theo $a_1,a_2,\dots,a_n$.<br>b) Giải phương trình $D_n=0$ (ẩn $x$) khi $a_1=a_2=\cdots=a_n=x$.`,
        idea: R`Cột cuối $=(1,\dots,1,1)^T+(0,\dots,0,a_n)^T$: dùng tính <b>đa tuyến tính</b> (D1) tách $D_n$ thành tổng hai định thức. Định thức thứ hai khai triển theo cột cuối ra $a_nD_{n-1}$; định thức thứ nhất có cột cuối toàn số 1 — trừ cột cuối khỏi các cột khác để được ma trận tam giác.`,
        sol: H(R`a) Tính $D_n$`) + S(
          R`Tách cột $n$: $D_n=\Delta_n+\begin{vmatrix}1+a_1&\cdots&1&0\\\vdots&&\vdots&\vdots\\1&\cdots&1+a_{n-1}&0\\1&\cdots&1&a_n\end{vmatrix}$, trong đó $\Delta_n$ có cột cuối toàn số 1 <span class="why">(mục 2.2, tính chất (D1): định thức tuyến tính theo từng cột)</span>.`,
          R`Định thức thứ hai: khai triển theo cột cuối (chỉ có $a_n$) ⇒ bằng $a_nD_{n-1}$.`,
          R`Trong $\Delta_n$: lấy cột $j$ trừ cột $n$ với mọi $j\lt n$ (không đổi định thức). Cột $j$ trở thành $(0,\dots,a_j,\dots,0)^T$ ⇒ ma trận <b>tam giác trên</b> với đường chéo $a_1,\dots,a_{n-1},1$ ⇒ $\Delta_n=a_1a_2\cdots a_{n-1}$.`,
          R`Công thức truy hồi: $D_n=a_nD_{n-1}+a_1a_2\cdots a_{n-1}$, với $D_1=1+a_1$.`,
          R`Quy nạp: giả sử $D_{n-1}=a_1\cdots a_{n-1}+\sum_{i=1}^{n-1}\prod_{j\neq i,\,j\le n-1}a_j$. Khi đó $D_n=a_1\cdots a_n+\sum_{i=1}^{n-1}\prod_{j\neq i}a_j+a_1\cdots a_{n-1}=a_1\cdots a_n+\sum_{i=1}^{n}\prod_{j\neq i}a_j$.`,
          R`Khi mọi $a_i\neq0$ có thể viết gọn: $D_n=a_1a_2\cdots a_n\Big(1+\dfrac1{a_1}+\dfrac1{a_2}+\cdots+\dfrac1{a_n}\Big)$.`) +
          A(R`a) $D_n=a_1a_2\cdots a_n+\displaystyle\sum_{i=1}^{n}a_1\cdots a_{i-1}a_{i+1}\cdots a_n$.`) +
          H(R`b) Giải $D_n=0$ khi mọi $a_i=x$`) + S(
          R`Thay $a_i=x$: tích $a_1\cdots a_n=x^n$; mỗi tích bỏ đi một thừa số là $x^{n-1}$, có $n$ tích như vậy ⇒ $D_n=x^n+nx^{n-1}=x^{n-1}(x+n)$.`,
          R`$D_n=0\iff x=-n$ hoặc $x^{n-1}=0$. Với $n\ge2$: thêm nghiệm $x=0$; với $n=1$: $D_1=1+x$ chỉ có nghiệm $x=-1$.`) +
          A(R`b) $n=1$: $x=-1$; $\ n\ge2$: $x\in\{0;\ -n\}$.`),
        x: R`<b>Quy nạp toán học (lớp 11):</b> chứng minh đúng với $n=1$, giả sử đúng với $n-1$ rồi chứng minh đúng với $n$.`,
        rubric: [[R`Tách cột, lập được $D_n=a_nD_{n-1}+a_1\cdots a_{n-1}$`, 0.5], [R`Quy nạp ra công thức đúng`, 0.5], [R`Câu b đúng, xét đủ trường hợp`, 0.5]] },

      /* ---------------- CÂU 6 — CHƯƠNG 4 ---------------- */
      { n: 6, pts: 1.5, ch: 4, topic: "Ma trận của ánh xạ tuyến tính trong cặp cơ sở – Ker, Im", kb: ["1.3", "2.2", "2.3"],
        q: R`Cho ánh xạ tuyến tính $f:\mathbb R^3\to\mathbb R^2$, $f(x,y,z)=(x+2y-z,\ 2x-y+z)$.<br>a) Tìm ma trận của $f$ đối với cặp cơ sở $\mathcal B=\{u_1=(1,1,0),\ u_2=(0,1,1),\ u_3=(1,0,1)\}$ của $\mathbb R^3$ và $\mathcal B'=\{v_1=(1,1),\ v_2=(1,2)\}$ của $\mathbb R^2$.<br>b) Tìm một cơ sở của $\operatorname{Ker}f$ và của $\operatorname{Im}f$.<br>c) Dùng ma trận ở câu a), tìm tọa độ của $f(v)$ trong cơ sở $\mathcal B'$, với $v=(2,3,1)$.`,
        idea: R`Cột $j$ của ma trận $M_{\mathcal B}^{\mathcal B'}(f)$ là <b>tọa độ của $f(u_j)$ trong $\mathcal B'$</b> (mục 2.2). Lập công thức tọa độ tổng quát trong $\mathcal B'$ một lần rồi áp dụng cho cả ba ảnh. Ker: giải hệ thuần nhất 2 phương trình 3 ẩn; Im: dùng định lý số chiều. Câu c: $[f(v)]_{\mathcal B'}=M\,[v]_{\mathcal B}$ (mục 2.3).`,
        sol: H(R`a) Ma trận trong cặp cơ sở`) + S(
          R`Ảnh các vector cơ sở: $f(u_1)=f(1,1,0)=(3,1)$; $f(u_2)=f(0,1,1)=(1,0)$; $f(u_3)=f(1,0,1)=(0,3)$.`,
          R`Tọa độ của $(a,b)$ trong $\mathcal B'$: $(a,b)=\alpha(1,1)+\beta(1,2)\iff\alpha+\beta=a,\ \alpha+2\beta=b\iff\beta=b-a,\ \alpha=2a-b$.`,
          R`$f(u_1)=(3,1)$: $\alpha=5$, $\beta=-2$. $\ f(u_2)=(1,0)$: $\alpha=2$, $\beta=-1$. $\ f(u_3)=(0,3)$: $\alpha=-3$, $\beta=3$.`,
          R`Xếp các tọa độ thành <b>cột</b>: $M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}5&2&-3\\-2&-1&3\end{pmatrix}$. Thử: $5v_1-2v_2=(3,1)$ ✓.`) +
          A(R`a) $M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}5&2&-3\\-2&-1&3\end{pmatrix}$.`) +
          H(R`b) $\operatorname{Ker}f$ và $\operatorname{Im}f$`) + S(
          R`$\operatorname{Ker}f$: $\begin{cases}x+2y-z=0\\2x-y+z=0\end{cases}$. Cộng hai phương trình: $3x+y=0\Rightarrow y=-3x$; $z=x+2y=-5x$.`,
          R`$\operatorname{Ker}f=\{(x,-3x,-5x)\}=L\big((1,-3,-5)\big)$, $\dim\operatorname{Ker}f=1$.`,
          R`Định lý số chiều (mục 1.3): $\dim\operatorname{Im}f=3-1=2=\dim\mathbb R^2$ ⇒ $\operatorname{Im}f=\mathbb R^2$ ($f$ toàn ánh), một cơ sở là $\{(1,0),(0,1)\}$ (hoặc $\{f(u_1),f(u_2)\}=\{(3,1),(1,0)\}$).`) +
          A(R`b) $\operatorname{Ker}f$: cơ sở $\{(1,-3,-5)\}$; $\operatorname{Im}f=\mathbb R^2$, cơ sở $\{(1,0),(0,1)\}$.`) +
          H(R`c) Tọa độ của $f(v)$`) + S(
          R`Tọa độ của $v=(2,3,1)$ trong $\mathcal B$: $v=au_1+bu_2+cu_3\iff a+c=2,\ a+b=3,\ b+c=1$. Cộng cả ba: $a+b+c=3$ ⇒ $a=2$, $b=1$, $c=0$.`,
          R`$[f(v)]_{\mathcal B'}=M\,[v]_{\mathcal B}=\begin{pmatrix}5&2&-3\\-2&-1&3\end{pmatrix}\begin{pmatrix}2\\1\\0\end{pmatrix}=\begin{pmatrix}12\\-5\end{pmatrix}$.`,
          R`Kiểm tra trực tiếp: $f(v)=(2+6-1,\ 4-3+1)=(7,2)$ và $12(1,1)-5(1,2)=(7,2)$ ✓.`) +
          A(R`c) $[f(v)]_{\mathcal B'}=(12;\,-5)$.`),
        rubric: [[R`Tính $f(u_j)$ và công thức tọa độ trong $\mathcal B'$`, 0.25], [R`Ma trận đúng (xếp theo cột)`, 0.5], [R`Ker, Im đúng`, 0.5], [R`Câu c đúng`, 0.25]] }
    ]
  });
})();
