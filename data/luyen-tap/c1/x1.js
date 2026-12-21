/* Video giải bài — Chương 1, x1: Bài bổ sung 1 — diện tích tam giác ABC và đường cao kẻ từ A */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/x1"] = {
    id: "g-x1", title: "Bài bổ sung 1 — Diện tích tam giác và đường cao trong không gian: ba cách, cách nào ít sai dấu nhất", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 1</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A(1,0,1)$, $B(2,1,3)$, $C(0,2,1)$. Tính diện tích tam giác $ABC$ và độ dài đường cao kẻ từ $A$.</div>`,
            say: "Chào em. Đây là video bài bổ sung một, chương một. Cho ba điểm: A bằng một, không, một; B bằng hai, một, ba; C bằng không, hai, một. Tính diện tích tam giác A B C và độ dài đường cao kẻ từ đỉnh A. Thầy sẽ giải bằng ba cách." },
          { html: R`<div class="chips"><span class="chip c1">Hỏi 1: $S_{ABC}$</span><span class="chip c2">Hỏi 2: $h_A$</span></div><div class="callout">Đường cao kẻ từ $A$ ⇒ đáy là <b>$BC$</b> (cạnh không chứa $A$).</div>`,
            say: "Thầy gạch chân. Đề hỏi hai số: diện tích và độ dài đường cao kẻ từ A. Đường cao kẻ từ A hạ xuống cạnh đối diện, nên đáy tương ứng là B C, cạnh không chứa A. Đây là điều phải xác định ngay, vì nếu lấy nhầm đáy A B hay A C thì ra đường cao khác hoàn toàn." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 4 — diện tích và đường cao", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 4: tích hữu hướng, diện tích</span></div>$$S=\frac12\cdot\text{đáy}\cdot\text{cao}\ \Rightarrow\ h_A=\frac{2S}{BC}$$`,
            say: "Nhận diện. Đây là dạng bốn: diện tích tam giác trong không gian. Phần đường cao không cần viết phương trình đường nào cả: từ công thức lớp mười, diện tích bằng một nửa đáy nhân cao, suy ra đường cao bằng hai lần diện tích chia cho đáy. Có diện tích thì đường cao chỉ còn một phép chia." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tích hữu hướng — Ch. I §3.4, §3.6</span><span class="chip c2">Cách 2: chỉ tích vô hướng — §3.5, §3.6</span><span class="chip c3">Cách 3: đường cao trước — §3.5, §4.3</span></div>`,
            say: "Ba cách. Cách một: tính diện tích bằng tích hữu hướng rồi chia cho đáy. Cách hai: tính diện tích chỉ bằng tích vô hướng, theo đẳng thức Lagrange. Cách ba: làm ngược lại, tính đường cao trước như khoảng cách từ A đến đường thẳng B C, rồi mới suy ra diện tích." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công cụ cho ba cách", scenes: [
        { title: "Diện tích, độ dài, hình chiếu", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — diện tích</span>$$S=\tfrac12\|\overrightarrow{AB}\times\overrightarrow{AC}\|$$</div><div class="box thm"><span class="lbl">Ch. I §3.4 — khoảng cách hai điểm</span>$BC=\|\overrightarrow{BC}\|$</div>`,
            say: "Công cụ cho cách một. Mục ba chấm sáu: độ dài tích hữu hướng của A B và A C là diện tích hình bình hành, tam giác bằng một nửa. Mục ba chấm bốn: khoảng cách giữa hai điểm B và C bằng độ dài vector B C, tức căn của tổng bình phương các hiệu tọa độ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — chỉ dùng tích vô hướng</span>$$S=\frac12\sqrt{\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2}$$</div>`,
            say: "Công cụ cho cách hai: vì bình phương độ dài tích hữu hướng bằng tích hai bình phương độ dài trừ bình phương tích vô hướng, nên diện tích tính được mà không cần vector tích hữu hướng. Biểu thức dưới căn là định thức Gram mà em sẽ gặp lại ở chương năm, mục bốn chấm năm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5 — hình chiếu và Pythagore</span>$H$ là chân đường cao trên $BC$:$$BH=\frac{|\langle\overrightarrow{BA},\overrightarrow{BC}\rangle|}{BC}$$$$h_A^2=AB^2-BH^2$$</div>`,
            say: "Công cụ cho cách ba. Gọi H là chân đường cao hạ từ A xuống B C. Độ dài B H là hình chiếu của B A lên B C, bằng trị tuyệt đối tích vô hướng chia cho B C. Tam giác A B H vuông tại H, nên bình phương đường cao bằng bình phương A B trừ bình phương B H. Đây chính là bài toán khoảng cách điểm đến đường thẳng." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tích hữu hướng", title: "Diện tích rồi chia cho đáy (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\overrightarrow{AB}$, $\overrightarrow{AC}$, tích hữu hướng, $S$; rồi $BC$ và $h_A$.</div>`,
            say: "Cách một, tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Tính vector A B, vector A C, tích hữu hướng của chúng, suy ra diện tích. Sau đó tính độ dài B C và lấy hai lần diện tích chia cho B C. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=B-A=(1,1,2)$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{AC}=C-A=(-1,2,0)$</span></div>`,
            say: "Bước một: vector A B bằng B trừ A. Hai trừ một bằng một, một trừ không bằng một, ba trừ một bằng hai. Bước hai: vector A C bằng C trừ A. Không trừ một bằng trừ một, hai trừ không bằng hai, một trừ một bằng không. Hai vector này cùng xuất phát từ A." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 1 (che cột 1)</span></div>$$1\cdot0-2\cdot2=-4$$`,
            say: "Bước ba: viết hàng trên một, một, hai và hàng dưới trừ một, hai, không. Che cột một, còn hàng trên một, hai và hàng dưới hai, không. Định thức bằng một nhân không trừ hai nhân hai, bằng trừ bốn. Đó là thành phần thứ nhất." },
          { html: R`<div class="step"><b class="n">4</b><span>Thành phần 2 (<b>đổi dấu</b>)</span></div>$$-\big(1\cdot0-2\cdot(-1)\big)=-2$$`,
            say: "Bước bốn: che cột hai, còn hàng trên một, hai và hàng dưới trừ một, không. Định thức bằng một nhân không trừ hai nhân trừ một, bằng hai. Thành phần giữa phải đổi dấu, nên được trừ hai. Đây là chỗ cần chậm lại." },
          { html: R`<div class="step"><b class="n">5</b><span>Thành phần 3</span></div>$$1\cdot2-1\cdot(-1)=3$$<div class="callout">$\overrightarrow{AB}\times\overrightarrow{AC}=(-4,-2,3)$</div>`,
            say: "Bước năm: che cột ba, còn hàng trên một, một và hàng dưới trừ một, hai. Định thức bằng một nhân hai trừ một nhân trừ một, tức hai cộng một, bằng ba. Vậy tích hữu hướng là trừ bốn, trừ hai, ba." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại 10 giây</span>$\langle(-4,-2,3),(1,1,2)\rangle$ $=-4-2+6=0$ ✔<br>$\langle(-4,-2,3),(-1,2,0)\rangle$ $=4-4=0$ ✔</div>`,
            say: "Kiểm tra trước khi đi tiếp. Với A B: trừ bốn cộng trừ hai cộng sáu bằng không. Với A C: bốn cộng trừ bốn cộng không bằng không. Vector tìm được vuông góc với cả hai cạnh, vậy phép tính tích hữu hướng đúng, mọi bước sau dùng được." },
          { html: R`<div class="step"><b class="n">6</b><span>Diện tích</span></div>$$\sqrt{16+4+9}=\sqrt{29}$$$$S=\frac{\sqrt{29}}2$$`,
            say: "Bước sáu: độ dài bằng căn của mười sáu cộng bốn cộng chín, bằng căn hai mươi chín. Số hai mươi chín là số nguyên tố nên không rút gọn được. Diện tích tam giác bằng một nửa: căn hai mươi chín chia hai, xấp xỉ hai phẩy sáu chín." },
          { html: R`<div class="step"><b class="n">7</b><span>Đáy $BC$</span></div>$$\overrightarrow{BC}=C-B=(-2,1,-2)$$$$BC=\sqrt{4+1+4}=3$$`,
            say: "Bước bảy: tính đáy. Vector B C bằng C trừ B: không trừ hai bằng trừ hai, hai trừ một bằng một, một trừ ba bằng trừ hai. Độ dài bằng căn của bốn cộng một cộng bốn, bằng căn chín, bằng ba. Đáy đẹp, bằng đúng ba." },
          { html: R`<div class="step"><b class="n">8</b><span>Đường cao</span></div>$$h_A=\frac{2S}{BC}=\frac{\sqrt{29}}{3}$$`,
            say: "Bước tám: đường cao kẻ từ A bằng hai lần diện tích chia cho B C. Hai lần diện tích chính là căn hai mươi chín, chia cho ba. Vậy đường cao bằng căn hai mươi chín chia ba, xấp xỉ một phẩy tám. Cách một mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chỉ dùng tích vô hướng", title: "Đẳng thức Lagrange (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\|\overrightarrow{AB}\|^2$, $\|\overrightarrow{AC}\|^2$, $\langle\overrightarrow{AB},\overrightarrow{AC}\rangle$, rồi $S$ và $h_A$.</div>`,
            say: "Cách hai, chỉ dùng tích vô hướng. Em hãy dừng video và thử làm theo cách này trước. Tính ba số: bình phương độ dài A B, bình phương độ dài A C, và tích vô hướng của chúng. Thay vào công thức căn để được diện tích, rồi chia cho đáy.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$\|\overrightarrow{AB}\|^2=1+1+4=6$</span></div><div class="step"><b class="n">2</b><span>$\|\overrightarrow{AC}\|^2=1+4+0=5$</span></div>`,
            say: "Bước một: bình phương độ dài A B bằng một bình cộng một bình cộng hai bình, tức một cộng một cộng bốn, bằng sáu. Bước hai: bình phương độ dài A C bằng trừ một bình cộng hai bình cộng không bình, bằng một cộng bốn, bằng năm. Không khai căn." },
          { html: R`<div class="step"><b class="n">3</b><span>Tích vô hướng</span></div>$$\langle\overrightarrow{AB},\overrightarrow{AC}\rangle=-1+2+0=1$$`,
            say: "Bước ba: tích vô hướng của A B và A C. Một nhân trừ một bằng trừ một, một nhân hai bằng hai, hai nhân không bằng không. Tổng bằng một. Ba con số sáu, năm, một là toàn bộ dữ liệu cần thiết, không còn đụng đến tọa độ nữa." },
          { html: R`<div class="step"><b class="n">4</b><span>Diện tích và đường cao</span></div>$$S=\frac12\sqrt{6\cdot5-1^2}=\frac{\sqrt{29}}2$$$$h_A=\frac{2S}{3}=\frac{\sqrt{29}}3$$`,
            say: "Bước bốn: diện tích bằng một phần hai căn của sáu nhân năm trừ một bình, tức căn hai mươi chín chia hai. Đáy B C bằng ba đã tính ở cách một, nên đường cao bằng căn hai mươi chín chia ba. Trùng hoàn toàn, mất khoảng hai phút và không có chỗ nào phải đổi dấu." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tính đường cao trước", title: "Khoảng cách từ A đến đường thẳng BC (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chiếu $\overrightarrow{BA}$ lên $\overrightarrow{BC}$, dùng Pythagore tìm $h_A$, rồi suy ra $S$.</div>`,
            say: "Cách ba, tính đường cao trước. Em hãy dừng video và thử làm theo cách này trước. Tính vector B A và B C, tính tích vô hướng, suy ra độ dài hình chiếu B H, dùng Pythagore để có đường cao, cuối cùng lấy một nửa đáy nhân cao.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{BA}=(-1,-1,-2)$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{BC}=(-2,1,-2)$</span></div>`,
            say: "Bước một: vector B A là vector đối của A B, bằng trừ một, trừ một, trừ hai. Bước hai: vector B C bằng trừ hai, một, trừ hai. Lần này hai vector chung gốc B, vì ta chiếu cạnh B A lên đường thẳng chứa đáy B C." },
          { html: R`<div class="step"><b class="n">3</b><span>Tích vô hướng</span></div>$$\langle\overrightarrow{BA},\overrightarrow{BC}\rangle=2-1+4=5$$$$BH=\frac{5}{3}$$`,
            say: "Bước ba: tích vô hướng. Trừ một nhân trừ hai bằng hai, trừ một nhân một bằng trừ một, trừ hai nhân trừ hai bằng bốn. Tổng bằng năm. Hình chiếu của B A lên B C có độ dài bằng năm chia cho B C, tức năm phần ba." },
          { html: R`<div class="step"><b class="n">4</b><span>Pythagore trong tam giác $ABH$</span></div>$$h_A^2=6-\frac{25}{9}=\frac{29}{9}$$$$h_A=\frac{\sqrt{29}}3$$`,
            say: "Bước bốn: tam giác A B H vuông tại H, nên bình phương đường cao bằng bình phương A B trừ bình phương B H. Sáu trừ hai mươi lăm phần chín, sáu bằng năm mươi tư phần chín, hiệu là hai mươi chín phần chín. Đường cao bằng căn hai mươi chín chia ba." },
          { html: R`<div class="step"><b class="n">5</b><span>Suy ra diện tích</span></div>$$S=\frac12\cdot3\cdot\frac{\sqrt{29}}3=\frac{\sqrt{29}}2$$`,
            say: "Bước năm: diện tích bằng một nửa đáy nhân cao, một phần hai nhân ba nhân căn hai mươi chín chia ba. Số ba rút gọn, còn căn hai mươi chín chia hai. Cả ba cách cho cùng một cặp đáp số." },
          { html: R`<div class="box ex"><span class="lbl">Được thêm: chân đường cao</span>$\overrightarrow{BH}=\dfrac59\overrightarrow{BC}$$$H\left(\frac89,\frac{14}9,\frac{17}9\right)$$</div>`,
            say: "Cách ba còn cho thêm chân đường cao. Tỉ số giữa B H và B C theo vector bằng tích vô hướng chia bình phương B C, tức năm phần chín. Cộng năm phần chín của vector B C vào B, được H có tọa độ tám phần chín, mười bốn phần chín, mười bảy phần chín. Đề không hỏi, nhưng đề khác có thể hỏi." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 hữu hướng</td><td>Ch. I §3.6</td><td>≈ 3 phút</td><td>cần mặt phẳng</td></tr><tr><td>2 vô hướng</td><td>Ch. I §3.5</td><td>≈ 2 phút</td><td>🏆 bài này</td></tr><tr><td>3 cao trước</td><td>Ch. I §4.3</td><td>≈ 3 phút</td><td>cần chân $H$</td></tr></table>`,
            say: "Bảng so sánh. Cách một, tích hữu hướng, khoảng ba phút, có lợi khi đề hỏi thêm mặt phẳng. Cách hai, chỉ tích vô hướng, khoảng hai phút, nhanh và ít sai dấu nhất cho bài này. Cách ba, tính đường cao trước, khoảng ba phút, dùng khi đề hỏi thêm chân đường cao." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b>: ba số $6,\,5,\,1$ rồi chia cho $BC=3$. Kiểm lại bằng Cách 1 nếu còn giờ.</div>`,
            say: "Cho bài này, cách nên chọn là cách hai: tính ba số sáu, năm, một, ra diện tích căn hai mươi chín chia hai, rồi chia hai lần diện tích cho đáy bằng ba. Nếu còn thời gian, làm thêm cách một để kiểm lại, vì hai cách tính theo hai đường hoàn toàn khác nhau." },
          { html: R`<div class="box ex"><span class="lbl">Nếu hỏi thêm mặt phẳng $(ABC)$</span>Pháp tuyến $(4,2,-3)$, qua $A(1,0,1)$:$$4x+2y-3z-1=0$$</div>`,
            say: "Ví dụ về lợi thế của cách một. Nếu đề hỏi thêm phương trình mặt phẳng A B C, đổi dấu tích hữu hướng được pháp vector bốn, hai, trừ ba, mặt phẳng đi qua A là bốn x cộng hai y trừ ba z trừ một bằng không. Thử B: tám cộng hai trừ chín trừ một bằng không. Thử C: bốn trừ ba trừ một bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Đường cao trong không gian: luôn là $\dfrac{2S}{\text{đáy}}$. <b>Đừng</b> viết phương trình đường cao.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự: muốn độ dài đường cao thì tính diện tích rồi lấy hai lần diện tích chia cho đáy. Đừng đi viết phương trình đường cao trong không gian, vừa dài vừa dễ sai. Chỉ khi đề hỏi chân đường cao mới dùng phép chiếu như cách ba." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Tích hữu hướng vuông góc $\overrightarrow{AB}$ và $\overrightarrow{AC}$.<br>$h_A\approx1{,}8$ phải không vượt $AB\approx2{,}45$ và $AC\approx2{,}24$.</div>`,
            say: "Hai phép thử nhanh. Một: tích hữu hướng phải vuông góc với A B và A C. Hai: đường cao là đoạn ngắn nhất từ A đến đường thẳng B C, nên không thể dài hơn cạnh A B hay A C. Ở đây đường cao khoảng một phẩy tám, A B khoảng hai phẩy bốn lăm, A C khoảng hai phẩy hai tư, hợp lý." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: chọn nhầm đáy</span>Đường cao từ $A$ ⇒ chia cho $BC$, <b>không</b> chia cho $AB$ hay $AC$.</div><div class="box warn"><span class="lbl">Bẫy: quên $\tfrac12$</span>$$h_A=\frac{\|\overrightarrow{AB}\times\overrightarrow{AC}\|}{BC}$$</div>`,
            say: "Hai bẫy hay gặp. Một: chọn nhầm đáy, đường cao từ A thì phải chia cho B C. Hai: nhầm hệ số một phần hai. Mẹo: hai lần diện tích đúng bằng độ dài tích hữu hướng, nên đường cao bằng độ dài tích hữu hướng chia cho B C, khỏi phải nhân rồi lại chia cho hai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: công thức Heron</span>Ba cạnh $\sqrt6$, $\sqrt5$, $3$: đúng nhưng <b>căn chồng căn</b>, rất lâu.</div>`,
            say: "Bẫy thứ ba là chọn công cụ sai. Có bạn tính ba cạnh căn sáu, căn năm, ba rồi dùng công thức Heron. Kết quả vẫn đúng, nhưng nửa chu vi chứa hai căn khác nhau, nhân bốn thừa số lên rất dễ sai và mất khoảng năm phút. Trong tọa độ, hãy dùng tích hữu hướng hoặc tích vô hướng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 1", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$S=\frac{\sqrt{29}}2$$$$h_A=\frac{\sqrt{29}}3$$</div><div class="chips"><span class="chip c1">$\overrightarrow{AB}\times\overrightarrow{AC}=(-4,-2,3)$</span><span class="chip c2">$BC=3$</span></div>`,
            say: "Tóm tắt. Diện tích tam giác A B C bằng căn hai mươi chín chia hai, đường cao kẻ từ A bằng căn hai mươi chín chia ba. Tích hữu hướng của A B và A C là trừ bốn, trừ hai, ba, đáy B C bằng ba. Cả ba cách đều cho cùng kết quả này." },
          { html: R`<div class="callout">🎯 Diện tích trước, đường cao sau: $h=\dfrac{2S}{\text{đáy}}$. Đáy là cạnh <b>đối diện</b> đỉnh kẻ đường cao.</div>`,
            say: "Điều cần mang vào phòng thi: tính diện tích trước, đường cao sau, đáy là cạnh đối diện với đỉnh kẻ đường cao. Em hãy tự luyện thêm bằng cách tính đường cao kẻ từ B của chính tam giác này: chỉ cần đổi đáy thành A C, bằng căn năm, diện tích giữ nguyên." }
        ]}
      ]}
    ]
  };
})();
