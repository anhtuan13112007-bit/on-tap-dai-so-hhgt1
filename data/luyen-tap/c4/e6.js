/* Video giải bài — Chương 4, e6: Bài 6 — Giáo trình (D = đạo hàm trên L(e^x, e^2x, e^3x): khả nghịch và D^{-1}) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e6"] = {
    id: "g-e6", title: "Bài 6 — Phép đạo hàm trên L(e^x, e^2x, e^3x): khả nghịch và ánh xạ ngược", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 6 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong không gian $C[0,1]$, cho $V=L(e^x,e^{2x},e^{3x})$ và $D:V\to V$ xác định bởi $D(f)=f'$. Chứng minh $D$ khả nghịch. Tính $D^{-1}(e^x)$, $D^{-1}(e^{2x})$, $D^{-1}(e^{3x})$.</div>`,
            say: "Chào em. Bài sáu của giáo trình: trong không gian C của đoạn không, một, cho V là không gian sinh bởi ba hàm e mũ x, e mũ hai x và e mũ ba x. Ánh xạ D đi từ V vào chính V, cho bởi D của f bằng f phẩy, tức là lấy đạo hàm. Hãy chứng minh D khả nghịch, rồi tính D mũ trừ một của từng hàm trong ba hàm đó. Video này thầy sẽ đi thật chậm, từng bước một." },
          { html: R`<div class="chips"><span class="chip c1">$V=L(e^x,e^{2x},e^{3x})$</span><span class="chip c2">$D(f)=f'$</span><span class="chip c3">$D:V\to V$</span></div><div class="callout">Gạch chân: V do <b>ba</b> hàm sinh ra, D là <b>đạo hàm</b>, D đi từ V vào <b>chính V</b>.</div>`,
            say: "Ta gạch chân các dữ kiện. Thứ nhất, V do đúng ba hàm sinh ra, nên nếu ba hàm này độc lập tuyến tính thì V có số chiều bằng ba. Thứ hai, D là phép lấy đạo hàm. Thứ ba, D đi từ V vào chính V, nghĩa là đạo hàm của một hàm trong V vẫn phải nằm trong V. Điều này ta sẽ kiểm tra, vì đề bài giao cho ta tự thấy." },
          { html: R`<div class="box warn"><span class="lbl">Chi tiết quyết định</span>$(e^{kx})'=k\,e^{kx}$: đạo hàm của $e^{kx}$ <b>vẫn là chính nó</b> nhân với số $k$.</div><div class="callout">Nhìn thấy điều này là gần như xong bài toán.</div>`,
            say: "Có một chi tiết quyết định mà em cần nhìn ra ngay từ lúc đọc đề: đạo hàm của e mũ k x bằng k nhân e mũ k x. Nghĩa là đạo hàm không đưa hàm ra khỏi hướng cũ, chỉ nhân nó với số k. Khi lập ma trận của D, ta sẽ thấy ma trận này chỉ có các số trên đường chéo. Nhìn thấy điều đó từ đầu là gần như xong bài." },
          { html: R`<div class="box q"><span class="lbl">Hai việc phải làm</span>① Chứng minh $D$ khả nghịch.<br>② Tính $D^{-1}(e^{kx})$, $k=1,2,3$.</div><div class="callout">$D^{-1}(h)=g\iff g\in V$ và $g'=h$.</div>`,
            say: "Đề bài yêu cầu hai việc. Việc thứ nhất: chứng minh D khả nghịch. Việc thứ hai: tính D mũ trừ một của e mũ x, của e mũ hai x và của e mũ ba x. Nhắc lại ý nghĩa: D mũ trừ một của h bằng g nghĩa là g là hàm nằm trong V mà đạo hàm của nó bằng h. Cần nhớ rõ: g phải nằm trong V." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 — hợp và ngược", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 9 — Hợp – ngược</span>Chứng minh $f$ khả nghịch và tìm $f^{-1}$. Quy về ma trận: $f$ khả nghịch $\iff M(f)$ khả nghịch, $M(f^{-1})=M(f)^{-1}$.</div><div class="callout">Từ khóa trong đề: <b>“khả nghịch”</b>, <b>“tính $D^{-1}$”</b>.</div>`,
            say: "Bài này thuộc dạng chín trong chương bốn: hợp ánh xạ và ánh xạ ngược. Từ khóa nhận dạng là hai chữ khả nghịch, và yêu cầu tính ánh xạ ngược. Phương pháp chung của dạng này là đưa về ma trận: f khả nghịch khi và chỉ khi ma trận của f khả nghịch, và ma trận của f mũ trừ một chính là ma trận nghịch đảo của ma trận của f." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ma trận chéo</span><span class="chip c2">Cách 2: Ker = 0 + cùng số chiều</span><span class="chip c3">Cách 3: đoán nguyên hàm rồi thử</span></div><div class="callout">Ba cách, dùng kiến thức Ch. IV §2.2, §2.3 · §1.3 · lớp 12.</div>`,
            say: "Bài này giải được bằng ba cách. Cách một: lập ma trận của D, thấy nó là ma trận chéo, rồi nghịch đảo. Cách hai: chứng minh nhân của D bằng không rồi dùng hai không gian cùng số chiều. Cách ba: đoán nguyên hàm nằm trong V rồi thử lại. Ba cách dùng ba mảng kiến thức khác nhau, và thầy sẽ so sánh thời gian ở cuối video." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo nhận ra “ma trận chéo”</span>Ánh xạ biến mỗi vectơ của cơ sở thành <b>bội của chính nó</b> ⇒ ma trận là <b>chéo</b>. Ở đây $e^{kx}\mapsto k\,e^{kx}$.</div>`,
            say: "Thầy chia sẻ mẹo nhìn nhanh. Nếu một ánh xạ biến mỗi vectơ của cơ sở thành bội của chính vectơ đó, thì ma trận của nó là ma trận chéo. Ở bài này, e mũ k x biến thành k nhân e mũ k x, đúng là bội của chính nó. Khi gặp phép đạo hàm trên không gian sinh bởi các hàm e mũ, em hãy nghĩ ngay đến ma trận chéo." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Cơ sở và ma trận biểu diễn (Ch. III, Ch. IV §2.2)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. III — Cơ sở</span>$V=L(v_1,v_2,v_3)$ và $v_1,v_2,v_3$ ĐLTT ⇒ $(v_1,v_2,v_3)$ là cơ sở, $\dim V=3$. Mỗi vectơ có <b>một</b> bộ tọa độ duy nhất.</div>`,
            say: "Kiến thức thứ nhất, từ chương ba. Nếu V được sinh bởi ba vectơ và ba vectơ đó độc lập tuyến tính thì chúng là một cơ sở của V, và số chiều của V bằng ba. Khi có cơ sở, mỗi vectơ của V có đúng một bộ tọa độ. Đây là lý do ta cần kiểm tra ba hàm e mũ x, e mũ hai x, e mũ ba x độc lập tuyến tính." },
          { html: R`<div class="box pf"><span class="lbl">$e^x,e^{2x},e^{3x}$ ĐLTT (Bài 13a, Ch. III)</span>Giả sử $ae^x+be^{2x}+ce^{3x}=0$ trên $[0,1]$. Chia cho $e^x$ và đặt $t=e^x$: $a+bt+ct^2=0$ với mọi $t\in[1,e]$.</div><div class="callout">Đa thức bậc $\le2$ có vô số nghiệm ⇒ $a=b=c=0$.</div>`,
            say: "Chứng minh nhanh. Giả sử a nhân e mũ x cộng b nhân e mũ hai x cộng c nhân e mũ ba x bằng không với mọi x trong đoạn không, một. Chia hai vế cho e mũ x rồi đặt t bằng e mũ x. Ta được a cộng b t cộng c t bình phương bằng không với mọi t trong đoạn từ một đến e. Đa thức bậc không quá hai mà có vô số nghiệm thì mọi hệ số bằng không. Vậy a, b, c đều bằng không." },
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2 — Ma trận biểu diễn</span>$M_{\mathcal B}^{\mathcal B}(f)$: <b>cột $j$</b> là tọa độ của $f(b_j)$ trong cơ sở $\mathcal B$.</div><div class="callout">Quy ước giáo trình: chỉ số dưới = cơ sở nguồn, chỉ số trên = cơ sở đích. Ở đây nguồn và đích đều là $\mathcal B$.</div>`,
            say: "Kiến thức thứ hai, mục hai chấm hai của chương bốn: ma trận biểu diễn. Với cơ sở B của V, cột thứ j của ma trận là tọa độ của f của b j trong cơ sở B. Theo quy ước của giáo trình, chỉ số dưới là cơ sở nguồn và chỉ số trên là cơ sở đích. Ở bài này nguồn và đích đều là V với cùng một cơ sở, nên hai chỉ số giống nhau." }
        ]},
        { title: "Khả nghịch và ma trận nghịch đảo (Ch. IV §1.3, §1.5, §2.3)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">§2.3 — Khả nghịch ⇔ ma trận khả nghịch</span>$f$ là đẳng cấu $\iff M_{\mathcal B}^{\mathcal B'}(f)$ khả nghịch, và $M(f^{-1})=\big(M(f)\big)^{-1}$.</div><div class="callout">Lý do: $f^{-1}\circ f=\mathrm{id}$ ⇒ $M(f^{-1})M(f)=I$.</div>`,
            say: "Kiến thức thứ ba, mục hai chấm ba. Ánh xạ f là đẳng cấu, tức khả nghịch, khi và chỉ khi ma trận biểu diễn của nó khả nghịch. Lúc đó ma trận của f mũ trừ một bằng nghịch đảo của ma trận của f. Lý do: f mũ trừ một hợp f bằng ánh xạ đồng nhất, và hợp ánh xạ ứng với tích ma trận, nên tích hai ma trận bằng ma trận đơn vị." },
          { html: R`<div class="box thm"><span class="lbl">§1.3 Hệ quả 1 — cùng số chiều</span>Nếu $\dim V=\dim V'$ thì: $f$ đơn ánh $\iff$ toàn ánh $\iff$ song ánh $\iff\operatorname{Ker}f=\{O\}$.</div><div class="callout">Song ánh + tuyến tính ⇒ $f^{-1}$ tự động tuyến tính (§1.5).</div>`,
            say: "Kiến thức thứ tư, hệ quả của định lý số chiều ở mục một chấm ba. Nếu hai không gian có cùng số chiều thì f là đơn ánh, toàn ánh, song ánh, và nhân của f bằng vectơ không, bốn điều này tương đương nhau. Ngoài ra, ở mục một chấm năm, nếu f song ánh và tuyến tính thì f mũ trừ một tự động tuyến tính. Đây là công cụ của Cách hai." },
          { html: R`<div class="box def"><span class="lbl">Ch. II, Ch. V — ma trận chéo</span>$\det\operatorname{diag}(a,b,c)=abc$. Nếu $a,b,c\neq0$ thì $\operatorname{diag}(a,b,c)^{-1}=\operatorname{diag}\big(\frac1a,\frac1b,\frac1c\big)$.</div><div class="callout">Vì $\operatorname{diag}(a,b,c)\cdot\operatorname{diag}(\frac1a,\frac1b,\frac1c)=I_3$. Không cần Gauss–Jordan!</div>`,
            say: "Kiến thức thứ năm, về ma trận chéo, từ chương hai và chương năm. Định thức của ma trận chéo bằng tích các phần tử trên đường chéo. Nếu các phần tử này đều khác không thì nghịch đảo của ma trận chéo là ma trận chéo mà mỗi phần tử là nghịch đảo của phần tử cũ. Em kiểm tra bằng cách nhân hai ma trận, được ma trận đơn vị. Không cần khử Gauss–Jordan." },
          { html: R`<div class="box ex"><span class="lbl">Lớp 12 — đạo hàm và nguyên hàm</span>$(e^{kx})'=k\,e^{kx}$, nên $\Big(\dfrac1k e^{kx}\Big)'=e^{kx}$ với $k\neq0$.</div>`,
            say: "Kiến thức cuối cùng, từ lớp mười hai, dùng cho Cách ba. Đạo hàm của e mũ k x bằng k nhân e mũ k x. Suy ra đạo hàm của một phần k nhân e mũ k x bằng e mũ k x, với k khác không. Như vậy một phần k e mũ k x là một nguyên hàm của e mũ k x. Ta đã đủ kiến thức cho cả ba cách." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ma trận chéo", title: "Lập ma trận của D rồi nghịch đảo (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Lập $M_{\mathcal B}^{\mathcal B}(D)$ với $\mathcal B=(e^x,e^{2x},e^{3x})$. Từ đó kết luận $D$ khả nghịch và đọc $D^{-1}(e^{kx})$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận của D trong cơ sở B gồm ba hàm e mũ x, e mũ hai x, e mũ ba x. Từ ma trận đó kết luận D khả nghịch và đọc ra D mũ trừ một của từng hàm. Em chưa cần làm đúng ngay, thử tay rồi quay lại so với thầy.", wait: 120 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\mathcal B=(e^x,e^{2x},e^{3x})$ là cơ sở của $V$, $\dim V=3$ (đã chứng minh ĐLTT).</span></div><div class="callout">Ma trận của $D$ cỡ $3\times3$.</div>`,
            say: "Bước một. Ta đã chứng minh ba hàm này độc lập tuyến tính và sinh ra V, nên B là cơ sở của V và số chiều của V bằng ba. Vì D đi từ V vào V, ma trận của D trong cơ sở B là ma trận vuông cỡ ba nhân ba. Ta sẽ lập từng cột, mỗi cột ứng với một hàm của cơ sở." },
          { html: R`<div class="step"><b class="n">B2</b><span>Kiểm $D$ đi vào $V$: $D(ae^x+be^{2x}+ce^{3x})=ae^x+2be^{2x}+3ce^{3x}\in V$.</span></div><div class="callout">Đạo hàm tuyến tính nên $D$ là ánh xạ tuyến tính từ $V$ vào $V$.</div>`,
            say: "Bước hai. Kiểm tra D thật sự đi từ V vào V. Lấy một hàm bất kỳ của V là a e mũ x cộng b e mũ hai x cộng c e mũ ba x, đạo hàm của nó là a e mũ x cộng hai b e mũ hai x cộng ba c e mũ ba x. Đó vẫn là tổ hợp tuyến tính của ba hàm cơ sở, nên nằm trong V. Đạo hàm lại là phép tuyến tính, nên D là ánh xạ tuyến tính." },
          { html: R`<div class="step"><b class="n">B3</b><span>$D(e^x)=e^x=1\cdot e^x+0\cdot e^{2x}+0\cdot e^{3x}$ ⇒ cột 1 là $(1,0,0)^T$.</span></div>`,
            say: "Bước ba, cột thứ nhất. D của e mũ x bằng e mũ x, viết theo cơ sở là một nhân e mũ x cộng không nhân e mũ hai x cộng không nhân e mũ ba x. Tọa độ là một, không, không. Đó là cột thứ nhất của ma trận." },
          { html: R`<div class="step"><b class="n">B4</b><span>$D(e^{2x})=2e^{2x}=0\cdot e^x+2\cdot e^{2x}+0\cdot e^{3x}$ ⇒ cột 2 là $(0,2,0)^T$.</span></div>`,
            say: "Bước bốn, cột thứ hai. D của e mũ hai x bằng hai nhân e mũ hai x, tức không nhân e mũ x, cộng hai nhân e mũ hai x, cộng không nhân e mũ ba x. Tọa độ là không, hai, không. Đó là cột thứ hai." },
          { html: R`<div class="step"><b class="n">B5</b><span>$D(e^{3x})=3e^{3x}=0\cdot e^x+0\cdot e^{2x}+3\cdot e^{3x}$ ⇒ cột 3 là $(0,0,3)^T$.</span></div>`,
            say: "Bước năm, cột thứ ba. D của e mũ ba x bằng ba nhân e mũ ba x, tức không nhân e mũ x, cộng không nhân e mũ hai x, cộng ba nhân e mũ ba x. Tọa độ là không, không, ba. Đó là cột thứ ba của ma trận." },
          { html: R`$$M_{\mathcal B}^{\mathcal B}(D)=\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix}$$<div class="callout">Ma trận <b>chéo</b>, đúng như dự đoán.</div>`,
            say: "Bước sáu. Xếp ba cột lại cạnh nhau, ta được ma trận chéo với ba phần tử trên đường chéo là một, hai, ba, và mọi chỗ khác bằng không. Đúng như dự đoán từ lúc đọc đề: vì đạo hàm của e mũ k x là k nhân chính nó." },
          { html: R`$$\det M=1\cdot2\cdot3=6\neq0$$<div class="ans-line">⇒ $M$ khả nghịch ⇒ $D$ khả nghịch (đẳng cấu).</div>`,
            say: "Bước bảy, chứng minh khả nghịch. Định thức của ma trận chéo bằng tích các phần tử chéo, một nhân hai nhân ba bằng sáu, khác không. Vậy ma trận khả nghịch. Theo mục hai chấm ba, D là đẳng cấu, tức là D khả nghịch. Việc thứ nhất của đề đã xong." },
          { html: R`$$M\big(D^{-1}\big)=M^{-1}=\begin{pmatrix}1&0&0\\0&\frac12&0\\0&0&\frac13\end{pmatrix}$$<div class="callout">Nghịch đảo từng phần tử chéo: $1\to1$, $2\to\frac12$, $3\to\frac13$.</div>`,
            say: "Bước tám, ma trận của D mũ trừ một. Nó bằng ma trận nghịch đảo của M. Vì M là ma trận chéo nên ta chỉ nghịch đảo từng phần tử trên đường chéo: một thành một, hai thành một phần hai, ba thành một phần ba. Em có thể kiểm tra: nhân ma trận này với M cho ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">B9</b><span>Cột 1 của $M^{-1}$ là $(1,0,0)^T$ ⇒ $D^{-1}(e^x)=1\cdot e^x=e^x$.</span></div>`,
            say: "Bước chín, đọc từng cột của ma trận nghịch đảo. Cột thứ nhất là một, không, không, nghĩa là D mũ trừ một của e mũ x bằng một nhân e mũ x, tức là chính e mũ x." },
          { html: R`<div class="step"><b class="n">B10</b><span>Cột 2 là $(0,\frac12,0)^T$ ⇒ $D^{-1}(e^{2x})=\dfrac12e^{2x}$.</span></div><div class="step"><b class="n">B11</b><span>Cột 3 là $(0,0,\frac13)^T$ ⇒ $D^{-1}(e^{3x})=\dfrac13e^{3x}$.</span></div>`,
            say: "Bước mười. Cột thứ hai là không, một phần hai, không, nên D mũ trừ một của e mũ hai x bằng một phần hai nhân e mũ hai x. Bước mười một. Cột thứ ba là không, không, một phần ba, nên D mũ trừ một của e mũ ba x bằng một phần ba nhân e mũ ba x." },
          { html: R`<div class="box sum"><span class="lbl">Kết quả Cách 1</span>$D$ khả nghịch; $D^{-1}(e^x)=e^x$, $D^{-1}(e^{2x})=\dfrac12e^{2x}$, $D^{-1}(e^{3x})=\dfrac13e^{3x}$.</div><div class="callout">Thử: $\Big(\dfrac13e^{3x}\Big)'=e^{3x}$ ✔.</div>`,
            say: "Kết luận Cách một. D khả nghịch, và D mũ trừ một của e mũ x, e mũ hai x, e mũ ba x lần lượt là e mũ x, một phần hai e mũ hai x, một phần ba e mũ ba x. Thử lại một trường hợp: đạo hàm của một phần ba e mũ ba x bằng một phần ba nhân ba nhân e mũ ba x, đúng bằng e mũ ba x. Cả hai câu hỏi được trả lời chỉ bằng một ma trận." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ker = 0 và cùng số chiều", title: "Chứng minh đơn ánh rồi suy ra song ánh (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Chứng minh $\operatorname{Ker}D=\{0\}$, rồi dùng $\dim V=\dim V$ để kết luận $D$ khả nghịch.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Chứng minh nhân của D chỉ gồm hàm không, sau đó dùng việc V và V có cùng số chiều để kết luận D là song ánh, tức là khả nghịch. Gợi ý: viết hàm tổng quát của V rồi cho đạo hàm bằng không.", wait: 90 },
          { html: R`<div class="step"><b class="n">B1</b><span>Lấy $f=ae^x+be^{2x}+ce^{3x}\in\operatorname{Ker}D$, tức $D(f)=0$.</span></div>`,
            say: "Bước một. Lấy một hàm f bất kỳ trong nhân của D. Hàm f nằm trong V nên có dạng a e mũ x cộng b e mũ hai x cộng c e mũ ba x, và D của f bằng không, nghĩa là đạo hàm của f là hàm không." },
          { html: R`<div class="step"><b class="n">B2</b><span>$D(f)=ae^x+2be^{2x}+3ce^{3x}=0$.</span></div>`,
            say: "Bước hai. Tính D của f bằng cách lấy đạo hàm từng số hạng, đạo hàm của e mũ k x là k nhân e mũ k x. Ta được a e mũ x cộng hai b e mũ hai x cộng ba c e mũ ba x, và tổng này bằng hàm không." },
          { html: R`<div class="step"><b class="n">B3</b><span>$e^x,e^{2x},e^{3x}$ ĐLTT ⇒ $a=0,\ 2b=0,\ 3c=0$ ⇒ $a=b=c=0$.</span></div><div class="callout">Vậy $f=0$: $\operatorname{Ker}D=\{0\}$ ⇒ $D$ đơn ánh.</div>`,
            say: "Bước ba. Ba hàm e mũ x, e mũ hai x, e mũ ba x độc lập tuyến tính, nên một tổ hợp tuyến tính bằng không thì mọi hệ số bằng không: a bằng không, hai b bằng không, ba c bằng không. Suy ra a, b, c đều bằng không, tức f là hàm không. Vậy nhân của D chỉ có hàm không, D là đơn ánh." },
          { html: R`<div class="step"><b class="n">B4</b><span>$D:V\to V$, $\dim V=\dim V=3$ ⇒ (Hệ quả 1, §1.3) $D$ đơn ánh ⇒ <b>song ánh</b>.</span></div><div class="callout">Song ánh + tuyến tính ⇒ $D$ khả nghịch, $D^{-1}$ tuyến tính.</div>`,
            say: "Bước bốn. D là ánh xạ từ V vào V, hai không gian có cùng số chiều bằng ba. Theo hệ quả của định lý số chiều, D đơn ánh thì cũng toàn ánh, và do đó song ánh. Một ánh xạ tuyến tính song ánh thì khả nghịch, và ánh xạ ngược tự động tuyến tính. Việc thứ nhất xong, hoàn toàn không cần lập ma trận." },
          { html: R`<div class="step"><b class="n">B5</b><span>Cách 2 mới chỉ cho biết $D^{-1}$ <b>tồn tại</b>. Để tính $D^{-1}(e^{2x})$: tìm $g=ae^x+be^{2x}+ce^{3x}$ sao cho $D(g)=e^{2x}$.</span></div>`,
            say: "Bước năm. Cách hai mới chỉ cho ta biết ánh xạ ngược tồn tại, chưa cho công thức. Để tính, ta giải trực tiếp. Chẳng hạn tính D mũ trừ một của e mũ hai x: tìm hàm g trong V, g bằng a e mũ x cộng b e mũ hai x cộng c e mũ ba x, sao cho D của g bằng e mũ hai x." },
          { html: R`<div class="step"><b class="n">B6</b><span>$ae^x+2be^{2x}+3ce^{3x}=0\cdot e^x+1\cdot e^{2x}+0\cdot e^{3x}$ ⇒ đồng nhất hệ số (ĐLTT): $a=0,\ 2b=1,\ 3c=0$.</span></div><div class="ans-line">$g=\dfrac12e^{2x}$</div>`,
            say: "Bước sáu. Viết D của g bằng e mũ hai x, tức không nhân e mũ x cộng một nhân e mũ hai x cộng không nhân e mũ ba x. Vì ba hàm độc lập tuyến tính, ta đồng nhất hệ số: a bằng không, hai b bằng một, ba c bằng không. Suy ra b bằng một phần hai. Vậy D mũ trừ một của e mũ hai x bằng một phần hai e mũ hai x." },
          { html: R`<div class="step"><b class="n">B7</b><span>Tương tự: $D(g)=e^x\Rightarrow a=1,\,2b=0,\,3c=0\Rightarrow g=e^x$.</span></div><div class="step"><b class="n">B8</b><span>$D(g)=e^{3x}\Rightarrow a=0,\,2b=0,\,3c=1\Rightarrow g=\frac13e^{3x}$.</span></div>`,
            say: "Bước bảy. Làm tương tự cho e mũ x: a bằng một, hai b bằng không, ba c bằng không, nên g bằng e mũ x. Bước tám. Với e mũ ba x: a bằng không, hai b bằng không, ba c bằng một, nên g bằng một phần ba e mũ ba x. Kết quả trùng hoàn toàn với Cách một, nhưng ta phải giải ba lần, dài hơn." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Đoán nguyên hàm trong V rồi thử", title: "Tìm thẳng D^{-1}(h) bằng nguyên hàm (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tìm hàm $g\in V$ sao cho $g'=e^{kx}$, với $k=1,2,3$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này trước. Với mỗi k bằng một, hai, ba, tìm một hàm g nằm trong V mà đạo hàm của g bằng e mũ k x. Em hãy nghĩ đến nguyên hàm quen thuộc của lớp mười hai, nhưng nhớ rằng g phải nằm trong V.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D^{-1}(h)=g\iff g\in V$ và $g'=h$. Cần tìm nguyên hàm của $e^{kx}$ <b>nằm trong $V$</b>.</span></div>`,
            say: "Bước một. Ta nhắc lại định nghĩa: D mũ trừ một của h bằng g khi và chỉ khi g nằm trong V và đạo hàm của g bằng h. Vậy ta cần tìm một nguyên hàm của e mũ k x mà nằm trong V." },
          { html: R`<div class="step"><b class="n">B2</b><span>Nguyên hàm của $e^{kx}$: $\dfrac1ke^{kx}+C$. Chọn $C=0$: $g=\dfrac1ke^{kx}$.</span></div><div class="callout">$\dfrac1ke^{kx}\in V$ vì là bội của $e^{kx}$ ✔.</div>`,
            say: "Bước hai. Nguyên hàm của e mũ k x là một phần k nhân e mũ k x cộng hằng số C. Ta chọn C bằng không, được g bằng một phần k nhân e mũ k x. Hàm này nằm trong V vì nó là một số nhân với một trong ba hàm sinh của V. Vậy g thỏa cả hai điều kiện." },
          { html: R`<div class="step"><b class="n">B3</b><span>$k=1$: $g=e^x$ · $k=2$: $g=\frac12e^{2x}$ · $k=3$: $g=\frac13e^{3x}$.</span></div><div class="callout">Trùng Cách 1 và Cách 2 ✔.</div>`,
            say: "Bước ba. Với k bằng một ta được e mũ x. Với k bằng hai ta được một phần hai e mũ hai x. Với k bằng ba ta được một phần ba e mũ ba x. Ba kết quả trùng với Cách một và Cách hai, và ta không cần lập ma trận." },
          { html: R`<div class="box warn"><span class="lbl">Vì sao đáp án là DUY NHẤT?</span>$D$ song ánh (Cách 2) ⇒ mỗi $h\in V$ có đúng <b>một</b> nghịch ảnh. Cách 3 chỉ tìm được “một” nghiệm; tính duy nhất do $\operatorname{Ker}D=\{0\}$.</div>`,
            say: "Bước bốn, một điểm lý thuyết cần cẩn thận. Cách ba tìm được một hàm g thỏa mãn, nhưng vì sao đó là D mũ trừ một duy nhất? Vì D là song ánh, mà ta đã chứng minh ở Cách hai, nên mỗi hàm h chỉ có đúng một nghịch ảnh trong V. Nói cách khác, hai nguyên hàm khác nhau một hằng số, mà hàm hằng khác không không thuộc V." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: không có “+ C”</span>Hàm hằng $C\neq0$ <b>không</b> thuộc $V$: nếu $C=ae^x+be^{2x}+ce^{3x}$ thì $at+bt^2+ct^3-C=0$ trên $[1,e]$ ⇒ mọi hệ số bằng 0, kể cả $C=0$.</div>`,
            say: "Bước năm, đây là bẫy rất hay gặp. Nhiều bạn viết D mũ trừ một của e mũ x bằng e mũ x cộng C. Sai, vì hàm hằng khác không không thuộc V. Thật vậy, nếu hằng C bằng a e mũ x cộng b e mũ hai x cộng c e mũ ba x, đặt t bằng e mũ x, ta được đa thức a t cộng b t bình phương cộng c t lập phương trừ C bằng không với vô số t, nên mọi hệ số bằng không, kể cả C." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Ma trận chéo</td><td>Ch. IV §2.2, §2.3; Ch. II</td><td>≈ 3 phút</td><td>Cơ sở là các $e^{kx}$</td></tr><tr><td>2. Ker = 0</td><td>Ch. IV §1.3</td><td>≈ 2 phút (+ 1 phút / giá trị)</td><td>Chỉ cần chứng minh khả nghịch</td></tr><tr><td>3. Nguyên hàm</td><td>Lớp 12</td><td>≈ 30 giây</td><td>Chỉ cần tính $D^{-1}$, hoặc thử lại</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng mục hai chấm hai và hai chấm ba của chương bốn cùng ma trận nghịch đảo, mất khoảng ba phút, dùng khi cơ sở gồm các hàm e mũ k x. Cách hai dùng hệ quả định lý số chiều, khoảng hai phút nhưng phải giải thêm cho mỗi giá trị cần tính. Cách ba chỉ dùng nguyên hàm lớp mười hai, khoảng ba mươi giây, nhưng chỉ tính được ánh xạ ngược." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: một ma trận trả lời <b>cả hai</b> câu hỏi (khả nghịch + ba giá trị $D^{-1}$). Rồi dùng <b>Cách 3</b> làm phép thử ở cuối.</div>`,
            say: "Cho bài này, cách tối ưu là Cách một. Chỉ cần một ma trận chéo là trả lời được cả hai câu hỏi của đề: vừa chứng minh khả nghịch, vừa đọc ngay ba giá trị của D mũ trừ một. Sau đó em ghi thêm Cách ba làm phép thử, mất chừng mười giây, để chắc chắn không nhầm hệ số." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung về nghịch đảo</span>① Ma trận <b>chéo</b> ⇒ nghịch đảo từng phần tử.<br>② Ma trận $2\times2$ ⇒ phụ hợp $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (Ch. V).<br>③ Từ $3\times3$ trở lên ⇒ Gauss–Jordan (Ch. II).</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: ma trận chéo thì nghịch đảo từng phần tử trên đường chéo. Hai: ma trận hai nhân hai thì dùng công thức phụ hợp ở chương năm, một phần định thức nhân ma trận đổi chỗ hai số trên đường chéo, đổi dấu hai số còn lại. Ba: từ ba nhân ba trở lên mà không chéo thì dùng khử Gauss–Jordan của chương hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhận ra ngay</span>Cơ sở gồm $e^{kx}$: đạo hàm cho <b>bội của chính nó</b> ⇒ ma trận chéo $\operatorname{diag}(k_1,k_2,k_3)$ — ghi thẳng, không cần tính.</div><div class="callout">Đây là “cơ sở riêng” của phép đạo hàm.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Khi cơ sở gồm các hàm e mũ k x, đạo hàm của mỗi hàm là bội của chính nó, nên ma trận của phép đạo hàm là ma trận chéo với các số k trên đường chéo. Em có thể ghi thẳng ma trận mà không cần tính từng cột. Cơ sở như vậy giúp phép đạo hàm trở nên đơn giản nhất có thể." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>Lấy bất kỳ $g=D^{-1}(h)$ đã tìm và <b>lấy đạo hàm</b>: phải ra đúng $h$. Với $\frac13e^{3x}$: đạo hàm $=\frac13\cdot3e^{3x}=e^{3x}$ ✔.</div>`,
            say: "Mẹo thử lại thứ hai. Lấy đạo hàm các hàm vừa tìm được, kết quả phải trở về đúng hàm ban đầu. Một phần hai e mũ hai x có đạo hàm bằng một phần hai nhân hai nhân e mũ hai x, bằng e mũ hai x. Phép thử này mất chưa đến mười giây, và nó bắt được ngay lỗi quên chia cho k, lỗi hay gặp nhất." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — thêm “+ C”</span>$D^{-1}(e^x)\neq e^x+C$. Hàm hằng khác $0$ <b>không thuộc</b> $V$, nên không có “+ C”.</div>`,
            say: "Bẫy thứ nhất, đã nói ở Cách ba: không được viết cộng C. D mũ trừ một của e mũ x bằng đúng e mũ x, không cộng hằng số, vì hàm hằng khác không không thuộc V. Trong không gian V này, mọi hàm đều là tổ hợp của ba hàm e mũ, và ánh xạ ngược là một ánh xạ xác định rõ, không có hằng số tự do." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — quên chứng minh ĐLTT</span>Phải nói rõ $e^x,e^{2x},e^{3x}$ ĐLTT (Bài 13a) thì mới gọi là <b>cơ sở</b>; nếu không, “ma trận” và “tọa độ” chưa có nghĩa.</div><div class="box warn"><span class="lbl">Bẫy 3 — lẫn chiều</span>Cột $j$ ứng với $D(b_j)$, không phải dòng. Ở bài này ma trận chéo nên không phát hiện lỗi, nhưng bài khác sẽ sai.</div>`,
            say: "Bẫy thứ hai: quên chứng minh ba hàm độc lập tuyến tính. Phải nói rõ điều đó thì mới được gọi chúng là cơ sở, và mới có ma trận, có tọa độ. Bẫy thứ ba: xếp ảnh của vectơ cơ sở thành dòng thay vì cột. Ở bài này ma trận chéo nên làm sai vẫn ra đúng, nhưng ở bài khác sẽ sai, nên em hãy luôn xếp thành cột ngay từ bây giờ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$D$ khả nghịch; $M(D)=\operatorname{diag}(1,2,3)$, $\det=6\neq0$.<br>$D^{-1}(e^x)=e^x$, $D^{-1}(e^{2x})=\frac12e^{2x}$, $D^{-1}(e^{3x})=\frac13e^{3x}$.</div><div class="callout">$M(D^{-1})=\operatorname{diag}\big(1,\frac12,\frac13\big)$.</div>`,
            say: "Tóm tắt Bài sáu. D khả nghịch vì ma trận của D trong cơ sở e mũ x, e mũ hai x, e mũ ba x là ma trận chéo một, hai, ba, định thức bằng sáu khác không. Ma trận của D mũ trừ một là ma trận chéo một, một phần hai, một phần ba. Từ đó D mũ trừ một của e mũ x là e mũ x, của e mũ hai x là một phần hai e mũ hai x, của e mũ ba x là một phần ba e mũ ba x." },
          { html: R`<div class="callout">🎯 Đề thi: dùng <b>Cách 1</b> (một ma trận chéo trả lời cả hai ý), thêm một dòng <b>thử bằng đạo hàm</b>. Nhớ: không có “+ C”, và phải nói ba hàm là cơ sở.</div>`,
            say: "Chiến lược thi: dùng Cách một làm lời giải chính, vì một ma trận chéo trả lời được cả hai ý, rồi thêm một dòng thử lại bằng đạo hàm. Hãy nhớ ba điều: nói rõ ba hàm là cơ sở, nhận ra đạo hàm cho ma trận chéo, và không viết cộng C. Hẹn gặp em ở video tiếp theo của Chương bốn." }
        ]}
      ]}
    ]
  };
})();
