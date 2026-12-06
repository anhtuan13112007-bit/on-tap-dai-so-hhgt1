/* =========================================================
   CHƯƠNG 2 — VIDEO BÀI GIẢNG 3: PHƯƠNG PHÁP KHỬ GAUSS (mục 3.1 – 3.7)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[2];
  C.videos.push({
    id: "bg3", title: "3. Phương pháp khử Gauss", icon: "🧮",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Giải mọi hệ phương trình tuyến tính", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>3. Phương pháp khử Gauss</h3><div class="chips"><span class="chip c1">3.1 Hệ phương trình</span><span class="chip c1">3.2 Dạng ma trận</span><span class="chip c2">3.3 Biến đổi tương đương</span><span class="chip c2">3.4 Hệ bậc thang</span><span class="chip c3">3.5 Phương pháp Gauss</span><span class="chip c3">3.6 Biện luận</span><span class="chip c4">3.7 Gauss–Jordan</span></div>`,
            say: "Chào em, đây là bài giảng cuối của chương hai: phương pháp khử Gauss. Ta sẽ đi qua bảy mục nhỏ: ba chấm một hệ phương trình tuyến tính; ba chấm hai dạng ma trận của hệ; ba chấm ba các biến đổi tương đương; ba chấm bốn hệ dạng bậc thang; ba chấm năm phương pháp Gauss; ba chấm sáu biện luận số nghiệm theo hạng; và ba chấm bảy phương pháp Gauss Jordan để tìm ma trận ngược. Mọi công cụ của bài hai, đặc biệt thuật toán đưa về bậc thang, sẽ được dùng ngay." },
          { html: R`<div class="callout">🗺️ Lộ trình: hệ ⟶ ma trận mở rộng $(A\mid b)$ ⟶ khử Gauss (biến đổi dòng) ⟶ bậc thang ⟶ đọc số nghiệm từ hạng ⟶ thế ngược.</div>`,
            say: "Lộ trình chung của cả bài rất gọn: từ hệ phương trình, viết ma trận mở rộng A ghép b; khử Gauss bằng biến đổi dòng để được dạng bậc thang; so sánh hạng để biết hệ vô nghiệm, có nghiệm duy nhất hay vô số nghiệm; cuối cùng thế ngược để viết nghiệm." }
        ]}
      ]},

      /* ================= 3.1 ================= */
      { sec: "3.1", title: "Hệ phương trình tuyến tính", scenes: [
        { title: "Bài toán mua trái cây", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">3 kg cam + 2 kg táo = 110 nghìn; 1 kg cam + 4 kg táo = 120 nghìn. Giá mỗi loại?<br>$\begin{cases}3x+2y=110\\x+4y=120\end{cases}$ — mỗi ẩn chỉ có <b>mũ 1</b>, không nhân với nhau: phương trình <b>tuyến tính</b>.</div>`,
            say: "Ví dụ mở đầu: ba ký cam và hai ký táo giá một trăm mười nghìn; một ký cam và bốn ký táo giá một trăm hai mươi nghìn. Gọi x là giá cam, y là giá táo, ta có hệ ba x cộng hai y bằng một trăm mười, x cộng bốn y bằng một trăm hai mươi. Các ẩn chỉ xuất hiện với số mũ một và không nhân với nhau, nên đây là hệ phương trình tuyến tính. Giải ra x bằng hai mươi, y bằng hai mươi lăm." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10 và Chương I</span>Phương trình $ax+by=c$ là một <b>đường thẳng</b>; $ax+by+cz=d$ là một <b>mặt phẳng</b>. Hệ 2 ẩn: giao của các đường thẳng — có thể 1 điểm, không có điểm nào (song song) hay cả đường thẳng (trùng nhau).</div>`,
            say: "Gợi nhớ: phương trình a x cộng b y bằng c biểu diễn một đường thẳng trong mặt phẳng, còn a x cộng b y cộng c z bằng d là một mặt phẳng trong không gian, như ở chương một. Giải hệ chính là tìm giao điểm. Hai đường thẳng có thể cắt nhau tại một điểm, song song không có điểm chung, hoặc trùng nhau có vô số điểm chung. Ba khả năng này sẽ xuất hiện lại với mọi hệ tuyến tính." }
        ]},
        { title: "Định nghĩa 3.1", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.1 Hệ phương trình tuyến tính</span>Hệ $m$ phương trình, $n$ ẩn trên $K$:
            $$\begin{cases}a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=b_1\\\quad\vdots\\a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n=b_m\end{cases}\qquad a_{ij},b_i\in K.$$
            <b>Nghiệm</b>: bộ $(c_1,\dots,c_n)\in K^n$ thỏa mọi phương trình. Hệ <b>thuần nhất</b> nếu $b_1=\cdots=b_m=0$ (luôn có nghiệm $0$).</div><div class="callout">Ba khả năng: <b>vô nghiệm</b>, <b>duy nhất nghiệm</b>, <b>vô số nghiệm</b>.</div>`,
            say: "Định nghĩa ba chấm một. Hệ m phương trình tuyến tính n ẩn trên trường K có dạng a i một x một cộng đến a i n x n bằng b i, với i từ một đến m. Các số a i j là hệ số, b i là vế phải. Một nghiệm là bộ n số c một đến c n thỏa mãn mọi phương trình. Hệ gọi là thuần nhất nếu mọi vế phải bằng không; hệ thuần nhất luôn có ít nhất nghiệm không. Giống như hình ảnh các đường thẳng, mọi hệ tuyến tính chỉ có ba khả năng: vô nghiệm, duy nhất nghiệm hoặc vô số nghiệm. Không bao giờ có đúng hai hay đúng ba nghiệm." }
        ]},
        { title: "Tóm tắt mục 3.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.1</span>Hệ tuyến tính: ẩn mũ 1, không tích các ẩn. Nghiệm là một bộ $n$ số. Thuần nhất ⇒ luôn có nghiệm $0$. Chỉ 3 khả năng về số nghiệm.</div>`,
            say: "Tóm tắt: hệ tuyến tính có các ẩn mũ một và không có tích của các ẩn. Nghiệm là một bộ n số. Hệ thuần nhất luôn có nghiệm không. Chỉ có ba khả năng về số nghiệm." }
        ]},
        { title: "Luyện tập mục 3.1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 32a — Giáo trình (dạng 14)</span>Tìm $c_1,c_2$ để $f(x)=c_1e^{2x}+c_2e^{3x}$ thỏa $f(0)=3$, $f'(0)=7$.</div>`,
            say: "Bài luyện tập dạng mười bốn, ứng dụng: bài ba mươi hai a. Tìm c một, c hai để hàm f bằng c một e mũ hai x cộng c hai e mũ ba x thỏa f của không bằng ba và đạo hàm tại không bằng bảy. Gợi ý: e mũ không bằng một, nên mỗi điều kiện là một phương trình tuyến tính theo c một, c hai.", wait: 40 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(0)=c_1+c_2=3$. $\ f'(x)=2c_1e^{2x}+3c_2e^{3x}$ ⇒ $f'(0)=2c_1+3c_2=7$.</span></div><div class="step"><b class="n">B2</b><span>Lấy (2) $-2\cdot$(1): $c_2=1$ ⇒ $c_1=2$.</span></div><div class="ans-line">$f(x)=2e^{2x}+e^{3x}$.</div>`,
            say: "Lời giải. Bước một: thay x bằng không, f của không bằng c một cộng c hai bằng ba. Đạo hàm f phẩy bằng hai c một e mũ hai x cộng ba c hai e mũ ba x, nên f phẩy của không bằng hai c một cộng ba c hai bằng bảy. Bước hai: lấy phương trình hai trừ hai lần phương trình một, được c hai bằng một, rồi c một bằng hai. Em thấy đó: bài toán về hàm số mũ nhưng ẩn c một, c hai lại xuất hiện tuyến tính, nên đưa về hệ tuyến tính." }
        ]}
      ]},

      /* ================= 3.2 ================= */
      { sec: "3.2", title: "Dạng ma trận của hệ", scenes: [
        { title: "Viết gọn", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">$\begin{cases}3x+2y=110\\x+4y=120\end{cases}$ ⟺ $\begin{pmatrix}3&2\\1&4\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}110\\120\end{pmatrix}$ — giống phương trình bậc nhất $ax=b$!</div>`,
            say: "Ví dụ mở đầu. Hệ mua trái cây có thể viết thành một phương trình ma trận: ma trận hệ số ba, hai, một, bốn nhân cột ẩn x, y bằng cột vế phải một trăm mười, một trăm hai mươi. Kiểm tra: dòng một nhân cột ẩn bằng ba x cộng hai y. Hệ hai phương trình trở thành một phương trình có hình dạng a x bằng b quen thuộc." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.3</span>Ma trận dòng × ma trận cột: $\begin{pmatrix}a_1&\cdots&a_n\end{pmatrix}\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}=a_1x_1+\cdots+a_nx_n$ — vế trái của một phương trình tuyến tính.</div>`,
            say: "Gợi nhớ mục hai chấm ba: một ma trận dòng nhân một ma trận cột cho một số a một x một cộng đến a n x n, đúng là vế trái của một phương trình tuyến tính. Xếp m dòng như vậy lại, ta được tích A x." }
        ]},
        { title: "3.2 Dạng ma trận", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.2 Biểu diễn ma trận</span>$A=(a_{ij})_{m\times n}$ (<b>ma trận hệ số</b>), $x={}^t(x_1,\dots,x_n)$, $b={}^t(b_1,\dots,b_m)$: hệ ⟺ $$Ax=b.$$ <b>Ma trận mở rộng</b>: $(A\mid b)$ cấp $m\times(n+1)$.</div><div class="box"><span class="lbl">Dạng cột</span>$x_1A_1+x_2A_2+\cdots+x_nA_n=b$ ($A_j$ là cột $j$ của $A$): $b$ là <b>tổ hợp tuyến tính</b> của các cột.</div>`,
            say: "Mục ba chấm hai. Gọi A là ma trận hệ số cấp m nhân n, x là cột các ẩn, b là cột vế phải. Hệ tương đương với phương trình ma trận A x bằng b. Ghép cột b vào bên phải A ta được ma trận mở rộng A ghép b, cấp m nhân n cộng một. Còn một cách nhìn khác rất quan trọng cho chương ba: hệ tương đương với x một nhân cột một cộng x hai nhân cột hai cộng đến x n nhân cột n bằng b. Tức là giải hệ chính là tìm cách viết b thành tổ hợp tuyến tính của các cột của A." }
        ]},
        { title: "Tóm tắt mục 3.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.2</span>Hệ ⟺ $Ax=b$ ⟺ $\sum x_jA_j=b$. Làm việc trên ma trận mở rộng $(A\mid b)$. Nếu $A$ khả nghịch: $x=A^{-1}b$ (duy nhất).</div>`,
            say: "Tóm tắt: hệ tương đương A x bằng b, cũng tương đương b là tổ hợp tuyến tính các cột. Ta sẽ làm việc trên ma trận mở rộng. Nếu A vuông khả nghịch thì nhân trái hai vế với A trừ một, được nghiệm duy nhất x bằng A trừ một b." }
        ]},
        { title: "Luyện tập mục 3.2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (dạng 13)</span>Viết hệ $\begin{cases}x+2y=5\\3x+5y=13\end{cases}$ dưới dạng $Ax=b$ và giải bằng $x=A^{-1}b$.</div>`,
            say: "Bài luyện tập dạng mười ba. Viết hệ x cộng hai y bằng năm, ba x cộng năm y bằng mười ba dưới dạng A x bằng b, rồi giải bằng công thức x bằng A trừ một b. Gợi ý: dùng công thức nghịch đảo cấp hai.", wait: 40 },
          { html: R`<div class="step"><b class="n">B1</b><span>$A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$, $b=\begin{pmatrix}5\\13\end{pmatrix}$; $ad-bc=5-6=-1$.</span></div><div class="step"><b class="n">B2</b><span>$A^{-1}=\frac1{-1}\begin{pmatrix}5&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$.</span></div><div class="step"><b class="n">B3</b><span>$x=A^{-1}b=\begin{pmatrix}-25+26\\15-13\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}$. Thử: $1+4=5$ ✔, $3+10=13$ ✔.</span></div>`,
            say: "Lời giải. Bước một: A bằng một, hai, ba, năm; b là cột năm, mười ba; a d trừ b c bằng năm trừ sáu bằng trừ một. Bước hai: đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia cho trừ một, được A trừ một bằng trừ năm, hai, ba, trừ một. Bước ba: nhân A trừ một với b: trừ hai mươi lăm cộng hai mươi sáu bằng một, mười lăm trừ mười ba bằng hai. Nghiệm x bằng một, y bằng hai, thử lại đúng." }
        ]}
      ]},

      /* ================= 3.3 ================= */
      { sec: "3.3", title: "Biến đổi tương đương", scenes: [
        { title: "Biến đổi không làm mất nghiệm", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Nhân hai vế với $0$: $x=2$ ⟶ $0=0$ — mất thông tin! Bình phương hai vế: $x=2$ ⟶ $x^2=4$ — thêm nghiệm lạ $x=-2$. Biến đổi nào <b>giữ nguyên</b> tập nghiệm?</div>`,
            say: "Ví dụ mở đầu. Không phải phép biến đổi nào cũng an toàn. Nhân hai vế của x bằng hai với số không được không bằng không, mất hết thông tin. Bình phương hai vế được x bình phương bằng bốn, thêm nghiệm lạ trừ hai. Vậy những phép biến đổi nào giữ nguyên tập nghiệm của hệ?" }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.7</span>Ba biến đổi sơ cấp trên dòng: đổi chỗ, nhân $\alpha\neq0$, cộng bội dòng khác. Mỗi phép đều có <b>phép ngược</b> cùng loại.</div>`,
            say: "Gợi nhớ mục hai chấm bảy: ba biến đổi sơ cấp trên dòng là đổi chỗ, nhân với số khác không, và cộng bội của dòng khác. Điểm mấu chốt: mỗi phép đều có phép ngược cùng loại, nên ta luôn quay lại được hệ cũ." }
        ]},
        { title: "Mệnh đề 3.3", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.3 Mệnh đề</span>Hai hệ gọi là <b>tương đương</b> nếu có cùng tập nghiệm. Thực hiện trên hệ một trong các biến đổi: <b>1.</b> đổi chỗ hai phương trình; <b>2.</b> nhân một phương trình với $\alpha\neq0$; <b>3.</b> cộng vào một phương trình bội của phương trình khác — ta được hệ tương đương.</div><div class="callout">Trên ma trận mở rộng: đó chính là 3 biến đổi sơ cấp <b>trên dòng</b> của $(A\mid b)$. ⚠️ <b>Không</b> dùng biến đổi cột trên $(A\mid b)$ (trừ đổi chỗ cột của $A$ khi nhớ đổi tên ẩn).</div>`,
            say: "Mệnh đề ba chấm ba. Hai hệ gọi là tương đương nếu có cùng tập nghiệm. Ba phép biến đổi: đổi chỗ hai phương trình, nhân một phương trình với số khác không, cộng vào một phương trình bội của phương trình khác, đều cho hệ tương đương. Trên ma trận mở rộng, đó chính là ba biến đổi sơ cấp trên dòng. Chú ý: không dùng biến đổi cột trên ma trận mở rộng, vì cột ứng với ẩn; chỉ được đổi chỗ hai cột của A khi nhớ đổi tên ẩn tương ứng." }
        ]},
        { title: "Chứng minh", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh (biến đổi 3)</span>Gọi $L_i(x)=a_{i1}x_1+\cdots+a_{in}x_n$. Hệ mới thay phương trình $i$ bằng $L_i+\alpha L_j=b_i+\alpha b_j$.<br>Nếu $c$ là nghiệm hệ cũ: $L_i(c)=b_i$, $L_j(c)=b_j$ ⇒ $L_i(c)+\alpha L_j(c)=b_i+\alpha b_j$ ⇒ $c$ là nghiệm hệ mới.<br>Ngược lại: hệ cũ nhận lại từ hệ mới bằng phép $D_i-\alpha D_j$ (cùng loại) ⇒ nghiệm hệ mới là nghiệm hệ cũ. Biến đổi 1, 2 tương tự (với 2 cần $\alpha\neq0$ để chia lại). $\square$</div>`,
            say: "Chứng minh cho biến đổi loại ba. Gọi L i của x là vế trái phương trình i. Hệ mới thay phương trình i bằng L i cộng alpha L j bằng b i cộng alpha b j. Nếu c là nghiệm hệ cũ thì L i của c bằng b i, L j của c bằng b j, cộng lại được phương trình mới, nên c là nghiệm hệ mới. Ngược lại, hệ cũ nhận được từ hệ mới bằng phép trừ alpha lần phương trình j, cũng là phép loại ba, nên lập luận tương tự cho thấy mọi nghiệm hệ mới là nghiệm hệ cũ. Hai loại kia chứng minh tương tự; với loại hai, cần alpha khác không để có thể chia ngược lại." }
        ]},
        { title: "Tóm tắt mục 3.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.3</span>Biến đổi sơ cấp dòng trên $(A\mid b)$ ⇒ hệ tương đương (vì mỗi phép có phép ngược). Không nhân với 0, không biến đổi cột.</div>`,
            say: "Tóm tắt: biến đổi sơ cấp trên dòng của ma trận mở rộng cho hệ tương đương, vì mỗi phép đều đảo ngược được. Không bao giờ nhân với không, không biến đổi cột." }
        ]},
        { title: "Luyện tập mục 3.3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 23 — Giáo trình</span>$a_{11}a_{22}-a_{12}a_{21}\neq0$. Chứng minh hệ $\begin{cases}a_{11}x_1+a_{12}x_2=b_1\\a_{21}x_1+a_{22}x_2=b_2\end{cases}$ tương đương với hệ dạng $\begin{cases}c_{11}x_1+c_{12}x_2=d_1\\\qquad\quad c_{22}x_2=d_2\end{cases}$, $c_{11},c_{22}\neq0$.</div>`,
            say: "Bài luyện tập là bài hai mươi ba trong giáo trình. Với giả thiết a một một a hai hai trừ a một hai a hai một khác không, chứng minh hệ hai ẩn tương đương với một hệ dạng tam giác, có c một một và c hai hai khác không.", wait: 50 },
          { html: R`<div class="step"><b class="n">B1</b><span>$a_{11},a_{21}$ không cùng bằng 0 (nếu không thì biểu thức bằng 0). Nếu $a_{11}=0$, đổi chỗ hai phương trình (biến đổi 1) — biểu thức chỉ đổi dấu.</span></div><div class="step"><b class="n">B2</b><span>$a_{11}\neq0$: $D_2-\frac{a_{21}}{a_{11}}D_1$ ⇒ hệ số $x_2$ mới: $c_{22}=a_{22}-\frac{a_{21}a_{12}}{a_{11}}=\frac{a_{11}a_{22}-a_{12}a_{21}}{a_{11}}\neq0$.</span></div><div class="step"><b class="n">B3</b><span>Theo Mệnh đề 3.3, hai hệ tương đương; $c_{11}=a_{11}$, $d_2=b_2-\frac{a_{21}}{a_{11}}b_1$.</span></div>`,
            say: "Lời giải. Bước một: a một một và a hai một không thể cùng bằng không, vì khi đó biểu thức đã cho bằng không. Nếu a một một bằng không thì đổi chỗ hai phương trình; biểu thức chỉ đổi dấu nên vẫn khác không. Bước hai: với a một một khác không, trừ a hai một chia a một một lần phương trình một khỏi phương trình hai. Hệ số mới của x hai là a hai hai trừ a hai một a một hai chia a một một, quy đồng bằng biểu thức đã cho chia a một một, khác không. Bước ba: theo mệnh đề ba chấm ba hai hệ tương đương. Đó chính là một vòng của thuật toán Gauss." }
        ]}
      ]},

      /* ================= 3.4 ================= */
      { sec: "3.4", title: "Hệ dạng bậc thang", scenes: [
        { title: "Giải từ dưới lên", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">$\begin{cases}x+y+z=6\\\quad\ \ y+2z=8\\\qquad\ \ \ 3z=9\end{cases}$ ⇒ $z=3$ ⇒ $y=8-6=2$ ⇒ $x=6-2-3=1$. Giải trong 3 dòng!</div>`,
            say: "Ví dụ mở đầu. Hệ x cộng y cộng z bằng sáu, y cộng hai z bằng tám, ba z bằng chín. Từ phương trình cuối z bằng ba; thế lên được y bằng tám trừ sáu bằng hai; thế lên nữa được x bằng sáu trừ hai trừ ba bằng một. Giải trong ba dòng! Hệ có hình bậc thang như vậy luôn giải được dễ dàng." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.8</span>Ma trận bậc thang: trụ lùi dần sang phải, dòng 0 ở dưới. Cột chứa trụ ↔ <b>ẩn chính</b>; cột không có trụ ↔ <b>ẩn tự do</b>.</div>`,
            say: "Gợi nhớ mục hai chấm tám: ma trận bậc thang có các trụ lùi dần sang phải và dòng không ở dưới cùng. Với hệ phương trình, cột chứa trụ ứng với ẩn chính, cột không chứa trụ ứng với ẩn tự do." }
        ]},
        { title: "3.4 Hệ dạng bậc thang", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.4 Hệ bậc thang</span>Hệ có ma trận mở rộng dạng bậc thang:
            $$\begin{cases}c_{1j_1}x_{j_1}+\cdots\cdots=d_1\\\qquad c_{2j_2}x_{j_2}+\cdots=d_2\\\qquad\qquad\ddots\\\qquad\quad c_{rj_r}x_{j_r}+\cdots=d_r\\\qquad\qquad\qquad 0=d_{r+1}\\\qquad\qquad\qquad\vdots\end{cases}\quad c_{kj_k}\neq0.$$</div><div class="box"><span class="lbl">Đọc nghiệm</span>Có $d_i\neq0$ với $i>r$ ⇒ <b>vô nghiệm</b>. Ngược lại: chọn tùy ý $n-r$ ẩn tự do, giải $r$ ẩn chính từ dưới lên (<b>thế ngược</b>).</div>`,
            say: "Mục ba chấm bốn. Hệ dạng bậc thang là hệ có ma trận mở rộng dạng bậc thang: phương trình k bắt đầu bằng ẩn x j k với hệ số trụ khác không, các chỉ số j k tăng dần; sau r phương trình có trụ là các phương trình dạng không bằng d i. Cách đọc nghiệm: nếu có một d i khác không với i lớn hơn r thì có phương trình không bằng một số khác không, hệ vô nghiệm. Ngược lại, chọn tùy ý n trừ r ẩn tự do, rồi giải r ẩn chính từ dưới lên bằng thế ngược." }
        ]},
        { title: "Tóm tắt mục 3.4", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.4</span>Hệ bậc thang: dòng “$0=d\neq0$” ⇒ vô nghiệm; không có ⇒ có nghiệm: ẩn tự do = cột không trụ, thế ngược từ dưới lên.</div>`,
            say: "Tóm tắt: nhìn hệ bậc thang, nếu có dòng không bằng một số khác không thì vô nghiệm; nếu không thì có nghiệm, ẩn tự do là các cột không có trụ, và thế ngược từ dưới lên." }
        ]},
        { title: "Luyện tập mục 3.4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (đọc hệ bậc thang)</span>Giải các hệ có ma trận mở rộng: a) $\left(\begin{array}{rrr|r}1&2&-1&3\\0&1&1&2\\0&0&0&5\end{array}\right)$; b) $\left(\begin{array}{rrrr|r}1&-1&0&2&1\\0&0&1&-1&3\end{array}\right)$.</div>`,
            say: "Bài luyện tập: đọc nghiệm từ hai ma trận mở rộng đã ở dạng bậc thang. Câu a có ba dòng, câu b có hai dòng và bốn ẩn.", wait: 45 },
          { html: R`<div class="step"><b class="n">a</b><span>Dòng 3: $0=5$ ⇒ <b>vô nghiệm</b>.</span></div><div class="step"><b class="n">b</b><span>Trụ ở cột 1, 3 ⇒ ẩn tự do $x_2=s$, $x_4=t$. $x_3=3+t$; $x_1=1+s-2t$.</span></div><div class="ans-line">b) $(1+s-2t,\ s,\ 3+t,\ t)$, $s,t\in\mathbb R$ — vô số nghiệm, bậc tự do 2.</div>`,
            say: "Lời giải. Câu a: dòng ba nói không x một cộng không x hai cộng không x ba bằng năm, tức không bằng năm, vô lý; hệ vô nghiệm. Câu b: trụ nằm ở cột một và cột ba, nên x hai và x bốn là ẩn tự do, đặt bằng s và t. Từ dòng hai, x ba trừ t bằng ba, nên x ba bằng ba cộng t. Từ dòng một, x một trừ s cộng hai t bằng một, nên x một bằng một cộng s trừ hai t. Hệ có vô số nghiệm phụ thuộc hai tham số." }
        ]}
      ]},

      /* ================= 3.5 ================= */
      { sec: "3.5", title: "Phương pháp Gauss", scenes: [
        { title: "Kết hợp mọi thứ", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu (Bài 24a)</h3><div class="box ex">$\begin{cases}-x_1+x_2+x_3=8\\x_1-x_2+x_3=4\\x_1+x_2-x_3=0\end{cases}$ — chưa có dạng bậc thang. Ý tưởng: <b>biến đổi tương đương</b> (3.3) đưa về <b>bậc thang</b> (3.4).</div>`,
            say: "Ví dụ mở đầu là bài hai mươi bốn a. Hệ trừ x một cộng x hai cộng x ba bằng tám, x một trừ x hai cộng x ba bằng bốn, x một cộng x hai trừ x ba bằng không chưa có dạng bậc thang. Ý tưởng của Gauss: dùng biến đổi tương đương ở mục ba chấm ba để đưa hệ về dạng bậc thang ở mục ba chấm bốn, rồi đọc nghiệm." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.9</span>Thuật toán Gauss: mỗi vòng chọn trụ ở cột trái nhất, đổi dòng nếu cần, khử dưới trụ, sang ma trận con. Mọi ma trận đều đưa được về bậc thang.</div>`,
            say: "Gợi nhớ mục hai chấm chín: thuật toán Gauss mỗi vòng chọn trụ ở cột trái nhất, đổi dòng nếu cần, khử hết dưới trụ, rồi sang ma trận con. Mọi ma trận đều đưa được về bậc thang. Bây giờ ta chỉ việc áp dụng nó cho ma trận mở rộng." }
        ]},
        { title: "3.5 Phương pháp Gauss", kind: "concept", steps: [
          { html: R`<div class="box"><span class="lbl">3.5 Các bước</span><b>B1.</b> Lập $(A\mid b)$. <b>B2.</b> Khử Gauss (chỉ biến đổi dòng) ⟶ bậc thang $(A'\mid b')$. <b>B3.</b> Có dòng $(0\cdots0\mid d)$, $d\neq0$ ⇒ vô nghiệm. <b>B4.</b> Ngược lại: ẩn tự do = cột không trụ; thế ngược. <b>B5.</b> Thử lại một nghiệm.</div>`,
            say: "Mục ba chấm năm, phương pháp Gauss gồm năm bước. Bước một: lập ma trận mở rộng. Bước hai: khử Gauss, chỉ dùng biến đổi dòng, đến dạng bậc thang. Bước ba: nếu có dòng toàn không ở phần A mà vế phải khác không, kết luận vô nghiệm. Bước bốn: ngược lại, các cột không có trụ là ẩn tự do, thế ngược để tìm các ẩn chính. Bước năm: thử lại một nghiệm vào hệ ban đầu để chắc chắn không tính nhầm." },
          { html: R`<div class="box ex"><span class="lbl">Áp dụng Bài 24a</span>$\left(\begin{array}{rrr|r}-1&1&1&8\\1&-1&1&4\\1&1&-1&0\end{array}\right)\xrightarrow[D_3+D_1]{D_2+D_1}\left(\begin{array}{rrr|r}-1&1&1&8\\0&0&2&12\\0&2&0&8\end{array}\right)\xrightarrow{D_2\leftrightarrow D_3}\left(\begin{array}{rrr|r}-1&1&1&8\\0&2&0&8\\0&0&2&12\end{array}\right)$<br>⇒ $x_3=6$, $x_2=4$, $x_1=x_2+x_3-8=2$.</div><div data-widget="gauss" data-m="-1 1 1 8;1 -1 1 4;1 1 -1 0" data-sep="3"></div>`,
            say: "Áp dụng cho bài hai mươi bốn a. Trụ là trừ một ở góc. Cộng dòng một vào dòng hai được không, không, hai, mười hai; cộng dòng một vào dòng ba được không, hai, không, tám. Ở cột hai, dòng hai bằng không nên đổi chỗ dòng hai và dòng ba. Được bậc thang. Thế ngược: hai x ba bằng mười hai nên x ba bằng sáu; hai x hai bằng tám nên x hai bằng bốn; x một bằng x hai cộng x ba trừ tám bằng hai. Em có thể bấm từng bước trên công cụ khử Gauss để xem lại." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (trang 37–38)</span>Ví dụ hệ 4 phương trình, 5 ẩn: dòng 2 in hệ số của $x_5$ là $-2$, đúng phải là $+2$; cột vế phải dòng 4 in $13$, $16$, và $20$ ở bước cuối — đúng là $-13$, $-16$, $-20$; dòng thế ngược đúng: $x_2=3-x_3+3x_4-2x_5$, $x_1=3+\frac12x_2-x_4+3x_5$. <b>Nghiệm tổng quát cuối cùng của giáo trình vẫn đúng</b> (đã kiểm tra SymPy).</div>`,
            say: "Lưu ý về giáo trình trang ba mươi bảy và ba mươi tám. Trong ví dụ hệ bốn phương trình năm ẩn, có vài chỗ in sai dấu ở các bước trung gian: hệ số của x năm ở dòng hai phải là cộng hai, và các số mười ba, mười sáu, hai mươi ở cột vế phải phải mang dấu trừ. Hai dòng thế ngược đúng được ghi trên màn hình. Tuy vậy, nghiệm tổng quát cuối cùng của giáo trình vẫn đúng, đã được kiểm tra bằng máy tính. Khi đọc giáo trình em đừng hoang mang nếu không khớp ở bước giữa." }
        ]},
        { title: "Tóm tắt mục 3.5", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.5</span>$(A\mid b)$ ⟶ Gauss ⟶ bậc thang ⟶ (vô nghiệm?) ⟶ ẩn tự do ⟶ thế ngược ⟶ thử lại. Giải đồng thời nhiều hệ cùng $A$: khử trên $(A\mid b_1\ b_2\cdots)$.</div>`,
            say: "Tóm tắt: lập ma trận mở rộng, khử Gauss về bậc thang, kiểm tra dòng vô nghiệm, chọn ẩn tự do, thế ngược, thử lại. Nếu nhiều hệ có cùng ma trận hệ số, ví dụ phương trình ma trận A X bằng C, ta ghép tất cả các cột vế phải và khử một lần." }
        ]},
        { title: "Luyện tập mục 3.5", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 24c — Giáo trình (dạng 10)</span>$\begin{cases}x_1-x_2+x_3-x_4+5x_5=10\\-x_1+2x_2-3x_3+2x_4-x_5=-1\\x_3-x_4+x_5=2\end{cases}$</div>`,
            say: "Bài luyện tập dạng mười: bài hai mươi bốn c. Hệ ba phương trình năm ẩn trên màn hình. Em hãy lập ma trận mở rộng, khử Gauss, chọn ẩn tự do và viết nghiệm tổng quát. Đây là bài dài, hãy dành thời gian.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D_2+D_1$: $(0,1,-2,1,4\mid9)$. Dòng 3 $(0,0,1,-1,1\mid2)$ đã đúng chỗ ⇒ bậc thang, trụ cột 1, 2, 3.</span></div><div class="step"><b class="n">B2</b><span>Ẩn tự do $x_4=t$, $x_5=s$. $x_3=2+t-s$.</span></div><div class="step"><b class="n">B3</b><span>$x_2=9+2x_3-t-4s=13+t-6s$; $x_1=10+x_2-x_3+t-5s=21+t-10s$.</span></div><div class="ans-line">$(21+t-10s,\ 13+t-6s,\ 2+t-s,\ t,\ s)$. Thử $t=s=0$: $(21,13,2,0,0)$: $21-13+2=10$ ✔.</div>`,
            say: "Lời giải. Bước một: cộng dòng một vào dòng hai được không, một, trừ hai, một, bốn, vế phải chín. Dòng ba là không, không, một, trừ một, một, vế phải hai, đã đúng chỗ. Ma trận có dạng bậc thang với trụ ở cột một, hai, ba. Bước hai: x bốn và x năm là ẩn tự do, đặt bằng t và s. Từ dòng ba, x ba bằng hai cộng t trừ s. Bước ba: từ dòng hai, x hai bằng chín cộng hai x ba trừ t trừ bốn s, thế vào được mười ba cộng t trừ sáu s. Từ dòng một, x một bằng mười cộng x hai trừ x ba cộng t trừ năm s, bằng hai mươi mốt cộng t trừ mười s. Thử với t và s bằng không: hai mươi mốt trừ mười ba cộng hai bằng mười, đúng." }
        ]}
      ]},

      /* ================= 3.6 ================= */
      { sec: "3.6", title: "Biện luận số nghiệm", scenes: [
        { title: "Khi nào vô nghiệm?", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu (Bài 26a)</h3><div class="box ex">$\begin{cases}x_1+x_2=5\\2x_1+ax_2=4\end{cases}$. Với $a=2$: hai đường thẳng <b>song song</b> ⇒ vô nghiệm. Làm sao biết bằng ma trận, cho hệ bất kỳ?</div>`,
            say: "Ví dụ mở đầu là bài hai mươi sáu a. Hệ x một cộng x hai bằng năm, hai x một cộng a x hai bằng bốn. Với a bằng hai, phương trình hai là hai x một cộng hai x hai bằng bốn, tức x một cộng x hai bằng hai, mâu thuẫn với phương trình một: hai đường thẳng song song, hệ vô nghiệm. Với hệ bất kỳ, làm sao biết bằng ma trận? Câu trả lời nằm ở hạng." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.9 và 3.4</span>$\operatorname{rank}$ = số dòng khác 0 sau Gauss. Dòng $(0\cdots0\mid d\neq0)$ là một dòng khác 0 của $(A\mid b)$ nhưng là dòng 0 của $A$.</div>`,
            say: "Gợi nhớ: hạng là số dòng khác không sau khi khử Gauss. Dòng vô nghiệm, không cho tới không ghép d khác không, là dòng khác không của ma trận mở rộng nhưng lại là dòng không của A. Vậy dòng vô nghiệm xuất hiện đúng khi hạng của ma trận mở rộng lớn hơn hạng của A." }
        ]},
        { title: "3.6 Biện luận theo hạng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.6 Biện luận (Kronecker–Capelli)</span>Hệ $Ax=b$, $n$ ẩn, $r=\operatorname{rank}A$:<ul><li>$\operatorname{rank}(A\mid b)=r+1$ (tức $>r$) ⇒ <b>vô nghiệm</b>.</li><li>$\operatorname{rank}(A\mid b)=r=n$ ⇒ <b>duy nhất nghiệm</b>.</li><li>$\operatorname{rank}(A\mid b)=r \lt n$ ⇒ <b>vô số nghiệm</b>, phụ thuộc $s=n-r$ tham số (<b>bậc tự do</b>).</li></ul></div><div class="callout">Hệ thuần nhất: luôn có nghiệm; có nghiệm khác 0 ⇔ $r \lt n$. Đặc biệt: số phương trình $ \lt $ số ẩn ⇒ có nghiệm khác 0.</div>`,
            say: "Mục ba chấm sáu, biện luận theo hạng, còn gọi là định lý Kronecker Capelli. Gọi r là hạng của A, n là số ẩn. Nếu hạng ma trận mở rộng bằng r cộng một, lớn hơn r, thì hệ vô nghiệm. Nếu hạng hai ma trận bằng nhau và bằng n thì có nghiệm duy nhất, vì không có ẩn tự do. Nếu hạng bằng nhau và nhỏ hơn n thì có vô số nghiệm, phụ thuộc n trừ r tham số, gọi là bậc tự do. Với hệ thuần nhất, luôn có nghiệm; có nghiệm khác không khi và chỉ khi r nhỏ hơn n. Đặc biệt hệ thuần nhất có ít phương trình hơn ẩn luôn có nghiệm khác không." }
        ]},
        { title: "Vì sao?", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Giải thích (từ 3.3, 3.4)</span>Gauss đưa $(A\mid b)$ về $(A'\mid b')$ tương đương, $A'$ có $r$ dòng khác 0. Dòng $r+1$ của $(A'\mid b')$ là $(0\cdots0\mid b'_{r+1})$ (có thể đổi dòng để $b'_{r+1}$ là số khác 0 đầu tiên dưới dòng $r$).<br>$b'_{r+1}\neq0$ ⟺ $\operatorname{rank}(A\mid b)=r+1$ ⟺ có phương trình $0=b'_{r+1}$ ⇒ vô nghiệm. Ngược lại có $r$ ẩn chính, $n-r$ ẩn tự do chọn tùy ý, thế ngược ⇒ có nghiệm; duy nhất ⇔ $n-r=0$. $\square$</div>`,
            say: "Vì sao? Khử Gauss đưa ma trận mở rộng về dạng bậc thang tương đương, trong đó phần A phẩy có r dòng khác không. Các dòng phía dưới có phần A toàn không, chỉ còn vế phải. Nếu có vế phải khác không ở đó, ma trận mở rộng có thêm một dòng khác không, hạng bằng r cộng một, và có phương trình không bằng một số khác không, vô nghiệm. Ngược lại, hai hạng bằng nhau, có r ẩn chính và n trừ r ẩn tự do chọn tùy ý, thế ngược luôn ra nghiệm. Nghiệm duy nhất khi không có ẩn tự do nào, tức n trừ r bằng không." }
        ]},
        { title: "Tóm tắt mục 3.6", kind: "summary", steps: [
          { html: R`<table class="grid-t"><tr><th>Điều kiện</th><th>Kết luận</th></tr><tr><td>$\operatorname{rank}A \lt \operatorname{rank}(A\mid b)$</td><td>vô nghiệm</td></tr><tr><td>$\operatorname{rank}A=\operatorname{rank}(A\mid b)=n$</td><td>duy nhất</td></tr><tr><td>$\operatorname{rank}A=\operatorname{rank}(A\mid b) \lt n$</td><td>vô số, bậc tự do $n-r$</td></tr></table><div class="callout">Có tham số: khử Gauss giữ biểu thức ở trụ cuối; xét riêng các giá trị làm trụ bằng 0.</div>`,
            say: "Tóm tắt bằng bảng trên màn hình: hạng A nhỏ hơn hạng ma trận mở rộng thì vô nghiệm; bằng nhau và bằng số ẩn thì duy nhất; bằng nhau và nhỏ hơn số ẩn thì vô số nghiệm với bậc tự do n trừ r. Với hệ có tham số, khử Gauss sao cho biểu thức tham số dồn về trụ cuối, rồi xét riêng các giá trị làm trụ bằng không, không được chia cho chúng." }
        ]},
        { title: "Luyện tập mục 3.6", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (dạng 11 — Bổ sung x3)</span>Biện luận theo $m$: $\begin{cases}x+y-z=1\\2x+3y+mz=3\\x+my+3z=2\end{cases}$</div>`,
            say: "Bài luyện tập dạng mười một: biện luận hệ x cộng y trừ z bằng một, hai x cộng ba y cộng m z bằng ba, x cộng m y cộng ba z bằng hai theo tham số m. Gợi ý: khử cột một, rồi khử cột hai bằng dòng hai có trụ bằng một.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D_2-2D_1$: $(0,1,m+2\mid1)$; $D_3-D_1$: $(0,m-1,4\mid1)$.</span></div><div class="step"><b class="n">B2</b><span>$D_3-(m-1)D_2$: $(0,0,4-(m-1)(m+2)\mid2-m)=(0,0,-(m+3)(m-2)\mid-(m-2))$.</span></div><div class="step"><b class="n">B3</b><span>$m\neq2,-3$: rank $3=n$ ⇒ duy nhất: $z=\frac1{m+3}$, $y=1-(m+2)z=\frac1{m+3}$, $x=1-y+z=1$.</span></div><div class="step"><b class="n">B4</b><span>$m=-3$: dòng $(0,0,0\mid5)$ ⇒ vô nghiệm. $\ m=2$: dòng 0 ⇒ rank 2 < 3 ⇒ vô số: $z=t$, $y=1-4t$, $x=5t$.</span></div>`,
            say: "Lời giải. Bước một: trừ hai lần dòng một khỏi dòng hai được không, một, m cộng hai, vế phải một. Trừ dòng một khỏi dòng ba được không, m trừ một, bốn, vế phải một. Bước hai: trụ ở dòng hai bằng một, nên trừ m trừ một lần dòng hai khỏi dòng ba. Hệ số mới của z là bốn trừ m trừ một nhân m cộng hai, phân tích được trừ m cộng ba nhân m trừ hai. Vế phải là một trừ m trừ một, bằng hai trừ m. Bước ba: nếu m khác hai và khác trừ ba, hạng bằng ba bằng số ẩn, nghiệm duy nhất: z bằng một chia m cộng ba, y cũng bằng một chia m cộng ba, x bằng một. Bước bốn: nếu m bằng trừ ba, dòng ba thành không bằng năm, vô nghiệm. Nếu m bằng hai, dòng ba toàn không, hạng hai nhỏ hơn ba, vô số nghiệm: z bằng t, y bằng một trừ bốn t, x bằng năm t." },
          { html: R`<div class="box q"><span class="lbl">Bài 28 — Giáo trình (một phần)</span>Hệ 3 phương trình, 4 ẩn có thể có <b>duy nhất</b> nghiệm không? Hệ <b>thuần nhất</b> 3 phương trình, 4 ẩn có nghiệm khác 0 không?</div>`,
            say: "Bài luyện tập thứ hai, một phần của bài hai mươi tám. Hệ ba phương trình bốn ẩn có thể có nghiệm duy nhất không? Hệ thuần nhất ba phương trình bốn ẩn có nghiệm khác không không?", wait: 30 },
          { html: R`<div class="step"><b class="n">1</b><span>$r=\operatorname{rank}A\le3 \lt 4=n$ ⇒ nếu có nghiệm thì bậc tự do $4-r\ge1$ ⇒ <b>không bao giờ duy nhất</b>.</span></div><div class="step"><b class="n">2</b><span>Thuần nhất luôn có nghiệm, và bậc tự do $\ge1$ ⇒ <b>luôn có nghiệm khác 0</b>.</span></div>`,
            say: "Lời giải. Hạng của A không vượt quá số dòng là ba, nhỏ hơn số ẩn là bốn. Nếu hệ có nghiệm thì bậc tự do bốn trừ r ít nhất bằng một, nên có vô số nghiệm, không bao giờ duy nhất. Với hệ thuần nhất, luôn có nghiệm, và bậc tự do ít nhất một, nên luôn có nghiệm khác không. Đây là kết quả sẽ dùng rất nhiều ở chương ba khi xét tính độc lập tuyến tính." }
        ]}
      ]},

      /* ================= 3.7 ================= */
      { sec: "3.7", title: "Phương pháp Gauss–Jordan", scenes: [
        { title: "Không cần thế ngược", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Nếu khử luôn cả <b>phía trên</b> trụ và chia mỗi dòng cho trụ: $\left(\begin{array}{rrr|r}1&0&0&2\\0&1&0&4\\0&0&1&6\end{array}\right)$ ⇒ đọc ngay $x=(2,4,6)$ — không cần thế ngược.</div>`,
            say: "Ví dụ mở đầu. Sau khi khử Gauss bài hai mươi bốn a, nếu ta tiếp tục khử luôn các phần tử phía trên mỗi trụ và chia mỗi dòng cho trụ, ma trận mở rộng trở thành ma trận đơn vị ghép cột hai, bốn, sáu. Ta đọc ngay nghiệm, không cần thế ngược. Đó là ý tưởng của phương pháp Gauss Jordan." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.4 và 3.5</span>$A^{-1}$ thỏa $AX=I$. Cột $j$ của $X$ là nghiệm của hệ $Ax=e_j$. Giải đồng thời $n$ hệ cùng ma trận $A$: khử trên $(A\mid e_1\ \cdots\ e_n)=(A\mid I_n)$.</div>`,
            say: "Gợi nhớ: ma trận ngược X thỏa A X bằng I. Nhìn theo cột, cột j của X là nghiệm của hệ A x bằng e j, cột đơn vị thứ j. Đó là n hệ có cùng ma trận hệ số A, nên giải đồng thời bằng cách khử trên A ghép ma trận đơn vị I n." }
        ]},
        { title: "3.7 Gauss–Jordan", kind: "concept", steps: [
          { html: R`<div class="box"><span class="lbl">3.7 Phương pháp Gauss–Jordan</span>Mỗi vòng $k$: chọn trụ $a_{kj_k}$, <b>chia dòng $k$ cho trụ</b> (trụ thành 1), rồi khử <b>mọi</b> phần tử khác trong cột $j_k$ (cả trên lẫn dưới): $D_i-a_{ij_k}D_k$, $i\neq k$. Kết quả: dạng bậc thang <b>rút gọn</b>.</div><div class="box thm"><span class="lbl">Tìm ma trận ngược</span>$(A\mid I_n)\xrightarrow{\text{biến đổi dòng}}(I_n\mid A^{-1})$. Nếu nửa trái xuất hiện dòng 0 ($\operatorname{rank}A \lt n$) ⇒ $A$ <b>không khả nghịch</b>. $\ A$ khả nghịch ⟺ $\operatorname{rank}A=n$.</div>`,
            say: "Mục ba chấm bảy, phương pháp Gauss Jordan. Mỗi vòng k: chọn trụ, chia dòng k cho trụ để trụ bằng một, rồi khử mọi phần tử khác trong cột trụ, cả phía trên lẫn phía dưới, bằng cách trừ a i j k lần dòng k khỏi dòng i. Kết quả là dạng bậc thang rút gọn: mỗi trụ bằng một và là phần tử khác không duy nhất trong cột của nó. Ứng dụng quan trọng: tìm ma trận ngược. Viết A ghép I n, biến đổi dòng đến khi nửa trái thành I n, thì nửa phải chính là A trừ một. Nếu nửa trái xuất hiện dòng không, tức hạng A nhỏ hơn n, thì A không khả nghịch. Vậy A khả nghịch khi và chỉ khi hạng bằng n." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (trang 38)</span>Mô tả Gauss–Jordan in hệ số $\alpha_{ik}=a_{ik}^{-1}$; đúng phải là $\alpha_{ik}=a_{ik}$ (sau khi trụ đã chia thành 1, phép khử là $D_i-a_{ik}D_k$).</div>`,
            say: "Lưu ý về giáo trình trang ba mươi tám: phần mô tả Gauss Jordan in hệ số alpha i k bằng a i k mũ trừ một. Đúng ra phải là alpha i k bằng a i k, vì sau khi chia dòng cho trụ, trụ đã bằng một, và phép khử là trừ a i k lần dòng trụ." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ giáo trình (trang 39)</span>$A=\begin{pmatrix}0&1&-2\\2&-1&-1\\-1&1&0\end{pmatrix}$ ⟶ … ⟶ $A^{-1}=\begin{pmatrix}-1&2&3\\-1&2&4\\1&-1&-2\end{pmatrix}$.</div><div data-widget="gauss" data-m="0 1 -2 1 0 0;2 -1 -1 0 1 0;-1 1 0 0 0 1" data-sep="3" data-jordan="1"></div>`,
            say: "Ví dụ ở trang ba mươi chín của giáo trình. Ma trận A có phần tử góc bằng không, nên bước đầu tiên phải đổi dòng. Thực hiện Gauss Jordan trên A ghép I ba, cuối cùng được ma trận ngược trừ một, hai, ba; trừ một, hai, bốn; một, trừ một, trừ hai. Em có thể bấm từng bước trên công cụ để xem quá trình khử. Nhớ thử lại bằng cách nhân A với A trừ một." }
        ]},
        { title: "Tóm tắt mục 3.7", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.7</span>Gauss–Jordan: trụ = 1, khử cả trên lẫn dưới. $(A\mid I)\to(I\mid A^{-1})$; dòng 0 bên trái ⇒ không khả nghịch. Luôn <b>thử lại</b> $AA^{-1}=I$.</div>`,
            say: "Tóm tắt: Gauss Jordan làm cho mọi trụ bằng một và khử cả trên lẫn dưới. Để tìm ma trận ngược, biến đổi A ghép I thành I ghép A trừ một; nếu bên trái có dòng không thì A không khả nghịch. Và luôn thử lại bằng phép nhân." }
        ]},
        { title: "Luyện tập mục 3.7", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (dạng 12 — Bổ sung x1)</span>Tìm ma trận ngược của $A=\begin{pmatrix}1&2&3\\2&5&3\\1&0&8\end{pmatrix}$.</div>`,
            say: "Bài luyện tập dạng mười hai. Tìm ma trận ngược của A bằng một, hai, ba; hai, năm, ba; một, không, tám bằng phương pháp Gauss Jordan. Đây là bài tính toán dài, em hãy cẩn thận từng dòng.", wait: 120 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D_2-2D_1$: $(0,1,-3\mid-2,1,0)$; $D_3-D_1$: $(0,-2,5\mid-1,0,1)$.</span></div><div class="step"><b class="n">B2</b><span>$D_3+2D_2$: $(0,0,-1\mid-5,2,1)$; $-D_3$: $(0,0,1\mid5,-2,-1)$.</span></div><div class="step"><b class="n">B3</b><span>$D_2+3D_3$: $(0,1,0\mid13,-5,-3)$; $D_1-3D_3$: $(1,2,0\mid-14,6,3)$; $D_1-2D_2$: $(1,0,0\mid-40,16,9)$.</span></div><div class="ans-line">$A^{-1}=\begin{pmatrix}-40&16&9\\13&-5&-3\\5&-2&-1\end{pmatrix}$. Thử dòng 1 × cột 1: $-40+26+15=1$ ✔.</div>`,
            say: "Lời giải. Bước một: trừ hai lần dòng một khỏi dòng hai, được không, một, trừ ba, ghép trừ hai, một, không. Trừ dòng một khỏi dòng ba, được không, trừ hai, năm, ghép trừ một, không, một. Bước hai: cộng hai lần dòng hai vào dòng ba, được không, không, trừ một, ghép trừ năm, hai, một; đổi dấu dòng ba để trụ bằng một. Bước ba: khử ngược lên. Cộng ba lần dòng ba vào dòng hai được mười ba, trừ năm, trừ ba ở nửa phải. Trừ ba lần dòng ba khỏi dòng một, rồi trừ hai lần dòng hai khỏi dòng một, được trừ bốn mươi, mười sáu, chín. Thử lại: dòng một của A nhân cột một của A trừ một bằng trừ bốn mươi cộng hai mươi sáu cộng mười lăm bằng một. Đúng." },
          { html: R`<div class="box q"><span class="lbl">Bài 35 — Giáo trình (ma trận 1)</span>$\begin{pmatrix}1&1&-2\\1&-2&1\\-2&1&1\end{pmatrix}$ có khả nghịch không?</div>`,
            say: "Bài luyện tập cuối, ma trận đầu tiên của bài ba mươi lăm. Ma trận một, một, trừ hai; một, trừ hai, một; trừ hai, một, một có khả nghịch không? Gợi ý: cộng ba dòng lại.", wait: 30 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D_3+D_1+D_2$: $(1+1-2,\ 1-2+1,\ -2+1+1)=(0,0,0)$ ⇒ nửa trái có dòng 0.</span></div><div class="step"><b class="n">B2</b><span>$\operatorname{rank}A=2 \lt 3$ ⇒ <b>không khả nghịch</b> (mục 3.7). Giáo trình yêu cầu tìm ma trận ngược nhưng ma trận này không có.</span></div>`,
            say: "Lời giải. Cộng dòng một và dòng hai vào dòng ba: một cộng một trừ hai bằng không, một trừ hai cộng một bằng không, trừ hai cộng một cộng một bằng không. Dòng ba thành dòng không, nên hạng bằng hai nhỏ hơn ba, ma trận không khả nghịch. Giáo trình yêu cầu tìm ma trận ngược nhưng ma trận này không có; em ghi kết luận không khả nghịch là đúng. Hai ma trận còn lại của bài ba mươi lăm thì khả nghịch, lời giải có trong mục bài tập tự luận." }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn bài 3 và chương II", scenes: [
        { title: "Ôn tập", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Bài 3 — Phương pháp khử Gauss</span><ol><li>Hệ ⟺ $Ax=b$; làm việc trên $(A\mid b)$, <b>chỉ biến đổi dòng</b>.</li><li>Gauss ⟶ bậc thang ⟶ thế ngược.</li><li>$\operatorname{rank}A \lt \operatorname{rank}(A\mid b)$: vô nghiệm; $=n$: duy nhất; $ \lt n$: vô số, bậc tự do $n-r$.</li><li>Gauss–Jordan: $(A\mid I)\to(I\mid A^{-1})$; $A$ khả nghịch ⟺ $\operatorname{rank}A=n$.</li></ol></div>`,
            say: "Tổng ôn bài ba. Một: hệ tương đương A x bằng b, làm việc trên ma trận mở rộng và chỉ biến đổi dòng. Hai: khử Gauss về bậc thang rồi thế ngược. Ba: so sánh hạng để biện luận, vô nghiệm khi hạng A nhỏ hơn hạng ma trận mở rộng, duy nhất khi hai hạng bằng số ẩn, vô số nghiệm khi hai hạng bằng nhau và nhỏ hơn số ẩn. Bốn: Gauss Jordan biến A ghép I thành I ghép A trừ một; A khả nghịch khi và chỉ khi hạng bằng n." },
          { html: R`<div class="box warn"><span class="lbl">4 bẫy</span><ol><li>Biến đổi cột trên $(A\mid b)$.</li><li>Chia cho biểu thức chứa tham số mà không xét bằng 0.</li><li>Nhầm ẩn tự do: phải là cột <b>không có trụ</b>.</li><li>Kết luận “vô số nghiệm” khi chưa kiểm tra dòng $0=d\neq0$.</li></ol></div>`,
            say: "Bốn bẫy cần tránh: biến đổi cột trên ma trận mở rộng; chia cho biểu thức chứa tham số mà không xét trường hợp nó bằng không; chọn nhầm ẩn tự do, nhớ rằng ẩn tự do là cột không có trụ; và kết luận vô số nghiệm khi chưa kiểm tra có dòng vô nghiệm hay không." },
          { html: R`<div class="box sum"><span class="lbl">Toàn chương II</span>Ma trận (1) → phép toán, ngược, chuyển vị, biến đổi sơ cấp, hạng (2) → giải và biện luận hệ, tìm ma trận ngược (3). Chương III dùng hạng để nghiên cứu <b>độc lập tuyến tính, cơ sở, số chiều</b>.</div>`,
            say: "Nhìn lại toàn chương hai: mục một định nghĩa ma trận; mục hai xây dựng các phép toán, ma trận ngược, chuyển vị, biến đổi sơ cấp và hạng; mục ba dùng tất cả để giải, biện luận hệ phương trình và tìm ma trận ngược. Ở chương ba, hạng của ma trận sẽ là công cụ chính để nghiên cứu độc lập tuyến tính, cơ sở và số chiều của không gian vectơ." },
          { html: R`<div style="text-align:center"><div style="font-size:54px">🏆</div><h3>Hoàn thành Chương II!</h3><p>Hãy làm bài tập 4 dạng, chơi thử thách 60 giây và dùng phòng thí nghiệm (Gauss từng bước, giải hệ, ma trận ngược) để tự kiểm tra.</p></div>`,
            say: "Chúc mừng em đã hoàn thành chương hai! Bây giờ hãy luyện bài tập ở bốn dạng trắc nghiệm, đúng sai, trả lời ngắn và tự luận, chơi thử thách sáu mươi giây, và dùng phòng thí nghiệm với các công cụ khử Gauss từng bước, giải hệ và tìm ma trận ngược để tự kiểm tra kết quả. Hẹn gặp lại em ở chương ba!" }
        ]}
      ]}
    ]
  });
})();
