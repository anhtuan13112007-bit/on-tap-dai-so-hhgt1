/* Video giải bài — Chương 0, x1: Bài bổ sung 1 — Z_n là trường khi và chỉ khi n nguyên tố */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/x1"] = {
    id: "g-x1", title: "Bài bổ sung 1 — Zn là trường khi và chỉ khi n là số nguyên tố: hai chiều và ba cách chiều đảo", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung 1</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh $\mathbb Z_n$ là trường khi và chỉ khi $n$ là số nguyên tố.</div>`,
            say: "Chào em. Đây là video bài bổ sung một, chương không. Đề yêu cầu chứng minh: vành Z n là trường khi và chỉ khi n là số nguyên tố. Bài chứng minh trừu tượng nghe đáng sợ, nhưng thật ra chỉ gồm hai đoạn ngắn, và mình sẽ đi từng dấu bằng." },
          { html: R`<div class="box def"><span class="lbl">"Khi và chỉ khi" = hai chiều</span>$(\Rightarrow)$ $\mathbb Z_n$ là trường ⇒ $n$ nguyên tố.<br>$(\Leftarrow)$ $n$ nguyên tố ⇒ $\mathbb Z_n$ là trường.</div>`,
            say: "Cụm từ khi và chỉ khi nghĩa là phải chứng minh hai chiều riêng biệt. Chiều thuận, có mũi tên sang phải: giả sử Z n là trường, chứng minh n nguyên tố. Chiều đảo, mũi tên sang trái: giả sử n nguyên tố, chứng minh Z n là trường. Viết thiếu một chiều là mất một nửa điểm." },
          { html: R`<div class="box ex"><span class="lbl">Thử trước với số nhỏ</span>$\mathbb Z_6$: $[2][3]=[0]$ ⇒ không là trường.<br>$\mathbb Z_7$: $[3][5]=[15]=[1]$ ⇒ $[3]^{-1}=[5]$.</div>`,
            say: "Trước khi chứng minh, nhìn hai ví dụ cho dễ hình dung. Với n bằng sáu, là hợp số, lớp hai nhân lớp ba bằng lớp không, nên không thể là trường. Với n bằng bảy, là số nguyên tố, lớp ba nhân lớp năm bằng lớp mười lăm, chia bảy dư một, nên nghịch đảo của lớp ba là lớp năm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Chứng minh hai chiều", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 14: kiểm tra trường</span><span class="chip c2">Chứng minh "khi và chỉ khi"</span></div>`,
            say: "Nhận diện. Đây thuộc dạng mười bốn, kiểm tra cấu trúc, nhưng ở mức tổng quát với n bất kỳ, chứ không phải một số cụ thể. Cho nên không thể liệt kê bảng nhân được, ta phải lập luận. Then chốt là điều kiện mọi phần tử khác không đều có nghịch đảo." },
          { html: R`<div class="chips"><span class="chip c3">Chiều $\Rightarrow$: ước của không</span><span class="chip c4">Chiều $\Leftarrow$: Bézout</span><span class="chip c5">hoặc đơn ánh, hoặc Fermat</span></div>`,
            say: "Chiều thuận có một cách rất tự nhiên là phản chứng bằng ước của không. Chiều đảo có ba cách: cách một dùng đẳng thức Bézout cho số nguyên, cách hai dùng ánh xạ đơn ánh trên tập hữu hạn, cách ba dùng định lý Fermat nhỏ. Mình làm cả ba." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Zn, trường, số nguyên tố và Bézout", scenes: [
        { title: "Công cụ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">§1.3 — vành $\mathbb Z_n$</span>$[a]+[b]=[a+b]$, $[a][b]=[ab]$. $[a]=[b]$ $\iff$ $n$ chia hết $a-b$.</div>`,
            say: "Mục một chấm ba. Z n gồm n lớp đồng dư, từ lớp không đến lớp n trừ một. Cộng và nhân các lớp bằng cộng và nhân đại diện. Hai lớp a và b bằng nhau khi và chỉ khi n chia hết a trừ b. Đặc biệt lớp a bằng lớp không khi n chia hết a." },
          { html: R`<div class="box thm"><span class="lbl">§1.4 — trường</span>Vành giao hoán có $[1]\ne[0]$, và mọi $[a]\ne[0]$ có $[x]$ với $[a][x]=[1]$.</div>`,
            say: "Mục một chấm bốn. Z n là trường khi nó là vành giao hoán có đơn vị lớp một khác lớp không, và mọi lớp khác không đều có nghịch đảo. Các tính chất kết hợp, giao hoán, phân phối, số không, số đối được thừa hưởng từ số nguyên, do phép toán lớp được tính trên đại diện." },
          { html: R`<div class="box def"><span class="lbl">Số nguyên tố</span>$p\ge2$, chỉ có ước dương là $1$ và $p$.<br>Hợp số: $n=ab$ với $1\lt a,b\lt n$.</div>`,
            say: "Nhắc kiến thức phổ thông. Số nguyên tố là số từ hai trở lên, chỉ có ước dương là một và chính nó. Số từ hai trở lên mà không nguyên tố gọi là hợp số, khi đó viết được thành tích a nhân b với a và b đều lớn hơn một và nhỏ hơn n. Cách viết này là chìa khóa của chiều thuận." },
          { html: R`<div class="box thm"><span class="lbl">Bézout cho số nguyên (tương tự §3.4)</span>$\gcd(a,p)=1$ ⇒ có $u,v\in\mathbb Z$:<br>$$ua+vp=1$$</div>`,
            say: "Công cụ quan trọng nhất cho chiều đảo là đẳng thức Bézout cho số nguyên. Nếu a và p nguyên tố cùng nhau thì tồn tại hai số nguyên u và v để u a cộng v p bằng một. Giáo trình phát biểu cho đa thức ở mục ba chấm bốn, còn bản cho số nguyên là kiến thức số học, tìm được bằng thuật toán Euclid." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ $a=3$, $p=7$</span>$7=2\cdot3+1$<br>⇒ $1=7-2\cdot3$<br>⇒ $u=-2$, $v=1$</div>`,
            say: "Ví dụ Bézout với a bằng ba, p bằng bảy. Chia bảy cho ba được hai dư một, nên bảy bằng hai nhân ba cộng một. Suy ra một bằng bảy trừ hai nhân ba. Vậy u bằng trừ hai, v bằng một. Và lớp trừ hai cũng chính là lớp năm, khớp với nghịch đảo ta đã tìm." }
        ]}
      ]},

      /* ================= CHIỀU THUẬN ================= */
      { sec: "Chiều (⇒) — Cách 1: ước của không", title: "Trường thì n phải nguyên tố (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giả sử $n$ <b>không</b> nguyên tố. Chứng minh $\mathbb Z_n$ không là trường. (Nhớ xét $n=1$.)</div>`,
            say: "Chiều thuận. Em hãy dừng video và thử làm trước. Ta chứng minh bằng mệnh đề phản đảo: nếu n không nguyên tố thì Z n không là trường. Nhớ xét trường hợp đặc biệt n bằng một, rồi trường hợp n là hợp số.", wait: 90 },
          { html: R`<div class="box pf">Chứng minh <b>phản đảo</b>: $n$ không nguyên tố ⇒ $\mathbb Z_n$ không là trường.</div><div class="step"><b class="n">1</b><span>$n=1$: $\mathbb Z_1$ chỉ có một phần tử, $[1]=[0]$, trái điều kiện $1\ne0$.</span></div>`,
            say: "Đầu tiên, trường hợp n bằng một. Z một chỉ có một lớp duy nhất, mọi số nguyên đều chia hết cho một, nên lớp một bằng lớp không. Nhưng trường đòi một khác không. Vậy Z một không là trường, và một cũng không phải số nguyên tố, nên khớp với mệnh đề." },
          { html: R`<div class="step"><b class="n">2</b><span>$n$ hợp số: $n=ab$ với $1\lt a,b\lt n$.</span></div><div class="step"><b class="n">3</b><span>$n$ không chia hết $a$, không chia hết $b$ ⇒ $[a],[b]\ne[0]$.</span></div>`,
            say: "Bước hai, giả sử n là hợp số, viết n bằng a nhân b với a, b lớn hơn một và nhỏ hơn n. Bước ba, vì a dương và nhỏ hơn n nên n không chia hết a, do đó lớp a khác lớp không. Tương tự lớp b cũng khác lớp không." },
          { html: R`<div class="step"><b class="n">4</b><span>Nhân hai lớp</span></div>$$[a][b]=[ab]=[n]=[0]$$`,
            say: "Bước bốn. Lớp a nhân lớp b bằng lớp của tích a b, theo định nghĩa phép nhân lớp. Tích a b chính bằng n. Mà n chia hết cho n nên lớp n là lớp không. Vậy hai phần tử khác không nhân nhau ra không, tức là có ước của không. Đúng như ví dụ hai nhân ba bằng không trong Z sáu." },
          { html: R`<div class="step"><b class="n">5</b><span>Giả sử $[a]$ có nghịch đảo $[a]^{-1}$.</span></div>$$[b]=[1][b]$$$$=\big([a]^{-1}[a]\big)[b]$$`,
            say: "Bước năm, phản chứng. Giả sử Z n là trường, thì lớp a khác không nên có nghịch đảo. Khi đó lớp b bằng lớp một nhân lớp b, nhờ tính chất đơn vị. Rồi thay lớp một bằng nghịch đảo của lớp a nhân lớp a, nhờ định nghĩa nghịch đảo." },
          { html: R`<div class="step"><b class="n">6</b><span>Kết hợp, rồi bước 4</span></div>$$=[a]^{-1}\big([a][b]\big)$$$$=[a]^{-1}[0]=[0]$$`,
            say: "Bước sáu. Chuyển dấu ngoặc theo tính kết hợp của phép nhân. Trong ngoặc là lớp a nhân lớp b, bằng lớp không theo bước bốn. Và lớp bất kỳ nhân lớp không bằng lớp không. Vậy lớp b bằng lớp không, trái với bước ba." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận chiều $(\Rightarrow)$</span>$[a]$ không khả nghịch ⇒ $\mathbb Z_n$ không là trường.<br>Vậy: $\mathbb Z_n$ là trường ⇒ $n$ nguyên tố. ✔</div>`,
            say: "Kết luận chiều thuận. Lớp a khác không mà không khả nghịch, nên Z n không là trường. Vậy n không nguyên tố thì Z n không là trường, hay nói cách khác, nếu Z n là trường thì n phải là số nguyên tố. Xong một nửa bài." }
        ]}
      ]},

      /* ================= CHIỀU ĐẢO — CÁCH 1 ================= */
      { sec: "Chiều (⇐) — Cách 1: Bézout", title: "n = p nguyên tố thì mọi [a] ≠ [0] khả nghịch (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$n=p$ nguyên tố, $[a]\ne[0]$. Tìm $\gcd(a,p)$, dùng Bézout để có nghịch đảo của $[a]$.</div>`,
            say: "Chiều đảo, cách một: Bézout. Em hãy dừng video và thử làm theo cách này trước. Lấy n bằng p nguyên tố và một lớp a khác không. Tính ước chung lớn nhất của a và p, viết đẳng thức Bézout, rồi nhìn đẳng thức đó trong Z p.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>Vành giao hoán có đơn vị: thừa hưởng từ $\mathbb Z$; $p\ge2$ nên $[1]\ne[0]$.</span></div>`,
            say: "Bước một, các tiên đề dễ. Z p là vành giao hoán có đơn vị, vì cộng và nhân lớp được tính qua đại diện, nên mọi đẳng thức đúng trong số nguyên vẫn đúng. Vì p từ hai trở lên nên một không chia hết cho p, nghĩa là lớp một khác lớp không. Phải viết câu này." },
          { html: R`<div class="step"><b class="n">2</b><span>Lấy $[a]\ne[0]$ ⇒ $p$ không chia hết $a$.</span></div><div class="step"><b class="n">3</b><span>Ước chung của $a,p$ là ước của $p$: chỉ $1$ hoặc $p$.</span></div>`,
            say: "Bước hai, lấy lớp a khác không, tức là p không chia hết a. Bước ba, gọi d là ước chung lớn nhất của a và p. Vì d chia hết p mà p nguyên tố nên d chỉ có thể là một hoặc p. Nếu d bằng p thì p chia hết a, trái bước hai. Vậy d bằng một." },
          { html: R`<div class="step"><b class="n">4</b><span>Bézout: có $u,v\in\mathbb Z$ với</span></div>$$ua+vp=1$$`,
            say: "Bước bốn, áp dụng đẳng thức Bézout: vì a và p nguyên tố cùng nhau, tồn tại hai số nguyên u và v sao cho u a cộng v p bằng một. Đẳng thức này là một đẳng thức trong số nguyên, bây giờ mình chuyển nó vào Z p." },
          { html: R`<div class="step"><b class="n">5</b><span>Lấy lớp hai vế; $[p]=[0]$.</span></div>$$[u][a]+[v][p]=[1]$$$$[u][a]+[v][0]=[1]$$$$[u][a]=[1]$$`,
            say: "Bước năm, lấy lớp đồng dư của hai vế. Theo định nghĩa phép toán lớp, được lớp u nhân lớp a cộng lớp v nhân lớp p bằng lớp một. Vì p chia hết p nên lớp p là lớp không. Lớp v nhân lớp không bằng lớp không, và cộng lớp không thì không đổi. Còn lại lớp u nhân lớp a bằng lớp một." },
          { html: R`<div class="box pf">Phép nhân giao hoán ⇒ $[a][u]=[u][a]=[1]$.<br>Vậy $[a]^{-1}=[u]$. Mọi $[a]\ne[0]$ khả nghịch ⇒ $\mathbb Z_p$ là trường. $\square$</div>`,
            say: "Phép nhân giao hoán nên lớp a nhân lớp u cũng bằng lớp một. Vậy lớp u chính là nghịch đảo của lớp a. Vì lớp a là một lớp khác không bất kỳ, nên mọi lớp khác không đều khả nghịch. Do đó Z p là trường. Đây là chứng minh trọn vẹn chiều đảo." },
          { html: R`<div class="box ex"><span class="lbl">Thử với $p=7$, $a=3$</span>$(-2)\cdot3+1\cdot7=1$<br>$[3]^{-1}=[-2]=[5]$ ✔</div>`,
            say: "Thử lại bằng số: trừ hai nhân ba cộng một nhân bảy bằng trừ sáu cộng bảy, bằng một. Vậy nghịch đảo của lớp ba là lớp trừ hai, và cộng thêm bảy được lớp năm. Đúng với ví dụ đầu video. Cách này không chỉ chứng minh mà còn tính ra được nghịch đảo." }
        ]}
      ]},

      /* ================= CHIỀU ĐẢO — CÁCH 2 ================= */
      { sec: "Chiều (⇐) — Cách 2: đơn ánh, toàn ánh", title: "Không cần Bézout (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Xét $f([x])=[a][x]$ trên $\mathbb Z_p$. Chứng minh $f$ đơn ánh. Suy ra điều gì?</div>`,
            say: "Cách hai, nếu em quên Bézout. Em hãy dừng video và thử làm theo cách này trước. Xét ánh xạ f biến lớp x thành lớp a nhân lớp x, từ Z p vào Z p. Chứng minh f là đơn ánh. Rồi nghĩ xem, một đơn ánh từ một tập hữu hạn vào chính nó thì có tính chất gì.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Giả sử $[a][x]=[a][y]$ ⇒ $p\mid a(x-y)$.</span></div><div class="step"><b class="n">2</b><span>$p$ nguyên tố, $p\nmid a$ ⇒ $p\mid x-y$ ⇒ $[x]=[y]$.</span></div>`,
            say: "Bước một, giả sử lớp a x bằng lớp a y, tức là p chia hết a x trừ a y, bằng a nhân x trừ y. Bước hai, dùng tính chất số nguyên tố: p chia hết một tích thì chia hết một trong hai thừa số. Mà p không chia hết a, nên p chia hết x trừ y, tức lớp x bằng lớp y. Vậy f đơn ánh." },
          { html: R`<div class="step"><b class="n">3</b><span>$\mathbb Z_p$ có đúng $p$ phần tử ⇒ $f$ đơn ánh là <b>toàn ánh</b>.</span></div><div class="step"><b class="n">4</b><span>Có $[x]$ với $[a][x]=[1]$. ✔</span></div>`,
            say: "Bước ba: Z p có đúng p phần tử. f đơn ánh thì p ảnh đôi một khác nhau, mà chỉ có p chỗ, nên chiếm hết mọi chỗ, tức là toàn ánh. Đây là nguyên lý chuồng bồ câu. Bước bốn: vì toàn ánh nên lớp một cũng có tạo ảnh x, tức lớp a nhân lớp x bằng lớp một. Vậy lớp a khả nghịch." },
          { html: R`<div class="box ex"><span class="lbl">$p=7$, $a=3$: các ảnh $[3x]$</span>$0,3,6,2,5,1,4$<br>đủ cả $0,\dots,6$, có $1$ tại $x=5$.</div>`,
            say: "Minh họa: trong Z bảy, ba nhân x với x từ không đến sáu cho các lớp không, ba, sáu, hai, năm, một, bốn. Đủ cả bảy lớp, không trùng. Lớp một xuất hiện khi x bằng năm. So sánh với Z sáu và lớp hai: các ảnh là không, hai, bốn, không, hai, bốn, bị trùng, nên không có lớp một." }
        ]}
      ]},

      /* ================= CHIỀU ĐẢO — CÁCH 3 ================= */
      { sec: "Chiều (⇐) — Cách 3: Fermat nhỏ", title: "Công thức nghịch đảo (≈ 30 giây)", scenes: [
        { title: "Ngoài giáo trình", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Fermat: $p\nmid a$ ⇒ $a^{p-1}\equiv1\pmod p$. Đọc ra $[a]^{-1}$.</div>`,
            say: "Cách ba, định lý Fermat nhỏ, kiến thức ngoài giáo trình. Em hãy dừng video và thử làm theo cách này trước. Fermat nói: nếu p nguyên tố không chia hết a thì a mũ p trừ một chia p dư một. Từ đó đọc ra nghịch đảo của lớp a.", wait: 60 },
          { html: R`$$[a]\cdot[a]^{p-2}=[a]^{p-1}=[1]$$<div class="callout">⇒ $[a]^{-1}=[a]^{p-2}$</div>`,
            say: "Tách a mũ p trừ một thành a nhân a mũ p trừ hai. Theo Fermat, tích này là lớp một. Vậy nghịch đảo của lớp a chính là lớp a mũ p trừ hai. Cách này ngắn nhất, nhưng chỉ dùng khi đề cho phép trích dẫn định lý Fermat." },
          { html: R`<div class="box ex">$p=7$, $a=3$: $3^5=243=7\cdot34+5$<br>⇒ $[3]^{-1}=[5]$ ✔</div>`,
            say: "Kiểm tra với bảy và ba. Ba mũ năm bằng hai trăm bốn mươi ba. Chia bảy được ba mươi bốn dư năm, vì bảy nhân ba mươi bốn bằng hai trăm ba mươi tám. Vậy nghịch đảo của lớp ba là lớp năm. Cả ba cách đều cho cùng kết quả." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Phần</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>⇒ ước của không</td><td>≈ 2 phút</td><td>luôn dùng</td></tr><tr><td>⇐ 1 Bézout</td><td>≈ 2 phút</td><td>🏆</td></tr><tr><td>⇐ 2 đơn ánh</td><td>≈ 2 phút</td><td>quên Bézout</td></tr><tr><td>⇐ 3 Fermat</td><td>≈ 30 giây</td><td>được trích dẫn</td></tr></table>`,
            say: "So sánh. Chiều thuận chỉ có một cách tự nhiên là phản chứng bằng ước của không, khoảng hai phút. Chiều đảo: Bézout khoảng hai phút, là lựa chọn chính; đơn ánh cũng khoảng hai phút, dùng khi quên Bézout; Fermat ba mươi giây, nhưng phải được phép trích dẫn." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Phản chứng bằng ước của không ($\Rightarrow$), rồi Bézout ($\Leftarrow$).</div>`,
            say: "Cho bài này, thầy khuyên: chiều thuận dùng ước của không, chiều đảo dùng Bézout. Hai đoạn đều ngắn, tự đầy đủ, và dùng đúng công cụ của chương. Lại còn cho cách tính nghịch đảo, rất có ích khi đề hỏi cụ thể trong Z p." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>Muốn chứng minh "mọi phần tử khác $0$ khả nghịch": tìm công thức nghịch đảo, hoặc dùng tập hữu hạn + đơn ánh.</div>`,
            say: "Quy tắc chung khi gặp bài tương tự: muốn chứng minh một vành là trường, hãy tìm cách dựng nghịch đảo, chẳng hạn từ một đẳng thức Bézout. Nếu vành hữu hạn thì còn có đường vòng rất đẹp: chứng minh phép nhân với a là đơn ánh. Còn muốn bác bỏ thì tìm ước của không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh và lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Cấu trúc bài làm</span>1) Chiều $\Rightarrow$. 2) Chiều $\Leftarrow$. 3) Một câu: các tiên đề vành giao hoán thừa hưởng từ $\mathbb Z$, $[1]\ne[0]$.</div>`,
            say: "Mẹo trình bày. Viết hai tiêu đề tách biệt cho hai chiều, đừng gộp vào một đoạn. Ở chiều đảo, thêm một câu các tiên đề vành giao hoán có đơn vị được thừa hưởng từ số nguyên, và lớp một khác lớp không. Chỉ một câu mà người chấm thấy em không quên gì." },
          { html: R`<div class="box thm"><span class="lbl">⚡ Tổng quát</span>Trong $\mathbb Z_n$: $[a]$ khả nghịch $\iff\gcd(a,n)=1$.</div>`,
            say: "Kết quả tổng quát nên nhớ: trong Z n, lớp a khả nghịch khi và chỉ khi a và n nguyên tố cùng nhau. Cùng một chứng minh Bézout cho chiều một, còn chiều kia dùng ước của không. Từ đó thấy ngay khi n nguyên tố thì mọi a khác không đều thỏa." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: $n=1$</span>$\mathbb Z_1$ có $[1]=[0]$ ⇒ không là trường; $1$ không là số nguyên tố.</div>`,
            say: "Bẫy đầu tiên: quên trường hợp n bằng một. Z một chỉ có một phần tử nên lớp một bằng lớp không, không là trường. Và một không phải số nguyên tố, nên mệnh đề vẫn đúng. Một dòng như vậy giúp bài làm trọn vẹn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: chiều $\Leftarrow$</span>Không được viết "$a$ khác $0$ nên có $\dfrac1a$": $\dfrac1a$ không thuộc $\mathbb Z_p$.</div>`,
            say: "Bẫy thứ hai, rất hay gặp: viết lớp a khác không nên nghịch đảo là một phần a. Điều đó sai, vì một phần a là số hữu tỉ chứ không phải lớp đồng dư. Trong Z p, nghịch đảo là một lớp số nguyên, phải tìm bằng Bézout hoặc bằng phép thử, ví dụ nghịch đảo của lớp ba trong Z bảy là lớp năm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài bổ sung 1", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>$$\mathbb Z_n\text{ là trường}\iff n\text{ nguyên tố}$$</div><div class="chips"><span class="chip c1">Hợp số ⇒ $[a][b]=[0]$</span><span class="chip c2">Nguyên tố ⇒ $ua+vp=1$</span></div>`,
            say: "Tóm tắt. Z n là trường khi và chỉ khi n nguyên tố. Hợp số thì có ước của không nên không khả nghịch. Nguyên tố thì đẳng thức Bézout cho nghịch đảo của mọi lớp khác không. Hai ý đó là toàn bộ bài." },
          { html: R`<div class="callout">🎯 Tự luyện: tìm $[2]^{-1}$ và $[4]^{-1}$ trong $\mathbb Z_{11}$ bằng Bézout.</div>`,
            say: "Bài tự luyện: tìm nghịch đảo của lớp hai và lớp bốn trong Z mười một bằng đẳng thức Bézout. Gợi ý: chạy thuật toán Euclid cho mười một và từng số, rồi đi ngược lên để viết một thành tổ hợp của hai số. Kiểm tra bằng phép nhân: tích phải chia mười một dư một." }
        ]}
      ]}
    ]
  };
})();
