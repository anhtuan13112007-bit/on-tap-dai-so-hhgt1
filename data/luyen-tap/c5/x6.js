/* Video giải bài — Chương 5, x6: Bài bổ sung — Định thức ba đường chéo 2, 1, 1 cấp n (truy hồi, nghiệm kép) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/x6"] = {
    id: "g-x6", title: "Bài bổ sung — Định thức ba đường chéo 2, 1, 1 cấp n bằng truy hồi", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung — ba đường chéo</h3><div class="box q"><span class="lbl">Đề bài</span>Tính định thức cấp $n$: $$D_n=\begin{vmatrix}2&1&0&\cdots&0\\1&2&1&\cdots&0\\0&1&2&\ddots&\vdots\\\vdots&&\ddots&\ddots&1\\0&\cdots&0&1&2\end{vmatrix}$$</div>`,
            say: "Chào em. Đây là video giải bài bổ sung số sáu của chương năm. Đề yêu cầu tính định thức cấp n, tức là đáp số phải là một công thức theo n. Định thức này có số hai trên đường chéo chính, số một ngay phía trên và ngay phía dưới đường chéo, còn mọi ô khác bằng không. Thầy sẽ giải thật chậm, và chỉ cho em bốn cách làm, trong đó có một cách nằm ngoài giáo trình." },
          { html: R`<div class="chips"><span class="chip c1">Chỉ có <b>3 đường chéo</b> khác $0$</span><span class="chip c2">Đường chéo chính: $2$</span><span class="chip c3">Kề trên, kề dưới: $1$</span><span class="chip c4">Bài hỏi công thức theo $n$</span></div><div class="callout">Ký hiệu $D_n$ là định thức cấp $n$ ⇒ dự đoán có <b>quan hệ truy hồi</b> giữa $D_n$, $D_{n-1}$, $D_{n-2}$.</div>`,
            say: "Thầy gạch chân bốn điều. Một: chỉ có ba đường chéo khác không, đó là định thức ba đường chéo. Hai: đường chéo chính toàn số hai. Ba: hai đường chéo kề trên và kề dưới toàn số một. Bốn: đề hỏi công thức theo n. Gặp định thức ba đường chéo cấp n, em hãy nghĩ ngay đến truy hồi: khai triển ra thì định thức cấp n sẽ biểu diễn được qua định thức cấp n trừ một và n trừ hai, cùng một dạng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 — ba đường chéo", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8 — định thức cấp $n$</span>Ba đường chéo $(a_i,b_i,c_i)$ ⇒ khai triển theo cột 1 (hoặc dòng 1) ⇒ <b>truy hồi</b> $D_n=pD_{n-1}-qD_{n-2}$ ⇒ giải truy hồi (giáo trình: ví dụ 3.2b).</div>`,
            say: "Nhận diện. Bài này thuộc dạng tám, định thức cấp n, và cụ thể là định thức ba đường chéo. Cách chuẩn của giáo trình là khai triển theo cột một hoặc dòng một, để được một quan hệ truy hồi: D n bằng p nhân D n trừ một, trừ q nhân D n trừ hai. Sau đó giải truy hồi. Giáo trình đã làm một ví dụ tổng quát ở mục ba chấm hai, ví dụ b, và bài này là trường hợp riêng đẹp của nó." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khai triển cột 1 → truy hồi — Ch. V §3.2</span><span class="chip c2">Cách 2: khử Gauss, các trụ — Ch. V §3.1</span><span class="chip c3">Cách 3: thử $n=1,2,3,4$ rồi quy nạp</span><span class="chip c4">Cách 4: phương trình đặc trưng — ngoài giáo trình</span></div>`,
            say: "Bài này giải được bằng bốn cách. Cách một: khai triển cột một để có truy hồi, rồi giải. Đây là cách chuẩn mực. Cách hai: khử Gauss, mỗi lần chỉ cần xử lý một ô, và các trụ có dạng rất đẹp. Cách ba: tính thử các giá trị nhỏ, đoán công thức rồi chứng minh bằng quy nạp. Cách bốn: phương trình đặc trưng của dãy truy hồi, nhưng cách này nằm ngoài giáo trình, thầy chỉ dùng để kiểm." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận dạng</span>• Phần tử khác $0$ chỉ nằm trên <b>3 đường chéo liên tiếp</b>.<br>• Bỏ dòng 1, cột 1 thì phần còn lại <b>cùng dạng</b>, nhỏ hơn 1 cấp.<br>• Đề hỏi “định thức cấp $n$” ⇒ đáp số là công thức theo $n$.</div>`,
            say: "Dấu hiệu nhận dạng. Một: các phần tử khác không chỉ nằm trên ba đường chéo liên tiếp. Hai: nếu em bỏ dòng một và cột một thì phần còn lại vẫn là định thức ba đường chéo cùng dạng, nhưng nhỏ hơn một cấp. Đây chính là điều kiện để có truy hồi. Ba: đề hỏi định thức cấp n, nên đáp số là một công thức theo n, không phải một con số cụ thể." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho bốn cách", scenes: [
        { title: "Khai triển cột, ví dụ 3.2b, khử Gauss, phương trình đặc trưng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo cột $j$</span>$$\det A=\sum_i(-1)^{i+j}a_{ij}\det A_{ij}$$ $A_{ij}$: bỏ dòng $i$, cột $j$. Dấu bàn cờ: ô $(1,1)$ dấu $+$, ô $(2,1)$ dấu $-$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục ba chấm hai: khai triển theo cột j. Định thức bằng tổng, theo i, của trừ một mũ i cộng j, nhân phần tử a i j, nhân định thức con bỏ dòng i cột j. Dấu theo bàn cờ: ô một một dấu cộng, ô hai một dấu trừ. Với cột một của định thức ba đường chéo, chỉ có hai phần tử khác không, ở dòng một và dòng hai, nên chỉ có hai số hạng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 ví dụ b — ba đường chéo tổng quát</span>Đường chéo $\alpha+\beta$, kề trên $\alpha\beta$, kề dưới $1$:<br>$D_n=(\alpha+\beta)D_{n-1}-\alpha\beta D_{n-2}$, $D_n=\alpha^n+\alpha^{n-1}\beta+\cdots+\beta^n$.</div><div class="callout">Bài này: $\alpha+\beta=2$, $\alpha\beta=1$ ⇒ $\alpha=\beta=1$ (nghiệm kép).</div>`,
            say: "Lý thuyết thứ hai, cũng ở mục ba chấm hai, ví dụ b. Với định thức ba đường chéo có đường chéo là anpha cộng bê ta, kề trên là anpha bê ta, kề dưới là một, thì D n bằng anpha cộng bê ta nhân D n trừ một, trừ anpha bê ta nhân D n trừ hai. Nghiệm là tổng anpha mũ n, cộng anpha mũ n trừ một nhân bê ta, đến bê ta mũ n. Ở bài này, tổng bằng hai và tích bằng một, nên anpha bằng bê ta bằng một: nghiệm kép." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.1 — biến đổi về tam giác</span>$D_i\to D_i-\lambda D_j$ không đổi $\det$; ma trận tam giác: $\det=$ <b>tích đường chéo</b> (ví dụ 1.5b).</div><div class="box def"><span class="lbl">Quy nạp (THPT, Cách 3)</span>Chứng minh $P(n)$ với mọi $n\ge1$: kiểm $P(1)$, $P(2)$; rồi $P(n-1),P(n-2)\Rightarrow P(n)$.</div>`,
            say: "Lý thuyết thứ ba, cho cách hai và cách ba. Cách hai dùng mục ba chấm một: cộng bội dòng không đổi định thức, và định thức tam giác bằng tích đường chéo. Cách ba dùng phương pháp quy nạp ở trung học: kiểm hai trường hợp đầu, rồi chứng minh nếu đúng cho n trừ một và n trừ hai thì đúng cho n. Vì truy hồi dùng hai số hạng trước, ta cần kiểm hai trường hợp đầu." },
          { html: R`<div class="box warn"><span class="lbl">Cách 4 — NGOÀI giáo trình</span>Dãy $x_n=px_{n-1}-qx_{n-2}$: <b>phương trình đặc trưng</b> $r^2=pr-q$; nghiệm kép $r_0$ ⇒ $x_n=(c_1+c_2n)r_0^n$. Chỉ dùng để <b>kiểm</b>.</div>`,
            say: "Lý thuyết thứ tư, và lưu ý: nằm ngoài giáo trình. Dãy số cho bởi x n bằng p nhân x n trừ một, trừ q nhân x n trừ hai, có phương trình đặc trưng là r bình phương bằng p r trừ q. Nếu phương trình có nghiệm kép r không thì x n bằng c một cộng c hai nhân n, tất cả nhân r không mũ n. Cách này không có trong chương năm, nên khi thi em chỉ dùng để kiểm đáp số, không viết vào bài làm mà không chứng minh." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khai triển cột 1 → truy hồi", title: "Cách chuẩn mực của giáo trình (≈ 5 phút)", scenes: [
        { title: "Minh họa n = 4: hai định thức con", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $D_1,D_2$. Với $n=4$, khai triển theo cột 1, <b>ghi rõ hai định thức con</b> và tính từng cái theo $D_k$ nhỏ hơn.</div>`,
            say: "Cách một, cách chuẩn mực. Em hãy dừng video và thử làm theo cách này: tính D một và D hai; rồi với n bằng bốn, khai triển định thức theo cột một, ghi rõ hai định thức con xuất hiện, và biểu diễn mỗi định thức con theo các D nhỏ hơn. Chú ý dấu của từng số hạng. Đây chính là chỗ chấm điểm của bài này, nên em hãy làm thật cẩn thận.", wait: 90 },
          { html: R`$$D_1=|2|=2,\qquad D_2=\begin{vmatrix}2&1\\1&2\end{vmatrix}=4-1=3$$`,
            say: "Trước hết là hai giá trị đầu. D một là định thức cấp một, chỉ có phần tử hai, nên bằng hai. D hai là hai, một, một, hai: hai nhân hai trừ một nhân một, bằng bốn trừ một, bằng ba. Hai giá trị này sẽ là hai điều kiện ban đầu của truy hồi, nên ta phải tính chính xác." },
          { html: R`$$D_4=\begin{vmatrix}2&1&0&0\\1&2&1&0\\0&1&2&1\\0&0&1&2\end{vmatrix}$$<div class="callout">Cột 1 chỉ có <b>2 phần tử khác $0$</b>: ô $(1,1)=2$ (dấu $+$) và ô $(2,1)=1$ (dấu $-$).</div>`,
            say: "Bây giờ n bằng bốn. Nhìn cột một: là hai, một, không, không. Chỉ có hai phần tử khác không. Phần tử hai ở ô một một, dấu cộng. Phần tử một ở ô hai một, dấu trừ, vì hai cộng một bằng ba là số lẻ. Hai phần tử còn lại bằng không nên không đóng góp. Vậy khai triển cột một chỉ có hai số hạng." },
          { html: R`<div class="step"><b class="n">B1</b><span>Định thức con $M_{11}$ (bỏ dòng 1, cột 1):</span></div>$$M_{11}=\begin{vmatrix}2&1&0\\1&2&1\\0&1&2\end{vmatrix}=D_3$$`,
            say: "Định thức con thứ nhất: bỏ dòng một và cột một. Còn lại dòng hai, ba, bốn và cột hai, ba, bốn: hai, một, không; một, hai, một; không, một, hai. Đây vẫn là định thức ba đường chéo hai, một, một, và có cấp ba. Vậy định thức con thứ nhất chính là D ba." },
          { html: R`<div class="step"><b class="n">B2</b><span>Định thức con $M_{21}$ (bỏ dòng 2, cột 1):</span></div>$$M_{21}=\begin{vmatrix}1&0&0\\1&2&1\\0&1&2\end{vmatrix}$$`,
            say: "Định thức con thứ hai: bỏ dòng hai và cột một. Còn lại dòng một, ba, bốn và cột hai, ba, bốn. Dòng một bỏ phần tử đầu còn một, không, không. Dòng ba còn một, hai, một. Dòng bốn còn không, một, hai. Đây không phải định thức ba đường chéo dạng cũ, vì có một ở góc trên bên trái và hai số không phía sau, nên ta phải khai triển tiếp." },
          { html: R`<div class="callout">Khai triển $M_{21}$ theo <b>dòng 1</b> $(1,0,0)$: chỉ còn ô $(1,1)=1$, dấu $+$.</div>$$M_{21}=1\cdot\begin{vmatrix}2&1\\1&2\end{vmatrix}=D_2$$`,
            say: "Khai triển định thức con thứ hai theo dòng một, là một, không, không. Chỉ còn phần tử một ở ô một một, dấu cộng, nhân với định thức con bỏ dòng một cột một, tức là hai, một, một, hai. Đó chính là D hai. Vậy định thức con thứ hai bằng D hai, chứ không phải D ba. Nhầm chỗ này là lỗi rất hay gặp." },
          { html: R`$$D_4=(+1)\cdot2\cdot M_{11}+(-1)\cdot1\cdot M_{21}=2D_3-D_2$$<div class="callout">Kiểm số: $D_3=4$, $D_2=3$ ⇒ $D_4=2\cdot4-3=5$.</div>`,
            say: "Ghép lại: D bốn bằng dấu cộng, nhân hai, nhân định thức con thứ nhất, cộng dấu trừ, nhân một, nhân định thức con thứ hai. Tức là hai D ba trừ D hai. Với số liệu cụ thể D ba bằng bốn, D hai bằng ba, ta được hai nhân bốn trừ ba bằng năm. Bây giờ ta tổng quát hóa cho n bất kỳ." }
        ]},
        { title: "Tổng quát và giải truy hồi", kind: "practice", steps: [
          { html: R`<div class="box sum"><span class="lbl">Truy hồi ($n\ge3$)</span>Khai triển cột 1:<br>$D_n=2\cdot\underbrace{M_{11}}_{D_{n-1}}-1\cdot\underbrace{M_{21}}_{D_{n-2}}$</div><div class="callout">$M_{11}$: cùng dạng, cấp $n-1$. $M_{21}$: dòng 1 là $(1,0,\dots,0)$, khai triển tiếp ⇒ cùng dạng, cấp $n-2$.</div>`,
            say: "Tổng quát cho n lớn hơn hoặc bằng ba. Khai triển cột một: hai nhân định thức con thứ nhất, trừ một nhân định thức con thứ hai. Định thức con thứ nhất bỏ dòng một cột một, còn lại cùng dạng, cấp n trừ một, nên là D n trừ một. Định thức con thứ hai có dòng một là một, không, đến không; khai triển tiếp theo dòng này, còn lại cùng dạng cấp n trừ hai, nên là D n trừ hai." },
          { html: R`$$D_n=2D_{n-1}-D_{n-2}\quad(n\ge3)$$<div class="callout">Viết lại: $D_n-D_{n-1}=D_{n-1}-D_{n-2}$.</div>`,
            say: "Vậy ta có quan hệ truy hồi: D n bằng hai D n trừ một trừ D n trừ hai, với n lớn hơn hoặc bằng ba. Bây giờ giải truy hồi. Chuyển D n trừ một sang vế trái: D n trừ D n trừ một bằng D n trừ một trừ D n trừ hai. Nghĩa là hiệu của hai số hạng liên tiếp không thay đổi khi n tăng lên." },
          { html: R`$$D_n-D_{n-1}=D_{n-1}-D_{n-2}=\cdots=D_2-D_1=3-2=1$$<div class="callout">Hiệu hai số hạng liên tiếp luôn bằng $1$ ⇒ $(D_n)$ là <b>cấp số cộng</b>, công sai $1$.</div>`,
            say: "Lặp lại nhiều lần: D n trừ D n trừ một bằng D n trừ một trừ D n trừ hai, và cứ thế cho đến D hai trừ D một. Mà D hai trừ D một bằng ba trừ hai, bằng một. Vậy hiệu hai số hạng liên tiếp luôn bằng một: dãy D n là một cấp số cộng với công sai một. Em chú ý đây là hệ quả của việc nghiệm kép, ta sẽ nói lại ở phần mẹo." },
          { html: R`$$D_n=D_1+(n-1)\cdot1=2+n-1=n+1$$<div class="box sum"><span class="lbl">Đáp số</span>$D_n=n+1$</div>`,
            say: "Số hạng thứ n của cấp số cộng có số hạng đầu D một bằng hai, công sai một, là D một cộng n trừ một nhân công sai, bằng hai cộng n trừ một, bằng n cộng một. Vậy đáp số: D n bằng n cộng một. Cách một mất khoảng năm phút, và nếu em ghi rõ hai định thức con khi khai triển thì sẽ không bị mất điểm ở chỗ then chốt." },
          { html: R`<div class="callout">Khớp ví dụ 3.2b: $\alpha=\beta=1$ ⇒ $D_n=\alpha^n+\alpha^{n-1}\beta+\cdots+\beta^n$ gồm <b>$n+1$ số hạng bằng $1$</b> ⇒ $n+1$ ✔.<br>Còn $\dfrac{\alpha^{n+1}-\beta^{n+1}}{\alpha-\beta}$ thì $\dfrac00$ — không dùng được.</div>`,
            say: "Đối chiếu với ví dụ b của giáo trình. Khi anpha bằng bê ta bằng một, tổng anpha mũ n, cộng anpha mũ n trừ một nhân bê ta, đến bê ta mũ n, gồm n cộng một số hạng, mỗi số hạng bằng một, nên bằng n cộng một. Khớp đáp số. Nhưng công thức dạng phân thức, anpha mũ n cộng một trừ bê ta mũ n cộng một, chia anpha trừ bê ta, thì cả tử lẫn mẫu bằng không, nên không dùng được cho nghiệm kép." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Khử Gauss, các trụ trượt", title: "Mỗi bước chỉ đổi một ô (≈ 5 phút)", scenes: [
        { title: "Khử từ trên xuống, tìm quy luật các trụ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=4$: lấy dòng 2 trừ $\frac12$ dòng 1, rồi dòng 3 trừ bội của dòng 2, ... Ghi các <b>trụ</b> trên đường chéo, rồi đoán quy luật.</div>`,
            say: "Cách hai: khử Gauss. Em hãy dừng video và thử làm theo cách này với n bằng bốn: lấy dòng hai trừ một phần hai dòng một; rồi dòng ba trừ một bội thích hợp của dòng hai; rồi dòng bốn trừ một bội của dòng ba. Ghi lại các phần tử trên đường chéo sau khi khử, gọi là các trụ, và đoán quy luật của chúng. Nhân các trụ lại sẽ ra định thức.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D_2\to D_2-\frac12D_1$:</span></div>$$\begin{vmatrix}2&1&0&0\\0&\frac32&1&0\\0&1&2&1\\0&0&1&2\end{vmatrix}$$`,
            say: "Bước một: dòng hai trừ một phần hai dòng một. Dòng một là hai, một, không, không. Một phần hai dòng một là một, một phần hai, không, không. Dòng hai là một, hai, một, không trừ đi, được không, hai trừ một phần hai bằng ba phần hai, một, không. Chỉ có ô đường chéo hai hai đổi, từ hai thành ba phần hai, vì dòng một ngắn. Trụ thứ hai là ba phần hai." },
          { html: R`<div class="step"><b class="n">B2</b><span>$D_3\to D_3-\frac23D_2$: ô $(3,3)$ thành $2-\frac23=\frac43$.</span></div>$$\begin{vmatrix}2&1&0&0\\0&\frac32&1&0\\0&0&\frac43&1\\0&0&1&2\end{vmatrix}$$`,
            say: "Bước hai: dòng ba trừ hai phần ba dòng hai. Hệ số hai phần ba chọn để triệt tiêu ô hai ba của dòng ba, vì một chia ba phần hai bằng hai phần ba. Dòng hai là không, ba phần hai, một, không. Hai phần ba của nó có ô thứ ba là hai phần ba. Ô ba ba mới là hai trừ hai phần ba bằng bốn phần ba. Trụ thứ ba là bốn phần ba." },
          { html: R`<div class="step"><b class="n">B3</b><span>$D_4\to D_4-\frac34D_3$: ô $(4,4)$ thành $2-\frac34=\frac54$.</span></div>$$\begin{vmatrix}2&1&0&0\\0&\frac32&1&0\\0&0&\frac43&1\\0&0&0&\frac54\end{vmatrix}$$`,
            say: "Bước ba: dòng bốn trừ ba phần tư dòng ba. Hệ số ba phần tư bằng một chia bốn phần ba. Ô bốn bốn mới là hai trừ ba phần tư bằng năm phần tư. Bây giờ ma trận là tam giác trên. Các trụ trên đường chéo là hai, ba phần hai, bốn phần ba, năm phần tư. Em đã thấy quy luật: trụ thứ k hình như bằng k cộng một phần k." },
          { html: R`$$D_4=2\cdot\frac32\cdot\frac43\cdot\frac54=5$$<div class="callout">Rút gọn dây chuyền: tử của thừa số này triệt tiêu mẫu của thừa số sau.</div>`,
            say: "Định thức của ma trận tam giác bằng tích đường chéo: hai nhân ba phần hai nhân bốn phần ba nhân năm phần tư. Hai nhân ba phần hai bằng ba. Ba nhân bốn phần ba bằng bốn. Bốn nhân năm phần tư bằng năm. Vậy D bốn bằng năm, khớp với cách một. Em thấy tích có dạng rút gọn dây chuyền: tử của mỗi thừa số triệt tiêu mẫu của thừa số kế tiếp." },
          { html: R`<div class="box sum"><span class="lbl">Tổng quát</span>Trụ $p_1=2$, $p_{k+1}=2-\dfrac1{p_k}$. Nếu $p_k=\dfrac{k+1}k$ thì $p_{k+1}=2-\dfrac k{k+1}=\dfrac{k+2}{k+1}$ ✔.</div>$$D_n=\prod_{k=1}^n\frac{k+1}k=\frac21\cdot\frac32\cdots\frac{n+1}n=n+1$$`,
            say: "Tổng quát. Vì mỗi dòng chỉ có phần tử đường chéo thay đổi, trụ mới bằng hai trừ một chia trụ cũ. Trụ đầu bằng hai. Nếu trụ thứ k bằng k cộng một phần k, thì trụ kế tiếp là hai trừ k phần k cộng một, bằng k cộng hai phần k cộng một. Đúng quy luật, theo quy nạp. Tích n trụ rút gọn dây chuyền, còn lại n cộng một. Cách hai đẹp, nhưng phải trình bày dấu ba chấm và quy nạp cẩn thận." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Thử n = 1, 2, 3, 4 rồi quy nạp", title: "Đoán công thức rồi chứng minh (≈ 4 phút)", scenes: [
        { title: "Đoán từ các giá trị nhỏ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $D_1,D_2,D_3$ trực tiếp (cấp 3 dùng Sarrus), rồi $D_4$. Đoán công thức, rồi chứng minh bằng quy nạp.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này: tính trực tiếp D một, D hai, D ba, trong đó D ba dùng quy tắc Sarrus; rồi tính D bốn; từ các giá trị đó đoán công thức tổng quát. Sau đó chứng minh công thức bằng quy nạp, dùng truy hồi ở cách một.", wait: 60 },
          { html: R`<div class="callout">$D_1=2$, $D_2=3$.</div>$$D_3=\begin{vmatrix}2&1&0\\1&2&1\\0&1&2\end{vmatrix}=\underbrace{8+0+0}_{\text{xuôi}}-\underbrace{(0+2+2)}_{\text{ngược}}=4$$`,
            say: "D một bằng hai, D hai bằng ba. D ba tính bằng Sarrus. Ba tích xuôi: hai nhân hai nhân hai bằng tám; một nhân một nhân không bằng không; không nhân một nhân một bằng không. Tổng bằng tám. Ba tích ngược: không nhân hai nhân không bằng không; một nhân một nhân hai bằng hai; hai nhân một nhân một bằng hai. Tổng bằng bốn. Tám trừ bốn bằng bốn. Vậy D ba bằng bốn." },
          { html: R`<div class="callout">$D_4=2D_3-D_2=2\cdot4-3=5$ (đã tính ở Cách 1).</div><div class="box sum"><span class="lbl">Bảng</span>$D_1,D_2,D_3,D_4=2,3,4,5$ ⇒ <b>đoán $D_n=n+1$</b>.</div>`,
            say: "D bốn bằng hai nhân bốn trừ ba, bằng năm, đã tính ở cách một. Các giá trị là hai, ba, bốn, năm: mỗi số lớn hơn số trước một đơn vị, và bằng n cộng một. Ta đoán D n bằng n cộng một. Nhưng đoán thì chưa phải chứng minh, và trên giấy thi em phải chứng minh bằng quy nạp." },
          { html: R`<div class="step"><b class="n">Cơ sở</b><span>$D_1=2=1+1$, $D_2=3=2+1$ ✔.</span></div><div class="step"><b class="n">Bước</b><span>Giả sử $D_{n-1}=n$, $D_{n-2}=n-1$.</span></div>$$D_n=2D_{n-1}-D_{n-2}=2n-(n-1)=n+1$$`,
            say: "Chứng minh quy nạp. Cơ sở: công thức đúng với n bằng một và n bằng hai, vì D một bằng hai bằng một cộng một, và D hai bằng ba bằng hai cộng một. Bước quy nạp: giả sử công thức đúng cho n trừ một và n trừ hai, tức D n trừ một bằng n, và D n trừ hai bằng n trừ một. Theo truy hồi, D n bằng hai nhân n, trừ n trừ một, bằng n cộng một. Vậy công thức đúng với mọi n." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý</span>Cách 3 vẫn <b>dùng truy hồi của Cách 1</b> để chứng minh — nên không độc lập. Chỉ thử mà không chứng minh thì mất điểm.</div>`,
            say: "Em lưu ý: cách ba vẫn dùng truy hồi của cách một ở bước quy nạp. Nên nó không phải một cách hoàn toàn độc lập, mà là cách đoán trước đáp số rồi chứng minh. Ưu điểm là em biết đáp số trước, nên khi giải truy hồi sẽ yên tâm. Và nếu chỉ thử các giá trị nhỏ mà không chứng minh thì em sẽ không được trọn điểm." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Phương trình đặc trưng (ngoài giáo trình)", title: "Chỉ để kiểm, không dùng khi thi (≈ 2 phút)", scenes: [
        { title: "Nghiệm kép r = 1", kind: "concept", steps: [
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình</span>Cách này <b>không có trong chương V</b>. Dùng để kiểm đáp số; nếu dùng khi thi phải nêu và chứng minh định lý về dãy truy hồi.</div><div class="box q"><span class="lbl">Em tự làm trước</span>Từ $D_n=2D_{n-1}-D_{n-2}$, lập phương trình đặc trưng và giải.</div>`,
            say: "Cách bốn, và thầy nói rõ: cách này nằm ngoài giáo trình, chương năm không có. Em dùng để kiểm đáp số, còn khi thi nếu dùng thì phải tự chứng minh định lý về dãy truy hồi. Em hãy dừng video và thử làm: từ D n bằng hai D n trừ một trừ D n trừ hai, thay D n bằng r mũ n, lập phương trình đặc trưng và giải nó.", wait: 60 },
          { html: R`$$r^2=2r-1\iff r^2-2r+1=0\iff(r-1)^2=0$$<div class="callout">Nghiệm kép $r=1$ ⇒ $D_n=(c_1+c_2n)\cdot1^n=c_1+c_2n$.</div>`,
            say: "Thay D n bằng r mũ n: r mũ n bằng hai r mũ n trừ một, trừ r mũ n trừ hai. Chia cho r mũ n trừ hai, được r bình phương bằng hai r trừ một, tức r bình phương trừ hai r cộng một bằng không, tức r trừ một bình phương bằng không. Nghiệm kép r bằng một. Theo lý thuyết dãy truy hồi, nghiệm kép cho D n bằng c một cộng c hai nhân n." },
          { html: R`<div class="step"><b class="n">B1</b><span>$D_1=2$: $c_1+c_2=2$</span></div><div class="step"><b class="n">B2</b><span>$D_2=3$: $c_1+2c_2=3$</span></div>$$\Rightarrow c_2=1,\ c_1=1\ \Rightarrow\ D_n=n+1$$`,
            say: "Tìm hai hằng số từ hai giá trị đầu. D một bằng hai cho c một cộng c hai bằng hai. D hai bằng ba cho c một cộng hai c hai bằng ba. Trừ hai phương trình: c hai bằng một. Thay lại: c một bằng một. Vậy D n bằng một cộng n. Khớp hoàn toàn với ba cách trước, chỉ mất khoảng hai phút, nhưng em nhớ đây là công cụ kiểm tra ngoài giáo trình." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Khai triển cột 1 → truy hồi</td><td>Ch. V §3.2</td><td>≈ 5 phút</td><td>mặc định</td></tr><tr><td>2. Khử Gauss, trụ</td><td>Ch. V §3.1</td><td>≈ 5 phút</td><td>muốn tránh truy hồi</td></tr><tr><td>3. Thử rồi quy nạp</td><td>Ch. V + quy nạp</td><td>≈ 4 phút</td><td>cần đoán đáp số</td></tr><tr><td>4. Phương trình đặc trưng</td><td>ngoài giáo trình</td><td>≈ 2 phút</td><td>chỉ để kiểm</td></tr></table>`,
            say: "Bảng so sánh. Cách một, khai triển cột một để được truy hồi, mục ba chấm hai, khoảng năm phút, là cách mặc định. Cách hai, khử Gauss với các trụ, mục ba chấm một, cũng khoảng năm phút. Cách ba, thử các giá trị nhỏ rồi quy nạp, khoảng bốn phút. Cách bốn, phương trình đặc trưng, khoảng hai phút, nhưng ngoài giáo trình nên chỉ để kiểm đáp số." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> — chuẩn mực, đúng gợi ý của đề. <b>Ghi rõ hai định thức con</b> khi khai triển cột 1 — đây là chỗ chấm điểm. Cách 2 đẹp nhưng phải trình bày dấu “…” cẩn thận.</div>`,
            say: "Cho bài này, cách nên chọn là cách một: chuẩn mực, đúng với gợi ý của đề. Khi khai triển cột một, em hãy ghi rõ hai định thức con, định thức con thứ nhất là D n trừ một, định thức con thứ hai khai triển tiếp ra D n trừ hai, vì đây là chỗ chấm điểm. Cách hai cũng đẹp, nhưng em phải trình bày thật cẩn thận phần dấu ba chấm, nên dễ mất điểm hơn nếu viết cẩu thả." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① <b>Ba đường chéo</b> ⇒ khai triển cột 1 ⇒ truy hồi.<br>② Có <b>công thức theo $n$</b> ⇒ giải truy hồi (hiệu không đổi, hoặc cấp số nhân).<br>③ Thử $n=1,2,3$ để đoán và kiểm.<br>④ Gauss khi các trụ có quy luật.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: gặp định thức ba đường chéo, khai triển cột một để có truy hồi. Hai: nếu đáp số là công thức theo n, giải truy hồi bằng cách xét hiệu hai số hạng liên tiếp, hoặc nhân với một hệ số thích hợp để thành cấp số nhân. Ba: thử n bằng một, hai, ba để đoán và kiểm. Bốn: khử Gauss khi các trụ có quy luật rõ ràng như ở bài này." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Dấu hiệu nhìn nhanh</span>Khai triển cột 1: phần tử $(2,1)$ mang dấu $-$; định thức con của nó khai triển tiếp theo dòng 1 ra $D_{n-2}$. Chỉ cần nhớ: $D_n=2D_{n-1}-D_{n-2}$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Khi khai triển cột một của định thức ba đường chéo, phần tử ở ô hai một luôn mang dấu trừ, và định thức con của nó, vì dòng một chỉ còn một ở đầu rồi toàn số không, khai triển tiếp ra ngay D n trừ hai. Nhờ đó em không cần vẽ lại hai định thức con mỗi lần, chỉ cần nhớ truy hồi: D n bằng hai D n trừ một trừ D n trừ hai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Nghiệm kép ⇒ cấp số cộng</span>$\alpha=\beta=1$ ⇒ $D_n-D_{n-1}$ <b>không đổi</b>. Công thức $\dfrac{\alpha^{n+1}-\beta^{n+1}}{\alpha-\beta}$ không dùng được, nhưng $\alpha^n+\alpha^{n-1}\beta+\cdots+\beta^n=n+1$ vẫn đúng.</div>`,
            say: "Mẹo thứ hai. Khi hai nghiệm anpha và bê ta bằng nhau và bằng một, hiệu D n trừ D n trừ một không đổi, nên dãy là một cấp số cộng. Công thức phân thức không dùng được vì chia cho không, nhưng dạng tổng anpha mũ n, cộng anpha mũ n trừ một nhân bê ta, đến bê ta mũ n vẫn đúng, và bằng số số hạng, tức n cộng một. Hai ý này giúp em kiểm lại đáp số rất nhanh." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>$n=2$: $2\cdot2-1\cdot1=3=2+1$ ✔<br>$n=1$: $D_1=2=1+1$ ✔<br>$n=3$: $4=3+1$ ✔ (Sarrus ở Cách 3)</div>`,
            say: "Thử lại trong mười giây. Với n bằng hai, định thức là hai nhân hai trừ một nhân một, bằng ba, và công thức n cộng một cho ba. Với n bằng một, định thức là hai, công thức cho một cộng một bằng hai. Với n bằng ba, Sarrus cho bốn, công thức cho ba cộng một bằng bốn. Cả ba giá trị khớp, em yên tâm đáp số đúng. Nếu một giá trị không khớp thì chắc chắn có lỗi ở dấu hoặc ở định thức con." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — sai dấu hoặc sai định thức con</span>• Quên dấu $-$ của ô $(2,1)$ ⇒ ra $D_n=2D_{n-1}+D_{n-2}$ (sai).<br>• Nhầm $M_{21}=D_{n-1}$ thay vì $D_{n-2}$.</div>`,
            say: "Bẫy thứ nhất, hay gặp nhất. Quên dấu trừ của ô hai một, ra truy hồi D n bằng hai D n trừ một cộng D n trừ hai, và đáp số sai ngay từ n bằng ba. Hoặc nhầm định thức con thứ hai là D n trừ một thay vì D n trừ hai, vì thấy có nhiều số hai nên tưởng cùng dạng. Em thử n bằng ba để phát hiện: hai nhân ba cộng hai bằng tám, không phải bốn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — dùng công thức nghiệm kép sai</span>Với $\alpha=\beta$, không viết $D_n=\frac{\alpha^{n+1}-\beta^{n+1}}{\alpha-\beta}$ (chia cho $0$). Giải trực tiếp: $D_n-D_{n-1}=D_{n-1}-D_{n-2}$.</div>`,
            say: "Bẫy thứ hai. Công thức phân thức của ví dụ b chỉ đúng khi anpha khác bê ta. Khi anpha bằng bê ta bằng một, nó cho không chia không, vô nghĩa. Em đừng thay số vào công thức mà không kiểm điều kiện. Cứ giải trực tiếp: hiệu hai số hạng liên tiếp không đổi, dãy là cấp số cộng. Đó là gợi ý thứ hai của đề." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — chỉ đoán, không chứng minh</span>$D_1..D_4=2,3,4,5$ chỉ cho <b>dự đoán</b>. Phải có truy hồi hoặc khử Gauss tổng quát (hoặc quy nạp) mới đủ điểm.</div>`,
            say: "Bẫy thứ ba. Thử vài giá trị rồi kết luận n cộng một chưa phải chứng minh. Giấy thi cần một lập luận cho mọi n: hoặc truy hồi và cấp số cộng, hoặc quy nạp, hoặc khử Gauss tổng quát với quy luật của các trụ. Thử giá trị nhỏ chỉ là bước kiểm tra để yên tâm, không thay thế được chứng minh." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$D_n=n+1$$</div><div class="callout">Cách 1: $D_n=2D_{n-1}-D_{n-2}$, $D_1=2$, $D_2=3$ ⇒ $D_n-D_{n-1}=1$ ⇒ $D_n=n+1$. Cách 2: các trụ $2,\frac32,\frac43,\dots,\frac{n+1}n$, tích $=n+1$.</div>`,
            say: "Tóm tắt bài bổ sung sáu. Đáp số: D n bằng n cộng một. Cách một: khai triển cột một cho D n bằng hai D n trừ một trừ D n trừ hai, với D một bằng hai, D hai bằng ba; suy ra hiệu D n trừ D n trừ một bằng một, nên D n bằng n cộng một. Cách hai: khử Gauss, các trụ là hai, ba phần hai, bốn phần ba, đến n cộng một phần n, tích bằng n cộng một." },
          { html: R`<div class="callout">🎯 Đề thi: ba đường chéo ⇒ khai triển cột 1, <b>ghi rõ hai định thức con</b>, lập truy hồi, giải, kiểm $n=1,2$. Cách 4 (phương trình đặc trưng) ngoài giáo trình — chỉ để kiểm.</div>`,
            say: "Chiến lược thi. Gặp định thức ba đường chéo cấp n, khai triển cột một và ghi rõ hai định thức con, lập truy hồi, rồi giải truy hồi. Cuối cùng em kiểm lại bằng n bằng một và n bằng hai. Phương trình đặc trưng của cách bốn nằm ngoài giáo trình, em chỉ dùng để kiểm. Hẹn gặp lại em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
