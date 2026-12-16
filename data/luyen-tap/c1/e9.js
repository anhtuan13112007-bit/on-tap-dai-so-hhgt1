/* Video giải bài — Chương 1, e9: Bài 9 — Giáo trình (cặp mặt phẳng song song chứa hai đường chéo nhau) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e9"] = {
    id: "g-e9", title: "Bài 9 — Cặp mặt phẳng song song chứa hai đường chéo nhau: tồn tại, duy nhất, khác nhau", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 9 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $D:\begin{cases}x=z-1\\y=2z+1\end{cases}$ và $D':\begin{cases}y=3x\\z=1\end{cases}$.<br>Chứng minh tồn tại <b>duy nhất</b> cặp mặt phẳng $(P,P')$ sao cho $D\subset P$, $D'\subset P'$, $P\parallel P'$. Lập phương trình cặp mặt phẳng đó.</div>`,
            say: "Chào em. Đây là video bài chín, chương một. Cho đường D: x bằng z trừ một, y bằng hai z cộng một. Và đường D phẩy: y bằng ba x, z bằng một. Chứng minh tồn tại duy nhất cặp mặt phẳng P, P phẩy sao cho D nằm trong P, D phẩy nằm trong P phẩy, và P song song với P phẩy. Rồi lập phương trình cặp mặt phẳng đó." },
          { html: R`<div class="chips"><span class="chip c1">Ý ① tồn tại</span><span class="chip c2">Ý ② duy nhất</span><span class="chip c3">Ý ③ $P\neq P'$ (hai mặt phân biệt)</span></div><div class="callout">Đề là bài <b>chứng minh + dựng</b>: phải viết đủ ba ý, rồi mới lập phương trình.</div>`,
            say: "Thầy gạch chân: đề yêu cầu nhiều hơn là chỉ tìm hai mặt phẳng. Ý một: tồn tại, tức là dựng ra được. Ý hai: duy nhất, tức là không còn cặp nào khác. Ý ba, ngầm trong từ song song: hai mặt phải khác nhau, vì nếu trùng thì chỉ là một mặt phẳng. Một bài giải tốt phải có đủ ba ý này, rồi mới lập phương trình. Quên ý thứ ba là mất điểm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9, loại C — cặp mặt phẳng song song chứa hai đường", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 9: giao các mặt phẳng</span><span class="chip c2">Loại C: cặp mặt song song</span><span class="chip c3">Hai đường chéo nhau</span></div>`,
            say: "Nhận diện. Đây là dạng chín, loại C: cặp mặt phẳng song song, mỗi mặt chứa một đường trong hai đường cho trước. Dấu hiệu nhận ra là cụm từ song song cộng với hai đường chéo nhau. Khi nghe cụm này, em phải nghĩ ngay: pháp tuyến chung vuông góc với cả hai chỉ phương, tức là tích hữu hướng của hai chỉ phương." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $\vec n=\vec v\times\vec v'$ — Ch. I</span><span class="chip c2">Cách 2: hệ $\vec n\perp\vec v,\vec v'$ — Ch. II, III</span><span class="chip c3">Cách 3: chùm mặt phẳng — NGOÀI giáo trình</span></div>`,
            say: "Bài này có ba cách. Cách một: pháp tuyến chung là tích hữu hướng của hai chỉ phương, chương một. Cách hai: giải hệ hai phương trình thuần nhất cho pháp tuyến, và dùng số chiều của không gian nghiệm để chứng minh tính duy nhất, chương hai và chương ba. Cách ba: dùng chùm mặt phẳng qua một đường. Em lưu ý, cách ba là kiến thức ngoài giáo trình, thầy sẽ nói rõ khi tới đó." },
          { html: R`<div class="box warn"><span class="lbl">Mục tiêu video</span>Viết đủ <b>3 ý</b> (tồn tại, duy nhất, $P\neq P'$) và biết ý ③ chính là điều kiện “hai đường chéo nhau”: tích hỗn hợp khác 0.</div>`,
            say: "Mục tiêu của video: một là viết đủ ba ý, tồn tại, duy nhất, hai mặt khác nhau. Hai là hiểu ý thứ ba chính là điều kiện hai đường chéo nhau, được kiểm bằng tích hỗn hợp khác không. Em hãy dừng video ở những chỗ thầy nhắc và tự làm trước, đặc biệt ở phần lập luận, vì phần này khó hơn phần tính." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Song song, tích hữu hướng, tích hỗn hợp, hệ thuần nhất, chùm mặt", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 — mặt phẳng chứa đường</span>Mặt phẳng có vector pháp $\vec n$ chứa đường $D$ (chỉ phương $\vec v$, qua $M$) $\iff\vec n\perp\vec v$ và $M\in P$. Hai mặt song song $\iff$ vector pháp cùng phương.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục bốn chấm hai. Mặt phẳng có vector pháp n chứa đường D, với D đi qua M và có chỉ phương v, khi và chỉ khi n vuông góc với v và M thuộc mặt phẳng. Hai mặt phẳng song song khi và chỉ khi hai vector pháp cùng phương. Hai điều kiện này là toàn bộ cơ sở của bài." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — tích hữu hướng</span>$\vec v\nparallel\vec v'$ ⇒ mọi vector vuông góc với cả $\vec v,\vec v'$ đều cùng phương với $\vec v\times\vec v'$.</div>`,
            say: "Lý thuyết thứ hai, chương một, mục ba chấm sáu. Nếu hai vector v và v phẩy không cùng phương, thì mọi vector vuông góc với cả hai đều cùng phương với tích hữu hướng v nhân v phẩy. Đây là mấu chốt của tính duy nhất: phương của pháp tuyến bị ép buộc, chỉ còn sai khác một hệ số nhân." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.7, §4.3 — hai đường chéo nhau</span>$D,D'$ chéo nhau $\iff\vec v\nparallel\vec v'$ và $(\vec v,\vec v',\overrightarrow{MM'})\neq0$.<br>Khi $(\vec v,\vec v',\overrightarrow{MM'})=0$: đồng phẳng (cắt hoặc song song) — hai mặt sẽ <b>trùng</b> hoặc không duy nhất.</div>`,
            say: "Lý thuyết thứ ba, chương một, mục ba chấm bảy và bốn chấm ba. Hai đường chéo nhau khi và chỉ khi hai chỉ phương không cùng phương và tích hỗn hợp của v, v phẩy, và vector M M phẩy khác không. Nếu tích hỗn hợp bằng không thì hai đường đồng phẳng, tức cắt nhau hoặc song song, và khi đó hai mặt hoặc trùng nhau, hoặc không duy nhất." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.5, Ch. III §2.6 — hệ thuần nhất và số chiều</span>Hệ thuần nhất $m$ phương trình, $3$ ẩn, hạng $r$ có không gian nghiệm số chiều $3-r$. Hạng $2$ ⇒ nghiệm là <b>một đường qua gốc</b>: $\vec n=\lambda\vec n_0$.</div>`,
            say: "Lý thuyết thứ tư, chương hai mục ba chấm năm và chương ba mục hai chấm sáu. Hệ thuần nhất ba ẩn có hạng r thì không gian nghiệm có số chiều bằng ba trừ r. Với hạng bằng hai, không gian nghiệm một chiều: mọi nghiệm đều là bội của một nghiệm cơ sở. Áp dụng vào pháp tuyến, nó nói pháp tuyến chỉ có một phương duy nhất." },
          { html: R`<div class="box warn"><span class="lbl">NGOÀI giáo trình — chùm mặt phẳng</span>Mặt phẳng chứa $D:\ \begin{cases}f_1=0\\f_2=0\end{cases}$ đều có dạng $\alpha f_1+\beta f_2=0$ ($\alpha,\beta$ không đồng thời $0$). Kiến thức phổ thông, <b>không có</b> trong giáo trình; dùng trong thi cần giải thích ngắn.</div>`,
            say: "Lý thuyết thứ năm, và em chú ý: đây là kiến thức ngoài giáo trình. Chùm mặt phẳng: nếu đường D là giao của hai mặt f một bằng không và f hai bằng không, thì mọi mặt phẳng chứa D đều có dạng anpha nhân f một cộng bêta nhân f hai bằng không, với anpha và bêta không đồng thời bằng không. Kiến thức này có ở chương trình phổ thông, nhưng giáo trình không dạy, nên khi dùng trong bài thi em nên giải thích ngắn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Pháp tuyến chung là tích hữu hướng hai chỉ phương", title: "Cách chuẩn của giáo trình (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt tham số, tìm $M,\vec v$ của $D$ và $M',\vec v'$ của $D'$. Tính $\vec n=\vec v\times\vec v'$, viết $P,P'$, kiểm tra $P\neq P'$.</div>`,
            say: "Cách một, pháp tuyến chung là tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Đặt tham số để tìm điểm và chỉ phương của D, của D phẩy. Tính n bằng v nhân v phẩy, viết phương trình hai mặt, và kiểm tra hai mặt khác nhau. Em đừng quên viết ý duy nhất. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$D$: đặt $z=t$ ⇒ $x=-1+t$, $y=1+2t$ ⇒ $M(-1,1,0)$, $\vec v=(1,2,1)$</span></div><div class="step"><b class="n">2</b><span>$D'$: đặt $x=t$ ⇒ $y=3t$, $z=1$ ⇒ $M'(0,0,1)$, $\vec v'=(1,3,0)$</span></div>`,
            say: "Đường D: đặt z bằng t thì x bằng trừ một cộng t, y bằng một cộng hai t. Điểm M ứng với t bằng không là trừ một, một, không, chỉ phương v bằng một, hai, một. Đường D phẩy: đặt x bằng t thì y bằng ba t và z luôn bằng một. Điểm M phẩy là không, không, một, chỉ phương v phẩy bằng một, ba, không. Chú ý z cố định nên thành phần thứ ba của v phẩy bằng không." },
          { html: R`$$\vec n=\vec v\times\vec v'=(1,2,1)\times(1,3,0)$$<div class="step"><b class="n">3</b><span>TP 1: $2\cdot0-1\cdot3=-3$</span></div><div class="step"><b class="n">4</b><span>TP 2: $1\cdot1-1\cdot0=1$</span></div><div class="step"><b class="n">5</b><span>TP 3: $1\cdot3-2\cdot1=1$</span></div>`,
            say: "Tích hữu hướng v nhân v phẩy. Thành phần một: v hai nhân v phẩy ba trừ v ba nhân v phẩy hai, tức hai nhân không trừ một nhân ba, bằng trừ ba. Thành phần hai: v ba nhân v phẩy một trừ v một nhân v phẩy ba, tức một nhân một trừ một nhân không, bằng một. Thành phần ba: v một nhân v phẩy hai trừ v hai nhân v phẩy một, tức một nhân ba trừ hai nhân một, bằng một. Vậy n bằng trừ ba, một, một." },
          { html: R`<div class="box sum"><span class="lbl">Ý ② duy nhất</span>Nếu $(P,P')$ thỏa đề thì pháp tuyến chung $\vec n_0\perp\vec v$ và $\perp\vec v'$. Vì $\vec v\nparallel\vec v'$ nên $\vec n_0\parallel\vec v\times\vec v'=(-3,1,1)$. Phương của pháp tuyến bị ép; $P$ phải qua $M$, $P'$ phải qua $M'$ ⇒ <b>chỉ có một cặp</b>.</div>`,
            say: "Ý thứ hai, tính duy nhất. Giả sử có một cặp mặt phẳng thỏa đề. Vì hai mặt song song nên chúng có chung một vector pháp, gọi là n. Vì D nằm trong P nên n vuông góc với v. Vì D phẩy nằm trong P phẩy nên n vuông góc với v phẩy. Hai chỉ phương không cùng phương, nên n phải cùng phương với vector trừ ba, một, một. Mặt P phải qua M, mặt P phẩy phải qua M phẩy, nên hai mặt hoàn toàn xác định. Chỉ có một cặp" },
          { html: R`<div class="step"><b class="n">6</b><span>$P$ qua $M(-1,1,0)$: $-3(x+1)+(y-1)+z=0\iff3x-y-z+4=0$</span></div><div class="callout">Hằng số: $-3-1=-4$, đổi dấu cả phương trình.</div>`,
            say: "Lập mặt P: qua M trừ một, một, không, pháp tuyến trừ ba, một, một. Phương trình: trừ ba nhân x cộng một, cộng y trừ một, cộng z bằng không. Mở ngoặc: trừ ba x trừ ba, cộng y trừ một, cộng z. Hằng số trừ ba trừ một bằng trừ bốn. Ta được trừ ba x cộng y cộng z trừ bốn bằng không. Nhân cả hai vế với trừ một: ba x trừ y trừ z cộng bốn bằng không." },
          { html: R`<div class="step"><b class="n">7</b><span>$P'$ qua $M'(0,0,1)$: $-3x+y+(z-1)=0\iff3x-y-z+1=0$</span></div><div class="callout">Hằng số: $-1$ ⇒ đổi dấu thành $+1$.</div>`,
            say: "Lập mặt P phẩy: qua M phẩy không, không, một, cùng pháp tuyến. Phương trình: trừ ba x cộng y cộng z trừ một bằng không. Nhân với trừ một: ba x trừ y trừ z cộng một bằng không. Hai mặt có hệ số x, y, z bằng nhau nên song song, và hằng số khác nhau là bốn với một." },
          { html: R`<div class="box sum"><span class="lbl">Ý ① tồn tại và Ý ③ $P\neq P'$</span>$P\ni M$, $\vec n\perp\vec v$ ⇒ $D\subset P$. $P'\ni M'$, $\vec n\perp\vec v'$ ⇒ $D'\subset P'$. $P\parallel P'$ (cùng $\vec n$).<br>$P\neq P'$: $4\neq1$, tương đương $(\vec v,\vec v',\overrightarrow{MM'})=\langle\vec n,\overrightarrow{MM'}\rangle=\langle(-3,1,1),(1,-1,1)\rangle=-3\neq0$.</div>`,
            say: "Ý thứ nhất, tồn tại: mặt P đi qua M và có pháp tuyến vuông góc với v nên chứa D. Mặt P phẩy đi qua M phẩy và có pháp tuyến vuông góc v phẩy nên chứa D phẩy. Hai mặt có chung pháp tuyến nên song song. Ý thứ ba, khác nhau: hằng số bốn khác một. Tương đương, tích hỗn hợp bằng tích vô hướng của n với M M phẩy, M M phẩy bằng một, trừ một, một. Trừ ba nhân một, cộng một nhân trừ một, cộng một nhân một, bằng trừ ba, khác không." },
          { html: R`<div class="callout">Kết luận Cách 1: $P: 3x-y-z+4=0$, $\ P': 3x-y-z+1=0$ — đủ 3 ý. ≈ 5 phút. Phần mất điểm nhất là <b>lập luận</b>, không phải phép tính.</div>`,
            say: "Kết luận cách một: P là ba x trừ y trừ z cộng bốn bằng không, P phẩy là ba x trừ y trừ z cộng một bằng không, và đủ cả ba ý. Cách này mất khoảng năm phút. Em để ý, phần dễ mất điểm nhất không phải là phép tính, mà là phần lập luận tồn tại và duy nhất, nhiều bạn chỉ tính ra hai phương trình rồi dừng." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Giải hệ pháp tuyến vuông góc hai chỉ phương", title: "Duy nhất nhờ số chiều không gian nghiệm (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $\vec n=(A,B,C)$. Viết $\langle\vec n,\vec v\rangle=0$, $\langle\vec n,\vec v'\rangle=0$, giải hệ thuần nhất, nêu số chiều không gian nghiệm.</div>`,
            say: "Cách hai, giải hệ để tìm pháp tuyến, chương hai và chương ba. Em hãy dừng video và thử làm theo cách này trước. Gọi pháp tuyến chung là A, B, C. Viết hai điều kiện vuông góc với v và v phẩy, giải hệ thuần nhất, và nói số chiều của không gian nghiệm. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\langle\vec n,\vec v\rangle=A+2B+C=0$</span></div><div class="step"><b class="n">2</b><span>$\langle\vec n,\vec v'\rangle=A+3B+0\cdot C=0$</span></div>`,
            say: "Điều kiện thứ nhất: tích vô hướng của n với v bằng một nhân A cộng hai nhân B cộng một nhân C, bằng không. Điều kiện thứ hai: tích vô hướng của n với v phẩy bằng A cộng ba B cộng không nhân C, tức A cộng ba B bằng không. Đó là hệ thuần nhất hai phương trình ba ẩn A, B, C." },
          { html: R`<div class="step"><b class="n">3</b><span>Từ (2): $A=-3B$</span></div><div class="step"><b class="n">4</b><span>Thế vào (1): $-3B+2B+C=0\Rightarrow C=B$</span></div><div class="callout">$\vec n=(-3B,\ B,\ B)=B\,(-3,1,1)$.</div>`,
            say: "Từ phương trình hai: A bằng trừ ba B. Thế vào phương trình một: trừ ba B cộng hai B cộng C bằng không, trừ B cộng C bằng không, suy ra C bằng B. Vậy n bằng trừ ba B, B, B, tức B nhân trừ ba, một, một. Mọi nghiệm đều là bội của vector trừ ba, một, một, giống hệt cách một." },
          { html: R`<div class="box sum"><span class="lbl">Ý ② duy nhất — bằng số chiều (Ch. III §2.6)</span>Hệ có hạng $2$ (hai dòng $(1,2,1)$, $(1,3,0)$ không tỉ lệ), $3$ ẩn ⇒ không gian nghiệm có số chiều $3-2=1$ ⇒ $\vec n$ chỉ có <b>một phương</b>. Mỗi mặt lại phải qua một điểm cho trước ⇒ duy nhất.</div>`,
            say: "Đây là phần lập luận duy nhất bằng ngôn ngữ chương ba. Hệ có hai phương trình, hai dòng hệ số một, hai, một và một, ba, không không tỉ lệ nên hạng bằng hai. Ba ẩn trừ hạng hai bằng một, nên không gian nghiệm một chiều. Pháp tuyến chỉ có một phương duy nhất. Mỗi mặt lại bị buộc qua một điểm cho trước, nên cặp mặt phẳng duy nhất." },
          { html: R`<div class="step"><b class="n">5</b><span>Chọn $B=1$: $\vec n=(-3,1,1)$</span></div><div class="step"><b class="n">6</b><span>$P$ qua $M$, $P'$ qua $M'$ ⇒ $3x-y-z+4=0$ và $3x-y-z+1=0$</span></div><div class="callout">Ý ③ như Cách 1: $4\neq1$, hay tích hỗn hợp $-3\neq0$.</div>`,
            say: "Chọn B bằng một thì pháp tuyến là trừ ba, một, một. Viết phương trình hai mặt qua M và M phẩy như cách một, được ba x trừ y trừ z cộng bốn bằng không và ba x trừ y trừ z cộng một bằng không. Ý thứ ba làm giống cách một: hằng số bốn khác một, hoặc tích hỗn hợp bằng trừ ba khác không. Cách hai khoảng bốn phút, thêm bước giải hệ so với cách một nhưng lập luận duy nhất rất gọn." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Chùm mặt phẳng (ngoài giáo trình)", title: "Kiến thức phổ thông, không có trong giáo trình (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Lưu ý</span>Cách này dùng <b>chùm mặt phẳng</b> — <b>không thuộc giáo trình</b> môn này. Nếu đề thi theo giáo trình, ưu tiên Cách 1 hoặc 2.</div>`,
            say: "Cách ba, chùm mặt phẳng qua một đường. Thầy nhắc lại để em nhớ: đây là kiến thức ngoài giáo trình, em đã học ở phổ thông. Nếu đề thi bám giáo trình thì hãy ưu tiên cách một hoặc cách hai. Cách ba vẫn rất hay vì nó cho thấy cùng một bài có thể nhìn từ góc độ khác, em có thể dùng để kiểm lại." },
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $D$ thành hai phương trình, lập $\alpha f_1+\beta f_2=0$, ép pháp tuyến $\perp\vec v'$ để tìm $\alpha:\beta$.</div>`,
            say: "Em hãy dừng video và thử làm theo cách này trước. Viết D thành hai phương trình f một bằng không và f hai bằng không. Lập mặt phẳng chứa D dạng anpha f một cộng bêta f hai bằng không, rồi ép vector pháp vuông góc với v phẩy để tìm tỉ số anpha trên bêta.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$D$: $f_1=x-z+1=0$, $\ f_2=y-2z-1=0$</span></div><div class="step"><b class="n">2</b><span>$P:\ \alpha(x-z+1)+\beta(y-2z-1)=0$ ⇒ $\vec n=(\alpha,\ \beta,\ -\alpha-2\beta)$</span></div>`,
            say: "Viết D thành hai phương trình: f một là x trừ z cộng một bằng không, từ x bằng z trừ một. F hai là y trừ hai z trừ một bằng không, từ y bằng hai z cộng một. Mặt phẳng chứa D có dạng anpha nhân f một cộng bêta nhân f hai. Hệ số của x là anpha. Hệ số của y là bêta. Hệ số của z là trừ anpha trừ hai bêta. Đó là vector pháp n." },
          { html: R`<div class="step"><b class="n">3</b><span>$\vec n\perp\vec v'=(1,3,0)$: $\ \alpha+3\beta=0$</span></div><div class="step"><b class="n">4</b><span>Chọn $\alpha=-3$, $\beta=1$: $\ -3(x-z+1)+(y-2z-1)=0$</span></div><div class="step"><b class="n">5</b><span>Mở: $-3x+3z-3+y-2z-1=-3x+y+z-4$ ⇒ $P:\ 3x-y-z+4=0$</span></div>`,
            say: "Điều kiện n vuông góc với v phẩy bằng một, ba, không: anpha nhân một cộng bêta nhân ba cộng không, bằng không, tức anpha cộng ba bêta bằng không. Chọn anpha bằng trừ ba, bêta bằng một. Mở phương trình: trừ ba x cộng ba z trừ ba, cộng y trừ hai z trừ một. Gom lại: trừ ba x cộng y cộng z trừ bốn. Đổi dấu: ba x trừ y trừ z cộng bốn bằng không. Đúng mặt P ở cách một." },
          { html: R`<div class="step"><b class="n">6</b><span>$D'$: $3x-y=0$, $z-1=0$ ⇒ $P':\ (3x-y)+\gamma(z-1)=0$, $\ \vec n=(3,-1,\gamma)$</span></div><div class="step"><b class="n">7</b><span>$\vec n\perp\vec v=(1,2,1)$: $3-2+\gamma=0\Rightarrow\gamma=-1$</span></div><div class="step"><b class="n">8</b><span>$P':\ 3x-y-(z-1)=0\iff3x-y-z+1=0$</span></div>`,
            say: "Làm tương tự cho D phẩy. D phẩy là y bằng ba x, tức ba x trừ y bằng không, và z trừ một bằng không. Mặt chứa D phẩy: ba x trừ y, cộng gamma nhân z trừ một, bằng không, với pháp tuyến ba, trừ một, gamma. Vuông góc với v bằng một, hai, một: ba trừ hai cộng gamma bằng không, nên gamma bằng trừ một. Phương trình: ba x trừ y trừ z cộng một bằng không. Khớp với cách một." },
          { html: R`<div class="callout">Kết luận Cách 3: cùng $P: 3x-y-z+4=0$, $P': 3x-y-z+1=0$. Hai pháp tuyến $(3,-1,-1)$ giống nhau — <b>tự động song song</b>, nhưng Ý ② ta phải lập luận riêng (vì chùm cho mọi mặt chứa $D$, chỉ một mặt thỏa $\perp\vec v'$).</div>`,
            say: "Kết luận cách ba: cùng hai mặt như cách một, và hai pháp tuyến giống nhau là một kết quả đẹp chứ không phải ngẫu nhiên. Tuy vậy, cách ba không tự động cho em ý duy nhất, em phải lập luận thêm: trong chùm mặt chứa D, chỉ có đúng một mặt có pháp tuyến vuông góc v phẩy vì phương trình anpha cộng ba bêta bằng không chỉ cho một tỉ số. Ba ý vẫn phải viết đầy đủ." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 $\vec v\times\vec v'$</td><td>Ch. I §3.6, §3.7</td><td>≈ 5 phút</td><td>🏆 mặc định</td></tr><tr><td>2 hệ $\perp$</td><td>Ch. II, Ch. III §2.6</td><td>≈ 4 phút</td><td>Quên tích hữu hướng</td></tr><tr><td>3 chùm mặt</td><td>Ngoài giáo trình</td><td>≈ 4 phút</td><td>Chỉ để kiểm lại</td></tr></table>`,
            say: "Bảng so sánh. Cách một, tích hữu hướng, khoảng năm phút, cách mặc định và đúng giáo trình. Cách hai, giải hệ vuông góc, khoảng bốn phút, hợp khi em quên công thức tích hữu hướng, và lập luận duy nhất rất gọn. Cách ba, chùm mặt phẳng, khoảng bốn phút nhưng là kiến thức ngoài giáo trình, chỉ nên dùng để kiểm lại." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>, viết đủ 3 ý: <b>duy nhất</b> (pháp tuyến buộc cùng phương $\vec v\times\vec v'$), <b>tồn tại</b> (hai mặt dựng được), <b>khác nhau</b> ($4\neq1$, tức hai đường chéo nhau). Quên ý thứ ba là mất điểm.</div>`,
            say: "Cho bài này, thầy chọn cách một và viết đủ ba ý. Duy nhất: pháp tuyến buộc cùng phương với tích hữu hướng hai chỉ phương. Tồn tại: hai mặt dựng được. Khác nhau: hằng số bốn khác một, tức hai đường chéo nhau. Quên ý thứ ba là mất điểm, và rất nhiều bạn đã quên. Cách một cũng dễ trình bày nhất vì mỗi ý ứng với một dòng." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>“Hai mặt song song, mỗi mặt chứa một đường” ⇒ $\vec n=\vec v\times\vec v'$ + kiểm tích hỗn hợp $\neq0$. Hai đường <b>cắt nhau</b> ⇒ chỉ một mặt chứa cả hai. Hai đường <b>song song</b> ⇒ $\vec v\times\vec v'=\vec O$, vô số cặp.</div>`,
            say: "Quy tắc khi gặp bài tương tự: hai mặt song song, mỗi mặt chứa một đường, thì pháp tuyến là tích hữu hướng hai chỉ phương, và nhớ kiểm tích hỗn hợp khác không. Nếu hai đường cắt nhau thì chỉ có một mặt phẳng chứa cả hai, hai mặt trùng nhau. Nếu hai đường song song thì tích hữu hướng bằng vector không, có vô số cặp mặt phẳng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây</span>$M(-1,1,0)\in P$: $-3-1-0+4=0$ ✔<br>$M'(0,0,1)\in P'$: $0-0-1+1=0$ ✔<br>$\langle\vec n,\vec v\rangle=-3+2+1=0$ ✔; $\ \langle\vec n,\vec v'\rangle=-3+3+0=0$ ✔</div>`,
            say: "Cách thử lại trong mười lăm giây. Điểm M trừ một, một, không vào P: trừ ba trừ một trừ không cộng bốn bằng không. Điểm M phẩy không, không, một vào P phẩy: không trừ không trừ một cộng một bằng không. Pháp tuyến trừ ba, một, một với v một, hai, một: trừ ba cộng hai cộng một bằng không. Với v phẩy một, ba, không: trừ ba cộng ba bằng không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử điểm thứ hai</span>Lấy $t=1$ trên $D$: $(0,3,1)$ ⇒ $0-3-1+4=0$ ✔ vào $P$. Trên $D'$, $t=1$: $(1,3,1)$ ⇒ $3-3-1+1=0$ ✔ vào $P'$.</div>`,
            say: "Thử thêm một điểm nữa trên mỗi đường để chắc chắn. Trên D, lấy t bằng một ra điểm không, ba, một. Thay vào P: không trừ ba trừ một cộng bốn bằng không. Trên D phẩy, lấy t bằng một ra điểm một, ba, một. Thay vào P phẩy: ba trừ ba trừ một cộng một bằng không. Hai điểm phụ này kiểm luôn phần chứa cả đường chứ không chỉ chứa một điểm." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử chéo bằng khoảng cách</span>$d(P,P')=\dfrac{|4-1|}{\sqrt{11}}=\dfrac3{\sqrt{11}}$ và $d(D,D')=\dfrac{|(\vec v,\vec v',\overrightarrow{MM'})|}{\|\vec v\times\vec v'\|}=\dfrac3{\sqrt{11}}$ — trùng nhau ✔.</div>`,
            say: "Thử chéo bằng khoảng cách. Khoảng cách giữa hai mặt song song bằng giá trị tuyệt đối của hiệu hằng số, bốn trừ một bằng ba, chia căn của chín cộng một cộng một, tức căn mười một. Khoảng cách giữa hai đường chéo nhau bằng giá trị tuyệt đối tích hỗn hợp, ba, chia độ dài tích hữu hướng, căn mười một. Hai kết quả trùng nhau, ba trên căn mười một, vì hai mặt này chính là hai mặt kẹp hai đường." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chỉ tính ra $P,P'$ mà không lập luận <b>duy nhất</b> và <b>$P\neq P'$</b>.<br>• Dùng $\vec n=\vec v\times\vec v'$ khi $D,D'$ cắt nhau (hai mặt trùng).<br>• Lấy sai điểm của $D'$ vì $z=1$ cố định ⇒ $\vec v'=(1,3,0)$, không phải $(1,3,1)$.<br>• Sai dấu hằng số khi mở ngoặc.</div>`,
            say: "Các bẫy hay gặp. Một: chỉ tính ra hai mặt mà bỏ ý duy nhất và ý hai mặt khác nhau. Hai: dùng tích hữu hướng khi hai đường cắt nhau, khi đó hai mặt trùng. Ba: sai chỉ phương của D phẩy, vì z bằng một cố định nên thành phần thứ ba bằng không, v phẩy là một, ba, không, không phải một, ba, một. Bốn: sai dấu hằng số khi mở ngoặc, nên luôn thử điểm vào phương trình." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 9", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$P: 3x-y-z+4=0$, $\ P': 3x-y-z+1=0$ (duy nhất, $P\parallel P'$, $P\neq P'$).</div><div class="chips"><span class="chip c1">$\vec v=(1,2,1)$, $\vec v'=(1,3,0)$</span><span class="chip c2">$\vec n=(-3,1,1)$</span><span class="chip c3">$(\vec v,\vec v',\overrightarrow{MM'})=-3\neq0$</span></div>`,
            say: "Tóm tắt bài chín. Đáp số: P là ba x trừ y trừ z cộng bốn bằng không, P phẩy là ba x trừ y trừ z cộng một bằng không. Cặp này duy nhất, hai mặt song song, và khác nhau. Các số cần nhớ: chỉ phương v bằng một, hai, một; v phẩy bằng một, ba, không; pháp tuyến trừ ba, một, một; tích hỗn hợp bằng trừ ba, khác không, nên hai đường chéo nhau." },
          { html: R`<div class="callout">🎯 Đề thi: viết đủ <b>3 ý</b> — duy nhất ($\vec n\parallel\vec v\times\vec v'$), tồn tại, $P\neq P'$ (tích hỗn hợp $\neq0$) · thử điểm và pháp tuyến · chùm mặt là kiến thức NGOÀI giáo trình. Em hãy tự làm lại không nhìn video.</div>`,
            say: "Chiến lược thi: viết đủ ba ý, duy nhất bằng pháp tuyến cùng phương với tích hữu hướng hai chỉ phương, tồn tại bằng cách dựng hai mặt, và hai mặt khác nhau bằng tích hỗn hợp khác không. Thử lại điểm và pháp tuyến. Nhớ chùm mặt phẳng là kiến thức ngoài giáo trình. Em hãy tự làm lại bài chín không nhìn video, rồi đối chiếu hai phương trình ba x trừ y trừ z cộng bốn và cộng một." }
        ]}
      ]}
    ]
  };
})();
