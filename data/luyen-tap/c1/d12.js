/* Video giải bài — Chương 1, d12: Dạng 12 — ví dụ mẫu (khoảng cách điểm – đường thẳng, giữa hai đường thẳng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d12"] = {
    id: "g-d12", title: "Dạng 12 — Khoảng cách điểm – đường thẳng và giữa hai đường thẳng: chọn đúng công thức, bốn cách làm", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 12 — Khoảng cách</h3><div class="chips"><span class="chip c1">Điểm – đường thẳng</span><span class="chip c2">Hai đường chéo nhau</span><span class="chip c3">Hai đường song song</span></div>`,
            say: "Chào em. Đây là video về dạng mười hai của chương một: khoảng cách liên quan đến đường thẳng. Dạng này gồm ba loại câu hỏi: khoảng cách từ một điểm đến một đường thẳng, khoảng cách giữa hai đường chéo nhau, và khoảng cách giữa hai đường song song. Mục tiêu là em nhìn đề và biết ngay phải dùng công thức nào." },
          { html: R`<div class="box q"><span class="lbl">Ví dụ mẫu</span>Tính khoảng cách từ $A(4,-3,2)$ đến đường thẳng $D$ qua $(1,0,-1)$, chỉ phương $\vec v=(2,-1,3)$.</div>`,
            say: "Ví dụ mẫu của dạng. Cho điểm A có tọa độ bốn, trừ ba, hai. Đường thẳng D đi qua điểm một, không, trừ một và có vector chỉ phương v bằng hai, trừ một, ba. Hỏi khoảng cách từ A đến D. Ví dụ này cũng chính là bài mười sáu của giáo trình, nhưng ở đây thầy dùng nó để dạy cả dạng bài, và có thêm một cách làm mới." },
          { html: R`<div class="chips"><span class="chip c1">$A(4,-3,2)$</span><span class="chip c2">$M_0(1,0,-1)\in D$</span><span class="chip c3">$\vec v=(2,-1,3)$</span></div><div class="callout">Hỏi <b>một con số</b> $d(A,D)$. Không hỏi tọa độ hình chiếu.</div>`,
            say: "Thầy gạch chân. Ba dữ kiện: điểm A, điểm M không nằm trên đường D, và vector chỉ phương v. Gọi điểm một, không, trừ một là M không để dễ viết công thức. Đề chỉ hỏi một con số là khoảng cách, không hỏi hình chiếu của A. Em nhớ chi tiết này, vì nó quyết định cách nào là tiết kiệm thời gian nhất." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận dạng và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box ex"><span class="lbl">Dấu hiệu</span>Đề có chữ <b>khoảng cách</b> và đối tượng là <b>đường thẳng</b> (cho bằng điểm đi qua + chỉ phương).</div>`,
            say: "Dấu hiệu nhận ra dạng mười hai: đề hỏi khoảng cách, và một trong hai đối tượng là đường thẳng, được cho bằng một điểm đi qua và một vector chỉ phương. Nếu đề cho đường thẳng bằng hai phương trình mặt phẳng, thì việc đầu tiên là tìm một điểm và một chỉ phương của nó, rồi mới làm tiếp như dạng này." },
          { html: R`<div class="step"><b class="n">1</b><span>Điểm – đường: dùng ngay công thức điểm – đường.</span></div><div class="step"><b class="n">2</b><span>Đường – đường: <b>trước hết</b> xét $\vec v_1\times\vec v_2$.</span></div><div class="step"><b class="n">3</b><span>$\ne\vec O$: công thức chéo nhau. $=\vec O$: quay về điểm – đường.</span></div>`,
            say: "Các bước chung của dạng. Nếu là điểm và đường, dùng ngay công thức điểm đến đường. Nếu là hai đường thẳng, việc đầu tiên, luôn luôn, là tính tích hữu hướng của hai vector chỉ phương. Khác vector không thì hai đường không song song, dùng công thức thể tích chia diện tích. Bằng vector không thì hai đường song song hoặc trùng nhau, quay về bài điểm đến đường." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: diện tích ÷ đáy</span><span class="chip c2">Cách 2: Pythagore</span></div><div class="chips"><span class="chip c3">Cách 3: tìm hình chiếu $H$</span><span class="chip c4">Cách 4: cực tiểu tam thức</span></div>`,
            say: "Ví dụ điểm và đường này giải được bằng bốn cách. Cách một: công thức tích hữu hướng, lấy diện tích hình bình hành chia cho đáy. Cách hai: định lý Pythagore với hình chiếu. Cách ba: tìm hẳn hình chiếu H của A. Cách bốn: xem khoảng cách là giá trị nhỏ nhất của một tam thức bậc hai, chỉ cần kiến thức lớp mười, không phải nhớ công thức nào." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Các công cụ cho bốn cách", scenes: [
        { title: "Công thức và lý do hình học", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6, §4.3 Bài toán 5</span>$$d(A,D)=\frac{\|\overrightarrow{M_0A}\times\vec v\|}{\|\vec v\|}$$Chiều cao = diện tích hình bình hành ÷ đáy.</div>`,
            say: "Công cụ cho cách một, mục ba chấm sáu và Bài toán năm ở mục bốn chấm ba. Dựng hình bình hành trên hai vector M không A và v. Độ dài tích hữu hướng chính là diện tích hình đó. Đáy của hình là vector v, chiều cao ứng với đáy chính là khoảng cách từ A đến D. Vậy khoảng cách bằng diện tích chia cho độ dài đáy." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — hình chiếu và Pythagore</span>$$d^2=\|\overrightarrow{M_0A}\|^2-\frac{\langle\overrightarrow{M_0A},\vec v\rangle^2}{\|\vec v\|^2}$$</div>`,
            say: "Công cụ cho cách hai, mục ba chấm năm. Gọi H là chân đường vuông góc hạ từ A xuống D. Tam giác M không A H vuông tại H. Cạnh M không H là độ dài hình chiếu của M không A lên phương v, bằng giá trị tuyệt đối của tích vô hướng chia độ dài v. Theo Pythagore, d bình bằng M không A bình trừ M không H bình." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1, §3.5 — chân đường vuông góc</span>$H=M_0+t\vec v$ và $\overrightarrow{AH}\perp\vec v$, suy ra$$t=\frac{\langle\overrightarrow{M_0A},\vec v\rangle}{\|\vec v\|^2}$$</div>`,
            say: "Công cụ cho cách ba. Điểm H thuộc D nên H bằng M không cộng t nhân v. H là hình chiếu khi vector A H vuông góc với v. Vì A H bằng t nhân v trừ M không A, nên lấy tích vô hướng với v ta được t bằng tích vô hướng của M không A với v, chia cho bình phương độ dài v. Đây chính là công thức hình chiếu trong bài tập lý thuyết ở mục ba chấm năm." },
          { html: R`<div class="box thm"><span class="lbl">Toán lớp 10 — đỉnh parabol</span>$f(t)=at^2+bt+c$ với $a\gt0$ nhỏ nhất tại$$t=-\frac{b}{2a}$$</div><div class="callout">$d(A,D)$ = độ dài <b>ngắn nhất</b> của $\overrightarrow{AM}$ khi $M$ chạy trên $D$.</div>`,
            say: "Công cụ cho cách bốn. Khoảng cách từ A đến đường D là độ dài ngắn nhất của đoạn A M khi M chạy trên D. Bình phương độ dài A M là một tam thức bậc hai theo tham số t, hệ số của t bình dương. Tam thức đó đạt giá trị nhỏ nhất tại đỉnh parabol, t bằng trừ b chia hai a. Đó là toán lớp mười." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Diện tích hình bình hành ÷ đáy", title: "Công thức tích hữu hướng (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\overrightarrow{M_0A}$, rồi $\overrightarrow{M_0A}\times\vec v$, rồi hai độ dài và chia.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tính vector M không A, tính tích hữu hướng của nó với v, từng thành phần một, rồi tính hai độ dài và chia. Làm xong bấm tiếp để đối chiếu với thầy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{M_0A}=A-M_0$</span></div>$$\overrightarrow{M_0A}=(3,-3,3)$$`,
            say: "Bước một: vector M không A bằng tọa độ A trừ tọa độ M không. Bốn trừ một bằng ba. Trừ ba trừ không bằng trừ ba. Hai trừ trừ một bằng ba. Vậy vector M không A bằng ba, trừ ba, ba. Cẩn thận ở thành phần thứ ba, vì trừ một số âm là cộng." },
          { html: R`<div class="step"><b class="n">2</b><span>Thành phần 1 và 2, với $\vec a=\overrightarrow{M_0A}$</span></div>$$a_2v_3-a_3v_2=-9+3=-6$$$$a_3v_1-a_1v_3=6-9=-3$$`,
            say: "Bước hai: tích hữu hướng. Thành phần thứ nhất: a hai nhân v ba là trừ ba nhân ba bằng trừ chín; a ba nhân v hai là ba nhân trừ một bằng trừ ba; trừ chín trừ trừ ba bằng trừ sáu. Thành phần thứ hai: a ba nhân v một bằng sáu, a một nhân v ba bằng chín, sáu trừ chín bằng trừ ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 3</span></div>$$a_1v_2-a_2v_1=-3+6=3$$$$\overrightarrow{M_0A}\times\vec v=(-6,-3,3)$$`,
            say: "Bước ba: thành phần thứ ba bằng a một nhân v hai trừ a hai nhân v một. A một nhân v hai là ba nhân trừ một bằng trừ ba. A hai nhân v một là trừ ba nhân hai bằng trừ sáu. Trừ ba trừ trừ sáu bằng ba. Vậy tích hữu hướng bằng trừ sáu, trừ ba, ba." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại 10 giây</span>$(-6)\cdot2+(-3)(-1)+3\cdot3=0$ ✔</div>`,
            say: "Thử lại ngay. Tích hữu hướng phải vuông góc với v. Trừ sáu nhân hai bằng trừ mười hai, trừ ba nhân trừ một bằng ba, ba nhân ba bằng chín. Trừ mười hai cộng ba cộng chín bằng không. Đúng. Mười giây này cứu em khỏi việc sai dấu rồi sai cả bài." },
          { html: R`$$\|\overrightarrow{M_0A}\times\vec v\|=\sqrt{54}=3\sqrt6$$$$\|\vec v\|=\sqrt{4+1+9}=\sqrt{14}$$`,
            say: "Bước bốn: hai độ dài. Tử số: trừ sáu bình bằng ba mươi sáu, cộng chín, cộng chín, được năm mươi bốn, căn năm mươi bốn bằng ba căn sáu. Mẫu số là độ dài của v: bốn cộng một cộng chín bằng mười bốn, nên là căn mười bốn. Mẫu là đáy của hình bình hành, tức chỉ phương của đường." },
          { html: R`$$d=\frac{3\sqrt6}{\sqrt{14}}=3\sqrt{\frac37}=\frac{3\sqrt{21}}{7}\approx1{,}96$$`,
            say: "Bước năm: chia. Ba căn sáu chia căn mười bốn bằng ba nhân căn của sáu phần mười bốn, tức ba căn của ba phần bảy. Trục căn ở mẫu được ba căn hai mươi mốt chia bảy, xấp xỉ một phẩy chín sáu. Cách một mất khoảng ba phút và là cách trình bày chuẩn theo giáo trình." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Pythagore với hình chiếu", title: "Chỉ cần ba tích vô hướng (≈ 1–2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\|\overrightarrow{M_0A}\|^2$, $\langle\overrightarrow{M_0A},\vec v\rangle$, $\|\vec v\|^2$ rồi thay vào Pythagore.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Chỉ cần ba con số: bình phương độ dài M không A, tích vô hướng của M không A với v, và bình phương độ dài v. Sau đó thay vào công thức Pythagore.", wait: 60 },
          { html: R`$$\|\overrightarrow{M_0A}\|^2=9+9+9=27$$$$\langle\overrightarrow{M_0A},\vec v\rangle=6+3+9=18$$`,
            say: "Bình phương độ dài M không A: ba bình cộng trừ ba bình cộng ba bình, bằng hai mươi bảy. Tích vô hướng với v: ba nhân hai bằng sáu, trừ ba nhân trừ một bằng ba, ba nhân ba bằng chín, tổng là mười tám. Bình phương độ dài v thì đã biết là mười bốn." },
          { html: R`$$d^2=27-\frac{18^2}{14}=27-\frac{162}{7}=\frac{27}{7}$$`,
            say: "Thay vào công thức. Mười tám bình bằng ba trăm hai mươi tư, chia mười bốn, rút gọn được một trăm sáu mươi hai phần bảy. Hai mươi bảy bằng một trăm tám mươi chín phần bảy. Lấy một trăm tám mươi chín trừ một trăm sáu mươi hai được hai mươi bảy. Vậy d bình bằng hai mươi bảy phần bảy." },
          { html: R`$$d=\sqrt{\frac{27}{7}}=\frac{3\sqrt{21}}{7}$$<div class="callout">Trùng Cách 1. Không có tích hữu hướng ⇒ ít sai dấu nhất.</div>`,
            say: "Lấy căn: căn của hai mươi bảy phần bảy bằng ba căn ba chia căn bảy, nhân tử và mẫu với căn bảy được ba căn hai mươi mốt chia bảy. Trùng với cách một. Cách hai ít phép tính nhất, không có tích hữu hướng nên ít bị sai dấu, chỉ mất một đến hai phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tìm hình chiếu H", title: "Khi đề hỏi thêm chân đường vuông góc (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $t$, suy ra $H=M_0+t\vec v$, rồi tính $\|\overrightarrow{AH}\|$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Tính tham số t của hình chiếu, suy ra tọa độ H, rồi tính độ dài đoạn A H. Cách này dài hơn, nhưng cho em cả điểm H.", wait: 90 },
          { html: R`$$t=\frac{\langle\overrightarrow{M_0A},\vec v\rangle}{\|\vec v\|^2}=\frac{18}{14}=\frac97$$`,
            say: "Bước một: t bằng tích vô hướng của M không A với v chia bình phương độ dài v, tức mười tám chia mười bốn, rút gọn thành chín phần bảy. Công thức này đến từ điều kiện vector A H vuông góc với v. Để ý hai con số mười tám và mười bốn đã gặp ở cách hai." },
          { html: R`$$H=\left(1+\tfrac{18}{7},\ -\tfrac97,\ -1+\tfrac{27}{7}\right)$$$$H=\left(\tfrac{25}{7},-\tfrac97,\tfrac{20}{7}\right)$$`,
            say: "Bước hai: H bằng M không cộng chín phần bảy nhân v. Tọa độ x bằng một cộng mười tám phần bảy, bằng hai mươi lăm phần bảy. Tọa độ y bằng không trừ chín phần bảy. Tọa độ z bằng trừ một cộng hai mươi bảy phần bảy, bằng hai mươi phần bảy." },
          { html: R`$$\overrightarrow{AH}=H-A=\tfrac37(-1,4,2)$$`,
            say: "Bước ba: vector A H bằng tọa độ H trừ tọa độ A. Hai mươi lăm phần bảy trừ bốn bằng trừ ba phần bảy. Trừ chín phần bảy trừ trừ ba bằng mười hai phần bảy. Hai mươi phần bảy trừ hai bằng sáu phần bảy. Rút ba phần bảy ra ngoài, còn lại trừ một, bốn, hai." },
          { html: R`$$d=\|\overrightarrow{AH}\|=\tfrac37\sqrt{21}$$<div class="callout">Thử: $-2-4+6=0$ ✔ nên $\overrightarrow{AH}\perp\vec v$.</div>`,
            say: "Bước bốn: độ dài A H bằng ba phần bảy nhân căn của một cộng mười sáu cộng bốn, tức ba căn hai mươi mốt chia bảy. Thử lại: trừ một nhân hai, cộng bốn nhân trừ một, cộng hai nhân ba, bằng trừ hai trừ bốn cộng sáu bằng không. Đúng là vuông góc. Cách ba mất khoảng năm phút." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Cực tiểu tam thức bậc hai", title: "Không cần nhớ công thức nào (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lấy $M=M_0+t\vec v$, tính $\|\overrightarrow{AM}\|^2$ theo $t$ và tìm giá trị nhỏ nhất.</div>`,
            say: "Cách bốn, cách mới so với bài mười sáu. Em hãy dừng video và thử làm theo cách này trước. Lấy một điểm M bất kỳ trên D theo tham số t, viết bình phương độ dài A M thành một tam thức bậc hai, rồi tìm giá trị nhỏ nhất của nó.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$M(1+2t,\ -t,\ -1+3t)\in D$</span></div>$$\overrightarrow{AM}=(2t-3,\ 3-t,\ 3t-3)$$`,
            say: "Bước một: điểm M trên D có tọa độ một cộng hai t, trừ t, trừ một cộng ba t. Lấy tọa độ M trừ tọa độ A được vector A M gồm ba thành phần: hai t trừ ba, ba trừ t, và ba t trừ ba. Mỗi giá trị của t là một điểm trên đường thẳng." },
          { html: R`<div class="step"><b class="n">2</b><span>Bình phương từng thành phần</span></div>$$4t^2-12t+9$$$$t^2-6t+9$$$$9t^2-18t+9$$`,
            say: "Bước hai: bình phương từng thành phần bằng hằng đẳng thức. Hai t trừ ba bình bằng bốn t bình trừ mười hai t cộng chín. Ba trừ t bình bằng t bình trừ sáu t cộng chín. Ba t trừ ba bình bằng chín t bình trừ mười tám t cộng chín." },
          { html: R`<div class="step"><b class="n">3</b><span>Cộng lại</span></div>$$f(t)=\|\overrightarrow{AM}\|^2=14t^2-36t+27$$`,
            say: "Bước ba: cộng ba biểu thức. Hệ số của t bình: bốn cộng một cộng chín bằng mười bốn. Hệ số của t: trừ mười hai trừ sáu trừ mười tám bằng trừ ba mươi sáu. Hằng số: chín cộng chín cộng chín bằng hai mươi bảy. Em để ý mười bốn là bình phương độ dài v, hai mươi bảy là bình phương độ dài M không A." },
          { html: R`<div class="step"><b class="n">4</b><span>Tách bình phương</span></div>$$f(t)=14\left(t-\tfrac97\right)^2+\tfrac{27}{7}$$`,
            say: "Bước bốn: tách bình phương. Đỉnh parabol ở t bằng ba mươi sáu chia hai mươi tám, bằng chín phần bảy. Phần còn dư bằng hai mươi bảy trừ mười bốn nhân tám mươi mốt phần bốn mươi chín, tức hai mươi bảy trừ một trăm sáu mươi hai phần bảy, bằng hai mươi bảy phần bảy." },
          { html: R`$$\min f=\tfrac{27}{7}\ \ \text{tại}\ t=\tfrac97$$$$d=\sqrt{\min f}=\frac{3\sqrt{21}}{7}$$`,
            say: "Bước năm: số hạng bình phương không âm, nên f nhỏ nhất bằng hai mươi bảy phần bảy, đạt khi t bằng chín phần bảy. Đó đúng là tham số của hình chiếu H ở cách ba. Lấy căn, khoảng cách bằng ba căn hai mươi mốt chia bảy. Đừng quên lấy căn, vì f là bình phương khoảng cách." }
        ]}
      ]},

      /* ================= MỞ RỘNG CẢ DẠNG ================= */
      { sec: "Mở rộng — Hai đường thẳng", title: "Song song và chéo nhau", scenes: [
        { title: "Luôn xét tích hữu hướng trước", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$D'$ đi qua $A$, chỉ phương $\vec w=(4,-2,6)$. Tính $d(D,D')$.</div>`,
            say: "Bây giờ mở rộng ra cả dạng, hai đường thẳng. Em hãy dừng video và thử làm câu này trước. Đường D phẩy đi qua điểm A, có vector chỉ phương w bằng bốn, trừ hai, sáu. Tính khoảng cách giữa đường D và đường D phẩy.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec w=(4,-2,6)=2\vec v$</span></div>$$\vec v\times\vec w=\vec O$$<div class="callout">$A\notin D$ (vì $d(A,D)\ne0$) ⇒ hai đường <b>song song</b>.</div>`,
            say: "Bước một, luôn xét hai vector chỉ phương. W bằng hai nhân v, nên tích hữu hướng bằng vector không. Hai đường song song hoặc trùng nhau. Điểm A thuộc D phẩy nhưng không thuộc D, vì khoảng cách từ A đến D khác không. Vậy hai đường song song, không trùng." },
          { html: R`<div class="step"><b class="n">2</b><span>Song song ⇒ quay về điểm – đường</span></div>$$d(D,D')=d(A,D)=\frac{3\sqrt{21}}{7}$$`,
            say: "Bước hai: khi hai đường song song, mọi điểm của đường này cách đường kia cùng một đoạn. Nên chỉ cần lấy một điểm của D phẩy, ở đây là A, rồi tính khoảng cách đến D. Đáp số là ba căn hai mươi mốt chia bảy, đúng con số vừa tính. Ở trường hợp này công thức chéo nhau không dùng được, vì mẫu số bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Chéo nhau — Ch. I §4.3 Bài toán 6</span>$$d=\frac{|(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})|}{\|\vec v_1\times\vec v_2\|}$$Thể tích hình hộp ÷ diện tích đáy.</div>`,
            say: "Trường hợp hai đường chéo nhau, Bài toán sáu. Dựng hình hộp trên hai vector chỉ phương và vector nối M một với M hai. Giá trị tuyệt đối của tích hỗn hợp là thể tích hộp, độ dài tích hữu hướng là diện tích đáy. Chiều cao của hộp chính là khoảng cách giữa hai đường. Phần tính chi tiết em xem ở video bài mười bảy." },
          { html: R`<div class="step"><b class="n">1</b><span>$\vec v_1\times\vec v_2\ne\vec O$, tích hỗn hợp $\ne0$: <b>chéo nhau</b>.</span></div><div class="step"><b class="n">2</b><span>$\vec v_1\times\vec v_2\ne\vec O$, tích hỗn hợp $=0$: cắt nhau, $d=0$.</span></div>`,
            say: "Lưu ý thêm. Khi tích hữu hướng khác vector không, tích hỗn hợp cho biết vị trí: khác không thì hai đường chéo nhau, bằng không thì hai đường cắt nhau và khoảng cách bằng không. Công thức Bài toán sáu vẫn cho đúng số không trong trường hợp cắt nhau, nên em cứ tính bình thường rồi kết luận." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 diện tích</td><td>Ch. I §3.6</td><td>≈ 3 phút</td><td>🏆 chuẩn</td></tr><tr><td>2 Pythagore</td><td>Ch. I §3.5</td><td>1–2 phút</td><td>🏆 ít tính</td></tr><tr><td>3 tìm $H$</td><td>§3.5, §4.1</td><td>≈ 5 phút</td><td>hỏi $H$</td></tr><tr><td>4 tam thức</td><td>§3.4, lớp 10</td><td>≈ 3 phút</td><td>quên công thức</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Cách một khoảng ba phút, là cách trình bày chuẩn. Cách hai chỉ một đến hai phút, ít phép tính nhất. Cách ba khoảng năm phút, chỉ đáng dùng khi đề hỏi thêm chân đường vuông góc hoặc điểm đối xứng. Cách bốn khoảng ba phút, là cứu cánh khi em quên công thức." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span><b>Cách 1</b> để trình bày, hoặc <b>Cách 2</b> để tính nhanh. Làm cả hai thì thử chéo được: $\frac{54}{14}=\frac{27}{7}$.</div>`,
            say: "Cho ví dụ này, thầy khuyên trình bày cách một vì đúng công thức giáo trình, hoặc cách hai nếu muốn nhanh. Còn thời gian thì làm cả hai để thử chéo: bình phương kết quả cách một bằng năm mươi bốn chia mười bốn, rút gọn được hai mươi bảy phần bảy, đúng bằng d bình ở cách hai." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc của dạng 12</span>Điểm – đường ⇒ Cách 1 hoặc 2.<br>Hỏi thêm chân, điểm đối xứng ⇒ Cách 3.<br>Hai đường ⇒ xét $\vec v_1\times\vec v_2$ trước.</div>`,
            say: "Quy tắc chung của cả dạng. Một: điểm đến đường, chỉ hỏi khoảng cách thì dùng cách một hoặc cách hai. Hai: hỏi thêm chân đường vuông góc hay điểm đối xứng thì tìm hình chiếu. Ba: hai đường thẳng thì luôn tính tích hữu hướng hai chỉ phương trước, khác không thì công thức chéo nhau, bằng không thì quay về điểm đến đường." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Rút thừa số chung</span>$\overrightarrow{M_0A}=3(1,-1,1)$<br>$(1,-1,1)\times\vec v=(-2,-1,1)$, độ dài $\sqrt6$.</div>`,
            say: "Mẹo thứ nhất: rút thừa số chung trước khi tính. Vector M không A bằng ba nhân một, trừ một, một. Tích hữu hướng của một, trừ một, một với v là trừ hai, trừ một, một, độ dài căn sáu. Nhân lại với ba được ba căn sáu. Số nhỏ thì khó sai." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Ước lượng 10 giây</span>$d\le\|\overrightarrow{M_0A}\|=\sqrt{27}\approx5{,}2$. Ta được $1{,}96$: hợp lý.</div>`,
            say: "Mẹo thứ hai: ước lượng. Đoạn vuông góc là đoạn ngắn nhất, nên khoảng cách không thể lớn hơn đoạn M không A. Đoạn đó dài căn hai mươi bảy, khoảng năm phẩy hai. Đáp số một phẩy chín sáu nhỏ hơn, hợp lý. Ra số lớn hơn năm phẩy hai là chắc chắn sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Chia cho $\|\overrightarrow{M_0A}\|$ thay vì $\|\vec v\|$.<br>• Dùng công thức chéo nhau cho hai đường song song.<br>• Quên lấy căn ở Cách 4.<br>• Sai dấu thành phần giữa của tích hữu hướng.</div>`,
            say: "Các bẫy. Một: chia cho độ dài M không A; mẫu luôn là đáy, tức độ dài chỉ phương của đường. Hai: đem công thức chéo nhau cho hai đường song song, mẫu sẽ bằng không. Ba: ở cách bốn quên lấy căn giá trị nhỏ nhất. Bốn: sai dấu thành phần giữa của tích hữu hướng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 12", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số ví dụ</span>$$d(A,D)=\frac{3\sqrt{21}}{7}\approx1{,}96$$</div><div class="chips"><span class="chip c1">Bốn cách cùng một đáp số</span></div>`,
            say: "Tóm tắt. Khoảng cách từ A đến D trong ví dụ bằng ba căn hai mươi mốt chia bảy, xấp xỉ một phẩy chín sáu. Bốn cách, diện tích chia đáy, Pythagore, tìm hình chiếu và cực tiểu tam thức, đều cho cùng một đáp số. Mỗi cách là một góc nhìn của cùng một đoạn vuông góc." },
          { html: R`<div class="callout">🎯 Điểm – đường: $\frac{\|\overrightarrow{M_0A}\times\vec v\|}{\|\vec v\|}$<br>Song song: lấy một điểm, quay về điểm – đường.<br>Chéo nhau: thể tích hộp ÷ diện tích đáy.</div>`,
            say: "Ba câu cần nhớ. Điểm đến đường: độ dài tích hữu hướng chia độ dài chỉ phương. Hai đường song song: lấy một điểm của đường này rồi tính khoảng cách đến đường kia. Hai đường chéo nhau: thể tích hình hộp chia diện tích đáy. Em hãy tự làm lại ví dụ mà không nhìn video, rồi đối chiếu đáp số." }
        ]}
      ]}
    ]
  };
})();
