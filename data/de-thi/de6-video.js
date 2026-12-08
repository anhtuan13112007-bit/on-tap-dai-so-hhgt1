/* BÀI TẬP MẪU — VIDEO GIẢI CHI TIẾT ĐỀ SỐ 6 */
(function () {
  const R = String.raw;
  const E = window.DSTT.exams.find((e) => e.id === 6);
  const Q = (i) => '<div class="box q"><span class="lbl">Câu ' + E.q[i].n + " · " + E.q[i].pts + " điểm</span>" + E.q[i].q + "</div>";
  const T = (n, t) => '<div class="step"><b class="n">' + n + "</b><span>" + t + "</span></div>";
  const RB = (i) => '<table class="mini">' + E.q[i].rubric.map((r) => "<tr><td>" + r[0] + "</td><td><b>" + r[1] + "</b></td></tr>").join("") + "</table>";
  E.video = {
    id: "de6", title: "Giải chi tiết Đề số 6", icon: "🎬",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Cấu trúc đề và chiến lược 90 phút", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Đề số 6 — 90 phút, 6 câu, 10 điểm</h3><div class="chips"><span class="chip c1">Câu 1 · Chương 5 · 1,5đ</span><span class="chip c2">Câu 2 · Chương 3 · 2đ</span><span class="chip c3">Câu 3 · Chương 4 · 1,5đ</span><span class="chip c4">Câu 4 · Chương 1 · 1,5đ</span><span class="chip c5">Câu 5 · Chương 0 · 1,5đ</span><span class="chip c1">Câu 6 · Chương 2 · 2đ</span></div>`,
            say: "Chào em, hôm nay ta giải thật chậm đề số sáu: sáu câu, chín mươi phút, mười điểm. Câu một chương năm, định thức, một rưỡi điểm. Câu hai chương ba, không gian vectơ, hai điểm. Câu ba chương bốn, không gian đối ngẫu, một rưỡi điểm. Câu bốn chương một, hình học giải tích, một rưỡi điểm. Câu năm chương không, đa thức, một rưỡi điểm. Câu sáu chương hai, ma trận, hai điểm." },
          { html: R`<div class="callout"><b>Cách dùng video:</b> mỗi câu có 4 phần — đọc đề · nhận diện dạng · giải từng bước · thang điểm và bẫy. Ở phần giải, video <b>dừng</b> cho em tự làm trước rồi mới đối chiếu.</div>`,
            say: "Mỗi câu gồm bốn phần: đọc đề, nhận diện dạng bài, giải từng bước, rồi thang điểm và bẫy hay gặp. Ở phần giải, mình sẽ dừng lại để em tự làm trước. Em đừng bỏ qua phần tự làm nhé." }
        ]},
        { title: "Phân bổ thời gian", kind: "summary", steps: [
          { html: R`<h3>Gợi ý chia 90 phút</h3><table class="mini"><tr><td>Câu 1 (1,5đ)</td><td><b>13 phút</b></td></tr><tr><td>Câu 2 (2đ)</td><td><b>17 phút</b></td></tr><tr><td>Câu 3 (1,5đ)</td><td><b>13 phút</b></td></tr><tr><td>Câu 4 (1,5đ)</td><td><b>13 phút</b></td></tr><tr><td>Câu 5 (1,5đ)</td><td><b>12 phút</b></td></tr><tr><td>Câu 6 (2đ)</td><td><b>17 phút</b></td></tr><tr><td>Soát lại</td><td><b>5 phút</b></td></tr></table>`,
            say: "Gợi ý chia thời gian. Mỗi điểm khoảng tám rưỡi phút. Câu hai điểm làm trong mười bảy phút, câu một rưỡi điểm làm trong mười hai đến mười ba phút, và chừa năm phút cuối để soát lại. Tổng là chín mươi phút. Nếu bí một câu quá mười phút so với kế hoạch, em hãy sang câu khác, quay lại sau." },
          { html: R`<div class="box warn"><span class="lbl">Nguyên tắc</span>① Làm câu chắc điểm trước. ② Luôn <b>thử lại</b> đáp số (thay vào đề). ③ Trình bày rõ từng bước — thang điểm chấm theo bước.</div>`,
            say: "Ba nguyên tắc. Một, làm trước những câu em chắc chắn. Hai, luôn thử lại đáp số bằng cách thay vào đề, chỉ mất một phút mà tránh được nhiều lỗi tính toán. Ba, trình bày rõ từng bước, vì thang điểm chấm theo từng bước chứ không chỉ chấm đáp số." }
        ]}
      ]},

      /* ================= CÂU 1 ================= */
      { sec: "Câu 1", title: "Phương trình định thức, định thức cấp n hai tham số", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(0),
            say: "Câu một, một rưỡi điểm. Ý a: giải phương trình định thức cấp bốn, dòng một là một, x, x bình, x ba, ba dòng sau là một, một, một, một; một, hai, bốn, tám; một, ba, chín, hai mươi bảy. Ý b: với a khác b, tính định thức cấp n có x trên đường chéo, a ở phía trên, b ở phía dưới." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 2.1–2.2</span>Định thức bằng 0 khi có hai dòng (cột) bằng nhau. $\det{}^tM=\det M$. Định thức tuyến tính theo từng cột.</div><div class="box thm"><span class="lbl">Mục 3.2</span>Khai triển theo dòng/cột. Ma trận tam giác: định thức = tích đường chéo.</div><div class="callout"><b>Ý tưởng a):</b> vế trái là <b>đa thức</b> theo $x$; tìm nghiệm bằng cách cho hai dòng bằng nhau. <b>b):</b> tách cột cuối để có truy hồi, rồi dùng chuyển vị để có công thức thứ hai.</div>`,
            say: "Kiến thức cần dùng. Định thức bằng không khi có hai dòng bằng nhau; định thức của ma trận chuyển vị bằng định thức của ma trận; định thức tuyến tính theo từng cột; ma trận tam giác có định thức bằng tích đường chéo. Ý a: vế trái là một đa thức theo x, tìm nghiệm bằng cách cho hai dòng bằng nhau. Ý b: tách cột cuối để có hệ thức truy hồi, rồi dùng chuyển vị để có công thức thứ hai." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> vế trái là đa thức bậc mấy theo $x$? Thay $x=1,2,3$ thì sao?</div>`,
            say: "Em dừng lại và tự làm ý a. Gợi ý: khai triển theo dòng một, xem vế trái là đa thức bậc mấy theo x; rồi thử thay x bằng một, hai, ba xem có gì đặc biệt.", wait: 120 },
          { html: T(1, R`Khai triển theo dòng 1: vế trái $=c_0+c_1x+c_2x^2+c_3x^3$ — đa thức bậc $\le3$. Hệ số của $x^3$ (vị trí $(1,4)$, dấu $-$):`) + R`$$c_3=(-1)^{1+4}\begin{vmatrix}1&1&1\\1&2&4\\1&3&9\end{vmatrix}$$`,
            say: "Bước một: khai triển theo dòng một, vế trái là đa thức bậc không quá ba theo x. Hệ số của x ba nằm ở vị trí dòng một cột bốn, dấu là trừ một mũ năm, tức trừ, nhân định thức con bỏ dòng một cột bốn." },
          { html: T(2, R`Sarrus:`) + R`$$\begin{vmatrix}1&1&1\\1&2&4\\1&3&9\end{vmatrix}=18+4+3-2-12-9=2\ \Rightarrow\ c_3=-2$$`,
            say: "Bước hai: tính định thức ba nhân ba bằng quy tắc Sarrus. Ba tích theo đường chéo chính: mười tám, bốn, ba. Ba tích theo đường chéo phụ: hai, mười hai, chín. Hiệu bằng hai. Vậy hệ số c ba bằng trừ hai, khác không, nên vế trái đúng là đa thức bậc ba." },
          { html: T(3, R`$x=1$: dòng 1 $=(1,1,1,1)$ trùng dòng 2 ⇒ định thức $=0$. $x=2$: dòng 1 $=(1,2,4,8)$ trùng dòng 3. $x=3$: trùng dòng 4.`),
            say: "Bước ba: thay x bằng một, dòng một thành một, một, một, một, trùng dòng hai, nên định thức bằng không. Thay x bằng hai, dòng một trùng dòng ba. Thay x bằng ba, dòng một trùng dòng bốn. Vậy một, hai, ba đều là nghiệm của đa thức." },
          { html: T(4, R`Đa thức bậc 3 hệ số cao nhất $-2$ có đủ 3 nghiệm $1,2,3$:`) + R`$$\text{vế trái}=-2(x-1)(x-2)(x-3)$$` + R`<div class="box ok"><span class="lbl">Kết luận a)</span>$x\in\{1;\,2;\,3\}$.</div>`,
            say: "Bước bốn: đa thức bậc ba có ba nghiệm là một, hai, ba và hệ số cao nhất trừ hai, nên bằng trừ hai nhân x trừ một, x trừ hai, x trừ ba. Phương trình bằng không có đúng ba nghiệm là một, hai, ba. Đây cũng chính là công thức Vandermonde." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> tách cột cuối $(a,\dots,a,x)^T$ thành tổng hai cột. Thu được hệ thức truy hồi nào?</div>`,
            say: "Ý b. Em dừng lại, thử tách cột cuối thành tổng hai cột và xem ta được hệ thức truy hồi nào.", wait: 30 },
          { html: T(5, R`Tách cột $n$: $(a,\dots,a,x)^T=(a,\dots,a,a)^T+(0,\dots,0,x-a)^T$. Theo tính tuyến tính theo cột:`) + R`$$D_n=\Delta_n+(x-a)\,D_{n-1}$$` + R`(định thức thứ hai khai triển theo cột cuối, còn lại $D_{n-1}$; $\Delta_n$ là định thức có cột cuối toàn $a$).`,
            say: "Bước năm: tách cột cuối, a, a, đến x, thành tổng của cột toàn a và cột không, không, đến x trừ a. Theo tính tuyến tính theo cột, D n bằng Delta n cộng định thức thứ hai. Định thức thứ hai khai triển theo cột cuối, chỉ còn phần tử x trừ a nhân D n trừ một." },
          { html: T(6, R`Trong $\Delta_n$ lấy $D_i-D_n$ với $i\lt n$. Dòng $n$ là $(b,\dots,b,a)$ nên dòng mới $i$: các vị trí $j\lt i$ bằng $0$; $j=i$ bằng $x-b$; $i\lt j\lt n$ bằng $a-b$; vị trí cuối bằng $a-a=0$.`),
            say: "Bước sáu: trong Delta n, lấy mỗi dòng i nhỏ hơn n trừ đi dòng n. Dòng n là b, b, đến b, a. Dòng mới i có các vị trí trước i bằng b trừ b bằng không; vị trí i bằng x trừ b; các vị trí sau i bằng a trừ b; và vị trí cuối bằng a trừ a bằng không." },
          { html: T(7, R`Cột cuối chỉ còn $a$ ở dòng $n$; khai triển theo cột cuối, định thức con là tam giác trên cấp $n-1$ có đường chéo $x-b$:`) + R`$$\Delta_n=a\,(x-b)^{n-1}\quad\Rightarrow\quad D_n=(x-a)D_{n-1}+a(x-b)^{n-1}\ \ (1)$$`,
            say: "Bước bảy: cột cuối bây giờ chỉ còn số a ở dòng cuối. Khai triển theo cột cuối, định thức con là ma trận tam giác trên cấp n trừ một với đường chéo toàn x trừ b. Vậy Delta n bằng a nhân x trừ b mũ n trừ một. Ta được hệ thức một: D n bằng x trừ a nhân D n trừ một, cộng a nhân x trừ b mũ n trừ một." },
          { html: T(8, R`Chuyển vị: ma trận có $b$ ở trên, $a$ ở dưới, và $\det{}^tM=\det M$ (mục 2.1). Đổi vai $a\leftrightarrow b$ trong $(1)$:`) + R`$$D_n=(x-b)D_{n-1}+b(x-a)^{n-1}\ \ (2)$$`,
            say: "Bước tám: lấy ma trận chuyển vị. Nó có b ở phía trên và a ở phía dưới, mà định thức không đổi khi chuyển vị. Như vậy trong hệ thức một ta chỉ việc đổi vai trò của a và b, được hệ thức hai: D n bằng x trừ b nhân D n trừ một, cộng b nhân x trừ a mũ n trừ một." },
          { html: T(9, R`Nhân $(1)$ với $(x-b)$, $(2)$ với $(x-a)$ rồi trừ — số hạng $D_{n-1}$ triệt tiêu:`) + R`$$(x-b)D_n-(x-a)D_n=a(x-b)^n-b(x-a)^n$$` + R`$$(a-b)D_n=a(x-b)^n-b(x-a)^n$$`,
            say: "Bước chín: nhân hệ thức một với x trừ b, nhân hệ thức hai với x trừ a, rồi trừ vế theo vế. Hai số hạng chứa D n trừ một giống nhau nên triệt tiêu. Vế trái là x trừ b trừ x trừ a, nhân D n, bằng a trừ b nhân D n. Vế phải là a nhân x trừ b mũ n, trừ b nhân x trừ a mũ n." },
          { html: T(10, R`Vì $a\neq b$ nên chia được:`) + R`$$D_n=\dfrac{a(x-b)^n-b(x-a)^n}{a-b}$$` + R`Kiểm tra $n=1$: $\frac{a(x-b)-b(x-a)}{a-b}=\frac{(a-b)x}{a-b}=x$ ✓. $n=2$: $\frac{a(x-b)^2-b(x-a)^2}{a-b}=x^2-ab$ ✓.`,
            say: "Bước cuối: vì a khác b nên chia hai vế cho a trừ b. Kiểm tra với n bằng một: tử bằng a x trừ a b trừ b x cộng a b, bằng a trừ b nhân x, chia a trừ b bằng x, đúng. Với n bằng hai: kết quả x bình trừ a b, đúng bằng định thức hai nhân hai x, a, b, x." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(0) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Ý a): quên chứng minh $c_3\neq0$ nên chưa chắc chỉ có 3 nghiệm. ② Ý b): quên chia cho $a-b$ (cần $a\neq b$). ③ Quên kiểm tra $n=1,2$.</div>`,
            say: "Thang điểm câu một, một rưỡi điểm. Câu a, lập luận đa thức bậc ba hoặc Vandermonde, ra ba nghiệm: nửa điểm. Tách cột và công thức truy hồi một: nửa điểm. Dùng chuyển vị để có công thức hai rồi khử ra D n: nửa điểm. Bẫy hay gặp: ở ý a quên chỉ ra hệ số bậc ba khác không nên chưa khẳng định chỉ có ba nghiệm; ở ý b quên điều kiện a khác b khi chia." }
        ]}
      ]},

      /* ================= CÂU 2 ================= */
      { sec: "Câu 2", title: "Không gian con của M₂(ℝ): giao, tổng, tổng trực tiếp", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(1),
            say: "Câu hai, hai điểm. Trong không gian các ma trận vuông cấp hai, W một là các ma trận đối xứng, W hai là các ma trận có vết bằng không. Ý a: chứng minh chúng là không gian con, tìm cơ sở và số chiều. Ý b: tìm cơ sở và số chiều của giao và của tổng, hỏi tổng có trực tiếp không. Ý c: với W ba là các ma trận phản đối xứng, chứng minh M hai của R bằng tổng trực tiếp của W một và W ba." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 3.1–3.2</span>$\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)$. Tổng trực tiếp $\iff W_1\cap W_2=\{0\}$. $M_2(\mathbb R)$ có cơ sở $E_{11},E_{12},E_{21},E_{22}$, $\dim=4$.</div><div class="callout"><b>Ý tưởng:</b> điều kiện $\,{}^tA=A$, $\operatorname{tr}A=0$ đều <b>tuyến tính</b> theo $A$ ⇒ không gian con. Viết ma trận tổng quát thỏa điều kiện rồi tách theo tham số tự do để lấy cơ sở.</div>`,
            say: "Kiến thức cần dùng, chương ba. Số chiều của tổng bằng tổng hai số chiều trừ số chiều của giao. Tổng là trực tiếp khi và chỉ khi giao chỉ gồm vectơ không. Không gian ma trận vuông cấp hai có bốn chiều, cơ sở E một một, E một hai, E hai một, E hai hai. Các điều kiện đối xứng và vết bằng không đều tuyến tính theo A nên cho không gian con; ta viết ma trận tổng quát rồi tách theo các tham số tự do để có cơ sở." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> chứng minh $W_1,W_2$ là không gian con; viết ma trận tổng quát của mỗi tập và tách theo tham số.</div>`,
            say: "Em dừng lại và tự làm ý a: chứng minh W một, W hai là không gian con, rồi viết ma trận tổng quát của mỗi tập và tách theo các tham số để tìm cơ sở. Khoảng hai phút.", wait: 120 },
          { html: T(1, R`$W_1$: $0\in W_1$; nếu $\,{}^tA=A$, $\,{}^tB=B$ thì $\,{}^t(\alpha A+\beta B)=\alpha{}^tA+\beta{}^tB=\alpha A+\beta B$ ⇒ $W_1$ là không gian con.`),
            say: "Bước một: ma trận không đối xứng nên thuộc W một. Nếu A và B đối xứng thì chuyển vị của alpha A cộng beta B bằng alpha nhân chuyển vị của A cộng beta nhân chuyển vị của B, bằng chính alpha A cộng beta B. Vậy W một là không gian con." },
          { html: T(2, R`$W_2$: $\operatorname{tr}0=0$; $\operatorname{tr}(\alpha A+\beta B)=\alpha\operatorname{tr}A+\beta\operatorname{tr}B=0$ ⇒ $W_2$ là không gian con (mục 1.2).`),
            say: "Bước hai: ma trận không có vết bằng không. Vết là ánh xạ tuyến tính nên vết của alpha A cộng beta B bằng alpha nhân vết A cộng beta nhân vết B, bằng không nếu A và B đều có vết bằng không. Vậy W hai cũng là không gian con." },
          { html: T(3, R`$A\in W_1\iff A=\begin{pmatrix}a&b\\b&d\end{pmatrix}=a\begin{pmatrix}1&0\\0&0\end{pmatrix}+b\begin{pmatrix}0&1\\1&0\end{pmatrix}+d\begin{pmatrix}0&0\\0&1\end{pmatrix}$.`) + R`Tổ hợp bằng $0\Rightarrow a=b=d=0$ ⇒ ĐLTT.`,
            say: "Bước ba: ma trận đối xứng cấp hai có dạng a, b, b, d. Tách theo ba tham số a, b, d: a nhân E một một, cộng b nhân E một hai cộng E hai một, cộng d nhân E hai hai. Ba ma trận này độc lập tuyến tính vì tổ hợp bằng không thì a, b, d đều bằng không." },
          { html: R`<div class="box ok"><span class="lbl">Cơ sở $W_1$</span>$\{E_{11},\ E_{12}+E_{21},\ E_{22}\}$, $\dim W_1=3$.</div>` + T(4, R`$A\in W_2\iff A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}=a(E_{11}-E_{22})+bE_{12}+cE_{21}$.`) + R`<div class="box ok"><span class="lbl">Cơ sở $W_2$</span>$\{E_{11}-E_{22},\ E_{12},\ E_{21}\}$, $\dim W_2=3$.</div>`,
            say: "Vậy W một có cơ sở gồm ba ma trận đó, số chiều bằng ba. Bước bốn: ma trận có vết bằng không có dạng a, b, c, trừ a, vì phần tử đường chéo thứ hai là số đối của phần tử thứ nhất. Tách theo a, b, c: a nhân E một một trừ E hai hai, cộng b E một hai, cộng c E hai một. Đó là cơ sở của W hai, số chiều bằng ba." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> $A\in W_1\cap W_2$ thỏa đồng thời hai điều kiện — ma trận có dạng gì?</div>`,
            say: "Ý b. Em dừng lại: ma trận vừa đối xứng vừa có vết bằng không có dạng gì? Từ đó suy ra cơ sở của giao.", wait: 30 },
          { html: T(5, R`Vừa đối xứng, vừa vết 0:`) + R`$$A=\begin{pmatrix}a&b\\b&-a\end{pmatrix}=a(E_{11}-E_{22})+b(E_{12}+E_{21})$$` + R`Cơ sở $\{E_{11}-E_{22},\ E_{12}+E_{21}\}$, $\dim(W_1\cap W_2)=2$.`,
            say: "Bước năm: ma trận vừa đối xứng vừa có vết bằng không có dạng a, b, b, trừ a. Tách ra: a nhân E một một trừ E hai hai, cộng b nhân E một hai cộng E hai một. Hai ma trận này độc lập, nên số chiều của giao bằng hai." },
          { html: T(6, R`Công thức số chiều (mục 3.2):`) + R`$$\dim(W_1+W_2)=3+3-2=4=\dim M_2(\mathbb R)\Rightarrow W_1+W_2=M_2(\mathbb R)$$`,
            say: "Bước sáu: theo công thức số chiều, số chiều của tổng bằng ba cộng ba trừ hai, bằng bốn. Mà không gian M hai của R cũng có bốn chiều, nên tổng W một cộng W hai chính là toàn bộ M hai của R, cơ sở là E một một, E một hai, E hai một, E hai hai." },
          { html: T(7, R`$W_1\cap W_2\neq\{0\}$ (chứa $E_{11}-E_{22}$) ⇒ tổng <b>không</b> là tổng trực tiếp (mục 3.1).`) + R`<div class="box ok"><span class="lbl">Kết luận b)</span>$\dim(W_1\cap W_2)=2$; $W_1+W_2=M_2(\mathbb R)$; không trực tiếp.</div>`,
            say: "Bước bảy: giao của W một và W hai khác không gian chỉ có vectơ không, vì chứa E một một trừ E hai hai. Vậy tổng này không phải là tổng trực tiếp. Điều này cũng khớp với số chiều: ba cộng ba bằng sáu lớn hơn bốn." },
          { html: T(8, R`Ý c): $W_3$ không gian con (như a). $\,{}^tA=-A\iff A=\begin{pmatrix}0&b\\-b&0\end{pmatrix}=b(E_{12}-E_{21})$ ⇒ $\dim W_3=1$.`),
            say: "Ý c. Bước tám: ma trận phản đối xứng có chuyển vị bằng ma trận đối, nên đường chéo bằng không và hai phần tử ngoài đường chéo đối nhau, dạng không, b, trừ b, không. Đó là b nhân E một hai trừ E hai một, nên W ba có số chiều bằng một." },
          { html: T(9, R`$A\in W_1\cap W_3\Rightarrow A={}^tA=-A\Rightarrow2A=0\Rightarrow A=0$. Vậy $W_1\cap W_3=\{0\}$, và $\dim(W_1+W_3)=3+1-0=4$ ⇒ $W_1+W_3=M_2(\mathbb R)$.`),
            say: "Bước chín: nếu A thuộc cả W một và W ba thì A bằng chuyển vị A bằng trừ A, suy ra hai A bằng không, nên A bằng không. Giao chỉ có ma trận không. Số chiều của tổng bằng ba cộng một trừ không, bằng bốn, nên W một cộng W ba bằng cả M hai của R." },
          { html: T(10, R`Kết luận: $M_2(\mathbb R)=W_1\oplus W_3$. Cụ thể mỗi ma trận phân tích duy nhất:`) + R`$$A=\underbrace{\tfrac12(A+{}^tA)}_{\in W_1}+\underbrace{\tfrac12(A-{}^tA)}_{\in W_3}$$`,
            say: "Bước cuối: vì giao bằng không và tổng là cả không gian nên M hai của R là tổng trực tiếp của W một và W ba. Cụ thể, mỗi ma trận A viết được duy nhất thành một nửa A cộng chuyển vị A, thuộc W một, cộng một nửa A trừ chuyển vị A, thuộc W ba. Đây là phân tích thành phần đối xứng và phản đối xứng quen thuộc." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(1) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Chỉ ghi “tuyến tính nên là không gian con” mà không chứng minh. ② Kết luận $W_1+W_2$ trực tiếp mà không xét giao (đã có $3+3\gt4$). ③ Ở ý c) quên chứng minh $\dim(W_1+W_3)=4$ hoặc quên giao bằng $\{0\}$.</div>`,
            say: "Thang điểm câu hai, hai điểm. Chứng minh W một, W hai là không gian con: một phần tư điểm. Cơ sở và số chiều của W một, W hai: nửa điểm. Giao, tổng và kết luận không trực tiếp: ba phần tư điểm. Câu c: nửa điểm. Bẫy hay gặp: viết tổng hai số chiều bằng sáu rồi vội kết luận mà không xét giao; và ở câu c chỉ chứng minh giao bằng không mà quên số chiều của tổng." }
        ]}
      ]},

      /* ================= CÂU 3 ================= */
      { sec: "Câu 3", title: "Không gian đối ngẫu: cơ sở đối ngẫu", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(2),
            say: "Câu ba, một rưỡi điểm. Trong R ba cho cơ sở B gồm u một bằng một một không, u hai bằng không một một, u ba bằng một hai hai. Ý a: chứng minh B là cơ sở và tìm cơ sở đối ngẫu. Ý b: biểu diễn phiếm hàm phi của x y z bằng hai x trừ y cộng ba z theo cơ sở đối ngẫu. Ý c: tìm phiếm hàm psi thỏa psi của u một bằng một, psi của u hai bằng trừ một, psi của u ba bằng hai." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Mục 3.1–3.2</span>Phiếm hàm = ánh xạ tuyến tính $\mathbb R^3\to\mathbb R$. Cơ sở đối ngẫu $u_i^*$: $u_i^*(u_j)=\delta_{ij}$, tức $u_i^*$ = “lấy tọa độ thứ $i$ trong $\mathcal B$”.</div><div class="box thm"><span class="lbl">Biểu diễn</span>Mọi phiếm hàm: $\varphi=\sum_i\varphi(u_i)\,u_i^*$ (hai phiếm hàm bằng nhau khi bằng nhau trên một cơ sở).</div>`,
            say: "Kiến thức cần dùng, chương bốn, không gian đối ngẫu. Phiếm hàm là ánh xạ tuyến tính từ R ba vào R. Cơ sở đối ngẫu gồm các phiếm hàm u i sao thỏa u i sao của u j bằng một nếu i bằng j và bằng không nếu i khác j. Nói cách khác, u i sao lấy tọa độ thứ i trong cơ sở B. Mọi phiếm hàm phi viết được là tổng các giá trị phi của u i nhân u i sao." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> chứng minh cơ sở; giải $(x,y,z)=\alpha u_1+\beta u_2+\gamma u_3$ để đọc ra $u_1^*,u_2^*,u_3^*$.</div>`,
            say: "Em dừng lại và tự làm ý a. Chứng minh B là cơ sở, rồi giải x y z bằng alpha u một cộng beta u hai cộng gamma u ba. Các hệ số alpha, beta, gamma chính là ba phiếm hàm đối ngẫu. Em làm khoảng hai phút.", wait: 120 },
          { html: T(1, R`Khai triển $\det(u_1,u_2,u_3)$ theo dòng 1:`) + R`$$\begin{vmatrix}1&0&1\\1&1&2\\0&1&2\end{vmatrix}=1(2-2)-0+1(1-0)=1\neq0$$` + R`⇒ $\mathcal B$ là cơ sở.`,
            say: "Bước một: lập định thức với các cột u một, u hai, u ba và khai triển theo dòng một. Số một nhân hai trừ hai, bằng không; trừ không; cộng một nhân một trừ không, bằng một. Định thức bằng một, khác không, nên B là cơ sở." },
          { html: T(2, R`Giải $(x,y,z)=\alpha u_1+\beta u_2+\gamma u_3$ từng tọa độ:`) + R`$$\alpha+\gamma=x,\qquad \alpha+\beta+2\gamma=y,\qquad \beta+2\gamma=z$$`,
            say: "Bước hai: viết x y z bằng alpha u một cộng beta u hai cộng gamma u ba, so sánh từng tọa độ. Tọa độ thứ nhất: alpha cộng gamma bằng x. Tọa độ thứ hai: alpha cộng beta cộng hai gamma bằng y. Tọa độ thứ ba: beta cộng hai gamma bằng z." },
          { html: T(3, R`Phương trình 2 trừ phương trình 3:`) + R`$$\alpha=y-z$$`,
            say: "Bước ba: lấy phương trình hai trừ phương trình ba, beta và hai gamma bị triệt tiêu, chỉ còn alpha bằng y trừ z." },
          { html: T(4, R`Từ phương trình 1: $\gamma=x-\alpha=x-y+z$. Từ phương trình 3: $\beta=z-2\gamma$:`) + R`$$\beta=z-2(x-y+z)=-2x+2y-z$$`,
            say: "Bước bốn: từ phương trình một, gamma bằng x trừ alpha, bằng x trừ y cộng z. Từ phương trình ba, beta bằng z trừ hai gamma, bằng z trừ hai x cộng hai y trừ hai z, tức trừ hai x cộng hai y trừ z." },
          { html: T(5, R`Theo định nghĩa, $u_i^*$ lấy tọa độ thứ $i$:`) + R`$$u_1^*=y-z,\qquad u_2^*=-2x+2y-z,\qquad u_3^*=x-y+z$$`,
            say: "Bước năm: tọa độ của x y z trong cơ sở B là alpha, beta, gamma. Theo định nghĩa, u một sao bằng alpha, bằng y trừ z; u hai sao bằng beta, bằng trừ hai x cộng hai y trừ z; u ba sao bằng gamma, bằng x trừ y cộng z." },
          { html: T(6, R`Kiểm tra: bảng giá trị $u_i^*(u_j)$ phải là ma trận đơn vị:`) + R`<table class="mini"><tr><td></td><td>$u_1$</td><td>$u_2$</td><td>$u_3$</td></tr><tr><td>$u_1^*$</td><td>1</td><td>0</td><td>0</td></tr><tr><td>$u_2^*$</td><td>0</td><td>1</td><td>0</td></tr><tr><td>$u_3^*$</td><td>0</td><td>0</td><td>1</td></tr></table>`,
            say: "Bước sáu: kiểm tra. Ví dụ u một sao của u hai, với u hai bằng không một một: y trừ z bằng một trừ một bằng không. U hai sao của u ba, với u ba bằng một hai hai: trừ hai cộng bốn trừ hai bằng không. U ba sao của u ba: một trừ hai cộng hai bằng một. Các giá trị khác tính tương tự, bảng cho ra ma trận đơn vị, nên kết quả đúng." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> tính $\varphi(u_1),\varphi(u_2),\varphi(u_3)$ rồi dùng công thức biểu diễn.</div>`,
            say: "Ý b. Em dừng lại, tính giá trị phi tại ba vectơ cơ sở rồi dùng công thức biểu diễn.", wait: 30 },
          { html: T(7, R`$\varphi(x,y,z)=2x-y+3z$:`) + R`$$\varphi(u_1)=2-1+0=1,\quad\varphi(u_2)=0-1+3=2,\quad\varphi(u_3)=2-2+6=6$$`,
            say: "Bước bảy: phi của u một bằng hai nhân một trừ một cộng ba nhân không, bằng một. Phi của u hai bằng không trừ một cộng ba, bằng hai. Phi của u ba bằng hai trừ hai cộng sáu, bằng sáu." },
          { html: T(8, R`$\varphi=\varphi(u_1)u_1^*+\varphi(u_2)u_2^*+\varphi(u_3)u_3^*$ (hai phiếm hàm bằng nhau khi bằng nhau trên một cơ sở):`) + R`$$\varphi=u_1^*+2u_2^*+6u_3^*$$` + R`Thử: $(y-z)+2(-2x+2y-z)+6(x-y+z)=2x-y+3z$ ✓.`,
            say: "Bước tám: phi bằng một nhân u một sao, cộng hai nhân u hai sao, cộng sáu nhân u ba sao. Thử lại: y trừ z, cộng hai nhân trừ hai x cộng hai y trừ z, cộng sáu nhân x trừ y cộng z. Hệ số của x: trừ bốn cộng sáu bằng hai; của y: một cộng bốn trừ sáu bằng trừ một; của z: trừ một trừ hai cộng sáu bằng ba. Đúng bằng phi." },
          { html: T(9, R`Ý c): $\psi=\psi(u_1)u_1^*+\psi(u_2)u_2^*+\psi(u_3)u_3^*=u_1^*-u_2^*+2u_3^*$:`) + R`$$\psi(x,y,z)=(y-z)-(-2x+2y-z)+2(x-y+z)=4x-3y+2z$$`,
            say: "Ý c. Bước chín: phiếm hàm psi bằng một nhân u một sao, trừ một nhân u hai sao, cộng hai nhân u ba sao. Khai triển: y trừ z, cộng hai x trừ hai y cộng z, cộng hai x trừ hai y cộng hai z. Hệ số của x là bốn, của y là trừ ba, của z là hai. Vậy psi của x y z bằng bốn x trừ ba y cộng hai z." },
          { html: T(10, R`Thử: $\psi(u_1)=4-3=1$ ✓; $\psi(u_2)=-3+2=-1$ ✓; $\psi(u_3)=4-6+4=2$ ✓.`),
            say: "Bước cuối: thử lại. Psi của u một, với u một bằng một một không: bốn trừ ba bằng một. Psi của u hai bằng không một một: trừ ba cộng hai bằng trừ một. Psi của u ba bằng một hai hai: bốn trừ sáu cộng bốn bằng hai. Cả ba đúng với đề." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(2) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Nhầm $u_i^*$ với “tọa độ thứ $i$ trong cơ sở <b>chính tắc</b>”. ② Giải hệ sai dấu ở $\beta$. ③ Không kiểm tra $u_i^*(u_j)=\delta_{ij}$.</div>`,
            say: "Thang điểm câu ba, một rưỡi điểm. Chứng minh cơ sở: một phần tư điểm. Cơ sở đối ngẫu đúng: nửa điểm. Biểu diễn phi: một phần tư điểm. Tìm psi: nửa điểm. Bẫy hay gặp: nhầm u i sao là tọa độ trong cơ sở chính tắc thay vì trong cơ sở B; sai dấu khi giải beta; và không kiểm tra điều kiện u i sao của u j bằng delta i j, trong khi chỉ mất một phút." }
        ]}
      ]},

      /* ================= CÂU 4 ================= */
      { sec: "Câu 4", title: "Đường thẳng cắt hai đường thẳng chéo nhau", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(3),
            say: "Câu bốn, một rưỡi điểm. Cho hai đường thẳng d một và d hai dạng tham số như trên màn hình, và điểm M năm, không, một. Ý a: chứng minh d một, d hai chéo nhau, viết mặt phẳng P chứa d một và song song d hai. Ý b: viết đường thẳng Delta qua M cắt cả d một lẫn d hai. Ý c: viết đường thẳng song song với trục Oz và cắt cả d một lẫn d hai." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 3.6–3.7</span>Hai đường thẳng chéo nhau $\iff$ tích hỗn hợp $[\vec u_1,\vec u_2,\overrightarrow{A_1A_2}]\neq0$. Pháp tuyến mặt phẳng chứa $d_1$, song song $d_2$: $[\vec u_1,\vec u_2]$.</div><div class="box thm"><span class="lbl">Mục 4.1–4.3</span>Đường qua $M$ cắt $d_1$ và $d_2$: nằm trong mặt phẳng $(\alpha)$ qua $M$ chứa $d_1$; cắt $d_2$ tại $N=d_2\cap(\alpha)$; $\Delta=MN$.</div>`,
            say: "Kiến thức cần dùng. Hai đường thẳng chéo nhau khi và chỉ khi tích hỗn hợp của hai chỉ phương và vectơ nối hai điểm khác không. Mặt phẳng chứa d một và song song d hai có pháp tuyến là tích có hướng của hai chỉ phương. Ý b: đường thẳng qua M cắt d một nằm trong mặt phẳng anpha qua M chứa d một; muốn cắt d hai thì phải qua giao điểm N của d hai với anpha; vậy Delta là đường thẳng M N." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> đọc điểm và chỉ phương của $d_1,d_2$; tính tích hỗn hợp; viết $(P)$.</div>`,
            say: "Em dừng lại và tự làm ý a: đọc điểm và vectơ chỉ phương của hai đường thẳng, tính tích hỗn hợp để kiểm tra chéo nhau, rồi viết mặt phẳng P. Khoảng hai phút.", wait: 120 },
          { html: T(1, R`$d_1$ qua $A_1(1;0;3)$, $\vec u_1=(1;2;-1)$. $d_2$ qua $A_2(2;1;0)$, $\vec u_2=(1;-1;2)$.`),
            say: "Bước một: từ phương trình tham số, d một đi qua A một bằng một, không, ba với chỉ phương u một bằng một, hai, trừ một. Đường d hai đi qua A hai bằng hai, một, không với chỉ phương u hai bằng một, trừ một, hai." },
          { html: T(2, R`Tích có hướng:`) + R`$$[\vec u_1,\vec u_2]=\left(\begin{vmatrix}2&-1\\-1&2\end{vmatrix};\begin{vmatrix}-1&1\\2&1\end{vmatrix};\begin{vmatrix}1&2\\1&-1\end{vmatrix}\right)=(3;-3;-3)$$`,
            say: "Bước hai: tích có hướng của u một và u hai. Thành phần thứ nhất: hai nhân hai trừ trừ một nhân trừ một, bằng bốn trừ một bằng ba. Thành phần thứ hai: trừ một nhân một trừ một nhân hai, bằng trừ ba. Thành phần thứ ba: một nhân trừ một trừ hai nhân một, bằng trừ ba. Vậy ba, trừ ba, trừ ba." },
          { html: T(3, R`$\overrightarrow{A_1A_2}=(1;1;-3)$. Tích hỗn hợp:`) + R`$$3\cdot1+(-3)\cdot1+(-3)(-3)=3-3+9=9\neq0\ \Rightarrow\ d_1,d_2\text{ chéo nhau}$$`,
            say: "Bước ba: vectơ nối A một A hai bằng một, một, trừ ba. Tích hỗn hợp bằng tích vô hướng của ba, trừ ba, trừ ba với một, một, trừ ba: ba, trừ ba, cộng chín, bằng chín, khác không. Vậy d một và d hai chéo nhau." },
          { html: T(4, R`Pháp tuyến của $(P)$: $\frac13[\vec u_1,\vec u_2]=(1;-1;-1)$. $(P)$ qua $A_1$:`) + R`$$(x-1)-y-(z-3)=0\iff x-y-z+2=0$$` + R`<div class="box ok"><span class="lbl">Kết luận a)</span>Chéo nhau; $(P):\ x-y-z+2=0$. Thử $A_2$: $2-1-0+2=3\neq0$ ⇒ $d_2\not\subset(P)$, vậy $d_2\parallel(P)$ ✓.</div>`,
            say: "Bước bốn: mặt phẳng P chứa d một nên đi qua A một, và song song d hai nên nhận tích có hướng làm pháp tuyến; chia ba được một, trừ một, trừ một. Phương trình: x trừ một trừ y trừ z trừ ba bằng không, tức x trừ y trừ z cộng hai bằng không. Thử A hai: hai trừ một trừ không cộng hai bằng ba, khác không, nên d hai không nằm trong P, mà chỉ phương của d hai song song P, vậy d hai song song P." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> viết mặt phẳng $(\alpha)$ qua $M$ chứa $d_1$; tìm giao điểm của $d_2$ với $(\alpha)$.</div>`,
            say: "Ý b. Em dừng lại: viết mặt phẳng anpha đi qua M và chứa d một, rồi tìm giao điểm của d hai với anpha.", wait: 30 },
          { html: T(5, R`$\overrightarrow{A_1M}=(4;0;-2)$. Pháp tuyến của $(\alpha)$ là $[\vec u_1,\overrightarrow{A_1M}]$:`) + R`$$\left(\begin{vmatrix}2&-1\\0&-2\end{vmatrix};\begin{vmatrix}-1&1\\-2&4\end{vmatrix};\begin{vmatrix}1&2\\4&0\end{vmatrix}\right)=(-4;-2;-8)\parallel(2;1;4)$$`,
            say: "Bước năm: vectơ A một M bằng bốn, không, trừ hai. Pháp tuyến của anpha là tích có hướng của u một và A một M. Thành phần thứ nhất: hai nhân trừ hai trừ trừ một nhân không, bằng trừ bốn. Thành phần thứ hai: trừ một nhân bốn trừ một nhân trừ hai, bằng trừ hai. Thành phần thứ ba: một nhân không trừ hai nhân bốn, bằng trừ tám. Rút gọn được hai, một, bốn." },
          { html: T(6, R`$(\alpha)$ qua $A_1(1;0;3)$:`) + R`$$2(x-1)+y+4(z-3)=0\iff2x+y+4z-14=0$$` + R`Thử $M$: $10+0+4-14=0$ ✓.`,
            say: "Bước sáu: anpha đi qua A một, phương trình hai nhân x trừ một, cộng y, cộng bốn nhân z trừ ba, bằng không, tức hai x cộng y cộng bốn z trừ mười bốn bằng không. Thử điểm M năm, không, một: mười cộng không cộng bốn trừ mười bốn bằng không, đúng." },
          { html: T(7, R`Thế $d_2$ ($x=2+s,\ y=1-s,\ z=2s$) vào $(\alpha)$:`) + R`$$2(2+s)+(1-s)+8s-14=9s-9=0\ \Rightarrow\ s=1\ \Rightarrow\ N(3;0;2)$$`,
            say: "Bước bảy: thế phương trình tham số của d hai vào anpha. Hai nhân hai cộng s, cộng một trừ s, cộng tám s, trừ mười bốn, bằng chín s trừ chín. Cho bằng không được s bằng một, ứng với điểm N ba, không, hai." },
          { html: T(8, R`$\overrightarrow{MN}=(-2;0;1)$. $\Delta$ và $d_1$ cùng nằm trong $(\alpha)$, không song song (chỉ phương không tỉ lệ) ⇒ cắt nhau; thật vậy, tại $k=2$ ta được $(1;0;3)=A_1\in d_1$.`) + R`<div class="box ok"><span class="lbl">Kết luận b)</span>$\Delta:\ x=5-2k,\ y=0,\ z=1+k$ (cắt $d_1$ tại $(1;0;3)$, cắt $d_2$ tại $(3;0;2)$).</div>`,
            say: "Bước tám: vectơ M N bằng trừ hai, không, một. Đường Delta và d một cùng nằm trong mặt phẳng anpha và không song song nên chúng cắt nhau; thật vậy, với k bằng hai ta được điểm một, không, ba chính là A một, thuộc d một. Phương trình Delta: x bằng năm trừ hai k, y bằng không, z bằng một cộng k." },
          { html: T(9, R`$P_1(1+t;\,2t;\,3-t)\in d_1$, $P_2(2+s;\,1-s;\,2s)\in d_2$. $\overrightarrow{P_1P_2}\parallel(0;0;1)\iff$ hoành độ và tung độ bằng nhau:`) + R`$$1+t=2+s,\qquad 2t=1-s$$`,
            say: "Bước chín: đường thẳng song song Oz có chỉ phương không, không, một, nên hai điểm P một và P hai trên đường đó phải có cùng hoành độ và cùng tung độ. Ta được hệ: một cộng t bằng hai cộng s, và hai t bằng một trừ s." },
          { html: T(10, R`Từ phương trình 1: $s=t-1$. Thế vào phương trình 2: $2t=2-t\Rightarrow t=\frac23$, $s=-\frac13$.`) + R`$$P_1\Big(\tfrac53;\tfrac43;\tfrac73\Big),\quad P_2\Big(\tfrac53;\tfrac43;-\tfrac23\Big)$$` + R`<div class="box ok"><span class="lbl">Kết luận c)</span>$x=\frac53,\ y=\frac43,\ z=k$ ($k\in\mathbb R$).</div>`,
            say: "Bước cuối: từ phương trình một, s bằng t trừ một. Thế vào phương trình hai: hai t bằng hai trừ t, nên t bằng hai phần ba, và s bằng trừ một phần ba. Hai điểm là P một năm phần ba, bốn phần ba, bảy phần ba và P hai năm phần ba, bốn phần ba, trừ hai phần ba; chúng khác nhau nên xác định đường thẳng x bằng năm phần ba, y bằng bốn phần ba, z tùy ý." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(3) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Chưa chứng minh $d_2\parallel(P)$ (chỉ ghi $\vec n\perp\vec u_2$ mà không loại $d_2\subset(P)$). ② Ý b): đặt nhiều tham số rồi giải hệ rối thay vì dùng mặt phẳng $(\alpha)$. ③ Ý c): quên kiểm tra $P_1\neq P_2$.</div>`,
            say: "Thang điểm câu bốn, một rưỡi điểm. Chéo nhau bằng tích hỗn hợp: một phần tư điểm. Mặt phẳng P: một phần tư điểm. Mặt phẳng anpha và điểm N: nửa điểm. Phương trình Delta: một phần tư điểm. Câu c: một phần tư điểm. Bẫy hay gặp: chưa loại trường hợp d hai nằm trong P; ở ý b đặt hai tham số rất rối, trong khi dùng mặt phẳng anpha rất gọn; và ở ý c quên kiểm tra hai điểm khác nhau." }
        ]}
      ]},

      /* ================= CÂU 5 ================= */
      { sec: "Câu 5", title: "Nghiệm hữu tỉ, phân tích đa thức, định lý Viète", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(4),
            say: "Câu năm, một rưỡi điểm. Ý a: tìm các nghiệm hữu tỉ của đa thức P của x bằng hai x bốn trừ x ba trừ hai x bình cộng mười ba x trừ sáu, rồi phân tích P thành tích các đa thức bất khả quy trên R và trên C. Ý b: x một, x hai, x ba là ba nghiệm phức của x ba trừ hai x bình cộng ba x trừ năm bằng không; tính tổng bình phương, tổng lập phương, và tổng nghịch đảo bình phương của các nghiệm." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 3.8</span>Nghiệm hữu tỉ $\frac pq$ (tối giản) của đa thức hệ số nguyên: $p\mid a_0$, $q\mid a_n$. Thử bằng sơ đồ Horner.</div><div class="box thm"><span class="lbl">Mục 3.6–3.7</span>Viète: $\sigma_1,\sigma_2,\sigma_3$ từ hệ số. Trên $\mathbb R$: thừa số bậc 1 hoặc bậc 2 với $\Delta\lt0$. Trên $\mathbb C$: toàn thừa số bậc 1.</div><div class="callout"><b>Ý b):</b> không giải phương trình! $S_2=\sigma_1^2-2\sigma_2$; với $S_3$ dùng $x_i^3=2x_i^2-3x_i+5$; $T$ quy đồng.</div>`,
            say: "Kiến thức cần dùng. Một: nghiệm hữu tỉ p chia q tối giản của đa thức hệ số nguyên thì p chia hết hệ số tự do và q chia hết hệ số cao nhất; thử bằng sơ đồ Horner. Hai: định lý Viète cho các tổng đối xứng sigma một, hai, ba. Trên R đa thức phân tích thành thừa số bậc một và bậc hai có delta âm; trên C chỉ còn thừa số bậc một. Ý b không giải phương trình bậc ba, mà dùng các đẳng thức đối xứng." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> liệt kê các ứng viên nghiệm hữu tỉ, thử, chia Horner, rồi phân tích trên $\mathbb R$ và $\mathbb C$.</div>`,
            say: "Em dừng lại và tự làm ý a: liệt kê ứng viên nghiệm hữu tỉ, thử từng giá trị, chia Horner và phân tích đa thức trên R, rồi trên C. Khoảng hai phút.", wait: 120 },
          { html: T(1, R`$a_0=-6$ (ước: $1,2,3,6$), $a_4=2$ (ước: $1,2$). Ứng viên $\pm\dfrac pq$:`) + R`$$\pm1,\ \pm2,\ \pm3,\ \pm6,\ \pm\tfrac12,\ \pm\tfrac32$$`,
            say: "Bước một: hệ số tự do là trừ sáu, có các ước một, hai, ba, sáu; hệ số cao nhất là hai, có các ước một, hai. Vậy ứng viên nghiệm hữu tỉ là cộng trừ một, hai, ba, sáu, cộng trừ một phần hai, cộng trừ ba phần hai." },
          { html: T(2, R`$P(1)=2-1-2+13-6=6\neq0$; $P(-1)=2+1-2-13-6=-18\neq0$.`),
            say: "Bước hai: thử các giá trị đơn giản trước. P của một bằng hai trừ một trừ hai cộng mười ba trừ sáu, bằng sáu, khác không. P của trừ một bằng hai cộng một trừ hai trừ mười ba trừ sáu, bằng trừ mười tám, khác không." },
          { html: T(3, R`$P(\tfrac12)=\tfrac18-\tfrac18-\tfrac12+\tfrac{13}2-6=0$ ✓. $\ P(-2)=32+8-8-26-6=0$ ✓.`),
            say: "Bước ba: thử một phần hai. Hai nhân một phần mười sáu bằng một phần tám; trừ một phần tám; trừ hai nhân một phần tư bằng trừ một nửa; cộng mười ba nhân một nửa bằng sáu rưỡi; trừ sáu. Tổng bằng không. Thử trừ hai: ba mươi hai, cộng tám, trừ tám, trừ hai mươi sáu, trừ sáu, bằng không. Vậy một phần hai và trừ hai là nghiệm." },
          { html: T(4, R`Horner chia cho $x-\tfrac12$ (hệ số $2,-1,-2,13,-6$):`) + R`$$2;\ \ 0;\ \ -2;\ \ 12;\ \ 0\ \Rightarrow\ \text{thương }2x^3-2x+12$$`,
            say: "Bước bốn: sơ đồ Horner chia cho x trừ một phần hai. Hạ hai xuống. Hai nhân một nửa bằng một, cộng trừ một bằng không. Không nhân một nửa bằng không, cộng trừ hai bằng trừ hai. Trừ hai nhân một nửa bằng trừ một, cộng mười ba bằng mười hai. Mười hai nhân một nửa bằng sáu, cộng trừ sáu bằng không. Thương là hai x ba trừ hai x cộng mười hai." },
          { html: T(5, R`Horner tiếp cho $x+2$ (hệ số $2,0,-2,12$):`) + R`$$2;\ \ -4;\ \ 6;\ \ 0\ \Rightarrow\ \text{thương }2x^2-4x+6=2(x^2-2x+3)$$`,
            say: "Bước năm: chia tiếp cho x cộng hai, tức nghiệm trừ hai. Hạ hai. Hai nhân trừ hai bằng trừ bốn, cộng không bằng trừ bốn. Trừ bốn nhân trừ hai bằng tám, cộng trừ hai bằng sáu. Sáu nhân trừ hai bằng trừ mười hai, cộng mười hai bằng không. Thương là hai x bình trừ bốn x cộng sáu, bằng hai nhân x bình trừ hai x cộng ba." },
          { html: T(6, R`$P=\big(x-\tfrac12\big)(x+2)\cdot2(x^2-2x+3)=(2x-1)(x+2)(x^2-2x+3)$. Tam thức $x^2-2x+3$ có $\Delta'=1-3=-2\lt0$ ⇒ vô nghiệm thực.`),
            say: "Bước sáu: ghép lại, P bằng x trừ một nửa nhân x cộng hai nhân hai nhân x bình trừ hai x cộng ba, tức hai x trừ một nhân x cộng hai nhân x bình trừ hai x cộng ba. Tam thức cuối có delta phẩy bằng một trừ ba bằng trừ hai, âm, nên vô nghiệm thực. Vậy P chỉ có hai nghiệm hữu tỉ là một phần hai và trừ hai." },
          { html: T(7, R`Trên $\mathbb R$: $x^2-2x+3$ bất khả quy. Trên $\mathbb C$: nghiệm $1\pm i\sqrt2$.`) + R`<div class="box ok"><span class="lbl">Kết luận a)</span>Nghiệm hữu tỉ $\frac12;\ -2$. Trên $\mathbb R$: $(2x-1)(x+2)(x^2-2x+3)$. Trên $\mathbb C$: $2\big(x-\tfrac12\big)(x+2)\big(x-1-i\sqrt2\big)\big(x-1+i\sqrt2\big)$.</div>`,
            say: "Bước bảy: trên R tam thức x bình trừ hai x cộng ba bất khả quy vì delta âm. Trên C nghiệm là một cộng trừ i căn hai, vì căn bậc hai của trừ hai là i căn hai. Vậy trên C, P bằng hai nhân x trừ một nửa nhân x cộng hai nhân x trừ một trừ i căn hai nhân x trừ một cộng i căn hai." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> viết $\sigma_1,\sigma_2,\sigma_3$ rồi tính $S_2$. Đừng giải phương trình!</div>`,
            say: "Ý b. Em dừng lại, viết ba tổng đối xứng bằng định lý Viète rồi tính tổng bình phương. Tuyệt đối không giải phương trình bậc ba.", wait: 30 },
          { html: T(8, R`Phương trình $x^3-2x^2+3x-5=0$. Viète (mục 3.6):`) + R`$$\sigma_1=x_1+x_2+x_3=2,\quad\sigma_2=x_1x_2+x_2x_3+x_3x_1=3,\quad\sigma_3=x_1x_2x_3=5$$`,
            say: "Bước tám: với phương trình x ba trừ hai x bình cộng ba x trừ năm, theo định lý Viète, tổng ba nghiệm sigma một bằng hai; tổng các tích đôi sigma hai bằng ba; tích ba nghiệm sigma ba bằng năm. Chú ý dấu: hệ số của x bình là trừ hai nên tổng bằng cộng hai." },
          { html: T(9, R`Từ $(x_1+x_2+x_3)^2=S_2+2\sigma_2$:`) + R`$$S_2=\sigma_1^2-2\sigma_2=4-6=-2$$` + R`<span class="why">Âm được vì có hai nghiệm phức không thực.</span>`,
            say: "Bước chín: bình phương tổng bằng tổng bình phương cộng hai lần sigma hai. Vậy S hai bằng sigma một bình trừ hai sigma hai, bằng bốn trừ sáu, bằng trừ hai. Tổng bình phương mà âm thì không có gì lạ, vì phương trình có hai nghiệm phức không thực." },
          { html: T(10, R`Mỗi nghiệm thỏa $x_i^3=2x_i^2-3x_i+5$. Cộng ba đẳng thức:`) + R`$$S_3=2S_2-3\sigma_1+3\cdot5=-4-6+15=5$$`,
            say: "Bước mười: mỗi nghiệm thỏa phương trình, nên x i ba bằng hai x i bình trừ ba x i cộng năm. Cộng ba đẳng thức, S ba bằng hai S hai trừ ba sigma một cộng ba nhân năm, tức trừ bốn trừ sáu cộng mười lăm, bằng năm." },
          { html: T(11, R`$T=\dfrac1{x_1^2}+\dfrac1{x_2^2}+\dfrac1{x_3^2}=\dfrac{x_2^2x_3^2+x_3^2x_1^2+x_1^2x_2^2}{(x_1x_2x_3)^2}$. Tử số: bình phương của $\sigma_2$ rồi trừ:`) + R`$$x_2^2x_3^2+x_3^2x_1^2+x_1^2x_2^2=\sigma_2^2-2\sigma_1\sigma_3=9-20=-11$$` + R`<div class="box ok"><span class="lbl">Kết luận b)</span>$S_2=-2$; $\ S_3=5$; $\ T=\dfrac{-11}{5^2}=-\dfrac{11}{25}$.</div>`,
            say: "Bước cuối: quy đồng, T bằng tổng các tích x hai bình x ba bình, chia bình phương của tích ba nghiệm. Đặt a bằng x hai x ba, b bằng x ba x một, c bằng x một x hai: a bình cộng b bình cộng c bình bằng a cộng b cộng c bình, trừ hai nhân tổng các tích đôi. Tổng a cộng b cộng c là sigma hai, tổng các tích đôi là sigma ba nhân sigma một. Vậy tử bằng chín trừ hai nhân hai nhân năm, bằng trừ mười một; mẫu bằng hai mươi lăm. T bằng trừ mười một phần hai mươi lăm." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(4) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Chỉ thử ứng viên nguyên, bỏ sót $\pm\frac12,\pm\frac32$. ② Quên hệ số 2 khi ghép thừa số: $(x-\frac12)(x+2)(x^2-2x+3)$ thiếu hệ số 2. ③ Sai dấu Viète: $\sigma_1=-(\text{hệ số }x^2)$.</div>`,
            say: "Thang điểm câu năm, một rưỡi điểm. Ứng viên nghiệm hữu tỉ và tìm ra một phần hai, trừ hai: một phần tư điểm. Phân tích trên R và trên C: nửa điểm. S hai và S ba: nửa điểm. T: một phần tư điểm. Bẫy hay gặp: chỉ thử các số nguyên nên bỏ sót nghiệm một phần hai; quên hệ số hai khi ghép thừa số; và sai dấu trong định lý Viète, nhất là sigma một bằng trừ hệ số của x bình." }
        ]}
      ]},

      /* ================= CÂU 6 ================= */
      { sec: "Câu 6", title: "Ma trận giao hoán, phương trình X² = A", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(5),
            say: "Câu sáu, hai điểm. Cho ma trận A cấp ba có đường chéo toàn một, các phần tử ngay trên đường chéo bằng một, còn lại bằng không. Ý a: tìm tất cả ma trận X cấp ba giao hoán với A. Ý b: tìm tất cả ma trận X cấp ba thỏa X bình bằng A." },
          { html: R`<div class="callout">Gợi ý hướng làm: viết $A=I+N$ với $N$ lũy linh ($N^3=0$). Mọi tính toán đều quy về $N$.</div>`,
            say: "Gợi ý hướng làm: ta viết A bằng ma trận đơn vị cộng ma trận N, trong đó N chỉ có hai số một ở ngay trên đường chéo. Ma trận N có lũy thừa ba bằng không. Mọi tính toán sẽ quy về N." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 2.3</span>$NX$: <b>dịch các dòng của $X$ lên trên</b>; $XN$: <b>dịch các cột của $X$ sang phải</b> (khi $N$ có số 1 ngay trên đường chéo).</div><div class="box thm"><span class="lbl">Mục 2.6</span>Các ma trận giao hoán với nhau thì khai triển bình phương như số: $(a+b+c)^2$. Luỹ linh: $N^3=0$ ⇒ bỏ các số hạng chứa $N^3,N^4$.</div><div class="callout"><b>Ý b):</b> nếu $X^2=A$ thì $XA=X^3=AX$ — $X$ giao hoán với $A$, nên $X$ có dạng của ý a).</div>`,
            say: "Kiến thức cần dùng. Nhân N bên trái dịch các dòng của X lên trên; nhân N bên phải dịch các cột của X sang phải. Các ma trận giao hoán với nhau thì khai triển bình phương một tổng như với số thực, còn N ba bằng không nên bỏ các số hạng chứa N ba, N bốn. Mấu chốt của ý b: nếu X bình bằng A thì X nhân A bằng X ba bằng A nhân X, tức X giao hoán với A, nên X phải có dạng tìm được ở ý a." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> viết $A=I+N$, tính $NX$ và $XN$ với $X=(x_{ij})$, so sánh từng phần tử.</div>`,
            say: "Em dừng lại và tự làm ý a: viết A bằng I cộng N, tính N X và X N với X tổng quát gồm chín phần tử, rồi so sánh từng phần tử. Khoảng hai phút.", wait: 120 },
          { html: T(1, R`$A=I+N$, $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$. Vì $IX=XI$ nên $AX=XA\iff NX=XN$.`),
            say: "Bước một: A bằng I cộng N với N như trên màn hình. Vì I nhân X luôn bằng X nhân I, nên A X bằng X A khi và chỉ khi N X bằng X N." },
          { html: T(2, R`$NX$ dịch các dòng lên: dòng 1 mới = dòng 2 của $X$, dòng 2 mới = dòng 3, dòng 3 mới = $0$:`) + R`$$NX=\begin{pmatrix}x_{21}&x_{22}&x_{23}\\x_{31}&x_{32}&x_{33}\\0&0&0\end{pmatrix}$$`,
            say: "Bước hai: tính N X. Dòng một của N X bằng dòng hai của X, dòng hai của N X bằng dòng ba của X, và dòng ba bằng không. Ta được ma trận như trên màn hình." },
          { html: T(3, R`$XN$ dịch các cột sang phải: cột 1 mới $=0$, cột 2 mới = cột 1 của $X$, cột 3 mới = cột 2:`) + R`$$XN=\begin{pmatrix}0&x_{11}&x_{12}\\0&x_{21}&x_{22}\\0&x_{31}&x_{32}\end{pmatrix}$$`,
            say: "Bước ba: tính X N. Cột một bằng không, cột hai bằng cột một của X, cột ba bằng cột hai của X. Ta được ma trận như trên màn hình." },
          { html: T(4, R`So sánh từng phần tử:`) + R`<div class="two"><div>Dòng 1: $x_{21}=0,\ x_{22}=x_{11},\ x_{23}=x_{12}$</div><div>Dòng 2: $x_{31}=0,\ x_{32}=x_{21},\ x_{33}=x_{22}$</div></div>` + R`Dòng 3: $0=0,\ 0=x_{31},\ 0=x_{32}$.`,
            say: "Bước bốn: so sánh từng phần tử. Dòng một cho x hai một bằng không, x hai hai bằng x một một, x hai ba bằng x một hai. Dòng hai cho x ba một bằng không, x ba hai bằng x hai một, tức bằng không, và x ba ba bằng x hai hai. Dòng ba cho x ba một và x ba hai đều bằng không, đã có." },
          { html: T(5, R`Ba số tự do: $x_{11}=a,\ x_{12}=b,\ x_{13}=c$. Các phần tử còn lại: $x_{22}=x_{33}=a$, $x_{23}=b$, các số dưới đường chéo bằng $0$:`) + R`$$X=\begin{pmatrix}a&b&c\\0&a&b\\0&0&a\end{pmatrix}=aI+bN+cN^2$$` + R`<div class="box ok"><span class="lbl">Kết luận a)</span>$a,b,c\in\mathbb R$ tùy ý.</div>`,
            say: "Bước năm: các ẩn tự do là x một một bằng a, x một hai bằng b, x một ba bằng c. Khi đó đường chéo toàn a, đường chéo ngay trên toàn b, góc trên bên phải bằng c, các phần tử dưới đường chéo bằng không. Nói cách khác X bằng a I cộng b N cộng c N bình, với N bình là ma trận chỉ có số một ở góc trên bên phải." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> vì sao $X$ phải có dạng $aI+bN+cN^2$? Tính $X^2$ theo $a,b,c$.</div>`,
            say: "Ý b. Em dừng lại và suy nghĩ: vì sao X phải có dạng a I cộng b N cộng c N bình? Rồi thử tính X bình theo a, b, c.", wait: 30 },
          { html: T(6, R`Nếu $X^2=A$: $XA=X\cdot X^2=X^3=X^2\cdot X=AX$ ⇒ $X$ giao hoán với $A$ ⇒ theo a), $X=aI+bN+cN^2$.`),
            say: "Bước sáu: giả sử X bình bằng A. Khi đó X nhân A bằng X nhân X bình bằng X ba, và X ba cũng bằng X bình nhân X, bằng A nhân X. Vậy X giao hoán với A, nên theo ý a, X phải có dạng a I cộng b N cộng c N bình." },
          { html: T(7, R`$I,N,N^2$ giao hoán với nhau và $N^3=0$, nên khai triển như bình phương một tổng, bỏ các số hạng chứa $N^3,N^4$:`) + R`$$X^2=a^2I+2ab\,N+(b^2+2ac)\,N^2$$`,
            say: "Bước bảy: bình phương a I cộng b N cộng c N bình bằng a bình I, cộng hai a b N, cộng b bình N bình, cộng hai a c N bình, cộng các số hạng chứa N ba và N bốn bằng không. Gom lại: a bình I, cộng hai a b N, cộng b bình cộng hai a c, nhân N bình." },
          { html: T(8, R`$X^2=A=I+N$. Vì $I,N,N^2$ ĐLTT nên so hệ số:`) + R`$$a^2=1,\qquad 2ab=1,\qquad b^2+2ac=0$$`,
            say: "Bước tám: X bình bằng A bằng I cộng N. Ba ma trận I, N, N bình độc lập tuyến tính, nên ta so sánh hệ số: a bình bằng một; hai a b bằng một; b bình cộng hai a c bằng không." },
          { html: T(9, R`$a=1$: $b=\frac12$, $c=-\dfrac{b^2}{2a}=-\dfrac18$. $\quad a=-1$: $b=-\frac12$, $c=-\dfrac{b^2}{2a}=\dfrac18$.`),
            say: "Bước chín: giải hệ. Từ a bình bằng một, a bằng một hoặc trừ một. Với a bằng một: b bằng một nửa, c bằng trừ b bình chia hai a, bằng trừ một phần tám. Với a bằng trừ một: b bằng trừ một nửa, c bằng trừ một phần tư chia trừ hai, bằng một phần tám." },
          { html: T(10, R`Thử: $\big(I+\tfrac12N-\tfrac18N^2\big)^2=I+N+\big(\tfrac14-\tfrac14\big)N^2=I+N$ ✓.`) + R`<div class="box ok"><span class="lbl">Kết luận b)</span>$X=\pm\begin{pmatrix}1&\frac12&-\frac18\\0&1&\frac12\\0&0&1\end{pmatrix}$ — đúng hai ma trận.</div>`,
            say: "Bước cuối: thử lại. Bình phương I cộng một nửa N trừ một phần tám N bình bằng I cộng N, cộng một phần tư trừ một phần tư nhân N bình, tức I cộng N, đúng bằng A. Vậy có đúng hai ma trận thỏa X bình bằng A, là cộng và trừ ma trận một, một nửa, trừ một phần tám, không, một, một nửa, không, không, một. Ghi nhớ: khai triển căn một cộng t bằng một cộng t trên hai trừ t bình trên tám, thay t bằng N." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(5) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Nhầm $NX$ với $XN$ (dịch dòng hay dịch cột). ② Ý b): không chứng minh $X$ giao hoán với $A$ mà giải trực tiếp 9 ẩn. ③ Chỉ tìm một nghiệm, quên nghiệm $-X$.</div>`,
            say: "Thang điểm câu sáu, hai điểm. Tính N X và X N đúng: nửa điểm. Kết luận dạng X ở câu a: nửa điểm. Lập luận X giao hoán với A: một phần tư điểm. Hệ ba phương trình theo a, b, c: nửa điểm. Hai nghiệm: một phần tư điểm. Bẫy hay gặp: nhầm N X với X N, tức nhầm dịch dòng với dịch cột; giải thẳng chín ẩn mà không dùng giao hoán; và quên nghiệm đối." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Tổng ôn cả đề", scenes: [
        { title: "Những điều cần nhớ", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ theo câu</span><b>Câu 1:</b> vế trái là đa thức theo $x$, nghiệm từ hai dòng bằng nhau; $D_n$: tách cột + chuyển vị ⇒ hai hệ thức, khử $D_{n-1}$.<br><b>Câu 2:</b> điều kiện tuyến tính ⇒ không gian con; $\dim(W_1+W_2)$ qua giao; tổng trực tiếp $\iff$ giao $=\{0\}$.<br><b>Câu 3:</b> $u_i^*$ = tọa độ thứ $i$ trong $\mathcal B$; $\varphi=\sum\varphi(u_i)u_i^*$.</div>`,
            say: "Tổng kết đề số sáu. Câu một: vế trái là đa thức theo x, nghiệm từ các dòng bằng nhau; định thức cấp n thì tách cột và dùng chuyển vị để có hai hệ thức rồi khử D n trừ một. Câu hai: điều kiện tuyến tính cho không gian con; số chiều của tổng tính qua giao; trực tiếp khi giao chỉ có vectơ không. Câu ba: u i sao là tọa độ thứ i trong cơ sở B, phiếm hàm bằng tổng các giá trị tại cơ sở nhân phiếm hàm đối ngẫu." },
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ theo câu</span><b>Câu 4:</b> chéo nhau ⇔ tích hỗn hợp $\neq0$; đường qua $M$ cắt hai đường: mặt phẳng $(\alpha)$ qua $M$ chứa $d_1$, rồi giao với $d_2$.<br><b>Câu 5:</b> ứng viên $\frac pq$, Horner, Viète, đẳng thức đối xứng.<br><b>Câu 6:</b> $A=I+N$; $X^2=A\Rightarrow XA=AX$; bình phương tổng giao hoán, $N^3=0$.</div>`,
            say: "Câu bốn: chéo nhau khi tích hỗn hợp khác không; đường thẳng qua một điểm cắt hai đường chéo nhau thì dựng mặt phẳng qua điểm đó chứa một đường rồi cắt đường kia. Câu năm: ứng viên nghiệm hữu tỉ p chia q, Horner, Viète và các đẳng thức đối xứng. Câu sáu: viết A bằng I cộng N, chú ý X bình bằng A kéo theo X giao hoán với A, rồi khai triển bình phương với N ba bằng không." },
          { html: R`<div class="callout">✅ <b>Trước khi nộp bài:</b> thử lại đáp số vào đề · kiểm tra dấu · đọc lại đề xem đã trả lời đủ các ý a), b), c) chưa.</div>`,
            say: "Cuối cùng, trước khi nộp bài, em dành năm phút để thử lại đáp số vào đề, kiểm tra dấu, và xem đã trả lời đủ các ý a, b, c hay chưa. Chúc em làm bài thật chắc tay." }
        ]}
      ]}
    ]
  };
})();
