/* Video giải bài — Chương 0, d14: Dạng 14 — Kiểm tra nhóm / vành / trường (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d14"] = {
    id: "g-d14", title: "Dạng 14 — Kiểm tra nhóm, vành, trường: danh sách tiên đề, cách bác bỏ và ví dụ Z6", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 14 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>$\mathbb Z_6$ có là trường không?</div>`,
            say: "Chào em. Đây là video về dạng mười bốn của chương không: kiểm tra một tập cùng phép toán có phải là nhóm, vành hay trường. Ví dụ mẫu hỏi: vành Z sáu, tức tập các lớp đồng dư theo môđun sáu, có phải là một trường không. Nghe thì trừu tượng, nhưng em yên tâm, mình đi từng bước nhỏ, và mỗi dấu bằng đều có lý do." },
          { html: R`<div class="chips"><span class="chip c1">Tập: $\mathbb Z_6$</span><span class="chip c2">Phép toán: cộng, nhân lớp</span><span class="chip c3">Hỏi: có là trường?</span></div>$$\mathbb Z_6=\{[0],[1],[2],[3],[4],[5]\}$$`,
            say: "Thầy gạch chân. Tập là Z sáu, gồm sáu lớp: lớp không, lớp một, lớp hai, lớp ba, lớp bốn, lớp năm. Phép toán là cộng và nhân các lớp. Câu hỏi là có hay không. Câu trả lời sẽ là không, nhưng điểm số nằm ở chỗ em giải thích được tại sao không." },
          { html: R`<div class="callout">Video này dạy <b>cả dạng</b>: danh sách cần kiểm, bắt đầu từ tính đóng; muốn bác bỏ thì chỉ cần <b>một phản ví dụ</b>. Sau hai ví dụ khởi động mới giải $\mathbb Z_6$.</div>`,
            say: "Video hôm nay dạy cả dạng bài, không chỉ riêng Z sáu. Em sẽ có một danh sách tiên đề cần kiểm tra, biết bắt đầu từ đâu, và biết cách bác bỏ thật nhanh. Trước khi giải Z sáu, mình khởi động bằng hai ví dụ nhỏ rất quen, để em thấy quy trình chạy như thế nào." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng kiểm tra cấu trúc", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Khi nào nhận ra dạng 14?</span>Đề cho một <b>tập</b> và <b>phép toán</b>, hỏi có phải <b>nhóm</b>, <b>vành</b>, <b>trường</b> không.</div>`,
            say: "Cách nhận ra dạng này rất đơn giản. Đề đưa cho em một tập hợp và một hoặc hai phép toán, rồi hỏi nó có phải là nhóm, là vành, hay là trường không. Gặp đề như vậy, đừng tìm công thức gì cả. Việc duy nhất phải làm là đối chiếu với định nghĩa." },
          { html: R`<div class="step"><b class="n">1</b><span>Kiểm tra phép toán <b>đóng</b>.</span></div><div class="step"><b class="n">2</b><span>Muốn nói <b>là</b>: kiểm đủ mọi tiên đề.</span></div><div class="step"><b class="n">3</b><span>Muốn nói <b>không</b>: một phản ví dụ.</span></div>`,
            say: "Quy trình chung của dạng có ba ý. Một, kiểm tra phép toán đóng, nghĩa là kết quả vẫn nằm trong tập. Hai, nếu kết luận là có, em phải kiểm đủ mọi tiên đề, thiếu một cái là thiếu điểm. Ba, nếu kết luận là không, em chỉ cần chỉ ra một tiên đề bị vi phạm bằng một ví dụ cụ thể, rồi dừng lại." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ước của không</span><span class="chip c2">Cách 2: hàng của $[2]$</span><span class="chip c3">Cách 3: chẵn lẻ</span><span class="chip c4">Cách 4: định lý về $\mathbb Z_n$</span></div>`,
            say: "Riêng câu Z sáu có bốn cách. Cách một, chỉ ra ước của không. Cách hai, liệt kê các tích của lớp hai với mọi lớp. Cách ba, dùng tính chẵn lẻ. Cách bốn, trích dẫn định lý Z n là trường khi và chỉ khi n là số nguyên tố. Mình sẽ làm đủ cả bốn rồi so sánh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Danh sách tiên đề (Ch. 0, mục 1.1 – 1.4)", scenes: [
        { title: "Đóng, nhóm, vành, trường", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">§1.1 — phép toán hai ngôi</span>$\star$ là ánh xạ từ $A\times A$ vào $A$:<br>$x,y\in A\Rightarrow x\star y\in A$ (<b>tính đóng</b>).</div>`,
            say: "Trước hết là mục một chấm một. Một phép toán hai ngôi trên A là một ánh xạ từ A tích A vào chính A. Nói bằng lời: lấy hai phần tử bất kỳ của A, kết quả phải lại thuộc A. Đó là tính đóng. Ví dụ tập số lẻ với phép cộng không đóng, vì một cộng một bằng hai là số chẵn." },
          { html: R`<div class="box def"><span class="lbl">§1.2 — nhóm $(G,\star)$, $G\ne\varnothing$</span><b>G1</b> kết hợp<br><b>G2</b> có phần tử đơn vị $e$<br><b>G3</b> mọi phần tử đều khả nghịch<br><b>G4</b> giao hoán ⇒ nhóm Abel</div>`,
            say: "Mục một chấm hai, nhóm. Tập G khác rỗng cùng một phép toán là nhóm nếu thỏa ba điều: G một, phép toán kết hợp; G hai, có phần tử đơn vị; G ba, mọi phần tử đều có phần tử nghịch đảo. Nếu thêm điều thứ tư là giao hoán thì gọi là nhóm Abel. Nhớ ba chữ: kết hợp, đơn vị, nghịch đảo." },
          { html: R`<div class="box def"><span class="lbl">§1.3 — vành $(R,+,\cdot)$</span><b>R1</b> $(R,+)$ là nhóm Abel<br><b>R2</b> nhân kết hợp<br><b>R3</b> phân phối hai phía</div>`,
            say: "Mục một chấm ba, vành, có hai phép toán cộng và nhân. R một: tập đó với phép cộng là một nhóm Abel. R hai: phép nhân kết hợp. R ba: phép nhân phân phối về hai phía đối với phép cộng. Chú ý, vành trong giáo trình không đòi phải có số một, cũng không đòi phép nhân giao hoán." },
          { html: R`<div class="box def"><span class="lbl">§1.4 — trường $(K,+,\cdot)$</span>Vành giao hoán, có $1\ne0$, và mọi $x\ne0$ đều có $x^{-1}$.<br>Đầy đủ: chín điều kiện F1–F9.</div>`,
            say: "Mục một chấm bốn, trường. Trường là một vành giao hoán có phần tử đơn vị một khác không, và mọi phần tử khác không đều có nghịch đảo. Giáo trình viết đầy đủ thành chín điều kiện, từ F một đến F chín. Điểm mới so với vành là điều kiện có nghịch đảo, chính là F bảy." },
          { html: R`<table class="mini"><tr><td><b>Cộng</b></td><td><b>Nhân</b></td></tr><tr><td>F1 kết hợp</td><td>F5 kết hợp</td></tr><tr><td>F2 có $0$</td><td>F6 có $1\ne0$</td></tr><tr><td>F3 có $-x$</td><td>F7 có $x^{-1}$</td></tr><tr><td>F4 giao hoán</td><td>F8 giao hoán</td></tr></table><div class="callout">F9: $x(y+z)=xy+xz$</div>`,
            say: "Đây là bảng chín điều kiện xếp thành hai cột cho dễ nhớ. Cột cộng: kết hợp, có số không, có số đối, giao hoán. Cột nhân: kết hợp, có số một khác không, có nghịch đảo, giao hoán. Cuối cùng F chín là phân phối. Riêng F bảy chỉ đòi nghịch đảo cho phần tử khác không." },
          { html: R`<div class="box thm"><span class="lbl">Phép toán trên $\mathbb Z_6$ (§1.3)</span>$$[a]+[b]=[a+b]$$$$[a][b]=[ab]$$Tính bình thường rồi lấy <b>số dư</b> khi chia cho $6$.</div>`,
            say: "Cuối cùng là cách tính trong Z sáu. Cộng hai lớp là lớp của tổng, nhân hai lớp là lớp của tích. Thực hành thì em tính như số bình thường, rồi lấy số dư khi chia cho sáu. Ví dụ lớp bốn nhân lớp năm bằng lớp hai mươi, hai mươi chia sáu dư hai, nên bằng lớp hai." }
        ]}
      ]},

      /* ================= KHỞI ĐỘNG ================= */
      { sec: "Ví dụ khởi động", title: "Hai ví dụ nhỏ để quen quy trình", scenes: [
        { title: "(ℤ, ·) và (ℚ \\ {0}, ·)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>a) $(\mathbb Z,\cdot)$ có là nhóm không?<br>b) $(\mathbb Q\setminus\{0\},\cdot)$ có là nhóm Abel không?</div>`,
            say: "Khởi động. Em hãy dừng video và thử làm trước hai câu này. Câu a: tập số nguyên với phép nhân có là nhóm không. Câu b: tập số hữu tỉ bỏ số không, với phép nhân, có là nhóm Abel không. Hãy đi theo đúng thứ tự: đóng, kết hợp, đơn vị, nghịch đảo, giao hoán.", wait: 90 },
          { html: R`<div class="step"><b class="n">a1</b><span>Đóng ✔: tích hai số nguyên là số nguyên.</span></div><div class="step"><b class="n">a2</b><span>Kết hợp ✔ (tính chất của $\mathbb Z$).</span></div><div class="step"><b class="n">a3</b><span>Đơn vị ✔: $e=1$.</span></div>`,
            say: "Câu a. Tính đóng đúng, vì tích hai số nguyên là số nguyên. Kết hợp đúng, đó là tính chất quen thuộc của phép nhân số nguyên. Phần tử đơn vị là một, vì x nhân một bằng một nhân x bằng x. Ba điều đầu đều ổn, bây giờ đến nghịch đảo." },
          { html: R`<div class="box warn"><span class="lbl">a4 — G3 sai</span>$0\cdot x=0\ne1$ với mọi $x$<br>⇒ $0$ không khả nghịch.</div><div class="callout">Vậy $(\mathbb Z,\cdot)$ <b>không</b> là nhóm.</div>`,
            say: "Nghịch đảo thì sai. Lấy số không: không nhân với x nào cũng bằng không, không bao giờ bằng một. Vậy số không không có nghịch đảo, vi phạm G ba. Chỉ một phản ví dụ này là đủ để kết luận tập số nguyên với phép nhân không là nhóm. Em không cần kiểm thêm gì nữa." },
          { html: R`<div class="step"><b class="n">b1</b><span>Đóng ✔: $a\ne0$, $b\ne0$ ⇒ $ab\ne0$, và $ab\in\mathbb Q$.</span></div><div class="step"><b class="n">b2</b><span>Kết hợp ✔: $(ab)c=a(bc)$.</span></div><div class="step"><b class="n">b3</b><span>Đơn vị ✔: $1\ne0$.</span></div>`,
            say: "Câu b. Tính đóng cần chú ý: tích hai số hữu tỉ khác không vẫn là số hữu tỉ, và vẫn khác không, nên không rơi ra ngoài tập. Kết hợp đúng vì đó là tính chất của số hữu tỉ. Đơn vị là số một, và số một nằm trong tập vì một khác không." },
          { html: R`<div class="step"><b class="n">b4</b><span>Nghịch đảo ✔: $x=\dfrac pq\ne0$ thì $x^{-1}=\dfrac qp$.</span></div><div class="step"><b class="n">b5</b><span>Giao hoán ✔: $ab=ba$.</span></div><div class="callout">⇒ nhóm Abel.</div>`,
            say: "Nghịch đảo: x bằng p phần q khác không thì p khác không, nên q phần p có nghĩa, vẫn là số hữu tỉ khác không, và nhân với x bằng một. Giao hoán cũng đúng. Kết luận, tập số hữu tỉ bỏ số không với phép nhân là một nhóm Abel. Chỉ bỏ một số không mà kết luận đổi hẳn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ước của không", title: "Chỉ ra [2][3] = [0] (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm hai lớp <b>khác</b> $[0]$ có tích <b>bằng</b> $[0]$ trong $\mathbb Z_6$, rồi suy ra $\mathbb Z_6$ không là trường.</div>`,
            say: "Cách một, ước của không. Em hãy dừng video và thử làm theo cách này trước. Tìm hai lớp đều khác lớp không, mà nhân với nhau lại ra lớp không. Sau đó suy ra vì sao một trong hai lớp đó không thể có nghịch đảo. Đây là chỗ phải lập luận cẩn thận.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>$\mathbb Z_6$ đóng: số dư luôn thuộc $0,\dots,5$. Nó là vành giao hoán có đơn vị $[1]\ne[0]$.</span></div>`,
            say: "Bước một, nhìn tổng quát. Z sáu đóng với cả hai phép toán, vì chia cho sáu thì dư luôn nằm từ không đến năm. Các tính chất kết hợp, giao hoán, phân phối được thừa hưởng từ số nguyên, và có đơn vị lớp một khác lớp không. Vậy Z sáu là vành giao hoán có đơn vị. Chỉ còn hỏi F bảy." },
          { html: R`<div class="step"><b class="n">2</b><span>Hai lớp khác $[0]$: $[2]\ne[0]$, $[3]\ne[0]$.</span></div>$$[2]\cdot[3]=[6]=[0]$$`,
            say: "Bước hai. Lớp hai khác lớp không, vì hai không chia hết cho sáu. Lớp ba cũng khác lớp không. Nhưng lớp hai nhân lớp ba bằng lớp sáu, mà sáu chia sáu dư không, nên bằng lớp không. Hai số khác không nhân nhau ra không, điều này ở số thực không thể xảy ra. Người ta gọi đây là ước của không." },
          { html: R`<div class="step"><b class="n">3</b><span>Phản chứng: giả sử $\mathbb Z_6$ là trường. Theo <b>F7</b>, $[2]\ne[0]$ có $[2]^{-1}$.</span></div>`,
            say: "Bước ba, phản chứng. Giả sử Z sáu là trường. Khi đó theo điều kiện F bảy, mọi phần tử khác không đều có nghịch đảo, mà lớp hai khác lớp không, nên lớp hai có nghịch đảo, ta ký hiệu là lớp hai mũ trừ một. Bây giờ mình tính lớp ba theo hai cách để ra mâu thuẫn." },
          { html: R`<div class="step"><b class="n">4</b><span><b>F6</b>, rồi <b>F7</b></span></div>$$[3]=[1][3]$$$$=\big([2]^{-1}[2]\big)[3]$$`,
            say: "Bước bốn. Dấu bằng thứ nhất: lớp ba bằng lớp một nhân lớp ba, vì lớp một là phần tử đơn vị, đó là F sáu. Dấu bằng thứ hai: thay lớp một bằng lớp hai mũ trừ một nhân lớp hai, vì đó chính là định nghĩa nghịch đảo, điều kiện F bảy. Chú ý hai dấu bằng, hai lý do khác nhau." },
          { html: R`<div class="step"><b class="n">5</b><span><b>F5</b> (kết hợp), rồi bước 2</span></div>$$=[2]^{-1}\big([2][3]\big)$$$$=[2]^{-1}[0]=[0]$$`,
            say: "Bước năm. Dấu bằng thứ ba: chuyển dấu ngoặc, nhờ tính kết hợp của phép nhân, điều kiện F năm. Dấu bằng thứ tư: trong ngoặc là lớp hai nhân lớp ba, bằng lớp không theo bước hai. Cuối cùng lớp nào nhân lớp không cũng ra lớp không. Vậy ta được lớp ba bằng lớp không." },
          { html: R`<div class="box warn"><span class="lbl">Mâu thuẫn</span>$[3]=[0]$ trái với $[3]\ne[0]$.<br>⇒ $[2]$ không khả nghịch ⇒ <b>$\mathbb Z_6$ không là trường</b>.</div>`,
            say: "Nhưng ta đã biết lớp ba khác lớp không. Đây là mâu thuẫn. Vậy giả sử sai: lớp hai không có nghịch đảo, điều kiện F bảy bị vi phạm, và Z sáu không là trường. Toàn bộ lời giải chỉ có vài dòng, và không cần bảng nhân nào cả." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Hàng của [2] trong bảng nhân", title: "Thử mọi khả năng (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $[2]\cdot[k]$ với $k=0,1,\dots,5$. Có khi nào được $[1]$ không?</div>`,
            say: "Cách hai, liệt kê. Em hãy dừng video và thử làm theo cách này trước. Tính lớp hai nhân với từng lớp từ không đến năm, ghi lại sáu kết quả. Rồi tự hỏi: có kết quả nào bằng lớp một không. Nếu không có thì lớp hai không có nghịch đảo.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Tích thường: $0,2,4,6,8,10$.</span></div><div class="step"><b class="n">2</b><span>Số dư mod $6$: $0,2,4,0,2,4$.</span></div>`,
            say: "Bước một: hai nhân không, một, hai, ba, bốn, năm lần lượt bằng không, hai, bốn, sáu, tám, mười. Bước hai: lấy số dư khi chia cho sáu, được không, hai, bốn, không, hai, bốn. Vậy các tích của lớp hai chỉ nhận ba giá trị: lớp không, lớp hai, lớp bốn." },
          { html: R`<div class="box pf">Không có giá trị $[1]$ ⇒ không tồn tại $[x]$ với $[2][x]=[1]$.<br>$[2]\ne[0]$ mà không khả nghịch ⇒ vi phạm F7.</div>`,
            say: "Lớp một không xuất hiện trong dãy. Nghĩa là không tồn tại lớp x nào để lớp hai nhân x bằng lớp một. Mà lớp hai khác lớp không. Vậy điều kiện F bảy bị vi phạm, và Z sáu không là trường. Đây là cách kiểm tra trực tiếp định nghĩa, không cần mẹo gì." },
          { html: R`<div class="box ex"><span class="lbl">Xem thêm hàng của $[3]$</span>$[3]\cdot[k]$: $0,3,0,3,0,3$<br>Cũng không có $[1]$.</div>`,
            say: "Em thử thêm hàng của lớp ba cho quen. Ba nhân không đến năm là không, ba, sáu, chín, mười hai, mười lăm, lấy dư chia sáu được không, ba, không, ba, không, ba. Cũng không có lớp một. Như vậy Z sáu có ít nhất hai phần tử khác không mà không khả nghịch." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tính chẵn lẻ", title: "Một dòng số học (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $[2][x]=[1]$ thành phép chia hết, rồi xét tính chẵn lẻ.</div>`,
            say: "Cách ba, chẵn lẻ. Em hãy dừng video và thử làm theo cách này trước. Viết điều kiện lớp hai nhân lớp x bằng lớp một thành một câu về chia hết cho sáu, rồi nhìn xem vế đó chẵn hay lẻ. Cách này ngắn đến bất ngờ.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$[2][x]=[1]$ $\iff$ $[2x]=[1]$</span></div><div class="step"><b class="n">2</b><span>$\iff 6$ chia hết $2x-1$</span></div>`,
            say: "Bước một: lớp hai nhân lớp x bằng lớp hai x, theo định nghĩa phép nhân lớp. Bước hai: hai lớp bằng nhau khi và chỉ khi hiệu của hai đại diện chia hết cho sáu, nghĩa là sáu chia hết hai x trừ một. Cả bài toán chỉ còn là câu hỏi về số nguyên." },
          { html: R`<div class="box pf">$2x-1$ luôn <b>lẻ</b>; mọi bội của $6$ đều <b>chẵn</b><br>⇒ $6$ không chia hết $2x-1$.</div><div class="callout">⇒ $[2]$ không khả nghịch ⇒ không là trường.</div>`,
            say: "Hai x trừ một là số lẻ với mọi số nguyên x. Còn mọi bội của sáu đều là số chẵn. Một số lẻ không thể là bội của sáu. Vậy không có x nào thỏa mãn, lớp hai không khả nghịch, Z sáu không là trường. Nhanh, gọn, và hoàn toàn đúng." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Định lý về Z_n", title: "Trích dẫn: trường khi n nguyên tố (≈ 15 giây)", scenes: [
        { title: "Áp dụng định lý", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Nhớ lại điều kiện của $n$ để $\mathbb Z_n$ là trường, rồi áp dụng cho $n=6$.</div>`,
            say: "Cách bốn, dùng định lý. Em hãy dừng video và thử làm theo cách này trước. Nhớ lại Z n là trường khi nào, rồi xem sáu có thỏa điều kiện đó không. Đây là cách nhanh nhất, nhưng chỉ dùng được khi đề cho phép trích dẫn.", wait: 60 },
          { html: R`<div class="box thm"><span class="lbl">§1.4 và bài bổ sung 1</span>$\mathbb Z_n$ là trường $\iff n$ nguyên tố.</div>$$6=2\cdot3\ \text{là hợp số}$$<div class="callout">⇒ $\mathbb Z_6$ không là trường.</div>`,
            say: "Định lý: Z n là trường khi và chỉ khi n là số nguyên tố. Giáo trình nêu chiều n nguyên tố thì là trường, còn cả hai chiều được chứng minh trong bài bổ sung một. Sáu bằng hai nhân ba nên là hợp số. Vậy Z sáu không là trường." },
          { html: R`<div class="box warn">Nên viết thêm một dòng $[2][3]=[0]$ để người chấm thấy em hiểu <b>vì sao</b>.</div>`,
            say: "Lời khuyên: dù trích định lý, em vẫn nên viết thêm một dòng lớp hai nhân lớp ba bằng lớp không. Dòng đó mất vài giây mà cho thấy em hiểu lý do, không phải thuộc lòng. Nếu đề yêu cầu chứng minh từ định nghĩa thì cách bốn chưa đủ, phải dùng cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 ước của không</td><td>≈ 1 phút</td><td>🏆 bài này</td></tr><tr><td>2 hàng của $[2]$</td><td>≈ 1 phút</td><td>$n$ nhỏ</td></tr><tr><td>3 chẵn lẻ</td><td>≈ 30 giây</td><td>$n$ chẵn</td></tr><tr><td>4 định lý</td><td>≈ 15 giây</td><td>được trích dẫn</td></tr></table>`,
            say: "So sánh bốn cách. Cách một, ước của không, khoảng một phút, ngắn và tự đầy đủ, là cách nên chọn. Cách hai, liệt kê hàng, cũng khoảng một phút, hợp khi n nhỏ. Cách ba, chẵn lẻ, khoảng ba mươi giây, dùng được khi n chẵn. Cách bốn, định lý, mười lăm giây, nhưng phải được phép trích dẫn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này: Cách 1</span>$[2][3]=[0]$, $[2]\ne[0]$, $[3]\ne[0]$ ⇒ $[2]$ không khả nghịch.</div>`,
            say: "Cho bài này, thầy khuyên cách một. Em viết ba ý: lớp hai và lớp ba đều khác không, tích của chúng bằng không, nên nếu lớp hai có nghịch đảo thì lớp ba phải bằng không, vô lý. Ngắn, chặt chẽ và không phụ thuộc định lý nào ngoài giáo trình." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung của dạng</span>Chứng minh <b>là</b>: kiểm đủ mọi tiên đề, bắt đầu từ tính đóng.<br>Bác bỏ: <b>một phản ví dụ</b> bằng số cụ thể.</div>`,
            say: "Quy tắc chung cho cả dạng. Muốn chứng minh là, thì kiểm đủ mọi tiên đề, bắt đầu từ tính đóng, không được bỏ mục nào. Muốn bác bỏ, thì chỉ cần một phản ví dụ bằng con số cụ thể, ví dụ số không không có nghịch đảo, hay một cộng một không còn là số lẻ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ $\mathbb Z_6$ vẫn là gì?</span>Vành giao hoán có đơn vị. Chỉ hỏng tiên đề <b>nghịch đảo</b> (F7).</div>`,
            say: "Mẹo thứ nhất. Z sáu không là trường, nhưng nó vẫn là vành giao hoán có đơn vị. Điều duy nhất bị hỏng là tiên đề nghịch đảo. Nếu đề hỏi Z sáu có là vành không, câu trả lời là có. Đọc kỹ chữ trường hay chữ vành." },
          { html: R`<div class="box thm"><span class="lbl">⚡ Ai khả nghịch trong $\mathbb Z_n$?</span>$[a]$ khả nghịch $\iff\gcd(a,n)=1$.<br>Với $n=6$: chỉ $[1]$ và $[5]$.</div>`,
            say: "Mẹo thứ hai, nhìn nhanh. Trong Z n, lớp a khả nghịch khi và chỉ khi a và n nguyên tố cùng nhau. Với n bằng sáu, chỉ có a bằng một và a bằng năm. Thử lại: lớp năm nhân lớp năm bằng lớp hai mươi lăm, hai mươi lăm chia sáu dư một. Đúng rồi." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: đòi nghịch đảo cho $[0]$</span>Trong trường chỉ yêu cầu với phần tử <b>khác</b> $0$. Còn trong <b>nhóm</b> $(G,\cdot)$ thì không được bỏ phần tử nào.</div>`,
            say: "Bẫy hay gặp. Trong trường, ta chỉ đòi nghịch đảo cho phần tử khác không, nên đừng lấy lớp không làm phản ví dụ. Ngược lại, khi kiểm tra một tập với phép nhân có là nhóm không, thì mọi phần tử của tập đều phải có nghịch đảo, nên tập có chứa số không là trượt ngay." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: quên tính đóng</span>Kiểm đóng <b>trước</b> rồi mới đến các tiên đề.<br>Đơn vị phải đúng <b>cả hai phía</b>.</div>`,
            say: "Hai lỗi nữa. Một, quên tính đóng: nếu phép toán cho ra phần tử ngoài tập thì mọi tiên đề sau đó đều vô nghĩa. Hai, phần tử đơn vị phải thỏa cả hai phía, x sao e bằng x và e sao x bằng x. Với phép toán không giao hoán, em phải kiểm cả hai bên." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 14", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\mathbb Z_6$ <b>không</b> là trường: $[2][3]=[0]$ với $[2],[3]\ne[0]$, nên $[2]$ không khả nghịch.</div><div class="chips"><span class="chip c1">Đóng</span><span class="chip c2">Kết hợp</span><span class="chip c3">Đơn vị</span><span class="chip c4">Nghịch đảo</span></div>`,
            say: "Tóm tắt. Z sáu không là trường, vì lớp hai nhân lớp ba bằng lớp không trong khi cả hai đều khác không, nên lớp hai không khả nghịch. Khi làm dạng này, đi theo thứ tự: đóng, kết hợp, đơn vị, nghịch đảo, giao hoán, và phân phối nếu có hai phép toán." },
          { html: R`<div class="callout">🎯 Muốn <b>đúng</b>: kiểm đủ. Muốn <b>sai</b>: một phản ví dụ.<br>Tự luyện: $\mathbb Z_4$, $\mathbb Z_5$ có là trường không?</div>`,
            say: "Điều cần mang vào phòng thi: muốn khẳng định thì kiểm đủ, muốn bác bỏ thì một phản ví dụ là xong. Em tự luyện thêm: Z bốn và Z năm có là trường không. Gợi ý: với Z bốn hãy nhìn lớp hai nhân lớp hai, còn với Z năm hãy tìm nghịch đảo của từng lớp khác không." }
        ]}
      ]}
    ]
  };
})();
