/* Video giải bài — Chương 0, d11: Dạng 11 — Tìm nghiệm hữu tỉ (ví dụ mẫu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/d11"] = {
    id: "g-d11", title: "Dạng 11 — Tìm nghiệm hữu tỉ: vì sao quy tắc đúng, quy trình và mọi mẹo lọc ứng viên", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Ví dụ mẫu của dạng", kind: "hook", steps: [
          { html: R`<h3>Dạng 11 — ví dụ mẫu</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm nghiệm hữu tỉ của $$3x^4+5x^3+x^2+5x-2$$</div>`,
            say: "Chào em. Video này học trọn dạng mười một của chương không: tìm nghiệm hữu tỉ của một đa thức hệ số nguyên. Ví dụ mẫu là đa thức ba x mũ bốn, cộng năm x mũ ba, cộng x bình, cộng năm x, trừ hai. Đề hỏi: đa thức này có những nghiệm hữu tỉ nào." },
          { html: R`<div class="chips"><span class="chip c1">Hệ số: $3,5,1,5,-2$</span><span class="chip c2">đều là số nguyên</span><span class="chip c3">hỏi nghiệm hữu tỉ</span></div><div class="callout">Nghiệm <b>hữu tỉ</b> là số viết được thành $\dfrac pq$ với $p,q$ nguyên. Đề không hỏi nghiệm vô tỉ hay nghiệm phức.</div>`,
            say: "Gạch chân dữ kiện. Thứ nhất, các hệ số ba, năm, một, năm, trừ hai đều là số nguyên. Đây là điều kiện để dùng được công cụ của dạng. Thứ hai, đề chỉ hỏi nghiệm hữu tỉ, tức những số viết được thành phân số p trên q. Nghiệm vô tỉ hay nghiệm phức thì đề không yêu cầu." },
          { html: R`<div class="callout">Lộ trình: ① vì sao quy tắc đúng → ② quy trình → ③ mẹo lọc → ④ ví dụ phụ → ⑤ giải ví dụ mẫu bằng <b>ba cách</b>.</div>`,
            say: "Video đi theo năm chặng. Trước hết chứng minh ngắn vì sao quy tắc tìm nghiệm hữu tỉ lại đúng. Sau đó chốt quy trình. Tiếp theo là các mẹo lọc bớt ứng viên. Rồi làm thêm hai ví dụ nhỏ. Cuối cùng mới giải ví dụ mẫu bằng ba cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Khi nào dùng dạng này? Có mấy cách?", scenes: [
        { title: "Dấu hiệu và ba hướng làm", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dấu hiệu</span>Đa thức <b>hệ số nguyên</b> + các chữ “nghiệm hữu tỉ”, “nghiệm nguyên”, “giải phương trình bậc 3, 4”, “phân tích thành nhân tử”.</div>`,
            say: "Khi nào em nghĩ tới dạng này? Khi đa thức có hệ số nguyên, và đề nhắc tới nghiệm hữu tỉ, nghiệm nguyên, hoặc bảo giải một phương trình bậc ba, bậc bốn, hay phân tích đa thức thành nhân tử. Trong các trường hợp đó, tìm được một nghiệm hữu tỉ là hạ được bậc." },
          { html: R`<div class="box warn"><span class="lbl">Nếu hệ số là phân số</span>Nhân cả đa thức với mẫu chung trước. Nghiệm không đổi.</div><div class="box ex"><span class="lbl">Ví dụ</span>$x^2-\frac56x+\frac16=0$<br>nhân $6$: $6x^2-5x+1=0$</div>`,
            say: "Lưu ý: định lý đòi hệ số nguyên. Nếu đề cho hệ số phân số, em nhân cả hai vế với mẫu chung trước, tập nghiệm không thay đổi. Ví dụ x bình trừ năm phần sáu x cộng một phần sáu bằng không, nhân sáu thành sáu x bình trừ năm x cộng một bằng không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: liệt kê + Horner — §3.8, §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: lọc bằng $P(1)$, $P(-1)$ — ngoài giáo trình</span></div><div class="chips"><span class="chip c3">Cách 3: tách phần chẵn, phần lẻ — §3.4</span></div>`,
            say: "Ví dụ mẫu có ba cách. Cách một, chuẩn giáo trình: liệt kê ứng viên rồi thử bằng sơ đồ Horner. Cách hai: trước khi thử thì lọc bớt ứng viên bằng giá trị tại một và trừ một, đây là kiến thức ngoài giáo trình. Cách ba: tách các số hạng bậc chẵn và bậc lẻ để lộ nhân tử chung." }
        ]}
      ]},

      /* ================= LÝ THUYẾT: CHỨNG MINH ================= */
      { sec: "Lý thuyết cần dùng", title: "Định lý nghiệm hữu tỉ và lý do nó đúng", scenes: [
        { title: "Phát biểu và chứng minh p chia hệ số tự do", kind: "proof", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.8</span>$P=a_nX^n+\cdots+a_1X+a_0$, hệ số nguyên. Nếu $\dfrac pq$ tối giản là nghiệm thì<br><b>$p\mid a_0$</b> và <b>$q\mid a_n$</b>.</div>`,
            say: "Định lý ở mục ba chấm tám, chương không. Cho đa thức P hệ số nguyên, hệ số cao nhất là a n, hệ số tự do là a không. Nếu phân số tối giản p trên q là một nghiệm, thì tử số p phải là ước của hệ số tự do, còn mẫu số q phải là ước của hệ số cao nhất." },
          { html: R`<div class="box q"><span class="lbl">Em thử chứng minh</span>Từ $P\left(\dfrac pq\right)=0$, nhân hai vế với $q^n$. Số hạng nào không chứa $p$? Số hạng nào không chứa $q$?</div>`,
            say: "Em hãy dừng video và thử tự chứng minh trước. Gợi ý: viết P của p trên q bằng không, rồi nhân hai vế với q mũ n để khử hết mẫu. Sau đó nhìn xem số hạng nào không chứa thừa số p, và số hạng nào không chứa thừa số q. Làm xong thì bấm tiếp.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Nhân $P\left(\frac pq\right)=0$ với $q^n$:</span></div>$$a_np^n+a_{n-1}p^{n-1}q+\cdots+a_0q^n=0$$`,
            say: "Bước một. Thay x bằng p trên q vào đa thức, được tổng các phân số có mẫu là lũy thừa của q. Nhân hai vế với q mũ n thì mọi mẫu biến mất. Số hạng đầu còn a n nhân p mũ n, số hạng cuối còn a không nhân q mũ n, các số hạng ở giữa chứa cả p lẫn q. Tất cả đều là số nguyên." },
          { html: R`<div class="step"><b class="n">2</b><span>Chuyển $a_0q^n$ sang phải, đặt $p$ làm thừa số:</span></div>$$p\,(a_np^{n-1}+\cdots+a_1q^{n-1})=-a_0q^n$$<div class="callout">Vế trái chia hết cho $p$ ⇒ $p\mid a_0q^n$.</div>`,
            say: "Bước hai. Giữ lại ở vế trái mọi số hạng có chứa p, chuyển a không q mũ n sang phải. Vế trái đặt được p làm thừa số chung, phần trong ngoặc là số nguyên. Vậy vế trái chia hết cho p, do đó vế phải cũng thế: p chia hết a không nhân q mũ n." },
          { html: R`<div class="step"><b class="n">3</b><span>$\gcd(p,q)=1$ ⇒ $\gcd(p,q^n)=1$ ⇒ $p\mid a_0$. $\quad\square$</span></div><div class="box ex"><span class="lbl">Tính chất số học</span>$p\mid bc$ và $\gcd(p,b)=1$ thì $p\mid c$.</div>`,
            say: "Bước ba. Vì phân số tối giản nên p và q không có ước chung ngoài một, suy ra p và q mũ n cũng vậy. Số học cho ta: nếu p chia hết tích b nhân c mà p nguyên tố cùng nhau với b, thì p chia hết c. Vậy p chia hết a không. Xong nửa đầu." },
          { html: R`<div class="step"><b class="n">4</b><span>Đổi vai: giữ $a_np^n$ ở một mình.</span></div>$$a_np^n=-q\,(a_{n-1}p^{n-1}+\cdots+a_0q^{n-1})$$<div class="callout">$q\mid a_np^n$, $\gcd(q,p)=1$ ⇒ $q\mid a_n$. $\quad\square$</div>`,
            say: "Nửa còn lại làm y hệt nhưng đổi vai. Lần này để riêng a n nhân p mũ n ở vế trái, mọi số hạng còn lại đều chứa q. Vậy q chia hết a n nhân p mũ n. Vì q nguyên tố cùng nhau với p nên q chia hết a n. Đó là toàn bộ chứng minh." },
          { html: R`<div class="box warn"><span class="lbl">Đọc đúng định lý</span>Đây là điều kiện <b>cần</b>: nghiệm hữu tỉ (nếu có) phải nằm trong danh sách. Số trong danh sách <b>chưa chắc</b> là nghiệm ⇒ phải thử.</div>`,
            say: "Hiểu đúng định lý. Nó nói: nếu có nghiệm hữu tỉ thì nghiệm đó bắt buộc nằm trong danh sách. Nó không nói số nào trong danh sách cũng là nghiệm. Vì vậy lập danh sách xong vẫn phải thử từng số. Và nếu thử hết mà không số nào đúng, ta được quyền kết luận đa thức không có nghiệm hữu tỉ." }
        ]},
        { title: "Công cụ thử: Horner và định lý Bézout", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — Bézout</span>$c$ là nghiệm của $P$ $\iff$ $P=(X-c)\,Q$.</div><div class="box def"><span class="lbl">Ch. 0 §3.5 — Horner</span>Hạ hệ số đầu; rồi lặp: <b>nhân với $c$, cộng hệ số kế tiếp</b>. Số cuối là $P(c)$, các số trước là hệ số của $Q$.</div>`,
            say: "Để thử nhanh, dùng mục ba chấm năm. Định lý Bézout: c là nghiệm khi và chỉ khi đa thức chia hết cho x trừ c. Sơ đồ Horner: hạ hệ số đầu xuống, rồi lặp lại hai động tác, nhân với c và cộng hệ số kế tiếp. Số cuối cùng chính là giá trị của đa thức tại c, các số đứng trước là hệ số của thương." },
          { html: R`<div class="box sum"><span class="lbl">Quy trình chung của dạng</span>① Liệt kê $\pm\dfrac pq$ với $p\mid a_0$, $q\mid a_n$.<br>② Lọc bớt.<br>③ Thử bằng Horner; đúng thì <b>hạ bậc ngay</b>.<br>④ Giải thương còn lại, kết luận đủ.</div>`,
            say: "Quy trình chung. Một, liệt kê các phân số cộng trừ p trên q. Hai, lọc bớt bằng các mẹo sắp học. Ba, thử bằng Horner, hễ gặp nghiệm thì hạ bậc ngay rồi mới thử tiếp trên đa thức thương. Bốn, giải nốt phần còn lại, thường là bậc hai, rồi kết luận đầy đủ, kể cả khi câu trả lời là không có." }
        ]}
      ]},

      /* ================= MẸO LỌC ================= */
      { sec: "Mẹo lọc ứng viên", title: "Loại bớt trước khi thử", scenes: [
        { title: "Lọc bằng dấu và bằng P(1), P(−1)", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo 1 — Xét dấu</span>Mọi hệ số (kể cả $a_0$) dương ⇒ không có nghiệm dương.<br>Hệ số đan dấu, đủ bậc ⇒ không có nghiệm âm.</div>`,
            say: "Mẹo một, nhìn dấu. Nếu mọi hệ số, kể cả hệ số tự do, đều dương thì thay số dương vào luôn ra số dương, nên không có nghiệm dương: bỏ hết ứng viên dương. Nếu các hệ số đủ bậc và đan dấu cộng trừ liên tiếp thì thay số âm vào mọi số hạng cùng dấu, nên không có nghiệm âm." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo 2 — Tính $P(1)$, $P(-1)$ trước</span>$P(1)=$ tổng các hệ số.<br>$P(-1)=$ (tổng hệ số bậc chẵn) $-$ (tổng hệ số bậc lẻ).</div>`,
            say: "Mẹo hai: tính ngay giá trị tại một và tại trừ một, vì gần như không tốn công. Giá trị tại một là tổng mọi hệ số. Giá trị tại trừ một là tổng hệ số bậc chẵn trừ tổng hệ số bậc lẻ. Vừa thử xong hai ứng viên, vừa có hai con số để lọc những ứng viên khác." },
          { html: R`<div class="box warn"><span class="lbl">Mẹo 3 — ngoài giáo trình</span>Nếu $\dfrac pq$ tối giản là nghiệm thì<br>$(p-q)\mid P(1)$<br>$(p+q)\mid P(-1)$</div>`,
            say: "Mẹo ba, kiến thức ngoài giáo trình. Nếu phân số tối giản p trên q là nghiệm, thì p trừ q phải là ước của giá trị tại một, và p cộng q phải là ước của giá trị tại trừ một. Ứng viên nào không thỏa một trong hai điều này thì gạch bỏ luôn, khỏi cần thay số." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao đúng?</span>Đặt $X=1+t$. $P(1+t)$ vẫn hệ số nguyên, hệ số tự do $P(1)$. Nghiệm tương ứng:</div>$$t=\frac pq-1=\frac{p-q}{q}$$<div class="callout">Phân số này tối giản ⇒ theo §3.8: $(p-q)\mid P(1)$.</div>`,
            say: "Vì sao đúng? Rất gọn. Đặt x bằng một cộng t. Đa thức mới theo t vẫn có hệ số nguyên, và hệ số tự do của nó là giá trị tại t bằng không, tức P của một. Nó nhận nghiệm t bằng p trừ q trên q, phân số này vẫn tối giản. Áp dụng chính định lý vừa chứng minh: tử số p trừ q phải chia hết P của một." },
          { html: R`<div class="step"><b class="n">+</b><span>Đặt $X=-1+t$: hệ số tự do $P(-1)$, nghiệm $t=\frac{p+q}q$ ⇒ $(p+q)\mid P(-1)$. $\quad\square$</span></div><div class="callout">Cách nhìn khác: $P=(qX-p)Q$ với $Q$ hệ số nguyên (bổ đề Gauss), rồi thay $X=\pm1$.</div>`,
            say: "Điều kiện thứ hai tương tự: đặt x bằng trừ một cộng t, hệ số tự do là P của trừ một, nghiệm là p cộng q trên q. Cũng có cách nhìn khác: đa thức bằng q x trừ p nhân một đa thức hệ số nguyên, gọi là bổ đề Gauss, rồi thay x bằng một và trừ một. Khi đi thi, mẹo này dùng để nháp, còn bài làm vẫn thử bằng Horner." }
        ]},
        { title: "Ba mẹo phụ", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo 4 — Hạ bậc rồi rút danh sách</span>Sau khi chia được $X-c$, lập lại danh sách theo hệ số tự do <b>mới</b> của thương.</div>`,
            say: "Mẹo bốn. Mỗi lần tìm được một nghiệm và chia xong, đa thức thương có hệ số tự do mới, thường nhỏ hơn. Vì nghiệm của thương cũng là nghiệm của đa thức ban đầu, em lập lại danh sách ứng viên theo thương, danh sách ngắn đi rõ rệt. Đừng quên thử lại chính nghiệm vừa tìm, vì nó có thể là nghiệm bội." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo 5 — Chặn độ lớn (ngoài giáo trình)</span>Mọi nghiệm thỏa$$|x|\lt1+\max_{k\lt n}\left|\frac{a_k}{a_n}\right|$$</div>`,
            say: "Mẹo năm, cũng ngoài giáo trình: chặn Cauchy. Mọi nghiệm đều có trị tuyệt đối nhỏ hơn một cộng số lớn nhất trong các tỉ số trị tuyệt đối của hệ số thấp hơn chia hệ số cao nhất. Lý do là khi trị tuyệt đối của x từ mức đó trở lên thì số hạng bậc cao nhất lấn át tổng tất cả các số hạng còn lại. Ứng viên nằm ngoài khoảng thì bỏ." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo 6 — Chẵn lẻ</span>$a_0$ và $P(1)$ đều <b>lẻ</b> ⇒ không có nghiệm <b>nguyên</b>.</div><div class="box ex"><span class="lbl">Mẹo 7 — Hệ số đối xứng</span>Đọc xuôi như ngược ⇒ $r$ là nghiệm thì $\dfrac1r$ cũng là nghiệm.</div>`,
            say: "Mẹo sáu: nếu hệ số tự do và giá trị tại một đều lẻ thì thay số nguyên nào vào cũng ra số lẻ, nên không có nghiệm nguyên. Mẹo bảy: nếu dãy hệ số đọc xuôi giống đọc ngược, thì cứ có nghiệm r là có luôn nghiệm một phần r, tìm một được hai." }
        ]}
      ]},

      /* ================= VÍ DỤ PHỤ ================= */
      { sec: "Ví dụ minh họa thêm", title: "Tập quy trình trên hai đa thức nhỏ", scenes: [
        { title: "Một đa thức có đủ ba nghiệm hữu tỉ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tìm nghiệm hữu tỉ của $$2x^3-3x^2-3x+2$$</div>`,
            say: "Thử quy trình trên một đa thức nhỏ. Em hãy dừng video và tự làm: hai x mũ ba, trừ ba x bình, trừ ba x, cộng hai. Lập danh sách ứng viên, tính giá trị tại một và trừ một, rồi hạ bậc bằng Horner.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>$p\mid2$, $q\mid2$: ứng viên $\pm1,\ \pm2,\ \pm\frac12$.</span></div><div class="step"><b class="n">2</b><span>$P(1)=2-3-3+2=-2$<br>$P(-1)=-2-3+3+2=0$ ✔</span></div>`,
            say: "Ước của hai là một và hai, cả tử lẫn mẫu, nên có sáu ứng viên: cộng trừ một, cộng trừ hai, cộng trừ một phần hai. Giá trị tại một bằng hai trừ ba trừ ba cộng hai, bằng trừ hai. Giá trị tại trừ một bằng trừ hai trừ ba cộng ba cộng hai, bằng không. Trừ một là nghiệm." },
          { html: R`<table class="mini"><tr><th></th><th>2</th><th>−3</th><th>−3</th><th>2</th></tr><tr><td>$c=-1$</td><td>2</td><td>−5</td><td>2</td><td>0</td></tr></table>$$P=(x+1)(2x^2-5x+2)$$`,
            say: "Horner với c bằng trừ một. Hạ hai. Hai nhân trừ một bằng trừ hai, cộng trừ ba được trừ năm. Trừ năm nhân trừ một bằng năm, cộng trừ ba được hai. Hai nhân trừ một bằng trừ hai, cộng hai được không. Vậy đa thức bằng x cộng một nhân hai x bình trừ năm x cộng hai." },
          { html: R`$$2x^2-5x+2=(2x-1)(x-2)$$<div class="box sum"><span class="lbl">Kết luận</span>Nghiệm hữu tỉ: $-1,\ \dfrac12,\ 2$.</div><div class="callout">Hệ số $2,-3,-3,2$ đối xứng ⇒ $2$ và $\dfrac12$ đi thành cặp ✔</div>`,
            say: "Tam thức có delta bằng hai mươi lăm trừ mười sáu bằng chín, hai nghiệm là hai và một phần hai. Vậy ba nghiệm hữu tỉ là trừ một, một phần hai và hai. Để ý mẹo bảy: dãy hệ số đối xứng, và đúng là hai đi cùng một phần hai, còn trừ một là nghịch đảo của chính nó." },
          { html: R`<div class="box ex"><span class="lbl">Trường hợp “không có”</span>$x^3+x+1$: ứng viên chỉ $\pm1$.<br>$P(1)=3$, $P(-1)=-1$.<br><b>Không có nghiệm hữu tỉ.</b></div>`,
            say: "Ví dụ thứ hai cho thấy đáp án có thể là không có. Đa thức x mũ ba cộng x cộng một chỉ có hai ứng viên là một và trừ một. Giá trị lần lượt là ba và trừ một, đều khác không. Kết luận: không có nghiệm hữu tỉ. Nó vẫn có một nghiệm thực, nhưng nghiệm đó là số vô tỉ." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Liệt kê và Horner", title: "Lời giải chuẩn cho ví dụ mẫu (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>$3x^4+5x^3+x^2+5x-2$: lập danh sách ứng viên, thử, hạ bậc.</div>`,
            say: "Bây giờ tới ví dụ mẫu. Cách một: liệt kê và Horner. Em hãy dừng video và thử làm theo cách này trước. Xác định p chia số nào, q chia số nào, viết đủ danh sách, rồi thử và hạ bậc khi gặp nghiệm.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$p\mid-2$: $p\in\{\pm1,\pm2\}$.</span></div><div class="step"><b class="n">2</b><span>$q\mid3$: $q\in\{1,3\}$.</span></div>$$\pm1,\ \pm2,\ \pm\tfrac13,\ \pm\tfrac23$$`,
            say: "Hệ số tự do là trừ hai, nên p là cộng trừ một hoặc cộng trừ hai. Hệ số cao nhất là ba, nên q là một hoặc ba, lấy q dương là đủ. Ghép lại được tám ứng viên: cộng trừ một, cộng trừ hai, cộng trừ một phần ba, cộng trừ hai phần ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$P(1)=3+5+1+5-2=12$</span></div><div class="step"><b class="n">4</b><span>$P(-1)=3-5+1-5-2=-8$</span></div><div class="callout">Loại $1$ và $-1$.</div>`,
            say: "Thử hai số dễ nhất trước. Tại một: ba cộng năm cộng một cộng năm trừ hai bằng mười hai. Tại trừ một: ba trừ năm cộng một trừ năm trừ hai bằng trừ tám. Cả hai khác không, loại. Ta ghi nhớ hai số mười hai và tám cho cách hai." },
          { html: R`<table class="mini"><tr><th></th><th>3</th><th>5</th><th>1</th><th>5</th><th>−2</th></tr><tr><td>$c=-2$</td><td>3</td><td>−1</td><td>3</td><td>−1</td><td>0</td></tr></table><div class="callout">Số cuối $0$ ⇒ $-2$ là nghiệm ✔</div>`,
            say: "Thử trừ hai bằng Horner. Hạ ba. Ba nhân trừ hai cộng năm bằng trừ một. Trừ một nhân trừ hai cộng một bằng ba. Ba nhân trừ hai cộng năm bằng trừ một. Trừ một nhân trừ hai cộng trừ hai bằng không. Vậy trừ hai là nghiệm, và ta có luôn hệ số của thương." },
          { html: R`$$P=(x+2)(3x^3-x^2+3x-1)$$<div class="callout">Thương có hệ số tự do $-1$ ⇒ chỉ còn thử $\pm1,\ \pm\dfrac13$.</div>`,
            say: "Vậy đa thức bằng x cộng hai nhân ba x mũ ba, trừ x bình, cộng ba x, trừ một. Áp dụng mẹo bốn: thương có hệ số tự do trừ một, nên từ đây ứng viên chỉ còn cộng trừ một và cộng trừ một phần ba. Một và trừ một đã loại, còn hai số để thử." },
          { html: R`<table class="mini"><tr><th></th><th>3</th><th>−1</th><th>3</th><th>−1</th></tr><tr><td>$c=\frac13$</td><td>3</td><td>0</td><td>3</td><td>0</td></tr></table>$$3x^3-x^2+3x-1=\left(x-\tfrac13\right)(3x^2+3)$$`,
            say: "Thử một phần ba trên thương. Hạ ba. Ba nhân một phần ba bằng một, cộng trừ một bằng không. Không nhân một phần ba cộng ba bằng ba. Ba nhân một phần ba bằng một, cộng trừ một bằng không. Đúng là nghiệm. Thương mới là ba x bình cộng ba." },
          { html: R`$$P=(3x-1)(x+2)(x^2+1)$$<div class="box sum"><span class="lbl">Kết luận</span>$x^2+1\gt0$ ⇒ nghiệm hữu tỉ của $P$: $\ -2$ và $\dfrac13$.</div>`,
            say: "Đưa số ba vào ngoặc đầu, được đa thức bằng ba x trừ một, nhân x cộng hai, nhân x bình cộng một. Nhân tử x bình cộng một luôn dương nên không có nghiệm thực, càng không có nghiệm hữu tỉ. Vậy đa thức có đúng hai nghiệm hữu tỉ là trừ hai và một phần ba." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Lọc bằng P(1) và P(−1)", title: "Gạch bớt trước khi thử (≈ 2 phút)", scenes: [
        { title: "Lọc tám ứng viên", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Với $P(1)=12$, $P(-1)=-8$: ứng viên nào thỏa $(p-q)\mid12$ và $(p+q)\mid8$?</div>`,
            say: "Cách hai: lọc trước khi thử. Em hãy dừng video và thử làm theo cách này trước. Giá trị tại một là mười hai, tại trừ một là trừ tám. Với mỗi ứng viên còn lại, tính p trừ q và p cộng q, rồi xem chúng có chia hết hai số đó không.", wait: 75 },
          { html: R`<table class="mini"><tr><th>$\frac pq$</th><th>$p-q$</th><th>$p+q$</th><th>Giữ?</th></tr><tr><td>$2$</td><td>1</td><td>3</td><td>✘</td></tr><tr><td>$-2$</td><td>−3</td><td>−1</td><td>✔</td></tr><tr><td>$\frac13$</td><td>−2</td><td>4</td><td>✔</td></tr></table>`,
            say: "Xét hai: p trừ q bằng một, chia hết mười hai, nhưng p cộng q bằng ba không chia hết tám, loại. Xét trừ hai: p trừ q bằng trừ ba, p cộng q bằng trừ một, đều chia hết, giữ. Xét một phần ba: p trừ q bằng trừ hai, p cộng q bằng bốn, đều chia hết, giữ." },
          { html: R`<table class="mini"><tr><th>$\frac pq$</th><th>$p-q$</th><th>$p+q$</th><th>Giữ?</th></tr><tr><td>$-\frac13$</td><td>−4</td><td>2</td><td>✔</td></tr><tr><td>$\frac23$</td><td>−1</td><td>5</td><td>✘</td></tr><tr><td>$-\frac23$</td><td>−5</td><td>1</td><td>✘</td></tr></table>`,
            say: "Xét trừ một phần ba: p trừ q bằng trừ bốn, p cộng q bằng hai, đều đạt, giữ. Xét hai phần ba: p cộng q bằng năm không chia hết tám, loại. Xét trừ hai phần ba: p trừ q bằng trừ năm không chia hết mười hai, loại. Chỉ còn ba ứng viên thay vì tám." },
          { html: R`$$P(-2)=48-40+4-10-2=0$$$$P\left(\tfrac13\right)=\frac{1+5+3+45-54}{27}=0$$<div class="callout">$P\left(-\frac13\right)=-\dfrac{100}{27}\ne0$. Kết quả trùng Cách 1.</div>`,
            say: "Thử ba số còn lại. Tại trừ hai: bốn mươi tám trừ bốn mươi cộng bốn trừ mười trừ hai bằng không. Tại một phần ba, quy đồng mẫu hai mươi bảy: một cộng năm cộng ba cộng bốn mươi lăm trừ năm mươi tư bằng không. Trừ một phần ba cho trừ một trăm phần hai mươi bảy, khác không. Đúng như cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tách phần chẵn và phần lẻ", title: "Phân tích thẳng (≈ 1 phút)", scenes: [
        { title: "Lộ nhân tử chung", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Gom $3x^4+x^2-2$ thành một nhóm, $5x^3+5x$ thành nhóm kia. Phân tích từng nhóm.</div>`,
            say: "Cách ba: tách phần bậc chẵn và phần bậc lẻ. Em hãy dừng video và thử làm theo cách này trước. Gom ba x mũ bốn, x bình và số tự do thành một nhóm; gom năm x mũ ba và năm x thành nhóm kia; rồi phân tích từng nhóm.", wait: 75 },
          { html: R`$$3x^4+x^2-2=(x^2+1)(3x^2-2)$$$$5x^3+5x=5x(x^2+1)$$$$P=(x^2+1)(3x^2+5x-2)$$`,
            say: "Nhóm chẵn là một tam thức theo x bình, phân tích thành x bình cộng một nhân ba x bình trừ hai. Nhóm lẻ đặt năm x làm thừa số, còn x bình cộng một. Hai nhóm có nhân tử chung x bình cộng một, đặt ra ngoài, trong ngoặc còn ba x bình cộng năm x trừ hai." },
          { html: R`$$3x^2+5x-2=(3x-1)(x+2)$$<div class="box sum"><span class="lbl">Cùng đáp số</span>$x=-2$, $x=\dfrac13$.</div>`,
            say: "Tam thức ba x bình cộng năm x trừ hai có delta bằng bốn mươi chín, hai nghiệm là một phần ba và trừ hai. Vậy được đúng dạng phân tích của cách một mà không phải thử ứng viên nào. Đổi lại, cách này chỉ dùng được khi hai nhóm thật sự có nhân tử chung." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi dùng</th></tr><tr><td>1. Horner</td><td>Ch. 0 §3.8</td><td>≈ 3 phút</td><td>luôn được</td></tr><tr><td>2. Lọc</td><td>ngoài GT</td><td>≈ 2 phút</td><td>nhiều ứng viên</td></tr><tr><td>3. Chẵn – lẻ</td><td>Ch. 0 §3.4</td><td>≈ 1 phút</td><td>có nhân tử chung</td></tr></table>`,
            say: "So sánh ba cách. Liệt kê và Horner khoảng ba phút, lúc nào cũng làm được. Lọc bằng giá trị tại một và trừ một khoảng hai phút, lợi rõ khi danh sách dài. Tách chẵn lẻ khoảng một phút, nhưng chỉ dùng được khi có nhân tử chung." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Bài này</span><b>Cách 3</b> nhanh nhất.</div><div class="box def"><span class="lbl">Quy tắc chung của dạng</span>Viết danh sách ứng viên (để có điểm) → lọc bằng dấu, $P(1)$, $P(-1)$ → Horner → <b>hạ bậc ngay</b>.</div>`,
            say: "Với bài này, cách ba nhanh nhất. Nhưng quy tắc chung cho cả dạng là: luôn viết danh sách ứng viên ra giấy, vì người chấm cho điểm bước đó; lọc bằng dấu và hai giá trị tại một, trừ một; thử bằng Horner; gặp nghiệm thì hạ bậc ngay rồi mới thử tiếp." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẹo 20 giây</span>Thử tách chẵn – lẻ: nếu hai phần có nhân tử chung $x^2-m$ thì $P$ chia hết cho $x^2-m$.</div><div class="box ex"><span class="lbl">Thử lại đáp số</span>$(3x-1)(x+2)(x^2+1)$ tại $x=1$: $2\cdot3\cdot2=12=P(1)$ ✔</div>`,
            say: "Hai việc nên làm. Trước khi thử ứng viên, dành hai mươi giây xem phần chẵn và phần lẻ có nhân tử chung không. Sau khi phân tích xong, thay x bằng một vào dạng tích: hai nhân ba nhân hai bằng mười hai, khớp với giá trị đã tính. Phép thử này chỉ mất mười giây." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Đảo vai: $q$ (mẫu) chia hệ số <b>cao nhất</b>, $p$ (tử) chia hệ số <b>tự do</b>.<br>• Quên ứng viên âm và phân số.<br>• Thiếu bậc mà không ghi hệ số $0$ trong Horner.<br>• Bỏ qua câu giải thích $x^2+1\gt0$.</div>`,
            say: "Bốn bẫy. Một: đảo vai p và q, hãy nhớ mẫu chia hệ số cao nhất, tử chia hệ số tự do. Hai: quên ứng viên âm, hoặc chỉ thử số nguyên. Ba: đa thức khuyết bậc mà không ghi hệ số không vào bảng Horner. Bốn: không nói rõ vì sao x bình cộng một không cho nghiệm, nên kết luận thiếu chặt." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span>① $p\mid a_0$, $q\mid a_n$ (điều kiện cần).<br>② Lọc: dấu, $P(\pm1)$, $(p\mp q)$.<br>③ Horner, gặp nghiệm thì hạ bậc.<br>④ “Không có” vẫn là một đáp án.</div>`,
            say: "Tổng kết dạng. Một: tử chia hệ số tự do, mẫu chia hệ số cao nhất, đây là điều kiện cần nên phải thử lại. Hai: lọc bằng dấu, bằng giá trị tại một và trừ một. Ba: thử bằng Horner, gặp nghiệm thì hạ bậc. Bốn: thử hết mà không được thì kết luận không có nghiệm hữu tỉ." },
          { html: R`<div class="box q"><span class="lbl">Đáp số ví dụ</span>$P=(3x-1)(x+2)(x^2+1)$<br>Nghiệm hữu tỉ: $\dfrac13$ và $-2$.</div><div class="callout">Luyện tiếp: Bài 16 và bài tập lý thuyết trang 12.</div>`,
            say: "Đáp số của ví dụ mẫu: hai nghiệm hữu tỉ là một phần ba và trừ hai. Để luyện tiếp, em làm bài mười sáu của giáo trình, trong đó có một câu không có nghiệm hữu tỉ, và bài tập lý thuyết trang mười hai. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
