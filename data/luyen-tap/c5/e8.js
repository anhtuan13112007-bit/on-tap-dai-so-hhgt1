/* Video giải bài — Chương 5, e8: Bài 8 — Giáo trình (hai định thức cấp n: n! và x^n(a_0+...+a_n)) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e8"] = {
    id: "g-e8", title: "Bài 8 — Tính hai định thức cấp n bằng cách biến đổi về dạng tam giác", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 8 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài — định thức 1</span>Tính các định thức sau sau khi biến đổi về dạng tam giác: $$\begin{vmatrix}1&2&3&\cdots&n\\-1&0&3&\cdots&n\\-1&-2&0&\cdots&n\\\vdots&\vdots&\vdots&&\vdots\\-1&-2&-3&\cdots&0\end{vmatrix}$$</div>`,
            say: "Chào em. Đây là video giải bài tám trong giáo trình chương năm. Đề cho hai định thức cấp n và yêu cầu tính chúng sau khi biến đổi về dạng tam giác. Định thức thứ nhất, em đang thấy trên màn hình: dòng một là một, hai, ba, đến n; các dòng dưới có số âm ở bên trái đường chéo, số không ở đường chéo, và số dương ở bên phải đường chéo." },
          { html: R`<div class="box q"><span class="lbl">Đề bài — định thức 2 (cấp $n+1$)</span>$$\begin{vmatrix}a_0&a_1&a_2&\cdots&a_n\\-x&x&0&\cdots&0\\0&-x&x&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\0&0&0&\cdots&x\end{vmatrix}$$</div>`,
            say: "Định thức thứ hai có dòng một là a không, a một, đến a n. Từ dòng hai trở xuống, mỗi dòng chỉ có hai phần tử khác không là trừ x và x, nằm kề nhau, trừ x ở cột bên trái, x ở cột bên phải. Chú ý: định thức này có a không đến a n, tức n cộng một số hạng, nên là định thức cấp n cộng một, không phải cấp n." },
          { html: R`<div class="chips"><span class="chip c1">ĐT 1: cấp $n$, đáp số mong đợi $n!$</span><span class="chip c2">ĐT 2: cấp $n+1$, mỗi dòng $i\ge2$ có tổng $-x+x=0$</span><span class="chip c3">Đề: “biến đổi về dạng tam giác”</span></div>`,
            say: "Thầy gạch chân ba điều. Một: định thức thứ nhất cấp n. Hai: định thức thứ hai cấp n cộng một, và mỗi dòng từ dòng hai trở xuống có tổng các phần tử bằng không, vì trừ x cộng x bằng không. Chi tiết này sẽ cho ta cách giải nhanh nhất. Ba: đề yêu cầu biến đổi về dạng tam giác. Ở bài này em sẽ gặp tổng cộng năm cách cho hai định thức." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Hai định thức, năm cách", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 6 và Dạng 8</span><b>Dạng 6:</b> tam giác hóa bằng biến đổi sơ cấp (mục 3.1).<br><b>Dạng 8:</b> định thức cấp $n$ — cộng mọi cột vào một cột, truy hồi.<br>ĐT 1 thuộc Dạng 6, ĐT 2 thuộc Dạng 8.</div>`,
            say: "Nhận diện. Định thức thứ nhất thuộc dạng sáu: tam giác hóa bằng biến đổi sơ cấp, và chính là ví dụ mẫu của dạng sáu. Định thức thứ hai thuộc dạng tám, định thức cấp n, với mẹo cộng mọi cột vào một cột và mẹo truy hồi. Cả hai đều chỉ dùng kiến thức chương năm: mục hai chấm hai về tính chất, mục ba chấm một về biến đổi sơ cấp, và mục ba chấm hai về khai triển." },
          { html: R`<div class="chips"><span class="chip c1">ĐT 1 — Cách 1: cộng dòng 1 vào mọi dòng</span><span class="chip c2">ĐT 1 — Cách 2: đưa $j$ ra khỏi cột $j$</span><span class="chip c3">ĐT 2 — Cách 3: cộng dồn cột từ phải sang trái (gợi ý của đề)</span><span class="chip c4">ĐT 2 — Cách 4: cộng mọi cột vào cột 1</span><span class="chip c5">ĐT 2 — Cách 5: khai triển cột 1, truy hồi</span></div>`,
            say: "Tổng cộng có năm cách. Định thức một: cách một, cộng dòng một vào mọi dòng khác; cách hai, đưa thừa số j ra khỏi cột j rồi mới cộng dòng. Định thức hai: cách ba, cộng dồn cột từ phải sang trái, đó là gợi ý của đề; cách bốn, cộng mọi cột vào cột một, rất nhanh; cách năm, khai triển theo cột một rồi lập công thức truy hồi. Thầy sẽ giải đủ cả năm cách để em thấy rõ cách nào tiết kiệm thời gian." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận dạng</span>ĐT 1: dòng 1 có $+j$ <b>đúng chỗ</b> các dòng dưới có $-j$.<br>ĐT 2: mọi dòng trừ dòng đầu có <b>tổng bằng 0</b> ($-x+x$).</div>`,
            say: "Dấu hiệu nhận dạng. Với định thức một: dòng một có cộng j đúng ở cột mà các dòng dưới có trừ j, nên cộng dòng một vào các dòng dưới thì phần âm triệt tiêu. Với định thức hai: mọi dòng, trừ dòng đầu tiên, đều có tổng bằng không. Điều đó cho thấy nếu cộng tất cả các cột vào cột một thì cột một chỉ còn một phần tử khác không ở dòng đầu. Em nhớ hai dấu hiệu này." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho năm cách", scenes: [
        { title: "Biến đổi sơ cấp, tam giác, khai triển", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.2 — Hệ quả 3, (D2) và §3.1</span>• Cộng bội dòng (cột) khác vào một dòng (cột): $\det$ <b>không đổi</b>.<br>• Cột có thừa số chung $\alpha$: đưa $\alpha$ ra ngoài (D2).<br>• Ma trận <b>tam giác</b>: $\det=$ tích đường chéo (ví dụ 1.5b).</div>`,
            say: "Lý thuyết thứ nhất, chương năm. Hệ quả ba của mục hai chấm hai: cộng vào một dòng hoặc một cột một bội của dòng hoặc cột khác thì định thức không đổi. Tính chất D hai: nếu một cột có thừa số chung thì đưa thừa số ra ngoài. Mục ba chấm một và ví dụ một chấm năm b: định thức của ma trận tam giác bằng tích các phần tử đường chéo. Ba kiến thức này đủ cho cách một, hai, ba." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §3.2 — khai triển theo cột $j$</span>$$\det A=\sum_{i}(-1)^{i+j}a_{ij}\det A_{ij}$$ $A_{ij}$ là ma trận bỏ dòng $i$, cột $j$. Dấu bàn cờ: ô $(1,1)$ dấu $+$, ô $(2,1)$ dấu $-$.</div>`,
            say: "Lý thuyết thứ hai, mục ba chấm hai: khai triển theo cột j. Định thức bằng tổng, theo i, của trừ một mũ i cộng j, nhân phần tử a i j, nhân định thức con bỏ dòng i cột j. Dấu theo bàn cờ: ô một một mang dấu cộng, ô hai một mang dấu trừ. Nếu cột chỉ có một phần tử khác không thì khai triển chỉ còn một số hạng. Đây là lý thuyết dùng cho cách bốn và cách năm." },
          { html: R`<div class="box def"><span class="lbl">Quy nạp (cho Cách 5)</span>Để chứng minh một công thức $P(k)$ với mọi $k\ge0$: kiểm tra $P(0)$, rồi chứng minh $P(k-1)\Rightarrow P(k)$.</div>`,
            say: "Lý thuyết thứ ba, cho cách năm, là phương pháp quy nạp. Để chứng minh một công thức đúng với mọi k từ không trở đi, ta kiểm tra công thức đúng với k bằng không, rồi chứng minh nếu công thức đúng với k trừ một thì cũng đúng với k. Cách năm sẽ biến định thức cấp lớn thành định thức cấp nhỏ hơn một bậc, nên rất hợp với quy nạp." }
        ]}
      ]},

      /* ================= ĐT1 — CÁCH 1 ================= */
      { sec: "Định thức 1 — Cách 1: cộng dòng 1 vào mọi dòng", title: "Tam giác hóa trực tiếp (≈ 3 phút)", scenes: [
        { title: "Minh họa n = 3, rồi tổng quát", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=3$: cộng $D_1$ vào $D_2$ và $D_3$, tính $\det$. Rồi làm cho $n$ tổng quát.</div>`,
            say: "Định thức thứ nhất, cách một. Em hãy dừng video và thử làm theo cách này. Làm với n bằng ba trước: cộng dòng một vào dòng hai và dòng ba rồi tính định thức. Sau đó thử làm cho n tổng quát: dòng i từ hai trở đi sẽ trở thành gì sau khi cộng dòng một?", wait: 60 },
          { html: R`$$\begin{vmatrix}1&2&3\\-1&0&3\\-1&-2&0\end{vmatrix}\xrightarrow{\ D_2+D_1,\ D_3+D_1\ }\begin{vmatrix}1&2&3\\0&2&6\\0&0&3\end{vmatrix}=1\cdot2\cdot3=6$$`,
            say: "Với n bằng ba. Dòng hai cộng dòng một: trừ một cộng một bằng không, không cộng hai bằng hai, ba cộng ba bằng sáu. Dòng hai mới là không, hai, sáu. Dòng ba cộng dòng một: trừ một cộng một bằng không, trừ hai cộng hai bằng không, không cộng ba bằng ba. Dòng ba mới là không, không, ba. Tam giác trên, đường chéo một, hai, ba, tích bằng sáu, đúng bằng ba giai thừa." },
          { html: R`<table class="mini"><tr><td><b>Dòng $i\ge2$, cột</b></td><td><b>Cộng $D_1$</b></td><td><b>Mới</b></td></tr><tr><td>$j\lt i$</td><td>$-j+j$</td><td>$0$</td></tr><tr><td>$j=i$</td><td>$0+i$</td><td>$i$</td></tr><tr><td>$j\gt i$</td><td>$j+j$</td><td>$2j$</td></tr></table>`,
            say: "Tổng quát, dòng i từ hai trở đi. Ở cột j nhỏ hơn i: trừ j cộng j bằng không. Ở cột i: không cộng i bằng i. Ở cột j lớn hơn i: j cộng j bằng hai j. Vậy dòng i mới có số không ở bên trái, đúng số i ở đường chéo, và các số hai j ở bên phải. Em chú ý, ô đường chéo là i chứ không phải hai i." },
          { html: R`$$\begin{vmatrix}1&2&3&\cdots&n\\0&2&6&\cdots&2n\\0&0&3&\cdots&2n\\\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&\cdots&n\end{vmatrix}=1\cdot2\cdot3\cdots n=n!$$<div class="box sum"><span class="lbl">Đáp số ĐT 1</span>$n!$</div>`,
            say: "Ma trận mới là tam giác trên, mọi phần tử dưới đường chéo bằng không, đường chéo là một, hai, ba, đến n. Các phép cộng bội của dòng một vào dòng khác không làm đổi định thức. Theo ví dụ một chấm năm b, định thức bằng tích đường chéo, tức n giai thừa. Định thức thứ nhất bằng n giai thừa. Cách một mất khoảng ba phút, đúng ý đề bài." }
        ]}
      ]},

      /* ================= ĐT1 — CÁCH 2 ================= */
      { sec: "Định thức 1 — Cách 2: đưa j ra khỏi cột j", title: "Làm gọn số liệu trước (≈ 2 phút)", scenes: [
        { title: "Đưa thừa số ra rồi cộng dòng 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đưa $j$ ra khỏi cột $j$, rồi cộng dòng 1 vào các dòng còn lại để tính định thức mới.</div>`,
            say: "Cách hai cho định thức một. Em hãy dừng video và thử làm theo cách này: đưa thừa số j ra khỏi cột j, lần lượt cho mọi j, rồi cộng dòng một vào các dòng còn lại để tính định thức mới. Thử với n bằng ba trước.", wait: 60 },
          { html: R`$$\begin{vmatrix}1&2&3\\-1&0&3\\-1&-2&0\end{vmatrix}=(1\cdot2\cdot3)\begin{vmatrix}1&1&1\\-1&0&1\\-1&-1&0\end{vmatrix}$$<div class="callout">Cột 1 chia $1$; cột 2 $(2,0,-2)$ chia $2$; cột 3 $(3,3,0)$ chia $3$.</div>`,
            say: "Với n bằng ba. Cột một là một, trừ một, trừ một, thừa số chung một. Cột hai là hai, không, trừ hai, thừa số chung hai. Cột ba là ba, ba, không, thừa số chung ba. Dùng D hai ba lần, ta được một nhân hai nhân ba, bằng sáu, nhân định thức còn lại có các phần tử chỉ là một, không và trừ một. Chia từng cột cho thừa số, ta được ma trận như trên." },
          { html: R`$$\begin{vmatrix}1&1&1\\-1&0&1\\-1&-1&0\end{vmatrix}\xrightarrow{\ D_i+D_1\ }\begin{vmatrix}1&1&1\\0&1&2\\0&0&1\end{vmatrix}=1$$`,
            say: "Cộng dòng một vào dòng hai và dòng ba. Dòng hai: trừ một cộng một bằng không, không cộng một bằng một, một cộng một bằng hai. Dòng ba: trừ một cộng một bằng không, trừ một cộng một bằng không, không cộng một bằng một. Tam giác trên với đường chéo toàn số một, định thức bằng một. Tổng quát cũng vậy: ô đường chéo mới là không cộng một bằng một, nên định thức của ma trận này luôn bằng một." },
          { html: R`$$\det=n!\cdot1=n!$$<div class="callout">Khớp Cách 1. Cách 2 gọn hơn vì các số chỉ là $0,1,2$.</div>`,
            say: "Ghép lại: định thức đã cho bằng n giai thừa nhân một, bằng n giai thừa. Hai cách cho cùng đáp số. Cách hai gọn hơn vì khi cộng dòng các con số chỉ là không, một, hai, nhưng phải để ý ra thừa số chung của từng cột. Cách này mất khoảng hai phút." }
        ]}
      ]},

      /* ================= ĐT2 — CÁCH 3 ================= */
      { sec: "Định thức 2 — Cách 3: cộng dồn cột từ phải sang trái", title: "Gợi ý của đề — minh họa n = 3 (≈ 4 phút)", scenes: [
        { title: "Làm quen với n = 3 (ma trận 4×4)", kind: "practice", steps: [
          { html: R`$$\begin{vmatrix}a_0&a_1&a_2&a_3\\-x&x&0&0\\0&-x&x&0\\0&0&-x&x\end{vmatrix}$$<div class="callout">$n=3$ ⇒ cấp $n+1=4$. Đáp số mong đợi: $x^3(a_0+a_1+a_2+a_3)$.</div>`,
            say: "Trước khi làm tổng quát, ta xét n bằng ba. Định thức hai khi đó có cấp bốn. Dòng một là a không, a một, a hai, a ba. Dòng hai là trừ x, x, không, không. Dòng ba là không, trừ x, x, không. Dòng bốn là không, không, trừ x, x. Chú ý số x có ba lần ở đường chéo từ dòng hai trở đi, nên ta mong đợi đáp số có thừa số x mũ ba." },
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Làm theo gợi ý của đề: $C_3\to C_3+C_4$, rồi $C_2\to C_2+C_3$ (cột mới), rồi $C_1\to C_1+C_2$ (cột mới). Viết ma trận cuối cùng.</div>`,
            say: "Cách ba, gợi ý của đề. Em hãy dừng video và thử làm theo cách này: cộng cột bốn vào cột ba; rồi cộng cột ba vừa nhận được vào cột hai; rồi cộng cột hai vừa nhận được vào cột một. Cứ đi từ phải sang trái và dùng cột mới ở mỗi bước. Viết ma trận cuối cùng, xem có phải ma trận tam giác không.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_3\to C_3+C_4$</span></div>$$\begin{vmatrix}a_0&a_1&a_2+a_3&a_3\\-x&x&0&0\\0&-x&x&0\\0&0&0&x\end{vmatrix}$$`,
            say: "Bước một: cột ba cộng cột bốn. Dòng một: a hai cộng a ba. Dòng hai: không cộng không bằng không. Dòng ba: x cộng không bằng x. Dòng bốn: trừ x cộng x bằng không. Cột ba mới là a hai cộng a ba, không, x, không. Số không đã xuất hiện ở dòng bốn, cột ba." },
          { html: R`<div class="step"><b class="n">B2</b><span>$C_2\to C_2+C_3$ (cột ba <b>mới</b>)</span></div>$$\begin{vmatrix}a_0&a_1+a_2+a_3&a_2+a_3&a_3\\-x&x&0&0\\0&0&x&0\\0&0&0&x\end{vmatrix}$$`,
            say: "Bước hai: cột hai cộng cột ba mới. Dòng một: a một cộng a hai cộng a ba. Dòng hai: x cộng không bằng x. Dòng ba: trừ x cộng x bằng không. Dòng bốn: không cộng không bằng không. Cột hai mới là a một cộng a hai cộng a ba, x, không, không. Em thấy ta khử được số trừ x ở dòng ba." },
          { html: R`<div class="step"><b class="n">B3</b><span>$C_1\to C_1+C_2$ (cột hai <b>mới</b>)</span></div>$$\begin{vmatrix}a_0+a_1+a_2+a_3&a_1+a_2+a_3&a_2+a_3&a_3\\0&x&0&0\\0&0&x&0\\0&0&0&x\end{vmatrix}$$`,
            say: "Bước ba: cột một cộng cột hai mới. Dòng một: a không cộng a một cộng a hai cộng a ba. Dòng hai: trừ x cộng x bằng không. Dòng ba: không cộng không bằng không. Dòng bốn: không. Ma trận cuối cùng là tam giác trên: dưới đường chéo toàn số không. Đường chéo là tổng a không đến a ba, rồi x, x, x. Định thức bằng x mũ ba nhân tổng a không đến a ba." },
          { html: R`<div class="callout">Tổng quát: cột $j$ mới $=C_j+C_{j+1}+\cdots+C_{n+1}$. Dòng $i\ge2$ chỉ có $-x$ ở cột $i-1$ và $x$ ở cột $i$:<br>• $j\le i-1$: chứa cả hai ⇒ $0$ &nbsp; • $j=i$: chỉ chứa $x$ ⇒ $x$ &nbsp; • $j\gt i$: $0$.</div>`,
            say: "Tổng quát, sau các bước ta có cột j mới bằng cột j cộng cột j cộng một, đến cột n cộng một. Xét dòng i từ hai trở đi, chỉ có trừ x ở cột i trừ một và x ở cột i. Nếu j nhỏ hơn hoặc bằng i trừ một, tổng chứa cả trừ x lẫn x nên bằng không. Nếu j bằng i, tổng chỉ chứa x nên bằng x. Nếu j lớn hơn i, tổng bằng không." },
          { html: R`$$\det=(a_0+a_1+\cdots+a_n)\cdot\underbrace{x\cdots x}_{n\text{ lần}}=x^n(a_0+\cdots+a_n)$$<div class="box sum"><span class="lbl">Đáp số ĐT 2</span>$x^n(a_0+a_1+\cdots+a_n)$</div>`,
            say: "Ma trận mới là tam giác trên, đường chéo là tổng a không cộng đến a n, rồi n số x. Vậy định thức bằng x mũ n nhân tổng a không cộng đến a n. Cách ba chắc chắn, đúng ý đề, nhưng phải làm n bước cộng nối tiếp, mất khoảng bốn phút. Bây giờ ta xem cách bốn có nhanh hơn không." }
        ]}
      ]},

      /* ================= ĐT2 — CÁCH 4 ================= */
      { sec: "Định thức 2 — Cách 4: cộng mọi cột vào cột 1", title: "Cách tối ưu: một bước (≈ 1,5 phút)", scenes: [
        { title: "Một phép cộng cột rồi khai triển", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính tổng các phần tử của từng dòng. Cộng <b>mọi</b> cột vào cột 1 <b>một lần</b>, rồi khai triển theo cột 1 ($n=3$).</div>`,
            say: "Cách bốn, cách thầy cho là tối ưu. Em hãy dừng video và thử làm theo cách này: tính tổng các phần tử của từng dòng ở định thức cấp bốn; rồi cộng tất cả các cột vào cột một, chỉ một lần; sau đó khai triển theo cột một. Hãy xem cột một mới như thế nào.", wait: 90 },
          { html: R`<div class="callout">Dòng 1: $a_0+a_1+a_2+a_3$. Dòng 2: $-x+x+0+0=0$.<br>Dòng 3: $0-x+x+0=0$. Dòng 4: $0+0-x+x=0$.</div>`,
            say: "Tính tổng từng dòng. Dòng một: a không cộng a một cộng a hai cộng a ba, thật là tổng lớn. Dòng hai: trừ x cộng x cộng không cộng không bằng không. Dòng ba: không, trừ x, x, không, tổng bằng không. Dòng bốn: không, không, trừ x, x, tổng bằng không. Ba dòng cuối đều có tổng bằng không, đó là điều ta đã gạch chân từ đầu." },
          { html: R`<div class="step"><b class="n">B1</b><span>$C_1\to C_1+C_2+C_3+C_4$ (không đổi $\det$)</span></div>$$\begin{vmatrix}S&a_1&a_2&a_3\\0&x&0&0\\0&-x&x&0\\0&0&-x&x\end{vmatrix},\quad S=a_0+a_1+a_2+a_3$$`,
            say: "Cộng cả bốn cột vào cột một, một lần duy nhất. Cột một mới là tổng từng dòng: S, không, không, không, với S là a không cộng a một cộng a hai cộng a ba. Các cột hai, ba, bốn giữ nguyên. Phép này là cộng vào một cột các cột khác nên định thức không đổi. Bây giờ cột một chỉ có một phần tử khác không, nằm ở dòng một." },
          { html: R`$$\det=S\cdot(-1)^{1+1}\begin{vmatrix}x&0&0\\-x&x&0\\0&-x&x\end{vmatrix}=S\cdot x^3$$<div class="callout">Định thức con là tam giác dưới, đường chéo $x,x,x$.</div>`,
            say: "Bước hai, khai triển theo cột một. Chỉ còn số hạng của phần tử S ở ô một một, với dấu trừ một mũ hai bằng cộng. Định thức con bỏ dòng một cột một là ma trận ba nhân ba: x, không, không; trừ x, x, không; không, trừ x, x. Đây là tam giác dưới, tích đường chéo là x nhân x nhân x bằng x mũ ba. Vậy định thức bằng S nhân x mũ ba." },
          { html: R`$$\det=(a_0+\cdots+a_n)\cdot x^n\quad(\text{cấp }n+1)$$<div class="box sum"><span class="lbl">Tổng quát</span>Cột 1 mới $=(a_0+\cdots+a_n,0,\dots,0)$; định thức con cấp $n$ tam giác dưới, đường chéo $x$ ⇒ $x^n$.</div>`,
            say: "Tổng quát, cột một mới là tổng a không đến a n ở dòng một và n số không phía dưới. Khai triển theo cột một chỉ còn một số hạng. Định thức con bỏ dòng một cột một là ma trận cấp n, tam giác dưới với n phần tử x trên đường chéo, nên bằng x mũ n. Vậy định thức hai bằng x mũ n nhân tổng a không đến a n. Cách bốn chỉ mất khoảng một phút rưỡi, ngắn nhất trong ba cách." }
        ]}
      ]},

      /* ================= ĐT2 — CÁCH 5 ================= */
      { sec: "Định thức 2 — Cách 5: khai triển cột 1, truy hồi", title: "Quy nạp theo cấp (≈ 5 phút)", scenes: [
        { title: "Công thức truy hồi và quy nạp", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khai triển định thức cấp 4 ($n=3$) theo cột 1: có mấy số hạng? Hai định thức con là gì?</div>`,
            say: "Cách năm, truy hồi. Em hãy dừng video và thử làm theo cách này: khai triển định thức cấp bốn theo cột một. Cột một chỉ có hai phần tử khác không là a không ở dòng một và trừ x ở dòng hai, nên chỉ có hai số hạng. Hãy xem hai định thức con ấy trông như thế nào.", wait: 60 },
          { html: R`$$D=a_0\begin{vmatrix}x&0&0\\-x&x&0\\0&-x&x\end{vmatrix}+x\begin{vmatrix}a_1&a_2&a_3\\-x&x&0\\0&-x&x\end{vmatrix}$$<div class="callout">Số hạng thứ hai: $(-1)^{2+1}\cdot(-x)=+x$.</div>`,
            say: "Số hạng thứ nhất: a không nhân dấu cộng nhân định thức con bỏ dòng một cột một, là tam giác dưới, bằng x mũ ba. Số hạng thứ hai: phần tử trừ x ở ô hai một, dấu trừ một mũ ba, tức trừ, nên trừ nhân trừ x được cộng x, nhân định thức con bỏ dòng hai cột một. Định thức con này có dòng một là a một, a hai, a ba, rồi trừ x, x, không; không, trừ x, x. Nó có cùng dạng với định thức ban đầu nhưng nhỏ hơn một cấp." },
          { html: R`<div class="box def"><span class="lbl">Ký hiệu</span>$D_k(b_0,\dots,b_k)$ là định thức cấp $k+1$ cùng dạng. Khi đó $$D_k(b_0,\dots,b_k)=b_0x^k+x\,D_{k-1}(b_1,\dots,b_k),\quad D_0(b_0)=b_0.$$</div>`,
            say: "Ký hiệu D k của b không đến b k là định thức cấp k cộng một cùng dạng. Khai triển cột một cho công thức truy hồi: D k bằng b không nhân x mũ k, cộng x nhân D k trừ một của b một đến b k. Trường hợp nhỏ nhất, D không của b không là định thức cấp một, bằng đúng b không. Đây là công thức truy hồi, biến bài toán cấp k cộng một về cấp k." },
          { html: R`<div class="box thm"><span class="lbl">Quy nạp: $D_k=x^k(b_0+\cdots+b_k)$</span>• $k=0$: $D_0=b_0$ ✔.<br>• Giả sử đúng với $k-1$: $D_{k-1}(b_1,\dots,b_k)=x^{k-1}(b_1+\cdots+b_k)$.<br>• Khi đó $D_k=b_0x^k+x\cdot x^{k-1}(b_1+\cdots+b_k)$.</div>`,
            say: "Chứng minh quy nạp rằng D k bằng x mũ k nhân tổng b không đến b k. Với k bằng không: D không bằng b không, đúng. Giả sử đúng với k trừ một, tức D k trừ một của b một đến b k bằng x mũ k trừ một nhân tổng b một đến b k. Thế vào công thức truy hồi: D k bằng b không nhân x mũ k, cộng x nhân x mũ k trừ một nhân tổng b một đến b k." },
          { html: R`$$D_k=x^k\big(b_0+b_1+\cdots+b_k\big)$$<div class="callout">Với $b_i=a_i$, $k=n$: $\det=x^n(a_0+\cdots+a_n)$. Kiểm với $n=3$: $D_1(a_2,a_3)=x(a_2+a_3)$ ⇒ $D_2=x^2(a_1+a_2+a_3)$ ⇒ $D_3=x^3(a_0+\cdots+a_3)$ ✔</div>`,
            say: "Rút gọn: x nhân x mũ k trừ một bằng x mũ k, nên D k bằng x mũ k nhân tổng b không đến b k. Công thức đúng với k, hoàn tất bước quy nạp. Với b i bằng a i và k bằng n, định thức bằng x mũ n nhân tổng a không đến a n. Kiểm với n bằng ba: D một của a hai, a ba bằng x nhân tổng a hai cộng a ba; từ đó D hai, rồi D ba, đúng như trên. Cách năm đúng nhưng dài, khoảng năm phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>ĐT1 · 1. Cộng $D_1$</td><td>Ch. V §3.1</td><td>≈ 3 phút</td><td>luôn dùng được</td></tr><tr><td>ĐT1 · 2. Đưa $j$ ra</td><td>Ch. V §2.2</td><td>≈ 2 phút</td><td>số gọn hơn</td></tr><tr><td>ĐT2 · 3. Cộng dồn cột</td><td>Ch. V §3.1</td><td>≈ 4 phút</td><td>đề gợi ý</td></tr><tr><td>ĐT2 · 4. Cộng mọi cột</td><td>Ch. V §2.2, §3.2</td><td>≈ 1,5 phút</td><td>dòng tổng 0</td></tr><tr><td>ĐT2 · 5. Truy hồi</td><td>Ch. V §3.2</td><td>≈ 5 phút</td><td>kiểm / khi thiếu mẹo</td></tr></table>`,
            say: "Bảng so sánh. Với định thức một: cách một khoảng ba phút, cách hai khoảng hai phút nhưng cần nhìn ra thừa số chung. Với định thức hai: cách ba, gợi ý của đề, khoảng bốn phút; cách bốn, cộng mọi cột vào cột một, chỉ khoảng một phút rưỡi; cách năm, truy hồi, khoảng năm phút. Đều dùng mục hai chấm hai, ba chấm một và ba chấm hai của chương năm, không cần chương khác." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>ĐT 1: <b>Cách 1</b>. ĐT 2: <b>Cách 4</b> — thấy mọi dòng (trừ dòng đầu) có tổng $0$ thì cộng mọi cột vào cột 1, xong trong một bước. Đề ghi “biến đổi về tam giác” thì Cách 3 cũng ổn.</div>`,
            say: "Cho bài này. Định thức một: dùng cách một, nhanh và đúng ý đề. Định thức hai: dùng cách bốn, vì mọi dòng trừ dòng đầu đều có tổng bằng không, nên cộng mọi cột vào cột một là xong, rồi khai triển. Cách bốn kết thúc bằng khai triển; nếu em muốn bám sát đúng chữ biến đổi về dạng tam giác của đề thì cách ba cũng chấp nhận được, chỉ chậm hơn chút. Cách năm em để dành khi không thấy mẹo nào." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① <b>Dòng có tổng bằng 0</b> (hoặc các dòng cùng tổng) ⇒ cộng mọi cột vào một cột.<br>② Dòng 1 “bù” phần âm của các dòng dưới ⇒ cộng dòng 1 vào các dòng khác.<br>③ Cột có thừa số chung ⇒ đưa ra trước.<br>④ Không có mẹo ⇒ khai triển + truy hồi.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: các dòng có tổng bằng không hoặc cùng tổng, cộng mọi cột vào một cột. Hai: một dòng bù được phần âm của các dòng khác, cộng dòng đó vào các dòng còn lại. Ba: cột có thừa số chung thì đưa ra trước. Bốn: không có mẹo gì thì khai triển theo cột hoặc dòng đầu, lập công thức truy hồi và dùng quy nạp. Em đi theo thứ tự này sẽ chọn được cách nhanh nhất." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo nhìn nhanh</span>Dòng có <b>tổng bằng 0</b> (hoặc bằng nhau) ⇒ cộng mọi cột vào một cột.<br>Dòng 1 có $+j$ đúng chỗ dòng dưới có $-j$ ⇒ cộng dòng 1 vào các dòng dưới.</div>`,
            say: "Mẹo nhìn nhanh. Thứ nhất, nếu nhiều dòng của định thức có tổng bằng không hoặc bằng nhau, hãy cộng mọi cột vào một cột, cột đó sẽ chỉ còn ít phần tử khác không. Thứ hai, nếu một dòng có số đối của phần âm ở các dòng dưới, hãy cộng dòng đó vào các dòng dưới để phần âm triệt tiêu. Hai mẹo này giúp em giải mỗi định thức của bài chỉ trong một đến hai phút." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây</span>$n=1$: $\begin{vmatrix}a_0&a_1\\-x&x\end{vmatrix}=a_0x+a_1x=x(a_0+a_1)$ ✔<br>Cho $x=0$: dòng $2,\dots,n+1$ toàn $0$ ⇒ $\det=0$, khớp thừa số $x^n$ ✔</div>`,
            say: "Thử lại trong mười giây. Với n bằng một: định thức a không, a một, trừ x, x bằng a không nhân x trừ a một nhân trừ x, bằng a không x cộng a một x, tức x nhân tổng a không cộng a một, khớp. Thêm một cách nữa: cho x bằng không thì các dòng từ hai trở đi toàn số không, định thức bằng không, khớp với thừa số x mũ n. Còn với định thức một, thử n bằng hai ra hai, đúng hai giai thừa." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — số mũ của $x$</span>ĐT 2 có cấp $n+1$ nhưng chỉ có $n$ số $x$ trên đường chéo (dòng $2,\dots,n+1$) ⇒ $x^n$, <b>không phải</b> $x^{n+1}$.</div>`,
            say: "Bẫy thứ nhất: số mũ của x. Định thức hai có cấp n cộng một, nhưng dòng một là a không đến a n, chỉ các dòng từ hai đến n cộng một mới có x ở đường chéo. Tức là có n số x, nên kết quả là x mũ n, không phải x mũ n cộng một. Em chỉ cần nhớ kiểm với n bằng một: kết quả là x nhân tổng, số mũ của x là một, bằng n." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — Cách 3 phải dùng cột <b>mới</b></span>Ở mỗi bước cộng vào cột <b>vừa mới nhận được</b>: $C_{n-1}+C_n^{\text{mới}}$, ... Nếu cộng cột gốc thì không ra tam giác.</div>`,
            say: "Bẫy thứ hai, cho cách ba: phải cộng với cột mới. Bước thứ hai cộng cột ba vừa nhận được vào cột hai, chứ không phải cột ba ban đầu. Nếu cộng cột ba gốc vào cột hai, dòng ba có trừ x cộng x bằng không, nhưng dòng bốn vẫn còn trừ x ở cột hai, nên không ra ma trận tam giác. Hãy đi từ phải sang trái và luôn dùng cột mới." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — dấu khi khai triển (Cách 5) và tam giác</span>Ô $(2,1)=-x$ mang dấu $(-1)^{2+1}=-$ ⇒ số hạng $+x\cdot D$. Định thức con phải là tam giác thì mới lấy tích đường chéo.</div>`,
            say: "Bẫy thứ ba, về dấu. Khi khai triển theo cột một ở cách năm, phần tử trừ x ở dòng hai có dấu bàn cờ trừ một mũ hai cộng một, tức trừ. Trừ nhân trừ x được cộng x, nên số hạng là cộng x nhân định thức con. Nếu quên một trong hai dấu trừ, em sẽ ra a không trừ a một trừ đến a n nhân x mũ n, sai. Ngoài ra, chỉ khi định thức con là tam giác mới được lấy tích đường chéo." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>ĐT 1 $=n!$ &nbsp;·&nbsp; ĐT 2 $=x^n(a_0+a_1+\cdots+a_n)$</div><div class="callout">ĐT 1: $D_i+D_1$ ⇒ tam giác trên, đường chéo $1,\dots,n$. ĐT 2: $C_1+\cdots+C_{n+1}$ ⇒ cột 1 chỉ còn dòng 1, khai triển ⇒ $x^n$.</div>`,
            say: "Tóm tắt bài tám. Định thức một bằng n giai thừa: cộng dòng một vào mọi dòng khác, được tam giác trên có đường chéo một, hai, đến n. Định thức hai bằng x mũ n nhân tổng a không đến a n: cộng mọi cột vào cột một, cột một chỉ còn phần tử ở dòng một, khai triển được định thức tam giác dưới với n số x. Hai đáp số này em nên thuộc, vì chúng xuất hiện trong nhiều bài tương tự." },
          { html: R`<div class="callout">🎯 Đề thi: dòng 1 bù phần âm ⇒ cộng dòng 1; dòng tổng 0 ⇒ cộng mọi cột vào cột 1; kiểm bằng $n=1,2$ và $x=0$.</div>`,
            say: "Chiến lược thi. Nhìn dấu hiệu: một dòng bù phần âm thì cộng dòng đó vào các dòng khác; các dòng có tổng bằng không thì cộng mọi cột vào một cột rồi khai triển. Khi đề yêu cầu tam giác hóa, cách cộng dồn cột cũng được chấp nhận. Sau cùng, kiểm bằng n bằng một, hai, và x bằng không. Hẹn gặp em ở video tiếp theo của chương năm." }
        ]}
      ]}
    ]
  };
})();
