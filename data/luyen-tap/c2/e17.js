/* Video giải bài — Chương 2, e17: Bài 17 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e17"] = {
    id: "g-e17", title: "Bài 17 — ma trận ngược từ hệ thức bậc hai (và lỗi in của giáo trình)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 17 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$. Chứng minh $A^2=A+I$. Suy ra $A^{-1}$.</div>`,
            say: "Chào em. Đây là video giải Bài mười bảy của giáo trình, chương hai. Đề cho một ma trận cấp ba, trên đường chéo toàn số không, ngoài đường chéo toàn số một. Yêu cầu: chứng minh A bình phương bằng A cộng I, rồi suy ra ma trận nghịch đảo của A. Bài này có một điều đặc biệt, thầy sẽ chỉ ra ngay ở phần đầu, nên em xem thật chậm nhé." },
          { html: R`<div class="chips"><span class="chip c1">Ma trận $3\times3$, đối xứng</span><span class="chip c2">“Chứng minh” một hệ thức</span><span class="chip c3">“Suy ra” $A^{-1}$</span></div><div class="callout">Thầy gạch chân chữ <b>“suy ra”</b>: đáp án $A^{-1}$ phải rút ra từ hệ thức, không cần Gauss–Jordan. Nhưng trước hết phải <b>kiểm hệ thức có đúng không</b>.</div>`,
            say: "Thầy gạch chân ba chỗ. Một: ma trận cấp ba, đối xứng. Hai: chữ chứng minh, tức đề cho sẵn một hệ thức. Ba: chữ suy ra ma trận nghịch đảo, nghĩa là đáp số rút ra từ hệ thức đó, không cần làm đồ sộ. Nhưng thầy luôn dặn: trước khi chứng minh một đẳng thức, hãy kiểm xem nó có đúng không. Lát nữa em sẽ thấy vì sao." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 và bốn cách cho cả bài", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 5 — ma trận ngược</span>Đề cho hệ thức giữa $A^2$, $A$, $I$ ⇒ đưa về dạng $A\cdot X=I$ ⇒ $X=A^{-1}$.</div><div class="chips"><span class="chip c1">Cách 1: đa thức triệt tiêu — Ch. II §2.4</span><span class="chip c2">Cách 2: giải hệ $Ax=y$ — Ch. II §3</span></div><div class="chips"><span class="chip c3">Cách 3: phụ hợp — Ch. V §4.1</span><span class="chip c4">Cách 4: Gauss–Jordan — Ch. II §3.7</span></div>`,
            say: "Bài này thuộc dạng năm: tìm ma trận ngược. Cách một, bắt buộc vì đề nói suy ra, là dùng hệ thức để đưa về A nhân một ma trận bằng I. Cách hai, giải hệ phương trình A x bằng y, kiến thức chương hai mục ba. Cách ba, công thức phụ hợp, kiến thức chương năm. Cách bốn, Gauss Jordan, chương hai mục ba chấm bảy. Cuối video thầy so sánh thời gian bốn cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho bốn cách", scenes: [
        { title: "Phép nhân ma trận và định nghĩa ma trận ngược", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — nhân ma trận</span>Phần tử $(i,j)$ của $AB$ là <b>dòng $i$ của $A$ × cột $j$ của $B$</b>:<br>$(AB)_{ij}=\sum_k a_{ik}b_{kj}$; và $A^2=A\cdot A$, $AI=IA=A$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai, mục hai chấm ba. Phần tử dòng i cột j của tích A B bằng dòng i của A nhân vô hướng với cột j của B, nghĩa là nhân từng cặp rồi cộng lại. A bình phương là A nhân A. Và nhân với ma trận đơn vị I thì ma trận không đổi, cả bên trái lẫn bên phải." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — ma trận ngược</span>$A$ khả nghịch nếu có $X$ với $AX=XA=I$; khi đó $X=A^{-1}$ (duy nhất).</div><div class="callout">Hệ quả dùng ở Cách 1: nếu $A\cdot X=I$ và $X\cdot A=I$ thì $X=A^{-1}$.</div>`,
            say: "Lý thuyết thứ hai, chương hai, mục hai chấm bốn: ma trận A khả nghịch nếu tồn tại ma trận X sao cho A nhân X bằng X nhân A bằng I. Khi đó X là ma trận nghịch đảo, và nó duy nhất. Với bài này, em chỉ cần tìm được một ma trận X thỏa cả hai điều kiện, thì X chính là A mũ trừ một." }
        ]},
        { title: "Ba công cụ cho Cách 2, 3, 4", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3 — hệ phương trình</span>$Ax=y\iff x=A^{-1}y$. Nên khi giải $x$ theo $y$, <b>hệ số của $y$</b> chính là các dòng của $A^{-1}$.</div>`,
            say: "Công cụ cho cách hai, chương hai mục ba: hệ A x bằng y tương đương x bằng A mũ trừ một nhân y. Vậy nếu giải được x theo y, thì hệ số đứng trước các y chính là các dòng của ma trận nghịch đảo. Đây là cách đọc ma trận ngược mà không cần tính ma trận ngược." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.1 — phụ hợp</span>$A^{-1}=\dfrac1{\det A}\operatorname{adj}A$, với $\tilde a_{ij}=(-1)^{i+j}\det A_{ij}$ và $\operatorname{adj}A={}^t(\tilde a_{ij})$.</div><div class="box thm"><span class="lbl">Ch. II §3.7 — Gauss–Jordan</span>Biến đổi sơ cấp trên dòng: $(A\mid I)\to(I\mid A^{-1})$.</div>`,
            say: "Công cụ cho cách ba, chương năm mục bốn chấm một: ma trận nghịch đảo bằng một chia định thức nhân ma trận phụ hợp, trong đó phần phụ đại số là trừ một mũ i cộng j nhân định thức con, và adj A là chuyển vị của bảng phần phụ đại số. Công cụ cho cách bốn, chương hai mục ba chấm bảy: viết A cạnh I rồi biến đổi sơ cấp trên dòng cho đến khi bên trái thành I." }
        ]}
      ]},

      /* ================= BƯỚC 0: TÍNH A² ================= */
      { sec: "Bước 0 — Tính A² và kiểm đề", title: "Chứng minh gì đây? Tính A² trước", scenes: [
        { title: "Tính A² từng phần tử", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $A^2$ bằng quy tắc dòng × cột, rồi so sánh với $A+I$. Chú ý <b>các phần tử trên đường chéo</b>.</div>`,
            say: "Bước không. Em hãy dừng video và tự tính A bình phương bằng quy tắc dòng nhân cột, sau đó so sánh với A cộng I. Em đặc biệt chú ý các phần tử nằm trên đường chéo, rồi mới xem tiếp phần thầy giải.", wait: 90 },
          { html: R`Dòng 1 của $A$ là $(0,1,1)$, cột 1 của $A$ là $(0,1,1)$:$$(A^2)_{11}=0\cdot0+1\cdot1+1\cdot1=2$$`,
            say: "Phần tử dòng một cột một của A bình phương. Dòng một của A là không, một, một. Cột một của A cũng là không, một, một. Nhân từng cặp rồi cộng: không nhân không bằng không, một nhân một bằng một, một nhân một bằng một. Tổng bằng không cộng một cộng một, bằng hai. Em nhớ con số hai này." },
          { html: R`Dòng 1 $(0,1,1)$ với cột 2 $(1,0,1)$ và cột 3 $(1,1,0)$:$$(A^2)_{12}=0\cdot1+1\cdot0+1\cdot1=1$$$$(A^2)_{13}=0\cdot1+1\cdot1+1\cdot0=1$$`,
            say: "Phần tử dòng một cột hai: dòng một không, một, một, nhân cột hai là một, không, một. Không nhân một bằng không, một nhân không bằng không, một nhân một bằng một. Tổng bằng một. Phần tử dòng một cột ba: cột ba là một, một, không. Không nhân một, cộng một nhân một, cộng một nhân không, bằng một. Vậy dòng một của A bình phương là hai, một, một." },
          { html: R`Các dòng 2, 3 làm tương tự (mỗi dòng có đúng hai số $1$ và một số $0$):$$A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$$<div class="callout">Quy luật: đường chéo $=2$, ngoài đường chéo $=1$.</div>`,
            say: "Dòng hai và dòng ba tính hoàn toàn tương tự. Dòng hai của A là một, không, một, nhân lần lượt các cột cho ra một, hai, một. Dòng ba là một, một, không, cho ra một, một, hai. Vậy A bình phương là ma trận có hai trên đường chéo, và một ở mọi ô còn lại. Em nhìn thấy quy luật: đường chéo bằng hai, ngoài đường chéo bằng một." }
        ]},
        { title: "So sánh với A + I: phát hiện lỗi in", kind: "practice", steps: [
          { html: R`$$A+I=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}\neq A^2$$$$A+2I=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=A^2$$`,
            say: "Bây giờ so sánh. A cộng I: cộng một vào mỗi phần tử đường chéo, các số không thành một, ta được ma trận toàn số một. Ma trận này khác A bình phương. Còn A cộng hai I thì đường chéo thành hai, ngoài đường chéo giữ một, đúng bằng A bình phương. Vậy hệ thức đúng là A bình phương bằng A cộng hai I." },
          { html: R`<div class="box warn"><span class="lbl">Lỗi in của giáo trình</span>Đề in $A^2=A+I$, nhưng đúng là $A^2=A+2I$. Cách phát hiện 10 giây: <b>thử một phần tử</b> — $(A^2)_{11}=2$ còn $(A+I)_{11}=0+1=1$. Hai số khác nhau ⇒ hệ thức in sai.</div>`,
            say: "Đây là điều đặc biệt thầy nói ở đầu video. Giáo trình in A bình phương bằng A cộng I, nhưng đúng phải là A cộng hai I. Cách phát hiện chỉ mất mười giây: thử một phần tử. Phần tử dòng một cột một của A bình phương là hai, còn của A cộng I là không cộng một, bằng một. Hai số khác nhau, vậy hệ thức in sai. Thầy giữ nguyên đề, nhưng trong bài làm sẽ chứng minh hệ thức đúng." },
          { html: R`<div class="box sum"><span class="lbl">Cách ghi trong bài thi</span>“Tính trực tiếp được $A^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=A+2I$ (đề in $A+I$ là sai; ví dụ phần tử $(1,1)$: $2\neq1$).”</div>`,
            say: "Khi đi thi, em ghi thế này: tính trực tiếp được A bình phương bằng ma trận hai, một, một; một, hai, một; một, một, hai, và đó là A cộng hai I. Ghi chú thêm một dòng là đề in A cộng I là chưa chính xác, kèm ví dụ phần tử dòng một cột một, hai khác một. Như vậy giám khảo thấy em hiểu bài và không bị mất điểm oan." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đa thức triệt tiêu (≈ 2 phút)", title: "Từ A² − A = 2I suy ra A·(A − I)/2 = I", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Từ $A^2=A+2I$, đưa về dạng $A\cdot(\dots)=I$ rồi viết $A^{-1}$.</div>`,
            say: "Cách một, cách thầy khuyên dùng. Em hãy dừng video và thử làm trước. Từ hệ thức A bình phương bằng A cộng hai I, hãy đưa về dạng A nhân một ma trận nào đó bằng I, rồi suy ra ma trận nghịch đảo. Gợi ý: chuyển A sang vế trái, rồi đặt A ra làm nhân tử chung.", wait: 90 },
          { html: R`$$A^2-A=2I$$<div class="callout">Chuyển vế: $A^2=A+2I$ ⇒ trừ $A$ hai vế.</div>`,
            say: "Bước một: chuyển vế. Từ A bình phương bằng A cộng hai I, trừ A ở cả hai vế, ta được A bình phương trừ A bằng hai I. Vế phải bây giờ chỉ còn một bội của ma trận đơn vị, đây là điều ta cần để suy ra ma trận nghịch đảo." },
          { html: R`$$A^2-A=A\cdot A-A\cdot I=A\,(A-I)$$$$\Rightarrow\ A\,(A-I)=2I$$`,
            say: "Bước hai: đặt A làm nhân tử chung bên trái. A bình phương là A nhân A, và A bằng A nhân I, nên A bình phương trừ A bằng A nhân A trừ I. Chú ý phải viết A nhân I chứ không viết A nhân một, vì ta đang trừ hai ma trận cùng cấp. Vậy A nhân A trừ I bằng hai I." },
          { html: R`Chia hai vế cho $2$ (nhân vô hướng $\tfrac12$):$$A\cdot\Big[\tfrac12(A-I)\Big]=I$$`,
            say: "Bước ba: nhân cả hai vế với một phần hai. Số một phần hai là số vô hướng nên chui vào vế trái được. Ta có A nhân, trong ngoặc, một nửa của A trừ I, bằng I. Như vậy ma trận X bằng một nửa A trừ I là ứng viên cho nghịch đảo của A, mới thỏa một phía." },
          { html: R`Phía còn lại: $(A-I)\,A=A^2-A=2I$ ⇒ $\Big[\tfrac12(A-I)\Big]\cdot A=I$.<div class="callout">Vì $A-I$ là một <b>đa thức của $A$</b> nên giao hoán với $A$ — hai phía như nhau.</div>`,
            say: "Bước bốn: định nghĩa đòi cả hai phía, nên kiểm phía còn lại. A trừ I nhân A bằng A bình phương trừ A, cũng bằng hai I. Vậy một nửa A trừ I nhân A cũng bằng I. Thực ra A trừ I là một biểu thức theo A và I, nên luôn giao hoán với A, em chỉ cần nói một câu như vậy là đủ." },
          { html: R`Theo định nghĩa ở mục 2.4:$$A^{-1}=\tfrac12(A-I)$$$$A-I=\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$$`,
            say: "Bước năm: kết luận theo định nghĩa mục hai chấm bốn. Ma trận A khả nghịch, và A mũ trừ một bằng một nửa của A trừ I. Tính A trừ I: trừ một ở các phần tử đường chéo, các số không thành trừ một, ngoài đường chéo giữ nguyên là một. Ta được ma trận trừ một, một, một; một, trừ một, một; một, một, trừ một." },
          { html: R`$$A^{-1}=\frac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$$<div class="callout">Thử một phần tử: dòng 1 của $A$ $(0,1,1)$ × cột 1 của $A^{-1}$ $\tfrac12(-1,1,1)$ $=\tfrac12(0+1+1)=1$ ✔.</div>`,
            say: "Đáp số: A mũ trừ một bằng một nửa nhân ma trận trừ một, một, một; một, trừ một, một; một, một, trừ một. Thử lại một phần tử: dòng một của A là không, một, một, nhân cột một của A mũ trừ một là một nửa nhân trừ một, một, một. Không nhân trừ một, cộng một nhân một, cộng một nhân một, bằng hai, nhân một nửa, bằng một. Đúng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giải hệ Ax = y (≈ 2 phút)", title: "Mẹo “cộng cả ba phương trình”", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết hệ $Ax=y$ rồi giải $x_1,x_2,x_3$ theo $y_1,y_2,y_3$. Gợi ý: cộng cả ba phương trình.</div>`,
            say: "Cách hai: không dùng hệ thức, mà giải hệ phương trình. Em hãy dừng video và thử làm: viết hệ A x bằng y, rồi giải x một, x hai, x ba theo y một, y hai, y ba. Gợi ý: cộng cả ba phương trình lại với nhau, ma trận này rất đối xứng.", wait: 90 },
          { html: R`$Ax=y$ viết ra:$$x_2+x_3=y_1$$$$x_1+x_3=y_2$$$$x_1+x_2=y_3$$`,
            say: "Viết hệ ra. Dòng một của A là không, một, một, nên phương trình một là x hai cộng x ba bằng y một. Dòng hai là một, không, một, nên phương trình hai là x một cộng x ba bằng y hai. Dòng ba là một, một, không, nên phương trình ba là x một cộng x hai bằng y ba. Em thấy mỗi phương trình thiếu đúng một ẩn." },
          { html: R`Cộng ba phương trình: mỗi ẩn xuất hiện <b>hai lần</b>:$$2(x_1+x_2+x_3)=y_1+y_2+y_3$$$$x_1+x_2+x_3=\tfrac12(y_1+y_2+y_3)$$`,
            say: "Cộng vế theo vế ba phương trình. Mỗi ẩn xuất hiện đúng hai lần, vì mỗi ẩn có mặt trong hai phương trình. Vậy hai nhân tổng x một cộng x hai cộng x ba bằng tổng y một cộng y hai cộng y ba. Chia hai, tổng ba ẩn bằng một nửa tổng ba số y." },
          { html: R`Phương trình 1 cho $x_2+x_3=y_1$, nên:$$x_1=\tfrac12(y_1+y_2+y_3)-y_1=\tfrac12(-y_1+y_2+y_3)$$`,
            say: "Bây giờ tách từng ẩn. Phương trình một cho biết x hai cộng x ba bằng y một. Lấy tổng ba ẩn trừ đi hai ẩn này, ta được x một bằng một nửa tổng y trừ y một. Quy đổi ra: một nửa nhân trừ y một, cộng y hai, cộng y ba. Mẹo ở đây là không cần giải hệ, chỉ cần lấy tổng trừ đi phương trình thiếu ẩn đó." },
          { html: R`Tương tự với phương trình 2 và 3:$$x_2=\tfrac12(y_1-y_2+y_3)$$$$x_3=\tfrac12(y_1+y_2-y_3)$$`,
            say: "Làm tương tự. Phương trình hai cho x một cộng x ba bằng y hai, nên x hai bằng tổng ba ẩn trừ y hai, tức một nửa nhân y một, trừ y hai, cộng y ba. Phương trình ba cho x một cộng x hai bằng y ba, nên x ba bằng một nửa nhân y một, cộng y hai, trừ y ba." },
          { html: R`Hệ số của $y_1,y_2,y_3$ trong $x_1,x_2,x_3$ chính là các dòng của $A^{-1}$ (vì $x=A^{-1}y$):$$A^{-1}=\frac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$$<div class="callout">Trùng Cách 1 ✔.</div>`,
            say: "Vì x bằng A mũ trừ một nhân y, nên hệ số của y trong biểu thức của x một là dòng một của ma trận nghịch đảo, và cứ thế cho x hai, x ba. Dòng một là một nửa nhân trừ một, một, một. Dòng hai là một nửa nhân một, trừ một, một. Dòng ba là một nửa nhân một, một, trừ một. Kết quả trùng khớp với Cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Ma trận phụ hợp (≈ 4 phút)", title: "A⁻¹ = (1/det A)·adj A", scenes: [
        { title: "Định thức và các phần phụ đại số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tính $\det A$ (quy tắc Sarrus), lập bảng 9 phần phụ đại số, chuyển vị, chia cho $\det A$.</div>`,
            say: "Cách ba, dùng công thức phụ hợp của chương năm. Em hãy dừng video và thử làm: tính định thức của A bằng quy tắc Sarrus, lập bảng chín phần phụ đại số, chuyển vị, rồi chia cho định thức. Đây là cách dài nhất trong ba cách có công thức, nhưng rất chắc chắn.", wait: 90 },
          { html: R`Sarrus: ba tích theo đường chéo chính trừ ba tích theo đường chéo phụ:$$\det A=(0+1+1)-(0+0+0)=2$$<div class="callout">$a_{11}a_{22}a_{33}=0$, $a_{12}a_{23}a_{31}=1$, $a_{13}a_{21}a_{32}=1$; còn ba tích kia đều bằng $0$.</div>`,
            say: "Định thức theo quy tắc Sarrus. Ba tích theo chiều đường chéo chính: a một một nhân a hai hai nhân a ba ba bằng không, a một hai nhân a hai ba nhân a ba một bằng một nhân một nhân một, bằng một, a một ba nhân a hai một nhân a ba hai cũng bằng một. Ba tích theo chiều ngược lại đều có một thừa số không nên bằng không. Vậy định thức bằng hai, khác không, nên A khả nghịch." },
          { html: R`Hàng 1 của bảng phần phụ:$$\tilde a_{11}=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1$$$$\tilde a_{12}=-\begin{vmatrix}1&1\\1&0\end{vmatrix}=-(-1)=1$$$$\tilde a_{13}=\begin{vmatrix}1&0\\1&1\end{vmatrix}=1$$`,
            say: "Phần phụ đại số hàng một. A ngã một một: bỏ dòng một cột một, còn không, một; một, không, định thức không nhân không trừ một nhân một, bằng trừ một. A ngã một hai: bỏ dòng một cột hai, còn một, một; một, không, định thức trừ một, nhưng ô một hai mang dấu trừ nên được một. A ngã một ba: còn một, không; một, một, định thức bằng một, dấu cộng." },
          { html: R`Hàng 2 và hàng 3 (tính tương tự):$$\tilde a_{22}=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1,\quad\tilde a_{23}=-\begin{vmatrix}0&1\\1&1\end{vmatrix}=1$$$$\tilde a_{21}=1,\quad\tilde a_{31}=1,\quad\tilde a_{32}=1,\quad\tilde a_{33}=-1$$`,
            say: "Các phần phụ còn lại. A ngã hai hai: bỏ dòng hai cột hai, còn không, một; một, không, định thức trừ một. A ngã hai ba: còn không, một; một, một, định thức trừ một, ô hai ba mang dấu trừ nên được một. Do A đối xứng nên bảng phần phụ cũng đối xứng: a ngã hai một, ba một, ba hai đều bằng một, a ngã ba ba bằng trừ một." },
          { html: R`Bảng phần phụ đối xứng nên $\operatorname{adj}A$ bằng chính nó:$$\operatorname{adj}A=\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$$$$A^{-1}=\frac1{2}\operatorname{adj}A$$<div class="callout">Trùng Cách 1 và 2 ✔. Kiểm: dòng 1 của $A$ × cột 1 của adj $=0\cdot(-1)+1\cdot1+1\cdot1=2=\det A$ ✔.</div>`,
            say: "Chuyển vị bảng phần phụ. Vì bảng này đối xứng nên chuyển vị không làm đổi gì, adj A là trừ một, một, một; một, trừ một, một; một, một, trừ một. Chia cho định thức bằng hai, ta được một nửa nhân ma trận đó, trùng với hai cách trước. Kiểm nhanh: dòng một của A nhân cột một của adj A bằng không nhân trừ một, cộng một nhân một, cộng một nhân một, bằng hai, đúng bằng định thức." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Gauss–Jordan (≈ 5 phút)", title: "(A | I) → (I | A⁻¹): đúng nhưng dài", scenes: [
        { title: "Các phép biến đổi sơ cấp trên dòng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Viết $(A\mid I)$, dùng biến đổi sơ cấp trên dòng đưa vế trái về $I$. Chú ý: $a_{11}=0$ nên không dùng làm trụ được.</div>`,
            say: "Cách bốn, Gauss Jordan. Em hãy dừng video và thử làm: viết A cạnh I, dùng biến đổi sơ cấp trên dòng để đưa bên trái thành I. Chú ý phần tử a một một bằng không, nên không dùng làm trụ được, em phải đổi chỗ hai dòng trước.", wait: 90 },
          { html: R`Ma trận bổ sung $(A\mid I)$, mỗi dòng viết dạng (trái | phải):<div class="callout">$D_1=(0,1,1\mid1,0,0)$<br>$D_2=(1,0,1\mid0,1,0)$<br>$D_3=(1,1,0\mid0,0,1)$</div>`,
            say: "Viết ma trận bổ sung. Bên trái là A, bên phải là I. Dòng một: không, một, một, gạch đứng, một, không, không. Dòng hai: một, không, một, gạch đứng, không, một, không. Dòng ba: một, một, không, gạch đứng, không, không, một. Để gọn, thầy viết mỗi dòng trên một hàng, phần trái và phần phải cách nhau bằng gạch đứng." },
          { html: R`Đổi chỗ $D_1\leftrightarrow D_2$ để có trụ $1$ ở góc trên trái:<div class="callout">$D_1=(1,0,1\mid0,1,0)$<br>$D_2=(0,1,1\mid1,0,0)$<br>$D_3=(1,1,0\mid0,0,1)$</div>`,
            say: "Bước một: đổi chỗ dòng một và dòng hai, để có số một ở góc trên bên trái làm trụ. Sau khi đổi, dòng một là một, không, một, gạch đứng, không, một, không. Dòng hai là không, một, một, gạch đứng, một, không, không. Dòng ba giữ nguyên. Phép đổi chỗ là một trong ba biến đổi sơ cấp, không làm đổi tập nghiệm." },
          { html: R`$D_3\leftarrow D_3-D_1$ (khử số $1$ ở cột 1):<div class="callout">$D_3=(1,1,0\mid0,0,1)-(1,0,1\mid0,1,0)$<br>$D_3=(0,1,-1\mid0,-1,1)$</div>`,
            say: "Bước hai: lấy dòng ba trừ dòng một để khử số một ở cột một. Từng ô: một trừ một bằng không, một trừ không bằng một, không trừ một bằng trừ một. Bên phải: không trừ không bằng không, không trừ một bằng trừ một, một trừ không bằng một. Dòng ba mới là không, một, trừ một, gạch đứng, không, trừ một, một." },
          { html: R`$D_3\leftarrow D_3-D_2$ (khử số $1$ ở cột 2):<div class="callout">$D_3=(0,1,-1\mid0,-1,1)-(0,1,1\mid1,0,0)$<br>$D_3=(0,0,-2\mid-1,-1,1)$</div>`,
            say: "Bước ba: lấy dòng ba trừ dòng hai để khử số một ở cột hai. Bên trái: không trừ không bằng không, một trừ một bằng không, trừ một trừ một bằng trừ hai. Bên phải: không trừ một bằng trừ một, trừ một trừ không bằng trừ một, một trừ không bằng một. Dòng ba là không, không, trừ hai, gạch đứng, trừ một, trừ một, một." },
          { html: R`$D_3\leftarrow-\tfrac12D_3$ (đưa trụ về $1$):<div class="callout">$D_3=(0,0,1\mid\tfrac12,\tfrac12,-\tfrac12)$</div>`,
            say: "Bước bốn: chia dòng ba cho trừ hai, tức nhân với trừ một phần hai, để trụ ở ô ba ba thành một. Bên phải: trừ một chia trừ hai bằng một nửa, trừ một chia trừ hai bằng một nửa, một chia trừ hai bằng trừ một nửa. Dòng ba là không, không, một, gạch đứng, một nửa, một nửa, trừ một nửa." },
          { html: R`$D_1\leftarrow D_1-D_3$:<div class="callout">$D_1=(1,0,0\mid-\tfrac12,\tfrac12,\tfrac12)$</div>$D_2\leftarrow D_2-D_3$:<div class="callout">$D_2=(0,1,0\mid\tfrac12,-\tfrac12,\tfrac12)$</div>`,
            say: "Bước năm: khử ngược lên. Lấy dòng một trừ dòng ba: bên phải không trừ một nửa bằng trừ một nửa, một trừ một nửa bằng một nửa, không trừ trừ một nửa bằng một nửa. Lấy dòng hai trừ dòng ba: bên phải một trừ một nửa bằng một nửa, không trừ một nửa bằng trừ một nửa, không trừ trừ một nửa bằng một nửa. Bên trái đã thành ma trận đơn vị." },
          { html: R`Vế trái đã là $I$, vế phải là $A^{-1}$:$$A^{-1}=\frac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$$<div class="callout">Đúng, nhưng tốn <b>6 phép biến đổi</b>, mỗi phép phải tính cả 6 ô.</div>`,
            say: "Ghép ba dòng lại: bên trái là I, bên phải là một nửa nhân ma trận trừ một, một, một; một, trừ một, một; một, một, trừ một. Trùng với ba cách trước. Nhưng em để ý: cách này tốn sáu phép biến đổi, mỗi phép phải tính cả sáu ô, rất dễ sai dấu. Nếu đã có hệ thức thì cách một nhanh gấp mấy lần." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Đa thức triệt tiêu</td><td>Ch. II §2.4</td><td>≈ 2 phút</td></tr><tr><td>2. Giải hệ $Ax=y$</td><td>Ch. II §3</td><td>≈ 2 phút</td></tr><tr><td>3. Phụ hợp</td><td>Ch. V §4.1</td><td>≈ 4 phút</td></tr><tr><td>4. Gauss–Jordan</td><td>Ch. II §3.7</td><td>≈ 5 phút</td></tr></table>`,
            say: "Bảng so sánh bốn cách cho bài này. Cách một, đa thức triệt tiêu, kiến thức mục hai chấm bốn, khoảng hai phút. Cách hai, giải hệ, khoảng hai phút, nhưng chỉ gọn khi ma trận đẹp như ở đây. Cách ba, phụ hợp, chương năm, khoảng bốn phút vì phải tính chín phần phụ đại số. Cách bốn, Gauss Jordan, khoảng năm phút, sáu phép biến đổi, dễ sai dấu nhất." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề nói <b>“suy ra”</b> ⇒ <b>Cách 1</b> là bắt buộc và cũng nhanh nhất. Cách 2, 3, 4 chỉ để <b>kiểm tra lại</b> khi còn thời gian.</div>`,
            say: "Cho bài này: đề nói chứng minh rồi suy ra, nên cách một vừa bắt buộc vừa nhanh nhất. Giám khảo muốn thấy em rút ma trận nghịch đảo từ hệ thức. Nếu em dùng Gauss Jordan cho bài này thì đúng đáp số nhưng không đúng yêu cầu đề, và mất nhiều thời gian. Cách hai, ba, bốn dùng để kiểm tra khi còn thời gian." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① Có <b>hệ thức</b> ⇒ dùng hệ thức.<br>② Ma trận $2\times2$ ⇒ công thức $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.<br>③ $3\times3$ đẹp (đối xứng, nhiều số $0,1$) ⇒ giải hệ hoặc phụ hợp.<br>④ $3\times3$ số lẻ tẻ ⇒ Gauss–Jordan.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: đề có hệ thức thì dùng hệ thức. Hai: ma trận cấp hai thì dùng ngay công thức một chia a d trừ b c nhân ma trận đổi chỗ đường chéo chính, đổi dấu đường chéo phụ. Ba: ma trận cấp ba đẹp, đối xứng, nhiều số không và một, thì giải hệ hoặc phụ hợp. Bốn: ma trận cấp ba toàn số lẻ tẻ thì Gauss Jordan." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử một phần tử trước khi chứng minh</span>Đề cho đẳng thức ⇒ so <b>một phần tử</b> hai vế (ưu tiên đường chéo). $(1,1)$: $A^2\to2$, $A+I\to1$ ⇒ phát hiện sai ngay.</div>`,
            say: "Mẹo thứ nhất. Khi đề cho em một đẳng thức ma trận, đừng vội chứng minh. Hãy so sánh một phần tử của hai vế, tốt nhất là phần tử trên đường chéo. Ở bài này phần tử dòng một cột một: A bình phương cho hai, A cộng I cho một. Chỉ mười giây là biết đề in sai, và em tránh được việc cố chứng minh một điều không đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Công thức chung từ hệ thức</span>$a_mA^m+\dots+a_1A+a_0I=O$ với $a_0\neq0$ ⇒ $$A^{-1}=-\frac1{a_0}\left(a_mA^{m-1}+\dots+a_1I\right)$$Ở đây $A^2-A-2I=O$: $a_0=-2$ ⇒ $A^{-1}=\tfrac12(A-I)$.</div>`,
            say: "Mẹo thứ hai: công thức chung. Nếu một đa thức của A bằng ma trận không, và hệ số tự do a không khác không, thì chỉ cần chuyển a không I sang một vế, đặt A ra ngoài, và chia cho trừ a không. Ở bài này, A bình phương trừ A trừ hai I bằng không, hệ số tự do là trừ hai, nên ma trận nghịch đảo là một nửa nhân A trừ I. Em chỉ cần nhìn là viết được." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Mỗi dòng của $A$ có tổng $2$ ⇒ $A\binom111=2\binom111$ ⇒ $A^{-1}\binom111=\tfrac12\binom111$. Tổng mỗi dòng của $A^{-1}$ phải bằng $\tfrac12$: $\tfrac12(-1+1+1)=\tfrac12$ ✔.</div>`,
            say: "Mẹo thứ ba, thử lại mười giây. Mỗi dòng của A có tổng bằng hai, nên A nhân cột toàn số một bằng hai lần cột đó. Suy ra A mũ trừ một nhân cột toàn số một bằng một nửa cột đó, tức tổng mỗi dòng của A mũ trừ một phải bằng một nửa. Dòng một: một nửa nhân trừ một cộng một cộng một, bằng một nửa, đúng. Nếu một dòng không ra một nửa thì em tính sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Cố “chứng minh” $A^2=A+I$ rồi viết bừa kết quả.<br>② Chỉ kiểm một phía $AX=I$ mà không nhắc phía còn lại.<br>③ Quên nhân $\tfrac12$: viết $A^{-1}=A-I$.<br>④ Viết $A^2-A=2$ (thiếu $I$): số không trừ được ma trận.</div>`,
            say: "Các bẫy hay gặp. Một: cố chứng minh A bình phương bằng A cộng I rồi viết bừa kết quả cho khớp đề. Hai: chỉ kiểm một phía A nhân X bằng I mà không nói gì về phía còn lại; chỉ cần thêm một câu là X là đa thức của A nên giao hoán. Ba: quên nhân một phần hai, viết A mũ trừ một bằng A trừ I, sai ngay. Bốn: viết A bình phương trừ A bằng hai, thiếu ma trận đơn vị I, vì ma trận không thể bằng một số." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 17", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Bước</b></td><td><b>Kết quả</b></td></tr><tr><td>Tính $A^2$</td><td>$\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}=A+2I$</td></tr><tr><td>Hệ thức</td><td>$A(A-I)=2I$</td></tr><tr><td>Đáp số</td><td>$A^{-1}=\tfrac12(A-I)$</td></tr></table><div class="callout">$A^{-1}=\dfrac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$. Đề in $A^2=A+I$ là sai.</div>`,
            say: "Tóm tắt đáp số Bài mười bảy. Tính được A bình phương bằng ma trận hai, một, một; một, hai, một; một, một, hai, tức A cộng hai I, không phải A cộng I như giáo trình in. Từ đó A nhân A trừ I bằng hai I. Vậy ma trận nghịch đảo của A bằng một nửa A trừ I, tức một nửa nhân ma trận trừ một, một, một; một, trừ một, một; một, một, trừ một." },
          { html: R`<div class="callout">🎯 Đề thi: có hệ thức ⇒ <b>đưa về $A\cdot X=I$</b> (chuyển vế, đặt $A$ ra ngoài, chia hệ số tự do). Trước khi chứng minh, <b>thử một phần tử</b>. Ghi chú đề sai bằng một dòng. Kiểm bằng “tổng mỗi dòng $=\tfrac12$”.</div>`,
            say: "Chiến lược thi cho dạng này. Có hệ thức thì chuyển vế, đặt A làm nhân tử chung, chia cho hệ số tự do để được A nhân X bằng I. Trước khi chứng minh một đẳng thức đề cho, hãy thử một phần tử. Nếu đề in sai thì ghi chú bằng một dòng, như thầy đã làm. Cuối cùng kiểm lại bằng tổng mỗi dòng của ma trận nghịch đảo bằng một nửa. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
