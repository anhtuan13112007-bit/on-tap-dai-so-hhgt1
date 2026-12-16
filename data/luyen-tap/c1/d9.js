/* Video giải bài — Chương 1, d9: Dạng 9 — Giao các mặt phẳng; cặp mặt phẳng song song chứa hai đường (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d9"] = {
    id: "g-d9", title: "Dạng 9 — Giao các mặt phẳng, giao tuyến, cặp mặt phẳng song song", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 9 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm giao của ba mặt phẳng<br>$P_1: x-2y+z+3=0$<br>$P_2: 2x+y-z-2=0$<br>$P_3: 4x-3y+z+4=0$</div>`,
            say: "Chào em. Đây là video về dạng chín trong chương một: giao của các mặt phẳng. Ví dụ mẫu của dạng là bài tìm giao của ba mặt phẳng. P một: x trừ hai y cộng z cộng ba bằng không. P hai: hai x cộng y trừ z trừ hai bằng không. P ba: bốn x trừ ba y cộng z cộng bốn bằng không." },
          { html: R`<div class="chips"><span class="chip c1">3 mặt phẳng</span><span class="chip c2">= hệ 3 phương trình, 3 ẩn</span><span class="chip c3">giao: điểm, đường hay rỗng?</span></div><div class="callout">Đề chỉ hỏi “giao là gì” — đáp số có thể là <b>một điểm</b>, <b>một đường thẳng</b> hoặc <b>rỗng</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: có ba mặt phẳng. Hai: giao của ba mặt phẳng chính là tập nghiệm của hệ ba phương trình ba ẩn. Ba: đề không nói trước giao là gì, nên đáp số có thể là một điểm, một đường thẳng, hoặc tập rỗng. Công việc của mình là xác định đúng loại, rồi viết ra giao đó." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 9 gồm những loại bài nào?", scenes: [
        { title: "Ba loại bài của dạng 9", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Loại A: giao 3 mặt phẳng</span><span class="chip c2">Loại B: giao tuyến 2 mặt</span><span class="chip c3">Loại C: cặp mặt song song chứa 2 đường</span></div>`,
            say: "Dạng chín có ba loại bài. Loại A: giao của ba mặt phẳng, đây là ví dụ mẫu. Loại B: giao tuyến của hai mặt phẳng, tức là chứng minh hai mặt cắt nhau rồi tìm một điểm và một vector chỉ phương của giao tuyến, như bài tám. Loại C: dựng hai mặt phẳng song song, mỗi mặt chứa một trong hai đường chéo nhau, như bài chín. Video này dạy cả ba loại." },
          { html: R`<div class="step"><b class="n">1</b><span>Giải hệ phương trình (khử dần ẩn): 1 điểm, 1 đường hoặc rỗng.</span></div><div class="step"><b class="n">2</b><span>Giao tuyến hai mặt: chỉ phương $\vec n_1\times\vec n_2$ + một nghiệm riêng.</span></div><div class="step"><b class="n">3</b><span>Hai đường chéo nhau: $\vec n=\vec v\times\vec v'$, rồi mỗi mặt qua một điểm.</span></div>`,
            say: "Đây là ba bước chung của dạng, ghi trong mục dạng bài. Bước một: giải hệ phương trình bằng khử dần ẩn, kết quả là một điểm, một đường hoặc rỗng. Bước hai: giao tuyến của hai mặt có chỉ phương là tích hữu hướng hai vector pháp, cộng một nghiệm riêng. Bước ba: với hai đường chéo nhau, vector pháp chung là tích hữu hướng hai vector chỉ phương, mỗi mặt đi qua một điểm." },
          { html: R`<div class="box warn"><span class="lbl">Tránh trùng lặp</span>Ví dụ mẫu này trùng <b>Bài 7</b>. Video Bài 7 giải thật kỹ bằng 4 cách. Ở đây thầy dạy <b>cả dạng</b> bằng ví dụ ngắn tự đặt, rồi mới giải Bài 7 gọn hơn.</div>`,
            say: "Một lưu ý. Ví dụ mẫu này chính là bài bảy trong giáo trình, và có một video riêng giải bài bảy rất kỹ bằng bốn cách. Vì thế video này làm khác: thầy dạy cả dạng bằng các ví dụ ngắn tự đặt, để em thấy đủ ba khả năng của giao ba mặt, rồi mới giải ví dụ mẫu một cách gọn hơn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ của dạng 9", scenes: [
        { title: "Hệ phương trình, định thức, tích hữu hướng, tổ hợp tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6 — Kronecker–Capelli</span>Hệ 3 ẩn có nghiệm $\iff r(A)=r(\bar A)$. Khi có nghiệm: số ẩn tự do $=3-r$.<br>$r=3$: <b>1 điểm</b> · $r=2$: <b>1 đường</b> · $r=1$: <b>1 mặt</b> · $r(A)\lt r(\bar A)$: <b>rỗng</b>.</div>`,
            say: "Lý thuyết thứ nhất, chương hai, mục ba chấm sáu, định lý Kronecker Capelli. Hệ có nghiệm khi và chỉ khi hạng ma trận hệ số bằng hạng ma trận mở rộng. Khi có nghiệm, số ẩn tự do bằng ba trừ hạng. Hạng ba cho một điểm. Hạng hai cho một đường thẳng. Hạng một cho cả một mặt phẳng. Còn hạng hệ số nhỏ hơn hạng mở rộng thì vô nghiệm, giao rỗng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2, §4.2 — định thức và Cramer</span>$\det(\vec n_1,\vec n_2,\vec n_3)\neq0\iff$ hệ có <b>nghiệm duy nhất</b> (Cramer) $\iff$ ba mặt cắt nhau tại 1 điểm.<br>$\det=0$: <b>chưa kết luận</b> — đường, mặt hay rỗng.</div>`,
            say: "Lý thuyết thứ hai, chương năm, mục ba chấm hai và bốn chấm hai. Nếu định thức của ba vector pháp khác không thì hệ có nghiệm duy nhất, theo quy tắc Cramer, nghĩa là ba mặt cắt nhau tại đúng một điểm. Nếu định thức bằng không thì chưa kết luận được gì: có thể là đường thẳng, có thể là mặt phẳng, cũng có thể rỗng. Phải khử tiếp." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6, §3.7 — tích hữu hướng, tích hỗn hợp</span>$\vec n_1\times\vec n_2\perp\vec n_1,\vec n_2$, và $\neq\vec O\iff\vec n_1\nparallel\vec n_2$.<br>$(\vec a,\vec b,\vec c)=\langle\vec a\times\vec b,\vec c\rangle=\det$ của ba vector.</div>`,
            say: "Lý thuyết thứ ba, chương một, mục ba chấm sáu và ba chấm bảy. Tích hữu hướng của hai vector vuông góc với cả hai, và khác không khi hai vector không cùng phương. Tích hỗn hợp của ba vector bằng tích vô hướng của tích hữu hướng hai vector đầu với vector thứ ba, và cũng bằng định thức của ba vector. Hai công thức này nối hình học với định thức." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.2 — tổ hợp tuyến tính</span>Nếu $(A_3,B_3,C_3,D_3)=a(A_1,B_1,C_1,D_1)+b(A_2,B_2,C_2,D_2)$ thì $P_3$ <b>thừa</b>: $P_1\cap P_2\subset P_3$.</div>`,
            say: "Lý thuyết thứ tư, chương ba, mục hai chấm hai, tổ hợp tuyến tính. Nếu bốn hệ số của phương trình thứ ba bằng a nhân bốn hệ số của phương trình thứ nhất cộng b nhân bốn hệ số của phương trình thứ hai, thì phương trình thứ ba là hệ quả, nó thừa. Mọi điểm thuộc P một và P hai đều thuộc P ba, nên giao ba mặt chính là giao hai mặt đầu." }
        ]}
      ]},

      /* ================= TÌNH HUỐNG 1 ================= */
      { sec: "Tình huống 1 — giao là một điểm", title: "Định thức khác 0 (≈ 3 phút)", scenes: [
        { title: "Ví dụ ngắn: ba mặt cắt nhau tại một điểm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$P_1: x+y+z=6$, $P_2: x-y+2z=5$, $P_3: 2x+y-z=1$. Tính định thức ba vector pháp, rồi tìm giao.</div>`,
            say: "Tình huống thứ nhất: ba mặt cắt nhau tại một điểm. Thầy tự đặt ví dụ. P một: x cộng y cộng z bằng sáu. P hai: x trừ y cộng hai z bằng năm. P ba: hai x cộng y trừ z bằng một. Em hãy dừng video và thử làm trước: tính định thức ba vector pháp, rồi tìm giao. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$\begin{vmatrix}1&1&1\\1&-1&2\\2&1&-1\end{vmatrix}$$<div class="step"><b class="n">1</b><span>Khai triển dòng 1: $1\cdot(1-2)-1\cdot(-1-4)+1\cdot(1+2)$</span></div><div class="step"><b class="n">2</b><span>$=-1+5+3=7\neq0$</span></div>`,
            say: "Khai triển định thức theo dòng một. Số hạng thứ nhất: một nhân, trừ một nhân trừ một trừ hai nhân một, tức một nhân một trừ hai, bằng trừ một. Số hạng thứ hai: trừ một nhân, một nhân trừ một trừ hai nhân hai, tức trừ một nhân trừ năm, bằng năm. Số hạng thứ ba: một nhân một cộng hai, bằng ba. Tổng: trừ một cộng năm cộng ba bằng bảy, khác không." },
          { html: R`<div class="step"><b class="n">1</b><span>$P_1-P_2$: $\ 2y-z=1$</span></div><div class="step"><b class="n">2</b><span>$P_3-2P_1$: $\ -y-3z=-11$, tức $y+3z=11$</span></div><div class="step"><b class="n">3</b><span>Từ bước 1: $z=2y-1$; thế vào: $7y-3=11$ ⇒ $y=2$, $z=3$, $x=1$</span></div>`,
            say: "Định thức khác không nên chắc chắn có đúng một điểm. Tìm nó bằng khử. P một trừ P hai: hai y trừ z bằng một. P ba trừ hai lần P một: trừ y trừ ba z bằng một trừ mười hai, tức y cộng ba z bằng mười một. Từ phương trình đầu z bằng hai y trừ một; thế vào: y cộng sáu y trừ ba bằng mười một, bảy y bằng mười bốn, y bằng hai. Suy ra z bằng ba, x bằng sáu trừ hai trừ ba, bằng một." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Giao là điểm $(1,2,3)$. Thử: $1+2+3=6$ ✔, $\ 1-2+6=5$ ✔, $\ 2+2-3=1$ ✔.</div><div class="callout">$\det\neq0\Rightarrow$ <b>một điểm</b> — không cần xét gì thêm.</div>`,
            say: "Kết luận: giao là điểm một, hai, ba. Thử lại cả ba phương trình. Một cộng hai cộng ba bằng sáu. Một trừ hai cộng sáu bằng năm. Hai nhân một cộng hai trừ ba bằng một. Đúng cả ba. Ghi nhớ: định thức khác không thì giao là đúng một điểm, không cần xét thêm gì." }
        ]}
      ]},

      /* ================= TÌNH HUỐNG 2, 3 ================= */
      { sec: "Tình huống 2 và 3 — một đường hoặc rỗng", title: "Định thức bằng 0: chỉ đổi một hằng số (≈ 3 phút)", scenes: [
        { title: "Cùng pháp tuyến, khác hằng số", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$P_1: x+y+z=1$, $P_2: x-y+z=3$, và (a) $P_3: 2x+2z=4$; (b) $P_3: 2x+2z=5$. Tìm giao trong mỗi trường hợp.</div>`,
            say: "Tình huống hai và ba cùng một đề, chỉ đổi một con số. P một: x cộng y cộng z bằng một. P hai: x trừ y cộng z bằng ba. Câu a: P ba là hai x cộng hai z bằng bốn. Câu b: P ba là hai x cộng hai z bằng năm. Em hãy dừng video và thử tìm giao ở mỗi câu. Gợi ý: nhìn xem P ba liên hệ thế nào với P một và P hai.", wait: 45 },
          { html: R`<div class="callout">Vector pháp: $(1,1,1)+(1,-1,1)=(2,0,2)$ — dòng 3 $=$ dòng 1 $+$ dòng 2 ⇒ $\det=0$ ở <b>cả hai câu</b>.</div><div class="step"><b class="n">1</b><span>$P_1+P_2$: $\ 2x+2z=4$</span></div><div class="step"><b class="n">2</b><span>$P_1-P_2$: $\ 2y=-2$ ⇒ $y=-1$</span></div>`,
            say: "Nhận xét đầu tiên: vector pháp của P ba là hai, không, hai, đúng bằng một một một cộng một trừ một một. Dòng ba bằng dòng một cộng dòng hai nên định thức bằng không ở cả hai câu. Cộng P một với P hai: hai x cộng hai z bằng bốn. Trừ P một cho P hai: hai y bằng trừ hai, nên y bằng trừ một." },
          { html: R`<div class="box sum"><span class="lbl">(a) $2x+2z=4$ — trùng $P_1+P_2$</span>$P_3$ thừa, còn $x+z=2$, $y=-1$. Đặt $x=t$: giao là <b>đường thẳng</b> $x=t,\ y=-1,\ z=2-t$.</div>`,
            say: "Câu a: phương trình P ba trùng đúng với tổng P một và P hai, nên P ba thừa. Còn lại x cộng z bằng hai và y bằng trừ một. Đặt x bằng t thì z bằng hai trừ t. Giao là đường thẳng đi qua điểm không, trừ một, hai, chỉ phương một, không, trừ một. Hạng hệ số bằng hạng mở rộng bằng hai, ba trừ hai là một ẩn tự do." },
          { html: R`<div class="box warn"><span class="lbl">(b) $2x+2z=5$ — mâu thuẫn với $2x+2z=4$</span>Không điểm nào thỏa cả ba ⇒ giao <b>rỗng</b>. Ba mặt đôi một cắt nhau nhưng không có điểm chung (hình lăng trụ tam giác).</div>`,
            say: "Câu b: P ba nói hai x cộng hai z bằng năm, trong khi P một cộng P hai buộc hai x cộng hai z bằng bốn. Hai điều này mâu thuẫn, nên không có điểm nào thỏa cả ba, giao rỗng. Hạng hệ số là hai nhưng hạng mở rộng là ba. Hình ảnh: ba mặt đôi một cắt nhau nhưng không chung điểm nào, giống ba mặt bên của một lăng trụ tam giác." },
          { html: R`<table class="mini"><tr><td><b>Giao</b></td><td><b>$\det$</b></td><td><b>$r(A)$ / $r(\bar A)$</b></td><td><b>Ví dụ</b></td></tr><tr><td>1 điểm</td><td>$\neq0$</td><td>3 / 3</td><td>(1,2,3)</td></tr><tr><td>1 đường</td><td>$0$</td><td>2 / 2</td><td>câu a</td></tr><tr><td>Rỗng</td><td>$0$</td><td>2 / 3</td><td>câu b</td></tr></table>`,
            say: "Tóm tắt ba khả năng thành một bảng. Định thức khác không: hạng ba và ba, giao là một điểm. Định thức bằng không và hạng hệ số bằng hạng mở rộng bằng hai: giao là một đường thẳng. Định thức bằng không nhưng hạng hệ số hai còn hạng mở rộng ba: giao rỗng. Hai câu a và b có cùng định thức không, chỉ khác nhau ở hằng số, nên định thức không đủ để kết luận." }
        ]}
      ]},

      /* ================= GIAO TUYẾN ================= */
      { sec: "Giao tuyến hai mặt phẳng", title: "Chỉ phương bằng tích hữu hướng hai pháp tuyến, cộng một điểm (≈ 3 phút)", scenes: [
        { title: "Loại B: giao tuyến của hai mặt", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$P: x+y-z=2$ và $P': x-y+2z=1$. Chứng minh $P,P'$ cắt nhau, tìm một điểm và một chỉ phương của giao tuyến.</div>`,
            say: "Loại B: giao tuyến của hai mặt phẳng. Ví dụ: P là x cộng y trừ z bằng hai, P phẩy là x trừ y cộng hai z bằng một. Chứng minh hai mặt cắt nhau, rồi tìm một điểm và một vector chỉ phương của giao tuyến. Em hãy dừng video và thử làm trước. Gợi ý: cắt nhau khi hai vector pháp không cùng phương.", wait: 45 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n=(1,1,-1)$, $\vec n'=(1,-1,2)$: $1:1\neq1:(-1)$ ⇒ không cùng phương ⇒ $P,P'$ <b>cắt nhau</b>.</span></div><div class="step"><b class="n">2</b><span>$\vec n\times\vec n'=(1\cdot2-(-1)(-1),\ (-1)\cdot1-1\cdot2,\ 1\cdot(-1)-1\cdot1)=(1,-3,-2)$</span></div>`,
            say: "Bước một: vector pháp của P là một, một, trừ một; của P phẩy là một, trừ một, hai. Tỉ số hai thành phần đầu là một trên một, còn thành phần thứ hai là một trên trừ một, khác nhau, nên không cùng phương, hai mặt cắt nhau. Bước hai: tích hữu hướng. Thành phần đầu: một nhân hai trừ trừ một nhân trừ một, bằng một. Thành phần hai: trừ một nhân một trừ một nhân hai, bằng trừ ba. Thành phần ba: một nhân trừ một trừ một nhân một, bằng trừ hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Cho $x=0$: $y-z=2$ và $-y+2z=1$.</span></div><div class="step"><b class="n">4</b><span>Cộng hai phương trình: $z=3$ ⇒ $y=5$. Điểm $(0,5,3)$.</span></div>`,
            say: "Bước ba: tìm một điểm chung bằng cách cho một ẩn bằng không. Cho x bằng không thì y trừ z bằng hai, và trừ y cộng hai z bằng một. Cộng hai phương trình vế theo vế: z bằng ba. Thế vào: y bằng hai cộng ba bằng năm. Vậy có điểm không, năm, ba. Nếu ẩn tự do chọn không cho hệ vô nghiệm thì chọn ẩn khác hoặc giá trị khác." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>Giao tuyến: qua $(0,5,3)$, chỉ phương $(1,-3,-2)$.<br>Thử: $\langle(1,-3,-2),\vec n\rangle=1-3+2=0$ ✔; $\ \langle(1,-3,-2),\vec n'\rangle=1+3-4=0$ ✔.</div>`,
            say: "Kết luận: giao tuyến đi qua điểm không, năm, ba, chỉ phương một, trừ ba, trừ hai. Thử lại chỉ phương trong mười giây: tích vô hướng với n là một trừ ba cộng hai bằng không. Tích vô hướng với n phẩy là một cộng ba trừ bốn bằng không. Cả hai bằng không, đúng là vector vuông góc với cả hai pháp tuyến." }
        ]}
      ]},

      /* ================= CẶP MẶT SONG SONG ================= */
      { sec: "Cặp mặt phẳng song song", title: "Hai đường chéo nhau: pháp tuyến chung là tích hữu hướng hai chỉ phương (≈ 3 phút)", scenes: [
        { title: "Loại C: dựng cặp mặt song song chứa hai đường", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$D$ qua $M(1,0,0)$, $\vec v=(0,1,1)$; $D'$ qua $M'(0,0,1)$, $\vec v'=(1,0,1)$. Dựng $P\supset D$, $P'\supset D'$, $P\parallel P'$ và kiểm $P\neq P'$.</div>`,
            say: "Loại C: cặp mặt phẳng song song chứa hai đường. Ví dụ: đường D đi qua M một, không, không, chỉ phương không, một, một. Đường D phẩy đi qua M phẩy không, không, một, chỉ phương một, không, một. Dựng mặt P chứa D, mặt P phẩy chứa D phẩy, hai mặt song song, và kiểm hai mặt khác nhau. Em hãy dừng video và thử làm trước.", wait: 75 },
          { html: R`<div class="callout">$P\parallel P'$ ⇒ chung vector pháp $\vec n$. $D\subset P$ ⇒ $\vec n\perp\vec v$. $D'\subset P'$ ⇒ $\vec n\perp\vec v'$.</div>$$\vec n=\vec v\times\vec v'=(1\cdot1-1\cdot0,\ 1\cdot1-0\cdot1,\ 0\cdot0-1\cdot1)=(1,1,-1)$$`,
            say: "Phân tích: hai mặt song song thì có chung vector pháp n. Đường D nằm trong P nên n vuông góc với v. Đường D phẩy nằm trong P phẩy nên n vuông góc với v phẩy. Vậy n là tích hữu hướng của v và v phẩy. Thành phần đầu: một nhân một trừ một nhân không, bằng một. Thành phần hai: một nhân một trừ không nhân một, bằng một. Thành phần ba: không nhân không trừ một nhân một, bằng trừ một." },
          { html: R`<div class="step"><b class="n">1</b><span>$P$ qua $M(1,0,0)$: $(x-1)+y-z=0\iff x+y-z-1=0$</span></div><div class="step"><b class="n">2</b><span>$P'$ qua $M'(0,0,1)$: $x+y-(z-1)=0\iff x+y-z+1=0$</span></div>`,
            say: "Mặt P đi qua M một, không, không với pháp tuyến một, một, trừ một: x trừ một cộng y trừ z bằng không, tức x cộng y trừ z trừ một bằng không. Mặt P phẩy đi qua M phẩy không, không, một: x cộng y trừ z trừ một bằng không, mở ngoặc ra x cộng y trừ z cộng một bằng không. Hai mặt cùng vector pháp nên song song." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm $P\neq P'$</span>$\overrightarrow{MM'}=(-1,0,1)$; $\ (\vec v,\vec v',\overrightarrow{MM'})=\langle\vec n,\overrightarrow{MM'}\rangle=-1+0-1=-2\neq0$ ⇒ $D,D'$ chéo nhau ⇒ $P\neq P'$ (hằng số $-1\neq1$).</div>`,
            say: "Cuối cùng kiểm hai mặt khác nhau. Vector M M phẩy bằng trừ một, không, một. Tích hỗn hợp của v, v phẩy và M M phẩy bằng tích vô hướng của n với M M phẩy: trừ một cộng không trừ một, bằng trừ hai, khác không. Vậy hai đường chéo nhau, nên hai mặt khác nhau. Cũng thấy ngay ở hằng số: trừ một khác cộng một. Đây là ý mà bài chín yêu cầu." }
        ]}
      ]},

      /* ================= VÍ DỤ — CÁCH 1 ================= */
      { sec: "Ví dụ mẫu — Cách 1: khử ẩn", title: "Cộng đại số trước (≈ 2 phút)", scenes: [
        { title: "Giải ví dụ mẫu bằng khử ẩn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết hệ: (1) $x-2y+z=-3$, (2) $2x+y-z=2$, (3) $4x-3y+z=-4$. Khử $z$ rồi kết luận.</div>`,
            say: "Bây giờ quay lại ví dụ mẫu. Cách một: khử ẩn bằng cộng đại số, kiến thức lớp mười và chương một. Em hãy dừng video và thử làm trước. Viết hệ ba phương trình, chuyển hằng số sang vế phải, khử ẩn z, rồi kết luận giao là gì.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>(1)+(2): $3x-y=-1$</span></div><div class="step"><b class="n">2</b><span>(3)$-$(1): $3x-y=-1$</span></div><div class="callout">Hai phương trình <b>giống hệt nhau</b> ⇒ hệ chỉ còn 2 phương trình độc lập.</div>`,
            say: "Cộng phương trình một với phương trình hai: ba x trừ y bằng trừ một. Lấy phương trình ba trừ phương trình một: ba x trừ y bằng trừ bốn cộng ba, tức trừ một. Hai kết quả giống hệt nhau. Nghĩa là ba phương trình chỉ còn hai phương trình độc lập, nên sẽ có một ẩn tự do và giao là một đường." },
          { html: R`<div class="step"><b class="n">3</b><span>Đặt $x=t$ ⇒ $y=1+3t$</span></div><div class="step"><b class="n">4</b><span>Từ (1): $z=-3-x+2y=-3-t+2+6t=-1+5t$</span></div><div class="box sum"><span class="lbl">Kết luận</span>Giao là đường thẳng $x=t,\ y=1+3t,\ z=-1+5t$ (qua $(0,1,-1)$, chỉ phương $(1,3,5)$).</div>`,
            say: "Đặt x bằng t. Từ ba x trừ y bằng trừ một suy ra y bằng một cộng ba t. Từ phương trình một, z bằng trừ ba trừ x cộng hai y, bằng trừ ba trừ t cộng hai cộng sáu t, bằng trừ một cộng năm t. Vậy giao là đường thẳng đi qua điểm không, một, trừ một, chỉ phương một, ba, năm. Cách này mất khoảng hai đến ba phút." }
        ]}
      ]},

      /* ================= VÍ DỤ — CÁCH 2 ================= */
      { sec: "Ví dụ mẫu — Cách 2: khử Gauss + hạng", title: "Ma trận mở rộng (≈ 2 phút)", scenes: [
        { title: "Gauss rồi đọc hạng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập ma trận mở rộng $3\times4$, khử Gauss, so sánh hạng hệ số và hạng mở rộng.</div>`,
            say: "Cách hai: khử Gauss và biện luận theo hạng, chương hai, mục ba chấm năm và ba chấm sáu. Em hãy dừng video và thử làm trước: lập ma trận mở rộng ba hàng bốn cột, khử Gauss, rồi so sánh hạng của ma trận hệ số với hạng của ma trận mở rộng.", wait: 45 },
          { html: R`$$\left(\begin{array}{rrr|r}1&-2&1&-3\\2&1&-1&2\\4&-3&1&-4\end{array}\right)$$<div class="step"><b class="n">1</b><span>$D_2-2D_1$: $(0,5,-3\mid8)$</span></div><div class="step"><b class="n">2</b><span>$D_3-4D_1$: $(0,5,-3\mid8)$</span></div>`,
            say: "Ma trận mở rộng như trên. Dòng hai trừ hai lần dòng một: không, một cộng bốn bằng năm, trừ một trừ hai bằng trừ ba, hai cộng sáu bằng tám. Dòng ba trừ bốn lần dòng một: không, trừ ba cộng tám bằng năm, một trừ bốn bằng trừ ba, trừ bốn cộng mười hai bằng tám. Hai dòng mới giống hệt nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3-D_2$: $(0,0,0\mid0)$</span></div><div class="box sum"><span class="lbl">Ch. II §3.6</span>$r(A)=r(\bar A)=2\lt3$ ⇒ hệ có nghiệm, $3-2=1$ ẩn tự do ⇒ giao là <b>một đường thẳng</b>.</div>`,
            say: "Dòng ba trừ dòng hai cho dòng không hoàn toàn. Hạng của ma trận hệ số bằng hạng ma trận mở rộng bằng hai, nhỏ hơn số ẩn là ba. Theo Kronecker Capelli, hệ có nghiệm với một ẩn tự do, vậy giao là một đường thẳng. Cách này cho đúng loại giao và không cần may mắn, nhưng chưa viết ra phương trình đường. Muốn viết thì thế ngược." }
        ]}
      ]},

      /* ================= VÍ DỤ — CÁCH 3 ================= */
      { sec: "Ví dụ mẫu — Cách 3: định thức + tích hữu hướng", title: "Nhanh và gọn nhất cho dạng này (≈ 2 phút)", scenes: [
        { title: "Định thức, rồi tích hữu hướng", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det$ ba vector pháp. Nếu bằng 0, tìm giao tuyến $P_1\cap P_2$ rồi thử một điểm của nó vào $P_3$.</div>`,
            say: "Cách ba, cách thầy khuyên dùng: định thức trước, rồi tích hữu hướng. Em hãy dừng video và thử làm trước. Tính định thức ba vector pháp. Nếu bằng không, tìm giao tuyến của P một và P hai bằng tích hữu hướng, rồi thử một điểm của giao tuyến vào P ba.", wait: 60 },
          { html: R`$$\begin{vmatrix}1&-2&1\\2&1&-1\\4&-3&1\end{vmatrix}=1(1-3)+2(2+4)+1(-6-4)$$$$=-2+12-10=0$$`,
            say: "Khai triển theo dòng một. Số hạng thứ nhất: một nhân một nhân một trừ trừ một nhân trừ ba, bằng một nhân một trừ ba, bằng trừ hai. Số hạng thứ hai: cộng hai nhân hai nhân một trừ trừ một nhân bốn, bằng hai nhân sáu, bằng mười hai. Số hạng thứ ba: một nhân hai nhân trừ ba trừ một nhân bốn, bằng trừ mười. Tổng bằng không: giao không phải một điểm." },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n_1\times\vec n_2=(1,-2,1)\times(2,1,-1)=(1,3,5)$</span></div><div class="step"><b class="n">2</b><span>Cho $x=0$: $-2y+z=-3$, $y-z=2$ ⇒ cộng: $-y=-1$ ⇒ $y=1$, $z=-1$</span></div>`,
            say: "Giao tuyến của P một và P hai có chỉ phương bằng tích hữu hướng: thành phần đầu trừ hai nhân trừ một trừ một nhân một, bằng một. Thành phần hai: một nhân hai trừ một nhân trừ một, bằng ba. Thành phần ba: một nhân một trừ trừ hai nhân hai, bằng năm. Chỉ phương một, ba, năm. Cho x bằng không, giải ra y bằng một, z bằng trừ một. Điểm không, một, trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>Thử vào $P_3$: $0-3-1+4=0$ ✔</span></div><div class="callout">Vì sao $P_3\supset$ đường đó? $\det=\langle\vec n_3,\vec n_1\times\vec n_2\rangle=4-9+5=0$ ⇒ $P_3$ song song hoặc chứa đường; có điểm chung ⇒ chứa.</div>`,
            say: "Thử điểm không, một, trừ một vào P ba: không trừ ba trừ một cộng bốn bằng không, đúng. Vì sao P ba chứa cả đường? Vì định thức chính là tích vô hướng của pháp tuyến ba với tích hữu hướng của pháp tuyến một và hai. Tích này bằng bốn trừ chín cộng năm bằng không, nên P ba song song hoặc chứa đường. Có một điểm chung nên P ba chứa đường. Kết luận như cách một." }
        ]}
      ]},

      /* ================= VÍ DỤ — CÁCH 4 ================= */
      { sec: "Ví dụ mẫu — Cách 4: nhìn ra phương trình thứ ba thừa", title: "Tổ hợp tuyến tính (≈ 1 phút)", scenes: [
        { title: "Phương trình thứ ba thừa", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm $a,b$ để $(4,-3,1,4)=a(1,-2,1,3)+b(2,1,-1,-2)$.</div>`,
            say: "Cách bốn: nhìn ra phương trình thứ ba là tổ hợp của hai phương trình đầu, chương ba mục hai chấm hai. Em hãy dừng video và thử: tìm a và b sao cho bộ bốn hệ số của P ba bằng a nhân bộ hệ số của P một cộng b nhân bộ hệ số của P hai.", wait: 45 },
          { html: R`<div class="step"><b class="n">1</b><span>Cột $x$: $a+2b=4$; cột $y$: $-2a+b=-3$ ⇒ $a=2,\ b=1$</span></div><div class="step"><b class="n">2</b><span>Thử cột $z$: $2\cdot1+1\cdot(-1)=1$ ✔; hằng số: $2\cdot3+(-2)=4$ ✔</span></div><div class="box sum"><span class="lbl">Kết luận</span>$P_3=2P_1+P_2$ ⇒ giao ba mặt $=P_1\cap P_2$: đường thẳng như trên.</div>`,
            say: "Giải hai phương trình đầu cho hai hệ số: a cộng hai b bằng bốn, trừ hai a cộng b bằng trừ ba. Từ phương trình sau b bằng hai a trừ ba, thế vào: a cộng bốn a trừ sáu bằng bốn, a bằng hai, b bằng một. Thử với cột z: hai nhân một cộng một nhân trừ một bằng một, đúng. Hằng số: hai nhân ba cộng trừ hai bằng bốn, đúng. Vậy P ba bằng hai P một cộng P hai, và giao là đường thẳng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc của dạng", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 Khử ẩn</td><td>Lớp 10, Ch. I</td><td>≈ 3 phút</td><td>Số đẹp</td></tr><tr><td>2 Gauss + hạng</td><td>Ch. II §3.5–3.6</td><td>≈ 4 phút</td><td>🏆 số xấu, an toàn</td></tr><tr><td>3 $\det$ + $\vec n_1\times\vec n_2$</td><td>Ch. V, Ch. I</td><td>≈ 3 phút</td><td>🏆 mặc định</td></tr><tr><td>4 Tổ hợp</td><td>Ch. III §2.2</td><td>≈ 1 phút</td><td>Nếu nhìn ra</td></tr></table>`,
            say: "Bảng so sánh bốn cách cho ví dụ mẫu. Cách một, khử ẩn, khoảng ba phút, hợp khi số đẹp. Cách hai, Gauss và hạng, khoảng bốn phút, chắc chắn nhất, dùng khi số xấu. Cách ba, định thức rồi tích hữu hướng, khoảng ba phút, nên là cách mặc định. Cách bốn, tổ hợp tuyến tính, chỉ khoảng một phút nhưng cần nhìn ra." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span><b>Cách 3</b>, hoặc <b>Cách 4</b> nếu nhìn ra $P_3=2P_1+P_2$. Cách 2 không cần may mắn.</div><div class="box warn"><span class="lbl">Quy tắc chung của dạng 9</span>① Tính $\det$ ba pháp tuyến. ② $\neq0$ ⇒ một điểm (khử hoặc Cramer). ③ $=0$ ⇒ khử Gauss để phân biệt đường / mặt / rỗng. Giao hai mặt: $\vec n_1\times\vec n_2$ + một điểm. Cặp mặt song song: $\vec v\times\vec v'$.</div>`,
            say: "Cho ví dụ này, chọn cách ba, hoặc cách bốn nếu em nhìn ra. Quy tắc chung của dạng chín. Một: tính định thức ba vector pháp, mất ba mươi giây. Hai: khác không thì giao là một điểm, giải bằng khử hoặc Cramer. Ba: bằng không thì khử Gauss để biết đường, mặt hay rỗng. Giao của hai mặt: tích hữu hướng cộng một điểm. Cặp mặt song song chứa hai đường: tích hữu hướng hai chỉ phương." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại trong 10–30 giây", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy của dạng 9", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>• Dòng 3 là tổng hoặc hiệu của hai dòng trên? Thử cộng trừ hai phương trình đầu — 10 giây.<br>• Hai mặt song song khi hệ số tỉ lệ cả bộ 3 (không cần tính $\vec n_1\times\vec n_2$).<br>• Một điểm của giao tuyến: cho ẩn nào làm hệ cấp 2 đẹp nhất bằng 0.</div>`,
            say: "Mẹo nhìn nhanh. Một: trước khi tính gì, thử cộng hoặc trừ hai phương trình đầu xem có ra phương trình thứ ba không, mất mười giây. Hai: hai mặt song song khi cả bộ ba hệ số của x, y, z tỉ lệ, nhìn là biết, không cần tích hữu hướng. Ba: tìm điểm của giao tuyến, chọn ẩn nào cho bằng không để hệ hai phương trình còn lại có số đẹp nhất." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại đáp số</span>Đường: lấy $t=1$ được $(1,4,4)$, thay vào cả 3 phương trình: $1-8+4+3=0$, $2+4-4-2=0$, $4-12+4+4=0$ ✔. Giao tuyến: chỉ phương $\perp\vec n_1,\vec n_2$ (hai tích vô hướng bằng 0).</div>`,
            say: "Cách thử lại đáp số. Với đường thẳng, lấy thêm một điểm ứng với t bằng một, ra điểm một, bốn, bốn, thay vào cả ba phương trình: một trừ tám cộng bốn cộng ba bằng không, hai cộng bốn trừ bốn trừ hai bằng không, bốn trừ mười hai cộng bốn cộng bốn bằng không. Với giao tuyến hai mặt, kiểm chỉ phương vuông góc với cả hai vector pháp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Thấy $\det=0$ rồi kết luận “vô nghiệm”: sai, còn có thể là đường.<br>• Hai đường chéo nhau mà quên kiểm $P\neq P'$.<br>• Dùng $\vec v\times\vec v'$ khi hai đường <b>cắt nhau</b> (hai mặt trùng) hoặc song song ($\vec v\times\vec v'=\vec O$).<br>• Sai dấu khi chuyển hằng số sang vế phải.</div>`,
            say: "Các bẫy hay gặp. Một: thấy định thức bằng không rồi kết luận vô nghiệm, sai, vì ba mặt cùng chứa một đường cũng có định thức không. Hai: ở loại C quên kiểm hai mặt khác nhau, tức là hai đường có chéo nhau thật không. Ba: dùng tích hữu hướng hai chỉ phương khi hai đường cắt nhau thì hai mặt trùng, khi song song thì tích bằng không. Bốn: sai dấu khi chuyển hằng số sang vế phải." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ dạng 9", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ mẫu</span>Giao của $P_1,P_2,P_3$ là đường thẳng $x=t,\ y=1+3t,\ z=-1+5t$, vì $\det=0$ và $P_3=2P_1+P_2$.</div><div class="chips"><span class="chip c1">1 điểm: $\det\neq0$</span><span class="chip c2">1 đường: hạng 2 = 2</span><span class="chip c3">Rỗng: hạng 2 $\lt$ 3</span></div>`,
            say: "Tóm tắt dạng chín. Đáp số ví dụ mẫu: giao là đường thẳng x bằng t, y bằng một cộng ba t, z bằng trừ một cộng năm t, vì định thức bằng không và P ba bằng hai P một cộng P hai. Ba khả năng của giao ba mặt: một điểm khi định thức khác không; một đường khi hạng hệ số bằng hạng mở rộng bằng hai; rỗng khi hạng hệ số bằng hai còn hạng mở rộng bằng ba." },
          { html: R`<div class="callout">🎯 Đề thi: <b>$\det$ ba pháp tuyến trước</b> · giao tuyến hai mặt $=\vec n_1\times\vec n_2$ + một điểm · hai đường chéo nhau ⇒ $\vec n=\vec v\times\vec v'$, kiểm $P\neq P'$ bằng tích hỗn hợp $\neq0$. Xem tiếp video Bài 7, 8, 9.</div>`,
            say: "Chiến lược thi: luôn tính định thức ba vector pháp trước. Giao tuyến hai mặt phẳng là tích hữu hướng hai pháp tuyến cộng một điểm. Hai đường chéo nhau thì pháp tuyến chung là tích hữu hướng hai chỉ phương, và nhớ kiểm hai mặt khác nhau bằng tích hỗn hợp khác không. Em hãy xem tiếp các video bài bảy, bài tám và bài chín, rồi tự làm lại ba ví dụ ngắn trong video này." }
        ]}
      ]}
    ]
  };
})();
