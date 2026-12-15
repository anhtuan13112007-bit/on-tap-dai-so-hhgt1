/* Video giải bài — Chương 3, d14: Dạng 14 — ví dụ mẫu (bổ sung thành cơ sở, phần bù, tích, thương) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d14"] = {
    id: "g-d14", title: "Dạng 14 — bổ sung thành cơ sở, phần bù đại số, số đối chiều, tích và không gian thương", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 14 — Bổ sung · phần bù · tích · thương</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Bổ sung $(1,1,0,0)$, $(0,1,1,0)$ thành một cơ sở của $\mathbb R^4$.</div>`,
            say: "Chào em. Video này dạy cả dạng mười bốn của chương ba, chứ không chỉ một bài. Ví dụ mẫu của dạng: cho hai vector, một một không không và không một một không, trong R bốn. Hãy bổ sung chúng thành một cơ sở của R bốn. Từ ví dụ này, thầy sẽ dẫn em đi qua phần bù đại số, số đối chiều, không gian tích và không gian thương. Ta đi thật chậm, từng ý một." },
          { html: R`<div class="chips"><span class="chip c1">$\dim\mathbb R^4=4$ ⇒ cơ sở cần 4 vector</span><span class="chip c2">đã có 2 vector</span><span class="chip c3">cần thêm $4-2=2$ vector</span></div><div class="callout">Đếm trước khi làm: <b>số vector cần thêm $=\dim V-$ số vector đã có</b>.</div>`,
            say: "Thầy gạch chân dữ kiện. Không gian R bốn có số chiều bằng bốn, nên một cơ sở cần đúng bốn vector. Đề đã cho hai vector, vậy ta cần thêm đúng hai vector nữa. Đây là phép đếm đầu tiên em nên làm ngay khi thấy đề dạng này: số vector cần thêm bằng số chiều của không gian trừ số vector đã có. Nếu cuối cùng em thêm ba vector thì chắc chắn đã sai ở đâu đó." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra Dạng 14", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">“bổ sung thành cơ sở”</span><span class="chip c2">“phần bù đại số”, “$\operatorname{codim}$”</span><span class="chip c3">“tích $V_1\times V_2$”</span><span class="chip c4">“không gian thương $V/W$”, lớp $[x]$</span></div><div class="box warn"><span class="lbl">Dấu hiệu</span>Gặp một trong các cụm trên trong chương ba ⇒ đây là Dạng 14.</div>`,
            say: "Nhận diện dạng bài. Dạng mười bốn có bốn nhóm từ khóa. Một: bổ sung một hệ thành cơ sở. Hai: tìm phần bù đại số, hoặc tính số đối chiều. Ba: không gian tích của hai không gian. Bốn: không gian thương V chia W, với các lớp x cộng W. Em thấy một trong các cụm đó trong chương ba thì gần như chắc chắn là dạng này." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: bậc thang, thêm $e_j$ ở cột không trụ — Ch. III Mệnh đề 2.4 (iv), §2.6</span><span class="chip c2">Cách 2: thêm từng vector — Ch. III §2.2</span><span class="chip c3">Cách 3: thử rồi kiểm định thức — Ch. V §1.5</span></div>`,
            say: "Bài mẫu có ba cách. Cách một: đưa hệ về bậc thang rồi thêm vector chính tắc ở các cột không có trụ, dùng Mệnh đề hai chấm bốn phần bốn và mục hai chấm sáu của chương ba. Cách hai: thêm từng vector không thuộc không gian sinh của hệ trước, mục hai chấm hai. Cách ba: chọn thử rồi kiểm bằng định thức cấp bốn của chương năm." },
          { html: R`<div class="step"><b class="n">①</b><span>Bổ sung thành cơ sở (Mệnh đề 2.4 iv)</span></div><div class="step"><b class="n">②</b><span>Phần bù $=L$(các vector thêm vào), $\operatorname{codim}$ (§3.2)</span></div><div class="step"><b class="n">③</b><span>Tích: $\dim(V_1\times V_2)$ (§3.3)</span></div><div class="step"><b class="n">④</b><span>Thương: $\dim V/W$, tọa độ của lớp (§3.4)</span></div>`,
            say: "Thầy vẽ bản đồ của video. Từ một ví dụ bổ sung hai vector, ta lấy ra bốn việc. Việc một là bổ sung thành cơ sở. Việc hai là phần bù đại số và số đối chiều. Việc ba là không gian tích. Việc bốn là không gian thương, kể cả tìm tọa độ của một lớp. Ba cách giải ở trên chỉ khác nhau ở việc một, ba việc sau dùng chung kết quả đó." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc nhanh: bổ sung, phần bù, tích, thương", scenes: [
        { title: "Bổ sung thành cơ sở và phần bù", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III — Mệnh đề 2.4 ($\dim V=n$)</span>(iii) $n$ vector ĐLTT ⇒ cơ sở.<br>(iv) Hệ ĐLTT có $\lt n$ vector ⇒ <b>bổ sung</b> được thành cơ sở.</div>`,
            say: "Lý thuyết thứ nhất, chương ba, Mệnh đề hai chấm bốn. Trong không gian n chiều, phần ba nói rằng n vector độc lập tuyến tính là một cơ sở. Phần bốn nói rằng mọi hệ độc lập tuyến tính có ít hơn n vector đều bổ sung được thành cơ sở. Phần bốn cho ta biết bài toán luôn giải được, còn phần ba cho ta cách kiểm: đủ n vector và độc lập là xong." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §3.2 — phần bù đại số, số đối chiều</span>$V=V_1\oplus V_2$ ⇒ $V_2$ là <b>phần bù</b> của $V_1$. Lấy cơ sở $\mathcal B_1$ của $V_1$, bổ sung thành cơ sở $\mathcal B$ của $V$, đặt $V_2=L(\mathcal B\setminus\mathcal B_1)$. $\operatorname{codim}V_1=\dim V-\dim V_1$.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm hai. Phần bù đại số của V một là không gian V hai sao cho V là tổng trực tiếp của V một và V hai. Cách tạo ra nó: lấy cơ sở của V một, bổ sung thành cơ sở của V, rồi lấy không gian sinh bởi các vector vừa thêm. Số chiều của phần bù gọi là số đối chiều, bằng số chiều của V trừ số chiều của V một. Chú ý: phần bù không duy nhất." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao thêm $e_j$ ở cột không trụ là đủ?</span>Sau khi khử Gauss, các dòng có <b>vị trí đầu</b> (trụ) ở các cột khác nhau. $e_j$ có vị trí đầu ở cột $j$. Thêm $e_j$ với $j$ <b>chưa là trụ</b> ⇒ đủ $n$ dòng có $n$ vị trí đầu khác nhau ⇒ hạng $n$.</div>`,
            say: "Lý thuyết thứ ba: vì sao quy tắc thêm vector chính tắc ở cột không có trụ luôn đúng. Sau khi khử Gauss, mỗi dòng khác không có một vị trí đầu, tức là số khác không đầu tiên từ bên trái, và các vị trí đầu nằm ở các cột khác nhau. Vector e j có vị trí đầu ở cột j. Nếu j chưa phải cột trụ thì ta được đủ n dòng với n vị trí đầu khác nhau, nên hạng bằng n." },
          { html: R`<div class="callout">Khử Gauss <b>theo dòng</b> không đổi không gian sinh (Ch. III §2.6, bài lt5) ⇒ thay hệ ban đầu bằng hệ bậc thang vẫn sinh đúng $V_1$, không mất gì.</div>`,
            say: "Một câu để lập luận chặt: khử Gauss theo dòng không làm đổi không gian sinh bởi các dòng, đó là mục hai chấm sáu và bài lt năm. Cho nên dù ta phải đổi hệ ban đầu sang hệ bậc thang, không gian sinh vẫn là V một, và hạng vẫn đúng. Vì vậy quy tắc cột không có trụ không chỉ là mẹo, mà có chứng minh đầy đủ." }
        ]},
        { title: "Tích và không gian thương", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §3.3 — tích</span>$V_1\times V_2=\{(x_1,x_2)\}$, phép toán <b>từng thành phần</b>. $\dim(V_1\times V_2)=\dim V_1+\dim V_2$; cơ sở $(e_i,O)$, $(O,f_j)$.</div>`,
            say: "Lý thuyết thứ tư, mục ba chấm ba, không gian tích. Các phần tử là cặp x một, x hai với x một thuộc V một và x hai thuộc V hai, và hai phép toán thực hiện theo từng thành phần. Số chiều của tích bằng tổng hai số chiều. Cơ sở gồm các cặp e i không, với e i chạy trong cơ sở của V một, và các cặp không, f j, với f j chạy trong cơ sở của V hai." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §3.4 — không gian thương</span>$x\equiv y\pmod W\iff x-y\in W$; lớp $[x]=x+W$; $[x]+[y]=[x+y]$, $\alpha[x]=[\alpha x]$; vector không là $[O]=W$.</div>`,
            say: "Lý thuyết thứ năm, mục ba chấm bốn, không gian thương V chia W. Hai vector x và y gọi là đồng dư modulo W khi hiệu x trừ y thuộc W. Các lớp có dạng x cộng W. Phép cộng lớp bằng lớp của tổng, phép nhân với số bằng lớp của tích, còn vector không của không gian thương là lớp của vector không, chính là W. Điều quan trọng: mọi vector của W đều nằm cùng lớp với vector không." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề</span>$\dim V/W=\dim V-\dim W=\operatorname{codim}W$. Nếu $e_1,\dots,e_m$ là cơ sở của một phần bù của $W$ thì $[e_1],\dots,[e_m]$ là cơ sở của $V/W$.</div>`,
            say: "Mệnh đề cuối cùng của phần lý thuyết. Số chiều của V chia W bằng số chiều của V trừ số chiều của W, cũng chính là số đối chiều của W. Hơn nữa, nếu e một đến e m là cơ sở của một phần bù của W thì các lớp của chúng là cơ sở của V chia W. Nhờ vậy, bổ sung thành cơ sở ở việc một cho ta luôn cơ sở của không gian thương ở việc bốn." }
        ]}
      ]},

      { sec: "Các bước chung của dạng", title: "Ba bước cho mọi bài Dạng 14", scenes: [
        { title: "Quy trình chung", kind: "recall", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Khử Gauss hệ đã cho (theo dòng); thêm $e_j$ ứng với các cột <b>không có trụ</b>.</span></div><div class="step"><b class="n">2</b><span>Phần bù $=L$(các vector thêm); $\operatorname{codim}=\dim V-\dim V_1$.</span></div><div class="step"><b class="n">3</b><span>Tích: cộng số chiều. Thương: trừ số chiều, cơ sở là lớp $[e_j]$ đã thêm.</span></div>`,
            say: "Quy trình chung cho mọi bài của dạng. Bước một: khử Gauss hệ đã cho theo dòng, rồi thêm vector chính tắc ứng với các cột không có trụ. Bước hai: phần bù là không gian sinh bởi các vector vừa thêm, số đối chiều bằng số chiều của V trừ số chiều của hệ cũ. Bước ba: với tích thì cộng số chiều, với thương thì trừ số chiều và lấy cơ sở là các lớp của vector đã thêm." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Bậc thang: thêm e_j ở cột không có trụ", title: "Cách nhanh nhất (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xếp $a=(1,1,0,0)$, $b=(0,1,1,0)$ thành hai dòng. Xác định cột nào có trụ, thêm vector chính tắc ở các cột còn lại, rồi tính hạng ma trận $4\times4$.</div>`,
            say: "Cách một, quy tắc bậc thang. Em hãy dừng video và thử làm theo cách này trước. Xếp hai vector thành hai dòng, xem cột nào có trụ, rồi thêm các vector chính tắc ở những cột còn lại, cuối cùng tính hạng của ma trận bốn dòng bốn cột vừa lập. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Hai vector làm hai dòng:</span></div>$$\begin{pmatrix}1&1&0&0\\0&1&1&0\end{pmatrix}$$<div class="callout">Dòng 1 bắt đầu ở cột 1, dòng 2 bắt đầu ở cột 2 ⇒ <b>đã là bậc thang</b>.</div>`,
            say: "Bước một: xếp a và b thành hai dòng của một ma trận hai nhân bốn. Dòng một có số khác không đầu tiên ở cột một. Dòng hai có số khác không đầu tiên ở cột hai, và bên trái nó toàn số không. Vậy ma trận đã là dạng bậc thang, ta không cần khử Gauss gì thêm." },
          { html: R`<div class="step"><b class="n">2</b><span>Cột có trụ: cột 1 và cột 2.</span></div><div class="step"><b class="n">3</b><span>Cột <b>không</b> có trụ: cột 3 và cột 4 ⇒ thêm $e_3=(0,0,1,0)$, $e_4=(0,0,0,1)$.</span></div><div class="callout">Đúng 2 vector, khớp phép đếm $4-2=2$.</div>`,
            say: "Bước hai: cột nào có trụ. Cột một và cột hai có trụ. Bước ba: các cột không có trụ là cột ba và cột bốn, nên ta thêm vector chính tắc e ba, là không không một không, và e bốn, là không không không một. Ta thêm đúng hai vector, khớp với phép đếm bốn trừ hai bằng hai ở đầu video." },
          { html: R`$$\begin{pmatrix}1&1&0&0\\0&1&1&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$<div class="callout">Dòng 1, 2 là $a,b$; dòng 3, 4 là $e_3,e_4$.</div>`,
            say: "Bước bốn: viết ma trận bốn dòng. Dòng một là a, dòng hai là b, dòng ba là e ba, dòng bốn là e bốn. Em nhìn ma trận này: mọi phần tử dưới đường chéo đều bằng không, nên đây là ma trận tam giác trên." },
          { html: R`<div class="step"><b class="n">4</b><span>Tam giác trên, đường chéo $1,1,1,1$ ⇒ 4 vị trí đầu ở 4 cột khác nhau ⇒ hạng $=4$.</span></div><div class="step"><b class="n">5</b><span>4 vector ĐLTT trong $\mathbb R^4$ ⇒ <b>cơ sở</b> (Mệnh đề 2.4 iii).</span></div>`,
            say: "Bước năm: đường chéo là một, một, một, một, đều khác không, nên bốn dòng có bốn vị trí đầu ở bốn cột khác nhau, hạng bằng bốn. Bước sáu: bốn vector độc lập tuyến tính trong không gian bốn chiều thì là một cơ sở, theo Mệnh đề hai chấm bốn phần ba. Ta không phải kiểm thêm gì, vì quy tắc đã đảm bảo điều này." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả Cách 1</span>Cơ sở $\{a,\,b,\,e_3,\,e_4\}$; phần bù đại số $L(e_3,e_4)$; $\operatorname{codim}L(a,b)=2$. ≈ 2 phút.</div>`,
            say: "Kết quả của cách một: cơ sở của R bốn gồm a, b, e ba, e bốn. Phần bù đại số của không gian sinh bởi a và b là không gian sinh bởi e ba và e bốn, và số đối chiều bằng hai. Toàn bộ chỉ mất khoảng hai phút, vì chỉ cần đọc cột trụ rồi nhìn đường chéo." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Thêm từng vector không thuộc không gian sinh", title: "Đúng lập luận của giáo trình (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $L(a,b)$ dưới dạng tổng quát. Kiểm $e_3\notin L(a,b)$, rồi kiểm $e_4\notin L(a,b,e_3)$.</div>`,
            say: "Cách hai, thêm từng vector. Em hãy dừng video và thử làm theo cách này trước. Viết dạng tổng quát của một vector trong không gian sinh bởi a và b. Rồi kiểm e ba có nằm trong đó không. Nếu không, thêm e ba vào và kiểm tiếp e bốn có nằm trong không gian sinh của a, b, e ba không. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$sa+tb=(s,\ s+t,\ t,\ 0)$$<div class="callout">Mọi vector của $L(a,b)$ có <b>tọa độ thứ 4 bằng 0</b>.</div>`,
            say: "Bước một: một vector bất kỳ của không gian sinh bởi a và b là s nhân a cộng t nhân b, và bằng bộ s, s cộng t, t, không. Hãy chú ý tọa độ thứ tư luôn bằng không, vì cả a lẫn b đều có tọa độ thứ tư bằng không. Dữ kiện này sẽ dùng ở bước sau." },
          { html: R`<div class="step"><b class="n">2</b><span>$e_3\in L(a,b)$ ⇔ $s=0,\ s+t=0,\ t=1$ — <b>vô lý</b> ⇒ $e_3\notin L(a,b)$.</span></div><div class="callout">$a,b$ ĐLTT và $e_3\notin L(a,b)$ ⇒ $\{a,b,e_3\}$ ĐLTT.</div>`,
            say: "Bước hai: giả sử e ba thuộc không gian sinh. Khi đó s bằng không, s cộng t bằng không, và t bằng một. Từ s bằng không và s cộng t bằng không suy ra t bằng không, mâu thuẫn với t bằng một. Vậy e ba không thuộc, và hệ a, b, e ba độc lập tuyến tính, vì thêm một vector nằm ngoài không gian sinh của hệ độc lập thì vẫn độc lập." },
          { html: R`$$L(a,b,e_3)=\{(s,\ s+t,\ t+u,\ 0)\}$$<div class="callout">Tọa độ thứ 4 vẫn bằng $0$ mà $e_4$ có tọa độ thứ 4 bằng $1$ ⇒ $e_4\notin L(a,b,e_3)$.</div>`,
            say: "Bước ba: không gian sinh bởi a, b, e ba gồm các vector s, s cộng t, t cộng u, không, và tọa độ thứ tư vẫn bằng không. Còn e bốn có tọa độ thứ tư bằng một. Vậy e bốn không nằm trong không gian đó, và hệ a, b, e ba, e bốn độc lập tuyến tính." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả Cách 2</span>4 vector ĐLTT trong $\mathbb R^4$ ⇒ cơ sở $\{a,b,e_3,e_4\}$, phần bù $L(e_3,e_4)$. ≈ 4 phút — <b>gấp đôi</b> Cách 1.</div>`,
            say: "Kết luận cách hai: bốn vector độc lập trong R bốn là một cơ sở, cùng đáp số như cách một. Đây chính là lập luận mà giáo trình dùng để chứng minh Mệnh đề hai chấm bốn phần bốn, nên rất đáng hiểu. Nhưng khi thi nó mất khoảng bốn phút, gấp đôi cách một, vì mỗi vector thêm vào phải kiểm riêng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Chọn thử rồi kiểm định thức cấp 4", title: "Mỗi lần thử một định thức (≈ 3 phút / lần)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính định thức khi thêm $e_3,e_4$. Rồi thử thêm $e_1,e_4$ và thêm $e_1,e_2$: cặp nào cho định thức khác $0$?</div>`,
            say: "Cách ba, dùng định thức của chương năm. Em hãy dừng video và thử làm theo cách này trước. Tính định thức bốn nhân bốn khi thêm e ba và e bốn. Sau đó thử thêm e một và e bốn, rồi thử thêm e một và e hai. Cặp nào cho định thức khác không thì cặp đó cho một cơ sở. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$\det\begin{pmatrix}1&1&0&0\\0&1&1&0\\0&0&1&0\\0&0&0&1\end{pmatrix}=1\cdot1\cdot1\cdot1=1\neq0$$`,
            say: "Thử thứ nhất: thêm e ba và e bốn. Ma trận là tam giác trên, nên định thức bằng tích các phần tử trên đường chéo, tức là một nhân một nhân một nhân một, bằng một, khác không. Vậy bốn vector đó là cơ sở, đúng như cách một. Chương năm mục một chấm năm cho ta tính chất định thức của ma trận tam giác." },
          { html: R`$$\det\begin{pmatrix}1&1&0&0\\0&1&1&0\\1&0&0&0\\0&0&0&1\end{pmatrix}=1$$<div class="callout">Khai triển theo dòng cuối $(0,0,0,1)$, còn định thức cấp 3 bằng $1$ ⇒ $L(e_1,e_4)$ <b>cũng</b> là một phần bù.</div>`,
            say: "Thử thứ hai: thêm e một và e bốn. Khai triển theo dòng cuối, chỉ có số một ở góc phải, còn lại một định thức cấp ba, và tính ra bằng một. Vậy định thức bằng một, khác không. Như vậy không gian sinh bởi e một và e bốn cũng là một phần bù của không gian sinh bởi a và b. Đây là bằng chứng cụ thể rằng phần bù không duy nhất." },
          { html: R`<div class="step"><b class="n">3</b><span>Thêm $e_1,e_2$: $a=e_1+e_2$ ⇒ dòng 1 $=$ dòng 3 $+$ dòng 4 ⇒ $\det=0$ ✗.</span></div>`,
            say: "Thử thứ ba: thêm e một và e hai. Lúc này a bằng e một cộng e hai, nên dòng một bằng dòng ba cộng dòng bốn, bốn dòng phụ thuộc tuyến tính, định thức bằng không. Cặp này không cho cơ sở. Cái bẫy là cặp này nhìn rất tự nhiên, nhưng a đã nằm sẵn trong không gian sinh bởi e một và e hai." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả Cách 3</span>$\{a,b,e_3,e_4\}$ và $\{a,b,e_1,e_4\}$ là cơ sở; $\{a,b,e_1,e_2\}$ thì không. Mỗi thử $\approx 3$ phút, và <b>không</b> cho biết cách chọn trước.</div>`,
            say: "Kết luận cách ba. Hai bộ vector bổ sung cho cơ sở, một bộ thì không. Cách này đáng tin và dễ kiểm, nhưng mỗi lần thử mất khoảng ba phút và nó không nói trước cho em nên chọn vector nào. Vì vậy nó hợp để kiểm lại đáp án hơn là để tìm đáp án, ngoại trừ khi số chiều rất nhỏ." }
        ]}
      ]},

      /* ================= HỆ QUẢ ================= */
      { sec: "Phần bù, số đối chiều, tích, thương", title: "Dùng cơ sở vừa tìm cho ba việc còn lại", scenes: [
        { title: "Phần bù và số đối chiều", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>$\mathbb R^4=L(a,b)\oplus L(e_3,e_4)$? Cần $L(a,b)\cap L(e_3,e_4)=\{O\}$.</span></div>$$sa+tb=(s,\ s+t,\ t,\ 0)$$`,
            say: "Bây giờ dùng cơ sở vừa tìm. Việc hai: kiểm trực tiếp rằng R bốn là tổng trực tiếp của không gian sinh bởi a, b và không gian sinh bởi e ba, e bốn. Cần chứng minh giao của hai không gian đó chỉ gồm vector không. Một vector của không gian thứ nhất có dạng s, s cộng t, t, không, với hai số s và t nào đó." },
          { html: R`<div class="step"><b class="n">2</b><span>Thuộc $L(e_3,e_4)$ ⇒ hai tọa độ đầu bằng $0$: $s=0$, $s+t=0$ ⇒ $t=0$ ⇒ vector $=O$.</span></div><div class="callout">$\dim 2+\dim 2=4$ ⇒ $\mathbb R^4=L(a,b)\oplus L(e_3,e_4)$ (§3.1, §3.2).</div>`,
            say: "Vector đó mà thuộc không gian sinh bởi e ba và e bốn thì hai tọa độ đầu phải bằng không. Tức là s bằng không và s cộng t bằng không, suy ra t bằng không, và vector chính là vector không. Giao chỉ có vector không, hai số chiều cộng lại hai cộng hai bằng bốn, nên R bốn là tổng trực tiếp của hai không gian." },
          { html: R`<div class="box sum"><span class="lbl">Số đối chiều</span>$\operatorname{codim}L(a,b)=\dim\mathbb R^4-\dim L(a,b)=4-2=2$ — bằng số vector đã <b>thêm vào</b>.</div>`,
            say: "Số đối chiều của không gian sinh bởi a và b bằng số chiều của R bốn trừ số chiều của không gian đó, tức bốn trừ hai bằng hai. Số này luôn bằng số vector mà ta phải thêm vào, và bằng số chiều của mọi phần bù. Dù chọn phần bù e ba, e bốn hay e một, e bốn thì số chiều vẫn là hai." }
        ]},
        { title: "Không gian tích", kind: "practice", steps: [
          { html: R`<div class="box ex"><span class="lbl">Ví dụ</span>$V_1=L(a,b)$ ($\dim=2$), $V_2=\mathbb R_2[X]$ ($\dim=3$) ⇒ $\dim(V_1\times V_2)=2+3=5$.</div>`,
            say: "Việc ba: không gian tích. Lấy luôn V một là không gian sinh bởi a và b, có số chiều hai, và V hai là không gian các đa thức bậc nhỏ hơn hoặc bằng hai, có số chiều ba. Khi đó tích V một nhân V hai có số chiều bằng hai cộng ba, tức là năm. Chú ý là cộng, không phải nhân hai số chiều." },
          { html: R`<div class="callout">Cơ sở: $(a,O)$, $(b,O)$, $(O,1)$, $(O,X)$, $(O,X^2)$ — đủ 5 vector, mỗi vector là một cặp.</div>`,
            say: "Cơ sở của tích gồm năm cặp. Hai cặp là a, vector không, và b, vector không. Ba cặp là vector không, một; vector không, X; và vector không, X bình. Đủ năm vector, khớp với số chiều. Bài học là cơ sở của tích ghép từ hai cơ sở, mỗi vector chỉ khác không ở một thành phần." }
        ]},
        { title: "Không gian thương", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>$W=L(a,b)$, $V=\mathbb R^4$: $[x]=[y]\iff x-y\in W$. Ví dụ $[a]=[O]$, vì $a-O\in W$.</span></div>`,
            say: "Việc bốn: không gian thương R bốn chia W, với W là không gian sinh bởi a và b. Hai lớp bằng nhau khi hiệu hai vector thuộc W. Ví dụ lớp của a bằng lớp của vector không, vì a trừ vector không bằng a, mà a thuộc W. Mọi vector của W đều bị coi như bằng không trong không gian thương." },
          { html: R`<div class="step"><b class="n">2</b><span>Phần bù $L(e_3,e_4)$ ⇒ $[e_3],[e_4]$ là cơ sở của $V/W$ ⇒ $\dim V/W=2=4-2$.</span></div>`,
            say: "Phần bù là không gian sinh bởi e ba và e bốn, nên theo mệnh đề ở mục ba chấm bốn, hai lớp e ba và e bốn là cơ sở của không gian thương. Vậy số chiều của không gian thương bằng hai, đúng bằng bốn trừ hai. Đây là lý do em phải làm việc một trước: nó cho luôn cơ sở của không gian thương." },
          { html: R`$$(1,2,3,4)=a+b+2e_3+4e_4$$<div class="callout">Kiểm: $(1,1,0,0)+(0,1,1,0)+(0,0,2,0)+(0,0,0,4)=(1,2,3,4)$ ✔.</div>`,
            say: "Tìm tọa độ của một lớp, ví dụ lớp của vector một, hai, ba, bốn. Ta phân tích vector đó theo cơ sở a, b, e ba, e bốn: nó bằng a cộng b cộng hai lần e ba cộng bốn lần e bốn. Kiểm lại bằng cách cộng bốn vector: một, một, không, không cộng không, một, một, không cộng không, không, hai, không cộng không, không, không, bốn, đúng ra một, hai, ba, bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>$[a]=[b]=[O]$ ⇒ $[x]=2[e_3]+4[e_4]$.</span></div><div class="box sum"><span class="lbl">Công thức tổng quát</span>$[x]=(x_1-x_2+x_3)[e_3]+x_4[e_4]$. Thử $x=(1,2,3,4)$: $1-2+3=2$ ✔.</div>`,
            say: "Vì lớp của a và lớp của b đều bằng lớp của vector không, nên lớp của x chỉ còn hai lần lớp e ba cộng bốn lần lớp e bốn. Tọa độ của lớp là hai và bốn. Tổng quát, lớp của x bằng x một trừ x hai cộng x ba, nhân lớp e ba, cộng x bốn nhân lớp e bốn. Thử với một, hai, ba, bốn: một trừ hai cộng ba bằng hai, đúng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Bậc thang + $e_j$</td><td>Ch. III 2.4(iv), §2.6</td><td>≈ 2 phút</td><td>🏆 luôn dùng</td></tr><tr><td>2 Thêm từng vector</td><td>Ch. III §2.2</td><td>≈ 4 phút</td><td>muốn hiểu chứng minh</td></tr><tr><td>3 Định thức</td><td>Ch. V §1.5</td><td>≈ 3 phút / lần</td><td>kiểm lại đáp án</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, bậc thang và thêm vector chính tắc, khoảng hai phút, dùng kiến thức chương ba, luôn dùng được. Cách hai, thêm từng vector, khoảng bốn phút, hợp khi muốn hiểu chứng minh. Cách ba, định thức cấp bốn của chương năm, khoảng ba phút cho mỗi lần thử, hợp để kiểm lại đáp án." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: $a,b$ đã bậc thang, thêm $e_3,e_4$ — 2 phút, kèm câu “tam giác, đường chéo khác 0 ⇒ hạng 4”.</div>`,
            say: "Cho ví dụ này, thầy khuyên luôn dùng cách một. Hai vector đã ở dạng bậc thang, ta chỉ đọc cột trụ, thêm e ba và e bốn, rồi viết một câu: ma trận tam giác, đường chéo khác không, nên hạng bằng bốn. Hai phút, không cần tính định thức, không cần thử đi thử lại." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho Dạng 14</span>① Đếm số vector cần thêm. ② Khử Gauss, thêm $e_j$ ở cột <b>không trụ</b>. ③ Phần bù $=L$(vector thêm), codim $=\dim V-\dim V_1$. ④ Tích: <b>cộng</b>; thương: <b>trừ</b>, cơ sở $[e_j]$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: đếm số vector cần thêm. Hai: khử Gauss và thêm vector chính tắc ở những cột không có trụ. Ba: phần bù là không gian sinh bởi vector thêm vào, số đối chiều bằng số chiều của V trừ số chiều của hệ. Bốn: tích thì cộng số chiều, thương thì trừ số chiều và cơ sở là các lớp của vector thêm vào." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh: cột toàn 0</span>Tọa độ thứ 4 của $a,b$ đều $0$ ⇒ $L(a,b)\subset\{x_4=0\}$ ⇒ <b>bắt buộc</b> có một vector thêm vào có $x_4\neq0$ (ở đây $e_4$).</div>`,
            say: "Mẹo nhìn nhanh số một. Tọa độ thứ tư của a và của b đều bằng không, nên mọi vector của không gian sinh bởi chúng cũng có tọa độ thứ tư bằng không. Vì vậy hệ bổ sung nhất định phải có một vector với tọa độ thứ tư khác không, và e bốn là lựa chọn đơn giản nhất. Em nhìn cột toàn số không trước khi làm gì khác." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: thêm $e_1,e_2$</span>Trông tự nhiên nhưng $a=e_1+e_2$ ⇒ PTTT. Quy tắc “cột không trụ” là điều kiện <b>đủ</b>, không phải <b>cần</b>: $\{e_1,e_4\}$ vẫn đúng, $\{e_1,e_2\}$ thì sai.</div>`,
            say: "Bẫy hay gặp: thêm e một và e hai. Nghe tự nhiên vì hai vector này đứng đầu, nhưng a bằng e một cộng e hai nên hệ phụ thuộc. Cũng nhớ: quy tắc cột không trụ là điều kiện đủ để chắc chắn đúng, chứ không phải điều kiện cần. Cặp e một, e bốn vẫn đúng dù cột một có trụ, còn cặp e một, e hai thì sai. Ta dùng quy tắc để khỏi phải đoán." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>① Đếm: đủ $\dim V$ vector. ② Giao của phần bù với $L(a,b)$ chỉ có $O$ (tọa độ đầu của vector $sa+tb$ khác $0$ trừ khi $s=t=0$).</div>`,
            say: "Thử lại mười giây. Một: đếm xem hệ cuối cùng có đúng bằng số chiều của không gian không. Hai: kiểm phần bù giao với không gian cũ chỉ ở vector không. Với ví dụ, vector s a cộng t b có tọa độ đầu là s và tọa độ ba là t, nên muốn nằm trong không gian sinh bởi e ba, e bốn thì s phải bằng không, và t cũng bằng không. Hai bước này mất chưa đầy mười giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Phần bù <b>không duy nhất</b>: $L(e_3,e_4)$, $L(e_1,e_4)$ đều đúng — đề hỏi “<i>một</i> phần bù”.<br>• Phần bù đại số <b>không cần vuông góc</b> (khác phần bù trực giao).<br>• $\dim(V_1\times V_2)$ là <b>tổng</b>, không phải tích; $\dim V/W=\dim V-\dim W$, không phải $\dim W$.</div>`,
            say: "Các bẫy tiếp theo. Một: phần bù không duy nhất, đề chỉ hỏi một phần bù nên em đưa ra một đáp án đúng là đủ, không cần giống đáp án mẫu. Hai: phần bù đại số không đòi hỏi vuông góc, khác với phần bù trực giao ở chương năm. Ba: số chiều của tích là tổng, không phải tích hai số chiều. Số chiều của không gian thương là hiệu, không phải số chiều của W." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 14", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ mẫu</span>Cơ sở: $a$, $b$, $e_3$, $e_4$.<br>Phần bù: $L(e_3,e_4)$.<br>$\operatorname{codim}=\dim\mathbb R^4/L(a,b)=2$.</div>`,
            say: "Tóm tắt dạng mười bốn qua ví dụ mẫu. Cơ sở của R bốn gồm một một không không, không một một không, không không một không, và không không không một. Phần bù đại số là không gian sinh bởi hai vector chính tắc vừa thêm. Số đối chiều bằng hai, cũng là số chiều của không gian thương R bốn chia không gian sinh bởi a và b." }
        ]},
        { title: "Chiến lược khi thi", kind: "recap", steps: [
          { html: R`<div class="callout">🎯 Đề thi: <b>bổ sung</b> ⇒ bậc thang + $e_j$ ở cột không trụ. <b>Tích</b> ⇒ cộng số chiều. <b>Thương</b> ⇒ trừ số chiều, cơ sở là lớp $[e_j]$. Phần bù không duy nhất.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Thấy chữ bổ sung thì dùng bậc thang và thêm vector chính tắc ở cột không có trụ. Thấy tích thì cộng số chiều. Thấy thương thì trừ số chiều, cơ sở là lớp của các vector đã thêm. Và nhớ phần bù không duy nhất. Em hãy làm lại ví dụ mà không xem video, rồi tự thử bài bổ sung bảy và bài ba của chương này." }
        ]}
      ]}
    ]
  };
})();
