/* =========================================================
   CHƯƠNG 5 — LỜI GIẢI CHI TIẾT BÀI TỰ LUẬN
   idea = hướng suy nghĩ; sol = lời giải từng bước (giải thích vì sao); kb = mục giáo trình; x = kiến thức ngoài giáo trình
   Mọi đáp số đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[5];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;
  const A = (t) => `<div class="ans-line">${t}</div>`;
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;
  const W = (t) => `<div class="callout" style="border-color:#f87171">⚠️ ${t}</div>`;
  const XM = R`<b>Ma trận (Chương II):</b> $(AB)_{ij}=\sum_ka_{ik}b_{kj}$; $\,{}^t(AB)={}^tB\,{}^tA$; ma trận khả nghịch $A$ có $A^{-1}$ với $AA^{-1}=A^{-1}A=I$; nhân trái/phải hai vế một đẳng thức ma trận với cùng một ma trận.`;
  const XP = R`<b>Đa thức (Chương 0, lớp 9–10):</b> phân tích thành nhân tử; $x^2+1>0$, $x^2+2>0$ với mọi $x$ thực; vành đa thức không có ước của 0: $PQ=0\Rightarrow P=0$ hoặc $Q=0$.`;
  const XT = R`<b>Lượng giác (lớp 10):</b> $\sin^2x+\cos^2x=1$.`;
  const XN = R`<b>Số học (lớp 6):</b> $\overline{abcde}=a\cdot10^4+b\cdot10^3+c\cdot10^2+d\cdot10+e$; tổng các số chia hết cho 17 thì chia hết cho 17.`;
  const XS = R`<b>Cấp số cộng (lớp 11):</b> dãy có hiệu hai số hạng liên tiếp không đổi $d$ là cấp số cộng, $u_n=u_1+(n-1)d$.`;
  const XV = R`<b>Vector hình học (Chương I):</b> $\vec u\times\vec v$ có độ dài bằng diện tích hình bình hành; $|(\vec u,\vec v,\vec w)|$ là thể tích hình hộp; thể tích tứ diện $=\frac16$ thể tích hình hộp; $(\vec u,\vec v,\vec w)>0$ ⇔ bộ ba thuận.`;
  const XD = R`<b>Đạo hàm (lớp 11–12):</b> $(x^n)'=nx^{n-1}$, $(e^{kx})'=ke^{kx}$; $(\sin x)'=\cos x$; $|\sin x|$ không có đạo hàm tại $x=0$.`;
  const XC = R`<b>Tổ hợp (lớp 11):</b> $n!$ hoán vị; $\binom n2=\frac{n(n-1)}2$ cặp.`;

  const E = {
    e1: { kb: ["1.5", "3.2"],
      idea: R`Cấp 3 dùng Sarrus (6 hạng tử). Cấp 4 không có Sarrus: tìm dòng/cột nhiều số 0 nhất — dòng 2 là $(3,0,0,1)$ — rồi khai triển, mỗi định thức con cấp 3 lại tính bằng Sarrus.`,
      sol: H(R`a) Định thức cấp 3`) + S(R`Theo ví dụ 1.5a (quy tắc Sarrus): 3 đường chéo xuôi: $(-1)\cdot1\cdot3+1\cdot0\cdot0+(-1)\cdot2\cdot1=-3+0-2=-5$.`, R`3 đường chéo ngược: $(-1)\cdot1\cdot0+(-1)\cdot0\cdot1+1\cdot2\cdot3=0+0+6=6$.`, R`$\det=-5-6=-11$.`) +
        H(R`b) Định thức cấp 4`) + S(R`Khai triển theo dòng 2 (mục 3.2); chỉ $a_{21}=3$ và $a_{24}=1$ khác 0: $\det=(-1)^{2+1}\cdot3\cdot\det A_{21}+(-1)^{2+4}\cdot1\cdot\det A_{24}$.`, R`$\det A_{21}=\begin{vmatrix}1&-1&2\\1&2&0\\1&1&2\end{vmatrix}=(4+0+2)-(4+0-2)=4$.`, R`$\det A_{24}=\begin{vmatrix}2&1&-1\\2&1&2\\3&1&1\end{vmatrix}=(2+6-2)-(-3+4+2)=3$.`, R`$\det=-3\cdot4+3=-9$. (Kiểm tra bằng khử Gauss trong Phòng thí nghiệm cũng ra $-9$.)`) +
        A(R`$-11$ và $-9$.`) },
    e2: { kb: ["2.2"],
      idea: R`Viết mỗi cột của $B$ theo các cột của $A$ rồi dùng 3 quy tắc: (D2) đưa hệ số ra ngoài, (D3) đổi chỗ đổi dấu, cộng bội cột khác không đổi định thức (Hệ quả 3).`,
      sol: H(R`a) $B=(2a_1\ a_2\ a_4\ a_3)$`) + S(R`Đổi chỗ cột 3, 4 của $B$ (một chuyển vị) ⇒ $\det B=-\det(2a_1,a_2,a_3,a_4)$ (D3).`, R`(D2): $\det(2a_1,a_2,a_3,a_4)=2\det A=6$ ⇒ $\det B=-6$.`) +
        H(R`b) $B=(a_1+2a_2\ a_2\ a_3\ a_4)$`) + S(R`(D1)(D2): $\det B=\det(a_1,a_2,a_3,a_4)+2\det(a_2,a_2,a_3,a_4)$.`, R`Định thức thứ hai có hai cột bằng nhau ⇒ $0$ (Hệ quả 2). Vậy $\det B=3$.`) +
        H(R`c) $B=(2a_1-a_2\ \ 2a_2-a_3\ \ a_3\ \ a_4)$`) + S(R`$C_2\to C_2+C_3$ (biến đổi 3, không đổi): cột 2 thành $2a_2$.`, R`$C_1\to C_1+\frac12C_2$: cột 1 thành $2a_1-a_2+a_2=2a_1$.`, R`$\det B=\det(2a_1,2a_2,a_3,a_4)=2\cdot2\cdot3=12$.`) +
        A(R`a) $-6$; b) $3$; c) $12$.`) },
    e3: { kb: ["2.2", "2.3"], x: XM,
      idea: R`Ba công cụ: $\det(\lambda A)=\lambda^n\det A$ (ở đây $n=4$), $\det(AB)=\det A\det B$, $\det(A^{-1})=\frac1{\det A}$.`,
      sol: S(R`$\det(3A)$: mỗi cột của $3A$ gấp 3 lần cột của $A$; (D2) bốn lần ⇒ $3^4\det A=81\cdot2=162$.`,
        R`$\det(AB^2A^{-1})=\det A\cdot\det B\cdot\det B\cdot\det(A^{-1})$ (Mệnh đề 2.3(i)) $=2\cdot3\cdot3\cdot\frac12=9$ (Mệnh đề 2.3(ii)).`,
        R`$\det\big(2(AB)^{-1}\big)=2^4\det\big((AB)^{-1}\big)=16\cdot\dfrac1{\det(AB)}=\dfrac{16}{2\cdot3}=\dfrac83$.`) +
        A(R`$\det3A=162$, $\det AB^2A^{-1}=9$, $\det(2(AB)^{-1})=\frac83$.`) },
    e4: { kb: ["2.3", "4.1"], x: XM,
      idea: R`Phát biểu “cộng” thì nghi ngờ — $\det$ không cộng tính. Các phát biểu còn lại đều quy về: $\det A\neq0\iff A$ khả nghịch (Mệnh đề 4.1) và $\det$ của tích bằng tích các $\det$.`,
      sol: S(R`a) <b>Sai.</b> Phản ví dụ $A=B=I_2$: $\det(A+B)=\det\begin{pmatrix}2&0\\0&2\end{pmatrix}=4$, còn $\det A+\det B=1+1=2$.`,
        R`b) <b>Đúng.</b> $\det A\neq0$ ⇒ $A$ khả nghịch (mục 4.1). Nhân trái hai vế $AB=AC$ với $A^{-1}$: $A^{-1}AB=A^{-1}AC$ ⇒ $B=C$.`,
        R`c) <b>Đúng.</b> Lấy định thức: $\det(A^k)=(\det A)^k$ (Mệnh đề 2.3 dùng $k$ lần), $\det O=0$ ⇒ $(\det A)^k=0$ ⇒ $\det A=0$ (trường không có ước của 0).`,
        R`d) <b>Đúng.</b> $\det A\det B=\det I=1$ ⇒ $\det A\neq0$ ⇒ $A$ khả nghịch. Nhân trái $AB=I$ với $A^{-1}$: $B=A^{-1}$ ⇒ $BA=A^{-1}A=I$. (Ý nghĩa: với ma trận vuông, nghịch đảo một phía đã là nghịch đảo hai phía.)`) +
        A(R`a) Sai; b), c), d) Đúng.`) },
    e5: { kb: ["2.1", "2.2", "2.3"], x: XM,
      idea: R`a) Dùng (D2) cho từng cột. b) Chuyển vị “đi qua” phép trừ: $\,{}^tA-\lambda I={}^t(A-\lambda I)$. c) Viết $P^{-1}AP-\lambda I=P^{-1}(A-\lambda I)P$ rồi dùng $\det$ của tích.`,
      sol: W(R`<b>Lưu ý về đề bài:</b> câu a) trong file bài tập in “$\det(\lambda A)=\lambda n\det A$” — thiếu dấu mũ. Công thức đúng (và được chứng minh dưới đây) là $\det(\lambda A)=\lambda^n\det A$. Ví dụ $A=I_2$, $\lambda=2$: $\det(2I_2)=4=2^2$, còn $\lambda n=4$ chỉ trùng hợp; với $\lambda=3$: $9\neq6$.`) +
        H(R`a) $\det(\lambda A)=\lambda^n\det A$`) + S(R`$\lambda A=(\lambda a_1,\dots,\lambda a_n)$ với $a_j$ là cột $j$ của $A$.`, R`(D2) áp dụng cho cột 1: $\det(\lambda a_1,\lambda a_2,\dots)=\lambda\det(a_1,\lambda a_2,\dots)$; lặp lại cho các cột $2,\dots,n$ ⇒ $\lambda^n\det(a_1,\dots,a_n)$.`) +
        H(R`b) $\det({}^tA-\lambda I)=\det(A-\lambda I)$`) + S(R`$\,{}^t(A-\lambda I)={}^tA-\lambda\,{}^tI={}^tA-\lambda I$ (chuyển vị giữ phép cộng, nhân số và $\,{}^tI=I$).`, R`Theo Mệnh đề 2.1: $\det({}^tA-\lambda I)=\det{}^t(A-\lambda I)=\det(A-\lambda I)$.`) +
        H(R`c) $\det(A-\lambda I)=\det(P^{-1}AP-\lambda I)$`) + S(R`$P^{-1}(A-\lambda I)P=P^{-1}AP-\lambda P^{-1}IP=P^{-1}AP-\lambda I$.`, R`Mệnh đề 2.3: $\det(P^{-1}AP-\lambda I)=\det P^{-1}\cdot\det(A-\lambda I)\cdot\det P=\frac1{\det P}\det(A-\lambda I)\det P=\det(A-\lambda I)$.`, R`Ý nghĩa: đa thức $\det(A-\lambda I)$ (đa thức đặc trưng, học ở học phần sau) không phụ thuộc cơ sở.`) +
        A(R`Ba đẳng thức được chứng minh (với a) đọc là $\lambda^n$).`) },
    e6: { kb: ["2.2"],
      idea: R`Tìm quan hệ tuyến tính giữa các cột. Cột của định thức 1 và 2 lập <b>cấp số cộng</b>; định thức 3 có các cột tỉ lệ. Dùng biến đổi 3 hoặc Hệ quả 2.`,
      sol: H(R`Định thức thứ nhất`) + S(R`$C_2-C_1=(3,3,3)$, $C_3-C_2=(3,3,3)$.`, R`$C_3\to C_3-C_2$, $C_2\to C_2-C_1$ (không đổi định thức) ⇒ hai cột cuối đều bằng $(3,3,3)$ ⇒ $\det=0$ (Hệ quả 2).`) +
        H(R`Định thức thứ hai`) + S(R`(D2): đưa $a$ ra khỏi mỗi cột: $a^3\begin{vmatrix}1&4&7\\2&5&8\\3&6&9\end{vmatrix}$.`, R`Định thức còn lại có $C_3-C_2=C_2-C_1=(3,3,3)$ ⇒ bằng 0 như trên. Vậy bằng $0$ với mọi $a$ (kể cả $a=0$).`) +
        H(R`Định thức thứ ba`) + S(R`$C_2=(a^4,a^5,a^6)=a^3(a,a^2,a^3)=a^3C_1$ — hai cột tỉ lệ ⇒ $\det=0$ (Hệ quả 2(i)).`) +
        A(R`Cả ba định thức bằng 0 với mọi $a$.`) },
    e7: { kb: ["2.2"],
      idea: R`“Phân tích thành tổng”: cột $j$ là $e_j+a_j\mathbf 1$ với $\mathbf 1=(1,\dots,1)$. Dùng (D1)(D2) tách định thức thành tổng các định thức mà mỗi cột chọn $e_j$ hoặc $a_j\mathbf1$; chọn $\mathbf1$ từ hai cột trở lên thì có hai cột tỉ lệ ⇒ 0.`,
      sol: S(R`Đặt $\mathbf1=(1,1,\dots,1)$. Cột $j$ của định thức là $c_j=e_j+a_j\mathbf1$ (số 1 thêm ở vị trí $j$ chính là $e_j$).`,
        R`Khai triển đa tuyến tính (D1)(D2) theo từng cột: $\det(c_1,\dots,c_n)=\sum$ các định thức mà cột $j$ là $e_j$ hoặc $a_j\mathbf1$ ($2^n$ số hạng).`,
        R`Số hạng nào chọn $a_j\mathbf1$ ở <b>hai cột trở lên</b> thì có hai cột tỉ lệ với $\mathbf1$ ⇒ bằng 0 (Hệ quả 2).`,
        R`Không chọn cột nào: $\det(e_1,\dots,e_n)=1$ (D4). Chọn đúng cột $j$: $a_j\det(e_1,\dots,\underset{j}{\mathbf1},\dots,e_n)$; ma trận này là $I$ với cột $j$ thay bởi $\mathbf1$, trừ cột $j$ đi các cột $e_i$ ($i\ne j$) được $e_j$ ⇒ định thức $=1$. Số hạng này bằng $a_j$.`,
        R`Cộng lại: $1+a_1+\cdots+a_n$. <i>Cách 2:</i> cộng mọi cột vào cột 1, đưa $1+\sum a_i$ ra ngoài, trừ dòng 1 cho các dòng ⇒ tam giác đường chéo 1.`) +
        A(R`$1+a_1+a_2+\cdots+a_n$.`) },
    e8: { kb: ["3.1", "1.5"],
      idea: R`Đưa về tam giác bằng biến đổi 3 (không đổi định thức). Định thức 1: dòng 1 “bù” đúng phần âm của các dòng dưới. Định thức 2: các cột kề nhau có $-x$, $x$ — cộng dồn cột từ phải sang trái để triệt tiêu.`,
      sol: H(R`Định thức thứ nhất (cấp $n$)`) + S(R`Dòng $i\ge2$: phần tử cột $j\lt i$ là $-j$, cột $i$ là 0, cột $j>i$ là $j$. Dòng 1: $(1,2,\dots,n)$.`, R`$D_i\to D_i+D_1$ với mọi $i\ge2$: cột $j\lt i$ thành $0$, cột $i$ thành $i$, cột $j>i$ thành $2j$ ⇒ tam giác trên đường chéo $1,2,\dots,n$.`, R`$\det=1\cdot2\cdots n=n!$ (ví dụ 1.5b).`) +
        H(R`Định thức thứ hai (cấp $n+1$, cột $C_1,\dots,C_{n+1}$)`) + S(R`Lần lượt $C_n\to C_n+C_{n+1}$, $C_{n-1}\to C_{n-1}+C_n$ (cột $C_n$ đã mới), …, $C_1\to C_1+C_2$: cột $j$ mới $=C_j+C_{j+1}+\cdots+C_{n+1}$ (biến đổi 3, không đổi định thức).`, R`Dòng $i\ge2$ chỉ có $-x$ ở cột $i-1$ và $x$ ở cột $i$: với cột mới $j\le i-1$ tổng chứa cả hai ⇒ $0$; cột $j=i$ chỉ chứa $x$ ⇒ $x$; cột $j>i$ ⇒ $0$.`, R`Dòng 1: ô $(1,1)$ thành $a_0+a_1+\cdots+a_n$. Ma trận mới tam giác trên với đường chéo $a_0+\cdots+a_n,\ x,\ \dots,\ x$ ($n$ số $x$).`, R`$\det=x^n(a_0+a_1+\cdots+a_n)$.`) +
        A(R`$n!$ và $x^n(a_0+a_1+\cdots+a_n)$.`) },
    e9: { kb: ["2.2"], x: XN,
      idea: R`Mỗi dòng đọc liền là một số có 5 chữ số chia hết cho 17. Phép “ghép chữ số thành số” chính là cộng $10^4C_1+10^3C_2+10^2C_3+10C_4$ vào $C_5$ — một biến đổi 3, không làm đổi định thức.`,
      sol: W(R`<b>Lưu ý về đề bài:</b> HD in $20604=2.10^5+0.10^4+6.10^3+0.10^2+4$ — số mũ lệch một bậc. Đúng là $20604=2\cdot10^4+0\cdot10^3+6\cdot10^2+0\cdot10+4$.`) +
        S(R`Các dòng đọc liền: $20604=17\cdot1212$, $53227=17\cdot3131$, $25755=17\cdot1515$, $20927=17\cdot1231$, $78421=17\cdot4613$.`,
          R`Thay $C_5$ bởi $10^4C_1+10^3C_2+10^2C_3+10C_4+C_5$: đây là cộng vào $C_5$ bội của các cột khác ⇒ định thức không đổi (Hệ quả 3.3). Cột 5 mới là $(20604,53227,25755,20927,78421)={}^t(17\cdot1212,\dots,17\cdot4613)$.`,
          R`(D2): đưa 17 ra khỏi cột 5: $\det=17\cdot D'$, trong đó $D'$ là định thức có mọi phần tử nguyên ⇒ $D'\in\mathbb Z$ (theo định nghĩa 1.4, định thức là tổng các tích số nguyên).`,
          R`Vậy định thức chia hết cho 17. (Kiểm tra bằng SymPy: $\det=-952=17\cdot(-56)$.)`) +
        A(R`Định thức $=-952$ chia hết cho 17.`) },
    e10: { kb: ["2.1", "2.3"], x: XM + "<br>" + XP,
      idea: R`$A\,{}^tA$ gồm các tích vô hướng giữa các dòng của $A$. Các dòng đôi một trực giao và có cùng độ dài bình phương $s=a^2+b^2+c^2+d^2$ ⇒ $A\,{}^tA=sI$. Lấy định thức hai vế được $(\det A)^2=s^4$; xác định dấu bằng một điểm đặc biệt.`,
      sol: S(R`Phần tử $(i,j)$ của $A\,{}^tA$ là (dòng $i$ của $A$)·(dòng $j$ của $A$). Dòng 1·dòng 1 $=a^2+b^2+c^2+d^2=s$; tương tự mỗi dòng tự nhân cho $s$.`,
        R`Dòng 1·dòng 2 $=a(-b)+ba+c(-d)+dc=0$; dòng 1·dòng 3 $=-ac+bd+ca-db=0$; dòng 1·dòng 4 $=-ad-bc+cb+da=0$; dòng 2·dòng 3 $=bc+ad-ad-bc=0$; dòng 2·dòng 4 $=bd-ac+ac-bd=0$; dòng 3·dòng 4 $=cd-cd+ab-ab=0$.`,
        R`Vậy $A\,{}^tA=sI_4$. Lấy định thức: $\det A\cdot\det{}^tA=(\det A)^2$ (mục 2.1, 2.3) và $\det(sI_4)=s^4$ ⇒ $(\det A)^2=s^4$.`,
        R`$\det A$ là một đa thức $P(a,b,c,d)$; $(P-s^2)(P+s^2)=0$ trong vành đa thức (không có ước của 0) ⇒ $P=s^2$ hoặc $P=-s^2$. Tại $a=1$, $b=c=d=0$: $A=I_4$, $P=1=s^2$ ⇒ $P=s^2$.`) +
        A(R`$A\,{}^tA=(a^2+b^2+c^2+d^2)I_4$, $\det A=(a^2+b^2+c^2+d^2)^2$.`) },
    e11: { kb: ["3.2", "3.3", "1.3", "1.4"],
      idea: R`Quy nạp theo cấp $k$ của $A$, khai triển theo dòng 1 của $M$: dòng 1 chỉ có phần tử khác 0 trong khối $A$, và mỗi định thức con lại có cùng dạng khối tam giác với khối trên nhỏ hơn. Phản ví dụ: ma trận hoán vị “đổi chỗ hai khối”.`,
      sol: H(R`Chứng minh $\det M=\det A\det D$ ($A$ cấp $k$, $D$ cấp $m$)`) + S(R`<b>$k=1$:</b> $A=(a_{11})$, dòng 1 của $M$ là $(a_{11},0,\dots,0)$. Khai triển theo dòng 1 (mục 3.2): $\det M=a_{11}\det D=\det A\det D$.`,
          R`<b>Giả sử đúng với cấp $k-1$.</b> Dòng 1 của $M$ là $(a_{11},\dots,a_{1k},0,\dots,0)$. Khai triển theo dòng 1: $\det M=\sum_{j=1}^k(-1)^{1+j}a_{1j}\det M_{1j}$ (các cột $j>k$ có phần tử 0).`,
          R`Với $j\le k$, bỏ dòng 1 và cột $j$ của $M$ được $M_{1j}=\begin{pmatrix}A_{1j}&O\\C'&D\end{pmatrix}$ ($A_{1j}$ cấp $k-1$, $C'$ là $C$ bỏ cột $j$) — cùng dạng khối tam giác ⇒ theo giả thiết quy nạp $\det M_{1j}=\det A_{1j}\det D$.`,
          R`$\det M=\det D\sum_{j=1}^k(-1)^{1+j}a_{1j}\det A_{1j}=\det D\cdot\det A$ (khai triển $\det A$ theo dòng 1).`) +
        H(R`Phản ví dụ cho công thức “$\det A\det D-\det B\det C$”`) + S(R`$A=D=O_2$, $B=C=I_2$: $M=\begin{pmatrix}0&0&1&0\\0&0&0&1\\1&0&0&0\\0&1&0&0\end{pmatrix}$.`,
          R`Chỉ có một hạng tử khác 0 trong định nghĩa 1.4: $\sigma=3\,4\,1\,2$ (cột 1 có số 1 ở dòng 3, …). Nghịch thế $(3,1),(3,2),(4,1),(4,2)$ ⇒ 4, chẵn ⇒ $\det M=+1$.`,
          R`$\det A\det D-\det B\det C=0-1=-1\neq1$.`) +
        A(R`$\det M=\det A\det D$; ví dụ $M=\begin{pmatrix}O&I_2\\I_2&O\end{pmatrix}$ có $\det M=1\neq-1$.`) },
    e12: { kb: ["4.1", "1.5"],
      idea: R`Dùng dạng tường minh $A^{-1}=\frac1{\det A}\operatorname{adj}A$. Chỉ cần chứng minh mọi phần tử dưới đường chéo của $\operatorname{adj}A$ bằng 0, tức các phần phụ $\tilde a_{ji}$ với $j\lt i$ bằng 0 — vì ma trận con $A_{ji}$ là tam giác có một số 0 trên đường chéo.`,
      sol: S(R`$A$ tam giác trên khả nghịch ⇒ $\det A=a_{11}\cdots a_{nn}\neq0$ và $A^{-1}=\frac1{\det A}\operatorname{adj}A$ (mục 4.1), với $(\operatorname{adj}A)_{ij}=\tilde a_{ji}=(-1)^{i+j}\det A_{ji}$.`,
        R`Xét $i>j$ (phần tử dưới đường chéo của $\operatorname{adj}A$). $A_{ji}$ là $A$ bỏ dòng $j$ và cột $i$, với $j\lt i$.`,
        R`Các dòng $1,\dots,j-1$ và cột $1,\dots,j-1$ không bị ảnh hưởng; từ vị trí $j$ trở đi, dòng thứ $r$ của $A_{ji}$ là dòng $r+1$ của $A$, còn cột thứ $r$ (với $r\lt i$) vẫn là cột $r$ của $A$. Do đó $A_{ji}$ vẫn là tam giác trên, và phần tử đường chéo ở vị trí $j$ là $a_{j+1,\,j}=0$ (nằm dưới đường chéo của $A$).`,
        R`Ma trận tam giác có một phần tử đường chéo bằng 0 ⇒ $\det A_{ji}=0$ (ví dụ 1.5b) ⇒ $(\operatorname{adj}A)_{ij}=0$ với mọi $i>j$.`,
        R`Vậy $\operatorname{adj}A$, do đó $A^{-1}=\frac1{\det A}\operatorname{adj}A$, là tam giác trên. (Thêm: đường chéo của $A^{-1}$ là $\frac1{a_{ii}}$.)`) +
        A(R`$A^{-1}$ là ma trận tam giác trên.`) },
    e13: { kb: ["4.1", "3.2"],
      idea: R`Ba bước: $\det A$ → bảng phần phụ $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$ → chuyển vị thành $\operatorname{adj}A$ → chia cho $\det A$. Luôn kiểm tra $AA^{-1}=I$.`,
      sol: H(R`a) $A=\begin{pmatrix}0&1\\2&0\end{pmatrix}$`) + S(R`$\det A=0\cdot0-1\cdot2=-2$; $\operatorname{adj}A=\begin{pmatrix}0&-1\\-2&0\end{pmatrix}$.`, R`$A^{-1}=-\frac12\operatorname{adj}A=\begin{pmatrix}0&\frac12\\1&0\end{pmatrix}$; kiểm tra $AA^{-1}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ ✔.`) +
        H(R`b) $A=\begin{pmatrix}1&1&2\\2&-1&3\\-1&4&0\end{pmatrix}$`) + S(R`$\det A=1(0-12)-1(0+3)+2(8-1)=-12-3+14=-1$.`, R`Bảng phần phụ $(\tilde a_{ij})=\begin{pmatrix}-12&-3&7\\8&2&-5\\5&1&-3\end{pmatrix}$ (tính từng định thức cấp 2 kèm dấu bàn cờ).`, R`$\operatorname{adj}A=\begin{pmatrix}-12&8&5\\-3&2&1\\7&-5&-3\end{pmatrix}$, $A^{-1}=-\operatorname{adj}A$.`) +
        H(R`c) $A=\begin{pmatrix}1&2&3\\1&-1&4\\1&1&2\end{pmatrix}$`) + S(R`$\det A=1(-2-4)-2(2-4)+3(1+1)=-6+4+6=4$.`, R`$(\tilde a_{ij})=\begin{pmatrix}-6&2&2\\-1&-1&1\\11&-1&-3\end{pmatrix}$ ⇒ $\operatorname{adj}A=\begin{pmatrix}-6&-1&11\\2&-1&-1\\2&1&-3\end{pmatrix}$.`, R`$A^{-1}=\frac14\operatorname{adj}A$. Kiểm tra dòng 1 của $A$ × cột 1: $\frac14(-6+4+6)=1$ ✔.`) +
        A(R`$\begin{pmatrix}0&\frac12\\1&0\end{pmatrix}$; $\begin{pmatrix}12&-8&-5\\3&-2&-1\\-7&5&3\end{pmatrix}$; $\frac14\begin{pmatrix}-6&-1&11\\2&-1&-1\\2&1&-3\end{pmatrix}$.`) },
    e14: { kb: ["4.1", "2.2", "3.2"], x: XP + "<br>" + XT,
      idea: R`Khả nghịch $\iff\det\neq0$. Tính $\det$ theo $x$ (ma trận thứ 4 là Vandermonde, ma trận thứ 5 khai triển theo dòng 2), loại các nghiệm, rồi dùng $A^{-1}=\frac1{\det A}\operatorname{adj}A$ giữ nguyên tham số.`,
      sol: H(R`1) $\begin{pmatrix}x&1\\-1&x\end{pmatrix}$`) + S(R`$\det=x^2+1>0$ với mọi $x$ thực ⇒ luôn khả nghịch.`, R`$A^{-1}=\dfrac1{x^2+1}\begin{pmatrix}x&-1\\1&x\end{pmatrix}$.`) +
        H(R`2) $\begin{pmatrix}2&x\\x&2\end{pmatrix}$`) + S(R`$\det=4-x^2$ ⇒ khả nghịch $\iff x\neq\pm2$.`, R`$A^{-1}=\dfrac1{4-x^2}\begin{pmatrix}2&-x\\-x&2\end{pmatrix}$.`) +
        H(R`3) $\begin{pmatrix}2&x&0\\-x&2&x\\0&-x&2\end{pmatrix}$`) + S(R`Khai triển dòng 1: $\det=2(4+x^2)-x(-2x-0)=4x^2+8=4(x^2+2)>0$ ⇒ luôn khả nghịch.`, R`Phần phụ: $\tilde a_{11}=x^2+4$, $\tilde a_{12}=2x$, $\tilde a_{13}=x^2$, $\tilde a_{21}=-2x$, $\tilde a_{22}=4$, $\tilde a_{23}=2x$, $\tilde a_{31}=x^2$, $\tilde a_{32}=-2x$, $\tilde a_{33}=x^2+4$.`, R`$A^{-1}=\dfrac1{4(x^2+2)}\begin{pmatrix}x^2+4&-2x&x^2\\2x&4&-2x\\x^2&2x&x^2+4\end{pmatrix}$.`) +
        H(R`4) $\begin{pmatrix}1&x&x^2\\1&1&1\\1&3&9\end{pmatrix}$`) + S(R`Vandermonde $V(x,1,3)=(1-x)(3-x)(3-1)=2(x-1)(x-3)$ ⇒ khả nghịch $\iff x\neq1$ và $x\neq3$.`, R`$\operatorname{adj}A=\begin{pmatrix}6&3x^2-9x&x-x^2\\-8&9-x^2&x^2-1\\2&x-3&1-x\end{pmatrix}$ (SymPy).`, R`$A^{-1}=\dfrac1{2(x-1)(x-3)}\operatorname{adj}A$.`) +
        H(R`5) $\begin{pmatrix}\sin x&0&\cos x\\0&1&0\\-\cos x&0&\sin x\end{pmatrix}$`) + S(R`Khai triển dòng 2: $\det=1\cdot\begin{vmatrix}\sin x&\cos x\\-\cos x&\sin x\end{vmatrix}=\sin^2x+\cos^2x=1$ ⇒ luôn khả nghịch.`, R`Các cột có độ dài 1 và đôi một vuông góc ⇒ $\,{}^tA\,A=I$ ⇒ $A^{-1}={}^tA=\begin{pmatrix}\sin x&0&-\cos x\\0&1&0\\\cos x&0&\sin x\end{pmatrix}$ (khớp với $\operatorname{adj}A$ chia cho $1$).`) +
        A(R`1) mọi $x$; 2) $x\neq\pm2$; 3) mọi $x$; 4) $x\neq1,3$; 5) mọi $x$ — ma trận ngược như trên.`) },
    lt1: { kb: ["4.1"],
      idea: R`$\det A=4$; ma trận đối xứng có dạng “2 trên đường chéo, 1 ngoài đường chéo” nên các phần phụ trên đường chéo bằng nhau, ngoài đường chéo bằng nhau.`,
      sol: S(R`$\det A=2(4-1)-1(2-1)+1(1-2)=6-1-1=4$.`, R`$\tilde a_{11}=\begin{vmatrix}2&1\\1&2\end{vmatrix}=3$, $\tilde a_{12}=-\begin{vmatrix}1&1\\1&2\end{vmatrix}=-1$, $\tilde a_{13}=\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1$; do đối xứng, $\tilde a_{ii}=3$, $\tilde a_{ij}=-1$ ($i\neq j$).`, R`$A^{-1}=\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$; kiểm tra dòng 1 × cột 1: $\frac14(6-1-1)=1$, dòng 1 × cột 2: $\frac14(-2+3-1)=0$ ✔.`) +
        A(R`$\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$.`) },
    lt2: { kb: ["4.6"], x: XD,
      idea: R`Không mâu thuẫn: định lý chỉ nói “Wronskian khác 0 tại một điểm ⇒ ĐLTT” (điều kiện đủ). Chiều ngược lại không được khẳng định. Chứng minh trực tiếp ĐLTT bằng cách thay $x$ và $-x$.`,
      sol: S(R`<b>Wronskian bằng 0:</b> trên $(0,1]$, $|\sin x|\sin x=\sin^2x$ nên hai cột đầu của $W$ bằng nhau; trên $[-1,0)$, $|\sin x|\sin x=-\sin^2x$ nên hai cột đầu đối nhau ⇒ $\det W=0$ tại mọi $x\neq0$ (tại $x=0$, đạo hàm cấp 2 của $|\sin x|\sin x$ không tồn tại).`,
        R`<b>ĐLTT:</b> giả sử $a\sin^2x+b|\sin x|\sin x+c\sin x=0$ với mọi $x\in[-1,1]$. Với $x\in(0,1]$ đặt $s=\sin x>0$: $(a+b)s^2+cs=0$. Thay $x$ bởi $-x$ ($\sin(-x)=-s$): $as^2-bs^2-cs=0$.`,
        R`Cộng hai đẳng thức: $2as^2=0$ ⇒ $a=0$. Khi đó $bs^2+cs=0$, tức $bs+c=0$ với mọi $s\in(0,\sin1]$ — một đa thức bậc nhất có vô số nghiệm ⇒ $b=c=0$.`,
        R`Vậy hệ ĐLTT dù Wronskian bằng 0. <b>Không mâu thuẫn</b> với mục 4.6 vì tiêu chuẩn Wronskian chỉ là điều kiện <b>đủ</b>; nó trở thành điều kiện cần khi các hàm là nghiệm của cùng một phương trình vi phân tuyến tính (kiến thức học phần sau).`) +
        A(R`Hệ ĐLTT; không mâu thuẫn — Wronskian $\neq0$ là điều kiện đủ, không phải điều kiện cần.`) },
    x1: { kb: ["1.2", "1.3", "1.4"],
      idea: R`Đếm “số nhỏ hơn đứng sau” cho từng số. Sắp các thừa số theo thứ tự cột $1,2,\dots$ rồi đọc chỉ số dòng để được hoán vị.`,
      sol: S(R`$\sigma=2\,4\,1\,5\,3$: số 2 → 1 (số 1); số 4 → 2 (số 1, 3); số 1 → 0; số 5 → 1 (số 3); số 3 → 0. Tổng 4 nghịch thế ⇒ $\epsilon(\sigma)=+1$.`,
        R`$a_{21}a_{42}a_{13}a_{54}a_{35}$: cột $1,2,3,4,5$ có dòng $2,4,1,5,3$ — chính là $\sigma$ ⇒ có mặt với dấu $+$.`,
        R`$a_{12}a_{21}a_{33}a_{44}a_{55}$: sắp theo cột: $a_{21}$ (cột 1, dòng 2), $a_{12}$ (cột 2, dòng 1), … ⇒ hoán vị $2\,1\,3\,4\,5$ có 1 nghịch thế ⇒ dấu $-$.`) +
        A(R`4 nghịch thế, $\epsilon=+1$; hạng tử thứ nhất dấu $+$, thứ hai dấu $-$.`) },
    x2: { kb: ["2.2"],
      idea: R`Các dòng có dạng $(1,t,t^2,t^3)$ — định thức Vandermonde, dùng công thức tích $\prod_{i\lt j}(x_j-x_i)$.`,
      sol: S(R`$V(1,2,3,4)=(2-1)(3-1)(4-1)(3-2)(4-2)(4-3)=1\cdot2\cdot3\cdot1\cdot2\cdot1=12$.`,
        R`$V(a,b,c)=(b-a)(c-a)(c-b)$ (công thức mục 2.2; giáo trình in nhầm thừa số cuối là $(y-z)$).`,
        R`$V(a,b,c)=0\iff$ có ít nhất hai trong ba số $a,b,c$ bằng nhau (khi đó hai dòng trùng nhau).`) +
        A(R`$12$; $(b-a)(c-a)(c-b)$, bằng 0 khi và chỉ khi $a,b,c$ không đôi một khác nhau.`) },
    x3: { kb: ["4.2", "3.2"], x: R`<b>Hệ phương trình (lớp 10):</b> thử lại nghiệm bằng cách thay vào từng phương trình.`,
      idea: R`Hệ vuông 3×3: tính $\det A$; nếu khác 0 thì dùng $x_i=\det A_i/\det A$, mỗi $A_i$ thay cột $i$ bởi cột vế phải $(3,6,5)$.`,
      sol: S(R`$\det A=\begin{vmatrix}2&-1&1\\1&1&1\\1&-1&2\end{vmatrix}=2(2+1)+1(2-1)+1(-1-1)=5\neq0$ ⇒ hệ Cramer.`,
        R`$\det A_1=\begin{vmatrix}3&-1&1\\6&1&1\\5&-1&2\end{vmatrix}=3\cdot3+1\cdot7+1\cdot(-11)=5$.`,
        R`$\det A_2=\begin{vmatrix}2&3&1\\1&6&1\\1&5&2\end{vmatrix}=2\cdot7-3\cdot1+1\cdot(-1)=10$.`,
        R`$\det A_3=\begin{vmatrix}2&-1&3\\1&1&6\\1&-1&5\end{vmatrix}=2\cdot11+1\cdot(-1)+3\cdot(-2)=15$.`,
        R`$x=1$, $y=2$, $z=3$. Thử: $2-2+3=3$ ✔, $1+2+3=6$ ✔, $1-2+6=5$ ✔.`) +
        A(R`$(x,y,z)=(1,2,3)$.`) },
    x4: { kb: ["4.3"],
      idea: R`Ma trận vuông cấp 3: tử thức cấp 3 duy nhất là $\det A$. Khi $\det A\neq0$ hạng là 3; khi bằng 0 tìm một tử thức cấp 2 khác 0.`,
      sol: S(R`$\det A=1(4-m)-2(2-m)+3(2-4)=m-6$.`, R`$m\neq6$ ⇒ $\operatorname{rank}A=3$.`, R`$m=6$: dòng 2 $=(2,4,6)=2\cdot$dòng 1, $\det A=0$; tử thức $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$ ⇒ $\operatorname{rank}A=2$.`) +
        A(R`$m\neq6$: hạng 3; $m=6$: hạng 2.`) },
    x5: { kb: ["4.4", "4.5"], x: XV,
      idea: R`Dấu của $\det(u,v,w)$ cho hướng; $|\det|$ cho thể tích hình hộp; ma trận Gram cho diện tích.`,
      sol: S(R`$\det(u,v,w)=\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}=1(1-0)-1(0-1)+0=2>0$ ⇒ $(u,v,w)$ <b>thuận</b> (cùng hướng chính tắc, mục 4.4).`,
        R`Thể tích khối hộp $=|2|=2$; thể tích tứ diện $=\frac16\cdot2=\frac13$ (Chương I).`,
        R`$G(u,v)=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $\det G=3$ ⇒ diện tích $=\sqrt3$. Kiểm tra: $u\times v=(-1,1,1)$, $\|u\times v\|=\sqrt3$ ✔.`) +
        A(R`a) thuận; b) $2$ và $\frac13$; c) $\sqrt3$.`) },
    x6: { kb: ["3.2"], x: XS,
      idea: R`Khai triển theo cột 1 như ví dụ 3.2b được truy hồi $D_n=2D_{n-1}-D_{n-2}$. Vì $\alpha=\beta=1$ nên dãy $D_n-D_{n-1}$ không đổi — $D_n$ là cấp số cộng.`,
      sol: S(R`$D_1=2$, $D_2=\begin{vmatrix}2&1\\1&2\end{vmatrix}=3$.`,
        R`Khai triển theo cột 1: $D_n=2D_{n-1}-1\cdot\det(\dots)$; định thức con thứ hai (bỏ dòng 2, cột 1) khai triển tiếp theo dòng 1 cho $1\cdot D_{n-2}$ ⇒ $D_n=2D_{n-1}-D_{n-2}$.`,
        R`$D_n-D_{n-1}=D_{n-1}-D_{n-2}=\cdots=D_2-D_1=1$ ⇒ $(D_n)$ là cấp số cộng công sai 1.`,
        R`$D_n=D_1+(n-1)\cdot1=n+1$. (Khớp công thức $D_n=\alpha^n+\alpha^{n-1}\beta+\cdots+\beta^n$ của ví dụ 3.2b với $\alpha=\beta=1$: $n+1$ số hạng bằng 1.)`) +
        A(R`$D_n=n+1$.`) },
    x7: { kb: ["4.6", "2.2", "1.5"], x: XD,
      idea: R`Tính ma trận Wronskian (hàm, đạo hàm cấp 1, cấp 2) và định thức của nó tại một điểm; khác 0 ⇒ ĐLTT.`,
      sol: H(R`a) $\{1,x,x^2\}$`) + S(R`$W=\begin{pmatrix}1&x&x^2\\0&1&2x\\0&0&2\end{pmatrix}$ — tam giác trên ⇒ $\det W=1\cdot1\cdot2=2\neq0$ ⇒ ĐLTT.`) +
        H(R`b) $\{e^x,e^{2x},e^{3x}\}$`) + S(R`$W=\begin{pmatrix}e^x&e^{2x}&e^{3x}\\e^x&2e^{2x}&3e^{3x}\\e^x&4e^{2x}&9e^{3x}\end{pmatrix}$.`, R`(D2): đưa $e^x,e^{2x},e^{3x}$ ra khỏi ba cột: $\det W=e^{6x}\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}$.`, R`Định thức còn lại là chuyển vị của Vandermonde $V(1,2,3)=2$ ⇒ $\det W=2e^{6x}\neq0$ ⇒ ĐLTT.`) +
        A(R`a) $\det W=2$; b) $\det W=2e^{6x}$ — cả hai hệ ĐLTT.`) },
    x8: { kb: ["2.1", "2.2"],
      idea: R`Lấy định thức hai vế $\,{}^tA=-A$: vế trái bằng $\det A$ (mục 2.1), vế phải bằng $(-1)^n\det A$ (D2 cho $n$ cột).`,
      sol: S(R`$\det{}^tA=\det A$ (Mệnh đề 2.1).`, R`$\det(-A)=(-1)^n\det A=-\det A$ khi $n$ lẻ.`, R`$\,{}^tA=-A$ ⇒ $\det A=-\det A$ ⇒ $2\det A=0$ ⇒ $\det A=0$ (trong $\mathbb R$ hay $\mathbb C$).`, R`Cấp chẵn thì không đúng: $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ phản đối xứng, $\det=0\cdot0-1\cdot(-1)=1\neq0$.`) +
        A(R`$\det A=0$ khi $n$ lẻ; ví dụ cấp 2: $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ có $\det=1$.`) }
  };
  C.essay.forEach((q) => { const o = E[q.id]; if (o) Object.assign(q, o); });
})();
