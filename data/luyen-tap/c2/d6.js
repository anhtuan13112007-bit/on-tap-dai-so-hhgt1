/* Video giải bài — Chương 2, d6: Dạng 6 — ví dụ mẫu */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/d6"] = {
    id: "g-d6", title: "Dạng 6 — chuyển vị ma trận: dòng thành cột và quy tắc đảo thứ tự khi chuyển vị một tích", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Ví dụ mẫu của Dạng 6", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Dạng 6 — Chuyển vị</h3><div class="box q"><span class="lbl">Ví dụ mẫu</span>Kiểm tra $\,{}^t(AB)={}^tB\,{}^tA$ với $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $B=\begin{pmatrix}1&0\\3&1\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là video về dạng sáu của chương hai: phép chuyển vị ma trận. Ví dụ mẫu: kiểm tra rằng chuyển vị của tích A B bằng B chuyển vị nhân A chuyển vị, với A là ma trận một, hai, không, một, và B là ma trận một, không, ba, một. Video này dạy cả dạng bài, hai ma trận cụ thể chỉ để minh họa." },
          { html: R`<div class="chips"><span class="chip c1">2 ma trận cấp $2\times2$</span><span class="chip c2">Tính cả 2 vế</span><span class="chip c3">So sánh</span></div><div class="callout">Video trả lời 3 câu hỏi:<br>① Chuyển vị là gì, khi nào nhận ra dạng này?<br>② Có mấy cách, cách nào nhanh?<br>③ Bẫy <b>sai thứ tự</b> khi thi.</div>`,
            say: "Thầy gạch chân ba điều. Hai ma trận đều cấp hai nhân hai, số nhỏ. Đề yêu cầu tính cả hai vế của đẳng thức. Rồi so sánh xem có bằng nhau không. Video trả lời ba câu hỏi: chuyển vị là gì và khi nào nhận ra dạng này, có mấy cách và cách nào nhanh, và cái bẫy sai thứ tự mà rất nhiều bạn mắc khi thi. Bài chứng minh cùng dạng, bài x sáu, có video riêng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Dạng 6: nhìn đề đoán cách", scenes: [
        { title: "Dấu hiệu trong đề và hai cách", kind: "recall", steps: [
          { html: R`<table class="mini"><tr><td><b>Dấu hiệu trong đề</b></td><td><b>Việc làm</b></td></tr><tr><td>Tính $\,{}^tA$, $\,{}^t(A+B)$</td><td>Dòng thành cột</td></tr><tr><td>Đề cho số, <b>kiểm tra</b> đẳng thức</td><td>Tính hai vế</td></tr><tr><td>Đề <b>chứng minh</b>, $A,B$ tổng quát</td><td>Dùng tính chất / chỉ số</td></tr><tr><td>“Đối xứng”</td><td>Kiểm $\,{}^tM=M$</td></tr></table>`,
            say: "Bảng nhận diện. Đề bảo tính chuyển vị của một ma trận hay một tổng thì ta lật dòng thành cột. Đề cho ma trận số và bảo kiểm tra đẳng thức thì tính cả hai vế rồi so sánh. Đề bảo chứng minh với A, B tổng quát thì ta dùng tính chất của chuyển vị hoặc chứng minh bằng chỉ số. Đề nhắc đến ma trận đối xứng thì kiểm tra chuyển vị của nó có bằng chính nó không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: tính trực tiếp hai vế 🏆 — Ch. II §2.3, §2.5</span></div><div class="chips"><span class="chip c2">Cách 2: chứng minh tổng quát bằng chỉ số — Ch. II §2.5</span></div>`,
            say: "Dạng này, với ví dụ mẫu, có hai cách. Cách một: tính trực tiếp cả hai vế rồi so sánh, kiến thức chương hai mục hai chấm ba về nhân ma trận và mục hai chấm năm về chuyển vị. Cách hai: chứng minh tổng quát cho mọi A, B bằng cách xét phần tử dòng i cột j. Cách một cho đúng ví dụ này, cách hai chứng minh được cho mọi ma trận." },
          { html: R`<div class="box def"><span class="lbl">Các bước chung của dạng</span><div class="step"><b class="n">1</b><span>Dòng $i$ của $A$ ⇒ cột $i$ của $\,{}^tA$; cấp $m\times n\to n\times m$.</span></div><div class="step"><b class="n">2</b><span>Dùng tính chất mục 2.5; <b>đảo thứ tự</b> khi chuyển vị tích.</span></div><div class="step"><b class="n">3</b><span>Đối xứng: kiểm tra $\,{}^tM=M$.</span></div></div>`,
            say: "Ba bước chung của dạng này, em chép lại. Một: dòng i của A trở thành cột i của A chuyển vị, và cấp m nhân n trở thành n nhân m. Hai: dùng các tính chất ở mục hai chấm năm, nhớ đảo thứ tự khi chuyển vị một tích. Ba: ma trận đối xứng là ma trận bằng chuyển vị của chính nó, ta chỉ việc chuyển vị rồi so sánh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho hai cách", scenes: [
        { title: "Định nghĩa chuyển vị (Ch. II §2.5)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.5 — chuyển vị</span>$A=(a_{ij})$ cấp $m\times n$ ⇒ $\,{}^tA$ cấp $n\times m$, $(\,{}^tA)_{ij}=a_{ji}$.<br><b>Dòng $i$ của $A$ thành cột $i$ của $\,{}^tA$.</b></div>`,
            say: "Lý thuyết thứ nhất, chương hai mục hai chấm năm. Ma trận A cấp m nhân n có chuyển vị là A chuyển vị cấp n nhân m, với phần tử dòng i cột j của A chuyển vị bằng a j i, tức là đổi chỗ chỉ số dòng và cột. Nói bằng lời: dòng i của A trở thành cột i của A chuyển vị. Cấp m nhân n đổi thành n nhân m." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ</span>$A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$ (cấp $2\times3$)$$\,{}^tA=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$$(cấp $3\times2$): dòng 1 $(1,2,3)$ thành cột 1.</div>`,
            say: "Ví dụ. Ma trận một, hai, ba, bốn, năm, sáu cấp hai nhân ba. Dòng một là một, hai, ba, viết thành cột một: một, hai, ba xếp dọc. Dòng hai là bốn, năm, sáu, viết thành cột hai. Ta được ma trận ba dòng hai cột: một, bốn; hai, năm; ba, sáu. Em thấy cấp đã đổi từ hai nhân ba thành ba nhân hai." },
          { html: R`<div class="callout">Cách nhìn khác: chuyển vị = <b>lật qua đường chéo chính</b>. Các ô trên đường chéo $a_{11},a_{22},\dots$ <b>đứng yên</b>.</div><div class="callout">$\begin{pmatrix}1&2\\0&1\end{pmatrix}\to\begin{pmatrix}1&0\\2&1\end{pmatrix}$: ô $(1,2)=2$ và ô $(2,1)=0$ đổi chỗ.</div>`,
            say: "Cách nhìn thứ hai: chuyển vị là lật ma trận qua đường chéo chính. Các phần tử trên đường chéo đứng yên, các phần tử còn lại đổi chỗ đối xứng qua đường chéo. Ví dụ ma trận một, hai, không, một: ô dòng một cột hai là hai và ô dòng hai cột một là không đổi chỗ cho nhau, ta được ma trận một, không, hai, một." }
        ]},
        { title: "Tính chất của chuyển vị", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.5 — tính chất</span>(i) $\,{}^t({}^tA)=A$<br>(ii) $\,{}^t(A+B)={}^tA+{}^tB$, $\ \,{}^t(\alpha A)=\alpha\,{}^tA$<br>(iii) $\,{}^t(AB)={}^tB\,{}^tA$ (<b>đảo thứ tự</b>)<br>(iv) $\,{}^t(A^{-1})=({}^tA)^{-1}$</div>`,
            say: "Lý thuyết thứ hai, các tính chất của chuyển vị ở mục hai chấm năm. Một: chuyển vị hai lần thì về lại ma trận ban đầu. Hai: chuyển vị của tổng bằng tổng các chuyển vị, và số nhân ra ngoài được. Ba: chuyển vị của tích bằng tích các chuyển vị theo thứ tự ngược lại. Bốn: chuyển vị của ma trận nghịch đảo bằng nghịch đảo của ma trận chuyển vị. Tính chất ba là trọng tâm của video này." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ cho (ii)</span>$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}0&1\\5&2\end{pmatrix}$:$$\,{}^t(A+B)=\,{}^t\begin{pmatrix}1&3\\8&6\end{pmatrix}=\begin{pmatrix}1&8\\3&6\end{pmatrix}$$$$\,{}^tA+{}^tB=\begin{pmatrix}1&3\\2&4\end{pmatrix}+\begin{pmatrix}0&5\\1&2\end{pmatrix}$$cũng ra $\begin{pmatrix}1&8\\3&6\end{pmatrix}$ ✔.</div>`,
            say: "Ví dụ nhanh cho tính chất hai. Cho A là một, hai, ba, bốn và B là không, một, năm, hai. Tổng A cộng B là một, ba, tám, sáu. Chuyển vị của tổng là một, tám, ba, sáu. Mặt khác A chuyển vị là một, ba, hai, bốn và B chuyển vị là không, năm, một, hai. Cộng hai ma trận này cũng ra một, tám, ba, sáu. Hai bên bằng nhau." },
          { html: R`<div class="box thm"><span class="lbl">Vì sao phải đảo thứ tự? — xét cấp</span>$A$ cấp $m\times n$, $B$ cấp $n\times p$ ⇒ $AB$ cấp $m\times p$ ⇒ $\,{}^t(AB)$ cấp $p\times m$.<br>$\,{}^tB$ cấp $p\times n$, $\,{}^tA$ cấp $n\times m$ ⇒ $\,{}^tB\,{}^tA$ cấp $p\times m$ ✔.</div>`,
            say: "Vì sao phải đảo thứ tự? Xét cấp. A cấp m nhân n, B cấp n nhân p, thì A B cấp m nhân p, và chuyển vị của nó cấp p nhân m. Mặt khác B chuyển vị cấp p nhân n, A chuyển vị cấp n nhân m, nhân được với nhau và cho cấp p nhân m, đúng khớp. Còn A chuyển vị nhân B chuyển vị, cấp n nhân m nhân với p nhân n, chỉ nhân được khi m bằng p. Vậy đảo thứ tự là thứ tự duy nhất hợp lý về cấp." },
          { html: R`<div class="callout">Mẹo nhớ “cởi áo”: mặc áo sơ mi ($A$) rồi áo khoác ($B$) thì lúc cởi phải <b>cởi áo khoác trước</b>.<br>$(AB)^{-1}=B^{-1}A^{-1}$ và $\,{}^t(AB)={}^tB\,{}^tA$ đều đảo thứ tự.</div>`,
            say: "Mẹo nhớ rất dễ: cởi áo. Em mặc áo sơ mi trước, rồi mặc áo khoác ngoài. Lúc cởi phải cởi áo khoác trước, rồi mới đến áo sơ mi. Quy tắc nghịch đảo của tích B nghịch đảo nhân A nghịch đảo, và quy tắc chuyển vị của tích B chuyển vị nhân A chuyển vị, đều đảo thứ tự giống như cởi áo." }
        ]},
        { title: "Nhắc nhân ma trận (Ch. II §2.3)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — nhân ma trận</span>$(AB)_{ik}=\displaystyle\sum_{j}a_{ij}b_{jk}$: <b>dòng $i$ của $A$ × cột $k$ của $B$</b>, cộng các tích.</div><div class="callout">Ví dụ: $(1,2)\cdot\binom01=1\cdot0+2\cdot1=2$.</div>`,
            say: "Lý thuyết thứ ba, chương hai mục hai chấm ba, nhắc lại nhân ma trận, vì cả hai cách đều cần. Phần tử dòng i cột k của tích A B bằng dòng i của A nhân với cột k của B, tức là nhân từng cặp rồi cộng lại. Ví dụ dòng một, hai nhân cột không, một: một nhân không cộng hai nhân một, bằng hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Tính trực tiếp hai vế (≈ 3 phút)", title: "Tính hai vế của đẳng thức rồi so sánh", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Tính $AB$ rồi $\,{}^t(AB)$; tính $\,{}^tA$, $\,{}^tB$ rồi $\,{}^tB\,{}^tA$; so sánh hai kết quả.</div>`,
            say: "Cách một, tính trực tiếp hai vế. Em hãy dừng video và thử làm theo cách này trước. Tính tích A B rồi chuyển vị. Sau đó tính A chuyển vị, B chuyển vị, rồi nhân B chuyển vị với A chuyển vị. Cuối cùng so sánh hai kết quả. Làm xong em bấm tiếp để đối chiếu với thầy.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$AB$, dòng 1 của $A$ × các cột của $B$</span></div>$$(AB)_{11}=1\cdot1+2\cdot3=7$$$$(AB)_{12}=1\cdot0+2\cdot1=2$$`,
            say: "Bước một, tính tích A B, dòng thứ nhất. Dòng một của A là một, hai. Cột một của B là một, ba: một nhân một cộng hai nhân ba, bằng một cộng sáu, bằng bảy. Cột hai của B là không, một: một nhân không cộng hai nhân một, bằng không cộng hai, bằng hai. Dòng một của A B là bảy, hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$AB$, dòng 2 của $A$ × các cột của $B$</span></div>$$(AB)_{21}=0\cdot1+1\cdot3=3$$$$(AB)_{22}=0\cdot0+1\cdot1=1$$$$AB=\begin{pmatrix}7&2\\3&1\end{pmatrix}$$`,
            say: "Bước hai, dòng thứ hai. Dòng hai của A là không, một. Với cột một của B là một, ba: không nhân một cộng một nhân ba, bằng ba. Với cột hai của B là không, một: không nhân không cộng một nhân một, bằng một. Vậy tích A B bằng ma trận bảy, hai, ba, một." },
          { html: R`<div class="step"><b class="n">3</b><span>Chuyển vị: dòng thành cột</span></div>$$\,{}^t(AB)=\begin{pmatrix}7&3\\2&1\end{pmatrix}$$<div class="callout">Dòng 1 $(7,2)$ ⇒ cột 1; dòng 2 $(3,1)$ ⇒ cột 2.</div>`,
            say: "Bước ba, chuyển vị của A B. Dòng một là bảy, hai, viết thành cột một. Dòng hai là ba, một, viết thành cột hai. Ta được ma trận bảy, ba, hai, một. Đây là vế trái của đẳng thức cần kiểm tra. Bây giờ ta tính vế phải." },
          { html: R`<div class="step"><b class="n">4</b><span>Chuyển vị từng ma trận</span></div>$$\,{}^tA=\begin{pmatrix}1&0\\2&1\end{pmatrix}$$$$\,{}^tB=\begin{pmatrix}1&3\\0&1\end{pmatrix}$$`,
            say: "Bước bốn, chuyển vị từng ma trận. A là một, hai, không, một, dòng một là một, hai thành cột một, dòng hai là không, một thành cột hai. A chuyển vị là một, không, hai, một. B là một, không, ba, một, nên B chuyển vị là một, ba, không, một. Em thấy hai ô ngoài đường chéo đổi chỗ." },
          { html: R`<div class="step"><b class="n">5</b><span>$\,{}^tB\,{}^tA$, dòng 1</span></div>$$\begin{pmatrix}1&3\\0&1\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}:\ \ 1\cdot1+3\cdot2=7,\ \ 1\cdot0+3\cdot1=3$$`,
            say: "Bước năm, nhân B chuyển vị với A chuyển vị, nhớ đúng thứ tự: B chuyển vị đứng trước. Dòng một của B chuyển vị là một, ba. Nhân cột một của A chuyển vị, tức một, hai: một nhân một cộng ba nhân hai, bằng bảy. Nhân cột hai, tức không, một: một nhân không cộng ba nhân một, bằng ba. Dòng một của tích là bảy, ba." },
          { html: R`<div class="step"><b class="n">6</b><span>$\,{}^tB\,{}^tA$, dòng 2</span></div>$$0\cdot1+1\cdot2=2$$$$0\cdot0+1\cdot1=1$$$$\,{}^tB\,{}^tA=\begin{pmatrix}7&3\\2&1\end{pmatrix}$$`,
            say: "Bước sáu, dòng hai. Dòng hai của B chuyển vị là không, một. Nhân cột một, một, hai: không nhân một cộng một nhân hai, bằng hai. Nhân cột hai, không, một: không nhân không cộng một nhân một, bằng một. Vậy B chuyển vị nhân A chuyển vị bằng ma trận bảy, ba, hai, một." },
          { html: R`<div class="step"><b class="n">7</b><span>So sánh</span></div>$$\,{}^t(AB)=\begin{pmatrix}7&3\\2&1\end{pmatrix}=\,{}^tB\,{}^tA\ \checkmark$$<div class="box sum"><span class="lbl">Kết luận</span>Đẳng thức đúng với $A,B$ đã cho.</div>`,
            say: "Bước bảy, so sánh. Chuyển vị của A B là bảy, ba, hai, một, và B chuyển vị nhân A chuyển vị cũng là bảy, ba, hai, một. Hai ma trận bằng nhau ở cả bốn vị trí. Vậy đẳng thức được kiểm tra đúng. Cả bài mất khoảng ba phút, chủ yếu là các phép nhân dòng với cột." },
          { html: R`<div class="box warn"><span class="lbl">Phản ví dụ — sai thứ tự</span>$$\,{}^tA\,{}^tB=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}1&3\\0&1\end{pmatrix}$$$$=\begin{pmatrix}1&3\\2&7\end{pmatrix}\neq\begin{pmatrix}7&3\\2&1\end{pmatrix}$$</div>`,
            say: "Để thấy rõ vì sao thứ tự quan trọng, thử nhân sai thứ tự: A chuyển vị nhân B chuyển vị. Dòng một: một nhân một cộng không nhân không, bằng một; một nhân ba cộng không nhân một, bằng ba. Dòng hai: hai nhân một cộng một nhân không, bằng hai; hai nhân ba cộng một nhân một, bằng bảy. Ta được một, ba, hai, bảy, khác hẳn bảy, ba, hai, một." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chứng minh bằng chỉ số (≈ 3 phút)", title: "Phần tử dòng i cột j của hai vế bằng nhau, với mọi A, B", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Viết phần tử $(i,j)$ của $\,{}^t(AB)$ qua $a,b$; viết phần tử $(i,j)$ của $\,{}^tB\,{}^tA$ qua $a,b$; so sánh.</div>`,
            say: "Cách hai, chứng minh bằng chỉ số. Em hãy dừng video và thử làm theo cách này. Viết phần tử dòng i cột j của chuyển vị của A B qua các phần tử a và b. Viết phần tử dòng i cột j của B chuyển vị nhân A chuyển vị cũng qua a và b. Rồi so sánh hai biểu thức. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Định nghĩa chuyển vị</span></div>$$\big(\,{}^t(AB)\big)_{ij}=(AB)_{ji}$$<div class="callout">Phần tử $(i,j)$ của ma trận chuyển vị = phần tử $(j,i)$ của ma trận gốc.</div>`,
            say: "Bước một. Theo định nghĩa chuyển vị, phần tử dòng i cột j của chuyển vị của A B bằng phần tử dòng j cột i của A B, tức là đổi chỗ chỉ số. Đây là phép biến đổi duy nhất dùng định nghĩa chuyển vị, rất ngắn." },
          { html: R`<div class="step"><b class="n">2</b><span>Định nghĩa nhân ma trận (mục 2.3)</span></div>$$(AB)_{ji}=\sum_{k}a_{jk}\,b_{ki}$$<div class="callout">Dòng $j$ của $A$ × cột $i$ của $B$.</div>`,
            say: "Bước hai. Theo định nghĩa nhân ma trận, phần tử dòng j cột i của A B bằng tổng theo k của a j k nhân b k i, tức là lấy dòng j của A nhân với cột i của B. Vậy phần tử dòng i cột j của chuyển vị của A B bằng tổng theo k của a j k nhân b k i." },
          { html: R`<div class="step"><b class="n">3</b><span>Vế phải: $\,{}^tB\,{}^tA$</span></div>$$\big(\,{}^tB\,{}^tA\big)_{ij}=\sum_{k}(\,{}^tB)_{ik}(\,{}^tA)_{kj}$$$$=\sum_{k}b_{ki}\,a_{jk}$$<div class="callout">Vì $(\,{}^tB)_{ik}=b_{ki}$ và $(\,{}^tA)_{kj}=a_{jk}$.</div>`,
            say: "Bước ba, tính phần tử dòng i cột j của B chuyển vị nhân A chuyển vị, theo định nghĩa nhân ma trận. Đó là tổng theo k của phần tử dòng i cột k của B chuyển vị nhân phần tử dòng k cột j của A chuyển vị. Theo định nghĩa chuyển vị, phần tử đầu bằng b k i, phần tử sau bằng a j k. Vậy ta được tổng theo k của b k i nhân a j k." },
          { html: R`<div class="step"><b class="n">4</b><span>So sánh</span></div>$$\sum_k a_{jk}b_{ki}=\sum_k b_{ki}a_{jk}$$<div class="callout">Hai tổng giống nhau vì nhân hai số giao hoán: $a_{jk}b_{ki}=b_{ki}a_{jk}$.</div>`,
            say: "Bước bốn, so sánh. Hai tổng có cùng các số hạng, chỉ khác thứ tự hai thừa số trong mỗi số hạng, a j k nhân b k i so với b k i nhân a j k. Nhân hai số thực giao hoán nên hai tổng bằng nhau. Chú ý: ta chỉ giao hoán các số, chứ không giao hoán các ma trận." },
          { html: R`<div class="step"><b class="n">5</b><span>Kết luận</span></div>Hai ma trận $\,{}^t(AB)$ và $\,{}^tB\,{}^tA$ có <b>cùng cấp</b> $p\times m$ và <b>mọi phần tử bằng nhau</b> ⇒ bằng nhau (mục 1.1).$$\,{}^t(AB)={}^tB\,{}^tA\quad\forall A,B$$`,
            say: "Bước năm, kết luận. Hai ma trận có cùng cấp p nhân m, như ta đã xét ở phần lý thuyết, và mọi phần tử ở cùng vị trí bằng nhau. Theo định nghĩa hai ma trận bằng nhau ở mục một chấm một, chuyển vị của A B bằng B chuyển vị nhân A chuyển vị, đúng cho mọi A, B nhân được với nhau, không riêng ví dụ của chúng ta." },
          { html: R`<div class="step"><b class="n">6</b><span>Soi vào ví dụ: vị trí $(1,2)$</span></div>$$\big(\,{}^t(AB)\big)_{12}=(AB)_{21}=a_{21}b_{11}+a_{22}b_{21}$$$$=0\cdot1+1\cdot3=3$$`,
            say: "Bước sáu, soi công thức vào ví dụ để thấy nó khớp. Lấy vị trí dòng một cột hai. Phần tử này của chuyển vị của A B bằng phần tử dòng hai cột một của A B, bằng a hai một nhân b một một cộng a hai hai nhân b hai một, tức không nhân một cộng một nhân ba, bằng ba. Đúng bằng ô dòng một cột hai của ma trận bảy, ba, hai, một ở Cách một." },
          { html: R`<div class="box thm"><span class="lbl">Hệ quả</span>$\,{}^t(ABC)={}^t((AB)C)={}^tC\,{}^t(AB)={}^tC\,{}^tB\,{}^tA$.<br>Tương tự cho tích nhiều ma trận: <b>đảo toàn bộ thứ tự</b>.</div>`,
            say: "Hệ quả của kết quả vừa chứng minh. Chuyển vị của tích ba ma trận A B C: coi A B là một khối, chuyển vị bằng C chuyển vị nhân chuyển vị của A B, rồi áp dụng lại thành C chuyển vị, B chuyển vị, A chuyển vị. Cứ thế với tích nhiều ma trận hơn: đảo toàn bộ thứ tự." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1. Tính trực tiếp</td><td>Ch. II §2.3, §2.5</td><td>≈ 3 phút</td><td>Đề cho số</td></tr><tr><td>2. Chỉ số</td><td>Ch. II §2.5</td><td>≈ 3 phút</td><td>Đề “chứng minh”</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, tính trực tiếp, kiến thức mục hai chấm ba và hai chấm năm, khoảng ba phút, dùng khi đề cho ma trận số cụ thể. Cách hai, chứng minh bằng chỉ số, kiến thức mục hai chấm năm, khoảng ba phút, dùng khi đề yêu cầu chứng minh cho ma trận tổng quát." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho ví dụ này</span>Đề cho <b>số cụ thể</b> ⇒ <b>Cách 1</b>. Đề “chứng minh” với $A,B$ bất kỳ ⇒ Cách 2, hoặc dùng thẳng tính chất (mục 2.5) khi đề cho phép.</div>`,
            say: "Cách nhanh nhất cho ví dụ này là Cách một, vì đề cho số cụ thể và chỉ yêu cầu kiểm tra. Nhưng nếu đề viết chứng minh với A, B bất kỳ thì Cách một không đủ, vì tính trên hai ma trận số không chứng minh được mệnh đề tổng quát. Khi đó em dùng Cách hai, hoặc nếu đề cho phép dùng tính chất ở mục hai chấm năm thì viện dẫn thẳng." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Chuyển vị một tích ⇒ <b>đảo thứ tự</b> (cởi áo).<br>② Chuyển vị tổng, số nhân ⇒ không đảo.<br>③ Kiểm <b>cấp</b> trước: đảo mới nhân được.<br>④ Đối xứng ⇔ $\,{}^tM=M$.</div>`,
            say: "Quy tắc chung cho dạng này. Một: chuyển vị một tích thì đảo thứ tự, như cởi áo. Hai: chuyển vị một tổng hoặc một số nhân ma trận thì không đảo gì cả. Ba: kiểm tra cấp trước, nếu hai ma trận sau khi đảo không nhân được thì em đã sai. Bốn: ma trận đối xứng là ma trận có chuyển vị bằng chính nó." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo tính nhanh</span>Dòng $i$ của $AB$ viết thành cột $i$ của $\,{}^t(AB)$ — <b>không phải tính lại tích</b>. Ở trên: dòng 1 $(7,2)$ ⇒ cột 1 của $\begin{pmatrix}7&3\\2&1\end{pmatrix}$.</div>`,
            say: "Mẹo tính nhanh. Khi đã có tích A B thì chuyển vị của nó chỉ là viết dòng thành cột, không cần nhân lại. Ví dụ dòng một của A B là bảy, hai, viết dọc thành cột một của chuyển vị, đúng là bảy rồi hai ở cột một của ma trận bảy, ba, hai, một. Làm thế em tiết kiệm được cả một phép nhân ma trận." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm tra 10 giây</span>Ô đường chéo của $\,{}^t(AB)$ và của $AB$ <b>trùng nhau</b> ($7$ và $1$). Nếu đường chéo khác nhau là em đã tính sai.</div>`,
            say: "Mẹo kiểm tra mười giây. Chuyển vị không làm đổi đường chéo chính, nên chuyển vị của A B và A B phải có cùng đường chéo, ở đây là bảy và một. Nếu em tính ra hai đường chéo khác nhau thì chắc chắn có lỗi ở đâu đó. Thêm một kiểm tra nữa: tổng các phần tử trên đường chéo của hai ma trận luôn bằng nhau." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy kinh điển</span>Viết $\,{}^t(AB)={}^tA\,{}^tB$ ⇒ ra $\begin{pmatrix}1&3\\2&7\end{pmatrix}\neq\begin{pmatrix}7&3\\2&1\end{pmatrix}$: <b>sai thứ tự là sai đáp số</b>.</div><div class="callout">Khi $A,B$ khác cấp, $\,{}^tA\,{}^tB$ thậm chí <b>không nhân được</b>.</div>`,
            say: "Bẫy kinh điển. Viết chuyển vị của A B bằng A chuyển vị nhân B chuyển vị. Với ví dụ của ta, kết quả là một, ba, hai, bảy, khác bảy, ba, hai, một. Sai thứ tự là sai đáp số. Nặng hơn, khi A và B khác cấp thì A chuyển vị nhân B chuyển vị có thể không nhân được. Mỗi lần em viết tích có chuyển vị, hãy dừng một giây hỏi: đã đảo thứ tự chưa." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy khác</span>① Chuyển vị tổng mà đảo thứ tự (không cần).<br>② Chuyển vị xong quên đổi cấp ($m\times n\to n\times m$).<br>③ Lật nhầm: viết dòng thành dòng, hoặc đảo cả đường chéo.</div><div class="callout">Mở rộng: $\,{}^t(ABC)={}^tC\,{}^tB\,{}^tA$; $\ \,{}^t(A^{-1})=({}^tA)^{-1}$.</div>`,
            say: "Các bẫy khác. Một: chuyển vị tổng mà lại đảo thứ tự, không cần vì cộng giao hoán. Hai: chuyển vị xong quên rằng cấp đã đổi từ m nhân n sang n nhân m. Ba: lật nhầm, như viết dòng thành dòng, hoặc đổi chỗ cả phần tử đường chéo. Phần mở rộng em nên nhớ: chuyển vị tích ba ma trận đảo hết, và chuyển vị của nghịch đảo bằng nghịch đảo của chuyển vị." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 6", scenes: [
        { title: "Tóm tắt dạng bài", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Đề cho</b></td><td><b>Dùng</b></td></tr><tr><td>$\,{}^tA$</td><td>Dòng thành cột</td></tr><tr><td>$\,{}^t(A+B)$, $\,{}^t(\alpha A)$</td><td>Không đảo</td></tr><tr><td>$\,{}^t(AB)$</td><td>$\,{}^tB\,{}^tA$ — đảo</td></tr><tr><td>Đối xứng</td><td>$\,{}^tM=M$</td></tr></table><div class="callout">Ví dụ mẫu: cả hai vế đều bằng $\begin{pmatrix}7&3\\2&1\end{pmatrix}$.</div>`,
            say: "Tóm tắt dạng sáu. Chuyển vị một ma trận: dòng thành cột. Chuyển vị tổng hoặc số nhân ma trận: không đảo. Chuyển vị một tích: đảo thứ tự, B chuyển vị nhân A chuyển vị. Đề nói đối xứng: kiểm tra chuyển vị của nó bằng chính nó. Với ví dụ mẫu, cả hai vế của đẳng thức đều bằng ma trận bảy, ba, hai, một." },
          { html: R`<div class="callout">🎯 Đề thi: có chuyển vị của tích thì <b>đảo thứ tự ngay</b>; số cụ thể ⇒ tính, <b>tổng quát ⇒ chứng minh</b>. Muốn xem bài chứng minh cùng dạng ⇒ video “Bài x6”.</div>`,
            say: "Chiến lược thi cho dạng này. Thấy chuyển vị của một tích thì đảo thứ tự ngay. Đề cho số cụ thể thì tính trực tiếp, đề tổng quát thì phải chứng minh. Cuối cùng kiểm tra đường chéo chính của hai vế. Em muốn xem bài chứng minh có ma trận đối xứng cùng dạng này thì xem video của bài x sáu. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
