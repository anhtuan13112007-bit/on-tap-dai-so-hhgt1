/* Video giải bài — Chương 2, e6: Bài 6 — Giáo trình (ma trận giao hoán với mọi ma trận) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e6"] = {
    id: "g-e6", title: "Bài 6 — tìm ma trận giao hoán với mọi ma trận (chọn B đặc biệt, E_ij chép cột chép dòng)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 6 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Trong $Mat_K(n)$ tìm các ma trận $A$ sao cho $AB=BA$ với mọi ma trận $B$.</div>`,
            say: "Chào em. Đây là video của bài sáu, chương hai, trong giáo trình. Đề yêu cầu: trong tập các ma trận vuông cấp n, tìm tất cả các ma trận A sao cho A nhân B bằng B nhân A, với mọi ma trận B cùng cấp. Nói cách khác, ta đi tìm những ma trận giao hoán được với tất cả các ma trận khác. Thầy sẽ đi thật chậm, nhất là ở chỗ phép nhân với ma trận E i j." },
          { html: R`<div class="chips"><span class="chip c1">Tìm TẤT CẢ ma trận $A$</span><span class="chip c2">$AB=BA$ với MỌI $B$</span><span class="chip c3">Cấp $n$ tổng quát</span></div><div class="callout">Hai việc phải làm: (1) chứng minh $A$ <b>buộc phải</b> có một dạng nào đó; (2) kiểm dạng đó <b>thật sự</b> thỏa đề.</div>`,
            say: "Thầy gạch chân ba chỗ. Thứ nhất, tìm tất cả các ma trận A, tức là phải mô tả cả một tập hợp, không phải một ví dụ. Thứ hai, điều kiện đúng với mọi ma trận B, đây là điều kiện rất mạnh. Thứ ba, cấp n là một số tự nhiên bất kỳ. Vì đề hỏi tìm tất cả, ta phải làm hai việc: chứng minh A buộc phải có một dạng, rồi kiểm dạng đó thật sự thỏa." },
          { html: R`<div class="box ex"><span class="lbl">Thử một ma trận bất kỳ</span>$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}0&1\\0&0\end{pmatrix}$:<br>$AB=\begin{pmatrix}0&1\\0&3\end{pmatrix}$, $\ BA=\begin{pmatrix}3&4\\0&0\end{pmatrix}$ — <b class="bad">khác nhau</b>.</div>`,
            say: "Trước khi giải, em thử một ma trận bất kỳ cho có cảm giác. Lấy A là một, hai, ba, bốn và B là không, một, không, không. Tính ra A nhân B bằng không, một, không, ba. Còn B nhân A bằng ba, bốn, không, không. Hai kết quả khác nhau. Vậy ma trận A này không thỏa đề. Có vẻ rất ít ma trận giao hoán được với mọi B, và ta sẽ tìm xem chính xác đó là những ma trận nào." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 3: tính chất phép nhân (không giao hoán)</span><span class="chip c2">Từ khóa: “với mọi $B$”</span><span class="chip c3">Công cụ: chọn $B$ đặc biệt</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng ba, tính chất của phép nhân ma trận, vì xoay quanh chuyện A B khác B A. Từ khóa quan trọng nhất là cụm từ với mọi B. Khi một điều kiện phải đúng với mọi B, thì nó cũng đúng với từng B cụ thể, nên ta được quyền chọn những B đơn giản nhất để rút ra thông tin về A. Đây là mẹo chung của mọi bài kiểu này." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $B=E_{ij}$ — Ch. II §2.3</span><span class="chip c2">Cách 2: $B$ chéo + $E_{1j}$ — Ch. II §2.3</span><span class="chip c3">Cách 3: $n=2$, ẩn tổng quát</span></div>`,
            say: "Có ba cách. Cách một, thử B bằng các ma trận E i j, mỗi ma trận chỉ có một phần tử bằng một, còn lại bằng không. Đây là lời giải chuẩn. Cách hai, thử B là ma trận chéo với các số khác nhau, rồi thêm các ma trận E một j. Cách ba, chỉ làm cho cấp hai với ẩn a, b, c, d, để hiểu bản chất, không thay thế được chứng minh tổng quát. Cả ba cách đều chỉ dùng kiến thức chương hai, mục hai chấm ba." },
          { html: R`<div class="box warn"><span class="lbl">Cấu trúc bài làm</span>① Điều kiện cần: $AB=BA$ với vài $B$ đặc biệt ⇒ $A=\lambda I_n$.<br>② Điều kiện đủ: $\lambda I_n$ thật sự giao hoán với mọi $B$.</div>`,
            say: "Cấu trúc bài làm, em nhớ kỹ. Bước một là điều kiện cần: dùng vài ma trận B đặc biệt để suy ra A phải có dạng lambda nhân ma trận đơn vị. Bước hai là điều kiện đủ: chứng tỏ ma trận lambda nhân đơn vị thật sự giao hoán với mọi B. Nhiều bạn chỉ làm bước một rồi dừng, và bị trừ điểm vì đề hỏi tìm các ma trận, nghĩa là phải xác định đúng tập hợp, đủ và không thừa." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Tích ma trận, ma trận $E_{ij}$, ma trận vô hướng", scenes: [
        { title: "Nhắc lại ba công cụ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.3 — định nghĩa tích</span>$AB=(c_{ik})$ với $$c_{ik}=\sum_{j=1}^{n}a_{ij}b_{jk}$$ Phần tử $(i,k)$ = (dòng $i$ của $A$) nhân (cột $k$ của $B$).</div>`,
            say: "Nhắc lại lý thuyết. Công cụ thứ nhất, chương hai, mục hai chấm ba, định nghĩa tích hai ma trận. Phần tử ở dòng i, cột k của tích bằng tổng, theo j, của a i j nhân b j k. Hiểu bằng lời: lấy dòng i của ma trận thứ nhất, nhân từng cặp với cột k của ma trận thứ hai rồi cộng lại. Tất cả bài hôm nay chỉ dùng đúng một công thức này." },
          { html: R`<div class="box def"><span class="lbl">Ma trận $E_{ij}$</span>$E_{ij}$ có phần tử $(i,j)$ bằng 1, mọi phần tử khác bằng 0. Ví dụ cấp 3: $$E_{12}=\begin{pmatrix}0&1&0\\0&0&0\\0&0&0\end{pmatrix}$$</div>`,
            say: "Công cụ thứ hai, ma trận E i j. Đó là ma trận chỉ có đúng một phần tử bằng một, nằm ở dòng i, cột j, tất cả phần tử còn lại bằng không. Ví dụ ở cấp ba, E một hai có số một ở dòng một, cột hai. Đây là những ma trận đơn giản nhất có thể, nên rất tiện để thử." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — dòng và cột của tích</span>$Ae_j$ = cột $j$ của $A$; $\,{}^te_iA$ = dòng $i$ của $A$. Mà $E_{ij}=e_i\,{}^te_j$ (cột $e_i$ nhân dòng $\,{}^te_j$).</div>`,
            say: "Công cụ thứ ba cũng từ mục hai chấm ba, ví dụ trong giáo trình. Nhân A với vectơ cơ sở e j cho ta cột j của A. Nhân vectơ cơ sở e i chuyển vị với A cho ta dòng i của A. Còn ma trận E i j chính là cột e i nhân dòng e j chuyển vị. Hai ý này sẽ giải thích vì sao nhân E i j vào A thì chép cột hoặc chép dòng." },
          { html: R`<div class="box thm"><span class="lbl">Ma trận vô hướng $\lambda I_n$</span>$(\lambda I_n)B=\lambda B=B(\lambda I_n)$ vì $I_nB=B=BI_n$ và hệ số $\lambda$ đưa ra ngoài được.</div>`,
            say: "Công cụ thứ tư, ma trận vô hướng, tức lambda nhân ma trận đơn vị. Nhân nó với B ở bên trái cho lambda nhân B, nhân ở bên phải cũng cho lambda nhân B. Lý do: ma trận đơn vị nhân B ở hai phía đều ra B, và hệ số lambda đưa ra ngoài phép nhân được. Điều này sẽ dùng cho chiều ngược lại của bài. Giờ ta bắt đầu cách một." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Thử $B=E_{ij}$", title: "Nhân với $E_{ij}$ chép cột, chép dòng (≈ 6 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $n=2$ và $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$: tính $AE_{12}$ và $E_{12}A$ rồi so sánh. Em thấy điều gì?</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Chỉ cần làm cho cấp hai: viết ma trận A với các chữ a, b, c, d, tính A nhân E một hai và E một hai nhân A, rồi so sánh từng phần tử. Em để ý xem các số của A được chép đi đâu. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Hiểu bằng số. $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$</span></div>$$AE_{12}=\begin{pmatrix}1\cdot0+2\cdot0&1\cdot1+2\cdot0\\3\cdot0+4\cdot0&3\cdot1+4\cdot0\end{pmatrix}=\begin{pmatrix}0&1\\0&3\end{pmatrix}$$`,
            say: "Bước một, hiểu bằng số cụ thể trước. Lấy A là một, hai, ba, bốn và E một hai là không, một, không, không. Tính A nhân E một hai từng phần tử. Dòng một nhân cột một: một nhân không cộng hai nhân không, bằng không. Dòng một nhân cột hai: một nhân một cộng hai nhân không, bằng một. Dòng hai nhân cột một bằng không. Dòng hai nhân cột hai: ba nhân một cộng bốn nhân không, bằng ba." },
          { html: R`<div class="callout">Kết quả $\begin{pmatrix}0&1\\0&3\end{pmatrix}$: <b>cột 2</b> là $(1,3)$ — đúng bằng <b>cột 1</b> của $A$. Cột 1 của kết quả bằng 0.</div>`,
            say: "Nhìn kết quả không, một, không, ba. Cột hai của kết quả là một và ba. Đây chính xác là cột một của ma trận A. Còn cột một của kết quả bằng toàn số không. Vậy phép nhân A với E một hai đã chép cột một của A sang cột hai, và xóa phần còn lại thành không. Em ghi nhớ hình ảnh này: nhân phải với E i j là chép cột." },
          { html: R`<div class="step"><b class="n">2</b><span>Nhân từ bên trái: $E_{12}A$</span></div>$$E_{12}A=\begin{pmatrix}0\cdot1+1\cdot3&0\cdot2+1\cdot4\\0\cdot1+0\cdot3&0\cdot2+0\cdot4\end{pmatrix}=\begin{pmatrix}3&4\\0&0\end{pmatrix}$$`,
            say: "Bước hai, nhân E một hai ở bên trái. Dòng một của E một hai là không, một nhân cột một của A là một, ba: không nhân một cộng một nhân ba, bằng ba. Nhân cột hai của A là hai, bốn: không nhân hai cộng một nhân bốn, bằng bốn. Dòng hai của E một hai toàn số không nên cả dòng hai của kết quả bằng không. Ta được ba, bốn, không, không." },
          { html: R`<div class="callout">Kết quả $\begin{pmatrix}3&4\\0&0\end{pmatrix}$: <b>dòng 1</b> là $(3,4)$ — đúng bằng <b>dòng 2</b> của $A$. Dòng 2 của kết quả bằng 0.</div>`,
            say: "Nhìn kết quả ba, bốn, không, không. Dòng một của kết quả là ba, bốn, chính là dòng hai của A. Dòng hai của kết quả bằng không. Vậy nhân E một hai ở bên trái đã chép dòng hai của A lên dòng một, phần còn lại bằng không. Tóm lại: nhân phải với E i j chép cột, nhân trái với E i j chép dòng. Hai kết quả này rõ ràng khác nhau, nên A này không thỏa đề." },
          { html: R`<div class="step"><b class="n">3</b><span>Cấp 3, $A=\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$, $B=E_{12}$</span></div>$$AE_{12}=\begin{pmatrix}0&1&0\\0&4&0\\0&7&0\end{pmatrix}$$`,
            say: "Bước ba, làm lại cho cấp ba để chắc chắn. Lấy A là một, hai, ba; bốn, năm, sáu; bảy, tám, chín. Nhân với E một hai ở bên phải. Theo quy tắc vừa học, cột một của A, gồm một, bốn, bảy, được chép sang cột hai, còn các cột khác bằng không. Ta được ma trận không, một, không; không, bốn, không; không, bảy, không. Em có thể tự kiểm bằng dòng nhân cột." },
          { html: R`$$E_{12}A=\begin{pmatrix}4&5&6\\0&0&0\\0&0&0\end{pmatrix}$$<div class="callout">Dòng 2 của $A$ là $(4,5,6)$ được chép lên <b>dòng 1</b>; hai dòng còn lại bằng 0.</div>`,
            say: "Cũng với cấp ba, nhân E một hai ở bên trái. Dòng hai của A là bốn, năm, sáu được chép lên dòng một. Dòng hai và dòng ba của kết quả bằng không. Ta được bốn, năm, sáu; không, không, không; không, không, không. So với kết quả bên phải, hai ma trận này khác nhau hoàn toàn. Giờ ta viết quy tắc tổng quát cho cấp n." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc tổng quát (Ch. II §2.3)</span>$AE_{ij}$: <b>cột $j$</b> là cột $i$ của $A$, các cột khác bằng 0.<br>$E_{ij}A$: <b>dòng $i$</b> là dòng $j$ của $A$, các dòng khác bằng 0.</div>`,
            say: "Quy tắc tổng quát. A nhân E i j có cột j bằng cột i của A, mọi cột khác bằng không. E i j nhân A có dòng i bằng dòng j của A, mọi dòng khác bằng không. Vì sao? Vì E i j bằng cột e i nhân dòng e j chuyển vị. Nhân A vào bên trái được cột e i nhân A, tức cột i của A, rồi nhân với dòng e j chuyển vị nên cột đó nằm ở vị trí cột j. Nhân vào bên phải thì tương tự cho dòng." },
          { html: R`<div class="step"><b class="n">4</b><span>Cấp 3, $A$ tổng quát, $B=E_{12}$</span></div>$$AE_{12}=\begin{pmatrix}0&a_{11}&0\\0&a_{21}&0\\0&a_{31}&0\end{pmatrix}$$`,
            say: "Bước bốn, bây giờ A là ma trận ba nhân ba tổng quát với các phần tử a một một đến a ba ba. A nhân E một hai chép cột một của A, gồm a một một, a hai một, a ba một, sang cột hai. Các cột còn lại bằng không. Ta viết ra ma trận này ngay, không cần tính từng phần tử." },
          { html: R`$$E_{12}A=\begin{pmatrix}a_{21}&a_{22}&a_{23}\\0&0&0\\0&0&0\end{pmatrix}$$<div class="callout">Dòng 2 của $A$ chép lên dòng 1.</div>`,
            say: "E một hai nhân A chép dòng hai của A, gồm a hai một, a hai hai, a hai ba, lên dòng một. Hai dòng còn lại bằng không. Bây giờ ta đặt hai ma trận này bằng nhau, vì đề cho A nhân B bằng B nhân A với B bằng E một hai. Hai ma trận bằng nhau khi mọi phần tử tương ứng bằng nhau, ta so sánh từng ô." },
          { html: R`<div class="step"><b class="n">5</b><span>$AE_{12}=E_{12}A$ ⇒ so từng ô</span></div><table class="mini"><tr><td><b>Ô</b></td><td><b>Vế trái</b></td><td><b>Vế phải</b></td><td><b>Suy ra</b></td></tr><tr><td>(1,1)</td><td>0</td><td>$a_{21}$</td><td>$a_{21}=0$</td></tr><tr><td>(1,2)</td><td>$a_{11}$</td><td>$a_{22}$</td><td>$a_{11}=a_{22}$</td></tr><tr><td>(1,3)</td><td>0</td><td>$a_{23}$</td><td>$a_{23}=0$</td></tr><tr><td>(3,2)</td><td>$a_{31}$</td><td>0</td><td>$a_{31}=0$</td></tr></table>`,
            say: "Bước năm, so từng ô. Ô một một: vế trái bằng không, vế phải là a hai một, nên a hai một bằng không. Ô một hai: vế trái là a một một, vế phải là a hai hai, nên hai phần tử chéo này bằng nhau. Ô một ba: vế trái bằng không, vế phải là a hai ba, nên a hai ba bằng không. Ô ba hai: vế trái là a ba một, vế phải bằng không, nên a ba một bằng không. Ô hai hai cho lại a hai một bằng không." },
          { html: R`<div class="callout">Từ $E_{12}$: $a_{21}=a_{23}=a_{31}=0$ và $a_{11}=a_{22}$.<br>Làm tương tự với $E_{13}$ ⇒ $a_{32}=0$, $a_{11}=a_{33}$; với $E_{21}$ ⇒ $a_{12}=a_{13}=0$.</div>`,
            say: "Tóm lại, từ E một hai ta được a hai một, a hai ba, a ba một đều bằng không và a một một bằng a hai hai. Làm tương tự với E một ba: nhân phải chép cột một sang cột ba, nhân trái chép dòng ba lên dòng một, so sánh cho a ba hai bằng không và a một một bằng a ba ba. Với E hai một ta được a một hai và a một ba bằng không. Vậy cả sáu phần tử ngoài đường chéo bằng không, ba phần tử chéo bằng nhau." },
          { html: R`<div class="step"><b class="n">6</b><span>Cấp $n$ bất kỳ, $i\neq j$. Xét ô $(k,j)$ của $AE_{ij}=E_{ij}A$.</span></div><div class="box">Vế trái: $a_{ki}$ (cột $j$ là cột $i$ của $A$).<br>Vế phải: $0$ nếu $k\neq i$; $\ a_{jj}$ nếu $k=i$.</div>`,
            say: "Bước sáu, làm cho cấp n bất kỳ, lấy i khác j. Xét ô ở dòng k, cột j của hai vế. Vế trái là A nhân E i j, cột j là cột i của A, nên ô này bằng a k i. Vế phải là E i j nhân A, chỉ dòng i khác không và dòng i bằng dòng j của A. Do đó ô này bằng không nếu k khác i, và bằng a j j nếu k bằng i." },
          { html: R`<div class="callout"><b>$k\neq i$:</b> $a_{ki}=0$ — phần tử ngoài đường chéo bằng 0.<br><b>$k=i$:</b> $a_{ii}=a_{jj}$ — phần tử chéo bằng nhau.</div>`,
            say: "Hai trường hợp cho hai kết luận. Nếu k khác i thì a k i bằng không: đây là một phần tử ngoài đường chéo, vậy mọi phần tử ngoài đường chéo của A đều bằng không. Nếu k bằng i thì a i i bằng a j j: hai phần tử chéo bất kỳ bằng nhau. Chú ý i và j là tùy ý khác nhau nên ta chọn được mọi cặp. Từ đó mọi phần tử chéo đều bằng một số chung, ta gọi là lambda." },
          { html: R`<div class="box sum"><span class="lbl">Điều kiện cần</span>$$A=\lambda I_n=\begin{pmatrix}\lambda&&0\\&\ddots&\\0&&\lambda\end{pmatrix}$$</div>`,
            say: "Kết luận của chiều thuận: A phải là lambda nhân ma trận đơn vị cấp n. Tức A là ma trận chéo, với tất cả phần tử trên đường chéo bằng nhau. Đến đây mới xong nửa bài. Ta mới chứng minh được: nếu A thỏa đề thì A có dạng lambda nhân đơn vị. Chưa biết mọi ma trận dạng đó có thỏa hay không. Ta kiểm chiều ngược lại." },
          { html: R`<div class="step"><b class="n">7</b><span>Chiều ngược lại: $A=\lambda I_n$, $B$ tùy ý</span></div>$$AB=(\lambda I_n)B=\lambda B=B(\lambda I_n)=BA$$`,
            say: "Chiều ngược lại. Giả sử A bằng lambda nhân đơn vị. Với B tùy ý, A nhân B bằng lambda nhân đơn vị nhân B, bằng lambda nhân B, vì đơn vị nhân B bằng B. Mặt khác B nhân A bằng B nhân lambda nhân đơn vị, cũng bằng lambda nhân B. Hai vế bằng nhau, nên A giao hoán được với mọi B. Vậy mọi ma trận dạng lambda nhân đơn vị đều thỏa." },
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$A=\lambda I_n,\qquad\lambda\in K$$ (các ma trận vô hướng). Với $n=1$ mọi $A=(a)$ là vô hướng nên đúng luôn.</div>`,
            say: "Đáp số bài sáu: các ma trận cần tìm chính xác là các ma trận vô hướng, lambda nhân đơn vị, với lambda là số bất kỳ trong trường K. Trường hợp n bằng một thì mọi ma trận một nhân một đều là vô hướng nên kết quả vẫn đúng. Cách một mất khoảng sáu phút khi viết đầy đủ. Em nhớ viết rõ câu nhân phải chép cột, nhân trái chép dòng, đó là câu giải thích mà giám khảo cần thấy." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Ma trận chéo $D$ rồi $E_{1j}$", title: "Hai ma trận thử thay vì mọi $E_{ij}$ (≈ 5 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cấp 2: lấy $B=D=\begin{pmatrix}1&0\\0&2\end{pmatrix}$, tính $AD-DA$ với $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ và đọc xem suy ra điều gì.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Lấy ma trận chéo D bằng một, không, không, hai, tính A nhân D và D nhân A với A có các phần tử a, b, c, d, rồi lấy hiệu hai ma trận. Hãy xem những phần tử nào của A bị buộc bằng không. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="box thm"><span class="lbl">Nhân với ma trận chéo $D=\operatorname{diag}(d_1,\dots,d_n)$</span>$(AD)_{ij}=a_{ij}\,d_j$ (nhân <b>cột</b> $j$ với $d_j$)<br>$(DA)_{ij}=d_i\,a_{ij}$ (nhân <b>dòng</b> $i$ với $d_i$)</div>`,
            say: "Trước hết ta cần quy tắc nhân với ma trận chéo. Nhân A với D ở bên phải thì nhân cột j của A với số d j. Nhân D với A ở bên trái thì nhân dòng i của A với số d i. Đây là hệ quả trực tiếp của công thức dòng nhân cột, vì D chỉ có phần tử trên đường chéo. Bây giờ áp dụng với D bằng một, hai." },
          { html: R`$$AD=\begin{pmatrix}a&2b\\c&2d\end{pmatrix},\qquad DA=\begin{pmatrix}a&b\\2c&2d\end{pmatrix}$$`,
            say: "Cấp hai, D bằng chéo một, hai. A nhân D nhân cột một với một và cột hai với hai, ta được a, hai b, c, hai d. D nhân A nhân dòng một với một và dòng hai với hai, ta được a, b, hai c, hai d. Hai ma trận này giống nhau ở đường chéo nhưng khác nhau ở hai ô ngoài đường chéo." },
          { html: R`$$AD-DA=\begin{pmatrix}0&b\\-c&0\end{pmatrix}=O\ \Rightarrow\ b=c=0$$`,
            say: "Lấy hiệu. Ô một một: a trừ a bằng không. Ô một hai: hai b trừ b bằng b. Ô hai một: c trừ hai c bằng trừ c. Ô hai hai: hai d trừ hai d bằng không. Vì A giao hoán với D nên hiệu này bằng ma trận không, suy ra b bằng không và c bằng không. Ngay một phép thử đã cho ta A là ma trận chéo." },
          { html: R`<div class="step"><b class="n">1</b><span>Cấp 3, $D=\operatorname{diag}(1,2,3)$</span></div>$$AD-DA=\begin{pmatrix}0&a_{12}&2a_{13}\\-a_{21}&0&a_{23}\\-2a_{31}&-a_{32}&0\end{pmatrix}$$`,
            say: "Bước một, cho cấp ba, lấy D là chéo một, hai, ba. Hiệu A nhân D trừ D nhân A có ô i j bằng j trừ i nhân a i j. Ô một hai: hai trừ một bằng một nên được a một hai. Ô một ba: ba trừ một bằng hai nên được hai a một ba. Ô hai một: một trừ hai bằng trừ một nên được trừ a hai một. Các ô còn lại tương tự. Đường chéo thì j trừ i bằng không." },
          { html: R`<div class="box thm"><span class="lbl">Công thức tổng quát</span>$$(AD-DA)_{ij}=(j-i)\,a_{ij}=0$$ Vì $i\neq j$ ⇒ $j-i\neq0$ ⇒ $a_{ij}=0$. Cần các $d_i$ <b>đôi một khác nhau</b>.</div>`,
            say: "Tổng quát, với D bằng chéo một, hai, cho đến n, phần tử ô i j của hiệu bằng j trừ i nhân a i j. Hiệu này bằng không. Nếu i khác j thì j trừ i khác không, nên suy ra a i j bằng không. Mọi phần tử ngoài đường chéo của A đều bằng không. Em để ý: nếu chọn D có hai số chéo trùng nhau thì không kết luận được, nên các số trên đường chéo của D phải đôi một khác nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>Giờ $A=\operatorname{diag}(a_{11},\dots,a_{nn})$. Thử $E_{1j}$, $j\ge2$</span></div><div class="box">$AE_{1j}$: cột $j$ là cột 1 của $A$ $=a_{11}e_1$ ⇒ $AE_{1j}=a_{11}E_{1j}$.<br>$E_{1j}A$: dòng 1 là dòng $j$ của $A$ $=a_{jj}\,{}^te_j$ ⇒ $E_{1j}A=a_{jj}E_{1j}$.</div>`,
            say: "Bước hai. Bây giờ A đã là ma trận chéo. Ta còn phải so sánh các phần tử chéo, và dùng E một j với j từ hai trở đi. A nhân E một j chép cột một của A sang cột j. Vì A chéo nên cột một của A chỉ có phần tử a một một ở trên cùng, kết quả là a một một nhân E một j. E một j nhân A chép dòng j của A lên dòng một. Dòng j của A chỉ có a j j ở cột j, kết quả là a j j nhân E một j." },
          { html: R`$$a_{11}E_{1j}=a_{jj}E_{1j}\ \Rightarrow\ a_{11}=a_{jj}\quad(j=2,\dots,n)$$<div class="callout">Vậy $A=a_{11}I_n=\lambda I_n$.</div>`,
            say: "Hai vế bằng nhau, và E một j khác không vì có phần tử bằng một. So sánh ô một j cho a một một bằng a j j với mọi j từ hai đến n. Vậy mọi phần tử chéo bằng a một một, tức A bằng a một một nhân ma trận đơn vị. Đến đây ta có điều kiện cần, chỉ với hai loại ma trận thử: một ma trận chéo và các E một j." },
          { html: R`<div class="box sum"><span class="lbl">Chiều ngược lại — như Cách 1</span>$(\lambda I_n)B=\lambda B=B(\lambda I_n)$ với mọi $B$ ⇒ $A=\lambda I_n$ thỏa.</div>`,
            say: "Cuối cùng, vẫn phải làm chiều ngược lại, giống hệt cách một: lambda nhân đơn vị nhân B bằng lambda nhân B bằng B nhân lambda nhân đơn vị. Đáp số vẫn là các ma trận vô hướng lambda nhân đơn vị. So với cách một, cách hai ít phải nhớ các trường hợp i, j, nhưng cần quen với tính chất nhân ma trận chéo. Cách này ngắn hơn một chút về chữ khi viết bài." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Cấp 2 với ẩn tổng quát", title: "Để hiểu bản chất, không thay chứng minh (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Cấp 2, $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Lần lượt thử $B=E_{12}$ rồi $B=E_{21}$, viết các điều kiện thu được.</div>`,
            say: "Cách ba, chỉ làm cho cấp hai. Em hãy dừng video và thử làm theo cách này trước. Viết A với a, b, c, d. Lần lượt tính A nhân B và B nhân A cho B bằng E một hai, rồi B bằng E hai một, và ghi lại các phương trình thu được từ việc so sánh từng phần tử. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`$$AE_{12}=\begin{pmatrix}0&a\\0&c\end{pmatrix},\qquad E_{12}A=\begin{pmatrix}c&d\\0&0\end{pmatrix}$$`,
            say: "Với B bằng E một hai. A nhân E một hai chép cột một của A, gồm a và c, sang cột hai, ta được không, a, không, c. E một hai nhân A chép dòng hai của A, gồm c và d, lên dòng một, ta được c, d, không, không. Hai ma trận này phải bằng nhau." },
          { html: R`<div class="callout">Ô $(1,1)$: $0=c$. Ô $(1,2)$: $a=d$. Ô $(2,2)$: $c=0$. ⇒ <b>$c=0$, $a=d$</b>.</div>`,
            say: "So sánh từng ô. Ô một một: không bằng c, nên c bằng không. Ô một hai: a bằng d. Ô hai hai: c bằng không, lặp lại điều đã có. Ô hai một: không bằng không, đúng. Vậy từ E một hai ta được c bằng không và a bằng d. Còn thiếu thông tin về b." },
          { html: R`$$AE_{21}=\begin{pmatrix}b&0\\d&0\end{pmatrix},\qquad E_{21}A=\begin{pmatrix}0&0\\a&b\end{pmatrix}\ \Rightarrow\ b=0,\ d=a$$`,
            say: "Với B bằng E hai một. A nhân E hai một chép cột hai của A, gồm b và d, sang cột một: b, không, d, không. E hai một nhân A chép dòng một của A, gồm a và b, xuống dòng hai: không, không, a, b. So sánh ô một một cho b bằng không, ô hai một cho d bằng a. Vậy b bằng không." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận cấp 2</span>$b=c=0$, $a=d$ ⇒ $$A=\begin{pmatrix}a&0\\0&a\end{pmatrix}=aI_2$$ Chiều ngược lại như trên.</div><div class="callout">Cách này chỉ <b>minh họa</b> cho $n=2$; bài hỏi cấp $n$ tổng quát nên cần Cách 1 hoặc 2.</div>`,
            say: "Kết luận cho cấp hai: b và c bằng không, a bằng d, nên A bằng a nhân ma trận đơn vị. Cách này dễ hiểu nhất vì chỉ có bốn ẩn. Nhưng đề hỏi cho cấp n bất kỳ, nên cách ba chỉ dùng để nhìn ra quy luật và để kiểm tra, không thay thế được chứng minh tổng quát của cách một hoặc cách hai. Nếu đề chỉ hỏi cấp hai thì cách ba là đủ." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1: $B=E_{ij}$</td><td>Ch. II §2.3</td><td>≈ 6 phút</td><td>🏆 chuẩn, mọi cấp</td></tr><tr><td>2: $D$ chéo + $E_{1j}$</td><td>Ch. II §2.3</td><td>≈ 5 phút</td><td>Quen ma trận chéo</td></tr><tr><td>3: $n=2$ ẩn $a,b,c,d$</td><td>Ch. II §2.3</td><td>≈ 3 phút</td><td>Đề chỉ cấp 2; kiểm</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, thử E i j, khoảng sáu phút, là lời giải chuẩn cho mọi cấp. Cách hai, ma trận chéo cộng E một j, khoảng năm phút, ngắn hơn một chút về chữ, hợp khi em quen với ma trận chéo. Cách ba, cấp hai với ẩn tổng quát, khoảng ba phút, chỉ hợp khi đề hỏi cấp hai hoặc để kiểm tra đáp số. Cả ba đều chỉ dùng chương hai, nên không cần học thêm." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b> — viết rõ “$AE_{ij}$ chép cột $i$ sang cột $j$; $E_{ij}A$ chép dòng $j$ lên dòng $i$”, so sánh ô $(k,j)$, rồi <b>kết thúc bằng chiều ngược lại</b>. Cách 2 là lựa chọn nếu muốn viết ngắn.</div>`,
            say: "Cho bài này, thầy khuyên chọn cách một. Viết rõ câu nhân phải với E i j chép cột i sang cột j, nhân trái chép dòng j lên dòng i. Rồi so sánh ô dòng k, cột j của hai vế, và đừng quên kết thúc bằng chiều ngược lại. Cách hai là lựa chọn tốt nếu em muốn trình bày ngắn gọn hơn, nhưng nó đòi hỏi em nhớ thêm công thức nhân với ma trận chéo, nên có nhiều chỗ để nhầm hơn." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài tương tự</span>Gặp “$AB=BA$ với <b>mọi</b> $B$” hoặc “$AB=O$ với mọi $B$”, “$AX=X$ với mọi $X$” ⇒ <b>thử $B=E_{ij}$</b> hoặc ma trận chéo, rồi kiểm lại chiều ngược.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Mỗi khi đề có cụm với mọi B, ví dụ A B bằng B A với mọi B, hoặc A B bằng không với mọi B, hãy thử B bằng các ma trận E i j hoặc ma trận chéo. Điều kiện đúng với mọi B thì đúng với từng B đặc biệt, nên các B đơn giản cho ta thông tin rất nhiều về A. Sau đó luôn kiểm lại xem dạng tìm được có thật sự thỏa đề hay không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 1: “với mọi $B$” ⇒ chọn $B$ đơn giản nhất</span>Ưu tiên $E_{ij}$ (một số 1, còn lại 0) hoặc ma trận chéo có các số <b>khác nhau</b>. Nhân với chúng chỉ là chép cột/dòng hoặc nhân cột/dòng với một số.</div>`,
            say: "Mẹo nhìn nhanh số một. Khi thấy với mọi B, em tự hỏi: ma trận B đơn giản nhất có thể là gì. Câu trả lời thường là E i j, chỉ một số một còn lại bằng không, hoặc ma trận chéo với các số khác nhau. Nhân với chúng chỉ là chép cột, chép dòng, hoặc nhân cả cột, cả dòng với một số, nên rất dễ tính nhẩm, và em không phải thực hiện phép nhân đầy đủ." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 2: nhớ chiều nhân</span><b>Nhân phải</b> ($AE_{ij}$) ⇒ thao tác trên <b>cột</b>. <b>Nhân trái</b> ($E_{ij}A$) ⇒ thao tác trên <b>dòng</b>. Hay quên nhất khi đổi chỗ.</div>`,
            say: "Mẹo số hai, nhớ chiều nhân. Nhân phải, tức A nhân E i j, thao tác trên cột của A. Nhân trái, tức E i j nhân A, thao tác trên dòng của A. Đây là chỗ nhiều bạn nhầm, nên mỗi lần dùng em hãy kiểm lại bằng một ví dụ số cấp hai trong một phút, như ta đã làm ở bước một của cách một. Nhầm chiều thì kết luận a k i bằng không sẽ thành sai chỉ số." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 20 giây bằng hai ma trận</span>$A=2I_2$: $AE_{12}=2E_{12}=E_{12}A$ ✔ (giao hoán).<br>$A=\operatorname{diag}(1,2)$: $AE_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}\neq\begin{pmatrix}0&2\\0&0\end{pmatrix}=E_{12}A$ ✔ (loại).</div>`,
            say: "Cách thử lại hai mươi giây. Lấy một ma trận vô hướng, ví dụ hai nhân đơn vị cấp hai. Nhân với E một hai ở hai bên đều ra hai nhân E một hai, giao hoán, đúng. Lấy một ma trận chéo không vô hướng, ví dụ chéo một, hai. Nhân phải với E một hai cho không, một, không, không. Nhân trái cho không, hai, không, không. Hai kết quả khác nhau nên ma trận này bị loại. Cả hai trường hợp khớp với đáp số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Quên <b>chiều ngược lại</b> (đề hỏi “tìm các ma trận” ⇒ phải chứng tỏ $\lambda I$ thỏa).<br>• Chỉ thử $E_{ii}$: chỉ cho ra ma trận chéo, thiếu điều kiện $a_{ii}=a_{jj}$ — cần $i\neq j$.<br>• Chỉ thử vài $B$ rồi kết luận mà không nói “i, j tùy ý”.<br>• Viết $A=\lambda$ thay vì $A=\lambda I_n$.</div>`,
            say: "Các bẫy hay gặp. Một: quên chiều ngược lại, mà đề hỏi tìm các ma trận nên phải chứng tỏ lambda nhân đơn vị thật sự thỏa. Hai: chỉ thử E i i với i bằng j, chỉ thu được A là ma trận chéo, thiếu điều kiện các phần tử chéo bằng nhau, nên phải thử cả E i j với i khác j. Ba: thử vài ma trận rồi kết luận mà không nói i và j tùy ý. Bốn: viết A bằng lambda thay vì lambda nhân đơn vị cấp n; một số không phải là ma trận." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 6", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$\{A:\ AB=BA\ \ \forall B\}=\{\lambda I_n:\ \lambda\in K\}$$ Chứng minh: $B=E_{ij}$ ⇒ $a_{ki}=0$ ($k\neq i$), $a_{ii}=a_{jj}$; chiều ngược lại: $\lambda IB=\lambda B=B\lambda I$.</div>`,
            say: "Tóm tắt bài sáu. Đáp số: các ma trận giao hoán được với mọi ma trận B chính là các ma trận vô hướng, lambda nhân ma trận đơn vị, với lambda là số bất kỳ. Chứng minh có hai chiều. Chiều thuận: thử B bằng E i j, nhân phải chép cột, nhân trái chép dòng, so sánh ô cho ra phần tử ngoài đường chéo bằng không và các phần tử chéo bằng nhau. Chiều ngược: lambda nhân đơn vị nhân B bằng lambda B bằng B nhân lambda nhân đơn vị." },
          { html: R`<div class="callout">🎯 Đề thi: “với mọi $B$” ⇒ <b>thử $E_{ij}$ ($i\neq j$)</b> hoặc ma trận chéo; nhớ <b>nhân phải = cột, nhân trái = dòng</b>; luôn viết <b>chiều ngược lại</b>. Thử lại bằng $2I$ và $\operatorname{diag}(1,2)$.</div>`,
            say: "Chiến lược thi, nhắc lại lần cuối. Thấy với mọi B thì thử các ma trận E i j với i khác j hoặc ma trận chéo có số khác nhau. Nhớ nhân phải thao tác cột, nhân trái thao tác dòng. Luôn viết chiều ngược lại. Cuối cùng thử nhanh bằng hai nhân đơn vị và ma trận chéo một, hai. Em nên tự làm lại bài mà không xem video, đặc biệt phần so sánh ô dòng k, cột j, rồi đối chiếu với đáp số lambda nhân đơn vị." }
        ]}
      ]}
    ]
  };
})();
