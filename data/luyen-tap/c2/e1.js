/* Video giải bài — Chương 2, e1: Bài 1 — Giáo trình (12 phép tính với ma trận) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e1"] = {
    id: "g-e1", title: "Bài 1 — mười hai phép tính với ma trận: ghi cấp trước, phát hiện tích không xác định", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 1 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài (phần cho)</span>$A=\begin{pmatrix}2&3\\1&4\end{pmatrix}$, $B=\begin{pmatrix}1&2\\1&4\end{pmatrix}$, $u=\begin{pmatrix}1\\3\end{pmatrix}$, $v=\begin{pmatrix}2&4\end{pmatrix}$.<br>$C=\begin{pmatrix}2&1\\4&0\\8&-1\\3&2\end{pmatrix}$, $D=\begin{pmatrix}2&1&3&6\\2&0&0&4\\1&-1&1&-1\\1&5&1&2\end{pmatrix}$.</div>`,
            say: "Chào em. Đây là video của bài một, chương hai. Đề cho sáu ma trận. A là hai nhân hai: dòng một hai, ba; dòng hai một, bốn. B là hai nhân hai: một, hai; một, bốn. u là cột một, ba. v là dòng hai, bốn. C có bốn dòng hai cột: hai, một; bốn, không; tám, trừ một; ba, hai. D có bốn dòng bốn cột. Em chép lại các ma trận này ra giấy nhé." },
          { html: R`<div class="box q"><span class="lbl">Đề bài (yêu cầu)</span>Tính $2A-3B$, $AB$, $CD$, $DC$, $uv$, $vu$, $Bu$, $CB$, $(AB)u$, $A(Bu)$, $\,{}^t(A+B)$, $\,{}^tCD$.</div><div class="callout">Có <b>12 phép tính</b>. Trong đó có một phép <b>không xác định</b> — em đoán xem là phép nào?</div>`,
            say: "Yêu cầu: tính mười hai phép. Hai A trừ ba B; A B; C D; D C; u v; v u; B u; C B; A B nhân u; A nhân, B u; chuyển vị của A cộng B; và chuyển vị C nhân D. Thầy gạch chân điều đặc biệt: trong mười hai phép này có một phép không xác định, đề cố ý cài vào để thử em có kiểm tra cấp hay không. Em thử đoán xem là phép nào, rồi ta kiểm tra bằng cách ghi cấp." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 1, Dạng 2 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">$2A-3B$ ⇒ Dạng 1: cộng, nhân số</span><span class="chip c2">$AB$, $CD$, $DC$, $uv$… ⇒ Dạng 2: nhân</span><span class="chip c3">$\,{}^t(A+B)$, $\,{}^tCD$ ⇒ chuyển vị (§2.5)</span></div>`,
            say: "Nhận diện. Phép hai A trừ ba B thuộc dạng một: cộng ma trận và nhân một số. Các phép A B, C D, D C, u v, v u, B u, C B thuộc dạng hai: nhân ma trận. Hai phép có chữ t phía trước là chuyển vị, mục hai chấm năm. Hai phép còn lại, A B nhân u và A nhân B u, là chỗ ta dùng tính chất kết hợp. Bài này là bài tổng hợp toàn bộ các phép toán của chương hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ghi cấp trước, rồi dòng × cột — §2.1–2.3, §2.5</span><span class="chip c2">Cách 2: theo cột / theo dòng — tr. 32</span><span class="chip c3">Cách 3: dùng tính chất — §2.3, §2.5</span></div>`,
            say: "Bài này có ba cách. Cách một: ghi cấp trước từng phép, rồi tính từng phần tử bằng dòng nhân cột. Cách hai: nhìn tích theo cột hoặc theo dòng, rất có lợi cho các ma trận lớn như D C và chuyển vị C nhân D. Cách ba: dùng tính chất, như A B nhân u bằng A nhân B u, để tính ít hơn. Ta giải trọn mười hai phép bằng cách một, rồi làm lại các phép lớn bằng cách hai và cách ba." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Cộng, nhân số, nhân ma trận, chuyển vị", scenes: [
        { title: "Bốn công cụ của chương hai", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.1, §2.2</span>Cộng: $A+B=(a_{ij}+b_{ij})$ — chỉ khi <b>cùng cấp</b>.<br>Nhân số: $\alpha A=(\alpha a_{ij})$ — nhân vào <b>mọi</b> phần tử.</div>`,
            say: "Nhắc lại lý thuyết. Mục hai chấm một: cộng hai ma trận cùng cấp thì cộng từng phần tử cùng vị trí. Mục hai chấm hai: nhân một số với ma trận thì nhân số đó vào mọi phần tử. Em nhớ lỗi hay gặp là nhân số vào một vài phần tử mà quên các phần tử còn lại. Hai A trừ ba B nghĩa là nhân hai vào cả bốn phần tử của A, nhân ba vào cả bốn phần tử của B." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — Nhân ma trận</span>$c_{ik}=\sum_{j}a_{ij}b_{jk}$ — dòng $i$ của $A$ × cột $k$ của $B$.$$(m\times n)(n'\times p):\ n=n'\ \Rightarrow\ m\times p$$</div>`,
            say: "Mục hai chấm ba, nhân ma trận. Phần tử dòng i cột k của tích bằng dòng i của ma trận trái nhân vô hướng với cột k của ma trận phải. Điều kiện: số cột của ma trận trái bằng số dòng của ma trận phải. Nếu không bằng nhau thì tích không xác định, và khi đó đáp án đúng là viết, không xác định. Ghi cấp trước mỗi phép nhân là thói quen sống còn của bài này." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.5 — Chuyển vị</span>$\,{}^tA$: dòng của $A$ thành cột; $A$ cấp $m\times n$ ⇒ $\,{}^tA$ cấp $n\times m$.<br>$\,{}^t(A+B)={}^tA+{}^tB$.</div>`,
            say: "Mục hai chấm năm, chuyển vị. Chuyển vị của A là ma trận mà dòng của A trở thành cột. Nếu A cấp m nhân n thì chuyển vị của A cấp n nhân m. Tính chất: chuyển vị của tổng bằng tổng các chuyển vị. Chú ý chuyển vị C nhân D nghĩa là lấy chuyển vị của C trước, rồi mới nhân với D; đó không phải chuyển vị của cả tích C D, và tích C D ở đây còn không xác định." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 (i) — tính kết hợp</span>$(AB)u=A(Bu)$.<br><span class="lbl">Nhận xét tr. 32</span>Dòng $i$ của $AB$ = (dòng $i$ của $A$)$B$; cột $k$ của $AB$ = $A$(cột $k$ của $B$).</div>`,
            say: "Hai công cụ cho cách hai và cách ba. Một: tính kết hợp, mục hai chấm ba, ý i: A B nhân u bằng A nhân, B u. Hai: nhận xét ở trang ba mươi hai, dòng i của tích bằng dòng i của ma trận trái nhân cả ma trận phải, cột k của tích bằng ma trận trái nhân cột k của ma trận phải. Bây giờ ta bắt đầu cách một, với việc đầu tiên là ghi cấp của cả mười hai phép." }
        ]}
      ]},

      /* ================= CÁCH 1 — BẢNG CẤP ================= */
      { sec: "Cách 1 — Bảng cấp của 12 phép", title: "Ghi cấp trước, phát hiện phép không xác định", scenes: [
        { title: "Lập bảng cấp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Ghi cấp của $A,B,u,v,C,D$. Với từng phép trong 12 phép, viết $(m\times n)(n'\times p)$ và kiểm tra $n=n'$.</div>`,
            say: "Cách một, bước một: bảng cấp. Em hãy dừng video và thử làm theo cách này trước. Ghi cấp của sáu ma trận trước. Sau đó với mỗi phép trong mười hai phép, viết cấp của hai thừa số theo dạng m nhân n, nhân n phẩy nhân p, rồi kiểm tra hai số ở giữa có bằng nhau không. Em làm xong thì bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<table class="mini"><tr><td><b>Phép</b></td><td><b>Cấp hai thừa số</b></td><td><b>Kết quả</b></td></tr><tr><td>$2A-3B$</td><td>$2\times2$, $2\times2$</td><td>$2\times2$</td></tr><tr><td>$AB$</td><td>$(2\times2)(2\times2)$</td><td>$2\times2$</td></tr><tr><td>$CD$</td><td>$(4\times2)(4\times4)$</td><td><b class="bad">$2\neq4$: không xác định</b></td></tr><tr><td>$DC$</td><td>$(4\times4)(4\times2)$</td><td>$4\times2$</td></tr><tr><td>$uv$</td><td>$(2\times1)(1\times2)$</td><td>$2\times2$</td></tr><tr><td>$vu$</td><td>$(1\times2)(2\times1)$</td><td>$1\times1$</td></tr></table>`,
            say: "Sáu phép đầu. Hai A trừ ba B: hai ma trận cùng cấp hai nhân hai, được hai nhân hai. A B: hai nhân hai nhân hai nhân hai, được hai nhân hai. C D: bốn nhân hai nhân bốn nhân bốn, hai số ở giữa là hai và bốn, khác nhau, nên C D không xác định. D C: bốn nhân bốn nhân bốn nhân hai, được bốn nhân hai. u v: hai nhân một nhân một nhân hai, được hai nhân hai. v u: một nhân hai nhân hai nhân một, được một nhân một." },
          { html: R`<table class="mini"><tr><td><b>Phép</b></td><td><b>Cấp hai thừa số</b></td><td><b>Kết quả</b></td></tr><tr><td>$Bu$</td><td>$(2\times2)(2\times1)$</td><td>$2\times1$</td></tr><tr><td>$CB$</td><td>$(4\times2)(2\times2)$</td><td>$4\times2$</td></tr><tr><td>$(AB)u$, $A(Bu)$</td><td>$2\times2$ rồi $2\times1$</td><td>$2\times1$</td></tr><tr><td>$\,{}^t(A+B)$</td><td>$2\times2$</td><td>$2\times2$</td></tr><tr><td>$\,{}^tCD$</td><td>$\,{}^tC$: $2\times4$; $(2\times4)(4\times4)$</td><td>$2\times4$</td></tr></table>`,
            say: "Sáu phép còn lại. B u: hai nhân hai nhân hai nhân một, được hai nhân một. C B: bốn nhân hai nhân hai nhân hai, được bốn nhân hai. A B nhân u và A nhân B u đều ra hai nhân một. Chuyển vị A cộng B có cấp hai nhân hai. Chuyển vị C nhân D: chuyển vị của C cấp hai nhân bốn, nhân D cấp bốn nhân bốn, hai số ở giữa cùng là bốn, nên xác định và có cấp hai nhân bốn. Vậy chỉ riêng C D là không xác định." }
        ]}
      ]},

      /* ================= CÁCH 1 — PHÉP 1–2 ================= */
      { sec: "Cách 1 — phép 1, 2: 2A − 3B và AB", title: "Hai phép với ma trận cấp 2", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Mục 2.2: $2A=\begin{pmatrix}4&6\\2&8\end{pmatrix}$, $\ 3B=\begin{pmatrix}3&6\\3&12\end{pmatrix}$</span></div>`,
            say: "Phép một, hai A trừ ba B. Trước hết nhân số vào mọi phần tử, theo mục hai chấm hai. Hai A: hai nhân hai bằng bốn, hai nhân ba bằng sáu, hai nhân một bằng hai, hai nhân bốn bằng tám. Ba B: ba nhân một bằng ba, ba nhân hai bằng sáu, ba nhân một bằng ba, ba nhân bốn bằng mười hai. Mỗi phép nhân số đọc ra một lần để không sót phần tử nào." },
          { html: R`$$2A-3B=\begin{pmatrix}4-3&6-6\\2-3&8-12\end{pmatrix}=\begin{pmatrix}1&0\\-1&-4\end{pmatrix}$$`,
            say: "Trừ từng phần tử cùng vị trí, theo mục hai chấm một. Vị trí một một: bốn trừ ba bằng một. Vị trí một hai: sáu trừ sáu bằng không. Vị trí hai một: hai trừ ba bằng trừ một. Vị trí hai hai: tám trừ mười hai bằng trừ bốn. Vậy hai A trừ ba B là ma trận một, không, trừ một, trừ bốn." },
          { html: R`<div class="step"><b class="n">2</b><span>$AB$: $c_{11}=2\cdot1+3\cdot1=5$; $\ c_{12}=2\cdot2+3\cdot4=16$</span></div>`,
            say: "Phép hai, A B, cấp hai nhân hai. Dòng một của A là hai, ba. Phần tử một một: dòng một của A nhân cột một của B là một, một: hai nhân một cộng ba nhân một, bằng hai cộng ba bằng năm. Phần tử một hai: dòng một của A nhân cột hai của B là hai, bốn: hai nhân hai cộng ba nhân bốn, bằng bốn cộng mười hai bằng mười sáu." },
          { html: R`<div class="step"><b class="n">3</b><span>$c_{21}=1\cdot1+4\cdot1=5$; $\ c_{22}=1\cdot2+4\cdot4=18$</span></div>$$AB=\begin{pmatrix}5&16\\5&18\end{pmatrix}$$`,
            say: "Dòng hai của A là một, bốn. Phần tử hai một: một nhân một cộng bốn nhân một, bằng một cộng bốn bằng năm. Phần tử hai hai: một nhân hai cộng bốn nhân bốn, bằng hai cộng mười sáu bằng mười tám. Vậy A B là ma trận năm, mười sáu, năm, mười tám. Ta sẽ dùng lại A B ở phép chín." }
        ]}
      ]},

      /* ================= CÁCH 1 — PHÉP 3–4 ================= */
      { sec: "Cách 1 — phép 3, 4: CD không xác định và DC", title: "Trọng tâm của bài: CD ≠ DC", scenes: [
        { title: "CD — không xác định", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Phép 3: $CD$</span>$C$: $4\times\mathbf{2}$, $D$: $\mathbf{4}\times4$ ⇒ $2\neq4$ ⇒ <b class="bad">$CD$ không xác định</b>.</div>`,
            say: "Phép ba, C D. C có bốn dòng và hai cột. D có bốn dòng và bốn cột. Số cột của C là hai, số dòng của D là bốn, hai khác bốn. Theo định nghĩa mục hai chấm ba, tích C D không xác định. Đáp án đúng là viết thẳng, C D không xác định, và ghi lý do: số cột của C khác số dòng của D." },
          { html: R`<div class="callout">Vì sao? Dòng 1 của $C$ là $(2,1)$ — chỉ <b>2</b> số; cột 1 của $D$ là $(2,2,1,1)$ — có <b>4</b> số. Không ghép cặp được để nhân và cộng.</div>`,
            say: "Giải thích bằng ngôn ngữ dòng nhân cột. Muốn tính phần tử đầu tiên của C D, ta lấy dòng một của C là hai, một, chỉ có hai số, nhân vô hướng với cột một của D là hai, hai, một, một, có tới bốn số. Hai số ghép với bốn số thì thừa hai số, không thể nhân từng cặp được. Em đừng bỏ trống hay tự tính ra một con số nào, vì sẽ mất điểm cả câu." }
        ]},
        { title: "DC — ma trận 4×2, chia nhỏ từng dòng", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">1</b><span>Dòng 1 của $D$: $(2,1,3,6)$</span></div>$$c_{11}=2\cdot2+1\cdot4+3\cdot8+6\cdot3=4+4+24+18=50$$$$c_{12}=2\cdot1+1\cdot0+3\cdot(-1)+6\cdot2=2+0-3+12=11$$`,
            say: "Phép bốn, D C, cấp bốn nhân hai, tám phần tử, mỗi phần tử có bốn số hạng. Hai cột của C là hai, bốn, tám, ba và một, không, trừ một, hai. Dòng một của D là hai, một, ba, sáu. Phần tử một một, nhân với cột một của C là hai, bốn, tám, ba: hai nhân hai bằng bốn, một nhân bốn bằng bốn, ba nhân tám bằng hai mươi tư, sáu nhân ba bằng mười tám. Cộng lại bằng năm mươi. Phần tử một hai, nhân với cột hai của C là một, không, trừ một, hai: hai, không, trừ ba, mười hai. Cộng lại bằng mười một." },
          { html: R`<div class="step"><b class="n">2</b><span>Dòng 2 của $D$: $(2,0,0,4)$</span></div>$$c_{21}=2\cdot2+0+0+4\cdot3=4+12=16$$$$c_{22}=2\cdot1+0+0+4\cdot2=2+8=10$$`,
            say: "Dòng hai của D là hai, không, không, bốn, có hai số không nên ngắn hơn. Phần tử hai một: hai nhân hai bằng bốn, bốn nhân ba bằng mười hai, hai số hạng giữa bằng không, tổng là mười sáu. Phần tử hai hai: hai nhân một bằng hai, bốn nhân hai bằng tám, tổng là mười. Bỏ qua các phép nhân với không giúp em tính nhanh hơn nhiều." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng 3 của $D$: $(1,-1,1,-1)$</span></div>$$c_{31}=2-4+8-3=3$$$$c_{32}=1-0-1-2=-2$$`,
            say: "Dòng ba của D là một, trừ một, một, trừ một. Phần tử ba một, với cột một của C là hai, bốn, tám, ba: hai, trừ bốn, tám, trừ ba. Hai trừ bốn bằng trừ hai, cộng tám bằng sáu, trừ ba bằng ba. Phần tử ba hai, với cột hai của C là một, không, trừ một, hai: một, không, trừ một, trừ hai. Một cộng không trừ một trừ hai bằng trừ hai. Em cẩn thận các dấu trừ." },
          { html: R`<div class="step"><b class="n">4</b><span>Dòng 4 của $D$: $(1,5,1,2)$</span></div>$$c_{41}=2+20+8+6=36$$$$c_{42}=1+0-1+4=4$$`,
            say: "Dòng bốn của D là một, năm, một, hai. Phần tử bốn một: một nhân hai bằng hai, năm nhân bốn bằng hai mươi, một nhân tám bằng tám, hai nhân ba bằng sáu. Cộng lại: hai cộng hai mươi cộng tám cộng sáu bằng ba mươi sáu. Phần tử bốn hai: một nhân một bằng một, năm nhân không bằng không, một nhân trừ một bằng trừ một, hai nhân hai bằng bốn. Cộng lại bằng bốn." },
          { html: R`$$DC=\begin{pmatrix}50&11\\16&10\\3&-2\\36&4\end{pmatrix}$$<div class="callout">$CD$ không xác định nhưng $DC$ xác định cấp $4\times2$ — <b>$CD\neq DC$ ngay cả về cấp</b>.</div>`,
            say: "Ghép tám phần tử, theo từng dòng: năm mươi, mười một; mười sáu, mười; ba, trừ hai; ba mươi sáu, bốn. Đây là D C, ma trận bốn nhân hai. Quan sát thú vị: C D không xác định nhưng D C lại xác định. Đây là minh họa mạnh nhất cho việc phép nhân ma trận không giao hoán, thậm chí một bên không tồn tại." }
        ]}
      ]},

      /* ================= CÁCH 1 — PHÉP 5–8 ================= */
      { sec: "Cách 1 — phép 5–8: uv, vu, Bu, CB", title: "Tích cột × dòng, dòng × cột và hai tích nhỏ", scenes: [
        { title: "uv và vu", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">5</b><span>$uv$: $(2\times1)(1\times2)$, mỗi phần tử chỉ <b>một</b> số hạng $u_iv_k$</span></div>$$uv=\begin{pmatrix}1\cdot2&1\cdot4\\3\cdot2&3\cdot4\end{pmatrix}=\begin{pmatrix}2&4\\6&12\end{pmatrix}$$`,
            say: "Phép năm, u v. Cấp hai nhân một nhân một nhân hai, số ở giữa là một, nên mỗi phần tử chỉ có một số hạng. Phần tử một một: một nhân hai bằng hai. Một hai: một nhân bốn bằng bốn. Hai một: ba nhân hai bằng sáu. Hai hai: ba nhân bốn bằng mười hai. Vậy u v là ma trận hai, bốn, sáu, mười hai, một ma trận hai nhân hai, mỗi dòng là một bội của v." },
          { html: R`<div class="step"><b class="n">6</b><span>$vu$: $(1\times2)(2\times1)\to1\times1$</span></div>$$vu=2\cdot1+4\cdot3=2+12=14\quad\Rightarrow\quad vu=(14)$$`,
            say: "Phép sáu, v u. Cấp một nhân hai nhân hai nhân một, ra một nhân một, chỉ có một phần tử. Dòng v là hai, bốn nhân vô hướng với cột u là một, ba: hai nhân một bằng hai, bốn nhân ba bằng mười hai, cộng lại bằng mười bốn. Vậy v u bằng mười bốn, ma trận một nhân một. Em thấy u v là ma trận hai nhân hai còn v u là một số, đổi thứ tự là đổi cả cấp." }
        ]},
        { title: "Bu và CB", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">7</b><span>$Bu$: dòng 1 của $B$ $(1,2)$, dòng 2 $(1,4)$ nhân cột $u=(1,3)$</span></div>$$Bu=\begin{pmatrix}1\cdot1+2\cdot3\\1\cdot1+4\cdot3\end{pmatrix}=\begin{pmatrix}7\\13\end{pmatrix}$$`,
            say: "Phép bảy, B u, cấp hai nhân một. Dòng một của B là một, hai, nhân cột u là một, ba: một nhân một cộng hai nhân ba, bằng một cộng sáu bằng bảy. Dòng hai của B là một, bốn: một nhân một cộng bốn nhân ba, bằng một cộng mười hai bằng mười ba. Vậy B u là cột bảy, mười ba. Ta sẽ dùng lại cột này ở phép mười." },
          { html: R`<div class="step"><b class="n">8</b><span>$CB$: $(4\times2)(2\times2)$, dòng $(2,1)$ và $(4,0)$ của $C$</span></div>$$\begin{pmatrix}2\cdot1+1\cdot1&2\cdot2+1\cdot4\\4\cdot1+0\cdot1&4\cdot2+0\cdot4\end{pmatrix}=\begin{pmatrix}3&8\\4&8\end{pmatrix}$$`,
            say: "Phép tám, C B, cấp bốn nhân hai. Hai dòng đầu của C là hai, một và bốn, không. Dòng một: hai nhân một cộng một nhân một bằng ba; hai nhân hai cộng một nhân bốn bằng bốn cộng bốn bằng tám. Dòng hai: bốn nhân một cộng không bằng bốn; bốn nhân hai cộng không bằng tám. Hai dòng đầu của C B là ba, tám và bốn, tám." },
          { html: R`<div class="step"><b class="n">8</b><span>Dòng $(8,-1)$ và $(3,2)$ của $C$</span></div>$$\begin{pmatrix}8-1&16-4\\3+2&6+8\end{pmatrix}=\begin{pmatrix}7&12\\5&14\end{pmatrix}$$$$CB=\begin{pmatrix}3&8\\4&8\\7&12\\5&14\end{pmatrix}$$`,
            say: "Hai dòng sau của C là tám, trừ một và ba, hai. Dòng ba: tám nhân một cộng trừ một nhân một, bằng bảy; tám nhân hai cộng trừ một nhân bốn, bằng mười sáu trừ bốn bằng mười hai. Dòng bốn: ba cộng hai bằng năm; sáu cộng tám bằng mười bốn. Ghép lại: C B có bốn dòng: ba, tám; bốn, tám; bảy, mười hai; năm, mười bốn." }
        ]}
      ]},

      /* ================= CÁCH 1 — PHÉP 9–12 ================= */
      { sec: "Cách 1 — phép 9–12: (AB)u, A(Bu), chuyển vị", title: "Tính kết hợp và chuyển vị", scenes: [
        { title: "(AB)u và A(Bu) — tính kết hợp", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">9</b><span>$(AB)u$ với $AB=\begin{pmatrix}5&16\\5&18\end{pmatrix}$, $u=\binom13$</span></div>$$(AB)u=\begin{pmatrix}5\cdot1+16\cdot3\\5\cdot1+18\cdot3\end{pmatrix}=\begin{pmatrix}53\\59\end{pmatrix}$$`,
            say: "Phép chín, A B nhân u, dùng A B đã tính ở phép hai. Dòng một: năm nhân một cộng mười sáu nhân ba, bằng năm cộng bốn mươi tám bằng năm mươi ba. Dòng hai: năm nhân một cộng mười tám nhân ba, bằng năm cộng năm mươi tư bằng năm mươi chín. Vậy A B nhân u là cột năm mươi ba, năm mươi chín." },
          { html: R`<div class="step"><b class="n">10</b><span>$A(Bu)$ với $Bu=\binom{7}{13}$</span></div>$$A(Bu)=\begin{pmatrix}2\cdot7+3\cdot13\\1\cdot7+4\cdot13\end{pmatrix}=\begin{pmatrix}53\\59\end{pmatrix}$$<div class="callout">Hai kết quả <b>bằng nhau</b> — đúng tính kết hợp (§2.3 (i)).</div>`,
            say: "Phép mười, A nhân, B u, dùng B u bằng bảy, mười ba ở phép bảy. Dòng một: hai nhân bảy cộng ba nhân mười ba, bằng mười bốn cộng ba mươi chín bằng năm mươi ba. Dòng hai: một nhân bảy cộng bốn nhân mười ba, bằng bảy cộng năm mươi hai bằng năm mươi chín. Hai kết quả bằng nhau, đúng như tính kết hợp mục hai chấm ba ý i. Đây cũng là cách tự kiểm tra rất tốt cho phép hai và phép bảy." }
        ]},
        { title: "Chuyển vị của A + B", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">11</b><span>$A+B=\begin{pmatrix}2+1&3+2\\1+1&4+4\end{pmatrix}=\begin{pmatrix}3&5\\2&8\end{pmatrix}$</span></div>$$\,{}^t(A+B)=\begin{pmatrix}3&2\\5&8\end{pmatrix}$$`,
            say: "Phép mười một, chuyển vị của A cộng B. Trước hết A cộng B: hai cộng một bằng ba, ba cộng hai bằng năm, một cộng một bằng hai, bốn cộng bốn bằng tám. Ma trận ba, năm, hai, tám. Chuyển vị: dòng thành cột. Dòng một ba, năm thành cột một; dòng hai hai, tám thành cột hai. Kết quả ba, hai, năm, tám: hai phần tử trên đường chéo đứng yên, hai phần tử còn lại đổi chỗ." }
        ]},
        { title: "Chuyển vị C nhân D", kind: "practice", steps: [
          { html: R`$$\,{}^tC=\begin{pmatrix}2&4&8&3\\1&0&-1&2\end{pmatrix}$$<div class="callout">Hai cột của $C$ thành hai dòng. Cột 1 $(2,4,8,3)$ ⇒ dòng 1; cột 2 $(1,0,-1,2)$ ⇒ dòng 2.</div>`,
            say: "Phép mười hai, chuyển vị C nhân D, cấp hai nhân bốn. Trước hết chuyển vị của C: cột một của C là hai, bốn, tám, ba, trở thành dòng một. Cột hai của C là một, không, trừ một, hai, trở thành dòng hai. Ma trận chuyển vị cấp hai nhân bốn: dòng một hai, bốn, tám, ba; dòng hai một, không, trừ một, hai. Bốn cột của D lần lượt là hai, hai, một, một; một, không, trừ một, năm; ba, không, một, một; sáu, bốn, trừ một, hai." },
          { html: R`<div class="step"><b class="n">1</b><span>Dòng 1 $(2,4,8,3)$ × bốn cột của $D$</span></div>$$2\cdot2+4\cdot2+8\cdot1+3\cdot1=23,\quad 2\cdot1+0-8+15=9$$`,
            say: "Dòng một của chuyển vị C là hai, bốn, tám, ba. Nhân với cột một của D là hai, hai, một, một: hai nhân hai bằng bốn, bốn nhân hai bằng tám, tám nhân một bằng tám, ba nhân một bằng ba; tổng bằng hai mươi ba. Nhân với cột hai của D là một, không, trừ một, năm: hai, không, trừ tám, mười lăm; tổng bằng chín." },
          { html: R`<div class="step"><b class="n">1</b><span>Tiếp tục dòng 1 với cột 3 và cột 4 của $D$</span></div>$$2\cdot3+0+8\cdot1+3\cdot1=17,\quad 2\cdot6+4\cdot4-8+3\cdot2=26$$`,
            say: "Cột ba của D là ba, không, một, một: hai nhân ba bằng sáu, bốn nhân không bằng không, tám nhân một bằng tám, ba nhân một bằng ba; tổng mười bảy. Cột bốn của D là sáu, bốn, trừ một, hai: hai nhân sáu bằng mười hai, bốn nhân bốn bằng mười sáu, tám nhân trừ một bằng trừ tám, ba nhân hai bằng sáu; tổng mười hai cộng mười sáu trừ tám cộng sáu bằng hai mươi sáu." },
          { html: R`<div class="step"><b class="n">2</b><span>Dòng 2 $(1,0,-1,2)$ × cột 1 và cột 2 của $D$</span></div>$$1\cdot2+0-1\cdot1+2\cdot1=3,\quad 1\cdot1+0+1+10=12$$`,
            say: "Dòng hai của chuyển vị C là một, không, trừ một, hai. Nhân cột một của D là hai, hai, một, một: hai, không, trừ một, hai; tổng bằng ba. Nhân cột hai của D là một, không, trừ một, năm: một nhân một bằng một, không, trừ một nhân trừ một bằng một, hai nhân năm bằng mười; tổng một cộng một cộng mười bằng mười hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Dòng 2 × cột 3 và cột 4</span></div>$$1\cdot3+0-1+2=4,\quad 1\cdot6+0+1+4=11$$$$\,{}^tCD=\begin{pmatrix}23&9&17&26\\3&12&4&11\end{pmatrix}$$`,
            say: "Nhân với cột ba của D là ba, không, một, một: ba, không, trừ một, hai; tổng bằng bốn. Nhân với cột bốn của D là sáu, bốn, trừ một, hai: sáu, không, một, bốn; tổng bằng mười một. Ghép tám phần tử: dòng một hai mươi ba, chín, mười bảy, hai mươi sáu; dòng hai ba, mười hai, bốn, mười một. Xong cả mười hai phép bằng cách một." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Theo cột / theo dòng", title: "Tổ hợp các cột của D và các dòng của D (≈ 10 phút cả bài)", scenes: [
        { title: "DC theo cột", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cột 1 của $C$ là $(2,4,8,3)$: cột 1 của $DC$ $=2D^{(1)}+4D^{(2)}+8D^{(3)}+3D^{(4)}$ ($D^{(j)}$ là cột $j$ của $D$). Tính thử.</div>`,
            say: "Cách hai, dùng nhận xét trang ba mươi hai. Em hãy dừng video và thử làm theo cách này trước. Cột một của D C bằng D nhân cột một của C, tức là hai lần cột một của D, cộng bốn lần cột hai của D, cộng tám lần cột ba của D, cộng ba lần cột bốn của D. Em thử cộng bốn vectơ bốn thành phần này, rồi bấm tiếp.", wait: 60 },
          { html: R`$$\begin{pmatrix}4&4&24&18\\4&0&0&12\\2&-4&8&-3\\2&20&8&6\end{pmatrix}\to\begin{pmatrix}50\\16\\3\\36\end{pmatrix}$$<div class="callout">Bốn cột trái là $2D^{(1)},4D^{(2)},8D^{(3)},3D^{(4)}$; cộng <b>từng dòng</b>.</div>`,
            say: "Bốn cột của ma trận bên trái lần lượt là hai lần cột một của D, bốn lần cột hai, tám lần cột ba, ba lần cột bốn. Cộng từng dòng. Dòng một: bốn cộng bốn cộng hai mươi tư cộng mười tám bằng năm mươi. Dòng hai: bốn cộng không cộng không cộng mười hai bằng mười sáu. Dòng ba: hai trừ bốn cộng tám trừ ba bằng ba. Dòng bốn: hai cộng hai mươi cộng tám cộng sáu bằng ba mươi sáu. Cột một của D C là năm mươi, mười sáu, ba, ba mươi sáu." },
          { html: R`<div class="step"><b class="n">2</b><span>Cột 2 của $C$ là $(1,0,-1,2)$: $\ D^{(1)}-D^{(3)}+2D^{(4)}$</span></div>$$\begin{pmatrix}2&-3&12\\2&0&8\\1&-1&-2\\1&-1&4\end{pmatrix}\to\begin{pmatrix}11\\10\\-2\\4\end{pmatrix}$$`,
            say: "Cột hai của C là một, không, trừ một, hai. Cột hai của D C bằng cột một của D, trừ cột ba của D, cộng hai lần cột bốn của D; số hạng với hệ số không bỏ đi. Ba cột bên trái: cột một của D là hai, hai, một, một; trừ cột ba là trừ ba, không, trừ một, trừ một; hai lần cột bốn là mười hai, tám, trừ hai, bốn. Cộng từng dòng được mười một, mười, trừ hai, bốn. Khớp với cách một." }
        ]},
        { title: "uv, vu và chuyển vị C nhân D theo dòng", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">4</b><span>Dòng 1 của $\,{}^tCD$ $=2R_1+4R_2+8R_3+3R_4$ ($R_i$ là dòng $i$ của $D$)</span></div>$$\begin{pmatrix}4&2&6&12\\8&0&0&16\\8&-8&8&-8\\3&15&3&6\end{pmatrix}\to(23,\ 9,\ 17,\ 26)$$`,
            say: "Chuyển vị C nhân D theo dòng. Dòng một của chuyển vị C là hai, bốn, tám, ba, nên dòng một của tích bằng hai lần dòng một của D, cộng bốn lần dòng hai, cộng tám lần dòng ba, cộng ba lần dòng bốn. Bốn dòng của ma trận bên trái là bốn dòng nhân hệ số. Cộng theo cột: bốn cộng tám cộng tám cộng ba bằng hai mươi ba; hai cộng không trừ tám cộng mười lăm bằng chín; sáu cộng không cộng tám cộng ba bằng mười bảy; mười hai cộng mười sáu trừ tám cộng sáu bằng hai mươi sáu." },
          { html: R`<div class="step"><b class="n">5</b><span>Dòng 2 của $\,{}^tCD$ $=R_1-R_3+2R_4$ (hệ số $1,0,-1,2$)</span></div>$$(2,1,3,6)-(1,-1,1,-1)+(2,10,2,4)=(3,\ 12,\ 4,\ 11)$$<div class="callout">Cách 2 cả bài ≈ 10 phút, ít sai nhầm hơn vì chỉ cộng vectơ.</div>`,
            say: "Dòng hai của chuyển vị C là một, không, trừ một, hai. Dòng hai của tích bằng dòng một của D, trừ dòng ba của D, cộng hai lần dòng bốn của D. Dòng một của D là hai, một, ba, sáu. Trừ dòng ba là trừ một, cộng một, trừ một, cộng một. Cộng hai lần dòng bốn là hai, mười, hai, bốn. Từng thành phần: hai trừ một cộng hai bằng ba; một cộng một cộng mười bằng mười hai; ba trừ một cộng hai bằng bốn; sáu cộng một cộng bốn bằng mười một. Khớp cách một." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Dùng tính chất thay cho tính lại", title: "(AB)u = A(Bu) và t(A+B) = tA + tB (tiết kiệm ≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $(AB)u$ <b>không</b> tính $AB$: tính $Bu$ trước rồi $A(Bu)$. Đếm số phép nhân số của hai đường đi.</div>`,
            say: "Cách ba, dùng tính chất. Em hãy dừng video và thử làm theo cách này trước. Để tính A B nhân u mà không phải tính cả A B, ta dùng tính kết hợp: tính B nhân u trước, ra một cột hai thành phần, rồi nhân A với cột đó. Em thử đếm số phép nhân số của đường đi này và của đường đi tính A B rồi nhân u.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$Bu=\binom7{13}$ (4 phép nhân), rồi $A(Bu)=\binom{53}{59}$ (4 phép nhân)</span></div><div class="callout">Tổng <b>8</b> phép nhân số. Đường kia: $AB$ cần $2\cdot2\cdot2=8$ phép, rồi $(AB)u$ cần 4 phép: <b>12</b> phép.</div>`,
            say: "Bước một. B u là ma trận hai nhân hai nhân cột, cần bốn phép nhân số, ra bảy, mười ba. Rồi A nhân cột đó cần thêm bốn phép nhân, ra năm mươi ba, năm mươi chín. Tổng cộng tám phép nhân số. Đường đi kia: tính A B cần hai nhân hai nhân hai bằng tám phép, rồi nhân u cần thêm bốn phép, tổng mười hai phép. Đường qua B u rẻ hơn một phần ba, và các số lại nhỏ hơn nên ít sai." },
          { html: R`<div class="step"><b class="n">2</b><span>Mục 2.5: $\,{}^t(A+B)={}^tA+{}^tB$</span></div>$$\begin{pmatrix}2&1\\3&4\end{pmatrix}+\begin{pmatrix}1&1\\2&4\end{pmatrix}=\begin{pmatrix}3&2\\5&8\end{pmatrix}$$`,
            say: "Bước hai, chuyển vị của tổng. Theo tính chất mục hai chấm năm, chuyển vị của A cộng B bằng chuyển vị của A cộng chuyển vị của B. Chuyển vị của A là hai, một, ba, bốn. Chuyển vị của B là một, một, hai, bốn. Cộng lại: hai cộng một bằng ba, một cộng một bằng hai, ba cộng hai bằng năm, bốn cộng bốn bằng tám. Ra ba, hai, năm, tám, trùng với phép mười một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chọn", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 ghi cấp, dòng × cột</td><td>Ch. II §2.1–2.5</td><td>≈ 12 phút</td><td>🏆 không sót “không xác định”</td></tr><tr><td>2 theo cột/dòng</td><td>Ch. II tr. 32</td><td>≈ 10 phút</td><td>Ma trận lớn: $DC$, $\,{}^tCD$</td></tr><tr><td>3 dùng tính chất</td><td>Ch. II §2.3, §2.5</td><td>tiết kiệm ≈ 2 phút</td><td>$(AB)u$, $A(Bu)$, $\,{}^t(A+B)$</td></tr></table>`,
            say: "Bảng so sánh. Cách một, ghi cấp rồi dòng nhân cột, khoảng mười hai phút cho cả bài, và là cách chắc chắn nhất để không sót phép không xác định. Cách hai, theo cột hoặc theo dòng, khoảng mười phút, tiện cho các ma trận lớn D C và chuyển vị C nhân D. Cách ba, dùng tính chất, không làm hết cả bài nhưng tiết kiệm khoảng hai phút ở ba phép." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> để ghi cấp cả 12 phép (phát hiện $CD$ không xác định) + <b>Cách 3</b> cho $(AB)u$, $A(Bu)$, $\,{}^t(A+B)$. Ma trận lớn: dòng × cột, xếp sơ đồ Falk cho đỡ nhầm dòng.</div>`,
            say: "Cho bài này, thầy chọn kết hợp. Dùng cách một để ghi cấp cả mười hai phép, nhờ đó phát hiện C D không xác định ngay từ đầu. Dùng cách ba cho ba phép A B nhân u, A nhân B u và chuyển vị A cộng B. Với các ma trận lớn như D C và chuyển vị C nhân D, tính dòng nhân cột, nên xếp theo sơ đồ Falk cho đỡ nhầm dòng với cột. Cách hai thì dùng để kiểm tra." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài “tính hàng loạt”</span>① <b>Ghi cấp</b> mọi phép trước khi tính. ② Có tích không xác định ⇒ ghi rõ lý do. ③ Tích nhiều thừa số: nhóm sao cho <b>nhân ma trận × cột</b>. ④ Ma trận lớn: tính từng dòng, ghi từng bước.</div>`,
            say: "Quy tắc chung cho bài tính hàng loạt. Một: ghi cấp mọi phép trước khi tính. Hai: gặp tích không xác định thì ghi rõ là không xác định và nêu lý do số cột khác số dòng. Ba: với tích nhiều thừa số mà thừa số cuối là một cột, hãy nhóm sao cho luôn nhân ma trận với một cột, như A nhân B u. Bốn: với ma trận lớn, tính từng dòng một, mỗi dòng ghi riêng, đừng nhẩm cả bảng." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm nhanh $DC$ bằng vectơ toàn số 1</span>$C\binom11=(3,4,7,5)^T$, rồi $D\,(3,4,7,5)^T=(61,26,1,40)^T$.<br>Tổng từng dòng của $DC$: $50+11$, $16+10$, $3-2$, $36+4$ ✔</div>`,
            say: "Mẹo thử lại ma trận lớn. Nhân D C với vectơ toàn số một. Một mặt, C nhân vectơ một một là tổng từng dòng của C: hai cộng một bằng ba, bốn, tám trừ một bằng bảy, ba cộng hai bằng năm; được ba, bốn, bảy, năm. Rồi D nhân vectơ đó: sáu mươi mốt, hai mươi sáu, một, bốn mươi. Mặt khác, tổng từng dòng của D C là năm mươi cộng mười một, mười sáu cộng mười, ba trừ hai, ba mươi sáu cộng bốn. Khớp cả bốn dòng." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Kiểm $\,{}^tCD$ bằng tổng từng cột</span>$(1\ \ 1)\,{}^tC D=(3,4,7,5)\,D=(26,21,21,37)$ = tổng từng cột ✔ ($23+3$, $9+12$, $17+4$, $26+11$).</div>`,
            say: "Mẹo kiểm tra chuyển vị C nhân D. Nhân vectơ dòng một một vào bên trái. Một một nhân chuyển vị C là tổng hai dòng của chuyển vị C, tức là ba, bốn, bảy, năm. Nhân với D được hai mươi sáu, hai mươi mốt, hai mươi mốt, ba mươi bảy. So sánh với tổng từng cột của tích vừa tính: hai mươi ba cộng ba, chín cộng mười hai, mười bảy cộng bốn, hai mươi sáu cộng mười một. Cả bốn cột đều khớp." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Tính $CD$ ra một ma trận — <b>sai</b>, phải ghi “không xác định”.<br>• $\,{}^tCD$ không phải $\,{}^t(CD)$: chuyển vị $C$ <b>trước</b>.<br>• $2A-3B$: quên nhân số vào một vài phần tử.<br>• Nhầm dòng/cột khi nhân ma trận lớn ⇒ dùng sơ đồ Falk.</div>`,
            say: "Các bẫy hay gặp trong bài này. Một: cố tính C D ra một ma trận, sai, phải viết không xác định. Hai: hiểu chuyển vị C nhân D thành chuyển vị của cả tích C D, nhưng thực ra phải chuyển vị C trước rồi mới nhân với D. Ba: ở phép hai A trừ ba B, nhân số vào một vài phần tử mà quên phần tử khác. Bốn: nhầm dòng với cột khi nhân ma trận lớn, nên dùng sơ đồ Falk và ghi từng dòng riêng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 1", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$2A-3B=\begin{pmatrix}1&0\\-1&-4\end{pmatrix}$, $AB=\begin{pmatrix}5&16\\5&18\end{pmatrix}$, $CD$ <b>không xác định</b>, $DC=\begin{pmatrix}50&11\\16&10\\3&-2\\36&4\end{pmatrix}$, $uv=\begin{pmatrix}2&4\\6&12\end{pmatrix}$, $vu=(14)$.</div>`,
            say: "Tóm tắt bài một, nửa đầu. Hai A trừ ba B bằng một, không, trừ một, trừ bốn. A B bằng năm, mười sáu, năm, mười tám. C D không xác định. D C là ma trận bốn nhân hai: năm mươi, mười một; mười sáu, mười; ba, trừ hai; ba mươi sáu, bốn. u v bằng hai, bốn, sáu, mười hai. v u bằng mười bốn, ma trận một nhân một." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số (tiếp)</span>$Bu=\binom{7}{13}$, $CB=\begin{pmatrix}3&8\\4&8\\7&12\\5&14\end{pmatrix}$, $(AB)u=A(Bu)=\binom{53}{59}$, $\,{}^t(A+B)=\begin{pmatrix}3&2\\5&8\end{pmatrix}$, $\,{}^tCD=\begin{pmatrix}23&9&17&26\\3&12&4&11\end{pmatrix}$.</div>`,
            say: "Nửa sau. B u là cột bảy, mười ba. C B là ma trận bốn nhân hai: ba, tám; bốn, tám; bảy, mười hai; năm, mười bốn. A B nhân u bằng A nhân B u bằng cột năm mươi ba, năm mươi chín. Chuyển vị A cộng B bằng ba, hai, năm, tám. Chuyển vị C nhân D là ma trận hai nhân bốn: hai mươi ba, chín, mười bảy, hai mươi sáu; ba, mười hai, bốn, mười một." },
          { html: R`<div class="callout">🎯 Đề thi: <b>ghi cấp mọi phép trước</b> → có phép <b>không xác định</b> thì viết rõ lý do → ma trận lớn tính <b>từng dòng</b> → thử lại bằng <b>vectơ toàn số 1</b>.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Ghi cấp mọi phép trước khi tính; có phép không xác định thì viết rõ lý do. Ma trận lớn thì tính từng dòng, ghi từng bước, rồi thử lại bằng vectơ toàn số một. Dùng tính kết hợp để giảm số phép nhân. Em nên tự làm lại cả mười hai phép mà không xem video, rồi đối chiếu đáp số. Làm được bài này, em nắm chắc toàn bộ các phép toán cơ bản của chương hai." }
        ]}
      ]}
    ]
  };
})();
