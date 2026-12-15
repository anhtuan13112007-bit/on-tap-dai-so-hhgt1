/* Video giải bài — Chương 3, e10: Bài 10 — Giáo trình (ĐLTT của ba đa thức có tham số m) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e10"] = {
    id: "g-e10", title: "Bài 10 — tìm m để ba đa thức độc lập tuyến tính: thực hành định thức thật chậm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 10 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong không gian $\mathbb R_2[X]$, cho $p=2X^2+X+1$, $q=X^2+3X+1$, $r=-2X^2+X+m$. Xác định $m\in\mathbb R$ để $p,q,r$ độc lập tuyến tính.</div>`,
            say: "Chào em. Đây là video bài mười, chương ba. Trong không gian các đa thức bậc nhỏ hơn hoặc bằng hai, cho ba đa thức. Đa thức p bằng hai X bình cộng X cộng một. Đa thức q bằng X bình cộng ba X cộng một. Đa thức r bằng trừ hai X bình cộng X cộng m. Hãy tìm m để ba đa thức này độc lập tuyến tính." },
          { html: R`<div class="chips"><span class="chip c1">3 đa thức</span><span class="chip c2">$\mathbb R_2[X]$ có số chiều 3</span><span class="chip c3">tham số $m$ chỉ ở $r$</span></div><div class="callout">Hỏi “để ĐLTT” ⇒ đáp số có dạng <b>$m\neq\dots$</b>, không phải $m=\dots$.</div>`,
            say: "Thầy gạch chân ba điều. Một: có đúng ba đa thức. Hai: không gian các đa thức bậc nhỏ hơn hoặc bằng hai có số chiều bằng ba. Ba vector trong không gian ba chiều, con số này rất đẹp. Ba: tham số m chỉ nằm ở đa thức r. Và đề hỏi để độc lập, nên đáp số sẽ là m khác một giá trị nào đó. Video này thầy sẽ đi thật chậm phần tính định thức, đọc từng tích." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 — tham số, ba vector trong không gian ba chiều", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 5: vector chứa tham số</span><span class="chip c2">Số vector $=$ số chiều $=3$</span><span class="chip c3">⇒ ưu tiên định thức</span></div>`,
            say: "Nhận diện. Đây là dạng năm: các vector chứa tham số, hỏi giá trị tham số để hệ độc lập hoặc phụ thuộc tuyến tính. Dấu hiệu quyết định ở đây là số vector bằng số chiều, cùng bằng ba. Khi đó ma trận tọa độ là ma trận vuông, nên ta có công cụ mạnh nhất là định thức. Dạng năm còn trường hợp số vector ít hơn số chiều, nhưng video này không cần đến." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: định thức — Ch. V §1.5, §3.2</span><span class="chip c2">Cách 2: khử Gauss — Ch. II §2.9</span><span class="chip c3">Cách 3: biểu diễn tuyến tính</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: định thức của ma trận tọa độ, thuộc chương năm. Thầy sẽ làm cách này hai lần: một lần bằng Sarrus, một lần bằng khai triển theo dòng. Cách hai: khử Gauss, đặt tham số ở dòng cuối, thuộc chương hai. Cách ba: đưa về biểu diễn tuyến tính, hỏi khi nào r thuộc không gian sinh bởi p và q. Cách ba còn cho luôn hệ thức liên hệ." },
          { html: R`<div class="box warn"><span class="lbl">Mục tiêu video</span>Tính định thức cấp 3 <b>không sai một dấu</b>: đọc từng tích, trừ cả cụm, thử lại bằng một cách khác.</div>`,
            say: "Mục tiêu của video này là tính định thức cấp ba mà không sai một dấu. Thầy sẽ đọc từng tích một, nhắc em trừ cả cụm ở bước cuối, và thử lại bằng cách khác. Em hãy dừng video đúng chỗ thầy nhắc và tự tính trước, rồi mới so với thầy. Làm như vậy hiệu quả hơn nhiều so với chỉ ngồi xem." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Tọa độ, định thức, Sarrus, khai triển", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III §2.5 — đồng nhất đa thức với vector hệ số</span>$\mathbb R_2[X]$ có cơ sở $(1,X,X^2)$, $\dim=3$. Đa thức $c+bX+aX^2\leftrightarrow(c,b,a)$. Tương ứng này giữ phép cộng và nhân số ⇒ <b>đa thức ĐLTT $\iff$ vector tọa độ ĐLTT</b>.</div>`,
            say: "Lý thuyết thứ nhất, chương ba, mục hai chấm năm. Không gian đa thức bậc nhỏ hơn hoặc bằng hai có cơ sở là một, X, X bình, nên có số chiều ba. Mỗi đa thức c cộng b X cộng a X bình tương ứng với bộ ba c, b, a. Tương ứng này giữ phép cộng và nhân số. Vì thế đa thức độc lập tuyến tính khi và chỉ khi các vector tọa độ độc lập tuyến tính." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.5, §3.2 — định thức và ĐLTT</span>$n$ vector trong $K^n$ ĐLTT $\iff$ định thức ma trận tọa độ $\neq0$. Xếp vector thành dòng hay cột đều được, vì $\det\,{}^tA=\det A$.</div>`,
            say: "Lý thuyết thứ hai, chương năm, mục một chấm năm và ba chấm hai. Đúng n vector trong không gian n chiều thì độc lập tuyến tính khi và chỉ khi định thức của ma trận tọa độ khác không. Xếp các vector thành dòng hay thành cột đều được, vì định thức không đổi khi chuyển vị. Đó là lý do ở dưới thầy xếp thẳng ba vector thành ba dòng cho dễ nhìn." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §1.5 — Sarrus (cấp 3)</span>$\det=(a_{11}a_{22}a_{33}+a_{21}a_{32}a_{13}+a_{31}a_{12}a_{23})-(a_{13}a_{22}a_{31}+a_{23}a_{32}a_{11}+a_{33}a_{12}a_{21})$</div>`,
            say: "Công thức Sarrus cho định thức cấp ba: ba tích xuôi trừ ba tích ngược. Ba tích xuôi là a một một a hai hai a ba ba; a hai một a ba hai a một ba; a ba một a một hai a hai ba. Ba tích ngược là a một ba a hai hai a ba một; a hai ba a ba hai a một một; a ba ba a một hai a hai một. Mỗi tích lấy đúng một phần tử ở mỗi dòng và mỗi cột." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo dòng $i$</span>$\det A=\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$. Dấu bàn cờ dòng 3: $+\ -\ +$.<br><span class="hl">Nhận xét 2.2 (Ch. III):</span> $p,q$ ĐLTT thì $p,q,r$ PTTT $\iff r\in L(p,q)$.</div>`,
            say: "Công thức khai triển theo dòng i: tổng của trừ một mũ i cộng j, nhân a i j, nhân định thức con bỏ dòng i cột j. Dấu bàn cờ của dòng ba là cộng, trừ, cộng. Thêm một kết quả cho cách ba, nhận xét ở mục hai chấm hai chương ba: nếu p và q độc lập thì p, q, r phụ thuộc khi và chỉ khi r nằm trong không gian sinh bởi p và q." }
        ]}
      ]},

      /* ================= CÁCH 1a — SARRUS ================= */
      { sec: "Cách 1 — Định thức: Sarrus", title: "Ba chéo xuôi trừ ba chéo ngược (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lấy tọa độ $p,q,r$ theo $(1,X,X^2)$, xếp thành 3 dòng, tính định thức bằng Sarrus — viết riêng 3 tích xuôi và 3 tích ngược.</div>`,
            say: "Cách một, định thức bằng Sarrus. Em hãy dừng video và thử làm theo cách này trước. Lấy tọa độ của p, q, r theo cơ sở một, X, X bình, xếp thành ba dòng. Viết riêng ba tích xuôi và ba tích ngược, tính tổng từng nhóm, rồi lấy tổng xuôi trừ tổng ngược. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$p=1+1\cdot X+2X^2\ \Rightarrow\ (1,1,2)$</span></div><div class="step"><b class="n">2</b><span>$q=1+3X+1\cdot X^2\ \Rightarrow\ (1,3,1)$</span></div><div class="step"><b class="n">3</b><span>$r=m+1\cdot X-2X^2\ \Rightarrow\ (m,1,-2)$</span></div>`,
            say: "Đọc tọa độ theo thứ tự hệ số tự do, hệ số X, hệ số X bình. Đa thức p: hệ số tự do một, hệ số X là một, hệ số X bình là hai, vậy p ứng với một, một, hai. Đa thức q: một, ba, một. Đa thức r: hệ số tự do là m, hệ số X là một, hệ số X bình là trừ hai, vậy r ứng với m, một, trừ hai. Em chọn thứ tự nào cũng được, nhưng phải giữ nguyên cho cả ba." },
          { html: R`$$\Delta=\begin{vmatrix}1&1&2\\1&3&1\\m&1&-2\end{vmatrix}$$<div class="callout">Dòng 1 $=p$, dòng 2 $=q$, dòng 3 $=r$. Ô $a_{31}=m$ là chỗ duy nhất có tham số.</div>`,
            say: "Xếp thành ma trận ba nhân ba, gọi định thức là delta. Dòng một là p, dòng hai là q, dòng ba là r. Các phần tử: a một một bằng một, a một hai bằng một, a một ba bằng hai; a hai một bằng một, a hai hai bằng ba, a hai ba bằng một; a ba một bằng m, a ba hai bằng một, a ba ba bằng trừ hai. Tham số m chỉ nằm ở ô a ba một." },
          { html: R`<div class="step"><b class="n">4</b><span>Xuôi: $1\cdot3\cdot(-2)=-6$; $\ 1\cdot1\cdot2=2$; $\ m\cdot1\cdot1=m$</span></div>$$-6+2+m=m-4$$`,
            say: "Ba tích xuôi. Tích thứ nhất: a một một bằng một, a hai hai bằng ba, a ba ba bằng trừ hai, tích bằng trừ sáu. Tích thứ hai: a hai một bằng một, a ba hai bằng một, a một ba bằng hai, tích bằng hai. Tích thứ ba: a ba một bằng m, a một hai bằng một, a hai ba bằng một, tích bằng m. Tổng ba tích xuôi: trừ sáu cộng hai cộng m, bằng m trừ bốn." },
          { html: R`<div class="step"><b class="n">5</b><span>Ngược: $2\cdot3\cdot m=6m$; $\ 1\cdot1\cdot1=1$; $\ (-2)\cdot1\cdot1=-2$</span></div>$$6m+1-2=6m-1$$`,
            say: "Ba tích ngược. Tích thứ nhất: a một ba bằng hai, a hai hai bằng ba, a ba một bằng m, tích bằng sáu m. Tích thứ hai: a hai ba bằng một, a ba hai bằng một, a một một bằng một, tích bằng một. Tích thứ ba: a ba ba bằng trừ hai, a một hai bằng một, a hai một bằng một, tích bằng trừ hai. Tổng ba tích ngược: sáu m cộng một trừ hai, bằng sáu m trừ một." },
          { html: R`$$\Delta=(m-4)-(6m-1)=m-4-6m+1=-5m-3$$<div class="callout">Trừ <b>cả cụm</b>: $-(6m-1)=-6m+1$. Sai dấu chỗ này là lỗi số một.</div>`,
            say: "Lấy tổng xuôi trừ tổng ngược: m trừ bốn, trừ cả cụm sáu m trừ một. Mở ngoặc: m trừ bốn trừ sáu m cộng một. Gom m: m trừ sáu m bằng trừ năm m. Gom số: trừ bốn cộng một bằng trừ ba. Vậy delta bằng trừ năm m trừ ba. Bẫy lớn nhất ở đây là quên đổi dấu số hạng thứ hai khi mở ngoặc, em nhớ trừ một cụm thì mọi số hạng trong cụm đổi dấu." },
          { html: R`$$-5m-3\neq0\iff m\neq-\frac35$$<div class="callout">Cách 1 (Sarrus) ≈ 2 phút. Kết luận: ĐLTT $\iff m\neq-\dfrac35$.</div>`,
            say: "Kết luận, theo chương năm: ba vector độc lập khi và chỉ khi định thức khác không. Trừ năm m trừ ba khác không, tức m khác trừ ba phần năm. Vậy ba đa thức độc lập tuyến tính khi m khác trừ ba phần năm. Còn khi m bằng trừ ba phần năm thì định thức bằng không, ba đa thức phụ thuộc. Cách này mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 1b — KHAI TRIỂN ================= */
      { sec: "Cách 1 — Định thức: khai triển dòng 3", title: "Khai triển theo dòng chứa tham số (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khai triển $\Delta$ theo dòng 3 $(m,1,-2)$: viết dấu $+\,-\,+$, ba định thức con cấp 2, rồi ghép.</div>`,
            say: "Cách một, bản thứ hai: khai triển theo dòng ba, là dòng chứa tham số m. Em hãy dừng video và thử làm theo cách này trước. Viết dấu cộng, trừ, cộng của dòng ba, tính ba định thức con cấp hai, rồi ghép lại. Kết quả phải khớp với Sarrus, đó chính là cách thử lại tốt nhất.", wait: 60 },
          { html: R`$$\Delta=m\cdot M_{31}-1\cdot M_{32}+(-2)\cdot M_{33}$$<div class="callout">Dấu bàn cờ dòng 3: ô $(3,1)$ là $+$, ô $(3,2)$ là $-$, ô $(3,3)$ là $+$. $M_{3j}$ là định thức con bỏ dòng 3, cột $j$.</div>`,
            say: "Công thức khai triển theo dòng ba. Số hạng thứ nhất: phần tử m, dấu cộng, nhân định thức con M ba một. Số hạng thứ hai: phần tử một, dấu trừ, nhân M ba hai. Số hạng thứ ba: phần tử trừ hai, dấu cộng, nhân M ba ba. Ba định thức con M đều cấp hai, dễ tính." },
          { html: R`<div class="step"><b class="n">1</b><span>$M_{31}$: bỏ dòng 3, cột 1 $\Rightarrow\begin{vmatrix}1&2\\3&1\end{vmatrix}=1\cdot1-2\cdot3=-5$</span></div>`,
            say: "Định thức con M ba một: bỏ dòng ba và cột một, còn dòng một là một, hai và dòng hai là ba, một. Định thức cấp hai bằng đường chéo chính trừ đường chéo phụ: một nhân một bằng một, trừ hai nhân ba bằng sáu. Một trừ sáu bằng trừ năm. Vậy M ba một bằng trừ năm." },
          { html: R`<div class="step"><b class="n">2</b><span>$M_{32}$: bỏ dòng 3, cột 2 $\Rightarrow\begin{vmatrix}1&2\\1&1\end{vmatrix}=1\cdot1-2\cdot1=-1$</span></div><div class="step"><b class="n">3</b><span>$M_{33}$: bỏ dòng 3, cột 3 $\Rightarrow\begin{vmatrix}1&1\\1&3\end{vmatrix}=1\cdot3-1\cdot1=2$</span></div>`,
            say: "Định thức con M ba hai: bỏ cột hai, còn một, hai ở dòng một và một, một ở dòng hai. Một nhân một trừ hai nhân một, bằng một trừ hai, bằng trừ một. Định thức con M ba ba: bỏ cột ba, còn một, một và một, ba. Một nhân ba trừ một nhân một, bằng ba trừ một, bằng hai. Vậy M ba hai bằng trừ một, M ba ba bằng hai." },
          { html: R`$$\Delta=m(-5)-1\cdot(-1)+(-2)\cdot2=-5m+1-4=-5m-3$$<div class="callout">Khớp Sarrus. Cách 1 (khai triển dòng 3) ≈ 2 phút.</div>`,
            say: "Thay vào: m nhân trừ năm bằng trừ năm m. Số hạng thứ hai: trừ một nhân trừ một bằng cộng một. Số hạng thứ ba: trừ hai nhân hai bằng trừ bốn. Cộng lại: trừ năm m cộng một trừ bốn, bằng trừ năm m trừ ba. Khớp hoàn toàn với Sarrus, nên em tin được đáp số. Để ý: hệ số của m chính là trừ năm, đọc thẳng từ định thức con M ba một." }
        ]}
      ]},

      /* ================= CÁCH 2 — GAUSS ================= */
      { sec: "Cách 2 — Khử Gauss có tham số", title: "Tham số ở dòng cuối, không chia cho biểu thức chứa m (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xếp $p,q,r$ thành dòng (đặt $r$ cuối). Khử cột 1 rồi cột 2; <b>không chia</b> cho biểu thức chứa $m$. Dòng cuối ra gì?</div>`,
            say: "Cách hai, khử Gauss có tham số. Em hãy dừng video và thử làm theo cách này trước. Xếp p, q, r thành ba dòng, r ở cuối vì r chứa tham số. Khử cột một, rồi cột hai. Lưu ý quan trọng: không được chia cho biểu thức có chứa m, vì biểu thức đó có thể bằng không. Em quan sát dòng cuối cùng sẽ ra biểu thức nào.", wait: 90 },
          { html: R`$$\begin{pmatrix}1&1&2\\1&3&1\\m&1&-2\end{pmatrix}$$<div class="callout">Hạng $=3\iff$ ĐLTT (Ch. III §2.6). Dòng 1 có trụ $1$ — không cần chia gì.</div>`,
            say: "Ma trận dòng: p, q, r. Hạng của ma trận bằng ba khi và chỉ khi ba vector độc lập, theo mục hai chấm sáu chương ba. Trụ ở góc trên trái là số một, nên khi khử không phải chia, không sinh phân số, và cũng không chia cho m." },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2\to D_2-D_1$: $(1,3,1)-(1,1,2)=(0,2,-1)$</span></div>`,
            say: "Dòng hai trừ dòng một. Phần tử đầu: một trừ một bằng không. Phần tử giữa: ba trừ một bằng hai. Phần tử cuối: một trừ hai bằng trừ một. Dòng hai mới là không, hai, trừ một." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3\to D_3-mD_1$: $(m,1,-2)-m(1,1,2)=(0,\ 1-m,\ -2-2m)$</span></div>`,
            say: "Dòng ba trừ m lần dòng một. M lần dòng một là m, m, hai m. Phần tử đầu: m trừ m bằng không. Phần tử giữa: một trừ m. Phần tử cuối: trừ hai trừ hai m. Dòng ba mới là không, một trừ m, trừ hai trừ hai m. Cột một đã sạch phía dưới trụ." },
          { html: R`$$\begin{pmatrix}1&1&2\\0&2&-1\\0&1-m&-2-2m\end{pmatrix}$$<div class="callout">Trụ thứ hai là $2$ (không chứa $m$) ⇒ khử tiếp mà <b>không chia</b>: dùng $2D_3-(1-m)D_2$.</div>`,
            say: "Ta được ma trận này. Trụ thứ hai là số hai, không chứa m. Để khử số một trừ m ở dưới, thay vì chia cho hai, thầy nhân dòng ba với hai rồi trừ một trừ m lần dòng hai. Nhân cả dòng với số hai khác không thì hạng không đổi. Cách làm này tránh hẳn phân số." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 2: $2(1-m)-(1-m)\cdot2=0$</span></div><div class="step"><b class="n">4</b><span>Cột 3: $2(-2-2m)-(1-m)(-1)=-4-4m+1-m=-5m-3$</span></div>`,
            say: "Tính dòng ba mới. Phần tử cột hai: hai nhân một trừ m, trừ một trừ m nhân hai, bằng không. Phần tử cột ba: hai nhân trừ hai trừ hai m bằng trừ bốn trừ bốn m; trừ một trừ m nhân trừ một bằng cộng một trừ m. Cộng lại: trừ bốn trừ bốn m cộng một trừ m, bằng trừ năm m trừ ba." },
          { html: R`$$\begin{pmatrix}1&1&2\\0&2&-1\\0&0&-5m-3\end{pmatrix}$$<div class="callout">Hạng $=3\iff-5m-3\neq0\iff m\neq-\frac35$. Với $m=-\frac35$ dòng cuối bằng $O$ ⇒ hạng $2$ ⇒ PTTT. Khớp Cách 1. ≈ 3 phút.</div>`,
            say: "Ma trận tam giác. Hai trụ đầu là một và hai, luôn khác không. Hạng bằng ba khi và chỉ khi phần tử cuối trừ năm m trừ ba khác không, tức m khác trừ ba phần năm. Còn khi m bằng trừ ba phần năm, dòng cuối toàn số không, hạng chỉ bằng hai, ba vector phụ thuộc. Khớp hoàn toàn với cách một, và biểu thức trừ năm m trừ ba lại xuất hiện, đó là dấu hiệu kiểm tra tốt." }
        ]}
      ]},

      /* ================= CÁCH 3 — BIỂU DIỄN ================= */
      { sec: "Cách 3 — Đưa về biểu diễn tuyến tính", title: "Khi nào r thuộc không gian sinh của p, q? (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chứng tỏ $p,q$ không tỉ lệ. Tìm $a,b$ để $r=ap+bq$ bằng cách so sánh hệ số $X^2$, $X$, hệ số tự do. Rút ra điều kiện cho $m$.</div>`,
            say: "Cách ba, đưa về biểu diễn tuyến tính. Em hãy dừng video và thử làm theo cách này trước. Trước hết chứng tỏ p và q không tỉ lệ. Sau đó tìm hai số a, b sao cho r bằng a p cộng b q, bằng cách so sánh hệ số của X bình, của X và hệ số tự do. Hai phương trình đầu cho a và b, phương trình thứ ba cho điều kiện của m.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$p\leftrightarrow(1,1,2)$, $q\leftrightarrow(1,3,1)$: tọa độ đầu bằng nhau, tọa độ giữa khác nhau ⇒ <b>không tỉ lệ</b> ⇒ $p,q$ ĐLTT.</span></div><div class="callout">Nhận xét 2.2: $p,q,r$ PTTT $\iff r=ap+bq$.</div>`,
            say: "Bước một: p ứng với một, một, hai; q ứng với một, ba, một. Nếu q bằng k lần p thì tọa độ đầu cho k bằng một, nhưng tọa độ giữa cho ba bằng một nhân một, vô lý. Vậy hai vector không tỉ lệ, tức độc lập. Theo nhận xét ở mục hai chấm hai: p, q, r phụ thuộc tuyến tính khi và chỉ khi r bằng a p cộng b q." },
          { html: R`<div class="step"><b class="n">2</b><span>$r=ap+bq$: $\ X^2:\ 2a+b=-2$; $\ X:\ a+3b=1$; $\ \text{hằng}:\ a+b=m$</span></div>`,
            say: "Bước hai: viết r bằng a p cộng b q rồi so sánh từng hệ số. Hệ số X bình: hai a cộng b bằng trừ hai. Hệ số X: a cộng ba b bằng một. Hệ số tự do: a cộng b bằng m. Hai phương trình đầu không chứa m nên giải được ngay hai ẩn a và b." },
          { html: R`<div class="step"><b class="n">3</b><span>Từ $a+3b=1$: $a=1-3b$. Thế vào $2a+b=-2$: $2-6b+b=-2$</span></div>$$2-5b=-2\ \Rightarrow\ b=\frac45,\quad a=1-\frac{12}5=-\frac75$$`,
            say: "Bước ba: từ phương trình hệ số X, rút a bằng một trừ ba b. Thế vào phương trình đầu: hai trừ sáu b cộng b bằng trừ hai, tức hai trừ năm b bằng trừ hai. Suy ra năm b bằng bốn, b bằng bốn phần năm. Khi đó a bằng một trừ mười hai phần năm, bằng trừ bảy phần năm." },
          { html: R`$$m=a+b=-\frac75+\frac45=-\frac35$$<div class="callout">PTTT $\iff m=-\frac35$. Vậy ĐLTT $\iff m\neq-\frac35$ — khớp Cách 1, 2.</div>`,
            say: "Bước bốn: phương trình hệ số tự do cho m bằng a cộng b, bằng trừ bảy phần năm cộng bốn phần năm, bằng trừ ba phần năm. Như vậy r chỉ nằm trong không gian sinh của p và q khi m đúng bằng trừ ba phần năm. Suy ra ba đa thức phụ thuộc khi m bằng trừ ba phần năm, và độc lập khi m khác trừ ba phần năm. Cả ba cách cùng một đáp số." },
          { html: R`<div class="box sum"><span class="lbl">Hệ thức khi $m=-\frac35$</span>$r=-\frac75p+\frac45q\ \Rightarrow\ 5r=-7p+4q$ $$7p-4q+5r=0$$</div>`,
            say: "Phần thưởng của cách ba: có luôn hệ thức liên hệ. Với m bằng trừ ba phần năm, r bằng trừ bảy phần năm p cộng bốn phần năm q. Nhân hai vế với năm: năm r bằng trừ bảy p cộng bốn q. Chuyển vế: bảy p trừ bốn q cộng năm r bằng không. Cách một và cách hai chỉ cho điều kiện, muốn hệ thức còn phải giải thêm hệ." },
          { html: R`<div class="step"><b class="n">5</b><span>Thử lại với $r\leftrightarrow(-\frac35,1,-2)$: hệ số tự do $7-4-3=0$; hệ số $X$: $7-12+5=0$; hệ số $X^2$: $14-4-10=0$ ✔</span></div>`,
            say: "Thử lại trong ba mươi giây. Hệ số tự do: bảy nhân một, trừ bốn nhân một, cộng năm nhân trừ ba phần năm, tức bảy trừ bốn trừ ba, bằng không. Hệ số X: bảy trừ mười hai cộng năm bằng không. Hệ số X bình: mười bốn trừ bốn trừ mười bằng không. Cả ba bằng không, hệ thức đúng. Cách ba mất khoảng hai phút và cho nhiều thông tin nhất." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1a Sarrus</td><td>Ch. V §1.5</td><td>≈ 2 phút</td><td>🏆 chỉ hỏi ĐLTT</td></tr><tr><td>1b khai triển dòng 3</td><td>Ch. V §3.2</td><td>≈ 2 phút</td><td>Để kiểm lại</td></tr><tr><td>2 Gauss</td><td>Ch. II §2.9</td><td>≈ 3 phút</td><td>Tham số nhiều chỗ</td></tr><tr><td>3 biểu diễn</td><td>Ch. III §2.2</td><td>≈ 2 phút</td><td>Cần hệ thức</td></tr></table>`,
            say: "Bảng so sánh. Cách một bằng Sarrus khoảng hai phút, cách một bằng khai triển dòng ba cũng khoảng hai phút, dùng để kiểm lại. Cách hai khử Gauss khoảng ba phút, dài nhất vì phải tính cả hai phép khử. Cách ba, biểu diễn tuyến tính, khoảng hai phút nhưng cho thêm hệ thức. Chênh lệch không lớn, nên chọn cách em ít nhầm nhất." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: ba vector trong không gian 3 chiều ⇒ một định thức cấp 3 (Sarrus), dưới 2 phút, rồi <b>kiểm bằng khai triển</b> dòng chứa $m$. Muốn thêm hệ thức ⇒ Cách 3.</div>`,
            say: "Cho bài này, cách nên chọn là cách một: ba vector trong không gian ba chiều thì tính ngay một định thức cấp ba, dưới hai phút. Tính xong hãy kiểm bằng cách khai triển theo dòng chứa m, như vậy hai cách độc lập cùng ra một kết quả. Nếu đề hỏi thêm hệ thức liên hệ, chuyển sang cách ba, vì nó cho hệ thức gần như miễn phí." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Đúng $n$ vector trong không gian $n$ chiều ⇒ <b>định thức</b>. Ít vector hơn số chiều ⇒ không có định thức vuông ⇒ khử Gauss hoặc biểu diễn (xem Bài 8). Cần hệ thức ⇒ biểu diễn.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Một: đúng n vector trong không gian n chiều thì dùng định thức. Hai: nếu số vector ít hơn số chiều, ma trận không vuông nên không có định thức, khi đó dùng khử Gauss hoặc biểu diễn một vector qua các vector còn lại, em sẽ thấy trong video bài tám. Ba: nếu đề đòi hệ thức liên hệ thì cách biểu diễn tiện nhất." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo: định thức là hàm bậc nhất của $m$</span>$m$ chỉ ở một ô ⇒ $\Delta=(\text{hệ số})\cdot m+(\text{hằng})$. Hệ số của $m$ là <b>phần bù đại số</b> của ô đó. Ở đây ô $(3,1)$ mang dấu $+$ và định thức con là $M_{31}=-5$.</div>`,
            say: "Mẹo thứ nhất. Tham số m chỉ nằm ở một ô, nên định thức là hàm bậc nhất của m: một số nhân m cộng một hằng số. Số nhân m chính là phần bù đại số của ô chứa m. Ở đây đó là định thức con một, hai, ba, một, với dấu cộng, bằng trừ năm. Nhìn vào là biết ngay hệ số của m bằng trừ năm, nên không bao giờ chứa m bình phương." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây: lấy $m=0$</span>$m=0$: $\begin{vmatrix}1&1&2\\1&3&1\\0&1&-2\end{vmatrix}$, khai triển cột 1: $1\cdot(-6-1)-1\cdot(-2-2)=-7+4=-3$. Công thức: $-5\cdot0-3=-3$ ✔</div>`,
            say: "Mẹo thứ hai, thử lại hai mươi giây: thay m bằng không. Khi đó dòng ba là không, một, trừ hai, khai triển theo cột một chỉ còn hai số hạng. Số hạng một: một nhân sáu trừ ba trừ một, tức trừ bảy. Số hạng hai: trừ một nhân trừ hai trừ hai, tức cộng bốn. Tổng trừ ba. Công thức trừ năm m trừ ba tại m bằng không cũng ra trừ ba. Khớp." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: nghiệm có làm định thức bằng 0?</span>Thay $m=-\frac35$ vào $-5m-3$: $-5\cdot(-\frac35)-3=3-3=0$ ✔. Rồi kiểm $7p-4q+5r=O$ ở 3 hệ số.</div>`,
            say: "Mẹo thứ ba: thay giá trị tới hạn vào lại biểu thức. M bằng trừ ba phần năm: trừ năm nhân trừ ba phần năm bằng ba, ba trừ ba bằng không. Đúng. Muốn chắc hơn nữa, thay m này vào r và kiểm hệ thức bảy p trừ bốn q cộng năm r bằng không ở cả ba hệ số, như thầy đã làm. Hai phép thử này đều dưới nửa phút." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Đáp số là “$m\neq-\frac35$” (hỏi ĐLTT), không phải “$m=-\frac35$”.<br>• Sarrus: trừ <b>cả cụm</b> tổng ngược.<br>• Gauss: <b>không chia</b> cho $1-m$ (có thể $=0$).<br>• Đổi thứ tự cơ sở giữa các đa thức ⇒ sai tọa độ.</div>`,
            say: "Các bẫy hay gặp. Một: đề hỏi độc lập thì đáp số là m khác trừ ba phần năm, không phải m bằng. Em đừng đảo ngược. Hai: trong Sarrus phải trừ cả cụm tổng ngược. Ba: khi khử Gauss, không chia cho một trừ m, vì tại m bằng một biểu thức này bằng không, phép chia vô nghĩa. Bốn: lấy tọa độ phải giữ cùng một thứ tự cho cả ba đa thức, ví dụ hệ số tự do, rồi X, rồi X bình." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 10", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$p,q,r$ ĐLTT $\iff\ m\neq-\dfrac35$. Khi $m=-\dfrac35$: $\ 7p-4q+5r=O$.</div><div class="chips"><span class="chip c1">Tọa độ $(1,1,2),(1,3,1),(m,1,-2)$</span><span class="chip c2">$\Delta=-5m-3$</span></div>`,
            say: "Tóm tắt bài mười. Đáp số: ba đa thức độc lập tuyến tính khi và chỉ khi m khác trừ ba phần năm. Khi m bằng trừ ba phần năm, ba đa thức phụ thuộc và có hệ thức bảy p trừ bốn q cộng năm r bằng không. Tọa độ của ba đa thức theo cơ sở một, X, X bình là một, một, hai; một, ba, một; và m, một, trừ hai. Định thức bằng trừ năm m trừ ba." },
          { html: R`<div class="callout">🎯 Đề thi: <b>3 vector trong không gian 3 chiều ⇒ định thức</b> (Sarrus, đọc từng tích, trừ cả cụm) · kiểm bằng khai triển dòng chứa tham số · cần hệ thức ⇒ biểu diễn $r=ap+bq$. Thử lại bằng $m=0$.</div>`,
            say: "Chiến lược thi. Ba vector trong không gian ba chiều thì tính một định thức bằng Sarrus, đọc từng tích và trừ cả cụm. Kiểm lại bằng khai triển theo dòng chứa tham số, hoặc thử một giá trị cụ thể như m bằng không. Nếu đề hỏi hệ thức thì dùng cách biểu diễn. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu đáp số m khác trừ ba phần năm." }
        ]}
      ]}
    ]
  };
})();
