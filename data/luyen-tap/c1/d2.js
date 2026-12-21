/* Video giải bài — Chương 1, d2: Dạng 2 — ví dụ mẫu (tìm m để A, B, C thẳng hàng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d2"] = {
    id: "g-d2", title: "Dạng 2 — Tọa độ vector, độ dài, khoảng cách, thẳng hàng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 2 — Tọa độ và thẳng hàng</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Tìm $m$ để $A(1,2,3)$, $B(2,4,5)$, $C(m,8,9)$ thẳng hàng.</div>`,
            say: "Chào em. Đây là video về cả dạng hai của chương một: tọa độ vector, độ dài, khoảng cách và thẳng hàng. Ví dụ mẫu: cho điểm A một, hai, ba; điểm B hai, bốn, năm; và điểm C có tọa độ m, tám, chín. Tìm m để ba điểm thẳng hàng. Thầy sẽ dạy cả dạng trước, rồi giải ví dụ này bằng bốn cách." },
          { html: R`<div class="chips"><span class="chip c1">$A,B$ đã biết hết</span><span class="chip c2">$C$ có 1 tham số ở hoành độ</span><span class="chip c3">Yêu cầu: thẳng hàng</span></div><div class="callout">Tung độ, cao độ của $C$ không chứa $m$ ⇒ dùng chúng trước.</div>`,
            say: "Thầy gạch chân dữ kiện. Hai điểm A và B đã biết đủ ba tọa độ. Điểm C chỉ có một chỗ chưa biết là hoành độ m, còn tung độ tám và cao độ chín đã biết. Chi tiết này rất có ích: ta có thể dùng hai thành phần không chứa tham số để tìm ra tỉ số trước." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Nhận ra dạng 2 và các bước chung", scenes: [
        { title: "Khi nào là dạng 2? Các bước chung", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Cho tọa độ điểm, vector</span><span class="chip c2">Độ dài, khoảng cách</span><span class="chip c3">Trung điểm</span><span class="chip c4">Ba điểm thẳng hàng</span></div>`,
            say: "Khi nào là dạng hai? Đề cho tọa độ các điểm hay các vector, rồi hỏi tọa độ một vector, độ dài, khoảng cách giữa hai điểm, trung điểm, hoặc ba điểm có thẳng hàng không. Đây là dạng cơ bản nhất, và các phép tính của nó được dùng lại trong hầu hết các dạng sau của chương một." },
          { html: R`<div class="step"><b class="n">①</b><span>$\overrightarrow{AB}=$ <b>ngọn − gốc</b>; cộng, nhân số theo từng tọa độ.</span></div><div class="step"><b class="n">②</b><span>Độ dài: căn của tổng bình phương.</span></div><div class="step"><b class="n">③</b><span>Thẳng hàng: $\overrightarrow{AC}=k\overrightarrow{AB}$ (tỉ lệ).</span></div>`,
            say: "Ba bước chung. Bước một, tính vector bằng quy tắc ngọn trừ gốc, rồi cộng hay nhân số theo từng tọa độ. Bước hai, độ dài của vector là căn bậc hai của tổng bình phương ba tọa độ, khoảng cách A B là độ dài vector A B. Bước ba, ba điểm thẳng hàng khi vector A C bằng một số k nhân vector A B." },
          { html: R`<table class="mini"><tr><td><b>Yêu cầu</b></td><td><b>Công cụ</b></td></tr><tr><td>Tọa độ $\overrightarrow{AB}$</td><td>Ngọn − gốc</td></tr><tr><td>Độ dài, khoảng cách</td><td>Căn tổng bình phương</td></tr><tr><td>Trung điểm</td><td>Trung bình cộng</td></tr><tr><td>Thẳng hàng</td><td>Tỉ lệ / tích hữu hướng</td></tr></table>`,
            say: "Bảng công cụ của cả dạng. Muốn tọa độ vector thì lấy ngọn trừ gốc. Muốn độ dài hay khoảng cách thì lấy căn của tổng bình phương. Muốn trung điểm thì lấy trung bình cộng từng tọa độ của hai đầu mút. Muốn kiểm tra thẳng hàng thì xét tỉ lệ tọa độ, hoặc tích hữu hướng của hai vector bằng vector không." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ công cụ cho bốn cách", scenes: [
        { title: "Công thức tọa độ và tiêu chuẩn thẳng hàng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.1, §3.2, §3.4</span>$\overrightarrow{AB}=(b_1-a_1,\ b_2-a_2,\ b_3-a_3)$<br>$\vec u+\vec v$: cộng từng tọa độ.<br>$\alpha\vec v=(\alpha v_1,\alpha v_2,\alpha v_3)$</div>`,
            say: "Lý thuyết thứ nhất. Tọa độ của vector A B bằng tọa độ điểm ngọn B trừ tọa độ điểm gốc A, theo từng thành phần. Cộng hai vector thì cộng từng tọa độ. Nhân vector với một số thì nhân số đó vào cả ba tọa độ. Đây là mục ba chấm một, ba chấm hai và ba chấm bốn." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.3, §3.4 — Độ dài, khoảng cách</span>$$\|\vec v\|=\sqrt{v_1^2+v_2^2+v_3^2}$$$AB=\|\overrightarrow{AB}\|$.<br>Trung điểm $AB$: trung bình cộng từng tọa độ (§1.3).</div>`,
            say: "Lý thuyết thứ hai. Độ dài của vector v bằng căn bậc hai của tổng bình phương ba tọa độ, đây là định lý Pythagore. Khoảng cách giữa A và B là độ dài vector A B. Còn trung điểm của đoạn A B có tọa độ bằng trung bình cộng tọa độ của A và B, suy ra từ công thức trung điểm ở mục một chấm ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §1.3 — Thẳng hàng</span>$A\neq B$. Ba điểm $A,B,C$ thẳng hàng $\iff\overrightarrow{AC}=k\overrightarrow{AB}$ với một số $k$.</div><div class="callout">Ba tọa độ phải tỉ lệ theo <b>cùng một</b> số $k$.</div>`,
            say: "Lý thuyết thứ ba, tiêu chuẩn thẳng hàng. Với A khác B, ba điểm A, B, C thẳng hàng khi và chỉ khi vector A C bằng k nhân vector A B. Điều quan trọng là cùng một số k phải đúng cho cả ba tọa độ. Nếu hai tọa độ cho k bằng ba mà tọa độ còn lại cho số khác thì ba điểm không thẳng hàng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6, §3.7 (b)</span>$\vec u\parallel\vec v\iff\vec u\times\vec v=\vec O$</div>$$\vec u\times\vec v=(u_2v_3-u_3v_2,$$$$u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$$`,
            say: "Lý thuyết thứ tư, cho cách hai. Hai vector cùng phương khi và chỉ khi tích hữu hướng của chúng bằng vector không. Công thức tọa độ: thành phần thứ nhất là u hai v ba trừ u ba v hai. Thành phần thứ hai là u ba v một trừ u một v ba. Thành phần thứ ba là u một v hai trừ u hai v một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1; Ch. II §2.9, Ch. III §2.6</span>Đường $AB$: $M=A+t\,\overrightarrow{AB}$.<br>$\overrightarrow{AB},\overrightarrow{AC}$ cùng phương $\iff$ ma trận 2 dòng đó có <b>hạng</b> $\le1$.</div>`,
            say: "Lý thuyết thứ năm, cho cách ba và cách bốn. Phương trình tham số của đường thẳng A B: điểm M bằng điểm A cộng t lần vector A B, mục bốn chấm một. Còn theo chương hai và chương ba, hai vector cùng phương khi ma trận có hai dòng là hai vector đó có hạng không quá một, vì một dòng là bội của dòng kia." }
        ]}
      ]},

      /* ================= MINH HỌA ================= */
      { sec: "Minh họa — Độ dài và trung điểm", title: "Các phép tính khác của dạng", scenes: [
        { title: "Độ dài, khoảng cách, trung điểm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $A(1,2,3)$, $B(2,4,5)$: tính $\overrightarrow{AB}$, độ dài $AB$ và trung điểm $I$ của $AB$.</div>`,
            say: "Trước khi giải ví dụ, ta luyện các phép tính còn lại của dạng. Em hãy dừng video và thử làm theo cách này trước. Vẫn hai điểm A một, hai, ba và B hai, bốn, năm. Hãy tính tọa độ vector A B, khoảng cách từ A đến B, và tọa độ trung điểm I của đoạn A B.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=(2-1,\ 4-2,\ 5-3)=(1,2,2)$</span></div><div class="step"><b class="n">2</b><span>$AB=\sqrt{1+4+4}=\sqrt9=3$</span></div>`,
            say: "Vector A B bằng ngọn trừ gốc: hai trừ một bằng một, bốn trừ hai bằng hai, năm trừ ba bằng hai. Vậy vector A B bằng một, hai, hai. Độ dài: một bình phương cộng hai bình phương cộng hai bình phương, bằng một cộng bốn cộng bốn, bằng chín. Căn chín bằng ba. Vậy A B bằng ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$I=\left(\frac{1+2}2,\ \frac{2+4}2,\ \frac{3+5}2\right)$</span></div>$$I=\left(\frac32,\ 3,\ 4\right)$$`,
            say: "Trung điểm I: hoành độ bằng một cộng hai chia hai, bằng ba phần hai. Tung độ bằng hai cộng bốn chia hai, bằng ba. Cao độ bằng ba cộng năm chia hai, bằng bốn. Chú ý trung điểm dùng phép cộng, còn vector A B dùng phép trừ, đừng lẫn hai phép này." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tọa độ tỉ lệ AC = k AB", title: "Tìm k từ thành phần không chứa m (≈ 1 phút)", scenes: [
        { title: "Giải ví dụ bằng Cách 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\overrightarrow{AB}$, $\overrightarrow{AC}$, rồi tìm $k$ sao cho $\overrightarrow{AC}=k\overrightarrow{AB}$.</div>`,
            say: "Cách một, tọa độ tỉ lệ. Em hãy dừng video và thử làm theo cách này trước. Tính vector A B và vector A C bằng quy tắc ngọn trừ gốc. Sau đó tìm số k sao cho vector A C bằng k nhân vector A B. Hãy tìm k từ những thành phần không chứa tham số m.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=(1,2,2)$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{AC}=(m-1,\ 8-2,\ 9-3)$</span></div>$$\overrightarrow{AC}=(m-1,\ 6,\ 6)$$`,
            say: "Vector A B bằng một, hai, hai như đã tính. Vector A C bằng C trừ A: m trừ một; tám trừ hai bằng sáu; chín trừ ba bằng sáu. Vậy vector A C bằng m trừ một, sáu, sáu." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 2: $6=k\cdot2\Rightarrow k=3$</span></div><div class="step"><b class="n">4</b><span>Thành phần 3: $6=k\cdot2\Rightarrow k=3$ ✔ khớp nhau</span></div>`,
            say: "Viết điều kiện vector A C bằng k nhân vector A B theo từng thành phần. Thành phần thứ hai: sáu bằng k nhân hai, nên k bằng ba. Thành phần thứ ba: sáu bằng k nhân hai, cũng cho k bằng ba. Hai giá trị khớp nhau, điều này rất quan trọng. Nếu chúng khác nhau thì không có m nào thỏa mãn." },
          { html: R`<div class="step"><b class="n">5</b><span>Thành phần 1: $m-1=3\cdot1\Rightarrow m=4$</span></div><div class="box sum"><span class="lbl">Cách 1</span>$m=4$; khi đó $\overrightarrow{AC}=3\overrightarrow{AB}$.</div>`,
            say: "Thành phần thứ nhất: m trừ một bằng k nhân một, tức bằng ba. Vậy m bằng bốn. Kết luận: ba điểm A, B, C thẳng hàng khi m bằng bốn, và khi đó vector A C bằng ba lần vector A B. Cách một chỉ mất khoảng một phút, gần như nhẩm được." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại</span>$C(4,8,9)$: $\overrightarrow{AC}=(3,6,6)$, $AC=\sqrt{81}=9=3\cdot AB$ ✔</div>`,
            say: "Thử lại nhanh. Với m bằng bốn, C là bốn, tám, chín, vector A C bằng ba, sáu, sáu. Độ dài A C bằng căn của chín cộng ba mươi sáu cộng ba mươi sáu, bằng căn tám mươi mốt, bằng chín. Đúng bằng ba lần A B, vì A B bằng ba. Hai kết quả ăn khớp với nhau." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tích hữu hướng AB × AC = O", title: "Ba thành phần cùng bằng 0 (≈ 2 phút)", scenes: [
        { title: "Giải ví dụ bằng Cách 2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\overrightarrow{AB}\times\overrightarrow{AC}$ theo $m$, rồi cho bằng vector không.</div>`,
            say: "Cách hai, dùng tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Tính tích hữu hướng của vector A B bằng một, hai, hai và vector A C bằng m trừ một, sáu, sáu. Sau đó cho cả ba thành phần bằng không và giải ra m.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Thành phần 1: $2\cdot6-2\cdot6=0$</span></div><div class="step"><b class="n">2</b><span>Thành phần 2: $2(m-1)-1\cdot6=2m-8$</span></div>`,
            say: "Thành phần thứ nhất: u hai v ba trừ u ba v hai, bằng hai nhân sáu trừ hai nhân sáu, bằng không. Thành phần thứ hai: u ba v một trừ u một v ba, bằng hai nhân m trừ một, trừ một nhân sáu. Khai triển: hai m trừ hai trừ sáu, bằng hai m trừ tám." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 3: $1\cdot6-2(m-1)=8-2m$</span></div>$$\overrightarrow{AB}\times\overrightarrow{AC}=(0,\ 2m-8,\ 8-2m)$$`,
            say: "Thành phần thứ ba: u một v hai trừ u hai v một, bằng một nhân sáu trừ hai nhân m trừ một. Tức là sáu trừ hai m cộng hai, bằng tám trừ hai m. Vậy tích hữu hướng bằng không, hai m trừ tám, tám trừ hai m." },
          { html: R`<div class="box sum"><span class="lbl">Cách 2</span>$\times=\vec O\iff 2m-8=0\iff m=4$. ≈ 2 phút.</div><div class="callout">Đề hỏi thêm diện tích tam giác $ABC$ thì dùng luôn: $S=\frac12\|\times\|$.</div>`,
            say: "Tích hữu hướng bằng vector không khi và chỉ khi cả ba thành phần bằng không. Thành phần đầu đã bằng không sẵn. Hai thành phần còn lại cùng cho m bằng bốn. Cách này mất khoảng hai phút. Ưu điểm: nếu đề còn hỏi diện tích tam giác thì em dùng luôn một nửa độ dài của tích hữu hướng." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Phương trình tham số của đường AB", title: "Thay C vào đường thẳng (≈ 2 phút)", scenes: [
        { title: "Giải ví dụ bằng Cách 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết phương trình tham số đường $AB$, rồi tìm $t$ và $m$ để $C$ nằm trên đường đó.</div>`,
            say: "Cách ba, viết đường thẳng A B rồi thay C vào. Em hãy dừng video và thử làm theo cách này trước. Viết phương trình tham số của đường thẳng đi qua A và B. Sau đó tìm tham số t sao cho điểm C thuộc đường đó, và từ đó suy ra m.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Qua $A(1,2,3)$, chỉ phương $(1,2,2)$:</span></div>$$x=1+t$$$$y=2+2t$$$$z=3+2t$$`,
            say: "Đường thẳng A B đi qua A một, hai, ba với vector chỉ phương là vector A B bằng một, hai, hai. Phương trình tham số: x bằng một cộng t, y bằng hai cộng hai t, z bằng ba cộng hai t. Khi t bằng không ta được điểm A, khi t bằng một ta được điểm B." },
          { html: R`<div class="step"><b class="n">2</b><span>$y_C=8$: $2+2t=8\Rightarrow t=3$</span></div><div class="step"><b class="n">3</b><span>$z_C$: $3+2\cdot3=9$ ✔</span></div>`,
            say: "Điểm C thuộc đường khi có một giá trị t cho đúng cả ba tọa độ. Dùng tung độ trước: hai cộng hai t bằng tám, nên t bằng ba. Kiểm cao độ: ba cộng hai nhân ba bằng chín, đúng bằng cao độ của C. Nếu bước kiểm này sai thì C không thể nằm trên đường thẳng." },
          { html: R`<div class="step"><b class="n">4</b><span>Hoành độ: $m=1+t=1+3=4$</span></div><div class="box sum"><span class="lbl">Cách 3</span>$m=4$. ≈ 2 phút.</div><div class="callout">Lợi khi phải kiểm <b>nhiều điểm</b> trên cùng một đường.</div>`,
            say: "Cuối cùng hoành độ: m bằng một cộng t, bằng một cộng ba, bằng bốn. Kết quả trùng với hai cách trước. Cách này đáng dùng khi đề hỏi nhiều điểm có cùng nằm trên một đường thẳng hay không, vì chỉ cần viết phương trình một lần rồi thay từng điểm." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Hạng của ma trận hai dòng AB, AC", title: "Khử Gauss một bước (≈ 2 phút)", scenes: [
        { title: "Giải ví dụ bằng Cách 4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập ma trận hai dòng $\overrightarrow{AB}$, $\overrightarrow{AC}$, khử dòng 2, tìm $m$ để hạng bằng $1$.</div>`,
            say: "Cách bốn, dùng hạng ma trận của chương hai và chương ba. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận hai dòng ba cột, dòng một là vector A B, dòng hai là vector A C. Khử phần tử đầu của dòng hai, rồi tìm m để hạng của ma trận bằng một.", wait: 60 },
          { html: R`$$\begin{pmatrix}1&2&2\\m-1&6&6\end{pmatrix}$$<div class="callout">Phép biến đổi: $D_2-(m-1)D_1$.</div>`,
            say: "Ma trận: dòng một là một, hai, hai; dòng hai là m trừ một, sáu, sáu. Phần tử đầu dòng một bằng một, rất tiện làm trụ. Ta lấy dòng hai trừ đi m trừ một lần dòng một. Phép biến đổi này không làm thay đổi hạng." },
          { html: R`$$\begin{pmatrix}1&2&2\\0&8-2m&8-2m\end{pmatrix}$$<div class="callout">$6-2(m-1)=8-2m$</div>`,
            say: "Dòng hai mới. Thành phần đầu thành không. Thành phần thứ hai: sáu trừ hai nhân m trừ một, bằng tám trừ hai m. Thành phần thứ ba cũng là tám trừ hai m. Dòng một giữ nguyên." },
          { html: R`<div class="box sum"><span class="lbl">Cách 4</span>Hạng $=1\iff 8-2m=0\iff m=4$. ≈ 2 phút.</div>`,
            say: "Dòng một luôn khác không. Vậy hạng bằng một khi và chỉ khi dòng hai bằng không toàn bộ, tức tám trừ hai m bằng không, được m bằng bốn. Nếu dòng hai còn phần tử khác không thì hạng bằng hai, hai vector độc lập tuyến tính, ba điểm không thẳng hàng." }
        ]}
      ]},

      /* ================= KIỂM ĐỦ BA THÀNH PHẦN ================= */
      { sec: "Kiểm đủ ba thành phần", title: "Đổi một số trong đề: C(m, 8, 10)", scenes: [
        { title: "Khi không có m nào", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giữ $A$, $B$, đổi $C(m,8,10)$. Có $m$ nào để ba điểm thẳng hàng không?</div>`,
            say: "Bây giờ một biến thể để thấy bẫy quan trọng nhất của dạng. Em hãy dừng video và thử làm theo cách này trước. Giữ nguyên A và B, chỉ đổi cao độ của C thành mười, tức C là m, tám, mười. Hỏi có giá trị m nào làm cho ba điểm thẳng hàng không?", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AC}=(m-1,\ 6,\ 7)$</span></div><div class="step"><b class="n">2</b><span>Thành phần 2: $k=\frac62=3$</span></div><div class="step"><b class="n">3</b><span>Thành phần 3: $k=\frac72$</span></div>`,
            say: "Vector A C bây giờ bằng m trừ một, sáu, bảy, vì mười trừ ba bằng bảy. So với vector A B bằng một, hai, hai. Thành phần thứ hai cho k bằng sáu chia hai, bằng ba. Thành phần thứ ba cho k bằng bảy chia hai. Hai giá trị khác nhau." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$3\neq\frac72$ ⇒ <b>không có</b> $m$ nào.</div><div class="callout">Chỉ xét hoành và tung độ sẽ ra $m=4$ — <b>sai</b>.</div>`,
            say: "Vì không có số k nào đúng cho cả hai thành phần, nên với mọi m ba điểm không thẳng hàng. Nếu em chỉ xét hai thành phần đầu, em sẽ ra k bằng ba và m bằng bốn, rồi kết luận sai. Vì vậy luôn phải kiểm đủ cả ba thành phần." }
        ]}
      ]},

      /* ================= BẪY ĐỊNH THỨC ================= */
      { sec: "Bẫy định thức", title: "det(OA, OB, OC) = 0 không suy ra thẳng hàng", scenes: [
        { title: "Vì sao định thức đó chưa đủ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em thử nghĩ</span>Với $(1,0,0)$, $(0,1,0)$, $(1,1,0)$: định thức ba dòng này bằng bao nhiêu? Ba điểm có thẳng hàng không?</div>`,
            say: "Một bẫy nữa: nhiều bạn lập định thức cấp ba với ba dòng là tọa độ của A, B, C rồi cho bằng không. Em hãy dừng video và thử làm theo cách này trước. Xét ba điểm một, không, không; không, một, không; và một, một, không. Định thức bằng bao nhiêu, và ba điểm có thẳng hàng không?", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cột 3 toàn số $0$ ⇒ định thức $=0$.</span></div><div class="step"><b class="n">2</b><span>Hai vector nối điểm đầu: $(-1,1,0)$, $(0,1,0)$ — <b>không tỉ lệ</b>.</span></div>`,
            say: "Cột thứ ba toàn số không, nên định thức bằng không. Nhưng hai vector đi từ điểm thứ nhất tới hai điểm kia là trừ một, một, không và không, một, không. Chúng không tỉ lệ. Vậy ba điểm này không thẳng hàng, mặc dù định thức bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Ý nghĩa đúng (§3.7)</span>$\det(\overrightarrow{OA},\overrightarrow{OB},\overrightarrow{OC})=0$<br>$\iff O,A,B,C$ <b>đồng phẳng</b>, chưa phải thẳng hàng.</div>`,
            say: "Vì sao? Định thức đó chính là tích hỗn hợp của ba vector O A, O B, O C. Theo mục ba chấm bảy, nó bằng không khi ba vector đồng phẳng, tức bốn điểm O, A, B, C cùng nằm trên một mặt phẳng. Đồng phẳng yếu hơn thẳng hàng rất nhiều." },
          { html: R`<div class="callout">Với $C(m,8,10)$: định thức $=8-2m$, bằng $0$ khi $m=4$. Nhưng ở trên, $C(4,8,10)$ <b>không</b> thẳng hàng với $A,B$.</div>`,
            say: "Thấy rõ hơn với biến thể lúc nãy. Với C là m, tám, mười, định thức của ba vector O A, O B, O C bằng tám trừ hai m, bằng không khi m bằng bốn. Nhưng ta đã chứng minh không có m nào cho thẳng hàng. Vậy dùng định thức này để kết luận thẳng hàng là sai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Tỉ lệ</td><td>§1.3, §3.2,<br>§3.4</td><td>≈ 1 phút</td><td>Có tham số</td></tr><tr><td>2. Hữu hướng</td><td>§3.6, §3.7</td><td>≈ 2 phút</td><td>Hỏi thêm diện tích</td></tr><tr><td>3. Tham số</td><td>Ch. I §4.1</td><td>≈ 2 phút</td><td>Nhiều điểm</td></tr><tr><td>4. Hạng</td><td>Ch. II §2.9<br>Ch. III §2.6</td><td>≈ 2 phút</td><td>Kiểm chéo</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Cách một, tọa độ tỉ lệ, khoảng một phút, tốt nhất khi có tham số. Cách hai, tích hữu hướng, khoảng hai phút, dùng khi đề hỏi thêm diện tích hoặc số liệu xấu. Cách ba, phương trình tham số, khoảng hai phút, dùng khi có nhiều điểm trên một đường. Cách bốn, hạng ma trận, khoảng hai phút, dùng để kiểm chéo." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ mẫu</span><b>Cách 1</b>: nhẩm $k=3$ từ thành phần <b>không chứa</b> $m$, rồi $m-1=3$.</div>`,
            say: "Cho ví dụ mẫu, cách nên chọn là cách một. Em nhẩm k bằng ba từ tung độ và cao độ, là những thành phần không chứa tham số, rồi suy ra m trừ một bằng ba, tức m bằng bốn. Ba dòng là xong bài, không cần tính tích hữu hướng." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung của dạng 2</span><b>Có tham số</b> ⇒ so tỉ lệ.<br><b>Số xấu, hỏi diện tích</b> ⇒ $\overrightarrow{AB}\times\overrightarrow{AC}$.<br><b>Nhiều điểm một đường</b> ⇒ phương trình tham số.</div>`,
            say: "Quy tắc chung cho cả dạng. Có tham số thì so tỉ lệ tọa độ. Ba điểm toàn số xấu, hoặc đề hỏi thêm diện tích tam giác, thì tính tích hữu hướng. Nhiều điểm cùng được hỏi có nằm trên một đường không, thì viết phương trình tham số một lần rồi thay từng điểm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn “bước đi”</span>$A\to B$: $y$ tăng $2$.<br>$A\to C$: $y$ tăng $6$.<br>⇒ $C$ đi $3$ lần đoạn $AB$ ⇒ $x$ tăng $3$: $m=1+3=4$.</div>`,
            say: "Mẹo nhìn nhanh, nhìn bước đi. Từ A đến B, tung độ tăng hai. Từ A đến C, tung độ tăng sáu. Vậy C đi ba lần đoạn A B kể từ A. Khi đó hoành độ cũng phải tăng ba lần một, tức tăng ba. Hoành độ của A là một, nên m bằng bốn. Em nhẩm được trong mười giây." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây</span>$\overrightarrow{BC}=C-B=(2,4,4)=2\overrightarrow{AB}$ ✔</div>`,
            say: "Cách thử lại hai mươi giây. Với m bằng bốn, tính vector B C bằng C trừ B: bốn trừ hai bằng hai, tám trừ bốn bằng bốn, chín trừ năm bằng bốn. Vector B C bằng hai, bốn, bốn, đúng bằng hai lần vector A B. Cả ba điểm nằm trên cùng một đường thẳng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Lấy gốc trừ ngọn.<br>• Chỉ kiểm 2 trong 3 thành phần.<br>• Dùng $\det(\overrightarrow{OA},\overrightarrow{OB},\overrightarrow{OC})=0$ để kết luận thẳng hàng.<br>• Quên căn khi tính độ dài.</div>`,
            say: "Bốn lỗi hay gặp. Một: lấy tọa độ gốc trừ tọa độ ngọn, dấu bị đảo. Hai: chỉ kiểm hai trong ba thành phần. Ba: dùng định thức của O A, O B, O C để kết luận thẳng hàng, sai vì đó chỉ là đồng phẳng. Bốn: tính độ dài mà quên lấy căn bậc hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 2", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ví dụ mẫu</span>$A,B,C$ thẳng hàng $\iff m=4$, khi đó $\overrightarrow{AC}=3\overrightarrow{AB}$.</div><div class="chips"><span class="chip c1">Ngọn − gốc</span><span class="chip c2">Độ dài: có căn</span><span class="chip c3">Đủ ba thành phần</span></div>`,
            say: "Tóm tắt dạng hai. Ví dụ mẫu: ba điểm thẳng hàng khi và chỉ khi m bằng bốn, lúc đó vector A C bằng ba lần vector A B. Ba điều cần nhớ: tọa độ vector là ngọn trừ gốc; độ dài phải lấy căn; và khi xét thẳng hàng phải kiểm đủ cả ba thành phần." },
          { html: R`<div class="callout">🎯 Đi thi: tính $\overrightarrow{AB}$, $\overrightarrow{AC}$ → tìm $k$ từ thành phần không có tham số → kiểm cả ba → kết luận.</div>`,
            say: "Chiến lược khi đi thi. Tính hai vector A B và A C. Tìm k từ thành phần không chứa tham số. Kiểm lại bằng tất cả thành phần còn lại. Cuối cùng mới kết luận giá trị tham số, và nếu có mâu thuẫn thì trả lời là không tồn tại. Em hãy tự giải lại ví dụ này bằng cả bốn cách nhé." }
        ]}
      ]}
    ]
  };
})();
