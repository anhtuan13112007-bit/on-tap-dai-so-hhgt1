/* Video giải bài — Chương 5, e10: Bài 10 — Giáo trình */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/e10"] = {
    id: "g-e10", title: "Bài 10 — Định thức ma trận cấp 4 nhờ tính A nhân A chuyển vị", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 10 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $$A=\begin{pmatrix}a&b&c&d\\-b&a&-d&c\\-c&d&a&-b\\-d&-c&b&a\end{pmatrix}.$$ Tính $A\,{}^tA$. Suy ra $\det A$.</div>`,
            say: "Chào em. Đây là video giải Bài mười của giáo trình, chương năm. Đề cho ma trận A cấp bốn với các phần tử là bốn chữ a, b, c, d, xếp theo một quy luật đổi dấu rất đẹp. Yêu cầu có hai phần. Một: tính A nhân A chuyển vị. Hai: từ đó suy ra định thức của A. Chữ suy ra rất quan trọng: đề muốn ta dùng kết quả của phần một để tính định thức, chứ không khai triển trực tiếp." },
          { html: R`<div class="chips"><span class="chip c1">Yêu cầu 1: tính $A\,{}^tA$</span><span class="chip c2">Yêu cầu 2: “suy ra” $\det A$</span><span class="chip c3">Đáp số là đa thức theo $a,b,c,d$</span></div><div class="callout">Gạch chân: “<b>Suy ra</b>” ⇒ dùng $\det(A\,{}^tA)$; đáp số phải ở dạng đa thức theo 4 chữ.</div>`,
            say: "Thầy gạch chân. Một: phải tính A nhân A chuyển vị, ma trận cấp bốn. Hai: chữ suy ra, nghĩa là sẽ lấy định thức hai vế của kết quả phần một. Ba: các phần tử là chữ chứ không phải số, nên đáp số của định thức sẽ là một đa thức theo a, b, c, d, và ta phải lập luận cho chặt chẽ chứ không chỉ đoán. Nhớ giữ nguyên đề: ma trận chỉ gồm bốn chữ a, b, c, d." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 9 — định thức qua A nhân A chuyển vị", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 9</span>Tính được $A\,{}^tA=c\,I_n$ ⇒ $(\det A)^2=c^n$ (Ch. V mục 2.1, 2.3); rồi <b>xác định dấu</b> bằng một giá trị đặc biệt hoặc hệ số của một hạng tử.</div>`,
            say: "Nhận diện. Bài này thuộc dạng chín, ma trận có cấu trúc trực giao. Dấu hiệu: đề bảo tính A nhân A chuyển vị rồi suy ra định thức. Nếu A nhân A chuyển vị bằng c nhân ma trận đơn vị cấp n, thì lấy định thức hai vế ra bình phương định thức A bằng c mũ n, theo chương năm mục hai chấm một và hai chấm ba. Nhưng từ bình phương ta chưa biết dấu, nên cuối cùng phải xác định dấu." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: $A\,{}^tA=sI_4$, rồi chọn dấu bằng $A=I$ — Ch. V §2.1, §2.3 · Ch. II</span><span class="chip c2">Cách 2: chọn dấu bằng hệ số $a^4$ — Ch. V §1.4</span><span class="chip c3">Cách 3: khai triển trực tiếp cấp 4 — Ch. V §3.2</span></div>`,
            say: "Bài này giải được bằng ba cách. Cách một: tính A nhân A chuyển vị bằng s nhân ma trận đơn vị, lấy định thức rồi chọn dấu bằng cách thay a bằng một, b, c, d bằng không, khi đó A là ma trận đơn vị. Cách hai: cũng như cách một, nhưng chọn dấu bằng hệ số của a mũ bốn, dùng định nghĩa định thức ở mục một chấm bốn. Cách ba: khai triển trực tiếp định thức cấp bốn theo mục ba chấm hai." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu nhận dạng</span>Các dòng của $A$ là hoán vị đổi dấu của $(a,b,c,d)$ ⇒ mỗi dòng có độ dài bình phương $s=a^2+b^2+c^2+d^2$, và các dòng “vuông góc” nhau (tích vô hướng bằng 0).</div>`,
            say: "Làm sao nhìn ra ngay? Quan sát các dòng của A: mỗi dòng đều gồm bốn chữ a, b, c, d, chỉ khác nhau về thứ tự và dấu. Nên tích của mỗi dòng với chính nó đều bằng a bình cộng b bình cộng c bình cộng d bình, mà ta ký hiệu là s. Còn tích hai dòng khác nhau thì các số hạng đối nhau triệt tiêu. Đó là cấu trúc trực giao, dấu hiệu để dùng A nhân A chuyển vị." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ kiến thức cho ba cách", scenes: [
        { title: "Tích ma trận, định thức của tích và chuyển vị", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II — tích ma trận</span>$(AB)_{ij}$ = (dòng $i$ của $A$) · (cột $j$ của $B$). Cột $j$ của $\,{}^tA$ chính là dòng $j$ của $A$ ⇒ $$(A\,{}^tA)_{ij}=(\text{dòng }i\text{ của }A)\cdot(\text{dòng }j\text{ của }A).$$</div>`,
            say: "Lý thuyết thứ nhất, chương hai, tích ma trận. Phần tử dòng i cột j của tích A nhân B bằng dòng i của A nhân vô hướng với cột j của B. Khi B là A chuyển vị thì cột j của B chính là dòng j của A. Vậy phần tử i, j của A nhân A chuyển vị là tích vô hướng của dòng i với dòng j của A. Đó là lý do ma trận này chỉ phụ thuộc vào các dòng của A." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §2.1, §2.3</span>$\det{}^tA=\det A$ và $\det(AB)=\det A\det B$ ⇒ $$\det(A\,{}^tA)=(\det A)^2.$$ Ma trận chéo: $\det(sI_n)=s^n$ (ví dụ 1.5b).</div>`,
            say: "Lý thuyết thứ hai, chương năm. Mục hai chấm một: định thức của ma trận chuyển vị bằng định thức của chính nó. Mục hai chấm ba: định thức của tích bằng tích các định thức. Ghép lại: định thức của A nhân A chuyển vị bằng bình phương định thức A. Thêm nữa, ma trận s nhân ma trận đơn vị cấp n là ma trận chéo với n phần tử s, nên định thức bằng s mũ n." },
          { html: R`<div class="box thm"><span class="lbl">Đa thức không có ước của 0</span>Nếu $P,Q$ là đa thức và $P\cdot Q=0$ thì $P=0$ hoặc $Q=0$. Vì $P^2-s^4=(P-s^2)(P+s^2)$ nên $P^2=s^4$ ⇒ $P=s^2$ <b>hoặc</b> $P=-s^2$ (như đa thức).</div>`,
            say: "Lý thuyết thứ ba, về đa thức. Nếu tích của hai đa thức bằng đa thức không thì một trong hai đa thức phải bằng không. Ta sẽ cần điều này vì định thức của A là một đa thức P theo bốn chữ, và ta sẽ có P bình phương bằng s mũ bốn. Phân tích P bình trừ s mũ bốn thành P trừ s bình nhân P cộng s bình, tích này bằng đa thức không, nên một trong hai thừa số bằng đa thức không." },
          { html: R`<div class="box def"><span class="lbl">Ch. V §1.4 — hạng tử của định thức</span>Mỗi hạng tử là tích của 4 phần tử, <b>mỗi dòng và mỗi cột đúng một</b>, nhân ký số $\epsilon(\sigma)$. Hoán vị đồng nhất (đường chéo chính) có $\epsilon=+1$.</div>`,
            say: "Lý thuyết thứ tư, chương năm, mục một chấm bốn, định nghĩa định thức. Định thức là tổng của các hạng tử, mỗi hạng tử là tích bốn phần tử lấy đúng một phần tử ở mỗi dòng và mỗi cột, nhân với ký số của hoán vị. Riêng hoán vị đồng nhất, tức tích bốn phần tử trên đường chéo chính, có ký số cộng một vì không có nghịch thế nào. Ta sẽ dùng điều này ở cách hai." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — A tA = sI₄ rồi chọn dấu", title: "Tính tích dòng với dòng, lấy định thức (≈ 5 phút)", scenes: [
        { title: "Phần 1: tính A nhân A chuyển vị — 4 tích bình phương và 6 tích chéo", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $A\,{}^tA$: chỉ cần 4 tích “dòng nhân chính nó” và 6 tích “dòng $i$ nhân dòng $j$” với $i\lt j$. Rồi suy ra $\det A$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này. Tính A nhân A chuyển vị bằng cách lấy tích vô hướng giữa các dòng. Chỉ cần bốn tích bình phương, mỗi dòng nhân với chính nó, và sáu tích chéo, dòng i nhân dòng j với i nhỏ hơn j, vì ma trận kết quả đối xứng. Sau đó lấy định thức hai vế và nghĩ cách chọn dấu cho định thức của A.", wait: 120 },
          { html: R`<div class="step"><b class="n">D1</b><span>$(a,\ b,\ c,\ d)$</span></div><div class="step"><b class="n">D2</b><span>$(-b,\ a,\ -d,\ c)$</span></div><div class="step"><b class="n">D3</b><span>$(-c,\ d,\ a,\ -b)$</span></div><div class="step"><b class="n">D4</b><span>$(-d,\ -c,\ b,\ a)$</span></div>`,
            say: "Bước một, ghi lại bốn dòng của A. Dòng một là a, b, c, d. Dòng hai là trừ b, a, trừ d, c. Dòng ba là trừ c, d, a, trừ b. Dòng bốn là trừ d, trừ c, b, a. Phần tử dòng i cột j của A nhân A chuyển vị sẽ là dòng i nhân vô hướng với dòng j. Ta tính lần lượt: trước hết là các tích bình phương, rồi đến các tích chéo." },
          { html: R`$$D_1\cdot D_1=a^2+b^2+c^2+d^2=s$$$$D_2\cdot D_2=(-b)^2+a^2+(-d)^2+c^2=s$$`,
            say: "Tích bình phương, dòng một nhân dòng một: a bình cộng b bình cộng c bình cộng d bình, ta gọi là s. Dòng hai nhân dòng hai: trừ b bình cộng a bình cộng trừ d bình cộng c bình. Bình phương xóa dấu trừ, nên cũng bằng a bình cộng b bình cộng c bình cộng d bình, tức bằng s. Hai phần tử đầu của đường chéo đều bằng s." },
          { html: R`$$D_3\cdot D_3=(-c)^2+d^2+a^2+(-b)^2=s$$$$D_4\cdot D_4=(-d)^2+(-c)^2+b^2+a^2=s$$`,
            say: "Dòng ba nhân dòng ba: trừ c bình cộng d bình cộng a bình cộng trừ b bình, bằng s. Dòng bốn nhân dòng bốn: trừ d bình cộng trừ c bình cộng b bình cộng a bình, cũng bằng s. Vậy cả bốn phần tử trên đường chéo chính của A nhân A chuyển vị đều bằng s. Giờ đến sáu tích chéo, mỗi tích có bốn số hạng." },
          { html: R`$$D_1\cdot D_2=a(-b)+b\,a+c(-d)+d\,c=-ab+ab-cd+cd=0$$$$D_1\cdot D_3=a(-c)+b\,d+c\,a+d(-b)=-ac+bd+ac-bd=0$$`,
            say: "Tích chéo thứ nhất, dòng một nhân dòng hai: a nhân trừ b, cộng b nhân a, cộng c nhân trừ d, cộng d nhân c. Bốn số hạng là trừ a b, cộng a b, trừ c d, cộng c d, đối nhau từng cặp nên bằng không. Tích thứ hai, dòng một nhân dòng ba: a nhân trừ c, cộng b nhân d, cộng c nhân a, cộng d nhân trừ b, tức trừ a c, cộng b d, cộng a c, trừ b d, cũng bằng không." },
          { html: R`$$D_1\cdot D_4=a(-d)+b(-c)+c\,b+d\,a=-ad-bc+bc+ad=0$$$$D_2\cdot D_3=(-b)(-c)+a\,d+(-d)a+c(-b)=bc+ad-ad-bc=0$$`,
            say: "Tích thứ ba, dòng một nhân dòng bốn: a nhân trừ d, b nhân trừ c, c nhân b, d nhân a, tức trừ a d, trừ b c, cộng b c, cộng a d, bằng không. Tích thứ tư, dòng hai nhân dòng ba: trừ b nhân trừ c bằng b c, a nhân d bằng a d, trừ d nhân a bằng trừ a d, c nhân trừ b bằng trừ b c. Tổng là b c cộng a d trừ a d trừ b c, bằng không." },
          { html: R`$$D_2\cdot D_4=(-b)(-d)+a(-c)+(-d)b+c\,a=bd-ac-bd+ac=0$$$$D_3\cdot D_4=(-c)(-d)+d(-c)+a\,b+(-b)a=cd-cd+ab-ab=0$$`,
            say: "Hai tích chéo cuối. Dòng hai nhân dòng bốn: trừ b nhân trừ d bằng b d, a nhân trừ c bằng trừ a c, trừ d nhân b bằng trừ b d, c nhân a bằng a c. Tổng bằng không. Dòng ba nhân dòng bốn: trừ c nhân trừ d bằng c d, d nhân trừ c bằng trừ c d, a nhân b bằng a b, trừ b nhân a bằng trừ a b. Tổng cũng bằng không. Vậy tất cả sáu tích chéo đều bằng không." },
          { html: R`$$A\,{}^tA=\begin{pmatrix}s&0&0&0\\0&s&0&0\\0&0&s&0\\0&0&0&s\end{pmatrix}=s\,I_4$$<div class="callout">Với $s=a^2+b^2+c^2+d^2$.</div>`,
            say: "Kết luận phần một. Bốn phần tử đường chéo đều là s, các phần tử ngoài đường chéo, kể cả phần dưới đường chéo do tính đối xứng, đều bằng không. Vậy A nhân A chuyển vị bằng s nhân ma trận đơn vị cấp bốn, với s bằng a bình cộng b bình cộng c bình cộng d bình. Đây là kết quả của phần thứ nhất của đề." }
        ]},
        { title: "Phần 2: suy ra định thức của A và chọn dấu", kind: "practice", steps: [
          { html: R`$$(\det A)^2=\det(A\,{}^tA)=\det(sI_4)=s^4$$<div class="callout">Dùng $\det{}^tA=\det A$, $\det(AB)=\det A\det B$ (mục 2.1, 2.3) và $\det(sI_4)=s^4$.</div>`,
            say: "Bước hai, lấy định thức hai vế. Vế trái: định thức của A nhân A chuyển vị bằng định thức A nhân định thức A chuyển vị, bằng bình phương định thức A, theo mục hai chấm một và hai chấm ba. Vế phải: định thức của s nhân ma trận đơn vị cấp bốn bằng s mũ bốn, vì là ma trận chéo có bốn phần tử s. Vậy bình phương định thức A bằng s mũ bốn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy — chưa được viết $\det A=s^2$</span>$(\det A)^2=s^4$ chỉ cho $\det A=\pm s^2$. Giống như $x^2=4$ chưa cho ngay $x=2$.<br>Phải lập luận để loại một dấu.</div>`,
            say: "Đến đây có một cái bẫy rất hay gặp. Nhiều bạn viết luôn định thức A bằng s bình, vì lấy căn hai vế. Nhưng từ bình phương bằng s mũ bốn ta chưa thể biết định thức A là cộng s bình hay trừ s bình, giống như x bình bằng bốn chưa cho phép kết luận x bằng hai. Ở đây còn khó hơn, vì định thức A là một đa thức, nên phải lập luận bằng đa thức và rồi loại một dấu." },
          { html: R`<div class="step"><b class="n">B1</b><span>$P=\det A$ là một đa thức theo $a,b,c,d$.</span></div><div class="step"><b class="n">B2</b><span>$(P-s^2)(P+s^2)=P^2-s^4=0$.</span></div><div class="step"><b class="n">B3</b><span>Đa thức không có ước của 0 ⇒ $P=s^2$ hoặc $P=-s^2$ (như đa thức).</span></div>`,
            say: "Lập luận đa thức. Gọi P là định thức của A. Theo định nghĩa, P là tổng các tích của các phần tử, nên là một đa thức theo a, b, c, d. Ta có P trừ s bình nhân P cộng s bình bằng P bình trừ s mũ bốn, bằng đa thức không. Vì vành đa thức không có ước của không, nên hoặc P trừ s bình bằng không, hoặc P cộng s bình bằng không. Tức là P bằng s bình, hoặc P bằng trừ s bình, như hai đa thức." },
          { html: R`<div class="step"><b class="n">B4</b><span>Thay $a=1$, $b=c=d=0$: $A=I_4$ ⇒ $P=\det I_4=1$, và $s=1$.</span></div><div class="step"><b class="n">B5</b><span>Nếu $P=-s^2$ thì $1=-1$ — vô lý. Vậy $P=s^2$.</span></div>$$\det A=(a^2+b^2+c^2+d^2)^2$$`,
            say: "Chọn dấu. Hai đa thức bằng nhau thì bằng nhau tại mọi giá trị. Thay a bằng một, b, c, d bằng không: khi đó A chính là ma trận đơn vị cấp bốn, nên P bằng định thức của I bằng một, và s bằng một. Nếu P bằng trừ s bình thì ta có một bằng trừ một, vô lý. Vậy P bằng s bình. Kết luận: định thức của A bằng a bình cộng b bình cộng c bình cộng d bình, tất cả bình phương. Cách một mất khoảng năm phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Chọn dấu bằng hệ số của a⁴", title: "Dùng định nghĩa định thức (≈ 1 phút cho bước chọn dấu)", scenes: [
        { title: "Hạng tử chứa a mũ 4 chỉ đến từ đường chéo", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Đã có $P=\pm s^2$ ($P=\det A$). Tìm hệ số của $a^4$ trong $P$ bằng định nghĩa, rồi so với $s^2$.</div>`,
            say: "Cách hai. Phần đầu giống hệt cách một: ta có A nhân A chuyển vị bằng s nhân ma trận đơn vị, và định thức A bằng cộng hoặc trừ s bình. Chỉ khác ở bước chọn dấu. Em hãy dừng video và thử làm: tìm hệ số của a mũ bốn trong định thức A bằng định nghĩa ở mục một chấm bốn, rồi so với hệ số của a mũ bốn trong s bình.", wait: 90 },
          { html: R`Chữ $a$ chỉ xuất hiện ở vị trí $(1,1),(2,2),(3,3),(4,4)$:$$\begin{pmatrix}\mathbf a&b&c&d\\-b&\mathbf a&-d&c\\-c&d&\mathbf a&-b\\-d&-c&b&\mathbf a\end{pmatrix}$$<div class="callout">Hạng tử chứa $a^4$ phải lấy cả 4 phần tử là $\pm a$ ⇒ chỉ có thể là <b>đường chéo chính</b>.</div>`,
            say: "Bước một. Một hạng tử của định thức A là tích bốn phần tử, mỗi dòng mỗi cột một phần tử. Muốn ra a mũ bốn thì cả bốn phần tử đều phải là cộng hoặc trừ a. Nhìn ma trận: chữ a chỉ xuất hiện đúng bốn lần, ở đường chéo chính, các vị trí một một, hai hai, ba ba, bốn bốn. Vậy chỉ có một hạng tử chứa a mũ bốn: tích bốn phần tử trên đường chéo chính." },
          { html: R`<div class="step"><b class="n">B2</b><span>Hạng tử đó: $\epsilon(\mathrm{id})\,a\cdot a\cdot a\cdot a=(+1)a^4$ ⇒ hệ số của $a^4$ trong $P$ là $+1$.</span></div><div class="step"><b class="n">B3</b><span>$s^2=(a^2+b^2+c^2+d^2)^2$ có hệ số $a^4$ là $+1$; $-s^2$ có hệ số $-1$.</span></div><div class="callout">$P=\pm s^2$ và hệ số $a^4$ bằng $+1$ ⇒ $P=s^2$.</div>`,
            say: "Bước hai. Hoán vị đồng nhất có ký số cộng một, nên hạng tử là cộng một nhân a nhân a nhân a nhân a, bằng a mũ bốn. Vậy hệ số của a mũ bốn trong định thức A là cộng một. Bước ba. Trong s bình, hệ số của a mũ bốn là một, vì chỉ có a bình nhân a bình. Trong trừ s bình, hệ số là trừ một. Định thức A chỉ có thể là s bình hoặc trừ s bình, mà hệ số a mũ bốn là cộng một, nên định thức A bằng s bình. Bước chọn dấu này chỉ mất một phút." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Khai triển trực tiếp cấp 4", title: "Khai triển theo dòng 1 (≈ 15 phút, chỉ để thấy dài)", scenes: [
        { title: "Bốn định thức con cấp 3 có chữ", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khai triển theo dòng 1: $\det A=aM_{11}-bM_{12}+cM_{13}-dM_{14}$. Tính thử $M_{11}$ bằng Sarrus và ước lượng thời gian.</div>`,
            say: "Cách ba. Em hãy dừng video và thử làm theo cách này, ít nhất là tính thử một định thức con. Khai triển theo dòng một: định thức A bằng a nhân M một một, trừ b nhân M một hai, cộng c nhân M một ba, trừ d nhân M một bốn, trong đó M một j là định thức cấp ba sau khi bỏ dòng một và cột j. Hãy tính thử M một một bằng Sarrus để thấy khối lượng tính toán.", wait: 90 },
          { html: R`$$M_{11}=\begin{vmatrix}a&-d&c\\d&a&-b\\-c&b&a\end{vmatrix}$$<div class="step"><b class="n">B1</b><span>Chéo xuôi: $a\cdot a\cdot a+(-d)(-b)(-c)+c\cdot d\cdot b=a^3-bcd+bcd=a^3$.</span></div><div class="step"><b class="n">B2</b><span>Chéo ngược: $c\cdot a\cdot(-c)+a(-b)b+(-d)d\,a=-ac^2-ab^2-ad^2$.</span></div>`,
            say: "M một một là định thức cấp ba, bỏ dòng một và cột một: dòng một là a, trừ d, c; dòng hai là d, a, trừ b; dòng ba là trừ c, b, a. Ba đường chéo xuôi: a nhân a nhân a, cộng trừ d nhân trừ b nhân trừ c, cộng c nhân d nhân b. Hai số hạng giữa là trừ b c d và cộng b c d, triệt tiêu, còn a mũ ba. Ba đường chéo ngược: c nhân a nhân trừ c, cộng a nhân trừ b nhân b, cộng trừ d nhân d nhân a, bằng trừ a c bình, trừ a b bình, trừ a d bình." },
          { html: R`$$M_{11}=a^3-(-ac^2-ab^2-ad^2)=a\,(a^2+b^2+c^2+d^2)=a\,s$$<div class="callout">Tương tự (mỗi cái cũng 6 tích có chữ): $M_{12}=-b\,s$, $M_{13}=c\,s$, $M_{14}=-d\,s$.</div>`,
            say: "Lấy chéo xuôi trừ chéo ngược: a mũ ba cộng a c bình cộng a b bình cộng a d bình, bằng a nhân a bình cộng b bình cộng c bình cộng d bình, tức a nhân s. Ba định thức con còn lại tính tương tự, mỗi cái cũng là sáu tích có chữ. Kết quả M một hai bằng trừ b nhân s, M một ba bằng c nhân s, M một bốn bằng trừ d nhân s. Thầy đã kiểm tra các kết quả này bằng máy, nhưng em thấy rồi đó, mỗi định thức con tốn nhiều phút." },
          { html: R`$$\det A=a(a\,s)-b(-b\,s)+c(c\,s)-d(-d\,s)=s\,(a^2+b^2+c^2+d^2)=s^2$$<div class="callout">Ra cùng đáp số $s^2$ — nhưng phải tính 4 định thức cấp 3 có chữ: khoảng 15 phút trong phòng thi.</div>`,
            say: "Ghép lại: định thức A bằng a nhân a s, trừ b nhân trừ b s, cộng c nhân c s, trừ d nhân trừ d s. Bốn số hạng đều dương: a bình s, b bình s, c bình s, d bình s. Cộng lại bằng s nhân a bình cộng b bình cộng c bình cộng d bình, tức s bình. Cùng đáp số với hai cách trước, và còn không cần chọn dấu. Nhưng phải tính bốn định thức cấp ba có chữ, mất khoảng mười lăm phút, quá tốn thời gian trong phòng thi." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. $A\,{}^tA=sI$, chọn dấu $A=I$</td><td>Ch. II, V §2</td><td>≈ 5 phút</td><td>đề gợi ý $A\,{}^tA$</td></tr><tr><td>2. Chọn dấu bằng hệ số $a^4$</td><td>Ch. V §1.4</td><td>≈ 1 phút (bước dấu)</td><td>khi hệ số dễ thấy</td></tr><tr><td>3. Khai triển trực tiếp</td><td>Ch. V §3.2</td><td>≈ 15 phút</td><td>chỉ để kiểm</td></tr></table>`,
            say: "Bảng so sánh. Cách một dùng tích ma trận của chương hai và định thức của tích ở chương năm, khoảng năm phút, và là cách đề gợi ý. Cách hai giống cách một nhưng chọn dấu bằng hệ số của a mũ bốn dựa trên định nghĩa, bước chọn dấu chỉ khoảng một phút. Cách ba khai triển trực tiếp, khoảng mười lăm phút, chỉ nên dùng để kiểm tra khi có thời gian dư, hoặc không dùng." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: tính $A\,{}^tA=sI_4$ (đề đã gợi ý), $(\det A)^2=s^4$, rồi chọn dấu bằng <b>một dòng</b>: $A=I$ (Cách 1) hoặc hệ số $a^4$ (Cách 2). Tổng cộng 5 phút.</div>`,
            say: "Cho bài này, cách nên chọn là cách một, vì đề đã gợi ý tính A nhân A chuyển vị. Em tính bốn tích bình phương và sáu tích chéo, lấy định thức hai vế, rồi chọn dấu bằng một dòng: hoặc thay a bằng một, b c d bằng không để A thành ma trận đơn vị, hoặc xét hệ số a mũ bốn. Cả hai cách chọn dấu đều gọn. Tổng cộng khoảng năm phút." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung</span>① Đề cho $A\,{}^tA$ hoặc các dòng “vuông góc” ⇒ tính $A\,{}^tA=cI$.<br>② $(\det A)^2=c^n$ ⇒ <b>luôn</b> viết bước chọn dấu.<br>③ Chọn dấu bằng điểm đặc biệt ($A=I$) hoặc hệ số của một hạng tử.<br>④ Khai triển trực tiếp cấp 4 có chữ: tránh.</div>`,
            say: "Quy tắc chung cho các bài tương tự. Một: đề cho A nhân A chuyển vị hoặc các dòng có cấu trúc vuông góc thì tính A nhân A chuyển vị bằng c nhân ma trận đơn vị. Hai: từ bình phương định thức bằng c mũ n, luôn luôn phải viết thêm bước chọn dấu, không bỏ qua. Ba: chọn dấu bằng một điểm đặc biệt làm ma trận thành đơn vị, hoặc bằng hệ số của một hạng tử dễ thấy. Bốn: tránh khai triển trực tiếp định thức cấp bốn có chữ." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 10 giây: $b=c=d=0$</span>Khi đó $A=a\,I_4$ ⇒ $\det A=a^4$, và $s^2=(a^2)^2=a^4$ ✔.</div><div class="callout">Đây cũng là kiểm tra nhanh rằng đáp số $\det A=s^2$ đúng bậc 4.</div>`,
            say: "Mẹo thử lại thứ nhất, mười giây. Cho b, c, d bằng không. Khi đó A chỉ còn a trên đường chéo, A bằng a nhân ma trận đơn vị cấp bốn, định thức bằng a mũ bốn. Còn s bằng a bình, nên s bình bằng a mũ bốn. Hai vế khớp. Cách thử này cũng cho em thấy đáp số phải có bậc bốn theo các chữ, phù hợp với ma trận cấp bốn." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 30 giây: $a=b=1$, $c=d=0$</span>$$A=\begin{pmatrix}1&1&0&0\\-1&1&0&0\\0&0&1&-1\\0&0&1&1\end{pmatrix}$$Hai khối $2\times2$ có $\det=1+1=2$ mỗi khối ⇒ $\det A=4=s^2=(1+1)^2$ ✔.</div>`,
            say: "Mẹo thử lại thứ hai, ba mươi giây. Cho a bằng b bằng một, c bằng d bằng không. Ma trận A thành hai khối chéo hai nhân hai: khối đầu là một, một, trừ một, một và khối sau là một, trừ một, một, một. Mỗi khối có định thức một nhân một trừ một nhân trừ một, bằng hai. Theo công thức khối tam giác, định thức A bằng hai nhân hai, bằng bốn. Còn s bằng một cộng một bằng hai, s bình bằng bốn. Khớp đáp số." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — từ $(\det A)^2=s^4$ suy ngay $\det A=s^2$</span>Thiếu bước chọn dấu: bài sẽ mất điểm dù đáp số đúng. Luôn viết: “$P=\pm s^2$; tại $a=1,b=c=d=0$ có $P=1$ nên dấu $+$”.</div>`,
            say: "Bẫy thứ nhất, và là bẫy chính của bài này: từ bình phương định thức bằng s mũ bốn, suy ngay ra định thức bằng s bình. Dù đáp số đúng, thiếu bước chọn dấu em vẫn bị trừ điểm vì lập luận chưa chặt. Em nên viết: P bằng cộng hoặc trừ s bình, tại a bằng một và b, c, d bằng không thì P bằng một, nên chọn dấu cộng. Chỉ hai dòng mà an toàn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — nhầm $\det(sI_4)$, và đếm tích chéo</span>• $\det(sI_4)=s^4$, <b>không</b> phải $4s$ hay $s$.<br>• $A\,{}^tA$ đối xứng: chỉ cần $4+6=10$ tích, đừng tính đủ 16.<br>• Mỗi tích chéo có 4 số hạng, phải thấy chúng <b>đối nhau từng cặp</b>.</div>`,
            say: "Bẫy thứ hai gồm ba lỗi nhỏ. Một: định thức của s nhân ma trận đơn vị cấp bốn là s mũ bốn, không phải bốn s, cũng không phải s. Hai: A nhân A chuyển vị là ma trận đối xứng, nên chỉ cần mười tích, gồm bốn tích bình phương và sáu tích chéo, không cần tính đủ mười sáu phần tử. Ba: mỗi tích chéo có bốn số hạng, em nên viết ra rõ ràng, để thấy các số hạng đối nhau từng cặp triệt tiêu, tránh sai dấu khi nhân với trừ." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Bài 10", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$A\,{}^tA=(a^2+b^2+c^2+d^2)\,I_4$$$$\det A=(a^2+b^2+c^2+d^2)^2$$</div><div class="callout">Quy trình: $A\,{}^tA=sI_4$ ⇒ $(\det A)^2=s^4$ ⇒ $\det A=\pm s^2$ ⇒ chọn dấu ($A=I$ hoặc hệ số $a^4$) ⇒ $+$.</div>`,
            say: "Tóm tắt Bài mười. Đáp số: A nhân A chuyển vị bằng a bình cộng b bình cộng c bình cộng d bình, nhân ma trận đơn vị cấp bốn. Và định thức của A bằng a bình cộng b bình cộng c bình cộng d bình, tất cả bình phương. Quy trình: tính A nhân A chuyển vị bằng s nhân I, lấy định thức ra bình phương định thức A bằng s mũ bốn, suy ra định thức A bằng cộng trừ s bình, rồi chọn dấu cộng." },
          { html: R`<div class="callout">🎯 Đề thi: thấy “tính $A\,{}^tA$, suy ra $\det A$” ⇒ 10 tích dòng·dòng; ghi $\det(A\,{}^tA)=(\det A)^2$; <b>đừng quên chọn dấu</b>; thử lại bằng $b=c=d=0$.</div>`,
            say: "Chiến lược thi. Thấy đề yêu cầu tính A nhân A chuyển vị rồi suy ra định thức, em làm mười tích dòng với dòng, ghi rõ định thức của A nhân A chuyển vị bằng bình phương định thức A, đừng quên bước chọn dấu, và thử lại bằng cách cho các chữ b, c, d bằng không. Video tiếp theo là Bài mười một, chứng minh công thức định thức của ma trận khối tam giác và tìm một phản ví dụ." }
        ]}
      ]}
    ]
  };
})();
