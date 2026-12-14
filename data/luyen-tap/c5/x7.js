/* Video giải bài — Chương 5, x7: Bổ sung — dùng Wronskian chứng minh hệ hàm {1,x,x²} và {eˣ,e²ˣ,e³ˣ} độc lập tuyến tính */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/x7"] = {
    id: "g-x7", title: "Bài x7 — dùng Wronskian chứng minh các hệ hàm đa thức và hàm mũ độc lập tuyến tính", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài x7 (Bổ sung)</h3><div class="box q"><span class="lbl">Đề bài</span>Dùng Wronskian chứng minh các hệ hàm sau độc lập tuyến tính trên $\mathbb R$:<br>a) $\{1,\ x,\ x^2\}$;<br>b) $\{e^x,\ e^{2x},\ e^{3x}\}$.</div>`,
            say: "Chào em. Đây là video giải bài x bảy của chương năm. Đề yêu cầu: dùng Wronskian để chứng minh hai hệ hàm độc lập tuyến tính trên tập số thực. Hệ thứ nhất, câu a, gồm ba hàm: hàm hằng một, hàm x, và hàm x bình phương. Hệ thứ hai, câu b, gồm ba hàm mũ: e mũ x, e mũ hai x, và e mũ ba x." },
          { html: R`<div class="chips"><span class="chip c1">Ba hàm mỗi hệ</span><span class="chip c2">Cần đạo hàm đến cấp 2</span><span class="chip c3">Đề ghi “dùng Wronskian”</span></div><div class="callout">Wronskian của 3 hàm là ma trận $3\times3$: dòng 1 là hàm, dòng 2 là đạo hàm cấp 1, dòng 3 là đạo hàm cấp 2. Chỉ cần $\det\neq0$ tại <b>một</b> điểm.</div>`,
            say: "Thầy gạch chân. Mỗi hệ có ba hàm nên ma trận Wronskian cỡ ba nhân ba, ba dòng là hàm, đạo hàm cấp một và đạo hàm cấp hai. Đề ghi rõ dùng Wronskian, vậy cách chính đã định sẵn. Điều cần nhớ là chỉ cần định thức khác không tại một điểm nào đó, không cần với mọi x. Điều này sẽ cho ta mẹo rất nhanh ở câu b." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 và các cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — Wronskian (mục 4.6)</span><b>Khi nào:</b> chứng minh một hệ hàm độc lập tuyến tính (ĐLTT).<br>① Lập ma trận Wronskian.<br>② Tính $\det W(x_0)$ tại một điểm dễ tính.<br>③ $\neq0$ ⇒ ĐLTT. Nếu $=0$ thì chưa kết luận được.</div>`,
            say: "Bài này thuộc dạng mười bốn, loại chứng minh hệ hàm độc lập tuyến tính bằng Wronskian, mục bốn chấm sáu. Các bước chung. Một: lập ma trận Wronskian. Hai: tính định thức tại một điểm dễ tính. Ba: nếu khác không thì hệ độc lập. Còn nếu bằng không thì chưa kết luận được gì, em phải dùng cách khác." },
          { html: R`<div class="chips"><span class="chip c1">a) Cách 1: Wronskian — Ch. V §4.6</span><span class="chip c2">a) Cách 2: đa thức $\equiv0$ — Ch. 0, Ch. III</span></div><div class="chips"><span class="chip c3">b) Cách 3: Wronskian, đưa $e^{kx}$ ra ngoài — Ch. V §2.2</span><span class="chip c4">b) Cách 4: $W(0)$ — Vandermonde</span><span class="chip c5">b) Cách 5: đặt $t=e^x$ — Ch. 0, Ch. III</span></div>`,
            say: "Bài có năm cách, chia theo hai câu. Câu a có hai cách. Cách một: Wronskian, mục bốn chấm sáu chương năm. Cách hai: không dùng Wronskian, mà dùng tính chất một đa thức bằng không với mọi x thì mọi hệ số bằng không, kiến thức chương không và chương ba. Câu b có ba cách. Cách ba: Wronskian đầy đủ, đưa các hàm mũ ra ngoài. Cách bốn: chỉ tính Wronskian tại x bằng không. Cách năm: đổi biến t bằng e mũ x để đưa về đa thức." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận ra cách nhanh</span>• Hệ đa thức $1,x,x^2$: ma trận Wronskian <b>tam giác</b> ⇒ nhìn ra ngay.<br>• Hệ $e^{\lambda_ix}$: tại $x=0$ mọi $e^{\lambda_ix}=1$ ⇒ chỉ còn <b>Vandermonde</b>.<br>• Đề không bắt buộc Wronskian ⇒ đa thức/đổi biến nhanh nhất.</div>`,
            say: "Dấu hiệu chọn cách nhanh. Hệ đa thức một, x, x bình phương thì ma trận Wronskian là ma trận tam giác, định thức là tích đường chéo, nhìn ra ngay. Hệ các hàm mũ thì tại x bằng không, mọi e mũ lambda x đều bằng một, và định thức còn lại là định thức Vandermonde, có công thức tích sẵn. Còn nếu đề không bắt buộc Wronskian, thì cách đa thức hoặc đổi biến là nhanh nhất." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho từng cách", scenes: [
        { title: "Wronskian và định thức Vandermonde", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.6 — Wronskian</span>$$W(f_0,f_1,f_2)(x)=\begin{pmatrix}f_0&f_1&f_2\\f_0'&f_1'&f_2'\\f_0''&f_1''&f_2''\end{pmatrix}$$Nếu có $x_0$ với $\det W(x_0)\neq0$ thì hệ ĐLTT.</div>`,
            say: "Lý thuyết thứ nhất, mục bốn chấm sáu, cho cách một, ba, bốn. Với ba hàm, ma trận Wronskian có dòng một là ba hàm, dòng hai là ba đạo hàm cấp một, dòng ba là ba đạo hàm cấp hai. Nếu tồn tại một điểm x không mà định thức Wronskian tại điểm đó khác không, thì hệ độc lập tuyến tính. Chiều ngược lại không đúng, nhưng bài này không cần." },
          { html: R`<div class="box def"><span class="lbl">Ch. V §2.2 — (D2) và Vandermonde</span>Đưa hệ số chung của <b>một cột</b> ra ngoài định thức.<br>$$V(a,b,c)=\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(b-a)(c-a)(c-b)$$</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm hai chương năm. Một: tính chất đưa một thừa số chung của cả một cột ra ngoài định thức. Hai: định thức Vandermonde cấp ba của a, b, c, có các cột là một, a, a bình phương và cứ thế, bằng tích b trừ a, nhân c trừ a, nhân c trừ b. Quy ước nhớ: số sau trừ số trước. Cho a, b, c là một, hai, ba thì định thức bằng một, nhân hai, nhân một, bằng hai." },
          { html: R`<div class="box def"><span class="lbl">Ch. III — ĐLTT & Ch. 0 — đa thức</span>$f_1,f_2,f_3$ <b>ĐLTT</b> $\iff$ [$af_1+bf_2+cf_3=0$ với mọi $x$ ⇒ $a=b=c=0$].<br>Đa thức khác không bậc $\le d$ có <b>tối đa $d$ nghiệm</b>; có vô số nghiệm ⇒ đa thức $\equiv0$ ⇒ mọi hệ số bằng $0$.</div>`,
            say: "Lý thuyết thứ ba, cho cách hai và cách năm. Định nghĩa độc lập tuyến tính ở chương ba: một tổ hợp tuyến tính bằng không với mọi x thì mọi hệ số phải bằng không. Cùng với kiến thức về đa thức ở chương không: một đa thức khác không bậc không quá d có nhiều nhất d nghiệm. Nếu đa thức có vô số nghiệm thì nó là đa thức không, nghĩa là mọi hệ số bằng không." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: Wronskian", title: "Ma trận tam giác trên (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý a)</span>Với $f_0=1$, $f_1=x$, $f_2=x^2$: tính đạo hàm cấp 1, cấp 2, lập $W$ và tính $\det W$.</div>`,
            say: "Câu a, cách một, Wronskian. Em hãy dừng video và thử làm theo cách này trước. Tính đạo hàm cấp một và cấp hai của ba hàm một, x, x bình phương. Lập ma trận Wronskian ba nhân ba rồi tính định thức. Em sẽ thấy ma trận có hình dạng rất đặc biệt. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Dòng 1 (hàm): $1,\ x,\ x^2$.</span></div><div class="step"><b class="n">2</b><span>Dòng 2 (đạo hàm cấp 1): $(1)'=0$, $(x)'=1$, $(x^2)'=2x$.</span></div>`,
            say: "Bước một, dòng một chính là ba hàm: một, x, x bình phương. Bước hai, dòng hai là đạo hàm cấp một. Đạo hàm của hằng số một bằng không. Đạo hàm của x bằng một. Đạo hàm của x bình phương bằng hai x. Vậy dòng hai là không, một, hai x." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng 3 (đạo hàm cấp 2): $(0)'=0$, $(1)'=0$, $(2x)'=2$.</span></div>`,
            say: "Bước ba, dòng ba là đạo hàm cấp hai, tức là đạo hàm của dòng hai. Đạo hàm của không là không. Đạo hàm của một là không. Đạo hàm của hai x là hai. Vậy dòng ba là không, không, hai." },
          { html: R`$$W=\begin{pmatrix}1&x&x^2\\0&1&2x\\0&0&2\end{pmatrix}$$<div class="callout">Ma trận <b>tam giác trên</b>: mọi phần tử dưới đường chéo bằng $0$.</div>`,
            say: "Ghép ba dòng lại, ma trận Wronskian là: dòng một là một, x, x bình phương; dòng hai là không, một, hai x; dòng ba là không, không, hai. Em thấy mọi phần tử dưới đường chéo chính đều bằng không, đây là ma trận tam giác trên." },
          { html: R`$$\det W=1\cdot1\cdot2=2\neq0$$`,
            say: "Ma trận tam giác thì định thức bằng tích các phần tử trên đường chéo chính. Đó là một nhân một nhân hai, bằng hai. Em để ý định thức bằng hai, không phụ thuộc vào x, nên khác không tại mọi điểm." },
          { html: R`<div class="box sum"><span class="lbl">Ý a) — Cách 1</span>$\det W=2\neq0$ ⇒ hệ $\{1,x,x^2\}$ <b>ĐLTT</b>. ≈ 1,5 phút.</div>`,
            say: "Kết luận. Định thức Wronskian bằng hai, khác không, nên theo mục bốn chấm sáu hệ một, x, x bình phương độc lập tuyến tính. Cách này mất khoảng một phút rưỡi, phần lớn là tính đạo hàm." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: đa thức đồng nhất 0", title: "Không cần Wronskian (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý a)</span>Giả sử $a+bx+cx^2=0$ với mọi $x$. Dùng số nghiệm của đa thức để suy ra $a,b,c$.</div>`,
            say: "Câu a, cách hai. Em hãy dừng video và thử làm theo cách này trước. Giả sử a cộng b x cộng c x bình phương bằng không với mọi x thật. Hãy dùng tính chất số nghiệm của đa thức để suy ra a, b, c đều bằng không. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $a\cdot1+b\cdot x+c\cdot x^2=0$ với <b>mọi</b> $x\in\mathbb R$. (Theo định nghĩa ĐLTT, Ch. III.)</span></div>`,
            say: "Bước một. Theo định nghĩa độc lập tuyến tính ở chương ba, ta giả sử một tổ hợp tuyến tính của ba hàm bằng hàm không: a nhân một, cộng b nhân x, cộng c nhân x bình phương, bằng không với mọi số thực x. Phải chứng minh a, b, c cùng bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>$P(x)=cx^2+bx+a$ có <b>vô số</b> nghiệm (mọi số thực), mà đa thức khác $0$ bậc $\le2$ có tối đa $2$ nghiệm.</span></div>`,
            say: "Bước hai. Vế trái là đa thức P của x, bậc không quá hai. Nó bằng không tại mọi số thực, tức là có vô số nghiệm. Nhưng một đa thức khác không, bậc không quá hai, có nhiều nhất hai nghiệm. Hai điều này mâu thuẫn, trừ khi P là đa thức không." },
          { html: R`<div class="box sum"><span class="lbl">Ý a) — Cách 2</span>$P\equiv0$ ⇒ $a=b=c=0$ ⇒ hệ $\{1,x,x^2\}$ <b>ĐLTT</b>. ≈ 1 phút, không đạo hàm, không định thức.</div>`,
            say: "Vậy P là đa thức không, nghĩa là mọi hệ số đều bằng không: a bằng không, b bằng không, c bằng không. Hệ độc lập tuyến tính. Cách hai chỉ mất khoảng một phút, không phải tính đạo hàm, không phải tính định thức. Nếu đề không bắt buộc dùng Wronskian thì đây là cách gọn nhất cho câu a." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: Wronskian đầy đủ", title: "Đưa hàm mũ ra khỏi từng cột (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý b)</span>Lập $W$ của $e^x,e^{2x},e^{3x}$. Đưa $e^x,e^{2x},e^{3x}$ ra khỏi ba cột, tính định thức còn lại. Cẩn thận đạo hàm cấp 2.</div>`,
            say: "Câu b, cách ba. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận Wronskian ba nhân ba của e mũ x, e mũ hai x, e mũ ba x. Cẩn thận đạo hàm cấp hai của e mũ ba x. Rồi đưa mỗi hàm mũ ra ngoài khỏi cột của nó và tính định thức còn lại, toàn số. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đạo hàm cấp 1: $(e^x)'=e^x$, $(e^{2x})'=2e^{2x}$, $(e^{3x})'=3e^{3x}$.</span></div>`,
            say: "Bước một, đạo hàm cấp một. Đạo hàm của e mũ x vẫn là e mũ x. Đạo hàm của e mũ hai x là hai nhân e mũ hai x, vì ta nhân thêm đạo hàm của số mũ, bằng hai. Đạo hàm của e mũ ba x là ba nhân e mũ ba x." },
          { html: R`<div class="step"><b class="n">2</b><span>Đạo hàm cấp 2: $e^x$, $\ 2\cdot2e^{2x}=4e^{2x}$, $\ 3\cdot3e^{3x}=9e^{3x}$.</span></div><div class="callout">Bẫy: $(e^{3x})''=9e^{3x}$, <b>không</b> phải $3e^{3x}$.</div>`,
            say: "Bước hai, đạo hàm cấp hai, tức đạo hàm của dòng vừa tính. Với e mũ x vẫn là e mũ x. Với e mũ hai x: hai nhân hai e mũ hai x, bằng bốn e mũ hai x. Với e mũ ba x: ba nhân ba e mũ ba x, bằng chín e mũ ba x. Đây là chỗ hay sai: mỗi lần đạo hàm nhân thêm một lần hệ số, nên hệ số là bình phương, hai bình phương là bốn, ba bình phương là chín." },
          { html: R`$$W=\begin{pmatrix}e^{x}&e^{2x}&e^{3x}\\e^{x}&2e^{2x}&3e^{3x}\\e^{x}&4e^{2x}&9e^{3x}\end{pmatrix}$$`,
            say: "Ghép lại, ma trận Wronskian có dòng một là e mũ x, e mũ hai x, e mũ ba x. Dòng hai là e mũ x, hai e mũ hai x, ba e mũ ba x. Dòng ba là e mũ x, bốn e mũ hai x, chín e mũ ba x. Em thấy mỗi cột có một thừa số hàm mũ chung." },
          { html: R`<div class="step"><b class="n">3</b><span>Đưa $e^x$ ra khỏi cột 1, $e^{2x}$ khỏi cột 2, $e^{3x}$ khỏi cột 3 (D2):</span></div>$$\det W=e^{x}e^{2x}e^{3x}\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}$$`,
            say: "Bước ba, dùng tính chất đưa thừa số chung của một cột ra ngoài định thức, mục hai chấm hai. Cột một có thừa số e mũ x, cột hai có e mũ hai x, cột ba có e mũ ba x. Đưa cả ba ra ngoài, ta được tích ba hàm mũ nhân với một định thức toàn số: dòng một là một, một, một; dòng hai là một, hai, ba; dòng ba là một, bốn, chín." },
          { html: R`$$e^{x}e^{2x}e^{3x}=e^{x+2x+3x}=e^{6x}$$`,
            say: "Tích ba hàm mũ: cộng các số mũ. X cộng hai x cộng ba x bằng sáu x. Vậy tích bằng e mũ sáu x. Hàm mũ luôn dương, nên thừa số này không bao giờ bằng không, ta chỉ cần lo cho định thức số." },
          { html: R`<div class="step"><b class="n">4</b><span>$\begin{vmatrix}1&1&1\\1&2&3\\1&4&9\end{vmatrix}=1(18-12)-1(9-3)+1(4-2)$</span></div>`,
            say: "Bước bốn, tính định thức số bằng khai triển theo dòng một. Số hạng đầu: một nhân định thức con hai, ba, bốn, chín, bằng hai nhân chín trừ ba nhân bốn, mười tám trừ mười hai. Số hạng hai mang dấu trừ: một nhân định thức một, ba, một, chín, bằng chín trừ ba. Số hạng ba: một nhân định thức một, hai, một, bốn, bằng bốn trừ hai." },
          { html: R`$$=1\cdot6-1\cdot6+1\cdot2=6-6+2=2$$`,
            say: "Tính tiếp. Mười tám trừ mười hai bằng sáu. Chín trừ ba bằng sáu. Bốn trừ hai bằng hai. Vậy định thức bằng sáu, trừ sáu, cộng hai, bằng hai. Em có thể nhận ra đây là định thức Vandermonde của một, hai, ba, mà ta sẽ khai thác ở cách bốn." },
          { html: R`<div class="box sum"><span class="lbl">Ý b) — Cách 3</span>$\det W=2e^{6x}\neq0$ với mọi $x$ ⇒ hệ ĐLTT. ≈ 3 phút.</div>`,
            say: "Kết luận cách ba. Định thức Wronskian bằng hai e mũ sáu x, khác không với mọi x, nên hệ độc lập tuyến tính. Cách này mất khoảng ba phút, nhưng cho kết quả mạnh hơn mức cần thiết: định thức khác không tại mọi điểm, trong khi đề chỉ cần tại một điểm." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 4 ================= */
      { sec: "Ý b) — Cách 4: Wronskian tại x = 0", title: "Chỉ cần một điểm, chọn điểm dễ nhất (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý b)</span>Thay $x=0$ vào $W$ (mọi $e^{kx}=1$), rồi nhận ra định thức Vandermonde $V(1,2,3)$.</div>`,
            say: "Câu b, cách bốn. Em hãy dừng video và thử làm theo cách này trước. Chỉ cần định thức khác không tại một điểm, vậy hãy chọn x bằng không để mọi hàm mũ bằng một. Thay vào ma trận Wronskian và tính định thức, hoặc nhận ra Vandermonde của một, hai, ba. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Tại $x=0$: $e^{0}=e^{0\cdot2}=e^{0\cdot3}=1$ ⇒ $$W(0)=\begin{pmatrix}1&1&1\\1&2&3\\1&4&9\end{pmatrix}$$</span></div>`,
            say: "Bước một. Tại x bằng không, e mũ không bằng một, nên mọi hàm mũ bằng một và chỉ còn lại các hệ số: dòng một là một, một, một; dòng hai là một, hai, ba; dòng ba là một, bốn, chín. Ta bỏ qua hẳn bước đưa hàm mũ ra ngoài ở cách ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Đây là chuyển vị của Vandermonde: cột $j$ là $(1,\lambda_j,\lambda_j^2)$ với $\lambda=1,2,3$.</span></div>`,
            say: "Bước hai, nhận dạng. Cột một là một, một, một, một bình phương. Cột hai là một, hai, hai bình phương bằng bốn. Cột ba là một, ba, ba bình phương bằng chín. Mỗi cột có dạng một, lambda, lambda bình phương, với lambda lần lượt là một, hai, ba. Đúng là định thức Vandermonde, vì chuyển vị không đổi định thức." },
          { html: R`$$W(0)=V(1,2,3)=(2-1)(3-1)(3-2)=1\cdot2\cdot1=2$$`,
            say: "Bước ba, áp dụng công thức. Hai trừ một bằng một. Ba trừ một bằng hai. Ba trừ hai bằng một. Tích bằng một nhân hai nhân một, bằng hai. Khớp với giá trị tính bằng khai triển ở cách ba, và cũng khớp định thức tổng quát hai e mũ sáu x tại x bằng không, vì e mũ không bằng một." },
          { html: R`<div class="box sum"><span class="lbl">Ý b) — Cách 4</span>$\det W(0)=2\neq0$ ⇒ hệ $\{e^x,e^{2x},e^{3x}\}$ <b>ĐLTT</b>. ≈ 1 phút.</div>`,
            say: "Kết luận. Định thức Wronskian tại x bằng không bằng hai, khác không, nên hệ độc lập. Cách bốn chỉ mất khoảng một phút, nhanh gấp ba cách ba, nhờ hai điều: chỉ cần một điểm, và định thức tại điểm đó là Vandermonde có công thức sẵn. Với bất kỳ hệ các hàm mũ với số mũ khác nhau, mẹo này đều dùng được." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 5 ================= */
      { sec: "Ý b) — Cách 5: đặt t = eˣ", title: "Quy về đa thức (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý b)</span>Giả sử $ae^x+be^{2x}+ce^{3x}=0$ với mọi $x$. Đặt $t=e^x$ để thành một đa thức theo $t$.</div>`,
            say: "Câu b, cách năm, không dùng Wronskian. Em hãy dừng video và thử làm theo cách này trước. Giả sử a e mũ x cộng b e mũ hai x cộng c e mũ ba x bằng không với mọi x. Đặt t bằng e mũ x để biến tổng này thành một đa thức theo t, rồi dùng cách như câu a. Chú ý t chạy trên miền nào. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $t=e^x$ ⇒ $e^{2x}=t^2$, $e^{3x}=t^3$. Phương trình thành $at+bt^2+ct^3=0$.</span></div>`,
            say: "Bước một. Đặt t bằng e mũ x. Khi đó e mũ hai x bằng t bình phương, e mũ ba x bằng t lập phương. Tổ hợp tuyến tính trở thành a t cộng b t bình phương cộng c t lập phương, bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>$x$ chạy khắp $\mathbb R$ ⇒ $t=e^x$ chạy khắp $(0,+\infty)$ — <b>vô số</b> giá trị.</span></div>`,
            say: "Bước hai, và đây là chỗ quan trọng. Khi x chạy khắp tập số thực thì t bằng e mũ x nhận mọi giá trị dương, tức là vô số giá trị. Vậy đẳng thức đúng cho vô số giá trị của t, không chỉ vài giá trị. Em phải nói rõ điều này khi viết bài." },
          { html: R`<div class="box sum"><span class="lbl">Ý b) — Cách 5</span>Đa thức $ct^3+bt^2+at$ bậc $\le3$ có vô số nghiệm ⇒ $\equiv0$ ⇒ $a=b=c=0$ ⇒ hệ ĐLTT. ≈ 1 phút.</div>`,
            say: "Bước ba. Đa thức c t lập phương cộng b t bình phương cộng a t có bậc không quá ba mà có vô số nghiệm, nên là đa thức không, mọi hệ số bằng không: a, b, c đều bằng không. Hệ độc lập tuyến tính. Cách năm mất khoảng một phút, không đạo hàm, không định thức, giống hệt cách hai của câu a." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a) 1. Wronskian</td><td>Ch. V §4.6</td><td>≈ 1,5 phút</td><td>Đề bắt buộc Wronskian</td></tr><tr><td>a) 2. Đa thức $\equiv0$</td><td>Ch. 0, III</td><td>≈ 1 phút</td><td>Không bắt buộc</td></tr><tr><td>b) 3. $W$ đầy đủ</td><td>Ch. V §2.2, §4.6</td><td>≈ 3 phút</td><td>Cần $W(x)$ mọi $x$</td></tr><tr><td>b) 4. $W(0)$</td><td>Ch. V §4.6</td><td>≈ 1 phút</td><td>Đề bắt buộc Wronskian</td></tr><tr><td>b) 5. $t=e^x$</td><td>Ch. 0, III</td><td>≈ 1 phút</td><td>Không bắt buộc</td></tr></table>`,
            say: "Bảng so sánh. Câu a: Wronskian mất khoảng một phút rưỡi, đa thức không mất khoảng một phút. Câu b: Wronskian đầy đủ khoảng ba phút, Wronskian tại x bằng không khoảng một phút, đổi biến t bằng e mũ x cũng khoảng một phút. Kiến thức cho cách hai và cách năm là chương không và chương ba, rất nhẹ." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề ghi “<b>dùng Wronskian</b>” ⇒ a) <b>Cách 1</b> (tam giác); b) <b>Cách 4</b> (tính tại $x=0$, khỏi đưa $e^{kx}$ ra). Nếu đề không bắt buộc Wronskian ⇒ Cách 2 và Cách 5 nhanh nhất.</div>`,
            say: "Cho bài này, vì đề ghi rõ dùng Wronskian, thầy chọn như sau. Câu a: cách một, ma trận tam giác nên định thức là tích đường chéo. Câu b: cách bốn, tính Wronskian tại x bằng không, khỏi mất ba phút đưa hàm mũ ra ngoài. Nếu đề không bắt buộc Wronskian thì cách hai và cách năm, đưa về đa thức, là nhanh nhất. Em cũng có thể dùng chúng để tự kiểm." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Đề bắt buộc Wronskian ⇒ chọn $x_0$ dễ nhất ($0$ hoặc $1$).<br>② Hệ $e^{\lambda_ix}$ ⇒ $W(0)=V(\lambda_1,\dots,\lambda_n)\neq0$.<br>③ Hệ đa thức ⇒ Wronskian tam giác, hoặc “đa thức $\equiv0$”.<br>④ $\det W\equiv0$ ⇒ <b>chưa</b> kết luận (xem bài lt2).</div>`,
            say: "Quy tắc chung. Một: nếu đề bắt buộc Wronskian, hãy chọn điểm dễ nhất, thường là không, hoặc một. Hai: với các hàm mũ có số mũ đôi một khác nhau, Wronskian tại không là định thức Vandermonde của các số mũ, luôn khác không. Ba: hệ đa thức thì Wronskian là tam giác, hoặc dùng lập luận đa thức không. Bốn: nếu định thức Wronskian bằng không thì chưa kết luận gì được, em phải đổi cách, bài lt hai sẽ nói kỹ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: hai cách khớp nhau</span>Cách 3 cho $\det W=2e^{6x}$; tại $x=0$ là $2e^0=2$ — đúng bằng $W(0)=V(1,2,3)=2$ của cách 4 ✔. Số mũ $6=1+2+3$ ✔.</div>`,
            say: "Mẹo thử lại mười lăm giây. Nếu em làm cả cách ba và cách bốn, thì định thức tổng quát hai e mũ sáu x tại x bằng không phải ra hai, đúng bằng giá trị Vandermonde. Hơn nữa số mũ sáu phải bằng tổng các số mũ một cộng hai cộng ba. Hai kiểm tra này bắt được hầu hết lỗi đạo hàm cấp hai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Công thức cho hệ đa thức</span>$\{1,x,\dots,x^n\}$ có $\det W=0!\,1!\,2!\cdots n!$. Với $n=2$: $0!\cdot1!\cdot2!=2$ ✔.</div>`,
            say: "Mẹo thứ hai cho hệ đa thức. Với hệ một, x, cho đến x mũ n, ma trận Wronskian luôn là tam giác trên, với các phần tử đường chéo là các giai thừa của không, một, hai, đến n. Định thức là tích các giai thừa. Với n bằng hai, không giai thừa nhân một giai thừa nhân hai giai thừa bằng hai, đúng với kết quả câu a." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo hàm mũ</span>$e^{\lambda_1x},\dots,e^{\lambda_nx}$ với $\lambda_i$ <b>đôi một khác nhau</b> ⇒ $W(0)=V(\lambda_1,\dots,\lambda_n)\neq0$ ⇒ luôn ĐLTT. Chỉ cần đọc hàng đầu: “số mũ khác nhau”.</div>`,
            say: "Mẹo thứ ba cho hàm mũ. Với bất kỳ họ hàm e mũ lambda i nhân x mà các số lambda đôi một khác nhau, Wronskian tại x bằng không là định thức Vandermonde của các lambda, khác không vì các lambda khác nhau. Vậy họ này luôn độc lập tuyến tính. Em chỉ cần liếc nhìn: nếu số mũ khác nhau thì độc lập, không cần tính." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• $(e^{3x})''=9e^{3x}$, <b>không</b> phải $3e^{3x}$ (hệ số bình phương).<br>• Dòng 2, 3 của $W$ là đạo hàm cấp 1, 2 — không phải hàm khác.<br>• Cách 5: phải nói $t=e^x$ nhận <b>vô số</b> giá trị.<br>• $\det W=0$ ⇒ chưa kết luận gì.</div>`,
            say: "Các bẫy cần tránh. Một: đạo hàm cấp hai của e mũ ba x là chín e mũ ba x, không phải ba e mũ ba x, vì hệ số nhân bình phương. Hai: dòng hai và dòng ba của ma trận Wronskian là đạo hàm cấp một và cấp hai của chính các hàm, không phải hàm khác. Ba: ở cách năm phải nêu rõ t chạy trên vô số giá trị, nếu không lập luận không đủ. Bốn: định thức Wronskian bằng không thì không kết luận được phụ thuộc hay độc lập." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài x7", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $\det W=2\neq0$ ⇒ $\{1,x,x^2\}$ ĐLTT.<br>b) $\det W=2e^{6x}\neq0$ (hay $W(0)=V(1,2,3)=2$) ⇒ $\{e^x,e^{2x},e^{3x}\}$ ĐLTT.</div><div class="callout">Hai cách còn lại: đa thức $\equiv0$ (a) và $t=e^x$ (b).</div>`,
            say: "Tóm tắt bài x bảy. Câu a: định thức Wronskian bằng hai, nên hệ một, x, x bình phương độc lập tuyến tính. Câu b: định thức Wronskian bằng hai e mũ sáu x, hoặc đơn giản hơn tại x bằng không bằng hai, nên hệ ba hàm mũ độc lập tuyến tính. Hai cách còn lại không dùng Wronskian: lập luận đa thức không cho câu a, và đổi biến t bằng e mũ x cho câu b." },
          { html: R`<div class="callout">🎯 Đề thi: nhìn <b>loại hàm</b>. Đa thức ⇒ tam giác. Hàm mũ ⇒ $W(0)$ = Vandermonde. Đề bắt buộc Wronskian thì <b>chọn điểm dễ nhất</b>; nếu không, đưa về đa thức. Nhớ: Wronskian $\neq0$ ⇒ ĐLTT, <b>không có chiều ngược</b> — bài lt2 sẽ cho ví dụ.</div>`,
            say: "Chiến lược thi. Nhìn loại hàm trước. Đa thức thì ma trận Wronskian tam giác. Hàm mũ thì tính tại x bằng không và nhận ra Vandermonde. Đề bắt buộc Wronskian thì chọn điểm dễ nhất, còn nếu không bắt buộc thì đưa về đa thức. Và đừng quên: Wronskian khác không thì độc lập, nhưng Wronskian bằng không chưa kết luận được. Video tiếp theo, bài lt hai, sẽ cho em thấy một hệ hàm độc lập mà Wronskian lại bằng không." }
        ]}
      ]}
    ]
  };
})();
