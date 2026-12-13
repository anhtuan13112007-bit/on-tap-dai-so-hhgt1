/* Video giải bài — Chương 4, e8: Bài 8 — Giáo trình (ma trận biểu diễn trong cơ sở chính tắc và trong cặp cơ sở B, B') */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e8"] = {
    id: "g-e8", title: "Bài 8 — Ma trận biểu diễn trong cơ sở chính tắc và trong cặp cơ sở B, B'", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 8 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f:\mathbb R^3\to\mathbb R^2$, $\mathcal B=\big((0,1,1),(1,0,1),(1,1,0)\big)$, $\mathcal B'=\big((1,1),(1,-1)\big)$. Tìm ma trận biểu diễn $f$ trong cơ sở chính tắc và trong các cơ sở $\mathcal B,\mathcal B'$, với:<br>a) $f(x,y,z)=(x,\ y+z)$<br>b) $f(x,y,z)=(x+y+z,\ x+2y+3z)$.</div>`,
            say: "Chào em. Bài tám của giáo trình có hai ánh xạ f từ R ba vào R hai. Ý a: f của x, y, z bằng x, y cộng z. Ý b: f của x, y, z bằng x cộng y cộng z, và x cộng hai y cộng ba z. Cơ sở B của R ba gồm không, một, một; một, không, một; một, một, không. Cơ sở B phẩy của R hai gồm một, một và một, trừ một. Với mỗi ý, ta phải tìm hai ma trận: ma trận trong cơ sở chính tắc và ma trận trong cặp cơ sở B, B phẩy." },
          { html: R`<div class="chips"><span class="chip c1">2 ánh xạ: a), b)</span><span class="chip c2">Cùng một cặp cơ sở $\mathcal B,\mathcal B'$</span><span class="chip c3">Mỗi ý: 2 ma trận</span></div><div class="callout">Tổng cộng <b>4 ma trận</b>, cùng cỡ $2\times3$: hai ma trận chính tắc và hai ma trận $M_{\mathcal B}^{\mathcal B'}(f)$.</div>`,
            say: "Thầy gạch chân. Có hai ánh xạ a và b. Cả hai dùng chung một cặp cơ sở B và B phẩy. Mỗi ánh xạ cần hai ma trận, nên tổng cộng là bốn ma trận. Cả bốn đều có cỡ hai nhân ba, vì không gian đích R hai có số chiều hai, không gian nguồn R ba có số chiều ba. Vì dùng chung cặp cơ sở, ta nên tìm công thức đổi tọa độ một lần rồi dùng lại cho cả hai ý." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Hai dạng trong một bài", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Hai yêu cầu, hai dạng</span>• Ma trận trong <b>cơ sở chính tắc</b> ⇒ Dạng 2: đọc theo dòng, hoặc cột $=f(e_j)$.<br>• Ma trận trong cặp <b>$\mathcal B,\mathcal B'$</b> ⇒ <b>Dạng 7</b>: cột $j$ = tọa độ của $f(b_j)$ trong $\mathcal B'$.</div>`,
            say: "Nhận diện. Bài này gộp hai dạng. Phần ma trận trong cơ sở chính tắc là dạng hai: đọc theo dòng, hoặc cột thứ j là f của e j. Phần ma trận trong cặp cơ sở B và B phẩy là dạng bảy: cột thứ j là tọa độ của f của b j trong cơ sở B phẩy. Dấu hiệu nhận ra dạng bảy là cả hai cơ sở đều không chính tắc." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tọa độ trực tiếp — Ch. III</span><span class="chip c2">Cách 2: Gauss–Jordan — Ch. II</span><span class="chip c3">Cách 3: $Q^{-1}AP$ — Ch. IV §2.3, Ch. V</span></div>`,
            say: "Phần dạng bảy giải được bằng ba cách. Cách một: dùng chương ba, tìm công thức tọa độ trong B phẩy rồi áp vào từng cột. Cách hai: dùng chương hai, sơ đồ Gauss Jordan ghép các vectơ của B phẩy với các ảnh f của b j. Cách ba: dùng công thức hợp ở chương bốn, M bằng Q nghịch đảo nhân A nhân P, cùng nghịch đảo hai nhân hai ở chương năm. Ta làm cả ba, so sánh thời gian." },
          { html: R`<div class="box warn"><span class="lbl">Đừng nhầm</span>Ma trận <b>chính tắc</b> (cột $f(e_j)$) và $M_{\mathcal B}^{\mathcal B'}(f)$ (cột = tọa độ của $f(b_j)$ trong $\mathcal B'$) là <b>hai ma trận khác nhau</b> của cùng một ánh xạ.</div>`,
            say: "Một lưu ý trước khi làm: ma trận chính tắc và ma trận trong cặp cơ sở B, B phẩy là hai ma trận khác nhau của cùng một ánh xạ f. Chúng có cùng cỡ hai nhân ba nên rất dễ lẫn. Chính tắc dùng vectơ đơn vị e j, còn ma trận kia dùng vectơ b j của cơ sở B, và đo kết quả bằng cơ sở B phẩy chứ không bằng cơ sở chính tắc." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Ma trận chuẩn, tọa độ, công thức hợp", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.2 (ví dụ c) · Ch. II</span>$f:K^n\to K^m$ tuyến tính: $f(x)=Ax$ với $A=\big(f(e_1)\ \cdots\ f(e_n)\big)$. Đọc theo dòng: dòng $i$ = hệ số của $x_1,\dots,x_n$ trong tọa độ thứ $i$ của $f(x)$.</div>`,
            say: "Lý thuyết thứ nhất, chương bốn, mục hai chấm hai, ví dụ c, và chương hai. Với f tuyến tính từ K n vào K m, ma trận chuẩn A có cột thứ j là f của e j. Cũng có thể đọc theo dòng: tọa độ thứ i của f của x là một biểu thức bậc nhất theo x một đến x n, và các hệ số của biểu thức ấy chính là dòng thứ i của A. Đây là cách làm phần cơ sở chính tắc." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2 · Ch. III · Ch. II</span>$M_{\mathcal B}^{\mathcal B'}(f)$: <b>cột $j$ = tọa độ của $f(b_j)$ trong $\mathcal B'$</b>. Tìm tọa độ = giải $Qx=c$, $Q$ có cột là $\mathcal B'$. Nhiều vế phải: $(Q\mid c_1\,c_2\,c_3)\to(I\mid x_1\,x_2\,x_3)$.</div>`,
            say: "Lý thuyết thứ hai. Ma trận biểu diễn trong cặp cơ sở B, B phẩy có cột thứ j là tọa độ của f của b j trong B phẩy. Muốn tìm tọa độ của một vectơ c trong B phẩy, ta giải hệ Q nhân x bằng c, trong đó Q có các cột là các vectơ của B phẩy, đó là chương ba. Nhiều vectơ c cùng lúc thì ghép các vế phải cạnh Q và khử Gauss Jordan một lần, đó là chương hai." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.3 · Ch. V</span>$$M_{\mathcal B}^{\mathcal B'}(f)=Q^{-1}\,A\,P,\qquad \begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$ $P$: cột là $\mathcal B$; $Q$: cột là $\mathcal B'$.</div>`,
            say: "Lý thuyết thứ ba, công thức hợp ở mục hai chấm ba: M bằng Q nghịch đảo nhân A nhân P, trong đó P có các cột là các vectơ của B, Q có các cột là các vectơ của B phẩy, A là ma trận chuẩn. Ta cần nghịch đảo của Q, và Q cỡ hai nhân hai nên dùng công thức phụ hợp của chương năm: một chia cho a d trừ b c, nhân ma trận d, trừ b, trừ c, a." }
        ]}
      ]},

      /* ================= CƠ SỞ CHÍNH TẮC ================= */
      { sec: "Cơ sở chính tắc — đọc theo dòng", title: "Hai ma trận chính tắc (≈ 1 phút)", scenes: [
        { title: "Đọc dòng cho ý a) và ý b)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết ma trận chuẩn của $f$ ở ý a) và ý b) bằng cách đọc hệ số của $x,y,z$ trong từng tọa độ.</div>`,
            say: "Trước hết là phần cơ sở chính tắc. Em hãy dừng video và tự viết ma trận chuẩn của f ở ý a và ý b, bằng cách đọc hệ số của x, y, z trong từng tọa độ của f của x, y, z. Mỗi tọa độ cho một dòng của ma trận.", wait: 60 },
          { html: R`<div class="step"><b class="n">a)</b><span>Tọa độ 1 $=x=1x+0y+0z$ ⇒ dòng $(1\ 0\ 0)$.</span></div><div class="step"><b class="n">a)</b><span>Tọa độ 2 $=y+z=0x+1y+1z$ ⇒ dòng $(0\ 1\ 1)$.</span></div>$$A_a=\begin{pmatrix}1&0&0\\0&1&1\end{pmatrix}$$`,
            say: "Ý a. Tọa độ thứ nhất của f là x, tức là một nhân x, cộng không nhân y, cộng không nhân z, nên dòng một là một, không, không. Tọa độ thứ hai là y cộng z, tức là không nhân x, cộng một nhân y, cộng một nhân z, nên dòng hai là không, một, một. Ma trận chuẩn của ý a là A a bằng một, không, không; không, một, một." },
          { html: R`<div class="step"><b class="n">b)</b><span>Tọa độ 1 $=x+y+z$ ⇒ dòng $(1\ 1\ 1)$.</span></div><div class="step"><b class="n">b)</b><span>Tọa độ 2 $=x+2y+3z$ ⇒ dòng $(1\ 2\ 3)$.</span></div>$$A_b=\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}$$`,
            say: "Ý b. Tọa độ thứ nhất là x cộng y cộng z, hệ số một, một, một, nên dòng một là một, một, một. Tọa độ thứ hai là x cộng hai y cộng ba z, hệ số một, hai, ba, nên dòng hai là một, hai, ba. Ma trận chuẩn của ý b là A b bằng một, một, một; một, hai, ba." },
          { html: R`<div class="box pf"><span class="lbl">Kiểm tra bằng $f(e_1)$</span>a) cột 1 $=(1,0)=f(1,0,0)$ ✔ &nbsp; b) cột 1 $=(1,1)=f(1,0,0)$ ✔</div>`,
            say: "Kiểm tra bằng cách cột. Cột thứ nhất của A a là một, không, đúng bằng f của một, không, không, vì x bằng một, y cộng z bằng không. Cột thứ nhất của A b là một, một, đúng bằng f của một, không, không, vì x cộng y cộng z bằng một và x cộng hai y cộng ba z bằng một. Phần cơ sở chính tắc xong, hai ý chỉ mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tọa độ trực tiếp theo B'", title: "Một công thức tọa độ dùng cho cả hai ý (≈ 2 phút / ý)", scenes: [
        { title: "Công thức tọa độ trong B' — làm một lần", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm công thức tọa độ trong $\mathcal B'$: với $(u,v)$ bất kỳ, tìm $a,b$ để $(u,v)=a(1,1)+b(1,-1)$. Rồi thử làm ý a).</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này. Trước hết tìm công thức tọa độ: với u, v bất kỳ, tìm a và b sao cho u, v bằng a nhân một, một cộng b nhân một, trừ một. Sau đó thử áp vào ý a: tính f của ba vectơ của B, rồi đổi sang tọa độ B phẩy.", wait: 60 },
          { html: R`$$\begin{cases}a+b=u\\a-b=v\end{cases}\Rightarrow\ a=\frac{u+v}2,\quad b=\frac{u-v}2$$<div class="callout">Công thức dùng cho <b>mọi cột của cả hai ý</b>.</div>`,
            say: "Giải hệ: a cộng b bằng u và a trừ b bằng v. Cộng hai phương trình, hai a bằng u cộng v, nên a bằng u cộng v chia hai. Trừ hai phương trình, hai b bằng u trừ v, nên b bằng u trừ v chia hai. Vậy tọa độ của u, v trong B phẩy là u cộng v chia hai, và u trừ v chia hai. Công thức này chỉ làm một lần, dùng cho mọi cột của cả hai ý." }
        ]},
        { title: "Ý a) f(x,y,z) = (x, y+z)", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B1</b><span>$f(0,1,1)=(0,\ 1+1)=(0,2)$</span></div><div class="step"><b class="n">B2</b><span>$f(1,0,1)=(1,\ 0+1)=(1,1)$</span></div><div class="step"><b class="n">B3</b><span>$f(1,1,0)=(1,\ 1+0)=(1,1)$</span></div>`,
            say: "Ý a. Tính f của ba vectơ của B. f của không, một, một bằng không, một cộng một, bằng không, hai. f của một, không, một bằng một, không cộng một, bằng một, một. f của một, một, không bằng một, một cộng không, bằng một, một. Hai ảnh sau trùng nhau nên hai cột cuối của ma trận sẽ giống nhau." },
          { html: R`<div class="step"><b class="n">B4</b><span>$(0,2)$: $a=\frac{0+2}2=1$, $b=\frac{0-2}2=-1$.</span></div><div class="step"><b class="n">B5</b><span>$(1,1)$: $a=\frac{1+1}2=1$, $b=\frac{1-1}2=0$ (hai cột).</span></div>`,
            say: "Đổi sang tọa độ B phẩy. Với không, hai: a bằng không cộng hai chia hai, bằng một; b bằng không trừ hai chia hai, bằng trừ một. Cột thứ nhất là một, trừ một. Với một, một: a bằng một cộng một chia hai, bằng một; b bằng một trừ một chia hai, bằng không. Cột thứ hai và cột thứ ba đều là một, không." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số ý a)</span>$$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$$</div>`,
            say: "Xếp ba cột lại: dòng trên một, một, một; dòng dưới trừ một, không, không. Đây là đáp số của ý a, đúng cỡ hai nhân ba, và trùng với ví dụ mẫu của dạng bảy. Ý a mất khoảng hai phút, trong đó phần tìm công thức tọa độ chiếm gần một nửa; sang ý b ta không phải làm lại phần đó." }
        ]},
        { title: "Ý b) f(x,y,z) = (x+y+z, x+2y+3z)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Tính $f(b_1),f(b_2),f(b_3)$, đổi sang tọa độ trong $\mathcal B'$ bằng công thức $\big(\frac{u+v}2,\frac{u-v}2\big)$, rồi xếp cột.</div>`,
            say: "Ý b. Em hãy dừng video và tự làm: tính f của ba vectơ của B với công thức mới, đổi từng ảnh sang tọa độ B phẩy bằng công thức u cộng v chia hai, u trừ v chia hai, rồi xếp thành ba cột. Chú ý các số sẽ có phân số.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(0,1,1)=(0+1+1,\ 0+2+3)=(2,5)$</span></div><div class="step"><b class="n">B2</b><span>$f(1,0,1)=(1+0+1,\ 1+0+3)=(2,4)$</span></div><div class="step"><b class="n">B3</b><span>$f(1,1,0)=(1+1+0,\ 1+2+0)=(2,3)$</span></div>`,
            say: "Tính ba ảnh. f của không, một, một: tọa độ đầu không cộng một cộng một bằng hai; tọa độ sau không cộng hai nhân một cộng ba nhân một, bằng năm. Được hai, năm. f của một, không, một: một cộng không cộng một bằng hai; một cộng không cộng ba bằng bốn. Được hai, bốn. f của một, một, không: một cộng một cộng không bằng hai; một cộng hai cộng không bằng ba. Được hai, ba." },
          { html: R`<div class="step"><b class="n">B4</b><span>$(2,5)$: $a=\frac{2+5}2=\frac72$, $b=\frac{2-5}2=-\frac32$.</span></div><div class="step"><b class="n">B5</b><span>$(2,4)$: $a=\frac{2+4}2=3$, $b=\frac{2-4}2=-1$.</span></div><div class="step"><b class="n">B6</b><span>$(2,3)$: $a=\frac{2+3}2=\frac52$, $b=\frac{2-3}2=-\frac12$.</span></div>`,
            say: "Đổi sang tọa độ B phẩy. Với hai, năm: a bằng hai cộng năm chia hai, bằng bảy phần hai; b bằng hai trừ năm chia hai, bằng trừ ba phần hai. Với hai, bốn: a bằng sáu chia hai, bằng ba; b bằng trừ hai chia hai, bằng trừ một. Với hai, ba: a bằng năm phần hai; b bằng trừ một phần hai. Chú ý b là u trừ v, nên khi u nhỏ hơn v thì b âm." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số ý b)</span>$$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}\frac72&3&\frac52\\-\frac32&-1&-\frac12\end{pmatrix}$$</div><div class="callout">Kiểm tra cột 1: $\frac72(1,1)-\frac32(1,-1)=(2,5)=f(b_1)$ ✔</div>`,
            say: "Xếp ba cột: cột một là bảy phần hai, trừ ba phần hai; cột hai là ba, trừ một; cột ba là năm phần hai, trừ một phần hai. Kiểm tra cột một: bảy phần hai nhân một, một, trừ ba phần hai nhân một, trừ một. Tọa độ đầu: bảy phần hai trừ ba phần hai bằng hai. Tọa độ sau: bảy phần hai cộng ba phần hai bằng năm. Ra hai, năm, đúng bằng f của b một." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Gauss–Jordan (B' | f(B))", title: "Khử một lần cho cả ba cột (≈ 2 phút / ý)", scenes: [
        { title: "Ý b) bằng sơ đồ Gauss–Jordan", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập sơ đồ $(\mathcal B'\mid f(b_1)\ f(b_2)\ f(b_3))$ cho ý b) với ba ảnh $(2,5),(2,4),(2,3)$ rồi khử về $(I_2\mid M)$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử: ghép hai vectơ của B phẩy làm hai cột đầu, ba ảnh hai, năm; hai, bốn; hai, ba làm ba cột sau, rồi khử Gauss Jordan cho khối trái thành ma trận đơn vị cấp hai.", wait: 60 },
          { html: R`<div class="box def"><span class="lbl">$(\mathcal B'\mid f(\mathcal B))$ — ý b)</span><div class="step"><b class="n">D1</b><span>$(1\ \ 1\mid 2\ \ 2\ \ 2)$</span></div><div class="step"><b class="n">D2</b><span>$(1\ -1\mid 5\ \ 4\ \ 3)$</span></div></div>`,
            say: "Lập sơ đồ. Dòng một: một, một, vạch, hai, hai, hai. Dòng hai: một, trừ một, vạch, năm, bốn, ba. Hai cột bên trái là các vectơ của B phẩy, ba cột bên phải là ba ảnh f của b một, b hai, b ba. Ba vế phải ghép cạnh nhau để khử một lần." },
          { html: R`<div class="step"><b class="n">D2</b><span>$D_2\to D_2-D_1$</span></div>$$D_2:\ (0\ -2\mid 3\ \ 2\ \ 1)$$`,
            say: "Dòng hai trừ dòng một. Một trừ một bằng không. Trừ một trừ một bằng trừ hai. Năm trừ hai bằng ba. Bốn trừ hai bằng hai. Ba trừ hai bằng một. Dòng hai mới là không, trừ hai, vạch, ba, hai, một." },
          { html: R`<div class="step"><b class="n">D2</b><span>$D_2\to-\tfrac12D_2$</span></div>$$D_2:\ (0\ \ 1\mid -\tfrac32\ \ -1\ \ -\tfrac12)$$`,
            say: "Nhân dòng hai với trừ một phần hai. Trừ hai nhân trừ một phần hai bằng một. Ba nhân trừ một phần hai bằng trừ ba phần hai. Hai nhân trừ một phần hai bằng trừ một. Một nhân trừ một phần hai bằng trừ một phần hai. Dòng hai mới là không, một, vạch, trừ ba phần hai, trừ một, trừ một phần hai." },
          { html: R`<div class="step"><b class="n">D1</b><span>$D_1\to D_1-D_2$</span></div>$$D_1:\ (1\ \ 0\mid \tfrac72\ \ 3\ \ \tfrac52)$$`,
            say: "Dòng một trừ dòng hai. Hai trừ trừ ba phần hai bằng hai cộng ba phần hai, bằng bảy phần hai. Hai trừ trừ một bằng ba. Hai trừ trừ một phần hai bằng năm phần hai. Dòng một mới là một, không, vạch, bảy phần hai, ba, năm phần hai. Khối trái đã thành ma trận đơn vị." },
          { html: R`<div class="box sum"><span class="lbl">Khối phải là $M$ — trùng Cách 1</span>$$\begin{pmatrix}\frac72&3&\frac52\\-\frac32&-1&-\frac12\end{pmatrix}$$</div>`,
            say: "Khối bên phải chính là ma trận M của ý b: bảy phần hai, ba, năm phần hai; trừ ba phần hai, trừ một, trừ một phần hai. Trùng hoàn toàn với cách một. Còn ý a, ba ảnh là không, hai; một, một; một, một, và cùng ba phép khử cho ra ngay một, một, một; trừ một, không, không. Mỗi ý khoảng hai phút, nhưng phải khử lại từ đầu cho mỗi ý." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — M = Q⁻¹AP", title: "Tính Q⁻¹ một lần, dùng cho cả hai ý (≈ 2 phút / ý)", scenes: [
        { title: "Q⁻¹ và ý b)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $Q^{-1}$ với $Q=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, rồi $AP$ và $M=Q^{-1}AP$ cho ý b), với $P$ có cột là $\mathcal B$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử: tính Q nghịch đảo bằng công thức hai nhân hai, rồi tính A P cho ý b, trong đó A là ma trận chuẩn A b đã tìm ở trên và P có các cột là các vectơ của B, rồi nhân Q nghịch đảo với A P.", wait: 60 },
          { html: R`$$Q^{-1}=\dfrac1{1\cdot(-1)-1\cdot1}\begin{pmatrix}-1&-1\\-1&1\end{pmatrix}=\dfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$$<div class="callout">Tính <b>một lần</b>, dùng cho cả hai ý.</div>`,
            say: "Định thức của Q bằng một nhân trừ một, trừ một nhân một, bằng trừ hai. Hoán đổi hai phần tử trên đường chéo và đổi dấu hai phần tử còn lại, ta được ma trận trừ một, trừ một, trừ một, một. Chia cho trừ hai, ta có Q nghịch đảo bằng một phần hai nhân ma trận một, một, một, trừ một. Ma trận này tính một lần, dùng cho cả hai ý." },
          { html: R`$$AP=\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}=\begin{pmatrix}2&2&2\\5&4&3\end{pmatrix}$$<div class="callout">Các cột là $(2,5),(2,4),(2,3)=f(b_j)$ ✔.</div>`,
            say: "Tính A b nhân P. Dòng một của A b là một, một, một, nhân lần lượt với ba cột của P đều cho hai, vì mỗi cột của P có tổng ba thành phần bằng hai. Dòng hai là một, hai, ba: với cột không, một, một được hai cộng ba bằng năm; với cột một, không, một được một cộng ba bằng bốn; với cột một, một, không được một cộng hai bằng ba. Các cột chính là f của b j đã tính." },
          { html: R`$$M=\dfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}2&2&2\\5&4&3\end{pmatrix}=\dfrac12\begin{pmatrix}7&6&5\\-3&-2&-1\end{pmatrix}$$`,
            say: "Nhân Q nghịch đảo với A P. Dòng một: hai cộng năm bằng bảy, hai cộng bốn bằng sáu, hai cộng ba bằng năm. Dòng hai: hai trừ năm bằng trừ ba, hai trừ bốn bằng trừ hai, hai trừ ba bằng trừ một. Ta có một phần hai nhân ma trận bảy, sáu, năm; trừ ba, trừ hai, trừ một. Chia mỗi phần tử cho hai: bảy phần hai, ba, năm phần hai; trừ ba phần hai, trừ một, trừ một phần hai. Trùng với hai cách trước." },
          { html: R`<div class="box sum"><span class="lbl">Ý a) với $Q^{-1}$ đã có</span>$AP=\begin{pmatrix}0&1&1\\2&1&1\end{pmatrix}$, $Q^{-1}AP=\dfrac12\begin{pmatrix}2&2&2\\-2&0&0\end{pmatrix}=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$ ✔</div>`,
            say: "Ý a, tận dụng Q nghịch đảo đã tính. A a nhân P bằng không, một, một; hai, một, một. Nhân với Q nghịch đảo: dòng một là không cộng hai, một cộng một, một cộng một, tức hai, hai, hai; dòng hai là không trừ hai, một trừ một, một trừ một, tức trừ hai, không, không. Chia hai: một, một, một; trừ một, không, không. Đúng. Cách ba nhanh khi có nhiều ý dùng chung Q nghịch đảo." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Tọa độ trực tiếp</td><td>Ch. III, IV §2.2</td><td>≈ 2 phút / ý</td><td>$\mathcal B'$ có 2 vectơ</td></tr><tr><td>2. Gauss–Jordan</td><td>Ch. II</td><td>≈ 2 phút / ý</td><td>$\mathcal B'$ có ≥ 3 vectơ</td></tr><tr><td>3. $Q^{-1}AP$</td><td>Ch. IV §2.3, V</td><td>≈ 2 phút / ý</td><td>Nhiều ý chung $Q^{-1}$</td></tr></table>`,
            say: "Bảng so sánh. Cả ba cách đều mất khoảng hai phút cho mỗi ý, nhưng khác nhau ở phần lặp lại. Cách một dùng chương ba: công thức tọa độ chỉ tìm một lần. Cách hai dùng chương hai: phải khử lại từ đầu cho mỗi ý, vì vế phải đổi. Cách ba dùng công thức hợp và chương năm: Q nghịch đảo chỉ tính một lần, nhưng mỗi ý còn phải nhân hai ma trận." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Có <b>hai ánh xạ cùng cặp cơ sở</b>, $\mathcal B'$ có 2 vectơ ⇒ <b>Cách 1</b> (một công thức tọa độ, dùng lại cho ý b) hoặc Cách 3 (một $Q^{-1}$). Ma trận chính tắc thì <b>đọc theo dòng</b>.</div>`,
            say: "Cho bài này, cách tốt nhất là cách một, vì có hai ánh xạ chung một cặp cơ sở và B phẩy chỉ có hai vectơ: tìm công thức tọa độ một lần, ý b chỉ còn ba phép tính đơn giản. Cách ba cũng tốt vì Q nghịch đảo dùng lại được, nhưng nhân ma trận dễ sai số hơn. Còn ma trận trong cơ sở chính tắc thì đọc theo dòng, mất chưa đến một phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Cơ sở chính tắc ⇒ đọc theo <b>dòng</b>.<br>② $\mathcal B'$ có 2 vectơ ⇒ công thức tọa độ (Cách 1).<br>③ $\mathcal B'$ có ≥ 3 vectơ ⇒ Gauss–Jordan (Cách 2).<br>④ Nhiều ánh xạ, cùng cặp cơ sở ⇒ làm phần chung <b>một lần</b>.</div>`,
            say: "Quy tắc chung cho bài tương tự. Một: ma trận trong cơ sở chính tắc thì đọc theo dòng. Hai: cơ sở đích có hai vectơ thì tìm công thức tọa độ rồi áp vào từng cột. Ba: cơ sở đích có từ ba vectơ trở lên thì dùng Gauss Jordan. Bốn: có nhiều ánh xạ cùng cặp cơ sở thì phần chung, như công thức tọa độ hay Q nghịch đảo, chỉ làm một lần." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: tổng ba cột</span>$b_1+b_2+b_3=(2,2,2)$ ⇒ $M\begin{pmatrix}1\\1\\1\end{pmatrix}$ là tọa độ của $f(2,2,2)$.<br>b) $M(1,1,1)^T=(9,-3)$ ⇒ $9(1,1)-3(1,-1)=(6,12)=f(2,2,2)$ ✔</div>`,
            say: "Mẹo thử lại nhanh: tổng ba vectơ của B là hai, hai, hai. Nên tổng ba cột của M phải là tọa độ của f của hai, hai, hai trong B phẩy. Ở ý b, tổng ba cột là bảy phần hai cộng ba cộng năm phần hai bằng chín, và trừ ba phần hai trừ một trừ một phần hai bằng trừ ba. Ghép: chín nhân một, một trừ ba nhân một, trừ một bằng sáu, mười hai. Và f của hai, hai, hai bằng sáu, mười hai. Đúng." },
          { html: R`<div class="box"><span class="lbl">Mẹo vuông góc</span>$(1,1)\perp(1,-1)$ ⇒ tọa độ của $w$ trong $\mathcal B'$: $\dfrac{w\cdot(1,1)}2,\ \dfrac{w\cdot(1,-1)}2$ — chính là $\frac{u+v}2,\frac{u-v}2$.<br>Mẹo $Q^{-1}A$ trước: $Q^{-1}A_b=\begin{pmatrix}1&\frac32&2\\0&-\frac12&-1\end{pmatrix}$, rồi nhân $P$.</div>`,
            say: "Hai mẹo nhỏ. Một: vì hai vectơ của B phẩy vuông góc nhau, công thức tọa độ chính là tích vô hướng chia cho hai, và nó trùng với u cộng v chia hai, u trừ v chia hai, nên em không cần giải hệ. Hai: ở cách ba, em có thể nhân Q nghịch đảo với A trước, được ma trận hai nhân ba có số đẹp, rồi mới nhân với P. Thứ tự nhân có thể nhóm lại, nhưng không được đổi chỗ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — lẫn hai ma trận</span>Ma trận chuẩn $A_b=\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}$ <b>không phải</b> $M_{\mathcal B}^{\mathcal B'}$. Đổi tọa độ các cột của $A_b$ sang $\mathcal B'$ cũng <b>sai</b>: phải dùng $f(b_j)$, không phải $f(e_j)$.</div>`,
            say: "Bẫy thứ nhất, lẫn hai ma trận. Ma trận chuẩn của ý b là một, một, một; một, hai, ba. Em không được ghi nó làm đáp số cho phần cặp cơ sở B, B phẩy. Cũng đừng lấy các cột của ma trận chuẩn rồi đổi sang tọa độ B phẩy, vì như thế em đã dùng f của e j thay vì f của b j. Vẫn ra một ma trận hai nhân ba, nhưng sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — dấu và thứ tự</span>• $b=\frac{u-v}2$: $u\lt v$ thì $b$ âm (ý b: $-\frac32,-1,-\frac12$).<br>• Giữ đúng thứ tự $(1,1)$ rồi $(1,-1)$: đảo thứ tự thì đảo hai dòng.<br>• Xếp tọa độ thành <b>cột</b>, không phải dòng.</div>`,
            say: "Bẫy thứ hai, ba lỗi nhỏ. Một: sai dấu của b. Khi u nhỏ hơn v thì b âm, ở ý b cả ba hệ số b đều âm. Hai: đổi thứ tự cơ sở, ví dụ coi cơ sở là một, trừ một rồi một, một, thì hai dòng của ma trận bị đảo chỗ. Ba: xếp tọa độ thành dòng thay vì cột, được ma trận cỡ ba nhân hai, sai cỡ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $A=\begin{pmatrix}1&0&0\\0&1&1\end{pmatrix}$, $M_{\mathcal B}^{\mathcal B'}=\begin{pmatrix}1&1&1\\-1&0&0\end{pmatrix}$<br>b) $A=\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}$, $M_{\mathcal B}^{\mathcal B'}=\begin{pmatrix}\frac72&3&\frac52\\-\frac32&-1&-\frac12\end{pmatrix}$</div>`,
            say: "Tóm tắt Bài tám. Ý a: ma trận chính tắc là một, không, không; không, một, một. Ma trận trong cặp B, B phẩy là một, một, một; trừ một, không, không. Ý b: ma trận chính tắc là một, một, một; một, hai, ba. Ma trận trong cặp B, B phẩy là bảy phần hai, ba, năm phần hai; trừ ba phần hai, trừ một, trừ một phần hai. Cả bốn ma trận đều có cỡ hai nhân ba." },
          { html: R`<div class="callout">🎯 Đề thi: chính tắc ⇒ <b>đọc dòng</b>; cặp $\mathcal B,\mathcal B'$ có 2 vectơ đích ⇒ <b>công thức tọa độ</b> một lần; thử lại bằng tổng ba cột hoặc $QM=AP$.</div>`,
            say: "Chiến lược thi. Ma trận chính tắc thì đọc theo dòng. Ma trận trong cặp B, B phẩy với cơ sở đích hai vectơ thì tìm công thức tọa độ một lần rồi dùng cho mọi cột và mọi ý. Cuối cùng thử lại bằng tổng ba cột, hoặc bằng phép nhân Q nhân M bằng A P. Hẹn gặp em ở video tiếp theo, dạng mười về đổi cơ sở P nghịch đảo A P." }
        ]}
      ]}
    ]
  };
})();
