/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 8 (đề thi thật, chép nguyên văn từ “Đề ĐSTT I.pdf”, trang 2:
   đề thi môn Đại số và hình học giải tích 1, lớp TNK49SP, 90 phút, 5 câu × 2 điểm).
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
    id: 8, title: "Đề số 8 — đề thi lớp TNK49SP", icon: "🏛️", goc: true,
    src: "Đề thi môn Đại số và hình học giải tích 1, lớp TNK49SP — chép nguyên văn (đề gốc 90 phút, 5 câu × 2 điểm, sinh viên không được sử dụng tài liệu)",
    time: 90, pdf: "de-thi/de8.pdf",
    q: [
      /* ---------------- CÂU 1 — MA TRẬN KHẢ NGHỊCH ĐƯA VỀ BẬC THANG (CHƯƠNG 2) ---------------- */
      { n: 1, pts: 2, ch: 2, topic: "Tìm ma trận khả nghịch B để BA bậc thang (tích ma trận sơ cấp); tính duy nhất", kb: ["2.7", "2.8", "2.9"],
        q: R`Cho ma trận $A=\begin{pmatrix}1&1&m\\1&m&1\\m&1&1\end{pmatrix}$. Hãy tìm một ma trận khả nghịch $B$ sao cho tích $BA$ có dạng bậc thang. Ma trận $B$ có duy nhất không?`,
        idea: R`Mỗi phép biến đổi sơ cấp trên dòng = nhân bên trái với một <b>ma trận sơ cấp</b> (khả nghịch) — mục 2.7. Khử Gauss $A$ về bậc thang bằng các phép $D_i+\alpha D_j$, rồi $B$ = tích các ma trận sơ cấp đó (theo thứ tự ngược), hoặc nhanh hơn: thực hiện <b>cùng các phép biến đổi lên $I_3$</b>. Cố chọn phép biến đổi <b>không chia cho biểu thức chứa $m$</b> để một $B$ dùng được cho mọi $m$.`,
        sol: H(R`a) Tìm $B$`) + S(
          R`$D_2\to D_2-D_1$: dòng 2 thành $(0,\ m-1,\ 1-m)$. $\;D_3\to D_3-mD_1$: dòng 3 thành $(0,\ 1-m,\ 1-m^2)$.`,
          R`$D_3\to D_3+D_2$: dòng 3 thành $(0,\ 0,\ 1-m+1-m^2)=(0,\ 0,\ (1-m)(m+2))$ <span class="why">($2-m-m^2=-(m^2+m-2)=-(m-1)(m+2)$)</span>.`,
          R`Kết quả: $U=\begin{pmatrix}1&1&m\\0&m-1&1-m\\0&0&(1-m)(m+2)\end{pmatrix}$. $U$ có dạng bậc thang <b>với mọi $m$</b> <span class="why">(mục 2.8)</span>:<br>• $m\ne1,\ m\ne-2$: ba phần tử trụ nằm trên đường chéo;<br>• $m=-2$: $U=\begin{pmatrix}1&1&-2\\0&-3&3\\0&0&0\end{pmatrix}$;<br>• $m=1$: $U=\begin{pmatrix}1&1&1\\0&0&0\\0&0&0\end{pmatrix}$ — dòng 0 nằm dưới cùng, vẫn là bậc thang.`,
          R`Làm đúng ba phép biến đổi đó lên $I_3$: $D_2-D_1$ cho dòng $(-1,1,0)$; $D_3-mD_1$ cho dòng $(-m,0,1)$; $D_3+D_2$ cho dòng $(-m-1,1,1)$. Vậy $B=E_3E_2E_1=\begin{pmatrix}1&0&0\\-1&1&0\\-m-1&1&1\end{pmatrix}$ <span class="why">($E_1,E_2,E_3$ là ma trận sơ cấp của ba phép biến đổi, mục 2.7; $E_3E_2E_1=E_3E_2E_1I_3$)</span>.`,
          R`$B$ tam giác dưới với đường chéo $1,1,1$ ⇒ $\det B=1\ne0$, $B$ khả nghịch với mọi $m$ (cũng vì $B$ là tích các ma trận sơ cấp).`,
          R`<b>Thử lại</b> dòng 3 của $BA$: $(-m-1)(1,1,m)+(1,m,1)+(m,1,1)=(0,\ 0,\ -m^2-m+2)$ ✓; dòng 2: $-(1,1,m)+(1,m,1)=(0,m-1,1-m)$ ✓.`) +
          A(R`a) $B=\begin{pmatrix}1&0&0\\-1&1&0\\-m-1&1&1\end{pmatrix}$ (khả nghịch với mọi $m$), $BA=\begin{pmatrix}1&1&m\\0&m-1&1-m\\0&0&(1-m)(m+2)\end{pmatrix}$ có dạng bậc thang.`) +
          H(R`b) $B$ có duy nhất không?`) + S(
          R`<b>Không.</b> Ví dụ $B'=2B$ cũng khả nghịch ($\det B'=8$) và $B'A=2(BA)$ vẫn có dạng bậc thang (nhân một số khác 0 không làm thay đổi vị trí các phần tử 0).`,
          R`Một phản ví dụ khác: khi $m\ne1,\ m\ne-2$ thì $\det A=-(m-1)^2(m+2)\ne0$, chọn $B''=A^{-1}$ cho $B''A=I_3$ — cũng là bậc thang, và $A^{-1}\ne B$.`) +
          A(R`b) $B$ <b>không duy nhất</b> (với mọi $m$), vì dạng bậc thang của một ma trận không duy nhất; chẳng hạn $2B$ cũng thỏa.`) +
          N(R`⚠️ Bẫy: chia dòng cho $m-1$ hay $m+2$ để “làm đẹp” trụ sẽ buộc phải xét riêng $m=1$, $m=-2$. Ở trên chỉ dùng $D_i+\alpha D_j$ nên một ma trận $B$ dùng chung cho mọi $m$. Nhớ kiểm tra $B$ khả nghịch — đề yêu cầu điều đó.`),
        rubric: [[R`Khử Gauss đúng: $D_2-D_1$, $D_3-mD_1$, $D_3+D_2$`, 0.5], [R`Chỉ ra $BA$ bậc thang (xét cả $m=1$, $m=-2$)`, 0.25], [R`Tìm đúng $B$ (tích ma trận sơ cấp)`, 0.5], [R`Giải thích $B$ khả nghịch`, 0.25], [R`Kết luận $B$ không duy nhất, có phản ví dụ`, 0.5]] },

      /* ---------------- CÂU 2 — GIẢI VÀ BIỆN LUẬN HỆ 4 ẨN (CHƯƠNG 2) ---------------- */
      { n: 2, pts: 2, ch: 2, topic: "Giải và biện luận hệ 4 ẩn đối xứng theo m", kb: ["3.5", "3.6"],
        q: R`Giải và biện luận hệ phương trình
$$\begin{cases}mx_1+x_2+x_3+x_4=1,\\x_1+mx_2+x_3+x_4=1,\\x_1+x_2+mx_3+x_4=1,\\x_1+x_2+x_3+mx_4=1.\end{cases}$$`,
        idea: R`Khử Gauss trên ma trận bổ sung, <b>đổi dòng để tham số $m$ không nằm ở vị trí trụ đầu tiên</b> (đưa phương trình 4 lên đầu). Hệ đối xứng nên sau khử, cộng các dòng sẽ dồn tham số về một dòng. So sánh $\operatorname{rank}A$, $\operatorname{rank}(A\mid b)$ và số ẩn (mục 3.6).`,
        sol: S(
          R`Đổi $D_1\leftrightarrow D_4$: $\left(\begin{array}{cccc|c}1&1&1&m&1\\1&m&1&1&1\\1&1&m&1&1\\m&1&1&1&1\end{array}\right)$.`,
          R`$D_2-D_1$, $D_3-D_1$, $D_4-mD_1$: $\left(\begin{array}{cccc|c}1&1&1&m&1\\0&m-1&0&1-m&0\\0&0&m-1&1-m&0\\0&1-m&1-m&1-m^2&1-m\end{array}\right)$.`,
          R`$D_4+D_2+D_3$: dòng 4 thành $\big(0,0,0,\ 1-m^2+2(1-m)\ \big|\ 1-m\big)=\big(0,0,0,\ (1-m)(m+3)\ \big|\ 1-m\big)$ <span class="why">($3-2m-m^2=-(m-1)(m+3)$)</span>.`,
          R`<b>Trường hợp $m\ne1$ và $m\ne-3$:</b> bốn trụ $1,\ m-1,\ m-1,\ (1-m)(m+3)$ đều khác 0 ⇒ $\operatorname{rank}A=\operatorname{rank}(A\mid b)=4$ = số ẩn ⇒ nghiệm duy nhất. Dòng 4: $x_4=\dfrac{1-m}{(1-m)(m+3)}=\dfrac1{m+3}$; dòng 3 chia $m-1$: $x_3=x_4$; dòng 2: $x_2=x_4$; dòng 1: $x_1=1-(m+2)\cdot\dfrac1{m+3}=\dfrac1{m+3}$.`,
          R`<b>Thử lại:</b> phương trình bất kỳ: $\dfrac{m}{m+3}+\dfrac{3}{m+3}=1$ ✓.`,
          R`<b>Trường hợp $m=1$:</b> dòng 2, 3, 4 bằng 0 ⇒ $\operatorname{rank}A=\operatorname{rank}(A\mid b)=1\lt4$ ⇒ vô số nghiệm, 3 ẩn tự do: $x_1=1-a-b-c$, $x_2=a$, $x_3=b$, $x_4=c$ ($a,b,c\in\mathbb R$).`,
          R`<b>Trường hợp $m=-3$:</b> dòng 4 thành $(0,0,0,0\mid4)$, tức $0=4$ ⇒ $\operatorname{rank}A=3\lt\operatorname{rank}(A\mid b)=4$ ⇒ hệ <b>vô nghiệm</b>.`) +
          A(R`• $m\ne1,\ m\ne-3$: nghiệm duy nhất $x_1=x_2=x_3=x_4=\dfrac1{m+3}$.<br>• $m=1$: vô số nghiệm $(1-a-b-c,\ a,\ b,\ c)$, $a,b,c\in\mathbb R$.<br>• $m=-3$: hệ vô nghiệm.`) +
          N(R`💡 Kiểm tra nhanh bằng định thức (Chương 5): $\det A=(m+3)(m-1)^3$, nên hệ Cramer đúng khi $m\ne1,-3$. Mẹo khác: cộng 4 phương trình được $(m+3)(x_1+x_2+x_3+x_4)=4$ — thấy ngay $m=-3$ vô nghiệm.`),
        x: R`<b>Phân tích tam thức (lớp 9):</b> $m^2+2m-3=(m-1)(m+3)$ vì có nghiệm $m=1$ (tổng hệ số bằng 0).`,
        rubric: [[R`Lập ma trận bổ sung, khử Gauss đúng về bậc thang`, 0.75], [R`$m\ne1,-3$: nghiệm duy nhất $\frac1{m+3}$`, 0.5], [R`$m=1$: vô số nghiệm, viết nghiệm tổng quát`, 0.5], [R`$m=-3$: vô nghiệm`, 0.25]] },

      /* ---------------- CÂU 3 — PHƯƠNG TRÌNH MA TRẬN (CHƯƠNG 2) ---------------- */
      { n: 3, pts: 2, ch: 2, topic: "Phương trình ma trận AX − 2X = A (ma trận nghịch đảo Gauss–Jordan)", kb: ["2.3", "2.4", "3.7"],
        q: R`Cho ma trận $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$. Hãy tìm ma trận $X$ sao cho $AX-2X=A$.`,
        idea: R`Đặt nhân tử chung <b>bên trái</b>: $AX-2X=AX-2I_3X=(A-2I_3)X$. Nếu $C=A-2I_3$ khả nghịch thì $X=C^{-1}A$ (mục 2.4). Tìm $C^{-1}$ bằng Gauss–Jordan (mục 3.7).`,
        sol: S(
          R`$X$ phải có cấp $3\times3$ ($AX$ xác định ⇒ $X$ có 3 dòng; $AX-2X=A$ ⇒ $X$ cùng cỡ với $A$). Ta có $AX-2X=AX-2I_3X=(A-2I_3)X$ <span class="why">(phân phối của phép nhân ma trận, mục 2.3; chú ý $2X=(2I_3)X$, không viết “$A-2$”)</span>.`,
          R`$C=A-2I_3=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$, $\det C=0\cdot(0-1)-1\cdot(0-1)+1\cdot(1-0)=2\neq0$ ⇒ $C$ khả nghịch. Phương trình $\iff CX=A\iff X=C^{-1}A$.`,
          R`Gauss–Jordan trên $(C\mid I_3)$: đổi $D_1\leftrightarrow D_2$: $\left(\begin{array}{ccc|ccc}1&0&1&0&1&0\\0&1&1&1&0&0\\1&1&0&0&0&1\end{array}\right)$.`,
          R`$D_3-D_1$ rồi $D_3-D_2$: dòng 3 thành $(0,0,-2\mid-1,-1,1)$; nhân $-\frac12$: $(0,0,1\mid\frac12,\frac12,-\frac12)$.`,
          R`$D_1-D_3$: $(1,0,0\mid-\frac12,\frac12,\frac12)$; $\;D_2-D_3$: $(0,1,0\mid\frac12,-\frac12,\frac12)$. Vậy $C^{-1}=\dfrac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$.`,
          R`$X=C^{-1}A=\dfrac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=\dfrac12\begin{pmatrix}0&2&2\\2&0&2\\2&2&0\end{pmatrix}=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$.`,
          R`<b>Thử lại:</b> $X=C$ nên $AX-2X=CX=C^2$; $C^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=A$ ✓ (dòng 1 của $C^2$: $(0,1,1)\cdot$ các cột $=(2,1,1)$).`) +
          A(R`$X=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ $(=A-2I_3)$, và đây là nghiệm duy nhất.`) +
          N(R`💡 Cách gọn: $A=J+I$ với $J$ là ma trận toàn số 1, $J^2=3J$. Khi đó $C=J-I$ và $(J-I)^2=J^2-2J+I=J+I=A$, nên $X=J-I$ thỏa $CX=A$; nghiệm duy nhất vì $C$ khả nghịch.<br>⚠️ Bẫy: viết $X(A-2I)$ hoặc $X=AC^{-1}$ — sai thứ tự (ở đây tình cờ $A$ và $C$ giao hoán nên ra cùng kết quả, nhưng lập luận như vậy là sai).`),
        rubric: [[R`Biến đổi về $(A-2I)X=A$`, 0.5], [R`$\det(A-2I)\ne0$, tính đúng $(A-2I)^{-1}$`, 0.75], [R`Tính $X=(A-2I)^{-1}A$ đúng`, 0.5], [R`Thử lại / kết luận nghiệm duy nhất`, 0.25]] },

      /* ---------------- CÂU 4 — ÁNH XẠ TUYẾN TÍNH ℝ³→ℝ³ (CHƯƠNG 4) ---------------- */
      { n: 4, pts: 2, ch: 4, topic: "Kiểm tra tuyến tính, ma trận chính tắc; Im T và Im T²", kb: ["1.1", "2.2", "1.3"],
        q: R`Cho ánh xạ $T:\mathbb R^3\to\mathbb R^3$ xác định bởi
$$T(x,y,z)=(x+2y,\ y-z,\ x+z).$$
a) Kiểm tra rằng $T$ là ánh xạ tuyến tính và tìm ma trận biểu diễn $T$ đối với cơ sở chính tắc của $\mathbb R^3$.<br>
b) Tìm $\operatorname{Im}(T)$ và $\operatorname{Im}(T^2)$.`,
        idea: R`a) Kiểm tra $T(u+v)=T(u)+T(v)$, $T(\lambda u)=\lambda T(u)$ (mục 1.1); cột $j$ của ma trận là $T(e_j)$ (mục 2.2). b) $\operatorname{Im}T$ sinh bởi các cột; $\dim\operatorname{Im}T=\operatorname{rank}A$. Nếu $\det A\ne0$ thì $T$ toàn ánh, kéo theo $T^2=T\circ T$ cũng toàn ánh.`,
        sol: H(R`a) Tính tuyến tính và ma trận`) + S(
          R`Với $u=(x,y,z)$, $u'=(x',y',z')$: $T(u+u')=\big((x+x')+2(y+y'),\ (y+y')-(z+z'),\ (x+x')+(z+z')\big)=T(u)+T(u')$.`,
          R`Với $\lambda\in\mathbb R$: $T(\lambda u)=(\lambda x+2\lambda y,\ \lambda y-\lambda z,\ \lambda x+\lambda z)=\lambda T(u)$. Vậy $T$ tuyến tính <span class="why">(mục 1.1; mỗi tọa độ của $T(u)$ là biểu thức bậc nhất thuần nhất của $x,y,z$)</span>.`,
          R`$T(e_1)=T(1,0,0)=(1,0,1)$, $T(e_2)=(2,1,0)$, $T(e_3)=(0,-1,1)$ — đặt làm các cột: $A=\begin{pmatrix}1&2&0\\0&1&-1\\1&0&1\end{pmatrix}$.`) +
          A(R`a) $T$ tuyến tính; $[T]_{\text{chính tắc}}=\begin{pmatrix}1&2&0\\0&1&-1\\1&0&1\end{pmatrix}$.`) +
          H(R`b) $\operatorname{Im}T$ và $\operatorname{Im}T^2$`) + S(
          R`$\det A=1\cdot(1\cdot1-(-1)\cdot0)-2\cdot(0\cdot1-(-1)\cdot1)+0=1-2=-1\neq0$ (khai triển theo dòng 1).`,
          R`Do đó $\operatorname{rank}T=\operatorname{rank}A=3$: ba cột $T(e_1),T(e_2),T(e_3)$ là một cơ sở của $\mathbb R^3$ ⇒ $\operatorname{Im}T=\mathbb R^3$ (và $\operatorname{Ker}T=\{0\}$, $T$ là đẳng cấu).`,
          R`$\operatorname{Im}T^2=T(\operatorname{Im}T)=T(\mathbb R^3)=\mathbb R^3$. Kiểm tra bằng ma trận: $[T^2]=A^2=\begin{pmatrix}1&4&-2\\-1&1&-2\\2&2&1\end{pmatrix}$, $\det A^2=(\det A)^2=1\ne0$ ✓ <span class="why">(mục 2.3: ma trận của hợp thành là tích ma trận)</span>.`) +
          A(R`b) $\operatorname{Im}T=\mathbb R^3$ (cơ sở $(1,0,1),(2,1,0),(0,-1,1)$, hoặc cơ sở chính tắc); $\operatorname{Im}T^2=\mathbb R^3$, với $T^2(x,y,z)=(x+4y-2z,\ -x+y-2z,\ 2x+2y+z)$.`) +
          N(R`💡 Tổng quát: luôn có $\operatorname{Im}T^2\subset\operatorname{Im}T$. Ở đây $T$ khả nghịch nên hai không gian bằng nhau và bằng cả $\mathbb R^3$. Nếu đề cho $T$ suy biến (ví dụ $\operatorname{rank}T=2$) thì phải tính $A^2$ và rút gọn các cột như bài Ker/Im thông thường.`),
        rubric: [[R`Chứng minh $T$ tuyến tính`, 0.5], [R`Ma trận chính tắc đúng (theo cột)`, 0.5], [R`$\det A\ne0$ hoặc rank 3 ⇒ $\operatorname{Im}T=\mathbb R^3$`, 0.5], [R`$\operatorname{Im}T^2=\mathbb R^3$ có giải thích`, 0.5]] },

      /* ---------------- CÂU 5 — MA TRẬN GIAO HOÁN (CHƯƠNG 2) ---------------- */
      { n: 5, pts: 2, ch: 2, topic: "AB = BA ⇒ A²B² = B²A²; chiều ngược lại (phản ví dụ)", kb: ["2.3", "2.6"],
        q: R`Cho $A,B$ là các ma trận vuông cùng cấp. Chứng minh rằng nếu $AB=BA$ thì $A^2B^2=B^2A^2$.<br>Điều ngược lại có đúng không?`,
        idea: R`Dùng <b>tính kết hợp</b> của phép nhân ma trận (mục 2.3) để “dời” từng nhân tử: mỗi lần chỉ đổi chỗ một cặp $AB\to BA$. Chiều ngược lại: tìm $A,B$ <b>không</b> giao hoán nhưng $A^2$ hoặc $B^2$ “vô hại” (bằng $I$ hoặc $0$).`,
        sol: H(R`a) Chứng minh`) + S(
          R`$A^2B^2=A(AB)B$ <span class="why">(kết hợp)</span> $=A(BA)B=(AB)(AB)$.`,
          R`$(AB)(AB)=(BA)(BA)=B(AB)A=B(BA)A=B^2A^2$. Vậy $A^2B^2=B^2A^2$. $\blacksquare$`) +
          A(R`a) $AB=BA\Rightarrow A^2B^2=(AB)^2=(BA)^2=B^2A^2$.`) +
          H(R`b) Điều ngược lại`) + S(
          R`<b>Không đúng</b> (với cấp $n\ge2$). Phản ví dụ: $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$.`,
          R`$A^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}$, $B^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}$ ⇒ $A^2B^2=0=B^2A^2$.`,
          R`Nhưng $AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}\neq\begin{pmatrix}0&0\\0&1\end{pmatrix}=BA$.`,
          R`Phản ví dụ khác: $A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ có $A^2=I$ nên $A^2B^2=B^2=B^2A^2$ với mọi $B$; lấy $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$: $AB=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\ne\begin{pmatrix}0&-1\\1&0\end{pmatrix}=BA$.`) +
          A(R`b) Điều ngược lại <b>sai</b>: với $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$ có $A^2B^2=B^2A^2$ nhưng $AB\ne BA$. (Với ma trận cấp 1 — các số — thì luôn giao hoán.)`) +
          N(R`⚠️ Bẫy: “$A^2B^2=(AB)^2$” chỉ đúng khi $AB=BA$ — không được dùng nó khi chưa có giả thiết. Phản ví dụ phải <b>tính cụ thể</b> cả hai vế; chỉ nói “phép nhân ma trận không giao hoán” chưa đủ điểm.`),
        rubric: [[R`Chứng minh chiều thuận bằng tính kết hợp, từng bước rõ`, 1], [R`Khẳng định chiều ngược sai`, 0.25], [R`Phản ví dụ cụ thể, tính đủ $A^2B^2$, $B^2A^2$, $AB$, $BA$`, 0.75]] }
    ]
  });
})();
