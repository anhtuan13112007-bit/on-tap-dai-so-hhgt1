/* Video giải bài — Chương 0, d1: Dạng 1 — Tính phần thực, phần ảo (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d1"] = {
    id: "g-d1", title: "Dạng 1 — Tính phần thực, phần ảo: ba bước chung và bốn cách chia số phức", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 1 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tính $\dfrac{1-i}{1+i}$, từ đó chỉ ra phần thực và phần ảo.</div>`,
            say: "Chào em. Đây là video về dạng một của chương không: tính phần thực và phần ảo của số phức ở dạng đại số. Ví dụ mẫu rất ngắn: tính thương của một trừ i chia cho một cộng i, rồi chỉ ra phần thực và phần ảo của kết quả." },
          { html: R`<div class="chips"><span class="chip c1">Đề cho: một phép chia</span><span class="chip c2">Đích: dạng $a+ib$</span><span class="chip c3">Đọc: $\operatorname{Re}$, $\operatorname{Im}$</span></div><div class="callout">Ví dụ này trùng câu đầu của Bài 1. Video này dạy <b>cả dạng</b> và đi sâu bốn cách làm phép chia.</div>`,
            say: "Thầy gạch chân ba điều. Một: đề cho một phép chia hai số phức. Hai: đích đến là viết kết quả thành a cộng i nhân b, với a và b là số thực. Ba: từ đó mới đọc được phần thực và phần ảo. Ví dụ này trùng câu đầu của bài một, nên video hôm nay dạy cả dạng và đi sâu hơn vào bốn cách làm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1 và bốn cách", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 1 — Nhận ra khi</span>Biểu thức số phức gồm <b>cộng, nhân, chia, lũy thừa nhỏ</b>, và đề hỏi phần thực, phần ảo (hoặc viết dạng $a+ib$).</div>`,
            say: "Khi nào nhận ra dạng một? Khi em thấy một biểu thức số phức gồm các phép cộng, nhân, chia, lũy thừa mũ nhỏ, và đề hỏi phần thực, phần ảo, hoặc yêu cầu viết dưới dạng a cộng i b. Nếu mũ rất lớn hoặc mũ là chữ n thì đó là dạng ba, dùng lượng giác." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: nhân liên hợp — Ch. 0 §2.2</span></div><div class="chips"><span class="chip c2">Cách 2: nhìn ra bội — Ch. 0 §2.1, §2.2</span></div><div class="chips"><span class="chip c3">Cách 3: lượng giác — Ch. 0 §2.3, §2.4</span></div><div class="chips"><span class="chip c4">Cách 4: hệ 2 ẩn — Ch. II §3.1, Ch. V §4.2</span></div>`,
            say: "Phép chia trong ví dụ này có bốn cách. Cách một, nhân liên hợp của mẫu, là cách chuẩn. Cách hai, nhìn ra tử là bội của mẫu. Cách ba, đổi sang dạng lượng giác. Cách bốn, đặt thương bằng x cộng i y rồi giải hệ hai ẩn, dùng kiến thức chương hai và chương năm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Định nghĩa, phép toán, liên hợp, dạng lượng giác, Cramer", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §2.1</span>$i^2=-1$; $z=a+ib$ với $a,b\in\mathbb R$.<br>$a=\operatorname{Re}z$, $b=\operatorname{Im}z$ — <b>cả hai đều là số thực</b>.</div><div class="callout">Hai số phức bằng nhau $\iff$ bằng nhau phần thực <b>và</b> bằng nhau phần ảo.</div>`,
            say: "Lý thuyết đầu tiên, mục hai chấm một. Đơn vị ảo i thỏa i bình phương bằng trừ một. Số phức z viết thành a cộng i b, với a và b thực. a là phần thực, b là phần ảo. Chú ý: phần ảo là số b, không kèm chữ i. Hai số phức bằng nhau khi phần thực bằng nhau và phần ảo bằng nhau." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.2 — Liên hợp</span>$\bar z=a-ib$ và</div>$$z\bar z=a^2+b^2$$<div class="callout">Tích với liên hợp là <b>số thực</b> ⇒ dùng để “khử $i$” ở mẫu.</div>`,
            say: "Lý thuyết cho cách một, mục hai chấm hai. Liên hợp của a cộng i b là a trừ i b, chỉ đổi dấu phần ảo. Nhân một số phức với liên hợp của nó được a bình cộng b bình, là một số thực. Vì vậy muốn làm mất i ở mẫu, ta nhân cả tử và mẫu với liên hợp của mẫu." },
          { html: R`<div class="box def"><span class="lbl">Chu kỳ của $i$</span>$i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$</div><div class="callout">$(1+i)^2=2i$, $(1-i)^2=-2i$, $\dfrac1i=-i$</div>`,
            say: "Thêm vài công thức nhỏ nên thuộc. Lũy thừa của i lặp lại theo chu kỳ bốn: i, trừ một, trừ i, một. Bình phương của một cộng i bằng hai i, bình phương của một trừ i bằng trừ hai i. Và một chia i bằng trừ i. Bốn dòng này giúp em nhẩm rất nhanh trong phòng thi." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §2.3, §2.4 — cho Cách 3</span>$z=r(\cos\varphi+i\sin\varphi)$, $r=\sqrt{a^2+b^2}$.<br>Chia: <b>chia modul, trừ góc</b>.</div>`,
            say: "Lý thuyết cho cách ba, mục hai chấm ba và hai chấm bốn. Số phức viết được dưới dạng r nhân, cos phi cộng i sin phi, với r là modul, bằng căn của a bình cộng b bình, phi là argument. Khi chia hai số phức ở dạng này, ta chia modul cho modul và lấy góc trên trừ góc dưới." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.2 — Cramer cho hệ $2\times2$</span>Hệ $px+qy=e$, $sx+ty=f$. Đặt $D=pt-qs$. Nếu $D\neq0$:</div>$$x=\frac{et-qf}{D}$$$$y=\frac{pf-es}{D}$$`,
            say: "Lý thuyết cho cách bốn: công thức Cramer ở chương năm. Với hệ hai phương trình hai ẩn, tính định thức D của các hệ số: tích đường chéo chính trừ tích đường chéo phụ. Nếu D khác không thì hệ có đúng một nghiệm, x bằng D x chia D, y bằng D y chia D. D x là định thức sau khi thay cột của x bằng vế phải, D y cũng vậy." }
        ]}
      ]},

      /* ================= CẢ DẠNG ================= */
      { sec: "Cả dạng — ba bước chung", title: "Khai triển, khử mẫu, gom về a + ib", scenes: [
        { title: "Ba bước áp dụng cho mọi bài dạng 1", kind: "concept", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển bằng hằng đẳng thức, thay $i^2=-1$.</span></div><div class="step"><b class="n">2</b><span>Có phép chia: nhân tử và mẫu với <b>liên hợp của mẫu</b>.</span></div><div class="step"><b class="n">3</b><span>Gom về $a+ib$, rồi đọc $\operatorname{Re}$, $\operatorname{Im}$.</span></div>`,
            say: "Trước khi giải ví dụ, thầy tóm tắt cả dạng thành ba bước. Bước một, khai triển các tích và lũy thừa bằng hằng đẳng thức, chỗ nào có i bình thì thay bằng trừ một. Bước hai, nếu có phép chia thì nhân tử và mẫu với liên hợp của mẫu. Bước ba, gom các số không có i một nhóm, các số có i một nhóm, rồi đọc đáp số." },
          { html: R`<div class="box ex"><span class="lbl">Phép nhân</span>$(3+2i)(1-i)$<br>$=3-3i+2i-2i^2$<br>$=5-i$<br>$\operatorname{Re}=5$, $\operatorname{Im}=-1$</div>`,
            say: "Ví dụ nhỏ cho phép nhân: ba cộng hai i, nhân một trừ i. Phân phối từng số hạng: ba, trừ ba i, cộng hai i, trừ hai i bình. Vì i bình bằng trừ một nên trừ hai i bình thành cộng hai. Gom lại được năm trừ i. Phần thực là năm, phần ảo là trừ một." },
          { html: R`<div class="box ex"><span class="lbl">Lũy thừa của $i$</span>$2026=4\cdot506+2$<br>$i^{2026}=i^2=-1$</div>`,
            say: "Ví dụ nhỏ cho lũy thừa của i: i mũ hai nghìn không trăm hai mươi sáu. Chia số mũ cho bốn được năm trăm lẻ sáu, dư hai. Mỗi nhóm i mũ bốn bằng một, nên chỉ còn i bình, bằng trừ một. Em chỉ cần quan tâm số dư khi chia cho bốn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Nhân liên hợp", title: "Cách chuẩn của dạng (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Nhân tử và mẫu của $\dfrac{1-i}{1+i}$ với liên hợp của mẫu, rút gọn về $a+ib$.</div>`,
            say: "Cách một: nhân liên hợp. Em hãy dừng video và thử làm theo cách này trước. Tìm liên hợp của mẫu, nhân vào cả tử và mẫu, rút gọn, rồi đọc phần thực và phần ảo. Làm xong em bấm tiếp để đối chiếu.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Mẫu là $1+i$, liên hợp là $1-i$.</span></div>$$\frac{1-i}{1+i}=\frac{(1-i)(1-i)}{(1+i)(1-i)}$$`,
            say: "Bước một. Mẫu là một cộng i, liên hợp của nó là một trừ i. Ta nhân cả tử lẫn mẫu với một trừ i. Nhân trên và dưới cùng một số khác không thì giá trị phân số không đổi. Tử trở thành một trừ i, nhân một trừ i." },
          { html: R`<div class="step"><b class="n">2</b><span>Tử:</span></div>$$(1-i)^2=1-2i+i^2$$$$=1-2i-1=-2i$$`,
            say: "Bước hai, tính tử. Đây là bình phương của một hiệu: một bình trừ hai nhân một nhân i, cộng i bình. Thay i bình bằng trừ một, được một trừ hai i trừ một. Số một và số trừ một triệt tiêu, còn lại trừ hai i." },
          { html: R`<div class="step"><b class="n">3</b><span>Mẫu:</span></div>$$(1+i)(1-i)=1-i^2$$$$=1+1=2$$`,
            say: "Bước ba, tính mẫu. Một cộng i nhân một trừ i là hằng đẳng thức hiệu hai bình phương: một trừ i bình. Mà trừ của trừ một là cộng một, nên mẫu bằng một cộng một, bằng hai. Mẫu đã là số thực, đúng như lý thuyết nói: a bình cộng b bình." },
          { html: R`$$\frac{-2i}{2}=-i$$<div class="box sum"><span class="lbl">Kết luận</span>$-i=0+(-1)i$<br>$\operatorname{Re}=0$, $\operatorname{Im}=-1$</div>`,
            say: "Bước bốn: trừ hai i chia hai bằng trừ i. Viết đầy đủ dạng a cộng i b là không, cộng trừ một nhân i. Vậy phần thực bằng không, phần ảo bằng trừ một. Nhớ nhé, phần ảo là trừ một, không phải trừ i." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10 giây</span>Thương $\times$ mẫu phải bằng tử:</div>$$-i(1+i)=-i-i^2$$$$=1-i$$`,
            say: "Thử lại rất nhanh: lấy kết quả nhân với mẫu, phải ra tử. Trừ i nhân một cộng i bằng trừ i, trừ i bình, tức trừ i cộng một, bằng một trừ i. Đúng bằng tử. Vậy đáp số chắc chắn đúng, chỉ mất mười giây." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhìn ra bội của mẫu", title: "Nhanh nhất khi số đẹp (≈ 10 giây)", scenes: [
        { title: "Tử bằng một số nhân mẫu", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tìm số $w$ sao cho $1-i=w\,(1+i)$. Gợi ý: thử nhân mẫu với $i$ hoặc $-i$.</div>`,
            say: "Cách hai: nhìn ra tử là bội của mẫu. Em hãy dừng video và thử làm theo cách này trước. Hãy tìm một số w sao cho w nhân một cộng i đúng bằng một trừ i. Gợi ý: thử nhân mẫu với i, hoặc với trừ i.", wait: 60 },
          { html: R`$$i(1+i)=i+i^2=-1+i$$<div class="callout">Ngược dấu với tử $1-i$ ⇒ phải nhân $-i$.</div>`,
            say: "Thử nhân mẫu với i: i nhân một cộng i bằng i cộng i bình, tức trừ một cộng i. So với tử là một trừ i thì hai số này đối nhau hoàn toàn. Vậy chỉ cần đổi dấu: nhân với trừ i thay vì nhân với i." },
          { html: R`$$-i(1+i)=1-i$$$$\frac{1-i}{1+i}=\frac{-i(1+i)}{1+i}=-i$$<div class="callout">Giản ước được vì $1+i\neq0$.</div>`,
            say: "Ta có trừ i nhân một cộng i bằng một trừ i, đúng bằng tử. Thay tử bằng tích đó, rồi giản ước một cộng i ở trên và dưới, vì một cộng i khác không. Còn lại trừ i. Cả bài chỉ một dòng, nhưng chỉ dùng được khi số đẹp." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Lượng giác", title: "Chia modul, trừ góc (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tìm modul và góc của $1-i$, của $1+i$; chia modul, trừ góc.</div>`,
            say: "Cách ba: lượng giác. Em hãy dừng video và thử làm theo cách này trước. Tìm modul và góc của tử, của mẫu, rồi chia modul và trừ góc. Nên vẽ hai điểm lên mặt phẳng để nhìn góc cho đúng.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$1-i$: điểm $(1,-1)$, góc IV</span></div>$$r=\sqrt2,\ \varphi=-\frac\pi4$$<div class="step"><b class="n">2</b><span>$1+i$: điểm $(1,1)$, góc I</span></div>$$r=\sqrt2,\ \varphi=\frac\pi4$$`,
            say: "Tử một trừ i ứng với điểm có tọa độ một, trừ một, nằm ở góc phần tư thứ tư. Modul là căn hai, góc là trừ pi chia bốn. Mẫu một cộng i ứng với điểm một, một, ở góc phần tư thứ nhất. Modul cũng là căn hai, góc là pi chia bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia modul: $\dfrac{\sqrt2}{\sqrt2}=1$</span></div><div class="step"><b class="n">4</b><span>Trừ góc:</span></div>$$-\frac\pi4-\frac\pi4=-\frac\pi2$$`,
            say: "Chia modul: căn hai chia căn hai bằng một. Trừ góc: lấy góc của tử trừ góc của mẫu, tức trừ pi chia bốn, trừ pi chia bốn, bằng trừ pi chia hai. Góc này nằm trong khoảng từ trừ pi đến pi nên đã là giá trị chính." },
          { html: R`$$\cos\left(-\frac\pi2\right)+i\sin\left(-\frac\pi2\right)$$$$=0+i(-1)=-i$$<div class="box ex"><span class="lbl">Khớp</span>Cách 1, 2, 3 cùng ra $-i$ ✔</div>`,
            say: "Đổi về dạng đại số: cos của trừ pi chia hai bằng không, sin của trừ pi chia hai bằng trừ một. Vậy kết quả là trừ i, khớp với hai cách trước. Về hình học, chia cho một cộng i là quay ngược bốn mươi lăm độ rồi thu nhỏ độ dài đi căn hai lần." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Hệ hai ẩn và Cramer", title: "Nhìn phép chia như giải hệ tuyến tính", scenes: [
        { title: "Lập hệ từ định nghĩa phép chia", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Đặt $\dfrac{1-i}{1+i}=x+iy$, tức là $(1+i)(x+iy)=1-i$. Tách phần thực, phần ảo thành hệ rồi giải.</div>`,
            say: "Cách bốn: đặt thương bằng x cộng i y rồi giải hệ. Em hãy dừng video và thử làm theo cách này trước. Thương của một trừ i chia một cộng i là số mà khi nhân với một cộng i thì được một trừ i. Từ đẳng thức đó, tách thành hai phương trình thực.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển vế trái:</span></div>$$(1+i)(x+iy)$$$$=x+iy+ix+i^2y$$$$=(x-y)+i(x+y)$$`,
            say: "Bước một, khai triển vế trái. Một cộng i nhân x cộng i y bằng x, cộng i y, cộng i x, cộng i bình y. Vì i bình bằng trừ một nên số hạng cuối là trừ y. Gom phần không có i được x trừ y, phần đi với i được x cộng y." },
          { html: R`<div class="step"><b class="n">2</b><span>So với $1-i$: bằng phần thực, bằng phần ảo (§2.1)</span></div>$$\begin{cases}x-y=1\\x+y=-1\end{cases}$$`,
            say: "Bước hai. Vế phải là một trừ i, phần thực bằng một, phần ảo bằng trừ một. Theo mục hai chấm một, hai số phức bằng nhau thì phần thực bằng nhau và phần ảo bằng nhau. Ta được hệ: x trừ y bằng một, và x cộng y bằng trừ một. Đây là hệ phương trình tuyến tính, chương hai mục ba chấm một." },
          { html: R`<div class="step"><b class="n">3</b><span>Định thức của hệ:</span></div>$$D=\begin{vmatrix}1&-1\\1&1\end{vmatrix}$$$$D=1\cdot1-(-1)\cdot1=2$$<div class="callout">$D\neq0$ ⇒ hệ có <b>đúng một</b> nghiệm.</div>`,
            say: "Bước ba, dùng Cramer. Định thức D lập từ hệ số của x và y: dòng một là một, trừ một; dòng hai là một, một. D bằng một nhân một trừ, trừ một nhân một, bằng một cộng một là hai. D khác không nên hệ có đúng một nghiệm." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay cột 1 bằng vế phải:</span></div>$$D_x=\begin{vmatrix}1&-1\\-1&1\end{vmatrix}=0$$<div class="step"><b class="n">5</b><span>Thay cột 2 bằng vế phải:</span></div>$$D_y=\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-2$$`,
            say: "Bước bốn, D x: thay cột hệ số của x bằng cột vế phải một, trừ một. Được một nhân một trừ, trừ một nhân trừ một, bằng một trừ một là không. Bước năm, D y: thay cột hệ số của y bằng vế phải. Được một nhân trừ một trừ một nhân một, bằng trừ hai." },
          { html: R`$$x=\frac{D_x}{D}=0$$$$y=\frac{D_y}{D}=-1$$<div class="box sum"><span class="lbl">Kết luận</span>$x+iy=-i$ ✔</div>`,
            say: "Vậy x bằng D x chia D, bằng không chia hai là không. y bằng D y chia D, bằng trừ hai chia hai là trừ một. Số cần tìm là không cộng i nhân trừ một, tức trừ i. Trùng với ba cách trước. Cách này dài hơn nhưng cho thấy một điều hay ở bước tiếp theo." }
        ]},
        { title: "Vì sao phép chia luôn làm được", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Tổng quát</span>$(c+id)(x+iy)=a+ib$ cho hệ $cx-dy=a$, $dx+cy=b$ với</div>$$D=\begin{vmatrix}c&-d\\d&c\end{vmatrix}=c^2+d^2$$`,
            say: "Làm tổng quát: chia a cộng i b cho c cộng i d, cũng đặt thương là x cộng i y. Ta được hệ c x trừ d y bằng a, và d x cộng c y bằng b. Định thức của hệ là c nhân c, trừ trừ d nhân d, bằng c bình cộng d bình. Đó chính là bình phương modul của mẫu." },
          { html: R`<div class="callout">$c+id\neq0$ ⇒ $D\gt0$ ⇒ thương <b>tồn tại và duy nhất</b>. Cramer cho đúng công thức ở §2.2:</div>$$x=\frac{ac+bd}{c^2+d^2}$$$$y=\frac{bc-ad}{c^2+d^2}$$`,
            say: "Khi mẫu khác không thì c bình cộng d bình dương, nên D khác không: thương luôn tồn tại và duy nhất. Vì thế mọi số phức khác không đều có nghịch đảo, một điều kiện để tập số phức là trường. Hơn nữa, Cramer cho x bằng a c cộng b d trên c bình cộng d bình, y bằng b c trừ a d trên c bình cộng d bình, đúng công thức chia trong giáo trình." }
        ]}
      ]},

      /* ================= VÍ DỤ THÊM ================= */
      { sec: "Ví dụ thêm — số không đẹp", title: "Chia hai trừ năm i cho ba cộng bốn i", scenes: [
        { title: "Áp dụng ba bước chung", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm phần thực, phần ảo của $\dfrac{2-5i}{3+4i}$.</div>`,
            say: "Bây giờ một ví dụ số không đẹp để thấy sức mạnh của cách chuẩn: hai trừ năm i, chia cho ba cộng bốn i. Ở đây em khó mà nhìn ra bội, góc cũng không đặc biệt. Em hãy dừng video và thử làm bằng cách nhân liên hợp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân liên hợp $3-4i$. Mẫu:</span></div>$$3^2+4^2=25$$<div class="step"><b class="n">2</b><span>Tử:</span></div>$$(2-5i)(3-4i)$$$$=6-8i-15i+20i^2$$$$=-14-23i$$`,
            say: "Liên hợp của mẫu là ba trừ bốn i. Mẫu mới bằng ba bình cộng bốn bình, là hai mươi lăm. Tử: hai nhân ba là sáu, hai nhân trừ bốn i là trừ tám i, trừ năm i nhân ba là trừ mười lăm i, trừ năm i nhân trừ bốn i là hai mươi i bình, tức trừ hai mươi. Gom lại được trừ mười bốn, trừ hai mươi ba i." },
          { html: R`$$\frac{2-5i}{3+4i}=\frac{-14-23i}{25}$$<div class="box sum">$\operatorname{Re}=-\dfrac{14}{25}$, $\operatorname{Im}=-\dfrac{23}{25}$</div>`,
            say: "Vậy thương bằng trừ mười bốn trừ hai mươi ba i, tất cả chia hai mươi lăm. Tách ra: phần thực là trừ mười bốn phần hai mươi lăm, phần ảo là trừ hai mươi ba phần hai mươi lăm. Đừng quên chia cả hai phần cho hai mươi lăm." },
          { html: R`<div class="box ex"><span class="lbl">Thử bằng Cramer</span>$3x-4y=2$, $4x+3y=-5$<br>$D=25$<br>$D_x=6-20=-14$<br>$D_y=-15-8=-23$ ✔</div>`,
            say: "Thử lại bằng cách bốn. Hệ là ba x trừ bốn y bằng hai, bốn x cộng ba y bằng trừ năm. D bằng chín cộng mười sáu là hai mươi lăm. D x bằng sáu trừ hai mươi, là trừ mười bốn. D y bằng trừ mười lăm trừ tám, là trừ hai mươi ba. Khớp hoàn toàn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Liên hợp</td><td>0</td><td>30 giây</td><td>mọi phép chia</td></tr><tr><td>2. Nhìn bội</td><td>0</td><td>10 giây</td><td>số đẹp, thử lại</td></tr><tr><td>3. Lượng giác</td><td>0</td><td>30 giây</td><td>góc đẹp, mũ lớn</td></tr><tr><td>4. Hệ, Cramer</td><td>II, V</td><td>1,5 phút</td><td>hiểu sâu, kiểm tra</td></tr></table>`,
            say: "Chọn cách nào? Nhân liên hợp khoảng ba mươi giây, dùng cho mọi phép chia. Nhìn ra bội chỉ mười giây nhưng chỉ khi số đẹp. Lượng giác ba mươi giây, hợp khi góc đặc biệt hoặc sắp phải nâng lên mũ lớn. Giải hệ khoảng một phút rưỡi, để hiểu sâu và kiểm tra." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Dùng Cách 2 để kiểm.</div><div class="callout"><b>Quy tắc chung:</b> cộng, nhân ⇒ khai triển với $i^2=-1$; chia ⇒ nhân liên hợp mẫu; mũ từ 4 trở lên hoặc mũ $n$ ⇒ lượng giác (dạng 3).</div>`,
            say: "Kết luận: ví dụ này chọn cách một vì chắc chắn, rồi dùng cách hai để kiểm lại. Quy tắc chung cho cả dạng: cộng và nhân thì khai triển, thay i bình bằng trừ một; chia thì nhân liên hợp của mẫu; mũ từ bốn trở lên hoặc mũ là chữ n thì chuyển sang lượng giác, tức dạng ba." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thuộc lòng</span>$(1+i)^2=2i$<br>$(1-i)^2=-2i$<br>$\dfrac1i=-i$<br>$\dfrac{1+i}{1-i}=i$</div>`,
            say: "Mẹo nhìn nhanh, em thuộc lòng bốn kết quả. Một cộng i bình bằng hai i. Một trừ i bình bằng trừ hai i. Một chia i bằng trừ i. Và một cộng i chia một trừ i bằng i, chính là nghịch đảo của ví dụ hôm nay, vì một chia trừ i bằng i." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• $\operatorname{Im}(-i)=-1$, <b>không phải</b> $-i$.<br>• Liên hợp là của <b>mẫu</b>, nhân cho cả tử lẫn mẫu.<br>• $(2i)^2=-4$, $(2i)^3=-8i$.</div>`,
            say: "Ba bẫy. Một: phần ảo là số thực, phần ảo của trừ i là trừ một. Hai: phải lấy liên hợp của mẫu chứ không phải của tử, và nhân cho cả tử lẫn mẫu. Ba: khi có hệ số trước i thì phải lũy thừa cả hệ số, hai i bình bằng trừ bốn, hai i lập phương bằng trừ tám i." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Khai triển, thay $i^2=-1$.<br>② Chia ⇒ nhân liên hợp mẫu.<br>③ Viết $a+ib$ rồi mới đọc $\operatorname{Re}$, $\operatorname{Im}$.<br>④ Thử: thương $\times$ mẫu $=$ tử.</div>`,
            say: "Tổng kết. Một: khai triển và thay i bình bằng trừ một. Hai: gặp phép chia thì nhân liên hợp của mẫu. Ba: viết thành a cộng i b xong mới đọc phần thực, phần ảo. Bốn: thử lại bằng cách lấy thương nhân mẫu, phải ra tử." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$\frac{1-i}{1+i}=-i$$<div class="callout">$\operatorname{Re}=0$, $\operatorname{Im}=-1$</div>`,
            say: "Đáp số của ví dụ: thương bằng trừ i, phần thực bằng không, phần ảo bằng trừ một. Em muốn luyện thêm thì làm bài một của giáo trình, có đủ cả phép chia, lũy thừa và căn bậc hai. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
