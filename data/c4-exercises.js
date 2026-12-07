/* =========================================================
   CHƯƠNG 4 — NGÂN HÀNG BÀI TẬP
   mcq: trắc nghiệm 4 lựa chọn · tf: đúng/sai (4 ý) · short: trả lời ngắn · essay: tự luận
   Đáp án đã được kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[4];

  /* ---------------- TRẮC NGHIỆM ---------------- */
  C.mcq = [
    { id: "m1", t: "d1", q: R`(Bài 1) Ánh xạ nào dưới đây là ánh xạ tuyến tính?`, o: [R`$f:\mathbb R^n\to\mathbb R^n$, $f(x)=x+a$ với $a\neq O$`, R`$f:\mathbb R^2\to\mathbb R$, $f(x,y)=xy$`, R`$f:\mathbb R^2\to\mathbb R^2$, $f(x_1,x_2)=(x_2,x_1)$`, R`$g:\mathbb R^2\to\mathbb R$, $g(x,y)=\sin x$`], a: 2, e: R`Đổi chỗ hai tọa độ: mỗi tọa độ của ảnh là biểu thức bậc nhất thuần nhất ⇒ tuyến tính. Tịnh tiến có $f(O)=a\neq O$; $xy$ và $\sin x$ không giữ phép nhân số.` },
    { id: "m2", t: "d1", q: R`Nếu $f:V\to V'$ là ánh xạ tuyến tính thì $f(O)$ bằng`, o: [R`vector $O$ của $V'$`, R`số $0$`, R`$f(e_1)$`, R`không xác định được`], a: 0, e: R`$f(O)=f(0\cdot O)=0\cdot f(O)=O$ (tính chất mục 1.1).` },
    { id: "m3", t: "d1", q: R`Vì sao $f:\mathbb R^2\to\mathbb R^2$, $f(x,y)=(x+1,\ y)$ <b>không</b> tuyến tính?`, o: [R`vì $f$ không đơn ánh`, R`vì $f(0,0)=(1,0)\neq(0,0)$`, R`vì $f$ không toàn ánh`, R`vì $f$ không liên tục`], a: 1, e: R`Mọi ánh xạ tuyến tính biến $O$ thành $O$; ở đây $f(O)=(1,0)$. ($f$ thực ra là song ánh, liên tục — nhưng đó không phải tiêu chí.)` },
    { id: "m4", t: "d1", q: R`Ánh xạ $\mathbb R^2\to\mathbb R$ nào <b>không</b> tuyến tính?`, o: [R`$2x-3y$`, R`$x$`, R`$0$`, R`$|x|$`], a: 3, e: R`$|-1\cdot(1,0)|$: $f(-1,0)=1$ nhưng $-f(1,0)=-1$ ⇒ vi phạm (L2).` },
    { id: "m5", t: "d1", q: R`Cho $\varphi:\mathbb R_n[X]\to\mathbb R$, $\varphi(P)=P(1)$. Khẳng định đúng là`, o: [R`$\varphi$ không tuyến tính vì $P(1)$ có thể bằng $0$`, R`$\varphi$ là một phiếm hàm tuyến tính`, R`$\varphi$ là đẳng cấu`, R`$\varphi$ chỉ tuyến tính khi $n=1$`], a: 1, e: R`$(\alpha P+\beta Q)(1)=\alpha P(1)+\beta Q(1)$ ⇒ tuyến tính, giá trị trong $\mathbb R$ ⇒ phiếm hàm tuyến tính (giống hàm Dirac, mục 3.1). Không đẳng cấu vì $\dim\mathbb R_n[X]=n+1>1$.` },
    { id: "m6", t: "d2", q: R`(Bài 12) Ma trận chuẩn của $f(x_1,x_2,x_3)=(x_1-x_2+2x_3,\ 2x_1+x_2+3x_3)$ là`, o: [R`$\begin{pmatrix}1&2\\-1&1\\2&3\end{pmatrix}$`, R`$\begin{pmatrix}1&-1&2\\2&1&3\end{pmatrix}$`, R`$\begin{pmatrix}1&-1&2\\2&1&3\\0&0&0\end{pmatrix}$`, R`$\begin{pmatrix}2&1&3\\1&-1&2\end{pmatrix}$`], a: 1, e: R`Dòng $i$ = hệ số của $x_1,x_2,x_3$ trong tọa độ thứ $i$; cột $j$ = $f(e_j)$: $f(e_1)=(1,2)$, $f(e_2)=(-1,1)$, $f(e_3)=(2,3)$.` },
    { id: "m7", t: "d2", q: R`Ma trận chuẩn của ánh xạ tuyến tính $f:K^n\to K^m$ có cỡ`, o: [R`$n\times m$`, R`$m\times n$`, R`$n\times n$`, R`$m\times m$`], a: 1, e: R`$f(x)=Ax$ với $x\in K^n$ (cột $n$ phần tử) và $Ax\in K^m$ ⇒ $A$ có $m$ dòng, $n$ cột.` },
    { id: "m8", t: "d3", q: R`Ma trận của phép quay góc $90^\circ$ quanh gốc tọa độ là`, o: [R`$\begin{pmatrix}0&1\\-1&0\end{pmatrix}$`, R`$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$`, R`$\begin{pmatrix}0&1\\1&0\end{pmatrix}$`, R`$\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$`], a: 1, e: R`$e_1=(1,0)\mapsto(0,1)$, $e_2=(0,1)\mapsto(-1,0)$; xếp thành cột. Phương án A là quay $-90^\circ$.` },
    { id: "m9", t: "d3", q: R`(Bài 9c) Ma trận phép đối xứng qua phân giác $y=x$ là`, o: [R`$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$`, R`$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$`, R`$\begin{pmatrix}0&1\\1&0\end{pmatrix}$`, R`$\begin{pmatrix}-1&0\\0&1\end{pmatrix}$`], a: 2, e: R`Đối xứng qua $y=x$ đổi chỗ hai tọa độ: $e_1\leftrightarrow e_2$.` },
    { id: "m10", t: "d3", q: R`(Bài 9d) Ma trận phép đối xứng qua đường thẳng $y=\sqrt3x$ là`, o: [R`$\begin{pmatrix}\frac12&\frac{\sqrt3}2\\\frac{\sqrt3}2&-\frac12\end{pmatrix}$`, R`$\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\\frac{\sqrt3}2&\frac12\end{pmatrix}$`, R`$\begin{pmatrix}\frac12&-\frac{\sqrt3}2\\\frac{\sqrt3}2&\frac12\end{pmatrix}$`, R`$\begin{pmatrix}-\frac12&-\frac{\sqrt3}2\\-\frac{\sqrt3}2&\frac12\end{pmatrix}$`], a: 1, e: R`$\theta=60^\circ$, $\cos120^\circ=-\frac12$, $\sin120^\circ=\frac{\sqrt3}2$ ⇒ $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$. Phương án C là phép quay $60^\circ$.` },
    { id: "m11", t: "d3", q: R`(Bài 9b) Ma trận phép đối xứng qua trục $Oy$ là`, o: [R`$\begin{pmatrix}-1&0\\0&1\end{pmatrix}$`, R`$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$`, R`$\begin{pmatrix}0&1\\1&0\end{pmatrix}$`, R`$\begin{pmatrix}1&0\\0&0\end{pmatrix}$`], a: 0, e: R`$(x,y)\mapsto(-x,y)$: $e_1\mapsto-e_1$, $e_2\mapsto e_2$.` },
    { id: "m12", t: "d3", q: R`(Bài 1d) Phép vị tự tâm $O$ tỉ số $k$ trên $\mathbb R^n$ có ma trận chuẩn`, o: [R`$I_n+k$`, R`$kI_n$`, R`$k^nI_n$`, R`ma trận có mọi phần tử bằng $k$`], a: 1, e: R`$f(e_j)=ke_j$ ⇒ cột $j$ là $k$ ở vị trí $j$, các vị trí khác 0 ⇒ $kI_n$.` },
    { id: "m13", t: "d4", q: R`(Bài 7a) $f:\mathbb R^3\to\mathbb R$ tuyến tính, $f(1,0,1)=1$, $f(0,1,-2)=-1$, $f(-1,-1,0)=3$. Khi đó $f(a,b,c)$ bằng`, o: [R`$4a-7b-3c$`, R`$a-b+3c$`, R`$-4a+7b+3c$`, R`$4a+7b-3c$`], a: 0, e: R`$f(a,b,c)=pa+qb+rc$: $p+r=1$, $q-2r=-1$, $-p-q=3$ ⇒ $p=4$, $q=-7$, $r=-3$. Thử: $f(1,0,1)=4-3=1$ ✔.` },
    { id: "m14", t: "d4", q: R`(Bài 7b) $T:\mathbb R^2\to\mathbb R^2$ tuyến tính, $T(1,1)=(-1,1)$, $T(2,3)=(1,2)$. Khi đó $T(x,y)$ bằng`, o: [R`$(x-2y,\ y)$`, R`$(-4x+3y,\ x)$`, R`$(4x-3y,\ -x)$`, R`$(-x+y,\ x+y)$`], a: 1, e: R`$(x,y)=(3x-2y)(1,1)+(y-x)(2,3)$ ⇒ $T(x,y)=(3x-2y)(-1,1)+(y-x)(1,2)=(-4x+3y,\ x)$. Thử $T(2,3)=(1,2)$ ✔.` },
    { id: "m15", t: "d4", q: R`(Ví dụ 2.1) $f(e_1)=(2,4)$, $f(e_2)=(3,-2)$. Giá trị $f(1,1)$ là`, o: [R`$(5,2)$`, R`$(6,-8)$`, R`$(2,4)$`, R`$(-1,6)$`], a: 0, e: R`$f(1,1)=f(e_1)+f(e_2)=(2+3,\ 4-2)$.` },
    { id: "m16", t: "d5", q: R`(Bài 11) $A=\begin{pmatrix}1&-2\\-3&6\end{pmatrix}$. Một cơ sở của $\operatorname{Ker}f$ là`, o: [R`$(1,-3)$`, R`$(2,1)$`, R`$(1,2)$`, R`$\operatorname{Ker}f=\{0\}$`], a: 1, e: R`$x_1-2x_2=0$ (dòng 2 bằng $-3$ lần dòng 1) ⇒ $x=(2t,t)$. $(1,-3)$ là cơ sở của $\operatorname{Im}f$.` },
    { id: "m17", t: "d5", q: R`(Bài 11) $A=\begin{pmatrix}1&2&3&-1\\3&5&8&-2\\1&1&2&0\end{pmatrix}$ của $f:\mathbb R^4\to\mathbb R^3$. Khẳng định đúng là`, o: [R`$\operatorname{rank}f=3$, $\dim\operatorname{Ker}f=1$`, R`$\operatorname{rank}f=2$, $\dim\operatorname{Ker}f=2$`, R`$\operatorname{rank}f=2$, $\dim\operatorname{Ker}f=1$`, R`$f$ là toàn ánh`], a: 1, e: R`Gauss: $\to\begin{pmatrix}1&0&1&1\\0&1&1&-1\\0&0&0&0\end{pmatrix}$ ⇒ hạng 2; $\dim\operatorname{Ker}=4-2=2$; không toàn ánh vì $2\lt3$.` },
    { id: "m18", t: "d5", q: R`Với $f=L_A$, $A\in Mat_K(m,n)$, thì $\operatorname{Im}f$ là`, o: [R`tập nghiệm của $Ax=0$`, R`không gian sinh bởi các dòng của $A$`, R`không gian sinh bởi các cột của $A$`, R`toàn bộ $K^m$`], a: 2, e: R`$Ax=x_1a_1+\cdots+x_na_n$ ⇒ $\operatorname{Im}L_A=L(a_1,\dots,a_n)$ (Nhận xét mục 1.3).` },
    { id: "m19", t: "d5", q: R`(Bài 12) $f(x_1,x_2,x_3)=(x_1-x_2+2x_3,\ 2x_1+x_2+3x_3)$. $\operatorname{Ker}f$ là`, o: [R`$L\big((-5,1,3)\big)$`, R`$L\big((5,1,3)\big)$`, R`$\{0\}$`, R`$L\big((1,-1,2),(2,1,3)\big)$`], a: 0, e: R`Cộng hai phương trình: $3x_1+5x_3=0$ ⇒ $x_1=-\frac53x_3$, $x_2=x_1+2x_3=\frac13x_3$; chọn $x_3=3$ ⇒ $(-5,1,3)$. Thử: $-5-1+6=0$, $-10+1+9=0$ ✔.` },
    { id: "m20", t: "d6", q: R`$f:\mathbb R^5\to\mathbb R^3$ tuyến tính và toàn ánh. Khi đó $\dim\operatorname{Ker}f$ bằng`, o: [R`$0$`, R`$2$`, R`$3$`, R`$5$`], a: 1, e: R`Toàn ánh ⇒ $\dim\operatorname{Im}f=3$; định lý số chiều: $\dim\operatorname{Ker}f=5-3=2$.` },
    { id: "m21", t: "d6", q: R`Cho $f:\mathbb R^3\to\mathbb R^4$ tuyến tính. Khẳng định <b>chắc chắn</b> đúng là`, o: [R`$f$ đơn ánh`, R`$f$ không thể toàn ánh`, R`$f$ toàn ánh`, R`$\operatorname{Ker}f=\{0\}$`], a: 1, e: R`$\dim\operatorname{Im}f\le\dim\mathbb R^3=3\lt4$ ⇒ không toàn ánh (Bài 17e). Đơn ánh thì chưa chắc (ví dụ ánh xạ không).` },
    { id: "m22", t: "d6", q: R`(Bài 14) $f:\mathbb R^n\to\mathbb R^n$ là đẳng cấu. Phát biểu <b>sai</b> là`, o: [R`$\operatorname{Ker}f=0$`, R`$\dim\operatorname{Im}f=n$`, R`$\dim\operatorname{Ker}f^{-1}=\dim\operatorname{Im}f$`, R`$f^{-1}$ cũng là đẳng cấu`], a: 2, e: R`$f^{-1}$ đơn ánh ⇒ $\dim\operatorname{Ker}f^{-1}=0$, còn $\dim\operatorname{Im}f=n\ge1$.` },
    { id: "m23", t: "d6", q: R`(Bài 17a) “Nếu $v_1,\dots,v_k$ ĐLTT thì $f(v_1),\dots,f(v_k)$ ĐLTT.” Phản ví dụ thích hợp là`, o: [R`$f=\mathrm{id}_V$`, R`$f$ là ánh xạ không, $v_1\neq O$`, R`$f$ là phép quay`, R`$f$ là đẳng cấu`], a: 1, e: R`$f=0$: $f(v_1)=O$, hệ chứa $O$ nên PTTT. Các ánh xạ khác đều đơn ánh nên giữ ĐLTT (Bài 17c).` },
    { id: "m24", t: "d7", q: R`(Bài 8a) $f(x,y,z)=(x,y+z)$, $\mathcal B=((0,1,1),(1,0,1),(1,1,0))$, $\mathcal B'=((1,1),(1,-1))$. $M_{\mathcal B}^{\mathcal B'}(f)$ là`, o: [R`$\begin{pmatrix}0&1&1\\2&1&1\end{pmatrix}$`, R`$\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$`, R`$\begin{pmatrix}1&-1\\1&0\\1&0\end{pmatrix}$`, R`$\begin{pmatrix}1&0&0\\0&1&1\end{pmatrix}$`], a: 1, e: R`$f(e_1)=(0,2)=f_1-f_2$, $f(e_2)=f(e_3)=(1,1)=f_1$. Phương án A chưa đổi sang tọa độ trong $\mathcal B'$; D là ma trận chuẩn.` },
    { id: "m25", t: "d7", q: R`(Bài 10) $f(x,y,z)=(x+y,\ x+y+z,\ z)$, $\mathcal B$ chính tắc, $\mathcal C=((1,1,0),(0,1,1),(1,0,1))$. $M_{\mathcal C}^{\mathcal B}(f)$ (nguồn $\mathcal C$, đích $\mathcal B$) là`, o: [R`$\begin{pmatrix}2&1&1\\2&2&2\\0&1&1\end{pmatrix}$`, R`$\begin{pmatrix}1&1&0\\0&0&1\\0&0&0\end{pmatrix}$`, R`$\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$`, R`$\begin{pmatrix}1&1&0\\1&1&1\\0&0&1\end{pmatrix}$`], a: 0, e: R`Cột $j$ = $f(c_j)$ viết theo cơ sở chính tắc: $f(1,1,0)=(2,2,0)$, $f(0,1,1)=(1,2,1)$, $f(1,0,1)=(1,2,1)$. B là $M_{\mathcal B}^{\mathcal C}$, C là $M_{\mathcal C}^{\mathcal C}$, D là $M_{\mathcal B}^{\mathcal B}$.` },
    { id: "m26", t: "d7", q: R`(Ví dụ 2.2d) $f(x_1,x_2,x_3)=(2x_1-x_2+2x_3,\ 3x_1-x_2-x_3)$, $e_3=(1,-1,1)$, $\mathcal B'=((1,1),(1,2))$. Cột thứ ba của $M_{\mathcal B}^{\mathcal B'}(f)$ là`, o: [R`$(3,2)$`, R`$(5,3)$`, R`$(7,-2)$`, R`$(-2,7)$`], a: 2, e: R`$f(e_3)=(5,3)=a(1,1)+b(1,2)$ ⇒ $b=-2$, $a=7$. (Giáo trình in nhầm $(3,2)$.)` },
    { id: "m27", t: "d7", q: R`$f:V\to V'$ với $\dim V=3$, $\dim V'=2$. Ma trận $M_{\mathcal B}^{\mathcal B'}(f)$ có cỡ`, o: [R`$3\times2$`, R`$2\times3$`, R`$3\times3$`, R`$2\times2$`], a: 1, e: R`Mỗi cột là tọa độ trong $\mathcal B'$ (2 số); có 3 cột ứng với 3 vector của $\mathcal B$.` },
    { id: "m28", t: "d8", q: R`(Bài 15) $f(P)=(X+2)P(X)$, $\mathbb R_3[X]\to\mathbb R_4[X]$. Ma trận trong các cơ sở chính tắc có cỡ và $\operatorname{Ker}f$ là`, o: [R`$4\times5$, $\operatorname{Ker}f=\{0\}$`, R`$5\times4$, $\operatorname{Ker}f=\{0\}$`, R`$5\times4$, $\operatorname{Ker}f$ = các hằng số`, R`$4\times4$, $\operatorname{Ker}f=\{0\}$`], a: 1, e: R`$\dim$ đích $5$, $\dim$ nguồn $4$ ⇒ $5\times4$. $(X+2)P=0\Rightarrow P=0$ ⇒ $\operatorname{Ker}f=\{0\}$.` },
    { id: "m29", t: "d8", q: R`(Bài 16) $f(P)=X^2P''-2P+XP$. Giá trị $f(X)$ là`, o: [R`$X^2-2$`, R`$X^2-2X$`, R`$X^3-2X$`, R`$-2X$`], a: 1, e: R`$P=X$: $P''=0$ ⇒ $f(X)=0-2X+X\cdot X=X^2-2X$. (Đáp án A ứng với ví dụ 2.2f, nơi có $-2P'$ thay cho $-2P$.)` },
    { id: "m30", t: "d8", q: R`Ma trận của $D(P)=P'$ trên $\mathbb R_2[X]$ trong cơ sở $(1,X,X^2)$ là`, o: [R`$\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$`, R`$\begin{pmatrix}0&0&0\\1&0&0\\0&2&0\end{pmatrix}$`, R`$\begin{pmatrix}1&0&0\\0&2&0\\0&0&0\end{pmatrix}$`, R`$\begin{pmatrix}0&1&2\\0&0&0\\0&0&0\end{pmatrix}$`], a: 0, e: R`$D(1)=0$, $D(X)=1$, $D(X^2)=2X$ ⇒ các cột $(0,0,0)$, $(1,0,0)$, $(0,2,0)$. B là chuyển vị (xếp nhầm thành dòng).` },
    { id: "m31", t: "d9", q: R`Cho $f:V\to V'$, $h:V'\to V''$ tuyến tính. Ma trận $M_{\mathcal B}^{\mathcal B''}(h\circ f)$ bằng`, o: [R`$M_{\mathcal B}^{\mathcal B'}(f)\,M_{\mathcal B'}^{\mathcal B''}(h)$`, R`$M_{\mathcal B'}^{\mathcal B''}(h)\,M_{\mathcal B}^{\mathcal B'}(f)$`, R`$M_{\mathcal B'}^{\mathcal B''}(h)+M_{\mathcal B}^{\mathcal B'}(f)$`, R`$\,{}^tM(f)\,{}^tM(h)$`], a: 1, e: R`Mệnh đề 2.3: ma trận của ánh xạ làm sau ($h$) đứng bên trái.` },
    { id: "m32", t: "d9", q: R`(Bài 6) $V=L(e^x,e^{2x},e^{3x})$, $D(f)=f'$. $D^{-1}(e^{3x})$ bằng`, o: [R`$3e^{3x}$`, R`$\frac13e^{3x}$`, R`$e^{3x}$`, R`$\frac13e^{x}$`], a: 1, e: R`$D\big(\frac13e^{3x}\big)=e^{3x}$ và $\frac13e^{3x}\in V$ ⇒ $D^{-1}(e^{3x})=\frac13e^{3x}$.` },
    { id: "m33", t: "d10", q: R`$f(x,y)=(x+y,\ -2x+4y)$, $\mathcal C=((1,1),(1,2))$. $M_{\mathcal C}^{\mathcal C}(f)$ là`, o: [R`$\begin{pmatrix}1&1\\-2&4\end{pmatrix}$`, R`$\begin{pmatrix}2&0\\0&3\end{pmatrix}$`, R`$\begin{pmatrix}3&0\\0&2\end{pmatrix}$`, R`$\begin{pmatrix}2&3\\2&6\end{pmatrix}$`], a: 1, e: R`$f(1,1)=(2,2)=2c_1$, $f(1,2)=(3,6)=3c_2$. D là $AP=M_{\mathcal C}^{\mathcal B}(f)$.` },
    { id: "m34", t: "d10", q: R`(Bài 10) Với $A=M_{\mathcal B}^{\mathcal B}(f)$ và $P$ có các cột là vector của $\mathcal C$, ma trận $M_{\mathcal C}^{\mathcal C}(f)$ bằng`, o: [R`$PAP^{-1}$`, R`$P^{-1}AP$`, R`$AP$`, R`$P^{-1}A$`], a: 1, e: R`$f=\mathrm{id}\circ f\circ\mathrm{id}$: $M_{\mathcal C}^{\mathcal C}(f)=M_{\mathcal B}^{\mathcal C}(\mathrm{id})M_{\mathcal B}^{\mathcal B}(f)M_{\mathcal C}^{\mathcal B}(\mathrm{id})=P^{-1}AP$.` },
    { id: "m35", t: "d11", q: R`Hệ $Ax=b$ có $\operatorname{rank}A=2$, $\operatorname{rank}(A\ b)=3$. Khi đó hệ`, o: [R`có nghiệm duy nhất`, R`vô số nghiệm`, R`vô nghiệm`, R`chưa kết luận được`], a: 2, e: R`Kronecker–Capelli: có nghiệm ⇔ hai hạng bằng nhau. Ở đây $2\neq3$.` },
    { id: "m36", t: "d11", q: R`Hệ $Ax=b$ với $5$ ẩn, $\operatorname{rank}A=\operatorname{rank}(A\ b)=3$. Tập nghiệm là`, o: [R`một điểm`, R`một phẳng 2 chiều`, R`một phẳng 3 chiều`, R`không gian con 2 chiều của $K^5$ (luôn chứa $O$)`], a: 1, e: R`$S_b=x_0+S_0$, $\dim S_0=5-3=2$. Nếu $b\neq0$ thì $S_b$ không chứa $O$ nên D sai nói chung.` },
    { id: "m37", t: "d12", q: R`$\dim L_{\mathbb R}(\mathbb R^3,\mathbb R^2)$ bằng`, o: [R`$5$`, R`$6$`, R`$9$`, R`$1$`], a: 1, e: R`$L_K(V,V')\cong Mat_K(2,3)$ (Định lý mục 2.3) ⇒ $2\cdot3=6$.` },
    { id: "m38", t: "d12", q: R`Cặp không gian vector thực nào <b>đẳng cấu</b> với nhau?`, o: [R`$\mathbb R_3[X]$ và $\mathbb R^3$`, R`$\mathbb R_3[X]$ và $Mat_{\mathbb R}(2,2)$`, R`$Mat_{\mathbb R}(2,3)$ và $\mathbb R^5$`, R`$\mathbb C$ (trên $\mathbb R$) và $\mathbb R$`], a: 1, e: R`Đẳng cấu ⇔ cùng số chiều: $\dim\mathbb R_3[X]=4=\dim Mat(2,2)$. Các cặp khác: $4\neq3$, $6\neq5$, $2\neq1$.` },
    { id: "m39", t: "d13", q: R`$A\in Mat_K(m,n)$, $B\in Mat_K(n)$ khả nghịch. Khi đó $\operatorname{rank}(AB)$`, o: [R`bằng $\operatorname{rank}A$`, R`bằng $n$`, R`nhỏ hơn $\operatorname{rank}A$`, R`bằng $\operatorname{rank}A+\operatorname{rank}B$`], a: 0, e: R`Mệnh đề mục 2.4: nhân với ma trận khả nghịch không làm đổi hạng.` },
    { id: "m40", t: "d14", q: R`Cơ sở đối ngẫu của $e_1=(1,1)$, $e_2=(1,2)$ trong $\mathbb R^2$ có $e_1^*(x,y)$ bằng`, o: [R`$x+y$`, R`$2x-y$`, R`$-x+y$`, R`$x$`], a: 1, e: R`$e_1^*$ = dòng 1 của $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$. Kiểm tra: $e_1^*(1,1)=1$, $e_1^*(1,2)=0$ ✔.` },
    { id: "m41", t: "d14", q: R`Nếu $A=M_{\mathcal B}^{\mathcal B'}(f)$ thì ma trận của ánh xạ liên hợp $\,{}^tf$ trong các cơ sở đối ngẫu là`, o: [R`$A$`, R`$A^{-1}$`, R`$\,{}^tA$`, R`$-A$`], a: 2, e: R`Mục 3.4: $M_{\mathcal B'^*}^{\mathcal B^*}({}^tf)={}^tM_{\mathcal B}^{\mathcal B'}(f)$.` },
    { id: "m42", t: "d14", q: R`$V=Mat_{\mathbb R}(2,3)$. $\dim V^*$ bằng`, o: [R`$5$`, R`$6$`, R`$1$`, R`$36$`], a: 1, e: R`$\dim V^*=\dim V=6$ (Nhận xét mục 3.2).` }
  ];

  /* ---------------- ĐÚNG / SAI ---------------- */
  C.tf = [
    { id: "tf1", t: "d1", stem: R`(Bài 1) Xét tính tuyến tính:`, items: [
      { s: R`$f(x)=x+a$ ($a\neq O$) trên $\mathbb R^n$ là tuyến tính.`, a: false, e: R`$f(O)=a\neq O$.` },
      { s: R`$f(x)=-x$ (đối xứng tâm) là tuyến tính.`, a: true, e: R`$f=-\mathrm{id}$, ma trận $-I$.` },
      { s: R`$f(x)=kx$ ($k>0$, vị tự) là tuyến tính.`, a: true, e: R`Ma trận $kI$.` },
      { s: R`$h(x,y)=e^x\ln(1+|y|)$ là tuyến tính.`, a: false, e: R`$h(0,1)=\ln2$ nhưng $h(0,-1)=\ln2\neq-\ln2$.` } ] },
    { id: "tf2", t: "d1", stem: R`(Bài 4, 5) Các ánh xạ sau là tuyến tính:`, items: [
      { s: R`$D:C^1[a,b]\to C[a,b]$, $D(f)=f'$.`, a: true, e: R`$(\alpha f+\beta g)'=\alpha f'+\beta g'$.` },
      { s: R`$I:C[a,b]\to\mathbb R$, $I(f)=\int_a^bf(x)\,dx$.`, a: true, e: R`Tích phân tuyến tính; $I$ là phiếm hàm tuyến tính.` },
      { s: R`$Q:C[a,b]\to C[a,b]$, $Q(f)=f^2$.`, a: false, e: R`$Q(2f)=4f^2\neq2f^2$ khi $f\neq0$.` },
      { s: R`$L(f)=a_0f+a_1f'+\cdots+a_nf^{(n)}$ với $a_i\in C[a,b]$.`, a: true, e: R`Tổng của các ánh xạ tuyến tính $f\mapsto a_if^{(i)}$ (Bài 5).` } ] },
    { id: "tf3", t: "d3", stem: R`Ma trận chuẩn của các phép biến đổi trong $\mathbb R^2$:`, items: [
      { s: R`Chiếu lên $Ox$: $\begin{pmatrix}1&0\\0&0\end{pmatrix}$.`, a: true, e: R`$e_1\mapsto e_1$, $e_2\mapsto O$.` },
      { s: R`Đối xứng qua $Ox$: $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$.`, a: false, e: R`Đó là đối xứng qua $Oy$; qua $Ox$ là $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.` },
      { s: R`Mọi phép đối xứng qua đường thẳng qua gốc có $\det=-1$.`, a: true, e: R`$\det\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}=-1$.` },
      { s: R`Ma trận phép quay góc $\varphi$ bình phương bằng ma trận phép quay góc $2\varphi$.`, a: true, e: R`Quay hai lần góc $\varphi$ = quay góc $2\varphi$; hợp ↔ tích (mục 2.3).` } ] },
    { id: "tf4", t: "d5", stem: R`(Bài 11) $f:\mathbb R^3\to\mathbb R^3$ có ma trận $A=\begin{pmatrix}2&1&2\\2&2&1\\2&3&0\end{pmatrix}$:`, items: [
      { s: R`$\operatorname{rank}f=2$.`, a: true, e: R`Dạng bậc thang có 2 dòng khác 0.` },
      { s: R`$\dim\operatorname{Ker}f=1$.`, a: true, e: R`$3-2=1$; cơ sở $(-3,2,2)$.` },
      { s: R`$\operatorname{Im}f=\mathbb R^3$.`, a: false, e: R`$\dim\operatorname{Im}f=2\lt3$.` },
      { s: R`$(1,2,3)\in\operatorname{Im}f$.`, a: true, e: R`Là cột thứ hai của $A$, tức $f(e_2)$.` } ] },
    { id: "tf5", t: "d6", stem: R`(Bài 14) $f:\mathbb R^n\to\mathbb R^n$ là đẳng cấu tuyến tính:`, items: [
      { s: R`$\operatorname{Ker}f=0$.`, a: true, e: R`Đẳng cấu thì đơn ánh.` },
      { s: R`$\dim\operatorname{Im}f=n$.`, a: true, e: R`Toàn ánh ⇒ $\operatorname{Im}f=\mathbb R^n$.` },
      { s: R`$\dim\operatorname{Ker}f^{-1}=\dim\operatorname{Im}f$.`, a: false, e: R`$0\neq n$.` },
      { s: R`Ma trận chuẩn của $f$ khả nghịch.`, a: true, e: R`$M(f^{-1})=M(f)^{-1}$ (mục 2.3).` } ] },
    { id: "tf6", t: "d6", stem: R`(Bài 17) $f:V\to V'$ tuyến tính:`, items: [
      { s: R`$v_1,\dots,v_k$ ĐLTT ⇒ $f(v_1),\dots,f(v_k)$ ĐLTT.`, a: false, e: R`Phản ví dụ $f=0$.` },
      { s: R`$v_1,\dots,v_k$ PTTT ⇒ $f(v_1),\dots,f(v_k)$ PTTT.`, a: true, e: R`Áp $f$ vào hệ thức $\sum\lambda_iv_i=O$ (không tầm thường) được $\sum\lambda_if(v_i)=O$.` },
      { s: R`$f$ đơn ánh ⇒ $f$ biến hệ ĐLTT thành hệ ĐLTT.`, a: true, e: R`$\sum\lambda_if(v_i)=O\Rightarrow f(\sum\lambda_iv_i)=O\Rightarrow\sum\lambda_iv_i=O\Rightarrow\lambda_i=0$.` },
      { s: R`$\dim V>\dim V'$ ⇒ $f$ không thể đơn ánh.`, a: true, e: R`$\dim\operatorname{Ker}f=\dim V-\operatorname{rank}f\ge\dim V-\dim V'>0$.` } ] },
    { id: "tf7", t: "d6", stem: R`Về đơn ánh, toàn ánh (định lý số chiều):`, items: [
      { s: R`$\dim V\lt\dim V'$ ⇒ $f$ không thể toàn ánh.`, a: true, e: R`$\operatorname{rank}f\le\dim V\lt\dim V'$ (Bài 17e).` },
      { s: R`Có ánh xạ tuyến tính đơn ánh $\mathbb R^2\to\mathbb R^3$.`, a: true, e: R`Phép nhúng $(x,y)\mapsto(x,y,0)$.` },
      { s: R`Có ánh xạ tuyến tính đơn ánh $\mathbb R^3\to\mathbb R^2$.`, a: false, e: R`$\dim\operatorname{Ker}f\ge1$.` },
      { s: R`$f:V\to V$ ($\dim V$ hữu hạn) toàn ánh thì đơn ánh.`, a: true, e: R`Hệ quả 1 mục 1.3.` } ] },
    { id: "tf8", t: "d7", stem: R`(Bài 8b) $f(x,y,z)=(x+y+z,\ x+2y+3z)$, $\mathcal B=((0,1,1),(1,0,1),(1,1,0))$, $\mathcal B'=((1,1),(1,-1))$:`, items: [
      { s: R`Ma trận chuẩn là $\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}$.`, a: true, e: R`Cột $f(e_j)$ chính tắc.` },
      { s: R`$f(0,1,1)=(2,5)$.`, a: true, e: R`$(0+1+1,\ 0+2+3)$.` },
      { s: R`Cột thứ nhất của $M_{\mathcal B}^{\mathcal B'}(f)$ là $(2,5)$.`, a: false, e: R`Phải đổi sang $\mathcal B'$: $(2,5)=\frac72(1,1)-\frac32(1,-1)$ ⇒ cột $\big(\frac72,-\frac32\big)$.` },
      { s: R`$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}\frac72&3&\frac52\\-\frac32&-1&-\frac12\end{pmatrix}$.`, a: true, e: R`$f(e_2)=(2,4)=3f_1-f_2$, $f(e_3)=(2,3)=\frac52f_1-\frac12f_2$.` } ] },
    { id: "tf9", t: "d8", stem: R`Ánh xạ trên không gian đa thức (Bài 13, 15, 16):`, items: [
      { s: R`(Bài 15) $f(P)=(X+2)P$ là đơn ánh.`, a: true, e: R`Ma trận $5\times4$ hạng 4.` },
      { s: R`(Bài 15) $f$ là toàn ánh lên $\mathbb R_4[X]$.`, a: false, e: R`$\operatorname{rank}f=4\lt5$; chẳng hạn $1\notin\operatorname{Im}f$ vì mọi ảnh chia hết cho $X+2$.` },
      { s: R`(Bài 16) Ma trận của $f$ trong các cơ sở chính tắc có cỡ $4\times3$.`, a: true, e: R`$\mathbb R_2[X]\to\mathbb R_3[X]$: $\dim$ đích 4, nguồn 3.` },
      { s: R`(Bài 13) $\operatorname{Ker}f$ gồm các đa thức hằng.`, a: true, e: R`$P(X+h)=P(X+k)$ với $h\neq k$ ⇒ $P$ hằng.` } ] },
    { id: "tf10", t: "d10", stem: R`Hợp, ánh xạ ngược, đổi cơ sở:`, items: [
      { s: R`$M(h\circ f)=M(f)M(h)$.`, a: false, e: R`Đúng là $M(h)M(f)$.` },
      { s: R`$f$ đẳng cấu ⇔ ma trận biểu diễn (trong cặp cơ sở bất kỳ) khả nghịch.`, a: true, e: R`Bài 17g; $M(f^{-1})=M(f)^{-1}$.` },
      { s: R`$\operatorname{rank}(P^{-1}AP)=\operatorname{rank}A$ khi $P$ khả nghịch.`, a: true, e: R`Mệnh đề mục 2.4.` },
      { s: R`Ma trận của $\mathrm{id}_V$ trong cặp cơ sở <b>khác nhau</b> $\mathcal B,\mathcal C$ luôn là $I$.`, a: false, e: R`Chỉ đúng khi cùng một cơ sở; $M_{\mathcal C}^{\mathcal B}(\mathrm{id})=P$ là ma trận chuyển cơ sở.` } ] },
    { id: "tf11", t: "d11", stem: R`Hệ $Ax=b$, $A\in Mat_K(m,n)$:`, items: [
      { s: R`Hệ có nghiệm ⇔ $\operatorname{rank}A=\operatorname{rank}(A\ b)$.`, a: true, e: R`Kronecker–Capelli.` },
      { s: R`Tập nghiệm của hệ thuần nhất có số chiều $m-\operatorname{rank}A$.`, a: false, e: R`$n-\operatorname{rank}A$ ($n$ = số ẩn).` },
      { s: R`Nếu $b\neq0$ thì tập nghiệm (khác rỗng) không phải không gian con.`, a: true, e: R`Không chứa $O$ vì $AO=0\neq b$.` },
      { s: R`Hiệu hai nghiệm của $Ax=b$ là nghiệm của $Ax=0$.`, a: true, e: R`$A(x-x')=b-b=0$.` } ] },
    { id: "tf12", t: "d12", stem: R`Đẳng cấu và số chiều:`, items: [
      { s: R`Mọi không gian vector thực 3 chiều đều đẳng cấu với $\mathbb R^3$.`, a: true, e: R`Định lý mục 1.5.` },
      { s: R`$\mathbb R_2[X]\cong\mathbb R^2$.`, a: false, e: R`$\dim\mathbb R_2[X]=3$.` },
      { s: R`$\dim L_K(V)=(\dim V)^2$.`, a: true, e: R`$L_K(V)\cong Mat_K(n)$.` },
      { s: R`Song ánh tuyến tính thì ánh xạ ngược cũng tuyến tính.`, a: true, e: R`Nhận xét mục 1.5.` } ] },
    { id: "tf13", t: "d13", stem: R`Về hạng:`, items: [
      { s: R`$\operatorname{rank}f$ bằng hạng ma trận biểu diễn $f$ trong một cặp cơ sở bất kỳ.`, a: true, e: R`Nhận xét mục 2.4.` },
      { s: R`$\operatorname{rank}(AB)\le\operatorname{rank}A$ với mọi $A,B$ nhân được.`, a: true, e: R`$\operatorname{Im}(L_AL_B)\subset\operatorname{Im}L_A$.` },
      { s: R`$\operatorname{rank}(AB)=\operatorname{rank}A$ với mọi $B$ vuông.`, a: false, e: R`$B=O$ cho $\operatorname{rank}AB=0$.` },
      { s: R`Biến đổi sơ cấp trên cột không làm thay đổi hạng.`, a: true, e: R`Tương ứng nhân bên phải với ma trận sơ cấp khả nghịch.` } ] },
    { id: "tf14", t: "d14", stem: R`Không gian đối ngẫu:`, items: [
      { s: R`$\dim V^*=\dim V$ khi $V$ hữu hạn chiều.`, a: true, e: R`Cơ sở đối ngẫu có $n$ phần tử.` },
      { s: R`$e_i^*(e_j)=1$ với mọi $i,j$.`, a: false, e: R`$e_i^*(e_j)=\delta_{ij}$: bằng 0 khi $i\neq j$.` },
      { s: R`$\,{}^t(h\circ f)={}^th\circ{}^tf$.`, a: false, e: R`$\,{}^t(h\circ f)={}^tf\circ{}^th$ (đảo thứ tự).` },
      { s: R`Hàm Dirac $\delta(f)=f(0)$ là phần tử của $F(\mathbb R)^*$.`, a: true, e: R`Ví dụ b mục 3.1.` } ] }
  ];

  /* ---------------- TRẢ LỜI NGẮN ---------------- */
  C.short = [
    { id: "s1", t: "d4", q: R`(Bài 7a) Tính $f(1,1,1)$.`, ans: -6, e: R`$f(a,b,c)=4a-7b-3c$.` },
    { id: "s2", t: "d4", q: R`(Bài 7a) Tính $f(1,0,0)$.`, ans: 4, e: R`Hệ số của $a$.` },
    { id: "s3", t: "d4", q: R`(Bài 7b) $T(x,y)=(-4x+3y,\ x)$. Tọa độ thứ nhất của $T(1,0)$ là bao nhiêu?`, ans: -4, e: R`$T(1,0)=(-4,1)$.` },
    { id: "s4", t: "d5", q: R`(Bài 11, ma trận $3\times4$) Tính $\dim\operatorname{Ker}f$.`, ans: 2, e: R`$4-\operatorname{rank}=4-2$.` },
    { id: "s5", t: "d5", q: R`(Bài 11, ma trận $3\times3$) Tính $\operatorname{rank}f$.`, ans: 2, e: R`Dạng bậc thang có 2 dòng khác 0.` },
    { id: "s6", t: "d5", q: R`(Bài 12) Tính $\dim\operatorname{Ker}f$.`, ans: 1, e: R`$3-2$.` },
    { id: "s7", t: "d6", q: R`(Bài 13) Tính $\dim\operatorname{Ker}f$.`, ans: 1, e: R`Ker = các đa thức hằng.` },
    { id: "s8", t: "d8", q: R`(Bài 15) Tính $\operatorname{rank}f$.`, ans: 4, e: R`Ker = 0 ⇒ $\operatorname{rank}=4$.` },
    { id: "s9", t: "d7", q: R`(Bài 8b) Phần tử hàng 1, cột 1 của $M_{\mathcal B}^{\mathcal B'}(f)$ (viết số thập phân).`, ans: 3.5, tol: 0.001, e: R`$(2,5)=\frac72f_1-\frac32f_2$.` },
    { id: "s10", t: "d10", q: R`(Bài 10) Tính vết (tổng đường chéo) của $M_{\mathcal C}^{\mathcal C}(f)$.`, ans: 3, e: R`$\operatorname{diag}=(2,1,0)$.` },
    { id: "s11", t: "d3", q: R`(Bài 9d) Phần tử hàng 1, cột 1 của ma trận đối xứng qua $y=\sqrt3x$ (số thập phân).`, ans: -0.5, tol: 0.001, e: R`$\cos120^\circ=-\frac12$.` },
    { id: "s12", t: "d6", q: R`$f:\mathbb R^7\to\mathbb R^4$ tuyến tính, toàn ánh. Tính $\dim\operatorname{Ker}f$.`, ans: 3, e: R`$7-4$.` },
    { id: "s13", t: "d12", q: R`Tính $\dim L_{\mathbb R}(\mathbb R^3,\mathbb R^2)$.`, ans: 6, e: R`$3\cdot2$.` },
    { id: "s14", t: "d5", q: R`(Ví dụ tr. 55) $f:\mathbb R^4\to\mathbb R^3$. Tính $\dim\operatorname{Ker}f$.`, ans: 2, e: R`$4-2$.` },
    { id: "s15", t: "d9", q: R`(Bài 6) $D^{-1}(e^{3x})=c\,e^{3x}$. Tính $c$ (làm tròn 3 chữ số thập phân).`, ans: 0.333, tol: 0.001, e: R`$c=\frac13$.` },
    { id: "s16", t: "d11", q: R`Hệ 5 ẩn, $\operatorname{rank}A=\operatorname{rank}(A\ b)=3$. Tập nghiệm là phẳng bao nhiêu chiều?`, ans: 2, e: R`$5-3$.` },
    { id: "s17", t: "d7", q: R`(Ví dụ 2.2d, đã sửa lỗi in) Phần tử hàng 1, cột 3 của $M_{\mathcal B}^{\mathcal B'}(f)$.`, ans: 7, e: R`$(5,3)=7(1,1)-2(1,2)$.` },
    { id: "s18", t: "d8", q: R`(Bài 16) Tính $\operatorname{rank}f$.`, ans: 3, e: R`Ma trận $4\times3$ có 3 cột ĐLTT.` },
    { id: "s19", t: "d12", q: R`Tính $\dim V^*$ với $V=\mathbb R_3[X]$.`, ans: 4, e: R`$\dim V^*=\dim V=4$.` },
    { id: "s20", t: "d14", q: R`Cơ sở đối ngẫu của $(1,1)$, $(1,2)$: tính $e_1^*(3,5)$.`, ans: 1, e: R`$e_1^*(x,y)=2x-y$ ⇒ $6-5$.` },
    { id: "s21", t: "d10", q: R`$f(x,y)=(x+y,-2x+4y)$, $\mathcal C=((1,1),(1,2))$. Tính tích hai phần tử chéo của $M_{\mathcal C}^{\mathcal C}(f)$.`, ans: 6, e: R`$\operatorname{diag}(2,3)$.` },
    { id: "s22", t: "d3", q: R`Phần tử hàng 1, cột 2 của ma trận phép quay $90^\circ$.`, ans: -1, e: R`$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.` },
    { id: "s23", t: "d3", q: R`Phép chiếu vuông góc lên đường thẳng $y=2x$: phần tử hàng 2, cột 2 của ma trận chuẩn (số thập phân).`, ans: 0.8, tol: 0.001, e: R`$\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$.` },
    { id: "s24", t: "d1", q: R`(Bài 1, với $a\neq O$) Trong 5 ánh xạ a), b), c), d), e), có bao nhiêu ánh xạ tuyến tính?`, ans: 4, e: R`Chỉ phép tịnh tiến a) không tuyến tính.` },
    { id: "s25", t: "d8", q: R`$f:\mathbb R_3[X]\to\mathbb R_3[X]$, $f(P)=P''$. Tính $\dim\operatorname{Ker}f$.`, ans: 2, e: R`$P''=0\iff P=a+bX$.` }
  ];

  /* ---------------- TỰ LUẬN ---------------- */
  C.essay = [
    { id: "e1", src: "Bài 1 — Giáo trình", t: "d1", q: R`Các ánh xạ sau ánh xạ nào là tuyến tính:<br>a) $f:\mathbb R^n\to\mathbb R^n$, $f(x)=x+a$ (phép tịnh tiến theo vector $a\in\mathbb R^n$).<br>b) $f:\mathbb R^n\to\mathbb R^n$, $f(x)=-x$ (phép đối xứng qua tâm).<br>c) $f:\mathbb R^2\to\mathbb R^2$, $f(x_1,x_2)=(x_2,x_1)$ (phép đối xứng qua phân giác thứ I).<br>d) $f:\mathbb R^n\to\mathbb R^n$, $f(x)=kx$ ($k>0$) (phép vị tự tỉ số $k$).<br>e) $f:\mathbb R^2\to\mathbb R^2$, $f(x,y)=(x\cos\varphi-y\sin\varphi,\ x\sin\varphi+y\cos\varphi)$ (phép quay góc $\varphi$).<br>f) $f,g,h:\mathbb R^2\to\mathbb R$, $f(x,y)=xy$, $g(x,y)=\sin x$, $h(x,y)=e^x\ln(1+|y|)$.`,
      hints: [R`Thử $f(O)$ trước.`, R`Với b)–e): mỗi tọa độ của ảnh là biểu thức bậc nhất thuần nhất của $x,y$.`, R`Với f): tìm một cặp $(\alpha,x)$ làm hỏng (L2).`] },
    { id: "e2", src: "Bài 2 — Giáo trình", t: "d2", q: R`Biểu diễn các ánh xạ tuyến tính ở bài trên dưới dạng nhân ma trận.`,
      hints: [R`Cột $j$ của ma trận = $f(e_j)$.`, R`Có 4 ánh xạ tuyến tính: b), c), d), e).`] },
    { id: "e3", src: "Bài 3 — Giáo trình", t: "d2", q: R`Chứng minh $f:K^n\to K^m$ là ánh xạ tuyến tính khi và chỉ khi $f(x)=AX$, trong đó $A\in Mat_K(m,n)$ còn $X$ là tọa độ vector $x$ viết dưới dạng cột.`,
      hints: [R`Chiều “⇐”: tính phân phối của phép nhân ma trận.`, R`Chiều “⇒”: viết $x=\sum x_je_j$, dùng mục 2.1 và đặt $A=(f(e_1)\cdots f(e_n))$.`] },
    { id: "e4", src: "Bài 4 — Giáo trình", t: "d1", q: R`Phép đạo hàm, phép tích phân là các ánh xạ tuyến tính trên các không gian nào? Nêu vài ví dụ.`,
      hints: [R`Không gian nguồn phải gồm các hàm khả vi (khả tích) và đóng với tổ hợp tuyến tính.`, R`Ví dụ: $C^1[a,b]\to C[a,b]$, $K_n[X]\to K_{n-1}[X]$, $C[a,b]\to\mathbb R$.`] },
    { id: "e5", src: "Bài 5 — Giáo trình", t: "d1", q: R`Cho $a_1,\dots,a_n\in C[a,b]$. Chứng minh toán tử vi phân sau là tuyến tính $$L:C^n[a,b]\to C[a,b],\quad L(f)=a_0f+a_1f'+\cdots+a_nf^{(n)}.$$`,
      hints: [R`Đạo hàm cấp $k$ tuyến tính: $(\alpha f+\beta g)^{(k)}=\alpha f^{(k)}+\beta g^{(k)}$.`, R`Nhân với hàm $a_k$ cũng tuyến tính; tổng các ánh xạ tuyến tính là tuyến tính.`] },
    { id: "e6", src: "Bài 6 — Giáo trình", t: "d9", q: R`Trong không gian $C[0,1]$, cho $V=L(e^x,e^{2x},e^{3x})$, và $D:V\to V$ xác định bởi $D(f)=f'$. Chứng minh $D$ là khả nghịch. Tính $D^{-1}(e^x)$, $D^{-1}(e^{2x})$, $D^{-1}(e^{3x})$.`,
      hints: [R`$e^x,e^{2x},e^{3x}$ ĐLTT (Chương III, Bài 13a) nên là cơ sở của $V$.`, R`$D(e^{kx})=ke^{kx}$ ⇒ ma trận chéo.`, R`Ma trận chéo với đường chéo khác 0 thì khả nghịch.`] },
    { id: "e7", src: "Bài 7 — Giáo trình", t: "d4", q: R`Một ánh xạ tuyến tính được hoàn toàn xác định bởi các giá trị trên cơ sở. Cụ thể:<br>a) Cho $f:\mathbb R^3\to\mathbb R$ là ánh xạ tuyến tính: $f(1,0,1)=1$, $f(0,1,-2)=-1$, $f(-1,-1,0)=3$. Tính $f(a,b,c)$.<br>b) Xác định ánh xạ tuyến tính $T:\mathbb R^2\to\mathbb R^2$, thỏa $T(1,1)=(-1,1)$, $T(2,3)=(1,2)$.`,
      hints: [R`Phiếm hàm trên $\mathbb R^3$ có dạng $pa+qb+rc$.`, R`b) Viết $(x,y)=\alpha(1,1)+\beta(2,3)$.`] },
    { id: "e8", src: "Bài 8 — Giáo trình", t: "d7", q: R`Cho $f:\mathbb R^3\to\mathbb R^2$, $\mathcal B=((0,1,1),(1,0,1),(1,1,0))$ và $\mathcal B'=((1,1),(1,-1))$. Tìm ma trận biểu diễn $f$ trong cơ sở chính tắc và trong các cơ sở $\mathcal B,\mathcal B'$, với:<br>a) $f(x,y,z)=(x,y+z)$ b) $f(x,y,z)=(x+y+z,\ x+2y+3z)$.`,
      hints: [R`Cơ sở chính tắc: cột $f(e_j)$.`, R`Cặp $\mathcal B,\mathcal B'$: tính $f$ của từng vector của $\mathcal B$ rồi viết theo $(1,1),(1,-1)$: $(u,v)=\frac{u+v}2(1,1)+\frac{u-v}2(1,-1)$.`] },
    { id: "e9", src: "Bài 9 — Giáo trình", t: "d3", q: R`Cho $f:\mathbb R^2\to\mathbb R^2$ là phép đối xứng qua đường thẳng $l$. Tìm ma trận biểu diễn $f$ trong cơ sở chính tắc khi $l$:<br>a) Trục $Ox=\{(x,y):y=0\}$ b) Trục $Oy$ c) Phân giác $y=x$ d) Đường thẳng $y=\sqrt3x$.`,
      hints: [R`Tìm ảnh của $e_1$, $e_2$ bằng hình vẽ.`, R`d) Đối xứng qua đường có pháp tuyến $n$: $f(x)=x-2\frac{n\cdot x}{n\cdot n}n$; với $y=\sqrt3x$ lấy $n=(\sqrt3,-1)$.`] },
    { id: "e10", src: "Bài 10 — Giáo trình", t: "d10", q: R`Trong $K^3$ cho các cơ sở: $\mathcal B$ là cơ sở chính tắc, $\mathcal C=((1,1,0),(0,1,1),(1,0,1))$. Cho $f:K^3\to K^3$, $f(x,y,z)=(x+y,\ x+y+z,\ z)$. Xác định các ma trận biểu diễn $f$: $M_{\mathcal B}^{\mathcal B}(f)$, $M_{\mathcal C}^{\mathcal C}(f)$, $M_{\mathcal C}^{\mathcal B}(f)$.`,
      hints: [R`Quy ước giáo trình: chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích.`, R`$M_{\mathcal C}^{\mathcal B}(f)$: cột là $f(c_j)$ viết theo cơ sở chính tắc.`, R`$M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$ hoặc Gauss–Jordan $(c_1c_2c_3\mid f(c_1)f(c_2)f(c_3))$.`] },
    { id: "e11", src: "Bài 11 — Giáo trình", t: "d5", q: R`Cho $f:\mathbb R^m\to\mathbb R^n$ có ma trận biểu diễn trong cơ sở chính tắc là $A$. Xác định $\operatorname{Im}f$, $\operatorname{Ker}f$, $\operatorname{rank}f$, nếu $A=$ $$\begin{pmatrix}1&-2\\-3&6\end{pmatrix}\qquad\begin{pmatrix}2&1&2\\2&2&1\\2&3&0\end{pmatrix}\qquad\begin{pmatrix}1&2&3&-1\\3&5&8&-2\\1&1&2&0\end{pmatrix}$$`,
      hints: [R`Ker: giải $Ax=0$ bằng Gauss.`, R`Im: các cột của $A$ ở vị trí có trụ.`, R`Kiểm tra định lý số chiều.`] },
    { id: "e12", src: "Bài 12 — Giáo trình", t: "d5", q: R`Cho $f:\mathbb R^3\to\mathbb R^2$ là ánh xạ tuyến tính sao cho $$f(1,0,0)=(1,2),\quad f(0,1,0)=(-1,1),\quad f(0,0,1)=(2,3).$$ a) Xác định $f(x_1,x_2,x_3)$.<br>b) Tìm $\operatorname{Im}f$ và $\operatorname{Ker}f$. Tính $\dim\operatorname{Ker}f$ và $\dim\operatorname{Im}f$.`,
      hints: [R`$f(x)=x_1f(e_1)+x_2f(e_2)+x_3f(e_3)$.`, R`$(1,2)$ và $(-1,1)$ không cùng phương ⇒ $\operatorname{Im}f=\mathbb R^2$.`] },
    { id: "e13", src: "Bài 13 — Giáo trình", t: "d6", q: R`Cho $f:\mathbb R_3[X]\to\mathbb R_2[X]$, $f(P(X))=P(X+h)-P(X+k)$, trong đó $h\neq k$ là các số cho trước.<br>a) Chứng minh $f$ là tuyến tính.<br>b) Chứng minh $f$ là toàn ánh. Tìm $\operatorname{Ker}f$.`,
      hints: [R`Trước hết kiểm tra $f(P)$ thật sự có bậc $\le2$: hạng tử $X^3$ triệt tiêu.`, R`Tìm Ker trước, rồi dùng định lý số chiều.`, R`Hoặc lập ma trận $3\times4$ theo cơ sở chính tắc.`] },
    { id: "e14", src: "Bài 14 — Giáo trình", t: "d6", q: R`Cho $f:\mathbb R^n\to\mathbb R^n$ là đẳng cấu tuyến tính. Các phát biểu sau đúng hay sai:<br>a) $\operatorname{Ker}f=0$ b) $\dim\operatorname{Im}f=n$ c) $\dim\operatorname{Ker}f^{-1}=\dim\operatorname{Im}f$.`,
      hints: [R`Đẳng cấu = song ánh tuyến tính.`, R`$f^{-1}$ cũng là đẳng cấu.`] },
    { id: "e15", src: "Bài 15 — Giáo trình", t: "d8", q: R`Cho $f:\mathbb R_3[X]\to\mathbb R_4[X]$, $f(P(X))=(X+2)P(X)$.<br>a) Chứng minh $f$ là ánh xạ tuyến tính.<br>b) Tìm ma trận biểu diễn $f$ trong các cơ sở chính tắc (i.e cơ sở gồm các đơn thức $1,X,X^2,\cdots$).<br>c) Tìm $\operatorname{Ker}f$.`,
      hints: [R`Phân phối của phép nhân đa thức.`, R`$f(X^j)=2X^j+X^{j+1}$.`, R`$\mathbb R[X]$ không có ước của 0.`] },
    { id: "e16", src: "Bài 16 — Giáo trình", t: "d8", q: R`Tương tự bài trên cho $f:\mathbb R_2[X]\to\mathbb R_3[X]$, $f(P(X))=X^2P''(X)-2P(X)+XP(X)$.`,
      hints: [R`Đạo hàm, nhân với đa thức đều tuyến tính.`, R`Tính $f(1)$, $f(X)$, $f(X^2)$.`, R`Giải $f(P)=0$ bằng cách đồng nhất hệ số.`] },
    { id: "e17", src: "Bài 17 — Giáo trình", t: "d6", q: R`Cho $f:V\to V'$ là ánh xạ tuyến tính. Các phát biểu sau đúng hay sai:<br>a) Nếu $v_1,\dots,v_k\in V$ độc lập tuyến tính, thì $f(v_1),\dots,f(v_k)$ độc lập tuyến tính.<br>b) Nếu $v_1,\dots,v_k\in V$ phụ thuộc tuyến tính, thì $f(v_1),\dots,f(v_k)$ phụ thuộc tuyến tính.<br>c) Nếu $f$ đơn ánh, thì $f$ biến hệ vector độc lập tuyến tính thành hệ vector độc lập tuyến tính.<br>d) Nếu $\dim V>\dim V'$, thì $f$ không thể đơn ánh.<br>e) Nếu $\dim V\lt\dim V'$, thì $f$ không thể toàn ánh. g) $f$ là đẳng cấu khi và chỉ khi $A$ là khả nghịch, với $A$ là ma trận biểu diễn của $f$ trong cơ sở bất kỳ.`,
      hints: [R`a) Thử $f=0$.`, R`b), c): áp dụng $f$ vào hệ thức tuyến tính.`, R`d), e): định lý số chiều.`, R`g): $M(f^{-1})M(f)=M(\mathrm{id})=I$.`] },
    /* --- bài tập trong phần lý thuyết --- */
    { id: "lt1", src: "Bài tập tr. 54 — Lý thuyết", t: "d3", q: R`Xác định phép đối xứng qua đường thẳng $ax_1+bx_2=0$ (với $a^2+b^2\neq0$) trong $\mathbb R^2$: viết công thức và ma trận chuẩn.`,
      hints: [R`Hình chiếu của $x$ lên pháp tuyến $n=(a,b)$ là $\frac{n\cdot x}{n\cdot n}n$.`, R`Điểm đối xứng: $f(x)=x-2\frac{n\cdot x}{n\cdot n}n$.`] },
    { id: "lt2", src: "Mệnh đề mục 1.3 — Lý thuyết", t: "d5", q: R`Cho $f\in L_K(V,V')$. Chứng minh: (i) nếu $W\subset V$ là không gian con thì $f(W)$ là không gian con của $V'$; (ii) nếu $W'\subset V'$ là không gian con thì $f^{-1}(W')$ là không gian con của $V$. Suy ra $\operatorname{Im}f$, $\operatorname{Ker}f$ là các không gian con.`,
      hints: [R`Dùng tiêu chuẩn không gian con: $\alpha y_1+\beta y_2\in f(W)$.`, R`$y_i=f(x_i)$ ⇒ $\alpha y_1+\beta y_2=f(\alpha x_1+\beta x_2)$.`] },
    { id: "lt3", src: "Mệnh đề mục 1.3 — Lý thuyết", t: "d6", q: R`Chứng minh: (i) $\operatorname{Ker}f=\{O\}$ khi và chỉ khi $f$ là đơn ánh; (ii) $\operatorname{Im}f=V'$ khi và chỉ khi $f$ là toàn ánh.`,
      hints: [R`$f(x)=f(y)\iff f(x-y)=O\iff x-y\in\operatorname{Ker}f$.`, R`(ii) là định nghĩa toàn ánh.`] },
    { id: "lt4", src: "Bài tập tr. 60 — Lý thuyết", t: "d8", q: R`Với $T:K_2[X]\to K_3[X]$, $T(f)=X^2f''-2f'+Xf$ và $A$ là ma trận biểu diễn ở ví dụ 2.2f, cho $p(X)=a_0+a_1X+a_2X^2$. Hãy kiểm tra đẳng thức $A\,p(X)_{\mathcal B}=T(p(X))_{\mathcal B'}$.`,
      hints: [R`Tính trực tiếp $T(p)$ và đồng nhất hệ số theo $1,X,X^2,X^3$.`, R`Nhân $A$ với cột $(a_0,a_1,a_2)$.`] },
    { id: "lt5", src: "Nhận xét mục 1.5 — Lý thuyết", t: "d12", q: R`Chứng minh: nếu $f:V\to V'$ là song ánh và tuyến tính thì $f^{-1}$ cũng tuyến tính.`,
      hints: [R`Đặt $x'=f(x)$, $y'=f(y)$.`, R`Tính $f(\alpha x+\beta y)$ rồi áp $f^{-1}$ hai vế.`] },
    /* --- bài bổ sung --- */
    { id: "x1", src: "Bài bổ sung", t: "d5", q: R`Cho $f:\mathbb R^3\to\mathbb R^3$, $f(x,y,z)=(x+2y-z,\ y+z,\ x+y-2z)$. Tìm cơ sở và số chiều của $\operatorname{Ker}f$, $\operatorname{Im}f$. $f$ có là đẳng cấu không?`,
      hints: [R`Lập ma trận chuẩn, khử Gauss.`, R`Kiểm tra định lý số chiều.`] },
    { id: "x2", src: "Bài bổ sung", t: "d10", q: R`Cho $f:\mathbb R^2\to\mathbb R^2$, $f(x,y)=(x+y,\ -2x+4y)$ và cơ sở $\mathcal C=((1,1),(1,2))$. Tìm $M_{\mathcal C}^{\mathcal C}(f)$ theo hai cách: trực tiếp và bằng công thức $P^{-1}AP$. Suy ra công thức $f^n$.`,
      hints: [R`Tính $f(1,1)$, $f(1,2)$.`, R`$A^n=PD^nP^{-1}$ với $D$ chéo.`] },
    { id: "x3", src: "Bài bổ sung", t: "d11", q: R`Dùng định lý Kronecker–Capelli và cấu trúc tập nghiệm, mô tả tập nghiệm của hệ $$\begin{cases}x_1+x_2+x_3=3\\x_1-x_2+3x_3=1\end{cases}$$ dưới dạng $x_0+S_0$. Đó là phẳng mấy chiều?`,
      hints: [R`So sánh hạng của $A$ và $(A\ b)$.`, R`Nghiệm riêng: cho ẩn tự do $x_3=0$.`] },
    { id: "x4", src: "Bài bổ sung", t: "d14", q: R`Trong $\mathbb R^2$ cho cơ sở $e_1=(1,1)$, $e_2=(1,2)$. Tìm cơ sở đối ngẫu $e_1^*,e_2^*$. Viết phiếm hàm $\varphi(x,y)=3x+5y$ theo $e_1^*,e_2^*$.`,
      hints: [R`$e_i^*(x,y)=p_ix+q_iy$ với $e_i^*(e_j)=\delta_{ij}$.`, R`$\varphi=\varphi(e_1)e_1^*+\varphi(e_2)e_2^*$.`] },
    { id: "x5", src: "Bài bổ sung", t: "d14", q: R`Cho $f:\mathbb R^3\to\mathbb R^2$, $f(x,y,z)=(x+y,\ y-z)$. Gọi $(e_1^*,e_2^*)$ là cơ sở đối ngẫu của cơ sở chính tắc $\mathbb R^2$. Tính $\,{}^tf(e_1^*+2e_2^*)$ và kiểm chứng ma trận của $\,{}^tf$ là $\,{}^tA$.`,
      hints: [R`$\,{}^tf(u)=u\circ f$.`, R`$u(a,b)=a+2b$.`] },
    { id: "x6", src: "Bài bổ sung", t: "d13", q: R`Chứng minh $\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$ với $A\in Mat_K(m,n)$, $B\in Mat_K(n,p)$.`,
      hints: [R`$\operatorname{rank}AB=\dim L_A(\operatorname{Im}L_B)$.`, R`$L_A(\operatorname{Im}L_B)\subset\operatorname{Im}L_A$; và ảnh của một không gian con có số chiều không vượt quá nó.`] },
    { id: "x7", src: "Bài bổ sung", t: "d3", q: R`Tìm ma trận chuẩn $P$ của phép chiếu vuông góc $\mathbb R^2$ lên đường thẳng $y=2x$. Tìm $\operatorname{Ker}$, $\operatorname{Im}$ và chứng minh $P^2=P$.`,
      hints: [R`Chiếu lên đường có vector chỉ phương $u$: $x\mapsto\frac{u\cdot x}{u\cdot u}u$.`, R`Chiếu hai lần = chiếu một lần.`] },
    { id: "x8", src: "Bài bổ sung", t: "d8", q: R`Cho $D:\mathbb R_2[X]\to\mathbb R_2[X]$, $D(P)=P'$. Tìm ma trận của $D$ trong cơ sở $(1,X,X^2)$, tìm $\operatorname{Ker}D$, $\operatorname{Im}D$ và chứng minh $D^3=0$.`,
      hints: [R`$D(1)=0$, $D(X)=1$, $D(X^2)=2X$.`, R`Ma trận của $D^3$ là $M^3$.`] }
  ];
})();
