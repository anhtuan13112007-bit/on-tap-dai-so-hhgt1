/* Video giải bài — Chương 0, d13: Dạng 13 — Phân tích phân thức đơn giản (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d13"] = {
    id: "g-d13", title: "Dạng 13 — Phân tích phân thức đơn giản: bốn bước và ba kỹ thuật tìm hệ số", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và nhìn cả dạng", scenes: [
        { title: "Ví dụ mẫu của dạng 13", kind: "hook", steps: [
          { html: R`<h3>Dạng 13 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Phân tích thành phân thức đơn giản:</div>$$\dfrac{2}{(X-1)(X-2)(X-3)}$$`,
            say: "Chào em. Đây là video về dạng mười ba: phân tích một phân thức thành các phân thức đơn giản. Ví dụ mẫu là phân thức có tử bằng hai, mẫu là tích ba nhân tử X trừ một, X trừ hai, X trừ ba. Ta cần viết nó thành tổng các phân thức gọn hơn." },
          { html: R`<div class="chips"><span class="chip c1">tử bậc $0$</span><span class="chip c2">mẫu bậc $3$</span><span class="chip c3">ba nghiệm đơn $1,2,3$</span></div><div class="callout">Video này dạy <b>cả dạng</b>: quy trình 4 bước, 3 kỹ thuật tìm hệ số, khi nào dùng kỹ thuật nào. Ví dụ trên cũng là câu 2 của Bài 19.</div>`,
            say: "Thầy gạch chân ba điều: tử bậc không, mẫu bậc ba, và mẫu có ba nghiệm đơn một, hai, ba. Ví dụ này trùng câu hai của bài mười chín, nên hôm nay thầy không chỉ giải nó mà dạy cả dạng: quy trình bốn bước và ba kỹ thuật tìm hệ số." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Khi nào gặp dạng này", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 13</span>Viết $\dfrac PQ$ thành tổng các phân thức đơn giản. Đây là bước chuẩn bị để <b>tính tích phân</b> ở môn Giải tích.</div><div class="callout">Từ khóa: “phân tích thành phân thức đơn giản”, trên $\mathbb C$, trên $\mathbb R$.</div>`,
            say: "Nhận diện rất dễ: đề ghi phân tích thành phân thức đơn giản, thường kèm chữ trên C hoặc trên R. Sang môn Giải tích em sẽ gặp lại nó khi tính tích phân của một phân thức, vì từng phân thức đơn giản thì lấy nguyên hàm được ngay." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: che nhân tử — Ch. 0 §3.9</span></div><div class="chips"><span class="chip c2">Cách 2: $A=\dfrac{P(a)}{Q'(a)}$ — Ch. 0 §3.9 (Bài 18)</span></div><div class="chips"><span class="chip c3">Cách 3: hệ số bất định — Ch. 0 §3.9, Ch. II §3.5</span></div>`,
            say: "Với ví dụ này có ba cách. Cách một là che nhân tử. Cách hai là công thức P của a chia Q phẩy a, chính là bài mười tám. Cách ba là hệ số bất định, quy về hệ phương trình tuyến tính của chương hai. Trước khi giải, ta học quy trình chung." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Dạng tổng quát, bốn bước, ba kỹ thuật", scenes: [
        { title: "Định lý phân tích", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.9 — trên $\mathbb C$</span>Mỗi nghiệm $c$ bội $m$ của $Q$ cho một chùm:</div>$$\dfrac{a_1}{X-c}+\dfrac{a_2}{(X-c)^2}+\cdots+\dfrac{a_m}{(X-c)^m}$$<div class="callout">Phải viết <b>đủ mọi lũy thừa</b> từ $1$ đến $m$.</div>`,
            say: "Lý thuyết, chương không mục ba chấm chín. Trên C, mỗi nghiệm c bội m của mẫu cho một chùm m phân thức: a một chia X trừ c, a hai chia bình phương của X trừ c, và cứ thế đến lũy thừa m. Các tử là hằng số. Thiếu một lũy thừa nào là hỏng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.7, §3.9 — trên $\mathbb R$</span>Tam thức vô nghiệm thực $X^2+pX+q$ bội $n$ cho chùm có tử <b>bậc nhất</b>:</div>$$\dfrac{b_1X+c_1}{X^2+pX+q}+\cdots+\dfrac{b_nX+c_n}{(X^2+pX+q)^n}$$`,
            say: "Trên R còn gặp tam thức bậc hai không có nghiệm thực. Mỗi tam thức như vậy, bội n, cho một chùm n phân thức, nhưng tử bây giờ là bậc nhất dạng b X cộng c, chứ không phải hằng số. Đây là chỗ học sinh hay viết thiếu chữ b." },
          { html: R`<div class="box sum"><span class="lbl">Quy trình 4 bước</span>① $\deg P\ge\deg Q$ ⇒ chia Euclid lấy phần nguyên.<br>② Phân tích $Q$ thành nhân tử.<br>③ Viết dạng tổng quát.<br>④ Tìm hệ số.</div>`,
            say: "Quy trình bốn bước. Một, so bậc: nếu bậc tử lớn hơn hoặc bằng bậc mẫu thì chia Euclid lấy phần nguyên trước. Hai, phân tích mẫu thành nhân tử. Ba, viết dạng tổng quát với các hệ số chưa biết. Bốn, tìm các hệ số đó." },
          { html: R`<table class="mini"><tr><th>Loại nhân tử</th><th>Kỹ thuật</th></tr><tr><td>nghiệm đơn</td><td>che nhân tử</td></tr><tr><td>nghiệm bội</td><td>đổi biến $Y=X-c$<br>hoặc Horner liên tiếp</td></tr><tr><td>tam thức</td><td>thêm bớt ở tử,<br>rồi hệ số bất định</td></tr></table>`,
            say: "Ở bước bốn có ba kỹ thuật. Nghiệm đơn thì che nhân tử. Nghiệm bội cao thì đổi biến Y bằng X trừ c, hoặc chia Horner liên tiếp. Còn tam thức thì biến đổi tử cho xuất hiện tam thức, không được thì mới dùng hệ số bất định. Nhớ bảng này là làm được cả dạng." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Che nhân tử", title: "Nhanh nhất cho nghiệm đơn (≈ 45 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết dạng $\dfrac A{X-1}+\dfrac B{X-2}+\dfrac C{X-3}$, rồi tìm $A,B,C$ bằng cách che nhân tử.</div>`,
            say: "Cách một: che nhân tử. Em hãy dừng video và thử làm theo cách này trước. Viết dạng tổng quát ba phân thức với tử A, B, C. Sau đó muốn tìm hệ số nào thì che nhân tử tương ứng ở mẫu rồi thay nghiệm của nó vào phần còn lại.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Bậc tử $0\lt3$ ⇒ không có phần nguyên. Ba nghiệm đơn:</span></div>$$\dfrac{A}{X-1}+\dfrac{B}{X-2}+\dfrac{C}{X-3}$$`,
            say: "Bước một đến ba. Bậc tử là không, nhỏ hơn ba, nên không có phần nguyên. Mẫu đã phân tích sẵn, ba nghiệm đơn một, hai, ba. Vậy dạng tổng quát gồm đúng ba phân thức với tử là hằng số A, B, C." },
          { html: R`<div class="box def"><span class="lbl">Vì sao che được?</span>Nhân hai vế với $X-1$ rồi thay $X=1$: các số hạng $B,C$ chứa thừa số $X-1$ nên bằng $0$.</div>$$A=\dfrac{2}{(1-2)(1-3)}=1$$`,
            say: "Tìm A. Nhân cả hai vế với X trừ một rồi cho X bằng một. Vế phải chỉ còn A, vì hai số hạng kia còn thừa số X trừ một nên bằng không. Vế trái là che nhân tử X trừ một, thay một: hai chia tích trừ một nhân trừ hai, bằng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Che $X-2$, thay $X=2$:</span></div>$$B=\dfrac{2}{(2-1)(2-3)}=-2$$<div class="step"><b class="n">3</b><span>Che $X-3$, thay $X=3$:</span></div>$$C=\dfrac{2}{(3-1)(3-2)}=1$$`,
            say: "Tìm B: che nhân tử X trừ hai, thay hai vào phần còn lại: hai chia một nhân trừ một, bằng trừ hai. Tìm C: che X trừ ba, thay ba: hai chia hai nhân một, bằng một. Vậy A bằng một, B bằng trừ hai, C bằng một." },
          { html: R`$$\dfrac1{X-1}-\dfrac{2}{X-2}+\dfrac1{X-3}$$<div class="box ex"><span class="lbl">Thử $X=0$</span>Vế trái: $\dfrac{2}{-6}=-\dfrac13$.<br>Vế phải: $-1+1-\dfrac13=-\dfrac13$ ✔</div>`,
            say: "Kết quả: một chia X trừ một, trừ hai chia X trừ hai, cộng một chia X trừ ba. Thử nhanh bằng X bằng không: vế trái là hai chia trừ sáu, tức trừ một phần ba. Vế phải là trừ một, cộng một, trừ một phần ba, cũng bằng trừ một phần ba. Đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — P(a) chia Q′(a)", title: "Dùng đạo hàm của mẫu (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Khai triển $Q$, tính $Q'$, rồi dùng $A=\dfrac{P(a)}{Q'(a)}$ tại $a=1,2,3$.</div>`,
            say: "Cách hai: công thức P của a chia Q phẩy a. Em hãy dừng video và thử làm theo cách này trước. Khai triển mẫu thành đa thức bậc ba, tính đạo hàm, rồi thay lần lượt một, hai, ba vào. Tử P luôn bằng hai.", wait: 75 },
          { html: R`$$Q=X^3-6X^2+11X-6$$$$Q'=3X^2-12X+11$$$$Q'(1)=2,\ Q'(2)=-1,\ Q'(3)=2$$`,
            say: "Khai triển được Q bằng X mũ ba trừ sáu X bình cộng mười một X trừ sáu. Đạo hàm là ba X bình trừ mười hai X cộng mười một. Thay một: ba trừ mười hai cộng mười một bằng hai. Thay hai: mười hai trừ hai mươi tư cộng mười một bằng trừ một. Thay ba được hai." },
          { html: R`$$A=\dfrac22=1,\quad B=\dfrac{2}{-1}=-2$$$$C=\dfrac22=1$$<div class="callout">Trùng Cách 1. Hữu ích khi mẫu cho ở dạng <b>khai triển</b> hoặc có nghiệm là căn của đơn vị như $X^n-1$.</div>`,
            say: "Suy ra A bằng hai chia hai bằng một, B bằng hai chia trừ một bằng trừ hai, C bằng một. Trùng với cách một. Cách này đặc biệt tiện khi mẫu viết ở dạng khai triển, ví dụ X mũ n trừ một, vì không phải tách từng nhân tử ra mà che." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hệ số bất định", title: "Luôn làm được, chậm nhất (≈ 4 phút)", scenes: [
        { title: "Quy đồng rồi đồng nhất hệ số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Quy đồng, viết tử của vế phải theo lũy thừa $X$, đồng nhất với $2$, giải hệ 3 ẩn.</div>`,
            say: "Cách ba: hệ số bất định. Em hãy dừng video và thử làm theo cách này trước. Quy đồng mẫu ở vế phải, gom tử theo lũy thừa của X, so sánh với số hai, rồi giải hệ ba ẩn bằng khử Gauss của chương hai.", wait: 90 },
          { html: R`$$\begin{aligned}2={}&A(X-2)(X-3)\\&+B(X-1)(X-3)\\&+C(X-1)(X-2)\end{aligned}$$`,
            say: "Quy đồng mẫu chung là Q. Hai vế cùng mẫu nên hai tử bằng nhau: hai bằng A nhân X trừ hai nhân X trừ ba, cộng B nhân X trừ một nhân X trừ ba, cộng C nhân X trừ một nhân X trừ hai. Đẳng thức này đúng với mọi X." },
          { html: R`$$\begin{cases}A+B+C=0\\5A+4B+3C=0\\6A+3B+2C=2\end{cases}$$<div class="callout">Hệ số của $X^2$, của $X$ (đổi dấu), và số tự do.</div>`,
            say: "Đồng nhất hệ số. Hệ số của X bình là A cộng B cộng C bằng không. Hệ số của X là trừ năm A, trừ bốn B, trừ ba C bằng không, đổi dấu cho gọn. Số tự do là sáu A cộng ba B cộng hai C bằng hai." },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2-5D_1$ và $D_3-6D_1$:</span></div>$$\begin{cases}-B-2C=0\\-3B-4C=2\end{cases}$$<div class="step"><b class="n">2</b><span>$B=-2C$ ⇒ $2C=2$ ⇒ $C=1$, $B=-2$, $A=1$.</span></div>`,
            say: "Khử Gauss. Dòng hai trừ năm lần dòng một được trừ B trừ hai C bằng không. Dòng ba trừ sáu lần dòng một được trừ ba B trừ bốn C bằng hai. Từ phương trình đầu B bằng trừ hai C. Thế vào: hai C bằng hai, nên C bằng một, B bằng trừ hai, A bằng một." }
        ]}
      ]},

      /* ================= VÍ DỤ PHỤ ================= */
      { sec: "Ví dụ phụ — Nghiệm bội và tam thức", title: "Cả ba kỹ thuật trong một bài giáo trình", scenes: [
        { title: "Ví dụ của giáo trình", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ giáo trình — em thử trước</span>Phân tích trên $\mathbb R$:</div>$$\dfrac{1}{X^5-X^2}$$<div class="callout">Gợi ý: đặt $X^2$ làm nhân tử chung ở mẫu.</div>`,
            say: "Giờ ta tập cả ba kỹ thuật trên một ví dụ trong giáo trình: một chia X mũ năm trừ X bình. Em hãy dừng video và thử làm theo quy trình bốn bước trước. Gợi ý: đặt X bình làm nhân tử chung ở mẫu rồi phân tích tiếp.", wait: 90 },
          { html: R`$$X^5-X^2=X^2(X^3-1)$$$$=X^2(X-1)(X^2+X+1)$$<div class="callout">$0$ bội $2$; $1$ đơn; $X^2+X+1$ có $\Delta=-3\lt0$.</div>`,
            say: "Phân tích mẫu: X bình nhân X mũ ba trừ một, và X mũ ba trừ một bằng X trừ một nhân X bình cộng X cộng một. Vậy có nghiệm không bội hai, nghiệm một đơn, và một tam thức có biệt thức trừ ba, nên không có nghiệm thực." },
          { html: R`$$\dfrac{A}{X}+\dfrac{B}{X^2}+\dfrac{C}{X-1}+\dfrac{DX+E}{X^2+X+1}$$<div class="callout">Nghiệm bội $2$: <b>hai</b> số hạng. Tam thức: tử <b>bậc nhất</b>.</div>`,
            say: "Dạng tổng quát gồm A chia X, B chia X bình, C chia X trừ một, và D X cộng E chia tam thức. Nghiệm không bội hai nên phải có cả A và B. Trên tam thức, tử phải là bậc nhất D X cộng E. Tổng cộng năm ẩn." },
          { html: R`<div class="step"><b class="n">1</b><span>Che $X-1$, thay $1$: $C=\dfrac{1}{1\cdot 3}=\dfrac13$</span></div><div class="step"><b class="n">2</b><span>Che $X^2$, thay $0$: $B=\dfrac{1}{(-1)\cdot1}=-1$</span></div><div class="callout">Che nhân tử tìm được hệ số ở <b>lũy thừa cao nhất</b>.</div>`,
            say: "Kỹ thuật một, che nhân tử. Che X trừ một, thay một: một chia một nhân ba, vậy C bằng một phần ba. Che cả X bình, thay không: một chia trừ một nhân một, vậy B bằng trừ một. Lưu ý, che chỉ cho hệ số ở lũy thừa cao nhất, nên chưa tìm được A." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân với $X$, cho $X\to\infty$:</span></div>$$A+C+D=0$$$$D=-A-\dfrac13$$`,
            say: "Ba ẩn còn lại là A, D, E. Một mẹo rất rẻ: nhân hai vế với X rồi cho X tiến ra vô cùng. Vế trái tiến về không, vế phải tiến về A cộng C cộng D. Vậy A cộng C cộng D bằng không, tức D bằng trừ A trừ một phần ba." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay $X=-1$:</span></div>$$-\dfrac12=-A-1-\dfrac16-D+E$$<div class="callout">Thế $D=-A-\dfrac13$ ⇒ $E=\dfrac13$.</div>`,
            say: "Thay X bằng trừ một. Vế trái là một chia trừ hai. Vế phải là trừ A, trừ một, trừ một phần sáu, trừ D, cộng E. Thế D bằng trừ A trừ một phần ba thì A triệt tiêu, còn E trừ năm phần sáu bằng trừ một phần hai, nên E bằng một phần ba." },
          { html: R`<div class="step"><b class="n">5</b><span>Thay $X=2$, vế trái $\dfrac1{28}$:</span></div>$$\dfrac{3A}{14}+\dfrac1{28}=\dfrac1{28}$$$$\Rightarrow A=0,\ D=-\dfrac13$$`,
            say: "Thay thêm X bằng hai, vế trái là một phần hai mươi tám. Vế phải gồm A chia hai, trừ một phần tư, cộng một phần ba, cộng hai D cộng E chia bảy. Rút gọn được ba A phần mười bốn cộng một phần hai mươi tám. Vậy A bằng không, D bằng trừ một phần ba." },
          { html: R`$$\begin{aligned}\dfrac{1}{X^5-X^2}={}&-\dfrac1{X^2}+\dfrac1{3(X-1)}\\&-\dfrac{X-1}{3(X^2+X+1)}\end{aligned}$$<div class="callout">Đúng như giáo trình: số hạng $\dfrac{A}{X}$ có hệ số $0$.</div>`,
            say: "Kết quả: trừ một chia X bình, cộng một chia ba lần X trừ một, trừ X trừ một chia ba lần tam thức. Số hạng A chia X có hệ số bằng không, đúng như giáo trình. Lưu ý vẫn phải viết nó trong dạng tổng quát, rồi tính mới biết nó bằng không." }
        ]},
        { title: "Nghiệm bội cao và tách nhanh trên tam thức", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em thử — nghiệm bội $3$</span></div>$$\dfrac{X^2+1}{(X-1)^3}$$<div class="callout">Đặt $Y=X-1$.</div>`,
            say: "Kỹ thuật cho nghiệm bội cao. Em hãy dừng video và thử phân tích phân thức có tử X bình cộng một, mẫu lập phương của X trừ một. Gợi ý: đặt Y bằng X trừ một, rồi viết tử theo Y.", wait: 60 },
          { html: R`$$X^2+1=(Y+1)^2+1$$$$=Y^2+2Y+2$$$$\begin{aligned}\dfrac{X^2+1}{(X-1)^3}={}&\dfrac1{X-1}+\dfrac{2}{(X-1)^2}\\&+\dfrac{2}{(X-1)^3}\end{aligned}$$`,
            say: "Đặt Y bằng X trừ một thì X bằng Y cộng một, tử thành Y bình cộng hai Y cộng hai. Chia cho Y mũ ba được một chia Y, cộng hai chia Y bình, cộng hai chia Y mũ ba. Trả Y về X trừ một là xong, không phải giải hệ nào cả." },
          { html: R`<div class="box def"><span class="lbl">Horner liên tiếp với $c=1$</span>Hệ số $1,0,1$.<br>Lần 1: $1,1$, dư $2$.<br>Lần 2: $1$, dư $2$.<br>Lần 3: dư $1$.</div><div class="callout">Số dư lần lượt là hệ số của $\dfrac1{(X-1)^3},\dfrac1{(X-1)^2},\dfrac1{X-1}$.</div>`,
            say: "Cách tương đương là Horner liên tiếp ở mục ba chấm năm. Với hệ số một, không, một, chia cho X trừ một được dư hai; chia thương tiếp được dư hai; chia tiếp được dư một. Các số dư chính là hệ số của lũy thừa ba, hai, một. Câu năm bài mười chín dùng đúng cách này." },
          { html: R`<div class="box q"><span class="lbl">Em thử — tam thức, thêm bớt</span></div>$$\dfrac1{X(X^2+1)}$$`,
            say: "Kỹ thuật cho tam thức. Em hãy dừng video và thử phân tích một chia X nhân X bình cộng một, mà không đặt hệ số chưa biết. Gợi ý: viết số một ở tử thành hiệu có chứa X bình cộng một.", wait: 60 },
          { html: R`$$1=(X^2+1)-X^2$$$$\dfrac1{X(X^2+1)}=\dfrac1X-\dfrac{X}{X^2+1}$$<div class="callout">Trên $\mathbb C$: $\dfrac{X}{X^2+1}=\dfrac12\left(\dfrac1{X-i}+\dfrac1{X+i}\right)$.</div>`,
            say: "Viết một bằng X bình cộng một trừ X bình, rồi tách thành hai phân thức và rút gọn: được một chia X, trừ X chia X bình cộng một. Đề hỏi trên C thì tách tiếp phần tam thức thành một nửa của tổng hai phân thức với mẫu X trừ i và X cộng i." },
          { html: R`<div class="box warn"><span class="lbl">Bước ① — đừng quên</span>Bậc tử $\ge$ bậc mẫu ⇒ chia trước:</div>$$\dfrac{X^3}{X^2-1}=X+\dfrac{X}{X^2-1}$$$$=X+\dfrac1{2(X-1)}+\dfrac1{2(X+1)}$$`,
            say: "Cuối cùng là bước một. Với X mũ ba chia X bình trừ một, tử bậc ba lớn hơn mẫu bậc hai, nên chia Euclid trước: thương là X, dư là X. Sau đó che nhân tử cho phần dư, được một nửa chia X trừ một cộng một nửa chia X cộng một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Che nhân tử</td><td>45 giây</td><td>nghiệm đơn</td></tr><tr><td>2. $P(a)/Q'(a)$</td><td>1,5 phút</td><td>mẫu khai triển</td></tr><tr><td>3. Hệ số bất định</td><td>4 phút</td><td>phương án cuối</td></tr></table>`,
            say: "Chọn cách nào? Che nhân tử mất khoảng bốn mươi lăm giây, là lựa chọn đầu tiên khi nghiệm đơn. Công thức đạo hàm khoảng một phút rưỡi, hợp khi mẫu cho dạng khai triển. Hệ số bất định khoảng bốn phút, luôn được nhưng chậm nhất, để cuối cùng." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Nghiệm đơn ⇒ <b>che nhân tử</b>.<br>Nghiệm bội cao ⇒ $Y=X-c$ hoặc <b>Horner liên tiếp</b>.<br>Tam thức ⇒ <b>thêm bớt ở tử</b>, sau đó mới hệ số bất định.</div>`,
            say: "Kết luận: với ví dụ này chọn cách một. Quy tắc chung của dạng: nghiệm đơn thì che, nghiệm bội cao thì đổi biến hoặc Horner liên tiếp, tam thức thì biến đổi tử trước, rồi mới đến hệ số bất định. Đó cũng là thứ tự từ nhanh đến chậm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 5–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 5 giây</span>Bậc tử $\le$ bậc mẫu $-2$ ⇒ <b>tổng hệ số bậc nhất</b> bằng $0$:<br>$1-2+1=0$ ✔</div><div class="callout">Lý do: nhân hai vế với $X$ rồi cho $X\to\infty$.</div>`,
            say: "Mẹo thử năm giây. Khi bậc tử nhỏ hơn bậc mẫu ít nhất hai đơn vị, tổng các hệ số của những phân thức bậc nhất phải bằng không. Ở ví dụ: một trừ hai cộng một bằng không. Lý do: nhân với X rồi cho X ra vô cùng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên chia phần nguyên khi bậc tử $\ge$ bậc mẫu.<br>• Nghiệm bội: thiếu lũy thừa thấp.<br>• Tam thức: tử chỉ là hằng số.<br>• Che nhân tử cho hệ số ở lũy thừa thấp của nghiệm bội.</div>`,
            say: "Bốn bẫy. Một, quên chia phần nguyên. Hai, nghiệm bội mà chỉ viết lũy thừa cao nhất. Ba, trên tam thức lại đặt tử là hằng số. Bốn, dùng che nhân tử để tìm hệ số ở lũy thừa thấp của nghiệm bội, chẳng hạn tìm A trong ví dụ phụ, điều đó không làm được." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① So bậc → ② phân tích mẫu → ③ dạng tổng quát → ④ tìm hệ số.<br>Nghiệm đơn: che. Nghiệm bội: $Y=X-c$. Tam thức: tử $bX+c$.<br>Thử bằng một điểm hoặc cho $X\to\infty$.</div>`,
            say: "Tổng kết. Làm đúng bốn bước: so bậc, phân tích mẫu, viết dạng tổng quát, tìm hệ số. Nghiệm đơn thì che, nghiệm bội thì đổi biến, tam thức thì tử bậc nhất. Và luôn thử lại bằng một điểm bất kỳ hoặc cho X ra vô cùng." },
          { html: R`<div class="box q"><span class="lbl">Đáp số ví dụ mẫu</span></div>$$\dfrac1{X-1}-\dfrac{2}{X-2}+\dfrac1{X-3}$$<div class="callout">Luyện tiếp: Bài 18 (công thức $P/Q'$) và Bài 19 (bảy phân thức).</div>`,
            say: "Đáp số ví dụ mẫu: một chia X trừ một, trừ hai chia X trừ hai, cộng một chia X trừ ba. Em luyện tiếp bài mười tám để hiểu công thức đạo hàm, rồi bài mười chín với bảy phân thức đủ mọi kiểu. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
