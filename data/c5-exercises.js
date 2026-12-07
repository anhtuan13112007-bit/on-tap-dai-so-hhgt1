/* =========================================================
   CHƯƠNG 5 — NGÂN HÀNG BÀI TẬP
   mcq: trắc nghiệm 4 lựa chọn · tf: đúng/sai (4 ý) · short: trả lời ngắn · essay: tự luận
   Đáp án đã được kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[5];

  /* ---------------- TRẮC NGHIỆM ---------------- */
  C.mcq = [
    { id: "m1", t: "d1", q: R`Số nghịch thế của hoán vị $3\,1\,4\,2$ là`, o: [R`$2$`, R`$3$`, R`$4$`, R`$5$`], a: 1, e: R`Các nghịch thế: $(3,1),(3,2),(4,2)$.` },
    { id: "m2", t: "d1", q: R`Ký số của hoán vị $2\,4\,1\,3$ là`, o: [R`$+1$`, R`$-1$`, R`$0$`, R`$3$`], a: 1, e: R`Nghịch thế $(2,1),(4,1),(4,3)$: 3 nghịch thế (lẻ) ⇒ $\epsilon=-1$.` },
    { id: "m3", t: "d1", q: R`Tích nào là một hạng tử (chưa kể dấu) của định thức cấp 3?`, o: [R`$a_{11}a_{21}a_{33}$`, R`$a_{12}a_{21}a_{33}$`, R`$a_{11}a_{22}a_{12}$`, R`$a_{13}a_{23}a_{31}$`], a: 1, e: R`Hạng tử phải có đúng một phần tử ở mỗi dòng và mỗi cột: $a_{12}a_{21}a_{33}$ dùng các dòng $1,2,3$ và các cột $2,1,3$. Các phương án khác lặp dòng hoặc lặp cột.` },
    { id: "m4", t: "d1", q: R`Trong định thức cấp 3, hạng tử $a_{21}a_{32}a_{13}$ mang dấu`, o: [R`$+$`, R`$-$`, R`không phải hạng tử`, R`phụ thuộc giá trị các $a_{ij}$`], a: 0, e: R`Ứng với $\sigma(1)=2,\sigma(2)=3,\sigma(3)=1$, tức $\sigma=2\,3\,1$: 2 nghịch thế ⇒ chẵn ⇒ dấu $+$.` },
    { id: "m5", t: "d1", q: R`Số phần tử của $\mathcal S_5$ là`, o: [R`$25$`, R`$120$`, R`$60$`, R`$5$`], a: 1, e: R`$|\mathcal S_n|=n!$, $5!=120$.` },
    { id: "m6", t: "d2", q: R`$\begin{vmatrix}3&-2\\5&4\end{vmatrix}$ bằng`, o: [R`$2$`, R`$22$`, R`$-22$`, R`$7$`], a: 1, e: R`$3\cdot4-(-2)\cdot5=12+10=22$.` },
    { id: "m7", t: "d2", q: R`(Bài 1) $\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}$ bằng`, o: [R`$-11$`, R`$11$`, R`$-5$`, R`$1$`], a: 0, e: R`Sarrus: xuôi $-3+0-2=-5$, ngược $0+0+6=6$ ⇒ $-5-6=-11$.` },
    { id: "m8", t: "d2", q: R`$\begin{vmatrix}1&2&3\\0&4&5\\0&0&6\end{vmatrix}$ bằng`, o: [R`$11$`, R`$24$`, R`$120$`, R`$0$`], a: 1, e: R`Ma trận tam giác: tích đường chéo $1\cdot4\cdot6=24$.` },
    { id: "m9", t: "d2", q: R`$\begin{vmatrix}m&1\\4&m\end{vmatrix}=0$ khi và chỉ khi`, o: [R`$m=4$`, R`$m=\pm2$`, R`$m=2$`, R`$m=0$`], a: 1, e: R`$m^2-4=0\iff m=\pm2$.` },
    { id: "m10", t: "d3", q: R`(Bài 2a) $A=(a_1\ a_2\ a_3\ a_4)$, $\det A=3$. $\det(2a_1\ a_2\ a_4\ a_3)$ bằng`, o: [R`$6$`, R`$-6$`, R`$3$`, R`$-3$`], a: 1, e: R`(D2): nhân cột 1 với 2 ⇒ nhân 2; (D3): đổi chỗ cột 3, 4 ⇒ đổi dấu. $2\cdot(-1)\cdot3=-6$.` },
    { id: "m11", t: "d3", q: R`(Bài 2b) $\det A=3$. $\det(a_1+2a_2\ a_2\ a_3\ a_4)$ bằng`, o: [R`$3$`, R`$6$`, R`$9$`, R`$-3$`], a: 0, e: R`Cộng bội cột 2 vào cột 1 — biến đổi 3 — định thức không đổi.` },
    { id: "m12", t: "d3", q: R`(Bài 2c) $\det A=3$. $\det(2a_1-a_2\ \ 2a_2-a_3\ \ a_3\ \ a_4)$ bằng`, o: [R`$12$`, R`$3$`, R`$6$`, R`$-12$`], a: 0, e: R`$C_2+C_3$ cho $2a_2$; $C_1+\frac12C_2$ cho $2a_1$; định thức không đổi qua hai bước này ⇒ $\det(2a_1,2a_2,a_3,a_4)=4\cdot3=12$.` },
    { id: "m13", t: "d3", q: R`$A$ cấp 3, $\det A=5$. Đổi chỗ dòng 1 và dòng 3 được $B$. Khi đó $\det B$ bằng`, o: [R`$5$`, R`$-5$`, R`$15$`, R`$0$`], a: 1, e: R`Đổi chỗ hai dòng (một chuyển vị) ⇒ đổi dấu (Hệ quả 3).` },
    { id: "m14", t: "d4", q: R`(Bài 3) $A\in Mat_K(4)$, $\det A=2$. $\det(3A)$ bằng`, o: [R`$6$`, R`$24$`, R`$162$`, R`$54$`], a: 2, e: R`$\det(3A)=3^4\det A=81\cdot2=162$ — mỗi cột góp một thừa số 3.` },
    { id: "m15", t: "d4", q: R`(Bài 3) $\det A=2$, $\det B=3$. $\det(AB^2A^{-1})$ bằng`, o: [R`$9$`, R`$18$`, R`$4{,}5$`, R`$36$`], a: 0, e: R`$\det A\cdot(\det B)^2\cdot(\det A)^{-1}=9$.` },
    { id: "m16", t: "d4", q: R`(Bài 3) $A,B\in Mat_K(4)$, $\det A=2$, $\det B=3$. $\det\big(2(AB)^{-1}\big)$ bằng`, o: [R`$\frac13$`, R`$\frac83$`, R`$\frac38$`, R`$12$`], a: 1, e: R`$2^4\cdot\dfrac{1}{\det A\det B}=\dfrac{16}{6}=\dfrac83$.` },
    { id: "m17", t: "d4", q: R`(Bài 4) Với $A,B,C$ vuông cùng cấp, phát biểu nào <b>sai</b>?`, o: [R`$\det(A+B)=\det A+\det B$`, R`$AB=AC$ và $\det A\neq0$ thì $B=C$`, R`$A^k=O$ với $k\in\mathbb N$ nào đó thì $\det A=0$`, R`$AB=I$ thì $BA=I$`], a: 0, e: R`$A=B=I_2$: $\det(2I_2)=4\neq1+1$. Ba phát biểu còn lại đúng (xem lời giải Bài 4).` },
    { id: "m18", t: "d4", q: R`$A$ vuông cấp $n$, $\lambda$ là số. $\det(\lambda A)$ bằng`, o: [R`$\lambda\det A$`, R`$n\lambda\det A$`, R`$\lambda^n\det A$`, R`$\lambda+\det A$`], a: 2, e: R`(D2) áp dụng cho từng cột trong $n$ cột.` },
    { id: "m19", t: "d10", q: R`$A$ cấp 3 khả nghịch, $\det A=-2$. Khi đó $\det(\operatorname{adj}A)$ bằng`, o: [R`$-2$`, R`$4$`, R`$-8$`, R`$\frac12$`], a: 1, e: R`$\operatorname{adj}A=(\det A)A^{-1}$ ⇒ $\det\operatorname{adj}A=(\det A)^3\cdot(\det A)^{-1}=(\det A)^2=4$.` },
    { id: "m20", t: "d5", q: R`(Bài 6) Vì sao $\begin{vmatrix}a&a^4&a^7\\a^2&a^5&a^8\\a^3&a^6&a^9\end{vmatrix}=0$ với mọi $a$?`, o: [R`Vì các phần tử đều là lũy thừa của $a$`, R`Vì cột 2 bằng $a^3$ lần cột 1 (hai cột tỉ lệ)`, R`Vì ma trận đối xứng`, R`Vì đường chéo chính bằng 0`], a: 1, e: R`$C_2=a^3C_1$ (và $C_3=a^6C_1$) ⇒ Hệ quả 2.` },
    { id: "m21", t: "d5", q: R`(Bài 9) Định thức cấp 5 có các dòng là chữ số của $20604, 53227, 25755, 20927, 78421$. Lập luận nào chứng minh nó chia hết cho 17?`, o: [R`Cộng $10^4C_1+10^3C_2+10^2C_3+10C_4$ vào $C_5$ (định thức không đổi) thì cột 5 gồm 5 số đó, đều chia hết cho 17`, R`Tổng các phần tử chia hết cho 17`, R`Có hai dòng tỉ lệ`, R`Đường chéo chính có tích chia hết cho 17`], a: 0, e: R`Sau biến đổi 3, cột cuối là $17\cdot(1212,3131,1515,1231,4613)$; đưa 17 ra ngoài (D2), phần còn lại là định thức nguyên. Thật vậy $\det=-952=-56\cdot17$.` },
    { id: "m22", t: "d6", q: R`(Ví dụ tr. 70) $\begin{vmatrix}3&5&7&2\\1&2&3&4\\-2&-3&3&2\\1&3&5&4\end{vmatrix}$ bằng`, o: [R`$70$`, R`$-70$`, R`$-80$`, R`$0$`], a: 1, e: R`Đổi chỗ $D_1,D_2$ (đổi dấu), khử về tam giác đường chéo $1,-1,7,-10$ ⇒ $-(1)(-1)(7)(-10)=-70$.` },
    { id: "m23", t: "d6", q: R`(Bài 8) Định thức $\begin{vmatrix}1&2&3&4\\-1&0&3&4\\-1&-2&0&4\\-1&-2&-3&0\end{vmatrix}$ bằng`, o: [R`$24$`, R`$0$`, R`$10$`, R`$-24$`], a: 0, e: R`Cộng dòng 1 vào các dòng còn lại: tam giác với đường chéo $1,2,3,4$ ⇒ $4!=24$.` },
    { id: "m24", t: "d7", q: R`(Bài 1) $\begin{vmatrix}2&1&-1&2\\3&0&0&1\\2&1&2&0\\3&1&1&2\end{vmatrix}$ bằng`, o: [R`$9$`, R`$-9$`, R`$-15$`, R`$3$`], a: 1, e: R`Khai triển dòng 2: $-3\cdot4+1\cdot3=-9$.` },
    { id: "m25", t: "d7", q: R`Khi khai triển định thức, phần tử ở dòng 2, cột 3 mang dấu`, o: [R`$+$`, R`$-$`, R`cùng dấu với $a_{23}$`, R`luôn dương`], a: 1, e: R`$(-1)^{2+3}=-1$.` },
    { id: "m26", t: "d8", q: R`Định thức Vandermonde $V(1,2,3,4)$ bằng`, o: [R`$12$`, R`$24$`, R`$6$`, R`$0$`], a: 0, e: R`$\prod_{i\lt j}(x_j-x_i)=(1)(2)(3)(1)(2)(1)=12$.` },
    { id: "m27", t: "d8", q: R`(Bài 7) Định thức cấp $n$ có $1+a_i$ trên đường chéo, các phần tử khác của cột $j$ bằng $a_j$, bằng`, o: [R`$1+a_1+\cdots+a_n$`, R`$(1+a_1)\cdots(1+a_n)$`, R`$a_1a_2\cdots a_n$`, R`$1$`], a: 0, e: R`Cộng mọi cột vào cột 1, đưa $1+\sum a_i$ ra ngoài, trừ dòng 1 cho các dòng ⇒ tam giác đường chéo 1.` },
    { id: "m28", t: "d8", q: R`(Bài 8) $\begin{vmatrix}a_0&a_1&\cdots&a_n\\-x&x&\cdots&0\\\vdots&\ddots&\ddots&\vdots\\0&\cdots&-x&x\end{vmatrix}$ (cấp $n+1$) bằng`, o: [R`$x^n(a_0+a_1+\cdots+a_n)$`, R`$x^na_0$`, R`$(-x)^n(a_0+\cdots+a_n)$`, R`$x^{n+1}$`], a: 0, e: R`Đi từ phải sang trái: $C_n+C_{n+1}$, rồi $C_{n-1}+C_n$, …, $C_1+C_2$ (biến đổi 3): mỗi cột thành tổng các cột từ nó về sau; dòng $i\ge2$ chỉ còn $x$ ở cột $i$, ô $(1,1)$ thành $a_0+\cdots+a_n$ ⇒ tam giác trên, $\det=x^n(a_0+\cdots+a_n)$.` },
    { id: "m29", t: "d9", q: R`(Bài 10) $A=\begin{pmatrix}a&b&c&d\\-b&a&-d&c\\-c&d&a&-b\\-d&-c&b&a\end{pmatrix}$. $\det A$ bằng`, o: [R`$(a^2+b^2+c^2+d^2)^2$`, R`$a^2+b^2+c^2+d^2$`, R`$-(a^2+b^2+c^2+d^2)^2$`, R`$a^4+b^4+c^4+d^4$`], a: 0, e: R`$A\,{}^tA=sI_4$, $s=a^2+b^2+c^2+d^2$ ⇒ $(\det A)^2=s^4$; tại $a=1,b=c=d=0$ có $\det=1>0$ ⇒ $\det A=s^2$.` },
    { id: "m30", t: "d9", q: R`$M=\begin{pmatrix}A&O\\C&D\end{pmatrix}$ với $A,D$ vuông, $\det A=2$, $\det D=-3$. $\det M$ bằng`, o: [R`$-1$`, R`$-6$`, R`$6$`, R`không xác định được vì chưa biết $C$`], a: 1, e: R`Bài 11: $\det M=\det A\det D$, không phụ thuộc $C$.` },
    { id: "m31", t: "d10", q: R`(Bài 13) Nghịch đảo của $\begin{pmatrix}0&1\\2&0\end{pmatrix}$ là`, o: [R`$\begin{pmatrix}0&\frac12\\1&0\end{pmatrix}$`, R`$\begin{pmatrix}0&1\\\frac12&0\end{pmatrix}$`, R`$\begin{pmatrix}0&-1\\-2&0\end{pmatrix}$`, R`$\begin{pmatrix}0&2\\1&0\end{pmatrix}$`], a: 0, e: R`$\det=-2$, $\operatorname{adj}=\begin{pmatrix}0&-1\\-2&0\end{pmatrix}$ ⇒ $A^{-1}=-\frac12\operatorname{adj}A$.` },
    { id: "m32", t: "d10", q: R`Ma trận phụ hợp của $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ là`, o: [R`$\begin{pmatrix}d&-c\\-b&a\end{pmatrix}$`, R`$\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`, R`$\begin{pmatrix}a&-b\\-c&d\end{pmatrix}$`, R`$\begin{pmatrix}-d&b\\c&-a\end{pmatrix}$`], a: 1, e: R`Bảng phần phụ $\begin{pmatrix}d&-c\\-b&a\end{pmatrix}$, <b>chuyển vị</b> được $\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Phương án A là bảng chưa chuyển vị.` },
    { id: "m33", t: "d11", q: R`(Bài 14) $\begin{pmatrix}1&x&x^2\\1&1&1\\1&3&9\end{pmatrix}$ khả nghịch khi và chỉ khi`, o: [R`$x\neq0$`, R`$x\neq1$ và $x\neq3$`, R`$x\neq\pm1$`, R`với mọi $x$`], a: 1, e: R`Vandermonde: $\det=V(x,1,3)=(1-x)(3-x)(3-1)=2(x-1)(x-3)$.` },
    { id: "m34", t: "d11", q: R`(Bài 14) $\begin{pmatrix}x&1\\-1&x\end{pmatrix}$ khả nghịch khi`, o: [R`$x\neq0$`, R`$x\neq\pm1$`, R`mọi $x\in\mathbb R$`, R`không có $x$ nào`], a: 2, e: R`$\det=x^2+1>0$ với mọi $x$ thực.` },
    { id: "m35", t: "d12", q: R`Hệ Cramer $Ax=b$ có nghiệm`, o: [R`$x_i=\dfrac{\det A}{\det A_i}$`, R`$x_i=\dfrac{\det A_i}{\det A}$`, R`$x_i=\det A_i\det A$`, R`$x_i=\dfrac{\det A_{ii}}{\det A}$`], a: 1, e: R`Từ $x_i\det A=\det A_i$ (mục 4.2); $A_i$ là $A$ thay cột $i$ bởi $b$. (Giáo trình tr. 74 in ngược phân số.)` },
    { id: "m36", t: "d12", q: R`Đa thức bậc hai có đồ thị qua $(1,2),(2,3),(3,6)$ là`, o: [R`$x^2-2x+3$`, R`$x^2+1$`, R`$2x^2-5x+5$`, R`$x^2-x+2$`], a: 0, e: R`Cramer với $\det A=2$: $a=3$, $b=-2$, $c=1$. Thử: $P(2)=4-4+3=3$ ✔.` },
    { id: "m37", t: "d13", q: R`Hạng của $\begin{pmatrix}1&2&3&4\\5&6&7&8\\6&8&10&12\end{pmatrix}$ là`, o: [R`$1$`, R`$2$`, R`$3$`, R`$4$`], a: 1, e: R`Tử thức $\begin{vmatrix}1&2\\5&6\end{vmatrix}=-4\neq0$; dòng 3 = dòng 1 + dòng 2 nên mọi tử thức cấp 3 bằng 0.` },
    { id: "m38", t: "d13", q: R`Với $m=6$, hạng của $\begin{pmatrix}1&2&3\\2&4&m\\1&1&1\end{pmatrix}$ là`, o: [R`$1$`, R`$2$`, R`$3$`, R`$0$`], a: 1, e: R`$\det=m-6=0$ nên hạng $\lt3$; tử thức $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$ ⇒ hạng 2.` },
    { id: "m39", t: "d14", q: R`Diện tích hình bình hành tạo bởi $a_1=(3,1,0)$, $a_2=(1,3,2)$ là`, o: [R`$2\sqrt{26}$`, R`$\sqrt{80}$`, R`$8$`, R`$104$`], a: 0, e: R`$\det\begin{pmatrix}10&6\\6&14\end{pmatrix}=104$, $\sqrt{104}=2\sqrt{26}$.` },
    { id: "m40", t: "d14", q: R`$T(x_1,x_2,x_3)=(x_1+x_3,\ 2x_2,\ 2x_1+5x_3)$. Ảnh của hình lập phương cạnh $c$ (dựng trên $ce_1,ce_2,ce_3$) có thể tích`, o: [R`$c^3$`, R`$6c^3$`, R`$10c^3$`, R`$6c$`], a: 1, e: R`$|\det A|=|2\cdot(5-2)|=6$ ⇒ $V=6c^3$ (mục 4.5).` },
    { id: "m41", t: "d14", q: R`Trong $\mathbb R^2$, cơ sở $(e_2,e_1)$ so với cơ sở chính tắc $(e_1,e_2)$ là`, o: [R`cùng hướng`, R`ngược hướng`, R`không so sánh được`, R`trùng nhau`], a: 1, e: R`Ma trận chuyển $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ có $\det=-1\lt0$.` },
    { id: "m42", t: "d14", q: R`Định thức Wronskian của $\{e^x,e^{2x}\}$ là`, o: [R`$e^{3x}$`, R`$0$`, R`$2e^{3x}$`, R`$-e^{3x}$`], a: 0, e: R`$\begin{vmatrix}e^x&e^{2x}\\e^x&2e^{2x}\end{vmatrix}=2e^{3x}-e^{3x}=e^{3x}\neq0$ ⇒ ĐLTT.` }
  ];

  /* ---------------- ĐÚNG / SAI ---------------- */
  C.tf = [
    { id: "tf1", t: "d1", stem: R`Về hoán vị và ký số:`, items: [
      { s: R`Hoán vị đồng nhất $1\,2\,\cdots\,n$ là hoán vị chẵn.`, a: true, e: R`Không có nghịch thế ⇒ $\epsilon=+1$.` },
      { s: R`Hoán vị $2\,1\,3$ có đúng 1 nghịch thế.`, a: true, e: R`Chỉ có $(2,1)$.` },
      { s: R`Hoán vị $4\,3\,2\,1$ là hoán vị lẻ.`, a: false, e: R`Có $\binom42=6$ nghịch thế (chẵn) ⇒ $\epsilon=+1$.` },
      { s: R`Hợp của hai hoán vị lẻ là một hoán vị chẵn.`, a: true, e: R`$\epsilon(\sigma\circ\sigma')=(-1)(-1)=1$.` }
    ]},
    { id: "tf2", t: "d2", stem: R`Về cách tính định thức cấp nhỏ:`, items: [
      { s: R`Quy tắc Sarrus áp dụng được cho định thức cấp 4.`, a: false, e: R`Cấp 4 có $24$ hạng tử; Sarrus chỉ cho 8 tích.` },
      { s: R`Định thức ma trận tam giác dưới bằng tích các phần tử đường chéo.`, a: true, e: R`Do $\det{}^tA=\det A$ và chuyển vị của tam giác dưới là tam giác trên.` },
      { s: R`$\begin{vmatrix}1&2\\3&4\end{vmatrix}=-2$.`, a: true, e: R`$4-6=-2$.` },
      { s: R`Định thức cấp $n$ là tổng của $n^2$ hạng tử.`, a: false, e: R`Là tổng của $n!$ hạng tử.` }
    ]},
    { id: "tf3", t: "d3", stem: R`(Bài 2) $A=(a_1\ a_2\ a_3\ a_4)$ cấp 4, $\det A=3$.`, items: [
      { s: R`$\det(2a_1\ a_2\ a_4\ a_3)=-6$.`, a: true, e: R`Nhân 2 và đổi dấu.` },
      { s: R`$\det(a_1+2a_2\ a_2\ a_3\ a_4)=3$.`, a: true, e: R`Cộng bội cột khác: không đổi.` },
      { s: R`$\det(2a_1-a_2\ \ 2a_2-a_3\ \ a_3\ \ a_4)=4$.`, a: false, e: R`Bằng $4\cdot3=12$.` },
      { s: R`$\det(a_2\ a_1\ a_3\ a_4)=3$.`, a: false, e: R`Đổi chỗ hai cột ⇒ $-3$.` }
    ]},
    { id: "tf4", t: "d4", stem: R`(Bài 4) $A,B,C$ là các ma trận vuông cùng cấp.`, items: [
      { s: R`$\det(A+B)=\det A+\det B$.`, a: false, e: R`$A=B=I_2$: $4\neq2$.` },
      { s: R`Nếu $AB=AC$ và $\det A\neq0$ thì $B=C$.`, a: true, e: R`$A$ khả nghịch, nhân trái với $A^{-1}$.` },
      { s: R`Nếu $A^k=O$ với $k\in\mathbb N$ nào đó thì $\det A=0$.`, a: true, e: R`$(\det A)^k=\det O=0$.` },
      { s: R`Nếu $AB=I$ thì $BA=I$.`, a: true, e: R`$\det A\det B=1$ ⇒ $A$ khả nghịch ⇒ $B=A^{-1}$.` }
    ]},
    { id: "tf5", t: "d4", stem: R`(Bài 5) $A,B$ vuông cấp $n$, $\lambda$ là số, $P$ khả nghịch.`, items: [
      { s: R`$\det(\lambda A)=\lambda^n\det A$.`, a: true, e: R`(D2) cho từng cột.` },
      { s: R`$\det({}^tA-\lambda I)=\det(A-\lambda I)$.`, a: true, e: R`$\,{}^tA-\lambda I={}^t(A-\lambda I)$ và mục 2.1.` },
      { s: R`$\det(P^{-1}AP-\lambda I)=\det(A-\lambda I)$.`, a: true, e: R`$P^{-1}AP-\lambda I=P^{-1}(A-\lambda I)P$.` },
      { s: R`$\det(A+\lambda I)=\det A+\lambda^n$.`, a: false, e: R`$A=I_2$, $\lambda=1$: $\det2I_2=4\neq1+1$.` }
    ]},
    { id: "tf6", t: "d5", stem: R`(Bài 6, 9) Xét các định thức đặc biệt:`, items: [
      { s: R`$\begin{vmatrix}a+1&a+4&a+7\\a+2&a+5&a+8\\a+3&a+6&a+9\end{vmatrix}=0$ với mọi $a$.`, a: true, e: R`$C_3-C_2=C_2-C_1$.` },
      { s: R`$\begin{vmatrix}a&4a&7a\\2a&5a&8a\\3a&6a&9a\end{vmatrix}=0$ chỉ khi $a=0$.`, a: false, e: R`Bằng $a^3\begin{vmatrix}1&4&7\\2&5&8\\3&6&9\end{vmatrix}=0$ với mọi $a$.` },
      { s: R`$\begin{vmatrix}a&a^4&a^7\\a^2&a^5&a^8\\a^3&a^6&a^9\end{vmatrix}=0$ vì có hai cột tỉ lệ.`, a: true, e: R`$C_2=a^3C_1$.` },
      { s: R`Định thức cấp 5 ở Bài 9 bằng $-952$.`, a: true, e: R`$-952=-56\cdot17$ (kiểm tra bằng SymPy).` }
    ]},
    { id: "tf7", t: "d6", stem: R`Về tính định thức bằng biến đổi sơ cấp:`, items: [
      { s: R`Đổi chỗ dòng 2 lần để được tam giác có đường chéo $1,2,3$ thì $\det A=6$.`, a: true, e: R`$(-1)^2\cdot6=6$.` },
      { s: R`Chia một dòng cho 2 thì định thức không đổi.`, a: false, e: R`Định thức chia cho 2.` },
      { s: R`Định thức ở ví dụ tr. 70 bằng $-70$.`, a: true, e: R`Xem mục 3.1.` },
      { s: R`Thuật toán khử Gauss cần cỡ $n!$ phép tính.`, a: false, e: R`Cỡ $n^3$; khai triển mới cần cỡ $n!$.` }
    ]},
    { id: "tf8", t: "d7", stem: R`Về khai triển theo dòng, cột:`, items: [
      { s: R`Phần tử ở ô $(3,1)$ mang dấu $+$.`, a: true, e: R`$(-1)^{4}=1$.` },
      { s: R`$\det A=\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$ với mọi dòng $i$ cố định.`, a: true, e: R`Mục 3.2.` },
      { s: R`$\sum_ja_{1j}\tilde a_{2j}=\det A$.`, a: false, e: R`Bằng 0: đó là định thức của ma trận có dòng 2 thay bằng dòng 1 (hai dòng bằng nhau).` },
      { s: R`Định thức ở ví dụ 3.2a bằng $-187$.`, a: true, e: R`$-2(-8)\cdot17+9(-3)\cdot17$.` }
    ]},
    { id: "tf9", t: "d8", stem: R`Về Vandermonde và định thức truy hồi:`, items: [
      { s: R`$V(x,y,z)=(y-x)(z-x)(z-y)$.`, a: true, e: R`Giáo trình in $(y-z)$ ở cuối là lỗi in.` },
      { s: R`$V(1,2,3)=2$.`, a: true, e: R`$(1)(2)(1)=2$.` },
      { s: R`$V(1,1,2)\neq0$.`, a: false, e: R`Hai giá trị trùng nhau ⇒ hai dòng bằng nhau ⇒ 0.` },
      { s: R`Với $\alpha=2$, $\beta=1$, định thức $D_2$ của ví dụ 3.2b bằng $7$.`, a: true, e: R`$D_2=(\alpha+\beta)^2-\alpha\beta=9-2=7=\frac{2^3-1^3}{2-1}$.` }
    ]},
    { id: "tf10", t: "d9", stem: R`(Bài 10, 11) Ma trận khối và ma trận đặc biệt:`, items: [
      { s: R`$\det\begin{pmatrix}A&O\\C&D\end{pmatrix}=\det A\det D$ ($A,D$ vuông).`, a: true, e: R`Bài 11.` },
      { s: R`$\det\begin{pmatrix}A&B\\C&D\end{pmatrix}=\det A\det D-\det B\det C$ luôn đúng.`, a: false, e: R`$A=D=O$, $B=C=I_2$: $1\neq-1$.` },
      { s: R`Với $A$ ở Bài 10: $A\,{}^tA=(a^2+b^2+c^2+d^2)I_4$.`, a: true, e: R`Các dòng trực giao, cùng độ dài bình phương.` },
      { s: R`Với $A$ ở Bài 10: $\det A=-(a^2+b^2+c^2+d^2)^2$.`, a: false, e: R`Tại $a=1$, $b=c=d=0$: $\det I=1>0$ ⇒ dấu $+$.` }
    ]},
    { id: "tf11", t: "d10", stem: R`Về ma trận phụ hợp và ma trận ngược:`, items: [
      { s: R`$A$ khả nghịch khi và chỉ khi $\det A\neq0$.`, a: true, e: R`Mệnh đề 4.1.` },
      { s: R`$\operatorname{adj}A=(\tilde a_{ij})$ (không cần chuyển vị).`, a: false, e: R`$\operatorname{adj}A={}^t(\tilde a_{ij})$.` },
      { s: R`$A\operatorname{adj}A=(\det A)I_n$.`, a: true, e: R`Tính chất mục 4.1.` },
      { s: R`(Bài 13) $\begin{pmatrix}1&2&3\\1&-1&4\\1&1&2\end{pmatrix}$ có định thức bằng 4.`, a: true, e: R`$1(-2-4)-2(2-4)+3(1+1)=-6+4+6=4$.` }
    ]},
    { id: "tf12", t: "d11", stem: R`(Bài 14) Ma trận chứa tham số $x$ (thực):`, items: [
      { s: R`$\begin{pmatrix}2&x\\x&2\end{pmatrix}$ khả nghịch $\iff x\neq\pm2$.`, a: true, e: R`$\det=4-x^2$.` },
      { s: R`$\begin{pmatrix}2&x&0\\-x&2&x\\0&-x&2\end{pmatrix}$ khả nghịch với mọi $x$.`, a: true, e: R`$\det=4x^2+8>0$.` },
      { s: R`$\begin{pmatrix}\sin x&0&\cos x\\0&1&0\\-\cos x&0&\sin x\end{pmatrix}$ có định thức $\sin^2x-\cos^2x$.`, a: false, e: R`Bằng $\sin^2x+\cos^2x=1$.` },
      { s: R`Ma trận ngược của ma trận ở ý trên là ma trận chuyển vị của nó.`, a: true, e: R`Các cột trực chuẩn: $A\,{}^tA=I$.` }
    ]},
    { id: "tf13", t: "d12", stem: R`Về công thức Cramer và nội suy:`, items: [
      { s: R`Công thức Cramer áp dụng được cho mọi hệ có số phương trình bằng số ẩn.`, a: false, e: R`Cần thêm $\det A\neq0$.` },
      { s: R`Nghiệm hệ Cramer: $x_i=\dfrac{\det A}{\det A_i}$.`, a: false, e: R`Đúng là $\det A_i/\det A$ (giáo trình in ngược).` },
      { s: R`Parabol qua $(1,2),(2,3),(3,6)$ là $y=x^2-2x+3$.`, a: true, e: R`Ví dụ tr. 74.` },
      { s: R`Qua 3 điểm có hoành độ đôi một khác nhau luôn có duy nhất một đa thức bậc $\le2$.`, a: true, e: R`Vandermonde $\neq0$.` }
    ]},
    { id: "tf14", t: "d13", stem: R`Về hạng và tử thức:`, items: [
      { s: R`$\operatorname{rank}\begin{pmatrix}1&2&3&4\\5&6&7&8\\6&8&10&12\end{pmatrix}=2$.`, a: true, e: R`Ví dụ tr. 75.` },
      { s: R`Chỉ cần <b>một</b> tử thức cấp 3 bằng 0 là đủ kết luận hạng $\le2$.`, a: false, e: R`Phải mọi tử thức cấp 3 (hoặc mọi tử thức bao quanh một tử thức cấp 2 khác 0).` },
      { s: R`Hạng của ma trận bằng số dòng độc lập tuyến tính.`, a: true, e: R`Hệ quả mục 4.3.` },
      { s: R`$A$ cấp 3 có $\det A\neq0$ thì $\operatorname{rank}A=3$.`, a: true, e: R`Tử thức cấp 3 (chính $\det A$) khác 0.` }
    ]},
    { id: "tf15", t: "d14", stem: R`Về ý nghĩa hình học và Wronskian:`, items: [
      { s: R`Hình bình hành tạo bởi $(3,1,0)$, $(1,3,2)$ có diện tích $2\sqrt{26}$.`, a: true, e: R`$\sqrt{104}$.` },
      { s: R`$T(x)=Ax$ nhân mọi thể tích với $|\det A|$.`, a: true, e: R`$V(T(P))=|\det A|V(P)$.` },
      { s: R`Nếu Wronskian của hệ hàm bằng 0 tại mọi điểm thì hệ phụ thuộc tuyến tính.`, a: false, e: R`Phản ví dụ của giáo trình: $\{\sin^2x,|\sin x|\sin x,\sin x\}$.` },
      { s: R`Biến đổi tuyến tính có $\det\lt0$ bảo toàn hướng.`, a: false, e: R`$\det\lt0$: đảo hướng.` }
    ]}
  ];

  /* ---------------- TRẢ LỜI NGẮN ---------------- */
  C.short = [
    { id: "s1", t: "d1", q: R`Hoán vị $5\,3\,1\,4\,2$ có bao nhiêu nghịch thế?`, ans: 7, e: R`$4+2+0+1=7$.` },
    { id: "s2", t: "d1", q: R`Hoán vị $5\,4\,3\,2\,1$ có bao nhiêu nghịch thế?`, ans: 10, e: R`Mọi cặp đều là nghịch thế: $\binom52=10$.` },
    { id: "s3", t: "d2", q: R`(Bài 1) Tính $\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}$.`, ans: -11, e: R`Sarrus: $-5-6$.` },
    { id: "s4", t: "d7", q: R`(Bài 1) Tính $\begin{vmatrix}2&1&-1&2\\3&0&0&1\\2&1&2&0\\3&1&1&2\end{vmatrix}$.`, ans: -9, e: R`Khai triển dòng 2.` },
    { id: "s5", t: "d3", q: R`(Bài 2a) $\det A=3$. Tính $\det(2a_1\ a_2\ a_4\ a_3)$.`, ans: -6, e: R`$2\cdot(-1)\cdot3$.` },
    { id: "s6", t: "d3", q: R`(Bài 2b) $\det A=3$. Tính $\det(a_1+2a_2\ a_2\ a_3\ a_4)$.`, ans: 3, e: R`Không đổi.` },
    { id: "s7", t: "d3", q: R`(Bài 2c) $\det A=3$. Tính $\det(2a_1-a_2\ \ 2a_2-a_3\ \ a_3\ \ a_4)$.`, ans: 12, e: R`$4\cdot3$.` },
    { id: "s8", t: "d4", q: R`(Bài 3) $A\in Mat_K(4)$, $\det A=2$. Tính $\det(3A)$.`, ans: 162, e: R`$3^4\cdot2$.` },
    { id: "s9", t: "d4", q: R`(Bài 3) $\det A=2$, $\det B=3$. Tính $\det(AB^2A^{-1})$.`, ans: 9, e: R`$(\det B)^2$.` },
    { id: "s10", t: "d4", q: R`(Bài 3) $A,B\in Mat_K(4)$, $\det A=2$, $\det B=3$. Tính $\det\big(2(AB)^{-1}\big)$ (làm tròn 2 chữ số thập phân).`, ans: 2.67, tol: 0.006, e: R`$\frac{16}{6}=\frac83\approx2{,}67$.` },
    { id: "s11", t: "d6", q: R`(Ví dụ tr. 70) Tính $\begin{vmatrix}3&5&7&2\\1&2&3&4\\-2&-3&3&2\\1&3&5&4\end{vmatrix}$.`, ans: -70, e: R`Mục 3.1.` },
    { id: "s12", t: "d7", q: R`(Ví dụ 3.2a) Tính $\begin{vmatrix}1&2&3&4\\12&0&0&5\\11&0&0&6\\10&9&8&7\end{vmatrix}$.`, ans: -187, e: R`Khai triển cột 2.` },
    { id: "s13", t: "d6", q: R`(Bài 8) Tính định thức thứ nhất của Bài 8 với $n=5$.`, ans: 120, e: R`$n!=120$.` },
    { id: "s14", t: "d8", q: R`(Bài 7) Với $n=3$, $a_1=1$, $a_2=2$, $a_3=3$, định thức bằng bao nhiêu?`, ans: 7, e: R`$1+1+2+3$.` },
    { id: "s15", t: "d8", q: R`Tính định thức Vandermonde $V(1,2,3,4)$.`, ans: 12, e: R`$1\cdot2\cdot3\cdot1\cdot2\cdot1$.` },
    { id: "s16", t: "d5", q: R`(Bài 9) Định thức cấp 5 bằng bao nhiêu?`, ans: -952, e: R`$-56\cdot17$.` },
    { id: "s17", t: "d9", q: R`(Bài 10) Với $a=b=c=d=1$, $\det A$ bằng bao nhiêu?`, ans: 16, e: R`$(1+1+1+1)^2$.` },
    { id: "s18", t: "d10", q: R`(Bài 13) Phần tử ở dòng 1, cột 1 của nghịch đảo $\begin{pmatrix}1&1&2\\2&-1&3\\-1&4&0\end{pmatrix}^{-1}$ là bao nhiêu?`, ans: 12, e: R`$\tilde a_{11}/\det A=(-12)/(-1)$.` },
    { id: "s19", t: "d10", q: R`(Bài 13) Phần tử ở dòng 1, cột 3 của $\begin{pmatrix}1&2&3\\1&-1&4\\1&1&2\end{pmatrix}^{-1}$ là bao nhiêu (số thập phân)?`, ans: 2.75, tol: 0.006, e: R`$\tilde a_{31}/\det A=\frac{11}{4}$.` },
    { id: "s20", t: "d11", q: R`(Bài 14) Tổng các giá trị $x$ làm $\begin{pmatrix}1&x&x^2\\1&1&1\\1&3&9\end{pmatrix}$ không khả nghịch là bao nhiêu?`, ans: 4, e: R`$x=1$ hoặc $x=3$.` },
    { id: "s21", t: "d11", q: R`(Bài 14) Tính $\det\begin{pmatrix}2&x&0\\-x&2&x\\0&-x&2\end{pmatrix}$ tại $x=1$.`, ans: 12, e: R`$4x^2+8$.` },
    { id: "s22", t: "d12", q: R`Hệ $2x-y+z=3$, $x+y+z=6$, $x-y+2z=5$: tính $\det A_2$ (thay cột 2 bởi vế phải).`, ans: 10, e: R`$y=\det A_2/\det A=10/5=2$.` },
    { id: "s23", t: "d12", q: R`Gọi $P$ là đa thức bậc hai qua $(1,2),(2,3),(3,6)$. Tính $P(4)$.`, ans: 11, e: R`$P(x)=x^2-2x+3$.` },
    { id: "s24", t: "d13", q: R`Giá trị $m$ nào làm $\begin{pmatrix}1&2&3\\2&4&m\\1&1&1\end{pmatrix}$ có hạng nhỏ hơn 3?`, ans: 6, e: R`$\det=m-6$.` },
    { id: "s25", t: "d14", q: R`Bình phương diện tích hình bình hành tạo bởi $(3,1,0)$, $(1,3,2)$ là bao nhiêu?`, ans: 104, e: R`$\det G=140-36$.` },
    { id: "s26", t: "d14", q: R`Thể tích khối hộp tạo bởi $(1,0,1)$, $(1,1,0)$, $(0,1,1)$ là bao nhiêu?`, ans: 2, e: R`$|\det|=2$.` },
    { id: "s27", t: "d10", q: R`$A$ cấp 3, $\det A=-2$. Tính $\det(\operatorname{adj}A)$.`, ans: 4, e: R`$(\det A)^{2}$.` }
  ];

  /* ---------------- TỰ LUẬN ---------------- */
  C.essay = [
    { id: "e1", src: "Bài 1 — Giáo trình", t: "d7", q: R`Tính $$\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}\qquad\begin{vmatrix}2&1&-1&2\\3&0&0&1\\2&1&2&0\\3&1&1&2\end{vmatrix}$$`,
      hints: [R`Cấp 3: quy tắc Sarrus.`, R`Cấp 4: dòng 2 có hai số 0 — khai triển theo dòng 2.`] },
    { id: "e2", src: "Bài 2 — Giáo trình", t: "d3", q: R`Cho $A=(a_1\ a_2\ a_3\ a_4)$ là $4\times4$ ma trận (với các cột $a_1,a_2,a_3,a_4$). Giả sử $\det A=3$. Tính $\det B$, nếu<br>a) $B=(2a_1\ a_2\ a_4\ a_3)$ &nbsp; b) $B=(a_1+2a_2\ a_2\ a_3\ a_4)$ &nbsp; c) $B=(2a_1-a_2\ \ 2a_2-a_3\ \ a_3\ \ a_4)$.`,
      hints: [R`a) (D2) và (D3).`, R`b) Biến đổi 3 không đổi định thức.`, R`c) Cộng cột 3 vào cột 2, rồi $\frac12$ cột 2 vào cột 1.`] },
    { id: "e3", src: "Bài 3 — Giáo trình", t: "d4", q: R`Cho $A,B\in Mat_K(4)$. Giả sử $\det A=2$, $\det B=3$. Tính $\det3A$, $\det AB^2A^{-1}$, $\det(2(AB)^{-1})$.`,
      hints: [R`$\det(\lambda A)=\lambda^4\det A$ với cấp 4.`, R`$\det(AB)=\det A\det B$, $\det A^{-1}=1/\det A$.`] },
    { id: "e4", src: "Bài 4 — Giáo trình", t: "d4", q: R`Cho $A,B,C$ là các ma trận vuông cùng cấp. Các phát biểu sau đúng hay sai:<br>a) $\det(A+B)=\det A+\det B$.<br>b) Nếu $AB=AC$ và $\det A\neq0$, thì $B=C$.<br>c) Nếu tồn tại $k\in\mathbf N$ sao cho $A^k=O$, thì $\det A=0$.<br>d) Nếu $AB=I$, thì $BA=I$.`,
      hints: [R`a) Thử $A=B=I_2$.`, R`b), d) $\det A\neq0$ ⇒ $A$ khả nghịch (mục 4.1).`, R`c) $\det(A^k)=(\det A)^k$.`] },
    { id: "e5", src: "Bài 5 — Giáo trình", t: "d4", q: R`Cho $A$, $B$ là các ma trận vuông cấp $n$, và $\lambda$ là số. Chứng minh công thức sau:<br>a) $\det(\lambda A)=\lambda n\det A$.<br>b) $\det({}^tA-\lambda I)=\det(A-\lambda I)$.<br>c) $\det(A-\lambda I)=\det(P^{-1}AP-\lambda I)$, với $P$ là ma trận khả nghịch.`,
      hints: [R`a) Đề in thiếu dấu mũ: công thức đúng là $\lambda^n\det A$; dùng (D2) cho từng cột.`, R`b) $\,{}^tA-\lambda I={}^t(A-\lambda I)$.`, R`c) $P^{-1}AP-\lambda I=P^{-1}(A-\lambda I)P$.`] },
    { id: "e6", src: "Bài 6 — Giáo trình", t: "d5", q: R`Chứng minh với mọi $a$, các định thức sau bằng không $$\begin{vmatrix}a+1&a+4&a+7\\a+2&a+5&a+8\\a+3&a+6&a+9\end{vmatrix}\qquad\begin{vmatrix}a&4a&7a\\2a&5a&8a\\3a&6a&9a\end{vmatrix}\qquad\begin{vmatrix}a&a^4&a^7\\a^2&a^5&a^8\\a^3&a^6&a^9\end{vmatrix}$$`,
      hints: [R`Định thức 1: hiệu các cột liên tiếp bằng nhau.`, R`Định thức 2: đưa $a$ ra ngoài từng cột, các cột còn lại lập cấp số cộng.`, R`Định thức 3: cột 2 bằng $a^3$ lần cột 1.`] },
    { id: "e7", src: "Bài 7 — Giáo trình", t: "d8", q: R`Tính định thức sau bằng cách phân tích thành tổng $$\begin{vmatrix}1+a_1&a_2&a_3&\cdots&a_n\\a_1&1+a_2&a_3&\cdots&a_n\\a_1&a_2&1+a_3&\cdots&a_n\\\vdots&\vdots&\vdots&&\vdots\\a_1&a_2&a_3&\cdots&1+a_n\end{vmatrix}$$`,
      hints: [R`Mỗi cột $j$ là $e_j+a_j\mathbf 1$ với $\mathbf 1=(1,\dots,1)$; tách theo (D1).`, R`Mọi định thức chứa hai lần cột $\mathbf 1$ (tỉ lệ) đều bằng 0.`, R`Cách khác: cộng mọi cột vào cột 1.`] },
    { id: "e8", src: "Bài 8 — Giáo trình", t: "d6", q: R`Tính các định thức sau sau khi biến đổi về dạng tam giác: $$\begin{vmatrix}1&2&3&\cdots&n\\-1&0&3&\cdots&n\\-1&-2&0&\cdots&n\\\vdots&\vdots&\vdots&&\vdots\\-1&-2&-3&\cdots&0\end{vmatrix}\qquad\begin{vmatrix}a_0&a_1&a_2&\cdots&a_n\\-x&x&0&\cdots&0\\0&-x&x&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\0&0&0&\cdots&x\end{vmatrix}$$`,
      hints: [R`Định thức 1: cộng dòng 1 vào mọi dòng khác.`, R`Định thức 2: đi từ phải sang trái — cộng cột cuối vào cột kề trước, rồi cột vừa được (mới) vào cột kề trước nữa… để khử các $-x$.`] },
    { id: "e9", src: "Bài 9 — Giáo trình", t: "d5", q: R`Chứng minh định thức sau chia hết cho 17 $$\begin{vmatrix}2&0&6&0&4\\5&3&2&2&7\\2&5&7&5&5\\2&0&9&2&7\\7&8&4&2&1\end{vmatrix}$$ HD: Để ý các dòng, chẳng hạn $20604=2.10^5+0.10^4+6.10^3+0.10^2+4$ chia hết cho 17.`,
      hints: [R`Lưu ý: số mũ trong HD in lệch một bậc — đúng là $20604=2\cdot10^4+0\cdot10^3+6\cdot10^2+0\cdot10+4$.`, R`Thay $C_5$ bởi $10^4C_1+10^3C_2+10^2C_3+10C_4+C_5$ (biến đổi 3).`, R`Đưa thừa số 17 của cột 5 ra ngoài (D2).`] },
    { id: "e10", src: "Bài 10 — Giáo trình", t: "d9", q: R`Cho $$A=\begin{pmatrix}a&b&c&d\\-b&a&-d&c\\-c&d&a&-b\\-d&-c&b&a\end{pmatrix}.$$ Tính $A\,{}^tA$. Suy ra $\det A$.`,
      hints: [R`Phần tử $(i,j)$ của $A\,{}^tA$ là tích vô hướng dòng $i$ với dòng $j$.`, R`$(\det A)^2=\det(A\,{}^tA)$; xét dấu bằng $a=1$, $b=c=d=0$ (hoặc tính hệ số của $a^4$).`] },
    { id: "e11", src: "Bài 11 — Giáo trình", t: "d9", q: R`Cho ma trận chia khối dạng $M=\begin{pmatrix}A&O\\C&D\end{pmatrix}$, trong đó $A,D$ là các ma trận vuông. Chứng minh $\det M=\det A\det D$.<br>Tìm ví dụ ma trận cấp 4 chia khối $M=\begin{pmatrix}A&B\\C&D\end{pmatrix}$ (với $A,B,C,D$ là các ma trận vuông cấp 2), mà $\det M\neq\det A\det D-\det B\det C$.`,
      hints: [R`Quy nạp theo cấp của $A$: khai triển theo dòng 1 (dòng 1 của $M$ chỉ có phần tử trong khối $A$).`, R`Hoặc: Laplace (mục 3.3) theo $k$ dòng đầu.`, R`Ví dụ: $A=D=O$, $B=C=I_2$.`] },
    { id: "e12", src: "Bài 12 — Giáo trình", t: "d10", q: R`Cho $A$ là ma trận tam giác trên, khả nghịch. Chứng minh $A^{-1}$ cũng là ma trận tam giác trên.`,
      hints: [R`$A^{-1}=\frac1{\det A}\operatorname{adj}A$; cần chứng minh $(\operatorname{adj}A)_{ij}=\tilde a_{ji}=0$ khi $i>j$.`, R`Khi $j\lt i$, ma trận $A_{ji}$ (bỏ dòng $j$, cột $i$) là tam giác trên có một số 0 trên đường chéo.`] },
    { id: "e13", src: "Bài 13 — Giáo trình", t: "d10", q: R`Tìm ma trận nghịch đảo các ma trận sau: $$\begin{pmatrix}0&1\\2&0\end{pmatrix}\qquad\begin{pmatrix}1&1&2\\2&-1&3\\-1&4&0\end{pmatrix}\qquad\begin{pmatrix}1&2&3\\1&-1&4\\1&1&2\end{pmatrix}$$`,
      hints: [R`Tính $\det$, lập bảng phần phụ, chuyển vị, chia cho $\det$.`, R`Kiểm tra lại bằng $AA^{-1}=I$.`] },
    { id: "e14", src: "Bài 14 — Giáo trình", t: "d11", q: R`Với giá trị thực nào của $x$, để ma trận sau khả nghịch. Tính ma trận ngược trong các trường hợp đó $$\begin{pmatrix}x&1\\-1&x\end{pmatrix}\quad\begin{pmatrix}2&x\\x&2\end{pmatrix}\quad\begin{pmatrix}2&x&0\\-x&2&x\\0&-x&2\end{pmatrix}\quad\begin{pmatrix}1&x&x^2\\1&1&1\\1&3&9\end{pmatrix}\quad\begin{pmatrix}\sin x&0&\cos x\\0&1&0\\-\cos x&0&\sin x\end{pmatrix}$$`,
      hints: [R`Tính $\det$ theo $x$; khả nghịch $\iff\det\neq0$.`, R`Ma trận thứ 4 là Vandermonde của $x,1,3$.`, R`$A^{-1}=\frac1{\det A}\operatorname{adj}A$.`] },
    { id: "lt1", src: "Bài tập trong lý thuyết — mục 4.1 (tr. 73)", t: "d10", q: R`Tính $\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}^{-1}$.`,
      hints: [R`$\det A=4$.`, R`Ma trận đối xứng nên $\operatorname{adj}A$ cũng đối xứng.`] },
    { id: "lt2", src: "Câu hỏi trong lý thuyết — mục 4.6 (tr. 79)", t: "d14", q: R`Hệ hàm $\{\sin^2x,\ |\sin x|\sin x,\ \sin x\}$ với $x\in[-1,1]$, tuy có wronskian bằng không, nhưng cũng độc lập tuyến tính. (Có mâu thuẫn gì không? Tại sao?)`,
      hints: [R`Trên $[0,1]$ hai hàm đầu bằng nhau; trên $[-1,0]$ chúng đối nhau.`, R`Thử $x$ và $-x$ trong đẳng thức $a\sin^2x+b|\sin x|\sin x+c\sin x=0$.`, R`Tiêu chuẩn Wronskian là điều kiện đủ, không phải điều kiện cần.`] },
    { id: "x1", src: "Bổ sung", t: "d1", q: R`Tìm số nghịch thế và ký số của $\sigma=2\,4\,1\,5\,3$. Hạng tử $a_{21}a_{42}a_{13}a_{54}a_{35}$ có mặt trong định thức cấp 5 với dấu gì? Hạng tử $a_{12}a_{21}a_{33}a_{44}a_{55}$ thì sao?`,
      hints: [R`Đếm số nhỏ hơn đứng sau mỗi số.`, R`Hạng tử $a_{\sigma(1)1}\cdots a_{\sigma(5)5}$ có dấu $\epsilon(\sigma)$.`] },
    { id: "x2", src: "Bổ sung", t: "d8", q: R`Tính $\begin{vmatrix}1&1&1&1\\1&2&4&8\\1&3&9&27\\1&4&16&64\end{vmatrix}$ và $\begin{vmatrix}1&a&a^2\\1&b&b^2\\1&c&c^2\end{vmatrix}$; khi nào định thức thứ hai bằng 0?`,
      hints: [R`Đây là định thức Vandermonde $V(1,2,3,4)$ và $V(a,b,c)$.`, R`$\prod_{i\lt j}(x_j-x_i)$.`] },
    { id: "x3", src: "Bổ sung", t: "d12", q: R`Giải hệ phương trình bằng công thức Cramer: $\begin{cases}2x-y+z=3\\x+y+z=6\\x-y+2z=5\end{cases}$.`,
      hints: [R`Tính $\det A$ trước; nếu khác 0 thì là hệ Cramer.`, R`$A_i$: thay cột $i$ bởi $(3,6,5)$.`] },
    { id: "x4", src: "Bổ sung", t: "d13", q: R`Tìm hạng của $A=\begin{pmatrix}1&2&3\\2&4&m\\1&1&1\end{pmatrix}$ theo tham số $m$ bằng phương pháp tử thức.`,
      hints: [R`Tính $\det A$ theo $m$.`, R`Khi $\det A=0$, tìm một tử thức cấp 2 khác 0.`] },
    { id: "x5", src: "Bổ sung", t: "d14", q: R`Trong $\mathbb R^3$ cho $u=(1,0,1)$, $v=(1,1,0)$, $w=(0,1,1)$. a) Bộ ba $(u,v,w)$ thuận hay nghịch? b) Tính thể tích khối hộp và thể tích tứ diện dựng trên $u,v,w$. c) Tính diện tích hình bình hành dựng trên $u,v$ bằng ma trận Gram.`,
      hints: [R`Dấu của $\det(u,v,w)$ (mục 4.4).`, R`Thể tích khối hộp $|\det|$, tứ diện bằng $\frac16$ khối hộp (Chương I).`, R`$G=\begin{pmatrix}\langle u,u\rangle&\langle u,v\rangle\\\langle v,u\rangle&\langle v,v\rangle\end{pmatrix}$.`] },
    { id: "x6", src: "Bổ sung", t: "d8", q: R`Tính định thức cấp $n$: $$D_n=\begin{vmatrix}2&1&0&\cdots&0\\1&2&1&\cdots&0\\0&1&2&\ddots&\vdots\\\vdots&&\ddots&\ddots&1\\0&\cdots&0&1&2\end{vmatrix}.$$`,
      hints: [R`Khai triển theo cột 1 như ví dụ 3.2b: $D_n=2D_{n-1}-D_{n-2}$.`, R`Đây là trường hợp $\alpha=\beta=1$ — công thức $\frac{\alpha^{n+1}-\beta^{n+1}}{\alpha-\beta}$ không dùng được; giải trực tiếp: $D_n-D_{n-1}=D_{n-1}-D_{n-2}$.`] },
    { id: "x7", src: "Bổ sung", t: "d14", q: R`Dùng Wronskian chứng minh các hệ hàm sau độc lập tuyến tính trên $\mathbb R$: a) $\{1,x,x^2\}$; b) $\{e^x,e^{2x},e^{3x}\}$.`,
      hints: [R`a) Ma trận Wronskian tam giác trên.`, R`b) Đưa $e^x,e^{2x},e^{3x}$ ra ngoài từng cột, còn lại Vandermonde $V(1,2,3)$.`] },
    { id: "x8", src: "Bổ sung", t: "d4", q: R`Ma trận vuông $A$ gọi là phản đối xứng nếu $\,{}^tA=-A$. Chứng minh: nếu $A$ phản đối xứng cấp $n$ lẻ thì $\det A=0$. Cho ví dụ ma trận phản đối xứng cấp 2 có định thức khác 0.`,
      hints: [R`Lấy định thức hai vế $\,{}^tA=-A$.`, R`$\det(-A)=(-1)^n\det A$.`] }
  ];
})();
