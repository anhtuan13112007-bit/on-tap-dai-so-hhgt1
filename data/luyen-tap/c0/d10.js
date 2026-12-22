/* Video giải bài — Chương 0, d10: Dạng 10 — Giải phương trình bậc 3, bậc 4 (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d10"] = {
    id: "g-d10", title: "Dạng 10 — Giải phương trình bậc ba, bậc bốn: hiểu công thức Cardano từ gốc", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 10 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Giải $x^3+45x-98=0$ bằng công thức Cardano.</div>`,
            say: "Chào em. Đây là video về dạng mười của chương không: giải phương trình bậc ba và bậc bốn. Ví dụ mẫu là phương trình x lập phương cộng bốn mươi lăm x trừ chín mươi tám bằng không, và đề yêu cầu giải bằng công thức Cardano. Thầy sẽ đi thật chậm để em hiểu vì sao công thức đó đúng, chứ không chỉ học thuộc." },
          { html: R`<div class="chips"><span class="chip c1">Bậc 3, hệ số thực</span><span class="chip c2">Khuyết $x^2$</span><span class="chip c3">“bằng Cardano”</span></div><div class="callout">Giải trên $\mathbb C$ ⇒ phải đủ <b>ba</b> nghiệm (kể cả nghiệm phức).</div>`,
            say: "Thầy gạch chân ba điều. Một: phương trình bậc ba, hệ số thực. Hai: nó khuyết số hạng x bình phương, nên dùng Cardano được ngay, không cần đổi biến. Ba: đề ghi rõ bằng Cardano, nên bài làm phải trình bày đúng công thức đó. Và giải trên trường số phức thì phải đủ ba nghiệm, không được dừng ở nghiệm thực." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Cả dạng 10 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10 — nhận ra khi</span>Đề yêu cầu giải phương trình bậc $3$ hoặc bậc $4$ trên $\mathbb C$.</div><div class="step"><b class="n">1</b><span>Thử nghiệm hữu tỉ trước.</span></div><div class="step"><b class="n">2</b><span>Có nghiệm ⇒ chia Horner, hạ bậc.</span></div><div class="step"><b class="n">3</b><span>Không đẹp ⇒ bậc 3: Cardano; bậc 4: tách 2 tam thức.</span></div>`,
            say: "Nhận diện cả dạng. Cứ thấy giải phương trình bậc ba hoặc bậc bốn trên trường số phức là dạng mười. Quy trình chung có ba bước. Bước một, thử nghiệm hữu tỉ trước. Bước hai, nếu tìm được một nghiệm thì chia Horner để hạ bậc. Bước ba, không có nghiệm đẹp thì bậc ba dùng Cardano, còn bậc bốn thì tìm cách tách thành tích hai tam thức." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: thử nghiệm nguyên + Horner — §3.8, §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: Cardano — §3.8, §2.5</span></div><div class="chips"><span class="chip c3">Cách 3: hằng đẳng thức $x^3+a^3+b^3-3abx$</span></div>`,
            say: "Với ví dụ này có ba cách. Cách một, thử nghiệm nguyên rồi chia Horner, nhanh nhất. Cách hai, công thức Cardano, đúng như đề yêu cầu, và là trọng tâm của video. Cách ba, dùng một hằng đẳng thức ba biến, thực ra chính là Cardano viết theo kiểu khác. Cả ba đều dùng kiến thức chương không, mục ba chấm tám." }
        ]}
      ]},

      /* ================= LÝ THUYẾT: NGHIỆM HỮU TỈ ================= */
      { sec: "Lý thuyết cần dùng", title: "Nghiệm hữu tỉ và ý tưởng Cardano", scenes: [
        { title: "Nghiệm hữu tỉ, Horner, đổi biến", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">§3.8 — nghiệm hữu tỉ</span>Hệ số nguyên, hệ số cao nhất $1$ ⇒ nghiệm nguyên (nếu có) là <b>ước của hệ số tự do</b>.</div><div class="box thm"><span class="lbl">§3.5 — Bézout</span>$P(c)=0\iff(x-c)$ chia hết $P$.</div>`,
            say: "Lý thuyết cho cách một. Mục ba chấm tám: đa thức hệ số nguyên, hệ số cao nhất bằng một, thì nghiệm nguyên, nếu có, phải là ước của hệ số tự do. Mục ba chấm năm, định lý Bézout: c là nghiệm khi và chỉ khi x trừ c chia hết đa thức. Vậy có một nghiệm là hạ được bậc, và chia bằng sơ đồ Horner rất nhanh." },
          { html: R`<div class="box def"><span class="lbl">§3.8 — bước chuẩn bị</span>$ax^3+bx^2+cx+d=0$: chia cho $a$, đặt $x=X-\dfrac{b}{3a}$ ⇒</div>$$X^3+pX+q=0$$<div class="callout">Ví dụ của ta đã khuyết $x^2$: $p=45$, $q=-98$.</div>`,
            say: "Lý thuyết cho cách hai. Phương trình bậc ba tổng quát được chia cho hệ số a, rồi đổi biến x bằng X trừ b chia ba a. Phép đổi biến này làm mất số hạng bình phương, đưa về dạng X lập phương cộng p X cộng q bằng không. Ví dụ của ta vốn đã ở dạng đó, với p bằng bốn mươi lăm và q bằng trừ chín mươi tám." }
        ]},
        { title: "Vì sao đặt x = u + v", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu hỏi</span>Vì sao lại đặt một ẩn thành <b>hai</b> ẩn $x=u+v$?</div>$$(u+v)^3=u^3+v^3+3uv(u+v)$$`,
            say: "Vì sao lại đặt x bằng u cộng v, tức biến một ẩn thành hai ẩn? Lý do nằm ở hằng đẳng thức: u cộng v tất cả lập phương bằng u lập phương cộng v lập phương cộng ba u v nhân u cộng v. Để ý thấy số hạng cuối lại chứa đúng u cộng v, tức là chính x. Đó là chỗ để ghép với số hạng p x trong phương trình." },
          { html: R`<div class="step"><b class="n">1</b><span>Thay $x=u+v$ vào $x^3+px+q$:</span></div>$$u^3+v^3+q+(3uv+p)x=0$$`,
            say: "Thay x bằng u cộng v vào phương trình. Số hạng x lập phương thành u lập phương cộng v lập phương cộng ba u v x. Cộng thêm p x và q. Gom các số hạng chứa x lại: u lập phương cộng v lập phương cộng q, cộng ba u v cộng p nhân x, bằng không. Đây là một phương trình có hai ẩn u và v, nên ta được quyền đặt thêm một điều kiện." },
          { html: R`<div class="box thm"><span class="lbl">Điều kiện khéo chọn</span>$uv=-\dfrac p3$, tức $3uv+p=0$: số hạng chứa $x$ biến mất.</div>$$u^3+v^3=-q$$$$u^3v^3=-\dfrac{p^3}{27}$$`,
            say: "Điều kiện khéo nhất là chọn u v bằng trừ p chia ba. Khi đó ba u v cộng p bằng không, số hạng chứa x biến mất hoàn toàn. Còn lại u lập phương cộng v lập phương bằng trừ q. Lại lập phương điều kiện u v, được u lập phương nhân v lập phương bằng trừ p lập phương chia hai mươi bảy. Ta biết cả tổng và tích của u lập phương, v lập phương." },
          { html: R`<div class="box q"><span class="lbl">Thắc mắc</span>Ép thêm điều kiện thì có mất nghiệm không?</div><div class="callout">Không. Với mỗi $x$, hệ $u+v=x$, $uv=-\frac p3$ là $s^2-xs-\frac p3=0$: trên $\mathbb C$ luôn giải được.</div>`,
            say: "Em có thể hỏi: ép thêm điều kiện u v như vậy có làm mất nghiệm không? Không. Lấy bất kỳ số x nào, ta muốn tìm u và v có tổng x và tích trừ p chia ba. Hai số đó là nghiệm của phương trình bậc hai s bình phương trừ x s trừ p chia ba bằng không, và trên trường số phức phương trình bậc hai luôn giải được. Vậy mọi x đều biểu diễn được." },
          { html: R`<div class="box thm"><span class="lbl">Viète §3.6</span>$u^3,v^3$ là hai nghiệm của</div>$$t^2+qt-\dfrac{p^3}{27}=0$$$$t=-\dfrac q2\pm\sqrt{\dfrac{q^2}4+\dfrac{p^3}{27}}$$`,
            say: "Biết tổng bằng trừ q và tích bằng trừ p lập phương chia hai mươi bảy, theo định lý Viète, u lập phương và v lập phương là hai nghiệm của phương trình bậc hai t bình cộng q t trừ p lập phương chia hai mươi bảy bằng không. Giải ra: t bằng trừ q chia hai cộng trừ căn của q bình chia bốn cộng p lập phương chia hai mươi bảy." }
        ]},
        { title: "Hai nghiệm phức còn lại", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">§2.5 — căn bậc ba của 1</span>$1,\ j,\ j^2$ với $j=-\frac12+i\frac{\sqrt3}2$</div><div class="callout">Căn bậc ba của $A$: nếu $u_0^3=A$ thì còn $ju_0$, $j^2u_0$.</div>`,
            say: "Mỗi số phức khác không đều có đúng ba căn bậc ba, mục hai chấm năm. Căn bậc ba của một gồm một, j và j bình phương, trong đó j bằng trừ một phần hai cộng i căn ba chia hai. Giả sử đã biết một căn bậc ba của A, ta gọi nó là u gốc, thì hai căn còn lại là j nhân u gốc và j bình phương nhân u gốc. Với v cũng làm tương tự." },
          { html: R`<div class="box warn"><span class="lbl">Ghép cặp</span>$3\times3=9$ cặp $(u,v)$, nhưng chỉ $3$ cặp thỏa $uv=-\frac p3$:</div>$$u_0+v_0$$$$ju_0+j^2v_0$$$$j^2u_0+jv_0$$`,
            say: "Có ba giá trị của u và ba giá trị của v, tức chín cặp, nhưng chỉ đúng ba cặp thỏa mãn u v bằng trừ p chia ba. Nếu u được nhân thêm j thì v phải nhân thêm j bình phương, vì j lập phương bằng một. Gọi cặp gốc là u và v, thì ba nghiệm là u cộng v, j u cộng j bình phương v, và j bình phương u cộng j v." },
          { html: R`<div class="box sum"><span class="lbl">Công thức gọn</span>Với $u_0,v_0$ thực:</div>$$x_{2,3}=-\dfrac{u_0+v_0}{2}\pm i\dfrac{\sqrt3}{2}(u_0-v_0)$$`,
            say: "Thay j và j bình phương vào rồi gom phần thực, phần ảo, ta được công thức gọn cho hai nghiệm còn lại. Lấy tổng của cặp gốc đổi dấu rồi chia hai, sau đó cộng trừ i căn ba chia hai nhân hiệu u trừ v. Công thức này rất đáng nhớ khi cặp gốc là hai số thực, vì không phải khai triển j nữa." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Thử nghiệm nguyên + Horner", title: "Cách nhanh nhất (≈ 1,5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Liệt kê ước của $98$, thử, rồi chia Horner.</div>`,
            say: "Cách một: thử nghiệm nguyên rồi chia Horner. Em hãy dừng video và thử làm theo cách này trước. Liệt kê các ước của chín mươi tám, chọn số để thử. Khi tìm được nghiệm thì chia Horner để còn phương trình bậc hai. Xong em bấm tiếp.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Ước của $98$: $\pm1,\pm2,\pm7$, $\pm14,\pm49,\pm98$.</span></div><div class="step"><b class="n">2</b><span>$x=2$: $8+90-98=0$ ✔</span></div>`,
            say: "Các ước của chín mươi tám là một, hai, bảy, mười bốn, bốn mươi chín, chín mươi tám, kèm dấu cộng trừ. Đa thức này luôn tăng và tại không thì âm, nên nghiệm thực phải dương. Thử x bằng một được trừ năm mươi hai. Thử x bằng hai: tám cộng chín mươi trừ chín mươi tám bằng không. Vậy hai là nghiệm." },
          { html: R`<div class="step"><b class="n">3</b><span>Horner với $c=2$, hệ số $1,0,45,-98$:</span></div><div class="box ex"><span class="lbl">Dòng kết quả</span>$1,\ 2,\ 49,\ 0$ (số cuối là dư)</div><div class="callout">$(x-2)(x^2+2x+49)=0$</div>`,
            say: "Chia Horner với c bằng hai, nhớ hệ số của x bình phương bằng không. Hạ một. Hai nhân một cộng không bằng hai. Hai nhân hai cộng bốn mươi lăm bằng bốn mươi chín. Hai nhân bốn mươi chín trừ chín mươi tám bằng không, đó là dư. Vậy đa thức bằng x trừ hai nhân x bình cộng hai x cộng bốn mươi chín." },
          { html: R`<div class="step"><b class="n">4</b><span>$x^2+2x+49=0$: $\Delta'=-48$</span></div>$$x=-1\pm4\sqrt3\,i$$`,
            say: "Giải tam thức: delta phẩy bằng một trừ bốn mươi chín, bằng trừ bốn mươi tám. Căn bậc hai của trừ bốn mươi tám là bốn căn ba nhân i. Vậy hai nghiệm là trừ một cộng trừ bốn căn ba i. Tổng cộng có ba nghiệm: hai, và trừ một cộng trừ bốn căn ba i. Đây là đáp số chuẩn để đối chiếu với cách Cardano." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Cardano", title: "Trình bày đúng theo yêu cầu đề (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Xác định $p,q$; tính $\frac{q^2}4+\frac{p^3}{27}$; tìm $u^3,v^3$; chọn $u,v$ sao cho $uv=-\frac p3$.</div>`,
            say: "Cách hai: công thức Cardano, đây là trọng tâm. Em hãy dừng video và thử làm theo cách này trước. Đọc p và q, tính biểu thức dưới căn, tìm u lập phương và v lập phương, khai căn bậc ba rồi nhớ kiểm tra tích u v. Cuối cùng tìm đủ ba nghiệm.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>$x^3+45x-98=0$ ⇒ $p=45$, $q=-98$.</span></div><div class="step"><b class="n">2</b><span>Đặt $x=u+v$ với $uv=-\frac p3=-15$.</span></div>`,
            say: "Bước một: đối chiếu với dạng x lập phương cộng p x cộng q, được p bằng bốn mươi lăm và q bằng trừ chín mươi tám, nhớ lấy cả dấu trừ. Bước hai: đặt x bằng u cộng v, và chọn thêm điều kiện u v bằng trừ p chia ba, tức trừ bốn mươi lăm chia ba bằng trừ mười lăm." },
          { html: R`<div class="step"><b class="n">3</b><span>$\dfrac{q^2}4=\dfrac{9604}4=2401$</span></div><div class="step"><b class="n">4</b><span>$\dfrac{p^3}{27}=15^3=3375$</span></div>`,
            say: "Bước ba: q bình phương bằng chín mươi tám bình phương, bằng chín nghìn sáu trăm linh bốn, chia bốn được hai nghìn bốn trăm linh một. Bước bốn: p lập phương chia hai mươi bảy, mẹo là viết thành p chia ba tất cả lập phương, tức mười lăm lập phương, bằng ba nghìn ba trăm bảy mươi lăm." },
          { html: R`<div class="step"><b class="n">5</b><span>Cộng và khai căn:</span></div>$$2401+3375=5776$$$$\sqrt{5776}=76$$`,
            say: "Bước năm: cộng lại, hai nghìn bốn trăm linh một cộng ba nghìn ba trăm bảy mươi lăm bằng năm nghìn bảy trăm bảy mươi sáu. Căn bậc hai bằng bảy mươi sáu, vì bảy mươi sáu nhân bảy mươi sáu đúng bằng năm nghìn bảy trăm bảy mươi sáu. Biểu thức dưới căn dương, nên chỉ có một nghiệm thực." },
          { html: R`<div class="step"><b class="n">6</b><span>$u^3,v^3$ là nghiệm của $t^2-98t-3375=0$:</span></div>$$u^3=49+76=125$$$$v^3=49-76=-27$$`,
            say: "Bước sáu: trừ q chia hai bằng bốn mươi chín. Vậy u lập phương bằng bốn mươi chín cộng bảy mươi sáu, bằng một trăm hai mươi lăm. V lập phương bằng bốn mươi chín trừ bảy mươi sáu, bằng trừ hai mươi bảy. Em thấy hai số này đều là lập phương đẹp, nên khai căn rất dễ." },
          { html: R`<div class="step"><b class="n">7</b><span>$u=5$, $v=-3$</span></div><div class="box ex"><span class="lbl">Kiểm $uv$</span>$uv=5\cdot(-3)=-15=-\dfrac p3$ ✔</div>`,
            say: "Bước bảy: căn bậc ba thực của một trăm hai mươi lăm là năm, của trừ hai mươi bảy là trừ ba. Bây giờ kiểm tra bắt buộc: u v bằng năm nhân trừ ba, bằng trừ mười lăm, đúng bằng trừ p chia ba. Khớp rồi, cặp này dùng được." },
          { html: R`<div class="step"><b class="n">8</b><span>Nghiệm thứ nhất</span></div>$$x_1=u+v=5-3=2$$`,
            say: "Bước tám: nghiệm thứ nhất bằng u cộng v, năm cộng trừ ba bằng hai. Đúng với nghiệm tìm được bằng cách thử. Nhiều bạn dừng ở đây và mất điểm, vì đề giải trên trường số phức nên còn hai nghiệm nữa." },
          { html: R`<div class="step"><b class="n">9</b><span>Cặp thứ hai: $ju+j^2v$</span></div>$$5j-3j^2$$<div class="callout">$uv$ giữ nguyên vì $j\cdot j^2=j^3=1$.</div>`,
            say: "Bước chín: lấy u mới bằng j nhân năm, thì v mới phải là j bình phương nhân trừ ba. Tích vẫn là trừ mười lăm vì j nhân j bình phương bằng j lập phương bằng một. Vậy nghiệm thứ hai là năm j trừ ba j bình phương. Nghiệm thứ ba đổi vai: năm j bình phương trừ ba j." },
          { html: R`$$x_{2,3}=-\dfrac{5-3}2\pm i\dfrac{\sqrt3}2\cdot8$$$$x_{2,3}=-1\pm4\sqrt3\,i$$`,
            say: "Dùng công thức gọn: trừ u cộng v chia hai bằng trừ hai chia hai, tức trừ một. Còn u trừ v bằng năm trừ trừ ba, bằng tám, nhân căn ba chia hai được bốn căn ba. Vậy hai nghiệm còn lại là trừ một cộng trừ bốn căn ba i. Trùng khớp với cách một." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$x=2$<br>$x=-1\pm4\sqrt3\,i$</div><div class="callout">Thử Viète: tổng $=0$; tích $=2\cdot49=98=-q$ ✔</div>`,
            say: "Kết luận: tập nghiệm gồm hai, trừ một cộng bốn căn ba i, và trừ một trừ bốn căn ba i. Thử bằng Viète: tổng ba nghiệm bằng hai cộng trừ hai, bằng không, khớp vì không có x bình phương. Tích bằng hai nhân, một cộng bốn mươi tám, tức hai nhân bốn mươi chín, bằng chín mươi tám, khớp với trừ q." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hằng đẳng thức ba biến", title: "Cardano viết theo kiểu khác (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tìm $a,b$ sao cho $ab=-15$, $a^3+b^3=-98$.</div>`,
            say: "Cách ba: hằng đẳng thức ba biến. Em hãy dừng video và thử làm theo cách này trước. Em cần tìm hai số a và b có tích bằng trừ mười lăm, tổng lập phương bằng trừ chín mươi tám. Gợi ý: thử các ước của mười lăm.", wait: 60 },
          { html: R`<div class="box thm"><span class="lbl">Hằng đẳng thức</span>$x^3+a^3+b^3-3abx$ chia hết cho $x+a+b$, thương là</div>$$x^2+a^2+b^2-ax-bx-ab$$`,
            say: "Hằng đẳng thức là: x lập phương cộng a lập phương cộng b lập phương trừ ba a b x, phân tích được thành x cộng a cộng b, nhân với x bình cộng a bình cộng b bình trừ a x trừ b x trừ a b. Muốn khớp phương trình của ta thì cần trừ ba a b bằng bốn mươi lăm, và a lập phương cộng b lập phương bằng trừ chín mươi tám." },
          { html: R`<div class="step"><b class="n">1</b><span>$ab=-15$, $a^3+b^3=-98$ ⇒ $a=-5$, $b=3$.</span></div><div class="step"><b class="n">2</b><span>$(x-2)(x^2+2x+49)=0$</span></div>`,
            say: "Trừ ba a b bằng bốn mươi lăm nên a b bằng trừ mười lăm. Thử a bằng trừ năm, b bằng ba: tổng lập phương là trừ một trăm hai mươi lăm cộng hai mươi bảy, bằng trừ chín mươi tám, đúng. Khi đó x cộng a cộng b bằng x trừ hai, còn thừa số thứ hai tính ra x bình cộng hai x cộng bốn mươi chín." },
          { html: R`<div class="callout">Liên hệ với Cardano: $a=-u$, $b=-v$.</div>$$x_1=-(a+b)=u+v=2$$`,
            say: "Để ý a bằng trừ năm là số đối của u, b bằng ba là số đối của v. Vậy cách ba chính là Cardano viết dưới dạng phân tích nhân tử. Nó rất nhanh nếu đoán được a, b, nhưng nếu không đoán được thì vẫn phải giải phương trình bậc hai như Cardano." }
        ]}
      ]},

      /* ================= BẬC BỐN ================= */
      { sec: "Quy trình bậc bốn của dạng", title: "Thử nghiệm, nhóm hạng tử, hiệu hai bình phương", scenes: [
        { title: "Bậc bốn làm thế nào", kind: "concept", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Thử nghiệm hữu tỉ, chia Horner.</span></div><div class="step"><b class="n">2</b><span>Tách phần bậc chẵn – bậc lẻ, tìm nhân tử chung.</span></div><div class="step"><b class="n">3</b><span>Đưa về hiệu hai bình phương (Ferrari).</span></div>`,
            say: "Dạng mười còn có bậc bốn, thầy nói ngắn quy trình. Bước một, vẫn thử nghiệm hữu tỉ, có nghiệm thì hạ bậc. Bước hai, không có thì tách phần bậc chẵn và phần bậc lẻ, xem hai phần có nhân tử chung không. Bước ba, cuối cùng mới đưa về hiệu hai bình phương, tức phương pháp Ferrari." },
          { html: R`<div class="box ex"><span class="lbl">Minh họa bước 2</span>$x^4-2x^3+2x^2+4x-8$<br>Chẵn: $(x^2-2)(x^2+4)$<br>Lẻ: $-2x(x^2-2)$</div>$$(x^2-2)(x^2-2x+4)$$`,
            say: "Minh họa bước hai với một đa thức bậc bốn: x mũ bốn trừ hai x mũ ba cộng hai x bình cộng bốn x trừ tám. Phần chẵn là x mũ bốn cộng hai x bình trừ tám, bằng x bình trừ hai nhân x bình cộng bốn. Phần lẻ bằng trừ hai x nhân x bình trừ hai. Nhân tử chung x bình trừ hai lộ ra, chia tiếp là xong." },
          { html: R`<div class="box def"><span class="lbl">§3.8 — Ferrari</span>$X^4+pX^2+qX+r$ viết thành<br>$(X^2+\alpha X+\beta)$<br>$\times\,(X^2-\alpha X+\gamma)$</div><div class="callout">$\alpha^2$ là nghiệm của phương trình bậc 3 ⇒ lại dùng cách giải bậc 3.</div>$$A(p+A)^2-4rA-q^2=0$$`,
            say: "Ferrari: đổi biến để mất số hạng bậc ba, rồi viết đa thức thành tích hai tam thức với hệ số bậc nhất đối nhau là alpha và trừ alpha. Đặt A bằng alpha bình thì A là nghiệm của một phương trình bậc ba. Lưu ý giáo trình trang mười một in số hạng cuối là trừ q, tính lại thì đúng phải là trừ q bình phương." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th></tr><tr><td>1. Thử + Horner</td><td>§3.5, §3.8</td><td>1,5 phút</td></tr><tr><td>2. Cardano</td><td>§3.8, §2.5</td><td>4 phút</td></tr><tr><td>3. Hằng đẳng thức</td><td>§3.8</td><td>2 phút</td></tr></table><div class="callout">Đề ghi “bằng Cardano” ⇒ trình bày Cách 2.</div>`,
            say: "Chọn cách nào? Thử nghiệm nguyên rồi Horner mất khoảng một phút rưỡi. Cardano khoảng bốn phút. Hằng đẳng thức khoảng hai phút nếu đoán được. Riêng ví dụ này đề ghi rõ bằng Cardano, nên bài nộp phải là cách hai, còn cách một em làm ngoài nháp để biết trước đáp số." },
          { html: R`<div class="box sum"><span class="lbl">Quy tắc chung</span>• Đề chỉ nói “giải” ⇒ <b>Cách 1</b>.<br>• Đề ghi “Cardano” ⇒ <b>Cách 2</b>, nháp bằng Cách 1.<br>• Bậc 4: hữu tỉ → chẵn – lẻ → hiệu hai bình phương.</div>`,
            say: "Quy tắc chung của dạng. Đề chỉ nói giải thì chọn cách một, thử nghiệm. Đề ghi rõ Cardano thì trình bày Cardano, còn nháp bằng cách thử để có đáp số kiểm tra. Với bậc bốn: thử nghiệm hữu tỉ, rồi tách chẵn lẻ, rồi mới đưa về hiệu hai bình phương." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Đếm nghiệm thực</span>$p,q$ thực, đặt $D=\frac{q^2}4+\frac{p^3}{27}$:<br>$D\gt0$: $1$ thực, $2$ phức liên hợp.<br>$D=0$: có nghiệm bội.<br>$D\lt0$: $3$ thực phân biệt.</div>`,
            say: "Mẹo đếm nghiệm thực. Khi p và q thực, đặt D bằng q bình chia bốn cộng p lập phương chia hai mươi bảy. D dương thì một nghiệm thực, hai nghiệm phức liên hợp. D bằng không thì có nghiệm bội. D âm thì ba nghiệm thực phân biệt, nhưng Cardano lại phải đi qua số phức. Ví dụ của ta có D dương nên đúng một nghiệm thực." },
          { html: R`<div class="box ex"><span class="lbl">Viète để hạ bậc nhanh</span>Biết $x_1=2$ ⇒ hai nghiệm kia có tổng $-2$, tích $49$:</div>$$t^2+2t+49=0$$<div class="callout">Đạo hàm $3x^2+45\gt0$ ⇒ chỉ một nghiệm thực.</div>`,
            say: "Mẹo nữa: biết một nghiệm là hai thì không cần bảng Horner. Theo Viète, tổng ba nghiệm bằng không nên hai nghiệm kia có tổng trừ hai, tích ba nghiệm bằng chín mươi tám nên tích hai nghiệm kia bằng bốn mươi chín. Lập ngay phương trình t bình cộng hai t cộng bốn mươi chín bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy Cardano</span>• Phải chọn $u,v$ sao cho $uv=-\frac p3$.<br>• $v^3=-27$ ⇒ $v=-3$, không phải $3$.<br>• Đã đặt $x=X-\frac b{3a}$ thì nhớ trả về $x$.<br>• Thiếu hai nghiệm phức.</div>`,
            say: "Bốn bẫy hay gặp. Một: khai căn xong không kiểm tra u v bằng trừ p chia ba. Hai: căn bậc ba của trừ hai mươi bảy là trừ ba, không phải ba. Ba: nếu đã đổi biến x bằng X trừ b chia ba a thì tìm ra X xong phải trả về x. Bốn: chỉ ghi một nghiệm thực rồi quên hai nghiệm phức." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① Thử nghiệm hữu tỉ trước.<br>② Cardano: $x=u+v$, $uv=-\frac p3$.<br>③ $u^3,v^3$ là nghiệm của $t^2+qt-\frac{p^3}{27}=0$.<br>④ Hai nghiệm kia: $ju+j^2v$, $j^2u+jv$.</div>`,
            say: "Tổng kết. Một, luôn thử nghiệm hữu tỉ trước. Hai, Cardano đặt x bằng u cộng v và ép u v bằng trừ p chia ba. Ba, u lập phương và v lập phương là nghiệm của một phương trình bậc hai. Bốn, hai nghiệm còn lại là j u cộng j bình phương v và j bình phương u cộng j v. Nhớ bốn ý này là em tự dựng lại được công thức." },
          { html: R`<div class="box q"><span class="lbl">Đáp số</span></div>$$x=2$$$$x=-1\pm4\sqrt3\,i$$`,
            say: "Đáp số ví dụ: x bằng hai, và x bằng trừ một cộng trừ bốn căn ba i. Em muốn luyện thêm thì làm bài mười bốn, mười lăm và hai bài tập trong lý thuyết trang mười một. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
