/* Video giải bài — Chương 1, e13: Bài 13 — Giáo trình (khoảng cách từ điểm đến mặt phẳng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e13"] = {
    id: "g-e13", title: "Bài 13 — Khoảng cách từ một điểm đến mặt phẳng (cho phương trình và cho điểm cùng hai chỉ phương)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 13 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm khoảng cách từ $A$ đến mặt phẳng $P$:<br>a) $A(3,-1,2)$, $P: 2x+6y-z=7$.<br>b) $A(3,-1,2)$, $P$ qua $(-2,1,0)$ và chỉ phương bởi $\vec u=(1,-6,2)$, $\vec v=(3,-1,1)$.</div>`,
            say: "Chào em. Đây là video bài mười ba, chương một. Có hai ý, cùng một điểm A có tọa độ ba, trừ một, hai. Ý a: mặt phẳng P cho bằng phương trình hai x cộng sáu y trừ z bằng bảy. Ý b: mặt phẳng P không cho phương trình mà cho bằng một điểm đi qua là trừ hai, một, không, cùng hai vector chỉ phương u và v. Hai ý cùng hỏi khoảng cách từ A đến P." },
          { html: R`<div class="chips"><span class="chip c1">2 ý</span><span class="chip c2">a) có sẵn phương trình</span><span class="chip c3">b) phải lập $\vec n=\vec u\times\vec v$</span></div><div class="callout">Điểm khác nhau duy nhất: ở ý b) ta chưa có <b>vector pháp tuyến</b> — phải tự tìm.</div>`,
            say: "Thầy gạch chân hai điều. Một: hai ý chỉ khác nhau ở cách cho mặt phẳng. Ý a có sẵn phương trình, nên đọc được ngay vector pháp tuyến. Ý b chỉ cho hai vector chỉ phương, nên em phải tự tìm vector pháp tuyến. Hai: kết quả cần là một số dương, vì khoảng cách không âm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 — khoảng cách điểm – mặt phẳng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: khoảng cách điểm – mặt</span><span class="chip c2">thay tọa độ rồi chia $\|\vec n\|$</span></div><div class="callout">Từ khóa “khoảng cách từ <b>điểm</b> đến <b>mặt phẳng</b>” ⇒ <b>Bài toán 4</b> (Ch. I §4.3).</div>`,
            say: "Nhận diện. Đây là dạng mười một, khoảng cách từ điểm đến mặt phẳng. Từ khóa là khoảng cách từ một điểm đến một mặt phẳng, và công thức là Bài toán bốn trong chương một, mục bốn chấm ba: thay tọa độ điểm vào phương trình mặt phẳng, lấy trị tuyệt đối, rồi chia cho độ dài vector pháp tuyến." },
          { html: R`<div class="chips"><span class="chip c1">a) Cách 1: công thức — 30 giây</span><span class="chip c2">a) Cách 2: hình chiếu $H$</span><span class="chip c3">b) Cách 1: lập phương trình</span><span class="chip c4">b) Cách 2: thể tích ÷ diện tích</span></div>`,
            say: "Số cách giải. Ý a có hai cách. Cách một dùng thẳng công thức, khoảng ba mươi giây. Cách hai tìm hình chiếu vuông góc H của A lên mặt phẳng rồi tính độ dài A H, dài hơn nhưng có luôn điểm H. Ý b cũng có hai cách. Cách một lập phương trình mặt phẳng bằng tích hữu hướng rồi dùng công thức. Cách hai dùng tích hỗn hợp chia diện tích đáy, không cần viết phương trình mặt." },
          { html: R`<div class="box q"><span class="lbl">Mục tiêu video</span>Tính đúng các <b>dấu</b>: chuyển $7$ sang vế trái, tích hữu hướng đúng từng thành phần. Em dừng video trước mỗi cách và tự làm.</div>`,
            say: "Mục tiêu video này là tính đúng từng dấu. Hai chỗ hay sai là chuyển bảy sang vế trái trước khi thay tọa độ, và tính tích hữu hướng cho đúng từng thành phần. Trước mỗi cách, em hãy dừng video và tự làm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ của Ch. I", scenes: [
        { title: "Bài toán 4, tích hữu hướng, tích hỗn hợp", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — Bài toán 4</span>$P: Ax+By+Cz+D=0$, điểm $M_0(x_0,y_0,z_0)$: $$d(M_0,P)=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$$ Hình chiếu $H=M_0+t\vec n$ với $t=-\dfrac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}$.</div>`,
            say: "Lý thuyết một, Bài toán bốn, chương một mục bốn chấm ba. Mặt phẳng P có phương trình A x cộng B y cộng C z cộng D bằng không. Khoảng cách từ điểm M không đến P bằng trị tuyệt đối của A x không cộng B y không cộng C z không cộng D, chia căn của A bình cộng B bình cộng C bình. Hình chiếu H bằng M không cộng t nhân vector pháp tuyến, với t bằng trừ biểu thức ở tử chia A bình cộng B bình cộng C bình." },
          { html: R`<div class="box thm"><span class="lbl">Vì sao đúng</span>$H\in P$ và $\overrightarrow{M_0H}\parallel\vec n=(A,B,C)$ nên $H=M_0+t\vec n$. Thế vào $P$: $(Ax_0+By_0+Cz_0+D)+t(A^2+B^2+C^2)=0$. Khi đó $d=\|\overrightarrow{M_0H}\|=|t|\,\|\vec n\|$.</div>`,
            say: "Vì sao công thức đúng. Hình chiếu H nằm trên mặt phẳng và vector M không H song song với vector pháp tuyến n, nên H bằng M không cộng t n. Thay vào phương trình mặt phẳng, ta được biểu thức ở tử cộng t nhân A bình cộng B bình cộng C bình bằng không, từ đó có t. Khoảng cách bằng độ dài M không H, tức giá trị tuyệt đối của t nhân độ dài n." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 và §4.2 — pháp tuyến, phương trình mặt</span>$\vec u\times\vec v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$ vuông góc với $\vec u$ và $\vec v$. Mặt qua $M_0$ có pháp tuyến $\vec n$: $\ A(x-x_0)+B(y-y_0)+C(z-z_0)=0$.</div>`,
            say: "Lý thuyết hai, chương một mục ba chấm sáu và bốn chấm hai. Tích hữu hướng của u và v là một vector vuông góc với cả u và v, có ba thành phần: u hai v ba trừ u ba v hai; u ba v một trừ u một v ba; u một v hai trừ u hai v một. Mặt phẳng đi qua M không với vector pháp tuyến n có phương trình A nhân x trừ x không, cộng B nhân y trừ y không, cộng C nhân z trừ z không, bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6, §3.7 — thể tích ÷ diện tích đáy</span>Khối hộp dựng trên $\vec u,\vec v,\overrightarrow{M_0A}$: thể tích $|(\vec u,\vec v,\overrightarrow{M_0A})|$, diện tích đáy $\|\vec u\times\vec v\|$. $$d(A,P)=\frac{|(\vec u,\vec v,\overrightarrow{M_0A})|}{\|\vec u\times\vec v\|}$$</div>`,
            say: "Lý thuyết ba, thể tích chia diện tích đáy. Dựng khối hộp trên ba vector u, v và M không A. Thể tích là giá trị tuyệt đối của tích hỗn hợp. Đáy là hình bình hành dựng trên u và v, có diện tích bằng độ dài tích hữu hướng. Khoảng cách từ A đến mặt phẳng chứa đáy chính là chiều cao, bằng thể tích chia diện tích đáy. Công thức này không cần phương trình mặt phẳng." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 1 ================= */
      { sec: "Ý a) — Cách 1: công thức khoảng cách", title: "Thay tọa độ, chia độ dài pháp tuyến (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đưa $P$ về dạng $Ax+By+Cz+D=0$. Tính tử số $|Ax_0+By_0+Cz_0+D|$ và mẫu số $\|\vec n\|$ rồi chia.</div>`,
            say: "Ý a, cách một. Em hãy dừng video và thử làm theo cách này trước. Việc đầu tiên là đưa phương trình mặt phẳng về dạng A x cộng B y cộng C z cộng D bằng không, nhớ chuyển số bảy sang vế trái. Sau đó tính tử số bằng cách thay tọa độ A, tính mẫu số là độ dài vector pháp tuyến, rồi chia.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$2x+6y-z=7\iff2x+6y-z-7=0$</span></div>$$\vec n=(2,6,-1),\qquad D=-7$$`,
            say: "Bước một: chuyển bảy sang vế trái, được hai x cộng sáu y trừ z trừ bảy bằng không. Vậy vector pháp tuyến n bằng hai, sáu, trừ một, và hằng số D bằng trừ bảy. Em chú ý dấu của D: nếu quên chuyển vế thì sẽ lấy D bằng bảy, sai ngay từ đầu." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay $A(3,-1,2)$: $2\cdot3+6\cdot(-1)-2-7$</span></div>$$6-6-2-7=-9$$`,
            say: "Bước hai: thay tọa độ điểm A vào vế trái. Hai nhân ba bằng sáu. Sáu nhân trừ một bằng trừ sáu. Trừ z, tức trừ hai. Rồi trừ bảy. Cộng lại: sáu trừ sáu bằng không, không trừ hai bằng trừ hai, trừ hai trừ bảy bằng trừ chín. Tử số là trị tuyệt đối của trừ chín, bằng chín." },
          { html: R`<div class="step"><b class="n">3</b><span>$\|\vec n\|=\sqrt{2^2+6^2+(-1)^2}=\sqrt{4+36+1}=\sqrt{41}$</span></div>`,
            say: "Bước ba: độ dài vector pháp tuyến. Hai bình bằng bốn, sáu bình bằng ba mươi sáu, trừ một bình bằng một. Tổng bốn cộng ba mươi sáu cộng một bằng bốn mươi mốt. Vậy độ dài n bằng căn bốn mươi mốt. Bốn mươi mốt không phải số chính phương nên ta giữ nguyên dạng căn." },
          { html: R`$$d(A,P)=\frac{|-9|}{\sqrt{41}}=\frac{9}{\sqrt{41}}=\frac{9\sqrt{41}}{41}\approx1{,}41$$<div class="callout">Cách 1 ≈ 30 giây. Đáp số a): $d=\dfrac9{\sqrt{41}}$.</div>`,
            say: "Bước cuối: khoảng cách bằng chín chia căn bốn mươi mốt. Trục căn thì bằng chín căn bốn mươi mốt chia bốn mươi mốt, xấp xỉ một phẩy bốn mươi một. Đề không bắt buộc trục căn thức, để chín chia căn bốn mươi mốt cũng được. Cách này mất khoảng ba mươi giây." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 2 ================= */
      { sec: "Ý a) — Cách 2: tìm hình chiếu H", title: "Đi dọc pháp tuyến đến mặt phẳng (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $H=A+t\vec n$, thế vào $P$ để tìm $t$ và $H$. Rồi $d=|t|\,\|\vec n\|$. Kiểm tra $H\in P$.</div>`,
            say: "Ý a, cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết hình chiếu H bằng A cộng t nhân n, thế tọa độ H vào phương trình mặt phẳng để tìm t, từ đó có H. Khoảng cách bằng trị tuyệt đối của t nhân độ dài n. Cuối cùng kiểm tra H nằm trên P.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$H=A+t\vec n=(3+2t,\ -1+6t,\ 2-t)$ (vì $AH\parallel\vec n$)</span></div>`,
            say: "Bước một. Hình chiếu vuông góc H nằm trên đường thẳng qua A và vuông góc với mặt phẳng, tức song song với n. Vậy H bằng A cộng t n. Thành phần thứ nhất: ba cộng hai t. Thành phần thứ hai: trừ một cộng sáu t. Thành phần thứ ba: hai trừ t." },
          { html: R`<div class="step"><b class="n">2</b><span>Thế vào $2x+6y-z=7$: $2(3+2t)+6(-1+6t)-(2-t)=7$</span></div>$$6+4t-6+36t-2+t=7\ \Rightarrow\ 41t-2=7$$`,
            say: "Bước hai: thế H vào phương trình hai x cộng sáu y trừ z bằng bảy. Hai nhân ba cộng hai t là sáu cộng bốn t. Sáu nhân trừ một cộng sáu t là trừ sáu cộng ba mươi sáu t. Trừ hai trừ t là trừ hai cộng t. Cộng lại: số hạng t gồm bốn cộng ba mươi sáu cộng một bằng bốn mươi mốt t; số hạng tự do sáu trừ sáu trừ hai bằng trừ hai. Vậy bốn mươi mốt t trừ hai bằng bảy." },
          { html: R`$$41t=9\ \Rightarrow\ t=\frac9{41},\qquad H=\left(\frac{141}{41},\ \frac{13}{41},\ \frac{73}{41}\right)$$<div class="callout">Thử: $2\cdot141+6\cdot13-73=287=7\cdot41$ ✔ nên $H\in P$.</div>`,
            say: "Bốn mươi mốt t bằng chín, suy ra t bằng chín phần bốn mươi mốt. Tọa độ H: ba cộng mười tám phần bốn mươi mốt bằng một trăm bốn mươi mốt phần bốn mươi mốt. Trừ một cộng năm mươi bốn phần bốn mươi mốt bằng mười ba phần bốn mươi mốt. Hai trừ chín phần bốn mươi mốt bằng bảy mươi ba phần bốn mươi mốt. Thử: hai nhân một trăm bốn mươi mốt, cộng sáu nhân mười ba, trừ bảy mươi ba, bằng hai trăm tám mươi bảy, đúng bằng bảy nhân bốn mươi mốt." },
          { html: R`$$d=\|\overrightarrow{AH}\|=|t|\,\|\vec n\|=\frac9{41}\cdot\sqrt{41}=\frac9{\sqrt{41}}$$<div class="callout">Khớp Cách 1. Cách 2 ≈ 3 phút nhưng có luôn $H$ nếu đề hỏi thêm.</div>`,
            say: "Cuối cùng, vector A H bằng t nhân n, nên độ dài là giá trị tuyệt đối của t nhân độ dài n, bằng chín phần bốn mươi mốt nhân căn bốn mươi mốt, bằng chín chia căn bốn mươi mốt. Khớp hoàn toàn với cách một. Cách hai mất khoảng ba phút, dài hơn nhiều, nhưng cho luôn tọa độ hình chiếu H." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: lập phương trình mặt rồi dùng công thức", title: "Tích hữu hướng cho pháp tuyến (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\vec n=\vec u\times\vec v$, viết phương trình $P$ qua $M_0(-2,1,0)$, thay $A$ và chia $\|\vec n\|$.</div>`,
            say: "Ý b, cách một. Em hãy dừng video và thử làm theo cách này trước. Tính vector pháp tuyến n bằng tích hữu hướng của u và v. Viết phương trình mặt phẳng đi qua điểm trừ hai, một, không. Thay tọa độ A vào, tính độ dài n, rồi chia.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n=\vec u\times\vec v=(1,-6,2)\times(3,-1,1)$</span></div>$$\begin{aligned}n_1&=(-6)\cdot1-2\cdot(-1)=-4\\n_2&=2\cdot3-1\cdot1=5\\n_3&=1\cdot(-1)-(-6)\cdot3=17\end{aligned}$$`,
            say: "Bước một, tích hữu hướng, từng thành phần. Thành phần thứ nhất: u hai v ba trừ u ba v hai, là trừ sáu nhân một trừ hai nhân trừ một, bằng trừ sáu cộng hai, bằng trừ bốn. Thành phần thứ hai: u ba v một trừ u một v ba, là hai nhân ba trừ một nhân một, bằng sáu trừ một, bằng năm. Thành phần thứ ba: u một v hai trừ u hai v một, là một nhân trừ một trừ trừ sáu nhân ba, bằng trừ một cộng mười tám, bằng mười bảy." },
          { html: R`<div class="callout">$\vec n=(-4,5,17)$. Thử vuông góc: $\langle\vec n,\vec u\rangle=-4-30+34=0$ ✔; $\langle\vec n,\vec v\rangle=-12-5+17=0$ ✔.</div>`,
            say: "Vậy n bằng trừ bốn, năm, mười bảy. Thử ngay: tích vô hướng với u bằng trừ bốn, cộng năm nhân trừ sáu là trừ ba mươi, cộng mười bảy nhân hai là ba mươi bốn; trừ bốn trừ ba mươi cộng ba mươi bốn bằng không. Với v: trừ mười hai, trừ năm, cộng mười bảy, bằng không. Cả hai bằng không nên n đúng. Thử này mất mười giây và bắt được mọi lỗi dấu." },
          { html: R`<div class="step"><b class="n">2</b><span>$P$ qua $M_0(-2,1,0)$: $-4(x+2)+5(y-1)+17z=0$</span></div>$$-4x-8+5y-5+17z=0\iff4x-5y-17z+13=0$$`,
            say: "Bước hai: phương trình mặt phẳng qua trừ hai, một, không với pháp tuyến n. Trừ bốn nhân x cộng hai, cộng năm nhân y trừ một, cộng mười bảy z, bằng không. Mở ngoặc: trừ bốn x trừ tám, cộng năm y trừ năm, cộng mười bảy z, bằng không. Gom hằng số trừ mười ba. Nhân cả hai vế với trừ một cho đẹp: bốn x trừ năm y trừ mười bảy z cộng mười ba bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>Thay $A(3,-1,2)$: $4\cdot3-5\cdot(-1)-17\cdot2+13$</span></div>$$12+5-34+13=-4,\qquad\|\vec n\|^2=16+25+289=330$$`,
            say: "Bước ba: thay A vào bốn x trừ năm y trừ mười bảy z cộng mười ba. Bốn nhân ba bằng mười hai. Trừ năm nhân trừ một bằng cộng năm. Trừ mười bảy nhân hai bằng trừ ba mươi bốn. Cộng mười ba. Mười hai cộng năm là mười bảy, trừ ba mươi bốn là trừ mười bảy, cộng mười ba là trừ bốn. Độ dài bình phương của n: mười sáu cộng hai mươi lăm cộng hai trăm tám mươi chín, bằng ba trăm ba mươi." },
          { html: R`$$d=\frac{|-4|}{\sqrt{330}}=\frac4{\sqrt{330}}=\frac{2\sqrt{330}}{165}\approx0{,}22$$<div class="callout">Đáp số b): $d=\dfrac4{\sqrt{330}}$. Cách 1 ≈ 4 phút.</div>`,
            say: "Khoảng cách bằng bốn chia căn ba trăm ba mươi, xấp xỉ không phẩy hai hai. Trục căn là hai căn ba trăm ba mươi chia một trăm sáu mươi lăm. Ba trăm ba mươi bằng hai nhân ba nhân năm nhân mười một, không có thừa số chính phương nên không rút gọn được. Cách một mất khoảng bốn phút, chủ yếu ở bước lập phương trình mặt." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: thể tích ÷ diện tích đáy", title: "Không cần phương trình mặt (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\overrightarrow{M_0A}$, rồi $d=\dfrac{|(\vec u,\vec v,\overrightarrow{M_0A})|}{\|\vec u\times\vec v\|}$ — dùng lại $\vec n=\vec u\times\vec v$.</div>`,
            say: "Ý b, cách hai. Em hãy dừng video và thử làm theo cách này trước. Tính vector M không A. Khoảng cách bằng giá trị tuyệt đối của tích hỗn hợp u, v, M không A, chia độ dài của tích hữu hướng u nhân v. Em nhớ tích hỗn hợp chính là tích vô hướng của n với M không A.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{M_0A}=A-M_0=(3+2,\ -1-1,\ 2-0)=(5,-2,2)$</span></div>`,
            say: "Bước một: vector M không A bằng ngọn trừ gốc, tức A trừ M không. Ba trừ trừ hai bằng năm. Trừ một trừ một bằng trừ hai. Hai trừ không bằng hai. Vậy M không A bằng năm, trừ hai, hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$(\vec u,\vec v,\overrightarrow{M_0A})=\langle\vec u\times\vec v,\overrightarrow{M_0A}\rangle=\langle(-4,5,17),(5,-2,2)\rangle$</span></div>$$-20-10+34=4$$`,
            say: "Bước hai: tích hỗn hợp bằng tích vô hướng của tích hữu hướng u nhân v với M không A. Ta đã có u nhân v bằng trừ bốn, năm, mười bảy. Trừ bốn nhân năm bằng trừ hai mươi. Năm nhân trừ hai bằng trừ mười. Mười bảy nhân hai bằng ba mươi bốn. Cộng lại: trừ hai mươi trừ mười cộng ba mươi bốn bằng bốn." },
          { html: R`$$d=\frac{|4|}{\|\vec u\times\vec v\|}=\frac4{\sqrt{330}}$$<div class="callout">Khớp Cách 1 ✔ — không cần viết phương trình, không cần hằng số $+13$.</div>`,
            say: "Bước ba: độ dài tích hữu hướng là căn của mười sáu cộng hai mươi lăm cộng hai trăm tám mươi chín, bằng căn ba trăm ba mươi. Khoảng cách bằng bốn chia căn ba trăm ba mươi, khớp với cách một. Cách này bớt đi bước viết phương trình mặt phẳng và hằng số mười ba, nên bớt một nguồn nhầm lẫn." },
          { html: R`<div class="box sum"><span class="lbl">Vì sao khớp?</span>Tử số $\langle\vec n,\overrightarrow{M_0A}\rangle=\langle\vec n,A-M_0\rangle=Ax_A+By_A+Cz_A+D$ khi $D=-\langle\vec n,M_0\rangle$. Hai cách thực chất là <b>một công thức</b>, chỉ khác cách đi tới nó.</div>`,
            say: "Vì sao hai cách luôn khớp. Tích vô hướng của n với vector M không A bằng n nhân A trừ n nhân M không. Mà hằng số D của phương trình mặt phẳng chính là trừ n nhân M không. Nên tử số của cách hai đúng bằng giá trị của vế trái phương trình mặt tại A. Hai cách thực chất là một công thức, cách hai chỉ bỏ qua bước viết phương trình mặt phẳng. Cách hai mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Ý · cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>a) Cách 1 công thức</td><td>Ch. I §4.3</td><td>≈ 30 giây</td><td>🏆 luôn</td></tr><tr><td>a) Cách 2 hình chiếu</td><td>Ch. I §4.1, §4.3</td><td>≈ 3 phút</td><td>đề hỏi thêm $H$</td></tr><tr><td>b) Cách 1 lập phương trình</td><td>Ch. I §3.6, §4.2</td><td>≈ 4 phút</td><td>quen, tự nhiên</td></tr><tr><td>b) Cách 2 thể tích ÷ đáy</td><td>Ch. I §3.6, §3.7</td><td>≈ 3 phút</td><td>bớt 1 bước</td></tr></table>`,
            say: "Bảng so sánh. Ý a: cách một dùng công thức, khoảng ba mươi giây, quá nhanh. Cách hai tìm hình chiếu khoảng ba phút, chỉ cần khi đề hỏi thêm tọa độ H. Ý b: cách một lập phương trình mặt phẳng khoảng bốn phút, cách hai thể tích chia diện tích đáy khoảng ba phút, bớt một bước. Chênh lệch ở ý b chỉ khoảng một phút." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>a) <b>Cách 1</b> (30 giây). b) <b>Cách 2</b> bớt một bước, nhưng Cách 1 trình bày tự nhiên hơn — chọn cách nào cũng được, chênh 1 phút.</div>`,
            say: "Cho bài này. Ý a, cách một, ba mươi giây. Ý b, cách hai bớt một bước, vì không cần viết hằng số của mặt phẳng, nhưng cách một trình bày tự nhiên hơn nên em chọn cách nào quen hơn. Điều quan trọng là tính đúng dấu." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Mặt cho bằng <b>phương trình</b> ⇒ công thức ngay. Mặt cho bằng <b>điểm + 2 chỉ phương</b> ⇒ tính $\vec n=\vec u\times\vec v$ trước, rồi hoặc lập phương trình, hoặc dùng $\dfrac{|\langle\vec n,\overrightarrow{M_0A}\rangle|}{\|\vec n\|}$. Đề hỏi thêm $H$ ⇒ đi dọc $\vec n$.</div>`,
            say: "Quy tắc chung. Mặt cho bằng phương trình thì dùng công thức ngay. Mặt cho bằng một điểm và hai chỉ phương thì tính vector pháp tuyến bằng tích hữu hướng trước, rồi hoặc lập phương trình, hoặc dùng tích vô hướng của n với M không A chia độ dài n. Nếu đề hỏi thêm hình chiếu H hay điểm đối xứng thì đi dọc theo vector pháp tuyến." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử chéo ý b) — 10 giây</span>Hai cách cho cùng tử số $4$: Cách 1 ra $12+5-34+13=-4$, Cách 2 ra $-20-10+34=4$ (khác dấu, cùng trị tuyệt đối) ✔. Còn kiểm $\vec n\perp\vec u,\vec v$ ở 2 tích vô hướng.</div>`,
            say: "Mẹo thứ nhất, thử chéo ý b trong mười giây. Cách một cho tử số trừ bốn, cách hai cho tử số bốn. Khác dấu nhưng cùng trị tuyệt đối, và khoảng cách lấy trị tuyệt đối nên không sao. Khác dấu vì phương trình mặt ta đã nhân với trừ một. Nếu hai trị tuyệt đối khác nhau, em đã sai ở đâu đó. Thêm nữa, kiểm n vuông góc với u và v bằng hai tích vô hướng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử ý a) — 15 giây</span>Tại $A$: $2x+6y-z=6-6-2=-2\lt7$ ⇒ phải đi theo hướng $\vec n$ để lên mặt phẳng ⇒ $t>0$. Ta có $t=\frac9{41}>0$ ✔.</div>`,
            say: "Mẹo thứ hai, kiểm tra ý a bằng cách khác. Tại điểm A, vế trái hai x cộng sáu y trừ z bằng sáu trừ sáu trừ hai bằng trừ hai, nhỏ hơn bảy. Vì vậy để lên được mặt phẳng, phải đi theo hướng vector pháp tuyến, tức t dương. Đúng với t bằng chín phần bốn mươi mốt. Dấu của t khớp với việc vế trái nhỏ hơn bảy, là một cách thử lại nhanh." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên chuyển $7$ sang vế trái ($2x+6y-z-7$).<br>• Dấu trong tích hữu hướng (thành phần thứ hai đảo dấu).<br>• Quên lấy trị tuyệt đối ⇒ khoảng cách âm.<br>• Chia cho $\|\vec n\|^2$ thay vì $\|\vec n\|$ ($\|\vec n\|^2$ chỉ có trong công thức của $t$).<br>Kết quả để $\frac9{\sqrt{41}}$, không bắt buộc trục căn.</div>`,
            say: "Các bẫy hay gặp. Một: quên chuyển bảy sang vế trái, nên lấy sai hằng số. Hai: sai dấu trong tích hữu hướng, nhất là thành phần thứ hai. Ba: quên trị tuyệt đối, ra khoảng cách âm, vô lý. Bốn: lẫn giữa chia cho độ dài n và chia cho bình phương độ dài n. Bình phương chỉ xuất hiện trong công thức của t, còn khoảng cách chia cho độ dài n. Kết quả để chín chia căn bốn mươi mốt là được, không bắt buộc trục căn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 13", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>a) $d=\dfrac9{\sqrt{41}}=\dfrac{9\sqrt{41}}{41}\approx1{,}41$ (và $H=\left(\frac{141}{41},\frac{13}{41},\frac{73}{41}\right)$).<br>b) $\vec n=(-4,5,17)$, $P: 4x-5y-17z+13=0$, $d=\dfrac4{\sqrt{330}}=\dfrac{2\sqrt{330}}{165}\approx0{,}22$.</div>`,
            say: "Tóm tắt bài mười ba. Ý a: khoảng cách bằng chín chia căn bốn mươi mốt, xấp xỉ một phẩy bốn mươi một, và hình chiếu H có tọa độ một trăm bốn mươi mốt, mười ba, bảy mươi ba, tất cả chia bốn mươi mốt. Ý b: vector pháp tuyến trừ bốn, năm, mười bảy, mặt phẳng bốn x trừ năm y trừ mười bảy z cộng mười ba bằng không, khoảng cách bốn chia căn ba trăm ba mươi." },
          { html: R`<div class="callout">🎯 Đề thi: có phương trình ⇒ <b>thay tọa độ, chia $\|\vec n\|$</b> (nhớ chuyển vế). Cho điểm + 2 chỉ phương ⇒ $\vec n=\vec u\times\vec v$ rồi cùng công thức. Thử chéo bằng $\langle\vec n,\overrightarrow{M_0A}\rangle$.</div>`,
            say: "Chiến lược thi. Có phương trình mặt phẳng thì thay tọa độ rồi chia độ dài pháp tuyến, nhớ chuyển vế. Cho điểm và hai chỉ phương thì tính n bằng tích hữu hướng trước rồi dùng cùng công thức, và thử chéo bằng tích vô hướng của n với M không A. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu hai đáp số chín chia căn bốn mươi mốt và bốn chia căn ba trăm ba mươi." }
        ]}
      ]}
    ]
  };
})();
