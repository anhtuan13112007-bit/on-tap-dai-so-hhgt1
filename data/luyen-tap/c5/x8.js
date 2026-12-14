/* Video giải bài — Chương 5, x8: Bổ sung — ma trận phản đối xứng cấp lẻ có định thức bằng 0 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/x8"] = {
    id: "g-x8", title: "Bổ sung — Ma trận phản đối xứng cấp lẻ có định thức bằng 0", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bổ sung x8 — Dạng 4</h3><div class="box q"><span class="lbl">Đề bài</span>Ma trận vuông $A$ gọi là <b>phản đối xứng</b> nếu $\,{}^tA=-A$. Chứng minh: nếu $A$ phản đối xứng cấp $n$ <b>lẻ</b> thì $\det A=0$. Cho ví dụ ma trận phản đối xứng cấp 2 có định thức khác 0.</div>`,
            say: "Chào em. Đây là video bài bổ sung x tám, thuộc dạng bốn. Một ma trận vuông gọi là phản đối xứng nếu chuyển vị của A bằng âm A. Đề yêu cầu hai việc. Việc thứ nhất: chứng minh nếu A phản đối xứng và cấp n là số lẻ thì định thức của A bằng không. Việc thứ hai: cho ví dụ một ma trận phản đối xứng cấp hai mà định thức khác không." },
          { html: R`<div class="chips"><span class="chip c1">$\,{}^tA=-A$</span><span class="chip c2">$n$ <b>lẻ</b></span><span class="chip c3">chứng minh $\det A=0$</span><span class="chip c4">ví dụ cấp 2</span></div><div class="callout">Chỉ có <b>một</b> hướng chứng minh chuẩn: lấy $\det$ hai vế. Ví dụ cấp 2: $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ có $\det=1$.</div>`,
            say: "Thầy gạch chân dữ kiện. Một: điều kiện là chuyển vị của A bằng âm A, một đẳng thức giữa hai ma trận, nên ta có thể lấy định thức hai vế. Hai: cấp n lẻ, chữ lẻ này là chìa khóa. Ba: ví dụ cấp hai để chỉ ra rằng với cấp chẵn thì điều này không còn đúng. Hướng chứng minh chuẩn chỉ có một, và đáp số ví dụ là ma trận không, một, âm một, không, có định thức bằng một." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 — lấy định thức hai vế", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu nhận ra</span>Đề cho một <b>đẳng thức giữa các ma trận</b> (ở đây $\,{}^tA=-A$) và hỏi về $\det$. Khuôn của dạng 4: <b>lấy $\det$ hai vế</b>, rồi dùng $\det{}^tA=\det A$ và $\det(\lambda A)=\lambda^n\det A$.</div>`,
            say: "Nhận diện. Đề cho một đẳng thức giữa các ma trận, ở đây chuyển vị của A bằng âm A, rồi hỏi về định thức. Đây là khuôn quen thuộc của dạng bốn: lấy định thức hai vế, rồi dùng hai công thức, định thức chuyển vị bằng định thức, và định thức của lambda A bằng lambda mũ n nhân định thức A. Bài năm của giáo trình cũng cùng khuôn này." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $\det$ hai vế — §2.1, 2.2</span><span class="chip c2">Cách 2: ghép cặp hạng tử — §1.4</span><span class="chip c3">Cách 3: kiểm cấp 3 (Sarrus)</span></div>`,
            say: "Bài này có một hướng chứng minh chuẩn, và hai cách phụ. Cách một: lấy định thức hai vế, ba dòng. Cách hai: đi từ định nghĩa định thức, ghép các hạng tử thành từng cặp triệt tiêu nhau. Cách này đúng nhưng dài, thầy chỉ trình bày ý chính. Cách ba: kiểm với ma trận cấp ba tổng quát bằng quy tắc Sarrus, chỉ để minh họa, chưa phải chứng minh. Sau đó là ví dụ cấp hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Chuyển vị, λⁿ, định nghĩa định thức, Sarrus", scenes: [
        { title: "Hai công thức cho Cách 1", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.1 — định thức chuyển vị</span>$$\det{}^tA=\det A.$$ Vì $\sigma\mapsto\sigma^{-1}$ là song ánh của $\mathcal S_n$ và $\epsilon(\sigma^{-1})=\epsilon(\sigma)$.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm một. Định thức của ma trận chuyển vị bằng định thức của ma trận gốc. Lý do là định thức được tính bằng tổng theo mọi hoán vị, hoán vị và hoán vị ngược có cùng ký số, nên chuyển vị chỉ làm đảo thứ tự các hạng tử, không đổi tổng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — (D2)</span>$\det(\dots,\alpha a_j,\dots)=\alpha\det(\dots,a_j,\dots)$ ⇒ $$\det(\lambda A)=\lambda^n\det A.$$ Với $\lambda=-1$: $\det(-A)=(-1)^n\det A$.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm hai, tính chất D hai. Đưa hệ số ra khỏi một cột. Nhân cả ma trận cấp n với lambda là nhân cả n cột, nên định thức của lambda A bằng lambda mũ n nhân định thức A. Trường hợp riêng lambda bằng âm một: định thức của âm A bằng âm một mũ n nhân định thức A. Với n lẻ, âm một mũ n bằng âm một." }
        ]},
        { title: "Định nghĩa cho Cách 2, cấp 2 và Sarrus", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §1.4 — định nghĩa</span>$$\det A=\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)\prod_{i=1}^{n}a_{\sigma(i)\,i}.$$ Nhớ: $\epsilon(\sigma^{-1})=\epsilon(\sigma)$ (§1.3). Phản đối xứng: $a_{ji}=-a_{ij}$, $a_{ii}=0$.</div>`,
            say: "Lý thuyết thứ ba, cho cách hai, mục một chấm bốn. Định thức là tổng, theo mọi hoán vị sigma, của ký số nhân tích các phần tử a sigma i i. Ta cần nhớ thêm hoán vị ngược có cùng ký số. Và với ma trận phản đối xứng, phần tử đối xứng qua đường chéo đối nhau, a j i bằng âm a i j, đặc biệt các phần tử trên đường chéo đều bằng không." },
          { html: R`<div class="box def"><span class="lbl">Ch. V ví dụ 1.5a — cấp 2, cấp 3</span>$$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$$Cấp 3 (Sarrus): 3 tích theo đường chéo xuôi mang dấu $+$, 3 tích theo đường chéo ngược mang dấu $-$.</div>`,
            say: "Lý thuyết thứ tư, cho cách ba và cho ví dụ cấp hai, ví dụ một chấm năm a của chương năm. Định thức cấp hai bằng a nhân d trừ b nhân c, đường chéo chính trừ đường chéo phụ. Định thức cấp ba tính bằng quy tắc Sarrus, ba tích theo đường chéo xuôi mang dấu cộng, ba tích theo đường chéo ngược mang dấu trừ." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: Lấy định thức hai vế", title: "Cách chuẩn: ba dòng (≈ 2 phút)", scenes: [
        { title: "Chứng minh det A = 0", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Lấy $\det$ hai vế của $\,{}^tA=-A$. Vế trái: §2.1. Vế phải: (D2) với $n$ lẻ. Kết luận $\det A=0$ và nói rõ vì sao chia được cho $2$.</div>`,
            say: "Cách một, ý a: chứng minh. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: lấy định thức hai vế của đẳng thức chuyển vị của A bằng âm A. Vế trái dùng mục hai chấm một, vế phải dùng tính chất D hai với n lẻ. Cuối cùng giải ra định thức A bằng không, và nhớ nói rõ vì sao được phép chia cho hai.", wait: 120 },
          { html: R`$$\,{}^tA=-A\ \Longrightarrow\ \det({}^tA)=\det(-A)$$<div class="callout">Hai ma trận bằng nhau thì định thức bằng nhau — ta lấy $\det$ cả hai vế.</div>`,
            say: "Bước một. Giả thiết cho đẳng thức giữa hai ma trận: chuyển vị của A bằng âm A. Hai ma trận bằng nhau thì định thức của chúng bằng nhau, nên ta lấy định thức cả hai vế. Ta được định thức của chuyển vị A bằng định thức của âm A." },
          { html: R`$$\det({}^tA)=\det A\qquad(\text{§2.1})$$<div class="callout">Vế trái <b>chính là</b> $\det A$.</div>`,
            say: "Bước hai, vế trái. Theo mệnh đề hai chấm một, định thức của chuyển vị bằng định thức của chính ma trận. Vậy vế trái bằng định thức của A. Chưa cần dùng gì thêm về phản đối xứng." },
          { html: R`$$-A=(-1)\cdot A\ \Rightarrow\ \det(-A)=(-1)^n\det A\qquad(\text{D2})$$<div class="callout">$A$ có $n$ cột, mỗi cột bị nhân với $-1$ ⇒ đưa ra ngoài $n$ lần dấu trừ.</div>`,
            say: "Bước ba, vế phải. Âm A là ma trận A nhân với số âm một, cấp n nên có n cột, mỗi cột được nhân với âm một. Theo D hai, đưa hệ số ra ngoài từng cột, ta được âm một mũ n nhân định thức A. Số mũ n chính là cấp của ma trận." },
          { html: R`$$n\ \text{lẻ}\ \Rightarrow\ (-1)^n=-1\ \Rightarrow\ \det(-A)=-\det A$$`,
            say: "Bước bốn, dùng giả thiết n lẻ. Âm một mũ một số lẻ bằng âm một, ví dụ n bằng ba thì âm một mũ ba bằng âm một. Vậy định thức của âm A bằng âm định thức của A. Đây là chỗ duy nhất của chứng minh cần đến chữ lẻ." },
          { html: R`$$\det A=-\det A\ \Rightarrow\ 2\det A=0\ \Rightarrow\ \det A=0$$`,
            say: "Bước năm, ghép hai vế lại. Vế trái bằng định thức A, vế phải bằng âm định thức A, nên định thức A bằng âm định thức A. Chuyển vế, hai nhân định thức A bằng không. Chia cho hai, định thức A bằng không. Đây là kết luận của ý a." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao chia được cho 2?</span>Ta làm việc trên $\mathbb R$ (hay $\mathbb C$): $2\neq0$ và có số nghịch đảo $\frac12$ ⇒ $2\det A=0$ cho $\det A=0$. Trong $K=\mathbb Z/2$ thì $2=0$ và <b>không</b> suy ra được.</div>`,
            say: "Một chi tiết quan trọng cần viết rõ trong bài làm: vì sao chia được cho hai. Ta làm việc trên số thực hoặc số phức, nơi hai khác không và có nghịch đảo là một phần hai. Nên từ hai nhân định thức A bằng không ra định thức A bằng không. Còn trên trường chỉ có hai phần tử, hai bằng không, phép suy ra này không còn đúng. Thầy nhắc điều này ngoài đề, để em hiểu vì sao phải ghi ra." }
        ]},
        { title: "Ý b) Ví dụ cấp 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Tìm ma trận $A\in Mat(2)$ với $\,{}^tA=-A$ và $\det A\neq0$. Gợi ý: đường chéo toàn $0$; chỉ còn một số $a$ ở góc trên phải.</div>`,
            say: "Ý b, ví dụ cấp hai. Em hãy dừng video và thử trước. Gợi ý: ma trận phản đối xứng có đường chéo toàn số không, vì phần tử a i i bằng âm a i i nên bằng không. Chỉ còn một số a ở góc trên bên phải, góc dưới bên trái là âm a. Chọn a khác không rồi tính định thức.", wait: 60 },
          { html: R`$$A=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad {}^tA=\begin{pmatrix}0&-1\\1&0\end{pmatrix}=-A$$`,
            say: "Chọn ma trận A có hàng một là không, một và hàng hai là âm một, không. Chuyển vị đổi hàng thành cột: hàng một là không, âm một, hàng hai là một, không. So với âm A, nhân từng phần tử với âm một, được không, âm một, một, không. Hai ma trận bằng nhau, nên A phản đối xứng." },
          { html: R`$$\det A=0\cdot0-1\cdot(-1)=0+1=1\neq0$$<div class="callout">Cấp $2$ là số <b>chẵn</b>: kết luận $\det A=0$ <b>không</b> còn đúng — chữ "lẻ" là cần thiết.</div>`,
            say: "Định thức cấp hai bằng a nhân d trừ b nhân c: không nhân không trừ một nhân âm một, bằng không cộng một, bằng một, khác không. Ví dụ này cho thấy điều kiện cấp lẻ là cần thiết. Ở cấp chẵn thì âm một mũ n bằng một, và đẳng thức định thức A bằng định thức A không cho thông tin gì." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: Ghép cặp hạng tử", title: "Ý chính của chứng minh theo định nghĩa (≈ 8 phút)", scenes: [
        { title: "Hạng tử của σ và của σ⁻¹", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng minh bằng định nghĩa $\det A=\sum\epsilon(\sigma)\prod a_{\sigma(i)i}$: so sánh hạng tử của $\sigma$ với hạng tử của $\sigma^{-1}$. Dùng $a_{ji}=-a_{ij}$.</div>`,
            say: "Cách hai, đi từ định nghĩa, và đây là cách dài. Em hãy dừng video và thử xem em tiến được tới đâu. Gợi ý: so sánh hạng tử ứng với sigma và hạng tử ứng với sigma ngược, dùng a j i bằng âm a i j. Nếu không làm trọn được cũng không sao, thầy sẽ trình bày ý chính ngay sau đây. Với bài thi, cách một là đủ.", wait: 120 },
          { html: R`<div class="callout"><b>Ý tưởng:</b> ghép hạng tử của $\sigma$ với hạng tử của $\sigma^{-1}$. Chúng <b>cùng ký số</b>, và hạng tử này bằng $(-1)^n$ lần hạng tử kia. Khi $n$ lẻ: hai hạng tử <b>đối nhau</b> ⇒ triệt tiêu.</div>`,
            say: "Ý tưởng chính. Trong tổng định thức, ta ghép mỗi hoán vị sigma với hoán vị ngược của nó. Hai hạng tử này có cùng ký số. Và ta sẽ chứng minh hạng tử này bằng âm một mũ n lần hạng tử kia. Khi n lẻ, hai hạng tử đối nhau, nên cộng lại bằng không, triệt tiêu từng cặp." },
          { html: R`$$T(\sigma)=\prod_{i=1}^{n}a_{\sigma(i)\,i}\ \xrightarrow{\ j=\sigma(i)\ }\ \prod_{j=1}^{n}a_{j\,\sigma^{-1}(j)}$$<div class="callout">Chỉ đổi cách đánh số các thừa số (đặt $j=\sigma(i)$, tức $i=\sigma^{-1}(j)$) — tích không đổi.</div>`,
            say: "Bước một, viết lại hạng tử của sigma. Đặt T sigma là tích a sigma i i. Ta đổi tên chỉ số: đặt j bằng sigma của i, tức i bằng sigma ngược của j. Khi i chạy khắp từ một đến n thì j cũng chạy khắp từ một đến n. Tích trở thành tích theo j của a j, sigma ngược của j. Chỉ là đánh số lại các thừa số, giá trị không đổi." },
          { html: R`$$a_{j\,\sigma^{-1}(j)}=-\,a_{\sigma^{-1}(j)\,j}\qquad(a_{pq}=-a_{qp})$$$$\Rightarrow\ T(\sigma)=(-1)^n\prod_{j}a_{\sigma^{-1}(j)\,j}=(-1)^nT(\sigma^{-1})$$`,
            say: "Bước hai, dùng phản đối xứng. Mỗi thừa số a j, sigma ngược của j bằng âm a sigma ngược của j, j, vì đổi chỗ hai chỉ số thì đổi dấu. Có n thừa số nên có n dấu trừ, ra âm một mũ n. Phần còn lại là tích theo j của a sigma ngược của j, j, đúng là hạng tử T của sigma ngược. Vậy T sigma bằng âm một mũ n nhân T sigma ngược." },
          { html: R`<div class="callout">$n$ lẻ ⇒ $T(\sigma)=-T(\sigma^{-1})$ và $\epsilon(\sigma)=\epsilon(\sigma^{-1})$ ⇒ $$\epsilon(\sigma)T(\sigma)+\epsilon(\sigma^{-1})T(\sigma^{-1})=0.$$</div>`,
            say: "Bước ba, ghép cặp. Với n lẻ, T sigma bằng âm T sigma ngược. Và ký số của hai hoán vị bằng nhau. Cho nên hai số hạng ký số nhân T của sigma và của sigma ngược cộng lại bằng không. Mỗi cặp sigma khác sigma ngược góp không vào định thức." },
          { html: R`<div class="callout"><b>Còn trường hợp $\sigma=\sigma^{-1}$</b> (hai hạng tử trùng nhau): $n$ lẻ ⇒ $\sigma$ có <b>điểm cố định</b> $i$ ($\sigma(i)=i$) ⇒ $T(\sigma)$ chứa $a_{ii}=0$ ⇒ $T(\sigma)=0$.</div>`,
            say: "Bước bốn, trường hợp sigma bằng sigma ngược. Khi đó hạng tử không ghép được với hạng tử nào khác. Hoán vị bằng nghịch đảo của chính nó nghĩa là sigma bình phương bằng đồng nhất, tức sigma chỉ đổi chỗ từng cặp số. Mà n là số lẻ nên không thể chia hết các số thành các cặp, luôn còn ít nhất một số i đứng yên. Hạng tử khi đó chứa a i i, bằng không vì đường chéo phản đối xứng toàn không. Vậy hạng tử đó cũng bằng không." },
          { html: R`<div class="callout"><b>Ví dụ $n=3$.</b> $A=\begin{pmatrix}0&a&b\\-a&0&c\\-b&-c&0\end{pmatrix}$: $\sigma=2\,3\,1$ cho $a_{21}a_{32}a_{13}=(-a)(-c)(b)=abc$;<br>$\sigma^{-1}=3\,1\,2$ cho $a_{31}a_{12}a_{23}=(-b)(a)(c)=-abc$. Cùng dấu $+$ ⇒ triệt tiêu ✔.</div>`,
            say: "Ví dụ cho n bằng ba để thấy cách ghép hoạt động. Ma trận phản đối xứng cấp ba có ba số tự do a, b, c. Hoán vị hai, ba, một cho hạng tử a hai một, a ba hai, a một ba, bằng âm a, nhân âm c, nhân b, bằng a b c. Hoán vị ngược là ba, một, hai cho hạng tử a ba một, a một hai, a hai ba, bằng âm b, nhân a, nhân c, bằng âm a b c. Cả hai hoán vị cùng ký số dương, nên hai hạng tử cộng lại bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>Mọi hoán vị: hoặc ghép được cặp $\{\sigma,\sigma^{-1}\}$ triệt tiêu, hoặc có điểm cố định nên hạng tử bằng $0$ ⇒ $\det A=0$. Đúng — nhưng dài hơn Cách 1 nhiều.</div>`,
            say: "Kết luận cách hai. Mỗi hoán vị thuộc một trong hai loại: loại khác hoán vị ngược của nó, được ghép cặp và triệt tiêu, hoặc loại bằng hoán vị ngược, có điểm cố định nên hạng tử bằng không. Vậy tổng bằng không, định thức bằng không. Cách này đúng, và cho thấy bản chất, nhưng cần nhiều bước, khoảng tám phút. Trong phòng thi em dùng cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: Kiểm cấp 3 bằng Sarrus", title: "Chỉ minh họa, không phải chứng minh (≈ 1 phút)", scenes: [
        { title: "Sarrus cho phản đối xứng cấp 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính bằng Sarrus định thức $\begin{vmatrix}0&a&b\\-a&0&c\\-b&-c&0\end{vmatrix}$.</div>`,
            say: "Cách ba, kiểm với cấp ba. Em hãy dừng video và thử. Gợi ý: dùng quy tắc Sarrus cho ma trận phản đối xứng cấp ba tổng quát, có các phần tử không, a, b ở hàng một, âm a, không, c ở hàng hai, âm b, âm c, không ở hàng ba. Có sáu tích, ba cộng và ba trừ.", wait: 60 },
          { html: R`$$\underbrace{0\cdot0\cdot0+a\cdot c\cdot(-b)+b\cdot(-a)\cdot(-c)}_{\text{3 đường chéo xuôi}}$$$$\underbrace{-\,b\cdot0\cdot(-b)-c\cdot(-c)\cdot0-0\cdot a\cdot(-a)}_{\text{3 đường chéo ngược}}$$`,
            say: "Ba tích theo đường chéo xuôi: không nhân không nhân không bằng không. Tích thứ hai: a nhân c nhân âm b bằng âm a b c. Tích thứ ba: b nhân âm a nhân âm c bằng cộng a b c. Ba tích theo đường chéo ngược, mỗi tích đều chứa một phần tử trên đường chéo chính là số không, nên bằng không." },
          { html: R`$$\det=0-abc+abc-0-0-0=0\ \checkmark$$<div class="callout">Khớp kết luận. Nhưng chỉ cho <b>một</b> cấp ($n=3$), nên chỉ để minh họa; Cách 1 mới chứng minh cho mọi $n$ lẻ.</div>`,
            say: "Cộng lại: không, trừ a b c, cộng a b c, và ba số không. Kết quả bằng không. Khớp với kết luận. Nhưng chú ý, ta chỉ kiểm được cấp ba, chưa nói gì về cấp năm hay cấp bảy. Nên cách này chỉ để minh họa và để em tự kiểm tin lại, không thay được chứng minh tổng quát." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Ý b) — Cách 4: Dạng tổng quát cấp 2", title: "Ma trận (0, a; −a, 0) với a khác 0 (≈ 30 giây)", scenes: [
        { title: "Họ ví dụ cấp 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết dạng tổng quát của ma trận phản đối xứng cấp 2 và tính định thức theo $a$.</div>`,
            say: "Cách bốn cho ý b, làm tổng quát luôn. Em hãy dừng video và thử trước. Gợi ý: ma trận phản đối xứng cấp hai có dạng không, a ở hàng một và âm a, không ở hàng hai, với a là một số bất kỳ. Tính định thức theo a, rồi chọn a để định thức khác không.", wait: 60 },
          { html: R`$$A=\begin{pmatrix}0&a\\-a&0\end{pmatrix}\ \Rightarrow\ \det A=0\cdot0-a\cdot(-a)=a^2$$<div class="callout">$a\neq0$ ⇒ $\det A=a^2>0$. Chọn $a=1$ cho ví dụ ở Cách 1.</div>`,
            say: "Ma trận phản đối xứng cấp hai bất kỳ có đường chéo không, phần tử góc trên a, phần tử góc dưới âm a. Định thức bằng không nhân không trừ a nhân âm a, bằng a bình phương. Với mọi a khác không, định thức bằng a bình phương, dương, khác không. Chọn a bằng một ta được ví dụ vừa dùng. Ta thấy mọi ma trận phản đối xứng cấp hai khác ma trận không đều có định thức khác không." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. $\det$ hai vế</td><td>Ch. V §2.1, 2.2</td><td>≈ 2 phút</td><td>luôn dùng — ý a)</td></tr><tr><td>2. Ghép cặp</td><td>Ch. V §1.3–1.4</td><td>≈ 8 phút</td><td>chỉ để hiểu bản chất</td></tr><tr><td>3. Sarrus cấp 3</td><td>Ch. V 1.5a</td><td>≈ 1 phút</td><td>kiểm, minh họa</td></tr><tr><td>4. $(0,a;-a,0)$</td><td>Ch. V 1.5a</td><td>≈ 30 giây</td><td>ý b)</td></tr></table>`,
            say: "Bảng so sánh. Cách một, lấy định thức hai vế, dùng mục hai chấm một và hai chấm hai, khoảng hai phút. Cách hai, ghép cặp hạng tử theo định nghĩa, khoảng tám phút, chỉ nên để hiểu bản chất. Cách ba, Sarrus cho cấp ba, khoảng một phút, chỉ minh họa. Cách bốn cho ý b, khoảng ba mươi giây. Đây là bài chỉ có một hướng chứng minh chuẩn là cách một." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Ý a): <b>Cách 1</b> (3 dòng). Ý b): <b>Cách 4</b>. Nhớ viết: "$n$ lẻ nên $(-1)^n=-1$" và "$2\det A=0\Rightarrow\det A=0$ trong $\mathbb R$".</div>`,
            say: "Cho bài này, ý a dùng cách một, ba dòng, và nhớ viết hai chỗ: n lẻ nên âm một mũ n bằng âm một, và hai nhân định thức A bằng không suy ra định thức A bằng không trong số thực. Ý b dùng cách bốn, ma trận không, a, âm a, không. Hai chỗ nhớ viết đó là hai ý chấm điểm của bài chứng minh." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Đề cho đẳng thức giữa các ma trận và hỏi $\det$: ① lấy $\det$ hai vế; ② dùng $\det{}^tA=\det A$, $\det(\lambda A)=\lambda^n\det A$, $\det(AB)=\det A\det B$; ③ giải phương trình theo $\det A$ (ghi rõ điều kiện chia).</div>`,
            say: "Quy tắc chung cho các bài tương tự. Khi đề cho một đẳng thức giữa các ma trận và hỏi về định thức, hãy lấy định thức hai vế. Dùng ba công thức: định thức chuyển vị, lambda mũ n, và định thức của tích. Cuối cùng giải phương trình theo định thức A, và ghi rõ điều kiện khi chia. Cùng khuôn này làm được cả bài năm và các bài có nghịch đảo." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo — đường chéo toàn 0</span>$a_{ii}=-a_{ii}\Rightarrow a_{ii}=0$. Nhìn ma trận có đường chéo $0$ và đối xứng đổi dấu là nhận ra phản đối xứng ngay.</div>`,
            say: "Mẹo nhìn nhanh đầu tiên. Từ chuyển vị của A bằng âm A, so sánh phần tử ở vị trí i, i, ta có a i i bằng âm a i i, nên a i i bằng không. Vậy đường chéo của ma trận phản đối xứng toàn số không. Muốn nhận ra một ma trận có phản đối xứng không, nhìn đường chéo trước, rồi so các cặp phần tử đối xứng qua đường chéo xem có đối nhau không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — $\det(-A)=(-1)^n\det A$, không phải $-\det A$</span>$\det(-A)=-\det A$ chỉ khi $n$ <b>lẻ</b>. Thử $A=I_2$: $\det(-I_2)=1=+\det I_2$. Quên điều này thì chứng minh "đúng với cả $n$ chẵn" — vô lý, vì ví dụ cấp 2 có $\det=1$.</div>`,
            say: "Bẫy thứ nhất, lỗi hay gặp nhất: viết định thức của âm A bằng âm định thức của A cho mọi n. Đúng phải là âm một mũ n. Chỉ khi n lẻ mới bằng âm một. Thử ma trận đơn vị cấp hai: định thức của âm I hai bằng một nhân một, bằng một, không phải âm một. Nếu em quên điều này thì sẽ chứng minh được định thức bằng không cả với cấp chẵn, điều vô lý vì ví dụ cấp hai có định thức một." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — chia cho 2 phải nói rõ</span>$\det A=-\det A\Rightarrow\det A=0$ cần $2\neq0$ trong trường đang xét ($\mathbb R,\mathbb C$). Trong $\mathbb Z/2$, ma trận $I_3$ có $\,{}^tI_3=I_3=-I_3$ nhưng $\det I_3=1\neq0$.</div>`,
            say: "Bẫy thứ hai: chia cho hai. Từ định thức A bằng âm định thức A ra định thức A bằng không cần hai khác không trong trường đang xét. Trên số thực và số phức điều đó đúng. Nhưng trên trường chỉ có hai phần tử, hai bằng không, và âm một bằng một. Khi đó ma trận đơn vị cấp ba có chuyển vị bằng chính nó bằng âm nó, mà định thức bằng một. Vì vậy trong bài làm, em nên ghi rõ là làm việc trên số thực hoặc số phức." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>Cấp 1: $A=(a)$, $\,{}^tA=A=-A\Rightarrow a=0$, $\det A=0$ ✔ (cấp 1 lẻ). Cấp 2 chẵn: $a^2$. Cấp 3: Sarrus ra $0$ ✔. Ba trường hợp đủ để tự tin với kết luận.</div>`,
            say: "Cách tự thử lại trong mười lăm giây với các cấp nhỏ. Cấp một: ma trận chỉ có một số a, chuyển vị bằng chính nó, nên a bằng âm a, a bằng không, định thức bằng không, đúng với cấp một là số lẻ. Cấp hai là cấp chẵn: định thức a bình phương, không bắt buộc bằng không. Cấp ba: Sarrus ra không. Ba trường hợp này khớp với phát biểu, em yên tâm kết quả đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo — cùng khuôn với Bài 5</span>Bài 5 và x8 đều: lấy $\det$ hai vế rồi dùng $\det{}^tA=\det A$, $\det(\lambda A)=\lambda^n\det A$. Gặp "$A$ thỏa $\,{}^tA=\lambda A$": $\det A=\lambda^n\det A$, tức $(1-\lambda^n)\det A=0$.</div>`,
            say: "Mẹo cuối. Bài này cùng khuôn với bài năm. Tổng quát hơn, nếu A thỏa chuyển vị của A bằng lambda A, lấy định thức hai vế được định thức A bằng lambda mũ n nhân định thức A, tức một trừ lambda mũ n nhân định thức A bằng không. Với lambda bằng âm một và n lẻ, hệ số một trừ lambda mũ n bằng hai khác không, nên định thức A bằng không. Em nhớ khuôn này sẽ làm được cả họ bài." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài x8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\det A=\det{}^tA=\det(-A)=(-1)^n\det A=-\det A$ ($n$ lẻ) ⇒ $2\det A=0\Rightarrow\det A=0$ (trong $\mathbb R,\mathbb C$).<br>Ví dụ cấp 2: $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $\det=1$.</div>`,
            say: "Tóm tắt bài x tám. Định thức A bằng định thức chuyển vị, bằng định thức âm A, bằng âm một mũ n nhân định thức A, bằng âm định thức A khi n lẻ. Suy ra hai nhân định thức A bằng không, nên định thức A bằng không, trong số thực hoặc số phức. Ví dụ cấp hai là ma trận không, một, âm một, không, có định thức bằng một." },
          { html: R`<div class="callout">🎯 Đề thi: lấy $\det$ hai vế; nhớ $(-1)^n$ với $n$ lẻ; ghi rõ chia cho $2$ trên $\mathbb R/\mathbb C$; cấp chẵn thì không đúng (ví dụ cấp 2).</div>`,
            say: "Chiến lược thi. Lấy định thức hai vế của đẳng thức chuyển vị. Nhớ âm một mũ n bằng âm một khi n lẻ. Ghi rõ chia được cho hai vì ta làm việc trên số thực hoặc số phức. Và nhớ rằng cấp chẵn thì kết luận không còn đúng, ví dụ cấp hai là minh chứng. Cách ghép cặp hạng tử chỉ cần nhớ ý chính, hạng tử của sigma bằng âm một mũ n lần hạng tử của sigma ngược." }
        ]}
      ]}
    ]
  };
})();
