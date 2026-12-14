/* Video giải bài — Chương 2, e20: Bài 20 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e20"] = {
    id: "g-e20", title: "Bài 20 — đưa ma trận cấp 2 về I bằng biến đổi sơ cấp khi d − bc ≠ 0", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 20 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A=\begin{pmatrix}1&b\\c&d\end{pmatrix}$, $I=\begin{pmatrix}1&0\\0&1\end{pmatrix}$. Chứng minh nếu $d-bc\neq0$ thì có thể dùng biến đổi sơ cấp trên dòng để đưa $A$ về $I$.</div>`,
            say: "Chào em. Đây là video của bài hai mươi, chương hai. Đề cho ma trận A cấp hai, dòng một là một và b, dòng hai là c và d. Ma trận I là ma trận đơn vị cấp hai. Yêu cầu: chứng minh rằng, nếu đê trừ bê nhân xê khác không, thì có thể dùng biến đổi sơ cấp trên dòng để đưa A về I." },
          { html: R`<div class="chips"><span class="chip c1">$a_{11}=1$: trụ có sẵn</span><span class="chip c2">Giả thiết $d-bc\neq0$</span><span class="chip c3">Chỉ dùng biến đổi dòng</span></div><div class="callout">Đề nói “chứng minh có thể”, nên ta phải <b>chỉ ra một dãy phép cụ thể</b> và nói rõ <b>chỗ nào cần giả thiết</b> $d-bc\neq0$.</div>`,
            say: "Thầy gạch chân ba điều. Một: phần tử góc trên bên trái đã bằng một, tức là trụ có sẵn, rất thuận lợi. Hai: giả thiết đê trừ bê xê khác không, đề cho chắc chắn là để dùng ở đâu đó. Ba: chỉ được dùng biến đổi trên dòng. Muốn chứng minh có thể, cách thuyết phục nhất là chỉ ra luôn một dãy phép cụ thể, và nói rõ giả thiết được dùng ở bước nào." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 và hai cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 7: biến đổi sơ cấp</span><span class="chip c2">“đưa về $I$” = Gauss–Jordan</span><span class="chip c3">Cấp 2: chỉ 3 phép</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng bảy, biến đổi sơ cấp, và cụ thể là đưa một ma trận về ma trận đơn vị. Đây chính là thuật toán Gauss–Jordan: khử phần tử dưới trụ, chuẩn hóa trụ bằng một, rồi khử phần tử trên trụ. Vì ma trận chỉ cấp hai nên ta chỉ cần ba phép là xong." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khử Gauss–Jordan trực tiếp (≈ 3 phút)</span><span class="chip c2">Cách 2: định thức + hạng (≈ 1 phút)</span></div><div class="callout">Cách 1 <b>chỉ ra dãy phép</b>; Cách 2 chỉ chứng minh <b>tồn tại</b> và dùng lý thuyết chương sau.</div>`,
            say: "Bài này có hai cách. Cách một, khử Gauss–Jordan trực tiếp, mất khoảng ba phút. Cách hai, dùng định thức và khái niệm hạng, chỉ mất khoảng một phút nhưng chỉ chứng minh được sự tồn tại, không chỉ ra các phép cụ thể. Ta sẽ làm cả hai rồi so sánh xem cách nào hợp với bài này hơn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại ba phép biến đổi sơ cấp, định thức, hạng", scenes: [
        { title: "Lý thuyết cho cả hai cách", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.7 — ba phép biến đổi sơ cấp</span>1) $D_i\leftrightarrow D_j$ (đổi chỗ).<br>2) $\alpha D_i$ với <b>$\alpha\neq0$</b> (nhân dòng).<br>3) $D_i+\alpha D_j$, $i\neq j$ (cộng bội dòng khác).</div>`,
            say: "Lý thuyết cho cách một. Chương hai, mục hai chấm bảy, ba phép biến đổi sơ cấp. Phép một: đổi chỗ hai dòng. Phép hai: nhân một dòng với một số khác không. Chữ khác không này rất quan trọng, thầy sẽ quay lại nó. Phép ba: cộng vào một dòng một bội của dòng khác. Chỉ dùng ba phép này thì ma trận mới còn giữ nguyên thông tin của ma trận cũ." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao phải $\alpha\neq0$?</span>Nhân một dòng với $0$ biến dòng đó thành dòng $0$ — <b>không đảo ngược được</b>, mất thông tin. Phép sơ cấp phải có phép ngược: $\alpha D_i\ \to\ \frac1\alpha D_i$.</div>`,
            say: "Vì sao hệ số phải khác không? Nếu nhân một dòng với không thì dòng đó biến thành dòng toàn số không, và ta không thể quay lại được nữa, tức là mất thông tin. Mỗi phép sơ cấp đều phải có phép ngược. Phép nhân dòng với anpha có phép ngược là nhân với một chia anpha, và một chia anpha chỉ có nghĩa khi anpha khác không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V · Ch. II Bài 18 — cấp 2</span>$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$. $A$ khả nghịch $\Leftrightarrow\det A\neq0$ và $A^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.</div>`,
            say: "Lý thuyết cho cách hai. Định thức cấp hai: a d trừ b c. Ma trận cấp hai khả nghịch khi và chỉ khi định thức khác không, và khi đó nghịch đảo bằng một chia định thức, nhân ma trận hoán vị: d, trừ b, trừ c, a. Công thức này có trong bài mười tám chương hai và được chứng minh đầy đủ ở chương năm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.9, §3.7 — hạng và khả nghịch</span>Khử Gauss đưa $A$ về bậc thang; $\operatorname{rank}A=$ số dòng khác 0. Ma trận vuông cấp $n$ khả nghịch $\Leftrightarrow\operatorname{rank}A=n$ $\Leftrightarrow$ khử Gauss–Jordan đưa về $I_n$.</div>`,
            say: "Cuối cùng, mục hai chấm chín và ba chấm bảy. Hạng của ma trận là số dòng khác không của dạng bậc thang. Ma trận vuông cấp n khả nghịch khi và chỉ khi hạng bằng n, và khi đó khử Gauss–Jordan đưa được nó về ma trận đơn vị. Đây là định lý tổng quát; bài hai mươi chính là trường hợp riêng cấp hai của định lý này." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khử Gauss–Jordan trực tiếp", title: "Ba phép: $D_2-cD_1$, chia dòng 2, $D_1-bD_2$ (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $A=\begin{pmatrix}1&b\\c&d\end{pmatrix}$, hãy viết dãy phép biến đổi dòng đưa $A$ về $I$ và ghi rõ chỗ dùng $d-bc\neq0$.</div>`,
            say: "Cách một, khử Gauss–Jordan trực tiếp. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: có sẵn trụ bằng một ở góc trên bên trái, nên việc đầu tiên là biến c thành không. Rồi chú ý lúc nào em cần chia cho một biểu thức. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Trụ thứ nhất: $a_{11}=1\neq0$. Khử phần tử $c$ bên dưới bằng phép $D_2-cD_1$.</span></div>$$A=\begin{pmatrix}1&b\\c&d\end{pmatrix}$$`,
            say: "Bước một. Ma trận A có phần tử góc trên trái bằng một, khác không, nên làm trụ được luôn. Ta muốn biến c, phần tử bên dưới trụ, thành không. Muốn vậy lấy dòng hai trừ c lần dòng một. Đây là phép loại ba: cộng vào dòng hai một bội của dòng một, hai dòng khác nhau, nên hợp lệ." },
          { html: R`<div class="step"><b class="n">2</b><span>Dòng 2 mới: $\bigl(c-c\cdot1,\ d-c\cdot b\bigr)$.</span></div>$$c-c\cdot1=0,\qquad d-cb=d-bc$$`,
            say: "Tính dòng hai mới. Phần tử thứ nhất: c trừ c nhân một, bằng không. Phần tử thứ hai: đê trừ xê nhân bê, và vì phép nhân giao hoán nên xê bê bằng bê xê, ta được đê trừ bê xê. Dòng một giữ nguyên, vì phép này chỉ thay dòng hai." },
          { html: R`<div class="box sum"><span class="lbl">Sau $D_2-cD_1$</span>$$\begin{pmatrix}1&b\\0&d-bc\end{pmatrix}$$</div>`,
            say: "Kết quả sau phép thứ nhất: dòng một là một và b; dòng hai là không và đê trừ bê xê. Đã là dạng bậc thang rồi. Trụ thứ hai là phần tử đê trừ bê xê. Bây giờ ta muốn trụ này bằng một, để tiến tới ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">2'</b><span>Chuẩn hóa trụ: nhân dòng 2 với $\dfrac1{d-bc}$.</span></div><div class="box warn"><span class="lbl">Chỗ dùng giả thiết</span>Phép $\alpha D_2$ cần $\alpha\neq0$ và $\alpha=\dfrac1{d-bc}$ chỉ có nghĩa khi <b>$d-bc\neq0$</b>.</div>`,
            say: "Đây là chỗ dùng giả thiết. Ta nhân dòng hai với một chia, đê trừ bê xê. Muốn làm được vậy phải thỏa hai điều. Thứ nhất, đê trừ bê xê phải khác không, nếu không thì phép chia vô nghĩa. Thứ hai, hệ số nhân phải khác không để là phép sơ cấp hợp lệ, và một chia một số khác không thì luôn khác không. Cả hai điều đều đến từ giả thiết đề cho." },
          { html: R`$$\frac{1}{d-bc}\cdot0=0,\qquad \frac{1}{d-bc}\cdot(d-bc)=1$$<div class="box sum"><span class="lbl">Sau $\frac1{d-bc}D_2$</span>$$\begin{pmatrix}1&b\\0&1\end{pmatrix}$$</div>`,
            say: "Tính: một chia đê trừ bê xê nhân không bằng không. Một chia đê trừ bê xê nhân đê trừ bê xê bằng một. Dòng một vẫn giữ nguyên là một và b. Ta được ma trận một, b, không, một. Đây là ma trận tam giác trên với hai trụ đều bằng một. Còn lại phần tử b ở trên trụ thứ hai cần khử." },
          { html: R`<div class="step"><b class="n">3</b><span>Khử $b$ phía trên trụ: $D_1-bD_2$.</span></div>$$1-b\cdot0=1,\qquad b-b\cdot1=0$$`,
            say: "Bước ba. Lấy dòng một trừ b lần dòng hai. Phần tử thứ nhất: một trừ b nhân không, bằng một. Phần tử thứ hai: b trừ b nhân một, bằng không. Đây lại là phép loại ba, hợp lệ với mọi số b, kể cả b bằng không, vì phép này không cần điều kiện gì." },
          { html: R`$$\begin{pmatrix}1&0\\0&1\end{pmatrix}=I$$<div class="box sum"><span class="lbl">Dãy phép (3 phép)</span>1) $D_2-cD_1$<br>2) $\dfrac1{d-bc}D_2$ (dùng $d-bc\neq0$)<br>3) $D_1-bD_2$</div>`,
            say: "Kết quả là ma trận đơn vị, đúng điều cần chứng minh. Tóm lại, dãy phép gồm ba phép: dòng hai trừ c lần dòng một, rồi nhân dòng hai với một chia đê trừ bê xê, rồi dòng một trừ b lần dòng hai. Chỉ phép thứ hai dùng giả thiết đê trừ bê xê khác không. Hai phép còn lại luôn làm được." },
          { html: R`<div class="box warn"><span class="lbl">Nếu $d-bc=0$ thì sao?</span>Ví dụ $\begin{pmatrix}1&2\\3&6\end{pmatrix}$: $D_2-3D_1$ cho $\begin{pmatrix}1&2\\0&0\end{pmatrix}$ — có <b>dòng 0</b>, không thể về $I$.</div>`,
            say: "Để thấy giả thiết cần thiết, thử một ví dụ mà đê trừ bê xê bằng không: ma trận một, hai, ba, sáu, có sáu trừ hai nhân ba bằng không. Làm dòng hai trừ ba lần dòng một ta được dòng hai toàn số không. Một dòng toàn không thì không thể biến thành dòng của ma trận đơn vị bằng biến đổi sơ cấp. Vậy điều kiện khác không không phải thừa." },
          { html: R`<div class="box ex"><span class="lbl">Thử bằng số: $A=\begin{pmatrix}1&2\\3&10\end{pmatrix}$</span>$d-bc=10-2\cdot3=4\neq0$.<br>$D_2-3D_1$: $(3-3,\ 10-6)=(0,4)$.</div>$$\begin{pmatrix}1&2\\0&4\end{pmatrix}$$`,
            say: "Thử với số cụ thể cho chắc. Lấy A bằng một, hai, ba, mười. Ở đây b bằng hai, c bằng ba, d bằng mười. Đê trừ bê xê bằng mười trừ hai nhân ba, bằng mười trừ sáu, bằng bốn, khác không. Làm dòng hai trừ ba lần dòng một: ba trừ ba bằng không, mười trừ sáu bằng bốn. Ta được một, hai, không, bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>$\frac14D_2$ rồi $D_1-2D_2$:</span></div>$$\begin{pmatrix}1&2\\0&1\end{pmatrix}\ \xrightarrow{D_1-2D_2}\ \begin{pmatrix}1&0\\0&1\end{pmatrix}$$`,
            say: "Nhân dòng hai với một phần tư: không nhân một phần tư bằng không, bốn nhân một phần tư bằng một. Ta được một, hai, không, một. Rồi lấy dòng một trừ hai lần dòng hai: một trừ hai nhân không bằng một, hai trừ hai nhân một bằng không. Ra ma trận đơn vị. Số bốn chính là đê trừ bê xê, xuất hiện đúng ở chỗ cần chia." },
          { html: R`<div class="box sum"><span class="lbl">Nhận xét</span>Số $d-bc$ ở bước chuẩn hóa chính là $\det A$. Vậy bài này nói: <b>$\det A\neq0\Rightarrow$ đưa được về $I$</b> — trường hợp cấp 2 của “khả nghịch $\Leftrightarrow$ đưa được về $I$”.</div>`,
            say: "Một nhận xét đáng nhớ. Số đê trừ bê xê chính là định thức của A. Vậy bài này thực chất khẳng định: định thức khác không thì đưa được về ma trận đơn vị. Đó là trường hợp riêng cấp hai của định lý tổng quát: ma trận vuông khả nghịch khi và chỉ khi đưa được về ma trận đơn vị. Nhận xét này giúp em nhớ bài và dùng làm kiểm tra." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức + định lý hạng", title: "Chỉ chứng minh tồn tại (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng định thức và khái niệm hạng: nêu chuỗi suy luận từ $d-bc\neq0$ đến “đưa được về $I$”.</div>`,
            say: "Cách hai, định thức và định lý hạng. Em hãy dừng video và thử làm theo cách này trước. Hãy viết ra chuỗi suy luận ngắn: từ đê trừ bê xê khác không, qua các khái niệm khả nghịch và hạng, đến kết luận đưa được về ma trận đơn vị. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\det A=1\cdot d-b\cdot c=d-bc\neq0$.</span></div><div class="step"><b class="n">2</b><span>$\det A\neq0\Rightarrow A$ khả nghịch (Ch. V, Bài 18).</span></div>`,
            say: "Bước một. Định thức của A bằng một nhân đê trừ bê nhân xê, tức là đê trừ bê xê, khác không theo giả thiết. Bước hai. Định thức khác không nên A khả nghịch, theo công thức nghịch đảo cấp hai ở bài mười tám, hay theo định lý định thức ở chương năm." },
          { html: R`<div class="step"><b class="n">3</b><span>$A$ khả nghịch $\Rightarrow\operatorname{rank}A=2$.</span></div><div class="step"><b class="n">4</b><span>Hạng 2 $\Rightarrow$ dạng bậc thang rút gọn của $A$ là $I$.</span></div>`,
            say: "Bước ba. Ma trận vuông cấp hai khả nghịch thì có hạng bằng hai, nghĩa là dạng bậc thang có hai dòng khác không. Bước bốn. Hạng bằng hai, mà ma trận có hai dòng hai cột, nên hai trụ nằm ở hai cột, và khi khử Gauss–Jordan ta được ma trận đơn vị. Vậy A đưa được về I." },
          { html: R`<div class="box warn"><span class="lbl">Nhược điểm của Cách 2</span>• Không chỉ ra được <b>các phép</b> cụ thể.<br>• Dùng định lý “khả nghịch $\Leftrightarrow$ về được $I$” — mà bài này lại chính là bước đệm của định lý đó ⇒ dễ bị coi là <b>lập luận vòng</b>.</div>`,
            say: "Nhược điểm của cách hai. Thứ nhất, nó chỉ chứng minh được sự tồn tại, không viết ra phép nào cả. Thứ hai, và quan trọng hơn: bước bốn dựa vào định lý khả nghịch tương đương đưa được về ma trận đơn vị, mà bài hai mươi lại chính là một trường hợp riêng của định lý ấy. Nếu thầy cô chấm hiểu đề là bước đệm, họ có thể xem đây là lập luận vòng. Vì vậy cách một an toàn hơn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. Khử Gauss–Jordan</td><td>Ch. II §2.7, §2.9</td><td>≈ 3 phút</td><td>Đề nói “dùng biến đổi sơ cấp” ⇒ <b>luôn nên dùng</b></td></tr><tr><td>2. Định thức + hạng</td><td>Ch. V · Ch. II §3.7</td><td>≈ 1 phút</td><td>Chỉ khi hỏi “có thể không”, không cần chỉ phép</td></tr></table>`,
            say: "So sánh hai cách. Cách một dùng kiến thức chương hai, mục hai chấm bảy và hai chấm chín, mất khoảng ba phút, và dùng được bất cứ khi nào đề yêu cầu biến đổi sơ cấp. Cách hai dùng chương năm và chương hai mục ba chấm bảy, chỉ mất khoảng một phút, nhưng chỉ phù hợp khi đề hỏi có thể hay không, không đòi chỉ ra các phép." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cách nên chọn</span>Bài này: <b>Cách 1</b> — 3 phép, ghi rõ chỗ dùng $d-bc\neq0$ (phép nhân dòng cần hệ số khác 0). Vừa chặt chẽ, vừa không phụ thuộc định lý lớn.</div>`,
            say: "Cách nên chọn cho bài này là cách một. Chỉ ba phép, mỗi phép đều tính được ngay, và quan trọng là ghi rõ chỗ dùng giả thiết: phép nhân dòng cần hệ số khác không. Cách này vừa chặt chẽ, vừa không phụ thuộc vào định lý lớn nào. Cách hai chỉ nên dùng để kiểm tra hoặc để hiểu bản chất, đừng làm cách duy nhất khi đề nói dùng biến đổi sơ cấp." },
          { html: R`<div class="callout">🎯 Quy tắc chung: đề nói <b>“dùng biến đổi sơ cấp đưa về $I$”</b> ⇒ làm Gauss–Jordan, <b>ghi từng phép</b>. Đề cho điều kiện kiểu “$\neq0$” ⇒ tìm xem phép nào cần <b>chia</b> cho biểu thức đó.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: đề nói dùng biến đổi sơ cấp đưa về ma trận đơn vị thì làm Gauss–Jordan và ghi lại từng phép. Hai: nếu đề cho một điều kiện khác không, hãy tìm xem phép nào cần chia cho biểu thức đó. Chỗ chia ấy chính là nơi dùng giả thiết, và thường là điểm mà thầy cô chấm sẽ nhìn vào đầu tiên." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Có sẵn trụ $a_{11}=1$ ⇒ <b>không cần chia ở bước đầu</b>. Nếu không có sẵn, chỉ cần chia dòng 1 (hoặc đổi chỗ) trước.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Vì phần tử góc trên trái đã là một, ta không cần chia ở bước đầu, tiết kiệm được một phép. Nếu đề cho a một một khác một thì ta chỉ cần chia dòng một cho a một một, với điều kiện a một một khác không, rồi làm tiếp như trên." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10–30 giây</span>Nhân các hệ số đã dùng: định thức đổi theo tích hệ số nhân dòng. Ở đây chỉ có $\frac1{d-bc}$ ⇒ $\det I=1=\frac1{d-bc}\cdot\det A$ ⇒ $\det A=d-bc$ ✔.</div>`,
            say: "Cách thử lại nhanh bằng định thức. Phép cộng bội dòng không đổi định thức, chỉ phép nhân dòng làm định thức nhân theo hệ số. Ta chỉ nhân một lần, với một chia đê trừ bê xê. Vậy định thức của ma trận đơn vị, bằng một, phải bằng một chia đê trừ bê xê nhân định thức của A. Suy ra định thức của A bằng đê trừ bê xê, đúng như đã tính." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chia cho $d-bc$ mà <b>không nói</b> $d-bc\neq0$.<br>• Viết $D_2-cD_1$ ra $(0,\ d-c)$: sai, phải là $d-c\cdot b$.<br>• Làm $D_1-bD_2$ <b>trước</b> khi dòng 2 có trụ 1 ⇒ dòng 1 chưa sạch.<br>• Dùng biến đổi cột lẫn dòng khi đề yêu cầu dòng.</div>`,
            say: "Các bẫy hay gặp. Một: chia cho đê trừ bê xê mà không nói đê trừ bê xê khác không, là mất điểm ngay. Hai: tính sai phần tử khi trừ, viết đê trừ xê thay vì đê trừ xê nhân bê. Ba: khử b ở dòng một trước khi dòng hai có trụ bằng một, làm sai thứ tự. Bốn: lẫn biến đổi cột vào bài chỉ cho phép biến đổi dòng. Em soát bốn lỗi này trước khi nộp bài." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 20", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số — dãy 3 phép</span>1) $D_2-cD_1$: ra $\begin{pmatrix}1&b\\0&d-bc\end{pmatrix}$<br>2) $\dfrac1{d-bc}D_2$: ra $\begin{pmatrix}1&b\\0&1\end{pmatrix}$<br>3) $D_1-bD_2$: ra $I$</div>`,
            say: "Tóm tắt bài hai mươi. Dãy ba phép: dòng hai trừ c lần dòng một, ra không và đê trừ bê xê. Nhân dòng hai với một chia đê trừ bê xê, ra không và một. Dòng một trừ b lần dòng hai, ra ma trận đơn vị. Phép thứ hai là chỗ duy nhất cần giả thiết đê trừ bê xê khác không." },
          { html: R`<div class="callout">🎯 Nhớ: <b>trụ có sẵn bằng 1</b> → khử dưới trụ → <b>chia khi trụ mới $\neq0$</b> → khử trên trụ. Và $d-bc=\det A$.</div>`,
            say: "Ba điều cần nhớ. Một: trụ có sẵn bằng một, khử phần tử dưới trụ. Hai: chia dòng hai cho trụ mới, và đây là chỗ dùng giả thiết khác không. Ba: khử phần tử trên trụ để ra ma trận đơn vị. Đồng thời nhớ rằng đê trừ bê xê chính là định thức. Em hãy làm lại bài này một lần không nhìn video, với ma trận một, ba, hai, bảy để tự kiểm tra." }
        ]}
      ]}
    ]
  };
})();
