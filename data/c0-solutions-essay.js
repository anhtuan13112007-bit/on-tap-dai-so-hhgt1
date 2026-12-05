/* =========================================================
   CHƯƠNG 0 — LỜI GIẢI CHI TIẾT BÀI TỰ LUẬN
   idea = hướng suy nghĩ; sol = lời giải từng bước (giải thích vì sao); kb = mục giáo trình; x = kiến thức ngoài giáo trình
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[0];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;

  const E = {
    e1: { kb: ["2.2", "2.3", "2.4", "2.5"],
      x: R`<b>Hằng đẳng thức lập phương (lớp 8):</b> $(a\pm b)^3=a^3\pm3a^2b+3ab^2\pm b^3$; <b>lũy thừa của $i$:</b> $i^2=-1$, $i^3=-i$, $i^4=1$; <b>căn bậc hai dạng đại số:</b> giải $x^2-y^2=a$, $2xy=b$, $x^2+y^2=|a+ib|$.`,
      idea: R`Sáu câu ứng với 3 công cụ: <b>chia</b> ⇒ nhân liên hợp (mục 2.2); <b>lũy thừa</b> ⇒ dạng lượng giác + de Moivre (mục 2.3, 2.4); <b>căn bậc hai</b> ⇒ đặt $w=x+iy$ hoặc dùng mục 2.5.`,
      sol: H("a)") + S(R`Nhân tử và mẫu với liên hợp của mẫu $1-i$: $\dfrac{(1-i)^2}{(1+i)(1-i)}$.`, R`Tử $(1-i)^2=1-2i+i^2=-2i$; mẫu $=1^2+1^2=2$.`) + A(R`$\frac{1-i}{1+i}=-i$: $\operatorname{Re}=0$, $\operatorname{Im}=-1$.`) +
        H("b)") + S(R`$(1+2i)^3=1+3(2i)+3(2i)^2+(2i)^3=1+6i-12-8i=-11-2i$.`, R`$(1-i)^3=1-3i+3i^2-i^3=1-3i-3+i=-2-2i$ ⇒ tử $=-11-2i+2+2i=-9$.`,
          R`$(3+2i)^3=27+54i+36i^2+8i^3=-9+46i$; $\ (2+i)^3=8+12i+6i^2+i^3=2+11i$ ⇒ mẫu $=-11+35i$.`, R`$\dfrac{-9}{-11+35i}=\dfrac{-9(-11-35i)}{(-11)^2+35^2}=\dfrac{99+315i}{1346}$.`) + A(R`$\operatorname{Re}=\frac{99}{1346}$, $\operatorname{Im}=\frac{315}{1346}$.`) +
        H("c)") + S(R`$1+i\sqrt3$: $r=2$, $\cos\varphi=\frac12,\sin\varphi=\frac{\sqrt3}2$ ⇒ $\varphi=\frac\pi3$.`, R`De Moivre: $(1+i\sqrt3)^5=32\left(\cos\frac{5\pi}3+i\sin\frac{5\pi}3\right)$; $\cos\frac{5\pi}3=\frac12$, $\sin\frac{5\pi}3=-\frac{\sqrt3}2$.`) + A(R`$16-16\sqrt3\,i$: $\operatorname{Re}=16$, $\operatorname{Im}=-16\sqrt3$.`) +
        H("d)") + S(R`$-\frac12\pm i\frac{\sqrt3}2$: $r=1$, góc $\pm\frac{2\pi}3$.`, R`Mũ 24: góc $\pm24\cdot\frac{2\pi}3=\pm16\pi$ — đúng 8 vòng ⇒ $\cos16\pi\pm i\sin16\pi=1$.`) + A(R`$\left(-\frac12\pm i\frac{\sqrt3}2\right)^{24}=1$: $\operatorname{Re}=1$, $\operatorname{Im}=0$.`) +
        H("e)") + S(R`$1\pm i=\sqrt2\left(\cos\frac\pi4\pm i\sin\frac\pi4\right)$.`, R`De Moivre: $(1\pm i)^n=2^{n/2}\left(\cos\frac{n\pi}4\pm i\sin\frac{n\pi}4\right)$.`, R`Cộng: phần ảo triệt tiêu.`) + A(R`$(1+i)^n+(1-i)^n=2^{\frac n2+1}\cos\frac{n\pi}4$: $\operatorname{Re}=2^{\frac n2+1}\cos\frac{n\pi}4$, $\operatorname{Im}=0$.`) +
        H("f)") + S(R`Tìm $w=x+iy$ ($x,y\in\mathbb R$) với $w^2=3+i\sqrt3$: $x^2-y^2=3$, $2xy=\sqrt3$.`, R`Modul: $x^2+y^2=|3+i\sqrt3|=\sqrt{9+3}=2\sqrt3$.`, R`Cộng/trừ: $x^2=\frac{3+2\sqrt3}2$, $y^2=\frac{2\sqrt3-3}2$ (đều dương ✔).`, R`$2xy=\sqrt3>0$ ⇒ $x,y$ cùng dấu.`) + A(R`$\sqrt{3+i\sqrt3}=\pm\left(\sqrt{\tfrac{3+2\sqrt3}{2}}+i\sqrt{\tfrac{2\sqrt3-3}{2}}\right)$ (hai căn bậc hai).`) },
    e2: { kb: ["2.3", "2.4"], x: R`<b>Công thức nhân đôi (lớp 11):</b> $1+\cos\varphi=2\cos^2\frac\varphi2$, $\sin\varphi=2\sin\frac\varphi2\cos\frac\varphi2$. <b>Góc đặc biệt:</b> xem góc phần tư theo dấu $a,b$.`,
      idea: R`Modul $r=\sqrt{a^2+b^2}$; argument: tìm $\cos\varphi,\sin\varphi$ rồi chọn đúng góc phần tư. Với thương/lũy thừa: nhân (chia) modul, cộng (trừ) góc, de Moivre. Câu cuối: dùng công thức nhân đôi để đưa $1+\cos\varphi+i\sin\varphi$ về dạng “số thực × $(\cos+i\sin)$”.`,
      sol: H("a) $-1+i$") + S(R`$r=\sqrt{(-1)^2+1^2}=\sqrt2$.`, R`$\cos\varphi=-\frac1{\sqrt2}$, $\sin\varphi=\frac1{\sqrt2}$ ⇒ góc phần tư II ⇒ $\varphi=\pi-\frac\pi4=\frac{3\pi}4$.`) + A(R`$|z|=\sqrt2$, $\arg z=\frac{3\pi}4$.`) +
        H(R`b) $-1-i\sqrt3$`) + S(R`$r=\sqrt{1+3}=2$; $\cos\varphi=-\frac12$, $\sin\varphi=-\frac{\sqrt3}2$ ⇒ góc phần tư III.`, R`Trong $(-\pi,\pi]$: $\varphi=-\pi+\frac\pi3=-\frac{2\pi}3$.`) + A(R`$|z|=2$, $\arg z=-\frac{2\pi}3$.`) +
        H("c)") + S(R`$1+i\sqrt3=2(\cos\frac\pi3+i\sin\frac\pi3)$; $1-i=\sqrt2(\cos(-\frac\pi4)+i\sin(-\frac\pi4))$.`, R`Thương: modul $\frac2{\sqrt2}=\sqrt2$, góc $\frac\pi3+\frac\pi4=\frac{7\pi}{12}$.`, R`Mũ 20: modul $2^{10}=1024$; góc $\frac{140\pi}{12}=\frac{35\pi}3=12\pi-\frac\pi3$.`) + A(R`$|z|=1024$, $\arg z=-\frac\pi3$ (tức $z=512-512\sqrt3\,i$).`) +
        H(R`d) $(1+\cos\varphi+i\sin\varphi)^n$`) + S(R`Nhân đôi: $1+\cos\varphi+i\sin\varphi=2\cos^2\frac\varphi2+2i\sin\frac\varphi2\cos\frac\varphi2=2\cos\frac\varphi2\left(\cos\frac\varphi2+i\sin\frac\varphi2\right)$.`,
          R`De Moivre: $(\dots)^n=2^n\cos^n\frac\varphi2\left(\cos\frac{n\varphi}2+i\sin\frac{n\varphi}2\right)$.`, R`Đây là dạng lượng giác chỉ khi hệ số $2^n\cos^n\frac\varphi2>0$. Với $\varphi\in(-\pi,\pi)$ thì $\cos\frac\varphi2>0$ ✔.`) +
        A(R`Với $\varphi\in(-\pi,\pi)$: modul $2^n\cos^n\frac\varphi2$, $\operatorname{Arg}=\frac{n\varphi}2+2k\pi$. (Nếu $\cos\frac\varphi2<0$: modul $2^n|\cos\frac\varphi2|^n$, $\operatorname{Arg}=\frac{n\varphi}2+n\pi+2k\pi$; nếu $\cos\frac\varphi2=0$ thì số bằng $0$.)`) },
    e3: { kb: ["2.5", "2.3"],
      idea: R`Mọi câu đều dạng $z^n=w$: viết $w=r(\cos\varphi+i\sin\varphi)$ rồi dùng $z_k=\sqrt[n]r\left(\cos\frac{\varphi+2k\pi}n+i\sin\frac{\varphi+2k\pi}n\right)$, $k=0,\dots,n-1$ (mục 2.5). Nhớ liệt kê <b>đủ $n$</b> nghiệm.`,
      sol: H("a) $z^3=-1$") + S(R`$-1$: $r=1,\varphi=\pi$.`, R`Góc $\frac{\pi+2k\pi}3$: $\frac\pi3,\pi,\frac{5\pi}3$.`) + A(R`$\frac12+i\frac{\sqrt3}2,\ -1,\ \frac12-i\frac{\sqrt3}2$.`) +
        H("b) $z^5=1$") + S(R`$1$: $r=1,\varphi=0$ ⇒ góc $\frac{2k\pi}5$.`) + A(R`$z_k=\cos\frac{2k\pi}5+i\sin\frac{2k\pi}5$, $k=0,\dots,4$ (ngũ giác đều nội tiếp đường tròn đơn vị).`) +
        H("c) $z^6=-27$") + S(R`$-27$: $r=27$, $\varphi=\pi$; $\sqrt[6]{27}=\sqrt3$.`, R`Góc $\frac{\pi+2k\pi}6$: $\frac\pi6,\frac\pi2,\frac{5\pi}6,\frac{7\pi}6,\frac{3\pi}2,\frac{11\pi}6$.`, R`Ví dụ $k=0$: $\sqrt3\left(\frac{\sqrt3}2+\frac i2\right)=\frac32+i\frac{\sqrt3}2$; $k=1$: $i\sqrt3$; các nghiệm còn lại đối xứng qua $O$.`) + A(R`$\pm\left(\frac32+i\frac{\sqrt3}2\right),\ \pm i\sqrt3,\ \pm\left(-\frac32+i\frac{\sqrt3}2\right)$.`) +
        H(R`d) $z^8=\frac{1+i}{\sqrt3-i}$`) + S(R`$1+i=\sqrt2\,e^{i\pi/4}$; $\sqrt3-i=2\,e^{-i\pi/6}$ (góc $-\frac\pi6$, xem lưu ý trang 5).`, R`Thương: modul $\frac{\sqrt2}2=2^{-1/2}$, góc $\frac\pi4+\frac\pi6=\frac{5\pi}{12}$.`, R`Căn bậc 8: modul $(2^{-1/2})^{1/8}=2^{-1/16}$; góc $\frac{5\pi/12+2k\pi}{8}=\frac{5\pi}{96}+\frac{k\pi}4$.`) + A(R`$z_k=2^{-1/16}\left(\cos\left(\frac{5\pi}{96}+\frac{k\pi}4\right)+i\sin\left(\frac{5\pi}{96}+\frac{k\pi}4\right)\right)$, $k=0,\dots,7$.`) },
    e4: { kb: ["2.4"], x: R`<b>Nhị thức Newton (lớp 10):</b> $(c+is)^n=\sum_k\binom nk c^{n-k}(is)^k$; $i^k$: $k\equiv0\ (\bmod 4)\to1$, $1\to i$, $2\to-1$, $3\to-i$. Số hạng $k$ chẵn vào phần thực, $k$ lẻ vào phần ảo. Hệ số nhị thức: hàng 5: $1,5,10,10,5,1$; hàng 6: $1,6,15,20,15,6,1$; hàng 8: $1,8,28,56,70,56,28,8,1$; hàng 9: $1,9,36,84,126,126,84,36,9,1$.`,
      idea: R`De Moivre với $r=1$: $\cos nx+i\sin nx=(\cos x+i\sin x)^n$. Khai triển vế phải bằng nhị thức Newton, rồi <b>đồng nhất phần thực, phần ảo</b> hai vế.`,
      sol: S(R`Đặt $c=\cos x$, $s=\sin x$. Mục 2.4: $\cos nx+i\sin nx=(c+is)^n=\sum_{k=0}^n\binom nk c^{n-k}i^ks^k$.`,
        R`Phần thực (k chẵn, dấu xen kẽ $+,-,+,\dots$): $\cos nx=c^n-\binom n2c^{n-2}s^2+\binom n4c^{n-4}s^4-\cdots$.`,
        R`Phần ảo (k lẻ): $\sin nx=\binom n1c^{n-1}s-\binom n3c^{n-3}s^3+\binom n5c^{n-5}s^5-\cdots$.`,
        R`Thay $n=5,8$ (phần thực) và $n=6,9$ (phần ảo) với các hệ số nhị thức ở khung “ngoài giáo trình”.`) +
        R`$$\cos5x=c^5-10c^3s^2+5cs^4$$ $$\cos8x=c^8-28c^6s^2+70c^4s^4-28c^2s^6+s^8$$ $$\sin6x=6c^5s-20c^3s^3+6cs^5$$ $$\sin9x=9c^8s-84c^6s^3+126c^4s^5-36c^2s^7+s^9$$` +
        R`<p class="muted">Có thể thay $s^2=1-c^2$ để chỉ còn $\cos x$, ví dụ $\cos5x=16c^5-20c^3+5c$.</p>` },
    e5: { kb: ["2.4"], x: R`<b>Công thức Euler:</b> $\cos x=\frac{e^{ix}+e^{-ix}}2$, $\sin x=\frac{e^{ix}-e^{-ix}}{2i}$, và $e^{ikx}+e^{-ikx}=2\cos kx$, $e^{ikx}-e^{-ikx}=2i\sin kx$ (cộng/trừ $e^{\pm ikx}=\cos kx\pm i\sin kx$). <b>Nhị thức Newton</b> để khai triển $(a\pm b)^n$ với $ab=e^{ix}e^{-ix}=1$.`,
      idea: R`Ngược với Bài 4: “hạ bậc”. Thay $\sin x,\cos x$ bằng công thức Euler, khai triển nhị thức, rồi <b>ghép cặp</b> các số hạng $e^{ikx}$ và $e^{-ikx}$ (đối xứng) thành $2\cos kx$ hoặc $2i\sin kx$.`,
      sol: H(R`$\sin^3x$`) + S(R`$\sin^3x=\frac{(e^{ix}-e^{-ix})^3}{(2i)^3}$, $(2i)^3=-8i$.`, R`Tử: $e^{3ix}-3e^{ix}+3e^{-ix}-e^{-3ix}=2i\sin3x-6i\sin x$.`) + A(R`$\sin^3x=\frac{3\sin x-\sin3x}4$.`) +
        H(R`$\sin^4x$`) + S(R`$(2i)^4=16$; $(a-b)^4=a^4-4a^3b+6a^2b^2-4ab^3+b^4$ với $ab=1$: $e^{4ix}-4e^{2ix}+6-4e^{-2ix}+e^{-4ix}$.`, R`Ghép: $2\cos4x-8\cos2x+6$.`) + A(R`$\sin^4x=\frac{2\cos4x-8\cos2x+6}{16}=\frac{3-4\cos2x+\cos4x}8$.`) +
        H(R`$\cos^5x$`) + S(R`$2^5=32$; $(a+b)^5$ hệ số $1,5,10,10,5,1$: $e^{5ix}+5e^{3ix}+10e^{ix}+10e^{-ix}+5e^{-3ix}+e^{-5ix}$.`, R`Ghép: $2\cos5x+10\cos3x+20\cos x$.`) + A(R`$\cos^5x=\frac{10\cos x+5\cos3x+\cos5x}{16}$.`) +
        H(R`$\cos^6x$`) + S(R`$2^6=64$; hệ số $1,6,15,20,15,6,1$ ⇒ $2\cos6x+12\cos4x+30\cos2x+20$.`) + A(R`$\cos^6x=\frac{10+15\cos2x+6\cos4x+\cos6x}{32}$.`) },
    e6: { kb: ["2.5"], x: R`<b>Tổng cấp số nhân (lớp 11):</b> $1+q+\cdots+q^{n-1}=\frac{1-q^n}{1-q}$ ($q\neq1$).`,
      idea: R`Tổng $1+\omega+\cdots+\omega^{n-1}$ là cấp số nhân công bội $\omega$; điều duy nhất cần dùng về $\omega$ là $\omega^n=1$. Phải tách trường hợp $\omega=1$ (không dùng được công thức).`,
      sol: S(R`<b>Trường hợp $\omega=1$:</b> tổng gồm $n$ số hạng bằng $1$ ⇒ bằng $n$.`, R`<b>Trường hợp $\omega\neq1$:</b> công thức cấp số nhân: $\frac{1-\omega^n}{1-\omega}$.`, R`$\omega$ là căn bậc $n$ của đơn vị ⇒ $\omega^n=1$ ⇒ tử bằng $0$.`) + A(R`$1+\omega+\cdots+\omega^{n-1}=n$ nếu $\omega=1$; $=0$ nếu $\omega\neq1$.`) },
    e7: { kb: ["2.5", "2.4"],
      idea: R`Các căn bậc $n$ của 1 là $\omega_k=\omega^k$ với $\omega=\cos\frac{2\pi}n+i\sin\frac{2\pi}n$ (mục 2.5). Khi đó $S$ là tổng cấp số nhân công bội $q=\omega^p$ — đưa về Bài 6.`,
      sol: S(R`De Moivre: $\omega_k=\cos\frac{2k\pi}n+i\sin\frac{2k\pi}n=\omega^k$ ⇒ $\omega_k^p=(\omega^p)^k$.`, R`Đặt $q=\omega^p$: $S=1+q+\cdots+q^{n-1}$ và $q^n=(\omega^n)^p=1$.`,
        R`$q=\cos\frac{2\pi p}n+i\sin\frac{2\pi p}n=1\iff\frac{2\pi p}n$ là bội của $2\pi\iff n\mid p$.`) +
        A(R`a) $n\mid p$ ⇒ $q=1$ ⇒ $S=n$. &nbsp; b) $n\nmid p$ ⇒ $q\neq1$ ⇒ $S=\frac{1-q^n}{1-q}=0$.`) },
    e8: { kb: ["3.3", "3.5"],
      idea: R`a) Số chia bậc 2 ⇒ thuật toán chia Euclid “chia – nhân – trừ” (mục 3.3). b) Số chia $X-1$ ⇒ sơ đồ Horner (mục 3.5), dư $=P(1)$.`,
      sol: H("a)") + S(R`$2X^4:X^2=2X^2$; trừ $2X^2(X^2-3X+1)=2X^4-6X^3+2X^2$ ⇒ còn $3X^3+2X^2-5X+6$.`, R`$3X^3:X^2=3X$; trừ $3X^3-9X^2+3X$ ⇒ còn $11X^2-8X+6$.`, R`$11X^2:X^2=11$; trừ $11X^2-33X+11$ ⇒ còn $25X-5$; bậc $1<2$ ⇒ dừng.`, R`Kiểm tra: $(X^2-3X+1)(2X^2+3X+11)+25X-5=2X^4-3X^3+4X^2-5X+6$ ✔.`) + A(R`$Q=2X^2+3X+11$, $R=25X-5$.`) +
        H("b)") + S(R`Horner $c=1$: hệ số $1,-2,4,-6,8$ → $1,\ -1,\ 3,\ -3\ |\ 5$.`, R`Kiểm tra: $P(1)=1-2+4-6+8=5$ ✔ (Định lý Bézout).`) + A(R`$Q=X^3-X^2+3X-3$, $R=5$.`) },
    e9: { kb: ["3.4", "3.3", "3.5"],
      idea: R`UCLN = dư khác 0 cuối cùng của dãy chia Euclid (mục 3.4). Mẹo: khi chỉ cần UCLN, được <b>nhân/chia phần dư với hằng số khác 0</b> để bớt phân số. Có thể kiểm tra bằng phân tích nhân tử / thử nghiệm chung.`,
      sol: H("a)") + S(R`$P:Q$ — thương $\frac X3$: $P-\frac X3Q=-\frac{14}3X^4+7X^3-\frac{14}3X+7=-\frac73(2X^4-3X^3+2X-3)$.`,
          R`Nhận ra $2X^4-3X^3+2X-3=X^3(2X-3)+(2X-3)=(2X-3)(X^3+1)$. Dùng $R_1'=2X^4-3X^3+2X-3$.`,
          R`$Q:R_1'$ — thương $\frac32X+\frac94$, dư $-\frac14X^3-\frac14=-\frac14(X^3+1)$.`, R`$R_1':(X^3+1)$ — thương $2X-3$, dư $0$ ⇒ dừng.`) +
        A(R`$\gcd(P,Q)=X^3+1$. Kiểm tra: $P=(X^3+1)(X^3-7X+7)$, $Q=(X^3+1)(3X^2-7)$, hai thừa số còn lại không có nghiệm chung.`) +
        H("b)") + S(R`$P=(X+3)Q+(6X^3+2X^2+4X+2)$.`, R`$Q=\left(\frac X6-\frac7{18}\right)(6X^3+2X^2+4X+2)-\frac19(8X^2+7X+2)$.`, R`Tiếp tục: dư bậc 1 là $\frac{171}{32}X+\frac{45}{16}$, rồi dư hằng số $-\frac{64}{1083}\neq0$.`, R`Dư khác 0 cuối là một <b>hằng số khác 0</b> ⇒ UCLN (đơn hệ) bằng $1$.`) +
        A(R`$\gcd(P,Q)=1$. Kiểm tra: $P=(X+1)(X^2+X+1)(X^2-X-1)$ và $Q$ không triệt tiêu tại nghiệm nào của $P$: $Q(-1)=3$, $Q(\omega)=-2$ ($\omega^2+\omega+1=0$), $Q(\phi)=-4\phi-2\neq0$ ($\phi^2=\phi+1$).`) },
    e10: { kb: ["3.4"],
      idea: R`Đẳng thức Bézout: dùng bảng $U_k=U_{k-2}-Q_{k-1}U_{k-1}$, $V_k=V_{k-2}-Q_{k-1}V_{k-1}$ (mục 3.4), hoặc “đi ngược” từng phép chia, thay dần các phần dư. Cuối cùng chia $U,V$ cho cùng hằng số để vế phải là UCLN đơn hệ.`,
      sol: H("a)") + S(R`Từ Bài 9a: $R_1=P-\frac X3Q$ và $R_2=Q-\left(-\frac{9X}{14}-\frac{27}{28}\right)R_1$, với $R_2=-\frac14(X^3+1)$ (thương của $Q:R_1$ tính với $R_1$ gốc).`,
          R`Thay $R_1$ vào $R_2$: $R_2=Q+\left(\frac{9X}{14}+\frac{27}{28}\right)\left(P-\frac X3Q\right)=\left(\frac{9X}{14}+\frac{27}{28}\right)P+\left(1-\frac{3X^2}{14}-\frac{9X}{28}\right)Q$.`,
          R`$X^3+1=-4R_2$ ⇒ nhân hai hệ số với $-4$.`) + A(R`$U=-\frac{18X+27}{7}$, $V=\frac{6X^2+9X-28}{7}$, và $UP+VQ=X^3+1$ (đã kiểm tra khai triển).`) +
        H("b)") + S(R`$\gcd=1$; chạy thuật toán Euclid mở rộng trên dãy phép chia ở Bài 9b (nhiều phân số — nên dùng bảng hoặc Phòng thí nghiệm → Euclid để đối chiếu).`, R`Cuối cùng chia cho hằng số $-\frac{64}{1083}$ để vế phải bằng $1$.`) +
        A(R`$U=\frac{19X^3-48X^2+5X-37}{6}$, $V=-\frac{19X^4+9X^3-25X^2-44X-31}{6}$, $UP+VQ=1$ (đã kiểm tra bằng máy).`) },
    e11: { kb: ["3.6", "2.5"], x: R`<b>Đồng nhất hệ số (lớp 8–9):</b> hai đa thức bằng nhau ⇔ hệ số cùng bậc bằng nhau. <b>Khai triển</b> $(z-z_1)\cdots(z-z_n)=z^n-(z_1+\cdots+z_n)z^{n-1}+\cdots+(-1)^nz_1\cdots z_n$.`,
      idea: R`Theo mục 3.6, đa thức bậc $n$ có đủ $n$ nghiệm và viết được $a_0\prod(z-z_k)$. So sánh hệ số $z^{n-1}$ và hệ số tự do. Phần sau: áp dụng cho $z^n-1$ (các căn bậc $n$ của 1), rồi tách phần thực, phần ảo.`,
      sol: S(R`Mục 3.6: $a_0z^n+a_1z^{n-1}+\cdots+a_n=a_0(z-z_1)\cdots(z-z_n)$.`, R`Hệ số $z^{n-1}$ vế phải: $-a_0(z_1+\cdots+z_n)$; vế trái: $a_1$ ⇒ $S=-\frac{a_1}{a_0}$.`,
        R`Hệ số tự do vế phải: $a_0(-1)^nz_1\cdots z_n$; vế trái $a_n$ ⇒ $P=(-1)^n\frac{a_n}{a_0}$.`,
        R`Áp dụng cho $z^n-1$ ($n\ge2$): hệ số $z^{n-1}$ bằng 0 ⇒ tổng các căn bậc $n$ của 1 bằng 0: $\sum_{k=0}^{n-1}\left(\cos\frac{2k\pi}n+i\sin\frac{2k\pi}n\right)=0$.`,
        R`Số hạng $k=0$ bằng $1$; tách phần thực, phần ảo của phần còn lại.`) + A(R`$\sum_{k=1}^{n-1}\cos\frac{2k\pi}n=-1$, $\ \sum_{k=1}^{n-1}\sin\frac{2k\pi}n=0$.`) },
    e12: { kb: ["3.6"], x: R`<b>Viète bậc 2 (lớp 9)</b> và hằng đẳng thức $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2$.`,
      idea: R`Biểu thức đối xứng theo $x_1,x_2$ ⇒ đưa về tổng và tích, rồi dùng Viète.`,
      sol: S(R`$(x_1-x_2)^2=x_1^2-2x_1x_2+x_2^2=(x_1+x_2)^2-4x_1x_2$.`, R`Viète: $x_1+x_2=-\frac ba$, $x_1x_2=\frac ca$.`, R`$a^2(x_1-x_2)^2=a^2\left(\frac{b^2}{a^2}-\frac{4c}a\right)=b^2-4ac$. $\square$`) },
    e13: { kb: ["3.6", "3.5"], x: R`<b>Đạo hàm của tích (lớp 11):</b> nếu $f=(x-x_1)(x-x_2)(x-x_3)$ thì $f'(x_1)=(x_1-x_2)(x_1-x_3)$ (các số hạng khác chứa $x-x_1$ nên bằng 0 tại $x_1$).`,
      idea: R`Gọi $\Delta$ là vế trái. Ý chính: $f'(x_i)=\prod_{j\ne i}(x_i-x_j)$ nên tích ba đạo hàm bằng $-\Delta$. Sau đó tính $\prod f'(x_i)$ bằng Viète, dùng $x_i^3=-px_i-q$ để hạ bậc.`,
      sol: S(R`$f(x)=x^3+px+q=(x-x_1)(x-x_2)(x-x_3)$ ⇒ $f'(x_i)=\prod_{j\neq i}(x_i-x_j)$.`,
        R`$f'(x_1)f'(x_2)f'(x_3)=(x_1-x_2)(x_1-x_3)(x_2-x_1)(x_2-x_3)(x_3-x_1)(x_3-x_2)=-\Delta$ (ba cặp đổi dấu ⇒ dấu $-$).`,
        R`<b>Trường hợp $p\neq0,q\neq0$</b> ($x_i\neq0$): $f'(x_i)=3x_i^2+p=\frac{3x_i^3+px_i}{x_i}=\frac{-2px_i-3q}{x_i}$.`,
        R`Viète: $x_1x_2x_3=-q$. Với $t=-\frac{3q}{2p}$: $\prod(-2px_i-3q)=(-2p)^3\prod(x_i-t)=-8p^3\cdot(-f(t))=8p^3(t^3+pt+q)=-27q^3-4p^3q$.`,
        R`$\prod f'(x_i)=\frac{-27q^3-4p^3q}{-q}=27q^2+4p^3$ ⇒ $\Delta=-4p^3-27q^2$.`,
        R`<b>$q=0$:</b> nghiệm $0,\pm\sqrt{-p}$ ⇒ $\Delta=(-p)(-p)(-4p)=-4p^3$ ✔. <b>$p=0$:</b> nghiệm $u,uj,uj^2$ ($u^3=-q$) ⇒ $\Delta=-27q^2$ ✔.`) },
    e14: { kb: ["3.8", "3.5"],
      idea: R`Cách nhanh: thử nghiệm nguyên (ước hệ số tự do) rồi chia Horner. Cách theo giáo trình: đưa về $X^3+pX+q=0$ (tịnh tiến $x=X-\frac b{3a}$) rồi Cardano. Cả hai đều cho cùng kết quả.`,
      sol: H("a) $x^3-6x+9=0$") + S(R`$p=-6,q=9$: $\frac{q^2}4+\frac{p^3}{27}=\frac{81}4-8=\frac{49}4$ ⇒ căn $=\frac72$.`, R`$u^3=-\frac92+\frac72=-1$ ⇒ $u=-1$; $v^3=-8$ ⇒ $v=-2$; $uv=2=-\frac p3$ ✔ ⇒ $x=-3$.`, R`Horner chia $x+3$: $x^2-3x+3=0$ ⇒ $\Delta=-3$ ⇒ $x=\frac{3\pm i\sqrt3}2$.`) + A(R`$x=-3,\ \frac{3\pm i\sqrt3}2$.`) +
        H("b) $x^3+45x-98=0$") + S(R`$u^3=125$, $v^3=-27$ ⇒ $x=5-3=2$.`, R`Chia: $x^2+2x+49=0$ ⇒ $x=-1\pm4\sqrt3\,i$.`) + A(R`$x=2,\ -1\pm4\sqrt3\,i$.`) +
        H("c) $x^3+9x^2+18x+28=0$") + S(R`Tịnh tiến $x=X-3$ (vì $\frac b{3a}=3$): $X^3-9X+28=0$.`, R`$\frac{q^2}4+\frac{p^3}{27}=196-27=169$ ⇒ $u^3=-14+13=-1$, $v^3=-27$ ⇒ $X=-1-3=-4$ ⇒ $x=-7$.`, R`Chia cho $x+7$: $x^2+2x+4=0$ ⇒ $x=-1\pm i\sqrt3$.`) + A(R`$x=-7,\ -1\pm i\sqrt3$.`) +
        H("d) $x^3+6x^2+30x+25=0$") + S(R`$x=X-2$: $X^3+18X-19=0$.`, R`$\frac{361}4+216=\frac{1225}4$ ⇒ căn $\frac{35}2$; $u^3=27$, $v^3=-8$ ⇒ $X=1$ ⇒ $x=-1$.`, R`Chia cho $x+1$: $x^2+5x+25=0$ ⇒ $\Delta=-75$ ⇒ $x=\frac{-5\pm5\sqrt3\,i}2$.`) + A(R`$x=-1,\ \frac{-5\pm5\sqrt3\,i}2$.`) },
    e15: { kb: ["3.8", "3.7"], x: R`<b>Nhóm hạng tử, đặt nhân tử chung (lớp 8).</b>`,
      idea: R`Thử nghiệm hữu tỉ: không có. Quan sát hệ số $\ldots-8$ và $\ldots-2$ gợi ý nhân tử $x^2-2$. Nhóm các hạng tử để làm xuất hiện $x^2-2$ (một trường hợp riêng của tách Ferrari thành tích hai tam thức).`,
      sol: H("a)") + S(R`$x^4-2x^3+2x^2+4x-8=x^2(x^2-2)-2x(x^2-2)+4(x^2-2)$ (kiểm tra: $x^4-2x^2-2x^3+4x+4x^2-8$ ✔).`, R`$=(x^2-2)(x^2-2x+4)$.`, R`$x^2-2=0$ ⇒ $\pm\sqrt2$; $\ x^2-2x+4=0$: $\Delta'=-3$ ⇒ $1\pm i\sqrt3$.`) + A(R`$\pm\sqrt2,\ 1\pm i\sqrt3$.`) +
        H("b)") + S(R`$x^4-x^3-x^2+2x-2=x^2(x^2-2)-x(x^2-2)+(x^2-2)=(x^2-2)(x^2-x+1)$.`, R`$x^2-x+1=0$: $\Delta=-3$ ⇒ $\frac{1\pm i\sqrt3}2$.`) + A(R`$\pm\sqrt2,\ \frac{1\pm i\sqrt3}2$.`) },
    e16: { kb: ["3.8", "3.5"], x: R`<b>Mẹo loại nhanh ứng viên (ngoài giáo trình):</b> nếu $\frac pq$ là nghiệm của đa thức hệ số nguyên thì $(p-q)\mid P(1)$ và $(p+q)\mid P(-1)$ (vì $P(X)=(qX-p)Q(X)$ với $Q$ hệ số nguyên — bổ đề Gauss).`,
      idea: R`Định lý nghiệm hữu tỉ (mục 3.8): liệt kê $\pm\frac pq$, $p\mid a_0$, $q\mid a_n$; thử bằng Horner; có nghiệm thì hạ bậc.`,
      sol: H("a) $X^3-6X^2+15X-14$") + S(R`Ứng viên: $\pm1,\pm2,\pm7,\pm14$.`, R`$P(1)=-4$, $P(2)=8-24+30-14=0$ ✔.`, R`Horner: $P=(X-2)(X^2-4X+7)$; tam thức có $\Delta'=-3<0$.`) + A(R`Nghiệm hữu tỉ duy nhất: $2$.`) +
        H("b) $X^5-2X^4-4X^3+4X^2-5X+6$") + S(R`Ứng viên: $\pm1,\pm2,\pm3,\pm6$.`, R`$P(1)=1-2-4+4-5+6=0$ ✔; Horner → $X^4-X^3-5X^2-X-6$; thử $3$: $81-27-45-3-6=0$ ✔; thử $-2$ cho thương $X^3+2X^2+X+2$: $-8+8-2+2=0$ ✔.`, R`Còn lại $X^2+1$ (vô nghiệm thực) ⇒ $P=(X-1)(X-3)(X+2)(X^2+1)$.`) + A(R`Nghiệm hữu tỉ: $1,\ 3,\ -2$.`) +
        H("c) $10X^4-13X^3+15X^2-18X-24$") + S(R`Ứng viên $\pm\frac pq$, $p\mid24$, $q\mid10$ (khá nhiều).`, R`$P(1)=-30$, $P(-1)=32$ ⇒ dùng mẹo loại: cần $(p-q)\mid30$ và $(p+q)\mid32$; thử nốt các ứng viên còn lại bằng Horner.`, R`Không ứng viên nào cho $P=0$.`) + A(R`Đa thức <b>không có nghiệm hữu tỉ</b> (đã kiểm chứng bằng máy: bất khả quy trên $\mathbb Q$; đề giữ nguyên theo giáo trình).`) },
    e17: { kb: ["3.6", "3.7", "2.5"],
      idea: R`Nghiệm của $X^n-1$ là $e^{2k\pi i/n}$, của $X^n+1$ là $e^{(2k+1)\pi i/n}$ (mục 2.5). Trên $\mathbb C$: tích các $X-$nghiệm (mục 3.6). Trên $\mathbb R$: giữ nghiệm thực $\pm1$, ghép cặp liên hợp $(X-e^{i\theta})(X-e^{-i\theta})=X^2-2\cos\theta\,X+1$ (mục 3.7).`,
      sol: H(R`$X^4+1$`) + S(R`Nghiệm: góc $\frac\pi4,\frac{3\pi}4,-\frac{3\pi}4,-\frac\pi4$; ghép $\pm\frac\pi4$ và $\pm\frac{3\pi}4$.`) + A(R`$\mathbb R$: $(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$.`) +
        H(R`$X^4-1$`) + A(R`$\mathbb C$: $(X-1)(X+1)(X-i)(X+i)$; $\ \mathbb R$: $(X-1)(X+1)(X^2+1)$.`) +
        H(R`$X^5-1$`) + S(R`Nghiệm $e^{2k\pi i/5}$; thực: $1$; cặp $\pm\frac{2\pi}5$, $\pm\frac{4\pi}5$.`, R`$\cos\frac{2\pi}5=\frac{\sqrt5-1}4$, $\cos\frac{4\pi}5=-\frac{\sqrt5+1}4$ (giá trị lượng giác của góc $72^\circ$, $144^\circ$).`) + A(R`$(X-1)\left(X^2-\frac{\sqrt5-1}2X+1\right)\left(X^2+\frac{\sqrt5+1}2X+1\right)$.`) +
        H(R`$X^5+1$`) + A(R`$(X+1)\left(X^2-\frac{1+\sqrt5}2X+1\right)\left(X^2+\frac{\sqrt5-1}2X+1\right)$ (cặp góc $\pm\frac\pi5$, $\pm\frac{3\pi}5$).`) +
        H(R`$X^n-1$, $X^n+1$`) + R`<p>$X^n-1=\prod_{k=0}^{n-1}(X-e^{2k\pi i/n})$; trên $\mathbb R$: $n$ lẻ: $(X-1)\prod_{k=1}^{(n-1)/2}\left(X^2-2\cos\frac{2k\pi}nX+1\right)$; $n$ chẵn: $(X-1)(X+1)\prod_{k=1}^{n/2-1}\left(X^2-2\cos\frac{2k\pi}nX+1\right)$.</p><p>$X^n+1=\prod_{k=0}^{n-1}(X-e^{(2k+1)\pi i/n})$; trên $\mathbb R$: $n$ chẵn: $\prod_{k=0}^{n/2-1}\left(X^2-2\cos\frac{(2k+1)\pi}nX+1\right)$; $n$ lẻ: $(X+1)\prod_{k=0}^{(n-3)/2}\left(X^2-2\cos\frac{(2k+1)\pi}nX+1\right)$.</p>` },
    e18: { kb: ["3.9", "3.5"], x: R`<b>Đạo hàm của tích (lớp 11):</b> $\big((X-a)Q_1\big)'=Q_1+(X-a)Q_1'$.`,
      idea: R`Tách riêng nhân tử $X-a$ của mẫu; nhân hai vế phân tích với $X-a$ rồi thay $X=a$ để “giết” mọi số hạng khác. Cuối cùng nhận ra $Q_1(a)=Q'(a)$ nhờ đạo hàm của tích.`,
      sol: S(R`$a$ nghiệm đơn ⇒ $Q=(X-a)Q_1$ với $Q_1(a)\ne0$ (mục 3.5).`, R`Phân tích (mục 3.9): $f=\frac A{X-a}+g$, $g$ là tổng các phần còn lại, có mẫu không chứa $X-a$ ($g=\frac GH$, $H(a)\neq0$).`,
        R`Nhân hai vế với $X-a$: $\frac P{Q_1}=A+(X-a)g$. Thay $X=a$: $A=\frac{P(a)}{Q_1(a)}$.`, R`Đạo hàm: $Q'=Q_1+(X-a)Q_1'$ ⇒ $Q'(a)=Q_1(a)$.`) + A(R`$A=\dfrac{P(a)}{Q'(a)}$. $\square$`) },
    e19: { kb: ["3.9", "3.3", "3.7"],
      idea: R`Quy trình 4 bước (mục 3.9): ① phần nguyên (nếu bậc tử ≥ bậc mẫu) ② phân tích mẫu ③ viết dạng tổng quát ④ tìm hệ số (che nhân tử cho nghiệm đơn; đổi biến $Y=X-c$ cho nghiệm bội cao; đồng nhất hệ số cho tam thức).`,
      sol: H("1)") + S(R`$X(X^2-1)=X(X-1)(X+1)$, ba nghiệm đơn; bậc tử $2<3$.`, R`Che nhân tử: tại $0$: $\frac1{-1}=-1$; tại $1$: $\frac22=1$; tại $-1$: $\frac2{2}=1$.`) + A(R`$-\frac1X+\frac1{X-1}+\frac1{X+1}$ (trên $\mathbb C$ và $\mathbb R$ như nhau).`) +
        H("2)") + A(R`$\frac1{X-1}-\frac2{X-2}+\frac1{X-3}$ (che nhân tử, xem dạng 13).`) +
        H("3)") + S(R`Chia: $X^5-X^3-X^2=(X^3-1)(X^2-1)-1$ ⇒ phần nguyên $X^3-1$, còn $-\frac1{X^2-1}$.`, R`$\frac1{X^2-1}=\frac{1/2}{X-1}-\frac{1/2}{X+1}$.`) + A(R`$X^3-1-\frac1{2(X-1)}+\frac1{2(X+1)}$.`) +
        H("4)") + S(R`$\mathbb R$: dạng $\frac{aX+b}{X^2+1}+\frac{cX+d}{(X^2+1)^2}$; viết $4X^3=4X(X^2+1)-4X$.`, R`$\mathbb C$: nghiệm $\pm i$ bội 2 ⇒ $\frac{\alpha}{X-i}+\frac{\beta}{(X-i)^2}+\frac{\bar\alpha}{X+i}+\frac{\bar\beta}{(X+i)^2}$.`) + A(R`$\mathbb R$: $\frac{4X}{X^2+1}-\frac{4X}{(X^2+1)^2}$; $\ \mathbb C$: $\frac2{X-i}+\frac2{X+i}+\frac{i}{(X-i)^2}-\frac{i}{(X+i)^2}$.`) +
        H("5)") + S(R`Nghiệm bội 3 tại $1$ ⇒ đặt $Y=X-1$: $X^6-X^2+1=(Y+1)^6-(Y+1)^2+1=Y^6+6Y^5+15Y^4+20Y^3+14Y^2+4Y+1$.`, R`Chia cho $Y^3$: phần đa thức $Y^3+6Y^2+15Y+20$, phần dư $\frac{14}Y+\frac4{Y^2}+\frac1{Y^3}$; đổi lại $Y=X-1$: $Y^3+6Y^2+15Y+20=X^3+3X^2+6X+10$.`) + A(R`$X^3+3X^2+6X+10+\frac{14}{X-1}+\frac4{(X-1)^2}+\frac1{(X-1)^3}$.`) +
        H("6)") + S(R`$X^3-3X-2=(X-2)(X+1)^2$; tử $3X(X+1)$ ⇒ rút gọn $\frac{3X}{(X-2)(X+1)}$.`, R`Che nhân tử: $\frac63=2$ và $\frac{-3}{-3}=1$.`) + A(R`$\frac2{X-2}+\frac1{X+1}$.`) +
        H("7)") + S(R`$(X^4-1)^2=(X-1)^2(X+1)^2(X^2+1)^2$: nghiệm $\pm1$ bội 2, tam thức $X^2+1$ bội 2.`, R`Hàm lẻ ⇒ hệ số đối xứng; dùng đồng nhất hệ số (hoặc kiểm tra bằng máy).`) +
        A(R`$\mathbb R$: $\frac1{8(X-1)}+\frac1{16(X-1)^2}+\frac1{8(X+1)}-\frac1{16(X+1)^2}-\frac{X}{4(X^2+1)}+\frac{X}{4(X^2+1)^2}$. $\ \mathbb C$: thay hai số hạng cuối bằng $-\frac1{8(X-i)}-\frac{i}{16(X-i)^2}-\frac1{8(X+i)}+\frac{i}{16(X+i)^2}$.`) },

    lt1: { kb: ["3.8", "2.5"], idea: R`Câu 1: Cardano với biểu thức dưới căn âm ⇒ phải tính căn bậc ba của số phức (đoán dạng $(a+bi)^3$). Câu 2: chia $-2$ rồi thử nghiệm nguyên.`,
      sol: H("1) $x^3-15x-4=0$") + S(R`$p=-15$, $q=-4$: $\frac{q^2}4+\frac{p^3}{27}=4-125=-121$ ⇒ căn bậc hai: $11i$.`, R`$u^3=2+11i$, $v^3=2-11i$. Thử $(2+i)^3=8+12i-6-i=2+11i$ ✔ ⇒ $u=2+i$, $v=2-i$, $uv=5=-\frac p3$ ✔.`, R`$x=u+v=4$; chia: $x^2+4x+1=0$ ⇒ $x=-2\pm\sqrt3$.`) + A(R`$x=4,\ -2\pm\sqrt3$ — ba nghiệm thực nhưng Cardano phải đi qua số phức.`) +
        H("2) $-2x^3+18x^2-42x+10=0$") + S(R`Chia $-2$: $x^3-9x^2+21x-5=0$.`, R`Thử ước của 5: $x=5$: $125-225+105-5=0$ ✔.`, R`Horner: $(x-5)(x^2-4x+1)=0$ ⇒ $x=2\pm\sqrt3$.`) + A(R`$x=5,\ 2\pm\sqrt3$.`) },
    lt2: { kb: ["3.8"], idea: R`Ferrari: tìm cách viết đa thức thành $(\text{tam thức})^2-(\text{bậc nhất})^2$. Nhìn hệ số đầu, cuối: $(x^2+x+3)^2$ có $x^4+2x^3+\dots+6x+9$ khớp.`,
      sol: S(R`$(x^2+x+3)^2=x^4+2x^3+7x^2+6x+9$ ⇒ đa thức $=(x^2+x+3)^2-2x^2$.`, R`Hiệu hai bình phương: $\left(x^2+(1-\sqrt2)x+3\right)\left(x^2+(1+\sqrt2)x+3\right)$.`, R`Tam thức 1: $\Delta=(1-\sqrt2)^2-12=-9-2\sqrt2<0$; tam thức 2: $\Delta=-9+2\sqrt2<0$.`) +
        A(R`$x=\frac{\sqrt2-1\pm i\sqrt{9+2\sqrt2}}2$, $\ x=\frac{-1-\sqrt2\pm i\sqrt{9-2\sqrt2}}2$.`) },
    lt3: { kb: ["3.8", "3.5"], idea: R`Định lý nghiệm hữu tỉ: $p\mid-2$, $q\mid3$.`,
      sol: S(R`Ứng viên: $\pm1,\pm2,\pm\frac13,\pm\frac23$.`, R`$P(\frac13)=\frac{1+5+3+45-54}{27}=0$ ✔; $P(-2)=48-40+4-10-2=0$ ✔.`, R`$P=(3x-1)(x+2)(x^2+1)$.`) + A(R`Nghiệm hữu tỉ: $\frac13$ và $-2$.`) },
    lt4: { kb: ["3.3", "3.5"], idea: R`Đặt thương $Q=b_{n-1}X^{n-1}+\cdots+b_0$ (bậc $n-1$), dư $r$ là hằng số, rồi đồng nhất hệ số của $P=(X-c)Q+r$.`,
      sol: S(R`$(X-c)Q=b_{n-1}X^n+(b_{n-2}-cb_{n-1})X^{n-1}+\cdots+(b_0-cb_1)X-cb_0$.`, R`Đồng nhất: $a_n=b_{n-1}$; $a_k=b_{k-1}-cb_k$ ($1\le k\le n-1$); $a_0=r-cb_0$.`) + A(R`$b_{n-1}=a_n$, $b_{k-1}=a_k+cb_k$, $r=a_0+cb_0=P(c)$ — chính là sơ đồ Horner.`) },
    lt5: { kb: ["1.1"], idea: R`Lập bảng 4 tính chất (kết hợp, giao hoán, đơn vị, nghịch đảo) cho từng phép toán, từng tập.` },
    x1: { kb: ["1.3", "1.4"], x: R`<b>Bézout cho số nguyên (ngoài giáo trình):</b> nếu $\gcd(a,p)=1$ thì có $u,v\in\mathbb Z$ với $ua+vp=1$ — tìm bằng thuật toán Euclid giống hệt mục 3.4 nhưng cho số nguyên.`,
      idea: R`Hai chiều. ($\Rightarrow$) Hợp số ⇒ tìm ước của không ⇒ không khả nghịch. ($\Leftarrow$) Nguyên tố ⇒ mọi $a$ không chia hết cho $p$ nguyên tố cùng nhau với $p$ ⇒ Bézout cho nghịch đảo.` },
    x2: { kb: ["1.1", "1.2"], idea: R`Kỹ thuật “chèn phần tử đơn vị rồi chuyển ngoặc” như chứng minh Nhận xét 2 mục 1.1; dùng tính duy nhất của nghịch đảo.` },
    x3: { kb: ["2.5", "3.8"], x: R`<b>Căn bậc hai dạng đại số:</b> $x^2-y^2=a$, $2xy=b$, $x^2+y^2=|a+ib|$. <b>Viète</b> để kiểm tra.`,
      idea: R`Phương trình bậc 2 trên $\mathbb C$ (mục 3.8): $z=\frac{-b\pm r}{2a}$ với $r$ là <b>một</b> căn bậc hai (phức) của $\Delta$.`,
      sol: S(R`$\Delta=(3+4i)^2-4(-1+7i)=9+24i-16+4-28i=-3-4i$.`, R`$r=x+iy$: $x^2-y^2=-3$, $2xy=-4$, $x^2+y^2=5$ ⇒ $x^2=1$, $y^2=4$, $xy<0$ ⇒ $r=1-2i$.`, R`$z=\frac{3+4i\pm(1-2i)}2$.`) + A(R`$z_1=2+i$, $z_2=1+3i$ (tổng $3+4i$, tích $-1+7i$ ✔).`) },
    x4: { kb: ["2.4", "2.5"], x: R`<b>Tổng cấp số nhân</b> và <b>Euler:</b> $e^{i\theta}-1=e^{i\theta/2}(e^{i\theta/2}-e^{-i\theta/2})=2i\sin\frac\theta2\,e^{i\theta/2}$.`,
      idea: R`$\cos kx=\operatorname{Re}e^{ikx}$ ⇒ $S$ là phần thực của một tổng cấp số nhân công bội $e^{ix}\neq1$ (vì $x\neq2k\pi$). Rút gọn bằng kỹ thuật “đặt nửa góc ra ngoài”.` },
    x5: { kb: ["3.7"], idea: R`Đa thức thực ⇒ $1-i$ cũng là nghiệm ⇒ biết đủ 3 nghiệm ⇒ $P=a(X-2)(X^2-2X+2)$; tìm $a$ từ $P(0)=4$.` },
    x6: { kb: ["3.3", "3.5"], idea: R`Không chia trực tiếp được. Dư có bậc $<2$ nên dạng $aX+b$; thay hai nghiệm $X=1$, $X=2$ của số chia vào đẳng thức chia Euclid để tìm $a,b$.` }
  };
  C.essay.forEach((q) => { const o = E[q.id]; if (o) Object.assign(q, o); });
})();
