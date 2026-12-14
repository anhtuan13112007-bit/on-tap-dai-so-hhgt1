/* Video giải bài — Chương 5, x5: Bổ sung — hướng, thể tích hộp và tứ diện, diện tích bằng ma trận Gram */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/x5"] = {
    id: "g-x5", title: "Bài x5 — bộ ba thuận hay nghịch, thể tích hộp và tứ diện, diện tích hình bình hành bằng ma trận Gram", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài x5 (Bổ sung)</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $\mathbb R^3$ cho $u=(1,0,1)$, $v=(1,1,0)$, $w=(0,1,1)$.<br>a) Bộ ba $(u,v,w)$ thuận hay nghịch?<br>b) Tính thể tích khối hộp và thể tích tứ diện dựng trên $u,v,w$.<br>c) Tính diện tích hình bình hành dựng trên $u,v$ bằng ma trận Gram.</div>`,
            say: "Chào em. Đây là video giải bài x năm của chương năm. Đề cho ba vectơ trong không gian ba chiều: u bằng một, không, một; v bằng một, một, không; w bằng không, một, một. Có ba câu hỏi. Câu a: bộ ba u, v, w thuận hay nghịch. Câu b: tính thể tích khối hộp và thể tích tứ diện dựng trên ba vectơ. Câu c: tính diện tích hình bình hành dựng trên u và v, bằng ma trận Gram." },
          { html: R`<div class="chips"><span class="chip c1">a) Hướng ⇒ dấu $\det$</span><span class="chip c2">b) Thể tích ⇒ $|\det|$, tứ diện $\frac16$</span><span class="chip c3">c) Đề yêu cầu <b>Gram</b></span></div><div class="callout">Ba câu hỏi, nhưng chỉ cần <b>một</b> định thức $\det(u,v,w)$ cho cả a) và b). Câu c) dùng hai vectơ $u,v$.</div>`,
            say: "Thầy gạch chân. Câu a hỏi hướng, tức là dấu của định thức ba vectơ. Câu b hỏi thể tích, tức là trị tuyệt đối của chính định thức đó, cộng thêm hệ số một phần sáu cho tứ diện. Vậy một định thức duy nhất trả lời được cả hai câu a và b. Câu c khác: chỉ dùng hai vectơ u, v, và đề yêu cầu rõ phải dùng ma trận Gram. Đó là cách nhìn tổng thể trước khi tính." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — hướng, thể tích, diện tích</span><b>Khi nào:</b> cho vài vectơ trong $\mathbb R^n$ và hỏi thuận/nghịch, thể tích, diện tích.<br>Hướng = dấu $\det$. Thể tích = $|\det|$. Diện tích ($k\lt n$ vectơ) = $\sqrt{\det{}^tAA}$.</div>`,
            say: "Bài này thuộc dạng mười bốn: cho vài vectơ trong không gian R n, hỏi thuận hay nghịch, thể tích, diện tích. Các bước chung của dạng: hướng là dấu của định thức; thể tích là trị tuyệt đối định thức, khi số vectơ bằng số chiều; còn diện tích hay thể tích khi vectơ ít hơn số chiều thì dùng căn định thức ma trận Gram." },
          { html: R`<div class="chips"><span class="chip c1">a) Cách 1: dấu $\det(u,v,w)$ — Ch. V §4.4</span><span class="chip c2">a) Cách 2: tích hỗn tạp — Ch. I §3.7</span><span class="chip c3">c) Cách 3: ma trận Gram — Ch. V §4.5</span><span class="chip c4">c) Cách 4: tích có hướng, góc — Ch. I</span></div>`,
            say: "Bài này có bốn cách, chia theo từng ý. Câu a có hai cách. Cách một: tính định thức ba vectơ rồi xét dấu, mục bốn chấm bốn chương năm. Cách hai: tính tích hỗn tạp, tức tích có hướng của u và v, nhân vô hướng với w, mục ba chấm bảy chương một. Câu b dùng lại kết quả câu a. Câu c có hai cách. Cách ba: ma trận Gram, mục bốn chấm năm. Cách bốn: tích có hướng hoặc công thức góc, của chương một." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận ra cách nhanh</span>Đề nói “bằng ma trận Gram” ⇒ c) phải dùng Gram.<br>Còn lại, trong $\mathbb R^3$: tích có hướng tính được <b>cả</b> $\det$ lẫn diện tích.</div>`,
            say: "Dấu hiệu chọn cách. Câu c đề ghi rõ bằng ma trận Gram, nên bài làm chính phải là Gram. Còn lại, trong không gian ba chiều thì tích có hướng rất mạnh: nó cho diện tích của hai vectơ, và nhân vô hướng với vectơ thứ ba thì cho luôn định thức. Em đừng quên điều này khi thi." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho từng cách", scenes: [
        { title: "Hướng, thể tích, tứ diện", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §4.4 — Hướng trong $\mathbb R^3$</span>$(u,v,w)$ là <b>tam diện thuận</b> $\iff\det(u,v,w)>0$; <b>nghịch</b> $\iff\det(u,v,w)\lt0$. Nếu $\det=0$: ba vectơ đồng phẳng, không định hướng.</div>`,
            say: "Lý thuyết thứ nhất, mục bốn chấm bốn. Trong không gian ba chiều, bộ ba u, v, w thuận khi định thức của ba vectơ lớn hơn không, nghịch khi nhỏ hơn không. Còn nếu bằng không thì ba vectơ cùng nằm trong một mặt phẳng, không phải một cơ sở nên không nói thuận hay nghịch được. Định thức này lấy với các vectơ là các cột, nhưng viết thành dòng cũng cho cùng giá trị vì chuyển vị không đổi định thức." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.5 · Ch. I §3.7 — thể tích</span>$$\text{tt}_{\text{hộp}}=|\det(u,v,w)|=|(u\times v)\cdot w|,\qquad \text{tt}_{\text{tứ diện}}=\tfrac16\,\text{tt}_{\text{hộp}}$$</div>`,
            say: "Lý thuyết thứ hai, thể tích. Khối hộp dựng trên ba vectơ có thể tích bằng trị tuyệt đối định thức của ba vectơ, cũng là trị tuyệt đối của tích hỗn tạp u nhân có hướng v, nhân vô hướng w. Tứ diện dựng trên ba vectơ đó chỉ bằng một phần sáu thể tích khối hộp. Em nhớ tứ diện bằng một phần sáu hộp, còn tam giác thì bằng một nửa hình bình hành." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §3.6–3.7 — tích có hướng, tích hỗn tạp</span>$u\times v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$.<br>$(u\times v)\cdot w=\det(u,v,w)$.</div>`,
            say: "Lý thuyết thứ ba, chương một, cho cách hai. Tích có hướng của u và v có ba thành phần tính theo công thức quen thuộc: thành phần một là u hai v ba trừ u ba v hai, thành phần hai là u ba v một trừ u một v ba, thành phần ba là u một v hai trừ u hai v một. Tích hỗn tạp, tức tích có hướng nhân vô hướng với w, bằng đúng định thức ba vectơ." }
        ]},
        { title: "Ma trận Gram và góc", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.5 — Gram cho 2 vectơ</span>$$\text{dt}(u,v)=\sqrt{\begin{vmatrix}\langle u,u\rangle&\langle u,v\rangle\\\langle v,u\rangle&\langle v,v\rangle\end{vmatrix}}$$</div>`,
            say: "Lý thuyết thứ tư, mục bốn chấm năm, cho cách ba. Diện tích hình bình hành dựng trên hai vectơ u và v bằng căn bậc hai của định thức ma trận Gram. Ma trận Gram là ma trận hai nhân hai, dòng một gồm tích vô hướng u với u, và u với v; dòng hai gồm v với u, và v với v. Em đừng quên dấu căn." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I — góc và diện tích (cách 4)</span>$\cos\varphi=\dfrac{\langle u,v\rangle}{\|u\|\|v\|}$; $\ S=\|u\|\|v\|\sin\varphi=\|u\times v\|$.</div>`,
            say: "Lý thuyết cuối, chương một, cho cách bốn. Cô sin góc giữa hai vectơ bằng tích vô hướng chia cho tích hai độ dài. Diện tích hình bình hành bằng tích hai độ dài nhân sin góc xen giữa, cũng bằng độ dài tích có hướng. Hai công thức này cho em hai đường để kiểm đáp số của Gram." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: dấu của định thức", title: "Tính định thức ba vectơ rồi xét dấu (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý a)</span>Lập ma trận ba cột $u,v,w$, tính định thức (khai triển theo dòng 1 hoặc Sarrus), xét dấu.</div>`,
            say: "Câu a, cách một. Em hãy dừng video và thử làm theo cách này trước. Xếp u, v, w thành ba cột của một ma trận ba nhân ba, tính định thức bằng khai triển hoặc Sarrus rồi xét dấu. Em để ý có nhiều số không, nên khai triển theo dòng một sẽ gọn. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$$\det(u,v,w)=\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}$$</span></div>`,
            say: "Bước một, lập định thức. Cột thứ nhất là u: một, không, một. Cột thứ hai là v: một, một, không. Cột thứ ba là w: không, một, một. Vậy dòng một là một, một, không; dòng hai là không, một, một; dòng ba là một, không, một." },
          { html: R`<div class="step"><b class="n">2</b><span>Khai triển theo dòng 1: $\det=(+1)\cdot1\cdot\begin{vmatrix}1&1\\0&1\end{vmatrix}+(-1)\cdot1\cdot\begin{vmatrix}0&1\\1&1\end{vmatrix}+0$</span></div>`,
            say: "Bước hai, khai triển theo dòng một theo mục ba chấm hai. Phần tử một ở ô một một mang dấu cộng, nhân định thức con bỏ dòng một cột một. Phần tử một ở ô một hai mang dấu trừ, nhân định thức con bỏ dòng một cột hai. Phần tử không ở ô một ba nên số hạng thứ ba bằng không, ta bỏ." },
          { html: R`<div class="step"><b class="n">3</b><span>$\begin{vmatrix}1&1\\0&1\end{vmatrix}=1\cdot1-1\cdot0=1$ $\quad$ và $\quad\begin{vmatrix}0&1\\1&1\end{vmatrix}=0\cdot1-1\cdot1=-1$</span></div>`,
            say: "Bước ba, hai định thức cấp hai. Định thức thứ nhất: một nhân một trừ một nhân không, bằng một. Định thức thứ hai: không nhân một trừ một nhân một, bằng trừ một. Em chú ý định thức thứ hai âm, dễ bị quên dấu." },
          { html: R`$$\det(u,v,w)=1\cdot1-1\cdot(-1)=1+1=2$$`,
            say: "Bước bốn, ghép lại. Một nhân một bằng một. Trừ một nhân trừ một bằng cộng một. Vậy định thức bằng một cộng một bằng hai. Em để ý trừ một nhân trừ một cho dương, đây là chỗ hay nhầm dấu." },
          { html: R`<div class="box sum"><span class="lbl">Ý a) — kết luận</span>$\det(u,v,w)=2>0$ ⇒ $(u,v,w)$ là bộ ba <b>thuận</b>.</div>`,
            say: "Định thức bằng hai, lớn hơn không, nên theo mục bốn chấm bốn bộ ba u, v, w là thuận, cùng hướng với cơ sở chính tắc. Ý a mất khoảng một phút. Em giữ lại con số hai, vì ý b sẽ dùng ngay." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: tích hỗn tạp", title: "Tích có hướng nhân vô hướng với vectơ thứ ba — chương I (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý a)</span>Tính $u\times v$ rồi nhân vô hướng với $w$. So sánh với cách 1.</div>`,
            say: "Câu a, cách hai. Em hãy dừng video và thử làm theo cách này trước. Tính tích có hướng u nhân có hướng v, rồi lấy tích vô hướng của vectơ thu được với w. Kết quả phải đúng bằng định thức ở cách một, kể cả dấu. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$u=(1,0,1)$, $v=(1,1,0)$:<br>thành phần 1: $u_2v_3-u_3v_2=0\cdot0-1\cdot1=-1$</span></div>`,
            say: "Bước một, thành phần thứ nhất của tích có hướng: u hai nhân v ba, trừ u ba nhân v hai. U hai bằng không, v ba bằng không, tích bằng không. U ba bằng một, v hai bằng một, tích bằng một. Không trừ một bằng trừ một." },
          { html: R`<div class="step"><b class="n">2</b><span>thành phần 2: $u_3v_1-u_1v_3=1\cdot1-1\cdot0=1$<br>thành phần 3: $u_1v_2-u_2v_1=1\cdot1-0\cdot1=1$</span></div>`,
            say: "Bước hai, thành phần thứ hai: u ba nhân v một trừ u một nhân v ba, bằng một nhân một trừ một nhân không, bằng một. Thành phần thứ ba: u một nhân v hai trừ u hai nhân v một, bằng một nhân một trừ không nhân một, bằng một. Vậy u nhân có hướng v bằng trừ một, một, một." },
          { html: R`$$(u\times v)\cdot w=(-1,1,1)\cdot(0,1,1)=0+1+1=2$$`,
            say: "Bước ba, nhân vô hướng với w bằng không, một, một. Trừ một nhân không bằng không. Một nhân một bằng một. Một nhân một bằng một. Tổng bằng hai. Đúng bằng định thức ở cách một, và dương nên bộ ba thuận." },
          { html: R`<div class="callout">Khớp Cách 1: $2>0$ ⇒ thuận. Cách 2 ≈ 1 phút — và bước <b>$u\times v=(-1,1,1)$ dùng lại được cho ý c)</b>.</div>`,
            say: "Hai cách cùng cho hai. Cách hai cũng mất khoảng một phút, nhưng có lợi thế lớn: vectơ trừ một, một, một vừa tính được sẽ dùng lại ở ý c để kiểm diện tích. Nếu em định làm ý c bằng tích có hướng thì cách hai cho cả hai ý với cùng một phép tính." }
        ]}
      ]},

      /* ================= Ý b) ================= */
      { sec: "Ý b) — Thể tích từ định thức đã có", title: "Hộp bằng trị tuyệt đối định thức, tứ diện bằng một phần sáu hộp (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý b)</span>Dùng $\det(u,v,w)=2$ đã có: tính thể tích hộp và thể tích tứ diện. Không tính lại định thức!</div>`,
            say: "Câu b. Em hãy dừng video và thử làm theo cách này trước. Đừng tính lại gì cả: em đã có định thức bằng hai. Thể tích khối hộp bằng trị tuyệt đối của nó, thể tích tứ diện bằng một phần sáu thể tích hộp. Chỉ có hai phép tính. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Thể tích khối hộp: $\text{tt}=|\det(u,v,w)|=|2|=2$ (đơn vị thể tích).</span></div>`,
            say: "Bước một. Theo mục bốn chấm năm, thể tích khối hộp dựng trên u, v, w bằng trị tuyệt đối định thức. Trị tuyệt đối của hai bằng hai. Vậy thể tích khối hộp bằng hai. Ở đây định thức dương nên bỏ dấu trị tuyệt đối không đổi gì, nhưng nếu âm em vẫn phải lấy trị tuyệt đối." },
          { html: R`<div class="step"><b class="n">2</b><span>Thể tích tứ diện: $\text{tt}=\dfrac16\cdot2=\dfrac13$.</span></div>`,
            say: "Bước hai. Tứ diện dựng trên ba vectơ bằng một phần sáu hình hộp. Một phần sáu nhân hai bằng hai phần sáu, rút gọn là một phần ba. Vậy thể tích tứ diện bằng một phần ba." },
          { html: R`<div class="box sum"><span class="lbl">Ý b) — kết luận</span>Hộp: $2$. Tứ diện: $\dfrac13$.</div><div class="callout">Một định thức trả lời <b>cả</b> a) và b).</div>`,
            say: "Kết luận ý b: thể tích khối hộp bằng hai, thể tích tứ diện bằng một phần ba. Em thấy chỉ một định thức đã trả lời cả câu a lẫn câu b. Đây là lý do thầy nói ngay từ đầu: đọc đề kỹ để dùng một phép tính cho nhiều câu." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 3 ================= */
      { sec: "Ý c) — Cách 3: ma trận Gram", title: "Căn của định thức Gram (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý c)</span>Tính $\langle u,u\rangle$, $\langle u,v\rangle$, $\langle v,v\rangle$, lập ma trận Gram, tính định thức và lấy căn.</div>`,
            say: "Câu c, cách ba, ma trận Gram. Em hãy dừng video và thử làm theo cách này trước. Tính ba tích vô hướng: u với u, u với v, v với v. Lập ma trận hai nhân hai, tính định thức, rồi lấy căn bậc hai. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\langle u,u\rangle=1^2+0^2+1^2=1+0+1=2$</span></div>`,
            say: "Bước một. Tích vô hướng của u với chính nó: một bình phương bằng một, không bình phương bằng không, một bình phương bằng một. Cộng lại bằng hai. Đây sẽ là phần tử góc trên trái của ma trận Gram, chính là bình phương độ dài của u." },
          { html: R`<div class="step"><b class="n">2</b><span>$\langle v,v\rangle=1^2+1^2+0^2=1+1+0=2$</span></div>`,
            say: "Bước hai. Tích vô hướng của v với chính nó: một cộng một cộng không bằng hai. Vậy hai vectơ u và v có cùng độ dài, căn hai. Đây là phần tử góc dưới phải của ma trận Gram, nằm trên đường chéo chính cùng với phần tử trước." },
          { html: R`<div class="step"><b class="n">3</b><span>$\langle u,v\rangle=1\cdot1+0\cdot1+1\cdot0=1+0+0=1$</span></div>`,
            say: "Bước ba. Tích vô hướng của u và v: một nhân một bằng một, không nhân một bằng không, một nhân không bằng không. Cộng lại bằng một. Số này sẽ nằm ở hai ô chéo phụ của ma trận Gram, vì tích vô hướng có tính đối xứng." },
          { html: R`$$G=\begin{pmatrix}2&1\\1&2\end{pmatrix},\qquad \det G=2\cdot2-1\cdot1=3$$`,
            say: "Bước bốn. Ma trận Gram là hai, một ở dòng trên và một, hai ở dòng dưới. Nó đối xứng, đúng như phải thế. Định thức bằng hai nhân hai trừ một nhân một, bằng bốn trừ một, bằng ba." },
          { html: R`<div class="box sum"><span class="lbl">Ý c) — Cách 3</span>$$\text{dt}=\sqrt{\det G}=\sqrt3$$</div>`,
            say: "Bước năm, lấy căn bậc hai. Diện tích hình bình hành dựng trên u và v bằng căn ba, xấp xỉ một phẩy bảy ba hai. Đừng quên dấu căn: ba là bình phương của diện tích. Cách ba mất khoảng một phút rưỡi." }
        ]}
      ]},

      /* ================= Ý c) CÁCH 4 ================= */
      { sec: "Ý c) — Cách 4: tích có hướng và góc", title: "Kiểm diện tích bằng hai đường khác (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước (ý c)</span>(i) Lấy độ dài của $u\times v=(-1,1,1)$. (ii) Tính $\cos\varphi$ rồi $S=\|u\|\|v\|\sin\varphi$. Hai kết quả có trùng Gram không?</div>`,
            say: "Câu c, cách bốn. Em hãy dừng video và thử làm theo cách này trước. Có hai đường để kiểm. Đường thứ nhất: lấy độ dài của tích có hướng trừ một, một, một đã tính ở câu a. Đường thứ hai: tính cô sin góc giữa u và v, suy ra góc, rồi diện tích bằng tích hai độ dài nhân sin góc. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>(i) $\|u\times v\|=\sqrt{(-1)^2+1^2+1^2}=\sqrt{1+1+1}=\sqrt3$</span></div>`,
            say: "Đường thứ nhất. Độ dài của vectơ trừ một, một, một: trừ một bình phương bằng một, một bình phương bằng một, một bình phương bằng một. Tổng bằng ba, căn ba. Khớp Gram, và ta không phải tính thêm gì vì tích có hướng đã có sẵn từ câu a." },
          { html: R`<div class="step"><b class="n">2</b><span>(ii) $\|u\|=\|v\|=\sqrt2$, $\ \cos\varphi=\dfrac{\langle u,v\rangle}{\|u\|\|v\|}=\dfrac{1}{\sqrt2\cdot\sqrt2}=\dfrac12$</span></div>`,
            say: "Đường thứ hai. Độ dài của u và v cùng bằng căn hai, vì bình phương độ dài đều bằng hai. Tích vô hướng bằng một. Cô sin của góc giữa chúng bằng một chia cho căn hai nhân căn hai, tức một chia hai, một phần hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$\cos\varphi=\dfrac12$ ⇒ $\varphi=60^\circ$ ⇒ $\sin\varphi=\dfrac{\sqrt3}2$</span></div>`,
            say: "Cô sin bằng một phần hai thì góc bằng sáu mươi độ, và sin sáu mươi độ bằng căn ba chia hai. Đây là giá trị lượng giác quen thuộc của lớp mười. Em cũng có thể nhớ ngược lại: góc sáu mươi độ là góc của tam giác đều." },
          { html: R`$$S=\|u\|\|v\|\sin\varphi=\sqrt2\cdot\sqrt2\cdot\frac{\sqrt3}2=2\cdot\frac{\sqrt3}2=\sqrt3$$`,
            say: "Diện tích bằng căn hai nhân căn hai nhân căn ba chia hai. Căn hai nhân căn hai bằng hai. Hai nhân căn ba chia hai bằng căn ba. Cả hai đường đều cho căn ba, khớp ma trận Gram." },
          { html: R`<div class="box sum"><span class="lbl">Ý c) — kết luận chung</span>Gram, tích có hướng, góc 60° — cùng ra $\sqrt3$. Cách 4 ≈ 1 phút nếu đã có $u\times v$.</div>`,
            say: "Ba kết quả độc lập cùng bằng căn ba. Cách bốn mất khoảng một phút, ít hơn Gram, nhất là khi đã có sẵn tích có hướng. Tuy nhiên đề thi yêu cầu bằng ma trận Gram, nên bài làm chính vẫn phải là cách ba, còn cách bốn em dùng để thử lại." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a) 1. Dấu $\det$</td><td>Ch. V §4.4</td><td>≈ 1 phút</td><td>Hỏi hướng; cho cả b)</td></tr><tr><td>a) 2. Tích hỗn tạp</td><td>Ch. I §3.7</td><td>≈ 1 phút</td><td>Muốn dùng lại $u\times v$</td></tr><tr><td>c) 3. Gram</td><td>Ch. V §4.5</td><td>≈ 1,5 phút</td><td>Đề yêu cầu; $\mathbb R^n$</td></tr><tr><td>c) 4. Tích có hướng, góc</td><td>Ch. I</td><td>≈ 1 phút</td><td>Kiểm; $\mathbb R^3$</td></tr></table>`,
            say: "Bảng so sánh. Câu a: cách một và cách hai đều khoảng một phút. Cách một dùng định thức, hợp khi em chỉ cần dấu và thể tích. Cách hai dùng tích hỗn tạp, hợp khi em cũng cần tích có hướng cho câu c. Câu c: cách ba, Gram, khoảng một phút rưỡi, đề yêu cầu nên bắt buộc. Cách bốn khoảng một phút, dùng để kiểm trong không gian ba chiều." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a), b): <b>một</b> định thức $\det(u,v,w)=2$ — trả lời cả hai. c): đề yêu cầu Gram ⇒ Cách 3; dùng Cách 4 để kiểm. Trong $\mathbb R^3$, tích có hướng $(-1,1,1)$ cho luôn cả $\det$ ở a).</div>`,
            say: "Cho bài này, thầy chọn như sau. Câu a và b: làm một định thức, bằng hai, trả lời cả hai câu. Câu c: đề yêu cầu bằng ma trận Gram nên trình bày cách ba, rồi thầy dùng cách bốn, với tích có hướng trừ một, một, một, để kiểm. Em lưu ý trong không gian ba chiều, tích có hướng cho cả định thức ở câu a lẫn diện tích ở câu c, nên đó là phép tính đa năng." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Hỏi hướng/thể tích với $n$ vectơ trong $\mathbb R^n$ ⇒ <b>một</b> $\det$.<br>② Ít vectơ hơn số chiều ⇒ Gram (hoặc tích có hướng nếu $\mathbb R^3$, 2 vectơ).<br>③ Đề ghi phương pháp ⇒ dùng đúng phương pháp đó, cách khác để kiểm.</div>`,
            say: "Quy tắc chung. Một: hỏi hướng hoặc thể tích với n vectơ trong không gian n chiều thì tính một định thức và dùng cho mọi câu. Hai: ít vectơ hơn số chiều thì dùng Gram, hoặc tích có hướng nếu là hai vectơ trong không gian ba chiều. Ba: nếu đề ghi rõ phương pháp thì trình bày đúng phương pháp ấy, cách khác chỉ dùng để thử lại." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: Gram $3\times3$</span>$G(u,v,w)=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$, $\det G=4=2^2$ ⇒ $|\det(u,v,w)|=2$ ✔. (Ma trận này đã có $\det=4$ ở bài lt1.)</div>`,
            say: "Mẹo thử lại hai mươi giây. Ma trận Gram ba nhân ba của ba vectơ u, v, w có đường chéo là hai, hai, hai vì ba vectơ đều có bình phương độ dài bằng hai, và các ô còn lại đều bằng một. Đây chính là ma trận ở bài lt một, có định thức bằng bốn. Định thức Gram bằng bình phương định thức của ba vectơ, nên định thức ba vectơ là hai hoặc trừ hai. Khớp với kết quả ở câu a." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: chẵn – lẻ và độ lớn</span>Mod $2$: $\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}$ cho $1+1=2\equiv0$ ⇒ $\det$ phải <b>chẵn</b>: $2$ ✔. Và hộp có cạnh $\sqrt2$ nên thể tích $\le(\sqrt2)^3\approx2{,}83$: $2\le2{,}83$ ✔.</div>`,
            say: "Mẹo thứ hai, thử chẵn lẻ và độ lớn. Nếu thay mỗi số bằng số dư khi chia hai thì ma trận giữ nguyên vì toàn số không và số một. Khai triển như câu a chỉ có hai số hạng, mỗi số hạng bằng một, tổng là chẵn. Vậy định thức thật phải là số chẵn, và hai là chẵn. Thêm nữa, ba cạnh cùng dài căn hai, nên thể tích hộp không vượt quá căn hai lập phương, xấp xỉ hai phẩy tám ba. Hai nhỏ hơn con số đó, hợp lý." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh $\sqrt3$</span>$u,v$ cùng độ dài $\sqrt2$, góc $60^\circ$ ⇒ $u,v,u-v$ tạo tam giác <b>đều</b> cạnh $\sqrt2$ ⇒ hình bình hành gồm 2 tam giác đều: $2\cdot\frac{\sqrt3}4\cdot2=\sqrt3$ ✔.</div>`,
            say: "Mẹo thứ ba, nhìn ra đáp số bằng hình học. Hai vectơ u và v cùng độ dài căn hai, góc giữa chúng sáu mươi độ. Vậy tam giác tạo bởi u, v và hiệu u trừ v là tam giác đều cạnh căn hai. Diện tích tam giác đều cạnh a là a bình phương nhân căn ba chia bốn. Với a bình phương bằng hai, mỗi tam giác có diện tích căn ba chia hai. Hình bình hành gồm hai tam giác như vậy nên diện tích là căn ba." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Thuận/nghịch phụ thuộc <b>thứ tự</b>: $(v,u,w)$ cho $\det=-2$ ⇒ nghịch.<br>• Tứ diện $=\frac16$ hộp, <b>không</b> phải $\frac12$ hay $\frac13$ hộp.<br>• Gram cho <b>bình phương</b> diện tích — nhớ lấy căn.<br>• Thể tích luôn có $|\cdot|$.</div>`,
            say: "Các bẫy cần tránh. Một: thuận hay nghịch phụ thuộc vào thứ tự. Đổi chỗ u và v thì định thức đổi dấu, bộ ba v, u, w có định thức trừ hai nên nghịch. Hai: tứ diện bằng một phần sáu hình hộp, không phải một nửa hay một phần ba. Em có thể nhầm vì đáp số tứ diện ở bài này lại là một phần ba, nhưng đó là do định thức bằng hai. Ba: Gram cho bình phương diện tích nên phải lấy căn. Bốn: thể tích luôn lấy trị tuyệt đối." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài x5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $\det(u,v,w)=2>0$ ⇒ <b>thuận</b>.<br>b) Hộp: $2$; tứ diện: $\frac13$.<br>c) $\text{dt}=\sqrt3$.</div><div class="callout">Gram: $\sqrt{4-1}$ · $\|u\times v\|=\|(-1,1,1)\|$ · $2\sin60^\circ$ — cùng $\sqrt3$.</div>`,
            say: "Tóm tắt bài x năm. Câu a: định thức u, v, w bằng hai, dương, nên bộ ba thuận. Câu b: thể tích khối hộp bằng hai, thể tích tứ diện bằng một phần ba. Câu c: diện tích hình bình hành bằng căn ba. Ba cách cho câu c là Gram với căn của bốn trừ một, độ dài vectơ trừ một, một, một, và hai nhân sin sáu mươi độ, cùng ra căn ba." },
          { html: R`<div class="callout">🎯 Đề thi: <b>một $\det$</b> cho hướng và thể tích. Có chữ “Gram” ⇒ Gram; kiểm bằng <b>tích có hướng</b>. Luôn nhớ: tứ diện $=\frac16$ hộp, lấy $|\cdot|$ cho thể tích, lấy căn cho Gram.</div>`,
            say: "Chiến lược thi. Gặp bài hướng và thể tích thì tính một định thức rồi dùng cho mọi câu. Thấy chữ ma trận Gram thì trình bày Gram, và dùng tích có hướng để kiểm. Em ghi nhớ ba hệ số: tứ diện bằng một phần sáu hình hộp, thể tích luôn lấy trị tuyệt đối, Gram luôn lấy căn. Video tiếp theo, bài x bảy, chuyển sang loại câu hỏi thứ tư của dạng này: Wronskian." }
        ]}
      ]}
    ]
  };
})();
