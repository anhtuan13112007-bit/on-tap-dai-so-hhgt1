/* Video giải bài — Chương 2, e36: Bài 36 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e36"] = {
    id: "g-e36", title: "Bài 36 — ma trận cấp bốn có tham số: tách khối, điều kiện khả nghịch và ma trận ngược", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 36 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Xác định $x$ để ma trận sau khả nghịch. Tìm ma trận ngược.$$A(x)=\begin{pmatrix}1&0&0&0\\0&x&x&1\\0&1&x&x\\0&x&1&x\end{pmatrix}$$</div>`,
            say: "Chào em. Đây là video giải Bài ba mươi sáu của giáo trình, chương hai. Đề cho một ma trận cấp bốn, trong đó có chứa tham số x. Có hai yêu cầu. Thứ nhất, tìm những giá trị của x để ma trận khả nghịch. Thứ hai, với những giá trị đó, tìm ma trận nghịch đảo. Bài trông đáng sợ vì cấp bốn và có tham số, nhưng thầy sẽ chỉ ra một mẹo làm nó nhẹ đi rất nhiều." },
          { html: R`<div class="chips"><span class="chip c1">Cấp $4\times4$</span><span class="chip c2">Có tham số $x$</span><span class="chip c3">Hỏi 2 điều: khi nào khả nghịch, và $A^{-1}$</span></div><div class="callout">Thầy gạch chân: <b>dòng 1 và cột 1</b> của $A(x)$ giống hệt ma trận đơn vị $I_4$ — chỉ có $1$ ở góc, còn lại toàn $0$.</div>`,
            say: "Thầy gạch chân ba chỗ. Một: cấp bốn. Hai: có tham số x, nghĩa là phải xét từng giá trị của x. Ba: câu hỏi gồm hai phần, khi nào khả nghịch, và ma trận nghịch đảo là gì. Và thầy gạch chân thêm một chi tiết quan trọng: dòng một và cột một của ma trận này chỉ có một số một ở góc, còn lại toàn số không, giống hệt ma trận đơn vị. Chi tiết này là chìa khóa của cả bài." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 và ba cách cho cả bài", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 12 — ma trận ngược có tham số</span>Tìm $x$ để $A(x)$ khả nghịch và tính $A(x)^{-1}$: ma trận cấp $3,4$, có <b>cấu trúc đặc biệt</b> (khối, đối xứng, tuần hoàn).</div><table class="mini"><tr><td><b>Dấu hiệu</b></td><td><b>Hướng đi</b></td></tr><tr><td>Có dòng/cột của $I$</td><td>Tách khối</td></tr><tr><td>Hỏi “khi nào khả nghịch”</td><td>Định thức</td></tr><tr><td>Các dòng dịch vòng nhau</td><td>Tuần hoàn</td></tr></table>`,
            say: "Bài này thuộc dạng mười hai của chương hai: tìm tham số để ma trận khả nghịch, rồi tìm ma trận nghịch đảo. Nhìn đề, em tìm ba dấu hiệu. Nếu có dòng hoặc cột của ma trận đơn vị, hãy tách khối. Nếu đề hỏi khi nào khả nghịch, định thức là công cụ nhanh nhất. Nếu các dòng là dịch vòng của nhau, đó là ma trận tuần hoàn, và có một mẹo riêng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tách khối + Gauss–Jordan — Ch. II §2.9, §3.7</span></div><div class="chips"><span class="chip c2">Cách 2: định thức + phụ hợp — Ch. V §3, §4.1</span></div><div class="chips"><span class="chip c3">Cách 3: ma trận tuần hoàn — ngoài giáo trình</span></div><div class="callout">Cả ba cách đều bắt đầu bằng <b>Bước 0: tách khối</b>.</div>`,
            say: "Bài này có ba cách. Cách một: tách khối, rồi khử Gauss và Gauss Jordan trên khối ba nhân ba, kiến thức chương hai mục hai chấm chín và ba chấm bảy. Cách hai: dùng định thức và công thức phụ hợp của chương năm. Cách ba: dùng tính chất của ma trận tuần hoàn, cách này nằm ngoài giáo trình, thầy sẽ ghi rõ. Cả ba cách đều bắt đầu bằng bước không: tách khối." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho ba cách", scenes: [
        { title: "Ma trận khối và điều kiện khả nghịch", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3–2.4 — nhân khối</span>Nếu $M$ là ma trận vuông thì$$\begin{pmatrix}1&0\\0&M\end{pmatrix}\begin{pmatrix}1&0\\0&N\end{pmatrix}=\begin{pmatrix}1&0\\0&MN\end{pmatrix}$$Vậy $\begin{pmatrix}1&0\\0&M\end{pmatrix}$ khả nghịch $\iff M$ khả nghịch, và nghịch đảo là $\begin{pmatrix}1&0\\0&M^{-1}\end{pmatrix}$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục hai chấm ba và hai chấm bốn: nhân ma trận theo khối. Khi nhân hai ma trận có dạng một, không, không, M với một, không, không, N, các khối nhân riêng với nhau, kết quả là một, không, không, M N. Vì vậy ma trận khối này khả nghịch khi và chỉ khi M khả nghịch, và nghịch đảo của nó là một, không, không, M mũ trừ một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.9, §3.7 · Ch. V §2.3 — khả nghịch</span>Ma trận vuông cấp $n$ khả nghịch $\iff\operatorname{rank}=n\iff\det\neq0$.</div><div class="box def"><span class="lbl">Ch. V §3.2 — khai triển theo cột 1</span>$\det A=1\cdot\det M$ khi cột 1 là $(1,0,\dots,0)$.</div>`,
            say: "Lý thuyết thứ hai: ma trận vuông cấp n khả nghịch khi và chỉ khi hạng bằng n, và khi và chỉ khi định thức khác không. Hai mục này là chương hai mục hai chấm chín, ba chấm bảy, và chương năm mục hai chấm ba. Thêm một công cụ nữa, chương năm mục ba chấm hai: khai triển định thức theo một cột. Nếu cột một là một, rồi toàn số không, định thức bằng đúng định thức của khối còn lại." }
        ]},
        { title: "Công cụ cho Cách 2 và Cách 3", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1 — phụ hợp</span>$M^{-1}=\dfrac1{\det M}\widetilde M$, với $\tilde m_{ij}=(-1)^{i+j}\det M_{ij}$ và $\widetilde M={}^t(\tilde m_{ij})$.</div><div class="callout">Sarrus cấp 3: ba tích theo đường chéo chính trừ ba tích theo đường chéo phụ.</div>`,
            say: "Công cụ cho cách hai, chương năm mục bốn chấm một: ma trận nghịch đảo bằng một chia định thức nhân ma trận phụ hợp. Phần bù đại số là trừ một mũ i cộng j nhân định thức con, và ma trận phụ hợp là chuyển vị của bảng phần bù đại số. Định thức cấp ba tính bằng quy tắc Sarrus: ba tích theo đường chéo chính trừ ba tích theo đường chéo phụ." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — ma trận tuần hoàn</span>Mỗi dòng là <b>dịch vòng</b> của dòng trước. Nghịch đảo của ma trận tuần hoàn (nếu có) cũng tuần hoàn ⇒ chỉ cần tìm <b>dòng đầu</b>.</div><div class="callout">Đáp số vẫn phải <b>kiểm bằng phép nhân</b> — như vậy bài làm đúng chặt chẽ dù mẹo ngoài sách.</div>`,
            say: "Công cụ cho cách ba nằm ngoài giáo trình, thầy ghi rõ để em biết. Ma trận tuần hoàn là ma trận mà mỗi dòng là dịch vòng của dòng trước. Nghịch đảo của nó, nếu tồn tại, cũng tuần hoàn. Vì vậy chỉ cần tìm dòng đầu của nghịch đảo, ba ẩn thay vì chín ẩn. Em lưu ý: đi thi dùng mẹo này thì phải kiểm lại bằng phép nhân, khi đó bài làm vẫn chặt chẽ." }
        ]}
      ]},

      /* ================= BƯỚC 0 ================= */
      { sec: "Bước 0 — Tách khối", title: "Chỉ cần xét khối 3×3", scenes: [
        { title: "Tách khối M", kind: "practice", steps: [
          { html: R`$$A(x)=\left(\begin{array}{c|ccc}1&0&0&0\\\hline0&x&x&1\\0&1&x&x\\0&x&1&x\end{array}\right)=\begin{pmatrix}1&0\\0&M\end{pmatrix}$$$$M=\begin{pmatrix}x&x&1\\1&x&x\\x&1&x\end{pmatrix}$$`,
            say: "Bước không. Em kẻ một đường ngang và một đường dọc sau dòng một và cột một. Góc trên trái là số một, dòng trên và cột trái toàn số không. Phần còn lại là một khối vuông cấp ba, thầy đặt tên là M. Dòng một của M là x, x, một. Dòng hai là một, x, x. Dòng ba là x, một, x." },
          { html: R`Theo nhân khối: $A(x)^{-1}$ tồn tại $\iff M^{-1}$ tồn tại, và$$A(x)^{-1}=\begin{pmatrix}1&0\\0&M^{-1}\end{pmatrix}$$<div class="callout">Bài toán cấp $4$ thu về bài toán cấp $3$.</div>`,
            say: "Theo lý thuyết nhân khối vừa nhắc, ma trận A của x khả nghịch khi và chỉ khi M khả nghịch, và khi đó nghịch đảo của A có số một ở góc, các số không ở dòng và cột đầu, và khối M mũ trừ một ở dưới. Như vậy bài toán cấp bốn thu về bài toán cấp ba. Từ giờ em chỉ làm việc với M, nhỏ hơn và dễ hơn nhiều." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử Gauss khối M, rồi Gauss–Jordan (≈ 8 phút)", title: "Rút nhân tử 1 − x và tìm ma trận ngược", scenes: [
        { title: "Điều kiện khả nghịch bằng khử Gauss", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Khử Gauss trên $M$ để tìm $x$ sao cho $\operatorname{rank}M=3$. Gợi ý: đổi $D_1\leftrightarrow D_2$ để có trụ $1$ và <b>rút nhân tử chung</b> $1-x$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm: khử Gauss trên khối M để tìm x sao cho hạng của M bằng ba. Gợi ý: đổi chỗ dòng một và dòng hai để có số một làm trụ, rồi để ý có một nhân tử chung là một trừ x xuất hiện. Sau đó em xem thầy làm từng bước.", wait: 75 },
          { html: R`Đổi $D_1\leftrightarrow D_2$ để trụ là $1$ (không chứa $x$):<div class="callout">$D_1=(1,x,x)$<br>$D_2=(x,x,1)$<br>$D_3=(x,1,x)$</div>`,
            say: "Bước một: đổi chỗ dòng một và dòng hai. Lý do: dòng hai cũ có số một ở đầu, dùng làm trụ thì không phải chia cho x, tránh phải xét x bằng không ngay từ đầu. Sau khi đổi, dòng một là một, x, x. Dòng hai là x, x, một. Dòng ba là x, một, x." },
          { html: R`$D_2\leftarrow D_2-xD_1$:<div class="callout">$(x,x,1)-x(1,x,x)=(0,\ x-x^2,\ 1-x^2)$</div>$$=(1-x)\,(0,\ x,\ 1+x)$$`,
            say: "Bước hai: lấy dòng hai trừ x lần dòng một. Ô đầu: x trừ x nhân một bằng không. Ô thứ hai: x trừ x nhân x, bằng x trừ x bình phương, tức x nhân một trừ x. Ô thứ ba: một trừ x nhân x, bằng một trừ x bình phương, tức một trừ x nhân một cộng x. Vậy cả dòng chia hết cho một trừ x: dòng hai bằng một trừ x nhân không, x, một cộng x." },
          { html: R`$D_3\leftarrow D_3-xD_1$:<div class="callout">$(x,1,x)-x(1,x,x)=(0,\ 1-x^2,\ x-x^2)$</div>$$=(1-x)\,(0,\ 1+x,\ x)$$`,
            say: "Bước ba: lấy dòng ba trừ x lần dòng một. Ô đầu bằng không. Ô thứ hai: một trừ x bình phương, bằng một trừ x nhân một cộng x. Ô thứ ba: x trừ x bình phương, bằng một trừ x nhân x. Vậy dòng ba bằng một trừ x nhân không, một cộng x, x. Cả hai dòng dưới đều có nhân tử chung một trừ x, đây là chỗ mấu chốt." },
          { html: R`<div class="box warn"><span class="lbl">Trường hợp $x=1$</span>$1-x=0$ ⇒ $D_2=D_3=(0,0,0)$ ⇒ $\operatorname{rank}M=1\lt3$ ⇒ <b>không khả nghịch</b>.</div>`,
            say: "Xét riêng trường hợp x bằng một. Khi đó một trừ x bằng không, nên cả dòng hai và dòng ba đều bằng không. Ma trận chỉ còn một dòng khác không, hạng bằng một, nhỏ hơn ba. Vậy khi x bằng một, M không khả nghịch. Thực ra lúc đó M là ma trận toàn số một, rất dễ nhận ra." },
          { html: R`$x\neq1$: chia $D_2,D_3$ cho $1-x$:<div class="callout">$D_2=(0,\ x,\ 1+x)$<br>$D_3=(0,\ 1+x,\ x)$</div>Khối $2\times2$ dưới: $\ x\cdot x-(1+x)^2=-(2x+1)$.`,
            say: "Với x khác một, ta chia hai dòng dưới cho một trừ x, cách làm này hợp lệ vì biểu thức khác không. Còn lại hai dòng: không, x, một cộng x và không, một cộng x, x. Hai dòng này có hạng hai khi định thức khối hai nhân hai khác không. Định thức đó bằng x nhân x trừ một cộng x bình phương, bằng trừ hai x cộng một, tức trừ của hai x cộng một." },
          { html: R`$D_2\leftarrow D_2+D_3=(0,\ 2x+1,\ 2x+1)$<div class="callout">$2x+1=0\Rightarrow D_2=0\Rightarrow\operatorname{rank}M=2$ (không khả nghịch).</div>Với $x\neq1$ và $x\neq-\tfrac12$: <b>đủ 3 trụ</b> ⇒ $\operatorname{rank}M=3$.`,
            say: "Cách nhìn khác cho cùng kết luận: cộng hai dòng dưới, ta được không, hai x cộng một, hai x cộng một. Nếu hai x cộng một bằng không, tức x bằng trừ một phần hai, dòng này bằng không và hạng chỉ là hai. Vậy để hạng bằng ba, cần x khác một và x khác trừ một phần hai. Em chú ý chỗ này: rất nhiều bạn chỉ thấy x bằng một mà quên trừ một phần hai." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận điều kiện</span>$A(x)$ khả nghịch $\iff x\neq1$ và $x\neq-\dfrac12$.</div>`,
            say: "Kết luận phần một: ma trận A của x khả nghịch khi và chỉ khi x khác một và x khác trừ một phần hai. Em ghi thành hai điều kiện rõ ràng. Phần hai: tìm ma trận ngược, ta tiếp tục Gauss Jordan trên khối M, với hai giá trị x bị loại ở trên." }
        ]},
        { title: "Tìm M⁻¹ bằng Gauss–Jordan", kind: "practice", steps: [
          { html: R`Ghi $k=(x-1)(2x+1)$ và $u=\dfrac1{1-x}$. Lập $(M\mid I)$ và làm các bước ở trên:<div class="callout">$D_1=(1,x,x\mid0,1,0)$<br>$D_2=(x,x,1\mid1,0,0)$<br>$D_3=(x,1,x\mid0,0,1)$</div>`,
            say: "Bây giờ Gauss Jordan. Thầy đặt hai chữ viết tắt để khỏi viết dài: k bằng x trừ một nhân hai x cộng một, và u bằng một chia một trừ x. Lập ma trận bổ sung M cạnh I, rồi đổi chỗ dòng một và dòng hai như trước. Dòng một là một, x, x, gạch đứng, không, một, không. Dòng hai là x, x, một, gạch đứng, một, không, không. Dòng ba là x, một, x, gạch đứng, không, không, một." },
          { html: R`Khử cột 1 rồi chia cho $1-x$ (cả vế phải):<div class="callout">$D_2=(0,\ x,\ 1+x\mid u,\ -xu,\ 0)$<br>$D_3=(0,\ 1+x,\ x\mid0,\ -xu,\ u)$</div>`,
            say: "Làm đúng các phép biến đổi ở bước hai, bước ba, nhưng lần này thực hiện cả vế phải. Dòng hai trừ x lần dòng một cho vế phải là một, trừ x, không. Dòng ba trừ x lần dòng một cho vế phải là không, trừ x, một. Chia hai dòng cho một trừ x, tức nhân với u. Dòng hai là không, x, một cộng x, gạch đứng, u, trừ x u, không. Dòng ba là không, một cộng x, x, gạch đứng, không, trừ x u, u." },
          { html: R`Cộng và trừ hai dòng dưới:<div class="callout">$D_2+D_3=(0,\ 2x+1,\ 2x+1\mid u,\ -2xu,\ u)$<br>$D_2-D_3=(0,\ -1,\ 1\mid u,\ 0,\ -u)$</div>`,
            say: "Cộng dòng hai với dòng ba: bên trái là không, hai x cộng một, hai x cộng một. Bên phải là u, trừ hai x u, u. Trừ dòng hai cho dòng ba: bên trái là không, x trừ một cộng x, tức trừ một, và một cộng x trừ x, tức một. Bên phải là u, không, trừ u. Hai dòng mới có nhiều số đẹp hơn, đây chính là mẹo giúp tránh phân số." },
          { html: R`Chia dòng tổng cho $2x+1$, và dùng $\dfrac{u}{2x+1}=-\dfrac1k$, $\ u=-\dfrac{2x+1}{k}$:<div class="callout">$T=(0,1,1\mid-\tfrac1k,\ \tfrac{2x}k,\ -\tfrac1k)$<br>$P=(0,-1,1\mid-\tfrac{2x+1}k,\ 0,\ \tfrac{2x+1}k)$</div>`,
            say: "Chia dòng tổng cho hai x cộng một. Vì u bằng một chia một trừ x, nên u chia hai x cộng một bằng một chia, một trừ x nhân hai x cộng một, tức trừ một chia k. Còn u bằng trừ hai x cộng một chia k. Gọi dòng tổng sau khi chia là T, dòng hiệu là P. T là không, một, một, gạch đứng, trừ một chia k, hai x chia k, trừ một chia k. P là không, trừ một, một, gạch đứng, trừ hai x cộng một chia k, không, hai x cộng một chia k." },
          { html: R`$D_3=\tfrac12(T+P)$ và $D_2=\tfrac12(T-P)$:<div class="callout">$D_3=(0,0,1\mid-\tfrac{x+1}k,\ \tfrac xk,\ \tfrac xk)$<br>$D_2=(0,1,0\mid\tfrac xk,\ \tfrac xk,\ -\tfrac{x+1}k)$</div>`,
            say: "Cộng T với P rồi chia hai: bên trái còn không, không, một. Bên phải: trừ một trừ hai x cộng một, chia hai k, bằng trừ x cộng một chia k. Hai x chia hai k bằng x chia k. Và bên cuối là x chia k. Trừ T cho P rồi chia hai cho dòng hai: bên trái không, một, không, bên phải x chia k, x chia k, trừ x cộng một chia k. Hai dòng cuối đã xong." },
          { html: R`Khử ngược: $D_1\leftarrow D_1-xD_2-xD_3$, vế phải $(0,1,0)-x\cdot\left(-\tfrac1k,\tfrac{2x}k,-\tfrac1k\right)$:<div class="callout">$D_1=(1,0,0\mid\tfrac xk,\ -\tfrac{x+1}k,\ \tfrac xk)$</div>`,
            say: "Bước cuối: khử ngược để dòng một thành một, không, không. Lấy dòng một trừ x lần dòng hai, trừ x lần dòng ba. Tổng của dòng hai và dòng ba ở vế phải là trừ một chia k, hai x chia k, trừ một chia k. Nhân với x rồi trừ vào không, một, không. Ô giữa là một trừ hai x bình phương chia k, và vì k bằng hai x bình phương trừ x trừ một, nó bằng trừ x cộng một chia k. Dòng một là x chia k, trừ x cộng một chia k, x chia k." },
          { html: R`$$M^{-1}=\frac1k\begin{pmatrix}x&-(x+1)&x\\x&x&-(x+1)\\-(x+1)&x&x\end{pmatrix},\quad k=(x-1)(2x+1)$$<div class="callout">Đúng, nhưng phải xử lý <b>phân số chứa $x$</b> ở giữa chừng — dễ sai.</div>`,
            say: "Ghép ba dòng lại, ta được M mũ trừ một bằng một chia k nhân ma trận: x, trừ x cộng một, x; x, x, trừ x cộng một; trừ x cộng một, x, x. Với k bằng x trừ một nhân hai x cộng một. Cách này đúng, nhưng em để ý giữa chừng phải làm việc với phân số chứa x, rất dễ nhầm. Các cách sau sẽ ít rủi ro hơn." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức và phụ hợp (≈ 8 phút)", title: "det M = (x − 1)²(2x + 1), rồi M⁻¹ = adj M / det M", scenes: [
        { title: "Định thức: điều kiện khả nghịch", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $\det M$ bằng Sarrus, phân tích thành nhân tử. Sau đó lập 9 phần bù đại số, chuyển vị, chia cho $\det M$.</div>`,
            say: "Cách hai, cách thầy khuyên dùng. Em hãy dừng video và thử làm: tính định thức của M bằng quy tắc Sarrus rồi phân tích thành nhân tử. Sau đó lập chín phần bù đại số, chuyển vị, và chia cho định thức. Chú ý các phần bù đại số của bài này có chung một nhân tử, em sẽ thấy ngay khi tính.", wait: 75 },
          { html: R`Sarrus cho $M=\begin{pmatrix}x&x&1\\1&x&x\\x&1&x\end{pmatrix}$:<div class="callout">Chính: $x\cdot x\cdot x+x\cdot x\cdot x+1\cdot1\cdot1=2x^3+1$<br>Phụ: $1\cdot x\cdot x+x\cdot x\cdot1+x\cdot1\cdot x=3x^2$</div>$$\det M=2x^3-3x^2+1$$`,
            say: "Định thức theo Sarrus. Ba tích theo đường chéo chính: x nhân x nhân x bằng x ba, tích thứ hai cũng là x ba, tích thứ ba là một nhân một nhân một bằng một. Tổng là hai x ba cộng một. Ba tích theo chiều ngược lại: một nhân x nhân x, x nhân x nhân một, x nhân một nhân x, mỗi tích là x bình phương, tổng là ba x bình phương. Vậy định thức bằng hai x ba trừ ba x bình phương cộng một." },
          { html: R`$x=1$ là nghiệm: $2-3+1=0$. Chia (Horner) hệ số $2,-3,0,1$ cho $x-1$:<div class="callout">$2,\ -1,\ -1,\ \mid\ 0$ ⇒ $2x^2-x-1=(x-1)(2x+1)$</div>$$\det M=(x-1)^2(2x+1)$$`,
            say: "Phân tích thành nhân tử. Thử x bằng một: hai trừ ba cộng một bằng không, nên x bằng một là nghiệm. Chia đa thức cho x trừ một bằng sơ đồ Horner, hệ số là hai, trừ ba, không, một. Hạ hai xuống, nhân một cộng với trừ ba ra trừ một, nhân một cộng với không ra trừ một, nhân một cộng với một ra không, dư bằng không. Thương là hai x bình phương trừ x trừ một, bằng x trừ một nhân hai x cộng một. Vậy định thức bằng x trừ một bình phương nhân hai x cộng một." },
          { html: R`Khai triển $\det A(x)$ theo cột 1: $\det A(x)=1\cdot\det M$.<div class="box sum"><span class="lbl">Điều kiện</span>$\det A(x)=(x-1)^2(2x+1)\neq0\iff x\neq1,\ x\neq-\dfrac12$.</div>`,
            say: "Khai triển định thức của A theo cột một: chỉ có một số khác không là số một ở góc, nên định thức của A bằng định thức của M. Ma trận khả nghịch khi và chỉ khi định thức khác không, tức x khác một và x khác trừ một phần hai. Cách này lấy được điều kiện chỉ trong hai phút, nhanh hơn khử Gauss, và không sợ bỏ sót giá trị." }
        ]},
        { title: "Chín phần bù đại số và ma trận phụ hợp", kind: "practice", steps: [
          { html: R`Hàng 1 của bảng phần bù đại số:<div class="callout">$\tilde m_{11}=\begin{vmatrix}x&x\\1&x\end{vmatrix}=x^2-x=x(x-1)$</div><div class="callout">$\tilde m_{12}=-\begin{vmatrix}1&x\\x&x\end{vmatrix}=-(x-x^2)=x(x-1)$</div><div class="callout">$\tilde m_{13}=\begin{vmatrix}1&x\\x&1\end{vmatrix}=1-x^2=-(x-1)(x+1)$</div>`,
            say: "Phần bù đại số hàng một. M một một: bỏ dòng một cột một, còn x, x; một, x, định thức x bình phương trừ x, bằng x nhân x trừ một. M một hai: bỏ dòng một cột hai, còn một, x; x, x, định thức x trừ x bình phương, ô một hai mang dấu trừ nên được x nhân x trừ một. M một ba: còn một, x; x, một, định thức một trừ x bình phương, bằng trừ x trừ một nhân x cộng một." },
          { html: R`Hàng 2:<div class="callout">$\tilde m_{21}=-\begin{vmatrix}x&1\\1&x\end{vmatrix}=-(x^2-1)=-(x-1)(x+1)$</div><div class="callout">$\tilde m_{22}=\begin{vmatrix}x&1\\x&x\end{vmatrix}=x^2-x=x(x-1)$</div><div class="callout">$\tilde m_{23}=-\begin{vmatrix}x&x\\x&1\end{vmatrix}=-(x-x^2)=x(x-1)$</div>`,
            say: "Hàng hai. M hai một: bỏ dòng hai cột một, còn x, một; một, x, định thức x bình phương trừ một, ô hai một mang dấu trừ nên được trừ x trừ một nhân x cộng một. M hai hai: còn x, một; x, x, định thức x bình phương trừ x, bằng x nhân x trừ một. M hai ba: còn x, x; x, một, định thức x trừ x bình phương, mang dấu trừ nên được x nhân x trừ một." },
          { html: R`Hàng 3:<div class="callout">$\tilde m_{31}=\begin{vmatrix}x&1\\x&x\end{vmatrix}=x(x-1)$</div><div class="callout">$\tilde m_{32}=-\begin{vmatrix}x&1\\1&x\end{vmatrix}=-(x-1)(x+1)$</div><div class="callout">$\tilde m_{33}=\begin{vmatrix}x&x\\1&x\end{vmatrix}=x(x-1)$</div>`,
            say: "Hàng ba. M ba một: bỏ dòng ba cột một, còn x, một; x, x, định thức x bình phương trừ x, bằng x nhân x trừ một. M ba hai: còn x, một; một, x, định thức x bình phương trừ một, ô ba hai mang dấu trừ nên được trừ x trừ một nhân x cộng một. M ba ba: còn x, x; một, x, định thức x bình phương trừ x, bằng x nhân x trừ một. Em để ý: mọi phần bù đều chia hết cho x trừ một." },
          { html: R`Đặt nhân tử chung $(x-1)$, rồi <b>chuyển vị</b>:$$\widetilde M=(x-1)\begin{pmatrix}x&-(x+1)&x\\x&x&-(x+1)\\-(x+1)&x&x\end{pmatrix}$$<div class="callout">Hàng 1 của bảng phần bù là $(x,x,-(x+1))$ ⇒ thành <b>cột 1</b> của $\widetilde M$.</div>`,
            say: "Đặt x trừ một làm nhân tử chung của cả bảng. Bảng phần bù đại số, sau khi rút nhân tử, có hàng một là x, x, trừ x cộng một; hàng hai là trừ x cộng một, x, x; hàng ba là x, trừ x cộng một, x. Chuyển vị: hàng thành cột. Ma trận phụ hợp có hàng một là x, trừ x cộng một, x; hàng hai là x, x, trừ x cộng một; hàng ba là trừ x cộng một, x, x. Đừng quên chuyển vị, đó là lỗi hay gặp." },
          { html: R`$$M^{-1}=\frac{\widetilde M}{\det M}=\frac{(x-1)}{(x-1)^2(2x+1)}\begin{pmatrix}\cdots\end{pmatrix}=\frac1k\begin{pmatrix}x&-(x+1)&x\\x&x&-(x+1)\\-(x+1)&x&x\end{pmatrix}$$$k=(x-1)(2x+1)$ — <b>trùng Cách 1</b> ✔.`,
            say: "Chia cho định thức. Tử số có nhân tử x trừ một, mẫu số có x trừ một bình phương nhân hai x cộng một. Rút gọn một thừa số x trừ một, còn lại một chia x trừ một nhân hai x cộng một, đó là một chia k. Ma trận nghịch đảo của M bằng một chia k nhân ma trận ở trên, trùng hoàn toàn với Cách một. Nhưng cách này không phải xử lý phân số chứa x giữa chừng, nên an toàn hơn." },
          { html: R`$$A(x)^{-1}=\begin{pmatrix}1&0&0&0\\0&\frac xk&-\frac{x+1}k&\frac xk\\0&\frac xk&\frac xk&-\frac{x+1}k\\0&-\frac{x+1}k&\frac xk&\frac xk\end{pmatrix}$$$k=(x-1)(2x+1)$, với $x\neq1,\ x\neq-\tfrac12$.`,
            say: "Ghép lại với số một ở góc và các số không ở dòng cột đầu, ta được ma trận nghịch đảo của A của x. Dòng hai là không, x chia k, trừ x cộng một chia k, x chia k. Dòng ba là không, x chia k, x chia k, trừ x cộng một chia k. Dòng bốn là không, trừ x cộng một chia k, x chia k, x chia k. Với k bằng x trừ một nhân hai x cộng một, và x khác một, x khác trừ một phần hai." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Ma trận tuần hoàn, ngoài giáo trình (≈ 5 phút)", title: "Chỉ tìm dòng đầu của M⁻¹: ba ẩn thay vì chín", scenes: [
        { title: "Đoán dạng nghịch đảo rồi giải ba ẩn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Nhận ra mỗi dòng của $M$ là dịch vòng của dòng trên. Gọi dòng đầu của $M^{-1}$ là $(p,q,r)$ và giải $(p,q,r)\cdot M=(1,0,0)$.</div>`,
            say: "Cách ba, cách ngoài giáo trình. Em hãy dừng video và thử làm: nhận ra mỗi dòng của M là dịch vòng của dòng trên. Gọi dòng đầu của ma trận nghịch đảo là p, q, r, rồi giải phương trình p, q, r nhân M bằng một, không, không. Đây là hệ chỉ ba ẩn.", wait: 75 },
          { html: R`$(x,x,1)\to(1,x,x)\to(x,1,x)$: mỗi dòng là dòng trước <b>dịch sang phải một ô</b>, ô cuối chuyển lên đầu. ⇒ $M$ tuần hoàn ⇒ $M^{-1}$ cũng tuần hoàn.`,
            say: "Nhận dạng. Dòng một là x, x, một. Dịch sang phải một ô, ô cuối là số một chuyển lên đầu, ta được dòng hai là một, x, x. Dịch tiếp, ta được dòng ba là x, một, x. Vậy M là ma trận tuần hoàn. Theo tính chất ngoài giáo trình, nghịch đảo của nó cũng tuần hoàn, nên chỉ cần dòng đầu p, q, r, hai dòng còn lại là dịch vòng." },
          { html: R`$(p,q,r)\,M=p\cdot D_1+q\cdot D_2+r\cdot D_3=(1,0,0)$, theo từng cột:<div class="callout">$xp+q+xr=1\quad(1)$<br>$xp+xq+r=0\quad(2)$<br>$p+xq+xr=0\quad(3)$</div>`,
            say: "Nhân dòng p, q, r với M bằng p lần dòng một của M, cộng q lần dòng hai, cộng r lần dòng ba. Đồng nhất với một, không, không, theo từng cột. Cột một: x p cộng q cộng x r bằng một. Cột hai: x p cộng x q cộng r bằng không. Cột ba: p cộng x q cộng x r bằng không. Ba phương trình, ba ẩn p, q, r, với x là tham số." },
          { html: R`$(2)-(3)$: $(x-1)p+(1-x)r=0$ ⇒ $(x-1)(p-r)=0$.<div class="callout">$x\neq1$ ⇒ $p=r$.</div>`,
            say: "Lấy phương trình hai trừ phương trình ba. Vế trái: x p trừ p, cộng r trừ x r, bằng x trừ một nhân p, trừ x trừ một nhân r. Tức x trừ một nhân p trừ r bằng không. Vì ta đã loại x bằng một, nên chia được cho x trừ một, suy ra p bằng r. Một ẩn đã bị loại, chỉ còn hai ẩn." },
          { html: R`Thế $r=p$ vào (1): $2xp+q=1\Rightarrow q=1-2xp$.<br>Thế vào (2): $xp+x(1-2xp)+p=0$$$p\,(x+1-2x^2)=-x\ \Rightarrow\ p=\frac{x}{2x^2-x-1}=\frac xk$$`,
            say: "Thế r bằng p vào phương trình một: hai x p cộng q bằng một, nên q bằng một trừ hai x p. Thế tiếp vào phương trình hai: x p cộng x nhân một trừ hai x p, cộng p, bằng không. Gom lại: p nhân x cộng một trừ hai x bình phương, cộng x bằng không. Vì hai x bình phương trừ x trừ một chính là k, nên p nhân trừ k cộng x bằng không, suy ra p bằng x chia k." },
          { html: R`$q=1-\dfrac{2x^2}k=\dfrac{k-2x^2}k=-\dfrac{x+1}k,\qquad r=p=\dfrac xk$<div class="box sum"><span class="lbl">Dòng đầu của $M^{-1}$</span>$\dfrac1k\,(x,\ -(x+1),\ x)$ — dòng 2, 3 là dịch vòng sang phải.</div>`,
            say: "Tính q bằng một trừ hai x bình phương chia k, quy đồng ra k trừ hai x bình phương chia k. Vì k là hai x bình phương trừ x trừ một, nên k trừ hai x bình phương bằng trừ x trừ một, vậy q bằng trừ x cộng một chia k. Còn r bằng p bằng x chia k. Dòng đầu của M mũ trừ một là một chia k nhân x, trừ x cộng một, x. Dòng hai là dịch vòng sang phải, dòng ba dịch tiếp." },
          { html: R`Kiểm bằng nhân (bắt buộc với Cách 3): dòng 1 của $M$ $(x,x,1)$ với cột 1 $\tfrac1k(x,x,-(x+1))$:<div class="callout">$\dfrac{x^2+x^2-x-1}k=\dfrac{2x^2-x-1}k=\dfrac kk=1$ ✔</div>Với cột 2 $\tfrac1k(-(x+1),x,x)$: $\dfrac{-x^2-x+x^2+x}k=0$ ✔`,
            say: "Cuối cùng kiểm bằng phép nhân, bước bắt buộc với cách này. Dòng một của M là x, x, một, nhân cột một của nghịch đảo là x, x, trừ x cộng một, chia k. Ta được x bình phương cộng x bình phương trừ x trừ một, chia k, bằng hai x bình phương trừ x trừ một chia k, bằng một. Nhân với cột hai: trừ x bình phương trừ x, cộng x bình phương cộng x, bằng không. Đúng. Kết quả trùng Cách một và Cách hai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Tách khối + Gauss–Jordan</td><td>II §2.9, §3.7</td><td>≈ 8 phút</td></tr><tr><td>2. Định thức + phụ hợp</td><td>V §3, §4.1</td><td>≈ 8 phút</td></tr><tr><td>3. Tuần hoàn</td><td>ngoài sách</td><td>≈ 5 phút</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, tách khối rồi Gauss Jordan, chương hai, khoảng tám phút, vì phải làm với phân số chứa x. Cách hai, định thức và phụ hợp, chương năm, cũng khoảng tám phút nhưng riêng phần điều kiện khả nghịch chỉ mất hai phút. Cách ba, ma trận tuần hoàn, ngoài giáo trình, khoảng năm phút, nhưng phải kiểm lại bằng phép nhân." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>① Luôn <b>tách khối</b> trước. ② Điều kiện khả nghịch: <b>Cách 2</b> (định thức) — 2 phút, không bỏ sót $x=-\tfrac12$. ③ Tìm $M^{-1}$ có tham số: <b>phụ hợp</b> — không phải chia cho biểu thức chứa $x$ giữa chừng.</div>`,
            say: "Cho bài này, thầy khuyên ba điều. Một: luôn tách khối trước, vì nó đưa bài cấp bốn về cấp ba. Hai: để tìm điều kiện khả nghịch, dùng định thức, chỉ hai phút và không sợ bỏ sót x bằng trừ một phần hai. Ba: để tìm ma trận ngược có tham số, dùng phụ hợp, vì không phải chia cho biểu thức chứa x ở giữa chừng như Gauss Jordan. Cách ba để kiểm hoặc khi em đã quen." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① Có dòng/cột của $I$ ⇒ tách khối.<br>② Hỏi “khi nào khả nghịch” ⇒ $\det\neq0$, <b>phân tích thành nhân tử</b>.<br>③ Cấp $3$ có tham số ⇒ phụ hợp.<br>④ Cấp $\ge4$, số cụ thể ⇒ Gauss–Jordan.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: có dòng hoặc cột của ma trận đơn vị thì tách khối. Hai: đề hỏi khi nào khả nghịch thì tính định thức và phân tích thành nhân tử, mỗi nhân tử bằng không cho một giá trị bị loại. Ba: ma trận cấp ba có tham số thì dùng phụ hợp. Bốn: ma trận cấp bốn trở lên mà số cụ thể thì mới dùng Gauss Jordan." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Tổng mỗi dòng của $M$ bằng $2x+1$</span>$M\begin{pmatrix}1\\1\\1\end{pmatrix}=(2x+1)\begin{pmatrix}1\\1\\1\end{pmatrix}$<div class="callout">$x=-\tfrac12$ ⇒ $M\cdot(1,1,1)^t=0$ ⇒ không khả nghịch, nhìn ra trong 5 giây.</div></div>`,
            say: "Mẹo thứ nhất, nhìn ra giá trị trừ một phần hai chỉ trong năm giây. Cộng ba số trên mỗi dòng của M: x cộng x cộng một, một cộng x cộng x, x cộng một cộng x, đều bằng hai x cộng một. Vậy M nhân cột toàn số một bằng hai x cộng một nhân cột đó. Khi x bằng trừ một phần hai, M nhân cột toàn số một ra không, nên M không khả nghịch. Còn x bằng một thì M toàn số một." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử $x=0$ (ma trận hoán vị)</span>$M=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$, $\ M^{-1}={}^tM=\begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix}$.<br>Công thức: $k=-1$, $\ \frac1k\begin{pmatrix}0&-1&0\\0&0&-1\\-1&0&0\end{pmatrix}$ ✔.</div>`,
            say: "Mẹo thứ hai, thử với x bằng không, giá trị đơn giản nhất. Khi đó M là ma trận hoán vị, mỗi dòng có đúng một số một, và nghịch đảo của ma trận hoán vị chính là chuyển vị của nó. Còn công thức của ta cho k bằng trừ một, và một chia k nhân ma trận có các số trừ một, ra đúng ma trận chuyển vị. Hai kết quả trùng nhau, vậy công thức rất có thể đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử $x=2$</span>$k=(1)(5)=5$, $M^{-1}=\tfrac15\begin{pmatrix}2&-3&2\\2&2&-3\\-3&2&2\end{pmatrix}$.<div class="callout">Dòng 1 của $M$ $(2,2,1)$ × cột 1 $\tfrac15(2,2,-3)$: $\tfrac15(4+4-3)=1$ ✔</div></div>`,
            say: "Mẹo thứ ba, thử thêm một giá trị, ví dụ x bằng hai. Khi đó k bằng x trừ một nhân hai x cộng một, bằng một nhân năm, bằng năm. Dòng một của M là hai, hai, một. Cột một của nghịch đảo là một phần năm nhân hai, hai, trừ ba. Nhân từng cặp: bốn cộng bốn trừ ba bằng năm, chia năm bằng một. Đúng. Hai lần thử mất chưa đến một phút." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Chỉ thấy $x\neq1$ mà <b>quên $x=-\tfrac12$</b>.<br>② Quên <b>chuyển vị</b> bảng phần bù đại số.<br>③ Chia cho $1-x$ khi chưa loại $x=1$.<br>④ Viết $A^{-1}$ mà quên số $1$ ở góc và dòng/cột $0$.<br>⑤ Viết $\det A(x)=x\cdot\det M$ (nhầm hệ số khai triển).</div>`,
            say: "Các bẫy hay gặp. Một: chỉ thấy nhân tử x trừ một mà quên hai x cộng một, dẫn đến thiếu giá trị trừ một phần hai. Hai: quên chuyển vị bảng phần bù đại số. Ba: chia cho một trừ x khi chưa xét riêng x bằng một. Bốn: khi viết đáp số, quên số một ở góc và các số không ở dòng và cột đầu của ma trận cấp bốn. Năm: khai triển sai, viết định thức bằng x nhân định thức M, trong khi hệ số khai triển ở góc là một." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 36", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Bước</b></td><td><b>Kết quả</b></td></tr><tr><td>Định thức</td><td>$\det A=(x-1)^2(2x+1)$</td></tr><tr><td>Điều kiện</td><td>$x\neq1,\ x\neq-\tfrac12$</td></tr></table>$$M^{-1}=\tfrac1k\begin{pmatrix}x&-(x+1)&x\\x&x&-(x+1)\\-(x+1)&x&x\end{pmatrix}$$`,
            say: "Tóm tắt đáp số Bài ba mươi sáu. Tách khối, A của x bằng một, không, không, M. Định thức bằng x trừ một bình phương nhân hai x cộng một. Vậy A khả nghịch khi và chỉ khi x khác một và x khác trừ một phần hai. Ma trận nghịch đảo của M bằng một chia k nhân ma trận ở bảng, với k bằng x trừ một nhân hai x cộng một. Ma trận nghịch đảo của A có số một ở góc và khối M mũ trừ một ở dưới." },
        ]},
        { title: "Chiến lược khi thi", kind: "recap", steps: [
          { html: R`<div class="callout">$k=(x-1)(2x+1)$, $\ A(x)^{-1}=\begin{pmatrix}1&0\\0&M^{-1}\end{pmatrix}$.</div><div class="callout">🎯 Đề thi: <b>tách khối</b> → <b>định thức, phân tích nhân tử</b> → <b>phụ hợp</b> → kiểm bằng <b>$x=0$</b> và <b>tổng mỗi dòng $=2x+1$</b>. Nhớ <b>cả hai</b> giá trị loại: $1$ và $-\tfrac12$.</div>`,
            say: "Chiến lược thi cho dạng này. Bước một, tách khối nếu có dòng và cột của ma trận đơn vị. Bước hai, tính định thức và phân tích thành nhân tử để tìm điều kiện khả nghịch. Bước ba, dùng phụ hợp để viết nghịch đảo. Cuối cùng kiểm bằng giá trị x bằng không, và bằng nhận xét tổng mỗi dòng của M bằng hai x cộng một. Em nhớ cả hai giá trị bị loại là một và trừ một phần hai. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
