/* =========================================================
   CHƯƠNG 5 — CÁC CÁCH GIẢI · CÁCH NÊN CHỌN KHI THI · MẸO NHÌN NHANH
   Một mục cho mỗi bài tự luận (e*, lt*, x*) và mỗi ví dụ mẫu của dạng bài (d*).
   Đợt 1 (14/12/2026): e1–e12 và các ví dụ dạng d2, d3, d5, d6, d7, d9.
   Hiển thị dưới lời giải (Luyện tập → Tự luận, Dạng bài → ví dụ) và là nguồn cho video giải bài
   (data/luyen-tap/c5/<id>.js). Mọi phép tính của các cách thay thế đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[5];
  const K = (n, name, src, body, t) => `<div class="cg-way"><div class="cg-wh"><b>Cách ${n}</b> — ${name} <span class="cg-src">${src}</span>${t ? `<span class="cg-t">⏱ ${t}</span>` : ""}</div>${body}</div>`;
  const BEST = (t) => `<div class="cg-best">🏆 <b>Nên chọn khi thi:</b> ${t}</div>`;
  const MEO = (...t) => `<div class="cg-tip">⚡ <b>Mẹo nhìn nhanh &amp; bẫy:</b><ul>${t.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;
  const H = (t) => `<p style="margin:10px 0 4px"><b>${t}</b></p>`;

  /* các khối dùng chung */
  const CAP3 = {
    sarrus: K(1, "Quy tắc Sarrus", "Ch. V ví dụ 1.5a", R`3 đường chéo xuôi: $(-1)\cdot1\cdot3+1\cdot0\cdot0+(-1)\cdot2\cdot1=-5$; 3 đường chéo ngược: $(-1)\cdot1\cdot0+(-1)\cdot0\cdot1+1\cdot2\cdot3=6$ ⇒ $\det=-5-6=-11$.`, "≈ 1 phút"),
    khai: K(2, "Khai triển theo cột 1 (có số 0)", "Ch. V §3.2", R`$\det=(-1)\begin{vmatrix}1&0\\1&3\end{vmatrix}-2\begin{vmatrix}1&-1\\1&3\end{vmatrix}+0=-3-2\cdot4=-11$.`, "≈ 1 phút"),
    gauss: K(3, "Khử Gauss về tam giác", "Ch. V §3.1 · Ch. II", R`$D_2\to D_2+2D_1$: $(0,3,-2)$. Còn $\begin{vmatrix}-1&1&-1\\0&3&-2\\0&1&3\end{vmatrix}=-1\cdot(3\cdot3+2)=-11$ (khai triển cột 1).`, "≈ 1,5 phút")
  };
  const CAP4 = {
    khai: K(1, "Khai triển theo dòng 2 (hai số 0)", "Ch. V §3.2", R`$\det=-3\begin{vmatrix}1&-1&2\\1&2&0\\1&1&2\end{vmatrix}+1\cdot\begin{vmatrix}2&1&-1\\2&1&2\\3&1&1\end{vmatrix}=-3\cdot4+3=-9$ — <b>hai</b> định thức cấp 3.`, "≈ 3 phút"),
    tao0: K(2, "Tạo thêm số 0 rồi khai triển", "Ch. V §2.2 (biến đổi 3) + §3.2", R`$C_1\to C_1-3C_4$ (không đổi định thức): dòng 2 thành $(0,0,0,1)$, cột 1 mới là $(-4,0,2,-3)$. Khai triển dòng 2 chỉ còn <b>một</b> định thức cấp 3: $\det=(+1)\begin{vmatrix}-4&1&-1\\2&1&2\\-3&1&1\end{vmatrix}=-9$. Hoặc $D_3-D_1$, $D_4-D_1$ làm cột 2 chỉ còn số 1 ở dòng 1: $\det=-\begin{vmatrix}3&0&1\\0&3&-2\\1&2&0\end{vmatrix}=-9$.`, "≈ 2 phút"),
    gauss: K(3, "Đưa hẳn về tam giác", "Ch. V §3.1 · Ch. II", R`Đổi $C_1\leftrightarrow C_2$ (dấu $-$) để có trụ 1; $D_3-D_1$, $D_4-D_1$; đổi $D_2\leftrightarrow D_4$ (dấu $-$); $D_4-3D_2$, $D_4+2D_3$ ⇒ đường chéo $1,1,3,-3$: $\det=(-1)^2\cdot(-9)=-9$.`, "≈ 4 phút")
  };

  C.cach = {
    /* ===================== VÍ DỤ MẪU CỦA CÁC DẠNG ===================== */
    d2: CAP3.sarrus + CAP3.khai + CAP3.gauss +
      BEST(R`Định thức cấp 3 toàn số ⇒ <b>Sarrus</b> (6 tích, không phải suy nghĩ). Nếu có một dòng/cột chứa <b>hai</b> số 0 thì khai triển theo nó còn nhanh hơn (chỉ một định thức cấp 2). Khử Gauss dành cho cấp $\ge4$.`) +
      MEO(R`Sarrus <b>chỉ</b> dùng cho cấp 3 — cấp 4 mà “kẻ 4 đường chéo” là sai.`, R`Bẫy dấu: mỗi tích có số âm, viết rõ ngoặc rồi mới nhân; tổng ngược phải <b>trừ cả cụm</b>.`, R`Thử lại 20 giây: tính lại bằng khai triển theo cột có số 0 — hai cách phải cùng ra $-11$.`),
    d3: K(1, "Biến đổi cột (D1)(D2)(D3) + biến đổi 3", "Ch. V §2.2 Định lý 2.2, Hệ quả 2–3", R`$C_2\to C_2+C_3$: cột 2 thành $2a_2$; $C_1\to C_1+\frac12C_2$: cột 1 thành $2a_1$ ⇒ $\det(2a_1,2a_2,a_3,a_4)=2\cdot2\cdot3=12$.`, "≈ 2 phút") +
      K(2, R`Viết $B=A\,T$, dùng $\det B=\det A\det T$`, "Ch. II (tích ma trận) · Ch. V Mệnh đề 2.3", R`Cột $j$ của $B$ là tổ hợp các cột của $A$ ⇒ $B=AT$ với cột $j$ của $T$ là hệ số. Ở đây $T=\begin{pmatrix}2&0&0&0\\-1&2&0&0\\0&-1&1&0\\0&0&0&1\end{pmatrix}$ tam giác dưới ⇒ $\det T=2\cdot2\cdot1\cdot1=4$, $\det B=3\cdot4=12$.`, "≈ 1 phút") +
      K(3, "Tách đa tuyến tính toàn bộ", "Ch. V §2.2 (D1)(D2)", R`Tách cột 1 rồi cột 2: $\det(2a_1-a_2,2a_2-a_3,\dots)$ ra 4 định thức; ba định thức có cột trùng hoặc tỉ lệ bằng 0, còn lại $\det(2a_1,2a_2,a_3,a_4)=12$. Đúng nhưng dễ sót dấu.`, "≈ 3 phút") +
      BEST(R`Nhìn ma trận hệ số $T$: nếu nó <b>tam giác</b> (mỗi cột mới chỉ dùng cột cùng chỉ số và các cột phía sau, hoặc chỉ phía trước) thì $\det B=\det A\times$ tích các hệ số “chính” — 10 giây. Không tam giác thì dùng Cách 1.`) +
      MEO(R`$\det(2a_1,\dots)=2\det A$ — hệ số chỉ ra ngoài <b>một lần</b> cho mỗi cột bị nhân, không phải $2^4$.`, R`Cộng bội cột <b>khác</b> vào một cột: không đổi định thức; nhưng thay cột bằng “$2a_2-a_3$” là đã <b>nhân 2</b> cột 2.`, R`Mỗi lần đổi chỗ hai cột: đổi dấu.`),
    d5: K(1, "Hiệu các cột liên tiếp bằng nhau", "Ch. V §2.2 biến đổi 3, Hệ quả 2", R`$C_3\to C_3-C_2$, $C_2\to C_2-C_1$: hai cột cuối đều là $(3,3,3)$ ⇒ $\det=0$.`, "≈ 1 phút") +
      K(2, "Tìm tổ hợp tuyến tính triệt tiêu của các cột", "Ch. III phụ thuộc tuyến tính · Ch. V §4", R`Cột lập cấp số cộng ⇒ $C_1-2C_2+C_3=O$ (kiểm: $(a+1)-2(a+4)+(a+7)=0$). Các cột phụ thuộc tuyến tính ⇒ $\det=0$.`, "≈ 30 giây") +
      K(3, "Đếm số chiều", "Ch. III số chiều", R`Cột $j$ $=(a+3j-2)(1,1,1)+(0,1,2)$ ⇒ mọi cột thuộc $L\big((1,1,1),(0,1,2)\big)$: 3 vector trong không gian 2 chiều ⇒ phụ thuộc ⇒ $\det=0$.`, "≈ 1 phút") +
      K(4, "Sarrus trực tiếp với chữ $a$", "Ch. V ví dụ 1.5a", R`Ra $0$ nhưng phải khai triển 6 tích bậc 3 theo $a$ — dài, dễ sai.`, "≈ 5 phút") +
      BEST(R`Thấy các cột (dòng) là <b>cấp số cộng</b> ⇒ viết ngay $C_1-2C_2+C_3=O$ (Cách 2), hoặc làm hai phép trừ cột (Cách 1) nếu đề muốn “biến đổi”. Đừng Sarrus.`) +
      MEO(R`Dấu hiệu $\det=0$: cột/dòng tỉ lệ, cấp số cộng, một cột là tổng các cột khác, ma trận cấp $\ge3$ mà các cột chỉ có “2 bậc tự do”.`, R`Ma trận $3\times3$ chứa $1,2,\dots,9$ xếp đều luôn có $\det=0$.`),
    d6: K(1, "Cộng dòng 1 vào mọi dòng khác", "Ch. V §3.1, ví dụ 1.5b", R`$D_i\to D_i+D_1$ ($i\ge2$): dòng $i$ thành $(0,\dots,0,i,2(i+1),\dots,2n)$ ⇒ tam giác trên, đường chéo $1,2,\dots,n$ ⇒ $\det=n!$.`, "≈ 3 phút") +
      K(2, "Đưa thừa số $j$ ra khỏi cột $j$ trước", "Ch. V §2.2 (D2)", R`Cột $j$ có mọi phần tử chia hết cho $j$ ⇒ $\det=n!\cdot\det F$, $F$ có $1$ ở dòng 1 và trên đường chéo, $0$ trên đường chéo (trừ ô $(1,1)$), $-1$ dưới đường chéo. Cộng dòng 1 vào các dòng: đường chéo toàn 1 ⇒ $\det F=1$.`, "≈ 2 phút") +
      K(3, R`Thử $n=2,3$ để đoán và kiểm`, "Ch. V ví dụ 1.5a", R`$n=2$: $\begin{vmatrix}1&2\\-1&0\end{vmatrix}=2$; $n=3$: Sarrus ra $6$ ⇒ đoán $n!$. Chỉ là <b>kiểm tra</b>, không thay được chứng minh tổng quát.`, "≈ 1 phút") +
      BEST(R`Cách 1 (đúng ý đề “biến đổi về tam giác”). Mẹo Cách 2 làm số gọn hơn khi cột $j$ chia hết cho $j$. Luôn dành 1 phút thử $n=2,3$ (Cách 3) để chắc đáp số.`) +
      MEO(R`Chọn dòng có thể “bù” phần âm của các dòng khác: ở đây dòng 1 có $+j$ đúng chỗ các dòng dưới có $-j$.`, R`Biến đổi 3 (cộng bội dòng khác) không đổi định thức; nhân một dòng với $k$ thì phải chia lại cho $k$.`),
    d7: CAP4.khai + CAP4.tao0 + CAP4.gauss +
      BEST(R`Cấp 4 có một dòng 2 số 0 ⇒ <b>Cách 2</b>: thêm một phép cộng cột để dòng đó còn đúng 1 số khác 0, chỉ tính <b>một</b> định thức cấp 3 bằng Sarrus. Cấp $\ge5$ hoặc ít số 0 ⇒ Cách 3 (tam giác).`) +
      MEO(R`Dấu của phần phụ: bảng bàn cờ $\begin{smallmatrix}+&-&+&-\\-&+&-&+\end{smallmatrix}$ — ô $(2,1)$ mang dấu $-$, ô $(2,4)$ mang dấu $+$.`, R`Trụ $\pm1$ giúp khử không phân số; muốn có trụ 1 thì đổi chỗ cột/dòng (nhớ đổi dấu).`, R`Thử lại: hai cách khác nhau cùng ra $-9$.`),
    d9: K(1, "Hoán vị và định nghĩa", "Ch. V §1.3–1.4", R`$M=\begin{pmatrix}O&I_2\\I_2&O\end{pmatrix}$ chỉ có một hạng tử khác 0, ứng với $\sigma=3\,4\,1\,2$ có 4 nghịch thế ⇒ $\det M=+1$; còn $\det A\det D-\det B\det C=0-1=-1$.`, "≈ 2 phút") +
      K(2, "Đổi chỗ dòng về $I_4$", "Ch. V §2.2 (D3)", R`$D_1\leftrightarrow D_3$, $D_2\leftrightarrow D_4$: hai lần đổi chỗ ⇒ $\det M=(-1)^2\det I_4=1$.`, "≈ 30 giây") +
      K(3, "Laplace theo 2 dòng đầu", "Ch. V §3.3", R`Hai dòng đầu chỉ có định thức con khác 0 ở cột 3, 4: $\det M=(-1)^{(1+2)+(3+4)}\cdot\det I_2\cdot\det I_2=1$.`, "≈ 1 phút") +
      BEST(R`Cách 2 — đếm số lần đổi chỗ dòng để thành $I$. Khi chứng minh <b>công thức khối tam giác</b> thì dùng Laplace (Cách 3) hoặc quy nạp (xem Bài 11).`) +
      MEO(R`$\det\begin{pmatrix}A&B\\C&D\end{pmatrix}$ <b>không</b> có công thức “$\det A\det D-\det B\det C$”; chỉ đúng khi $B=O$ hoặc $C=O$ (khi đó bằng $\det A\det D$).`, R`Phản ví dụ nên chọn ma trận 0 và $I$ — tính nhanh, không nhầm.`),

    /* ===================== BÀI TỰ LUẬN ===================== */
    e1: H(R`a) Định thức cấp 3 ($=-11$)`) + CAP3.sarrus + CAP3.khai + CAP3.gauss +
      H(R`b) Định thức cấp 4 ($=-9$)`) + CAP4.khai + CAP4.tao0 + CAP4.gauss +
      BEST(R`a) Sarrus. b) Tạo thêm một số 0 ở dòng 2 ($C_1-3C_4$) rồi khai triển — chỉ một định thức cấp 3. Quy tắc chung: cấp 3 ⇒ Sarrus; cấp 4 có dòng/cột nhiều 0 ⇒ khai triển (tạo thêm 0 trước); cấp $\ge5$ ⇒ tam giác hóa.`) +
      MEO(R`Đếm số 0 của mỗi dòng/cột trước khi chọn — mất 5 giây, tiết kiệm vài phút.`, R`Sau khai triển, tính các định thức cấp 3 bằng Sarrus và ghi rõ dấu $(-1)^{i+j}$.`, R`Kiểm tra chéo: một cách khai triển + một cách tam giác hóa cùng ra một số.`),
    e2: K(1, "Quy tắc cột (D1)(D2)(D3) + biến đổi 3", "Ch. V §2.2", R`a) đổi chỗ cột 3, 4 (dấu $-$), đưa 2 ra ⇒ $-6$. b) tách (D1): $\det A+2\det(a_2,a_2,a_3,a_4)=3+0=3$. c) $C_2+C_3$, $C_1+\frac12C_2$ ⇒ $\det(2a_1,2a_2,a_3,a_4)=12$.`, "≈ 4 phút cả ba ý") +
      K(2, R`$B=AT\Rightarrow\det B=\det A\cdot\det T$`, "Ch. II tích ma trận · Ch. V Mệnh đề 2.3", R`a) $T$ là ma trận đổi chỗ cột 3, 4 rồi nhân cột 1 với 2: $\det T=-2$ ⇒ $-6$. b) $T=\begin{pmatrix}1&0&0&0\\2&1&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$, $\det T=1$ ⇒ $3$. c) $T$ tam giác dưới, đường chéo $2,2,1,1$ ⇒ $\det T=4$ ⇒ $12$.`, "≈ 2 phút cả ba ý") +
      K(3, "Tách đa tuyến tính toàn bộ", "Ch. V §2.2 (D1)(D2)", R`c) Tách cột 1 và cột 2 thành 4 định thức, bỏ những cái có hai cột trùng/tỉ lệ. Đúng nhưng dài nhất.`, "≈ 5 phút") +
      BEST(R`Cách 2 cho cả ba ý: viết ma trận hệ số $T$, thấy tam giác/hoán vị là đọc ngay $\det T$. Trình bày trên giấy thi: một dòng “$B=AT$, $\det B=\det A\det T$” rồi tính $\det T$.`) +
      MEO(R`Cột $j$ của $T$ = hệ số khi viết cột $j$ của $B$ theo $a_1,\dots,a_4$.`, R`Bẫy b): $a_1+2a_2$ <b>không</b> nhân đôi định thức — chỉ cộng bội cột khác.`, R`Bẫy c): hai cột đều bị “nhân 2” ⇒ hệ số $2\cdot2=4$, không phải 2.`),
    e3: K(1, "Ba tính chất: $\lambda^n$, tích, nghịch đảo", "Ch. V §2.2–2.3", R`$\det3A=3^4\cdot2=162$; $\det(AB^2A^{-1})=2\cdot3\cdot3\cdot\frac12=9$; $\det\big(2(AB)^{-1}\big)=2^4\cdot\dfrac1{2\cdot3}=\dfrac83$.`, "≈ 2 phút") +
      K(2, "Thử bằng ma trận chéo cụ thể", "Ch. V ví dụ 1.5b", R`Đáp số chỉ phụ thuộc $\det A,\det B$ ⇒ lấy $A=\operatorname{diag}(2,1,1,1)$, $B=\operatorname{diag}(3,1,1,1)$ (ma trận chéo giao hoán). $3A=\operatorname{diag}(6,3,3,3)$: $\det=162$ ✔; $AB^2A^{-1}=B^2$: $\det=9$ ✔; $2(AB)^{-1}=\operatorname{diag}(\frac13,2,2,2)$: $\det=\frac83$ ✔.`, "≈ 2 phút (để kiểm)") +
      BEST(R`Cách 1 để trình bày; Cách 2 để <b>kiểm tra</b> trong 1 phút nếu nghi ngờ (nhất là chỗ $\lambda^n$).`) +
      MEO(R`$\det(\lambda A)=\lambda^n\det A$ với $n$ là <b>cấp</b> (ở đây $n=4$) — lỗi hay gặp nhất là viết $3\det A$.`, R`Định thức là số nên giao hoán được: $\det(AB^2A^{-1})=\det B^2$ dù $A,B$ không giao hoán.`, R`$\det(A^{-1})=\dfrac1{\det A}$; $\det(AB)^{-1}=\dfrac1{\det A\det B}$.`),
    e4: K(1, R`Dùng $\det$ (Ch. V)`, "Ch. V §2.3, §4.1", R`a) Sai: $A=B=I_2$ ⇒ $4\neq2$. b) $\det A\neq0$ ⇒ có $A^{-1}$, nhân trái ⇒ $B=C$. c) $(\det A)^k=\det O=0$ ⇒ $\det A=0$. d) $\det A\det B=1$ ⇒ $A$ khả nghịch ⇒ $B=A^{-1}$ ⇒ $BA=I$.`, "≈ 4 phút") +
      K(2, "Không dùng định thức (Ch. II, IV)", "Ch. II nghịch đảo · Ch. IV định lý số chiều", R`c) Phản chứng: nếu $A$ khả nghịch thì $A^k$ khả nghịch nên $\neq O$. d) $AB=I$ ⇒ $Bx=O$ kéo theo $x=ABx=O$ ⇒ $L_B$ đơn ánh ⇒ (vuông, định lý số chiều) song ánh ⇒ $B$ khả nghịch ⇒ $A=B^{-1}$ ⇒ $BA=I$.`, "≈ 5 phút") +
      K(3, "Phản ví dụ khác cho a)", "Ch. V ví dụ 1.5a", R`$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$: $\det A+\det B=0$ nhưng $\det(A+B)=\det I=1$.`, "≈ 30 giây") +
      BEST(R`Cách 1 — mỗi ý 2–3 dòng. Ý “sai” chỉ cần <b>một</b> phản ví dụ bằng số cụ thể ($I_2$ là nhanh nhất).`) +
      MEO(R`$\det$ nhân tính nhưng <b>không</b> cộng tính: thấy “$\det(A+B)$” là nghĩ ngay đến “sai”.`, R`“$\det A\neq0$” ⇔ “$A$ khả nghịch” — đây là chìa khóa của b), c), d).`, R`d) là tính chất đặc biệt của ma trận <b>vuông</b>: nghịch đảo một phía đã là hai phía.`),
    e5: H(R`a) $\det(\lambda A)=\lambda^n\det A$ (đề in thiếu dấu mũ)`) +
      K(1, "(D2) cho từng cột", "Ch. V §2.2", R`$\lambda A=(\lambda a_1,\dots,\lambda a_n)$; đưa $\lambda$ ra khỏi từng cột, $n$ lần ⇒ $\lambda^n\det A$.`, "≈ 1 phút") +
      K(2, R`$\lambda A=(\lambda I)A$`, "Ch. V Mệnh đề 2.3, ví dụ 1.5b", R`$\det(\lambda A)=\det(\lambda I)\det A=\lambda^n\det A$ vì $\lambda I$ là ma trận chéo.`, "≈ 30 giây") +
      H(R`b) và c)`) +
      K(3, "Chuyển vị và tích", "Ch. V Mệnh đề 2.1, 2.3", R`b) $\,{}^tA-\lambda I={}^t(A-\lambda I)$ và $\det{}^tX=\det X$. c) $P^{-1}AP-\lambda I=P^{-1}(A-\lambda I)P$ ⇒ $\det=\frac1{\det P}\det(A-\lambda I)\det P$.`, "≈ 2 phút") +
      BEST(R`a) Cách 2 (một dòng). b), c) chỉ có một hướng hợp lý: <b>viết lại biểu thức thành chuyển vị / tích</b> rồi lấy $\det$. Ghi rõ đề in thiếu dấu mũ.`) +
      MEO(R`Mẹo c): “kẹp” $\lambda I$ giữa $P^{-1}$ và $P$: $\lambda I=P^{-1}(\lambda I)P$.`, R`Thử nhanh a) với $A=I_2$, $\lambda=3$: $\det 3I_2=9=3^2$, không phải $3\cdot2$.`),
    e6: H(R`Định thức 1 (= ví dụ Dạng 5)`) +
      K(1, "Hiệu cột", "Ch. V §2.2 biến đổi 3", R`$C_3-C_2=C_2-C_1=(3,3,3)$ ⇒ sau hai phép trừ có hai cột bằng nhau ⇒ $0$.`, "≈ 1 phút") +
      K(2, "Tổ hợp triệt tiêu", "Ch. III · Ch. V §4", R`$C_1-2C_2+C_3=O$ ⇒ các cột phụ thuộc tuyến tính ⇒ $\det=0$.`, "≈ 30 giây") +
      H(R`Định thức 2 và 3`) +
      K(3, "Đưa thừa số ra / cột tỉ lệ", "Ch. V §2.2 (D2), Hệ quả 2", R`Định thức 2: đưa $a$ ra từng cột ⇒ $a^3\begin{vmatrix}1&4&7\\2&5&8\\3&6&9\end{vmatrix}$, định thức này có $C_1-2C_2+C_3=O$ ⇒ $0$. Định thức 3: $C_2=a^3C_1$ (và $C_3=a^6C_1$) ⇒ hai cột tỉ lệ ⇒ $0$.`, "≈ 1 phút") +
      K(4, "Sarrus với chữ", "Ch. V ví dụ 1.5a", R`Làm được cho cả ba nhưng phải khai triển các tích như $(a+1)(a+5)(a+9)$ — dài và dễ sai.`, "≈ 6–8 phút") +
      BEST(R`Mỗi định thức một dòng: 1) $C_1-2C_2+C_3=O$; 2) đưa $a$ ra rồi như 1); 3) $C_2=a^3C_1$. Tổng cộng dưới 3 phút.`) +
      MEO(R`Định thức 3: nhìn theo <b>dòng</b> cũng thấy: dòng $i$ là $a^i(1,a^3,a^6)$ ⇒ mọi dòng tỉ lệ với $(1,a^3,a^6)$.`, R`“Với mọi $a$” — kể cả $a=0$: định thức 2, 3 khi đó có cột 0, vẫn bằng 0.`),
    e7: K(1, "Phân tích thành tổng (đề yêu cầu)", "Ch. V §2.2 (D1)(D2), Hệ quả 2", R`Cột $j=e_j+a_j\mathbf1$. Tách ra $2^n$ định thức; cái nào chứa $\mathbf1$ ở $\ge2$ cột thì bằng 0; còn $\det I=1$ và $n$ định thức $a_j\det(e_1,\dots,\mathbf1,\dots,e_n)=a_j$ ⇒ $1+a_1+\cdots+a_n$.`, "≈ 5 phút") +
      K(2, "Cộng mọi cột vào cột 1", "Ch. V §2.2 biến đổi 3 · §3.1", R`Mỗi dòng có tổng $1+\sum a_i$ ⇒ cột 1 mới toàn $1+\sum a_i$, đưa ra ngoài; $D_i-D_1$ ($i\ge2$) cho tam giác đường chéo $1$ ⇒ $\det=1+a_1+\cdots+a_n$.`, "≈ 2 phút") +
      K(3, R`Thử $n=1,2$ (kiểm)`, "Ch. V ví dụ 1.5a", R`$n=1$: $1+a_1$; $n=2$: $(1+a_1)(1+a_2)-a_1a_2=1+a_1+a_2$ ✔ (SymPy: đúng đến $n=4$).`, "≈ 1 phút") +
      K(4, R`Công thức $\det(I+u\,{}^tv)=1+{}^tv\,u$`, "Ngoài giáo trình", R`Ma trận là $I+\mathbf1\,{}^ta$ ⇒ $\det=1+{}^ta\,\mathbf1=1+\sum a_i$. Chỉ dùng để <b>kiểm</b>, không trình bày khi thi.`, "≈ 20 giây") +
      BEST(R`Đề ghi “bằng cách phân tích thành tổng” ⇒ <b>bắt buộc Cách 1</b>. Nếu đề chỉ ghi “tính” ⇒ Cách 2 (nhanh và gọn nhất). Luôn thử $n=2$.`) +
      MEO(R`Dấu hiệu “cộng mọi cột vào một cột”: các dòng có cùng tổng.`, R`Định thức có cột $\mathbf 1$ thay vào chỗ $e_j$: trừ các cột $e_i$ khỏi nó được $e_j$ ⇒ bằng $\det I=1$.`),
    e8: H(R`Định thức 1 ($=n!$)`) +
      K(1, "Cộng dòng 1 vào mọi dòng", "Ch. V §3.1, ví dụ 1.5b", R`Dòng $i$ thành $(0,\dots,0,i,2(i+1),\dots,2n)$ ⇒ tam giác trên, đường chéo $1,\dots,n$ ⇒ $n!$.`, "≈ 3 phút") +
      K(2, "Đưa $j$ ra khỏi cột $j$", "Ch. V §2.2 (D2)", R`$\det=n!\det F$ với $F$ chỉ gồm $1,0,-1$; cộng dòng 1 vào các dòng ⇒ đường chéo toàn 1 ⇒ $\det F=1$.`, "≈ 2 phút") +
      H(R`Định thức 2 ($=x^n(a_0+\cdots+a_n)$)`) +
      K(3, "Cộng dồn cột từ phải sang trái (gợi ý của đề)", "Ch. V §3.1", R`$C_n+C_{n+1}$, rồi $C_{n-1}+C_n$ (mới), …, $C_1+C_2$ ⇒ tam giác trên, đường chéo $a_0+\cdots+a_n,\ x,\dots,x$.`, "≈ 4 phút") +
      K(4, "Cộng MỌI cột vào cột 1 một lần", "Ch. V §2.2 biến đổi 3 · §3.2", R`Mỗi dòng $i\ge2$ có tổng $-x+x=0$ ⇒ cột 1 mới $=(a_0+\cdots+a_n,0,\dots,0)$. Khai triển cột 1: $\det=(a_0+\cdots+a_n)\cdot x^n$ (định thức con tam giác dưới, đường chéo $x$).`, "≈ 1,5 phút") +
      K(5, "Khai triển cột 1 — truy hồi", "Ch. V §3.2 · quy nạp", R`$D_n(a_0,\dots,a_n)=a_0x^n+x\,D_{n-1}(a_1,\dots,a_n)$, $D_0=a_n$ ⇒ quy nạp ra $x^n(a_0+\cdots+a_n)$.`, "≈ 5 phút") +
      BEST(R`Định thức 1: Cách 1. Định thức 2: <b>Cách 4</b> — thấy mọi dòng (trừ dòng 1) có tổng 0 thì cộng mọi cột vào cột 1, xong trong một bước. Đề ghi “biến đổi về tam giác” thì Cách 3 cũng ổn.`) +
      MEO(R`Dòng có tổng bằng 0 (hoặc bằng nhau) ⇒ cộng mọi cột vào một cột.`, R`Kiểm nhanh $n=1$: $\begin{vmatrix}a_0&a_1\\-x&x\end{vmatrix}=x(a_0+a_1)$ ✔.`, R`Định thức 2 có cấp $n+1$ (có $a_0$) — số $x$ trên đường chéo là $n$, không phải $n+1$.`),
    e9: K(1, "Ghép cột thành số (gợi ý của đề)", "Ch. V §2.2 biến đổi 3, (D2)", R`$C_5\to10^4C_1+10^3C_2+10^2C_3+10C_4+C_5$: cột 5 thành $20604,53227,25755,20927,78421$, đều chia hết cho 17 ($17\cdot1212,\ 17\cdot3131,\ 17\cdot1515,\ 17\cdot1231,\ 17\cdot4613$). Đưa 17 ra ⇒ $\det=17\cdot D'$, $D'\in\mathbb Z$.`, "≈ 4 phút") +
      K(2, "Tính hẳn định thức", "Ch. V §3.1", R`Khử Gauss cấp 5 ra $\det=-952=17\cdot(-56)$. Đúng nhưng rất dài (cấp 5, nhiều phân số).`, "≈ 12–15 phút") +
      BEST(R`Cách 1. Câu “chứng minh chia hết cho $p$” mà các dòng (cột) ghép thành số chia hết cho $p$ ⇒ luôn là mẹo ghép cột. Cách 2 chỉ để kiểm bằng máy.`) +
      MEO(R`HD trong đề in số mũ lệch một bậc: đúng là $20604=2\cdot10^4+0\cdot10^3+6\cdot10^2+0\cdot10+4$.`, R`Phải nói rõ $D'$ là <b>số nguyên</b> (tổng các tích số nguyên theo định nghĩa) — thiếu ý này là mất điểm.`, R`Chia nhẩm cho 17: $17\cdot12=204$, $17\cdot31=527$, $17\cdot15=255$ — các khối lặp lại.`),
    e10: K(1, R`$A\,{}^tA=sI$ rồi lấy định thức`, "Ch. V §2.1, §2.3 · Ch. II", R`Các dòng đôi một “trực giao”, mỗi dòng tự nhân cho $s=a^2+b^2+c^2+d^2$ ⇒ $A\,{}^tA=sI_4$ ⇒ $(\det A)^2=s^4$ ⇒ $\det A=\pm s^2$; tại $a=1,b=c=d=0$ có $A=I$ ⇒ dấu $+$.`, "≈ 5 phút") +
      K(2, R`Xác định dấu bằng hệ số của $a^4$`, "Ch. V §1.4 định nghĩa", R`Hạng tử chứa $a^4$ chỉ đến từ đường chéo chính (hoán vị đồng nhất, dấu $+$) ⇒ hệ số $a^4$ của $\det A$ là $+1$; của $s^2$ cũng là $+1$, của $-s^2$ là $-1$ ⇒ $\det A=s^2$.`, "≈ 1 phút") +
      K(3, "Khai triển trực tiếp cấp 4", "Ch. V §3.2", R`Ra $(a^2+b^2+c^2+d^2)^2$ nhưng phải tính 4 định thức cấp 3 có chữ — rất dài.`, "≈ 15 phút") +
      BEST(R`Cách 1 (đề đã gợi ý tính $A\,{}^tA$). Bước chọn dấu: Cách 1 (thay $A=I$) hoặc Cách 2 (hệ số $a^4$) — cả hai 1 dòng.`) +
      MEO(R`Phần tử $(i,j)$ của $A\,{}^tA$ = dòng $i$ “chấm” dòng $j$ — chỉ cần 4 tích bình phương + 6 tích chéo.`, R`Bẫy: từ $(\det A)^2=s^4$ <b>không</b> được suy ngay $\det A=s^2$ — phải lập luận dấu.`, R`Dấu hiệu dùng $A\,{}^tA$: ma trận có cấu trúc đối xứng dấu kiểu quaternion, các dòng “vuông góc”.`),
    e11: H(R`Chứng minh $\det\begin{pmatrix}A&O\\C&D\end{pmatrix}=\det A\det D$`) +
      K(1, "Quy nạp theo cấp của $A$, khai triển dòng 1", "Ch. V §3.2", R`Dòng 1 của $M$ chỉ có phần tử trong khối $A$; mỗi định thức con $M_{1j}$ lại có dạng khối tam giác với khối trên cấp $k-1$ ⇒ $\det M=\det D\sum_j(-1)^{1+j}a_{1j}\det A_{1j}=\det A\det D$.`, "≈ 6 phút") +
      K(2, R`Laplace theo $k$ dòng đầu`, "Ch. V §3.3", R`$k$ dòng đầu chỉ có định thức con cấp $k$ khác 0 ở $k$ cột đầu (các cột khác chứa cột 0 của $O$) ⇒ $\det M=(-1)^{2(1+\cdots+k)}\det A\det D=\det A\det D$.`, "≈ 2 phút") +
      K(3, "Biến đổi cột về tam giác dưới", "Ch. V §2.2, §3.1", R`Biến đổi cột chỉ trong $k$ cột đầu đưa $A$ về tam giác dưới (khối $O$ không đổi); biến đổi trong các cột sau đưa $D$ về tam giác dưới ($O$ vẫn là $O$). $M$ thành tam giác dưới ⇒ $\det$ = tích đường chéo = $\det A\det D$ (cùng dấu đổi chỗ ở hai vế).`, "≈ 4 phút") +
      H(R`Phản ví dụ`) +
      K(4, R`$A=D=O$, $B=C=I_2$`, "Ch. V §2.2 (D3)", R`$M=\begin{pmatrix}O&I_2\\I_2&O\end{pmatrix}$: đổi $D_1\leftrightarrow D_3$, $D_2\leftrightarrow D_4$ ⇒ $I_4$ ⇒ $\det M=1$; còn $\det A\det D-\det B\det C=-1$.`, "≈ 1 phút") +
      BEST(R`Nếu được dùng định lý Laplace ⇒ Cách 2 (3 dòng). Nếu đề muốn chứng minh “từ đầu” ⇒ Cách 1 (quy nạp) là chuẩn. Phản ví dụ: luôn chọn $O$ và $I$.`) +
      MEO(R`Phản ví dụ đếm dấu nhanh: mỗi lần đổi chỗ hai dòng đổi dấu một lần.`, R`Công thức khối chỉ đúng khi một khối ngoài đường chéo là $O$.`),
    e12: K(1, "Ma trận phụ hợp", "Ch. V §4.1, ví dụ 1.5b", R`$A^{-1}=\frac1{\det A}\operatorname{adj}A$, $(\operatorname{adj}A)_{ij}=(-1)^{i+j}\det A_{ji}$. Với $i>j$: $A_{ji}$ là tam giác trên có số 0 trên đường chéo ⇒ $\det A_{ji}=0$ ⇒ phần dưới đường chéo của $A^{-1}$ bằng 0.`, "≈ 6 phút") +
      K(2, R`Gauss–Jordan $(A\mid I)$`, "Ch. II", R`$A$ đã tam giác trên, đường chéo khác 0: chỉ cần chia mỗi dòng cho $a_{ii}$ và cộng bội của dòng <b>dưới</b> vào dòng <b>trên</b>. Những phép này giữ vế phải (ban đầu là $I$) luôn tam giác trên ⇒ $A^{-1}$ tam giác trên.`, "≈ 4 phút") +
      K(3, R`Giải $Ax=e_j$ bằng thế ngược`, "Ch. II hệ phương trình", R`Cột $j$ của $A^{-1}$ là nghiệm $x$ của $Ax=e_j$. Thế ngược từ dòng $n$: các dòng $i>j$ có vế phải 0 ⇒ $x_n=0$, rồi $x_{n-1}=0$, …, $x_{j+1}=0$ ⇒ cột $j$ chỉ khác 0 ở các vị trí $\le j$.`, "≈ 3 phút") +
      BEST(R`Cách 3 ngắn và chặt nhất. Nếu đề nằm trong chương định thức và muốn dùng phụ hợp ⇒ Cách 1. Ví dụ kiểm: $\begin{pmatrix}2&1&3\\0&1&4\\0&0&5\end{pmatrix}^{-1}=\begin{pmatrix}\frac12&-\frac12&\frac1{10}\\0&1&-\frac45\\0&0&\frac15\end{pmatrix}$.`) +
      MEO(R`Đường chéo của $A^{-1}$ là $\frac1{a_{ii}}$ — kiểm tra nhanh mọi bài nghịch đảo tam giác.`, R`Khả nghịch ⇔ mọi $a_{ii}\neq0$ (vì $\det A=a_{11}\cdots a_{nn}$).`, R`Cách 1: nhớ phần phụ của $\operatorname{adj}$ bị <b>chuyển vị</b>: $(\operatorname{adj}A)_{ij}=\tilde a_{ji}$.`)
  };
})();
