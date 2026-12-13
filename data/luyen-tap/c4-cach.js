/* =========================================================
   CHƯƠNG 4 — CÁC CÁCH GIẢI · CÁCH NÊN CHỌN KHI THI · MẸO NHÌN NHANH
   Một mục cho mỗi bài tự luận (e*, lt*, x*) và mỗi ví dụ mẫu của dạng bài (d*).
   Hiển thị dưới lời giải (Luyện tập → Tự luận, Dạng bài → ví dụ) và là nguồn cho video giải bài
   (data/luyen-tap/c4/<id>.js). Mọi phép tính của các cách thay thế đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[4];
  const K = (n, name, src, body, t) => `<div class="cg-way"><div class="cg-wh"><b>Cách ${n}</b> — ${name} <span class="cg-src">${src}</span>${t ? `<span class="cg-t">⏱ ${t}</span>` : ""}</div>${body}</div>`;
  const BEST = (t) => `<div class="cg-best">🏆 <b>Nên chọn khi thi:</b> ${t}</div>`;
  const MEO = (...t) => `<div class="cg-tip">⚡ <b>Mẹo nhìn nhanh &amp; bẫy:</b><ul>${t.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;

  /* các khối dùng chung */
  const TT = {
    dn: (t) => K(1, "Định nghĩa (L)", "Ch. IV §1.1", R`Chứng minh $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$ với $x,y,\alpha,\beta$ <b>tùy ý</b>. Đây là cách duy nhất để <b>chứng minh</b> tuyến tính khi không quy được về dạng $Ax$.`, t || "≈ 2 phút / ánh xạ"),
    ax: (t) => K(2, R`Nhận dạng “bậc nhất thuần nhất” ⇒ $f(x)=Ax$`, "Ch. IV ví dụ 1.2b, Bài 3", R`Nếu mỗi tọa độ của $f(x)$ là tổ hợp tuyến tính của $x_1,\dots,x_n$ (không hằng số cộng thêm, không tích $x_ix_j$, không $|\cdot|$, $\sin$, $e^{x}$…) thì viết ra ma trận $A$ và kết luận $f=L_A$ tuyến tính.`, t || "≈ 30 giây"),
    pv: (t) => K(3, "Loại nhanh bằng phép thử", "Ch. IV §1.1", R`Thử $f(O)$: nếu $f(O)\neq O$ ⇒ <b>không</b> tuyến tính. Nếu $f(O)=O$ mà vẫn nghi: thử (L2) với $\alpha=-1$ hoặc $\alpha=2$, thử (L1) với hai vector đơn giản. Một phản ví dụ <b>bằng số cụ thể</b> là đủ.`, t || "≈ 1 phút"),
    inv2: R`Nghịch đảo $2\times2$: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (phụ hợp, Ch. V) — nhanh hơn hẳn Gauss–Jordan.`
  };

  C.cach = {
    /* ===================== VÍ DỤ MẪU CỦA 14 DẠNG ===================== */
    d1: TT.dn() + TT.ax() + TT.pv() +
      BEST(R`Luôn bắt đầu bằng thử $f(O)$ (5 giây): $f(x)=x+a$ bị loại ngay. Với $h(x_1,x_2)=(x_2,x_1)$: dùng Cách 2 (ma trận $\begin{pmatrix}0&1\\1&0\end{pmatrix}$) và ghi thêm một dòng Cách 1 cho chặt. Với $g=xy$: $f(O)=O$ không giúp được — phải đưa phản ví dụ $g(2,2)=4\neq2g(1,1)=2$.`) +
      MEO(R`$f(O)=O$ chỉ là điều kiện <b>cần</b>: $g(x,y)=xy$ có $g(O)=0$ nhưng vẫn không tuyến tính.`, R`Dấu hiệu “không tuyến tính”: hằng số cộng thêm, tích $xy$, bình phương, $|x|$, $\sin$, $e^x$, $\ln$.`, R`Trên không gian hàm / đa thức: đạo hàm, tích phân, nhân với một hàm cố định, thế $P(X+h)$, lấy giá trị $P(1)$ đều tuyến tính.`),
    d2: K(1, R`Cột $j$ = $f(e_j)$`, "Ch. IV §2.2 ví dụ c", R`$f(e_1)=(\cos\varphi,\sin\varphi)$, $f(e_2)=(-\sin\varphi,\cos\varphi)$, xếp thành hai cột.`, "≈ 1 phút") +
      K(2, R`Đọc theo dòng`, "Ch. IV ví dụ 1.2b", R`Dòng $i$ của $A$ = hệ số của $x,y$ trong tọa độ thứ $i$: dòng 1 là $(\cos\varphi,-\sin\varphi)$, dòng 2 là $(\sin\varphi,\cos\varphi)$.`, "≈ 15 giây") +
      K(3, "Hình học", "Lớp 10 – lượng giác", R`Quay $e_1$ góc $\varphi$ được $(\cos\varphi,\sin\varphi)$; $e_2$ chính là $e_1$ đã quay $90^\circ$ nên ảnh của nó là $(\cos(\varphi+90^\circ),\sin(\varphi+90^\circ))=(-\sin\varphi,\cos\varphi)$.`, "≈ 1 phút") +
      BEST(R`Đề đã cho <b>công thức tọa độ</b> ⇒ Cách 2 (đọc theo dòng). Đề chỉ mô tả bằng lời (“quay”, “đối xứng”, “chiếu”) ⇒ Cách 1 hoặc 3: tìm ảnh của $e_1,e_2$.`) +
      MEO(R`Kiểm tra nhanh: nhân $A$ với $(1,0)$ phải ra $f(1,0)$.`, R`Ma trận quay có $\det=\cos^2\varphi+\sin^2\varphi=1$; cột 2 là cột 1 “xoay $90^\circ$”: $(a,b)\to(-b,a)$.`),
    d3: K(1, "Pháp tuyến: trừ hai lần hình chiếu", "Vector lớp 10 · Ch. IV §2.2", R`$y=\sqrt3x\iff\sqrt3x-y=0$, $n=(\sqrt3,-1)$, $f(v)=v-2\frac{n\cdot v}{n\cdot n}n$ ⇒ $f(e_1)=\big(-\frac12,\frac{\sqrt3}2\big)$, $f(e_2)=\big(\frac{\sqrt3}2,\frac12\big)$.`, "≈ 3 phút") +
      K(2, R`Công thức góc $2\theta$`, "Lượng giác lớp 10–11", R`Đường thẳng qua gốc tạo góc $\theta$ với $Ox$ ⇒ ma trận đối xứng $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$. Ở đây $\tan\theta=\sqrt3$, $\theta=60^\circ$, $2\theta=120^\circ$.`, "≈ 30 giây") +
      K(3, "Hợp ba phép biến đổi", "Ch. IV §2.3 (ma trận của hợp = tích)", R`Quay về $Ox$, đối xứng qua $Ox$, quay lại: $S=R_{\theta}\begin{pmatrix}1&0\\0&-1\end{pmatrix}R_{-\theta}$ với $\theta=60^\circ$ — ra cùng kết quả (đã kiểm SymPy).`, "≈ 4 phút") +
      BEST(R`Góc đẹp ($30^\circ,45^\circ,60^\circ$…) ⇒ Cách 2. Đường thẳng hệ số bất kỳ (ví dụ $3x-4y=0$) ⇒ Cách 1. Cách 3 chỉ để hiểu vì sao công thức đúng.`) +
      MEO(R`Thử lại trong 10 giây: vector chỉ phương $(1,\sqrt3)$ phải <b>đứng yên</b>, pháp tuyến $(\sqrt3,-1)$ phải <b>đổi dấu</b>.`, R`Ma trận đối xứng có $A^2=I$, $\det A=-1$, đối xứng qua đường chéo ($A={}^tA$).`),
    d4: K(1, "Đặt ẩn các giá trị trên cơ sở chính tắc", "Ch. IV §2.1", R`$f(a,b,c)=pa+qb+rc$; thay 3 vector: $p+r=1$, $q-2r=-1$, $-p-q=3$ ⇒ $p=4$, $q=-7$, $r=-3$.`, "≈ 2 phút") +
      K(2, "Phân tích theo cơ sở đã cho", "Ch. III tọa độ · Ch. IV §2.1", R`Viết $(a,b,c)=\alpha v_1+\beta v_2+\gamma v_3$, giải $\alpha,\beta,\gamma$ theo $a,b,c$ (hệ có vế phải chữ), rồi $f=\alpha\cdot1+\beta\cdot(-1)+\gamma\cdot3$. Đúng nhưng dài.`, "≈ 5 phút") +
      K(3, R`Ma trận: $A=F\,V^{-1}$`, "Ch. II nghịch đảo · Ch. IV §2.2", R`$V$ có cột $v_j$, $F$ có cột $f(v_j)$: $AV=F$ ⇒ $A=FV^{-1}$. Ở đây $V^{-1}=\begin{pmatrix}2&-2&-1\\1&-1&-1\\1&-2&-1\end{pmatrix}$, $(1\ \ -1\ \ 3)V^{-1}=(4\ \ -7\ \ -3)$.`, "≈ 5 phút") +
      K(4, "Gauss–Jordan theo dòng", "Ch. II", R`Khử $\left(\begin{array}{ccc|c}1&0&1&1\\0&1&-2&-1\\-1&-1&0&3\end{array}\right)\to\left(\begin{array}{ccc|c}1&0&0&4\\0&1&0&-7\\0&0&1&-3\end{array}\right)$: cột cuối là $f(e_1),f(e_2),f(e_3)$.`, "≈ 3 phút") +
      BEST(R`Đích là $\mathbb R$ (phiếm hàm) ⇒ Cách 1: ba phương trình ba ẩn rất dễ thế. Đích $\mathbb R^m$ với $m\ge2$ ⇒ Cách 4 (một lần khử ra mọi $f(e_j)$).`) +
      MEO(R`Trước khi giải, kiểm $\det(v_1,v_2,v_3)=-1\neq0$ để chắc là cơ sở (nếu bằng 0, $f$ có thể không tồn tại hoặc không duy nhất).`, R`Thử lại bằng cách thay ba vector vào $4a-7b-3c$: $4-3=1$ ✔, $-7+6=-1$ ✔, $-4+7=3$ ✔.`),
    d5: K(1, "Gauss theo dòng một lần", "Ch. II · Ch. IV §1.3", R`$\to\begin{pmatrix}2&1&2\\0&1&-1\\0&0&0\end{pmatrix}$: hạng 2; Ker từ nghiệm $x_2=x_3=t$, $x_1=-\frac32t$ ⇒ $L((-3,2,2))$; Im = cột 1, 2 của $A$ <b>gốc</b>.`, "≈ 3 phút") +
      K(2, R`Im bằng Gauss trên $\,{}^tA$`, "Ch. III (hạng dòng = hạng cột)", R`Khử $\,{}^tA$ ra các dòng $(1,0,-1)$, $(0,1,2)$ ⇒ một cơ sở khác của $\operatorname{Im}f$, dạng bậc thang “đẹp”.`, "≈ 3 phút") +
      K(3, "Định thức + tích có hướng", "Ch. V (hạng = cấp định thức con) · Ch. I", R`$\det A=0$ và $\begin{vmatrix}2&1\\2&2\end{vmatrix}=2\neq0$ ⇒ hạng 2 ⇒ $\dim\operatorname{Ker}=1$. Ker vuông góc với mọi dòng ⇒ $\operatorname{Ker}f=L(d_1\times d_2)=L\big((2,1,2)\times(2,2,1)\big)=L((-3,2,2))$.`, "≈ 1 phút") +
      BEST(R`Ma trận $3\times3$ (hoặc $2\times3$) hạng 2: Cách 3 cho Ker trong 1 phút, rồi Im lấy hai cột không cùng phương. Ma trận lớn hơn: Cách 1.`) +
      MEO(R`$\dim\operatorname{Ker}f$ = số <b>cột</b> − hạng (không phải số dòng).`, R`Bẫy: cơ sở của Im phải lấy cột của $A$ <b>gốc</b>, không lấy cột của ma trận đã khử.`, R`Thử lại: $A(-3,2,2)^T=(0,0,0)$.`),
    d6: K(1, "Ker trước, rồi định lý số chiều", "Ch. IV §1.3", R`$P(X+h)=P(X+k)$ ⇒ $P$ “tuần hoàn” chu kỳ $h-k\neq0$ ⇒ $P$ hằng ⇒ $\dim\operatorname{Ker}=1$ ⇒ $\operatorname{rank}=3$ ⇒ toàn ánh.`, "≈ 3 phút") +
      K(2, R`Ma trận $3\times4$`, "Ch. IV §2.2 · Ch. II", R`Theo cơ sở chính tắc: $\begin{pmatrix}0&h-k&h^2-k^2&h^3-k^3\\0&0&2(h-k)&3(h^2-k^2)\\0&0&0&3(h-k)\end{pmatrix}$ — bậc thang, hạng 3 vì $h\neq k$.`, "≈ 5 phút") +
      K(3, "Ảnh có bậc 0, 1, 2 + đếm số chiều", "Ch. III (đa thức khác bậc thì ĐLTT)", R`$f(X)=h-k\neq0$ (bậc 0), $f(X^2)=2(h-k)X+\dots$ (bậc 1), $f(X^3)=3(h-k)X^2+\dots$ (bậc 2) ⇒ ba ảnh ĐLTT ⇒ $\operatorname{Im}f=\mathbb R_2[X]$. Rồi $\dim\operatorname{Ker}=4-3=1$, mà mọi hằng số thuộc Ker ⇒ Ker = đa thức hằng.`, "≈ 2 phút") +
      BEST(R`Cách 3: không cần lập luận tuần hoàn, không cần tính hết hệ số — chỉ cần hệ số cao nhất.`) +
      MEO(R`Mẹo “tìm một phần tử hiển nhiên thuộc Ker + đếm số chiều”: nếu đã biết $\dim\operatorname{Ker}=1$ và một vector khác 0 thuộc Ker thì xong.`, R`$\dim\mathbb R_n[X]=n+1$ (bẫy hay quên $+1$).`),
    d7: K(1, R`Tọa độ trực tiếp theo $\mathcal B'$`, "Ch. III tọa độ · Ch. IV §2.2", R`Công thức một lần: $(u,v)=\frac{u+v}2(1,1)+\frac{u-v}2(1,-1)$. $f(b_1)=(0,2)\to(1,-1)$, $f(b_2)=f(b_3)=(1,1)\to(1,0)$.`, "≈ 2 phút") +
      K(2, R`Sơ đồ Gauss–Jordan $(\mathcal B'\mid f(\mathcal B))$`, "Ch. IV §2.2", R`Khử $\left(\begin{array}{cc|ccc}1&1&0&1&1\\1&-1&2&1&1\end{array}\right)\to(I\mid M)$.`, "≈ 2 phút") +
      K(3, R`Công thức $M=Q^{-1}AP$`, "Ch. IV §2.3", R`$Q$ có cột $(1,1),(1,-1)$, $Q^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$; $AP$ chính là các $f(b_j)$ xếp cột.`, "≈ 3 phút") +
      BEST(R`$\mathcal B'$ có 2 vector ⇒ Cách 1 (tìm công thức tọa độ một lần, dùng cho mọi cột). $\mathcal B'$ có 3 vector ⇒ Cách 2.`) +
      MEO(R`Các cột của $AP$ chính là $f(b_j)$ — không cần tính riêng.`, R`$f(b_2)=f(b_3)$ ⇒ hai cột của $M$ giống nhau — tự kiểm tra được.`, R`Quy ước giáo trình $M_{\mathcal B}^{\mathcal B'}$: dưới = nguồn, trên = đích.`),
    d8: K(1, "Ảnh từng đơn thức", "Ch. IV §2.2 ví dụ f", R`$f(X^j)=2X^j+X^{j+1}$, xếp tọa độ thành cột ⇒ ma trận $5\times4$.`, "≈ 2 phút") +
      K(2, "Tính tổng quát rồi đọc theo dòng", "Ch. 0 đồng nhất hệ số", R`$f(a_0+a_1X+a_2X^2+a_3X^3)=2a_0+(a_0+2a_1)X+(a_1+2a_2)X^2+(a_2+2a_3)X^3+a_3X^4$ ⇒ dòng $i$ = hệ số của $a_0..a_3$.`, "≈ 2 phút") +
      K(3, "Ker bằng bậc đa thức", "Ch. 0", R`$(X+2)P=0$, $X+2\neq0$ ⇒ $P=0$. Hoặc: hạng ma trận = 4 (bốn dòng cuối tam giác, chéo 1).`, "≈ 20 giây") +
      BEST(R`Ma trận: Cách 1. Ker: Cách 3 (một dòng).`) +
      MEO(R`Ma trận của “nhân với $X+c$” luôn có dạng hai đường chéo: $c$ trên đường chéo chính, 1 ngay dưới.`, R`$\dim\mathbb R_3[X]=4\lt5=\dim\mathbb R_4[X]$ ⇒ đơn ánh nhưng không thể toàn ánh.`),
    d9: K(1, "Ma trận chéo", "Ch. IV §2.2, §2.3", R`$D(e^{kx})=ke^{kx}$ ⇒ $M(D)=\operatorname{diag}(1,2,3)$ khả nghịch ⇒ $M(D^{-1})=\operatorname{diag}(1,\frac12,\frac13)$ ⇒ $D^{-1}(e^{2x})=\frac12e^{2x}$.`, "≈ 2 phút") +
      K(2, "Ker = 0 + cùng số chiều", "Ch. IV Hệ quả định lý số chiều", R`$ae^x+2be^{2x}+3ce^{3x}=0$ ⇒ $a=b=c=0$ ⇒ đơn ánh; $V\to V$ cùng chiều ⇒ song ánh.`, "≈ 2 phút") +
      K(3, "Đoán nguyên hàm rồi thử", "Lớp 12", R`Cần $g\in V$ với $g'=e^{2x}$: $g=\frac12e^{2x}$ ✔. Vì $D$ song ánh nên $g$ là duy nhất.`, "≈ 20 giây") +
      BEST(R`Cách 1 làm được cả hai ý (khả nghịch + tính $D^{-1}$) chỉ trong một bước; dùng Cách 3 để thử lại.`) +
      MEO(R`Bẫy: không viết $D^{-1}(e^{2x})=\frac12e^{2x}+C$ — hằng số $C\neq0$ không thuộc $V$.`, R`Nghịch đảo ma trận chéo = nghịch đảo từng phần tử trên đường chéo.`),
    d10: K(1, R`Tính $f(c_j)$ trực tiếp`, "Ch. IV §2.2", R`$f(1,1)=(2,2)=2c_1$, $f(1,2)=(3,6)=3c_2$ ⇒ đọc ngay $\begin{pmatrix}2&0\\0&3\end{pmatrix}$.`, "≈ 1 phút") +
      K(2, R`$P^{-1}AP$`, "Ch. IV §2.3 · Ch. V phụ hợp", R`$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ (công thức $2\times2$), nhân ba ma trận.`, "≈ 3 phút") +
      K(3, R`Gauss–Jordan $(P\mid AP)\to(I\mid P^{-1}AP)$`, "Ch. II · Ch. IV §2.2", R`Không cần $P^{-1}$: khử $\left(\begin{array}{cc|cc}1&1&2&3\\1&2&2&6\end{array}\right)$.`, "≈ 2 phút") +
      BEST(R`Luôn tính $f(c_j)$ trước (Cách 1): nếu $f(c_j)$ là bội của $c_j$ thì đọc thẳng ma trận chéo. Nếu không, $n=2$ ⇒ Cách 2; $n\ge3$ ⇒ Cách 3.`) +
      MEO(R`$f(c)=\lambda c$ ⇒ cột tương ứng là $\lambda$ ở vị trí của $c$, còn lại 0.`, R`$P^{-1}AP$ giữ nguyên vết và định thức: $1+4=2+3$, $4+2=6=2\cdot3$ ✔.`),
    d11: K(1, "Gauss + Kronecker–Capelli", "Ch. IV §1.4 · Ch. II", R`$\operatorname{rank}A=\operatorname{rank}(A\ b)=2$ ⇒ có nghiệm; $x_0=(2,1,0)$, $S_0=L((-2,1,1))$.`, "≈ 3 phút") +
      K(2, "Hình học: giao hai mặt phẳng", "Ch. I", R`Pháp tuyến $(1,1,1)$, $(1,-1,3)$ không cùng phương ⇒ hai mặt phẳng cắt nhau theo một đường thẳng; chỉ phương $=n_1\times n_2=(4,-2,-2)\parallel(-2,1,1)$.`, "≈ 1 phút") +
      K(3, "Cramer cho nghiệm riêng", "Ch. V", R`Cho $x_3=0$: $x_1+x_2=3$, $x_1-x_2=1$, $\Delta=-2$ ⇒ $x_1=2$, $x_2=1$.`, "≈ 1 phút") +
      BEST(R`Cách 1 để trình bày (đề yêu cầu cấu trúc nghiệm); dùng tích có hướng (Cách 2) để có ngay $S_0$ và thử lại.`) +
      MEO(R`Số chiều tập nghiệm $=n-\operatorname{rank}A$; $S_0=\operatorname{Ker}A$.`, R`Thử lại nghiệm riêng bằng cách thay vào cả hai phương trình.`),
    d12: K(1, "So sánh số chiều", "Ch. IV Định lý 1.5", R`$\dim\mathbb R_3[X]=4=\dim Mat_{\mathbb R}(2,2)$ ⇒ đẳng cấu.`, "≈ 10 giây") +
      K(2, "Chỉ ra đẳng cấu cụ thể", "Ch. IV §1.5", R`$a_0+a_1X+a_2X^2+a_3X^3\mapsto\begin{pmatrix}a_0&a_1\\a_2&a_3\end{pmatrix}$: tuyến tính, Ker = 0, cùng chiều ⇒ song ánh.`, "≈ 2 phút") +
      K(3, "Qua tọa độ", "Ch. III", R`Mọi không gian $n$ chiều đẳng cấu $K^n$ (ánh xạ tọa độ); hai không gian cùng đẳng cấu $\mathbb R^4$ ⇒ đẳng cấu với nhau.`, "≈ 1 phút") +
      BEST(R`Đề hỏi “có đẳng cấu không” ⇒ Cách 1. Đề yêu cầu “chỉ ra một đẳng cấu” ⇒ Cách 2. $\dim L(\mathbb R^3,\mathbb R^2)=3\cdot2=6$ vì $L(\mathbb R^3,\mathbb R^2)\cong Mat(2,3)$ (§2.3).`) +
      MEO(R`Bảng số chiều: $K^n\to n$; $K_n[X]\to n+1$; $Mat(m,n)\to mn$; $L(V,V')\to\dim V\cdot\dim V'$; $V^*\to\dim V$.`),
    d13: K(1, "Nhân ma trận khả nghịch không đổi hạng", "Ch. IV §2.4", R`$\operatorname{rank}(AP)=\operatorname{rank}A$, $\operatorname{rank}(P^{-1}(AP))=\operatorname{rank}(AP)$ ⇒ 2.`, "≈ 1 phút") +
      K(2, "Cùng một ánh xạ, khác cơ sở", "Ch. IV §2.3", R`$P^{-1}AP$ là ma trận của <b>cùng</b> $L_A$ trong cơ sở là các cột của $P$; hạng $=\dim\operatorname{Im}L_A$ không phụ thuộc cơ sở ⇒ 2.`, "≈ 20 giây") +
      K(3, "Bất đẳng thức hạng", "Bài bổ sung x6", R`$\operatorname{rank}(P^{-1}AP)\le\operatorname{rank}A$ và $A=P(P^{-1}AP)P^{-1}$ ⇒ $\operatorname{rank}A\le\operatorname{rank}(P^{-1}AP)$.`, "≈ 1 phút") +
      BEST(R`Cách 2 — một câu là xong, lại dễ nhớ.`) +
      MEO(R`Hạng, định thức, vết là “bất biến” khi đổi $A\to P^{-1}AP$.`),
    d14: K(1, R`Dòng của $P^{-1}$`, "Ch. IV §3.2 · Ch. V phụ hợp", R`$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ ⇒ $e_1^*=2x-y$, $e_2^*=-x+y$.`, "≈ 1 phút") +
      K(2, "Đặt ẩn và giải", "Ch. IV §3.2", R`$e_1^*(x,y)=px+qy$: $e_1^*(e_1)=p+q=1$, $e_1^*(e_2)=p+2q=0$ ⇒ $p=2$, $q=-1$; tương tự cho $e_2^*$.`, "≈ 3 phút") +
      K(3, R`Gauss–Jordan $(P\mid I)$`, "Ch. II", R`Khử $(P\mid I)\to(I\mid P^{-1})$; dành cho cơ sở 3 vector trở lên.`, "≈ 3 phút") +
      BEST(R`Cơ sở 2 vector ⇒ Cách 1 với công thức nghịch đảo $2\times2$. Cơ sở 3 vector ⇒ Cách 3.`) +
      MEO(R`Thử lại bằng $e_i^*(e_j)=\delta_{ij}$: 4 phép thử.`, R`Bẫy: $e_i^*$ là <b>dòng</b> của $P^{-1}$, không phải cột.`),

    /* ===================== BÀI TẬP TỰ LUẬN ===================== */
    e1: TT.dn() + TT.ax() + TT.pv() +
      BEST(R`Quét nhanh cả 6 ý: a) thử $f(O)=a\neq O$ ⇒ loại; b), c), d), e) dùng Cách 2 (viết ma trận $-I_n$, $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $kI_n$, ma trận quay); f) mỗi hàm một phản ví dụ số ($\alpha=2$ cho $xy$, $x=y=(\frac\pi2,0)$ cho $\sin x$, $\alpha=-1$ cho $e^x\ln(1+|y|)$).`) +
      MEO(R`Phép quay: $\varphi$ là <b>hằng số</b>, nên $x\cos\varphi-y\sin\varphi$ vẫn là bậc nhất theo $x,y$.`, R`Với $|y|$, thử $\alpha=-1$ là “bắt” được ngay; với $\sin$, thử cộng hai vector.`, R`Bẫy: tịnh tiến theo $a=O$ thì lại tuyến tính (là $\mathrm{id}$) — ghi rõ điều kiện $a\neq O$.`),
    e2: K(1, R`Cột $j$ = $f(e_j)$`, "Ch. IV §2.2", R`Tính ảnh các vector đơn vị, xếp cột.`, "≈ 1 phút / ánh xạ") +
      K(2, "Đọc theo dòng", "Ch. IV ví dụ 1.2b", R`Dòng $i$ = hệ số của $x_1,\dots,x_n$ trong tọa độ thứ $i$ của $f(x)$.`, "≈ 15 giây / ánh xạ") +
      BEST(R`Cả 4 ánh xạ b)–e) đã có công thức tọa độ ⇒ Cách 2. $f(x)=-x$, $kx$ viết gọn $-I_n$, $kI_n$ (không cần viết từng phần tử).`) +
      MEO(R`Thử lại: nhân $A$ với $(1,1,\dots)$ phải ra $f(1,1,\dots)$.`, R`Ma trận của phép vị tự tỉ số $k$ là $kI_n$ — không phụ thuộc cơ sở.`),
    e3: K(1, "Hai chiều, dùng cơ sở chính tắc", "Ch. IV §1.2, §2.2", R`(⇐) phân phối của phép nhân ma trận. (⇒) $x=\sum x_je_j$ ⇒ $f(x)=\sum x_jf(e_j)=AX$ với $A=(f(e_1)\cdots f(e_n))$.`, "≈ 4 phút") +
      K(2, "Chiều (⇒) bằng tính duy nhất (mục 2.1)", "Ch. IV §2.1", R`$f$ và $L_A$ (với $A=(f(e_1)\cdots f(e_n))$) là hai ánh xạ tuyến tính trùng nhau trên cơ sở chính tắc ⇒ trùng nhau (ánh xạ tuyến tính xác định duy nhất bởi ảnh của một cơ sở).`, "≈ 2 phút") +
      BEST(R`Chiều (⇐) luôn viết 1 dòng như Cách 1. Chiều (⇒): Cách 2 gọn nhất nếu trích đúng mục 2.1; nếu sợ bị trừ điểm vì “dùng kết quả lớn” thì viết Cách 1 (chỉ thêm 2 dòng).`) +
      MEO(R`Câu thần chú: “nhân ma trận với cột = tổ hợp tuyến tính các cột với hệ số là các tọa độ”.`),
    e4: K(1, "Kiểm (L) cho từng phép toán", "Ch. IV §1.2 · Lớp 11–12", R`$(\alpha f+\beta g)'=\alpha f'+\beta g'$; $\int(\alpha f+\beta g)=\alpha\int f+\beta\int g$. Chọn nguồn đóng với tổ hợp tuyến tính, đích chứa được kết quả.`, "≈ 3 phút") +
      K(2, "Qua ma trận trên đa thức", "Ch. IV §2.2", R`Trên $K_n[X]$: $D(X^k)=kX^{k-1}$ cho ma trận cụ thể ⇒ $D=L_A$ trong tọa độ ⇒ tuyến tính (tương tự cho nguyên hàm $X^k\mapsto\frac{X^{k+1}}{k+1}$).`, "≈ 3 phút") +
      BEST(R`Cách 1 và nêu 3–4 cặp không gian: $C^1[a,b]\to C[a,b]$, $K_n[X]\to K_{n-1}[X]$, $C[a,b]\to\mathbb R$ (tích phân xác định), $C[a,b]\to C^1[a,b]$ (tích phân cận trên thay đổi).`) +
      MEO(R`Bẫy: đạo hàm <b>không</b> xác định trên $C[a,b]$ (hàm liên tục chưa chắc khả vi) — nguồn phải là $C^1[a,b]$.`, R`Bẫy: nguyên hàm “$+C$” tùy ý thì không còn là ánh xạ — phải cố định hằng số (lấy $C=0$ hoặc dùng $\int_a^x$).`),
    e5: K(1, R`Tính trực tiếp $L(\alpha f+\beta g)$`, "Ch. IV §1.1", R`$(\alpha f+\beta g)^{(k)}=\alpha f^{(k)}+\beta g^{(k)}$ ⇒ nhân $a_k$ rồi cộng theo $k$.`, "≈ 3 phút") +
      K(2, "Lắp ghép từ các ánh xạ tuyến tính", "Ch. IV §1.1, §2.3", R`$L=\sum_kM_{a_k}\circ D^k$ với $D^k$ (đạo hàm cấp $k$) và $M_{a_k}$ (nhân với $a_k$) tuyến tính; hợp và tổng của ánh xạ tuyến tính là tuyến tính.`, "≈ 2 phút") +
      BEST(R`Cách 1 an toàn khi chấm (mọi bước nhìn thấy được). Cách 2 ngắn hơn nhưng phải nêu đủ 3 ý: $D^k$ tuyến tính, $M_{a_k}$ tuyến tính, hợp/tổng giữ tuyến tính.`) +
      MEO(R`Bẫy đề: ghi “$a_1,\dots,a_n$” nhưng công thức có $a_0$ — nên ghi chú “hiểu là $a_0,\dots,a_n\in C[a,b]$”.`, R`Đừng quên chứng minh $L(f)\in C[a,b]$ (ánh xạ xác định) trước khi kiểm (L).`),
    e6: K(1, "Ma trận chéo", "Ch. IV §2.2, §2.3", R`$M(D)=\operatorname{diag}(1,2,3)$, $\det=6\neq0$ ⇒ khả nghịch; $M(D^{-1})=\operatorname{diag}(1,\frac12,\frac13)$.`, "≈ 3 phút") +
      K(2, "Ker = 0 + cùng số chiều", "Ch. IV Hệ quả định lý số chiều", R`$D(ae^x+be^{2x}+ce^{3x})=0$ ⇒ $a=2b=3c=0$ (vì ĐLTT) ⇒ đơn ánh ⇒ song ánh ($V\to V$).`, "≈ 2 phút") +
      K(3, "Đoán nguyên hàm trong V rồi thử", "Lớp 12", R`$\big(\frac1ke^{kx}\big)'=e^{kx}$ và $\frac1ke^{kx}\in V$ ⇒ $D^{-1}(e^{kx})=\frac1ke^{kx}$ (duy nhất vì $D$ song ánh).`, "≈ 30 giây") +
      BEST(R`Cách 1: một ma trận trả lời cả hai câu hỏi. Ghi thêm Cách 3 làm phép thử ở cuối.`) +
      MEO(R`Bẫy: $D^{-1}(e^{x})\neq e^x+C$ với $C\neq0$ vì hàm hằng không thuộc $V$.`, R`Cơ sở gồm $e^{kx}$ làm ma trận đạo hàm thành chéo — đây là “cơ sở riêng” của phép đạo hàm.`),
    e7: K(1, "Đặt ẩn các giá trị trên cơ sở chính tắc", "Ch. IV §2.1", R`a) $f(a,b,c)=pa+qb+rc$, giải hệ ⇒ $4a-7b-3c$.`, "≈ 2 phút") +
      K(2, "Phân tích theo cơ sở đã cho", "Ch. III tọa độ", R`b) $(x,y)=(3x-2y)(1,1)+(y-x)(2,3)$ ⇒ $T(x,y)=(3x-2y)(-1,1)+(y-x)(1,2)=(-4x+3y,\ x)$.`, "≈ 3 phút") +
      K(3, R`$A=F\,V^{-1}$`, "Ch. II · Ch. V phụ hợp", R`b) $V=\begin{pmatrix}1&2\\1&3\end{pmatrix}$, $V^{-1}=\begin{pmatrix}3&-2\\-1&1\end{pmatrix}$, $A=\begin{pmatrix}-1&1\\1&2\end{pmatrix}V^{-1}=\begin{pmatrix}-4&3\\1&0\end{pmatrix}$.`, "≈ 1,5 phút") +
      K(4, "Gauss–Jordan theo dòng", "Ch. II", R`a) $\left(\begin{array}{ccc|c}1&0&1&1\\0&1&-2&-1\\-1&-1&0&3\end{array}\right)\to\left(\begin{array}{ccc|c}1&0&0&4\\0&1&0&-7\\0&0&1&-3\end{array}\right)$.`, "≈ 3 phút") +
      BEST(R`a) Cách 1 (đích $\mathbb R$, ba phương trình dễ thế). b) Cách 3: nghịch đảo $2\times2$ bằng công thức $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ rồi một phép nhân — nhanh nhất.`) +
      MEO(R`Luôn thử lại trên các vector đã cho: $T(2,3)=(-8+9,\ 2)=(1,2)$ ✔.`, R`Kiểm $\det\neq0$ trước để chắc là cơ sở.`, TT.inv2),
    e8: K(1, R`Tọa độ trực tiếp theo $\mathcal B'$`, "Ch. III · Ch. IV §2.2", R`Công thức $(u,v)\to\big(\frac{u+v}2,\frac{u-v}2\big)$ áp vào $f(b_1),f(b_2),f(b_3)$.`, "≈ 2 phút / ý") +
      K(2, R`Sơ đồ Gauss–Jordan $(\mathcal B'\mid f(\mathcal B))$`, "Ch. IV §2.2", R`Khử một lần cho cả 3 cột.`, "≈ 2 phút / ý") +
      K(3, R`$M=Q^{-1}(AP)$`, "Ch. IV §2.3", R`$Q^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$; b) $AP=\begin{pmatrix}2&2&2\\5&4&3\end{pmatrix}$ ⇒ $M=\begin{pmatrix}\frac72&3&\frac52\\-\frac32&-1&-\frac12\end{pmatrix}$.`, "≈ 2 phút / ý") +
      BEST(R`Vì có <b>hai</b> ánh xạ a), b) cùng cặp cơ sở: tìm công thức tọa độ (hoặc $Q^{-1}$) <b>một lần</b> rồi dùng lại — Cách 1/3. Ma trận chính tắc thì đọc theo dòng.`) +
      MEO(R`$(1,1)$ và $(1,-1)$ vuông góc ⇒ tọa độ = tích vô hướng chia bình phương độ dài: $\frac{(u,v)\cdot(1,1)}2$, $\frac{(u,v)\cdot(1,-1)}2$.`, R`Kiểm một cột: $\frac72(1,1)-\frac32(1,-1)=(2,5)=f(0,1,1)$ ✔.`),
    e9: K(1, R`Nhìn hình ảnh của $e_1,e_2$`, "Hình học lớp 10", R`a) $Ox$: $(x,y)\to(x,-y)$; b) $Oy$: $(x,y)\to(-x,y)$; c) $y=x$: $(x,y)\to(y,x)$.`, "≈ 10 giây / ý") +
      K(2, "Pháp tuyến: trừ hai lần hình chiếu", "Vector lớp 10", R`d) $n=(\sqrt3,-1)$: $f(v)=v-\frac{2\,n\cdot v}4n$.`, "≈ 3 phút") +
      K(3, R`Công thức góc $2\theta$`, "Lượng giác", R`d) $\theta=60^\circ$ ⇒ $\begin{pmatrix}\cos120^\circ&\sin120^\circ\\\sin120^\circ&-\cos120^\circ\end{pmatrix}=\begin{pmatrix}-\frac12&\frac{\sqrt3}2\\\frac{\sqrt3}2&\frac12\end{pmatrix}$.`, "≈ 30 giây") +
      K(4, "Hợp quay – đối xứng – quay", "Ch. IV §2.3", R`$R_{60^\circ}S_{Ox}R_{-60^\circ}$ cho cùng ma trận.`, "≈ 4 phút") +
      BEST(R`a)–c) Cách 1; d) Cách 3 (góc đẹp $60^\circ$). Công thức góc cũng cho lại a) ($\theta=0$), b) ($\theta=90^\circ$), c) ($\theta=45^\circ$) — dùng để thử.`) +
      MEO(R`Thử d): $A(1,\sqrt3)^T=(1,\sqrt3)^T$ (điểm trên đường thẳng đứng yên) ✔.`, R`Mọi phép đối xứng trục: $\det=-1$, $A^2=I$, ma trận đối xứng.`),
    e10: K(1, R`Tọa độ trực tiếp theo $\mathcal C$`, "Ch. III", R`Giải $a(1,1,0)+b(0,1,1)+c(1,0,1)=(u,v,w)$ một lần: $a=\frac{u+v-w}2$, $b=\frac{-u+v+w}2$, $c=\frac{u-v+w}2$, rồi áp vào $f(c_j)$.`, "≈ 5 phút") +
      K(2, R`$P^{-1}AP$ với $P^{-1}$ bằng phụ hợp`, "Ch. V §phụ hợp · Ch. IV §2.3", R`$\det P=2$, $\operatorname{adj}P=\begin{pmatrix}1&1&-1\\-1&1&1\\1&-1&1\end{pmatrix}$ (9 định thức con $2\times2$) ⇒ $P^{-1}=\frac12\operatorname{adj}P$, rồi nhân $P^{-1}(AP)$.`, "≈ 6 phút") +
      K(3, R`$P^{-1}AP$ với $P^{-1}$ bằng Gauss–Jordan`, "Ch. II", R`Khử $(P\mid I)\to(I\mid P^{-1})$ rồi nhân.`, "≈ 6 phút") +
      K(4, R`Gauss–Jordan $(P\mid AP)\to(I\mid P^{-1}AP)$`, "Ch. II · Ch. IV §2.2", R`$AP=M_{\mathcal C}^{\mathcal B}(f)$ đã có ở ý trước ⇒ khử $(P\mid AP)$ một lần ra luôn $M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&1&1\\0&1&1\\0&0&0\end{pmatrix}$, <b>không cần</b> $P^{-1}$.`, "≈ 4 phút") +
      BEST(R`Làm $M_{\mathcal C}^{\mathcal B}=AP$ trước (chỉ là các $f(c_j)$), rồi Cách 4. Quy tắc chọn cách tìm $P^{-1}$: $2\times2$ ⇒ phụ hợp; $3\times3$ trở lên ⇒ Gauss–Jordan (phụ hợp $3\times3$ cần 9 định thức con, dễ sai dấu).`) +
      MEO(R`$f(c_2)=f(c_3)=(1,2,1)$ ⇒ hai cột cuối giống nhau ⇒ $\det=0$ (khớp với $\det A=0$).`, R`Quy ước $M_{\mathcal C}^{\mathcal B}$: dưới = nguồn $\mathcal C$, trên = đích $\mathcal B$.`, R`Thử nhanh: vết $A=3$ = vết $M_{\mathcal C}^{\mathcal C}=2+1+0$ ✔.`),
    e11: K(1, "Gauss theo dòng một lần", "Ch. II · Ch. IV §1.3", R`Khử $A$: Ker từ nghiệm, Im = các cột trụ của $A$ gốc.`, "≈ 3 phút / ma trận") +
      K(2, R`Im bằng Gauss trên $\,{}^tA$`, "Ch. III", R`(2) cho cơ sở $(1,0,-1),(0,1,2)$; (3) cho $(1,0,-2),(0,1,1)$ — tương đương với đáp án (cùng sinh một không gian).`, "≈ 3 phút") +
      K(3, "Định thức + tích có hướng", "Ch. V · Ch. I", R`(1) $\det=6-6=0$ ⇒ hạng 1 ngay. (2) $\det A=0$, Ker $=L\big((2,1,2)\times(2,2,1)\big)=L((-3,2,2))$.`, "≈ 1 phút") +
      BEST(R`(1) nhìn ra dòng 2 $=-3\cdot$ dòng 1 ⇒ hạng 1 (10 giây). (2) Cách 3. (3) ma trận $3\times4$ ⇒ Cách 1 (Gauss–Jordan về dạng rút gọn để đọc nghiệm).`) +
      MEO(R`Đề cho $f:\mathbb R^m\to\mathbb R^n$ nên số <b>cột</b> của $A$ là số chiều nguồn: $\dim\operatorname{Ker}=$ số cột − hạng.`, R`Bẫy: lấy cột của ma trận đã khử làm cơ sở Im là <b>sai</b>.`, R`Thử lại từng vector của Ker bằng phép nhân $Av=0$.`),
    e12: K(1, R`$f(x)=\sum x_jf(e_j)$`, "Ch. IV §2.1", R`a) $x_1(1,2)+x_2(-1,1)+x_3(2,3)$.`, "≈ 30 giây") +
      K(2, "Giải hệ để tìm Ker", "Ch. II", R`Cộng hai phương trình: $3x_1+5x_3=0$ ⇒ $L((-5,1,3))$.`, "≈ 2 phút") +
      K(3, "Định lý số chiều + tích có hướng", "Ch. IV §1.3 · Ch. I", R`$(1,2),(-1,1)$ không cùng phương ⇒ $\dim\operatorname{Im}=2$ ⇒ $\operatorname{Im}=\mathbb R^2$ và $\dim\operatorname{Ker}=3-2=1$; Ker $=L\big((1,-1,2)\times(2,1,3)\big)=L((-5,1,3))$.`, "≈ 1 phút") +
      BEST(R`Cách 3: đếm số chiều trước, rồi tích có hướng hai dòng của ma trận chuẩn cho Ker trong 30 giây.`) +
      MEO(R`Ma trận $2\times3$ hạng 2: Ker luôn là đường thẳng sinh bởi tích có hướng hai dòng.`, R`Thử: $f(-5,1,3)=(-5-1+6,\ -10+1+9)=(0,0)$ ✔.`),
    e13: K(1, "Ker trước, rồi định lý số chiều", "Ch. IV §1.3", R`$P(Y+d)=P(Y)$, $d=h-k\neq0$ ⇒ $P$ hằng ⇒ $\dim\operatorname{Ker}=1$ ⇒ $\operatorname{rank}=3$.`, "≈ 3 phút") +
      K(2, R`Ma trận $3\times4$`, "Ch. IV §2.2", R`$\begin{pmatrix}0&h-k&h^2-k^2&h^3-k^3\\0&0&2(h-k)&3(h^2-k^2)\\0&0&0&3(h-k)\end{pmatrix}$ — bậc thang, hạng 3.`, "≈ 6 phút") +
      K(3, "Ảnh có bậc 0, 1, 2 + đếm số chiều", "Ch. III", R`$f(X)=h-k$, $f(X^2)=2(h-k)X+(h^2-k^2)$, $f(X^3)=3(h-k)X^2+\dots$ ⇒ bậc 0, 1, 2 khác nhau ⇒ ĐLTT ⇒ $\operatorname{Im}=\mathbb R_2[X]$; $\dim\operatorname{Ker}=1$ và hằng số $\in\operatorname{Ker}$ ⇒ Ker = đa thức hằng.`, "≈ 2 phút") +
      BEST(R`a) kiểm hệ số $X^3$ triệt tiêu + (L) — 1 phút. b) Cách 3 (toàn ánh trước, Ker sau) — không cần lập luận “tuần hoàn” hay tính hết hệ số.`) +
      MEO(R`Hệ đa thức có bậc đôi một khác nhau thì ĐLTT.`, R`Bẫy: quên chứng minh $f(P)$ thực sự thuộc $\mathbb R_2[X]$ (hệ số $X^3$ bằng 0).`),
    e14: K(1, "Định nghĩa + Mệnh đề 1.3", "Ch. IV §1.3, §1.5", R`Đẳng cấu ⇒ đơn ánh ($\operatorname{Ker}=0$) và toàn ánh ($\operatorname{Im}=\mathbb R^n$).`, "≈ 1 phút") +
      K(2, "Qua ma trận", "Ch. II · Ch. IV §2.3", R`$f$ đẳng cấu ⇔ $A$ khả nghịch ⇔ $\operatorname{rank}A=n$ ⇒ $Ax=0$ chỉ có nghiệm 0, các cột sinh $\mathbb R^n$.`, "≈ 1 phút") +
      K(3, "Phản ví dụ cho ý sai", "—", R`c) lấy $f=\mathrm{id}_{\mathbb R^n}$: $\dim\operatorname{Ker}f^{-1}=0\neq n=\dim\operatorname{Im}f$.`, "≈ 20 giây") +
      BEST(R`Ý đúng: trích mệnh đề (Cách 1). Ý sai: một phản ví dụ cụ thể (Cách 3) — đủ điểm.`) +
      MEO(R`Với đẳng cấu: $\operatorname{Ker}f=\operatorname{Ker}f^{-1}=\{O\}$, $\operatorname{Im}f=\operatorname{Im}f^{-1}=$ cả không gian.`),
    e15: K(1, "Ảnh từng đơn thức", "Ch. IV §2.2", R`$f(X^j)=2X^j+X^{j+1}$ ⇒ ma trận hai đường chéo $5\times4$.`, "≈ 2 phút") +
      K(2, "Tổng quát rồi đọc theo dòng", "Ch. 0", R`$f(\sum a_jX^j)=2a_0+(a_0+2a_1)X+(a_1+2a_2)X^2+(a_2+2a_3)X^3+a_3X^4$.`, "≈ 2 phút") +
      K(3, "Ker bằng bậc / ước của 0", "Ch. 0", R`$P\neq0$ ⇒ $\deg((X+2)P)=\deg P+1\ge1$ ⇒ $f(P)\neq0$.`, "≈ 20 giây") +
      K(4, "Ker bằng hạng ma trận", "Ch. II", R`Bốn dòng cuối là ma trận tam giác dưới với đường chéo 1 ⇒ hạng 4 ⇒ $\operatorname{Ker}=0$.`, "≈ 1 phút") +
      BEST(R`b) Cách 1; c) Cách 3 (một dòng), nêu thêm Cách 4 nếu muốn khớp với ma trận vừa tìm.`) +
      MEO(R`$\dim$ nguồn $4\lt5=\dim$ đích ⇒ không thể toàn ánh — câu hỏi phụ hay gặp.`),
    e16: K(1, "Ảnh từng đơn thức", "Ch. IV §2.2", R`$f(1)=-2+X$, $f(X)=-2X+X^2$, $f(X^2)=X^3$.`, "≈ 2 phút") +
      K(2, "Ker bằng đồng nhất hệ số", "Ch. 0", R`$-2a_0=0$, $a_0-2a_1=0$, $a_1=0$, $a_2=0$ ⇒ $P=0$.`, "≈ 1 phút") +
      K(3, "Ker bằng bậc", "Ch. 0", R`Nếu $\deg P=d$ thì $XP$ có bậc $d+1$ còn $X^2P''-2P$ có bậc $\le d$ ⇒ $\deg f(P)=d+1$ ⇒ $f(P)\neq0$.`, "≈ 20 giây") +
      BEST(R`Ma trận: Cách 1. Ker: Cách 3 (một câu, không cần tính).`) +
      MEO(R`Bẫy: đề có $-2P$ (không phải $-2P'$ như ví dụ 2.2f) — đọc kỹ đề.`, R`$f(X^2)=2X^2-2X^2+X^3=X^3$: hai số hạng triệt tiêu, dễ tính nhầm.`),
    e17: K(1, "Áp $f$ vào hệ thức tuyến tính", "Ch. IV §1.1", R`b) $\sum\lambda_iv_i=O\Rightarrow\sum\lambda_if(v_i)=O$; c) ngược lại nhờ $\operatorname{Ker}f=\{O\}$.`, "≈ 2 phút") +
      K(2, "Định lý số chiều", "Ch. IV §1.3", R`d) $\dim\operatorname{Ker}\ge\dim V-\dim V'>0$; e) $\dim\operatorname{Im}\le\dim V\lt\dim V'$.`, "≈ 1 phút") +
      K(3, "Qua hạng ma trận", "Ch. II", R`Ma trận $m\times n$ có hạng $\le\min(m,n)$: d) hạng $\le\dim V'\lt n$ ⇒ $Ax=0$ có nghiệm khác 0; e) hạng $\le n\lt m$ ⇒ cột không sinh $K^m$.`, "≈ 1 phút") +
      K(4, "Phản ví dụ", "—", R`a) $f=0$ biến mọi hệ thành hệ PTTT.`, "≈ 10 giây") +
      BEST(R`Mỗi ý 3–4 dòng: ý sai đưa phản ví dụ ($f=0$), ý đúng dùng Cách 1 hoặc 2. g) dùng $M(f^{-1})M(f)=M(\mathrm{id})=I$.`) +
      MEO(R`Ánh xạ $0$ và phép chiếu là hai “phản ví dụ vạn năng”.`, R`Đề nhảy từ e) sang g) — không có ý f).`),
    lt1: K(1, "Trừ hai lần hình chiếu lên pháp tuyến", "Vector lớp 10", R`$f(x)=x-2\frac{ax_1+bx_2}{a^2+b^2}(a,b)$.`, "≈ 3 phút") +
      K(2, R`Công thức góc $2\theta$`, "Lượng giác", R`Chỉ phương $(b,-a)$, $\tan\theta=-\frac ab$ ⇒ $\cos2\theta=\frac{1-\tan^2\theta}{1+\tan^2\theta}=\frac{b^2-a^2}{a^2+b^2}$, $\sin2\theta=\frac{-2ab}{a^2+b^2}$ ⇒ cùng ma trận.`, "≈ 4 phút") +
      K(3, "Trung điểm và vuông góc", "Tọa độ lớp 10", R`$x'$ đối xứng $x$ ⇔ trung điểm thuộc đường thẳng và $x'-x\parallel(a,b)$: đặt $x'=x+t(a,b)$, thay trung điểm vào phương trình ⇒ $t=-\frac{2(ax_1+bx_2)}{a^2+b^2}$.`, "≈ 3 phút") +
      BEST(R`Cách 1 (hoặc Cách 3 — thực chất cùng một phép tính, viết theo kiểu lớp 10).`) +
      MEO(R`Thử bằng các trường hợp đã biết: $a=0,b=1$ (trục $Ox$) ⇒ $\operatorname{diag}(1,-1)$ ✔.`, R`Ma trận có vết 0, $\det=-1$.`),
    lt2: K(1, "Tiêu chuẩn không gian con", "Ch. III §1.2 · Ch. IV §1.3", R`Chứng minh khác rỗng và đóng với tổ hợp tuyến tính, dùng $f(\alpha x_1+\beta x_2)=\alpha f(x_1)+\beta f(x_2)$.`, "≈ 3 phút") +
      K(2, "Qua hệ sinh (khi hữu hạn chiều)", "Ch. III", R`$W=L(w_1,\dots,w_k)$ ⇒ $f(W)=L(f(w_1),\dots,f(w_k))$ — bao tuyến tính luôn là không gian con.`, "≈ 2 phút") +
      BEST(R`Cách 1 — đúng cho mọi không gian (kể cả vô hạn chiều), chỉ 2 dòng cho mỗi ý.`) +
      MEO(R`$\operatorname{Im}f=f(V)$, $\operatorname{Ker}f=f^{-1}(\{O\})$ là hai trường hợp riêng.`),
    lt3: K(1, "Trực tiếp", "Ch. IV §1.3", R`Chìa khóa: $f(x)=f(y)\iff x-y\in\operatorname{Ker}f$.`, "≈ 2 phút") +
      K(2, "Phản chứng cho chiều (⇒)", "Logic", R`Nếu Ker chứa $x\neq O$ thì $f(x)=f(O)$ với $x\neq O$ ⇒ không đơn ánh.`, "≈ 1 phút") +
      BEST(R`Cách 1 — bài chứng minh ngắn, chỉ có một ý tưởng; (ii) chỉ là định nghĩa toàn ánh.`) +
      MEO(R`Muốn kiểm đơn ánh của ánh xạ tuyến tính: <b>chỉ cần</b> giải $f(x)=O$, không cần xét $f(x)=f(y)$.`),
    lt4: K(1, "Tính hai vế", "Ch. IV §2.2", R`$T(p)=-2a_1+(a_0-4a_2)X+(a_1+2a_2)X^2+a_2X^3$; $A\,p_{\mathcal B}$ cho cùng cột.`, "≈ 3 phút") +
      K(2, "Chỉ cần kiểm trên cơ sở", "Ch. IV §2.1", R`Hai vế đều tuyến tính theo $p$ ⇒ đủ kiểm $p=1,X,X^2$: đó chính là định nghĩa các cột của $A$.`, "≈ 1 phút") +
      BEST(R`Cách 1 (đề yêu cầu kiểm tra với $p$ tổng quát).`) +
      MEO(R`Bẫy: ở đây là $-2f'$ (ví dụ 2.2f), khác Bài 16 ($-2P$).`),
    lt5: K(1, R`Đặt $x=f^{-1}(x')$, $y=f^{-1}(y')$`, "Ch. IV §1.5", R`$f(\alpha x+\beta y)=\alpha x'+\beta y'$ rồi áp $f^{-1}$.`, "≈ 2 phút") +
      K(2, "Dùng tính đơn ánh", "Ch. 0 ánh xạ", R`$f$ của hai vế bằng nhau: $f\big(f^{-1}(\alpha x'+\beta y')\big)=\alpha x'+\beta y'=f\big(\alpha f^{-1}(x')+\beta f^{-1}(y')\big)$; $f$ đơn ánh ⇒ hai vế bằng nhau.`, "≈ 2 phút") +
      BEST(R`Cách nào cũng 3 dòng; Cách 1 gần giáo trình hơn.`) +
      MEO(R`Mẹo chung: muốn chứng minh $u=v$ mà có ánh xạ đơn ánh $f$, hãy chứng minh $f(u)=f(v)$.`),
    x1: K(1, "Gauss theo dòng", "Ch. II", R`Bậc thang $\begin{pmatrix}1&2&-1\\0&1&1\\0&0&0\end{pmatrix}$ ⇒ hạng 2, Ker $=L((3,-1,1))$, Im = cột 1, 2.`, "≈ 3 phút") +
      K(2, "Định thức + tích có hướng", "Ch. V · Ch. I", R`$\det A=0$ ⇒ không đẳng cấu; Ker $=L\big((1,2,-1)\times(0,1,1)\big)=L((3,-1,1))$.`, "≈ 1 phút") +
      K(3, R`Im bằng $\,{}^tA$`, "Ch. III", R`Khử $\,{}^tA$ ⇒ cơ sở $(1,0,1),(0,1,-1)$.`, "≈ 2 phút") +
      BEST(R`Câu “có đẳng cấu không” trả lời bằng $\det A=0$ (Ch. V) trong 1 phút; Ker bằng tích có hướng; Im lấy 2 cột không cùng phương.`) +
      MEO(R`$\det A\neq0\iff$ đẳng cấu (tự đồng cấu của $\mathbb R^n$).`, R`Thử $f(3,-1,1)=(0,0,0)$ ✔.`),
    x2: K(1, R`Trực tiếp $f(c_j)$`, "Ch. IV §2.2", R`$f(c_1)=2c_1$, $f(c_2)=3c_2$ ⇒ $\operatorname{diag}(2,3)$.`, "≈ 1 phút") +
      K(2, R`$P^{-1}AP$`, "Ch. IV §2.3", R`$P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ (công thức $2\times2$).`, "≈ 3 phút") +
      K(3, R`$A^n=PD^nP^{-1}$`, "Ch. IV §2.3", R`Các $P^{-1}P$ ở giữa triệt tiêu.`, "≈ 3 phút") +
      K(4, R`$A^n=\alpha_nA+\beta_nI$ (đa thức triệt tiêu)`, "Ch. II · ngoài giáo trình: Cayley–Hamilton", R`Kiểm trực tiếp $A^2-5A+6I=O$ ($5$ = vết, $6=\det$). Chia $\lambda^n$ cho $\lambda^2-5\lambda+6$, thay nghiệm $\lambda=2,3$: $A^n=(3^n-2^n)A+(3\cdot2^n-2\cdot3^n)I$.`, "≈ 3 phút") +
      BEST(R`Đề cho sẵn $\mathcal C$ ⇒ Cách 1 rồi Cách 3. Nếu đề chỉ hỏi $A^n$ mà không cho cơ sở ⇒ Cách 4 nhanh hơn (không cần tìm $P$).`) +
      MEO(R`Thử $n=1$ và $n=2$ ở công thức cuối.`, R`$A^2-(\operatorname{tr}A)A+(\det A)I=O$ với mọi ma trận $2\times2$ — tự kiểm bằng nhân trực tiếp.`),
    x3: K(1, "Gauss + Kronecker–Capelli", "Ch. IV §1.4", R`Hạng $2=2$ ⇒ có nghiệm; $x_0=(2,1,0)$; $S_0=L((-2,1,1))$.`, "≈ 3 phút") +
      K(2, "Tích có hướng hai pháp tuyến", "Ch. I", R`$(1,1,1)\times(1,-1,3)=(4,-2,-2)\parallel(-2,1,1)$ ⇒ $S_0$ ngay.`, "≈ 30 giây") +
      K(3, "Cramer cho nghiệm riêng", "Ch. V", R`$x_3=0$: hệ $2\times2$ có $\Delta=-2$ ⇒ $(2,1)$.`, "≈ 1 phút") +
      BEST(R`Trình bày Cách 1 (đúng yêu cầu đề), dùng Cách 2 để thử lại $S_0$.`) +
      MEO(R`Tập nghiệm của hệ $m$ phương trình độc lập, $n$ ẩn là phẳng $(n-m)$ chiều.`),
    x4: K(1, R`Dòng của $P^{-1}$`, "Ch. IV §3.2 · Ch. V", R`$P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ ⇒ $e_1^*=2x-y$, $e_2^*=-x+y$.`, "≈ 1 phút") +
      K(2, "Đặt ẩn và giải", "Ch. IV §3.2", R`$e_i^*=p_ix+q_iy$, giải $e_i^*(e_j)=\delta_{ij}$.`, "≈ 3 phút") +
      K(3, R`$\varphi$ theo cơ sở đối ngẫu: giá trị trên cơ sở`, "Ch. IV chứng minh 3.2", R`$\varphi=\varphi(e_1)e_1^*+\varphi(e_2)e_2^*=8e_1^*+13e_2^*$.`, "≈ 30 giây") +
      K(4, R`$\varphi$: đồng nhất hệ số`, "Ch. 0", R`$a(2x-y)+b(-x+y)=3x+5y$ ⇒ $2a-b=3$, $-a+b=5$ ⇒ $a=8$, $b=13$.`, "≈ 1,5 phút") +
      BEST(R`Cách 1 cho $e_i^*$, Cách 3 cho $\varphi$ — cả bài dưới 2 phút.`) +
      MEO(R`Tọa độ của phiếm hàm $\varphi$ trong cơ sở đối ngẫu chính là các giá trị $\varphi(e_i)$.`),
    x5: K(1, R`Trực tiếp $u\circ f$`, "Ch. IV §3.3", R`$u(a,b)=a+2b$ ⇒ $\,{}^tf(u)=(x+y)+2(y-z)=x+3y-2z$.`, "≈ 1 phút") +
      K(2, R`Ma trận $\,{}^tA$`, "Ch. IV §3.4", R`$\,{}^tA\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}1\\3\\-2\end{pmatrix}$.`, "≈ 1 phút") +
      BEST(R`Cách 1 để tính, Cách 2 để kiểm chứng (đề yêu cầu cả hai).`) +
      MEO(R`$\,{}^tf$ đi <b>ngược chiều</b>: $(\mathbb R^2)^*\to(\mathbb R^3)^*$; ma trận là $\,{}^tA$ ($3\times2$).`),
    x6: K(1, "Qua ánh xạ tuyến tính", "Ch. IV §2.4", R`$\operatorname{rank}AB=\dim L_A(\operatorname{Im}L_B)$, so với $\operatorname{Im}L_A$ và $\dim\operatorname{Im}L_B$.`, "≈ 3 phút") +
      K(2, "Cột theo A, dòng theo B", "Ch. II · Ch. III", R`Mỗi cột của $AB$ là $A\cdot$(cột của $B$) = tổ hợp các cột của $A$ ⇒ $\operatorname{rank}AB\le\operatorname{rank}A$. Mỗi dòng của $AB$ là tổ hợp các dòng của $B$ ⇒ $\operatorname{rank}AB\le\operatorname{rank}B$ (hạng dòng = hạng cột).`, "≈ 2 phút") +
      BEST(R`Cách 2: ngắn, không cần định lý số chiều, dễ nhớ.`) +
      MEO(R`Câu thần chú: “$AB$ — cột theo $A$, dòng theo $B$”.`),
    x7: K(1, "Công thức hình chiếu", "Vector lớp 10", R`$f(x)=\frac{u\cdot x}{u\cdot u}u$, $u=(1,2)$.`, "≈ 2 phút") +
      K(2, R`$P=\dfrac{u\,{}^tu}{{}^tu\,u}$`, "Ch. II nhân ma trận", R`$\frac15\begin{pmatrix}1\\2\end{pmatrix}(1\ \ 2)=\frac15\begin{pmatrix}1&2\\2&4\end{pmatrix}$; và $P^2=\frac{u({}^tuu){}^tu}{({}^tuu)^2}=P$ không cần nhân số.`, "≈ 1 phút") +
      K(3, "Chân đường vuông góc", "Tọa độ lớp 10", R`Tìm hình chiếu của $(1,0)$, $(0,1)$ lên $y=2x$ rồi xếp cột.`, "≈ 3 phút") +
      BEST(R`Cách 2 — ma trận ra trong 1 phút, $P^2=P$ chứng minh một dòng.`) +
      MEO(R`Phép chiếu: $\operatorname{Ker}\perp\operatorname{Im}$, vết $=1=$ hạng, $P(u)=u$, $P(n)=O$ với $n=(-2,1)$.`),
    x8: K(1, "Ma trận", "Ch. IV §2.2, §2.3", R`$M^3=O$ ⇒ $D^3=0$.`, "≈ 2 phút") +
      K(2, "Lập luận trực tiếp", "Lớp 12", R`Đạo hàm ba lần một đa thức bậc $\le2$ thì bằng 0.`, "≈ 10 giây") +
      BEST(R`Ma trận và Ker/Im: Cách 1. $D^3=0$: Cách 2 (một câu), có thể kèm $M^3=O$ để thử.`) +
      MEO(R`Ma trận “tam giác trên chặt” (đường chéo bằng 0) cấp $n$ luôn có $M^n=O$.`)
  };
})();
