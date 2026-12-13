/* Video giải bài — Chương 4, d4: Dạng 4 — ví dụ mẫu (Xác định ánh xạ tuyến tính khi biết giá trị trên một cơ sở; = Bài 7a) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d4"] = {
    id: "g-d4", title: "Dạng 4 — Xác định ánh xạ tuyến tính từ giá trị trên một cơ sở", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Ví dụ mẫu · Dạng 4 (Bài 7a)</span>Cho $f:\mathbb R^3\to\mathbb R$ là ánh xạ tuyến tính với $f(1,0,1)=1$, $f(0,1,-2)=-1$, $f(-1,-1,0)=3$. Tính $f(a,b,c)$.</div>`,
            say: "Chào em. Hôm nay thầy giải thật chậm một dạng bài rất hay gặp trong chương bốn: biết giá trị của ánh xạ tuyến tính trên một cơ sở, hãy tìm công thức của ánh xạ. Đề: f đi từ R ba vào R, tuyến tính, f của vectơ một, không, một bằng một; f của không, một, trừ hai bằng trừ một; f của trừ một, trừ một, không bằng ba. Hãy tính f của a, b, c." },
          { html: R`<div class="chips"><span class="chip c1">3 vectơ $v_1,v_2,v_3$</span><span class="chip c2">3 giá trị $1,\,-1,\,3$</span><span class="chip c3">nguồn $\mathbb R^3$ (3 chiều)</span><span class="chip c4">đích $\mathbb R$ (1 chiều)</span></div><div class="callout">Gạch chân: <b>ba</b> vectơ trong không gian <b>ba</b> chiều, đích là $\mathbb R$.</div>`,
            say: "Gạch chân dữ kiện. Một: có ba vectơ cho trước. Hai: có ba giá trị tương ứng, một, trừ một và ba. Ba: không gian nguồn có ba chiều, nên ba vectơ này nếu độc lập tuyến tính thì chính là một cơ sở. Bốn: không gian đích là tập số thực, chỉ một chiều. Chi tiết số bốn này sẽ quyết định cách giải nhanh nhất." },
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Em hãy <b>dừng video</b>, thử tìm $f(a,b,c)$ theo cách của em. Hết giờ, mình cùng so sánh <b>4 cách</b>.</div>`,
            say: "Em hãy dừng video lại và tự thử làm bài này theo cách em nghĩ ra đầu tiên, dù chưa chắc đúng. Cố gắng tự làm khoảng hai phút rồi hãy xem tiếp. Sau đó mình sẽ đi qua bốn cách giải khác nhau và so sánh xem cách nào nhanh nhất khi đi thi.", wait: 75 }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra dạng 4", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu nhận ra</span>Đề cho <b>$f(v_1),\dots,f(v_n)$</b> với $v_1,\dots,v_n$ là <b>cơ sở</b> của không gian nguồn, rồi hỏi <b>công thức $f(x)$</b> hoặc $f$ tại một vectơ cụ thể.</div><div class="callout">Từ khóa: “xác định ánh xạ tuyến tính”, “biết giá trị trên…”.</div>`,
            say: "Dấu hiệu để nhận ra dạng này: đề cho giá trị của f trên các vectơ v một đến v n, mà các vectơ ấy là một cơ sở của không gian nguồn, rồi hỏi công thức của f tại vectơ x tổng quát, hoặc giá trị của f tại một vectơ cụ thể. Các từ khóa hay gặp là: xác định ánh xạ tuyến tính, biết giá trị trên một cơ sở." },
          { html: R`<div class="step"><b class="n">1</b><span>Kiểm tra $v_1,\dots,v_n$ là <b>cơ sở</b> (mục 2.1).</span></div><div class="step"><b class="n">2</b><span>Biểu diễn $x=\sum c_iv_i$, rồi $f(x)=\sum c_if(v_i)$.</span></div><div class="step"><b class="n">3</b><span>Hoặc dùng ma trận: Gauss–Jordan $(v_i\mid f(v_i))\to(I\mid f(e_j))$.</span></div>`,
            say: "Ba bước chung của dạng này. Bước một: kiểm tra các vectơ cho trước thật sự là một cơ sở, vì mục hai chấm một của giáo trình chỉ đúng khi có điều đó. Bước hai: viết x thành tổ hợp tuyến tính của các v i, rồi f của x bằng tổ hợp tương ứng của các f của v i. Bước ba, cách khác: dùng ma trận và khử Gauss Jordan để ra ngay ảnh của các vectơ chính tắc." },
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Ý tưởng</b></td><td><b>Kiến thức</b></td></tr><tr><td>1</td><td>đặt ẩn $f(e_j)$</td><td>Ch. IV §2.1</td></tr><tr><td>2</td><td>phân tích $x$ theo cơ sở</td><td>Ch. III</td></tr><tr><td>3</td><td>$A=F\,V^{-1}$</td><td>Ch. II, V, IV</td></tr><tr><td>4</td><td>Gauss–Jordan theo dòng</td><td>Ch. II</td></tr></table>`,
            say: "Bài này có bốn cách. Cách một: đặt ẩn là ảnh của các vectơ chính tắc, dùng mục hai chấm một chương bốn. Cách hai: phân tích x theo cơ sở đã cho, dùng tọa độ của chương ba. Cách ba: viết A bằng F nhân V nghịch đảo, dùng nghịch đảo ma trận của chương hai và chương năm. Cách bốn: khử Gauss Jordan theo dòng, chương hai. Thầy sẽ giải cả bốn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại lý thuyết cho từng cách", scenes: [
        { title: "Mệnh đề 2.1 và điều kiện cơ sở", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, mục 2.1</span>$(e_1,\dots,e_n)$ là cơ sở của $V$, $f_1,\dots,f_n\in V'$ <b>tùy ý</b> ⇒ tồn tại <b>duy nhất</b> $f$ tuyến tính với $f(e_i)=f_i$.</div><div class="callout">“Biết ảnh của một <b>cơ sở</b> là biết tất cả.”</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm một chương bốn. Cho một cơ sở của V và n vectơ tùy ý của không gian đích, thì tồn tại duy nhất một ánh xạ tuyến tính gửi từng vectơ cơ sở đến vectơ đã cho. Nói gọn: biết ảnh của một cơ sở là biết tất cả. Đó là lý do đề chỉ cần cho ba giá trị mà ta tìm được cả công thức." },
          { html: R`<div class="box def"><span class="lbl">Ch. V · Ch. III</span>$n$ vectơ trong $K^n$ là cơ sở $\iff\det(v_1,\dots,v_n)\neq0$.</div><div class="step"><b class="n">•</b><span>Cột là $v_1,v_2,v_3$: $V=\begin{pmatrix}1&0&-1\\0&1&-1\\1&-2&0\end{pmatrix}$.</span></div>`,
            say: "Lý thuyết thứ hai: n vectơ trong K mũ n là một cơ sở khi và chỉ khi định thức của chúng khác không. Đây là kiến thức chương năm kết hợp với khái niệm cơ sở của chương ba. Ta xếp ba vectơ thành ba cột của ma trận V: cột một là một, không, một; cột hai là không, một, trừ hai; cột ba là trừ một, trừ một, không." },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển theo dòng 1: $\det V=1\cdot\begin{vmatrix}1&-1\\-2&0\end{vmatrix}+(-1)\cdot\begin{vmatrix}0&1\\1&-2\end{vmatrix}$.</span></div><div class="step"><b class="n">2</b><span>$=1\cdot(0-2)+(-1)\cdot(0-1)=-2+1=-1\neq0$.</span></div><div class="callout">$\det V=-1\neq0$ ⇒ $(v_1,v_2,v_3)$ là cơ sở ⇒ $f$ tồn tại và duy nhất.</div>`,
            say: "Tính định thức, khai triển theo dòng một. Số hạng thứ nhất: một nhân định thức hai nhân hai gồm một, trừ một, trừ hai, không, bằng một nhân, không trừ hai, tức trừ hai. Số hạng thứ hai: trừ một nhân định thức không, một, một, trừ hai, bằng trừ một nhân, trừ một, tức cộng một. Tổng là trừ hai cộng một bằng trừ một, khác không. Vậy là cơ sở." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, mục 2.2 · Ch. II</span>Cột $j$ của ma trận chính tắc $A$ là $f(e_j)$. Nếu $AV=F$ ($F$ có cột $f(v_j)$) thì $A=F\,V^{-1}$.</div>`,
            say: "Lý thuyết thứ ba, cho cách ba và cách bốn: ma trận chuẩn A của f có cột j chính là f của e j. Nếu gọi F là ma trận có các cột là f của v j, thì A nhân V bằng F, vì A nhân từng cột v j cho ra f của v j. Do V khả nghịch, ta suy ra A bằng F nhân V nghịch đảo. Nghịch đảo ma trận là kiến thức của chương hai và chương năm." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đặt ẩn", title: "Đặt ẩn các giá trị trên cơ sở chính tắc", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Cách 1: gọi $p=f(e_1)$, $q=f(e_2)$, $r=f(e_3)$ rồi lập hệ 3 phương trình. Em hãy <b>dừng video</b> và thử.</div>`,
            say: "Cách một. Gợi ý: gọi p, q, r lần lượt là f của e một, f của e hai, f của e ba, rồi viết ba phương trình từ ba dữ kiện. Em hãy dừng video và thử giải hệ này trước khi nghe thầy làm, chỉ mất khoảng hai phút.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f:\mathbb R^3\to\mathbb R$ tuyến tính nên $f(a,b,c)=a\,f(e_1)+b\,f(e_2)+c\,f(e_3)$.</span></div><div class="callout">Đặt $p=f(e_1)$, $q=f(e_2)$, $r=f(e_3)$ ⇒ $f(a,b,c)=pa+qb+rc$.</div>`,
            say: "Bước một. Vì f tuyến tính, vectơ a, b, c bằng a nhân e một cộng b nhân e hai cộng c nhân e ba, nên f của a, b, c bằng a nhân f của e một, cộng b nhân f của e hai, cộng c nhân f của e ba. Ta đặt ba số chưa biết p, q, r. Vậy f của a, b, c bằng p nhân a cộng q nhân b cộng r nhân c. Bài toán quy về tìm ba số p, q, r." },
          { html: R`<div class="step"><b class="n">B2</b><span>$f(1,0,1)=p\cdot1+q\cdot0+r\cdot1=1$</span></div><div class="callout">⇒ $p+r=1$ (1)</div>`,
            say: "Bước hai. Thay vectơ thứ nhất, một, không, một, vào công thức: p nhân một, cộng q nhân không, cộng r nhân một, và phải bằng một. Suy ra phương trình một: p cộng r bằng một." },
          { html: R`<div class="step"><b class="n">B3</b><span>$f(0,1,-2)=p\cdot0+q\cdot1+r\cdot(-2)=-1$</span></div><div class="callout">⇒ $q-2r=-1$ (2)</div>`,
            say: "Vectơ thứ hai, không, một, trừ hai: p nhân không, cộng q nhân một, cộng r nhân trừ hai, bằng trừ một. Ta được phương trình hai: q trừ hai r bằng trừ một." },
          { html: R`<div class="step"><b class="n">B4</b><span>$f(-1,-1,0)=p\cdot(-1)+q\cdot(-1)+r\cdot0=3$</span></div><div class="callout">⇒ $-p-q=3$ (3)</div>`,
            say: "Vectơ thứ ba, trừ một, trừ một, không: p nhân trừ một, cộng q nhân trừ một, cộng r nhân không, bằng ba. Ta được phương trình ba: trừ p trừ q bằng ba. Như vậy có hệ ba phương trình ba ẩn." },
          { html: R`<div class="step"><b class="n">B5</b><span>Từ (1): $p=1-r$.</span></div><div class="step"><b class="n">B6</b><span>Từ (2): $q=2r-1$.</span></div><div class="callout">Hai ẩn $p,q$ đã được biểu diễn theo $r$.</div>`,
            say: "Giải hệ bằng phép thế. Từ phương trình một, p bằng một trừ r. Từ phương trình hai, q bằng hai r trừ một. Như vậy hai ẩn p và q đều đã được viết theo r, chỉ còn phương trình ba chưa dùng." },
          { html: R`<div class="step"><b class="n">B7</b><span>Thế vào (3): $-(1-r)-(2r-1)=3$.</span></div><div class="step"><b class="n">B8</b><span>$-1+r-2r+1=-r$ ⇒ $-r=3$ ⇒ $r=-3$.</span></div>`,
            say: "Thế vào phương trình ba: trừ trong ngoặc một trừ r, trừ trong ngoặc hai r trừ một, bằng ba. Phá ngoặc: trừ một, cộng r, trừ hai r, cộng một. Số trừ một và cộng một triệt tiêu, còn r trừ hai r bằng trừ r. Vậy trừ r bằng ba, suy ra r bằng trừ ba." },
          { html: R`<div class="step"><b class="n">B9</b><span>$p=1-r=1-(-3)=4$.</span></div><div class="step"><b class="n">B10</b><span>$q=2r-1=2\cdot(-3)-1=-7$.</span></div>`,
            say: "Tính hai ẩn còn lại. p bằng một trừ r, bằng một trừ trừ ba, bằng bốn. q bằng hai r trừ một, bằng hai nhân trừ ba, trừ một, bằng trừ sáu trừ một, bằng trừ bảy. Vậy p bằng bốn, q bằng trừ bảy, r bằng trừ ba." },
          { html: R`<div class="ans-line">$f(a,b,c)=4a-7b-3c$</div><div class="box ex"><span class="lbl">Thử lại 10 giây</span>$(1,0,1)$: $4-3=1$ ✔ · $(0,1,-2)$: $-7+6=-1$ ✔ · $(-1,-1,0)$: $-4+7=3$ ✔</div>`,
            say: "Kết luận: f của a, b, c bằng bốn a trừ bảy b trừ ba c. Thử lại ngay: vectơ một, không, một cho bốn trừ ba bằng một, đúng. Vectơ không, một, trừ hai cho trừ bảy cộng sáu bằng trừ một, đúng. Vectơ trừ một, trừ một, không cho trừ bốn cộng bảy bằng ba, đúng. Cách một xong trong khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Phân tích theo cơ sở", title: "Viết (a,b,c) theo cơ sở đã cho", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Cách 2: viết $(a,b,c)=\alpha v_1+\beta v_2+\gamma v_3$, tìm $\alpha,\beta,\gamma$ theo $a,b,c$. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách hai: phân tích vectơ a, b, c theo cơ sở đã cho, tức tìm anpha, bêta, gamma sao cho a, b, c bằng anpha v một cộng bêta v hai cộng gamma v ba. Em dừng video và thử trước, chú ý rằng hệ phương trình lần này có vế phải là chữ a, b, c.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$(a,b,c)=\alpha v_1+\beta v_2+\gamma v_3$ ⇒ $f(a,b,c)=\alpha f(v_1)+\beta f(v_2)+\gamma f(v_3)$.</span></div><div class="callout">$f(a,b,c)=\alpha\cdot1+\beta\cdot(-1)+\gamma\cdot3=\alpha-\beta+3\gamma$.</div>`,
            say: "Bước một: nếu a, b, c bằng anpha v một cộng bêta v hai cộng gamma v ba, thì vì f tuyến tính, f của a, b, c bằng anpha f của v một, cộng bêta f của v hai, cộng gamma f của v ba. Thay các giá trị một, trừ một, ba, ta được anpha trừ bêta cộng ba gamma. Chỉ còn phải tìm ba hệ số." },
          { html: R`<div class="step"><b class="n">B2</b><span>Tọa độ 1: $\alpha\cdot1+\beta\cdot0+\gamma\cdot(-1)=a$ ⇒ $\alpha-\gamma=a$.</span></div><div class="step"><b class="n">B3</b><span>Tọa độ 2: $\beta-\gamma=b$.</span></div><div class="step"><b class="n">B4</b><span>Tọa độ 3: $\alpha-2\beta=c$.</span></div>`,
            say: "Bước hai: so sánh từng tọa độ. Tọa độ thứ nhất: anpha nhân một, cộng gamma nhân trừ một, bằng a, nên anpha trừ gamma bằng a. Tọa độ thứ hai: bêta trừ gamma bằng b. Tọa độ thứ ba: anpha nhân một, cộng bêta nhân trừ hai, bằng c, nên anpha trừ hai bêta bằng c. Ta có hệ ba phương trình ba ẩn, vế phải là a, b, c." },
          { html: R`<div class="step"><b class="n">B5</b><span>$\alpha=a+\gamma$ và $\beta=b+\gamma$.</span></div><div class="step"><b class="n">B6</b><span>Thế vào $\alpha-2\beta=c$: $a+\gamma-2b-2\gamma=c$.</span></div><div class="callout">⇒ $\gamma=a-2b-c$.</div>`,
            say: "Giải bằng phép thế. Từ phương trình một, anpha bằng a cộng gamma. Từ phương trình hai, bêta bằng b cộng gamma. Thế vào phương trình ba: a cộng gamma, trừ hai b, trừ hai gamma, bằng c. Gamma trừ hai gamma còn trừ gamma, nên trừ gamma bằng c trừ a cộng hai b. Vậy gamma bằng a trừ hai b trừ c." },
          { html: R`<div class="step"><b class="n">B7</b><span>$\alpha=a+\gamma=a+(a-2b-c)=2a-2b-c$.</span></div><div class="step"><b class="n">B8</b><span>$\beta=b+\gamma=b+(a-2b-c)=a-b-c$.</span></div>`,
            say: "Tính hai hệ số còn lại. Anpha bằng a cộng gamma, bằng a cộng a trừ hai b trừ c, bằng hai a trừ hai b trừ c. Bêta bằng b cộng gamma, bằng b cộng a trừ hai b trừ c, bằng a trừ b trừ c. Ta kiểm tra phương trình ba cho chắc: anpha trừ hai bêta bằng hai a trừ hai b trừ c, trừ hai a cộng hai b cộng hai c, bằng c. Đúng." },
          { html: R`<div class="step"><b class="n">B9</b><span>$f=\alpha-\beta+3\gamma=(2a-2b-c)-(a-b-c)+3(a-2b-c)$.</span></div><div class="step"><b class="n">B10</b><span>Hệ số $a$: $2-1+3=4$; hệ số $b$: $-2+1-6=-7$; hệ số $c$: $-1+1-3=-3$.</span></div><div class="ans-line">$f(a,b,c)=4a-7b-3c$</div>`,
            say: "Thay vào f bằng anpha trừ bêta cộng ba gamma. Gom hệ số của a: hai trừ một cộng ba bằng bốn. Hệ số của b: trừ hai cộng một, trừ sáu, bằng trừ bảy. Hệ số của c: trừ một cộng một trừ ba bằng trừ ba. Kết quả trùng với cách một: bốn a trừ bảy b trừ ba c. Cách này đúng nhưng dài, khoảng năm phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — A = F · V⁻¹", title: "Ma trận chuẩn bằng nghịch đảo", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Cách 3: $AV=F$ ⇒ $A=FV^{-1}$. Em <b>dừng video</b>, thử tìm $V^{-1}$ ($3\times3$) bằng Gauss–Jordan rồi nhân.</div>`,
            say: "Cách ba: A nhân V bằng F, suy ra A bằng F nhân V nghịch đảo. Em dừng video, thử tìm nghịch đảo của ma trận ba nhân ba V bằng Gauss Jordan, rồi nhân với F. Em sẽ thấy việc tìm nghịch đảo ba nhân ba tốn công thế nào.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$V=\begin{pmatrix}1&0&-1\\0&1&-1\\1&-2&0\end{pmatrix}$, $F=\begin{pmatrix}1&-1&3\end{pmatrix}$ (cột $f(v_j)$).</span></div><div class="callout">Cần $V^{-1}$: khử $(V\mid I_3)$ thành $(I_3\mid V^{-1})$ (Ch. II).</div>`,
            say: "Bước một: V có các cột là ba vectơ cơ sở, F là ma trận một dòng ba cột gồm các giá trị một, trừ một, ba. Cần tìm V nghịch đảo. Ta dùng Gauss Jordan: viết V cạnh ma trận đơn vị ba nhân ba, biến đổi dòng sao cho vế trái thành đơn vị, thì vế phải là V nghịch đảo. Vì có sáu cột, thầy chỉ ghi các dòng thay đổi." },
          { html: R`<div class="step"><b class="n">B2</b><span>$R_3\leftarrow R_3-R_1$: dòng 3 mới là</span></div>$$\left(\begin{array}{ccc|ccc}0&-2&1&-1&0&1\end{array}\right)$$`,
            say: "Bước hai: lấy dòng ba trừ dòng một để khử số một ở vị trí đầu. Dòng ba cũ là một, trừ hai, không, đứng cạnh không, không, một. Dòng ba mới thành không, trừ hai, một, và bên phải là trừ một, không, một." },
          { html: R`<div class="step"><b class="n">B3</b><span>$R_3\leftarrow R_3+2R_2$ (dòng 2 là $0,1,-1\mid0,1,0$):</span></div>$$\left(\begin{array}{ccc|ccc}0&0&-1&-1&2&1\end{array}\right)$$`,
            say: "Bước ba: cộng hai lần dòng hai vào dòng ba để khử số trừ hai. Dòng hai là không, một, trừ một, cạnh không, một, không. Hai lần dòng hai là không, hai, trừ hai, cạnh không, hai, không. Cộng vào dòng ba được không, không, trừ một, cạnh trừ một, hai, một." },
          { html: R`<div class="step"><b class="n">B4</b><span>$R_3\leftarrow-R_3$:</span></div>$$\left(\begin{array}{ccc|ccc}0&0&1&1&-2&-1\end{array}\right)$$`,
            say: "Bước bốn: đổi dấu dòng ba để có phần tử trụ bằng một. Dòng ba bây giờ là không, không, một, cạnh một, trừ hai, trừ một. Đây chính là dòng ba của V nghịch đảo." },
          { html: R`<div class="step"><b class="n">B5</b><span>$R_1\leftarrow R_1+R_3$ ⇒ dòng 1: $(1,0,0\mid2,-2,-1)$.</span></div><div class="step"><b class="n">B6</b><span>$R_2\leftarrow R_2+R_3$ ⇒ dòng 2: $(0,1,0\mid1,-1,-1)$.</span></div>`,
            say: "Bước năm: dòng một cộng dòng ba. Vế trái thành một, không, không; vế phải là không, không, một cộng một, trừ hai, trừ một, được hai, trừ hai, trừ một. Bước sáu: dòng hai cộng dòng ba, vế trái thành không, một, không; vế phải là không, một, không cộng một, trừ hai, trừ một, được một, trừ một, trừ một." },
          { html: R`<div class="callout">$V^{-1}=\begin{pmatrix}2&-2&-1\\1&-1&-1\\1&-2&-1\end{pmatrix}$</div><div class="box ex"><span class="lbl">Thử</span>Dòng 1 của $V$ nhân cột 1 của $V^{-1}$: $1\cdot2+0\cdot1+(-1)\cdot1=1$ ✔</div>`,
            say: "Vậy V nghịch đảo có ba dòng: hai, trừ hai, trừ một; một, trừ một, trừ một; một, trừ hai, trừ một. Thử một ô cho chắc: dòng một của V là một, không, trừ một, nhân cột một của V nghịch đảo là hai, một, một, được hai cộng không trừ một, bằng một. Đúng, đúng bằng phần tử đường chéo của ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">B7</b><span>$A=F\,V^{-1}=(1\ \ -1\ \ 3)\,V^{-1}$.</span></div><div class="step"><b class="n">B8</b><span>Cột 1: $1\cdot2+(-1)\cdot1+3\cdot1=4$.</span></div><div class="step"><b class="n">B9</b><span>Cột 2: $1\cdot(-2)+(-1)(-1)+3(-2)=-7$.</span></div><div class="step"><b class="n">B10</b><span>Cột 3: $1\cdot(-1)+(-1)(-1)+3(-1)=-3$.</span></div>`,
            say: "Bước bảy: A bằng F nhân V nghịch đảo, là dòng một, trừ một, ba nhân ma trận. Cột một: một nhân hai, cộng trừ một nhân một, cộng ba nhân một, bằng hai trừ một cộng ba bằng bốn. Cột hai: một nhân trừ hai, cộng trừ một nhân trừ một, cộng ba nhân trừ hai, bằng trừ hai cộng một trừ sáu, bằng trừ bảy. Cột ba: trừ một cộng một trừ ba bằng trừ ba." },
          { html: R`<div class="ans-line">$A=(4\ \ -7\ \ -3)\ \Rightarrow\ f(a,b,c)=4a-7b-3c$</div><div class="callout">Đúng, nhưng với $3\times3$ phải tìm $V^{-1}$ — mất khoảng 5 phút.</div>`,
            say: "Vậy A bằng bốn, trừ bảy, trừ ba, và f của a, b, c bằng bốn a trừ bảy b trừ ba c, giống hai cách trước. Cách này đúng, nhưng với ma trận ba nhân ba, riêng việc tìm nghịch đảo đã mất nhiều bước, tổng cộng khoảng năm phút. Ma trận hai nhân hai thì khác hẳn, mình sẽ thấy ở bài bảy b." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Gauss–Jordan theo dòng", title: "Một lần khử ra mọi f(e_j)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Cách 4: xếp $(v_i\mid f(v_i))$ theo <b>dòng</b>, khử thành $(e_j\mid f(e_j))$. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách bốn: xếp từng vectơ v i cùng giá trị f của v i thành một dòng, rồi biến đổi dòng để vế trái thành các vectơ chính tắc. Khi đó vế phải chính là f của các vectơ chính tắc. Em dừng video và thử trước.", wait: 75 },
          { html: R`<div class="callout">Vì sao đúng? Một phép biến đổi dòng tạo vectơ $u=\sum c_iv_i$ ở bên trái và $\sum c_if(v_i)=f(u)$ ở bên phải (vì $f$ tuyến tính). Vế phải <b>luôn bằng $f$ của vế trái</b>.</div>`,
            say: "Vì sao cách này đúng? Mỗi phép biến đổi dòng cho ra ở vế trái một tổ hợp u bằng tổng c i nhân v i, và vế phải là tổng c i nhân f của v i. Do f tuyến tính, tổng ấy đúng bằng f của u. Vậy vế phải luôn là f của vế trái. Mục tiêu: đưa vế trái về các vectơ chính tắc, khi đó vế phải đọc ra ngay f của chúng." },
          { html: R`$$\left(\begin{array}{ccc|c}1&0&1&1\\0&1&-2&-1\\-1&-1&0&3\end{array}\right)$$<div class="callout">Mỗi dòng: $v_i\mid f(v_i)$.</div>`,
            say: "Ma trận ban đầu có ba dòng. Dòng một: một, không, một, vạch đứng, một. Dòng hai: không, một, trừ hai, vạch đứng, trừ một. Dòng ba: trừ một, trừ một, không, vạch đứng, ba. Bên trái là vectơ, bên phải là giá trị của f." },
          { html: R`<div class="step"><b class="n">B1</b><span>$R_3\leftarrow R_3+R_1$: $(0,-1,1\mid 3+1)$.</span></div>$$\left(\begin{array}{ccc|c}0&-1&1&4\end{array}\right)$$`,
            say: "Bước một: dòng ba cộng dòng một để khử số trừ một ở đầu. Vế trái: trừ một, trừ một, không cộng một, không, một, bằng không, trừ một, một. Vế phải: ba cộng một bằng bốn." },
          { html: R`<div class="step"><b class="n">B2</b><span>$R_3\leftarrow R_3+R_2$: $(0,0,-1\mid4-1)$.</span></div>$$\left(\begin{array}{ccc|c}0&0&-1&3\end{array}\right)$$`,
            say: "Bước hai: dòng ba cộng dòng hai để khử số trừ một ở giữa. Vế trái: không, trừ một, một cộng không, một, trừ hai, bằng không, không, trừ một. Vế phải: bốn cộng trừ một, bằng ba." },
          { html: R`<div class="step"><b class="n">B3</b><span>$R_3\leftarrow-R_3$: $(0,0,1\mid-3)$.</span></div><div class="callout">Vế trái là $e_3$ ⇒ $f(e_3)=-3$.</div>`,
            say: "Bước ba: đổi dấu cả dòng ba. Vế trái thành không, không, một, đó là e ba. Vế phải thành trừ ba. Vậy f của e ba bằng trừ ba. Đúng với kết quả r bằng trừ ba ở cách một." },
          { html: R`<div class="step"><b class="n">B4</b><span>$R_1\leftarrow R_1-R_3$: $(1,0,0\mid1-(-3))=(1,0,0\mid4)$ ⇒ $f(e_1)=4$.</span></div><div class="step"><b class="n">B5</b><span>$R_2\leftarrow R_2+2R_3$: $(0,1,0\mid-1+2(-3))=(0,1,0\mid-7)$ ⇒ $f(e_2)=-7$.</span></div>`,
            say: "Bước bốn: dòng một trừ dòng ba. Vế trái thành một, không, không, tức e một. Vế phải là một trừ trừ ba, bằng bốn. Vậy f của e một bằng bốn. Bước năm: dòng hai cộng hai lần dòng ba. Vế trái thành không, một, không, tức e hai. Vế phải là trừ một cộng hai nhân trừ ba, bằng trừ bảy. Vậy f của e hai bằng trừ bảy." },
          { html: R`$$\left(\begin{array}{ccc|c}1&0&0&4\\0&1&0&-7\\0&0&1&-3\end{array}\right)$$<div class="ans-line">$f(a,b,c)=4a-7b-3c$</div>`,
            say: "Ma trận cuối cùng cho f của e một bằng bốn, f của e hai bằng trừ bảy, f của e ba bằng trừ ba. Vì f của a, b, c bằng a nhân f của e một, cộng b nhân f của e hai, cộng c nhân f của e ba, nên f của a, b, c bằng bốn a trừ bảy b trừ ba c. Cách này chỉ mất khoảng ba phút và cho kết quả ngay cả khi đích có nhiều chiều." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh bốn cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1 đặt ẩn</td><td>IV</td><td>≈ 2′</td><td>đích $\mathbb R$</td></tr><tr><td>2 phân tích</td><td>III</td><td>≈ 5′</td><td>cần $f$ tại vài điểm</td></tr><tr><td>3 $FV^{-1}$</td><td>II, V</td><td>≈ 5′</td><td>cơ sở $2\times2$</td></tr><tr><td>4 Gauss–Jordan</td><td>II</td><td>≈ 3′</td><td>đích $\mathbb R^m$, $m\ge2$</td></tr></table>`,
            say: "Bảng so sánh. Cách một, đặt ẩn, dùng kiến thức chương bốn, mất khoảng hai phút, dùng khi đích là tập số thực. Cách hai, phân tích theo cơ sở, chương ba, khoảng năm phút, dùng khi đề chỉ cần f tại vài điểm cụ thể. Cách ba, F nhân V nghịch đảo, chương hai và chương năm, khoảng năm phút, đáng dùng khi cơ sở chỉ có hai vectơ. Cách bốn, Gauss Jordan, chương hai, khoảng ba phút, dùng khi đích có từ hai chiều trở lên." },
          { html: R`<div class="box sum"><span class="lbl">Nhanh nhất cho bài này</span><b>Cách 1</b> — đích là $\mathbb R$ nên chỉ có <b>ba ẩn</b>, hệ ba phương trình dễ thế.</div><div class="box sum"><span class="lbl">Quy tắc chung</span>Đích $\mathbb R$ ⇒ Cách 1 · Đích $\mathbb R^m$, $m\ge2$ ⇒ Cách 4 · Cơ sở $2\times2$ ⇒ Cách 3 (phụ hợp).</div>`,
            say: "Cách nhanh nhất cho bài này là cách một, vì đích chỉ có một chiều nên chỉ cần ba ẩn p, q, r và hệ ba phương trình rất dễ thế. Quy tắc chung khi gặp bài tương tự: đích là R thì dùng cách một. Đích là R mũ m với m từ hai trở lên thì dùng cách bốn, vì chỉ một lần khử là ra ảnh của mọi vectơ chính tắc, không phải giải m hệ riêng. Cơ sở hai vectơ thì dùng cách ba với công thức phụ hợp." },
          { html: R`<div class="callout">Trong phòng thi: chọn cách theo <b>đích</b> và <b>cỡ</b> của bài, không theo thói quen. Cách 2 chỉ để <b>kiểm tra chéo</b> hoặc khi đề hỏi $f$ tại vectơ cụ thể.</div>`,
            say: "Một lời khuyên khi đi thi: hãy chọn cách theo hai yếu tố, đó là số chiều của không gian đích và cỡ của bài, đừng chọn theo thói quen. Cách hai ít khi là cách tối ưu, nhưng rất tiện để kiểm tra chéo kết quả, hoặc khi đề chỉ hỏi giá trị của f tại một vectơ cụ thể bằng số." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mẹo 1 — kiểm cơ sở trước</span>Tính $\det(v_1,v_2,v_3)=-1\neq0$ trước khi giải. Nếu $\det=0$: $f$ có thể <b>không tồn tại</b> (mâu thuẫn) hoặc <b>không duy nhất</b>.</div>`,
            say: "Mẹo một: luôn kiểm tra các vectơ có phải cơ sở không bằng định thức. Ở đây định thức bằng trừ một, khác không, nên ánh xạ tồn tại và duy nhất. Nếu định thức bằng không thì các vectơ phụ thuộc tuyến tính, khi đó các giá trị đề cho có thể mâu thuẫn nhau nên không có ánh xạ nào, hoặc chưa đủ dữ kiện nên có vô số ánh xạ." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo 2 — thử lại trong 10 giây</span>Thay công thức $4a-7b-3c$ vào ba vectơ: $4-3=1$ ✔, $-7+6=-1$ ✔, $-4+7=3$ ✔. Sai một cái là sai cả bài.</div>`,
            say: "Mẹo hai: thử lại bằng cách thay công thức tìm được vào cả ba vectơ đề cho. Mất khoảng mười giây. Bốn trừ ba bằng một. Trừ bảy cộng sáu bằng trừ một. Trừ bốn cộng bảy bằng ba. Cả ba đều khớp. Nếu chỉ sai một cái thì kết quả sai, và em có đủ thời gian để tìm lại lỗi." },
          { html: R`<div class="step"><b class="n">•</b><span>Đề hỏi $f(1,2,3)$ ⇒ dùng Cách 2 bằng số: $\gamma=1-4-3=-6$, $\alpha=-5$, $\beta=-4$.</span></div><div class="step"><b class="n">•</b><span>$f=\alpha-\beta+3\gamma=-5+4-18=-19$.</span></div><div class="callout">Đối chiếu: $4\cdot1-7\cdot2-3\cdot3=4-14-9=-19$ ✔</div>`,
            say: "Mẹo ba: nếu đề chỉ hỏi f tại một điểm, như một, hai, ba, thì thay số vào công thức gamma, anpha, bêta của cách hai. Gamma bằng một trừ bốn trừ ba bằng trừ sáu. Anpha bằng hai nhân một trừ hai nhân hai trừ ba, bằng trừ năm. Bêta bằng trừ bốn. Khi đó f bằng trừ năm cộng bốn trừ mười tám, bằng trừ mười chín. Đối chiếu với công thức bốn a trừ bảy b trừ ba c, ta cũng được trừ mười chín." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span><ul><li>Đặt $v_i$ theo <b>dòng</b> ở Cách 3/4 thì kết quả là $f(e_j)$ theo dòng, tức $\,{}^tA$ — nhớ chuyển vị.</li><li>Số ẩn ở Cách 1 phải bằng $\dim$ nguồn (ở đây 3).</li><li>Chép sai dấu một vectơ, ví dụ $(-1,-1,0)$.</li></ul></div>`,
            say: "Ba bẫy hay gặp. Một: nếu xếp các vectơ thành dòng thay vì cột trong cách ba hoặc cách bốn, kết quả đọc ra theo dòng, tức là ma trận chuyển vị của A, phải chuyển vị lại. Hai: số ẩn ở cách một phải đúng bằng số chiều của không gian nguồn, ở đây là ba. Ba: chép sai dấu một vectơ, chẳng hạn trừ một, trừ một, không. Đây là lỗi cẩu thả nhưng mất hết điểm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt dạng 4", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>Biết $f$ trên một <b>cơ sở</b> ⇒ biết $f$ <b>duy nhất</b> (Ch. IV §2.1).</li><li>Kiểm $\det\neq0$ trước.</li><li>Đích $\mathbb R$: đặt ẩn · đích $\mathbb R^m$: Gauss–Jordan theo dòng.</li><li>Kết quả: $f(a,b,c)=4a-7b-3c$.</li></ul></div>`,
            say: "Tóm tắt. Biết f trên một cơ sở thì biết f một cách duy nhất, đó là mục hai chấm một của chương bốn. Việc đầu tiên là kiểm tra các vectơ là cơ sở bằng định thức. Nếu đích là R thì đặt ẩn, nếu đích là R mũ m thì khử Gauss Jordan theo dòng. Kết quả của bài hôm nay: f của a, b, c bằng bốn a trừ bảy b trừ ba c." },
          { html: R`<div class="callout">Bài tiếp theo: <b>Bài 7</b> (cả ý a và b) — so sánh nghịch đảo $2\times2$ bằng <b>phụ hợp</b> với <b>Gauss–Jordan</b>. Em nhớ <b>thử lại</b> bằng cách thay vào đề!</div>`,
            say: "Bài sau, thầy sẽ giải đầy đủ Bài bảy gồm cả ý a và ý b, trong đó ý b có cơ sở chỉ hai vectơ, nên ta sẽ so sánh công thức phụ hợp của chương năm với Gauss Jordan của chương hai. Em nhớ nguyên tắc: giải xong luôn thay lại vào đề để thử. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
