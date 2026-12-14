/* Video giải bài — Chương 2, e31: Bài 31 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e31"] = {
    id: "g-e31", title: "Bài 31 — nội suy đa thức: chứng minh tồn tại duy nhất và tìm đa thức bậc ba", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 31 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $x_0,x_1,\dots,x_n$ là các số khác nhau, $y_0,y_1,\dots,y_n$ là các giá trị cho trước. Chứng minh tồn tại duy nhất một đa thức $P$ bậc $\le n$ sao cho $P(x_i)=y_i$, $i=0,1,\dots,n$. Tìm đa thức bậc 3: $P(-1)=0$, $P(1)=4$, $P(2)=3$, $P(3)=16$.</div>`,
            say: "Chào em. Đây là video giải Bài ba mươi mốt của giáo trình, chương hai. Bài có hai ý. Ý thứ nhất là một bài chứng minh tổng quát: cho n cộng một số khác nhau và n cộng một giá trị tùy ý, chứng minh tồn tại duy nhất một đa thức bậc nhỏ hơn hoặc bằng n đi qua các điểm đó. Ý thứ hai là một bài tính cụ thể: tìm đa thức bậc ba đi qua bốn điểm cho trước. Em xem thật chậm, vì ý chứng minh thường làm nhiều bạn lúng túng." },
          { html: R`<div class="chips"><span class="chip c1">Ý a): <b>chứng minh</b> tồn tại + duy nhất</span><span class="chip c2">Ý b): <b>tính</b> $P$ bậc $3$</span></div><div class="callout">Thầy gạch chân: <b>“các số khác nhau”</b> (điều kiện then chốt), <b>“bậc $\le n$”</b>, và <b>“duy nhất”</b> = phải có hai phần: tồn tại và duy nhất.</div>`,
            say: "Thầy gạch chân ba chỗ. Một: các số x i khác nhau, đây là điều kiện then chốt, nếu hai điểm trùng hoành độ mà tung độ khác nhau thì không có đa thức nào. Hai: bậc nhỏ hơn hoặc bằng n, tức n cộng một hệ số. Ba: chữ tồn tại duy nhất nghĩa là em phải chứng minh hai phần riêng biệt, tồn tại, rồi duy nhất. Thiếu một phần là mất điểm." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 và các cách cho từng ý", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — nội suy đa thức</span>Ẩn = các hệ số; mỗi điều kiện $P(x_i)=y_i$ là một <b>phương trình tuyến tính</b>.</div><table class="mini"><tr><td><b>Ý</b></td><td><b>Các cách</b></td></tr><tr><td>a) Duy nhất</td><td>Đếm nghiệm</td></tr><tr><td>a) Tồn tại</td><td>Hệ khả nghịch / Lagrange</td></tr><tr><td>b) Tính $P$</td><td>Lập hệ / Lagrange / sai phân</td></tr></table>`,
            say: "Bài này thuộc dạng mười bốn của chương hai: nội suy đa thức, mỗi điều kiện là một phương trình tuyến tính theo các hệ số. Ý a có hai phần. Phần duy nhất làm bằng cách đếm nghiệm của đa thức. Phần tồn tại có hai cách: chứng minh hệ phương trình có ma trận khả nghịch, hoặc viết thẳng đa thức Lagrange. Ý b, phần tính, có ba cách: lập hệ, Lagrange, và sai phân chia Newton." },
          { html: R`<div class="chips"><span class="chip c1">Ý b) Cách 1: lập hệ + mẹo cặp $\pm1$ — Ch. II §3.5</span></div><div class="chips"><span class="chip c2">Ý b) Cách 2: Lagrange — ngoài sách</span><span class="chip c3">Ý b) Cách 3: sai phân chia — ngoài sách</span></div><div class="chips"><span class="chip c4">Ý a) Vandermonde — Ch. V §4.2</span></div>`,
            say: "Tóm tắt các cách. Cho ý b: cách một, lập hệ bốn ẩn và dùng mẹo cặp đối xứng x bằng trừ một và một, kiến thức chương hai mục ba chấm năm. Cách hai, Lagrange, ngoài giáo trình. Cách ba, sai phân chia của Newton, cũng ngoài giáo trình. Còn cho ý a, liên chương, ta có thể dùng định thức Vandermonde của chương năm mục bốn chấm hai. Cuối video thầy so sánh thời gian." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại những gì cần cho các cách", scenes: [
        { title: "Nghiệm của đa thức và hệ thuần nhất", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Kiến thức đa thức</span>Đa thức bậc $\le n$ <b>khác $0$</b> có <b>nhiều nhất $n$ nghiệm</b>. Nói cách khác: đa thức bậc $\le n$ có $\ge n+1$ nghiệm phân biệt thì <b>bằng đa thức $0$</b>.</div>`,
            say: "Lý thuyết thứ nhất, kiến thức đa thức phổ thông. Một đa thức bậc nhỏ hơn hoặc bằng n mà khác không thì có nhiều nhất n nghiệm. Nói ngược lại, nếu một đa thức bậc nhỏ hơn hoặc bằng n có ít nhất n cộng một nghiệm phân biệt thì nó bằng đa thức không, tức mọi hệ số đều bằng không. Câu này là mấu chốt của phần chứng minh duy nhất." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §3.6–3.7 — ma trận vuông</span>$V$ vuông cấp $m$. Hệ thuần nhất $Va=0$ chỉ có nghiệm $0$ $\iff\operatorname{rank}V=m\iff V$ khả nghịch $\Rightarrow$ $Va=y$ có <b>nghiệm duy nhất với mọi $y$</b>.</div>`,
            say: "Lý thuyết thứ hai, chương hai mục ba chấm sáu và ba chấm bảy. Với ma trận vuông V cấp m, ba điều sau tương đương: hệ thuần nhất V a bằng không chỉ có nghiệm không, hạng của V bằng m, và V khả nghịch. Khi V khả nghịch, hệ V a bằng y có nghiệm duy nhất với mọi vế phải y. Đây là cách ta chứng minh phần tồn tại mà không cần giải hệ cụ thể." }
        ]},
        { title: "Lagrange, Vandermonde và sai phân chia", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §4.2 — Vandermonde</span>Ma trận hệ số của bài toán là $V=(x_i^j)_{i,j=0..n}$, $\ \det V=\displaystyle\prod_{i\lt j}(x_j-x_i)\neq0$ khi các $x_i$ khác nhau.</div><div class="box warn"><span class="lbl">Ngoài giáo trình — Lagrange</span>$L_i(X)=\displaystyle\prod_{j\neq i}\dfrac{X-x_j}{x_i-x_j}$, $\ L_i(x_k)=\begin{cases}1&k=i\\0&k\neq i\end{cases}$</div>`,
            say: "Hai công cụ nữa. Một, chương năm mục bốn chấm hai: ma trận hệ số của bài toán là ma trận Vandermonde, định thức bằng tích các hiệu x j trừ x i với i nhỏ hơn j, khác không khi các x khác nhau. Hai, ngoài giáo trình: đa thức Lagrange L i là tích, với j khác i, của X trừ x j chia x i trừ x j. Tính chất then chốt: L i tại x i bằng một, và tại các nút còn lại bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Ngoài giáo trình — sai phân chia Newton</span>$f[x_i,x_{i+1}]=\dfrac{y_{i+1}-y_i}{x_{i+1}-x_i}$, $\ f[x_i..x_{i+k}]=\dfrac{f[x_{i+1}..x_{i+k}]-f[x_i..x_{i+k-1}]}{x_{i+k}-x_i}$.$$P=y_0+f[x_0,x_1](X-x_0)+f[x_0,x_1,x_2](X-x_0)(X-x_1)+\cdots$$</div>`,
            say: "Công cụ cuối, cũng ngoài giáo trình: sai phân chia của Newton. Sai phân chia cấp một là hiệu hai tung độ chia hiệu hai hoành độ. Sai phân chia cấp cao hơn là hiệu hai sai phân chia cấp trước, chia hiệu hai hoành độ ngoài cùng. Rồi đa thức bằng y không, cộng sai phân cấp một nhân X trừ x không, cộng sai phân cấp hai nhân X trừ x không nhân X trừ x một, và cứ thế. Mỗi số hạng triệt tiêu tại các nút trước nó, nên hệ là tam giác." }
        ]}
      ]},

      /* ================= Ý A — DUY NHẤT ================= */
      { sec: "Ý a) — Duy nhất: đếm nghiệm (≈ 3 phút)", title: "Hiệu hai đa thức có n + 1 nghiệm thì bằng 0", scenes: [
        { title: "Chứng minh phần duy nhất", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý a) duy nhất</span>Giả sử có hai đa thức $P,Q$ bậc $\le n$ cùng thỏa. Xét $R=P-Q$: bậc của $R$ là gì? $R$ có bao nhiêu nghiệm? Kết luận.</div>`,
            say: "Ý a, phần duy nhất. Em hãy dừng video và thử làm: giả sử có hai đa thức P và Q cùng bậc nhỏ hơn hoặc bằng n và cùng thỏa mãn điều kiện đề. Xét hiệu R bằng P trừ Q. Hãy cho biết bậc của R, số nghiệm của R, rồi kết luận. Đây là kỹ thuật chứng minh duy nhất kinh điển: giả sử có hai, rồi chứng minh hai cái đó bằng nhau.", wait: 70 },
          { html: R`Giả sử $P,Q$ cùng bậc $\le n$ và $P(x_i)=Q(x_i)=y_i$ với mọi $i$. Đặt $R=P-Q$:<div class="callout">Bậc $R\le\max(\deg P,\deg Q)\le n$.</div>`,
            say: "Bước một. Giả sử có hai đa thức P và Q thỏa đề, nghĩa là P của x i và Q của x i đều bằng y i với mọi i. Đặt R bằng P trừ Q. Hiệu của hai đa thức bậc nhỏ hơn hoặc bằng n là một đa thức có bậc nhỏ hơn hoặc bằng n, nên bậc của R nhỏ hơn hoặc bằng n. Đây là một chi tiết em phải nêu rõ trong bài làm." },
          { html: R`$R(x_i)=P(x_i)-Q(x_i)=y_i-y_i=0$ với $i=0,1,\dots,n$.<div class="callout">$x_0,\dots,x_n$ <b>khác nhau</b> ⇒ $R$ có ít nhất <b>$n+1$ nghiệm phân biệt</b>.</div>`,
            say: "Bước hai. Tại mỗi nút x i, R của x i bằng P của x i trừ Q của x i, bằng y i trừ y i, bằng không. Có n cộng một nút, từ x không đến x n, và chúng khác nhau, nên R có ít nhất n cộng một nghiệm phân biệt. Em để ý: đây là chỗ điều kiện các số khác nhau được dùng đến. Nếu hai nút trùng nhau thì ta chỉ đếm được ít nghiệm hơn." },
          { html: R`$R$ bậc $\le n$ mà có $\ge n+1$ nghiệm ⇒ $R\equiv0$ ⇒ $P=Q$.<div class="box sum"><span class="lbl">Kết luận phần duy nhất</span>Nếu tồn tại thì chỉ có <b>một</b> đa thức $P$ bậc $\le n$ thỏa $P(x_i)=y_i$.</div>`,
            say: "Bước ba, kết luận. Đa thức R có bậc nhỏ hơn hoặc bằng n nhưng có ít nhất n cộng một nghiệm, theo lý thuyết thứ nhất R phải là đa thức không. Vậy P bằng Q. Kết luận: nếu có đa thức thỏa đề thì chỉ có đúng một. Lưu ý, phần này mới chứng minh nếu tồn tại thì duy nhất, chưa chứng minh tồn tại. Phần tồn tại là hai mục tiếp theo." }
        ]}
      ]},

      /* ================= Ý A — TỒN TẠI, CÁCH 1 ================= */
      { sec: "Ý a) — Tồn tại, Cách 1: hệ khả nghịch (≈ 4 phút)", title: "Hệ thuần nhất chỉ có nghiệm 0 ⇒ ma trận Vandermonde khả nghịch", scenes: [
        { title: "Chứng minh phần tồn tại bằng ma trận", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Tồn tại, Cách 1</span>Viết hệ cho ẩn $a_0,\dots,a_n$. Chứng minh hệ thuần nhất chỉ có nghiệm $0$ (dùng phần duy nhất), từ đó suy ra tồn tại.</div>`,
            say: "Phần tồn tại, cách một. Em hãy dừng video và thử làm: viết hệ phương trình cho các ẩn a không đến a n. Chứng minh hệ thuần nhất chỉ có nghiệm không, dùng ý tưởng của phần duy nhất, rồi suy ra tồn tại nghiệm. Gợi ý: hệ thuần nhất ứng với đa thức nào?", wait: 75 },
          { html: R`Đặt $P=a_0+a_1X+\dots+a_nX^n$. Điều kiện $P(x_i)=y_i$ viết thành $Va=y$:$$\begin{pmatrix}1&x_0&\cdots&x_0^n\\1&x_1&\cdots&x_1^n\\\vdots&\vdots&&\vdots\\1&x_n&\cdots&x_n^n\end{pmatrix}\begin{pmatrix}a_0\\a_1\\\vdots\\a_n\end{pmatrix}=\begin{pmatrix}y_0\\y_1\\\vdots\\y_n\end{pmatrix}$$`,
            say: "Đặt P bằng a không cộng a một X, đến a n X mũ n. Điều kiện P của x i bằng y i, dòng thứ i của hệ, là một, x i, x i bình phương, đến x i mũ n, nhân cột a, bằng y i. Gom lại, ta được hệ V a bằng y, trong đó V là ma trận vuông cấp n cộng một, dòng i gồm các lũy thừa của x i. Đây chính là ma trận Vandermonde. Số ẩn bằng số phương trình." },
          { html: R`Hệ thuần nhất $Va=0$: đa thức $P$ tương ứng có $P(x_i)=0$ với mọi $i$ ⇒ $n+1$ nghiệm phân biệt, bậc $\le n$ ⇒ $P=0$ ⇒ $a=0$.<div class="callout">Hệ thuần nhất chỉ có nghiệm tầm thường.</div>`,
            say: "Xét hệ thuần nhất V a bằng không. Mỗi nghiệm a ứng với một đa thức P có P của x i bằng không với mọi i. Đa thức này có bậc nhỏ hơn hoặc bằng n và có n cộng một nghiệm phân biệt, nên bằng đa thức không, tức mọi hệ số a bằng không. Vậy hệ thuần nhất chỉ có nghiệm tầm thường a bằng không." },
          { html: R`Theo Ch. II §3.7: $Va=0$ chỉ có nghiệm $0$ ⇒ $\operatorname{rank}V=n+1$ ⇒ $V$ khả nghịch.<div class="box sum"><span class="lbl">Kết luận tồn tại</span>$a=V^{-1}y$ là nghiệm của $Va=y$ với <b>mọi</b> $y$ ⇒ <b>tồn tại</b> $P$. Cùng phần duy nhất ⇒ <b>tồn tại duy nhất</b>.</div>`,
            say: "Theo chương hai mục ba chấm bảy, ma trận vuông có hệ thuần nhất chỉ nghiệm không thì có hạng bằng n cộng một, tức khả nghịch. Khi đó với mọi vế phải y, hệ V a bằng y có nghiệm là a bằng V mũ trừ một nhân y. Vậy với mọi dãy y cho trước, tồn tại đa thức thỏa đề. Kết hợp với phần duy nhất, ta có tồn tại duy nhất. Cách này không cần tính định thức, và là cách chặt chẽ nhất dùng kiến thức chương hai." }
        ]}
      ]},

      /* ================= Ý A — TỒN TẠI, CÁCH 2 ================= */
      { sec: "Ý a) — Tồn tại, Cách 2: đa thức Lagrange (≈ 3 phút)", title: "Viết thẳng một đa thức thỏa đề", scenes: [
        { title: "Xây dựng đa thức bằng công thức", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Tồn tại, Cách 2</span>Với $L_i(X)=\prod_{j\neq i}\frac{X-x_j}{x_i-x_j}$, hãy tính $L_i(x_k)$ rồi đề xuất $P=\sum y_iL_i$ và kiểm bậc, kiểm điều kiện.</div>`,
            say: "Phần tồn tại, cách hai. Em hãy dừng video và thử làm: với L i là tích X trừ x j chia x i trừ x j, hãy tính giá trị L i tại x k, rồi đề xuất đa thức P bằng tổng y i nhân L i, và kiểm tra bậc cùng các điều kiện. Cách này nhanh và còn cho công thức tường minh.", wait: 60 },
          { html: R`$L_i$ là tích của $n$ nhân tử bậc nhất ⇒ $\deg L_i=n$. Mẫu $\prod_{j\neq i}(x_i-x_j)\neq0$ vì các $x$ khác nhau.<div class="callout">$k=i$: $L_i(x_i)=\prod_{j\neq i}\dfrac{x_i-x_j}{x_i-x_j}=1$.<br>$k\neq i$: có nhân tử $(x_k-x_k)=0$ ⇒ $L_i(x_k)=0$.</div>`,
            say: "L i là tích của n nhân tử bậc nhất, nên có bậc đúng n. Mẫu số là tích các hiệu x i trừ x j, khác không vì các x khác nhau, nên L i xác định. Tại X bằng x i, mỗi phân thức có tử bằng mẫu, nên L i của x i bằng một. Tại X bằng x k với k khác i, trong tích có nhân tử ứng với j bằng k là x k trừ x k bằng không, nên L i của x k bằng không." },
          { html: R`$$P(X)=\sum_{i=0}^{n}y_i\,L_i(X)$$<div class="callout">Bậc $P\le n$ (tổng các đa thức bậc $n$) và $P(x_k)=\sum_iy_iL_i(x_k)=y_k\cdot1=y_k$ ✔</div><div class="box sum"><span class="lbl">Kết luận</span>Đã <b>xây dựng</b> được $P$ ⇒ tồn tại; cùng phần duy nhất ⇒ <b>tồn tại duy nhất</b>.</div>`,
            say: "Đặt P bằng tổng của y i nhân L i. Bậc của P nhỏ hơn hoặc bằng n, vì là tổng các đa thức bậc n. Tại x k, tổng chỉ còn một số hạng khác không là y k nhân L k của x k bằng y k nhân một, các số hạng còn lại bằng không. Vậy P của x k bằng y k, với mọi k. Ta đã xây dựng được đa thức thỏa đề, nên tồn tại. Cùng với phần duy nhất, bài chứng minh hoàn tất. Lưu ý ma trận Vandermonde định thức khác không cũng cho cùng kết luận, kiến thức chương năm." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 1 ================= */
      { sec: "Ý b) — Cách 1: lập hệ, mẹo cặp ±1 (≈ 6 phút)", title: "Cộng và trừ hai phương trình đối xứng x = 1 và x = −1", scenes: [
        { title: "Lập hệ bốn ẩn", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b), Cách 1</span>Đặt $P=a+bX+cX^2+dX^3$, lập 4 phương trình. Gợi ý: hai điểm $x=\pm1$ — hãy <b>cộng</b> và <b>trừ</b> hai phương trình tương ứng.</div>`,
            say: "Ý b, cách một, cách thầy khuyên dùng. Em hãy dừng video và thử làm: đặt P bằng a cộng b X cộng c X bình phương cộng d X ba, lập bốn phương trình từ bốn điểm. Gợi ý: có hai điểm có hoành độ đối nhau là trừ một và một. Hãy thử cộng và trừ hai phương trình ứng với hai điểm đó, em sẽ thấy hệ gọn đi rất nhiều.", wait: 70 },
          { html: R`Thay lần lượt bốn điểm vào $P=a+bX+cX^2+dX^3$:<div class="callout">$(1)\ \ P(-1)=a-b+c-d=0$<br>$(2)\ \ P(1)=a+b+c+d=4$<br>$(3)\ \ P(2)=a+2b+4c+8d=3$<br>$(4)\ \ P(3)=a+3b+9c+27d=16$</div>`,
            say: "Lập hệ. Điểm thứ nhất, X bằng trừ một, P bằng không: a trừ b cộng c trừ d bằng không, vì trừ một mũ hai bằng một, trừ một mũ ba bằng trừ một. Điểm thứ hai, X bằng một, P bằng bốn: a cộng b cộng c cộng d bằng bốn. Điểm thứ ba, X bằng hai, P bằng ba: a cộng hai b cộng bốn c cộng tám d bằng ba. Điểm thứ tư, X bằng ba, P bằng mười sáu: a cộng ba b cộng chín c cộng hai mươi bảy d bằng mười sáu." },
          { html: R`<div class="callout">$(2)+(1)$: $\ 2a+2c=4\ \Rightarrow\ a+c=2$<br>$(2)-(1)$: $\ 2b+2d=4\ \Rightarrow\ b+d=2$</div>Hệ $4$ ẩn tách thành các cặp $(a,c)$ và $(b,d)$.`,
            say: "Mẹo cặp đối xứng. Cộng phương trình hai với phương trình một: các số hạng b và d triệt tiêu, còn hai a cộng hai c bằng bốn, tức a cộng c bằng hai. Trừ phương trình hai cho phương trình một: các số hạng a và c triệt tiêu, còn hai b cộng hai d bằng bốn, tức b cộng d bằng hai. Lý do: đa thức tại một và trừ một, phần bậc chẵn giữ nguyên, phần bậc lẻ đổi dấu. Bốn ẩn đã tách thành hai cặp." },
          { html: R`Từ đó $a=2-c$ và $b=2-d$. Thế vào $(3)$:<div class="callout">$(2-c)+2(2-d)+4c+8d=3$<br>$6+3c+6d=3$</div>$$c+2d=-1\quad(5)$$`,
            say: "Rút a bằng hai trừ c, và b bằng hai trừ d. Thế vào phương trình ba: hai trừ c, cộng hai nhân hai trừ d, cộng bốn c, cộng tám d, bằng ba. Gom các số: hai cộng bốn bằng sáu. Gom hệ số của c: trừ một cộng bốn bằng ba. Gom hệ số của d: trừ hai cộng tám bằng sáu. Vậy sáu cộng ba c cộng sáu d bằng ba, suy ra ba c cộng sáu d bằng trừ ba, chia ba được c cộng hai d bằng trừ một." },
          { html: R`Thế vào $(4)$:<div class="callout">$(2-c)+3(2-d)+9c+27d=16$<br>$8+8c+24d=16$</div>$$c+3d=1\quad(6)$$`,
            say: "Thế vào phương trình bốn: hai trừ c, cộng ba nhân hai trừ d, cộng chín c, cộng hai mươi bảy d, bằng mười sáu. Hằng số: hai cộng sáu bằng tám. Hệ số của c: trừ một cộng chín bằng tám. Hệ số của d: trừ ba cộng hai mươi bảy bằng hai mươi bốn. Vậy tám cộng tám c cộng hai mươi bốn d bằng mười sáu, suy ra tám c cộng hai mươi bốn d bằng tám, chia tám được c cộng ba d bằng một." },
          { html: R`$(6)-(5)$: $\ d=1-(-1)=2$.<div class="callout">$c=-1-2d=-5$<br>$a=2-c=7$<br>$b=2-d=0$</div>`,
            say: "Giải hai phương trình năm và sáu. Lấy phương trình sáu trừ phương trình năm: c cộng ba d trừ c cộng hai d bằng một trừ trừ một, tức d bằng hai. Từ phương trình năm, c bằng trừ một trừ hai d, bằng trừ một trừ bốn, bằng trừ năm. Rồi a bằng hai trừ c, bằng hai cộng năm, bằng bảy. Và b bằng hai trừ d, bằng hai trừ hai, bằng không." },
          { html: R`$$P(X)=2X^3-5X^2+7$$<div class="callout">Thử: $P(-1)=-2-5+7=0$ ✔, $P(1)=2-5+7=4$ ✔<br>$P(2)=16-20+7=3$ ✔, $P(3)=54-45+7=16$ ✔</div>`,
            say: "Đáp số: P của X bằng hai X ba, trừ năm X bình phương, cộng bảy, vì a bằng bảy, b bằng không, c bằng trừ năm, d bằng hai. Thử lại cả bốn điểm. P của trừ một: trừ hai trừ năm cộng bảy bằng không, đúng. P của một: hai trừ năm cộng bảy bằng bốn, đúng. P của hai: mười sáu trừ hai mươi cộng bảy bằng ba, đúng. P của ba: năm mươi tư trừ bốn mươi lăm cộng bảy bằng mười sáu, đúng." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 2 ================= */
      { sec: "Ý b) — Cách 2: đa thức Lagrange (≈ 7 phút)", title: "Nút x = −1 có y = 0 nên bỏ được một số hạng", scenes: [
        { title: "Lập các L và ghép lại", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b), Cách 2</span>Nút: $-1,1,2,3$; giá trị: $0,4,3,16$. Viết $L_1,L_2,L_3$ (bỏ $L_0$ vì $y_0=0$), ghép $P$, rút nhân tử chung $(X+1)$.</div>`,
            say: "Ý b, cách hai, Lagrange. Em hãy dừng video và thử làm: các nút là trừ một, một, hai, ba, các giá trị là không, bốn, ba, mười sáu. Vì giá trị tại nút trừ một bằng không nên số hạng đầu biến mất, em chỉ cần ba đa thức L. Hãy viết ba đa thức đó, ghép lại, và để ý có nhân tử chung X cộng một. Chú ý dấu của các mẫu số.", wait: 60 },
          { html: R`Nút $x=1$: $L_1=\dfrac{(X+1)(X-2)(X-3)}{(1+1)(1-2)(1-3)}$<div class="callout">Mẫu: $2\cdot(-1)\cdot(-2)=4$</div>$$4L_1=(X+1)(X-2)(X-3)$$`,
            say: "Đa thức L một, nút x bằng một. Bỏ nút một, lấy ba nút còn lại: trừ một, hai, ba. Tử số là X cộng một nhân X trừ hai nhân X trừ ba. Mẫu số là giá trị tử tại X bằng một: hai nhân trừ một nhân trừ hai, bằng bốn. Hệ số y là bốn, nên y một nhân L một bằng bốn chia bốn nhân tử số, tức chính tử số X cộng một nhân X trừ hai nhân X trừ ba." },
          { html: R`Nút $x=2$: $L_2=\dfrac{(X+1)(X-1)(X-3)}{(2+1)(2-1)(2-3)}$<div class="callout">Mẫu: $3\cdot1\cdot(-1)=-3$</div>$$3L_2=-(X+1)(X-1)(X-3)$$`,
            say: "Đa thức L hai, nút x bằng hai. Tử số là X cộng một nhân X trừ một nhân X trừ ba. Mẫu số: ba nhân một nhân trừ một, bằng trừ ba. Hệ số y là ba, nên y hai nhân L hai bằng ba chia trừ ba nhân tử số, tức trừ tử số. Em chú ý dấu trừ này, nó rất dễ rơi mất." },
          { html: R`Nút $x=3$: $L_3=\dfrac{(X+1)(X-1)(X-2)}{(3+1)(3-1)(3-2)}$<div class="callout">Mẫu: $4\cdot2\cdot1=8$</div>$$16L_3=2(X+1)(X-1)(X-2)$$`,
            say: "Đa thức L ba, nút x bằng ba. Tử số là X cộng một nhân X trừ một nhân X trừ hai. Mẫu số: bốn nhân hai nhân một, bằng tám. Hệ số y là mười sáu, nên y ba nhân L ba bằng mười sáu chia tám nhân tử số, tức hai lần tử số. Vậy ba số hạng đều có nhân tử chung X cộng một." },
          { html: R`$$P=(X+1)\Big[(X-2)(X-3)-(X-1)(X-3)+2(X-1)(X-2)\Big]$$Hai số hạng đầu: $(X-3)\big[(X-2)-(X-1)\big]=-(X-3)$.`,
            say: "Ghép ba số hạng và đặt X cộng một ra ngoài. Trong ngoặc là X trừ hai nhân X trừ ba, trừ X trừ một nhân X trừ ba, cộng hai nhân X trừ một nhân X trừ hai. Hai số hạng đầu có chung X trừ ba, nên bằng X trừ ba nhân X trừ hai trừ X trừ một. Hiệu trong ngoặc vuông là trừ một. Vậy hai số hạng đầu bằng trừ X trừ ba." },
          { html: R`Trong ngoặc: $-(X-3)+2(X^2-3X+2)=2X^2-7X+7$.$$P=(X+1)(2X^2-7X+7)=2X^3-5X^2+7$$<div class="callout">Trùng Cách 1 ✔ (nhờ tính duy nhất ở ý a).</div>`,
            say: "Cộng với số hạng thứ ba: trừ X cộng ba, cộng hai nhân X bình phương trừ ba X cộng hai, bằng hai X bình phương, trừ bảy X, cộng bảy. Nhân với X cộng một: hai X ba, trừ bảy X bình phương, cộng bảy X, cộng hai X bình phương, trừ bảy X, cộng bảy. Thu gọn, hai X ba trừ năm X bình phương cộng bảy. Trùng với cách một, đúng như tính duy nhất ở ý a. Cách này chậm hơn vì phải xử lý mẫu số và dấu." }
        ]}
      ]},

      /* ================= Ý B — CÁCH 3 ================= */
      { sec: "Ý b) — Cách 3: sai phân chia Newton, ngoài giáo trình (≈ 5 phút)", title: "Bảng ba hàng sai phân rồi viết đa thức", scenes: [
        { title: "Lập bảng sai phân chia", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Ý b), Cách 3</span>Lập bảng sai phân chia từ các nút $-1,1,2,3$ với $y=0,4,3,16$. Chú ý <b>chia cho hiệu hoành độ ngoài cùng</b> ở mỗi cấp.</div>`,
            say: "Ý b, cách ba, sai phân chia Newton, ngoài giáo trình. Em hãy dừng video và thử làm: lập bảng sai phân chia từ các nút trừ một, một, hai, ba với giá trị không, bốn, ba, mười sáu. Chú ý ở mỗi cấp, ta chia cho hiệu của hai hoành độ ngoài cùng, vì các nút không cách đều, nên không chia cho một như bảng sai phân thường.", wait: 60 },
          { html: R`Cấp 1:<div class="callout">$f[-1,1]=\dfrac{4-0}{1-(-1)}=2$<br>$f[1,2]=\dfrac{3-4}{2-1}=-1$<br>$f[2,3]=\dfrac{16-3}{3-2}=13$</div>`,
            say: "Sai phân chia cấp một. Giữa nút trừ một và một: bốn trừ không, chia một trừ trừ một, bằng bốn chia hai, bằng hai. Giữa nút một và hai: ba trừ bốn, chia hai trừ một, bằng trừ một. Giữa nút hai và ba: mười sáu trừ ba, chia ba trừ hai, bằng mười ba. Ba số: hai, trừ một, mười ba." },
          { html: R`Cấp 2 (chia cho hiệu hai hoành độ ngoài cùng):<div class="callout">$f[-1,1,2]=\dfrac{-1-2}{2-(-1)}=\dfrac{-3}{3}=-1$<br>$f[1,2,3]=\dfrac{13-(-1)}{3-1}=\dfrac{14}2=7$</div>`,
            say: "Sai phân chia cấp hai. Cho ba nút trừ một, một, hai: lấy số thứ hai trừ số thứ nhất ở cấp một, là trừ một trừ hai, bằng trừ ba, chia hiệu hoành độ ngoài cùng là hai trừ trừ một, bằng ba, được trừ một. Cho ba nút một, hai, ba: mười ba trừ trừ một, bằng mười bốn, chia ba trừ một bằng hai, được bảy. Hai số: trừ một và bảy." },
          { html: R`Cấp 3:<div class="callout">$f[-1,1,2,3]=\dfrac{7-(-1)}{3-(-1)}=\dfrac84=2$</div>Số đầu mỗi cấp: $y_0=0$, $\ 2$, $\ -1$, $\ 2$.`,
            say: "Sai phân chia cấp ba. Lấy bảy trừ trừ một, bằng tám, chia ba trừ trừ một, bằng bốn, được hai. Vậy ta có bốn số đầu mỗi cấp: y không bằng không, cấp một là hai, cấp hai là trừ một, cấp ba là hai. Em để ý số cuối cùng, hai, chính là hệ số cao nhất của đa thức, đây là một cách kiểm tra rất nhanh." },
          { html: R`$$P=0+2(X+1)-(X+1)(X-1)+2(X+1)(X-1)(X-2)$$$$=2X+2-X^2+1+2(X^3-2X^2-X+2)$$$$P(X)=2X^3-5X^2+7$$`,
            say: "Viết đa thức theo Newton. Số hạng đầu bằng không. Cộng hai nhân X cộng một. Cộng trừ một nhân X cộng một nhân X trừ một. Cộng hai nhân X cộng một nhân X trừ một nhân X trừ hai. Khai triển: hai X cộng hai, trừ X bình phương cộng một, cộng hai nhân X ba trừ hai X bình phương trừ X cộng hai. Gom lại ta được hai X ba, trừ năm X bình phương, cộng bảy. Trùng cả hai cách trước." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Phần</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td></tr><tr><td>a) Duy nhất: đếm nghiệm</td><td>đa thức</td><td>≈ 3 phút</td></tr><tr><td>a) Tồn tại: hệ / Lagrange</td><td>Ch. II §3.7</td><td>≈ 3–4 phút</td></tr><tr><td>b) 1. Lập hệ + mẹo ±1</td><td>Ch. II §3.5</td><td>≈ 6 phút</td></tr><tr><td>b) 2. Lagrange</td><td>ngoài sách</td><td>≈ 7 phút</td></tr><tr><td>b) 3. Sai phân chia</td><td>ngoài sách</td><td>≈ 5 phút</td></tr></table>`,
            say: "Bảng so sánh. Ý a, phần duy nhất, đếm nghiệm, khoảng ba phút, chỉ cần kiến thức đa thức phổ thông. Phần tồn tại, bằng hệ khả nghịch hoặc Lagrange, ba đến bốn phút. Ý b, cách một, lập hệ với mẹo cặp một và trừ một, chương hai, khoảng sáu phút. Cách hai, Lagrange, khoảng bảy phút vì mẫu số và dấu. Cách ba, sai phân chia, ngoài giáo trình, khoảng năm phút." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Chứng minh:</b> duy nhất bằng “đa thức bậc $\le n$ có $n+1$ nghiệm thì bằng $0$”; tồn tại bằng Lagrange (hoặc Vandermonde khả nghịch). <b>Phần tính:</b> Cách 1 với <b>mẹo cặp $\pm1$</b> — đúng kiến thức giáo trình, dễ thử lại.</div>`,
            say: "Cho bài này. Phần chứng minh: duy nhất bằng đếm nghiệm, tồn tại bằng Lagrange, hoặc bằng ma trận Vandermonde khả nghịch. Phần tính: cách một với mẹo cặp một và trừ một, vì dùng đúng kiến thức giáo trình, và dễ thử lại nhất. Cách ba, sai phân chia, chỉ nên dùng để kiểm hoặc khi em đã thuộc, vì ngoài giáo trình, giám khảo có thể không quen." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>① “Chứng minh tồn tại duy nhất” ⇒ <b>hai phần</b>: duy nhất (đếm nghiệm của hiệu) + tồn tại (Lagrange / hệ khả nghịch).<br>② Có cặp nút đối xứng $\pm a$ ⇒ <b>cộng, trừ</b> hai phương trình.<br>③ Có nút với $y=0$ ⇒ $P$ chia hết cho $(X-x_i)$.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: đề nói chứng minh tồn tại duy nhất thì viết hai phần riêng: duy nhất bằng đếm nghiệm của hiệu hai đa thức, tồn tại bằng Lagrange hoặc hệ khả nghịch. Hai: có cặp nút đối xứng, cộng và trừ hai phương trình để tách phần chẵn lẻ. Ba: có nút mà giá trị bằng không, đa thức chia hết cho X trừ nút đó, em đặt nhân tử chung ra ngoài, như ta đã làm ở cách hai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và các bẫy", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại hai nút</span>$P(-1)=-2-5+7=0$, $\ P(3)=54-45+7=16$ ✔. Thử thêm $P(1)=4$, $P(2)=3$ nếu còn thời gian.</div><div class="callout">Nút $x=-1$ có $y=0$ ⇒ $P$ chia hết cho $X+1$: $2X^3-5X^2+7=(X+1)(2X^2-7X+7)$ ✔.</div>`,
            say: "Mẹo thứ nhất, thử lại. Chọn hai điểm dễ nhất: P của trừ một bằng trừ hai trừ năm cộng bảy bằng không, đúng. P của ba bằng năm mươi tư trừ bốn mươi lăm cộng bảy bằng mười sáu, đúng. Thêm một kiểm tra thông minh: vì P của trừ một bằng không nên P chia hết cho X cộng một, và ta đã thấy phân tích này ở cách hai. Đó là một lần kiểm tra chéo giữa hai cách." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Hệ số cao nhất</span>Hệ số cao nhất của $P$ $=$ <b>sai phân chia cấp cao nhất</b> $=2$ ✔. Đáp số có $d=2$.</div><div class="box sum"><span class="lbl">⚡ Tổng hệ số</span>$P(1)=a+b+c+d=7+0-5+2=4$ ✔ (đúng bằng $y$ tại $x=1$).</div>`,
            say: "Mẹo thứ hai: hệ số cao nhất của đa thức nội suy bằng sai phân chia cấp cao nhất. Ở đây là hai, và đáp số có d bằng hai, khớp nhau. Mẹo thứ ba: P của một chính là tổng các hệ số a cộng b cộng c cộng d. Với đáp số là bảy, không, trừ năm, hai, tổng bằng bốn, đúng bằng giá trị y tại X bằng một. Hai kiểm tra này mất chưa đến mười giây mỗi cái." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>① Chỉ chứng minh <b>duy nhất</b> mà quên <b>tồn tại</b> (hoặc ngược lại).<br>② Quên nêu “$R=P-Q$ có bậc $\le n$”.<br>③ Quên nêu “các $x_i$ khác nhau”.<br>④ Sai dấu mẫu Lagrange $(x_i-x_j)$.<br>⑤ Chứng minh tồn tại bằng cách giải hệ <b>số cụ thể</b> — chỉ đúng cho ý b, không cho $n$ tổng quát.</div>`,
            say: "Các bẫy hay gặp. Một: chỉ chứng minh duy nhất mà quên tồn tại, hoặc ngược lại. Hai: quên nói rằng hiệu R có bậc nhỏ hơn hoặc bằng n. Ba: quên nêu các x i khác nhau, trong khi đó là điều kiện then chốt. Bốn: sai dấu ở mẫu số Lagrange. Năm: chứng minh tồn tại bằng cách giải hệ với số cụ thể của ý b, trong khi ý a là n tổng quát, phải dùng lập luận chung." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 31", scenes: [
        { title: "Tóm tắt đáp số", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Phần</b></td><td><b>Ý chính</b></td></tr><tr><td>a) Duy nhất</td><td>$R=P-Q$ bậc $\le n$, $n+1$ nghiệm ⇒ $R=0$</td></tr><tr><td>a) Tồn tại</td><td>$Va=0$ chỉ nghiệm $0$ ⇒ $V$ khả nghịch; hoặc Lagrange</td></tr><tr><td>b) Hệ</td><td>$a+c=2$, $b+d=2$, $c+2d=-1$, $c+3d=1$</td></tr><tr><td>b) Đáp số</td><td>$a=7,b=0,c=-5,d=2$</td></tr></table><div class="callout">$P(X)=2X^3-5X^2+7$.</div>`,
            say: "Tóm tắt đáp số Bài ba mươi mốt. Ý a, duy nhất: hiệu hai đa thức có bậc nhỏ hơn hoặc bằng n và n cộng một nghiệm nên bằng không. Tồn tại: hệ thuần nhất chỉ có nghiệm không nên ma trận Vandermonde khả nghịch, hoặc viết thẳng đa thức Lagrange. Ý b: hệ cho a cộng c bằng hai, b cộng d bằng hai, c cộng hai d bằng trừ một, c cộng ba d bằng một. Nghiệm a bằng bảy, b bằng không, c bằng trừ năm, d bằng hai. Đa thức là hai X ba trừ năm X bình phương cộng bảy." },
          { html: R`<div class="callout">🎯 Đề thi: “chứng minh tồn tại duy nhất” = <b>hai phần</b> (đếm nghiệm + Lagrange hoặc hệ khả nghịch). Phần tính: <b>đặt hệ số làm ẩn</b>, <b>mẹo cặp $\pm1$</b>, rồi thử $P(-1)$, $P(3)$ và hệ số cao nhất.</div>`,
            say: "Chiến lược thi cho bài này. Với phần chứng minh, luôn tách thành hai phần: duy nhất bằng đếm nghiệm của hiệu hai đa thức, tồn tại bằng Lagrange hoặc bằng hệ có ma trận khả nghịch, và nhớ nêu các số x i khác nhau. Với phần tính, đặt hệ số làm ẩn, tận dụng cặp nút đối xứng để giảm hệ, rồi thử lại tại các nút và so hệ số cao nhất. Chúc em học tốt và làm bài thi thật tự tin." }
        ]}
      ]}
    ]
  };
})();
