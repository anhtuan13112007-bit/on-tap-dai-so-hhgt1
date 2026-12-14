/* =========================================================
   CHƯƠNG 2 — CÁC CÁCH GIẢI · CÁCH NÊN CHỌN KHI THI · MẸO NHÌN NHANH
   Một mục cho mỗi bài tự luận (e*, lt*, x*) và mỗi ví dụ mẫu của dạng bài (d*).
   Đợt 1 (14/12/2026): e1–e21, lt1, lt2 và các ví dụ dạng d2, d3, d5, d7.
   Đợt 2 (14/12/2026): e22–e36, lt3, x1–x7 và các ví dụ dạng d1, d4, d6, d8–d14 — đủ chương.
   Hiển thị dưới lời giải (Luyện tập → Tự luận, Dạng bài → ví dụ) và là nguồn cho video giải bài
   (data/luyen-tap/c2/<id>.js). Mọi phép tính của các cách thay thế đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[2];
  const K = (n, name, src, body, t) => `<div class="cg-way"><div class="cg-wh"><b>Cách ${n}</b> — ${name} <span class="cg-src">${src}</span>${t ? `<span class="cg-t">⏱ ${t}</span>` : ""}</div>${body}</div>`;
  const BEST = (t) => `<div class="cg-best">🏆 <b>Nên chọn khi thi:</b> ${t}</div>`;
  const MEO = (...t) => `<div class="cg-tip">⚡ <b>Mẹo nhìn nhanh &amp; bẫy:</b><ul>${t.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;
  const H = (t) => `<p style="margin:10px 0 4px"><b>${t}</b></p>`;

  /* khối dùng chung: ma trận A của Bài 17 (A^2 = A + 2I) */
  const A17 = {
    dt: K(1, R`Đa thức triệt tiêu: $A^2-A=2I$`, "Ch. II §2.3–2.4 (định nghĩa ma trận ngược)", R`Tính $A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=A+2I$ ⇒ $A(A-I)=2I=(A-I)A$ ⇒ $A\cdot\tfrac12(A-I)=\tfrac12(A-I)\cdot A=I$ ⇒ $A^{-1}=\tfrac12(A-I)$.`, "≈ 2 phút"),
    he: K(2, "Giải hệ $Ax=y$ bằng mẹo “cộng tất cả”", "Ch. II §3 (hệ phương trình)", R`$x_2+x_3=y_1$, $x_1+x_3=y_2$, $x_1+x_2=y_3$. Cộng ba phương trình: $x_1+x_2+x_3=\tfrac12(y_1+y_2+y_3)$ ⇒ $x_1=\tfrac12(-y_1+y_2+y_3)$, $x_2=\tfrac12(y_1-y_2+y_3)$, $x_3=\tfrac12(y_1+y_2-y_3)$. Hệ số của $y$ chính là các dòng của $A^{-1}$.`, "≈ 2 phút"),
    phuhop: K(3, R`Phụ hợp: $A^{-1}=\frac1{\det A}\,\widetilde A$`, "Ch. V §4 (ma trận phụ hợp)", R`$\det A=0+1+1-0-0-0=2$ (Sarrus). Phần bù đại số: $A_{11}=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1$, $A_{12}=-\begin{vmatrix}1&1\\1&0\end{vmatrix}=1$, $A_{13}=\begin{vmatrix}1&0\\1&1\end{vmatrix}=1$; do đối xứng ⇒ $\widetilde A=\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$, $A^{-1}=\tfrac12\widetilde A$.`, "≈ 4 phút"),
    gj: K(4, R`Gauss–Jordan $(A\mid I)\to(I\mid A^{-1})$`, "Ch. II §3.7", R`$D_1\leftrightarrow D_2$ (trụ 1 ở góc), $D_3-D_1$, $D_3-D_2$ ⇒ dòng 3 trái thành $(0,0,-2)$; chia $-2$, khử ngược lên ⇒ vế phải $\tfrac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$. Đúng nhưng 6–7 phép biến đổi.`, "≈ 5 phút")
  };
  const E2 = R`$E_{ij}$ = ma trận chỉ có phần tử $(i,j)$ bằng 1, còn lại 0`;

  C.cach = {
    /* ===================== VÍ DỤ MẪU CỦA CÁC DẠNG ===================== */
    d2: K(1, "Dòng × cột từng phần tử (xếp kiểu sơ đồ Falk)", "Ch. II §2.3", R`Cấp $(2\times3)(3\times2)\to2\times2$. Đặt $B$ ở phía trên-phải, $A$ bên trái, mỗi ô là dòng $i$ của $A$ “nhân vô hướng” cột $k$ của $B$: $c_{11}=0+6+3=9$, $c_{12}=1+8+6=15$, $c_{21}=0+15+6=21$, $c_{22}=4+20+12=36$.`, "≈ 2 phút") +
      K(2, "Theo cột: cột $k$ của $AB$ = tổ hợp các cột của $A$", "Ch. II nhận xét tr. 32 · Ch. III (tổ hợp tuyến tính)", R`Cột 1 của $B$ là $(0,3,1)$ ⇒ cột 1 của $AB$ $=0\binom14+3\binom25+1\binom36=\binom9{21}$. Cột 2 $(1,4,2)$ ⇒ $1\binom14+4\binom25+2\binom36=\binom{15}{36}$.`, "≈ 2 phút") +
      K(3, "Theo dòng: dòng $i$ của $AB$ = tổ hợp các dòng của $B$", "Ch. II nhận xét tr. 32", R`Dòng 1 của $A$ là $(1,2,3)$ ⇒ $1(0,1)+2(3,4)+3(1,2)=(9,15)$. Dòng 2 $(4,5,6)$ ⇒ $4(0,1)+5(3,4)+6(1,2)=(21,36)$. Tiện khi $B$ có ít cột, nhiều số 0.`, "≈ 2 phút") +
      BEST(R`Luôn <b>ghi cấp trước</b> (10 giây, tránh mất điểm câu “không xác định”), rồi dòng × cột xếp theo sơ đồ Falk. Đề chỉ hỏi <b>một cột</b> (hay <b>một dòng</b>) của tích thì dùng Cách 2 (hay 3) — không tính cả ma trận.`) +
      MEO(R`Thử lại 20 giây bằng vectơ toàn số 1: $(AB)\binom11=A\big(B\binom11\big)=A\,(1,7,3)^T=(24,57)^T$ — đúng bằng tổng từng dòng của $AB$: $9+15$, $21+36$.`, R`$AB$ và $BA$ thường khác cả <b>cấp</b>: ở đây $BA$ cấp $3\times3$.`, R`Bẫy: nhân “dòng × dòng” theo thói quen. Đọc chậm: dòng của trái, <b>cột</b> của phải.`),

    d3: K(1, R`Thử $E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$`, "Ch. II §2.3", E2 + R`. Quy tắc nhân: $E_{ij}E_{kl}=E_{il}$ nếu $j=k$, bằng $O$ nếu $j\neq k$. Với $i\neq j$: $E_{ij}E_{ij}=O$ ⇒ $A=E_{12}\neq O$, $A^2=O$.`, "≈ 30 giây") +
      K(2, "Hệ thức bậc hai của ma trận cấp 2 (Bài 18)", "Ch. II Bài 18 · Ch. V (vết, định thức)", R`$A^2-(a+d)A+(ad-bc)I=O$. Nếu <b>vết</b> $a+d=0$ và $ad-bc=0$ thì $A^2=O$. Vậy mọi $A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$ với $a^2+bc=0$ đều được, ví dụ $\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$, $\begin{pmatrix}2&4\\-1&-2\end{pmatrix}$.`, "≈ 2 phút") +
      K(3, R`Tích “cột × dòng” $A=uv$ với $vu=0$`, "Ch. II §2.3 (tính kết hợp)", R`$u$ cột, $v$ dòng: $A^2=u(vu)v$. Chọn $vu=0$, ví dụ $u=\binom1{-1}$, $v=(1\ \ 1)$ ⇒ $A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$, $A^2=0\cdot uv=O$.`, "≈ 1 phút") +
      BEST(R`Cần <b>một</b> ví dụ ⇒ Cách 1 ($E_{12}$), 30 giây. Đề hỏi <b>tất cả</b> ma trận cấp 2 có $A^2=O$ ⇒ Cách 2: vết $=0$, định thức $=0$.`) +
      MEO(R`Tìm phản ví dụ: ưu tiên ma trận <b>nhiều số 0</b> ($E_{ij}$, ma trận chéo, ma trận đổi chỗ) — tính nhẩm được.`, R`Bẫy: kết luận “$A^2=O\Rightarrow A=O$” như với số thực. Ma trận có <b>ước của 0</b>.`, R`Mọi hằng đẳng thức kiểu $(A+B)^2$, $(A+B)(A-B)$ chỉ đúng khi $AB=BA$.`),

    d5: A17.dt + A17.he + A17.phuhop + A17.gj +
      BEST(R`Đề <b>cho sẵn hệ thức</b> (hay bảo “tính $A^2$, suy ra $A^{-1}$”) ⇒ Cách 1, chuyển về dạng $A\cdot(\dots)=I$. Không có hệ thức: cấp 2 dùng công thức $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$; cấp 3 có “nhiều số 0/1 đối xứng” dùng Cách 2 hoặc 3; cấp 3 số lẻ tẻ ⇒ Gauss–Jordan.`) +
      MEO(R`Giáo trình in $A^2=A+I$ — <b>sai</b>: phần tử chéo của $A^2$ là $0+1+1=2$. Đúng là $A^2=A+2I$; trình bày hệ thức đúng và ghi chú.`, R`Phải kiểm <b>cả hai phía</b> $AX=I$ và $XA=I$ (định nghĩa) — ở đây $X=\frac12(A-I)$ là đa thức của $A$ nên hai phía như nhau, nói một câu là đủ.`, R`Thử lại 20 giây: dòng 1 của $A$ $(0,1,1)$ nhân cột 1 của $\frac12(A-I)$ $\frac12(-1,1,1)$: $\frac12(0+1+1)=1$ ✔.`),

    d7: K(1, "Làm phép biến đổi lên $I$; phép ngược cho $E^{-1}$", "Ch. II §2.7", R`$D_2-2D_1$ trên $I_3$: dòng 2 thành $(0,1,0)-2(1,0,0)=(-2,1,0)$ ⇒ $E=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}$. Phép ngược là $D_2+2D_1$ ⇒ $E^{-1}=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}$.`, "≈ 1 phút") +
      K(2, R`Viết $E=I-2E_{21}$, dùng $E_{21}^2=O$`, "Ch. II §2.3", R`$(I-2E_{21})(I+2E_{21})=I-4E_{21}^2=I$ (hai ma trận giao hoán vì đều là đa thức của $E_{21}$) ⇒ $E^{-1}=I+2E_{21}$.`, "≈ 1 phút") +
      K(3, R`Gauss–Jordan $(E\mid I)$ hoặc phụ hợp`, "Ch. II §3.7 · Ch. V §4", R`$(E\mid I)$: một phép $D_2+2D_1$ là xong — chính là Cách 1 viết dài. Phụ hợp: $\det E=1$ (tam giác) rồi 9 phần bù — quá dài cho bài này.`, "≈ 3–5 phút") +
      BEST(R`Cách 1: <b>đọc</b> ma trận ngược trong 10 giây — đổi dấu hệ số (loại cộng), nghịch đảo hệ số (loại nhân), giữ nguyên (loại đổi chỗ).`) +
      MEO(R`Biến đổi <b>dòng</b> = nhân <b>trái</b> với $E$; biến đổi <b>cột</b> = nhân <b>phải</b>. “Dòng – trái, cột – phải.”`, R`Vị trí số $-2$: phép $D_i+\alpha D_j$ đặt $\alpha$ ở ô $(i,j)$ — ở đây ô $(2,1)$.`, R`Thử lại: $EE^{-1}$ chỉ cần kiểm dòng 2 × cột 1: $-2\cdot1+1\cdot2=0$ ✔.`),

    /* ===================== BÀI TỰ LUẬN ===================== */
    e1: K(1, "Ghi cấp trước, rồi dòng × cột", "Ch. II §2.1–2.3, §2.5", R`Lập bảng cấp: $C$ là $4\times2$, $D$ là $4\times4$ ⇒ $CD$ <b>không xác định</b> ($2\neq4$), $DC$ cấp $4\times2$; $uv$ cấp $2\times2$, $vu$ cấp $1\times1$; $\,{}^tC D$ cấp $2\times4$. Sau đó tính từng phần tử.`, "≈ 12 phút cả bài") +
      K(2, "Theo cột / theo dòng để tính ít hơn", "Ch. II nhận xét tr. 32", R`$DC$: cột 1 $=2D^{(1)}+4D^{(2)}+8D^{(3)}+3D^{(4)}$ (các cột của $D$) $=(50,16,3,36)^T$. $uv$: mỗi cột là $u$ nhân một số của $v$: $(2u\ \ 4u)$. $vu=2\cdot1+4\cdot3=14$.`, "≈ 10 phút cả bài") +
      K(3, "Dùng tính chất thay cho tính lại", "Ch. II §2.3 (kết hợp), §2.5", R`$(AB)u=A(Bu)$: tính $Bu=(7,13)^T$ rồi $A(Bu)=(53,59)^T$ — hai phép nhân ma trận × cột, nhẹ hơn tính cả $AB$. $\,{}^t(A+B)={}^tA+{}^tB$: chỉ cần đổi chỗ hai số ngoài đường chéo của $A+B=\begin{pmatrix}3&5\\2&8\end{pmatrix}$.`, "tiết kiệm ≈ 2 phút") +
      BEST(R`Cách 1 để <b>không sót câu “không xác định”</b>, kết hợp Cách 3 cho $(AB)u$, $A(Bu)$, $\,{}^t(A+B)$. Ma trận lớn ($DC$, $\,{}^tCD$) dùng sơ đồ Falk cho đỡ nhầm dòng.`) +
      MEO(R`Kiểm nhanh $DC$ bằng $D\big(C\binom11\big)=D\,(3,4,7,5)^T=(61,26,1,40)^T$ — phải bằng tổng từng dòng của $DC$: $50+11$, $16+10$, $3-2$, $36+4$ ✔.`, R`Kiểm $\,{}^tCD$: $(1\ \ 1)\,{}^tC D=(3,4,7,5)\,D=(26,21,21,37)$ = tổng từng cột ✔.`, R`$uv$ là <b>ma trận</b> $2\times2$, $vu$ là <b>một số</b> — thứ tự đổi là cấp đổi.`),

    e2: H("a) $A\\neq O$, $A^2=O$") +
      K(1, R`$E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$`, "Ch. II §2.3", R`$E_{12}E_{12}=O$ vì chỉ số giữa $2\neq1$.`, "≈ 30 giây") +
      K(2, "Vết 0, định thức 0 (hệ thức Bài 18)", "Ch. II Bài 18", R`$A^2=(a+d)A-(ad-bc)I$ ⇒ chọn $a+d=0$, $ad-bc=0$: $\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$.`, "≈ 1 phút") +
      H("b) $A\\neq I_2$, $A^2=I_2$") +
      K(1, "Ma trận đổi chỗ / đổi dấu", "Ch. II §2.7", R`$\begin{pmatrix}0&1\\1&0\end{pmatrix}$ (đổi chỗ hai tọa độ — làm hai lần thì về như cũ) hoặc $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.`, "≈ 30 giây") +
      K(2, "Họ tổng quát (Bài 19)", "Ch. II Bài 18–19", R`Vết $0$, định thức $-1$: $\begin{pmatrix}a&b\\c&-a\end{pmatrix}$ với $a^2+bc=1$ — ví dụ $\begin{pmatrix}2&3\\-1&-2\end{pmatrix}$.`, "≈ 1 phút") +
      K(3, "Hình học: phép đối xứng", "Ch. IV (ma trận của ánh xạ tuyến tính)", R`Phép đối xứng qua đường $y=x$ làm hai lần là đồng nhất; ma trận của nó trong cơ sở chính tắc là $\begin{pmatrix}0&1\\1&0\end{pmatrix}$.`, "≈ 1 phút") +
      H("c) $B\\neq C$, $AB=AC$") +
      K(1, R`$A=E_{11}$ “xóa” dòng 2`, "Ch. II §2.3", R`$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $B=I_2$, $C=\begin{pmatrix}1&0\\0&2\end{pmatrix}$: $AB=AC=\begin{pmatrix}1&0\\0&0\end{pmatrix}$.`, "≈ 1 phút") +
      K(2, "Dùng lại câu a)", "Ch. II §2.3", R`$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=A$, $C=O$: $AB=A^2=O=AC$ nhưng $B\neq C$. Tổng quát: cần $A(B-C)=O$, $B-C\neq O$ — $A$ phải <b>không khả nghịch</b>.`, "≈ 30 giây") +
      BEST(R`Cả ba ý: dùng ma trận <b>nhiều số 0</b> (Cách 1) — mỗi ý dưới 1 phút. Ý c) có thể “tái chế” ý a) (Cách 2), ghi thêm một câu giải thích vì sao $A$ phải suy biến.`) +
      MEO(R`Ma trận suy biến chính là “thủ phạm” làm hỏng luật giản ước: $AB=AC$, $A$ khả nghịch thì nhân trái $A^{-1}$ được $B=C$.`, R`Đề ghi $B\neq C$ — nhớ chỉ rõ $B\neq C$ ở vị trí nào, và tính <b>cả</b> $AB$ lẫn $AC$.`),

    e3: H("a) $(A+B)(A-B)=A^2-B^2$?") +
      K(1, "Khai triển phân phối", "Ch. II §2.3", R`$(A+B)(A-B)=A^2-AB+BA-B^2$ ⇒ đúng ⇔ $AB=BA$. Kết luận <b>sai</b>, kèm phản ví dụ.`, "≈ 1 phút") +
      K(2, R`Phản ví dụ bằng $E_{12}$, $E_{21}$`, "Ch. II §2.3", R`$A=E_{12}$, $B=E_{21}$: $AB=E_{11}$, $BA=E_{22}$ ⇒ hiệu $BA-AB=\begin{pmatrix}-1&0\\0&1\end{pmatrix}\neq O$.`, "≈ 1 phút") +
      H("b) $Ax=0$ với mọi $x$ ⇒ $A=O$") +
      K(1, R`Thay $x=e_j$ (cột đơn vị)`, "Ch. II §2.3 ví dụ c", R`$Ae_j$ = cột $j$ của $A$. Giả thiết cho $Ae_j=0$, $j=1,\dots,n$ ⇒ mọi cột bằng 0 ⇒ $A=O$. <b>Đúng</b>.`, "≈ 1 phút") +
      K(2, R`Gom các $e_j$ thành ma trận $I_n$`, "Ch. II §2.3 (nhận xét tr. 32)", R`$A\cdot I_n=(Ae_1\ \cdots\ Ae_n)=(0\ \cdots\ 0)=O$, mà $AI_n=A$ ⇒ $A=O$. Một dòng.`, "≈ 30 giây") +
      K(3, "Số chiều hạt nhân", "Ch. III–IV (hạng, định lý số chiều)", R`$\operatorname{Ker}A=K^n$ ⇒ $\operatorname{rank}A=n-\dim\operatorname{Ker}A=0$ ⇒ $A=O$. Đúng nhưng dùng “dao mổ trâu”.`, "≈ 1 phút") +
      H("c) $Ax=Bx$ với mọi $x$ ⇒ $A=B$") +
      K(1, R`Áp dụng b) cho $A-B$`, "Ch. II §2.3", R`$(A-B)x=0$ với mọi $x$ ⇒ $A-B=O$. <b>Đúng</b>.`, "≈ 30 giây") +
      BEST(R`a) khai triển + phản ví dụ $E_{12},E_{21}$; b) Cách 2 (gom thành $I$) hoặc Cách 1 — đều dưới 1 phút; c) quy về b).`) +
      MEO(R`Câu “với mọi $x$” ⇒ <b>thay vectơ đơn vị</b> $e_j$ để lấy ra từng cột.`, R`Câu đúng/sai: “đúng” thì chứng minh tổng quát; “sai” thì <b>một phản ví dụ cụ thể có tính toán</b> — không chỉ nói “vì không giao hoán”.`),

    e4: K(1, R`Phản ví dụ $A=E_{11}$, $B=I$`, "Ch. II §2.3", R`$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}\neq O$, $A^2=A=AB$ nhưng $A\neq B$.`, "≈ 1 phút") +
      K(2, R`Phản ví dụ $A$ lũy linh, $B=O$`, "Ch. II §2.3 (Bài 2a)", R`$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}\neq O$, $B=O$: $A^2=O=AB$ nhưng $A\neq B$. Tận dụng ngay Bài 2a.`, "≈ 30 giây") +
      K(3, "Chỉ chỗ sai bằng ngôn ngữ khả nghịch", "Ch. II §2.4", R`Các bước $A^2-AB=O\Rightarrow A(A-B)=O$ đúng (phân phối). Bước sai: “$A\neq O\Rightarrow A-B=O$”. Bước này chỉ đúng khi nhân trái được $A^{-1}$, tức $A$ <b>khả nghịch</b> — “khác $O$” là chưa đủ. Minh họa: $A(A-B)=E_{11}\begin{pmatrix}0&0\\0&-1\end{pmatrix}=O$.`, "≈ 2 phút") +
      BEST(R`Phản ví dụ của Cách 2 (hoặc 1) + chỉ đúng <b>một</b> bước sai như Cách 3. Tổng cộng 3 phút.`) +
      MEO(R`Mẫu chung: mệnh đề “$XY=O$, $X\neq O\Rightarrow Y=O$” <b>sai</b> với ma trận; sửa thành “$X$ khả nghịch”.`, R`Bẫy: nói “chỗ sai là $A^2-AB=A(A-B)$” — bước này đúng. Phải chỉ đúng bước giản ước.`),

    e5: K(1, "Tính trực tiếp + quy nạp", "Ch. II §2.3, §2.6", R`$A^2=-I$ ⇒ $A^4=I$. $B^2=\begin{pmatrix}-1&-1\\1&0\end{pmatrix}$, $B^3=B^2B=I$. $AB=\begin{pmatrix}-1&-1\\0&-1\end{pmatrix}=-N$, $N=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, quy nạp $N^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ ⇒ $(AB)^{12}=\begin{pmatrix}1&12\\0&1\end{pmatrix}\neq I$.`, "≈ 6 phút") +
      K(2, "Hệ thức $X^2-(\\operatorname{tr}X)X+(\\det X)I=O$ (Bài 18)", "Ch. II Bài 18 · Ch. V (định thức)", R`$A$: vết 0, định thức 1 ⇒ $A^2=-I$. $B$: vết $-1$, định thức 1 ⇒ $B^2+B+I=O$ ⇒ $B^3-I=(B-I)(B^2+B+I)=O$. $AB$: vết $-2$, định thức 1 ⇒ $(AB+I)^2=O$; đặt $M=AB+I=\begin{pmatrix}0&-1\\0&0\end{pmatrix}$ ⇒ $(AB)^{12}=(M-I)^{12}=I-12M=\begin{pmatrix}1&12\\0&1\end{pmatrix}$ (nhị thức, $M^2=O$).`, "≈ 4 phút") +
      K(3, "Hình học: phép quay", "Ch. II Bài 10–11 · Ch. IV", R`$A=A(-\tfrac\pi2)$ là phép quay $-90^\circ$ ⇒ $A^4$ là quay $-360^\circ$ ⇒ $I$. Còn $AB$ là “trượt” (tam giác, đường chéo $-1$): lũy thừa có số $n$ ở góc, không bao giờ về $I$.`, "≈ 2 phút") +
      BEST(R`Cách 2 nhanh và gọn nhất cho cả ba ma trận cấp 2 (chỉ cần vết và định thức). Nếu chưa quen, Cách 1 vẫn trọn điểm. <b>Giải thích</b> luôn phải có: $(AB)^{12}=A^{12}B^{12}$ chỉ khi $AB=BA$, mà $BA=\begin{pmatrix}-1&0\\1&-1\end{pmatrix}\neq AB$.`) +
      MEO(R`Ma trận cấp 2: <b>nhìn vết và định thức trước</b> — vết 0, định thức 1 ⇒ $X^2=-I$; vết $-1$, định thức 1 ⇒ $X^3=I$.`, R`$\det(AB)=1$ không có nghĩa lũy thừa nào đó bằng $I$.`, R`Bẫy: viết $(AB)^{12}=A^{12}B^{12}=I$ — đó chính là lập luận sai đề muốn bắt.`),

    e6: K(1, R`Thử $B=E_{ij}$`, "Ch. II §2.3", R`$AE_{ij}$: cột $j$ là cột $i$ của $A$, còn lại 0; $E_{ij}A$: dòng $i$ là dòng $j$ của $A$, còn lại 0. So sánh ⇒ $a_{ki}=0$ ($k\neq i$) và $a_{ii}=a_{jj}$ ⇒ $A=\lambda I_n$; ngược lại $\lambda I$ giao hoán với mọi $B$.`, "≈ 6 phút") +
      K(2, "Hai ma trận thử: một ma trận chéo + các $E_{1j}$", "Ch. II §2.3", R`$D=\operatorname{diag}(1,2,\dots,n)$: $(AD-DA)_{ij}=(j-i)a_{ij}=0$ ⇒ $a_{ij}=0$ khi $i\neq j$ — $A$ chéo. Rồi $AE_{1j}=E_{1j}A$ cho $a_{11}=a_{jj}$ ⇒ $A=\lambda I$. (Cấp 2: $AD-DA=\begin{pmatrix}0&a_{12}\\-a_{21}&0\end{pmatrix}$.)`, "≈ 5 phút") +
      K(3, "Ẩn tổng quát khi $n=2$ (để hiểu, không thay được chứng minh)", "Ch. II §2.3", R`$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $B=E_{12}$: $AE_{12}=\begin{pmatrix}0&a\\0&c\end{pmatrix}$, $E_{12}A=\begin{pmatrix}c&d\\0&0\end{pmatrix}$ ⇒ $c=0$, $a=d$; $B=E_{21}$ ⇒ $b=0$. Ra $A=aI$.`, "≈ 3 phút") +
      BEST(R`Cách 1 là lời giải chuẩn — viết rõ “$AE_{ij}$ chép cột $i$ sang cột $j$”. Cách 2 ngắn hơn về chữ, hợp khi bạn quen tính với ma trận chéo. Luôn kết thúc bằng chiều ngược lại ($\lambda I$ thỏa mãn).`) +
      MEO(R`“Với mọi $B$” ⇒ chọn $B$ <b>đơn giản nhất</b>: $E_{ij}$, ma trận chéo có các số khác nhau.`, R`Bẫy: quên chiều “ngược lại” — đề hỏi “tìm các ma trận” nên phải chứng minh $\lambda I$ đúng là thỏa.`),

    e7: K(1, "Lấy định thức hai vế", "Ch. V §2 ($\\det(AB)=\\det A\\det B$)", R`Giả sử $A^2=-I_n$. $\det(A^2)=(\det A)^2\ge0$ (số thực); $\det(-I_n)=(-1)^n=-1$ ($n$ lẻ). Mâu thuẫn ⇒ $A^2+I\neq O$.`, "≈ 2 phút") +
      K(2, "Giá trị riêng thực (ngoài giáo trình)", "Ch. 0 (đa thức bậc lẻ có nghiệm thực) · Ch. IV (Ker)", R`$p(\lambda)=\det(A-\lambda I)$ là đa thức thực bậc $n$ lẻ ⇒ có nghiệm thực $\lambda$ ⇒ có $v\neq0$, $Av=\lambda v$. Nếu $A^2=-I$: $-v=A^2v=\lambda^2v$ ⇒ $\lambda^2=-1$, vô lý.`, "≈ 4 phút") +
      BEST(R`Cách 1 — 4 dòng, chỉ cần $\det(AB)=\det A\det B$ và $\det(cI_n)=c^n$. Cách 2 chỉ để hiểu sâu.`) +
      MEO(R`Thấy “$n$ lẻ” + ma trận <b>thực</b> ⇒ nghĩ ngay đến định thức và dấu $(-1)^n$.`, R`Ghi nhận xét: $n$ chẵn thì có thể, ví dụ $\begin{pmatrix}0&-1\\1&0\end{pmatrix}^2=-I$ (Bài 5) — cho thấy giả thiết “lẻ” là cần.`, R`Bẫy: viết $\det(-I_n)=-\det I_n$ cho mọi $n$ — đúng là $(-1)^n$, chỉ bằng $-1$ khi $n$ lẻ.`),

    e8: K(1, R`Theo cột: $AB=(Ab_1\ \cdots\ Ab_n)$`, "Ch. II nhận xét tr. 32", R`a) $b_k=0$ ⇒ cột $k$ của $AB$ là $A\cdot0=0$. b) $b_k=b_l$ ⇒ $Ab_k=Ab_l$.`, "≈ 1 phút") +
      K(2, "Công thức phần tử", "Ch. II §2.3", R`$c_{ik}=\sum_j a_{ij}b_{jk}$. a) mọi $b_{jk}=0$ ⇒ $c_{ik}=0$ với mọi $i$. b) $b_{jk}=b_{jl}$ với mọi $j$ ⇒ $c_{ik}=c_{il}$.`, "≈ 2 phút") +
      K(3, "Nhân với vectơ đơn vị", "Ch. II §2.3 (kết hợp)", R`a) $Be_k=0$ ⇒ $(AB)e_k=A(Be_k)=0$. b) $B(e_k-e_l)=0$ ⇒ $(AB)(e_k-e_l)=0$: cột $k$ trừ cột $l$ của $AB$ bằng 0.`, "≈ 1 phút") +
      BEST(R`Cách 1 — một dòng mỗi ý, chỉ cần trích “cột $k$ của $AB$ bằng $A$ nhân cột $k$ của $B$”.`) +
      MEO(R`Câu hỏi về <b>cột</b> của tích ⇒ nhìn $AB$ theo cột; về <b>dòng</b> ⇒ theo dòng ($BA$ có dòng 0 nếu $B$ có dòng 0).`, R`Bẫy: kết luận cho $BA$ — với $BA$ thì cột 0 của $B$ <b>không</b> truyền sang.`),

    e9: K(1, "Chỉ số: $c_{ik}=0$ khi $i>k$", "Ch. II §1.2, §2.3", R`$c_{ik}=\sum_j a_{ij}b_{jk}$. Với $i>k$: $j\lt i$ ⇒ $a_{ij}=0$; $j\ge i>k$ ⇒ $b_{jk}=0$. Mọi số hạng bằng 0.`, "≈ 3 phút") +
      K(2, "Theo cột", "Ch. II nhận xét tr. 32", R`Cột $k$ của $B$ chỉ có thành phần ở dòng $1..k$ ⇒ cột $k$ của $AB=\sum_{j\le k}b_{jk}\cdot$(cột $j$ của $A$). Cột $j\le k$ của $A$ bằng 0 dưới dòng $j$, nên dưới dòng $k$ ⇒ tổng cũng 0 dưới dòng $k$.`, "≈ 3 phút") +
      K(3, "Không gian con bất biến", "Ch. III (không gian con) · Ch. IV", R`$V_k=\langle e_1,\dots,e_k\rangle$. $A$ tam giác trên ⇔ $AV_k\subset V_k$ với mọi $k$. Khi đó $ABV_k\subset AV_k\subset V_k$.`, "≈ 2 phút") +
      BEST(R`Cách 1 — lời giải chuẩn, chia đúng hai trường hợp $j\lt i$ và $j\ge i$. Thêm 1 dòng: $c_{ii}=a_{ii}b_{ii}$ (đường chéo của tích = tích đường chéo).`) +
      MEO(R`Bài “tích các ma trận dạng đặc biệt” ⇒ viết $c_{ik}$ ra rồi chỉ ra <b>thừa số nào</b> bằng 0.`, R`Thử nhanh cấp 2: $\begin{pmatrix}a&b\\0&d\end{pmatrix}\begin{pmatrix}p&q\\0&s\end{pmatrix}=\begin{pmatrix}ap&aq+bs\\0&ds\end{pmatrix}$.`),

    e10: H("a) $\\operatorname{diag}(\\lambda_1,\\lambda_2)$ — nhân hai ma trận chéo = nhân từng phần tử chéo ⇒ $\\operatorname{diag}(\\lambda_1^n,\\lambda_2^n)$ (quy nạp 1 dòng).") +
      H("b) Ma trận quay") +
      K(1, "Quy nạp + công thức cộng", "Ch. II §2.6 · lượng giác lớp 11", R`$A^{k+1}=A^kA$, phần tử $(1,1)$: $\cos k\theta\cos\theta-\sin k\theta\sin\theta=\cos(k+1)\theta$ ⇒ $A^n=A(n\theta)$.`, "≈ 4 phút") +
      K(2, "Dùng Bài 11: $A(\\theta)A(\\varphi)=A(\\theta+\\varphi)$", "Ch. II Bài 11", R`$A(\theta)^n=A(\theta+\cdots+\theta)=A(n\theta)$.`, "≈ 1 phút (nếu đã có Bài 11)") +
      K(3, "Số phức — công thức Moivre", "Ch. 0 (số phức)", R`$A(\theta)$ ứng với $z=\cos\theta+i\sin\theta$ (nhân ma trận ↔ nhân số phức) ⇒ $z^n=\cos n\theta+i\sin n\theta$ ⇒ $A^n=A(n\theta)$.`, "≈ 2 phút") +
      H("c) $\\begin{pmatrix}\\lambda&1\\\\0&\\lambda\\end{pmatrix}$") +
      K(1, "Tính $A^2,A^3$, đoán, quy nạp", "Ch. II §2.6", R`$A^n=\begin{pmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{pmatrix}$.`, "≈ 4 phút") +
      K(2, R`Tách $\lambda I+N$, $N^2=O$, nhị thức Newton`, "Ch. II §2.6 · nhị thức lớp 10", R`$\lambda I$ giao hoán với $N$ ⇒ $A^n=\lambda^nI+n\lambda^{n-1}N$ (các số hạng từ $N^2$ bằng $O$).`, "≈ 2 phút") +
      H("d) $\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$") +
      K(1, R`$E^2=2E$ ⇒ $E^n=2^{n-1}E$`, "Ch. II §2.6", R`Quy nạp: $E^{k+1}=2^{k-1}E\cdot E=2^{k-1}\cdot2E=2^kE$.`, "≈ 2 phút") +
      K(2, R`$E=uu^T$, $u=\binom11$`, "Ch. II §2.3 (kết hợp)", R`$E^n=u(u^Tu)^{n-1}u^T=2^{n-1}E$ — số $u^Tu=2$ “nhô” ra.`, "≈ 1 phút") +
      BEST(R`Quy tắc chung cho $A^n$ cấp 2: tính <b>vết</b> $t$ và <b>định thức</b> $\delta$ ⇒ $A^2=tA-\delta I$. $\delta=0$ ⇒ $A^n=t^{n-1}A$ (ý d); $t^2=4\delta$ ⇒ tách $\lambda I+N$ (ý c); ma trận quay ⇒ $A(n\theta)$. Trình bày quy nạp khi đề yêu cầu chứng minh.`) +
      MEO(R`Luôn thử lại công thức với $n=1$ và $n=2$ (10 giây).`, R`Ý d): $A^n=2^{n-1}A$ chỉ đúng với $n\ge1$ ($A^0=I$).`, R`Bẫy ý c): viết $(\lambda I+N)^n=\lambda^nI+N^n$ — thiếu số hạng $n\lambda^{n-1}N$.`),

    e11: H("Chứng minh $A(\\theta+\\varphi)=A(\\theta)A(\\varphi)$") +
      K(1, "Nhân hai ma trận + công thức cộng", "Ch. II §2.3 · lượng giác lớp 11", R`Phần tử $(1,1)$: $\cos\theta\cos\varphi-\sin\theta\sin\varphi=\cos(\theta+\varphi)$; $(2,1)$: $\sin\theta\cos\varphi+\cos\theta\sin\varphi=\sin(\theta+\varphi)$; hai ô còn lại tương tự.`, "≈ 3 phút") +
      K(2, "Số phức / hình học", "Ch. 0 (số phức) · Ch. IV (hợp hai phép quay)", R`Quay góc $\varphi$ rồi quay góc $\theta$ là quay góc $\theta+\varphi$; ma trận của hợp hai ánh xạ là tích hai ma trận. Hoặc $e^{i\theta}e^{i\varphi}=e^{i(\theta+\varphi)}$. Dùng để <b>hiểu</b>, khi thi vẫn trình bày Cách 1.`, "≈ 1 phút") +
      H("Suy ra $A(\\theta)^{-1}$") +
      K(1, R`$\varphi=-\theta$: $A(\theta)A(-\theta)=A(0)=I$`, "Ch. II §2.4", R`Cả hai phía bằng $I$ ⇒ $A(\theta)^{-1}=A(-\theta)=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$.`, "≈ 1 phút") +
      K(2, "Công thức nghịch đảo cấp 2", "Ch. II Bài 18 · Ch. V §4", R`$\det A(\theta)=\cos^2\theta+\sin^2\theta=1$ ⇒ $A^{-1}=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$.`, "≈ 1 phút") +
      K(3, R`Trực giao: $\,{}^tA\,A=I$`, "Ch. II §2.5", R`$\,{}^tA(\theta)A(\theta)$: phần tử chéo $\cos^2+\sin^2=1$, ngoài chéo $-\cos\sin+\sin\cos=0$ ⇒ $A^{-1}={}^tA$.`, "≈ 1 phút") +
      BEST(R`Đề nói “<b>suy ra</b>” ⇒ phải dùng đẳng thức vừa chứng minh (Cách 1, $\varphi=-\theta$). Cách 2, 3 dùng để thử lại trong 20 giây.`) +
      MEO(R`“Suy ra” = dùng kết quả câu trước; dùng cách khác có thể bị trừ điểm.`, R`$A(-\theta)$: $\cos(-\theta)=\cos\theta$, $\sin(-\theta)=-\sin\theta$ — chỉ đổi dấu hai ô sin.`),

    e12: K(1, R`$B=-A$`, "Ch. II §2.4", R`$A=I_2$, $B=-I_2$ đều khả nghịch ($(-I)(-I)=I$), $A+B=O$ không khả nghịch ($OX=O\neq I$).`, "≈ 30 giây") +
      K(2, "Ví dụ “không tầm thường”", "Ch. II §2.4 · Ch. V (định thức)", R`$A=I_2$, $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ($B^2=I$): $A+B=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ có hai dòng bằng nhau ⇒ $\det=0$, hạng 1 ⇒ không khả nghịch.`, "≈ 1 phút") +
      K(3, "Chọn trước tổng suy biến rồi tách", "Ch. II §2.4 · Ch. V (định thức)", R`Chọn $S=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ (hai dòng tỉ lệ), tách $S=A+B$ với $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ($\det=1$), $B=\begin{pmatrix}0&1\\2&3\end{pmatrix}$ ($\det=-2$) — cả hai khả nghịch.`, "≈ 2 phút") +
      BEST(R`Cách 1: một dòng, đủ điểm. Nhớ <b>chứng minh</b> $O$ không khả nghịch: $OX=O\neq I$ với mọi $X$.`) +
      MEO(R`Tập ma trận khả nghịch <b>không</b> đóng với phép cộng (khác tích: $AB$ khả nghịch, $(AB)^{-1}=B^{-1}A^{-1}$).`, R`Kiểm “không khả nghịch” nhanh: có dòng 0, hai dòng tỉ lệ, hoặc $\det=0$.`),

    e13: K(1, "Phép biến đổi ngược", "Ch. II §2.7 (Mệnh đề)", R`$d'$ là phép ngược của $d$: $D_i\leftrightarrow D_j$ ↦ chính nó; $\alpha D_i$ ↦ $\frac1\alpha D_i$; $D_i+\alpha D_j$ ↦ $D_i-\alpha D_j$. $E=d(I)$ ⇒ $d'(I)E=d'(d(I))=I$, và $E\,d'(I)=I$ ⇒ $E^{-1}=d'(I)$.`, "≈ 4 phút") +
      K(2, "Kiểm tra trực tiếp bằng $E_{ij}$", "Ch. II §2.3", R`$E_{ij}E_{kl}=E_{il}$ nếu $j=k$, bằng $O$ nếu không. Loại 3: $(I+\alpha E_{ij})(I-\alpha E_{ij})=I-\alpha^2E_{ij}^2=I$ ($i\neq j$). Loại 2: hai ma trận chéo nhân từng phần tử. Loại 1: đổi chỗ hai lần thì về $I$.`, "≈ 4 phút") +
      K(3, "Định thức (chỉ cho tính khả nghịch)", "Ch. V", R`$\det$ lần lượt bằng $-1$, $\alpha\neq0$, $1$ ⇒ khả nghịch. Nhưng vẫn phải tìm $E^{-1}$ bằng Cách 1 hoặc 2.`, "≈ 1 phút") +
      BEST(R`Cách 1 cho lời giải tổng quát, kèm bảng 3 loại; Cách 2 dùng để kiểm tra từng loại trong 30 giây.`) +
      MEO(R`Bảng nhớ: <b>đổi chỗ</b> → chính nó; <b>nhân $\alpha$</b> → nhân $\frac1\alpha$; <b>cộng $\alpha$ lần</b> → cộng $-\alpha$ lần.`, R`Ma trận sơ cấp theo cột cũng là ma trận sơ cấp theo dòng ($C_j+\alpha C_i$ trên $I$ cho cùng ma trận với $D_i+\alpha D_j$) — không cần làm lại.`),

    e14: K(1, "Bóc từng ma trận", "Ch. II §2.4", R`Nhân trái $P^{-1}$: $QR=P^{-1}$; nhân phải $P$: $QRP=I$ ⇒ $Q(RP)=I$. Phía kia: $PQ=R^{-1}$ ⇒ $(RP)Q=R(PQ)=RR^{-1}=I$ ⇒ $Q^{-1}=RP$.`, "≈ 2 phút") +
      K(2, "Nghịch đảo của tích", "Ch. II §2.4 ($(XY)^{-1}=Y^{-1}X^{-1}$)", R`$(PQR)^{-1}=R^{-1}Q^{-1}P^{-1}=I$ ⇒ nhân trái $R$, nhân phải $P$: $Q^{-1}=RP$.`, "≈ 1 phút") +
      K(3, "Hoán vị vòng", "Ch. II §2.4", R`$P(QR)=I$, $P$ khả nghịch ⇒ $QR=P^{-1}$ ⇒ $(QR)P=I$ ⇒ $Q(RP)=I$ ⇒ $Q^{-1}=RP$. (Tổng quát: với ma trận vuông, $XY=I\Rightarrow YX=I$ — chứng minh ở chương sau.)`, "≈ 1 phút") +
      BEST(R`Cách 2 — một dòng, rõ ràng. Cách 1 an toàn nhất nếu giám khảo khắt khe (kiểm đủ hai phía).`) +
      MEO(R`Bẫy kinh điển: viết $Q^{-1}=PR$ — sai thứ tự. Nhớ “<b>vòng tròn</b>” $P\to Q\to R\to P$: $Q^{-1}$ là phần còn lại đọc tiếp theo vòng, $R$ rồi $P$.`, R`Thử với số: $P,Q$ ngẫu nhiên, $R=(PQ)^{-1}$ — $RP$ đúng là $Q^{-1}$, còn $PR$ thì không.`),

    e15: K(1, "Ma trận sơ cấp", "Ch. II §2.4, §2.7", R`$E$ = ma trận đổi chỗ $i,j$, $E^{-1}=E$. Đổi dòng: $B=EA$ ⇒ $B^{-1}=A^{-1}E$ = $A^{-1}$ đổi <b>cột</b> $i,j$. Đổi cột: $B=AE$ ⇒ $B^{-1}=EA^{-1}$ = $A^{-1}$ đổi <b>dòng</b> $i,j$.`, "≈ 3 phút") +
      K(2, "Hệ phương trình", "Ch. II §3.2 ($Ax=y\\Leftrightarrow x=A^{-1}y$)", R`$Bx=y$ là hệ $Ax=y$ với hai phương trình $i,j$ đổi chỗ, tức $Ax=y'$ ($y'$ là $y$ đổi tọa độ $i,j$) ⇒ $x=A^{-1}y'$ = ($A^{-1}$ đổi cột $i,j$)$\cdot y$.`, "≈ 3 phút") +
      BEST(R`Cách 1 — hai dòng cho mỗi trường hợp. Phải trả lời <b>cả hai</b> trường hợp (dòng và cột).`) +
      MEO(R`Quy tắc “chéo”: đổi <b>dòng</b> của $A$ ⇒ đổi <b>cột</b> của $A^{-1}$, và ngược lại.`, R`Thử với $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$: $A^{-1}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$; đổi dòng của $A$ được $B$ có $B^{-1}=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}$ — đúng là $A^{-1}$ đổi cột.`),

    e16: K(1, "Nhân ra, tổng “lồng nhau” triệt tiêu", "Ch. II §2.4", R`$S=I+A+\cdots+A^{k-1}$: $(I-A)S=I-A^k=I$ và $S(I-A)=I-A^k=I$ ⇒ $(I-A)^{-1}=S$.`, "≈ 2 phút") +
      K(2, "Cùng một ý, trình bày bằng ký hiệu tổng", "Ch. II §2.4", R`$(I-A)\sum_{m=0}^{k-1}A^m=\sum_{m=0}^{k-1}A^m-\sum_{m=1}^{k}A^m=A^0-A^k$. Bài chứng minh này chỉ có <b>một</b> hướng hợp lý; khác nhau ở cách viết. Có thể bớt một phía vì $S$ giao hoán với $A$.`, "≈ 2 phút") +
      BEST(R`Cách 1, viết đủ <b>hai phía</b> (hoặc nói rõ $S$ là đa thức của $A$ nên giao hoán với $I-A$).`) +
      MEO(R`Nhận ra hằng đẳng thức $1-q^k=(1-q)(1+q+\cdots+q^{k-1})$ — dùng được vì $I$ và $A$ giao hoán.`, R`Thử với $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $k=2$: $(I-A)^{-1}=I+A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ✔.`),

    e17: A17.dt + A17.he + A17.phuhop + A17.gj +
      BEST(R`Đề bảo “chứng minh … <b>suy ra</b> $A^{-1}$” ⇒ Cách 1 bắt buộc. Lưu ý giáo trình in sai $A^2=A+I$: tính ra $A^2=A+2I$, ghi rõ chỗ khác biệt rồi suy ra $A^{-1}=\frac12(A-I)$. Cách 2–4 dùng để kiểm tra.`) +
      MEO(R`Trước khi chứng minh một đẳng thức đề cho, <b>thử một phần tử</b>: phần tử $(1,1)$ của $A^2$ là $2$, của $A+I$ là $1$ ⇒ phát hiện ngay đề in sai.`, R`Từ $A^2=A+cI$ ($c\neq0$): $A\cdot\frac1c(A-I)=I$. Công thức chung: hệ thức $a_mA^m+\dots+a_1A+a_0I=O$ với $a_0\neq0$ cho $A^{-1}=-\frac1{a_0}(a_mA^{m-1}+\dots+a_1I)$.`),

    e18: H("a) $A^2-(a+d)A+(ad-bc)I=O$") +
      K(1, "Tính thẳng cả ma trận", "Ch. II §2.3", R`$A^2=\begin{pmatrix}a^2+bc&ab+bd\\ca+dc&cb+d^2\end{pmatrix}$, trừ $(a+d)A$ được $(bc-ad)I$.`, "≈ 3 phút") +
      K(2, "Kiểm trên từng cột (nhân với $e_1$, $e_2$)", "Ch. II §2.3 · Bài 3b", R`Cột 1: $Ae_1=(a,c)$, $A(a,c)=(a^2+bc,\ ca+dc)$; trừ $(a+d)(a,c)$ còn $(bc-ad,\ 0)$; cộng $(ad-bc)(1,0)$ ra $0$. Cột 2 tương tự. Mỗi cột chỉ 2 phép tính.`, "≈ 3 phút") +
      H("b) Ma trận ngược") +
      K(1, "Suy ra từ a)", "Ch. II §2.4", R`$A\big((a+d)I-A\big)=(ad-bc)I$ ⇒ $A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (cả hai phía vì là đa thức của $A$).`, "≈ 2 phút") +
      K(2, "Phụ hợp", "Ch. V §4", R`$\widetilde A=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$, $A\widetilde A=(ad-bc)I$ — kiểm bằng một phép nhân.`, "≈ 1 phút") +
      K(3, "Gauss–Jordan (để thấy vì sao không nên)", "Ch. II §3.7", R`Phải chia trường hợp $a\neq0$ / $a=0$ — dài và dễ sót trường hợp.`, "≈ 6 phút") +
      BEST(R`a) Cách 1; b) “<b>suy ra</b>” ⇒ Cách 1. Thuộc lòng công thức: <b>đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia định thức</b> — dùng cho mọi ma trận cấp 2 trong cả học phần.`) +
      MEO(R`Đây là định lý Cayley–Hamilton cho cấp 2 (ngoài giáo trình): $A^2-(\operatorname{tr}A)A+(\det A)I=O$ — công cụ mạnh cho lũy thừa, nghịch đảo, phản ví dụ (Bài 2, 5, 10, 19).`, R`Bẫy: đổi dấu nhầm đường chéo chính.`),

    e19: K(1, "Dùng hệ thức Bài 18, xét vết", "Ch. II Bài 18", R`$A^2=I$ ⇒ $(a+d)A=(1+ad-bc)I$. Vết $\neq0$ ⇒ $A=kI$, $k^2=1$ ⇒ $A=\pm I$. Vết $=0$ ⇒ $ad-bc=-1$ ⇒ $A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$, $a^2+bc=1$.`, "≈ 4 phút") +
      K(2, "Ẩn trực tiếp", "Ch. II §2.3", R`$A^2=\begin{pmatrix}a^2+bc&b(a+d)\\c(a+d)&d^2+bc\end{pmatrix}=I$. Nếu $a+d\neq0$: $b=c=0$, $a^2=d^2=1$, $a=d$ ⇒ $\pm I$. Nếu $a+d=0$: chỉ còn $a^2+bc=1$.`, "≈ 5 phút") +
      K(3, R`$(A-I)(A+I)=O$ + định thức`, "Ch. II §2.4 · Ch. V", R`Nếu $A\neq\pm I$ thì $A-I$, $A+I$ đều suy biến (nếu một cái khả nghịch thì giản ước được). $\det(A-\lambda I)=\lambda^2-t\lambda+\delta$ bằng 0 tại $\lambda=\pm1$ ⇒ vết $t=0$, $\delta=-1$ ⇒ cùng họ như trên; ngược lại thỏa nhờ Bài 18.`, "≈ 5 phút") +
      BEST(R`Cách 1 (đã có Bài 18) — chia đúng 2 trường hợp theo vết. Không nhớ Bài 18 thì Cách 2 cũng gọn. Nhớ <b>kiểm tra ngược</b>: mọi $A$ trong họ đều thỏa.`) +
      MEO(R`Kết quả gọn: $A^2=I$, $A\neq\pm I$ ⇔ <b>vết 0, định thức $-1$</b>.`, R`Bẫy: chỉ trả lời $A=\pm I$ (như số thực), hoặc quên $\pm I$ khi làm Cách 2.`),

    e20: K(1, "Khử Gauss–Jordan trực tiếp", "Ch. II §2.7, §2.9", R`$D_2-cD_1$: $\begin{pmatrix}1&b\\0&d-bc\end{pmatrix}$; $\frac1{d-bc}D_2$ (hợp lệ vì $d-bc\neq0$); $D_1-bD_2$ ⇒ $I$.`, "≈ 3 phút") +
      K(2, "Định thức + định lý hạng", "Ch. V · Ch. II §2.9, §3.7", R`$\det A=d-bc\neq0$ ⇒ $A$ khả nghịch ⇒ hạng 2 ⇒ dạng bậc thang rút gọn là $I$. Chỉ chứng minh tồn tại — không chỉ ra các phép, nên kém hơn Cách 1.`, "≈ 1 phút") +
      BEST(R`Cách 1 — 3 phép, ghi rõ chỗ dùng giả thiết $d-bc\neq0$ (phép nhân dòng cần hệ số khác 0).`) +
      MEO(R`Có sẵn trụ $a_{11}=1$ ⇒ không cần chia ở bước đầu.`, R`Ghi chú: $d-bc$ chính là $\det A$ — đây là trường hợp riêng của “khả nghịch ⇔ đưa được về $I$”.`),

    e21: K(1, "Đưa từng ma trận về $I$, đi qua $I$", "Ch. II §2.7, §3.7", R`$A$: $D_2-2D_1$, $-D_2$, $D_1-2D_2$. $B$: $D_2-3D_1$, $-\frac12D_2$, $D_1-2D_2$. $C$: $D_2-3D_1$, $-\frac15D_2$, $D_1-4D_2$. $X\to Y$: đường $X\to I$ rồi đường $Y\to I$ <b>đi ngược</b> (thứ tự đảo, mỗi phép thay bằng phép ngược).`, "≈ 8 phút") +
      K(2, R`Tìm $E=YX^{-1}$ rồi tách thành phép sơ cấp`, "Ch. II §2.4, §2.7", R`$A^{-1}=\begin{pmatrix}-3&2\\2&-1\end{pmatrix}$. $BA^{-1}=\begin{pmatrix}1&0\\-1&2\end{pmatrix}$: $2D_2$, $D_2-D_1$. $CA^{-1}=\begin{pmatrix}5&-2\\5&-1\end{pmatrix}$: $-D_2$, $D_2+5D_1$, $-5D_1$, $D_1+2D_2$. $CB^{-1}=\begin{pmatrix}4&-1\\9/2&-1/2\end{pmatrix}$: $-\frac12D_2$, $D_2+\frac92D_1$, $-5D_1$, $D_1+2D_2$.`, "≈ 8 phút") +
      BEST(R`Cách 1 không cần nghĩ — an toàn khi thi. Cách 2 cho dãy ngắn hơn (2–4 phép) nếu tính nhanh $X^{-1}$ bằng công thức cấp 2. Đáp án <b>không duy nhất</b>; thực hiện lại dãy phép để kiểm tra.`) +
      MEO(R`Kiểm 10 giây bằng định thức: $\det(\text{đích})/\det(\text{nguồn})$ = tích các hệ số nhân dòng × $(-1)^{\text{số lần đổi chỗ}}$. Ví dụ $A\to C$: $\frac{-5}{-1}=5=(-1)(-5)$ ✔.`, R`Bẫy khi đi ngược: phải <b>đảo thứ tự</b> các phép, không chỉ đổi dấu.`),

    lt1: K(1, "Liệt kê theo 3 loại, phép ngược", "Ch. II §2.7", R`Loại 1: $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ (nghịch đảo là chính nó). Loại 2: $\begin{pmatrix}\alpha&0\\0&1\end{pmatrix}$, $\begin{pmatrix}1&0\\0&\alpha\end{pmatrix}$, $\alpha\neq0$ ($\alpha\to\frac1\alpha$). Loại 3: $\begin{pmatrix}1&\alpha\\0&1\end{pmatrix}$, $\begin{pmatrix}1&0\\\alpha&1\end{pmatrix}$ ($\alpha\to-\alpha$). Biến đổi cột cho cùng 5 dạng.`, "≈ 5 phút") +
      K(2, "Công thức nghịch đảo cấp 2", "Ch. II Bài 18 · Ch. V", R`Định thức lần lượt $-1$, $\alpha$, $\alpha$, $1$, $1$ — đều $\neq0$ ⇒ khả nghịch; áp công thức $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$, ví dụ $\begin{pmatrix}1&\alpha\\0&1\end{pmatrix}^{-1}=\begin{pmatrix}1&-\alpha\\0&1\end{pmatrix}$.`, "≈ 3 phút") +
      BEST(R`Cách 1 để liệt kê (đúng ý giáo trình), Cách 2 để viết ngược và kiểm tra nhanh.`) +
      MEO(R`Đếm đủ: 1 + 2 + 2 = <b>5 dạng</b>. Loại 2 có $\alpha\neq0$ (nếu $\alpha=0$ thì không phải phép sơ cấp).`, R`$c(I_2)$ không sinh dạng mới: $C_2+\alpha C_1$ trên $I$ cho cùng ma trận với $D_1+\alpha D_2$.`),

    lt2: K(1, "So sánh $E$ với $I_m$", "Ch. II §2.7 (Mệnh đề)", R`Dòng $i\ge2$ của $E$ là $e_i-\frac{a_{i1}}{a_{11}}e_1$ ⇒ $E$ là $I_m$ sau các phép $D_i-\frac{a_{i1}}{a_{11}}D_1$, $i=2..m$. Do đó $EA$ là $A$ sau cùng các phép ⇒ cột đầu $(a_{11},0,\dots,0)^T$.`, "≈ 3 phút") +
      K(2, "Tính thẳng cột đầu: $E\\cdot$(cột 1 của $A$)", "Ch. II §2.3", R`Phần tử $i\ge2$: $-\frac{a_{i1}}{a_{11}}\cdot a_{11}+1\cdot a_{i1}=0$; phần tử 1: $a_{11}$.`, "≈ 2 phút") +
      K(3, "Viết $E=I-\\frac1{a_{11}}w\\,{}^te_1$", "Ch. II §2.3 (kết hợp)", R`$w={}^t(0,a_{21},\dots,a_{m1})$. Cột đầu của $EA$ $=Ae_1-\frac1{a_{11}}w\,({}^te_1Ae_1)=Ae_1-w$ $={}^t(a_{11},0,\dots,0)$.`, "≈ 2 phút") +
      BEST(R`Cách 1 trả lời câu “biểu diễn phép gì”, Cách 2 cho cột đầu — tổng 4 phút.`) +
      MEO(R`Đây chính là <b>bước khử cột 1</b> của thuật toán Gauss viết dưới dạng nhân ma trận.`, R`Các phép $D_i-\frac{a_{i1}}{a_{11}}D_1$ chỉ dùng dòng 1 (không đổi) nên thực hiện theo thứ tự nào cũng được.`),

    /* ===================== ĐỢT 2 — VÍ DỤ MẪU CÒN LẠI ===================== */
    d1: K(1, "So sánh từng vị trí rồi giải hệ nhỏ", "Ch. II §1.1, §2.1", R`Hai ma trận cùng cấp $2\times2$ ⇒ bằng nhau ⇔ 4 vị trí bằng nhau. Vị trí $(1,2)$, $(2,1)$: $1=1$, $2=2$ (luôn đúng). Vị trí $(1,1)$: $x+y=5$; $(2,2)$: $x-y=1$. Cộng hai phương trình: $2x=6$ ⇒ $x=3$, $y=2$.`, "≈ 1 phút") +
      K(2, "Viết thành hệ $2\\times2$, giải bằng Cramer", "Ch. II §3 · Ch. V (Cramer)", R`$\begin{pmatrix}1&1\\1&-1\end{pmatrix}\binom xy=\binom51$, $\det=-2$. $x=\frac{1}{-2}\begin{vmatrix}5&1\\1&-1\end{vmatrix}=\frac{-6}{-2}=3$, $y=\frac{1}{-2}\begin{vmatrix}1&5\\1&1\end{vmatrix}=\frac{-4}{-2}=2$.`, "≈ 2 phút") +
      BEST(R`Cách 1 — cộng/trừ hai phương trình là xong. Cramer chỉ đáng dùng khi hệ các ẩn có hệ số “xấu”. Luôn <b>kiểm tra cả các vị trí không chứa ẩn</b>: nếu chúng khác nhau thì đẳng thức vô nghiệm ngay.`) +
      MEO(R`Đẳng thức có phép tính (như Bài x7): <b>tính vế trái từng vị trí trước</b>, rồi mới so sánh.`, R`Bẫy: nhân số $\alpha A$ nhân <b>mọi</b> phần tử, kể cả các hằng số ($2\cdot1=2$).`, R`Thử lại: thay $x=3$, $y=2$ vào ma trận trái ⇒ $\begin{pmatrix}5&1\\2&1\end{pmatrix}$ ✔.`),

    d4: K(1, "Tính $A^2,A^3$, đoán, quy nạp", R`Ch. II §2.6 · quy nạp (lớp 11)`, R`$A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $A^3=\begin{pmatrix}1&3\\0&1\end{pmatrix}$ ⇒ đoán $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$; bước quy nạp $A^{n+1}=A^nA=\begin{pmatrix}1&n+1\\0&1\end{pmatrix}$.`, "≈ 4 phút") +
      K(2, R`Tách $A=I+N$, $N^2=O$ (nhị thức Newton)`, "Ch. II §2.3 ($I$ giao hoán với mọi ma trận)", R`$N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $N^2=O$; $IN=NI$ ⇒ $(I+N)^n=I+nN+\binom n2N^2+\dots=I+nN=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.`, "≈ 2 phút") +
      K(3, R`Đa thức triệt tiêu $A^2-2A+I=O$`, "Ch. II Bài 18 (vết 2, định thức 1)", R`$A^2=2A-I$ ⇒ quy nạp $A^n=nA-(n-1)I$ (vì $A^{n+1}=nA^2-(n-1)A=(n+1)A-nI$) ⇒ $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$. Dùng được cho <b>mọi</b> ma trận $2\times2$.`, "≈ 4 phút") +
      K(4, "Nhìn hình học: phép trượt", "Ch. IV (ma trận của ánh xạ tuyến tính)", R`$A\binom xy=\binom{x+y}{y}$: mỗi lần cộng thêm $y$ vào tọa độ đầu ⇒ $n$ lần: $\binom{x+ny}{y}$ ⇒ $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$. Dùng để <b>đoán</b>, trình bày vẫn cần Cách 1 hoặc 2.`, "≈ 1 phút") +
      BEST(R`Ma trận dạng $\lambda I+N$ với $N$ lũy linh ($N^2=O$ hoặc $N^3=O$) ⇒ <b>Cách 2</b> (một dòng, nhớ ghi “vì $\lambda I$ giao hoán với $N$”). Quy tắc chung: tính $A^2$ trước — nếu $A^2=cA$ thì $A^n=c^{n-1}A$; nếu $A^k=\pm I$ thì tuần hoàn; nếu không thì đoán + quy nạp.`) +
      MEO(R`Kiểm công thức với $n=0$ (phải ra $I$) và $n=1$ (phải ra $A$) — 10 giây.`, R`Bẫy: Newton $(A+B)^n$ chỉ đúng khi $AB=BA$.`, R`Ma trận tam giác: đường chéo của $A^n$ là lũy thừa các phần tử chéo — kiểm nhanh được.`),

    d6: K(1, "Tính trực tiếp hai vế", "Ch. II §2.3, §2.5", R`$AB=\begin{pmatrix}7&2\\3&1\end{pmatrix}$ ⇒ $\,{}^t(AB)=\begin{pmatrix}7&3\\2&1\end{pmatrix}$. $\,{}^tB\,{}^tA=\begin{pmatrix}1&3\\0&1\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}7&3\\2&1\end{pmatrix}$ ✔.`, "≈ 3 phút") +
      K(2, "Chứng minh tổng quát bằng chỉ số", "Ch. II §2.5 (iii)", R`Phần tử $(i,j)$ của $\,{}^t(AB)$ là $(AB)_{ji}=\sum_k a_{jk}b_{ki}$ $=\sum_k({}^tB)_{ik}({}^tA)_{kj}$ = phần tử $(i,j)$ của $\,{}^tB\,{}^tA$. Đúng với mọi $A,B$ nhân được.`, "≈ 3 phút") +
      BEST(R`Đề cho số cụ thể ⇒ Cách 1. Đề “chứng minh” ⇒ Cách 2 hoặc dùng thẳng tính chất (iii) mục 2.5. Quy tắc nhớ: <b>chuyển vị một tích thì đảo thứ tự</b>.`) +
      MEO(R`Bẫy kinh điển: $\,{}^tA\,{}^tB=\begin{pmatrix}1&3\\2&7\end{pmatrix}\neq{}^t(AB)$ — sai thứ tự là sai đáp số.`, R`Mẹo tính: dòng $i$ của $AB$ viết thành cột $i$ — không cần tính lại tích.`, R`Mở rộng: $\,{}^t(ABC)={}^tC\,{}^tB\,{}^tA$; $\,{}^t(A^{-1})=({}^tA)^{-1}$.`),

    d8: K(1, "Khử Gauss về bậc thang", "Ch. II §2.8–2.9", R`$D_2-D_1$, $D_3-2D_1$: cả hai dòng dưới thành $(0,-1,1,-4)$; $D_3-D_2$: dòng 0 ⇒ 2 dòng khác 0 ⇒ $\operatorname{rank}A=2$. (Giáo trình tr. 34 in sai dấu một dòng trung gian.)`, "≈ 3 phút") +
      K(2, "Nhìn quan hệ giữa các dòng", "Ch. III (hạng = số dòng độc lập tuyến tính tối đa)", R`$D_1+D_2=(2,-1,5,0)=D_3$ ⇒ hạng $\le2$; $D_1$, $D_2$ không tỉ lệ ⇒ hạng $=2$.`, "≈ 1 phút") +
      K(3, "Định thức con", "Ch. V (hạng = cấp lớn nhất của định thức con khác 0)", R`$\begin{vmatrix}1&0\\1&-1\end{vmatrix}=-1\neq0$ ⇒ hạng $\ge2$; mọi định thức con cấp 3 bằng 0 (vì $D_3=D_1+D_2$) ⇒ hạng $=2$. Không thấy quan hệ dòng: chỉ cần 2 định thức cấp 3 <b>bao quanh</b> định thức con trên (Ch. V §4.3), nếu không thì phải tính cả 4 — chậm.`, "≈ 2–6 phút") +
      BEST(R`Dành 20 giây thử Cách 2 (cộng/trừ các dòng bằng mắt). Không thấy ⇒ Cách 1 — luôn chắc chắn và đúng định nghĩa hạng của Ch. II. Định thức chỉ tiện khi ma trận vuông hoặc có tham số.`) +
      MEO(R`$\operatorname{rank}A\le\min(\text{số dòng},\text{số cột})$ — ở đây $\le3$.`, R`Chọn trụ $\pm1$ (đổi dòng nếu cần) để tránh phân số.`, R`Bẫy: đếm cột trụ thay vì đếm dòng khác 0 — hai số bằng nhau, nhưng phải chắc ma trận đã là bậc thang thật.`),

    d9: K(1, R`Đổi cột để $\lambda$ dồn về cuối, rồi khử Gauss`, "Ch. II §2.9, Định lý 2.10 (đổi cột không đổi hạng)", R`Thứ tự cột $(1,4,3,2)$: $\begin{pmatrix}1&2&-1&\lambda\\2&5&\lambda&-1\\1&1&-6&10\end{pmatrix}$. $D_2-2D_1$, $D_3-D_1$, $D_3+D_2$ ⇒ dòng 3 $=(\lambda-3)(0,0,1,-3)$. $\lambda=3$: hạng 2; $\lambda\neq3$: hạng 3.`, "≈ 5 phút") +
      K(2, "Giữ nguyên cột, dùng cột 4 (có số ±1) làm trụ", "Ch. II §2.9", R`$D_2-2D_1=(0,-1-2\lambda,\lambda+2,1)$; $D_3-D_1=(0,10-\lambda,-5,-1)$. Cộng: $(0,9-3\lambda,\lambda-3,0)=(\lambda-3)(0,-3,1,0)$ — cùng kết luận, không phải chia cho biểu thức chứa $\lambda$.`, "≈ 5 phút") +
      K(3, "Định thức con cấp 3", "Ch. V", R`Chọn cột ít $\lambda$ nhất (1, 3, 4): $\begin{vmatrix}1&-1&2\\2&\lambda&5\\1&-6&1\end{vmatrix}=3-\lambda$ ⇒ $\lambda\neq3$: hạng 3. $\lambda=3$: bốn định thức con cấp 3 $(\lambda-3)(\lambda+5)$, $3(\lambda-3)$, $3-\lambda$, $(\lambda-3)(\lambda+13)$ đều bằng 0, còn $\begin{vmatrix}1&2\\2&5\end{vmatrix}=1\neq0$ ⇒ hạng 2.`, "≈ 4 phút") +
      BEST(R`Trình bày bằng Gauss (Cách 1 hoặc 2) vì Ch. II định nghĩa hạng qua bậc thang. Dùng Cách 3 để <b>dò nhanh</b> giá trị đặc biệt ($\lambda=3$) trước khi khử — biết đích rồi thì khử ít sai.`) +
      MEO(R`Kiểm $\lambda=3$ trong 15 giây: $3D_1-D_2=(1,10,-6,1)=D_3$ ✔ ⇒ hạng 2.`, R`Bẫy: chia cho $-1-2\lambda$ (hay $\lambda+2$) mà quên xét trường hợp biểu thức bằng 0.`, R`Đổi cột được dùng khi tính <b>hạng</b>; khi giải hệ thì đổi cột là đổi tên ẩn — phải ghi lại.`),

    d10: K(1, "Khử Gauss trên ma trận mở rộng", "Ch. II §3.5", R`$D_2+D_1$: $(0,0,2\mid12)$; $D_3+D_1$: $(0,2,0\mid8)$; đổi $D_2\leftrightarrow D_3$ ⇒ bậc thang ⇒ $x_3=6$, $x_2=4$, $x_1=x_2+x_3-8=2$.`, "≈ 4 phút") +
      K(2, "Cộng từng cặp phương trình", "Ch. II §3.3 (biến đổi tương đương)", R`(1)+(2): $2x_3=12$; (1)+(3): $2x_2=8$; (2)+(3): $2x_1=4$ ⇒ $(2,4,6)$.`, "≈ 1 phút") +
      K(3, "Quy tắc Cramer", "Ch. V", R`$\det A=4$; $\det A_1=8$, $\det A_2=16$, $\det A_3=24$ ⇒ $x=(2,4,6)$.`, "≈ 5 phút") +
      K(4, "Ma trận ngược nhờ $A=J-2I$", R`Ch. II §2.4 ($J$ = ma trận toàn số 1, $J^2=3J$)`, R`$(J-2I)(J-I)=J^2-3J+2I=2I$ ⇒ $A^{-1}=\frac12(J-I)=\frac12\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ ⇒ $x=A^{-1}b$: $x_1=\frac12(4+0)=2$, $x_2=\frac12(8+0)=4$, $x_3=\frac12(8+4)=6$.`, "≈ 3 phút") +
      BEST(R`Hệ số $\pm1$ đối xứng ⇒ Cách 2 (1 phút). Đề ghi “dùng phương pháp khử Gauss” (Bài 24) ⇒ phải trình bày Cách 1; Cách 2 để kiểm. Quy tắc chung: Gauss cho mọi hệ; Cramer chỉ cho hệ $2\times2$, $3\times3$ hoặc có tham số.`) +
      MEO(R`Hệ “đối xứng vòng” hay hệ số $\pm1$ ⇒ thử cộng các phương trình trước.`, R`Thử lại vào cả 3 phương trình: $-2+4+6=8$, $2-4+6=4$, $2+4-6=0$ ✔.`, R`Bẫy: thế ngược sai dấu ở $x_1=x_2+x_3-8$.`),

    d11: K(1, "Khử Gauss, xét hệ số trụ", "Ch. II §3.5–3.6", R`$D_2-aD_1$: $a(2-a)x_2=2(2-a)$. $a=0$: $0=4$ ⇒ vô nghiệm. $a=2$: $0=0$ ⇒ vô số nghiệm. $a\neq0,2$: duy nhất.`, "≈ 3 phút") +
      K(2, "Định thức trước, rồi thay từng giá trị", "Ch. V (Cramer) · Ch. II §3.6 (Kronecker–Capelli)", R`$\det\begin{pmatrix}1&a\\a&2a\end{pmatrix}=2a-a^2=a(2-a)$. Khác 0 ⇒ duy nhất. $a=0$: phương trình 2 là $0=4$ ⇒ vô nghiệm. $a=2$: phương trình 2 $=2\times$ phương trình 1 ⇒ vô số nghiệm.`, "≈ 2 phút") +
      K(3, "Hình học: hai đường thẳng trong mặt phẳng", "Ch. I", R`Vô nghiệm ⇔ hai đường song song, không trùng: pháp vectơ $(1,a)\parallel(a,2a)$ ⇔ $a(2-a)=0$; $a=2$ thì trùng, $a=0$ thì phương trình 2 “rỗng” ($0=4$).`, "≈ 2 phút") +
      BEST(R`Hệ <b>vuông</b> có tham số ⇒ Cách 2: định thức cho ngay các giá trị cần xét, mỗi giá trị thay số kiểm. Hệ không vuông ⇒ Cách 1.`) +
      MEO(R`Bẫy: chia cho $a$ hay $2-a$ mà không xét bằng 0.`, R`$a=0$ không làm “mất” phương trình 2: nó thành $0x_1+0x_2=4$ — vô nghiệm.`, R`Theo hạng: vô nghiệm ⇔ $\operatorname{rank}A\lt\operatorname{rank}(A\mid b)$.`),

    d12: K(1, R`Gauss–Jordan $(A\mid I)\to(I\mid A^{-1})$`, "Ch. II §3.7", R`$D_3-D_1$, $D_3+D_2$ (trụ 2), $\frac12D_3$, $D_2-D_3$, $D_1-D_2$ ⇒ $A^{-1}=\frac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$.`, "≈ 5 phút") +
      K(2, R`Phụ hợp $A^{-1}=\frac1{\det A}\widetilde A$`, "Ch. V §4", R`$\det A=1+1=2$ (Sarrus). $\widetilde A=\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$ (9 định thức con cấp 2, nhớ dấu và chuyển vị) ⇒ $A^{-1}=\frac12\widetilde A$.`, "≈ 5 phút") +
      K(3, "Giải hệ $Ax=y$ bằng mẹo “cộng tất cả”", "Ch. II §3", R`$x_1+x_2=y_1$, $x_2+x_3=y_2$, $x_1+x_3=y_3$. Cộng: $x_1+x_2+x_3=\frac12(y_1+y_2+y_3)$ ⇒ $x_3=\frac12(-y_1+y_2+y_3)$, $x_1=\frac12(y_1-y_2+y_3)$, $x_2=\frac12(y_1+y_2-y_3)$ — hệ số là các dòng của $A^{-1}$.`, "≈ 2 phút") +
      BEST(R`Quy tắc chung: cấp 2 → công thức; cấp 3 số nhỏ → Gauss–Jordan hoặc phụ hợp (chọn cách tay quen, phụ hợp không phải chọn trụ); cấp $\ge4$ → Gauss–Jordan. Ma trận có cấu trúc (hoán vị vòng, đối xứng) → Cách 3 nhanh nhất. Đề ghi “bằng Gauss–Jordan” thì trình bày Cách 1.`) +
      MEO(R`Kiểm 20 giây: dòng 1 của $A$ × cột 1 của $A^{-1}$ $=\frac12(1+1)=1$, × cột 2 $=\frac12(-1+1)=0$.`, R`$\det A=2$ ⇒ mẫu số 2 xuất hiện là hợp lý.`, R`Bẫy: lẫn biến đổi cột vào $(A\mid I)$ — chỉ được biến đổi <b>dòng</b>.`),

    d13: K(1, R`$X=A^{-1}C$ với công thức cấp 2`, "Ch. II §2.4 · Bài 18", R`$\det A=-1$ ⇒ $A^{-1}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$ ⇒ $X=A^{-1}C=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$.`, "≈ 2 phút") +
      K(2, R`Gauss–Jordan $(A\mid C)\to(I\mid X)$, không cần $A^{-1}$`, "Ch. II §3.5, §3.7", R`$D_2-3D_1$: $(0,-1\mid-1,1)$; $-D_2$: $(0,1\mid1,-1)$; $D_1-2D_2$: $(1,0\mid-1,2)$ ⇒ $X=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$.`, "≈ 2 phút") +
      K(3, "Đặt 4 ẩn, tách theo cột", "Ch. II §2.3", R`$X=\begin{pmatrix}p&q\\r&s\end{pmatrix}$: $p+2r=1$, $3p+5r=2$ ⇒ $r=1$, $p=-1$; $q+2s=0$, $3q+5s=1$ ⇒ $s=-1$, $q=2$.`, "≈ 4 phút") +
      BEST(R`$A$ cấp 2 khả nghịch ⇒ Cách 1. $A$ cấp $\ge3$, không vuông hoặc suy biến ⇒ Cách 2 (một lần khử cho mọi cột của $C$). $XA=C$ ⇒ $X=CA^{-1}$ (nhân <b>phải</b>), hoặc chuyển vị: $\,{}^tA\,{}^tX={}^tC$.`) +
      MEO(R`Bẫy nhân sai phía: $CA^{-1}=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$ — đó là nghiệm của $XA=C$ (Bài x4), không phải của $AX=C$.`, R`Thử lại $AX$: dòng 1 $(1,2)$ × cột 1 $(-1,1)$ $=1$ ✔.`),

    d14: K(1, "Lập hệ theo các hệ số", "Ch. II §3.1, §3.5", R`$P=a+bX+cX^2$: $a=1$; $a+b+c=3$; $a+2b+4c=7$ ⇒ $b+c=2$, $2b+4c=6$ ⇒ $c=1$, $b=1$ ⇒ $P=X^2+X+1$.`, "≈ 3 phút") +
      K(2, "Đa thức nội suy Lagrange", "Ch. V §4.2 (xem Bài 31)", R`$P=1\cdot\frac{(X-1)(X-2)}{2}+3\cdot\frac{X(X-2)}{-1}+7\cdot\frac{X(X-1)}{2}$ $=X^2+X+1$.`, "≈ 4 phút") +
      K(3, "Sai phân (điểm cách đều)", "ngoài giáo trình (Newton)", R`Giá trị $1,3,7$; sai phân bậc 1: $2,4$; bậc 2: $2$ ⇒ $P=1+2X+\frac22X(X-1)=X^2+X+1$.`, "≈ 2 phút") +
      BEST(R`Có điểm $x=0$ (cho ngay hệ số tự do) ⇒ Cách 1. Điểm cách đều ⇒ Cách 3 rất nhanh để tìm/kiểm. Đề hỏi tồn tại–duy nhất ⇒ Lagrange/Vandermonde (Bài 31).`) +
      MEO(R`Thử lại tại cả ba điểm: $P(1)=3$, $P(2)=7$ ✔.`, R`Điều kiện đạo hàm ($p'(1)=\dots$) vẫn là phương trình <b>tuyến tính</b> theo hệ số; $e^{kx}$ tại $x=0$ bằng 1.`),

    /* ===================== ĐỢT 2 — BÀI TỰ LUẬN ===================== */
    e22: H("Ma trận 1 (cấp 3)") +
      K(1, "Khử Gauss", "Ch. II §2.9", R`$D_2+D_1=(0,0,2)$, $D_3+D_1=(0,2,0)$, đổi dòng ⇒ 3 trụ ⇒ hạng 3.`, "≈ 2 phút") +
      K(2, "Định thức", "Ch. V", R`$\det=4\neq0$ ⇒ hạng 3.`, "≈ 1 phút") +
      H("Ma trận 2 ($4\\times5$)") +
      K(1, "Khử Gauss (đổi $D_1\\leftrightarrow D_2$ để có trụ 1)", "Ch. II §2.9", R`… dòng cuối $(0,0,0,-42,\frac{19}2)$ ⇒ 4 trụ ⇒ hạng 4.`, "≈ 6 phút") +
      K(2, "Một định thức con cấp 4 khác 0", "Ch. V", R`Cột 1–4: $\det=-168\neq0$ ⇒ hạng 4. Phải tính định thức cấp 4 — không nhanh hơn Gauss.`, "≈ 6 phút") +
      H("Ma trận 3") +
      K(1, "Khử Gauss — chỉ 1 phép", "Ch. II §2.9", R`$D_2+D_1=(0,0,0,1,4)$, đổi $D_2\leftrightarrow D_3$ ⇒ bậc thang, trụ ở cột 1, 3, 4 ⇒ hạng 3.`, "≈ 1 phút") +
      K(2, "Định thức con cấp 3", "Ch. V", R`Cột 1, 3, 4: $\begin{vmatrix}1&3&-1\\-1&-3&2\\0&1&-1\end{vmatrix}=-1\neq0$ ⇒ hạng 3.`, "≈ 2 phút") +
      H("Ma trận 4 (có $\\lambda$) — xem thêm video Dạng 9") +
      K(1, R`Đổi cột để $\lambda$ về cuối, khử Gauss`, "Ch. II Định lý 2.10", R`Dòng cuối $(\lambda-3)(0,0,1,-3)$ ⇒ $\lambda=3$: hạng 2; $\lambda\neq3$: hạng 3.`, "≈ 5 phút") +
      K(2, "Định thức con dò giá trị đặc biệt", "Ch. V", R`Cột 1, 3, 4 cho $3-\lambda$; với $\lambda=3$ thì $3D_1-D_2=D_3$ ⇒ hạng 2.`, "≈ 3 phút") +
      H("Ma trận 5 (tổng quát $m\\times n$)") +
      K(1, "Trừ hai dòng liên tiếp", "Ch. II §2.9", R`$D_i-D_{i-1}=n(1,1,\dots,1)$ ⇒ sau khi khử, mọi dòng từ thứ 3 thành 0; còn $D_1$ và $n(1,\dots,1)$ không tỉ lệ ⇒ hạng 2 ($m,n\ge2$).`, "≈ 4 phút") +
      K(2, "Nhìn theo không gian dòng", "Ch. III (hạng = số chiều không gian sinh bởi các dòng)", R`$D_i=D_1+(i-1)n\,u$ với $u=(1,\dots,1)$ ⇒ mọi dòng thuộc $\langle D_1,u\rangle$ ⇒ hạng $\le2$; $D_1\not\parallel u$ ⇒ hạng 2. Trường hợp $m=1$ hoặc $n=1$: hạng 1.`, "≈ 2 phút") +
      BEST(R`Đề ghi “bằng cách đưa về dạng bậc thang” ⇒ trình bày Gauss cho cả 5 ma trận. Định thức chỉ để <b>kiểm</b> (ma trận 1, 3) hoặc <b>dò tham số</b> (ma trận 4). Ma trận tổng quát: luôn thử trừ hai dòng liên tiếp.`) +
      MEO(R`Trụ $0$ ở góc (ma trận 2) ⇒ đổi dòng ngay, đừng chia.`, R`Hạng $\le\min(m,n)$: ma trận 2 tối đa 4, ma trận 3 tối đa 3 — đủ trụ là dừng.`, R`Bẫy ma trận 5: quên trường hợp $m=1$ hoặc $n=1$.`),

    e23: K(1, R`Khử Gauss, xét riêng $a_{11}=0$`, "Ch. II §3.3–3.4", R`$D\!=\!a_{11}a_{22}-a_{12}a_{21}\neq0$ ⇒ $a_{11},a_{21}$ không cùng bằng 0; nếu $a_{11}=0$ thì đổi chỗ hai phương trình ($D$ chỉ đổi dấu). Với $a_{11}\neq0$: $D_2-\frac{a_{21}}{a_{11}}D_1$ ⇒ $c_{22}=\frac{D}{a_{11}}\neq0$.`, "≈ 4 phút") +
      K(2, "Trình bày qua hạng", "Ch. II §2.9 · Ch. V (định thức con cấp 2)", R`$D\neq0$ ⇒ $\operatorname{rank}A=2$ ⇒ dạng bậc thang của $A$ có trụ ở cột 1 và cột 2 ⇒ hệ tương đương có dạng tam giác với $c_{11},c_{22}\neq0$. (Bài chứng minh chỉ có một hướng — đây là cách trình bày thứ hai.)`, "≈ 3 phút") +
      BEST(R`Cách 1 — đúng mục 3.3–3.4, ghi rõ <b>chỗ dùng giả thiết</b> (để $c_{22}\neq0$ và để có trụ ở cột 1).`) +
      MEO(R`Nhớ công thức: hệ số còn lại $c_{22}=\dfrac{\det}{\text{trụ}}$.`, R`Bẫy: quên trường hợp $a_{11}=0$ (không chia được).`),

    e24: H("a) — trùng ví dụ Dạng 10") +
      K(1, "Khử Gauss", "Ch. II §3.5", R`$(2,4,6)$.`, "≈ 4 phút") +
      K(2, "Cộng từng cặp phương trình (để kiểm)", "Ch. II §3.3", R`$2x_3=12$, $2x_2=8$, $2x_1=4$.`, "≈ 1 phút") +
      H("b) 3 phương trình, 4 ẩn") +
      K(1, R`Khử Gauss, biến tự do $x_4=t$`, "Ch. II §3.5–3.6", R`$D_3-3D_1$, $3D_3+7D_2$ ⇒ $(0,0,-16,22\mid6)$; thế ngược ⇒ $\left(\frac{21-5t}8,\frac{7+t}8,\frac{11t-3}8,t\right)$.`, "≈ 7 phút") +
      K(2, "Nghiệm riêng + nghiệm hệ thuần nhất (tham số nguyên)", "Ch. II §3.6 · Ch. IV (Ker)", R`Nghiệm riêng $(2,1,1,1)$ (ứng $t=1$), vectơ chỉ phương $(-5,1,11,8)$ (nghiệm của hệ thuần nhất) ⇒ $x=(2,1,1,1)+s(-5,1,11,8)$ — cùng tập nghiệm, không phân số.`, "≈ 3 phút") +
      H("c) 3 phương trình, 5 ẩn") +
      K(1, "Khử Gauss — chỉ 1 phép $D_2+D_1$", "Ch. II §3.5–3.6", R`Bậc thang, trụ ở cột 1, 2, 3; $x_4=t$, $x_5=s$ ⇒ $(21+t-10s,\ 13+t-6s,\ 2+t-s,\ t,\ s)$.`, "≈ 5 phút") +
      K(2, "Viết dạng vectơ để kiểm", "Ch. III–IV", R`$(21,13,2,0,0)+t(1,1,1,1,0)+s(-10,-6,-1,0,1)$; thay từng vectơ chỉ phương vào hệ thuần nhất ra 0 ⇒ đúng.`, "≈ 2 phút") +
      BEST(R`Đề bắt “khử Gauss” ⇒ trình bày Cách 1 cả ba ý. Chọn biến tự do là các ẩn <b>không ứng với trụ</b>. Kiểm bằng dạng vectơ (Cách 2): nghiệm riêng thỏa hệ, các vectơ chỉ phương thỏa hệ thuần nhất.`) +
      MEO(R`Số tham số $=n-\operatorname{rank}A$: b) $4-3=1$, c) $5-3=2$.`, R`Thử nhanh b) với $t=1$: $(2,1,1,1)$ ⇒ $4$, $3$, $7$ ✔.`, R`Bẫy: chọn $x_3$ làm biến tự do ở b) vẫn đúng nhưng ra phân số khó kiểm — đáp án khác hình thức vẫn được điểm nếu đúng.`),

    e25: K(1, R`Giải đồng thời trên $(A\mid C)$`, "Ch. II §3.5 (ví dụ tr. 37)", R`$D_2-2D_1$, $D_1+D_2$ ⇒ $\left(\begin{array}{rrr|rr}1&0&1&2&-1\\0&1&-2&1&-3\end{array}\right)$ ⇒ $X=\begin{pmatrix}2-s&-1-t\\1+2s&-3+2t\\s&t\end{pmatrix}$.`, "≈ 4 phút") +
      K(2, "Giải riêng từng cột của $X$", "Ch. II §3.5", R`Hai hệ $AX_1=C_1$, $AX_2=C_2$ — cùng các phép biến đổi, làm hai lần ⇒ chậm gấp đôi, cùng đáp số.`, "≈ 7 phút") +
      K(3, "Nghiệm riêng + Ker; Ker = tích có hướng hai dòng", "Ch. I (tích có hướng) · Ch. IV (Ker)", R`$(1,-1,3)\times(2,-1,4)=(-1,2,1)$ sinh Ker $A$. Nghiệm riêng với $x_3=0$: cột 1 $(2,1,0)$, cột 2 $(-1,-3,0)$ ⇒ $X=\begin{pmatrix}2&-1\\1&-3\\0&0\end{pmatrix}+\begin{pmatrix}-1\\2\\1\end{pmatrix}(s\ \ t)$.`, "≈ 4 phút") +
      BEST(R`Cách 1 (đúng yêu cầu “giải đồng thời”). Cách 3 để kiểm vectơ chỉ phương trong 30 giây.`) +
      MEO(R`Ghi cấp trước: $A$ là $2\times3$, $C$ là $2\times2$ ⇒ $X$ là $3\times2$.`, R`Bẫy: viết $X=A^{-1}C$ — $A$ không vuông, không có nghịch đảo.`, R`Hai cột có hai tham số <b>độc lập</b> $s,t$.`),

    e26: H("a)") +
      K(1, "Khử Gauss", "Ch. II §3.5", R`$D_2-2D_1$: $(a-2)x_2=-6$ ⇒ vô nghiệm ⇔ $a=2$.`, "≈ 2 phút") +
      K(2, "Định thức + thay giá trị", "Ch. V · Ch. II §3.6", R`$\det=a-2$; $a=2$: $x_1+x_2=5$ và $x_1+x_2=2$ mâu thuẫn ⇒ vô nghiệm.`, "≈ 1 phút") +
      K(3, "Hai đường thẳng song song", "Ch. I", R`$(1,1)\parallel(2,a)$ ⇔ $a=2$; khi đó phương trình 2 chia 2 thành $x_1+x_2=2\neq5$ ⇒ song song, không trùng.`, "≈ 1 phút") +
      H("b) — trùng ví dụ Dạng 11") +
      K(1, "Khử Gauss", "Ch. II §3.5", R`$a(2-a)x_2=2(2-a)$ ⇒ $a=0$ vô nghiệm; $a=2$ vô số nghiệm.`, "≈ 3 phút") +
      K(2, "Định thức $a(2-a)$ + thay từng giá trị", "Ch. V", R`$a=0$: $0=4$ ⇒ vô nghiệm; $a=2$: hai phương trình tỉ lệ ⇒ vô số. Đáp số $a=0$.`, "≈ 2 phút") +
      BEST(R`Hệ $2\times2$ có tham số ⇒ Cách 2: định thức cho giá trị nghi ngờ, rồi thay vào để phân biệt <b>vô nghiệm</b> với <b>vô số nghiệm</b>.`) +
      MEO(R`Định thức $=0$ chưa chắc vô nghiệm (ý b, $a=2$ là vô số nghiệm) — luôn thay lại.`, R`Hệ $2\times2$: vô nghiệm ⇔ hệ số tỉ lệ nhưng vế phải không cùng tỉ lệ.`),

    e27: K(1, "Qua dạng bậc thang của $(A\\mid b)$", "Ch. II §3.2, §3.5–3.6", R`Dòng $i$ của $Ax$ là vế trái phương trình $i$ ⇒ hệ ⇔ $Ax=b$. Khử Gauss: nếu có $b'_i\neq0$ ở dòng $i\gt r$ thì $\operatorname{rank}(A\mid b)=r+1$ và có phương trình $0=b'_i$ ⇒ vô nghiệm; ngược lại hạng bằng nhau và thế ngược giải $r$ ẩn trụ theo $n-r$ ẩn tự do.`, "≈ 8 phút") +
      K(2, "Qua không gian cột và định lý số chiều", "Ch. III (hạng = số chiều không gian cột) · Ch. IV (dim Ker)", R`$Ax=x_1A_1+\dots+x_nA_n$ ⇒ có nghiệm ⇔ $b\in\langle A_1,\dots,A_n\rangle$ ⇔ thêm cột $b$ không tăng hạng. Tập nghiệm $=x_0+\operatorname{Ker}A$, $\dim\operatorname{Ker}A=n-r$. (Bài lý thuyết: chỉ một ý chính, đây là cách trình bày thứ hai — cần kiến thức Ch. III–IV.)`, "≈ 4 phút") +
      BEST(R`Thi Ch. II: Cách 1 (dùng đúng công cụ của chương). Nếu đề thi cuối kỳ cho phép dùng Ch. III–IV thì Cách 2 ngắn và đẹp.`) +
      MEO(R`$\operatorname{rank}(A\mid b)$ chỉ có thể là $r$ hoặc $r+1$.`, R`Bẫy: số tham số là $n-r$ (số <b>ẩn</b> trừ hạng), không phải $m-r$.`),

    e28: K(1, R`Lập luận theo hạng $r\le\min(m,n)$`, "Ch. II §3.6", R`Có nghiệm thì bậc tự do $n-r$. $m\lt n$ (ý a, b) ⇒ $n-r\ge1$ ⇒ <b>không bao giờ duy nhất</b>. Ý c): $r=3$ duy nhất; $r\lt3$ vô nghiệm hoặc vô số (bậc tự do $3-r$). Thuần nhất: luôn có nghiệm 0.`, "≈ 6 phút") +
      K(2, "Chỉ ra ví dụ cho từng khả năng", "Ch. II §3", R`Ví dụ a) vô nghiệm: $x_1=0$, $x_1=1$, $x_2=0$; bậc tự do 1: $x_1=x_2=x_3=0$ (ẩn $x_4$ tự do); bậc tự do 4: $A=O$, $b=0$. Mỗi khả năng nêu ra đều nên có một ví dụ để chứng tỏ <b>xảy ra được</b>.`, "≈ 6 phút") +
      BEST(R`Cách 1 để liệt kê khả năng + Cách 2 một ví dụ cho mỗi khả năng (“xét mọi khả năng” gồm cả chứng tỏ khả năng đó có thật).`) +
      MEO(R`Ít phương trình hơn ẩn ⇒ không bao giờ duy nhất; nếu thuần nhất ⇒ luôn có nghiệm khác 0.`, R`Hệ vuông: duy nhất ⇔ $\operatorname{rank}A=n$ ⇔ $\det A\neq0$ (Ch. V).`),

    e29: H("a)") +
      K(1, "Quy tắc Cramer (đề yêu cầu)", "Ch. V", R`$\det A=49$; $\det A_1=70$, $\det A_2=21$, $\det A_3=-28$ ⇒ $\left(\frac{10}7,\frac37,-\frac47\right)$.`, "≈ 7 phút") +
      K(2, "Khử Gauss (để kiểm)", "Ch. II §3.5", R`Đưa phương trình 3 (hệ số 1) lên đầu, khử ⇒ cùng nghiệm.`, "≈ 5 phút") +
      H("b) Ma trận Vandermonde") +
      K(1, "Cramer + định thức Vandermonde", "Ch. V", R`$\det A=(b-a)(c-a)(c-b)$; $\det A_1$ là Vandermonde với $a\to d$ ⇒ $x_1=\frac{(d-b)(d-c)}{(a-b)(a-c)}$, tương tự $x_2,x_3$.`, "≈ 6 phút") +
      K(2, "Ý nghĩa đa thức (Lagrange)", "Ch. V §4.2 (nội suy Lagrange); mẹo chọn p — ngoài giáo trình", R`Hệ nói: $x_1p(a)+x_2p(b)+x_3p(c)=p(d)$ với $p=1,X,X^2$, nên đúng với mọi $p$ bậc $\le2$. Chọn $p=(X-b)(X-c)$: $x_1(a-b)(a-c)=(d-b)(d-c)$ ⇒ $x_1$ ngay.`, "≈ 3 phút") +
      H("c)") +
      K(1, "Cramer: rút $a,b,c$ ở từng cột", "Ch. V", R`$\det A=abc(b-a)(c-a)(c-b)$ ⇒ $x_1=\frac{d(d-b)(d-c)}{a(a-b)(a-c)}$, tương tự.`, "≈ 6 phút") +
      K(2, "Đổi ẩn $u_1=ax_1$, $u_2=bx_2$, $u_3=cx_3$ về ý b)", "Ch. II §3", R`Hệ thành $\sum u_i=d$, $\sum a_iu_i=d^2$, $\sum a_i^2u_i=d^3$ = $d\times$(vế phải ý b) ⇒ $u=d\cdot$(nghiệm b) ⇒ $x_1=\frac{d}{a}\cdot\frac{(d-b)(d-c)}{(a-b)(a-c)}$.`, "≈ 2 phút") +
      BEST(R`a): đề bắt Cramer — trình bày Cách 1. b), c): trình bày Cramer + Vandermonde, nhưng <b>nghĩ</b> theo Cách 2 để ra đáp số trong 2–3 phút và kiểm.`) +
      MEO(R`Kiểm a) bằng phương trình 3: $\frac{10}7-\frac67-\frac47=0$ ✔.`, R`Điều kiện: b) $a,b,c$ đôi một khác nhau; c) thêm $a,b,c\neq0$.`, R`Kiểm b) với $d=a$: phải ra $(1,0,0)$ ✔.`),

    e30: H("a)") +
      K(1, "Cộng ba phương trình + trừ từng cặp", "Ch. II §3.3", R`$(m+2)(x_1+x_2+x_3)=m^2+m+1$; $(m-1)(x_2-x_1)=m-1$; $(m-1)(x_3-x_1)=m^2-1$ ⇒ $m=1$: vô số (bậc tự do 2); $m=-2$: vô nghiệm; còn lại $\left(-\frac{m+1}{m+2},\frac1{m+2},\frac{(m+1)^2}{m+2}\right)$.`, "≈ 7 phút") +
      K(2, "Định thức trước", "Ch. V", R`$\det=(m-1)^2(m+2)$ ⇒ chỉ cần xét riêng $m=1$, $m=-2$; các $m$ khác: Cramer/Gauss cho nghiệm duy nhất.`, "≈ 3 phút") +
      H("b)") +
      K(1, "Khử Gauss", "Ch. II §3.5–3.6", R`… $(1+2m-m^2)x_3=m(m+2)$; xét $m=-2$ (vô số $(-t,t,0)$) và $m=1\pm\sqrt2$ (vô nghiệm).`, "≈ 9 phút") +
      K(2, "Định thức trước", "Ch. V", R`$\det=(m+2)(m^2-2m-1)$ ⇒ giá trị đặc biệt $m=-2$, $m=1\pm\sqrt2$ có ngay từ đầu.`, "≈ 3 phút") +
      H("c)") +
      K(1, "Khử Gauss", "Ch. II §3.5–3.6", R`$D_2-mD_1$: $m(1-m^2)x_3=1-m^2$ ⇒ $m\notin\{0,\pm1\}$: $(m,1,\frac1m)$; $m=0$ vô nghiệm; $m=1$: $(1,t,t)$; $m=-1$: $(-1,-t,t)$.`, "≈ 8 phút") +
      K(2, "Định thức trước", "Ch. V", R`$\det=m(m-1)(m+1)(m^2+1)$; trên $\mathbb R$, $m^2+1\gt0$ ⇒ xét riêng $m=0,\pm1$.`, "≈ 3 phút") +
      BEST(R`Hệ <b>vuông</b> có tham số: tính <b>định thức trước</b> (Cách 2) để biết ngay các giá trị cần xét riêng, rồi Gauss (hoặc mẹo cộng như a) cho trường hợp tổng quát và thay số cho từng giá trị đặc biệt. Tránh chia cho biểu thức chứa $m$ khi chưa xét nó bằng 0.`) +
      MEO(R`Kiểm nghiệm tổng quát bằng một giá trị dễ: a) $m=0$: $\left(-\frac12,\frac12,\frac12\right)$ thỏa cả ba ✔; b) $m=0$: $(1,1,0)$ ✔.`, R`Hệ số đối xứng (a) ⇒ cộng ba phương trình.`, R`Bẫy b): $m=1\pm\sqrt2$ là nghiệm của $m^2-2m-1=0$, đừng bỏ sót vì “xấu”.`),

    e31: K(1, "Hệ 4 ẩn, mẹo cặp đối xứng $x=\\pm1$", "Ch. II §3.5", R`$P(1)\pm P(-1)$ ⇒ $a+c=2$, $b+d=2$; thế vào hai phương trình còn lại ⇒ $c+2d=-1$, $c+3d=1$ ⇒ $d=2$, $c=-5$, $a=7$, $b=0$.`, "≈ 6 phút") +
      K(2, "Đa thức Lagrange", "Ch. V §4.2", R`$P=\sum y_i\prod_{j\neq i}\frac{X-x_j}{x_i-x_j}$ — vừa chứng minh <b>tồn tại</b>, vừa tính được (số hạng $y_0=0$ bỏ đi).`, "≈ 7 phút") +
      K(3, "Sai phân chia (Newton)", "ngoài giáo trình", R`Sai phân bậc 1: $2,-1,13$; bậc 2: $-1,7$; bậc 3: $2$ ⇒ $P=2(X+1)-(X+1)(X-1)+2(X+1)(X-1)(X-2)=2X^3-5X^2+7$.`, "≈ 5 phút") +
      BEST(R`Phần chứng minh: <b>duy nhất</b> bằng “đa thức bậc $\le n$ có $n+1$ nghiệm thì bằng 0”, <b>tồn tại</b> bằng Lagrange (hoặc ma trận Vandermonde khả nghịch, $\det=\prod(x_j-x_i)\neq0$ — Ch. V). Phần tính: Cách 1 với mẹo cặp $\pm1$.`) +
      MEO(R`Thử lại $P(-1)=-2-5+7=0$, $P(3)=54-45+7=16$ ✔.`, R`Hệ số cao nhất = sai phân bậc cao nhất (ở đây 2) — kiểm nhanh.`),

    e32: H("a)") +
      K(1, "Lập hệ rồi khử", "Ch. II §3.5", R`$c_1+c_2=3$, $2c_1+3c_2=7$ ⇒ $c_2=1$, $c_1=2$.`, "≈ 2 phút") +
      K(2, "Cramer", "Ch. V", R`$\det=1$ ⇒ $c_1=\begin{vmatrix}3&1\\7&3\end{vmatrix}=2$, $c_2=\begin{vmatrix}1&3\\2&7\end{vmatrix}=1$.`, "≈ 2 phút") +
      H("b)") +
      K(1, "Lập hệ rồi khử", "Ch. II §3.5", R`$D_3-D_1$: $3c_3=3$ ⇒ $c_3=1$; $D_2+D_1$: $2c_2+3c_3=11$ ⇒ $c_2=4$; $c_1=3$.`, "≈ 3 phút") +
      K(2, "Cramer (ma trận Vandermonde của $-1,1,2$)", "Ch. V", R`$\det=(1+1)(2+1)(2-1)=6$; các định thức $18,24,6$ ⇒ $(3,4,1)$.`, "≈ 5 phút") +
      BEST(R`Cách 1 — nhận ra phép khử “đẹp” ($D_3-D_1$ khử cả $c_1$ lẫn $c_2$).`) +
      MEO(R`$f^{(k)}(0)=\sum c_i\lambda_i^k$ ⇒ ma trận hệ số luôn là Vandermonde của các số mũ $\lambda_i$ — khả nghịch khi các $\lambda_i$ khác nhau.`, R`Thử lại: $f''(0)=3+4+4=11$ ✔.`),

    e33: H("a)") +
      K(1, "Điều kiện tại 0 cho ngay $d$, $c$", "Ch. II §3.5", R`$d=2$, $c=3$; $a+b=3$, $3a+2b=7$ ⇒ $a=1$, $b=2$.`, "≈ 3 phút") +
      K(2, "Cramer cho hệ $2\\times2$ còn lại", "Ch. V", R`$\det\begin{pmatrix}1&1\\3&2\end{pmatrix}=-1$; $a=\frac{3\cdot2-7\cdot1}{-1}=1$, $b=\frac{1\cdot7-3\cdot3}{-1}=2$.`, "≈ 2 phút") +
      H("b)") +
      K(1, "Hệ 4 ẩn", "Ch. II §3.5", R`Khử ⇒ $4a+b=8$, $9a+2b=18$ ⇒ $a=2$, $b=0$, $c=-2$, $d=3$.`, "≈ 6 phút") +
      K(2, R`Khai triển theo $t=x-1$ (Taylor)`, "ngoài giáo trình (giải tích)", R`$p=3+4t+\alpha t^2+\beta t^3$ (đã dùng $p(1)$, $p'(1)$). $p(2)$: $\alpha+\beta=8$; $p'(2)$: $2\alpha+3\beta=18$ ⇒ $\beta=2$, $\alpha=6$ ⇒ $p=2x^3-2x+3$.`, "≈ 3 phút") +
      BEST(R`Điều kiện tại $x=0$ ⇒ Cách 1 (hai hệ số có ngay). Điều kiện tại $x_0\neq0$ ⇒ đổi biến $t=x-x_0$ (Cách 2): hệ còn 2 ẩn thay vì 4.`) +
      MEO(R`$p(0)=d$, $p'(0)=c$ — luôn có sẵn.`, R`Kiểm b): $p(2)=16-4+3=15$, $p'(2)=24-2=22$ ✔.`),

    e34: K(1, R`Gauss–Jordan $(A\mid I_2)$`, "Ch. II §3.7", R`$\begin{pmatrix}2&1\\5&3\end{pmatrix}^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$; $\begin{pmatrix}2&1\\4&1\end{pmatrix}^{-1}=\begin{pmatrix}-\frac12&\frac12\\2&-1\end{pmatrix}$.`, "≈ 4 phút") +
      K(2, "Công thức cấp 2", "Ch. II Bài 18 · Ch. V", R`$\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$: $\det=1$ và $\det=-2$ ⇒ cùng kết quả trong 30 giây.`, "≈ 1 phút") +
      K(3, "Giải hệ 4 ẩn $AX=I_2$ (đúng yêu cầu đề, ra công thức tổng quát)", "Ch. II §3", R`Cột 1: $ax+bz=1$, $cx+dz=0$; cột 2: $ay+bt=0$, $cy+dt=1$ ⇒ $(ad-bc)x=d$, $(ad-bc)z=-c$, $(ad-bc)y=-b$, $(ad-bc)t=a$.`, "≈ 5 phút") +
      BEST(R`Đề bắt “giải hệ $AX=I_2$” ⇒ trình bày Cách 1 (hai hệ cùng lúc) hoặc Cách 3; dùng Cách 2 để kiểm trong 10 giây. Khi đề không bắt, ma trận cấp 2 luôn dùng công thức.`) +
      MEO(R`“Đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia định thức”.`, R`$\det=\pm1$ ⇒ nghịch đảo có phần tử nguyên.`),

    e35: H("Ma trận 1") +
      K(1, "Gauss–Jordan thấy dòng 0", "Ch. II §3.7", R`$D_3+D_1+D_2$ ⇒ nửa trái $(0,0,0)$ ⇒ không khả nghịch.`, "≈ 1 phút") +
      K(2, "Nhìn tổng các dòng / định thức", "Ch. V", R`Tổng ba dòng $=0$ ⇒ $\det=0$ ⇒ không khả nghịch. (Đề in như ma trận này khả nghịch — thực ra không.)`, "≈ 30 giây") +
      H("Ma trận 2") +
      K(1, "Gauss–Jordan (đổi $D_1\\leftrightarrow D_2$ để có trụ 1)", "Ch. II §3.7", R`… ⇒ $\frac19\begin{pmatrix}-1&10&1\\1&-1&-1\\8&-26&1\end{pmatrix}$.`, "≈ 7 phút") +
      K(2, "Phụ hợp", "Ch. V §4", R`$\det=-9$, $\widetilde A=\begin{pmatrix}1&-10&-1\\-1&1&1\\-8&26&-1\end{pmatrix}$ ⇒ $A^{-1}=-\frac19\widetilde A$ — cùng kết quả.`, "≈ 6 phút") +
      H("Ma trận 3 (cấp 4)") +
      K(1, "Gauss–Jordan", "Ch. II §3.7", R`Khử xuống được các trụ 2; chia 2, khử lên ⇒ $\frac12\begin{pmatrix}1&0&0&-1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$.`, "≈ 9 phút") +
      K(2, "Giải $Ax=y$ bằng cộng/trừ cặp phương trình", "Ch. II §3", R`(1)+(2): $2x_2=y_1+y_2$; (2)+(3): $2x_3=y_2+y_3$; (3)+(4): $2x_4=y_3+y_4$; (1)−(4): $2x_1=y_1-y_4$ ⇒ đọc thẳng các dòng của $A^{-1}$.`, "≈ 3 phút") +
      BEST(R`Luôn <b>kiểm khả nghịch trước</b> (tổng dòng, dòng tỉ lệ, định thức) — 10 giây cứu 5 phút ở ma trận 1. Ma trận 2: Gauss–Jordan hay phụ hợp ngang nhau. Ma trận 3: Cách 2 nhanh gấp ba.`) +
      MEO(R`Hệ số $\pm1$ ⇒ thử cộng/trừ các phương trình từng cặp.`, R`Kiểm ma trận 2: dòng 1 của $A$ $(3,4,1)$ × cột 1 của $A^{-1}$ $\frac19(-1,1,8)$ $=\frac19(-3+4+8)=1$ ✔.`),

    e36: K(1, "Tách khối, khử Gauss khối $3\\times3$", "Ch. II §2.9, §3.7", R`$A(x)=\begin{pmatrix}1&0\\0&M\end{pmatrix}$; trong $M$ rút nhân tử $1-x$ ⇒ $x=1$ không khả nghịch; khối còn lại có $x^2-(1+x)^2=-(2x+1)$ ⇒ cần $x\neq-\frac12$.`, "≈ 8 phút") +
      K(2, "Định thức + phụ hợp", "Ch. V §4", R`$\det M=2x^3-3x^2+1=(x-1)^2(2x+1)$; $\widetilde M=(x-1)\begin{pmatrix}x&-(x+1)&x\\x&x&-(x+1)\\-(x+1)&x&x\end{pmatrix}$ ⇒ $M^{-1}=\frac{1}{(x-1)(2x+1)}\begin{pmatrix}x&-(x+1)&x\\x&x&-(x+1)\\-(x+1)&x&x\end{pmatrix}$.`, "≈ 8 phút") +
      K(3, "Ma trận tuần hoàn: đoán nghịch đảo cùng dạng", "ngoài giáo trình", R`Các dòng của $M$ là dịch vòng của nhau ⇒ $M^{-1}$ cũng vậy: chỉ cần dòng đầu $(p,q,r)$ từ $(p,q,r)M=(1,0,0)$ — 3 ẩn thay vì 9.`, "≈ 5 phút") +
      BEST(R`Điều kiện khả nghịch: Cách 2 (định thức) 2 phút. Tìm nghịch đảo có tham số: phụ hợp (Cách 2) không phải chia cho biểu thức chứa $x$ giữa chừng — an toàn hơn Gauss–Jordan. Luôn tách khối trước (dòng/cột 1 của $I$).`) +
      MEO(R`Kiểm $x=0$: $M$ là ma trận hoán vị, $M^{-1}={}^tM=\begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix}$ — khớp công thức ($k=-1$) ✔.`, R`Bẫy: quên $x=-\frac12$ vì chỉ thấy nhân tử $x-1$.`),

    lt3: K(1, "Biến đổi dòng trên $(A\\mid I_3)$, biến đổi cột ghi lên $I_4$", "Ch. II §2.7, Định lý 2.10", R`Dòng: $D_2-D_1$, $D_3-2D_1$, $D_3-D_2$, $-D_2$ ⇒ $P=\begin{pmatrix}1&0&0\\1&-1&0\\-1&-1&1\end{pmatrix}$. Cột: $C_3-2C_1$, $C_4-2C_1$, $C_3+C_2$, $C_4-4C_2$ ⇒ $Q=\begin{pmatrix}1&0&-2&-2\\0&1&1&-4\\0&0&1&0\\0&0&0&1\end{pmatrix}$.`, "≈ 9 phút") +
      K(2, "Cột cuối của $Q$ = cơ sở của Ker $A$", "Ch. III–IV (Ker, định lý số chiều)", R`$(-2,1,1,0)$, $(-2,-4,0,1)$ là nghiệm của $Ax=0$ ⇒ đặt làm cột 3, 4 của $Q$ (cột 1, 2 là $e_1,e_2$) ⇒ $AQ$ có hai cột cuối bằng 0; $P$ lấy từ Gauss–Jordan như Cách 1.`, "≈ 5 phút") +
      BEST(R`Cách 1 — đúng “hướng dẫn của Định lý 2.10” mà đề yêu cầu. Cách 2 để kiểm $Q$: nhân $A$ với cột 3, 4 phải ra 0. Đáp án <b>không duy nhất</b>.`) +
      MEO(R`Làm trên $(A\mid I_3)$ thì nửa phải tự động là $P$ — không cần nhân các ma trận sơ cấp.`, R`Biến đổi cột ghi lên $I_4$ <b>theo đúng thứ tự</b>.`, R`Kiểm cuối: $PAQ=\begin{pmatrix}I_2&0\\0&0\end{pmatrix}$, $2=\operatorname{rank}A$.`),

    x1: K(1, "Gauss–Jordan (đề yêu cầu)", "Ch. II §3.7", R`$D_2-2D_1$, $D_3-D_1$, $D_3+2D_2$, $-D_3$, $D_2+3D_3$, $D_1-3D_3$, $D_1-2D_2$ ⇒ $\begin{pmatrix}-40&16&9\\13&-5&-3\\5&-2&-1\end{pmatrix}$.`, "≈ 6 phút") +
      K(2, "Phụ hợp (để kiểm)", "Ch. V §4", R`$\det A=-1$, $\widetilde A=\begin{pmatrix}40&-16&-9\\-13&5&3\\-5&2&1\end{pmatrix}$ ⇒ $A^{-1}=-\widetilde A$ ✔.`, "≈ 6 phút") +
      BEST(R`Đề ghi Gauss–Jordan ⇒ Cách 1. Kiểm bằng nhân một dòng × một cột (20 giây) thay vì làm lại bằng phụ hợp.`) +
      MEO(R`$\det A=-1$ ⇒ $A^{-1}$ phải có phần tử nguyên; ra phân số là sai ở đâu đó.`, R`Thử: $(1,2,3)\cdot(-40,13,5)=1$ ✔.`),

    x2: K(1, "Khử Gauss", "Ch. II §2.9", R`$D_2-D_1=(0,1,2,3)$, $D_3-2D_1=(0,1,2,m-2)$, $D_3-D_2=(0,0,0,m-5)$ ⇒ $m=5$: hạng 2; $m\neq5$: hạng 3.`, "≈ 3 phút") +
      K(2, "Nhìn quan hệ dòng", "Ch. III", R`$D_1+D_2=(2,3,4,5)$ ⇒ $D_3-D_1-D_2=(0,0,0,m-5)$ — ra đáp số trong 30 giây.`, "≈ 1 phút") +
      K(3, "Định thức con cấp 3", "Ch. V", R`Cột 1, 2, 4: $\begin{vmatrix}1&1&1\\1&2&4\\2&3&m\end{vmatrix}=m-5$ ⇒ $m\neq5$: hạng 3; $m=5$: $D_3=D_1+D_2$ ⇒ hạng 2.`, "≈ 2 phút") +
      BEST(R`Trình bày Cách 1 (3 phép); Cách 2 để nhìn ra đáp số trước.`) +
      MEO(R`Hạng $\ge2$ với mọi $m$ ($D_1$, $D_2$ không tỉ lệ) — chỉ còn hỏi 2 hay 3.`, R`Tham số nằm ở cột cuối ⇒ khử bình thường, không cần đổi cột.`),

    x3: K(1, "Khử Gauss", "Ch. II §3.5–3.6", R`$D_2-2D_1$, $D_3-D_1$, $D_3-(m-1)D_2$ ⇒ $-(m+3)(m-2)z=-(m-2)$ ⇒ $m\neq2,-3$: $\left(1,\frac1{m+3},\frac1{m+3}\right)$; $m=2$: $(5t,1-4t,t)$; $m=-3$: vô nghiệm.`, "≈ 7 phút") +
      K(2, "Định thức + Cramer", "Ch. V", R`$\det=-(m-2)(m+3)$; $\det A_x=-(m-2)(m+3)$, $\det A_y=\det A_z=2-m$ ⇒ $x=1$, $y=z=\frac1{m+3}$; rồi thay $m=2$, $m=-3$ vào Gauss.`, "≈ 7 phút") +
      BEST(R`Định thức trước (1 phút) để biết hai giá trị đặc biệt, rồi Gauss (Cách 1) — trình bày gọn, không chia nhầm.`) +
      MEO(R`Kiểm $m=0$: $\left(1,\frac13,\frac13\right)$: $1+\frac13-\frac13=1$, $2+1+0=3$, $1+0+1=2$ ✔.`, R`Bẫy: $m=2$ cho $0=0$ (vô số), $m=-3$ cho $0=5$ (vô nghiệm) — hai giá trị cùng làm $\det=0$ nhưng kết luận khác nhau.`),

    x4: K(1, R`$X=BA^{-1}$ (nhân phải)`, "Ch. II §2.4", R`$A^{-1}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$ ⇒ $X=BA^{-1}=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$.`, "≈ 2 phút") +
      K(2, "Chuyển vị về dạng $AX=C$", "Ch. II §2.5", R`$\,{}^tA\,{}^tX={}^tB$ ⇒ khử Gauss trên $({}^tA\mid{}^tB)$ ⇒ $\,{}^tX=\begin{pmatrix}-5&-7\\2&3\end{pmatrix}$.`, "≈ 4 phút") +
      K(3, "Đặt 4 ẩn, tách theo dòng của $X$", "Ch. II §2.3", R`Dòng 1 $(p,q)$: $p+3q=1$, $2p+5q=0$ ⇒ $(-5,2)$; dòng 2 $(r,s)$: $r+3s=2$, $2r+5s=1$ ⇒ $(-7,3)$.`, "≈ 4 phút") +
      BEST(R`Cách 1 cho cấp 2. Cấp lớn và không muốn tính $A^{-1}$ ⇒ Cách 2.`) +
      MEO(R`Bẫy: $A^{-1}B=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$ là nghiệm của $AX=B$ (Dạng 13), không phải của $XA=B$.`, R`Thử $XA$: dòng 1 $(-5,2)$ × cột 1 $(1,3)$ $=1$ ✔.`),

    x5: K(1, R`$A=2I+N$, $N^3=O$, nhị thức Newton`, R`Ch. II §2.3, §2.6`, R`$2I$ giao hoán với $N$ ⇒ $A^n=2^nI+n2^{n-1}N+\binom n22^{n-2}N^2$ ⇒ $\begin{pmatrix}2^n&n2^{n-1}&\frac{n(n-1)}22^{n-2}\\0&2^n&n2^{n-1}\\0&0&2^n\end{pmatrix}$.`, "≈ 4 phút") +
      K(2, "Tính $A^2,A^3$, đoán, quy nạp", R`Ch. II §2.6 · quy nạp`, R`$A^2=\begin{pmatrix}4&4&1\\0&4&4\\0&0&4\end{pmatrix}$, $A^3=\begin{pmatrix}8&12&6\\0&8&12\\0&0&8\end{pmatrix}$ — đoán góc phải trên khó; quy nạp phải kiểm $\binom n2 2^{n-2}\cdot2+n2^{n-1}=\binom{n+1}22^{n-1}$.`, "≈ 10 phút") +
      BEST(R`Cách 1 — nhanh, chắc. Cách 2 chỉ để kiểm với $n=2,3$. (Bài này không có cách 3 thật sự khác: viết $A=2(I+\frac12N)$ vẫn là Cách 1.)`) +
      MEO(R`Kiểm $n=1$: $\binom12=0$ ⇒ ra $A$ ✔; $n=2$: góc trên phải $1$ ✔.`, R`Bẫy: quên hệ số $\binom n2$ ở $N^2$, hoặc dùng Newton khi hai ma trận không giao hoán.`),

    x6: K(1, "Dùng tính chất chuyển vị", "Ch. II §2.5", R`a) $\,{}^t(A+{}^tA)={}^tA+A$. b) $\,{}^t(A\,{}^tA)={}^t({}^tA)\,{}^tA=A\,{}^tA$. c) $\,{}^t(A^{-1})=({}^tA)^{-1}=A^{-1}$.`, "≈ 3 phút") +
      K(2, "Theo phần tử $(i,j)$", "Ch. II §2.3, §2.5", R`a) $a_{ij}+a_{ji}$ đối xứng theo $i,j$. b) $(A\,{}^tA)_{ij}=\sum_ka_{ik}a_{jk}$ đổi $i\leftrightarrow j$ không đổi. c) $\,{}^t(A^{-1})\,{}^tA={}^t(AA^{-1})=I$ ⇒ $\,{}^t(A^{-1})=({}^tA)^{-1}$.`, "≈ 5 phút") +
      BEST(R`Cách 1 — mỗi ý một dòng. Ý c) nên chứng minh luôn $\,{}^t(A^{-1})=({}^tA)^{-1}$ (Cách 2) nếu giáo trình chưa nêu.`) +
      MEO(R`Đối xứng ⇔ $\,{}^tM=M$: chỉ cần chuyển vị biểu thức rồi rút gọn.`, R`Bẫy: $\,{}^t(A\,{}^tA)={}^tA\,A$ — sai thứ tự (đúng là $A\,{}^tA$).`),

    x7: K(1, "Tính vế trái, so sánh từng vị trí", "Ch. II §1.1, §2.1–2.2", R`Vế trái $=\begin{pmatrix}2x-1&2-z\\-t&2y-3\end{pmatrix}$ ⇒ $x=3$, $z=-2$, $t=2$, $y=2$.`, "≈ 2 phút") +
      K(2, "Chuyển vế trước", "Ch. II §2.2", R`$2\begin{pmatrix}x&1\\0&y\end{pmatrix}=\begin{pmatrix}5&4\\-2&1\end{pmatrix}+\begin{pmatrix}1&z\\t&3\end{pmatrix}=\begin{pmatrix}6&4+z\\t-2&4\end{pmatrix}$ ⇒ $x=3$, $y=2$, $2=4+z$, $0=t-2$.`, "≈ 2 phút") +
      BEST(R`Cách 1 — mỗi vị trí là một phương trình một ẩn.`) +
      MEO(R`Bẫy: quên nhân 2 vào hằng số $1$ ở vị trí $(1,2)$.`, R`Thử lại: $2\cdot3-1=5$, $2-(-2)=4$, $-2$, $4-3=1$ ✔.`)
  };
})();
