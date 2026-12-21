/* Video giải bài — Chương 1, d1: Dạng 1 — ví dụ mẫu (rút gọn AB + CD + BC + DA) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d1"] = {
    id: "g-d1", title: "Dạng 1 — Biến đổi vector: quy tắc hình bình hành, Chasles, nhân với số", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 1 — Biến đổi vector</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Rút gọn $$\overrightarrow{AB}+\overrightarrow{CD}+\overrightarrow{BC}+\overrightarrow{DA}$$</div>`,
            say: "Chào em. Đây là video về cả dạng một của chương một: biến đổi vector bằng quy tắc hình bình hành, hệ thức Chasles và phép nhân với số. Ví dụ mẫu yêu cầu rút gọn tổng bốn vector: vector A B, cộng vector C D, cộng vector B C, cộng vector D A. Thầy sẽ dạy cả dạng trước, rồi giải ví dụ này bằng ba cách." },
          { html: R`<div class="chips"><span class="chip c1">4 điểm bất kỳ</span><span class="chip c2">Không có tọa độ</span><span class="chip c3">Đáp số là vector</span></div><div class="callout">“Rút gọn” = viết cả tổng thành <b>một vector duy nhất</b>.</div>`,
            say: "Thầy gạch chân dữ kiện. A, B, C, D là bốn điểm bất kỳ, đề không cho tọa độ, không cho hình gì đặc biệt. Vì vậy ta chỉ được dùng các quy tắc của vector. Rút gọn nghĩa là viết cả tổng thành một vector duy nhất. Và nhớ rằng đáp số phải là một vector, không phải một con số." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Nhận ra dạng 1 và các bước chung", scenes: [
        { title: "Khi nào là dạng 1? Các bước chung", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Rút gọn tổng vector</span><span class="chip c2">Chứng minh đẳng thức</span><span class="chip c3">Hình bình hành</span><span class="chip c4">Trung điểm, trọng tâm</span></div><div class="callout">Dấu hiệu chung: chỉ có <b>chữ cái chỉ điểm</b>, chưa cần tọa độ.</div>`,
            say: "Khi nào em gặp dạng một? Đề bảo rút gọn một tổng vector, hoặc chứng minh một đẳng thức vector. Đề hỏi một tứ giác có phải hình bình hành không. Hoặc đề nói tới trung điểm, trọng tâm. Dấu hiệu chung là chỉ có các chữ cái chỉ điểm, chưa cần tới tọa độ. Thấy vậy em nghĩ ngay tới dạng một." },
          { html: R`<div class="step"><b class="n">①</b><span><b>Chasles</b>: chèn điểm, ghép các vector “nối đuôi”.</span></div><div class="step"><b class="n">②</b><span><b>Hình bình hành</b>: hai vector chung gốc cộng ra đường chéo.</span></div><div class="step"><b class="n">③</b><span><b>Vector đối</b> và nhân với số để gom về một vector.</span></div>`,
            say: "Ba bước chung của dạng này. Bước một: dùng hệ thức Chasles, chèn thêm điểm khi cần và ghép các vector nối đuôi nhau. Bước hai: khi hai vector chung gốc và có hình bình hành, dùng quy tắc hình bình hành để ra đường chéo. Bước ba: dùng vector đối và tính chất nhân với số để gom mọi thứ về một vector." },
          { html: R`<table class="mini"><tr><td><b>Thấy gì?</b></td><td><b>Dùng gì?</b></td></tr><tr><td>Vector nối đuôi được</td><td>Chasles</td></tr><tr><td>Không thấy cách nối</td><td>Quy về gốc $O$</td></tr><tr><td>Trung điểm, trọng tâm</td><td>Công thức theo $O$</td></tr><tr><td>Chung gốc, có hình bình hành</td><td>Cộng ra đường chéo</td></tr></table>`,
            say: "Bảng chọn cách cho cả dạng. Nếu các vector nối đuôi được thì dùng Chasles. Nếu không thấy cách nối, hoặc phải chứng minh đẳng thức, thì đưa mọi vector về cùng một gốc O. Nếu có trung điểm hay trọng tâm thì dùng công thức của chúng theo gốc O. Nếu hai vector chung gốc và đã có hình bình hành thì cộng ra đường chéo." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ công cụ cho ba cách", scenes: [
        { title: "Vector, phép cộng, Chasles, gốc O", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. I §1.1 — Bằng nhau, không, đối</span>Hai vector bằng nhau: cùng độ dài và cùng hướng.<br>Vector không $\vec O$: gốc trùng ngọn, ví dụ $\overrightarrow{AA}$.<br>Vector đối: $-\overrightarrow{AB}=\overrightarrow{BA}$.</div>`,
            say: "Lý thuyết thứ nhất, mục một chấm một. Hai vector bằng nhau khi cùng độ dài và cùng hướng. Vector không là vector có gốc trùng với ngọn, chẳng hạn vector A A. Vector đối của vector A B là vector B A, tức là đổi chỗ gốc và ngọn thì đổi dấu. Cả ba khái niệm này đều sẽ xuất hiện trong ví dụ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §1.2 — Phép cộng</span>$\vec u+\vec v=\vec v+\vec u$<br>$(\vec u+\vec v)+\vec w=\vec u+(\vec v+\vec w)$<br>$\vec v+\vec O=\vec v$<br>$\vec v+(-\vec v)=\vec O$</div><div class="callout">Giao hoán + kết hợp ⇒ được <b>đổi chỗ, nhóm</b> tùy ý.</div>`,
            say: "Lý thuyết thứ hai, mục một chấm hai, các tính chất của phép cộng. Cộng vector có tính giao hoán và kết hợp, nên em được đổi chỗ các số hạng và nhóm chúng tùy ý, giống như cộng số. Cộng với vector không thì không đổi. Cộng một vector với vector đối của nó thì được vector không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §1.2 — Chasles</span>$$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$$Ngọn vector trước trùng gốc vector sau ⇒ “xóa” điểm giữa.<br>Chèn điểm bất kỳ: $\overrightarrow{AB}=\overrightarrow{AM}+\overrightarrow{MB}$</div>`,
            say: "Vẫn mục một chấm hai, hệ thức Chasles. Vector A B cộng vector B C bằng vector A C. Em nhớ hai chữ nối đuôi: ngọn của vector trước trùng gốc của vector sau thì xóa điểm ở giữa. Đọc ngược lại, ta được quyền chèn: vector A B bằng vector A M cộng vector M B, với M là điểm bất kỳ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §1.2, §3.4 — Quy về gốc $O$</span>$$\overrightarrow{XY}=\overrightarrow{OY}-\overrightarrow{OX}$$<b>Ngọn trừ gốc</b>, đúng với mọi điểm $O$.</div>`,
            say: "Lý thuyết thứ ba, quy về một gốc O. Chèn điểm O vào vector X Y, ta có vector X O cộng vector O Y. Mà vector X O là vector đối của O X. Vậy vector X Y bằng vector O Y trừ vector O X. Đọc ngắn gọn là ngọn trừ gốc. Công thức này đúng với mọi điểm O, nên lúc nào cũng dùng được." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §1.2, §1.3</span>Hình bình hành $ABCD$: $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$<br>$M$ trung điểm $AB$: $\overrightarrow{OM}=\frac12(\overrightarrow{OA}+\overrightarrow{OB})$<br>$G$ trọng tâm $ABC$:<br>$\overrightarrow{OG}=\frac13(\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC})$</div>`,
            say: "Lý thuyết thứ tư. Quy tắc hình bình hành: trong hình bình hành A B C D, hai vector chung gốc A B và A D cộng lại bằng đường chéo A C. Mục một chấm ba: M là trung điểm A B thì vector O M bằng một phần hai tổng của O A và O B. G là trọng tâm tam giác A B C thì vector O G bằng một phần ba tổng ba vector O A, O B, O C." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Nối đuôi (hệ thức Chasles)", title: "Sắp lại rồi xóa điểm giữa (≈ 30 giây)", scenes: [
        { title: "Giải ví dụ bằng Cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Sắp lại bốn vector sao cho <b>ngọn vector trước = gốc vector sau</b>, rồi dùng Chasles.</div>`,
            say: "Cách một, nối đuôi bằng hệ thức Chasles. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: nhìn vector đầu tiên là A B, ngọn là B. Hãy tìm trong ba vector còn lại vector nào có gốc là B, đặt nó ngay sau. Rồi cứ tiếp tục như thế cho tới hết.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Đổi chỗ (giao hoán, kết hợp):</span></div>$$\begin{aligned}S&=\overrightarrow{AB}+\overrightarrow{BC}\\&\quad+\overrightarrow{CD}+\overrightarrow{DA}\end{aligned}$$`,
            say: "Bước một, sắp lại. Thầy gọi tổng cần tính là S. Sau vector A B, ta đặt vector bắt đầu từ B, đó là B C. Sau B C, đặt vector bắt đầu từ C, đó là C D. Cuối cùng là D A. Ta được phép đổi chỗ như vậy vì phép cộng vector giao hoán và kết hợp. Không thêm, không bớt số hạng nào." },
          { html: R`<div class="step"><b class="n">2</b><span>$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$</span></div>$$S=\overrightarrow{AC}+\overrightarrow{CD}+\overrightarrow{DA}$$`,
            say: "Bước hai, xóa điểm B. Vector A B cộng vector B C bằng vector A C, theo Chasles. Tổng S còn ba số hạng: A C, C D và D A. Em thấy không, mỗi lần dùng Chasles là số vector giảm đi một." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{AC}+\overrightarrow{CD}=\overrightarrow{AD}$</span></div>$$S=\overrightarrow{AD}+\overrightarrow{DA}$$`,
            say: "Bước ba, xóa điểm C. Vector A C cộng vector C D bằng vector A D. Bây giờ tổng S chỉ còn hai số hạng: vector A D cộng vector D A. Hai vector này đi giữa cùng hai điểm A và D." },
          { html: R`<div class="step"><b class="n">4</b><span>$S=\overrightarrow{AD}+\overrightarrow{DA}=\overrightarrow{AA}$</span></div><div class="box sum"><span class="lbl">Cách 1</span>$$S=\vec O$$</div>`,
            say: "Bước bốn. Vector A D cộng vector D A bằng vector A A, vì ngọn D của vector trước trùng gốc D của vector sau. Vector A A có gốc trùng ngọn, đó là vector không. Vậy tổng bốn vector đã cho bằng vector không. Cách này chỉ mất khoảng ba mươi giây." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Quy hết về một gốc O", title: "Ngọn trừ gốc — cách luôn chạy được (≈ 1 phút)", scenes: [
        { title: "Giải ví dụ bằng Cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lấy điểm $O$ bất kỳ, viết từng vector thành <b>ngọn trừ gốc</b> rồi cộng lại.</div>`,
            say: "Cách hai, quy hết về một gốc O. Em hãy dừng video và thử làm theo cách này trước. Lấy một điểm O bất kỳ. Viết từng vector trong bốn vector thành ngọn trừ gốc, ví dụ vector A B bằng O B trừ O A. Sau đó cộng cả bốn lại và xem cái gì triệt tiêu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{CD}=\overrightarrow{OD}-\overrightarrow{OC}$</span></div>`,
            say: "Ta viết lần lượt, giữ nguyên thứ tự của đề, không cần sắp xếp gì. Vector A B bằng vector O B trừ vector O A. Vector C D bằng vector O D trừ vector O C. Trong mỗi dòng, điểm ngọn mang dấu cộng, điểm gốc mang dấu trừ." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{BC}=\overrightarrow{OC}-\overrightarrow{OB}$</span></div><div class="step"><b class="n">4</b><span>$\overrightarrow{DA}=\overrightarrow{OA}-\overrightarrow{OD}$</span></div>`,
            say: "Tiếp tục. Vector B C bằng vector O C trừ vector O B. Vector D A bằng vector O A trừ vector O D. Vậy là bốn vector đều đã viết theo bốn vector gốc O: O A, O B, O C và O D." },
          { html: R`$$\begin{aligned}S&=(\overrightarrow{OB}-\overrightarrow{OA})+(\overrightarrow{OD}-\overrightarrow{OC})\\&\quad+(\overrightarrow{OC}-\overrightarrow{OB})+(\overrightarrow{OA}-\overrightarrow{OD})\end{aligned}$$`,
            say: "Cộng cả bốn lại. Tổng S gồm bốn ngoặc: O B trừ O A, cộng O D trừ O C, cộng O C trừ O B, cộng O A trừ O D. Đến đây bài toán vector đã thành một phép cộng trừ giống hệt đại số, chỉ cần nhóm các số hạng giống nhau." },
          { html: R`<table class="mini"><tr><td><b>Vector</b></td><td><b>Dấu +</b></td><td><b>Dấu −</b></td></tr><tr><td>$\overrightarrow{OA}$</td><td>1 lần</td><td>1 lần</td></tr><tr><td>$\overrightarrow{OB}$</td><td>1 lần</td><td>1 lần</td></tr><tr><td>$\overrightarrow{OC}$</td><td>1 lần</td><td>1 lần</td></tr><tr><td>$\overrightarrow{OD}$</td><td>1 lần</td><td>1 lần</td></tr></table><div class="box sum"><span class="lbl">Cách 2</span>$S=\vec O$</div>`,
            say: "Đếm từng vector. O A xuất hiện một lần dấu cộng và một lần dấu trừ, nên triệt tiêu. O B cũng vậy. O C cũng vậy. O D cũng vậy. Cả bốn đều triệt tiêu, nên tổng S bằng vector không, trùng với cách một. Cách này dài hơn một chút, nhưng không đòi hỏi em phải nhìn ra cách sắp xếp nào." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Ghép từng cặp rồi dùng vector đối", title: "Hai cặp, hai vector đối nhau (≈ 1 phút)", scenes: [
        { title: "Giải ví dụ bằng Cách 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ghép $\overrightarrow{AB}$ với $\overrightarrow{BC}$, ghép $\overrightarrow{CD}$ với $\overrightarrow{DA}$. Hai kết quả liên hệ gì với nhau?</div>`,
            say: "Cách ba, ghép từng cặp rồi dùng vector đối. Em hãy dừng video và thử làm theo cách này trước. Ghép vector A B với vector B C thành một cặp. Ghép vector C D với vector D A thành cặp còn lại. Tính mỗi cặp, rồi xem hai kết quả có quan hệ gì với nhau.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cặp 1: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$</span></div><div class="step"><b class="n">2</b><span>Cặp 2: $\overrightarrow{CD}+\overrightarrow{DA}=\overrightarrow{CA}$</span></div>`,
            say: "Cặp thứ nhất: vector A B cộng vector B C bằng vector A C, điểm giữa B được xóa. Cặp thứ hai: vector C D cộng vector D A bằng vector C A, điểm giữa D được xóa. Mỗi cặp cho ta một đường chéo nối A với C, nhưng theo hai chiều ngược nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{CA}=-\overrightarrow{AC}$ (vector đối).</span></div><div class="box sum"><span class="lbl">Cách 3</span>$$S=\overrightarrow{AC}-\overrightarrow{AC}=\vec O$$</div>`,
            say: "Vector C A là vector đối của vector A C. Vậy tổng S bằng vector A C trừ vector A C, bằng vector không. Kết quả giống hai cách trước. Cách ba rất tiện khi em thấy ngay hai cặp nối đuôi mà chưa thấy cả chuỗi bốn vector." }
        ]}
      ]},

      /* ================= MINH HỌA 1 ================= */
      { sec: "Minh họa 1 — Chứng minh đẳng thức", title: "AB + CD = AD + CB", scenes: [
        { title: "Chứng minh một đẳng thức vector", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với bốn điểm bất kỳ, chứng minh $$\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{AD}+\overrightarrow{CB}$$</div>`,
            say: "Minh họa thứ nhất, chứng minh đẳng thức. Em hãy dừng video và thử làm theo cách này trước. Với bốn điểm bất kỳ, chứng minh vector A B cộng vector C D bằng vector A D cộng vector C B. Ở đây vế trái không nối đuôi được, vì ngọn B khác gốc C. Vậy em sẽ làm thế nào?", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Vế trái: $\overrightarrow{OB}-\overrightarrow{OA}+\overrightarrow{OD}-\overrightarrow{OC}$</span></div><div class="step"><b class="n">2</b><span>Vế phải: $\overrightarrow{OD}-\overrightarrow{OA}+\overrightarrow{OB}-\overrightarrow{OC}$</span></div><div class="callout">Hai vế cùng là $\overrightarrow{OB}+\overrightarrow{OD}-\overrightarrow{OA}-\overrightarrow{OC}$ ✔</div>`,
            say: "Quy cả hai vế về gốc O. Vế trái: O B trừ O A, cộng O D trừ O C. Vế phải: O D trừ O A, cộng O B trừ O C. Hai biểu thức gồm đúng những số hạng như nhau, chỉ khác thứ tự. Đều bằng O B cộng O D trừ O A trừ O C. Vậy đẳng thức được chứng minh. Đây là sức mạnh của cách quy về gốc." },
          { html: R`<div class="callout">Cách khác: chèn điểm ở vế trái.<br>$\overrightarrow{AB}=\overrightarrow{AD}+\overrightarrow{DB}$<br>$\overrightarrow{CD}=\overrightarrow{CB}+\overrightarrow{BD}$<br>$\overrightarrow{DB}+\overrightarrow{BD}=\vec O$ ✔</div>`,
            say: "Em cũng làm được bằng cách chèn điểm. Vế phải có A D và C B, nên ta chèn D vào A B, và chèn B vào C D. A B bằng A D cộng D B. C D bằng C B cộng B D. Cộng lại, D B và B D đối nhau nên triệt tiêu, còn đúng A D cộng C B. Mẹo ở đây: nhìn vế phải để biết cần chèn điểm nào." }
        ]}
      ]},

      /* ================= MINH HỌA 2 ================= */
      { sec: "Minh họa 2 — Trung điểm và trọng tâm", title: "Công thức theo gốc O", scenes: [
        { title: "Trung điểm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$M$ là trung điểm $BC$. Chứng minh $$\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$$</div>`,
            say: "Minh họa thứ hai, trung điểm. Em hãy dừng video và thử làm theo cách này trước. M là trung điểm của đoạn B C. Chứng minh vector A B cộng vector A C bằng hai lần vector A M. Gợi ý: chèn điểm M vào cả hai vector ở vế trái.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=\overrightarrow{AM}+\overrightarrow{MB}$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{AC}=\overrightarrow{AM}+\overrightarrow{MC}$</span></div><div class="callout">Trung điểm ⇒ $\overrightarrow{MB}+\overrightarrow{MC}=\vec O$. Cộng lại được $2\overrightarrow{AM}$ ✔</div>`,
            say: "Chèn M: vector A B bằng A M cộng M B, vector A C bằng A M cộng M C. Cộng hai dòng lại, ta có hai lần A M, cộng M B, cộng M C. Vì M là trung điểm B C nên M B và M C là hai vector đối nhau, tổng bằng vector không. Còn lại đúng hai lần vector A M." }
        ]},
        { title: "Trọng tâm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$G$ là trọng tâm $ABC$. Chứng minh $$\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec O$$</div>`,
            say: "Tiếp theo là trọng tâm. Em hãy dừng video và thử làm theo cách này trước. G là trọng tâm tam giác A B C. Chứng minh tổng ba vector G A, G B, G C bằng vector không. Gợi ý: dùng công thức của vector O G, rồi viết mỗi vector thành ngọn trừ gốc.", wait: 60 },
          { html: R`$$\begin{aligned}&\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}\\&=(\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC})-3\overrightarrow{OG}\\&=3\overrightarrow{OG}-3\overrightarrow{OG}=\vec O\end{aligned}$$`,
            say: "Viết G A bằng O A trừ O G, tương tự cho G B và G C. Cộng lại được tổng O A, O B, O C, trừ đi ba lần O G. Theo công thức trọng tâm, O G bằng một phần ba tổng ba vector đó, nên tổng ấy chính là ba lần O G. Ba lần O G trừ ba lần O G bằng vector không." },
          { html: R`<div class="callout">Hệ quả với mọi điểm $M$: chèn $G$</div>$$\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}$$`,
            say: "Một hệ quả rất hay dùng. Với mọi điểm M, chèn G vào từng vector: M A bằng M G cộng G A, tương tự cho M B và M C. Cộng lại được ba lần M G, cộng với tổng G A, G B, G C mà tổng này vừa chứng minh bằng vector không. Vậy M A cộng M B cộng M C bằng ba lần M G." }
        ]}
      ]},

      /* ================= MINH HỌA 3 ================= */
      { sec: "Minh họa 3 — Quy tắc hình bình hành", title: "Hai vector chung gốc", scenes: [
        { title: "Rút gọn trong hình bình hành", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$ABCD$ là hình bình hành. Rút gọn $$\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{CB}+\overrightarrow{CD}$$</div>`,
            say: "Minh họa thứ ba, quy tắc hình bình hành. Em hãy dừng video và thử làm theo cách này trước. A B C D là hình bình hành. Rút gọn tổng vector A B, vector A D, vector C B và vector C D. Chú ý hai vector đầu chung gốc A, hai vector sau chung gốc C.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Gốc $A$: $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$</span></div><div class="step"><b class="n">2</b><span>Gốc $C$: $\overrightarrow{CB}+\overrightarrow{CD}=\overrightarrow{CA}$</span></div><div class="callout">$\overrightarrow{AC}+\overrightarrow{CA}=\vec O$</div>`,
            say: "Hai vector chung gốc A, là A B và A D, cộng ra đường chéo xuất phát từ A, tức vector A C. Hai vector chung gốc C, là C B và C D, cộng ra đường chéo xuất phát từ C, tức vector C A. Hai đường chéo này đối nhau, nên tổng bằng vector không. Quy tắc này chỉ dùng được khi đã biết đó là hình bình hành." },
          { html: R`<div class="box thm"><span class="lbl">Nhận biết hình bình hành (§1.1)</span>Bốn đỉnh không thẳng hàng:<br>$ABCD$ là hình bình hành $\iff\overrightarrow{AB}=\overrightarrow{DC}$</div><div class="callout">Chú ý thứ tự: $\overrightarrow{AB}=\overrightarrow{CD}$ lại cho hình bình hành $ABDC$.</div>`,
            say: "Ngược lại, muốn chứng minh tứ giác A B C D là hình bình hành, khi bốn đỉnh không thẳng hàng, em chỉ cần chứng minh vector A B bằng vector D C. Hãy để ý thứ tự chữ cái. Nếu viết vector A B bằng vector C D thì hình bình hành lại là A B D C. Đây là bẫy được giáo trình nhắc tới." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Chasles</td><td>Ch. I §1.2</td><td>≈ 30 giây</td><td>Nối đuôi được</td></tr><tr><td>2. Gốc $O$</td><td>Ch. I §1.2, §3.4</td><td>≈ 1 phút</td><td>Luôn dùng được</td></tr><tr><td>3. Ghép cặp</td><td>Ch. I §1.1, §1.2</td><td>≈ 1 phút</td><td>Thấy hai cặp</td></tr></table>`,
            say: "Bảng so sánh ba cách cho ví dụ mẫu. Cách một, nối đuôi bằng Chasles, khoảng ba mươi giây, dùng khi các vector ghép được thành một chuỗi. Cách hai, quy về gốc O, khoảng một phút, lúc nào cũng dùng được. Cách ba, ghép từng cặp rồi dùng vector đối, khoảng một phút, dùng khi em nhìn thấy hai cặp nối đuôi." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ mẫu</span><b>Cách 1</b>: bốn vector khép thành vòng $A\to B\to C\to D\to A$.</div>`,
            say: "Cho ví dụ mẫu này, cách nên chọn là cách một. Em chỉ cần một dòng: sắp lại thành A B, B C, C D, D A, rồi kết luận bằng vector A A, tức vector không. Bốn vector khép thành một vòng đi từ A qua B, C, D rồi quay về A." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung của dạng 1</span><b>Nối đuôi được</b> ⇒ Chasles.<br><b>Chứng minh đẳng thức</b>, hoặc không thấy cách nối ⇒ quy về gốc $O$.<br><b>Trung điểm, trọng tâm</b> ⇒ công thức theo $O$ (§1.3).</div>`,
            say: "Quy tắc chung của cả dạng. Các vector nối đuôi được thì dùng Chasles. Phải chứng minh đẳng thức, hoặc không nhìn ra cách nối, thì đưa cả hai vế về gốc O rồi so hệ số của từng điểm, cách này luôn chạy được. Có trung điểm hay trọng tâm thì dùng công thức của chúng theo gốc O, ở mục một chấm ba." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Đếm chữ cái</span>Mỗi chữ cái làm <b>gốc</b> bao nhiêu lần thì làm <b>ngọn</b> bấy nhiêu lần (hệ số đều $+1$) ⇒ tổng $=\vec O$.</div><div class="callout">Ở đây: mỗi chữ $A,B,C,D$ đúng 1 gốc, 1 ngọn.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất, đếm chữ cái. Trong một tổng các vector, nếu mỗi chữ cái làm gốc bao nhiêu lần thì cũng làm ngọn bấy nhiêu lần, thì tổng bằng vector không. Ở ví dụ mẫu, A, B, C, D mỗi chữ làm gốc đúng một lần và làm ngọn đúng một lần. Em có đáp số trong mười giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>Chọn $A(0,0)$, $B(1,0)$, $C(1,1)$, $D(0,1)$:<br>$(1,0)+(-1,0)$<br>$+(0,1)+(0,-1)=(0,0)$ ✔</div>`,
            say: "Mẹo thứ hai, thử lại bằng tọa độ. Vì đẳng thức đúng với bốn điểm bất kỳ, em cứ chọn bốn đỉnh một hình vuông đơn vị. Vector A B là một, không. Vector C D là trừ một, không. Vector B C là không, một. Vector D A là không, trừ một. Cộng lại được không, không. Đúng là vector không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Viết kết quả là số $0$ thay vì vector $\vec O$.<br>• $\overrightarrow{AB}+\overrightarrow{AD}$ chung gốc, <b>không</b> nối đuôi được.<br>• $\overrightarrow{AB}=\overrightarrow{CD}$ cho hình bình hành $ABDC$.</div>`,
            say: "Ba bẫy hay gặp. Một: kết quả của tổng vector là vector không, có mũi tên, không được viết thành số không. Hai: A B cộng A D là hai vector chung gốc, không nối đuôi được, phải dùng quy tắc hình bình hành chứ không được xóa chữ A. Ba: vector A B bằng vector C D thì hình bình hành là A B D C, chú ý thứ tự đỉnh." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khi trừ vector</span>$\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$<br>Đổi trừ thành cộng vector đối: $\overrightarrow{CA}+\overrightarrow{AB}=\overrightarrow{CB}$</div>`,
            say: "Thêm một chỗ hay nhầm là phép trừ. Vector A B trừ vector A C bằng vector C B, không phải B C. Cách chắc chắn nhất là đổi phép trừ thành cộng vector đối: trừ A C tức là cộng C A. Rồi sắp C A đứng trước A B, nối đuôi tại A, được vector C B." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 1", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ví dụ mẫu</span>$$\overrightarrow{AB}+\overrightarrow{CD}+\overrightarrow{BC}+\overrightarrow{DA}=\vec O$$</div><div class="chips"><span class="chip c1">Chasles: nối đuôi</span><span class="chip c2">Gốc $O$: ngọn trừ gốc</span><span class="chip c3">Vector đối</span><span class="chip c4">Hình bình hành</span></div>`,
            say: "Tóm tắt dạng một. Ví dụ mẫu có đáp số là vector không. Bốn công cụ cần nhớ: Chasles cho các vector nối đuôi; quy về gốc O theo quy tắc ngọn trừ gốc khi không thấy cách nối; vector đối để đổi phép trừ thành phép cộng; và quy tắc hình bình hành cho hai vector chung gốc." },
          { html: R`<div class="callout">🎯 Đi thi: nhìn xem có nối đuôi được không → được thì Chasles, không thì quy về $O$ → thử lại bằng bốn đỉnh hình vuông.</div>`,
            say: "Chiến lược khi đi thi. Nhìn xem các vector có nối đuôi được không. Được thì dùng Chasles, chỉ một dòng. Không được thì quy tất cả về gốc O, chậm hơn một chút nhưng chắc chắn ra. Làm xong, thử lại nhanh bằng vài điểm có tọa độ đẹp. Em hãy tự làm lại cả ba minh họa mà không nhìn lời giải nhé." }
        ]}
      ]}
    ]
  };
})();
