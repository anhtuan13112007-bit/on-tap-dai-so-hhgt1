/* =========================================================
   CHƯƠNG 1 — NGÂN HÀNG BÀI TẬP
   mcq: trắc nghiệm 4 lựa chọn · tf: đúng/sai (4 ý) · short: trả lời ngắn · essay: tự luận
   Đáp án đã được kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[1];

  /* ---------------- TRẮC NGHIỆM ---------------- */
  C.mcq = [
    { id: "m1", t: "d1", q: R`Với bốn điểm $A,B,C,D$ bất kỳ, $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}$ bằng`, o: [R`$\overrightarrow{AD}$`, R`$\overrightarrow{DA}$`, R`$\overrightarrow{AC}$`, R`$\vec O$`], a: 0, e: R`Hệ thức Chasles: các vector nối đuôi ⇒ từ điểm đầu $A$ đến điểm cuối $D$.` },
    { id: "m2", t: "d1", q: R`Cho hình bình hành $ABCD$. Vector $\overrightarrow{AB}+\overrightarrow{AD}$ bằng`, o: [R`$\overrightarrow{BD}$`, R`$\overrightarrow{AC}$`, R`$\overrightarrow{CA}$`, R`$\overrightarrow{DB}$`], a: 1, e: R`Quy tắc hình bình hành: tổng hai cạnh chung gốc $A$ là đường chéo $\overrightarrow{AC}$.` },
    { id: "m3", t: "d1", q: R`Với $A,B,C,D$ không thẳng hàng, $\overrightarrow{AB}=\overrightarrow{CD}$ khi và chỉ khi`, o: [R`$ABCD$ là hình bình hành`, R`$ABDC$ là hình bình hành`, R`$\|\overrightarrow{AB}\|=\|\overrightarrow{CD}\|$`, R`$AC$ và $BD$ có cùng trung điểm`], a: 1, e: R`Giáo trình mục 1.1: bằng nhau ⇔ cùng độ dài, cùng hướng ⇔ $ABDC$ là hình bình hành (chú ý thứ tự đỉnh).` },
    { id: "m4", t: "d1", q: R`Vector đối của $\overrightarrow{AB}$ là`, o: [R`$\overrightarrow{AB}$`, R`$\overrightarrow{BA}$`, R`$\vec O$`, R`$2\overrightarrow{AB}$`], a: 1, e: R`$-\overrightarrow{AB}=\overrightarrow{BA}$ (cùng độ dài, ngược hướng).` },
    { id: "m5", t: "d1", q: R`Cho $\vec v\neq\vec O$ và $\alpha=-3$. Khẳng định nào <b>đúng</b> về $\alpha\vec v$?`, o: [R`Cùng hướng $\vec v$, độ dài $3\|\vec v\|$`, R`Ngược hướng $\vec v$, độ dài $-3\|\vec v\|$`, R`Ngược hướng $\vec v$, độ dài $3\|\vec v\|$`, R`Vuông góc với $\vec v$`], a: 2, e: R`$\alpha<0$ ⇒ ngược hướng; độ dài $|\alpha|\|\vec v\|=3\|\vec v\|$ (độ dài không thể âm).` },
    { id: "m6", t: "d2", q: R`Độ dài của $\vec u=(1,-2,2)$ là`, o: [R`$1$`, R`$3$`, R`$5$`, R`$9$`], a: 1, e: R`$\sqrt{1+4+4}=3$.` },
    { id: "m7", t: "d2", q: R`Khoảng cách giữa $A(1,2,3)$ và $B(3,-1,9)$ là`, o: [R`$7$`, R`$49$`, R`$\sqrt{13}$`, R`$5$`], a: 0, e: R`$\overrightarrow{AB}=(2,-3,6)$, $AB=\sqrt{4+9+36}=7$.` },
    { id: "m8", t: "d2", q: R`Cho $\vec u=(2,-1,3)$, $\vec v=(1,4,-2)$. Tọa độ $2\vec u-3\vec v$ là`, o: [R`$(1,-14,12)$`, R`$(1,10,0)$`, R`$(7,-14,12)$`, R`$(1,-14,0)$`], a: 0, e: R`$2\vec u=(4,-2,6)$, $3\vec v=(3,12,-6)$ ⇒ hiệu $(1,-14,12)$.` },
    { id: "m9", t: "d2", q: R`Ba điểm $A(1,2,3)$, $B(2,4,5)$, $C(m,8,9)$ thẳng hàng khi $m$ bằng`, o: [R`$3$`, R`$4$`, R`$5$`, R`$7$`], a: 1, e: R`$\overrightarrow{AB}=(1,2,2)$, $\overrightarrow{AC}=(m-1,6,6)=3\overrightarrow{AB}$ ⇒ $m=4$.` },
    { id: "m10", t: "d3", q: R`Tích vô hướng của $\vec u=(1,2,-1)$ và $\vec v=(3,0,4)$ là`, o: [R`$7$`, R`$-1$`, R`$1$`, R`$(3,0,-4)$`], a: 1, e: R`$3+0-4=-1$. Tích vô hướng là một <b>số</b>.` },
    { id: "m11", t: "d3", q: R`Góc giữa $\vec u=(1,0,1)$ và $\vec v=(0,1,1)$ là`, o: [R`$30^\circ$`, R`$45^\circ$`, R`$60^\circ$`, R`$90^\circ$`], a: 2, e: R`$\cos=\frac{1}{\sqrt2\sqrt2}=\frac12$ ⇒ $60^\circ$.` },
    { id: "m12", t: "d3", q: R`$\vec u=(m,2,-1)$ vuông góc với $\vec v=(3,m,4)$ khi`, o: [R`$m=\frac45$`, R`$m=-\frac45$`, R`$m=\frac43$`, R`$m=4$`], a: 0, e: R`$3m+2m-4=0$ ⇒ $m=\frac45$.` },
    { id: "m13", t: "d3", q: R`Hình chiếu vuông góc của $\vec u=(2,3,1)$ lên phương $\vec v=(1,1,0)$ là`, o: [R`$(5,5,0)$`, R`$\left(\frac52,\frac52,0\right)$`, R`$\left(\frac5{\sqrt2},\frac5{\sqrt2},0\right)$`, R`$(2,3,0)$`], a: 1, e: R`$\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\vec v=\frac52(1,1,0)$.` },
    { id: "m14", t: "d4", q: R`$\vec e_3\times\vec e_1$ bằng`, o: [R`$\vec e_2$`, R`$-\vec e_2$`, R`$\vec e_1$`, R`$\vec O$`], a: 0, e: R`Theo vòng $1\to2\to3\to1$: $\vec e_3\times\vec e_1=\vec e_2$ (giáo trình: $\vec e_1\times\vec e_3=-\vec e_2$, đổi thứ tự thì đổi dấu).` },
    { id: "m15", t: "d4", q: R`$(1,2,3)\times(0,1,-1)$ bằng`, o: [R`$(-5,1,1)$`, R`$(5,-1,-1)$`, R`$(-5,-1,1)$`, R`$(1,2,-3)$`], a: 0, e: R`$(2\cdot(-1)-3\cdot1,\ 3\cdot0-1\cdot(-1),\ 1\cdot1-2\cdot0)=(-5,1,1)$.` },
    { id: "m16", t: "d4", q: R`Diện tích tam giác $A(0,0,0)$, $B(1,0,0)$, $C(0,2,2)$ là`, o: [R`$2\sqrt2$`, R`$\sqrt2$`, R`$2$`, R`$4$`], a: 1, e: R`$\overrightarrow{AB}\times\overrightarrow{AC}=(0,-2,2)$, độ dài $2\sqrt2$ ⇒ $S=\sqrt2$.` },
    { id: "m17", t: "d4", q: R`$\vec u\times\vec v=\vec O$ khi và chỉ khi`, o: [R`$\vec u\perp\vec v$`, R`$\vec u\parallel\vec v$ (kể cả khi một vector bằng $\vec O$)`, R`$\|\vec u\|=\|\vec v\|$`, R`$\langle\vec u,\vec v\rangle=0$`], a: 1, e: R`$\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\||\sin\varphi|=0$ ⇔ một vector bằng $\vec O$ hoặc $\sin\varphi=0$ (song song).` },
    { id: "m18", t: "d4", q: R`Khẳng định nào <b>sai</b>?`, o: [R`$\vec u\times\vec v=-\vec v\times\vec u$`, R`$(\alpha\vec u)\times\vec v=\alpha(\vec u\times\vec v)$`, R`$\vec u\times\vec u=\vec O$`, R`$\vec u\times\vec v=\vec v\times\vec u$`], a: 3, e: R`Tích hữu hướng <b>phản giao hoán</b>: đổi thứ tự thì đổi dấu.` },
    { id: "m19", t: "d5", q: R`Tích hỗn hợp $(\vec u,\vec v,\vec w)$ với $\vec u=(1,0,0)$, $\vec v=(0,2,0)$, $\vec w=(1,1,3)$ là`, o: [R`$6$`, R`$-6$`, R`$5$`, R`$0$`], a: 0, e: R`Định thức $\begin{vmatrix}1&0&0\\0&2&0\\1&1&3\end{vmatrix}=1\cdot(2\cdot3-0\cdot1)=6$.` },
    { id: "m20", t: "d5", q: R`Thể tích tứ diện $OABC$ với $A(2,0,0)$, $B(0,3,0)$, $C(0,0,4)$ là`, o: [R`$24$`, R`$12$`, R`$8$`, R`$4$`], a: 3, e: R`$\frac16|(\overrightarrow{OA},\overrightarrow{OB},\overrightarrow{OC})|=\frac{24}6=4$.` },
    { id: "m21", t: "d5", q: R`Ba vector $\vec u,\vec v,\vec w$ đồng phẳng khi và chỉ khi`, o: [R`$\vec u\times\vec v=\vec O$`, R`$\langle\vec u,\vec v\rangle=\langle\vec v,\vec w\rangle=0$`, R`$(\vec u,\vec v,\vec w)=0$`, R`$\vec u+\vec v+\vec w=\vec O$`], a: 2, e: R`Ví dụ c) trong mục 3.7: thể tích hình hộp bằng 0 ⇔ đồng phẳng.` },
    { id: "m22", t: "d5", q: R`$\vec u=(1,1,m)$, $\vec v=(0,1,1)$, $\vec w=(1,0,2)$ đồng phẳng khi`, o: [R`$m=-3$`, R`$m=1$`, R`$m=3$`, R`$m=0$`], a: 2, e: R`Định thức $=3-m=0$ ⇒ $m=3$.` },
    { id: "m23", t: "d6", q: R`Mặt phẳng qua $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$ có phương trình`, o: [R`$x+2y+3z-1=0$`, R`$6x+3y+2z-6=0$`, R`$x+y+z-6=0$`, R`$3x+2y+z-6=0$`], a: 1, e: R`Phương trình đoạn chắn $\frac x1+\frac y2+\frac z3=1$, nhân $6$: $6x+3y+2z-6=0$.` },
    { id: "m24", t: "d6", q: R`Một vector pháp của mặt phẳng $2x-y+3z-5=0$ là`, o: [R`$(2,-1,3)$`, R`$(2,-1,-5)$`, R`$(-1,3,-5)$`, R`$(2,1,3)$`], a: 0, e: R`Hệ số của $x,y,z$: $(A,B,C)=(2,-1,3)$.` },
    { id: "m25", t: "d6", q: R`Mặt phẳng qua $M(2,1,3)$ và song song với $x-2y+z=0$ là`, o: [R`$x-2y+z=0$`, R`$x-2y+z+3=0$`, R`$x-2y+z-3=0$`, R`$2x+y+3z=0$`], a: 2, e: R`Cùng vector pháp $(1,-2,1)$: $x-2y+z+D=0$; thay $M$: $2-2+3+D=0$ ⇒ $D=-3$.` },
    { id: "m26", t: "d7", q: R`Đường thẳng qua $M(1,-2,3)$, chỉ phương $\vec v=(2,1,-1)$ đi qua điểm nào?`, o: [R`$(3,-1,2)$`, R`$(3,-1,4)$`, R`$(2,1,-1)$`, R`$(-1,-3,2)$`], a: 0, e: R`$t=1$: $(1+2,-2+1,3-1)=(3,-1,2)$.` },
    { id: "m27", t: "d7", q: R`Vector chỉ phương của giao tuyến hai mặt phẳng $x+y+z=1$ và $x-y=0$ là`, o: [R`$(1,1,1)$`, R`$(1,1,-2)$`, R`$(1,-1,0)$`, R`$(2,0,1)$`], a: 1, e: R`$\vec n_1\times\vec n_2=(1,1,1)\times(1,-1,0)=(1,1,-2)$.` },
    { id: "m28", t: "d8", q: R`Vị trí tương đối của $x+2y-z+1=0$ và $2x+4y-2z+5=0$ là`, o: [R`Cắt nhau`, R`Song song`, R`Trùng nhau`, R`Vuông góc`], a: 1, e: R`$1:2=2:4=(-1):(-2)\neq1:5$ ⇒ song song.` },
    { id: "m29", t: "d8", q: R`Đường $\Delta: x=1+t,\ y=2-t,\ z=3+2t$ và mặt $P: x+3y+z-5=0$`, o: [R`cắt nhau`, R`song song`, R`$\Delta\subset P$`, R`vuông góc`], a: 1, e: R`$\langle\vec v,\vec n\rangle=1-3+2=0$; $M_0(1,2,3)$: $1+6+3-5=5\neq0$ ⇒ song song.` },
    { id: "m30", t: "d8", q: R`Đường $\Delta$ qua $(0,1,1)$, chỉ phương $(1,2,-1)$ và mặt $P: x+y+3z-4=0$`, o: [R`cắt nhau`, R`song song`, R`$\Delta\subset P$`, R`vuông góc`], a: 2, e: R`$1+2-3=0$ và $0+1+3-4=0$ ⇒ $\Delta$ nằm trong $P$.` },
    { id: "m31", t: "d10", q: R`Góc giữa hai mặt phẳng $x+y-1=0$ và $y+z+2=0$ là`, o: [R`$30^\circ$`, R`$45^\circ$`, R`$60^\circ$`, R`$90^\circ$`], a: 2, e: R`$\cos=\frac{|0+1+0|}{\sqrt2\sqrt2}=\frac12$ ⇒ $60^\circ$.` },
    { id: "m32", t: "d10", q: R`Góc giữa đường thẳng có chỉ phương $(1,0,1)$ và mặt phẳng $z=0$ là`, o: [R`$0^\circ$`, R`$30^\circ$`, R`$45^\circ$`, R`$90^\circ$`], a: 2, e: R`$\sin=\frac{|\langle(1,0,1),(0,0,1)\rangle|}{\sqrt2\cdot1}=\frac1{\sqrt2}$ ⇒ $45^\circ$.` },
    { id: "m33", t: "d11", q: R`Khoảng cách từ $O$ đến mặt phẳng $2x-y+2z-9=0$ là`, o: [R`$9$`, R`$3$`, R`$1$`, R`$\frac93\sqrt3$`], a: 1, e: R`$\frac{|-9|}{\sqrt{4+1+4}}=\frac93=3$.` },
    { id: "m34", t: "d11", q: R`Khoảng cách giữa hai mặt phẳng song song $x+2y+2z-1=0$ và $x+2y+2z+5=0$ là`, o: [R`$6$`, R`$2$`, R`$\frac43$`, R`$\frac23$`], a: 1, e: R`Lấy $M(1,0,0)$ thuộc mặt thứ nhất: $d=\frac{|1+5|}{3}=2$.` },
    { id: "m35", t: "d11", q: R`Một mặt phân giác của góc tạo bởi hai mặt phẳng $x=0$ và $y=0$ là`, o: [R`$x-y=0$`, R`$x-2y=0$`, R`$x+y+1=0$`, R`$z=0$`], a: 0, e: R`$\frac{|x|}1=\frac{|y|}1$ ⇒ $x=\pm y$.` },
    { id: "m36", t: "d12", q: R`Khoảng cách từ $M(3,4,5)$ đến trục $Oz$ là`, o: [R`$5$`, R`$\sqrt{50}$`, R`$\sqrt{34}$`, R`$4$`], a: 0, e: R`$\|\overrightarrow{OM}\times\vec e_3\|=\|(4,-3,0)\|=5$ (tức $\sqrt{x^2+y^2}$).` },
    { id: "m37", t: "d12", q: R`Khoảng cách giữa hai đường thẳng chéo nhau $\Delta_1(M_1,\vec v_1)$, $\Delta_2(M_2,\vec v_2)$ là`, o: [R`$\dfrac{\|\vec v_1\times\vec v_2\|}{|(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})|}$`, R`$\dfrac{|(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})|}{\|\vec v_1\times\vec v_2\|}$`, R`$\dfrac{|\langle\vec v_1,\vec v_2\rangle|}{\|\vec v_1\|\|\vec v_2\|}$`, R`$\|\overrightarrow{M_1M_2}\|$`], a: 1, e: R`Chiều cao hình hộp = thể tích ÷ diện tích đáy (Bài toán 6).` },
    { id: "m38", t: "d13", q: R`Đường vuông góc chung của trục $Ox$ và đường thẳng $\{x=0,\ z=2\}$ là`, o: [R`trục $Oy$`, R`trục $Oz$`, R`đường $\{y=0,\ z=1\}$`, R`không tồn tại`], a: 1, e: R`$A_1=(s,0,0)$, $A_2=(0,t,2)$; vuông góc với $(1,0,0)$ và $(0,1,0)$ ⇒ $s=t=0$ ⇒ đường nối $(0,0,0)$ và $(0,0,2)$ là $Oz$.` },
    { id: "m39", t: "d14", q: R`Đường thẳng song song với mặt phẳng $xOy$ (hoặc nằm trong nó) có vector chỉ phương dạng`, o: [R`$(0,0,c)$`, R`$(a,b,0)$`, R`$(a,0,c)$`, R`$(a,b,1)$`], a: 1, e: R`Vuông góc với pháp tuyến $\vec e_3=(0,0,1)$ ⇒ thành phần thứ ba bằng $0$.` },
    { id: "m40", t: "d9", q: R`Giao của ba mặt phẳng $x+y=0$, $y+z=0$, $x-z=0$ là`, o: [R`một điểm`, R`một đường thẳng`, R`một mặt phẳng`, R`tập rỗng`], a: 1, e: R`Từ hai phương trình đầu: $x=-y$, $z=-y$, khi đó $x-z=0$ luôn đúng ⇒ vô số nghiệm $(t,-t,t)$: một đường thẳng qua $O$.` }
  ];

  /* ---------------- ĐÚNG / SAI ---------------- */
  C.tf = [
    { id: "tf1", t: "d1", stem: R`Các khẳng định về vector hình học:`, items: [
      { s: R`Hai vector bằng nhau thì có cùng điểm gốc.`, a: false, e: R`Bằng nhau chỉ cần cùng độ dài và cùng hướng; gốc có thể khác (vector tự do).` },
      { s: R`$\overrightarrow{AB}+\overrightarrow{BA}=\vec O$.`, a: true, e: R`Chasles: $\overrightarrow{AA}=\vec O$.` },
      { s: R`Với mọi $A,B,C$: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.`, a: true, e: R`Quy tắc tam giác (Chasles).` },
      { s: R`$\|\vec u+\vec v\|=\|\vec u\|+\|\vec v\|$ với mọi $\vec u,\vec v$.`, a: false, e: R`Ví dụ $\vec v=-\vec u\neq\vec O$: vế trái $0$, vế phải $2\|\vec u\|$.` } ] },
    { id: "tf2", t: "d2", stem: R`Cho $\vec u=(2,-1,2)$, $\vec v=(1,1,-1)$.`, items: [
      { s: R`$\|\vec u\|=3$.`, a: true, e: R`$\sqrt{4+1+4}=3$.` },
      { s: R`$\vec u+\vec v=(3,0,1)$.`, a: true, e: R`Cộng từng tọa độ.` },
      { s: R`$\vec u\perp\vec v$.`, a: false, e: R`$\langle\vec u,\vec v\rangle=2-1-2=-1\neq0$.` },
      { s: R`$3\vec u-\vec v=(5,-4,7)$.`, a: true, e: R`$(6,-3,6)-(1,1,-1)=(5,-4,7)$.` } ] },
    { id: "tf3", t: "d3", stem: R`Tính chất của tích vô hướng (với mọi vector):`, items: [
      { s: R`$\langle\vec u,\vec v\rangle=\langle\vec v,\vec u\rangle$.`, a: true, e: R`Tính đối xứng (mục 3.5).` },
      { s: R`$\langle\vec u,\vec u\rangle=\|\vec u\|^2$.`, a: true, e: R`Góc giữa $\vec u$ với chính nó bằng $0$, $\cos0=1$.` },
      { s: R`$\langle\vec u,\vec v\rangle=0$ thì $\vec u=\vec O$ hoặc $\vec v=\vec O$.`, a: false, e: R`$\langle\vec e_1,\vec e_2\rangle=0$ nhưng cả hai khác $\vec O$.` },
      { s: R`$\langle\vec u,\vec v\rangle$ là một vector vuông góc với $\vec u$ và $\vec v$.`, a: false, e: R`Tích vô hướng là một <b>số</b>; vector vuông góc là tích hữu hướng.` } ] },
    { id: "tf4", t: "d3", stem: R`Cho $\vec u=(1,1,0)$, $\vec v=(1,0,1)$.`, items: [
      { s: R`$\langle\vec u,\vec v\rangle=1$.`, a: true, e: R`$1+0+0=1$.` },
      { s: R`Góc giữa $\vec u$ và $\vec v$ bằng $45^\circ$.`, a: false, e: R`$\cos=\frac1{\sqrt2\sqrt2}=\frac12$ ⇒ $60^\circ$.` },
      { s: R`Hình chiếu của $\vec u$ lên phương $\vec v$ là $\left(\frac12,0,\frac12\right)$.`, a: true, e: R`$\frac{1}{2}(1,0,1)$.` },
      { s: R`$\vec u$ và $\vec v$ cùng phương.`, a: false, e: R`Tọa độ không tỉ lệ ($\vec u\times\vec v=(1,-1,-1)\ne\vec O$).` } ] },
    { id: "tf5", t: "d4", stem: R`Tính chất của tích hữu hướng:`, items: [
      { s: R`$\vec u\times\vec v$ vuông góc với $\vec u$.`, a: true, e: R`Theo định nghĩa (mục 3.6).` },
      { s: R`$\vec u\times\vec v=\vec v\times\vec u$.`, a: false, e: R`$\vec v\times\vec u=-\vec u\times\vec v$.` },
      { s: R`$\|\vec u\times\vec v\|$ bằng diện tích hình bình hành tạo bởi $\vec u,\vec v$.`, a: true, e: R`$\|\vec u\|\|\vec v\||\sin\varphi|$ = đáy × chiều cao.` },
      { s: R`$\vec e_1\times\vec e_3=\vec e_2$.`, a: false, e: R`Giáo trình: $\vec e_1\times\vec e_3=-\vec e_2$.` } ] },
    { id: "tf6", t: "d4", stem: R`Cho $\vec u=(1,2,0)$, $\vec v=(0,1,3)$.`, items: [
      { s: R`$\vec u\times\vec v=(6,-3,1)$.`, a: true, e: R`$(2\cdot3-0,\ 0-1\cdot3,\ 1\cdot1-0)=(6,-3,1)$.` },
      { s: R`Tam giác $OAB$ với $\overrightarrow{OA}=\vec u$, $\overrightarrow{OB}=\vec v$ có diện tích $\frac{\sqrt{46}}2$.`, a: true, e: R`$\frac12\sqrt{36+9+1}=\frac{\sqrt{46}}2$.` },
      { s: R`$\vec v\times\vec u=(6,-3,1)$.`, a: false, e: R`$\vec v\times\vec u=(-6,3,-1)$.` },
      { s: R`$\langle\vec u\times\vec v,\vec u\rangle=0$.`, a: true, e: R`$6-6+0=0$.` } ] },
    { id: "tf7", t: "d5", stem: R`Về tích hỗn hợp $(\vec u,\vec v,\vec w)$:`, items: [
      { s: R`$(\vec u,\vec v,\vec w)=\langle\vec u\times\vec v,\vec w\rangle$.`, a: true, e: R`Định nghĩa 3.7.` },
      { s: R`$|(\vec u,\vec v,\vec w)|$ bằng thể tích hình hộp tạo bởi ba vector.`, a: true, e: R`Diện tích đáy $\|\vec u\times\vec v\|$ × chiều cao $\|\vec w\||\cos(\vec u\times\vec v,\vec w)|$.` },
      { s: R`Nếu $(\vec u,\vec v,\vec w)>0$ thì hệ $(\vec u,\vec v,\vec w)$ là hệ nghịch.`, a: false, e: R`$>0$: hệ <b>thuận</b>.` },
      { s: R`$(\vec u,\vec u,\vec w)=0$ với mọi $\vec u,\vec w$.`, a: true, e: R`$\vec u\times\vec u=\vec O$.` } ] },
    { id: "tf8", t: "d6", stem: R`Mặt phẳng $P$ đi qua $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$.`, items: [
      { s: R`$P: x+y+z-1=0$.`, a: true, e: R`Phương trình đoạn chắn với $a=b=c=1$.` },
      { s: R`$(1,1,1)$ là một vector pháp của $P$.`, a: true, e: R`Hệ số $(A,B,C)$.` },
      { s: R`Điểm $(1,1,1)$ thuộc $P$.`, a: false, e: R`$1+1+1-1=2\neq0$.` },
      { s: R`Khoảng cách từ $O$ đến $P$ bằng $1$.`, a: false, e: R`$\frac{|-1|}{\sqrt3}=\frac1{\sqrt3}$.` } ] },
    { id: "tf9", t: "d7", stem: R`Cho đường thẳng $\Delta:\ \dfrac{x-1}{2}=\dfrac{y+1}{-1}=\dfrac{z}{3}$.`, items: [
      { s: R`$\Delta$ đi qua $M(1,-1,0)$.`, a: true, e: R`Các tử số bằng $0$.` },
      { s: R`$\vec v=(2,-1,3)$ là vector chỉ phương của $\Delta$.`, a: true, e: R`Các mẫu số.` },
      { s: R`$\Delta$ đi qua $(3,0,3)$.`, a: false, e: R`$t=1$ cho $(3,-2,3)$, không phải $(3,0,3)$.` },
      { s: R`$\Delta$ song song với mặt phẳng $x+2y-5=0$.`, a: true, e: R`$\langle\vec v,(1,2,0)\rangle=0$ và $M$: $1-2-5\neq0$.` } ] },
    { id: "tf10", t: "d8", stem: R`Cho $D: x=1+t,\ y=2t,\ z=-1+t$ và $D': x=2+2s,\ y=1+4s,\ z=2s$.`, items: [
      { s: R`Hai vector chỉ phương cùng phương.`, a: true, e: R`$(2,4,2)=2(1,2,1)$.` },
      { s: R`$D$ trùng $D'$.`, a: false, e: R`$(1,0,-1)\in D$; thay vào $D'$: $x=1\Rightarrow s=-\frac12\Rightarrow y=-1\neq0$.` },
      { s: R`$D\parallel D'$.`, a: true, e: R`Cùng phương, không trùng.` },
      { s: R`$D$ và $D'$ chéo nhau.`, a: false, e: R`Hai đường song song thì đồng phẳng.` } ] },
    { id: "tf11", t: "d9", stem: R`Cho $P_1: x+y+z-3=0$, $P_2: x-y+z-1=0$.`, items: [
      { s: R`$P_1$ và $P_2$ cắt nhau.`, a: true, e: R`$\vec n_1\times\vec n_2=(2,0,-2)\neq\vec O$.` },
      { s: R`Giao tuyến có vector chỉ phương $(1,0,-1)$.`, a: true, e: R`$(2,0,-2)=2(1,0,-1)$.` },
      { s: R`Điểm $(1,1,1)$ thuộc giao tuyến.`, a: true, e: R`Thỏa cả hai phương trình.` },
      { s: R`$P_1\perp P_2$.`, a: false, e: R`$\langle\vec n_1,\vec n_2\rangle=1-1+1=1\neq0$.` } ] },
    { id: "tf12", t: "d10", stem: R`Về góc giữa đường thẳng và mặt phẳng:`, items: [
      { s: R`Góc giữa hai mặt phẳng luôn thuộc $[0^\circ,90^\circ]$.`, a: true, e: R`Vì công thức dùng $|\cos|$.` },
      { s: R`$\cos(P_1,P_2)=\cos(\vec n_1,\vec n_2)$ (không cần trị tuyệt đối).`, a: false, e: R`Phải là $|\cos(\vec n_1,\vec n_2)|$; nếu không có thể ra số âm.` },
      { s: R`$\sin(\Delta,P)=|\cos(\vec v,\vec n)|$.`, a: true, e: R`Bài toán 3.` },
      { s: R`Góc giữa $x+y+z=3$ và $2x+y-z=4$ có cosin bằng $\frac{\sqrt2}3$.`, a: true, e: R`$\frac{2}{\sqrt3\sqrt6}=\frac{\sqrt2}3$.` } ] },
    { id: "tf13", t: "d11", stem: R`Cho $A(1,2,3)$ và $P: 2x+2y+z-4=0$.`, items: [
      { s: R`$d(A,P)=\frac53$.`, a: true, e: R`$\frac{|2+4+3-4|}{3}=\frac53$.` },
      { s: R`Hình chiếu của $A$ lên $P$ là $H\left(-\frac19,\frac89,\frac{22}9\right)$.`, a: true, e: R`$H=A-\frac59(2,2,1)$.` },
      { s: R`$d(O,P)=4$.`, a: false, e: R`$\frac{|-4|}{3}=\frac43$.` },
      { s: R`$2x+2y+z-1=0$ là một mặt phẳng song song với $P$ và cách $P$ một khoảng bằng $1$.`, a: true, e: R`$\frac{|-1-(-4)|}{3}=1$.` } ] },
    { id: "tf14", t: "d12", stem: R`Đường thẳng $D$ qua $M_0(1,0,0)$, chỉ phương $\vec v=(0,1,0)$; điểm $M(1,5,3)$.`, items: [
      { s: R`$d(M,D)=3$.`, a: true, e: R`$\overrightarrow{M_0M}\times\vec v=(-3,0,0)$, $\|\vec v\|=1$.` },
      { s: R`$d(M,D)=\|\overrightarrow{M_0M}\|=\sqrt{34}$.`, a: false, e: R`$M_0$ không phải hình chiếu của $M$ lên $D$.` },
      { s: R`$d(M,D)=\dfrac{\|\overrightarrow{M_0M}\times\vec v\|}{\|\vec v\|}$.`, a: true, e: R`Bài toán 5.` },
      { s: R`Với hai đường thẳng song song, $d=\dfrac{|(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})|}{\|\vec v_1\times\vec v_2\|}$ vẫn dùng được.`, a: false, e: R`Khi song song, $\vec v_1\times\vec v_2=\vec O$: mẫu bằng $0$.` } ] },
    { id: "tf15", t: "d12", stem: R`$D$ qua $A(1,2,-1)$, chỉ phương $\vec u=(2,-1,3)$; $D'$ qua $A'(-1,0,3)$, chỉ phương $\vec v=(1,-1,-1)$ (Bài 17).`, items: [
      { s: R`$\vec u\times\vec v=(4,5,-1)$.`, a: true, e: R`Che cột: $(1+3,\ 3+2,\ -2+1)$.` },
      { s: R`$D$ và $D'$ cắt nhau.`, a: false, e: R`$(\vec u,\vec v,\overrightarrow{AA'})=-22\neq0$ ⇒ chéo nhau.` },
      { s: R`$d(D,D')=\frac{22}{\sqrt{42}}$.`, a: true, e: R`$\frac{|-22|}{\sqrt{16+25+1}}$.` },
      { s: R`$D\perp D'$.`, a: true, e: R`$\langle\vec u,\vec v\rangle=2+1-3=0$.` } ] }
  ];

  /* ---------------- TRẢ LỜI NGẮN ---------------- */
  C.short = [
    { id: "s1", t: "d2", q: R`Tính độ dài vector $\vec u=(2,-3,6)$.`, ans: 7, e: R`$\sqrt{4+9+36}=7$.` },
    { id: "s2", t: "d2", q: R`Tính khoảng cách giữa $A(1,-2,3)$ và $B(4,2,3)$.`, ans: 5, e: R`$\sqrt{9+16+0}=5$.` },
    { id: "s3", t: "d3", q: R`Tính $\langle\vec u,\vec v\rangle$ với $\vec u=(3,-1,2)$, $\vec v=(2,4,-1)$.`, ans: 0, e: R`$6-4-2=0$ (hai vector vuông góc).` },
    { id: "s4", t: "d3", q: R`Tìm $m$ để $(1,m,2)\perp(3,-1,m)$.`, ans: -3, e: R`$3-m+2m=0$ ⇒ $m=-3$.` },
    { id: "s5", t: "d3", q: R`Góc giữa $(1,1,0)$ và $(0,1,1)$ bằng bao nhiêu độ?`, ans: 60, e: R`$\cos=\frac12$.` },
    { id: "s6", t: "d4", q: R`Tính diện tích tam giác $A(1,0,0)$, $B(0,2,0)$, $C(0,0,2)$ (làm tròn đến hàng phần trăm).`, ans: 2.45, tol: 0.006, e: R`$\frac12\|(4,2,2)\|=\sqrt6\approx2{,}45$.` },
    { id: "s7", t: "d4", q: R`Cho $\vec u=(2,1,3)$, $\vec v=(1,-1,4)$. Tìm thành phần thứ ba của $\vec u\times\vec v$.`, ans: -3, e: R`$u_1v_2-u_2v_1=-2-1=-3$.` },
    { id: "s8", t: "d5", q: R`Tính $(\vec u,\vec v,\vec w)$ với $\vec u=(1,2,3)$, $\vec v=(0,1,4)$, $\vec w=(5,6,0)$.`, ans: 1, e: R`$1(0-24)-2(0-20)+3(0-5)=1$.` },
    { id: "s9", t: "d5", q: R`Thể tích tứ diện $A(0,0,0)$, $B(1,2,0)$, $C(0,1,3)$, $D(2,0,1)$ (làm tròn đến hàng phần trăm).`, ans: 2.17, tol: 0.006, e: R`$\frac16\cdot13=\frac{13}6\approx2{,}17$.` },
    { id: "s10", t: "d5", q: R`Tìm $m$ để bốn điểm $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$, $D(m,1,1)$ đồng phẳng.`, ans: -1, e: R`$D$ thuộc mặt $x+y+z=1$ ⇒ $m+2=1$.` },
    { id: "s11", t: "d6", q: R`Mặt phẳng qua $M_0(3,-1,4)$ với chỉ phương $(1,3,-1)$, $(-1,2,2)$ có dạng $8x-y+5z+D=0$. Tìm $D$.`, ans: -45, e: R`$24+1+20+D=0$.` },
    { id: "s12", t: "d6", q: R`Mặt phẳng qua $A(4,-1,3)$, $B(3,2,1)$, $C(-1,3,2)$ có dạng $5x+9y+11z+D=0$. Tìm $D$.`, ans: -44, e: R`$20-9+33+D=0$.` },
    { id: "s13", t: "d8", q: R`Tìm $a$ để $D: x=2z-3,\ y=az+1$ song song với $P: x+2y-4z+5=0$ (Bài 5).`, ans: 1, e: R`$2+2a-4=0$.` },
    { id: "s14", t: "d8", q: R`Với $D: x=2z+1,\ y=az-2$ và $D': x=bz-3,\ y=4z+1$ song song (Bài 4), tính $a+b$.`, ans: 6, e: R`$a=4$, $b=2$.` },
    { id: "s15", t: "d11", q: R`Khoảng cách từ $A(3,-1,2)$ đến $P: 2x+6y-z=7$ (làm tròn đến hàng phần trăm).`, ans: 1.41, tol: 0.006, e: R`$\frac9{\sqrt{41}}\approx1{,}41$.` },
    { id: "s16", t: "d11", q: R`Khoảng cách từ $M(1,1,1)$ đến $x+2y+2z+4=0$.`, ans: 3, e: R`$\frac{|1+2+2+4|}{3}=3$.` },
    { id: "s17", t: "d12", q: R`Khoảng cách từ $A(4,-3,2)$ đến đường thẳng qua $(1,0,-1)$, chỉ phương $(2,-1,3)$ (làm tròn đến hàng phần trăm).`, ans: 1.96, tol: 0.006, e: R`$\frac{3\sqrt{21}}7\approx1{,}96$.` },
    { id: "s18", t: "d12", q: R`Khoảng cách giữa hai đường thẳng ở Bài 17 (làm tròn đến hàng phần trăm).`, ans: 3.39, tol: 0.006, e: R`$\frac{22}{\sqrt{42}}\approx3{,}39$.` },
    { id: "s19", t: "d10", q: R`Góc giữa hai mặt phẳng $x+y+z=3$ và $2x+y-z=4$ bằng bao nhiêu độ (làm tròn đến hàng phần chục)?`, ans: 61.9, tol: 0.06, e: R`$\arccos\frac{\sqrt2}3\approx61{,}87^\circ$.` },
    { id: "s20", t: "d13", q: R`Độ dài đoạn vuông góc chung của hai đường thẳng ở Bài 18 (làm tròn đến hàng phần trăm).`, ans: 1.34, tol: 0.006, e: R`$\frac{3\sqrt5}5\approx1{,}34$.` },
    { id: "s21", t: "d9", q: R`Giao của ba mặt phẳng ở Bài 7 là một đường thẳng đi qua điểm $(0,y_0,-1)$. Tìm $y_0$.`, ans: 1, e: R`Cho $x=0$: $-2y+z=-3$, $y-z=2$ ⇒ $y=1$, $z=-1$.` },
    { id: "s22", t: "d7", q: R`Điểm thuộc đường $D: 2x-y+3z-1=0,\ x+y-4z-6=0$ có $z=-1$ thì có hoành độ $x$ bằng bao nhiêu?`, ans: 2, e: R`$2x-y=4$, $x+y=2$ ⇒ $x=2$.` },
    { id: "s23", t: "d14", q: R`Ở Bài 10, các đường $\Delta$ thỏa mãn nằm trong các mặt phẳng $z=h$. Tính tổng các giá trị $h$.`, ans: -1, e: R`$(h+2)(h-1)=0$ ⇒ $h=1$ hoặc $h=-2$.` },
    { id: "s24", t: "d5", q: R`Thể tích hình hộp tạo bởi $(1,1,0)$, $(0,1,1)$, $(1,0,1)$.`, ans: 2, e: R`Định thức bằng $2$.` }
  ];

  /* ---------------- TỰ LUẬN ---------------- */
  // e1..e19: bài tập giáo trình (phần I, trang 82–84); lt1..lt3: bài tập trong phần lý thuyết; x1..x8: bổ sung
  C.essay = [
    { id: "e1", src: "Bài 1 — Giáo trình", t: "d6", q: R`Lập phương trình mặt phẳng:<br>a) Qua $M_0(3,-1,4)$ và có các vector chỉ phương $\vec u=(1,3,-1)$, $\vec v=(-1,2,2)$.<br>b) Qua $A(4,-1,3)$, $B(3,2,1)$, $C(-1,3,2)$.<br>c) Qua $A(a,0,0)$, $B(0,b,0)$, $C(0,0,c)$.`,
      hints: [R`Vector pháp $\vec n=\vec u\times\vec v$.`, R`b) Dùng $\overrightarrow{AB}\times\overrightarrow{AC}$.`, R`c) Tính $\overrightarrow{AB}\times\overrightarrow{AC}=(bc,ca,ab)$ rồi chia cho $abc$.`] },
    { id: "e2", src: "Bài 2 — Giáo trình", t: "d7", q: R`Lập phương trình đường thẳng qua $M_0(2,-1,3)$ và có vector chỉ phương $\vec v=(1,3,-2)$.`,
      hints: [R`Phương trình tham số $M_0+t\vec v$.`, R`Khử $t$ được phương trình chính tắc.`] },
    { id: "e3", src: "Bài 3 — Giáo trình", t: "d7", q: R`Tìm một điểm $M_0$ và một vector chỉ phương $\vec v$ của đường thẳng $D:\ \begin{cases}2x-y+3z-1=0\\x+y-4z-6=0\end{cases}$`,
      hints: [R`$\vec v=\vec n_1\times\vec n_2$.`, R`Cho một ẩn giá trị cụ thể (ví dụ $z=-1$ hoặc $z=0$) rồi giải.`] },
    { id: "e4", src: "Bài 4 — Giáo trình", t: "d8", q: R`Định điều kiện cho $a,b\in\mathbb R$ để hai đường thẳng sau song song: $\ D:\begin{cases}x=2z+1\\y=az-2\end{cases}$ và $D':\begin{cases}x=bz-3\\y=4z+1\end{cases}$`,
      hints: [R`Đặt $z=t$: $\vec v=(2,a,1)$, $\vec v'=(b,4,1)$.`, R`Song song: chỉ phương tỉ lệ và hai đường không trùng.`] },
    { id: "e5", src: "Bài 5 — Giáo trình", t: "d8", q: R`Định điều kiện cho $a\in\mathbb R$ để đường thẳng và mặt phẳng sau song song: $\ D:\begin{cases}x=2z-3\\y=az+1\end{cases}$ và $P: x+2y-4z+5=0$.`,
      hints: [R`$\langle\vec v,\vec n\rangle=0$.`, R`Kiểm tra một điểm của $D$ không thuộc $P$.`] },
    { id: "e6", src: "Bài 6 — Giáo trình", t: "d8", q: R`Định điều kiện cho $a\in\mathbb R$ để hai đường thẳng sau đồng phẳng: $\ D:\begin{cases}x=az-1\\y=2z+3\end{cases}$ và $D':\begin{cases}x=bz-2\\y=3z-1\end{cases}$`,
      hints: [R`Đồng phẳng ⇔ $(\vec v,\vec v',\overrightarrow{M M'})=0$.`, R`$M(-1,3,0)$, $M'(-2,-1,0)$.`] },
    { id: "e7", src: "Bài 7 — Giáo trình", t: "d9", q: R`Xác định giao của 3 mặt phẳng: $\ P_1: x-2y+z+3=0$, $P_2: 2x+y-z-2=0$, $P_3: 4x-3y+z+4=0$.`,
      hints: [R`Giải hệ 3 phương trình bằng khử ẩn.`, R`Chú ý: có thể không có nghiệm duy nhất.`] },
    { id: "e8", src: "Bài 8 — Giáo trình", t: "d9", q: R`Cho các mặt phẳng $P$ qua $A(1,-1,0)$ có vector chỉ phương $\vec u=(2,1,-1)$ và $\vec v=(1,4,1)$; $P'$ qua $A'(1,2,1)$ có vector chỉ phương $\vec u'=(0,2,-1)$ và $\vec v'=(1,-1,3)$. Chứng minh $P,P'$ cắt nhau theo một đường thẳng $D$. Xác định một điểm và một vector chỉ phương của $D$.`,
      hints: [R`Tính $\vec n=\vec u\times\vec v$, $\vec n'=\vec u'\times\vec v'$ rồi viết phương trình hai mặt.`, R`Cắt nhau ⇔ $\vec n\times\vec n'\neq\vec O$; đó cũng là chỉ phương của $D$.`] },
    { id: "e9", src: "Bài 9 — Giáo trình", t: "d9", q: R`Cho $D:\begin{cases}x=z-1\\y=2z+1\end{cases}$ và $D':\begin{cases}y=3x\\z=1\end{cases}$. Chứng minh tồn tại duy nhất cặp mặt phẳng $(P,P')$ sao cho $D\subset P$, $D'\subset P'$, $P\parallel P'$. Lập phương trình cặp mặt phẳng đó.`,
      hints: [R`$P\parallel P'$ và chứa $D,D'$ ⇒ vector pháp vuông góc với cả $\vec v,\vec v'$.`, R`$\vec n=\vec v\times\vec v'$; cần $D,D'$ chéo nhau để $P\neq P'$.`] },
    { id: "e10", src: "Bài 10 — Giáo trình", t: "d14", q: R`Cho $D:\begin{cases}y=x+2\\z=x\end{cases}$ và $D':\begin{cases}y=2x+1\\z=2x-1\end{cases}$. Tìm tất cả các đường thẳng $\Delta$ song song với $xOy$ và cắt $D$, $D'$, $Oz$.`,
      hints: [R`$\Delta\parallel xOy$ ⇒ $\Delta$ nằm trong một mặt $z=h$.`, R`Tìm giao điểm của mặt $z=h$ với $D,D',Oz$; ba điểm phải thẳng hàng.`] },
    { id: "e11", src: "Bài 11 — Giáo trình", t: "d14", q: R`Xác định mọi đường thẳng cắt các đường thẳng $\ D_1:\begin{cases}z=-1\\y=2x+1\end{cases}$, $D_2:\begin{cases}z=0\\y=-x+3\end{cases}$, $D_3:\begin{cases}z=2\\y=x+2\end{cases}$ và song song với mặt phẳng $P: x+y-z+2=0$.`,
      hints: [R`$A(a,2a+1,-1)\in D_1$, $B(b,3-b,0)\in D_2$, $C(c,c+2,2)\in D_3$.`, R`Điều kiện: $\langle\overrightarrow{AB},\vec n\rangle=0$ và $\overrightarrow{AC}=3\overrightarrow{AB}$ (so thành phần $z$).`] },
    { id: "e12", src: "Bài 12 — Giáo trình", t: "d8", q: R`Tìm điều kiện đại số tương đương điều kiện hình học:<br>a) Các điểm trong mặt phẳng $M_i(x_i,y_i)$, $i=1,2,3$, cùng nằm trên một đường thẳng.<br>b) Các đường thẳng trong mặt phẳng $A_ix+B_iy+C_i=0$, $i=1,2,3$, đồng qui.<br>c) Các đường thẳng trong mặt phẳng $A_ix+B_iy+C_i=0$, $i=1,2,3$, tạo nên một tam giác.<br>d) Các điểm trong không gian $M_i(x_i,y_i,z_i)$, $i=1,2,3$, cùng nằm trên một mặt phẳng.<br>e) Các mặt phẳng trong không gian $A_ix+B_iy+C_iz+D_i=0$, $i=1,2,3$, đồng qui.`,
      hints: [R`Dùng định thức cấp 3 (tích hỗn hợp) và định thức cấp 2 (tích hữu hướng trong mặt phẳng).`, R`a) $\overrightarrow{M_1M_2}\parallel\overrightarrow{M_1M_3}$; d) xem lưu ý về đề.`, R`b), e) Xét nghiệm của hệ phương trình tương ứng.`] },
    { id: "e13", src: "Bài 13 — Giáo trình", t: "d11", q: R`Tìm khoảng cách từ $A$ đến mặt phẳng $P$:<br>a) $A(3,-1,2)$, $P: 2x+6y-z=7$.<br>b) $A(3,-1,2)$, $P$ qua $(-2,1,0)$ và chỉ phương bởi $\vec u=(1,-6,2)$, $\vec v=(3,-1,1)$.`,
      hints: [R`Công thức Bài toán 4.`, R`b) Lập phương trình $P$ trước: $\vec n=\vec u\times\vec v$.`] },
    { id: "e14", src: "Bài 14 — Giáo trình", t: "d10", q: R`Tính các góc:<br>a) Của các mặt phẳng $P: x+y+z=3$, $P': 2x+y-z=4$.<br>b) Của các đường thẳng $D:\begin{cases}x-2y+z=4\\2x+y-z=0\end{cases}$, $D':\begin{cases}x+y+z=0\\2x+3y-z=0\end{cases}$.<br>c) Của đường thẳng và mặt phẳng $D:\begin{cases}x+2y+z=0\\2x-y+zy=1\end{cases}$, $P: x+2z=3$.`,
      hints: [R`Chỉ phương của đường giao tuyến: $\vec n_1\times\vec n_2$.`, R`Mặt–mặt, đường–đường dùng $|\cos|$; đường–mặt dùng $\sin$.`, R`c) Xem lưu ý về đề in “$zy$”.`] },
    { id: "e15", src: "Bài 15 — Giáo trình", t: "d11", q: R`Lập phương trình mặt phân giác của: $\ P: 7x-4y+4z-8=0$, $P': 4x+8y+z-11=0$.`,
      hints: [R`Điểm cách đều hai mặt: $\frac{|7x-4y+4z-8|}{9}=\frac{|4x+8y+z-11|}{9}$.`, R`Bỏ trị tuyệt đối với hai dấu $\pm$.`] },
    { id: "e16", src: "Bài 16 — Giáo trình", t: "d12", q: R`Tính khoảng cách từ $A(4,-3,2)$ đến đường thẳng $D$ qua $(1,0,-1)$ và có vector chỉ phương $\vec v=(2,-1,3)$.`,
      hints: [R`Công thức Bài toán 5: $\frac{\|\overrightarrow{M_0A}\times\vec v\|}{\|\vec v\|}$.`] },
    { id: "e17", src: "Bài 17 — Giáo trình", t: "d12", q: R`Tính khoảng cách giữa hai đường thẳng: $D$ qua $A(1,2,-1)$ và có vector chỉ phương $\vec u=(2,-1,3)$; $D'$ qua $A'(-1,0,3)$ và có vector chỉ phương $\vec v=(1,-1,-1)$.`,
      hints: [R`Tính $\vec u\times\vec v$ và $(\vec u,\vec v,\overrightarrow{AA'})$.`, R`Công thức Bài toán 6.`] },
    { id: "e18", src: "Bài 18 — Giáo trình", t: "d13", q: R`Lập phương trình đường vuông góc chung của các đường thẳng: $D$ qua $A(2,3,-1)$ và có vector chỉ phương $\vec u=(-1,6,2)$; $D'$ qua $A'(1,1,-2)$ và có vector chỉ phương $\vec v=(2,1,-4)$.`,
      hints: [R`$A_1=A+s\vec u$, $A_2=A'+t\vec v$.`, R`Giải $\langle\overrightarrow{A_1A_2},\vec u\rangle=\langle\overrightarrow{A_1A_2},\vec v\rangle=0$.`, R`Hoặc giao hai mặt phẳng chứa $\vec u\times\vec v$.`] },
    { id: "e19", src: "Bài 19 — Giáo trình", t: "d14", q: R`Cho $a,m\in\mathbb R_+$, $D_1:\begin{cases}y=mx\\z=a\end{cases}$ và $D_2:\begin{cases}y=-mx\\z=-a\end{cases}$. Xác định các đường thẳng cắt $D_1$, $D_2$ dưới cùng một góc.`,
      hints: [R`$P_1(s,ms,a)\in D_1$, $P_2(t,-mt,-a)\in D_2$, $\vec w=\overrightarrow{P_1P_2}$.`, R`Cùng góc ⇔ $|\langle\vec w,\vec v_1\rangle|=|\langle\vec w,\vec v_2\rangle|$ vì $\|\vec v_1\|=\|\vec v_2\|$.`, R`Dẫn tới $(s-t)(s+t)=0$.`] },
    { id: "lt1", src: "Bài tập trong lý thuyết (mục 3.5)", t: "d3", q: R`Chứng minh hình chiếu vuông góc của $\vec u$ lên phương $\vec v$ ($\vec v\neq\vec O$) là $\dfrac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\vec v$.`,
      hints: [R`Hình chiếu có dạng $k\vec v$ và $\vec u-k\vec v\perp\vec v$.`, R`Lấy tích vô hướng với $\vec v$ để tìm $k$.`] },
    { id: "lt2", src: "Ví dụ trong lý thuyết (mục 3.6)", t: "d4", q: R`Dùng công thức tọa độ, kiểm tra $\vec e_1\times\vec e_1=\vec O$, $\vec e_1\times\vec e_2=\vec e_3$, $\vec e_1\times\vec e_3=-\vec e_2$, rồi suy ra $\vec e_2\times\vec e_3$, $\vec e_3\times\vec e_1$.`,
      hints: [R`$\vec e_1=(1,0,0)$, $\vec e_2=(0,1,0)$, $\vec e_3=(0,0,1)$.`, R`Che cột, nhớ đổi dấu thành phần giữa.`] },
    { id: "lt3", src: "Bài tập trong lý thuyết (mục 3.6)", t: "d4", q: R`Chứng minh đẳng thức (dùng trong mục 3.6): $\ \|\vec u\times\vec v\|=\sqrt{\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2}$, và suy ra $\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\||\sin(\widehat{\vec u,\vec v})|$.`,
      hints: [R`Khai triển $(u_2v_3-u_3v_2)^2+(u_3v_1-u_1v_3)^2+(u_1v_2-u_2v_1)^2$.`, R`So với $(u_1^2+u_2^2+u_3^2)(v_1^2+v_2^2+v_3^2)-(u_1v_1+u_2v_2+u_3v_3)^2$.`] },
    { id: "x1", src: "Bổ sung", t: "d4", q: R`Cho $A(1,0,1)$, $B(2,1,3)$, $C(0,2,1)$. Tính diện tích tam giác $ABC$ và độ dài đường cao kẻ từ $A$.`,
      hints: [R`$S=\frac12\|\overrightarrow{AB}\times\overrightarrow{AC}\|$.`, R`$h_A=\frac{2S}{BC}$.`] },
    { id: "x2", src: "Bổ sung", t: "d11", q: R`Tìm hình chiếu $H$ của $M(1,2,3)$ lên mặt phẳng $P: 2x-y+2z-12=0$ và điểm $M'$ đối xứng với $M$ qua $P$. Tính $d(M,P)$.`,
      hints: [R`$H=M+t\vec n$, thay vào $P$ tìm $t$.`, R`$H$ là trung điểm $MM'$.`] },
    { id: "x3", src: "Bổ sung", t: "d7", q: R`Tìm giao điểm của đường thẳng $\Delta: x=1+t,\ y=2-t,\ z=3t$ với mặt phẳng $P: x+y+z-6=0$.`,
      hints: [R`Thay $x,y,z$ theo $t$ vào phương trình $P$.`] },
    { id: "x4", src: "Bổ sung", t: "d5", q: R`a) Chứng minh bốn điểm $A(1,0,2)$, $B(2,1,3)$, $C(0,1,1)$, $D(3,2,4)$ đồng phẳng và viết phương trình mặt phẳng chứa chúng.<br>b) Với $E(2,3,1)$, tính thể tích tứ diện $ABCE$.`,
      hints: [R`Xét $(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})$.`, R`$V=\frac16|(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AE})|$.`] },
    { id: "x5", src: "Bổ sung", t: "d12", q: R`Tìm hình chiếu $H$ của $M(2,3,1)$ lên đường thẳng $\Delta$ qua $(1,0,0)$, chỉ phương $\vec v=(1,1,1)$. Tính $d(M,\Delta)$ bằng hai cách.`,
      hints: [R`$H=M_0+t\vec v$ với $\overrightarrow{MH}\perp\vec v$.`, R`Cách 2: công thức Bài toán 5.`] },
    { id: "x6", src: "Bổ sung", t: "d12", q: R`Cho tứ diện $A(1,1,0)$, $B(0,1,1)$, $C(1,0,1)$, $D(0,0,0)$. a) Chứng minh $AB\perp CD$. b) Tính khoảng cách giữa hai đường thẳng $AB$ và $CD$. c) Tính thể tích tứ diện.`,
      hints: [R`a) Tích vô hướng $\overrightarrow{AB}\cdot\overrightarrow{CD}$.`, R`b) Công thức Bài toán 6 với $M_1=A$, $M_2=C$.`] },
    { id: "x7", src: "Bổ sung", t: "d6", q: R`Lập phương trình mặt phẳng chứa đường thẳng $D: x=1+t,\ y=2t,\ z=-1+t$ và song song với đường thẳng $D'$ có chỉ phương $\vec v'=(2,-1,1)$.`,
      hints: [R`Mặt phẳng có hai chỉ phương $\vec v=(1,2,1)$ và $\vec v'$.`, R`Đi qua một điểm của $D$.`] },
    { id: "x8", src: "Bổ sung", t: "d7", q: R`Lập phương trình đường thẳng đi qua $M(1,1,1)$, vuông góc và cắt đường thẳng $D: x=t,\ y=1+t,\ z=2t$.`,
      hints: [R`Tìm hình chiếu $H$ của $M$ lên $D$.`, R`Đường cần tìm là $MH$.`] }
  ];
})();
