/* Video giải bài — Chương 0, e12: Bài 12 — Giáo trình (a^2 (x1 - x2)^2 = b^2 - 4ac) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e12"] = {
    id: "g-e12", title: "Bài 12 — Hiệu hai nghiệm bậc hai và biệt thức: bốn cách chứng minh", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 12 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh nếu $x_1,x_2$ là nghiệm của $ax^2+bx+c=0$ thì:</div>$$a^2(x_1-x_2)^2=b^2-4ac$$`,
            say: "Chào em. Đây là video bài mười hai, chương không. Đề yêu cầu chứng minh: nếu x một và x hai là nghiệm của phương trình a x bình cộng b x cộng c bằng không, thì a bình nhân bình phương của x một trừ x hai bằng b bình trừ bốn a c. Bài ngắn, nhưng nó giải thích vì sao biệt thức tên là biệt thức." },
          { html: R`<div class="chips"><span class="chip c1">giả thiết: $x_1,x_2$ là nghiệm</span></div><div class="chips"><span class="chip c2">$a\neq0$ (bậc hai)</span></div><div class="chips"><span class="chip c3">kết luận chỉ còn $a,b,c$</span></div><div class="callout">Đề không nói nghiệm thực ⇒ chứng minh phải đúng cả với nghiệm phức và nghiệm kép.</div>`,
            say: "Gạch chân. Giả thiết: x một, x hai là hai nghiệm. Vì là phương trình bậc hai nên a khác không. Kết luận chỉ còn các hệ số a, b, c, tức ta phải đổi nghiệm sang hệ số. Đề không bảo nghiệm thực, nên chứng minh phải chạy được cả khi nghiệm là số phức, hay khi hai nghiệm trùng nhau." },
          { html: R`<div class="box ex"><span class="lbl">Thử trước khi chứng minh</span>$2x^2-3x+1=0$: nghiệm $1,\ \frac12$<br>$a^2(x_1-x_2)^2=4\cdot\frac14=1$<br>$b^2-4ac=9-8=1$ ✔</div>`,
            say: "Trước khi chứng minh, thử một ví dụ để tin. Phương trình hai x bình trừ ba x cộng một bằng không có nghiệm một và một nửa. Hiệu bằng một nửa, bình phương là một phần tư, nhân a bình bằng bốn, được một. Vế phải: chín trừ tám bằng một. Khớp. Thử số không phải chứng minh, nhưng giúp em phát hiện lỗi dấu." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 — biểu thức đối xứng", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 9 — Viète &amp; hệ thức đối xứng</span>$(x_1-x_2)^2$ không đổi khi đổi chỗ $x_1\leftrightarrow x_2$ ⇒ viết được qua <b>tổng</b> và <b>tích</b>.</div>`,
            say: "Nhận diện: đây là dạng chín. Bình phương của hiệu không đổi khi ta đổi chỗ x một với x hai, nên nó là biểu thức đối xứng, và biểu thức đối xứng thì viết được qua tổng và tích của hai nghiệm. Nhờ đó ta khỏi phải giải ra từng nghiệm. Video dạng chín có bảng tra đầy đủ, ở đây ta tập trung vào câu này." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: Viète — Ch. 0 §3.6</span></div><div class="chips"><span class="chip c2">Cách 2: công thức nghiệm — Ch. 0 §3.8</span></div><div class="chips"><span class="chip c3">Cách 3: $2ax_1+b$ — Ch. 0 §3.6</span></div><div class="chips"><span class="chip c4">Cách 4: Vandermonde — Ch. V §2.1–2.3</span></div>`,
            say: "Có bốn cách. Cách một: Viète, ba dòng. Cách hai: dùng công thức nghiệm rồi lấy hiệu. Cách ba: chỉ làm việc với một nghiệm qua biểu thức hai a x một cộng b. Cách bốn: định thức Vandermonde bình phương, mượn từ chương năm, là bản thu nhỏ của bài mười ba." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho từng cách", scenes: [
        { title: "Viète, công thức nghiệm, định thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.6 — Viète (Cách 1, 3)</span>$ax^2+bx+c=a(x-x_1)(x-x_2)$, so sánh hệ số:</div>$$x_1+x_2=-\dfrac ba$$$$x_1x_2=\dfrac ca$$`,
            say: "Lý thuyết thứ nhất, mục ba chấm sáu. Đa thức bậc hai phân tích thành a nhân x trừ x một nhân x trừ x hai, khai triển rồi so sánh hệ số. Được tổng hai nghiệm bằng trừ b chia a, tích bằng c chia a. Hệ thức này đúng trên trường số phức, kể cả khi hai nghiệm trùng nhau." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.8 — Công thức nghiệm (Cách 2)</span>$r$: một căn bậc hai của $\Delta=b^2-4ac$</div>$$x_{1,2}=\dfrac{-b\pm r}{2a}$$<div class="box def"><span class="lbl">Ch. V §2.1, §2.3 (Cách 4)</span>$\det(V\,{}^tV)=(\det V)^2$</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm tám: công thức nghiệm với r là một căn bậc hai của biệt thức, có thể là số phức. Lý thuyết thứ ba, chương năm: định thức ma trận chuyển vị bằng định thức ma trận, và định thức của tích bằng tích định thức, nên định thức của V nhân V chuyển vị bằng bình phương định thức V." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Viète", title: "Ba dòng (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết $(x_1-x_2)^2$ theo tổng và tích, thay Viète, rồi nhân $a^2$.</div>`,
            say: "Cách một: Viète. Em hãy dừng video và thử làm theo cách này trước. Viết bình phương hiệu theo tổng và tích hai nghiệm, thay hệ thức Viète vào, rồi nhân hai vế với a bình.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển:</span></div>$$(x_1-x_2)^2=x_1^2-2x_1x_2+x_2^2$$`,
            say: "Bước một, khai triển bình phương của một hiệu: x một bình, trừ hai lần x một x hai, cộng x hai bình. Đây là hằng đẳng thức bình phương hiệu. Muốn dùng Viète thì vế phải phải chỉ chứa tổng và tích của hai nghiệm, chưa được vậy, ta làm tiếp." },
          { html: R`<div class="step"><b class="n">2</b><span>Thêm bớt để hiện $(x_1+x_2)^2$:</span></div>$$x_1^2-2x_1x_2+x_2^2$$$$=(x_1^2+2x_1x_2+x_2^2)-4x_1x_2$$$$=(x_1+x_2)^2-4x_1x_2$$`,
            say: "Bước hai. Bình phương của tổng có dấu cộng hai x một x hai. Ta đang có trừ hai, nên viết lại thành cộng hai rồi trừ bốn: trong ngoặc là x một bình cộng hai x một x hai cộng x hai bình, bên ngoài trừ bốn x một x hai. Ngoặc ấy chính là bình phương của tổng." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay Viète:</span></div>$$=\left(-\dfrac ba\right)^2-4\cdot\dfrac ca$$$$=\dfrac{b^2}{a^2}-\dfrac{4c}a$$`,
            say: "Bước ba, thay tổng bằng trừ b chia a, tích bằng c chia a. Bình phương của số âm thành dương, được b bình chia a bình. Số hạng còn lại là trừ bốn lần c chia a, tức trừ bốn c chia a." },
          { html: R`<div class="step"><b class="n">4</b><span>Nhân $a^2$:</span></div>$$a^2(x_1-x_2)^2=b^2-4ac\quad\square$$<div class="callout">$a^2\cdot\dfrac{4c}a=4ac$.</div>`,
            say: "Bước bốn, nhân hai vế với a bình. Số hạng đầu còn b bình. Số hạng sau: a bình nhân bốn c chia a, rút một a, còn bốn a c. Vậy a bình nhân bình phương hiệu bằng b bình trừ bốn a c. Đó là điều phải chứng minh." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Công thức nghiệm", title: "Trừ hai nghiệm trực tiếp (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $x_1,x_2$ theo $r$ với $r^2=b^2-4ac$, lấy hiệu, bình phương.</div>`,
            say: "Cách hai: công thức nghiệm. Em hãy dừng video và thử làm theo cách này trước. Viết hai nghiệm theo r, với r bình bằng b bình trừ bốn a c, lấy hiệu hai nghiệm, rồi bình phương lên.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $x_1=\frac{-b+r}{2a}$, $x_2=\frac{-b-r}{2a}$. Nếu đánh số ngược lại, hiệu chỉ đổi dấu.</span></div>$$x_1-x_2=\dfrac{(-b+r)-(-b-r)}{2a}=\dfrac ra$$`,
            say: "Bước một. Gọi x một là nghiệm lấy dấu cộng, x hai lấy dấu trừ. Nếu em đánh số ngược lại, hiệu chỉ đổi dấu, mà sau đó ta bình phương nên không sao. Hiệu hai nghiệm: tử số là trừ b cộng r, trừ đi trừ b trừ r, bằng hai r. Chia hai a được r chia a." },
          { html: R`<div class="step"><b class="n">2</b><span>Bình phương rồi nhân $a^2$:</span></div>$$a^2\cdot\dfrac{r^2}{a^2}=r^2=b^2-4ac\quad\square$$<div class="callout">Không cần $r$ thực: chỉ cần $r^2=b^2-4ac$.</div>`,
            say: "Bước hai. Bình phương được r bình chia a bình, nhân a bình còn r bình, bằng b bình trừ bốn a c. Xong. Điểm hay: ta chỉ dùng r bình bằng biệt thức, không hề giả sử biệt thức dương. Nên chứng minh đúng cả khi hai nghiệm là số phức." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Biểu thức 2ax₁ + b", title: "Chỉ cần một nghiệm (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Từ $b=-a(x_1+x_2)$, biểu diễn $2ax_1+b$; rồi tính $(2ax_1+b)^2$ nhờ $ax_1^2+bx_1+c=0$.</div>`,
            say: "Cách ba: dùng biểu thức hai a x một cộng b. Em hãy dừng video và thử làm theo cách này trước. Dùng Viète để viết b qua hai nghiệm, rồi tính bình phương của hai a x một cộng b theo hai hướng.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$x_1+x_2=-\frac ba$ ⇒ $b=-a(x_1+x_2)$.</span></div>$$2ax_1+b=2ax_1-ax_1-ax_2$$$$=a(x_1-x_2)$$`,
            say: "Bước một, hướng thứ nhất. Từ tổng hai nghiệm, b bằng trừ a nhân x một cộng x hai. Thay vào: hai a x một trừ a x một trừ a x hai, còn a x một trừ a x hai, bằng a nhân hiệu. Vậy bình phương của hai a x một cộng b chính là vế trái ta cần chứng minh." },
          { html: R`<div class="step"><b class="n">2</b><span>Hướng thứ hai, khai triển:</span></div>$$(2ax_1+b)^2$$$$=4a(ax_1^2+bx_1+c)+b^2-4ac$$<div class="callout">Kiểm: $4a\cdot c-4ac=0$, còn $4a^2x_1^2+4abx_1+b^2$.</div>`,
            say: "Bước hai, hướng thứ hai. Khai triển bình phương được bốn a bình x một bình, cộng bốn a b x một, cộng b bình. Viết lại thành bốn a nhân ngoặc a x một bình cộng b x một cộng c, rồi cộng b bình trừ bốn a c. Em kiểm lại: bốn a c trong ngoặc triệt tiêu với trừ bốn a c bên ngoài." },
          { html: R`<div class="step"><b class="n">3</b><span>$x_1$ là nghiệm ⇒ ngoặc bằng $0$:</span></div>$$a^2(x_1-x_2)^2=b^2-4ac\quad\square$$<div class="callout">$2ax_1+b=f'(x_1)$ — ý tưởng dùng lại ở Bài 13.</div>`,
            say: "Bước ba. x một là nghiệm nên ngoặc bằng không. So hai hướng: a bình nhân bình phương hiệu bằng b bình trừ bốn a c. Để ý hai a x một cộng b là đạo hàm của tam thức tại x một. Ở bài mười ba, chính đạo hàm tại nghiệm sẽ cho ta tích các hiệu." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Vandermonde", title: "Bình phương định thức (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Lập $V$ cấp 2 (dòng 1: $1,1$; dòng 2: $x_1,x_2$), tính $\det(V\,{}^tV)$ theo $a,b,c$.</div>`,
            say: "Cách bốn: Vandermonde. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận V cấp hai, dòng một là một và một, dòng hai là x một và x hai. Tính định thức của V nhân V chuyển vị theo hệ số.", wait: 90 },
          { html: R`$$V=\begin{pmatrix}1&1\\x_1&x_2\end{pmatrix}$$$$\det V=x_2-x_1$$<div class="callout">Nên $(\det V)^2=(x_1-x_2)^2$.</div>`,
            say: "Bước một. V có dòng một là một, một, dòng hai là x một, x hai. Định thức bằng một nhân x hai trừ một nhân x một, là x hai trừ x một. Bình phương của nó đúng bằng bình phương hiệu hai nghiệm." },
          { html: R`<div class="step"><b class="n">2</b><span>Đặt $S_k=x_1^k+x_2^k$, nhân dòng với dòng:</span></div>$$V\,{}^tV=\begin{pmatrix}2&S_1\\S_1&S_2\end{pmatrix}$$`,
            say: "Bước hai. Đặt S k là tổng lũy thừa bậc k. Phần tử dòng i cột j của tích V nhân V chuyển vị là dòng i nhân vô hướng dòng j. Dòng một nhân dòng một: một cộng một bằng hai. Dòng một nhân dòng hai: x một cộng x hai, là S một. Dòng hai nhân dòng hai: tổng bình phương, là S hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính $S_1,S_2$ theo hệ số:</span></div>$$S_1=-\dfrac ba$$$$S_2=S_1^2-2x_1x_2=\dfrac{b^2-2ac}{a^2}$$`,
            say: "Bước ba. S một là tổng nghiệm, bằng trừ b chia a. S hai là tổng bình phương, bằng S một bình trừ hai tích, tức b bình chia a bình trừ hai c chia a. Quy đồng mẫu a bình được b bình trừ hai a c, chia a bình." },
          { html: R`<div class="step"><b class="n">4</b><span>Định thức:</span></div>$$2S_2-S_1^2=\dfrac{2b^2-4ac-b^2}{a^2}$$$$=\dfrac{b^2-4ac}{a^2}$$<div class="callout">Nhân $a^2$ ⇒ điều phải chứng minh $\square$</div>`,
            say: "Bước bốn. Định thức cấp hai bằng hai S hai trừ S một bình. Thay vào: hai b bình trừ bốn a c, trừ b bình, tất cả chia a bình, còn b bình trừ bốn a c chia a bình. Nó cũng bằng bình phương hiệu hai nghiệm, nhân a bình là xong. Cách này dài nhất ở bậc hai, nhưng mạnh ở bậc ba." }
        ]}
      ]},

      /* ================= HỆ QUẢ ================= */
      { sec: "Hệ quả", title: "Biệt thức phân biệt nghiệm thế nào?", scenes: [
        { title: "Đọc ý nghĩa đẳng thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Hệ quả</span>Vì $a\neq0$:</div>$$x_1=x_2\iff b^2-4ac=0$$<div class="callout">Đúng trên cả $\mathbb R$ và $\mathbb C$.</div>`,
            say: "Một hệ quả hay được hỏi thêm. Vì a khác không, vế trái bằng không khi và chỉ khi x một bằng x hai. Vậy phương trình có nghiệm kép khi và chỉ khi biệt thức bằng không. Tên biệt thức là vì thế: nó giúp phân biệt trường hợp hai nghiệm trùng nhau với hai nghiệm khác nhau." },
          { html: R`<div class="box ex"><span class="lbl">Hệ số thực, $\Delta\lt0$</span>Nghiệm $x=\alpha\pm\beta i$ ($\beta\neq0$)<br>$(x_1-x_2)^2=(2\beta i)^2=-4\beta^2\lt0$</div><div class="callout">Khớp với $a^2\cdot(\text{số âm})=\Delta\lt0$.</div>`,
            say: "Thêm một kiểm tra hay. Nếu hệ số thực và biệt thức âm, hai nghiệm là số phức liên hợp alpha cộng trừ beta i. Hiệu của chúng là hai beta i, bình phương bằng trừ bốn beta bình, là số âm. Nhân a bình vẫn âm, khớp với biệt thức âm. Đẳng thức đúng nhất quán ở mọi trường hợp." },
          { html: R`<div class="box q"><span class="lbl">Em thử</span>$x^2-2x+5=0$: tính $(x_1-x_2)^2$ không giải phương trình.</div>`,
            say: "Em thử áp dụng ngay. Phương trình x bình trừ hai x cộng năm bằng không. Em hãy dừng video và tính bình phương hiệu hai nghiệm mà không giải phương trình, sau đó bấm tiếp.", wait: 45 },
          { html: R`$$(x_1-x_2)^2=\dfrac{b^2-4ac}{a^2}$$$$=4-20=-16$$<div class="box ex"><span class="lbl">Kiểm</span>$x=1\pm2i$: $(4i)^2=-16$ ✔</div>`,
            say: "Với a bằng một, bình phương hiệu chính là biệt thức: bốn trừ hai mươi bằng trừ mười sáu. Kiểm lại: hai nghiệm là một cộng trừ hai i, hiệu là bốn i, bình phương bằng trừ mười sáu. Đúng. Đây là cách tính nhanh khi đề trắc nghiệm hỏi bình phương hiệu nghiệm." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Viète</td><td>0</td><td>1 phút</td><td>mặc định</td></tr><tr><td>2. Công thức nghiệm</td><td>0</td><td>1 phút</td><td>quên đẳng thức</td></tr><tr><td>3. $2ax_1+b$</td><td>0</td><td>1,5 phút</td><td>ý tưởng đạo hàm</td></tr><tr><td>4. Vandermonde</td><td>V</td><td>3 phút</td><td>lên bậc 3</td></tr></table>`,
            say: "So sánh. Viète khoảng một phút, là lựa chọn mặc định. Công thức nghiệm một phút, cứu nguy khi quên đẳng thức bình phương hiệu. Cách ba một phút rưỡi, đáng nhớ vì là bước đệm cho bài mười ba. Vandermonde ba phút, chỉ nên dùng khi muốn tổng quát lên bậc ba." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Ba dòng. Quên $(x_1-x_2)^2=S^2-4P$ thì dùng <b>Cách 2</b>.</div><div class="callout">Quy tắc chung: biểu thức đối xứng ⇒ tổng, tích; không giải ra nghiệm.</div>`,
            say: "Kết luận: bài này chọn cách một, ba dòng là xong. Nếu lỡ quên đẳng thức bình phương hiệu bằng S bình trừ bốn P thì dùng cách hai, viết công thức nghiệm rồi trừ nhau. Quy tắc chung cho các bài tương tự: biểu thức đối xứng theo nghiệm thì đổi sang tổng và tích, không giải ra nghiệm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10–30 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử 15 giây</span>$2x^2-3x+1$: nghiệm $1,\ \frac12$<br>$4\cdot\frac14=1$<br>$9-8=1$ ✔</div>`,
            say: "Mẹo thử lại: dùng một phương trình có a khác một và nghiệm đẹp, ví dụ hai x bình trừ ba x cộng một. Vế trái bằng bốn nhân một phần tư bằng một, vế phải chín trừ tám bằng một. Chọn a khác một là cố ý: nếu em quên nhân a bình thì thử số sẽ lộ ra ngay." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>$(x_1-x_2)^2=\dfrac{b^2-4ac}{a^2}$<br>chứ <b>không</b> phải $b^2-4ac$.</div><div class="callout">Ghi rõ $a\neq0$ ở đầu bài làm.</div>`,
            say: "Bẫy lớn nhất: quên nhân a bình. Bình phương hiệu nghiệm bằng biệt thức chia a bình, không bằng biệt thức. Chỉ khi a bằng một thì hai cái mới trùng nhau. Và nhớ ghi a khác không ở đầu bài, vì chứng minh có chia cho a." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $(x_1-x_2)^2=S^2-4P$.<br>② $S=-\frac ba$, $P=\frac ca$.<br>③ Nghiệm kép $\iff b^2-4ac=0$.<br>④ Quên thì viết công thức nghiệm.</div>`,
            say: "Tổng kết. Một: bình phương hiệu bằng S bình trừ bốn P. Hai: tổng bằng trừ b chia a, tích bằng c chia a. Ba: nghiệm kép khi và chỉ khi biệt thức bằng không. Bốn: lỡ quên đẳng thức thì viết công thức nghiệm rồi trừ nhau, vẫn ra đáp số." },
          { html: R`<div class="box q"><span class="lbl">Đã chứng minh</span></div>$$a^2(x_1-x_2)^2=b^2-4ac$$<div class="callout">Tiếp theo: Bài 13 — bậc ba.</div>`,
            say: "Vậy ta đã chứng minh xong bằng bốn cách: a bình nhân bình phương hiệu hai nghiệm bằng b bình trừ bốn a c. Bài mười ba làm điều tương tự cho phương trình bậc ba, em nên xem tiếp. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
