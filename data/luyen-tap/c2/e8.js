/* Video giải bài — Chương 2, e8: Bài 8 — Giáo trình (cột 0 và hai cột bằng nhau của tích) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e8"] = {
    id: "g-e8", title: "Bài 8 — chứng minh tích AB có cột bằng 0, có hai cột bằng nhau: ba cách nhìn", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 8 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A,B$ là các ma trận vuông cùng cấp. Chứng minh:<br>a) Nếu $B$ có một cột bằng 0 thì $AB$ cũng vậy.<br>b) Nếu $B$ có hai cột bằng nhau thì $AB$ cũng vậy.</div>`,
            say: "Chào em. Đây là video của bài tám, chương hai. Đề cho hai ma trận vuông A và B cùng cấp. Ý a: nếu B có một cột bằng không thì A B cũng có một cột bằng không. Ý b: nếu B có hai cột bằng nhau thì A B cũng có hai cột bằng nhau. Đây là bài chứng minh, nên mục tiêu không phải là ra con số, mà là viết được một lập luận chặt chẽ, từng bước có lý do." },
          { html: R`<div class="chips"><span class="chip c1">Cho: $B$ có cột $k$ bằng 0</span><span class="chip c2">Cho: cột $k$ = cột $l$ của $B$</span><span class="chip c3">Chứng minh: cột <b>tương ứng</b> của $AB$ cũng thế</span></div><div class="callout">Chữ “<b>cũng vậy</b>” nghĩa là cùng vị trí cột: $B$ có cột $k$ bằng 0 ⇒ cột $k$ của $AB$ bằng 0.</div>`,
            say: "Gạch chân dữ kiện. Giả thiết ý a: B có cột thứ k bằng không. Kết luận cần chứng minh: cột thứ k của A B cũng bằng không. Ý b: giả thiết là cột k và cột l của B bằng nhau; kết luận là cột k và cột l của A B bằng nhau. Chữ cũng vậy ở đây nghĩa là cùng vị trí cột. Đọc đúng chỗ này em mới viết được kết luận đúng, chứ không phải một cột nào đó bất kỳ." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 2 — tính chất cột của tích", kind: "recall", steps: [
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận ra Dạng 2 (loại chứng minh)</span>Đề nói về <b>cột</b> (hoặc <b>dòng</b>) của tích $AB$: có cột 0, hai cột bằng nhau, cột là tổ hợp… ⇒ dùng “cột $k$ của $AB$ = $A\cdot$ cột $k$ của $B$” (nhận xét tr. 32).</div>`,
            say: "Nhận diện. Bài này thuộc dạng hai, loại chứng minh tính chất dòng hoặc cột của tích. Dấu hiệu nhận ra: đề nói về cột, hoặc dòng, của ma trận tích A B. Công cụ gần như luôn dùng là nhận xét trang ba mươi hai: cột thứ k của A B bằng ma trận A nhân với cột thứ k của B. Chỉ cần thấy chữ cột kèm tích hai ma trận, em nên nghĩ ngay đến công cụ này." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: theo cột — $AB=(Ab_1\ \cdots\ Ab_n)$ — Ch. II tr. 32</span><span class="chip c2">Cách 2: theo phần tử $c_{ik}$ — Ch. II §2.3</span><span class="chip c3">Cách 3: nhân với vectơ đơn vị $e_k$ — Ch. II §2.3 (kết hợp)</span></div>`,
            say: "Bài này có ba cách nhìn. Cách một: nhìn theo cột, A B bằng một hàng các cột A nhân b một, A nhân b hai, đến A nhân b n. Cách hai: nhìn theo từng phần tử, dùng công thức c i k bằng tổng a i j nhân b j k. Cách ba: nhân với vectơ đơn vị e k, dùng tính kết hợp. Ba cách cùng cho một kết luận, ta chứng minh cả hai ý a và b bằng cả ba cách." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Chỉ số, cột của tích, vectơ đơn vị", scenes: [
        { title: "Ký hiệu và cột của tích", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — ký hiệu chỉ số</span>$A=(a_{ij})$, $B=(b_{jk})$, $AB=(c_{ik})$, cấp $n$.$$c_{ik}=\sum_{j=1}^{n}a_{ij}b_{jk}$$Chỉ số thứ nhất = <b>dòng</b>, chỉ số thứ hai = <b>cột</b>.</div>`,
            say: "Nhắc lại lý thuyết và ký hiệu. Chương hai, mục hai chấm ba. Với A bằng a i j, B bằng b j k, tích A B bằng c i k, tất cả cấp n nhân n. Phần tử c i k bằng tổng, j chạy từ một đến n, của a i j nhân b j k. Em chú ý quy ước chỉ số: chỉ số thứ nhất là số dòng, chỉ số thứ hai là số cột. Vậy b j k là phần tử ở dòng j, cột k của B." },
          { html: R`<div class="box def"><span class="lbl">Cột $k$ của $B$</span>$$b_k=\begin{pmatrix}b_{1k}\\b_{2k}\\\vdots\\b_{nk}\end{pmatrix},\qquad B=(b_1\ \ b_2\ \cdots\ b_n)$$</div>`,
            say: "Ký hiệu cột. Cột thứ k của B là vectơ b k, gồm các phần tử b một k, b hai k, đến b n k, xếp thành một cột. Ma trận B viết theo cột là b một, b hai, đến b n, đặt cạnh nhau. Ví dụ ý a nói b k bằng vectơ không, nghĩa là mọi phần tử b j k đều bằng không với j từ một đến n. Còn ý b nói b k bằng b l, nghĩa là b j k bằng b j l với mọi j." },
          { html: R`<div class="box pf"><span class="lbl">Vì sao cột $k$ của $AB$ = $A\,b_k$?</span>Cột $k$ của $AB$ có thành phần thứ $i$ là $c_{ik}=\sum_j a_{ij}b_{jk}$ = (dòng $i$ của $A$) $\cdot\,b_k$. Đó chính là thành phần thứ $i$ của $A\,b_k$.</div>`,
            say: "Vì sao cột k của A B bằng A nhân b k? Thành phần thứ i của cột k của A B là c i k, bằng tổng a i j nhân b j k. Biểu thức này là dòng i của A nhân vô hướng với cột b k. Nhưng đó cũng chính là thành phần thứ i của tích A nhân b k. Hai vectơ có mọi thành phần bằng nhau nên bằng nhau. Đây là nhận xét trang ba mươi hai, và nó là then chốt của cả bài." },
          { html: R`<div class="box thm"><span class="lbl">Vectơ đơn vị $e_k$ và tính kết hợp</span>$e_k$ = cột có số 1 ở vị trí $k$, còn lại 0. Khi đó $B\,e_k=b_k$ (cột $k$ của $B$).<br>$A\cdot0=0$, $\ A(x-y)=Ax-Ay$, $\ (AB)x=A(Bx)$.</div>`,
            say: "Hai công cụ bổ sung cho cách ba. Vectơ đơn vị e k là cột có số một ở vị trí k, còn lại là không. Nhân ma trận B với e k cho đúng cột k của B, vì chỉ có cột k được nhân với một, các cột khác nhân với không. Tính chất khác: A nhân không bằng không, A nhân hiệu hai vectơ bằng hiệu hai tích, và tính kết hợp, A B nhân x bằng A nhân, B x. Ta sẽ dùng chúng ở cách ba." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Theo cột: AB = (Ab₁ … Abₙ)", title: "Cột k của AB bằng A nhân cột k của B (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $B=(b_1\ \cdots\ b_n)$. Hãy viết $AB$ theo cột, rồi chứng minh ý a) và ý b) chỉ bằng một dòng mỗi ý.</div>`,
            say: "Cách một, theo cột. Em hãy dừng video và thử làm theo cách này trước. Viết B theo các cột b một đến b n. Hãy viết A B theo cột, dựa vào nhận xét trang ba mươi hai. Sau đó thử chứng minh ý a và ý b, mỗi ý chỉ cần một đến hai dòng. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Viết $B=(b_1\ b_2\ \cdots\ b_n)$ theo cột.</span></div><div class="step"><b class="n">2</b><span>Theo nhận xét tr. 32 (mục 2.3): $$AB=(Ab_1\ \ Ab_2\ \cdots\ Ab_n)$$</span></div>`,
            say: "Bước một: viết B theo cột, b một, b hai, đến b n. Bước hai: theo nhận xét trang ba mươi hai, mục hai chấm ba, mỗi cột của A B là A nhân với cột tương ứng của B. Vậy A B bằng hàng gồm A b một, A b hai, đến A b n. Cột thứ k của tích là A b k, và chỉ phụ thuộc vào cột thứ k của B, không phụ thuộc vào các cột khác của B." },
          { html: R`<div class="box pf"><span class="lbl">Ý a)</span>Giả sử $b_k=0$. Khi đó cột $k$ của $AB$ là $Ab_k=A\cdot0=0$.</div>`,
            say: "Ý a. Giả sử B có cột thứ k bằng không, tức là b k bằng không. Khi đó cột thứ k của A B là A b k, bằng A nhân không, bằng không. Lý do A nhân không bằng không: mỗi thành phần của A nhân không là tổng các a i j nhân không, mà mỗi số hạng đều bằng không. Vậy cột thứ k của A B bằng không, đúng như phải chứng minh." },
          { html: R`<div class="callout">Ý a) xong trong <b>một dòng</b>: $b_k=0\ \Rightarrow\ Ab_k=0$. Vị trí cột không đổi: cột $k$ của $B$ ⇒ cột $k$ của $AB$.</div><div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Giả sử cột $k$ và cột $l$ của $B$ bằng nhau. So sánh $Ab_k$ và $Ab_l$.</div>`,
            say: "Tới ý b. Em hãy dừng video và thử làm theo cách này trước. Giả sử cột k và cột l của B bằng nhau, tức là b k bằng b l. Hãy so sánh cột k và cột l của A B, tức là A b k và A b l. Gợi ý: hai vectơ bằng nhau thì A nhân từng vectơ cho cùng một kết quả. Em làm xong thì bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="box pf"><span class="lbl">Ý b)</span>Giả sử $b_k=b_l$. Cột $k$ của $AB$ là $Ab_k$, cột $l$ là $Ab_l$. Vì $b_k=b_l$ nên $$Ab_k=Ab_l.$$ Vậy cột $k$ và cột $l$ của $AB$ bằng nhau.</div>`,
            say: "Ý b. Giả sử cột k và cột l của B bằng nhau, tức là b k bằng b l. Cột k của A B là A b k, cột l của A B là A b l. Vì hai vectơ b k và b l là một, nên nhân A vào hai vectơ đó cho cùng một kết quả: A b k bằng A b l. Vậy cột k và cột l của A B bằng nhau. Lập luận chỉ cần một câu vì phép nhân bên trái với A là một phép biến đổi xác định trên từng cột." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1</span>Cả hai ý đúng vì <b>cột $k$ của $AB$ chỉ phụ thuộc vào cột $k$ của $B$</b>: $A$ “xử lý” từng cột của $B$ một cách riêng rẽ.</div>`,
            say: "Kết luận cách một. Cả hai ý đều đúng vì cột thứ k của A B chỉ phụ thuộc vào cột thứ k của B. Ma trận A xử lý từng cột của B một cách riêng rẽ. Cột nào của B bằng không thì cột đó của tích bằng không, hai cột nào của B bằng nhau thì hai cột đó của tích bằng nhau. Cách này gọn nhất, mỗi ý chỉ khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Theo phần tử c_ik", title: "Dùng công thức tổng, chỉ số rõ ràng (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Viết $c_{ik}=\sum_ja_{ij}b_{jk}$. Ý a: giả thiết nói gì về $b_{jk}$? Ý b: giả thiết nói gì về $b_{jk}$ và $b_{jl}$?</div>`,
            say: "Cách hai, theo từng phần tử. Em hãy dừng video và thử làm theo cách này trước. Viết công thức c i k bằng tổng a i j nhân b j k. Với ý a, em dịch giả thiết cột k bằng không thành điều kiện về các số b j k. Với ý b, em dịch giả thiết cột k bằng cột l thành điều kiện về các số b j k và b j l. Sau đó thay vào công thức tổng.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Cột $k$ của $B$ bằng 0 $\iff$ $b_{jk}=0$ với <b>mọi</b> $j=1,\dots,n$.</span></div><div class="step"><b class="n">2</b><span>Cột $k$ của $AB$ có thành phần $c_{ik}$, $i=1,\dots,n$.</span></div>`,
            say: "Ý a. Bước một: dịch giả thiết. Cột k của B bằng không nghĩa là phần tử b j k bằng không với mọi j từ một đến n. Bước hai: để chứng minh cột k của A B bằng không, ta phải chứng minh phần tử c i k bằng không với mọi i từ một đến n. Em thấy ta cố định chỉ số cột k và cho chỉ số dòng i chạy." },
          { html: R`$$c_{ik}=\sum_{j=1}^{n}a_{ij}\,b_{jk}=\sum_{j=1}^{n}a_{ij}\cdot0=0\qquad\forall\,i$$<div class="callout">Mỗi số hạng có thừa số $b_{jk}=0$ nên bằng 0. Vậy cột $k$ của $AB$ bằng 0 ⇒ ý a) đúng.</div>`,
            say: "Thay vào công thức. Với mỗi i cố định, c i k bằng tổng a i j nhân b j k. Mỗi số hạng có thừa số b j k bằng không, nên bằng không, và tổng các số không bằng không. Vậy c i k bằng không với mọi i, tức là cột thứ k của A B bằng không. Ý a được chứng minh. Chú ý: ta không cần biết gì về A, chỉ dùng giả thiết của B." },
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>Giả thiết: $b_{jk}=b_{jl}$ với mọi $j$. Chứng minh $c_{ik}=c_{il}$ với mọi $i$.</div>`,
            say: "Ý b. Em hãy dừng video và thử làm theo cách này trước. Giả thiết cột k bằng cột l nghĩa là b j k bằng b j l với mọi j. Cần chứng minh c i k bằng c i l với mọi i. Gợi ý: viết c i k theo công thức tổng rồi thay b j k bằng b j l trong từng số hạng. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`$$c_{ik}=\sum_{j}a_{ij}b_{jk}\overset{b_{jk}=b_{jl}}{=}\sum_{j}a_{ij}b_{jl}=c_{il}\qquad\forall\,i$$<div class="callout">Thay $b_{jk}$ bằng $b_{jl}$ <b>trong từng số hạng</b>, rồi nhận ra đúng công thức của $c_{il}$.</div>`,
            say: "Ý b. Với mỗi i cố định, c i k bằng tổng a i j nhân b j k. Vì b j k bằng b j l với mọi j, ta thay từng số hạng, được tổng a i j nhân b j l. Đây chính là công thức của c i l. Vậy c i k bằng c i l với mọi i, nghĩa là cột k và cột l của A B bằng nhau. Chú ý thay trong từng số hạng, không phải thay cả tổng một lần." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ số, $n=2$</span>$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}2&2\\5&5\end{pmatrix}$ ⇒ $AB=\begin{pmatrix}12&12\\26&26\end{pmatrix}$.<br>$c_{11}=1\cdot2+2\cdot5=12=c_{12}$.</div>`,
            say: "Ví dụ số để thấy rõ. Lấy A là một, hai, ba, bốn và B có hai cột bằng nhau: hai, năm và hai, năm. Phần tử c một một bằng một nhân hai cộng hai nhân năm, bằng mười hai. Phần tử c một hai bằng một nhân hai cộng hai nhân năm, cũng mười hai. Dòng hai: ba nhân hai cộng bốn nhân năm bằng hai mươi sáu, ở cả hai cột. Vậy A B là mười hai, mười hai, hai mươi sáu, hai mươi sáu: hai cột bằng nhau." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Nhân với vectơ đơn vị e_k", title: "(AB)e_k = A(Be_k) (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng $Be_k=b_k$ và $(AB)e_k=A(Be_k)$. Ý a: tính $(AB)e_k$ khi $b_k=0$. Ý b: tính $(AB)(e_k-e_l)$ khi $b_k=b_l$.</div>`,
            say: "Cách ba, dùng vectơ đơn vị. Em hãy dừng video và thử làm theo cách này trước. Nhớ rằng B nhân e k cho cột k của B, và tính kết hợp cho A B nhân e k bằng A nhân, B e k. Ý a: tính A B nhân e k khi cột k của B bằng không. Ý b: xét hiệu e k trừ e l và tính A B nhân hiệu đó khi cột k bằng cột l. Làm xong em bấm tiếp.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$Me_k$ = cột $k$ của $M$ với <b>mọi</b> ma trận $M$. Áp dụng cho $M=AB$: $(AB)e_k$ = cột $k$ của $AB$.</span></div>`,
            say: "Bước một. Với mọi ma trận M, nhân M với e k cho đúng cột thứ k của M. Áp dụng cho M bằng A B: A B nhân e k chính là cột thứ k của A B. Như vậy, để biết cột k của A B bằng không hay không, ta chỉ cần tính A B nhân e k. Áp dụng tiếp cho M bằng B: B nhân e k là cột k của B." },
          { html: R`<div class="box pf"><span class="lbl">Ý a)</span>$b_k=0$ nên $Be_k=0$. Do đó $$(AB)e_k=A(Be_k)=A\cdot0=0.$$ Cột $k$ của $AB$ bằng 0.</div>`,
            say: "Ý a. Vì cột k của B bằng không nên B nhân e k bằng không. Theo tính kết hợp, A B nhân e k bằng A nhân, B e k, bằng A nhân không, bằng không. Mà A B nhân e k là cột thứ k của A B. Vậy cột thứ k của A B bằng không. Ý a được chứng minh. Em thấy lập luận gồm đúng ba mệnh đề nối nhau bằng dấu bằng." },
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — ý b)</span>$B(e_k-e_l)=Be_k-Be_l=b_k-b_l=$ ? Rồi tính $(AB)(e_k-e_l)$.</div>`,
            say: "Ý b. Em hãy dừng video và thử làm theo cách này trước. Tính B nhân hiệu e k trừ e l, bằng B e k trừ B e l, bằng b k trừ b l. Giả thiết b k bằng b l cho kết quả gì? Sau đó tính A B nhân cùng hiệu đó bằng tính kết hợp, rồi giải thích kết quả này nói gì về cột k và cột l của A B.", wait: 60 },
          { html: R`$$B(e_k-e_l)=b_k-b_l=0\ \Rightarrow\ (AB)(e_k-e_l)=A\cdot0=0$$$$\text{cột }k\text{ của }AB\ -\ \text{cột }l\text{ của }AB=0$$`,
            say: "Ý b. Vì b k bằng b l nên B nhân e k trừ e l bằng b k trừ b l, bằng không. Theo tính kết hợp, A B nhân e k trừ e l bằng A nhân, B nhân e k trừ e l, bằng A nhân không, bằng không. Mặt khác A B nhân e k trừ e l bằng cột k của A B trừ cột l của A B. Hiệu này bằng không nên hai cột bằng nhau. Ý b được chứng minh." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chọn", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 theo cột</td><td>Ch. II tr. 32</td><td>≈ 1 phút</td><td>🏆 mọi bài “cột của tích”</td></tr><tr><td>2 phần tử $c_{ik}$</td><td>Ch. II §2.3</td><td>≈ 2 phút</td><td>Không nhớ tr. 32</td></tr><tr><td>3 vectơ $e_k$</td><td>Ch. II §2.3 (kết hợp)</td><td>≈ 1 phút</td><td>Thích đại số vectơ</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, theo cột, dựa vào nhận xét trang ba mươi hai, khoảng một phút. Cách hai, theo từng phần tử c i k, khoảng hai phút vì phải viết chỉ số và tổng. Cách ba, dùng vectơ đơn vị e k, khoảng một phút, rất gọn nếu em đã quen với tính kết hợp và vectơ đơn vị. Cả ba đều đúng, chênh lệch chủ yếu ở độ dài lập luận." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: mỗi ý một dòng. Chỉ cần trích câu: “cột $k$ của $AB$ bằng $A$ nhân cột $k$ của $B$” (nhận xét tr. 32). Cách 2 làm lời giải dự phòng nếu không nhớ nhận xét ấy.</div>`,
            say: "Cho bài này, thầy chọn cách một. Mỗi ý chỉ một đến hai dòng, chỉ cần trích dẫn câu: cột k của A B bằng A nhân cột k của B, theo nhận xét trang ba mươi hai. Người chấm bài biết nhận xét này nên sẽ chấp nhận ngay. Cách hai là phương án dự phòng: nếu em quên nhận xét, em vẫn chứng minh được từ định nghĩa c i k, chỉ chậm hơn một chút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài chứng minh tính chất dòng/cột của tích</span>① Đề nói về <b>cột</b> của $AB$ ⇒ nhìn $AB$ theo cột ($A$ nhân cột của $B$). ② Đề nói về <b>dòng</b> ⇒ nhìn theo dòng ((dòng của $A$) nhân $B$). ③ Quên nhận xét ⇒ viết $c_{ik}$ ra.</div>`,
            say: "Quy tắc chung cho bài tương tự. Một: đề nói về cột của A B thì nhìn A B theo cột, A nhân từng cột của B. Hai: đề nói về dòng của A B thì nhìn theo dòng, từng dòng của A nhân với B. Ba: nếu quên nhận xét thì viết ngay công thức c i k ra và chỉ ra thừa số nào bằng không hoặc bằng nhau. Ba quy tắc này giải được cả một họ bài." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại bằng ví dụ nhỏ và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây bằng cấp 2</span>$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}0&5\\0&6\end{pmatrix}$ (cột 1 bằng 0) ⇒ $AB=\begin{pmatrix}0&17\\0&39\end{pmatrix}$ — cột 1 vẫn bằng 0 ✔</div>`,
            say: "Mẹo thử lại hai mươi giây: chọn một ví dụ cấp hai. Lấy A là một, hai, ba, bốn và B có cột một bằng không: không, không; cột hai là năm, sáu. Cột một của A B là A nhân vectơ không, bằng không. Cột hai là A nhân năm, sáu: một nhân năm cộng hai nhân sáu bằng mười bảy; ba nhân năm cộng bốn nhân sáu bằng ba mươi chín. Vậy A B là không, mười bảy, không, ba mươi chín, cột một vẫn bằng không." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Đối xứng: dòng</span>Dòng $i$ của $AB$ = (dòng $i$ của $A$)$\cdot B$. Nên: $A$ có dòng $i$ bằng 0 ⇒ $AB$ có dòng $i$ bằng 0; $A$ có hai dòng bằng nhau ⇒ $AB$ cũng vậy.</div>`,
            say: "Mẹo thứ hai: bài này có phiên bản đối xứng cho dòng. Dòng i của A B bằng dòng i của A nhân với B. Vì vậy nếu A có một dòng bằng không thì A B có dòng tương ứng bằng không, và nếu A có hai dòng bằng nhau thì A B có hai dòng bằng nhau. Em nhớ quy tắc đơn giản: thừa số bên trái quyết định dòng của tích, thừa số bên phải quyết định cột của tích." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy: kết luận cho $BA$ — SAI</span>$B=\begin{pmatrix}0&5\\0&6\end{pmatrix}$ có cột 1 bằng 0 nhưng $BA=\begin{pmatrix}15&20\\18&24\end{pmatrix}$ <b>không</b> có cột nào bằng 0.</div>`,
            say: "Bẫy lớn nhất của bài này. Kết luận không đúng cho tích B A. Cùng ví dụ trên, B có cột một bằng không, nhưng B A bằng mười lăm, hai mươi, mười tám, hai mươi bốn, không có cột nào bằng không. Lý do: với B A, ma trận B đứng bên trái, nó quyết định dòng của tích chứ không phải cột. Thứ tự hai thừa số là quan trọng, và đề chỉ nói về A B." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp khi viết bài</span>• Quên nói <b>cùng vị trí cột</b> $k$ (kết luận mơ hồ).<br>• Ý b) quên điều kiện $k\neq l$.<br>• Viết “$AB$ có cột 0” mà không chỉ ra là cột nào.<br>• Dùng $A^{-1}$: không cần, $A$ có thể không khả nghịch.</div>`,
            say: "Các bẫy khi viết bài. Một: quên nói cùng vị trí cột k, làm kết luận mơ hồ. Hai: ở ý b quên nói k khác l, vì nếu k bằng l thì hai cột là một. Ba: chỉ viết A B có một cột bằng không mà không chỉ ra là cột nào. Bốn: dùng ma trận ngược của A, không cần và còn sai vì A có thể không khả nghịch. Bài này đúng với mọi ma trận A vuông cùng cấp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 8", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span>a) $b_k=0\Rightarrow$ cột $k$ của $AB$ là $Ab_k=0$. b) $b_k=b_l\Rightarrow Ab_k=Ab_l$: cột $k$, cột $l$ của $AB$ bằng nhau.<br>Cả hai vì: <b>cột $k$ của $AB$ = $A\cdot$ cột $k$ của $B$</b>.</div>`,
            say: "Tóm tắt bài tám. Ý a: B có cột k bằng không thì cột k của A B là A nhân không, bằng không. Ý b: B có cột k bằng cột l thì A b k bằng A b l, nên cột k và cột l của A B bằng nhau. Cả hai ý đều dựa vào một câu: cột k của A B bằng A nhân cột k của B. Ba cách là ba cách nhìn cùng một sự thật: theo cột, theo phần tử, và theo vectơ đơn vị." },
          { html: R`<div class="callout">🎯 Đề thi: thấy “<b>cột</b> của $AB$” ⇒ viết ngay “cột $k$ của $AB$ = $A b_k$ (nhận xét tr. 32)”. Kết luận phải nói rõ <b>vị trí cột</b>. Thử lại bằng ví dụ cấp 2.</div>`,
            say: "Chiến lược thi, nhắc lại một lần cuối. Thấy chữ cột của A B thì viết ngay: cột k của A B bằng A nhân b k, theo nhận xét trang ba mươi hai. Kết luận phải nói rõ vị trí cột. Có thời gian thì thử lại bằng một ví dụ cấp hai. Em nên tự viết lại cả hai ý mà không xem video, mỗi ý ba dòng, rồi đối chiếu với cách một." }
        ]}
      ]}
    ]
  };
})();
