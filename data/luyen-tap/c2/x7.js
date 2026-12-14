/* Video giải bài — Chương 2, x7: Bổ sung — tìm x, y, z, t từ đẳng thức ma trận (Dạng 1) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/x7"] = {
    id: "g-x7", title: "Bài x7 — tìm bốn ẩn từ đẳng thức có nhân số và phép trừ ma trận", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài x7 — Bổ sung</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm $x,y,z,t$ sao cho$$2\begin{pmatrix}x&1\\0&y\end{pmatrix}-\begin{pmatrix}1&z\\t&3\end{pmatrix}=\begin{pmatrix}5&4\\-2&1\end{pmatrix}.$$</div>`,
            say: "Chào em. Đây là video giải bài x bảy của chương hai. Đề cho: tìm bốn số x, y, z, t sao cho hai nhân ma trận x, một, không, y, trừ ma trận một, z, t, ba, bằng ma trận năm, bốn, trừ hai, một. Đây là bài cùng dạng với dạng một, nên ta sẽ dùng đúng ba bước của dạng đó." },
          { html: R`<div class="chips"><span class="chip c1">Có nhân số $2$</span><span class="chip c2">Có phép trừ</span><span class="chip c3">Cả 3 ma trận cấp $2\times2$</span><span class="chip c4">4 ẩn $x,y,z,t$</span></div><div class="callout">Bẫy của đề: ma trận thứ nhất có số $1$ và số $0$ — nhân $2$ phải nhân vào <b>cả hai</b>, không chỉ vào $x$ và $y$.</div>`,
            say: "Thầy gạch chân bốn điều. Có phép nhân số hai. Có phép trừ ma trận. Cả ba ma trận đều cấp hai nhân hai. Và có bốn ẩn, mỗi ẩn nằm ở một vị trí khác nhau. Cái bẫy của đề: ma trận thứ nhất có số một ở góc trên bên phải và số không ở góc dưới bên trái. Hai nhân vào ma trận phải nhân vào cả hai ô đó, không chỉ nhân vào x và y." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1 và hai cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 1: cộng, nhân số, đẳng thức ma trận</span><span class="chip c2">Tìm ẩn</span></div><div class="callout">Dấu hiệu: <b>“tìm các ẩn sao cho”</b> một đẳng thức giữa các ma trận có phép cộng/trừ/nhân số ⇒ đưa về <b>từng vị trí</b>.</div>`,
            say: "Nhận diện. Bài này thuộc dạng một. Dấu hiệu rất rõ: đề bảo tìm các ẩn sao cho một đẳng thức ma trận có phép cộng, trừ và nhân số. Mọi bài kiểu này đều đưa về so sánh từng vị trí. Video của dạng một đã nói kỹ lý thuyết, ở đây thầy áp dụng vào bài có bốn ẩn và có thêm phép trừ cùng phép nhân số." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tính vế trái, so sánh từng vị trí 🏆 — Ch. II §1.1, §2.1–2.2</span></div><div class="chips"><span class="chip c2">Cách 2: chuyển vế trước — Ch. II §2.2</span></div>`,
            say: "Bài này có hai cách. Cách một: tính vế trái thành một ma trận rồi so sánh từng vị trí với vế phải, kiến thức chương hai mục một chấm một, hai chấm một và hai chấm hai. Cách hai: chuyển ma trận số sang vế phải trước, rồi mới so sánh. Hai cách khác nhau ở thứ tự thực hiện, cả hai đều chỉ dùng chương hai." },
          { html: R`<div class="box def"><span class="lbl">Ba bước của Dạng 1</span><div class="step"><b class="n">1</b><span>Kiểm tra <b>cùng cấp</b>.</span></div><div class="step"><b class="n">2</b><span>Tính từng phần tử của $\alpha A+\beta B$.</span></div><div class="step"><b class="n">3</b><span>Bằng nhau <b>từng vị trí</b> ⇒ giải hệ.</span></div></div>`,
            say: "Ba bước của dạng một, em nhớ lại. Một: kiểm tra cùng cấp. Hai: tính từng phần tử của anpha A cộng beta B. Ba: cho các vị trí bằng nhau để được hệ phương trình rồi giải. Với bài này mỗi ẩn nằm ở một vị trí riêng, nên hệ sẽ rất dễ: bốn phương trình, mỗi phương trình chỉ có một ẩn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho hai cách", scenes: [
        { title: "Bằng nhau, cộng, nhân số", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §1.1 — bằng nhau</span>$A=B$ ⇔ <b>cùng cấp</b> và $a_{ij}=b_{ij}$ với mọi $(i,j)$. Đẳng thức cấp $2\times2$ = 4 đẳng thức số.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục một chấm một. Hai ma trận bằng nhau khi cùng cấp và các phần tử ở cùng vị trí bằng nhau. Một đẳng thức ma trận cấp hai nhân hai chính là bốn đẳng thức giữa các số. Đây là cầu nối từ ma trận sang phương trình, em phải thuộc." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.1–2.2 — cộng, trừ, nhân số</span>$(\alpha A+\beta B)_{ij}=\alpha a_{ij}+\beta b_{ij}$ — cùng cấp, tính <b>từng vị trí</b>; $\alpha$ nhân <b>mọi</b> ô.</div><div class="callout">$A-B=A+(-1)B$: trừ ma trận = trừ từng ô.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm một và hai chấm hai. Phần tử dòng i cột j của anpha A cộng beta B bằng anpha nhân a i j cộng beta nhân b i j. Các ma trận phải cùng cấp, và số anpha nhân vào mọi ô. Phép trừ ma trận chỉ là cộng với trừ một lần ma trận kia, nên trừ từng ô: ô nào của vế trên trừ ô tương ứng của vế dưới." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ minh họa</span>$3\begin{pmatrix}1&0\\2&-1\end{pmatrix}-\begin{pmatrix}2&1\\0&4\end{pmatrix}$<br>$(1,1)$: $3-2=1$; $(1,2)$: $0-1=-1$.<br>$(2,1)$: $6-0=6$; $(2,2)$: $-3-4=-7$.</div>`,
            say: "Ví dụ minh họa trước khi vào bài. Tính ba nhân ma trận một, không, hai, trừ một, trừ ma trận hai, một, không, bốn. Ô một một: ba nhân một trừ hai, bằng một. Ô một hai: ba nhân không trừ một, bằng trừ một. Ô hai một: ba nhân hai trừ không, bằng sáu. Ô hai hai: ba nhân trừ một trừ bốn, bằng trừ ba trừ bốn, bằng trừ bảy." }
        ]},
        { title: "Chuyển vế với ma trận (Ch. II §2.2)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chuyển vế</span>$\alpha A-B=C$ ⇒ $\alpha A=C+B$ (cộng $B$ vào <b>cả hai vế</b>). Cộng/trừ ma trận cùng cấp có tính chất như cộng/trừ số.</div><div class="callout">Ví dụ: $X-\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}3&0\\1&1\end{pmatrix}$ ⇒ $X=\begin{pmatrix}4&2\\1&2\end{pmatrix}$.</div>`,
            say: "Lý thuyết thứ ba, dành cho Cách hai: chuyển vế. Nếu anpha A trừ B bằng C thì cộng B vào cả hai vế được anpha A bằng C cộng B. Cộng và trừ ma trận cùng cấp có tính chất giống cộng trừ số. Ví dụ: X trừ ma trận một, hai, không, một bằng ma trận ba, không, một, một, thì X bằng ma trận ba cộng một, không cộng hai, một cộng không, một cộng một, tức bốn, hai, một, hai." },
          { html: R`<div class="box ex"><span class="lbl">Chia một ma trận cho số</span>$2X=\begin{pmatrix}6&4\\0&8\end{pmatrix}$ ⇒ $X=\begin{pmatrix}3&2\\0&4\end{pmatrix}$ (nhân $\tfrac12$ vào mọi ô).</div><div class="callout">Hoặc đọc từng ô: $2x_{11}=6$, $2x_{12}=4$, …</div>`,
            say: "Còn nếu hai nhân X bằng một ma trận, em nhân một phần hai vào mọi ô, hoặc đọc luôn từng ô: hai nhân x một một bằng sáu nên x một một bằng ba, hai nhân x một hai bằng bốn nên x một hai bằng hai, và cứ thế. Ví dụ ở đây ta được X bằng ba, hai, không, bốn. Với bài của chúng ta, ma trận chứa ẩn nên đọc từng ô là gọn nhất." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tính vế trái rồi so sánh (≈ 2 phút)", title: "Gộp vế trái thành một ma trận", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính vế trái thành <b>một</b> ma trận (nhân $2$ trước, trừ sau), rồi so sánh 4 vị trí với vế phải.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tính vế trái thành một ma trận duy nhất: nhân hai vào ma trận thứ nhất trước, rồi trừ ma trận thứ hai. Sau đó so sánh bốn vị trí với vế phải để tìm x, y, z, t. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Kiểm tra cấp</span></div>Ba ma trận đều $2\times2$ ⇒ cộng, trừ, so sánh được (mục 2.1, 1.1).`,
            say: "Bước một, kiểm tra cấp. Ma trận thứ nhất, ma trận thứ hai và vế phải đều có hai dòng hai cột. Vậy phép trừ có nghĩa, và kết quả cũng là ma trận hai nhân hai, so sánh được với vế phải theo mục một chấm một." },
          { html: R`<div class="step"><b class="n">2</b><span>Nhân $2$ vào <b>mọi</b> ô (mục 2.2)</span></div>$$2\begin{pmatrix}x&1\\0&y\end{pmatrix}=\begin{pmatrix}2x&2\\0&2y\end{pmatrix}$$<div class="callout">$2\cdot1=2$ và $2\cdot0=0$ — đừng bỏ qua hai ô này.</div>`,
            say: "Bước hai, nhân hai vào mọi ô của ma trận thứ nhất. Hai nhân x bằng hai x. Hai nhân một bằng hai. Hai nhân không bằng không. Hai nhân y bằng hai y. Ta được ma trận hai x, hai, không, hai y. Chú ý ô dòng một cột hai: một biến thành hai, đây là chỗ nhiều bạn quên." },
          { html: R`<div class="step"><b class="n">3</b><span>Trừ ma trận thứ hai, từng ô (mục 2.1)</span></div>$$\begin{pmatrix}2x&2\\0&2y\end{pmatrix}-\begin{pmatrix}1&z\\t&3\end{pmatrix}=\begin{pmatrix}2x-1&2-z\\-t&2y-3\end{pmatrix}$$`,
            say: "Bước ba, trừ từng ô. Ô một một: hai x trừ một. Ô một hai: hai trừ z. Ô hai một: không trừ t, bằng trừ t. Ô hai hai: hai y trừ ba. Vậy vế trái bằng ma trận hai x trừ một, hai trừ z, trừ t, hai y trừ ba. Ba ô trong đó chứa đúng một ẩn, mỗi ô một ẩn khác nhau." },
          { html: R`<div class="step"><b class="n">4</b><span>Bảng 4 vị trí</span></div><table class="mini"><tr><td><b>Vị trí</b></td><td><b>Vế trái</b></td><td><b>Vế phải</b></td></tr><tr><td>$(1,1)$</td><td>$2x-1$</td><td>$5$</td></tr><tr><td>$(1,2)$</td><td>$2-z$</td><td>$4$</td></tr><tr><td>$(2,1)$</td><td>$-t$</td><td>$-2$</td></tr><tr><td>$(2,2)$</td><td>$2y-3$</td><td>$1$</td></tr></table>`,
            say: "Bước bốn, lập bảng bốn vị trí. Vị trí một một: hai x trừ một bằng năm. Vị trí một hai: hai trừ z bằng bốn. Vị trí hai một: trừ t bằng trừ hai. Vị trí hai hai: hai y trừ ba bằng một. Bốn phương trình, mỗi phương trình một ẩn, nên giải riêng từng cái, không cần giải hệ." },
          { html: R`<div class="step"><b class="n">5</b><span>Giải $x$ và $y$</span></div>$$2x-1=5\ \Rightarrow\ 2x=6\ \Rightarrow\ x=3$$$$2y-3=1\ \Rightarrow\ 2y=4\ \Rightarrow\ y=2$$`,
            say: "Bước năm, giải x và y. Hai x trừ một bằng năm, chuyển một sang phải được hai x bằng sáu, nên x bằng ba. Hai y trừ ba bằng một, chuyển ba sang phải được hai y bằng bốn, nên y bằng hai." },
          { html: R`<div class="step"><b class="n">6</b><span>Giải $z$ và $t$</span></div>$$2-z=4\ \Rightarrow\ z=2-4=-2$$$$-t=-2\ \Rightarrow\ t=2$$<div class="callout">Cẩn thận dấu: $2-z=4$ ⇒ $z=-2$, không phải $2$.</div>`,
            say: "Bước sáu, giải z và t. Hai trừ z bằng bốn, suy ra z bằng hai trừ bốn, bằng trừ hai. Em chú ý dấu: z bằng trừ hai chứ không phải hai. Trừ t bằng trừ hai, nhân hai vế với trừ một, được t bằng hai. Vậy ta có đủ bốn ẩn." },
          { html: R`<div class="step"><b class="n">7</b><span>Thử lại cả 4 ô</span></div>$$2\begin{pmatrix}3&1\\0&2\end{pmatrix}-\begin{pmatrix}1&-2\\2&3\end{pmatrix}=\begin{pmatrix}6-1&2+2\\-2&4-3\end{pmatrix}=\begin{pmatrix}5&4\\-2&1\end{pmatrix}\ \checkmark$$<div class="box sum"><span class="lbl">Kết luận</span>$x=3,\ y=2,\ z=-2,\ t=2$.</div>`,
            say: "Bước bảy, thử lại. Thay x bằng ba, y bằng hai, z bằng trừ hai, t bằng hai. Ô một một: sáu trừ một bằng năm. Ô một hai: hai trừ trừ hai, tức hai cộng hai, bằng bốn. Ô hai một: không trừ hai bằng trừ hai. Ô hai hai: bốn trừ ba bằng một. Ra đúng vế phải. Kết luận: x bằng ba, y bằng hai, z bằng trừ hai, t bằng hai." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chuyển vế trước (≈ 2 phút)", title: "Dồn ma trận số về một vế rồi so sánh", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Chuyển $\begin{pmatrix}1&z\\t&3\end{pmatrix}$ sang vế phải, cộng ma trận, rồi so sánh với $2\begin{pmatrix}x&1\\0&y\end{pmatrix}$.</div>`,
            say: "Cách hai, chuyển vế trước. Em hãy dừng video và thử làm theo cách này. Chuyển ma trận một, z, t, ba sang vế phải bằng cách cộng vào cả hai vế, cộng hai ma trận ở vế phải, rồi so sánh với hai nhân ma trận x, một, không, y. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Cộng $B$ vào hai vế</span></div>$$2\begin{pmatrix}x&1\\0&y\end{pmatrix}=\begin{pmatrix}5&4\\-2&1\end{pmatrix}+\begin{pmatrix}1&z\\t&3\end{pmatrix}$$`,
            say: "Bước một. Phép trừ ma trận thứ hai ở vế trái được khử bằng cách cộng chính nó vào cả hai vế. Vế trái còn lại hai nhân ma trận x, một, không, y. Vế phải là ma trận năm, bốn, trừ hai, một cộng ma trận một, z, t, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Cộng từng ô ở vế phải</span></div>$$=\begin{pmatrix}6&4+z\\t-2&4\end{pmatrix}$$`,
            say: "Bước hai, cộng từng ô ở vế phải. Ô một một: năm cộng một bằng sáu. Ô một hai: bốn cộng z. Ô hai một: trừ hai cộng t, viết là t trừ hai. Ô hai hai: một cộng ba bằng bốn. Vậy vế phải là ma trận sáu, bốn cộng z, t trừ hai, bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>Vế trái đã nhân $2$</span></div>$$\begin{pmatrix}2x&2\\0&2y\end{pmatrix}=\begin{pmatrix}6&4+z\\t-2&4\end{pmatrix}$$`,
            say: "Bước ba, nhân hai vào ma trận vế trái được hai x, hai, không, hai y. Ta có đẳng thức giữa hai ma trận, cả hai đều chứa ẩn, và các ẩn đã tách rời nhau, không có ô nào chứa hai ẩn cùng lúc." },
          { html: R`<div class="step"><b class="n">4</b><span>So sánh 4 vị trí</span></div>$$2x=6\Rightarrow x=3$$$$2y=4\Rightarrow y=2$$$$2=4+z\Rightarrow z=-2$$$$0=t-2\Rightarrow t=2$$`,
            say: "Bước bốn, so sánh bốn vị trí. Hai x bằng sáu, suy ra x bằng ba. Hai y bằng bốn, suy ra y bằng hai. Hai bằng bốn cộng z, suy ra z bằng hai trừ bốn, bằng trừ hai. Không bằng t trừ hai, suy ra t bằng hai. Trùng hoàn toàn với Cách một." },
          { html: R`<div class="callout">Cách 2: thêm bước <b>cộng ma trận</b> trước, nhưng bù lại phương trình ra gọn hơn ($2x=6$ thay vì $2x-1=5$). Thời gian ≈ như Cách 1.</div><div class="callout">Thử: $2\cdot3-1=5$, $2-(-2)=4$, $-2$, $4-3=1$ ✔.</div>`,
            say: "Nhận xét. Cách hai thêm một bước cộng ma trận ở vế phải, nhưng bù lại các phương trình gọn hơn, hai x bằng sáu thay vì hai x trừ một bằng năm. Tổng thời gian xấp xỉ Cách một. Thử lại nhanh: hai nhân ba trừ một bằng năm, hai trừ trừ hai bằng bốn, trừ hai, bốn trừ ba bằng một. Đều khớp." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1. Tính vế trái</td><td>Ch. II §1.1, §2.1–2.2</td><td>≈ 2 phút</td><td>Ẩn ở một vế</td></tr><tr><td>2. Chuyển vế</td><td>Ch. II §2.2</td><td>≈ 2 phút</td><td>Ẩn ở cả hai vế</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, tính vế trái rồi so sánh, kiến thức mục một chấm một, hai chấm một, hai chấm hai, khoảng hai phút, dùng khi ẩn chỉ nằm ở một vế. Cách hai, chuyển vế trước, kiến thức mục hai chấm hai, khoảng hai phút, hữu ích khi ẩn nằm ở cả hai vế và em muốn dồn về một phía." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho Bài x7</span><b>Cách 1</b> — mỗi vị trí là một phương trình <b>một ẩn</b>. Đây là kiểu thi hay ra: ẩn nằm ở những ô khác nhau.</div>`,
            say: "Cách nhanh nhất cho bài x bảy là Cách một, vì mỗi vị trí cho đúng một phương trình một ẩn, giải ngay không cần thế. Cách hai không chậm hơn đáng kể, nhưng thêm một phép cộng ma trận, tức thêm một cơ hội sai. Em chọn Cách một làm cách mặc định, dùng Cách hai để kiểm tra khi còn thời gian." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Tính hết phép toán thành <b>một</b> ma trận mỗi vế.<br>② Mỗi vị trí = một phương trình.<br>③ Ẩn ở ô riêng ⇒ giải từng phương trình.<br>④ Ô chung nhiều ẩn ⇒ giải hệ nhỏ.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: tính hết các phép toán thành một ma trận cho mỗi vế. Hai: mỗi vị trí cho một phương trình. Ba: nếu mỗi ẩn nằm ở một ô riêng như bài này thì giải từng phương trình một. Bốn: nếu có ô chứa nhiều ẩn thì ta được hệ nhỏ, giống ví dụ mẫu của dạng một." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>Ô $(2,1)$ của $2\begin{pmatrix}x&1\\0&y\end{pmatrix}$ là $0$ nên chỉ còn $-t$; ô $(1,2)$ là $2$ nên chỉ còn $2-z$. Nhìn ô nào chứa ẩn nào là viết phương trình luôn.</div>`,
            say: "Mẹo nhìn nhanh. Em liếc từng ô. Ô dòng hai cột một của ma trận thứ nhất là không, nhân hai vẫn là không, nên chỉ còn trừ t. Ô dòng một cột hai là một, nhân hai thành hai, nên có hai trừ z. Nhìn ô nào chứa ẩn nào thì viết phương trình luôn, không cần vẽ lại cả ma trận." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Thay $x,y,z,t$ vào <b>cả 4 ô</b> của vế trái: $5,\ 4,\ -2,\ 1$ phải trùng vế phải. Đặc biệt kiểm ô $(1,2)$: $2-(-2)=4$ (dễ nhầm dấu).</div>`,
            say: "Mẹo thử lại mười giây. Thay bốn đáp số vào bốn ô của vế trái, ra năm, bốn, trừ hai, một thì đúng. Đặc biệt kiểm ô dòng một cột hai: hai trừ trừ hai bằng bốn. Đây là ô dễ nhầm dấu nhất, vì z âm. Nếu em ra z bằng hai thì hai trừ hai bằng không, khác bốn, sai ngay." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Quên nhân $2$ vào các ô hằng số ($2\cdot1=2$).<br>② Trừ ma trận mà quên đổi dấu: $2-z$ viết thành $2+z$.<br>③ Giải $2-z=4$ ra $z=2$ (sai dấu).<br>④ Chỉ kiểm ô có $x,y$ mà không kiểm ô $(1,2)$, $(2,1)$.</div>`,
            say: "Các bẫy hay gặp. Một: quên nhân hai vào các ô hằng số, ví dụ ô một thành hai. Hai: trừ ma trận mà quên đổi dấu, viết hai cộng z thay vì hai trừ z. Ba: giải phương trình hai trừ z bằng bốn mà ra z bằng hai, sai dấu. Bốn: chỉ thử lại những ô có x và y mà không thử các ô chứa z và t. Em nhớ thử cả bốn ô." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài x7", scenes: [
        { title: "Tóm tắt bài", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Việc</b></td><td><b>Kết quả</b></td></tr><tr><td>Vế trái</td><td>$\begin{pmatrix}2x-1&2-z\\-t&2y-3\end{pmatrix}$</td></tr><tr><td>$2x-1=5$, $2y-3=1$</td><td>$x=3$, $y=2$</td></tr><tr><td>$2-z=4$, $-t=-2$</td><td>$z=-2$, $t=2$</td></tr></table>`,
            say: "Tóm tắt bài x bảy. Vế trái sau khi gộp là ma trận hai x trừ một, hai trừ z, trừ t, hai y trừ ba. Hai x trừ một bằng năm và hai y trừ ba bằng một cho x bằng ba, y bằng hai. Hai trừ z bằng bốn và trừ t bằng trừ hai cho z bằng trừ hai, t bằng hai." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$x=3,\ y=2,\ z=-2,\ t=2$</div><div class="callout">🎯 Đề thi: gộp vế trái thành <b>một</b> ma trận, lập bảng 4 vị trí, giải, rồi thay lại <b>cả 4 ô</b>. Cách chọn cách xem video “Dạng 1”.</div>`,
            say: "Đáp số: x bằng ba, y bằng hai, z bằng trừ hai, t bằng hai. Chiến lược thi: gộp vế trái thành một ma trận, lập bảng bốn vị trí, giải từng phương trình, rồi thay lại cả bốn ô để kiểm tra. Em muốn nhìn lại cả dạng bài và các cách nhận diện thì xem video Dạng một. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
