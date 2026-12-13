/* Video giải bài — Chương 4, d7: Dạng 7 — ví dụ mẫu (ma trận biểu diễn trong cặp cơ sở bất kỳ, Bài 8a) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d7"] = {
    id: "g-d7", title: "Dạng 7 — Ma trận biểu diễn trong cặp cơ sở bất kỳ (ví dụ mẫu = Bài 8a)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 7 (Bài 8a)</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f:\mathbb R^3\to\mathbb R^2$, $f(x,y,z)=(x,\ y+z)$. Cho cơ sở $\mathcal B=\big((0,1,1),(1,0,1),(1,1,0)\big)$ của $\mathbb R^3$ và $\mathcal B'=\big((1,1),(1,-1)\big)$ của $\mathbb R^2$. Tìm $M_{\mathcal B}^{\mathcal B'}(f)$.</div>`,
            say: "Chào em. Đây là video của dạng bảy, ma trận biểu diễn trong cặp cơ sở bất kỳ, và ví dụ mẫu chính là bài tám, ý a, của giáo trình. Đề cho ánh xạ f từ R ba vào R hai, f của x, y, z bằng x, y cộng z. Cơ sở B của R ba gồm ba vectơ: không, một, một; một, không, một; và một, một, không. Cơ sở B phẩy của R hai gồm một, một và một, trừ một. Ta cần tìm ma trận M, chỉ số dưới B, chỉ số trên B phẩy, của f." },
          { html: R`<div class="chips"><span class="chip c1">Nguồn: $\mathbb R^3$, cơ sở $\mathcal B$</span><span class="chip c2">Đích: $\mathbb R^2$, cơ sở $\mathcal B'$</span><span class="chip c3">$f(x,y,z)=(x,\ y+z)$</span></div><div class="callout">Quy ước giáo trình: $M_{\mathcal B}^{\mathcal B'}$ — chỉ số <b>dưới</b> là cơ sở <b>nguồn</b>, chỉ số <b>trên</b> là cơ sở <b>đích</b>.</div>`,
            say: "Thầy gạch chân ba dữ kiện. Một: không gian nguồn là R ba với cơ sở B. Hai: không gian đích là R hai với cơ sở B phẩy. Ba: công thức của f. Và nhớ quy ước của giáo trình: trong ký hiệu M, chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích. Ở đây B là nguồn, B phẩy là đích, nên chỉ số dưới là B, chỉ số trên là B phẩy." },
          { html: R`<div class="box warn"><span class="lbl">Đoán trước cỡ ma trận</span>$\dim\mathbb R^2=2$ dòng, $\dim\mathbb R^3=3$ cột ⇒ $M_{\mathcal B}^{\mathcal B'}(f)$ cỡ $2\times3$.</div><div class="callout">Cột $j$ của $M$ = tọa độ của $f(b_j)$ trong cơ sở $\mathcal B'$ ($b_j$ là vectơ thứ $j$ của $\mathcal B$).</div>`,
            say: "Trước khi làm, em đoán trước cỡ ma trận để khỏi sai. Số dòng bằng số chiều của không gian đích, tức là hai. Số cột bằng số chiều của không gian nguồn, tức là ba. Vậy ma trận phải có cỡ hai nhân ba. Cột thứ j là tọa độ của f của b j trong cơ sở B phẩy, với b j là vectơ thứ j của cơ sở B. Cuối bài, nếu ma trận không cỡ hai nhân ba thì chắc chắn đã sai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7</span>$f:K^n\to K^m$, hai cơ sở $\mathcal B$, $\mathcal B'$ <b>không chính tắc</b>; tìm $M_{\mathcal B}^{\mathcal B'}(f)$.</div><div class="step"><b class="n">B1</b><span>Tính $f(b_j)$ với $b_j\in\mathcal B$.</span></div><div class="step"><b class="n">B2</b><span>Viết $f(b_j)$ theo $\mathcal B'$ (Gauss–Jordan).</span></div><div class="step"><b class="n">B3</b><span>Kiểm tra một cột.</span></div>`,
            say: "Nhận diện dạng bảy: cho ánh xạ tuyến tính f từ K n vào K m, cho hai cơ sở B và B phẩy, không phải cơ sở chính tắc, rồi tìm ma trận biểu diễn của f trong cặp cơ sở đó. Ba bước chung. Bước một, tính f của từng vectơ của B. Bước hai, viết mỗi ảnh theo cơ sở B phẩy, và đó chính là một cột của ma trận. Bước ba, kiểm tra lại một cột." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tọa độ trực tiếp — Ch. III</span><span class="chip c2">Cách 2: Gauss–Jordan — Ch. II</span><span class="chip c3">Cách 3: $Q^{-1}AP$ — Ch. IV §2.3</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một dùng kiến thức chương ba về tọa độ: tìm công thức tọa độ trong B phẩy một lần rồi áp vào từng cột. Cách hai dùng chương hai: sơ đồ Gauss Jordan, khử một lần cho cả ba cột. Cách ba dùng công thức hợp ở mục hai chấm ba: M bằng Q nghịch đảo nhân A nhân P. Ta sẽ làm cả ba cách, rồi so sánh để biết cách nào nhanh nhất khi đi thi." },
          { html: R`<div class="box warn"><span class="lbl">Nhìn nhanh để chọn dạng</span>• Cả hai cơ sở đều <b>chính tắc</b> ⇒ chỉ đọc ma trận (Dạng 2).<br>• Cùng một không gian, một cơ sở mới $\mathcal C$, hỏi $M_{\mathcal C}^{\mathcal C}$ ⇒ Dạng 10 ($P^{-1}AP$).<br>• <b>Hai cơ sở khác nhau, không chính tắc</b> ⇒ Dạng 7, đúng bài này.</div>`,
            say: "Mẹo nhận diện nhanh. Nếu cả hai cơ sở đều là cơ sở chính tắc thì chỉ cần đọc ma trận, đó là dạng hai. Nếu ánh xạ đi từ một không gian vào chính nó và đề cho một cơ sở mới C, hỏi ma trận trong C, thì đó là dạng mười, công thức P nghịch đảo A P. Còn khi hai cơ sở khác nhau và đều không chính tắc, như bài này, thì là dạng bảy." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Ma trận biểu diễn và tọa độ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2</span>$\mathcal B=(b_1,\dots,b_n)$, $\mathcal B'=(b'_1,\dots,b'_m)$. Nếu $f(b_j)=\sum_{i=1}^m a_{ij}\,b'_i$ thì $M_{\mathcal B}^{\mathcal B'}(f)=(a_{ij})$: <b>cột $j$ = tọa độ của $f(b_j)$ trong $\mathcal B'$</b>.</div>`,
            say: "Lý thuyết thứ nhất, chương bốn, mục hai chấm hai. Cho cơ sở B gồm các vectơ b một đến b n, và cơ sở B phẩy gồm các vectơ b phẩy một đến b phẩy m. Ta viết f của b j bằng tổng các hệ số a i j nhân với b phẩy i. Khi đó ma trận biểu diễn gồm các số a i j, và cột thứ j chính là tọa độ của f của b j trong cơ sở B phẩy." },
          { html: R`<div class="box def"><span class="lbl">Ch. III — tọa độ</span>$v=x_1b'_1+\cdots+x_mb'_m$ ⇒ tọa độ của $v$ trong $\mathcal B'$ là $(x_1,\dots,x_m)$, <b>duy nhất</b> vì $\mathcal B'$ là cơ sở.</div><div class="callout">Ví dụ: $(3,1)=2(1,1)+1(1,-1)$ ⇒ tọa độ trong $\mathcal B'$ là $(2,1)$.</div>`,
            say: "Lý thuyết thứ hai, chương ba, về tọa độ. Vì B phẩy là cơ sở nên mọi vectơ v viết được duy nhất thành tổ hợp tuyến tính x một nhân b phẩy một cộng, và cứ thế đến x m nhân b phẩy m. Bộ số x một đến x m là tọa độ của v. Ví dụ: ba, một bằng hai nhân một, một cộng một nhân một, trừ một, nên tọa độ của ba, một trong B phẩy là hai, một." }
        ]},
        { title: "Gauss–Jordan và công thức hợp", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Gauss–Jordan nhiều vế phải</span>Hệ $Qx=c_j$ cùng ma trận hệ số $Q$ (cột là $\mathcal B'$): khử <b>một lần</b> $$\big(Q\mid c_1\ c_2\ c_3\big)\to\big(I\mid x_1\ x_2\ x_3\big).$$ Cột $x_j$ là nghiệm của hệ thứ $j$.</div>`,
            say: "Lý thuyết thứ ba, chương hai. Tìm tọa độ của một vectơ c trong B phẩy nghĩa là giải hệ Q nhân x bằng c, trong đó Q là ma trận có các cột là các vectơ của B phẩy. Có ba vectơ c, ba hệ cùng ma trận hệ số Q, nên ta ghép ba vế phải vào cạnh Q và khử Gauss Jordan một lần. Khi khối bên trái thành ma trận đơn vị, ba cột bên phải là ba nghiệm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.3 — công thức hợp</span>$$M_{\mathcal B}^{\mathcal B'}(f)=Q^{-1}\,A\,P$$ $A$: ma trận chuẩn của $f$; $P$: cột là các vectơ của $\mathcal B$; $Q$: cột là các vectơ của $\mathcal B'$.</div>`,
            say: "Lý thuyết thứ tư, chương bốn, mục hai chấm ba, công thức hợp. M bằng Q nghịch đảo nhân A nhân P. Trong đó A là ma trận chuẩn của f, P là ma trận có các cột là các vectơ của B, Q là ma trận có các cột là các vectơ của B phẩy. Đọc từ phải sang trái: P đổi tọa độ trong B sang tọa độ chính tắc, A áp dụng f, và Q nghịch đảo đổi tọa độ chính tắc sang tọa độ trong B phẩy." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tọa độ trực tiếp", title: "Tìm công thức tọa độ trong B' một lần rồi áp vào từng cột (≈ 2 phút)", scenes: [
        { title: "Bước 1: tính f(b_j)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $f(b_1)$, $f(b_2)$, $f(b_3)$ với $b_1=(0,1,1)$, $b_2=(1,0,1)$, $b_3=(1,1,0)$ và $f(x,y,z)=(x,\ y+z)$. Rồi thử viết mỗi ảnh theo $\mathcal B'$.</div>`,
            say: "Cách một. Trước khi xem lời giải, em hãy dừng video và thử làm theo cách này. Hãy tính f của ba vectơ b một, b hai, b ba bằng cách thay vào công thức của f. Sau đó thử viết mỗi ảnh thành tổ hợp của một, một và một, trừ một. Xong rồi em tiếp tục xem để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$b_1=(0,1,1)$: $x=0$, $y=1$, $z=1$.</span></div>$$f(b_1)=(0,\ 1+1)=(0,2)$$`,
            say: "Bước một. Vectơ b một là không, một, một, tức x bằng không, y bằng một, z bằng một. Tọa độ đầu của f là x, bằng không. Tọa độ sau là y cộng z, bằng một cộng một, bằng hai. Vậy f của b một bằng không, hai." },
          { html: R`<div class="step"><b class="n">B2</b><span>$b_2=(1,0,1)$: $f(b_2)=(1,\ 0+1)=(1,1)$.</span></div><div class="step"><b class="n">B3</b><span>$b_3=(1,1,0)$: $f(b_3)=(1,\ 1+0)=(1,1)$.</span></div><div class="callout">$f(b_2)=f(b_3)$ — hai cột cuối của $M$ sẽ giống nhau.</div>`,
            say: "Bước hai. Vectơ b hai là một, không, một: tọa độ đầu bằng một, tọa độ sau bằng không cộng một, bằng một. Vậy f của b hai bằng một, một. Bước ba. Vectơ b ba là một, một, không: tọa độ đầu bằng một, tọa độ sau bằng một cộng không, bằng một. Vậy f của b ba cũng bằng một, một. Hai ảnh trùng nhau, nên hai cột cuối của ma trận sẽ giống nhau." }
        ]},
        { title: "Bước 2: công thức tọa độ trong B'", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B4</b><span>Tìm $a,b$ để $(u,v)=a(1,1)+b(1,-1)$.</span></div>$$\begin{cases}a+b=u\\a-b=v\end{cases}$$`,
            say: "Bước bốn. Bây giờ ta tìm công thức tọa độ trong B phẩy cho một vectơ u, v bất kỳ của R hai. Ta cần hai số a và b sao cho u, v bằng a nhân một, một cộng b nhân một, trừ một. So sánh từng tọa độ ta được hệ hai phương trình: a cộng b bằng u, và a trừ b bằng v." },
          { html: R`<div class="step"><b class="n">B5</b><span>Cộng hai phương trình: $2a=u+v$. Trừ hai phương trình: $2b=u-v$.</span></div>$$(u,v)=\dfrac{u+v}{2}\,(1,1)+\dfrac{u-v}{2}\,(1,-1)$$`,
            say: "Bước năm. Cộng hai phương trình vế theo vế, b triệt tiêu, ta được hai a bằng u cộng v, nên a bằng u cộng v, chia hai. Trừ hai phương trình, a triệt tiêu, ta được hai b bằng u trừ v, nên b bằng u trừ v, chia hai. Đây là công thức dùng một lần cho cả ba cột: tọa độ của u, v trong B phẩy là u cộng v chia hai, và u trừ v chia hai." }
        ]},
        { title: "Bước 3: áp vào từng cột", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B6</b><span>$f(b_1)=(0,2)$: $u=0$, $v=2$.</span></div>$$a=\frac{0+2}{2}=1,\qquad b=\frac{0-2}{2}=-1$$<div class="callout">Cột 1 của $M$: $(1,\ -1)$.</div>`,
            say: "Bước sáu. Cột thứ nhất: f của b một bằng không, hai, nên u bằng không, v bằng hai. Hệ số a bằng không cộng hai, chia hai, bằng một. Hệ số b bằng không trừ hai, chia hai, bằng trừ một. Vậy cột thứ nhất của M là một, trừ một." },
          { html: R`<div class="step"><b class="n">B7</b><span>$f(b_2)=(1,1)$: $u=1$, $v=1$.</span></div>$$a=\frac{1+1}{2}=1,\qquad b=\frac{1-1}{2}=0$$<div class="callout">Cột 2 và cột 3 của $M$ (vì $f(b_3)=f(b_2)$): $(1,\ 0)$.</div>`,
            say: "Bước bảy. Cột thứ hai: f của b hai bằng một, một, nên u bằng một, v bằng một. Hệ số a bằng một cộng một, chia hai, bằng một. Hệ số b bằng một trừ một, chia hai, bằng không. Vậy cột thứ hai là một, không. Cột thứ ba có f của b ba cũng bằng một, một, nên cột thứ ba cũng là một, không." },
          { html: R`$$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$$<div class="callout">Đúng cỡ $2\times3$ ✔.</div>`,
            say: "Bước tám. Xếp ba cột lại: cột một là một, trừ một; cột hai là một, không; cột ba là một, không. Ta được ma trận hai dòng ba cột: dòng trên một, một, một; dòng dưới trừ một, không, không. Đúng cỡ hai nhân ba như đã dự đoán." },
          { html: R`<div class="box pf"><span class="lbl">Kiểm tra cột 1</span>$1\cdot(1,1)+(-1)\cdot(1,-1)=(1-1,\ 1+1)=(0,2)=f(b_1)$ ✔</div>`,
            say: "Kiểm tra bằng định nghĩa. Lấy cột thứ nhất là một, trừ một, ghép với cơ sở B phẩy: một nhân một, một, cộng trừ một nhân một, trừ một. Tọa độ đầu: một trừ một bằng không. Tọa độ sau: một cộng một bằng hai. Ta được không, hai, đúng bằng f của b một. Cách một xong, mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Gauss–Jordan (B' | f(B))", title: "Khử một lần cho cả ba cột (≈ 2 phút)", scenes: [
        { title: "Lập sơ đồ rồi khử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ghép ma trận có hai cột đầu là các vectơ của $\mathcal B'$, ba cột sau là $f(b_1),f(b_2),f(b_3)$. Khử Gauss–Jordan để khối trái thành $I_2$.</div>`,
            say: "Cách hai, sơ đồ Gauss Jordan. Em hãy dừng video và tự thử: viết hai cột đầu là các vectơ của B phẩy, ba cột sau là ba ảnh f của b một, f của b hai, f của b ba mà em đã tính ở cách một, rồi khử Gauss Jordan cho khối bên trái thành ma trận đơn vị.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">Sơ đồ $(\mathcal B'\mid f(\mathcal B))$, mỗi dòng viết ngang</span><div class="step"><b class="n">D1</b><span>$(1\ \ 1\mid 0\ \ 1\ \ 1)$</span></div><div class="step"><b class="n">D2</b><span>$(1\ -1\mid 2\ \ 1\ \ 1)$</span></div></div>`,
            say: "Lập sơ đồ. Cột thứ nhất và cột thứ hai bên trái là một, một và một, trừ một, tức là các vectơ của B phẩy. Ba cột bên phải là không, hai; một, một; và một, một. Ta có hai dòng. Dòng một: một, một, vạch, không, một, một. Dòng hai: một, trừ một, vạch, hai, một, một. Mỗi cột bên phải là vế phải của một hệ phương trình cần giải." },
          { html: R`<div class="step"><b class="n">D2</b><span>$D_2\to D_2-D_1$</span></div>$$D_2:\ (0\ -2\mid 2\ \ 0\ \ 0)$$`,
            say: "Phép biến đổi thứ nhất: dòng hai trừ dòng một. Một trừ một bằng không. Trừ một trừ một bằng trừ hai. Hai trừ không bằng hai. Một trừ một bằng không. Và một trừ một bằng không. Dòng hai mới là không, trừ hai, vạch, hai, không, không. Dòng một giữ nguyên." },
          { html: R`<div class="step"><b class="n">D2</b><span>$D_2\to-\tfrac12D_2$</span></div>$$D_2:\ (0\ \ 1\mid -1\ \ 0\ \ 0)$$`,
            say: "Phép biến đổi thứ hai: nhân dòng hai với trừ một phần hai để phần tử trụ thành một. Không nhân trừ một phần hai bằng không. Trừ hai nhân trừ một phần hai bằng một. Hai nhân trừ một phần hai bằng trừ một. Hai số không còn lại vẫn bằng không. Dòng hai là không, một, vạch, trừ một, không, không." },
          { html: R`<div class="step"><b class="n">D1</b><span>$D_1\to D_1-D_2$</span></div>$$D_1:\ (1\ \ 0\mid 1\ \ 1\ \ 1)$$`,
            say: "Phép biến đổi thứ ba: dòng một trừ dòng hai, để khử số một ở vị trí thứ hai của dòng một. Một trừ không bằng một. Một trừ một bằng không. Không trừ trừ một bằng một. Một trừ không bằng một. Một trừ không bằng một. Dòng một mới là một, không, vạch, một, một, một." },
          { html: R`<div class="box sum"><span class="lbl">Khối trái đã thành $I_2$ ⇒ khối phải là $M$</span>$$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$$</div>`,
            say: "Khối bên trái đã là ma trận đơn vị cấp hai. Vì mỗi cột bên phải là nghiệm của hệ phương trình tương ứng, tức là tọa độ trong B phẩy, nên khối bên phải chính là ma trận M: dòng trên một, một, một; dòng dưới trừ một, không, không. Trùng hoàn toàn với cách một, và cách này cũng mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Công thức M = Q⁻¹AP", title: "Dùng công thức hợp và nghịch đảo 2×2 (≈ 3 phút)", scenes: [
        { title: "Lập A, P, Q rồi nhân", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $A$ (ma trận chuẩn của $f$), $P$ (cột là $\mathcal B$), $Q$ (cột là $\mathcal B'$), tính $Q^{-1}$ bằng công thức $2\times2$ rồi $M=Q^{-1}AP$.</div>`,
            say: "Cách ba, công thức hợp. Em hãy dừng video và thử: viết ba ma trận A, P, Q, tính Q nghịch đảo bằng công thức nghịch đảo hai nhân hai ở chương năm, rồi nhân ba ma trận theo thứ tự Q nghịch đảo, A, P. Chú ý thứ tự nhân: không được đổi chỗ các ma trận.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(e_1)=(1,0)$, $f(e_2)=(0,1)$, $f(e_3)=(0,1)$ ⇒ các cột của $A$.</span></div>$$A=\begin{pmatrix}1&0&0\\0&1&1\end{pmatrix}$$`,
            say: "Bước một, ma trận chuẩn A. Ta tính f của ba vectơ đơn vị. f của một, không, không bằng một, không. f của không, một, không bằng không, một. f của không, không, một bằng không, một. Xếp thành cột: A có dòng trên một, không, không và dòng dưới không, một, một. Đây cũng là cách đọc theo dòng: tọa độ đầu là x, tọa độ sau là y cộng z." },
          { html: R`$$P=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix},\qquad Q=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$$<div class="callout">Cột của $P$ là $b_1,b_2,b_3$; cột của $Q$ là hai vectơ của $\mathcal B'$.</div>`,
            say: "Bước hai, ma trận P và Q. P có các cột là b một, b hai, b ba: cột một là không, một, một; cột hai là một, không, một; cột ba là một, một, không. Q có các cột là hai vectơ của B phẩy: cột một là một, một; cột hai là một, trừ một. Nhớ là các vectơ cơ sở xếp thành cột, không phải thành dòng." },
          { html: R`<div class="step"><b class="n">B3</b><span>Dòng 1 của $A$ lấy dòng 1 của $P$; dòng 2 của $A$ lấy dòng 2 + dòng 3 của $P$.</span></div>$$AP=\begin{pmatrix}0&1&1\\2&1&1\end{pmatrix}$$`,
            say: "Bước ba, tính A nhân P. Dòng một của A là một, không, không nên lấy đúng dòng một của P: không, một, một. Dòng hai của A là không, một, một nên bằng dòng hai cộng dòng ba của P: một cộng một bằng hai; không cộng một bằng một; một cộng không bằng một. Vậy A P có dòng trên không, một, một và dòng dưới hai, một, một." },
          { html: R`<div class="callout">Các cột của $AP$: $(0,2)$, $(1,1)$, $(1,1)$ — đúng là $f(b_1),f(b_2),f(b_3)$ đã tính ở Cách 1 ✔.</div>`,
            say: "Nhận xét quan trọng: các cột của A P là không, hai; một, một; và một, một. Đó chính là f của b một, f của b hai, f của b ba mà ta đã tính ở cách một. Điều này không phải trùng hợp: A P chính là ma trận biểu diễn f từ cơ sở B sang cơ sở chính tắc của R hai. Vậy ta có thể kiểm tra lại, và nếu đã có ba ảnh thì không cần nhân ma trận." },
          { html: R`<div class="step"><b class="n">B4</b><span>$\det Q=1\cdot(-1)-1\cdot1=-2$.</span></div>$$Q^{-1}=\dfrac1{-2}\begin{pmatrix}-1&-1\\-1&1\end{pmatrix}=\dfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$$`,
            say: "Bước bốn, nghịch đảo của Q bằng công thức hai nhân hai ở chương năm. Định thức của Q bằng một nhân trừ một, trừ một nhân một, bằng trừ hai. Hoán đổi hai phần tử trên đường chéo, đổi dấu hai phần tử còn lại, ta được ma trận trừ một, trừ một, trừ một, một. Chia cho trừ hai: Q nghịch đảo bằng một phần hai nhân ma trận một, một, một, trừ một." },
          { html: R`$$M=\dfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}0&1&1\\2&1&1\end{pmatrix}=\dfrac12\begin{pmatrix}2&2&2\\-2&0&0\end{pmatrix}$$`,
            say: "Bước năm, nhân Q nghịch đảo với A P. Dòng một: không cộng hai bằng hai; một cộng một bằng hai; một cộng một bằng hai. Dòng hai: không trừ hai bằng trừ hai; một trừ một bằng không; một trừ một bằng không. Ta có một phần hai nhân ma trận hai, hai, hai; trừ hai, không, không." },
          { html: R`$$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$$<div class="callout">Ba cách cho cùng một kết quả ✔.</div>`,
            say: "Chia mỗi phần tử cho hai: dòng trên một, một, một; dòng dưới trừ một, không, không. Kết quả giống hệt hai cách trước. Cách ba mất khoảng ba phút, lâu hơn vì phải lập ba ma trận, tìm nghịch đảo và nhân hai lần." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Tọa độ trực tiếp</td><td>Ch. III, IV §2.2</td><td>≈ 2 phút</td><td>$\mathcal B'$ có 2 vectơ</td></tr><tr><td>2. Gauss–Jordan</td><td>Ch. II, IV §2.2</td><td>≈ 2 phút</td><td>$\mathcal B'$ có ≥ 3 vectơ</td></tr><tr><td>3. $Q^{-1}AP$</td><td>Ch. IV §2.3, Ch. V</td><td>≈ 3 phút</td><td>Đã có sẵn $A$, $P$</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng chương ba và mục hai chấm hai, khoảng hai phút, nhanh nhất khi B phẩy chỉ có hai vectơ. Cách hai dùng chương hai, cũng khoảng hai phút, nhưng là cách đáng tin nhất khi B phẩy có từ ba vectơ trở lên. Cách ba dùng công thức hợp và nghịch đảo ở chương năm, khoảng ba phút, chỉ có lợi khi đã có sẵn ma trận A và P từ ý trước." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>$\mathcal B'$ có <b>2</b> vectơ ⇒ <b>Cách 1</b>: tìm công thức tọa độ $(u,v)\mapsto\big(\frac{u+v}2,\frac{u-v}2\big)$ một lần, rồi áp cho mọi cột.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách một. Vì B phẩy chỉ có hai vectơ nên công thức tọa độ chỉ cần giải một hệ hai ẩn, và ta dùng lại công thức đó cho cả ba cột, thậm chí cho cả bài b nếu đề hỏi. Cách hai ngang bằng về thời gian nhưng phải viết nhiều số hơn. Cách ba chậm nhất vì phải tìm nghịch đảo." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① $\mathcal B'$ có 2 vectơ ⇒ công thức tọa độ (Cách 1).<br>② $\mathcal B'$ có ≥ 3 vectơ ⇒ Gauss–Jordan $(\mathcal B'\mid f(\mathcal B))$ (Cách 2).<br>③ Cùng cặp cơ sở, nhiều ánh xạ ⇒ tính $Q^{-1}$ một lần (Cách 3).</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: cơ sở đích có hai vectơ thì tìm công thức tọa độ rồi áp vào từng cột. Hai: cơ sở đích có từ ba vectơ trở lên thì dùng sơ đồ Gauss Jordan, khử một lần cho tất cả các cột. Ba: nếu đề hỏi nhiều ánh xạ trên cùng một cặp cơ sở, như bài tám có cả ý a lẫn ý b, thì tính Q nghịch đảo một lần rồi dùng lại." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: $QM=AP$</span>$$\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}=\begin{pmatrix}0&1&1\\2&1&1\end{pmatrix}=AP\ \checkmark$$</div>`,
            say: "Mẹo thử lại đáng giá nhất: nhân Q với M phải ra A P, chỉ cần một phép nhân, không cần tìm nghịch đảo. Dòng một: một nhân một cộng một nhân trừ một bằng không; một cộng không bằng một; một cộng không bằng một. Dòng hai: một trừ trừ một bằng hai; một trừ không bằng một; một trừ không bằng một. Ra đúng không, một, một; hai, một, một. Kết quả đúng." },
          { html: R`<div class="box"><span class="lbl">Mẹo vuông góc</span>$(1,1)\perp(1,-1)$ ⇒ tọa độ của $w$ trong $\mathcal B'$ là $\dfrac{w\cdot(1,1)}{2},\ \dfrac{w\cdot(1,-1)}{2}$.<br>Với $w=(0,2)$: $\dfrac{0+2}2=1$, $\dfrac{0-2}2=-1$ ✔.</div>`,
            say: "Mẹo thứ hai: hai vectơ một, một và một, trừ một vuông góc với nhau, vì tích vô hướng bằng một trừ một bằng không. Khi đó tọa độ của một vectơ w là tích vô hướng của w với từng vectơ cơ sở, chia bình phương độ dài, mà bình phương độ dài đều bằng hai. Với w bằng không, hai: không cộng hai chia hai bằng một; không trừ hai chia hai bằng trừ một. Đúng như trên." },
          { html: R`<div class="box"><span class="lbl">Mẹo hai cột giống nhau</span>$b_2-b_3=(0,-1,1)\in\operatorname{Ker}f$ vì $f(0,-1,1)=(0,\ -1+1)=(0,0)$ ⇒ $f(b_2)=f(b_3)$ ⇒ <b>hai cột cuối của $M$ bằng nhau</b>.</div>`,
            say: "Mẹo thứ ba. Hiệu b hai trừ b ba bằng không, trừ một, một, và f của vectơ này bằng không, trừ một cộng một, bằng không, không. Vậy nó thuộc nhân của f, nên f của b hai bằng f của b ba, và hai cột cuối của M phải bằng nhau. Nếu kết quả của em có hai cột cuối khác nhau, em biết ngay là đã tính nhầm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — đổi tọa độ của ma trận chuẩn</span>Lấy các cột của $A$ là $(1,0),(0,1),(0,1)$ rồi đổi sang $\mathcal B'$ được $\begin{pmatrix}\frac12&\frac12&\frac12\\\frac12&-\frac12&-\frac12\end{pmatrix}$ — <b>sai</b>. Cột phải là $f(b_j)$, không phải $f(e_j)$.</div>`,
            say: "Bẫy thứ nhất, rất hay gặp: em đã có ma trận chuẩn A rồi, thấy các cột là một, không; không, một; không, một, và đổi thẳng các cột này sang tọa độ B phẩy. Kết quả là ma trận một phần hai, một phần hai, một phần hai; một phần hai, trừ một phần hai, trừ một phần hai. Sai, vì cột phải là f của vectơ của B, tức f của b j, chứ không phải f của vectơ đơn vị e j." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — nhầm vị trí chỉ số, xếp dòng thay cột</span>• $M_{\mathcal B}^{\mathcal B'}$: dưới = nguồn, trên = đích. Đảo lại thì cỡ ma trận cũng đảo ($3\times2$) — sai ngay.<br>• Xếp tọa độ thành <b>dòng</b> thay vì cột cho ra $\,{}^tM$.<br>• Giữ đúng <b>thứ tự</b> các vectơ trong cơ sở.</div>`,
            say: "Bẫy thứ hai gồm ba lỗi nhỏ. Một: nhầm chỉ số trên và chỉ số dưới; khi đó cỡ ma trận bị đảo thành ba nhân hai, và ta phát hiện ngay vì f đi từ R ba vào R hai. Hai: xếp tọa độ thành dòng thay vì thành cột, ra ma trận chuyển vị. Ba: đổi thứ tự các vectơ trong cơ sở, khiến các cột hoặc các dòng bị đổi chỗ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 7", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$$</div><div class="callout">Cột $j$ = tọa độ của $f(b_j)$ trong $\mathcal B'$ · cỡ $\dim\mathcal B'\times\dim\mathcal B$ · $M=Q^{-1}AP$.</div>`,
            say: "Tóm tắt dạng bảy. Đáp số của ví dụ: ma trận M có dòng trên một, một, một và dòng dưới trừ một, không, không. Nhớ ba điều. Cột thứ j là tọa độ của f của b j trong cơ sở đích. Cỡ ma trận bằng số chiều của cơ sở đích nhân với số chiều của cơ sở nguồn. Và công thức hợp M bằng Q nghịch đảo nhân A nhân P." },
          { html: R`<div class="callout">🎯 Đề thi: đích có 2 vectơ ⇒ <b>Cách 1</b>; đích từ 3 vectơ ⇒ <b>Gauss–Jordan</b>; luôn thử lại bằng $QM=AP$.</div>`,
            say: "Chiến lược thi. Cơ sở đích hai vectơ thì tìm công thức tọa độ và áp vào từng cột. Cơ sở đích từ ba vectơ trở lên thì dùng sơ đồ Gauss Jordan. Và luôn thử lại bằng một phép nhân: Q nhân M phải bằng A P. Video tiếp theo, em sẽ gặp bài tám đầy đủ với cả ý b, và dạng mười về đổi cơ sở P nghịch đảo A P. Hẹn gặp lại em." }
        ]}
      ]}
    ]
  };
})();
