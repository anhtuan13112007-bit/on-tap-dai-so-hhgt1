/* Video giải bài — Chương 1, x5: Bài bổ sung 5 — hình chiếu của M(2,3,1) lên đường thẳng và khoảng cách */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/x5"] = {
    id: "g-x5", title: "Bài bổ sung 5 — Hình chiếu của một điểm lên đường thẳng: ba cách tìm chân, hai cách tính khoảng cách", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 5</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm hình chiếu $H$ của $M(2,3,1)$ lên đường thẳng $\Delta$ qua $(1,0,0)$, chỉ phương $\vec v=(1,1,1)$. Tính $d(M,\Delta)$ bằng hai cách.</div>`,
            say: "Chào em. Đây là video bài bổ sung năm, chương một. Cho điểm M có tọa độ hai, ba, một. Đường thẳng delta đi qua điểm một, không, không và có vector chỉ phương v bằng một, một, một. Đề yêu cầu hai việc: tìm hình chiếu H của M lên delta, và tính khoảng cách từ M đến delta bằng hai cách khác nhau." },
          { html: R`<div class="chips"><span class="chip c1">$M(2,3,1)$</span><span class="chip c2">$M_0(1,0,0)\in\Delta$</span><span class="chip c3">$\vec v=(1,1,1)$</span></div><div class="callout">Ý 1: tìm <b>điểm</b> $H$. Ý 2: tính <b>số</b> $d$, bằng <b>hai cách</b>.</div>`,
            say: "Thầy gạch chân. Dữ kiện: điểm M, điểm M không thuộc delta là một, không, không, và vector chỉ phương v. Yêu cầu thứ nhất là một điểm, tức ba tọa độ của H. Yêu cầu thứ hai là một con số, và đề bắt buộc phải làm hai cách. Vì vậy bài giải nên chia thành hai phần rõ ràng, người chấm sẽ tìm đủ cả hai cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 — hình chiếu và khoảng cách", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 12: khoảng cách điểm – đường</span><span class="chip c2">Thêm yêu cầu: chân đường vuông góc</span></div>`,
            say: "Nhận diện. Đây là dạng mười hai, khoảng cách từ điểm đến đường thẳng, nhưng có thêm yêu cầu tìm chân đường vuông góc. Khi đề hỏi hình chiếu thì công thức tích hữu hướng không đủ, vì nó chỉ cho độ dài. Em phải tìm được điểm H trước, rồi khoảng cách lấy ra gần như miễn phí." },
          { html: R`<div class="chips"><span class="chip c1">Tìm $H$ — 3 cách</span></div><div class="box ex"><span class="lbl">Ba hướng</span>(1) $\overrightarrow{MH}\perp\vec v$<br>(2) công thức hình chiếu vector<br>(3) cắt $\Delta$ bằng mặt phẳng vuông góc</div>`,
            say: "Tìm H có ba cách. Cách một: gọi H theo tham số rồi ép vector M H vuông góc với chỉ phương. Cách hai: dùng công thức hình chiếu của một vector lên một phương, tức bài tập lý thuyết ở mục ba chấm năm. Cách ba: viết mặt phẳng qua M vuông góc với delta, rồi tìm giao điểm của nó với delta." },
          { html: R`<div class="chips"><span class="chip c2">Tính $d$ — 2 cách theo đề</span></div><div class="box ex"><span class="lbl">Hai cách</span>(1) độ dài $\overrightarrow{MH}$<br>(2) công thức tích hữu hướng<br>Thử lại: Pythagore</div>`,
            say: "Tính khoảng cách thì đề yêu cầu hai cách. Cách một: tính độ dài vector M H vì đã có H. Cách hai: công thức tích hữu hướng của Bài toán năm, không dùng đến H, nên hai cách độc lập và kiểm tra lẫn nhau được. Thầy còn thêm Pythagore để thử lại lần thứ ba." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Các công cụ cho từng cách", scenes: [
        { title: "Phương trình tham số, vuông góc, hình chiếu", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.1, §3.5</span>$H\in\Delta\iff H=M_0+t\vec v$.<br>$\vec a\perp\vec b\iff\langle\vec a,\vec b\rangle=0$.<br>$H$ là hình chiếu của $M$ $\iff\overrightarrow{MH}\perp\vec v$.</div>`,
            say: "Lý thuyết thứ nhất, mục bốn chấm một và ba chấm năm. Điểm H nằm trên delta khi H bằng M không cộng t nhân v. Hai vector vuông góc khi tích vô hướng bằng không. Và H là hình chiếu vuông góc của M lên delta khi H thuộc delta và vector M H vuông góc với chỉ phương v của delta." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — hình chiếu vector (bài tập trong lý thuyết)</span>$$\overrightarrow{M_0H}=\frac{\langle\overrightarrow{M_0M},\vec v\rangle}{\|\vec v\|^2}\,\vec v$$</div>`,
            say: "Lý thuyết thứ hai, cho cách hai. Vector M không H chính là hình chiếu vuông góc của vector M không M lên phương v. Công thức hình chiếu: tích vô hướng của M không M với v, chia cho bình phương độ dài v, rồi nhân với v. Hệ số đứng trước v chính là tham số t của H." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.2 — mặt phẳng</span>Mặt phẳng qua $M(x_0,y_0,z_0)$, pháp tuyến $(A,B,C)$:$$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$$</div>`,
            say: "Lý thuyết thứ ba, cho cách ba. Mặt phẳng qua điểm M có vector pháp tuyến A, B, C có phương trình: A nhân x trừ x không, cộng B nhân y trừ y không, cộng C nhân z trừ z không, bằng không. Mặt phẳng vuông góc với delta thì lấy luôn chỉ phương của delta làm pháp tuyến." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 Bài toán 5</span>$$d(M,\Delta)=\frac{\|\overrightarrow{M_0M}\times\vec v\|}{\|\vec v\|}$$</div>`,
            say: "Lý thuyết thứ tư, cho cách tính khoảng cách thứ hai, Bài toán năm. Khoảng cách từ M đến delta bằng độ dài tích hữu hướng của M không M với v, chia độ dài v. Đó là diện tích hình bình hành chia cho đáy. Công thức này không cần biết H." }
        ]}
      ]},

      /* ================= TÌM H — CÁCH 1 ================= */
      { sec: "Tìm H — Cách 1: ép vuông góc", title: "Tham số hóa và một phương trình (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $H$ theo $t$, tính $\overrightarrow{MH}$, giải $\langle\overrightarrow{MH},\vec v\rangle=0$.</div>`,
            say: "Tìm H, cách một. Em hãy dừng video và thử làm theo cách này trước. Viết tọa độ H theo tham số t, tính vector M H, rồi giải phương trình tích vô hướng của M H với v bằng không.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$H\in\Delta$</span></div>$$H=(1+t,\ t,\ t)$$`,
            say: "Bước một: H thuộc delta nên H bằng M không cộng t nhân v. M không là một, không, không, v là một, một, một. Vậy H có tọa độ một cộng t, t, t. Toàn bộ bài toán bây giờ chỉ còn một ẩn là t." },
          { html: R`<div class="step"><b class="n">2</b><span>$\overrightarrow{MH}=H-M$</span></div>$$\overrightarrow{MH}=(t-1,\ t-3,\ t-1)$$`,
            say: "Bước hai: vector M H bằng tọa độ H trừ tọa độ M. Thành phần thứ nhất: một cộng t trừ hai bằng t trừ một. Thành phần thứ hai: t trừ ba. Thành phần thứ ba: t trừ một. Chú ý đúng thứ tự là H trừ M." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{MH}\perp\vec v$</span></div>$$(t-1)+(t-3)+(t-1)=0$$$$3t-5=0$$`,
            say: "Bước ba: điều kiện vuông góc. Vì v bằng một, một, một, tích vô hướng chỉ là tổng ba thành phần: t trừ một, cộng t trừ ba, cộng t trừ một. Gom lại được ba t trừ năm bằng không. Đây là phương trình bậc nhất." },
          { html: R`$$t=\tfrac53$$$$H=\left(\tfrac83,\tfrac53,\tfrac53\right)$$`,
            say: "Bước bốn: t bằng năm phần ba. Thay vào: x bằng một cộng năm phần ba bằng tám phần ba, y bằng năm phần ba, z bằng năm phần ba. Vậy hình chiếu H có tọa độ tám phần ba, năm phần ba, năm phần ba." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại 10 giây</span>$\overrightarrow{MH}=\left(\tfrac23,-\tfrac43,\tfrac23\right)$<br>Tổng ba thành phần $=0$ ✔</div>`,
            say: "Thử lại ngay. Vector M H bằng hai phần ba, trừ bốn phần ba, hai phần ba. Tích vô hướng với một, một, một là tổng ba thành phần: hai phần ba trừ bốn phần ba cộng hai phần ba bằng không. Đúng là vuông góc." }
        ]}
      ]},

      /* ================= TÌM H — CÁCH 2 ================= */
      { sec: "Tìm H — Cách 2: công thức hình chiếu vector", title: "Một phân số là xong (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\overrightarrow{M_0M}$, rồi $t=\frac{\langle\overrightarrow{M_0M},\vec v\rangle}{\|\vec v\|^2}$.</div>`,
            say: "Tìm H, cách hai. Em hãy dừng video và thử làm theo cách này trước. Tính vector M không M, rồi lấy tích vô hướng của nó với v chia cho bình phương độ dài v để được t.", wait: 60 },
          { html: R`$$\overrightarrow{M_0M}=M-M_0=(1,3,1)$$`,
            say: "Bước một: vector M không M bằng tọa độ M trừ tọa độ M không. Hai trừ một bằng một, ba trừ không bằng ba, một trừ không bằng một. Vậy được vector một, ba, một. Đây là vector nối điểm đã biết trên đường thẳng với điểm cần chiếu." },
          { html: R`$$\langle\overrightarrow{M_0M},\vec v\rangle=1+3+1=5$$$$\|\vec v\|^2=3$$$$t=\tfrac53$$`,
            say: "Bước hai: tích vô hướng với v bằng một cộng ba cộng một, bằng năm. Bình phương độ dài v bằng một cộng một cộng một, bằng ba. Vậy t bằng năm phần ba, đúng như cách một. Em để ý mẫu là bình phương độ dài v, không phải độ dài v." },
          { html: R`$$H=M_0+\tfrac53(1,1,1)$$$$H=\left(\tfrac83,\tfrac53,\tfrac53\right)$$`,
            say: "Bước ba: H bằng M không cộng năm phần ba nhân một, một, một, được tám phần ba, năm phần ba, năm phần ba. Trùng cách một. Cách hai thực chất là cách một đã giải sẵn phương trình, nên chỉ mất khoảng một phút." }
        ]}
      ]},

      /* ================= TÌM H — CÁCH 3 ================= */
      { sec: "Tìm H — Cách 3: mặt phẳng vuông góc", title: "Giao của đường và mặt (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết mặt phẳng qua $M$ vuông góc với $\Delta$, rồi cắt nó với $\Delta$.</div>`,
            say: "Tìm H, cách ba. Em hãy dừng video và thử làm theo cách này trước. Viết phương trình mặt phẳng đi qua M và vuông góc với delta, rồi tìm giao điểm của mặt phẳng đó với delta.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Pháp tuyến $=\vec v=(1,1,1)$, qua $M(2,3,1)$</span></div>$$x+y+z-6=0$$`,
            say: "Bước một: mặt phẳng vuông góc với delta nên nhận v làm pháp tuyến. Viết x trừ hai, cộng y trừ ba, cộng z trừ một, bằng không. Gom hằng số: trừ hai trừ ba trừ một bằng trừ sáu. Vậy mặt phẳng là x cộng y cộng z trừ sáu bằng không." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay $(1+t,t,t)$ vào mặt phẳng</span></div>$$1+3t-6=0\ \Rightarrow\ t=\tfrac53$$`,
            say: "Bước hai: hình chiếu H chính là giao điểm của delta với mặt phẳng này, vì M H nằm trong mặt phẳng nên vuông góc với delta. Thay tọa độ một cộng t, t, t vào: một cộng ba t trừ sáu bằng không, suy ra t bằng năm phần ba. Cùng một giá trị, cùng điểm H." }
        ]}
      ]},

      /* ================= TÍNH d — CÁCH 1 ================= */
      { sec: "Tính d — Cách 1: độ dài MH", title: "Dùng điểm H vừa tìm (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $d(M,\Delta)=\|\overrightarrow{MH}\|$.</div>`,
            say: "Sang ý thứ hai, tính khoảng cách, cách một. Em hãy dừng video và thử làm theo cách này trước. Vì đã có H, khoảng cách từ M đến delta chính là độ dài đoạn M H.", wait: 60 },
          { html: R`$$\overrightarrow{MH}=\left(\tfrac23,-\tfrac43,\tfrac23\right)$$$$\|\overrightarrow{MH}\|=\frac{\sqrt{4+16+4}}{3}$$`,
            say: "Vector M H bằng hai phần ba, trừ bốn phần ba, hai phần ba. Đưa mẫu chung ba ra ngoài căn: độ dài bằng căn của hai bình cộng trừ bốn bình cộng hai bình, chia ba. Tức là căn của bốn cộng mười sáu cộng bốn, chia ba." },
          { html: R`$$d=\frac{\sqrt{24}}{3}=\frac{2\sqrt6}{3}\approx1{,}63$$`,
            say: "Tổng trong căn là hai mươi bốn. Căn hai mươi bốn bằng căn bốn nhân sáu, bằng hai căn sáu. Vậy khoảng cách bằng hai căn sáu chia ba, xấp xỉ một phẩy sáu ba. Đây là đáp số cách thứ nhất của ý hai." }
        ]}
      ]},

      /* ================= TÍNH d — CÁCH 2 ================= */
      { sec: "Tính d — Cách 2: tích hữu hướng", title: "Bài toán 5, không dùng H (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\overrightarrow{M_0M}\times\vec v$ rồi áp dụng Bài toán 5.</div>`,
            say: "Tính khoảng cách, cách hai. Em hãy dừng video và thử làm theo cách này trước. Tính tích hữu hướng của vector M không M với v, rồi chia độ dài của nó cho độ dài v.", wait: 90 },
          { html: R`$$\vec a=(1,3,1),\ \ \vec v=(1,1,1)$$$$\vec a\times\vec v=(3-1,\ 1-1,\ 1-3)$$`,
            say: "Đặt a bằng vector M không M là một, ba, một. Thành phần một: ba nhân một trừ một nhân một, tức ba trừ một. Thành phần hai: một nhân một trừ một nhân một, tức một trừ một. Thành phần ba: một nhân một trừ ba nhân một, tức một trừ ba." },
          { html: R`$$\vec a\times\vec v=(2,0,-2)$$$$\|\vec a\times\vec v\|=2\sqrt2,\quad\|\vec v\|=\sqrt3$$`,
            say: "Vậy tích hữu hướng bằng hai, không, trừ hai. Thử lại: tích vô hướng với v bằng hai cộng không trừ hai bằng không, đúng. Độ dài bằng căn tám, tức hai căn hai. Độ dài v bằng căn ba." },
          { html: R`$$d=\frac{2\sqrt2}{\sqrt3}=\frac{2\sqrt6}{3}$$<div class="callout">Trùng Cách 1 ✔</div>`,
            say: "Khoảng cách bằng hai căn hai chia căn ba. Nhân tử và mẫu với căn ba được hai căn sáu chia ba. Trùng hoàn toàn với cách một. Vì cách này không dùng điểm H, nên việc hai cách ra cùng số cũng xác nhận luôn điểm H đã tìm đúng khoảng cách." }
        ]}
      ]},

      /* ================= THỬ LẠI PYTHAGORE ================= */
      { sec: "Tính d — Thử lại bằng Pythagore", title: "Cách thứ ba để kiểm tra (≈ 1 phút)", scenes: [
        { title: "Thử lại", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Kiểm tra $d$ bằng $\|\overrightarrow{M_0M}\|^2$ và $\langle\overrightarrow{M_0M},\vec v\rangle$.</div>`,
            say: "Thử lại lần thứ ba bằng Pythagore. Em hãy dừng video và tự tính trước. Dùng bình phương độ dài M không M trừ đi bình phương hình chiếu của nó lên phương v.", wait: 60 },
          { html: R`$$d^2=\|\overrightarrow{M_0M}\|^2-\frac{\langle\overrightarrow{M_0M},\vec v\rangle^2}{\|\vec v\|^2}$$$$d^2=11-\frac{25}{3}=\frac83$$`,
            say: "Bình phương độ dài M không M bằng một cộng chín cộng một, bằng mười một. Bình phương hình chiếu bằng năm bình chia ba, là hai mươi lăm phần ba. Mười một trừ hai mươi lăm phần ba bằng tám phần ba. Đúng bằng bình phương của hai căn sáu chia ba, tức hai mươi bốn phần chín, rút gọn là tám phần ba." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Tìm $H$</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>1 ép vuông góc</td><td>§3.5, §4.1</td><td>≈ 3 phút</td></tr><tr><td>2 hình chiếu 🏆</td><td>§3.5</td><td>≈ 1 phút</td></tr><tr><td>3 mặt phẳng</td><td>§4.2, §4.3</td><td>≈ 2 phút</td></tr></table>`,
            say: "So sánh ba cách tìm H, tất cả đều trong chương một. Cách ép vuông góc khoảng ba phút, dễ hiểu nhất. Cách công thức hình chiếu khoảng một phút, nhanh nhất. Cách mặt phẳng vuông góc khoảng hai phút, hợp khi đề đã bắt viết mặt phẳng đó ở câu trước." },
          { html: R`<table class="mini"><tr><td><b>Tính $d$</b></td><td><b>Cần gì</b></td><td><b>Thời gian</b></td></tr><tr><td>$\|\overrightarrow{MH}\|$ 🏆</td><td>đã có $H$</td><td>≈ 1 phút</td></tr><tr><td>tích hữu hướng 🏆</td><td>không cần $H$</td><td>≈ 2 phút</td></tr><tr><td>Pythagore</td><td>thử lại</td><td>≈ 1 phút</td></tr></table>`,
            say: "So sánh cách tính khoảng cách. Độ dài M H mất một phút vì đã có H. Công thức tích hữu hướng khoảng hai phút và không cần H. Đề yêu cầu hai cách, thì viết đúng hai cách này. Pythagore mất chừng một phút, em dùng để thử lại ở nháp." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Tìm $H$ bằng <b>Cách 2</b> (nêu công thức, giải thích $\overrightarrow{MH}\perp\vec v$).<br>Tính $d$: độ dài $MH$ và tích hữu hướng.</div>`,
            say: "Cho bài này: tìm H bằng cách hai, một phân số là xong, nhớ ghi rõ điều kiện vector M H vuông góc với v để được điểm lập luận. Sau đó tính khoảng cách bằng độ dài M H và bằng tích hữu hướng, đúng hai cách đề đòi. Quy tắc chung: đề hỏi chân đường vuông góc thì tìm H trước." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử $H$ hai điều</span>$\overrightarrow{MH}\cdot\vec v=0$ ✔<br>$H\in\Delta$: $\tfrac83-1=\tfrac53$ ✔</div>`,
            say: "Mẹo thử điểm H, kiểm đủ hai điều. Điều một: vector M H nhân vô hướng với v phải bằng không. Điều hai: H phải nằm trên delta, tức hoành độ trừ một bằng tung độ và bằng cao độ: tám phần ba trừ một bằng năm phần ba. Cả hai đều đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Nếu hỏi thêm điểm đối xứng</span>$$M'=2H-M$$$$M'=\left(\tfrac{10}{3},\tfrac13,\tfrac73\right)$$</div>`,
            say: "Mẹo mở rộng: nếu đề hỏi thêm điểm đối xứng của M qua delta, thì H là trung điểm của M M phẩy, nên M phẩy bằng hai H trừ M. Mười sáu phần ba trừ hai bằng mười phần ba. Mười phần ba trừ ba bằng một phần ba. Mười phần ba trừ một bằng bảy phần ba." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Ép $\overrightarrow{MH}\perp\overrightarrow{M_0M}$: sai, phải vuông góc <b>chỉ phương</b> $\vec v$.<br>• Mẫu của $t$ là $\|\vec v\|^2$.<br>• Đề đòi hai cách mà chỉ viết một.</div>`,
            say: "Các bẫy. Một: ép M H vuông góc với M không M, sai hoàn toàn, phải vuông góc với chỉ phương v của đường. Hai: trong công thức t, mẫu là bình phương độ dài v, nếu quên bình phương sẽ ra năm chia căn ba. Ba: đề đòi hai cách tính khoảng cách mà chỉ làm một thì mất điểm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$H\left(\tfrac83,\tfrac53,\tfrac53\right)$$$$d(M,\Delta)=\frac{2\sqrt6}{3}$$</div>`,
            say: "Tóm tắt bài bổ sung năm. Hình chiếu của M lên delta là điểm H có tọa độ tám phần ba, năm phần ba, năm phần ba, ứng với tham số t bằng năm phần ba. Khoảng cách từ M đến delta bằng hai căn sáu chia ba, được xác nhận bằng độ dài M H, bằng tích hữu hướng và bằng Pythagore." },
          { html: R`<div class="callout">🎯 Hỏi chân ⇒ $t=\frac{\langle\overrightarrow{M_0M},\vec v\rangle}{\|\vec v\|^2}$ · Hỏi hai cách ⇒ $MH$ và tích hữu hướng · thử $\overrightarrow{MH}\perp\vec v$.</div>`,
            say: "Ghi nhớ cho phòng thi. Đề hỏi chân đường vuông góc thì tính t bằng công thức hình chiếu. Đề đòi hai cách tính khoảng cách thì dùng độ dài M H và tích hữu hướng. Luôn thử lại điều kiện vuông góc. Em hãy tự làm lại bài này không nhìn video rồi đối chiếu đáp số." }
        ]}
      ]}
    ]
  };
})();
