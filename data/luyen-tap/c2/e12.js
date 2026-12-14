/* Video giải bài — Chương 2, e12: Bài 12 — Giáo trình (hai ma trận khả nghịch có tổng không khả nghịch) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e12"] = {
    id: "g-e12", title: "Bài 12 — tìm ví dụ hai ma trận khả nghịch có tổng không khả nghịch (các cách kiểm không khả nghịch)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 12 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm ví dụ: $A,B$ là các ma trận cùng cấp, khả nghịch, nhưng $A+B$ không khả nghịch.</div>`,
            say: "Chào em. Đây là video của bài mười hai, chương hai, trong giáo trình. Đề yêu cầu tìm một ví dụ: hai ma trận A và B cùng cấp, cả hai đều khả nghịch, nhưng tổng A cộng B lại không khả nghịch. Đây là bài tìm ví dụ, tức là em được tự chọn ma trận, miễn là chọn xong phải chứng minh được ba điều: A khả nghịch, B khả nghịch, và A cộng B không khả nghịch." },
          { html: R`<div class="chips"><span class="chip c1">$A$ khả nghịch</span><span class="chip c2">$B$ khả nghịch</span><span class="chip c3">$A+B$ <b>không</b> khả nghịch</span></div><div class="callout">Phải <b>chứng minh cả ba điều</b>, không chỉ nêu ma trận. Bài chỉ cần <b>một</b> ví dụ — chọn cái đơn giản nhất.</div>`,
            say: "Thầy gạch chân ba yêu cầu. Thứ nhất, A khả nghịch. Thứ hai, B khả nghịch. Thứ ba, A cộng B không khả nghịch. Điểm hay bị trừ là chỉ viết ra hai ma trận mà không giải thích vì sao khả nghịch, vì sao tổng lại không. Còn một điều thuận lợi: đề chỉ cần một ví dụ, nên ta chọn ví dụ đơn giản nhất, tính nhẩm được." },
          { html: R`<div class="box ex"><span class="lbl">Đặt vấn đề</span>Tích: $A,B$ khả nghịch ⇒ $AB$ khả nghịch, $(AB)^{-1}=B^{-1}A^{-1}$ ✔.<br>Tổng: $A,B$ khả nghịch ⇒ $A+B$ khả nghịch? <b class="bad">Không</b> — đây là bài cần ví dụ.</div>`,
            say: "Đặt vấn đề để em thấy bài này có ý nghĩa gì. Với phép nhân, hai ma trận khả nghịch thì tích cũng khả nghịch, và ma trận ngược của tích là B ngược nhân A ngược. Nhưng với phép cộng thì không có tính chất tương tự. Bài mười hai yêu cầu ta chỉ ra điều đó bằng một ví dụ, tức là tập các ma trận khả nghịch không đóng kín đối với phép cộng. Giờ ta nhắc lại lý thuyết." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 5 và các cách dựng ví dụ", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 5: ma trận ngược bằng định nghĩa</span><span class="chip c2">Dạng: tìm <b>ví dụ</b> / phản ví dụ</span><span class="chip c3">Chọn ma trận đơn giản + kiểm</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng năm, ma trận ngược, nhưng làm bằng định nghĩa và theo kiểu tìm ví dụ. Với bài tìm ví dụ, chiến lược chung là chọn những ma trận thật đơn giản, như đơn vị, ma trận chéo, ma trận đổi chỗ hai dòng, rồi kiểm lại các yêu cầu bằng định nghĩa. Không cần tìm công thức tổng quát, nhưng cần trình bày kiểm tra cẩn thận." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $B=-A$ — Ch. II §2.4</span><span class="chip c2">Cách 2: $A=I$, $B$ đổi chỗ — Ch. II, V</span><span class="chip c3">Cách 3: chọn trước tổng rồi tách</span></div>`,
            say: "Có ba cách. Cách một, lấy B bằng trừ A, khi đó tổng là ma trận không, và ma trận không không khả nghịch. Cách này chỉ mất ba mươi giây. Cách hai, ví dụ không tầm thường: A là đơn vị, B là ma trận đổi chỗ hai dòng, tổng có hai dòng bằng nhau. Cách ba, chọn trước một tổng không khả nghịch rồi tách thành hai ma trận khả nghịch; đây là cách bổ sung thầy thêm để em hiểu cách tự dựng ví dụ." },
          { html: R`<div class="box warn"><span class="lbl">Ý tưởng chung: làm cho tổng “hỏng”</span>Muốn $A+B$ không khả nghịch, hãy làm cho tổng có <b>dòng 0</b>, hoặc <b>hai dòng tỉ lệ</b>, hoặc $\det=0$. Rồi tìm $A,B$ khả nghịch cho tổng đó.</div>`,
            say: "Ý tưởng chung của cả ba cách. Ta muốn tổng A cộng B không khả nghịch, tức là tổng có một dấu hiệu hỏng: có dòng toàn không, hoặc hai dòng tỉ lệ, hoặc định thức bằng không. Sau đó ta tìm A và B khả nghịch có tổng đúng như vậy. Nghĩa là đi ngược từ kết quả đến dữ kiện, một cách nghĩ rất hữu ích cho bài tìm ví dụ. Giờ ta xem lý thuyết cần nhớ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Khả nghịch, ma trận $O$ và các dấu hiệu không khả nghịch", scenes: [
        { title: "Nhắc lại các công cụ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — định nghĩa</span>$A\in Mat_K(n)$ <b>khả nghịch</b> nếu tồn tại $X$ cùng cấp sao cho $$AX=XA=I_n$$ $X$ duy nhất, ký hiệu $A^{-1}$.</div>`,
            say: "Công cụ thứ nhất, chương hai, mục hai chấm bốn, định nghĩa. Ma trận vuông A khả nghịch nếu tồn tại ma trận X cùng cấp sao cho A nhân X và X nhân A đều bằng ma trận đơn vị. Khi đó X duy nhất và gọi là ma trận ngược. Ngược lại, A không khả nghịch nghĩa là không có bất kỳ ma trận X nào thỏa. Để chứng minh không khả nghịch, ta phải chứng tỏ mọi X đều không thỏa." },
          { html: R`<div class="box thm"><span class="lbl">Ma trận $O$ không khả nghịch</span>Với mọi $X$: $OX=O$ (mọi phần tử bằng 0), còn $I_n$ có phần tử 1. Vậy $OX\neq I_n$ ⇒ <b>$O$ không khả nghịch</b>.</div>`,
            say: "Công cụ thứ hai, vì sao ma trận không không khả nghịch. Với mọi ma trận X, tích O nhân X có mọi phần tử bằng không, vì mỗi phần tử là tổng của các tích có thừa số không. Còn ma trận đơn vị có các phần tử bằng một trên đường chéo. Do đó O nhân X không thể bằng I, với bất kỳ X nào. Vậy không tồn tại ma trận ngược của O. Lập luận ngắn này phải có mặt trong bài làm." },
          { html: R`<table class="mini"><tr><td><b>Dấu hiệu $M$ không khả nghịch</b></td><td><b>Vì sao / nguồn</b></td></tr><tr><td>Có dòng (cột) toàn 0</td><td>$MX$ có dòng 0, $I$ thì không</td></tr><tr><td>Hai dòng bằng nhau / tỉ lệ</td><td>hạng $\lt n$ (Ch. II)</td></tr><tr><td>$\det M=0$</td><td>Ch. V (định thức)</td></tr></table>`,
            say: "Công cụ thứ ba, ba dấu hiệu không khả nghịch dễ dùng. Một, có dòng hoặc cột toàn số không: khi đó M nhân X có một dòng không, còn đơn vị không có dòng không. Hai, có hai dòng bằng nhau hoặc tỉ lệ: ma trận có hạng nhỏ hơn n, theo chương hai. Ba, định thức bằng không, chương năm: ma trận vuông khả nghịch khi và chỉ khi định thức khác không. Ba dấu hiệu này thực ra đồng nghĩa nhau, ta chọn dấu hiệu nào dễ thấy nhất." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II nhận xét tr. 32 — dòng của tích</span>Dòng $i$ của $MX$ = (dòng $i$ của $M$)$\cdot X$. Nếu $M$ có hai dòng bằng nhau thì $MX$ có hai dòng bằng nhau, nhưng $I_n$ ($n\ge2$) <b>không</b> có hai dòng bằng nhau.</div>`,
            say: "Công cụ thứ tư, cũng ở chương hai, nhận xét ở trang ba mươi hai: dòng i của tích M nhân X bằng dòng i của M nhân với X. Do đó nếu M có hai dòng bằng nhau thì M nhân X cũng có hai dòng bằng nhau, với mọi X. Mà ma trận đơn vị cấp từ hai trở lên có các dòng khác nhau. Vậy M nhân X không thể bằng I, nên M không khả nghịch. Đây là cách chứng minh không khả nghịch hoàn toàn bằng định nghĩa, không cần định thức." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — $B=-A$", title: "Tổng bằng ma trận không (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn $A=I_2$ và $B=-A$. Chứng minh $A$, $B$ khả nghịch bằng định nghĩa, rồi chứng minh $A+B$ không khả nghịch.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Chọn A là ma trận đơn vị cấp hai và B bằng trừ A. Hãy chứng minh bằng định nghĩa là A và B đều khả nghịch, rồi chứng minh A cộng B không khả nghịch. Chú ý tổng A cộng B là ma trận gì. Làm xong em bấm tiếp để đối chiếu.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$A=I_2$ khả nghịch.</span></div>$$I_2\cdot I_2=I_2\ \Rightarrow\ X=I_2,\quad A^{-1}=I_2$$`,
            say: "Bước một, chứng minh A khả nghịch. Lấy A bằng ma trận đơn vị cấp hai. Ma trận đơn vị nhân với chính nó bằng ma trận đơn vị, ở cả hai thứ tự. Theo định nghĩa mục hai chấm bốn, A khả nghịch với ma trận ngược X chính là đơn vị. Vậy A ngược bằng A." },
          { html: R`<div class="step"><b class="n">2</b><span>$B=-I_2=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$ khả nghịch.</span></div>$$(-I_2)(-I_2)=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2$$`,
            say: "Bước hai, chứng minh B khả nghịch. B bằng trừ đơn vị, là ma trận trừ một, không, không, trừ một. Nhân B với chính nó: dòng một nhân cột một là trừ một nhân trừ một, cộng không nhân không, bằng một. Dòng một nhân cột hai bằng không. Dòng hai nhân cột một bằng không. Dòng hai nhân cột hai là trừ một nhân trừ một, bằng một. Ta được đơn vị. Vậy B khả nghịch, và B ngược chính là B." },
          { html: R`<div class="step"><b class="n">3</b><span>Tính tổng.</span></div>$$A+B=I_2+(-I_2)=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O_2$$`,
            say: "Bước ba, tính tổng A cộng B. Cộng từng phần tử: một cộng trừ một bằng không, không cộng không bằng không, cứ thế. Tổng A cộng B là ma trận không cấp hai. Đây chính là lý do chọn B bằng trừ A: tổng tự động là ma trận không, ma trận kém nhất về khả nghịch." },
          { html: R`<div class="step"><b class="n">4</b><span>$O_2$ không khả nghịch.</span></div><div class="box thm">Với mọi $X$ cấp 2: $O_2X=O_2\neq I_2$ (mọi phần tử bằng 0, còn $I_2$ có phần tử 1). Không tồn tại ma trận ngược.</div>`,
            say: "Bước bốn, chứng minh tổng không khả nghịch. Với mọi ma trận X cấp hai, O nhân X có mọi phần tử bằng không. Còn ma trận đơn vị có phần tử bằng một. Do đó O nhân X luôn khác đơn vị, nên không có ma trận X nào thỏa định nghĩa. Vậy A cộng B, tức O, không khả nghịch. Bước này không được bỏ qua: em phải giải thích, không được chỉ viết dòng không khả nghịch." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 1 (≈ 30 giây)</span>$A=I_2$, $B=-I_2$ đều khả nghịch, $A+B=O_2$ không khả nghịch. $\blacksquare$</div>`,
            say: "Kết luận cách một: A bằng đơn vị cấp hai, B bằng trừ đơn vị cấp hai, cả hai khả nghịch, còn tổng là ma trận không, không khả nghịch. Cả bài mất chừng ba mươi giây khi thi. Một số thầy cô cho rằng ví dụ này tầm thường vì tổng là ma trận không, nên ở cách hai ta làm một ví dụ không tầm thường hơn, để em có sẵn phương án dự phòng." },
          { html: R`<div class="step"><b class="n">5</b><span>Tổng quát: $A$ khả nghịch bất kỳ, $B=-A$</span></div>$$(-A)(-A^{-1})=AA^{-1}=I\ \Rightarrow\ (-A)^{-1}=-A^{-1}$$`,
            say: "Bước năm, mở rộng ra mọi ma trận khả nghịch. Nếu A khả nghịch thì trừ A cũng khả nghịch, vì trừ A nhân trừ A ngược bằng A nhân A ngược, hai dấu trừ triệt tiêu, bằng đơn vị; nhân ở hai thứ tự đều như vậy. Do đó với mọi A khả nghịch thì A và trừ A đều khả nghịch còn tổng bằng ma trận không. Không cần nhớ riêng ví dụ A bằng đơn vị." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ số</span>$A=\begin{pmatrix}1&2\\3&5\end{pmatrix}$: $\det A=5-6=-1\neq0$, $A^{-1}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$. $B=-A$ ⇒ $A+B=O$.</div>`,
            say: "Một ví dụ số khác cho em thấy ý tưởng tổng quát. Lấy A là một, hai, ba, năm. Định thức bằng một nhân năm trừ hai nhân ba, bằng trừ một, khác không, nên A khả nghịch, ma trận ngược là trừ năm, hai, ba, trừ một. B bằng trừ A cũng khả nghịch. Tổng A cộng B là ma trận không. Vẫn cùng ý tưởng, chỉ khác ma trận ban đầu." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — $A=I$, $B$ đổi chỗ hai dòng", title: "Ví dụ không tầm thường: tổng có hai dòng bằng nhau (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$A=I_2$, $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Tính $B^2$ để chứng tỏ $B$ khả nghịch; tính $A+B$ và chứng minh nó không khả nghịch bằng ít nhất hai cách.</div>`,
            say: "Cách hai, ví dụ không tầm thường, tổng khác ma trận không. Em hãy dừng video và thử làm theo cách này trước. A là đơn vị cấp hai, B là không, một, một, không. Tính B bình phương để thấy B khả nghịch. Rồi tính A cộng B và chứng minh nó không khả nghịch bằng ít nhất hai dấu hiệu: định thức và hai dòng bằng nhau. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$B^2$:</span></div>$$B^2=\begin{pmatrix}0\cdot0+1\cdot1&0\cdot1+1\cdot0\\1\cdot0+0\cdot1&1\cdot1+0\cdot0\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$$`,
            say: "Bước một, tính B bình phương, dòng nhân cột. Ô một một: không nhân không cộng một nhân một, bằng một. Ô một hai: không nhân một cộng một nhân không, bằng không. Ô hai một: một nhân không cộng không nhân một, bằng không. Ô hai hai: một nhân một cộng không nhân không, bằng một. Vậy B bình phương bằng ma trận đơn vị." },
          { html: R`<div class="callout">$B\cdot B=I_2$ ⇒ $B$ khả nghịch và $B^{-1}=B$ (Ch. II §2.4). $A=I_2$ khả nghịch như Cách 1.</div>`,
            say: "Vì B nhân B bằng đơn vị, nên B khả nghịch và ma trận ngược của B chính là B. Đúng như định nghĩa, X bằng B thỏa B X bằng X B bằng đơn vị. Ma trận B này là ma trận đổi chỗ hai dòng, biến đổi sơ cấp đổi chỗ, nên rất tự nhiên là đổi chỗ hai lần thì về lại ban đầu. Còn A là đơn vị cấp hai khả nghịch như ở cách một." },
          { html: R`<div class="step"><b class="n">2</b><span>Tổng:</span></div>$$A+B=\begin{pmatrix}1&1\\1&1\end{pmatrix}$$`,
            say: "Bước hai, tính tổng, cộng từng phần tử. Một cộng không bằng một, không cộng một bằng một, không cộng một bằng một, một cộng không bằng một. Tổng A cộng B là ma trận gồm toàn số một, cấp hai. Em nhìn thấy ngay: hai dòng giống hệt nhau. Đó là dấu hiệu không khả nghịch mà ta đã học." },
          { html: R`<div class="step"><b class="n">3a</b><span>Dấu hiệu định thức (Ch. V):</span></div>$$\det\begin{pmatrix}1&1\\1&1\end{pmatrix}=1\cdot1-1\cdot1=0$$`,
            say: "Bước ba a, kiểm bằng định thức. Định thức cấp hai là a d trừ b c: một nhân một trừ một nhân một, bằng không. Vì định thức bằng không nên ma trận không khả nghịch, theo chương năm. Cách này nhanh nhưng dùng kiến thức chương năm, nếu đề thi chương hai thì ta nên biết thêm một cách chứng minh bằng định nghĩa." },
          { html: R`<div class="step"><b class="n">3b</b><span>Hai dòng bằng nhau (Ch. II):</span></div><div class="callout">Hai dòng bằng nhau ⇒ hạng $=1\lt2$ ⇒ không khả nghịch.</div>`,
            say: "Bước ba b, dùng hạng, chương hai. Hai dòng bằng nhau thì dòng thứ hai trừ dòng thứ nhất bằng dòng không, nên hạng của ma trận là một, nhỏ hơn cấp hai. Ma trận vuông cấp n khả nghịch khi và chỉ khi hạng bằng n, nên ma trận này không khả nghịch. Cách này không dùng định thức, vẫn nằm trong chương hai." },
          { html: R`<div class="step"><b class="n">3c</b><span>Chứng minh trực tiếp bằng định nghĩa:</span></div>$$\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}x&y\\z&w\end{pmatrix}=\begin{pmatrix}x+z&y+w\\x+z&y+w\end{pmatrix}$$`,
            say: "Bước ba c, chứng minh trực tiếp bằng định nghĩa, không dùng định thức hay hạng. Giả sử X là x, y, z, w bất kỳ. Tính tích của ma trận toàn số một với X. Dòng một là x cộng z, y cộng w. Dòng hai cũng là x cộng z, y cộng w, vì hai dòng của ma trận toàn số một giống nhau. Hai dòng của tích luôn bằng nhau, với mọi chọn x, y, z, w." },
          { html: R`<div class="callout">Nếu tích $=I_2$: ô $(1,1)$ cho $x+z=1$, ô $(2,1)$ cho $x+z=0$ — mâu thuẫn. Vậy không có $X$ nào, $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ không khả nghịch.</div>`,
            say: "Nếu tích này bằng đơn vị thì ô một một phải bằng một, tức x cộng z bằng một. Nhưng ô hai một phải bằng không, tức cũng x cộng z bằng không. Một số không thể vừa bằng một vừa bằng không, mâu thuẫn. Vậy không tồn tại ma trận X nào, và ma trận toàn số một không khả nghịch. Ba cách kiểm cho cùng một kết luận, em chọn cách nào tùy thời gian và kiến thức đề cho phép." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 2 (≈ 1 phút)</span>$A=I_2$, $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ khả nghịch; $A+B=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ không khả nghịch. $\blacksquare$</div>`,
            say: "Kết luận cách hai: A bằng đơn vị cấp hai, B bằng không, một, một, không, đều khả nghịch, còn tổng là ma trận toàn số một không khả nghịch. Ví dụ này không tầm thường vì tổng khác ma trận không. Đây là ví dụ thầy khuyên em ghi thêm sau cách một, nếu còn thời gian, để đề phòng giám khảo cho rằng ví dụ tổng bằng không là quá hiển nhiên." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Chọn trước tổng rồi tách (bổ sung)", title: "Dựng ví dụ từ một tổng có hai dòng tỉ lệ (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn $M=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ (hai dòng tỉ lệ). Chọn $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ và đặt $B=M-A$. Kiểm tra $A$, $B$ khả nghịch.</div>`,
            say: "Cách ba, dựng ví dụ từ kết quả. Em hãy dừng video và thử làm theo cách này trước. Chọn trước ma trận M là một, hai, hai, bốn, có hai dòng tỉ lệ nên không khả nghịch. Chọn A là một, một, không, một rồi đặt B bằng M trừ A. Kiểm tra A và B có khả nghịch không, bằng định thức. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$M=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ không khả nghịch</span></div>$$\det M=1\cdot4-2\cdot2=0,\qquad D_2=2D_1$$`,
            say: "Bước một, chọn trước tổng M là một, hai, hai, bốn. Định thức bằng một nhân bốn trừ hai nhân hai, bằng không. Nhìn bằng mắt thì dòng hai bằng hai lần dòng một: hai dòng tỉ lệ. Đây là dấu hiệu thứ hai trong bảng. Vậy M không khả nghịch. Bây giờ ta cần tách M thành tổng của hai ma trận khả nghịch A và B." },
          { html: R`<div class="step"><b class="n">2</b><span>Chọn $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ khả nghịch.</span></div>$$\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$$`,
            say: "Bước hai, chọn A là một, một, không, một, ma trận tam giác với đường chéo bằng một, định thức bằng một. Ma trận ngược là một, trừ một, không, một. Kiểm tra bằng định nghĩa: dòng một nhân cột một là một nhân một cộng một nhân không, bằng một. Dòng một nhân cột hai là một nhân trừ một cộng một nhân một, bằng không. Dòng hai là không, một. Tích bằng đơn vị, A khả nghịch." },
          { html: R`<div class="step"><b class="n">3</b><span>$B=M-A$:</span></div>$$B=\begin{pmatrix}1-1&2-1\\2-0&4-1\end{pmatrix}=\begin{pmatrix}0&1\\2&3\end{pmatrix}$$`,
            say: "Bước ba, tính B bằng M trừ A, từng phần tử. Ô một một: một trừ một bằng không. Ô một hai: hai trừ một bằng một. Ô hai một: hai trừ không bằng hai. Ô hai hai: bốn trừ một bằng ba. Vậy B là không, một, hai, ba. Bây giờ cần kiểm tra B có khả nghịch không, vì ta chọn A trước còn B là hệ quả, không có gì đảm bảo B khả nghịch." },
          { html: R`$$\det B=0\cdot3-1\cdot2=-2\neq0\ \Rightarrow\ B^{-1}=\begin{pmatrix}-\tfrac32&\tfrac12\\1&0\end{pmatrix}$$`,
            say: "Bước bốn, kiểm B. Định thức bằng không nhân ba trừ một nhân hai, bằng trừ hai, khác không, nên B khả nghịch. Ma trận ngược theo công thức cấp hai: một chia cho trừ hai, nhân ma trận ba, trừ một, trừ hai, không. Kết quả trừ ba phần hai, một phần hai, một, không. Kiểm lại ô hai một của tích B nhân B ngược: hai nhân trừ ba phần hai cộng ba nhân một, bằng trừ ba cộng ba, bằng không, đúng." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận Cách 3 (≈ 2 phút)</span>$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B=\begin{pmatrix}0&1\\2&3\end{pmatrix}$ khả nghịch; $A+B=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ có hai dòng tỉ lệ ⇒ không khả nghịch. $\blacksquare$</div>`,
            say: "Kết luận cách ba: A và B đều có định thức khác không, nên khả nghịch, còn tổng là một, hai, hai, bốn có hai dòng tỉ lệ, nên không khả nghịch. Cách này dài hơn vì phải kiểm B, nhưng nó dạy em cách dựng ví dụ có chủ đích: chọn tổng hỏng trước, rồi chọn A tùy ý khả nghịch, B là phần còn lại, và chỉ cần kiểm B khả nghịch. Nếu B hỏng thì đổi A khác." },
          { html: R`<div class="box ex"><span class="lbl">Một ví dụ “dòng 0” nữa</span>$A=I_2$, $B=\operatorname{diag}(1,-1)$ ($B^2=I$): $A+B=\begin{pmatrix}2&0\\0&0\end{pmatrix}$ có <b>dòng 2 bằng 0</b> ⇒ không khả nghịch.</div>`,
            say: "Thêm một ví dụ cho dấu hiệu dòng không. A là đơn vị cấp hai, B là ma trận chéo một, trừ một. B bình phương bằng một, không, không, một, nên B khả nghịch với ma trận ngược là chính nó. Tổng A cộng B là hai, không, không, không: dòng hai toàn số không, nên không khả nghịch, vì mọi tích của nó với X đều có dòng hai bằng không, mà đơn vị thì không. Vậy ta có ví dụ cho cả ba dấu hiệu." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc chung", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1: $B=-A$</td><td>Ch. II §2.4</td><td>≈ 30 giây</td><td>🏆 đủ điểm</td></tr><tr><td>2: $I$ và đổi chỗ</td><td>Ch. II, V</td><td>≈ 1 phút</td><td>Muốn ví dụ khác $O$</td></tr><tr><td>3: chọn tổng trước</td><td>Ch. II, V</td><td>≈ 2 phút</td><td>Để hiểu cách dựng</td></tr></table>`,
            say: "Bảng so sánh ba cách. Cách một, B bằng trừ A, khoảng ba mươi giây, đủ điểm vì chỉ cần chứng minh hai ma trận khả nghịch và tổng không khả nghịch. Cách hai, đơn vị và ma trận đổi chỗ, khoảng một phút, cho ví dụ không tầm thường. Cách ba, chọn trước tổng rồi tách, khoảng hai phút, giúp em hiểu cách tự dựng ví dụ cho các bài khác. Thời gian chủ yếu nằm ở việc kiểm ba yêu cầu, không phải ở việc tìm ma trận." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: một dòng, đủ điểm — nhớ <b>chứng minh</b> $O$ không khả nghịch: $OX=O\neq I$ với mọi $X$. Nếu còn thời gian, thêm Cách 2 như một ví dụ thứ hai không tầm thường.</div>`,
            say: "Cho bài này, thầy khuyên cách một: A bằng đơn vị, B bằng trừ đơn vị, tổng là ma trận không. Nhớ viết thêm một dòng chứng minh ma trận không không khả nghịch: O nhân X bằng O, khác I, với mọi X. Nếu còn thời gian thì thêm cách hai như một ví dụ thứ hai, vì hai ví dụ cho thấy em hiểu bản chất, không phải mò. Tổng thời gian chừng một phút rưỡi." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho bài “tìm ví dụ”</span>① Chọn ma trận <b>đơn vị / chéo / đổi chỗ</b>. ② Kiểm <b>từng yêu cầu</b> của đề bằng định nghĩa hoặc dấu hiệu. ③ Nếu nghi ngờ ví dụ quá tầm thường, thêm ví dụ thứ hai.</div>`,
            say: "Quy tắc chung cho bài tìm ví dụ. Một, chọn những ma trận đơn giản nhất: đơn vị, ma trận chéo, ma trận đổi chỗ. Hai, kiểm từng yêu cầu của đề, lần lượt từng dòng, bằng định nghĩa hoặc một dấu hiệu đã học. Ba, nếu ví dụ quá tầm thường thì thêm một ví dụ thứ hai. Bài này có ba yêu cầu thì bài làm phải có ba chứng minh, em đừng bỏ qua dòng nào." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 1: kiểm “không khả nghịch” trong 5 giây</span>Có <b>dòng 0</b> hoặc cột 0? Có <b>hai dòng bằng nhau / tỉ lệ</b>? $\det=0$? Chỉ cần <b>một</b> dấu hiệu là đủ.</div>`,
            say: "Mẹo nhìn nhanh số một: kiểm không khả nghịch trong năm giây. Nhìn ma trận và hỏi ba câu. Có dòng hoặc cột toàn số không không? Có hai dòng bằng nhau hoặc tỉ lệ không? Định thức có bằng không không? Chỉ cần một dấu hiệu đúng là đủ kết luận không khả nghịch. Với ma trận cấp hai, hai dòng tỉ lệ nghĩa là a nhân d bằng b nhân c, rất nhanh." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Mẹo 2: tập $Gl_K(n)$ đóng với tích, không đóng với tổng</span>$AB$ khả nghịch nếu $A,B$ khả nghịch, $(AB)^{-1}=B^{-1}A^{-1}$. Với tổng thì <b>không</b> — chính bài này là phản ví dụ.</div>`,
            say: "Mẹo số hai, ghi nhớ bản chất. Tập các ma trận khả nghịch đóng kín với phép nhân: A và B khả nghịch thì tích khả nghịch, ma trận ngược là B ngược nhân A ngược. Nhưng không đóng kín với phép cộng, và bài mười hai chính là phản ví dụ. Khi đề hỏi đúng hay sai tổng hai ma trận khả nghịch có khả nghịch không, em trả lời không ngay và đưa ví dụ A bằng I, B bằng trừ I." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: kiểm hai ma trận $A,B$</span>$B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$: $B^2=I$ ✔. $B=\operatorname{diag}(1,-1)$: $B^2=I$ ✔. Ma trận mà bình phương bằng $I$ thì tự nó là ngược của chính nó.</div>`,
            say: "Cách thử lại mười lăm giây để kiểm các ma trận ta chọn. Nếu ma trận có bình phương bằng đơn vị thì nó khả nghịch và tự là ma trận ngược của chính nó. Ma trận đổi chỗ hai dòng và ma trận chéo với các số một, trừ một đều là loại này. Đây là kho ví dụ rất tiện: chỉ cần tính bình phương, không cần tính ma trận ngược. Em nên nhớ ít nhất hai ma trận loại này." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Viết “$A+B=O$ nên không khả nghịch” mà <b>không giải thích</b> ($OX=O\neq I$).<br>• Chọn $A$ hoặc $B$ không khả nghịch (như $A=O$) — đề bắt cả hai khả nghịch.<br>• Nhầm với $(A+B)^{-1}=A^{-1}+B^{-1}$ — sai: $A=B=I$ cho $(2I)^{-1}=\tfrac12I\neq2I$.<br>• Chọn hai ma trận khác cấp, không cộng được.</div>`,
            say: "Các bẫy hay gặp. Một, viết tổng bằng ma trận không nên không khả nghịch mà không giải thích vì sao ma trận không không khả nghịch. Hai, chọn A hoặc B không khả nghịch, ví dụ chọn A bằng ma trận không, trong khi đề bắt cả hai khả nghịch. Ba, nhầm với công thức ma trận ngược của tổng bằng tổng các ma trận ngược, sai: với A và B đều bằng đơn vị, ma trận ngược của hai lần đơn vị là một nửa đơn vị, không phải hai lần đơn vị. Bốn, chọn hai ma trận khác cấp." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 12", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$A=I_2$, $B=-I_2$ ⇒ $A+B=O$ không khả nghịch.<br>Hoặc $A=I_2$, $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ⇒ $A+B=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ ($\det=0$).</div>`,
            say: "Tóm tắt bài mười hai. Ví dụ thứ nhất: A bằng đơn vị cấp hai, B bằng trừ đơn vị, tổng bằng ma trận không, và ma trận không không khả nghịch vì O nhân X luôn bằng O. Ví dụ thứ hai không tầm thường: A là đơn vị, B là ma trận đổi chỗ hai dòng có bình phương bằng đơn vị, tổng là ma trận toàn số một có định thức bằng không, hai dòng bằng nhau. Cả hai ví dụ đều khả nghịch cho A và B, không khả nghịch cho tổng." },
          { html: R`<div class="callout">🎯 Đề thi: tìm ví dụ ⇒ chọn <b>$I$, $-I$, chéo, đổi chỗ</b>; kiểm <b>từng yêu cầu</b>. “Không khả nghịch” ⇐ <b>dòng 0, hai dòng tỉ lệ, $\det=0$</b>; nhớ $OX=O\neq I$.</div>`,
            say: "Chiến lược thi, nhắc lại lần cuối. Gặp bài tìm ví dụ thì chọn đơn vị, trừ đơn vị, ma trận chéo, ma trận đổi chỗ, rồi kiểm từng yêu cầu của đề. Muốn chứng minh không khả nghịch thì dùng một trong ba dấu hiệu: dòng không, hai dòng tỉ lệ, định thức bằng không, và nhớ O nhân X bằng O, khác I. Em nên tự dựng thêm một ví dụ thứ ba của riêng mình, rồi kiểm bằng ba dấu hiệu, để chắc chắn hiểu bài." }
        ]}
      ]}
    ]
  };
})();
