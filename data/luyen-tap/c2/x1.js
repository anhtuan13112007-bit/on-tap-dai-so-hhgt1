/* Video giải bài — Chương 2, x1: Bổ sung — ma trận ngược bằng Gauss–Jordan */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/x1"] = {
    id: "g-x1", title: "Bài bổ sung — ma trận ngược cấp ba bằng Gauss–Jordan và kiểm lại bằng phụ hợp", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung — Gauss–Jordan</h3><div class="box q"><span class="lbl">Đề bài</span>Dùng Gauss–Jordan tìm ma trận ngược của $A=\begin{pmatrix}1&2&3\\2&5&3\\1&0&8\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là bài bổ sung của chương hai, cùng dạng mười hai. Đề cho ma trận A cấp ba: dòng một là một, hai, ba. Dòng hai là hai, năm, ba. Dòng ba là một, không, tám. Yêu cầu: dùng phương pháp Gauss Jordan để tìm ma trận ngược. Chữ Gauss Jordan trong đề cho biết ngay cách làm bắt buộc." },
          { html: R`<div class="callout">Gạch chân: <b>Gauss–Jordan</b> ⇒ lập $(A\mid I_3)$, đưa về $(I_3\mid A^{-1})$.</div><div class="chips"><span class="chip c1">Cách 1: Gauss–Jordan</span><span class="chip c2">Cách 2: phụ hợp (để kiểm)</span></div>`,
            say: "Gạch chân hai chữ Gauss Jordan. Vì đề đã chỉ định, Cách một chính là Gauss Jordan: lập ma trận A cạnh ma trận đơn vị I ba và biến đổi dòng. Sau đó thầy làm thêm Cách hai là phụ hợp ở chương năm, để em thấy cách kiểm lại đáp số, và để so sánh thời gian. Lý thuyết dài của dạng này nằm ở video Dạng mười hai." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 và các cách", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td></tr><tr><td>1. Gauss–Jordan $(A\mid I)\to(I\mid A^{-1})$</td><td>Ch. II §3.7</td></tr><tr><td>2. Phụ hợp $\frac1{\det A}\operatorname{adj}A$</td><td>Ch. V §4.1</td></tr></table><div class="callout">Ma trận cấp $3$ <b>số lẻ tẻ</b>, không có cấu trúc ⇒ không có mẹo cộng/trừ phương trình.</div>`,
            say: "Bài này thuộc dạng mười hai: tìm ma trận ngược cấp ba. Có hai cách. Cách một, Gauss Jordan, chương hai mục ba chấm bảy. Cách hai, phụ hợp, chương năm mục bốn chấm một. Ma trận này có các số lẻ tẻ như hai, năm, ba, tám, không có cấu trúc đặc biệt, nên mẹo cộng trừ phương trình ở video Dạng mười hai không áp dụng được." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại cho hai cách", scenes: [
        { title: "Gauss–Jordan và phụ hợp", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Nhắc lại — Ch. II §3.7 và Ch. V §4.1</span>Gauss–Jordan: khử xuống, chia trụ về $1$, khử ngược; nửa phải là $A^{-1}$.<br>Phụ hợp: $A^{-1}=\frac1{\det A}\operatorname{adj}A$, $\operatorname{adj}A={}^t(\tilde a_{ij})$.</div>`,
            say: "Nhắc lại lý thuyết ngắn gọn, phần đầy đủ có ở video Dạng mười hai. Gauss Jordan: khử xuống để có dạng bậc thang, chia mỗi dòng cho trụ, khử ngược lên, khi đó nửa phải là ma trận nghịch đảo. Phụ hợp: ma trận nghịch đảo bằng một chia định thức nhân adj A, trong đó adj A là chuyển vị của bảng các phần phụ đại số." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Gauss–Jordan (≈ 6 phút)", title: "(A | I) → (I | A⁻¹)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Lập $(A\mid I_3)$, khử xuống, chia trụ, khử ngược. Gợi ý: hai phép đầu là $D_2-2D_1$ và $D_3-D_1$.</div>`,
            say: "Cách một, Gauss Jordan, đúng như đề yêu cầu. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận A cạnh I ba. Gợi ý: hai phép biến đổi đầu tiên là lấy dòng hai trừ hai lần dòng một, và dòng ba trừ dòng một. Làm xong, em bấm tiếp để so với lời giải.", wait: 150 },
          { html: R`Lập $(A\mid I_3)$:<div class="callout">$D_1=(1,2,3\mid1,0,0)$<br>$D_2=(2,5,3\mid0,1,0)$<br>$D_3=(1,0,8\mid0,0,1)$</div>Trụ cột $1$ là $a_{11}=1$ ✔ — cần khử $a_{21}=2$, $a_{31}=1$.`,
            say: "Lập A cạnh I ba. Dòng một là một, hai, ba, gạch đứng, một, không, không. Dòng hai là hai, năm, ba, gạch đứng, không, một, không. Dòng ba là một, không, tám, gạch đứng, không, không, một. Số một ở góc trên bên trái làm trụ rất đẹp. Việc đầu tiên là khử phần tử hai ở dòng hai và phần tử một ở dòng ba trong cột một." },
          { html: R`$D_2\leftarrow D_2-2D_1$: $(2,5,3\mid0,1,0)-(2,4,6\mid2,0,0)$$$D_2=(0,1,-3\mid-2,1,0)$$`,
            say: "Lấy dòng hai trừ hai lần dòng một. Hai lần dòng một là hai, bốn, sáu, gạch đứng, hai, không, không. Từng ô: hai trừ hai bằng không. Năm trừ bốn bằng một. Ba trừ sáu bằng trừ ba. Bên phải: không trừ hai bằng trừ hai, một trừ không bằng một, không trừ không bằng không. Dòng hai là không, một, trừ ba, gạch đứng, trừ hai, một, không." },
          { html: R`$D_3\leftarrow D_3-D_1$: $(1,0,8\mid0,0,1)-(1,2,3\mid1,0,0)$$$D_3=(0,-2,5\mid-1,0,1)$$`,
            say: "Lấy dòng ba trừ dòng một. Từng ô: một trừ một bằng không. Không trừ hai bằng trừ hai. Tám trừ ba bằng năm. Bên phải: không trừ một bằng trừ một, không trừ không bằng không, một trừ không bằng một. Dòng ba là không, trừ hai, năm, gạch đứng, trừ một, không, một. Cột một đã xong." },
          { html: R`Cột $2$: trụ $a_{22}=1$. Khử $-2$ ở $D_3$: $D_3\leftarrow D_3+2D_2$, với $2D_2=(0,2,-6\mid-4,2,0)$$$D_3=(0,0,-1\mid-5,2,1)$$`,
            say: "Sang cột hai. Trụ là phần tử dòng hai cột hai, bằng một. Muốn khử trừ hai ở dòng ba, lấy dòng ba cộng hai lần dòng hai. Hai lần dòng hai là không, hai, trừ sáu, gạch đứng, trừ bốn, hai, không. Từng ô: không cộng không bằng không. Trừ hai cộng hai bằng không. Năm cộng trừ sáu bằng trừ một. Bên phải: trừ một cộng trừ bốn bằng trừ năm, không cộng hai bằng hai, một cộng không bằng một." },
          { html: R`Nửa trái đã bậc thang, $3$ trụ $1,1,-1$ đều $\neq0$ ⇒ khả nghịch.<br>$D_3\leftarrow-D_3$:$$D_3=(0,0,1\mid5,-2,-1)$$`,
            say: "Nửa trái đã có dạng bậc thang, ba trụ là một, một, trừ một, đều khác không, nên A khả nghịch. Nhân dòng ba với trừ một để trụ thành một: đổi dấu tất cả các ô. Dòng ba là không, không, một, gạch đứng, năm, trừ hai, trừ một. Đến đây xong giai đoạn khử xuống, còn lại là khử ngược lên." },
          { html: R`Khử ngược cột $3$: $D_2\leftarrow D_2+3D_3$, với $3D_3=(0,0,3\mid15,-6,-3)$$$D_2=(0,1,0\mid13,-5,-3)$$`,
            say: "Khử ngược cột ba. Dòng hai có trừ ba ở cột ba, nên lấy dòng hai cộng ba lần dòng ba. Ba lần dòng ba là không, không, ba, gạch đứng, mười lăm, trừ sáu, trừ ba. Từng ô: trừ ba cộng ba bằng không. Bên phải: trừ hai cộng mười lăm bằng mười ba, một cộng trừ sáu bằng trừ năm, không cộng trừ ba bằng trừ ba. Dòng hai là không, một, không, gạch đứng, mười ba, trừ năm, trừ ba." },
          { html: R`$D_1\leftarrow D_1-3D_3$: $(1,2,3\mid1,0,0)-(0,0,3\mid15,-6,-3)$$$D_1=(1,2,0\mid-14,6,3)$$`,
            say: "Dòng một có ba ở cột ba, nên lấy dòng một trừ ba lần dòng ba. Từng ô: ba trừ ba bằng không. Bên phải: một trừ mười lăm bằng trừ mười bốn, không trừ trừ sáu bằng sáu, không trừ trừ ba bằng ba. Dòng một là một, hai, không, gạch đứng, trừ mười bốn, sáu, ba. Còn lại phần tử hai ở cột hai cần khử." },
          { html: R`Khử ngược cột $2$: $D_1\leftarrow D_1-2D_2$, với $2D_2=(0,2,0\mid26,-10,-6)$$$D_1=(1,0,0\mid-40,16,9)$$`,
            say: "Khử ngược cột hai: lấy dòng một trừ hai lần dòng hai. Hai lần dòng hai là không, hai, không, gạch đứng, hai mươi sáu, trừ mười, trừ sáu. Từng ô: hai trừ hai bằng không. Bên phải: trừ mười bốn trừ hai mươi sáu bằng trừ bốn mươi, sáu trừ trừ mười bằng mười sáu, ba trừ trừ sáu bằng chín. Dòng một là một, không, không, gạch đứng, trừ bốn mươi, mười sáu, chín." },
          { html: R`Nửa trái là $I_3$; nửa phải:$$A^{-1}=\begin{pmatrix}-40&16&9\\13&-5&-3\\5&-2&-1\end{pmatrix}$$`,
            say: "Nửa trái là ma trận đơn vị, nên nửa phải là ma trận nghịch đảo. Dòng một là trừ bốn mươi, mười sáu, chín. Dòng hai là mười ba, trừ năm, trừ ba. Dòng ba là năm, trừ hai, trừ một. Tổng cộng bảy phép biến đổi: hai phép khử cột một, một phép khử cột hai, một phép đổi dấu, và ba phép khử ngược." },
          { html: R`<div class="box ok"><span class="lbl">Thử lại (20 giây)</span>Dòng $1$ của $A$ $(1,2,3)$ × cột $1$ của $A^{-1}$ $(-40,13,5)$: $-40+26+15=1$ ✔.<br>Dòng $1$ × cột $2$ $(16,-5,-2)$: $16-10-6=0$ ✔.</div>`,
            say: "Thử lại bằng cách nhân một dòng với một cột. Dòng một của A là một, hai, ba. Cột một của ma trận nghịch đảo là trừ bốn mươi, mười ba, năm. Trừ bốn mươi cộng hai mươi sáu cộng mười lăm bằng một, đúng. Dòng một nhân cột hai, cột hai là mười sáu, trừ năm, trừ hai: mười sáu trừ mười trừ sáu bằng không, đúng. Hai ô kiểm tra ra đúng thì rất đáng tin." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Phụ hợp để kiểm (≈ 6 phút)", title: "A⁻¹ = (1/det A)·adj A", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Tính $\det A$ bằng Sarrus, $9$ phần phụ đại số, chuyển vị, rồi chia $\det A$.</div>`,
            say: "Cách hai, phụ hợp, kiến thức chương năm. Em hãy dừng video và thử làm theo cách này trước: tính định thức bằng Sarrus, tính chín phần phụ đại số, chuyển vị thành adj A, rồi chia cho định thức. Dùng cách này để kiểm tra kết quả Gauss Jordan khi còn thời gian.", wait: 90 },
          { html: R`Sarrus: $\det A=(1\cdot5\cdot8+2\cdot3\cdot1+3\cdot2\cdot0)-(3\cdot5\cdot1+1\cdot3\cdot0+2\cdot2\cdot8)$$$=(40+6+0)-(15+0+32)=46-47=-1$$`,
            say: "Định thức theo Sarrus. Ba tích theo chiều chính: một nhân năm nhân tám bằng bốn mươi, hai nhân ba nhân một bằng sáu, ba nhân hai nhân không bằng không; tổng bốn mươi sáu. Ba tích theo chiều phụ: ba nhân năm nhân một bằng mười lăm, một nhân ba nhân không bằng không, hai nhân hai nhân tám bằng ba mươi hai; tổng bốn mươi bảy. Hiệu là trừ một, khác không." },
          { html: R`Dòng $1$ của bảng phần phụ:$$\tilde a_{11}=\begin{vmatrix}5&3\\0&8\end{vmatrix}=40,\quad\tilde a_{12}=-\begin{vmatrix}2&3\\1&8\end{vmatrix}=-13$$$$\tilde a_{13}=\begin{vmatrix}2&5\\1&0\end{vmatrix}=-5$$`,
            say: "Phần phụ đại số dòng một. A ngã một một: định thức năm, ba; không, tám, bằng bốn mươi trừ không, bằng bốn mươi. A ngã một hai mang dấu trừ: định thức hai, ba; một, tám, bằng mười sáu trừ ba, bằng mười ba, nhân dấu trừ ra trừ mười ba. A ngã một ba: định thức hai, năm; một, không, bằng không trừ năm, bằng trừ năm." },
          { html: R`Dòng $2$:$$\tilde a_{21}=-\begin{vmatrix}2&3\\0&8\end{vmatrix}=-16,\quad\tilde a_{22}=\begin{vmatrix}1&3\\1&8\end{vmatrix}=5$$$$\tilde a_{23}=-\begin{vmatrix}1&2\\1&0\end{vmatrix}=2$$`,
            say: "Phần phụ đại số dòng hai. A ngã hai một: dấu trừ, định thức hai, ba; không, tám, bằng mười sáu, nên bằng trừ mười sáu. A ngã hai hai: dấu cộng, định thức một, ba; một, tám, bằng tám trừ ba, bằng năm. A ngã hai ba: dấu trừ, định thức một, hai; một, không, bằng không trừ hai, bằng trừ hai, nhân dấu trừ ra hai." },
          { html: R`Dòng $3$:$$\tilde a_{31}=\begin{vmatrix}2&3\\5&3\end{vmatrix}=-9,\quad\tilde a_{32}=-\begin{vmatrix}1&3\\2&3\end{vmatrix}=3$$$$\tilde a_{33}=\begin{vmatrix}1&2\\2&5\end{vmatrix}=1$$`,
            say: "Phần phụ đại số dòng ba. A ngã ba một: dấu cộng, định thức hai, ba; năm, ba, bằng sáu trừ mười lăm, bằng trừ chín. A ngã ba hai: dấu trừ, định thức một, ba; hai, ba, bằng ba trừ sáu, bằng trừ ba, nhân dấu trừ ra ba. A ngã ba ba: định thức một, hai; hai, năm, bằng năm trừ bốn, bằng một." },
          { html: R`Bảng phần phụ rồi <b>chuyển vị</b>:$$(\tilde a_{ij})=\begin{pmatrix}40&-13&-5\\-16&5&2\\-9&3&1\end{pmatrix}\ \Rightarrow\ \operatorname{adj}A=\begin{pmatrix}40&-16&-9\\-13&5&3\\-5&2&1\end{pmatrix}$$`,
            say: "Ghép thành bảng: dòng một là bốn mươi, trừ mười ba, trừ năm. Dòng hai là trừ mười sáu, năm, hai. Dòng ba là trừ chín, ba, một. Chuyển vị, dòng thành cột: adj A có dòng một là bốn mươi, trừ mười sáu, trừ chín. Dòng hai là trừ mười ba, năm, ba. Dòng ba là trừ năm, hai, một. Em đừng quên bước chuyển vị này, vì ma trận A không đối xứng." },
          { html: R`$\det A=-1$ ⇒$$A^{-1}=-\operatorname{adj}A=\begin{pmatrix}-40&16&9\\13&-5&-3\\5&-2&-1\end{pmatrix}$$<div class="callout">Trùng Cách 1 ✔. Nhưng mất ≈ 6 phút, ngang Gauss–Jordan.</div>`,
            say: "Vì định thức bằng trừ một, nên ma trận nghịch đảo bằng trừ adj A, tức đổi dấu mọi phần tử. Ta được dòng một là trừ bốn mươi, mười sáu, chín; dòng hai là mười ba, trừ năm, trừ ba; dòng ba là năm, trừ hai, trừ một. Trùng với Cách một. Hai cách mất thời gian ngang nhau, nên dùng cách này để kiểm tra là không tiết kiệm; có cách kiểm nhanh hơn ở phần mẹo." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Gauss–Jordan</td><td>Ch. II §3.7</td><td>≈ 6 phút</td></tr><tr><td>2. Phụ hợp</td><td>Ch. V §4.1</td><td>≈ 6 phút</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, Gauss Jordan, khoảng sáu phút, bảy phép biến đổi. Cách hai, phụ hợp, cũng khoảng sáu phút, vì phải tính chín định thức cấp hai và nhớ chín dấu bàn cờ. Hai cách ngang nhau về thời gian, nhưng Gauss Jordan ít khi sai dấu hơn nếu em tính cẩn thận từng ô." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Đề ghi “dùng Gauss–Jordan” ⇒ <b>Cách 1</b>. Kiểm bằng <b>nhân một dòng × một cột</b> (20 giây) thay vì làm lại bằng phụ hợp.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Cấp $3$ số lẻ tẻ ⇒ Gauss–Jordan hoặc phụ hợp; cấp $\ge4$ ⇒ Gauss–Jordan; có cấu trúc ⇒ giải $Ax=y$.</div>`,
            say: "Cách tối ưu cho bài này là Cách một, vì đề ghi rõ dùng Gauss Jordan. Đừng làm lại bằng phụ hợp để kiểm tra, mất sáu phút; chỉ cần nhân một dòng với một cột, hai mươi giây. Quy tắc chung: ma trận cấp ba số lẻ tẻ thì Gauss Jordan hoặc phụ hợp. Cấp bốn trở lên thì Gauss Jordan. Ma trận có cấu trúc thì giải hệ bằng cộng trừ phương trình. Chi tiết ở video Dạng mười hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn nhanh</span>$\det A=-1$ ⇒ $A^{-1}$ phải có <b>phần tử nguyên</b>; ra phân số là sai ở đâu đó.<br>Tích các trụ khi khử xuống: $1\cdot1\cdot(-1)=-1=\det A$ ✔ (không đổi chỗ dòng).</div>`,
            say: "Mẹo nhìn nhanh. Định thức của A bằng trừ một, nên ma trận nghịch đảo phải toàn phần tử nguyên. Nếu em tính ra phân số thì chắc chắn sai ở đâu đó. Một mẹo nữa: khi khử xuống mà không đổi chỗ dòng, tích các trụ chính là định thức. Ở đây ba trụ là một, một, trừ một, tích bằng trừ một, khớp với định thức tính bằng Sarrus." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại</span>Một ô thôi: dòng $1$ × cột $1$ phải $=1$; dòng $1$ × cột $2$ phải $=0$.<br>Nếu ô nào sai, lỗi nằm ở cột tương ứng của nửa phải.</div><div class="box warn"><span class="lbl">Bẫy</span>① Quên biến đổi nửa phải.<br>② Sai dấu khi nhân $3D_3$, $2D_2$.<br>③ Phụ hợp: quên chuyển vị.</div>`,
            say: "Mẹo thử lại: chỉ cần một ô. Dòng một nhân cột một phải bằng một, dòng một nhân cột hai phải bằng không. Ô nào sai thì lỗi nằm ở cột tương ứng của nửa phải. Các bẫy hay gặp. Một: quên biến đổi nửa phải. Hai: sai dấu khi nhân ba lần dòng ba hoặc hai lần dòng hai rồi trừ. Ba: nếu dùng phụ hợp thì quên bước chuyển vị." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài bổ sung", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="callout">$A=\begin{pmatrix}1&2&3\\2&5&3\\1&0&8\end{pmatrix}$: $D_2-2D_1$, $D_3-D_1$, $D_3+2D_2$, $-D_3$, $D_2+3D_3$, $D_1-3D_3$, $D_1-2D_2$.</div>$$A^{-1}=\begin{pmatrix}-40&16&9\\13&-5&-3\\5&-2&-1\end{pmatrix}$$`,
            say: "Tóm tắt bài bổ sung. Gauss Jordan trên ma trận A cạnh I gồm bảy phép: dòng hai trừ hai lần dòng một, dòng ba trừ dòng một, dòng ba cộng hai lần dòng hai, đổi dấu dòng ba, dòng hai cộng ba lần dòng ba, dòng một trừ ba lần dòng ba, dòng một trừ hai lần dòng hai. Kết quả là ma trận nghịch đảo có dòng một là trừ bốn mươi, mười sáu, chín, và hai dòng còn lại như đã tính." },
          { html: R`<div class="callout">🎯 Đề thi: đề ghi Gauss–Jordan ⇒ trình bày Cách 1; khử xuống rồi khử ngược, <b>mỗi phép tính cả hai nửa</b>; kiểm bằng <b>một ô</b> của $AA^{-1}$ và $\det A=\pm1$ ⇒ phần tử nguyên.</div>`,
            say: "Chiến lược thi cho bài này. Đề ghi Gauss Jordan thì trình bày Cách một. Mỗi phép biến đổi phải tính cả hai nửa của ma trận. Cuối cùng kiểm lại bằng một ô của tích A nhân A nghịch đảo, và nhớ rằng định thức bằng một hoặc trừ một thì đáp số toàn số nguyên. Muốn xem thêm quy tắc chọn cách theo cấp, em xem video Dạng mười hai. Chúc em làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
