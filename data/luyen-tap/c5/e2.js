/* Video giải bài — Chương 5, e2: Bài 2 — Giáo trình (det B theo det A, ba ý a, b, c) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e2"] = {
    id: "g-e2", title: "Bài 2 — Định thức sau khi biến đổi cột, trọn ba ý a, b, c", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 2 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A=(a_1\ a_2\ a_3\ a_4)$ là ma trận $4\times4$ (các cột $a_1,\dots,a_4$), $\det A=3$. Tính $\det B$ nếu<br>a) $B=(2a_1\ a_2\ a_4\ a_3)$<br>b) $B=(a_1+2a_2\ a_2\ a_3\ a_4)$<br>c) $B=(2a_1-a_2\ \ 2a_2-a_3\ \ a_3\ \ a_4)$.</div>`,
            say: "Chào em. Đây là video giải bài hai của giáo trình, gồm ba ý a, b, c. Đề cho A là ma trận bốn nhân bốn với bốn cột a một đến a bốn, định thức của A bằng ba. Ý a: B gồm các cột hai a một, a hai, a bốn, a ba. Ý b: B gồm các cột a một cộng hai a hai, a hai, a ba, a bốn. Ý c: B gồm các cột hai a một trừ a hai, hai a hai trừ a ba, a ba, a bốn. Cần tính định thức của B ở từng ý." },
          { html: R`<div class="chips"><span class="chip c1">$\det A=3$</span><span class="chip c2">a) nhân 2 cột 1 + đổi chỗ cột 3, 4</span><span class="chip c3">b) cột 1 cộng $2\times$ cột 2</span><span class="chip c4">c) nhân 2 và trừ cột kế bên</span></div><div class="callout">Đáp số cần tìm: a) $-6$, b) $3$, c) $12$.</div>`,
            say: "Thầy gạch chân. Dữ kiện duy nhất là định thức của A bằng ba. Ý a có hai việc: nhân đôi cột một, và đổi chỗ cột ba với cột bốn. Ý b chỉ cộng thêm hai lần cột hai vào cột một. Ý c vừa nhân hai các cột, vừa trừ đi cột kế bên. Ba ý này là ba mức độ tăng dần của dạng ba. Em nhớ chỉ nhìn đáp số sau khi làm xong để tự kiểm tra: a là trừ sáu, b là ba, c là mười hai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 3</span>Đề cho $\det A$; các cột của $B$ là <b>tổ hợp các cột của $A$</b> (nhân hệ số, đổi chỗ, cộng bội). Hỏi $\det B$ theo $\det A$.</div>`,
            say: "Nhận diện. Cả ba ý đều thuộc dạng ba: đề cho định thức của A, và các cột của B được tạo ra từ các cột của A bằng cách nhân hệ số, đổi chỗ hoặc cộng bội của cột khác. Ta không cần biết a một đến a bốn là gì, chỉ cần theo dõi từng phép biến đổi đã làm thay đổi định thức bao nhiêu." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: quy tắc cột (D1)(D2)(D3) — Ch. V §2.2</span><span class="chip c2">Cách 2: $B=AT$ — Ch. II + Ch. V mệnh đề 2.3</span><span class="chip c3">Cách 3: tách đa tuyến tính — Ch. V §2.2</span></div>`,
            say: "Mỗi ý giải được bằng nhiều cách. Cách một: dùng các quy tắc theo cột của định thức ở chương năm, mục hai chấm hai. Cách hai: viết B bằng A nhân T, với T là ma trận hệ số, rồi định thức của B bằng định thức của A nhân định thức của T, cần chương hai về nhân ma trận và mệnh đề hai chấm ba của chương năm. Cách ba: tách đa tuyến tính toàn bộ, dài nhất, chỉ dùng ở ý c. Thầy sẽ giải cả ba ý bằng cách một và cách hai, để em thấy cách nào nhanh hơn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho các cách", scenes: [
        { title: "Quy tắc cột của định thức (Ch. V §2.2)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2, Định lý 2.2</span>(D1) tách tổng ở một cột: $\det(\dots,u+v,\dots)=\det(\dots,u,\dots)+\det(\dots,v,\dots)$.<br>(D2) hệ số ở một cột đưa ra ngoài: $\det(\dots,\alpha u,\dots)=\alpha\det(\dots,u,\dots)$.<br>(D3) đổi chỗ hai cột ⇒ đổi dấu.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục hai chấm hai, định lý hai chấm hai. D một: nếu một cột là tổng hai cột thì tách ra thành tổng hai định thức. D hai: một cột có hệ số alpha thì đưa alpha ra ngoài. D ba: đổi chỗ hai cột thì định thức đổi dấu. Chú ý D một và D hai chỉ tác động lên một cột tại một thời điểm, các cột còn lại giữ nguyên." },
          { html: R`<div class="box thm"><span class="lbl">Hệ quả 2 và 3</span><b>Hệ quả 2.</b> Hai cột bằng nhau hoặc tỉ lệ ⇒ $\det=0$.<br><b>Hệ quả 3.</b> Cộng vào một cột <b>bội của cột khác</b> ⇒ $\det$ <b>không đổi</b>.</div>`,
            say: "Lý thuyết thứ hai, các hệ quả. Hệ quả hai: nếu có hai cột bằng nhau hoặc tỉ lệ thì định thức bằng không. Hệ quả ba: cộng vào một cột một bội của cột khác thì định thức không đổi. Hai hệ quả này chính là công cụ chính của ý b và ý c." }
        ]},
        { title: "Tích ma trận và định thức của tích", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II — cột của tích</span>Cột $j$ của $AT$ là $t_{1j}a_1+t_{2j}a_2+t_{3j}a_3+t_{4j}a_4$. Vậy $B=AT$ khi cột $j$ của $T$ là <b>hệ số</b> của cột $j$ của $B$ theo $a_1,\dots,a_4$.</div>`,
            say: "Lý thuyết thứ ba, chương hai, nhân ma trận theo cột. Cột thứ j của A nhân T là tổng của t một j nhân a một, đến t bốn j nhân a bốn. Do đó muốn có B bằng A nhân T, ta lấy hệ số của cột thứ j của B theo các cột a một đến a bốn rồi xếp thành cột thứ j của T." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V, Mệnh đề 2.3 và ví dụ 1.5b</span>$\det(AT)=\det A\cdot\det T$. $T$ tam giác ⇒ $\det T$ = tích đường chéo. Với $T$ từ $I$ bằng cách nhân một cột với $\alpha$ hoặc đổi chỗ hai cột: $\det T=\alpha$, hoặc $\det T=-1$.</div>`,
            say: "Lý thuyết thứ tư, chương năm. Định thức của tích bằng tích các định thức. Ma trận tam giác có định thức bằng tích các phần tử trên đường chéo. Và nếu T nhận được từ ma trận đơn vị bằng cách nhân một cột với alpha thì định thức của T là alpha; nếu đổi chỗ hai cột thì định thức của T là trừ một, vì định thức của ma trận đơn vị bằng một." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1 (quy tắc cột)", title: "Đổi chỗ cột 3, 4 rồi đưa 2 ra ngoài", scenes: [
        { title: "Ý a) bằng (D3) và (D2)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>$B=(2a_1\ a_2\ a_4\ a_3)$. Đưa $B$ về dạng $(a_1\ a_2\ a_3\ a_4)$ bằng các phép biến đổi cột, ghi lại hệ số mỗi lần.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này. Gợi ý: B có hai khác biệt so với A. Một là cột một bị nhân với hai. Hai là cột ba và cột bốn bị đổi chỗ. Hãy xử lý từng khác biệt, và nhớ ghi lại xem mỗi phép làm định thức nhân với bao nhiêu.", wait: 90 },
          { html: R`$$\det B=\det(2a_1,\ a_2,\ a_4,\ a_3)$$<div class="callout">Khác $A$ ở hai chỗ: cột 1 nhân 2; cột 3 và cột 4 bị đổi chỗ.</div>`,
            say: "Bước một, viết ra định thức của B với bốn cột là hai a một, a hai, a bốn, a ba, và quan sát. So với A có hai khác biệt: cột một nhân với hai, cột ba và cột bốn bị đổi chỗ cho nhau. Ta xử lý khác biệt đổi chỗ trước." },
          { html: R`$$\det(2a_1,\ a_2,\ a_4,\ a_3)=-\det(2a_1,\ a_2,\ a_3,\ a_4)$$<div class="callout">(D3): đổi chỗ cột 3 và cột 4 ⇒ đổi dấu.</div>`,
            say: "Bước hai, đổi chỗ cột ba và cột bốn cho nhau. Theo D ba, đổi chỗ hai cột thì định thức đổi dấu, nên ta viết thêm dấu trừ phía trước. Bây giờ cột ba là a ba và cột bốn là a bốn, đúng thứ tự của A." },
          { html: R`$$-\det(2a_1,\ a_2,\ a_3,\ a_4)=-2\det(a_1,\ a_2,\ a_3,\ a_4)$$<div class="callout">(D2): cột 1 có hệ số 2 ⇒ đưa 2 ra ngoài.</div>`,
            say: "Bước ba, cột một còn hệ số hai. Theo D hai, đưa hai ra ngoài định thức. Ta được trừ hai nhân định thức của a một, a hai, a ba, a bốn. Đây chính là định thức của A." },
          { html: R`$$\det B=-2\cdot\det A=-2\cdot3=-6$$`,
            say: "Bước bốn, thay số. Định thức của A bằng ba. Trừ hai nhân ba bằng trừ sáu. Vậy ý a có đáp số trừ sáu. Chỉ cần hai quy tắc, đổi chỗ và đưa hệ số, và mất khoảng một phút." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2 (B = AT)", title: "Ma trận T của ý a) và det T = −2", scenes: [
        { title: "Ý a) bằng B = AT", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a)</span>Viết $T$ với $B=AT$ (cột $j$ của $T$ là hệ số của cột $j$ của $B$). Tính $\det T$.</div>`,
            say: "Ý a, cách hai. Em hãy dừng video và thử: đọc hệ số từng cột của B để viết ma trận T, rồi tính định thức của T. Gợi ý: T nhận được từ ma trận đơn vị bằng cách nào đó rất đơn giản.", wait: 60 },
          { html: R`<div class="step"><b class="n">T1</b><span>Cột 1: $2a_1$ ⇒ $(2,0,0,0)^t$. Cột 2: $a_2$ ⇒ $(0,1,0,0)^t$.</span></div><div class="step"><b class="n">T2</b><span>Cột 3: $a_4$ ⇒ $(0,0,0,1)^t$. Cột 4: $a_3$ ⇒ $(0,0,1,0)^t$.</span></div>`,
            say: "Bước một, đọc hệ số. Cột một của B là hai a một, hệ số là hai, không, không, không. Cột hai của B là a hai, hệ số là không, một, không, không. Cột ba của B là a bốn, nên hệ số một đứng ở vị trí thứ tư: không, không, không, một. Cột bốn của B là a ba, nên hệ số một đứng ở vị trí thứ ba: không, không, một, không." },
          { html: R`$$T=\begin{pmatrix}2&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}$$`,
            say: "Bước hai, xếp bốn cột lại ta có ma trận T. Dòng một là hai, không, không, không. Dòng hai là không, một, không, không. Dòng ba là không, không, không, một. Dòng bốn là không, không, một, không. Em thấy T không phải tam giác, vì có số một nằm ở dòng ba cột bốn và số một ở dòng bốn cột ba." },
          { html: R`<div class="callout">$T$ có từ $I_4$ bằng 2 phép: nhân cột 1 với 2 ⇒ nhân $\det$ với 2; đổi chỗ cột 3, 4 ⇒ nhân $\det$ với $-1$.</div>$$\det T=2\cdot(-1)\cdot\det I_4=-2$$`,
            say: "Bước ba, tính định thức của T. T nhận được từ ma trận đơn vị cấp bốn bằng hai phép biến đổi cột. Nhân cột một với hai, định thức nhân với hai. Đổi chỗ cột ba và cột bốn, định thức nhân với trừ một. Định thức của ma trận đơn vị là một. Vậy định thức của T bằng hai nhân trừ một nhân một, bằng trừ hai." },
          { html: R`$$\det B=\det A\cdot\det T=3\cdot(-2)=-6$$`,
            say: "Bước bốn, định thức của B bằng định thức của A nhân định thức của T, bằng ba nhân trừ hai, bằng trừ sáu. Trùng với cách một. Với ý a, cách một và cách hai nhanh như nhau, vì ma trận T chỉ là hoán vị cộng một hệ số." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1 (quy tắc cột)", title: "Cộng bội cột khác: định thức không đổi", scenes: [
        { title: "Ý b) bằng Hệ quả 3 hoặc (D1)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>$B=(a_1+2a_2\ a_2\ a_3\ a_4)$. $B$ nhận từ $A$ bằng phép biến đổi nào? Có đổi định thức không?</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này. Hỏi: B nhận được từ A bằng phép biến đổi cột nào? Phép đó có làm thay đổi định thức không? Nếu em nhớ hệ quả ba thì ý này giải xong trong mười giây. Sau đó em thử thêm bằng cách tách tổng.", wait: 60 },
          { html: R`$$A=(a_1,\ a_2,\ a_3,\ a_4)\ \xrightarrow{\,C_1\to C_1+2C_2\,}\ (a_1+2a_2,\ a_2,\ a_3,\ a_4)=B$$`,
            say: "Bước một, quan sát. Từ A, ta thay cột một bằng cột một cộng hai lần cột hai. Cột một mới là a một cộng hai a hai. Ba cột còn lại a hai, a ba, a bốn giữ nguyên. Kết quả chính là ma trận B." },
          { html: R`<div class="callout">Hệ quả 3: cộng vào một cột <b>bội của cột khác</b> ⇒ $\det$ không đổi.</div>$$\det B=\det A=3$$`,
            say: "Bước hai. Phép biến đổi này là cộng vào cột một một bội của cột khác, đó là cột hai. Theo hệ quả ba, định thức không đổi. Vậy định thức của B bằng định thức của A, bằng ba." },
          { html: R`$$\det B=\det(a_1,a_2,a_3,a_4)+2\det(a_2,\ a_2,\ a_3,\ a_4)$$<div class="callout">(D1) rồi (D2) cho cột 1: $a_1+2a_2$.</div>`,
            say: "Bước ba, thử lại bằng cách tách tổng. Cột một của B là a một cộng hai a hai. Theo D một, tách thành hai định thức. Số hạng thứ hai có hệ số hai ở cột một, theo D hai đưa hai ra ngoài. Ta được định thức của A, cộng hai nhân định thức mà cột một và cột hai cùng là a hai." },
          { html: R`<div class="callout">Định thức thứ hai có <b>cột 1 = cột 2 = $a_2$</b> ⇒ $0$ (Hệ quả 2).</div>$$\det B=3+2\cdot0=3$$`,
            say: "Bước bốn. Định thức thứ hai có cột một và cột hai cùng bằng a hai, hai cột bằng nhau nên định thức bằng không theo hệ quả hai. Vậy định thức của B bằng ba cộng hai nhân không, bằng ba. Hai lập luận đều ra ba. Em để ý: nhân hệ số hai rồi cộng vào cột khác không làm tăng định thức lên gấp đôi." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2 (B = AT)", title: "Ma trận T của ý b) và det T = 1", scenes: [
        { title: "Ý b) bằng B = AT", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Viết $T$ cho ý b) và tính $\det T$. $T$ có dạng gì?</div>`,
            say: "Ý b, cách hai. Em hãy dừng video và thử: viết ma trận T cho ý b rồi tính định thức của T. Chú ý T khác ma trận đơn vị ở chỗ nào.", wait: 60 },
          { html: R`<div class="step"><b class="n">T1</b><span>Cột 1: $a_1+2a_2$ ⇒ $(1,2,0,0)^t$.</span></div><div class="step"><b class="n">T2</b><span>Cột 2, 3, 4: $a_2,a_3,a_4$ ⇒ $e_2,e_3,e_4$.</span></div>`,
            say: "Bước một, đọc hệ số. Cột một của B là a một cộng hai a hai, hệ số của a một là một, của a hai là hai, của a ba và a bốn là không. Cột một của T là một, hai, không, không. Cột hai, ba, bốn của B lần lượt là a hai, a ba, a bốn, nên các cột này của T là e hai, e ba, e bốn." },
          { html: R`$$T=\begin{pmatrix}1&0&0&0\\2&1&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$`,
            say: "Bước hai, ma trận T là ma trận đơn vị, chỉ khác ở phần tử dòng hai cột một bằng hai thay vì không. Dòng một là một, không, không, không. Dòng hai là hai, một, không, không. Dòng ba là không, không, một, không. Dòng bốn là không, không, không, một." },
          { html: R`<div class="callout">$T$ tam giác dưới, đường chéo toàn 1.</div>$$\det T=1\cdot1\cdot1\cdot1=1$$$$\det B=\det A\cdot\det T=3\cdot1=3$$`,
            say: "Bước ba. T là ma trận tam giác dưới, với đường chéo toàn số một. Định thức của T bằng một nhân một nhân một nhân một, bằng một. Vậy định thức của B bằng ba nhân một, bằng ba. Kết quả ba, giống cách một. Em thấy T mới có một phần tử khác ma trận đơn vị, đó là dấu hiệu của phép cộng bội cột." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1 (quy tắc cột)", title: "C₂ → C₂ + C₃, C₁ → C₁ + ½C₂ rồi đưa 2 ra ngoài", scenes: [
        { title: "Ý c) bằng biến đổi cột", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>$B=(2a_1-a_2,\ 2a_2-a_3,\ a_3,\ a_4)$. Hai lần cộng bội cột để $B$ thành $(2a_1,2a_2,a_3,a_4)$, rồi đưa hệ số ra ngoài.</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này. Gợi ý: cột hai dính trừ a ba, mà cột ba là a ba, hãy cộng cột ba vào cột hai. Sau đó cột một dính trừ a hai, hãy cộng một bội thích hợp của cột hai vào cột một. Cuối cùng đưa các hệ số ra ngoài.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_2\to C_2+C_3$: cột 2 thành $2a_2-a_3+a_3=2a_2$.</span></div>$$\det B=\det(2a_1-a_2,\ 2a_2,\ a_3,\ a_4)$$`,
            say: "Bước một, cột hai thay bằng cột hai cộng cột ba. Cột hai mới là hai a hai trừ a ba cộng a ba, bằng hai a hai. Cộng bội của cột khác, theo hệ quả ba định thức không đổi. Ma trận bây giờ có các cột hai a một trừ a hai, hai a hai, a ba, a bốn." },
          { html: R`<div class="step"><b class="n">B2</b><span>$C_1\to C_1+\tfrac12C_2$: cột 1 thành $2a_1-a_2+a_2=2a_1$.</span></div>$$\det B=\det(2a_1,\ 2a_2,\ a_3,\ a_4)$$`,
            say: "Bước hai, cột một thay bằng cột một cộng một phần hai cột hai. Một phần hai nhân hai a hai bằng a hai. Cột một mới là hai a một trừ a hai cộng a hai, bằng hai a một. Lại cộng bội của cột khác nên định thức không đổi. Bây giờ các cột là hai a một, hai a hai, a ba, a bốn." },
          { html: R`$$\det(2a_1,\ 2a_2,\ a_3,\ a_4)=2\cdot2\cdot\det(a_1,a_2,a_3,a_4)$$<div class="callout">(D2) cho cột 1 và cột 2: hai hệ số 2, <b>không phải $2^4$</b>.</div>`,
            say: "Bước ba, đưa hệ số ra ngoài. Cột một có hệ số hai, cột hai có hệ số hai, theo D hai ta đưa ra hai thừa số hai. Chỉ hai cột bị nhân nên ta có hai nhân hai, không phải hai mũ bốn. Phần còn lại là định thức của a một, a hai, a ba, a bốn, chính là định thức của A." },
          { html: R`$$\det B=4\cdot\det A=4\cdot3=12$$`,
            say: "Bước bốn, bốn nhân ba bằng mười hai. Vậy ý c có đáp số mười hai. Cách một ở ý c mất khoảng hai phút, vì phải thực hiện hai phép biến đổi rồi mới đưa hệ số ra." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 2 ================= */
      { sec: "Ý c) — Cách 2 (B = AT)", title: "Ma trận T tam giác dưới, det T = 4", scenes: [
        { title: "Ý c) bằng B = AT", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Viết $T$ cho ý c) (bốn cột là hệ số của $2a_1-a_2$, $2a_2-a_3$, $a_3$, $a_4$) và tính $\det T$.</div>`,
            say: "Ý c, cách hai. Em hãy dừng video và thử: đọc hệ số của bốn cột của B để viết T, nhìn T có tam giác không rồi tính định thức của T. Đây là ý mà cách hai nhanh hơn cách một rõ nhất.", wait: 60 },
          { html: R`<div class="step"><b class="n">T1</b><span>Cột 1: $2a_1-a_2$ ⇒ $(2,-1,0,0)^t$.</span></div><div class="step"><b class="n">T2</b><span>Cột 2: $2a_2-a_3$ ⇒ $(0,2,-1,0)^t$.</span></div><div class="step"><b class="n">T3</b><span>Cột 3, 4: $a_3,a_4$ ⇒ $e_3,e_4$.</span></div>`,
            say: "Bước một, đọc hệ số. Cột một của B là hai a một trừ a hai, nên cột một của T là hai, trừ một, không, không. Cột hai của B là hai a hai trừ a ba, nên cột hai của T là không, hai, trừ một, không. Cột ba của B là a ba, cột bốn là a bốn, nên cột ba và cột bốn của T là e ba và e bốn." },
          { html: R`$$T=\begin{pmatrix}2&0&0&0\\-1&2&0&0\\0&-1&1&0\\0&0&0&1\end{pmatrix}$$`,
            say: "Bước hai, xếp bốn cột thành ma trận T. Dòng một là hai, không, không, không. Dòng hai là trừ một, hai, không, không. Dòng ba là không, trừ một, một, không. Dòng bốn là không, không, không, một. Mọi phần tử phía trên đường chéo đều bằng không." },
          { html: R`<div class="callout">$T$ tam giác dưới ⇒ $\det T$ = tích đường chéo.</div>$$\det T=2\cdot2\cdot1\cdot1=4,\qquad \det B=3\cdot4=12$$`,
            say: "Bước ba. T là ma trận tam giác dưới nên định thức bằng tích đường chéo: hai nhân hai nhân một nhân một bằng bốn. Định thức của B bằng định thức của A nhân định thức của T, bằng ba nhân bốn, bằng mười hai. Cách hai làm ý c chỉ mất khoảng một phút, không phải tính từng phép biến đổi." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Ý c) — Cách 3 (tách đa tuyến tính)", title: "Tách cột 2 rồi cột 1 (dài nhất)", scenes: [
        { title: "Ý c) bằng tách toàn bộ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c)</span>Tách cột 2 ($2a_2-a_3$) thành hai định thức, rồi tách cột 1 ($2a_1-a_2$). Bỏ định thức có hai cột trùng hoặc tỉ lệ.</div>`,
            say: "Cách ba cho ý c, tách đa tuyến tính. Em hãy dừng video và thử làm theo cách này. Tách cột hai, bỏ định thức có hai cột trùng nhau. Rồi tách cột một, bỏ định thức có hai cột tỉ lệ. Cách này đúng nhưng dài nhất và dễ sót dấu, nên em chỉ dùng để kiểm tra.", wait: 60 },
          { html: R`$$\det B=\det(2a_1-a_2,\ 2a_2,\ a_3,\ a_4)-\det(2a_1-a_2,\ a_3,\ a_3,\ a_4)$$<div class="callout">Định thức sau có cột 2 = cột 3 ⇒ $0$.</div>`,
            say: "Bước một, tách cột hai theo D một và D hai. Ta được định thức với cột hai là hai a hai, trừ định thức với cột hai là a ba. Định thức thứ hai có cột hai và cột ba cùng là a ba, nên bằng không theo hệ quả hai." },
          { html: R`$$\det B=\det(2a_1,\ 2a_2,\ a_3,\ a_4)-\det(a_2,\ 2a_2,\ a_3,\ a_4)=4\cdot3-0=12$$<div class="callout">Định thức sau có cột 1 và cột 2 tỉ lệ ⇒ $0$.</div>`,
            say: "Bước hai, tách cột một: hai a một trừ a hai. Định thức với cột một là hai a một cho hai nhân hai nhân ba bằng mười hai. Định thức với cột một là a hai có cột một và cột hai tỉ lệ, bằng không. Vậy định thức của B bằng mười hai trừ không, bằng mười hai. Cách ba cho cùng kết quả nhưng mất khoảng năm phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian cả 3 ý</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Quy tắc cột</td><td>Ch. V §2.2</td><td>≈ 4 phút</td><td>ít cột đổi, ý đơn giản</td></tr><tr><td>2. $B=AT$</td><td>Ch. II, Ch. V</td><td>≈ 2 phút</td><td>$T$ tam giác / hoán vị</td></tr><tr><td>3. Tách đa tuyến tính</td><td>Ch. V §2.2</td><td>≈ 5 phút</td><td>kiểm tra ý c</td></tr></table>`,
            say: "Bảng so sánh cho cả ba ý. Cách một dùng quy tắc cột của chương năm, khoảng bốn phút cho cả ba ý. Cách hai viết B bằng A nhân T, khoảng hai phút cho cả ba ý, cần nhân ma trận ở chương hai. Cách ba tách đa tuyến tính, khoảng năm phút, dài nhất, dùng để kiểm tra." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2 cho cả ba ý.</b> Viết $T$ rồi đọc $\det T$: a) $T$ = nhân 2 + đổi chỗ ⇒ $-2$; b) $T$ tam giác, đường chéo 1 ⇒ $1$; c) $T$ tam giác, đường chéo $2,2,1,1$ ⇒ $4$. Trên giấy thi: “$B=AT$, $\det B=\det A\det T$”.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách hai cho cả ba ý. Em viết ma trận T rồi đọc định thức của T. Ý a, T là nhân hai và đổi chỗ, định thức bằng trừ hai. Ý b, T tam giác với đường chéo toàn một, định thức bằng một. Ý c, T tam giác với đường chéo hai, hai, một, một, định thức bằng bốn. Trên giấy thi em viết một dòng: B bằng A nhân T, định thức của B bằng định thức của A nhân định thức của T." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Viết $T$ (cột $j$ = hệ số của cột $j$ của $B$). ② $T$ tam giác/hoán vị ⇒ Cách 2. ③ Chỉ một phép đơn giản (đổi chỗ, nhân, cộng bội) ⇒ Cách 1 nói thẳng kết quả. ④ Tách chỉ để kiểm.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: viết ngay ma trận hệ số T. Hai: nếu T là tam giác hoặc hoán vị thì dùng cách hai. Ba: nếu B chỉ khác A bởi một phép đơn giản, như chỉ đổi chỗ hai cột hay chỉ cộng bội một cột, thì dùng cách một và nói thẳng kết quả. Bốn: cách tách đa tuyến tính chỉ để kiểm tra khi còn thời gian." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Đọc đề, đếm: <b>bao nhiêu cột bị nhân</b> (ra hệ số), <b>bao nhiêu lần đổi chỗ</b> (ra dấu $(-1)^k$), còn <b>cộng bội cột khác</b> thì bỏ qua. a) nhân 1 cột 2, đổi chỗ 1 lần ⇒ $-2$. b) chỉ cộng bội ⇒ $1$. c) hai cột nhân 2 ⇒ $4$.</div>`,
            say: "Mẹo nhìn nhanh. Đọc đề và đếm ba thứ. Thứ nhất, có bao nhiêu cột bị nhân với hệ số, mỗi cột nhân một lần, ta nhân các hệ số lại. Thứ hai, có bao nhiêu lần đổi chỗ hai cột, mỗi lần đổi dấu một lần. Thứ ba, cộng bội của cột khác thì bỏ qua vì không đổi gì. Ý a: một cột nhân hai, một lần đổi chỗ, ra trừ hai. Ý b: chỉ cộng bội, ra một. Ý c: hai cột nhân hai, ra bốn." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Thử $A=\operatorname{diag}(3,1,1,1)$ ($\det A=3$): a) $B=(6e_1,e_2,e_4,e_3)$ ⇒ $-6$ ✔. b) $B=(3e_1+2e_2,\ e_2,\ e_3,\ e_4)$ tam giác, $\det=3\cdot1\cdot1\cdot1=3$ ✔. c) đã thử ở video Dạng 3: $12$ ✔.</div>`,
            say: "Mẹo thử lại hai mươi giây. Lấy một ma trận A đơn giản có định thức ba, chẳng hạn ma trận chéo ba, một, một, một. Khi đó a một là ba e một, còn a hai, a ba, a bốn là e hai, e ba, e bốn. Ý a: B có các cột sáu e một, e hai, e bốn, e ba, đổi chỗ hai cột nên định thức là trừ sáu. Ý b: B có cột một là ba e một cộng hai e hai, tam giác với đường chéo ba, một, một, một, định thức ba. Cả hai đều khớp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy ý b) — cộng bội KHÔNG nhân đôi</span>$a_1+2a_2$ chỉ <b>cộng</b> bội của cột <b>khác</b> ⇒ $\det B=\det A=3$. Nhiều bạn viết nhầm $6$ vì thấy số “2”.</div>`,
            say: "Bẫy thứ nhất ở ý b. Cột một là a một cộng hai a hai. Số hai ở đây là hệ số của cột khác, a hai, không phải hệ số của chính cột a một. Nên phép biến đổi là cộng bội của cột khác, định thức không đổi, đáp số ba. Bạn nào thấy số hai rồi nhân đôi định thức lên sáu là sai. Dấu hiệu: hệ số của chính cột đó, ở đây là một, mới làm định thức thay đổi." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy ý c) — nhân 2 mấy lần</span>Có <b>hai</b> cột bị nhân 2 (cột 1 và cột 2) ⇒ hệ số $2\cdot2=4$. Không phải $2^4=16$ (chỉ đúng khi cả 4 cột bị nhân 2) và không phải $2$.</div>`,
            say: "Bẫy thứ hai ở ý c. Hai cột bị nhân với hai, nên hệ số là hai nhân hai bằng bốn. Có bạn viết hai mũ bốn bằng mười sáu vì nhớ công thức nhân cả ma trận. Có bạn chỉ viết hai vì thấy một số hai. Trên ma trận T, hệ số này chính là tích đường chéo: hai, hai, một, một. Em nhìn đường chéo là không nhầm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy ý a) — dấu của đổi chỗ</span>Đổi chỗ cột 3, 4 ⇒ nhân $-1$; kết quả $-6$, không phải $6$. Nhìn $B=(2a_1\ a_2\ a_4\ a_3)$: <b>có 1 lần đổi chỗ</b> thì dấu là $-$.</div>`,
            say: "Bẫy thứ ba ở ý a. Cột ba và cột bốn đã bị đổi chỗ, và mỗi lần đổi chỗ hai cột thì định thức đổi dấu. Có đúng một lần đổi chỗ nên dấu là trừ, đáp số trừ sáu chứ không phải sáu. Nếu một đề có hai lần đổi chỗ thì dấu trừ triệt tiêu nhau, lại ra dương. Em đếm số lần đổi chỗ thật cẩn thận." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $\det B=-6$ ($\det T=-2$) &nbsp; b) $\det B=3$ ($\det T=1$) &nbsp; c) $\det B=12$ ($\det T=4$)</div><div class="callout">$B=AT$ ⇒ $\det B=\det A\cdot\det T=3\cdot\det T$.</div>`,
            say: "Tóm tắt bài hai. Ý a, định thức của B bằng trừ sáu, ứng với định thức của T bằng trừ hai. Ý b, định thức của B bằng ba, ứng với định thức của T bằng một. Ý c, định thức của B bằng mười hai, ứng với định thức của T bằng bốn. Cả ba ý cùng một công thức: định thức của B bằng ba nhân định thức của T." },
          { html: R`<div class="callout">🎯 Đề thi: viết $T$; đếm hệ số nhân, số lần đổi chỗ; cộng bội cột khác không đổi gì. Thử lại bằng $A=\operatorname{diag}(3,1,1,1)$.</div>`,
            say: "Chiến lược thi. Gặp bài dạng này, em viết ma trận T, đếm hệ số nhân và số lần đổi chỗ, bỏ qua cộng bội của cột khác. Ghi một dòng: B bằng A nhân T, định thức của B bằng định thức của A nhân định thức của T. Thử lại bằng ma trận chéo ba, một, một, một trong hai mươi giây. Video tiếp theo là bài ba, tính định thức của ba A và các biểu thức tích." }
        ]}
      ]}
    ]
  };
})();
