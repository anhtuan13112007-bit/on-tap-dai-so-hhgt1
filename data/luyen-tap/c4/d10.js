/* Video giải bài — Chương 4, d10: Dạng 10 — ví dụ mẫu (đổi cơ sở cho tự đồng cấu, M_C^C(f) = P^{-1}AP) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/d10"] = {
    id: "g-d10", title: "Dạng 10 — Đổi cơ sở cho tự đồng cấu: M_C^C(f) = P⁻¹AP (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 10</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f:\mathbb R^2\to\mathbb R^2$, $f(x,y)=(x+y,\ -2x+4y)$ và cơ sở $\mathcal C=\big((1,1),(1,2)\big)$. Tìm $M_{\mathcal C}^{\mathcal C}(f)$.</div>`,
            say: "Chào em. Đây là video của dạng mười, đổi cơ sở cho tự đồng cấu. Đề cho ánh xạ f từ R hai vào chính nó, f của x, y bằng x cộng y, và trừ hai x cộng bốn y. Cho cơ sở C gồm hai vectơ: c một bằng một, một, và c hai bằng một, hai. Ta cần tìm ma trận biểu diễn của f trong cơ sở C, ở cả nguồn lẫn đích, ký hiệu là M, chỉ số dưới C, chỉ số trên C, của f." },
          { html: R`<div class="chips"><span class="chip c1">$f:\mathbb R^2\to\mathbb R^2$ (tự đồng cấu)</span><span class="chip c2">$c_1=(1,1)$, $c_2=(1,2)$</span><span class="chip c3">Cơ sở nguồn = cơ sở đích $=\mathcal C$</span></div><div class="callout">Cỡ ma trận: $2\times2$. Quy ước: dưới = nguồn, trên = đích — ở đây cả hai đều là $\mathcal C$.</div>`,
            say: "Thầy gạch chân. Một: f đi từ R hai vào R hai, đó là một tự đồng cấu. Hai: cơ sở C gồm c một bằng một, một và c hai bằng một, hai. Ba: cơ sở nguồn và cơ sở đích đều là C, nên chỉ số trên và chỉ số dưới đều là C. Số chiều là hai, nên ma trận phải có cỡ hai nhân hai. Cơ sở chính tắc không xuất hiện trong đề, nhưng ta sẽ dùng nó như cầu nối." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 và ba công thức", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10</span>Biết $A=M_{\mathcal B}^{\mathcal B}(f)$ ($\mathcal B$ chính tắc) và cơ sở mới $\mathcal C$, $P$ có <b>cột là các vectơ của $\mathcal C$</b>:<br>$M_{\mathcal C}^{\mathcal B}(f)=AP$, &nbsp; $M_{\mathcal B}^{\mathcal C}(f)=P^{-1}A$, &nbsp; $M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$.</div>`,
            say: "Nhận diện dạng mười. Ta biết ma trận chuẩn A của f, và đề cho một cơ sở mới C. Lập ma trận P có các cột là các vectơ của C. Khi đó có ba ma trận. M, nguồn C, đích chính tắc, bằng A P. M, nguồn chính tắc, đích C, bằng P nghịch đảo nhân A. Và M, nguồn C, đích C, bằng P nghịch đảo nhân A nhân P. Đề này hỏi ma trận cuối cùng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tính $f(c_j)$ trực tiếp — Ch. IV §2.2</span><span class="chip c2">Cách 2: $P^{-1}AP$, $P^{-1}$ bằng phụ hợp — Ch. V</span><span class="chip c3">Cách 3: Gauss–Jordan $(P\mid AP)$ — Ch. II</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: tính f của từng vectơ c j rồi đọc tọa độ trong C, dùng định nghĩa ở mục hai chấm hai chương bốn. Cách hai: dùng công thức P nghịch đảo A P, với P nghịch đảo tìm bằng công thức phụ hợp của chương năm. Cách ba: dùng sơ đồ Gauss Jordan của chương hai, khử P ghép A P thẳng ra kết quả, không cần P nghịch đảo." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận dạng</span>Đề cho một cơ sở “lạ” $\mathcal C$ của $K^n$ và hỏi ma trận của $f:K^n\to K^n$ <b>trong chính cơ sở ấy</b>. Nếu $f(c_j)$ là bội của $c_j$ thì kết quả là ma trận <b>chéo</b>.</div>`,
            say: "Dấu hiệu nhận ra dạng mười: ánh xạ đi từ K n vào chính nó, đề cho một cơ sở lạ C, và hỏi ma trận trong chính cơ sở ấy. Một mẹo hay: nếu khi tính f của c j em thấy kết quả là bội của c j, tức f của c j bằng một số nhân c j, thì cột tương ứng chỉ có một phần tử khác không, và ma trận cuối cùng là ma trận chéo. Người ra đề thường chọn cơ sở đẹp như vậy." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Công thức hợp (Ch. IV §2.3)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. IV §2.3 — công thức hợp</span>$M_{\mathcal C}^{\mathcal B}(\mathrm{id})=P$ (cột là $\mathcal C$ theo tọa độ chính tắc). Hợp ba ánh xạ $\mathcal C\to\mathcal B\xrightarrow{f}\mathcal B\to\mathcal C$: $$M_{\mathcal C}^{\mathcal C}(f)=P^{-1}\,A\,P.$$</div>`,
            say: "Lý thuyết thứ nhất, chương bốn, mục hai chấm ba, công thức hợp. Ma trận P chính là ma trận của ánh xạ đồng nhất đi từ tọa độ trong C sang tọa độ chính tắc. Đọc công thức từ phải sang trái: P đổi tọa độ trong C sang tọa độ chính tắc, A áp dụng f trong cơ sở chính tắc, rồi P nghịch đảo đổi kết quả ngược về tọa độ trong C. Vậy M bằng P nghịch đảo nhân A nhân P." },
          { html: R`<div class="box def"><span class="lbl">Ch. V — nghịch đảo $2\times2$ bằng phụ hợp</span>$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$ (đổi chỗ đường chéo chính, đổi dấu đường chéo phụ, chia cho định thức).</div>`,
            say: "Lý thuyết thứ hai, chương năm, nghịch đảo hai nhân hai bằng phụ hợp. Với ma trận a, b, c, d, nghịch đảo bằng một chia cho a d trừ b c, nhân ma trận d, trừ b, trừ c, a. Nói gọn: đổi chỗ hai phần tử trên đường chéo chính, đổi dấu hai phần tử trên đường chéo phụ, rồi chia cho định thức. Định thức phải khác không thì ma trận mới khả nghịch." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II — Gauss–Jordan</span>$PX=AP$ ⇒ $X=P^{-1}AP$. Khử $$\big(P\mid AP\big)\to\big(I\mid P^{-1}AP\big)$$ — mỗi phép biến đổi dòng nhân <b>bên trái</b> cả hai khối với cùng một ma trận, kết thúc là $P^{-1}$.</div>`,
            say: "Lý thuyết thứ ba, chương hai. Ta muốn tìm ma trận X thỏa P nhân X bằng A P, khi đó X bằng P nghịch đảo nhân A P, đúng là cái cần tính. Ghép P với A P và khử Gauss Jordan: mỗi phép biến đổi dòng tương đương với nhân bên trái cả hai khối với cùng một ma trận. Khi khối bên trái thành ma trận đơn vị, tức là đã nhân với P nghịch đảo, thì khối bên phải thành P nghịch đảo A P." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2 — định nghĩa</span>Cột $j$ của $M_{\mathcal C}^{\mathcal C}(f)$ là <b>tọa độ của $f(c_j)$ trong $\mathcal C$</b>: $f(c_j)=a_{1j}c_1+a_{2j}c_2$. Nếu $f(c_j)=\lambda c_j$ thì cột $j$ là $\lambda e_j$ (chỉ có $\lambda$ trên đường chéo).</div>`,
            say: "Lý thuyết thứ tư, định nghĩa ở mục hai chấm hai. Cột thứ j của ma trận biểu diễn là tọa độ của f của c j trong cơ sở C: f của c j bằng a một j nhân c một, cộng a hai j nhân c hai. Trường hợp đặc biệt: nếu f của c j bằng lambda nhân c j, thì a j j bằng lambda và mọi hệ số còn lại bằng không. Đây là cơ sở của Cách một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tính f(c_j) trực tiếp", title: "Dùng định nghĩa ma trận biểu diễn (≈ 1 phút)", scenes: [
        { title: "Tính f(c₁), f(c₂) rồi đọc tọa độ trong C", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $f(c_1)$ và $f(c_2)$. Có phải bội của $c_1$, $c_2$ không? Nếu có, đọc ngay ma trận.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này. Tính f của c một và f của c hai, rồi so sánh từng kết quả với chính vectơ c j. Nếu kết quả là bội của c j thì em có thể viết ngay ma trận mà không cần nghịch đảo hay nhân ma trận nào cả.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f(c_1)=f(1,1)=(1+1,\ -2+4)=(2,2)$</span></div><div class="step"><b class="n">B2</b><span>$(2,2)=2\cdot(1,1)=2c_1$</span></div>`,
            say: "Bước một. c một là một, một, nên x bằng một, y bằng một. Tọa độ đầu x cộng y bằng hai. Tọa độ sau trừ hai x cộng bốn y bằng trừ hai cộng bốn, bằng hai. Vậy f của c một bằng hai, hai. Bước hai. Hai, hai bằng hai nhân một, một, tức là hai nhân c một. Vậy f của c một bằng hai c một cộng không c hai: cột thứ nhất là hai, không." },
          { html: R`<div class="step"><b class="n">B3</b><span>$f(c_2)=f(1,2)=(1+2,\ -2+8)=(3,6)$</span></div><div class="step"><b class="n">B4</b><span>$(3,6)=3\cdot(1,2)=3c_2$</span></div>`,
            say: "Bước ba. c hai là một, hai, nên x bằng một, y bằng hai. Tọa độ đầu một cộng hai bằng ba. Tọa độ sau trừ hai nhân một cộng bốn nhân hai, bằng trừ hai cộng tám, bằng sáu. Vậy f của c hai bằng ba, sáu. Bước bốn. Ba, sáu bằng ba nhân một, hai, tức là ba nhân c hai. Vậy f của c hai bằng không c một cộng ba c hai: cột thứ hai là không, ba." },
          { html: R`$$M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&0\\0&3\end{pmatrix}$$<div class="callout">$f(c_1)=2c_1$, $f(c_2)=3c_2$ ⇒ ma trận <b>chéo</b>. Cách này mất khoảng 1 phút.</div>`,
            say: "Bước năm. Xếp hai cột: cột một là hai, không; cột hai là không, ba. Ma trận biểu diễn của f trong cơ sở C là ma trận chéo hai, không, không, ba. Cách một mất khoảng một phút, không cần tính nghịch đảo. Lưu ý: nếu f của c j không là bội của c j, em vẫn dùng được cách này, nhưng phải giải hệ hai ẩn để tìm tọa độ như ở dạng bảy." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — P⁻¹AP với P⁻¹ bằng phụ hợp", title: "Công thức hợp và nghịch đảo 2×2 (≈ 3 phút)", scenes: [
        { title: "Lập A, P rồi tính AP", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $A$ (ma trận chuẩn của $f$), $P$ (cột là $c_1,c_2$). Tính $AP$, $\det P$, $P^{-1}$ bằng phụ hợp và $P^{-1}AP$.</div>`,
            say: "Cách hai, công thức P nghịch đảo A P. Em hãy dừng video và thử: viết ma trận chuẩn A, ma trận P có các cột là c một và c hai, tính A P, tính định thức của P rồi nghịch đảo của P bằng công thức hai nhân hai, và cuối cùng nhân P nghịch đảo với A P.", wait: 90 },
          { html: R`$$A=\begin{pmatrix}1&1\\-2&4\end{pmatrix},\qquad P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$$<div class="callout">$A$: dòng 1 là hệ số của $x+y$, dòng 2 là hệ số của $-2x+4y$. $P$: cột 1 là $c_1$, cột 2 là $c_2$.</div>`,
            say: "Bước một, lập hai ma trận. A đọc theo dòng: tọa độ đầu x cộng y có hệ số một, một; tọa độ sau trừ hai x cộng bốn y có hệ số trừ hai, bốn. P có cột một là c một, tức một, một, và cột hai là c hai, tức một, hai. Nhớ vectơ cơ sở xếp thành cột, và ở bài này P đối xứng nên nếu xếp nhầm thành dòng em cũng không phát hiện được." },
          { html: R`$$AP=\begin{pmatrix}1&1\\-2&4\end{pmatrix}\begin{pmatrix}1&1\\1&2\end{pmatrix}=\begin{pmatrix}2&3\\2&6\end{pmatrix}$$<div class="callout">Các cột là $(2,2)=f(c_1)$ và $(3,6)=f(c_2)$ ✔.</div>`,
            say: "Bước hai, tính A P. Dòng một nhân cột một: một nhân một cộng một nhân một, bằng hai. Dòng một nhân cột hai: một nhân một cộng một nhân hai, bằng ba. Dòng hai nhân cột một: trừ hai nhân một cộng bốn nhân một, bằng hai. Dòng hai nhân cột hai: trừ hai nhân một cộng bốn nhân hai, bằng sáu. Các cột hai, hai và ba, sáu chính là f của c một và f của c hai đã tính ở cách một." },
          { html: R`$$\det P=1\cdot2-1\cdot1=1,\qquad P^{-1}=\frac11\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$$`,
            say: "Bước ba, nghịch đảo của P bằng phụ hợp. Định thức của P bằng một nhân hai, trừ một nhân một, bằng một, khác không nên P khả nghịch. Đổi chỗ hai phần tử trên đường chéo chính: một và hai thành hai và một. Đổi dấu hai phần tử còn lại: một thành trừ một. Chia cho định thức bằng một. Vậy P nghịch đảo bằng hai, trừ một, trừ một, một." },
          { html: R`$$P^{-1}P=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}\begin{pmatrix}1&1\\1&2\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}\ \checkmark$$`,
            say: "Thử lại nghịch đảo ngay, chỉ mất chục giây. Dòng một: hai nhân một trừ một nhân một bằng một; hai nhân một trừ một nhân hai bằng không. Dòng hai: trừ một nhân một cộng một nhân một bằng không; trừ một nhân một cộng một nhân hai bằng một. Ra ma trận đơn vị, nên P nghịch đảo đúng." },
          { html: R`$$P^{-1}(AP)=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}\begin{pmatrix}2&3\\2&6\end{pmatrix}$$`,
            say: "Bước bốn, nhân P nghịch đảo với A P. Ta nhân từng phần tử. Em chú ý thứ tự: P nghịch đảo đứng bên trái, A P đứng bên phải. Nhân dòng với cột: dòng một của P nghịch đảo nhân lần lượt với hai cột của A P, dòng hai làm tương tự. Ta sẽ tính bốn phần tử ở bước tiếp theo." },
          { html: R`$$\begin{pmatrix}2\cdot2-1\cdot2&2\cdot3-1\cdot6\\-1\cdot2+1\cdot2&-1\cdot3+1\cdot6\end{pmatrix}=\begin{pmatrix}2&0\\0&3\end{pmatrix}$$`,
            say: "Phần tử dòng một, cột một: hai nhân hai trừ một nhân hai, bằng bốn trừ hai, bằng hai. Dòng một, cột hai: hai nhân ba trừ một nhân sáu, bằng sáu trừ sáu, bằng không. Dòng hai, cột một: trừ một nhân hai cộng một nhân hai, bằng không. Dòng hai, cột hai: trừ một nhân ba cộng một nhân sáu, bằng ba. Kết quả là ma trận chéo hai, không, không, ba, trùng với cách một. Cách hai mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Gauss–Jordan (P | AP)", title: "Khử một lần, không cần P⁻¹ (≈ 2 phút)", scenes: [
        { title: "Sơ đồ (P | AP) → (I | P⁻¹AP)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ghép $P$ với $AP=\begin{pmatrix}2&3\\2&6\end{pmatrix}$ thành một ma trận $2\times4$ rồi khử Gauss–Jordan để khối trái thành $I_2$.</div>`,
            say: "Cách ba, Gauss Jordan trực tiếp. Em hãy dừng video và thử: ghép P với A P thành một ma trận hai dòng, bốn cột, rồi khử Gauss Jordan cho khối bên trái thành ma trận đơn vị. Khi đó khối bên phải chính là kết quả, và em không bao giờ phải tìm P nghịch đảo.", wait: 60 },
          { html: R`$$\left(\begin{array}{cc|cc}1&1&2&3\\1&2&2&6\end{array}\right)$$<div class="callout">Khối trái: $P$. Khối phải: $AP$ (các cột là $f(c_1),f(c_2)$).</div>`,
            say: "Lập sơ đồ. Khối bên trái là P: dòng một một, một; dòng hai một, hai. Khối bên phải là A P: dòng một hai, ba; dòng hai hai, sáu. Nhớ rằng các cột của A P chính là f của c một và f của c hai, nên nếu em đã tính hai ảnh này, em viết ra khối bên phải ngay mà không cần nhân ma trận." },
          { html: R`<div class="step"><b class="n">D2</b><span>$D_2\to D_2-D_1$</span></div>$$\left(\begin{array}{cc|cc}1&1&2&3\\0&1&0&3\end{array}\right)$$`,
            say: "Phép biến đổi thứ nhất: dòng hai trừ dòng một. Một trừ một bằng không. Hai trừ một bằng một. Hai trừ hai bằng không. Sáu trừ ba bằng ba. Dòng hai mới là không, một, không, ba. Dòng một giữ nguyên. Phần tử trụ ở dòng hai đã là một nên ta không cần chia." },
          { html: R`<div class="step"><b class="n">D1</b><span>$D_1\to D_1-D_2$</span></div>$$\left(\begin{array}{cc|cc}1&0&2&0\\0&1&0&3\end{array}\right)$$`,
            say: "Phép biến đổi thứ hai: dòng một trừ dòng hai, để khử số một ở vị trí thứ hai của dòng một. Một trừ không bằng một. Một trừ một bằng không. Hai trừ không bằng hai. Ba trừ ba bằng không. Dòng một mới là một, không, hai, không. Khối bên trái đã thành ma trận đơn vị." },
          { html: R`<div class="box sum"><span class="lbl">Khối phải là $P^{-1}AP$</span>$$M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&0\\0&3\end{pmatrix}$$</div>`,
            say: "Khối bên phải là ma trận P nghịch đảo A P, tức là ma trận biểu diễn của f trong cơ sở C: hai, không, không, ba. Chỉ cần hai phép biến đổi dòng, và vẫn ra kết quả giống cách một và cách hai. Cách ba mất khoảng hai phút, và ưu điểm lớn nhất là không cần P nghịch đảo; khi ma trận cỡ ba nhân ba trở lên, ưu điểm này rất quan trọng." }
        ]}
      ]},

      /* ================= MỞ RỘNG ================= */
      { sec: "Mở rộng — hai ma trận còn lại", title: "M_C^B(f) và M_B^C(f) của cùng ví dụ", scenes: [
        { title: "AP và P⁻¹A", kind: "practice", steps: [
          { html: R`<div class="box sum"><span class="lbl">$M_{\mathcal C}^{\mathcal B}(f)=AP$</span>nguồn $\mathcal C$, đích chính tắc: cột là $f(c_j)$ theo tọa độ chính tắc. $$M_{\mathcal C}^{\mathcal B}(f)=\begin{pmatrix}2&3\\2&6\end{pmatrix}$$</div>`,
            say: "Dạng mười còn hai ma trận nữa. Thứ nhất, M, nguồn C, đích chính tắc, bằng A P. Nguồn là C nên các cột ứng với c một, c hai. Đích là chính tắc nên các cột là f của c j viết theo tọa độ chính tắc, tức là chính các số mà ta đã tính: hai, hai và ba, sáu. Ta đã có sẵn ma trận này từ cách hai, không tốn thêm phép tính nào." },
          { html: R`<div class="box sum"><span class="lbl">$M_{\mathcal B}^{\mathcal C}(f)=P^{-1}A$</span>$$P^{-1}A=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}\begin{pmatrix}1&1\\-2&4\end{pmatrix}=\begin{pmatrix}4&-2\\-3&3\end{pmatrix}$$<div class="callout">Kiểm tra: $f(e_1)=(1,-2)=4c_1-3c_2$ ✔</div></div>`,
            say: "Thứ hai, M, nguồn chính tắc, đích C, bằng P nghịch đảo nhân A. Dòng một: hai nhân một trừ một nhân trừ hai, bằng bốn; hai nhân một trừ một nhân bốn, bằng trừ hai. Dòng hai: trừ một nhân một cộng một nhân trừ hai, bằng trừ ba; trừ một nhân một cộng một nhân bốn, bằng ba. Kiểm tra cột một: bốn nhân một, một, trừ ba nhân một, hai, bằng một, trừ hai, đúng là f của e một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. $f(c_j)$ trực tiếp</td><td>Ch. IV §2.2</td><td>≈ 1 phút</td><td>$f(c_j)$ là bội của $c_j$</td></tr><tr><td>2. $P^{-1}AP$ (phụ hợp)</td><td>Ch. IV §2.3, V</td><td>≈ 3 phút</td><td>$n=2$</td></tr><tr><td>3. Gauss–Jordan $(P\mid AP)$</td><td>Ch. II</td><td>≈ 2 phút</td><td>$n\ge3$</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng định nghĩa ở chương bốn, khoảng một phút, nhưng chỉ nhanh khi f của c j là bội của c j. Cách hai dùng công thức hợp và phụ hợp của chương năm, khoảng ba phút, hợp với ma trận hai nhân hai. Cách ba dùng Gauss Jordan của chương hai, khoảng hai phút ở cỡ hai nhân hai, và càng có lợi khi cỡ ma trận lớn lên." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Luôn tính $f(c_j)$ <b>trước</b> (30 giây). Ở đây $f(c_1)=2c_1$, $f(c_2)=3c_2$ ⇒ <b>Cách 1</b>: đọc ngay ma trận chéo $\operatorname{diag}(2,3)$ trong 1 phút.</div>`,
            say: "Cho bài này, cách nhanh nhất là cách một. Việc đầu tiên khi gặp dạng mười luôn là tính f của c một và f của c hai, mất chừng ba mươi giây. Ở đây ta thấy f của c một bằng hai c một, f của c hai bằng ba c hai, nên đọc ngay ma trận chéo hai, ba chỉ trong một phút. Người ra đề thường chọn cơ sở đẹp như vậy, và dùng cách hai hay cách ba chỉ để thử lại." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Tính $f(c_j)$ trước; nếu bội của $c_j$ ⇒ ma trận chéo ngay.<br>② Không đẹp mà $n=2$ ⇒ <b>phụ hợp</b>: $P^{-1}=\frac1{\det P}(\dots)$.<br>③ $n\ge3$ ⇒ <b>Gauss–Jordan</b> $(P\mid AP)$ — khỏi cần $P^{-1}$ (phụ hợp $3\times3$ cần 9 định thức con).</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: tính f của c j trước, nếu là bội thì có ngay ma trận chéo. Hai: nếu không đẹp và ma trận cỡ hai nhân hai, dùng phụ hợp để tìm P nghịch đảo, rất nhanh. Ba: từ cỡ ba nhân ba trở lên, dùng Gauss Jordan ghép P với A P, vì phụ hợp cỡ ba nhân ba cần chín định thức con và dễ sai dấu. Em sẽ thấy rõ chênh lệch này ở bài mười." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: vết và định thức</span>$P^{-1}AP$ giữ nguyên vết và định thức:<br>$\operatorname{tr}A=1+4=5=2+3$, &nbsp; $\det A=4+2=6=2\cdot3$ ✔</div>`,
            say: "Mẹo thử lại mười giây: hai ma trận đồng dạng có cùng vết và cùng định thức. Vết của A là một cộng bốn bằng năm, bằng hai cộng ba, vết của ma trận chéo. Định thức của A là một nhân bốn trừ một nhân trừ hai, bằng bốn cộng hai, bằng sáu, bằng hai nhân ba. Cả hai đều khớp, nên kết quả rất đáng tin." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: $PM=AP$</span>$$\begin{pmatrix}1&1\\1&2\end{pmatrix}\begin{pmatrix}2&0\\0&3\end{pmatrix}=\begin{pmatrix}2&3\\2&6\end{pmatrix}=AP\ \checkmark$$</div>`,
            say: "Mẹo thử lại thứ hai: nhân P với M phải ra A P, chỉ cần một phép nhân, không cần nghịch đảo. Dòng một: một nhân hai cộng một nhân không bằng hai; một nhân không cộng một nhân ba bằng ba. Dòng hai: một nhân hai bằng hai; hai nhân ba bằng sáu. Ra đúng hai, ba; hai, sáu, bằng A P. Nghĩa là f của c một bằng hai c một và f của c hai bằng ba c hai." },
          { html: R`<div class="box"><span class="lbl">Vì sao cơ sở này đẹp?</span>$\lambda^2-5\lambda+6=0$ ⇒ $\lambda=2,3$. $(A-2I)c=0$ ⇒ $c\parallel(1,1)$; $(A-3I)c=0$ ⇒ $c\parallel(1,2)$. $\mathcal C$ gồm các vectơ cho $f(c)=\lambda c$ (“vectơ riêng”, chương chéo hóa).</div>`,
            say: "Một hiểu biết thêm, thuộc kiến thức chương sau nhưng giúp em nhìn ra cấu trúc. Vết bằng năm và định thức bằng sáu cho phương trình lambda bình phương trừ năm lambda cộng sáu bằng không, nên lambda bằng hai hoặc ba. Giải A trừ hai I nhân c bằng không ra c cùng phương với một, một. Giải A trừ ba I nhân c bằng không ra c cùng phương với một, hai. Đúng hai vectơ của cơ sở C, vì vậy ma trận trong C là ma trận chéo." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — đảo thứ tự, nhầm $P$ với $P^{-1}$</span>$M=P^{-1}AP$, <b>không phải</b> $PAP^{-1}$. Ở bài này $PAP^{-1}=\begin{pmatrix}-7&6\\-15&12\end{pmatrix}$ — sai hoàn toàn.</div>`,
            say: "Bẫy thứ nhất: nhầm thứ tự P và P nghịch đảo. Công thức đúng là P nghịch đảo ở bên trái, P ở bên phải. Nếu viết ngược, P nhân A nhân P nghịch đảo, em sẽ nhận được ma trận trừ bảy, sáu, trừ mười lăm, mười hai, sai hoàn toàn. Cách nhớ: P đổi tọa độ từ C sang chính tắc, nên P phải đứng sát bên phải A, nơi dữ liệu vào, còn P nghịch đảo đứng ngoài cùng, nơi kết quả ra." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — $P$ xếp dòng; nhầm hai ma trận</span>• Vectơ của $\mathcal C$ xếp thành <b>cột</b> của $P$. Ở bài này $P$ đối xứng nên nếu xếp dòng cũng không lộ — dễ chủ quan.<br>• $AP=M_{\mathcal C}^{\mathcal B}$, $P^{-1}A=M_{\mathcal B}^{\mathcal C}$: đừng đáp nhầm.</div>`,
            say: "Bẫy thứ hai. Một: các vectơ của cơ sở C phải xếp thành cột của P. Ở bài này P là ma trận đối xứng nên nếu em xếp nhầm thành dòng thì kết quả vẫn đúng, em dễ chủ quan và mang thói quen sai sang bài mười, nơi P không đối xứng. Hai: A P là ma trận nguồn C đích chính tắc, P nghịch đảo A là ma trận nguồn chính tắc đích C. Đề hỏi ma trận nào thì chỉ đáp ma trận đó." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 10", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP=\begin{pmatrix}2&0\\0&3\end{pmatrix}$$</div><div class="callout">$M_{\mathcal C}^{\mathcal B}=AP$ · $M_{\mathcal B}^{\mathcal C}=P^{-1}A$ · $M_{\mathcal C}^{\mathcal C}=P^{-1}AP$ · $P$ có cột là $\mathcal C$.</div>`,
            say: "Tóm tắt dạng mười. Đáp số của ví dụ: ma trận của f trong cơ sở C là ma trận chéo hai, không, không, ba. Nhớ ba công thức: M nguồn C đích chính tắc bằng A P; M nguồn chính tắc đích C bằng P nghịch đảo A; và M nguồn C đích C bằng P nghịch đảo A P, trong đó P có các cột là các vectơ của cơ sở C." },
          { html: R`<div class="callout">🎯 Đề thi: tính $f(c_j)$ trước; $2\times2$ ⇒ phụ hợp; $\ge3\times3$ ⇒ <b>Gauss–Jordan $(P\mid AP)$</b>; thử lại bằng $PM=AP$ hoặc vết, định thức.</div>`,
            say: "Chiến lược thi. Luôn tính f của c j trước. Ma trận hai nhân hai thì dùng phụ hợp để tìm P nghịch đảo. Từ ba nhân ba trở lên thì dùng Gauss Jordan ghép P với A P. Thử lại bằng P nhân M bằng A P, hoặc bằng vết và định thức. Video tiếp theo là bài mười, với cơ sở của K ba và ba ma trận cần tìm, nơi sự chênh lệch giữa các cách sẽ rõ ràng hơn nhiều." }
        ]}
      ]}
    ]
  };
})();
