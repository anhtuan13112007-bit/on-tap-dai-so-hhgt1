/* Video giải bài — Chương 3, e11: Bài 11 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/e11"] = {
    id: "g-e11", title: "Bài 11 — nếu hai không gian sinh bằng nhau thì ba vector phụ thuộc tuyến tính; điều ngược lại sai", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 11 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh nếu $L(x,y)=L(x,z)$, thì các vector $x,y,z$ phụ thuộc tuyến tính. Điều ngược lại đúng hay sai?</div>`,
            say: "Chào em. Đây là video giải bài mười một, chương ba. Đề bài nói: chứng minh rằng nếu không gian sinh bởi x và y bằng không gian sinh bởi x và z, thì ba vector x, y, z phụ thuộc tuyến tính. Rồi hỏi tiếp: điều ngược lại đúng hay sai. Đây là một bài chứng minh thuần lý thuyết, không có một con số nào cả, nên thầy sẽ đi thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">Giả thiết: $L(x,y)=L(x,z)$</span><span class="chip c2">Cần chứng minh: $x,y,z$ PTTT</span><span class="chip c3">Hỏi thêm: chiều ngược lại?</span></div><div class="callout">Hai việc khác hẳn nhau: <b>(1) chứng minh</b> một mệnh đề đúng, <b>(2) kết luận đúng/sai</b> — nếu sai phải đưa ra phản ví dụ.</div>`,
            say: "Thầy gạch chân ba thứ. Giả thiết: hai không gian sinh bằng nhau. Cần chứng minh: ba vector phụ thuộc tuyến tính. Và câu hỏi thêm về chiều ngược lại. Em để ý: có hai việc rất khác nhau. Việc thứ nhất là chứng minh một điều đúng. Việc thứ hai là tự mình xác định đúng hay sai, và nếu sai thì phải đưa ra một phản ví dụ cụ thể." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 — mệnh đề lý thuyết đúng/sai", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 6: mệnh đề lý thuyết đúng/sai</span><span class="chip c2">Chứng minh $\Rightarrow$: 2 cách trình bày</span><span class="chip c3">Bác bỏ $\Leftarrow$: 2 phản ví dụ</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng sáu của chương ba: các mệnh đề lý thuyết đúng hoặc sai. Quy tắc của dạng này rất rõ. Muốn chứng minh một mệnh đề đúng thì phải lập luận cho mọi trường hợp. Muốn bác bỏ một mệnh đề sai thì chỉ cần đúng một phản ví dụ. Chiều thuận ta chứng minh, chiều ngược ta bác bỏ." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: trực tiếp $y\in L(x,z)$</span><span class="chip c2">Cách 2: phản chứng</span></div><div class="chips"><span class="chip c3">Cách 3: phản ví dụ trong $\mathbb R^2$</span><span class="chip c4">Cách 4: phản ví dụ $x=O$</span></div>`,
            say: "Tổng cộng có bốn cách. Hai cách đầu cho chiều thuận: cách một là trực tiếp, cách hai là phản chứng. Hai cách sau cho chiều ngược lại, và cả hai đều là phản ví dụ: cách ba lấy ví dụ trong mặt phẳng R hai, cách bốn lấy ví dụ x bằng vector không. Điều thú vị là cả hai cách chứng minh chỉ dùng một ý tưởng duy nhất, thầy sẽ nói ngay sau đây." },
          { html: R`<div class="box warn"><span class="lbl">Ý tưởng duy nhất của bài</span>$y\in L(x,y)$, mà $L(x,y)=L(x,z)$, nên $y\in L(x,z)$: <b>$y$ biểu diễn được qua $x$ và $z$</b>.</div>`,
            say: "Đây là ý tưởng duy nhất của cả bài: vector y luôn nằm trong không gian sinh bởi x và y. Mà không gian này bằng không gian sinh bởi x và z, nên y nằm trong không gian sinh bởi x và z. Nghĩa là y biểu diễn được qua x và z. Có một vector biểu diễn được qua các vector còn lại thì hệ phụ thuộc tuyến tính. Xong. Phần còn lại chỉ là trình bày cho chặt." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại bốn mệnh đề của chương ba", scenes: [
        { title: "Không gian sinh, PTTT, hệ chứa vector không", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.3 — không gian sinh</span>$L(x,z)=\{\alpha x+\beta z:\ \alpha,\beta\in K\}$ — mọi tổ hợp tuyến tính của $x,z$.<br>Mỗi vector của hệ thuộc $L$: $x=1\cdot x+0\cdot z$, $\ z=0\cdot x+1\cdot z$.</div>`,
            say: "Nhắc lại lý thuyết. Thứ nhất, chương ba, mục một chấm ba: không gian sinh bởi x và z là tập mọi tổ hợp tuyến tính của x và z, tức mọi vector dạng anpha x cộng bê ta z. Và mỗi vector của hệ đều thuộc không gian sinh của chính hệ ấy: x bằng một nhân x cộng không nhân z, còn z bằng không nhân x cộng một nhân z." },
          { html: R`<div class="box def"><span class="lbl">Ch. III §2.2 — định nghĩa PTTT</span>$x_1e_1+\cdots+x_ne_n=O$ có nghiệm $(x_1,\dots,x_n)$ <b>không đồng thời bằng 0</b> $\iff$ hệ PTTT.<br>Nhận xét: PTTT $\iff$ có một $e_i$ là tổ hợp tuyến tính của các vector còn lại.</div>`,
            say: "Thứ hai, chương ba, mục hai chấm hai: hệ phụ thuộc tuyến tính nếu tồn tại các hệ số không đồng thời bằng không sao cho tổ hợp tuyến tính bằng vector không. Kèm theo là nhận xét của giáo trình: hệ phụ thuộc tuyến tính khi và chỉ khi có một vector là tổ hợp tuyến tính của các vector còn lại. Em chú ý chữ không đồng thời bằng không: chỉ cần một hệ số khác không là đủ." },
          { html: R`<div class="box thm"><span class="lbl">Hai kết quả dùng cho phản ví dụ</span>• Hệ chứa vector $O$ thì PTTT: $1\cdot O+0y+0z=O$.<br>• Mệnh đề 2.4 ii: trong $\mathbb R^2$, mọi hệ <b>nhiều hơn 2</b> vector đều PTTT.</div>`,
            say: "Thứ ba và thứ tư, dùng cho phần phản ví dụ. Một: hệ chứa vector không thì phụ thuộc tuyến tính, vì lấy hệ số một cho vector không và hệ số không cho các vector còn lại là được. Hai: mệnh đề hai chấm bốn phần hai, trong không gian R hai, mọi hệ có nhiều hơn hai vector đều phụ thuộc tuyến tính, vì số chiều chỉ là hai." }
        ]}
      ]},

      /* ================= CHIỀU THUẬN — CÁCH 1 ================= */
      { sec: "Chiều thuận — Cách 1: trực tiếp", title: "y thuộc L(x,z) rồi chuyển vế (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — chiều thuận</span>Từ $L(x,y)=L(x,z)$, tìm một đẳng thức dạng $\alpha x+\beta y+\gamma z=O$ có hệ số khác 0.</div>`,
            say: "Chiều thuận, cách một, chứng minh trực tiếp. Em hãy dừng video và thử làm theo cách này trước. Gợi ý chỉ có một: vector y nằm trong không gian sinh nào? Hãy viết y qua x và z, rồi chuyển hết sang một vế. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$y=1\cdot y+0\cdot x\in L(x,y)$ (mục 1.3)</span></div><p>Mỗi vector của hệ thuộc không gian sinh của hệ.</p>`,
            say: "Bước một. Vector y thuộc không gian sinh bởi x và y, vì y bằng một nhân y cộng không nhân x. Đây là mục một chấm ba: mỗi vector của hệ đều thuộc không gian sinh của chính hệ ấy. Bước này tưởng hiển nhiên, nhưng chính nó là chìa khóa của cả bài." },
          { html: R`<div class="step"><b class="n">2</b><span>Giả thiết $L(x,y)=L(x,z)$ ⇒ $y\in L(x,z)$</span></div>`,
            say: "Bước hai. Theo giả thiết, không gian sinh bởi x và y bằng không gian sinh bởi x và z. Hai tập hợp bằng nhau thì phần tử thuộc tập này cũng thuộc tập kia. Vậy y thuộc không gian sinh bởi x và z." },
          { html: R`<div class="step"><b class="n">3</b><span>Theo định nghĩa $L(x,z)$: có $\alpha,\beta\in K$ sao cho</span></div>$$y=\alpha x+\beta z$$`,
            say: "Bước ba. Không gian sinh bởi x và z là tập các tổ hợp tuyến tính của x và z. Vì y thuộc tập đó nên tồn tại hai số anpha và bê ta sao cho y bằng anpha nhân x cộng bê ta nhân z. Chú ý: ta chỉ biết là tồn tại, chưa cần biết hai số ấy bằng bao nhiêu." },
          { html: R`<div class="step"><b class="n">4</b><span>Chuyển $y$ sang vế phải:</span></div>$$\alpha x+(-1)\,y+\beta z=O$$`,
            say: "Bước bốn. Chuyển y sang một vế, ta được anpha nhân x cộng trừ một nhân y cộng bê ta nhân z bằng vector không. Đây chính là một tổ hợp tuyến tính của ba vector x, y, z bằng vector không." },
          { html: R`<div class="step"><b class="n">5</b><span>Hệ số của $y$ là $-1\neq0$ — không đồng thời bằng 0</span></div><div class="box sum"><span class="lbl">Kết luận</span>Theo định nghĩa 2.2: $x,y,z$ <b>phụ thuộc tuyến tính</b>. $\square$</div>`,
            say: "Bước năm, kết luận. Trong tổ hợp trên, hệ số của y là trừ một, khác không. Vậy ba hệ số không đồng thời bằng không. Theo định nghĩa hai chấm hai, ba vector x, y, z phụ thuộc tuyến tính. Em thấy không: toàn bài chỉ có năm dòng, và chỗ quan trọng nhất là hệ số trừ một khác không." }
        ]}
      ]},

      /* ================= CHIỀU THUẬN — CÁCH 2 ================= */
      { sec: "Chiều thuận — Cách 2: phản chứng", title: "Giả sử ĐLTT rồi tìm mâu thuẫn (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giả sử $x,y,z$ <b>độc lập</b> tuyến tính. Chỉ ra một vector thuộc $L(x,z)$ mà không thuộc $L(x,y)$.</div>`,
            say: "Cách hai, phản chứng. Em hãy dừng video và thử làm theo cách này trước. Giả sử ba vector độc lập tuyến tính. Em thử xem vector z: nó thuộc không gian nào, và có thể thuộc không gian nào không? Gợi ý: nếu z là tổ hợp của x và y thì ba vector phụ thuộc. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $x,y,z$ <b>độc lập</b> tuyến tính</span></div>`,
            say: "Bước một. Giả sử điều cần chứng minh là sai, tức là ba vector x, y, z độc lập tuyến tính. Ta sẽ lần theo hệ quả của giả sử đó, từng bước một, cho đến khi gặp mâu thuẫn với một điều đã biết. Đó là cách phản chứng hoạt động." },
          { html: R`<div class="step"><b class="n">2</b><span>Khi đó $z\notin L(x,y)$</span></div><p>Nếu $z=ax+by$ thì $ax+by+(-1)z=O$ ⇒ PTTT (Nhận xét mục 2.2) — trái giả sử.</p>`,
            say: "Bước hai. Khi đó z không thuộc không gian sinh bởi x và y. Thật vậy, nếu z bằng a x cộng b y thì chuyển vế ta được một tổ hợp bằng vector không với hệ số của z là trừ một, khác không. Như vậy ba vector phụ thuộc tuyến tính, trái với giả sử độc lập. Đây là nhận xét của mục hai chấm hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhưng $z\in L(x,z)=L(x,y)$</span></div>`,
            say: "Bước ba. Nhưng mặt khác, z thuộc không gian sinh bởi x và z, vì z bằng không nhân x cộng một nhân z. Mà không gian này bằng không gian sinh bởi x và y theo giả thiết. Vậy z thuộc không gian sinh bởi x và y." },
          { html: R`<div class="box sum"><span class="lbl">Mâu thuẫn</span>Bước 2: $z\notin L(x,y)$. Bước 3: $z\in L(x,y)$. Vậy giả sử sai ⇒ $x,y,z$ <b>phụ thuộc tuyến tính</b>. $\square$</div>`,
            say: "Mâu thuẫn rồi. Bước hai nói z không thuộc, bước ba nói z thuộc. Vậy giả sử độc lập là sai, nên ba vector x, y, z phụ thuộc tuyến tính. Cách hai dùng vai trò của z thay vì y, nhưng bản chất vẫn là cùng một ý: một vector nằm trong không gian sinh của hai vector kia." }
        ]}
      ]},

      /* ================= ĐIỀU NGƯỢC LẠI — CÁCH 3 ================= */
      { sec: "Điều ngược lại — Cách 3: phản ví dụ trong R2", title: "x=(1,0), y=(2,0), z=(0,1) (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — chiều ngược</span>Mệnh đề ngược: nếu $x,y,z$ PTTT thì $L(x,y)=L(x,z)$. Tìm ba vector trong $\mathbb R^2$ làm nó <b>sai</b>.</div>`,
            say: "Điều ngược lại, cách ba. Mệnh đề ngược nói: nếu ba vector phụ thuộc tuyến tính thì hai không gian sinh bằng nhau. Em hãy dừng video và thử làm theo cách này trước. Tìm ba vector trong R hai sao cho chúng phụ thuộc tuyến tính, nhưng hai không gian sinh khác nhau. Gợi ý: cho y cùng phương với x, còn z không cùng phương. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Chọn $x=(1,0)$, $\ y=(2,0)$, $\ z=(0,1)$ trong $\mathbb R^2$</span></div><p>$y$ cùng phương $x$; $z$ không cùng phương $x$.</p>`,
            say: "Bước một, chọn ba vector. x bằng một, không. y bằng hai, không, cùng phương với x vì y bằng hai lần x. z bằng không, một, không cùng phương với x. Đây là các vector chính tắc nên không cần tính toán gì." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Kiểm điều thứ nhất:</b> $x,y,z$ PTTT</span></div><p>Ba vector trong $\mathbb R^2$ ⇒ PTTT (Mệnh đề 2.4 ii). Cụ thể $2x+(-1)y+0\,z=O$.</p>`,
            say: "Bước hai, kiểm điều thứ nhất: ba vector này phụ thuộc tuyến tính. Ba vector trong R hai thì phụ thuộc, theo mệnh đề hai chấm bốn phần hai. Cụ thể hơn: hai nhân x trừ y cộng không nhân z bằng vector không. Kiểm: hai nhân một, không, bằng hai, không; trừ đi hai, không; ra không, không." },
          { html: R`<div class="step"><b class="n">3</b><span>$L(x,y)$: vì $y=2x$ nên là <b>trục hoành</b></span></div>$$L(x,y)=\{(t,0):\ t\in\mathbb R\}$$`,
            say: "Bước ba, tính không gian sinh thứ nhất. Vì y bằng hai lần x nên mọi tổ hợp anpha x cộng bê ta y đều có dạng anpha cộng hai bê ta, nhân x. Tức là mọi vector có tọa độ thứ hai bằng không. Hình học: đó là trục hoành, một đường thẳng." },
          { html: R`<div class="step"><b class="n">4</b><span>$L(x,z)=\mathbb R^2$ — cả mặt phẳng</span></div>$$(a,b)=a\,x+b\,z\quad\forall(a,b)\in\mathbb R^2$$`,
            say: "Bước bốn, không gian sinh thứ hai. Với mọi vector a, b bất kỳ của R hai, ta có a, b bằng a nhân x cộng b nhân z. Vậy không gian sinh bởi x và z là cả mặt phẳng R hai." },
          { html: R`<div class="step"><b class="n">5</b><span><b>Kiểm điều thứ hai:</b> hai không gian khác nhau</span></div><div class="box warn"><span class="lbl">Vì sao khác</span>$z=(0,1)\in L(x,z)$ nhưng $z\notin L(x,y)$ (tọa độ thứ hai của $L(x,y)$ luôn bằng 0).</div>`,
            say: "Bước năm, kiểm điều thứ hai: hai không gian khác nhau. Đường thẳng không thể bằng cả mặt phẳng. Cụ thể, z bằng không, một thuộc không gian thứ hai, nhưng không thuộc trục hoành vì mọi vector trên trục hoành đều có tọa độ thứ hai bằng không. Vậy L của x, y khác L của x, z." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận chiều ngược</span>$x,y,z$ PTTT <b>nhưng</b> $L(x,y)\neq L(x,z)$ ⇒ điều ngược lại <b>sai</b>.</div>`,
            say: "Kết luận. Ta có ba vector phụ thuộc tuyến tính, nhưng hai không gian sinh khác nhau. Vậy mệnh đề ngược lại sai. Em nhớ: một phản ví dụ phải thỏa mãn cả hai điều, giả thiết đúng và kết luận sai. Thiếu một trong hai điều là phản ví dụ chưa hoàn chỉnh." }
        ]}
      ]},

      /* ================= ĐIỀU NGƯỢC LẠI — CÁCH 4 ================= */
      { sec: "Điều ngược lại — Cách 4: phản ví dụ x = O", title: "Phản ví dụ rẻ nhất (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm một phản ví dụ mà <b>không cần</b> kiểm tra 3 vector phụ thuộc bằng tính toán: hệ PTTT hiển nhiên.</div>`,
            say: "Cách bốn, phản ví dụ rẻ nhất. Em hãy dừng video và thử làm theo cách này trước. Câu hỏi: vector nào làm cho hệ phụ thuộc tuyến tính ngay mà khỏi phải tính? Gợi ý: nhớ lại nhận xét về hệ chứa một vector đặc biệt. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Chọn $x=O$, $\ y=(1,0)$, $\ z=(0,1)$</span></div>`,
            say: "Bước một. Chọn x là vector không, y bằng một, không, và z bằng không, một. Vector không là vector làm cho hệ phụ thuộc tuyến tính nhanh nhất. Còn y và z là hai vector chính tắc của mặt phẳng, rất quen thuộc, vẽ được ngay." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Kiểm điều thứ nhất:</b> hệ chứa $O$ ⇒ PTTT</span></div>$$1\cdot O+0\cdot y+0\cdot z=O$$`,
            say: "Bước hai. Hệ chứa vector không thì phụ thuộc tuyến tính, vì một nhân vector không cộng không nhân y cộng không nhân z bằng vector không, và hệ số một khác không. Điều thứ nhất xong, không cần tính gì thêm." },
          { html: R`<div class="step"><b class="n">3</b><span><b>Kiểm điều thứ hai:</b> hai không gian sinh khác nhau</span></div>$$L(O,y)=\{t\,y\}\ \text{(trục hoành)}$$$$L(O,z)=\{t\,z\}\ \text{(trục tung)}$$`,
            say: "Bước ba. Vector không đóng góp gì vào tổ hợp, nên không gian sinh bởi O và y chính là tập các bội của y, tức trục hoành. Tương tự, không gian sinh bởi O và z là các bội của z, tức trục tung. Hai trục này khác nhau." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$y=(1,0)\in L(O,y)$ nhưng $y\notin L(O,z)$ (tọa độ thứ nhất của trục tung bằng 0) ⇒ $L(O,y)\neq L(O,z)$. Điều ngược lại <b>sai</b>.</div>`,
            say: "Kết luận. Vector y bằng một, không thuộc trục hoành, nhưng không thuộc trục tung, vì mọi vector trên trục tung có tọa độ thứ nhất bằng không. Vậy hai không gian sinh khác nhau mà hệ vẫn phụ thuộc tuyến tính. Điều ngược lại sai. Cách này chỉ mất ba mươi giây và rất khó sai." }
        ]}
      ]},

      /* ================= HIỂU SÂU ================= */
      { sec: "Hiểu sâu — vì sao chiều ngược lại sai", title: "PTTT chỉ nói có một vector thừa", scenes: [
        { title: "Ai thừa, ai không thừa", kind: "concept", steps: [
          { html: R`<div class="box warn"><span class="lbl">Cái hố của chiều ngược</span>PTTT chỉ nói <b>có một</b> vector thừa — không nói <b>vector nào</b> thừa.<br>Ví dụ Cách 3: $y=2x$ thừa, nhưng $z$ <b>không</b> thừa.</div>`,
            say: "Để hiểu sâu, thầy giải thích vì sao chiều ngược lại sai. Phụ thuộc tuyến tính chỉ nói rằng có một vector thừa, tức là biểu diễn được qua các vector còn lại. Nó không nói vector nào thừa. Ở cách ba, vector thừa là y, vì y bằng hai lần x. Còn z thì không thừa: bỏ z đi thì mất hẳn một chiều. Đó là lý do hai không gian sinh khác nhau." },
          { html: R`<div class="box thm"><span class="lbl">Muốn $L(x,y)=L(x,z)$ cần cả hai điều</span>(i) $y\in L(x,z)$ <b>và</b> (ii) $z\in L(x,y)$.<br>Chiều thuận chỉ cần suy ra (i) từ giả thiết. Còn PTTT không đủ cho cả (i) lẫn (ii).</div>`,
            say: "Một cách nhìn nữa. Muốn hai không gian sinh bằng nhau thì cần cả hai điều: y thuộc không gian sinh của x và z, và z thuộc không gian sinh của x và y. Chiều thuận dùng giả thiết bằng nhau để lấy điều đầu tiên rồi kết luận. Còn chiều ngược lại, ta chỉ biết ba vector phụ thuộc, tức là có một điều kiện lỏng lẻo, không thể đủ cho cả hai điều." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh bốn cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th></tr><tr><td>1 Trực tiếp ($y\in L(x,z)$)</td><td>Ch. III §1.3, §2.2</td><td>≈ 1 phút</td></tr><tr><td>2 Phản chứng</td><td>Ch. III §2.2 Nhận xét</td><td>≈ 1 phút</td></tr><tr><td>3 Phản ví dụ $\mathbb R^2$</td><td>Mệnh đề 2.4 ii</td><td>≈ 1 phút</td></tr><tr><td>4 Phản ví dụ $x=O$</td><td>Hệ chứa $O$</td><td>≈ 30 giây</td></tr></table>`,
            say: "Chọn cách nào. Bảng so sánh. Cả bốn cách đều ngắn, từ ba mươi giây đến một phút, và đều dùng kiến thức của chính chương ba, không cần chương khác. Cách một và cách hai chỉ là hai cách trình bày cùng một ý tưởng. Cách ba và cách bốn là hai phản ví dụ cho chiều ngược lại." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span>Chiều thuận: <b>Cách 1</b> (3–5 dòng, không cần giả sử). Chiều ngược: <b>Cách 3</b> hoặc <b>Cách 4</b>, và <b>kiểm cả hai điều</b>: hệ PTTT và hai không gian sinh khác nhau.</div>`,
            say: "Cách tối ưu khi thi. Chiều thuận: trình bày cách một, trực tiếp, chỉ vài dòng và không cần giả sử gì. Chiều ngược: dùng cách ba hoặc cách bốn, tùy em thích ví dụ nào. Cách bốn nhanh hơn một chút, cách ba có hình ảnh dễ hiểu hơn. Quan trọng nhất là phải kiểm cả hai điều của phản ví dụ: hệ phụ thuộc tuyến tính và hai không gian sinh khác nhau." },
          { html: R`<div class="callout">Quy tắc chung với bài <b>chứng minh lý thuyết</b>: tìm <b>một vector nằm trong một không gian sinh</b>, rồi dùng giả thiết để chuyển nó sang không gian kia. Mệnh đề sai ⇒ phản ví dụ nhỏ trong $\mathbb R^2$ với vector chính tắc.</div>`,
            say: "Quy tắc chung cho các bài chứng minh lý thuyết kiểu này. Tìm một vector mà chắc chắn nằm trong một không gian sinh, nhờ định nghĩa, rồi dùng giả thiết để chuyển nó sang không gian kia. Còn khi mệnh đề sai thì chọn phản ví dụ nhỏ nhất: trong R hai, dùng các vector chính tắc, vẽ được, không phải tính toán." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 20 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Thấy “$L(\ldots)=L(\ldots)$” + đề hỏi “PTTT”: nhìn vector <b>chung</b> ($x$) và hai vector <b>riêng</b> ($y$, $z$). Mỗi vector riêng nằm trong không gian sinh của nó, nên cũng nằm trong không gian kia.</div>`,
            say: "Mẹo nhìn nhanh số một. Khi đề cho hai không gian sinh bằng nhau và hỏi về phụ thuộc tuyến tính, em nhìn ngay vector chung là x, và hai vector riêng là y và z. Mỗi vector riêng nằm trong không gian sinh của chính nó, nên nhờ giả thiết cũng nằm trong không gian sinh kia. Vậy là có ngay y là tổ hợp của x và z." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại bằng số (20 giây)</span>$x=(1,0,0)$, $y=(1,1,0)$, $z=(1,2,0)$: $L(x,y)=L(x,z)=$ mặt phẳng $Oxy$.<br>$y=\tfrac12x+\tfrac12z$ ⇒ $\tfrac12x-y+\tfrac12z=O$ ✔</div>`,
            say: "Mẹo thử lại hai mươi giây: thử một ví dụ cụ thể thỏa giả thiết. Lấy x bằng một, không, không; y bằng một, một, không; z bằng một, hai, không. Hai không gian sinh đều là mặt phẳng Oxy. Ta có y bằng một phần hai x cộng một phần hai z. Kiểm từng tọa độ. Tọa độ một: một phần hai cộng một phần hai bằng một. Tọa độ hai: không cộng một phần hai nhân hai, bằng một. Tọa độ ba: không. Ra đúng y, nên đẳng thức một nửa x trừ y cộng một nửa z bằng vector không là chính xác." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chứng minh chiều ngược bằng cách lấy <b>một ví dụ đúng</b> — ví dụ không chứng minh được mệnh đề tổng quát.<br>• Phản ví dụ chỉ kiểm hệ PTTT mà quên kiểm hai không gian sinh khác nhau.<br>• Viết $y=\alpha x+\beta z$ mà quên nói hệ số của $y$ là $-1\neq0$.<br>• Nhầm mệnh đề ngược với mệnh đề đảo.</div>`,
            say: "Các bẫy hay gặp. Một: để bác bỏ mệnh đề thì dùng một phản ví dụ, nhưng để chứng minh một mệnh đề đúng thì không thể chỉ lấy một ví dụ đúng. Hai: phản ví dụ phải kiểm cả hai điều, quên điều thứ hai là mất điểm. Ba: viết y bằng anpha x cộng bê ta z mà quên nói hệ số của y là trừ một khác không, thiếu mất chính chỗ kết luận. Bốn: đừng nhầm mệnh đề ngược với phản đảo." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 11", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>• Nếu $L(x,y)=L(x,z)$ thì $x,y,z$ PTTT — <b>đúng</b>: $\alpha x-y+\beta z=O$.<br>• Điều ngược lại — <b>sai</b>: $x=(1,0)$, $y=(2,0)$, $z=(0,1)$ (hoặc $x=O$).</div>`,
            say: "Tổng kết bài mười một. Đáp số: chiều thuận đúng, vì y thuộc không gian sinh của x và y nên thuộc không gian sinh của x và z, suy ra y bằng anpha x cộng bê ta z, chuyển vế được hệ số trừ một khác không. Chiều ngược lại sai, với phản ví dụ x bằng một, không; y bằng hai, không; z bằng không, một; hoặc x bằng vector không." },
          { html: R`<div class="callout">🎯 Đề thi: <b>một ý tưởng</b> ($y\in L(x,y)=L(x,z)$) · <b>Cách 1</b> cho chiều thuận · phản ví dụ trong $\mathbb R^2$ cho chiều ngược, <b>kiểm cả hai điều</b>.</div>`,
            say: "Chiến lược thi: nhớ một ý tưởng duy nhất, y nằm trong không gian sinh của x và y, mà không gian đó bằng không gian sinh của x và z. Chiều thuận trình bày cách một, chiều ngược dùng phản ví dụ trong R hai với các vector chính tắc, và nhớ kiểm cả hai điều. Em nên tự làm lại cả hai chiều mà không xem video, rồi thử đổi sang ví dụ x bằng vector không." }
        ]}
      ]}
    ]
  };
})();
