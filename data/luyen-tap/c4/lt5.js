/* Video giải bài — Chương 4, lt5: Nhận xét mục 1.5 — Lý thuyết (song ánh tuyến tính thì ánh xạ ngược tuyến tính) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/lt5"] = {
    id: "g-lt5", title: "Lý thuyết — Song ánh tuyến tính thì ánh xạ ngược cũng tuyến tính", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Nhận xét mục 1.5</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh: nếu $f:V\to V'$ là <b>song ánh</b> và <b>tuyến tính</b> thì $f^{-1}$ cũng tuyến tính.</div>`,
            say: "Chào em. Hôm nay chúng ta chứng minh một nhận xét ngắn nhưng rất đẹp ở mục một chấm năm của giáo trình: nếu f từ V vào V phẩy là song ánh và tuyến tính thì ánh xạ ngược f mũ trừ một cũng tuyến tính. Bài chỉ có ba dòng, nhưng thầy sẽ đi thật chậm để em hiểu vì sao từng dòng đúng, và biết cách trình bày gọn nhất mà vẫn đủ điểm." },
          { html: R`<div class="chips"><span class="chip c1">Giả thiết: $f$ song ánh</span><span class="chip c2">Giả thiết: $f$ tuyến tính</span><span class="chip c3">Cần chứng minh: $f^{-1}$ tuyến tính</span></div>`,
            say: "Gạch chân dữ kiện. Giả thiết thứ nhất: f là song ánh, tức vừa đơn ánh vừa toàn ánh, nhờ đó mới có ánh xạ ngược f mũ trừ một xác định trên toàn V phẩy. Giả thiết thứ hai: f tuyến tính. Cần chứng minh: f mũ trừ một cũng tuyến tính, nghĩa là thỏa định nghĩa ở mục một chấm một, nhưng áp dụng cho ánh xạ đi từ V phẩy về V." },
          { html: R`<div class="box ex"><span class="lbl">Cần chứng minh (L) cho $f^{-1}$</span>Với mọi $x',y'\in V'$, $\alpha,\beta\in K$: $$f^{-1}(\alpha x'+\beta y')=\alpha f^{-1}(x')+\beta f^{-1}(y').$$</div>`,
            say: "Cụ thể, ta phải chứng minh: với mọi x phẩy, y phẩy thuộc V phẩy và mọi alpha, beta thuộc K, f mũ trừ một của alpha x phẩy cộng beta y phẩy bằng alpha nhân f mũ trừ một của x phẩy, cộng beta nhân f mũ trừ một của y phẩy. Chú ý: biến ở đây nằm trong V phẩy, không phải V, vì f mũ trừ một đi từ V phẩy sang V." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 12 — đẳng cấu", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 12 — Đẳng cấu</span>Liên quan định nghĩa 1.5: $f$ là <b>đẳng cấu</b> nếu $f$ song ánh và $f,f^{-1}$ tuyến tính. Nhận xét này cho biết: chỉ cần <b>song ánh + $f$ tuyến tính</b>.</div>`,
            say: "Bài này thuộc dạng đẳng cấu. Ở định nghĩa một chấm năm, f gọi là đẳng cấu nếu f song ánh, f tuyến tính và f mũ trừ một cũng tuyến tính. Nhận xét ta chứng minh hôm nay nói rằng điều kiện cuối cùng là thừa: chỉ cần f song ánh và tuyến tính thì f mũ trừ một tự động tuyến tính. Nhờ vậy khi kiểm tra đẳng cấu, ta bớt được một việc." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: đặt $x=f^{-1}(x')$</span><span class="chip c2">Cách 2: dùng đơn ánh</span></div><div class="callout">Hai cách đều ≈ 3 dòng. Cách 1 gần giáo trình hơn.</div>`,
            say: "Bài có hai cách. Cách một: đặt x bằng f mũ trừ một của x phẩy, tính f của alpha x cộng beta y rồi áp dụng f mũ trừ một hai vế. Cách hai: muốn chứng minh hai vectơ u và v bằng nhau, ta chứng minh f của u bằng f của v, rồi dùng tính đơn ánh của f. Cả hai cách đều ngắn, và cuối video thầy sẽ nói nên chọn cách nào." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho hai cách", scenes: [
        { title: "Ánh xạ ngược và ánh xạ tuyến tính", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 — song ánh và ánh xạ ngược</span>$f$ song ánh ⇔ với mỗi $x'\in V'$ có <b>đúng một</b> $x\in V$ sao cho $f(x)=x'$ (toàn ánh: có; đơn ánh: duy nhất). Khi đó $f^{-1}(x')=x$.</div>`,
            say: "Lý thuyết thứ nhất, chương không về ánh xạ. f là song ánh nghĩa là với mỗi x phẩy thuộc V phẩy, tồn tại đúng một x thuộc V thỏa f của x bằng x phẩy. Tồn tại là nhờ toàn ánh, duy nhất là nhờ đơn ánh. Khi đó ta định nghĩa f mũ trừ một của x phẩy bằng chính x đó. Như vậy f mũ trừ một xác định trên toàn V phẩy." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 — hai đẳng thức</span>$$f\big(f^{-1}(x')\big)=x'\quad(x'\in V'),\qquad f^{-1}\big(f(x)\big)=x\quad(x\in V).$$</div>`,
            say: "Lý thuyết thứ hai: hai đẳng thức của ánh xạ ngược. Một: f của f mũ trừ một của x phẩy bằng x phẩy với mọi x phẩy thuộc V phẩy. Hai: f mũ trừ một của f của x bằng x với mọi x thuộc V. Nói gọn, f và f mũ trừ một triệt tiêu nhau theo cả hai thứ tự. Cả hai cách giải đều dùng hai đẳng thức này." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §1.1 — tuyến tính</span>$f$ tuyến tính: $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)$ với mọi $x,y\in V$, $\alpha,\beta\in K$.</div>`,
            say: "Lý thuyết thứ ba, chương bốn mục một chấm một: f tuyến tính nghĩa là f của alpha x cộng beta y bằng alpha f của x cộng beta f của y, với mọi x, y thuộc V và mọi alpha, beta thuộc K. Đây là giả thiết ta được dùng, đồng thời là mẫu để viết điều phải chứng minh cho f mũ trừ một." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ để hình dung</span>$f(x,y)=(x+y,\ y)$ song ánh, tuyến tính. $f^{-1}(u,v)=(u-v,\ v)$ — cũng có dạng bậc nhất, nên tuyến tính ✔. Ma trận: $\begin{pmatrix}1&1\\0&1\end{pmatrix}^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$.</div>`,
            say: "Một ví dụ để hình dung. Lấy f của x, y bằng x cộng y, phẩy, y. Đây là song ánh và tuyến tính, ma trận là một, một, không, một. Ánh xạ ngược là f mũ trừ một của u, v bằng u trừ v, phẩy, v, cũng là bậc nhất, nên cũng tuyến tính; ma trận của nó là một, trừ một, không, một, đúng là nghịch đảo của ma trận trên. Bài hôm nay là cách chứng minh tổng quát cho mọi không gian, kể cả vô hạn chiều." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Đặt x = f⁻¹(x′), y = f⁻¹(y′)", title: "Tính f của vế phải rồi áp f⁻¹ (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $x=f^{-1}(x')$, $y=f^{-1}(y')$. Tính $f(\alpha x+\beta y)$ rồi áp dụng $f^{-1}$ hai vế.</div>`,
            say: "Cách một. Em hãy dừng video, thử làm theo gợi ý: đặt x bằng f mũ trừ một của x phẩy, y bằng f mũ trừ một của y phẩy; tính f của alpha x cộng beta y; rồi áp dụng f mũ trừ một vào hai vế. Chỉ cần ba dòng, em thử viết trong hai phút nhé.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>Lấy $x',y'\in V'$, $\alpha,\beta\in K$ bất kỳ. Đặt $x=f^{-1}(x')$, $y=f^{-1}(y')$.</span></div><div class="callout">Hai vectơ $x,y\in V$ tồn tại vì $f^{-1}$ xác định trên mọi $V'$ ($f$ toàn ánh).</div>`,
            say: "Bước một. Lấy x phẩy, y phẩy thuộc V phẩy và alpha, beta thuộc K bất kỳ. Đặt x bằng f mũ trừ một của x phẩy và y bằng f mũ trừ một của y phẩy. Hai vectơ x, y này thuộc V và tồn tại, vì f mũ trừ một xác định trên toàn V phẩy, nhờ f toàn ánh." },
          { html: R`<div class="step"><b class="n">B2</b><span>Theo định nghĩa ánh xạ ngược: $f(x)=x'$ và $f(y)=y'$.</span></div>`,
            say: "Bước hai. Theo định nghĩa ánh xạ ngược, x bằng f mũ trừ một của x phẩy nghĩa là f của x bằng x phẩy. Tương tự f của y bằng y phẩy. Hai đẳng thức này là chiếc cầu nối giữa hai vế của bài: chúng cho phép ta chuyển từ x, y về x phẩy, y phẩy." },
          { html: R`<div class="step"><b class="n">B3</b><span>Vì $f$ tuyến tính:</span></div>$$f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)=\alpha x'+\beta y'.$$`,
            say: "Bước ba. Vì f tuyến tính, f của alpha x cộng beta y bằng alpha f của x cộng beta f của y. Thay f của x bằng x phẩy, f của y bằng y phẩy, ta được alpha x phẩy cộng beta y phẩy. Đây là bước duy nhất dùng giả thiết f tuyến tính." },
          { html: R`<div class="step"><b class="n">B4</b><span>Áp dụng $f^{-1}$ cho hai vế: $f^{-1}\big(f(\alpha x+\beta y)\big)=f^{-1}(\alpha x'+\beta y')$.</span></div><div class="callout">Vế trái bằng $\alpha x+\beta y$ vì $f^{-1}\circ f=\mathrm{id}_V$.</div>`,
            say: "Bước bốn. Áp dụng f mũ trừ một cho cả hai vế của đẳng thức ở bước ba. Vế trái là f mũ trừ một của f của alpha x cộng beta y, và theo đẳng thức f mũ trừ một hợp với f là ánh xạ đồng nhất của V, nó bằng alpha x cộng beta y. Vế phải là f mũ trừ một của alpha x phẩy cộng beta y phẩy." },
          { html: R`$$\alpha x+\beta y=f^{-1}(\alpha x'+\beta y')$$`,
            say: "Vậy ta thu được: alpha x cộng beta y bằng f mũ trừ một của alpha x phẩy cộng beta y phẩy. Đây là đẳng thức gần đích, vì vế trái đã có dạng tổ hợp tuyến tính. Chỉ còn việc thay lại x và y bằng định nghĩa ban đầu của chúng." },
          { html: R`<div class="step"><b class="n">B5</b><span>Thay $x=f^{-1}(x')$, $y=f^{-1}(y')$:</span></div>$$f^{-1}(\alpha x'+\beta y')=\alpha f^{-1}(x')+\beta f^{-1}(y').$$<div class="ans-line">Vậy $f^{-1}$ thỏa (L): $f^{-1}$ tuyến tính. $\square$</div>`,
            say: "Bước năm. Thay x bằng f mũ trừ một của x phẩy và y bằng f mũ trừ một của y phẩy, ta được f mũ trừ một của alpha x phẩy cộng beta y phẩy bằng alpha nhân f mũ trừ một của x phẩy cộng beta nhân f mũ trừ một của y phẩy. Điều này đúng với mọi x phẩy, y phẩy, alpha, beta, nên f mũ trừ một là ánh xạ tuyến tính. Xong." },
          { html: R`<div class="box sum"><span class="lbl">Bản chép mẫu (Cách 1)</span>Đặt $x=f^{-1}(x')$, $y=f^{-1}(y')$ ⇒ $f(x)=x'$, $f(y)=y'$. Do $f$ tuyến tính: $f(\alpha x+\beta y)=\alpha x'+\beta y'$. Áp $f^{-1}$: $\alpha x+\beta y=f^{-1}(\alpha x'+\beta y')$, tức $f^{-1}(\alpha x'+\beta y')=\alpha f^{-1}(x')+\beta f^{-1}(y')$. $\square$</div>`,
            say: "Đây là bản chép mẫu của Cách một, em có thể viết nguyên như vậy vào bài thi. Đặt x và y, suy ra f của x bằng x phẩy, f của y bằng y phẩy. Do f tuyến tính, f của alpha x cộng beta y bằng alpha x phẩy cộng beta y phẩy. Áp dụng f mũ trừ một, được alpha x cộng beta y bằng f mũ trừ một của alpha x phẩy cộng beta y phẩy, tức là điều cần chứng minh." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Dùng tính đơn ánh", title: "Chứng minh f của hai vế bằng nhau (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đặt $u=f^{-1}(\alpha x'+\beta y')$, $v=\alpha f^{-1}(x')+\beta f^{-1}(y')$. Chứng minh $f(u)=f(v)$ rồi kết luận $u=v$.</div>`,
            say: "Cách hai dùng một mẹo chung rất hay: muốn chứng minh hai vectơ u và v bằng nhau, mà có ánh xạ đơn ánh f, thì chỉ cần chứng minh f của u bằng f của v. Em hãy dừng video, thử tính f của u và f của v rồi kết luận.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>Đặt $u=f^{-1}(\alpha x'+\beta y')$ (vế trái) và $v=\alpha f^{-1}(x')+\beta f^{-1}(y')$ (vế phải). Cần chứng minh $u=v$.</span></div>`,
            say: "Bước một. Đặt u là vế trái của điều cần chứng minh: f mũ trừ một của alpha x phẩy cộng beta y phẩy. Đặt v là vế phải: alpha nhân f mũ trừ một của x phẩy, cộng beta nhân f mũ trừ một của y phẩy. Mục tiêu là chứng minh u bằng v. Cả hai vectơ này đều thuộc V." },
          { html: R`<div class="step"><b class="n">B2</b><span>$f(u)=f\big(f^{-1}(\alpha x'+\beta y')\big)=\alpha x'+\beta y'$ (vì $f\circ f^{-1}=\mathrm{id}_{V'}$).</span></div>`,
            say: "Bước hai. Tính f của u. Đó là f của f mũ trừ một của alpha x phẩy cộng beta y phẩy. Vì f hợp với f mũ trừ một là ánh xạ đồng nhất của V phẩy, kết quả bằng alpha x phẩy cộng beta y phẩy." },
          { html: R`<div class="step"><b class="n">B3</b><span>$f(v)=\alpha f\big(f^{-1}(x')\big)+\beta f\big(f^{-1}(y')\big)=\alpha x'+\beta y'$ (vì $f$ tuyến tính, rồi $f\circ f^{-1}=\mathrm{id}$).</span></div>`,
            say: "Bước ba. Tính f của v. Vì f tuyến tính, f của v bằng alpha nhân f của f mũ trừ một của x phẩy, cộng beta nhân f của f mũ trừ một của y phẩy. Lại dùng f hợp với f mũ trừ một là ánh xạ đồng nhất: f của f mũ trừ một của x phẩy bằng x phẩy, tương tự cho y phẩy. Ta được alpha x phẩy cộng beta y phẩy." },
          { html: R`<div class="step"><b class="n">B4</b><span>$f(u)=f(v)$ và $f$ <b>đơn ánh</b> ⇒ $u=v$.</span></div><div class="ans-line">$f^{-1}(\alpha x'+\beta y')=\alpha f^{-1}(x')+\beta f^{-1}(y')$ ⇒ $f^{-1}$ tuyến tính. $\square$</div>`,
            say: "Bước bốn. Vậy f của u bằng f của v. Vì f là song ánh nên đặc biệt đơn ánh: hai vectơ có cùng ảnh thì bằng nhau. Suy ra u bằng v, tức f mũ trừ một của alpha x phẩy cộng beta y phẩy bằng alpha f mũ trừ một của x phẩy cộng beta f mũ trừ một của y phẩy. Vậy f mũ trừ một tuyến tính." },
          { html: R`<div class="callout">💡 Cách 2 dùng cả <b>hai</b> giả thiết rõ ràng: tuyến tính (bước 3) và đơn ánh (bước 4) — và $f\circ f^{-1}=\mathrm{id}$ ở cả hai bước.</div>`,
            say: "Nhận xét: Cách hai dùng cả hai giả thiết rất rõ ràng, giả thiết tuyến tính ở bước ba và giả thiết đơn ánh ở bước bốn. Còn Cách một dùng tuyến tính ở bước ba và dùng f mũ trừ một hợp với f ở bước bốn, tức cũng dùng tính đơn ánh một cách ngầm. Hai cách thực chất là hai cách viết của cùng một ý tưởng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Đặt $x=f^{-1}(x')$</td><td>Ch. IV §1.5, Ch. 0</td><td>≈ 2 phút</td><td>Gần giáo trình</td></tr><tr><td>2. Đơn ánh</td><td>Ch. 0 ánh xạ</td><td>≈ 2 phút</td><td>Mẹo chung “$u=v$”</td></tr></table>`,
            say: "Bảng so sánh. Cách một: dùng mục một chấm năm và đẳng thức ánh xạ ngược ở chương không, khoảng hai phút, gần với lời giải trong giáo trình. Cách hai: dùng tính đơn ánh của f ở chương không, cũng khoảng hai phút, là mẹo chung để chứng minh hai vectơ bằng nhau. Hai cách chênh lệch thời gian không đáng kể." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Cách nào cũng 3–4 dòng; chọn <b>Cách 1</b> vì gần giáo trình hơn, người chấm đối chiếu dễ. Gọn mà đủ điểm: <b>đặt $x,y$ → tính $f(\alpha x+\beta y)$ → áp $f^{-1}$</b>.</div>`,
            say: "Cho bài này: cách nào cũng chỉ ba đến bốn dòng, thầy khuyên em chọn Cách một vì gần với lời giải mẫu của giáo trình, người chấm dễ đối chiếu. Công thức nhớ nhanh: đặt x, y; tính f của alpha x cộng beta y; áp dụng f mũ trừ một. Em chỉ cần nhớ ba động từ đó là viết lại được cả bài." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Chứng minh $u=v$ mà có ánh xạ <b>đơn ánh</b> $f$ ⇒ chứng minh $f(u)=f(v)$.<br>② Muốn kiểm tra tính chất của $f^{-1}$ ⇒ <b>đặt $x=f^{-1}(x')$</b> để chuyển về $f$.<br>③ Đẳng cấu = song ánh + tuyến tính (không cần kiểm $f^{-1}$).</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: muốn chứng minh hai vectơ bằng nhau mà có ánh xạ đơn ánh f thì chứng minh ảnh của chúng bằng nhau. Hai: muốn kiểm tra tính chất của f mũ trừ một thì đặt x bằng f mũ trừ một của x phẩy để chuyển bài toán về f. Ba: đẳng cấu chỉ cần song ánh và tuyến tính, không cần kiểm lại f mũ trừ một." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo chung</span>Muốn chứng minh $u=v$ mà có $f$ đơn ánh: chứng minh $f(u)=f(v)$. Dùng cho mọi bài “ánh xạ ngược”, “tính duy nhất”.</div>`,
            say: "Mẹo chung đáng nhớ. Muốn chứng minh u bằng v mà có sẵn ánh xạ đơn ánh f, em chỉ cần chứng minh f của u bằng f của v. Mẹo này dùng cho rất nhiều bài khác: chứng minh ánh xạ ngược có tính chất nào đó, chứng minh tính duy nhất, hay chứng minh hai ánh xạ bằng nhau." },
          { html: R`<div class="box"><span class="lbl">Thử trên ví dụ cụ thể (15 giây)</span>$f(x,y)=(x+y,y)$, $f^{-1}(u,v)=(u-v,v)$. Với $\alpha=2,\beta=1$, $x'=(1,0)$, $y'=(0,1)$:<br>$f^{-1}(2x'+y')=f^{-1}(2,1)=(1,1)$; $2f^{-1}(1,0)+f^{-1}(0,1)=2(1,0)+(-1,1)=(1,1)$ ✔</div>`,
            say: "Em có thể thử bằng ví dụ cụ thể để tin vào kết quả. Lấy f của x, y bằng x cộng y, phẩy, y, và f mũ trừ một của u, v bằng u trừ v, phẩy, v. Chọn alpha bằng hai, beta bằng một, x phẩy bằng một, không, y phẩy bằng không, một. Vế trái: f mũ trừ một của hai, một bằng một, một. Vế phải: hai nhân một, không, cộng trừ một, một, cũng bằng một, một. Hai vế trùng nhau." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — thiếu điều kiện song ánh</span>Chỉ cần $f$ <b>đơn ánh</b> thì không có $f^{-1}$ trên cả $V'$. Phải nói rõ $f^{-1}:V'\to V$ xác định vì $f$ song ánh.</div>`,
            say: "Bẫy thứ nhất: quên nói vì sao f mũ trừ một xác định. Nếu f chỉ đơn ánh mà không toàn ánh thì f mũ trừ một chỉ xác định trên ảnh của f chứ không trên cả V phẩy. Vì vậy ở bước một, em nên viết rõ: f song ánh nên tồn tại ánh xạ ngược từ V phẩy vào V, và x, y tồn tại." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — nhầm không gian</span>$x',y'\in V'$ còn $x,y\in V$. Đừng viết $f^{-1}(\alpha x+\beta y)$ với $x,y\in V$ — vô nghĩa.<br>Đừng chỉ <b>kiểm một cặp số</b> cụ thể rồi kết luận: phải với $x',y',\alpha,\beta$ <b>tùy ý</b>.</div>`,
            say: "Bẫy thứ hai: nhầm không gian. Các vectơ x phẩy, y phẩy thuộc V phẩy, còn x, y thuộc V. Viết f mũ trừ một của alpha x cộng beta y với x, y thuộc V là vô nghĩa. Ngoài ra, ví dụ bằng số chỉ để thử, không thay thế chứng minh: lập luận phải đúng với mọi x phẩy, y phẩy, alpha, beta tùy ý." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Nhận xét mục 1.5", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>$f:V\to V'$ song ánh + tuyến tính ⇒ $f^{-1}$ <b>tuyến tính</b> ⇒ $f$ là đẳng cấu.</li><li>Cách 1: đặt $x=f^{-1}(x')$, tính $f(\alpha x+\beta y)=\alpha x'+\beta y'$, áp $f^{-1}$.</li><li>Cách 2: $f(u)=f(v)$ và $f$ đơn ánh ⇒ $u=v$.</li></ul></div>`,
            say: "Tóm tắt. Nếu f từ V vào V phẩy là song ánh và tuyến tính thì f mũ trừ một cũng tuyến tính, và do đó f là đẳng cấu. Cách một: đặt x bằng f mũ trừ một của x phẩy, tính f của alpha x cộng beta y bằng alpha x phẩy cộng beta y phẩy, rồi áp dụng f mũ trừ một. Cách hai: chứng minh f của hai vế bằng nhau rồi dùng tính đơn ánh." },
          { html: R`<div class="callout">🎯 Đề thi: viết <b>Cách 1</b> trong 3–4 dòng, nhớ ba động từ “<b>đặt – tính – áp dụng $f^{-1}$</b>” và nói rõ $x',y'\in V'$ tùy ý.</div>`,
            say: "Chiến lược cho đề thi: viết Cách một trong ba đến bốn dòng, nhớ ba động từ đặt, tính, áp dụng f mũ trừ một, và nói rõ x phẩy, y phẩy thuộc V phẩy tùy ý. Chúc em làm bài tốt, hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
