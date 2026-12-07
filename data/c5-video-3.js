/* =========================================================
   CHƯƠNG 5 — VIDEO BÀI GIẢNG 3: TÍNH ĐỊNH THỨC (mục 3.1 – 3.3)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[5];
  C.videos.push({
    id: "bg3", title: "3. Tính định thức — biến đổi sơ cấp, khai triển, Laplace", icon: "🪜",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Hai chiến lược tính định thức", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Mục 3. Tính định thức</h3><div class="two"><div class="box ex"><span class="lbl">3.1</span>Biến đổi sơ cấp → <b>tam giác</b></div><div class="box ex"><span class="lbl">3.2 – 3.3</span><b>Khai triển</b> theo dòng / cột / khối</div></div><div class="callout">🎯 Sau video này em tính được định thức cấp 4, 5 bằng tay, và các định thức cấp $n$ có cấu trúc.</div>`,
            say: "Chào em. Ở hai video trước, em đã có định nghĩa và các tính chất của định thức. Video hôm nay là mục ba, mục thực hành nhất của chương: tính định thức. Có hai chiến lược. Chiến lược thứ nhất, mục ba chấm một: dùng biến đổi sơ cấp đưa về ma trận tam giác. Chiến lược thứ hai, mục ba chấm hai và ba chấm ba: khai triển theo một dòng, một cột, hay tổng quát hơn theo nhiều dòng. Sau video này, em sẽ tính được định thức cấp bốn, cấp năm bằng tay, và cả các định thức cấp n có cấu trúc đặc biệt." }
        ]}
      ]},

      /* ================= 3.1 BIẾN ĐỔI SƠ CẤP ================= */
      { sec: "3.1", title: "Tính định thức bằng biến đổi sơ cấp", scenes: [
        { title: "Định nghĩa quá chậm", kind: "hook", steps: [
          { html: R`<h3>$n!$ tăng nhanh khủng khiếp</h3><table class="mini"><tr><th>$n$</th><th>3</th><th>5</th><th>10</th><th>20</th></tr><tr><td>$n!$</td><td>6</td><td>120</td><td>3 628 800</td><td>$\approx2{,}4\cdot10^{18}$</td></tr><tr><td>$n^3$</td><td>27</td><td>125</td><td>1000</td><td>8000</td></tr></table><div class="callout">Nếu máy làm $n^3$ phép tính trong 1 giây, thì $20!$ phép tính cần ≈ <b>9 triệu năm</b> (giáo trình tr. 72).</div>`,
            say: "Mở đầu bằng một bảng số. Định nghĩa định thức cần cộng n giai thừa hạng tử. Với n bằng ba chỉ có sáu, n bằng năm đã là một trăm hai mươi, n bằng mười hơn ba triệu sáu, n bằng hai mươi khoảng hai nhân mười mũ mười tám. Trong khi n mũ ba chỉ là tám nghìn. Giáo trình ước tính: nếu máy tính làm n mũ ba phép tính trong một giây, thì n giai thừa phép tính với n bằng hai mươi mất khoảng chín triệu năm. Vì vậy ta cần một thuật toán cỡ n mũ ba." }
        ]},
        { title: "Gợi nhớ: khử Gauss, tam giác", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II</span>Khử Gauss: chọn trụ, cộng bội dòng trụ vào các dòng dưới để tạo số 0, được ma trận <b>bậc thang</b> (với ma trận vuông: tam giác trên).</div><div class="box"><span class="lbl">🔁 Mục 1.4, 2.2</span>$\det$(tam giác) = tích đường chéo; đổi chỗ dòng: $-\det$; cộng bội dòng: không đổi.</div>`,
            say: "Gợi nhớ chương hai: thuật toán khử Gauss chọn phần tử trụ, rồi cộng bội của dòng trụ vào các dòng phía dưới để tạo ra các số không, cuối cùng được ma trận bậc thang; với ma trận vuông thì đó là ma trận tam giác trên. Gợi nhớ mục một và hai của chương này: định thức ma trận tam giác bằng tích đường chéo; đổi chỗ hai dòng thì đổi dấu; cộng bội dòng thì không đổi. Ghép hai điều này lại ta có ngay thuật toán." }
        ]},
        { title: "Thuật toán 3.1", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.1 Thuật toán</span><b>Bước 1:</b> dùng biến đổi 1 (đổi chỗ hai dòng) và biến đổi 3 (cộng bội dòng khác) đưa $A$ về tam giác trên $B$.<br><b>Bước 2:</b> $$\det A=(-1)^p\,b_{11}b_{22}\cdots b_{nn},\quad p=\text{số lần đổi chỗ dòng}.$$</div>`,
            say: "Thuật toán ba chấm một gồm hai bước. Bước một: chỉ dùng hai loại biến đổi, đổi chỗ hai dòng và cộng vào một dòng bội của dòng khác, để đưa A về ma trận tam giác trên B. Bước hai: định thức của A bằng trừ một mũ p nhân tích các phần tử trên đường chéo của B, trong đó p là số lần đã đổi chỗ dòng. Lý do: mỗi lần đổi chỗ, định thức đổi dấu một lần; còn cộng bội dòng thì không làm thay đổi gì." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ tr. 70 — bấm để xem từng bước</span><div data-widget="detgauss" data-m="3 5 7 2;1 2 3 4;-2 -3 3 2;1 3 5 4"></div></div>`,
            say: "Ví dụ của giáo trình. Ma trận cấp bốn: ba năm bảy hai; một hai ba bốn; trừ hai trừ ba ba hai; một ba năm bốn. Bước một: đổi chỗ dòng một và dòng hai để có trụ bằng một, định thức đổi dấu. Bước hai: dòng hai trừ ba lần dòng một, dòng ba cộng hai lần dòng một, dòng bốn trừ dòng một. Bước ba: khử cột hai. Cuối cùng được tam giác với đường chéo một, trừ một, bảy, trừ mười. Định thức bằng trừ một nhân tích đó, tức trừ bảy mươi. Em bấm nút trên khung để xem lại từng bước." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 70)</span>Sau $D_3+2D_1$ giáo trình in dòng ba $(0,1,9,12)$; đúng là $2+2\cdot4=10$: $(0,1,9,10)$, bước sau $(0,0,7,0)$. Kết quả $-70$ vẫn đúng vì chỉ đường chéo quyết định.</div>`,
            say: "Lưu ý: ở bước dòng ba cộng hai lần dòng một, giáo trình in phần tử cuối là mười hai, nhưng hai cộng hai nhân bốn bằng mười. Bước sau đó dòng ba phải là không, không, bảy, không chứ không phải không, không, bảy, hai. May mắn là phần tử này nằm phía trên đường chéo nên không ảnh hưởng kết quả trừ bảy mươi." }
        ]},
        { title: "Tóm tắt 3.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>Đổi chỗ dòng: ghi thêm dấu $-$.</li><li>Cộng bội dòng: không đổi.</li><li>Nếu lỡ nhân/chia một dòng cho $\alpha$: phải bù lại hệ số.</li><li>$\det=(-1)^p\times$ tích đường chéo; cỡ $n^3$ phép tính.</li></ul></div>`,
            say: "Tóm tắt mục ba chấm một. Mỗi lần đổi chỗ dòng, ghi thêm một dấu trừ trước định thức. Cộng bội dòng không làm đổi định thức. Nếu em lỡ nhân hay chia một dòng cho alpha thì phải bù lại hệ số tương ứng. Cuối cùng định thức bằng trừ một mũ p nhân tích đường chéo, với khối lượng tính toán cỡ n mũ ba." }
        ]},
        { title: "Luyện tập dạng 6 — Bài 8", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 8</span>Tính $\begin{vmatrix}1&2&3&\cdots&n\\-1&0&3&\cdots&n\\-1&-2&0&\cdots&n\\\vdots&&&\ddots&\vdots\\-1&-2&-3&\cdots&0\end{vmatrix}$ sau khi biến đổi về dạng tam giác.</div>`,
            say: "Luyện tập dạng sáu, bài tám. Định thức cấp n: dòng một là một, hai, ba, đến n. Dòng thứ i có các số trừ một, trừ hai, đến trừ i trừ một ở trước đường chéo, số không trên đường chéo, và i cộng một đến n phía sau. Biến đổi về dạng tam giác rồi tính. Gợi ý: dòng một có thể triệt tiêu các số âm. Em dừng lại thử nhé.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cộng dòng 1 vào mọi dòng $i\ge2$ (không đổi $\det$).</span></div><div class="step"><b class="n">2</b><span>Dòng $i$: cột $j\lt i$: $-j+j=0$; cột $i$: $0+i=i$; cột $j>i$: $j+j=2j$.</span></div><div class="step"><b class="n">3</b><span>Tam giác trên, đường chéo $1,2,\dots,n$ ⇒ $\det=n!$.</span></div>`,
            say: "Lời giải. Cộng dòng một vào tất cả các dòng còn lại, phép này không đổi định thức. Ở dòng i, các phần tử trước đường chéo là trừ j cộng j bằng không; phần tử trên đường chéo là không cộng i bằng i; các phần tử sau đường chéo là j cộng j bằng hai j. Ta được ma trận tam giác trên với đường chéo một, hai, ba, đến n. Không có lần đổi chỗ nào, nên định thức bằng n giai thừa." }
        ]},
        { title: "Luyện tập dạng 5 — Bài 9", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 9</span>Chứng minh $\begin{vmatrix}2&0&6&0&4\\5&3&2&2&7\\2&5&7&5&5\\2&0&9&2&7\\7&8&4&2&1\end{vmatrix}$ chia hết cho 17. (HD: $20604$ chia hết cho 17.)</div><div class="box warn"><span class="lbl">Lưu ý về đề bài</span>HD in $20604=2.10^5+0.10^4+\cdots$; đúng là $2\cdot10^4+0\cdot10^3+6\cdot10^2+0\cdot10+4$.</div>`,
            say: "Luyện tập bài chín: chứng minh định thức cấp năm này chia hết cho mười bảy. Gợi ý của đề: đọc mỗi dòng thành một số có năm chữ số, chẳng hạn hai không sáu không bốn bằng hai mươi nghìn sáu trăm linh bốn, chia hết cho mười bảy. Lưu ý gợi ý in số mũ lệch một bậc, đúng là hai nhân mười mũ bốn cộng sáu nhân mười mũ hai cộng bốn. Em thử nghĩ cách dùng biến đổi sơ cấp nhé.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$C_5\to10^4C_1+10^3C_2+10^2C_3+10C_4+C_5$: cộng bội các cột khác ⇒ $\det$ không đổi.</span></div><div class="step"><b class="n">2</b><span>Cột 5 mới: $20604,53227,25755,20927,78421$ $=17\cdot(1212,3131,1515,1231,4613)$.</span></div><div class="step"><b class="n">3</b><span>(D2): $\det=17\cdot D'$, $D'$ có phần tử nguyên ⇒ $D'\in\mathbb Z$. (Thật ra $\det=-952=17\cdot(-56)$.)</span></div>`,
            say: "Lời giải. Thay cột năm bởi mười mũ bốn nhân cột một cộng mười mũ ba nhân cột hai cộng một trăm nhân cột ba cộng mười nhân cột bốn cộng cột năm. Đây là cộng vào cột năm các bội của cột khác, nên định thức không đổi. Cột năm mới gồm năm số đọc từ các dòng, mỗi số đều chia hết cho mười bảy. Đưa thừa số mười bảy ra khỏi cột năm, phần còn lại là định thức có các phần tử nguyên, nên là một số nguyên. Vậy định thức chia hết cho mười bảy. Kiểm tra bằng máy: định thức bằng trừ chín trăm năm mươi hai, bằng mười bảy nhân trừ năm mươi sáu." }
        ]}
      ]},

      /* ================= 3.2 KHAI TRIỂN ================= */
      { sec: "3.2", title: "Khai triển theo dòng (cột)", scenes: [
        { title: "Sarrus nhìn khác đi", kind: "hook", steps: [
          { html: R`<h3>Gom 6 hạng tử Sarrus theo dòng 1</h3><div class="big" style="font-size:16px">$$\det A=a_{11}(a_{22}a_{33}-a_{23}a_{32})-a_{12}(a_{21}a_{33}-a_{23}a_{31})+a_{13}(a_{21}a_{32}-a_{22}a_{31})$$</div><div class="callout">Mỗi ngoặc là một <b>định thức cấp 2</b> — bỏ dòng 1 và cột chứa phần tử đó. Dấu: $+,-,+$.</div>`,
            say: "Ví dụ mở đầu. Lấy sáu hạng tử của quy tắc Sarrus và nhóm theo các phần tử của dòng một. a một một nhân với a hai hai a ba ba trừ a hai ba a ba hai; a một hai nhân với một biểu thức, mang dấu trừ; a một ba nhân với biểu thức cuối. Em nhận ra mỗi ngoặc chính là một định thức cấp hai, thu được bằng cách xóa dòng một và xóa cột chứa phần tử đứng trước. Dấu lần lượt là cộng, trừ, cộng. Đây chính là khai triển theo dòng một." }
        ]},
        { title: "Gợi nhớ: tuyến tính theo cột", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.2</span>Cột $j$: $a_j=a_{1j}e_1+\cdots+a_{nj}e_n$ ⇒ (D1)(D2) tách $\det$ thành tổng $n$ định thức, cột $j$ lần lượt là $e_1,\dots,e_n$.</div>`,
            say: "Gợi nhớ mục hai chấm hai. Cột j của ma trận viết được thành a một j nhân e một cộng đến a n j nhân e n. Vì định thức tuyến tính theo cột j, ta tách được nó thành tổng n định thức, trong đó cột j lần lượt được thay bằng e một, e hai, đến e n. Đây là chìa khóa để chứng minh công thức khai triển." }
        ]},
        { title: "Công thức khai triển", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.2</span>$A_{ij}$ = ma trận con bỏ dòng $i$, cột $j$. $$\det A=\sum_{j=1}^n(-1)^{i+j}a_{ij}\det A_{ij}\ \ (\text{theo dòng }i),\qquad \det A=\sum_{i=1}^n(-1)^{i+j}a_{ij}\det A_{ij}\ \ (\text{theo cột }j).$$ Dấu bàn cờ: $\begin{pmatrix}+&-&+&\cdots\\-&+&-&\cdots\\+&-&+&\cdots\end{pmatrix}$.</div>`,
            say: "Công thức ba chấm hai. Gọi A i j là ma trận con thu được bằng cách bỏ dòng i và cột j. Khai triển theo dòng i: định thức A bằng tổng theo j của trừ một mũ i cộng j, nhân a i j, nhân định thức A i j. Khai triển theo cột j tương tự, tổng theo i. Dấu trừ một mũ i cộng j xếp theo kiểu bàn cờ: ô góc trên trái là cộng, rồi xen kẽ cộng trừ theo cả hàng và cột." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ a (tr. 71) — khai triển cột 2</span><div data-widget="laplace" data-m="1 2 3 4;12 0 0 5;11 0 0 6;10 9 8 7" data-c="2"></div></div>`,
            say: "Ví dụ a của giáo trình. Cột hai là hai, không, không, chín, có hai số không, nên khai triển theo cột hai. Phần tử hai ở ô một hai mang dấu trừ; phần tử chín ở ô bốn hai mang dấu cộng. Mỗi định thức con cấp ba lại có cột hai chỉ một phần tử khác không, khai triển tiếp được trừ tám nhân mười bảy và trừ ba nhân mười bảy. Kết quả: trừ hai nhân trừ một trăm ba mươi sáu cộng chín nhân trừ năm mươi mốt, bằng trừ một trăm tám mươi bảy." },
          { html: R`<div class="box warn"><span class="lbl">Nhận xét</span>Khai triển: chi phí $T(n)\ge n\,T(n-1)\ge n!$ — chỉ nên dùng khi có <b>nhiều số 0</b> hoặc có <b>tham số</b>. Thường kết hợp: tạo số 0 bằng biến đổi 3, rồi khai triển.</div>`,
            say: "Nhận xét của giáo trình: nếu khai triển liên tục đến cấp một thì số phép tính cũng cỡ n giai thừa, chậm như định nghĩa. Vì vậy chỉ nên khai triển khi dòng hoặc cột có nhiều số không, hoặc khi định thức chứa tham số mà ta muốn giữ dạng tích. Cách hay nhất là kết hợp: dùng biến đổi sơ cấp tạo thêm số không trên một dòng, rồi mới khai triển theo dòng đó." }
        ]},
        { title: "Chứng minh công thức khai triển", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Bước 1</span>$\det(a_1,\dots,a_{n-1},e_n)=\det A_{nn}$: cột cuối là $e_n$ nên chỉ các $\sigma$ có $\sigma(n)=n$ đóng góp, và đó là định nghĩa $\det A_{nn}$.<br><b>Bước 2</b> $\det(a_1,\dots,\underset{\text{cột }j}{e_i},\dots,a_n)=(-1)^{i+j}\det A_{ij}$: đưa cột $j$ về cuối ($n-j$ chuyển vị kề nhau) và dòng $i$ về cuối ($n-i$ chuyển vị) ⇒ dấu $(-1)^{2n-i-j}=(-1)^{i+j}$.</div>`,
            say: "Chứng minh. Bước một: nếu cột cuối là e n, thì trong định nghĩa chỉ những hoán vị có sigma n bằng n mới cho hạng tử khác không, và tổng của chúng chính là định thức của ma trận con bỏ dòng n cột n. Bước hai: nếu cột j là e i, ta đưa cột j về cuối bằng n trừ j lần đổi chỗ hai cột kề nhau, và đưa dòng i về cuối bằng n trừ i lần đổi chỗ hai dòng kề nhau. Mỗi lần đổi dấu một lần, tổng cộng trừ một mũ hai n trừ i trừ j, bằng trừ một mũ i cộng j. Sau đó áp dụng bước một." },
          { html: R`<div class="box pf"><span class="lbl">Bước 3</span>$a_j=\sum_ia_{ij}e_i$ ⇒ $\det A=\sum_ia_{ij}\det(a_1,\dots,\underset{j}{e_i},\dots,a_n)=\sum_i(-1)^{i+j}a_{ij}\det A_{ij}$ (theo cột); theo dòng nhờ $\det{}^tA=\det A$. $\square$</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 70)</span>Lời văn “hoán vị cột $i$ về cột cuối, dòng $j$ về dòng cuối” bị đổi vai: $e_i$ nằm ở <b>cột $j$</b>, có số 1 ở <b>dòng $i$</b>. Số mũ $(-1)^{i+j}$ không đổi.</div>`,
            say: "Bước ba: viết cột j bằng tổng a i j nhân e i, dùng tính tuyến tính theo cột j để tách định thức A thành tổng theo i, rồi thay kết quả của bước hai, ta được công thức khai triển theo cột j. Khai triển theo dòng suy ra từ định thức chuyển vị. Lưu ý giáo trình viết nhầm vai trò của i và j trong lời văn: vectơ e i nằm ở cột j và có số một ở dòng i, nên phải đưa cột j và dòng i về cuối. Kết quả trừ một mũ i cộng j vẫn đúng." }
        ]},
        { title: "Ví dụ b: định thức ba đường chéo", kind: "concept", steps: [
          { html: R`<div class="box ex"><span class="lbl">Ví dụ b (tr. 71)</span>$D_n$: đường chéo $\alpha+\beta$, ngay trên $\alpha\beta$, ngay dưới $1$. Khai triển cột 1: $$D_n=(\alpha+\beta)D_{n-1}-\alpha\beta D_{n-2}.$$ ⇒ $D_n-\alpha D_{n-1}=\beta(D_{n-1}-\alpha D_{n-2})=\cdots=\beta^{n-2}(D_2-\alpha D_1)=\beta^n$ ⇒ $$D_n=\alpha^n+\alpha^{n-1}\beta+\cdots+\beta^n=\frac{\alpha^{n+1}-\beta^{n+1}}{\alpha-\beta}\ (\alpha\neq\beta).$$</div>`,
            say: "Một ứng dụng đẹp của khai triển: định thức ba đường chéo D n. Đường chéo chính là alpha cộng beta, ngay phía trên là alpha beta, ngay phía dưới là một. Khai triển theo cột một: phần tử alpha cộng beta cho alpha cộng beta nhân D n trừ một; phần tử một ở dòng hai mang dấu trừ, và định thức con của nó, khai triển tiếp theo dòng một, cho alpha beta nhân D n trừ hai. Vậy D n bằng alpha cộng beta nhân D n trừ một trừ alpha beta nhân D n trừ hai. Biến đổi khéo: D n trừ alpha D n trừ một bằng beta nhân biểu thức tương tự với chỉ số nhỏ hơn, lặp lại được beta mũ n. Cuối cùng D n bằng tổng alpha mũ k beta mũ n trừ k, tức alpha mũ n cộng một trừ beta mũ n cộng một chia alpha trừ beta, giống tổng cấp số nhân ở lớp mười một." }
        ]},
        { title: "Tóm tắt 3.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>$\det A=\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$; dấu bàn cờ.</li><li>Chọn dòng/cột <b>nhiều số 0</b>; tạo số 0 trước rồi khai triển.</li><li>Định thức cấp $n$ có cấu trúc: khai triển ⇒ <b>công thức truy hồi</b>.</li></ul></div>`,
            say: "Tóm tắt mục ba chấm hai. Khai triển theo dòng i: tổng các phần tử của dòng nhân với định thức con, kèm dấu bàn cờ. Luôn chọn dòng hoặc cột có nhiều số không, hoặc tạo số không trước rồi mới khai triển. Với các định thức cấp n có cấu trúc, khai triển cho ta một công thức truy hồi." }
        ]},
        { title: "Luyện tập dạng 7 — Bài 1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 1</span>Tính $\begin{vmatrix}2&1&-1&2\\3&0&0&1\\2&1&2&0\\3&1&1&2\end{vmatrix}$.</div>`,
            say: "Luyện tập dạng bảy, bài một, định thức cấp bốn. Em hãy tìm dòng hoặc cột tốt nhất để khai triển. Dừng video và làm nhé.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Dòng 2 $=(3,0,0,1)$ có hai số 0 ⇒ khai triển dòng 2: $\det=-3\det A_{21}+\det A_{24}$ (dấu ô $(2,1)$ là $-$, ô $(2,4)$ là $+$).</span></div><div class="step"><b class="n">2</b><span>$\det A_{21}=\begin{vmatrix}1&-1&2\\1&2&0\\1&1&2\end{vmatrix}=6-2=4$; $\det A_{24}=\begin{vmatrix}2&1&-1\\2&1&2\\3&1&1\end{vmatrix}=6-3=3$.</span></div><div class="step"><b class="n">3</b><span>$\det=-12+3=-9$.</span></div>`,
            say: "Lời giải. Dòng hai là ba, không, không, một, có hai số không, nên khai triển theo dòng hai. Ô hai một có dấu trừ, ô hai bốn có dấu cộng. Định thức con A hai một, bỏ dòng hai cột một, là một, trừ một, hai; một, hai, không; một, một, hai; tính bằng Sarrus được sáu trừ hai bằng bốn. Định thức con A hai bốn là hai, một, trừ một; hai, một, hai; ba, một, một; Sarrus được sáu trừ ba bằng ba. Kết quả: trừ ba nhân bốn cộng ba bằng trừ chín." }
        ]},
        { title: "Luyện tập dạng 8 — Bài 7", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 7</span>Tính $\begin{vmatrix}1+a_1&a_2&\cdots&a_n\\a_1&1+a_2&\cdots&a_n\\\vdots&&\ddots&\vdots\\a_1&a_2&\cdots&1+a_n\end{vmatrix}$.</div>`,
            say: "Luyện tập dạng tám, bài bảy. Định thức cấp n có một cộng a i trên đường chéo, còn các phần tử khác của cột j đều bằng a j. Đề gợi ý phân tích thành tổng, nhưng em có thể dùng một mẹo nhanh hơn: tổng các phần tử trên mỗi dòng có gì đặc biệt? Dừng lại thử nhé.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Mỗi dòng có tổng $1+s$, $s=a_1+\cdots+a_n$. Cộng mọi cột vào cột 1 (không đổi $\det$): cột 1 thành $(1+s,\dots,1+s)$.</span></div><div class="step"><b class="n">2</b><span>Đưa $1+s$ ra ngoài; trừ dòng 1 cho các dòng $i\ge2$: dòng $i$ thành $e_i$ ⇒ tam giác, đường chéo toàn 1.</span></div><div class="step"><b class="n">3</b><span>$\det=1+a_1+\cdots+a_n$.</span></div>`,
            say: "Lời giải. Mỗi dòng có tổng bằng một cộng s, với s là tổng các a i. Cộng tất cả các cột vào cột một, định thức không đổi, và cột một trở thành toàn một cộng s. Đưa một cộng s ra ngoài, cột một toàn số một. Lấy mỗi dòng từ dòng hai trở đi trừ đi dòng một: dòng i chỉ còn số một ở vị trí i. Ta được ma trận tam giác với đường chéo toàn số một. Kết quả: một cộng a một cộng đến a n." }
        ]}
      ]},

      /* ================= 3.3 LAPLACE ================= */
      { sec: "3.3", title: "Công thức Laplace", scenes: [
        { title: "Ma trận khối", kind: "hook", steps: [
          { html: R`<h3>Ma trận chia khối</h3><div class="box ex">$M=\left(\begin{array}{cc|cc}2&1&0&0\\1&3&0&0\\\hline 4&7&1&2\\5&9&3&4\end{array}\right)$: $\det M=?$ So sánh với $\begin{vmatrix}2&1\\1&3\end{vmatrix}\cdot\begin{vmatrix}1&2\\3&4\end{vmatrix}=5\cdot(-2)=-10$.</div>`,
            say: "Ví dụ mở đầu. Ma trận cấp bốn được chia thành bốn khối hai nhân hai: khối trên trái là hai một, một ba; khối trên phải toàn số không; khối dưới trái tùy ý; khối dưới phải là một hai, ba bốn. Định thức của nó bằng bao nhiêu? Em hãy thử khai triển theo dòng một hai lần, em sẽ thấy kết quả bằng định thức khối trên trái nhân định thức khối dưới phải, tức năm nhân trừ hai bằng trừ mười. Các số bảy, chín ở khối dưới trái không ảnh hưởng gì." }
        ]},
        { title: "Gợi nhớ: khai triển một dòng", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 3.2</span>Khai triển theo <b>một</b> dòng: $\det A=\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$ — phần tử (định thức cấp 1) nhân phần bù (cấp $n-1$).</div>`,
            say: "Gợi nhớ mục ba chấm hai: khai triển theo một dòng là tổng của phần tử, có thể xem là một định thức cấp một, nhân với định thức con bù cấp n trừ một, kèm dấu. Công thức Laplace tổng quát hóa điều này: thay vì một dòng, ta chọn k dòng cùng lúc." }
        ]},
        { title: "Công thức Laplace", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.3 Laplace</span>Cố định $k$ dòng $I=(i_1\lt\cdots\lt i_k)$: $$\det A=\sum_{J}(-1)^{(i_1+\cdots+i_k)+(j_1+\cdots+j_k)}\det A_{IJ}\det\tilde A_{IJ},$$ $J$ chạy trên các bộ $k$ cột tăng dần; $A_{IJ}$: giao các dòng $I$, cột $J$; $\tilde A_{IJ}$: các dòng, cột còn lại. (Giáo trình không chứng minh.)</div>`,
            say: "Công thức Laplace ba chấm ba. Chọn cố định k dòng i một đến i k. Định thức A bằng tổng, chạy trên mọi cách chọn k cột j một đến j k, của dấu trừ một mũ tổng các chỉ số dòng cộng tổng các chỉ số cột, nhân định thức của ma trận con tạo bởi các dòng và cột đã chọn, nhân định thức của ma trận con tạo bởi các dòng và cột còn lại. Khi k bằng một, đây chính là khai triển theo một dòng. Giáo trình không chứng minh công thức này." },
          { html: R`<div class="box thm"><span class="lbl">Hệ quả (Bài 11)</span>$$\det\begin{pmatrix}A&O\\C&D\end{pmatrix}=\det A\cdot\det D.$$ Chọn $I$ = các dòng của khối $A$: mọi $J$ khác các cột của $A$ đều cho $\det A_{IJ}=0$ (có cột 0).</div><div class="box warn"><span class="lbl">Bẫy</span>$\det\begin{pmatrix}A&B\\C&D\end{pmatrix}\neq\det A\det D-\det B\det C$ nói chung.</div>`,
            say: "Hệ quả quan trọng, cũng là bài mười một: với ma trận khối tam giác, khối trên phải bằng không, định thức bằng định thức khối A nhân định thức khối D. Lý do: chọn I là các dòng của khối A; nếu J chứa một cột thuộc khối không thì ma trận con có một cột toàn không, định thức bằng không. Chỉ còn J là các cột của A. Nhưng cẩn thận: với ma trận khối tổng quát, công thức kiểu định thức cấp hai, tức định thức A nhân định thức D trừ định thức B nhân định thức C, nói chung là sai." }
        ]},
        { title: "Tóm tắt 3.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span>Laplace = khai triển theo $k$ dòng. Khối tam giác: $\det=\det A\det D$. Không có “công thức cấp 2” cho khối tổng quát.</div>`,
            say: "Tóm tắt mục ba chấm ba. Công thức Laplace là khai triển theo k dòng cùng lúc. Hệ quả hay dùng: ma trận khối tam giác có định thức bằng tích định thức các khối trên đường chéo. Nhưng không có công thức giống cấp hai cho ma trận khối tổng quát." }
        ]},
        { title: "Luyện tập dạng 9 — Bài 11", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 11</span>a) Chứng minh $\det\begin{pmatrix}A&O\\C&D\end{pmatrix}=\det A\det D$ bằng quy nạp. b) Tìm ma trận cấp 4 chia khối $\begin{pmatrix}A&B\\C&D\end{pmatrix}$ ($2\times2$) mà $\det M\neq\det A\det D-\det B\det C$.</div>`,
            say: "Luyện tập dạng chín, bài mười một. Câu a: chứng minh công thức khối tam giác bằng quy nạp theo cấp của A, không dùng Laplace. Câu b: tìm phản ví dụ cho công thức kiểu cấp hai. Em dừng lại suy nghĩ.", wait: 75 },
          { html: R`<div class="step"><b class="n">a1</b><span>Cấp $A$ là 1: dòng 1 của $M$ là $(a_{11},0,\dots,0)$ ⇒ khai triển: $\det M=a_{11}\det D$.</span></div><div class="step"><b class="n">a2</b><span>Cấp $k$: khai triển dòng 1, chỉ các cột $j\le k$: $\det M=\sum_{j\le k}(-1)^{1+j}a_{1j}\det M_{1j}$, mà $M_{1j}=\begin{pmatrix}A_{1j}&O\\C'&D\end{pmatrix}$ ⇒ theo quy nạp $=\det A_{1j}\det D$.</span></div><div class="step"><b class="n">a3</b><span>$\det M=\det D\sum_j(-1)^{1+j}a_{1j}\det A_{1j}=\det D\det A$.</span></div>`,
            say: "Lời giải câu a. Trường hợp A cấp một: dòng một của M là a một một rồi toàn số không, khai triển theo dòng một được a một một nhân định thức D. Giả sử đúng với cấp k trừ một. Với cấp k, khai triển theo dòng một, chỉ các cột từ một đến k có phần tử khác không. Bỏ dòng một và cột j, ta được ma trận con vẫn có dạng khối tam giác, khối trên là A một j cấp k trừ một, khối dưới phải vẫn là D. Theo giả thiết quy nạp, định thức của nó bằng định thức A một j nhân định thức D. Đưa định thức D ra ngoài tổng, phần còn lại chính là khai triển định thức A theo dòng một." },
          { html: R`<div class="step"><b class="n">b</b><span>$A=D=O_2$, $B=C=I_2$: $M=\begin{pmatrix}0&0&1&0\\0&0&0&1\\1&0&0&0\\0&1&0&0\end{pmatrix}$ ứng với $\sigma=3\,4\,1\,2$ (4 nghịch thế) ⇒ $\det M=1$; còn $\det A\det D-\det B\det C=-1$.</span></div>`,
            say: "Câu b. Lấy A và D là ma trận không, B và C là ma trận đơn vị cấp hai. Ma trận M có mỗi dòng, mỗi cột đúng một số một, ứng với hoán vị ba bốn một hai, có bốn nghịch thế, nên định thức bằng cộng một. Trong khi công thức kiểu cấp hai cho không trừ một bằng trừ một. Hai số khác nhau, nên công thức đó sai." }
        ]},
        { title: "Luyện tập dạng 9 — Bài 10", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 10</span>$A=\begin{pmatrix}a&b&c&d\\-b&a&-d&c\\-c&d&a&-b\\-d&-c&b&a\end{pmatrix}$. Tính $A\,{}^tA$, suy ra $\det A$.</div>`,
            say: "Bài cuối, bài mười. Tính A nhân A chuyển vị, rồi suy ra định thức của A. Gợi ý: phần tử của A nhân A chuyển vị là tích vô hướng giữa các dòng. Em dừng lại thử nhé.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Mỗi dòng tự nhân: $a^2+b^2+c^2+d^2=s$; hai dòng khác nhau: ví dụ dòng 1·dòng 2 $=-ab+ab-cd+cd=0$ ⇒ $A\,{}^tA=sI_4$.</span></div><div class="step"><b class="n">2</b><span>$(\det A)^2=\det(A\,{}^tA)=s^4$ ⇒ $\det A=\pm s^2$.</span></div><div class="step"><b class="n">3</b><span>$a=1,b=c=d=0$: $A=I$, $\det=1>0$ ⇒ $\det A=(a^2+b^2+c^2+d^2)^2$.</span></div>`,
            say: "Lời giải. Phần tử dòng i cột j của A nhân A chuyển vị là tích vô hướng dòng i với dòng j của A. Mỗi dòng nhân với chính nó cho a bình cộng b bình cộng c bình cộng d bình, gọi là s. Hai dòng khác nhau cho không, ví dụ dòng một nhân dòng hai bằng trừ a b cộng b a trừ c d cộng d c bằng không. Vậy A nhân A chuyển vị bằng s nhân ma trận đơn vị. Lấy định thức: định thức A bình phương bằng s mũ bốn, nên định thức A bằng cộng hoặc trừ s bình. Vì định thức A là một đa thức, ta xác định dấu tại một điểm: a bằng một, b c d bằng không thì A là ma trận đơn vị, định thức bằng một, dương. Vậy định thức A bằng s bình phương." }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn mục 3", scenes: [
        { title: "Ôn tập", kind: "recap", steps: [
          { html: R`<table class="grid-t"><tr><th>Mục</th><th>Điều cần nhớ</th></tr><tr><td>3.1</td><td>Đổi chỗ dòng + cộng bội dòng → tam giác; $\det=(-1)^p\prod b_{ii}$; cỡ $n^3$</td></tr><tr><td>3.2</td><td>$\det A=\sum_j(-1)^{i+j}a_{ij}\det A_{ij}$; dấu bàn cờ; truy hồi $D_n$</td></tr><tr><td>3.3</td><td>Laplace theo $k$ dòng; $\det\begin{pmatrix}A&O\\C&D\end{pmatrix}=\det A\det D$</td></tr></table>`,
            say: "Tổng ôn mục ba. Ba chấm một: dùng đổi chỗ dòng và cộng bội dòng đưa về tam giác, định thức bằng trừ một mũ p nhân tích đường chéo, chỉ cần cỡ n mũ ba phép tính. Ba chấm hai: khai triển theo dòng hay cột với dấu bàn cờ, rất hợp với định thức nhiều số không, có tham số, hoặc để lập công thức truy hồi. Ba chấm ba: công thức Laplace khai triển theo nhiều dòng, với hệ quả định thức ma trận khối tam giác bằng tích định thức các khối chéo." },
          { html: R`<div class="callout">🧭 Chiến lược: <b>số cụ thể</b> → Gauss · <b>nhiều số 0 / tham số</b> → khai triển · <b>cấp $n$ có cấu trúc</b> → cộng cột, trừ dòng, truy hồi, Vandermonde · <b>khối</b> → Laplace.</div><div class="chips"><span class="chip c4">Mục 4: ma trận ngược, Cramer, hạng, thể tích</span></div>`,
            say: "Chiến lược chung: ma trận số cụ thể thì khử Gauss; có nhiều số không hoặc tham số thì khai triển; định thức cấp n có cấu trúc thì thử cộng tất cả các cột, trừ các dòng cho nhau, lập truy hồi, hoặc nhận ra Vandermonde; ma trận khối thì dùng Laplace. Video cuối cùng, mục bốn, sẽ cho em thấy định thức được dùng để làm gì: tính ma trận ngược, giải hệ Cramer, tính hạng, và đo thể tích. Hẹn gặp lại em." }
        ]}
      ]}
    ]
  });
})();
