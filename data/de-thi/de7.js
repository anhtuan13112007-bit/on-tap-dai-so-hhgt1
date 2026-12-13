/* =========================================================
   BÀI TẬP MẪU — ĐỀ SỐ 7 (đề thi thật, chép nguyên văn từ “Đề ĐSTT I.pdf”, trang 1:
   đề thi kết thúc học phần HK1 năm học 2026–2027, 120 phút, 5 câu, đề gốc không ghi điểm).
   goc = đề gốc (giữ số câu, thời gian); lbl = số câu La Mã như bản gốc. Mọi đáp số đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const D = window.DSTT; D.exams = D.exams || [];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const N = (t) => `<div class="callout">${t}</div>`;

  D.exams.push({
    id: 7, title: "Đề số 7 — đề thi HK1 2026–2027", icon: "🏛️", goc: true,
    src: "Đề thi kết thúc học phần HK1 năm học 2026–2027, ngành Toán học — chép nguyên văn (đề gốc 120 phút, 5 câu, không ghi điểm; thang điểm ở đây là gợi ý)",
    time: 120, pdf: "de-thi/de7.pdf",
    q: [
      /* ---------------- CÂU I — ĐA THỨC NỘI SUY (CHƯƠNG 5, mục 4.2) ---------------- */
      { n: 1, lbl: "I", pts: 1.5, ch: 5, topic: "Đa thức nội suy bậc ≤ 2 qua 3 mốc", kb: ["4.2"],
        q: R`Tìm đa thức nội suy $P(x)\in\mathbb R_2[x]$ với các mốc nội suy và giá trị nội suy cho bởi bảng dữ liệu sau
$$\begin{array}{c|c|c|c}x&1&2&3\\\hline P(x)&2&11&28\end{array}$$`,
        idea: R`Đặt $P(x)=a+bx+cx^2$. Ba điều kiện $P(x_i)=y_i$ cho một <b>hệ 3 phương trình tuyến tính</b> với ma trận <b>Vandermonde</b>; vì các mốc $1,2,3$ đôi một khác nhau nên định thức Vandermonde $\ne0$ ⇒ hệ Cramer, nghiệm duy nhất (mục 4.2). Có thể giải bằng khử Gauss hoặc viết ngay công thức <b>Lagrange</b> — làm một cách, dùng cách kia để thử lại.`,
        sol: H(R`Cách 1 — Lập hệ Vandermonde`) + S(
          R`Đặt $P(x)=a+bx+cx^2$. Điều kiện nội suy:<br>$P(1)=a+b+c=2$; $\;P(2)=a+2b+4c=11$; $\;P(3)=a+3b+9c=28$.`,
          R`Ma trận hệ là ma trận Vandermonde $V=\begin{pmatrix}1&1&1\\1&2&4\\1&3&9\end{pmatrix}$, $\det V=(2-1)(3-1)(3-2)=2\neq0$ ⇒ hệ có <b>nghiệm duy nhất</b> <span class="why">(mục 4.2: mốc nội suy đôi một khác nhau thì đa thức nội suy bậc $\le n$ tồn tại và duy nhất)</span>.`,
          R`Khử $a$: lấy phương trình 2 trừ phương trình 1: $b+3c=9$; phương trình 3 trừ phương trình 2: $b+5c=17$.`,
          R`Trừ hai phương trình mới: $2c=8\Rightarrow c=4$; $b=9-3c=-3$; $a=2-b-c=2+3-4=1$.`,
          R`<b>Thử lại:</b> $P(1)=4-3+1=2$ ✓; $P(2)=16-6+1=11$ ✓; $P(3)=36-9+1=28$ ✓.`) +
          H(R`Cách 2 — Công thức Lagrange (để kiểm tra)`) + S(
          R`$P(x)=2\cdot\dfrac{(x-2)(x-3)}{(1-2)(1-3)}+11\cdot\dfrac{(x-1)(x-3)}{(2-1)(2-3)}+28\cdot\dfrac{(x-1)(x-2)}{(3-1)(3-2)}$.`,
          R`$=(x^2-5x+6)-11(x^2-4x+3)+14(x^2-3x+2)$; hệ số $x^2$: $1-11+14=4$; hệ số $x$: $-5+44-42=-3$; hệ số tự do: $6-33+28=1$ ⇒ cùng kết quả ✓.`) +
          A(R`$P(x)=4x^2-3x+1$.`) +
          N(R`💡 Mẹo kiểm tra nhanh: với mốc cách đều $1,2,3$, sai phân bậc hai $28-2\cdot11+2=8=2c$ ⇒ $c=4$ ngay.`),
        x: R`<b>Sai phân (lớp 11, dãy số):</b> nếu $P$ bậc 2 với hệ số cao nhất $c$, mốc cách đều bước $1$ thì $P(x+2)-2P(x+1)+P(x)=2c$.`,
        rubric: [[R`Đặt $P=a+bx+cx^2$, lập đúng hệ 3 phương trình`, 0.5], [R`Nêu lý do nghiệm duy nhất (Vandermonde $\ne0$)`, 0.25], [R`Giải đúng $a=1,\ b=-3,\ c=4$`, 0.5], [R`Kết luận và thử lại`, 0.25]] },

      /* ---------------- CÂU II — ĐỊNH THỨC CẤP 4 CÓ THAM SỐ (CHƯƠNG 5) ---------------- */
      { n: 2, lbl: "II", pts: 2, ch: 5, topic: "Ma trận cấp 4 chứa lũy thừa của x — điều kiện khả nghịch (thực, phức)", kb: ["2.2", "2.3", "3.1"],
        q: R`Tìm các giá trị thực và phức của $x$ để $A=\begin{pmatrix}1&x&x^2&x^3\\x&1&x^2&x^3\\x&x^2&1&x^3\\x&x^2&x^3&1\end{pmatrix}$ khả nghịch.`,
        idea: R`$A$ khả nghịch $\iff\det A\neq0$ (mục 2.3). Quan sát: <b>hai dòng liên tiếp chỉ khác nhau ở hai vị trí</b> ($D_1,D_2$ khác ở cột 1–2; $D_2,D_3$ khác ở cột 2–3; $D_3,D_4$ khác ở cột 3–4). Lấy hiệu các dòng liên tiếp → mỗi dòng mới có thừa số chung $1-x$, $1-x^2$, $1-x^3$ đưa ra ngoài; phần còn lại đưa về tam giác bằng cộng cột.`,
        sol: S(
          R`Biến đổi $D_1\to D_1-D_2$, $D_2\to D_2-D_3$, $D_3\to D_3-D_4$ (làm <b>đồng thời từ trên xuống</b>, mỗi dòng trừ dòng ngay dưới nó ở ma trận cũ) — định thức không đổi <span class="why">(mục 3.1: cộng vào một dòng bội của dòng khác; thực hiện lần lượt $D_1-D_2$ rồi $D_2-D_3$ rồi $D_3-D_4$ cũng đúng vì $D_2,D_3,D_4$ chưa bị đổi khi ta dùng chúng)</span>:
$$\det A=\begin{vmatrix}1-x&x-1&0&0\\0&1-x^2&x^2-1&0\\0&0&1-x^3&x^3-1\\x&x^2&x^3&1\end{vmatrix}.$$`,
          R`Đưa thừa số chung của từng dòng ra ngoài: dòng 1 có $1-x$, dòng 2 có $1-x^2$, dòng 3 có $1-x^3$ <span class="why">(mục 2.2: định thức tuyến tính theo từng dòng)</span>:
$$\det A=(1-x)(1-x^2)(1-x^3)\,\Delta,\qquad \Delta=\begin{vmatrix}1&-1&0&0\\0&1&-1&0\\0&0&1&-1\\x&x^2&x^3&1\end{vmatrix}.$$`,
          R`Tính $\Delta$ bằng cộng cột: $C_2\to C_2+C_1$, rồi $C_3\to C_3+C_2$, rồi $C_4\to C_4+C_3$. Ba dòng đầu trở thành $(1,0,0,0)$, $(0,1,0,0)$, $(0,0,1,0)$; dòng 4 thành $(x,\ x+x^2,\ x+x^2+x^3,\ 1+x+x^2+x^3)$.`,
          R`Ma trận tam giác dưới ⇒ $\Delta=1\cdot1\cdot1\cdot(1+x+x^2+x^3)=(1+x)(1+x^2)$ <span class="why">(định thức ma trận tam giác = tích đường chéo; $1+x+x^2+x^3=(1+x)+x^2(1+x)$)</span>.`,
          R`Vậy $\det A=(1-x)(1-x^2)(1-x^3)(1+x)(1+x^2)=(1-x)^3(1+x)^2(1+x^2)(1+x+x^2)$ <span class="why">($1-x^2=(1-x)(1+x)$, $1-x^3=(1-x)(1+x+x^2)$)</span>.`,
          R`<b>Thử lại:</b> $x=0$: $A=I$, công thức cho $1$ ✓. $x=2$: $(-1)^3\cdot3^2\cdot5\cdot7=-315$, đúng bằng định thức tính trực tiếp ✓. $x=1$: bốn dòng đều bằng $(1,1,1,1)$, $\det A=0$ ✓.`,
          R`$\det A=0\iff x=1$ hoặc $x=-1$ hoặc $x^2=-1$ ($x=\pm i$) hoặc $x^2+x+1=0$ ($x=\dfrac{-1\pm i\sqrt3}{2}$).`) +
          A(R`<b>Trên $\mathbb R$:</b> $A$ khả nghịch $\iff x\neq\pm1$.<br><b>Trên $\mathbb C$:</b> $A$ khả nghịch $\iff x\notin\left\{1,\ -1,\ i,\ -i,\ \dfrac{-1+i\sqrt3}{2},\ \dfrac{-1-i\sqrt3}{2}\right\}$ (6 giá trị là nghiệm của $(1-x)(1-x^2)(1-x^3)(1+x+x^2+x^3)=0$).`) +
          N(R`⚠️ Bẫy: chỉ trả lời $x\ne\pm1$ là <b>thiếu</b> phần phức — đề hỏi cả giá trị thực <b>và</b> phức. Bẫy thứ hai: đem $1-x$ ra ngoài rồi “chia cho $1-x$” mà quên xét $x=1$; ở đây ta chỉ <b>đặt thừa số chung</b> (đúng với mọi $x$) nên không cần chia trường hợp.`),
        x: R`<b>Phân tích đa thức (lớp 8):</b> $1-x^3=(1-x)(1+x+x^2)$, $1+x+x^2+x^3=(1+x)(1+x^2)$. <b>Phương trình bậc hai trên $\mathbb C$ (Chương 0, §2):</b> $x^2+x+1=0$ có $\Delta=-3=(i\sqrt3)^2$ ⇒ $x=\frac{-1\pm i\sqrt3}{2}$ (hai căn bậc ba nguyên thủy của 1).`,
        rubric: [[R`Nêu $A$ khả nghịch $\iff\det A\ne0$`, 0.25], [R`Biến đổi dòng, đặt thừa số $(1-x)(1-x^2)(1-x^3)$ đúng`, 0.5], [R`Tính $\Delta=1+x+x^2+x^3$`, 0.5], [R`Phân tích $\det A$ thành nhân tử, tìm đủ 6 nghiệm`, 0.5], [R`Kết luận riêng trên $\mathbb R$ và trên $\mathbb C$`, 0.25]] },

      /* ---------------- CÂU III — ĐỊNH LÝ SỐ CHIỀU + KER/IM (CHƯƠNG 4) ---------------- */
      { n: 3, lbl: "III", pts: 2.5, ch: 4, topic: "Chứng minh định lý số chiều; cơ sở của Ker f, Im f (ℝ⁴ → ℝ³)", kb: ["1.3", "2.4"],
        q: R`1. Cho $V$ và $V'$ là các $\mathbb K$ - không gian vector hữu hạn chiều, $f:V\to V'$ là ánh xạ tuyến tính. Chứng minh rằng
$$\dim_{\mathbb K}V=\dim_{\mathbb K}\operatorname{Ker}f+\dim_{\mathbb K}\operatorname{Im}f.$$
2. Xác định cơ sở và số chiều của $\operatorname{Ker}f$ và $\operatorname{Im}f$ đối với ánh xạ tuyến tính:
$$f:\mathbb R^4\to\mathbb R^3,\quad f(x_1,x_2,x_3,x_4)=(x_1+x_2-x_3+x_4,\ 2x_1+x_2+3x_4,\ x_1+x_3+2x_4).$$`,
        idea: R`<b>Ý 1</b> (định lý số chiều, mục 1.3): lấy cơ sở của $\operatorname{Ker}f$, <b>bổ sung</b> thành cơ sở của $V$; chứng minh ảnh của các vector bổ sung là một cơ sở của $\operatorname{Im}f$ (sinh + độc lập tuyến tính). <b>Ý 2</b>: viết ma trận $A$ của $f$ trong cơ sở chính tắc; khử Gauss. $\operatorname{Ker}f$ = nghiệm của $Ax=0$; $\operatorname{Im}f$ = không gian sinh bởi các cột của $A$, cơ sở là các cột ứng với cột trụ.`,
        sol: H(R`1) Chứng minh định lý số chiều`) + S(
          R`Đặt $n=\dim V$. $\operatorname{Ker}f$ là không gian con của $V$ nên hữu hạn chiều, $k=\dim\operatorname{Ker}f\le n$. Lấy một cơ sở $(e_1,\dots,e_k)$ của $\operatorname{Ker}f$ (nếu $k=0$ thì hệ rỗng).`,
          R`Bổ sung thành cơ sở $(e_1,\dots,e_k,e_{k+1},\dots,e_n)$ của $V$ <span class="why">(Chương 3, định lý cơ sở mục 2.3: mọi hệ độc lập tuyến tính trong không gian hữu hạn chiều đều bổ sung được thành cơ sở)</span>.`,
          R`<b>Hệ $\big(f(e_{k+1}),\dots,f(e_n)\big)$ sinh $\operatorname{Im}f$.</b> Mỗi $y\in\operatorname{Im}f$ có dạng $y=f(v)$, $v=\sum_{i=1}^n a_ie_i$. Do $f$ tuyến tính và $f(e_i)=0$ với $i\le k$: $y=\sum_{i=1}^n a_if(e_i)=\sum_{i=k+1}^n a_if(e_i)$.`,
          R`<b>Hệ đó độc lập tuyến tính.</b> Giả sử $\sum_{i=k+1}^n b_if(e_i)=0$. Khi đó $f\big(\sum_{i>k}b_ie_i\big)=0$ nên $\sum_{i>k}b_ie_i\in\operatorname{Ker}f$, tức $\sum_{i>k}b_ie_i=\sum_{i\le k}c_ie_i$ với các $c_i\in\mathbb K$ nào đó.`,
          R`Suy ra $\sum_{i\le k}c_ie_i-\sum_{i>k}b_ie_i=0$; vì $(e_1,\dots,e_n)$ là cơ sở (độc lập tuyến tính) nên mọi $c_i=0$ và mọi $b_i=0$ ✓.`,
          R`Vậy $\big(f(e_{k+1}),\dots,f(e_n)\big)$ là cơ sở của $\operatorname{Im}f$, $\dim\operatorname{Im}f=n-k$, tức $\dim V=\dim\operatorname{Ker}f+\dim\operatorname{Im}f$. $\blacksquare$`) +
          N(R`💡 Giả thiết “$V'$ hữu hạn chiều” không cần dùng: $\operatorname{Im}f$ tự động hữu hạn chiều vì nó được sinh bởi $f(e_1),\dots,f(e_n)$.`) +
          H(R`2) Ker f và Im f`) + S(
          R`Ma trận của $f$ trong cơ sở chính tắc (cột $j$ là $f(e_j)$): $A=\begin{pmatrix}1&1&-1&1\\2&1&0&3\\1&0&1&2\end{pmatrix}$, $f(x)=Ax$ <span class="why">(mục 2.2)</span>.`,
          R`Khử Gauss: $D_2-2D_1$ và $D_3-D_1$: $\begin{pmatrix}1&1&-1&1\\0&-1&2&1\\0&-1&2&1\end{pmatrix}$; tiếp $D_3-D_2$: $\begin{pmatrix}1&1&-1&1\\0&-1&2&1\\0&0&0&0\end{pmatrix}$ ⇒ $\operatorname{rank}A=2$, cột trụ là cột 1 và cột 2.`,
          R`<b>Ker f:</b> hệ $x_1+x_2-x_3+x_4=0$, $-x_2+2x_3+x_4=0$; ẩn tự do $x_3=s$, $x_4=t$. Suy ra $x_2=2s+t$, $x_1=-x_2+x_3-x_4=-s-2t$.`,
          R`$\operatorname{Ker}f=\{(-s-2t,\ 2s+t,\ s,\ t)\}=\{s(-1,2,1,0)+t(-2,1,0,1)\}$. Hai vector $(-1,2,1,0)$, $(-2,1,0,1)$ độc lập (nhìn hai tọa độ cuối) ⇒ là cơ sở, $\dim\operatorname{Ker}f=2$.`,
          R`<b>Thử lại:</b> $f(-1,2,1,0)=(-1+2-1,\ -2+2,\ -1+1)=(0,0,0)$ ✓; $f(-2,1,0,1)=(-2+1+1,\ -4+1+3,\ -2+2)=(0,0,0)$ ✓.`,
          R`<b>Im f</b> $=\mathcal L\big(f(e_1),f(e_2),f(e_3),f(e_4)\big)$ = không gian sinh bởi 4 cột của $A$. Các cột ứng với cột trụ, $f(e_1)=(1,2,1)$ và $f(e_2)=(1,1,0)$, là một cơ sở; $\dim\operatorname{Im}f=\operatorname{rank}A=2$ <span class="why">(mục 2.4: biến đổi dòng giữ nguyên quan hệ phụ thuộc tuyến tính giữa các cột)</span>.`,
          R`Mô tả bằng phương trình: $(1,2,1)$ và $(1,1,0)$ đều thỏa $y_2=y_1+y_3$, nên $\operatorname{Im}f=\{(y_1,y_2,y_3):\ y_2=y_1+y_3\}$ (mặt phẳng qua gốc). Kiểm tra $f(e_3)=(-1,0,1)$: $0=-1+1$ ✓; $f(e_4)=(1,3,2)$: $3=1+2$ ✓. Định lý số chiều: $2+2=4=\dim\mathbb R^4$ ✓.`) +
          A(R`$\operatorname{Ker}f$: cơ sở $\{(-1,2,1,0),\ (-2,1,0,1)\}$, $\dim=2$.<br>$\operatorname{Im}f$: cơ sở $\{(1,2,1),\ (1,1,0)\}$, $\dim=2$; $\operatorname{Im}f=\{y\in\mathbb R^3:\ y_2=y_1+y_3\}$.`) +
          N(R`⚠️ Bẫy: lấy cơ sở Im f từ <b>các dòng</b> của ma trận bậc thang ($(1,1,-1,1)$, $(0,-1,2,1)$ ở $\mathbb R^4$) là sai — Im f nằm trong $\mathbb R^3$. Phải lấy các <b>cột của ma trận gốc $A$</b> ứng với cột trụ.`),
        rubric: [[R`Ý 1: chọn cơ sở Ker f và bổ sung thành cơ sở của $V$`, 0.25], [R`Ý 1: chứng minh hệ ảnh sinh Im f`, 0.25], [R`Ý 1: chứng minh hệ ảnh độc lập tuyến tính, kết luận`, 0.5], [R`Ý 2: lập ma trận, khử Gauss, $\operatorname{rank}=2$`, 0.5], [R`Ý 2: cơ sở và số chiều của Ker f`, 0.5], [R`Ý 2: cơ sở và số chiều của Im f`, 0.5]] },

      /* ---------------- CÂU IV — CƠ SỞ, MA TRẬN BIỂU DIỄN, ÁNH XẠ XÁC ĐỊNH TỪ CƠ SỞ (CHƯƠNG 4) ---------------- */
      { n: 4, lbl: "IV", pts: 2.5, ch: 4, topic: "Cơ sở của ℝ₂[x]; ma trận của f(P) = xP′; ánh xạ g xác định từ ảnh của cơ sở", kb: ["2.1", "2.2", "1.2"],
        q: R`Trong $\mathbb R_2[x]$ (không gian các đa thức có bậc $\le2$) cho hệ vector
$$\mathcal B=(P_1=x,\ P_2=1+2x,\ P_3=1+x+x^2).$$
1. Chứng tỏ $\mathcal B$ là một cơ sở của $\mathbb R_2[x]$.<br>
2. Xác định $M_{\mathcal B}^{\mathcal B}(f)$, ma trận biểu diễn ánh xạ tuyến tính $f$ trong cơ sở $\mathcal B$, với
$$f:\mathbb R_2[x]\longrightarrow\mathbb R_2[x],\quad f(P)=xP'(x),$$
trong đó $P'(x)$ là đạo hàm của $P$ tại $x$.<br>
3. Xác định ánh xạ tuyến tính $g:\mathbb R_2[x]\to\mathbb R_3[x]$, biết rằng
$$g(P_1)=1+3x,\quad g(P_2)=1+6x+3x^2,\quad g(P_3)=1+8x+3x^2+2x^3.$$`,
        idea: R`<b>1.</b> $\dim\mathbb R_2[x]=3$ nên chỉ cần 3 vector độc lập tuyến tính: định thức ma trận tọa độ (theo cơ sở $1,x,x^2$) khác 0. <b>2.</b> Cột thứ $j$ của $M_{\mathcal B}^{\mathcal B}(f)$ là tọa độ của $f(P_j)$ trong $\mathcal B$ (mục 2.2). <b>3.</b> Ánh xạ tuyến tính được xác định duy nhất bởi ảnh của một cơ sở (mục 2.1): biểu diễn $1,x,x^2$ qua $P_1,P_2,P_3$ rồi dùng tính tuyến tính để có $g(a+bx+cx^2)$.`,
        sol: H(R`1) $\mathcal B$ là cơ sở`) + S(
          R`Tọa độ theo cơ sở chính tắc $(1,x,x^2)$: $P_1=(0,1,0)$, $P_2=(1,2,0)$, $P_3=(1,1,1)$. Ma trận cột tọa độ $T=\begin{pmatrix}0&1&1\\1&2&1\\0&0&1\end{pmatrix}$.`,
          R`Khai triển theo dòng 3: $\det T=1\cdot\begin{vmatrix}0&1\\1&2\end{vmatrix}=0\cdot2-1\cdot1=-1\neq0$ ⇒ $P_1,P_2,P_3$ độc lập tuyến tính.`,
          R`Ba vector độc lập tuyến tính trong không gian 3 chiều là một cơ sở <span class="why">(Chương 3, mục 2.4)</span>.`) +
          A(R`1) $\det T=-1\ne0$ ⇒ $\mathcal B$ là cơ sở của $\mathbb R_2[x]$.`) +
          H(R`2) Ma trận của $f(P)=xP'$ trong $\mathcal B$`) + S(
          R`$f$ tuyến tính vì $(P+Q)'=P'+Q'$, $(\lambda P)'=\lambda P'$ <span class="why">(mục 1.2: đạo hàm là ánh xạ tuyến tính)</span>; $\deg(xP')\le2$ nên $f$ đi vào $\mathbb R_2[x]$.`,
          R`$f(P_1)=x\cdot1=x=P_1$ ⇒ tọa độ $(1,0,0)$.`,
          R`$f(P_2)=x\cdot2=2x=2P_1$ ⇒ tọa độ $(2,0,0)$.`,
          R`$f(P_3)=x(1+2x)=x+2x^2$. Tìm $\alpha P_1+\beta P_2+\gamma P_3=\beta+\gamma+(\alpha+2\beta+\gamma)x+\gamma x^2=x+2x^2$: so hệ số $x^2$: $\gamma=2$; hệ số tự do: $\beta+\gamma=0\Rightarrow\beta=-2$; hệ số $x$: $\alpha-4+2=1\Rightarrow\alpha=3$.`,
          R`<b>Thử lại:</b> $3x-2(1+2x)+2(1+x+x^2)=3x-2-4x+2+2x+2x^2=x+2x^2$ ✓.`) +
          A(R`2) $M_{\mathcal B}^{\mathcal B}(f)=\begin{pmatrix}1&2&3\\0&0&-2\\0&0&2\end{pmatrix}$.`) +
          H(R`3) Xác định $g$`) + S(
          R`Theo mục 2.1, có <b>duy nhất</b> một ánh xạ tuyến tính $g$ nhận các giá trị đã cho trên cơ sở $\mathcal B$. Ta tìm công thức của $g(a+bx+cx^2)$.`,
          R`Biểu diễn cơ sở chính tắc qua $\mathcal B$: $x=P_1$; $\;1=P_2-2P_1$ (vì $1+2x-2x=1$); $\;x^2=P_3-1-x=P_3-(P_2-2P_1)-P_1=P_1-P_2+P_3$.`,
          R`Dùng tính tuyến tính: $g(1)=g(P_2)-2g(P_1)=1+6x+3x^2-2-6x=-1+3x^2$; $\;g(x)=g(P_1)=1+3x$.`,
          R`$g(x^2)=g(P_1)-g(P_2)+g(P_3)=(1+3x)-(1+6x+3x^2)+(1+8x+3x^2+2x^3)=1+5x+2x^3$.`,
          R`Do đó $g(a+bx+cx^2)=a(-1+3x^2)+b(1+3x)+c(1+5x+2x^3)=(-a+b+c)+(3b+5c)x+3ax^2+2cx^3$.`,
          R`<b>Thử lại:</b> $P_2$: $a=1,b=2,c=0$ ⇒ $1+6x+3x^2$ ✓; $P_3$: $a=b=c=1$ ⇒ $1+8x+3x^2+2x^3$ ✓; $P_1$: $b=1$ ⇒ $1+3x$ ✓.`) +
          A(R`3) $g(a+bx+cx^2)=(-a+b+c)+(3b+5c)\,x+3a\,x^2+2c\,x^3$; ma trận của $g$ trong hai cơ sở chính tắc $(1,x,x^2)$ và $(1,x,x^2,x^3)$: $\begin{pmatrix}-1&1&1\\0&3&5\\3&0&0\\0&0&2\end{pmatrix}$.`) +
          N(R`💡 Cách khác cho ý 3: ma trận của $g$ trong cặp cơ sở chính tắc bằng $G\,T^{-1}$, với $G$ là ma trận $4\times3$ có cột là tọa độ của $g(P_1),g(P_2),g(P_3)$ và $T$ là ma trận tọa độ ở ý 1.`),
        x: R`<b>Đạo hàm đa thức (lớp 11):</b> $(x^k)'=kx^{k-1}$, $(P+Q)'=P'+Q'$, $(\lambda P)'=\lambda P'$.`,
        rubric: [[R`Ý 1: ma trận tọa độ, $\det=-1\ne0$, kết luận cơ sở`, 0.5], [R`Ý 2: tính $f(P_1),f(P_2),f(P_3)$`, 0.25], [R`Ý 2: tọa độ của $f(P_3)$ trong $\mathcal B$ và ma trận đúng`, 0.75], [R`Ý 3: biểu diễn $1,x,x^2$ qua $\mathcal B$`, 0.5], [R`Ý 3: công thức $g(a+bx+cx^2)$ đúng, thử lại`, 0.5]] },

      /* ---------------- CÂU V — TỔNG HAI KHÔNG GIAN CON (CHƯƠNG 3) ---------------- */
      { n: 5, lbl: "V", pts: 1.5, ch: 3, topic: "Tổng hai không gian con của ℝₙ[x] cho bởi điều kiện P(1)=0, P(−1)=0", kb: ["1.2", "3.1", "3.2"],
        q: R`Trong $\mathbb R_n[x]$ (không gian các đa thức có bậc $\le n$) cho
$$U=\{P\in\mathbb R_n[x]:\ P(1)=0\},\qquad V=\{P\in\mathbb R_n[x]:\ P(-1)=0\}.$$
Chứng minh $\mathbb R_n[x]=U+V$.`,
        idea: R`Luôn có $U+V\subset\mathbb R_n[x]$. Chiều ngược lại: với mỗi $P$, tìm một đa thức $R\in V$ có <b>cùng giá trị với $P$ tại $1$</b>; khi đó $P-R\in U$ và $P=(P-R)+R$. Đa thức bậc nhất $R=\frac{P(1)}{2}(1+x)$ làm được việc đó. (Cách khác: công thức số chiều, mục 3.2.)`,
        sol: S(
          R`$U$, $V$ là không gian con của $\mathbb R_n[x]$: đa thức $0$ thuộc cả hai; nếu $P(1)=Q(1)=0$ thì $(P+Q)(1)=0$, $(\lambda P)(1)=0$ (tương tự cho $V$) <span class="why">(mục 1.2)</span>. Do đó $U+V$ là không gian con của $\mathbb R_n[x]$, nên $U+V\subset\mathbb R_n[x]$.`,
          R`Chiều ngược lại (giả sử $n\ge1$, xem lưu ý). Lấy $P\in\mathbb R_n[x]$ tùy ý, đặt $R(x)=\dfrac{P(1)}{2}(1+x)$ và $Q=P-R$. Vì $n\ge1$ nên $R\in\mathbb R_n[x]$, do đó $Q\in\mathbb R_n[x]$.`,
          R`$R(-1)=\dfrac{P(1)}{2}\cdot0=0$ ⇒ $R\in V$.`,
          R`$Q(1)=P(1)-\dfrac{P(1)}{2}\cdot2=0$ ⇒ $Q\in U$.`,
          R`Vậy $P=Q+R\in U+V$. Do $P$ tùy ý nên $\mathbb R_n[x]\subset U+V$, kết hợp bước 1: $\mathbb R_n[x]=U+V$. $\blacksquare$`) +
          A(R`Mọi $P\in\mathbb R_n[x]$ đều viết được $P=\underbrace{\Big(P-\tfrac{P(1)}{2}(1+x)\Big)}_{\in U}+\underbrace{\tfrac{P(1)}{2}(1+x)}_{\in V}$, nên $\mathbb R_n[x]=U+V$ (với $n\ge1$).`) +
          N(R`💡 <b>Cách 2 (công thức số chiều, mục 3.2).</b> Theo định lý Bézout (Chương 0, mục 3.5), $P(1)=0\iff(x-1)\mid P$, nên $U=\{(x-1)Q:\ Q\in\mathbb R_{n-1}[x]\}$, $\dim U=n$; tương tự $\dim V=n$. $U\cap V=\{(x^2-1)Q:\ Q\in\mathbb R_{n-2}[x]\}$ có số chiều $n-1$ (với $n=1$ thì $U\cap V=\{0\}$). Vậy $\dim(U+V)=n+n-(n-1)=n+1=\dim\mathbb R_n[x]$ ⇒ $U+V=\mathbb R_n[x]$. Chú ý tổng này <b>không trực tiếp</b> khi $n\ge2$ (vì $x^2-1\in U\cap V$).`) +
          N(R`⚠️ <b>Lưu ý về đề:</b> khẳng định cần $n\ge1$. Với $n=0$, $\mathbb R_0[x]$ là các hằng số, $U=V=\{0\}$ nên $U+V=\{0\}\neq\mathbb R_0[x]$. Bài làm nên ghi rõ “xét $n\ge1$” (đề ngầm hiểu như vậy).`),
        x: R`<b>Định lý Bézout (Chương 0):</b> $a$ là nghiệm của $P$ $\iff$ $P$ chia hết cho $x-a$.`,
        rubric: [[R`$U$, $V$ là không gian con, $U+V\subset\mathbb R_n[x]$`, 0.25], [R`Xây dựng phân tích $P=Q+R$ (hoặc dùng công thức số chiều)`, 0.5], [R`Kiểm tra $Q\in U$, $R\in V$`, 0.5], [R`Kết luận chặt chẽ (nêu điều kiện $n\ge1$)`, 0.25]] }
    ]
  });
})();
