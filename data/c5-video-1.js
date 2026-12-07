/* =========================================================
   CHƯƠNG 5 — VIDEO BÀI GIẢNG 1: ĐỊNH THỨC (mục 1.1 – 1.5)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[5];
  C.videos.push({
    id: "bg1", title: "1. Định thức — hoán vị, nghịch thế, ký số, định nghĩa", icon: "🔀",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Vì sao cần định thức?", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Chương V. Định thức</h3><div class="chips"><span class="chip c1">1. Định thức</span><span class="chip c2">2. Tính chất</span><span class="chip c3">3. Cách tính</span><span class="chip c4">4. Ứng dụng</span></div><div class="callout">🎯 Mỗi ma trận vuông ↦ <b>một con số</b> chứa nhiều thông tin: khả nghịch hay không, thể tích, hướng…</div>`,
            say: "Chào em, chào mừng em đến với chương năm, chương cuối cùng của học phần: Định thức. Với mỗi ma trận vuông, ta gắn cho nó một con số gọi là định thức. Con số này nhỏ gọn nhưng chứa rất nhiều thông tin: ma trận có khả nghịch hay không, hệ phương trình có nghiệm duy nhất hay không, phép biến đổi phóng to thể tích bao nhiêu lần và có lật hình hay không. Chương gồm bốn mục: định nghĩa, tính chất, cách tính và ứng dụng. Video hôm nay là mục một." },
          { html: R`<div class="two"><div class="box ex"><span class="lbl">Lớp 10</span>Hệ $\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}$: $D=a_1b_2-a_2b_1$</div><div class="box ex"><span class="lbl">Chương I</span>Tích hỗn tạp $(\vec u,\vec v,\vec w)$ = thể tích có hướng</div></div><div class="callout">💡 Cả hai đều là <b>định thức</b>: cấp 2 và cấp 3. Chương này định nghĩa cho <b>mọi cấp $n$</b>.</div>`,
            say: "Thật ra em đã gặp định thức từ trước. Ở lớp mười, khi giải hệ hai phương trình hai ẩn bằng định thức, em tính D bằng a một b hai trừ a hai b một. Ở chương một, tích hỗn tạp của ba vectơ cho thể tích có hướng của hình hộp. Đó chính là định thức cấp hai và cấp ba. Câu hỏi của chương này là: định thức cấp bốn, cấp năm, cấp n được định nghĩa thế nào để vẫn giữ được các tính chất đẹp đó?" },
          { html: R`<div class="chips"><span class="chip c1">1.1 Hoán vị</span><span class="chip c2">1.2 Nghịch thế</span><span class="chip c3">1.3 Ký số</span><span class="chip c4">1.4 Định thức của ma trận</span><span class="chip c5">1.5 Định thức của hệ vector</span></div><div class="callout">🧭 Lộ trình: hoán vị → đếm nghịch thế → dấu $\pm$ → cộng $n!$ hạng tử có dấu.</div>`,
            say: "Video hôm nay có năm mục nhỏ. Một chấm một: hoán vị, tức các cách sắp xếp lại các số một đến n. Một chấm hai: nghịch thế, tức các cặp số bị đảo thứ tự. Một chấm ba: ký số, cho mỗi hoán vị một dấu cộng hay trừ. Một chấm bốn: định nghĩa định thức của ma trận. Một chấm năm: định thức của một hệ vectơ. Em chuẩn bị giấy bút nhé, cuối mỗi mục đều có bài luyện tập." }
        ]}
      ]},

      /* ================= 1.1 HOÁN VỊ ================= */
      { sec: "1.1", title: "Hoán vị", scenes: [
        { title: "Xếp chỗ ngồi", kind: "hook", steps: [
          { html: R`<h3>Ba bạn An, Bình, Chi xếp vào 3 ghế</h3><div class="big">$123,\ 132,\ 213,\ 231,\ 312,\ 321$</div><div class="callout">Có $3!=6$ cách — mỗi cách là một <b>hoán vị</b>.</div>`,
            say: "Bắt đầu bằng một bài toán đếm quen thuộc ở lớp mười một. Ba bạn An, Bình, Chi được đánh số một, hai, ba, xếp vào ba chiếc ghế. Có bao nhiêu cách? Ghế thứ nhất có ba lựa chọn, ghế thứ hai còn hai, ghế thứ ba còn một: ba nhân hai nhân một bằng sáu cách. Liệt kê ra: một hai ba, một ba hai, hai một ba, hai ba một, ba một hai, ba hai một. Mỗi cách sắp xếp như vậy gọi là một hoán vị." },
          { html: R`<div class="box q"><span class="lbl">Câu hỏi</span>Viết cách xếp $2\,3\,1$ thành một <b>ánh xạ</b>: ghế 1 → bạn số mấy? ghế 2 → ? ghế 3 → ?</div>`,
            say: "Hãy nhìn một cách sắp xếp, ví dụ hai, ba, một, như một ánh xạ: ghế một được gán bạn số hai, ghế hai được gán bạn số ba, ghế ba được gán bạn số một. Mỗi ghế có đúng một bạn, mỗi bạn ngồi đúng một ghế. Vậy đây là một song ánh từ tập một hai ba vào chính nó. Đó chính là định nghĩa chính xác của hoán vị." }
        ]},
        { title: "Gợi nhớ: song ánh, nhóm", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương 0</span><b>Song ánh</b> = đơn ánh + toàn ánh, có ánh xạ ngược. <b>Nhóm</b>: tập có phép toán kết hợp, có phần tử trung hòa, mọi phần tử có nghịch đảo.</div><div class="box"><span class="lbl">🔁 Lớp 11</span>Số hoán vị của $n$ phần tử: $P_n=n!$.</div>`,
            say: "Gợi nhớ chương không. Song ánh là ánh xạ vừa đơn ánh vừa toàn ánh, và nó có ánh xạ ngược. Một nhóm là một tập có phép toán kết hợp, có phần tử trung hòa, và mọi phần tử có nghịch đảo. Gợi nhớ lớp mười một: số hoán vị của n phần tử bằng n giai thừa. Hai kiến thức này ghép lại cho ta mục một chấm một." }
        ]},
        { title: "Định nghĩa 1.1", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">1.1 Hoán vị</span>$J_n=\{1,\dots,n\}$. Song ánh $\sigma:J_n\to J_n$ là một <b>phép hoán vị</b>, viết $\begin{pmatrix}1&2&\cdots&n\\\sigma(1)&\sigma(2)&\cdots&\sigma(n)\end{pmatrix}$ hay gọn $\sigma(1)\sigma(2)\cdots\sigma(n)$. $\mathcal S_n$: tập mọi hoán vị. <b>Chuyển vị</b>: hoán vị chỉ đổi chỗ 2 phần tử.</div>`,
            say: "Định nghĩa một chấm một. Ký hiệu J n là tập các số từ một đến n. Một song ánh sigma từ J n vào J n gọi là một phép hoán vị. Ta viết nó thành bảng hai dòng: dòng trên là một, hai, đến n, dòng dưới là sigma của một, sigma của hai, đến sigma của n. Cho gọn, ta chỉ viết dòng dưới. Tập mọi hoán vị ký hiệu là S n. Một chuyển vị là một hoán vị chỉ đổi chỗ đúng hai phần tử, giữ nguyên các phần tử còn lại." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề</span>(i) $|\mathcal S_n|=n!$ &nbsp; (ii) $\mathcal S_n$ là <b>nhóm</b> với phép hợp &nbsp; (iii) chuyển vị $\tau$ có $\tau^{-1}=\tau$ &nbsp; (iv) mọi hoán vị là hợp của hữu hạn chuyển vị.</div><div class="box ex"><span class="lbl">Ví dụ (iv)</span>$3\,1\,2$: từ $1\,2\,3$ đổi chỗ $1\leftrightarrow3$ được $3\,2\,1$, rồi đổi chỗ $2\leftrightarrow1$ được $3\,1\,2$.</div>`,
            say: "Mệnh đề gồm bốn ý. Một: S n có n giai thừa phần tử. Hai: S n là một nhóm với phép hợp ánh xạ, vì hợp của hai song ánh là song ánh, và nghịch đảo của song ánh là song ánh. Ba: chuyển vị là nghịch đảo của chính nó, đổi chỗ hai lần thì về như cũ. Bốn: mọi hoán vị đều thu được bằng cách đổi chỗ từng cặp một vài lần. Ví dụ hoán vị ba một hai: từ một hai ba, đổi chỗ một với ba được ba hai một, rồi đổi chỗ hai với một được ba một hai." }
        ]},
        { title: "Tóm tắt 1.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>Hoán vị = song ánh $J_n\to J_n$ = một cách sắp xếp $1,\dots,n$.</li><li>$|\mathcal S_n|=n!$; $\mathcal S_n$ là nhóm.</li><li>Chuyển vị: đổi chỗ 2 phần tử; mọi hoán vị là hợp các chuyển vị.</li></ul></div>`,
            say: "Tóm tắt mục một chấm một. Hoán vị là một song ánh từ tập một đến n vào chính nó, hay đơn giản là một cách sắp xếp lại các số một đến n. Có n giai thừa hoán vị, và chúng lập thành một nhóm. Chuyển vị là hoán vị đổi chỗ hai phần tử, và mọi hoán vị đều là hợp của các chuyển vị." }
        ]},
        { title: "Luyện tập: liệt kê hoán vị", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Luyện tập</span>a) $\mathcal S_4$ có bao nhiêu phần tử? b) Viết $\sigma=2\,3\,1$ dưới dạng bảng hai dòng và tìm $\sigma^{-1}$.</div>`,
            say: "Luyện tập. Câu a: S bốn có bao nhiêu phần tử? Câu b: viết hoán vị hai ba một dưới dạng bảng hai dòng và tìm hoán vị ngược của nó. Em dừng lại tự làm trước nhé.", wait: 40 },
          { html: R`<div class="step"><b class="n">a)</b><span>$|\mathcal S_4|=4!=24$.</span></div><div class="step"><b class="n">b)</b><span>$\sigma=\begin{pmatrix}1&2&3\\2&3&1\end{pmatrix}$: $1\mapsto2$, $2\mapsto3$, $3\mapsto1$. Đảo chiều mũi tên: $2\mapsto1$, $3\mapsto2$, $1\mapsto3$ ⇒ $\sigma^{-1}=\begin{pmatrix}1&2&3\\3&1&2\end{pmatrix}=3\,1\,2$.</span></div>`,
            say: "Lời giải. Câu a: bốn giai thừa bằng hai mươi bốn. Câu b: sigma biến một thành hai, hai thành ba, ba thành một. Muốn tìm sigma ngược, ta đảo chiều các mũi tên: hai về một, ba về hai, một về ba. Sắp lại theo thứ tự một, hai, ba ở dòng trên: sigma ngược của một là ba, của hai là một, của ba là hai. Vậy sigma ngược là ba một hai. Kiểm tra: hợp hai hoán vị này ra hoán vị đồng nhất." }
        ]}
      ]},

      /* ================= 1.2 NGHỊCH THẾ ================= */
      { sec: "1.2", title: "Nghịch thế", scenes: [
        { title: "Xếp hàng theo chiều cao", kind: "hook", steps: [
          { html: R`<h3>Xếp hàng sai thứ tự</h3><div class="big">$3\ \ 1\ \ 4\ \ 2$</div><div class="callout">Cô giáo muốn hàng tăng dần $1\,2\,3\,4$. Có bao nhiêu <b>cặp bạn đứng sai</b> (bạn cao hơn đứng trước bạn thấp hơn)?</div>`,
            say: "Ví dụ mở đầu. Bốn bạn có chiều cao xếp hạng một, hai, ba, bốn đang đứng thành hàng theo thứ tự ba, một, bốn, hai. Cô giáo muốn hàng tăng dần. Câu hỏi: có bao nhiêu cặp bạn đang đứng sai, tức bạn cao hơn lại đứng trước bạn thấp hơn? Đếm thử: bạn ba đứng trước bạn một và bạn hai, sai hai cặp. Bạn bốn đứng trước bạn hai, sai một cặp. Tổng cộng ba cặp sai. Số cặp sai này đo mức độ lộn xộn của hàng." }
        ]},
        { title: "Gợi nhớ: đếm cặp", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 11</span>Số cặp không thứ tự chọn từ $n$ phần tử: $\binom n2=\dfrac{n(n-1)}2$. Ví dụ $n=4$: $6$ cặp.</div>`,
            say: "Gợi nhớ tổ hợp lớp mười một: số cách chọn hai phần tử từ n phần tử là n nhân n trừ một chia hai. Với bốn bạn, có sáu cặp. Mỗi cặp hoặc đứng đúng thứ tự, hoặc đứng sai. Vậy số cặp sai nằm trong khoảng từ không đến sáu." }
        ]},
        { title: "Định nghĩa 1.2", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">1.2 Nghịch thế</span>Cho $\sigma\in\mathcal S_n$. Cặp $(\sigma(i),\sigma(j))$ là một <b>nghịch thế</b> nếu $i\lt j$ và $\sigma(i)>\sigma(j)$ — số đứng trước lớn hơn số đứng sau.</div><div data-widget="perm" data-p="3 1 4 2"></div>`,
            say: "Định nghĩa một chấm hai. Cho hoán vị sigma. Một cặp sigma i, sigma j gọi là một nghịch thế nếu i nhỏ hơn j nhưng sigma i lớn hơn sigma j, tức là số đứng trước lại lớn hơn số đứng sau. Với hoán vị ba một bốn hai, ta có ba nghịch thế: ba với một, ba với hai, bốn với hai, đúng như ba cặp bạn đứng sai trong ví dụ mở đầu." },
          { html: R`<div class="box tip"><span class="lbl">Cách đếm</span>Với mỗi số, đếm các số <b>nhỏ hơn nó đứng sau nó</b>, rồi cộng lại. $3\,1\,4\,2$: $2+0+1+0=3$.</div><div class="two"><div class="box ex">$1\,2\,\cdots\,n$: $0$ nghịch thế</div><div class="box ex">$n\,\cdots\,2\,1$: $\binom n2$ nghịch thế</div></div>`,
            say: "Cách đếm có hệ thống: đi từ trái sang phải, với mỗi số, đếm xem phía sau nó có bao nhiêu số nhỏ hơn nó, rồi cộng lại. Với ba một bốn hai: số ba có hai số nhỏ hơn phía sau, số một có không, số bốn có một, số hai có không, tổng là ba. Hai trường hợp đặc biệt: hoán vị đồng nhất không có nghịch thế nào, còn hoán vị đảo ngược hoàn toàn thì mọi cặp đều là nghịch thế, tức có n nhân n trừ một chia hai nghịch thế." }
        ]},
        { title: "Tóm tắt 1.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>Nghịch thế = cặp (số trước, số sau) mà số trước lớn hơn. Đếm: mỗi số → số các số nhỏ hơn đứng sau. Tối đa $\binom n2$.</div>`,
            say: "Tóm tắt mục một chấm hai: nghịch thế là một cặp số bị đảo thứ tự. Để đếm, với mỗi số ta đếm các số nhỏ hơn đứng sau nó rồi cộng lại. Số nghịch thế ít nhất là không, nhiều nhất là n nhân n trừ một chia hai." }
        ]},
        { title: "Luyện tập dạng 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 1</span>Đếm số nghịch thế của a) $2\,4\,1\,3$; b) $5\,3\,1\,4\,2$.</div>`,
            say: "Luyện dạng một. Đếm số nghịch thế của hai hoán vị: hai bốn một ba, và năm ba một bốn hai. Em dừng lại làm thử nhé.", wait: 45 },
          { html: R`<div class="step"><b class="n">a)</b><span>$2$: $\{1\}$ → 1; $4$: $\{1,3\}$ → 2; $1$: 0; $3$: 0. Tổng $3$.</span></div><div class="step"><b class="n">b)</b><span>$5$: $\{3,1,4,2\}$ → 4; $3$: $\{1,2\}$ → 2; $1$: 0; $4$: $\{2\}$ → 1; $2$: 0. Tổng $7$.</span></div>`,
            say: "Lời giải câu a: số hai có một số nhỏ hơn phía sau là số một; số bốn có hai số nhỏ hơn phía sau là một và ba; số một và số ba không có. Tổng ba nghịch thế. Câu b: số năm lớn hơn cả bốn số phía sau, được bốn; số ba lớn hơn một và hai, được hai; số một được không; số bốn lớn hơn hai, được một; tổng là bảy nghịch thế." }
        ]}
      ]},

      /* ================= 1.3 KÝ SỐ ================= */
      { sec: "1.3", title: "Ký số", scenes: [
        { title: "Chẵn hay lẻ?", kind: "hook", steps: [
          { html: R`<h3>Trò chơi đổi chỗ</h3><div class="callout">Từ $1\,2\,3\,4$, mỗi lượt được <b>đổi chỗ hai số bất kỳ</b>. Có thể đến $3\,1\,4\,2$ sau đúng <b>2 lượt</b> không? Sau <b>3 lượt</b> thì sao?</div>`,
            say: "Một trò chơi nhỏ. Bắt đầu từ một hai ba bốn, mỗi lượt em được đổi chỗ hai số bất kỳ. Hỏi có thể đến được ba một bốn hai sau đúng hai lượt không? Sau đúng ba lượt thì sao? Em sẽ thấy câu trả lời phụ thuộc vào tính chẵn lẻ của số nghịch thế, và đó là ý tưởng của ký số." }
        ]},
        { title: "Gợi nhớ: lũy thừa của −1", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 6 – 10</span>$(-1)^k=+1$ nếu $k$ chẵn, $-1$ nếu $k$ lẻ; $(-1)^{a}(-1)^{b}=(-1)^{a+b}$; $(-1)^{a+2b}=(-1)^a$.</div>`,
            say: "Gợi nhớ: trừ một mũ k bằng cộng một khi k chẵn, bằng trừ một khi k lẻ. Tích của trừ một mũ a và trừ một mũ b bằng trừ một mũ a cộng b. Và cộng thêm một số chẵn vào số mũ không làm thay đổi kết quả. Ba điều này là tất cả những gì ta cần để làm việc với ký số." }
        ]},
        { title: "Định nghĩa 1.3 và tính chất", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">1.3 Ký số</span>$$\epsilon(\sigma)=(-1)^{\text{số nghịch thế của }\sigma}=\prod_{i\lt j}\frac{\sigma(j)-\sigma(i)}{j-i}.$$ $\epsilon=+1$: hoán vị <b>chẵn</b>; $\epsilon=-1$: hoán vị <b>lẻ</b>.</div>`,
            say: "Định nghĩa một chấm ba. Ký số của hoán vị sigma, ký hiệu epsilon sigma, bằng trừ một mũ số nghịch thế. Nếu số nghịch thế chẵn, ký số bằng cộng một và ta gọi là hoán vị chẵn. Nếu lẻ, ký số bằng trừ một, hoán vị lẻ. Giáo trình còn cho một công thức tích: tích các thương sigma j trừ sigma i chia cho j trừ i, mỗi nghịch thế đóng góp đúng một dấu trừ." },
          { html: R`<div class="box thm"><span class="lbl">Tính chất</span>(i) Chuyển vị $\tau$: $\epsilon(\tau)=-1$. (ii) $\epsilon(\sigma\circ\sigma')=\epsilon(\sigma)\epsilon(\sigma')$, $\epsilon(\mathrm{id})=1$, $\epsilon(\sigma^{-1})=\epsilon(\sigma)$.</div><div class="callout">⇒ Mỗi lần đổi chỗ hai số, tính chẵn lẻ <b>đảo</b>. $3\,1\,4\,2$ lẻ ⇒ chỉ đến được sau một số <b>lẻ</b> lượt.</div>`,
            say: "Hai tính chất quan trọng. Thứ nhất: mọi chuyển vị đều là hoán vị lẻ. Thứ hai: ký số của hợp bằng tích các ký số, ký số của hoán vị đồng nhất bằng một, ký số của hoán vị ngược bằng ký số của chính nó. Hệ quả: mỗi lần đổi chỗ hai số, ký số nhân với trừ một, tức tính chẵn lẻ bị đảo. Trở lại trò chơi: ba một bốn hai là hoán vị lẻ, nên chỉ đến được sau một số lẻ lượt. Hai lượt là không thể, ba lượt thì được." }
        ]},
        { title: "Chứng minh tính chất", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">(i) Chuyển vị $p\leftrightarrow q$ ($p\lt q$)</span>$1\cdots\underline{q}\ (p+1)\cdots(q-1)\ \underline{p}\cdots n$. Nghịch thế: $q$ với $p+1,\dots,q-1,p$: $(q-p)$ cặp; $p+1,\dots,q-1$ với $p$: $(q-p-1)$ cặp. Tổng $2(q-p)-1$ — <b>lẻ</b>.</div>`,
            say: "Chứng minh ý một. Chuyển vị đổi chỗ p và q, với p nhỏ hơn q. Dãy số trở thành: một, đến q ở vị trí p, rồi p cộng một đến q trừ một, rồi p ở vị trí q, rồi phần còn lại. Số q lớn hơn tất cả các số đứng sau nó từ p cộng một đến q trừ một và cả p: có q trừ p nghịch thế. Các số từ p cộng một đến q trừ một đều lớn hơn p đứng sau chúng: thêm q trừ p trừ một nghịch thế. Tổng là hai lần q trừ p, trừ một: một số lẻ. Vậy ký số bằng trừ một." },
          { html: R`<div class="box pf"><span class="lbl">(ii) Ý chứng minh</span>Chia các cặp $i\lt j$ thành 3 loại $N_1,N_2,N_3$ theo việc $\sigma'$ và $\sigma\circ\sigma'$ có đảo thứ tự hay không. Số nghịch thế: $\sigma'$: $N_2+N_3$; $\sigma$: $N_1+N_2$; $\sigma\circ\sigma'$: $N_1+N_3$. Vì $(N_2+N_3)+(N_1+N_2)=(N_1+N_3)+2N_2$ ⇒ $\epsilon(\sigma)\epsilon(\sigma')=\epsilon(\sigma\circ\sigma')$.</div>`,
            say: "Ý tưởng chứng minh ý hai. Giáo trình chia các cặp chỉ số i nhỏ hơn j thành ba loại N một, N hai, N ba, tùy theo sigma phẩy có đảo thứ tự cặp đó không, và hợp sigma với sigma phẩy có đảo không. Đếm ra: số nghịch thế của sigma phẩy là N hai cộng N ba, của sigma là N một cộng N hai, của hợp là N một cộng N ba. Cộng hai số đầu được số thứ ba cộng thêm hai lần N hai, một số chẵn. Vì vậy trừ một mũ hai số đầu nhân lại bằng trừ một mũ số thứ ba, tức ký số của hợp bằng tích các ký số." }
        ]},
        { title: "Tóm tắt 1.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>$\epsilon(\sigma)=(-1)^{\#\text{nghịch thế}}$.</li><li>Chuyển vị: $\epsilon=-1$; đổi chỗ hai số ⇒ đổi dấu.</li><li>$\epsilon(\sigma\circ\sigma')=\epsilon(\sigma)\epsilon(\sigma')$, $\epsilon(\sigma^{-1})=\epsilon(\sigma)$.</li></ul></div>`,
            say: "Tóm tắt mục một chấm ba. Ký số bằng trừ một mũ số nghịch thế. Mọi chuyển vị có ký số trừ một, nên mỗi lần đổi chỗ hai số thì ký số đổi dấu. Ký số của hợp bằng tích các ký số. Tính chất đổi dấu này sẽ trở thành tính chất quan trọng nhất của định thức: đổi chỗ hai cột thì định thức đổi dấu." }
        ]},
        { title: "Luyện tập dạng 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 1</span>a) Tính $\epsilon(2\,4\,1\,5\,3)$. b) Hoán vị $4\,3\,2\,1$ chẵn hay lẻ? c) $\sigma$ lẻ, $\sigma'$ lẻ thì $\sigma\circ\sigma'$ chẵn hay lẻ?</div>`,
            say: "Luyện tập. Câu a: tính ký số của hai bốn một năm ba. Câu b: hoán vị bốn ba hai một chẵn hay lẻ? Câu c: hợp của hai hoán vị lẻ là chẵn hay lẻ? Em dừng lại suy nghĩ nhé.", wait: 45 },
          { html: R`<div class="step"><b class="n">a)</b><span>$1+2+0+1+0=4$ nghịch thế ⇒ $\epsilon=+1$.</span></div><div class="step"><b class="n">b)</b><span>Mọi cặp đều đảo: $\binom42=6$ ⇒ chẵn, $\epsilon=+1$ (dù trông “ngược hẳn”!).</span></div><div class="step"><b class="n">c)</b><span>$(-1)(-1)=+1$ ⇒ chẵn.</span></div>`,
            say: "Lời giải. Câu a: số hai được một, số bốn được hai, số một được không, số năm được một, số ba được không, tổng bốn nghịch thế, chẵn, ký số cộng một. Câu b: hoán vị đảo ngược hoàn toàn có mọi cặp đều là nghịch thế, sáu cặp, là số chẵn, nên ký số cộng một. Đây là cái bẫy: trông nó ngược hẳn nhưng lại là hoán vị chẵn. Câu c: trừ một nhân trừ một bằng cộng một, hợp là hoán vị chẵn." }
        ]}
      ]},

      /* ================= 1.4 ĐỊNH THỨC CỦA MA TRẬN ================= */
      { sec: "1.4", title: "Định thức của ma trận", scenes: [
        { title: "Định thức cấp 2 ở lớp 10", kind: "hook", steps: [
          { html: R`<h3>Hệ hai ẩn và định thức $D$</h3><div class="box ex">$\begin{cases}2x+3y=8\\x-y=-1\end{cases}$: $D=\begin{vmatrix}2&3\\1&-1\end{vmatrix}=2\cdot(-1)-3\cdot1=-5$, $D_x=\begin{vmatrix}8&3\\-1&-1\end{vmatrix}=-5$, $D_y=\begin{vmatrix}2&8\\1&-1\end{vmatrix}=-10$ ⇒ $x=1$, $y=2$.</div>`,
            say: "Ví dụ mở đầu là phương pháp định thức giải hệ hai ẩn. Hệ hai x cộng ba y bằng tám, x trừ y bằng trừ một. Định thức D bằng hai nhân trừ một trừ ba nhân một bằng trừ năm. D x bằng trừ năm, D y bằng trừ mười. Suy ra x bằng một, y bằng hai. Em để ý định thức cấp hai gồm hai hạng tử: a một một a hai hai mang dấu cộng, a một hai a hai một mang dấu trừ." },
          { html: R`<div class="box q"><span class="lbl">Quan sát</span>$a_{11}a_{22}$ ↔ hoán vị $1\,2$ (chẵn, dấu $+$); $\ a_{21}a_{12}$ ↔ hoán vị $2\,1$ (lẻ, dấu $-$).</div>`,
            say: "Quan sát kỹ: viết mỗi hạng tử theo thứ tự cột một, cột hai. Hạng tử a một một a hai hai có chỉ số dòng là một, hai: hoán vị đồng nhất, chẵn, mang dấu cộng. Hạng tử a hai một a một hai có chỉ số dòng là hai, một: một chuyển vị, lẻ, mang dấu trừ. Vậy dấu của mỗi hạng tử chính là ký số của hoán vị các chỉ số dòng. Đây là chìa khóa để định nghĩa định thức cấp n." }
        ]},
        { title: "Gợi nhớ: ma trận vuông", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II</span>$A=(a_{ij})\in Mat_K(n)$: $a_{ij}$ ở <b>dòng $i$, cột $j$</b>. Cột $j$: $a_j={}^t(a_{1j},\dots,a_{nj})$. Ma trận tam giác trên: $a_{ij}=0$ khi $i>j$.</div>`,
            say: "Gợi nhớ chương hai. Ma trận vuông cấp n có phần tử a i j nằm ở dòng i, cột j. Chỉ số thứ nhất là dòng, chỉ số thứ hai là cột. Cột thứ j là một vectơ cột gồm a một j đến a n j. Ma trận tam giác trên là ma trận có mọi phần tử nằm dưới đường chéo bằng không." }
        ]},
        { title: "Định nghĩa 1.4", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">1.4 Định thức</span>$$\det A=\begin{vmatrix}a_{11}&\cdots&a_{1n}\\\vdots&&\vdots\\a_{n1}&\cdots&a_{nn}\end{vmatrix}=\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)\,a_{\sigma(1)1}a_{\sigma(2)2}\cdots a_{\sigma(n)n}.$$</div>`,
            say: "Định nghĩa một chấm bốn. Định thức của ma trận vuông A cấp n là tổng, chạy trên mọi hoán vị sigma trong S n, của ký số sigma nhân với tích a sigma một một, a sigma hai hai, cho đến a sigma n n. Nói bằng lời: từ cột một chọn phần tử ở dòng sigma một, từ cột hai chọn phần tử ở dòng sigma hai, và cứ thế. Vì sigma là song ánh, các dòng được chọn đều khác nhau. Nhân chúng lại và gắn dấu bằng ký số." },
          { html: R`<div class="box thm"><span class="lbl">Nhận xét</span>Có $n!$ hạng tử; mỗi hạng tử là tích $n$ phần tử <b>không cùng dòng, không cùng cột</b>. Cấp 3: $3!=6$ hạng tử — quy tắc <b>Sarrus</b>:</div><div class="big" style="font-size:16px">$a_{11}a_{22}a_{33}+a_{21}a_{32}a_{13}+a_{31}a_{12}a_{23}-a_{13}a_{22}a_{31}-a_{23}a_{32}a_{11}-a_{33}a_{12}a_{21}$</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 67)</span>Số hạng thứ hai in $a_{21}a_{31}a_{13}$ (hai phần tử cùng cột 1 — vô lý). Đúng là $a_{21}a_{32}a_{13}$.</div>`,
            say: "Nhận xét: tổng có n giai thừa hạng tử, mỗi hạng tử là tích của n phần tử không cùng dòng, không cùng cột. Với cấp ba có sáu hạng tử, nhớ bằng quy tắc Sarrus: ba tích theo đường chéo xuôi mang dấu cộng, ba tích theo đường chéo ngược mang dấu trừ. Lưu ý giáo trình trang sáu mươi bảy in nhầm số hạng thứ hai thành a hai một a ba một a một ba, có hai phần tử cùng cột một, không thể là hạng tử. Đúng phải là a hai một a ba hai a một ba." },
          { html: R`<div class="box thm"><span class="lbl">Ma trận tam giác</span>$$\begin{vmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\0&a_{22}&\cdots&a_{2n}\\\vdots&&\ddots&\vdots\\0&\cdots&0&a_{nn}\end{vmatrix}=a_{11}a_{22}\cdots a_{nn}.$$ <i>Vì sao:</i> cột 1 chỉ có $a_{11}$ khác 0 ⇒ $\sigma(1)=1$; cột 2 còn $a_{22}$ ⇒ $\sigma(2)=2$; … chỉ còn hạng tử $\sigma=\mathrm{id}$.</div>`,
            say: "Một trường hợp rất quan trọng: định thức của ma trận tam giác trên bằng tích các phần tử trên đường chéo. Vì sao? Ở cột một, chỉ có a một một có thể khác không, nên hạng tử khác không phải có sigma một bằng một. Ở cột hai, dòng một đã dùng rồi, chỉ còn a hai hai, nên sigma hai bằng hai. Cứ thế, chỉ còn đúng một hạng tử ứng với hoán vị đồng nhất, mang dấu cộng. Tính chất này là nền tảng của cách tính định thức bằng khử Gauss ở mục ba." }
        ]},
        { title: "Tóm tắt 1.4", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>$\det A=\sum_\sigma\epsilon(\sigma)a_{\sigma(1)1}\cdots a_{\sigma(n)n}$ — $n!$ hạng tử.</li><li>Cấp 2: $ad-bc$; cấp 3: Sarrus (chỉ cấp 3!).</li><li>Tam giác: tích đường chéo.</li></ul></div>`,
            say: "Tóm tắt mục một chấm bốn. Định thức là tổng n giai thừa hạng tử có dấu. Cấp hai là a d trừ b c. Cấp ba dùng quy tắc Sarrus, nhưng nhớ Sarrus chỉ dùng cho cấp ba. Ma trận tam giác có định thức bằng tích đường chéo." }
        ]},
        { title: "Luyện tập dạng 1, 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 2 — Bài 1</span>Tính $\begin{vmatrix}-1&1&-1\\2&1&0\\0&1&3\end{vmatrix}$. &nbsp; <span class="lbl">Dạng 1</span> Hạng tử $a_{31}a_{12}a_{43}a_{24}$ của định thức cấp 4 mang dấu gì?</div>`,
            say: "Luyện tập. Thứ nhất, bài một trong giáo trình: tính định thức cấp ba trừ một, một, trừ một; hai, một, không; không, một, ba. Thứ hai, dạng một: hạng tử a ba một a một hai a bốn ba a hai bốn của định thức cấp bốn mang dấu gì? Em dừng lại làm thử.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Xuôi: $(-1)(1)(3)+(1)(0)(0)+(-1)(2)(1)=-3+0-2=-5$.</span></div><div class="step"><b class="n">2</b><span>Ngược: $(-1)(1)(0)+(-1)(0)(1)+(1)(2)(3)=6$.</span></div><div class="step"><b class="n">3</b><span>$\det=-5-6=-11$.</span></div>`,
            say: "Lời giải bài một, theo Sarrus. Ba đường chéo xuôi: trừ một nhân một nhân ba bằng trừ ba; một nhân không nhân không bằng không; trừ một nhân hai nhân một bằng trừ hai. Cộng lại được trừ năm. Ba đường chéo ngược: trừ một nhân một nhân không bằng không; trừ một nhân không nhân một bằng không; một nhân hai nhân ba bằng sáu. Định thức bằng trừ năm trừ sáu bằng trừ mười một." },
          { html: R`<div class="step"><b class="n">4</b><span>Sắp theo cột $1,2,3,4$: dòng lần lượt $3,1,4,2$ ⇒ $\sigma=3\,1\,4\,2$, có 3 nghịch thế ⇒ dấu $-$.</span></div><div class="callout">Hạng tử là $-a_{31}a_{12}a_{43}a_{24}$.</div>`,
            say: "Câu thứ hai. Các thừa số đã sắp theo cột một, hai, ba, bốn, và chỉ số dòng lần lượt là ba, một, bốn, hai. Vậy hoán vị là ba một bốn hai, có ba nghịch thế, là hoán vị lẻ. Hạng tử này mang dấu trừ." }
        ]}
      ]},

      /* ================= 1.5 ĐỊNH THỨC CỦA HỆ VECTOR ================= */
      { sec: "1.5", title: "Định thức của một hệ vector", scenes: [
        { title: "Tích hỗn tạp ở Chương I", kind: "hook", steps: [
          { html: R`<h3>Ba vector trong không gian</h3><div class="box ex">$\vec u=(1,0,1)$, $\vec v=(1,1,0)$, $\vec w=(0,1,1)$: $(\vec u,\vec v,\vec w)=\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}=2$ ⇒ thể tích hình hộp bằng 2.</div>`,
            say: "Nhớ lại chương một. Với ba vectơ u bằng một, không, một; v bằng một, một, không; w bằng không, một, một, tích hỗn tạp chính là định thức cấp ba có các cột là tọa độ của ba vectơ, bằng hai. Trị tuyệt đối của nó là thể tích hình hộp dựng trên ba vectơ. Như vậy định thức không chỉ là con số của ma trận, mà còn là con số của một hệ vectơ." }
        ]},
        { title: "Gợi nhớ: vector cột", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II, III</span>Ma trận $A=(a_1\ a_2\ \cdots\ a_n)$ ghép từ $n$ vector cột $a_j\in K^n$. Ngược lại mỗi hệ $n$ vector của $K^n$ cho một ma trận vuông.</div>`,
            say: "Gợi nhớ: một ma trận vuông cấp n có thể xem như được ghép từ n vectơ cột a một đến a n trong K mũ n. Ngược lại, cho n vectơ trong K mũ n, xếp chúng thành các cột ta được một ma trận vuông." }
        ]},
        { title: "Định nghĩa 1.5", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">1.5</span>Với $a_1,\dots,a_n\in K^n$ (cột $a_j={}^t(a_{1j},\dots,a_{nj})$): $$\det(a_1,\dots,a_n)=\sum_{\sigma\in\mathcal S_n}\epsilon(\sigma)a_{\sigma(1)1}\cdots a_{\sigma(n)n}=\det(a_1\ \cdots\ a_n).$$</div><div class="callout">Quan điểm “hàm của $n$ cột” sẽ giúp phát biểu gọn các tính chất ở mục 2: tuyến tính theo từng cột, đổi chỗ cột thì đổi dấu.</div>`,
            say: "Định nghĩa một chấm năm. Định thức của hệ n vectơ a một đến a n trong K mũ n là định thức của ma trận có các cột là các vectơ đó. Công thức hoàn toàn giống định nghĩa một chấm bốn. Ý nghĩa của cách nhìn này: ta xem định thức như một hàm của n biến, mỗi biến là một vectơ cột. Ở mục hai, ta sẽ thấy hàm này tuyến tính theo từng cột và đổi dấu khi đổi chỗ hai cột." },
          { html: R`<div class="two"><div class="box ex"><span class="lbl">Cơ sở chính tắc</span>$\det(e_1,\dots,e_n)=\det I_n=1$.</div><div class="box ex"><span class="lbl">Đổi chỗ</span>$\det(e_2,e_1)=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1$.</div></div>`,
            say: "Hai ví dụ nhỏ. Định thức của cơ sở chính tắc e một đến e n là định thức của ma trận đơn vị, bằng một, vì đó là ma trận tam giác có đường chéo toàn số một. Còn định thức của e hai, e một trong mặt phẳng bằng không nhân không trừ một nhân một, bằng trừ một. Đổi thứ tự hai vectơ làm định thức đổi dấu." }
        ]},
        { title: "Tóm tắt 1.5", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>$\det(a_1,\dots,a_n)$ = định thức của ma trận có các <b>cột</b> $a_j$. $\det(e_1,\dots,e_n)=1$. Trong $\mathbb R^3$: $\det(\vec u,\vec v,\vec w)$ = tích hỗn tạp.</div>`,
            say: "Tóm tắt mục một chấm năm. Định thức của một hệ n vectơ là định thức của ma trận có các cột là các vectơ đó. Định thức của cơ sở chính tắc bằng một. Trong không gian ba chiều, nó chính là tích hỗn tạp mà em đã học ở chương một." }
        ]},
        { title: "Luyện tập dạng 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 2</span>Tính $\det(a_1,a_2,a_3)$ với $a_1=(1,2,0)$, $a_2=(0,4,0)$, $a_3=(3,5,6)$ (viết thành cột).</div>`,
            say: "Luyện tập dạng hai. Tính định thức của ba vectơ a một bằng một, hai, không; a hai bằng không, bốn, không; a ba bằng ba, năm, sáu, với các vectơ được viết thành cột. Gợi ý: viết ma trận ra rồi nhìn xem nó có đặc biệt không. Em dừng lại làm nhé.", wait: 45 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận cột: $A=\begin{pmatrix}1&0&3\\2&4&5\\0&0&6\end{pmatrix}$ — chưa tam giác.</span></div><div class="step"><b class="n">2</b><span>Sarrus: xuôi $1\cdot4\cdot6+0\cdot5\cdot0+3\cdot2\cdot0=24$; ngược $3\cdot4\cdot0+1\cdot5\cdot0+0\cdot2\cdot6=0$.</span></div><div class="step"><b class="n">3</b><span>$\det=24$. (Dòng 3 chỉ có số $6$ khác 0 — mục 3.2 sẽ cho cách tính nhanh hơn: $6\cdot\begin{vmatrix}1&0\\2&4\end{vmatrix}=6\cdot4=24$.)</span></div>`,
            say: "Lời giải. Xếp ba vectơ thành ba cột, ta được ma trận một, không, ba; hai, bốn, năm; không, không, sáu. Ma trận này chưa phải tam giác trên. Dùng Sarrus: đường chéo xuôi được hai mươi bốn cộng không cộng không; đường chéo ngược toàn bằng không. Định thức bằng hai mươi bốn. Em để ý: dòng ba chỉ có một phần tử khác không là số sáu. Ở mục ba chấm hai, ta sẽ học cách khai triển theo dòng ba: sáu nhân định thức con một, không, hai, bốn, bằng sáu nhân bốn, bằng hai mươi bốn, nhanh hơn nhiều." }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn mục 1", scenes: [
        { title: "Ôn tập", kind: "recap", steps: [
          { html: R`<table class="grid-t"><tr><th>Mục</th><th>Điều cần nhớ</th></tr><tr><td>1.1</td><td>Hoán vị = song ánh $J_n\to J_n$; $|\mathcal S_n|=n!$</td></tr><tr><td>1.2</td><td>Nghịch thế: số trước lớn hơn số sau</td></tr><tr><td>1.3</td><td>$\epsilon=(-1)^{\#\text{nghịch thế}}$; chuyển vị lẻ; $\epsilon(\sigma\sigma')=\epsilon(\sigma)\epsilon(\sigma')$</td></tr><tr><td>1.4</td><td>$\det A=\sum\epsilon(\sigma)a_{\sigma(1)1}\cdots a_{\sigma(n)n}$; Sarrus; tam giác = tích đường chéo</td></tr><tr><td>1.5</td><td>$\det(a_1,\dots,a_n)$; $\det(e_1,\dots,e_n)=1$</td></tr></table>`,
            say: "Tổng ôn mục một. Một chấm một: hoán vị là song ánh của tập một đến n, có n giai thừa hoán vị. Một chấm hai: nghịch thế là cặp số mà số trước lớn hơn số sau. Một chấm ba: ký số bằng trừ một mũ số nghịch thế, chuyển vị là lẻ, ký số của hợp bằng tích ký số. Một chấm bốn: định thức là tổng n giai thừa hạng tử có dấu, cấp ba dùng Sarrus, ma trận tam giác có định thức bằng tích đường chéo. Một chấm năm: định thức của hệ vectơ là định thức của ma trận các cột, và định thức của cơ sở chính tắc bằng một." },
          { html: R`<div class="callout">🏁 Định nghĩa bằng $n!$ hạng tử là <b>chính xác</b> nhưng <b>rất chậm</b> ($20!\approx2{,}4\cdot10^{18}$). Mục 2 tìm các tính chất để tính nhanh.</div><div class="chips"><span class="chip c1">2.1 $\det{}^tA$</span><span class="chip c2">2.2 (D1)–(D4)</span><span class="chip c3">2.3 $\det AB$</span></div>`,
            say: "Một lời kết. Định nghĩa bằng tổng n giai thừa hạng tử là chính xác, nhưng tính theo định nghĩa thì cực kỳ chậm: hai mươi giai thừa khoảng hai nhân mười mũ mười tám. Vì vậy ở video tiếp theo, mục hai, ta sẽ tìm hiểu các tính chất của định thức: định thức của chuyển vị, tính đa tuyến tính và thay phiên, định thức của tích. Nhờ chúng, việc tính định thức sẽ nhanh hơn rất nhiều. Hẹn gặp lại em." }
        ]}
      ]}
    ]
  });
})();
