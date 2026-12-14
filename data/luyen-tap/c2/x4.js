/* Video giải bài — Chương 2, x4: Bổ sung — XA = B (đôi với Dạng 13) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/x4"] = {
    id: "g-x4", title: "Bài bổ sung x4 — giải phương trình ma trận XA = B: nhân nghịch đảo bên phải, chuyển vị, và so với AX = C", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung x4</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm ma trận $X$ thỏa $XA=B$ với $A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$, $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là video giải bài bổ sung x bốn của chương hai. Đề yêu cầu tìm ma trận X thỏa X nhân A bằng B, với A là ma trận một, hai; ba, năm và B là ma trận một, không; hai, một. Em hãy nhìn kỹ: A trong đề này giống hệt A của ví dụ mẫu dạng mười ba, và B chính là ma trận C của ví dụ đó. Nhưng X bây giờ đứng bên trái A." },
          { html: R`<div class="chips"><span class="chip c1">$X$ đứng <b>bên trái</b> $A$</span><span class="chip c2">$A$, $B$ trùng $A$, $C$ của Dạng 13</span></div><div class="callout">Thầy gạch chân đúng một chữ: <b>$XA$</b>, không phải $AX$. Cùng dữ kiện, khác phía ⇒ <b>khác đáp số</b>. Đây là “video đôi” của Dạng 13.</div>`,
            say: "Thầy gạch chân đúng một chỗ: X nhân A, chứ không phải A nhân X. Cùng dữ kiện, khác phía nhân, thì đáp số khác nhau hoàn toàn. Vì vậy thầy coi video này là video đôi của dạng mười ba. Ở video dạng mười ba, với A nhân X bằng C, ta được X bằng trừ một, hai; một, trừ một. Bây giờ ta sẽ thấy với X nhân A bằng B, đáp số khác hẳn thế nào." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 13 và ba cách", kind: "recall", steps: [
          { html: R`<div class="box sum"><span class="lbl">Dạng 13 — phương trình ma trận</span><div class="step"><b class="n">1</b><span>$A$ khả nghịch: $AX=C\iff X=A^{-1}C$; $XA=C\iff X=CA^{-1}$.</span></div><div class="step"><b class="n">2</b><span>Nhân nghịch đảo <b>đúng phía</b> với $X$.</span></div><div class="step"><b class="n">3</b><span>Thử lại bằng phép nhân.</span></div></div>`,
            say: "Nhận diện. Bài thuộc dạng mười ba, phương trình ma trận. Ba bước chung. Một: nếu A khả nghịch thì A X bằng C cho X bằng A nghịch đảo nhân C, còn X A bằng C cho X bằng C nhân A nghịch đảo. Hai: nhân nghịch đảo đúng phía so với X. Ba: thử lại bằng phép nhân. Bài này chính là trường hợp thứ hai, X đứng bên trái A, nên nghịch đảo phải nhân vào bên phải." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $X=BA^{-1}$ — Ch. II §2.4</span><span class="chip c2">Cách 2: chuyển vị về $AX=C$ — Ch. II §2.5</span><span class="chip c3">Cách 3: đặt 4 ẩn, tách theo dòng — Ch. II §2.3</span></div>`,
            say: "Ba cách của bài này. Cách một, nhân nghịch đảo vào bên phải, X bằng B nhân A nghịch đảo, kiến thức mục hai chấm bốn. Cách hai, chuyển vị hai vế để đưa về dạng A X bằng C, rồi khử Gauss, kiến thức mục hai chấm năm về chuyển vị. Cách ba, đặt bốn ẩn p, q, r, s và tách theo dòng của X, kiến thức mục hai chấm ba. Ta giải cả ba cách đến cùng." },
          { html: R`<table class="mini"><tr><td><b>Video</b></td><td><b>Đề</b></td><td><b>Nghiệm</b></td></tr><tr><td>Dạng 13</td><td>$AX=C$</td><td>$A^{-1}C$</td></tr><tr><td>Bài x4</td><td>$XA=B$</td><td>$BA^{-1}$</td></tr></table><div class="callout">Cùng $A$ và $B=C$: hai đáp số <b>khác nhau</b>.</div>`,
            say: "Bảng nhắc cho hai video đôi. Video dạng mười ba giải A X bằng C, nghiệm là A nghịch đảo nhân C. Video này giải X A bằng B, nghiệm là B nhân A nghịch đảo. Với cùng A, và B bằng C, hai nghiệm khác nhau. Cuối video thầy sẽ đặt hai đáp số cạnh nhau để em thấy rõ, và chỉ ra cách phát hiện nếu nhân nhầm phía." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho ba cách", scenes: [
        { title: "Nhân phải, chuyển vị, nhân theo dòng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — nhân bên phải</span>Nhân hai vế $XA=B$ <b>bên phải</b> với $A^{-1}$:$$(XA)A^{-1}=X(AA^{-1})=XI=X$$Vậy $X=BA^{-1}$.</div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm bốn. Từ X A bằng B, ta nhân hai vế bên phải với A nghịch đảo. Vế trái là X A nhân A nghịch đảo. Dùng tính kết hợp, đây là X nhân A nhân A nghịch đảo, tức X nhân I, bằng X. Vậy X bằng B nhân A nghịch đảo. Em chú ý ta phải nhân bên phải ở cả hai vế, và A nghịch đảo đứng sau B, không phải trước B." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.5 — chuyển vị</span>$\,{}^t(XA)={}^tA\,{}^tX$ (<b>đảo thứ tự</b>), $\,{}^t({}^tM)=M$.</div><div class="callout">$XA=B\iff{}^tA\,{}^tX={}^tB$ — dạng “$A'\,X'=C'$” của Dạng 13.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm năm về chuyển vị. Chuyển vị của tích X A bằng chuyển vị A nhân chuyển vị X, thứ tự bị đảo. Và chuyển vị hai lần thì quay về ma trận ban đầu. Vì vậy phương trình X A bằng B tương đương với A chuyển vị nhân X chuyển vị bằng B chuyển vị. Đó là phương trình có ẩn bên phải, đúng dạng A nhân X bằng C của dạng mười ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — nhân theo dòng</span>Dòng $i$ của $XA$ là (dòng $i$ của $X$)$\cdot A$. Do đó $XA=B\iff x_iA=b_i$ với mỗi dòng $i$.</div><div class="callout">Hai dòng của $B$ ⇒ hai hệ có <b>cùng ma trận hệ số $\,{}^tA$</b>.</div>`,
            say: "Lý thuyết thứ ba, mục hai chấm ba, nhận xét về nhân ma trận theo dòng. Dòng thứ i của tích X A bằng dòng thứ i của X nhân A. Vì vậy phương trình X A bằng B tương đương với việc mỗi dòng của X nhân A bằng dòng tương ứng của B. Với B có hai dòng, ta có hai hệ phương trình nhỏ. Đây khác với dạng mười ba, nơi ta tách theo cột. Đó là cơ sở của Cách ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II Bài 18</span>$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $ad-bc\neq0$:$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$</div>`,
            say: "Lý thuyết thứ tư, công thức nghịch đảo cho ma trận cấp hai ở Bài mười tám. Ma trận a, b; c, d với định thức a d trừ b c khác không có nghịch đảo bằng một chia định thức, nhân ma trận d, trừ b; trừ c, a. Em nhớ: đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia cho định thức. Công thức này dùng cho Cách một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — X = B·A⁻¹, nhân bên phải (≈ 2 phút)", title: "Công thức cấp 2 rồi nhân phải", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $\det A$, $A^{-1}$, rồi $X=BA^{-1}$. Chú ý: $A^{-1}$ đứng <b>sau</b> $B$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tính định thức của A, tính A nghịch đảo bằng công thức cấp hai, rồi tính X bằng B nhân A nghịch đảo. Chú ý A nghịch đảo đứng sau B, ngược với dạng mười ba. Làm xong, bấm tiếp để đối chiếu với lời giải của thầy.", wait: 120 },
          { html: R`$$\det A=1\cdot5-2\cdot3=-1\neq0$$$$A^{-1}=\frac1{-1}\begin{pmatrix}5&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$$`,
            say: "Bước một. Định thức của A bằng một nhân năm trừ hai nhân ba, bằng trừ một, khác không nên A khả nghịch. Đổi chỗ một và năm thành năm và một, đổi dấu hai và ba thành trừ hai và trừ ba, chia cho trừ một. Ta được A nghịch đảo bằng ma trận trừ năm, hai; ba, trừ một. Đây chính là A nghịch đảo của video dạng mười ba, vì A giống nhau." },
          { html: R`$$X=BA^{-1}=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$$<div class="callout">$B$ đứng <b>bên trái</b>, $A^{-1}$ đứng <b>bên phải</b> (vì $X$ đứng bên trái $A$).</div>`,
            say: "Bước hai, viết phép nhân. X bằng B nhân A nghịch đảo. B ở bên trái, A nghịch đảo ở bên phải. Đây là điểm khác biệt duy nhất so với dạng mười ba, nơi A nghịch đảo đứng bên trái C. Thầy luôn viết rõ phép nhân ra, vì chỉ cần đảo thứ tự hai ma trận là kết quả hoàn toàn khác." },
          { html: R`Hàng 1 của $B$ $(1,0)$: $\ 1\cdot(-5)+0\cdot3=-5$; $\ 1\cdot2+0\cdot(-1)=2$.<br>Hàng 2 của $B$ $(2,1)$: $\ 2\cdot(-5)+1\cdot3=-7$; $\ 2\cdot2+1\cdot(-1)=3$.`,
            say: "Bước ba, tính từng ô. Hàng một của B là một, không. Nhân cột một của A nghịch đảo là trừ năm, ba: một nhân trừ năm cộng không nhân ba, bằng trừ năm. Nhân cột hai là hai, trừ một: một nhân hai cộng không nhân trừ một, bằng hai. Hàng hai của B là hai, một. Nhân cột một: hai nhân trừ năm cộng một nhân ba, bằng trừ mười cộng ba, bằng trừ bảy. Nhân cột hai: hai nhân hai trừ một, bằng ba." },
          { html: R`$$X=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$$`,
            say: "Vậy X bằng ma trận trừ năm, hai; trừ bảy, ba. Hãy so với đáp số của dạng mười ba, trừ một, hai; một, trừ một. Hai đáp số khác nhau ở ba trong bốn ô. Bây giờ thầy thử lại để chắc chắn đây đúng là nghiệm của X nhân A bằng B." },
          { html: R`<div class="callout"><b>Thử $XA$:</b><br>Dòng 1 $(-5,2)$ × cột 1 $(1,3)$ $=-5+6=1$ ✔; × cột 2 $(2,5)$ $=-10+10=0$ ✔.<br>Dòng 2 $(-7,3)$ × cột 1 $=-7+9=2$ ✔; × cột 2 $=-14+15=1$ ✔.</div>`,
            say: "Thử lại bằng cách nhân X với A. Dòng một của X là trừ năm, hai, nhân cột một của A là một, ba: trừ năm cộng sáu, bằng một. Nhân cột hai là hai, năm: trừ mười cộng mười, bằng không. Dòng hai của X là trừ bảy, ba: nhân cột một, trừ bảy cộng chín, bằng hai. Nhân cột hai, trừ mười bốn cộng mười lăm, bằng một. Ma trận thu được là một, không; hai, một, đúng bằng B." },
          { html: R`<div class="box warn"><span class="lbl">Nếu nhân nhầm phía</span>$A^{-1}B=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$ (nghiệm của Dạng 13). Thử $XA$ với nó:$$\begin{pmatrix}-1&2\\1&-1\end{pmatrix}\begin{pmatrix}1&2\\3&5\end{pmatrix}=\begin{pmatrix}5&8\\-2&-3\end{pmatrix}\neq B$$</div>`,
            say: "Để thấy rõ cái bẫy, thầy thử nhân nhầm phía. Ma trận A nghịch đảo nhân B bằng trừ một, hai; một, trừ một, là nghiệm của dạng mười ba. Nhân nó với A bên phải: dòng một trừ một, hai nhân cột một một, ba, được năm. Cứ thế ta ra ma trận năm, tám; trừ hai, trừ ba. Khác hẳn B. Phép thử cho thấy nhầm phía là sai ngay, nên em luôn thử lại ít nhất một ô." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chuyển vị về dạng AX = C (≈ 4 phút)", title: "Đưa về dạng đã quen của Dạng 13", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Chuyển vị hai vế của $XA=B$, rồi khử Gauss–Jordan trên $({}^tA\mid{}^tB)$ để tìm $\,{}^tX$, sau đó chuyển vị lại.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Chuyển vị hai vế của X A bằng B, để được phương trình có X chuyển vị nằm bên phải. Rồi khử Gauss Jordan trên A chuyển vị cạnh B chuyển vị, tìm X chuyển vị. Cuối cùng chuyển vị lại để có X. Cách này dùng khi em không muốn tính nghịch đảo, hoặc muốn tận dụng thuật toán khử quen thuộc.", wait: 120 },
          { html: R`$\,{}^t(XA)={}^tA\,{}^tX={}^tB$<br>$$\,{}^tA=\begin{pmatrix}1&3\\2&5\end{pmatrix},\qquad{}^tB=\begin{pmatrix}1&2\\0&1\end{pmatrix}$$`,
            say: "Bước một, chuyển vị. Chuyển vị của X A bằng A chuyển vị nhân X chuyển vị, đảo thứ tự. Phương trình trở thành A chuyển vị nhân X chuyển vị bằng B chuyển vị. A chuyển vị đổi dòng thành cột: một, ba; hai, năm. B chuyển vị: một, hai; không, một. Bây giờ ẩn là X chuyển vị, đứng bên phải ma trận A chuyển vị, đúng dạng của dạng mười ba." },
          { html: R`$$({}^tA\mid{}^tB)=\left(\begin{array}{cc|cc}1&3&1&2\\2&5&0&1\end{array}\right)$$$D_2\leftarrow D_2-2D_1$:$$\left(\begin{array}{cc|cc}1&3&1&2\\0&-1&-2&-3\end{array}\right)$$`,
            say: "Bước hai, lập ma trận mở rộng A chuyển vị cạnh B chuyển vị, rồi khử. Lấy dòng hai trừ hai lần dòng một. Hai trừ hai nhân một, bằng không. Năm trừ hai nhân ba, bằng trừ một. Không trừ hai nhân một, bằng trừ hai. Một trừ hai nhân hai, bằng trừ ba. Dòng hai mới là không, trừ một, gạch đứng, trừ hai, trừ ba." },
          { html: R`$D_2\leftarrow-D_2$:$$\left(\begin{array}{cc|cc}1&3&1&2\\0&1&2&3\end{array}\right)$$$D_1\leftarrow D_1-3D_2$:$$\left(\begin{array}{cc|cc}1&0&-5&-7\\0&1&2&3\end{array}\right)$$`,
            say: "Bước ba. Nhân dòng hai với trừ một, được không, một, gạch đứng, hai, ba. Rồi lấy dòng một trừ ba lần dòng hai. Ba trừ ba nhân một bằng không. Một trừ ba nhân hai, bằng trừ năm. Hai trừ ba nhân ba, bằng trừ bảy. Dòng một mới là một, không, gạch đứng, trừ năm, trừ bảy. Phần trái đã là ma trận đơn vị." },
          { html: R`$$\,{}^tX=\begin{pmatrix}-5&-7\\2&3\end{pmatrix}\ \Longrightarrow\ X={}^t({}^tX)=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$$<div class="callout">Trùng Cách 1 ✔ — nhưng ≈ 4 phút (thêm 2 lần chuyển vị).</div>`,
            say: "Phần phải của ma trận mở rộng là X chuyển vị, bằng trừ năm, trừ bảy; hai, ba. Chuyển vị lại, đổi dòng thành cột, ta được X bằng trừ năm, hai; trừ bảy, ba. Trùng với Cách một. Cách này mất khoảng bốn phút vì phải chuyển vị hai lần và khử Gauss, nhưng có lợi thế: em không cần tính nghịch đảo, và nó dùng được cho ma trận cấp lớn hơn." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đặt 4 ẩn, tách theo dòng (≈ 4 phút)", title: "Cách “thô” nhưng không cần công thức", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Đặt $X=\begin{pmatrix}p&q\\r&s\end{pmatrix}$, tính $XA$, so sánh với $B$, tách theo <b>dòng</b> của $X$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Đặt X là ma trận p, q; r, s. Tính X nhân A, so sánh với B để lập hệ phương trình. Lần này em tách theo dòng của X, không phải theo cột như ở dạng mười ba. Cách này không cần nhớ công thức nào.", wait: 90 },
          { html: R`$$XA=\begin{pmatrix}p&q\\r&s\end{pmatrix}\begin{pmatrix}1&2\\3&5\end{pmatrix}=\begin{pmatrix}p+3q&2p+5q\\r+3s&2r+5s\end{pmatrix}$$`,
            say: "Bước một, tính X nhân A, từng ô. Ô trên trái: p nhân một cộng q nhân ba, bằng p cộng ba q. Ô trên phải: p nhân hai cộng q nhân năm. Ô dưới trái: r cộng ba s. Ô dưới phải: hai r cộng năm s. Em thấy p và q luôn đi cùng nhau ở dòng một, r và s đi cùng nhau ở dòng hai. Đó là hai dòng của X." },
          { html: R`$XA=B$ ⇒ tách theo dòng:$$\begin{cases}p+3q=1\\2p+5q=0\end{cases}\qquad\begin{cases}r+3s=2\\2r+5s=1\end{cases}$$`,
            say: "Bước hai, so sánh với B, ma trận một, không; hai, một. Dòng một cho hệ: p cộng ba q bằng một, hai p cộng năm q bằng không. Dòng hai cho hệ: r cộng ba s bằng hai, hai r cộng năm s bằng một. Hai hệ có cùng ma trận hệ số, chính là A chuyển vị, và vế phải là hai dòng của B." },
          { html: R`Hệ 1: $p=1-3q$ ⇒ $2(1-3q)+5q=0\Rightarrow2-q=0$.$$q=2,\qquad p=1-3\cdot2=-5$$`,
            say: "Giải hệ thứ nhất. Từ phương trình đầu, p bằng một trừ ba q. Thế vào phương trình hai: hai nhân một trừ ba q, cộng năm q, bằng không. Khai triển, hai trừ sáu q cộng năm q, bằng hai trừ q, nên hai trừ q bằng không, suy ra q bằng hai. Khi đó p bằng một trừ ba nhân hai, bằng trừ năm. Dòng một của X là trừ năm, hai." },
          { html: R`Hệ 2: $r=2-3s$ ⇒ $2(2-3s)+5s=1\Rightarrow4-s=1$.$$s=3,\qquad r=2-3\cdot3=-7$$`,
            say: "Giải hệ thứ hai. Từ phương trình đầu, r bằng hai trừ ba s. Thế vào phương trình hai: hai nhân hai trừ ba s, cộng năm s, bằng một. Khai triển, bốn trừ sáu s cộng năm s, bằng bốn trừ s, nên bốn trừ s bằng một, suy ra s bằng ba. Khi đó r bằng hai trừ ba nhân ba, bằng trừ bảy. Dòng hai của X là trừ bảy, ba." },
          { html: R`$$X=\begin{pmatrix}p&q\\r&s\end{pmatrix}=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$$<div class="callout">Trùng Cách 1, 2 ✔ — nhưng ≈ 4 phút.</div>`,
            say: "Ghép lại, X bằng trừ năm, hai; trừ bảy, ba. Trùng hai cách trước. Cách này mất khoảng bốn phút, gấp đôi Cách một, nhưng nó có lợi thế là không cần nhớ công thức nghịch đảo và không phụ thuộc vào phía nhân. Em chỉ cần nhớ tách theo dòng khi X ở bên trái A, tách theo cột khi X ở bên phải A." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td></tr><tr><td>1. $X=BA^{-1}$</td><td>II §2.4</td><td>≈ 2 phút</td></tr><tr><td>2. Chuyển vị + Gauss</td><td>II §2.5</td><td>≈ 4 phút</td></tr><tr><td>3. Đặt 4 ẩn, theo dòng</td><td>II §2.3</td><td>≈ 4 phút</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, nhân nghịch đảo bên phải, dùng mục hai chấm bốn, khoảng hai phút. Cách hai, chuyển vị rồi khử Gauss, dùng mục hai chấm năm, khoảng bốn phút. Cách ba, đặt bốn ẩn tách theo dòng, dùng mục hai chấm ba, khoảng bốn phút. Cách một nhanh gấp đôi hai cách còn lại ở bài cấp hai này." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>$A$ cấp $2$ khả nghịch ⇒ <b>Cách 1</b>, nhân nghịch đảo <b>bên phải</b>. Cách 2 cho cấp lớn mà không muốn tính $A^{-1}$.</div>`,
            say: "Cho bài này, cách nhanh nhất là Cách một, vì A cấp hai khả nghịch, có công thức sẵn, và chỉ một phép nhân bên phải. Cách hai dùng khi ma trận cấp lớn mà em không muốn tính nghịch đảo, hoặc muốn đưa về dạng đã quen của dạng mười ba. Cách ba để kiểm tra độc lập. Điều quan trọng nhất không phải cách nào, mà là nhân đúng phía." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho $XA=B$</span>① $A$ cấp $2$ khả nghịch ⇒ $X=BA^{-1}$.<br>② Cấp lớn / không muốn tính $A^{-1}$ ⇒ chuyển vị về $AX=C$ rồi $(A\mid C)\to(I\mid X)$.<br>③ Nhớ: nhân $A^{-1}$ vào <b>phía $A$ đang đứng cạnh $X$</b>, ở cả hai vế ($A$ bên phải $X$ ⇒ nhân phải).</div>`,
            say: "Quy tắc chung cho phương trình X A bằng B. Một: A cấp hai khả nghịch thì X bằng B nhân A nghịch đảo. Hai: ma trận cấp lớn mà không muốn tính nghịch đảo thì chuyển vị về dạng A X bằng C rồi dùng Gauss Jordan. Ba, câu thần chú: nghịch đảo của A phải được nhân vào đúng phía mà A đang đứng cạnh X, ở cả hai vế. Ở bài này A đứng bên phải X, nên ta nhân A nghịch đảo vào bên phải, và ở vế phải nó nằm sau B." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Bẫy số 1 — nhân sai phía</span>$A^{-1}B=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$ là nghiệm của $AX=B$ (Dạng 13), <b>không phải</b> của $XA=B$.<br>Hai nghiệm cho cùng $A$, $B$:</div><table class="mini"><tr><td><b>$AX=B$</b></td><td><b>$XA=B$</b></td></tr><tr><td>$\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$</td><td>$\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$</td></tr></table>`,
            say: "Bẫy số một, bẫy lớn nhất của bài này: nhân sai phía. A nghịch đảo nhân B bằng trừ một, hai; một, trừ một là nghiệm của A X bằng B, ở video dạng mười ba. Nó không phải là nghiệm của X A bằng B. Thầy đặt hai đáp số cạnh nhau: bên trái là nghiệm của A nhân X, bên phải là nghiệm của X nhân A. Hai ma trận khác nhau ở ba trên bốn ô, chỉ vì phép nhân ma trận không giao hoán." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử $XA$ — 10 giây</span>$X=\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$: dòng 1 $(-5,2)$ × cột 1 $(1,3)$ $=-5+6=1$ ✔.<br>Dòng 1 × cột 2 $(2,5)$ $=-10+10=0$ ✔.</div>`,
            say: "Mẹo thử lại mười giây. Lấy X nhân A, chỉ cần dòng một của X nhân hai cột của A. Dòng một của X là trừ năm, hai. Nhân cột một của A là một, ba: trừ năm cộng sáu, bằng một, khớp phần tử một một của B. Nhân cột hai của A là hai, năm: trừ mười cộng mười, bằng không, khớp phần tử một hai của B. Chú ý thử XA chứ không thử AX, vì đề là X nhân A." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo tính nhanh vì $B$ đặc biệt</span>$B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$ là ma trận sơ cấp $D_2+2D_1$ trên $I$.<br>$BA^{-1}$: <b>nhân trái</b> = biến đổi <b>dòng</b>: $D_2\leftarrow D_2+2D_1$ của $A^{-1}$: $(3,-1)+2(-5,2)=(-7,3)$ ✔.</div>`,
            say: "Mẹo tính nhanh, vì ma trận B ở bài này đặc biệt. B là một, không; hai, một, chính là ma trận sơ cấp thu được từ I bằng phép dòng hai cộng hai lần dòng một. Nhân B bên trái với A nghịch đảo tương ứng với phép biến đổi dòng trên A nghịch đảo: dòng hai cộng hai lần dòng một. Dòng hai của A nghịch đảo là ba, trừ một, cộng hai lần trừ năm, hai, được trừ bảy, ba. Dòng một giữ nguyên là trừ năm, hai. Đúng đáp số." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Quy tắc “Dòng – trái, cột – phải”</span>$EM$: biến đổi <b>dòng</b> của $M$. $ME$: biến đổi <b>cột</b> của $M$.<br>$A^{-1}B$ (Dạng 13): cột 1 ← cột 1 $+2\cdot$ cột 2: $(-5,3)+2(2,-1)=(-1,1)$ ✔.</div>`,
            say: "Và quy tắc này cho em kiểm tra ở cả hai video. Nhân ma trận sơ cấp bên trái là biến đổi dòng, nhân bên phải là biến đổi cột. Ở dạng mười ba, A nghịch đảo nhân B, B đứng bên phải, nên đó là biến đổi cột: cột một cộng hai lần cột hai. Cột một của A nghịch đảo là trừ năm, ba, cộng hai lần cột hai là hai, trừ một, được trừ một, một. Đúng cột một của đáp số dạng mười ba. Hai video cho hai biến đổi khác nhau, nên hai đáp số khác nhau." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khác</span>② Chuyển vị mà <b>quên đảo thứ tự</b>: $\,{}^t(XA)={}^tA\,{}^tX$, không phải $\,{}^tX\,{}^tA$.<br>③ Quên chuyển vị lại ở cuối Cách 2: tìm được $\,{}^tX$ chứ chưa phải $X$.<br>④ Cách 3: tách theo <b>dòng</b> chứ không theo cột.</div>`,
            say: "Các bẫy khác. Hai: khi chuyển vị mà quên đảo thứ tự, chuyển vị của X A bằng A chuyển vị nhân X chuyển vị, không phải X chuyển vị nhân A chuyển vị. Ba: ở Cách hai, quên chuyển vị lại ở cuối, vì phép khử cho ra X chuyển vị chứ chưa phải X. Bốn: ở Cách ba, phải tách theo dòng của X, vì X đứng bên trái, tách theo cột sẽ không ra hệ nhỏ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài x4", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Đề</b></td><td><b>Nghiệm</b></td></tr><tr><td>$AX=C$ (Dạng 13)</td><td>$X=A^{-1}C$</td></tr><tr><td>$XA=B$ (Bài x4)</td><td>$X=BA^{-1}$</td></tr></table><div class="callout">Cùng $A$, $B=C$: $\begin{pmatrix}-1&2\\1&-1\end{pmatrix}$ so với $\begin{pmatrix}-5&2\\-7&3\end{pmatrix}$.</div>`,
            say: "Tóm tắt bài x bốn. Phương trình A X bằng C có nghiệm X bằng A nghịch đảo nhân C. Phương trình X A bằng B có nghiệm X bằng B nhân A nghịch đảo. Với cùng A và cùng ma trận vế phải, hai nghiệm khác nhau: trừ một, hai; một, trừ một, so với trừ năm, hai; trừ bảy, ba. Hai ma trận này là kết quả của hai phép nhân khác phía, và là minh chứng rõ nhất cho việc ma trận không giao hoán." },
          { html: R`<div class="callout">🎯 Đề thi: <b>xác định $X$ đứng bên nào của $A$</b> trước khi tính. Nhân $A^{-1}$ vào <b>đúng phía</b> ở cả hai vế, rồi <b>thử $XA$</b> với dòng 1 × cột 1.<br>Xem video đôi <b>Dạng 13</b> ($AX=C$) để so sánh.</div>`,
            say: "Chiến lược thi. Việc đầu tiên là xác định X đứng bên nào của A, vì đó quyết định phía nhân. Nhân A nghịch đảo vào đúng phía ở cả hai vế, rồi thử lại bằng cách nhân X với A, ít nhất dòng một nhân cột một. Em hãy xem video dạng mười ba, video đôi của video này, để so sánh hai lời giải. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
