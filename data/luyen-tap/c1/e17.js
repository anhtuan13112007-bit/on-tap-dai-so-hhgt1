/* Video giải bài — Chương 1, e17: Bài 17 — Giáo trình (khoảng cách giữa hai đường thẳng chéo nhau D, D') */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e17"] = {
    id: "g-e17", title: "Bài 17 — Khoảng cách giữa hai đường thẳng chéo nhau: ba cách, cách nhanh nhất khi thi", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 17 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tính khoảng cách giữa hai đường thẳng: $D$ qua $A(1,2,-1)$ và có vector chỉ phương $\vec u=(2,-1,3)$; $D'$ qua $A'(-1,0,3)$ và có vector chỉ phương $\vec v=(1,-1,-1)$.</div>`,
            say: "Chào em. Đây là video bài mười bảy, chương một. Tính khoảng cách giữa hai đường thẳng. Đường D đi qua điểm A bằng một, hai, trừ một, có vector chỉ phương u bằng hai, trừ một, ba. Đường D phẩy đi qua điểm A phẩy bằng trừ một, không, ba, có vector chỉ phương v bằng một, trừ một, trừ một. Thầy sẽ giải bài này bằng ba cách, và cho em thấy cách nào nhanh nhất." },
          { html: R`<div class="chips"><span class="chip c1">$D$: $A(1,2,-1)$, $\vec u=(2,-1,3)$</span></div><div class="chips"><span class="chip c2">$D'$: $A'(-1,0,3)$, $\vec v=(1,-1,-1)$</span></div><div class="callout">Hai đường <b>không song song</b> ($\vec u\not\parallel\vec v$). Chưa biết chúng cắt hay chéo nhau.</div>`,
            say: "Thầy gạch chân dữ kiện. Đường D: điểm A một, hai, trừ một, vector u hai, trừ một, ba. Đường D phẩy: điểm A phẩy trừ một, không, ba, vector v một, trừ một, trừ một. Hai vector u và v không tỉ lệ vì hai chia một là hai, nhưng trừ một chia trừ một là một. Vậy hai đường không song song. Chúng cắt nhau hay chéo nhau thì ta sẽ biết ngay trong lúc tính." },
          { html: R`<div class="callout">Đề hỏi <b>một số</b>: $d(D,D')$. Không hỏi đường vuông góc chung ⇒ không cần tìm hai chân.</div>`,
            say: "Điều thứ ba cần gạch chân: đề chỉ hỏi một con số là khoảng cách. Đề không hỏi đường vuông góc chung, nên ta có thể tránh việc tìm hai chân, vốn là phần dài nhất. Đây là điểm quyết định khi chọn cách giải: có công thức chỉ dùng một tích có hướng và một tích vô hướng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 — khoảng cách giữa hai đường", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 12: khoảng cách hai đường</span><span class="chip c2">Hai đường không song song</span><span class="chip c3">Hỏi một số</span></div>`,
            say: "Nhận diện. Đây là dạng mười hai, phần khoảng cách giữa hai đường thẳng, Bài toán sáu của giáo trình. Dấu hiệu: đề cho hai đường bằng điểm và vector chỉ phương, hỏi khoảng cách. Điều cần làm đầu tiên là xem hai đường song song hay không. Nếu không song song thì dùng công thức chéo nhau, nếu song song thì quay về khoảng cách từ một điểm đến đường thẳng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: thể tích ÷ diện tích — Ch. I §3.6, §3.7</span><span class="chip c2">Cách 2: mặt phẳng song song — §4.2</span><span class="chip c3">Cách 3: hai chân — §4.3</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: công thức Bài toán sáu, thể tích hình hộp chia diện tích đáy, dùng tích hữu hướng và tích hỗn hợp ở mục ba chấm sáu, ba chấm bảy. Cách hai: dựng mặt phẳng chứa một đường và song song với đường kia, rồi tính khoảng cách điểm đến mặt phẳng, mục bốn chấm hai. Cách ba: tìm hai chân đường vuông góc chung, Bài toán bảy, chỉ dùng khi đề hỏi thêm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Tích hỗn hợp, Bài toán 6, khoảng cách điểm – mặt", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.7 — tích hỗn hợp</span>$(\vec a,\vec b,\vec c)=\langle\vec a\times\vec b,\vec c\rangle$. $|(\vec a,\vec b,\vec c)|$ = <b>thể tích hình hộp</b> dựng trên $\vec a,\vec b,\vec c$. Bằng $0\iff$ ba vector đồng phẳng.</div>`,
            say: "Lý thuyết thứ nhất, chương một, mục ba chấm bảy: tích hỗn hợp. Tích hỗn hợp của ba vector là tích vô hướng của tích hữu hướng của hai vector đầu với vector thứ ba. Giá trị tuyệt đối của nó là thể tích hình hộp dựng trên ba vector. Và nó bằng không khi và chỉ khi ba vector đồng phẳng, nghĩa là cùng nằm trong một mặt phẳng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 Bài toán 6</span>$$d(D,D')=\frac{|(\vec u,\vec v,\overrightarrow{AA'})|}{\|\vec u\times\vec v\|}$$Chiều cao hình hộp = thể tích ÷ diện tích đáy.</div>`,
            say: "Bài toán sáu, mục bốn chấm ba. Khoảng cách giữa hai đường bằng giá trị tuyệt đối của tích hỗn hợp u, v, A A phẩy, chia độ dài tích hữu hướng của u và v. Hình học: dựng hình hộp trên ba vector u, v, A A phẩy. Thể tích là tử số, diện tích đáy là mẫu số, chiều cao của hình hộp chính là khoảng cách giữa hai đường." },
          { html: R`<div class="box warn"><span class="lbl">Điều kiện chéo nhau</span>$\vec u\times\vec v\neq\vec O$: không song song. $(\vec u,\vec v,\overrightarrow{AA'})\neq0$: không đồng phẳng ⇒ không cắt. Hai điều kiện ⇒ <b>chéo nhau</b>.</div>`,
            say: "Điều kiện chéo nhau. Tích hữu hướng của u và v khác vector không thì hai đường không song song. Tích hỗn hợp của u, v, A A phẩy khác không thì ba vector không đồng phẳng, nên hai đường không cùng nằm trong một mặt phẳng, tức không cắt nhau. Hai điều kiện cùng đúng thì hai đường chéo nhau. Vậy chỉ riêng tử số khác không đã chứng minh được hai đường chéo nhau." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2, §4.3 Bài toán 4 — điểm đến mặt phẳng</span>$$d(M_0,P)=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$$</div>`,
            say: "Lý thuyết thứ ba, cho cách hai: khoảng cách từ điểm M không đến mặt phẳng P có phương trình A x cộng B y cộng C z cộng D bằng không. Ta thay tọa độ của điểm vào vế trái, lấy giá trị tuyệt đối, rồi chia cho căn của A bình cộng B bình cộng C bình, tức độ dài pháp vector." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 Bài toán 7 — hai chân</span>$A_1=A+s\vec u$, $A_2=A'+t\vec v$; $\overrightarrow{A_1A_2}\perp\vec u,\ \vec v$. Khi đó $d(D,D')=\|\overrightarrow{A_1A_2}\|$.</div>`,
            say: "Lý thuyết thứ tư, cho cách ba: Bài toán bảy. Hai chân A một và A hai của đường vuông góc chung là hai điểm thuộc hai đường sao cho vector A một A hai vuông góc với cả u và v. Khi đó khoảng cách giữa hai đường chính là độ dài đoạn A một A hai, vì đó là đoạn ngắn nhất nối hai đường." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Thể tích hộp ÷ diện tích đáy", title: "Bài toán 6: một tích hữu hướng, một tích vô hướng (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\vec u\times\vec v$ và độ dài; tính $\overrightarrow{AA'}$; tính tích hỗn hợp $=\langle\vec u\times\vec v,\overrightarrow{AA'}\rangle$; chia và rút gọn.</div>`,
            say: "Cách một, công thức Bài toán sáu. Em hãy dừng video và thử làm theo cách này trước. Tính tích hữu hướng của u và v cùng độ dài của nó. Tính vector A A phẩy. Tính tích hỗn hợp bằng tích vô hướng của tích hữu hướng với A A phẩy. Rồi chia và rút gọn căn thức. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Thành phần 1 của $\vec u\times\vec v$, $\vec u=(2,-1,3)$, $\vec v=(1,-1,-1)$</span></div>$$u_2v_3-u_3v_2=(-1)(-1)-3\cdot(-1)=1+3=4$$`,
            say: "Bước một: thành phần thứ nhất của tích hữu hướng bằng u hai nhân v ba trừ u ba nhân v hai. U hai là trừ một, v ba là trừ một, tích bằng cộng một. U ba là ba, v hai là trừ một, tích bằng trừ ba, nên trừ trừ ba là cộng ba. Một cộng ba bằng bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>Thành phần 2</span></div>$$u_3v_1-u_1v_3=3\cdot1-2\cdot(-1)=3+2=5$$`,
            say: "Bước hai: thành phần thứ hai bằng u ba nhân v một trừ u một nhân v ba. Ba nhân một bằng ba. Hai nhân trừ một bằng trừ hai, nên trừ trừ hai là cộng hai. Ba cộng hai bằng năm. Nhớ thành phần giữa luôn bắt đầu bằng u ba nhân v một." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 3</span></div>$$u_1v_2-u_2v_1=2\cdot(-1)-(-1)\cdot1=-2+1=-1$$`,
            say: "Bước ba: thành phần thứ ba bằng u một nhân v hai trừ u hai nhân v một. Hai nhân trừ một bằng trừ hai. Trừ một nhân một bằng trừ một, nên trừ trừ một là cộng một. Trừ hai cộng một bằng trừ một. Vậy tích hữu hướng u nhân v bằng bốn, năm, trừ một." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại 10 giây</span>$\langle(4,5,-1),\vec u\rangle=8-5-3=0$ ✔ $\ \ \langle(4,5,-1),\vec v\rangle=4-5+1=0$ ✔</div>`,
            say: "Thử lại ngay: tích hữu hướng phải vuông góc với cả u và v. Với u bằng hai, trừ một, ba: bốn nhân hai bằng tám, năm nhân trừ một bằng trừ năm, trừ một nhân ba bằng trừ ba; tổng bằng không. Với v bằng một, trừ một, trừ một: bốn, trừ năm, cộng một; tổng cũng bằng không. Tích hữu hướng đúng." },
          { html: R`$$\|\vec u\times\vec v\|=\sqrt{16+25+1}=\sqrt{42}$$`,
            say: "Bước bốn: độ dài tích hữu hướng bằng căn của bốn bình cộng năm bình cộng trừ một bình, tức căn của mười sáu cộng hai mươi lăm cộng một, bằng căn bốn mươi hai. Bốn mươi hai bằng hai nhân ba nhân bảy, không có thừa số chính phương, nên không rút gọn được. Đây là mẫu số." },
          { html: R`<div class="step"><b class="n">4</b><span>$\overrightarrow{AA'}=A'-A$</span></div>$$\overrightarrow{AA'}=(-1-1,\ 0-2,\ 3-(-1))=(-2,-2,4)$$`,
            say: "Bước năm: vector A A phẩy bằng tọa độ A phẩy trừ tọa độ A. Thành phần thứ nhất: trừ một trừ một bằng trừ hai. Thành phần thứ hai: không trừ hai bằng trừ hai. Thành phần thứ ba: ba trừ trừ một, tức ba cộng một, bằng bốn. Vậy A A phẩy bằng trừ hai, trừ hai, bốn." },
          { html: R`$$(\vec u,\vec v,\overrightarrow{AA'})=4(-2)+5(-2)+(-1)\cdot4=-8-10-4=-22$$`,
            say: "Bước sáu: tích hỗn hợp bằng tích vô hướng của tích hữu hướng với A A phẩy. Bốn nhân trừ hai bằng trừ tám. Năm nhân trừ hai bằng trừ mười. Trừ một nhân bốn bằng trừ bốn. Tổng: trừ tám trừ mười trừ bốn bằng trừ hai mươi hai. Dấu trừ không sao, ta sẽ lấy giá trị tuyệt đối." },
          { html: R`<div class="box warn"><span class="lbl">Kết luận chéo nhau</span>$\vec u\times\vec v\neq\vec O$ và $(\vec u,\vec v,\overrightarrow{AA'})=-22\neq0$ ⇒ $D$, $D'$ <b>chéo nhau</b>.</div>`,
            say: "Đây là câu em nên viết vào bài thi. Tích hữu hướng của u và v khác vector không nên hai đường không song song. Tích hỗn hợp bằng trừ hai mươi hai khác không nên ba vector không đồng phẳng, hai đường không cắt nhau. Vậy D và D phẩy chéo nhau, và công thức khoảng cách Bài toán sáu dùng được. Một phép tính phục vụ hai việc." },
          { html: R`$$d=\frac{|-22|}{\sqrt{42}}=\frac{22}{\sqrt{42}}=\frac{22\sqrt{42}}{42}=\frac{11\sqrt{42}}{21}$$`,
            say: "Bước bảy: khoảng cách bằng giá trị tuyệt đối của trừ hai mươi hai, chia căn bốn mươi hai. Tức hai mươi hai chia căn bốn mươi hai. Nhân tử và mẫu với căn bốn mươi hai để mẫu không còn căn: tử thành hai mươi hai căn bốn mươi hai, mẫu thành bốn mươi hai. Rút gọn cho hai: mười một căn bốn mươi hai chia hai mươi mốt." },
          { html: R`$$d=\frac{11\sqrt{42}}{21}\approx3{,}39$$<div class="callout">Cách 1 ≈ 3 phút. Đáp số $d(D,D')=\dfrac{22}{\sqrt{42}}=\dfrac{11\sqrt{42}}{21}$.</div>`,
            say: "Căn bốn mươi hai xấp xỉ sáu phẩy bốn tám. Nhân mười một được khoảng bảy mươi mốt phẩy hai, chia hai mươi mốt xấp xỉ ba phẩy ba chín. Vậy khoảng cách giữa hai đường xấp xỉ ba phẩy ba chín. Cách một mất khoảng ba phút, và đã vừa chứng minh được hai đường chéo nhau." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Mặt phẳng chứa D' song song D", title: "Đưa về khoảng cách điểm – mặt phẳng (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết mặt phẳng $P$ chứa $D'$ và song song $D$ (pháp tuyến $\vec n=\vec u\times\vec v$). Tính $d(A,P)$.</div>`,
            say: "Cách hai, mặt phẳng song song. Em hãy dừng video và thử làm theo cách này trước. Viết mặt phẳng P chứa đường D phẩy và song song với đường D, pháp vector là tích hữu hướng của u và v. Sau đó tính khoảng cách từ điểm A đến mặt phẳng P. Em nên nghĩ vì sao con số đó bằng khoảng cách giữa hai đường.", wait: 90 },
          { html: R`<div class="box def"><span class="lbl">Vì sao đúng?</span>$P\supset D'$, $P\parallel D$ ⇒ mọi điểm của $D$ cách $P$ <b>cùng một khoảng</b>. Đó cũng là $d(D,D')$. Nên $d(D,D')=d(A,P)$.</div>`,
            say: "Trước hết hiểu vì sao đúng. Mặt phẳng P chứa D phẩy, và song song với D, nên mọi điểm của D cách P một khoảng như nhau. Đồng thời D phẩy nằm trong P. Khoảng cách giữa hai đường là khoảng cách ngắn nhất giữa một điểm của D và một điểm của D phẩy, chính bằng khoảng cách từ D tới mặt phẳng P. Vậy ta chỉ cần khoảng cách từ điểm A đến P." },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec n=\vec u\times\vec v=(4,5,-1)$ (đã tính ở Cách 1)</span></div><div class="step"><b class="n">2</b><span>$P$ qua $A'(-1,0,3)$, pháp tuyến $\vec n$</span></div>$$4(x+1)+5(y-0)-1\cdot(z-3)=0$$`,
            say: "Bước một: pháp vector là tích hữu hướng của u và v, bằng bốn, năm, trừ một, như ở cách một. Bước hai: mặt phẳng P đi qua điểm A phẩy bằng trừ một, không, ba. Phương trình: bốn nhân x cộng một, cộng năm nhân y, trừ một nhân z trừ ba, tất cả bằng không." },
          { html: R`$$4x+4+5y-z+3=0\ \Rightarrow\ P:\ 4x+5y-z+7=0$$<div class="callout">Thử: $A'$: $-4+0-3+7=0$ ✔</div>`,
            say: "Bước ba: mở ngoặc. Bốn x cộng bốn, cộng năm y, trừ z cộng ba. Gom hằng số: bốn cộng ba bằng bảy. Vậy mặt phẳng P có phương trình bốn x cộng năm y trừ z cộng bảy bằng không. Thử lại bằng điểm A phẩy: bốn nhân trừ một bằng trừ bốn, cộng không, trừ ba, cộng bảy, bằng không. Đúng." },
          { html: R`$$d(A,P)=\frac{|4\cdot1+5\cdot2-(-1)+7|}{\sqrt{4^2+5^2+(-1)^2}}$$`,
            say: "Bước bốn: khoảng cách từ A bằng một, hai, trừ một đến P. Tử số: bốn nhân một bằng bốn, năm nhân hai bằng mười, trừ một nhân z mà z bằng trừ một nên được cộng một, rồi cộng bảy. Mẫu số là căn của bốn bình cộng năm bình cộng trừ một bình, tức độ dài pháp vector." },
          { html: R`$$d=\frac{|4+10+1+7|}{\sqrt{42}}=\frac{22}{\sqrt{42}}=\frac{11\sqrt{42}}{21}$$<div class="callout">Cách 2 ≈ 3 phút — cùng phép tính với Cách 1, giải thích bằng hình học quen.</div>`,
            say: "Cộng tử số: bốn cộng mười bằng mười bốn, cộng một bằng mười lăm, cộng bảy bằng hai mươi hai. Mẫu số căn bốn mươi hai. Vậy khoảng cách bằng hai mươi hai chia căn bốn mươi hai, rút gọn thành mười một căn bốn mươi hai chia hai mươi mốt. Khớp cách một. Thực chất hai cách có cùng phép tính, cách hai chỉ giải thích bằng hình học quen thuộc hơn, mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hai chân đường vuông góc chung", title: "Chỉ dùng khi đề hỏi thêm đường vuông góc chung (≈ 8 phút)", scenes: [
        { title: "Trình bày gọn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $A_1=A+s\vec u$, $A_2=A'+t\vec v$; tính $\overrightarrow{A_1A_2}$; viết $\langle\overrightarrow{A_1A_2},\vec u\rangle=0$ và $\langle\overrightarrow{A_1A_2},\vec v\rangle=0$; giải $s,t$.</div>`,
            say: "Cách ba, tìm hai chân. Em hãy dừng video và thử làm theo cách này trước. Đặt A một và A hai theo tham số s và t, tính vector A một A hai, viết hai điều kiện vuông góc với u và với v, rồi giải s và t. Cách này dài nhất, thầy trình bày gọn nhưng đủ ý để em thấy chênh lệch thời gian.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$A_1=(1+2s,\ 2-s,\ -1+3s)$, $A_2=(-1+t,\ -t,\ 3-t)$</span></div>$$\overrightarrow{A_1A_2}=(-2+t-2s,\ -2-t+s,\ 4-t-3s)$$`,
            say: "Bước một: A một bằng A cộng s nhân u, tọa độ là một cộng hai s, hai trừ s, trừ một cộng ba s. A hai bằng A phẩy cộng t nhân v, tọa độ là trừ một cộng t, trừ t, ba trừ t. Lấy A hai trừ A một: thành phần đầu trừ hai cộng t trừ hai s, thành phần giữa trừ hai trừ t cộng s, thành phần cuối bốn trừ t trừ ba s." },
          { html: R`<div class="step"><b class="n">2</b><span>$\langle\overrightarrow{A_1A_2},\vec u\rangle=0$</span></div>$$2(-2+t-2s)-(-2-t+s)+3(4-t-3s)=10-14s=0$$`,
            say: "Bước hai: tích vô hướng với u bằng hai, trừ một, ba. Hai nhân trừ hai cộng t trừ hai s, trừ trừ hai trừ t cộng s, cộng ba nhân bốn trừ t trừ ba s. Mở ngoặc và gom: các số hạng chứa t là hai t cộng t trừ ba t bằng không, hằng số là trừ bốn cộng hai cộng mười hai bằng mười, hệ số s là trừ bốn trừ một trừ chín bằng trừ mười bốn. Vậy mười trừ mười bốn s bằng không." },
          { html: R`<div class="step"><b class="n">3</b><span>$\langle\overrightarrow{A_1A_2},\vec v\rangle=0$</span></div>$$(-2+t-2s)-(-2-t+s)-(4-t-3s)=-4+3t=0$$`,
            say: "Bước ba: tích vô hướng với v bằng một, trừ một, trừ một. Số hạng chứa s: trừ hai s, trừ s, cộng ba s, tổng bằng không. Số hạng chứa t: t cộng t cộng t bằng ba t. Hằng số: trừ hai cộng hai trừ bốn bằng trừ bốn. Vậy trừ bốn cộng ba t bằng không. Mỗi phương trình chỉ chứa một ẩn vì tích vô hướng của u và v bằng không." },
          { html: R`$$s=\frac{10}{14}=\frac57$$$$t=\frac43$$`,
            say: "Giải hai phương trình một ẩn. Mười trừ mười bốn s bằng không cho s bằng mười chia mười bốn, rút gọn thành năm phần bảy. Trừ bốn cộng ba t bằng không cho t bằng bốn phần ba. Cả hai đều giải ngay, không cần hệ hai ẩn." },
          { html: R`$$A_1=\left(\tfrac{17}7,\ \tfrac97,\ \tfrac87\right)$$$$A_2=\left(\tfrac13,\ -\tfrac43,\ \tfrac53\right)$$`,
            say: "Thay vào tọa độ hai chân. A một: một cộng hai nhân năm phần bảy bằng mười bảy phần bảy; hai trừ năm phần bảy bằng chín phần bảy; trừ một cộng mười lăm phần bảy bằng tám phần bảy. A hai: trừ một cộng bốn phần ba bằng một phần ba; trừ bốn phần ba; ba trừ bốn phần ba bằng năm phần ba." },
          { html: R`$$\overrightarrow{A_1A_2}=\tfrac{11}{21}(-4,-5,1)\ \Rightarrow\ \|\overrightarrow{A_1A_2}\|=\tfrac{11}{21}\sqrt{16+25+1}=\tfrac{11\sqrt{42}}{21}$$<div class="callout">$\parallel\vec u\times\vec v$ ✔. Cách 3 ≈ 8 phút — chỉ dùng khi cần chân.</div>`,
            say: "Cuối cùng, A một A hai bằng mười một phần hai mươi mốt nhân trừ bốn, trừ năm, một. Vector này cùng phương với tích hữu hướng của u và v, đúng như lý thuyết. Độ dài bằng mười một phần hai mươi mốt nhân căn bốn mươi hai, trùng với hai cách trước. Cách ba mất khoảng tám phút, gấp ba lần, nên chỉ dùng khi đề hỏi đường vuông góc chung hay hai chân." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 thể tích ÷ đáy</td><td>Ch. I §3.6–3.7</td><td>≈ 3 phút</td><td>🏆 chỉ hỏi $d$</td></tr><tr><td>2 mặt song song</td><td>Ch. I §4.2</td><td>≈ 3 phút</td><td>Quen hình 11</td></tr><tr><td>3 hai chân</td><td>Ch. I §3.5, §4.3</td><td>≈ 8 phút</td><td>Hỏi đường vuông góc chung</td></tr></table>`,
            say: "Bảng so sánh. Cách một, thể tích chia diện tích đáy, khoảng ba phút. Cách hai, mặt phẳng song song, cũng khoảng ba phút, cùng phép tính nhưng giải thích bằng hình học lớp mười một. Cách ba, tìm hai chân, khoảng tám phút, dài nhất, chỉ dùng khi đề hỏi thêm hai chân hoặc đường vuông góc chung. Chênh lệch giữa cách ba và hai cách đầu khá lớn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: một tích hữu hướng, một tích vô hướng, đồng thời <b>chứng minh hai đường chéo nhau</b>. Cách 2 cùng phép tính, giải thích bằng hình học quen.</div>`,
            say: "Cho bài này, cách nên chọn là cách một. Một tích hữu hướng, một tích vô hướng, hai độ dài, vừa ra khoảng cách vừa chứng minh hai đường chéo nhau nhờ tích hỗn hợp khác không. Nếu em quên công thức Bài toán sáu thì cách hai là phương án dự phòng, vì chỉ cần nhớ khoảng cách điểm đến mặt phẳng và khái niệm mặt phẳng song song." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Chỉ hỏi <b>khoảng cách</b> ⇒ Cách 1. Hỏi <b>đường vuông góc chung / hai chân</b> ⇒ Cách 3 (hoặc xem Bài 18). Hai đường <b>song song</b> ⇒ khoảng cách điểm – đường (Bài 16).</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Đề chỉ hỏi khoảng cách giữa hai đường chéo nhau thì dùng cách một. Đề hỏi thêm đường vuông góc chung hoặc hai chân thì dùng cách ba, hoặc cách làm ở video bài mười tám. Nếu tích hữu hướng của u và v bằng vector không, hai đường song song, em quay lại bài mười sáu: lấy một điểm của đường này, tính khoảng cách tới đường kia." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Tích hỗn hợp $\neq0$ = chứng minh chéo nhau</span>Đề nào yêu cầu “chứng tỏ hai đường chéo nhau” rồi mới tính khoảng cách: <b>chính tử số</b> $(\vec u,\vec v,\overrightarrow{AA'})\neq0$ là lời chứng minh. Nhớ viết câu đó.</div>`,
            say: "Mẹo thứ nhất. Tích hỗn hợp khác không đồng thời chứng minh hai đường chéo nhau. Em nên viết rõ một câu: tích hỗn hợp bằng trừ hai mươi hai khác không, nên hai đường chéo nhau. Giám khảo thường cho điểm riêng cho ý này, và em không mất thêm phép tính nào, vì nó nằm sẵn ở tử số của công thức." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Rút gọn $\overrightarrow{AA'}$</span>$\overrightarrow{AA'}=-2(1,1,-2)$ ⇒ tích hỗn hợp:$$-2\,\langle(4,5,-1),(1,1,-2)\rangle=-2\cdot11=-22$$✔</div>`,
            say: "Mẹo thứ hai: rút thừa số trước khi nhân. Vector A A phẩy bằng trừ hai nhân một, một, trừ hai. Tích vô hướng của bốn, năm, trừ một với một, một, trừ hai là bốn cộng năm cộng hai, bằng mười một. Nhân với trừ hai được trừ hai mươi hai, khớp. Cách này tính nhẩm được, và đỡ nhầm dấu hơn." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: $\vec u\perp\vec v$</span>$\langle\vec u,\vec v\rangle=2+1-3=0$ ⇒ $\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\|$, tức:$$\sqrt{14}\cdot\sqrt3=\sqrt{42}$$✔ Cũng nhờ đó hệ $s,t$ ở Cách 3 tách rời.</div>`,
            say: "Mẹo thứ ba. Tính tích vô hướng của u và v: hai cộng một trừ ba bằng không, nên hai vector vuông góc. Khi đó độ dài tích hữu hướng bằng tích hai độ dài: căn mười bốn nhân căn ba bằng căn bốn mươi hai, khớp với mẫu số vừa tính. Đây là phép kiểm tra mẫu số trong mười lăm giây, và còn giải thích vì sao hệ s, t ở cách ba tách rời." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Ước lượng 10 giây</span>$d\le\|\overrightarrow{AA'}\|=\sqrt{24}\approx4{,}9$. Đáp số $3{,}39$ hợp lý. Mẫu số luôn là $\|\vec u\times\vec v\|$, không phải $\|\overrightarrow{AA'}\|$.</div>`,
            say: "Mẹo thứ tư, ước lượng. Khoảng cách giữa hai đường không lớn hơn khoảng cách giữa hai điểm A và A phẩy, bằng căn của bốn cộng bốn cộng mười sáu, tức căn hai mươi bốn, khoảng bốn phẩy chín. Đáp số ba phẩy ba chín nhỏ hơn, hợp lý. Nếu em ra số lớn hơn bốn phẩy chín, chắc chắn đã nhầm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Dùng công thức này cho hai đường <b>song song</b>: $\vec u\times\vec v=\vec O$, chia cho 0 ⇒ phải dùng Bài toán 5.<br>• Quên dấu giá trị tuyệt đối ở tử số.<br>• Nhầm thứ tự thành phần giữa của tích hữu hướng.</div>`,
            say: "Các bẫy hay gặp. Một: dùng công thức này khi hai đường song song. Lúc đó tích hữu hướng bằng vector không, mẫu số bằng không, phải chuyển sang Bài toán năm. Hai: quên giá trị tuyệt đối ở tử số, ra khoảng cách âm, vô lý. Ba: nhầm thứ tự thành phần giữa của tích hữu hướng. Em có thể dùng kiểm tra vuông góc mười giây thầy đã chỉ để bắt lỗi này ngay." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 17", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$D,D'$ chéo nhau;$$d(D,D')=\frac{22}{\sqrt{42}}=\frac{11\sqrt{42}}{21}\approx3{,}39$$</div><div class="chips"><span class="chip c1">$\vec u\times\vec v=(4,5,-1)$</span><span class="chip c2">$(\vec u,\vec v,\overrightarrow{AA'})=-22$</span></div>`,
            say: "Tóm tắt bài mười bảy. Hai đường D và D phẩy chéo nhau, khoảng cách bằng hai mươi hai chia căn bốn mươi hai, tức mười một căn bốn mươi hai chia hai mươi mốt, xấp xỉ ba phẩy ba chín. Tích hữu hướng của u và v bằng bốn, năm, trừ một. Tích hỗn hợp u, v, A A phẩy bằng trừ hai mươi hai. Hai chân đường vuông góc chung ứng với s bằng năm phần bảy và t bằng bốn phần ba." },
          { html: R`<div class="callout">🎯 Đề thi: hai đường chéo nhau, hỏi $d$ ⇒ <b>Cách 1</b> (một tích hữu hướng + một tích vô hướng); câu “tích hỗn hợp $\neq0$ ⇒ chéo nhau”; thử $\langle\vec u,\vec v\rangle$ và $d\le\|\overrightarrow{AA'}\|$. Cần chân ⇒ Cách 3.</div>`,
            say: "Chiến lược thi. Hai đường chéo nhau, hỏi khoảng cách thì dùng cách một. Nhớ viết câu tích hỗn hợp khác không nên chéo nhau. Thử lại bằng tích vô hướng của u và v, và bằng ước lượng khoảng cách nhỏ hơn độ dài A A phẩy. Nếu đề cần hai chân thì dùng cách ba. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu đáp số mười một căn bốn mươi hai chia hai mươi mốt." }
        ]}
      ]}
    ]
  };
})();
