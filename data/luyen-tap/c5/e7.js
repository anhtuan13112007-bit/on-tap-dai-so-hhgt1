/* Video giải bài — Chương 5, e7: Bài 7 — Giáo trình (định thức cấp n bằng cách phân tích thành tổng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e7"] = {
    id: "g-e7", title: "Bài 7 — Tính định thức cấp n bằng cách phân tích thành tổng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 7 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tính định thức sau <b>bằng cách phân tích thành tổng</b> $$\begin{vmatrix}1+a_1&a_2&a_3&\cdots&a_n\\a_1&1+a_2&a_3&\cdots&a_n\\a_1&a_2&1+a_3&\cdots&a_n\\\vdots&\vdots&\vdots&&\vdots\\a_1&a_2&a_3&\cdots&1+a_n\end{vmatrix}$$</div>`,
            say: "Chào em. Đây là video giải bài bảy trong giáo trình chương năm. Đề yêu cầu tính một định thức cấp n bằng cách phân tích thành tổng. Định thức này có số một cộng a i ở đường chéo, và mọi ô khác trong cột j đều bằng a j. Nghĩa là cột một là một cộng a một, rồi a một, a một, cứ thế; cột hai có a hai ở mọi dòng, trừ ô đường chéo là một cộng a hai; và tương tự các cột còn lại." },
          { html: R`<div class="chips"><span class="chip c1">Cấp $n$, ô $(i,j)$ $=\delta_{ij}+a_j$</span><span class="chip c2">Cột $j$ $=e_j+a_j\mathbf1$</span><span class="chip c3">Mọi dòng có cùng tổng $1+a_1+\cdots+a_n$</span></div><div class="callout">Đề ghi rõ: <b>“bằng cách phân tích thành tổng”</b> ⇒ phải dùng tính chất (D1)(D2).</div>`,
            say: "Thầy gạch chân ba điều. Một: ô dòng i cột j bằng a j, cộng thêm một nếu i bằng j. Hai: cột thứ j chính là vectơ e j, tức vectơ có số một ở vị trí j còn lại bằng không, cộng với a j nhân vectơ toàn số một. Ba: cộng các phần tử của một dòng bất kỳ ta luôn được một cộng a một cộng đến a n, nên mọi dòng có cùng tổng. Điều quan trọng nhất: đề ghi rõ phải làm bằng cách phân tích thành tổng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8 và bốn cách", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8 — Định thức cấp $n$</span><b>Khi nào:</b> đường chéo “$1+a_i$”, ba đường chéo, lũy thừa $x_i^k$ (Bài 7, 8).<br>① <b>Cộng tất cả cột vào một cột</b> (hoặc trừ một dòng cho các dòng) để có nhân tử chung / nhiều số 0.<br>② Truy hồi. ③ Vandermonde.</div>`,
            say: "Nhận diện. Bài này thuộc dạng tám, định thức cấp n, với mấy cấu trúc quen thuộc: đường chéo một cộng a i như bài này, định thức ba đường chéo, hay định thức lũy thừa Vandermonde. Mẹo đầu tiên của dạng này là cộng tất cả các cột vào một cột, hoặc trừ một dòng cho các dòng khác, để xuất hiện nhân tử chung hoặc nhiều số không. Mẹo thứ hai là truy hồi, và thứ ba là Vandermonde." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: phân tích thành tổng — Ch. V §2.2</span><span class="chip c2">Cách 2: cộng mọi cột vào cột 1 — Ch. V §3.1</span><span class="chip c3">Cách 3: thử $n=1,2$ để kiểm</span><span class="chip c4">Cách 4: $\det(I+u\,{}^tv)$ — ngoài giáo trình</span></div>`,
            say: "Bài này giải được bằng bốn cách. Cách một: phân tích thành tổng bằng D một và D hai. Đây là cách bắt buộc nếu đề yêu cầu như bài này. Cách hai: cộng mọi cột vào cột một, rồi biến đổi về tam giác. Cách ba: thử với n bằng một, hai để kiểm. Cách bốn: công thức định thức của ma trận đơn vị cộng ma trận hạng một. Cách bốn nằm ngoài giáo trình, thầy chỉ nêu để em kiểm đáp số chứ không dùng khi thi." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận dạng</span>• Cột $j$ chỉ khác $a_j\mathbf1$ ở ô $(j,j)$ — thêm đúng một số $1$.<br>• <b>Mọi dòng có cùng tổng</b> ⇒ gợi ý cộng mọi cột vào cột 1.<br>• Đề chữ “phân tích thành tổng” ⇒ Cách 1.</div>`,
            say: "Dấu hiệu nhận dạng. Một: mỗi cột j là vectơ a j nhân vectơ toàn một, cộng thêm đúng một số một ở ô đường chéo. Hai: mọi dòng đều có cùng tổng, và dấu hiệu này gợi ý ngay việc cộng mọi cột vào cột một. Ba: nếu đề nói rõ phân tích thành tổng thì em phải làm theo cách một. Nếu đề chỉ ghi tính định thức thì em có thể chọn cách nhanh nhất là cách hai." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho bốn cách", scenes: [
        { title: "Đa tuyến tính và hệ quả", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — (D1)(D2) tuyến tính từng cột</span>(D1) cột là tổng ⇒ tách thành tổng hai định thức:<br>$$\det(\dots,b+c,\dots)=\det(\dots,b,\dots)+\det(\dots,c,\dots)$$ (D2) đưa hằng số ra ngoài: $\det(\dots,\alpha b,\dots)=\alpha\det(\dots,b,\dots)$. Các cột còn lại giữ nguyên.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục hai chấm hai, tính chất D một và D hai: định thức tuyến tính theo từng cột. Nếu một cột là tổng của hai vectơ thì định thức bằng tổng hai định thức, mỗi cái thay cột đó bằng một vectơ, các cột còn lại giữ nguyên. Nếu một cột có thừa số anpha thì đưa anpha ra ngoài. Hai tính chất này cho ta tách một định thức thành nhiều định thức nhỏ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — Hệ quả 2 và (D4)</span>• Hai cột (dòng) <b>tỉ lệ</b> (kể cả bằng nhau) ⇒ $\det=0$.<br>• $\det(e_1,\dots,e_n)=\det I_n=1$.</div>`,
            say: "Lý thuyết thứ hai, hệ quả hai và tính chất D bốn. Nếu định thức có hai cột tỉ lệ, kể cả hai cột bằng nhau, thì định thức bằng không. Và định thức của ma trận đơn vị, các cột là e một, e hai, đến e n, bằng một. Hệ quả hai sẽ giúp ta loại bỏ gần hết các định thức khi tách tổng, vì hầu hết chúng có hai cột cùng là vectơ toàn một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V Hệ quả 3 và §3.1</span>Cộng vào một cột (dòng) bội của cột (dòng) khác: <b>$\det$ không đổi</b>. Ma trận tam giác: $\det=$ tích đường chéo (ví dụ 1.5b).</div>`,
            say: "Lý thuyết thứ ba, hệ quả ba và mục ba chấm một. Cộng vào một cột bội của các cột khác thì định thức không đổi. Và định thức của ma trận tam giác bằng tích các phần tử trên đường chéo. Hai kiến thức này dùng trong cách hai, và cũng dùng để chứng minh một bước nhỏ của cách một, là định thức có một cột toàn số một và các cột còn lại là e i bằng một." },
          { html: R`<div class="box def"><span class="lbl">Ch. V ví dụ 1.5a (Cách 3)</span>$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$; cấp 3: Sarrus.</div><div class="box warn"><span class="lbl">Cách 4 — NGOÀI giáo trình</span>Với $u,v$ là vectơ cột: $\det(I+u\,{}^tv)=1+{}^tv\,u$. Chỉ dùng để <b>kiểm</b>, không dùng khi thi.</div>`,
            say: "Lý thuyết thứ tư. Định thức cấp hai bằng a d trừ b c, và cấp ba tính bằng Sarrus, dùng cho cách ba. Cuối cùng là cách bốn: với u và v là hai vectơ cột, định thức của ma trận đơn vị cộng u nhân v chuyển vị bằng một cộng v chuyển vị nhân u. Công thức này không có trong giáo trình, nên em chỉ dùng để kiểm đáp số, đừng viết nó vào bài làm, vì nếu dùng em phải tự chứng minh." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Phân tích thành tổng (đề yêu cầu)", title: "Tách bằng (D1)(D2): minh họa n = 2, 3 rồi tổng quát (≈ 5 phút)", scenes: [
        { title: "Minh họa với n = 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=2$: viết mỗi cột dưới dạng $e_j+a_j\mathbf1$, tách thành các định thức nhỏ và tính từng định thức.</div>`,
            say: "Cách một, cách bắt buộc khi đề yêu cầu phân tích thành tổng. Em hãy dừng video và thử làm theo cách này. Trước hết làm với n bằng hai: viết mỗi cột dưới dạng e j cộng a j nhân vectơ toàn một, dùng D một, D hai để tách thành bốn định thức nhỏ, rồi tính từng định thức. Sau đó mới đoán xem với n tổng quát sẽ ra gì.", wait: 120 },
          { html: R`$$\begin{vmatrix}1+a_1&a_2\\a_1&1+a_2\end{vmatrix},\quad c_1=\begin{pmatrix}1\\0\end{pmatrix}+a_1\begin{pmatrix}1\\1\end{pmatrix},\ c_2=\begin{pmatrix}0\\1\end{pmatrix}+a_2\begin{pmatrix}1\\1\end{pmatrix}$$`,
            say: "Với n bằng hai, định thức là một cộng a một, a hai, rồi a một, một cộng a hai. Cột một là một cộng a một và a một. Tách ra được một, không cộng a một nhân một, một. Cột hai là a hai và một cộng a hai, tách ra được không, một cộng a hai nhân một, một. Như vậy cột j đúng là e j cộng a j nhân vectơ toàn số một. Ta sẽ tách cột một trước, rồi tách cột hai." },
          { html: R`$$\det(c_1,c_2)=\det(e_1,e_2)+a_2\det(e_1,\mathbf1)+a_1\det(\mathbf1,e_2)+a_1a_2\det(\mathbf1,\mathbf1)$$<div class="callout">Hai cột, mỗi cột 2 lựa chọn ⇒ $2^2=4$ định thức.</div>`,
            say: "Dùng D một để tách mỗi cột thành hai số hạng, rồi D hai đưa hệ số a j ra ngoài. Mỗi cột có hai lựa chọn: lấy e j hoặc lấy a j nhân vectơ toàn một. Hai cột nên có hai mũ hai, bằng bốn định thức. Đó là: e một e hai; a hai nhân e một, vectơ một; a một nhân vectơ một, e hai; và a một a hai nhân vectơ một, vectơ một." },
          { html: R`<div class="step"><b class="n">B1</b><span>$\det(e_1,e_2)=\begin{vmatrix}1&0\\0&1\end{vmatrix}=1$</span></div><div class="step"><b class="n">B2</b><span>$\det(\mathbf1,\mathbf1)=\begin{vmatrix}1&1\\1&1\end{vmatrix}=0$ (hai cột bằng nhau)</span></div>`,
            say: "Tính từng định thức. Định thức thứ nhất là ma trận đơn vị cấp hai, bằng một. Định thức thứ tư có hai cột bằng nhau, đều là vectơ toàn số một, nên bằng không theo hệ quả hai. Cũng có thể kiểm bằng a d trừ b c: một nhân một trừ một nhân một bằng không. Số hạng chứa a một nhân a hai biến mất, rất quan trọng cho lập luận tổng quát." },
          { html: R`<div class="step"><b class="n">B3</b><span>$\det(\mathbf1,e_2)=\begin{vmatrix}1&0\\1&1\end{vmatrix}=1$</span></div><div class="step"><b class="n">B4</b><span>$\det(e_1,\mathbf1)=\begin{vmatrix}1&1\\0&1\end{vmatrix}=1$</span></div>$$\det=1+a_1+a_2+0=1+a_1+a_2$$`,
            say: "Hai định thức còn lại. Định thức với cột một là vectơ toàn một và cột hai là e hai: một, không, một, một, bằng một nhân một trừ không nhân một, bằng một. Định thức với cột một là e một và cột hai là vectơ toàn một: một, một, không, một, cũng bằng một. Cộng lại: một cộng a một nhân một, cộng a hai nhân một, cộng không. Kết quả là một cộng a một cộng a hai." }
        ]},
        { title: "Minh họa với n = 3: liệt kê 8 định thức", kind: "practice", steps: [
          { html: R`<div class="callout">$n=3$: $c_j=e_j+a_j\mathbf1$ ⇒ $2^3=8$ định thức, chia theo <b>số cột chọn $\mathbf1$</b>.</div><table class="mini"><tr><td><b>Số cột chọn $\mathbf1$</b></td><td><b>Số định thức</b></td><td><b>Ví dụ</b></td></tr><tr><td>0</td><td>1</td><td>$\det(e_1,e_2,e_3)$</td></tr><tr><td>1</td><td>3</td><td>$a_2\det(e_1,\mathbf1,e_3)$</td></tr><tr><td>2</td><td>3</td><td>$a_1a_2\det(\mathbf1,\mathbf1,e_3)$</td></tr><tr><td>3</td><td>1</td><td>$a_1a_2a_3\det(\mathbf1,\mathbf1,\mathbf1)$</td></tr></table>`,
            say: "Bây giờ n bằng ba, ta liệt kê cho kỹ. Mỗi cột có hai lựa chọn nên có tám định thức. Ta chia theo số cột mà ta chọn là vectơ toàn một. Không cột nào: một định thức là e một, e hai, e ba. Đúng một cột: ba định thức, ví dụ cột hai là vectơ một, còn lại là e một và e ba. Đúng hai cột: ba định thức. Cả ba cột: một định thức. Tổng một cộng ba cộng ba cộng một bằng tám." },
          { html: R`<div class="box sum"><span class="lbl">Loại bỏ</span>Chọn $\mathbf1$ ở <b>từ hai cột trở lên</b> ⇒ hai cột bằng nhau ⇒ $\det=0$ (Hệ quả 2). Còn lại $1+3=4$ định thức.</div><div class="callout">Vì sao: nếu cột $j$ và $k$ đều là $\mathbf1$ thì hai cột này <b>bằng nhau</b>.</div>`,
            say: "Bây giờ loại bỏ. Nếu ta chọn vectơ toàn số một ở từ hai cột trở lên thì định thức có hai cột đều là vectơ toàn một, tức hai cột bằng nhau, nên bằng không theo hệ quả hai. Vậy trong tám định thức, ba định thức loại hai cột và một định thức loại ba cột, tổng bốn định thức bằng không. Chỉ còn bốn định thức: một định thức không chọn cột nào, và ba định thức chọn đúng một cột." },
          { html: R`<div class="step"><b class="n">B1</b><span>Không chọn cột nào: $\det(e_1,e_2,e_3)=1$</span></div><div class="step"><b class="n">B2</b><span>Chọn cột 2: $\det(e_1,\mathbf1,e_3)=\begin{vmatrix}1&1&0\\0&1&0\\0&1&1\end{vmatrix}$</span></div>`,
            say: "Bốn định thức còn lại. Không chọn cột nào: ma trận đơn vị cấp ba, bằng một. Chọn đúng cột hai, ta có ma trận với cột một là e một, cột hai toàn số một, cột ba là e ba. Đó là các dòng một, một, không; không, một, không; không, một, một. Ta sẽ tính định thức này bằng một biến đổi cột để thấy cách làm cho trường hợp tổng quát." },
          { html: R`<div class="step"><b class="n">B3</b><span>$C_2\to C_2-C_1-C_3$</span></div>$$\begin{vmatrix}1&1&0\\0&1&0\\0&1&1\end{vmatrix}=\begin{vmatrix}1&0&0\\0&1&0\\0&0&1\end{vmatrix}=1$$`,
            say: "Trừ cột một và cột ba khỏi cột hai. Cột hai ban đầu là một, một, một. Trừ cột một là một, không, không và trừ cột ba là không, không, một. Một trừ một trừ không bằng không. Một trừ không trừ không bằng một. Một trừ không trừ một bằng không. Cột hai mới chính là e hai. Phép biến đổi này không đổi định thức, kết quả là ma trận đơn vị, định thức bằng một." },
          { html: R`<div class="box sum"><span class="lbl">Cộng lại ($n=3$)</span>$$\det=1+a_1\cdot1+a_2\cdot1+a_3\cdot1=1+a_1+a_2+a_3$$</div><div class="callout">Hai định thức chọn cột 1, cột 3 tính tương tự (tam giác) cũng bằng $1$.</div>`,
            say: "Hai định thức chọn cột một và chọn cột ba tính tương tự, mỗi cái cũng bằng một; chúng đã là ma trận tam giác nên chỉ cần lấy tích đường chéo toàn một. Cộng lại: một cộng a một nhân một, cộng a hai nhân một, cộng a ba nhân một. Kết quả là một cộng a một cộng a hai cộng a ba. Như vậy ta đã dự đoán kết quả tổng quát: một cộng tổng các a i." }
        ]},
        { title: "Tổng quát cho n bất kỳ", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B1</b><span>Cột $j$ $=e_j+a_j\mathbf1$; tách bằng (D1)(D2): $2^n$ định thức.</span></div><div class="step"><b class="n">B2</b><span>Chọn $\mathbf1$ ở $\ge2$ cột ⇒ hai cột bằng nhau ⇒ $0$.</span></div>`,
            say: "Làm cho n bất kỳ. Bước một: cột j bằng e j cộng a j nhân vectơ toàn một. Dùng D một và D hai tách theo từng cột, được hai mũ n định thức, mỗi định thức ứng với một cách chọn e j hoặc a j nhân vectơ một cho từng cột. Bước hai: các định thức chọn vectơ một ở từ hai cột trở lên có hai cột bằng nhau nên bằng không, đúng như ta đã thấy với n bằng ba." },
          { html: R`<div class="box sum"><span class="lbl">Còn lại $1+n$ định thức</span>• Không chọn cột nào: $\det(e_1,\dots,e_n)=1$.<br>• Chọn đúng cột $j$: $a_j\det(e_1,\dots,\underset{j}{\mathbf1},\dots,e_n)$.</div>`,
            say: "Bước ba. Còn lại một cộng n định thức. Một định thức không chọn cột nào, là ma trận đơn vị, bằng một. Và n định thức, mỗi cái chọn đúng một cột j làm a j nhân vectơ toàn số một, các cột khác là e i. Định thức ấy bằng a j nhân với định thức của ma trận đơn vị trong đó cột j được thay bằng vectơ toàn số một." },
          { html: R`$$C_j\to C_j-\sum_{i\ne j}C_i:\quad\mathbf1-\sum_{i\ne j}e_i=e_j$$<div class="callout">⇒ $\det(e_1,\dots,\mathbf1,\dots,e_n)=\det I=1$ (biến đổi 3 không đổi $\det$).</div>`,
            say: "Bước bốn. Định thức với vectơ toàn số một ở cột j và e i ở các cột còn lại bằng bao nhiêu? Lấy cột j trừ đi tất cả các cột khác. Vectơ toàn số một trừ tổng các e i với i khác j chính là e j, vì mỗi vị trí khác j bị trừ một đơn vị còn vị trí j giữ nguyên số một. Đó là biến đổi loại ba, không đổi định thức, kết quả là ma trận đơn vị, nên định thức bằng một." },
          { html: R`$$\det=1+a_1\cdot1+a_2\cdot1+\cdots+a_n\cdot1=1+a_1+\cdots+a_n$$<div class="box sum"><span class="lbl">Đáp số</span>$1+a_1+a_2+\cdots+a_n$</div>`,
            say: "Bước năm. Cộng tất cả lại: một cộng a một cộng a hai, cứ thế đến a n, mỗi số a j đều nhân với một. Vậy định thức bằng một cộng a một cộng a hai cộng đến a n. Cách một bám sát yêu cầu của đề, mất khoảng năm phút nhưng rất chắc chắn, và đây là cách em phải trình bày nếu đề ghi rõ là phân tích thành tổng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Cộng mọi cột vào cột 1", title: "Mọi dòng cùng tổng (≈ 2 phút)", scenes: [
        { title: "Cộng cột rồi đưa nhân tử ra ngoài", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính tổng các phần tử của mỗi dòng. Cộng mọi cột vào cột 1, đưa nhân tử chung ra, rồi đưa về tam giác.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này: tính tổng các phần tử của từng dòng; rồi cộng tất cả các cột vào cột một; đưa nhân tử chung của cột một ra ngoài; rồi đưa phần còn lại về dạng tam giác. Em hãy xem cách này nhanh hơn cách một bao nhiêu.", wait: 90 },
          { html: R`<div class="callout">Dòng $i$: $\sum_{j}(\delta_{ij}+a_j)=1+a_1+\cdots+a_n$. Đặt $s=a_1+\cdots+a_n$ ⇒ <b>mọi dòng có tổng $1+s$</b>.</div>$$\begin{pmatrix}1+a_1&a_2&a_3\\a_1&1+a_2&a_3\\a_1&a_2&1+a_3\end{pmatrix}\ (n=3)$$`,
            say: "Trước hết, nhìn n bằng ba. Dòng một: một cộng a một, cộng a hai, cộng a ba. Dòng hai: a một, cộng một cộng a hai, cộng a ba. Dòng ba cũng vậy. Cả ba dòng đều cho tổng một cộng a một cộng a hai cộng a ba. Tổng quát, dòng i có đúng một số một thêm vào, nên tổng là một cộng s, với s bằng a một cộng đến a n. Mọi dòng có cùng tổng, đó là dấu hiệu để cộng mọi cột vào một cột." },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_1\to C_1+C_2+\cdots+C_n$ (không đổi $\det$)</span></div>$$\begin{vmatrix}1+s&a_2&a_3&\cdots&a_n\\1+s&1+a_2&a_3&\cdots&a_n\\1+s&a_2&1+a_3&\cdots&a_n\\\vdots&\vdots&\vdots&&\vdots\\1+s&a_2&a_3&\cdots&1+a_n\end{vmatrix}$$`,
            say: "Bước một. Cộng tất cả các cột vào cột một. Cột một mới có phần tử ở dòng i bằng tổng của dòng i, tức là một cộng s ở mọi dòng. Các cột từ hai trở đi giữ nguyên. Đây là cộng vào một cột các cột khác, nên theo hệ quả ba định thức không đổi. Bây giờ cột một có toàn số một cộng s." },
          { html: R`<div class="step"><b class="n">B2</b><span>(D2): đưa $(1+s)$ ra khỏi cột 1</span></div>$$\det=(1+s)\begin{vmatrix}1&a_2&a_3&\cdots&a_n\\1&1+a_2&a_3&\cdots&a_n\\1&a_2&1+a_3&\cdots&a_n\\\vdots&\vdots&\vdots&&\vdots\\1&a_2&a_3&\cdots&1+a_n\end{vmatrix}$$`,
            say: "Bước hai. Dùng D hai, đưa thừa số một cộng s ra khỏi cột một. Cột một còn toàn số một. Lưu ý quan trọng: ta chỉ đưa ra ngoài chứ không chia, nên phép này đúng cả khi một cộng s bằng không, lúc đó định thức bằng không và công thức vẫn đúng. Em không cần xét riêng trường hợp này." },
          { html: R`<div class="step"><b class="n">B3</b><span>$D_i\to D_i-D_1$ ($i\ge2$): ô $(i,j)$ thành $\delta_{ij}-\delta_{1j}$</span></div><div class="callout">Dòng 2 ($n=3$): $(1-1,\ 1+a_2-a_2,\ a_3-a_3)=(0,1,0)$.<br>Dòng 3: $(1-1,\ a_2-a_2,\ 1+a_3-a_3)=(0,0,1)$.</div>`,
            say: "Bước ba. Lấy mỗi dòng i từ hai trở đi trừ đi dòng một. Làm với n bằng ba cho cụ thể. Dòng hai trừ dòng một: một trừ một bằng không; một cộng a hai trừ a hai bằng một; a ba trừ a ba bằng không. Dòng hai mới là không, một, không. Dòng ba trừ dòng một: một trừ một bằng không; a hai trừ a hai bằng không; một cộng a ba trừ a ba bằng một. Dòng ba mới là không, không, một. Các số a j đều triệt tiêu." },
          { html: R`$$\det=(1+s)\begin{vmatrix}1&a_2&a_3&\cdots&a_n\\0&1&0&\cdots&0\\0&0&1&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\0&0&0&\cdots&1\end{vmatrix}=(1+s)\cdot1$$<div class="box sum"><span class="lbl">Đáp số</span>$1+a_1+\cdots+a_n$</div>`,
            say: "Tổng quát, dòng i từ hai trở đi trở thành e i: số một ở vị trí i, còn lại bằng không. Ma trận nhận được là tam giác trên với đường chéo toàn số một, nên định thức bằng một. Vậy định thức ban đầu bằng một cộng s nhân một, tức một cộng a một cộng đến a n. Cách hai chỉ mất khoảng hai phút, nhanh hơn cách một hơn hai lần, và cho cùng đáp số." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Thử n = 1, 2 (để kiểm)", title: "Đoán và kiểm tra đáp số trong 1 phút", scenes: [
        { title: "Thử n = 1, 2 và một ví dụ số n = 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính trực tiếp khi $n=1$, $n=2$, rồi khi $n=3$ với $a_1=1,a_2=2,a_3=3$. So với $1+a_1+\cdots+a_n$.</div>`,
            say: "Cách ba, chỉ để kiểm tra. Em hãy dừng video và thử làm theo cách này: tính định thức khi n bằng một, n bằng hai, và khi n bằng ba với các số cụ thể a một bằng một, a hai bằng hai, a ba bằng ba. Sau đó so sánh với đáp số một cộng a một cộng đến a n.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$n=1$: $|1+a_1|=1+a_1$ ✔</span></div><div class="step"><b class="n">B2</b><span>$n=2$:</span></div>$$\begin{vmatrix}1+a_1&a_2\\a_1&1+a_2\end{vmatrix}=(1+a_1)(1+a_2)-a_1a_2=1+a_1+a_2$$`,
            say: "Khi n bằng một, định thức chỉ có một phần tử là một cộng a một, đúng bằng một cộng a một. Khi n bằng hai, dùng công thức a d trừ b c: một cộng a một nhân một cộng a hai, trừ a hai nhân a một. Khai triển tích: một cộng a một cộng a hai cộng a một a hai. Trừ đi a một a hai còn lại một cộng a một cộng a hai. Khớp với đáp số." },
          { html: R`<div class="callout">$n=3$, $a=(1,2,3)$: $\begin{vmatrix}2&2&3\\1&3&3\\1&2&4\end{vmatrix}$.<br>Xuôi: $2\cdot3\cdot4+2\cdot3\cdot1+3\cdot1\cdot2=24+6+6=36$.<br>Ngược: $3\cdot3\cdot1+2\cdot3\cdot2+2\cdot1\cdot4=9+12+8=29$.</div>$$36-29=7=1+1+2+3\ \checkmark$$`,
            say: "Khi n bằng ba với a bằng một, hai, ba, định thức là hai, hai, ba; một, ba, ba; một, hai, bốn. Dùng Sarrus. Ba tích xuôi: hai nhân ba nhân bốn bằng hai mươi bốn; hai nhân ba nhân một bằng sáu; ba nhân một nhân hai bằng sáu; tổng ba mươi sáu. Ba tích ngược: ba nhân ba nhân một bằng chín; hai nhân ba nhân hai bằng mười hai; hai nhân một nhân bốn bằng tám; tổng hai mươi chín. Ba mươi sáu trừ hai mươi chín bằng bảy, đúng bằng một cộng một cộng hai cộng ba." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý</span>Thử vài giá trị chỉ <b>kiểm tra</b>, không phải chứng minh cho mọi $n$ — trên giấy thi vẫn phải làm Cách 1 hoặc Cách 2.</div>`,
            say: "Em nhớ: cách ba chỉ dùng để kiểm tra. Thử với n bằng một, hai, ba cho thấy đáp số là đúng, nhưng chưa chứng minh được cho mọi n. Trên bài thi, em vẫn phải trình bày bằng cách một hoặc cách hai. Tuy nhiên, thử n bằng hai chỉ mất mười giây và bắt được rất nhiều lỗi dấu hoặc lỗi sót số hạng, nên em hãy luôn làm bước này để yên tâm." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Công thức det(I + u·ᵗv) (ngoài giáo trình)", title: "Chỉ để kiểm, không dùng khi thi (≈ 20 giây)", scenes: [
        { title: "Ma trận hạng một cộng ma trận đơn vị", kind: "concept", steps: [
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình</span>Cách này <b>không</b> có trong chương V. Em chỉ nên dùng để <b>kiểm đáp số</b>; nếu dùng khi thi phải tự chứng minh công thức.</div><div class="box q"><span class="lbl">Em tự làm trước</span>Viết ma trận dưới dạng $I+u\,{}^tv$ với $u=\mathbf1$ và $v=a$.</div>`,
            say: "Cách bốn. Trước hết lưu ý: cách này nằm ngoài giáo trình, em dùng để kiểm đáp số chứ không dùng khi thi. Em hãy dừng video và thử viết ma trận dưới dạng ma trận đơn vị cộng u nhân v chuyển vị, với u là vectơ cột toàn số một, v là vectơ cột các số a một đến a n.", wait: 60 },
          { html: R`$$\begin{pmatrix}1&&\\&\ddots&\\&&1\end{pmatrix}+\begin{pmatrix}1\\\vdots\\1\end{pmatrix}\begin{pmatrix}a_1&\cdots&a_n\end{pmatrix}$$<div class="callout">Ô $(i,j)$ của $u\,{}^tv$ là $1\cdot a_j$ ⇒ ma trận $=I+\mathbf1\,{}^ta$. ✔</div>`,
            say: "Ma trận nhân dòng và cột: vectơ cột toàn số một nhân với dòng a một, đến a n, cho ma trận mà mọi dòng đều là a một, a hai, đến a n. Ô dòng i cột j bằng một nhân a j, bằng a j. Cộng thêm ma trận đơn vị vào, ta được đúng ma trận trong đề: ô đường chéo là một cộng a i, ô khác bằng a j. Vậy ma trận đó chính là ma trận đơn vị cộng vectơ một nhân a chuyển vị." },
          { html: R`$$\det(I+u\,{}^tv)=1+{}^tv\,u\ \Rightarrow\ \det=1+{}^ta\,\mathbf1=1+a_1+\cdots+a_n$$<div class="callout">Khớp với Cách 1, 2 trong 20 giây — nhưng đây chỉ là công cụ <b>kiểm</b>.</div>`,
            say: "Áp dụng công thức: định thức bằng một cộng v chuyển vị nhân u. Với v bằng a và u bằng vectơ toàn số một, tích v chuyển vị nhân u là a một nhân một cộng a hai nhân một, đến a n nhân một, tức là tổng các a i. Vậy định thức bằng một cộng a một cộng đến a n, khớp với hai cách trước, chỉ mất khoảng hai mươi giây. Nhưng em nhớ, đây chỉ là công cụ kiểm tra ngoài giáo trình." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Phân tích thành tổng</td><td>Ch. V §2.2</td><td>≈ 5 phút</td><td>đề yêu cầu</td></tr><tr><td>2. Cộng mọi cột vào cột 1</td><td>Ch. V §3.1</td><td>≈ 2 phút</td><td>đề chỉ ghi “tính”</td></tr><tr><td>3. Thử $n=1,2$</td><td>Ch. V 1.5a</td><td>≈ 1 phút</td><td>chỉ để kiểm</td></tr><tr><td>4. $\det(I+u\,{}^tv)$</td><td>ngoài giáo trình</td><td>≈ 20 giây</td><td>chỉ để kiểm</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng D một và D hai của mục hai chấm hai, khoảng năm phút, bắt buộc nếu đề yêu cầu phân tích thành tổng. Cách hai dùng biến đổi cột và ma trận tam giác của mục ba chấm một, khoảng hai phút, nhanh và gọn nhất nếu đề chỉ ghi tính định thức. Cách ba khoảng một phút, cách bốn khoảng hai mươi giây, cả hai chỉ để kiểm tra đáp số." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề ghi “bằng cách phân tích thành tổng” ⇒ <b>bắt buộc Cách 1</b>. Nếu đề chỉ ghi “tính” ⇒ <b>Cách 2</b> (nhanh, gọn nhất). Luôn thử $n=2$.</div>`,
            say: "Cho bài này, quyết định phụ thuộc vào câu chữ của đề. Đề ghi bằng cách phân tích thành tổng, như bài bảy, thì em phải làm cách một, vì làm cách khác có thể bị trừ điểm do không theo yêu cầu. Nếu đề chỉ ghi là tính định thức thì dùng cách hai: hai phút là xong. Và dù chọn cách nào, em hãy dành mười giây thử n bằng hai để kiểm tra." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① <b>Các dòng có cùng tổng</b> ⇒ cộng mọi cột vào một cột.<br>② Đề yêu cầu “phân tích thành tổng” ⇒ viết mỗi cột thành tổng, tách bằng (D1)(D2), bỏ các định thức có hai cột tỉ lệ.<br>③ Thử $n=2$ để kiểm.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: nếu các dòng có cùng tổng, cộng tất cả các cột vào một cột, đưa nhân tử chung ra, rồi khử. Hai: nếu đề yêu cầu phân tích thành tổng, viết mỗi cột thành tổng của hai vectơ, tách bằng D một, D hai, rồi bỏ đi những định thức có hai cột tỉ lệ. Ba: thử với n bằng hai. Quy tắc này dùng được cho nhiều định thức có dạng đường chéo cộng một ma trận hạng một." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Dấu hiệu nhìn nhanh</span><b>Các dòng có cùng tổng</b> ⇒ cộng mọi cột vào một cột. Ở bài này, cộng ra $1+a_1+\cdots+a_n$ ở <b>mọi</b> dòng.</div>`,
            say: "Mẹo nhìn nhanh. Khi gặp một định thức cấp n mà các dòng có cùng tổng, em hãy cộng tất cả các cột vào một cột. Ở bài này, mọi dòng đều cho tổng một cộng a một cộng đến a n, nên cột đầu trở thành cột có nhân tử chung, đưa ra ngoài là xong. Em cũng có thể làm tương tự với các cột có cùng tổng, khi đó cộng mọi dòng vào một dòng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>$n=2$: $(1+a_1)(1+a_2)-a_1a_2=1+a_1+a_2$ ✔<br>Hoặc cho $a_j=0$ với mọi $j$: định thức là $\det I=1$ ✔</div>`,
            say: "Thử lại trong mười giây. Cách thứ nhất: thay n bằng hai và dùng a d trừ b c, được một cộng a một cộng a hai. Cách thứ hai: cho mọi a j bằng không, định thức trở thành ma trận đơn vị, bằng một, và đáp số một cộng tổng các a j cũng bằng một. Nếu đáp số em nhận được cho kết quả khác một khi a j bằng không thì chắc chắn có lỗi, ví dụ viết tích của một cộng a i." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Điểm mấu chốt của Cách 1</span>$\det(e_1,\dots,\mathbf1,\dots,e_n)$: trừ các cột $e_i$ khỏi cột $\mathbf1$ ⇒ cột $e_j$ ⇒ bằng $\det I=1$.</div>`,
            say: "Điểm mấu chốt cần nhớ của cách một. Định thức có cột j là vectơ toàn số một và các cột còn lại là e i, luôn bằng một. Lý do: trừ các cột e i khỏi cột j ta được cột e j, rồi ma trận trở thành ma trận đơn vị. Nhờ đó mỗi số hạng chọn đúng một cột cho ra đúng a j, và em không phải tính n định thức khác nhau." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — nhân đường chéo</span>Đáp số <b>không phải</b> $\prod(1+a_i)$ — định thức không tam giác. Với $n=2$: $(1+a_1)(1+a_2)-a_1a_2$, số hạng $a_1a_2$ <b>triệt tiêu</b>.</div>`,
            say: "Bẫy thứ nhất, và là lỗi rất hay gặp: nhân các phần tử trên đường chéo, viết đáp số là tích của một cộng a i. Ma trận này không phải ma trận tam giác nên không được làm như vậy. Với n bằng hai, tích đường chéo là một cộng a một nhân một cộng a hai, còn thiếu số hạng trừ a một a hai. Số hạng a một a hai triệt tiêu nhau, nên đáp số chỉ còn là tổng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — sót số hạng khi tách</span>Tách $n$ cột cho $2^n$ định thức. Đừng bỏ sót; lập bảng theo <b>số cột chọn $\mathbf1$</b>: 0 cột ⇒ 1; đúng 1 cột ⇒ $a_j$; $\ge2$ cột ⇒ 0.</div>`,
            say: "Bẫy thứ hai: sót số hạng khi tách. Tách n cột cho hai mũ n định thức. Em nên lập bảng theo số cột chọn vectơ toàn số một. Không chọn cột nào cho một. Đúng một cột j cho a j. Từ hai cột trở lên cho không. Khi lập bảng như vậy, em kiểm được tổng số định thức, và biết chắc không bỏ sót hoặc nhầm hệ số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — chia cho $1+s$</span>Chỉ <b>đưa $1+s$ ra ngoài</b> (D2), không chia — nên đúng cả khi $1+s=0$.</div>`,
            say: "Bẫy thứ ba, thuộc cách hai. Khi cột một có toàn số một cộng s, em đưa một cộng s ra ngoài dấu định thức, theo D hai. Đây là phép đưa thừa số ra, không phải phép chia, nên không cần điều kiện một cộng s khác không. Nếu một cộng s bằng không thì định thức bằng không và công thức vẫn đúng. Đừng viết thêm một trường hợp không cần thiết, vì sẽ làm bài làm dài và dễ sai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 7", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$1+a_1+a_2+\cdots+a_n$$</div><div class="callout">Cách 1: cột $j=e_j+a_j\mathbf1$ ⇒ $2^n$ định thức; chỉ $\det I=1$ và $n$ định thức bằng $a_j$ còn lại. Cách 2: cộng mọi cột vào cột 1.</div>`,
            say: "Tóm tắt bài bảy. Đáp số: một cộng a một cộng a hai cộng đến a n. Cách một: viết mỗi cột là e j cộng a j nhân vectơ toàn một, tách thành hai mũ n định thức, những cái có từ hai cột vectơ một trở lên bằng không, còn lại định thức đơn vị bằng một và n định thức bằng a j. Cách hai: cộng mọi cột vào cột một, đưa nhân tử một cộng s ra, rồi trừ dòng một cho các dòng còn lại." },
          { html: R`<div class="callout">🎯 Đề thi: đề yêu cầu “phân tích thành tổng” ⇒ Cách 1; chỉ “tính” ⇒ Cách 2 (các dòng cùng tổng); kiểm bằng $n=2$.</div>`,
            say: "Chiến lược thi. Đọc kỹ đề: nếu ghi phân tích thành tổng thì làm cách một, nếu chỉ ghi tính thì làm cách hai. Nhìn xem các dòng có cùng tổng hay không để chọn việc cộng cột. Luôn thử n bằng hai để kiểm. Video tiếp theo là bài tám, trọn hai định thức, trong đó có định thức cấp n cộng một mà mọi dòng, trừ dòng đầu, đều có tổng bằng không, một trường hợp đẹp của quy tắc cộng mọi cột vào một cột." }
        ]}
      ]}
    ]
  };
})();
