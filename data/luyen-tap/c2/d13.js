/* Video giải bài — Chương 2, d13: Dạng 13 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d13"] = {
    id: "g-d13", title: "Dạng 13 — giải phương trình ma trận AX = C: nhân nghịch đảo bên trái, Gauss–Jordan, và bẫy nhân sai phía", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của Dạng 13", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 13 — Phương trình ma trận</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Giải $AX=C$ với $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$, $C=\begin{pmatrix}1&0\\2&1\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là video về dạng mười ba của chương hai: giải phương trình ma trận. Ví dụ mẫu: cho A là ma trận một, hai; ba, năm, và C là ma trận một, không; hai, một. Hãy tìm ma trận X thỏa A nhân X bằng C. Ẩn lần này là cả một ma trận, không phải một con số, nên em phải để ý rất kỹ vị trí đứng của X: bên phải của A." },
          { html: R`<div class="callout">Video này trả lời 3 câu hỏi:<br>① <b>Nhận ra</b> dạng này và biết nhân vào <b>phía nào</b>?<br>② Mỗi cách làm <b>thế nào</b>, mất bao lâu?<br>③ Cách nào <b>nhanh nhất</b> khi thi?</div><div class="chips"><span class="chip c1">$X=A^{-1}C$</span><span class="chip c2">Gauss–Jordan $(A\mid C)$</span><span class="chip c3">Đặt 4 ẩn</span></div><div class="callout">Có <b>video “đôi”</b>: Bài x4 giải $XA=C$ với <b>cùng</b> $A$ và $C$ — đáp số khác hẳn.</div>`,
            say: "Video trả lời ba câu hỏi. Một: nhìn đề, làm sao nhận ra dạng này và nhân vào phía nào. Hai: mỗi cách làm thế nào và mất bao lâu. Ba: cách nào nhanh nhất khi thi. Ba cách: dùng ma trận nghịch đảo, dùng Gauss Jordan trên A cạnh C, và đặt bốn ẩn. Video này có một video đôi là Bài x bốn, giải X A bằng C với cùng A và cùng C, nhưng đáp số khác hẳn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu và các bước chung của dạng", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Khi nào nhận ra Dạng 13</span>Đề cho $A$, $C$ và <b>ẩn là một ma trận $X$</b> trong $AX=C$ hoặc $XA=C$.</div><table class="mini"><tr><td><b>Phương trình</b></td><td><b>$X$ nằm ở</b></td></tr><tr><td>$AX=C$</td><td>bên <b>phải</b> $A$</td></tr><tr><td>$XA=C$</td><td>bên <b>trái</b> $A$</td></tr></table>`,
            say: "Dấu hiệu nhận ra dạng mười ba: đề cho hai ma trận A và C, ẩn là một ma trận X xuất hiện trong A nhân X bằng C hoặc X nhân A bằng C. Điểm quan trọng nhất là vị trí của X. Nếu X đứng bên phải A, tức A nhân X, ta nhân nghịch đảo vào bên trái. Nếu X đứng bên trái A, tức X nhân A, ta nhân nghịch đảo vào bên phải. Phép nhân ma trận không giao hoán nên hai trường hợp cho hai đáp số khác nhau." },
          { html: R`<div class="box sum"><span class="lbl">Các bước chung của dạng</span><div class="step"><b class="n">1</b><span>$A$ khả nghịch: $AX=C\iff X=A^{-1}C$; $XA=C\iff X=CA^{-1}$ (nhân <b>đúng phía</b>).</span></div><div class="step"><b class="n">2</b><span>$A$ không vuông / không khả nghịch: mỗi cột $X_j$ thỏa $AX_j=C_j$ ⇒ khử Gauss <b>đồng thời</b> trên $(A\mid C)$.</span></div><div class="step"><b class="n">3</b><span>Thử lại $AX=C$.</span></div></div>`,
            say: "Ba bước chung của dạng, em chép lại. Một: nếu A khả nghịch thì A nhân X bằng C tương đương X bằng A nghịch đảo nhân C, còn X nhân A bằng C tương đương X bằng C nhân A nghịch đảo, phải nhân đúng phía. Hai: nếu A không vuông hoặc không khả nghịch, mỗi cột của X thỏa một hệ phương trình, ta khử Gauss đồng thời trên A cạnh C. Ba: luôn thử lại bằng cách nhân A với X." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $X=A^{-1}C$ — Ch. II §2.4, Bài 18</span><span class="chip c2">Cách 2: Gauss–Jordan $(A\mid C)$ — Ch. II §3.5, §3.7</span><span class="chip c3">Cách 3: đặt 4 ẩn, tách cột — Ch. II §2.3</span></div>`,
            say: "Ba cách của dạng này. Cách một, tính A nghịch đảo bằng công thức cấp hai của Bài mười tám rồi nhân với C, kiến thức mục hai chấm bốn. Cách hai, Gauss Jordan trên ma trận A cạnh C, không cần tính A nghịch đảo, kiến thức mục ba chấm năm và ba chấm bảy. Cách ba, đặt bốn ẩn p, q, r, s và tách theo cột thành hai hệ nhỏ, kiến thức mục hai chấm ba." },
          { html: R`<div class="box warn"><span class="lbl">Trường hợp $A$ suy biến</span>$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$, $AX=\binom13$ ⇒ $D_2-2D_1$ cho $0=1$ ⇒ <b>vô nghiệm</b> (không có $A^{-1}$ để nhân).</div><div class="callout">Luôn tính $\det A$ trước: $\det A\neq0$ thì mới dùng $A^{-1}$.</div>`,
            say: "Một lưu ý về trường hợp A suy biến. Ví dụ A là một, hai; hai, bốn có định thức bằng không. Phương trình A X bằng cột một, ba. Lấy dòng hai trừ hai lần dòng một, vế trái thành không, không, vế phải thành ba trừ hai, bằng một. Ta được không bằng một, vô nghiệm. Vì A không khả nghịch nên không có A nghịch đảo để nhân. Vì vậy em luôn tính định thức của A trước, khác không thì mới dùng cách một." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho ba cách", scenes: [
        { title: "Ma trận ngược, nhân từng cột, Gauss–Jordan", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — ma trận ngược</span>$A$ khả nghịch nếu có $A^{-1}$ với $A^{-1}A=AA^{-1}=I$. Nhân hai vế $AX=C$ <b>bên trái</b> với $A^{-1}$:$$A^{-1}(AX)=(A^{-1}A)X=IX=X$$</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm bốn. Ma trận A khả nghịch nếu có A nghịch đảo thỏa A nghịch đảo nhân A bằng A nhân A nghịch đảo bằng I. Từ A nhân X bằng C, ta nhân hai vế bên trái với A nghịch đảo. Vế trái là A nghịch đảo nhân A X. Dùng tính kết hợp, đây là A nghịch đảo nhân A, rồi nhân X, tức I nhân X, bằng X. Vậy X bằng A nghịch đảo nhân C. Phải nhân bên trái vì A đứng bên trái X." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 18 — cấp 2</span>$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $ad-bc\neq0$:$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$</div><div class="callout">Đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia định thức.</div>`,
            say: "Lý thuyết thứ hai, công thức nghịch đảo cho ma trận cấp hai, Bài mười tám. Ma trận a, b; c, d với a d trừ b c khác không có nghịch đảo bằng một chia a d trừ b c, nhân ma trận d, trừ b; trừ c, a. Em nhớ câu: đổi chỗ hai phần tử đường chéo chính, đổi dấu hai phần tử đường chéo phụ, rồi chia cho định thức. Đây là công cụ chính của Cách một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — nhân theo cột</span>Cột $j$ của $AX$ là $A\cdot$(cột $j$ của $X$). Do đó $AX=C$ ⇔ $AX_j=C_j$ với mỗi cột $j$.</div><div class="callout">Hai cột của $C$ ⇒ hai hệ có <b>cùng ma trận hệ số $A$</b>.</div>`,
            say: "Lý thuyết thứ ba, mục hai chấm ba, nhận xét về nhân ma trận theo cột. Cột thứ j của tích A X bằng A nhân cột thứ j của X. Vì vậy phương trình A X bằng C tương đương với việc mỗi cột X j của X thỏa A nhân X j bằng C j. Với C có hai cột, ta có hai hệ phương trình có cùng ma trận hệ số A, chỉ khác vế phải. Đây là cơ sở của Cách hai và Cách ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5, §3.7 — Gauss–Jordan</span>Biến đổi sơ cấp trên dòng của $(A\mid C)$ = nhân trái cả hai vế với $E$. Nếu $EA=I$ thì $E=A^{-1}$, nên$$(A\mid C)\longrightarrow(I\mid A^{-1}C)=(I\mid X)$$</div>`,
            say: "Lý thuyết thứ tư, Gauss Jordan, mục ba chấm năm và ba chấm bảy. Mỗi phép biến đổi sơ cấp trên dòng của ma trận A cạnh C tương đương với việc nhân bên trái cả hai vế với một ma trận E. Khi A biến thành I, tích các ma trận E chính là A nghịch đảo, và vế phải C biến thành A nghịch đảo nhân C, tức là X. Vậy chỉ cần đưa A cạnh C về I cạnh X, mà không cần tính riêng A nghịch đảo." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — X = A⁻¹C (≈ 2 phút)", title: "Công thức cấp 2 rồi nhân bên trái", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $\det A$, $A^{-1}$ bằng công thức cấp 2, rồi $X=A^{-1}C$. Chú ý <b>thứ tự</b> nhân.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của A, tính A nghịch đảo bằng công thức cấp hai, rồi tính X bằng A nghịch đảo nhân C. Chú ý thứ tự nhân: A nghịch đảo đứng trước C. Làm xong, bấm tiếp để đối chiếu với lời giải của thầy.", wait: 120 },
          { html: R`$$\det A=1\cdot5-2\cdot3=5-6=-1\neq0$$<div class="callout">$\det A\neq0$ ⇒ $A$ khả nghịch, phương trình có nghiệm duy nhất.</div>`,
            say: "Bước một, tính định thức: một nhân năm trừ hai nhân ba, bằng năm trừ sáu, bằng trừ một. Khác không, nên A khả nghịch và phương trình có nghiệm duy nhất. Thầy dặn em luôn tính định thức trước khi làm bất cứ điều gì khác, vì nếu bằng không thì cách này không dùng được." },
          { html: R`Đổi chỗ $(1,5)\to(5,1)$; đổi dấu $(2,3)\to(-2,-3)$; chia $-1$:$$A^{-1}=\frac1{-1}\begin{pmatrix}5&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$$`,
            say: "Bước hai, nghịch đảo. Đổi chỗ hai phần tử chéo chính, một và năm thành năm và một. Đổi dấu hai phần tử chéo phụ, hai và ba thành trừ hai và trừ ba. Chia cho định thức bằng trừ một, tức là đổi dấu tất cả. Ta được A nghịch đảo bằng ma trận trừ năm, hai; ba, trừ một." },
          { html: R`<div class="callout">Thử $AA^{-1}$: dòng 1 $(1,2)$ × cột 1 $(-5,3)$ $=-5+6=1$ ✔; × cột 2 $(2,-1)$ $=2-2=0$ ✔.</div>`,
            say: "Thử nhanh A nghịch đảo trước khi dùng. Dòng một của A là một, hai, nhân cột một của A nghịch đảo là trừ năm, ba: một nhân trừ năm cộng hai nhân ba, bằng trừ năm cộng sáu, bằng một. Đúng. Nhân với cột hai là hai, trừ một: một nhân hai cộng hai nhân trừ một, bằng không. Đúng. Hai phép thử này mất mười giây." },
          { html: R`$$X=A^{-1}C=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}$$<div class="callout">$A^{-1}$ đứng <b>bên trái</b> $C$ (vì $A$ đứng bên trái $X$).</div>`,
            say: "Bước ba, tính X bằng A nghịch đảo nhân C. Em chú ý A nghịch đảo đứng bên trái C, vì trong đề A đứng bên trái X. Đây là chỗ sinh viên hay nhầm nhất: viết C nhân A nghịch đảo thay vì A nghịch đảo nhân C. Thầy viết rõ ra phép nhân, A nghịch đảo ở trước, C ở sau." },
          { html: R`Hàng 1: $(-5,2)\cdot$ cột 1 $(1,2)=-5+4=-1$; $\cdot$ cột 2 $(0,1)=0+2=2$.<br>Hàng 2: $(3,-1)\cdot(1,2)=3-2=1$; $(3,-1)\cdot(0,1)=-1$.`,
            say: "Tính từng ô. Hàng một của A nghịch đảo là trừ năm, hai. Nhân cột một của C là một, hai: trừ năm nhân một cộng hai nhân hai, bằng trừ một. Nhân cột hai của C là không, một: trừ năm nhân không cộng hai nhân một, bằng hai. Hàng hai là ba, trừ một. Nhân cột một: ba nhân một trừ một nhân hai, bằng một. Nhân cột hai: ba nhân không trừ một nhân một, bằng trừ một." },
          { html: R`$$X=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$$`,
            say: "Vậy nghiệm là X bằng ma trận trừ một, hai; một, trừ một. Còn một bước quan trọng không thể bỏ: thử lại. Ở phần mẹo, thầy sẽ chỉ em thử lại trong mười giây. Cách này mất khoảng hai phút, và là cách thầy khuyên dùng khi A cấp hai khả nghịch, như ở bài này." },
          { html: R`<div class="box warn"><span class="lbl">Gọi tên video đôi — Bài x4</span>Nếu đề là $XA=C$ thì phải nhân <b>bên phải</b>: $X=CA^{-1}=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$ — <b>khác</b> $\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$.</div>`,
            say: "Thầy gọi tên video đôi. Với cùng A và cùng C, nếu đề là X nhân A bằng C thì phải nhân nghịch đảo bên phải, X bằng C nhân A nghịch đảo, và kết quả là ma trận trừ năm, hai; trừ bảy, ba. Hoàn toàn khác với trừ một, hai; một, trừ một của bài này. Chỉ vì phép nhân ma trận không giao hoán. Em xem Bài x bốn để thấy lời giải đầy đủ của trường hợp này." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Gauss–Jordan (A | C) (≈ 2 phút)", title: "Không cần tính A⁻¹", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Lập $(A\mid C)$, dùng biến đổi sơ cấp trên <b>dòng</b> đưa phần trái về $I$. Phần phải sẽ là $X$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận A cạnh C, chỉ dùng các biến đổi sơ cấp trên dòng, đưa phần bên trái về ma trận đơn vị. Khi đó phần bên phải chính là X, em không cần tính A nghịch đảo. Chú ý chỉ được biến đổi dòng, không được biến đổi cột.", wait: 90 },
          { html: R`$$(A\mid C)=\left(\begin{array}{cc|cc}1&2&1&0\\3&5&2&1\end{array}\right)$$<div class="callout">Hai cột của $C$ đi theo $A$ — giải cả hai hệ cùng lúc.</div>`,
            say: "Bước một, lập ma trận mở rộng. Bên trái là A, hai dòng: một, hai và ba, năm. Bên phải là C, hai dòng: một, không và hai, một. Mỗi cột của C là vế phải của một hệ phương trình, cả hai hệ có chung ma trận hệ số A, nên ta giải cùng lúc bằng một lần khử." },
          { html: R`$D_2\leftarrow D_2-3D_1$:$$\left(\begin{array}{cc|cc}1&2&1&0\\0&-1&-1&1\end{array}\right)$$<div class="callout">$(3,5\mid2,1)-3\,(1,2\mid1,0)=(0,-1\mid-1,1)$.</div>`,
            say: "Bước hai, khử ô dưới trái. Lấy dòng hai trừ ba lần dòng một, nhớ tác động lên cả hai vế. Ba trừ ba nhân một bằng không. Năm trừ ba nhân hai, bằng trừ một. Hai trừ ba nhân một, bằng trừ một. Một trừ ba nhân không, bằng một. Dòng hai mới là không, trừ một, gạch đứng, trừ một, một." },
          { html: R`$D_2\leftarrow-D_2$:$$\left(\begin{array}{cc|cc}1&2&1&0\\0&1&1&-1\end{array}\right)$$`,
            say: "Bước ba, đưa trụ thứ hai về một. Nhân dòng hai với trừ một, tức đổi dấu mọi phần tử của dòng hai. Dòng hai thành không, một, gạch đứng, một, trừ một. Bây giờ phần bên trái là ma trận tam giác trên với đường chéo bằng một, chỉ còn khử số hai ở ô trên phải." },
          { html: R`$D_1\leftarrow D_1-2D_2$:$$\left(\begin{array}{cc|cc}1&0&-1&2\\0&1&1&-1\end{array}\right)$$<div class="callout">$(1,2\mid1,0)-2\,(0,1\mid1,-1)=(1,0\mid-1,2)$.</div>`,
            say: "Bước bốn, khử ô trên phải. Lấy dòng một trừ hai lần dòng hai. Một trừ hai nhân không, bằng một. Hai trừ hai nhân một, bằng không. Một trừ hai nhân một, bằng trừ một. Không trừ hai nhân trừ một, bằng hai. Dòng một mới là một, không, gạch đứng, trừ một, hai." },
          { html: R`Phần trái đã thành $I$ ⇒ phần phải là $X$:$$X=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$$<div class="callout">Trùng Cách 1 ✔ — ≈ 2 phút, không phải tính $A^{-1}$.</div>`,
            say: "Phần trái đã là ma trận đơn vị, nên phần phải chính là X: trừ một, hai; một, trừ một. Trùng với Cách một. Cách hai cũng mất khoảng hai phút ở bài cấp hai này, nhưng ưu điểm lớn là không cần tính A nghịch đảo, nên với ma trận cấp ba trở lên, hoặc ma trận không vuông, nó là cách duy nhất làm được gọn." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đặt 4 ẩn, tách theo cột (≈ 4 phút)", title: "Cách “thô” nhưng không cần công thức", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đặt $X=\begin{pmatrix}p&q\\r&s\end{pmatrix}$, tính $AX$, so sánh với $C$ để lập hệ, giải hai hệ nhỏ.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Đặt X là ma trận p, q; r, s. Tính A nhân X, so sánh với C để lập bốn phương trình, tách thành hai hệ nhỏ rồi giải. Cách này không cần nhớ công thức nào, chỉ cần biết nhân ma trận và giải hệ hai ẩn. Nó là phương án an toàn khi em quên công thức.", wait: 90 },
          { html: R`$$AX=\begin{pmatrix}1&2\\3&5\end{pmatrix}\begin{pmatrix}p&q\\r&s\end{pmatrix}=\begin{pmatrix}p+2r&q+2s\\3p+5r&3q+5s\end{pmatrix}$$`,
            say: "Bước một, tính A nhân X, từng ô. Ô trên trái: một nhân p cộng hai nhân r. Ô trên phải: một nhân q cộng hai nhân s. Ô dưới trái: ba p cộng năm r. Ô dưới phải: ba q cộng năm s. Em thấy p và r luôn đi cùng nhau, q và s đi cùng nhau, đó là hai cột của X." },
          { html: R`$AX=C$ ⇒ tách theo cột:$$\begin{cases}p+2r=1\\3p+5r=2\end{cases}\qquad\begin{cases}q+2s=0\\3q+5s=1\end{cases}$$`,
            say: "Bước hai, so sánh với C, ma trận một, không; hai, một. Cột một cho hệ: p cộng hai r bằng một, và ba p cộng năm r bằng hai. Cột hai cho hệ: q cộng hai s bằng không, và ba q cộng năm s bằng một. Hai hệ có cùng hệ số ở vế trái, đó chính là A, và vế phải là hai cột của C." },
          { html: R`Hệ 1: từ $p=1-2r$: $3(1-2r)+5r=2\Rightarrow3-r=2$.<br>$$r=1,\qquad p=1-2\cdot1=-1$$`,
            say: "Giải hệ thứ nhất bằng phương pháp thế. Từ phương trình đầu, p bằng một trừ hai r. Thế vào phương trình hai: ba nhân một trừ hai r, cộng năm r, bằng hai. Khai triển, ba trừ sáu r cộng năm r, bằng ba trừ r, nên ba trừ r bằng hai, suy ra r bằng một. Khi đó p bằng một trừ hai nhân một, bằng trừ một." },
          { html: R`Hệ 2: từ $q=-2s$: $3(-2s)+5s=1\Rightarrow-s=1$.<br>$$s=-1,\qquad q=-2\cdot(-1)=2$$`,
            say: "Giải hệ thứ hai. Từ phương trình đầu, q bằng trừ hai s. Thế vào phương trình hai: ba nhân trừ hai s, cộng năm s, bằng một. Trừ sáu s cộng năm s bằng trừ s, nên trừ s bằng một, suy ra s bằng trừ một. Khi đó q bằng trừ hai nhân trừ một, bằng hai." },
          { html: R`$$X=\begin{pmatrix}p&q\\r&s\end{pmatrix}=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$$<div class="callout">Trùng Cách 1, 2 ✔ — nhưng ≈ 4 phút.</div>`,
            say: "Ghép lại, X bằng p, q; r, s, tức là trừ một, hai; một, trừ một. Trùng hai cách trước. Cách này mất khoảng bốn phút, gấp đôi các cách trước, và với ma trận cấp ba sẽ có chín ẩn nên rất dài. Em chỉ nên dùng khi quên công thức, hoặc muốn kiểm tra bằng một cách hoàn toàn độc lập." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td></tr><tr><td>1. $A^{-1}C$</td><td>II §2.4</td><td>≈ 2 phút</td></tr><tr><td>2. $(A\mid C)\to(I\mid X)$</td><td>II §3.5, 3.7</td><td>≈ 2 phút</td></tr><tr><td>3. Đặt 4 ẩn</td><td>II §2.3</td><td>≈ 4 phút</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, nghịch đảo rồi nhân, khoảng hai phút. Cách hai, Gauss Jordan trên A cạnh C, khoảng hai phút. Cách ba, đặt bốn ẩn, khoảng bốn phút. Ở bài cấp hai này, Cách một và Cách hai ngang nhau về thời gian; Cách ba chậm hơn gấp đôi nhưng không đòi hỏi nhớ công thức nào." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>$A$ cấp $2$ khả nghịch ⇒ <b>Cách 1</b>: có công thức, ra ngay $A^{-1}$ rồi nhân. Cách 2 để <b>kiểm</b> bằng con đường khác.</div>`,
            say: "Cho bài này, cách nhanh nhất là Cách một, vì A cấp hai khả nghịch, có công thức sẵn và chỉ cần một phép nhân. Cách hai là cách kiểm tra tốt bằng một con đường hoàn toàn khác, đặc biệt nếu em không muốn tin vào phép nhân ma trận vừa làm. Cách ba chỉ dùng khi em quên hết công thức." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① $A$ cấp $2$ khả nghịch ⇒ <b>Cách 1</b>.<br>② $A$ cấp $\geq3$, không vuông hoặc suy biến ⇒ <b>Cách 2</b> (một lần khử cho mọi cột của $C$).<br>③ $AX=C$ ⇒ $A^{-1}$ nhân <b>trái</b>; $XA=C$ ⇒ nhân <b>phải</b> ($X=CA^{-1}$), hoặc chuyển vị $\,{}^tA\,{}^tX={}^tC$.</div>`,
            say: "Quy tắc chung khi gặp dạng này. Một: A cấp hai khả nghịch thì dùng Cách một. Hai: A cấp ba trở lên, không vuông hoặc suy biến thì dùng Cách hai, vì một lần khử cho mọi cột của C. Ba: A X bằng C thì nhân A nghịch đảo bên trái, còn X A bằng C thì nhân bên phải, X bằng C A nghịch đảo, hoặc chuyển vị cả hai vế để đưa về dạng A X. Phía nhân là điều quyết định đúng sai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy số 1 — nhân sai phía</span>$CA^{-1}=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$ là nghiệm của $XA=C$ (Bài x4), <b>không phải</b> của $AX=C$.<br>$AX=C$ ⇒ $A^{-1}$ ở <b>bên trái</b>: $X=A^{-1}C$.</div>`,
            say: "Bẫy số một, và cũng là bẫy lớn nhất của dạng này: nhân sai phía. C nhân A nghịch đảo bằng ma trận trừ năm, hai; trừ bảy, ba, đó là nghiệm của X nhân A bằng C ở Bài x bốn, chứ không phải của A X bằng C. Em nhớ quy tắc: nghịch đảo của A đứng ở phía mà A đang đứng so với X. A đứng bên trái X thì A nghịch đảo đứng bên trái C." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại $AX$ — 10 giây</span>$X=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$: dòng 1 $(1,2)$ × cột 1 $(-1,1)$ $=-1+2=1$ ✔.<br>Dòng 1 × cột 2 $(2,-1)$ $=2-2=0$ ✔.</div>`,
            say: "Mẹo thử lại mười giây. Lấy A nhân với nghiệm vừa tìm, chỉ cần dòng một của A nhân hai cột của X. Dòng một của A là một, hai. Nhân cột một của X là trừ một, một: một nhân trừ một cộng hai nhân một, bằng một, khớp phần tử một một của C. Nhân cột hai của X là hai, trừ một: hai trừ hai, bằng không, khớp phần tử một hai của C. Hai phép thử này đã đủ chắc chắn." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Bắt bẫy bằng phép thử</span>Nếu nhầm, lấy $X'=CA^{-1}$ thử $AX'$: dòng 1 × cột 1 $(-5,-7)$ $=-5-14=-19\neq1$ ⇒ <b>sai ngay</b>.<br>Thật vậy $AX'=\begin{pmatrix}-19&8\\-50&21\end{pmatrix}\neq C$.</div>`,
            say: "Mẹo bắt bẫy bằng phép thử. Giả sử em nhầm và tính C nhân A nghịch đảo, được ma trận trừ năm, hai; trừ bảy, ba. Thử A nhân ma trận này: dòng một của A là một, hai, nhân cột một trừ năm, trừ bảy, bằng trừ năm trừ mười bốn, bằng trừ mười chín, khác một. Sai ngay từ phép thử đầu tiên. Cả tích A nhân ma trận sai là trừ mười chín, tám; trừ năm mươi, hai mươi mốt, rất khác C." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhận diện</span>Thử nhanh $\det A$: $\neq0$ ⇒ dùng $A^{-1}$; $=0$ ⇒ <b>không</b> có $A^{-1}$, chuyển Cách 2 và xét điều kiện có nghiệm.<br>Chữ <b>“giải”</b> + chữ cái in hoa $X$ ⇒ nghĩ đến dạng này.</div>`,
            say: "Mẹo nhận diện. Việc đầu tiên là tính nhanh định thức của A. Khác không thì mới dùng nghịch đảo. Bằng không thì không có nghịch đảo, em chuyển sang Gauss Jordan và xét xem hệ có nghiệm hay không. Còn khi đề có chữ giải ma trận X, tức ẩn là một chữ cái in hoa đại diện cho một ma trận, em nghĩ ngay đến dạng này." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khác</span>② Viết $X=\dfrac CA$ — <b>không có phép chia</b> ma trận.<br>③ Gauss–Jordan: chỉ biến đổi <b>dòng</b>, và biến đổi cả hai vế $A$ và $C$.<br>④ Quên chia định thức khi tính $A^{-1}$.</div>`,
            say: "Các bẫy khác. Hai: viết X bằng C chia A. Trong ma trận không có phép chia, chỉ có nhân với nghịch đảo, và phải rõ phía. Ba: khi dùng Gauss Jordan, chỉ được biến đổi dòng, và phải biến đổi cả hai vế, A và C. Biến đổi cột sẽ cho ra đáp số sai. Bốn: quên chia cho định thức khi tính A nghịch đảo. Ở bài này định thức bằng trừ một nên quên chia sẽ làm sai dấu cả ma trận." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 13", scenes: [
        { title: "Tóm tắt dạng bài", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Phương trình</b></td><td><b>Nghiệm</b></td></tr><tr><td>$AX=C$</td><td>$X=A^{-1}C$</td></tr><tr><td>$XA=C$</td><td>$X=CA^{-1}$</td></tr><tr><td>$A$ cấp $\geq3$ / suy biến</td><td>$(A\mid C)\to(I\mid X)$</td></tr></table><div class="callout">Ví dụ mẫu: $X=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$.</div>`,
            say: "Tóm tắt dạng mười ba. Phương trình A X bằng C có nghiệm X bằng A nghịch đảo nhân C. Phương trình X A bằng C có nghiệm X bằng C nhân A nghịch đảo. Với A cấp ba trở lên hoặc suy biến, dùng Gauss Jordan trên A cạnh C. Với ví dụ mẫu, nghiệm là ma trận trừ một, hai; một, trừ một." },
          { html: R`<div class="callout">🎯 Đề thi: <b>xác định phía của $X$</b> trước, rồi tính $\det A$, chọn cách. Cuối cùng <b>thử $AX$</b> (hoặc $XA$) với dòng 1 × cột 1.<br>Xem tiếp video đôi <b>Bài x4</b> ($XA=C$, cùng $A$ và $C$) để thấy hai đáp số khác nhau.</div>`,
            say: "Chiến lược thi cho dạng này. Việc đầu tiên là xác định phía của X, bên phải hay bên trái A. Rồi tính định thức, chọn cách. Cuối cùng thử lại bằng cách nhân A với X, ít nhất là dòng một nhân cột một. Em hãy xem tiếp Bài x bốn, video đôi giải X nhân A bằng C với cùng A và cùng C, để tự mình thấy hai đáp số khác nhau như thế nào. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
