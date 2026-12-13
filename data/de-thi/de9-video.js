/* BÀI TẬP MẪU — VIDEO GIẢI CHI TIẾT ĐỀ SỐ 9 (đề thi thật HK1 2024–2025, 120 phút, 4 câu) */
(function () {
  const R = String.raw;
  const E = window.DSTT.exams.find((e) => e.id === 9);
  E.video = {
    id: "de9", title: "Giải chi tiết Đề số 9", icon: "🎬",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Cấu trúc đề và chiến lược làm bài", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Giải chi tiết Đề số 9</h3><div class="chips"><span class="chip c1">Câu I · Chương 5</span><span class="chip c2">Câu II · Chương 4</span><span class="chip c3">Câu III · Chương 4</span><span class="chip c4">Câu IV · Chương 5</span></div><div class="callout">Đề thi thật · HK1 2024–2025 · 4 câu · 120 phút</div>`,
            say: "Chào em. Đây là video giải chi tiết đề số chín. Đây là đề thi thật, kết thúc học phần học kỳ một năm học hai nghìn không trăm hai mươi tư, hai nghìn không trăm hai mươi lăm. Đề làm trong một trăm hai mươi phút, gồm bốn câu, đánh số La Mã từ một đến bốn. Trong video, thầy gọi là câu một, câu hai, câu ba và câu bốn." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về điểm</span>Đề gốc <b>không ghi điểm</b> từng câu. Thang điểm trong video là thang <b>gợi ý</b> (tổng 10): câu I: 1,5 · câu II: 3 · câu III: 3,5 · câu IV: 2.</div>`,
            say: "Một lưu ý quan trọng: đề gốc không ghi điểm cho từng câu. Thang điểm trong video là thang gợi ý, chia theo độ dài và độ khó, tổng cộng mười điểm: câu một một phẩy năm, câu hai ba điểm, câu ba ba phẩy năm, câu bốn hai điểm. Đừng coi đó là điểm chính thức của trường, nhưng nó giúp em biết nên dành bao nhiêu thời gian cho mỗi câu. Video giải thật chậm, từng phép tính, và giải thích vì sao ta làm như vậy." }
        ]},
        { title: "Phân bổ thời gian", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Câu</b></td><td><b>Điểm gợi ý</b></td><td><b>Thời gian</b></td></tr><tr><td>1 (I)</td><td>1,5</td><td>12 phút</td></tr><tr><td>2 (II)</td><td>3</td><td>33 phút</td></tr><tr><td>3 (III)</td><td>3,5</td><td>40 phút</td></tr><tr><td>4 (IV)</td><td>2</td><td>20 phút</td></tr><tr><td colspan="2"><b>Soát lại</b></td><td>15 phút</td></tr></table>`,
            say: "Đề dài một trăm hai mươi phút nhưng chỉ có bốn câu, nên khoảng mười một phút cho mỗi điểm. Câu một, một phẩy năm điểm, mười hai phút. Câu hai, ba điểm, ba mươi ba phút. Câu ba, ba phẩy năm điểm, bốn mươi phút. Câu bốn, hai điểm, hai mươi phút. Cộng lại một trăm linh năm phút, chừa mười lăm phút cuối để soát lại dấu và phép tính." },
          { html: R`<div class="box warn"><span class="lbl">Chiến lược</span>① Làm <b>câu 1 và câu 4</b> trước: ngắn, chắc chắn, được khoảng 3,5 điểm.<br>② Câu 2 và 3 gồm nhiều ý <b>độc lập</b>: kẹt ý nào thì bỏ, làm ý sau (ví dụ ý 3 câu III không cần ý 1, 2).<br>③ Chứng minh định lý số chiều (ý 1 câu II) là bài <b>thuộc lòng</b>: học kỹ sơ đồ chứng minh.</div>`,
            say: "Chiến lược: làm câu một và câu bốn trước, vì ngắn và chắc chắn, đã được khoảng ba phẩy năm điểm. Câu hai và câu ba có nhiều ý và các ý khá độc lập, nên ý nào kẹt thì bỏ qua rồi làm ý sau; chẳng hạn ý ba của câu ba không cần ý một và ý hai. Còn chứng minh định lý số chiều là bài thuộc lòng, em nên học kỹ sơ đồ chứng minh trước kỳ thi." }
        ]}
      ]},

      /* ================= CÂU 1 (I) ================= */
      { sec: "Câu 1", title: "Đa thức nội suy bậc không quá 2", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu I (gợi ý 1,5 điểm)</span>Tìm đa thức nội suy $P(x)\in\mathbb R_2[x]$ với các mốc nội suy cho bởi bảng
$$\begin{array}{c|c|c|c}x&1&2&3\\\hline P(x)&0&3&10\end{array}$$</div>`,
            say: "Câu một, câu I trong đề gốc. Tìm đa thức nội suy P của x thuộc không gian các đa thức thực có bậc không quá hai, biết các mốc nội suy cho trong bảng: tại x bằng một, P bằng không; tại x bằng hai, P bằng ba; tại x bằng ba, P bằng mười." },
          { html: R`<div class="callout">Câu này thuộc <b>Chương 5</b>, mục 4.2 (đa thức nội suy). Ba mốc, bậc $\le2$ ⇒ ba ẩn, ba phương trình.</div>`,
            say: "Đây là dạng đa thức nội suy, mục bốn chấm hai của Chương năm. Có ba mốc và đa thức bậc không quá hai, nên ta có ba ẩn là ba hệ số, và ba phương trình, mỗi mốc cho một phương trình." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Nội suy (mục 4.2)</span>Cho $n+1$ mốc $x_0,\dots,x_n$ <b>đôi một khác nhau</b> và các giá trị $y_0,\dots,y_n$. Tồn tại <b>duy nhất</b> đa thức $P$ bậc $\le n$ với $P(x_i)=y_i$. Lý do: hệ cho các hệ số có định thức Vandermonde $\prod_{i\lt j}(x_j-x_i)\ne0$.</div>`,
            say: "Nhắc lại định lý nội suy ở mục bốn chấm hai. Với n cộng một mốc đôi một khác nhau, tồn tại duy nhất một đa thức bậc không quá n đi qua các điểm đó. Lý do là hệ phương trình tìm các hệ số có định thức Vandermonde, bằng tích các hiệu x j trừ x i, mà các mốc khác nhau nên định thức khác không." },
          { html: R`<div class="box def"><span class="lbl">Mẹo (Chương 0)</span>Định lý Bézout: $P(a)=0\iff(x-a)\mid P$. Nếu một giá trị trong bảng bằng $0$, ta có ngay một nhân tử và bớt được một ẩn.</div>`,
            say: "Một mẹo từ Chương không: định lý Bézout cho biết P của a bằng không khi và chỉ khi x trừ a là ước của P. Nếu trong bảng có một giá trị bằng không thì ta có ngay một nhân tử, và bớt được một ẩn. Bài này có P của một bằng không, nên sẽ dùng làm cách hai để kiểm tra." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Lập hệ ba phương trình cho $a,b,c$ trong $P=a+bx+cx^2$ và giải. Sau đó thử lại ba mốc.</div>`,
            say: "Bây giờ là phần giải. Trước khi xem, em hãy dừng video và tự làm: đặt P bằng a cộng b x cộng c x bình, lập hệ ba phương trình, giải ra a, b, c rồi thử lại ba mốc. Viết nháp thật cẩn thận. Khi làm xong hoặc bị kẹt, bấm Tiếp để xem thầy làm từng bước.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $P(x)=a+bx+cx^2$, thay lần lượt ba mốc:</span></div>$$a+b+c=0$$$$a+2b+4c=3$$$$a+3b+9c=10$$`,
            say: "Bước một: vì P có bậc không quá hai nên viết P của x bằng a cộng b x cộng c x bình, ba ẩn a, b, c. Mỗi mốc cho một phương trình. Tại x bằng một, P bằng không: a cộng b cộng c bằng không. Tại x bằng hai, P bằng ba: a cộng hai b cộng bốn c bằng ba. Tại x bằng ba, P bằng mười: a cộng ba b cộng chín c bằng mười." },
          { html: R`<div class="step"><b class="n">2</b><span>Vì sao nghiệm <b>duy nhất</b>? Định thức của hệ là định thức Vandermonde:</span></div>$$\begin{aligned}\begin{vmatrix}1&1&1\\1&2&4\\1&3&9\end{vmatrix}&=(2-1)(3-1)(3-2)\\&=2\ne0\end{aligned}$$`,
            say: "Bước hai: giải thích vì sao có nghiệm duy nhất, đây là một ý được điểm. Ma trận hệ số có các cột là một, x, x bình tại ba mốc, tức là ma trận Vandermonde. Định thức bằng tích các hiệu: hai trừ một, ba trừ một, ba trừ hai, bằng một nhân hai nhân một, bằng hai, khác không. Vậy hệ có nghiệm duy nhất." },
          { html: R`<div class="step"><b class="n">3</b><span>Khử $a$: lấy phương trình 2 trừ 1, phương trình 3 trừ 2:</span></div>$$b+3c=3$$$$b+5c=7$$`,
            say: "Bước ba: khử ẩn a. Lấy phương trình hai trừ phương trình một: hai b trừ b bằng b, bốn c trừ c bằng ba c, và ba trừ không bằng ba. Được b cộng ba c bằng ba. Lấy phương trình ba trừ phương trình hai: b cộng năm c bằng bảy. Hai phương trình mới chỉ còn hai ẩn b và c." },
          { html: R`<div class="step"><b class="n">4</b><span>Trừ hai phương trình mới để khử $b$:</span></div>$$(b+5c)-(b+3c)=7-3\ \Rightarrow\ 2c=4\ \Rightarrow\ c=2$$`,
            say: "Bước bốn: lấy hai phương trình vừa có trừ cho nhau. Vế trái là b cộng năm c trừ b cộng ba c, bằng hai c. Vế phải là bảy trừ ba bằng bốn. Vậy hai c bằng bốn, suy ra c bằng hai." },
          { html: R`<div class="step"><b class="n">5</b><span>Thế $c=2$ vào $b+3c=3$, rồi tìm $a$ từ phương trình 1:</span></div>$$b=3-3\cdot2=-3$$$$a=-b-c=3-2=1$$`,
            say: "Bước năm: thế c bằng hai vào b cộng ba c bằng ba, được b bằng ba trừ sáu, bằng trừ ba. Cuối cùng a bằng trừ b trừ c, tức là ba trừ hai, bằng một. Vậy a bằng một, b bằng trừ ba, c bằng hai." },
          { html: R`<div class="box ok"><span class="lbl">Kết quả cách 1</span>$$P(x)=2x^2-3x+1$$</div>`,
            say: "Vậy đa thức nội suy là P của x bằng hai x bình trừ ba x cộng một, tức hệ số a bằng một, b bằng trừ ba, c bằng hai. Nhưng chưa xong: trong phòng thi, mất một phút để thử lại có thể cứu cả điểm của câu, nên ta luôn thử lại trước khi viết kết luận." },
          { html: R`<div class="step"><b class="n">6</b><span><b>Thử lại</b> ba mốc:</span></div>$$P(1)=2-3+1=0\ \checkmark$$$$P(2)=8-6+1=3\ \checkmark$$$$P(3)=18-9+1=10\ \checkmark$$`,
            say: "Bước sáu: thử lại. P của một bằng hai trừ ba cộng một bằng không, đúng. P của hai bằng tám trừ sáu cộng một bằng ba, đúng. P của ba bằng mười tám trừ chín cộng một bằng mười, đúng. Cả ba mốc đều khớp." },
          { html: R`<div class="step"><b class="n">7</b><span><b>Cách 2.</b> $P(1)=0$ nên $(x-1)\mid P$ (Bézout). $P$ bậc $\le2$ nên</span></div>$$P(x)=(x-1)(\alpha x+\beta)$$`,
            say: "Bước bảy: cách hai, để kiểm tra. Vì P của một bằng không, theo Bézout, x trừ một chia hết P. P có bậc không quá hai nên thương có bậc không quá một, và P của x bằng x trừ một nhân anpha x cộng bêta, chỉ còn hai ẩn." },
          { html: R`<div class="step"><b class="n">8</b><span>Dùng hai mốc còn lại:</span></div>$$P(2)=(2-1)(2\alpha+\beta)=3\ \Rightarrow\ 2\alpha+\beta=3$$$$P(3)=(3-1)(3\alpha+\beta)=10\ \Rightarrow\ 3\alpha+\beta=5$$`,
            say: "Bước tám: tại x bằng hai, hai trừ một bằng một, nên hai anpha cộng bêta bằng ba. Tại x bằng ba, ba trừ một bằng hai, nên hai nhân ba anpha cộng bêta bằng mười, tức ba anpha cộng bêta bằng năm. Đây là hệ hai phương trình hai ẩn." },
          { html: R`<div class="step"><b class="n">9</b><span>Trừ hai phương trình: $\alpha=2$, $\beta=3-4=-1$.</span></div>$$P(x)=(x-1)(2x-1)=2x^2-3x+1$$<div class="box ok">Trùng với cách 1 ✓</div>`,
            say: "Bước chín: trừ hai phương trình, được anpha bằng hai, rồi bêta bằng ba trừ bốn bằng trừ một. Vậy P của x bằng x trừ một nhân hai x trừ một. Khai triển ra hai x bình trừ ba x cộng một, trùng với cách một. Hai cách cho cùng kết quả nên ta yên tâm." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Lập đúng hệ điều kiện nội suy</td><td>0,5</td></tr><tr><td>Nêu lý do nghiệm duy nhất</td><td>0,25</td></tr><tr><td>Giải đúng $a=1,\ b=-3,\ c=2$</td><td>0,5</td></tr><tr><td>Kết luận, thử lại</td><td>0,25</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Sai dấu khi trừ phương trình cho phương trình. ② Quên nêu lý do nghiệm duy nhất. ③ Không thử lại ba mốc.</div>`,
            say: "Thang điểm gợi ý câu một: lập đúng hệ được nửa điểm, nêu lý do nghiệm duy nhất được không phẩy hai mươi lăm, giải đúng a, b, c được nửa điểm, kết luận và thử lại được không phẩy hai mươi lăm. Bẫy hay gặp: sai dấu khi trừ phương trình, quên nêu lý do nghiệm duy nhất, và không thử lại ba mốc." }
        ]}
      ]},

      /* ================= CÂU 2 (II) ================= */
      { sec: "Câu 2", title: "Định lý số chiều; cơ sở của Ker f và Im f", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu II · ý 1 (gợi ý 3 điểm cả câu)</span>Cho $V,V'$ là các không gian vector hữu hạn chiều trên $\mathbb K$ và $f\in L_{\mathbb K}(V,V')$. Chứng minh
$$\dim V=\dim\operatorname{Im}f+\dim\operatorname{Ker}f.$$</div>`,
            say: "Câu hai, câu II trong đề gốc, có hai ý. Ý một: cho V và V phẩy là các không gian vector hữu hạn chiều trên trường K, và f là ánh xạ tuyến tính từ V vào V phẩy. Chứng minh rằng số chiều của V bằng số chiều của ảnh f cộng số chiều của nhân f." },
          { html: R`<div class="box q"><span class="lbl">Ý 2</span>Tìm cơ sở và số chiều của $\operatorname{Ker}f$, $\operatorname{Im}f$ với $f:\mathbb R^4\to\mathbb R^3$,
$$\begin{aligned}f(x_1,x_2,x_3,x_4)=\big(&x_1+x_2+x_3+x_4,\\&2x_1+x_2+3x_3+x_4,\\&x_1+2x_3\big).\end{aligned}$$</div>`,
            say: "Ý hai: tìm cơ sở và số chiều của nhân và ảnh của ánh xạ tuyến tính f từ R bốn vào R ba, với f của x một, x hai, x ba, x bốn bằng bộ ba: x một cộng x hai cộng x ba cộng x bốn; hai x một cộng x hai cộng ba x ba cộng x bốn; và x một cộng hai x ba." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Nhân và ảnh (mục 1.3)</span>$\operatorname{Ker}f=\{x\in V:\ f(x)=0\}$ — không gian con của $V$.<br>$\operatorname{Im}f=\{f(x):\ x\in V\}$ — không gian con của $V'$.</div>`,
            say: "Nhắc lại: nhân của f là tập các vector x trong V mà f của x bằng không, là không gian con của V. Ảnh của f là tập các f của x với x chạy trong V, là không gian con của V phẩy. Hai không gian con này là hai đối tượng chính của cả câu." },
          { html: R`<div class="box thm"><span class="lbl">Sơ đồ chứng minh ý 1</span>① Cơ sở của Ker f, bổ sung thành cơ sở của $V$.<br>② Ảnh của phần bổ sung: <b>sinh</b> Im f.<br>③ Ảnh của phần bổ sung: <b>độc lập</b> tuyến tính.<br>④ Đếm số chiều.</div>`,
            say: "Sơ đồ chứng minh ý một gồm bốn bước. Một, lấy cơ sở của nhân và bổ sung thành cơ sở của V. Hai, chứng minh ảnh của các vector bổ sung sinh ra ảnh f. Ba, chứng minh chúng độc lập tuyến tính. Bốn, đếm số chiều. Em nhớ sơ đồ này thì viết lại được bài." },
          { html: R`<div class="box def"><span class="lbl">Ý 2 — các bước</span>Ma trận $A$ của $f$ (cột $j$ là $f(e_j)$) → khử Gauss → <b>Ker f</b> = nghiệm của $Ax=0$ → <b>Im f</b> = không gian cột, cơ sở là các <b>cột trụ của $A$ gốc</b>.</div>`,
            say: "Với ý hai: lập ma trận A của f, trong đó cột thứ j là f của vector cơ sở thứ j. Khử Gauss. Nhân của f là tập nghiệm của hệ A x bằng không. Ảnh của f là không gian sinh bởi các cột của A, và cơ sở lấy từ các cột trụ của ma trận A ban đầu, không phải ma trận đã khử." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý 1</span>Viết sơ đồ chứng minh định lý số chiều với đủ các bước <b>sinh</b>, <b>độc lập</b>.</div>`,
            say: "Phần giải ý một. Em hãy dừng video và tự viết chứng minh định lý số chiều theo sơ đồ vừa nhắc: chọn cơ sở nhân, bổ sung, rồi chứng minh hệ ảnh sinh và độc lập. Viết hẳn ra giấy như khi đi thi. Xong thì bấm Tiếp.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $n=\dim V$, $k=\dim\operatorname{Ker}f$. Cơ sở $(e_1,\dots,e_k)$ của $\operatorname{Ker}f$ bổ sung thành cơ sở $(e_1,\dots,e_n)$ của $V$.</span></div><div class="callout">Bổ sung được vì mọi hệ độc lập tuyến tính trong không gian hữu hạn chiều đều mở rộng thành cơ sở (Chương 3, mục 2.3).</div>`,
            say: "Bước một: đặt n là số chiều của V, k là số chiều của nhân f. Lấy một cơ sở e một đến e k của nhân f. Hệ này độc lập tuyến tính trong V, mà V hữu hạn chiều, nên theo Chương ba mục hai chấm ba ta bổ sung thêm các vector để được cơ sở e một đến e n của V. Nếu nhân chỉ có vector không thì k bằng không và không cần bước này." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Sinh.</b> Lấy $y\in\operatorname{Im}f$, tức $y=f(x)$, với $x=\sum_{i=1}^na_ie_i$. Vì $f$ tuyến tính:</span></div>$$y=\sum_{i=1}^na_if(e_i)=\sum_{i=k+1}^na_if(e_i)$$`,
            say: "Bước hai: chứng minh sinh. Lấy y bất kỳ trong ảnh f, tức là y bằng f của x với x nào đó. Viết x theo cơ sở của V: x bằng tổng a i nhân e i. Vì f tuyến tính nên y bằng tổng a i nhân f của e i. Với i từ một đến k, e i nằm trong nhân nên f của e i bằng không, các số hạng đó biến mất. Chỉ còn tổng từ k cộng một đến n." },
          { html: R`<div class="step"><b class="n">3</b><span>Vậy $f(e_{k+1}),\dots,f(e_n)$ <b>sinh</b> $\operatorname{Im}f$. Còn phải chứng minh chúng <b>độc lập</b>. Giả sử</span></div>$$\begin{aligned}\sum_{i=k+1}^nb_if(e_i)&=0\ \Rightarrow\ f\Big(\sum_{i=k+1}^nb_ie_i\Big)\\&=0\end{aligned}$$`,
            say: "Bước ba: vậy các vector f của e k cộng một đến f của e n sinh ra ảnh f. Còn phải chứng minh chúng độc lập tuyến tính. Giả sử tổng b i nhân f của e i, i từ k cộng một đến n, bằng không. Do f tuyến tính, ta đưa b i vào trong: f của tổng b i nhân e i bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>Suy ra $\sum_{i>k}b_ie_i\in\operatorname{Ker}f$, nên biểu diễn được qua cơ sở của nhân:</span></div>$$\begin{aligned}\sum_{i>k}b_ie_i&=\sum_{i\le k}c_ie_i\ \Rightarrow\ \sum_{i\le k}c_ie_i-\sum_{i>k}b_ie_i\\&=0\end{aligned}$$`,
            say: "Bước bốn: vector tổng b i nhân e i, với i lớn hơn k, có ảnh bằng không nên nằm trong nhân f. Do đó nó biểu diễn được qua cơ sở của nhân: bằng tổng c i nhân e i, với i từ một đến k. Chuyển vế, ta có tổng c i e i trừ tổng b i e i bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Mà $(e_1,\dots,e_n)$ là cơ sở nên độc lập tuyến tính ⇒ mọi hệ số bằng $0$, kể cả $b_i=0$.</span></div><div class="box ok">$f(e_{k+1}),\dots,f(e_n)$ độc lập tuyến tính ✓</div>`,
            say: "Bước năm: đẳng thức vừa có là một tổ hợp tuyến tính của e một đến e n bằng không. Vì e một đến e n là cơ sở nên độc lập tuyến tính, mọi hệ số phải bằng không, trong đó có tất cả các b i. Vậy f của e k cộng một đến f của e n độc lập tuyến tính." },
          { html: R`<div class="step"><b class="n">6</b><span>Hệ này vừa sinh vừa độc lập ⇒ là <b>cơ sở</b> của $\operatorname{Im}f$, có $n-k$ vector:</span></div>$$\begin{aligned}\dim\operatorname{Im}f&=n-k\ \Rightarrow\ \dim V\\&=\dim\operatorname{Im}f+\dim\operatorname{Ker}f\ \blacksquare\end{aligned}$$`,
            say: "Bước sáu: kết luận. Hệ f của e k cộng một đến f của e n vừa sinh vừa độc lập tuyến tính nên là cơ sở của ảnh f, và có n trừ k vector. Vậy số chiều của ảnh f bằng n trừ k, tức là số chiều của V bằng số chiều của ảnh f cộng số chiều của nhân f. Chứng minh xong." },
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý 2</span>Lập ma trận $A$, khử Gauss, tìm cơ sở của $\operatorname{Ker}f$ và $\operatorname{Im}f$.</div>`,
            say: "Sang ý hai. Em hãy dừng lại thử lập ma trận A của f, khử Gauss, rồi tìm cơ sở của nhân và của ảnh. Nhớ thử lại bằng cách thay vector vào f. Xong thì bấm Tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">7</b><span>Ma trận của $f$ (cột $j$ là $f(e_j)$), $f(x)=Ax$:</span></div>$$A=\begin{pmatrix}1&1&1&1\\2&1&3&1\\1&0&2&0\end{pmatrix}$$`,
            say: "Bước bảy: lập ma trận A. Cột một là hệ số của x một trong ba thành phần: một, hai, một. Cột hai là hệ số của x hai: một, một, không. Cột ba: một, ba, hai. Cột bốn: một, một, không. Khi đó f của x bằng A nhân x." },
          { html: R`<div class="step"><b class="n">8</b><span>$D_2-2D_1$ và $D_3-D_1$:</span></div>$$\begin{pmatrix}1&1&1&1\\0&-1&1&-1\\0&-1&1&-1\end{pmatrix}$$`,
            say: "Bước tám: khử Gauss. Lấy dòng hai trừ hai lần dòng một: hai trừ hai bằng không, một trừ hai bằng trừ một, ba trừ hai bằng một, một trừ hai bằng trừ một. Lấy dòng ba trừ dòng một: không, trừ một, một, trừ một. Hai dòng dưới giống hệt nhau." },
          { html: R`<div class="step"><b class="n">9</b><span>$D_3-D_2$ cho dòng không:</span></div>$$\begin{pmatrix}1&1&1&1\\0&-1&1&-1\\0&0&0&0\end{pmatrix}$$$$\operatorname{rank}A=2$$$$\text{cột trụ: cột 1 và cột 2}$$`,
            say: "Bước chín: lấy dòng ba trừ dòng hai, ra dòng toàn số không. Còn hai dòng khác không nên hạng của A bằng hai. Các phần tử trụ nằm ở cột một và cột hai, đó là hai cột trụ. Cột ba và cột bốn không có trụ, sẽ cho hai ẩn tự do." },
          { html: R`<div class="step"><b class="n">10</b><span><b>Ker f:</b> giải $Ax=0$ với ẩn tự do $x_3=s$, $x_4=t$:</span></div>$$x_1+x_2+x_3+x_4=0$$$$-x_2+x_3-x_4=0$$`,
            say: "Bước mười: tìm nhân f, tức giải hệ A x bằng không từ dạng bậc thang. Hai phương trình: x một cộng x hai cộng x ba cộng x bốn bằng không, và trừ x hai cộng x ba trừ x bốn bằng không. Ẩn ứng với cột trụ là x một, x hai; ẩn tự do là x ba và x bốn, đặt x ba bằng s, x bốn bằng t." },
          { html: R`<div class="step"><b class="n">11</b><span>Giải từ dưới lên:</span></div>$$x_2=x_3-x_4=s-t$$$$x_1=-x_2-x_3-x_4=-(s-t)-s-t=-2s$$`,
            say: "Bước mười một: giải từ phương trình cuối lên. Từ phương trình hai, x hai bằng x ba trừ x bốn, tức s trừ t. Thế vào phương trình một: x một bằng trừ x hai trừ x ba trừ x bốn, bằng trừ s cộng t trừ s trừ t, các t triệt tiêu, còn trừ hai s." },
          { html: R`<div class="step"><b class="n">12</b><span>Tách theo $s$ và $t$:</span></div>$$x=(-2s,\ s-t,\ s,\ t)=s(-2,1,1,0)+t(0,-1,0,1)$$<div class="box ok">Cơ sở: $\{(-2,1,1,0),\ (0,-1,0,1)\}$, $\dim\operatorname{Ker}f=2$</div>`,
            say: "Bước mười hai: tách theo s và t. Bộ bốn số trừ hai s, s trừ t, s, t bằng s nhân bộ trừ hai, một, một, không, cộng t nhân bộ không, trừ một, không, một. Hai vector này độc lập vì hai tọa độ cuối của chúng là một, không và không, một. Vậy chúng là cơ sở của nhân f, và nhân f có số chiều hai." },
          { html: R`<div class="step"><b class="n">13</b><span><b>Thử lại</b> bằng cách thay vào $f$:</span></div>$$f(-2,1,1,0)=(-2+1+1,\ -4+1+3,\ -2+2)=(0,0,0)\ \checkmark$$$$f(0,-1,0,1)=(-1+1,\ -1+1,\ 0)=(0,0,0)\ \checkmark$$`,
            say: "Bước mười ba: thử lại. Thay vector thứ nhất: thành phần đầu là trừ hai cộng một cộng một bằng không; thành phần hai là trừ bốn cộng một cộng ba bằng không; thành phần ba là trừ hai cộng hai bằng không. Vector thứ hai: trừ một cộng một bằng không, trừ một cộng một bằng không, và không. Cả hai đều thuộc nhân." },
          { html: R`<div class="step"><b class="n">14</b><span><b>Im f:</b> lấy hai cột trụ của $A$ <b>gốc</b> (không phải ma trận bậc thang):</span></div><div class="box ok">Cơ sở: $\{f(e_1),f(e_2)\}=\{(1,2,1),\ (1,1,0)\}$, $\dim\operatorname{Im}f=2$</div>$$\operatorname{Im}f=\{(y_1,y_2,y_3):\ y_2=y_1+y_3\}$$$$\begin{aligned}\dim\operatorname{Im}f+\dim\operatorname{Ker}f&=2+2\\&=4\\&=\dim\mathbb R^4\ \checkmark\end{aligned}$$`,
            say: "Bước mười bốn: ảnh f là không gian sinh bởi các cột của A, và cơ sở là các cột ứng với cột trụ, lấy từ ma trận gốc: cột một là một, hai, một; cột hai là một, một, không. Hai vector không tỉ lệ nên độc lập, số chiều bằng hai. Ảnh có phương trình y hai bằng y một cộng y ba, bốn cột của A đều thỏa. Kiểm tra định lý ý một: hai cộng hai bằng bốn, đúng bằng số chiều của R bốn." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Ý 1: chọn cơ sở Ker f, bổ sung thành cơ sở $V$</td><td>0,5</td></tr><tr><td>Ý 1: hệ ảnh sinh Im f</td><td>0,25</td></tr><tr><td>Ý 1: hệ ảnh độc lập, kết luận</td><td>0,5</td></tr><tr><td>Ý 2: ma trận, khử Gauss, rank $=2$</td><td>0,5</td></tr><tr><td>Ý 2: cơ sở, số chiều Ker f</td><td>0,75</td></tr><tr><td>Ý 2: cơ sở, số chiều Im f</td><td>0,5</td></tr></table>`,
            say: "Thang điểm gợi ý câu hai, tổng ba điểm. Ý một: chọn cơ sở nhân rồi bổ sung được nửa điểm, chứng minh sinh được không phẩy hai mươi lăm, chứng minh độc lập và kết luận được nửa điểm. Ý hai: ma trận, khử Gauss và hạng bằng hai được nửa điểm, cơ sở và số chiều của nhân được không phẩy bảy mươi lăm, cơ sở và số chiều của ảnh được nửa điểm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Cơ sở của Im f lấy từ <b>cột của ma trận gốc</b> (trong $\mathbb R^3$), không lấy dòng của ma trận bậc thang.<br>② “Tìm cơ sở” cần cả chứng minh độc lập (ở đây: hai vector không tỉ lệ).<br>③ Quên thử lại $f(v)=0$ cho cơ sở của nhân.<br>④ Chứng minh ý 1 mà thiếu một trong hai: sinh hoặc độc lập.</div>`,
            say: "Các bẫy hay gặp. Một, lấy dòng của ma trận bậc thang làm cơ sở của ảnh; phải lấy cột của ma trận gốc, nằm trong R ba. Hai, nói cơ sở mà không chứng minh độc lập. Ba, quên thử lại f của vector bằng không. Bốn, ở ý một chỉ chứng minh sinh mà quên độc lập, hoặc ngược lại. Hãy kiểm tra từng điều này trước khi nộp." }
        ]}
      ]},

      /* ================= CÂU 3 (III) ================= */
      { sec: "Câu 3", title: "Ma trận của f(P) = (x−1)P′, không gian con và phần bù", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu III (gợi ý 3,5 điểm)</span>Cho $\mathbb R_2[x]$ là không gian các đa thức bậc $\le2$ và ánh xạ tuyến tính
$$f(P)=(x-1)P'(x).$$<b>1.</b> Chứng minh $\mathcal B=(P_1=1+x,\ P_2=2+x,\ P_3=1+x+x^2)$ là cơ sở của $\mathbb R_2[x]$.</div>`,
            say: "Câu ba, câu III trong đề gốc, ba ý. Cho R hai của x là không gian các đa thức có bậc không quá hai, và ánh xạ tuyến tính f của P bằng x trừ một nhân đạo hàm của P. Ý một: chứng minh hệ B gồm P một bằng một cộng x, P hai bằng hai cộng x, P ba bằng một cộng x cộng x bình, là cơ sở của R hai của x." },
          { html: R`<div class="box q"><span class="lbl">Ý 2 và ý 3</span><b>2.</b> Xác định $M_{\mathcal B}^{\mathcal B}(f)$ và tính $\operatorname{rank}f$.<br><b>3.</b> Chứng minh $W=\{P(x)=a+bx+ax^2:\ a,b\in\mathbb R\}$ là không gian con của $\mathbb R_2[x]$, tìm một cơ sở của $W$ và không gian con $V$ sao cho $\mathbb R_2[x]=W\oplus V$.</div>`,
            say: "Ý hai: xác định ma trận biểu diễn của f trong cơ sở B và tính hạng của f. Ý ba: chứng minh tập W gồm các đa thức dạng a cộng b x cộng a x bình, với a, b thực, là không gian con của R hai của x, tìm một cơ sở của W, và tìm không gian con V sao cho R hai của x bằng tổng trực tiếp của W và V." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Cơ sở của $\mathbb R_2[x]$</span>$\dim\mathbb R_2[x]=3$, nên $3$ vector là cơ sở $\iff$ độc lập tuyến tính $\iff$ định thức ma trận tọa độ (theo $1,x,x^2$) $\ne0$.</div>`,
            say: "Kiến thức cho ý một: không gian các đa thức bậc không quá hai có số chiều ba, với cơ sở chính tắc là một, x, x bình. Vì thế ba vector là cơ sở khi và chỉ khi chúng độc lập tuyến tính, và điều đó tương đương định thức của ma trận tọa độ theo cơ sở chính tắc khác không." },
          { html: R`<div class="box def"><span class="lbl">Ma trận của $f$ trong cơ sở $\mathcal B$ (mục 2.2, 2.4)</span>Cột $j$ = <b>tọa độ của $f(P_j)$ trong $\mathcal B$</b>. $\operatorname{rank}f=\operatorname{rank}$ của ma trận biểu diễn.</div>`,
            say: "Kiến thức cho ý hai: ma trận biểu diễn của f trong cơ sở B có cột thứ j là tọa độ của f của P j trong chính cơ sở B. Hạng của ánh xạ f bằng hạng của ma trận biểu diễn. Lưu ý là tọa độ phải tính theo B, không phải theo cơ sở chính tắc." },
          { html: R`<div class="box def"><span class="lbl">Không gian con và phần bù (Chương 3, mục 1.3, 3.1–3.2)</span>Tập sinh bởi một hệ vector luôn là không gian con. $V$ là phần bù của $W$ khi $W+V=\mathbb R_2[x]$ và $W\cap V=\{0\}$; cách làm: bổ sung cơ sở của $W$ thành cơ sở của cả không gian.</div>`,
            say: "Kiến thức cho ý ba: tập các tổ hợp tuyến tính của một hệ vector luôn là một không gian con. Còn V là phần bù của W nếu W cộng V bằng cả không gian và giao của W với V chỉ có vector không. Cách làm gọn là bổ sung cơ sở của W thành cơ sở của cả không gian, phần bổ sung sinh ra V." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý 1</span>Viết tọa độ ba đa thức theo $(1,x,x^2)$ và tính định thức.</div>`,
            say: "Phần giải câu ba. Em hãy dừng video và tự làm ý một: viết tọa độ của ba đa thức theo cơ sở chính tắc, lập ma trận và tính định thức. Xong thì bấm Tiếp.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>Tọa độ theo $(1,x,x^2)$: $P_1=(1,1,0)$, $P_2=(2,1,0)$, $P_3=(1,1,1)$. Xếp thành cột:</span></div>$$T=\begin{pmatrix}1&2&1\\1&1&1\\0&0&1\end{pmatrix}$$`,
            say: "Bước một: tọa độ theo một, x, x bình. P một bằng một cộng x có tọa độ một, một, không. P hai bằng hai cộng x có tọa độ hai, một, không. P ba có tọa độ một, một, một. Xếp ba bộ số này thành ba cột ta được ma trận T." },
          { html: R`<div class="step"><b class="n">2</b><span>Khai triển theo dòng 3 (chỉ một phần tử khác $0$):</span></div>$$\begin{aligned}\det T&=1\cdot\begin{vmatrix}1&2\\1&1\end{vmatrix}\\&=1\cdot1-2\cdot1\\&=-1\ne0\end{aligned}$$<div class="box ok">$3$ vector độc lập trong không gian $3$ chiều ⇒ $\mathcal B$ là cơ sở ✓</div>`,
            say: "Bước hai: tính định thức. Dòng ba là không, không, một, chỉ có một phần tử khác không nên khai triển theo dòng này cho gọn. Định thức bằng một nhân định thức con hai cấp một, hai, một, một, bằng một nhân một trừ hai, bằng trừ một. Khác không, nên ba vector độc lập; trong không gian ba chiều, đó là cơ sở." },
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý 2</span>Tính $f(P_1),f(P_2),f(P_3)$, rồi tìm tọa độ trong $\mathcal B$ của từng kết quả.</div>`,
            say: "Sang ý hai. Em hãy dừng video và thử tính f của P một, P hai, P ba, rồi tìm tọa độ mỗi kết quả trong cơ sở B bằng cách giải hệ. Đây là phần dễ nhầm nhất của câu. Xong thì bấm Tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">3</b><span>$P_1'=1$ và $P_2'=1$ nên:</span></div>$$f(P_1)=(x-1)\cdot1=x-1$$$$f(P_2)=(x-1)\cdot1=x-1$$`,
            say: "Bước ba: đạo hàm của P một bằng một cộng x là một, đạo hàm của P hai bằng hai cộng x cũng là một. Vì vậy f của P một và f của P hai đều bằng x trừ một nhân một, tức x trừ một. Hai kết quả giống nhau, nên hai cột đầu của ma trận sẽ giống nhau." },
          { html: R`<div class="step"><b class="n">4</b><span>$P_3'=1+2x$:</span></div>$$f(P_3)=(x-1)(1+2x)=2x^2-x-1$$`,
            say: "Bước bốn: đạo hàm của P ba bằng một cộng x cộng x bình là một cộng hai x. Nhân x trừ một với một cộng hai x: x nhân một cộng hai x bình trừ một trừ hai x, gộp lại được hai x bình trừ x trừ một." },
          { html: R`<div class="step"><b class="n">5</b><span>Tổ hợp tổng quát trong $\mathcal B$:</span></div>$$\alpha P_1+\beta P_2+\gamma P_3=(\alpha+2\beta+\gamma)+(\alpha+\beta+\gamma)x+\gamma x^2$$`,
            say: "Bước năm: để tìm tọa độ, ta khai triển tổ hợp anpha P một cộng bêta P hai cộng gamma P ba. Hệ số tự do là anpha cộng hai bêta cộng gamma. Hệ số của x là anpha cộng bêta cộng gamma. Hệ số của x bình chỉ là gamma. Rồi đồng nhất với đa thức cần tìm tọa độ." },
          { html: R`<div class="step"><b class="n">6</b><span>$x-1$: so hệ số $x^2$, $x$, hằng:</span></div>$$\gamma=0,\quad\alpha+\beta=1,\quad\alpha+2\beta=-1$$$$\begin{aligned}\Rightarrow\ \beta&=-2,\ \alpha\\&=3\quad\text{(thử: }3(1+x)-2(2+x)\\&=-1+x\ \checkmark)\end{aligned}$$`,
            say: "Bước sáu: tọa độ của x trừ một. Hệ số x bình bằng không nên gamma bằng không. Hệ số của x bằng một nên anpha cộng bêta bằng một. Hệ số tự do bằng trừ một nên anpha cộng hai bêta bằng trừ một. Trừ hai phương trình được bêta bằng trừ hai, anpha bằng ba. Thử: ba nhân một cộng x trừ hai nhân hai cộng x bằng trừ một cộng x, đúng." },
          { html: R`<div class="step"><b class="n">7</b><span>$2x^2-x-1$: $\gamma=2$, rồi</span></div>$$\alpha+\beta=-3$$$$\alpha+2\beta=-3\ \Rightarrow\ \beta=0,\ \alpha=-3$$$$\text{Thử: }-3(1+x)+2(1+x+x^2)=-1-x+2x^2\ \checkmark$$`,
            say: "Bước bảy: tọa độ của hai x bình trừ x trừ một. Hệ số x bình bằng hai nên gamma bằng hai. Hệ số của x: anpha cộng bêta cộng hai bằng trừ một, nên anpha cộng bêta bằng trừ ba. Hệ số tự do: anpha cộng hai bêta cộng hai bằng trừ một, nên anpha cộng hai bêta bằng trừ ba. Trừ hai phương trình được bêta bằng không, anpha bằng trừ ba. Thử lại đúng." },
          { html: R`<div class="step"><b class="n">8</b><span>Xếp ba bộ tọa độ thành ba cột:</span></div>$$M_{\mathcal B}^{\mathcal B}(f)=\begin{pmatrix}3&3&-3\\-2&-2&0\\0&0&2\end{pmatrix}$$<div class="callout">Cột 1 = cột 2; cột 3 không tỉ lệ với cột 1 ⇒ $\operatorname{rank}f=2$.</div>`,
            say: "Bước tám: cột một là ba, trừ hai, không; cột hai giống cột một; cột ba là trừ ba, không, hai. Ta được ma trận biểu diễn. Cột một bằng cột hai nên định thức bằng không. Cột ba không tỉ lệ với cột một, nên hạng bằng hai. Vậy hạng của f bằng hai, vì hạng của ánh xạ bằng hạng của ma trận biểu diễn." },
          { html: R`<div class="step"><b class="n">9</b><span><b>Kiểm tra bằng ý nghĩa:</b> $\operatorname{Ker}f=\{P:\ P'=0\}$ = các hằng, $\dim=1$.</span></div>$$\operatorname{rank}f=3-1=2\ \checkmark$$`,
            say: "Bước chín: kiểm tra bằng một cách khác. Nhân của f gồm các đa thức P mà x trừ một nhân đạo hàm P bằng không, tức đạo hàm P bằng không, đó là các hằng số, số chiều một. Theo định lý số chiều, hạng của f bằng ba trừ một bằng hai, khớp với kết quả ma trận." },
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước — ý 3</span>Viết $a+bx+ax^2$ dưới dạng tổ hợp tuyến tính, tìm cơ sở của $W$ rồi chọn $V$.</div>`,
            say: "Sang ý ba, ý này độc lập với hai ý trước. Em hãy dừng lại và thử viết đa thức a cộng b x cộng a x bình thành tổ hợp của hai đa thức cố định, từ đó suy ra cơ sở của W, rồi chọn một phần bù V. Xong thì bấm Tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">10</b><span>Tách theo $a$ và $b$:</span></div>$$\begin{aligned}a+bx+ax^2&=a(1+x^2)+b\,x\ \Rightarrow\ W\\&=\mathcal L(1+x^2,\ x)\end{aligned}$$<div class="callout">Tập các tổ hợp tuyến tính của một hệ vector là không gian con (Chương 3, mục 1.3).</div>`,
            say: "Bước mười: gom hạng tử theo a và b. a cộng b x cộng a x bình bằng a nhân một cộng x bình, cộng b nhân x. Vậy W là tập các tổ hợp tuyến tính của hai đa thức một cộng x bình và x. Tập sinh bởi một hệ vector luôn là không gian con, nên W là không gian con của R hai của x." },
          { html: R`<div class="step"><b class="n">11</b><span>$1+x^2$ và $x$ không tỉ lệ ⇒ độc lập tuyến tính.</span></div><div class="box ok">Cơ sở của $W$: $(1+x^2,\ x)$, $\dim W=2$</div>`,
            say: "Bước mười một: hai đa thức một cộng x bình và x không tỉ lệ với nhau nên độc lập tuyến tính. Chúng đã sinh ra W, nên là cơ sở của W, và W có số chiều hai." },
          { html: R`<div class="step"><b class="n">12</b><span>Chọn $V=\mathcal L(1)$ (đa thức hằng). Ma trận tọa độ của $(1+x^2,\ x,\ 1)$:</span></div>$$\begin{vmatrix}1&0&1\\0&1&0\\1&0&0\end{vmatrix}=-1\ne0$$`,
            say: "Bước mười hai: cần thêm một vector ngoài W. Chọn đa thức hằng một và đặt V bằng không gian sinh bởi một. Hệ ba vector một cộng x bình, x, một có ma trận tọa độ theo cơ sở chính tắc như trên, và định thức bằng trừ một, khác không, nên đó là cơ sở của R hai của x." },
          { html: R`<div class="step"><b class="n">13</b><span>$W+V=\mathbb R_2[x]$ và $\dim W+\dim V=2+1=3$ ⇒ $W\cap V=\{0\}$. Trực tiếp: hằng $c\in W$ ⇒ $c=a$ và hệ số $x^2$ bằng $a=0$ ⇒ $c=0$.</span></div><div class="box ok">$\mathbb R_2[x]=W\oplus V$ với $V=\mathcal L(1)$</div><div class="callout">💡 Phần bù <b>không duy nhất</b>: $V=\mathcal L(x^2)$ hay $V=\mathcal L(1-x^2)$ cũng được.</div>`,
            say: "Bước mười ba: vì hệ ba vector là cơ sở nên W cộng V bằng cả không gian. Theo công thức số chiều, ba bằng hai cộng một trừ số chiều giao, nên giao chỉ có vector không và tổng là trực tiếp. Kiểm tra trực tiếp: hằng số c thuộc W thì c bằng a, đồng thời hệ số x bình bằng a phải bằng không, nên c bằng không. Phần bù không duy nhất: chọn V sinh bởi x bình, hay bởi một trừ x bình, đều được." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Ý 1: định thức $\ne0$, kết luận cơ sở</td><td>0,5</td></tr><tr><td>Ý 2: tính đúng $f(P_1),f(P_2),f(P_3)$</td><td>0,5</td></tr><tr><td>Ý 2: tọa độ trong $\mathcal B$, ma trận đúng</td><td>0,75</td></tr><tr><td>Ý 2: $\operatorname{rank}f=2$ có giải thích</td><td>0,25</td></tr><tr><td>Ý 3: $W$ là không gian con</td><td>0,5</td></tr><tr><td>Ý 3: cơ sở của $W$</td><td>0,5</td></tr><tr><td>Ý 3: chỉ ra $V$, chứng minh tổng trực tiếp</td><td>0,5</td></tr></table>`,
            say: "Thang điểm gợi ý câu ba, tổng ba phẩy năm điểm. Ý một: định thức khác không và kết luận cơ sở, nửa điểm. Ý hai: tính đúng ba ảnh nửa điểm, tọa độ và ma trận đúng không phẩy bảy mươi lăm, hạng bằng hai có giải thích không phẩy hai mươi lăm. Ý ba: chứng minh W là không gian con nửa điểm, cơ sở của W nửa điểm, chỉ ra V và chứng minh tổng trực tiếp nửa điểm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Ghi <b>tọa độ theo cơ sở chính tắc</b> vào ma trận $M_{\mathcal B}^{\mathcal B}(f)$ thay vì tọa độ trong $\mathcal B$.<br>② Xếp tọa độ thành <b>dòng</b> thay vì cột.<br>③ Quên đạo hàm của $P_3$ là $1+2x$ (không phải $1$).<br>④ Chỉ chứng minh $W+V=\mathbb R_2[x]$ mà quên giao $=\{0\}$.</div>`,
            say: "Các bẫy hay gặp ở câu ba. Một, ghi tọa độ theo cơ sở chính tắc vào ma trận biểu diễn, thay vì tọa độ trong cơ sở B. Hai, xếp tọa độ thành dòng thay vì cột. Ba, quên đạo hàm của P ba là một cộng hai x. Bốn, ở ý ba chỉ chứng minh tổng bằng cả không gian mà quên giao chỉ có vector không." }
        ]}
      ]},

      /* ================= CÂU 4 (IV) ================= */
      { sec: "Câu 4", title: "Ma trận vòng cấp 3 theo x: điều kiện khả nghịch", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu IV (gợi ý 2 điểm)</span>Tìm các giá trị thực và phức của $x$ để ma trận sau khả nghịch
$$A=\begin{pmatrix}1&x&x^2\\x^2&1&x\\x&x^2&1\end{pmatrix}.$$</div>`,
            say: "Câu bốn, câu IV trong đề gốc. Tìm các giá trị thực và phức của x để ma trận A khả nghịch, với A có dòng một là một, x, x bình; dòng hai là x bình, một, x; dòng ba là x, x bình, một." },
          { html: R`<div class="callout">Câu thuộc <b>Chương 5</b> (mục 2.2, 2.3, 3.1). $A$ khả nghịch $\iff\det A\ne0$. Đề hỏi cả <b>thực và phức</b>: phải kết luận hai lần.</div>`,
            say: "Câu này thuộc Chương năm. Ma trận vuông khả nghịch khi và chỉ khi định thức khác không, nên ta tính định thức của A. Chú ý đề hỏi cả giá trị thực lẫn phức, nên cuối bài phải kết luận riêng hai trường hợp." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Tính chất định thức (mục 3.1, 2.2)</span>① Cộng cột này vào cột khác: định thức không đổi.<br>② Một cột có thừa số chung: đặt ra ngoài định thức.<br>③ Khai triển theo cột/dòng.</div>`,
            say: "Ba tính chất sẽ dùng. Một, cộng một cột vào cột khác thì định thức không đổi. Hai, nếu một cột có thừa số chung thì đặt thừa số đó ra ngoài định thức. Ba, khai triển định thức theo một cột hoặc một dòng." },
          { html: R`<div class="box def"><span class="lbl">Nhận xét</span>Mỗi dòng của $A$ là một hoán vị vòng của $(1,x,x^2)$ ⇒ <b>tổng mỗi dòng</b> đều bằng $1+x+x^2$.</div>`,
            say: "Nhận xét quyết định: mỗi dòng của A là một hoán vị vòng của ba số một, x, x bình, nên tổng các phần tử của mỗi dòng đều bằng một cộng x cộng x bình. Vì vậy nếu cộng cả ba cột vào cột một, cột một sẽ có ba phần tử bằng nhau." },
          { html: R`<div class="box def"><span class="lbl">Căn bậc ba của đơn vị (Chương 0)</span>$x^3-1=(x-1)(x^2+x+1)$. Phương trình $x^2+x+1=0$ có $\Delta=-3\lt0$: nghiệm phức $\dfrac{-1\pm i\sqrt3}{2}$.</div>`,
            say: "Kiến thức cuối từ Chương không: x mũ ba trừ một bằng x trừ một nhân x bình cộng x cộng một. Phương trình x bình cộng x cộng một bằng không có biệt thức bằng trừ ba, âm, nên vô nghiệm thực, và có hai nghiệm phức là trừ một cộng trừ i căn ba, tất cả chia hai." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Tính $\det A$ (cộng cột, hoặc Sarrus), rồi giải $\det A=0$ trên $\mathbb R$ và trên $\mathbb C$.</div>`,
            say: "Phần giải câu bốn. Em hãy dừng video và tự tính định thức của A, bằng cách cộng cột hoặc bằng quy tắc Sarrus, rồi giải phương trình định thức bằng không trên tập số thực và tập số phức. Xong thì bấm Tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $s=1+x+x^2$. $C_1\to C_1+C_2+C_3$ rồi đặt $s$ ra ngoài:</span></div>$$\det A=s\begin{vmatrix}1&x&x^2\\1&1&x\\1&x^2&1\end{vmatrix}$$`,
            say: "Bước một: đặt s bằng một cộng x cộng x bình. Thay cột một bằng tổng ba cột, định thức không đổi. Cột một mới là s, s, s ở cả ba dòng. Đặt thừa số s ra ngoài, cột một còn lại là một, một, một. Hai cột kia giữ nguyên." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_2-D_1$ và $D_3-D_1$ để tạo số $0$ ở cột 1:</span></div>$$\det A=s\begin{vmatrix}1&x&x^2\\0&1-x&x-x^2\\0&x^2-x&1-x^2\end{vmatrix}$$`,
            say: "Bước hai: tạo số không ở cột một. Lấy dòng hai trừ dòng một: không, một trừ x, x trừ x bình. Lấy dòng ba trừ dòng một: không, x bình trừ x, một trừ x bình. Phép biến đổi dòng kiểu này không đổi định thức." },
          { html: R`<div class="step"><b class="n">3</b><span>Khai triển theo cột 1 (chỉ còn phần tử $1$ ở góc):</span></div>$$\det A=s\big[(1-x)(1-x^2)-(x-x^2)(x^2-x)\big]$$`,
            say: "Bước ba: khai triển theo cột một, chỉ còn phần tử một ở góc trên. Định thức bằng s nhân định thức con hai cấp. Định thức hai cấp bằng tích đường chéo chính trừ tích đường chéo phụ: một trừ x nhân một trừ x bình, trừ x trừ x bình nhân x bình trừ x." },
          { html: R`<div class="step"><b class="n">4</b><span>Phân tích từng tích:</span></div>$$(1-x)(1-x^2)=(1-x)^2(1+x)$$$$(x-x^2)(x^2-x)=x(1-x)\cdot x(x-1)=-x^2(1-x)^2$$`,
            say: "Bước bốn: phân tích. Một trừ x bình bằng một trừ x nhân một cộng x, nên tích thứ nhất bằng một trừ x bình phương nhân một cộng x. Tích thứ hai: x trừ x bình bằng x nhân một trừ x, và x bình trừ x bằng x nhân x trừ một, tức trừ x nhân một trừ x. Tích bằng trừ x bình nhân một trừ x bình phương." },
          { html: R`<div class="step"><b class="n">5</b><span>Ngoặc vuông $=(1-x)^2(1+x)+x^2(1-x)^2$ — đặt $(1-x)^2$:</span></div>$$=(1-x)^2(1+x+x^2)$$`,
            say: "Bước năm: ngoặc vuông bằng tích thứ nhất trừ tích thứ hai. Vì tích thứ hai mang dấu trừ nên trừ đi nó là cộng x bình nhân một trừ x bình phương. Đặt một trừ x bình phương làm thừa số chung, còn lại một cộng x cộng x bình." },
          { html: R`<div class="step"><b class="n">6</b><span>Nhân với $s=1+x+x^2$ và dùng $(1-x)(1+x+x^2)=1-x^3$:</span></div>$$\det A=(1-x)^2(1+x+x^2)^2=(1-x^3)^2$$`,
            say: "Bước sáu: nhân với thừa số s ban đầu. Định thức A bằng một trừ x bình phương nhân một cộng x cộng x bình bình phương. Mà một trừ x nhân một cộng x cộng x bình bằng một trừ x mũ ba, nên định thức A bằng một trừ x mũ ba, rồi bình phương." },
          { html: R`<div class="step"><b class="n">7</b><span><b>Thử lại bằng Sarrus:</b></span></div>$$\begin{aligned}\det A&=1+x^3+x^6-x^3-x^3-x^3\\&=x^6-2x^3+1\\&=(x^3-1)^2\ \checkmark\end{aligned}$$<div class="callout">Với $x=0$: $A=I$, $\det=1$ ✓</div>`,
            say: "Bước bảy: thử lại bằng quy tắc Sarrus. Ba tích theo đường chéo chính cho một, x mũ ba, và x mũ sáu. Ba tích theo đường chéo phụ đều bằng x mũ ba, và mang dấu trừ. Cộng lại được x mũ sáu trừ hai x mũ ba cộng một, bằng x mũ ba trừ một bình phương, khớp. Với x bằng không, A là ma trận đơn vị, định thức bằng một, cũng đúng." },
          { html: R`<div class="step"><b class="n">8</b><span>$A$ khả nghịch $\iff\det A\ne0\iff x^3\ne1$. Giải $x^3=1$:</span></div>$$x^3-1=(x-1)(x^2+x+1)=0$$`,
            say: "Bước tám: A khả nghịch khi và chỉ khi định thức khác không, tức x mũ ba khác một. Ta tìm các giá trị làm A suy biến: x mũ ba trừ một bằng x trừ một nhân x bình cộng x cộng một bằng không. Hoặc x bằng một, hoặc x bình cộng x cộng một bằng không." },
          { html: R`<div class="step"><b class="n">9</b><span>$x^2+x+1=0$: $\Delta=1-4=-3$, nghiệm</span></div>$$x=\dfrac{-1\pm i\sqrt3}{2}$$<div class="callout">Trên $\mathbb R$: $1+x+x^2=(x+\tfrac12)^2+\tfrac34>0$ nên không có nghiệm thực.</div>`,
            say: "Bước chín: phương trình bậc hai có biệt thức bằng một trừ bốn, bằng trừ ba. Nghiệm phức là trừ một cộng trừ i căn ba, chia hai. Trên tập số thực, một cộng x cộng x bình bằng x cộng một phần hai bình phương cộng ba phần tư, luôn dương, nên không có nghiệm thực." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận</span><b>Trên $\mathbb R$:</b> $A$ khả nghịch $\iff x\ne1$.<br><b>Trên $\mathbb C$:</b> $A$ khả nghịch $\iff x\notin\left\{1,\ \dfrac{-1+i\sqrt3}{2},\ \dfrac{-1-i\sqrt3}{2}\right\}$.</div>`,
            say: "Kết luận. Trên tập số thực, A khả nghịch khi và chỉ khi x khác một. Trên tập số phức, A khả nghịch khi và chỉ khi x không thuộc tập ba phần tử: một, trừ một cộng i căn ba chia hai, và trừ một trừ i căn ba chia hai. Nhớ nêu cả hai trường hợp." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Nêu khả nghịch $\iff\det\ne0$</td><td>0,25</td></tr><tr><td>Biến đổi, tính đúng $\det A=(1-x^3)^2$</td><td>1</td></tr><tr><td>Giải $x^3=1$ trên $\mathbb C$</td><td>0,5</td></tr><tr><td>Kết luận riêng trên $\mathbb R$ và $\mathbb C$</td><td>0,25</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Trên $\mathbb R$, $1+x+x^2>0$ không cho nghiệm thực, nhưng trên $\mathbb C$ nó cho hai nghiệm $\omega,\bar\omega$ — đề hỏi cả hai nên phải nêu đủ.<br>② Sai dấu ở tích $(x-x^2)(x^2-x)$.<br>③ Không thử lại bằng Sarrus.</div>`,
            say: "Thang điểm gợi ý câu bốn, hai điểm: nêu khả nghịch khi định thức khác không được không phẩy hai mươi lăm; biến đổi và tính đúng định thức bằng một trừ x mũ ba bình phương được một điểm; giải x mũ ba bằng một trên tập số phức được nửa điểm; kết luận riêng thực và phức được không phẩy hai mươi lăm. Bẫy lớn nhất là quên hai nghiệm phức, và sai dấu ở tích x trừ x bình nhân x bình trừ x." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Tổng ôn cả đề", scenes: [
        { title: "Những điều cần nhớ", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Câu</b></td><td><b>Kỹ thuật chính</b></td><td><b>Đáp số</b></td></tr><tr><td>1 (I)</td><td>Nội suy: hệ Vandermonde</td><td>$P=2x^2-3x+1$</td></tr><tr><td>2 (II)</td><td>Định lý số chiều; Ker, Im</td><td>$\dim\operatorname{Ker}f=\dim\operatorname{Im}f=2$</td></tr><tr><td>3 (III)</td><td>Ma trận trong cơ sở $\mathcal B$; không gian con, phần bù</td><td>$\operatorname{rank}f=2$; $V=\mathcal L(1)$</td></tr><tr><td>4 (IV)</td><td>Cộng cột, đặt thừa số chung</td><td>$\det A=(1-x^3)^2$</td></tr></table>`,
            say: "Tổng kết đề số chín. Câu một: nội suy bằng hệ Vandermonde, đa thức hai x bình trừ ba x cộng một. Câu hai: chứng minh định lý số chiều, rồi nhân và ảnh đều có số chiều hai. Câu ba: ma trận biểu diễn trong cơ sở B, hạng bằng hai, và W có phần bù là không gian các hằng. Câu bốn: cộng cột, định thức bằng một trừ x mũ ba bình phương, A khả nghịch khi x mũ ba khác một." },
          { html: R`<div class="box warn"><span class="lbl">Những lỗi hay gặp nhất của đề này</span>① Sai dấu khi trừ phương trình / trừ dòng.<br>② Lấy cơ sở của Im f từ dòng bậc thang thay vì cột của ma trận gốc.<br>③ Nhầm tọa độ trong $\mathcal B$ với tọa độ theo cơ sở chính tắc.<br>④ Quên giao $=\{0\}$ khi chứng minh tổng trực tiếp.<br>⑤ Quên nghiệm phức hoặc không thử lại kết quả.</div>`,
            say: "Năm lỗi hay gặp nhất. Một, sai dấu khi trừ phương trình hoặc trừ dòng. Hai, lấy cơ sở của ảnh từ các dòng của ma trận bậc thang. Ba, nhầm tọa độ trong cơ sở B với tọa độ theo cơ sở chính tắc. Bốn, quên kiểm tra giao bằng không khi chứng minh tổng trực tiếp. Năm, quên nghiệm phức, hoặc không thử lại kết quả." },
          { html: R`<div class="callout">Việc nên làm ngay sau video: <b>tự làm lại cả đề</b> trong 120 phút, không nhìn lời giải. Học thuộc sơ đồ chứng minh định lý số chiều.</div>`,
            say: "Việc cuối cùng: sau video, em hãy tự làm lại cả đề trong một trăm hai mươi phút mà không nhìn lời giải, và học thuộc sơ đồ chứng minh định lý số chiều. Câu nào sai thì xem lại đúng phần đó. Chúc em ôn tập tốt." }
        ]}
      ]}
    ]
  };
})();
