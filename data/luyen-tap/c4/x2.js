/* Video giải bài — Chương 4, x2: Bài bổ sung — M_C^C(f) hai cách và công thức f^n */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/x2"] = {
    id: "g-x2", title: "Bài bổ sung — Ma trận trong cơ sở mới M_C^C(f) và công thức f^n", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài bổ sung — đổi cơ sở và lũy thừa $f^n$</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f:\mathbb R^2\to\mathbb R^2$, $f(x,y)=(x+y,\ -2x+4y)$ và cơ sở $\mathcal C=((1,1),(1,2))$. Tìm $M_{\mathcal C}^{\mathcal C}(f)$ theo hai cách: trực tiếp và bằng công thức $P^{-1}AP$. Suy ra công thức $f^n$.</div>`,
            say: "Chào em. Bài bổ sung hôm nay: cho f đi từ R hai vào R hai, f của x, y bằng x cộng y, trừ hai x cộng bốn y, và cơ sở C gồm hai vectơ một, một và một, hai. Tìm ma trận của f trong cơ sở C theo hai cách, trực tiếp và bằng công thức P nghịch đảo nhân A nhân P. Sau đó suy ra công thức của f lũy thừa n. Thầy sẽ đi thật chậm từng bước." },
          { html: R`<div class="chips"><span class="chip c1">$f(x,y)=(x+y,\,-2x+4y)$</span><span class="chip c2">$c_1=(1,1)$</span><span class="chip c3">$c_2=(1,2)$</span></div><div class="callout">Gạch chân: <b>hai cách</b> cho ma trận; <b>“suy ra”</b> $f^n$ ⇒ phải dùng kết quả vừa tìm.</div>`,
            say: "Ta gạch chân các dữ kiện. Công thức của f, hai vectơ c một bằng một, một, c hai bằng một, hai của cơ sở C. Đề cho hai cách tìm ma trận, và chữ suy ra ở câu cuối là gợi ý quan trọng: công thức của f lũy thừa n phải được suy ra từ ma trận mới tìm được, chứ không tính lại từ đầu. Nếu để ý, ta thấy cơ sở C được chọn rất khéo." },
          { html: R`<div class="box q"><span class="lbl">Ba việc phải làm</span>① $M_{\mathcal C}^{\mathcal C}(f)$ trực tiếp.<br>② $M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$.<br>③ Công thức $f^n(x,y)$.</div><div class="callout">Quy ước giáo trình: $M_{\mathcal C}^{\mathcal C}$ — dưới là cơ sở nguồn, trên là cơ sở đích.</div>`,
            say: "Ba việc cần làm. Một: tìm ma trận của f trong cơ sở C bằng cách trực tiếp. Hai: tìm lại bằng công thức P nghịch đảo A P và đối chiếu. Ba: tìm công thức của f lũy thừa n của x, y. Theo quy ước của giáo trình, chỉ số dưới là cơ sở nguồn, chỉ số trên là cơ sở đích, ở đây cả hai đều là C." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 10 — đổi cơ sở cho tự đồng cấu", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 10 — Đổi cơ sở</span>Biết $A=M_{\mathcal B}^{\mathcal B}(f)$ ($\mathcal B$ chính tắc) và cơ sở mới $\mathcal C$; tìm $M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$, cột của $P$ là các vectơ của $\mathcal C$.</div><div class="callout">Từ khóa: <b>“trong cơ sở $\mathcal C$”</b>, <b>“$P^{-1}AP$”</b>, <b>“$f^n$”</b>.</div>`,
            say: "Bài này thuộc dạng mười: đổi cơ sở cho tự đồng cấu. Biết ma trận A của f trong cơ sở chính tắc và một cơ sở mới C, ta tìm ma trận của f trong cơ sở C bằng công thức P nghịch đảo A P, trong đó các cột của P là các vectơ của cơ sở C. Các từ khóa là trong cơ sở C, P nghịch đảo A P, và lũy thừa n của f." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: trực tiếp $f(c_j)$</span><span class="chip c2">Cách 2: $P^{-1}AP$</span><span class="chip c3">Cách 3: $A^n=PD^nP^{-1}$</span><span class="chip c4">Cách 4: $A^n=\alpha A+\beta I$</span></div>`,
            say: "Bài này có bốn cách. Hai cách đầu tìm ma trận chéo mới: Cách một tính trực tiếp ảnh của từng vectơ cơ sở, Cách hai dùng công thức P nghịch đảo A P. Hai cách sau tìm lũy thừa: Cách ba dùng A lũy thừa n bằng P D lũy thừa n P nghịch đảo, Cách bốn dùng đa thức triệt tiêu, một kiến thức nằm ngoài giáo trình nhưng rất nhanh. Cuối video thầy so sánh bốn cách." },
          { html: R`<div class="box ex"><span class="lbl">Mẹo nhận ra</span>Đề cho cơ sở $\mathcal C$ “đẹp” rồi hỏi $f^n$ ⇒ ma trận mới chắc chắn là <b>chéo</b>: mỗi vectơ của $\mathcal C$ được $f$ biến thành bội của chính nó.</div>`,
            say: "Mẹo nhận ra nhanh. Khi đề cho trước một cơ sở trông rất đặc biệt, rồi sau đó hỏi f lũy thừa n, thì gần như chắc chắn ma trận mới là ma trận chéo, nghĩa là f biến mỗi vectơ của cơ sở C thành một bội của chính nó. Khi đó lũy thừa n trở nên rất dễ: chỉ cần lũy thừa từng phần tử chéo. Ta sẽ kiểm chứng điều này ngay ở Cách một." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho bốn cách", scenes: [
        { title: "Ma trận biểu diễn trong cơ sở C (Ch. III, Ch. IV §2.2)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV §2.2</span>Cột $j$ của $M_{\mathcal C}^{\mathcal C}(f)$ là <b>tọa độ của $f(c_j)$ theo cơ sở $\mathcal C$</b> (không phải tọa độ chính tắc!).</div><div class="callout">Tọa độ theo $\mathcal C$: $v=\alpha c_1+\beta c_2\Rightarrow(\alpha,\beta)$ (Ch. III).</div>`,
            say: "Kiến thức thứ nhất, mục hai chấm hai. Cột thứ j của ma trận f trong cơ sở C là tọa độ của f của c j, nhưng tính theo cơ sở C, chứ không phải tọa độ thông thường. Muốn có tọa độ này, ta phải viết f của c j là tổ hợp tuyến tính của c một và c hai. Hai hệ số trong tổ hợp đó mới là tọa độ, theo chương ba." }
        ]},
        { title: "Đổi cơ sở và lũy thừa (Ch. IV §2.3)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">§2.3 — Đổi cơ sở</span>$P=M_{\mathcal C}^{\mathcal B}(\mathrm{id})$ (cột là các vectơ của $\mathcal C$ viết trong $\mathcal B$). Khi đó $M_{\mathcal C}^{\mathcal B}(f)=AP$ và $M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP$.</div>`,
            say: "Kiến thức thứ hai, mục hai chấm ba, công thức đổi cơ sở. Gọi P là ma trận có các cột là các vectơ của cơ sở C, viết trong cơ sở chính tắc. Khi đó A nhân P là ma trận của f đi từ cơ sở C sang cơ sở chính tắc, các cột chính là f của c j. Và ma trận của f trong cơ sở C bằng P nghịch đảo nhân A nhân P." },
          { html: R`<div class="box thm"><span class="lbl">§2.3 — Hợp ↔ tích, lũy thừa</span>$M(f\circ f)=M(f)M(f)$ ⇒ $M(f^n)=A^n$. Nếu $A=PDP^{-1}$ thì $A^n=PD^nP^{-1}$.</div><div class="callout">Với $D=\operatorname{diag}(d_1,d_2)$: $D^n=\operatorname{diag}(d_1^n,d_2^n)$.</div>`,
            say: "Kiến thức thứ ba, cũng ở mục hai chấm ba: hợp ánh xạ ứng với tích ma trận. Suy ra ma trận của f lũy thừa n, trong cơ sở chính tắc, bằng A lũy thừa n. Và nếu A bằng P D P nghịch đảo thì A lũy thừa n bằng P D lũy thừa n P nghịch đảo. Với D là ma trận chéo thì D lũy thừa n chỉ cần lũy thừa từng phần tử chéo." }
        ]},
        { title: "Nghịch đảo 2×2 (Ch. V) và đa thức triệt tiêu", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V — Nghịch đảo $2\times2$</span>$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (phụ hợp) — nhanh hơn Gauss–Jordan.</div>`,
            say: "Kiến thức thứ tư, chương năm: nghịch đảo của ma trận hai nhân hai. Bằng một phần định thức, nhân với ma trận mà hai phần tử đường chéo đổi chỗ, hai phần tử còn lại đổi dấu. Dùng công thức phụ hợp này nhanh hơn rất nhiều so với khử Gauss–Jordan khi ma trận chỉ hai nhân hai." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — Cayley–Hamilton ($2\times2$)</span>$A^2-(\operatorname{tr}A)A+(\det A)I=O$. Ta không dùng như định lý có sẵn: sẽ <b>kiểm bằng nhân ma trận</b> trực tiếp.</div><div class="callout">Từ đó chia đa thức: $\lambda^n=q(\lambda)(\lambda^2-5\lambda+6)+\alpha\lambda+\beta$.</div>`,
            say: "Kiến thức cuối cùng, nằm ngoài giáo trình, dùng cho Cách bốn: định lý Cayley–Hamilton cho ma trận hai nhân hai. Ma trận A thỏa mãn A bình phương trừ vết nhân A cộng định thức nhân I bằng ma trận không. Thầy nhắc rõ đây là kiến thức ngoài giáo trình, nên trong bài ta sẽ kiểm tra trực tiếp bằng phép nhân ma trận, không cần xin phép công nhận định lý." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Trực tiếp f(c_j)", title: "Tính ảnh từng vectơ cơ sở rồi tìm tọa độ theo C (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $f(1,1)$ và $f(1,2)$, rồi viết mỗi kết quả dưới dạng $\alpha c_1+\beta c_2$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Tính f của một, một và f của một, hai, sau đó viết mỗi kết quả thành tổ hợp tuyến tính của c một và c hai. Hai hệ số của tổ hợp là một cột của ma trận. Hãy thử xem em có nhận ra điều đặc biệt nào không.", wait: 75 },
          { html: R`<div class="step"><b class="n">B1</b><span>$c_1,c_2$ không cùng phương ($\det\begin{pmatrix}1&1\\1&2\end{pmatrix}=1\neq0$) ⇒ $\mathcal C$ là cơ sở của $\mathbb R^2$.</span></div>`,
            say: "Bước một. Kiểm tra C là cơ sở. Hai vectơ c một và c hai không cùng phương, thật vậy, định thức ghép chúng bằng một nhân hai trừ một nhân một bằng một, khác không. Hai vectơ độc lập tuyến tính trong R hai là một cơ sở." },
          { html: R`<div class="step"><b class="n">B2</b><span>$f(c_1)=f(1,1)=(1+1,\ -2+4)=(2,2)$.</span></div>`,
            say: "Bước hai. Tính f của c một, tức f của một, một. Tọa độ thứ nhất là x cộng y bằng một cộng một bằng hai. Tọa độ thứ hai là trừ hai x cộng bốn y bằng trừ hai cộng bốn bằng hai. Vậy f của c một bằng hai, hai." },
          { html: R`<div class="step"><b class="n">B3</b><span>$(2,2)=2\cdot(1,1)+0\cdot(1,2)=2c_1+0\,c_2$ ⇒ cột 1 là $(2,0)^T$.</span></div><div class="callout">$f(c_1)$ là <b>bội</b> của $c_1$ (hệ số 2).</div>`,
            say: "Bước ba. Viết hai, hai theo cơ sở C: hai nhân một, một cộng không nhân một, hai. Quan sát thấy f của c một chính là hai lần c một, một bội của chính nó. Vậy tọa độ theo C của f của c một là hai, không, và đó là cột thứ nhất của ma trận." },
          { html: R`<div class="step"><b class="n">B4</b><span>$f(c_2)=f(1,2)=(1+2,\ -2+8)=(3,6)$.</span></div>`,
            say: "Bước bốn. Tính f của c hai, tức f của một, hai. Tọa độ thứ nhất là x cộng y bằng một cộng hai bằng ba. Tọa độ thứ hai là trừ hai x cộng bốn y bằng trừ hai cộng tám bằng sáu. Vậy f của c hai bằng ba, sáu." },
          { html: R`<div class="step"><b class="n">B5</b><span>Giải $\alpha(1,1)+\beta(1,2)=(3,6)$: $\alpha+\beta=3$, $\alpha+2\beta=6$ ⇒ $\beta=3$, $\alpha=0$.</span></div><div class="callout">Hay nhìn ngay: $(3,6)=3\cdot(1,2)=0\,c_1+3\,c_2$.</div>`,
            say: "Bước năm. Tìm tọa độ của ba, sáu theo cơ sở C. Giải hệ alpha cộng beta bằng ba và alpha cộng hai beta bằng sáu. Trừ hai phương trình ta được beta bằng ba, rồi alpha bằng không. Hoặc nhìn ngay: ba, sáu bằng ba lần một, hai. Vậy f của c hai bằng ba lần c hai, tọa độ theo C là không, ba." },
          { html: R`$$M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&0\\0&3\end{pmatrix}$$<div class="callout">Ma trận <b>chéo</b>, đúng như dự đoán.</div>`,
            say: "Bước sáu. Xếp hai cột lại: cột thứ nhất là hai, không, cột thứ hai là không, ba. Ma trận của f trong cơ sở C là ma trận chéo hai, ba. Đúng như dự đoán từ mẹo ở đầu video. Cách một xong, chỉ khoảng một phút, và không cần ma trận nghịch đảo." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — P⁻¹AP", title: "Dùng công thức đổi cơ sở với nghịch đảo 2×2 (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết $A$ (ma trận chính tắc của $f$) và $P$ (cột là $c_1,c_2$), tính $P^{-1}$ bằng công thức $2\times2$, rồi tính $P^{-1}AP$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận A của f trong cơ sở chính tắc, ma trận P có hai cột là c một và c hai. Tính P nghịch đảo bằng công thức hai nhân hai, rồi nhân ba ma trận P nghịch đảo, A, P. Nhớ thứ tự nhân, đây là chỗ hay nhầm.", wait: 75 },
          { html: R`<div class="step"><b class="n">B1</b><span>Đọc hệ số của $f(x,y)=(1\cdot x+1\cdot y,\ -2x+4y)$: dòng 1 là $(1,1)$, dòng 2 là $(-2,4)$.</span></div>$$A=\begin{pmatrix}1&1\\-2&4\end{pmatrix}$$`,
            say: "Bước một. Đọc ma trận A theo dòng. Tọa độ thứ nhất của f là một nhân x cộng một nhân y, nên dòng một là một, một. Tọa độ thứ hai là trừ hai x cộng bốn y, nên dòng hai là trừ hai, bốn. Vậy A bằng một, một; trừ hai, bốn. Đây là ma trận của f trong cơ sở chính tắc." },
          { html: R`<div class="step"><b class="n">B2</b><span>Cột của $P$ là $c_1,c_2$:</span></div>$$P=\begin{pmatrix}1&1\\1&2\end{pmatrix},\qquad \det P=1\cdot2-1\cdot1=1$$`,
            say: "Bước hai. Ma trận chuyển P có các cột là các vectơ của cơ sở C: cột thứ nhất là một, một, cột thứ hai là một, hai. Định thức của P bằng một nhân hai trừ một nhân một bằng một. Định thức khác không, nên P khả nghịch, phù hợp với việc C là cơ sở." },
          { html: R`<div class="step"><b class="n">B3</b><span>Phụ hợp: đổi chỗ $1\leftrightarrow2$ trên đường chéo, đổi dấu hai số còn lại, chia $\det=1$.</span></div>$$P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$$`,
            say: "Bước ba. Nghịch đảo bằng công thức phụ hợp. Đổi chỗ hai số trên đường chéo là một và hai, thành hai và một. Đổi dấu hai số còn lại, một và một, thành trừ một và trừ một. Chia cho định thức bằng một, không đổi. Vậy P nghịch đảo bằng hai, trừ một; trừ một, một. Em có thể nhân thử với P để kiểm tra bằng ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">B4</b><span>$AP$: cột 1 $=A\binom11=\binom{2}{2}$, cột 2 $=A\binom12=\binom{3}{6}$.</span></div>$$AP=\begin{pmatrix}2&3\\2&6\end{pmatrix}$$`,
            say: "Bước bốn. Tính A nhân P, nhân A với từng cột của P. A nhân một, một bằng một cộng một là hai, trừ hai cộng bốn là hai: cột thứ nhất là hai, hai. A nhân một, hai bằng một cộng hai là ba, trừ hai cộng tám là sáu: cột thứ hai là ba, sáu. Chú ý, đây chính là f của c một và f của c hai ở Cách một." },
          { html: R`<div class="step"><b class="n">B5</b><span>$P^{-1}(AP)$: dòng 1 $=(2,-1)$ nhân hai cột: $2\cdot2-1\cdot2=2$ và $2\cdot3-1\cdot6=0$.</span></div>`,
            say: "Bước năm. Tính P nghịch đảo nhân A P, dòng một trước. Dòng một của P nghịch đảo là hai, trừ một. Nhân với cột một của A P là hai, hai: hai nhân hai trừ một nhân hai bằng hai. Nhân với cột hai là ba, sáu: hai nhân ba trừ một nhân sáu bằng sáu trừ sáu bằng không." },
          { html: R`<div class="step"><b class="n">B6</b><span>Dòng 2 $=(-1,1)$: $-1\cdot2+1\cdot2=0$ và $-1\cdot3+1\cdot6=3$.</span></div>$$M_{\mathcal C}^{\mathcal C}(f)=P^{-1}AP=\begin{pmatrix}2&0\\0&3\end{pmatrix}$$`,
            say: "Bước sáu, dòng hai. Dòng hai của P nghịch đảo là trừ một, một. Nhân với cột một là hai, hai: trừ hai cộng hai bằng không. Nhân với cột hai là ba, sáu: trừ ba cộng sáu bằng ba. Ta được ma trận chéo hai, ba, đúng bằng kết quả của Cách một. Hai cách cho cùng một kết quả, và Cách hai tốn thời gian hơn nhiều." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — A^n = P Dⁿ P⁻¹", title: "Suy ra công thức f^n từ ma trận chéo (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Từ $D=P^{-1}AP$, suy ra $A=PDP^{-1}$ rồi $A^n$, rồi viết $f^n(x,y)$.</div>`,
            say: "Cách ba, tìm công thức của f lũy thừa n. Em hãy dừng video và thử làm theo cách này trước. Từ D bằng P nghịch đảo A P, suy ra A bằng P D P nghịch đảo, rồi tính A lũy thừa n, cuối cùng viết công thức f lũy thừa n của x, y. Hãy nhớ D là ma trận chéo hai, ba.", wait: 75 },
          { html: R`<div class="step"><b class="n">B1</b><span>$D=P^{-1}AP$ ⇒ nhân trái $P$, nhân phải $P^{-1}$: $A=PDP^{-1}$.</span></div>`,
            say: "Bước một. Từ D bằng P nghịch đảo A P, nhân bên trái hai vế với P và nhân bên phải hai vế với P nghịch đảo. Ta được P D P nghịch đảo bằng P P nghịch đảo A P P nghịch đảo, tức bằng A. Vậy A bằng P D P nghịch đảo." },
          { html: R`$$A^2=PDP^{-1}\cdot PDP^{-1}=PD(P^{-1}P)DP^{-1}=PD^2P^{-1}$$<div class="callout">Các $P^{-1}P=I$ ở giữa triệt tiêu ⇒ $A^n=PD^nP^{-1}$.</div>`,
            say: "Bước hai. Tính A bình phương bằng P D P nghịch đảo nhân P D P nghịch đảo. Hai thừa số P nghịch đảo nhân P ở giữa bằng ma trận đơn vị nên triệt tiêu, còn lại P D bình phương P nghịch đảo. Tương tự, với n thừa số, mọi cặp ở giữa đều triệt tiêu, nên A lũy thừa n bằng P D lũy thừa n P nghịch đảo." },
          { html: R`<div class="step"><b class="n">B3</b><span>$D$ chéo ⇒ $D^n=\begin{pmatrix}2^n&0\\0&3^n\end{pmatrix}$ (lũy thừa từng phần tử chéo).</span></div>`,
            say: "Bước ba. Vì D là ma trận chéo hai, ba, nên D lũy thừa n là ma trận chéo hai lũy thừa n, ba lũy thừa n. Đây là lý do ta thích ma trận chéo: lũy thừa chỉ cần lũy thừa từng phần tử trên đường chéo. Em đừng áp dụng điều này cho ma trận A, vì A không chéo." },
          { html: R`<div class="step"><b class="n">B4</b><span>$PD^n$: nhân từng cột của $P$ với $2^n$, $3^n$.</span></div>$$PD^n=\begin{pmatrix}2^n&3^n\\2^n&2\cdot3^n\end{pmatrix}$$`,
            say: "Bước bốn. Tính P nhân D lũy thừa n. Nhân bên phải với ma trận chéo nghĩa là nhân cột thứ nhất của P với hai lũy thừa n, nhân cột thứ hai với ba lũy thừa n. Cột thứ nhất một, một thành hai mũ n, hai mũ n. Cột thứ hai một, hai thành ba mũ n, hai nhân ba mũ n." },
          { html: R`<div class="step"><b class="n">B5</b><span>Nhân với $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$. Dòng 1: $2\cdot2^n-3^n$ và $-2^n+3^n$.</span></div>`,
            say: "Bước năm, nhân tiếp với P nghịch đảo, dòng một. Dòng một của P D mũ n là hai mũ n, ba mũ n. Nhân với cột một của P nghịch đảo là hai, trừ một: hai nhân hai mũ n trừ ba mũ n, tức hai mũ n cộng một trừ ba mũ n. Nhân với cột hai là trừ một, một: trừ hai mũ n cộng ba mũ n." },
          { html: R`<div class="step"><b class="n">B6</b><span>Dòng 2: $2\cdot2^n-2\cdot3^n$ và $-2^n+2\cdot3^n$.</span></div>$$A^n=\begin{pmatrix}2^{n+1}-3^n&3^n-2^n\\2^{n+1}-2\cdot3^n&2\cdot3^n-2^n\end{pmatrix}$$`,
            say: "Bước sáu, dòng hai. Dòng hai của P D mũ n là hai mũ n, hai nhân ba mũ n. Nhân với cột một của P nghịch đảo: hai nhân hai mũ n trừ hai nhân ba mũ n. Nhân với cột hai: trừ hai mũ n cộng hai nhân ba mũ n. Ghép lại ta có A lũy thừa n, như trên màn hình." },
          { html: R`<div class="ans-line">$f^n(x,y)=\big((2^{n+1}-3^n)x+(3^n-2^n)y,\ (2^{n+1}-2\cdot3^n)x+(2\cdot3^n-2^n)y\big)$</div>`,
            say: "Bước bảy. Vì ma trận của f lũy thừa n trong cơ sở chính tắc là A lũy thừa n, ta có f lũy thừa n của x, y bằng A lũy thừa n nhân cột x, y. Tọa độ thứ nhất là hai mũ n cộng một trừ ba mũ n nhân x, cộng ba mũ n trừ hai mũ n nhân y. Tọa độ thứ hai là hai mũ n cộng một trừ hai nhân ba mũ n nhân x, cộng hai nhân ba mũ n trừ hai mũ n nhân y." },
          { html: R`<div class="callout">Thử $n=1$: $\begin{pmatrix}4-3&3-2\\4-6&6-2\end{pmatrix}=\begin{pmatrix}1&1\\-2&4\end{pmatrix}=A$ ✔.</div><div class="callout">Thử $n=2$: $\begin{pmatrix}8-9&9-4\\8-18&18-4\end{pmatrix}=\begin{pmatrix}-1&5\\-10&14\end{pmatrix}=A^2$ ✔.</div>`,
            say: "Bước tám, thử lại. Với n bằng một: bốn trừ ba bằng một, ba trừ hai bằng một, bốn trừ sáu bằng trừ hai, sáu trừ hai bằng bốn, ta được đúng ma trận A. Với n bằng hai: tám trừ chín bằng trừ một, chín trừ bốn bằng năm, tám trừ mười tám bằng trừ mười, mười tám trừ bốn bằng mười bốn. Đó chính là A bình phương. Công thức đúng." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — A^n = αA + βI (đa thức triệt tiêu)", title: "Không cần tìm P — kiến thức ngoài giáo trình (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 4</span>Tính $A^2-5A+6I$ bằng nhân ma trận. Nếu bằng $O$, thử suy ra $A^n$ dưới dạng $\alpha A+\beta I$.</div>`,
            say: "Cách bốn, nằm ngoài giáo trình nhưng rất nhanh. Em hãy dừng video và thử làm theo cách này trước. Tính A bình phương trừ năm A cộng sáu I bằng cách nhân ma trận. Nếu kết quả là ma trận không, hãy thử viết A lũy thừa n dưới dạng alpha A cộng beta I. Gợi ý: nghĩ đến phép chia đa thức có dư.", wait: 75 },
          { html: R`<div class="step"><b class="n">B1</b><span>$A^2=\begin{pmatrix}1&1\\-2&4\end{pmatrix}\begin{pmatrix}1&1\\-2&4\end{pmatrix}=\begin{pmatrix}1-2&1+4\\-2-8&-2+16\end{pmatrix}=\begin{pmatrix}-1&5\\-10&14\end{pmatrix}$.</span></div>`,
            say: "Bước một. Tính A bình phương bằng cách nhân từng dòng với từng cột. Phần tử đầu tiên: một nhân một cộng một nhân trừ hai bằng trừ một. Phần tử dòng một cột hai: một nhân một cộng một nhân bốn bằng năm. Dòng hai cột một: trừ hai nhân một cộng bốn nhân trừ hai bằng trừ mười. Dòng hai cột hai: trừ hai nhân một cộng bốn nhân bốn bằng mười bốn." },
          { html: R`<div class="step"><b class="n">B2</b><span>$5A=\begin{pmatrix}5&5\\-10&20\end{pmatrix}$, $6I=\begin{pmatrix}6&0\\0&6\end{pmatrix}$.</span></div>$$A^2-5A+6I=\begin{pmatrix}-1-5+6&5-5\\-10+10&14-20+6\end{pmatrix}=O$$`,
            say: "Bước hai. Năm A là năm, năm, trừ mười, hai mươi. Sáu I là sáu, không, không, sáu. Trừ từng phần tử rồi cộng: trừ một trừ năm cộng sáu bằng không, năm trừ năm bằng không, trừ mười cộng mười bằng không, mười bốn trừ hai mươi cộng sáu bằng không. Vậy A bình phương trừ năm A cộng sáu I bằng ma trận không, ta đã kiểm tra trực tiếp." },
          { html: R`<div class="callout">Hệ số $5=\operatorname{tr}A=1+4$ và $6=\det A=1\cdot4-1\cdot(-2)$. Đa thức $\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)$.</div>`,
            say: "Bước ba, nhận xét. Số năm chính là vết của A, một cộng bốn; số sáu chính là định thức của A, một nhân bốn trừ một nhân trừ hai bằng sáu. Đây là định lý Cayley–Hamilton cho ma trận hai nhân hai, nhưng ta đã kiểm trực tiếp ở trên. Đa thức lambda bình phương trừ năm lambda cộng sáu phân tích thành lambda trừ hai nhân lambda trừ ba, có hai nghiệm là hai và ba, trùng với hai phần tử chéo của D." },
          { html: R`<div class="step"><b class="n">B4</b><span>Chia đa thức: $\lambda^n=q(\lambda)(\lambda^2-5\lambda+6)+\alpha\lambda+\beta$ (dư bậc $\le1$).</span></div><div class="step"><b class="n">B5</b><span>Thế $\lambda=A$: $A^n=q(A)\cdot O+\alpha A+\beta I=\alpha A+\beta I$.</span></div>`,
            say: "Bước bốn. Chia đa thức lambda mũ n cho lambda bình phương trừ năm lambda cộng sáu. Thương là q của lambda, và số dư có bậc không quá một nên viết được dạng alpha lambda cộng beta. Bước năm. Thay lambda bằng ma trận A. Vì đa thức chia triệt tiêu tại A, số hạng thương nhân đa thức chia bằng ma trận không. Còn lại A lũy thừa n bằng alpha A cộng beta I." },
          { html: R`<div class="step"><b class="n">B6</b><span>Thế $\lambda=2$ và $\lambda=3$ (nghiệm của đa thức chia): $2^n=2\alpha+\beta$, $3^n=3\alpha+\beta$.</span></div>`,
            say: "Bước sáu. Tìm alpha và beta bằng cách thay hai nghiệm của đa thức chia vào đẳng thức chia. Thay lambda bằng hai: đa thức chia bằng không nên hai mũ n bằng hai alpha cộng beta. Thay lambda bằng ba: ba mũ n bằng ba alpha cộng beta. Đây là hệ hai phương trình hai ẩn alpha, beta." },
          { html: R`<div class="step"><b class="n">B7</b><span>Trừ vế: $\alpha=3^n-2^n$. Thế lại: $\beta=2^n-2\alpha=3\cdot2^n-2\cdot3^n$.</span></div><div class="ans-line">$A^n=(3^n-2^n)A+(3\cdot2^n-2\cdot3^n)I$</div>`,
            say: "Bước bảy. Trừ hai phương trình theo vế: alpha bằng ba mũ n trừ hai mũ n. Thay vào phương trình đầu: beta bằng hai mũ n trừ hai alpha, bằng hai mũ n trừ hai nhân ba mũ n cộng hai nhân hai mũ n, tức ba nhân hai mũ n trừ hai nhân ba mũ n. Vậy A lũy thừa n bằng ba mũ n trừ hai mũ n nhân A, cộng ba nhân hai mũ n trừ hai nhân ba mũ n nhân I." },
          { html: R`<div class="callout">Phần tử $(1,1)$: $\alpha\cdot1+\beta=3^n-2^n+3\cdot2^n-2\cdot3^n=2^{n+1}-3^n$ ✔ (khớp Cách 3).</div><div class="callout">Phần tử $(2,2)$: $4\alpha+\beta=2\cdot3^n-2^n$ ✔; $(1,2)=\alpha=3^n-2^n$ ✔.</div>`,
            say: "Bước tám, đối chiếu với Cách ba. Phần tử dòng một cột một bằng alpha cộng beta, tức ba mũ n trừ hai mũ n cộng ba nhân hai mũ n trừ hai nhân ba mũ n, bằng hai mũ n cộng một trừ ba mũ n, khớp. Phần tử dòng hai cột hai bằng bốn alpha cộng beta, bằng hai nhân ba mũ n trừ hai mũ n, khớp. Phần tử dòng một cột hai bằng alpha, khớp. Hai cách cho cùng một A lũy thừa n." },
          { html: R`<div class="callout">Thử $n=1$: $(3-2)A+(6-6)I=A$ ✔. Thử $n=2$: $(9-4)A+(12-18)I=5A-6I=A^2$ ✔.</div>`,
            say: "Bước chín, thử lại. Với n bằng một: ba trừ hai bằng một, sáu trừ sáu bằng không, nên ta được A. Với n bằng hai: chín trừ bốn bằng năm, mười hai trừ mười tám bằng trừ sáu, nên ta được năm A trừ sáu I, đúng bằng A bình phương theo Bước hai. Cách này không cần tìm P, P nghịch đảo và chỉ cần một phép nhân ma trận." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Trực tiếp $f(c_j)$</td><td>Ch. IV §2.2</td><td>≈ 1 phút</td><td>Ma trận mới (ý a)</td></tr><tr><td>2. $P^{-1}AP$</td><td>Ch. IV §2.3, Ch. V</td><td>≈ 3 phút</td><td>Đề bắt buộc dùng công thức</td></tr><tr><td>3. $PD^nP^{-1}$</td><td>Ch. IV §2.3</td><td>≈ 3 phút</td><td>Đã có $D$ và $P^{-1}$</td></tr><tr><td>4. $\alpha A+\beta I$</td><td>Ch. II; ngoài giáo trình</td><td>≈ 3 phút</td><td>Chỉ hỏi $A^n$, không có $P$</td></tr></table>`,
            say: "Bảng so sánh bốn cách. Cách một dùng mục hai chấm hai của chương bốn, mất khoảng một phút, nhanh nhất để tìm ma trận mới. Cách hai dùng công thức đổi cơ sở và nghịch đảo hai nhân hai, khoảng ba phút, dùng khi đề bắt buộc. Cách ba tính lũy thừa bằng P D mũ n P nghịch đảo, khoảng ba phút. Cách bốn dùng đa thức triệt tiêu, cũng khoảng ba phút, nhưng không cần tìm P, và là kiến thức ngoài giáo trình." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Ý a): <b>Cách 1</b> (1 phút), ghi thêm <b>Cách 2</b> vì đề yêu cầu “hai cách”. Ý b) $f^n$: <b>Cách 3</b> (đúng yêu cầu “suy ra”), thử bằng $n=1,2$.</div><div class="callout">Nếu đề chỉ hỏi $A^n$ mà <b>không</b> cho cơ sở ⇒ <b>Cách 4</b> nhanh hơn.</div>`,
            say: "Cho bài này. Với ý a, dùng Cách một làm cách chính, chỉ một phút, rồi ghi thêm Cách hai vì đề yêu cầu hai cách. Với ý b, dùng Cách ba vì đề dùng chữ suy ra, tức là phải dùng ma trận chéo vừa tìm; thử lại bằng n bằng một và hai. Còn nếu một đề khác chỉ hỏi A lũy thừa n mà không cho cơ sở, thì Cách bốn nhanh hơn vì không cần tìm P." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Đề cho sẵn cơ sở $\mathcal C$ ⇒ thử $f(c_j)$ trước (có bội của chính nó không?).<br>② Nghịch đảo $2\times2$ ⇒ phụ hợp.<br>③ $A$ cỡ $2\times2$ hỏi $A^n$ ⇒ kiểm $A^2-(\operatorname{tr}A)A+(\det A)I=O$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: đề cho sẵn cơ sở C thì thử tính f của từng vectơ cơ sở trước, xem có phải bội của chính nó không, nếu có thì ma trận là ma trận chéo. Hai: nghịch đảo hai nhân hai dùng công thức phụ hợp. Ba: ma trận hai nhân hai hỏi lũy thừa n thì kiểm A bình phương trừ vết nhân A cộng định thức nhân I có bằng không, rồi dùng cách chia đa thức." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Nhìn ngay hướng “đứng yên”</span>Tổng mỗi dòng của $A$ đều bằng $2$ (dòng 1: $1+1$; dòng 2: $-2+4$) ⇒ $A\binom11=2\binom11$: $c_1=(1,1)$ là hướng được nhân với $2$.</div>`,
            say: "Mẹo nhìn nhanh thứ nhất. Nếu tổng các phần tử trên mỗi dòng của A đều bằng một số, ở đây dòng một là một cộng một bằng hai, dòng hai là trừ hai cộng bốn bằng hai, thì A nhân cột toàn số một bằng số đó nhân cột toàn số một. Nghĩa là vectơ một, một chỉ bị nhân với hai khi qua f. Em nhận ra ngay c một là vectơ đặc biệt, và giá trị hai là phần tử chéo thứ nhất." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử bằng vết và định thức</span>$\operatorname{tr}A=1+4=5=2+3=\operatorname{tr}D$; $\det A=4+2=6=2\cdot3=\det D$. Hai ma trận biểu diễn cùng một $f$ luôn có cùng vết và cùng định thức.</div>`,
            say: "Mẹo thử lại thứ hai, mất mười giây. Hai ma trận biểu diễn cùng một ánh xạ trong hai cơ sở khác nhau luôn có cùng vết và cùng định thức. Ở đây vết của A bằng một cộng bốn bằng năm, vết của D bằng hai cộng ba bằng năm. Định thức của A bằng bốn cộng hai bằng sáu, định thức của D bằng hai nhân ba bằng sáu. Khớp, nên D vừa tìm rất đáng tin." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — ghi vectơ thay vì tọa độ</span>Cột 2 của $M_{\mathcal C}^{\mathcal C}$ là $(0,3)$ (tọa độ theo $\mathcal C$), <b>không phải</b> $f(c_2)=(3,6)$. Ma trận có cột $(3,6)$ là $AP=M_{\mathcal C}^{\mathcal B}(f)$.</div>`,
            say: "Bẫy thứ nhất, rất hay gặp. Ghi thẳng vectơ f của c hai bằng ba, sáu làm cột thứ hai của ma trận. Sai. Cột phải là tọa độ của ba, sáu theo cơ sở C, tức là không, ba. Nếu ghi ba, sáu thì ta được ma trận A P, ma trận đi từ cơ sở C sang cơ sở chính tắc, không phải ma trận của f trong cơ sở C. Hãy luôn tự hỏi cột này tính theo cơ sở nào." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — sai thứ tự</span>Đúng: $P^{-1}AP$. Sai: $PAP^{-1}$ (ra ma trận khác). $P$ có <b>cột</b> là các vectơ của $\mathcal C$.</div><div class="box warn"><span class="lbl">Bẫy 3 — lũy thừa từng phần tử của $A$</span>$A^n\neq\begin{pmatrix}1&1\\(-2)^n&4^n\end{pmatrix}$. Chỉ ma trận <b>chéo</b> mới lũy thừa từng phần tử.</div>`,
            say: "Hai bẫy nữa. Bẫy thứ hai: sai thứ tự nhân. Công thức đúng là P nghịch đảo nhân A nhân P, nếu đổi thành P A P nghịch đảo thì ra ma trận khác. Nhớ P có các cột là vectơ của cơ sở mới. Bẫy thứ ba: lũy thừa n từng phần tử của A. A không chéo nên A lũy thừa n không phải là ma trận các phần tử lũy thừa n. Chỉ ma trận chéo D mới được lũy thừa từng phần tử." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 4 — quên kiểm trực tiếp ở Cách 4</span>Cayley–Hamilton là <b>ngoài giáo trình</b>: trong bài thi, hãy ghi phép nhân $A^2$ và kiểm $A^2-5A+6I=O$ như ở Bước 2, đừng chỉ viết “theo định lý”.</div>`,
            say: "Bẫy thứ tư, riêng cho Cách bốn. Định lý Cayley–Hamilton nằm ngoài giáo trình, nên trong bài thi em nên ghi rõ phép nhân A bình phương và kiểm trực tiếp A bình phương trừ năm A cộng sáu I bằng ma trận không, như ở bước hai. Làm vậy lập luận hoàn toàn chặt chẽ, không phụ thuộc vào định lý ngoài chương trình, và giám khảo không trừ điểm." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ bài đổi cơ sở và f^n", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$M_{\mathcal C}^{\mathcal C}(f)=\begin{pmatrix}2&0\\0&3\end{pmatrix}$; $A^n=PD^nP^{-1}=(3^n-2^n)A+(3\cdot2^n-2\cdot3^n)I$.</div><div class="callout">$f^n(x,y)=\big((2^{n+1}-3^n)x+(3^n-2^n)y,\ (2^{n+1}-2\cdot3^n)x+(2\cdot3^n-2^n)y\big)$.</div>`,
            say: "Tóm tắt bài. Ma trận của f trong cơ sở C là ma trận chéo hai, ba, tìm được bằng hai cách: trực tiếp và bằng công thức P nghịch đảo A P. Từ đó A lũy thừa n bằng P D lũy thừa n P nghịch đảo, cũng bằng ba mũ n trừ hai mũ n nhân A cộng ba nhân hai mũ n trừ hai nhân ba mũ n nhân I. Công thức của f lũy thừa n của x, y như trên màn hình." },
          { html: R`<div class="callout">🎯 Đề thi: ý a) Cách 1 + một dòng Cách 2; ý b) Cách 3, thử $n=1,2$. Nhớ: cột = <b>tọa độ theo $\mathcal C$</b>, và thứ tự $P^{-1}AP$.</div>`,
            say: "Chiến lược thi: ở ý a, làm Cách một và ghi thêm một dòng Cách hai nếu đề yêu cầu. Ở ý b, dùng Cách ba rồi thử bằng n bằng một và n bằng hai. Nhớ hai điều: cột của ma trận mới là tọa độ theo cơ sở C, và công thức là P nghịch đảo A P theo đúng thứ tự. Hẹn gặp em ở video tiếp theo của Chương bốn." }
        ]}
      ]}
    ]
  };
})();
