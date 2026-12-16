/* Video giải bài — Chương 1, e15: Bài 15 — Giáo trình (mặt phân giác của hai mặt phẳng) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/e15"] = {
    id: "g-e15", title: "Bài 15 — Lập phương trình mặt phân giác của hai mặt phẳng", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 15 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Lập phương trình mặt phân giác của: $\ P: 7x-4y+4z-8=0$, $\ P': 4x+8y+z-11=0$.</div>`,
            say: "Chào em. Đây là video bài mười lăm, chương một. Đề cho hai mặt phẳng. Mặt phẳng P: bảy x trừ bốn y cộng bốn z trừ tám bằng không. Mặt phẳng P phẩy: bốn x cộng tám y cộng z trừ mười một bằng không. Yêu cầu: lập phương trình mặt phân giác của hai mặt phẳng này. Chú ý chữ mặt phân giác, em sẽ thấy có không chỉ một mặt." },
          { html: R`<div class="chips"><span class="chip c1">2 mặt cắt nhau</span><span class="chip c2">$\vec n=(7,-4,4)$</span><span class="chip c3">$\vec n'=(4,8,1)$</span></div><div class="callout">Hỏi “mặt phân giác” ⇒ thường có <b>hai</b> mặt phẳng (hai dấu $\pm$). Đáp số là <b>hai phương trình</b>.</div>`,
            say: "Thầy gạch chân dữ kiện. Hai vector pháp tuyến là n bằng bảy, trừ bốn, bốn và n phẩy bằng bốn, tám, một. Hai mặt phẳng cắt nhau theo một giao tuyến, chia không gian thành bốn góc nhị diện. Có hai mặt phẳng chia đôi các góc đó, nên đáp số sẽ là hai phương trình, không phải một." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 — mặt phân giác = tập điểm cách đều", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: khoảng cách điểm – mặt</span><span class="chip c2">Mặt phân giác = tập điểm cách đều</span></div><div class="callout">“Mặt phân giác” ⇒ <b>$d(M,P)=d(M,P')$</b>, dùng công thức khoảng cách ở Bài toán 4 (Ch. I §4.3).</div>`,
            say: "Nhận diện. Đây là dạng mười một, khoảng cách điểm đến mặt phẳng, ứng dụng cho mặt phân giác. Mặt phân giác của hai mặt phẳng là tập các điểm cách đều hai mặt phẳng đó. Vậy ta viết đẳng thức hai khoảng cách theo Bài toán bốn, chương một mục bốn chấm ba, rồi phá trị tuyệt đối." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đẳng thức khoảng cách, phá $|\ |$</span><span class="chip c2">Cách 2: chuẩn hóa rồi cộng, trừ (ngoài giáo trình)</span></div>`,
            say: "Bài này có hai cách. Cách một dùng định nghĩa: viết đẳng thức hai khoảng cách, phá trị tuyệt đối với hai dấu, ra hai mặt phân giác. Cách hai là cách tắt, cộng hoặc trừ hai phương trình đã chia cho độ dài pháp tuyến, và nó dựa trên khái niệm chùm mặt phẳng, kiến thức ngoài giáo trình. Thầy sẽ nói rõ điều này." },
          { html: R`<div class="box q"><span class="lbl">Mục tiêu video</span>Viết đúng <b>hai</b> mặt phân giác, không sai dấu khi trừ và cộng vế, và biết <b>kiểm tra nhanh</b> bằng một điểm cụ thể.</div>`,
            say: "Mục tiêu của video này là viết đúng hai mặt phân giác, không sai dấu khi trừ và cộng hai vế, và biết cách kiểm tra nhanh bằng một điểm cụ thể. Trước mỗi cách, em hãy dừng video và tự làm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ", scenes: [
        { title: "Bài toán 4, trị tuyệt đối, chùm mặt phẳng", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §4.3 — Bài toán 4 và mặt phân giác</span>$$d(M,P)=\frac{|Ax+By+Cz+D|}{\sqrt{A^2+B^2+C^2}}$$ Mặt phân giác: $\ \dfrac{|A_1x+B_1y+C_1z+D_1|}{\|\vec n_1\|}=\dfrac{|A_2x+B_2y+C_2z+D_2|}{\|\vec n_2\|}$.</div>`,
            say: "Lý thuyết một, chương một mục bốn chấm ba. Khoảng cách từ điểm M có tọa độ x, y, z đến mặt phẳng bằng trị tuyệt đối của A x cộng B y cộng C z cộng D chia độ dài pháp tuyến. Mặt phân giác của hai mặt phẳng là tập điểm có hai khoảng cách bằng nhau, nên trị tuyệt đối thứ nhất chia chuẩn thứ nhất bằng trị tuyệt đối thứ hai chia chuẩn thứ hai." },
          { html: R`<div class="box thm"><span class="lbl">Lớp 10 — trị tuyệt đối</span>$|X|=|Y|\iff X=Y\ \text{hoặc}\ X=-Y$.<br>Hai dấu ⇒ <b>hai</b> phương trình bậc nhất ⇒ <b>hai</b> mặt phẳng.</div>`,
            say: "Lý thuyết hai, kiến thức lớp mười: hai số có cùng giá trị tuyệt đối khi và chỉ khi chúng bằng nhau hoặc đối nhau. Mỗi khả năng cho một phương trình bậc nhất, tức một mặt phẳng. Đó là lý do bài này có hai mặt phân giác." },
          { html: R`<div class="box thm"><span class="lbl">Toán ngoài giáo trình — chùm mặt phẳng</span>Các mặt phẳng chứa giao tuyến của $P$ và $P'$ có dạng $\alpha P+\beta P'=0$. Mặt phân giác thuộc chùm này với $\ \dfrac{P}{\|\vec n\|}\pm\dfrac{P'}{\|\vec n'\|}=0$.</div>`,
            say: "Lý thuyết ba, kiến thức ngoài giáo trình, thầy nói rõ để em biết. Mọi mặt phẳng chứa giao tuyến của P và P phẩy có dạng an pha nhân P cộng bê ta nhân P phẩy bằng không, gọi là chùm mặt phẳng. Hai mặt phân giác nằm trong chùm này, với hệ số là một chia chuẩn của n và cộng hoặc trừ một chia chuẩn của n phẩy. Cách hai dùng điều này. Nếu em chưa học chùm mặt phẳng, cứ dùng cách một, đủ để được điểm tối đa." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đẳng thức khoảng cách, phá trị tuyệt đối", title: "Định nghĩa mặt phân giác (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\|\vec n\|$, $\|\vec n'\|$. Viết $d(M,P)=d(M,P')$, rút gọn, phá trị tuyệt đối với hai dấu, ra hai phương trình.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tính độ dài hai vector pháp tuyến. Viết điều kiện điểm M có tọa độ x, y, z cách đều hai mặt phẳng, rút gọn, rồi phá trị tuyệt đối với hai dấu. Mỗi dấu cho một phương trình mặt phẳng.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\|\vec n\|=\sqrt{7^2+(-4)^2+4^2}=\sqrt{49+16+16}=\sqrt{81}=9$</span></div><div class="step"><b class="n">2</b><span>$\|\vec n'\|=\sqrt{4^2+8^2+1^2}=\sqrt{16+64+1}=\sqrt{81}=9$</span></div>`,
            say: "Bước một: độ dài pháp tuyến của P. Bảy bình bằng bốn mươi chín, trừ bốn bình bằng mười sáu, bốn bình bằng mười sáu. Tổng bốn mươi chín cộng mười sáu cộng mười sáu bằng tám mươi mốt, căn bằng chín. Bước hai: độ dài pháp tuyến của P phẩy. Bốn bình bằng mười sáu, tám bình bằng sáu mươi bốn, một bình bằng một. Tổng tám mươi mốt, căn cũng bằng chín. Hai chuẩn bằng nhau, điều này rất thuận lợi." },
          { html: R`<div class="step"><b class="n">3</b><span>$M(x,y,z)$ cách đều $P$ và $P'$:</span></div>$$\frac{|7x-4y+4z-8|}{9}=\frac{|4x+8y+z-11|}{9}$$<div class="callout">Hai mẫu đều bằng $9$ nên nhân hai vế với $9$.</div>`,
            say: "Bước ba: điểm M cách đều P và P phẩy khi và chỉ khi hai khoảng cách bằng nhau. Khoảng cách tới P là trị tuyệt đối của bảy x trừ bốn y cộng bốn z trừ tám, chia chín. Khoảng cách tới P phẩy là trị tuyệt đối của bốn x cộng tám y cộng z trừ mười một, chia chín. Hai mẫu cùng bằng chín nên nhân hai vế với chín, bỏ được mẫu." },
          { html: R`$$|7x-4y+4z-8|=|4x+8y+z-11|\iff7x-4y+4z-8=\pm(4x+8y+z-11)$$<div class="callout">$|X|=|Y|\iff X=Y$ hoặc $X=-Y$ — hai trường hợp.</div>`,
            say: "Ta được trị tuyệt đối của bảy x trừ bốn y cộng bốn z trừ tám bằng trị tuyệt đối của bốn x cộng tám y cộng z trừ mười một. Hai trị tuyệt đối bằng nhau khi biểu thức thứ nhất bằng hoặc đối với biểu thức thứ hai. Vậy có hai trường hợp: dấu cộng và dấu trừ. Ta xét lần lượt." },
          { html: R`<div class="step"><b class="n">4</b><span>Dấu $+$: $\ 7x-4y+4z-8=4x+8y+z-11$</span></div>$$(7-4)x+(-4-8)y+(4-1)z+(-8+11)=0\iff3x-12y+3z+3=0$$`,
            say: "Trường hợp dấu cộng, chuyển hết sang vế trái. Hệ số x: bảy trừ bốn bằng ba. Hệ số y: trừ bốn trừ tám bằng trừ mười hai. Hệ số z: bốn trừ một bằng ba. Hằng số: trừ tám cộng mười một bằng ba. Vậy ba x trừ mười hai y cộng ba z cộng ba bằng không." },
          { html: R`<div class="step"><b class="n">5</b><span>Chia cho $3$:</span></div>$$x-4y+z+1=0$$`,
            say: "Chia cả hai vế cho ba, đây là phép chia cho một số khác không nên phương trình không đổi. Ta được x trừ bốn y cộng z cộng một bằng không. Đây là mặt phân giác thứ nhất." },
          { html: R`<div class="step"><b class="n">6</b><span>Dấu $-$: $\ 7x-4y+4z-8=-(4x+8y+z-11)$</span></div>$$(7+4)x+(-4+8)y+(4+1)z+(-8-11)=0\iff11x+4y+5z-19=0$$`,
            say: "Trường hợp dấu trừ: bảy x trừ bốn y cộng bốn z trừ tám bằng trừ bốn x trừ tám y trừ z cộng mười một. Chuyển hết sang vế trái. Hệ số x: bảy cộng bốn bằng mười một. Hệ số y: trừ bốn cộng tám bằng bốn. Hệ số z: bốn cộng một bằng năm. Hằng số: trừ tám trừ mười một bằng trừ mười chín. Vậy mười một x cộng bốn y cộng năm z trừ mười chín bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$x-4y+z+1=0\qquad\text{và}\qquad11x+4y+5z-19=0$$ Cách 1 ≈ 3 phút.</div>`,
            say: "Kết luận: hai mặt phân giác là x trừ bốn y cộng z cộng một bằng không, và mười một x cộng bốn y cộng năm z trừ mười chín bằng không. Cách một mất khoảng ba phút, dựa thẳng vào định nghĩa nên chắc chắn, và đây là cách em nên trình bày trong bài thi." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chuẩn hóa rồi cộng, trừ (chùm mặt phẳng, ngoài giáo trình)", title: "Viết ngay hai đáp số khi hai chuẩn bằng nhau (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Vì $\|\vec n\|=\|\vec n'\|$, viết thẳng hai phương trình $P-P'=0$ và $P+P'=0$, rút gọn. Có trùng Cách 1 không?</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Vì hai độ dài pháp tuyến đều bằng chín, hãy viết thẳng hai phương trình: P trừ P phẩy bằng không, và P cộng P phẩy bằng không, rồi rút gọn. Em xem có trùng với cách một không.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Chuẩn hóa: $\dfrac{P}{\|\vec n\|}\pm\dfrac{P'}{\|\vec n'\|}=0$, mà $\|\vec n\|=\|\vec n'\|=9$ nên $\dfrac19(P\pm P')=0$.</span></div>`,
            say: "Bước một. Mặt phân giác thuộc chùm với P chia chuẩn n, cộng hoặc trừ P phẩy chia chuẩn n phẩy, bằng không. Vì hai chuẩn cùng bằng chín, hệ số chung một phần chín đưa ra ngoài. Phương trình tương đương P cộng hoặc trừ P phẩy bằng không, không cần quan tâm số chín nữa." },
          { html: R`<div class="step"><b class="n">2</b><span>$P-P'=(7-4)x+(-4-8)y+(4-1)z+(-8+11)=3x-12y+3z+3$</span></div>$$\Rightarrow\ x-4y+z+1=0$$`,
            say: "Bước hai: P trừ P phẩy. Hệ số x: bảy trừ bốn bằng ba. Hệ số y: trừ bốn trừ tám bằng trừ mười hai. Hệ số z: bốn trừ một bằng ba. Hằng số: trừ tám cộng mười một bằng ba. Chia cho ba: x trừ bốn y cộng z cộng một bằng không. Đúng mặt phân giác thứ nhất của cách một." },
          { html: R`<div class="step"><b class="n">3</b><span>$P+P'=(7+4)x+(-4+8)y+(4+1)z+(-8-11)=11x+4y+5z-19$</span></div>$$\Rightarrow\ 11x+4y+5z-19=0$$<div class="callout">Trùng Cách 1 ✔. Cách 2 ≈ 1 phút.</div>`,
            say: "Bước ba: P cộng P phẩy. Hệ số x: bảy cộng bốn bằng mười một. Hệ số y: trừ bốn cộng tám bằng bốn. Hệ số z: bốn cộng một bằng năm. Hằng số: trừ tám trừ mười một bằng trừ mười chín. Ta được mười một x cộng bốn y cộng năm z trừ mười chín bằng không, đúng mặt thứ hai của cách một. Cách hai mất khoảng một phút." },
          { html: R`<div class="box warn"><span class="lbl">Khi nào cách này dùng được?</span>Hai chuẩn <b>bằng nhau</b> thì $P\pm P'$ đủ. Nếu $\|\vec n\|\neq\|\vec n'\|$ thì phải <b>chia cho từng chuẩn trước</b>: $\dfrac{P}{\|\vec n\|}\pm\dfrac{P'}{\|\vec n'\|}=0$.</div>`,
            say: "Điều kiện dùng cách hai. Chỉ khi hai chuẩn bằng nhau thì cộng trừ thẳng hai phương trình mới đúng. Nếu hai chuẩn khác nhau, em bắt buộc phải chia từng phương trình cho chuẩn của nó trước rồi mới cộng trừ. Sai lầm thường gặp là quên bước chia này và cộng thẳng hai phương trình khi chuẩn khác nhau. Trong bài này may mắn hai chuẩn cùng bằng chín." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 đẳng thức khoảng cách</td><td>Ch. I §4.3</td><td>≈ 3 phút</td><td>🏆 trình bày bài thi</td></tr><tr><td>2 chuẩn hóa, cộng trừ</td><td>ngoài giáo trình</td><td>≈ 1 phút</td><td>tính nhanh, thử lại</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng định nghĩa mặt phân giác, chương một, khoảng ba phút, dùng để trình bày trong bài thi. Cách hai là chuẩn hóa rồi cộng trừ, khoảng một phút, dựa trên kiến thức ngoài giáo trình, thích hợp để tính nhanh và thử lại. Chênh lệch chỉ hai phút, nên em không cần mạo hiểm." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> để trình bày (định nghĩa mặt phân giác = tập điểm cách đều), dùng <b>Cách 2</b> để tính nhanh và thử lại. Chuẩn khác nhau thì phải chia cho từng chuẩn trước.</div>`,
            say: "Cho bài này. Em nên trình bày bằng cách một, vì nó dựa trên định nghĩa và trong giáo trình. Dùng cách hai ở nháp để tính nhanh và đối chiếu: nếu hai cách cho cùng hai phương trình thì gần như chắc chắn đúng. Nhớ rằng nếu hai chuẩn khác nhau, phải chia cho từng chuẩn trước." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc khi gặp bài tương tự</span>Gặp “mặt phân giác” ⇒ <b>tính hai chuẩn trước</b>. Bằng nhau ⇒ $P\pm P'$. Khác nhau ⇒ $\dfrac P{\|\vec n\|}\pm\dfrac{P'}{\|\vec n'\|}$. Luôn trả lời bằng <b>hai</b> phương trình.</div>`,
            say: "Quy tắc khi gặp bài tương tự. Gặp mặt phân giác thì việc đầu tiên là tính hai chuẩn. Nếu bằng nhau thì dùng P cộng hoặc trừ P phẩy. Nếu khác nhau thì chia từng phương trình cho chuẩn của nó rồi cộng hoặc trừ. Và luôn trả lời bằng hai phương trình." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn ngay hình dạng bài</span>$\langle\vec n,\vec n'\rangle=28-32+4=0$ ⇒ $P\perp P'$: hai mặt phân giác chia đều góc vuông, mỗi mặt tạo góc $45^\circ$ với $P$ và $P'$. Thêm: $\|\vec n\|=\|\vec n'\|=9$ nên chỉ cần $P\pm P'$.</div>`,
            say: "Mẹo thứ nhất, nhìn hình dạng bài trước khi tính. Tích vô hướng của n và n phẩy bằng bảy nhân bốn bằng hai mươi tám, trừ bốn nhân tám bằng trừ ba mươi hai, cộng bốn nhân một bằng bốn. Tổng hai mươi tám trừ ba mươi hai cộng bốn bằng không. Vậy hai mặt phẳng vuông góc, và hai mặt phân giác chia đôi góc vuông, mỗi mặt tạo với P và P phẩy góc bốn mươi lăm độ. Cộng thêm hai chuẩn bằng nhau, chỉ cần P cộng hoặc trừ P phẩy." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại bằng điểm — 20 giây</span>$(0,0,-1)\in(x-4y+z+1=0)$: $d(P)=\dfrac{|-4-8|}9=\dfrac{12}9$, $d(P')=\dfrac{|-1-11|}9=\dfrac{12}9$ ✔.<br>$(1,2,0)\in(11x+4y+5z-19=0)$: $d(P)=\dfrac{|7-8-8|}9=1$, $d(P')=\dfrac{|4+16-11|}9=1$ ✔.</div>`,
            say: "Mẹo thứ hai, thử lại bằng điểm, hai mươi giây. Lấy điểm không, không, trừ một, nằm trên mặt thứ nhất vì không trừ không cộng trừ một cộng một bằng không. Khoảng cách tới P là trừ bốn trừ tám, trị tuyệt đối mười hai, chia chín. Khoảng cách tới P phẩy là trừ một trừ mười một, trị tuyệt đối mười hai, chia chín. Bằng nhau. Lấy điểm một, hai, không trên mặt thứ hai: mười một cộng tám trừ mười chín bằng không. Hai khoảng cách đều bằng một. Đúng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Hai mặt phân giác vuông góc nhau</span>$\langle(1,-4,1),(11,4,5)\rangle=11-16+5=0$ ✔ — luôn đúng với hai mặt phân giác của hai mặt phẳng. Nếu ra khác $0$ ⇒ sai dấu chỗ trừ/cộng vế.</div><div class="box warn"><span class="lbl">Bẫy</span>Chỉ lấy <b>một</b> dấu — thiếu một mặt phân giác. Cộng/trừ vế sai dấu hằng số.</div>`,
            say: "Mẹo thứ ba, hai mặt phân giác luôn vuông góc với nhau. Hai pháp tuyến là một, trừ bốn, một và mười một, bốn, năm. Tích vô hướng: mười một, trừ mười sáu, cộng năm, bằng không. Đúng. Nếu em ra khác không, thì sai dấu ở chỗ trừ hoặc cộng vế. Bẫy lớn nhất: chỉ lấy một dấu, thiếu một mặt phân giác, bị mất điểm. Em cũng chú ý dấu của hằng số khi chuyển vế." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 15", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\|\vec n\|=\|\vec n'\|=9$, $\ \langle\vec n,\vec n'\rangle=0$.<br>Hai mặt phân giác: $x-4y+z+1=0$ và $11x+4y+5z-19=0$.</div>`,
            say: "Tóm tắt bài mười lăm. Hai vector pháp tuyến có cùng độ dài chín, và tích vô hướng bằng không nên hai mặt phẳng vuông góc. Hai mặt phân giác là x trừ bốn y cộng z cộng một bằng không, và mười một x cộng bốn y cộng năm z trừ mười chín bằng không." },
          { html: R`<div class="callout">🎯 Đề thi: mặt phân giác = tập điểm <b>cách đều</b> ⇒ $d(M,P)=d(M,P')$ ⇒ phá $|\ |$ với <b>hai dấu</b> ⇒ <b>hai</b> mặt phẳng. Tính chuẩn trước (bằng nhau ⇒ $P\pm P'$). Thử bằng một điểm cụ thể và kiểm hai mặt phân giác vuông góc nhau.</div>`,
            say: "Chiến lược thi. Mặt phân giác là tập điểm cách đều, nên viết đẳng thức hai khoảng cách rồi phá trị tuyệt đối với hai dấu, ra hai mặt phẳng. Tính chuẩn trước, bằng nhau thì chỉ cần cộng hoặc trừ hai phương trình. Thử lại bằng một điểm cụ thể và kiểm tra hai mặt phân giác vuông góc nhau. Em hãy tự làm lại bài này không nhìn video, rồi đối chiếu hai đáp số vừa rồi." }
        ]}
      ]}
    ]
  };
})();
