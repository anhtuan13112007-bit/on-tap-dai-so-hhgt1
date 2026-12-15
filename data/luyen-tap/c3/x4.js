/* Video giải bài — Chương 3, x4: Bài bổ sung 4 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/x4"] = {
    id: "g-x4", title: "Bài bổ sung 4 — chứng minh cơ sở đa thức và tìm tọa độ: đồng nhất hệ số, hiệu liên tiếp hay ma trận nghịch đảo", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 4</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh $\mathcal B=(1,\ 1+X,\ 1+X+X^2)$ là cơ sở của $\mathbb R_2[X]$ và tìm tọa độ của $p=3+2X-X^2$ theo $\mathcal B$.</div>`,
            say: "Chào em. Đây là video giải bài bổ sung bốn, chương ba. Đề yêu cầu hai việc. Việc thứ nhất: chứng minh bộ ba đa thức một, một cộng X, một cộng X cộng X bình phương là một cơ sở của không gian các đa thức bậc không quá hai. Việc thứ hai: tìm tọa độ của đa thức p bằng ba cộng hai X trừ X bình phương theo cơ sở ấy." },
          { html: R`<div class="chips"><span class="chip c1">Không gian: $\mathbb R_2[X]$ — đa thức bậc $\le2$</span><span class="chip c2">Cơ sở cho: 3 đa thức</span><span class="chip c3">Cần: <b>cơ sở?</b> + <b>tọa độ</b></span></div><div class="callout">Bài thuộc <b>Dạng 9</b> (tọa độ theo cơ sở) nhưng với <b>đa thức</b>: đổi sang vector hệ số rồi làm như trong $\mathbb R^3$.</div>`,
            say: "Thầy gạch chân. Không gian là đa thức bậc nhỏ hơn hoặc bằng hai. Cơ sở cho sẵn gồm ba đa thức. Phải làm hai việc: chứng minh nó là cơ sở, rồi tìm tọa độ. Bài này thuộc dạng chín, tìm tọa độ theo một cơ sở, nhưng các vector bây giờ là đa thức, không phải bộ số. Cách xử lý chung là đổi các đa thức sang vector hệ số, rồi làm như trong R ba." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 với đa thức", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 9: tọa độ theo cơ sở</span><span class="chip c2">Vector = đa thức</span><span class="chip c3">3 đa thức = $\dim\mathbb R_2[X]$</span></div><div class="callout">Theo mục 2.3: $\dim K_n[X]=n+1$ nên $\dim\mathbb R_2[X]=3$. Đúng 3 vector ⇒ chỉ cần kiểm ĐLTT (Mệnh đề 2.4 iii).</div>`,
            say: "Nhận diện. Số chiều của không gian đa thức bậc không quá n bằng n cộng một, theo mục hai chấm ba. Vậy R hai của X có số chiều ba, đừng quên đơn thức một cũng tính. Cơ sở cho sẵn có đúng ba đa thức, nên theo mệnh đề hai chấm bốn phần ba, ta chỉ cần chứng minh chúng độc lập tuyến tính là xong phần cơ sở." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ma trận tam giác + đồng nhất hệ số — Ch. III §2.4–2.5 · Ch. 0 §3.1</span></div><div class="chips"><span class="chip c2">Cách 2: hiệu liên tiếp — Ch. III §2.5</span></div><div class="chips"><span class="chip c3">Cách 3: $p_{\mathcal B}=P^{-1}p$ — Ch. II §3.7</span></div>`,
            say: "Có ba cách tìm tọa độ. Cách một, ma trận tam giác và đồng nhất hệ số từ bậc cao xuống, dùng chương ba mục hai chấm bốn, hai chấm năm, và chương không về đa thức. Cách hai, hiệu liên tiếp, nhìn nhanh bằng mắt. Cách ba, dùng ma trận nghịch đảo, liên chương hai. Ta cũng sẽ có một công thức nhanh ở phần mẹo, để nhìn ra tọa độ trong vài giây." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Tọa độ đa thức, đồng nhất hệ số, ma trận nghịch đảo", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.5 — tọa độ theo cơ sở</span>$p=a\,b_1+b\,b_2+c\,b_3$ ⇒ $p_{\mathcal B}=(a,b,c)$ (duy nhất). Phải <b>kiểm $\mathcal B$ là cơ sở</b> trước.</div><div class="callout">Mẹo: đa thức trong $K_n[X]$ đổi ngay sang <b>vector hệ số</b> theo $(1,X,\dots,X^n)$, ví dụ $p=3+2X-X^2\leftrightarrow(3,2,-1)$.</div>`,
            say: "Lý thuyết. Một, chương ba mục hai chấm năm. Nếu p bằng a nhân b một cộng b nhân b hai cộng c nhân b ba thì tọa độ của p theo cơ sở B là a, b, c, và nó duy nhất. Trước hết phải kiểm tra hệ là cơ sở. Với đa thức, ta đổi sang vector hệ số theo cơ sở chính tắc một, X, X bình phương. Chẳng hạn p bằng ba cộng hai X trừ X bình phương có vector hệ số là ba, hai, trừ một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.1 — hai đa thức bằng nhau</span>$f=g\iff$ <b>mọi hệ số tương ứng bằng nhau</b>. Đa thức $0$ có mọi hệ số bằng 0.</div><div class="callout">Hệ quả: $\alpha+\beta X+\gamma X^2=0\Rightarrow\alpha=\beta=\gamma=0$.</div>`,
            say: "Hai, chương không, đa thức. Hai đa thức bằng nhau khi và chỉ khi mọi hệ số tương ứng bằng nhau. Đa thức không là đa thức có mọi hệ số bằng không. Hệ quả: nếu alpha cộng beta X cộng gamma X bình phương bằng đa thức không thì cả ba hệ số đều bằng không. Đây là công cụ để đồng nhất hệ số, và cũng để chứng minh độc lập tuyến tính của đa thức." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.4 iii · Ch. V §1.5</span>$n$ vector trong không gian $n$ chiều là cơ sở $\iff$ ĐLTT $\iff$ ma trận tọa độ có $\operatorname{rank}=n$ $\iff\det\neq0$. Ma trận <b>tam giác</b> có đường chéo khác 0 thì $\det=$ tích đường chéo $\neq0$.</div>`,
            say: "Ba, kiểm tra cơ sở. Với đúng n vector trong không gian n chiều thì cơ sở tương đương với độc lập tuyến tính, tương đương hạng của ma trận tọa độ bằng n, tương đương định thức khác không, chương năm mục một chấm năm. Ma trận tam giác có đường chéo khác không thì định thức bằng tích các phần tử trên đường chéo, nên khác không. Đó là lý do ta chọn nhìn ma trận tam giác." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.7 — ma trận nghịch đảo</span>$P$ có cột $j$ là tọa độ (theo cơ sở chính tắc) của $b_j$. Khi đó $P\,p_{\mathcal B}=p_{\text{chính tắc}}$ ⇒ $p_{\mathcal B}=P^{-1}p_{\text{chính tắc}}$.$$(P\mid I)\to(I\mid P^{-1})$$</div>`,
            say: "Bốn, chương hai mục ba chấm bảy. Gọi P là ma trận mà cột thứ j là vector hệ số của đa thức b j. Khi đó P nhân tọa độ theo cơ sở B bằng vector hệ số của p. Vậy tọa độ theo cơ sở B bằng P nghịch đảo nhân vector hệ số của p. Tính P nghịch đảo bằng cách ghép P với ma trận đơn vị rồi khử Gauss–Jordan. Cách này có lợi khi phải đổi tọa độ cho nhiều đa thức." }
        ]}
      ]},

      /* ================= VIỆC 1 ================= */
      { sec: "Việc 1 — Chứng minh cơ sở", title: "Ma trận tọa độ là tam giác (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — việc 1</span>Viết vector hệ số của ba đa thức theo $(1,X,X^2)$, xếp thành cột, nhìn dạng ma trận. Rồi kết luận $\mathcal B$ có phải cơ sở không.</div>`,
            say: "Việc thứ nhất, chứng minh cơ sở. Em hãy dừng video và thử làm trước. Viết vector hệ số của ba đa thức theo cơ sở chính tắc, xếp thành ba cột và nhìn xem ma trận có dạng gì. Từ đó kết luận ba đa thức có độc lập tuyến tính không, và có là cơ sở không. Em làm xong thì bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\dim\mathbb R_2[X]=3$ và $\mathcal B$ có đúng 3 đa thức ⇒ chỉ cần kiểm ĐLTT.</span></div>`,
            say: "Bước một. Không gian R hai của X có số chiều ba, và hệ B có đúng ba đa thức. Theo mệnh đề hai chấm bốn phần ba, chỉ cần chứng minh ba đa thức độc lập tuyến tính. Không cần chứng minh thêm chúng sinh ra không gian." },
          { html: R`<div class="step"><b class="n">2</b><span>Vector hệ số theo $(1,X,X^2)$:</span></div>$$1\to(1,0,0),\quad1+X\to(1,1,0),\quad1+X+X^2\to(1,1,1)$$`,
            say: "Bước hai. Đa thức một có hệ số tự do một, các hệ số khác không, nên vector hệ số là một, không, không. Đa thức một cộng X có vector là một, một, không. Đa thức một cộng X cộng X bình phương có vector là một, một, một." },
          { html: R`<div class="step"><b class="n">3</b><span>Xếp thành cột:</span></div>$$P=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$$<p>Tam giác trên, đường chéo toàn 1 ⇒ $\det P=1\neq0$ ⇒ $\operatorname{rank}=3$.</p>`,
            say: "Bước ba. Xếp ba vector thành ba cột, ta được ma trận P có dòng một là một, một, một; dòng hai là không, một, một; dòng ba là không, không, một. Đây là ma trận tam giác trên, với đường chéo toàn số một. Định thức bằng tích đường chéo, bằng một, khác không, nên hạng bằng ba. Không cần khử gì nữa." },
          { html: R`<div class="step"><b class="n">4</b><span>Cách khác: bậc đôi một khác nhau.</span></div>$$\alpha\cdot1+\beta(1+X)+\gamma(1+X+X^2)=0\ \Rightarrow\ \gamma=0,\ \beta=0,\ \alpha=0$$`,
            say: "Bước bốn, một cách kiểm khác, không cần ma trận. Giả sử alpha nhân một cộng beta nhân một cộng X cộng gamma nhân một cộng X cộng X bình phương bằng đa thức không. Hệ số của X bình phương là gamma, nên gamma bằng không. Khi đó hệ số của X là beta, nên beta bằng không. Cuối cùng hệ số tự do là alpha, nên alpha bằng không. Vậy chỉ có nghiệm tầm thường." },
          { html: R`<div class="box sum"><span class="lbl">Việc 1 xong</span>$1,\ 1+X,\ 1+X+X^2$ ĐLTT, đúng $\dim\mathbb R_2[X]=3$ vector ⇒ $\mathcal B$ là <b>cơ sở</b> (Mệnh đề 2.4 iii).</div>`,
            say: "Kết luận việc một. Ba đa thức độc lập tuyến tính, và số vector bằng số chiều của không gian, nên chúng là một cơ sở của R hai của X. Em lưu ý: lập luận về bậc cũng đủ ngắn để viết trong bài thi, mất khoảng một phút. Bây giờ sang việc thứ hai, tìm tọa độ, với ba cách." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đồng nhất hệ số từ bậc cao", title: "Hệ tam giác giải từ dưới lên (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 1</span>Viết $p=a\cdot1+b(1+X)+c(1+X+X^2)$, khai triển, gom theo lũy thừa của $X$, đồng nhất hệ số, giải <b>từ bậc cao xuống bậc thấp</b>.</div>`,
            say: "Cách một, đồng nhất hệ số. Em hãy dừng video và thử làm theo cách này trước. Viết p bằng a nhân một cộng b nhân một cộng X cộng c nhân một cộng X cộng X bình phương. Khai triển, gom các số hạng theo lũy thừa của X, rồi cho các hệ số bằng hệ số của p. Giải bắt đầu từ hệ số X bình phương. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $p=a\cdot1+b(1+X)+c(1+X+X^2)$ và gom theo lũy thừa của $X$:</span></div>$$p=(a+b+c)+(b+c)X+cX^2$$`,
            say: "Bước một. Ta cần tìm ba số a, b, c. Khai triển: a nhân một là a. B nhân một cộng X là b cộng bX. C nhân một cộng X cộng X bình phương là c cộng cX cộng cX bình phương. Gom hệ số tự do: a cộng b cộng c. Gom hệ số của X: b cộng c. Hệ số của X bình phương: c." },
          { html: R`<div class="step"><b class="n">2</b><span>Đồng nhất với $p=3+2X-X^2$ (Ch. 0 §3.1):</span></div>$$\begin{cases}a+b+c=3&(\text{hệ số tự do})\\b+c=2&(\text{hệ số }X)\\c=-1&(\text{hệ số }X^2)\end{cases}$$`,
            say: "Bước hai. Đa thức p có hệ số tự do ba, hệ số của X là hai, hệ số của X bình phương là trừ một. Hai đa thức bằng nhau thì các hệ số bằng nhau, nên ta có hệ ba phương trình: a cộng b cộng c bằng ba; b cộng c bằng hai; c bằng trừ một. Hệ này đã là hệ tam giác." },
          { html: R`<div class="step"><b class="n">3</b><span>Từ phương trình cuối:</span></div>$$c=-1$$`,
            say: "Bước ba. Ta bắt đầu từ bậc cao nhất. Phương trình ứng với hệ số của X bình phương chỉ chứa đúng một ẩn là c, và nó cho ngay c bằng trừ một. Không cần tính toán gì thêm ở bước này." },
          { html: R`<div class="step"><b class="n">4</b><span>Thế $c=-1$ vào phương trình $X$:</span></div>$$b+(-1)=2\ \Rightarrow\ b=3$$`,
            say: "Bước bốn. Sang phương trình ứng với hệ số của X. Thế c bằng trừ một vào phương trình b cộng c bằng hai, được b trừ một bằng hai. Chuyển vế, b bằng hai cộng một, bằng ba." },
          { html: R`<div class="step"><b class="n">5</b><span>Thế $b=3$, $c=-1$ vào phương trình tự do:</span></div>$$a+3-1=3\ \Rightarrow\ a=1$$`,
            say: "Bước năm. Cuối cùng là phương trình ứng với hệ số tự do. Thế b bằng ba và c bằng trừ một vào phương trình a cộng b cộng c bằng ba, được a cộng ba trừ một bằng ba, tức a cộng hai bằng ba. Suy ra a bằng một." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$p_{\mathcal B}=(1,3,-1)$, tức $p=1\cdot1+3(1+X)-1\cdot(1+X+X^2)$.</div>`,
            say: "Kết quả. Tọa độ của p theo cơ sở B là một, ba, trừ một. Nghĩa là p bằng một nhân một, cộng ba nhân một cộng X, trừ một nhân một cộng X cộng X bình phương." },
          { html: R`<div class="step"><b class="n">6</b><span>Thử lại 20 giây:</span></div>$$1+3(1+X)-(1+X+X^2)=1+3+3X-1-X-X^2=3+2X-X^2\ ✔$$`,
            say: "Bước sáu, thử lại. Khai triển: một, cộng ba cộng ba X, trừ một, trừ X, trừ X bình phương. Hệ số tự do: một cộng ba trừ một bằng ba. Hệ số X: ba trừ một bằng hai. Hệ số X bình phương: trừ một. Ra đúng ba cộng hai X trừ X bình phương, chính là p." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao từ bậc CAO?</span>Hệ số $X^2$ chỉ có <b>một</b> ẩn ($c$); hệ số $X$ có hai ẩn ($b,c$) nhưng $c$ đã biết. Giải từ bậc <b>thấp</b> thì cả ba ẩn lẫn trong một phương trình, phải giải cả hệ.</div>`,
            say: "Một lưu ý về thứ tự giải. Hệ số X bình phương chỉ chứa một ẩn là c, nên cho c ngay. Sau đó hệ số X có hai ẩn nhưng c đã biết, nên ra b. Cuối cùng mới đến a. Nếu em bắt đầu từ hệ số tự do, ba ẩn lẫn trong một phương trình và phải giải cả hệ, rất mất thời gian. Vì vậy với cơ sở dạng này, luôn đồng nhất hệ số từ bậc cao xuống bậc thấp." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hiệu liên tiếp", title: "Biểu diễn $X$, $X^2$ qua cơ sở (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 2</span>Viết $X$ và $X^2$ bằng các đa thức của $\mathcal B$ (dùng hiệu hai đa thức liên tiếp), rồi thay vào $p=3+2X-X^2$.</div>`,
            say: "Cách hai, hiệu liên tiếp. Em hãy dừng video và thử làm theo cách này trước. Thầy gợi ý: trong cơ sở có một cộng X và một. Hiệu của chúng là gì? Tương tự, hiệu của một cộng X cộng X bình phương và một cộng X là gì? Dùng hai hiệu đó biểu diễn X và X bình phương, rồi thay vào p. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Hiệu liên tiếp:</span></div>$$X=(1+X)-1$$$$X^2=(1+X+X^2)-(1+X)$$`,
            say: "Bước một. Lấy một cộng X trừ một, ta được X. Lấy một cộng X cộng X bình phương trừ một cộng X, ta được X bình phương. Vậy cả X lẫn X bình phương đều biểu diễn được qua các đa thức của cơ sở, chỉ bằng phép trừ hai đa thức liền nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay vào $p=3\cdot1+2X-X^2$:</span></div>$$p=3\cdot1+2\big[(1+X)-1\big]-\big[(1+X+X^2)-(1+X)\big]$$`,
            say: "Bước hai. Viết p là ba nhân một cộng hai X trừ X bình phương. Thay X bằng một cộng X trừ một, và X bình phương bằng một cộng X cộng X bình phương trừ một cộng X. Ta được p bằng ba nhân một, cộng hai nhân ngoặc một cộng X trừ một, trừ ngoặc một cộng X cộng X bình phương trừ một cộng X." },
          { html: R`<div class="step"><b class="n">3</b><span>Gom theo từng phần tử của cơ sở:</span></div>$$p=\underbrace{(3-2)}_{1}\cdot1+\underbrace{(2+1)}_{3}\cdot(1+X)+\underbrace{(-1)}_{-1}\cdot(1+X+X^2)$$`,
            say: "Bước ba, gom theo từng phần tử của cơ sở. Hệ số của đa thức một: ba trừ hai, bằng một. Hệ số của một cộng X: số hai đến từ hai nhân một cộng X, và thêm số một nữa vì trừ nhân với trừ ở ngoặc cuối, tổng là hai cộng một bằng ba. Hệ số của một cộng X cộng X bình phương: trừ một." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>$p_{\mathcal B}=(1,3,-1)$ — trùng Cách 1, chỉ cần vài dòng, không giải hệ.</div>`,
            say: "Kết quả. Tọa độ là một, ba, trừ một, trùng cách một. Em thấy cách này không phải giải hệ phương trình nào, chỉ cần thay và gom lại, mất khoảng hai phút. Lưu ý: nó chỉ nhanh vì cơ sở có dạng bậc thang, mỗi đa thức hơn đa thức trước đúng một lũy thừa X." },
          { html: R`<div class="step"><b class="n">4</b><span>Thử lại nhanh bằng cách thay $X=1$ vào hai vế:</span></div>$$p(1)=3+2-1=4;\quad 1\cdot1+3\cdot2-1\cdot3=4\ ✔$$`,
            say: "Bước bốn, một cách thử lại cực nhanh: thay X bằng một ở cả hai vế. Giá trị của p tại một là ba cộng hai trừ một bằng bốn. Ở vế phải, đa thức một có giá trị một, một cộng X có giá trị hai, một cộng X cộng X bình phương có giá trị ba. Một nhân một cộng ba nhân hai trừ một nhân ba bằng một cộng sáu trừ ba, bằng bốn. Hai giá trị khớp nhau." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Ma trận nghịch đảo", title: R`Liên chương II: $p_{\mathcal B}=P^{-1}p$ (≈ 4 phút)`, scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — cách 3</span>$P=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$. Tìm $P^{-1}$ bằng $(P\mid I)\to(I\mid P^{-1})$, rồi tính $P^{-1}(3,2,-1)$.</div>`,
            say: "Cách ba, ma trận nghịch đảo. Em hãy dừng video và thử làm theo cách này trước. Ma trận P là ma trận tam giác ở việc một. Ghép P với ma trận đơn vị rồi khử Gauss–Jordan để có P nghịch đảo. Sau đó nhân P nghịch đảo với vector hệ số của p là ba, hai, trừ một. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Ghép $(P\mid I)$, viết từng dòng:</span></div>$$\begin{array}{l}D_1:(1,1,1\mid1,0,0)\\D_2:(0,1,1\mid0,1,0)\\D_3:(0,0,1\mid0,0,1)\end{array}$$`,
            say: "Bước một. Dòng một: một, một, một, rồi một, không, không. Dòng hai: không, một, một, rồi không, một, không. Dòng ba: không, không, một, rồi không, không, một. Vì P đã là tam giác trên, ta chỉ cần khử ngược lên." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-D_3$:</span></div>$$D_2:\ (0,1,0\mid0,1,-1)$$`,
            say: "Bước hai. Dòng hai trừ dòng ba: không, một trừ không bằng một, một trừ một bằng không; và bên phải là không, một, không trừ một bằng trừ một. Dòng hai mới là không, một, không, rồi không, một, trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_1-D_3$:</span></div>$$D_1:\ (1,1,0\mid1,0,-1)$$`,
            say: "Bước ba. Dòng một trừ dòng ba: một, một, một trừ một bằng không; bên phải là một, không, không trừ một bằng trừ một. Dòng một mới là một, một, không, rồi một, không, trừ một." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_1-D_2$ ⇒ $(I\mid P^{-1})$:</span></div>$$P^{-1}=\begin{pmatrix}1&-1&0\\0&1&-1\\0&0&1\end{pmatrix}$$`,
            say: "Bước bốn. Dòng một trừ dòng hai: một, không, không; bên phải là một trừ không bằng một, không trừ một bằng trừ một, trừ một trừ trừ một bằng không. Vậy P nghịch đảo có dòng một là một, trừ một, không; dòng hai là không, một, trừ một; dòng ba là không, không, một." },
          { html: R`<div class="step"><b class="n">5</b><span>Nhân với $p=(3,2,-1)$ (dòng nhân cột):</span></div>$$x_1=3-2=1,\quad x_2=2+1=3,\quad x_3=-1$$<div class="box sum"><span class="lbl">Kết quả</span>$p_{\mathcal B}=(1,3,-1)$ — trùng Cách 1, 2.</div>`,
            say: "Bước năm. Dòng một nhân vector ba, hai, trừ một: ba trừ hai cộng không bằng một. Dòng hai nhân: không nhân ba, cộng một nhân hai, cộng trừ một nhân trừ một, bằng hai cộng một, bằng ba. Dòng ba nhân: trừ một. Tọa độ là một, ba, trừ một, trùng hai cách trước. Cách này mất khoảng bốn phút, chỉ đáng khi phải đổi tọa độ cho nhiều đa thức." },
          { html: R`<div class="callout"><b>Nhận xét:</b> các dòng của $P^{-1}$ là $(1,-1,0)$, $(0,1,-1)$, $(0,0,1)$ ⇒ tọa độ của $a_0+a_1X+a_2X^2$ là $(a_0-a_1,\ a_1-a_2,\ a_2)$ — chính là <b>công thức hiệu liên tiếp</b> ở phần mẹo.</div>`,
            say: "Một nhận xét đẹp. Ba dòng của P nghịch đảo cho ta công thức tổng quát: đa thức a không cộng a một X cộng a hai X bình phương có tọa độ là a không trừ a một, a một trừ a hai, và a hai. Đó chính là công thức hiệu liên tiếp mà thầy sẽ dùng trong phần mẹo. Vậy cách ba và cách hai thực chất là một: cách hai là cách ba tính nhẩm." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Dùng khi</th></tr><tr><td>1 Đồng nhất hệ số</td><td>III §2.4–2.5<br>0 §3.1</td><td>≈ 3 phút</td><td>trình bày chuẩn</td></tr><tr><td>2 Hiệu liên tiếp</td><td>III §2.5</td><td>≈ 2 phút</td><td>cơ sở bậc thang</td></tr><tr><td>3 $P^{-1}p$</td><td>II §3.7</td><td>≈ 4 phút</td><td>nhiều đa thức</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh ba cách. Cách một, đồng nhất hệ số, khoảng ba phút. Cách hai, hiệu liên tiếp, khoảng hai phút. Cách ba, ma trận nghịch đảo, khoảng bốn phút. Cả ba cùng cho tọa độ một, ba, trừ một. Cách hai nhanh nhất về mặt tính toán, nhưng cách một dễ trình bày và dễ kiểm tra từng dòng." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 1</b>: hệ tam giác giải từ dưới lên, ~3 phút, kèm câu “ma trận tọa độ tam giác, đường chéo 1 ⇒ cơ sở”. Dùng công thức nhanh $(a_0-a_1,\ a_1-a_2,\ a_2)$ để <b>thử lại</b> hoặc để đoán trước đáp số. Cách 3 khi phải tìm tọa độ của nhiều đa thức.</div>`,
            say: "Cách tối ưu khi thi. Em chọn cách một: hệ tam giác giải từ dưới lên, khoảng ba phút, và kèm theo một câu khẳng định ma trận tọa độ là tam giác với đường chéo bằng một nên hệ là cơ sở. Công thức hiệu liên tiếp thì dùng để đoán trước đáp số hoặc để thử lại. Còn ma trận nghịch đảo chỉ nên dùng khi đề bắt tìm tọa độ của nhiều đa thức cùng lúc." },
          { html: R`<div class="callout"><b>Quy tắc chung:</b> cơ sở đa thức $1,\ 1+X,\ 1+X+X^2,\dots$ hoặc $1,\ X-1,\ (X-1)^2$ ⇒ ma trận tọa độ <b>tam giác</b> ⇒ đồng nhất hệ số từ bậc cao xuống. Cơ sở “lộn xộn” (không tam giác) ⇒ Gauss–Jordan trên vector hệ số như Dạng 9.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Nếu cơ sở đa thức có các bậc tăng dần, như một, một cộng X, một cộng X cộng X bình phương, hay một, X trừ một, X trừ một bình phương, thì ma trận tọa độ là tam giác và ta đồng nhất hệ số từ bậc cao xuống. Nếu cơ sở lộn xộn, không có cấu trúc tam giác, thì đổi sang vector hệ số rồi khử Gauss–Jordan như ở dạng chín." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Công thức nhanh, thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Công thức nhanh</span>Tọa độ của $a_0+a_1X+a_2X^2$ theo $(1,\ 1+X,\ 1+X+X^2)$ là $$(a_0-a_1,\ \ a_1-a_2,\ \ a_2).$$ Ở đây: $(3-2,\ 2+1,\ -1)=(1,3,-1)$ ✔.</div>`,
            say: "Mẹo một, công thức nhanh cho cơ sở này. Tọa độ của đa thức a không cộng a một X cộng a hai X bình phương là a không trừ a một, a một trừ a hai, a hai. Ở bài này a không bằng ba, a một bằng hai, a hai bằng trừ một. Tọa độ thứ nhất: ba trừ hai bằng một. Tọa độ thứ hai: hai trừ trừ một, bằng ba. Tọa độ thứ ba: trừ một. Ra một, ba, trừ một, đúng như ba cách trên." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử công thức bằng hai đa thức đã biết</span>$1+X$ có $(a_0,a_1,a_2)=(1,1,0)$ ⇒ tọa độ $(0,1,0)$ ✔ (chính là $b_2$).<br>$1+X+X^2$ ⇒ $(0,0,1)$ ✔ (chính là $b_3$).</div>`,
            say: "Mẹo hai, kiểm tra công thức bằng các đa thức em đã biết đáp số. Đa thức một cộng X có a không bằng một, a một bằng một, a hai bằng không, công thức cho tọa độ không, một, không. Đúng, vì nó chính là phần tử thứ hai của cơ sở. Đa thức một cộng X cộng X bình phương cho tọa độ không, không, một, cũng đúng. Thử nhanh như vậy giúp em tin vào công thức." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại bằng $X=1$ và $X=0$</span>$p(1)=4$ và $1\cdot1+3\cdot2-1\cdot3=4$ ✔.<br>$p(0)=3$ và $1\cdot1+3\cdot1-1\cdot1=3$ ✔.<br>Hai phép thử, mỗi phép 10 giây.</div>`,
            say: "Mẹo ba, thử lại bằng cách thay giá trị của X. Thay X bằng không: p của không bằng ba. Vế phải, các đa thức của cơ sở đều có giá trị một tại không, nên một nhân một cộng ba nhân một trừ một nhân một bằng ba. Thay X bằng một: p của một bằng bốn, và vế phải bằng một cộng sáu trừ ba bằng bốn. Hai phép thử, mỗi phép mười giây, là đủ để yên tâm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Đồng nhất từ bậc <b>thấp</b> lên — giải cả hệ, dễ sai.<br>• Quên <b>đếm</b>: $\dim\mathbb R_2[X]=3$, đừng quên đơn thức $1$.<br>• Đọc sai thứ tự tọa độ: $(1,3,-1)$ ứng với $(1,\ 1+X,\ 1+X+X^2)$, không phải theo $1,X,X^2$.<br>• Nhầm tọa độ theo $\mathcal B$ $(1,3,-1)$ với vector hệ số của $p$ $(3,2,-1)$.</div>`,
            say: "Các bẫy hay gặp. Một, đồng nhất hệ số từ bậc thấp lên thay vì từ bậc cao xuống, phải giải cả hệ và dễ sai. Hai, quên đếm số chiều, nhớ rằng R hai của X có ba chiều chứ không phải hai, vì có đa thức hằng một. Ba, đọc sai thứ tự tọa độ: một, ba, trừ một ứng với thứ tự cơ sở một, một cộng X, một cộng X cộng X bình phương. Bốn, nhầm tọa độ theo cơ sở B với vector hệ số của p theo cơ sở chính tắc, là ba, hai, trừ một." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 4", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\mathcal B$ là cơ sở của $\mathbb R_2[X]$ (ma trận tọa độ tam giác, đường chéo 1) và $p_{\mathcal B}=(1,3,-1)$.</div><div class="callout">Ba cách: đồng nhất hệ số · hiệu liên tiếp · $P^{-1}p$ — cùng một đáp số.</div>`,
            say: "Tóm tắt bài bổ sung bốn. Hệ một, một cộng X, một cộng X cộng X bình phương là cơ sở của R hai của X, vì ma trận tọa độ là tam giác với đường chéo toàn một. Tọa độ của p bằng ba cộng hai X trừ X bình phương theo cơ sở này là một, ba, trừ một. Ba cách là đồng nhất hệ số, hiệu liên tiếp và ma trận nghịch đảo, cùng cho một đáp số." },
          { html: R`<div class="callout">🎯 Đề thi: ① đổi đa thức sang vector hệ số ② ma trận tam giác, đường chéo 1 ⇒ cơ sở ③ đồng nhất hệ số <b>từ bậc cao xuống</b> ④ thử lại bằng $X=0$, $X=1$ hoặc công thức $(a_0-a_1,\ a_1-a_2,\ a_2)$.</div>`,
            say: "Chiến lược khi thi. Một, đổi đa thức sang vector hệ số. Hai, nhận ra ma trận tam giác với đường chéo bằng một, kết luận cơ sở. Ba, đồng nhất hệ số từ bậc cao xuống bậc thấp để có tọa độ. Bốn, thử lại bằng cách thay X bằng không, X bằng một, hoặc dùng công thức hiệu liên tiếp. Em nên tự làm lại bài này mà không xem video, rồi thử đổi đa thức p để luyện thêm." }
        ]}
      ]}
    ]
  };
})();
