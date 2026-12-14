/* =========================================================
   CHƯƠNG 5 — CÁC CÁCH GIẢI · CÁCH NÊN CHỌN KHI THI · MẸO NHÌN NHANH
   Một mục cho mỗi bài tự luận (e*, lt*, x*) và mỗi ví dụ mẫu của dạng bài (d*).
   Đợt 1 (14/12/2026): e1–e12 và các ví dụ dạng d2, d3, d5, d6, d7, d9.
   Đợt 2 (14/12/2026): e13, e14, lt1, lt2, x1–x8 và các ví dụ dạng d1, d4, d8, d10–d14 — đủ chương.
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
      MEO(R`Đường chéo của $A^{-1}$ là $\frac1{a_{ii}}$ — kiểm tra nhanh mọi bài nghịch đảo tam giác.`, R`Khả nghịch ⇔ mọi $a_{ii}\neq0$ (vì $\det A=a_{11}\cdots a_{nn}$).`, R`Cách 1: nhớ phần phụ của $\operatorname{adj}$ bị <b>chuyển vị</b>: $(\operatorname{adj}A)_{ij}=\tilde a_{ji}$.`),

    /* ===================== ĐỢT 2 — VÍ DỤ MẪU CÁC DẠNG ===================== */
    d1: K(1, "Đếm “số nhỏ hơn đứng sau”", "Ch. V §1.2–1.3", R`$\sigma=3\,1\,4\,2$: số 3 có $1,2$ đứng sau (2); số 1 → 0; số 4 có 2 đứng sau (1); số 2 → 0. Tổng $N=3$ lẻ ⇒ $\epsilon(\sigma)=-1$.`, "≈ 1 phút") +
      K(2, "Đếm số lần đổi chỗ hai số kề nhau", "Ch. V §1.3 (chuyển vị)", R`$3142\to1342$ (đổi 3,1) $\to1324$ (đổi 4,2) $\to1234$ (đổi 3,2): 3 lần ⇒ lẻ ⇒ $-1$. Mỗi lần đổi hai số kề nhau làm số nghịch thế tăng/giảm đúng 1.`, "≈ 1 phút") +
      K(3, "Phân tích chu trình", "Ch. V §1.3 · ngoài giáo trình (chu trình)", R`$1\to3\to4\to2\to1$: một chu trình độ dài 4 = tích của $4-1=3$ chuyển vị ⇒ $\epsilon=(-1)^3=-1$. Nhanh với hoán vị dài.`, "≈ 1 phút") +
      K(4, "Dấu hạng tử: sắp theo dòng thay vì theo cột", "Ch. V §1.4", R`$a_{31}a_{12}a_{43}a_{24}$ sắp theo cột $1,2,3,4$ ⇒ dòng $3,1,4,2=\sigma$ ⇒ dấu $-$. Kiểm: sắp theo dòng $a_{12}a_{24}a_{31}a_{43}$ ⇒ cột $2\,4\,1\,3=\sigma^{-1}$, cũng 3 nghịch thế ⇒ $-$ ✔.`, "≈ 1 phút") +
      BEST(R`$n\le6$: <b>Cách 1</b> (đếm từ trái sang phải, viết số đếm dưới mỗi số rồi cộng). Hoán vị dài ($n\ge8$) hoặc chỉ cần chẵn/lẻ: Cách 3 (chu trình độ dài $k$ góp $k-1$). Dấu hạng tử: sắp các thừa số theo <b>chỉ số cột</b> tăng dần rồi đọc chỉ số dòng.`) +
      MEO(R`$\sigma$ và $\sigma^{-1}$ luôn cùng ký số ⇒ sắp theo dòng hay theo cột đều được.`, R`Nếu hai thừa số trùng chỉ số dòng (hoặc cột) thì <b>không phải</b> hạng tử — kiểm tra điều này trước khi đếm.`, R`Hạng tử viết lộn xộn cả dòng lẫn cột: dấu $=(-1)^{N(\text{dòng})+N(\text{cột})}$, không cần sắp lại.`),
    d4: K(1, R`Ba tính chất: $\lambda^n$, tích, nghịch đảo`, "Ch. V §2.2–2.3", R`$\det3A=3^4\cdot2=162$; $\det(AB^2A^{-1})=2\cdot3^2\cdot\frac12=9$; $\det\big(2(AB)^{-1}\big)=2^4\cdot\dfrac1{6}=\dfrac83$. Mọi bài của dạng (Bài 3, 4, 5, ma trận phản đối xứng) đều quy về 4 công thức: $\det(AB)=\det A\det B$, $\det A^{-1}=\frac1{\det A}$, $\det{}^tA=\det A$, $\det(\lambda A)=\lambda^n\det A$.`, "≈ 2 phút") +
      K(2, R`Viết $\lambda A=(\lambda I)A$`, "Ch. V Mệnh đề 2.3, ví dụ 1.5b", R`$\det(3A)=\det(3I_4)\det A=3^4\cdot2$; $2(AB)^{-1}=(2I_4)(AB)^{-1}$ ⇒ $2^4\cdot\frac16$. Hiểu “vì sao $\lambda^n$”.`, "≈ 1 phút") +
      K(3, "Thử bằng ma trận chéo cụ thể", "Ch. V ví dụ 1.5b", R`$A=\operatorname{diag}(2,1,1,1)$, $B=\operatorname{diag}(3,1,1,1)$: $\det 3A=6\cdot27=162$ ✔, $AB^2A^{-1}=B^2$ ⇒ $9$ ✔, $2(AB)^{-1}=\operatorname{diag}(\frac13,2,2,2)$ ⇒ $\frac83$ ✔. Phát biểu tổng quát sai: phản ví dụ $A=B=I_2$.`, "≈ 1 phút (để kiểm)") +
      BEST(R`Cách 1 để trình bày (mỗi câu một dòng). Cách 3 là <b>phép thử 1 phút</b> — dùng cả để bác bỏ mệnh đề “đúng/sai” bằng phản ví dụ ($I_2$, ma trận chéo).`) +
      MEO(R`Lỗi số 1: $\det(3A)=3\det A$. Luôn hỏi “cấp mấy?” rồi viết $3^n$.`, R`Định thức là <b>số</b> ⇒ giao hoán: $\det(AB^2A^{-1})=\det B^2$ dù $AB\neq BA$.`, R`$\det(A+B)$: không có công thức — gặp là nghĩ đến “sai”.`),
    d8: K(1, "Cộng mọi cột vào cột 1", "Ch. V §2.2 biến đổi 3 · §3.1", R`Mỗi dòng có tổng $1+s$ ($s=a_1+\cdots+a_n$) ⇒ cột 1 thành $(1+s,\dots,1+s)$, đưa $1+s$ ra; $D_i-D_1$ ($i\ge2$) ⇒ tam giác đường chéo $1$ ⇒ $\det=1+a_1+\cdots+a_n$.`, "≈ 2 phút") +
      K(2, "Tách thành tổng (đa tuyến tính)", "Ch. V §2.2 (D1)(D2), Hệ quả 2", R`Cột $j=e_j+a_j\mathbf1$; trong $2^n$ định thức con chỉ còn $\det I=1$ và $n$ định thức có đúng một cột $a_j\mathbf1$ (mỗi cái bằng $a_j$) ⇒ $1+\sum a_j$.`, "≈ 5 phút") +
      K(3, "Truy hồi (cho dạng ba đường chéo)", "Ch. V §3.2, ví dụ 3.2b", R`Khai triển dòng/cột đầu ⇒ $D_n=pD_{n-1}-qD_{n-2}$; giải truy hồi. Ví dụ $2,1,1$: $D_n=2D_{n-1}-D_{n-2}$ ⇒ $D_n=n+1$ (Bài bổ sung 6).`, "≈ 5 phút") +
      K(4, "Vandermonde (cho dạng lũy thừa)", "Ch. V §2.2", R`Các dòng (cột) có dạng $(1,t,t^2,\dots,t^{n-1})$ ⇒ $\prod_{i\lt j}(x_j-x_i)$, ví dụ $V(1,2,3,4)=12$.`, "≈ 1 phút") +
      K(5, R`Thử $n=1,2,3$ để đoán và kiểm`, "Ch. V ví dụ 1.5a", R`Bài 7: $n=1$: $1+a_1$; $n=2$: $(1+a_1)(1+a_2)-a_1a_2=1+a_1+a_2$ ⇒ đoán $1+\sum a_i$. Không thay được chứng minh.`, "≈ 1 phút") +
      BEST(R`Nhận dạng trước khi làm: <b>các dòng cùng tổng</b> ⇒ Cách 1; <b>ba đường chéo</b> ⇒ Cách 3; <b>lũy thừa</b> ⇒ Cách 4; đề ghi “phân tích thành tổng” ⇒ bắt buộc Cách 2. Luôn dành 1 phút cho Cách 5 để kiểm đáp số.`) +
      MEO(R`Đáp số cấp $n$ phải đúng với $n=1$ — thử ngay sau khi tìm ra.`, R`“Cộng mọi cột vào cột 1” không làm đổi định thức (biến đổi 3); nhưng đưa nhân tử chung ra thì phải nhân lại.`, R`Truy hồi có nghiệm kép ($\alpha=\beta$) thì công thức $\frac{\alpha^{n+1}-\beta^{n+1}}{\alpha-\beta}$ không dùng được — giải trực tiếp.`),
    d10: K(1, "Ma trận phụ hợp", "Ch. V §4.1", R`$\det A=-1$; bảng phần phụ $\begin{pmatrix}-12&-3&7\\8&2&-5\\5&1&-3\end{pmatrix}$, <b>chuyển vị</b> rồi chia cho $-1$ ⇒ $A^{-1}=\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$.`, "≈ 6 phút") +
      K(2, R`Gauss–Jordan $(A\mid I)\to(I\mid A^{-1})$`, "Ch. II", R`$D_2-2D_1$, $D_3+D_1$ ⇒ dòng 2 $(0,-3,-1)$, dòng 3 $(0,5,2)$; trụ $-3$ sẽ sinh phân số; mẹo: $D_2\to2D_2+D_3=(0,-1,0)$ cho trụ $-1$, khử tiếp ⇒ cùng kết quả, không phân số.`, "≈ 6–7 phút") +
      K(3, R`Giải hệ $Ax=y$ theo $y$`, "Ch. II hệ phương trình", R`Viết $x=A^{-1}y$: khử theo ẩn $x_1,x_2,x_3$ với vế phải là chữ $y_1,y_2,y_3$; hệ số của $y_j$ là cột $j$ của $A^{-1}$. Thực chất là Cách 2 viết dạng hệ.`, "≈ 8 phút") +
      BEST(R`$2\times2$ ⇒ luôn phụ hợp (đổi chỗ đường chéo, đổi dấu ngoài đường chéo, chia $\det$). $3\times3$ ⇒ <b>phụ hợp</b> khi $\det$ nhỏ (như $-1$, $4$) vì chỉ có 9 định thức cấp 2, không phân số giữa chừng; Gauss–Jordan khi đề yêu cầu hoặc khi ma trận nhiều số 0. Cấp $\ge4$ ⇒ Gauss–Jordan.`) +
      MEO(R`Kiểm tra 30 giây: dòng 1 của $A$ nhân cột 1 của $A^{-1}$ phải ra 1, nhân cột 2 ra 0.`, R`Bẫy lớn nhất: quên <b>chuyển vị</b> bảng phần phụ. Kiểm: $\tilde a_{12}$ phải nằm ở ô $(2,1)$ của $\operatorname{adj}A$.`, R`Dấu bàn cờ $(-1)^{i+j}$: ô $(1,2),(2,1),(2,3),(3,2)$ mang dấu $-$.`, R`$\det A=\pm1$ và $A$ nguyên ⇒ $A^{-1}$ nguyên: thấy phân số là biết sai.`),
    d11: K(1, R`Phụ hợp $2\times2$ giữ tham số`, "Ch. V §4.1", R`$\det=4-x^2\neq0\iff x\neq\pm2$; $A^{-1}=\dfrac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}$.`, "≈ 2 phút") +
      K(2, R`Gauss–Jordan có tham số`, "Ch. II", R`Chia dòng 1 cho 2, $D_2-xD_1$ ⇒ trụ $2-\frac{x^2}2=\frac{4-x^2}2$; phải <b>xét riêng</b> $x=\pm2$ trước khi chia. Cùng kết quả nhưng dài và dễ quên trường hợp.`, "≈ 5 phút") +
      K(3, R`Tách $A=2I+xK$, $K^2=I$`, "Ch. II phép nhân ma trận", R`$K=\begin{pmatrix}0&1\\1&0\end{pmatrix}$: $(2I+xK)(2I-xK)=4I-x^2K^2=(4-x^2)I$ ⇒ $A^{-1}=\dfrac{2I-xK}{4-x^2}$ — giống “nhân liên hợp”.`, "≈ 1 phút") +
      BEST(R`Cách 1 cho mọi ma trận có tham số cấp 2, 3: phụ hợp <b>không chia</b> cho biểu thức chứa tham số ở giữa chừng, chỉ chia một lần cho $\det$ ở cuối. Gauss–Jordan với tham số dễ mất trường hợp.`) +
      MEO(R`Thứ tự bắt buộc: tính $\det$ → phân tích nhân tử → loại nghiệm → rồi mới viết $A^{-1}$.`, R`Thử nhanh tại $x=0$: $A=2I$ ⇒ $A^{-1}=\frac12I$; công thức cho $\frac14\begin{pmatrix}2&0\\0&2\end{pmatrix}$ ✔.`, R`Tham số thực: $x^2+1$, $x^2+2$ luôn dương ⇒ “khả nghịch với mọi $x$”.`),
    d12: K(1, "Công thức Cramer", "Ch. V §4.2", R`$\det A=5$, $\det A_1=5$, $\det A_2=10$, $\det A_3=15$ ⇒ $(x,y,z)=(1,2,3)$. Bốn định thức cấp 3 (Sarrus).`, "≈ 6 phút") +
      K(2, R`Khử Gauss ma trận mở rộng $(A\mid b)$`, "Ch. II", R`Đổi $D_1\leftrightarrow D_2$ để trụ 1; khử ⇒ $\left(\begin{array}{ccc|c}1&0&0&1\\0&1&0&2\\0&0&1&3\end{array}\right)$.`, "≈ 3 phút") +
      K(3, R`Cộng trừ phương trình (lớp 10)`, "THPT", R`(1)+(2): $3x+2z=9$; (2)+(3): $2x+3z=11$ ⇒ $x=1$, $z=3$, rồi $y=6-1-3=2$. Khử $y$ vì hệ số $\pm1$.`, "≈ 2 phút") +
      K(4, R`$x=A^{-1}b$ bằng phụ hợp`, "Ch. V §4.1", R`$A^{-1}=\frac15\begin{pmatrix}3&1&-2\\-1&3&-1\\-2&1&3\end{pmatrix}$, nhân với $(3,6,5)$ ⇒ $(1,2,3)$. Dài nhất — chỉ khi đề cần cả $A^{-1}$.`, "≈ 8 phút") +
      K(5, "Nội suy đa thức (phần thứ hai của dạng)", "Ch. V §4.2 · THPT", R`Qua $(1,2),(2,3),(3,6)$: hệ Cramer $\det=2$ ⇒ $P=x^2-2x+3$. Nhanh: sai phân $2,3,6\to1,3\to2$ ⇒ hệ số $x^2$ là $\frac22=1$, rồi giải 2 ẩn còn lại.`, "≈ 3 phút") +
      BEST(R`Đề ghi “<b>bằng công thức Cramer</b>” ⇒ bắt buộc Cách 1 (mẹo: tính $x,y$ bằng Cramer, rồi $z$ thay vào phương trình 2 để kiểm/tiết kiệm). Đề chỉ ghi “giải hệ” ⇒ Cách 3 hoặc Cách 2 nhanh gấp đôi.`) +
      MEO(R`Cramer chỉ dùng khi $\det A\neq0$ — tính $\det A$ <b>trước tiên</b>.`, R`$A_i$: thay <b>cột</b> $i$ (không phải dòng) bởi vế phải.`, R`Thử lại vào cả 3 phương trình — 20 giây, bắt được mọi sai dấu.`),
    d13: K(1, "Tử thức (định thức con)", "Ch. V §4.3", R`$\det A=m-6$. $m\neq6$ ⇒ hạng 3. $m=6$: tử thức $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$ ⇒ hạng 2.`, "≈ 2 phút") +
      K(2, "Khử Gauss về bậc thang", "Ch. II §hạng", R`$D_2-2D_1=(0,0,m-6)$, $D_3-D_1=(0,-1,-2)$; đổi chỗ ⇒ bậc thang với trụ $1,-1,m-6$ ⇒ hạng 3 nếu $m\neq6$, hạng 2 nếu $m=6$.`, "≈ 2 phút") +
      K(3, "Nhìn quan hệ giữa các dòng", "Ch. III ĐLTT", R`Dòng 2 $=(2,4,m)$ so với $2\cdot$dòng 1 $=(2,4,6)$: bằng nhau đúng khi $m=6$; dòng 1, dòng 3 không tỉ lệ ⇒ hạng $\ge2$. Phải lập luận thêm $m\neq6$ ⇒ ĐLTT (cần Cách 1 hoặc 2).`, "≈ 1 phút") +
      BEST(R`Ma trận <b>vuông</b> có tham số ⇒ Cách 1: một định thức cho ngay mọi trường hợp “hạng đủ”, rồi chỉ xét riêng các nghiệm. Ma trận <b>không vuông</b> (ví dụ $3\times4$) ⇒ Cách 2 (khử Gauss) thường nhanh hơn xét nhiều tử thức.`) +
      MEO(R`Khi $\det=0$, tìm một tử thức cấp 2 khác 0 ở góc “không chứa tham số” — ở đây dòng 1, 3.`, R`Bẫy: chưa xét riêng giá trị làm $\det=0$ mà kết luận luôn “hạng 2”.`, R`Phương pháp tử thức bao quanh: chỉ cần xét các tử thức cấp $r+1$ <b>chứa</b> tử thức cấp $r$ đã chọn.`),
    d14: K(1, R`Ma trận Gram $\sqrt{\det{}^tAA}$`, "Ch. V §4.5", R`$\,{}^tAA=\begin{pmatrix}10&6\\6&14\end{pmatrix}$, $\det=104$ ⇒ diện tích $\sqrt{104}=2\sqrt{26}$. Dùng được trong $\mathbb R^n$ bất kỳ.`, "≈ 2 phút") +
      K(2, "Tích có hướng", "Ch. I", R`$a_1\times a_2=(2,-6,8)$ ⇒ $\|a_1\times a_2\|=\sqrt{4+36+64}=\sqrt{104}$. Chỉ trong $\mathbb R^3$.`, "≈ 1 phút") +
      K(3, R`$\|a\|^2\|b\|^2-\langle a,b\rangle^2$`, R`Ch. I · THPT ($S=ab\sin\varphi$)`, R`$10\cdot14-6^2=104$ — chính là $\det$ của ma trận Gram viết khác đi.`, "≈ 1 phút") +
      K(4, R`Tổng bình phương các định thức con cấp 2`, "Ngoài giáo trình (Cauchy–Binet)", R`Các định thức con của $\begin{pmatrix}3&1&0\\1&3&2\end{pmatrix}$: $8,\ 6,\ 2$ ⇒ $64+36+4=104$. Chỉ để kiểm.`, "≈ 1 phút") +
      BEST(R`Trong $\mathbb R^3$: <b>tích có hướng</b> (Cách 2) hoặc Cách 3 — 1 phút. Trong $\mathbb R^n$, $n\ge4$: Gram (Cách 1). Thể tích $n$ vector trong $\mathbb R^n$: $|\det|$ ma trận các cột. Hướng: dấu của $\det$. Hệ hàm ĐLTT: Wronskian $\neq0$ <b>tại một điểm</b> (chọn $x=0$).`) +
      MEO(R`Gram là $\,{}^tA A$ (các tích vô hướng), không phải $A\,{}^tA$ — với $A$ cỡ $3\times2$ hai ma trận này khác cỡ.`, R`Nhớ lấy căn: $\det G$ là <b>bình phương</b> diện tích.`, R`Wronskian bằng 0 <b>không</b> suy ra phụ thuộc tuyến tính (câu hỏi mục 4.6).`),

    /* ===================== ĐỢT 2 — BÀI TỰ LUẬN ===================== */
    e13: H(R`a) $\begin{pmatrix}0&1\\2&0\end{pmatrix}$`) +
      K(1, R`Công thức $2\times2$`, "Ch. V §4.1", R`$\det=-2$, $\operatorname{adj}=\begin{pmatrix}0&-1\\-2&0\end{pmatrix}$ ⇒ $A^{-1}=\begin{pmatrix}0&\frac12\\1&0\end{pmatrix}$.`, "≈ 1 phút") +
      K(2, "Nhìn ánh xạ ngược", "Ch. II · Ch. IV", R`$A(u,v)=(v,2u)$ ⇒ ngược: $(p,q)\mapsto(\frac q2,p)$ ⇒ $\begin{pmatrix}0&\frac12\\1&0\end{pmatrix}$. Ma trận “chéo phụ” $\begin{pmatrix}0&a\\b&0\end{pmatrix}^{-1}=\begin{pmatrix}0&\frac1b\\\frac1a&0\end{pmatrix}$.`, "≈ 30 giây") +
      H(R`b) $\det=-1$ và c) $\det=4$`) +
      K(3, "Ma trận phụ hợp", "Ch. V §4.1", R`b) phần phụ $\begin{pmatrix}-12&-3&7\\8&2&-5\\5&1&-3\end{pmatrix}$ ⇒ $A^{-1}=\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$. c) phần phụ $\begin{pmatrix}-6&2&2\\-1&-1&1\\11&-1&-3\end{pmatrix}$ ⇒ $A^{-1}=\frac14\begin{pmatrix}-6&-1&11\\2&-1&-1\\2&1&-3\end{pmatrix}$.`, "≈ 6 phút / ý") +
      K(4, R`Gauss–Jordan $(A\mid I)$`, "Ch. II", R`c) trụ 1 sẵn ở cột 1: $D_2-D_1$, $D_3-D_1$ ⇒ $(0,-3,1)$, $(0,-1,-1)$; đổi chỗ để trụ $-1$, khử tiếp ⇒ cùng kết quả, có phân số $\frac14$ ở bước cuối.`, "≈ 7 phút / ý") +
      BEST(R`a) Cách 1/2 (vài giây). b), c) phụ hợp (Cách 3) — $\det$ nhỏ, 9 định thức cấp 2 toàn số nguyên; với c) đưa $\frac14$ ra ngoài, không nhân vào. Gauss–Jordan cũng được, ngang thời gian.`) +
      MEO(R`b) $\det=-1$ ⇒ $A^{-1}=-\operatorname{adj}A$, toàn số nguyên.`, R`Kiểm tra bằng một dòng × một cột: c) dòng 1 $(1,2,3)$ × cột 1 $\frac14(-6,2,2)$ $=\frac14(-6+4+6)=1$ ✔.`, R`Quên chuyển vị là lỗi thường gặp nhất — b) bảng phần phụ <b>không</b> đối xứng nên sai sẽ lộ ngay khi kiểm.`),
    e14: H(R`1) $\begin{pmatrix}x&1\\-1&x\end{pmatrix}$ và 2) $\begin{pmatrix}2&x\\x&2\end{pmatrix}$`) +
      K(1, R`Phụ hợp $2\times2$`, "Ch. V §4.1", R`1) $\det=x^2+1>0$ ⇒ mọi $x$; $A^{-1}=\frac1{x^2+1}\begin{pmatrix}x&-1\\1&x\end{pmatrix}$. 2) $\det=4-x^2$ ⇒ $x\neq\pm2$; $A^{-1}=\frac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}$.`, "≈ 2 phút") +
      K(2, R`“Nhân liên hợp”: $A=xI+J$, $J^2=-I$`, "Ch. II phép nhân ma trận", R`1) $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$: $(xI+J)(xI-J)=(x^2+1)I$. 2) $K=\begin{pmatrix}0&1\\1&0\end{pmatrix}$: $(2I+xK)(2I-xK)=(4-x^2)I$. Giống $\frac1{a+bi}=\frac{a-bi}{a^2+b^2}$.`, "≈ 1 phút") +
      H(R`3) và 4) — cấp 3 có tham số`) +
      K(3, "Phụ hợp giữ tham số", "Ch. V §4.1, §2.2 (Vandermonde)", R`3) $\det=4(x^2+2)>0$; $A^{-1}=\frac1{4(x^2+2)}\begin{pmatrix}x^2+4&-2x&x^2\\2x&4&-2x\\x^2&2x&x^2+4\end{pmatrix}$. 4) $\det=V(x,1,3)=2(x-1)(x-3)$; $\operatorname{adj}=\begin{pmatrix}6&3x^2-9x&x-x^2\\-8&9-x^2&x^2-1\\2&x-3&1-x\end{pmatrix}$.`, "≈ 8 phút / ý") +
      K(4, "Gauss–Jordan có tham số", "Ch. II", R`Được, nhưng phải chia cho biểu thức chứa $x$ (như $2+\frac{x^2}2$, $1-x$) và <b>xét riêng</b> từng trường hợp — dài gấp đôi, dễ thiếu trường hợp. Không khuyên dùng.`, "≈ 15 phút / ý") +
      H(R`5) $\begin{pmatrix}\sin x&0&\cos x\\0&1&0\\-\cos x&0&\sin x\end{pmatrix}$`) +
      K(5, "Ma trận trực giao: $A^{-1}={}^tA$", "Ch. I tích vô hướng · ngoài giáo trình (ma trận trực giao)", R`Các cột có độ dài 1, đôi một vuông góc ⇒ $\,{}^tAA=I$ ⇒ $A^{-1}={}^tA$. Đây là phép quay trong mặt phẳng $Oxz$, ngược lại là quay góc đối.`, "≈ 1 phút") +
      K(6, "Phụ hợp (kiểm)", "Ch. V §4.1, §3.2", R`Khai triển dòng 2: $\det=\sin^2x+\cos^2x=1$; $\operatorname{adj}A=\begin{pmatrix}\sin x&0&-\cos x\\0&1&0\\\cos x&0&\sin x\end{pmatrix}={}^tA$ ✔.`, "≈ 5 phút") +
      BEST(R`Có tham số ⇒ <b>phụ hợp</b> (chỉ chia cho $\det$ một lần ở cuối). Cấp 2 thì dùng luôn công thức $2\times2$. Ma trận có cột trực chuẩn (sin/cos) ⇒ $A^{-1}={}^tA$, nhưng nên ghi thêm một dòng $\,{}^tAA=I$ để chứng minh.`) +
      MEO(R`Thử tại một giá trị dễ: 3) $x=0$ ⇒ $A=2I$, công thức cho $\frac18\cdot4I=\frac12I$ ✔. 4) $x=0$: $\det=6=2\cdot(-1)(-3)$ ✔.`, R`$x^2+1$, $x^2+2$ không có nghiệm thực ⇒ “khả nghịch với mọi $x$” — đừng quên chữ “thực”.`, R`Ma trận 4) là Vandermonde của $x,1,3$ (theo dòng) — đọc ngay $\det$, không khai triển.`),
    lt1: K(1, "Ma trận phụ hợp + đối xứng", "Ch. V §4.1", R`$\det=4$; tính $\tilde a_{11}=3$, $\tilde a_{12}=-1$; vì $A$ không đổi khi đổi chỗ đồng thời hai dòng và hai cột cùng chỉ số (mọi vị trí “bình đẳng”), các phần phụ trên đường chéo đều bằng $3$, ngoài đường chéo đều bằng $-1$ (kiểm thêm $\tilde a_{23}=-1$) ⇒ $A^{-1}=\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$.`, "≈ 3 phút") +
      K(2, R`Gauss–Jordan $(A\mid I)$`, "Ch. II", R`Mẹo: $D_1\to D_1+D_2+D_3$ ⇒ dòng 1 $=(4,4,4\mid1,1,1)$, chia 4; trừ khỏi các dòng ⇒ nhanh về $(I\mid A^{-1})$.`, "≈ 5 phút") +
      K(3, R`$A=I+J$ với $J^2=3J$`, "Ch. II phép nhân ma trận", R`$J$ là ma trận toàn số 1: $J^2=3J$. Thử $(I+J)(I+tJ)=I+(1+t+3t)J=I$ khi $t=-\frac14$ ⇒ $A^{-1}=I-\frac14J$.`, "≈ 1 phút") +
      K(4, R`Đa thức triệt tiêu $A^2-5A+4I=O$`, "Ch. II · ngoài giáo trình", R`Kiểm trực tiếp $A^2=\begin{pmatrix}6&5&5\\5&6&5\\5&5&6\end{pmatrix}=5A-4I$ ⇒ $A(5I-A)=4I$ ⇒ $A^{-1}=\frac14(5I-A)$.`, "≈ 2 phút") +
      BEST(R`Đi thi: Cách 1 (3 phút, đối xứng giảm công tính). Thấy dạng “$a$ trên đường chéo, $b$ ngoài đường chéo” ⇒ Cách 3 cho đáp số trong 1 phút để kiểm.`) +
      MEO(R`Ma trận đối xứng ⇒ $\operatorname{adj}A$ đối xứng ⇒ không lo nhầm chuyển vị.`, R`Dạng $aI+bJ$ ($n\times n$) có nghịch đảo cùng dạng $pI+qJ$ — chỉ cần tìm 2 số.`, R`Kiểm: tổng mỗi dòng của $A$ là 4 ⇒ tổng mỗi dòng của $A^{-1}$ là $\frac14$: $\frac14(3-1-1)$ ✔.`),
    lt2: K(1, R`Thay $x$ và $-x$`, "Ch. III ĐLTT · tính chẵn lẻ (THPT)", R`$a\sin^2x+b|\sin x|\sin x+c\sin x=0$. Với $s=\sin x\in(0,\sin1]$: $(a+b)s^2+cs=0$; thay $-x$: $(a-b)s^2-cs=0$. Cộng ⇒ $a=0$; còn $bs+c=0$ với vô số $s$ ⇒ $b=c=0$.`, "≈ 4 phút") +
      K(2, "Chọn ba điểm, lập định thức giá trị", "Ch. II hệ thuần nhất · Ch. V §4.1", R`Thay $x=\alpha,-\alpha,\beta$ ($0\lt\alpha\neq\beta\le1$) được hệ 3 ẩn $a,b,c$. Với $s=\sin\alpha$, $t=\sin\beta$: $\det\begin{pmatrix}s^2&s^2&s\\s^2&-s^2&-s\\t^2&t^2&t\end{pmatrix}=-2s^3t(s-t)\neq0$ ⇒ chỉ có nghiệm $0$. Ví dụ $\frac\pi6,-\frac\pi6,\frac\pi4$: $\det=\frac{2-\sqrt2}{16}$.`, "≈ 5 phút") +
      K(3, "Vì sao Wronskian bằng 0 (phần “không mâu thuẫn”)", "Ch. V §4.6 · logic mệnh đề", R`Trên $(0,1]$: $|\sin x|\sin x=\sin^2x$ ⇒ hai cột đầu của $W$ trùng; trên $[-1,0)$: đối nhau ⇒ $W=0$ ($x\neq0$). Định lý: “$W(x_0)\neq0$ ⇒ ĐLTT” là điều kiện <b>đủ</b>; mệnh đề đảo “ĐLTT ⇒ $W\neq0$” không được khẳng định ⇒ không mâu thuẫn.`, "≈ 4 phút") +
      BEST(R`Trình bày: Cách 3 (giải thích logic) + Cách 1 (chứng minh ĐLTT, gọn nhất). Cách 2 hợp khi không thấy tính đối xứng.`) +
      MEO(R`Hàm có $|\cdot|$ thường “dán” hai hàm khác nhau ⇒ thử đối xứng $x\leftrightarrow-x$.`, R`Hệ hàm phụ thuộc trên một khoảng con ($[0,1]$) vẫn có thể ĐLTT trên khoảng lớn — ĐLTT phải xét trên <b>cả</b> miền.`, R`Mẫu câu chốt: “Wronskian khác 0 là điều kiện đủ, không phải điều kiện cần.”`),
    x1: K(1, "Đếm “số nhỏ hơn đứng sau”", "Ch. V §1.2–1.3", R`$2\,4\,1\,5\,3$: $1+2+0+1+0=4$ ⇒ chẵn ⇒ $\epsilon=+1$. Hạng tử 1: sắp theo cột $1..5$ ⇒ dòng $2,4,1,5,3=\sigma$ ⇒ $+$. Hạng tử 2: dòng theo cột là $2,1,3,4,5$ ⇒ 1 nghịch thế ⇒ $-$.`, "≈ 2 phút") +
      K(2, "Chu trình / chuyển vị", "Ch. V §1.3 · ngoài giáo trình (chu trình)", R`$\sigma$: $1\to2\to4\to5\to3\to1$ — một chu trình độ dài 5 ⇒ $5-1=4$ chuyển vị ⇒ $+1$. Hạng tử 2 ứng với hoán vị $2\,1\,3\,4\,5$ = một chuyển vị $(1\,2)$ ⇒ $-1$ ngay.`, "≈ 1 phút") +
      K(3, R`Không sắp lại: $(-1)^{N(\text{dòng})+N(\text{cột})}$`, "Ch. V §1.4", R`Hạng tử 2 viết theo dòng $1..5$ (N = 0), cột $2,1,3,4,5$ (N = 1) ⇒ $(-1)^1=-1$. Hạng tử 1 viết theo cột $1..5$, dòng $=\sigma$ ⇒ $(-1)^4$.`, "≈ 1 phút") +
      BEST(R`Cách 1 cho ký số; với hạng tử “gần đường chéo” như $a_{12}a_{21}a_{33}a_{44}a_{55}$ thì Cách 2 (thấy ngay một chuyển vị).`) +
      MEO(R`Kiểm trước: mỗi chỉ số dòng và mỗi chỉ số cột xuất hiện <b>đúng một lần</b> ⇒ mới là hạng tử.`, R`Đếm theo hàng: viết số đếm dưới mỗi chữ số rồi cộng — tránh đếm sót.`, R`Hoán vị khác đồng nhất đúng ở hai vị trí là một chuyển vị ⇒ dấu $-$.`),
    x2: K(1, "Công thức Vandermonde", "Ch. V §2.2", R`$V(1,2,3,4)=(2-1)(3-1)(4-1)(3-2)(4-2)(4-3)=12$; $V(a,b,c)=(b-a)(c-a)(c-b)$.`, "≈ 1 phút") +
      K(2, R`Khử Gauss rồi đưa thừa số ra`, "Ch. V §3.1, (D2)", R`$D_i-D_1$: còn $\begin{vmatrix}1&3&7\\2&8&26\\3&15&63\end{vmatrix}$; đưa $2$, $3$ ra khỏi dòng 2, 3: $6\begin{vmatrix}1&3&7\\1&4&13\\1&5&21\end{vmatrix}=6\cdot2=12$.`, "≈ 4 phút") +
      K(3, "Lập luận đa thức (chứng minh công thức)", "Ch. V §2.2 · Ch. 0 đa thức", R`$V(a,b,c)$ là đa thức bậc 2 theo $c$, triệt tiêu tại $c=a$, $c=b$ (hai dòng trùng), hệ số $c^2$ là $V(a,b)=b-a$ ⇒ $(b-a)(c-a)(c-b)$.`, "≈ 3 phút") +
      K(4, "Sarrus trực tiếp (cho định thức cấp 3)", "Ch. V ví dụ 1.5a", R`$bc^2+ab^2+a^2c-a^2b-b^2c-ac^2$, phân tích nhân tử ⇒ $(b-a)(c-a)(c-b)$. Dễ sai khi phân tích.`, "≈ 4 phút") +
      BEST(R`Thấy dòng (hoặc cột) dạng $1,t,t^2,\dots$ ⇒ Cách 1, viết đủ các thừa số theo thứ tự “sau trừ trước”. Cách 3 nếu đề yêu cầu chứng minh.`) +
      MEO(R`$V=0\iff$ hai trong các $x_i$ <b>bằng nhau</b> (hai dòng trùng).`, R`Số thừa số $=\binom n2$: cấp 4 có 6 thừa số — đếm lại để không sót.`, R`Giáo trình in nhầm thừa số cuối $(y-z)$; đúng là $(z-y)$ — sai dấu là sai đáp số.`),
    x3: K(1, "Công thức Cramer (đề yêu cầu)", "Ch. V §4.2", R`$\det A=5$; $\det A_1=5$, $\det A_2=10$, $\det A_3=15$ ⇒ $(1,2,3)$.`, "≈ 6 phút") +
      K(2, R`Khử Gauss $(A\mid b)$`, "Ch. II", R`Đưa $(A\mid b)$ về $(I\mid(1,2,3))$ — kiểm nghiệm nhanh.`, "≈ 3 phút") +
      K(3, "Cộng trừ phương trình", "THPT", R`(1)+(2): $3x+2z=9$; (2)+(3): $2x+3z=11$ ⇒ $x=1$, $z=3$, $y=2$.`, "≈ 2 phút") +
      BEST(R`Đề ghi “bằng công thức Cramer” ⇒ <b>phải</b> trình bày Cách 1 (đủ 4 định thức). Cách 3 làm nháp trong 1 phút để biết trước đáp số, phát hiện ngay $\det A_i$ nào tính sai.`) +
      MEO(R`Biết trước nghiệm $(1,2,3)$ ⇒ dự đoán $\det A_i=5x_i$: $5,10,15$.`, R`Bẫy: thay nhầm dòng thay vì cột; quên kiểm $\det A\neq0$.`, R`Thử lại vào cả 3 phương trình.`),
    x4: K(1, "Tử thức", "Ch. V §4.3", R`$\det A=m-6$ ⇒ $m\neq6$: hạng 3; $m=6$: $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$ ⇒ hạng 2.`, "≈ 2 phút") +
      K(2, "Khử Gauss", "Ch. II", R`$D_2-2D_1=(0,0,m-6)$, $D_3-D_1=(0,-1,-2)$ ⇒ bậc thang, trụ $1,-1,m-6$.`, "≈ 2 phút") +
      K(3, "Nhìn dòng tỉ lệ", "Ch. III", R`$m=6$ ⇒ dòng 2 $=2\cdot$dòng 1 ⇒ hạng $\le2$; dòng 1, 3 không tỉ lệ ⇒ hạng 2.`, "≈ 30 giây") +
      BEST(R`Đề ghi “bằng phương pháp tử thức” ⇒ Cách 1 (cũng là nhanh nhất cho ma trận vuông). Cách 2, 3 để kiểm.`) +
      MEO(R`Khai triển $\det$ theo dòng 3 $(1,1,1)$ hoặc Sarrus — kết quả bậc 1 theo $m$.`, R`Tách hai trường hợp rõ ràng, kết luận đủ cả hai.`),
    x5: H(R`a) Hướng của $(u,v,w)$`) +
      K(1, R`Dấu của $\det(u,v,w)$`, "Ch. V §4.4", R`$\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}=2>0$ ⇒ thuận.`, "≈ 1 phút") +
      K(2, R`Tích hỗn tạp $(u\times v)\cdot w$`, "Ch. I", R`$u\times v=(-1,1,1)$, $\cdot\,w=0+1+1=2$ — cùng số với Cách 1.`, "≈ 1 phút") +
      H(R`b) Thể tích: hộp $2$, tứ diện $\frac13$ — $|\det|$ và $\frac16|\det|$ (Ch. I, §4.5)`) +
      H(R`c) Diện tích hình bình hành $(u,v)$`) +
      K(3, "Ma trận Gram (đề yêu cầu)", "Ch. V §4.5", R`$G=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $\det G=3$ ⇒ $\sqrt3$.`, "≈ 1 phút") +
      K(4, "Tích có hướng / góc", "Ch. I · THPT", R`$\|u\times v\|=\|(-1,1,1)\|=\sqrt3$. Hoặc $\|u\|=\|v\|=\sqrt2$, $\cos\varphi=\frac12$ ⇒ $\varphi=60^\circ$ ⇒ $S=2\sin60^\circ=\sqrt3$.`, "≈ 1 phút") +
      BEST(R`a), b): một định thức $\det(u,v,w)=2$ trả lời cả hai ý. c) đề yêu cầu Gram ⇒ Cách 3; dùng Cách 4 để kiểm. Trong $\mathbb R^3$ tích có hướng tính luôn được cả $\det$ ở a).`) +
      MEO(R`Tứ diện $=\frac16$ hộp; tam giác $=\frac12$ hình bình hành.`, R`Gram cho <b>bình phương</b> diện tích — nhớ lấy căn.`, R`Thuận/nghịch phụ thuộc <b>thứ tự</b>: $(v,u,w)$ sẽ nghịch.`),
    x6: K(1, "Khai triển cột 1 → truy hồi", "Ch. V §3.2, ví dụ 3.2b", R`$D_n=2D_{n-1}-D_{n-2}$, $D_1=2$, $D_2=3$ ⇒ $D_n-D_{n-1}=1$ ⇒ $D_n=n+1$.`, "≈ 5 phút") +
      K(2, "Khử Gauss, các trụ “trượt”", "Ch. V §3.1", R`$D_2-\frac12D_1$, $D_3-\frac23D_2$, …: trụ $2,\frac32,\frac43,\dots,\frac{n+1}n$ ⇒ tích “rút gọn dây chuyền” $=n+1$.`, "≈ 5 phút") +
      K(3, R`Thử $n=1,2,3,4$ rồi quy nạp`, "Ch. V ví dụ 1.5a · quy nạp (THPT)", R`$D_1..D_4=2,3,4,5$ ⇒ đoán $n+1$; quy nạp: $D_n=2n-(n-1)=n+1$ (dùng truy hồi Cách 1).`, "≈ 4 phút") +
      K(4, "Phương trình đặc trưng", "Ngoài giáo trình (dãy truy hồi tuyến tính)", R`$r^2-2r+1=0$ có nghiệm kép $r=1$ ⇒ $D_n=c_1+c_2n$; từ $D_1=2$, $D_2=3$ ⇒ $c_1=c_2=1$.`, "≈ 2 phút") +
      BEST(R`Cách 1 (chuẩn mực, đúng gợi ý). Ghi rõ hai định thức con khi khai triển cột 1 — đây là chỗ chấm điểm. Cách 2 đẹp nhưng phải trình bày “…” cẩn thận.`) +
      MEO(R`Khai triển cột 1: phần tử $(2,1)$ mang dấu $-$; định thức con của nó khai triển tiếp theo dòng 1 ra $D_{n-2}$.`, R`Nghiệm kép $\alpha=\beta=1$ ⇒ không dùng được $\frac{\alpha^{n+1}-\beta^{n+1}}{\alpha-\beta}$; nhưng $\alpha^n+\alpha^{n-1}\beta+\cdots+\beta^n=n+1$ vẫn đúng.`, R`Kiểm $n=2$: $4-1=3$ ✔.`),
    x7: H(R`a) $\{1,x,x^2\}$`) +
      K(1, "Wronskian", "Ch. V §4.6", R`$W$ tam giác trên, đường chéo $1,1,2$ ⇒ $\det W=2\neq0$.`, "≈ 1 phút") +
      K(2, "Đa thức đồng nhất 0", "Ch. 0 đa thức · Ch. III", R`$a+bx+cx^2=0$ với mọi $x$ ⇒ đa thức có vô số nghiệm ⇒ $a=b=c=0$.`, "≈ 1 phút") +
      H(R`b) $\{e^x,e^{2x},e^{3x}\}$`) +
      K(3, "Wronskian, đưa $e^{kx}$ ra ngoài", "Ch. V §4.6, (D2), Vandermonde", R`$\det W=e^{6x}\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}=2e^{6x}\neq0$.`, "≈ 3 phút") +
      K(4, R`Wronskian tại $x=0$`, "Ch. V §4.6", R`Chỉ cần khác 0 <b>tại một điểm</b>: $W(0)=\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}=V(1,2,3)=2\neq0$.`, "≈ 1 phút") +
      K(5, R`Đổi biến $t=e^x$`, "Ch. 0 · Ch. III", R`$ae^x+be^{2x}+ce^{3x}=0$ ⇒ $at+bt^2+ct^3=0$ với mọi $t>0$ ⇒ đa thức có vô số nghiệm ⇒ $a=b=c=0$.`, "≈ 1 phút") +
      BEST(R`Đề ghi “dùng Wronskian” ⇒ Cách 1 cho a), <b>Cách 4</b> cho b) (tính tại $x=0$, khỏi đưa $e^{kx}$ ra). Không bắt buộc Wronskian ⇒ Cách 2, 5 nhanh nhất.`) +
      MEO(R`Hàm mũ $e^{\lambda_ix}$ với các $\lambda_i$ khác nhau: $W(0)=V(\lambda_1,\dots,\lambda_n)\neq0$.`, R`Bẫy: dòng 2, 3 của $W$ là đạo hàm cấp 1, cấp 2 — $(e^{3x})''=9e^{3x}$, không phải $3e^{3x}$.`),
    x8: K(1, R`Lấy $\det$ hai vế $\,{}^tA=-A$`, "Ch. V Mệnh đề 2.1, (D2)", R`$\det A=\det{}^tA=\det(-A)=(-1)^n\det A=-\det A$ ($n$ lẻ) ⇒ $2\det A=0$ ⇒ $\det A=0$.`, "≈ 2 phút") +
      K(2, "Ghép cặp hạng tử theo định nghĩa", "Ch. V §1.4", R`$a_{ji}=-a_{ij}$ ⇒ hạng tử của $\sigma^{-1}$ bằng $(-1)^n$ lần hạng tử của $\sigma$, cùng ký số ⇒ triệt tiêu từng cặp khi $n$ lẻ; nếu $\sigma=\sigma^{-1}$ thì ($n$ lẻ) có điểm bất động $i$, chứa $a_{ii}=0$. Đúng nhưng dài.`, "≈ 8 phút") +
      K(3, "Kiểm với cấp 3 bằng Sarrus", "Ch. V ví dụ 1.5a", R`$\begin{vmatrix}0&a&b\\-a&0&c\\-b&-c&0\end{vmatrix}=0+abc-abc-0-0-0=0$ ✔ — chỉ minh họa.`, "≈ 1 phút") +
      H(R`Ví dụ cấp 2`) +
      K(4, R`$\begin{pmatrix}0&a\\-a&0\end{pmatrix}$, $a\neq0$`, "Ch. V ví dụ 1.5a", R`$\det=a^2\neq0$; chọn $a=1$: $\det=1$.`, "≈ 30 giây") +
      BEST(R`Cách 1 (3 dòng). Nhớ nói rõ “$n$ lẻ nên $(-1)^n=-1$” và “$2\det A=0$ ⇒ $\det A=0$ trong $\mathbb R$”.`) +
      MEO(R`Đường chéo của ma trận phản đối xứng toàn số 0 ($a_{ii}=-a_{ii}$).`, R`Cấp chẵn thì kết luận sai — ví dụ cấp 2 chính là để chỉ ra điều đó.`, R`Chung một khuôn với Bài 5: “lấy $\det$ hai vế + $\det(\lambda A)=\lambda^n\det A$”.`)
  };
})();
