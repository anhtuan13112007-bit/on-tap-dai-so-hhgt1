/* Video giải bài — Chương 2, e2: Bài 2 — Giáo trình (ví dụ A khác O mà A² = O; A² = I; AB = AC mà B khác C) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e2"] = {
    id: "g-e2", title: "Bài 2 — ba phản ví dụ cấp 2: A bình phương bằng O, A bình phương bằng I, và AB bằng AC mà B khác C", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 2 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $Mat_K(2)$, tìm ví dụ:<br>a) $A\neq O$ mà $A^2=O$.<br>b) $A\neq I_2$ mà $A^2=I_2$.<br>c) $B\neq C$ mà $AB=AC$.</div>`,
            say: "Chào em. Đây là video của bài hai chương hai. Đề yêu cầu tìm ví dụ trong tập các ma trận vuông cấp hai. Ý a: ma trận A khác ma trận không mà A bình phương bằng ma trận không. Ý b: ma trận A khác ma trận đơn vị I hai mà A bình phương bằng I hai. Ý c: hai ma trận B và C khác nhau mà A B bằng A C. Cả ba ý đều là một dạng câu hỏi: tìm phản ví dụ." },
          { html: R`<div class="chips"><span class="chip c1">a) $A\neq O$, $A^2=O$</span><span class="chip c2">b) $A\neq I_2$, $A^2=I_2$</span><span class="chip c3">c) $B\neq C$, $AB=AC$</span></div><div class="callout">Với số thực: $x^2=0\Rightarrow x=0$; $x^2=1\Rightarrow x=\pm1$; $ax=ay,\ a\neq0\Rightarrow x=y$. Ba ý này lần lượt chỉ ra <b>ba luật mất</b> khi sang ma trận.</div>`,
            say: "Thầy gạch chân. Mỗi ý chỉ cần một ví dụ, nhưng phải tính ra đủ để thấy điều kiện thỏa mãn. Mỗi ý đối ứng với một luật của số thực mà ma trận làm mất. Ý a: bình phương bằng không thì bằng không. Ý b: bình phương bằng một thì bằng một hoặc trừ một. Ý c: giản ước thừa số khác không. Ở ma trận ba luật này đều sai, và ta sẽ thấy tận mắt." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 và bảy cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 3: tính chất phép nhân</span><span class="chip c2">Dấu hiệu: “tìm ví dụ”</span><span class="chip c3">Công cụ: ma trận nhiều số 0</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng ba, tính chất phép nhân ma trận. Dấu hiệu là cụm tìm ví dụ, nghĩa là phải đưa ra phản ví dụ cho một luật của số thực. Công cụ mạnh nhất của dạng này là chọn ma trận có nhiều số không, cho tính toán nhanh. Ý a của bài này cùng câu hỏi với ví dụ mẫu của dạng ba, nên trong video này thầy đi nhanh ý a và dành thời gian cho ý b và ý c." },
          { html: R`<div class="chips"><span class="chip c1">a1: $E_{12}$ — Ch. II §2.3</span><span class="chip c2">a2: vết 0, det 0 — Bài 18</span></div><div class="chips"><span class="chip c1">b1: ma trận đổi chỗ — Ch. II §2.7</span><span class="chip c2">b2: họ tổng quát — Bài 18–19</span><span class="chip c3">b3: phép đối xứng — Ch. IV</span></div><div class="chips"><span class="chip c1">c1: $A=E_{11}$ “xóa” dòng 2</span><span class="chip c2">c2: tái chế ý a</span></div>`,
            say: "Mỗi ý có các cách như sau. Ý a có hai cách: một là E một hai, hai là dùng vết và định thức theo bài mười tám. Ý b có ba cách: một là ma trận đổi chỗ hoặc ma trận chéo, thuộc chương hai mục hai chấm bảy; hai là họ tổng quát theo bài mười tám và mười chín; ba là phép đối xứng, dùng kiến thức chương bốn. Ý c có hai cách: một là A bằng E một một xóa dòng hai, hai là dùng lại ma trận của ý a. Tổng cộng bảy cách." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu chung</span>$A$ làm “mất thông tin” (có dòng/cột toàn 0, hoặc $\det A=0$) ⇒ $A$ <b>không khả nghịch</b> ⇒ luật giản ước hỏng, $A^2=O$ có thể xảy ra mà $A\neq O$.</div>`,
            say: "Một dấu hiệu chung rất hữu ích. Ý a và ý c đều cần ma trận A không khả nghịch, tức định thức bằng không, ma trận làm mất bớt thông tin. Nếu A khả nghịch thì ta nhân hai vế với A nghịch đảo và luật quen thuộc đúng trở lại. Vì thế khi chọn ví dụ cho ý a và ý c, em phải chọn A suy biến, ví dụ có một dòng toàn số không. Ý b thì khác, ta cần một ma trận nghịch đảo của chính nó." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho các cách", scenes: [
        { title: "Quy tắc E_ij, Bài 18, hình học, khả nghịch", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — quy tắc nhân $E_{ij}$</span>$E_{ij}$: chỉ phần tử $(i,j)$ bằng 1. $E_{ij}E_{kl}=E_{il}$ nếu $j=k$, $=O$ nếu $j\neq k$. Ví dụ $E_{12}E_{12}=O$, $E_{11}E_{22}=O$.</div>`,
            say: "Lý thuyết cần dùng. Thứ nhất, chương hai mục hai chấm ba: E i j là ma trận chỉ có phần tử dòng i cột j bằng một. Quy tắc nhân: E i j nhân E k l bằng E i l nếu chỉ số giữa trùng nhau, và bằng ma trận không nếu j khác k. Ví dụ E một hai nhân E một hai bằng không vì chỉ số giữa hai khác một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 18 · Ch. V — hệ thức bậc hai</span>$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ ⇒ $$A^2=(a+d)A-(ad-bc)I$$ Vết $a+d$, định thức $ad-bc$. Vết 0, det $-1$ ⇒ $A^2=I$.</div>`,
            say: "Thứ hai, bài mười tám chương hai và định thức cấp hai chương năm. Với A là a, b, c, d thì A bình phương bằng a cộng d nhân A, trừ a d trừ b c nhân I. Vết là a cộng d, định thức là a d trừ b c. Từ đó suy ra hai trường hợp đặc biệt: vết không và định thức không thì A bình phương bằng không; vết không và định thức trừ một thì A bình phương bằng I." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.7 · Ch. IV — ma trận của phép biến đổi</span>Cột $j$ của ma trận là ảnh của $e_j$. Phép đối xứng qua đường $y=x$: $(x,y)\mapsto(y,x)$, ma trận $\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Làm hai lần ⇒ đồng nhất.</div>`,
            say: "Thứ ba, chương bốn: ma trận của một ánh xạ tuyến tính có cột thứ j là ảnh của vectơ đơn vị e j. Phép đối xứng qua đường thẳng y bằng x biến x, y thành y, x. Ảnh của e một là không, một; ảnh của e hai là một, không. Hai cột đó là ma trận đổi chỗ không, một, một, không. Phép đối xứng làm hai lần thì quay về điểm ban đầu, tức là ma trận bình phương bằng ma trận đơn vị." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.4 — giản ước</span>$A$ khả nghịch và $AB=AC$ ⇒ nhân trái $A^{-1}$: $B=C$. Vậy muốn $AB=AC$ mà $B\neq C$ thì $A$ <b>phải không khả nghịch</b>. Cách viết: $A(B-C)=O$, $B-C\neq O$.</div>`,
            say: "Thứ tư, chương hai mục hai chấm bốn. Nếu A khả nghịch và A B bằng A C thì nhân bên trái hai vế với A nghịch đảo, ta được B bằng C. Vậy để có A B bằng A C mà B khác C, bắt buộc A phải không khả nghịch. Có thể viết lại là A nhân B trừ C bằng ma trận không, với B trừ C khác ma trận không. Đây là ước của không: hai ma trận khác không mà tích bằng không." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: E12", title: "Một phần tử 1 ngoài đường chéo (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Chọn $A$ cấp 2 chỉ có một phần tử khác 0, nằm ngoài đường chéo, rồi tính $A^2$ từng phần tử.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Chọn ma trận cấp hai chỉ có một phần tử khác không và phần tử đó nằm ngoài đường chéo chính. Rồi tính A bình phương, ghi ra bốn phần tử. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`$$A=E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}\neq O$$$$A^2:\ \begin{cases}c_{11}=0\cdot0+1\cdot0=0\\c_{12}=0\cdot1+1\cdot0=0\end{cases}$$`,
            say: "Chọn A bằng E một hai: dòng một là không, một; dòng hai là không, không. A khác ma trận không vì phần tử dòng một cột hai bằng một. Tính A bình phương, dòng một. Phần tử c một một bằng không nhân không cộng một nhân không, bằng không. Phần tử c một hai bằng không nhân một cộng một nhân không, bằng không." },
          { html: R`$$A^2:\ \begin{cases}c_{21}=0\cdot0+0\cdot0=0\\c_{22}=0\cdot1+0\cdot0=0\end{cases}$$<div class="box sum"><span class="lbl">Ý a, Cách 1</span>$A^2=O$, $A\neq O$. Lý do: $E_{12}E_{12}=O$ vì chỉ số giữa $2\neq1$. ≈ 30 giây.</div>`,
            say: "Dòng hai của A toàn số không nên c hai một bằng không nhân không cộng không nhân không, bằng không, và c hai hai bằng không nhân một cộng không nhân không, bằng không. Vậy A bình phương bằng ma trận không. Kết luận ý a, cách một: A bằng E một hai. Mất khoảng ba mươi giây. Nếu em muốn phân tích kỹ hơn về dạng này, video ví dụ mẫu của dạng ba đã giải rất chậm." }
        ]}
      ]},

      /* ================= Ý a — CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: vết 0, định thức 0", title: "Hệ thức Bài 18 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>Chọn $a,b,c,d$ sao cho vết $a+d=0$ và định thức $ad-bc=0$, rồi viết ma trận.</div>`,
            say: "Ý a, cách hai. Em hãy dừng video và thử làm theo cách này trước. Dùng hệ thức bài mười tám: nếu vết a cộng d bằng không và định thức a d trừ b c bằng không thì A bình phương bằng không. Em chọn bốn số a, b, c, d thỏa hai điều kiện này rồi viết ma trận. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$a=1,\ d=-1$ ⇒ $a+d=0$.</span></div><div class="step"><b class="n">2</b><span>$ad-bc=-1-bc=0\Rightarrow bc=-1$: chọn $b=1,\ c=-1$.</span></div>$$A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$$`,
            say: "Chọn a bằng một và d bằng trừ một thì vết bằng một cộng trừ một, bằng không. Định thức bằng a d trừ b c, bằng trừ một trừ b c. Cho bằng không thì b c bằng trừ một. Chọn b bằng một và c bằng trừ một. Ta được A có dòng một là một, một; dòng hai là trừ một, trừ một. Ma trận này khác không." },
          { html: R`<div class="step"><b class="n">3</b><span>Kiểm tra: $c_{11}=1\cdot1+1\cdot(-1)=0$, $c_{12}=1\cdot1+1\cdot(-1)=0$.</span></div><div class="step"><b class="n">4</b><span>$c_{21}=(-1)\cdot1+(-1)(-1)=0$, $c_{22}=(-1)\cdot1+(-1)(-1)=0$.</span></div><div class="callout">$A^2=O$ ✔. Ý a, Cách 2 ≈ 1 phút.</div>`,
            say: "Kiểm tra bằng cách nhân thật. Phần tử một một: một nhân một cộng một nhân trừ một, bằng không. Phần tử một hai cũng một nhân một cộng một nhân trừ một, bằng không. Phần tử hai một: trừ một nhân một cộng trừ một nhân trừ một, bằng trừ một cộng một, bằng không. Phần tử hai hai tương tự, bằng không. Vậy A bình phương bằng ma trận không. Cách hai mất khoảng một phút, chậm hơn cách một nhưng cho ta cả họ ma trận." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: ma trận đổi chỗ", title: "Làm hai lần thì về như cũ (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Tìm $A\neq I_2$ mà $A^2=I_2$. Gợi ý: một ma trận đổi chỗ hai tọa độ, hoặc một ma trận chéo có số $-1$.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Ta cần A khác ma trận đơn vị mà A bình phương bằng ma trận đơn vị. Gợi ý: thử ma trận đổi chỗ không, một, một, không, hoặc ma trận chéo một, trừ một. Tính A bình phương ra từng phần tử rồi so với I hai. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$A=\begin{pmatrix}0&1\\1&0\end{pmatrix}\neq I_2$$<div class="callout">$A\neq I_2$ vì phần tử $(1,1)$ bằng $0$, không phải $1$.</div>`,
            say: "Chọn A bằng ma trận đổi chỗ: dòng một là không, một; dòng hai là một, không. Điều kiện A khác ma trận đơn vị I hai thỏa mãn: phần tử dòng một cột một của A là không, trong khi của I hai là một. Hai ma trận khác nhau chỉ cần một phần tử khác nhau." },
          { html: R`$$c_{11}=0\cdot0+1\cdot1=1$$$$c_{12}=0\cdot1+1\cdot0=0$$$$c_{21}=1\cdot0+0\cdot1=0$$$$c_{22}=1\cdot1+0\cdot0=1$$`,
            say: "Tính A bình phương. Phần tử c một một: không nhân không cộng một nhân một, bằng không cộng một, bằng một. Phần tử c một hai: không nhân một cộng một nhân không, bằng không. Phần tử c hai một: một nhân không cộng không nhân một, bằng không. Phần tử c hai hai: một nhân một cộng không nhân không, bằng một. Vậy A bình phương có dòng một là một, không; dòng hai là không, một." },
          { html: R`$$A^2=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2$$<div class="box sum"><span class="lbl">Ý b, Cách 1</span>$A\neq I_2$ và $A^2=I_2$ ✔. ≈ 30 giây.</div>`,
            say: "Kết luận. A bình phương bằng ma trận đơn vị I hai. Vậy A là ví dụ cần tìm. Hiểu vì sao: ma trận này đổi chỗ hai tọa độ, đổi hai lần thì về như cũ. Đây là điều không xảy ra với số thực, vì bình phương bằng một thì số đó chỉ có thể là một hoặc trừ một, còn ma trận này khác cả I hai lẫn trừ I hai." },
          { html: R`<div class="step"><b class="n">+</b><span>Cũng được: $B=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, $B\neq I_2$ (phần tử $(2,2)$ là $-1$).</span></div>$$B^2:\ c_{11}=1,\ c_{12}=0,\ c_{21}=0,\ c_{22}=(-1)(-1)=1$$`,
            say: "Một ví dụ khác cũng dùng được: ma trận chéo B là một, không, không, trừ một. B khác I hai vì phần tử dòng hai cột hai là trừ một. Tính B bình phương: c một một bằng một nhân một cộng không nhân không, bằng một. c một hai bằng một nhân không cộng không nhân trừ một, bằng không. c hai một bằng không. c hai hai bằng trừ một nhân trừ một, bằng một. Vậy B bình phương bằng I hai. Với ma trận chéo, bình phương chỉ cần bình phương từng phần tử trên đường chéo." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: họ tổng quát (Bài 18–19)", title: "Vết 0, định thức −1 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Từ $A^2=(a+d)A-(ad-bc)I$, tìm điều kiện để $A^2=I$ và chọn một ví dụ <b>không</b> phải ma trận đổi chỗ.</div>`,
            say: "Ý b, cách hai, họ tổng quát. Em hãy dừng video và thử làm theo cách này trước. Dùng hệ thức bài mười tám: A bình phương bằng vết nhân A trừ định thức nhân I. Hãy tìm điều kiện của a, b, c, d để A bình phương bằng I, rồi chọn một ví dụ không phải ma trận đổi chỗ. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="callout">Vết $a+d=0$ và định thức $ad-bc=-1$ ⇒ $A^2=0\cdot A-(-1)I=I$.</div><div class="step"><b class="n">1</b><span>$d=-a$; $\ ad-bc=-a^2-bc=-1\Rightarrow a^2+bc=1$.</span></div>`,
            say: "Muốn A bình phương bằng I, ta cần vết nhân A trừ định thức nhân I bằng I. Cách đơn giản nhất: vết bằng không và định thức bằng trừ một, vì khi đó A bình phương bằng không nhân A trừ trừ một nhân I, bằng I. Vết bằng không nghĩa là d bằng trừ a. Định thức bằng trừ a bình phương trừ b c, cho bằng trừ một, ta được a bình phương cộng b c bằng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Chọn $a=2$: $\ 4+bc=1\Rightarrow bc=-3$; $\ b=3,\ c=-1$.</span></div>$$A=\begin{pmatrix}2&3\\-1&-2\end{pmatrix}$$`,
            say: "Chọn a bằng hai thì d bằng trừ hai. Điều kiện a bình phương cộng b c bằng một thành bốn cộng b c bằng một, nên b c bằng trừ ba. Chọn b bằng ba và c bằng trừ một. Ta được A có dòng một là hai, ba; dòng hai là trừ một, trừ hai. A khác I hai vì phần tử dòng một cột một bằng hai, không phải một." },
          { html: R`$$c_{11}=2\cdot2+3\cdot(-1)=1$$$$c_{12}=2\cdot3+3\cdot(-2)=0$$$$c_{21}=(-1)\cdot2+(-2)(-1)=0$$$$c_{22}=(-1)\cdot3+(-2)(-2)=1$$`,
            say: "Kiểm tra bằng cách nhân thật. Phần tử một một: hai nhân hai cộng ba nhân trừ một, bằng bốn trừ ba, bằng một. Phần tử một hai: hai nhân ba cộng ba nhân trừ hai, bằng sáu trừ sáu, bằng không. Phần tử hai một: trừ một nhân hai cộng trừ hai nhân trừ một, bằng trừ hai cộng hai, bằng không. Phần tử hai hai: trừ một nhân ba cộng trừ hai nhân trừ hai, bằng trừ ba cộng bốn, bằng một." },
          { html: R`<div class="box sum"><span class="lbl">Ý b, Cách 2</span>$A^2=I_2$ ✔, $A\neq I_2$ ✔. Cả họ: $\begin{pmatrix}a&b\\c&-a\end{pmatrix}$ với $a^2+bc=1$. ≈ 1 phút.</div>`,
            say: "Kết luận cách hai: A bình phương bằng I hai, và A khác I hai. Cả họ ma trận a, b, c, trừ a với a bình phương cộng b c bằng một đều thỏa. Ma trận đổi chỗ là trường hợp a bằng không, b bằng một, c bằng một. Cách hai chậm hơn cách một vì phải giải điều kiện, nhưng cho em thấy có vô số ví dụ và cách chọn có hệ thống." }
        ]}
      ]},

      /* ================= Ý b — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: phép đối xứng (Ch. IV)", title: "Làm hai lần là đồng nhất (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>Tìm một phép biến đổi của mặt phẳng mà làm hai lần thì về như cũ, rồi viết ma trận của nó.</div>`,
            say: "Ý b, cách ba, dùng hình học của chương bốn. Em hãy dừng video và thử làm theo cách này trước. Hãy nghĩ tới một phép biến đổi của mặt phẳng mà làm hai lần thì mọi điểm quay về chỗ cũ, ví dụ một phép đối xứng. Viết ma trận của nó bằng cách tìm ảnh của hai vectơ đơn vị. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Đối xứng qua $y=x$: $s(x,y)=(y,x)$.</span></div><div class="step"><b class="n">2</b><span>$s(e_1)=s(1,0)=(0,1)$, $\ s(e_2)=s(0,1)=(1,0)$.</span></div>$$A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$`,
            say: "Phép đối xứng qua đường thẳng y bằng x biến điểm x, y thành điểm y, x. Ảnh của e một bằng một, không là không, một. Ảnh của e hai bằng không, một là một, không. Đặt hai ảnh làm hai cột, ta được ma trận không, một, một, không. Đây chính là ma trận đổi chỗ ở cách một." },
          { html: R`<div class="step"><b class="n">3</b><span>$s\circ s(x,y)=s(y,x)=(x,y)$ ⇒ $s\circ s=\mathrm{id}$.</span></div><div class="box sum"><span class="lbl">Ý b, Cách 3</span>Ma trận của $s\circ s$ là $A^2$, ma trận của $\mathrm{id}$ là $I_2$ ⇒ $A^2=I_2$; $A\neq I_2$ vì $s\neq\mathrm{id}$ (ví dụ $s(1,0)=(0,1)$). ≈ 1 phút.</div>`,
            say: "Làm hai lần: s của s của x, y bằng s của y, x, bằng x, y. Vậy s hợp s là ánh xạ đồng nhất. Ma trận của phép hợp bằng tích các ma trận, nên A bình phương là ma trận của ánh xạ đồng nhất, tức I hai. Còn A khác I hai vì s không phải ánh xạ đồng nhất: s của một, không bằng không, một, khác một, không. Cách này mất khoảng một phút và giúp em hiểu vì sao có ma trận bình phương bằng đơn vị." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 1 ================= */
      { sec: "Ý c) — Cách 1: A = E11 “xóa” dòng 2", title: "Chọn B và C khác nhau chỉ ở dòng 2 (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c</span>Chọn $A$ có dòng 2 toàn 0, và hai ma trận $B\neq C$ chỉ khác nhau ở <b>dòng 2</b>. Tính cả $AB$ lẫn $AC$.</div>`,
            say: "Ý c, cách một. Em hãy dừng video và thử làm theo cách này trước. Ta cần A không khả nghịch. Hãy chọn A có dòng hai toàn số không, rồi chọn hai ma trận B và C khác nhau chỉ ở dòng hai. Tính cả A B lẫn A C từng phần tử để thấy hai tích bằng nhau. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$A=\begin{pmatrix}1&0\\0&0\end{pmatrix},\ B=\begin{pmatrix}1&0\\0&1\end{pmatrix},\ C=\begin{pmatrix}1&0\\0&2\end{pmatrix}$$<div class="callout">$B\neq C$ vì phần tử $(2,2)$: $1\neq2$. $A$ không khả nghịch (dòng 2 toàn 0).</div>`,
            say: "Chọn A bằng E một một: dòng một là một, không; dòng hai là không, không. Chọn B bằng ma trận đơn vị. Chọn C là ma trận chéo một, hai: dòng một là một, không; dòng hai là không, hai. B khác C vì phần tử dòng hai cột hai của B là một, của C là hai. Hai ma trận này giống nhau ở dòng một và chỉ khác ở dòng hai. A không khả nghịch vì có dòng toàn số không." },
          { html: R`<div class="step"><b class="n">1</b><span>$AB=A\cdot I_2=A$ (nhân với $I_2$ không đổi).</span></div>$$AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}$$`,
            say: "Tính A B. B là ma trận đơn vị nên A B bằng A, theo tính chất ma trận đơn vị ở chương hai. Vậy A B có dòng một là một, không; dòng hai là không, không. Nếu em muốn kiểm từng phần tử thì làm như bước tiếp theo với ma trận C." },
          { html: R`$$AC:\ c_{11}=1\cdot1+0\cdot0=1$$$$c_{12}=1\cdot0+0\cdot2=0$$$$c_{21}=0\cdot1+0\cdot0=0$$$$c_{22}=0\cdot0+0\cdot2=0$$`,
            say: "Tính A C, từng phần tử. Phần tử c một một: một nhân một cộng không nhân không, bằng một. Phần tử c một hai: một nhân không cộng không nhân hai, bằng không. Phần tử c hai một: không nhân một cộng không nhân không, bằng không. Phần tử c hai hai: không nhân không cộng không nhân hai, bằng không. Vậy A C có dòng một là một, không; dòng hai là không, không." },
          { html: R`$$AB=AC=\begin{pmatrix}1&0\\0&0\end{pmatrix}$$$$B\neq C$$<div class="box sum"><span class="lbl">Ý c, Cách 1</span>Dòng 2 của $A$ toàn 0 nên $A$ “xóa” dòng 2 của $B$ và $C$ — chỗ duy nhất hai ma trận khác nhau. ≈ 1 phút.</div>`,
            say: "Kết luận: A B bằng A C, đều bằng một, không, không, không, nhưng B khác C. Lý do: A có dòng hai toàn số không nên khi nhân, A xóa dòng hai của B và của C, mà dòng hai chính là chỗ duy nhất hai ma trận này khác nhau. Dòng một của B và C giống nhau nên cho tích như nhau. Đây là phản ví dụ cho luật giản ước." }
        ]}
      ]},

      /* ================= Ý c — CÁCH 2 ================= */
      { sec: "Ý c) — Cách 2: tái chế ý a", title: "Dùng lại A bình phương bằng O (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý c</span>Dùng ma trận $A$ của ý a): chọn $B$ và $C$ sao cho $AB=A^2=O=AC$.</div>`,
            say: "Ý c, cách hai. Em hãy dừng video và thử làm theo cách này trước. Dùng lại ma trận A của ý a, với A bình phương bằng ma trận không. Hãy chọn B và C sao cho A B bằng A bình phương, bằng ma trận không, và A C cũng bằng ma trận không. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$A=E_{12}$, $\ B=A$, $\ C=O$, với</span></div>$$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$$<div class="step"><b class="n">2</b><span>$AB=A\cdot A=A^2=O$ (ý a). $\ AC=A\cdot O=O$.</span></div>`,
            say: "Chọn A bằng E một hai, B bằng chính A, và C bằng ma trận không. Khi đó A B bằng A nhân A, bằng A bình phương, bằng ma trận không theo ý a. Còn A C bằng A nhân ma trận không, bằng ma trận không, vì nhân với ma trận không luôn cho ma trận không. Vậy A B bằng A C, cùng bằng ma trận không." },
          { html: R`<div class="box sum"><span class="lbl">Ý c, Cách 2</span>$B=A\neq O=C$ ⇒ $B\neq C$ mà $AB=AC$ ✔. Đúng bản chất: $A(B-C)=A\cdot A=O$ với $B-C=A\neq O$. ≈ 30 giây.</div>`,
            say: "Và B khác C vì B bằng A khác ma trận không, còn C bằng ma trận không. Vậy A B bằng A C mà B khác C. Cách này nhanh nhất vì không phải tính thêm gì, chỉ tái sử dụng ý a. Nó cũng cho thấy bản chất: A nhân B trừ C bằng A nhân A bằng ma trận không, với B trừ C chính là A khác không. Điều này tương ứng với ước của không: A nhân A bằng không dù A khác không." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý — Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a1. $E_{12}$</td><td>Ch. II §2.3</td><td>≈ 30 s</td><td>Cần 1 ví dụ</td></tr><tr><td>a2. Vết 0, det 0</td><td>Ch. II Bài 18</td><td>≈ 1 phút</td><td>Hỏi mọi $A$</td></tr><tr><td>b1. Ma trận đổi chỗ</td><td>Ch. II §2.7</td><td>≈ 30 s</td><td>Cần 1 ví dụ</td></tr><tr><td>b2. Vết 0, det $-1$</td><td>Ch. II Bài 18–19</td><td>≈ 1 phút</td><td>Hỏi mọi $A$</td></tr></table>`,
            say: "Bảng so sánh. Ý a và ý b đều có cách một dùng ma trận ít số không hoặc ma trận đổi chỗ, khoảng ba mươi giây, kiến thức chương hai. Cách hai dùng vết và định thức theo bài mười tám, khoảng một phút, tiện khi đề hỏi tất cả ma trận thỏa mãn. Bảng tiếp theo cho cách ba của ý b và hai cách của ý c." },
          { html: R`<table class="mini"><tr><td><b>Ý — Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>b3. Phép đối xứng</td><td>Ch. IV</td><td>≈ 1 phút</td><td>Muốn hiểu hình học</td></tr><tr><td>c1. $A=E_{11}$ xóa dòng 2</td><td>Ch. II §2.3</td><td>≈ 1 phút</td><td>Làm độc lập</td></tr><tr><td>c2. Tái chế ý a</td><td>Ch. II §2.3</td><td>≈ 30 s</td><td>Đã làm xong ý a</td></tr></table>`,
            say: "Cách ba của ý b dùng chương bốn, phép đối xứng, khoảng một phút, giúp hiểu hình học nhưng không nhanh hơn. Ý c, cách một, chọn A bằng E một một xóa dòng hai, khoảng một phút. Cách hai tái chế ý a, chỉ khoảng ba mươi giây vì không phải tính lại, nhưng phụ thuộc vào ý a." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Cả ba ý: ma trận <b>nhiều số 0</b> (Cách 1). Mỗi ý dưới 1 phút. Ý c) có thể “tái chế” ý a) — nhưng ghi thêm một câu vì sao $A$ phải suy biến.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Tìm ví dụ ⇒ thử ma trận nhiều số 0 trước; chỉ dùng vết–định thức khi đề hỏi <b>tất cả</b>.</div>`,
            say: "Cho bài này, cả ba ý đều dùng cách một, ma trận có nhiều số không, mỗi ý dưới một phút. Với ý c, em có thể tái chế ý a, nhưng nhớ ghi thêm một câu giải thích vì sao A phải không khả nghịch. Quy tắc chung cho bài tương tự: tìm ví dụ thì thử ma trận nhiều số không trước; chỉ dùng vết và định thức khi đề hỏi tất cả ma trận thỏa mãn điều kiện." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Thủ phạm là ma trận suy biến</span>$AB=AC$ và $A$ khả nghịch ⇒ nhân trái $A^{-1}$ được $B=C$. Vậy ví dụ ý a), c) luôn cần $\det A=0$.</div><div class="callout">Ý b): $A^2=I$ thì $A$ lại khả nghịch, $A^{-1}=A$.</div>`,
            say: "Mẹo thứ nhất: ma trận suy biến là thủ phạm làm hỏng luật giản ước. Nếu A khả nghịch và A B bằng A C thì nhân bên trái với A nghịch đảo được B bằng C. Vậy ví dụ cho ý a và ý c luôn có định thức của A bằng không. Ngược lại ở ý b, A bình phương bằng I nghĩa là A nhân A bằng I, nên A khả nghịch và nghịch đảo của A chính là A." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử lại 10–30 giây</span>Ý c): $B-C=\begin{pmatrix}0&0\\0&-1\end{pmatrix}$, $\ A(B-C)$: dòng 1 $(1,0)$ nhân hai cột đều ra $0$, dòng 2 toàn 0 ⇒ $O$ ✔. Ý a), b): tính vết và định thức.</div>`,
            say: "Cách thử lại nhanh. Với ý c, tính B trừ C: dòng một là không, không; dòng hai là không, trừ một. Nhân A với ma trận đó: dòng một của A là một, không, nhân với hai cột đều ra không, vì cột một là không, không và cột hai là không, trừ một: một nhân không cộng không nhân trừ một bằng không. Dòng hai của A toàn số không. Kết quả là ma trận không, đúng. Với ý a và ý b, chỉ cần tính vết và định thức." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo ý b)</span>Đề chỉ đòi $A\neq I_2$ ⇒ $A=-I_2$ cũng được: $(-I_2)^2=I_2$. Nhưng nên trình bày thêm ví dụ không phải $\pm I$ để đủ ý nghĩa.</div><div class="box warn"><span class="lbl">Bẫy</span>• Đề ghi $B\neq C$: phải chỉ rõ $B\neq C$ ở phần tử nào, và tính <b>cả</b> $AB$ lẫn $AC$.<br>• Chỉ nhân một bên, hoặc quên kiểm $A\neq O$.</div>`,
            say: "Mẹo cho ý b. Đề chỉ đòi A khác I hai nên A bằng trừ I hai cũng thỏa, vì trừ I hai bình phương bằng I hai. Nhưng để thể hiện đúng ý nghĩa, em nên đưa thêm ví dụ không phải I hay trừ I, như ma trận đổi chỗ. Hai bẫy hay gặp ở ý c: một là quên chỉ rõ B khác C ở phần tử nào, hai là chỉ tính A B mà không tính A C. Cũng đừng quên kiểm tra điều kiện A khác ma trận không ở ý a." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và ghi nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$<br>b) $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$<br>c) $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $B=I_2$, $C=\begin{pmatrix}1&0\\0&2\end{pmatrix}$</div>`,
            say: "Tóm tắt đáp số. Ý a: A bằng không, một, không, không. Ý b: A bằng không, một, một, không, ma trận đổi chỗ. Ý c: A bằng một, không, không, không; B là ma trận đơn vị I hai; C là một, không, không, hai. Cả ba đều được kiểm bằng cách nhân thật từng phần tử. Ba ví dụ này cho thấy ma trận có ước của không, có căn bậc hai của I khác cộng trừ I, và không giản ước được." },
          { html: R`<div class="callout">🎯 Đề thi: tìm ví dụ ⇒ ma trận <b>nhiều số 0</b> ($E_{ij}$, ma trận đổi chỗ, ma trận chéo) và <b>tính đủ từng phần tử</b>; $AB=AC$, $B\neq C$ ⇒ $A$ phải <b>suy biến</b>. Vết–định thức chỉ khi hỏi “tất cả”.</div>`,
            say: "Chiến lược thi. Gặp bài tìm ví dụ, chọn ma trận nhiều số không như E i j, ma trận đổi chỗ, ma trận chéo, và nhớ tính đủ từng phần tử. Với A B bằng A C mà B khác C, chọn A suy biến, ví dụ có một dòng toàn số không. Chỉ dùng vết và định thức khi đề hỏi tất cả các ma trận thỏa mãn. Video tiếp theo là bài ba, đúng hay sai ba mệnh đề về phép nhân ma trận." }
        ]}
      ]}
    ]
  };
})();
