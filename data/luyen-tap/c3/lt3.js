/* Video giải bài — Chương 3, lt3: Bài tập trong lý thuyết — tr. 45 (K[X] và F[a,b] vô hạn chiều) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/lt3"] = {
    id: "g-lt3", title: "Bài tập lý thuyết tr. 45 — không gian đa thức và không gian hàm là vô hạn chiều", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập lý thuyết tr. 45</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh các không gian $K[X]$ và $F[a,b]$ là <b>vô hạn chiều</b>.</div><div class="callout">$K[X]$: mọi đa thức một biến, hệ số trong $K$. $F[a,b]$: <b>mọi hàm</b> $[a,b]\to K$.</div>`,
            say: "Chào em. Đây là video của bài tập trong phần lý thuyết, trang bốn mươi lăm, chương ba. Đề yêu cầu chứng minh hai không gian là vô hạn chiều. Không gian thứ nhất là K của X, tập mọi đa thức một biến với hệ số trong trường K. Không gian thứ hai là F của đoạn a, b, tập mọi hàm số xác định trên đoạn a, b, với giá trị trong K. Mỗi không gian cần một lập luận, nhưng cùng một ý tưởng." },
          { html: R`<div class="chips"><span class="chip c1">① $K[X]$ vô hạn chiều</span><span class="chip c2">② $F[a,b]$ vô hạn chiều</span></div><div class="callout">“Vô hạn chiều” = <b>không</b> có hệ sinh hữu hạn (Ch. III §2.1).</div>`,
            say: "Thầy gạch chân. Hai việc: chứng minh K của X vô hạn chiều, và chứng minh F của a, b vô hạn chiều. Điều quan trọng nhất là hiểu đúng định nghĩa: một không gian vô hạn chiều nghĩa là nó không có hệ sinh hữu hạn nào, theo mục hai chấm một. Không có nghĩa là nó có vô số phần tử, vì mặt phẳng R hai cũng có vô số vector mà chỉ hai chiều." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 và bốn cách", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: số chiều</span><span class="chip c2">Vô hạn chiều ⇒ phản chứng</span></div><div class="box warn"><span class="lbl">Dấu hiệu nhìn nhanh</span>Đề hỏi “vô hạn chiều” ⇒ giả sử hữu hạn chiều rồi tìm <b>mâu thuẫn</b>: hoặc “hệ sinh hữu hạn không sinh được một vector”, hoặc “họ ĐLTT quá dài”.</div>`,
            say: "Nhận diện. Bài này thuộc dạng tám, số chiều, nhưng theo hướng phản chứng. Dấu hiệu nhìn nhanh: đề hỏi vô hạn chiều. Khi đó em giả sử không gian hữu hạn chiều, rồi tìm mâu thuẫn theo một trong hai hướng. Hướng một: một hệ sinh hữu hạn thì không sinh ra được một vector nào đó. Hướng hai: tìm một họ độc lập tuyến tính dài quá số chiều cho phép." },
          { html: R`<table class="mini"><tr><td><b>Không gian</b></td><td><b>Cách</b></td></tr><tr><td>$K[X]$</td><td>1. hệ sinh hữu hạn, bậc lớn nhất $d$</td></tr><tr><td>$K[X]$</td><td>2. họ ĐLTT $1,X,\dots,X^N$</td></tr><tr><td>$F[a,b]$</td><td>3. hàm đa thức $1,x,\dots,x^N$</td></tr><tr><td>$F[a,b]$</td><td>4. hàm “bật tại một điểm”</td></tr></table>`,
            say: "Có bốn cách, hai cho mỗi không gian. Với K của X: cách một, giả sử có hệ sinh hữu hạn, gọi d là bậc lớn nhất, chỉ ra một đa thức không sinh được. Cách hai, xét họ độc lập tuyến tính một, X, đến X mũ N. Với F của a, b: cách ba, dùng các hàm đa thức một, x, đến x mũ N. Cách bốn, dùng các hàm chỉ khác không tại một điểm. Hai cách đầu cũng dùng được cho cả hai không gian, khi biết lập luận." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Hữu hạn chiều, Mệnh đề 2.4, đa thức, không gian hàm", scenes: [
        { title: "Nhắc lại lý thuyết cho từng cách", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.1</span>$V$ <b>hữu hạn chiều</b> nếu có một hệ sinh <b>hữu hạn</b>; ngược lại $V$ <b>vô hạn chiều</b> (ví dụ $K[X]$, $F[a,b]$).</div>`,
            say: "Lý thuyết thứ nhất, Chương ba mục hai chấm một. Không gian V gọi là hữu hạn chiều nếu có một hệ sinh hữu hạn, tức là có hữu hạn vector mà mọi vector khác đều là tổ hợp tuyến tính của chúng. Ngược lại, V là vô hạn chiều. Chính giáo trình nêu K của X và F của a, b làm ví dụ vô hạn chiều, và bài này là chứng minh của ví dụ đó." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.3 · Mệnh đề 2.4 (i), (ii)</span>Hữu hạn chiều ⇒ hệ sinh hữu hạn chứa một cơ sở ⇒ $\dim V=N$ hữu hạn; và mọi hệ có <b>hơn $N$</b> vector đều phụ thuộc tuyến tính.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm ba và Mệnh đề hai chấm bốn. Nếu V hữu hạn chiều, thì hệ sinh hữu hạn chứa một cơ sở, cơ sở này có N phần tử, và N là số chiều. Mệnh đề hai chấm bốn ý hai nói rằng trong không gian N chiều, mọi hệ có nhiều hơn N vector đều phụ thuộc tuyến tính. Ta sẽ dùng mệnh đề này để tạo mâu thuẫn ở các cách hai, ba, bốn." },
          { html: R`<div class="box def"><span class="lbl">Ch. 0 — đa thức</span>• Đa thức bằng $0$ $\iff$ <b>mọi hệ số bằng $0$</b>. Đa thức $0$ <b>không có bậc</b>.<br>• §3.5: đa thức <b>khác $0$</b> bậc $\le N$ có <b>không quá $N$ nghiệm</b>.</div>`,
            say: "Lý thuyết thứ ba, từ Chương không. Đa thức bằng không khi và chỉ khi mọi hệ số bằng không, đây là đồng nhất hệ số. Đa thức không là trường hợp đặc biệt: nó không có bậc. Và mục ba chấm năm, về nghiệm: một đa thức khác không, bậc không quá N, có không quá N nghiệm. Tính chất thứ hai này sẽ dùng ở cách ba, cho không gian hàm." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.1 ví dụ e — không gian hàm</span>$F[a,b]$: $(f+g)(x)=f(x)+g(x)$, $(\alpha f)(x)=\alpha f(x)$; vector $O$ là <b>hàm hằng $0$</b>.</div><div class="box def"><span class="lbl">Ch. III §2.2</span>$f_1,\dots,f_p$ ĐLTT: $\sum c_if_i=O\Rightarrow$ mọi $c_i=0$.</div>`,
            say: "Lý thuyết thứ tư, mục một chấm một ví dụ e, và mục hai chấm hai. Trong F của a, b, phép cộng hai hàm làm theo từng điểm, f cộng g tại x bằng f x cộng g x. Phép nhân số cũng theo từng điểm. Vector không là hàm hằng không. Và hàm độc lập tuyến tính nếu tổ hợp tuyến tính bằng hàm không, tức là bằng không tại mọi điểm x, thì mọi hệ số bằng không." }
        ]}
      ]},

      /* ================= K[X] CÁCH 1 ================= */
      { sec: "K[X] — Cách 1: hệ sinh hữu hạn và bậc lớn nhất", title: "Phản chứng bằng bậc d (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giả sử $K[X]=L(p_1,\dots,p_k)$. Gọi $d$ là bậc lớn nhất của các $p_i$. Mọi tổ hợp tuyến tính có bậc thế nào? $X^{d+1}$ có sinh ra được không?</div>`,
            say: "Phần K của X, cách một. Em hãy dừng video và thử làm theo cách này trước. Giả sử K của X có hệ sinh hữu hạn p một, đến p k. Gọi d là bậc lớn nhất của các đa thức này. Hãy xem mọi tổ hợp tuyến tính của chúng có bậc thế nào, rồi hỏi: đa thức X mũ d cộng một có nằm trong số các tổ hợp tuyến tính đó không. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Phản chứng:</b> giả sử $K[X]=L(p_1,\dots,p_k)$ (hệ sinh hữu hạn, §2.1).</span></div><div class="step"><b class="n">2</b><span>Bỏ các $p_i=0$ (không có bậc). Còn lại ít nhất một đa thức khác $0$ vì $1\in K[X]$.</span></div>`,
            say: "Bước một, giả sử phản chứng: K của X có hệ sinh hữu hạn p một đến p k. Bước hai, dọn dẹp: đa thức không không có bậc, nên ta bỏ các p i bằng không khỏi danh sách, bỏ đi không làm mất khả năng sinh. Vẫn còn ít nhất một đa thức khác không, vì nếu tất cả bằng không thì chỉ sinh ra được đa thức không, mà đa thức một cũng thuộc K của X." },
          { html: R`<div class="step"><b class="n">3</b><span>Đặt $d=\max\deg p_i$. Mỗi $c_ip_i$ chỉ chứa các đơn thức $X^j$ với $j\le d$.</span></div>$$c_1p_1+\cdots+c_kp_k\ \text{có mọi đơn thức bậc}\ \le d$$`,
            say: "Bước ba, đặt d là bậc lớn nhất trong các đa thức còn lại. Mỗi đa thức p i chỉ chứa các đơn thức X mũ j với j không quá d, nên c i nhân p i cũng vậy. Tổng của các đa thức như thế vẫn chỉ chứa đơn thức bậc không quá d, hệ số các đơn thức bậc cao hơn d đều bằng không. Vậy mọi tổ hợp tuyến tính của p i có bậc không quá d, hoặc là đa thức không." },
          { html: R`<div class="step"><b class="n">4</b><span>$X^{d+1}\in K[X]$ có bậc $d+1>d$ ⇒ $X^{d+1}\notin L(p_1,\dots,p_k)$.</span></div><div class="box sum"><span class="lbl">Mâu thuẫn</span>$p_1,\dots,p_k$ không sinh ra $K[X]$ ⇒ <b>$K[X]$ vô hạn chiều</b>. $\square$</div>`,
            say: "Bước bốn, mâu thuẫn. Đa thức X mũ d cộng một thuộc K của X và có bậc d cộng một, lớn hơn d. Trong khi đó mọi phần tử của không gian sinh bởi p i có bậc không quá d. Vậy X mũ d cộng một không thuộc L của p một đến p k, hệ này không sinh ra K của X, trái với giả sử. Kết luận: K của X không có hệ sinh hữu hạn, tức vô hạn chiều." },
          { html: R`<div class="callout">Ví dụ: $p_1=1+X$, $p_2=X^3-2$ ⇒ $d=3$. Mọi $c_1(1+X)+c_2(X^3-2)$ có bậc $\le3$ nên không bao giờ bằng $X^4$.</div>`,
            say: "Minh họa bằng số. Lấy p một bằng một cộng X, p hai bằng X mũ ba trừ hai. Bậc lớn nhất là ba. Mọi tổ hợp c một nhân, một cộng X, cộng c hai nhân, X mũ ba trừ hai, có bậc nhiều nhất là ba, nên không bao giờ bằng X mũ bốn. Dù thêm bao nhiêu đa thức vào, chỉ cần hữu hạn đa thức, bậc lớn nhất luôn bị chặn, và có đa thức có bậc lớn hơn." }
        ]}
      ]},

      /* ================= K[X] CÁCH 2 ================= */
      { sec: "K[X] — Cách 2: họ độc lập tuyến tính dài tùy ý", title: "1, X, …, X^N và Mệnh đề 2.4 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giả sử $\dim K[X]=N$. Hãy chỉ ra $N+1$ đa thức độc lập tuyến tính, rồi đối chiếu với Mệnh đề 2.4 (ii).</div>`,
            say: "Cách hai cho K của X. Em hãy dừng video và thử làm theo cách này trước. Giả sử K của X hữu hạn chiều với số chiều N. Hãy tìm N cộng một đa thức độc lập tuyến tính, đơn giản nhất em có thể nghĩ ra, rồi so với Mệnh đề hai chấm bốn ý hai: hệ nhiều hơn N vector phải phụ thuộc. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Phản chứng:</b> $K[X]$ hữu hạn chiều ⇒ có cơ sở hữu hạn ⇒ $\dim K[X]=N$.</span></div><div class="step"><b class="n">2</b><span>Xét $N+1$ đa thức $1,X,X^2,\dots,X^N$.</span></div>`,
            say: "Bước một, giả sử K của X hữu hạn chiều. Khi đó hệ sinh hữu hạn chứa một cơ sở, và cơ sở có N phần tử nào đó, nên số chiều bằng N. Bước hai, xét N cộng một đa thức đơn giản: một, X, X bình phương, cho đến X mũ N, chính là các đơn thức bậc từ không đến N. Đây là N cộng một đa thức, nhiều hơn số chiều đúng một đa thức." },
          { html: R`<div class="step"><b class="n">3</b><span><b>ĐLTT:</b> $c_0+c_1X+\cdots+c_NX^N=0$ (đa thức $0$).</span></div>$$\Rightarrow c_0=c_1=\cdots=c_N=0$$<div class="callout">Đồng nhất hệ số (Ch. 0): đa thức bằng $0$ ⇔ mọi hệ số bằng $0$.</div>`,
            say: "Bước ba, chứng minh các đơn thức độc lập tuyến tính. Giả sử tổ hợp c không cộng c một X, cho đến c N X mũ N, bằng đa thức không. Hai đa thức bằng nhau khi và chỉ khi các hệ số tương ứng bằng nhau. Vế phải là đa thức không, có mọi hệ số bằng không, nên c không, c một, đến c N đều bằng không. Vậy họ một, X, đến X mũ N độc lập tuyến tính." },
          { html: R`<div class="step"><b class="n">4</b><span>Mệnh đề 2.4 (ii): $N+1>N=\dim$ ⇒ họ <b>phụ thuộc tuyến tính</b>. Mâu thuẫn với bước 3.</span></div><div class="box sum"><span class="lbl">Kết luận</span>Không có $N$ hữu hạn nào ⇒ $K[X]$ <b>vô hạn chiều</b>. $\square$</div>`,
            say: "Bước bốn, mâu thuẫn. Theo Mệnh đề hai chấm bốn ý hai, N cộng một vector trong không gian N chiều phải phụ thuộc tuyến tính. Nhưng bước ba cho ta biết chúng độc lập tuyến tính. Hai điều này không thể cùng đúng. Vậy không có số N hữu hạn nào là số chiều của K của X, tức K của X là vô hạn chiều." },
          { html: R`<div class="callout">Cách 2 không phụ thuộc vào đa thức: chỉ cần <b>họ độc lập tuyến tính dài tùy ý</b>. Đây là kỹ thuật dùng được cho mọi không gian — sẽ dùng lại ở $F[a,b]$.</div>`,
            say: "Một nhận xét quan trọng. Cách hai không đòi hỏi biết gì đặc biệt về đa thức, ngoài việc tìm được họ độc lập tuyến tính dài tùy ý. Đó là kỹ thuật dùng cho mọi không gian: muốn chứng minh vô hạn chiều, chỉ ra họ độc lập tuyến tính có số phần tử lớn tùy ý. Chúng ta sẽ dùng chính kỹ thuật này cho không gian hàm ở hai cách tiếp theo." }
        ]}
      ]},

      /* ================= F[a,b] CÁCH 3 ================= */
      { sec: "F[a,b] — Cách 3: các hàm đa thức 1, x, …, x^N", title: "Đa thức có vô số nghiệm thì là đa thức 0 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Trong $F[a,b]$, xét các hàm $f_k(x)=x^k$, $k=0,\dots,N$. Từ $\sum c_kx^k=0$ <b>với mọi</b> $x\in[a,b]$ suy ra gì về $c_k$?</div>`,
            say: "Phần F của a, b, cách ba. Em hãy dừng video và thử làm theo cách này trước. Xét N cộng một hàm f k của x bằng x mũ k, với k từ không đến N. Giả sử tổ hợp tuyến tính của chúng bằng hàm không, tức bằng không tại mọi điểm x của đoạn a, b. Hãy nhìn tổng này như một đa thức theo x và xem nó có bao nhiêu nghiệm. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Phản chứng:</b> giả sử $\dim F[a,b]=N$ hữu hạn (xem Cách 2, bước 1).</span></div><div class="step"><b class="n">2</b><span>Xét $N+1$ hàm $1,x,x^2,\dots,x^N\in F[a,b]$ (mỗi hàm xác định trên $[a,b]$).</span></div>`,
            say: "Bước một, phản chứng: giả sử F của a, b hữu hạn chiều, số chiều N, như ở cách hai. Bước hai, xét N cộng một hàm: hàm hằng một, hàm x, hàm x bình phương, đến hàm x mũ N. Mỗi hàm này xác định tại mọi điểm của đoạn a, b, nên là một phần tử của F của a, b. Ta sẽ chứng minh chúng độc lập tuyến tính, để mâu thuẫn với Mệnh đề hai chấm bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>Giả sử $\sum_{k=0}^Nc_kx^k=0$ <b>với mọi</b> $x\in[a,b]$ (tổ hợp bằng hàm $O$).</span></div><div class="step"><b class="n">4</b><span>$p(x)=c_0+c_1x+\cdots+c_Nx^N$ có <b>vô số nghiệm</b> (mọi điểm của $[a,b]$, $a<b$).</span></div>`,
            say: "Bước ba, giả sử tổ hợp tuyến tính của các hàm này bằng hàm không. Nghĩa là tổng c k nhân x mũ k bằng không tại mọi x thuộc a, b. Bước bốn, nhìn nó như một đa thức p của x. Đa thức này triệt tiêu tại mọi điểm của đoạn a, b, và đoạn này có vô số điểm vì a nhỏ hơn b. Vậy p có vô số nghiệm, chứ không chỉ N nghiệm." },
          { html: R`<div class="step"><b class="n">5</b><span>Đa thức khác $0$ bậc $\le N$ có <b>không quá $N$</b> nghiệm (Ch. 0 §3.5) ⇒ $p$ phải là đa thức $0$ ⇒ mọi $c_k=0$.</span></div>`,
            say: "Bước năm, dùng Chương không mục ba chấm năm: đa thức khác không, bậc không quá N, có không quá N nghiệm. Đa thức p của ta có vô số nghiệm, nhiều hơn N, nên p không thể là đa thức khác không. Vậy p là đa thức không, nghĩa là mọi hệ số c k bằng không. Suy ra N cộng một hàm một, x, đến x mũ N độc lập tuyến tính." },
          { html: R`<div class="step"><b class="n">6</b><span>$N+1>N=\dim F[a,b]$ ⇒ (Mệnh đề 2.4 ii) họ phụ thuộc tuyến tính. Mâu thuẫn.</span></div><div class="box sum"><span class="lbl">Kết luận</span>$F[a,b]$ <b>vô hạn chiều</b>. $\square$</div>`,
            say: "Bước sáu, mâu thuẫn. Theo Mệnh đề hai chấm bốn ý hai, N cộng một vector trong không gian N chiều phụ thuộc tuyến tính, nhưng ta vừa chứng minh chúng độc lập tuyến tính. Mâu thuẫn. Vậy F của a, b không có số chiều hữu hạn, tức là vô hạn chiều." },
          { html: R`<div class="callout">Em để ý chỗ then chốt: đẳng thức phải đúng với <b>mọi</b> $x\in[a,b]$ — đó là chỗ ta được phép “lấy vô số nghiệm”. Nếu chỉ biết đúng tại vài điểm thì chưa đủ.</div>`,
            say: "Chỗ then chốt của cách ba, em nhớ kỹ. Đẳng thức tổ hợp bằng hàm không phải đúng với mọi x thuộc đoạn a, b, vì hai hàm bằng nhau khi chúng bằng nhau tại mọi điểm. Chính điều đó cho ta vô số nghiệm. Nếu chỉ biết tổ hợp triệt tiêu tại một vài điểm, thì có thể có nghiệm khác không, và kết luận hệ số bằng không sẽ không còn đúng." }
        ]}
      ]},

      /* ================= F[a,b] CÁCH 4 ================= */
      { sec: "F[a,b] — Cách 4: hàm “bật tại một điểm”", title: "Thay x bằng từng điểm t_j (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn $N+1$ điểm $t_0,\dots,t_N\in[a,b]$. Định nghĩa hàm $\delta_i$ bằng $1$ tại $t_i$ và $0$ ở mọi điểm khác. Chứng minh $\delta_0,\dots,\delta_N$ ĐLTT.</div>`,
            say: "Cách bốn, chỉ dùng được cho F của a, b. Em hãy dừng video và thử làm theo cách này trước. Chọn N cộng một điểm khác nhau trong đoạn a, b. Với mỗi điểm t i, định nghĩa hàm delta i bằng một tại t i và bằng không tại mọi điểm khác. Hãy chứng minh các hàm delta này độc lập tuyến tính, bằng cách thay x lần lượt bằng các điểm t j. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Chọn $N+1$ điểm phân biệt $t_0,\dots,t_N\in[a,b]$ (được vì $[a,b]$ có vô số điểm).</span></div>$$\delta_i(x)=\begin{cases}1&x=t_i\\0&x\neq t_i\end{cases}$$`,
            say: "Bước một. Vì đoạn a, b có vô số điểm, ta chọn được N cộng một điểm khác nhau t không, t một, đến t N. Với mỗi i, định nghĩa hàm delta i bằng một nếu x bằng t i, bằng không nếu x khác t i. Mỗi delta i là một hàm xác định trên đoạn a, b, nên thuộc F của a, b. Đây là hàm bật tại một điểm: chỉ khác không đúng một điểm." },
          { html: R`<div class="step"><b class="n">2</b><span>Giả sử $c_0\delta_0+\cdots+c_N\delta_N=O$, tức bằng $0$ tại <b>mọi</b> $x$. Thay $x=t_j$:</span></div>$$c_0\delta_0(t_j)+\cdots+c_N\delta_N(t_j)=0$$`,
            say: "Bước hai. Giả sử tổ hợp tuyến tính c không delta không, cộng, đến c N delta N, bằng hàm không. Nghĩa là tổng này bằng không tại mọi điểm x. Ta thay x bằng điểm t j, với j là một chỉ số cố định tùy ý, và nhận được đẳng thức: tổng của c i nhân delta i tại t j, theo i, bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$\delta_i(t_j)=1$ nếu $i=j$, $=0$ nếu $i\neq j$ ⇒ tổng chỉ còn một số hạng:</span></div>$$c_j\cdot1=0\ \Rightarrow\ c_j=0$$`,
            say: "Bước ba. Tại điểm t j, hàm delta j bằng một, còn các hàm delta i khác, với i khác j, đều bằng không, vì t j khác t i. Vậy trong tổng chỉ còn lại một số hạng là c j nhân một. Ta được c j bằng không. Vì j là chỉ số tùy ý, nên mọi c j đều bằng không. Vậy N cộng một hàm delta không, delta một, đến delta N độc lập tuyến tính." },
          { html: R`<div class="step"><b class="n">4</b><span>Mệnh đề 2.4 (ii) ⇒ mâu thuẫn với $\dim F[a,b]=N$ hữu hạn.</span></div><div class="box sum"><span class="lbl">Kết luận</span>$N$ tùy ý ⇒ $F[a,b]$ <b>vô hạn chiều</b>. $\square$</div><div class="callout">Cách 4 chỉ dùng được cho $F[a,b]$: các $\delta_i$ <b>không liên tục</b>, không nằm trong $C[a,b]$.</div>`,
            say: "Bước bốn, kết luận. Họ N cộng một hàm độc lập tuyến tính, mà số chiều chỉ là N, mâu thuẫn với Mệnh đề hai chấm bốn. Số N được chọn tùy ý, nên F của a, b vô hạn chiều. Lưu ý: cách bốn chỉ dùng cho F của a, b, tập mọi hàm. Các hàm delta không liên tục, nên không nằm trong không gian hàm liên tục. Muốn chứng minh cho hàm liên tục, em phải dùng cách ba." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>K[X] 1. bậc $d$</td><td>Ch. III §2.1</td><td>≈ 2 phút</td><td>ngắn nhất cho $K[X]$</td></tr><tr><td>K[X] 2. họ ĐLTT</td><td>Ch. III 2.4 (ii)</td><td>≈ 2 phút</td><td>mọi không gian</td></tr><tr><td>F 3. hàm đa thức</td><td>2.4 (ii) · Ch. 0 §3.5</td><td>≈ 3 phút</td><td>nên chọn cho $F$</td></tr><tr><td>F 4. hàm bật</td><td>Ch. III §2.2</td><td>≈ 2 phút</td><td>chỉ $F[a,b]$</td></tr></table>`,
            say: "So sánh bốn cách. Cho K của X: cách một, hệ sinh hữu hạn và bậc d, khoảng hai phút, dùng Chương ba mục hai chấm một. Cách hai, họ độc lập tuyến tính, cũng khoảng hai phút, dùng Mệnh đề hai chấm bốn. Cho F của a, b: cách ba, hàm đa thức, khoảng ba phút, cần thêm Chương không về nghiệm của đa thức. Cách bốn, hàm bật tại một điểm, khoảng hai phút." },
          { html: R`<div class="callout">🏆 <b>Nên chọn khi thi:</b> quy tắc — muốn chứng minh vô hạn chiều ⇒ chỉ ra <b>họ độc lập tuyến tính có số phần tử tùy ý</b> (Cách 2, 3): một lập luận cho mọi không gian. Riêng $K[X]$: <b>Cách 1</b> ngắn nhất.</div>`,
            say: "Cách chọn khi thi. Quy tắc chung: muốn chứng minh một không gian vô hạn chiều, chỉ ra một họ độc lập tuyến tính có số phần tử lớn tùy ý, đó là cách hai và cách ba, một lập luận dùng cho mọi không gian. Riêng không gian đa thức K của X, cách một, với bậc lớn nhất d, ngắn nhất và trực quan nhất. Cho F của a, b, nếu em thấy cách ba dài thì cách bốn gọn hơn, nhưng nhớ hàm bật không liên tục." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung cho bài tương tự</span>• Hỏi “vô hạn chiều” ⇒ giả sử $\dim=N$, cho họ ĐLTT gồm $N+1$ phần tử ⇒ mâu thuẫn.<br>• Họ quen thuộc: $1,x,\dots,x^N$ (đa thức, hàm đa thức), $e^{x},e^{2x},\dots$, $\sin kx$.</div>`,
            say: "Quy tắc chung cho bài tương tự. Mỗi lần đề hỏi vô hạn chiều của một không gian, giả sử số chiều N hữu hạn, rồi viết ra N cộng một vector độc lập tuyến tính, và áp dụng Mệnh đề hai chấm bốn. Họ quen thuộc để dùng: các lũy thừa một, x, đến x mũ N cho đa thức và hàm; các hàm mũ e mũ x, e mũ hai x, và nhiều hơn nữa; hoặc các hàm sin k x cho không gian hàm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>• $F[a,b]\supset C[a,b]\supset\{\text{hàm đa thức}\}$ ⇒ cùng họ $1,x,\dots,x^N$ chứng minh luôn $C[a,b]$, $R[a,b]$ vô hạn chiều.<br>• Mỗi $K_N[X]$ có $\dim=N+1$ và nằm trong $K[X]$ ⇒ $K[X]$ chứa không gian con $N+1$ chiều với $N$ tùy ý.</div>`,
            say: "Mẹo nhìn nhanh. Một: không gian hàm F của a, b chứa không gian hàm liên tục, chứa các hàm đa thức. Cùng một họ một, x, đến x mũ N chứng minh được luôn rằng không gian hàm liên tục, và không gian hàm khả tích đều vô hạn chiều. Hai: mỗi không gian đa thức bậc không quá N có N cộng một chiều và nằm trong K của X, nên K của X chứa không gian con có số chiều lớn tùy ý. Đó là cách hiểu hình ảnh." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• “Có vô số phần tử” ≠ vô hạn chiều ($\mathbb R^2$ cũng có vô số vector).<br>• Quên: đa thức $0$ <b>không có bậc</b> — phải loại khỏi danh sách (Cách 1).<br>• Ở Cách 3 quên “đẳng thức đúng với <b>mọi</b> $x$”.<br>• Dùng hàm bật $\delta_i$ cho $C[a,b]$ — sai, vì không liên tục.</div>`,
            say: "Các bẫy hay gặp. Một: nghĩ rằng vô số phần tử thì vô hạn chiều. Sai, mặt phẳng R hai có vô số vector nhưng chỉ hai chiều. Hai: quên rằng đa thức không không có bậc, nên phải loại ra khỏi danh sách ở cách một. Ba: ở cách ba, quên rằng đẳng thức đúng với mọi x, đó là chỗ cho vô số nghiệm. Bốn: dùng hàm bật tại một điểm cho không gian hàm liên tục, sai vì hàm đó không liên tục." },
          { html: R`<div class="callout">Thử lại 10–30 giây: nếu $K[X]$ có $\dim=N$, ta có $K_N[X]\subset K[X]$ nhưng $K_{N+1}[X]\subset K[X]$ có $\dim=N+2>N$ ⇒ trái Mệnh đề 2.4 (v) ($\dim W\le\dim V$) ✔ mâu thuẫn.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây, từ một góc nhìn khác. Nếu K của X có số chiều N thì không gian con bậc không quá N cộng một, có số chiều N cộng hai, lại nằm trong K của X. Nhưng Mệnh đề hai chấm bốn ý năm nói số chiều của không gian con không vượt quá số chiều của không gian lớn. N cộng hai lớn hơn N, mâu thuẫn. Cách nhìn này thực chất là cách hai viết gọn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt bài tập tr. 45", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$K[X]$ và $F[a,b]$ <b>vô hạn chiều</b>: $K[X]$ không có hệ sinh hữu hạn (bậc bị chặn bởi $d$ nhưng $X^{d+1}$ có bậc $d+1$); cả hai chứa các họ ĐLTT $1,X,\dots,X^N$ (hay $1,x,\dots,x^N$) dài tùy ý.</div>`,
            say: "Tổng kết bài tập trang bốn mươi lăm. K của X vô hạn chiều vì không có hệ sinh hữu hạn: bậc các tổ hợp bị chặn bởi bậc lớn nhất d của hệ, nhưng X mũ d cộng một có bậc d cộng một. F của a, b vô hạn chiều vì chứa các họ hàm độc lập tuyến tính một, x, đến x mũ N, dài tùy ý, vượt quá mọi số chiều hữu hạn. Cả hai đều dùng phản chứng." },
          { html: R`<div class="chips"><span class="chip c1">Phản chứng: giả sử $\dim=N$</span><span class="chip c2">Họ ĐLTT $N+1$ phần tử</span><span class="chip c3">Mệnh đề 2.4 (ii)</span></div>`,
            say: "Ba điều em cần nhớ. Một: vô hạn chiều chứng minh bằng phản chứng, giả sử số chiều N hữu hạn. Hai: chỉ ra họ độc lập tuyến tính gồm N cộng một phần tử, như các lũy thừa một, x, đến x mũ N. Ba: dùng Mệnh đề hai chấm bốn ý hai để suy ra mâu thuẫn. Em hãy làm tiếp bài tập lý thuyết số bốn, chứng minh một, x, x bình phương, và tiếp tục là cơ sở của K của X. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
