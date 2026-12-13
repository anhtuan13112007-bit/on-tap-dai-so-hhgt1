/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 9 (đề thi thật, chép nguyên văn từ “Đề ĐSTT I.pdf”, trang 3:
   đề thi kết thúc học phần HK1 năm học 2024–2025, 120 phút, 4 câu, đề gốc không ghi điểm).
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
    id: 9, title: "Đề số 9 — đề thi HK1 2024–2025", icon: "🏛️", goc: true,
    src: "Đề thi kết thúc học phần HK1 năm học 2024–2025, ngành Toán học — chép nguyên văn (đề gốc 120 phút, 4 câu, không ghi điểm; thang điểm ở đây là gợi ý)",
    time: 120, pdf: "de-thi/de9.pdf",
    q: [
      /* ---------------- CÂU I — ĐA THỨC NỘI SUY (CHƯƠNG 5, mục 4.2) ---------------- */
      { n: 1, lbl: "I", pts: 1.5, ch: 5, topic: "Đa thức nội suy bậc ≤ 2 qua 3 mốc", kb: ["4.2"],
        q: R`Tìm đa thức nội suy $P(x)\in\mathbb R_2[x]$ với các mốc nội suy cho bởi bảng dữ liệu sau
$$\begin{array}{c|c|c|c}x&1&2&3\\\hline P(x)&0&3&10\end{array}$$`,
        idea: R`Đặt $P(x)=a+bx+cx^2$; ba điều kiện cho hệ Vandermonde, định thức $(2-1)(3-1)(3-2)=2\ne0$ ⇒ nghiệm duy nhất (mục 4.2). Nhận xét nhanh: $P(1)=0$ nên $P$ chia hết cho $x-1$ — có thể đặt $P=(x-1)(\alpha x+\beta)$ cho gọn.`,
        sol: H(R`Cách 1 — Hệ Vandermonde`) + S(
          R`$P(1)=a+b+c=0$; $\;P(2)=a+2b+4c=3$; $\;P(3)=a+3b+9c=10$. Định thức Vandermonde $=2\ne0$ ⇒ nghiệm duy nhất <span class="why">(mục 4.2)</span>.`,
          R`Trừ liên tiếp: $b+3c=3$, $\;b+5c=7$ ⇒ $2c=4$, $c=2$; $b=3-6=-3$; $a=0-b-c=1$.`,
          R`<b>Thử lại:</b> $P(1)=2-3+1=0$ ✓; $P(2)=8-6+1=3$ ✓; $P(3)=18-9+1=10$ ✓.`) +
          H(R`Cách 2 — Dùng nghiệm $x=1$`) + S(
          R`$P(1)=0$ ⇒ $P=(x-1)(\alpha x+\beta)$ <span class="why">(định lý Bézout, Chương 0 mục 3.5)</span>. $P(2)=2\alpha+\beta=3$, $P(3)=2(3\alpha+\beta)=10\Rightarrow3\alpha+\beta=5$.`,
          R`Suy ra $\alpha=2$, $\beta=-1$: $P=(x-1)(2x-1)=2x^2-3x+1$ — trùng cách 1 ✓.`) +
          A(R`$P(x)=2x^2-3x+1=(x-1)(2x-1)$.`),
        x: R`<b>Định lý Bézout (Chương 0, lớp 9–10):</b> $P(a)=0\iff(x-a)\mid P$.`,
        rubric: [[R`Lập đúng hệ điều kiện nội suy`, 0.5], [R`Nêu lý do nghiệm duy nhất`, 0.25], [R`Giải đúng $a=1,\ b=-3,\ c=2$`, 0.5], [R`Kết luận, thử lại`, 0.25]] },

      /* ---------------- CÂU II — ĐỊNH LÝ SỐ CHIỀU + KER/IM (CHƯƠNG 4) ---------------- */
      { n: 2, lbl: "II", pts: 3, ch: 4, topic: "Chứng minh định lý số chiều; cơ sở của Ker f, Im f (ℝ⁴ → ℝ³)", kb: ["1.3", "2.4"],
        q: R`Cho $V,V'$ các không gian vector hữu hạn chiều trên trường $\mathbb K$ và $f\in L_{\mathbb K}(V,V')$.<br>
1. Chứng minh $\dim_{\mathbb K}V=\dim_{\mathbb K}\operatorname{Im}f+\dim_{\mathbb K}\operatorname{Ker}f$.<br>
2. Tìm cơ sở và số chiều của $\operatorname{Ker}f$ và $\operatorname{Im}f$ đối với ánh xạ tuyến tính
$$f:\mathbb R^4\to\mathbb R^3,\quad f(x_1,x_2,x_3,x_4)=(x_1+x_2+x_3+x_4,\ 2x_1+x_2+3x_3+x_4,\ x_1+2x_3).$$`,
        idea: R`<b>Ý 1</b>: lấy cơ sở của $\operatorname{Ker}f$, bổ sung thành cơ sở của $V$, chứng minh ảnh các vector bổ sung là cơ sở của $\operatorname{Im}f$ (mục 1.3). <b>Ý 2</b>: ma trận $A$ của $f$, khử Gauss; Ker = nghiệm của $Ax=0$, Im = không gian cột, cơ sở là các cột trụ của $A$ <b>gốc</b>.`,
        sol: H(R`1) Chứng minh định lý số chiều`) + S(
          R`Đặt $n=\dim V$, $k=\dim\operatorname{Ker}f$ ($\operatorname{Ker}f$ là không gian con của $V$). Lấy cơ sở $(e_1,\dots,e_k)$ của $\operatorname{Ker}f$ và bổ sung thành cơ sở $(e_1,\dots,e_n)$ của $V$ <span class="why">(Chương 3, mục 2.3)</span>.`,
          R`<b>Sinh:</b> mọi $y\in\operatorname{Im}f$ có dạng $y=f\big(\sum_{i=1}^na_ie_i\big)=\sum_{i=1}^na_if(e_i)=\sum_{i=k+1}^na_if(e_i)$ vì $f(e_i)=0$ khi $i\le k$.`,
          R`<b>Độc lập:</b> nếu $\sum_{i>k}b_if(e_i)=0$ thì $f\big(\sum_{i>k}b_ie_i\big)=0$, nên $\sum_{i>k}b_ie_i\in\operatorname{Ker}f$, tức $\sum_{i>k}b_ie_i=\sum_{i\le k}c_ie_i$.`,
          R`Chuyển vế: $\sum_{i\le k}c_ie_i-\sum_{i>k}b_ie_i=0$, mà $(e_1,\dots,e_n)$ độc lập tuyến tính nên mọi $b_i=0$ (và $c_i=0$).`,
          R`Vậy $\big(f(e_{k+1}),\dots,f(e_n)\big)$ là cơ sở của $\operatorname{Im}f$: $\dim\operatorname{Im}f=n-k$, tức $\dim V=\dim\operatorname{Im}f+\dim\operatorname{Ker}f$. $\blacksquare$`) +
          H(R`2) Ker f và Im f`) + S(
          R`$A=\begin{pmatrix}1&1&1&1\\2&1&3&1\\1&0&2&0\end{pmatrix}$ (cột $j$ là $f(e_j)$), $f(x)=Ax$.`,
          R`$D_2-2D_1$, $D_3-D_1$: $\begin{pmatrix}1&1&1&1\\0&-1&1&-1\\0&-1&1&-1\end{pmatrix}$; $D_3-D_2$: $\begin{pmatrix}1&1&1&1\\0&-1&1&-1\\0&0&0&0\end{pmatrix}$ ⇒ $\operatorname{rank}A=2$, cột trụ 1 và 2.`,
          R`<b>Ker f:</b> $x_1+x_2+x_3+x_4=0$, $-x_2+x_3-x_4=0$; ẩn tự do $x_3=s$, $x_4=t$ ⇒ $x_2=s-t$, $x_1=-x_2-x_3-x_4=-2s$.`,
          R`$\operatorname{Ker}f=\{(-2s,\ s-t,\ s,\ t)\}=\{s(-2,1,1,0)+t(0,-1,0,1)\}$; hai vector độc lập (hai tọa độ cuối) ⇒ cơ sở $\{(-2,1,1,0),(0,-1,0,1)\}$, $\dim\operatorname{Ker}f=2$.`,
          R`<b>Thử lại:</b> $f(-2,1,1,0)=(0,\ -4+1+3,\ -2+2)=(0,0,0)$ ✓; $f(0,-1,0,1)=(-1+1,\ -1+1,\ 0)=(0,0,0)$ ✓.`,
          R`<b>Im f</b>: cơ sở là hai cột trụ của $A$: $f(e_1)=(1,2,1)$, $f(e_2)=(1,1,0)$; $\dim\operatorname{Im}f=2$ <span class="why">(mục 2.4)</span>. Phương trình: $\operatorname{Im}f=\{(y_1,y_2,y_3):\ y_2=y_1+y_3\}$ — kiểm tra cả bốn cột $(1,2,1),(1,1,0),(1,3,2),(1,1,0)$ đều thỏa ✓.`,
          R`Kiểm tra định lý số chiều: $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=2+2=4=\dim\mathbb R^4$ ✓.`) +
          A(R`$\operatorname{Ker}f$: cơ sở $\{(-2,1,1,0),\ (0,-1,0,1)\}$, $\dim=2$.<br>$\operatorname{Im}f$: cơ sở $\{(1,2,1),\ (1,1,0)\}$, $\dim=2$; $\operatorname{Im}f=\{y:\ y_2=y_1+y_3\}$.`) +
          N(R`⚠️ Bẫy: cơ sở của Im f lấy từ <b>cột của ma trận gốc</b> (trong $\mathbb R^3$), không lấy dòng của ma trận bậc thang. Câu hỏi “tìm cơ sở” cần cả chứng minh độc lập (ở đây: hai vector không tỉ lệ).`),
        rubric: [[R`Ý 1: chọn cơ sở Ker f, bổ sung thành cơ sở $V$`, 0.5], [R`Ý 1: hệ ảnh sinh Im f`, 0.25], [R`Ý 1: hệ ảnh độc lập, kết luận`, 0.5], [R`Ý 2: ma trận, khử Gauss, $\operatorname{rank}=2$`, 0.5], [R`Ý 2: cơ sở, số chiều Ker f`, 0.75], [R`Ý 2: cơ sở, số chiều Im f`, 0.5]] },

      /* ---------------- CÂU III — f(P) = (x−1)P′, KHÔNG GIAN CON, PHẦN BÙ (CHƯƠNG 4 + 3) ---------------- */
      { n: 3, lbl: "III", pts: 3.5, ch: 4, topic: "Ma trận của f(P) = (x−1)P′ trong cơ sở B, rank f; không gian con W và phần bù", kb: ["2.2", "2.4", "1.2"],
        q: R`Cho $\mathbb R_2[x]$ là không gian các đa thức có bậc $\le2$ và ánh xạ tuyến tính
$$f:\mathbb R_2[x]\to\mathbb R_2[x],\quad f(P)=(x-1)P'(x),$$
trong đó $P'(x)$ là đạo hàm của $P$ tại $x$.<br>
1. Chứng minh $\mathcal B=(P_1=1+x,\ P_2=2+x,\ P_3=1+x+x^2)$ là cơ sở của $\mathbb R_2[x]$.<br>
2. Xác định $M_{\mathcal B}^{\mathcal B}(f)$, ma trận biểu diễn ánh xạ $f$ trong cơ sở $\mathcal B$, và tính $\operatorname{rank}f$.<br>
3. Chứng minh $W=\{P(x)=a+bx+ax^2,\ a,b\in\mathbb R\}$ là không gian con của $\mathbb R_2[x]$. Hãy xác định một cơ sở của $W$ và tìm không gian con $V$ sao cho $\mathbb R_2[x]=W\oplus V$.`,
        idea: R`<b>1.</b> Ma trận tọa độ theo $(1,x,x^2)$ có định thức $\ne0$. <b>2.</b> Cột $j$ = tọa độ của $f(P_j)$ trong $\mathcal B$ (mục 2.2); $\operatorname{rank}f=\operatorname{rank}$ của ma trận (mục 2.4). <b>3.</b> $W=\mathcal L(1+x^2,\ x)$ nên là không gian con; bổ sung cơ sở của $W$ thành cơ sở của $\mathbb R_2[x]$, phần bổ sung sinh ra $V$ (Chương 3, mục 3.2).`,
        sol: H(R`1) $\mathcal B$ là cơ sở`) + S(
          R`Tọa độ theo $(1,x,x^2)$: $P_1=(1,1,0)$, $P_2=(2,1,0)$, $P_3=(1,1,1)$. $T=\begin{pmatrix}1&2&1\\1&1&1\\0&0&1\end{pmatrix}$, khai triển theo dòng 3: $\det T=1\cdot(1\cdot1-2\cdot1)=-1\ne0$.`,
          R`Ba vector độc lập tuyến tính trong không gian 3 chiều ⇒ $\mathcal B$ là cơ sở <span class="why">(Chương 3, mục 2.4)</span>.`) +
          H(R`2) $M_{\mathcal B}^{\mathcal B}(f)$ và $\operatorname{rank}f$`) + S(
          R`$f(P_1)=(x-1)\cdot1=x-1$; $\;f(P_2)=(x-1)\cdot1=x-1$; $\;f(P_3)=(x-1)(1+2x)=2x^2-x-1$.`,
          R`Tọa độ của $Q$ trong $\mathcal B$: $\alpha P_1+\beta P_2+\gamma P_3=(\alpha+2\beta+\gamma)+(\alpha+\beta+\gamma)x+\gamma x^2$.`,
          R`$x-1$: $\gamma=0$, $\alpha+\beta=1$, $\alpha+2\beta=-1$ ⇒ $\beta=-2$, $\alpha=3$. Thử: $3(1+x)-2(2+x)=-1+x$ ✓.`,
          R`$2x^2-x-1$: $\gamma=2$; $\alpha+\beta=-3$; $\alpha+2\beta=-3$ ⇒ $\beta=0$, $\alpha=-3$. Thử: $-3(1+x)+2(1+x+x^2)=-1-x+2x^2$ ✓.`,
          R`$M_{\mathcal B}^{\mathcal B}(f)=\begin{pmatrix}3&3&-3\\-2&-2&0\\0&0&2\end{pmatrix}$. Cột 1 = cột 2, cột 3 không tỉ lệ với cột 1 ⇒ hạng bằng 2 (định thức bằng 0 vì có hai cột bằng nhau). Vậy $\operatorname{rank}f=2$ <span class="why">(mục 2.4: hạng của ánh xạ = hạng ma trận biểu diễn)</span>.`,
          R`<b>Kiểm tra bằng ý nghĩa:</b> $\operatorname{Ker}f=\{P:\ P'=0\}$ = các hằng số, $\dim=1$ ⇒ $\operatorname{rank}f=3-1=2$ ✓ (định lý số chiều); $\operatorname{Im}f=\{(x-1)Q:\ \deg Q\le1\}$.`) +
          A(R`2) $M_{\mathcal B}^{\mathcal B}(f)=\begin{pmatrix}3&3&-3\\-2&-2&0\\0&0&2\end{pmatrix}$, $\;\operatorname{rank}f=2$.`) +
          H(R`3) Không gian con $W$ và phần bù $V$`) + S(
          R`$a+bx+ax^2=a(1+x^2)+b\,x$, nên $W=\mathcal L(1+x^2,\ x)$ — tập các tổ hợp tuyến tính của hai đa thức — là không gian con của $\mathbb R_2[x]$ <span class="why">(Chương 3, mục 1.3)</span>. (Kiểm tra trực tiếp: $0\in W$; tổng hai phần tử dạng $a+bx+ax^2$ và tích với số vẫn có hệ số tự do bằng hệ số $x^2$.)`,
          R`$1+x^2$ và $x$ độc lập tuyến tính (không tỉ lệ) ⇒ cơ sở của $W$ là $(1+x^2,\ x)$, $\dim W=2$.`,
          R`Bổ sung: chọn $V=\mathcal L(1)$ (các đa thức hằng). Hệ $(1+x^2,\ x,\ 1)$ có ma trận tọa độ $\begin{pmatrix}1&0&1\\0&1&0\\1&0&0\end{pmatrix}$, định thức $=-1\ne0$ ⇒ là cơ sở của $\mathbb R_2[x]$.`,
          R`Do đó $W+V=\mathbb R_2[x]$ và $\dim W+\dim V=3$ ⇒ $W\cap V=\{0\}$ (công thức số chiều), tức $\mathbb R_2[x]=W\oplus V$ <span class="why">(Chương 3, mục 3.1–3.2)</span>. Trực tiếp: hằng $c\in W$ ⇒ $c=a$ và $a=0$ (hệ số $x^2$) ⇒ $c=0$.`) +
          A(R`3) $W=\mathcal L(1+x^2,x)$ là không gian con, cơ sở $(1+x^2,\ x)$, $\dim W=2$; một phần bù: $V=\mathcal L(1)=\mathbb R$ (đa thức hằng), $\mathbb R_2[x]=W\oplus V$.`) +
          N(R`💡 Phần bù <b>không duy nhất</b>: $V=\mathcal L(x^2)$ hay $V=\mathcal L(1-x^2)$ cũng được. Chỉ cần một vector ngoài $W$ (hệ số tự do ≠ hệ số $x^2$).`),
        x: R`<b>Đạo hàm (lớp 11):</b> $(1+x+x^2)'=1+2x$; $(x-1)(1+2x)=2x^2-x-1$.`,
        rubric: [[R`Ý 1: định thức ma trận tọa độ $\ne0$, kết luận cơ sở`, 0.5], [R`Ý 2: tính đúng $f(P_1),f(P_2),f(P_3)$`, 0.5], [R`Ý 2: tọa độ trong $\mathcal B$, ma trận đúng`, 0.75], [R`Ý 2: $\operatorname{rank}f=2$ có giải thích`, 0.25], [R`Ý 3: chứng minh $W$ là không gian con`, 0.5], [R`Ý 3: cơ sở của $W$`, 0.5], [R`Ý 3: chỉ ra $V$ và chứng minh tổng trực tiếp`, 0.5]] },

      /* ---------------- CÂU IV — ĐỊNH THỨC VÒNG CẤP 3 (CHƯƠNG 5) ---------------- */
      { n: 4, lbl: "IV", pts: 2, ch: 5, topic: "Ma trận vòng cấp 3 theo x — điều kiện khả nghịch (thực, phức)", kb: ["2.2", "2.3", "3.1"],
        q: R`Tìm các giá trị thực và phức của $x$ để ma trận sau đây khả nghịch
$$A=\begin{pmatrix}1&x&x^2\\x^2&1&x\\x&x^2&1\end{pmatrix}.$$`,
        idea: R`$A$ khả nghịch $\iff\det A\ne0$. Mỗi dòng là một hoán vị vòng của $(1,x,x^2)$ nên <b>tổng mỗi dòng bằng $1+x+x^2$</b>: cộng mọi cột vào cột 1 rồi đặt thừa số chung. (Hoặc dùng Sarrus.)`,
        sol: S(
          R`$C_1\to C_1+C_2+C_3$ (định thức không đổi, mục 3.1): cột 1 thành $(1+x+x^2)$ ở cả ba dòng. Đặt $s=1+x+x^2$ ra ngoài (mục 2.2):
$$\det A=s\begin{vmatrix}1&x&x^2\\1&1&x\\1&x^2&1\end{vmatrix}.$$`,
          R`$D_2-D_1$, $D_3-D_1$: $\det A=s\begin{vmatrix}1&x&x^2\\0&1-x&x-x^2\\0&x^2-x&1-x^2\end{vmatrix}=s\big[(1-x)(1-x^2)-(x-x^2)(x^2-x)\big]$.`,
          R`$(1-x)(1-x^2)=(1-x)^2(1+x)$; $\;(x-x^2)(x^2-x)=-x^2(1-x)^2$. Vậy ngoặc vuông $=(1-x)^2(1+x+x^2)$.`,
          R`$\det A=(1-x)^2(1+x+x^2)^2=(1-x^3)^2$.`,
          R`<b>Thử lại bằng Sarrus:</b> $1+x^3+x^6-x^3-x^3-x^3=x^6-2x^3+1=(x^3-1)^2$ ✓. Với $x=0$: $A=I$, $\det=1$ ✓.`,
          R`$\det A=0\iff x^3=1\iff x=1$ hoặc $x=\dfrac{-1\pm i\sqrt3}{2}$ (ba căn bậc ba của đơn vị, Chương 0 mục 2.5).`) +
          A(R`<b>Trên $\mathbb R$:</b> $A$ khả nghịch $\iff x\neq1$.<br><b>Trên $\mathbb C$:</b> $A$ khả nghịch $\iff x^3\ne1\iff x\notin\left\{1,\ \dfrac{-1+i\sqrt3}{2},\ \dfrac{-1-i\sqrt3}{2}\right\}$.`) +
          N(R`⚠️ Bẫy: trên $\mathbb R$, $1+x+x^2>0$ nên nhân tử này không cho nghiệm thực — nhưng trên $\mathbb C$ nó cho hai nghiệm $\omega,\bar\omega$. Đề hỏi cả thực và phức nên phải nêu đủ.`),
        x: R`<b>Căn bậc ba của 1 (Chương 0):</b> $x^3-1=(x-1)(x^2+x+1)$; $x^2+x+1=0$ có $\Delta=-3$, nghiệm $\frac{-1\pm i\sqrt3}{2}$.`,
        rubric: [[R`Nêu khả nghịch $\iff\det\ne0$`, 0.25], [R`Biến đổi, tính đúng $\det A=(1-x^3)^2$`, 1], [R`Giải $x^3=1$ trên $\mathbb C$`, 0.5], [R`Kết luận riêng trên $\mathbb R$ và $\mathbb C$`, 0.25]] }
    ]
  });
})();
