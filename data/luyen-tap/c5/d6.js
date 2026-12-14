/* Video giải bài — Chương 5, d6: Dạng 6 — ví dụ mẫu (tam giác hóa; định thức thứ nhất của Bài 8 bằng n!) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d6"] = {
    id: "g-d6", title: "Dạng 6 — Tam giác hóa định thức cấp n (ví dụ mẫu: định thức bằng n!)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 6</h3><div class="box q"><span class="lbl">Đề bài (Bài 8)</span>Tính định thức cấp $n$ sau bằng cách biến đổi về dạng tam giác: $$D_n=\begin{vmatrix}1&2&3&\cdots&n\\-1&0&3&\cdots&n\\-1&-2&0&\cdots&n\\\vdots&\vdots&\vdots&&\vdots\\-1&-2&-3&\cdots&0\end{vmatrix}$$</div>`,
            say: "Chào em. Đây là video của dạng sáu: tính định thức bằng biến đổi sơ cấp về dạng tam giác. Ví dụ mẫu là định thức thứ nhất của bài tám trong giáo trình. Đó là một định thức cấp n. Dòng một là một, hai, ba, cứ thế đến n. Các dòng dưới có số không nằm trên đường chéo, bên phải đường chéo là các số dương, bên trái đường chéo là các số âm. Ta cần tính định thức này theo n." },
          { html: R`<div class="chips"><span class="chip c1">Cấp $n$ (tổng quát)</span><span class="chip c2">Dòng 1: $1,2,\dots,n$</span><span class="chip c3">Dòng $i\ge2$: $-j$ bên trái, $0$ ở $(i,i)$, $+j$ bên phải</span></div><div class="callout">Mỗi <b>cột $j$</b> chỉ chứa các số $j$, $-j$ hoặc $0$. Đề yêu cầu: <b>đưa về tam giác</b>.</div>`,
            say: "Thầy gạch chân ba điều. Một: định thức cấp n tổng quát, không phải số cụ thể. Hai: dòng một là một, hai, đến n. Ba: từ dòng hai trở xuống, ở cột j ta chỉ thấy ba loại số: cộng j ở bên phải đường chéo, số không ở đúng đường chéo, và trừ j ở bên trái đường chéo. Điểm đáng chú ý: dòng một có cộng j đúng ở những chỗ các dòng dưới có trừ j. Đề cũng yêu cầu rõ là biến đổi về dạng tam giác." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 6 và các bước chung", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 6 — Tam giác hóa</span><b>Khi nào:</b> định thức cấp $\ge4$ số cụ thể, hoặc cấp $n$ có cấu trúc (Bài 1, Bài 8).<br><span class="step"><b class="n">1</b> Chọn trụ $\pm1$, đổi chỗ dòng nếu cần (ghi dấu $-$).</span><br><span class="step"><b class="n">2</b> Cộng bội dòng trụ vào các dòng khác (mục 3.1).</span><br><span class="step"><b class="n">3</b> Được tam giác: $\det=(-1)^p\times$ tích đường chéo.</span></div>`,
            say: "Nhận diện dạng sáu. Dạng này dùng khi định thức cấp từ bốn trở lên, với số cụ thể, hoặc khi định thức cấp n có cấu trúc đặc biệt như bài tám. Ba bước chung. Một: chọn dòng trụ, tốt nhất có phần tử bằng một hoặc trừ một, nếu phải đổi chỗ dòng thì ghi nhớ đổi dấu. Hai: cộng bội của dòng trụ vào các dòng khác để khử. Ba: khi được ma trận tam giác, định thức bằng tích đường chéo, nhân với trừ một mũ số lần đổi chỗ." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: cộng dòng 1 vào mọi dòng — Ch. V §3.1</span><span class="chip c2">Cách 2: đưa $j$ ra khỏi cột $j$ — Ch. V §2.2</span><span class="chip c3">Cách 3: thử $n=2,3$ để đoán và kiểm — Ch. V ví dụ 1.5a</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một, đúng ý đề: cộng dòng một vào mọi dòng khác để được ma trận tam giác. Cách hai: trước hết đưa thừa số j ra khỏi cột j, sau đó cũng cộng dòng một vào các dòng khác, số liệu sẽ gọn hơn rất nhiều. Cách ba: thử với n bằng hai và n bằng ba, rồi đoán đáp số. Cách ba chỉ để kiểm tra, không thay thế được chứng minh. Mọi cách đều dùng chương năm." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận dạng</span>Dòng 1 toàn số <b>dương</b> $1,2,\dots,n$, còn các dòng dưới có số <b>âm đối</b> của đúng các số ấy ở bên trái đường chéo. Cộng dòng 1 vào các dòng dưới thì phần âm <b>triệt tiêu</b>.</div>`,
            say: "Dấu hiệu để nhìn ra hướng giải trong vài giây. Hãy so sánh dòng một với các dòng dưới. Ở bên trái đường chéo, dòng i có trừ j, còn dòng một có đúng cộng j ở cột ấy. Hai số đối nhau, cộng lại ra không. Nghĩa là chỉ cần cộng dòng một vào các dòng dưới là toàn bộ phần dưới đường chéo biến mất, và ta được ngay ma trận tam giác. Đó là điều tác giả bài toán chủ ý sắp đặt." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Biến đổi sơ cấp và định thức tam giác", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — Hệ quả 3 (biến đổi sơ cấp)</span>1. Đổi chỗ hai dòng (cột): $\det$ <b>đổi dấu</b>.<br>2. Nhân một dòng (cột) với $\alpha$: $\det$ nhân $\alpha$.<br>3. <b>Cộng vào một dòng (cột) bội của dòng (cột) khác: $\det$ không đổi.</b></div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục hai chấm hai, hệ quả ba về biến đổi sơ cấp. Ba phép biến đổi. Đổi chỗ hai dòng thì định thức đổi dấu. Nhân một dòng với số anpha thì định thức nhân với anpha. Và phép quan trọng nhất cho bài này: cộng vào một dòng một bội của dòng khác thì định thức hoàn toàn không đổi. Hệ quả này cũng đúng cho cột, vì định thức của ma trận chuyển vị bằng định thức của ma trận ban đầu." },
          { html: R`<div class="box def"><span class="lbl">Ch. V §3.1 và ví dụ 1.5b — ma trận tam giác</span>Nếu mọi phần tử dưới đường chéo bằng 0 thì $$\det=a_{11}a_{22}\cdots a_{nn}.$$ Các phần tử <b>trên</b> đường chéo không ảnh hưởng.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm một và ví dụ một chấm năm b. Với ma trận tam giác, tức là mọi phần tử nằm dưới đường chéo bằng không, định thức bằng tích các phần tử trên đường chéo chính: a một một nhân a hai hai, cứ thế đến a n n. Các phần tử nằm phía trên đường chéo không ảnh hưởng gì đến kết quả. Đây là lý do ta chỉ cần làm sạch phần dưới đường chéo." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — (D2) đưa thừa số ra ngoài</span>Nếu cột $j$ có <b>mọi phần tử chia hết cho $\alpha$</b> thì $$\det(\dots,\alpha b_j,\dots)=\alpha\det(\dots,b_j,\dots).$$ Mỗi cột đưa ra <b>một</b> thừa số; đưa $n$ cột thì nhân $n$ thừa số lại.</div>`,
            say: "Lý thuyết thứ ba, tính chất D hai trong mục hai chấm hai, dùng cho cách hai. Nếu mọi phần tử của một cột đều có thừa số chung anpha, ta đưa anpha ra ngoài dấu định thức, mỗi lần chỉ đưa ra một thừa số cho một cột. Nếu có n cột đều đưa thừa số ra thì ta nhân lại với n thừa số đó. Chú ý đây khác với nhân cả ma trận với một số, khi ấy phải nhân lambda mũ n." },
          { html: R`<div class="box def"><span class="lbl">Ch. V ví dụ 1.5a — cấp 2 và cấp 3 (cho Cách 3)</span>$$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$$ Cấp 3 (Sarrus): tổng 3 tích đường chéo xuôi $-$ tổng 3 tích đường chéo ngược.</div>`,
            say: "Lý thuyết thứ tư, ví dụ một chấm năm a, dùng cho cách ba. Định thức cấp hai bằng a d trừ b c. Định thức cấp ba tính theo quy tắc Sarrus: lấy tổng ba tích theo các đường chéo xuôi, trừ đi tổng ba tích theo các đường chéo ngược. Hai công thức này đủ để em thử n bằng hai và n bằng ba một cách rất nhanh." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Cộng dòng 1 vào mọi dòng khác", title: "Tam giác hóa trực tiếp (≈ 3 phút)", scenes: [
        { title: "Minh họa với n = 4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=4$: thực hiện $D_i\to D_i+D_1$ cho $i=2,3,4$ rồi tính $\det$. Sau đó đoán xem với $n$ tổng quát kết quả là gì.</div>`,
            say: "Cách một. Trước khi làm tổng quát, ta làm thật cụ thể với n bằng bốn. Em hãy dừng video và thử làm theo cách này: cộng dòng một vào dòng hai, dòng ba, dòng bốn, rồi tính định thức của ma trận nhận được. Nếu em làm xong sớm, hãy thử đoán xem với n bất kỳ kết quả sẽ là gì.", wait: 90 },
          { html: R`$$D_4=\begin{vmatrix}1&2&3&4\\-1&0&3&4\\-1&-2&0&4\\-1&-2&-3&0\end{vmatrix}$$<div class="callout">Dòng 1 giữ làm <b>dòng trụ</b>, ta sẽ cộng nó vào ba dòng còn lại.</div>`,
            say: "Đây là định thức khi n bằng bốn. Dòng một là một, hai, ba, bốn. Dòng hai là trừ một, không, ba, bốn. Dòng ba là trừ một, trừ hai, không, bốn. Dòng bốn là trừ một, trừ hai, trừ ba, không. Ta giữ nguyên dòng một làm dòng trụ và cộng nó lần lượt vào ba dòng còn lại. Phép cộng bội của một dòng khác vào một dòng không làm đổi định thức." },
          { html: R`<div class="step"><b class="n">B1</b><span>$D_2\to D_2+D_1$</span></div>$$(-1,0,3,4)+(1,2,3,4)=(0,2,6,8)$$`,
            say: "Bước một: dòng hai cộng dòng một. Trừ một cộng một bằng không. Không cộng hai bằng hai. Ba cộng ba bằng sáu. Bốn cộng bốn bằng tám. Dòng hai mới là không, hai, sáu, tám. Số không xuất hiện đúng ở cột một nên phần tử bên dưới trụ đã bị khử." },
          { html: R`<div class="step"><b class="n">B2</b><span>$D_3\to D_3+D_1$</span></div>$$(-1,-2,0,4)+(1,2,3,4)=(0,0,3,8)$$`,
            say: "Bước hai: dòng ba cộng dòng một. Trừ một cộng một bằng không. Trừ hai cộng hai bằng không. Không cộng ba bằng ba. Bốn cộng bốn bằng tám. Dòng ba mới là không, không, ba, tám. Lần này có hai số không đầu dòng, và số ba nằm đúng ở vị trí đường chéo." },
          { html: R`<div class="step"><b class="n">B3</b><span>$D_4\to D_4+D_1$</span></div>$$(-1,-2,-3,0)+(1,2,3,4)=(0,0,0,4)$$`,
            say: "Bước ba: dòng bốn cộng dòng một. Trừ một cộng một bằng không. Trừ hai cộng hai bằng không. Trừ ba cộng ba bằng không. Không cộng bốn bằng bốn. Dòng bốn mới là không, không, không, bốn. Chỉ còn đúng một phần tử khác không, nằm trên đường chéo." },
          { html: R`$$D_4=\begin{vmatrix}1&2&3&4\\0&2&6&8\\0&0&3&8\\0&0&0&4\end{vmatrix}=1\cdot2\cdot3\cdot4=24=4!$$`,
            say: "Bước bốn. Ma trận mới là tam giác trên: mọi phần tử dưới đường chéo bằng không. Định thức bằng tích đường chéo: một nhân hai nhân ba nhân bốn bằng hai mươi bốn, đúng bằng bốn giai thừa. Vậy khi n bằng bốn, định thức bằng bốn giai thừa. Hãy chú ý đường chéo mới là một, hai, ba, bốn, đây chính là quy luật ta sẽ chứng minh cho n tổng quát." }
        ]},
        { title: "Tổng quát cho n bất kỳ", kind: "practice", steps: [
          { html: R`<div class="step"><b class="n">B5</b><span>Dòng $i\ge2$ <b>trước</b> khi cộng:</span></div><div class="callout">cột $j\lt i$: $-j$ &nbsp;·&nbsp; cột $j=i$: $0$ &nbsp;·&nbsp; cột $j\gt i$: $+j$.<br>Dòng 1 ở cột $j$: $+j$ với mọi $j$.</div>`,
            say: "Bây giờ làm cho n bất kỳ. Nhắc lại dữ kiện. Dòng i, với i từ hai đến n, có phần tử ở cột j nhỏ hơn i bằng trừ j, ở cột i bằng không, và ở cột j lớn hơn i bằng cộng j. Còn dòng một có phần tử ở cột j bằng cộng j với mọi j. Ta cộng từng phần tử dòng một vào phần tử cùng cột của dòng i." },
          { html: R`<div class="step"><b class="n">B6</b><span>$D_i\to D_i+D_1$ ($i=2,\dots,n$), từng cột $j$:</span></div><table class="mini"><tr><td><b>Cột</b></td><td><b>Cộng</b></td><td><b>Mới</b></td></tr><tr><td>$j\lt i$</td><td>$-j+j$</td><td>$0$</td></tr><tr><td>$j=i$</td><td>$0+i$</td><td>$i$</td></tr><tr><td>$j\gt i$</td><td>$j+j$</td><td>$2j$</td></tr></table>`,
            say: "Với cột j nhỏ hơn i: trừ j cộng j bằng không. Với cột i, tức đúng vị trí đường chéo: không cộng i bằng i. Với cột j lớn hơn i: j cộng j bằng hai j. Vậy dòng i mới có các số không ở bên trái, sau đó là số i đúng trên đường chéo, rồi đến các số hai j ở bên phải. Em nhớ: ô đường chéo mới bằng i, không phải hai i, vì ô đó trước đây là không." },
          { html: R`$$D_n=\begin{vmatrix}1&2&3&\cdots&n\\0&2&6&\cdots&2n\\0&0&3&\cdots&2n\\\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&\cdots&n\end{vmatrix}$$<div class="callout">Tam giác <b>trên</b>, đường chéo $1,2,3,\dots,n$.</div>`,
            say: "Ma trận mới có dạng sau. Dòng một giữ nguyên: một, hai, ba, đến n. Dòng hai: không, hai, sáu, đến hai n. Dòng ba: không, không, ba, đến hai n. Cứ thế, dòng cuối là không, không, đến n. Đây là ma trận tam giác trên, đường chéo là một, hai, ba, đến n. Các phép cộng đều là cộng bội của dòng một vào dòng khác nên định thức không đổi." },
          { html: R`$$D_n=1\cdot2\cdot3\cdots n=n!$$<div class="box sum"><span class="lbl">Đáp số</span>$D_n=n!$ — khớp với $D_4=24$.</div>`,
            say: "Theo ví dụ một chấm năm b, định thức của ma trận tam giác bằng tích đường chéo: một nhân hai nhân ba, cứ thế đến n, bằng n giai thừa. Vậy định thức đã cho bằng n giai thừa. Kiểm tra lại với n bằng bốn: bốn giai thừa bằng hai mươi bốn, trùng với kết quả cụ thể ở trên. Cách một mất khoảng ba phút, và là cách đúng ý đề bài." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đưa thừa số j ra khỏi cột j", title: "Làm gọn số liệu trước khi khử (≈ 2 phút)", scenes: [
        { title: "Đưa thừa số ra khỏi từng cột", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Nhìn cột $j$: mọi phần tử đều chia hết cho $j$. Đưa $j$ ra khỏi cột $j$ (với $j=1,\dots,n$) rồi tính định thức còn lại.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này. Nhận xét: ở cột j, mọi phần tử chỉ là j, trừ j hoặc không, nên đều chia hết cho j. Hãy đưa thừa số j ra khỏi cột j, lần lượt cho j bằng một, hai, đến n. Phần còn lại là một định thức chỉ gồm các số một, không và trừ một. Em hãy thử tính định thức đó.", wait: 90 },
          { html: R`<div class="callout">Cột 1: $(1,-1,-1,-1)$ → thừa số $1$. Cột 2: $(2,0,-2,-2)$ → thừa số $2$. Cột 3: $(3,3,0,-3)$ → $3$. Cột 4: $(4,4,4,0)$ → $4$.</div><div class="box thm"><span class="lbl">(D2) với $n=4$</span>$D_4=(1\cdot2\cdot3\cdot4)\cdot\det F$</div>`,
            say: "Làm với n bằng bốn để dễ hình dung. Cột một là một, trừ một, trừ một, trừ một, thừa số chung là một. Cột hai là hai, không, trừ hai, trừ hai, thừa số chung là hai. Cột ba là ba, ba, không, trừ ba, thừa số chung là ba. Cột bốn là bốn, bốn, bốn, không, thừa số chung là bốn. Dùng D hai bốn lần, ta được bốn giai thừa nhân với định thức của ma trận F còn lại." },
          { html: R`$$F=\begin{pmatrix}1&1&1&1\\-1&0&1&1\\-1&-1&0&1\\-1&-1&-1&0\end{pmatrix}$$<div class="callout">Dòng 1: toàn $1$. Dòng $i\ge2$: $-1$ bên trái, $0$ ở $(i,i)$, $1$ bên phải.</div>`,
            say: "Ma trận F nhận được bằng cách chia mỗi cột j cho j. Dòng một toàn số một. Dòng hai là trừ một, không, một, một. Dòng ba là trừ một, trừ một, không, một. Dòng bốn là trừ một, trừ một, trừ một, không. Bây giờ số liệu chỉ còn là một, không và trừ một nên tính rất nhẹ, và vẫn giữ nguyên cấu trúc: dòng một bù phần âm của các dòng dưới." },
          { html: R`<div class="step"><b class="n">B3</b><span>$D_i\to D_i+D_1$ ($i\ge2$) cho $F$:</span></div>$$\det F=\begin{vmatrix}1&1&1&1\\0&1&2&2\\0&0&1&2\\0&0&0&1\end{vmatrix}=1$$`,
            say: "Cộng dòng một vào ba dòng còn lại. Dòng hai: trừ một cộng một bằng không, không cộng một bằng một, một cộng một bằng hai, một cộng một bằng hai. Dòng ba: không, không, một, hai. Dòng bốn: không, không, không, một. Ma trận tam giác trên, đường chéo toàn số một, nên định thức của F bằng một nhân một nhân một nhân một, bằng một." },
          { html: R`<div class="step"><b class="n">B4</b><span>Tổng quát: dòng $i$ của $F$ sau khi cộng $D_1$</span></div><table class="mini"><tr><td><b>Cột</b></td><td><b>Cộng</b></td><td><b>Mới</b></td></tr><tr><td>$j\lt i$</td><td>$-1+1$</td><td>$0$</td></tr><tr><td>$j=i$</td><td>$0+1$</td><td>$1$</td></tr><tr><td>$j\gt i$</td><td>$1+1$</td><td>$2$</td></tr></table>`,
            say: "Làm tổng quát. Trong F, dòng i có trừ một ở bên trái đường chéo, không ở đường chéo, một ở bên phải. Cộng dòng một, toàn số một: bên trái được trừ một cộng một bằng không. Đường chéo được không cộng một bằng một. Bên phải được một cộng một bằng hai. Vậy F biến thành ma trận tam giác trên, đường chéo toàn số một, và định thức của F bằng một." },
          { html: R`$$D_n=n!\cdot\det F=n!\cdot1=n!$$<div class="box sum"><span class="lbl">Đáp số</span>$D_n=n!$, giống Cách 1.</div>`,
            say: "Ghép lại: định thức đã cho bằng n giai thừa nhân định thức của F, tức n giai thừa nhân một, bằng n giai thừa. Cách hai ra cùng đáp số với cách một. Ưu điểm: các số trong khi khử chỉ là không, một, hai, rất dễ nhẩm. Nhược điểm: phải nhận ra thừa số chung của từng cột. Cách này mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Thử n = 2, 3 để đoán và kiểm", title: "Chỉ để kiểm tra, không phải chứng minh (≈ 1 phút)", scenes: [
        { title: "Tính trực tiếp n = 1, 2, 3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $D_1$, $D_2$, $D_3$ (Sarrus cho cấp 3) rồi so với $n!$.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này: tính định thức khi n bằng một, hai và ba, dùng công thức cấp hai và quy tắc Sarrus cho cấp ba, rồi so sánh với n giai thừa. Chú ý trước: cách này cho em một dự đoán, chứ chưa phải chứng minh.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$n=1$: $D_1=|1|=1=1!$</span></div><div class="step"><b class="n">B2</b><span>$n=2$:</span></div>$$D_2=\begin{vmatrix}1&2\\-1&0\end{vmatrix}=1\cdot0-2\cdot(-1)=2=2!$$`,
            say: "Khi n bằng một, định thức chỉ có một phần tử là một, bằng một giai thừa. Khi n bằng hai, ma trận là một, hai, trừ một, không. Dùng công thức a d trừ b c: một nhân không, trừ hai nhân trừ một. Không cộng hai bằng hai, đúng bằng hai giai thừa." },
          { html: R`$$D_3=\begin{vmatrix}1&2&3\\-1&0&3\\-1&-2&0\end{vmatrix}$$<div class="callout">Xuôi: $1\cdot0\cdot0+2\cdot3\cdot(-1)+3\cdot(-1)\cdot(-2)=0-6+6=0$.<br>Ngược: $3\cdot0\cdot(-1)+1\cdot3\cdot(-2)+2\cdot(-1)\cdot0=0-6+0=-6$.</div>`,
            say: "Khi n bằng ba, dùng Sarrus. Ba tích đường chéo xuôi: một nhân không nhân không bằng không; hai nhân ba nhân trừ một bằng trừ sáu; ba nhân trừ một nhân trừ hai bằng sáu. Tổng bằng không. Ba tích đường chéo ngược: ba nhân không nhân trừ một bằng không; một nhân ba nhân trừ hai bằng trừ sáu; hai nhân trừ một nhân không bằng không. Tổng bằng trừ sáu." },
          { html: R`$$D_3=0-(-6)=6=3!$$<div class="box sum"><span class="lbl">Dự đoán</span>$D_1,D_2,D_3=1,2,6$ ⇒ đoán $D_n=n!$. Cùng với $D_4=24$ ở Cách 1.</div><div class="box warn"><span class="lbl">Lưu ý</span>Thử vài giá trị chỉ <b>kiểm tra</b>, không thay được chứng minh cho mọi $n$.</div>`,
            say: "Định thức bằng tổng xuôi trừ tổng ngược: không trừ trừ sáu, bằng sáu, đúng bằng ba giai thừa. Ba giá trị một, hai, sáu cho ta dự đoán n giai thừa, và nếu thêm giá trị hai mươi bốn ở n bằng bốn thì rất đáng tin. Nhưng em nhớ: trên giấy thi, thử vài giá trị không thay được chứng minh. Ta dùng cách ba để kiểm tra đáp số trong chừng một phút sau khi đã làm cách một hoặc cách hai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Cộng $D_1$ vào mọi dòng</td><td>Ch. V §3.1</td><td>≈ 3 phút</td><td>luôn dùng được, đúng ý đề</td></tr><tr><td>2. Đưa $j$ ra khỏi cột $j$</td><td>Ch. V §2.2</td><td>≈ 2 phút</td><td>cột $j$ chia hết cho $j$</td></tr><tr><td>3. Thử $n=2,3$</td><td>Ch. V 1.5a</td><td>≈ 1 phút</td><td>chỉ để kiểm</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng mục ba chấm một của chương năm, khoảng ba phút, luôn dùng được và đúng ý đề bài yêu cầu biến đổi về tam giác. Cách hai dùng tính chất D hai, khoảng hai phút, hợp khi các phần tử của cột j chia hết cho j, vì số liệu gọn hơn. Cách ba khoảng một phút, chỉ để kiểm tra đáp số chứ không phải chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> (đúng ý đề “biến đổi về tam giác”). Cách 2 làm số gọn hơn. <b>Luôn</b> dành 1 phút thử $n=2,3$ (Cách 3) để chắc đáp số.</div>`,
            say: "Cho bài này, thầy khuyên làm cách một: chỉ một phép biến đổi lặp lại, đúng yêu cầu đề bài, và trình bày được cho n tổng quát. Nếu muốn các con số nhẹ nhàng hơn, em dùng thêm mẹo của cách hai. Sau khi làm xong, hãy luôn dành chừng một phút thử n bằng hai và n bằng ba, như cách ba, để chắc chắn đáp số n giai thừa không bị sai." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung khi gặp bài tương tự</span>① Cấp $n$ có dòng 1 “bù” phần âm của các dòng dưới ⇒ <b>cộng dòng 1 vào các dòng khác</b>.<br>② Mỗi cột có thừa số chung ⇒ đưa ra trước.<br>③ Xong thì thử $n=2,3$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: nếu một dòng có các số đối của phần âm ở các dòng khác, hãy cộng dòng đó vào các dòng còn lại để triệt tiêu. Hai: nếu mỗi cột có thừa số chung, đưa chúng ra ngoài trước cho số liệu gọn. Ba: sau cùng thử với n nhỏ để kiểm tra. Thứ tự này tiết kiệm thời gian và hạn chế sai sót khi làm bài thi." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Chọn dòng có thể “bù” phần âm của các dòng khác: ở đây dòng 1 có $+j$ <b>đúng chỗ</b> các dòng dưới có $-j$.</div>`,
            say: "Mẹo thứ nhất, nhìn nhanh. Khi định thức cấp n có cấu trúc đều đặn, em hãy tìm xem có dòng nào bù được phần âm của các dòng khác. Ở bài này, dòng một có cộng j đúng ở cột mà các dòng dưới có trừ j. Chỉ cần nhận ra điều này trong năm giây là em đã biết ngay phải cộng dòng một vào các dòng dưới, thay vì khử Gauss từng bước mất thời gian." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>$n=2$: $\begin{vmatrix}1&2\\-1&0\end{vmatrix}=2=2!$ ✔<br>Tam giác hóa đúng thì <b>đường chéo mới</b> phải là $1,2,\dots,n$ — kiểm nhanh ô $(i,i)$.</div>`,
            say: "Mẹo thứ hai, thử lại trong mười giây. Thay n bằng hai: định thức một, hai, trừ một, không bằng hai, đúng bằng hai giai thừa. Ngoài ra, nếu em tam giác hóa đúng thì ô đường chéo mới là một, hai, ba, đến n. Em chỉ cần liếc ô i i của dòng mới: không cộng i phải bằng i. Nếu thấy ô khác với i thì chắc chắn có sai sót trong bước cộng." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — đường chéo mới</span>Ô $(i,i)$ ban đầu là $0$ ⇒ sau khi cộng là $0+i=i$, <b>không phải</b> $2i$. Hệ số $2j$ chỉ ở bên <b>phải</b> đường chéo.</div>`,
            say: "Bẫy thứ nhất: nhầm đường chéo mới. Ô i i ban đầu bằng không, cộng với phần tử của dòng một cũng ở cột i, tức là i, nên được i. Nhiều bạn viết hai i vì thấy các số bên phải đều nhân đôi. Nếu em viết đường chéo là một, hai i thì tích đường chéo sai ngay. Chỉ những ô bên phải đường chéo mới được nhân đôi thành hai j, mà các ô đó không ảnh hưởng đến định thức." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — đừng đổi dòng trụ khi đang cộng</span>Cộng $D_1$ vào $D_i$ thì <b>giữ nguyên</b> $D_1$; không cộng ngược $D_i$ vào $D_1$. Nếu <b>nhân</b> một dòng với $k$ thì phải chia lại $k$ ở ngoài.</div>`,
            say: "Bẫy thứ hai. Khi cộng dòng một vào dòng i, ta giữ nguyên dòng một và chỉ thay dòng i. Nếu em cộng nhầm theo chiều ngược lại hoặc thay đổi dòng một giữa chừng, các dòng sau sẽ cộng sai số. Ngoài ra, nếu em nhân một dòng với số k thì định thức bị nhân k, và em phải chia lại k ở ngoài. Phép cộng bội dòng khác thì không làm đổi định thức." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — tam giác nào?</span>Tích đường chéo chỉ dùng được khi <b>toàn bộ</b> một phía của đường chéo bằng 0. Ở đây phía <b>dưới</b> đã bằng 0: tam giác trên. Chưa sạch hết thì chưa được kết luận.</div>`,
            say: "Bẫy thứ ba. Công thức tích đường chéo chỉ dùng được khi toàn bộ các phần tử ở một phía của đường chéo đều bằng không. Ở bài này, sau khi cộng, mọi phần tử dưới đường chéo đều bằng không, nên ta có tam giác trên. Nếu em mới khử được một vài cột mà vẫn còn số khác không dưới đường chéo, chưa thể viết tích đường chéo ngay. Hãy kiểm tra từng dòng một trước khi kết luận." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$D_n=n!$$</div><div class="callout">Cộng $D_1$ vào mọi dòng ⇒ tam giác trên, đường chéo $1,2,\dots,n$.</div>`,
            say: "Tóm tắt dạng sáu. Đáp số của ví dụ mẫu: định thức bằng n giai thừa. Cách làm: cộng dòng một vào mọi dòng còn lại, được ma trận tam giác trên với đường chéo là một, hai, ba, đến n, rồi lấy tích đường chéo. Phép cộng bội của dòng khác vào một dòng thì không làm đổi định thức, nên ta không phải sửa dấu hay chia lại gì." },
          { html: R`<div class="callout">🎯 Đề thi: (1) tìm dòng/cột “bù” phần âm ⇒ cộng vào các dòng khác; (2) cột có thừa số chung ⇒ đưa ra trước; (3) kết luận $\det=(-1)^p\times$ tích đường chéo; (4) thử $n=2,3$ để kiểm.</div>`,
            say: "Chiến lược thi. Một: tìm dòng hoặc cột có thể bù phần âm của các dòng khác, rồi cộng vào chúng. Hai: nếu mỗi cột có thừa số chung thì đưa ra trước. Ba: khi được tam giác, định thức bằng tích đường chéo, nhân với trừ một mũ số lần đổi chỗ nếu có. Bốn: kiểm tra bằng n bằng hai hoặc ba. Video tiếp theo là bài bảy, định thức cấp n bằng cách phân tích thành tổng." }
        ]}
      ]}
    ]
  };
})();
