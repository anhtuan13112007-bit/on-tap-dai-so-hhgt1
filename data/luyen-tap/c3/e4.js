/* Video giải bài — Chương 3, e4: Bài 4 — Giáo trình (không gian dãy số, dãy hội tụ, dãy bị chặn) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e4"] = {
    id: "g-e4", title: "Bài 4 — không gian các dãy số: dãy hội tụ và dãy bị chặn là không gian con", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 4 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $S=\{u=(u_n)_{n\in\mathbb N}:u_n\in\mathbb R\}$ với $(u_n)+(v_n)=(u_n+v_n)$, $\ \alpha(u_n)=(\alpha u_n)$. Kiểm chứng $S$ là không gian vector trên $\mathbb R$. Tập nào là không gian con:<br>a) các dãy số hội tụ. b) các dãy số bị chặn.</div>`,
            say: "Chào em. Đây là video của bài bốn chương ba. Cho tập S các dãy số thực, với phép cộng theo từng số hạng và phép nhân với số theo từng số hạng. Phần đầu: kiểm chứng S là không gian vector trên tập số thực. Phần sau: tập các dãy hội tụ, ý a, và tập các dãy bị chặn, ý b, tập nào là không gian con." },
          { html: R`<div class="chips"><span class="chip c1">Phần đầu: đã làm ở dạng 1</span><span class="chip c2">a) dãy hội tụ</span><span class="chip c3">b) dãy bị chặn</span></div><div class="callout">Đáp số để đối chiếu: $S$ là không gian vector; <b>cả a) và b) đều là không gian con</b>.</div>`,
            say: "Thầy gạch chân dữ kiện. Phần đầu trùng với ví dụ mẫu của dạng một, thầy đã viết đủ tám tiên đề ở video đó, nên ở đây chỉ nhắc nhanh. Phần chính của video là hai ý a và b, cùng các biến thể hay ra thi. Đáp số để em đối chiếu: S là không gian vector, và cả hai tập, dãy hội tụ và dãy bị chặn, đều là không gian con." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1, dạng 2 và bốn cách", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Phần đầu ⇒ Dạng 1</span><span class="chip c2">a), b) ⇒ Dạng 2</span></div><div class="chips"><span class="chip c1">Cách 1: 8 tiên đề từng số hạng</span><span class="chip c2">Cách 2: $S=F(\mathbb N,\mathbb R)$</span></div><div class="chips"><span class="chip c3">Cách 3: gộp $\alpha u+\beta v$ + giới hạn</span><span class="chip c4">Cách 4: kiểm riêng 3 điều kiện</span></div>`,
            say: "Nhận diện. Phần đầu thuộc dạng một, kiểm tám tiên đề. Hai ý a, b thuộc dạng hai, kiểm không gian con. Có bốn cách. Cách một: kiểm tiên đề theo từng số hạng. Cách hai: nhận ra S là không gian hàm từ N vào R. Cách ba: tiêu chuẩn gộp, dùng tính chất của giới hạn và bất đẳng thức tam giác. Cách bốn: kiểm riêng ba điều kiện, tức vector không, cộng, và nhân số." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhìn nhanh</span>Điều kiện “<b>tồn tại giới hạn / bị chặn</b>” ⇒ giữ qua tổ hợp tuyến tính ⇒ thường <b>là</b> không gian con. Điều kiện “giới hạn $=1$”, “dãy dương” ⇒ <b>không</b>.</div>`,
            say: "Dấu hiệu nhìn nhanh. Điều kiện kiểu có giới hạn hữu hạn, hay bị chặn, được giữ nguyên khi lấy tổ hợp tuyến tính, nên thường là không gian con. Điều kiện kiểu giới hạn bằng một, hay dãy dương, thì thường không. Đề hay đổi điều kiện một chút để hỏi lại, nên cuối video thầy sẽ xét ba biến thể: dãy hội tụ về không, hội tụ về một, và dãy dương." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Mục 1.1, 1.2 và tính chất của dãy số", scenes: [
        { title: "Nhắc nhanh lý thuyết", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.1, §1.2</span>• Không gian vector: 8 tiên đề; $S=F(\mathbb N,\mathbb R)$, $O=(0,0,\dots)$, $-u=(-u_n)$.<br>• $W\subset V$ là không gian con $\iff\alpha x+\beta y\in W$ với mọi $x,y\in W$, $\alpha,\beta\in K$. Nhận xét: $O\in W$.</div>`,
            say: "Nhắc nhanh lý thuyết. Thứ nhất, mục một chấm một: tám tiên đề, S là không gian hàm từ N vào R, vector không là dãy không, vector đối của u là dãy trừ u n. Thứ hai, mục một chấm hai: tập con W là không gian con khi và chỉ khi với mọi x, y thuộc W và mọi số an-pha, bê-ta, tổ hợp an-pha x cộng bê-ta y vẫn thuộc W. Nhận xét: mọi không gian con đều chứa vector không." },
          { html: R`<div class="box thm"><span class="lbl">Giải tích lớp 11 — giới hạn dãy số</span>$u_n\to a$, $v_n\to b$ ⇒ $\alpha u_n+\beta v_n\to\alpha a+\beta b$.<br>Bị chặn: $|u_n|\le M\ \forall n$; bất đẳng thức tam giác $|a+b|\le|a|+|b|$.</div>`,
            say: "Thứ ba, hai kiến thức giải tích dùng cho hai ý. Về giới hạn: nếu u n tiến đến a, v n tiến đến b, thì an-pha u n cộng bê-ta v n tiến đến an-pha a cộng bê-ta b. Về dãy bị chặn: dãy u bị chặn nếu tồn tại một số M sao cho trị tuyệt đối u n nhỏ hơn hoặc bằng M với mọi n. Ta cũng dùng bất đẳng thức tam giác: trị tuyệt đối của tổng nhỏ hơn hoặc bằng tổng các trị tuyệt đối." }
        ]}
      ]},

      /* ================= PHẦN ĐẦU — CÁCH 1 ================= */
      { sec: "Phần đầu — Cách 1: kiểm theo từng số hạng", title: "Nhắc nhanh, đã làm kỹ ở dạng 1 (≈ 2 phút)", scenes: [
        { title: "Giải gọn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết gọn: đóng; (V1)–(V8) tại số hạng thứ $n$; $O$, $-u$. (Xem video Dạng 1 để có bản đủ 8 tiên đề.)</div>`,
            say: "Phần đầu, cách một, thầy làm gọn vì đã viết đủ tám tiên đề ở video dạng một. Em hãy dừng video và thử viết gọn: một câu chung cho tám tiên đề theo từng số hạng, cộng với vector không và vector đối. Nếu chưa nhớ, em xem lại video dạng một. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Đóng:</b> $u_n+v_n$, $\alpha u_n\in\mathbb R$ ⇒ $u+v$, $\alpha u\in S$.</span></div><div class="step"><b class="n">2</b><span>(V1)–(V8) đúng ở số hạng thứ $n$ với mọi $n$ (tính chất của $\mathbb R$).</span></div>`,
            say: "Bước một, tính đóng: số hạng u n cộng v n và an-pha u n là số thực, nên tổng và bội của dãy vẫn là dãy số thực, thuộc S. Bước hai: mỗi tiên đề, xét ở số hạng thứ n, là một tính chất đã biết của số thực, như giao hoán, kết hợp, phân phối. Điều này đúng với mọi n nên hai dãy ở hai vế bằng nhau." },
          { html: R`<div class="step"><b class="n">3</b><span>$O=(0,0,\dots)$: $u_n+0=u_n$.</span></div><div class="step"><b class="n">4</b><span>$-u=(-u_n)$: $u_n+(-u_n)=0$.</span></div><div class="callout">Vậy $S$ là không gian vector trên $\mathbb R$ (viết đủ 8 tiên đề: xem video Dạng 1).</div>`,
            say: "Bước ba: vector không là dãy không, không, không, vì số hạng thứ n của u cộng O là u n cộng không bằng u n. Bước bốn: vector đối của u là dãy trừ u n, vì u n cộng trừ u n bằng không, tức dãy O. Vậy S là không gian vector trên tập số thực. Em nhớ ở bài thi viết một câu chung cho tám tiên đề như vậy và kèm hai công thức vector không và vector đối là đủ." }
        ]}
      ]},

      /* ================= PHẦN ĐẦU — CÁCH 2 ================= */
      { sec: "Phần đầu — Cách 2: mô hình không gian hàm", title: "Dãy số là hàm từ N vào R (≈ 1 phút)", scenes: [
        { title: "Giải gọn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dãy $(u_n)$ là hàm $n\mapsto u_n$ trên $\mathbb N$. Phép toán của đề trùng với phép toán nào?</div>`,
            say: "Cách hai cho phần đầu. Em hãy dừng video và thử làm theo cách này trước. Dãy u n chính là hàm từ N vào R, đặt n tương ứng với u n. Hãy so sánh phép cộng dãy, phép nhân dãy với số, với phép toán trên không gian hàm. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$(u+v)(n)=u(n)+v(n)=u_n+v_n$; $\ (\alpha u)(n)=\alpha u_n$.</span></div>Trùng phép toán “theo từng điểm” của $F(\mathbb N,\mathbb R)$, là không gian vector như Bài 1 (§1.1).`,
            say: "Tổng hai hàm tại điểm n là u n cộng v n, bội của hàm tại n là an-pha u n. Đây đúng là hai phép toán của đề. Vậy S chính là không gian hàm các hàm từ N vào R, và nó là không gian vector, như ở bài một. Cách này chỉ khoảng một phút, nhưng em phải viết rõ hai dòng đối chiếu phép toán để người chấm thấy lập luận." }
        ]}
      ]},

      /* ================= Ý a) CÁCH 3 ================= */
      { sec: "Ý a) — Cách 3: tiêu chuẩn gộp + giới hạn", title: "Dãy hội tụ (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý a</span>$W_1=\{\text{dãy hội tụ}\}$. Lấy $u_n\to a$, $v_n\to b$. Tổ hợp $\alpha u+\beta v$ có hội tụ không, về đâu?</div>`,
            say: "Ý a, dãy hội tụ, cách ba: tiêu chuẩn gộp kết hợp tính chất của giới hạn. Em hãy dừng video và thử làm theo cách này trước. Lấy u n tiến đến a, v n tiến đến b. Xét dãy an-pha u n cộng bê-ta v n, nó có hội tụ không, và giới hạn bằng bao nhiêu? Nhớ kiểm cả dãy không có thuộc tập không. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Dãy $O=(0,0,\dots)$ hội tụ về $0$ ⇒ $O\in W_1$, $W_1\neq\varnothing$.</span></div>`,
            say: "Bước một: W một không rỗng, vì dãy không, không, không, hội tụ về không. Nói cách khác, vector không thuộc W một. Bước này em đừng bỏ, vì đây là điều kiện đầu tiên của mọi không gian con, và cũng là chỗ để phát hiện tập không phải không gian con, như ta sẽ thấy ở biến thể hội tụ về một." },
          { html: R`<div class="step"><b class="n">2</b><span>$u_n\to a$, $v_n\to b$ ⇒ $\alpha u_n+\beta v_n\to\alpha a+\beta b$</span></div>Giới hạn hữu hạn ⇒ $\alpha u+\beta v\in W_1$ ⇒ $W_1$ <b>là</b> không gian con (§1.2).`,
            say: "Bước hai: theo tính chất giới hạn của tổng và của tích với hằng số, dãy an-pha u n cộng bê-ta v n hội tụ về an-pha a cộng bê-ta b, một số thực hữu hạn. Vậy an-pha u cộng bê-ta v hội tụ, tức là thuộc W một. Theo tiêu chuẩn mục một chấm hai, W một là không gian con. Ý a xong, khoảng một phút rưỡi." }
        ]}
      ]},

      /* ================= Ý b) CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: tiêu chuẩn gộp + bất đẳng thức tam giác", title: "Dãy bị chặn (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b</span>$W_2=\{\text{dãy bị chặn}\}$. $|u_n|\le M$, $|v_n|\le M'$. Tìm hằng số chặn cho $\alpha u+\beta v$.</div>`,
            say: "Ý b, dãy bị chặn, cách ba. Em hãy dừng video và thử làm theo cách này trước. Cho trị tuyệt đối u n nhỏ hơn hoặc bằng M, trị tuyệt đối v n nhỏ hơn hoặc bằng M phẩy với mọi n. Dùng bất đẳng thức tam giác để tìm một hằng số chặn cho dãy an-pha u n cộng bê-ta v n. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Dãy $O$ bị chặn bởi $0$ ⇒ $W_2\neq\varnothing$.</span></div>$$|\alpha u_n+\beta v_n|\le|\alpha||u_n|+|\beta||v_n|\le|\alpha|M+|\beta|M'$$`,
            say: "Trước hết dãy không bị chặn bởi không, nên W hai không rỗng. Với u, v bị chặn, ta ước lượng số hạng thứ n của an-pha u cộng bê-ta v: theo bất đẳng thức tam giác, trị tuyệt đối của tổng nhỏ hơn hoặc bằng trị tuyệt đối an-pha nhân trị tuyệt đối u n, cộng trị tuyệt đối bê-ta nhân trị tuyệt đối v n. Mỗi trị tuyệt đối u n, v n lại bị chặn bởi M, M phẩy." },
          { html: R`<div class="callout">Hằng số $|\alpha|M+|\beta|M'$ <b>không phụ thuộc $n$</b> ⇒ $\alpha u+\beta v$ bị chặn ⇒ $W_2$ <b>là</b> không gian con. Chú ý: $M$ và $M'$ <b>không cần bằng nhau</b>.</div>`,
            say: "Hằng số an-pha nhân M cộng bê-ta nhân M phẩy, với trị tuyệt đối, không phụ thuộc n, nên dãy an-pha u cộng bê-ta v bị chặn, tức là thuộc W hai. Vậy W hai là không gian con. Chú ý, M và M phẩy là hai hằng số có thể khác nhau, không cần chọn chung một số M cho cả u và v. Ý b xong trong khoảng một phút rưỡi." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Ý a) — Cách 4: kiểm riêng ba điều kiện", title: "Dễ chấm điểm hơn khi chưa quen viết gộp (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $W_1$ (dãy hội tụ): ① $O\in W_1$; ② $u+v\in W_1$; ③ $\alpha u\in W_1$. Viết ba dòng.</div>`,
            say: "Cách bốn, kiểm riêng ba điều kiện, làm trên ý a. Em hãy dừng video và thử làm theo cách này trước. Viết ba dòng riêng: một, vector không thuộc tập; hai, tổng hai dãy hội tụ là dãy hội tụ; ba, tích của một số với dãy hội tụ là dãy hội tụ. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">①</b><span>$O=(0,0,\dots)\to0$ ⇒ $O\in W_1$.</span></div><div class="step"><b class="n">②</b><span>$u_n\to a$, $v_n\to b$ ⇒ $u_n+v_n\to a+b$ ⇒ $u+v\in W_1$.</span></div><div class="step"><b class="n">③</b><span>$u_n\to a$ ⇒ $\alpha u_n\to\alpha a$ ⇒ $\alpha u\in W_1$.</span></div>`,
            say: "Điều kiện một: dãy không hội tụ về không, nên thuộc W một. Điều kiện hai: nếu u n tiến đến a, v n tiến đến b, thì u n cộng v n tiến đến a cộng b, nên tổng thuộc W một. Điều kiện ba: nếu u n tiến đến a thì an-pha u n tiến đến an-pha a, nên bội thuộc W một. Cùng nội dung với cách ba, nhưng tách thành ba dòng riêng, dễ chấm hơn." },
          { html: R`<div class="callout">Ý b) làm tương tự: ② $|u_n+v_n|\le M+M'$; ③ $|\alpha u_n|\le|\alpha|M$. Mất ≈ 2 phút cho mỗi ý, tổng ≈ 4 phút — dài hơn Cách 3 gần gấp đôi.</div>`,
            say: "Ý b làm tương tự: điều kiện hai, trị tuyệt đối của u n cộng v n nhỏ hơn hoặc bằng M cộng M phẩy; điều kiện ba, trị tuyệt đối của an-pha u n nhỏ hơn hoặc bằng trị tuyệt đối an-pha nhân M. Mỗi ý khoảng hai phút, hai ý khoảng bốn phút, dài hơn cách ba gần gấp đôi. Chỉ nên dùng cách này khi em chưa quen viết gộp, hoặc khi đề yêu cầu viết từng điều kiện." }
        ]}
      ]},

      /* ================= BIẾN THỂ ================= */
      { sec: "Biến thể hay ra thi", title: "Hội tụ về 0 — hội tụ về 1 — dãy dương", scenes: [
        { title: "Ba biến thể", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em thử đoán</span>Trong $S$: ① dãy hội tụ về $0$; ② dãy hội tụ về $1$; ③ dãy dương ($u_n>0$ với mọi $n$). Tập nào là không gian con?</div>`,
            say: "Biến thể hay ra thi. Đề giữ nguyên tập S nhưng đổi điều kiện. Một: dãy hội tụ về không. Hai: dãy hội tụ về một. Ba: dãy dương, tức là u n lớn hơn không với mọi n. Em hãy dừng video và dự đoán, rồi lập luận: tập nào là không gian con, tập nào không, và vì sao. Hãy dùng ngay dấu hiệu nhìn nhanh thầy nói ở phần nhận diện.", wait: 90 },
          { html: R`<div class="step"><b class="n">①</b><span>Về $0$: $\alpha u_n+\beta v_n\to\alpha\cdot0+\beta\cdot0=0$ ⇒ <b>là</b> không gian con.</span></div><div class="callout">Điều kiện “$\to0$” là thuần nhất, giữ qua tổ hợp tuyến tính. Dây chuyền: hội tụ về $0\ \subset$ hội tụ $\subset$ bị chặn $\subset S$.</div>`,
            say: "Biến thể một, dãy hội tụ về không. Lấy u n, v n cùng tiến về không. Thì an-pha u n cộng bê-ta v n tiến đến an-pha nhân không cộng bê-ta nhân không, bằng không. Dãy không cũng thuộc tập. Vậy đây là không gian con. Điều kiện giới hạn bằng không là điều kiện thuần nhất nên được giữ. Ta có dây chuyền: hội tụ về không nằm trong hội tụ, nằm trong bị chặn, nằm trong S, đều là không gian con." },
          { html: R`<div class="step"><b class="n">②</b><span>Về $1$: $O=(0,0,\dots)\to0\neq1$ ⇒ $O\notin W$ ⇒ <b>không</b>.</span></div>Hoặc: $u=(1,1,\dots)\to1$ nhưng $2u=(2,2,\dots)\to2\neq1$ ⇒ không đóng nhân số.`,
            say: "Biến thể hai, dãy hội tụ về một. Dãy không, không, không, hội tụ về không chứ không về một, nên vector không không thuộc tập, vậy tập không phải không gian con. Em cũng có thể đưa phản ví dụ cụ thể khác: lấy u là dãy toàn số một, hội tụ về một. Nhân với hai ta được dãy toàn số hai, hội tụ về hai, khác một. Không đóng với phép nhân số." },
          { html: R`<div class="step"><b class="n">③</b><span>Dãy dương: $u=(1,1,\dots)$ dương, $(-1)u=(-1,-1,\dots)$ <b>không</b> dương.</span></div><div class="callout">Hỏng nhân số âm; cũng $O\notin W$ (số hạng $0$ không $>0$). ⇒ <b>không</b> là không gian con.</div>`,
            say: "Biến thể ba, dãy dương. Lấy u là dãy toàn số một, mọi số hạng dương, thuộc tập. Nhân với số trừ một, ta được dãy toàn số trừ một, không dương. Tập không đóng với phép nhân số âm. Ngoài ra dãy không cũng không thuộc tập, vì số hạng không không lớn hơn không. Hai lý do đều dẫn đến kết luận không phải không gian con. Cái bẫy kinh điển: điều kiện một phía." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. 8 tiên đề / số hạng</td><td>§1.1</td><td>≈ 4 phút</td><td>phần đầu</td></tr><tr><td>2. $F(\mathbb N,\mathbb R)$</td><td>§1.1 Ví dụ</td><td>≈ 1 phút</td><td>gấp thời gian</td></tr><tr><td>3. Gộp + giới hạn</td><td>§1.2 + Giải tích</td><td>≈ 3 phút</td><td>a), b)</td></tr><tr><td>4. Kiểm 3 điều kiện</td><td>§1.2 Nhận xét</td><td>≈ 4 phút</td><td>chưa quen</td></tr></table>`,
            say: "So sánh bốn cách. Cách một, kiểm tiên đề theo từng số hạng, dùng mục một chấm một, khoảng bốn phút. Cách hai, mô hình không gian hàm, khoảng một phút. Cách ba, tiêu chuẩn gộp kết hợp giới hạn, khoảng ba phút cho cả hai ý a và b. Cách bốn, kiểm riêng ba điều kiện, khoảng bốn phút. Không cách nào cần kiến thức ngoài chương ba ngoài giới hạn dãy số ở lớp mười một." },
          { html: R`<div class="callout">🏆 <b>Nên chọn khi thi:</b> phần đầu — Cách 1 viết gọn (hoặc dẫn “như dạng 1”). a), b) — <b>Cách 3</b>: mỗi ý hai dòng. Cả bài ≈ 5–6 phút.</div>`,
            say: "Cách chọn khi thi. Phần đầu: viết gọn bằng cách một, hoặc dẫn là làm như dạng một, nêu rõ vector không và vector đối. Hai ý a và b: dùng cách ba, mỗi ý hai dòng, một dòng nói tập khác rỗng vì chứa dãy không, một dòng dùng tính chất giới hạn hoặc bất đẳng thức tam giác. Cả bài khoảng năm đến sáu phút." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung</span>Điều kiện giữ qua tổ hợp tuyến tính ($\lim$ tồn tại, bị chặn, $\lim=0$) ⇒ <b>là</b>. Điều kiện “$\lim=1$”, “dương”, “bậc đúng $k$” ⇒ nghi <b>không</b>: thử $O\in W$? thử nhân $-1$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Điều kiện giữ nguyên qua tổ hợp tuyến tính, như giới hạn tồn tại, bị chặn, giới hạn bằng không, thì là không gian con. Điều kiện giới hạn bằng một, dương, hay bậc đúng bằng k, thì nghi ngờ là không. Khi đó em thử hai câu hỏi: vector không có thuộc tập không, và nhân với số trừ một có còn thuộc tập không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>• Dây chuyền: hội tụ $\subset$ bị chặn $\subset S$ — đều là không gian con.<br>• Biến thể: về $0$ ⇒ là; về $1$ ⇒ không; dương ⇒ không.<br>• Dãy $O$ nằm trong mọi tập “là”.</div>`,
            say: "Mẹo nhìn nhanh. Một: nhớ dây chuyền dãy hội tụ nằm trong dãy bị chặn nằm trong S, mỗi tập đều là không gian con. Hai: nhớ ba biến thể, về không thì là, về một thì không, dương thì không. Ba: dãy không nằm trong mọi tập là không gian con, nên nếu dãy không không thuộc tập, em kết luận ngay mà không phải tính gì thêm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chọn chung một $M$ cho $u$ và $v$ (không cần).<br>• Quên kiểm $O\in W$.<br>• “Hội tụ” hiểu là hội tụ về một số hữu hạn, không phải $\to\infty$.</div>`,
            say: "Các bẫy hay gặp. Chọn chung một hằng số M cho cả hai dãy, không cần thiết. Quên kiểm vector không thuộc tập. Và hiểu sai chữ hội tụ: trong chương này hội tụ nghĩa là có giới hạn là một số thực hữu hạn, dãy tiến ra vô cùng không được tính là hội tụ, nên cũng không nằm trong W một." },
          { html: R`<div class="callout">Thử lại 10–30 giây: lấy $u_n=\dfrac1n\to0$, $v_n=1$ (hội tụ về $1$, bị chặn). $2u+3v=\left(\dfrac2n+3\right)\to3$: vẫn hội tụ, bị chặn ✔.</div>`,
            say: "Cách thử lại. Lấy một dãy u n bằng một phần n, tiến về không, và dãy v n bằng một, hội tụ về một. Tổ hợp hai u cộng ba v có số hạng hai phần n cộng ba, tiến đến ba, hội tụ về ba, đúng bằng hai nhân không cộng ba nhân một. Tổ hợp này cũng bị chặn. Phép thử cụ thể này khớp với lập luận tổng quát, em yên tâm về kết luận ý a và ý b." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt bài 4", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$S$ là không gian vector ($O=(0,0,\dots)$, $-u=(-u_n)$). a) dãy hội tụ: <b>là</b> không gian con. b) dãy bị chặn: <b>là</b> không gian con.</div>`,
            say: "Tổng kết bài bốn. S là không gian vector trên tập số thực, với vector không là dãy toàn số không, vector đối của u là dãy trừ u n. Ý a: tập các dãy hội tụ là không gian con, dùng tính chất giới hạn. Ý b: tập các dãy bị chặn là không gian con, dùng bất đẳng thức tam giác với hằng số chặn an-pha M cộng bê-ta M phẩy." },
          { html: R`<div class="chips"><span class="chip c1">Về 0: là</span><span class="chip c2">Về 1: không</span><span class="chip c3">Dương: không</span></div><div class="callout">Quy tắc: điều kiện giữ qua tổ hợp tuyến tính ⇒ là; điều kiện một phía / “$=1$” ⇒ thử $O$ và nhân $-1$.</div>`,
            say: "Ba biến thể cần nhớ: về không thì là không gian con, về một thì không, dãy dương thì không. Quy tắc chung: điều kiện giữ nguyên qua tổ hợp tuyến tính thì là không gian con; điều kiện một phía hay bằng một thì thử ngay vector không và phép nhân với số trừ một. Em hãy xem tiếp video bài mười tám, với không gian ma trận và cơ sở E i j. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
