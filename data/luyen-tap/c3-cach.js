/* =========================================================
   CHƯƠNG 3 — CÁC CÁCH GIẢI · CÁCH NÊN CHỌN KHI THI · MẸO NHÌN NHANH
   Một mục cho mỗi bài tự luận (e*, lt*, x*) và mỗi ví dụ mẫu của dạng bài (d*).
   Đợt 1 (15/12/2026): e1–e18 và các ví dụ dạng d1, d2, d3, d4, d5, d7.
   Hiển thị dưới lời giải (Luyện tập → Tự luận, Dạng bài → ví dụ) và là nguồn cho video giải bài
   (data/luyen-tap/c3/<id>.js). Mọi phép tính của các cách thay thế đã kiểm tra bằng SymPy.
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[3];
  const K = (n, name, src, body, t) => `<div class="cg-way"><div class="cg-wh"><b>Cách ${n}</b> — ${name} <span class="cg-src">${src}</span>${t ? `<span class="cg-t">⏱ ${t}</span>` : ""}</div>${body}</div>`;
  const BEST = (t) => `<div class="cg-best">🏆 <b>Nên chọn khi thi:</b> ${t}</div>`;
  const MEO = (...t) => `<div class="cg-tip">⚡ <b>Mẹo nhìn nhanh &amp; bẫy:</b><ul>${t.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;
  const H = (t) => `<p style="margin:10px 0 4px"><b>${t}</b></p>`;

  /* các khối dùng chung */
  const BIEU7 = {
    toado: K(1, "So sánh từng tọa độ (hệ 3 phương trình, 2 ẩn)", "Ch. III §2.1 Nhận xét", R`$\alpha a+\beta b=(\alpha,\ \alpha+\beta,\ \beta)=(2,6,4)$: tọa độ 1 cho $\alpha=2$, tọa độ 3 cho $\beta=4$, tọa độ 2 để <b>thử</b>: $2+4=6$ ✔ ⇒ $x=2a+4b$.`, "≈ 1 phút"),
    gauss: K(2, R`Ma trận mở rộng $(a\ b\mid x)$ + Gauss, Kronecker–Capelli`, "Ch. II §2.9, §3.6", R`$\left(\begin{array}{rr|r}1&0&2\\1&1&6\\0&1&4\end{array}\right)\xrightarrow{D_2-D_1}\left(\begin{array}{rr|r}1&0&2\\0&1&4\\0&1&4\end{array}\right)\xrightarrow{D_3-D_2}$ dòng cuối $(0,0\mid0)$ ⇒ hạng ma trận hệ số $=$ hạng ma trận mở rộng $=2$ ⇒ có nghiệm (duy nhất) $\alpha=2,\beta=4$.`, "≈ 2 phút"),
    det: K(3, R`Định thức $3\times3$ / tích hỗn hợp: $x$ đồng phẳng với $a,b$?`, "Ch. V §1.5 · Ch. I §3.6–3.7", R`$a,b$ không cùng phương ⇒ $x\in L(a,b)\iff\det(a,b,x)=0\iff(a\times b)\cdot x=0$. Ở đây $a\times b=(1,-1,1)$, $(a\times b)\cdot x=2-6+4=0$ ✔. Cách này chỉ trả lời <b>có/không</b>; muốn hệ số vẫn phải giải như Cách 1.`, "≈ 1 phút")
  };
  const DET10 = {
    det: K(1, "Định thức ma trận tọa độ", R`Ch. III §2.5 · Ch. V §1.5, §3.2`, R`Tọa độ theo $(1,X,X^2)$: $p\leftrightarrow(1,1,2)$, $q\leftrightarrow(1,3,1)$, $r\leftrightarrow(m,1,-2)$. $\begin{vmatrix}1&1&m\\1&3&1\\2&1&-2\end{vmatrix}=-5m-3$. ĐLTT $\iff-5m-3\neq0\iff m\neq-\frac35$.`, "≈ 2 phút"),
    gauss: K(2, "Khử Gauss, để tham số ở dòng cuối", "Ch. II §2.9 · Ch. III §2.6", R`Dòng là các vector tọa độ, $r$ đặt cuối: $(1,1,2)$, $(1,3,1)$, $(m,1,-2)$ $\xrightarrow{D_2-D_1,\ D_3-mD_1}$ $(0,2,-1)$, $(0,1-m,-2m-2)$ $\xrightarrow{D_3-\frac{1-m}2D_2}$ $\left(0,0,\frac{-5m-3}2\right)$. Hạng 3 $\iff m\neq-\frac35$.`, "≈ 3 phút"),
    bieu: K(3, R`Đưa về biểu diễn tuyến tính: khi nào $r\in L(p,q)$?`, "Ch. III §2.2 Nhận xét · dạng 3", R`$p,q$ không tỉ lệ ⇒ ĐLTT; vậy $p,q,r$ PTTT $\iff r=ap+bq$. Hệ số $X^2$: $2a+b=-2$; hệ số $X$: $a+3b=1$ ⇒ $a=-\frac75$, $b=\frac45$; hệ số tự do: $m=a+b=-\frac35$. Được luôn hệ thức: $7p-4q+5r=0$ khi $m=-\frac35$.`, "≈ 2 phút")
  };

  C.cach = {
    /* ===================== VÍ DỤ MẪU CỦA CÁC DẠNG ===================== */
    d1: K(1, "Kiểm trực tiếp 8 tiên đề “tại từng số hạng”", "Ch. III §1.1", R`Hai phép toán cho ra dãy số thực (đóng). Mỗi tiên đề, xét số hạng thứ $n$: ví dụ (V1) $u_n+v_n=v_n+u_n$, (V6) $\alpha(u_n+v_n)=\alpha u_n+\alpha v_n$ — đúng vì là tính chất của số thực. Chỉ rõ $O=(0,0,\dots)$, $-u=(-u_n)$.`, "≈ 5 phút") +
      K(2, R`Nhận ra mô hình quen: dãy số $=$ hàm $\mathbb N\to\mathbb R$`, "Ch. III §1.1 Ví dụ (không gian hàm $F(X,K)$)", R`Dãy $(u_n)$ chính là hàm $n\mapsto u_n$; phép toán đã cho chính là cộng, nhân hàm “theo từng điểm”. Không gian các hàm từ một tập $X$ vào $\mathbb R$ đã là không gian vector (cùng lập luận Bài 1) ⇒ lấy $X=\mathbb N$. Trình bày ngắn nhưng phải nêu được vì sao phép toán trùng nhau.`, "≈ 2 phút") +
      BEST(R`Đề hỏi “kiểm chứng” ⇒ trình bày Cách 1 nhưng <b>gom</b>: viết một câu chung “mọi tiên đề đúng ở từng số hạng vì đúng trong $\mathbb R$”, rồi viết rõ 2–3 tiên đề tiêu biểu và chỉ ra $O$, $-u$. Cách 2 dùng để <b>nhìn ra</b> ngay đáp án và làm lời kết.`) +
      MEO(R`Phép toán “theo từng tọa độ / từng điểm / từng số hạng” ⇒ gần như chắc chắn là không gian vector; phần việc chính là chỉ $O$ và $-x$.`, R`Bẫy: quên kiểm <b>tính đóng</b> (kết quả có còn trong $V$). Với dãy, hàm số tùy ý thì hiển nhiên; với “dãy hội tụ”, “hàm liên tục” thì đó lại là chỗ phải chứng minh.`, R`Muốn bác bỏ chỉ cần <b>một</b> tiên đề sai với một ví dụ cụ thể (thường là (V3) hoặc (V8) khi phép toán bị định nghĩa lạ).`),
    d2: K(1, "Phản ví dụ trực tiếp (không đóng với phép cộng)", "Ch. III §1.2", R`$O\in W$ và $W$ đóng với nhân số (nhân một số vào thì tích vẫn bằng 0). Nhưng $x=(1,0,\dots,0)$, $y=(0,1,\dots,1)$ đều có tích tọa độ bằng 0 mà $x+y=(1,1,\dots,1)$ có tích $1\neq0$ ⇒ <b>không</b>.`, "≈ 1 phút") +
      K(2, R`Nhìn $W$ là <b>hợp</b> các siêu phẳng $\{x_i=0\}$`, "Ch. III §1.2 Nhận xét (hợp hai không gian con)", R`$x_1\cdots x_n=0\iff$ có một $x_i=0$ ⇒ $W=H_1\cup\cdots\cup H_n$, $H_i=\{x_i=0\}$. Hợp các không gian con “không lồng nhau” không là không gian con (như hợp hai đường thẳng qua gốc). Cách này cho <b>ý tưởng</b> chọn phản ví dụ: lấy $x\in H_2\setminus H_1$, $y\in H_1\setminus H_2$… rồi cộng lại.`, "≈ 1 phút") +
      K(3, R`Thử nhanh với $n=2$ rồi tổng quát hóa`, "Ch. III §1.2", R`$n=2$: $W=\{x_1x_2=0\}$ = hai trục tọa độ. $(1,0)+(0,1)=(1,1)\notin W$. Với $n$ bất kỳ, “kéo dài” bằng các số 1: $(1,0,\dots,0)+(0,1,\dots,1)$. Nhớ nêu trường hợp $n=1$: $W=\{0\}$ là không gian con.`, "≈ 1 phút") +
      BEST(R`Quy trình 3 câu hỏi: ① $O\in W$? (không ⇒ dừng); ② điều kiện có <b>tuyến tính thuần nhất</b> không? (có ⇒ chứng minh $\alpha x+\beta y\in W$); ③ không tuyến tính ⇒ đi tìm phản ví dụ, thử $n=2$ trước. Bài này: ① qua, ② không (là tích) ⇒ Cách 1 ngay, mất 1 phút.`) +
      MEO(R`“Tích bằng 0”, “$\ge0$”, “là số nguyên”, “bậc đúng bằng $k$” ⇒ gần như chắc <b>không</b>; “$=0$” với vế trái tuyến tính ⇒ <b>là</b>.`, R`Bẫy: $O\in W$ chưa đủ để kết luận; tập này chứa $O$ và đóng với nhân số mà vẫn hỏng.`, R`Phản ví dụ phải <b>cụ thể bằng số</b> và kiểm cả hai phần tử thuộc $W$ trước khi cộng.`),
    d3: BIEU7.toado + BIEU7.gauss + BIEU7.det +
      BEST(R`Ít vector, có nhiều số 0 ⇒ Cách 1 (nhìn tọa độ có một ẩn rồi thử tọa độ còn lại). Nhiều vector / số xấu ⇒ Cách 2 (ma trận mở rộng, các $a_i$ xếp <b>cột</b>). Có tham số và chỉ hỏi có/không với $n$ vector trong $K^{n+1}$ hoặc 2 vector trong $\mathbb R^3$ ⇒ Cách 3 (một định thức).`) +
      MEO(R`Luôn <b>thử lại</b> bằng phương trình chưa dùng: $\alpha+\beta=6$ — đây là bước quyết định có/không.`, R`Bẫy xếp nhầm: giải biểu diễn thì $a_i$ là <b>cột</b> (ma trận mở rộng); tính hạng / cơ sở của $L$ thì $a_i$ là <b>dòng</b>.`, R`Dòng $(0\ \cdots\ 0\mid c)$ với $c\neq0$ sau khử ⇒ <b>không</b> biểu diễn được (ví dụ giáo trình tr. 44–45).`),
    d4: K(1, "Khử Gauss, tính hạng", "Ch. III §2.6 · Ch. II §2.9", R`Dòng $a_1,a_2,a_3$: $\begin{pmatrix}1&-2&-1\\-1&1&0\\1&0&1\end{pmatrix}\xrightarrow{D_2+D_1,\ D_3-D_1}$ $(0,-1,-1)$, $(0,2,2)$ $\xrightarrow{D_3+2D_2}(0,0,0)$ ⇒ hạng $2\lt3$ ⇒ PTTT.`, "≈ 2 phút") +
      K(2, "Định thức (đúng $n$ vector trong $K^n$)", "Ch. V §1.5, §3.2", R`$\begin{vmatrix}1&-1&1\\-2&1&0\\-1&0&1\end{vmatrix}=1(1-0)+1(-2-0)+1(0+1)=0$ ⇒ PTTT. Nhanh nhất cho câu hỏi có/không, nhưng <b>không</b> cho hệ thức.`, "≈ 1 phút") +
      K(3, "Tích hỗn hợp (chỉ trong $\\mathbb R^3$)", "Ch. I §3.6–3.7", R`$a_1\times a_2=(1,1,-1)$, $(a_1\times a_2)\cdot a_3=1+0-1=0$ ⇒ ba vector đồng phẳng ⇒ PTTT. Thực chất là Cách 2 viết bằng hình học.`, "≈ 1 phút") +
      K(4, "Giải hệ thuần nhất $x_1a_1+x_2a_2+x_3a_3=O$", "Ch. III §2.2 · Ch. II §3.5", R`Ma trận <b>cột</b> $(a_1\ a_2\ a_3)$, khử Gauss ⇒ một ẩn tự do; cho $x_3=1$: $x_2=2$, $x_1=1$ ⇒ hệ thức $a_1+2a_2+a_3=O$ (thử: $(1-2+1,\,-2+2+0,\,-1+0+1)=O$ ✔).`, "≈ 3 phút") +
      BEST(R`Chỉ hỏi ĐLTT/PTTT với đúng $n$ vector trong $K^n$ ($n\le3$) ⇒ <b>định thức</b> (Cách 2), 1 phút. Hỏi thêm hệ thức ⇒ Cách 4 (xếp <b>cột</b>, giải hệ). Số vector khác $n$ ⇒ Cách 1 (hạng). Số vector $>n$ ⇒ PTTT ngay (Mệnh đề 2.4 ii), không cần tính.`) +
      MEO(R`Nhìn nhanh: có vector $O$, hai vector tỉ lệ, hoặc một vector bằng tổng/hiệu hai vector khác ⇒ PTTT ngay.`, R`Thử hệ thức trong 10 giây: thay vào từng tọa độ.`, R`Bẫy: khử Gauss trên <b>dòng</b> cho hạng đúng nhưng hệ số của hệ thức phải lần ngược các phép biến đổi — muốn hệ thức thì xếp <b>cột</b>.`),
    d5: DET10.det + DET10.gauss + DET10.bieu +
      BEST(R`Đúng $n$ vector trong không gian $n$ chiều ⇒ <b>định thức</b> (Cách 1): một phép tính, ra ngay điều kiện. Ít vector hơn số chiều (như Bài 8: 3 vector trong $\mathbb R^4$) ⇒ Cách 3: chọn hai vector hiển nhiên ĐLTT, viết vector còn lại theo chúng — vừa ra tham số vừa ra hệ thức. Cách 2 dùng khi định thức có tham số ở nhiều chỗ.`) +
      MEO(R`Đa thức, ma trận ⇒ đổi ngay sang <b>vector tọa độ</b> theo cơ sở chính tắc; chú ý thứ tự $(1,X,X^2)$ hay $(X^2,X,1)$ — chọn một và giữ nguyên.`, R`Khử Gauss có tham số: <b>không</b> chia cho biểu thức chứa tham số (có thể bằng 0); đặt dòng chứa tham số xuống cuối.`, R`Thử lại: thay $m=-\frac35$, kiểm $7p-4q+5r=0$ từng hệ số.`),
    d7: K(1, "Chia cho hàm rồi lấy đạo hàm (khử dần)", "Ch. III §1.1 (vector 0 của $C[a,b]$) · đạo hàm lớp 12", R`$\alpha e^x+\beta e^{2x}+\gamma e^{3x}=0\ \forall x\in[a,b]$; chia $e^x$: $\alpha+\beta e^x+\gamma e^{2x}=0$; đạo hàm: $\beta e^x+2\gamma e^{2x}=0$; chia $e^x$, đạo hàm: $2\gamma e^x=0$ ⇒ $\gamma=0$ ⇒ $\beta=0$ ⇒ $\alpha=0$.`, "≈ 3 phút") +
      K(2, R`Đổi biến $t=e^x$: đa thức có vô số nghiệm`, "Ch. 0 §3.5 (số nghiệm của đa thức)", R`$t=e^x$ chạy khắp đoạn $[e^a,e^b]$ (vô số giá trị). Đẳng thức thành $\alpha t+\beta t^2+\gamma t^3=0$ với vô số $t$ ⇒ đa thức bậc $\le3$ có vô số nghiệm ⇒ là đa thức 0 ⇒ $\alpha=\beta=\gamma=0$.`, "≈ 1 phút") +
      K(3, "Định thức Wronski", "Ch. V §4.6", R`$W(x)=\begin{vmatrix}e^x&e^{2x}&e^{3x}\\e^x&2e^{2x}&3e^{3x}\\e^x&4e^{2x}&9e^{3x}\end{vmatrix}=2e^{6x}\neq0$ ⇒ ĐLTT. Nhanh nếu đã học Ch. V; chỉ là điều kiện <b>đủ</b> (Wronski $=0$ chưa chắc PTTT).`, "≈ 2 phút") +
      BEST(R`Hàm mũ $e^{k x}$ ⇒ <b>Cách 2</b> ($t=e^x$, đa thức) gọn nhất. Hàm trộn (sin, cos, mũ) ⇒ Cách 1 (đạo hàm khử dần). Wronski để <b>kiểm</b> nhanh hoặc khi đề đã ở Ch. V.`) +
      MEO(R`Vector không của không gian hàm là hàm 0: đẳng thức đúng <b>với mọi $x$</b> ⇒ được thay số, được đạo hàm hai vế.`, R`Bẫy: trong $C[a,b]$ chỉ được thay $x\in[a,b]$ và <b>không</b> được cho $x\to+\infty$ (mẹo “chia cho hàm tăng nhanh nhất rồi cho $x\to+\infty$” chỉ dùng khi hàm xác định trên cả $\mathbb R$).`, R`Muốn chứng minh PTTT chỉ cần <b>một</b> hệ thức cụ thể (ví dụ $\cos2x-2\cos^2x+1=0$).`),

    /* ===================== BÀI TỰ LUẬN ===================== */
    e1: H(R`Phần đầu: $F(\mathbb R)$ là không gian vector`) +
      K(1, "Kiểm 8 tiên đề tại từng điểm $x$", "Ch. III §1.1", R`$(f+g)(x)=f(x)+g(x)$… mỗi tiên đề quy về tính chất của số thực tại từng $x$; $O$ là hàm $\equiv0$, $-f$ là hàm $x\mapsto-f(x)$.`, "≈ 5 phút") +
      H(R`Bảy tập con a)–g)`) +
      K(2, R`Tiêu chuẩn gộp $\alpha f+\beta g\in W$`, "Ch. III §1.2", R`a) liên tục, d) khả vi, e) khả tích, g) bị chặn, f) chuỗi lũy thừa: “tổ hợp tuyến tính của hàm có tính chất P vẫn có P” (kiến thức Giải tích) ⇒ <b>là</b>. c) hàm hằng: $\alpha a+\beta b$ vẫn hằng ⇒ <b>là</b>. b) không âm: $f\equiv1$, $(-1)f\equiv-1$ ⇒ <b>không</b>.`, "≈ 6 phút") +
      K(3, "Kiểm riêng ba điều kiện: $O\\in W$, đóng $+$, đóng nhân số", "Ch. III §1.2 Nhận xét", R`Dài hơn nhưng làm lộ ra chỗ hỏng: b) chứa $O$, đóng với phép cộng ($f,g\ge0$ ⇒ $f+g\ge0$) nhưng hỏng ở nhân số <b>âm</b>.`, "≈ 8 phút") +
      K(4, R`Nhận ra $W=L(\dots)$ hoặc là tập con lồng nhau`, "Ch. III §1.3 · §1.2 Ví dụ d", R`c) hàm hằng $=L(1)$ (không gian sinh bởi hàm 1) ⇒ là không gian con ngay. a), d): khả vi ⊂ liên tục ⊂ $F(\mathbb R)$ — dây chuyền không gian con như $C^k[a,b]\subset C[a,b]$ trong giáo trình.`, "≈ 1 phút / ý") +
      BEST(R`Phần đầu: viết gọn kiểu Cách 1 (một câu chung + $O$, $-f$). Bảy ý: dùng <b>Cách 2</b>, mỗi ý 1–2 dòng, viện dẫn đúng định lý Giải tích; riêng b) đưa phản ví dụ $f\equiv1$, $\alpha=-1$.`) +
      MEO(R`Điều kiện “một phía” ($\ge0$, $>0$, “tăng”) hỏng khi nhân $-1$; điều kiện “có tồn tại / hữu hạn / bị chặn” thường giữ được qua tổ hợp tuyến tính.`, R`Bị chặn: viết rõ $|\alpha f+\beta g|\le|\alpha|M+|\beta|M'$ — chặn trên mới phụ thuộc $f,g$, không cần chung $M$.`, R`Chuỗi lũy thừa: bán kính hội tụ của tổng $\ge\min(R_1,R_2)>0$ — đủ để kết luận.`),
    e2: H(R`a) $W_1=\{f:f''+f=0\}$`) +
      K(1, R`Tiêu chuẩn $\alpha f+\beta g\in W_1$`, "Ch. III §1.2", R`$(\alpha f+\beta g)''+(\alpha f+\beta g)=\alpha(f''+f)+\beta(g''+g)=0$ ⇒ <b>là</b> không gian con.`, "≈ 2 phút") +
      K(2, R`$W_1$ là hạt nhân của ánh xạ tuyến tính $L(f)=f''+f$`, "Ch. IV §1.2–1.3 (Ker là không gian con)", R`$L:C^2[a,b]\to C[a,b]$ tuyến tính (đạo hàm tuyến tính) ⇒ $W_1=\operatorname{Ker}L$ là không gian con. Một dòng — dùng khi đã học Ch. IV.`, "≈ 1 phút") +
      H(R`b) $W_2=\{f:f''+f=x\}$`) +
      K(3, R`$O\notin W_2$`, "Ch. III §1.2 Nhận xét", R`Hàm 0: $0''+0=0\neq x$ tại điểm $x\neq0$ của $[a,b]$ ⇒ <b>không</b>.`, "≈ 1 phút") +
      K(4, R`Không đóng với phép cộng / cấu trúc “nghiệm riêng + thuần nhất”`, "Ch. III §1.2 · Ch. II §3.6 (giống $Ax=b$)", R`$f,g\in W_2$ ⇒ $(f+g)''+(f+g)=2x\neq x$. Thật ra $f_0(x)=x\in W_2$ ($x''+x=x$) và $W_2=f_0+W_1$ — một “mặt phẳng không qua gốc”, như tập nghiệm của hệ không thuần nhất.`, "≈ 2 phút") +
      BEST(R`a) Cách 1 (hoặc Cách 2 nếu được dùng Ch. IV). b) Cách 3 — chỉ một dòng: hàm 0 không thỏa. Quy tắc: phương trình tuyến tính <b>thuần nhất</b> (vế phải 0) ⇒ là; vế phải khác 0 ⇒ không.`) +
      MEO(R`Bẫy b): phải nói “$x\neq0$ tại ít nhất một điểm của $[a,b]$” — đoạn $[a,b]$ với $a\lt b$ luôn có điểm khác 0.`, R`Đừng giải phương trình vi phân! Đề không cần biết $W_1=L(\sin x,\cos x)$.`),
    e3: H(R`a) $W_1=\{A:a_{11}=0\}$`) +
      K(1, R`Tiêu chuẩn $\alpha A+\beta B$`, "Ch. III §1.2 · Ch. II §2.1–2.2", R`Phần tử $(1,1)$ của $\alpha A+\beta B$ là $\alpha a_{11}+\beta b_{11}=0$ ⇒ <b>là</b>.`, "≈ 1 phút") +
      K(2, R`Hạt nhân của phiếm hàm $A\mapsto a_{11}$`, "Ch. IV §1.3, §3.1", R`$\varphi(A)=a_{11}$ tuyến tính ⇒ $W_1=\operatorname{Ker}\varphi$ là không gian con (và $\dim W_1=mn-1$ vì $\varphi\neq0$).`, "≈ 30 giây") +
      K(3, R`Không gian sinh: $W_1=L(E_{ij}:(i,j)\neq(1,1))$`, "Ch. III §1.3 · Bài 18", R`Mọi $A\in W_1$ viết được $\sum_{(i,j)\neq(1,1)}a_{ij}E_{ij}$ và ngược lại ⇒ $W_1$ là không gian sinh ⇒ là không gian con.`, "≈ 1 phút") +
      H(R`b) $W_2=\{A:a_{ij}\in\mathbb Z\}$`) +
      K(4, "Phản ví dụ nhân số", "Ch. III §1.2", R`$E_{11}\in W_2$, $\frac12E_{11}\notin W_2$ ⇒ <b>không</b>. ($W_2$ chứa $O$ và đóng với phép cộng — chỉ hỏng ở nhân số.)`, "≈ 1 phút") +
      BEST(R`a) Cách 1 (hai dòng). b) Cách 4. Điều kiện tuyến tính thuần nhất trên các phần tử ⇒ là; điều kiện “thuộc $\mathbb Z$ / $\mathbb N$ / dương” ⇒ nhân với $\frac12$ hoặc $-1$.`) +
      MEO(R`“Đóng với phép cộng + chứa $O$” chưa đủ: kiểm <b>nhân số</b> với số không nguyên.`, R`Nhắc $K=\mathbb R$ hoặc $\mathbb C$ nên $\frac12\in K$.`),
    e4: H(R`$S$ là không gian vector`) +
      K(1, "Kiểm tiên đề theo từng số hạng (như dạng 1)", "Ch. III §1.1", R`Đóng; (V1)–(V8) đúng ở số hạng thứ $n$; $O=(0,0,\dots)$, $-u=(-u_n)$.`, "≈ 4 phút") +
      K(2, R`$S$ là không gian hàm $F(\mathbb N,\mathbb R)$`, "Ch. III §1.1 Ví dụ", R`Dãy là hàm trên $\mathbb N$, phép toán theo từng điểm ⇒ là không gian vector như Bài 1.`, "≈ 1 phút") +
      H(R`a) dãy hội tụ, b) dãy bị chặn`) +
      K(3, R`Tiêu chuẩn $\alpha u+\beta v$ + tính chất giới hạn / bất đẳng thức tam giác`, "Ch. III §1.2 · Giải tích lớp 11", R`a) $u_n\to a$, $v_n\to b$ ⇒ $\alpha u_n+\beta v_n\to\alpha a+\beta b$. b) $|\alpha u_n+\beta v_n|\le|\alpha|M+|\beta|M'$. Dãy 0 thuộc cả hai ⇒ cả hai <b>là</b>.`, "≈ 3 phút") +
      K(4, "Kiểm riêng $O$, phép cộng, phép nhân số", "Ch. III §1.2 Nhận xét", R`Cùng nội dung, tách 3 dòng — dễ chấm điểm hơn khi chưa quen viết gộp.`, "≈ 4 phút") +
      BEST(R`Phần đầu: Cách 1 viết gọn (hoặc dẫn dạng 1). a), b): Cách 3 — mỗi ý hai dòng.`) +
      MEO(R`Dây chuyền: dãy hội tụ ⊂ dãy bị chặn ⊂ $S$ — đều là không gian con.`, R`Biến thể hay ra: “dãy hội tụ về 0” là không gian con; “dãy hội tụ về 1” thì <b>không</b> (không chứa dãy 0); “dãy dương” thì không.`),
    e5: H(R`a) $x_1+\cdots+x_n=0$`) +
      K(1, R`Tiêu chuẩn $\alpha x+\beta y$`, "Ch. III §1.2", R`$\sum(\alpha x_i+\beta y_i)=\alpha\sum x_i+\beta\sum y_i=0$ ⇒ <b>là</b>.`, "≈ 1 phút") +
      K(2, "Tập nghiệm của hệ thuần nhất", "Ch. III §1.2 Ví dụ b · Ch. II §3.6", R`Đó là tập nghiệm của hệ thuần nhất $1$ phương trình, ma trận $(1\ 1\ \cdots\ 1)$ ⇒ là không gian con; hạng 1 ⇒ $\dim=n-1$, cơ sở $e_i-e_n$ ($i\lt n$).`, "≈ 30 giây") +
      H(R`b) $x_1+\cdots+x_n=1$`) +
      K(3, R`$O\notin W$`, "Ch. III §1.2 Nhận xét", R`Tổng tọa độ của $O$ bằng $0\neq1$ ⇒ <b>không</b>.`, "≈ 15 giây") +
      H(R`c) $x_1x_2\cdots x_n=0$`) +
      K(4, "Phản ví dụ phép cộng (xem dạng 2)", "Ch. III §1.2", R`$n\ge2$: $(1,0,\dots,0)+(0,1,\dots,1)=(1,\dots,1)$ có tích 1 ⇒ <b>không</b>. $n=1$: $W=\{0\}$ là không gian con tầm thường.`, "≈ 1 phút") +
      BEST(R`a) Cách 2 (nhận ra hệ thuần nhất) hoặc Cách 1 — đều 1 dòng. b) Cách 3. c) Cách 4. Cả bài làm trong 3 phút.`) +
      MEO(R`Ba ý minh họa ba kiểu: tuyến tính thuần nhất (là) — tuyến tính <b>không</b> thuần nhất (không chứa $O$) — phi tuyến (không đóng phép cộng).`, R`Đừng quên trường hợp $n=1$ ở ý c).`),
    e6: H(R`a) $p(0)=0$`) +
      K(1, R`Tiêu chuẩn $\alpha p+\beta q$`, "Ch. III §1.2", R`$(\alpha p+\beta q)(0)=\alpha p(0)+\beta q(0)=0$; đa thức 0 thuộc $W$ ⇒ <b>là</b>.`, "≈ 1 phút") +
      K(2, R`Hạt nhân của phép thế $p\mapsto p(0)$`, "Ch. IV §1.3", R`$\varepsilon_0(p)=p(0)$ tuyến tính ⇒ $W=\operatorname{Ker}\varepsilon_0$ là không gian con.`, "≈ 30 giây") +
      K(3, R`$W=L(X,X^2,\dots,X^n)$`, "Ch. III §1.3", R`$p(0)=0\iff$ hệ số tự do bằng 0 $\iff p=a_1X+\cdots+a_nX^n$ ⇒ $W$ là không gian sinh, $\dim W=n$.`, "≈ 1 phút") +
      H(R`b) bậc của $p$ bằng $k$`) +
      K(4, R`$O\notin W$ / không đóng với phép cộng`, "Ch. III §1.2 · Ch. 0 §3.1 (bậc)", R`Đa thức 0 không có bậc $k$ ⇒ $O\notin W$. Thêm (với $k\ge1$): $X^k$ và $1-X^k$ đều bậc $k$, tổng bằng $1$ bậc 0.`, "≈ 1 phút") +
      BEST(R`a) Cách 3 vừa chứng minh vừa cho luôn cơ sở và số chiều (điểm cộng nếu đề hỏi tiếp). b) Cách 4: một câu “đa thức 0 không có bậc $k$”.`) +
      MEO(R`Điều kiện “$p(c)=0$”, “$p'(c)=0$”, “$\int p=0$” đều tuyến tính thuần nhất ⇒ là không gian con.`, R`“Bậc đúng bằng $k$” hỏng; “bậc $\le k$” thì là ($=\mathbb R_k[X]$).`),
    e7: BIEU7.toado + BIEU7.gauss + BIEU7.det +
      BEST(R`Cách 1 — nhìn tọa độ 1 và 3 (mỗi tọa độ chỉ chứa một ẩn), tọa độ 2 để thử. Dưới 1 phút.`) +
      MEO(R`Kết luận phải ghi rõ hệ số: $x=2a+4b$, và nói “hệ có nghiệm nên $x$ là tổ hợp tuyến tính”.`, R`Thử lại: $2(1,1,0)+4(0,1,1)=(2,6,4)$ ✔.`),
    e8: K(1, "Định thức con cấp 3 phải đồng loạt bằng 0", "Ch. V §4.3 (hạng bằng tử thức) · Ch. III §2.6", R`Ma trận dòng $3\times4$; PTTT $\iff$ hạng $\lt3\iff$ mọi định thức con cấp 3 bằng 0. Cột 1,2,4: $\alpha-3$; cột 2,3,4: $3\alpha-5\beta-2$; cột 1,3,4: $\beta(\alpha-3)$; cột 1,2,3: $\alpha^2-2\alpha\beta+\beta-2$ ⇒ $\alpha=3$, $\beta=\frac75$.`, "≈ 5 phút") +
      K(2, "Khử Gauss có tham số", "Ch. II §2.9 · Ch. III §2.6", R`$D_2-\alpha D_1$: $(0,\ 1-2\alpha,\ 2-\alpha^2,\ 3-\alpha)$; cùng $z=(0,1,\beta,0)$. Hạng 2 $\iff$ hai dòng này tỉ lệ ⇒ $3-\alpha=0$ ⇒ $\alpha=3$, dòng thành $(0,-5,-7,0)=-5(0,1,\beta,0)$ ⇒ $\beta=\frac75$.`, "≈ 4 phút") +
      K(3, R`Biểu diễn $y$ qua $x,z$ (vì $x,z$ hiển nhiên ĐLTT)`, "Ch. III §2.2 Nhận xét", R`$x,z$ không tỉ lệ ⇒ PTTT $\iff y=ax+cz$. Tọa độ 1: $a=\alpha$; tọa độ 4: $a=3$ ⇒ $\alpha=3$. Tọa độ 2: $2a+c=1$ ⇒ $c=-5$. Tọa độ 3: $a\alpha+c\beta=2$ ⇒ $9-5\beta=2$ ⇒ $\beta=\frac75$. Hệ thức có ngay: $y=3x-5z$.`, "≈ 2 phút") +
      BEST(R`<b>Cách 3</b>: nhìn $z$ có hai tọa độ 0 (thứ 1 và 4) ⇒ hai tọa độ đó chỉ chứa $a$ ⇒ ra $\alpha$ ngay; được luôn hệ thức đề hỏi. Quy tắc: $k$ vector trong $K^n$ với $k\lt n$ ⇒ chọn $k-1$ vector hiển nhiên ĐLTT, viết vector còn lại theo chúng.`) +
      MEO(R`Chọn tọa độ có nhiều số 0 để giải trước; tọa độ còn lại để thử.`, R`Bẫy Cách 1: chỉ <b>một</b> định thức con bằng 0 là chưa đủ — phải tất cả (hoặc dùng định thức con bao quanh).`, R`Thử: $y-3x+5z=(3-3,\ 1-6+5,\ 2-9+7,\ 3-3)=O$ ✔.`),
    e9: K(1, "Định nghĩa: gom hệ số theo $e_1,e_2,e_3$", "Ch. III §2.2", R`Giả sử tổ hợp bằng $O$, gom hệ số, dùng $e_i$ ĐLTT ⇒ hệ thuần nhất 3 ẩn $\lambda_i$; chỉ có nghiệm 0 ⇒ ĐLTT. a) tam giác, giải ngược; b) cộng 3 phương trình; c) đọc ngay $\lambda_1=0$ rồi $\lambda_2$, $\lambda_3$.`, "≈ 2 phút / ý") +
      K(2, "Định thức ma trận hệ số (tọa độ theo $e_1,e_2,e_3$)", R`Ch. III §2.5 · Ch. V §1.5`, R`Mỗi vector mới có tọa độ theo $(e_1,e_2,e_3)$; hệ mới ĐLTT $\iff$ ma trận tọa độ khả nghịch. Cột tọa độ: a) $\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$, $\det=1$; b) $\det=2$; c) $\det=-1$. Cả ba $\neq0$ ⇒ ĐLTT.`, "≈ 30 giây / ý") +
      K(3, R`Khôi phục lại $e_1,e_2,e_3$ (cùng không gian sinh 3 chiều)`, "Ch. III §1.3, Mệnh đề 2.4", R`Nếu mỗi $e_i$ biểu diễn được qua hệ mới thì hệ mới sinh ra $W=L(e_1,e_2,e_3)$, $\dim W=3$; 3 vector sinh ra không gian 3 chiều ⇒ ĐLTT. b) $e_1=\frac12[(e_1+e_2)-(e_2+e_3)+(e_3+e_1)]$; c) $e_3$, $e_1=(e_1+e_3)-e_3$, $e_2=(e_1+e_2)-e_1$.`, "≈ 1 phút / ý") +
      BEST(R`Thi tự luận: Cách 1 cho ý a), c) (hệ gần như tam giác, đọc ngay); ý b) cộng ba phương trình. Cách 2 để <b>kiểm nhanh</b> trước khi viết (và là cách duy nhất hợp lý khi hệ số lộn xộn).`) +
      MEO(R`Mẹo b): hệ “vòng” $e_1+e_2,\dots,e_n+e_1$ có định thức $1+(-1)^{n+1}$ ⇒ ĐLTT khi $n$ lẻ, PTTT khi $n$ chẵn (với $n=4$: $(e_1+e_2)-(e_2+e_3)+(e_3+e_4)-(e_4+e_1)=O$).`, R`Bẫy: không có tọa độ số ⇒ đừng “giả sử $e_i$ là cơ sở chính tắc” mà không nói — hãy nói “làm việc theo tọa độ trong cơ sở $(e_1,e_2,e_3)$ của $L(e_1,e_2,e_3)$”.`),
    e10: DET10.det + DET10.gauss + DET10.bieu +
      BEST(R`<b>Cách 1</b>: 3 vector trong không gian 3 chiều ⇒ một định thức cấp 3 (Sarrus hoặc khai triển) ⇒ $m\neq-\frac35$. Dưới 2 phút.`) +
      MEO(R`Ghi rõ thứ tự cơ sở khi lấy tọa độ; định thức không đổi khi chuyển vị nên xếp dòng hay cột đều được.`, R`Bẫy: đề hỏi ĐLTT ⇒ đáp số là “$m\neq\dots$”, không phải “$m=\dots$”.`),
    e11: H(R`Chiều thuận`) +
      K(1, R`Trực tiếp: $y\in L(x,y)=L(x,z)$`, "Ch. III §1.3, §2.2", R`$y=\alpha x+\beta z$ ⇒ $\alpha x+(-1)y+\beta z=O$ với hệ số $-1\neq0$ ⇒ PTTT.`, "≈ 1 phút") +
      K(2, "Phản chứng", "Ch. III §2.2 Nhận xét", R`Giả sử $x,y,z$ ĐLTT. Khi đó $z\notin L(x,y)$ (nếu không, $z$ là tổ hợp của $x,y$ ⇒ PTTT). Nhưng $z\in L(x,z)=L(x,y)$ — mâu thuẫn.`, "≈ 1 phút") +
      H(R`Điều ngược lại: sai — hai phản ví dụ`) +
      K(3, R`Phản ví dụ trong $\mathbb R^2$`, "Ch. III Mệnh đề 2.4 ii", R`$x=(1,0)$, $y=(2,0)$, $z=(0,1)$: PTTT (3 vector trong $\mathbb R^2$), $L(x,y)$ là trục hoành, $L(x,z)=\mathbb R^2$.`, "≈ 1 phút") +
      K(4, R`Phản ví dụ “rẻ nhất”: $x=O$`, "Ch. III §2.2 Nhận xét (hệ chứa $O$ thì PTTT)", R`$x=O$, $y=(1,0)$, $z=(0,1)$: hệ chứa $O$ ⇒ PTTT; $L(O,y)$ là trục hoành $\neq L(O,z)$ là trục tung.`, "≈ 30 giây") +
      BEST(R`Bài chứng minh thuần lý thuyết — chỉ có một ý tưởng: “$y$ nằm trong $L(x,z)$”. Trình bày <b>Cách 1</b> (3 dòng). Phản ví dụ: Cách 3 hoặc 4, nhớ kiểm cả hai điều: hệ PTTT <b>và</b> hai không gian sinh khác nhau.`) +
      MEO(R`PTTT chỉ nói “có <b>một</b> vector thừa” — chưa nói vector nào thừa; muốn $L(x,y)=L(x,z)$ cần $y\in L(x,z)$ <b>và</b> $z\in L(x,y)$.`, R`Phản ví dụ nên chọn trong $\mathbb R^2$ với vector chính tắc — vẽ được, không tính toán.`),
    e12: K(1, "Hai bao hàm ngược chiều", "Ch. III §1.3 ($L$ là không gian con bé nhất)", R`$\varphi_0=\psi_0$, $\varphi_1=\psi_1$, $\varphi_2=\cos2x=2\psi_2-\psi_0$ ⇒ $L(\varphi)\subset L(\psi)$. $\psi_2=\cos^2x=\frac12\varphi_0+\frac12\varphi_2$ ⇒ $L(\psi)\subset L(\varphi)$.`, "≈ 3 phút") +
      K(2, "Ma trận chuyển khả nghịch", R`Ch. III §2.5 · Ch. II §2.4`, R`$(\varphi_0,\varphi_1,\varphi_2)=(\psi_0,\psi_1,\psi_2)T$, $T=\begin{pmatrix}1&0&-1\\0&1&0\\0&0&2\end{pmatrix}$, $\det T=2\neq0$ ⇒ $T$ khả nghịch ⇒ mỗi $\psi_j$ là tổ hợp các $\varphi_i$ (cột của $T^{-1}$) ⇒ hai không gian sinh bằng nhau.`, "≈ 2 phút") +
      K(3, "Một bao hàm + số chiều", "Ch. III §2.3, Mệnh đề 2.4 (v)", R`$L(\varphi)\subset L(\psi)$; nếu biết $1,\cos x,\cos2x$ ĐLTT thì $\dim L(\varphi)=3\ge\dim L(\psi)$ ⇒ bằng nhau. Phải chứng minh thêm ĐLTT ⇒ <b>dài hơn</b>, chỉ nên biết.`, "≈ 5 phút") +
      BEST(R`<b>Cách 1</b>: chỉ cần một công thức nhân đôi $\cos2x=2\cos^2x-1$, viết theo hai chiều. Quy tắc: chứng minh $L(A)=L(B)$ ⇒ “mỗi phần tử của $A$ thuộc $L(B)$ và ngược lại”.`) +
      MEO(R`Phần tử giống nhau ở hai hệ ($\varphi_0=\psi_0$, $\varphi_1=\psi_1$) chỉ cần nói một câu.`, R`Bẫy: chỉ chứng minh một chiều rồi kết luận bằng nhau là thiếu.`),
    e13: H(R`a) $e^x,e^{2x},e^{3x}$ — xem dạng 7`) +
      K(1, "Chia $e^x$ rồi đạo hàm (khử dần)", "Ch. III §1.1 · đạo hàm", R`$\alpha+\beta e^x+\gamma e^{2x}=0$ ⇒ đạo hàm, chia, đạo hàm ⇒ $\gamma=\beta=\alpha=0$.`, "≈ 3 phút") +
      K(2, R`$t=e^x$: đa thức bậc 3 có vô số nghiệm`, "Ch. 0 §3.5", R`$\alpha t+\beta t^2+\gamma t^3=0$ với mọi $t\in[e^a,e^b]$ ⇒ mọi hệ số 0.`, "≈ 1 phút") +
      H(R`b) $\sin x,\cos x,e^x$`) +
      K(3, "Đạo hàm hai lần để khử $\\sin,\\cos$", "Ch. III §1.1 · đạo hàm", R`(1) $\alpha\sin x+\beta\cos x+\gamma e^x=0$; đạo hàm 2 lần: (2) $-\alpha\sin x-\beta\cos x+\gamma e^x=0$; (1)+(2): $\gamma=0$. Còn $\alpha\sin x+\beta\cos x=0$ và (đạo hàm) $\alpha\cos x-\beta\sin x=0$: hệ ẩn $(\alpha,\beta)$ có định thức $-\sin^2x-\cos^2x=-1\neq0$ ⇒ $\alpha=\beta=0$ (Cramer, Ch. V §4.2) — hoặc bình phương rồi cộng như lời giải.`, "≈ 4 phút") +
      K(4, "Định thức Wronski", "Ch. V §4.6", R`a) $W=2e^{6x}\neq0$; b) $W=\begin{vmatrix}\sin x&\cos x&e^x\\\cos x&-\sin x&e^x\\-\sin x&-\cos x&e^x\end{vmatrix}=-2e^x\neq0$ ⇒ ĐLTT.`, "≈ 3 phút / ý") +
      BEST(R`a) Cách 2 (đổi biến) hoặc Cách 1. b) Cách 3 — đạo hàm hai lần khử ngay cặp $\sin,\cos$. Wronski (Cách 4) để kiểm nhanh trên giấy nháp.`) +
      MEO(R`Bẫy: <b>không</b> được thay $x=0$, $x=\frac\pi2$ trừ khi chúng thuộc $[a,b]$ — đề cho đoạn tùy ý.`, R`Bẫy: không cho $x\to+\infty$ trong $C[a,b]$.`, R`Cặp $\sin x,\cos x$: đạo hàm hai lần đổi dấu cả hai — cộng với đẳng thức ban đầu là khử sạch.`),
    e14: K(1, "Khử ẩn trong hệ $2\\times2$", "Ch. III §2.2, Mệnh đề 2.4 iii · lớp 10", R`$x(a,b)+y(c,d)=O$: $d\cdot$PT1$-c\cdot$PT2 ⇒ $(ad-bc)x=0$; tương tự $(ad-bc)y=0$. (⇐) $ad-bc\neq0$ ⇒ $x=y=0$ ⇒ ĐLTT ⇒ cơ sở. (⇒) nếu $ad-bc=0$ chỉ ra nghiệm khác 0: $(d,-b)$, hoặc $(c,-a)$, hoặc $(1,1)$ khi mọi số bằng 0.`, "≈ 5 phút") +
      K(2, "Tỉ lệ tọa độ: hai vector PTTT ⇔ cùng phương", "Ch. III §2.2 Nhận xét · Ch. I", R`Hai vector PTTT $\iff$ một vector là bội của vector kia. Nếu $(c,d)=k(a,b)$ thì $ad-bc=a\cdot kb-b\cdot ka=0$; ngược lại nếu $ad=bc$ và $(a,b)\neq O$, giả sử $a\neq0$: $(c,d)=\frac ca(a,b)$ vì $d=\frac{cb}a$. Phải xét trường hợp $(a,b)=O$.`, "≈ 4 phút") +
      K(3, "Định thức / tích có hướng", "Ch. V §1.5 · Ch. I §3.6", R`$\begin{vmatrix}a&c\\b&d\end{vmatrix}=ad-bc$; hai vector trong $K^2$ ĐLTT $\iff\det\neq0$. Hình học: $(a,b,0)\times(c,d,0)=(0,0,ad-bc)$ — bằng 0 $\iff$ cùng phương. Gọn nhưng <b>dùng kết quả tổng quát</b> chứa chính bài này, nên chỉ ghi được khi đề cho phép dùng Ch. V.`, "≈ 1 phút") +
      BEST(R`Bài chứng minh: trình bày <b>Cách 1</b> (đúng tinh thần Chương III, không viện dẫn Ch. V). Cách 2 ngắn hơn nhưng nhiều trường hợp; Cách 3 dùng để nhớ kết quả.`) +
      MEO(R`Luôn nói câu then chốt: trong không gian 2 chiều, 2 vector là cơ sở $\iff$ ĐLTT (Mệnh đề 2.4 iii) — khỏi kiểm hệ sinh.`, R`Bẫy chiều (⇒): nghiệm $(d,-b)$ có thể bằng $(0,0)$ — phải có phương án dự phòng.`),
    e15: H(R`a) cơ sở chính tắc: $x_{\mathcal B}=(1,2,3)$ — đọc ngay`) +
      H(R`b) $e_1=(1,1,1)$, $e_2=(1,1,2)$, $e_3=(1,2,3)$, $x=(6,9,14)$`) +
      K(1, R`Gauss–Jordan trên $(e_1\ e_2\ e_3\mid x)$`, "Ch. III §2.5 sơ đồ · Ch. II §3.5", R`Một lần khử làm hai việc: vế trái về $I_3$ (hạng 3 ⇒ cơ sở) và cột cuối thành tọa độ $(1,2,3)$.`, "≈ 4 phút") +
      K(2, "Định thức + Cramer", "Ch. V §1.5, §4.2", R`$\det(e_1,e_2,e_3)=-1\neq0$ ⇒ cơ sở. Cramer: thay cột $j$ bằng $x$ được các định thức $-1,-2,-3$ ⇒ $x_{\mathcal B}=(1,2,3)$. Bốn định thức cấp 3 ⇒ chậm hơn.`, "≈ 6 phút") +
      K(3, R`Ma trận nghịch đảo $P^{-1}x$`, "Ch. II §2.4, §3.7", R`$P=(e_1\ e_2\ e_3)$, $P^{-1}=\begin{pmatrix}1&1&-1\\1&-2&1\\-1&1&0\end{pmatrix}$, $P^{-1}x=(1,2,3)$. Tính $P^{-1}$ là thừa nếu chỉ cần một vector.`, "≈ 7 phút") +
      BEST(R`<b>Cách 1</b> (Gauss–Jordan trên ma trận mở rộng): vừa chứng minh cơ sở vừa ra tọa độ, không tính $P^{-1}$. Cách 3 chỉ lợi khi phải tìm tọa độ của <b>nhiều</b> vector.`) +
      MEO(R`Xếp $e_i$ thành <b>cột</b>; thử lại $1e_1+2e_2+3e_3=(6,9,14)$ trong 20 giây.`, R`Đổi chỗ hai dòng khi trụ bằng 0 (ở đây $D_2\leftrightarrow D_3$) — được phép, không ảnh hưởng nghiệm.`),
    e16: K(1, R`Gauss trên ma trận mở rộng $4\times5$ rồi thế ngược`, "Ch. III §2.5 · Ch. II §3.5", R`Khử ra 4 trụ (hạng 4 ⇒ cơ sở), dòng cuối $(0,0,0,-1\mid-2)$; thế ngược $x_4=2$, $x_3=1$, $x_2=2$, $x_1=0$.`, "≈ 7 phút") +
      K(2, "Định thức cấp 4 rồi giải hệ", "Ch. V §3.1–3.2", R`$\det(e_1,\dots,e_4)=2\neq0$ ⇒ cơ sở; nhưng tọa độ vẫn phải giải hệ (Cramer cần thêm 4 định thức cấp 4) ⇒ chậm gấp đôi.`, "≈ 15 phút") +
      BEST(R`<b>Cách 1</b> — với $n\ge4$ không bao giờ dùng Cramer. Một lần khử cho cả hai câu.`) +
      MEO(R`Thử lại bắt buộc: $0e_1+2e_2+e_3+2e_4=(7,14,-1,2)$ ✔.`, R`Chọn trụ là số 1 ở góc, khử cột 1 bằng các phép $D_i-kD_1$ với $k$ nguyên — tránh phân số.`),
    e17: K(1, "Khử Gauss theo dòng", "Ch. III §2.6 · Ch. II §2.9", R`$\{e_1,e_2\}$: không tỉ lệ ⇒ 2. $\{e_1,e_2,e_3\}$: sau khử hai dòng $(0,2,-1,-1)$ trùng nhau ⇒ 2. $\{e_2,e_3,e_4\}$: còn $(0,-4,2,2)$, $(0,0,0,-1)$ ⇒ 3.`, "≈ 5 phút") +
      K(2, "Định thức con", "Ch. V §4.3", R`$\{e_1,e_2,e_3\}$: cả 4 định thức con cấp 3 bằng 0, có định thức con cấp 2 $\neq0$ ⇒ hạng 2. $\{e_2,e_3,e_4\}$: định thức con dòng tọa độ 1, 2, 4 bằng $4\neq0$ ⇒ hạng 3.`, "≈ 5 phút") +
      K(3, "Tìm quan hệ bằng mắt", "Ch. III §2.2, §2.6", R`$e_3=2e_1+e_2$ (thử: $(2+1,0+2,4+1,2+0)$ ✔) ⇒ hạng$\{e_1,e_2,e_3\}=2$ và $L(e_1,e_2,e_3)=L(e_1,e_2)$. Thử $e_4=ae_1+be_2$: tọa độ 2 cho $b=3$, tọa độ 1 cho $a=3$, nhưng tọa độ 4 cần $a=2$ ⇒ $e_4\notin L(e_1,e_2)=L(e_2,e_3)$ ⇒ hạng$\{e_2,e_3,e_4\}=3$.`, "≈ 3 phút") +
      BEST(R`Cách 3 khi thấy tọa độ 0 (tọa độ 2 của $e_1$ bằng 0, tọa độ 4 của $e_2$ bằng 0 ⇒ đọc hệ số ngay); Cách 1 để trình bày chắc chắn. b) dùng luôn quan hệ $e_3=2e_1+e_2$: cơ sở $\{e_1,e_2\}$, $\dim=2$ cho cả hai không gian.`) +
      MEO(R`Hạng của hệ 2 vector: chỉ cần xem có tỉ lệ không.`, R`Bẫy: cơ sở của $L$ lấy từ <b>các dòng khác 0 sau khử</b> hoặc từ <b>các vector gốc</b> ứng với trụ — cả hai đều đúng; đừng lấy dòng đã khử nhưng nói là “vector gốc”.`),
    e18: K(1, R`8 tiên đề từ tính chất phép toán ma trận + cơ sở $E_{ij}$`, "Ch. II §2.1–2.2 · Ch. III §1.1, §2.2–2.3", R`Tám tính chất cộng/nhân số của ma trận (Ch. II) chính là (V1)–(V8). $A=\sum a_{ij}E_{ij}$ (hệ sinh); $\sum\lambda_{ij}E_{ij}=O\Rightarrow\lambda_{ij}=0$ (ĐLTT) ⇒ cơ sở $mn$ phần tử ⇒ $\dim=mn$.`, "≈ 6 phút") +
      K(2, R`Đồng nhất với $K^{mn}$ (đọc ma trận theo dòng)`, "Ch. III §2.5 Nhận xét · Ch. IV §1.5 (đẳng cấu)", R`Ánh xạ $A\mapsto(a_{11},\dots,a_{1n},a_{21},\dots,a_{mn})$ là song ánh, giữ phép cộng và nhân số (vì phép toán ma trận theo từng phần tử) ⇒ $Mat_K(m,n)\cong K^{mn}$; cơ sở chính tắc của $K^{mn}$ ứng với $\{E_{ij}\}$ ⇒ $\dim=mn$.`, "≈ 3 phút") +
      BEST(R`Đề “chứng minh … tìm một cơ sở” ⇒ <b>Cách 1</b>, vì phải viết ra cơ sở $\{E_{ij}\}$ và chứng minh hệ sinh + ĐLTT. Cách 2 là cái nhìn đúng để nhớ: ma trận $m\times n$ chỉ là $mn$ số xếp thành bảng.`) +
      MEO(R`Định nghĩa $E_{ij}$ rõ ràng: phần tử $(i,j)$ bằng 1, còn lại 0. Ví dụ $m=n=2$: 4 ma trận.`, R`Bài 19 dùng ngay kết quả này: $\dim Mat_K(n)=n^2$.`)
  };
})();
