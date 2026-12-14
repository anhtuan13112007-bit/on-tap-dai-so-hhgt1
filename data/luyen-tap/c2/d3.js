/* Video giải bài — Chương 2, d3: Dạng 3 — ví dụ mẫu (tính chất phép nhân: không giao hoán, ước của 0, phản ví dụ, đúng/sai) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d3"] = {
    id: "g-d3", title: "Dạng 3 — Tính chất phép nhân ma trận: tìm phản ví dụ và làm câu đúng/sai (ví dụ mẫu A khác O mà A bình phương bằng O)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 3</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm ma trận $A\neq O$ cấp 2 sao cho $A^2=O$.</div>`,
            say: "Chào em. Đây là video ví dụ mẫu của dạng ba, tính chất phép nhân ma trận. Dạng này gồm những câu như: tìm một ví dụ, đúng hay sai, và chứng minh một mệnh đề là sai. Ví dụ mẫu hỏi: tìm một ma trận A cấp hai, A khác ma trận không, mà bình phương của A lại bằng ma trận không. Thầy sẽ làm thật chậm, và em hãy dừng video để tự thử ở những chỗ thầy nhắc." },
          { html: R`<div class="chips"><span class="chip c1">$A\neq O$: có ít nhất một phần tử khác 0</span><span class="chip c2">$A^2=A\cdot A=O$</span><span class="chip c3">Cấp 2, chỉ cần MỘT ví dụ</span></div><div class="callout">Với số thực: $x^2=0\Rightarrow x=0$. Với ma trận luật này <b>không còn đúng</b> — ta phải tìm một <b>phản ví dụ</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: A phải khác ma trận không, nghĩa là có ít nhất một phần tử khác không. Hai: A nhân A phải bằng ma trận không. Ba: đề chỉ cần một ví dụ, không cần tìm tất cả. Với số thực, x bình phương bằng không thì x bằng không. Đề đang hỏi luật quen thuộc đó còn đúng với ma trận hay không. Câu trả lời là không, và ta cần tìm một phản ví dụ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 trông như thế nào?", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu của Dạng 3</span>• “Tìm ví dụ” $A\neq O$ mà $A^2=O$; $AB=AC$ mà $B\neq C$.<br>• “Đúng hay sai?” với các hằng đẳng thức $(A+B)(A-B)=A^2-B^2$...<br>• “Với mọi $x$” hoặc “giao hoán với mọi ma trận”.</div>`,
            say: "Nhận diện dạng ba. Dấu hiệu thứ nhất: đề bảo tìm ví dụ, chẳng hạn A khác không mà A bình phương bằng không, hoặc A B bằng A C mà B khác C. Dấu hiệu thứ hai: đề hỏi đúng hay sai cho một hằng đẳng thức quen thuộc như A cộng B nhân A trừ B. Dấu hiệu thứ ba: đề có cụm với mọi x, hoặc tìm ma trận giao hoán với mọi ma trận. Tất cả đều xoay quanh những luật của số thực mà ma trận làm mất." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: thử $E_{12}$ — Ch. II §2.3</span><span class="chip c2">Cách 2: vết 0, định thức 0 — Ch. II Bài 18, Ch. V</span><span class="chip c3">Cách 3: tích cột × dòng $uv$, $vu=0$</span></div>`,
            say: "Ví dụ mẫu của chúng ta giải được bằng ba cách. Cách một: thử ma trận E mười hai, chỉ có một phần tử bằng một, thuộc chương hai mục hai chấm ba. Cách hai: dùng hệ thức bậc hai của ma trận cấp hai ở bài mười tám, với vết bằng không và định thức bằng không, có dùng khái niệm định thức của chương năm. Cách ba: viết A bằng cột nhân dòng, rồi dùng tính kết hợp. Sau đó ta mở rộng sang cách làm câu đúng sai." },
          { html: R`<div class="step"><b class="n">1</b><span>Thử ma trận <b>nhiều số 0</b>, nhất là $E_{ij}$.</span></div><div class="step"><b class="n">2</b><span>Khai triển <b>cẩn thận thứ tự</b>: $(A+B)(A-B)=A^2-AB+BA-B^2$.</span></div><div class="step"><b class="n">3</b><span>“Với mọi $x$” ⇒ thay $x=e_j$ lấy ra từng cột.</span></div>`,
            say: "Ba bước chung của cả dạng. Bước một, khi cần tìm phản ví dụ, hãy thử ma trận có nhiều số không, nhất là các ma trận E i j. Bước hai, khi khai triển, giữ đúng thứ tự vì A B không bằng B A. Bước ba, gặp câu với mọi x thì thay x bằng các cột đơn vị e j để lấy ra từng cột của ma trận. Ta sẽ thấy cả ba bước này ngay bên dưới." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Ma trận E_ij, hệ thức Bài 18, cột × dòng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — ma trận $E_{ij}$</span>$E_{ij}$ chỉ có phần tử dòng $i$ cột $j$ bằng 1, còn lại bằng 0.</div><div class="box thm"><span class="lbl">Quy tắc nhân</span>$E_{ij}E_{kl}=E_{il}$ nếu $j=k$; $E_{ij}E_{kl}=O$ nếu $j\neq k$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai, mục hai chấm ba. Ma trận E i j là ma trận chỉ có phần tử ở dòng i cột j bằng một, còn tất cả phần tử khác bằng không. Quy tắc nhân rất gọn: E i j nhân E k l bằng E i l nếu chỉ số giữa trùng nhau, tức j bằng k. Còn nếu j khác k thì tích bằng ma trận không. Lý do: E i j chỉ có số một ở cột j, E k l chỉ có số một ở dòng k, hai số một chỉ gặp nhau khi j bằng k." },
          { html: R`<div class="chips"><span class="chip c1">$E_{12}E_{21}=E_{11}$ ($j=k=2$)</span><span class="chip c2">$E_{12}E_{12}=O$ ($2\neq1$)</span><span class="chip c3">$E_{11}E_{22}=O$ ($1\neq2$)</span></div>`,
            say: "Ba ví dụ để làm quen. E một hai nhân E hai một: chỉ số giữa cùng là hai, nên kết quả là E một một. E một hai nhân E một hai: chỉ số giữa là hai và một, khác nhau, nên kết quả bằng ma trận không. E một một nhân E hai hai: chỉ số giữa là một và hai, khác nhau, cũng bằng ma trận không. Ví dụ thứ hai chính là lời giải của cách một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 18 · Ch. V — hệ thức bậc hai</span>Với $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$:$$A^2-(a+d)A+(ad-bc)I=O$$ $a+d$ là <b>vết</b>, $ad-bc$ là <b>định thức</b>.</div>`,
            say: "Lý thuyết thứ hai, bài mười tám chương hai, cùng khái niệm định thức cấp hai của chương năm. Với ma trận cấp hai a, b, c, d, ta có A bình phương, trừ a cộng d nhân A, cộng a d trừ b c nhân ma trận đơn vị, bằng ma trận không. Số a cộng d gọi là vết của A, số a d trừ b c là định thức của A. Hệ thức này cho ta biết A bình phương bằng vết nhân A trừ định thức nhân I." },
          { html: R`<div class="box pf"><span class="lbl">Thử phần tử $(1,1)$</span>Phần tử $(1,1)$ của $A^2$ là $a^2+bc$. Vế trái: $$a^2+bc-(a+d)a+(ad-bc)=0$$ ✔ ($a^2-a^2-ad+ad+bc-bc=0$).</div>`,
            say: "Thử nhanh một phần tử để tin hệ thức. Phần tử dòng một cột một của A bình phương là a bình phương cộng b c. Phần tử đó của vế trái là a bình phương cộng b c, trừ a cộng d nhân a, cộng a d trừ b c. Rút gọn: a bình phương trừ a bình phương bằng không, trừ a d cộng a d bằng không, cộng b c trừ b c bằng không. Kết quả bằng không, đúng như hệ thức. Ba phần tử còn lại kiểm tra tương tự." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — tính kết hợp, cột × dòng</span>$u$ là ma trận cột $n\times1$, $v$ là ma trận dòng $1\times n$. Khi đó $vu$ là <b>một số</b>, $uv$ là ma trận $n\times n$ và $$(uv)(uv)=u(vu)v=(vu)\,uv.$$</div>`,
            say: "Lý thuyết thứ ba, chương hai, tính kết hợp của phép nhân. Cho u là ma trận cột, v là ma trận dòng cùng độ dài. Tích v nhân u là dòng nhân cột, ra một số. Tích u nhân v là cột nhân dòng, ra một ma trận vuông. Khi bình phương u v, ta gom lại nhờ tính kết hợp: u nhân, v nhân u, nhân v. Phần ở giữa v u là một số, nên ra ngoài được. Nếu số đó bằng không thì cả tích bằng ma trận không." },
          { html: R`<table class="mini"><tr><td><b>Luật</b></td><td><b>Số thực</b></td><td><b>Ma trận</b></td></tr><tr><td>$ab=ba$</td><td>luôn đúng</td><td>thường sai</td></tr><tr><td>$x^2=0\Rightarrow x=0$</td><td>đúng</td><td>sai</td></tr><tr><td>$ab=0\Rightarrow a=0$ hoặc $b=0$</td><td>đúng</td><td>sai</td></tr><tr><td>$ax=ay,\ a\neq0\Rightarrow x=y$</td><td>đúng</td><td>sai (trừ $A$ khả nghịch)</td></tr></table>`,
            say: "Lý thuyết thứ tư, bảng các luật của số thực mà ma trận làm mất. Giao hoán: a b bằng b a luôn đúng với số, nhưng với ma trận thường sai. Bình phương bằng không thì bằng không: đúng với số, sai với ma trận. Tích bằng không thì một thừa số bằng không, tức không có ước của không: đúng với số, sai với ma trận. Luật giản ước, a x bằng a y và a khác không thì x bằng y: sai với ma trận, trừ khi A khả nghịch ở mục hai chấm bốn. Bài của em ở dưới sẽ cho thấy từng chỗ sai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Thử ma trận E12", title: "Một phần tử khác 0, nằm ngoài đường chéo (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn một ma trận cấp 2 chỉ có <b>một</b> phần tử khác 0 nằm <b>ngoài đường chéo chính</b>, rồi tính $A^2$ từng phần tử.</div>`,
            say: "Cách một, thử ma trận E mười hai. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: chọn ma trận cấp hai chỉ có một phần tử khác không, và phần tử đó nằm ngoài đường chéo chính. Rồi tính A bình phương bằng cách nhân dòng với cột, từng phần tử một. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Chọn</span></div>$$A=E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$$<div class="callout">$A\neq O$ vì phần tử $(1,2)$ bằng 1.</div>`,
            say: "Bước một. Chọn A bằng E một hai: dòng một là không, một; dòng hai là không, không. Điều kiện thứ nhất, A khác ma trận không, thỏa mãn ngay, vì phần tử dòng một cột hai bằng một, khác không. Ta chọn ma trận này vì nó có nhiều số không nên tính nhẩm được, và phần tử một nằm ngoài đường chéo chính." },
          { html: R`<div class="step"><b class="n">2</b><span>Dòng 1 của $A$ là $(0,\ 1)$. Nhân lần lượt với cột 1 và cột 2 của $A$.</span></div>$$c_{11}=0\cdot0+1\cdot0=0$$$$c_{12}=0\cdot1+1\cdot0=0$$`,
            say: "Bước hai, tính dòng một của A bình phương. Dòng một của A là không, một. Cột một của A là không, không: không nhân không cộng một nhân không bằng không. Cột hai của A là một, không: không nhân một cộng một nhân không, bằng không cộng không, bằng không. Vậy hai phần tử của dòng một đều bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng 2 của $A$ là $(0,\ 0)$.</span></div>$$c_{21}=0\cdot0+0\cdot0=0$$$$c_{22}=0\cdot1+0\cdot0=0$$`,
            say: "Bước ba, dòng hai của A bình phương. Dòng hai của A là không, không, toàn số không nên tích với bất kỳ cột nào cũng bằng không. Cụ thể: c hai một bằng không nhân không cộng không nhân không, bằng không. c hai hai bằng không nhân một cộng không nhân không, cũng bằng không. Vậy cả bốn phần tử đều bằng không." },
          { html: R`$$A^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O$$<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$A=E_{12}\neq O$ và $A^2=O$. Đúng yêu cầu. ≈ 30 giây.</div>`,
            say: "Kết luận cách một: A bằng E một hai khác ma trận không, và A bình phương bằng ma trận không, đúng yêu cầu đề. Cách này mất khoảng ba mươi giây. Em nên nhớ cách này đầu tiên, vì khi thi nó nhanh nhất, và trình bày rất ngắn." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao đúng? Hai cách nhìn</span>• Quy tắc: $E_{12}E_{12}=O$ vì chỉ số giữa $2\neq1$ — đúng với mọi $E_{ij}$, $i\neq j$, ở mọi cấp.<br>• Hình học: $A\binom{x}{y}=\binom{y}{0}$; làm hai lần: $\binom y0\mapsto\binom00$.</div>`,
            say: "Hiểu vì sao đúng thì mới nhớ lâu. Cách nhìn thứ nhất: theo quy tắc nhân, E một hai nhân E một hai bằng ma trận không vì chỉ số giữa là hai và một, khác nhau. Quy tắc này đúng với mọi E i j mà i khác j, ở mọi cấp. Cách nhìn thứ hai: A tác động lên cột x, y cho ra cột y, không. Tức là A đưa tọa độ thứ hai lên trên và xóa tọa độ thứ hai. Làm lần nữa thì cột y, không thành không, không. Làm hai lần là hết." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Vết 0, định thức 0 (Bài 18)", title: "Dùng hệ thức bậc hai của ma trận cấp 2 (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Từ $A^2=(a+d)A-(ad-bc)I$, hãy tìm điều kiện của $a,b,c,d$ để $A^2=O$ và chọn một bộ số cụ thể.</div>`,
            say: "Cách hai, dùng hệ thức bài mười tám. Em hãy dừng video và thử làm theo cách này trước. Từ hệ thức A bình phương bằng vết nhân A trừ định thức nhân I, em hãy suy ra điều kiện của a, b, c, d để A bình phương bằng ma trận không, rồi chọn một bộ số cụ thể và kiểm tra lại bằng cách nhân thật. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`$$A^2=(a+d)A-(ad-bc)I$$<div class="callout">Nếu <b>vết</b> $a+d=0$ và <b>định thức</b> $ad-bc=0$ thì $A^2=0\cdot A-0\cdot I=O$.</div>`,
            say: "Bước một. Viết lại hệ thức: A bình phương bằng a cộng d nhân A, trừ a d trừ b c nhân I. Nếu cả hai hệ số bằng không, tức vết a cộng d bằng không và định thức a d trừ b c bằng không, thì A bình phương bằng không nhân A trừ không nhân I, và đó là ma trận không. Vậy ta chỉ cần giải hai phương trình đơn giản này." },
          { html: R`<div class="step"><b class="n">2</b><span>Vết bằng 0: chọn $a=1$, $d=-1$.</span></div><div class="step"><b class="n">3</b><span>Định thức: $ad-bc=-1-bc=0\Rightarrow bc=-1$. Chọn $b=1$, $c=-1$.</span></div>$$A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$$`,
            say: "Bước hai. Để vết bằng không, chọn a bằng một và d bằng trừ một, vì một cộng trừ một bằng không. Bước ba. Định thức là a d trừ b c, bằng một nhân trừ một trừ b c, tức trừ một trừ b c. Cho bằng không thì b c bằng trừ một. Chọn b bằng một và c bằng trừ một. Ta được A có dòng một là một, một; dòng hai là trừ một, trừ một. A khác không vì có phần tử bằng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Kiểm tra bằng cách nhân thật — dòng 1:</span></div>$$c_{11}=1\cdot1+1\cdot(-1)=0$$$$c_{12}=1\cdot1+1\cdot(-1)=0$$`,
            say: "Bước bốn, kiểm tra bằng cách nhân thật, đừng chỉ tin hệ thức. Dòng một của A là một, một. Cột một của A là một, trừ một: một nhân một cộng một nhân trừ một, bằng một trừ một, bằng không. Cột hai của A cũng là một, trừ một, nên phần tử c một hai cũng bằng một trừ một, bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Dòng 2 là $(-1,\ -1)$:</span></div>$$c_{21}=(-1)\cdot1+(-1)\cdot(-1)=0$$$$c_{22}=(-1)\cdot1+(-1)\cdot(-1)=0$$`,
            say: "Dòng hai của A là trừ một, trừ một. Nhân với cột một là một, trừ một: trừ một nhân một cộng trừ một nhân trừ một, bằng trừ một cộng một, bằng không. Nhân với cột hai cũng một, trừ một nên cũng bằng không. Vậy A bình phương có bốn phần tử đều bằng không, đúng là ma trận không." },
          { html: R`<div class="box thm"><span class="lbl">Họ tất cả nghiệm</span>$d=-a$ và $ad-bc=-a^2-bc=0$:$$A=\begin{pmatrix}a&b\\c&-a\end{pmatrix}$$$$a^2+bc=0$$</div><div class="callout">Ví dụ $a=2$, $b=4$, $c=-1$: $A=\begin{pmatrix}2&4\\-1&-2\end{pmatrix}$, $A^2=O$ ✔.</div>`,
            say: "Ưu điểm của cách hai là cho ta tất cả ma trận thỏa mãn. Vết bằng không nghĩa là d bằng trừ a. Khi đó định thức là trừ a bình phương trừ b c, cho bằng không thì a bình phương cộng b c bằng không. Vậy mọi ma trận a, b, c, trừ a với a bình phương cộng b c bằng không đều có bình phương bằng không. Ví dụ a bằng hai, b bằng bốn, c bằng trừ một: hai bình phương cộng bốn nhân trừ một bằng bốn trừ bốn bằng không, đúng." },
          { html: R`<div class="box sum"><span class="lbl">Kiểm lại ví dụ thứ hai</span>$2\cdot2+4\cdot(-1)=0$; $\ 2\cdot4+4\cdot(-2)=0$; $\ (-1)\cdot2+(-2)(-1)=0$; $\ (-1)\cdot4+(-2)(-2)=0$.</div>`,
            say: "Kiểm lại ví dụ thứ hai cho chắc. Phần tử một một: hai nhân hai cộng bốn nhân trừ một, bằng bốn trừ bốn, bằng không. Phần tử một hai: hai nhân bốn cộng bốn nhân trừ hai, bằng tám trừ tám, bằng không. Phần tử hai một: trừ một nhân hai cộng trừ hai nhân trừ một, bằng trừ hai cộng hai, bằng không. Phần tử hai hai: trừ một nhân bốn cộng trừ hai nhân trừ hai, bằng trừ bốn cộng bốn, bằng không. Cách này mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tích cột × dòng uv", title: "Chọn u, v sao cho vu = 0 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn ma trận cột $u$ và ma trận dòng $v$ sao cho $vu=0$, đặt $A=uv$ và chứng minh $A^2=O$ bằng tính kết hợp.</div>`,
            say: "Cách ba, tích cột nhân dòng. Em hãy dừng video và thử làm theo cách này trước. Chọn một ma trận cột u hai dòng và một ma trận dòng v hai cột sao cho v nhân u bằng không. Đặt A bằng u nhân v rồi dùng tính kết hợp để chứng minh A bình phương bằng ma trận không. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Chọn $u=\binom{1}{-1}$ và $v=(1\ \ 1)$.</span></div>$$vu=1\cdot1+1\cdot(-1)=0$$`,
            say: "Bước một. Chọn u là cột một, trừ một, và v là dòng một, một. Tính v nhân u, dòng nhân cột: một nhân một cộng một nhân trừ một, bằng một trừ một, bằng không. Vậy điều kiện v u bằng không đã thỏa mãn. Đây là điểm mấu chốt của cách này." },
          { html: R`<div class="step"><b class="n">2</b><span>Cột nhân dòng: mỗi phần tử $a_{ij}=u_iv_j$.</span></div>$$A=uv=\begin{pmatrix}1\cdot1&1\cdot1\\-1\cdot1&-1\cdot1\end{pmatrix}=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$$`,
            say: "Bước hai, tính A bằng u nhân v. Cột nhân dòng cho ma trận hai nhân hai, mà phần tử dòng i cột j bằng u i nhân v j. Dòng một: một nhân một bằng một, một nhân một bằng một. Dòng hai: trừ một nhân một bằng trừ một, trừ một nhân một bằng trừ một. Vậy A có dòng một là một, một; dòng hai là trừ một, trừ một. Ma trận này giống hệt kết quả của cách hai." },
          { html: R`$$A^2=(uv)(uv)=u\,(vu)\,v=u\cdot0\cdot v=O$$<div class="box sum"><span class="lbl">Kết luận Cách 3</span>$A\neq O$ (có phần tử bằng 1) và $A^2=O$. ≈ 1 phút.</div>`,
            say: "Bước ba, bình phương. A bình phương bằng u v nhân u v. Theo tính kết hợp, bằng u nhân v u nhân v. Ở giữa v u bằng không, nên cả tích bằng u nhân không nhân v, bằng ma trận không. Kết luận cách ba: A khác không và A bình phương bằng không. Cách này mất chừng một phút, và có lợi thế là chạy được ở mọi cấp." },
          { html: R`<div class="box warn"><span class="lbl">Mở rộng ra cấp $n$</span>Cấp 3: $u=(1,0,0)^T$, $v=(0,1,0)$ ⇒ $vu=0$, $uv=E_{12}$ (cấp 3). Mọi $E_{ij}$ ($i\neq j$) là trường hợp riêng của $uv$.</div>`,
            say: "Mở rộng. Cách ba chạy được ở mọi cấp. Ví dụ cấp ba: chọn u là cột một, không, không và v là dòng không, một, không. Khi đó v nhân u bằng không nhân một cộng một nhân không cộng không nhân không, bằng không. Còn u nhân v chính là E một hai cấp ba. Như vậy cách một và cách ba thực chất cùng một ý tưởng. Chỉ khác ở chỗ cách ba cho ta nhiều lựa chọn hơn." }
        ]}
      ]},

      /* ================= MỞ RỘNG: ĐÚNG/SAI ================= */
      { sec: "Mở rộng — Làm câu đúng/sai", title: "Cùng một công cụ cho cả dạng", scenes: [
        { title: "Quy trình và hai phản ví dụ có tính toán", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Quy trình đúng/sai</span><b>Sai</b> ⇒ đưa <b>một phản ví dụ cụ thể</b> và <b>tính ra từng phần tử</b> hai vế.<br><b>Đúng</b> ⇒ chứng minh <b>tổng quát</b> từ định nghĩa (không thử vài số).</div>`,
            say: "Bây giờ mở rộng sang cách làm câu đúng sai. Quy tắc vàng: nếu mệnh đề sai, em đưa ra một phản ví dụ cụ thể và tính ra từng phần tử của hai vế để thấy chúng khác nhau, không được chỉ nói vì ma trận không giao hoán. Nếu mệnh đề đúng, em phải chứng minh tổng quát từ định nghĩa, thử vài ví dụ số không đủ điểm. Hai phản ví dụ sau dùng chính các ma trận E mười hai ta vừa gặp." },
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Mệnh đề: “$AB=O\Rightarrow A=O$ hoặc $B=O$”. Đúng hay sai? Hãy thử với $A=E_{11}$ và $B=E_{22}$.</div>`,
            say: "Mệnh đề thứ nhất: nếu A B bằng ma trận không thì A bằng không hoặc B bằng không. Đây là luật không có ước của không. Em hãy dừng video và thử làm theo cách này trước: lấy A là E một một và B là E hai hai, tính A B từng phần tử rồi kết luận mệnh đề đúng hay sai. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`$$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$$$$B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$$$$AB:\ c_{11}=1\cdot0+0\cdot0=0,\ c_{12}=1\cdot0+0\cdot1=0$$<div class="callout">Dòng 2 của $A$ toàn 0 ⇒ $c_{21}=c_{22}=0$. Vậy $AB=O$ nhưng $A\neq O$, $B\neq O$ ⇒ <b>sai</b>.</div>`,
            say: "Đáp án. A là một, không, không, không; B là không, không, không, một. Dòng một của A là một, không. Nhân cột một của B là không, không: một nhân không cộng không nhân không, bằng không. Nhân cột hai của B là không, một: một nhân không cộng không nhân một, bằng không. Dòng hai của A toàn số không nên hai phần tử còn lại cũng bằng không. Vậy A B bằng không, nhưng A và B đều khác không. Mệnh đề sai. Đây chính là ước của không." },
          { html: R`<div class="box q"><span class="lbl">Mệnh đề 2</span>“$(A+B)^2=A^2+2AB+B^2$” với $A=E_{12}$, $B=E_{21}$.</div>$$A+B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$$$(A+B)^2=\begin{pmatrix}0\cdot0+1\cdot1&0\cdot1+1\cdot0\\1\cdot0+0\cdot1&1\cdot1+0\cdot0\end{pmatrix}=I$$`,
            say: "Mệnh đề thứ hai: A cộng B bình phương bằng A bình phương cộng hai A B cộng B bình phương. Thử với A bằng E một hai và B bằng E hai một. Tổng A cộng B có dòng một là không, một; dòng hai là một, không. Bình phương tổng: phần tử một một bằng không nhân không cộng một nhân một, bằng một. Phần tử một hai bằng không nhân một cộng một nhân không, bằng không. Phần tử hai một bằng một nhân không cộng không nhân một, bằng không. Phần tử hai hai bằng một nhân một cộng không nhân không, bằng một. Vậy vế trái là ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">1</b><span>$A^2=E_{12}E_{12}=O$, $\ B^2=E_{21}E_{21}=O$.</span></div><div class="step"><b class="n">2</b><span>$AB=E_{12}E_{21}=E_{11}$ ⇒ $2AB=\begin{pmatrix}2&0\\0&0\end{pmatrix}$.</span></div>$$A^2+2AB+B^2=\begin{pmatrix}2&0\\0&0\end{pmatrix}\neq I$$`,
            say: "Bây giờ tính vế phải. A bình phương bằng E một hai nhân E một hai bằng không, B bình phương bằng E hai một nhân E hai một cũng bằng không. A B bằng E một hai nhân E hai một, chỉ số giữa cùng là hai, nên bằng E một một. Hai lần A B là hai, không, không, không. Cộng lại, vế phải là hai, không, không, không, khác ma trận đơn vị. Vế trái khác vế phải, nên mệnh đề sai. Lý do: A cộng B bình phương thực ra bằng A bình phương cộng A B cộng B A cộng B bình phương, và chỉ có thể gộp A B với B A thành hai A B khi A B bằng B A." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Thử $E_{12}$</td><td>Ch. II §2.3</td><td>≈ 30 giây</td><td>Cần <b>một</b> ví dụ</td></tr><tr><td>2. Vết 0, det 0</td><td>Ch. II Bài 18, Ch. V</td><td>≈ 2 phút</td><td>Hỏi <b>tất cả</b> $A$ cấp 2</td></tr><tr><td>3. $uv$ với $vu=0$</td><td>Ch. II §2.3</td><td>≈ 1 phút</td><td>Cấp $n$ bất kỳ</td></tr></table>`,
            say: "Bảng so sánh. Cách một, thử E một hai, dùng chương hai mục hai chấm ba, chỉ khoảng ba mươi giây. Cách hai dùng bài mười tám của chương hai và định thức của chương năm, mất khoảng hai phút, nhưng cho ta tất cả ma trận cấp hai thỏa mãn. Cách ba dùng tính kết hợp, mất khoảng một phút, tiện khi đề cho cấp n tùy ý." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề chỉ cần <b>một</b> ví dụ ⇒ <b>Cách 1</b> ($E_{12}$), 30 giây. Tính ngay bốn phần tử $A^2$ để trình bày.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách một: chọn E một hai, tính bốn phần tử của A bình phương, xong trong khoảng ba mươi giây. Em nên chọn cách này khi đề chỉ cần một ví dụ. Hai cách còn lại là để em hiểu thêm và để dùng khi đề hỏi khác đi." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① Cần <b>một</b> ví dụ ⇒ thử $E_{ij}$ (hoặc ma trận chéo, ma trận đổi chỗ).<br>② Hỏi <b>mọi</b> $A$ cấp 2 có $A^2=O$ ⇒ vết 0, định thức 0.<br>③ Câu đúng/sai: sai ⇒ <b>1 phản ví dụ tính đủ</b>; đúng ⇒ chứng minh tổng quát.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: đề cần một ví dụ, em thử ngay các ma trận có nhiều số không như E i j, ma trận chéo, ma trận đổi chỗ. Hai: đề hỏi tất cả ma trận cấp hai có tính chất đó, em dùng vết và định thức. Ba: gặp câu đúng sai, mệnh đề sai thì đưa một phản ví dụ và tính đủ từng phần tử, mệnh đề đúng thì chứng minh tổng quát. Tránh thử bằng ma trận có số lẻ tẻ, vì tính lâu và dễ sai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo nhìn nhanh</span>• Tìm phản ví dụ: ưu tiên ma trận <b>nhiều số 0</b> — $E_{ij}$, ma trận chéo, ma trận đổi chỗ.<br>• Nhớ quy tắc: $E_{ij}E_{kl}$ chỉ khác $O$ khi $j=k$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Khi tìm phản ví dụ, ưu tiên ma trận có nhiều số không, như các ma trận E i j, ma trận chéo, ma trận đổi chỗ, vì tính nhẩm được, ít sai. Mẹo thứ hai là nhớ quy tắc: E i j nhân E k l chỉ khác ma trận không khi chỉ số giữa trùng nhau. Nhờ vậy em chọn ví dụ có chủ đích chứ không phải mò." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử lại 10–30 giây</span>Ma trận cấp 2 cần $A^2=O$: tính <b>vết</b> và <b>định thức</b>. Cả hai bằng 0 ⇒ chắc chắn đúng (hệ thức Bài 18). Ví dụ $\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$: vết $1-1=0$, det $-1+1=0$ ✔.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Với ma trận cấp hai cần A bình phương bằng không, em chỉ cần tính vết và định thức. Nếu cả hai bằng không thì theo bài mười tám chắc chắn đúng. Ví dụ ma trận một, một, trừ một, trừ một: vết là một cộng trừ một bằng không, định thức là một nhân trừ một trừ một nhân trừ một, bằng trừ một cộng một, bằng không. Đạt cả hai, đúng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Kết luận “$A^2=O\Rightarrow A=O$” như với số thực.<br>• Dùng $(A+B)^2$, $(A+B)(A-B)$ như số — chỉ đúng khi $AB=BA$.<br>• Phản ví dụ mà <b>không tính ra</b> kết quả hai vế.</div>`,
            say: "Ba bẫy hay gặp. Bẫy thứ nhất: kết luận A bình phương bằng không thì A bằng không, như với số thực. Ma trận có ước của không nên điều này sai. Bẫy thứ hai: dùng các hằng đẳng thức A cộng B bình phương, A cộng B nhân A trừ B như với số. Chúng chỉ đúng khi A B bằng B A. Bẫy thứ ba: đưa phản ví dụ nhưng không tính ra kết quả hai vế, nên mất điểm trình bày." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 3", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số của ví dụ</span>$$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}\neq O$$$$A^2=O$$</div><div class="callout">Cũng đúng: $\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$, $\begin{pmatrix}2&4\\-1&-2\end{pmatrix}$ — vết 0, định thức 0.</div>`,
            say: "Tóm tắt dạng ba. Đáp số của ví dụ mẫu: A bằng không, một, không, không, A khác ma trận không và A bình phương bằng ma trận không. Các đáp án khác như một, một, trừ một, trừ một cũng đúng. Cả ba cách đều cho đáp án hợp lệ, nhưng cách một ngắn nhất, nên khi thi em ưu tiên cách một." },
          { html: R`<div class="callout">🎯 Đề thi: tìm ví dụ ⇒ thử $E_{ij}$ và <b>tính đủ từng phần tử</b>; hỏi mọi $A$ cấp 2 ⇒ vết 0, det 0; đúng/sai ⇒ sai thì phản ví dụ, đúng thì chứng minh tổng quát. Nhớ: ma trận <b>không</b> giao hoán, <b>có</b> ước của 0, <b>không</b> giản ước được.</div>`,
            say: "Chiến lược thi. Cần một ví dụ thì thử E i j và tính đủ từng phần tử. Hỏi tất cả ma trận cấp hai thì dùng vết và định thức. Câu đúng sai thì sai phải có phản ví dụ, đúng phải chứng minh tổng quát. Ba điều cần nhớ về ma trận: không giao hoán, có ước của không, và không giản ước được. Những bài tiếp theo là bài hai, bài ba, bài bốn của giáo trình, các em sẽ thấy dạng này xuất hiện liên tục." }
        ]}
      ]}
    ]
  };
})();
