/* Video giải bài — Chương 1, e8: Bài 8 — Giáo trình (hai mặt phẳng cho bởi điểm + hai chỉ phương, giao tuyến) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e8"] = {
    id: "g-e8", title: "Bài 8 — Chứng minh hai mặt phẳng cắt nhau và tìm giao tuyến: ba cách", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 8 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>$P$ qua $A(1,-1,0)$, chỉ phương $\vec u=(2,1,-1)$, $\vec v=(1,4,1)$.<br>$P'$ qua $A'(1,2,1)$, chỉ phương $\vec u'=(0,2,-1)$, $\vec v'=(1,-1,3)$.<br>Chứng minh $P,P'$ cắt nhau theo một đường thẳng $D$. Xác định một điểm và một vector chỉ phương của $D$.</div>`,
            say: "Chào em. Đây là video bài tám, chương một. Mặt phẳng P đi qua điểm A một, trừ một, không, có hai vector chỉ phương u bằng hai, một, trừ một và v bằng một, bốn, một. Mặt phẳng P phẩy đi qua A phẩy một, hai, một, có hai vector chỉ phương u phẩy bằng không, hai, trừ một và v phẩy bằng một, trừ một, ba. Chứng minh hai mặt cắt nhau theo một đường thẳng D, rồi tìm một điểm và một vector chỉ phương của D." },
          { html: R`<div class="chips"><span class="chip c1">Hai mặt cho bởi điểm + 2 chỉ phương</span><span class="chip c2">Ý 1: chứng minh cắt nhau</span><span class="chip c3">Ý 2: điểm và chỉ phương của $D$</span></div><div class="callout">Đáp số không duy nhất: một điểm bất kỳ của $D$ và một chỉ phương bất kỳ đều được.</div>`,
            say: "Thầy gạch chân ba điều. Một: các mặt phẳng được cho bằng một điểm và hai vector chỉ phương, chưa phải phương trình. Hai: đề có hai ý, chứng minh cắt nhau, rồi tìm một điểm và một chỉ phương của giao tuyến. Ba: chữ một điểm, một vector chỉ phương cho thấy đáp số không duy nhất, nhiều đáp án đúng. Em đừng lo nếu đáp án của em khác đáp án của thầy, miễn là thử lại đúng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9, loại B — giao tuyến hai mặt phẳng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 9: giao các mặt phẳng</span><span class="chip c2">Loại B: giao của 2 mặt</span><span class="chip c3">Mặt cho dạng tham số</span></div>`,
            say: "Nhận diện. Đây là dạng chín, loại giao của hai mặt phẳng. Điểm khác so với bài bảy là các mặt phẳng được cho dưới dạng tham số, điểm cộng hai chỉ phương, chứ không phải phương trình tổng quát. Ý tưởng chung: hoặc đổi sang phương trình tổng quát bằng tích hữu hướng, hoặc dùng luôn dạng tham số." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: hai pháp tuyến + $\vec n\times\vec n'$ — Ch. I</span><span class="chip c2">Cách 2: thế tham số vào mặt kia — Ch. I</span><span class="chip c3">Cách 3: giải hệ, ẩn tự do — Ch. II</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: tính hai vector pháp, viết hai phương trình, rồi chỉ phương của giao tuyến là tích hữu hướng hai pháp tuyến, cộng một điểm. Cách hai: thế tham số của mặt P vào phương trình mặt P phẩy, chỉ cần một vector pháp, ra luôn cả điểm lẫn chỉ phương. Cách ba: giải hệ hai phương trình ba ẩn với một ẩn tự do, chương hai." },
          { html: R`<div class="box warn"><span class="lbl">Mục tiêu video</span>Tính tích hữu hướng <b>không sai dấu</b>, và thấy vì sao Cách 2 lại ngắn hơn: nó cho điểm và chỉ phương <b>cùng một lúc</b>.</div>`,
            say: "Mục tiêu của video: một là tính tích hữu hướng cho đúng, không sai dấu, vì đây là chỗ sai nhiều nhất. Hai là hiểu vì sao cách hai ngắn hơn: nó cho cả điểm và chỉ phương cùng một lúc, không cần giải thêm hệ. Em hãy dừng video ở các bước thầy nhắc và tự làm trước." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Tích hữu hướng, pháp tuyến, giao tuyến, tham số", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6, §4.2 — pháp tuyến của mặt cho bởi 2 chỉ phương</span>Mặt qua $A$, chỉ phương $\vec u,\vec v$ không cùng phương có vector pháp $\vec n=\vec u\times\vec v$, phương trình $\langle\vec n,\overrightarrow{AM}\rangle=0$.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục ba chấm sáu và bốn chấm hai. Mặt phẳng đi qua điểm A, có hai vector chỉ phương u và v không cùng phương, thì vector pháp là tích hữu hướng của u và v. Phương trình mặt phẳng là tích vô hướng của n với vector A M bằng không, trong đó M là điểm bất kỳ của mặt." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 Bài toán 1 — giao tuyến hai mặt phẳng</span>$P,P'$ cắt nhau $\iff\vec n\nparallel\vec n'\iff\vec n\times\vec n'\neq\vec O$. Khi đó giao tuyến có chỉ phương $\vec n\times\vec n'$.</div>`,
            say: "Lý thuyết thứ hai, chương một, mục bốn chấm ba, bài toán một. Hai mặt phẳng cắt nhau khi và chỉ khi hai vector pháp không cùng phương, tức tích hữu hướng khác vector không. Khi đó giao tuyến có chỉ phương chính là tích hữu hướng của hai vector pháp, vì giao tuyến nằm trong cả hai mặt nên vuông góc với cả hai pháp tuyến." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 — điểm của mặt dạng tham số</span>$M\in P\iff\overrightarrow{AM}=s\vec u+t\vec v$, tức $M=A+s\vec u+t\vec v$ ($s,t\in\mathbb R$).<br>Tích vô hướng tuyến tính: $\langle\vec n',a+b\rangle=\langle\vec n',a\rangle+\langle\vec n',b\rangle$ (§3.5).</div>`,
            say: "Lý thuyết thứ ba, cho cách hai. Một điểm M thuộc mặt P khi và chỉ khi vector A M là tổ hợp của u và v, nghĩa là M bằng A cộng s u cộng t v với s, t thực. Ta sẽ thế dạng này vào phương trình của mặt kia, và dùng tính chất tuyến tính của tích vô hướng ở mục ba chấm năm để tách thành từng tích vô hướng nhỏ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5, §3.6 — hệ thiếu phương trình</span>2 phương trình, 3 ẩn, hạng 2 ⇒ <b>1 ẩn tự do</b>, nghiệm là một đường thẳng. Chọn ẩn tự do sao cho số đẹp.</div>`,
            say: "Lý thuyết thứ tư, cho cách ba, chương hai. Hệ hai phương trình ba ẩn có hạng bằng hai thì có một ẩn tự do, tập nghiệm là một đường thẳng. Ta chọn ẩn nào làm ẩn tự do cũng được, nên hãy chọn ẩn sao cho các số còn lại đẹp nhất." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Hai vector pháp, rồi tích hữu hướng", title: "Đổi sang phương trình tổng quát (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\vec n=\vec u\times\vec v$ và $\vec n'=\vec u'\times\vec v'$; viết phương trình $P,P'$; tính $\vec n\times\vec n'$; tìm một điểm chung.</div>`,
            say: "Cách một, hai vector pháp rồi tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Tính vector pháp n của P và n phẩy của P phẩy, viết phương trình hai mặt, tính tích hữu hướng của n và n phẩy, rồi tìm một điểm chung. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`$$\vec n=\vec u\times\vec v=(2,1,-1)\times(1,4,1)$$<div class="step"><b class="n">1</b><span>Thành phần 1: $1\cdot1-(-1)\cdot4=1+4=5$</span></div><div class="step"><b class="n">2</b><span>Thành phần 2: $(-1)\cdot1-2\cdot1=-1-2=-3$</span></div><div class="step"><b class="n">3</b><span>Thành phần 3: $2\cdot4-1\cdot1=8-1=7$</span></div>`,
            say: "Tích hữu hướng u nhân v, với u là hai, một, trừ một và v là một, bốn, một. Thành phần thứ nhất: u hai nhân v ba trừ u ba nhân v hai, tức một nhân một trừ trừ một nhân bốn, bằng một cộng bốn, bằng năm. Thành phần thứ hai: u ba nhân v một trừ u một nhân v ba, tức trừ một nhân một trừ hai nhân một, bằng trừ ba. Thành phần thứ ba: u một nhân v hai trừ u hai nhân v một, tức hai nhân bốn trừ một nhân một, bằng bảy." },
          { html: R`$$\vec n=(5,-3,7)$$$$P:\ 5(x-1)-3(y+1)+7z=0\iff5x-3y+7z-8=0$$<div class="callout">Hằng số: $-5-3=-8$.</div>`,
            say: "Vector pháp của P là năm, trừ ba, bảy. Mặt P đi qua A một, trừ một, không nên phương trình là năm nhân x trừ một, trừ ba nhân y cộng một, cộng bảy z bằng không. Mở ngoặc: năm x trừ năm trừ ba y trừ ba cộng bảy z. Hằng số trừ năm trừ ba bằng trừ tám. Vậy P là năm x trừ ba y cộng bảy z trừ tám bằng không." },
          { html: R`$$\vec n'=\vec u'\times\vec v'=(0,2,-1)\times(1,-1,3)$$<div class="step"><b class="n">1</b><span>TP 1: $2\cdot3-(-1)(-1)=6-1=5$</span></div><div class="step"><b class="n">2</b><span>TP 2: $(-1)\cdot1-0\cdot3=-1$</span></div><div class="step"><b class="n">3</b><span>TP 3: $0\cdot(-1)-2\cdot1=-2$</span></div>`,
            say: "Tích hữu hướng u phẩy nhân v phẩy, với u phẩy là không, hai, trừ một và v phẩy là một, trừ một, ba. Thành phần một: hai nhân ba trừ trừ một nhân trừ một, bằng sáu trừ một, bằng năm. Thành phần hai: trừ một nhân một trừ không nhân ba, bằng trừ một. Thành phần ba: không nhân trừ một trừ hai nhân một, bằng trừ hai. Vector pháp n phẩy là năm, trừ một, trừ hai." },
          { html: R`$$P':\ 5(x-1)-(y-2)-2(z-1)=0\iff5x-y-2z-1=0$$<div class="callout">Hằng số: $-5+2+2=-1$. Dùng điểm $A'(1,2,1)$ của $P'$ — đừng dùng nhầm $A$.</div>`,
            say: "Mặt P phẩy đi qua A phẩy một, hai, một: năm nhân x trừ một, trừ y trừ hai, trừ hai nhân z trừ một, bằng không. Mở ngoặc: năm x trừ năm, trừ y cộng hai, trừ hai z cộng hai. Hằng số: trừ năm cộng hai cộng hai bằng trừ một. Vậy P phẩy là năm x trừ y trừ hai z trừ một bằng không. Lưu ý dùng điểm A phẩy, đừng nhầm sang A." },
          { html: R`$$\vec n\times\vec n'=(5,-3,7)\times(5,-1,-2)$$<div class="step"><b class="n">1</b><span>TP 1: $(-3)(-2)-7\cdot(-1)=6+7=13$</span></div><div class="step"><b class="n">2</b><span>TP 2: $7\cdot5-5\cdot(-2)=35+10=45$</span></div><div class="step"><b class="n">3</b><span>TP 3: $5\cdot(-1)-(-3)\cdot5=-5+15=10$</span></div>`,
            say: "Tích hữu hướng n nhân n phẩy. Thành phần một: trừ ba nhân trừ hai trừ bảy nhân trừ một, bằng sáu cộng bảy, bằng mười ba. Thành phần hai: bảy nhân năm trừ năm nhân trừ hai, bằng ba mươi lăm cộng mười, bằng bốn mươi lăm. Thành phần ba: năm nhân trừ một trừ trừ ba nhân năm, bằng trừ năm cộng mười lăm, bằng mười. Kết quả mười ba, bốn mươi lăm, mười." },
          { html: R`<div class="box sum"><span class="lbl">Ý 1 — chứng minh cắt nhau</span>$\vec n\times\vec n'=(13,45,10)\neq\vec O$ ⇒ $\vec n\nparallel\vec n'$ ⇒ $P,P'$ <b>cắt nhau</b> theo đường $D$ có chỉ phương $(13,45,10)$.<br>(Cũng thấy ngay: $5:5\neq-3:-1$.)</div>`,
            say: "Ý thứ nhất: tích hữu hướng bằng mười ba, bốn mươi lăm, mười, khác vector không, nên hai vector pháp không cùng phương. Theo bài toán một, hai mặt cắt nhau theo một đường thẳng D có chỉ phương mười ba, bốn mươi lăm, mười. Cũng có thể nhìn nhanh hơn: tỉ số hai thành phần đầu là năm trên năm bằng một, còn thành phần hai là trừ ba trên trừ một bằng ba, khác nhau, nên không tỉ lệ." },
          { html: R`<div class="step"><b class="n">1</b><span>Cho $z=0$: $\ 5x-3y=8$ và $5x-y=1$</span></div><div class="step"><b class="n">2</b><span>Trừ vế: $-2y=7\Rightarrow y=-\dfrac72$</span></div><div class="step"><b class="n">3</b><span>$5x=1+y=-\dfrac52\Rightarrow x=-\dfrac12$</span></div>`,
            say: "Ý thứ hai: tìm một điểm của D bằng cách cho z bằng không. Hai phương trình thành năm x trừ ba y bằng tám, và năm x trừ y bằng một. Trừ vế theo vế: trừ ba y trừ trừ y bằng trừ hai y, vế phải tám trừ một bằng bảy. Vậy y bằng trừ bảy phần hai. Từ phương trình hai, năm x bằng một cộng y, bằng một trừ bảy phần hai, bằng trừ năm phần hai. Suy ra x bằng trừ một phần hai." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>$D$ qua $\left(-\frac12,-\frac72,0\right)$, chỉ phương $(13,45,10)$.<br>Thử: $\ 5\cdot(-\frac12)-3\cdot(-\frac72)+0-8=-\frac52+\frac{21}2-8=0$ ✔; $\ 5\cdot(-\frac12)+\frac72-0-1=0$ ✔.</div>`,
            say: "Kết luận cách một: D đi qua điểm trừ một phần hai, trừ bảy phần hai, không, với chỉ phương mười ba, bốn mươi lăm, mười. Thử điểm vào P: trừ năm phần hai cộng hai mươi mốt phần hai trừ tám, bằng mười sáu phần hai trừ tám, bằng không. Thử vào P phẩy: trừ năm phần hai cộng bảy phần hai trừ một, bằng một trừ một, bằng không. Cách này khoảng sáu phút, dài nhưng rất nề nếp." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Thế tham số của mặt P vào mặt P phẩy", title: "Ra cả điểm và chỉ phương một lúc (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chỉ tính $\vec n'$. Điểm của $P$: $M=A+s\vec u+t\vec v$. Cho $\langle\vec n',\overrightarrow{A'M}\rangle=0$, rút $t$ theo $s$, thế lại.</div>`,
            say: "Cách hai, thế tham số của mặt P vào mặt P phẩy. Em hãy dừng video và thử làm theo cách này trước. Chỉ cần tính vector pháp n phẩy của P phẩy. Điểm của P có dạng M bằng A cộng s u cộng t v. Cho M thuộc P phẩy, tức tích vô hướng của n phẩy với A phẩy M bằng không, rút t theo s, rồi thế lại vào M.", wait: 90 },
          { html: R`<div class="callout">$\vec n'=(5,-1,-2)$ (đã tính ở Cách 1). $\ M\in P'\iff\langle\vec n',\overrightarrow{A'M}\rangle=0$, với $\overrightarrow{A'M}=\overrightarrow{A'A}+s\vec u+t\vec v$ và $\overrightarrow{A'A}=A-A'=(0,-3,-1)$.</div>`,
            say: "Vector pháp của P phẩy vẫn là năm, trừ một, trừ hai. Điểm M thuộc P phẩy khi và chỉ khi tích vô hướng của n phẩy với vector A phẩy M bằng không. Vector A phẩy M bằng vector A phẩy A cộng s u cộng t v. Vector A phẩy A bằng A trừ A phẩy, tức một trừ một, trừ một trừ hai, không trừ một, bằng không, trừ ba, trừ một." },
          { html: R`<div class="step"><b class="n">1</b><span>$\langle\vec n',A-A'\rangle=5\cdot0+(-1)(-3)+(-2)(-1)=3+2=5$</span></div><div class="step"><b class="n">2</b><span>$\langle\vec n',\vec u\rangle=5\cdot2-1\cdot1-2\cdot(-1)=10-1+2=11$</span></div><div class="step"><b class="n">3</b><span>$\langle\vec n',\vec v\rangle=5\cdot1-1\cdot4-2\cdot1=5-4-2=-1$</span></div>`,
            say: "Tách thành ba tích vô hướng nhờ tính tuyến tính. Thứ nhất: n phẩy với A trừ A phẩy bằng năm nhân không, cộng trừ một nhân trừ ba, cộng trừ hai nhân trừ một, bằng ba cộng hai, bằng năm. Thứ hai: n phẩy với u bằng mười trừ một cộng hai, bằng mười một. Thứ ba: n phẩy với v bằng năm trừ bốn trừ hai, bằng trừ một." },
          { html: R`$$5+11s-t=0\quad\Longrightarrow\quad t=5+11s$$<div class="callout">Một phương trình bậc nhất của $(s,t)$ với hệ số không đồng thời bằng 0 ⇒ tập nghiệm là <b>một đường</b> trong mặt $P$ ⇒ $P,P'$ cắt nhau theo đường thẳng (đã chứng minh ý 1).</div>`,
            say: "Cộng lại: năm cộng mười một s trừ t bằng không, suy ra t bằng năm cộng mười một s. Đây là điều kiện để điểm của P cũng thuộc P phẩy. Nhận xét hay: một phương trình bậc nhất theo hai tham số s và t mà hệ số không đồng thời bằng không, thì tập các cặp s, t là một đường thẳng. Nên giao của P và P phẩy là một đường thẳng, đồng thời chứng minh xong ý một mà không cần tích hữu hướng." },
          { html: R`$$M=A+(5+11s)\vec v+s\vec u=(A+5\vec v)+s(\vec u+11\vec v)$$<div class="step"><b class="n">1</b><span>$A+5\vec v=(1,-1,0)+(5,20,5)=(6,19,5)$</span></div><div class="step"><b class="n">2</b><span>$\vec u+11\vec v=(2,1,-1)+(11,44,11)=(13,45,10)$</span></div>`,
            say: "Thế t vào M: M bằng A cộng, năm cộng mười một s, nhân v, cộng s u. Gom lại: A cộng năm v, cộng s nhân, u cộng mười một v. Điểm cố định: A cộng năm v bằng một, trừ một, không, cộng năm, hai mươi, năm, bằng sáu, mười chín, năm. Vector chỉ phương: u cộng mười một v bằng hai, một, trừ một, cộng mười một, bốn mươi bốn, mười một, bằng mười ba, bốn mươi lăm, mười." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2</span>$D$: $(x,y,z)=(6,19,5)+s(13,45,10)$ — qua $(6,19,5)$, chỉ phương $(13,45,10)$.<br>Thử: $\ 5\cdot6-3\cdot19+7\cdot5-8=30-57+35-8=0$ ✔.</div>`,
            say: "Kết luận cách hai: D đi qua điểm sáu, mười chín, năm, chỉ phương mười ba, bốn mươi lăm, mười. Cùng chỉ phương với cách một, và điểm khác, vì đáp số không duy nhất. Thử điểm vào P: ba mươi trừ năm mươi bảy cộng ba mươi lăm trừ tám bằng không. Cách hai chỉ cần một vector pháp, một phương trình, nên ngắn hơn cách một khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Giải hệ hai phương trình, ẩn tự do", title: "Dùng Ch. II (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Từ $5x-3y+7z=8$ và $5x-y-2z=1$, coi $z$ là ẩn tự do, rút $x,y$ theo $z$, đọc chỉ phương.</div>`,
            say: "Cách ba, giải hệ hai phương trình với một ẩn tự do, chương hai. Em hãy dừng video và thử làm theo cách này trước. Từ hai phương trình của P và P phẩy, coi z là ẩn tự do, rút x và y theo z, rồi đọc chỉ phương từ hệ số của z.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$5x-3y=8-7z$</span></div><div class="step"><b class="n">2</b><span>$5x-y=1+2z$</span></div><div class="step"><b class="n">3</b><span>(1)$-$(2): $-2y=7-9z\Rightarrow y=\dfrac{9z-7}2$</span></div>`,
            say: "Chuyển các số hạng chứa z sang vế phải. Phương trình một: năm x trừ ba y bằng tám trừ bảy z. Phương trình hai: năm x trừ y bằng một cộng hai z. Trừ vế theo vế: trừ ba y cộng y bằng trừ hai y, vế phải tám trừ bảy z trừ một trừ hai z, bằng bảy trừ chín z. Vậy y bằng chín z trừ bảy, tất cả chia hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$5x=1+2z+y=1+2z+\dfrac{9z-7}2=\dfrac{13z-5}2$</span></div><div class="step"><b class="n">5</b><span>$x=\dfrac{13z-5}{10}$</span></div>`,
            say: "Từ phương trình hai, năm x bằng một cộng hai z cộng y. Thay y: một cộng hai z cộng chín z trừ bảy chia hai. Quy đồng mẫu hai: hai cộng bốn z cộng chín z trừ bảy, chia hai, bằng mười ba z trừ năm, chia hai. Chia cho năm: x bằng mười ba z trừ năm, chia mười." },
          { html: R`<div class="callout">$(x,y,z)=\left(-\dfrac12,-\dfrac72,0\right)+z\left(\dfrac{13}{10},\dfrac92,1\right)$. Nhân vector chỉ phương với $10$: $(13,45,10)$. Chọn $z=5$: $x=\frac{65-5}{10}=6$, $y=\frac{45-7}2=19$ ⇒ điểm $(6,19,5)$.</div>`,
            say: "Nghiệm viết dạng điểm cộng z nhân vector: điểm trừ một phần hai, trừ bảy phần hai, không, cộng z nhân mười ba phần mười, chín phần hai, một. Nhân vector chỉ phương với mười được mười ba, bốn mươi lăm, mười, cùng chỉ phương như hai cách trên. Chọn z bằng năm cho số nguyên: x bằng sáu mươi trừ năm chia mười, tức sáu, y bằng bốn mươi lăm trừ bảy chia hai, tức mười chín. Điểm sáu, mười chín, năm." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3</span>$D$ qua $(6,19,5)$, chỉ phương $(13,45,10)$. Hạng hệ $=2$ vì $\vec n\nparallel\vec n'$ — đây cũng là chỗ chứng minh “cắt nhau”. Cách này cần <b>cả hai</b> phương trình mặt (Cách 1 bước đầu) nên ≈ 5 phút.</div>`,
            say: "Kết luận cách ba: D đi qua điểm sáu, mười chín, năm với chỉ phương mười ba, bốn mươi lăm, mười. Hạng của hệ bằng hai vì hai vector pháp không cùng phương, đó cũng là lý do hai mặt cắt nhau. Nhược điểm của cách ba: vẫn phải tính cả hai vector pháp và viết cả hai phương trình như cách một, nên mất khoảng năm phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 hai pháp tuyến</td><td>Ch. I §3.6, §4.3</td><td>≈ 6 phút</td><td>Đề cần phương trình 2 mặt</td></tr><tr><td>2 thế tham số</td><td>Ch. I §4.2, §3.5</td><td>≈ 4 phút</td><td>🏆 chỉ hỏi giao tuyến</td></tr><tr><td>3 giải hệ</td><td>Ch. II §3.5</td><td>≈ 5 phút</td><td>Đã có phương trình 2 mặt</td></tr></table>`,
            say: "Bảng so sánh. Cách một, hai pháp tuyến rồi tích hữu hướng, khoảng sáu phút, nhưng cho cả phương trình hai mặt phẳng, hợp khi đề cần. Cách hai, thế tham số, khoảng bốn phút, nhanh nhất khi đề chỉ hỏi giao tuyến. Cách ba, giải hệ, khoảng năm phút, hợp khi đã có sẵn phương trình tổng quát của cả hai mặt." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b> nếu chỉ hỏi giao tuyến — một pháp tuyến, một phương trình, ra luôn $(6,19,5)$ và $(13,45,10)$. <b>Cách 1</b> nếu đề muốn cả phương trình hai mặt. Chứng minh “cắt nhau” chỉ cần $\vec n,\vec n'$ không tỉ lệ ($5:5\neq-3:-1$).</div>`,
            say: "Cho bài này: cách hai nhanh nhất, vì chỉ cần một vector pháp và một phương trình, ra luôn điểm sáu, mười chín, năm và chỉ phương mười ba, bốn mươi lăm, mười. Cách một dùng khi đề yêu cầu cả phương trình hai mặt phẳng. Còn chứng minh cắt nhau thì chỉ cần chỉ ra hai vector pháp không tỉ lệ, năm trên năm khác trừ ba trên trừ một." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Hai mặt cho <b>tham số</b> ⇒ thế tham số mặt này vào phương trình mặt kia (Cách 2). Hai mặt cho <b>phương trình</b> ⇒ $\vec n\times\vec n'$ + cho một ẩn bằng 0 (Cách 1). Đề thi thường hỏi cả hai dạng — luyện đổi qua lại.</div>`,
            say: "Quy tắc khi gặp bài tương tự. Nếu hai mặt cho dưới dạng tham số, thế tham số của mặt này vào phương trình của mặt kia, như cách hai. Nếu hai mặt cho bằng phương trình tổng quát, tính tích hữu hướng hai pháp tuyến cộng cho một ẩn bằng không để tìm điểm. Đề thi hay trộn lẫn hai dạng, nên em hãy luyện đổi qua lại giữa phương trình tổng quát và phương trình tham số." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử chỉ phương: 10 giây</span>$\langle(13,45,10),\vec n\rangle=65-135+70=0$ ✔<br>$\langle(13,45,10),\vec n'\rangle=65-45-20=0$ ✔</div>`,
            say: "Cách thử lại chỉ phương trong mười giây: chỉ phương của giao tuyến phải vuông góc với cả hai vector pháp. Tích vô hướng với n: mười ba nhân năm bằng sáu mươi lăm, bốn mươi lăm nhân trừ ba bằng trừ một trăm ba mươi lăm, mười nhân bảy bằng bảy mươi. Sáu mươi lăm trừ một trăm ba mươi lăm cộng bảy mươi bằng không. Với n phẩy: sáu mươi lăm trừ bốn mươi lăm trừ hai mươi bằng không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử điểm: 10 giây</span>$(6,19,5)$ vào $P$: $30-57+35-8=0$ ✔; vào $P'$: $30-19-10-1=0$ ✔. Nên dùng <b>cả hai</b> mặt để thử.</div>`,
            say: "Thử điểm: thay điểm sáu, mười chín, năm vào cả hai phương trình mặt. P: ba mươi trừ năm mươi bảy cộng ba mươi lăm trừ tám bằng không. P phẩy: ba mươi trừ mười chín trừ mười trừ một bằng không. Em nhớ thử vào cả hai mặt, vì điểm nằm trên một mặt mà không nằm trên mặt kia là lỗi thường gặp khi viết sai phương trình P phẩy." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo tính tích hữu hướng</span>“Che cột”: che cột 1 lấy định thức cấp 2 của hai cột còn lại; che cột 2 lấy định thức rồi <b>đổi dấu</b>; che cột 3 lấy định thức. Luôn kiểm $\langle\vec n,\vec u\rangle=0$: $5\cdot2-3\cdot1-7=0$ ✔.</div>`,
            say: "Mẹo tính tích hữu hướng không sai dấu: che cột. Che cột một, lấy định thức cấp hai của hai cột còn lại. Che cột hai, lấy định thức cấp hai rồi đổi dấu. Che cột ba, lấy định thức cấp hai. Sau khi tính xong, luôn kiểm tích vô hướng với một trong hai vector gốc phải bằng không. Ví dụ n với u: năm nhân hai trừ ba nhân một trừ bảy nhân một, bằng mười trừ ba trừ bảy, bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Viết phương trình $P'$ với điểm $A$ thay vì $A'$.<br>• Quên “$\vec n\times\vec n'\neq\vec O$” khi chứng minh cắt nhau.<br>• Cho ẩn bằng 0 mà hệ thành vô nghiệm (hai pháp tuyến cùng không thành phần): đổi ẩn khác.<br>• Cho rằng đáp số duy nhất: $\left(-\frac12,-\frac72,0\right)$ và $(6,19,5)$ đều đúng.</div>`,
            say: "Các bẫy hay gặp. Một: viết phương trình P phẩy mà lại dùng điểm A, vì hai điểm có tên giống nhau. Hai: chứng minh cắt nhau mà quên nói tích hữu hướng khác không. Ba: cho một ẩn bằng không mà hệ trở thành vô nghiệm, khi đó đổi sang ẩn khác. Bốn: tưởng đáp số duy nhất, điểm trừ một phần hai, trừ bảy phần hai, không và điểm sáu, mười chín, năm đều đúng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$P,P'$ cắt nhau theo $D$ qua $(6,19,5)$ (hoặc $\left(-\frac12,-\frac72,0\right)$), chỉ phương $(13,45,10)$.</div><div class="chips"><span class="chip c1">$\vec n=(5,-3,7)$</span><span class="chip c2">$\vec n'=(5,-1,-2)$</span><span class="chip c3">$\vec n\times\vec n'=(13,45,10)$</span></div>`,
            say: "Tóm tắt bài tám. Đáp số: hai mặt P và P phẩy cắt nhau theo đường thẳng D đi qua điểm sáu, mười chín, năm, hoặc điểm trừ một phần hai, trừ bảy phần hai, không, với chỉ phương mười ba, bốn mươi lăm, mười. Các vector trung gian: n bằng năm, trừ ba, bảy; n phẩy bằng năm, trừ một, trừ hai; tích hữu hướng bằng mười ba, bốn mươi lăm, mười." },
          { html: R`<div class="callout">🎯 Đề thi: cắt nhau ⇔ $\vec n\nparallel\vec n'$ · chỉ phương $=\vec n\times\vec n'$ · mặt cho tham số ⇒ <b>thế vào mặt kia</b> (nhanh) · thử chỉ phương $\perp\vec n,\vec n'$ và thử điểm vào cả hai mặt. Em hãy tự làm lại Bài 8 bằng Cách 2.</div>`,
            say: "Chiến lược thi: hai mặt cắt nhau khi và chỉ khi hai vector pháp không cùng phương. Chỉ phương của giao tuyến bằng tích hữu hướng hai pháp tuyến. Nếu mặt cho bằng tham số thì thế vào mặt kia cho nhanh. Cuối cùng thử chỉ phương vuông góc hai pháp tuyến và thử điểm vào cả hai mặt. Em hãy tự làm lại bài tám bằng cách hai, không nhìn video, rồi đối chiếu." }
        ]}
      ]}
    ]
  };
})();
