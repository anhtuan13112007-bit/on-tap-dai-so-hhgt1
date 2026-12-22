/* =========================================================
   CHƯƠNG 0 — NGÂN HÀNG BÀI TẬP
   mcq: trắc nghiệm 4 lựa chọn · tf: đúng/sai (4 ý) · short: trả lời ngắn · essay: tự luận
   Đáp án đã được kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[0];

  /* ---------------- TRẮC NGHIỆM ---------------- */
  C.mcq = [
    { id: "m1", t: "d14", q: R`Tập nào sau đây cùng phép toán đã cho là một <b>nhóm</b>?`, o: [R`$(\mathbb N,+)$`, R`$(\mathbb Z,+)$`, R`$(\mathbb Z,\cdot)$`, R`$(\mathbb Q,\cdot)$`], a: 1,
      e: R`$(\mathbb N,+)$ thiếu phần tử đối; $(\mathbb Z,\cdot)$: $2$ không có nghịch đảo; $(\mathbb Q,\cdot)$: $0$ không có nghịch đảo. Chỉ $(\mathbb Z,+)$ là nhóm (Abel).` },
    { id: "m2", t: "d14", q: R`Với phép cộng và nhân thông thường (hoặc theo lớp đồng dư), tập nào là một <b>trường</b>?`, o: [R`$\mathbb Z$`, R`$\mathbb Z_6$`, R`$\mathbb Q$`, R`$\mathbb N$`], a: 2,
      e: R`$\mathbb Z$: $2^{-1}\notin\mathbb Z$. $\mathbb Z_6$: $[2][3]=[0]$ nên $[2]$ không khả nghịch. $\mathbb N$ không là vành. $\mathbb Q$ là trường.` },
    { id: "m3", t: "d14", q: R`Đặc số của trường $\mathbb Z_7$ là`, o: [R`$0$`, R`$1$`, R`$6$`, R`$7$`], a: 3, e: R`$\underbrace{1+\cdots+1}_{7}=[7]=[0]$ và $7$ là số nhỏ nhất như vậy.` },
    { id: "m4", t: "d14", q: R`Trong $\mathbb Z_5$, nghịch đảo của $[3]$ là`, o: [R`$[2]$`, R`$[3]$`, R`$[4]$`, R`$[1]$`], a: 0, e: R`$[3][2]=[6]=[1]$.` },
    { id: "m5", t: "d14", q: R`Khẳng định nào <b>sai</b>?`, o: [R`Mọi trường đều là vành giao hoán`, R`$(\mathbb Q\setminus\{0\},\cdot)$ là nhóm Abel`, R`Tập các song ánh $X\to X$ với phép hợp luôn là nhóm giao hoán`, R`Phần tử đơn vị của một phép toán (nếu có) là duy nhất`], a: 2,
      e: R`Nhóm các song ánh (phép thế) nói chung <b>không</b> giao hoán khi $|X|\ge3$.` },
    { id: "m6", t: "d1", q: R`Số phức $\dfrac{1-i}{1+i}$ bằng`, o: [R`$i$`, R`$-i$`, R`$1$`, R`$-1$`], a: 1, e: R`$\dfrac{(1-i)^2}{2}=\dfrac{-2i}{2}=-i$.` },
    { id: "m7", t: "d1", q: R`$i^{2026}$ bằng`, o: [R`$1$`, R`$-1$`, R`$i$`, R`$-i$`], a: 1, e: R`$2026=4\cdot506+2$ ⇒ $i^{2026}=i^2=-1$.` },
    { id: "m8", t: "d1", q: R`$\dfrac{2-5i}{3+4i}$ bằng`, o: [R`$\dfrac{-14-23i}{25}$`, R`$\dfrac{26+7i}{25}$`, R`$\dfrac{-14+23i}{25}$`, R`$\dfrac{-14-23i}{7}$`], a: 0, e: R`Nhân tử và mẫu với $3-4i$: $\dfrac{6-8i-15i+20i^2}{25}=\dfrac{-14-23i}{25}$.` },
    { id: "m9", t: "d2", q: R`Modul của $z=3-4i$ là`, o: [R`$7$`, R`$1$`, R`$5$`, R`$25$`], a: 2, e: R`$\sqrt{9+16}=5$.` },
    { id: "m10", t: "d2", q: R`Argument chính của $z=-1+i$ là`, o: [R`$\frac\pi4$`, R`$-\frac\pi4$`, R`$\frac{3\pi}4$`, R`$-\frac{3\pi}4$`], a: 2, e: R`$z$ ở góc phần tư II, $\tan\varphi=-1$ ⇒ $\varphi=\frac{3\pi}4$.` },
    { id: "m11", t: "d2", q: R`Argument chính của $z=-1-i\sqrt3$ là`, o: [R`$\frac{2\pi}3$`, R`$-\frac{2\pi}3$`, R`$\frac{4\pi}3$`, R`$-\frac{\pi}3$`], a: 1, e: R`Góc phần tư III, $\cos\varphi=-\frac12$, $\sin\varphi=-\frac{\sqrt3}2$ ⇒ $\varphi=-\frac{2\pi}3$. ($\frac{4\pi}{3}$ đúng là một argument nhưng không thuộc $(-\pi,\pi]$.)` },
    { id: "m12", t: "d2", q: R`Dạng lượng giác của $\sqrt3-i$ là`, o: [R`$2\left(\cos(-\frac\pi3)+i\sin(-\frac\pi3)\right)$`, R`$2\left(\cos(-\frac\pi6)+i\sin(-\frac\pi6)\right)$`, R`$2\left(\cos\frac{\pi}6+i\sin\frac{\pi}6\right)$`, R`$4\left(\cos(-\frac\pi6)+i\sin(-\frac\pi6)\right)$`], a: 1,
      e: R`$r=2$, $\cos\varphi=\frac{\sqrt3}2,\ \sin\varphi=-\frac12$ ⇒ $\varphi=-\frac\pi6$. <i>(Giáo trình trang 5 in $-\frac\pi3$ là nhầm.)</i>` },
    { id: "m13", t: "d3", q: R`$(1+i)^8$ bằng`, o: [R`$16$`, R`$-16$`, R`$16i$`, R`$8$`], a: 0, e: R`$(1+i)^2=2i$ ⇒ $(1+i)^8=(2i)^4=16$.` },
    { id: "m14", t: "d3", q: R`Công thức de Moivre là`, o: [R`$(r(\cos\varphi+i\sin\varphi))^n=nr(\cos n\varphi+i\sin n\varphi)$`, R`$(r(\cos\varphi+i\sin\varphi))^n=r^n(\cos^n\varphi+i\sin^n\varphi)$`, R`$(r(\cos\varphi+i\sin\varphi))^n=r^n(\cos n\varphi+i\sin n\varphi)$`, R`$(r(\cos\varphi+i\sin\varphi))^n=r(\cos n\varphi+i\sin n\varphi)$`], a: 2, e: R`Modul mũ $n$, góc nhân $n$.` },
    { id: "m15", t: "d3", q: R`$\left(-\frac12+i\frac{\sqrt3}2\right)^{24}$ bằng`, o: [R`$-1$`, R`$1$`, R`$\omega$`, R`$2^{24}$`], a: 1, e: R`Số này là $e^{2\pi i/3}$ ⇒ mũ 24 là $e^{16\pi i}=1$.` },
    { id: "m16", t: "d4", q: R`Số nghiệm phức phân biệt của phương trình $z^6=-27$ là`, o: [R`$1$`, R`$2$`, R`$3$`, R`$6$`], a: 3, e: R`$-27\neq0$ có đúng 6 căn bậc 6.` },
    { id: "m17", t: "d4", q: R`Trên mặt phẳng phức, các căn bậc $n$ ($n\ge3$) của một số phức $z\ne0$ là`, o: [R`các điểm nằm trên một đường thẳng`, R`các đỉnh của một đa giác đều $n$ cạnh tâm $O$`, R`các điểm nằm trên trục thực`, R`$n$ điểm trùng nhau`], a: 1, e: R`Chúng cùng modul $\sqrt[n]r$ và cách nhau góc $\frac{2\pi}n$.` },
    { id: "m18", t: "d4", q: R`Nghiệm nào <b>không</b> phải nghiệm của $z^3+1=0$?`, o: [R`$-1$`, R`$\frac12+i\frac{\sqrt3}2$`, R`$\frac12-i\frac{\sqrt3}2$`, R`$-\frac12+i\frac{\sqrt3}2$`], a: 3, e: R`$-\frac12+i\frac{\sqrt3}2=e^{2\pi i/3}$ có lập phương bằng $1$, không phải $-1$.` },
    { id: "m19", t: "d6", q: R`Tổng tất cả các căn bậc 7 của đơn vị bằng`, o: [R`$7$`, R`$1$`, R`$0$`, R`$-1$`], a: 2, e: R`Theo Viète cho $z^7-1$ (hệ số $z^6$ bằng 0), tổng các nghiệm bằng 0.` },
    { id: "m20", t: "d7", q: R`Dư của phép chia $X^4-2X^3+4X^2-6X+8$ cho $X-1$ là`, o: [R`$0$`, R`$5$`, R`$-5$`, R`$21$`], a: 1, e: R`Định lý Bézout: dư $=P(1)=1-2+4-6+8=5$.` },
    { id: "m21", t: "d7", q: R`Cho $\deg P=3$, $\deg Q=4$ (trên một trường). Khi đó $\deg(PQ)$ bằng`, o: [R`$12$`, R`$4$`, R`$7$`, R`$1$`], a: 2, e: R`$\deg(PQ)=\deg P+\deg Q$.` },
    { id: "m22", t: "d12", q: R`Cho $P\in\mathbb R[X]$ có $P(2+i)=0$. Khẳng định nào <b>chắc chắn</b> đúng?`, o: [R`$P$ chia hết cho $X^2-4X+5$`, R`$P$ chia hết cho $X^2+4X+5$`, R`$P$ có nghiệm thực $2$`, R`$\deg P$ lẻ`], a: 0, e: R`$2-i$ cũng là nghiệm ⇒ $(X-2-i)(X-2+i)=X^2-4X+5$ chia hết $P$.` },
    { id: "m23", t: "d12", q: R`Một đa thức hệ số thực bậc 5 luôn`, o: [R`có 5 nghiệm thực`, R`có ít nhất một nghiệm thực`, R`không có nghiệm thực`, R`có đúng 2 nghiệm phức không thực`], a: 1, e: R`Nghiệm không thực đi theo cặp, bậc lẻ ⇒ còn ít nhất một nghiệm thực.` },
    { id: "m24", t: "d11", q: R`Nghiệm hữu tỉ của $2X^3+X-3$ là`, o: [R`$1$`, R`$-1$`, R`$\frac32$`, R`$\frac12$`], a: 0, e: R`Ứng viên $\pm1,\pm3,\pm\frac12,\pm\frac32$. $P(1)=2+1-3=0$.` },
    { id: "m25", t: "d8", q: R`$\gcd(X^2-1,\ X^2-3X+2)$ (đơn hệ) là`, o: [R`$1$`, R`$X+1$`, R`$X-1$`, R`$X-2$`], a: 2, e: R`$X^2-1=(X-1)(X+1)$, $X^2-3X+2=(X-1)(X-2)$.` },
    { id: "m26", t: "d13", q: R`Dạng phân tích phân thức đơn giản trên $\mathbb R$ của $\dfrac{1}{X^2(X+1)}$ là`, o: [R`$\frac AX+\frac B{X+1}$`, R`$\frac AX+\frac B{X^2}+\frac C{X+1}$`, R`$\frac{AX+B}{X^2}+\frac{C}{(X+1)^2}$`, R`$\frac A{X^2}+\frac B{X+1}$`], a: 1, e: R`Nghiệm $0$ bội 2 cần đủ $\frac AX+\frac B{X^2}$; nghiệm $-1$ đơn cho $\frac C{X+1}$.` },
    { id: "m27", t: "d12", q: R`Phân tích $X^4+1$ thành nhân tử bất khả quy trên $\mathbb R$:`, o: [R`$(X^2+1)^2$`, R`$(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$`, R`$(X-1)(X+1)(X^2+1)$`, R`$X^4+1$ bất khả quy trên $\mathbb R$`], a: 1, e: R`$X^4+1=(X^2+1)^2-2X^2$.` },
    { id: "m28", t: "d7", q: R`$x=1$ là nghiệm bội mấy của $X^3-3X+2$?`, o: [R`$1$`, R`$2$`, R`$3$`, R`không phải nghiệm`], a: 1, e: R`$X^3-3X+2=(X-1)^2(X+2)$.` },
    { id: "m29", t: "d9", q: R`Với phương trình $x^3-3x+2=0$ có nghiệm $x_1,x_2,x_3$, giá trị $(x_1-x_2)^2(x_1-x_3)^2(x_2-x_3)^2$ là`, o: [R`$0$`, R`$108$`, R`$-108$`, R`$216$`], a: 0, e: R`$-4p^3-27q^2=-4(-27)-27\cdot4=0$ (phương trình có nghiệm kép $x=1$).` },
    { id: "m30", t: "d10", q: R`Khi giải $x^3-6x+9=0$ bằng Cardano, $u^3$ và $v^3$ là nghiệm của`, o: [R`$t^2+9t+8=0$`, R`$t^2-9t+8=0$`, R`$t^2+9t-8=0$`, R`$t^2-6t+9=0$`], a: 0, e: R`$t^2+qt-\frac{p^3}{27}=t^2+9t+8$ ⇒ $t=-1,-8$ ⇒ $u=-1,v=-2$, $x=-3$.` },
    { id: "m31", t: "d13", q: R`Trong phân tích $\dfrac{X^2+1}{X(X^2-1)}=\dfrac AX+\dfrac B{X-1}+\dfrac C{X+1}$, giá trị $A$ là`, o: [R`$1$`, R`$-1$`, R`$0$`, R`$2$`], a: 1, e: R`$A=\frac{P(0)}{Q'(0)}=\frac{1}{3\cdot0^2-1}=-1$.` },
    { id: "m32", t: "d5", q: R`$\cos^3x$ bằng`, o: [R`$\frac{3\cos x+\cos3x}4$`, R`$\frac{3\cos x-\cos3x}4$`, R`$\frac{\cos x+3\cos3x}4$`, R`$\frac{3\sin x-\sin 3x}4$`], a: 0, e: R`$\cos3x=4\cos^3x-3\cos x$.` }
  ];

  /* ---------------- ĐÚNG / SAI ---------------- */
  C.tf = [
    { id: "tf1", t: "d2", stem: R`Cho số phức $z=1+i\sqrt3$.`, items: [
      { s: R`$|z|=2$.`, a: true, e: R`$\sqrt{1+3}=2$.` },
      { s: R`$\arg z=\frac\pi6$.`, a: false, e: R`$\cos\varphi=\frac12,\sin\varphi=\frac{\sqrt3}2$ ⇒ $\varphi=\frac\pi3$.` },
      { s: R`$z^3=-8$.`, a: true, e: R`$2^3(\cos\pi+i\sin\pi)=-8$.` },
      { s: R`$z\bar z=4$.`, a: true, e: R`$z\bar z=|z|^2=4$.` } ] },
    { id: "tf2", t: "d14", stem: R`Xét các cấu trúc đại số sau.`, items: [
      { s: R`$(\mathbb Z,+)$ là một nhóm Abel.`, a: true, e: R`Kết hợp, có 0, có số đối, giao hoán.` },
      { s: R`$(\mathbb Q\setminus\{0\},\cdot)$ là một nhóm.`, a: true, e: R`Mọi số hữu tỉ khác 0 có nghịch đảo hữu tỉ.` },
      { s: R`$\mathbb Z_4$ là một trường.`, a: false, e: R`$[2][2]=[0]$ ⇒ $[2]$ không khả nghịch.` },
      { s: R`$\operatorname{char}\mathbb R=1$.`, a: false, e: R`$\operatorname{char}\mathbb R=0$.` } ] },
    { id: "tf3", t: "d4", stem: R`Xét phương trình $z^4=1$ trên $\mathbb C$.`, items: [
      { s: R`Phương trình có đúng 4 nghiệm phân biệt.`, a: true, e: R`$1\neq0$ có đúng 4 căn bậc 4.` },
      { s: R`Các nghiệm là $1,-1,i,-i$.`, a: true, e: R`$\cos\frac{k\pi}2+i\sin\frac{k\pi}2$, $k=0..3$.` },
      { s: R`Tổng các nghiệm bằng $4$.`, a: false, e: R`Tổng bằng $0$.` },
      { s: R`Tích các nghiệm bằng $1$.`, a: false, e: R`$1\cdot(-1)\cdot i\cdot(-i)=-1$; theo Viète $(-1)^4\cdot\frac{-1}{1}=-1$.` } ] },
    { id: "tf4", t: "d11", stem: R`Cho $P(X)=X^3-6X^2+15X-14$.`, items: [
      { s: R`$P(2)=0$.`, a: true, e: R`$8-24+30-14=0$.` },
      { s: R`$P(X)=(X-2)(X^2-4X+7)$.`, a: true, e: R`Chia Horner cho $X-2$: $1,-4,7\,|\,0$.` },
      { s: R`$P$ có 3 nghiệm thực.`, a: false, e: R`$X^2-4X+7$ có $\Delta'=4-7<0$.` },
      { s: R`Hai nghiệm không thực của $P$ là $2\pm i\sqrt3$.`, a: true, e: R`$X=2\pm\sqrt{-3}=2\pm i\sqrt3$.` } ] },
    { id: "tf5", t: "d7", stem: R`Chia $P=2X^4-3X^3+4X^2-5X+6$ cho $D=X^2-3X+1$.`, items: [
      { s: R`Thương có bậc 2.`, a: true, e: R`$4-2=2$.` },
      { s: R`Thương là $2X^2-3X+11$.`, a: false, e: R`Thương đúng là $2X^2+3X+11$.` },
      { s: R`Dư là $25X-5$.`, a: true, e: R`$P-D(2X^2+3X+11)=25X-5$.` },
      { s: R`Dư có bậc 2.`, a: false, e: R`Dư phải có bậc $<\deg D=2$; ở đây bậc 1.` } ] },
    { id: "tf6", t: "d6", stem: R`Cho $\omega=\cos\frac{2\pi}3+i\sin\frac{2\pi}3$.`, items: [
      { s: R`$\omega^3=1$.`, a: true, e: R`De Moivre: $\cos2\pi+i\sin2\pi=1$.` },
      { s: R`$1+\omega+\omega^2=0$.`, a: true, e: R`Tổng các căn bậc 3 của đơn vị.` },
      { s: R`$\bar\omega=\omega^2$.`, a: true, e: R`$\bar\omega=\omega^{-1}=\omega^2$ vì $|\omega|=1$.` },
      { s: R`$\omega^{2027}=\omega$.`, a: false, e: R`$2027\equiv2\pmod3$ ⇒ $\omega^{2027}=\omega^2\neq\omega$.` } ] },
    { id: "tf7", t: "d12", stem: R`Cho $P\in\mathbb R[X]$ có bậc 4, nhận $1+i$ và $2$ làm nghiệm (đơn).`, items: [
      { s: R`$1-i$ cũng là nghiệm của $P$.`, a: true, e: R`Đa thức thực: nghiệm đi theo cặp liên hợp.` },
      { s: R`$P$ chia hết cho $X^2-2X+2$.`, a: true, e: R`$(X-1-i)(X-1+i)=X^2-2X+2$.` },
      { s: R`$P$ có thể có 3 nghiệm thực phân biệt.`, a: false, e: R`Đã có 2 nghiệm không thực ⇒ tối đa 2 nghiệm thực.` },
      { s: R`$P$ có ít nhất 2 nghiệm thực (kể cả bội).`, a: true, e: R`$P=(X^2-2X+2)(X-2)(aX+b)$ ⇒ còn một nghiệm thực $-b/a$.` } ] },
    { id: "tf8", t: "d13", stem: R`Cho $f=\dfrac{X^2+1}{X(X^2-1)}$.`, items: [
      { s: R`Mẫu có 3 nghiệm đơn $0,1,-1$.`, a: true, e: R`$X(X-1)(X+1)$.` },
      { s: R`Hệ số ứng với $\frac1X$ là $\frac{P(0)}{Q'(0)}=-1$.`, a: true, e: R`$Q'=3X^2-1$, $Q'(0)=-1$.` },
      { s: R`$f=-\frac1X+\frac1{X-1}+\frac1{X+1}$.`, a: true, e: R`Hệ số tại $1$: $\frac{2}{2}=1$; tại $-1$: $\frac{2}{2}=1$.` },
      { s: R`Phần nguyên $A(X)$ của $f$ khác $0$.`, a: false, e: R`$\deg P=2<3=\deg Q$ ⇒ $A=0$.` } ] },
    { id: "tf9", t: "d4", stem: R`Xét phương trình $z^3=-1$.`, items: [
      { s: R`$z=-1$ là một nghiệm.`, a: true, e: R`$(-1)^3=-1$.` },
      { s: R`Hai nghiệm còn lại là $\frac12\pm i\frac{\sqrt3}2$.`, a: true, e: R`$z^3+1=(z+1)(z^2-z+1)$.` },
      { s: R`Ba nghiệm nằm trên đường tròn đơn vị.`, a: true, e: R`Modul đều bằng $\sqrt[3]{1}=1$.` },
      { s: R`Ba nghiệm là đỉnh tam giác đều có tâm tại điểm $1$.`, a: false, e: R`Tâm tại gốc $O$.` } ] },
    { id: "tf10", t: "d8", stem: R`Cho $P=X^6-7X^4+8X^3-7X+7$, $Q=3X^5-7X^3+3X^2-7$.`, items: [
      { s: R`$\gcd(P,Q)=X^3+1$.`, a: true, e: R`$P=(X^3+1)(X^3-7X+7)$, $Q=(X^3+1)(3X^2-7)$ và hai thừa số còn lại nguyên tố cùng nhau.` },
      { s: R`$-1$ là nghiệm chung của $P$ và $Q$.`, a: true, e: R`$(-1)^3+1=0$.` },
      { s: R`$\gcd(P,Q)$ có đúng một nghiệm thực.`, a: true, e: R`$X^3+1=(X+1)(X^2-X+1)$.` },
      { s: R`Tồn tại $U,V\in\mathbb R[X]$ để $UP+VQ=1$.`, a: false, e: R`Nếu vậy thì $X^3+1\mid1$, vô lý.` } ] },
    { id: "tf11", t: "d2", stem: R`Với mọi số phức $z,z_1,z_2$:`, items: [
      { s: R`$|z_1z_2|=|z_1||z_2|$.`, a: true, e: R`Mệnh đề 2.4.` },
      { s: R`$|z_1+z_2|=|z_1|+|z_2|$.`, a: false, e: R`Chỉ có bất đẳng thức $\le$; ví dụ $z_1=1,z_2=-1$.` },
      { s: R`$\arg(z_1z_2)=\arg z_1+\arg z_2$ (giá trị chính).`, a: false, e: R`Chỉ đúng modulo $2\pi$: $z_1=z_2=-1$ cho $\arg=\pi+\pi=2\pi\ne0=\arg1$.` },
      { s: R`$z\bar z=|z|^2$.`, a: true, e: R`$(a+ib)(a-ib)=a^2+b^2$.` } ] },
    { id: "tf12", t: "d5", stem: R`Biến đổi lượng giác bằng số phức.`, items: [
      { s: R`$\cos5x=\cos^5x-10\cos^3x\sin^2x+5\cos x\sin^4x$.`, a: true, e: R`Phần thực của $(\cos x+i\sin x)^5$.` },
      { s: R`$\sin^3x=\frac{3\sin x+\sin3x}4$.`, a: false, e: R`Đúng là $\frac{3\sin x-\sin3x}4$.` },
      { s: R`$\cos^4x=\frac{3+4\cos2x+\cos4x}{8}$.`, a: true, e: R`$\frac{(e^{ix}+e^{-ix})^4}{16}=\frac{2\cos4x+8\cos2x+6}{16}$.` },
      { s: R`$\sin2x=2\sin x\cos x$ là phần ảo của $(\cos x+i\sin x)^2$.`, a: true, e: R`$(c+is)^2=c^2-s^2+2ics$.` } ] }
  ];

  /* ---------------- TRẢ LỜI NGẮN ---------------- */
  // ans: số; tol: sai số cho phép; hint: định dạng nhập
  C.short = [
    { id: "s1", t: "d1", q: R`Tìm phần ảo của $(1+2i)(3-i)$.`, ans: 5, e: R`$3-i+6i-2i^2=5+5i$.` },
    { id: "s2", t: "d2", q: R`Tính $\left|\dfrac{3+4i}{1-i}\right|$ (làm tròn đến hàng phần trăm).`, ans: 3.54, tol: 0.006, e: R`$\frac{5}{\sqrt2}\approx3{,}54$.` },
    { id: "s3", t: "d3", q: R`Tìm phần ảo của $(1+i)^{10}$.`, ans: 32, e: R`$(1+i)^{10}=(2i)^5=32i$.` },
    { id: "s4", t: "d3", q: R`Tìm phần thực của $(1+i\sqrt3)^5$.`, ans: 16, e: R`$16-16\sqrt3 i$.` },
    { id: "s5", t: "d14", q: R`Có bao nhiêu phần tử của $\mathbb Z_7$ có nghịch đảo với phép nhân?`, ans: 6, e: R`$\mathbb Z_7$ là trường: mọi phần tử khác $[0]$.` },
    { id: "s6", t: "d14", q: R`Trong $\mathbb Z_7$, $[4]^{-1}=[k]$ với $0\le k\le6$. Tìm $k$.`, ans: 2, e: R`$4\cdot2=8\equiv1\pmod 7$.` },
    { id: "s7", t: "d7", q: R`Tìm dư khi chia $X^4-2X^3+4X^2-6X+8$ cho $X+1$.`, ans: 21, e: R`$P(-1)=1+2+4+6+8=21$.` },
    { id: "s8", t: "d7", q: R`Tính $P(3)$ với $P=2X^4-3X^3+4X^2-5X+6$ (dùng Horner).`, ans: 108, e: R`Horner: $2\to3\to13\to34\to108$.` },
    { id: "s9", t: "d6", q: R`Gọi $\omega_0,\dots,\omega_5$ là các căn bậc 6 của đơn vị. Tính $\omega_0^{12}+\omega_1^{12}+\cdots+\omega_5^{12}$.`, ans: 6, e: R`$6\mid12$ ⇒ mỗi số hạng bằng 1.` },
    { id: "s10", t: "d6", q: R`Với $n=6$, tính $\omega_0^{4}+\omega_1^{4}+\cdots+\omega_5^{4}$.`, ans: 0, e: R`$6\nmid4$ ⇒ tổng bằng 0.` },
    { id: "s11", t: "d9", q: R`Tính $-4p^3-27q^2$ cho phương trình $x^3-6x+9=0$.`, ans: -1323, e: R`$-4(-216)-27\cdot81=864-2187=-1323$.` },
    { id: "s12", t: "d13", q: R`$\dfrac{3X^2+3X}{X^3-3X-2}=\dfrac{A}{X-2}+\dfrac{B}{X+1}$. Tìm $A$.`, ans: 2, e: R`$X^3-3X-2=(X-2)(X+1)^2$, rút gọn $\frac{3X}{(X-2)(X+1)}$; $A=\frac{6}{3}=2$.` },
    { id: "s13", t: "d13", q: R`Trong phân tích $\dfrac{2}{(X-1)(X-2)(X-3)}$, hệ số của $\dfrac1{X-2}$ là bao nhiêu?`, ans: -2, e: R`$\frac{2}{(2-1)(2-3)}=-2$.` },
    { id: "s14", t: "d12", q: R`Đa thức $X^5-1$ có bao nhiêu nghiệm thực?`, ans: 1, e: R`Chỉ có $X=1$; các căn khác không thực.` },
    { id: "s15", t: "d2", q: R`Tính modul của $\left(\dfrac{1+i\sqrt3}{1-i}\right)^{20}$.`, ans: 1024, e: R`$(\frac{2}{\sqrt2})^{20}=2^{10}$.` },
    { id: "s16", t: "d2", q: R`Argument chính của $-1-i\sqrt3$ bằng bao nhiêu <b>độ</b>?`, ans: -120, e: R`$-\frac{2\pi}3=-120^\circ$.` },
    { id: "s17", t: "d9", q: R`Tính tích các nghiệm phức của $2z^3-4z^2+z+6=0$.`, ans: -3, e: R`$(-1)^3\frac{6}{2}=-3$.` },
    { id: "s18", t: "d7", q: R`Chia $X^4-2X^3+4X^2-6X+8$ cho $X-1$. Hệ số của $X^2$ trong thương là?`, ans: -1, e: R`$Q=X^3-X^2+3X-3$.` },
    { id: "s19", t: "d1", q: R`Phần thực của $\dfrac{(1+2i)^3-(1-i)^3}{(3+2i)^3-(2+i)^3}$ (làm tròn 3 chữ số thập phân).`, ans: 0.074, tol: 0.0006, e: R`$=\frac{99+315i}{1346}$ ⇒ $\frac{99}{1346}\approx0{,}074$.` },
    { id: "s20", t: "d3", q: R`Tính $(1+i)^6+(1-i)^6$.`, ans: 0, e: R`$2^{4}\cos\frac{6\pi}{4}=16\cdot0=0$.` },
    { id: "s21", t: "d4", q: R`Modul các nghiệm của $z^6=-27$ bằng $\sqrt{k}$. Tìm $k$.`, ans: 3, e: R`$\sqrt[6]{27}=3^{1/2}$.` },
    { id: "s22", t: "d10", q: R`Nghiệm thực của $x^3+45x-98=0$ là?`, ans: 2, e: R`Cardano: $u=5,v=-3$.` }
  ];

  /* ---------------- TỰ LUẬN ---------------- */
  C.essay = [
    { id: "e1", src: "Bài 1 — Giáo trình", t: "d1",
      q: R`Tìm phần thực và phần ảo của các số phức: $\dfrac{1-i}{1+i}$, $\ \dfrac{(1+2i)^3-(1-i)^3}{(3+2i)^3-(2+i)^3}$, $\ (1+i\sqrt3)^5$, $\ \left(-\frac12\pm i\frac{\sqrt3}2\right)^{24}$, $\ (1+i)^n+(1-i)^n$, $\ \sqrt{3+i\sqrt3}$.`,
      hints: [R`Phép chia: nhân liên hợp mẫu.`, R`Lũy thừa: đổi sang dạng lượng giác rồi dùng de Moivre.`, R`Căn bậc hai: giải $(x+iy)^2=3+i\sqrt3$.`],
      sol: R`<p><b>a)</b> $\dfrac{1-i}{1+i}=\dfrac{(1-i)^2}{(1+i)(1-i)}=\dfrac{-2i}{2}=-i$ ⇒ $\operatorname{Re}=0$, $\operatorname{Im}=-1$.</p>
      <p><b>b)</b> $(1+2i)^3=1+6i-12-8i=-11-2i$; $(1-i)^3=1-3i-3+i=-2-2i$ ⇒ tử $=-9$.<br>
      $(3+2i)^3=27+54i-36-8i=-9+46i$; $(2+i)^3=8+12i-6-i=2+11i$ ⇒ mẫu $=-11+35i$.<br>
      $\dfrac{-9}{-11+35i}=\dfrac{-9(-11-35i)}{121+1225}=\dfrac{99+315i}{1346}$ ⇒ $\operatorname{Re}=\dfrac{99}{1346}$, $\operatorname{Im}=\dfrac{315}{1346}$.</p>
      <p><b>c)</b> $1+i\sqrt3=2\left(\cos\frac\pi3+i\sin\frac\pi3\right)$ ⇒ $(1+i\sqrt3)^5=32\left(\cos\frac{5\pi}3+i\sin\frac{5\pi}3\right)=16-16\sqrt3\,i$.</p>
      <p><b>d)</b> $-\frac12\pm i\frac{\sqrt3}2=\cos\frac{2\pi}3\pm i\sin\frac{2\pi}3$ ⇒ mũ 24: $\cos16\pi\pm i\sin16\pi=1$. $\operatorname{Re}=1,\operatorname{Im}=0$.</p>
      <p><b>e)</b> $1\pm i=\sqrt2\left(\cos\frac\pi4\pm i\sin\frac\pi4\right)$ ⇒ $(1+i)^n+(1-i)^n=2^{n/2}\cdot2\cos\frac{n\pi}4=2^{\frac n2+1}\cos\frac{n\pi}4$. $\operatorname{Re}=2^{\frac n2+1}\cos\frac{n\pi}4$, $\operatorname{Im}=0$.</p>
      <p><b>f)</b> Tìm $w=x+iy$ với $w^2=3+i\sqrt3$: $x^2-y^2=3$, $2xy=\sqrt3$, và $x^2+y^2=|3+i\sqrt3|=2\sqrt3$. Suy ra $x^2=\dfrac{3+2\sqrt3}2$, $y^2=\dfrac{2\sqrt3-3}2$, $xy>0$ nên
      $$\sqrt{3+i\sqrt3}=\pm\left(\sqrt{\tfrac{3+2\sqrt3}{2}}+i\sqrt{\tfrac{2\sqrt3-3}{2}}\right).$$</p>` },
    { id: "e2", src: "Bài 2 — Giáo trình", t: "d2",
      q: R`Tìm modul và argument các số phức: $-1+i$, $\ -1-i\sqrt3$, $\ \left(\dfrac{1+i\sqrt3}{1-i}\right)^{20}$, $\ (1+\cos\varphi+i\sin\varphi)^n$.`,
      hints: [R`Xét góc phần tư.`, R`Thương: chia modul, trừ góc.`, R`$1+\cos\varphi=2\cos^2\frac\varphi2$, $\sin\varphi=2\sin\frac\varphi2\cos\frac\varphi2$.`],
      sol: R`<p><b>a)</b> $|-1+i|=\sqrt2$, góc phần tư II ⇒ $\arg=\frac{3\pi}4$.</p>
      <p><b>b)</b> $|-1-i\sqrt3|=2$, $\cos\varphi=-\frac12,\sin\varphi=-\frac{\sqrt3}2$ ⇒ $\arg=-\frac{2\pi}3$.</p>
      <p><b>c)</b> $\dfrac{1+i\sqrt3}{1-i}=\dfrac{2e^{i\pi/3}}{\sqrt2e^{-i\pi/4}}=\sqrt2e^{i7\pi/12}$ ⇒ mũ 20: modul $2^{10}=1024$, góc $\frac{35\pi}3\equiv-\frac\pi3\pmod{2\pi}$. Vậy $|z|=1024$, $\arg z=-\frac\pi3$ (tức $z=512-512\sqrt3\,i$).</p>
      <p><b>d)</b> $1+\cos\varphi+i\sin\varphi=2\cos\frac\varphi2\left(\cos\frac\varphi2+i\sin\frac\varphi2\right)$ ⇒
      $$(1+\cos\varphi+i\sin\varphi)^n=2^n\cos^n\tfrac\varphi2\left(\cos\tfrac{n\varphi}2+i\sin\tfrac{n\varphi}2\right).$$
      Với $\varphi\in(-\pi,\pi)$ thì $\cos\frac\varphi2>0$: modul $2^n\cos^n\frac\varphi2$, $\operatorname{Arg}=\frac{n\varphi}2+2k\pi$. (Nếu $\cos\frac\varphi2<0$: modul $2^n|\cos\frac\varphi2|^n$, $\operatorname{Arg}=\frac{n\varphi}2+n\pi+2k\pi$; nếu $\varphi=\pi$ thì số bằng 0.)</p>` },
    { id: "e3", src: "Bài 3 — Giáo trình", t: "d4",
      q: R`Tìm mọi nghiệm trong $\mathbb C$: $z^3+1=0$, $\ z^5-1=0$, $\ z^6+27=0$, $\ z^8=\dfrac{1+i}{\sqrt3-i}$.`,
      hints: [R`Đưa vế phải về dạng lượng giác.`, R`$z_k=\sqrt[n]r\,e^{i(\varphi+2k\pi)/n}$.`],
      sol: R`<p><b>a)</b> $z^3=-1=e^{i\pi}$ ⇒ $z_k=e^{i(\pi+2k\pi)/3}$: $\ \frac12+i\frac{\sqrt3}2,\ -1,\ \frac12-i\frac{\sqrt3}2$.</p>
      <p><b>b)</b> $z_k=\cos\frac{2k\pi}5+i\sin\frac{2k\pi}5$, $k=0,\dots,4$.</p>
      <p><b>c)</b> $z^6=-27=27e^{i\pi}$ ⇒ $z_k=\sqrt3\,e^{i(\pi+2k\pi)/6}$, góc $\frac\pi6,\frac\pi2,\frac{5\pi}6,\frac{7\pi}6,\frac{3\pi}2,\frac{11\pi}6$:
      $$\pm\left(\tfrac32+i\tfrac{\sqrt3}2\right),\ \pm i\sqrt3,\ \pm\left(-\tfrac32+i\tfrac{\sqrt3}2\right).$$</p>
      <p><b>d)</b> $\dfrac{1+i}{\sqrt3-i}=\dfrac{\sqrt2e^{i\pi/4}}{2e^{-i\pi/6}}=2^{-1/2}e^{i5\pi/12}$ ⇒ $z_k=2^{-1/16}\left(\cos\left(\frac{5\pi}{96}+\frac{k\pi}4\right)+i\sin\left(\frac{5\pi}{96}+\frac{k\pi}4\right)\right)$, $k=0,\dots,7$.</p>` },
    { id: "e4", src: "Bài 4 — Giáo trình", t: "d5",
      q: R`Biểu diễn $\cos5x,\ \cos8x,\ \sin6x,\ \sin9x$ qua $\cos x,\sin x$.`,
      hints: [R`$\cos nx+i\sin nx=(c+is)^n$ với $c=\cos x,s=\sin x$.`, R`Khai triển nhị thức Newton; $i^k$: số hạng $k$ chẵn vào phần thực, $k$ lẻ vào phần ảo.`],
      sol: R`<p>Đặt $c=\cos x$, $s=\sin x$. $\cos nx=\sum_{k\text{ chẵn}}(-1)^{k/2}\binom nk c^{n-k}s^k$, $\sin nx=\sum_{k\text{ lẻ}}(-1)^{(k-1)/2}\binom nk c^{n-k}s^k$.</p>
      $$\cos5x=c^5-10c^3s^2+5cs^4$$
      $$\cos8x=c^8-28c^6s^2+70c^4s^4-28c^2s^6+s^8$$
      $$\sin6x=6c^5s-20c^3s^3+6cs^5$$
      $$\sin9x=9c^8s-84c^6s^3+126c^4s^5-36c^2s^7+s^9$$
      <p class="muted">(Có thể thay $s^2=1-c^2$ để chỉ còn $\cos x$, ví dụ $\cos5x=16c^5-20c^3+5c$.)</p>` },
    { id: "e5", src: "Bài 5 — Giáo trình", t: "d5",
      q: R`Biểu diễn $\sin^3x,\ \sin^4x,\ \cos^5x,\ \cos^6x$ qua $\cos kx,\ \sin kx$.`,
      hints: [R`$\cos x=\frac{e^{ix}+e^{-ix}}2$, $\sin x=\frac{e^{ix}-e^{-ix}}{2i}$.`, R`Ghép cặp $e^{ikx}\pm e^{-ikx}$.`],
      sol: R`$$\sin^3x=\frac{(e^{ix}-e^{-ix})^3}{-8i}=\frac{3\sin x-\sin3x}4$$
      $$\sin^4x=\frac{(e^{ix}-e^{-ix})^4}{16}=\frac{2\cos4x-8\cos2x+6}{16}=\frac{3-4\cos2x+\cos4x}8$$
      $$\cos^5x=\frac{(e^{ix}+e^{-ix})^5}{32}=\frac{2\cos5x+10\cos3x+20\cos x}{32}=\frac{10\cos x+5\cos3x+\cos5x}{16}$$
      $$\cos^6x=\frac{2\cos6x+12\cos4x+30\cos2x+20}{64}=\frac{10+15\cos2x+6\cos4x+\cos6x}{32}$$` },
    { id: "e6", src: "Bài 6 — Giáo trình", t: "d6",
      q: R`Cho $\omega$ là một căn bậc $n$ của đơn vị. Tính $1+\omega+\cdots+\omega^{n-1}$.`,
      hints: [R`Phân biệt $\omega=1$ và $\omega\ne1$.`],
      sol: R`<p>Nếu $\omega=1$: tổng bằng $n$.</p><p>Nếu $\omega\neq1$: tổng cấp số nhân $\dfrac{1-\omega^n}{1-\omega}=\dfrac{1-1}{1-\omega}=0$.</p>` },
    { id: "e7", src: "Bài 7 — Giáo trình", t: "d6",
      q: R`Gọi $\omega_0,\dots,\omega_{n-1}$ là các căn bậc $n$ của đơn vị. Tính $S=\omega_0^p+\omega_1^p+\cdots+\omega_{n-1}^p$ khi a) $p$ là bội của $n$; b) $p$ không là bội của $n$.`,
      hints: [R`$\omega_k=\omega^k$ với $\omega=e^{2\pi i/n}$, nên $\omega_k^p=(\omega^p)^k$.`],
      sol: R`<p>Đặt $q=\omega^p$. Khi đó $S=\sum_{k=0}^{n-1}q^k$ và $q^n=(\omega^n)^p=1$.</p>
      <p><b>a)</b> $n\mid p$ ⇒ $q=1$ ⇒ $S=n$.</p><p><b>b)</b> $n\nmid p$ ⇒ $q=e^{2\pi ip/n}\neq1$ ⇒ $S=\dfrac{1-q^n}{1-q}=0$.</p>` },
    { id: "e8", src: "Bài 8 — Giáo trình", t: "d7",
      q: R`Tìm thương và dư của phép chia: $2X^4-3X^3+4X^2-5X+6$ cho $X^2-3X+1$; $\ X^4-2X^3+4X^2-6X+8$ cho $X-1$.`,
      hints: [R`Chia – nhân – trừ – hạ.`, R`Chia cho $X-1$: Horner.`],
      sol: R`<p><b>a)</b></p><table class="div-table"><tr><td>$2X^4-3X^3+4X^2-5X+6$</td><td>$-\ 2X^2(X^2-3X+1)$</td></tr><tr><td>$=3X^3+2X^2-5X+6$</td><td>$-\ 3X(X^2-3X+1)$</td></tr><tr><td>$=11X^2-8X+6$</td><td>$-\ 11(X^2-3X+1)$</td></tr><tr><td>$=25X-5$</td><td>dừng (bậc 1 &lt; 2)</td></tr></table>
      <p>Thương $Q=2X^2+3X+11$, dư $R=25X-5$.</p>
      <p><b>b)</b> Horner với $c=1$: hệ số $1,-2,4,-6,8$ → $1,-1,3,-3\,|\,5$. Thương $X^3-X^2+3X-3$, dư $5$.</p>` },
    { id: "e9", src: "Bài 9 — Giáo trình", t: "d8",
      q: R`Tìm UCLN: a) $P=X^6-7X^4+8X^3-7X+7$, $Q=3X^5-7X^3+3X^2-7$; b) $P=X^5+X^4-X^3-3X^2-3X-1$, $Q=X^4-2X^3-X^2-2X-1$.`,
      hints: [R`Chia Euclid liên tiếp; được phép nhân dư với hằng số khác 0.`, R`Câu a: để ý $2X^4-3X^3+2X-3=(2X-3)(X^3+1)$.`],
      sol: R`<p><b>a)</b> $P=\frac X3Q+R_1$ với $R_1=-\frac{14}3X^4+7X^3-\frac{14}3X+7=-\frac73(2X^4-3X^3+2X-3)=-\frac73(2X-3)(X^3+1)$.<br>
      Tiếp: $Q=\left(-\frac{9X}{14}-\frac{27}{28}\right)R_1+R_2$, $R_2=-\frac14(X^3+1)$; và $R_1=\left(\frac{56X}3-28\right)R_2$, dư $0$.<br>
      ⇒ $\gcd(P,Q)=X^3+1$. Kiểm tra: $P=(X^3+1)(X^3-7X+7)$, $Q=(X^3+1)(3X^2-7)$.</p>
      <p><b>b)</b> $P=(X+3)Q+(6X^3+2X^2+4X+2)$; $\ Q=\left(\frac X6-\frac7{18}\right)(6X^3+2X^2+4X+2)-\frac19(8X^2+7X+2)$; tiếp tục chia ta được dư bậc 1 là $\frac{171}{32}X+\frac{45}{16}$ rồi dư hằng số $-\frac{64}{1083}\neq0$.<br>
      ⇒ $\gcd(P,Q)=1$. (Kiểm tra: $P=(X+1)(X^2+X+1)(X^2-X-1)$ và $Q$ không triệt tiêu tại nghiệm nào của $P$: $Q(-1)=3$, $Q(\omega)=-2$, $Q(\phi)=-4\phi-2\ne0$.)</p>` },
    { id: "e10", src: "Bài 10 — Giáo trình", t: "d8",
      q: R`Với các đa thức $P,Q$ ở bài 9, tìm $U,V$ sao cho $UP+VQ=\gcd(P,Q)$.`,
      hints: [R`Dùng bảng truy hồi $U_k,V_k$, hoặc “đi ngược” các phép chia.`],
      sol: R`<p><b>a)</b> Từ $R_1=P-\frac X3Q$ và $R_2=Q-\left(-\frac{9X}{14}-\frac{27}{28}\right)R_1$, với $X^3+1=-4R_2$ ta được
      $$U=-\frac{9}{7}(2X+3)=\frac{-18X-27}{7},\qquad V=\frac{6X^2+9X-28}{7}$$
      và $UP+VQ=X^3+1$.</p>
      <p><b>b)</b> $\gcd=1$, thuật toán Euclid mở rộng cho
      $$U=\frac{19X^3-48X^2+5X-37}{6},\qquad V=-\frac{19X^4+9X^3-25X^2-44X-31}{6}$$
      và $UP+VQ=1$. <span class="muted">(Đã kiểm tra bằng máy: khai triển ra đúng $1$. Có thể kiểm tra lại bằng Phòng thí nghiệm → Euclid.)</span></p>` },
    { id: "e11", src: "Bài 11 — Giáo trình", t: "d9",
      q: R`Chứng minh tổng $S$ và tích $P$ các nghiệm của $a_0z^n+a_1z^{n-1}+\cdots+a_n=0$ là $S=-\frac{a_1}{a_0}$, $P=(-1)^n\frac{a_n}{a_0}$. Suy ra $\sum_{k=1}^{n-1}\cos\frac{2k\pi}n=-1$ và $\sum_{k=1}^{n-1}\sin\frac{2k\pi}n=0$.`,
      hints: [R`$a_0z^n+\cdots+a_n=a_0\prod(z-z_k)$, đồng nhất hệ số.`, R`Áp dụng cho $z^n-1$.`],
      sol: R`<p>Theo định lý cơ bản: $a_0z^n+a_1z^{n-1}+\cdots+a_n=a_0(z-z_1)\cdots(z-z_n)$. Hệ số $z^{n-1}$ vế phải là $-a_0(z_1+\cdots+z_n)$ ⇒ $S=-\frac{a_1}{a_0}$. Hệ số tự do vế phải là $a_0(-1)^nz_1\cdots z_n$ ⇒ $P=(-1)^n\frac{a_n}{a_0}$.</p>
      <p>Áp dụng cho $z^n-1$ ($n\ge2$, $a_1=0$): tổng các nghiệm $\sum_{k=0}^{n-1}\left(\cos\frac{2k\pi}n+i\sin\frac{2k\pi}n\right)=0$. Tách số hạng $k=0$ (bằng $1$) rồi lấy phần thực, phần ảo:
      $\sum_{k=1}^{n-1}\cos\frac{2k\pi}n=-1$, $\sum_{k=1}^{n-1}\sin\frac{2k\pi}n=0$.</p>` },
    { id: "e12", src: "Bài 12 — Giáo trình", t: "d9",
      q: R`Chứng minh nếu $x_1,x_2$ là nghiệm của $ax^2+bx+c=0$ thì $a^2(x_1-x_2)^2=b^2-4ac$.`,
      hints: [R`$(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2$.`],
      sol: R`$$a^2(x_1-x_2)^2=a^2\left[(x_1+x_2)^2-4x_1x_2\right]=a^2\left[\frac{b^2}{a^2}-\frac{4c}{a}\right]=b^2-4ac.$$` },
    { id: "e13", src: "Bài 13 — Giáo trình", t: "d9",
      q: R`Chứng minh nếu $x_1,x_2,x_3$ là nghiệm của $x^3+px+q=0$ thì $(x_1-x_2)^2(x_1-x_3)^2(x_2-x_3)^2=-4p^3-27q^2$.`,
      hints: [R`Đặt $f(x)=x^3+px+q=\prod(x-x_i)$ thì $f'(x_i)=\prod_{j\ne i}(x_i-x_j)$.`, R`$\prod_i f'(x_i)=-\Delta$ với $\Delta$ là vế trái.`, R`$f'(x_i)=3x_i^2+p=\dfrac{-2px_i-3q}{x_i}$ (dùng $x_i^3=-px_i-q$).`],
      sol: R`<p>Gọi $\Delta$ là vế trái. Vì $f'(x_i)=\prod_{j\neq i}(x_i-x_j)$ nên $f'(x_1)f'(x_2)f'(x_3)=(x_1-x_2)(x_1-x_3)(x_2-x_1)(x_2-x_3)(x_3-x_1)(x_3-x_2)=-\Delta$.</p>
      <p><b>Trường hợp $p\neq0,q\ne0$</b> (khi đó $x_i\neq0$): từ $x_i^3=-px_i-q$ có $f'(x_i)=3x_i^2+p=\dfrac{3x_i^3+px_i}{x_i}=\dfrac{-2px_i-3q}{x_i}$. Ta có $x_1x_2x_3=-q$ và với $t=-\frac{3q}{2p}$:
      $$\prod(-2px_i-3q)=(-2p)^3\prod(x_i-t)=-8p^3\cdot(-f(t))=8p^3\left(t^3+pt+q\right)=-27q^3-4p^3q.$$
      Suy ra $\prod f'(x_i)=\dfrac{-27q^3-4p^3q}{-q}=27q^2+4p^3$, nên $\Delta=-4p^3-27q^2$.</p>
      <p><b>Trường hợp $q=0$:</b> nghiệm $0,\pm\sqrt{-p}$: $\Delta=(-p)(-p)(-4p)=-4p^3$ ✔. <b>Trường hợp $p=0$:</b> nghiệm $u,uj,uj^2$ với $u^3=-q$: $\Delta=u^6\left[(1-j)(1-j^2)(j-j^2)\right]^2=q^2\cdot(3\cdot i\sqrt3)^2=-27q^2$ ✔.</p>` },
    { id: "e14", src: "Bài 14 — Giáo trình", t: "d10",
      q: R`Giải trên $\mathbb C$: a) $x^3-6x+9=0$; b) $x^3+45x-98=0$; c) $x^3+9x^2+18x+28=0$; d) $x^3+6x^2+30x+25=0$.`,
      hints: [R`Thử nghiệm nguyên (ước của hệ số tự do) hoặc Cardano.`, R`c) đặt $x=X-3$; d) đặt $x=X-2$.`],
      sol: R`<p><b>a)</b> Cardano $p=-6,q=9$: $\frac{q^2}4+\frac{p^3}{27}=\frac{81}4-8=\frac{49}4$; $u^3=-\frac92+\frac72=-1$, $v^3=-8$ ⇒ $u=-1,v=-2$ ($uv=2=-\frac p3$ ✔). $x=-3$; còn $x^2-3x+3=0$ ⇒ $x=\frac{3\pm i\sqrt3}2$.</p>
      <p><b>b)</b> $p=45,q=-98$: $u^3=125,v^3=-27$ ⇒ $x=2$; $x^2+2x+49=0$ ⇒ $x=-1\pm4\sqrt3\,i$.</p>
      <p><b>c)</b> $x=X-3$: $X^3-9X+28=0$; $\frac{q^2}4+\frac{p^3}{27}=196-27=169$; $u^3=-14+13=-1$, $v^3=-27$ ⇒ $X=-4$, $x=-7$. Chia: $x^2+2x+4=0$ ⇒ $x=-1\pm i\sqrt3$.</p>
      <p><b>d)</b> $x=X-2$: $X^3+18X-19=0$; $\frac{361}4+216=\frac{1225}4$; $u^3=\frac{19}2+\frac{35}2=27$, $v^3=-8$ ⇒ $X=1$, $x=-1$. Chia: $x^2+5x+25=0$ ⇒ $x=\dfrac{-5\pm5\sqrt3\,i}2$.</p>` },
    { id: "e15", src: "Bài 15 — Giáo trình", t: "d10",
      q: R`Giải trên $\mathbb C$: a) $x^4-2x^3+2x^2+4x-8=0$; b) $x^4-x^3-x^2+2x-2=0$.`,
      hints: [R`Không có nghiệm hữu tỉ. Thử nhóm làm xuất hiện nhân tử $x^2-2$.`, R`Hoặc tìm $(x^2+ax+b)(x^2+cx+d)$ với $bd$ bằng hệ số tự do.`],
      sol: R`<p><b>a)</b> $x^4-2x^3+2x^2+4x-8=x^2(x^2-2)-2x(x^2-2)+4(x^2-2)=(x^2-2)(x^2-2x+4)$. Nghiệm: $\pm\sqrt2$, $1\pm i\sqrt3$.</p>
      <p><b>b)</b> $x^4-x^3-x^2+2x-2=x^2(x^2-2)-x(x^2-2)+(x^2-2)=(x^2-2)(x^2-x+1)$. Nghiệm: $\pm\sqrt2$, $\dfrac{1\pm i\sqrt3}2$.</p>` },
    { id: "e16", src: "Bài 16 — Giáo trình", t: "d11",
      q: R`Tìm nghiệm hữu tỉ: $X^3-6X^2+15X-14$; $\ X^5-2X^4-4X^3+4X^2-5X+6$; $\ 10X^4-13X^3+15X^2-18X-24$.`,
      hints: [R`$p\mid a_0$, $q\mid a_n$; thử bằng Horner.`, R`Mẹo loại nhanh: nếu $\frac pq$ là nghiệm thì $(p-q)\mid P(1)$ và $(p+q)\mid P(-1)$.`],
      sol: R`<p><b>a)</b> Ứng viên $\pm1,\pm2,\pm7,\pm14$. $P(2)=0$ ⇒ $P=(X-2)(X^2-4X+7)$, tam thức vô nghiệm thực. Nghiệm hữu tỉ duy nhất: $2$.</p>
      <p><b>b)</b> Ứng viên $\pm1,\pm2,\pm3,\pm6$. $P(1)=0$, $P(3)=0$, $P(-2)=0$ ⇒ $P=(X-1)(X-3)(X+2)(X^2+1)$. Nghiệm hữu tỉ: $1,\ 3,\ -2$.</p>
      <p><b>c)</b> Ứng viên $\pm\frac pq$, $p\mid24$, $q\mid10$. $P(1)=-30$, $P(-1)=32$. Kiểm tra lần lượt (Horner + mẹo loại) thì <b>không ứng viên nào là nghiệm</b> ⇒ đa thức này <b>không có nghiệm hữu tỉ</b>. <span class="muted">(Đã kiểm chứng bằng máy: đa thức bất khả quy trên $\mathbb Q$. Đề giữ nguyên theo giáo trình.)</span></p>` },
    { id: "e17", src: "Bài 17 — Giáo trình", t: "d12",
      q: R`Phân tích thành thừa số bậc 1 hay bậc 2 trên $\mathbb C$ rồi trên $\mathbb R$: $X^4+1$, $X^4-1$, $X^5+1$, $X^5-1$, $X^n+1$, $X^n-1$.`,
      hints: [R`Nghiệm của $X^n-1$: $e^{2k\pi i/n}$; của $X^n+1$: $e^{(2k+1)\pi i/n}$.`, R`Ghép cặp liên hợp: $X^2-2\cos\theta X+1$.`],
      sol: R`<p><b>$X^4+1$:</b> $\mathbb C$: $\prod_{k=0}^{3}\left(X-e^{i(2k+1)\pi/4}\right)$; $\mathbb R$: $(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$.</p>
      <p><b>$X^4-1$:</b> $\mathbb C$: $(X-1)(X+1)(X-i)(X+i)$; $\mathbb R$: $(X-1)(X+1)(X^2+1)$.</p>
      <p><b>$X^5-1$:</b> $\mathbb C$: $\prod_{k=0}^4(X-e^{2k\pi i/5})$; $\mathbb R$: $(X-1)\left(X^2-2\cos\frac{2\pi}5X+1\right)\left(X^2-2\cos\frac{4\pi}5X+1\right)=(X-1)\left(X^2-\frac{\sqrt5-1}2X+1\right)\left(X^2+\frac{\sqrt5+1}2X+1\right)$.</p>
      <p><b>$X^5+1$:</b> $\mathbb R$: $(X+1)\left(X^2-2\cos\frac{\pi}5X+1\right)\left(X^2-2\cos\frac{3\pi}5X+1\right)=(X+1)\left(X^2-\frac{1+\sqrt5}2X+1\right)\left(X^2+\frac{\sqrt5-1}2X+1\right)$.</p>
      <p><b>$X^n-1$:</b> $\mathbb C$: $\prod_{k=0}^{n-1}(X-e^{2k\pi i/n})$. $\mathbb R$: $n$ lẻ: $(X-1)\prod_{k=1}^{(n-1)/2}\left(X^2-2\cos\frac{2k\pi}nX+1\right)$; $n$ chẵn: $(X-1)(X+1)\prod_{k=1}^{n/2-1}\left(X^2-2\cos\frac{2k\pi}nX+1\right)$.</p>
      <p><b>$X^n+1$:</b> $\mathbb C$: $\prod_{k=0}^{n-1}(X-e^{(2k+1)\pi i/n})$. $\mathbb R$: $n$ chẵn: $\prod_{k=0}^{n/2-1}\left(X^2-2\cos\frac{(2k+1)\pi}nX+1\right)$; $n$ lẻ: $(X+1)\prod_{k=0}^{(n-3)/2}\left(X^2-2\cos\frac{(2k+1)\pi}nX+1\right)$.</p>` },
    { id: "e18", src: "Bài 18 — Giáo trình", t: "d13",
      q: R`Cho $f=\dfrac PQ$, $a$ là nghiệm đơn của $Q$. Chứng minh nếu $\dfrac A{X-a}$ là phân thức trong phân tích $f$ thành phân thức đơn giản thì $A=\dfrac{P(a)}{Q'(a)}$.`,
      hints: [R`Viết $Q=(X-a)Q_1$, $Q_1(a)\neq0$.`, R`$Q'=Q_1+(X-a)Q_1'$.`],
      sol: R`<p>Viết $Q=(X-a)Q_1$ với $Q_1(a)\ne0$. Phân tích: $f=\dfrac{A}{X-a}+g$, trong đó $g$ là tổng các phần còn lại, có mẫu không chứa nhân tử $X-a$ (tức $g=\frac{G}{H}$ với $H(a)\neq0$).</p>
      <p>Nhân hai vế với $X-a$: $\dfrac{P}{Q_1}=A+(X-a)g$. Thay $X=a$: $A=\dfrac{P(a)}{Q_1(a)}$.</p>
      <p>Mặt khác $Q'=Q_1+(X-a)Q_1'$ ⇒ $Q'(a)=Q_1(a)$. Vậy $A=\dfrac{P(a)}{Q'(a)}$. $\square$</p>` },
    { id: "e19", src: "Bài 19 — Giáo trình", t: "d13",
      q: R`Phân tích thành phân thức đơn giản (trên $\mathbb C$, rồi $\mathbb R$): $\dfrac{X^2+1}{X(X^2-1)}$, $\dfrac{2}{(X-1)(X-2)(X-3)}$, $\dfrac{X^5-X^3-X^2}{X^2-1}$, $\dfrac{4X^3}{(X^2+1)^2}$, $\dfrac{X^6-X^2+1}{(X-1)^3}$, $\dfrac{3X^2+3X}{X^3-3X-2}$, $\dfrac{X^5}{(X^4-1)^2}$.`,
      hints: [R`Bậc tử ≥ bậc mẫu: chia lấy phần nguyên trước.`, R`$X^3-3X-2=(X-2)(X+1)^2$.`, R`Với $(X-1)^3$: đặt $Y=X-1$ rồi khai triển tử theo $Y$.`],
      sol: R`<p>1) $\dfrac{X^2+1}{X(X^2-1)}=-\dfrac1X+\dfrac1{X-1}+\dfrac1{X+1}$ (trên $\mathbb C$ và $\mathbb R$ như nhau).</p>
      <p>2) $\dfrac{2}{(X-1)(X-2)(X-3)}=\dfrac1{X-1}-\dfrac2{X-2}+\dfrac1{X-3}$.</p>
      <p>3) $\dfrac{X^5-X^3-X^2}{X^2-1}=X^3-1-\dfrac{1}{2(X-1)}+\dfrac1{2(X+1)}$.</p>
      <p>4) $\mathbb R$: $\dfrac{4X^3}{(X^2+1)^2}=\dfrac{4X}{X^2+1}-\dfrac{4X}{(X^2+1)^2}$. $\ \mathbb C$: $\dfrac{2}{X-i}+\dfrac{2}{X+i}+\dfrac{i}{(X-i)^2}-\dfrac{i}{(X+i)^2}$.</p>
      <p>5) Đặt $Y=X-1$: $X^6-X^2+1=Y^6+6Y^5+15Y^4+20Y^3+14Y^2+4Y+1$ ⇒ $\dfrac{X^6-X^2+1}{(X-1)^3}=X^3+3X^2+6X+10+\dfrac{14}{X-1}+\dfrac4{(X-1)^2}+\dfrac1{(X-1)^3}$.</p>
      <p>6) $X^3-3X-2=(X-2)(X+1)^2$, tử $3X(X+1)$ ⇒ $\dfrac{3X}{(X-2)(X+1)}=\dfrac2{X-2}+\dfrac1{X+1}$.</p>
      <p>7) $\mathbb R$: $\dfrac{X^5}{(X^4-1)^2}=\dfrac1{8(X-1)}+\dfrac1{16(X-1)^2}+\dfrac1{8(X+1)}-\dfrac1{16(X+1)^2}-\dfrac{X}{4(X^2+1)}+\dfrac{X}{4(X^2+1)^2}$.<br>
      $\mathbb C$: thay hai số hạng cuối bằng $-\dfrac1{8(X-i)}-\dfrac{i}{16(X-i)^2}-\dfrac1{8(X+i)}+\dfrac{i}{16(X+i)^2}$.</p>` },

    /* ---- Bài tập nằm trong phần lý thuyết ---- */
    { id: "lt1", src: "Bài tập trong lý thuyết (tr. 11)", t: "d10",
      q: R`Giải các phương trình $x^3-15x-4=0$ và $-2x^3+18x^2-42x+10=0$.`,
      hints: [R`Câu 1: Cardano cho $u^3=2+11i$ — thử $(2+i)^3$.`, R`Câu 2: chia cho $-2$ rồi thử nghiệm nguyên.`],
      sol: R`<p><b>1)</b> $p=-15,q=-4$: $\frac{q^2}4+\frac{p^3}{27}=4-125=-121$ ⇒ $u^3=2+11i$, $v^3=2-11i$. Vì $(2+i)^3=8+12i-6-i=2+11i$ nên $u=2+i$, $v=2-i$ ($uv=5=-\frac p3$ ✔) ⇒ $x=4$. Chia: $x^2+4x+1=0$ ⇒ $x=-2\pm\sqrt3$. <i>Đây là ví dụ kinh điển: nghiệm thực nhưng Cardano phải đi qua số phức!</i></p>
      <p><b>2)</b> $\Leftrightarrow x^3-9x^2+21x-5=0$; $x=5$ là nghiệm ⇒ $(x-5)(x^2-4x+1)=0$ ⇒ $x=5,\ 2\pm\sqrt3$.</p>` },
    { id: "lt2", src: "Bài tập trong lý thuyết (tr. 11)", t: "d10",
      q: R`Giải phương trình $x^4+2x^3+5x^2+6x+9=0$.`,
      hints: [R`So sánh với $(x^2+x+3)^2=x^4+2x^3+7x^2+6x+9$.`],
      sol: R`<p>$x^4+2x^3+5x^2+6x+9=(x^2+x+3)^2-2x^2=\left(x^2+(1-\sqrt2)x+3\right)\left(x^2+(1+\sqrt2)x+3\right)$.</p>
      <p>Nghiệm: $x=\dfrac{\sqrt2-1\pm i\sqrt{9+2\sqrt2}}2$ và $x=\dfrac{-1-\sqrt2\pm i\sqrt{9-2\sqrt2}}2$.</p>` },
    { id: "lt3", src: "Bài tập trong lý thuyết (tr. 12)", t: "d11",
      q: R`Tìm các nghiệm hữu tỉ của $3x^4+5x^3+x^2+5x-2=0$.`,
      hints: [R`Ứng viên: $\pm1,\pm2,\pm\frac13,\pm\frac23$.`],
      sol: R`<p>$P(\tfrac13)=\tfrac{3}{81}+\tfrac5{27}+\tfrac19+\tfrac53-2=\tfrac{1+5+3+45-54}{27}=0$; $P(-2)=48-40+4-10-2=0$.</p><p>$P=(3x-1)(x+2)(x^2+1)$ ⇒ nghiệm hữu tỉ: $\frac13$ và $-2$.</p>` },
    { id: "lt4", src: "Bài tập trong lý thuyết (tr. 7)", t: "d7",
      q: R`Thực hiện phép chia $P(X)=a_0+a_1X+\cdots+a_nX^n$ cho $X-c$.`,
      hints: [R`Đặt $Q=b_{n-1}X^{n-1}+\cdots+b_0$, đồng nhất hệ số $P=(X-c)Q+r$.`],
      sol: R`<p>Đồng nhất hệ số của $P=(X-c)Q+r$: $a_n=b_{n-1}$; $a_k=b_{k-1}-cb_k$ ($1\le k\le n-1$); $a_0=r-cb_0$.</p>
      <p>Vậy <b>$b_{n-1}=a_n,\ b_{k-1}=a_k+cb_k,\ r=a_0+cb_0=P(c)$</b> — chính là sơ đồ Horner.</p>` },
    { id: "lt5", src: "Bài tập trong lý thuyết (tr. 1)", t: "d14",
      q: R`Xét các phép cộng và nhân trên $A=\mathbb N,\mathbb Z,\mathbb Q,\mathbb R$: có tính chất gì? Có phần tử đơn vị? Có phần tử nghịch đảo?`,
      hints: [R`Lập bảng: kết hợp, giao hoán, đơn vị, nghịch đảo.`],
      sol: R`<table class="mini"><tr><th></th><th>Cộng</th><th>Nhân</th></tr>
      <tr><td>Kết hợp, giao hoán</td><td>Có (cả 4 tập)</td><td>Có (cả 4 tập)</td></tr>
      <tr><td>Đơn vị</td><td>$0$ (cả 4 tập, nếu quy ước $0\in\mathbb N$)</td><td>$1$</td></tr>
      <tr><td>Nghịch đảo</td><td>$\mathbb N$: chỉ $0$; $\mathbb Z,\mathbb Q,\mathbb R$: mọi $x$ có $-x$</td><td>$\mathbb N$: chỉ $1$; $\mathbb Z$: chỉ $\pm1$; $\mathbb Q,\mathbb R$: mọi $x\ne0$</td></tr></table>` },

    /* ---- Bài bổ sung ---- */
    { id: "x1", src: "Bổ sung", t: "d14",
      q: R`Chứng minh $\mathbb Z_n$ là trường khi và chỉ khi $n$ là số nguyên tố.`,
      hints: [R`$n=ab$ với $1<a,b<n$ ⇒ $[a][b]=[0]$.`, R`$n=p$ nguyên tố, $p\nmid a$ ⇒ $\gcd(a,p)=1$ ⇒ Bézout cho $ua+vp=1$.`],
      sol: R`<p>($\Rightarrow$) Nếu $n=ab$, $1<a,b<n$ thì $[a],[b]\ne[0]$ nhưng $[a][b]=[0]$. Nếu $[a]$ có nghịch đảo thì $[b]=[a]^{-1}[a][b]=[0]$, vô lý. Vậy $\mathbb Z_n$ không là trường.</p>
      <p>($\Leftarrow$) $n=p$ nguyên tố, $[a]\ne[0]$ ⇒ $\gcd(a,p)=1$ ⇒ tồn tại $u,v\in\mathbb Z$: $ua+vp=1$ ⇒ $[u][a]=[1]$. Các tiên đề còn lại thừa hưởng từ $\mathbb Z$, và $[1]\ne[0]$. $\square$</p>` },
    { id: "x2", src: "Bổ sung", t: "d14",
      q: R`Cho $(G,\cdot)$ là nhóm. Chứng minh: a) $ax=ay\Rightarrow x=y$ (luật giản ước); b) $(xy)^{-1}=y^{-1}x^{-1}$.`,
      hints: [R`Nhân bên trái với $a^{-1}$.`, R`Kiểm tra $(xy)(y^{-1}x^{-1})=e$ và nghịch đảo là duy nhất.`],
      sol: R`<p>a) $x=ex=(a^{-1}a)x=a^{-1}(ax)=a^{-1}(ay)=(a^{-1}a)y=y$.</p><p>b) $(xy)(y^{-1}x^{-1})=x(yy^{-1})x^{-1}=xx^{-1}=e$, tương tự $(y^{-1}x^{-1})(xy)=e$. Do nghịch đảo duy nhất nên $(xy)^{-1}=y^{-1}x^{-1}$.</p>` },
    { id: "x3", src: "Bổ sung", t: "d4",
      q: R`Giải phương trình $z^2-(3+4i)z-1+7i=0$.`,
      hints: [R`$\Delta=(3+4i)^2-4(-1+7i)$.`, R`Tìm căn bậc hai của $\Delta$ dạng $x+iy$.`],
      sol: R`<p>$\Delta=9+24i-16+4-28i=-3-4i$. Tìm $(x+iy)^2=-3-4i$: $x^2-y^2=-3$, $2xy=-4$, $x^2+y^2=5$ ⇒ $x=\pm1$, $y=\mp2$; chọn $r=1-2i$.</p><p>$z=\dfrac{3+4i\pm(1-2i)}2$ ⇒ $z_1=2+i$, $z_2=1+3i$.</p>` },
    { id: "x4", src: "Bổ sung", t: "d6",
      q: R`Tính $S=\cos x+\cos2x+\cdots+\cos nx$ với $x\ne2k\pi$.`,
      hints: [R`$S=\operatorname{Re}\sum_{k=1}^ne^{ikx}$.`, R`$1-e^{i\theta}=-2i\sin\frac\theta2\,e^{i\theta/2}$.`],
      sol: R`<p>$\sum_{k=1}^ne^{ikx}=e^{ix}\dfrac{e^{inx}-1}{e^{ix}-1}=e^{ix}\dfrac{e^{inx/2}\cdot2i\sin\frac{nx}2}{e^{ix/2}\cdot2i\sin\frac x2}=e^{i(n+1)x/2}\dfrac{\sin\frac{nx}2}{\sin\frac x2}$.</p>
      <p>Lấy phần thực: $$S=\frac{\sin\frac{nx}{2}\cos\frac{(n+1)x}{2}}{\sin\frac x2}.$$</p>` },
    { id: "x5", src: "Bổ sung", t: "d12",
      q: R`Tìm đa thức $P\in\mathbb R[X]$ bậc 3 nhận $1+i$ và $2$ làm nghiệm, và $P(0)=4$.`,
      hints: [R`$1-i$ cũng là nghiệm.`],
      sol: R`<p>$P=a(X-2)(X^2-2X+2)$. $P(0)=a(-2)(2)=-4a=4$ ⇒ $a=-1$.</p><p>$P=-(X-2)(X^2-2X+2)=-X^3+4X^2-6X+4$.</p>` },
    { id: "x6", src: "Bổ sung", t: "d7",
      q: R`Tìm dư khi chia $X^{100}$ cho $X^2-3X+2$.`,
      hints: [R`Dư có dạng $aX+b$; thay các nghiệm $X=1,X=2$ của số chia.`],
      sol: R`<p>$X^{100}=Q(X)(X-1)(X-2)+aX+b$. Thay $X=1$: $a+b=1$; $X=2$: $2a+b=2^{100}$.</p><p>⇒ $a=2^{100}-1$, $b=2-2^{100}$. Dư: $(2^{100}-1)X+2-2^{100}$.</p>` }
  ];
})();
