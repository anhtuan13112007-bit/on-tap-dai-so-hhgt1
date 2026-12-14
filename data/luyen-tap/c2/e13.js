/* Video giải bài — Chương 2, e13: Bài 13 — Giáo trình (ma trận ngược của mọi ma trận sơ cấp, cấp n) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e13"] = {
    id: "g-e13", title: "Bài 13 — Ma trận ngược của mọi ma trận sơ cấp (chứng minh tổng quát cấp n)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 13 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Một <i>ma trận sơ cấp</i> là ma trận lập từ ma trận đơn vị bằng cách biến đổi sơ cấp trên dòng hay cột. Tìm ma trận ngược của các ma trận sơ cấp.</div>`,
            say: "Chào các bạn. Đây là bài mười ba của giáo trình. Ma trận sơ cấp là ma trận lập từ ma trận đơn vị bằng cách làm một phép biến đổi sơ cấp trên dòng hay trên cột. Đề yêu cầu: tìm ma trận ngược của các ma trận sơ cấp. Chú ý, đề không cho một ma trận cụ thể, mà hỏi chung cho mọi ma trận sơ cấp, với cấp n bất kỳ. Nên đây là một bài chứng minh tổng quát." },
          { html: R`<div class="chips"><span class="chip c1">Mọi cấp $n$</span><span class="chip c2">Cả biến đổi <b>dòng</b> lẫn <b>cột</b></span><span class="chip c3">Cả <b>3 loại</b> biến đổi</span><span class="chip c4">Kết quả: $E^{-1}$ là gì?</span></div><div class="callout">Phải trả lời: ma trận ngược <b>tồn tại</b> (khả nghịch) và <b>bằng bao nhiêu</b>.</div>`,
            say: "Mình gạch chân bốn điều. Một: cấp n bất kỳ. Hai: phải xét cả biến đổi dòng lẫn biến đổi cột. Ba: có ba loại biến đổi, nên có ba loại ma trận sơ cấp. Bốn: kết quả phải nói được hai điều, ma trận sơ cấp có khả nghịch không, và nếu có thì ma trận ngược bằng gì. Bài này không có số, nên trình bày phải chặt chẽ, đúng lý thuyết." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 7 — phiên bản tổng quát", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 7 — biến đổi sơ cấp, ma trận sơ cấp</span>Ví dụ mẫu của dạng chỉ làm một phép cụ thể (cấp 3). Bài 13 là <b>bản tổng quát</b>: mọi cấp, mọi phép, mọi loại.</div><div class="callout">Từ khóa: “ma trận sơ cấp”, “ma trận ngược”.</div>`,
            say: "Nhận diện. Bài này thuộc dạng bảy: biến đổi sơ cấp và ma trận sơ cấp. Ví dụ mẫu của dạng chỉ làm một phép biến đổi cụ thể ở cấp ba, còn bài mười ba là bản tổng quát: mọi cấp, mọi phép, mọi loại. Từ khóa nhận ra là chữ ma trận sơ cấp và chữ ma trận ngược. Kết quả của bài này là cái các bạn dùng làm bảng tra cho mọi bài khác trong dạng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: phép biến đổi ngược — Ch. II §2.7</span><span class="chip c2">Cách 2: kiểm bằng $E_{ij}$ — Ch. II §2.3</span><span class="chip c3">Cách 3: định thức — Ch. V (chỉ cho khả nghịch)</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: dùng phép biến đổi ngược và mệnh đề dòng nhân trái, ở mục hai chấm bảy chương hai. Cách hai: kiểm trực tiếp tích bằng I nhờ các ma trận E i j ở mục hai chấm ba. Cách ba: dùng định thức của chương năm, nhưng cách này chỉ cho biết ma trận khả nghịch, không tìm ra ma trận ngược. Vì vậy nó chỉ là cách phụ." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận ra</span>Đề hỏi về <b>mọi</b> ma trận thuộc một họ (không cho số) ⇒ cần lập luận tổng quát: chọn một công cụ không phụ thuộc cấp $n$ — ở đây là <b>phép ngược</b> và <b>quy tắc nhân $E_{ij}$</b>.</div>`,
            say: "Dấu hiệu nhận ra loại bài này: đề hỏi về mọi ma trận thuộc một họ mà không cho số cụ thể. Khi đó đừng nghĩ đến Gauss Jordan hay phụ hợp, vì chúng phụ thuộc cấp n. Hãy chọn công cụ không phụ thuộc cấp: ở đây là phép biến đổi ngược, và quy tắc nhân của các ma trận E i j. Nhờ vậy lời giải ngắn và đúng với mọi n." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Biến đổi sơ cấp và mệnh đề nhân trái (Ch. II §2.7)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.7 — ba loại và phép ngược</span><table class="mini"><tr><th>Phép $d$</th><th>Phép ngược $d'$</th></tr><tr><td>$D_i\leftrightarrow D_j$</td><td>chính nó</td></tr><tr><td>$\alpha D_i$, $\alpha\neq0$</td><td>$\frac1\alpha D_i$</td></tr><tr><td>$D_i+\alpha D_j$, $i\neq j$</td><td>$D_i-\alpha D_j$</td></tr></table></div>`,
            say: "Lý thuyết thứ nhất, mục hai chấm bảy. Mỗi phép biến đổi sơ cấp d có một phép biến đổi ngược d phẩy, cùng loại, sao cho làm d rồi làm d phẩy thì về như cũ. Đổi chỗ hai dòng: phép ngược là chính nó, vì đổi hai lần thì về như cũ. Nhân dòng i với alpha khác không: phép ngược là nhân với một chia alpha. Cộng alpha lần dòng j vào dòng i: phép ngược là trừ alpha lần dòng j." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề (Ch. II §2.7)</span>Với mọi ma trận $M$ cùng cấp: $d(M)=d(I)\cdot M$ (dòng: nhân <b>trái</b>), $\;c(M)=M\cdot c(I)$ (cột: nhân <b>phải</b>).</div>`,
            say: "Lý thuyết thứ hai, mệnh đề then chốt. Làm một phép biến đổi dòng d lên ma trận M bất kỳ, kết quả bằng d của I nhân M, tức là nhân trái M với ma trận sơ cấp. Làm một phép biến đổi cột c lên M thì kết quả bằng M nhân c của I, tức nhân phải. Cách một của bài này dựa hoàn toàn vào mệnh đề này, áp dụng cho chính M bằng E." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — ma trận ngược</span>$E$ khả nghịch nếu có $X$ sao cho $EX=I$ <b>và</b> $XE=I$; khi đó $X=E^{-1}$.</div><div class="callout">Phải kiểm cả hai phía (hoặc dùng cách chứng minh cho cả hai phía).</div>`,
            say: "Lý thuyết thứ ba, định nghĩa ma trận ngược, mục hai chấm bốn. Ma trận E gọi là khả nghịch nếu tồn tại ma trận X sao cho E nhân X bằng I và X nhân E cũng bằng I. Khi đó X gọi là E nghịch đảo. Hãy nhớ phải có cả hai phía. Trong lời giải, ta sẽ chứng minh cả hai phía một cách rõ ràng." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — $E_{ij}$</span>$E_{ij}$ có đúng một số 1 ở ô $(i,j)$. $$E_{ij}E_{kl}=\begin{cases}E_{il}&j=k\\O&j\neq k\end{cases}$$ Suy ra $E_{ij}^2=O$ khi $i\neq j$; $E_{ii}^2=E_{ii}$.</div>`,
            say: "Lý thuyết thứ tư, cho cách hai. E i j là ma trận chỉ có số một ở dòng i cột j, các ô khác bằng không. Quy tắc nhân: E i j nhân E k l bằng E i l nếu chỉ số giữa j và k bằng nhau, còn nếu khác nhau thì bằng ma trận không. Hệ quả: nếu i khác j thì bình phương của E i j bằng ma trận không. Còn E i i nhân E i i thì bằng chính E i i." },
          { html: R`<div class="box def"><span class="lbl">Ba dạng ma trận sơ cấp cấp $n$</span><div class="step"><b class="n">1</b><span>Đổi chỗ $D_i,D_j$: $P_{ij}=$ $I$ đổi dòng $i,j$.</span></div><div class="step"><b class="n">2</b><span>$\alpha D_i$: ma trận <b>chéo</b>, $\alpha$ ở vị trí $i$:</span></div>$$\operatorname{diag}(1,\dots,\alpha,\dots,1)$$<div class="step"><b class="n">3</b><span>$D_i+\alpha D_j$: $\ I+\alpha E_{ij}$ ($i\neq j$).</span></div></div>`,
            say: "Ba dạng ma trận sơ cấp cấp n, viết theo ngôn ngữ vừa học. Loại một là I với hai dòng i và j đổi chỗ, ký hiệu P i j. Loại hai là ma trận chéo có các số một trên đường chéo, riêng vị trí i là alpha. Loại ba là I cộng alpha lần E i j, với i khác j, vì phép đê i cộng alpha đê j đặt số alpha vào ô dòng i cột j. Ba dạng này cho ta nói gọn mọi thứ ở cấp n." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Phép biến đổi ngược", title: "Chứng minh tổng quát bằng mệnh đề nhân trái (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cho $E=d(I)$, $d'$ là phép ngược của $d$. Dùng mệnh đề $d'(M)=d'(I)M$ với $M=E$ để chứng minh $d'(I)E=I$.</div>`,
            say: "Cách một. Các bạn hãy dừng video và thử làm theo cách này trước. Cho E bằng d của I, và d phẩy là phép ngược của d. Hãy dùng mệnh đề d phẩy của M bằng d phẩy của I nhân M, áp dụng cho M bằng E, để chứng minh d phẩy của I nhân E bằng I. Làm xong thì bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đặt $E=d(I)$ và $d'$ là phép ngược của $d$.</span></div><div class="callout">Định nghĩa phép ngược: $d'(d(M))=M$ và $d(d'(M))=M$ với mọi $M$.</div>`,
            say: "Bước một: đặt E bằng d của I, và d phẩy là phép biến đổi ngược của d. Theo định nghĩa phép ngược, làm d rồi d phẩy, hoặc d phẩy rồi d, đều đưa ma trận về như cũ, với mọi ma trận M. Ta sẽ dùng cả hai tính chất này, mỗi tính chất cho một phía của định nghĩa ma trận ngược." },
          { html: R`<div class="step"><b class="n">2</b><span>Áp dụng mệnh đề cho phép $d'$ và $M=E$:</span></div>$$d'(E)=d'(I)\cdot E$$`,
            say: "Bước hai: áp dụng mệnh đề nhân trái cho phép d phẩy và ma trận M bằng E. Mệnh đề nói rằng làm d phẩy lên E cho kết quả bằng d phẩy của I nhân E. Đây là đẳng thức đầu tiên. Vế trái là d phẩy của E, vế phải là tích hai ma trận." },
          { html: R`<div class="step"><b class="n">3</b><span>Mặt khác $E=d(I)$ nên:</span></div>$$d'(E)=d'(d(I))=I$$<div class="callout">Hai đẳng thức ⇒ $\ d'(I)\cdot E=I$.</div>`,
            say: "Bước ba: mặt khác, E bằng d của I, nên d phẩy của E bằng d phẩy của d của I. Làm phép rồi làm phép ngược thì về như cũ, nên bằng I. Ghép hai đẳng thức, ta được d phẩy của I nhân E bằng I. Vậy ma trận d phẩy của I là nghịch đảo của E ở phía bên trái." },
          { html: R`<div class="step"><b class="n">4</b><span>Phía bên kia: áp dụng mệnh đề cho phép $d$ và $M=d'(I)$:</span></div>$$d\big(d'(I)\big)=d(I)\cdot d'(I)=E\,d'(I)$$<div class="callout">Mà $d(d'(I))=I$ ⇒ $\ E\,d'(I)=I$.</div>`,
            say: "Bước bốn: phía bên phải. Áp dụng mệnh đề nhân trái cho phép d và ma trận M bằng d phẩy của I. Ta có d của d phẩy của I bằng d của I nhân d phẩy của I, tức là E nhân d phẩy của I. Mà làm d phẩy rồi làm d thì về như cũ, nên vế trái bằng I. Suy ra E nhân d phẩy của I cũng bằng I." },
          { html: R`<div class="box thm"><span class="lbl">Kết luận cho mọi phép dòng</span>$E$ khả nghịch và $$E^{-1}=d'(I)$$ — ma trận ngược của ma trận sơ cấp là <b>ma trận sơ cấp của phép ngược</b>.</div>`,
            say: "Kết luận. Ta có d phẩy của I nhân E bằng I và E nhân d phẩy của I cũng bằng I. Theo định nghĩa, E khả nghịch và E nghịch đảo bằng d phẩy của I. Nói bằng lời: ma trận ngược của ma trận sơ cấp chính là ma trận sơ cấp của phép biến đổi ngược. Chứng minh này không phụ thuộc cấp n, cũng không phụ thuộc loại phép biến đổi." },
          { html: R`<div class="step"><b class="n">5</b><span><b>Loại 1</b> — đổi chỗ: $d'=d$ ⇒ $\;P_{ij}^{-1}=P_{ij}$.</span></div><div class="callout">Kiểm: $P_{ij}\cdot P_{ij}=d(P_{ij})=d(d(I))=I$.</div>`,
            say: "Bây giờ viết cụ thể cho từng loại. Loại một, đổi chỗ hai dòng: phép ngược của đổi chỗ chính là đổi chỗ, nên P i j nghịch đảo bằng chính P i j. Kiểm bằng mệnh đề: P i j nhân P i j bằng d của P i j, bằng d của d của I, bằng I. Tức là bình phương của P i j bằng ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">6</b><span><b>Loại 2</b> — nhân dòng $i$ với $\alpha\neq0$: phép ngược là $\frac1\alpha D_i$.</span></div>$$\operatorname{diag}(1,\dots,\alpha,\dots,1)^{-1}$$$$=\operatorname{diag}(1,\dots,\tfrac1\alpha,\dots,1)$$`,
            say: "Loại hai, nhân dòng i với alpha khác không. Phép ngược là nhân dòng i với một chia alpha. Alpha khác không nên một chia alpha có nghĩa. Vậy nghịch đảo của ma trận chéo có alpha ở vị trí i là ma trận chéo cùng dạng, nhưng vị trí i là một chia alpha. Đây là lý do đề nhất định yêu cầu alpha khác không: nếu alpha bằng không thì không còn phép ngược." },
          { html: R`<div class="step"><b class="n">7</b><span><b>Loại 3</b> — cộng bội: phép ngược là $D_i-\alpha D_j$.</span></div>$$(I+\alpha E_{ij})^{-1}=I-\alpha E_{ij}\qquad(i\neq j)$$`,
            say: "Loại ba, cộng alpha lần dòng j vào dòng i. Phép ngược là trừ alpha lần dòng j khỏi dòng i. Ma trận sơ cấp của phép ngược là I trừ alpha E i j. Vậy nghịch đảo của I cộng alpha E i j là I trừ alpha E i j. Ma trận ngược chỉ khác ma trận ban đầu ở dấu của số alpha." },
          { html: R`<div class="step"><b class="n">8</b><span><b>Biến đổi cột</b>: $c(I)$ cũng là ma trận sơ cấp của một phép <b>dòng</b>.</span></div><div class="callout">$C_i\leftrightarrow C_j$ cho $P_{ij}$; $\alpha C_i$ cho $\operatorname{diag}$; $C_i+\alpha C_j$ cho $I+\alpha E_{ji}$ (ô $(j,i)$).</div>`,
            say: "Còn biến đổi cột thì sao? Làm một phép biến đổi cột lên I cho ra một ma trận mà ta cũng nhận được bằng một phép biến đổi dòng. Đổi chỗ hai cột cho P i j. Nhân cột i với alpha cho ma trận chéo như trên. Cộng alpha lần cột j vào cột i đặt alpha ở ô dòng j cột i, tức là I cộng alpha E j i, cũng là loại ba. Vậy mọi ma trận sơ cấp theo cột đã nằm trong ba dạng trên, nên kết quả như nhau." },
          { html: R`<div class="box ex"><span class="lbl">Đáp số</span>Mọi ma trận sơ cấp khả nghịch; $E^{-1}$ là ma trận sơ cấp của phép <b>ngược</b>:</div>$$P_{ij}^{-1}=P_{ij}$$$$(I+\alpha E_{ij})^{-1}=I-\alpha E_{ij}$$<div class="callout">Ma trận chéo: $\alpha\to\frac1\alpha$ ở ô $(i,i)$.</div>`,
            say: "Đáp số của bài mười ba. Mọi ma trận sơ cấp đều khả nghịch, và ma trận ngược là ma trận sơ cấp của phép biến đổi ngược. Cụ thể: ma trận đổi chỗ hai dòng là nghịch đảo của chính nó; ma trận chéo thì nghịch đảo từng phần tử trên đường chéo, tức alpha thành một chia alpha; ma trận I cộng alpha E i j có nghịch đảo là I trừ alpha E i j." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Kiểm trực tiếp bằng E_ij", title: "Dùng E_ij E_kl = δ_jk E_il (≈ 4 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Nhân $(I+\alpha E_{ij})(I-\alpha E_{ij})$ bằng quy tắc $E_{ij}E_{kl}$ rồi kết luận về loại 3.</div>`,
            say: "Cách hai. Các bạn hãy dừng video và thử làm theo cách này trước. Dùng quy tắc nhân E i j với E k l, hãy nhân I cộng alpha E i j với I trừ alpha E i j và xem kết quả bằng gì.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Loại 3, nhân ra:</span></div>$$(I+\alpha E_{ij})(I-\alpha E_{ij})=I-\alpha E_{ij}+\alpha E_{ij}-\alpha^2E_{ij}E_{ij}$$`,
            say: "Bước một, loại ba. Nhân từng số hạng. I nhân I bằng I. I nhân trừ alpha E i j bằng trừ alpha E i j. Alpha E i j nhân I bằng alpha E i j. Và alpha E i j nhân trừ alpha E i j bằng trừ alpha bình phương nhân E i j nhân E i j. Hai số hạng ở giữa là trừ alpha E i j và cộng alpha E i j, triệt tiêu nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>$E_{ij}E_{ij}$: chỉ số giữa $j$ và $i$ — <b>khác nhau</b> (vì $i\neq j$) ⇒ $E_{ij}^2=O$.</span></div>$$I-\alpha^2E_{ij}^2=I-O=I$$`,
            say: "Bước hai: tính E i j nhân E i j theo quy tắc. Ở đây k bằng i, l bằng j, chỉ số giữa là j và i. Vì i khác j, hai chỉ số này khác nhau, nên tích bằng ma trận không. Do đó phần còn lại I trừ alpha bình phương nhân ma trận không, bằng I. Vậy I cộng alpha E i j nhân I trừ alpha E i j bằng I." },
          { html: R`<div class="step"><b class="n">3</b><span>Đảo thứ tự: thay $\alpha$ bởi $-\alpha$ trong chính phép tính trên.</span></div>$$(I-\alpha E_{ij})(I+\alpha E_{ij})=I-\alpha^2E_{ij}^2=I$$<div class="callout">Hai phía đều bằng $I$ ⇒ $(I+\alpha E_{ij})^{-1}=I-\alpha E_{ij}$.</div>`,
            say: "Bước ba: phía còn lại. Nhân I trừ alpha E i j với I cộng alpha E i j, ta chỉ cần thay alpha bằng trừ alpha trong phép tính vừa làm, kết quả vẫn là I. Hai phía đều bằng ma trận đơn vị, nên theo định nghĩa, ma trận ngược của I cộng alpha E i j là I trừ alpha E i j. Điều kiện i khác j là bắt buộc để bình phương của E i j bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>Loại 2: hai ma trận chéo nhân nhau <b>từng phần tử trên đường chéo</b>. Gọi $D=\operatorname{diag}(\dots,\alpha,\dots)$, $D'=\operatorname{diag}(\dots,\tfrac1\alpha,\dots)$.</span></div>$$DD'=\operatorname{diag}(\dots,\alpha\cdot\tfrac1\alpha,\dots)=I$$`,
            say: "Bước bốn, loại hai. Nhân hai ma trận chéo thì được ma trận chéo mà phần tử đường chéo là tích từng phần tử tương ứng. Vị trí k khác i: một nhân một bằng một. Vị trí i: alpha nhân một chia alpha bằng một, và điều này có nghĩa vì alpha khác không. Vậy tích bằng I; thứ tự ngược lại cũng thế vì phép nhân số giao hoán." },
          { html: R`<div class="step"><b class="n">5</b><span>Loại 1: $P_{ij}$ có số 1 ở đường chéo (trừ vị trí $i,j$) và ở ô $(i,j)$, $(j,i)$.</span></div>$$P_{ij}=\sum_{k\neq i,j}E_{kk}+E_{ij}+E_{ji}$$`,
            say: "Bước năm, loại một. Ma trận đổi chỗ P i j có số một ở các ô đường chéo, trừ hai vị trí i và j, và có số một ở hai ô dòng i cột j và dòng j cột i. Viết bằng ngôn ngữ E i j, đó là tổng các E k k với k khác i và j, cộng E i j, cộng E j i. Bây giờ ta bình phương ma trận này." },
          { html: R`<div class="callout">Các tích chéo như $E_{kk}E_{ij}$ ($k\neq i,j$) đều bằng $O$ vì chỉ số không khớp.</div>$$P_{ij}^2=\sum_{k\neq i,j}E_{kk}+E_{ij}E_{ji}+E_{ji}E_{ij}$$$$=\sum_{k\neq i,j}E_{kk}+E_{ii}+E_{jj}$$`,
            say: "Bước sáu: bình phương. Các tích chéo như E k k nhân E i j, với k khác i và j, đều bằng ma trận không vì chỉ số không khớp. Cũng vậy, E i j nhân E i j và E j i nhân E j i bằng không. Còn lại tổng các E k k, cộng E i j nhân E j i, cộng E j i nhân E i j. Theo quy tắc, E i j nhân E j i bằng E i i, và E j i nhân E i j bằng E j j." },
          { html: R`<div class="callout">Cộng đủ các $E_{kk}$:</div>$$\sum_{k\neq i,j}E_{kk}+E_{ii}+E_{jj}=\sum_{k=1}^nE_{kk}=I$$<div class="box ex"><span class="lbl">Kết luận Cách 2</span>$P_{ij}^2=I$ ⇒ $P_{ij}^{-1}=P_{ij}$. Cùng đáp số với Cách 1.</div>`,
            say: "Cộng đủ các E k k, cho k chạy từ một đến n, ta được ma trận đơn vị. Vậy bình phương của P i j bằng I, nên P i j nghịch đảo bằng chính nó. Ba loại đều đã kiểm bằng phép nhân trực tiếp, cùng đáp số như cách một. Cách hai chậm hơn một chút vì phải viết từng loại, nhưng nó là cách kiểm tra rất chắc." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Định thức", title: "Chỉ cho biết khả nghịch (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $\det$ của ba loại ma trận sơ cấp (không cần tìm $E^{-1}$). Có kết luận được gì?</div>`,
            say: "Cách ba. Các bạn hãy dừng video và thử làm theo cách này trước. Hãy tính định thức của ba loại ma trận sơ cấp, và xem định thức giúp ta kết luận được điều gì về ma trận ngược.", wait: 60 },
          { html: R`<table class="mini"><tr><th>Loại</th><th>$E$</th><th>$\det E$</th></tr><tr><td>1</td><td>$P_{ij}$</td><td>$-1$</td></tr><tr><td>2</td><td>chéo, $\alpha$ ở ô $(i,i)$</td><td>$\alpha$</td></tr><tr><td>3</td><td>$I+\alpha E_{ij}$ (tam giác)</td><td>$1$</td></tr></table>`,
            say: "Loại một, ma trận đổi chỗ, nhận được từ I bằng một lần đổi chỗ hai dòng, nên định thức đổi dấu, bằng trừ một. Loại hai, ma trận chéo, định thức bằng tích các phần tử chéo, tức là alpha. Loại ba, I cộng alpha E i j là ma trận tam giác với các số một trên đường chéo, nên định thức bằng một. Cả ba định thức đều khác không." },
          { html: R`<div class="box warn"><span class="lbl">Giới hạn của Cách 3</span>$\det E\neq0$ ⇒ $E$ <b>khả nghịch</b> (Ch. V). Nhưng đề hỏi <b>ma trận ngược</b>: phải dùng Cách 1 hoặc 2 để tìm $E^{-1}$.</div>`,
            say: "Kết luận của cách ba. Định thức khác không thì ma trận khả nghịch, theo chương năm. Vậy cách này cho ta kết luận ma trận sơ cấp khả nghịch, mất khoảng một phút. Nhưng đề yêu cầu tìm ma trận ngược, chứ không chỉ hỏi khả nghịch. Muốn có công thức của ma trận ngược vẫn phải dùng cách một hoặc cách hai. Vì vậy cách ba chỉ là cách phụ, dùng để kiểm lại." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh ba cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. Phép ngược</td><td>Ch. II §2.7</td><td>≈ 4 phút</td><td><b>Lời giải chính</b> (tổng quát)</td></tr><tr><td>2. Kiểm $E_{ij}$</td><td>Ch. II §2.3</td><td>≈ 4 phút</td><td>kiểm từng loại</td></tr><tr><td>3. Định thức</td><td>Ch. V</td><td>≈ 1 phút</td><td>chỉ biết khả nghịch</td></tr></table>`,
            say: "Chọn cách nào? Cách một và cách hai đều mất khoảng bốn phút, nhưng cách một cho lời giải tổng quát, ngắn gọn, đầy đủ cả hai phía, nên là lời giải chính. Cách hai dùng để kiểm lại từng loại trong khoảng ba mươi giây. Cách ba chỉ một phút nhưng không cho ra ma trận ngược, nên chỉ nói được khả nghịch." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Quy tắc chung khi thi</span>Bài hỏi về <b>mọi</b> ma trận trong một họ: trình bày bằng <b>phép ngược</b> (Cách 1) kèm <b>bảng 3 loại</b>; kiểm lại bằng $E_{ij}$ (Cách 2) nếu còn thời gian. Đề hỏi <b>khả nghịch</b> thôi mới dùng định thức.</div>`,
            say: "Quy tắc chung khi thi. Gặp bài hỏi ma trận ngược của một họ ma trận sơ cấp, trình bày bằng phép ngược, viết thêm bảng ba loại để giám khảo nhìn thấy ngay đáp số. Nếu còn thời gian, kiểm bằng E i j cho loại ba. Nếu đề chỉ hỏi chứng minh ma trận sơ cấp khả nghịch, định thức khác không là đủ, nhưng nhớ nêu rõ định thức của từng loại. Bài tìm ma trận ngược thì không được chỉ dùng định thức." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Bảng nhớ và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Bảng nhớ 3 câu</span><b>Đổi chỗ</b> → chính nó. &nbsp; <b>Nhân $\alpha$</b> → nhân $\frac1\alpha$. &nbsp; <b>Cộng $\alpha$ lần</b> → cộng $-\alpha$ lần.</div><div class="callout">Ma trận ngược <b>luôn</b> là ma trận sơ cấp, cùng loại với $E$.</div>`,
            say: "Mẹo nhìn nhanh: bảng nhớ ba câu. Đổi chỗ thì ngược lại là chính nó. Nhân với alpha thì ngược lại là nhân với một chia alpha. Cộng alpha lần thì ngược lại là cộng trừ alpha lần. Và nhớ thêm: ma trận ngược của ma trận sơ cấp luôn là ma trận sơ cấp, cùng loại. Đây là một tính chất đẹp, vì nó cho phép ta đưa ma trận về I rồi quay ngược lại." },
          { html: R`<div class="box warn"><span class="lbl">Dòng và cột cho cùng tập</span>$C_i+\alpha C_j$ trên $I$ cho cùng ma trận với $D_j+\alpha D_i$ trên $I$ — không cần làm lại cho cột; chỉ <b>đảo</b> hai chỉ số.</div>`,
            say: "Mẹo thứ hai. Ma trận sơ cấp theo cột cũng là ma trận sơ cấp theo dòng. Cụ thể, cột i cộng alpha cột j trên I cho cùng ma trận với dòng j cộng alpha dòng i trên I, chỉ đảo hai chỉ số. Nên em không cần giải lại bài cho trường hợp cột, chỉ cần nói một câu như thế. Điều này cũng giải thích vì sao ở cấp hai, năm dạng của biến đổi dòng đã đủ cho cả biến đổi cột, như bài tập lý thuyết số một sẽ cho thấy." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Cấp 3, $E=I+5E_{13}$ (phép $D_1+5D_3$): $E^{-1}=I-5E_{13}$. Kiểm ô $(1,3)$ của $EE^{-1}$: $5\cdot1+1\cdot(-5)=0$ ✔; các ô khác như $I$.</div>`,
            say: "Cách thử lại nhanh. Lấy một trường hợp cụ thể ở cấp ba: I cộng năm E một ba, tức phép đê một cộng năm đê ba. Ma trận ngược là I trừ năm E một ba. Kiểm tích: chỉ ô dòng một cột ba có thể khác không, bằng năm nhân một, cộng một nhân trừ năm, bằng không. Các ô khác y như ma trận đơn vị, nên tích bằng I. Ba mươi giây là xong." },
          { html: R`<div class="box warn"><span class="lbl">Lỗi hay gặp</span><div class="step"><b class="n">1</b><span>Chỉ chứng minh <b>một phía</b> ($d'(I)E=I$) rồi quên phía kia.</span></div><div class="step"><b class="n">2</b><span>Lấy $\alpha=0$ cho loại nhân (không phải biến đổi sơ cấp, không khả nghịch).</span></div><div class="step"><b class="n">3</b><span>Quên điều kiện $i\neq j$ ở loại 3 (nếu $i=j$ thì $E_{ii}^2=E_{ii}\neq O$).</span></div></div>`,
            say: "Ba lỗi hay gặp. Một: chỉ chứng minh một phía, tức d phẩy của I nhân E bằng I, rồi quên phía còn lại, trong khi định nghĩa đòi cả hai phía. Hai: cho alpha bằng không ở loại nhân dòng, khi đó đó không còn là phép biến đổi sơ cấp và ma trận không khả nghịch. Ba: quên điều kiện i khác j ở loại ba. Nếu i bằng j thì E i i bình phương vẫn là E i i, khác ma trận không, và phép tính ở cách hai không còn đúng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Mọi ma trận sơ cấp khả nghịch và $E^{-1}=d'(I)$:</div>$$P_{ij}^{-1}=P_{ij}$$$$(I+\alpha E_{ij})^{-1}=I-\alpha E_{ij}$$<div class="callout">Ma trận chéo: $\alpha\to\frac1\alpha$ ở ô $(i,i)$.</div>`,
            say: "Tổng kết bài mười ba. Mọi ma trận sơ cấp đều khả nghịch, và ma trận ngược bằng d phẩy của I, tức là ma trận sơ cấp của phép ngược. Cụ thể: đổi chỗ thì nghịch đảo là chính nó; nhân alpha thì nghịch đảo là một chia alpha; cộng alpha lần thì nghịch đảo là cộng trừ alpha lần. Và lời giải ngắn nhất là Cách một." },
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ</span><div class="step"><b class="n">1</b><span>Chứng minh bằng $d'(E)=d'(I)E$ (nhân trái) — đủ <b>hai phía</b>.</span></div><div class="step"><b class="n">2</b><span>Kiểm lại bằng $E_{ij}E_{kl}$: $E_{ij}^2=O$ khi $i\neq j$.</span></div><div class="step"><b class="n">3</b><span>Định thức chỉ cho biết khả nghịch.</span></div></div>`,
            say: "Ba điều cần nhớ. Một: chứng minh bằng phép ngược và mệnh đề nhân trái, nhớ làm đủ hai phía. Hai: kiểm lại bằng quy tắc nhân của E i j, ở đó bình phương của E i j bằng ma trận không khi i khác j. Ba: định thức chỉ cho biết ma trận khả nghịch, không cho ma trận ngược. Bài mười lăm sẽ dùng chính kết quả bài này để so sánh ma trận ngược của hai ma trận khác nhau một phép đổi dòng." }
        ]}
      ]}
    ]
  };
})();
