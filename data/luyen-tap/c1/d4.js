/* Video giải bài — Chương 1, d4: Dạng 4 — ví dụ mẫu (diện tích tam giác A(1,0,0), B(0,2,0), C(0,0,2)) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/d4"] = {
    id: "g-d4", title: "Dạng 4 — Tích hữu hướng, diện tích và vector vuông góc: bốn cách tính diện tích tam giác, cách nào nhanh nhất", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 4 — Ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tính diện tích tam giác $A(1,0,0)$, $B(0,2,0)$, $C(0,0,2)$.</div>`,
            say: "Chào em. Đây là video về dạng bốn của chương một: tích hữu hướng, diện tích và vector vuông góc. Ví dụ mẫu là tính diện tích tam giác có ba đỉnh: A bằng một, không, không; B bằng không, hai, không; C bằng không, không, hai. Thầy sẽ dạy cả dạng bài trước, rồi giải ví dụ này bằng bốn cách." },
          { html: R`<div class="chips"><span class="chip c1">$A$ trên trục $Ox$</span><span class="chip c2">$B$ trên trục $Oy$</span><span class="chip c3">$C$ trên trục $Oz$</span></div><div class="callout">Đề chỉ hỏi <b>một số</b>: diện tích $S$ của tam giác $ABC$ trong không gian.</div>`,
            say: "Thầy gạch chân dữ kiện. Cả ba đỉnh đều nằm trên ba trục tọa độ: A trên trục Ox, B trên trục Oy, C trên trục Oz. Đây là chi tiết đặc biệt, cuối video nó cho ta một cách giải rất nhanh. Đề chỉ hỏi một con số là diện tích, không hỏi phương trình mặt phẳng hay đường cao." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu và các bước chung của dạng 4", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Cần vector vuông góc với 2 vector</span></div><div class="chips"><span class="chip c2">Diện tích tam giác / hình bình hành</span></div><div class="chips"><span class="chip c3">Kiểm tra cùng phương</span></div>`,
            say: "Nhận diện dạng bốn. Em nghĩ đến tích hữu hướng khi đề cần một trong ba việc. Một: tìm một vector vuông góc với cả hai vector cho trước. Hai: tính diện tích tam giác hoặc hình bình hành trong không gian. Ba: kiểm tra hai vector có cùng phương hay không, ví dụ để biết ba điểm có thẳng hàng." },
          { html: R`<div class="step"><b class="n">1</b><span>Viết 2 hàng tọa độ, “che cột” lấy 3 định thức cấp 2, <b>đổi dấu thành phần giữa</b>.</span></div><div class="step"><b class="n">2</b><span>Kiểm tra: kết quả có tích vô hướng $0$ với cả hai vector.</span></div><div class="step"><b class="n">3</b><span>Lấy độ dài để ra diện tích.</span></div>`,
            say: "Các bước chung của dạng này. Bước một: viết hai hàng tọa độ, che từng cột để lấy ba định thức cấp hai, và nhớ đổi dấu thành phần giữa. Bước hai: kiểm tra kết quả, nó phải có tích vô hướng bằng không với cả hai vector ban đầu. Bước ba: nếu đề hỏi diện tích thì lấy độ dài của vector vừa tìm." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tích hữu hướng — Ch. I §3.6</span><span class="chip c2">Cách 2: chỉ tích vô hướng — §3.5, §3.6</span><span class="chip c3">Cách 3: tam giác cân — §3.4</span><span class="chip c4">Cách 4: ba hình chiếu (mở rộng)</span></div>`,
            say: "Riêng ví dụ này có bốn cách. Cách một: công thức tích hữu hướng, cách chuẩn của giáo trình. Cách hai: không cần tích hữu hướng, chỉ dùng tích vô hướng. Cách ba: nhận ra tam giác cân rồi lấy đáy nhân cao. Cách bốn: chiếu tam giác lên ba mặt tọa độ, đây là phần mở rộng ngoài giáo trình nhưng cực nhanh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại các công cụ cho cả bốn cách", scenes: [
        { title: "Tích hữu hướng — Ch. I §3.6", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. I §3.6 — tích hữu hướng</span>$\vec u\times\vec v$ là <b>vector</b> vuông góc với cả $\vec u,\vec v$, tạo tam diện thuận, và$$\|\vec u\times\vec v\|=\|\vec u\|\,\|\vec v\|\,|\sin\varphi|$$</div>`,
            say: "Công cụ thứ nhất, chương một, mục ba chấm sáu. Tích hữu hướng của u và v là một vector, không phải một số. Nó vuông góc với cả u và v, cùng với u, v tạo thành tam diện thuận, và độ dài của nó bằng độ dài u nhân độ dài v nhân giá trị tuyệt đối của sin góc giữa hai vector." },
          { html: R`<div class="box thm"><span class="lbl">Công thức tọa độ — “che cột”</span>$$\vec u\times\vec v=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$$</div>`,
            say: "Công thức tọa độ. Thành phần thứ nhất là u hai v ba trừ u ba v hai. Thành phần thứ hai là u ba v một trừ u một v ba. Thành phần thứ ba là u một v hai trừ u hai v một. Nếu che cột hai rồi tính định thức thì phải đổi dấu, công thức ở đây đã đổi sẵn." },
          { html: R`<div class="box thm"><span class="lbl">Ý nghĩa hình học</span>$\|\vec u\times\vec v\|$ = diện tích <b>hình bình hành</b> dựng trên $\vec u,\vec v$.<br>Tam giác $ABC$ bằng <b>nửa</b> hình bình hành:$$S=\tfrac12\|\overrightarrow{AB}\times\overrightarrow{AC}\|$$</div>`,
            say: "Ý nghĩa hình học: độ dài tích hữu hướng chính là diện tích hình bình hành dựng trên u và v, vì đáy là độ dài u, còn chiều cao là độ dài v nhân sin góc. Tam giác A B C bằng một nửa hình bình hành dựng trên hai cạnh A B và A C, nên diện tích tam giác bằng một phần hai độ dài tích hữu hướng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.5, §3.6 — bản chỉ có tích vô hướng</span>$$\|\vec u\times\vec v\|^2=\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2$$</div>`,
            say: "Công cụ cho cách hai. Bình phương độ dài tích hữu hướng bằng bình phương độ dài u nhân bình phương độ dài v, trừ bình phương của tích vô hướng. Lý do: một trừ cos bình bằng sin bình. Vế phải chỉ gồm độ dài và tích vô hướng, nên ta tính được diện tích mà không cần viết vector tích hữu hướng." }
        ]},
        { title: "Ba việc của cả dạng", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Việc 1: vector vuông góc</span>$\vec u=(1,0,1)$, $\vec v=(0,1,1)$.$$\vec u\times\vec v=(-1,-1,1)$$Thử: $-1+0+1=0$, $0-1+1=0$ ✔.</div>`,
            say: "Trước khi giải ví dụ, thầy minh họa cả ba việc của dạng. Việc một: tìm vector vuông góc với u bằng một, không, một và v bằng không, một, một. Che cột ta được trừ một, trừ một, một. Thử lại: tích vô hướng với u bằng trừ một cộng một, bằng không; với v bằng trừ một cộng một, cũng bằng không." },
          { html: R`<div class="box ex"><span class="lbl">Việc 2: diện tích hình bình hành</span>Cùng $\vec u,\vec v$: $S=\|(-1,-1,1)\|=\sqrt3$.<br>Tam giác dựng trên hai vector đó: $\dfrac{\sqrt3}2$.</div>`,
            say: "Việc hai: diện tích. Với chính hai vector vừa rồi, diện tích hình bình hành bằng độ dài của vector trừ một, trừ một, một, tức là căn ba. Còn tam giác dựng trên hai vector đó thì lấy một nửa, được căn ba chia hai. Em nhớ phân biệt hai trường hợp này, rất nhiều bạn quên số một phần hai." },
          { html: R`<div class="box ex"><span class="lbl">Việc 3: cùng phương</span>$\vec u=(1,2,3)$, $\vec v=(2,4,6)$:$$\vec u\times\vec v=(12-12,\ 6-6,\ 4-4)=\vec O$$⇒ $\vec u\parallel\vec v$.</div>`,
            say: "Việc ba: kiểm tra cùng phương. Với u bằng một, hai, ba và v bằng hai, bốn, sáu: thành phần một là mười hai trừ mười hai, thành phần hai là sáu trừ sáu, thành phần ba là bốn trừ bốn. Cả ba bằng không, nên tích hữu hướng là vector không, hai vector cùng phương. Thật vậy, v bằng hai lần u." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tích hữu hướng", title: "Lời giải chuẩn để trình bày (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\overrightarrow{AB}$, $\overrightarrow{AC}$; tính $\overrightarrow{AB}\times\overrightarrow{AC}$; lấy độ dài rồi nhân $\tfrac12$.</div>`,
            say: "Cách một, tích hữu hướng. Em hãy dừng video và thử làm theo cách này trước. Tính vector A B và vector A C, tính tích hữu hướng của hai vector đó từng thành phần, lấy độ dài rồi nhân với một phần hai. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 100 },
          { html: R`<div class="step"><b class="n">1</b><span>$\overrightarrow{AB}=B-A=(-1,2,0)$</span></div><div class="step"><b class="n">2</b><span>$\overrightarrow{AC}=C-A=(-1,0,2)$</span></div>`,
            say: "Bước một và hai: hai vector chung đỉnh A. Vector A B bằng tọa độ B trừ tọa độ A: không trừ một bằng trừ một, hai trừ không bằng hai, không trừ không bằng không. Vector A C bằng C trừ A: không trừ một bằng trừ một, không trừ không bằng không, hai trừ không bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 1 (che cột 1)</span></div>$$2\cdot2-0\cdot0=4$$`,
            say: "Bước ba: viết hàng trên là trừ một, hai, không; hàng dưới là trừ một, không, hai. Che cột một, còn lại hàng trên hai, không và hàng dưới không, hai. Định thức cấp hai bằng hai nhân hai trừ không nhân không, bằng bốn. Đó là thành phần thứ nhất." },
          { html: R`<div class="step"><b class="n">4</b><span>Thành phần 2 (che cột 2, <b>đổi dấu</b>)</span></div>$$-\big((-1)\cdot2-0\cdot(-1)\big)=2$$`,
            say: "Bước bốn: che cột hai, còn lại hàng trên trừ một, không và hàng dưới trừ một, hai. Định thức bằng trừ một nhân hai trừ không nhân trừ một, bằng trừ hai. Thành phần giữa phải đổi dấu, nên được cộng hai. Đây là chỗ hay sai nhất của cả dạng." },
          { html: R`<div class="step"><b class="n">5</b><span>Thành phần 3 (che cột 3)</span></div>$$(-1)\cdot0-2\cdot(-1)=2$$<div class="callout">$\overrightarrow{AB}\times\overrightarrow{AC}=(4,2,2)$</div>`,
            say: "Bước năm: che cột ba, còn lại hàng trên trừ một, hai và hàng dưới trừ một, không. Định thức bằng trừ một nhân không trừ hai nhân trừ một, tức không cộng hai, bằng hai. Vậy tích hữu hướng của A B và A C là vector bốn, hai, hai." },
          { html: R`<div class="box sum"><span class="lbl">Thử lại 10 giây</span>$\langle(4,2,2),(-1,2,0)\rangle=-4+4=0$ ✔<br>$\langle(4,2,2),(-1,0,2)\rangle=-4+4=0$ ✔</div>`,
            say: "Kiểm tra ngay trước khi đi tiếp. Nhân vô hướng với A B: bốn nhân trừ một bằng trừ bốn, hai nhân hai bằng bốn, hai nhân không bằng không, tổng bằng không. Nhân vô hướng với A C: trừ bốn cộng không cộng bốn, cũng bằng không. Vậy vector bốn, hai, hai đúng là vuông góc với cả hai cạnh." },
          { html: R`<div class="step"><b class="n">6</b><span>Độ dài</span></div>$$\sqrt{16+4+4}=\sqrt{24}=2\sqrt6$$`,
            say: "Bước sáu: độ dài bằng căn của tổng bình phương. Bốn bình bằng mười sáu, hai bình bằng bốn, hai bình bằng bốn. Tổng là hai mươi bốn. Căn hai mươi bốn bằng căn bốn nhân sáu, bằng hai căn sáu. Đây mới là diện tích hình bình hành." },
          { html: R`<div class="step"><b class="n">7</b><span>Nhân $\tfrac12$</span></div>$$S=\tfrac12\cdot2\sqrt6=\sqrt6$$`,
            say: "Bước bảy: tam giác là một nửa hình bình hành, nên diện tích bằng một phần hai nhân hai căn sáu, bằng căn sáu. Đáp số của ví dụ: diện tích tam giác A B C bằng căn sáu, xấp xỉ hai phẩy bốn lăm. Cách một mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chỉ dùng tích vô hướng", title: "Không cần tích hữu hướng (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\|\overrightarrow{AB}\|^2$, $\|\overrightarrow{AC}\|^2$, $\langle\overrightarrow{AB},\overrightarrow{AC}\rangle$ rồi thay vào công thức căn.</div>`,
            say: "Cách hai, chỉ dùng tích vô hướng. Em hãy dừng video và thử làm theo cách này trước. Tính bình phương độ dài của A B, bình phương độ dài của A C, và tích vô hướng của hai vector đó, rồi thay vào công thức một phần hai căn của tích trừ bình phương.", wait: 60 },
          { html: R`$$S=\frac12\sqrt{\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2}$$<div class="callout">$\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AC}$. Ch. I §3.6; chính là định thức Gram (Ch. V §4.5).</div>`,
            say: "Công thức này lấy từ mục ba chấm sáu: thay độ dài tích hữu hướng bằng căn của biểu thức chỉ gồm độ dài và tích vô hướng. Nếu em đã học chương năm, mục bốn chấm năm, thì biểu thức dưới căn chính là định thức của ma trận Gram cấp hai. Ta đặt u là A B, v là A C." },
          { html: R`<div class="step"><b class="n">1</b><span>$\|\vec u\|^2=(-1)^2+2^2+0^2=5$</span></div><div class="step"><b class="n">2</b><span>$\|\vec v\|^2=(-1)^2+0^2+2^2=5$</span></div>`,
            say: "Bước một: bình phương độ dài u bằng trừ một bình cộng hai bình cộng không bình, tức một cộng bốn, bằng năm. Bước hai: bình phương độ dài v bằng trừ một bình cộng không bình cộng hai bình, cũng bằng năm. Chú ý ta giữ nguyên bình phương, không khai căn, vì công thức cần đúng bình phương." },
          { html: R`<div class="step"><b class="n">3</b><span>$\langle\vec u,\vec v\rangle=1+0+0=1$</span></div>$$S=\frac12\sqrt{5\cdot5-1^2}=\frac12\sqrt{24}=\sqrt6$$`,
            say: "Bước ba: tích vô hướng bằng trừ một nhân trừ một, cộng hai nhân không, cộng không nhân hai, bằng một. Thay vào: một phần hai căn của năm nhân năm trừ một bình, bằng một phần hai căn hai mươi bốn, bằng căn sáu. Trùng với cách một, mà chỉ mất khoảng một phút, không có chỗ nào phải đổi dấu." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tam giác cân: đáy nhân cao", title: "Dùng độ dài cạnh và trung điểm (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>So sánh $AB$ và $AC$. Tìm trung điểm $I$ của $BC$, tính $AI$, $BC$.</div>`,
            say: "Cách ba, tam giác cân. Em hãy dừng video và thử làm theo cách này trước. So sánh độ dài hai cạnh A B và A C. Nếu bằng nhau thì tìm trung điểm I của B C, tính độ dài A I làm đường cao, tính B C làm đáy, rồi lấy một phần hai đáy nhân cao.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$AB=AC=\sqrt5$ ⇒ cân tại $A$.</span></div><div class="step"><b class="n">2</b><span>Trung điểm $BC$: $I(0,1,1)$; $AI\perp BC$.</span></div>`,
            say: "Bước một: A B và A C đều bằng căn năm, ta đã tính bình phương ở cách hai. Vậy tam giác cân tại A. Bước hai: trung điểm I của B C có tọa độ bằng trung bình cộng tọa độ B và C, tức không, một, một. Trong tam giác cân, trung tuyến từ đỉnh cân cũng là đường cao, nên A I vuông góc với B C." },
          { html: R`<div class="step"><b class="n">3</b><span>$\overrightarrow{AI}=(-1,1,1)$, $AI=\sqrt3$</span></div><div class="step"><b class="n">4</b><span>$\overrightarrow{BC}=(0,-2,2)$, $BC=2\sqrt2$</span></div>`,
            say: "Bước ba: vector A I bằng I trừ A, là trừ một, một, một, độ dài căn ba. Bước bốn: vector B C bằng C trừ B, là không, trừ hai, hai, độ dài căn tám, tức hai căn hai. Công thức độ dài là của mục ba chấm ba và ba chấm bốn trong chương một." },
          { html: R`$$S=\frac12\cdot2\sqrt2\cdot\sqrt3=\sqrt6$$<div class="box warn"><span class="lbl">Giới hạn</span>Chỉ gọn vì tam giác <b>cân</b>. Tam giác thường phải đi tìm chân đường cao.</div>`,
            say: "Diện tích bằng một phần hai nhân hai căn hai nhân căn ba, bằng căn sáu, lại đúng đáp số. Nhưng em nhớ giới hạn: cách này gọn chỉ vì tam giác cân. Với tam giác bất kỳ, muốn có đường cao em phải tìm chân đường cao, lâu hơn hẳn hai cách đầu." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Ba hình chiếu (mở rộng)", title: "Mở rộng ngoài giáo trình (≈ 30 giây)", scenes: [
        { title: "Chiếu lên ba mặt tọa độ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chiếu $A,B,C$ lên ba mặt $xOy$, $yOz$, $zOx$. Tính diện tích ba tam giác hình chiếu.</div>`,
            say: "Cách bốn, ba hình chiếu. Đây là phần mở rộng ngoài giáo trình. Em hãy dừng video và thử làm theo cách này trước. Chiếu ba đỉnh lên từng mặt tọa độ xOy, yOz và zOx, tính diện tích ba tam giác hình chiếu. Sau đó thử đoán xem ba số đó liên hệ với diện tích tam giác A B C thế nào.", wait: 60 },
          { html: R`<div class="box thm"><span class="lbl">Mở rộng ngoài giáo trình</span>$$S^2=S_{xy}^2+S_{yz}^2+S_{zx}^2$$trong đó $S_{xy},S_{yz},S_{zx}$ là diện tích ba hình chiếu.</div>`,
            say: "Kết quả cần biết, ngoài giáo trình: bình phương diện tích tam giác trong không gian bằng tổng bình phương diện tích ba hình chiếu của nó lên ba mặt tọa độ. Nó giống định lý Pythagore, nhưng cho diện tích. Lý do thầy sẽ chỉ ra ngay sau khi tính, và nó đến thẳng từ tích hữu hướng." },
          { html: R`<div class="step"><b class="n">1</b><span>Mặt $xOy$: $C\to O$, tam giác $OAB$: $\frac12\cdot1\cdot2=1$.</span></div><div class="step"><b class="n">2</b><span>Mặt $yOz$: $A\to O$, tam giác $OBC$: $\frac12\cdot2\cdot2=2$.</span></div><div class="step"><b class="n">3</b><span>Mặt $zOx$: $B\to O$, tam giác $OCA$: $\frac12\cdot2\cdot1=1$.</span></div>`,
            say: "Chiếu lên mặt xOy, điểm C rơi về gốc O, được tam giác vuông O A B, diện tích một nửa của một nhân hai, bằng một. Chiếu lên mặt yOz, điểm A rơi về O, được tam giác O B C, diện tích bằng hai. Chiếu lên mặt zOx, điểm B rơi về O, được tam giác O C A, diện tích bằng một." },
          { html: R`$$S=\sqrt{1^2+2^2+1^2}=\sqrt6$$<div class="callout">Ba đỉnh nằm trên ba trục ⇒ ba hình chiếu là ba tam giác vuông, nhẩm được.</div>`,
            say: "Cộng bình phương: một cộng bốn cộng một bằng sáu, vậy diện tích bằng căn sáu. Làm hoàn toàn bằng nhẩm, khoảng ba mươi giây. Bí quyết là ba đỉnh nằm trên ba trục, nên mỗi hình chiếu là một tam giác vuông tại gốc, chỉ cần nhân hai cạnh góc vuông rồi chia đôi." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao đúng?</span>$\tfrac12\overrightarrow{AB}\times\overrightarrow{AC}=(2,1,1)$. Trị tuyệt đối từng thành phần chính là diện tích hình chiếu lên $yOz$, $zOx$, $xOy$.</div>`,
            say: "Vì sao đúng? Một nửa tích hữu hướng ở cách một là vector hai, một, một. Thành phần thứ nhất chỉ dùng tọa độ y và z, nên bằng diện tích hình chiếu lên mặt yOz, là hai. Thành phần thứ hai ứng với mặt zOx, thành phần thứ ba ứng với mặt xOy. Lấy độ dài vector này chính là công thức tổng bình phương." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 hữu hướng</td><td>Ch. I §3.6</td><td>≈ 2 phút</td><td>trình bày</td></tr><tr><td>2 vô hướng</td><td>Ch. I §3.5</td><td>≈ 1 phút</td><td>chỉ hỏi $S$</td></tr><tr><td>3 tam giác cân</td><td>Ch. I §3.4</td><td>≈ 2 phút</td><td>tam giác cân</td></tr><tr><td>4 hình chiếu</td><td>mở rộng</td><td>≈ 30 giây</td><td>🏆 nhẩm, thử lại</td></tr></table>`,
            say: "Bảng so sánh. Cách một, tích hữu hướng, khoảng hai phút, là lời giải chuẩn. Cách hai, chỉ tích vô hướng, khoảng một phút, dùng khi đề chỉ hỏi diện tích. Cách ba, tam giác cân, khoảng hai phút, chỉ gọn khi tam giác cân. Cách bốn, ba hình chiếu, khoảng ba mươi giây, rất mạnh khi các đỉnh nằm trên trục." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span><b>Cách 4</b> để ra đáp số ngay, <b>Cách 1</b> để trình bày. Hai cách kiểm chứng lẫn nhau.</div>`,
            say: "Cho ví dụ này, cách nên chọn là: dùng cách bốn để biết ngay đáp số căn sáu, rồi viết cách một làm lời giải trong bài thi. Cách bốn là mở rộng ngoài giáo trình, nên em đừng chỉ ghi nó làm lời giải. Hai cách ra cùng một số thì em hoàn toàn yên tâm." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung của dạng 4</span>• Chỉ hỏi <b>diện tích</b> ⇒ Cách 2.<br>• Hỏi thêm <b>mặt phẳng</b> hay <b>vector vuông góc</b> ⇒ Cách 1 (dùng lại tích).<br>• Hỏi <b>cùng phương</b> ⇒ xét $\vec u\times\vec v=\vec O$.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự. Nếu đề chỉ hỏi diện tích thì dùng cách hai, chỉ ba phép tích vô hướng, khó sai dấu. Nếu đề hỏi thêm phương trình mặt phẳng hoặc một vector vuông góc thì dùng cách một, vì tích hữu hướng vừa tính được dùng lại ngay. Còn hỏi cùng phương thì xét tích hữu hướng có bằng vector không." },
          { html: R`<div class="box ex"><span class="lbl">Dùng lại tích ở Cách 1</span>Pháp tuyến $\vec n=(2,1,1)$, qua $A(1,0,0)$:$$(ABC):\ 2x+y+z-2=0$$</div>`,
            say: "Ví dụ về việc dùng lại. Giả sử đề hỏi thêm phương trình mặt phẳng A B C. Rút bốn, hai, hai về hai, một, một làm pháp vector, mặt phẳng đi qua A: hai nhân x trừ một, cộng y, cộng z bằng không, tức hai x cộng y cộng z trừ hai bằng không. Thử B và C đều thỏa. Chỉ tốn thêm nửa phút." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Che cột, đổi dấu giữa</span>Thành phần 2: $-\big((-1)\cdot2-0\cdot(-1)\big)=2$. Dấu ba thành phần là $+,\,-,\,+$.</div>`,
            say: "Mẹo thứ nhất: che cột và đổi dấu thành phần giữa. Dấu của ba thành phần theo thứ tự là cộng, trừ, cộng. Trong ví dụ này, định thức giữa ra trừ hai, phải đổi thành cộng hai. Nếu quên, em được bốn, trừ hai, hai, và phép thử tích vô hướng sẽ phát hiện ngay vì nó không còn bằng không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Rút thừa số chung</span>$(4,2,2)=2\,(2,1,1)$ ⇒ độ dài $2\sqrt6$.<br><b>Không</b> được bỏ hẳn số $2$ khi tính diện tích.</div>`,
            say: "Mẹo thứ hai: rút thừa số chung trước khi lấy độ dài. Bốn, hai, hai bằng hai lần hai, một, một, nên độ dài bằng hai căn sáu. Nhưng cẩn thận: khi chỉ cần phương của vector, ví dụ làm pháp vector, em được bỏ số hai; còn khi tính diện tích thì phải giữ lại, bỏ đi là sai đáp số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên hệ số $\frac12$: ra diện tích hình bình hành.<br>• Hai vector <b>không chung đỉnh</b> hoặc tính nhầm $A-B$.<br>• Viết tích hữu hướng thành một số.</div>`,
            say: "Các bẫy hay gặp. Một: quên một phần hai, khi đó em ra diện tích hình bình hành chứ không phải tam giác. Hai: lấy hai vector không chung đỉnh hoặc trừ ngược thứ tự ở một vector; nên quen lấy điểm cuối trừ A. Ba: viết kết quả tích hữu hướng thành một số; nó là vector, phải lấy độ dài mới ra diện tích." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 4", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$\overrightarrow{AB}\times\overrightarrow{AC}=(4,2,2)$,$$S_{ABC}=\sqrt6$$</div><div class="chips"><span class="chip c1">Hình bình hành: $\|\vec u\times\vec v\|$</span><span class="chip c2">Tam giác: một nửa</span><span class="chip c3">Cùng phương: tích $=\vec O$</span></div>`,
            say: "Tóm tắt dạng bốn. Đáp số của ví dụ: tích hữu hướng của A B và A C là bốn, hai, hai, diện tích tam giác bằng căn sáu. Ba điều cần nhớ: độ dài tích hữu hướng là diện tích hình bình hành; diện tích tam giác bằng một nửa; hai vector cùng phương khi và chỉ khi tích hữu hướng bằng vector không." },
          { html: R`<div class="callout">🎯 Chỉ hỏi $S$ ⇒ tích vô hướng · cần mặt phẳng ⇒ tích hữu hướng · đỉnh trên trục ⇒ ba hình chiếu để thử lại. Làm tiếp: <b>Bài bổ sung 1</b>.</div>`,
            say: "Chiến lược thi. Chỉ hỏi diện tích thì dùng tích vô hướng. Cần mặt phẳng hoặc vector vuông góc thì dùng tích hữu hướng. Đỉnh nằm trên các trục thì dùng ba hình chiếu để thử lại. Em hãy tự làm lại ví dụ này không nhìn video, rồi xem tiếp video bài bổ sung một để luyện tính đường cao của tam giác." }
        ]}
      ]}
    ]
  };
})();
