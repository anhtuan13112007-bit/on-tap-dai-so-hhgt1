/* Video giải bài — Chương 0, lt5: Bài tập trong lý thuyết (tr. 1) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/lt5"] = {
    id: "g-lt5", title: "Bài tập lý thuyết trang 1 — Phép cộng và phép nhân trên N, Z, Q, R có những tính chất gì", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập trong lý thuyết (tr. 1)</h3><div class="box q"><span class="lbl">Đề bài</span>Xét các phép cộng và nhân trên $A=\mathbb N$, $\mathbb Z$, $\mathbb Q$, $\mathbb R$: có tính chất gì? Có phần tử đơn vị? Có phần tử nghịch đảo?</div>`,
            say: "Chào em. Đây là bài tập nằm ngay trong phần lý thuyết, trang một của chương không. Đề bảo: xét phép cộng và phép nhân trên bốn tập số tự nhiên, số nguyên, số hữu tỉ và số thực. Mỗi phép toán có tính chất gì, có phần tử đơn vị không, và phần tử nào có nghịch đảo." },
          { html: R`<div class="chips"><span class="chip c1">2 phép toán</span><span class="chip c2">4 tập số</span><span class="chip c3">kết hợp · giao hoán · đơn vị · nghịch đảo</span></div>`,
            say: "Thầy gạch chân. Có hai phép toán và bốn tập, tức tám trường hợp. Mỗi trường hợp ta soi bốn tính chất: kết hợp, giao hoán, phần tử đơn vị, và phần tử khả nghịch. Nghe thì nhiều, nhưng em sẽ thấy phần lớn giống nhau, chỉ một chỗ khác biệt thật sự." },
          { html: R`<div class="box def"><span class="lbl">Quy ước trong video</span>$0\in\mathbb N$, tức là $\mathbb N=\{0,1,2,3,\dots\}$.</div>`,
            say: "Trước khi làm, phải nói rõ một quy ước: trong video này số không thuộc tập số tự nhiên. Ở một số sách, người ta không tính số không là số tự nhiên, khi đó đáp án cho phần tử đơn vị của phép cộng sẽ khác. Em cứ ghi quy ước ở đầu bài để người chấm không hiểu lầm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Kiểm tra định nghĩa", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Nhận diện</span>Cho phép toán, hỏi tính chất ⇒ <b>kiểm tra trực tiếp định nghĩa</b> mục 1.1.</div>`,
            say: "Nhận diện bài. Đề cho phép toán và hỏi nó có tính chất gì, vậy việc duy nhất phải làm là kiểm tra từng định nghĩa ở mục một chấm một. Không có công thức tính nào, chỉ có lý lẽ. Với sinh viên năm nhất, điều khó nhất là biết viết thế nào cho đủ, mà không viết thừa." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: kiểm từng tính chất cho từng tập</span><span class="chip c2">Cách 2: đi theo bậc thang $\mathbb N\subset\cdots\subset\mathbb R$</span></div>`,
            say: "Thầy nói thẳng: bài này chỉ có một hướng giải, đó là kiểm tra định nghĩa. Cách một và cách hai chỉ là hai cách trình bày cùng một nội dung. Cách một làm lần lượt từng tính chất. Cách hai lợi dụng việc tập sau chứa tập trước để khỏi lặp lại." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Bốn tính chất của một phép toán (mục 1.1)", scenes: [
        { title: "Định nghĩa", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §1.1</span>$(x\star y)\star z=x\star(y\star z)$ — kết hợp.<br>$x\star y=y\star x$ — giao hoán.</div>`,
            say: "Mục một chấm một. Tính kết hợp: x sao y rồi sao z, bằng x sao, y sao z, với mọi x, y, z trong tập. Tính giao hoán: x sao y bằng y sao x. Ở đây ngôi sao sẽ là dấu cộng hoặc dấu nhân quen thuộc." },
          { html: R`<div class="box def"><span class="lbl">Đơn vị $e$</span>$x\star e=e\star x=x$, với mọi $x$.</div><div class="box def"><span class="lbl">Khả nghịch</span>$x\star x'=x'\star x=e$. Lối cộng: $x'=-x$; lối nhân: $x'=x^{-1}$.</div>`,
            say: "Phần tử đơn vị e là phần tử mà x sao e bằng e sao x bằng x với mọi x. Một phần tử x gọi là khả nghịch nếu tìm được x phẩy trong tập, sao cho x sao x phẩy bằng e. Với phép cộng, x phẩy gọi là phần tử đối. Với phép nhân, gọi là nghịch đảo. Chữ trong tập rất quan trọng." },
          { html: R`<div class="box warn"><span class="lbl">Điểm mấu chốt</span>Nghịch đảo phải <b>nằm trong $A$</b>. Ví dụ $\tfrac12$ không thuộc $\mathbb Z$.</div>`,
            say: "Điểm mấu chốt của cả bài: phần tử nghịch đảo phải nằm trong chính tập đang xét. Ví dụ một phần hai là số rất tốt, nhưng nó không thuộc tập số nguyên. Cho nên trong tập số nguyên, số hai không có nghịch đảo, dù trong tập số hữu tỉ thì có." },
          { html: R`<div class="box thm"><span class="lbl">Tính đóng</span>Tổng và tích hai phần tử của $\mathbb N$, $\mathbb Z$, $\mathbb Q$, $\mathbb R$ vẫn ở trong tập đó.</div>`,
            say: "Một điều kiện ngầm trước hết: cộng và nhân phải là phép toán trên từng tập, nghĩa là đóng. Tổng và tích hai số tự nhiên là số tự nhiên, hai số nguyên là số nguyên, hai phân số là phân số, hai số thực là số thực. Đúng cả bốn tập. Chú ý phép trừ thì không đóng trên số tự nhiên, nhưng đề không hỏi phép trừ." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Kiểm từng tính chất", title: "Lần lượt cho phép cộng và phép nhân (≈ 4 phút)", scenes: [
        { title: "Kết hợp, giao hoán, đơn vị", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Kẻ bảng 4 dòng (kết hợp, giao hoán, đơn vị, nghịch đảo), 2 cột (cộng, nhân). Điền cho từng tập.</div>`,
            say: "Cách một, kiểm từng tính chất. Em hãy dừng video và thử làm theo cách này trước. Kẻ một bảng, dòng là bốn tính chất, cột là phép cộng và phép nhân, rồi điền cho từng tập số. Đặc biệt chú ý dòng nghịch đảo, vì đó là chỗ bốn tập khác nhau.", wait: 180 },
          { html: R`<div class="step"><b class="n">1</b><span><b>Kết hợp</b>: $(x+y)+z=x+(y+z)$, $(xy)z=x(yz)$. Đúng trên $\mathbb R$, nên đúng trên $\mathbb N,\mathbb Z,\mathbb Q$.</span></div>`,
            say: "Bước một, kết hợp. Với số thực, cộng kết hợp và nhân kết hợp là các tính chất em đã dùng từ tiểu học. Ba tập số tự nhiên, số nguyên, số hữu tỉ đều nằm trong số thực, nên mọi bộ ba x, y, z lấy trong đó vẫn thỏa đẳng thức. Vậy cả bốn tập đều có tính kết hợp, cho cả hai phép toán." },
          { html: R`<div class="step"><b class="n">2</b><span><b>Giao hoán</b>: $x+y=y+x$, $xy=yx$. Đúng trên cả 4 tập (cùng lý do).</span></div>`,
            say: "Bước hai, giao hoán. Đổi chỗ hai số hạng thì tổng không đổi, đổi chỗ hai thừa số thì tích không đổi. Điều này đúng với số thực, do đó đúng cho cả bốn tập. Đến đây hai dòng đầu của bảng đã điền xong, cả tám ô đều là có." },
          { html: R`<div class="step"><b class="n">3</b><span><b>Đơn vị của phép cộng</b>: $x+0=0+x=x$, và $0\in\mathbb N$ ⇒ $e=0$ ở cả 4 tập.</span></div>`,
            say: "Bước ba, phần tử đơn vị của phép cộng. Số không thỏa x cộng không bằng không cộng x bằng x. Quan trọng là số không phải thuộc tập: theo quy ước, số không thuộc tập số tự nhiên, và đương nhiên thuộc ba tập còn lại. Vậy cả bốn tập đều có phần tử đơn vị cộng là số không." },
          { html: R`<div class="step"><b class="n">4</b><span><b>Đơn vị của phép nhân</b>: $x\cdot1=1\cdot x=x$, $1\in\mathbb N$ ⇒ $e=1$ ở cả 4 tập.</span></div>`,
            say: "Bước bốn, phần tử đơn vị của phép nhân. Số một thỏa x nhân một bằng một nhân x bằng x, và số một thuộc cả bốn tập. Vậy phần tử đơn vị nhân là số một. Theo nhận xét một của giáo trình, phần tử đơn vị nếu có thì duy nhất, nên không có số nào khác đóng được vai đó." }
        ]},
        { title: "Phần tử đối và nghịch đảo", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Trong mỗi tập, phần tử nào có <b>đối</b>? Phần tử nào có <b>nghịch đảo</b>?</div>`,
            say: "Bây giờ đến phần khó nhất. Em hãy dừng video và thử làm trước: trong mỗi tập, những số nào có phần tử đối, và những số nào có phần tử nghịch đảo. Đừng chỉ viết đáp án, hãy thử giải thích vì sao với tập số tự nhiên và tập số nguyên.", wait: 120 },
          { html: R`<div class="step"><b class="n">5</b><span><b>Đối trong $\mathbb N$</b>: $x+y=0$ với $x,y\ge0$ ⇒ $x=y=0$.</span></div><div class="callout">Chỉ $0$ có đối (là $0$).</div>`,
            say: "Bước năm, phần tử đối trong số tự nhiên. Ta cần x cộng y bằng không, mà x và y đều không âm. Tổng hai số không âm bằng không chỉ xảy ra khi cả hai bằng không. Vậy chỉ số không có phần tử đối, là chính nó. Ví dụ số hai không có số đối trong tập số tự nhiên, vì âm hai không thuộc tập." },
          { html: R`<div class="step"><b class="n">6</b><span><b>Đối trong $\mathbb Z,\mathbb Q,\mathbb R$</b>: $x+(-x)=0$ và $-x$ vẫn trong tập.</span></div><div class="callout">Mọi $x$ đều có đối.</div>`,
            say: "Bước sáu. Trong tập số nguyên, số đối của x là âm x, cũng là số nguyên. Trong tập số hữu tỉ, đối của p phần q là âm p phần q, vẫn hữu tỉ. Trong tập số thực, âm x vẫn thực. Và x cộng âm x bằng không. Vậy ở ba tập này mọi phần tử đều có phần tử đối." },
          { html: R`<div class="step"><b class="n">7</b><span><b>Nghịch đảo trong $\mathbb N$</b>: $xy=1$, $x,y\in\mathbb N$.</span></div>$$x\ge1,\ y\ge1,\ xy=1$$$$\Rightarrow x=y=1$$`,
            say: "Bước bảy, nghịch đảo trong số tự nhiên. Cần x nhân y bằng một. Rõ ràng x và y khác không, vì tích với không bằng không. Vậy x và y ít nhất bằng một. Nếu x từ hai trở lên thì x y từ hai trở lên, không thể bằng một. Vậy x bằng một, và y cũng bằng một. Chỉ số một khả nghịch." },
          { html: R`<div class="step"><b class="n">8</b><span><b>Nghịch đảo trong $\mathbb Z$</b>: $xy=1$ ⇒ $|x|\,|y|=1$, $|x|,|y|\in\mathbb N$ ⇒ $|x|=1$.</span></div><div class="callout">Chỉ $\pm1$.</div>`,
            say: "Bước tám, nghịch đảo trong số nguyên. Lấy giá trị tuyệt đối hai vế của x y bằng một, ta được trị tuyệt đối x nhân trị tuyệt đối y bằng một. Đây là hai số tự nhiên, theo bước bảy thì cả hai bằng một. Vậy x bằng một hoặc trừ một. Kiểm tra: một nhân một bằng một, trừ một nhân trừ một bằng một." },
          { html: R`<div class="step"><b class="n">9</b><span><b>Trong $\mathbb Q,\mathbb R$</b>: $x\ne0$ ⇒ $x^{-1}=\dfrac1x$ (với $x=\dfrac pq$ là $\dfrac qp$).</span></div><div class="callout">Mọi $x\ne0$.</div>`,
            say: "Bước chín. Trong tập số hữu tỉ, x bằng p phần q khác không thì nghịch đảo là q phần p, vẫn là số hữu tỉ. Trong tập số thực, x khác không có nghịch đảo một phần x, vẫn là số thực. Vậy ở hai tập này mọi phần tử khác không đều khả nghịch." },
          { html: R`<div class="step"><b class="n">10</b><span><b>Số $0$</b>: $0\cdot y=0\ne1$ ⇒ $0$ không bao giờ khả nghịch.</span></div>`,
            say: "Bước mười, số không. Với mọi y, không nhân y bằng không. Lý do nằm ở tính phân phối: không nhân y bằng tổng không cộng không, nhân y, tức là không y cộng không y. Cộng số đối của không y vào hai vế, được không y bằng không. Mà không khác một, nên số không không có nghịch đảo trong bất kỳ tập nào." },
          { html: R`<table class="mini"><tr><td><b>Tập</b></td><td><b>Có đối</b></td><td><b>Có nghịch đảo</b></td></tr><tr><td>$\mathbb N$</td><td>chỉ $0$</td><td>chỉ $1$</td></tr><tr><td>$\mathbb Z$</td><td>mọi $x$</td><td>chỉ $\pm1$</td></tr><tr><td>$\mathbb Q,\mathbb R$</td><td>mọi $x$</td><td>mọi $x\ne0$</td></tr></table>`,
            say: "Tổng hợp dòng nghịch đảo. Số tự nhiên: chỉ số không có đối, chỉ số một có nghịch đảo. Số nguyên: mọi số có đối, chỉ cộng trừ một có nghịch đảo. Số hữu tỉ và số thực: mọi số có đối, mọi số khác không có nghịch đảo. Đây là đáp án trọng tâm của bài." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đi theo bậc thang", title: "Thừa hưởng từ R xuống tập con (≈ 2 phút)", scenes: [
        { title: "Trình bày gọn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính chất nào của $\mathbb R$ được tập con <b>thừa hưởng</b>, tính chất nào <b>không</b>?</div>`,
            say: "Cách hai, đi theo bậc thang. Em hãy dừng video và thử làm theo cách này trước. Số tự nhiên nằm trong số nguyên, số nguyên trong số hữu tỉ, số hữu tỉ trong số thực. Tính chất nào của số thực tự động đúng cho tập con, tính chất nào thì không.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Kết hợp, giao hoán: chỉ cần nêu cho $\mathbb R$ rồi <b>thừa hưởng</b> xuống.</span></div>$$\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R$$`,
            say: "Bước một. Kết hợp và giao hoán là các đẳng thức đúng cho mọi số thực. Lấy số trong tập con thì vẫn là số thực, nên đẳng thức vẫn đúng. Ta nói một lần cho số thực rồi cả bốn tập thừa hưởng. Tám ô của hai dòng đầu được giải quyết bằng một câu." },
          { html: R`<div class="step"><b class="n">2</b><span>Đơn vị $0$, $1$ đã có sẵn trong $\mathbb N$ ⇒ có trong cả 4 tập.</span></div>`,
            say: "Bước hai. Phần tử đơn vị là số không và số một, đã nằm trong số tự nhiên, mà số tự nhiên lại nằm trong ba tập kia. Vậy một câu nữa là xong: cả bốn tập đều có đơn vị cộng là không và đơn vị nhân là một." },
          { html: R`<div class="step"><b class="n">3</b><span>Khả nghịch <b>không</b> thừa hưởng: phải hỏi nghịch đảo có <b>nằm trong tập</b> không.</span></div>`,
            say: "Bước ba. Tính khả nghịch thì không thừa hưởng được, vì phần tử nghịch đảo có thể nằm ngoài tập con. Đây là dòng duy nhất cần làm riêng cho từng tập. Số nguyên được dựng ra để có số đối, số hữu tỉ được dựng ra để có nghịch đảo. Nhớ hai câu này là điền được dòng cuối." },
          { html: R`<table class="mini"><tr><td><b>Tập</b></td><td><b>Tên gọi</b></td></tr><tr><td>$\mathbb N$</td><td>không là nhóm cộng</td></tr><tr><td>$\mathbb Z$</td><td>vành giao hoán</td></tr><tr><td>$\mathbb Q$, $\mathbb R$</td><td>trường</td></tr></table>`,
            say: "Thêm một lợi ích của cách này: nó cho ngay tên gọi. Số tự nhiên với phép cộng không là nhóm vì thiếu số đối. Số nguyên là vành giao hoán, trong đó với phép cộng là nhóm Abel. Số hữu tỉ và số thực là trường. Đề không bắt buộc, nhưng viết thêm sẽ được đánh giá cao." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 từng tính chất</td><td>≈ 4 phút</td><td>mới học</td></tr><tr><td>2 bậc thang</td><td>≈ 2 phút</td><td>🏆 khi thi</td></tr></table>`,
            say: "So sánh. Cách một làm lần lượt từng ô, khoảng bốn phút, rất hợp khi em mới học và sợ sót. Cách hai đi theo bậc thang, khoảng hai phút, gọn hơn hẳn. Cả hai cách đều cho cùng đáp án, chỉ khác cách trình bày." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn</span>Nghĩ theo <b>Cách 2</b>, viết thành <b>một bảng</b> 3 dòng: kết hợp & giao hoán, đơn vị, nghịch đảo.</div>`,
            say: "Thầy khuyên: nghĩ theo cách hai, rồi trình bày thành một bảng ba dòng. Dòng một gộp kết hợp và giao hoán, ghi có cho cả bốn tập. Dòng hai ghi đơn vị là không và một. Dòng ba ghi phần tử đối và nghịch đảo cho từng tập. Người chấm nhìn là thấy đủ." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Kết hợp, giao hoán: thừa hưởng được cho tập con.<br>Khả nghịch: <b>không</b> thừa hưởng được.</div>`,
            say: "Quy tắc chung cho bài tương tự: khi xét một tập con của một tập số quen thuộc, các đẳng thức như kết hợp, giao hoán, phân phối được mang theo luôn. Còn phần tử đơn vị và phần tử nghịch đảo thì phải kiểm tra xem chúng có nằm trong tập con hay không. Và nhớ cả tính đóng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Phản ví dụ nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Bác bỏ bằng số cụ thể</span>$2$ không có đối trong $\mathbb N$.<br>$2$ không có nghịch đảo trong $\mathbb Z$.<br>$0$ không có nghịch đảo ở đâu cả.</div>`,
            say: "Ba phản ví dụ nên thuộc lòng. Số hai không có số đối trong tập số tự nhiên. Số hai không có nghịch đảo trong tập số nguyên. Số không không có nghịch đảo trong bất kỳ tập nào trong bốn tập. Nói một con số cụ thể luôn thuyết phục hơn nói chung chung." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: quy ước $\mathbb N$</span>Nếu $0\notin\mathbb N$ thì $(\mathbb N,+)$ <b>không có</b> phần tử đơn vị.</div>`,
            say: "Bẫy thứ nhất, quy ước. Nếu sách của em không xem số không là số tự nhiên, thì phép cộng trên số tự nhiên không có phần tử đơn vị, và cũng không nói được phần tử đối nào. Cho nên em hãy ghi rõ quy ước ngay dòng đầu bài làm." },
          { html: R`<div class="box ex"><span class="lbl">Ghi thêm (§1.3)</span>Phép nhân phân phối với phép cộng: $x(y+z)=xy+xz$, đúng trên cả 4 tập.</div>`,
            say: "Ghi thêm nếu còn thời gian: phép nhân phân phối đối với phép cộng, x nhân, y cộng z, bằng x y cộng x z, đúng trên cả bốn tập. Đề không hỏi vì đó là tính chất nối hai phép toán, thuộc mục một chấm ba về vành, nhưng nó là bước chuẩn bị tốt cho phần vành và trường." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài này", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Kết hợp, giao hoán: có. Đơn vị: $0$ (cộng), $1$ (nhân).<br>Đối: $\mathbb N$ chỉ $0$; $\mathbb Z,\mathbb Q,\mathbb R$ mọi $x$.<br>Nghịch đảo: $\mathbb N$ chỉ $1$; $\mathbb Z$ chỉ $\pm1$; $\mathbb Q,\mathbb R$ mọi $x\ne0$.</div>`,
            say: "Tóm tắt đáp số. Hai phép toán đều kết hợp và giao hoán trên cả bốn tập. Đơn vị của cộng là số không, của nhân là số một. Phần tử đối: số tự nhiên chỉ có số không, ba tập còn lại mọi số. Nghịch đảo: số tự nhiên chỉ số một, số nguyên chỉ cộng trừ một, số hữu tỉ và số thực là mọi số khác không." },
          { html: R`<div class="callout">🎯 Tự luyện: xét phép cộng và nhân trên tập số <b>chẵn</b> $2\mathbb Z$: đơn vị nhân có còn không?</div>`,
            say: "Bài tự luyện nhỏ: xét tập các số chẵn với phép cộng và phép nhân. Em hãy kiểm tra tính đóng, rồi tìm phần tử đơn vị của từng phép toán. Gợi ý: phép cộng vẫn có số không, nhưng số một thì không còn ở trong tập nữa." }
        ]}
      ]}
    ]
  };
})();
