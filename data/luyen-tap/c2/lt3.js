/* Video giải bài — Chương 2, lt3: Bài tập trong lý thuyết (trang 34) — tìm P, Q cho PAQ = (I_2 0; 0 0) theo Định lý 2.10 */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/lt3"] = {
    id: "g-lt3", title: "Bài tập lý thuyết tr. 34 — Tìm P, Q đưa ma trận về dạng chuẩn theo Định lý 2.10 và viết thuật toán", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập trong lý thuyết (trang 34)</h3><div class="box q"><span class="lbl">Đề bài</span>Thực hiện cụ thể hướng dẫn của Định lý 2.10 tìm $P,Q$ cho $A=\begin{pmatrix}1&0&2&2\\1&-1&3&-2\\2&-1&5&0\end{pmatrix}$ (ví dụ phần trên), tức $PAQ=\begin{pmatrix}I_2&0\\0&0\end{pmatrix}$. Từ đó viết thuật toán cho định lý.</div>`,
            say: "Chào em. Đây là bài tập trong phần lý thuyết, trang ba mươi bốn. Đề cho đúng ma trận A của ví dụ tính hạng ở phần trên, ba dòng bốn cột. Yêu cầu: làm theo hướng dẫn của Định lý hai chấm mười để tìm hai ma trận P và Q sao cho P nhân A nhân Q bằng ma trận khối, gồm I hai ở góc trên trái và các khối không. Sau đó viết thành thuật toán. Thầy sẽ giải thật chậm." },
          { html: R`<div class="chips"><span class="chip c1">① Tìm $P$ ($3\times3$)</span><span class="chip c2">② Tìm $Q$ ($4\times4$)</span><span class="chip c3">③ Viết thuật toán</span></div><div class="callout">Ma trận $A$ có hạng 2 (video Dạng 8) ⇒ khối đơn vị là $I_2$.</div>`,
            say: "Thầy gạch chân ba yêu cầu. Một: tìm P, cỡ ba nhân ba vì A có ba dòng. Hai: tìm Q, cỡ bốn nhân bốn vì A có bốn cột. Ba: viết thuật toán tổng quát. Còn nhớ ở video dạng tám, ma trận này có hạng bằng hai, nên khối đơn vị trong đáp số là I hai. Em nên xem video dạng tám trước nếu chưa quen việc khử Gauss ma trận này." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 8: tìm dạng chuẩn PAQ", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 8 — tìm dạng chuẩn</span>Đề bảo tìm $P,Q$ khả nghịch với $PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$: đây là phần “dạng chuẩn” của <b>Dạng 8</b> (Định lý 2.10).</div>`,
            say: "Nhận diện. Bài này thuộc dạng tám, phần tìm dạng chuẩn P A Q. Dấu hiệu là đề nói thẳng: tìm P, Q sao cho P A Q bằng ma trận khối I r và các khối không. Khác với bài chỉ tính hạng, ở đây em phải ghi lại từng phép biến đổi, vì hai ma trận P và Q chính là tích của các ma trận sơ cấp tương ứng với những phép biến đổi đó." },
          { html: R`<div class="step"><b class="n">1</b><span>Biến đổi <b>dòng</b> đưa $A$ về bậc thang; ghi lại các phép ⇒ $P$.</span></div><div class="step"><b class="n">2</b><span>Biến đổi <b>cột</b> khử nốt các phần tử ngoài trụ; ghi lại ⇒ $Q$.</span></div><div class="step"><b class="n">3</b><span>Kiểm $PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$.</span></div>`,
            say: "Ba bước chung. Bước một: biến đổi dòng để đưa A về dạng bậc thang, ghi lại mọi phép, từ đó ra P. Bước hai: biến đổi cột để khử nốt các số còn lại ngoài các trụ, ghi lại mọi phép, từ đó ra Q. Bước ba: nhân lại hoặc kiểm tra để chắc rằng P A Q đúng bằng dạng chuẩn." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: dòng trên $(A\mid I_3)$, cột ghi lên $I_4$ — Ch. II §2.7, Định lý 2.10</span><span class="chip c2">Cách 2: cột cuối của $Q$ là cơ sở của $\operatorname{Ker}A$ — Ch. III–IV</span></div>`,
            say: "Bài này giải được bằng hai cách. Cách một đúng như hướng dẫn của Định lý hai chấm mười: biến đổi dòng trên ma trận A ghép với I ba, biến đổi cột ghi lên I bốn. Cách hai dùng kiến thức chương ba và chương bốn: hai cột cuối của Q lấy là một cơ sở của hạt nhân của A. Đề yêu cầu theo hướng dẫn của định lý nên cách một là cách chính, cách hai để kiểm." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho hai cách", scenes: [
        { title: "Định lý 2.10 và ma trận sơ cấp (Ch. II §2.7, §2.10)", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.10 — dạng chuẩn</span>$\operatorname{rank}A=r$ ⇔ có $P\in Gl(m)$, $Q\in Gl(n)$ sao cho $$PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}.$$ $P$ = tích các ma trận sơ cấp của phép biến đổi dòng, $Q$ = tích các ma trận sơ cấp của phép biến đổi cột.</div>`,
            say: "Lý thuyết thứ nhất, Định lý hai chấm mười. Hạng của A bằng r khi và chỉ khi tồn tại P khả nghịch cấp m và Q khả nghịch cấp n sao cho P A Q bằng ma trận khối I r và các khối không. Phần hướng dẫn: P là tích các ma trận sơ cấp của phép biến đổi dòng, Q là tích các ma trận sơ cấp của phép biến đổi cột. Cỡ của P là số dòng, cỡ của Q là số cột." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.7 — dòng trái, cột phải</span>Biến đổi <b>dòng</b> $d$: $d(A)=d(I)\,A=EA$ (nhân <b>trái</b>). Biến đổi <b>cột</b> $c$: $c(A)=A\,c(I)=AF$ (nhân <b>phải</b>).</div>`,
            say: "Lý thuyết thứ hai, mục hai chấm bảy, mà em đã gặp ở dạng bảy: làm một phép biến đổi dòng lên A chính là nhân trái A với ma trận sơ cấp E bằng d của I. Làm một phép biến đổi cột lên A chính là nhân phải A với ma trận sơ cấp F bằng c của I. Nhớ câu: dòng thì trái, cột thì phải." },
          { html: R`<div class="box def"><span class="lbl">Ghép các phép</span>Dòng: $E_k\cdots E_2E_1A=PA$, nên $P=E_k\cdots E_1$.<br>Cột: $(PA)F_1F_2\cdots F_l=PAQ$, nên $Q=F_1F_2\cdots F_l$.</div>`,
            say: "Ghép nhiều phép. Làm liên tiếp k phép biến đổi dòng, ma trận thu được là E k đến E hai, E một, nhân A, ta gọi tích E k đến E một là P. Làm tiếp l phép biến đổi cột, mỗi lần nhân phải thêm một ma trận F, ta được P A nhân F một, F hai, đến F l. Tích F một đến F l gọi là Q. Phép nào làm sau thì đứng về phía ngoài: bên trái với dòng, bên phải với cột." },
          { html: R`<div class="box warn"><span class="lbl">Mẹo ghi P và Q tự động</span>Làm phép biến đổi dòng lên $(A\mid I_m)$ ⇒ cuối cùng $(PA\mid P)$.<br>Làm phép biến đổi cột lên $\begin{pmatrix}PA\\I_n\end{pmatrix}$ ⇒ cuối cùng $\begin{pmatrix}PAQ\\Q\end{pmatrix}$.</div>`,
            say: "Mẹo quan trọng nhất của bài này. Vì làm phép dòng lên ma trận đơn vị cho ma trận sơ cấp, nên nếu ta ghép A với I ba rồi biến đổi dòng, thì khi xong, nửa trái là P A còn nửa phải đúng là P, không cần nhân các ma trận sơ cấp. Với cột thì xếp chồng: P A ở trên, I bốn ở dưới, làm phép cột cho cả hai phần, khi xong phần trên là P A Q còn phần dưới đúng là Q." }
        ]},
        { title: "Cho cách 2: hạt nhân của A (Ch. III–IV, Ch. II §3)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Hạt nhân và định lý số chiều</span>$\operatorname{Ker}A=\{x:\ Ax=0\}$; $\ \dim\operatorname{Ker}A=n-\operatorname{rank}A$ ($n$ = số cột).</div><div class="callout">Đề này: $\dim\operatorname{Ker}A=4-2=2$.</div>`,
            say: "Lý thuyết cho cách hai. Hạt nhân của A là tập các cột x thỏa A x bằng không, tức là nghiệm của hệ thuần nhất. Định lý số chiều ở chương bốn nói: số chiều của hạt nhân bằng số cột trừ hạng. Với bài này, bốn trừ hai bằng hai, nên hạt nhân có hai vectơ cơ sở, và đó cũng là số cột không trong dạng chuẩn." },
          { html: R`<div class="box thm"><span class="lbl">Cột $j$ của $AQ$</span>Cột $j$ của $AQ$ $=A\cdot$ (cột $j$ của $Q$). Cột $j$ của $Q$ thuộc $\operatorname{Ker}A$ ⇒ cột $j$ của $AQ$ bằng $0$.</div>`,
            say: "Ý chính của cách hai: cột thứ j của tích A Q bằng A nhân cột thứ j của Q. Vậy nếu ta đặt vào hai cột cuối của Q hai nghiệm của hệ A x bằng không, thì hai cột cuối của A Q sẽ bằng không. Hai cột đầu của Q cứ lấy là e một và e hai, để Q vẫn khả nghịch. Sau đó P chỉ cần biến hai cột đầu của A Q thành e một và e hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Dòng trên (A | I₃), cột ghi lên I₄", title: "Đúng hướng dẫn của Định lý 2.10 (≈ 9 phút)", scenes: [
        { title: "Giai đoạn 1: biến đổi dòng, tìm P", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $(A\mid I_3)$ rồi biến đổi <b>dòng</b> để nửa trái thành bậc thang. Ghi lại từng phép. Nửa phải cuối cùng chính là $P$.</div>`,
            say: "Cách một, giai đoạn một. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận A ghép với I ba, rồi biến đổi dòng để nửa trái thành bậc thang, có hai dòng khác không. Ghi lại từng phép biến đổi, và cuối cùng đọc P ở nửa phải. Làm xong hãy bấm tiếp.", wait: 150 },
          { html: R`<div class="two"><div>$$A=\begin{pmatrix}1&0&2&2\\1&-1&3&-2\\2&-1&5&0\end{pmatrix}$$</div><div>$$I_3=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$$</div></div><div class="callout">Ghép $(A\mid I_3)$: mỗi phép biến đổi dòng làm <b>đồng thời</b> trên cả hai nửa.</div>`,
            say: "Bước một: viết ma trận A ghép với I ba. Ma trận có bảy cột, quá rộng để viết trên một dòng, nên thầy tách hai nửa: nửa trái là A, nửa phải là I ba. Từ giờ mỗi phép biến đổi dòng thầy làm đồng thời trên cả hai nửa, và chỉ viết ra dòng nào thay đổi." },
          { html: R`<div class="step"><b class="n">1</b><span>$D_2-D_1$ (khử $a_{21}$): làm trên cả hai nửa.</span></div>$$(1,-1,3,-2)-(1,0,2,2)=(0,-1,1,-4)$$$$(0,1,0)-(1,0,0)=(-1,1,0)$$`,
            say: "Bước hai: phép đê hai trừ đê một. Nửa trái: một trừ một bằng không, trừ một trừ không bằng trừ một, ba trừ hai bằng một, trừ hai trừ hai bằng trừ bốn, ra không, trừ một, một, trừ bốn. Nửa phải: không trừ một bằng trừ một, một trừ không bằng một, không trừ không bằng không, ra trừ một, một, không. Dòng hai mới là không, trừ một, một, trừ bốn, ghép với trừ một, một, không." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3-2D_1$ (khử $a_{31}$):</span></div>$$(2,-1,5,0)-2(1,0,2,2)=(0,-1,1,-4)$$$$(0,0,1)-2(1,0,0)=(-2,0,1)$$`,
            say: "Bước ba: phép đê ba trừ hai lần đê một. Nửa trái: hai trừ hai bằng không, trừ một trừ không bằng trừ một, năm trừ bốn bằng một, không trừ bốn bằng trừ bốn, ra không, trừ một, một, trừ bốn. Nửa phải: không trừ hai bằng trừ hai, không trừ không bằng không, một trừ không bằng một, ra trừ hai, không, một. Dòng ba mới là không, trừ một, một, trừ bốn, ghép với trừ hai, không, một." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3-D_2$ (hai dòng dưới bằng nhau ở nửa trái):</span></div>$$(0,-1,1,-4)-(0,-1,1,-4)=(0,0,0,0)$$$$(-2,0,1)-(-1,1,0)=(-1,-1,1)$$`,
            say: "Bước bốn: phép đê ba trừ đê hai. Nửa trái, hai dòng bằng nhau nên hiệu bằng không bốn lần. Nửa phải: trừ hai trừ trừ một bằng trừ hai cộng một, bằng trừ một. Không trừ một bằng trừ một. Một trừ không bằng một. Ra trừ một, trừ một, một. Dòng ba bây giờ là dòng toàn không ở nửa trái, ghép với trừ một, trừ một, một. Nửa phải này cho biết: trừ dòng một, trừ dòng hai, cộng dòng ba của A ra dòng không." },
          { html: R`<div class="step"><b class="n">4</b><span>$-D_2$ (đưa trụ về 1):</span></div>$$-(0,-1,1,-4)=(0,1,-1,4)$$$$-(-1,1,0)=(1,-1,0)$$`,
            say: "Bước năm: nhân dòng hai với trừ một để trụ thứ hai thành một, cho dạng đẹp. Nửa trái: trừ của không, trừ một, một, trừ bốn, được không, một, trừ một, bốn. Nửa phải: trừ của trừ một, một, không, được một, trừ một, không. Chú ý trụ thứ hai có số không ở phía trên nên không cần khử ngược lên dòng một." },
          { html: R`<div class="two"><div>$$PA=\begin{pmatrix}1&0&2&2\\0&1&-1&4\\0&0&0&0\end{pmatrix}$$</div><div>$$P=\begin{pmatrix}1&0&0\\1&-1&0\\-1&-1&1\end{pmatrix}$$</div></div>`,
            say: "Kết quả giai đoạn một. Nửa trái là P A, bậc thang rút gọn có hai trụ ở cột một và cột hai, một dòng không. Nửa phải là ma trận P: dòng một là một, không, không; dòng hai là một, trừ một, không; dòng ba là trừ một, trừ một, một. Bốn phép biến đổi dòng: đê hai trừ đê một, đê ba trừ hai đê một, đê ba trừ đê hai, và trừ đê hai." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại $P$ (20 giây)</span>Dòng 2 của $P$: $D_1-D_2=(1-1,\,0+1,\,2-3,\,2+2)=(0,1,-1,4)$ ✔.<br>Dòng 3 của $P$: $-D_1-D_2+D_3=(0,0,0,0)$ ✔.</div>`,
            say: "Thử lại P trong hai mươi giây. Dòng hai của P là một, trừ một, không, nghĩa là lấy dòng một của A trừ dòng hai của A: một trừ một bằng không, không cộng một bằng một, hai trừ ba bằng trừ một, hai cộng hai bằng bốn, ra đúng dòng hai của P A. Dòng ba của P là trừ một, trừ một, một: trừ dòng một trừ dòng hai cộng dòng ba cho dòng không, đúng." }
        ]},
        { title: "Giai đoạn 2: biến đổi cột, tìm Q", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng cột trụ 1, 2 để khử các số $2,2$ (dòng 1) và $-1,4$ (dòng 2) ở cột 3, 4 của $PA$. Ghi các phép lên $I_4$ để được $Q$.</div>`,
            say: "Giai đoạn hai. Em hãy dừng video và thử làm theo cách này trước. Dùng các biến đổi cột với cột một và cột hai làm trụ, khử các số hai, hai ở dòng một, và trừ một, bốn ở dòng hai, nằm ở cột ba và cột bốn của P A. Ghi các phép cột lên I bốn để được Q.", wait: 120 },
          { html: R`$$\begin{pmatrix}PA\\I_4\end{pmatrix}=\left(\begin{array}{cccc}1&0&2&2\\0&1&-1&4\\0&0&0&0\\\hline1&0&0&0\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{array}\right)$$<div class="callout">Phép <b>cột</b> làm đồng thời cho phần trên ($PA$) và phần dưới ($I_4$).</div>`,
            say: "Bước một: xếp chồng ma trận P A ở trên, ba dòng, và ma trận đơn vị I bốn ở dưới, bốn dòng. Bây giờ có bảy dòng nhưng chỉ bốn cột, vừa màn hình. Mỗi phép biến đổi cột làm cho cả cột đó ở phần trên lẫn phần dưới. Khi xong, phần trên là P A Q còn phần dưới là Q." },
          { html: R`<div class="step"><b class="n">1</b><span>$C_3-2C_1$ (khử số 2 ở dòng 1, cột 3):</span></div>$$\text{phần }PA:\ (2,-1,0)-2(1,0,0)=(0,-1,0)$$$$\text{phần }I_4:\ (0,0,1,0)-2(1,0,0,0)=(-2,0,1,0)$$`,
            say: "Bước hai: phép xê ba trừ hai lần xê một. Cột là các vectơ, ta viết ngang cho gọn. Cột ba của P A là hai, trừ một, không; trừ hai lần cột một, một, không, không, được không, trừ một, không. Cột ba của I bốn là không, không, một, không; trừ hai lần cột một của I bốn, một, không, không, không, được trừ hai, không, một, không." },
          { html: R`<div class="step"><b class="n">2</b><span>$C_4-2C_1$ (khử số 2 ở dòng 1, cột 4):</span></div>$$\text{phần }PA:\ (2,4,0)-2(1,0,0)=(0,4,0)$$$$\text{phần }I_4:\ (0,0,0,1)-2(1,0,0,0)=(-2,0,0,1)$$`,
            say: "Bước ba: phép xê bốn trừ hai lần xê một. Cột bốn của P A là hai, bốn, không; trừ hai lần cột một là hai, không, không; được không, bốn, không. Cột bốn của I bốn là không, không, không, một; trừ hai, không, không, không; được trừ hai, không, không, một. Dòng một của P A bây giờ là một, không, không, không." },
          { html: R`<div class="step"><b class="n">3</b><span>$C_3+C_2$ (khử số $-1$ ở dòng 2, cột 3):</span></div>$$\text{phần }PA:\ (0,-1,0)+(0,1,0)=(0,0,0)$$$$\text{phần }I_4:\ (-2,0,1,0)+(0,1,0,0)=(-2,1,1,0)$$`,
            say: "Bước bốn: phép xê ba cộng xê hai. Cột ba của P A hiện là không, trừ một, không; cộng cột hai là không, một, không; được không, không, không, cột ba toàn không. Cột ba của I bốn hiện là trừ hai, không, một, không; cộng cột hai của I bốn là không, một, không, không; được trừ hai, một, một, không. Đây sẽ là cột ba của Q." },
          { html: R`<div class="step"><b class="n">4</b><span>$C_4-4C_2$ (khử số 4 ở dòng 2, cột 4):</span></div>$$\text{phần }PA:\ (0,4,0)-4(0,1,0)=(0,0,0)$$$$\text{phần }I_4:\ (-2,0,0,1)-4(0,1,0,0)=(-2,-4,0,1)$$`,
            say: "Bước năm: phép xê bốn trừ bốn lần xê hai. Cột bốn của P A hiện là không, bốn, không; trừ bốn lần cột hai, không, bốn, không; được toàn không. Cột bốn của I bốn hiện là trừ hai, không, không, một; trừ bốn lần cột hai của I bốn là không, bốn, không, không; được trừ hai, trừ bốn, không, một. Đây là cột bốn của Q." },
          { html: R`$$PAQ=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&0\end{pmatrix}$$$$Q=\begin{pmatrix}1&0&-2&-2\\0&1&1&-4\\0&0&1&0\\0&0&0&1\end{pmatrix}$$`,
            say: "Kết quả giai đoạn hai. Phần trên là P A Q, đúng bằng ma trận khối: hai cột đầu là e một và e hai, hai cột sau toàn không, dòng ba toàn không, tức là I hai và các khối không. Phần dưới là Q: dòng một là một, không, trừ hai, trừ hai; dòng hai là không, một, một, trừ bốn; dòng ba là không, không, một, không; dòng bốn là không, không, không, một." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao $Q$ khả nghịch?</span>$Q$ là tích các ma trận sơ cấp (mỗi phép cột ứng với một ma trận sơ cấp, §2.7) nên khả nghịch. Cũng thấy ngay: $Q$ là tam giác trên với đường chéo $1,1,1,1$ ⇒ $\det Q=1$.</div>`,
            say: "Hỏi: tại sao đề cho phép ta nói Q khả nghịch, như định lý yêu cầu? Vì Q là tích các ma trận sơ cấp, mỗi phép cột ứng với một ma trận sơ cấp, và ma trận sơ cấp khả nghịch. Ta cũng nhìn thấy trực tiếp: Q là ma trận tam giác trên với bốn số một trên đường chéo nên định thức bằng một, khác không. Tương tự P là tích các ma trận sơ cấp nên khả nghịch." },
          { html: R`<div class="box ex"><span class="lbl">Kiểm $(PA)\,Q$ (30 giây)</span>Dòng 1 của $PA$ $(1,0,2,2)$ nhân các cột của $Q$: $1,\ 0,\ -2+2=0,\ -2+2=0$. Dòng 2 $(0,1,-1,4)$: $0,\ 1,\ 1-1=0,\ -4+4=0$ ✔.</div>`,
            say: "Kiểm tra lại tích P A nhân Q trong ba mươi giây. Dòng một của P A là một, không, hai, hai. Nhân với cột một của Q được một. Cột hai được không. Cột ba, trừ hai, một, một, không: trừ hai cộng không cộng hai cộng không, bằng không. Cột bốn, trừ hai, trừ bốn, không, một: trừ hai cộng hai bằng không. Dòng hai cho không, một, không, không, đúng với dạng chuẩn." }
        ]},
        { title: "Viết thuật toán cho Định lý 2.10", kind: "recap", steps: [
          { html: R`<div class="box thm"><span class="lbl">Thuật toán (1)</span>Gauss–Jordan trên $(A\mid I_m)\longrightarrow(R\mid P)$, với $R=PA$ là bậc thang rút gọn có $r$ trụ bằng 1.</div>`,
            say: "Bây giờ viết thuật toán, theo đúng những gì ta vừa làm. Bước một: thực hiện thuật toán Gauss Jordan trên ma trận A ghép I m, được R ghép P, trong đó R bằng P A là ma trận bậc thang rút gọn, có r trụ bằng một. Ở bài này R bằng P A với hai trụ, và r bằng hai, cũng là hạng của A." },
          { html: R`<div class="box thm"><span class="lbl">Thuật toán (2), (3)</span>(2) Đổi cột để $r$ cột trụ về vị trí $1,\dots,r$.<br>(3) Mỗi cột không trụ $j$: $C_j-\sum_i r_{ij}C_i$ (bội các cột trụ). Ghi các phép cột lên $I_n$ được $Q$.</div><div class="callout">Kết quả: $PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$, $r=\operatorname{rank}A$.</div>`,
            say: "Bước hai: nếu các cột trụ chưa đứng ở vị trí một đến r thì đổi chỗ cột để đưa chúng lên đầu. Ở bài này các trụ đã ở cột một và hai nên không cần đổi. Bước ba: với mỗi cột không trụ j, trừ đi các bội của các cột trụ, mỗi bội là phần tử r i j của R, để khử cột đó thành toàn không. Ghi các phép cột lên I n để được Q. Khi đó P A Q bằng ma trận khối I r, với r là hạng của A." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Cột cuối của Q là cơ sở của Ker A", title: "Dùng hạt nhân, để kiểm Q (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Giải hệ $Ax=0$ để tìm hai nghiệm độc lập. Đặt chúng làm cột 3, 4 của $Q$; hai cột đầu của $Q$ là $e_1,e_2$.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Giải hệ thuần nhất A x bằng không để tìm hai nghiệm độc lập, rồi đặt chúng làm hai cột cuối của Q, còn hai cột đầu của Q là e một và e hai.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$Ax=0\Leftrightarrow PAx=0$ ($P$ khả nghịch), dùng $PA$ đã có:</span></div>$$\begin{cases}x_1+2x_3+2x_4=0\\x_2-x_3+4x_4=0\end{cases}$$`,
            say: "Bước một: giải hệ A x bằng không. Vì P khả nghịch nên hệ A x bằng không tương đương với P A x bằng không. Ta đã có P A bậc thang ở cách một, nên khỏi khử lại. Hệ gồm hai phương trình: x một cộng hai x ba cộng hai x bốn bằng không, và x hai trừ x ba cộng bốn x bốn bằng không. Phương trình thứ ba toàn không nên bỏ." },
          { html: R`<div class="step"><b class="n">2</b><span>Trụ ở cột 1, 2 ⇒ biến tự do $x_3=s$, $x_4=t$:</span></div>$$x_1=-2s-2t,\qquad x_2=s-4t$$`,
            say: "Bước hai: cột trụ là cột một và cột hai nên x ba và x bốn là biến tự do, đặt x ba bằng s, x bốn bằng t. Từ phương trình thứ nhất, x một bằng trừ hai s trừ hai t. Từ phương trình thứ hai, x hai bằng x ba trừ bốn x bốn, tức là s trừ bốn t. Hai tham số, đúng bằng số chiều của hạt nhân là hai." },
          { html: R`<div class="step"><b class="n">3</b><span>Cho $(s,t)=(1,0)$ và $(0,1)$:</span></div>$$k_1={}^t(-2,1,1,0),\qquad k_2={}^t(-2,-4,0,1)$$`,
            say: "Bước ba: chọn hai nghiệm độc lập bằng cách cho s bằng một, t bằng không, rồi s bằng không, t bằng một. Với s bằng một, t bằng không: x một bằng trừ hai, x hai bằng một, x ba bằng một, x bốn bằng không. Với s bằng không, t bằng một: x một bằng trừ hai, x hai bằng trừ bốn, x ba bằng không, x bốn bằng một. Hai nghiệm này độc lập vì hai cột cuối chứa ma trận đơn vị." },
          { html: R`<div class="step"><b class="n">4</b><span>Lập $Q=(e_1\ \ e_2\ \ k_1\ \ k_2)$:</span></div>$$Q=\begin{pmatrix}1&0&-2&-2\\0&1&1&-4\\0&0&1&0\\0&0&0&1\end{pmatrix}$$<div class="callout">Trùng đúng $Q$ của cách 1.</div>`,
            say: "Bước bốn: xếp Q gồm bốn cột: e một, e hai, k một, k hai. Đó chính xác là ma trận Q của cách một, vì ta chọn nghiệm theo cách tự nhiên nhất. Em cũng thấy Q tam giác trên với đường chéo toàn một, nên khả nghịch." },
          { html: R`<div class="step"><b class="n">5</b><span>Kiểm $Ak_1=0$:</span></div>$$\begin{aligned}\text{dòng 1}:&\ -2+0+2+0=0\\\text{dòng 2}:&\ -2-1+3+0=0\\\text{dòng 3}:&\ -4-1+5+0=0\end{aligned}$$`,
            say: "Bước năm: kiểm tra A nhân k một bằng không. Dòng một của A là một, không, hai, hai, nhân với trừ hai, một, một, không, bằng trừ hai cộng không cộng hai cộng không, bằng không. Dòng hai: trừ hai trừ một cộng ba, bằng không. Dòng ba: trừ bốn trừ một cộng năm, bằng không. Vậy A k một bằng không." },
          { html: R`<div class="step"><b class="n">6</b><span>Kiểm $Ak_2=0$:</span></div>$$\begin{aligned}\text{dòng 1}:&\ -2+0+0+2=0\\\text{dòng 2}:&\ -2+4+0-2=0\\\text{dòng 3}:&\ -4+4+0+0=0\end{aligned}$$`,
            say: "Bước sáu: kiểm tra A nhân k hai bằng không. Dòng một: trừ hai cộng không cộng không cộng hai, bằng không. Dòng hai: trừ hai cộng bốn cộng không trừ hai, bằng không. Dòng ba: trừ bốn cộng bốn, bằng không. Vậy hai cột cuối của A Q đều bằng không, chỉ còn hai cột đầu của A Q là cột một và cột hai của A." },
          { html: R`<div class="step"><b class="n">7</b><span>$AQ=(a_1\ \ a_2\ \ 0\ \ 0)$, và $P$ (từ cách 1) biến $a_1,a_2$ thành $e_1,e_2$:</span></div>$$PAQ=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&0\end{pmatrix}$$`,
            say: "Bước bảy: A Q có hai cột cuối bằng không, hai cột đầu là cột một và cột hai của A. P lấy từ phép biến đổi dòng của cách một vẫn biến hai cột đó thành e một và e hai, vì cột một và cột hai của P A là e một và e hai. Vậy P A Q bằng ma trận khối I hai. Cách hai xong, trùng với cách một, và ta dùng nó để kiểm Q." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh hai cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1. Dòng trên $(A\mid I_3)$, cột lên $I_4$</td><td>Ch. II §2.7, 2.10</td><td>≈ 9 phút</td><td><b>Đề bảo theo Định lý 2.10</b></td></tr><tr><td>2. Cột cuối $Q$ = cơ sở $\operatorname{Ker}A$</td><td>Ch. III–IV</td><td>≈ 5 phút</td><td>kiểm $Q$; $P$ vẫn lấy từ cách 1</td></tr></table>`,
            say: "Chọn cách nào? Đề yêu cầu thực hiện đúng hướng dẫn của Định lý hai chấm mười, nên cách một là cách chính, mất khoảng chín phút khi tính tay. Cách hai ngắn hơn ở phần tìm Q, nhưng vẫn cần P từ cách một, nên nó không thể thay hoàn toàn cách một. Em dùng cách hai để kiểm Q trong nửa phút: nhân A với hai cột cuối của Q phải ra không." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Quy tắc chung khi thi</span>Gặp “tìm $P,Q$” ⇒ <b>cách 1</b>: dòng trên $(A\mid I_m)$, cột lên $I_n$, ghi từng phép. Xong thì <b>kiểm</b>: $A\cdot$(cột cuối của $Q$) $=0$ và dòng 3 của $P$ triệt tiêu $A$. Đáp án <b>không duy nhất</b>.</div>`,
            say: "Quy tắc chung khi thi. Gặp đề tìm P và Q, em làm cách một: biến đổi dòng trên A ghép I m, biến đổi cột ghi lên I n, và ghi rõ từng phép biến đổi để giám khảo theo dõi. Làm xong thì kiểm tra ngay hai thứ: A nhân hai cột cuối của Q phải bằng không, và dòng cuối của P nhân A phải bằng không. Chú ý P và Q không duy nhất, nên đáp án của em có thể khác đáp án mẫu mà vẫn đúng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại 10 giây, lỗi hay gặp", scenes: [
        { title: "Mẹo và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo ghi P, Q không cần nhân ma trận</span><div class="step"><b class="n">1</b><span>Dòng: làm trên $(A\mid I_m)$ ⇒ nửa phải tự thành $P$.</span></div><div class="step"><b class="n">2</b><span>Cột: làm trên $\begin{pmatrix}PA\\I_n\end{pmatrix}$ ⇒ phần dưới tự thành $Q$.</span></div><div class="step"><b class="n">3</b><span>Ghi phép theo <b>đúng thứ tự</b> làm.</span></div></div>`,
            say: "Mẹo đầu tiên: đừng bao giờ nhân các ma trận sơ cấp bằng tay. Làm phép dòng trên A ghép I m, nửa phải tự thành P. Làm phép cột trên P A xếp chồng I n, phần dưới tự thành Q. Và nhất định ghi phép biến đổi theo đúng thứ tự thực hiện, vì đổi thứ tự có thể cho ra ma trận khác." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>(1) $AQ$ có hai cột cuối bằng $0$.<br>(2) $\det Q=1$, $P$ khả nghịch.<br>(3) Số dòng khác 0 của $PA$ $=2=\operatorname{rank}A$ — khớp video Dạng 8.</div>`,
            say: "Cách thử lại. Một: hai cột cuối của A nhân Q phải bằng không, kiểm bằng cách nhân A với hai cột cuối của Q, như ở cách hai. Hai: Q có định thức bằng một, P khả nghịch, vì chúng là tích các ma trận sơ cấp. Ba: số dòng khác không của P A bằng hai, đúng bằng hạng đã tính ở video dạng tám. Ba kiểm tra này mất khoảng nửa phút." },
          { html: R`<div class="box warn"><span class="lbl">Lỗi hay gặp</span><div class="step"><b class="n">1</b><span>Nhầm cỡ: $P$ là $3\times3$ (số dòng), $Q$ là $4\times4$ (số cột).</span></div><div class="step"><b class="n">2</b><span>Làm phép <b>cột</b> trên $(A\mid I_3)$ hoặc phép <b>dòng</b> trên $I_4$.</span></div><div class="step"><b class="n">3</b><span>Quên đổi cột đưa trụ lên đầu khi trụ không ở cột $1,\dots,r$.</span></div></div>`,
            say: "Ba lỗi hay gặp. Một: nhầm cỡ, P có cỡ theo số dòng của A, ở đây ba nhân ba, còn Q có cỡ theo số cột, ở đây bốn nhân bốn. Hai: làm phép cột lên nửa ghép với I ba, hoặc làm phép dòng lên I bốn, là sai, vì dòng chỉ ghi vào P, cột chỉ ghi vào Q. Ba: quên đổi cột khi các cột trụ không nằm ở vị trí đầu. Ở bài này trụ nằm ở cột một và hai nên may mắn khỏi đổi." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ cả dạng", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$P=\begin{pmatrix}1&0&0\\1&-1&0\\-1&-1&1\end{pmatrix}$</div><div class="box sum">$Q=\begin{pmatrix}1&0&-2&-2\\0&1&1&-4\\0&0&1&0\\0&0&0&1\end{pmatrix}$, $\ PAQ=\begin{pmatrix}I_2&0\\0&0\end{pmatrix}$.</div>`,
            say: "Tổng kết. Đáp số của bài: P là ma trận ba nhân ba với dòng một là một, không, không; dòng hai là một, trừ một, không; dòng ba là trừ một, trừ một, một. Q là ma trận bốn nhân bốn với bốn dòng như trên màn hình. Khi đó P A Q bằng ma trận khối I hai, các khối không. Nhớ đáp án này không duy nhất." },
          { html: R`<div class="box sum"><span class="lbl">Ghi nhớ cả dạng tìm dạng chuẩn</span><div class="step"><b class="n">1</b><span>Dòng trên $(A\mid I_m)\to(PA\mid P)$; cột trên $\binom{PA}{I_n}\to\binom{PAQ}{Q}$.</span></div><div class="step"><b class="n">2</b><span>Dòng $\to$ nhân trái $P$, cột $\to$ nhân phải $Q$.</span></div><div class="step"><b class="n">3</b><span>Kiểm: $A\cdot$ (cột cuối $Q$) $=0$; $r=\operatorname{rank}A$.</span></div></div>`,
            say: "Ba ý cần nhớ của cả dạng. Một: biến đổi dòng làm trên A ghép I m cho ra P, biến đổi cột làm trên P A xếp chồng I n cho ra Q. Hai: dòng thì ghi vào nhân trái, cột thì ghi vào nhân phải. Ba: kiểm tra bằng cách nhân A với các cột cuối của Q, phải bằng không, và số trụ chính là hạng. Với ma trận có tham số hoặc cỡ lớn hơn, em xem tiếp video dạng chín và bài hai mươi hai." }
        ]}
      ]}
    ]
  };
})();
