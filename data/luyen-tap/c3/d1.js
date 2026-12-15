/* Video giải bài — Chương 3, d1: Dạng 1 — ví dụ mẫu (dãy số thực là không gian vector; viết đủ 8 tiên đề) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/d1"] = {
    id: "g-d1", title: "Dạng 1 — chứng minh một tập là không gian vector: viết đủ 8 tiên đề cho dãy số", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 1 — Chứng minh một tập là không gian vector</h3><div class="box q"><span class="lbl">Ví dụ mẫu (Bài 4)</span>Chứng minh tập $S$ các dãy số thực với $(u_n)+(v_n)=(u_n+v_n)$, $\ \alpha(u_n)=(\alpha u_n)$ là không gian vector trên $\mathbb R$.</div>`,
            say: "Chào em. Đây là video về cả dạng một của chương ba: chứng minh một tập là không gian vector. Ví dụ mẫu: tập S gồm các dãy số thực, phép cộng là cộng từng số hạng, phép nhân với số an-pha là nhân từng số hạng với an-pha. Hãy chứng minh S là không gian vector trên tập số thực. Đây là video duy nhất thầy viết đủ tám tiên đề cho dãy số, thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">Tập $S$: dãy $u=(u_n)_{n\in\mathbb N}$</span><span class="chip c2">$+$ và $\cdot$ theo từng số hạng</span><span class="chip c3">Trường $K=\mathbb R$</span></div><div class="callout">Phải chứng minh <b>đủ 8 tiên đề</b> (V1)–(V8), và chỉ rõ $O$, $-u$.</div>`,
            say: "Thầy gạch chân dữ kiện. Một: các phần tử của S là dãy số, có vô hạn số hạng. Hai: hai phép toán được định nghĩa theo từng số hạng. Ba: trường các số là số thực. Yêu cầu là chứng minh đủ tám tiên đề, và nói rõ vector không là dãy nào, vector đối của u là dãy nào. Đáp số của bài: S là không gian vector, vector không là dãy toàn số không." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dấu hiệu nhận ra dạng 1", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 1 — dấu hiệu</span>Đề cho một tập $V$ (hàm số, dãy số, ma trận, đa thức…) cùng hai phép toán <b>“theo từng điểm / từng số hạng / từng phần tử”</b>, rồi bảo “chứng minh / kiểm chứng $V$ là không gian vector”.</div>`,
            say: "Nhận diện dạng. Dấu hiệu rất rõ: đề cho một tập, có thể là hàm số, dãy số, ma trận hay đa thức, kèm hai phép toán thường là theo từng điểm, từng số hạng hay từng phần tử, rồi bảo chứng minh hay kiểm chứng đây là không gian vector. Chỉ cần thấy cụm không gian vector kèm hai phép toán được cho sẵn, em biết ngay đây là dạng một." },
          { html: R`<div class="step"><b class="n">1</b><span>Hai phép toán <b>đóng</b> trong $V$ (kết quả còn thuộc $V$).</span></div><div class="step"><b class="n">2</b><span>Kiểm (V1)–(V8): quy về tính chất của số thực <b>tại từng điểm</b>.</span></div><div class="step"><b class="n">3</b><span>Chỉ rõ $O$ và $-x$ cụ thể.</span></div>`,
            say: "Các bước chung của dạng này có ba bước. Bước một: kiểm hai phép toán là đóng, tức là kết quả vẫn thuộc tập đang xét. Bước hai: kiểm lần lượt tám tiên đề, mỗi tiên đề quy về một tính chất của số thực, áp dụng tại từng điểm, từng số hạng. Bước ba: chỉ rõ vector không và vector đối bằng công thức cụ thể, đừng chỉ nói là có tồn tại." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: kiểm trực tiếp 8 tiên đề</span><span class="chip c2">Cách 2: nhận ra mô hình $F(X,\mathbb R)$</span><span class="chip c4">+ ví dụ phản</span></div>`,
            say: "Bài này có hai cách trình bày, và thầy nói trước để em không hiểu lầm: chỉ có một hướng chứng minh hợp lý, hai cách khác nhau ở cách nhìn. Cách một: kiểm trực tiếp tám tiên đề tại từng số hạng. Cách hai: nhận ra dãy số chính là hàm từ tập các số tự nhiên vào số thực, một mô hình đã biết. Cuối video, thầy thêm một ví dụ phản, để em thấy khi nào tiên đề bị hỏng." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Tám tiên đề và các mô hình quen thuộc", scenes: [
        { title: "Định nghĩa không gian vector — Ch. III §1.1", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. III §1.1 — 8 tiên đề</span><table class="mini"><tr><td>(V1)</td><td>$x+y=y+x$</td><td>(V5)</td><td>$(\alpha+\beta)x=\alpha x+\beta x$</td></tr><tr><td>(V2)</td><td>$(x+y)+z=x+(y+z)$</td><td>(V6)</td><td>$\alpha(x+y)=\alpha x+\alpha y$</td></tr><tr><td>(V3)</td><td>$x+O=x$</td><td>(V7)</td><td>$\alpha(\beta x)=(\alpha\beta)x$</td></tr><tr><td>(V4)</td><td>$x+(-x)=O$</td><td>(V8)</td><td>$1x=x$</td></tr></table></div>`,
            say: "Nhắc lại định nghĩa, chương ba, mục một chấm một. Không gian vector có hai phép toán và tám tiên đề. Bốn tiên đề đầu nói về phép cộng: giao hoán, kết hợp, tồn tại vector không, tồn tại vector đối. Bốn tiên đề sau nói về phép nhân với số: hai luật phân phối, tiên đề kết hợp an-pha nhân bê-ta, và một nhân x bằng x. Em nhớ mẹo bốn cho phép cộng, bốn cho phép nhân." },
          { html: R`<div class="box warn"><span class="lbl">Hai điều dễ quên</span>• Hai phép toán phải <b>đóng</b>: $x+y\in V$, $\alpha x\in V$.<br>• $O$ của không gian dãy số là <b>dãy $(0,0,\dots)$</b>, không phải số $0$.</div>`,
            say: "Hai điều dễ quên. Thứ nhất, trước tám tiên đề phải kiểm hai phép toán là đóng, tức là cộng hai phần tử, nhân một phần tử với số, kết quả vẫn nằm trong tập. Thứ hai, vector không phải là một phần tử của chính tập đó. Với dãy số, vector không là dãy không, không, không, và cứ thế, chứ không phải con số không. Đây là chỗ nhiều bạn viết sai." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ giáo trình (§1.1)</span>Các mô hình: $K^n$ (theo từng tọa độ), $Mat_K(m,n)$, $K[X]$, và <b>không gian hàm</b> $F(X,K)$ với $(f+g)(x)=f(x)+g(x)$, $(\alpha f)(x)=\alpha f(x)$.</div>`,
            say: "Giáo trình nêu các mô hình quen thuộc. Không gian K mũ n với phép toán theo từng tọa độ. Không gian ma trận. Không gian đa thức. Và không gian hàm số: tập các hàm từ một tập X vào K, với tổng hai hàm là hàm lấy tổng giá trị tại từng điểm, bội của hàm là hàm lấy bội giá trị tại từng điểm. Mô hình cuối cùng này sẽ là chìa khóa của cách hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Kiểm trực tiếp 8 tiên đề", title: "Tại từng số hạng thứ n (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết đủ (V1)–(V8) cho $S$, mỗi tiên đề xét <b>số hạng thứ $n$</b>. Chỉ rõ $O$ và $-u$.</div>`,
            say: "Cách một: kiểm trực tiếp tám tiên đề, tại từng số hạng. Em hãy dừng video và thử làm theo cách này trước. Gợi ý: hai dãy bằng nhau khi mọi số hạng của chúng bằng nhau, nên ta chỉ cần xét số hạng thứ n, với n bất kỳ, rồi dùng tính chất của số thực. Làm xong em bấm tiếp để đối chiếu từng tiên đề.", wait: 120 },
          { html: R`<div class="step"><b class="n">0</b><span><b>Đóng.</b> $u+v=(u_n+v_n)$, $\ \alpha u=(\alpha u_n)$</span></div>Mỗi số hạng $u_n+v_n$, $\alpha u_n$ là số thực ⇒ kết quả là dãy số thực ⇒ $u+v\in S$, $\alpha u\in S$.`,
            say: "Bước không, kiểm tính đóng. Cộng hai dãy ta được dãy có số hạng thứ n là u n cộng v n. Nhân dãy với an-pha ta được dãy có số hạng thứ n là an-pha nhân u n. Các số hạng này đều là số thực, vì tổng và tích của hai số thực là số thực. Vậy kết quả vẫn là dãy số thực, tức là vẫn thuộc S. Hai phép toán đóng." },
          { html: R`<div class="step"><b class="n">1</b><span>(V1) $u+v=v+u$</span></div>Số hạng thứ $n$: $u_n+v_n=v_n+u_n$ (cộng số thực giao hoán) với <b>mọi</b> $n$ ⇒ hai dãy bằng nhau ✔`,
            say: "Tiên đề một, giao hoán. Số hạng thứ n của u cộng v là u n cộng v n. Số hạng thứ n của v cộng u là v n cộng u n. Hai số này bằng nhau vì phép cộng số thực có tính giao hoán. Điều này đúng với mọi n, nên hai dãy có mọi số hạng bằng nhau, tức là hai dãy bằng nhau. Tiên đề một đúng." },
          { html: R`<div class="step"><b class="n">2</b><span>(V2) $(u+v)+w=u+(v+w)$</span></div>Số hạng thứ $n$: $(u_n+v_n)+w_n=u_n+(v_n+w_n)$ (cộng số thực kết hợp) ⇒ ✔`,
            say: "Tiên đề hai, kết hợp. Số hạng thứ n của u cộng v rồi cộng w là, trong ngoặc u n cộng v n, rồi cộng w n. Số hạng thứ n của u cộng, trong ngoặc v cộng w, là u n cộng, trong ngoặc v n cộng w n. Hai số bằng nhau do phép cộng số thực có tính kết hợp, với mọi n. Vậy hai dãy bằng nhau, tiên đề hai đúng." },
          { html: R`<div class="step"><b class="n">3</b><span>(V3) $O=(0,0,0,\dots)\in S$</span></div>$u+O=(u_n+0)=(u_n)=u$ ✔ (số hạng thứ $n$: $u_n+0=u_n$).`,
            say: "Tiên đề ba, có vector không. Ta chọn O là dãy không, không, không, và cứ thế, mọi số hạng đều bằng không. Dãy này thuộc S, vì nó là dãy số thực. Cộng u với O, số hạng thứ n là u n cộng không, bằng u n. Vậy u cộng O có mọi số hạng giống u, tức là u cộng O bằng u. Tiên đề ba đúng, và vector không là dãy toàn số không." },
          { html: R`<div class="step"><b class="n">4</b><span>(V4) $-u=(-u_n)\in S$</span></div>$u+(-u)=(u_n+(-u_n))=(0,0,\dots)=O$ ✔`,
            say: "Tiên đề bốn, có vector đối. Với dãy u, ta lấy dãy trừ u có số hạng thứ n là trừ u n. Đây là dãy số thực, nên thuộc S. Cộng u với trừ u, số hạng thứ n là u n cộng trừ u n, bằng không. Mọi số hạng đều bằng không, nên tổng là dãy O. Tiên đề bốn đúng, và vector đối của u chính là dãy các số đối của u n." },
          { html: R`<div class="step"><b class="n">5</b><span>(V5) $(\alpha+\beta)u=\alpha u+\beta u$</span></div>Số hạng thứ $n$: $(\alpha+\beta)u_n=\alpha u_n+\beta u_n$ (phân phối của số thực) ✔`,
            say: "Tiên đề năm, phân phối theo số. Số hạng thứ n của dãy, trong ngoặc an-pha cộng bê-ta, nhân u, là, trong ngoặc an-pha cộng bê-ta, nhân u n. Số hạng thứ n của an-pha u cộng bê-ta u là an-pha u n cộng bê-ta u n. Hai số này bằng nhau do tính chất phân phối của phép nhân đối với phép cộng trong số thực. Tiên đề năm đúng." },
          { html: R`<div class="step"><b class="n">6</b><span>(V6) $\alpha(u+v)=\alpha u+\alpha v$</span></div>Số hạng thứ $n$: $\alpha(u_n+v_n)=\alpha u_n+\alpha v_n$ ✔`,
            say: "Tiên đề sáu, phân phối theo vector. Số hạng thứ n của an-pha nhân, trong ngoặc u cộng v, là an-pha nhân, trong ngoặc u n cộng v n. Số hạng thứ n của an-pha u cộng an-pha v là an-pha u n cộng an-pha v n. Hai số bằng nhau, vẫn nhờ tính chất phân phối của số thực. Vậy tiên đề sáu đúng. Em để ý: hai luật phân phối là hai tiên đề khác nhau, một cái theo số, một cái theo vector." },
          { html: R`<div class="step"><b class="n">7</b><span>(V7) $\alpha(\beta u)=(\alpha\beta)u$</span></div>Số hạng thứ $n$: $\alpha(\beta u_n)=(\alpha\beta)u_n$ (kết hợp của phép nhân số thực) ✔`,
            say: "Tiên đề bảy. Số hạng thứ n của an-pha nhân, trong ngoặc bê-ta u, là an-pha nhân, trong ngoặc bê-ta u n. Số hạng thứ n của, trong ngoặc an-pha bê-ta, nhân u, là an-pha bê-ta nhân u n. Hai số bằng nhau do phép nhân số thực có tính kết hợp. Tiên đề bảy đúng." },
          { html: R`<div class="step"><b class="n">8</b><span>(V8) $1\cdot u=u$</span></div>Số hạng thứ $n$: $1\cdot u_n=u_n$ ✔<div class="callout">Đủ 8 tiên đề ⇒ $S$ là không gian vector trên $\mathbb R$; $O=(0,0,\dots)$, $-u=(-u_n)$.</div>`,
            say: "Tiên đề tám. Số hạng thứ n của một nhân u là một nhân u n, bằng u n. Vậy một nhân u bằng u. Đủ tám tiên đề, cộng với hai phép toán đóng, ta kết luận S là không gian vector trên tập số thực, với vector không là dãy không, không, không, và vector đối của u là dãy trừ u n. Cách này mất khoảng năm phút nếu viết đủ." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nhận ra mô hình quen", title: "Dãy số chính là hàm từ N vào R (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Một dãy $(u_n)$ là một <b>hàm</b> gì? Hai phép toán của đề trùng với phép toán nào trên hàm số?</div>`,
            say: "Cách hai: nhận ra mô hình quen. Em hãy dừng video và thử làm theo cách này trước. Câu hỏi gợi ý: một dãy số u n thực chất là một hàm từ tập nào vào tập nào? Rồi so sánh phép cộng dãy, phép nhân dãy với số, với phép cộng hàm và nhân hàm với số theo từng điểm. Nghĩ xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Dãy $(u_n)\ \leftrightarrow$ hàm $u:\mathbb N\to\mathbb R$, $\ n\mapsto u_n$.</span></div>Vậy $S=F(\mathbb N,\mathbb R)$: mọi hàm từ $\mathbb N$ vào $\mathbb R$.`,
            say: "Một dãy số thực u n chính là quy tắc đặt tương ứng mỗi số tự nhiên n với số thực u n, tức là một hàm từ tập các số tự nhiên vào tập số thực. Ngược lại, mỗi hàm như vậy cho ta một dãy. Vậy tập S chính là tập tất cả các hàm từ N vào R, ký hiệu F của N và R. Đây là cách nhìn cốt lõi của cách hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$(u+v)(n)=u(n)+v(n)=u_n+v_n$</span></div><div class="step"><b class="n">3</b><span>$(\alpha u)(n)=\alpha u(n)=\alpha u_n$</span></div>⇒ phép toán của đề = phép toán “theo từng điểm” của không gian hàm.`,
            say: "Bây giờ so sánh phép toán. Tổng hai hàm tại điểm n là giá trị của hàm này tại n cộng giá trị của hàm kia tại n, tức là u n cộng v n. Đúng là số hạng thứ n của tổng hai dãy. Bội của hàm tại điểm n là an-pha nhân giá trị của hàm tại n, tức là an-pha u n, đúng là số hạng của an-pha u. Hai phép toán của đề trùng hẳn với phép toán của không gian hàm." },
          { html: R`<div class="box thm"><span class="lbl">Ch. III §1.1 — không gian hàm</span>$F(X,\mathbb R)$ (hàm từ một tập $X$ vào $\mathbb R$, phép toán theo từng điểm) là không gian vector — lập luận như Bài 1. Lấy $X=\mathbb N$ ⇒ $S$ là không gian vector. $O$ = hàm $\equiv0$ = dãy $(0,0,\dots)$.</div>`,
            say: "Giáo trình cho biết không gian hàm là không gian vector, và chứng minh được bằng đúng lập luận của cách một: tiên đề đúng tại từng điểm vì đúng với số thực. Bài một của chương này làm trên hàm xác định trên R, nhưng tập xác định là gì cũng không quan trọng. Lấy tập X bằng N, ta có ngay S là không gian vector. Hàm không chính là dãy toàn số không." },
          { html: R`<div class="callout">Lưu ý khi viết bài thi: phải <b>nêu rõ vì sao phép toán trùng nhau</b> (hai dòng ở bước 2–3). Chỉ viết “S là không gian hàm nên xong” thì dễ mất điểm.</div>`,
            say: "Một lưu ý khi viết bài. Cách hai rất ngắn, nhưng em phải nêu được vì sao hai phép toán của đề trùng với phép toán của không gian hàm, như hai dòng vừa rồi. Nếu chỉ viết một câu rằng đây là không gian hàm nên xong, người chấm dễ trừ điểm vì chưa thấy lập luận. Cách này mất khoảng hai phút, nhanh hơn cách một." }
        ]}
      ]},

      /* ================= VÍ DỤ PHẢN ================= */
      { sec: "Ví dụ phản — phép toán lạ", title: "Khi nào một tiên đề bị hỏng?", scenes: [
        { title: "Hai ví dụ phản đã kiểm kỹ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em thử đoán</span>Trên $\mathbb R^2$: cộng như thường, nhưng $\ \alpha(x_1,x_2)=(\alpha x_1,\,0)$. Tiên đề nào hỏng?</div>`,
            say: "Bây giờ một ví dụ phản, để em thấy tám tiên đề đều có việc của nó. Trên mặt phẳng R hai, cộng như bình thường, nhưng phép nhân với số lạ: an-pha nhân cặp x một, x hai được định nghĩa là cặp an-pha x một, và không. Em hãy dừng video và đoán xem tiên đề nào hỏng. Gợi ý: phép cộng vẫn bình thường, nên bốn tiên đề đầu đúng.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>(V5), (V6), (V7) vẫn đúng. Ví dụ (V7):</span></div>$\alpha(\beta x)=\alpha(\beta x_1,0)=(\alpha\beta x_1,0)=(\alpha\beta)x$ ✔`,
            say: "Kiểm ba tiên đề nhân. Tiên đề bảy: an-pha nhân, trong ngoặc bê-ta x, là an-pha nhân cặp bê-ta x một và không, ra cặp an-pha bê-ta x một và không. Còn, trong ngoặc an-pha bê-ta, nhân x cũng ra cặp an-pha bê-ta x một và không. Hai bên bằng nhau. Tương tự, tiên đề năm và sáu cũng đúng, vì thành phần thứ hai luôn bằng không ở cả hai vế." },
          { html: R`<div class="step"><b class="n">2</b><span>(V8) hỏng: $1\cdot(1,1)=(1,0)\neq(1,1)$</span></div><div class="callout">7 tiên đề đúng, chỉ (V8) sai ⇒ <b>không</b> là không gian vector. Chỉ cần <b>một</b> phản ví dụ cụ thể.</div>`,
            say: "Tiên đề tám hỏng. Lấy x là cặp một, một. Một nhân x theo phép nhân lạ là cặp một nhân một, và không, tức là cặp một, không. Cặp này khác cặp một, một. Vậy một nhân x khác x. Chỉ cần một phản ví dụ cụ thể là đủ để kết luận không phải không gian vector. Bài học: tiên đề tám không thừa, nó không suy ra được từ bảy tiên đề còn lại." },
          { html: R`<div class="box q"><span class="lbl">Ví dụ phản 2</span>Trên $S$: nhân số như thường, nhưng $\ u\oplus v=(u_n+v_n+1)$. Khi đó $O=(-1,-1,\dots)$, không còn là dãy $0$.</div>`,
            say: "Ví dụ phản thứ hai, trên chính tập dãy số. Phép nhân với số như thường, nhưng phép cộng bị đổi thành u cộng tròn v bằng dãy có số hạng u n cộng v n cộng một. Kiểm tra tiên đề ba: ta cần dãy O sao cho u cộng tròn O bằng u. Lấy O là dãy toàn số trừ một thì u n cộng trừ một cộng một bằng u n. Vậy vẫn có vector không, nhưng đó là dãy trừ một, không còn là dãy không." },
          { html: R`<div class="step"><b class="n">1</b><span>(V5) hỏng: lấy $\alpha=\beta=1$, $u=(0,0,\dots)$</span></div>$(1+1)u=(0,0,\dots)$ nhưng $1u\oplus1u=(0+0+1,\dots)=(1,1,\dots)$ ⇒ <b>sai</b>.`,
            say: "Tiên đề năm hỏng. Lấy an-pha bằng một, bê-ta bằng một, và u là dãy không. Vế trái: một cộng một, nhân u, là hai nhân dãy không, ra dãy không. Vế phải: một nhân u cộng tròn một nhân u, mỗi số hạng là không cộng không cộng một, bằng một, ra dãy toàn số một. Không bằng một, nên tiên đề năm sai. Tiên đề sáu cũng sai theo kiểu tương tự." },
          { html: R`<div class="callout">Bài học chung: khi phép toán <b>bị đổi</b> so với phép toán “tự nhiên”, hãy thử ngay $x+O$, $1\cdot x$, $(\alpha+\beta)x$ với số cụ thể — thường hỏng ở (V3), (V5), (V6) hoặc (V8).</div>`,
            say: "Bài học chung. Khi đề cho phép toán khác với phép toán tự nhiên, em đừng vội chứng minh. Hãy thử nhanh với số cụ thể: tìm vector không, tính một nhân x, tính hai x so với x cộng x. Thường tiên đề hỏng nằm ở tiên đề ba, năm, sáu hoặc tám. Còn khi đề cho phép toán tự nhiên theo từng số hạng, như bài mẫu, thì các tiên đề đều đúng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Kiểm 8 tiên đề</td><td>Ch. III §1.1</td><td>≈ 5 phút</td><td>đề bảo viết đủ</td></tr><tr><td>2. Mô hình $F(X,\mathbb R)$</td><td>Ch. III §1.1</td><td>≈ 2 phút</td><td>dãy, hàm “theo điểm”</td></tr></table>`,
            say: "So sánh hai cách. Cách một kiểm trực tiếp tám tiên đề, dùng mục một chấm một, mất khoảng năm phút. Cách hai nhận ra mô hình không gian hàm, cũng dùng mục một chấm một, mất khoảng hai phút. Cả hai đều không cần kiến thức của chương khác. Cách hai nhanh hơn rõ rệt, nhưng phải nêu được vì sao hai phép toán trùng nhau." },
          { html: R`<div class="callout">🏆 <b>Khi thi:</b> đề ghi “chứng minh / <b>kiểm chứng</b>” thì viết <b>Cách 1</b> gọn: một câu chung “tiên đề đúng tại từng số hạng vì đúng với số thực” + chỉ rõ $O$, $-u$. Nếu thời gian gấp, dùng <b>Cách 2</b> và nêu hai dòng đối chiếu phép toán.</div>`,
            say: "Cách chọn khi thi. Nếu đề ghi chứng minh hay kiểm chứng, em viết cách một ở dạng gọn: một câu chung rằng mọi tiên đề đúng tại từng số hạng vì đúng với số thực, rồi chỉ rõ vector không và vector đối. Tám tiên đề đều là một dòng, nhưng em nên viết ra vài dòng tiêu biểu. Nếu gấp thời gian, dùng cách hai và nhớ viết hai dòng đối chiếu phép toán." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung cho bài tương tự</span>Phép toán <b>theo từng điểm/phần tử</b> ⇒ là không gian vector, nói một câu rồi chỉ rõ $O$, $-x$. Phép toán <b>bị đổi</b> ⇒ thử ngay số cụ thể để tìm tiên đề hỏng.</div>`,
            say: "Quy tắc chung cho bài tương tự. Nếu phép toán là theo từng điểm hay từng phần tử, tức là phép toán tự nhiên, thì kết quả là không gian vector. Em viết một câu giải thích và chỉ rõ vector không, vector đối. Nếu phép toán bị đổi so với tự nhiên, thì khả năng cao là không phải, và em thử ngay với số cụ thể để tìm một tiên đề hỏng, như hai ví dụ phản vừa rồi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Mẹo nhìn nhanh</span>• “4 cho phép cộng, 4 cho phép nhân”: (V1)–(V4) ; (V5)–(V8).<br>• Phép toán “theo từng điểm” ⇒ mọi tiên đề đúng <b>vì số thực</b>.<br>• Viết <b>ngay</b> $O$ và $-u$: đó là chỗ chấm điểm.</div>`,
            say: "Mẹo nhìn nhanh, ba ý. Một: nhớ bốn tiên đề cho phép cộng và bốn tiên đề cho phép nhân, để khỏi bỏ sót. Hai: khi phép toán là theo từng điểm, theo từng số hạng, mọi tiên đề đúng vì nó đúng với số thực, nên em không cần nghĩ lâu. Ba: viết ngay vector không và vector đối bằng công thức cụ thể, vì người chấm hay kiểm hai chỗ này." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên kiểm <b>đóng</b>.<br>• Viết $O=0$ (số) thay vì dãy/hàm không.<br>• Nhầm (V5) với (V6): một cái phân phối theo <b>số</b>, một cái theo <b>vector</b>.<br>• Bỏ (V8) vì “hiển nhiên”.</div>`,
            say: "Các bẫy hay gặp. Quên kiểm tính đóng của hai phép toán. Viết vector không là con số không thay vì dãy không hay hàm không. Nhầm hai luật phân phối, một luật phân phối theo số an-pha cộng bê-ta, một luật theo vector x cộng y. Và bỏ qua tiên đề tám vì thấy hiển nhiên; ví dụ phản vừa xem cho thấy tiên đề tám có thể hỏng." },
          { html: R`<div class="callout">Thử lại trong 10 giây: lấy $u=(1,2,3,\dots)$ rồi kiểm (V3), (V4), (V8) với số hạng đầu: $1+0=1$, $\ 1+(-1)=0$, $\ 1\cdot1=1$.</div>`,
            say: "Cách thử lại trong mười giây. Lấy một dãy cụ thể, ví dụ dãy một, hai, ba, và cứ thế. Kiểm số hạng đầu: một cộng không bằng một, đúng với vector không. Một cộng trừ một bằng không, đúng với vector đối. Một nhân một bằng một, đúng với tiên đề tám. Nếu ba phép thử này đúng thì vector không, vector đối em viết ra là đúng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt dạng 1", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Dạng 1 — tóm tắt</span>① Hai phép toán <b>đóng</b>. ② (V1)–(V8) tại từng số hạng/điểm. ③ $O=(0,0,\dots)$, $-u=(-u_n)$. ④ Cách nhanh: $S=F(\mathbb N,\mathbb R)$.</div>`,
            say: "Tổng kết dạng một. Một: kiểm hai phép toán đóng. Hai: kiểm tám tiên đề tại từng số hạng, quy về tính chất của số thực. Ba: vector không là dãy không, vector đối của u là dãy trừ u n. Bốn: cách nhanh là nhận ra tập dãy số chính là không gian hàm từ N vào R. Và nhớ rằng khi phép toán bị đổi, hãy thử số cụ thể để tìm tiên đề hỏng." },
          { html: R`<div class="chips"><span class="chip c1">→ Bài 4: tập con (e4)</span><span class="chip c2">→ Bài 1: hàm số (e1)</span><span class="chip c3">→ Bài 18: ma trận (e18)</span></div>`,
            say: "Dạng một sẽ quay lại trong ba bài sau. Bài bốn dùng đúng ví dụ này làm phần mở đầu rồi hỏi tập con. Bài một làm với hàm số. Bài mười tám làm với ma trận và tìm thêm cơ sở. Em xem tiếp ba video đó, và nhớ rằng phần viết đủ tám tiên đề em đã gặp ở đây rồi. Chúc em học tốt." }
        ]}
      ]}
    ]
  };
})();
