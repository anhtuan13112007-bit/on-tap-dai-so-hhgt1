/* Video giải bài — Chương 2, e4: Bài 4 — Giáo trình (mệnh đề giản ước sai: A khác O và A² = AB suy ra A = B) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["2/e4"] = {
    id: "g-e4", title: "Bài 4 — chứng minh mệnh đề sai và tìm chỗ sai trong lập luận giản ước: A khác O, A bình phương bằng AB", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 4 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $A,B$ vuông cùng cấp. Chứng minh mệnh đề sau là <b>sai</b>: $(A\neq O$ và $A^2=AB)\Longrightarrow A=B$.</div>`,
            say: "Chào em. Đây là video của bài bốn chương hai. Phần thứ nhất của đề: cho A và B là các ma trận vuông cùng cấp. Hãy chứng minh mệnh đề sau là sai: nếu A khác ma trận không và A bình phương bằng A B thì A bằng B. Nghĩa là ta phải tìm một cặp ma trận A, B thỏa giả thiết nhưng kết luận không đúng. Phần thứ hai của đề sẽ nói ở slide sau." },
          { html: R`<div class="box q"><span class="lbl">Phần 2 của đề</span>Tìm chỗ sai trong lập luận “chứng minh” mệnh đề trên:<br>“$A^2=AB$ ⇒ $A^2-AB=O$ ⇒ $A(A-B)=O$. Do $A\neq O$ ⇒ $A-B=O$ ⇒ $A=B$.”</div>`,
            say: "Phần thứ hai của đề: tìm chỗ sai trong lập luận sau, lập luận này cố chứng minh mệnh đề trên. Từ A bình phương bằng A B suy ra A bình phương trừ A B bằng ma trận không, suy ra A nhân A trừ B bằng ma trận không. Do A khác ma trận không nên A trừ B bằng ma trận không, suy ra A bằng B. Em hãy nhớ sẵn một điều: đề chỉ hỏi chỗ sai, nghĩa là đúng một bước sai trong lập luận này." },
          { html: R`<div class="chips"><span class="chip c1">Giả thiết: $A\neq O$, $A^2=AB$</span><span class="chip c2">Kết luận cần phá: $A=B$</span><span class="chip c3">Tìm cặp $A,B$ + chỉ bước sai</span></div><div class="callout">Chứng minh “$P\Rightarrow Q$ sai” = tìm ví dụ có $P$ <b>đúng</b> mà $Q$ <b>sai</b>.</div>`,
            say: "Thầy gạch chân. Để chứng minh một mệnh đề nếu P thì Q là sai, ta cần tìm một ví dụ trong đó P đúng còn Q sai. Ở đây P là A khác không và A bình phương bằng A B, còn Q là A bằng B. Vậy phải tìm A khác không, thỏa A bình phương bằng A B, nhưng A khác B. Sau đó, dùng ví dụ này để chỉ ra bước nào trong lập luận kia hỏng." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 3 và ba cách giải", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 3: tính chất phép nhân</span><span class="chip c2">Dấu hiệu: “chứng minh sai”, “tìm chỗ sai”</span><span class="chip c3">Công cụ: ước của 0, khả nghịch</span></div>`,
            say: "Nhận diện. Bài này thuộc dạng ba, tính chất phép nhân ma trận. Dấu hiệu là hai cụm chứng minh mệnh đề sai và tìm chỗ sai trong lập luận. Công cụ gồm ba thứ: ước của không, tức hai ma trận khác không có tích bằng không; luật giản ước chỉ đúng khi ma trận khả nghịch; và phản ví dụ nhiều số không." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: phản ví dụ $A=E_{11}$, $B=I$</span><span class="chip c2">Cách 2: $A$ lũy linh, $B=O$ (dùng Bài 2a)</span><span class="chip c3">Cách 3: chỉ chỗ sai — khả nghịch, Ch. II §2.4</span></div>`,
            say: "Có ba cách. Cách một: phản ví dụ A bằng E một một, B bằng ma trận đơn vị. Cách hai: phản ví dụ A là ma trận lũy linh của bài hai ý a, tức A khác không mà A bình phương bằng không, và chọn B bằng ma trận không. Cách ba: chỉ đúng bước sai của lập luận, dùng ngôn ngữ ma trận khả nghịch ở mục hai chấm bốn. Hai cách đầu trả lời phần một của đề, cách ba trả lời phần hai." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu chung</span>“$X\neq O$ và $XY=O$ ⇒ $Y=O$” là mẫu lập luận <b>luôn sai</b> với ma trận (có ước của 0). Gặp nó trong đề: bước giản ước chính là chỗ sai.</div>`,
            say: "Một dấu hiệu em nên nhớ: mẫu lập luận X khác không và X Y bằng không thì Y bằng không luôn sai với ma trận, vì ma trận có ước của không. Gặp mẫu này trong lập luận, đó chính là chỗ sai, mà không phải các bước phân phối hay chuyển vế. Bài này là ví dụ điển hình của mẫu đó." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho các cách", scenes: [
        { title: "Phân phối, ước của 0, khả nghịch", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. II §2.3 — phân phối và chuyển vế</span>$A(B+C)=AB+AC$. Chuyển vế: $X=Y\Rightarrow X-Y=O$. Vậy $A^2-AB=A\cdot A-A\cdot B=A(A-B)$.</div>`,
            say: "Lý thuyết thứ nhất, chương hai mục hai chấm ba. Phép nhân ma trận phân phối với phép cộng và phép trừ, giữ nguyên thứ tự. Nên A nhân A trừ B bằng A nhân A trừ A nhân B, tức A bình phương trừ A B. Còn chuyển vế X bằng Y thành X trừ Y bằng ma trận không là phép trừ hai vế cho cùng một ma trận, hoàn toàn hợp lệ. Hai bước đầu của lập luận trong đề đều đúng." },
          { html: R`<div class="box def"><span class="lbl">Ch. II §2.4 — ma trận khả nghịch</span>$A$ khả nghịch nếu có $A^{-1}$ với $A^{-1}A=AA^{-1}=I$. Khi đó $A(A-B)=O$ ⇒ nhân trái $A^{-1}$: $A-B=O$. <b>Chỉ khi $A$ khả nghịch.</b></div>`,
            say: "Lý thuyết thứ hai, chương hai mục hai chấm bốn, ma trận khả nghịch. A khả nghịch nếu có ma trận A nghịch đảo thỏa A nghịch đảo nhân A và A nhân A nghịch đảo đều bằng I. Khi đó từ A nhân A trừ B bằng ma trận không, nhân bên trái với A nghịch đảo, ta được A trừ B bằng ma trận không. Nhưng bước nhân với A nghịch đảo chỉ làm được khi A nghịch đảo tồn tại." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V — điều kiện khả nghịch</span>$A$ khả nghịch ⇔ $\det A\neq0$. Ví dụ $\det E_{11}=1\cdot0-0\cdot0=0$ ⇒ $E_{11}$ <b>không</b> khả nghịch; mọi ma trận có dòng toàn 0 cũng vậy.</div>`,
            say: "Lý thuyết thứ ba, chương năm. Ma trận vuông khả nghịch khi và chỉ khi định thức của nó khác không. Ví dụ định thức của E một một bằng một nhân không trừ không nhân không, bằng không, nên E một một không khả nghịch. Mọi ma trận có một dòng toàn số không đều có định thức bằng không và không khả nghịch. Đây là loại ma trận ta sẽ chọn làm phản ví dụ." },
          { html: R`<div class="box def"><span class="lbl">Ước của 0</span>Với số thực: $xy=0$, $x\neq0\Rightarrow y=0$ (vì nhân $\tfrac1x$). Với ma trận: có $X\neq O$, $Y\neq O$ mà $XY=O$ — vì $X$ có thể <b>không</b> có nghịch đảo.</div>`,
            say: "Lý thuyết thứ tư, tại sao với số thực luật này đúng. Từ x y bằng không và x khác không, ta nhân hai vế với một chia x, ra y bằng không. Phép nhân với một chia x chính là nhân với nghịch đảo của x, luôn có khi x khác không. Với ma trận, khác ma trận không không đảm bảo có nghịch đảo, nên có những ma trận khác không mà tích bằng không. Chúng được gọi là ước của không." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Phản ví dụ A = E11, B = I", title: "Tính cả hai vế A² và AB (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Chọn $A=E_{11}$ và $B=I_2$. Tính $A^2$ và $AB$ từng phần tử, kiểm tra $A\neq O$, $A^2=AB$ và $A\neq B$.</div>`,
            say: "Cách một, phản ví dụ. Em hãy dừng video và thử làm theo cách này trước. Chọn A bằng E một một và B bằng ma trận đơn vị I hai. Hãy kiểm tra ba điều: A khác ma trận không, A bình phương bằng A B, và A khác B. Tính A bình phương và A B từng phần tử. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`$$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$$$$B=I_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}$$<div class="callout">$A\neq O$ vì phần tử $(1,1)$ bằng 1.</div>`,
            say: "Bước một. A có dòng một là một, không; dòng hai là không, không. B là ma trận đơn vị, dòng một là một, không; dòng hai là không, một. Điều kiện thứ nhất, A khác ma trận không, thỏa mãn vì phần tử dòng một cột một của A bằng một. Em để ý ta chọn A có dòng hai toàn số không, tức A không khả nghịch." },
          { html: R`$$A^2:\ c_{11}=1\cdot1+0\cdot0=1$$$$c_{12}=1\cdot0+0\cdot0=0$$$$c_{21}=0\cdot1+0\cdot0=0$$$$c_{22}=0\cdot0+0\cdot0=0$$<div class="callout">$A^2=\begin{pmatrix}1&0\\0&0\end{pmatrix}=A$.</div>`,
            say: "Bước hai, tính A bình phương. Phần tử một một: một nhân một cộng không nhân không, bằng một. Phần tử một hai: một nhân không cộng không nhân không, bằng không. Phần tử hai một: không nhân một cộng không nhân không, bằng không. Phần tử hai hai: không nhân không cộng không nhân không, bằng không. Vậy A bình phương có dòng một là một, không; dòng hai là không, không, tức bằng chính A." },
          { html: R`$$AB:\ c_{11}=1\cdot1+0\cdot0=1$$$$c_{12}=1\cdot0+0\cdot1=0$$$$c_{21}=0\cdot1+0\cdot0=0$$$$c_{22}=0\cdot0+0\cdot1=0$$<div class="callout">$AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}=A$ (nhân với $I_2$). Vậy $A^2=AB$ ✔.</div>`,
            say: "Bước ba, tính A B. Phần tử một một: một nhân một cộng không nhân không, bằng một. Phần tử một hai: một nhân không cộng không nhân một, bằng không. Phần tử hai một: không nhân một cộng không nhân không, bằng không. Phần tử hai hai: không nhân không cộng không nhân một, bằng không. Vậy A B cũng bằng một, không, không, không, đúng bằng A. Nghĩa là A bình phương bằng A B, điều kiện thứ hai thỏa mãn." },
          { html: R`$$a_{22}=0\neq1=b_{22}$$<div class="box sum"><span class="lbl">Cách 1</span>$A\neq O$ và $A^2=AB$ nhưng $A\neq B$ ⇒ mệnh đề <b>SAI</b>. ≈ 1 phút.</div>`,
            say: "Bước bốn. A khác B vì phần tử dòng hai cột hai của A bằng không, còn của B bằng một. Vậy ta có A khác ma trận không, A bình phương bằng A B, nhưng A khác B. Giả thiết của mệnh đề đúng, kết luận sai. Mệnh đề đã bị bác bỏ bằng một phản ví dụ. Mất khoảng một phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Phản ví dụ A lũy linh, B = O", title: "Tận dụng Bài 2a (≈ 30 giây)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng lại $A=E_{12}$ ($A\neq O$, $A^2=O$) của Bài 2a, chọn $B=O$. Kiểm tra mệnh đề bị phá.</div>`,
            say: "Cách hai, tận dụng bài hai ý a. Em hãy dừng video và thử làm theo cách này trước. Lấy ma trận A bằng E một hai từ bài hai ý a, tức A khác không mà A bình phương bằng không. Chọn B bằng ma trận không, rồi kiểm tra ba điều của phản ví dụ. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$A=E_{12}\neq O$, $\ B=O$, với $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$.</span></div><div class="step"><b class="n">2</b><span>$A^2=O$ (Bài 2a), $\ AB=A\cdot O=O$ ⇒ $A^2=AB$ ✔.</span></div><div class="step"><b class="n">3</b><span>$A\neq O=B$ ⇒ $A\neq B$ ✔.</span></div>`,
            say: "Chọn A là không, một, không, không, B là ma trận không. Điều kiện A khác không thỏa vì phần tử dòng một cột hai bằng một. Theo bài hai ý a, A bình phương bằng ma trận không. Còn A B bằng A nhân ma trận không, bằng ma trận không. Vậy A bình phương bằng A B, cùng bằng ma trận không. Cuối cùng A khác B vì A khác ma trận không còn B là ma trận không." },
          { html: R`<div class="box sum"><span class="lbl">Cách 2</span>Phản ví dụ hợp lệ. Nhanh nhất vì không phải tính lại $A^2$. Ở đây $A(A-B)=A\cdot A=O$ với $A-B=A\neq O$. ≈ 30 giây.</div>`,
            say: "Kết luận cách hai: đây là phản ví dụ hợp lệ, và rất nhanh vì A bình phương bằng không đã có từ bài hai. Quan sát thêm: A nhân A trừ B bằng A nhân A, bằng ma trận không, trong khi A trừ B bằng A khác ma trận không. Đây đúng là một ước của không. Cách hai mất khoảng ba mươi giây, nhưng em cần nhớ nó dựa vào kết quả của bài trước." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Chỉ chỗ sai bằng ngôn ngữ khả nghịch", title: "Đúng một bước sai: bước giản ước (≈ 2 phút)", scenes: [
        { title: "Kiểm từng bước của lập luận", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — phần 2</span>Với lập luận ở đề, hãy đánh dấu từng bước đúng/sai và nói rõ <b>một</b> bước sai, kèm lý do.</div>`,
            say: "Cách ba, chỉ chỗ sai. Em hãy dừng video và thử làm theo cách này trước. Lập luận trong đề có bốn mũi tên. Em hãy xét từng mũi tên: mũi tên nào đúng vì sao, mũi tên nào sai vì sao. Nhớ rằng đề chỉ có một bước sai. Chỉ ra bước sai và giải thích bằng ngôn ngữ ma trận khả nghịch. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$A^2=AB\Rightarrow A^2-AB=O$: <b>đúng</b> — trừ hai vế cho $AB$.</span></div>$$A^2-AB=O$$`,
            say: "Mũi tên thứ nhất: A bình phương bằng A B suy ra A bình phương trừ A B bằng ma trận không. Mũi tên này đúng. Ta trừ hai vế cho cùng ma trận A B, hay chuyển vế, và phép trừ ma trận là hợp lệ. Nếu hai ma trận bằng nhau thì hiệu của chúng bằng ma trận không. Không có vấn đề gì ở bước này." },
          { html: R`<div class="step"><b class="n">2</b><span>$A^2-AB=O\Rightarrow A(A-B)=O$: <b>đúng</b> — phân phối trái (Ch. II §2.3).</span></div>$$A(A-B)=A\cdot A-A\cdot B=A^2-AB$$`,
            say: "Mũi tên thứ hai: A bình phương trừ A B bằng ma trận không suy ra A nhân A trừ B bằng ma trận không. Mũi tên này cũng đúng. Ta đặt A làm thừa số chung bên trái, theo tính chất phân phối ở chương hai mục hai chấm ba. A nhân A trừ B bằng A nhân A trừ A nhân B, bằng A bình phương trừ A B. Đây là chỗ nhiều bạn nghi ngờ nhưng bước này đúng, vì A đứng bên trái ở cả hai hạng tử." },
          { html: R`<div class="step"><b class="n">3</b><span>$A(A-B)=O$, $\ A\neq O\ \Rightarrow\ A-B=O$: <b class="bad">SAI</b>.</span></div><div class="callout">Với số thực thì đúng (nhân $\tfrac1x$). Với ma trận cần <b>nhân trái $A^{-1}$</b> — mà $A\neq O$ <b>chưa đủ</b> để có $A^{-1}$.</div>`,
            say: "Mũi tên thứ ba: A nhân A trừ B bằng ma trận không, và A khác ma trận không, suy ra A trừ B bằng ma trận không. Đây chính là bước sai. Với số thực, từ x y bằng không và x khác không suy ra y bằng không, vì có thể nhân hai vế với nghịch đảo của x. Với ma trận, muốn làm vậy phải nhân bên trái với A nghịch đảo, mà A khác ma trận không thì chưa chắc có A nghịch đảo. Bước giản ước ngầm dựa vào việc A khả nghịch." },
          { html: R`<div class="box pf"><span class="lbl">Minh họa bằng Cách 1</span>$A=E_{11}$, $B=I_2$ ⇒ $A-B\neq O$:</div>$$A-B=\begin{pmatrix}0&0\\0&-1\end{pmatrix}$$$$A(A-B):\ c_{11}=1\cdot0+0\cdot0=0,\ c_{12}=1\cdot0+0\cdot(-1)=0$$<div class="callout">Dòng 2 của $A$ toàn 0 ⇒ $c_{21}=c_{22}=0$. Vậy $A(A-B)=O$ mà $A-B\neq O$.</div>`,
            say: "Minh họa bước sai bằng ví dụ ở cách một. A bằng E một một và B bằng I hai, nên A trừ B có dòng một là không, không; dòng hai là không, trừ một, khác ma trận không. Nhân A với A trừ B: phần tử một một bằng một nhân không cộng không nhân không, bằng không. Phần tử một hai bằng một nhân không cộng không nhân trừ một, bằng không. Dòng hai của A toàn số không nên hai phần tử còn lại cũng bằng không. Vậy A nhân A trừ B bằng ma trận không dù A khác không và A trừ B khác ma trận không." },
          { html: R`<div class="step"><b class="n">4</b><span>$A-B=O\Rightarrow A=B$: <b>đúng</b> — cộng $B$ vào hai vế. Nhưng nó chỉ đúng khi đứng sau một bước 3 hợp lệ.</span></div><div class="callout">Ta hiểu bước 3 vì sao sai ở <b>$\det E_{11}=0$</b>: $E_{11}$ không khả nghịch (Ch. V).</div>`,
            say: "Mũi tên thứ tư: A trừ B bằng ma trận không thì A bằng B, đúng, vì cộng B vào hai vế. Nhưng mũi tên này chỉ dùng được nếu mũi tên trước đó đúng, mà mũi tên thứ ba sai. Cũng nên giải thích vì sao ma trận E một một không có nghịch đảo: định thức của nó bằng một nhân không trừ không nhân không, bằng không, theo chương năm ma trận có định thức không thì không khả nghịch." },
          { html: R`<div class="box sum"><span class="lbl">Mệnh đề đúng được sửa</span>$A$ <b>khả nghịch</b> và $A^2=AB$ ⇒ $A^{-1}A^2=A^{-1}AB$ ⇒ $A=B$.</div><div class="box sum"><span class="lbl">Cách 3</span>Bước sai duy nhất: “$A\neq O\Rightarrow A-B=O$”. Chỉ đúng khi $A$ khả nghịch. ≈ 2 phút.</div>`,
            say: "Để hoàn chỉnh, em có thể nêu mệnh đề đã sửa cho đúng: nếu A khả nghịch và A bình phương bằng A B thì A bằng B. Chứng minh: nhân bên trái hai vế với A nghịch đảo, A nghịch đảo nhân A bình phương bằng A nghịch đảo nhân A B, suy ra A bằng B. Kết luận cách ba: bước sai duy nhất là bước giản ước, từ A khác không suy ra A trừ B bằng không, chỉ đúng khi A khả nghịch. Mất khoảng hai phút." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. $A=E_{11}$, $B=I$</td><td>Ch. II §2.3</td><td>≈ 1 phút</td><td>Làm độc lập</td></tr><tr><td>2. $A$ lũy linh, $B=O$</td><td>Ch. II §2.3 (Bài 2a)</td><td>≈ 30 s</td><td>Đã làm Bài 2a</td></tr><tr><td>3. Chỉ chỗ sai</td><td>Ch. II §2.4 · Ch. V</td><td>≈ 2 phút</td><td>Luôn cần cho phần 2</td></tr></table>`,
            say: "Bảng so sánh. Cách một, phản ví dụ E một một và I, dùng chương hai mục hai chấm ba, khoảng một phút, làm độc lập. Cách hai, A lũy linh và B bằng ma trận không, khoảng ba mươi giây, tận dụng bài hai ý a. Cách ba, chỉ chỗ sai bằng khả nghịch, dùng chương hai mục hai chấm bốn và định thức chương năm, khoảng hai phút, và bắt buộc phải làm vì đề có phần hai." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>Phản ví dụ của <b>Cách 2</b> (hoặc 1) + chỉ <b>đúng một bước sai</b> như Cách 3. Tổng cộng ≈ 3 phút.</div><div class="box warn"><span class="lbl">Quy tắc chung</span>Đề có <b>hai yêu cầu</b> (chứng minh sai + tìm chỗ sai) ⇒ làm đủ cả hai: phản ví dụ <b>tính đủ</b> + chỉ bước giản ước và giải thích bằng khả nghịch.</div>`,
            say: "Cho bài này, cách tối ưu là phản ví dụ của cách hai hoặc cách một, cộng với việc chỉ đúng một bước sai theo cách ba. Tổng cộng khoảng ba phút. Quy tắc chung: khi đề có hai yêu cầu, chứng minh mệnh đề sai và tìm chỗ sai, em phải làm đủ cả hai. Phản ví dụ phải tính đủ các phần tử, và chỗ sai phải chỉ đúng một bước và giải thích bằng ngôn ngữ ma trận khả nghịch." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Mẫu chung</span>“$X\neq O$ và $XY=O\Rightarrow Y=O$” <b>sai</b> với ma trận ⇒ sửa thành “$X$ <b>khả nghịch</b>”. Cùng họ: $AB=AC\Rightarrow B=C$; $A^2=O\Rightarrow A=O$.</div>`,
            say: "Mẹo nhìn nhanh, mẫu chung. Mệnh đề X khác không và X Y bằng không thì Y bằng không sai với ma trận. Muốn sửa cho đúng, thay giả thiết X khác không bằng X khả nghịch. Cùng một họ với mẫu này: A B bằng A C suy ra B bằng C; A bình phương bằng không suy ra A bằng không. Thấy bất kỳ mẫu nào trong họ này, hãy nghĩ ngay tới ma trận có dòng toàn số không làm phản ví dụ." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử lại 10–30 giây</span>Kiểm ba điều của phản ví dụ: ① $A\neq O$ (có phần tử khác 0); ② $A^2=AB$ (tính cả hai); ③ $A\neq B$ (chỉ ra phần tử khác nhau). Ví dụ Cách 1: $A(A-B)$ dòng 2 toàn 0 ⇒ $O$.</div>`,
            say: "Cách thử lại. Với phản ví dụ, em kiểm ba điều: một, A khác ma trận không, chỉ ra phần tử khác không; hai, A bình phương bằng A B, tính cả hai vế; ba, A khác B, chỉ ra một phần tử khác nhau. Ngoài ra có một cách kiểm nhanh: A nhân A trừ B phải bằng ma trận không. Với ví dụ ở cách một, dòng hai của A toàn số không nên dòng hai của tích toàn không, còn dòng một nhân hai cột của A trừ B đều ra không." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Nói “chỗ sai là $A^2-AB=A(A-B)$” — bước này <b>đúng</b> (phân phối). Phải chỉ đúng bước <b>giản ước</b>.<br>• Đưa phản ví dụ nhưng không tính $A^2$, $AB$ ra từng phần tử.<br>• Nói “sai vì $A$ khác $O$ thì không giản ước được” mà không nêu <b>khả nghịch</b>.</div>`,
            say: "Ba bẫy hay gặp. Bẫy thứ nhất, và thường gặp nhất: nói chỗ sai là bước A bình phương trừ A B bằng A nhân A trừ B. Bước này đúng, do tính chất phân phối. Chỗ sai chỉ có một, là bước giản ước. Bẫy thứ hai: đưa phản ví dụ nhưng không tính A bình phương và A B ra từng phần tử. Bẫy thứ ba: nói sai vì A khác không thì không giản ước được mà không nêu điều kiện đúng là A khả nghịch." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và ghi nhớ", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>Phản ví dụ: $A=E_{11}\neq O$, $B=I_2$: $A^2=A=AB$ nhưng $A\neq B$.<br>Chỗ sai: bước <b>“$A\neq O\Rightarrow A-B=O$”</b> — chỉ đúng khi $A$ khả nghịch.</div>`,
            say: "Tóm tắt đáp số. Phản ví dụ: A bằng một, không, không, không, khác ma trận không, B là ma trận đơn vị I hai. Khi đó A bình phương bằng A và A B bằng A, tức A bình phương bằng A B, nhưng A khác B. Chỗ sai trong lập luận: bước từ A khác không suy ra A trừ B bằng không. Bước này chỉ đúng khi A khả nghịch. Các bước phân phối và chuyển vế đều đúng." },
          { html: R`<div class="callout">🎯 Đề thi: “chứng minh sai” ⇒ phản ví dụ nhiều số 0 <b>tính đủ</b>; “tìm chỗ sai” ⇒ chỉ <b>đúng bước giản ước</b>, giải thích bằng <b>khả nghịch</b> ($\det\neq0$). Nhớ: ma trận có ước của 0, không giản ước được.</div>`,
            say: "Chiến lược thi. Gặp chứng minh mệnh đề sai thì đưa phản ví dụ nhiều số không và tính đủ từng phần tử. Gặp tìm chỗ sai thì chỉ đúng bước giản ước và giải thích bằng ma trận khả nghịch, định thức khác không. Nhớ ma trận có ước của không và không giản ước được tự do. Đến đây em đã xong nhóm bốn bài của dạng ba. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
