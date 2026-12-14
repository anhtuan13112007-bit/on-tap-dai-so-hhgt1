/* Video giải bài — Chương 2, e14: Bài 14 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e14"] = {
    id: "g-e14", title: "Bài 14 — từ PQR = I tìm Q nghịch đảo (bẫy RP hay PR?)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 14 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $P,Q,R$ là các ma trận khả nghịch, cùng cấp. Giả sử $PQR=I$. Hãy biểu diễn $Q^{-1}$ qua $P,R$.</div>`,
            say: "Chào em. Đây là video giải Bài mười bốn của giáo trình, chương hai. Đề cho ba ma trận P, Q, R khả nghịch, cùng cấp, thỏa P nhân Q nhân R bằng I. Yêu cầu: biểu diễn Q mũ trừ một qua P và R. Bài này ngắn, nhưng có một cái bẫy rất kinh điển về thứ tự nhân, nên thầy sẽ đi thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">$P,Q,R$ <b>khả nghịch</b></span><span class="chip c2">$PQR=I$</span><span class="chip c3">Tìm $Q^{-1}$ qua $P,R$</span></div><div class="callout">Phép nhân ma trận <b>không giao hoán</b>: $RP$ và $PR$ thường khác nhau. Đây là chỗ dễ sai nhất.</div>`,
            say: "Thầy gạch chân. Một: ba ma trận đều khả nghịch, nên ta được dùng nghịch đảo của từng ma trận. Hai: P Q R bằng I. Ba: kết quả chỉ chứa P và R, không có Q. Và một điều phải nhớ suốt bài: phép nhân ma trận không giao hoán, nên R nhân P và P nhân R thường là hai ma trận khác nhau. Cả bài là chuyện chọn đúng thứ tự." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 và ba cách cho cả bài", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 5 — ma trận ngược từ tích bằng $I$</span>Tích các ma trận khả nghịch $=I$ ⇒ “bóc” từng ma trận bằng cách nhân với nghịch đảo <b>đúng phía</b>.</div><div class="chips"><span class="chip c1">Cách 1: bóc từng ma trận — Ch. II §2.4</span><span class="chip c2">Cách 2: nghịch đảo của tích — §2.4</span><span class="chip c3">Cách 3: hoán vị vòng — §2.4</span></div>`,
            say: "Bài này thuộc dạng năm: ma trận nghịch đảo, cụ thể là suy ra từ một tích bằng I. Có ba cách, đều dựa trên mục hai chấm bốn của chương hai. Cách một: bóc lần lượt từng ma trận, nhân với nghịch đảo đúng phía. Cách hai: dùng công thức nghịch đảo của một tích. Cách ba: hoán vị vòng, dựa trên việc tích bằng I thì đổi vòng các thừa số vẫn bằng I. Cuối video em sẽ biết cách nào nhanh nhất." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho ba cách", scenes: [
        { title: "Định nghĩa, nhân đúng phía, nghịch đảo của tích", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — định nghĩa</span>$X$ khả nghịch nếu có $X^{-1}$ với $XX^{-1}=X^{-1}X=I$.</div><div class="callout">Hệ quả: $X^{-1}X=I$ nghĩa là nhân $X^{-1}$ vào <b>bên trái</b> của $X$ thì thành $I$; $XX^{-1}=I$: nhân vào <b>bên phải</b>.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục hai chấm bốn. Ma trận X khả nghịch nếu có X mũ trừ một sao cho X nhân X mũ trừ một và X mũ trừ một nhân X đều bằng I. Hệ quả cho bài này: muốn triệt tiêu X ở bên trái một biểu thức, ta nhân X mũ trừ một vào bên trái; muốn triệt tiêu X ở bên phải, ta nhân X mũ trừ một vào bên phải." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.4 (ii)</span>$(XY)^{-1}=Y^{-1}X^{-1}$ — <b>đảo thứ tự</b>.</div><div class="callout">Ba thừa số: $(PQR)^{-1}=R^{-1}Q^{-1}P^{-1}$. Và $I^{-1}=I$.</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm bốn, tính chất hai: nghịch đảo của tích X Y bằng Y mũ trừ một nhân X mũ trừ một, nghĩa là phải đảo thứ tự. Mở rộng cho ba thừa số: nghịch đảo của P Q R bằng R mũ trừ một, nhân Q mũ trừ một, nhân P mũ trừ một. Ngoài ra nghịch đảo của ma trận đơn vị I là chính I, vì I nhân I bằng I." },
          { html: R`<div class="box def"><span class="lbl">Tính kết hợp — Ch. II §2.3</span>$(XY)Z=X(YZ)$: được nhóm lại tùy ý, nhưng <b>không đổi thứ tự</b>.</div>`,
            say: "Lý thuyết thứ ba, chương hai mục hai chấm ba: phép nhân ma trận có tính kết hợp, nghĩa là X Y nhân Z bằng X nhân Y Z, em được nhóm các thừa số lại tùy ý. Nhưng không được đổi thứ tự các thừa số, vì không có tính giao hoán. Tính kết hợp cho phép viết P Q R là P nhân, trong ngoặc, Q R." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Bóc từng ma trận (≈ 2 phút)", title: "Nhân trái P⁻¹, nhân phải P", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Từ $PQR=I$: nhân trái $P^{-1}$, rồi nhân phải một ma trận thích hợp để được dạng $Q\cdot(\dots)=I$.</div>`,
            say: "Cách một, cách an toàn nhất. Em hãy dừng video và thử làm theo cách này trước: từ P Q R bằng I, nhân trái với P mũ trừ một, rồi nhân phải với một ma trận thích hợp để được dạng Q nhân một ma trận bằng I. Gợi ý: sau bước đầu, em có Q R bằng P mũ trừ một.", wait: 90 },
          { html: R`$$PQR=I$$Nhân <b>bên trái</b> hai vế với $P^{-1}$:$$P^{-1}(PQR)=P^{-1}I$$`,
            say: "Bước một: nhân bên trái cả hai vế với P mũ trừ một. Vế trái là P mũ trừ một nhân P Q R. Vế phải là P mũ trừ một nhân I, bằng P mũ trừ một. Ta nhân bên trái vì ma trận P đứng ở ngoài cùng bên trái của tích P Q R." },
          { html: R`Tính kết hợp: $P^{-1}(PQR)=(P^{-1}P)QR=I\cdot QR=QR$.$$QR=P^{-1}$$`,
            say: "Bước hai: dùng tính kết hợp. P mũ trừ một nhân P Q R bằng, trong ngoặc, P mũ trừ một nhân P, rồi nhân Q R. P mũ trừ một nhân P bằng I, và I nhân Q R bằng Q R. Vậy Q R bằng P mũ trừ một. Ta đã bóc được P ra khỏi tích." },
          { html: R`Nhân <b>bên phải</b> hai vế với $P$ (để $P^{-1}$ thành $I$):$$(QR)\,P=P^{-1}P=I$$`,
            say: "Bước ba: nhân bên phải cả hai vế với P. Vế phải là P mũ trừ một nhân P, bằng I. Vế trái là Q R nhân P. Ta nhân bên phải chứ không nhân bên trái, vì P mũ trừ một đứng ở bên trái P: nhân P vào bên phải mới ghép thành P mũ trừ một nhân P bằng I. Đây là chỗ thứ tự quyết định." },
          { html: R`Nhóm lại theo tính kết hợp:$$Q\,(RP)=I$$<div class="callout">Có dạng $Q\cdot X=I$ với $X=RP$.</div>`,
            say: "Bước bốn: nhóm các thừa số bằng tính kết hợp. Q R nhân P bằng Q nhân, trong ngoặc, R P. Vậy Q nhân R P bằng I. Đây đúng là dạng Q nhân một ma trận bằng I, với ma trận đó là R nhân P, theo thứ tự R trước, P sau, giữ nguyên thứ tự đã xuất hiện." },
          { html: R`Phía còn lại: từ $PQR=I$ nhân <b>phải</b> $R^{-1}$: $PQ=R^{-1}$. Khi đó$$(RP)\,Q=R\,(PQ)=R\,R^{-1}=I$$`,
            say: "Bước năm: định nghĩa đòi cả hai phía, nên kiểm phía còn lại, R P nhân Q phải bằng I. Từ P Q R bằng I, nhân bên phải với R mũ trừ một, ta được P Q bằng R mũ trừ một. Khi đó R P nhân Q bằng R nhân P Q, bằng R nhân R mũ trừ một, bằng I. Vậy cả hai phía đều bằng I." },
          { html: R`Theo định nghĩa (mục 2.4): $Q$ khả nghịch và$$Q^{-1}=RP$$`,
            say: "Kết luận theo định nghĩa mục hai chấm bốn: Q nhân R P bằng R P nhân Q bằng I, nên Q mũ trừ một bằng R nhân P. Chú ý thứ tự: R đứng trước, P đứng sau. Không phải P nhân R." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Nghịch đảo của tích (≈ 1 phút)", title: "(PQR)⁻¹ = R⁻¹Q⁻¹P⁻¹ = I", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Lấy nghịch đảo hai vế của $PQR=I$, rồi nhân để cô lập $Q^{-1}$.</div>`,
            say: "Cách hai, nhanh nhất. Em hãy dừng video và thử làm theo cách này trước: lấy nghịch đảo hai vế của P Q R bằng I, dùng công thức nghịch đảo của tích có đảo thứ tự, rồi nhân để cô lập Q mũ trừ một.", wait: 60 },
          { html: R`Lấy nghịch đảo hai vế, dùng $(XYZ)^{-1}=Z^{-1}Y^{-1}X^{-1}$ và $I^{-1}=I$:$$R^{-1}Q^{-1}P^{-1}=I$$`,
            say: "Bước một: lấy nghịch đảo cả hai vế. Vế trái, nghịch đảo của P Q R bằng R mũ trừ một, nhân Q mũ trừ một, nhân P mũ trừ một, nhớ đảo thứ tự. Vế phải, nghịch đảo của I là I. Vậy R mũ trừ một, Q mũ trừ một, P mũ trừ một bằng I." },
          { html: R`Nhân <b>bên trái</b> với $R$:$$Q^{-1}P^{-1}=R$$`,
            say: "Bước hai: nhân bên trái cả hai vế với R. Vế trái, R nhân R mũ trừ một bằng I, còn lại Q mũ trừ một nhân P mũ trừ một. Vế phải là R nhân I, bằng R. Vậy Q mũ trừ một nhân P mũ trừ một bằng R." },
          { html: R`Nhân <b>bên phải</b> với $P$:$$Q^{-1}=RP$$<div class="callout">Trùng Cách 1 ✔.</div>`,
            say: "Bước ba: nhân bên phải cả hai vế với P. Vế trái, P mũ trừ một nhân P bằng I, còn lại Q mũ trừ một. Vế phải là R nhân P. Vậy Q mũ trừ một bằng R P, trùng với cách một. Cách này chỉ ba dòng, vì mọi việc đã được công thức nghịch đảo của tích làm sẵn." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Hoán vị vòng (≈ 1 phút)", title: "P(QR) = I ⇒ (QR)P = I", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Xem $PQR=P\cdot(QR)=I$; chứng minh $(QR)P=I$, rồi nhóm lại để thấy $Q\cdot(RP)=I$.</div>`,
            say: "Cách ba, hoán vị vòng. Em hãy dừng video và thử làm theo cách này trước: xem P Q R như P nhân, trong ngoặc, Q R, bằng I. Hãy chứng minh Q R nhân P cũng bằng I, rồi nhóm lại để thấy Q nhân R P bằng I.", wait: 60 },
          { html: R`$P\cdot(QR)=I$ ⇒ $QR=P^{-1}$ (vì $P$ khả nghịch). Khi đó:$$(QR)\,P=P^{-1}P=I$$`,
            say: "Bước một: từ P nhân Q R bằng I, vì P khả nghịch nên Q R chính là P mũ trừ một. Do đó Q R nhân P bằng P mũ trừ một nhân P, bằng I. Ta vừa chuyển P từ đầu tích về cuối tích mà tích vẫn bằng I. Đó là hoán vị vòng." },
          { html: R`Tính kết hợp: $(QR)P=Q\,(RP)=I$ ⇒ $Q\cdot(RP)=I$. Phía kia: $PQ=R^{-1}$ ⇒ $(RP)Q=R\,(PQ)=RR^{-1}=I$.$$Q^{-1}=RP$$`,
            say: "Bước hai: nhóm bằng tính kết hợp, Q R nhân P bằng Q nhân R P, nên Q nhân R P bằng I. Phía kia, từ P Q R bằng I suy ra P Q bằng R mũ trừ một, nên R P nhân Q bằng R nhân P Q, bằng R nhân R mũ trừ một, bằng I. Vậy Q mũ trừ một bằng R P. Ý tưởng: vòng tròn P, Q, R, rồi lại P, đọc tiếp theo vòng." },
          { html: R`<div class="box warn"><span class="lbl">Ghi chú</span>Ở đây $P$ khả nghịch nên bước $QR=P^{-1}$ hợp lệ. Với ma trận vuông bất kỳ, “$XY=I\Rightarrow YX=I$” là một định lý (Ch. V, dùng $\det$) — bài này <b>không cần</b> đến nó.</div>`,
            say: "Một ghi chú để em không lo. Ở bài này P khả nghịch, nên bước Q R bằng P mũ trừ một là hợp lệ ngay theo định nghĩa. Còn với hai ma trận vuông bất kỳ, từ X Y bằng I suy ra Y X bằng I là một định lý riêng, dùng định thức ở chương năm. Bài này không cần đến định lý đó, nên em cứ yên tâm dùng cách ba." }
        ]}
      ]},

      /* ================= KIỂM BẰNG SỐ ================= */
      { sec: "Kiểm bằng ví dụ số", title: "RP đúng, PR sai — thử bằng số", scenes: [
        { title: "Thử với P, Q cấp 2 đơn giản", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $Q=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, $R=(PQ)^{-1}$. Kiểm tra $RP=Q^{-1}$ còn $PR\neq Q^{-1}$.</div>`,
            say: "Bây giờ thử bằng số để thấy bẫy thật sự. Em hãy dừng video và thử làm: chọn P bằng một, một; không, một, Q bằng một, không; một, một, và đặt R bằng nghịch đảo của P Q cho đúng P Q R bằng I. Rồi kiểm tra R P có bằng Q mũ trừ một không, còn P R thì sao.", wait: 90 },
          { html: R`$$PQ=\begin{pmatrix}2&1\\1&1\end{pmatrix},\qquad\det(PQ)=2-1=1$$$$R=(PQ)^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$$`,
            say: "Tính P Q: dòng một là một, một, nhân cột một là một, một, được một cộng một bằng hai; nhân cột hai là không, một, được không cộng một bằng một. Dòng hai là không, một, nhân cột một được một, nhân cột hai được một. Vậy P Q là hai, một; một, một. Định thức hai nhân một trừ một nhân một, bằng một. Dùng công thức cấp hai, đổi chỗ đường chéo, đổi dấu ngoài đường chéo, R bằng một, trừ một; trừ một, hai." },
          { html: R`$Q^{-1}$ theo công thức cấp 2 ($\det Q=1$):$$Q^{-1}=\begin{pmatrix}1&0\\-1&1\end{pmatrix}$$$$RP=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&0\\-1&1\end{pmatrix}$$`,
            say: "Tính Q mũ trừ một: định thức của Q bằng một, đổi chỗ hai số một trên đường chéo, đổi dấu số một ở ngoài đường chéo, được một, không; trừ một, một. Tính R P: dòng một một, trừ một nhân cột một một, không bằng một, nhân cột hai một, một bằng không. Dòng hai trừ một, hai nhân cột một bằng trừ một, nhân cột hai bằng một. Ra một, không; trừ một, một, đúng bằng Q mũ trừ một." },
          { html: R`$$PR=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&-1\\-1&2\end{pmatrix}=\begin{pmatrix}0&1\\-1&2\end{pmatrix}\neq Q^{-1}$$<div class="callout">$RP=Q^{-1}$ ✔, còn $PR\neq Q^{-1}$ ✘ — thứ tự quyết định.</div>`,
            say: "Còn P R: dòng một một, một nhân cột một một, trừ một bằng không; nhân cột hai trừ một, hai bằng một. Dòng hai không, một nhân cột một bằng trừ một, nhân cột hai bằng hai. Ra không, một; trừ một, hai, khác Q mũ trừ một. Vậy R P đúng còn P R sai. Chỉ đổi thứ tự hai ma trận là kết quả khác hẳn." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>1. Bóc từng ma trận</td><td>Ch. II §2.4</td><td>≈ 2 phút</td></tr><tr><td>2. Nghịch đảo của tích</td><td>Ch. II §2.4 (ii)</td><td>≈ 1 phút</td></tr><tr><td>3. Hoán vị vòng</td><td>Ch. II §2.4 (+ Ch. V)</td><td>≈ 1 phút</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, bóc từng ma trận, khoảng hai phút, vì viết từng bước nhân trái, nhân phải. Cách hai, nghịch đảo của tích, khoảng một phút. Cách ba, hoán vị vòng, cũng khoảng một phút, nhưng muốn lập luận đầy đủ cho ma trận bất kỳ phải nhắc thêm định lý của chương năm. Cả ba cùng một kết quả." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 2</b> — ba dòng, rõ ràng. <b>Cách 1</b> an toàn nhất nếu muốn kiểm đủ <b>hai phía</b> (giám khảo khắt khe).</div>`,
            say: "Cho bài này: cách hai là nhanh nhất, chỉ ba dòng, rất rõ ràng. Cách một dài hơn một chút, nhưng an toàn nhất vì kiểm đủ cả hai phía, em dùng khi muốn trình bày thật chặt chẽ hoặc khi giám khảo khắt khe. Cách ba rất nhanh nhưng em phải nhớ lý do P khả nghịch để chuyển P xuống cuối." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① Tích $=I$ ⇒ “bóc” từng thừa số, <b>trái-phải</b> đúng phía.<br>② $X_1X_2\cdots X_n=I$ ⇒ mỗi $X_k^{-1}$ = <b>phần còn lại đọc theo vòng</b>.<br>③ Có tích dạng $AB$ cần nghịch đảo ⇒ $B^{-1}A^{-1}$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: tích bằng I thì bóc từng thừa số ra, nhớ nhân đúng phía trái hay phải. Hai: với tích nhiều thừa số bằng I, nghịch đảo của một thừa số bằng phần còn lại đọc tiếp theo vòng tròn. Chẳng hạn P Q R bằng I thì Q mũ trừ một bằng R P, R mũ trừ một bằng P Q, P mũ trừ một bằng Q R. Ba: gặp nghịch đảo của một tích thì đảo thứ tự." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Quy tắc vòng tròn</span>$P\to Q\to R\to P\to\cdots$<br>$Q^{-1}$ = hai ma trận <b>còn lại</b> đọc tiếp theo vòng sau $Q$: $R$ rồi $P$ ⇒ $RP$.<br>Tương tự $P^{-1}=QR$, $R^{-1}=PQ$.</div>`,
            say: "Mẹo nhìn nhanh, quy tắc vòng tròn. Xếp P, Q, R trên một vòng tròn, đọc P, Q, R, rồi lại P. Muốn tìm Q mũ trừ một, em bỏ Q ra và đọc các ma trận còn lại bắt đầu từ ngay sau Q, theo vòng: sau Q là R, rồi đến P. Vậy Q mũ trừ một bằng R P. Tương tự P mũ trừ một bằng Q R, và R mũ trừ một bằng P Q." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại với số (30 giây)</span>Chọn $P,Q$ cấp 2 đơn giản, $R=(PQ)^{-1}$: $RP$ đúng bằng $Q^{-1}$ còn $PR$ thì không (như ví dụ vừa làm).<br>Đừng thử với ma trận chéo: chúng giao hoán nên $RP=PR$ và không lộ bẫy.</div>`,
            say: "Mẹo thử lại. Cách một: chọn P và Q đơn giản như vừa làm, đặt R bằng nghịch đảo của P Q, rồi tính R P và P R; chỉ R P trùng Q mũ trừ một. Cách hai: có thể thử với hai ma trận chéo, nhưng em cẩn thận, vì ma trận chéo giao hoán nên R P và P R trùng nhau và không lộ ra bẫy. Muốn thấy bẫy thì phải chọn ma trận không giao hoán, như ví dụ vừa làm." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Viết $Q^{-1}=PR$ — sai thứ tự. Đúng là $RP$.<br>② Nhân $P^{-1}$ vào <b>phải</b> thay vì trái: $PQR\cdot P^{-1}\neq QR$.<br>③ Viết $Q^{-1}=P^{-1}R^{-1}$ (quên đảo thứ tự và quên rằng đáp số chỉ cần $P,R$).<br>④ Giao hoán “bừa” $PQR=QPR$.</div>`,
            say: "Các bẫy hay gặp. Một, bẫy kinh điển: viết Q mũ trừ một bằng P R, sai thứ tự, đúng là R P. Hai: nhân P mũ trừ một vào bên phải thay vì bên trái, khi đó P Q R nhân P mũ trừ một không rút gọn được thành Q R. Ba: viết Q mũ trừ một bằng P mũ trừ một nhân R mũ trừ một, quên đảo thứ tự, và cũng không đúng yêu cầu biểu diễn qua P và R. Bốn: đổi chỗ các ma trận như số, vì phép nhân ma trận không giao hoán." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 14", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Bước</b></td><td><b>Kết quả</b></td></tr><tr><td>Nhân trái $P^{-1}$</td><td>$QR=P^{-1}$</td></tr><tr><td>Nhân phải $P$</td><td>$Q\,(RP)=I$</td></tr><tr><td>Kết luận</td><td>$Q^{-1}=RP$</td></tr></table><div class="callout">Phía kia: $(RP)Q=R(PQ)=RR^{-1}=I$ ✔.</div>`,
            say: "Tóm tắt đáp số Bài mười bốn. Nhân trái P mũ trừ một, được Q R bằng P mũ trừ một. Nhân phải P, được Q nhân R P bằng I. Kiểm phía kia: R P nhân Q bằng R nhân P Q, bằng R nhân R mũ trừ một, bằng I. Vậy Q mũ trừ một bằng R nhân P, R đứng trước, P đứng sau." },
          { html: R`<div class="callout">🎯 Đề thi: <b>$Q^{-1}=RP$</b> (vòng tròn $P\to Q\to R\to P$). Viết cách 2 cho nhanh, thêm một dòng kiểm hai phía nếu còn thời gian. Cẩn thận <b>thứ tự</b>: không bao giờ viết $PR$.</div>`,
            say: "Chiến lược thi cho dạng này. Nhớ quy tắc vòng tròn: Q mũ trừ một bằng R P. Trình bày bằng cách hai cho nhanh, thêm một dòng kiểm cả hai phía nếu còn thời gian. Và cẩn thận nhất là thứ tự: không bao giờ viết P R. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
