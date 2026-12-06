/* =========================================================
   CHƯƠNG 2 — LỜI GIẢI CHI TIẾT BÀI TỰ LUẬN
   idea = hướng suy nghĩ; sol = lời giải từng bước (giải thích vì sao); kb = mục giáo trình; x = kiến thức ngoài giáo trình
   Mọi đáp số đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[2];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const W = (t) => `<div class="callout" style="border-color:#f87171">⚠️ ${t}</div>`;
  const XI = R`<b>Quy nạp toán học (lớp 11):</b> chứng minh $P(1)$ đúng; giả sử $P(k)$ đúng thì chứng minh $P(k+1)$ đúng. Với lũy thừa ma trận dùng $A^{k+1}=A^k\cdot A$.`;
  const XT = R`<b>Công thức cộng (lớp 11):</b> $\cos(a+b)=\cos a\cos b-\sin a\sin b$; $\sin(a+b)=\sin a\cos b+\cos a\sin b$.`;
  const XD = R`<b>Định thức (Chương V):</b> $\det(AB)=\det A\cdot\det B$; $\det(\alpha I_n)=\alpha^n$; $A$ khả nghịch ⇔ $\det A\neq0$. Quy tắc Cramer: nếu $\det A\neq0$ thì $x_i=\dfrac{\det A_i}{\det A}$ với $A_i$ là $A$ thay cột $i$ bằng cột vế phải. Định thức cấp 3 khai triển theo dòng 1 với dấu $+,-,+$. (Giáo trình ghi chú: một số bài về hệ phương trình dùng kiến thức chương Định thức.)`;
  const XH = R`<b>Giải hệ bậc nhất (lớp 9–10):</b> thế hoặc cộng đại số — chính là các biến đổi sơ cấp trên dòng.`;
  const XG = R`<b>Hằng đẳng thức (lớp 11):</b> $(1-q)(1+q+\cdots+q^{k-1})=1-q^k$ (tổng cấp số nhân). Đúng với ma trận $A$ thay cho $q$ vì các lũy thừa của cùng một ma trận giao hoán với nhau.`;
  const XN = R`<b>Nhị thức Newton (lớp 10):</b> $(X+Y)^n=\sum_k\binom nkX^{n-k}Y^k$, dùng được cho ma trận khi $XY=YX$.`;
  const XDV = R`<b>Đạo hàm (lớp 11–12):</b> $(x^k)'=kx^{k-1}$; $(e^{kx})'=ke^{kx}$, $(e^{kx})''=k^2e^{kx}$; $e^0=1$.`;
  const XP = R`<b>Đa thức (Chương 0):</b> đa thức khác 0 bậc $\le n$ có không quá $n$ nghiệm. Đa thức nội suy Lagrange: $P(x)=\sum_i y_i\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}$.`;

  const E = {
    e1: { kb: ["2.1", "2.2", "2.3", "2.5"], x: "",
      idea: R`Với mỗi phép tính: <b>kiểm tra cấp trước</b> (cộng cần cùng cấp; nhân cần số cột trái = số dòng phải), rồi tính từng phần tử theo quy tắc “dòng × cột”. Có một tích <b>không xác định</b> — đó là chủ ý của đề.`,
      sol: S(R`$2A-3B=\begin{pmatrix}4-3&6-6\\2-3&8-12\end{pmatrix}=\begin{pmatrix}1&0\\-1&-4\end{pmatrix}$ (mục 2.1, 2.2).`,
          R`$AB=\begin{pmatrix}2\cdot1+3\cdot1&2\cdot2+3\cdot4\\1\cdot1+4\cdot1&1\cdot2+4\cdot4\end{pmatrix}=\begin{pmatrix}5&16\\5&18\end{pmatrix}$.`,
          R`$CD$: $C$ cấp $4\times2$, $D$ cấp $4\times4$; số cột của $C$ là $2\neq4$ ⇒ <b>không xác định</b> (mục 2.3, Chú ý).`,
          R`$DC$: $(4\times4)(4\times2)\to4\times2$. Dòng 1 của $D$ $(2,1,3,6)$ × cột 1 của $C$ $(2,4,8,3)$: $4+4+24+18=50$; × cột 2 $(1,0,-1,2)$: $2+0-3+12=11$. Làm tương tự: $DC=\begin{pmatrix}50&11\\16&10\\3&-2\\36&4\end{pmatrix}$.`,
          R`$uv$: $(2\times1)(1\times2)\to2\times2$: $\begin{pmatrix}1\cdot2&1\cdot4\\3\cdot2&3\cdot4\end{pmatrix}=\begin{pmatrix}2&4\\6&12\end{pmatrix}$. $\ vu$: $(1\times2)(2\times1)\to1\times1$: $2+12=14$, tức $vu=(14)$.`,
          R`$Bu=\begin{pmatrix}1+6\\1+12\end{pmatrix}=\begin{pmatrix}7\\13\end{pmatrix}$. $\ CB$: $(4\times2)(2\times2)\to4\times2$: $CB=\begin{pmatrix}3&8\\4&8\\7&12\\5&14\end{pmatrix}$.`,
          R`$(AB)u=\begin{pmatrix}5+48\\5+54\end{pmatrix}=\begin{pmatrix}53\\59\end{pmatrix}$; $A(Bu)=\begin{pmatrix}2\cdot7+3\cdot13\\7+4\cdot13\end{pmatrix}=\begin{pmatrix}53\\59\end{pmatrix}$ — bằng nhau đúng như tính kết hợp (mục 2.3, i).`,
          R`$A+B=\begin{pmatrix}3&5\\2&8\end{pmatrix}$ ⇒ $\,{}^t(A+B)=\begin{pmatrix}3&2\\5&8\end{pmatrix}$ (mục 2.5). $\ {}^tC=\begin{pmatrix}2&4&8&3\\1&0&-1&2\end{pmatrix}$, $\,{}^tCD$: $(2\times4)(4\times4)\to2\times4$: $\,{}^tCD=\begin{pmatrix}23&9&17&26\\3&12&4&11\end{pmatrix}$.`) +
        A(R`$2A-3B=\begin{pmatrix}1&0\\-1&-4\end{pmatrix}$, $AB=\begin{pmatrix}5&16\\5&18\end{pmatrix}$, $CD$ không xác định, $DC=\begin{pmatrix}50&11\\16&10\\3&-2\\36&4\end{pmatrix}$, $uv=\begin{pmatrix}2&4\\6&12\end{pmatrix}$, $vu=(14)$, $Bu=\begin{pmatrix}7\\13\end{pmatrix}$, $CB=\begin{pmatrix}3&8\\4&8\\7&12\\5&14\end{pmatrix}$, $(AB)u=A(Bu)=\begin{pmatrix}53\\59\end{pmatrix}$, $\,{}^t(A+B)=\begin{pmatrix}3&2\\5&8\end{pmatrix}$, $\,{}^tCD=\begin{pmatrix}23&9&17&26\\3&12&4&11\end{pmatrix}$.`) },
    e2: { kb: ["2.3"], x: "",
      idea: R`Phép nhân ma trận khác phép nhân số ở chỗ: có ước của không, có “căn bậc hai của $I$” khác $\pm I$, không giản ước được. Thử các ma trận có nhiều số 0.`,
      sol: H(R`a)`) + S(R`$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}\neq O$; $A^2=\begin{pmatrix}0\cdot0+1\cdot0&0\cdot1+1\cdot0\\0&0\end{pmatrix}=O$.`) +
        H(R`b)`) + S(R`$A=\begin{pmatrix}0&1\\1&0\end{pmatrix}\neq I_2$ (đổi chỗ hai tọa độ); $A^2=\begin{pmatrix}0+1&0\\0&1+0\end{pmatrix}=I_2$. (Cũng được: $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.)`) +
        H(R`c)`) + S(R`Chọn $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ (không khả nghịch), $B=\begin{pmatrix}1&0\\0&1\end{pmatrix}$, $C=\begin{pmatrix}1&0\\0&2\end{pmatrix}$.`, R`$AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $AC=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ ⇒ $AB=AC$ nhưng $B\neq C$ (dòng 2 của $B,C$ bị $A$ “xóa”).`) +
        A(R`a) $\begin{pmatrix}0&1\\0&0\end{pmatrix}$; b) $\begin{pmatrix}0&1\\1&0\end{pmatrix}$; c) $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $B=I_2$, $C=\begin{pmatrix}1&0\\0&2\end{pmatrix}$.`) },
    e3: { kb: ["2.3"], x: "",
      idea: R`a) khai triển bằng phân phối, cẩn thận thứ tự. b), c) “với mọi $x$” ⇒ chọn $x$ đặc biệt là cột đơn vị $e_j$: $Ae_j$ = cột $j$ của $A$ (ví dụ c mục 2.3).`,
      sol: H(R`a) Sai`) + S(R`$(A+B)(A-B)=A^2-AB+BA-B^2$ (phân phối, mục 2.3). Bằng $A^2-B^2$ ⇔ $AB=BA$.`, R`Phản ví dụ: $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$: $AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $BA=\begin{pmatrix}0&0\\0&1\end{pmatrix}$ ⇒ $(A+B)(A-B)-(A^2-B^2)=BA-AB\neq O$.`) +
        H(R`b) Đúng`) + S(R`Chọn $x=e_j$ (cột có 1 ở dòng $j$, còn lại 0): $Ae_j$ = cột $j$ của $A$.`, R`Giả thiết $Ae_j=0$ với mọi $j=1,\dots,n$ ⇒ mọi cột của $A$ bằng 0 ⇒ $A=O$.`) +
        H(R`c) Đúng`) + S(R`$Ax=Bx$ ⇔ $(A-B)x=0$ với mọi $x$ (phân phối).`, R`Áp dụng b) cho ma trận $A-B$: $A-B=O$ ⇒ $A=B$.`) +
        A(R`a) Sai; b) Đúng; c) Đúng.`) },
    e4: { kb: ["2.3", "2.4"], x: "",
      idea: R`Lập luận sai ở bước “$A(A-B)=O$, $A\neq O$ ⇒ $A-B=O$”: với số thực thì đúng (không có ước của 0), với ma trận thì sai. Cần một $A\neq O$ <b>không khả nghịch</b>.`,
      sol: S(R`Phản ví dụ: $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}\neq O$, $B=I_2$. Khi đó $A^2=A$ và $AB=A$ ⇒ $A^2=AB$, nhưng $A\neq B$. Vậy mệnh đề sai.`,
          R`Các bước “$A^2=AB\Rightarrow A^2-AB=O\Rightarrow A(A-B)=O$” đều đúng (phân phối).`,
          R`Bước sai: “$A\neq O$ ⇒ $A-B=O$”. Từ $XY=O$ với $X\neq O$ <b>không</b> suy ra $Y=O$ (ví dụ trên: $A(A-B)=\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\0&-1\end{pmatrix}=O$).`,
          R`Bước đó chỉ đúng khi $A$ <b>khả nghịch</b>: nhân trái với $A^{-1}$ được $A-B=O$ (mục 2.4).`) + A(R`Mệnh đề sai (phản ví dụ trên); chỗ sai: dùng “luật giản ước” $A\neq O$ ⇒ $A-B=O$, chỉ đúng khi $A$ khả nghịch.`) },
    e5: { kb: ["2.3", "2.6"], x: XI,
      idea: R`Tính trực tiếp vài lũy thừa. Với $AB$, nhận ra $AB=-\begin{pmatrix}1&1\\0&1\end{pmatrix}$ có lũy thừa dạng $\begin{pmatrix}1&n\\0&1\end{pmatrix}$ — không bao giờ quay về $I$. Lý do sâu xa: $AB\neq BA$.`,
      sol: S(R`$A^2=\begin{pmatrix}0\cdot0+1\cdot(-1)&0\\0&(-1)\cdot1\end{pmatrix}=-I$ ⇒ $A^4=(-I)(-I)=I$.`,
          R`$B^2=\begin{pmatrix}0\cdot0+1\cdot(-1)&0\cdot1+1\cdot(-1)\\(-1)\cdot0+(-1)(-1)&(-1)\cdot1+(-1)(-1)\end{pmatrix}=\begin{pmatrix}-1&-1\\1&0\end{pmatrix}$; $B^3=B^2B=\begin{pmatrix}0+1&-1+1\\0&1\end{pmatrix}=I$.`,
          R`$AB=\begin{pmatrix}0\cdot0+1\cdot(-1)&0\cdot1+1\cdot(-1)\\-1\cdot0+0&-1\cdot1+0\end{pmatrix}=\begin{pmatrix}-1&-1\\0&-1\end{pmatrix}=-N_1$, $N_1=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.`,
          R`Quy nạp (dạng bài 4): $N_1^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ ⇒ $(AB)^{12}=(-1)^{12}N_1^{12}=\begin{pmatrix}1&12\\0&1\end{pmatrix}\neq I$.`,
          R`Giải thích: $A^{12}=(A^4)^3=I$, $B^{12}=(B^3)^4=I$, nên nếu $(AB)^{12}=A^{12}B^{12}$ thì phải bằng $I$. Nhưng $(AB)^{12}=ABAB\cdots AB$ chỉ gom được thành $A^{12}B^{12}$ khi $AB=BA$; ở đây $BA=\begin{pmatrix}-1&0\\1&-1\end{pmatrix}\neq AB$.`) +
        A(R`$A^4=I$, $B^3=I$, $(AB)^{12}=\begin{pmatrix}1&12\\0&1\end{pmatrix}\neq I$ vì phép nhân ma trận không giao hoán ($AB\neq BA$).`) },
    e6: { kb: ["2.3"], x: "",
      idea: R`Điều kiện “với mọi $B$” rất mạnh: chỉ cần thử với các ma trận đơn giản nhất $E_{ij}$ (một số 1 ở vị trí $(i,j)$). $AE_{ij}$ “chép” cột $i$ của $A$ sang cột $j$; $E_{ij}A$ “chép” dòng $j$ của $A$ sang dòng $i$.`,
      sol: S(R`Gọi $E_{ij}$ là ma trận có phần tử $(i,j)$ bằng 1, còn lại 0. Theo quy tắc dòng × cột (mục 2.3): $AE_{ij}$ có cột $j$ là cột $i$ của $A$, các cột khác bằng 0; $E_{ij}A$ có dòng $i$ là dòng $j$ của $A$, các dòng khác bằng 0.`,
          R`Giả sử $AE_{ij}=E_{ij}A$. So sánh cột $j$: phần tử $(k,j)$ của vế trái là $a_{ki}$, của vế phải là $0$ nếu $k\neq i$ và $a_{jj}$ nếu $k=i$.`,
          R`Suy ra $a_{ki}=0$ với mọi $k\neq i$ (các phần tử ngoài đường chéo bằng 0) và $a_{ii}=a_{jj}$ (các phần tử chéo bằng nhau). Do $i,j$ tùy ý ⇒ $A=\lambda I_n$.`,
          R`Ngược lại, $(\lambda I)B=\lambda B=B(\lambda I)$ với mọi $B$.`) + A(R`$A=\lambda I_n$, $\lambda\in K$ (các “ma trận vô hướng”).`) },
    e7: { kb: ["2.3", "2.4"], x: XD,
      idea: R`Phản chứng: nếu $A^2=-I$ thì lấy định thức hai vế — vế trái là bình phương một số thực (không âm), vế phải là $(-1)^n=-1$.`,
      sol: S(R`Giả sử $A^2+I=O$, tức $A^2=-I_n$.`,
          R`Lấy định thức: $\det(A^2)=(\det A)^2\ge0$ vì $\det A$ là số <b>thực</b> ($A$ là ma trận thực).`,
          R`$\det(-I_n)=(-1)^n=-1$ vì $n$ lẻ.`,
          R`$(\det A)^2=-1$ vô lý. Vậy $A^2+I\neq O$.`,
          R`Nhận xét: với $n$ chẵn có thể xảy ra, ví dụ $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ có $A^2=-I$ (Bài 5).`) + A(R`$A^2+I\neq O$ khi $n$ lẻ (vì $(\det A)^2\ge0>-1=\det(-I_n)$).`) },
    e8: { kb: ["2.3"], x: "",
      idea: R`Nhận xét trang 32: cột $k$ của $AB$ = $A\cdot$(cột $k$ của $B$). Cột của $B$ ra sao thì cột tương ứng của $AB$ “theo” như vậy.`,
      sol: S(R`Viết $B=(b_1\ b_2\ \cdots\ b_n)$ theo cột. Theo nhận xét mục 2.7 (trang 32): $AB=(Ab_1\ Ab_2\ \cdots\ Ab_n)$.`,
          R`a) Nếu $b_k=0$ thì cột $k$ của $AB$ là $Ab_k=A\cdot0=0$.`,
          R`b) Nếu $b_k=b_l$ thì $Ab_k=Ab_l$: cột $k$ và cột $l$ của $AB$ bằng nhau.`) + A(R`Đúng cả hai, vì cột thứ $k$ của $AB$ bằng $A$ nhân cột thứ $k$ của $B$.`) },
    e9: { kb: ["1.2", "2.3"], x: "",
      idea: R`Chỉ cần chứng minh các phần tử dưới đường chéo của tích bằng 0: với $i>k$, mỗi số hạng $a_{ij}b_{jk}$ đều có một thừa số bằng 0.`,
      sol: S(R`$A,B$ tam giác trên cấp $n$: $a_{ij}=0$ khi $i>j$, $b_{jk}=0$ khi $j>k$ (mục 1.2).`,
          R`$C=AB$, $c_{ik}=\sum_{j=1}^na_{ij}b_{jk}$. Xét $i>k$.`,
          R`Nếu $j \lt i$ thì $a_{ij}=0$. Nếu $j\ge i$ thì $j\ge i>k$ nên $b_{jk}=0$. Vậy mọi số hạng bằng 0 ⇒ $c_{ik}=0$.`,
          R`Do đó $AB$ tam giác trên. Bằng quy nạp, tích của nhiều ma trận tam giác trên cũng tam giác trên. (Thêm: $c_{ii}=a_{ii}b_{ii}$.)`) + A(R`$c_{ik}=0$ với mọi $i>k$ ⇒ $AB$ là ma trận tam giác trên.`) },
    e10: { kb: ["2.6"], x: XI + "<br>" + XT,
      idea: R`Tính $A^2,A^3$ để đoán công thức, sau đó quy nạp $A^{k+1}=A^kA$. Ma trận thứ ba tách $\lambda I+N$ với $N^2=O$; ma trận thứ tư có $E^2=2E$.`,
      sol: H(R`a) $\operatorname{diag}(\lambda_1,\lambda_2)$`) + S(R`$\begin{pmatrix}\lambda_1^k&0\\0&\lambda_2^k\end{pmatrix}\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}=\begin{pmatrix}\lambda_1^{k+1}&0\\0&\lambda_2^{k+1}\end{pmatrix}$ ⇒ quy nạp.`) + A(R`$A^n=\begin{pmatrix}\lambda_1^n&0\\0&\lambda_2^n\end{pmatrix}$.`) +
        H(R`b) Ma trận quay`) + S(R`Giả sử $A^k=\begin{pmatrix}\cos k\theta&-\sin k\theta\\\sin k\theta&\cos k\theta\end{pmatrix}$. Nhân với $A$: phần tử $(1,1)$: $\cos k\theta\cos\theta-\sin k\theta\sin\theta=\cos(k+1)\theta$; phần tử $(2,1)$: $\sin k\theta\cos\theta+\cos k\theta\sin\theta=\sin(k+1)\theta$; tương tự hai phần tử còn lại.`) + A(R`$A^n=\begin{pmatrix}\cos n\theta&-\sin n\theta\\\sin n\theta&\cos n\theta\end{pmatrix}$.`) +
        H(R`c) $\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$`) + S(R`$A^2=\begin{pmatrix}\lambda^2&2\lambda\\0&\lambda^2\end{pmatrix}$, $A^3=\begin{pmatrix}\lambda^3&3\lambda^2\\0&\lambda^3\end{pmatrix}$.`, R`Quy nạp: $\begin{pmatrix}\lambda^k&k\lambda^{k-1}\\0&\lambda^k\end{pmatrix}\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}=\begin{pmatrix}\lambda^{k+1}&\lambda^k+k\lambda^k\\0&\lambda^{k+1}\end{pmatrix}$.`) + A(R`$A^n=\begin{pmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{pmatrix}$.`) +
        H(R`d) $\begin{pmatrix}1&1\\1&1\end{pmatrix}$`) + S(R`$E^2=\begin{pmatrix}2&2\\2&2\end{pmatrix}=2E$. Quy nạp: $E^k=2^{k-1}E$ ⇒ $E^{k+1}=2^{k-1}E^2=2^kE$.`) + A(R`$A^n=2^{n-1}\begin{pmatrix}1&1\\1&1\end{pmatrix}$ ($n\ge1$).`) },
    e11: { kb: ["2.3", "2.4", "2.6"], x: XT,
      idea: R`Nhân hai ma trận quay và dùng công thức cộng; khi đó $A(\theta)A(-\theta)=A(0)=I$ cho ngay ma trận ngược.`,
      sol: S(R`$A(\theta)A(\varphi)=\begin{pmatrix}\cos\theta\cos\varphi-\sin\theta\sin\varphi&-\cos\theta\sin\varphi-\sin\theta\cos\varphi\\\sin\theta\cos\varphi+\cos\theta\sin\varphi&-\sin\theta\sin\varphi+\cos\theta\cos\varphi\end{pmatrix}$.`,
          R`Theo công thức cộng: $=\begin{pmatrix}\cos(\theta+\varphi)&-\sin(\theta+\varphi)\\\sin(\theta+\varphi)&\cos(\theta+\varphi)\end{pmatrix}=A(\theta+\varphi)$.`,
          R`Lấy $\varphi=-\theta$: $A(\theta)A(-\theta)=A(0)=I$; tương tự $A(-\theta)A(\theta)=I$ ⇒ $A(\theta)^{-1}=A(-\theta)$ (mục 2.4).`) + A(R`$A(\theta)^{-1}=A(-\theta)=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}={}^tA(\theta)$.`) },
    e12: { kb: ["2.4"], x: "",
      idea: R`Tổng hai ma trận khả nghịch có thể bằng $O$: lấy $B=-A$.`,
      sol: S(R`$A=I_2$ khả nghịch ($I\cdot I=I$); $B=-I_2$ khả nghịch ($(-I)(-I)=I$).`, R`$A+B=O$ không khả nghịch (vì $OX=O\neq I$ với mọi $X$).`, R`Ví dụ khác: $A=I_2$, $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ($B^2=I$): $A+B=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ có hạng 1.`) + A(R`$A=I$, $B=-I$: $A+B=O$ không khả nghịch.`) },
    e13: { kb: ["2.7"], x: "",
      idea: R`Mỗi biến đổi sơ cấp $d$ có phép ngược $d'$ cùng loại ($d'(d(M))=M$). Theo Mệnh đề mục 2.7, áp dụng $d'$ lên $E=d(I)$ là nhân trái với $d'(I)$, nên $d'(I)\cdot E=I$.`,
      sol: S(R`Phép ngược: $D_i\leftrightarrow D_j$ ↦ chính nó; $\alpha D_i$ ($\alpha\neq0$) ↦ $\frac1\alpha D_i$; $D_i+\alpha D_j$ ↦ $D_i-\alpha D_j$.`,
          R`Với $E=d(I)$: $d'(I)E=d'(E)=d'(d(I))=I$; tương tự $E\,d'(I)=d(d'(I))=I$ ⇒ $E^{-1}=d'(I)$.`,
          R`Viết cụ thể (cấp $n$): $E(D_i\leftrightarrow D_j)^{-1}=E(D_i\leftrightarrow D_j)$; $\ E(\alpha D_i)=\operatorname{diag}(1,\dots,\alpha,\dots,1)$ có nghịch đảo $\operatorname{diag}(1,\dots,\frac1\alpha,\dots,1)$; $\ E(D_i+\alpha D_j)=I+\alpha E_{ij}$ có nghịch đảo $I-\alpha E_{ij}$ (vì $E_{ij}^2=O$ khi $i\neq j$).`,
          R`Ma trận sơ cấp theo cột cũng là các ma trận trên (vì $c(I)$ cũng là $d(I)$ của một phép dòng), nên kết quả như nhau.`) + A(R`Mọi ma trận sơ cấp khả nghịch; ma trận ngược là ma trận sơ cấp của phép biến đổi ngược: $(I+\alpha E_{ij})^{-1}=I-\alpha E_{ij}$, $\operatorname{diag}(\dots,\alpha,\dots)^{-1}=\operatorname{diag}(\dots,\frac1\alpha,\dots)$, ma trận đổi dòng là nghịch đảo của chính nó.`) },
    e14: { kb: ["2.4"], x: "",
      idea: R`“Bóc” lần lượt $P$ và $R$ ra khỏi tích bằng cách nhân với nghịch đảo đúng phía.`,
      sol: S(R`Nhân trái $PQR=I$ với $P^{-1}$: $QR=P^{-1}$.`, R`Nhân phải với $P$: $QRP=P^{-1}P=I$ ⇒ $Q(RP)=I$.`, R`Kiểm tra phía bên kia: từ $QR=P^{-1}$ có $RP=Q^{-1}\cdots$ — cụ thể $(RP)Q=R(PQ)=R\cdot R^{-1}=I$ vì $PQR=I$ ⇒ $PQ=R^{-1}$.`) + A(R`$Q^{-1}=RP$.`) },
    e15: { kb: ["2.4", "2.7"], x: "",
      idea: R`Đổi dòng = nhân <b>trái</b> với ma trận sơ cấp $E$ ($E^{-1}=E$); đổi cột = nhân <b>phải</b>. Nghịch đảo của tích thì đảo thứ tự, nên đổi dòng của $A$ ↔ đổi cột của $A^{-1}$.`,
      sol: S(R`Gọi $E$ là ma trận sơ cấp của phép đổi chỗ $i$ và $j$ ($E=E^{-1}$, Bài 13).`,
          R`<b>Đổi dòng:</b> $B=EA$ ⇒ $B^{-1}=A^{-1}E^{-1}=A^{-1}E$. Nhân phải với $E$ = đổi chỗ <b>cột</b> $i$ và $j$. Vậy $B^{-1}$ là $A^{-1}$ đổi chỗ cột $i$, cột $j$.`,
          R`<b>Đổi cột:</b> $B=AE$ ⇒ $B^{-1}=EA^{-1}$: $B^{-1}$ là $A^{-1}$ đổi chỗ <b>dòng</b> $i$, dòng $j$.`) + A(R`Đổi dòng $i,j$ của $A$ ⇒ $B^{-1}$ = $A^{-1}$ đổi cột $i,j$; đổi cột $i,j$ của $A$ ⇒ $B^{-1}$ = $A^{-1}$ đổi dòng $i,j$.`) },
    e16: { kb: ["2.4"], x: XG,
      idea: R`Bắt chước hằng đẳng thức $1-q^k=(1-q)(1+q+\cdots+q^{k-1})$; chỉ cần kiểm tra cả hai phía bằng $I$.`,
      sol: S(R`Đặt $S=I+A+\cdots+A^{k-1}$. $(I-A)S=(I+A+\cdots+A^{k-1})-(A+A^2+\cdots+A^k)=I-A^k$ (các số hạng giữa triệt tiêu).`,
          R`$A^k=O$ ⇒ $(I-A)S=I$. Tương tự $S(I-A)=I-A^k=I$.`,
          R`Theo định nghĩa mục 2.4: $I-A$ khả nghịch, $(I-A)^{-1}=S$.`) + A(R`$(I-A)^{-1}=I+A+\cdots+A^{k-1}$.`) },
    e17: { kb: ["2.3", "2.4"], x: "",
      idea: R`Tính $A^2$ bằng quy tắc dòng × cột rồi so sánh với $A+I$. Từ hệ thức bậc hai, đưa về dạng $A\cdot X=I$.`,
      sol: W(R`<b>Lưu ý về giáo trình:</b> với $A$ đã cho, $A^2=A+2I$ chứ <b>không</b> phải $A+I$ (phần tử chéo của $A^2$ là $0\cdot0+1\cdot1+1\cdot1=2$, trong khi phần tử chéo của $A+I$ là $1$). Đề được giữ nguyên; dưới đây chứng minh hệ thức đúng và suy ra $A^{-1}$ (đã kiểm tra bằng SymPy).`) +
        S(R`Dòng 1 của $A$ là $(0,1,1)$: nhân với cột 1 $(0,1,1)$: $0+1+1=2$; với cột 2 $(1,0,1)$: $0+0+1=1$; với cột 3 $(1,1,0)$: $1$. Các dòng khác tương tự (do tính đối xứng) ⇒ $A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.`,
          R`$A+2I=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=A^2$. (Còn $A+I=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}\neq A^2$.)`,
          R`$A^2-A=2I$ ⇔ $A(A-I)=2I$ ⇔ $A\cdot\frac12(A-I)=I$; và $\frac12(A-I)A=\frac12(A^2-A)=I$.`,
          R`Theo định nghĩa (mục 2.4): $A^{-1}=\frac12(A-I)$. Thử: $A\cdot\frac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$, dòng 1 × cột 1: $\frac12(0+1+1)=1$ ✔.`) +
        A(R`$A^2=A+2I$ (giáo trình in $A+I$); $A^{-1}=\frac12(A-I)=\frac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$.`) },
    e18: { kb: ["2.3", "2.4"], x: "",
      idea: R`a) Tính thẳng (định lý Cayley–Hamilton cho cấp 2). b) Chuyển vế để có $A\cdot(\dots)=(ad-bc)I$, rồi chia cho $ad-bc$.`,
      sol: H(R`a)`) + S(R`$A^2=\begin{pmatrix}a^2+bc&ab+bd\\ca+dc&cb+d^2\end{pmatrix}$; $(a+d)A=\begin{pmatrix}a^2+ad&ab+bd\\ac+cd&ad+d^2\end{pmatrix}$.`,
          R`$A^2-(a+d)A=\begin{pmatrix}bc-ad&0\\0&bc-ad\end{pmatrix}=-(ad-bc)I$ ⇒ $A^2-(a+d)A+(ad-bc)I=O$.`) +
        H(R`b)`) + S(R`Từ a): $A\big((a+d)I-A\big)=(ad-bc)I$, và $\big((a+d)I-A\big)A$ cũng vậy.`,
          R`Nếu $ad-bc\neq0$: $X=\frac1{ad-bc}\big((a+d)I-A\big)$ thỏa $AX=XA=I$.`,
          R`$(a+d)I-A=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`) + A(R`$A^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ khi $ad-bc\neq0$.`) },
    e19: { kb: ["2.3", "2.6"], x: "",
      idea: R`Thay $A^2=I$ vào hệ thức Bài 18: $(a+d)A=(1+ad-bc)I$. Hoặc $a+d\neq0$ (khi đó $A$ là bội của $I$), hoặc $a+d=0$.`,
      sol: S(R`Bài 18: $A^2-(a+d)A+(ad-bc)I=O$. Với $A^2=I$: $(a+d)A=(1+ad-bc)I$.`,
          R`<b>TH1: $a+d\neq0$.</b> Khi đó $A=kI$ với $k=\frac{1+ad-bc}{a+d}$; $A^2=k^2I=I$ ⇒ $k=\pm1$ ⇒ $A=\pm I$.`,
          R`<b>TH2: $a+d=0$</b>, tức $d=-a$. Khi đó $(1+ad-bc)I=O$ ⇒ $ad-bc=-1$ ⇒ $-a^2-bc=-1$ ⇒ $a^2+bc=1$.`,
          R`Ngược lại, $A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$ với $a^2+bc=1$ thỏa: $A^2=\begin{pmatrix}a^2+bc&ab-ab\\ca-ac&cb+a^2\end{pmatrix}=I$ ✔.`) + A(R`$A=\pm I$, hoặc $A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$ với $a^2+bc=1$ (ví dụ $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$).`) },
    e20: { kb: ["2.7", "2.9"], x: "",
      idea: R`Có sẵn trụ $a_{11}=1$: khử phần tử dưới trụ, chia dòng 2 cho trụ mới $d-bc\neq0$, rồi khử ngược lên (Gauss–Jordan).`,
      sol: S(R`$D_2-cD_1$: dòng 2 thành $(c-c\cdot1,\ d-cb)=(0,\ d-bc)$ ⇒ $\begin{pmatrix}1&b\\0&d-bc\end{pmatrix}$.`,
          R`Vì $d-bc\neq0$: $\frac1{d-bc}D_2$ ⇒ $\begin{pmatrix}1&b\\0&1\end{pmatrix}$ (biến đổi 2 cần hệ số khác 0 — chính là giả thiết).`,
          R`$D_1-bD_2$ ⇒ $\begin{pmatrix}1&0\\0&1\end{pmatrix}=I$.`) + A(R`$A\xrightarrow{D_2-cD_1}\xrightarrow{\frac1{d-bc}D_2}\xrightarrow{D_1-bD_2}I$.`) },
    e21: { kb: ["2.7", "3.7"], x: "",
      idea: R`Đưa từng ma trận về $I$ như Bài 20. Mọi phép biến đổi sơ cấp đều đảo ngược được, nên $A\to B$ có thể đi $A\to I\to B$ (đường $I\to B$ là đường $B\to I$ đi ngược). Tìm trực tiếp: $B=EA$ với $E=BA^{-1}$.`,
      sol: H(R`Đưa về $I$`) + S(R`$A$: $D_2-2D_1$ ⇒ $\begin{pmatrix}1&2\\0&-1\end{pmatrix}$; $-D_2$ ⇒ $\begin{pmatrix}1&2\\0&1\end{pmatrix}$; $D_1-2D_2$ ⇒ $I$.`,
          R`$B$: $D_2-3D_1$ ⇒ $\begin{pmatrix}1&2\\0&-2\end{pmatrix}$; $-\frac12D_2$ ⇒ $\begin{pmatrix}1&2\\0&1\end{pmatrix}$; $D_1-2D_2$ ⇒ $I$.`,
          R`$C$: $D_2-3D_1$ ⇒ $\begin{pmatrix}1&4\\0&-5\end{pmatrix}$; $-\frac15D_2$ ⇒ $\begin{pmatrix}1&4\\0&1\end{pmatrix}$; $D_1-4D_2$ ⇒ $I$.`) +
        H(R`$A\to B$`) + S(R`$BA^{-1}=\begin{pmatrix}1&0\\-1&2\end{pmatrix}$: dòng 1 giữ nguyên, dòng 2 mới $=-D_1+2D_2$.`, R`Thực hiện: $2D_2$: $\begin{pmatrix}1&2\\4&6\end{pmatrix}$; $D_2-D_1$: $\begin{pmatrix}1&2\\3&4\end{pmatrix}=B$ ✔.`) +
        H(R`$B\to C$`) + S(R`Đi qua $I$: $B\xrightarrow{D_2-3D_1,\ -\frac12D_2,\ D_1-2D_2}I\xrightarrow{D_2+3D_1,\ -5D_2,\ D_1+4D_2}$… thứ tự ngược của đường $C\to I$: từ $I$ làm $D_1+4D_2$ ⇒ $\begin{pmatrix}1&4\\0&1\end{pmatrix}$; $-5D_2$ ⇒ $\begin{pmatrix}1&4\\0&-5\end{pmatrix}$; $D_2+3D_1$ ⇒ $\begin{pmatrix}1&4\\3&7\end{pmatrix}=C$ ✔.`) +
        H(R`$A\to C$`) + S(R`$CA^{-1}=\begin{pmatrix}5&-2\\5&-1\end{pmatrix}$. Một dãy trực tiếp: $-D_2$: $\begin{pmatrix}1&2\\-2&-3\end{pmatrix}$; $D_2+5D_1$: $\begin{pmatrix}1&2\\3&7\end{pmatrix}$; $-5D_1$: $\begin{pmatrix}-5&-10\\3&7\end{pmatrix}$; $D_1+2D_2$: $\begin{pmatrix}1&4\\3&7\end{pmatrix}=C$ ✔.`) +
        A(R`$A\to B$: $2D_2$, $D_2-D_1$. $\ B\to C$: $D_2-3D_1$, $-\frac12D_2$, $D_1-2D_2$, $D_1+4D_2$, $-5D_2$, $D_2+3D_1$. $\ A\to C$: $-D_2$, $D_2+5D_1$, $-5D_1$, $D_1+2D_2$. (Đáp án không duy nhất.)`) },
    e22: { kb: ["2.8", "2.9"], x: XD,
      idea: R`Mỗi ma trận: chọn trụ là $\pm1$ (đổi dòng nếu cần), khử cột theo thuật toán Gauss, đếm dòng khác 0. Ma trận có $\lambda$: đổi thứ tự cột để $\lambda$ dồn về cuối. Ma trận tổng quát: hiệu hai dòng liên tiếp là hằng.`,
      sol: H(R`Ma trận 1`) + S(R`$D_2+D_1=(0,0,2)$; $D_3+D_1=(0,2,0)$. Đổi $D_2\leftrightarrow D_3$: $\begin{pmatrix}-1&1&1\\0&2&0\\0&0&2\end{pmatrix}$ ⇒ 3 dòng khác 0.`) + A(R`rank $=3$.`) +
        H(R`Ma trận 2`) + S(R`$D_1\leftrightarrow D_2$: trụ $1$ ở $(1,-1,2,3,-1)$. $D_3-2D_1=(0,2,-6,-6,3)$.`, R`Trụ $2$ ở dòng 2 $(0,2,-4,1,1)$: $D_3-D_2=(0,0,-2,-7,2)$; $D_4-\frac32D_2=(0,0,11,-\frac72,-\frac32)$.`, R`$D_4+\frac{11}2D_3=(0,0,0,-42,\frac{19}2)$ ⇒ 4 trụ.`) + A(R`rank $=4$.`) +
        H(R`Ma trận 3`) + S(R`$D_2+D_1=(0,0,0,1,4)$. Đổi $D_2\leftrightarrow D_3$: $\begin{pmatrix}1&-2&3&-1&5\\0&0&1&-1&1\\0&0&0&1&4\end{pmatrix}$ — bậc thang, trụ ở cột 1, 3, 4.`) + A(R`rank $=3$.`) +
        H(R`Ma trận 4 (có $\lambda$)`) + S(R`Đổi thứ tự cột thành (1, 4, 3, 2) (đổi cột không đổi hạng — Định lý 2.10): $\begin{pmatrix}1&2&-1&\lambda\\2&5&\lambda&-1\\1&1&-6&10\end{pmatrix}$.`, R`$D_2-2D_1=(0,1,\lambda+2,-1-2\lambda)$; $D_3-D_1=(0,-1,-5,10-\lambda)$; $D_3+D_2=(0,0,\lambda-3,9-3\lambda)=(\lambda-3)(0,0,1,-3)$.`, R`$\lambda\neq3$: 3 dòng khác 0; $\lambda=3$: dòng 3 bằng 0. (Kiểm tra bằng định thức: các định thức con cấp 3 là $(\lambda-3)(\lambda+5)$, $3(\lambda-3)$, $3-\lambda$, $(\lambda-3)(\lambda+13)$ — cùng triệt tiêu chỉ khi $\lambda=3$.)`) + A(R`$\lambda=3$: rank $=2$; $\lambda\neq3$: rank $=3$.`) +
        H(R`Ma trận 5 (cấp $m\times n$)`) + S(R`Dòng $i$ là $(in+1,\ in+2,\ \dots,\ in+n)$. $D_i-D_1=((i-1)n,\dots,(i-1)n)=(i-1)n(1,1,\dots,1)$ với $i\ge2$.`, R`Sau đó $D_i-(i-1)D_2'$ (với $D_2'=n(1,\dots,1)$) cho dòng 0 với mọi $i\ge3$.`, R`Còn 2 dòng $(n+1,\dots,2n)$ và $n(1,\dots,1)$ không tỉ lệ (khi $n\ge2$) ⇒ hạng 2.`) + A(R`rank $=2$ (với $m\ge2$, $n\ge2$; nếu $m=1$ hoặc $n=1$ thì hạng 1).`) },
    e23: { kb: ["3.3", "3.4"], x: "",
      idea: R`Đây là thuật toán Gauss cho hệ $2\times2$: cần một trụ khác 0 ở cột 1 (đổi phương trình nếu cần), khử $x_1$ ở phương trình 2; hệ số còn lại của $x_2$ chính là $\frac{a_{11}a_{22}-a_{12}a_{21}}{a_{11}}\neq0$.`,
      sol: S(R`$a_{11},a_{21}$ không đồng thời bằng 0 (nếu không thì $a_{11}a_{22}-a_{12}a_{21}=0$). Nếu $a_{11}=0$ thì đổi chỗ hai phương trình (biến đổi 1, mục 3.3) — biểu thức $a_{11}a_{22}-a_{12}a_{21}$ chỉ đổi dấu, vẫn khác 0. Vậy giả sử $a_{11}\neq0$.`,
          R`$D_2-\frac{a_{21}}{a_{11}}D_1$: phương trình 2 thành $\left(a_{22}-\frac{a_{21}a_{12}}{a_{11}}\right)x_2=b_2-\frac{a_{21}}{a_{11}}b_1$.`,
          R`Đặt $c_{11}=a_{11}\neq0$, $c_{12}=a_{12}$, $d_1=b_1$, $c_{22}=\frac{a_{11}a_{22}-a_{12}a_{21}}{a_{11}}\neq0$, $d_2=b_2-\frac{a_{21}}{a_{11}}b_1$.`,
          R`Theo Mệnh đề 3.3 hai hệ tương đương.`) + A(R`Hệ tương đương với $c_{11}x_1+c_{12}x_2=d_1$, $c_{22}x_2=d_2$ với $c_{11}=a_{11}\neq0$, $c_{22}=\frac{a_{11}a_{22}-a_{12}a_{21}}{a_{11}}\neq0$ (sau khi đổi dòng nếu cần).`) },
    e24: { kb: ["3.2", "3.5", "3.6"], x: XH,
      idea: R`Lập ma trận mở rộng, khử Gauss, thế ngược. b) và c) có nhiều ẩn hơn phương trình nên có biến tự do.`,
      sol: H(R`a)`) + S(R`$\left(\begin{array}{rrr|r}-1&1&1&8\\1&-1&1&4\\1&1&-1&0\end{array}\right)\xrightarrow{D_2+D_1,\ D_3+D_1}\left(\begin{array}{rrr|r}-1&1&1&8\\0&0&2&12\\0&2&0&8\end{array}\right)\xrightarrow{D_2\leftrightarrow D_3}$ bậc thang.`, R`$x_3=6$, $x_2=4$, $x_1=x_2+x_3-8=2$.`) + A(R`$(2,4,6)$.`) +
        H(R`b)`) + S(R`$\left(\begin{array}{rrrr|r}1&2&1&-1&4\\0&3&-1&1&3\\3&-1&0&2&7\end{array}\right)\xrightarrow{D_3-3D_1}(0,-7,-3,5\mid-5)\xrightarrow{3D_3+7D_2}(0,0,-16,22\mid6)$.`, R`Hạng $3 \lt 4$ ẩn ⇒ 1 biến tự do; trụ ở cột 1,2,3 nên chọn $x_4=t$.`, R`$-16x_3+22t=6$ ⇒ $x_3=\frac{11t-3}8$; $3x_2=3+x_3-t$ ⇒ $x_2=\frac{t+7}8$; $x_1=4-2x_2-x_3+t=\frac{21-5t}8$.`, R`Thử $t=1$: $(2,1,1,1)$: $2+2+1-1=4$ ✔, $3-1+1=3$ ✔, $6-1+2=7$ ✔.`) + A(R`$\left(\frac{21-5t}8,\ \frac{7+t}8,\ \frac{11t-3}8,\ t\right)$, $t\in\mathbb R$ (bậc tự do 1).`) +
        H(R`c)`) + S(R`$D_2+D_1$: $(0,1,-2,1,4\mid9)$; dòng 3 đã là $(0,0,1,-1,1\mid2)$ ⇒ bậc thang, trụ ở cột 1, 2, 3; biến tự do $x_4=t$, $x_5=s$.`, R`$x_3=2+t-s$; $x_2=9+2x_3-t-4s=13+t-6s$; $x_1=10+x_2-x_3+t-5s=21+t-10s$.`) + A(R`$(21+t-10s,\ 13+t-6s,\ 2+t-s,\ t,\ s)$, $t,s\in\mathbb R$ (bậc tự do 2).`) },
    e25: { kb: ["3.5", "3.6"], x: "",
      idea: R`$AX=C$ với $X$ cấp $3\times2$ gồm hai hệ $AX_1=C_1$, $AX_2=C_2$ cùng ma trận hệ số ⇒ khử Gauss một lần trên $(A\mid C)$ (như ví dụ giải đồng thời 2 hệ, trang 37).`,
      sol: S(R`$\left(\begin{array}{rrr|rr}1&-1&3&1&2\\2&-1&4&3&1\end{array}\right)\xrightarrow{D_2-2D_1}\left(\begin{array}{rrr|rr}1&-1&3&1&2\\0&1&-2&1&-3\end{array}\right)\xrightarrow{D_1+D_2}\left(\begin{array}{rrr|rr}1&0&1&2&-1\\0&1&-2&1&-3\end{array}\right)$.`,
          R`Hạng 2 < 3 ẩn: mỗi hệ có 1 biến tự do (biến thứ ba).`,
          R`Cột 1: $x_3=s$, $x_1=2-s$, $x_2=1+2s$. Cột 2: $y_3=t$, $y_1=-1-t$, $y_2=-3+2t$.`,
          R`Thử $s=t=0$: $A\begin{pmatrix}2&-1\\1&-3\\0&0\end{pmatrix}=\begin{pmatrix}2-1&-1+3\\4-1&-2+3\end{pmatrix}=C$ ✔.`) + A(R`$X=\begin{pmatrix}2-s&-1-t\\1+2s&-3+2t\\s&t\end{pmatrix}$, $s,t\in\mathbb R$.`) },
    e26: { kb: ["3.5", "3.6"], x: "",
      idea: R`Khử $x_1$ ở phương trình 2; xét hệ số của $x_2$: bằng 0 mà vế phải khác 0 ⇒ vô nghiệm.`,
      sol: H(R`a)`) + S(R`$D_2-2D_1$: $(a-2)x_2=4-10=-6$.`, R`$a=2$: $0=-6$ vô nghiệm. $a\neq2$: nghiệm duy nhất $x_2=\frac{-6}{a-2}$.`) + A(R`$a=2$.`) +
        H(R`b)`) + S(R`$D_2-aD_1$: $(2a-a^2)x_2=4-2a$ ⇔ $a(2-a)x_2=2(2-a)$.`, R`$a=0$: $0=4$ ⇒ vô nghiệm. $a=2$: $0=0$ ⇒ vô số nghiệm ($x_1=2-2x_2$). $a\neq0,2$: $x_2=\frac2a$, duy nhất.`) + A(R`$a=0$.`) },
    e27: { kb: ["3.2", "3.5", "3.6"], x: "",
      idea: R`Biểu diễn ma trận: dòng $i$ của $Ax$ là vế trái phương trình $i$. Kết luận rút ra từ dạng bậc thang $(A'\mid b')$: hạng của $(A'\mid b')$ chỉ có thể bằng $r$ hoặc $r+1$.`,
      sol: S(R`Đặt $A=(a_{ij})$, $x={}^t(x_1,\dots,x_n)$, $b={}^t(b_1,\dots,b_m)$. Theo quy tắc nhân (mục 2.3), dòng $i$ của $Ax$ là $a_{i1}x_1+\cdots+a_{in}x_n$ ⇒ hệ ⇔ $Ax=b$ (mục 3.2).`,
          R`Khử Gauss: $(A\mid b)\to(A'\mid b')$ bằng biến đổi dòng, hệ mới tương đương (Mệnh đề 3.3). $A'$ có $r=\operatorname{rank}A$ dòng khác 0.`,
          R`Nếu có $b'_i\neq0$ với $i>r$: $(A'\mid b')$ có $r+1$ dòng khác 0 (vẫn bậc thang) ⇒ $\operatorname{rank}(A\mid b)=r+1$, và hệ có phương trình $0=b'_i$ ⇒ vô nghiệm.`,
          R`Nếu $b'_{r+1}=\cdots=b'_m=0$: $\operatorname{rank}(A\mid b)=r$ và thế ngược giải được $r$ ẩn trụ theo $n-r$ ẩn tự do ⇒ có nghiệm, phụ thuộc $s=n-r$ tham số (mục 3.6).`,
          R`Hai trường hợp loại trừ nhau ⇒ hệ tương thích ⇔ $\operatorname{rank}A=\operatorname{rank}(A\mid b)$.`) + A(R`Tương thích ⇔ $\operatorname{rank}A=\operatorname{rank}(A\ b)$; khi đó nghiệm phụ thuộc $s=n-\operatorname{rank}A$ tham số (định lý Kronecker–Capelli).`) },
    e28: { kb: ["3.6"], x: "",
      idea: R`$r=\operatorname{rank}A\le\min(m,n)$. Vô nghiệm chỉ xảy ra khi $r \lt m$. Có nghiệm thì bậc tự do $n-r$. Hệ thuần nhất luôn có nghiệm $0$.`,
      sol: H(R`a) 3 phương trình, 4 ẩn: $r\in\{0,1,2,3\}$`) + S(R`Không bao giờ duy nhất (vì $n-r\ge1$).`, R`Vô nghiệm: có thể khi $r\le2$. Vô số nghiệm với bậc tự do $4-r\in\{1,2,3,4\}$ ($r=3$ thì luôn có nghiệm, bậc tự do 1; bậc tự do 4 chỉ khi $A=O$, $b=0$).`) +
        H(R`b) 4 phương trình, 5 ẩn`) + S(R`Vô nghiệm (khi $r\le3$ và $b'$ không phù hợp), hoặc vô số nghiệm với bậc tự do $5-r\in\{1,\dots,5\}$; không bao giờ duy nhất.`) +
        H(R`c) 3 phương trình, 3 ẩn`) + S(R`$r=3$: duy nhất nghiệm. $r \lt 3$: vô nghiệm hoặc vô số nghiệm với bậc tự do $3-r\in\{1,2,3\}$.`) +
        H(R`d) Thêm điều kiện thuần nhất`) + S(R`Luôn có nghiệm $x=0$.`, R`a) Vô số nghiệm, bậc tự do $4-r\in\{1,\dots,4\}$ (luôn có nghiệm khác 0). b) Vô số nghiệm, bậc tự do $5-r\in\{1,\dots,5\}$. c) $r=3$: chỉ có nghiệm tầm thường; $r \lt 3$: vô số nghiệm, bậc tự do $3-r$.`) +
        A(R`Hệ “ít phương trình hơn ẩn” không bao giờ có nghiệm duy nhất; hệ thuần nhất loại đó luôn có nghiệm khác 0.`) },
    e29: { kb: ["3.1", "3.2"], x: XD,
      idea: R`Quy tắc Cramer (Chương V): tính $\det A$ và $\det A_i$. Câu b), c): ma trận hệ số là ma trận <b>Vandermonde</b>, định thức là tích các hiệu; cần $a,b,c$ đôi một khác nhau (câu c cần thêm $abc\neq0$).`,
      sol: H(R`a)`) + S(R`$\det A=\begin{vmatrix}2&3&-5\\3&1&3\\1&-2&1\end{vmatrix}=2(1+6)-3(3-3)-5(-6-1)=14+35=49\neq0$.`,
          R`$\det A_1=\begin{vmatrix}7&3&-5\\3&1&3\\0&-2&1\end{vmatrix}=70$, $\det A_2=\begin{vmatrix}2&7&-5\\3&3&3\\1&0&1\end{vmatrix}=21$, $\det A_3=\begin{vmatrix}2&3&7\\3&1&3\\1&-2&0\end{vmatrix}=-28$.`,
          R`$x_1=\frac{70}{49}=\frac{10}7$, $x_2=\frac{21}{49}=\frac37$, $x_3=-\frac{28}{49}=-\frac47$. Thử phương trình 3: $\frac{10}7-\frac67-\frac47=0$ ✔.`) + A(R`$\left(\frac{10}7,\frac37,-\frac47\right)$.`) +
        H(R`b)`) + S(R`$\det A=\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(b-a)(c-a)(c-b)$ (Vandermonde), khác 0 ⇔ $a,b,c$ đôi một khác nhau.`,
          R`$A_1$ là $A$ thay $a$ bằng $d$ ⇒ $\det A_1=(b-d)(c-d)(c-b)$ ⇒ $x_1=\frac{(b-d)(c-d)}{(b-a)(c-a)}$; tương tự cho $x_2,x_3$.`) + A(R`$x_1=\dfrac{(d-b)(d-c)}{(a-b)(a-c)},\ x_2=\dfrac{(d-a)(d-c)}{(b-a)(b-c)},\ x_3=\dfrac{(d-a)(d-b)}{(c-a)(c-b)}$ ($a,b,c$ đôi một khác nhau).`) +
        H(R`c)`) + S(R`Rút $a,b,c$ ở từng cột: $\det A=abc(b-a)(c-a)(c-b)$, khác 0 ⇔ $a,b,c$ khác 0 và đôi một khác nhau.`, R`$\det A_1=d\,bc\,(b-d)(c-d)(c-b)$ ⇒ $x_1=\frac{d(b-d)(c-d)}{a(b-a)(c-a)}$; tương tự.`) + A(R`$x_1=\dfrac{d(d-b)(d-c)}{a(a-b)(a-c)},\ x_2=\dfrac{d(d-a)(d-c)}{b(b-a)(b-c)},\ x_3=\dfrac{d(d-a)(d-b)}{c(c-a)(c-b)}$ ($a,b,c\neq0$, đôi một khác nhau).`) },
    e30: { kb: ["3.5", "3.6"], x: "",
      idea: R`Khử Gauss, giữ biểu thức tham số ở trụ cuối; tìm các giá trị làm trụ bằng 0 và xét riêng. Câu a) có mẹo: cộng cả ba phương trình.`,
      sol: H(R`a)`) + S(R`Cộng ba phương trình: $(m+2)(x_1+x_2+x_3)=1+m+m^2$. Lấy phương trình 2 trừ 1: $(m-1)(x_2-x_1)=m-1$; phương trình 3 trừ 1: $(m-1)(x_3-x_1)=m^2-1$.`,
          R`$m=1$: cả ba phương trình là $x_1+x_2+x_3=1$ ⇒ vô số nghiệm, bậc tự do 2: $(1-s-t,\ s,\ t)$.`,
          R`$m=-2$: tổng cho $0=3$ ⇒ <b>vô nghiệm</b>.`,
          R`$m\neq1,-2$: $x_2=x_1+1$, $x_3=x_1+m+1$, $x_1+x_2+x_3=\frac{m^2+m+1}{m+2}$ ⇒ $3x_1+m+2=\frac{m^2+m+1}{m+2}$ ⇒ $x_1=-\frac{m+1}{m+2}$, $x_2=\frac1{m+2}$, $x_3=\frac{(m+1)^2}{m+2}$.`) + A(R`$m\neq1,-2$: $\left(-\frac{m+1}{m+2},\frac1{m+2},\frac{(m+1)^2}{m+2}\right)$; $m=1$: vô số nghiệm $x_1+x_2+x_3=1$; $m=-2$: vô nghiệm.`) +
        H(R`b)`) + S(R`$D_2-(m+1)D_1$: $-(m+2)x_2+m^2x_3=-(m+1)(m+2)$. $\ D_3-2D_1$: $-(m+2)x_2+(2m+1)x_3=-(m+2)$.`,
          R`Trừ hai phương trình mới: $(1+2m-m^2)x_3=m(m+2)$.`,
          R`$m=-2$: hai phương trình mới thành $4x_3=0$, $-3x_3=0$ ⇒ $x_3=0$, $x_1+x_2=0$ ⇒ vô số nghiệm $(-t,t,0)$.`,
          R`$1+2m-m^2=0$ ⇔ $m=1\pm\sqrt2$: vế phải $m(m+2)\neq0$ ⇒ <b>vô nghiệm</b>.`,
          R`Còn lại: $x_3=\frac{m(m+2)}{1+2m-m^2}$, $x_2=1+\frac{(2m+1)x_3}{m+2}=\frac{m^2+3m+1}{1+2m-m^2}$, $x_1=\frac1{1+2m-m^2}$ (thử $m=0$: $(1,1,0)$ thỏa cả ba ✔).`) + A(R`$m\notin\{-2,1\pm\sqrt2\}$: $\left(\frac1{1+2m-m^2},\ \frac{m^2+3m+1}{1+2m-m^2},\ \frac{m(m+2)}{1+2m-m^2}\right)$; $m=-2$: $(-t,t,0)$; $m=1\pm\sqrt2$: vô nghiệm.`) +
        H(R`c)`) + S(R`$D_2-mD_1$: $m(1-m^2)x_3=1-m^2$. $\ D_3-mD_1$: $(1+m^2)x_2-2m^3x_3=1-m^2$.`,
          R`$m\notin\{0,\pm1\}$: $x_3=\frac1m$; $x_2=\frac{1-m^2+2m^2}{1+m^2}=1$; $x_1=m+mx_2-m^2x_3=m$.`,
          R`$m=0$: phương trình 2 là $0=1$ ⇒ vô nghiệm.`,
          R`$m=1$: còn $2x_2-2x_3=0$, $x_1=1+x_2-x_3=1$ ⇒ $(1,t,t)$. $\ m=-1$: $2x_2+2x_3=0$, $x_1=-1-x_2-x_3=-1$ ⇒ $(-1,-t,t)$.`,
          R`(Nếu xét trên $\mathbb C$: $m=\pm i$ làm $1+m^2=0$, hệ vô số nghiệm.)`) + A(R`$m\notin\{0,\pm1\}$: $(m,1,\frac1m)$; $m=0$: vô nghiệm; $m=1$: $(1,t,t)$; $m=-1$: $(-1,-t,t)$.`) },
    e31: { kb: ["3.1", "3.5", "3.7"], x: XP,
      idea: R`Ẩn là các hệ số $a_0,\dots,a_n$; mỗi điều kiện $P(x_i)=y_i$ là một phương trình tuyến tính ⇒ hệ $(n+1)\times(n+1)$. Duy nhất nhờ “đa thức bậc $\le n$ có quá $n$ nghiệm thì bằng 0”; tồn tại nhờ đa thức Lagrange (hoặc: hệ thuần nhất chỉ có nghiệm 0 ⇒ ma trận khả nghịch).`,
      sol: S(R`<b>Duy nhất:</b> nếu $P,Q$ bậc $\le n$ cùng thỏa thì $P-Q$ bậc $\le n$ có $n+1$ nghiệm $x_0,\dots,x_n$ ⇒ $P-Q=0$.`,
          R`<b>Tồn tại:</b> hệ ẩn $a_0,\dots,a_n$ có ma trận vuông $V=(x_i^j)$. Hệ thuần nhất $Va=0$ ứng với đa thức có $n+1$ nghiệm ⇒ chỉ có nghiệm $a=0$ ⇒ $\operatorname{rank}V=n+1$ ⇒ $V$ khả nghịch (mục 3.7, Nhận xét) ⇒ hệ có duy nhất nghiệm với mọi $y$. (Hoặc viết thẳng đa thức Lagrange.)`,
          R`<b>Áp dụng:</b> $P=a+bX+cX^2+dX^3$: $a-b+c-d=0$; $a+b+c+d=4$; $a+2b+4c+8d=3$; $a+3b+9c+27d=16$.`,
          R`(2)−(1): $2b+2d=4$ ⇒ $b+d=2$; (1)+(2): $a+c=2$. Thế vào (3): $a+2b+4c+8d=(a+c)+3c+2(b+d)+6d=2+3c+4+6d=3$ ⇒ $c+2d=-1$. (4): $(a+c)+8c+3(b+d)+24d=2+8c+6+24d=16$ ⇒ $c+3d=1$.`,
          R`⇒ $d=2$, $c=-5$, $a=7$, $b=0$. Thử $P(-1)=-2-5+7=0$ ✔.`) + A(R`$P(X)=2X^3-5X^2+7$.`) },
    e32: { kb: ["3.1", "3.5"], x: XDV,
      idea: R`Mỗi điều kiện tại $x=0$ cho một phương trình tuyến tính theo các hằng số (vì $e^0=1$).`,
      sol: H(R`a)`) + S(R`$f(0)=c_1+c_2=3$; $f'(x)=2c_1e^{2x}+3c_2e^{3x}$ ⇒ $f'(0)=2c_1+3c_2=7$.`, R`$D_2-2D_1$: $c_2=1$ ⇒ $c_1=2$.`) + A(R`$c_1=2$, $c_2=1$: $f=2e^{2x}+e^{3x}$.`) +
        H(R`b)`) + S(R`$f(0)=c_1+c_2+c_3=8$; $f'(0)=-c_1+c_2+2c_3=3$; $f''(0)=c_1+c_2+4c_3=11$.`, R`$D_3-D_1$: $3c_3=3$ ⇒ $c_3=1$. $D_2+D_1$: $2c_2+3c_3=11$ ⇒ $c_2=4$. $c_1=8-4-1=3$.`) + A(R`$c_1=3$, $c_2=4$, $c_3=1$.`) },
    e33: { kb: ["3.1", "3.5"], x: XDV,
      idea: R`$p'(x)=3ax^2+2bx+c$; mỗi điều kiện là một phương trình tuyến tính theo $a,b,c,d$.`,
      sol: H(R`a)`) + S(R`$p(0)=d=2$; $p'(0)=c=3$.`, R`$p(1)=a+b+3+2=8$ ⇒ $a+b=3$; $p'(1)=3a+2b+3=10$ ⇒ $3a+2b=7$.`, R`⇒ $a=1$, $b=2$.`) + A(R`$p(x)=x^3+2x^2+3x+2$.`) +
        H(R`b)`) + S(R`$a+b+c+d=3$; $3a+2b+c=4$; $8a+4b+2c+d=15$; $12a+4b+c=22$.`, R`(3)−(1): $7a+3b+c=12$; trừ (2): $4a+b=8$. (4)−(2): $9a+2b=18$.`, R`$9a+2b=18$, $8a+2b=16$ ⇒ $a=2$, $b=0$, $c=4-6=-2$, $d=3-2+2=3$.`, R`Thử: $p(2)=16-4+3=15$ ✔, $p'(2)=24-2=22$ ✔.`) + A(R`$p(x)=2x^3-2x+3$.`) },
    e34: { kb: ["2.4", "3.7"], x: "",
      idea: R`$X=\begin{pmatrix}x&y\\z&t\end{pmatrix}$: $AX=I$ tách thành hai hệ 2 ẩn cùng ma trận $A$ (theo cột của $X$) — giải đồng thời bằng $(A\mid I_2)$.`,
      sol: H(R`$\begin{pmatrix}2&1\\5&3\end{pmatrix}$`) + S(R`$\left(\begin{array}{cc|cc}2&1&1&0\\5&3&0&1\end{array}\right)\xrightarrow{2D_2-5D_1}\left(\begin{array}{cc|cc}2&1&1&0\\0&1&-5&2\end{array}\right)\xrightarrow{D_1-D_2}\left(\begin{array}{cc|cc}2&0&6&-2\\0&1&-5&2\end{array}\right)\xrightarrow{\frac12D_1}$`) + A(R`$\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.`) +
        H(R`$\begin{pmatrix}2&1\\4&1\end{pmatrix}$`) + S(R`$D_2-2D_1$: $(0,-1\mid-2,1)$; $-D_2$: $(0,1\mid2,-1)$; $D_1-D_2$: $(2,0\mid-1,1)$; $\frac12D_1$: $(1,0\mid-\frac12,\frac12)$.`) + A(R`$\begin{pmatrix}-\frac12&\frac12\\2&-1\end{pmatrix}$.`) +
        H(R`$\begin{pmatrix}a&b\\c&d\end{pmatrix}$`) + S(R`Hệ cột 1: $ax+bz=1$, $cx+dz=0$ ⇒ (nhân chéo) $(ad-bc)x=d$, $(ad-bc)z=-c$. Hệ cột 2: $ay+bt=0$, $cy+dt=1$ ⇒ $(ad-bc)y=-b$, $(ad-bc)t=a$.`, R`Nếu $ad-bc\neq0$: nghiệm duy nhất. Nếu $ad-bc=0$: hai dòng của $A$ tỉ lệ, $\operatorname{rank}A \lt 2$ ⇒ không khả nghịch.`) + A(R`$A^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ khi $ad-bc\neq0$.`) },
    e35: { kb: ["3.7"], x: "",
      idea: R`Gauss–Jordan trên $(A\mid I)$; dừng ngay khi nửa trái xuất hiện dòng 0 (không khả nghịch). Chọn trụ $\pm1$ để tránh phân số.`,
      sol: H(R`Ma trận 1`) + S(R`$D_3+D_1+D_2$: nửa trái dòng 3 thành $(1+1-2,\ 1-2+1,\ -2+1+1)=(0,0,0)$.`, R`$\operatorname{rank}A=2 \lt 3$ ⇒ <b>không khả nghịch</b> (mục 3.7). (Đề yêu cầu tìm ma trận ngược nhưng ma trận này không có.)`) + A(R`Không khả nghịch.`) +
        H(R`Ma trận 2`) + S(R`$D_1\leftrightarrow D_2$: $\left(\begin{array}{rrr|rrr}1&1&0&0&1&0\\3&4&1&1&0&0\\2&-6&1&0&0&1\end{array}\right)$.`, R`$D_2-3D_1$: $(0,1,1\mid1,-3,0)$; $D_3-2D_1$: $(0,-8,1\mid0,-2,1)$; $D_3+8D_2$: $(0,0,9\mid8,-26,1)$; $\frac19D_3$.`, R`$D_2-D_3$: $(0,1,0\mid\frac19,-\frac19,-\frac19)$; $D_1-D_2$: $(1,0,0\mid-\frac19,\frac{10}9,\frac19)$.`) + A(R`$\dfrac19\begin{pmatrix}-1&10&1\\1&-1&-1\\8&-26&1\end{pmatrix}$.`) +
        H(R`Ma trận 3`) + S(R`$D_2+D_1$: $(0,2,0,0\mid1,1,0,0)$; $D_3-D_1$: $(0,-2,2,0\mid-1,0,1,0)$; $D_4+D_1$: $(0,2,-2,2\mid1,0,0,1)$.`, R`$D_3+D_2$: $(0,0,2,0\mid0,1,1,0)$; $D_4-D_2$: $(0,0,-2,2\mid0,-1,0,1)$; $D_4+D_3$: $(0,0,0,2\mid0,0,1,1)$.`, R`Chia các dòng 2, 3, 4 cho 2, rồi $D_1-D_2+D_3-D_4$: $(1,0,0,0\mid\frac12,0,0,-\frac12)$.`) + A(R`$\dfrac12\begin{pmatrix}1&0&0&-1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$.`) },
    e36: { kb: ["2.9", "3.7"], x: XD,
      idea: R`Dòng 1 và cột 1 của $A(x)$ là của ma trận đơn vị ⇒ $A(x)$ khả nghịch ⇔ khối $M=\begin{pmatrix}x&x&1\\1&x&x\\x&1&x\end{pmatrix}$ khả nghịch, và $A(x)^{-1}=\begin{pmatrix}1&0\\0&M^{-1}\end{pmatrix}$. Khử Gauss khối $M$; lưu ý rút nhân tử $1-x$.`,
      sol: S(R`$D_1\leftrightarrow D_2$ trong $M$: $(1,x,x)$, $(x,x,1)$, $(x,1,x)$. $D_2-xD_1=(0,x-x^2,1-x^2)=(1-x)(0,x,1+x)$; $D_3-xD_1=(0,1-x^2,x-x^2)=(1-x)(0,1+x,x)$.`,
          R`$x=1$: hai dòng dưới bằng 0 ⇒ hạng 1 ⇒ không khả nghịch.`,
          R`$x\neq1$: chia hai dòng cho $1-x$; khối $\begin{pmatrix}x&1+x\\1+x&x\end{pmatrix}$ có $x^2-(1+x)^2=-(2x+1)$ ⇒ hạng 3 ⇔ $2x+1\neq0$. (Tổng hợp: $\det M=2x^3-3x^2+1=(x-1)^2(2x+1)$.)`,
          R`Với $x\notin\{1,-\frac12\}$, Gauss–Jordan (hoặc thử trực tiếp) cho $M^{-1}=\frac1{(x-1)(2x+1)}\begin{pmatrix}x&-(x+1)&x\\x&x&-(x+1)\\-(x+1)&x&x\end{pmatrix}$. Kiểm tra dòng 1 của $M$ $(x,x,1)$ × cột 1 $(x,x,-(x+1))$: $2x^2-x-1=(x-1)(2x+1)$ ✔; × cột 2 $(-(x+1),x,x)$: $-x^2-x+x^2+x=0$ ✔.`) +
        A(R`$A(x)$ khả nghịch ⇔ $x\neq1$ và $x\neq-\frac12$; khi đó $A(x)^{-1}=\begin{pmatrix}1&0&0&0\\0&\frac{x}{k}&-\frac{x+1}{k}&\frac{x}{k}\\0&\frac{x}{k}&\frac{x}{k}&-\frac{x+1}{k}\\0&-\frac{x+1}{k}&\frac{x}{k}&\frac{x}{k}\end{pmatrix}$ với $k=(x-1)(2x+1)$.`) },
    lt1: { kb: ["2.7"], x: "",
      idea: R`Ba loại biến đổi trên 2 dòng: đổi chỗ (1 ma trận), nhân một dòng với $\alpha\neq0$ (2 dạng), cộng bội dòng này vào dòng kia (2 dạng). Biến đổi cột trên $I_2$ cho cùng các ma trận đó.`,
      sol: S(R`<b>Loại 1</b> ($D_1\leftrightarrow D_2$): $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $P^{-1}=P$ (vì $P^2=I$).`,
          R`<b>Loại 2</b>: $\begin{pmatrix}\alpha&0\\0&1\end{pmatrix}$, $\begin{pmatrix}1&0\\0&\alpha\end{pmatrix}$ ($\alpha\neq0$); ngược: thay $\alpha$ bằng $\frac1\alpha$.`,
          R`<b>Loại 3</b>: $\begin{pmatrix}1&\alpha\\0&1\end{pmatrix}$ ($D_1+\alpha D_2$), $\begin{pmatrix}1&0\\\alpha&1\end{pmatrix}$ ($D_2+\alpha D_1$); ngược: thay $\alpha$ bằng $-\alpha$. Kiểm tra: $\begin{pmatrix}1&\alpha\\0&1\end{pmatrix}\begin{pmatrix}1&-\alpha\\0&1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$.`,
          R`Biến đổi cột: $C_1\leftrightarrow C_2$ cho $P$; $\alpha C_i$ cho cùng ma trận đường chéo; $C_2+\alpha C_1$ trên $I_2$ cho $\begin{pmatrix}1&\alpha\\0&1\end{pmatrix}$ = ma trận của $D_1+\alpha D_2$. Vậy $c(I_2)$ trùng tập $d(I_2)$.`,
          R`Mọi ma trận trên có nghịch đảo tìm được ở trên ⇒ khả nghịch.`) + A(R`5 dạng: $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\begin{pmatrix}\alpha&0\\0&1\end{pmatrix}$, $\begin{pmatrix}1&0\\0&\alpha\end{pmatrix}$, $\begin{pmatrix}1&\alpha\\0&1\end{pmatrix}$, $\begin{pmatrix}1&0\\\alpha&1\end{pmatrix}$; nghịch đảo lần lượt: chính nó, $\alpha\to\frac1\alpha$, $\alpha\to\frac1\alpha$, $\alpha\to-\alpha$, $\alpha\to-\alpha$.`) },
    lt2: { kb: ["2.7", "2.9"], x: "",
      idea: R`So $E$ với $I_m$: dòng $i\ge2$ có thêm số $-\frac{a_{i1}}{a_{11}}$ ở cột 1 — đó là kết quả của “$D_i-\frac{a_{i1}}{a_{11}}D_1$” trên $I_m$. Theo Mệnh đề 2.7, $EA$ là $A$ sau các phép đó.`,
      sol: S(R`Dòng $i$ ($i\ge2$) của $E$ = $e_i-\frac{a_{i1}}{a_{11}}e_1$ = dòng $i$ của $I_m$ trừ $\frac{a_{i1}}{a_{11}}$ lần dòng 1. Vậy $E=d(I_m)$ với $d$ là dãy phép $D_i-\frac{a_{i1}}{a_{11}}D_1$, $i=2,\dots,m$ (các phép này không ảnh hưởng nhau vì đều chỉ dùng dòng 1).`,
          R`Theo Mệnh đề mục 2.7: $EA=d(A)$ — chính là <b>bước khử cột 1</b> của thuật toán Gauss.`,
          R`Cột đầu của $EA$ = $E\cdot{}^t(a_{11},\dots,a_{m1})$: phần tử 1 là $a_{11}$; phần tử $i\ge2$ là $-\frac{a_{i1}}{a_{11}}a_{11}+a_{i1}=0$.`) + A(R`$E$ biểu diễn các phép $D_i-\frac{a_{i1}}{a_{11}}D_1$ ($i=2,\dots,m$); cột đầu của $EA$ là $\,{}^t(a_{11},0,\dots,0)$.`) },
    lt3: { kb: ["2.7", "2.9", "2.10"], x: "",
      idea: R`$P$ = tích các ma trận sơ cấp của phép biến đổi <b>dòng</b> (đưa $A$ về bậc thang rút gọn); $Q$ = tích các ma trận sơ cấp của phép biến đổi <b>cột</b> (khử nốt các phần tử ngoài trụ). Mẹo: làm trên $(A\mid I_3)$ thì nửa phải tự động là $P$.`,
      sol: S(R`<b>Dòng:</b> $D_2-D_1$, $D_3-2D_1$, $D_3-D_2$, $-D_2$ đưa $A$ về $PA=\begin{pmatrix}1&0&2&2\\0&1&-1&4\\0&0&0&0\end{pmatrix}$. Áp dụng cùng các phép lên $I_3$: $P=\begin{pmatrix}1&0&0\\1&-1&0\\-1&-1&1\end{pmatrix}$.`,
          R`<b>Cột:</b> $C_3-2C_1$, $C_4-2C_1$, $C_3+C_2$, $C_4-4C_2$ đưa $PA$ về $\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&0\end{pmatrix}$. Áp dụng các phép đó lên $I_4$: $Q=\begin{pmatrix}1&0&-2&-2\\0&1&1&-4\\0&0&1&0\\0&0&0&1\end{pmatrix}$.`,
          R`Kiểm tra (SymPy): $PAQ=\begin{pmatrix}I_2&0\\0&0\end{pmatrix}$ ✔. $P,Q$ khả nghịch vì là tích các ma trận sơ cấp.`,
          R`<b>Thuật toán:</b> (1) Gauss–Jordan trên $(A\mid I_m)\to(R\mid P)$, $R$ bậc thang rút gọn có $r$ trụ bằng 1. (2) Đổi cột đưa các cột trụ về vị trí $1,\dots,r$. (3) Với mỗi cột không trụ $j$ và trụ ở cột $k$: $C_j-r_{ij}C_k$. Ghi các phép cột lên $I_n$ được $Q$. Khi đó $PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$, $r=\operatorname{rank}A$.`) + A(R`$P=\begin{pmatrix}1&0&0\\1&-1&0\\-1&-1&1\end{pmatrix}$, $Q=\begin{pmatrix}1&0&-2&-2\\0&1&1&-4\\0&0&1&0\\0&0&0&1\end{pmatrix}$, $PAQ=\begin{pmatrix}I_2&0\\0&0\end{pmatrix}$ (đáp án không duy nhất).`) },
    x1: { kb: ["3.7"], x: "",
      idea: R`Gauss–Jordan chuẩn: khử xuống, chuẩn hóa trụ, khử lên.`,
      sol: S(R`$D_2-2D_1$: $(0,1,-3\mid-2,1,0)$; $D_3-D_1$: $(0,-2,5\mid-1,0,1)$.`, R`$D_3+2D_2$: $(0,0,-1\mid-5,2,1)$; $-D_3$: $(0,0,1\mid5,-2,-1)$.`, R`$D_2+3D_3$: $(0,1,0\mid13,-5,-3)$; $D_1-3D_3$: $(1,2,0\mid-14,6,3)$; $D_1-2D_2$: $(1,0,0\mid-40,16,9)$.`, R`Thử: dòng 1 của $A$ $(1,2,3)$ × cột 1 của $A^{-1}$ $(-40,13,5)$: $-40+26+15=1$ ✔.`) + A(R`$A^{-1}=\begin{pmatrix}-40&16&9\\13&-5&-3\\5&-2&-1\end{pmatrix}$.`) },
    x2: { kb: ["2.9"], x: "",
      idea: R`Khử Gauss bình thường; tham số chỉ còn ở góc cuối.`,
      sol: S(R`$D_2-D_1=(0,1,2,3)$; $D_3-2D_1=(0,1,2,m-2)$.`, R`$D_3-D_2=(0,0,0,m-5)$.`, R`$m=5$: 2 dòng khác 0; $m\neq5$: 3 dòng khác 0 (trụ ở cột 1, 2, 4).`) + A(R`$m=5$: rank $=2$; $m\neq5$: rank $=3$.`) },
    x3: { kb: ["3.5", "3.6"], x: "",
      idea: R`Khử Gauss: $D_2-2D_1$, $D_3-D_1$, rồi khử cột 2 bằng $D_3-(m-1)D_2$; trụ cuối là $-(m+3)(m-2)$.`,
      sol: S(R`$D_2-2D_1$: $(0,1,m+2\mid1)$; $D_3-D_1$: $(0,m-1,4\mid1)$.`, R`$D_3-(m-1)D_2$: $(0,0,4-(m-1)(m+2)\mid1-(m-1))=(0,0,-(m+3)(m-2)\mid-(m-2))$.`, R`$m\notin\{2,-3\}$: $z=\frac1{m+3}$, $y=1-(m+2)z=\frac1{m+3}$, $x=1-y+z=1$.`, R`$m=2$: $0=0$ ⇒ vô số nghiệm: $y=1-4z$, $x=1-y+z=5z$. $\ m=-3$: $0\cdot z=5$ ⇒ vô nghiệm.`) + A(R`$m\neq2,-3$: $\left(1,\frac1{m+3},\frac1{m+3}\right)$; $m=2$: $(5t,1-4t,t)$; $m=-3$: vô nghiệm.`) },
    x4: { kb: ["2.4"], x: "",
      idea: R`$XA=B$: nhân <b>phải</b> hai vế với $A^{-1}$ ⇒ $X=BA^{-1}$ (không phải $A^{-1}B$).`,
      sol: S(R`$\det$: $5-6=-1$ ⇒ $A^{-1}=\frac1{-1}\begin{pmatrix}5&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$.`, R`$X=BA^{-1}=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}-5&2\\3&-1\end{pmatrix}=\begin{pmatrix}-5&2\\-10+3&4-1\end{pmatrix}=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$.`, R`Thử: $XA=\begin{pmatrix}-5+6&-10+10\\-7+9&-14+15\end{pmatrix}=B$ ✔.`) + A(R`$X=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$.`) },
    x5: { kb: ["2.6"], x: XN,
      idea: R`Tách $A=2I+N$ với $N$ “lũy linh” ($N^3=O$); $2I$ giao hoán với $N$ nên khai triển Newton chỉ còn 3 số hạng.`,
      sol: S(R`$N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$, $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$, $N^3=O$.`, R`$A^n=(2I+N)^n=2^nI+\binom n12^{n-1}N+\binom n22^{n-2}N^2$ (các số hạng sau chứa $N^3=O$).`, R`Thử $n=2$: $\begin{pmatrix}4&4&1\\0&4&4\\0&0&4\end{pmatrix}$ — khớp với tính trực tiếp $A^2$.`) + A(R`$A^n=\begin{pmatrix}2^n&n2^{n-1}&\frac{n(n-1)}2\,2^{n-2}\\0&2^n&n2^{n-1}\\0&0&2^n\end{pmatrix}$.`) },
    x6: { kb: ["2.5"], x: "",
      idea: R`Chỉ dùng 4 tính chất của chuyển vị (mục 2.5) và $\,{}^t({}^tA)=A$.`,
      sol: S(R`a) $\,{}^t(A+{}^tA)={}^tA+{}^t({}^tA)={}^tA+A$ ⇒ đối xứng.`, R`b) $\,{}^t(A\,{}^tA)={}^t({}^tA)\,{}^tA=A\,{}^tA$ ⇒ đối xứng.`, R`c) $\,{}^t(A^{-1})=({}^tA)^{-1}=A^{-1}$ (vì $\,{}^tA=A$) ⇒ $A^{-1}$ đối xứng.`) + A(R`Cả ba đều đối xứng.`) },
    x7: { kb: ["1.1", "2.1", "2.2"], x: "",
      idea: R`Tính vế trái từng vị trí rồi so sánh với vế phải (mục 1.1).`,
      sol: S(R`Vế trái $=\begin{pmatrix}2x-1&2-z\\-t&2y-3\end{pmatrix}$.`, R`$2x-1=5$ ⇒ $x=3$; $2-z=4$ ⇒ $z=-2$; $-t=-2$ ⇒ $t=2$; $2y-3=1$ ⇒ $y=2$.`) + A(R`$x=3$, $y=2$, $z=-2$, $t=2$.`) }
  };
  C.essay.forEach((q) => { const o = E[q.id]; if (o) Object.assign(q, o); });
})();
