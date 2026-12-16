/* Video giải bài — Chương 1, e6: Bài 6 — Giáo trình (điều kiện để hai đường thẳng đồng phẳng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e6"] = {
    id: "g-e6", title: "Bài 6 — Điều kiện để hai đường thẳng đồng phẳng: ba cách và mẹo giao điểm cùng z", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 6 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Định điều kiện cho $a\in\mathbb R$ để hai đường thẳng sau đồng phẳng:$$D:\begin{cases}x=az-1\\y=2z+3\end{cases}$$$$D':\begin{cases}x=bz-2\\y=3z-1\end{cases}$$</div>`,
            say: "Chào em. Đây là video bài sáu, chương một. Cho hai đường thẳng. Đường D có x bằng a z trừ một, y bằng hai z cộng ba. Đường D phẩy có x bằng b z trừ hai, y bằng ba z trừ một. Đề yêu cầu định điều kiện để hai đường thẳng đồng phẳng." },
          { html: R`<div class="chips"><span class="chip c1">Hai đường cùng tham số theo $z$</span><span class="chip c2">Hỏi “đồng phẳng”</span><span class="chip c3">Có cả $a$ và $b$</span></div><div class="box warn"><span class="lbl">Lỗi in của giáo trình</span>Đề in “định điều kiện cho $a$”, nhưng $D'$ còn tham số $b$. Ta <b>không sửa đề</b>.</div>`,
            say: "Thầy gạch chân ba điều và một lưu ý. Một: hai đường cùng viết theo z. Hai: đề hỏi đồng phẳng, tức hai đường nằm trong cùng một mặt phẳng. Ba: trong đề có cả a lẫn b. Lưu ý quan trọng: đề in là định điều kiện cho a, nhưng đường D phẩy còn chứa b. Đây là lỗi in của giáo trình. Thầy không tự sửa đề, và đáp số sẽ là một hệ thức liên hệ giữa a và b." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — vị trí tương đối hai đường thẳng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 8: vị trí tương đối</span><span class="chip c2">Hai đường: cắt / song song / chéo</span><span class="chip c3">Đồng phẳng $\iff$ cắt hoặc song song</span></div>`,
            say: "Nhận diện. Đây là dạng tám, vị trí tương đối. Hai đường thẳng trong không gian có ba khả năng: cắt nhau, song song hoặc trùng, hoặc chéo nhau. Hai đường đồng phẳng khi chúng cắt nhau hoặc song song, tức là khi không chéo nhau. Bài toán hỏi điều kiện để hai đường không chéo nhau." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tích hỗn hợp $=0$ — Ch. I §3.7</span></div><div class="chips"><span class="chip c2">Cách 2: giao điểm chung $z$ — Ch. I §4.1</span></div><div class="chips"><span class="chip c3">Cách 3: hệ 4 phương trình — Ch. II §3.6, Ch. V</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: tích hỗn hợp của ba vector bằng không, mục ba chấm bảy chương một. Cách hai: vì hai đường cùng tham số theo z, giao điểm phải có chung z, ta giải thẳng. Cách ba: lập hệ bốn phương trình ba ẩn và dùng định lý Kronecker Capelli của chương hai, cùng định thức chương năm. Cách hai nhanh nhất." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Tích hỗn hợp, giao điểm, Kronecker–Capelli", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.7, §4.3 — hai đường đồng phẳng</span>$D$ qua $M,\vec v$; $D'$ qua $M',\vec v'$.<br>$D,D'$ đồng phẳng $\iff(\overrightarrow{MM'},\vec v,\vec v')=0$.<br>Khi đó: $\vec v\times\vec v'\neq\vec O$ ⇒ <b>cắt nhau</b>; $=\vec O$ ⇒ song song/trùng.</div>`,
            say: "Lý thuyết thứ nhất, mục ba chấm bảy và bốn chấm ba chương một. Hai đường đồng phẳng khi và chỉ khi ba vector M M phẩy, v và v phẩy đồng phẳng, tức tích hỗn hợp của chúng bằng không. Khi đồng phẳng, nếu v và v phẩy không cùng phương thì hai đường cắt nhau. Còn nếu cùng phương thì hai đường song song hoặc trùng." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §3.7 — tích hỗn hợp bằng định thức</span>$(\vec u,\vec v,\vec w)=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}$ (xếp ba vector thành ba dòng).</div>`,
            say: "Tích hỗn hợp tính bằng định thức cấp ba mà ba dòng là tọa độ ba vector. Ở đây ta lấy dòng một là vector M M phẩy, dòng hai là v, dòng ba là v phẩy. Khi khai triển, nên chọn dòng nào có nhiều số không nhất, vì khi đó ít phép tính nhất." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1 — giao điểm của hai đường cùng theo $z$</span>$D:(\alpha z+\beta,\ \gamma z+\delta,\ z)$ và $D':(\alpha'z+\beta',\ \gamma'z+\delta',\ z)$. Điểm chung có <b>chung $z$</b>.</div>`,
            say: "Lý thuyết thứ hai, mục bốn chấm một. Khi hai đường cùng được viết theo z, mỗi điểm trên đường có tọa độ thứ ba chính là z. Vậy một điểm chung của hai đường thì có cùng z, tọa độ x và y của hai đường tại z đó phải bằng nhau. Nhờ đó ta chỉ phải giải phương trình một ẩn z, thay vì lập hệ ba ẩn." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 — Kronecker–Capelli</span>Hệ có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A\,|\,B)$.<br><span class="hl">Ch. V:</span> ma trận vuông có $\det=0\iff$ hạng nhỏ hơn cấp.</div>`,
            say: "Lý thuyết thứ ba, chương hai, mục ba chấm sáu, định lý Kronecker Capelli. Hệ phương trình có nghiệm khi và chỉ khi hạng của ma trận hệ số bằng hạng của ma trận mở rộng. Kết hợp với chương năm: một ma trận vuông có định thức bằng không khi và chỉ khi hạng nhỏ hơn cấp của nó. Hai kết quả này dùng cho cách ba." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tích hỗn hợp bằng 0", title: "Định thức cấp 3 của ba vector M M phẩy, v, v phẩy (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $z=t$ để đọc $M,\vec v,M',\vec v'$. Tính $\overrightarrow{MM'}$. Lập định thức cấp 3 và cho bằng 0.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Đặt z bằng t, đọc điểm và chỉ phương của hai đường. Tính vector M M phẩy. Lập định thức cấp ba với ba dòng là M M phẩy, v và v phẩy, rồi cho bằng không. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$D$: $M(-1,3,0)$, $\vec v=(a,2,1)$.</span></div><div class="step"><b class="n">2</b><span>$D'$: $M'(-2,-1,0)$, $\vec v'=(b,3,1)$.</span></div>`,
            say: "Bước một, đường D. Đặt z bằng t, thì x bằng a t trừ một, y bằng hai t cộng ba. Với t bằng không ta có điểm M tọa độ trừ một, ba, không. Chỉ phương v bằng a, hai, một. Bước hai, đường D phẩy. Điểm M phẩy ứng với t bằng không là trừ hai, trừ một, không. Chỉ phương v phẩy bằng b, ba, một." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{MM'}=M'-M=(-2+1,\ -1-3,\ 0-0)=(-1,-4,0)$</span></div>`,
            say: "Bước ba, vector M M phẩy bằng M phẩy trừ M. Hoành độ: trừ hai trừ trừ một, bằng trừ hai cộng một, bằng trừ một. Tung độ: trừ một trừ ba, bằng trừ bốn. Cao độ: không trừ không bằng không. Vậy M M phẩy bằng trừ một, trừ bốn, không. Số không ở cuối sẽ giúp khai triển nhanh." },
          { html: R`$$\Delta=\begin{vmatrix}-1&-4&0\\a&2&1\\b&3&1\end{vmatrix}$$<div class="callout">Dòng 1 $=\overrightarrow{MM'}$, dòng 2 $=\vec v$, dòng 3 $=\vec v'$. Đồng phẳng $\iff\Delta=0$.</div>`,
            say: "Bước bốn, lập định thức. Dòng một là trừ một, trừ bốn, không. Dòng hai là a, hai, một. Dòng ba là b, ba, một. Hai đường đồng phẳng khi và chỉ khi định thức này bằng không. Ta khai triển theo dòng một, vì dòng này có một số không, nên chỉ phải tính hai định thức con." },
          { html: R`$$\Delta=(-1)\begin{vmatrix}2&1\\3&1\end{vmatrix}-(-4)\begin{vmatrix}a&1\\b&1\end{vmatrix}+0$$<div class="callout">Dấu bàn cờ dòng 1: $+\ -\ +$.</div>`,
            say: "Khai triển theo dòng một, dấu cộng, trừ, cộng. Số hạng thứ nhất: phần tử trừ một, dấu cộng, nhân định thức con bỏ dòng một cột một, gồm hai, một, ba, một. Số hạng thứ hai: phần tử trừ bốn, dấu trừ, nhân định thức con bỏ cột hai, gồm a, một, b, một. Số hạng thứ ba nhân với không nên bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>$\begin{vmatrix}2&1\\3&1\end{vmatrix}=2\cdot1-1\cdot3=-1$</span></div><div class="step"><b class="n">6</b><span>$\begin{vmatrix}a&1\\b&1\end{vmatrix}=a\cdot1-1\cdot b=a-b$</span></div>`,
            say: "Tính hai định thức con. Cái thứ nhất: hai nhân một trừ một nhân ba, bằng hai trừ ba, bằng trừ một. Cái thứ hai: a nhân một trừ một nhân b, bằng a trừ b. Định thức con cấp hai bằng đường chéo chính trừ đường chéo phụ, em đừng nhầm thứ tự." },
          { html: R`$$\Delta=(-1)(-1)+4(a-b)=1+4a-4b$$<div class="callout">$-(-4)=+4$ — chú ý dấu trừ nhân dấu trừ.</div>`,
            say: "Ghép lại. Số hạng thứ nhất: trừ một nhân trừ một bằng một. Số hạng thứ hai: trừ của trừ bốn là cộng bốn, nhân a trừ b, bằng bốn a trừ bốn b. Vậy định thức bằng một cộng bốn a trừ bốn b. Chỗ dễ sai nhất là hai dấu trừ liên tiếp ở số hạng thứ hai." },
          { html: R`<div class="step"><b class="n">7</b><span>Đồng phẳng $\iff1+4a-4b=0\iff4a-4b+1=0$.</span></div><div class="step"><b class="n">8</b><span>$\vec v=(a,2,1)$, $\vec v'=(b,3,1)$ không tỉ lệ ⇒ khi đồng phẳng, hai đường <b>cắt nhau</b>.</span></div>`,
            say: "Điều kiện đồng phẳng: một cộng bốn a trừ bốn b bằng không, tức bốn a trừ bốn b cộng một bằng không. Thầy bổ sung nhận xét. Hai chỉ phương có thành phần thứ hai và thứ ba lần lượt là hai, một và ba, một. Tỉ lệ hai bằng hai, còn ba bằng ba, hai tỉ lệ khác nhau, nên hai chỉ phương không cùng phương. Do đó hai đường không song song, và khi đồng phẳng thì chúng cắt nhau." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$4a-4b+1=0$, tức $b=a+\dfrac14$ (khi đó $D$ cắt $D'$). Cách 1 ≈ 4 phút.</div>`,
            say: "Kết luận cách một: hai đường đồng phẳng khi và chỉ khi bốn a trừ bốn b cộng một bằng không, tức b bằng a cộng một phần tư. Khi đó chúng cắt nhau. Cách này là cách chuẩn, dùng được cả khi hai đường cho dạng tổng quát, mất khoảng bốn phút. Bây giờ ta xem cách hai ngắn hơn nhiều." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giao điểm có chung z", title: "Không song song nên đồng phẳng khi và chỉ khi cắt nhau (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng tỏ hai đường không song song. Rồi cho điểm chung có cùng $z$: từ $y$ tìm $z$, thế vào $x$ để được điều kiện.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Trước hết chứng tỏ hai đường không song song. Sau đó giả sử có điểm chung, điểm này có cùng z trên cả hai đường. Từ phương trình của y, hãy tìm z, rồi thế vào phương trình của x để ra điều kiện cho a và b. Em tự thử, đừng vội xem.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec v=(a,2,1)$, $\vec v'=(b,3,1)$: thành phần 2, 3 là $2:1$ và $3:1$ — <b>khác tỉ số</b> ⇒ không cùng phương.</span></div>`,
            say: "Bước một. Hai chỉ phương có thành phần thứ hai và thứ ba là hai, một và ba, một. Tỉ số của vector đầu là hai trên một, bằng hai; của vector sau là ba trên một, bằng ba. Hai tỉ số khác nhau. Vậy hai chỉ phương không cùng phương, bất kể a và b là gì. Nghĩa là hai đường không bao giờ song song." },
          { html: R`<div class="callout">Không song song ⇒ <b>đồng phẳng $\iff$ cắt nhau</b> (chỉ còn cắt hoặc chéo).</div>`,
            say: "Hệ quả quan trọng: hai đường không song song thì chỉ có thể cắt nhau hoặc chéo nhau. Mà đồng phẳng chỉ gồm cắt nhau hoặc song song. Vì đã loại song song, nên đồng phẳng tương đương với cắt nhau. Bài toán trở thành: tìm điều kiện để hai đường có điểm chung." },
          { html: R`<div class="step"><b class="n">2</b><span>Cùng $z$, cùng $y$: $\ 2z+3=3z-1$</span></div>$$z=4$$`,
            say: "Bước hai. Điểm chung có cùng z và cùng y. Phương trình y của D là hai z cộng ba, của D phẩy là ba z trừ một. Cho bằng nhau: hai z cộng ba bằng ba z trừ một. Chuyển vế: ba cộng một bằng ba z trừ hai z, tức z bằng bốn. Giao điểm duy nhất, nếu có, phải có z bằng bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>Tại $z=4$: $x_D=4a-1$, $\ x_{D'}=4b-2$. Cho bằng nhau:</span></div>$$4a-1=4b-2\iff4a-4b+1=0$$`,
            say: "Bước ba. Tại z bằng bốn, hoành độ của D là bốn a trừ một, hoành độ của D phẩy là bốn b trừ hai. Hai điểm trùng nhau khi hoành độ bằng nhau: bốn a trừ một bằng bốn b trừ hai. Chuyển vế: bốn a trừ bốn b cộng hai trừ một bằng không, tức bốn a trừ bốn b cộng một bằng không. Đúng điều kiện của cách một." },
          { html: R`<div class="step"><b class="n">4</b><span>Chiều ngược: nếu $4a-4b+1=0$ thì tại $z=4$ cả $x$ lẫn $y$ đều khớp ⇒ <b>có</b> điểm chung.</span></div><div class="box sum"><span class="lbl">Kết luận Cách 2</span>$4a-4b+1=0$. Cách 2 ≈ 2 phút (hoặc dưới 1 phút nếu bỏ lời giải thích).</div>`,
            say: "Bước bốn, kiểm chiều ngược lại để lập luận đầy đủ. Nếu bốn a trừ bốn b cộng một bằng không thì tại z bằng bốn, y hai đường bằng nhau, x cũng bằng nhau. Vậy hai đường có điểm chung, tức cắt nhau, tức đồng phẳng. Kết luận bốn a trừ bốn b cộng một bằng không. Cách hai chỉ khoảng hai phút, và dòng tính y rồi x chỉ mất khoảng nửa phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hệ 4 phương trình có nghiệm", title: "Kronecker–Capelli và định thức cấp 4 (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Hai đường có điểm chung $\iff$ hệ 4 phương trình 3 ẩn $x,y,z$ có nghiệm. Viết ma trận hệ số, chứng tỏ hạng luôn $=3$, rồi cho $\det$ ma trận mở rộng $=0$.</div>`,
            say: "Cách ba, cách dài nhất. Em hãy dừng video và thử làm theo cách này trước. Hai đường có điểm chung khi và chỉ khi hệ bốn phương trình, ba ẩn x, y, z có nghiệm. Hãy viết ma trận hệ số và ma trận mở rộng. Chứng tỏ ma trận hệ số luôn có hạng ba. Sau đó cho định thức ma trận mở rộng bằng không. Đây là bài tập tốt cho chương hai và chương năm.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$x-az=-1$ $\ (D)$, $\ y-2z=3$ $\ (D)$</span></div><div class="step"><b class="n">2</b><span>$x-bz=-2$ $\ (D')$, $\ y-3z=-1$ $\ (D')$</span></div>`,
            say: "Bước một, viết hệ. Đường D cho hai phương trình: x trừ a z bằng trừ một, và y trừ hai z bằng ba. Đường D phẩy cho hai phương trình: x trừ b z bằng trừ hai, và y trừ ba z bằng trừ một. Điểm chung nếu có phải thỏa cả bốn phương trình, nên là nghiệm của hệ bốn phương trình ba ẩn x, y, z." },
          { html: R`$$\left(\begin{array}{ccc|c}1&0&-a&-1\\0&1&-2&3\\1&0&-b&-2\\0&1&-3&-1\end{array}\right)$$`,
            say: "Bước hai, ma trận mở rộng. Dòng một: một, không, trừ a, và vế phải trừ một. Dòng hai: không, một, trừ hai, vế phải ba. Dòng ba: một, không, trừ b, vế phải trừ hai. Dòng bốn: không, một, trừ ba, vế phải trừ một. Ba cột đầu là ma trận hệ số, cột cuối là vế phải." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng 1, 2, 4 của ma trận hệ số: $\begin{vmatrix}1&0&-a\\0&1&-2\\0&1&-3\end{vmatrix}=1\cdot(-3+2)=-1\neq0$</span></div><div class="callout">Hạng ma trận hệ số $=3$ với mọi $a,b$.</div>`,
            say: "Bước ba. Lấy ba dòng một, hai và bốn của ma trận hệ số. Khai triển theo cột một, chỉ có phần tử một ở dòng một, nhân định thức con gồm một, trừ hai, một, trừ ba. Định thức con bằng trừ ba trừ trừ hai, bằng trừ một. Vậy định thức bằng trừ một, khác không. Hạng ma trận hệ số bằng ba với mọi a và b." },
          { html: R`<div class="callout">Kronecker–Capelli: có nghiệm $\iff\operatorname{rank}(A|B)=3\iff\det(A|B)=0$ ($4\times4$, hạng $\geq3$).</div>`,
            say: "Theo định lý Kronecker Capelli, hệ có nghiệm khi và chỉ khi hạng ma trận mở rộng bằng hạng ma trận hệ số, tức bằng ba. Ma trận mở rộng là bốn nhân bốn và đã có hạng ít nhất ba. Hạng bằng ba, tức nhỏ hơn bốn, khi và chỉ khi định thức bằng không. Vậy điều kiện có nghiệm là định thức ma trận mở rộng bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3\to D_3-D_1$: $(1,0,-b,-2)-(1,0,-a,-1)=(0,\ 0,\ a-b,\ -1)$</span></div>`,
            say: "Bước bốn, biến đổi để tính định thức. Dòng ba trừ dòng một. Phần tử thứ nhất: một trừ một bằng không. Phần tử thứ hai: không trừ không bằng không. Phần tử thứ ba: trừ b trừ trừ a, bằng a trừ b. Phần tử thứ tư: trừ hai trừ trừ một, bằng trừ một. Phép biến đổi này không đổi định thức." },
          { html: R`<div class="step"><b class="n">5</b><span>$D_4\to D_4-D_2$: $(0,1,-3,-1)-(0,1,-2,3)=(0,\ 0,\ -1,\ -4)$</span></div>`,
            say: "Dòng bốn trừ dòng hai. Phần tử thứ nhất: không trừ không bằng không. Phần tử thứ hai: một trừ một bằng không. Phần tử thứ ba: trừ ba trừ trừ hai, bằng trừ một. Phần tử thứ tư: trừ một trừ ba, bằng trừ bốn. Bây giờ hai dòng cuối có hai số không ở đầu." },
          { html: R`$$\begin{vmatrix}1&0&-a&-1\\0&1&-2&3\\0&0&a-b&-1\\0&0&-1&-4\end{vmatrix}=1\cdot1\cdot\begin{vmatrix}a-b&-1\\-1&-4\end{vmatrix}$$`,
            say: "Ma trận có dạng khối tam giác: hai cột đầu chỉ có phần tử một ở đường chéo. Định thức bằng tích hai phần tử một ở đầu, nhân định thức con cấp hai ở góc dưới phải, gồm a trừ b, trừ một ở dòng trên và trừ một, trừ bốn ở dòng dưới. Cách viết này tránh khai triển cấp bốn." },
          { html: R`$$\det=(a-b)(-4)-(-1)(-1)=-4a+4b-1$$<div class="callout">$=-(4a-4b+1)$. Có nghiệm $\iff4a-4b+1=0$.</div>`,
            say: "Tính định thức cấp hai: đường chéo chính a trừ b nhân trừ bốn, bằng trừ bốn a cộng bốn b. Đường chéo phụ là trừ một nhân trừ một bằng một. Hiệu: trừ bốn a cộng bốn b trừ một. Biểu thức này bằng trừ của bốn a trừ bốn b cộng một. Cho bằng không ta lại được bốn a trừ bốn b cộng một bằng không, cùng điều kiện với hai cách trước." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3</span>$4a-4b+1=0$. Cách 3 ≈ 5 phút, dài vì định thức cấp 4, nhưng chỉ dùng kiến thức Ch. II, V.</div>`,
            say: "Kết luận cách ba: cùng một điều kiện bốn a trừ bốn b cộng một bằng không. Cách này mất khoảng năm phút, dài nhất, vì phải lập ma trận bốn nhân bốn và chứng minh hạng ba. Nhưng nó cho em thấy sự gặp nhau của hình học chương một với đại số tuyến tính chương hai và chương năm. Thi cuối kỳ không cần dùng, nhưng hiểu để nắm chắc bản chất." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 tích hỗn hợp</td><td>Ch. I §3.7</td><td>≈ 4 phút</td><td>Đường dạng tổng quát</td></tr><tr><td>2 chung $z$</td><td>Ch. I §4.1</td><td>≈ 1–2 phút</td><td>🏆 cùng tham số $z$</td></tr><tr><td>3 hệ 4 phương trình</td><td>Ch. II §3.6, V</td><td>≈ 5 phút</td><td>Để hiểu bản chất</td></tr></table>`,
            say: "Bảng so sánh. Cách một, tích hỗn hợp, khoảng bốn phút, là cách chuẩn khi hai đường cho dạng tổng quát. Cách hai, giao điểm chung z, khoảng một đến hai phút, nhanh nhất ở bài này. Cách ba, hệ bốn phương trình, khoảng năm phút, chậm nhất, chỉ nên dùng để hiểu bản chất hoặc kiểm tra bằng một cách khác." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b> (1 phút) để ra điều kiện, kèm câu “không song song nên đồng phẳng $\iff$ cắt nhau”. Cách 1 làm bước <b>kiểm lại</b> (có thể cho một định thức nhanh).</div>`,
            say: "Cách nên chọn cho bài này là cách hai, một phút là xong: từ y tìm z bằng bốn, thế vào x. Nhớ nói thêm câu hai chỉ phương không tỉ lệ, nên đồng phẳng tương đương với cắt nhau. Nếu còn thời gian, em kiểm lại bằng cách một, tức tích hỗn hợp, để hai cách độc lập ra cùng một hệ thức." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Hai đường cùng tham số theo một biến ⇒ <b>giao điểm có chung biến đó</b> ⇒ giải từ một phương trình. Đường cho dạng tổng quát hoặc chính tắc không cùng biến ⇒ <b>tích hỗn hợp</b> (Cách 1).</div>`,
            say: "Quy tắc chung. Hai đường cùng tham số theo một biến thì giao điểm có chung biến đó, giải từ một phương trình rồi thế vào phương trình còn lại. Hai đường cho dạng tổng quát hay chính tắc, không có biến chung, thì dùng tích hỗn hợp. Nhớ thêm một câu: hỏi đồng phẳng mà loại được song song thì đó chính là điều kiện cắt nhau." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: giao điểm có chung $z$</span>Từ $y$: hai hệ số của $z$ khác nhau $(2\neq3)$ ⇒ <b>đúng một</b> $z$ thỏa ⇒ $z=4$. Rồi $x$ cho một hệ thức giữa $a,b$.</div>`,
            say: "Mẹo thứ nhất. Hai đường cùng theo z, nên điểm chung có chung z. Nhìn phương trình y: hệ số của z là hai và ba, khác nhau, nên có đúng một giá trị z thỏa, đó là z bằng bốn. Vì y không có tham số nên z ra ngay, tham số chỉ nằm trong phương trình x. Do vậy đáp số là một hệ thức bậc nhất giữa a và b." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>$a=0$, $b=\frac14$: $D:(-1,\ 2z+3,\ z)$; $D':(\frac z4-2,\ 3z-1,\ z)$. $z=4$: cả hai cho $(-1,\ 11,\ 4)$ ✔</div>`,
            say: "Mẹo thứ hai, thử lại hai mươi giây. Chọn a bằng không thì b bằng một phần tư, vì bốn nhân không trừ bốn b cộng một bằng không. Đường D khi đó có x bằng trừ một, y bằng hai z cộng ba. Đường D phẩy có x bằng z phần bốn trừ hai, y bằng ba z trừ một. Tại z bằng bốn: đường D cho trừ một, mười một, bốn. Đường D phẩy cho một trừ hai bằng trừ một, mười hai trừ một bằng mười một, bốn. Hai điểm trùng nhau." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: chọn số khác</span>$a=1\Rightarrow b=\frac54$: tại $z=4$: $x_D=3$, $x_{D'}=5-2=3$ ✔; $y=11$ cả hai ✔.</div>`,
            say: "Một phép thử nữa. Chọn a bằng một thì b bằng năm phần tư. Tại z bằng bốn, hoành độ của D là một nhân bốn trừ một, bằng ba. Hoành độ của D phẩy là năm phần tư nhân bốn trừ hai, bằng năm trừ hai, bằng ba. Cả hai đều bằng ba, tung độ đều bằng mười một. Vậy hệ thức đúng. Hai phép thử này mỗi cái dưới nửa phút." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về đề và bẫy</span>• Đề in “cho $a$” nhưng $D'$ có $b$: đáp số là <b>hệ thức</b> $4a-4b+1=0$ (với mỗi $b$ có đúng một $a=b-\frac14$). Không tự sửa đề.<br>• Đồng phẳng <b>gồm cả</b> song song; ở đây đã loại vì chỉ phương không tỉ lệ.<br>• Hai dấu trừ liên tiếp khi khai triển.</div>`,
            say: "Lưu ý và bẫy. Một: đề in là định điều kiện cho a, nhưng đường D phẩy còn b, đây là lỗi in của giáo trình. Em không tự sửa đề, mà ghi đáp số là hệ thức bốn a trừ bốn b cộng một bằng không, nghĩa là với mỗi b có đúng một giá trị a bằng b trừ một phần tư. Hai: đồng phẳng gồm cả song song, ở đây loại vì chỉ phương không tỉ lệ. Ba: cẩn thận hai dấu trừ khi khai triển." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$D,D'$ đồng phẳng $\iff4a-4b+1=0$ (tức $b=a+\dfrac14$); khi đó $D$ <b>cắt</b> $D'$ tại $z=4$.</div><div class="chips"><span class="chip c1">$\overrightarrow{MM'}=(-1,-4,0)$</span><span class="chip c2">$\Delta=1+4a-4b$</span><span class="chip c3">$z=4$</span></div>`,
            say: "Tóm tắt bài sáu. Đáp số: hai đường đồng phẳng khi và chỉ khi bốn a trừ bốn b cộng một bằng không, tức b bằng a cộng một phần tư. Khi đó hai đường cắt nhau tại điểm có z bằng bốn. Vector M M phẩy bằng trừ một, trừ bốn, không. Tích hỗn hợp bằng một cộng bốn a trừ bốn b. Nhắc lại: đề in thiếu b, là lỗi in, không sửa đề." },
          { html: R`<div class="callout">🎯 Đề thi: hai đường cùng tham số theo $z$ ⇒ <b>cho $y$ ra $z$, thế vào $x$</b> (1 phút), nói rõ “không song song ⇒ đồng phẳng $\iff$ cắt”. Kiểm bằng tích hỗn hợp. Thử lại bằng $a=0,b=\frac14$.</div>`,
            say: "Chiến lược thi. Hai đường cùng tham số theo z thì cho y bằng nhau tìm z, thế vào x, một phút là xong. Nhớ nêu rõ lý do không song song nên đồng phẳng tương đương với cắt nhau. Kiểm lại bằng tích hỗn hợp, và thử một cặp số cụ thể như a bằng không, b bằng một phần tư. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu hệ thức bốn a trừ bốn b cộng một bằng không." }
        ]}
      ]}
    ]
  };
})();
