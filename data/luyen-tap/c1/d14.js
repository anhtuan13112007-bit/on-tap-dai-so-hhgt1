/* Video giải bài — Chương 1, d14: Dạng 14 — ví dụ mẫu (đường cắt các đường cho trước và thỏa thêm điều kiện) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d14"] = {
    id: "g-d14", title: "Dạng 14 — Đường thẳng cắt các đường cho trước và thỏa thêm điều kiện", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của dạng", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 14 — Ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm các đường thẳng song song với $xOy$ và cắt $D$, $D'$ và trục $Oz$, với:$$D:\ y=x+2,\ z=x$$$$D':\ y=2x+1,\ z=2x-1$$</div>`,
            say: "Chào em. Đây là video dạy cả dạng mười bốn trong chương một: đường thẳng cắt các đường cho trước và thỏa thêm một điều kiện. Ví dụ mẫu của dạng: tìm các đường thẳng song song với mặt x O y, cắt D, cắt D phẩy và cắt trục O z. Trong đó D là y bằng x cộng hai, z bằng x; còn D phẩy là y bằng hai x cộng một, z bằng hai x trừ một." },
          { html: R`<div class="callout">Ví dụ này <b>trùng Bài 10</b>. Video Bài 10 giải từng phép tính thật kỹ. Video này khác: dạy <b>cả dạng</b> — khi nào nhận ra, bản đồ <b>bốn chiến lược</b>, rồi mới giải ví dụ.</div>`,
            say: "Một lưu ý. Ví dụ này trùng với bài mười của giáo trình, và em đã có video bài mười giải rất kỹ từng phép tính. Video này làm việc khác: dạy cả dạng. Thầy sẽ chỉ khi nào em nhận ra dạng này, đưa ra bản đồ bốn chiến lược để chọn hướng giải, rồi dùng ví dụ để minh họa ba chiến lược đầu. Sau video này, em gặp bài lạ vẫn biết bắt đầu từ đâu." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 14 là gì? Có mấy cách?", scenes: [
        { title: "Khi nào nhận ra Dạng 14", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — khi nào?</span>Tìm đường cắt <b>2–3 đường cho trước</b>, kèm thêm một điều kiện: <b>song song</b> một mặt phẳng hay một phương cho trước, hoặc tạo <b>góc bằng nhau</b>.</div><div class="callout">Từ khóa: “<b>tìm mọi đường</b> cắt … và …”. Đáp số có thể là <b>nhiều đường</b> hoặc <b>một họ</b>.</div>`,
            say: "Nhận diện dạng mười bốn. Đề bài yêu cầu tìm một đường thẳng cắt hai hoặc ba đường cho trước, và có thêm một điều kiện: song song với một mặt phẳng hay một phương cho trước, hoặc tạo với các đường đó những góc bằng nhau. Từ khóa là tìm mọi đường cắt các đường này và thỏa điều kiện kia. Đáp số có thể là một đường, nhiều đường, hoặc cả một họ đường phụ thuộc tham số." },
          { html: R`<div class="step"><b class="n">1</b><span>Tham số hóa giao điểm: $A=M_1+s\vec v_1\in D_1$, $B=M_2+t\vec v_2\in D_2$, …</span></div><div class="step"><b class="n">2</b><span>Viết điều kiện hình học thành phương trình theo $s,t,\dots$</span></div><div class="step"><b class="n">3</b><span>Giải hệ, kết luận — nhớ <b>nhiều nghiệm</b> hoặc cả họ.</span></div>`,
            say: "Ba bước chung của dạng này. Bước một: tham số hóa các giao điểm, mỗi giao điểm thuộc một đường cho trước, nên có một tham số. Bước hai: viết điều kiện hình học thành phương trình theo các tham số đó. Bước ba: giải hệ, rồi kết luận, nhớ rằng có thể có nhiều nghiệm hoặc cả một họ. Quy trình này chạy được mọi lúc, nhưng thường không phải cách nhanh nhất." },
          { html: R`<table class="mini"><tr><td><b>Điều kiện thêm</b></td><td><b>Viết thành</b></td><td><b>Mục</b></td></tr><tr><td>Song song mặt $P$</td><td>$\langle\overrightarrow{AB},\vec n\rangle=0$</td><td>Ch. I §4.3</td></tr><tr><td>Cắt đường thứ ba</td><td>$\overrightarrow{AC}\parallel\overrightarrow{AB}$</td><td>Ch. I §3.6</td></tr><tr><td>Góc bằng nhau</td><td>$|\cos|$ bằng nhau</td><td>Ch. I §3.5</td></tr></table>`,
            say: "Bảng dịch điều kiện sang phương trình. Song song với một mặt phẳng: tích vô hướng của vectơ A B với vectơ pháp bằng không, chương một mục bốn chấm ba. Cắt thêm đường thứ ba: vectơ A C cùng phương vectơ A B, dùng tích hữu hướng hoặc so tỉ lệ, mục ba chấm sáu. Góc bằng nhau: giá trị tuyệt đối của hai cô sin bằng nhau, mục ba chấm năm. Ba dòng này là từ điển của cả dạng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công cụ và bản đồ bốn chiến lược", scenes: [
        { title: "Các công cụ", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1 — điểm thuộc đường thẳng</span>Đường cho bởi hệ hai phương trình: chọn <b>một ẩn</b> làm tham số, hai tọa độ còn lại suy ra. Ví dụ $D$: $y=x+2$, $z=x$ ⇒ $A(s,\ s+2,\ s)$.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục bốn chấm một. Một điểm thuộc đường thẳng cho bởi hệ hai phương trình thì ta chọn một ẩn làm tham số, hai tọa độ còn lại suy ra từ hệ. Ví dụ đường D có y bằng x cộng hai, z bằng x: chọn x bằng s thì điểm của D là s, s cộng hai, s. Đây là công cụ của bước một trong ba bước chung." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 — hai loại mặt phẳng hay dùng</span>• Mặt chứa trục $Oz$: $y=kx$ hoặc $x=0$.<br>• Mặt song song mặt cho trước $Ax+By+Cz+D=0$: $Ax+By+Cz+k=0$ (đổi hằng số).<br>• Mặt song song $xOy$: $z=h$.</div>`,
            say: "Lý thuyết thứ hai, mục bốn chấm hai: ba loại mặt phẳng rất hay dùng. Mặt chứa trục O z có dạng y bằng k x, hoặc x bằng không. Mặt song song với một mặt cho trước chỉ khác hằng số: giữ nguyên ba hệ số, đổi hằng số thành k. Và mặt song song với mặt x O y có dạng z bằng h. Ba loại mặt này là nguyên liệu của các chiến lược một và hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5, §4.3 Bài toán 3 — góc và thẳng hàng</span>Góc giữa hai đường:$$\cos=\frac{|\langle\vec w,\vec v\rangle|}{\|\vec w\|\,\|\vec v\|}$$Ba điểm $A,B,C$ thẳng hàng $\iff\overrightarrow{AC}=\lambda\overrightarrow{AB}$ (nếu $A\neq B$).</div>`,
            say: "Lý thuyết thứ ba, mục ba chấm năm và bốn chấm ba. Cô sin của góc giữa hai đường là giá trị tuyệt đối tích vô hướng hai chỉ phương, chia tích hai độ dài. Và ba điểm A, B, C thẳng hàng khi vectơ A C bằng lambda nhân vectơ A B, với A khác B. Hai công thức này đủ cho điều kiện góc và điều kiện cắt thêm đường thứ ba." }
        ]},
        { title: "Bản đồ bốn chiến lược", kind: "concept", steps: [
          { html: R`<table class="mini"><tr><td><b>Dấu hiệu</b></td><td><b>Chiến lược</b></td><td><b>Bài</b></td></tr><tr><td>① Song song một mặt</td><td>$\Delta\subset$ mặt song song đó</td><td>10, 11</td></tr><tr><td>② Cắt trục / qua điểm</td><td>Mặt chứa trục, điểm</td><td>10</td></tr><tr><td>③ Không có mẹo</td><td>Tham số hóa giao điểm</td><td>10, 11</td></tr><tr><td>④ Điều kiện góc</td><td>So hai tích vô hướng $\langle\vec w,\vec v_i\rangle$</td><td>19</td></tr></table>`,
            say: "Đây là bản đồ bốn chiến lược của dạng mười bốn, cũng là thứ em nên nhớ nhất. Một: điều kiện song song một mặt, thì đường nằm trong một mặt song song đó. Hai: đường cắt một trục hoặc đi qua một điểm, thì dùng mặt phẳng chứa trục hoặc điểm ấy. Ba: không có mẹo, thì tham số hóa các giao điểm. Bốn: điều kiện về góc, thì so hai tích vô hướng. Thầy minh họa từng chiến lược một." },
          { html: R`<div class="box ex"><span class="lbl">① Song song một mặt (nhìn hướng Bài 11)</span>Bài 11: đường cắt $D_1,D_2,D_3$ và $\parallel P:\ x+y-z+2=0$. Có $D_2\parallel P$ ($\langle(1,-1,0),(1,1,-1)\rangle=0$) ⇒ $\Delta$ nằm trong mặt $Q:\ x+y-z-3=0$ chứa $D_2$; chỉ còn cắt $Q$ với $D_1$, $D_3$.</div>`,
            say: "Chiến lược một, nhìn hướng bài mười một. Đường cần tìm cắt ba đường D một, D hai, D ba và song song với mặt phẳng P. Chỉ phương một, trừ một, không của D hai có tích vô hướng với vectơ pháp bằng không, nên D hai song song với P. Vậy Delta nằm trong mặt phẳng Q chứa D hai song song P. Còn lại chỉ là cắt Q với D một và D ba. Thầy không giải lại bài mười một ở đây." },
          { html: R`<div class="box ex"><span class="lbl">② Cắt một trục / qua một điểm</span>$\Delta$ cắt trục $Oz$ (và $\Delta\neq Oz$) ⇒ $\Delta$ và $Oz$ xác định <b>một mặt chứa $Oz$</b>: $y=kx$ (hoặc $x=0$). Đường qua điểm $M$ và cắt $D$: nằm trong mặt $(M,D)$.</div>`,
            say: "Chiến lược hai: cắt một trục hoặc đi qua một điểm. Nếu Delta cắt trục O z và khác trục O z, thì hai đường cắt nhau xác định đúng một mặt phẳng, chứa trục O z, có dạng y bằng k x hoặc x bằng không. Tương tự, đường đi qua điểm M và cắt đường D thì nằm trong mặt phẳng đi qua M và chứa D. Nhờ vậy, mỗi điều kiện cắt biến thành một mặt phẳng, và ẩn chỉ còn là hệ số của mặt." },
          { html: R`<div class="box ex"><span class="lbl">③ Không có mẹo: tham số hóa</span>$A=M_1+s\vec v_1$, $B=M_2+t\vec v_2$, rồi viết điều kiện (song song, thẳng hàng, góc) thành phương trình theo $s,t$. <b>Luôn chạy được</b>, nhưng nhiều tính toán.</div>`,
            say: "Chiến lược ba: không có mẹo nào thì tham số hóa các giao điểm, rồi viết điều kiện thành phương trình theo các tham số. Chiến lược này luôn chạy được, kể cả khi đề không đẹp, nhưng thường nhiều tính toán nhất, nhiều phân số và dễ sai. Em phải luyện thuần thục nó, vì khi hai chiến lược trên không áp dụng được thì chiến lược ba là chỗ dựa cuối cùng của em." },
          { html: R`<div class="box ex"><span class="lbl">④ Điều kiện góc (nhìn hướng Bài 19)</span>Cùng góc với $D_1$, $D_2$, nếu $\|\vec v_1\|=\|\vec v_2\|$:$$|\langle\vec w,\vec v_1\rangle|=|\langle\vec w,\vec v_2\rangle|$$$$\iff\vec w\perp\vec v_1+\vec v_2\ \text{ hoặc }\ \vec w\perp\vec v_1-\vec v_2$$⇒ <b>hai họ</b> đường.</div>`,
            say: "Chiến lược bốn: điều kiện về góc, nhìn hướng bài mười chín. Đường cần tìm có chỉ phương w, tạo cùng góc với D một và D hai. Nếu hai chỉ phương v một, v hai có cùng độ dài thì điều kiện này là giá trị tuyệt đối hai tích vô hướng bằng nhau, tức w vuông góc với v một cộng v hai, hoặc w vuông góc với v một trừ v hai. Hai trường hợp ứng với hai họ đường. Thầy cũng không giải lại bài mười chín." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Chiến lược ①: song song xOy ⇒ Δ nằm trong mặt z = h", title: "Áp dụng vào ví dụ — cách nhanh nhất (≈ 4 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$\Delta\parallel xOy$ ⇒ $z=h$. Tìm giao với $D$, $D'$, $Oz$; cho ba điểm thẳng hàng, giải theo $h$.</div>`,
            say: "Bây giờ giải ví dụ bằng ba chiến lược. Chiến lược một: điều kiện song song một mặt thì đường nằm trong mặt song song đó. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: Delta song song với mặt x O y nên nằm trong mặt z bằng h. Tìm giao điểm của mặt này với D, D phẩy và trục O z, cho ba điểm thẳng hàng, giải ra h. Em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\Delta\parallel xOy$ ⇒ chỉ phương $(p,q,0)$ ⇒ $\Delta\subset\{z=h\}$.</span></div><div class="step"><b class="n">2</b><span>Giao với $D$: $z=x=h$, $y=h+2$.</span></div>$$P(h,\ h+2,\ h)$$`,
            say: "Bước một. Delta song song với mặt x O y nên chỉ phương có thành phần z bằng không, cao độ không đổi, Delta nằm trong mặt z bằng h. Bước hai. Giao của mặt này với D: trong D có z bằng x, mà z bằng h nên x bằng h; y bằng x cộng hai, bằng h cộng hai. Giao điểm P bằng h, h cộng hai, h." },
          { html: R`<div class="step"><b class="n">3</b><span>Giao với $D'$: $2x-1=h$ ⇒ $x=\frac{h+1}{2}$; $y=2x+1=h+2$.</span></div>$$Q\left(\frac{h+1}{2},\ h+2,\ h\right)$$<div class="step"><b class="n">4</b><span>Giao với $Oz$: $O_h(0,0,h)$.</span></div>`,
            say: "Bước ba. Giao với D phẩy: z bằng hai x trừ một bằng h, nên x bằng h cộng một chia hai; y bằng hai x cộng một, bằng h cộng một cộng một, tức h cộng hai. Giao điểm Q bằng h cộng một chia hai, h cộng hai, h. Bước bốn: giao của mặt z bằng h với trục O z là O h, tọa độ không, không, h. Ba điểm P, Q, O h cùng nằm trong mặt z bằng h." },
          { html: R`<div class="step"><b class="n">5</b><span>Ba điểm thẳng hàng $\iff$ định thức cấp 2 của $\overrightarrow{O_hP}$, $\overrightarrow{O_hQ}$ bằng $0$:</span></div>$$h(h+2)-\frac{h+1}{2}(h+2)=0$$$$\frac{(h+2)(h-1)}{2}=0$$`,
            say: "Bước năm. Delta đi qua cả ba điểm nên chúng thẳng hàng. Hai vectơ từ O h đến P và đến Q đều nằm ngang, nên cùng phương khi định thức cấp hai của chúng bằng không: h nhân h cộng hai, trừ h cộng một chia hai nhân h cộng hai. Đặt thừa số chung h cộng hai: ra h cộng hai nhân h trừ một, chia hai, bằng không. Một phương trình tích, h bằng trừ hai hoặc h bằng một." },
          { html: R`<div class="step"><b class="n">6</b><span>$h=1$: $P=Q=(1,3,1)$ — giao điểm của $D$, $D'$. $\Delta$ qua $(0,0,1)$ và $(1,3,1)$.</span></div>$$\Delta_1:\ y=3x,\ z=1$$<div class="step"><b class="n">7</b><span>$h=-2$: $P(-2,0,-2)$, $Q\left(-\frac12,0,-2\right)$, $O_h(0,0,-2)$.</span></div>$$\Delta_2:\ y=0,\ z=-2$$`,
            say: "Bước sáu. Với h bằng một, P và Q cùng bằng một, ba, một, chính là giao điểm của D và D phẩy. Delta đi qua không, không, một và một, ba, một, ra y bằng ba x, z bằng một. Bước bảy. Với h bằng trừ hai, ba điểm là trừ hai, không, trừ hai; trừ một phần hai, không, trừ hai; và không, không, trừ hai, đều có y bằng không, z bằng trừ hai. Chiến lược một cho hai đường, chỉ một ẩn h." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chiến lược ②: Δ cắt Oz ⇒ nằm trong mặt chứa Oz", title: "Áp dụng vào ví dụ (≈ 5 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$\Delta\subset\{y=kx\}$. Cắt mặt này với $D$ và $D'$; hai giao điểm phải <b>cùng cao độ</b>. Đừng quên mặt $x=0$.</div>`,
            say: "Chiến lược hai: đường cắt một trục thì nằm trong mặt chứa trục đó. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: Delta cắt trục O z nên nằm trong mặt y bằng k x. Tìm giao của mặt này với D và với D phẩy, tính cao độ hai giao điểm, và vì Delta nằm ngang nên hai cao độ phải bằng nhau. Giải ra k. Đừng quên xét mặt x bằng không. Rồi em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Với $D$: $kx=x+2$ ⇒ $x=\dfrac{2}{k-1}$, cao độ $z=x$.</span></div><div class="step"><b class="n">2</b><span>Với $D'$: $kx=2x+1$ ⇒ $x=\dfrac1{k-2}$, cao độ $z=2x-1$.</span></div>$$z_{D'}=\frac{4-k}{k-2}$$`,
            say: "Bước một. Mặt y bằng k x cắt D: k x bằng x cộng hai, nên x bằng hai chia k trừ một; cao độ bằng x, vì z bằng x trong D. Bước hai. Mặt đó cắt D phẩy: k x bằng hai x cộng một, nên x bằng một chia k trừ hai; cao độ z bằng hai x trừ một, bằng hai chia k trừ hai, trừ một, quy đồng ra bốn trừ k chia k trừ hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Nằm ngang ⇒ hai cao độ bằng nhau:</span></div>$$\frac{2}{k-1}=\frac{4-k}{k-2}\iff k^2-3k=0$$<div class="step"><b class="n">4</b><span>$k=0$ ⇒ $z=-2$; $k=3$ ⇒ $z=1$.</span></div>`,
            say: "Bước ba. Delta nằm ngang nên hai cao độ bằng nhau: hai chia k trừ một bằng bốn trừ k chia k trừ hai. Nhân chéo: hai nhân k trừ hai bằng bốn trừ k nhân k trừ một. Khai triển, vế trái hai k trừ bốn, vế phải trừ k bình cộng năm k trừ bốn, chuyển vế được k bình trừ ba k bằng không. Bước bốn: k bằng không cho cao độ trừ hai; k bằng ba cho cao độ một." },
          { html: R`<div class="step"><b class="n">5</b><span>$k=0$: $y=0,\ z=-2$. $\quad k=3$: $y=3x,\ z=1$.</span></div><div class="step"><b class="n">6</b><span>Mặt $x=0$: $D$ cắt tại $(0,2,0)$, $D'$ tại $(0,1,-1)$ — cao độ $0\neq-1$ ⇒ <b>loại</b>.</span></div>`,
            say: "Bước năm. Với k bằng không, mặt là y bằng không, Delta là y bằng không, z bằng trừ hai. Với k bằng ba, mặt là y bằng ba x, Delta là y bằng ba x, z bằng một. Trùng với chiến lược một. Bước sáu: mặt x bằng không cắt D tại không, hai, không và cắt D phẩy tại không, một, trừ một. Hai cao độ khác nhau, nên đường nối không nằm ngang, loại. Chiến lược hai ra cùng hai đường." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Chiến lược ③: tham số hóa các giao điểm", title: "Quy trình chung, luôn chạy được (≈ 5 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$A(s,s+2,s)\in D$, $B(t,2t+1,2t-1)\in D'$. Điều kiện: $A,B$ <b>cùng cao độ</b> và $A$, $B$, $O_s(0,0,s)$ <b>thẳng hàng</b>.</div>`,
            say: "Chiến lược ba: tham số hóa, không dùng mẹo. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: gọi A thuộc D với tham số s, B thuộc D phẩy với tham số t. Điều kiện một: A và B cùng cao độ vì Delta nằm ngang. Điều kiện hai: Delta cắt trục O z tại điểm cùng cao độ, nên A, B và điểm O s thẳng hàng. Giải hệ hai ẩn s, t rồi bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Cùng cao độ: $s=2t-1$.</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{O_sA}=(s,s+2,0)$, $\overrightarrow{O_sB}=(t,2t+1,0)$.</span></div>$$s(2t+1)-t(s+2)=0$$`,
            say: "Bước một. Cao độ của A là s, cao độ của B là hai t trừ một, bằng nhau nên s bằng hai t trừ một. Bước hai. Lập hai vectơ từ O s tới A và tới B: s, s cộng hai, không; và t, hai t cộng một, không. Chúng cùng phương khi định thức cấp hai bằng không: s nhân hai t cộng một, trừ t nhân s cộng hai, bằng không. Đây là phương trình thứ hai của hệ." },
          { html: R`<div class="step"><b class="n">3</b><span>Thế $s=2t-1$ (khi đó $s+2=2t+1$):</span></div>$$(2t-1)(2t+1)-t(2t+1)=0$$$$(2t+1)(t-1)=0$$`,
            say: "Bước ba. Thế s bằng hai t trừ một. Khi đó s cộng hai bằng hai t cộng một, nên hai số hạng đều có thừa số hai t cộng một. Ta được hai t trừ một nhân hai t cộng một, trừ t nhân hai t cộng một, bằng không. Đặt thừa số chung: hai t cộng một nhân hai t trừ một trừ t, tức t trừ một. Phương trình tích hai t cộng một nhân t trừ một bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$t=1,\ s=1$: $A=B=(1,3,1)$ ⇒ $\Delta:\ y=3x,\ z=1$.</span></div><div class="step"><b class="n">5</b><span>$t=-\frac12,\ s=-2$: $A(-2,0,-2)$, $B\left(-\frac12,0,-2\right)$ ⇒ $\Delta:\ y=0,\ z=-2$.</span></div>`,
            say: "Bước bốn. Với t bằng một, s bằng một: A và B cùng bằng một, ba, một, Delta đi qua điểm đó và điểm không, không, một, nên là y bằng ba x, z bằng một. Bước năm. Với t bằng trừ một phần hai, s bằng trừ hai: A bằng trừ hai, không, trừ hai, B bằng trừ một phần hai, không, trừ hai, Delta là y bằng không, z bằng trừ hai. Ba chiến lược cho cùng hai đường." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1: $z=h$</td><td>Ch. I §4.1, §3.6</td><td>≈ 5 phút</td><td>🏆 song song mặt</td></tr><tr><td>2: $y=kx$</td><td>Ch. I §4.2</td><td>≈ 5 phút</td><td>Cắt một trục</td></tr><tr><td>3: tham số</td><td>Ch. I §4.1</td><td>≈ 6 phút</td><td>Không có mẹo</td></tr></table>`,
            say: "Bảng so sánh cho ví dụ này. Chiến lược một, cố định z bằng h, khoảng năm phút. Chiến lược hai, mặt chứa trục O z, cũng khoảng năm phút, nhưng phải nhớ xét thêm mặt x bằng không. Chiến lược ba, tham số hóa, khoảng sáu phút, chậm nhất. Chênh lệch trong ví dụ này không lớn, nhưng ở những bài khó hơn như bài mười một, chiến lược một nhanh gấp đôi chiến lược ba." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span><b>Cách 1</b> (cố định $z=h$): chỉ một ẩn, một phương trình tích — ngắn nhất và ít sai nhất.</div><div class="box warn"><span class="lbl">Quy tắc của dạng</span>① điều kiện <b>song song một mặt</b> ⇒ đường nằm trong mặt song song đó (thường gọn nhất); ② <b>cắt một trục / qua một điểm</b> ⇒ mặt chứa nó; ③ <b>không có mẹo</b> ⇒ tham số hóa; ④ <b>góc</b> ⇒ so tích vô hướng.</div>`,
            say: "Cho ví dụ này, cách nên chọn là cách một: chỉ một ẩn h, một phương trình tích. Quy tắc chung của cả dạng, em ghi nhớ. Một: điều kiện song song một mặt thì đường nằm trong mặt song song đó, thường gọn nhất. Hai: cắt một trục hoặc qua một điểm thì dùng mặt chứa nó. Ba: không có mẹo thì tham số hóa. Bốn: điều kiện về góc thì so tích vô hướng. Hãy đọc kỹ đề, tìm dấu hiệu trước, rồi mới chọn chiến lược." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn hướng trong 10 giây</span>• “song song $xOy$” ⇒ $z=h$; “song song $Oz$” ⇒ $x=x_0,\ y=y_0$.<br>• Có đường cho trước $\parallel P$? ⇒ mặt $\parallel P$ chứa nó (Bài 11).<br>• “cùng góc”, hai chuẩn bằng nhau ⇒ $\vec w\perp\vec v_1\pm\vec v_2$ (Bài 19).</div>`,
            say: "Mẹo nhìn hướng trong mười giây. Gặp song song với mặt x O y thì viết z bằng h; song song với trục O z thì viết x bằng x không, y bằng y không. Nếu một trong các đường cho trước đã song song với mặt phẳng của đề, dùng mặt phẳng song song chứa nó, như bài mười một. Nếu đề nói cùng góc và hai chỉ phương cùng độ dài, thì w vuông góc với tổng hoặc hiệu hai chỉ phương, như bài mười chín." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: $y=0,\ z=-2$</span>$(-2,0,-2)\in D$ ✔, $\left(-\frac12,0,-2\right)\in D'$ ✔ ($2x-1=-2$), $(0,0,-2)\in Oz$ ✔. Với $y=3x,\ z=1$: $(1,3,1)\in D\cap D'$, $(0,0,1)\in Oz$ ✔.</div>`,
            say: "Cách thử lại hai mươi giây. Đường y bằng không, z bằng trừ hai: điểm trừ hai, không, trừ hai thuộc D, vì y bằng x cộng hai bằng không và z bằng x bằng trừ hai. Điểm trừ một phần hai, không, trừ hai thuộc D phẩy, vì hai x trừ một bằng trừ hai. Điểm không, không, trừ hai thuộc trục O z. Đường y bằng ba x, z bằng một: điểm một, ba, một là giao của D và D phẩy, điểm không, không, một thuộc O z. Đều thỏa." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Bỏ sót nghiệm $h=1$ khi $P\equiv Q$ — đường qua giao điểm của $D$, $D'$ vẫn <b>cắt cả hai</b>.<br>• Chia hai vế cho thừa số chung ⇒ mất nghiệm $h=-2$.<br>• Dừng ở nghiệm đầu tiên: đáp số có thể là <b>nhiều đường / một họ</b> (Bài 19).<br>• Quên xét mặt $x=0$ ở chiến lược ②.</div>`,
            say: "Các bẫy hay gặp trong cả dạng. Một: khi hai giao điểm P và Q trùng nhau, nhiều em tưởng vô lý và bỏ nghiệm, trong khi đường qua giao điểm của hai đường vẫn cắt cả hai. Hai: chia hai vế cho thừa số chung, làm mất nghiệm; phải đặt thừa số chung. Ba: dừng ở nghiệm đầu tiên, trong khi đáp số có thể là nhiều đường, hoặc cả một họ như bài mười chín. Bốn: ở chiến lược hai, quên xét mặt x bằng không." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 14", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ</span>Hai đường: $\Delta_1:\ y=3x,\ z=1$ và $\Delta_2:\ y=0,\ z=-2$.</div><div class="chips"><span class="chip c1">① song song mặt ⇒ mặt song song</span><span class="chip c2">② cắt trục ⇒ mặt chứa trục</span><span class="chip c3">③ tham số hóa</span><span class="chip c4">④ góc ⇒ $|\langle\vec w,\vec v_i\rangle|$</span></div>`,
            say: "Tóm tắt dạng mười bốn. Đáp số của ví dụ: hai đường thẳng, Delta một là y bằng ba x, z bằng một, và Delta hai là y bằng không, z bằng trừ hai. Bản đồ bốn chiến lược: một, song song một mặt thì đường nằm trong mặt song song đó; hai, cắt một trục thì dùng mặt chứa trục; ba, không có mẹo thì tham số hóa các giao điểm; bốn, điều kiện góc thì so hai tích vô hướng." },
          { html: R`<div class="callout">🎯 Đề thi: đọc đề, tìm <b>dấu hiệu</b> (song song mặt? cắt trục? góc?) → chọn chiến lược → <b>giải đủ nghiệm</b> (nhiều đường/họ) → thử lại bằng cách thế điểm. Luyện kỹ <b>Bài 10, 11, 19</b> — ba ví dụ điển hình của dạng.</div>`,
            say: "Chiến lược thi. Đọc đề, tìm dấu hiệu: có song song một mặt không, có cắt một trục không, có điều kiện góc không. Từ đó chọn chiến lược. Giải ra phương trình, tìm đủ nghiệm, vì đáp số có thể nhiều đường hoặc cả một họ, rồi thử lại bằng cách thế điểm vào các đường cho trước. Em nên xem tiếp video bài mười, bài mười một, bài mười chín, ba ví dụ điển hình, rồi tự làm lại không nhìn." }
        ]}
      ]}
    ]
  };
})();
