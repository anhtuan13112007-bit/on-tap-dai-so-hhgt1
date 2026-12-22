/* =========================================================
   CHƯƠNG 0 — CÁC CÁCH GIẢI · CÁCH NÊN CHỌN KHI THI · MẸO NHÌN NHANH
   Một mục cho mỗi bài tự luận (e*, lt*, x*) và mỗi ví dụ mẫu của dạng bài (d*).
   Đợt 1 (22/12/2026 — đủ chương): d1–d14, e1–e19, lt1–lt5, x1–x6.
   Hiển thị dưới lời giải (Luyện tập → Tự luận, Dạng bài → ví dụ) và là nguồn cho video giải bài
   (data/luyen-tap/c0/<id>.js). Mọi phép tính của các cách thay thế đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[0];
  const K = (n, name, src, body, t) => `<div class="cg-way"><div class="cg-wh"><b>Cách ${n}</b> — ${name} <span class="cg-src">${src}</span>${t ? `<span class="cg-t">⏱ ${t}</span>` : ""}</div>${body}</div>`;
  const BEST = (t) => `<div class="cg-best">🏆 <b>Nên chọn khi thi:</b> ${t}</div>`;
  const MEO = (...t) => `<div class="cg-tip">⚡ <b>Mẹo nhìn nhanh &amp; bẫy:</b><ul>${t.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;
  const H = (t) => `<p style="margin:10px 0 4px"><b>${t}</b></p>`;

  /* ---------- khối dùng chung (ví dụ dạng trùng với một ý của bài tập) ---------- */
  /* d1 = e1a: (1 − i)/(1 + i) */
  const CH = {
    lh: K(1, R`Nhân liên hợp của mẫu`, "Ch. 0 §2.2", R`$\dfrac{(1-i)^2}{(1+i)(1-i)}=\dfrac{-2i}{2}=-i$.`, "≈ 30 giây"),
    nhin: K(2, R`Nhìn ra tử là bội của mẫu`, "Ch. 0 §2.1, §2.2", R`$-i(1+i)=-i-i^2=1-i$ ⇒ tử $=-i\cdot$ mẫu ⇒ thương $=-i$.`, "≈ 10 giây"),
    lg: K(3, R`Dạng lượng giác: chia modul, trừ góc`, "Ch. 0 §2.3, §2.4", R`$1-i$ có góc $-\frac\pi4$, $1+i$ có góc $\frac\pi4$, cùng modul $\sqrt2$ ⇒ thương có modul $1$, góc $-\frac\pi2$, tức là $-i$.`, "≈ 30 giây"),
    he: K(4, R`Đặt thương $=x+iy$, giải hệ $2\times2$`, "Ch. II §3.1 · Ch. V §4.2 (Cramer)", R`$(1+i)(x+iy)=1-i$ $\iff x-y=1$ và $x+y=-1$. Định thức $\begin{vmatrix}1&-1\\1&1\end{vmatrix}=2\neq0$ ⇒ nghiệm duy nhất $x=0$, $y=-1$. Cách này giải thích vì sao phép chia luôn làm được: định thức của hệ chính là $|1+i|^2=2$.`, "≈ 1,5 phút")
  };
  /* d2 = e2c: ((1 + i√3)/(1 − i))^20 */
  const TH = {
    lg: K(1, R`Lượng giác: chia modul – trừ góc, rồi de Moivre`, "Ch. 0 §2.3, §2.4", R`$1+i\sqrt3$: modul $2$, góc $\frac\pi3$; $1-i$: modul $\sqrt2$, góc $-\frac\pi4$. Thương: modul $\sqrt2$, góc $\frac{7\pi}{12}$. Mũ 20: modul $2^{10}=1024$, góc $\frac{35\pi}3=12\pi-\frac\pi3$ ⇒ $\arg=-\frac\pi3$.`, "≈ 2 phút"),
    ds: K(2, R`Đại số: dùng $(1+i\sqrt3)^3=-8$ và $(1-i)^2=-2i$`, "Ch. 0 §2.2", R`$(1+i\sqrt3)^{20}=(-8)^6(1+i\sqrt3)^2=2^{18}(-2+2\sqrt3\,i)$ $=2^{19}(-1+i\sqrt3)$. $(1-i)^{20}=(-2i)^{10}=2^{10}i^{10}=-1024$. Thương $=-2^9(-1+i\sqrt3)=512-512\sqrt3\,i$. Suy ra modul $512\cdot2=1024$, góc phần tư IV, $\arg=-\frac\pi3$.`, "≈ 3 phút")
  };
  const TH_MEO = [R`Đổi góc về $(-\pi,\pi]$: chia tử cho $2\times$mẫu. $\frac{35\pi}3$: một vòng là $\frac{6\pi}3$; $35=6\cdot6-1$ ⇒ còn $-\frac\pi3$.`, R`Bẫy: chia thì <b>trừ</b> góc: $\frac\pi3-\left(-\frac\pi4\right)=\frac\pi3+\frac\pi4$, không phải $\frac\pi{12}$.`];
  /* d3 = e1e: (1 + i)^n + (1 − i)^n */
  const LN = {
    dm: K(1, R`De Moivre cho hai số liên hợp`, "Ch. 0 §2.4", R`$(1\pm i)^n=2^{n/2}\left(\cos\frac{n\pi}4\pm i\sin\frac{n\pi}4\right)$. Cộng: phần ảo triệt tiêu, được $2^{\frac n2+1}\cos\frac{n\pi}4$.`, "≈ 1,5 phút"),
    re: K(2, R`$z^n+\bar z^{\,n}=2\operatorname{Re}(z^n)$`, "Ch. 0 §2.2 (liên hợp), §2.4", R`$1-i=\overline{1+i}$ ⇒ tổng $=2\operatorname{Re}(1+i)^n=2\cdot2^{n/2}\cos\frac{n\pi}4$. Chỉ tính <b>một</b> lũy thừa và biết ngay phần ảo bằng $0$.`, "≈ 1 phút"),
    th: K(3, R`Truy hồi (dùng Viète)`, "Ch. 0 §3.6", R`$1\pm i$ có tổng $2$, tích $2$ ⇒ là nghiệm của $z^2=2z-2$ ⇒ $S_n=2S_{n-1}-2S_{n-2}$, $S_0=2$, $S_1=2$: dãy $2,2,0,-4,-8,-8,0,16,32,\dots$ Dùng để <b>thử</b> công thức: $n=3$: $2^{5/2}\cos\frac{3\pi}4=-4$ ✔.`, "≈ 1 phút")
  };
  /* d4 = e3a: z³ + 1 = 0 */
  const BA = {
    ct: K(1, R`Công thức căn bậc $n$`, "Ch. 0 §2.5", R`$-1$ có modul $1$, góc $\pi$ ⇒ các góc $\frac{\pi+2k\pi}3$: $\frac\pi3,\ \pi,\ \frac{5\pi}3$ ⇒ $\frac12+i\frac{\sqrt3}2$, $-1$, $\frac12-i\frac{\sqrt3}2$.`, "≈ 2 phút"),
    pt: K(2, R`Phân tích $z^3+1=(z+1)(z^2-z+1)$`, "Ch. 0 §3.5, §3.8", R`$z=-1$ hoặc $z^2-z+1=0$, $\Delta=-3$ ⇒ $z=\frac{1\pm i\sqrt3}2$.`, "≈ 1 phút"),
    quay: K(3, R`Một nghiệm rồi “quay”`, "Ch. 0 §2.5", R`Thấy ngay $z_0=-1$. Nhân với các căn bậc 3 của đơn vị $1,j,j^2$, trong đó $j=-\frac12+i\frac{\sqrt3}2$: được $-1$, $-j=\frac12-i\frac{\sqrt3}2$, $-j^2=\frac12+i\frac{\sqrt3}2$.`, "≈ 1 phút")
  };
  /* d5 = e5 (sin³x) */
  const S3 = {
    eu: K(1, R`Công thức Euler + nhị thức`, "Ch. 0 §2.4", R`$\sin^3x=\dfrac{(e^{ix}-e^{-ix})^3}{(2i)^3}=\dfrac{2i\sin3x-6i\sin x}{-8i}=\dfrac{3\sin x-\sin3x}4$.`, "≈ 2 phút"),
    lg: K(2, R`Công thức lượng giác lớp 11`, "Toán lớp 11", R`$\sin3x=3\sin x-4\sin^3x$ ⇒ $\sin^3x=\frac{3\sin x-\sin3x}4$.`, "≈ 20 giây"),
    hs: K(3, R`Hệ số bất định`, "Ch. II §3.5 · Ch. V §4.2", R`Hàm lẻ, bậc 3 ⇒ đặt $\sin^3x=A\sin x+B\sin3x$. $x=\frac\pi2$: $A-B=1$; $x=\frac\pi6$: $\frac A2+B=\frac18$ ⇒ $A=\frac34$, $B=-\frac14$.`, "≈ 1,5 phút")
  };
  /* d6 = e7: tổng lũy thừa p các căn bậc n của đơn vị */
  const TL = {
    csn: K(1, R`Tổng cấp số nhân công bội $q=\omega^p$`, "Ch. 0 §2.5 · Toán lớp 11", R`$\omega_k^p=(\omega^p)^k$ ⇒ $S=1+q+\cdots+q^{n-1}$ với $q^n=1$. $n\mid p$: $q=1$ ⇒ $S=n$. $n\nmid p$: $S=\frac{1-q^n}{1-q}=0$.`, "≈ 2 phút"),
    nhan: K(2, R`Nhân $S$ với $\omega^p$: tổng không đổi`, "Ch. 0 §1.4 (trường), §2.5", R`$\omega\cdot\omega_k=\omega_{k+1}$ (và $\omega_n=\omega_0$) nên nhân $S$ với $\omega^p$ chỉ hoán vị các số hạng: $\omega^pS=S$ $\iff(\omega^p-1)S=0$. $n\nmid p$ ⇒ $\omega^p\neq1$ ⇒ $S=0$. Còn $n\mid p$ thì mỗi số hạng bằng $1$ ⇒ $S=n$.`, "≈ 1,5 phút"),
    gom: K(3, R`Gom các số hạng bằng nhau`, "Ch. 0 §2.5 + Bài 6", R`Gọi $d=\gcd(n,p)$, $m=\frac nd$. Các $\omega_k^p$ chạy qua đủ $m$ căn bậc $m$ của đơn vị, mỗi số xuất hiện $d$ lần ⇒ $S=d\cdot(\text{tổng các căn bậc }m\text{ của }1)$: bằng $0$ nếu $m\gt1$, bằng $n$ nếu $m=1$. Ví dụ $n=4,\ p=2$: $1,-1,1,-1$, tổng $0$.`, "≈ 3 phút")
  };
  const TL_MEO = [R`Thử nhanh với $n=2$: hai căn $1,-1$ ⇒ $S=1+(-1)^p$: bằng $2$ khi $p$ chẵn, $0$ khi $p$ lẻ — đúng công thức.`, R`Bẫy: dùng công thức cấp số nhân khi $q=1$ (chia cho $0$). Luôn tách trường hợp $q=1$ <b>trước</b>.`, R`Điều kiện $\omega^p=1\iff n\mid p$ chỉ đúng khi $\omega$ là căn <b>nguyên thủy</b>; ở đây chọn $\omega=\cos\frac{2\pi}n+i\sin\frac{2\pi}n$. Phải nêu rõ $\omega$ là số nào.`];
  /* d7 = e8b: chia cho X − 1 */
  const HO = {
    h: K(1, "Sơ đồ Horner", "Ch. 0 §3.5", R`$c=1$, hệ số $1,-2,4,-6,8$: hạ $1$; $-2+1=-1$; $4-1=3$; $-6+3=-3$; $8-3=5$ ⇒ $Q=X^3-X^2+3X-3$, $R=5$.`, "≈ 40 giây"),
    dt: K(2, "Đặt tính chia Euclid", "Ch. 0 §3.3", R`Bốn lượt chia – nhân – trừ, lần lượt được $X^3$, $-X^2$, $3X$, $-3$; dư $5$. Đúng nhưng viết dài gấp ba.`, "≈ 2 phút"),
    pc: K(3, R`Chỉ cần dư: tính $P(1)$`, "Ch. 0 §3.5 (định lý Bézout)", R`$P(1)=1-2+4-6+8=5$. Khi đề chỉ hỏi dư thì dừng ở đây. Muốn có thương: $P-5=(X-1)Q$.`, "≈ 10 giây")
  };
  /* d8 = e9a */
  const UC = {
    eu: K(1, R`Thuật toán Euclid, khử mẫu bằng cách nhân hằng số`, "Ch. 0 §3.4, §3.3", R`$3P-XQ=-7(2X^4-3X^3+2X-3)$, giữ $R_1'=2X^4-3X^3+2X-3$. $4Q=(6X+9)R_1'-(X^3+1)$, giữ $X^3+1$. $R_1'=(2X-3)(X^3+1)$, dư $0$ ⇒ $\gcd=X^3+1$.`, "≈ 5 phút"),
    pt: K(2, R`Nhóm hạng tử, phân tích trước`, "Ch. 0 §3.4, §3.5 · Toán lớp 8", R`$Q=X^3(3X^2-7)+(3X^2-7)=(X^3+1)(3X^2-7)$. $P=X^3(X^3+1)-7X(X^3+1)+7(X^3+1)$ $=(X^3+1)(X^3-7X+7)$. Nghiệm của $3X^2-7$ có $X^2=\frac73$ ⇒ $X^3-7X+7=7-\frac{14}3X\neq0$ (vì $X=\pm\sqrt{7/3}\neq\frac32$) ⇒ hai thừa số còn lại nguyên tố cùng nhau ⇒ $\gcd=X^3+1$.`, "≈ 2 phút"),
    thu: K(3, R`Phân tích đa thức dễ ($Q$), thử nghiệm vào $P$`, "Ch. 0 §3.5, §3.6", R`$Q=(X^3+1)(3X^2-7)$. Thay $X^3=-1$ vào $P$: $1+7X-8-7X+7=0$ ⇒ cả ba nghiệm của $X^3+1$ đều là nghiệm của $P$ ⇒ $X^3+1\mid P$. Thay $X^2=\frac73$: $X^3=\frac73X$, được $P=\left(\frac73X+1\right)\left(7-\frac{14}3X\right)\neq0$. Vậy $\gcd=X^3+1$.`, "≈ 2 phút")
  };
  const UC_MEO = [R`Đa thức có 4 hạng tử với hệ số lặp ($3,-7,3,-7$) ⇒ nhóm 2 + 2 ngay.`, R`Chỉ cần UCLN thì được nhân/chia phần dư với hằng số khác $0$. Cần cả $U,V$ (Bài 10) thì phải ghi lại hằng số đã nhân.`, R`Thử lại: $\gcd$ phải chia hết <b>cả hai</b> đa thức — kiểm bằng cách thay $X^3=-1$.`];
  /* d9 = e12 */
  const V2 = {
    vi: K(1, R`Viète`, "Ch. 0 §3.6", R`$(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2=\frac{b^2}{a^2}-\frac{4c}a$. Nhân $a^2$: $b^2-4ac$.`, "≈ 1 phút"),
    ct: K(2, R`Công thức nghiệm`, "Ch. 0 §3.8", R`$x_{1,2}=\frac{-b\pm r}{2a}$ với $r^2=b^2-4ac$ ⇒ $x_1-x_2=\pm\frac ra$ ⇒ $a^2(x_1-x_2)^2=r^2=b^2-4ac$. Đúng cả khi $r$ là số phức.`, "≈ 1 phút"),
    dh: K(3, R`$2ax_1+b=a(x_1-x_2)$`, "Ch. 0 §3.6", R`Vì $b=-a(x_1+x_2)$ nên $2ax_1+b=a(x_1-x_2)$. Mặt khác $(2ax_1+b)^2=4a(ax_1^2+bx_1+c)+b^2-4ac=b^2-4ac$. (Vế trái là $f'(x_1)$ — cùng ý tưởng với Bài 13.)`, "≈ 1,5 phút"),
    dt: K(4, R`Định thức Vandermonde bình phương`, "Ch. V §2.1, §2.3", R`$V=\begin{pmatrix}1&1\\x_1&x_2\end{pmatrix}$, $\det V=x_2-x_1$. $(\det V)^2=\det(V\,{}^tV)=\begin{vmatrix}2&S_1\\S_1&S_2\end{vmatrix}=2S_2-S_1^2$, với $S_1=-\frac ba$, $S_2=x_1^2+x_2^2=\frac{b^2-2ac}{a^2}$ ⇒ $\frac{b^2-4ac}{a^2}$. Dài hơn, nhưng tổng quát được cho bậc 3 (Bài 13).`, "≈ 3 phút")
  };
  /* d10 = e14b */
  const C45 = {
    ht: K(1, R`Thử nghiệm nguyên + Horner`, "Ch. 0 §3.8, §3.5", R`Ước của $98$: $1,2,7,14,49,98$. $P(2)=8+90-98=0$ ⇒ $(x-2)(x^2+2x+49)=0$ ⇒ $x=2$ hoặc $x=-1\pm4\sqrt3\,i$.`, "≈ 1,5 phút"),
    ca: K(2, "Cardano", "Ch. 0 §3.8", R`$\frac{q^2}4+\frac{p^3}{27}=2401+3375=5776=76^2$. $u^3=49+76=125$, $v^3=49-76=-27$ ⇒ $u=5$, $v=-3$, $uv=-15=-\frac p3$ ✔ ⇒ $x=2$. Hai nghiệm còn lại: $ju+j^2v$ và $j^2u+jv$ $=-\frac{u+v}2\pm i\frac{\sqrt3}2(u-v)=-1\pm4\sqrt3\,i$.`, "≈ 4 phút"),
    hd: K(3, R`Hằng đẳng thức $x^3+a^3+b^3-3abx$`, "Ch. 0 §3.8 (ý tưởng Cardano)", R`$x^3+a^3+b^3-3abx=(x+a+b)(x^2+a^2+b^2-ax-bx-ab)$. Cần $ab=-15$ và $a^3+b^3=-98$: đoán $a=-5$, $b=3$ ($-125+27=-98$ ✔) ⇒ $(x-2)(x^2+2x+49)=0$.`, "≈ 2 phút")
  };
  /* d11 = lt3: 3x⁴ + 5x³ + x² + 5x − 2 */
  const HT = {
    uv: K(1, R`Liệt kê ứng viên, thử bằng Horner`, "Ch. 0 §3.8, §3.5", R`$p\mid2$, $q\mid3$: $\pm1,\pm2,\pm\frac13,\pm\frac23$ (8 số). $P(-2)=48-40+4-10-2=0$ ✔; Horner: $3,-1,3,-1$ ⇒ $3x^3-x^2+3x-1=(3x-1)(x^2+1)$ ⇒ nghiệm $-2$ và $\frac13$.`, "≈ 3 phút"),
    loc: K(2, R`Lọc ứng viên bằng $P(1)$, $P(-1)$`, "Ngoài giáo trình (bổ đề Gauss) · Ch. 0 §3.8", R`$P(1)=12$, $P(-1)=-8$. Nghiệm $\frac pq$ phải có $(p-q)\mid12$ và $(p+q)\mid8$. Loại $\pm1$ (vì $P(\pm1)\neq0$), $2$ ($3\nmid8$), $\frac23$ ($5\nmid8$), $-\frac23$ ($-5\nmid12$). Chỉ còn $-2$, $\frac13$, $-\frac13$.`, "≈ 2 phút"),
    cl: K(3, R`Tách phần bậc chẵn – phần bậc lẻ`, "Ch. 0 §3.4 · Toán lớp 8 (nhóm hạng tử)", R`Chẵn: $3x^4+x^2-2=(3x^2-2)(x^2+1)$. Lẻ: $5x^3+5x=5x(x^2+1)$. Nhân tử chung $x^2+1$ ⇒ $P=(x^2+1)(3x^2+5x-2)=(x^2+1)(3x-1)(x+2)$.`, "≈ 1 phút")
  };
  const HT_MEO = [R`Tách chẵn – lẻ chỉ mất 20 giây để thử: nếu hai phần có nhân tử chung $x^2-m$ thì $P$ chia hết cho $x^2-m$. Dùng lại được ở Bài 15, Bài 16b.`, R`Bẫy: đảo vai trò $p,q$. Nhớ: $q$ (mẫu) chia hệ số <b>cao nhất</b>, $p$ (tử) chia hệ số <b>tự do</b>.`, R`$x^2+1$ không có nghiệm hữu tỉ (cũng không có nghiệm thực) — phải nói rõ rồi mới kết luận “chỉ có $-2$ và $\frac13$”.`];
  /* d12 = X⁴ + 1 */
  const X4 = {
    ng: K(1, R`Tìm 4 nghiệm phức rồi ghép cặp liên hợp`, "Ch. 0 §2.5, §3.6, §3.7", R`Nghiệm: góc $\pm\frac\pi4$, $\pm\frac{3\pi}4$. $\mathbb C$: tích bốn nhân tử $X-\frac{\pm1\pm i}{\sqrt2}$. $\mathbb R$: $2\cos\frac\pi4=\sqrt2$, $2\cos\frac{3\pi}4=-\sqrt2$ ⇒ $(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$.`, "≈ 2 phút"),
    tb: K(2, R`Thêm bớt $2X^2$: hiệu hai bình phương`, "Ch. 0 §3.7 · Toán lớp 8", R`$X^4+1=(X^2+1)^2-(\sqrt2X)^2=(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$. Giải hai tam thức ($\Delta=-2$) để có dạng trên $\mathbb C$: $X=\frac{\pm\sqrt2\pm i\sqrt2}2$.`, "≈ 45 giây"),
    i: K(3, R`$X^4+1=(X^2)^2-i^2$`, "Ch. 0 §2.5, §3.6", R`$=(X^2-i)(X^2+i)$; căn bậc hai của $i$ là $\pm\frac{1+i}{\sqrt2}$, của $-i$ là $\pm\frac{1-i}{\sqrt2}$ ⇒ bốn nhân tử trên $\mathbb C$; ghép liên hợp để về $\mathbb R$.`, "≈ 1,5 phút")
  };
  /* d13 = e19 câu 2 */
  const PT = {
    che: K(1, R`Che nhân tử`, "Ch. 0 §3.9", R`Che $X-1$, thay $X=1$: $\frac2{(-1)(-2)}=1$. Che $X-2$, thay $2$: $\frac2{1\cdot(-1)}=-2$. Che $X-3$, thay $3$: $\frac2{2\cdot1}=1$.`, "≈ 45 giây"),
    dh: K(2, R`Công thức $A=\dfrac{P(a)}{Q'(a)}$`, "Ch. 0 §3.9 (Bài 18)", R`$Q=X^3-6X^2+11X-6$, $Q'=3X^2-12X+11$: $Q'(1)=2$, $Q'(2)=-1$, $Q'(3)=2$ ⇒ $\frac22=1$, $\frac2{-1}=-2$, $\frac22=1$. Tiện khi mẫu cho ở dạng <b>khai triển</b>.`, "≈ 1,5 phút"),
    hs: K(3, R`Hệ số bất định ⇒ hệ tuyến tính`, "Ch. 0 §3.9 · Ch. II §3.5", R`Quy đồng: $A(X-2)(X-3)+B(X-1)(X-3)+C(X-1)(X-2)=2$. Đồng nhất: $A+B+C=0$, $5A+4B+3C=0$, $6A+3B+2C=2$. Khử Gauss: $(A,B,C)=(1,-2,1)$. Luôn làm được nhưng chậm nhất.`, "≈ 4 phút")
  };
  const PT_MEO = [R`Thử lại 5 giây: bậc tử $\le$ bậc mẫu $-2$ ⇒ <b>tổng các hệ số</b> bậc nhất bằng $0$: $1-2+1=0$ ✔ (nhân hai vế với $X$ rồi cho $X\to\infty$).`, R`Thử thêm một điểm: $X=0$: vế trái $\frac2{-6}=-\frac13$; vế phải $-1+1-\frac13=-\frac13$ ✔.`, R`Bẫy: che nhân tử chỉ dùng cho nghiệm <b>đơn</b> (hoặc hệ số ở lũy thừa cao nhất của nghiệm bội).`];
  /* e13: biệt thức bậc 3 */

  C.cach = {
    /* ===================== VÍ DỤ MẪU CỦA CÁC DẠNG ===================== */
    d1: H(R`Ví dụ: $\dfrac{1-i}{1+i}$ (cũng là Bài 1, câu đầu)`) + CH.lh + CH.nhin + CH.lg + CH.he +
      BEST(R`Bài này: <b>Cách 1</b> (chắc chắn, 30 giây), dùng <b>Cách 2</b> để kiểm. Quy tắc chung của dạng: cộng/nhân ⇒ khai triển với $i^2=-1$; chia ⇒ nhân liên hợp mẫu; lũy thừa từ 4 trở lên hoặc mũ chữ $n$ ⇒ chuyển sang lượng giác (dạng 3).`) +
      MEO(R`Thuộc lòng: $(1+i)^2=2i$, $(1-i)^2=-2i$, $\frac1i=-i$, $\frac{1+i}{1-i}=i$.`, R`Thử lại: nhân kết quả với mẫu: $-i(1+i)=1-i$ ✔.`, R`Bẫy: $\operatorname{Im}(-i)=-1$, <b>không phải</b> $-i$. Phần ảo là một số thực.`),
    d2: H(R`Ví dụ: modul và argument của $\left(\dfrac{1+i\sqrt3}{1-i}\right)^{20}$ (cũng là Bài 2, câu 3)`) + TH.lg + TH.ds +
      BEST(R`<b>Cách 1</b> — đề hỏi modul và argument nên đi thẳng bằng lượng giác. Quy tắc chung: có tích, thương, lũy thừa thì <b>không khai triển</b>; tính modul và góc riêng rồi mới ghép. Cách 2 dùng để kiểm tra khi góc là bội của $\frac\pi4$ hoặc $\frac\pi6$.`) +
      MEO(R`Tìm góc: vẽ nhanh điểm $(a,b)$, xem góc phần tư <b>trước</b>, rồi mới tính góc nhọn $\alpha$ với $\tan\alpha=\left|\frac ba\right|$. Góc phần tư I: $\alpha$; II: $\pi-\alpha$; III: $-\pi+\alpha$; IV: $-\alpha$.`, ...TH_MEO),
    d3: H(R`Ví dụ: $(1+i)^n+(1-i)^n$ (cũng là Bài 1, câu 5)`) + LN.dm + LN.re + LN.th +
      BEST(R`<b>Cách 2</b>: thấy hai số liên hợp cùng mũ thì viết ngay $2\operatorname{Re}(z^n)$. Quy tắc chung của dạng: mũ lớn ⇒ de Moivre; mũ nhỏ hoặc cơ số “đẹp” ($(1\pm i)^2=\pm2i$, $(1+i\sqrt3)^3=-8$, $\left(-\frac12+i\frac{\sqrt3}2\right)^3=1$) ⇒ tách mũ thành nhóm.`) +
      MEO(R`Thử công thức với $n=0$ (được $2$), $n=1$ (được $2$), $n=2$ (được $0$).`, R`Hiệu $z^n-\bar z^{\,n}=2i\operatorname{Im}(z^n)$: với bài này là $2^{\frac n2+1}i\sin\frac{n\pi}4$.`, R`Bẫy: $(\sqrt2)^n=2^{n/2}$, không phải $2^n$; nhân thêm $2$ được $2^{\frac n2+1}$.`),
    d4: H(R`Ví dụ: $z^3+1=0$ (cũng là Bài 3, câu đầu)`) + BA.ct + BA.pt + BA.quay +
      BEST(R`Bài này: <b>Cách 2</b> (1 phút). Quy tắc chung: $n=3,4,6$ và vế phải là số thực ⇒ phân tích nhân tử hoặc quay; vế phải phức hoặc $n$ khác ⇒ công thức căn bậc $n$ (Cách 1), không cần suy nghĩ.`) +
      MEO(R`Căn bậc hai dạng đại số: giải $x^2-y^2=a$, $2xy=b$, $x^2+y^2=|w|$; dấu của $b$ cho biết $x,y$ cùng dấu hay trái dấu.`, R`Thử lại: tổng $n$ nghiệm của $z^n=w$ ($n\ge2$) bằng $0$: $\frac12+\frac12-1=0$ ✔ (Viète).`, R`Bẫy: chỉ ghi $z=-1$ rồi dừng. Trên $\mathbb C$, $z^n=w\neq0$ luôn có <b>đủ $n$</b> nghiệm.`),
    d5: H(R`Ví dụ: hạ bậc $\sin^3x$ (cũng là Bài 5, câu đầu)`) + S3.eu + S3.lg + S3.hs +
      BEST(R`$\sin^3x,\cos^3x$: <b>Cách 2</b> nếu nhớ công thức góc nhân ba. Quy tắc chung: từ mũ 4 trở lên dùng <b>Euler</b> (Cách 1); chiều ngược lại ($\cos nx$ theo $\cos x,\sin x$) dùng <b>de Moivre + nhị thức Newton</b> (Bài 4).`) +
      MEO(R`Mũ $n$ chẵn ⇒ chỉ có các góc chẵn và một hằng số; $n$ lẻ ⇒ chỉ có các góc lẻ. $\sin^n$ với $n$ lẻ ra $\sin$, với $n$ chẵn ra $\cos$.`, R`Thử $x=\frac\pi2$: $\frac{3-(-1)}4=1$ ✔.`, R`Bẫy: $(2i)^3=-8i$ (không phải $8i$); $e^{ikx}-e^{-ikx}=2i\sin kx$ có chữ $i$.`),
    d6: H(R`Ví dụ: $S=\omega_0^p+\cdots+\omega_{n-1}^p$ (cũng là Bài 7)`) + TL.csn + TL.nhan + TL.gom +
      BEST(R`<b>Cách 1</b> — lời giải chuẩn, ít phải giải thích. Quy tắc chung: tổng các lũy thừa liên tiếp ⇒ cấp số nhân, <b>tách $q=1$ trước</b>; tổng $\cos$, $\sin$ của góc cách đều ⇒ lấy phần thực, phần ảo của tổng đó (Bài 11, bổ sung x4).`) +
      MEO(...TL_MEO),
    d7: H(R`Ví dụ: chia $X^4-2X^3+4X^2-6X+8$ cho $X-1$ (cũng là Bài 8b)`) + HO.h + HO.dt + HO.pc +
      BEST(R`<b>Cách 1</b> cho mọi phép chia cho $X-c$. Quy tắc chung: chia cho $X-c$ ⇒ Horner; chia cho bậc $\ge2$ ⇒ đặt tính; chỉ hỏi dư ⇒ thay nghiệm của số chia (Cách 3).`) +
      MEO(R`Chia cho $X+c$ thì lấy số $-c$ đặt vào Horner. Chia cho $2X-1$: làm Horner với $\frac12$ rồi chia thương cho $2$, dư giữ nguyên.`, R`Bẫy: thiếu bậc nào phải ghi hệ số $0$ vào bảng.`, R`Kiểm tra bằng Cách 3: số cuối của bảng phải bằng $P(c)$, tính nhẩm độc lập.`),
    d8: H(R`Ví dụ: $\gcd(X^6-7X^4+8X^3-7X+7,\ 3X^5-7X^3+3X^2-7)$ (cũng là Bài 9a)`) + UC.eu + UC.pt + UC.thu +
      BEST(R`Bài này: <b>Cách 2</b>. Quy tắc chung: dành 30 giây thử nhóm hạng tử hoặc thử nghiệm $\pm1$; được thì phân tích, không được thì chạy Euclid ngay. Nếu đề hỏi cả $U,V$ thì xem Bài 10: Euclid mở rộng, hoặc chia hai vế cho $\gcd$ rồi thay nghiệm.`) +
      MEO(...UC_MEO),
    d9: H(R`Ví dụ: $a^2(x_1-x_2)^2=b^2-4ac$ (cũng là Bài 12)`) + V2.vi + V2.ct + V2.dh + V2.dt +
      BEST(R`<b>Cách 1</b>. Quy tắc chung của dạng: biểu thức <b>đối xứng</b> của các nghiệm ⇒ đưa về tổng, tích (Viète), không giải ra nghiệm. Tích các hiệu $x_i-x_j$ ⇒ nghĩ tới $f'(x_i)$ hoặc định thức Vandermonde.`) +
      MEO(R`Ba đẳng thức hay dùng: $x_1^2+x_2^2=S^2-2P$; $(x_1-x_2)^2=S^2-4P$; $x_1^3+x_2^3=S^3-3SP$.`, R`Thử số: $x^2-3x+2$: nghiệm $1,2$ ⇒ $(1-2)^2=1$ và $9-8=1$ ✔.`, R`Bẫy: dấu trong Viète: tổng $=-\frac ba$; tích của $n$ nghiệm có dấu $(-1)^n$.`),
    d10: H(R`Ví dụ: $x^3+45x-98=0$ (cũng là Bài 14b)`) + C45.ht + C45.ca + C45.hd +
      BEST(R`Đề chỉ nói “giải” ⇒ <b>Cách 1</b>. Đề ghi rõ “bằng Cardano” như ví dụ này ⇒ trình bày <b>Cách 2</b>, dùng Cách 1 ngoài nháp để biết trước đáp số. Bậc 4: thử nghiệm hữu tỉ → tách chẵn – lẻ → đưa về hiệu hai bình phương (Bài 15, lt2).`) +
      MEO(R`$x^3+45x-98$ có đạo hàm $3x^2+45\gt0$ ⇒ đúng <b>một</b> nghiệm thực. Tìm được $x=2$ thì hai nghiệm còn lại chắc chắn là phức liên hợp.`, R`Có một nghiệm $x_0$ thì dùng Viète: hai nghiệm kia có tổng $-2$, tích $49$ ⇒ $t^2+2t+49=0$.`, R`Bẫy Cardano: phải chọn $u,v$ sao cho $uv=-\frac p3$; $v^3=-27$ thì $v=-3$ chứ không phải $3$.`),
    d11: H(R`Ví dụ: nghiệm hữu tỉ của $3x^4+5x^3+x^2+5x-2$ (cũng là lt3)`) + HT.uv + HT.loc + HT.cl +
      BEST(R`Bài này: <b>Cách 3</b> nhanh nhất. Quy tắc chung: viết danh sách ứng viên (bắt buộc để có điểm), dùng $P(1),P(-1)$ và dấu của hệ số để loại bớt, thử bằng Horner; gặp nghiệm thì <b>hạ bậc ngay</b> rồi mới thử tiếp.`) +
      MEO(...HT_MEO, R`Mọi hệ số dương ⇒ không có nghiệm dương. Hệ số đan dấu ⇒ không có nghiệm âm (Bài 16a).`),
    d12: H(R`Ví dụ: phân tích $X^4+1$ (cũng là Bài 17, câu 1)`) + X4.ng + X4.tb + X4.i +
      BEST(R`Riêng $X^4+1$: <b>Cách 2</b>. Quy tắc chung cho $X^n\pm1$: <b>Cách 1</b> — vẽ $n$ nghiệm trên đường tròn đơn vị, giữ nghiệm thực, ghép cặp liên hợp thành $X^2-2\cos\theta\,X+1$.`) +
      MEO(R`Đếm bậc: trên $\mathbb R$ số nhân tử bậc 1 cộng hai lần số nhân tử bậc 2 phải bằng $n$.`, R`Thử lại bằng $X=1$: $(2-\sqrt2)(2+\sqrt2)=2=1^4+1$ ✔.`, R`Bẫy: “$X^4+1$ không có nghiệm thực nên không phân tích được trên $\mathbb R$” — sai. Trên $\mathbb R$ mọi đa thức bậc $\ge3$ đều phân tích được.`),
    d13: H(R`Ví dụ: $\dfrac2{(X-1)(X-2)(X-3)}$ (cũng là Bài 19, câu 2)`) + PT.che + PT.dh + PT.hs +
      BEST(R`<b>Cách 1</b>. Quy tắc chung: nghiệm đơn ⇒ che nhân tử; nghiệm bội cao ⇒ đặt $Y=X-a$ hoặc Horner liên tiếp; tam thức $X^2+pX+q$ ⇒ biến đổi tử cho xuất hiện tam thức, sau đó mới tới hệ số bất định.`) +
      MEO(...PT_MEO, R`Việc đầu tiên luôn là so bậc: tử $\ge$ mẫu ⇒ chia lấy phần nguyên trước.`),
    d14: H(R`Ví dụ: $\mathbb Z_6$ có là trường không?`) +
      K(1, R`Chỉ ra ước của không`, "Ch. 0 §1.3, §1.4", R`$[2]\neq[0]$, $[3]\neq[0]$ nhưng $[2][3]=[0]$. Nếu $[2]$ có nghịch đảo thì $[3]=[2]^{-1}[2][3]=[0]$, vô lý ⇒ không là trường.`, "≈ 1 phút") +
      K(2, R`Liệt kê hàng của $[2]$ trong bảng nhân`, "Ch. 0 §1.4", R`$[2]\cdot[0],\dots,[2]\cdot[5]$ lần lượt là $[0],[2],[4],[0],[2],[4]$ — không có $[1]$ ⇒ $[2]\neq[0]$ không có nghịch đảo ⇒ vi phạm tiên đề nghịch đảo.`, "≈ 1 phút") +
      K(3, R`Tính chẵn lẻ`, "Ch. 0 §1.4 · số học", R`$[2][x]=[1]\iff2x-1$ chia hết cho $6$; nhưng $2x-1$ lẻ còn bội của $6$ là số chẵn ⇒ vô lý.`, "≈ 30 giây") +
      K(4, R`Dùng định lý: $\mathbb Z_n$ là trường $\iff n$ nguyên tố`, "Ch. 0 §1.4 · bổ sung x1", R`$6=2\cdot3$ không nguyên tố ⇒ $\mathbb Z_6$ không là trường. Nhanh nhất nếu đề cho phép dùng kết quả đã biết; nên kèm một dòng $[2][3]=[0]$.`, "≈ 15 giây") +
      BEST(R`<b>Cách 1</b> — ngắn và tự đầy đủ. Quy tắc chung của dạng: muốn chứng minh “<b>là</b>” thì kiểm đủ mọi tiên đề, bắt đầu từ tính <b>đóng</b>; muốn bác bỏ thì chỉ cần <b>một phản ví dụ</b> bằng số cụ thể.`) +
      MEO(R`$\mathbb Z_6$ vẫn là <b>vành giao hoán có đơn vị</b>; chỉ hỏng tiên đề nghịch đảo.`, R`Trong $\mathbb Z_n$: $[a]$ khả nghịch $\iff\gcd(a,n)=1$. Với $n=6$: chỉ $[1]$ và $[5]$.`, R`Bẫy: đòi nghịch đảo cho cả $[0]$. Trong trường chỉ yêu cầu với phần tử khác $0$.`),

    /* ===================== BÀI TẬP GIÁO TRÌNH ===================== */
    e1: H(R`1) $\dfrac{1-i}{1+i}$`) + CH.lh + CH.nhin + CH.lg +
      H(R`2) $\dfrac{(1+2i)^3-(1-i)^3}{(3+2i)^3-(2+i)^3}$`) +
      K(1, R`Khai triển từng lập phương`, "Ch. 0 §2.2", R`$(1+2i)^3=-11-2i$, $(1-i)^3=-2-2i$ ⇒ tử $-9$. $(3+2i)^3=-9+46i$, $(2+i)^3=2+11i$ ⇒ mẫu $-11+35i$. Nhân liên hợp: $\frac{99+315i}{1346}$.`, "≈ 5 phút") +
      K(2, R`$a^3-b^3=(a-b)(a^2+ab+b^2)$`, "Ch. 0 §2.2 · Toán lớp 8", R`Tử: $a-b=3i$, $a^2+ab+b^2=(-3+4i)+(3+i)-2i=3i$ ⇒ $3i\cdot3i=-9$. Mẫu: $a-b=1+i$, $a^2+ab+b^2=(5+12i)+(4+7i)+(3+4i)=12+23i$ ⇒ $(1+i)(12+23i)=-11+35i$.`, "≈ 3 phút") +
      H(R`3) $(1+i\sqrt3)^5$`) +
      K(1, "De Moivre", "Ch. 0 §2.4", R`Modul $2$, góc $\frac\pi3$ ⇒ $32\left(\cos\frac{5\pi}3+i\sin\frac{5\pi}3\right)=16-16\sqrt3\,i$.`, "≈ 1 phút") +
      K(2, R`Dùng $(1+i\sqrt3)^3=-8$`, "Ch. 0 §2.2", R`$(1+i\sqrt3)^2=-2+2\sqrt3\,i$; nhân $-8$: $16-16\sqrt3\,i$.`, "≈ 45 giây") +
      H(R`4) $\left(-\frac12\pm i\frac{\sqrt3}2\right)^{24}$`) +
      K(1, "De Moivre", "Ch. 0 §2.4", R`Modul $1$, góc $\pm\frac{2\pi}3$; nhân $24$: $\pm16\pi$ ⇒ bằng $1$.`, "≈ 1 phút") +
      K(2, R`Nhận ra căn bậc 3 của đơn vị`, "Ch. 0 §2.5", R`Hai số này là $j$ và $\bar j$, nghiệm của $z^2+z+1=0$ ⇒ $z^3=1$ ⇒ $z^{24}=(z^3)^8=1$.`, "≈ 15 giây") +
      H(R`5) $(1+i)^n+(1-i)^n$`) + LN.dm + LN.re + LN.th +
      H(R`6) $\sqrt{3+i\sqrt3}$`) +
      K(1, R`Hệ đại số $x^2-y^2$, $2xy$, $x^2+y^2$`, "Ch. 0 §2.5, §2.1", R`$x^2-y^2=3$, $2xy=\sqrt3$, $x^2+y^2=2\sqrt3$ ⇒ $x^2=\frac{3+2\sqrt3}2$, $y^2=\frac{2\sqrt3-3}2$, $x,y$ cùng dấu.`, "≈ 2 phút") +
      K(2, R`Công thức căn bậc hai dạng lượng giác`, "Ch. 0 §2.5", R`$3+i\sqrt3=2\sqrt3\left(\cos\frac\pi6+i\sin\frac\pi6\right)$ ⇒ căn: $\pm\sqrt[4]{12}\left(\cos\frac\pi{12}+i\sin\frac\pi{12}\right)$. Khớp Cách 1 vì $2\sqrt3\cos^2\frac\pi{12}=\sqrt3\left(1+\frac{\sqrt3}2\right)=\frac{3+2\sqrt3}2$.`, "≈ 1 phút") +
      BEST(R`Câu 1: liên hợp. Câu 2: <b>hằng đẳng thức</b> $a^3-b^3$. Câu 3, 4: gom mũ 3. Câu 5: $2\operatorname{Re}(z^n)$. Câu 6: đề hỏi phần thực, phần ảo dạng đại số nên dùng <b>hệ đại số</b>. Quy tắc: chia ⇒ liên hợp; mũ lớn ⇒ lượng giác; căn bậc hai ⇒ hệ ba phương trình.`) +
      MEO(R`Bốn hằng số nên thuộc: $(1\pm i)^2=\pm2i$; $(1\pm i\sqrt3)^3=-8$; $j^3=1$; $i^4=1$.`, R`Bẫy câu 6: $\sqrt{\ }$ của số phức có <b>hai</b> giá trị đối nhau, phải ghi dấu $\pm$.`, R`Bẫy câu 2: $(2i)^3=-8i$, $(2i)^2=-4$. Sai dấu ở đây là hỏng cả câu.`, R`Bẫy chung: phần ảo là số thực: $\operatorname{Im}(-i)=-1$.`),
    e2: H(R`1) $-1+i$ và 2) $-1-i\sqrt3$`) +
      K(1, R`$\cos\varphi=\frac ar$, $\sin\varphi=\frac br$ + góc phần tư`, "Ch. 0 §2.3", R`$-1+i$: $r=\sqrt2$, góc phần tư II ⇒ $\frac{3\pi}4$. $-1-i\sqrt3$: $r=2$, góc phần tư III ⇒ $-\frac{2\pi}3$.`, "≈ 2 phút") +
      K(2, R`Đưa về số quen thuộc bằng một phép quay`, "Ch. 0 §2.4", R`$-1+i=i(1+i)$ ⇒ góc $\frac\pi2+\frac\pi4=\frac{3\pi}4$. $-1-i\sqrt3=-(1+i\sqrt3)$ ⇒ góc $\frac\pi3-\pi=-\frac{2\pi}3$.`, "≈ 1 phút") +
      H(R`3) $\left(\dfrac{1+i\sqrt3}{1-i}\right)^{20}$`) + TH.lg + TH.ds +
      H(R`4) $(1+\cos\varphi+i\sin\varphi)^n$`) +
      K(1, R`Công thức nhân đôi`, "Ch. 0 §2.4 · Toán lớp 11", R`$1+\cos\varphi=2\cos^2\frac\varphi2$, $\sin\varphi=2\sin\frac\varphi2\cos\frac\varphi2$ ⇒ cơ số $=2\cos\frac\varphi2\left(\cos\frac\varphi2+i\sin\frac\varphi2\right)$. Với $\varphi\in(-\pi,\pi)$: modul $2^n\cos^n\frac\varphi2$, $\operatorname{Arg}=\frac{n\varphi}2+2k\pi$.`, "≈ 2 phút") +
      K(2, R`“Đặt nửa góc ra ngoài”`, "Ch. 0 §2.4 (Euler)", R`$1+e^{i\varphi}=e^{i\varphi/2}\left(e^{-i\varphi/2}+e^{i\varphi/2}\right)=2\cos\frac\varphi2\,e^{i\varphi/2}$. Một dòng, không cần nhớ công thức nhân đôi.`, "≈ 1 phút") +
      K(3, R`Hình học: đường chéo hình thoi`, "Ch. 0 §2.3 · Ch. I §1.2, §3.1", R`$1$ và $\cos\varphi+i\sin\varphi$ là hai vector đơn vị; tổng là đường chéo hình thoi nên nằm trên <b>phân giác</b> ⇒ góc $\frac\varphi2$, độ dài $2\cos\frac\varphi2$ (với $\varphi\in(-\pi,\pi)$). Nâng lũy thừa $n$.`, "≈ 1 phút") +
      BEST(R`Câu 1, 2: vẽ điểm, đọc góc phần tư. Câu 3: <b>lượng giác</b>. Câu 4: <b>Cách 2</b>, dùng hình thoi để nhớ. Quy tắc: tổng $1+e^{i\varphi}$ hay hiệu $1-e^{i\varphi}$ ⇒ luôn đặt $e^{i\varphi/2}$ ra ngoài.`) +
      MEO(...TH_MEO, R`Bẫy câu 4: $2\cos\frac\varphi2$ chỉ là modul khi nó <b>dương</b>. Nếu $\cos\frac\varphi2\lt0$ thì modul là $\left|2\cos\frac\varphi2\right|^n$ và góc cộng thêm $n\pi$; nếu bằng $0$ thì số đó bằng $0$, không có argument.`, R`Giáo trình (tr. 5) in $\arg(\sqrt3-i)=-\frac\pi3$; giá trị đúng là $-\frac\pi6$. Đừng lấy nhầm làm mẫu.`),
    e3: H(R`1) $z^3+1=0$`) + BA.ct + BA.pt + BA.quay +
      H(R`2) $z^5-1=0$`) +
      K(1, R`Công thức căn bậc 5 của đơn vị`, "Ch. 0 §2.5", R`$z_k=\cos\frac{2k\pi}5+i\sin\frac{2k\pi}5$, $k=0,\dots,4$.`, "≈ 30 giây") +
      K(2, R`Đại số: chia $z-1$, đặt $t=z+\frac1z$`, "Ch. 0 §3.5, §3.8", R`$z^4+z^3+z^2+z+1=0$; chia $z^2$: $t^2+t-1=0$ ⇒ $t=\frac{-1\pm\sqrt5}2$, rồi $z^2-tz+1=0$. Vì $t=2\cos\frac{2k\pi}5$ nên được thêm $\cos\frac{2\pi}5=\frac{\sqrt5-1}4$ (dùng ở Bài 17).`, "≈ 4 phút") +
      H(R`3) $z^6+27=0$`) +
      K(1, R`Công thức`, "Ch. 0 §2.5", R`$-27$: modul $27$, góc $\pi$; $\sqrt[6]{27}=\sqrt3$; góc $\frac\pi6+\frac{k\pi}3$ ⇒ $\pm i\sqrt3$, $\pm\frac32\pm i\frac{\sqrt3}2$.`, "≈ 3 phút") +
      K(2, R`Phân tích nhân tử`, "Ch. 0 §3.7", R`$z^6+27=(z^2)^3+3^3=(z^2+3)(z^4-3z^2+9)$ và $z^4-3z^2+9=(z^2+3)^2-9z^2=(z^2-3z+3)(z^2+3z+3)$ ⇒ $z=\pm i\sqrt3$, $z=\frac{\pm3\pm i\sqrt3}2$.`, "≈ 2 phút") +
      H(R`4) $z^8=\dfrac{1+i}{\sqrt3-i}$`) +
      K(1, R`Chia ở dạng lượng giác rồi khai căn`, "Ch. 0 §2.4, §2.5", R`Modul $\frac{\sqrt2}2=2^{-1/2}$, góc $\frac\pi4+\frac\pi6=\frac{5\pi}{12}$ ⇒ $|z|=2^{-1/16}$, góc $\frac{5\pi}{96}+\frac{k\pi}4$, $k=0,\dots,7$.`, "≈ 3 phút") +
      K(2, R`Nhân liên hợp trước (để kiểm tra)`, "Ch. 0 §2.2, §2.3", R`$\frac{(1+i)(\sqrt3+i)}4=\frac{(\sqrt3-1)+i(\sqrt3+1)}4$: modul $\frac{\sqrt8}4=\frac1{\sqrt2}$, $\tan\varphi=\frac{\sqrt3+1}{\sqrt3-1}=2+\sqrt3=\tan75^\circ$ ⇒ $\varphi=\frac{5\pi}{12}$ ✔. Sau đó vẫn phải dùng công thức căn bậc 8.`, "≈ 4 phút") +
      BEST(R`Câu 1: phân tích. Câu 2 và 4: <b>công thức</b>. Câu 3: phân tích nếu thấy $27=3^3$, nếu không thì công thức. Khi phân vân, dùng công thức căn bậc $n$: luôn ra đủ nghiệm.`) +
      MEO(R`Các nghiệm là đỉnh đa giác đều: bước góc $\frac{2\pi}n$. Chỉ cần nghiệm đầu, mỗi lần cộng thêm $\frac{2\pi}n$.`, R`$n$ chẵn ⇒ nghiệm đi theo cặp đối nhau $\pm z$; vế phải thực ⇒ đi theo cặp liên hợp. Câu 3 có cả hai nên chỉ cần tính 2 nghiệm.`, R`Bẫy câu 4: góc của $\sqrt3-i$ là $-\frac\pi6$ (giáo trình tr. 5 in nhầm $-\frac\pi3$).`, R`Bẫy: quên khai căn modul: $|z|=\sqrt[n]{r}$.`),
    e4: K(1, R`De Moivre + nhị thức Newton`, "Ch. 0 §2.4 · Toán lớp 10", R`$\cos nx+i\sin nx=(c+is)^n$. Hệ số hàng $n$ của tam giác Pascal, số hạng mũ chẵn của $s$ cho $\cos nx$, mũ lẻ cho $\sin nx$, dấu xen kẽ $+,-,+$: $\cos5x=c^5-10c^3s^2+5cs^4$; $\cos8x=c^8-28c^6s^2+70c^4s^4-28c^2s^6+s^8$; $\sin6x=6c^5s-20c^3s^3+6cs^5$; $\sin9x=9c^8s-84c^6s^3$ $+126c^4s^5-36c^2s^7+s^9$.`, "≈ 5 phút cả bài") +
      K(2, R`Truy hồi từ công thức cộng`, "Toán lớp 11 (đa thức Chebyshev, ngoài giáo trình)", R`$\cos(n+1)x=2\cos x\cos nx-\cos(n-1)x$: lần lượt $\cos2x=2c^2-1$, $\cos3x=4c^3-3c$, $\cos4x=8c^4-8c^2+1$, $\cos5x=16c^5-20c^3+5c$. Kết quả chỉ chứa $\cos x$.`, "≈ 4 phút cho $\cos5x$") +
      K(3, R`Nhân đôi, nhân ba`, "Toán lớp 11", R`$\cos8x=2\cos^24x-1=2(8c^4-8c^2+1)^2-1$ $=128c^8-256c^6+160c^4-32c^2+1$. $\sin6x=2\sin3x\cos3x=2(3s-4s^3)(4c^3-3c)$. $\sin9x=3\sin3x-4\sin^33x$ với $\sin3x=3s-4s^3$, ra $9s-120s^3+432s^5-576s^7+256s^9$.`, "≈ 2 phút mỗi câu") +
      K(4, R`Ma trận quay lũy thừa $n$`, "Ch. II §2.6 · Ch. IV §1.2", R`$\begin{pmatrix}c&-s\\s&c\end{pmatrix}^n=\begin{pmatrix}\cos nx&-\sin nx\\\sin nx&\cos nx\end{pmatrix}$ — quay $n$ lần góc $x$ là quay góc $nx$. Đây là de Moivre viết bằng ma trận; bình phương liên tiếp $x\to2x\to4x\to8x$ cho $\cos8x$.`, "≈ 5 phút") +
      BEST(R`<b>Cách 1</b> cho cả bốn câu: một khuôn duy nhất, chỉ cần viết đúng hàng Pascal. Cách 3 dùng để kiểm tra $\cos8x$, $\sin6x$.`) +
      MEO(R`Hàng Pascal: 5: $1,5,10,10,5,1$; 6: $1,6,15,20,15,6,1$; 8: $1,8,28,56,70,\dots$; 9: $1,9,36,84,126,\dots$`, R`$\cos$ lấy các hệ số vị trí $0,2,4,\dots$; $\sin$ lấy vị trí $1,3,5,\dots$; cả hai đều bắt đầu bằng dấu $+$.`, R`Thử lại: $x=\frac\pi4$ ($c=s=\frac1{\sqrt2}$): $\cos8x=\frac{1-28+70-28+1}{16}=1=\cos2\pi$ ✔.`, R`Kết quả hai cách nhìn khác nhau nhưng bằng nhau: thay $s^2=1-c^2$ vào Cách 1 sẽ ra Cách 2.`),
    e5: H(R`1) $\sin^3x$`) + S3.eu + S3.lg + S3.hs +
      H(R`2) $\sin^4x$, 3) $\cos^5x$, 4) $\cos^6x$`) +
      K(1, R`Euler + nhị thức, ghép cặp đối xứng`, "Ch. 0 §2.4", R`$\sin^4x=\frac{2\cos4x-8\cos2x+6}{16}$ $=\frac{3-4\cos2x+\cos4x}8$. $\cos^5x=\frac{2\cos5x+10\cos3x+20\cos x}{32}$ $=\frac{\cos5x+5\cos3x+10\cos x}{16}$. $\cos^6x=\frac{2\cos6x+12\cos4x+30\cos2x+20}{64}$ $=\frac{\cos6x+6\cos4x+15\cos2x+10}{32}$.`, "≈ 1,5 phút mỗi câu") +
      K(2, R`Hạ bậc hai nhiều lần`, "Toán lớp 11", R`$\sin^4x=\left(\frac{1-\cos2x}2\right)^2=\frac{1-2\cos2x+\cos^22x}4$, lại thay $\cos^22x=\frac{1+\cos4x}2$ ⇒ cùng kết quả. $\cos^5x=\cos x\left(\frac{1+\cos2x}2\right)^2$, sau đó dùng tích thành tổng.`, "≈ 3 phút mỗi câu") +
      K(3, R`Hệ số bất định + thay giá trị đặc biệt`, "Ch. II §3.5 (hệ tuyến tính)", R`$\cos^6x=A+B\cos2x+C\cos4x+D\cos6x$. Thay $x=0,\frac\pi2,\frac\pi4,\frac\pi3$: $A+B+C+D=1$; $A-B+C-D=0$; $A-C=\frac18$; $A-\frac B2-\frac C2+D=\frac1{64}$ ⇒ $A=\frac5{16}$, $B=\frac{15}{32}$, $C=\frac3{16}$, $D=\frac1{32}$.`, "≈ 4 phút") +
      BEST(R`<b>Euler</b> cho mũ $\ge4$. $\sin^3x$ thì suy từ công thức $\sin3x$. Quy tắc: viết hàng Pascal, ghép số đầu với số cuối; số đứng giữa (mũ chẵn) để riêng, <b>không</b> nhân 2.`) +
      MEO(R`Thử $x=0$: $\cos^n0=1$: $\frac{10+5+1}{16}=1$ ✔, $\frac{10+15+6+1}{32}=1$ ✔; $\sin^40=0$: $3-4+1=0$ ✔.`, R`Dấu của $\sin^4$: khai triển $(a-b)^4$ có dấu đan $1,-4,6,-4,1$.`, R`Bẫy: $(2i)^3=-8i$, $(2i)^4=16$. Mẫu của $\cos^n$ là $2^n$, sau khi ghép cặp rút gọn còn $2^{n-1}$.`),
    e6: K(1, R`Tổng cấp số nhân`, "Ch. 0 §2.5 · Toán lớp 11", R`$\omega=1$: tổng $=n$. $\omega\neq1$: $\frac{1-\omega^n}{1-\omega}=0$ vì $\omega^n=1$.`, "≈ 1 phút") +
      K(2, R`Nhân tổng với $\omega$`, "Ch. 0 §1.4 (trường không có ước của 0)", R`$\omega S=\omega+\omega^2+\cdots+\omega^{n-1}+\omega^n=S$ (vì $\omega^n=1$) ⇒ $(\omega-1)S=0$ ⇒ $S=0$ khi $\omega\neq1$. Không cần nhớ công thức nào.`, "≈ 1 phút") +
      K(3, R`Phân tích $X^n-1$`, "Ch. 0 §3.5", R`$X^n-1=(X-1)(X^{n-1}+\cdots+X+1)$. Thay $X=\omega$: $0=(\omega-1)S$ ⇒ như trên.`, "≈ 1 phút") +
      K(4, R`Hình học: đa giác đều`, "Ch. 0 §2.5 · Ch. I §1.2", R`Khi $\omega\neq1$, các vector $1,\omega,\omega^2,\dots$ chia đều đường tròn (có thể đi nhiều vòng). Quay cả hình góc $\arg\omega$ thì hình trùng lại chính nó ⇒ vector tổng không đổi khi quay ⇒ tổng bằng $\vec0$.`, "≈ 1 phút, để nhớ") +
      BEST(R`<b>Cách 1</b> hoặc <b>Cách 2</b>, ngang nhau; Cách 2 an toàn hơn vì không có phép chia nên không lo mẫu bằng $0$.`) +
      MEO(R`Phải trả lời <b>hai trường hợp</b>. Ghi mỗi “bằng $0$” là mất điểm.`, R`Thử $n=2$: $\omega=-1$: $1-1=0$ ✔; $n=4$, $\omega=i$: $1+i-1-i=0$ ✔.`, R`$\omega$ là một căn <b>bất kỳ</b>, không nhất thiết là $\cos\frac{2\pi}n+i\sin\frac{2\pi}n$. Lời giải chỉ được dùng $\omega^n=1$.`),
    e7: TL.csn + TL.nhan + TL.gom +
      BEST(R`<b>Cách 1</b>: đưa về Bài 6 với $q=\omega^p$. Nếu quên công thức cấp số nhân thì dùng <b>Cách 2</b>.`) + MEO(...TL_MEO),
    e8: H(R`a) $2X^4-3X^3+4X^2-5X+6$ chia cho $X^2-3X+1$`) +
      K(1, R`Đặt tính chia Euclid`, "Ch. 0 §3.3", R`Lần lượt $2X^2$ (còn $3X^3+2X^2-5X+6$), $3X$ (còn $11X^2-8X+6$), $11$ (còn $25X-5$) ⇒ $Q=2X^2+3X+11$, $R=25X-5$.`, "≈ 2 phút") +
      K(2, R`Hệ số bất định`, "Ch. 0 §3.2, §3.3 · Ch. II §3.5 (hệ dạng bậc thang)", R`$P=(X^2-3X+1)(2X^2+aX+b)+cX+d$. Đồng nhất: $a-6=-3$; $b-3a+2=4$; $a-3b+c=-5$; $b+d=6$ ⇒ $a=3$, $b=11$, $c=25$, $d=-5$. Hệ giải được từ trên xuống, không cần khử.`, "≈ 2 phút") +
      K(3, R`Chỉ cần dư: thay $X^2=3X-1$`, "Ch. 0 §3.3", R`Trong phép chia cho $X^2-3X+1$ có thể thay $X^2\to3X-1$: $X^3\to8X-3$, $X^4\to21X-8$. $R=2(21X-8)-3(8X-3)+4(3X-1)-5X+6=25X-5$ ✔.`, "≈ 1,5 phút") +
      H(R`b) $X^4-2X^3+4X^2-6X+8$ chia cho $X-1$`) + HO.h + HO.dt + HO.pc +
      BEST(R`Câu a: <b>đặt tính</b>; kiểm dư bằng Cách 3. Câu b: <b>Horner</b>. Quy tắc: số chia bậc 1 ⇒ Horner, bậc $\ge2$ ⇒ đặt tính.`) +
      MEO(R`Thử lại 10 giây bằng $X=1$ ở câu a: $P(1)=4$; $(1-3+1)(2+3+11)+25-5=-16+20=4$ ✔.`, R`Bẫy: khi trừ phải đổi dấu <b>mọi</b> hạng tử. $-3X^3-(-6X^3)=3X^3$.`, R`Dừng khi bậc dư <b>nhỏ hơn</b> bậc số chia; $25X-5$ có bậc $1\lt2$ nên dừng.`),
    e9: H("a)") + UC.eu + UC.pt + UC.thu +
      H(R`b) $P=X^5+X^4-X^3-3X^2-3X-1$, $Q=X^4-2X^3-X^2-2X-1$`) +
      K(1, R`Euclid với hệ số nguyên`, "Ch. 0 §3.4", R`$P=(X+3)Q+2R_1$, $R_1=3X^3+X^2+2X+1$. $9Q=(3X-7)R_1-R_2$, $R_2=8X^2+7X+2$. $64R_1=(24X-13)R_2+9(19X+10)$. $R_2$ tại $X=-\frac{10}{19}$ bằng $\frac{192}{361}\neq0$ ⇒ dư cuối là hằng số khác $0$ ⇒ $\gcd=1$.`, "≈ 7 phút") +
      K(2, R`Phân tích $P$, thử nghiệm vào $Q$`, "Ch. 0 §3.4, §3.5, §3.6", R`$P(-1)=0$; Horner: $X^4-X^2-2X-1=X^4-(X+1)^2$ $=(X^2-X-1)(X^2+X+1)$. Thử $Q$: $Q(-1)=3$; với $X^2+X+1=0$ ($X^3=1$): $Q=-2$; với $X^2=X+1$ ($X^3=2X+1$, $X^4=3X+2$): $Q=-4X-2\neq0$. Không có nghiệm phức chung ⇒ $\gcd=1$.`, "≈ 4 phút") +
      BEST(R`Câu a: <b>nhóm hạng tử</b>. Câu b: <b>Cách 2</b> nếu tìm được nghiệm $-1$ của $P$; nếu không thì Euclid với hệ số nguyên (Cách 1), đừng giữ phân số.`) +
      MEO(...UC_MEO, R`Hai đa thức không có nghiệm phức chung $\iff\gcd=1$. Chỉ cần phân tích <b>một</b> trong hai.`, R`Bẫy câu b: dư cuối là hằng số khác $0$ thì $\gcd=1$, không phải “không có UCLN” hay “UCLN $=0$”.`),
    e10: H("a)") +
      K(1, R`Đi ngược thuật toán Euclid (hoặc bảng $U_k,V_k$)`, "Ch. 0 §3.4", R`$R_1=P-\frac X3Q$; $R_2=Q+\left(\frac{9X}{14}+\frac{27}{28}\right)R_1=-\frac14(X^3+1)$. Thay $R_1$, nhân $-4$: $U=-\frac{18X+27}7$, $V=\frac{6X^2+9X-28}7$.`, "≈ 6 phút") +
      K(2, R`Chia cho $\gcd$ rồi thay nghiệm`, "Ch. 0 §3.4, §3.5", R`Chia hai vế cho $X^3+1$: $U(X^3-7X+7)+V(3X^2-7)=1$. Thay $X^2=\frac73$: $U\cdot\left(7-\frac{14}3X\right)=1$ ⇒ $U=\frac3{7(3-2X)}=\frac{3(3+2X)}{7(9-4X^2)}=-\frac{9(2X+3)}7$ (vì $9-\frac{28}3=-\frac13$). Lấy $U$ là đa thức bậc 1 này; $V=\frac{1-U(X^3-7X+7)}{3X^2-7}=\frac{6X^2+9X-28}7$.`, "≈ 4 phút") +
      K(3, R`Hệ số bất định`, "Ch. II §3.5", R`Đặt $U=aX+b$, $V=cX^2+dX+e$ trong đẳng thức đã chia cho $X^3+1$: $a+3c=0$; $b+3d=0$; $-7a-7c+3e=0$; $7a-7b-7d=0$; $7b-7e=1$. Năm phương trình, năm ẩn ⇒ $a=-\frac{18}7$, $b=-\frac{27}7$, $c=\frac67$, $d=\frac97$, $e=-4$.`, "≈ 5 phút") +
      H("b)") +
      K(1, R`Bảng Euclid mở rộng`, "Ch. 0 §3.4", R`Các thương: $X+3$; $\frac X6-\frac7{18}$; $-\frac{27X}4+\frac{117}{32}$; $-\frac{256X}{1539}-\frac{1696}{29241}$; dư cuối $-\frac{64}{1083}$. Ghép lại rồi chia cho hằng số cuối: $U=\frac{19X^3-48X^2+5X-37}6$, $V=-\frac{19X^4+9X^3-25X^2-44X-31}6$.`, "≈ 15 phút, phân số rất nặng") +
      K(2, R`Thay nghiệm của $P=(X+1)(X^2+X+1)(X^2-X-1)$`, "Ch. 0 §3.5 · Ch. V §4.2 (ý tưởng nội suy)", R`Tại nghiệm của $P$: $VQ=1$. Suy ra $V(-1)=\frac13$; $V=-\frac12$ khi $X^2+X+1=0$; $V=\frac1{-4X-2}=\frac32-X$ khi $X^2=X+1$. Viết $V=-\frac12+(X^2+X+1)W$: khi $X^2=X+1$ thì $W=\frac{2-X}{2X+2}=\frac{5-3X}2$, nên $W=\frac{5-3X}2+k(X^2-X-1)$; $W(-1)=\frac56$ ⇒ $k=-\frac{19}6$. Khai triển ra đúng $V$; rồi $U=\frac{1-VQ}P$ (chia Euclid).`, "≈ 8 phút") +
      BEST(R`Câu a: <b>Cách 2</b> — chia cho $\gcd$ trước, số nhỏ hẳn. Câu b: nếu đã phân tích được $P$ thì <b>Cách 2</b>; đi thi mà không phân tích được thì trình bày bảng $U_k,V_k$ (đủ các bước vẫn có phần lớn điểm).`) +
      MEO(R`Kiểm tra bậc: $\deg U\lt\deg\frac Q{\gcd}$, $\deg V\lt\deg\frac P{\gcd}$. Câu a: $1\lt2$, $2\lt3$ ✔. Câu b: $3\lt4$, $4\lt5$ ✔.`, R`Thử lại câu a tại $X=0$: $U(0)P(0)+V(0)Q(0)=-\frac{27}7\cdot7+(-4)(-7)=-27+28=1$ ✔. Câu b tại $X=0$: $-\frac{37}6(-1)+\frac{31}6(-1)=1$ ✔.`, R`$U,V$ <b>không duy nhất</b>: thêm $T\cdot\frac Q{\gcd}$ vào $U$, bớt $T\cdot\frac P{\gcd}$ khỏi $V$ vẫn đúng. Đáp số khác bạn bè chưa chắc sai.`, R`Bẫy: ở Bài 9 đã nhân dư với hằng số thì ở đây phải tính lại hằng số đó.`),
    e11: H(R`Phần 1 — công thức tổng và tích`) +
      K(1, R`Phân tích ra nhân tử rồi đồng nhất hệ số`, "Ch. 0 §3.6", R`$a_0z^n+\cdots+a_n=a_0\prod(z-z_k)$. Hệ số $z^{n-1}$: $a_1=-a_0\sum z_k$. Hệ số tự do (thay $z=0$): $a_n=a_0(-1)^n\prod z_k$.`, "≈ 3 phút") +
      K(2, R`Quy nạp theo bậc`, "Ch. 0 §3.5, §3.6", R`Giả sử đúng cho bậc $n-1$ với đa thức đơn hệ $z^{n-1}-S'z^{n-2}+\cdots+(-1)^{n-1}P'$. Nhân với $z-z_n$: hệ số $z^{n-1}$ là $-(S'+z_n)$, hệ số tự do là $(-1)^nP'z_n$ ⇒ đúng cho bậc $n$. Chặt chẽ hơn khi thầy cô hỏi “vì sao khai triển được như thế”.`, "≈ 5 phút") +
      H(R`Phần 2 — tổng $\cos\frac{2k\pi}n$, $\sin\frac{2k\pi}n$ ($n\ge2$)`) +
      K(1, R`Viète cho $z^n-1$`, "Ch. 0 §3.6, §2.5", R`Hệ số $z^{n-1}$ bằng $0$ ⇒ tổng $n$ căn bậc $n$ của $1$ bằng $0$. Bỏ số hạng $k=0$ (bằng $1$): phần thực $-1$, phần ảo $0$.`, "≈ 1,5 phút") +
      K(2, R`Cấp số nhân (Bài 6)`, "Ch. 0 §2.5", R`$\sum_{k=0}^{n-1}\omega^k=0$ với $\omega=\cos\frac{2\pi}n+i\sin\frac{2\pi}n\neq1$; tách phần thực, phần ảo như trên.`, "≈ 1,5 phút") +
      K(3, R`Không dùng số phức`, "Toán lớp 11", R`$\sin$: ghép $k$ với $n-k$, $\sin\frac{2(n-k)\pi}n=-\sin\frac{2k\pi}n$ ⇒ tổng đối nhau, bằng $0$. $\cos$: nhân $2\sin\frac\pi n$, $2\sin\frac\pi n\cos\frac{2k\pi}n=\sin\frac{(2k+1)\pi}n-\sin\frac{(2k-1)\pi}n$ ⇒ cộng lại còn $\sin\frac{(2n-1)\pi}n-\sin\frac\pi n=-2\sin\frac\pi n$ ⇒ tổng $=-1$.`, "≈ 4 phút") +
      BEST(R`Phần 1: <b>Cách 1</b>. Phần 2: đề ghi “suy ra” ⇒ phải dùng <b>Viète cho $z^n-1$</b> (Cách 1).`) +
      MEO(R`Lấy hệ số tự do nhanh nhất bằng cách thay $z=0$ vào hai vế.`, R`Thử $n=3$: $\cos120^\circ+\cos240^\circ=-\frac12-\frac12=-1$ ✔; $n=4$: $0-1+0=-1$ ✔.`, R`Bẫy: tổng trong đề chạy từ $k=1$, thiếu số hạng $k=0$. Quên trừ $1$ là ra $0$.`, R`Cần $n\ge2$: với $n=1$ thì $z-1$ có “hệ số $z^{n-1}$” là $-1$, không phải $0$.`),
    e12: V2.vi + V2.ct + V2.dh + V2.dt +
      BEST(R`<b>Cách 1</b> (3 dòng). Nếu quên đẳng thức $(x_1-x_2)^2=S^2-4P$ thì dùng <b>Cách 2</b>.`) +
      MEO(R`Hệ quả hay hỏi thêm: nghiệm kép $\iff b^2-4ac=0$; đúng trên cả $\mathbb R$ và $\mathbb C$.`, R`Thử số: $2x^2-3x+1$: nghiệm $1,\frac12$ ⇒ $4\cdot\frac14=1$ và $9-8=1$ ✔.`, R`Bẫy: quên nhân $a^2$. $(x_1-x_2)^2=\frac{b^2-4ac}{a^2}$, không phải $b^2-4ac$.`),
    e13: H(R`Ký hiệu $\Delta=(x_1-x_2)^2(x_1-x_3)^2(x_2-x_3)^2$`) +
      K(1, R`Tích ba đạo hàm, dùng $x_i^3=-px_i-q$`, "Ch. 0 §3.5, §3.6", R`$f'(x_1)f'(x_2)f'(x_3)=-\Delta$. $f'(x_i)=\frac{-2px_i-3q}{x_i}$ ⇒ tích bằng $4p^3+27q^2$. Phải xét riêng $p=0$, $q=0$ vì có phép chia.`, "≈ 8 phút") +
      K(2, R`Tích ba đạo hàm, nhân thẳng bằng Viète`, "Ch. 0 §3.6", R`$f'(x_i)=3x_i^2+p$. Có $x_1+x_2+x_3=0$, $\sum x_ix_j=p$, $x_1x_2x_3=-q$ ⇒ $\sum x_i^2=-2p$, $\sum x_i^2x_j^2=p^2$, $\prod x_i^2=q^2$. $\prod(3x_i^2+p)=27q^2+9p\cdot p^2+3p^2(-2p)+p^3=27q^2+4p^3$ ⇒ $\Delta=-4p^3-27q^2$. <b>Không phải chia trường hợp.</b>`, "≈ 5 phút") +
      K(3, R`Đưa hết về một nghiệm $x_1$`, "Ch. 0 §3.6 + Bài 12", R`$x_2+x_3=-x_1$, $x_2x_3=x_1^2+p$ ⇒ $(x_2-x_3)^2=-3x_1^2-4p$ và $(x_1-x_2)(x_1-x_3)=3x_1^2+p$. Đặt $y=x_1^2$: $\Delta=(3y+p)^2(-3y-4p)=-27y(y+p)^2-4p^3$. Mà $y(y+p)^2=(x_1^3+px_1)^2=q^2$ ⇒ xong.`, "≈ 5 phút") +
      K(4, R`Định thức Vandermonde bình phương`, "Ch. V §2.1, §2.3 (và Vandermonde)", R`$\Delta=(\det V)^2=\det(V\,{}^tV)=\begin{vmatrix}3&0&-2p\\0&-2p&-3q\\-2p&-3q&2p^2\end{vmatrix}$ với các tổng lũy thừa $S_0=3$, $S_1=0$, $S_2=-2p$, $S_3=-3q$, $S_4=2p^2$. Khai triển: $3(-4p^3-9q^2)+8p^3=-4p^3-27q^2$.`, "≈ 5 phút") +
      BEST(R`<b>Cách 2</b>: ngắn, không chia trường hợp, chỉ dùng Viète. Đã học Chương V thì <b>Cách 4</b> gọn và khó sai dấu nhất.`) +
      MEO(R`$S_3,S_4$ tính nhờ $x_i^3=-px_i-q$: $S_3=-pS_1-3q=-3q$; $S_4=-pS_2-qS_1=2p^2$.`, R`Thử số: $x^3-x$: nghiệm $0,\pm1$, $p=-1$, $q=0$ ⇒ $\Delta=1\cdot1\cdot4=4=-4(-1)$ ✔.`, R`Bẫy dấu: tích ba đạo hàm bằng $-\Delta$ (ba cặp đổi dấu, $(-1)^3$).`, R`Ý nghĩa: $p,q$ thực, $\Delta\gt0$ ⇒ ba nghiệm thực phân biệt; $\Delta\lt0$ ⇒ một nghiệm thực, hai nghiệm phức liên hợp; $\Delta=0$ ⇒ nghiệm bội.`),
    e14: K(1, R`Thử nghiệm nguyên + Horner`, "Ch. 0 §3.8, §3.5", R`a) $x=-3$: $(x+3)(x^2-3x+3)$. b) $x=2$: $(x-2)(x^2+2x+49)$. c) $x=-7$: $(x+7)(x^2+2x+4)$. d) $x=-1$: $(x+1)(x^2+5x+25)$. Rồi giải bậc 2.`, "≈ 2 phút mỗi câu") +
      K(2, R`Một nghiệm + Viète cho hai nghiệm còn lại`, "Ch. 0 §3.6", R`a) có $x_1=-3$: hai nghiệm kia có tổng $0+3=3$, tích $\frac{-9}{-3}=3$ ⇒ $t^2-3t+3=0$. c) $x_1=-7$: tổng $-9+7=-2$, tích $\frac{-28}{-7}=4$ ⇒ $t^2+2t+4=0$. Không cần bảng Horner.`, "≈ 1,5 phút mỗi câu") +
      K(3, "Cardano", "Ch. 0 §3.8", R`a) $\frac{81}4-8=\frac{49}4$ ⇒ $u=-1$, $v=-2$ ⇒ $x=-3$. b) $u=5$, $v=-3$ ⇒ $x=2$. c) $x=X-3$: $X^3-9X+28=0$ ⇒ $u=-1$, $v=-3$ ⇒ $X=-4$. d) $x=X-2$: $X^3+18X-19=0$ ⇒ $u=3$, $v=-2$ ⇒ $X=1$. Hai nghiệm còn lại: $X=-\frac{u+v}2\pm i\frac{\sqrt3}2(u-v)$.`, "≈ 4 phút mỗi câu") +
      K(4, R`Hằng đẳng thức $x^3+a^3+b^3-3abx$`, "Ch. 0 §3.8 (ý tưởng Cardano)", R`a) $ab=2$, $a^3+b^3=9$ ⇒ $a=1,b=2$: $x^3-6x+9=(x+3)(x^2-3x+3)$. b) $ab=-15$, $a^3+b^3=-98$ ⇒ $a=-5,b=3$: $(x-2)(x^2+2x+49)$. Dùng cho dạng khuyết $x^2$.`, "≈ 1 phút nếu đoán được") +
      BEST(R`Đề chỉ yêu cầu “giải” ⇒ <b>thử nghiệm nguyên</b> rồi Viète hoặc Horner. Chỉ dùng Cardano khi đề bắt buộc hoặc khi không có nghiệm hữu tỉ.`) +
      MEO(R`Câu c, d mọi hệ số dương ⇒ chỉ thử số <b>âm</b>: c) $-1,-2,-4,-7,\dots$; d) $-1,-5,-25$.`, R`Thử nghiệm phức cuối cùng bằng tổng ba nghiệm: d) $-1+\frac{-5}2\cdot2=-6=-\frac ba$ ✔.`, R`Bẫy Cardano: sau khi tìm $X$ phải trả về $x$ (câu c: $x=X-3=-7$).`, R`Bẫy: $u,v$ không chọn tùy ý, phải thỏa $uv=-\frac p3$.`),
    e15: K(1, R`Nhóm hạng tử để xuất hiện $x^2-2$`, "Ch. 0 §3.7 · Toán lớp 8", R`a) $x^2(x^2-2)-2x(x^2-2)+4(x^2-2)$ $=(x^2-2)(x^2-2x+4)$. b) $x^2(x^2-2)-x(x^2-2)+(x^2-2)$ $=(x^2-2)(x^2-x+1)$.`, "≈ 2 phút mỗi câu") +
      K(2, R`Tách phần bậc chẵn – phần bậc lẻ`, "Ch. 0 §3.4 (UCLN)", R`a) Chẵn: $x^4+2x^2-8=(x^2-2)(x^2+4)$; lẻ: $-2x^3+4x=-2x(x^2-2)$ ⇒ nhân tử chung $x^2-2$. b) Chẵn: $x^4-x^2-2=(x^2-2)(x^2+1)$; lẻ: $-x^3+2x=-x(x^2-2)$. Cách này <b>tìm ra</b> $x^2-2$ chứ không phải đoán.`, "≈ 1 phút mỗi câu") +
      K(3, R`Hiệu hai bình phương (Ferrari)`, "Ch. 0 §3.8", R`a) $(x^2-x+t)^2-P=(2t-1)x^2-(2t+4)x+t^2+8$, là bình phương khi $(t+2)^2=(2t-1)(t^2+8)$ ⇒ $t=1$: $P=(x^2-x+1)^2-(x-3)^2$ $=(x^2-2)(x^2-2x+4)$. b) $t=-\frac12$: $P=\left(x^2-\frac x2-\frac12\right)^2-\left(\frac x2-\frac32\right)^2$ $=(x^2-2)(x^2-x+1)$.`, "≈ 6 phút mỗi câu") +
      K(4, R`Hệ số bất định $(x^2+ax+b)(x^2+cx+d)$`, "Ch. 0 §3.7", R`a) $a+c=-2$, $b+d+ac=2$, $ad+bc=4$, $bd=-8$. Thử $b=-2,d=4$: $ac=0$, $4a-2c=4$, $a+c=-2$ ⇒ $a=0$, $c=-2$ ✔. Phải thử các cặp ước của $-8$.`, "≈ 4 phút mỗi câu") +
      BEST(R`<b>Cách 2</b>: có quy trình, 1 phút. Nếu tách chẵn – lẻ không ra nhân tử chung thì tới Cách 4, cuối cùng mới là Ferrari (Cách 3, luôn làm được).`) +
      MEO(R`Vì sao tách chẵn – lẻ đúng: nếu $\sqrt2$ và $-\sqrt2$ cùng là nghiệm thì cộng, trừ $P(\sqrt2)$ và $P(-\sqrt2)$ cho phần chẵn $=0$ và phần lẻ $=0$.`, R`Thử lại bằng Viète: a) tổng bốn nghiệm $\sqrt2-\sqrt2+2=2=-\frac{-2}1$ ✔; tích $-2\cdot4=-8$ ✔.`, R`Bẫy: thử nghiệm hữu tỉ thất bại không có nghĩa là không có nghiệm thực ($\pm\sqrt2$ là vô tỉ).`),
    e16: H(R`1) $X^3-6X^2+15X-14$`) +
      K(1, R`Ứng viên + Horner`, "Ch. 0 §3.8, §3.5", R`Ứng viên $\pm1,\pm2,\pm7,\pm14$; hệ số đan dấu ⇒ $X\lt0$ cho $P\lt0$, bỏ hết số âm. $P(1)=-4$, $P(2)=0$ ✔ ⇒ $(X-2)(X^2-4X+7)$, $\Delta'=-3\lt0$ ⇒ chỉ có $2$.`, "≈ 1,5 phút") +
      K(2, R`Đặt $Y=X-2$ (khử $X^2$)`, "Ch. 0 §3.8 (bước đầu của Cardano)", R`$P=(X-2)^3+3(X-2)=Y(Y^2+3)$ ⇒ nghiệm thực duy nhất $Y=0$, $X=2$.`, "≈ 1 phút") +
      H(R`2) $X^5-2X^4-4X^3+4X^2-5X+6$`) +
      K(1, R`Ứng viên + Horner liên tiếp`, "Ch. 0 §3.8, §3.5", R`$1$: thương $1,-1,-5,-1,-6$. $3$: thương $1,2,1,2$. $-2$: thương $1,0,1$ ⇒ $(X-1)(X-3)(X+2)(X^2+1)$.`, "≈ 3 phút") +
      K(2, R`Tách chẵn – lẻ`, "Ch. 0 §3.4", R`Chẵn: $-2X^4+4X^2+6=-2(X^2+1)(X^2-3)$; lẻ: $X^5-4X^3-5X=X(X^2+1)(X^2-5)$ ⇒ $P=(X^2+1)(X^3-2X^2-5X+6)$ $=(X^2+1)(X-1)(X-3)(X+2)$.`, "≈ 2 phút") +
      H(R`3) $10X^4-13X^3+15X^2-18X-24$`) +
      K(1, R`Lọc bằng $P(1)=-30$, $P(-1)=32$`, "Ngoài giáo trình (bổ đề Gauss) · Ch. 0 §3.8", R`40 ứng viên. Cần $(p-q)\mid30$ và $(p+q)\mid32$: chỉ còn $-2,-\frac32,-\frac12,-\frac15,\frac35,3$. Thử: $336$; $\frac{525}4$; $-9$; $-\frac{492}{25}$; $-\frac{3864}{125}$; $516$ — không số nào bằng $0$.`, "≈ 8 phút") +
      K(2, R`Định vị nghiệm bằng đồ thị lồi, rồi lọc`, "Ch. 0 §3.8 · Toán lớp 12, định lý giá trị trung gian (Giải tích)", R`$P''=120X^2-78X+30$ có $\Delta\lt0$ ⇒ $P''\gt0$ ⇒ đồ thị lồi ⇒ nhiều nhất 2 nghiệm thực. $P(-1)=32$, $P\left(-\frac12\right)=-9$, $P(1)=-30$, $P(2)=56$ ⇒ hai nghiệm nằm trong $\left(-1,-\frac12\right)$ và $(1,2)$. Trong hai khoảng này không có số nào thuộc danh sách 6 số đã lọc ⇒ <b>không có nghiệm hữu tỉ</b>.`, "≈ 4 phút") +
      BEST(R`Câu 1: ứng viên + xét dấu. Câu 2: <b>tách chẵn – lẻ</b> hoặc Horner. Câu 3: lọc bằng $P(\pm1)$ rồi <b>định vị</b>, đỡ phải thử 40 số.`) +
      MEO(R`Luôn tính $P(1)$ (tổng hệ số) và $P(-1)$ trước: vừa thử hai ứng viên, vừa có số để lọc.`, R`Không có nghiệm hữu tỉ vẫn là một đáp án hợp lệ. Phải nêu lý do: đã loại <b>hết</b> ứng viên.`, R`Bẫy câu 3: ứng viên gồm cả phân số mẫu $2,5,10$. Chỉ thử số nguyên là thiếu.`, R`Sau khi hạ bậc, danh sách ứng viên cũng rút ngắn theo hệ số tự do mới.`),
    e17: H(R`1) $X^4+1$`) + X4.ng + X4.tb + X4.i +
      H(R`2) $X^4-1$`) +
      K(1, R`Hiệu hai bình phương`, "Ch. 0 §3.7", R`$(X^2-1)(X^2+1)$ ⇒ $\mathbb R$: $(X-1)(X+1)(X^2+1)$; $\mathbb C$: thêm $(X-i)(X+i)$.`, "≈ 20 giây") +
      H(R`3) $X^5-1$ và $X^5+1$`) +
      K(1, R`Nghiệm trên đường tròn đơn vị, ghép cặp`, "Ch. 0 §2.5, §3.6, §3.7", R`$X^5-1$: $1$ và các cặp góc $\pm\frac{2\pi}5,\pm\frac{4\pi}5$ ⇒ $(X-1)\left(X^2-2\cos\frac{2\pi}5X+1\right)$ $\cdot\left(X^2-2\cos\frac{4\pi}5X+1\right)$, với $2\cos\frac{2\pi}5=\frac{\sqrt5-1}2$, $2\cos\frac{4\pi}5=-\frac{\sqrt5+1}2$.`, "≈ 3 phút") +
      K(2, R`Đại số: đặt $t=X+\frac1X$`, "Ch. 0 §3.5, §3.8", R`$X^4+X^3+X^2+X+1=X^2(t^2+t-1)$ ⇒ $t=\frac{-1\pm\sqrt5}2$ ⇒ hai tam thức $X^2-tX+1$. Tự tìm được $\cos72^\circ$ mà không cần nhớ.`, "≈ 3 phút") +
      K(3, R`$X^5+1$: thay $X\to-X$`, "Ch. 0 §3.2", R`$X^5+1=-\left((-X)^5-1\right)$ ⇒ đổi dấu hệ số $X$ trong kết quả của $X^5-1$: $(X+1)\left(X^2+\frac{\sqrt5-1}2X+1\right)$ $\cdot\left(X^2-\frac{\sqrt5+1}2X+1\right)$.`, "≈ 30 giây") +
      H(R`4) $X^n-1$ và $X^n+1$`) +
      K(1, R`Tổng quát hóa: đếm nghiệm thực rồi ghép cặp`, "Ch. 0 §2.5, §3.6, §3.7", R`$X^n-1$: nghiệm $e^{2k\pi i/n}$; nghiệm thực là $1$ (và $-1$ nếu $n$ chẵn). $X^n+1$: nghiệm $e^{(2k+1)\pi i/n}$; nghiệm thực là $-1$ nếu $n$ lẻ, không có nếu $n$ chẵn. Mỗi cặp $\pm\theta$ cho $X^2-2\cos\theta\,X+1$.`, "≈ 5 phút") +
      K(2, R`Suy $X^n+1$ từ $X^{2n}-1$`, "Ch. 0 §3.5", R`$X^{2n}-1=(X^n-1)(X^n+1)$: nghiệm của $X^n+1$ là các căn bậc $2n$ của $1$ mà <b>không</b> phải căn bậc $n$, tức là các góc $\frac{m\pi}n$ với $m$ <b>lẻ</b>.`, "≈ 1 phút, để nhớ") +
      BEST(R`<b>Vẽ đường tròn đơn vị</b> và ghép cặp — dùng được cho cả sáu câu. Riêng $X^4\pm1$ thì dùng hằng đẳng thức.`) +
      MEO(R`Đếm bậc: $X^5\pm1$ trên $\mathbb R$: $1+2+2=5$ ✔.`, R`Thử lại bằng $X=1$: $X^5+1$: $2\left(2+\frac{\sqrt5-1}2\right)\left(2-\frac{\sqrt5+1}2\right)=2\cdot\frac{(3+\sqrt5)(3-\sqrt5)}4=2$ ✔.`, R`Bẫy: viết $X^n-1$ trên $\mathbb R$ mà không phân biệt $n$ chẵn, $n$ lẻ.`, R`Bẫy: tam thức là $X^2-2\cos\theta\,X+1$, có dấu <b>trừ</b>.`),
    e18: K(1, R`Nhân hai vế với $X-a$ rồi thay $X=a$`, "Ch. 0 §3.9, §3.5", R`$Q=(X-a)Q_1$, $Q_1(a)\neq0$. $\frac PQ=\frac A{X-a}+\frac GH$ với $H(a)\neq0$ ⇒ $\frac P{Q_1}=A+(X-a)\frac GH$ ⇒ $A=\frac{P(a)}{Q_1(a)}$. Mà $Q'=Q_1+(X-a)Q_1'$ ⇒ $Q'(a)=Q_1(a)$.`, "≈ 3 phút") +
      K(2, R`Chỉ dùng đẳng thức đa thức`, "Ch. 0 §3.3, §3.5, §3.9", R`$f-\frac A{X-a}=\frac{P-AQ_1}{(X-a)Q_1}$ không còn nhân tử $X-a$ ở mẫu sau khi rút gọn $\iff X-a\mid P-AQ_1$ $\iff P(a)-AQ_1(a)=0$ (định lý Bézout) ⇒ $A=\frac{P(a)}{Q_1(a)}=\frac{P(a)}{Q'(a)}$. Cách này còn chỉ ra $A$ <b>tồn tại và duy nhất</b>.`, "≈ 3 phút") +
      K(3, R`Giới hạn (khi $K=\mathbb R$ hoặc $\mathbb C$)`, "Giải tích (ngoài giáo trình)", R`$A=\lim_{X\to a}(X-a)\frac PQ=\lim_{X\to a}\frac{P(X)}{\frac{Q(X)-Q(a)}{X-a}}=\frac{P(a)}{Q'(a)}$ vì $Q(a)=0$. Ngắn nhưng chỉ đúng khi có khái niệm giới hạn.`, "≈ 1 phút") +
      BEST(R`<b>Cách 1</b> — đúng tinh thần giáo trình, đủ chặt. Cách 3 để <b>nhớ</b> công thức.`) +
      MEO(R`Bài toán chỉ có một ý chính: “giết” các số hạng khác bằng cách nhân $X-a$ rồi thay $X=a$. Ba cách chỉ khác nhau ở cách trình bày.`, R`Thử công thức: $\frac2{(X-1)(X-2)(X-3)}$ tại $a=2$: $Q'(2)=(2-1)(2-3)=-1$ ⇒ $A=-2$ ✔.`, R`Bẫy: phải nói rõ $Q_1(a)\neq0$ (nhờ $a$ là nghiệm <b>đơn</b>); nghiệm bội thì $Q'(a)=0$, công thức vô nghĩa.`),
    e19: H(R`1) $\dfrac{X^2+1}{X(X^2-1)}$ và 2) $\dfrac2{(X-1)(X-2)(X-3)}$`) +
      K(1, R`Che nhân tử`, "Ch. 0 §3.9", R`1) tại $0$: $-1$; tại $1$: $1$; tại $-1$: $1$. 2) $1,-2,1$.`, "≈ 45 giây mỗi câu") +
      K(2, R`$\frac{P(a)}{Q'(a)}$`, "Ch. 0 §3.9 (Bài 18)", R`1) $Q'=3X^2-1$: $\frac1{-1}=-1$; $\frac22=1$; $\frac22=1$. 2) $Q'=3X^2-12X+11$: $\frac22,\frac2{-1},\frac22$.`, "≈ 1 phút mỗi câu") +
      K(3, R`Hệ số bất định`, "Ch. II §3.5", R`1) $A(X^2-1)+BX(X+1)+CX(X-1)=X^2+1$ ⇒ $A+B+C=1$, $B-C=0$, $-A=1$ ⇒ $A=-1$, $B=C=1$.`, "≈ 2 phút") +
      H(R`3) $\dfrac{X^5-X^3-X^2}{X^2-1}$`) +
      K(1, R`Chia Euclid lấy phần nguyên`, "Ch. 0 §3.3, §3.9", R`Thương $X^3-1$, dư $-1$; $-\frac1{X^2-1}=-\frac12\cdot\frac1{X-1}+\frac12\cdot\frac1{X+1}$.`, "≈ 2 phút") +
      K(2, R`Thêm bớt ở tử`, "Ch. 0 §3.9", R`$X^5-X^3=X^3(X^2-1)$ và $X^2=(X^2-1)+1$ ⇒ $f=X^3-1-\frac1{X^2-1}$ ngay.`, "≈ 1 phút") +
      H(R`4) $\dfrac{4X^3}{(X^2+1)^2}$`) +
      K(1, R`Thêm bớt: $4X^3=4X(X^2+1)-4X$`, "Ch. 0 §3.9", R`$\mathbb R$: $\frac{4X}{X^2+1}-\frac{4X}{(X^2+1)^2}$. $\mathbb C$: $\frac{2X}{X^2+1}=\frac1{X-i}+\frac1{X+i}$; và từ $(X+i)^2-(X-i)^2=4iX$: $\frac{4X}{(X^2+1)^2}=-\frac i{(X-i)^2}+\frac i{(X+i)^2}$.`, "≈ 3 phút") +
      K(2, R`Hệ số bất định`, "Ch. II §3.5", R`$(aX+b)(X^2+1)+cX+d=4X^3$ ⇒ $a=4$, $b=0$, $a+c=0$, $b+d=0$ ⇒ $c=-4$, $d=0$. Trên $\mathbb C$ làm tương tự với 4 hệ số.`, "≈ 2 phút (trên $\mathbb R$)") +
      H(R`5) $\dfrac{X^6-X^2+1}{(X-1)^3}$`) +
      K(1, R`Đặt $Y=X-1$, khai triển tử`, "Ch. 0 §3.9", R`$(Y+1)^6-(Y+1)^2+1$ $=Y^6+6Y^5+15Y^4+20Y^3+14Y^2+4Y+1$; chia $Y^3$ rồi đổi lại: $X^3+3X^2+6X+10+\frac{14}{X-1}+\frac4{(X-1)^2}+\frac1{(X-1)^3}$.`, "≈ 4 phút") +
      K(2, R`Horner liên tiếp 3 lần với $c=1$`, "Ch. 0 §3.5", R`Lần 1: $1,1,1,1,0,0$, dư $\mathbf1$. Lần 2: $1,2,3,4,4$, dư $\mathbf4$. Lần 3: $1,3,6,10$, dư $\mathbf{14}$. Đọc ngay: phần nguyên $X^3+3X^2+6X+10$, các hệ số $\frac1{(X-1)^3}$, $\frac4{(X-1)^2}$, $\frac{14}{X-1}$.`, "≈ 1,5 phút") +
      H(R`6) $\dfrac{3X^2+3X}{X^3-3X-2}$`) +
      K(1, R`Rút gọn rồi che nhân tử`, "Ch. 0 §3.4, §3.9", R`$X^3-3X-2=(X-2)(X+1)^2$ ⇒ $\frac{3X}{(X-2)(X+1)}=\frac2{X-2}+\frac1{X+1}$.`, "≈ 1,5 phút") +
      K(2, R`Không rút gọn: dạng tổng quát 3 hệ số`, "Ch. 0 §3.9 · Ch. II §3.5", R`$\frac A{X-2}+\frac B{X+1}+\frac C{(X+1)^2}$: $A=\frac{18}9=2$; che $(X+1)^2$ tại $-1$: $C=0$; tổng hệ số bậc nhất $A+B=3$ ⇒ $B=1$.`, "≈ 2 phút") +
      H(R`7) $\dfrac{X^5}{(X^4-1)^2}$`) +
      K(1, R`Đặt $t=X^2$ và tách từng lớp`, "Ch. 0 §3.9", R`$\frac{X^5}{(X^4-1)^2}=X\cdot\frac{t^2}{(t^2-1)^2}$ và $\frac{t^2}{(t^2-1)^2}=\frac14\left[\frac1{t-1}-\frac1{t+1}+\frac1{(t-1)^2}+\frac1{(t+1)^2}\right]$. Nhân $X$: dùng $\frac X{X^2-1}=\frac12\left(\frac1{X-1}+\frac1{X+1}\right)$ và $\frac X{(X^2-1)^2}=\frac14\left(\frac1{(X-1)^2}-\frac1{(X+1)^2}\right)$ ⇒ đúng đáp số.`, "≈ 5 phút") +
      K(2, R`Hệ số bất định, lợi dụng hàm lẻ`, "Ch. II §3.5", R`Hàm lẻ ⇒ $\frac A{X-1}+\frac A{X+1}$, $\frac B{(X-1)^2}-\frac B{(X+1)^2}$, $\frac{cX}{X^2+1}$, $\frac{dX}{(X^2+1)^2}$: còn 4 ẩn. $B=\frac1{16}$ (che $(X-1)^2$); $2A+c=0$ (cho $X\to\infty$ sau khi nhân $X$); che $(X^2+1)^2$ tại $X=i$: $d=\frac14$; thay $X=2$: $A=\frac18$, $c=-\frac14$.`, "≈ 7 phút") +
      BEST(R`Câu 1, 2, 6: <b>che nhân tử</b> (câu 6 rút gọn trước). Câu 3, 4: <b>thêm bớt ở tử</b>. Câu 5: <b>Horner liên tiếp</b>. Câu 7: <b>đặt $t=X^2$</b>. Hệ số bất định là phương án cuối: luôn được nhưng chậm.`) +
      MEO(...PT_MEO, R`Trước khi làm: ① so bậc tử – mẫu; ② rút gọn; ③ xem hàm chẵn hay lẻ (giảm một nửa số ẩn); ④ mẫu chỉ chứa $X^2$ thì đặt $t=X^2$.`, R`Chuyển $\mathbb R\to\mathbb C$: chỉ tách thêm các khối có $X^2+1$; hệ số tại $-i$ là <b>liên hợp</b> của hệ số tại $i$ (phân thức hệ số thực).`),

    /* ===================== BÀI TẬP TRONG LÝ THUYẾT ===================== */
    lt1: H(R`1) $x^3-15x-4=0$`) +
      K(1, R`Thử nghiệm nguyên`, "Ch. 0 §3.8, §3.5", R`Ước của $4$: $P(4)=64-60-4=0$ ✔ ⇒ $(x-4)(x^2+4x+1)=0$ ⇒ $x=4$, $x=-2\pm\sqrt3$.`, "≈ 1,5 phút") +
      K(2, R`Cardano qua số phức`, "Ch. 0 §3.8, §2.5", R`$\frac{q^2}4+\frac{p^3}{27}=4-125=-121=(11i)^2$. $u^3=2+11i=(2+i)^3$, $v^3=2-11i=(2-i)^3$, $uv=5=-\frac p3$ ✔ ⇒ $x=4$. Hai nghiệm kia: $-\frac{u+v}2\pm i\frac{\sqrt3}2(u-v)=-2\pm i\frac{\sqrt3}2\cdot2i$ $=-2\mp\sqrt3$.`, "≈ 4 phút") +
      K(3, R`Lượng giác: đặt $x=2\sqrt5\cos\theta$`, "Toán lớp 11 (ngoài giáo trình) · Ch. 0 §2.4", R`$x^3-15x=10\sqrt5\,(4\cos^3\theta-3\cos\theta)$ $=10\sqrt5\cos3\theta=4$ ⇒ $\cos3\theta=\frac{2\sqrt5}{25}$ ⇒ ba nghiệm thực $2\sqrt5\cos\left(\theta_0+\frac{2k\pi}3\right)$. Dùng khi ba nghiệm đều thực mà không có nghiệm hữu tỉ; ở đây kiểm bằng máy tính: $\approx4;\ -0{,}27;\ -3{,}73$.`, "≈ 4 phút") +
      H(R`2) $-2x^3+18x^2-42x+10=0$`) +
      K(1, R`Chia $-2$, thử nghiệm nguyên`, "Ch. 0 §3.8, §3.5", R`$x^3-9x^2+21x-5=0$; $x=5$: $125-225+105-5=0$ ✔ ⇒ $(x-5)(x^2-4x+1)=0$ ⇒ $x=5$, $2\pm\sqrt3$.`, "≈ 1,5 phút") +
      K(2, R`Cardano sau khi tịnh tiến $x=X+3$`, "Ch. 0 §3.8", R`$X^3-6X+4=0$: $4-8=-4=(2i)^2$; $u^3=-2+2i=(1+i)^3$, $v^3=(1-i)^3$, $uv=2=-\frac p3$ ✔ ⇒ $X=2$, rồi $X^2+2X-2=0$ ⇒ $X=-1\pm\sqrt3$ ⇒ $x=5$, $2\pm\sqrt3$.`, "≈ 5 phút") +
      BEST(R`<b>Thử nghiệm nguyên</b> cho cả hai câu. Bài này nằm trong phần Cardano của giáo trình nên cũng cần biết làm Cách 2: mấu chốt là đoán căn bậc ba của $2+11i$.`) +
      MEO(R`Đoán $\sqrt[3]{2+11i}=a+bi$: modul $\sqrt{125}=(\sqrt5)^3$ ⇒ $a^2+b^2=5$ ⇒ thử $2\pm i$, $1\pm2i$. Câu 2: $|-2+2i|=\sqrt8=(\sqrt2)^3$ ⇒ $a^2+b^2=2$ ⇒ thử $1\pm i$, $-1\pm i$.`, R`$\frac{q^2}4+\frac{p^3}{27}\lt0$ (với $p,q$ thực) ⇒ <b>ba nghiệm thực phân biệt</b>, nhưng Cardano buộc phải đi qua số phức.`, R`Bẫy: thấy căn của số âm rồi kết luận “vô nghiệm”.`),
    lt2: K(1, R`Hiệu hai bình phương`, "Ch. 0 §3.8 (Ferrari)", R`$(x^2+x+3)^2=x^4+2x^3+7x^2+6x+9$ ⇒ $P=(x^2+x+3)^2-(\sqrt2x)^2$ $=\left(x^2+(1-\sqrt2)x+3\right)$ $\cdot\left(x^2+(1+\sqrt2)x+3\right)$ ⇒ $x=\frac{\sqrt2-1\pm i\sqrt{9+2\sqrt2}}2$, $x=\frac{-1-\sqrt2\pm i\sqrt{9-2\sqrt2}}2$.`, "≈ 3 phút") +
      K(2, R`Chia cho $x^2$, đặt $t=x+\frac3x$`, "Toán lớp 9 (phương trình hồi quy)", R`$x\neq0$; $x^2+\frac9{x^2}+2\left(x+\frac3x\right)+5=0$, $x^2+\frac9{x^2}=t^2-6$ ⇒ $t^2+2t-1=0$ ⇒ $t=-1\pm\sqrt2$ ⇒ $x^2-tx+3=0$: đúng hai tam thức ở Cách 1.`, "≈ 3 phút") +
      K(3, R`Hệ số bất định $(x^2+ax+3)(x^2+cx+3)$`, "Ch. 0 §3.7", R`$a+c=2$, $ac+6=5$, $3(a+c)=6$ ✔ ⇒ $a,c$ là nghiệm của $s^2-2s-1=0$ ⇒ $1\pm\sqrt2$.`, "≈ 2 phút") +
      K(4, R`Ferrari đúng quy trình giáo trình`, "Ch. 0 §3.8", R`$x=X-\frac12$: $X^4+\frac72X^2+2X+\frac{113}{16}=0$. $A=\alpha^2$ thỏa $A\left(\frac72+A\right)^2-\frac{113}4A-4=0$ $\iff A^3+7A^2-16A-4=0$ ⇒ $A=2$, $\alpha=\sqrt2$; $\beta+\gamma=\frac{11}2$, $\gamma-\beta=\sqrt2$ ⇒ cùng hai tam thức.`, "≈ 8 phút") +
      BEST(R`<b>Cách 2</b> hoặc <b>Cách 3</b>. Dấu hiệu: hệ số $1,2,5,6,9$ có $9=3^2$ và $6=2\cdot3$ ⇒ phương trình hồi quy (tỉ số $\frac62=3$, $3^2=9$).`) +
      MEO(R`Kiểm tra hồi quy trong 5 giây: $x^4+ax^3+bx^2+cx+d$ có $\left(\frac ca\right)^2=d$. Ở đây $3^2=9$ ✔.`, R`Thử lại: tổng 4 nghiệm $=(\sqrt2-1)+(-1-\sqrt2)=-2$ ✔; tích $3\cdot3=9$ ✔.`, R`Giáo trình (tr. 11) in số hạng cuối của phương trình Ferrari là $-q$; đúng là $-q^2$ (ở đây $-4$). Dùng $-q=-2$ sẽ không ra $A=2$.`, R`Bẫy: nghiệm của tam thức có hệ số $1-\sqrt2$ là $x=\frac{-(1-\sqrt2)\pm\dots}2=\frac{\sqrt2-1\pm\dots}2$.`),
    lt3: HT.uv + HT.loc + HT.cl +
      BEST(R`<b>Cách 3</b> nếu thấy hệ số $5$ lặp lại ở $x^3$ và $x$; nếu không thì <b>Cách 1</b>, thử số nguyên trước rồi mới tới phân số.`) + MEO(...HT_MEO, R`Kiểm tra $x=\frac13$: $\frac{1+5+3+45-54}{27}=0$ ✔ (quy đồng mẫu $27$ cho dễ cộng).`),
    lt4: K(1, R`Hệ số bất định`, "Ch. 0 §3.2, §3.3 · Ch. II §3.5 (hệ tam giác)", R`$P=(X-c)(b_{n-1}X^{n-1}+\cdots+b_0)+r$. Đồng nhất: $a_n=b_{n-1}$, $a_k=b_{k-1}-cb_k$, $a_0=r-cb_0$ ⇒ $b_{n-1}=a_n$, $b_{k-1}=a_k+cb_k$, $r=a_0+cb_0$. Hệ tam giác nên tính lần lượt từ trên xuống.`, "≈ 3 phút") +
      K(2, R`Phân tích $X^k-c^k$`, "Ch. 0 §3.5", R`$P(X)-P(c)=\sum_{k=1}^na_k(X^k-c^k)$ và $X^k-c^k=(X-c)(X^{k-1}+cX^{k-2}+\cdots+c^{k-1})$ ⇒ $r=P(c)$ và $b_j=\sum_{k=j+1}^na_kc^{k-1-j}$. Cho công thức tường minh của từng $b_j$.`, "≈ 3 phút") +
      K(3, R`Đặt tính chia, nhìn ra quy luật`, "Ch. 0 §3.3", R`Lượt 1: $a_nX^{n-1}$, còn $(a_{n-1}+ca_n)X^{n-1}+\cdots$; lượt 2: hệ số tiếp theo là $a_{n-1}+ca_n$; cứ thế. Mỗi lượt: “hệ số mới = hệ số của $P$ + $c\,\times$ hệ số vừa tìm”.`, "≈ 3 phút") +
      BEST(R`<b>Cách 1</b> — trình bày gọn và ra đúng sơ đồ Horner. Kết luận phải nêu đủ: công thức các $b_k$ <b>và</b> $r=P(c)$.`) +
      MEO(R`Thử công thức bằng $n=2$: $a_2X^2+a_1X+a_0=(X-c)(a_2X+a_1+ca_2)+a_0+ca_1+c^2a_2$ ✔.`, R`Vì sao $r=P(c)$: thay $X=c$ vào $P=(X-c)Q+r$. Dùng để kiểm tra công thức truy hồi.`, R`Bẫy chỉ số: $b_{k-1}$ (hệ số của $X^{k-1}$ trong thương) đi với $a_k$, lệch nhau <b>một</b> bậc.`),
    lt5: K(1, R`Kiểm từng tính chất cho từng tập`, "Ch. 0 §1.1", R`Bốn tính chất: kết hợp, giao hoán, đơn vị, khả nghịch. Hai tính chất đầu đúng cho cả 4 tập. Cộng: đơn vị $0$; phần tử đối: $\mathbb N$ chỉ có $0$; $\mathbb Z,\mathbb Q,\mathbb R$ mọi $x$. Nhân: đơn vị $1$; nghịch đảo: $\mathbb N$ chỉ $1$; $\mathbb Z$ chỉ $\pm1$; $\mathbb Q,\mathbb R$ mọi $x\neq0$.`, "≈ 4 phút") +
      K(2, R`Đi theo bậc thang $\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R$`, "Ch. 0 §1.1–§1.4", R`Kết hợp, giao hoán chỉ cần nêu cho $\mathbb R$ rồi <b>thừa hưởng</b> xuống tập con; đơn vị $0,1$ đã có trong $\mathbb N$. Chỉ còn hỏi “nghịch đảo có nằm trong tập không?”: $\mathbb Z$ sinh ra để có số đối, $\mathbb Q$ sinh ra để có nghịch đảo. Tên gọi: $(\mathbb Z,+)$ nhóm Abel; $\mathbb Z$ vành giao hoán; $\mathbb Q,\mathbb R$ trường.`, "≈ 2 phút") +
      BEST(R`<b>Cách 2</b> để nghĩ, trình bày bằng <b>một bảng</b> 3 dòng. Bài này chỉ có một hướng giải là kiểm tra định nghĩa; hai cách chỉ khác thứ tự trình bày.`) +
      MEO(R`Bác bỏ bằng số cụ thể: $2$ không có số đối trong $\mathbb N$; $2$ không có nghịch đảo trong $\mathbb Z$; $0$ không có nghịch đảo trong bất kỳ tập nào.`, R`Phụ thuộc quy ước $0\in\mathbb N$ hay không: nếu $0\notin\mathbb N$ thì $(\mathbb N,+)$ không có phần tử đơn vị. Nên ghi rõ quy ước.`, R`Bẫy: tính kết hợp, giao hoán thừa hưởng được cho tập con, nhưng <b>khả nghịch thì không</b>.`),

    /* ===================== BÀI BỔ SUNG ===================== */
    x1: H(R`Chiều $(\Rightarrow)$: $\mathbb Z_n$ là trường ⇒ $n$ nguyên tố`) +
      K(1, R`Phản chứng bằng ước của không`, "Ch. 0 §1.3, §1.4", R`$n=ab$, $1\lt a,b\lt n$ ⇒ $[a][b]=[0]$ mà $[a],[b]\neq[0]$ ⇒ $[a]$ không khả nghịch. ($n=1$: $[1]=[0]$, không là trường.)`, "≈ 2 phút") +
      H(R`Chiều $(\Leftarrow)$: $p$ nguyên tố ⇒ mọi $[a]\neq[0]$ khả nghịch`) +
      K(1, R`Đẳng thức Bézout cho số nguyên`, "Ch. 0 §3.4 (bản cho số nguyên)", R`$p\nmid a$ ⇒ $\gcd(a,p)=1$ ⇒ $ua+vp=1$ ⇒ $[u][a]=[1]$. Cho luôn cách <b>tính</b> nghịch đảo.`, "≈ 2 phút") +
      K(2, R`Đơn ánh trên tập hữu hạn là toàn ánh`, "Ch. 0 §1.4 · nguyên lý Dirichlet", R`Xét $[x]\mapsto[a][x]$. $[a][x]=[a][y]$ ⇒ $p\mid a(x-y)$ ⇒ $p\mid x-y$ (vì $p$ nguyên tố, $p\nmid a$) ⇒ đơn ánh. Tập có $p$ phần tử ⇒ toàn ánh ⇒ có $[x]$ với $[a][x]=[1]$. Không cần Bézout.`, "≈ 2 phút") +
      K(3, R`Định lý Fermat nhỏ`, "Số học (ngoài giáo trình)", R`$a^{p-1}\equiv1\pmod p$ ⇒ $[a]^{-1}=[a]^{p-2}$. Ngắn nhất nhưng phải được phép trích dẫn Fermat.`, "≈ 30 giây") +
      BEST(R`<b>Phản chứng + Bézout</b> (Cách 1 cho cả hai chiều): tự đầy đủ và dùng đúng công cụ của chương. Quên Bézout thì dùng <b>Cách 2</b>.`) +
      MEO(R`Phải viết <b>hai chiều</b> tách biệt; nêu một câu “các tiên đề vành giao hoán có đơn vị thừa hưởng từ $\mathbb Z$, và $[1]\neq[0]$”.`, R`Ví dụ minh họa: trong $\mathbb Z_7$: $3\cdot5=15\equiv1$ ⇒ $[3]^{-1}=[5]$; Fermat: $3^5=243=7\cdot34+5$ ✔.`, R`Tổng quát: trong $\mathbb Z_n$, $[a]$ khả nghịch $\iff\gcd(a,n)=1$.`, R`Bẫy: $n=1$. $\mathbb Z_1$ chỉ có một phần tử, $[1]=[0]$ nên không là trường, và $1$ không phải số nguyên tố.`),
    x2: H(R`a) Luật giản ước`) +
      K(1, R`Nhân bên trái với $a^{-1}$`, "Ch. 0 §1.2 (G1–G3)", R`$x=ex=(a^{-1}a)x=a^{-1}(ax)=a^{-1}(ay)=(a^{-1}a)y=y$. Ghi rõ dấu bằng nào dùng đơn vị, nghịch đảo, kết hợp.`, "≈ 1 phút") +
      K(2, R`Ánh xạ $x\mapsto ax$ có ánh xạ ngược`, "Ch. 0 §1.2", R`$L_a(x)=ax$ và $L_{a^{-1}}(x)=a^{-1}x$: $L_{a^{-1}}\circ L_a=\mathrm{id}$ ⇒ $L_a$ đơn ánh ⇒ $ax=ay\Rightarrow x=y$. Cùng phép tính, nhìn bằng ánh xạ.`, "≈ 1 phút") +
      H(R`b) $(xy)^{-1}=y^{-1}x^{-1}$`) +
      K(1, R`Kiểm tra trực tiếp + tính duy nhất`, "Ch. 0 §1.1, §1.2", R`$(xy)(y^{-1}x^{-1})=x(yy^{-1})x^{-1}=e$ và $(y^{-1}x^{-1})(xy)=e$; nghịch đảo là duy nhất ⇒ kết luận.`, "≈ 1,5 phút") +
      K(2, R`Giải phương trình $(xy)z=e$`, "Ch. 0 §1.2 + câu a", R`$x(yz)=e$ ⇒ nhân trái $x^{-1}$: $yz=x^{-1}$ ⇒ nhân trái $y^{-1}$: $z=y^{-1}x^{-1}$. Cách này <b>tìm ra</b> công thức, không cần biết trước.`, "≈ 1 phút") +
      BEST(R`<b>Cách 1</b> cho cả hai câu: đề đã cho sẵn đẳng thức nên chỉ cần kiểm tra. Bài thuần lý thuyết này chỉ có một hướng; các cách khác là cách trình bày.`) +
      MEO(R`Liên hệ: $(AB)^{-1}=B^{-1}A^{-1}$ của ma trận khả nghịch (Ch. II §2.4) chính là câu b.`, R`Hình ảnh để nhớ thứ tự: đi tất rồi đi giày; khi cởi thì cởi giày trước, tất sau.`, R`Bẫy: viết $(xy)^{-1}=x^{-1}y^{-1}$ — chỉ đúng khi nhóm giao hoán. Bẫy câu a: nhân $a^{-1}$ bên trái ở một vế, bên phải ở vế kia.`),
    x3: K(1, R`Biệt thức $\Delta$ và căn bậc hai phức`, "Ch. 0 §3.8, §2.5", R`$\Delta=(3+4i)^2-4(-1+7i)=-3-4i$. $r=x+iy$: $x^2-y^2=-3$, $x^2+y^2=5$, $2xy=-4$ ⇒ $r=1-2i$. $z=\frac{3+4i\pm(1-2i)}2$ ⇒ $2+i$, $1+3i$.`, "≈ 3 phút") +
      K(2, R`Nhìn ra $\Delta$ là bình phương`, "Ch. 0 §2.2", R`$-3-4i=1-4-4i=1^2-2\cdot1\cdot2i+(2i)^2=(1-2i)^2$ ⇒ khỏi giải hệ.`, "≈ 1,5 phút") +
      K(3, R`Đoán bằng Viète`, "Ch. 0 §3.6, §2.3", R`Tổng $3+4i$, tích $-1+7i$ có $|\cdot|^2=50=5\cdot10$ ⇒ tìm hai số nguyên phức có bình phương modul $5$ và $10$, cộng lại bằng $3+4i$: $(2+i)+(1+3i)$ ✔; tích $2+6i+i-3=-1+7i$ ✔.`, "≈ 1 phút nếu đoán được") +
      BEST(R`<b>Cách 1</b>, nhưng dành 10 giây thử <b>Cách 2</b> khi tìm $\sqrt\Delta$. Dùng Viète để kiểm tra, không nên dựa vào đoán.`) +
      MEO(R`Tìm $\sqrt{a+bi}$ nhanh: tách $\frac b2=mn$ thành tích hai số có $m^2-n^2=a$. Ở đây $mn=-2$, $m^2-n^2=-3$ ⇒ $m=1$, $n=-2$.`, R`Phương trình hệ số <b>phức</b>: hai nghiệm <b>không</b> liên hợp với nhau. Đừng suy nghiệm kia bằng liên hợp.`, R`Bẫy: $(3+4i)^2=-7+24i$, không phải $9+16$; và $-4(-1+7i)=+4-28i$.`),
    x4: K(1, R`Phần thực của tổng cấp số nhân`, "Ch. 0 §2.4, §2.5", R`$\sum_{k=1}^ne^{ikx}=e^{ix}\frac{e^{inx}-1}{e^{ix}-1}=e^{i(n+1)x/2}\frac{\sin\frac{nx}2}{\sin\frac x2}$ ⇒ $S=\dfrac{\sin\frac{nx}2\cos\frac{(n+1)x}2}{\sin\frac x2}$.`, "≈ 3 phút") +
      K(2, R`Nhân với $2\sin\frac x2$, tổng triệt tiêu`, "Toán lớp 11", R`$2\sin\frac x2\cos kx=\sin\left(k+\frac12\right)x-\sin\left(k-\frac12\right)x$ ⇒ $2\sin\frac x2\cdot S=\sin\left(n+\frac12\right)x-\sin\frac x2$ $=2\cos\frac{(n+1)x}2\sin\frac{nx}2$ ⇒ cùng kết quả.`, "≈ 2 phút") +
      K(3, R`Quy nạp theo $n$`, "Toán lớp 11", R`$n=1$: $\frac{\sin\frac x2\cos x}{\sin\frac x2}=\cos x$ ✔. Bước quy nạp: dùng dạng $S_n=\frac{\sin(n+\frac12)x}{2\sin\frac x2}-\frac12$ rồi cộng $\cos(n+1)x$. Chỉ dùng được khi đã biết đáp số.`, "≈ 3 phút") +
      BEST(R`<b>Cách 2</b> nếu chỉ hỏi $\sum\cos kx$ (2 phút, không cần số phức). <b>Cách 1</b> nếu hỏi cả $\sum\cos$ và $\sum\sin$ hoặc có hệ số $r^k$: một lần tính được cả hai.`) +
      MEO(R`Kỹ thuật chính: $e^{i\theta}-1=2i\sin\frac\theta2\,e^{i\theta/2}$ — đặt nửa góc ra ngoài.`, R`Thử lại: $n=2$, $x=\pi$: $-1+1=0$; công thức: $\frac{\sin\pi\cos\frac{3\pi}2}{1}=0$ ✔.`, R`Phần ảo cho ngay $\sum_{k=1}^n\sin kx=\frac{\sin\frac{nx}2\sin\frac{(n+1)x}2}{\sin\frac x2}$.`, R`Bẫy: điều kiện $x\neq2k\pi$ dùng để $\sin\frac x2\neq0$, phải nhắc tới. Khi $x=2k\pi$ thì $S=n$.`),
    x5: K(1, R`Nghiệm liên hợp ⇒ dạng nhân tử`, "Ch. 0 §3.7, §3.6", R`$P\in\mathbb R[X]$ ⇒ $1-i$ cũng là nghiệm. $P=a(X-2)(X^2-2X+2)$; $P(0)=-4a=4$ ⇒ $a=-1$ ⇒ $P=-X^3+4X^2-6X+4$.`, "≈ 2 phút") +
      K(2, R`Viète`, "Ch. 0 §3.6", R`Tổng nghiệm $4$, tổng tích đôi một $2(1+i)+2(1-i)+2=6$, tích $4$ ⇒ $P=a(X^3-4X^2+6X-4)$; $P(0)=4$ ⇒ $a=-1$.`, "≈ 1,5 phút") +
      K(3, R`Hệ phương trình tuyến tính`, "Ch. II §3.5", R`$P=aX^3+bX^2+cX+4$. $P(2)=0$: $8a+4b+2c=-4$. $P(1+i)=0$ với $(1+i)^2=2i$, $(1+i)^3=-2+2i$: phần thực $-2a+c=-4$, phần ảo $2a+2b+c=0$ ⇒ $a=-1$, $b=4$, $c=-6$. Không cần nhớ tính chất nghiệm liên hợp.`, "≈ 3 phút") +
      BEST(R`<b>Cách 1</b>: dạng nhân tử làm bài toán còn đúng một ẩn $a$.`) +
      MEO(R`$(X-c)(X-\bar c)=X^2-2\operatorname{Re}(c)X+|c|^2$: với $c=1+i$ là $X^2-2X+2$, viết thẳng.`, R`Thử lại: $P(2)=-8+16-12+4=0$ ✔; $P(0)=4$ ✔.`, R`Bẫy: quên hệ số $a$ (mặc định $a=1$) thì $P(0)=-4\neq4$.`, R`Bẫy: tính chất liên hợp chỉ đúng khi hệ số <b>thực</b>; nếu đề chỉ cho $P\in\mathbb C[X]$ thì thiếu dữ kiện.`),
    x6: K(1, R`Thay nghiệm của số chia`, "Ch. 0 §3.3, §3.5", R`$X^{100}=(X-1)(X-2)Q+aX+b$. $X=1$: $a+b=1$; $X=2$: $2a+b=2^{100}$ ⇒ dư $(2^{100}-1)X+2-2^{100}$.`, "≈ 1,5 phút") +
      K(2, R`Truy hồi nhờ $X^2=3X-2$`, "Ch. 0 §3.3", R`Nếu dư của $X^k$ là $\alpha_kX+\beta_k$ thì $\alpha_{k+1}=3\alpha_k+\beta_k$, $\beta_{k+1}=-2\alpha_k$. Tính: $X^2\to3X-2$, $X^3\to7X-6$, $X^4\to15X-14$ ⇒ đoán và quy nạp $X^k\to(2^k-1)X+2-2^k$.`, "≈ 4 phút") +
      K(3, R`Nội suy: dư là đa thức bậc $\le1$ qua hai điểm`, "Ch. V §4.2 (đa thức nội suy)", R`$R(1)=1$, $R(2)=2^{100}$ ⇒ $R=1\cdot\frac{X-2}{1-2}+2^{100}\cdot\frac{X-1}{2-1}$ $=(2^{100}-1)X+2-2^{100}$.`, "≈ 1 phút") +
      BEST(R`<b>Cách 1</b>. Quy tắc: số chia bậc $m$ có $m$ nghiệm phân biệt ⇒ dư bậc $\lt m$, thay $m$ nghiệm. Nghiệm bội thì lấy thêm đạo hàm.`) +
      MEO(R`Thử lại: thay $X=1$ vào dư: $2^{100}-1+2-2^{100}=1$ ✔.`, R`Dùng lại ở Chương II: nếu $A^2-3A+2I=O$ thì $A^{100}=(2^{100}-1)A+(2-2^{100})I$ — chính là phép chia này.`, R`Bẫy: đặt dư là hằng số. Số chia bậc 2 thì dư có dạng $aX+b$.`)
  };
})();
