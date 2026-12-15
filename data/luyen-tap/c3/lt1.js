/* Video giải bài — Chương 3, lt1: Bài tập trong lý thuyết — tr. 43 (tính chất (3), (4), (5b), (6) của không gian vector) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["3/lt1"] = {
    id: "g-lt1", title: "Bài tập lý thuyết tr. 43 — bốn tính chất của không gian vector chứng minh từ tiên đề", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập lý thuyết — tr. 43</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh các tính chất còn lại của Mệnh đề mục 1.1:<br>(3) $x+z=y+z\Rightarrow x=y$;<br>(4) $x+y=z\Rightarrow x=z-y$;<br>(5b) $\alpha O=O$;<br>(6) $(-1)x=-x$.</div>`,
            say: "Chào em. Đây là video bài tập lý thuyết ở trang bốn mươi ba. Đề yêu cầu chứng minh bốn tính chất còn lại của mệnh đề ở mục một chấm một. Tính chất ba là giản ước: x cộng z bằng y cộng z thì x bằng y. Tính chất bốn là chuyển vế: x cộng y bằng z thì x bằng z trừ y. Tính chất năm b: lăm-đa nhân vector không bằng vector không. Tính chất sáu: trừ một nhân x bằng vector đối của x." },
          { html: R`<div class="chips"><span class="chip c1">Chỉ được dùng 8 tiên đề (V1)–(V8)</span><span class="chip c2">Đã có: (1), (2), (5a)</span><span class="chip c3">Mỗi dấu “=” ghi tên tiên đề</span></div><div class="callout"><b>Không</b> được “chuyển vế đổi dấu” hay “chia cho $\alpha$” khi chưa chứng minh (4).</div>`,
            say: "Thầy gạch chân. Dữ kiện duy nhất là tám tiên đề của không gian vector, cộng với các tính chất đã có sẵn: tính duy nhất của vector không, tính duy nhất của vector đối, và không nhân x bằng vector không. Cần chú ý: x là vector bất kỳ của không gian bất kỳ, nên không được làm như với số thực, như chuyển vế đổi dấu, khi chưa chứng minh. Mỗi dấu bằng phải có lý do là một tiên đề." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Chứng minh từ tiên đề, một hướng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 1: chứng minh từ tiên đề</span><span class="chip c2">Một hướng: chuỗi đẳng thức</span></div><div class="box ex"><span class="lbl">Dấu hiệu</span>“Chứng minh tính chất của không gian vector” ⇒ viết <b>chuỗi đẳng thức</b>, trên mỗi dấu “=” ghi (V1)…(V8).</div>`,
            say: "Nhận diện. Đây là bài chứng minh lý thuyết từ tiên đề, thuộc dạng một. Chỉ có một hướng đi: viết một chuỗi đẳng thức, mỗi dấu bằng ghi rõ là dùng tiên đề nào hay giả thiết nào. Không có tính toán số, nên cái khó là kỷ luật: không nhảy bước, không dùng tính chất chưa được chứng minh." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: chuỗi đẳng thức cho cả 4 tính chất — Ch. III §1.1</span><span class="chip c2">Cách 2: trình bày khác cho (5b), (6) — dùng (5a), (V7)</span></div><div class="callout">Hai cách là hai <b>cách trình bày</b>; (3), (4) chỉ có một cách. Thứ tự làm: <b>(3) trước</b>, vì ba ý sau dùng giản ước.</div>`,
            say: "Giáo trình cho hai cách trình bày. Cách một: chuỗi đẳng thức ghi tiên đề, làm cho cả bốn tính chất. Cách hai: cách trình bày khác cho hai tính chất năm b và sáu, dùng thêm tính chất năm a, không nhân x bằng vector không, và tiên đề V bảy. Thứ tự nên làm: tính chất ba trước, vì các tính chất sau dùng giản ước." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Tám tiên đề và các tính chất đã có", scenes: [
        { title: "Tám tiên đề (Ch. III §1.1)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Bốn tiên đề của phép cộng</span>(V1) $x+y=y+x$. (V2) $(x+y)+z=x+(y+z)$. (V3) $x+O=x$. (V4) $x+(-x)=O$.</div>`,
            say: "Nhắc lại tám tiên đề, mục một chấm một. Bốn tiên đề về phép cộng. V một: giao hoán, x cộng y bằng y cộng x. V hai: kết hợp, x cộng y rồi cộng z bằng x cộng, y cộng z. V ba: x cộng vector không bằng x. V bốn: x cộng vector đối của x bằng vector không. Hay nhầm nhất là V ba với V bốn, em nhớ V ba nói về vector không, V bốn nói về vector đối." },
          { html: R`<div class="box def"><span class="lbl">Bốn tiên đề của phép nhân số</span>(V5) $(\alpha+\beta)x=\alpha x+\beta x$. (V6) $\alpha(x+y)=\alpha x+\alpha y$. (V7) $\alpha(\beta x)=(\alpha\beta)x$. (V8) $1x=x$.</div>`,
            say: "Bốn tiên đề về phép nhân với số. V năm: phân phối theo tổng các số, lăm-đa cộng bêta nhân x bằng lăm-đa x cộng bêta x. V sáu: phân phối theo tổng các vector. V bảy: kết hợp, lăm-đa nhân, bêta nhân x, bằng tích lăm-đa bêta nhân x. V tám: một nhân x bằng x." },
          { html: R`<div class="box thm"><span class="lbl">Đã có sẵn (lý thuyết)</span>(1) $O$ duy nhất. (2) vector đối $-x$ duy nhất. (5a) $0x=O$. Ký hiệu $z-y:=z+(-y)$.</div>`,
            say: "Ba kết quả đã có sẵn trong lý thuyết, được phép dùng. Tính chất một: vector không là duy nhất. Tính chất hai: vector đối của x là duy nhất, tức nếu x cộng u bằng vector không thì u chính là vector đối của x. Tính chất năm a: không nhân x bằng vector không. Quy ước: z trừ y nghĩa là z cộng vector đối của y." }
        ]}
      ]},

      /* ================= CÁCH 1 — (3) ================= */
      { sec: "Cách 1 — Chuỗi đẳng thức: tính chất (3) giản ước", title: "Ch. III §1.1 (≈ 1,5 phút)", scenes: [
        { title: "Tính chất (3) — giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — (3)</span>Giả sử $x+z=y+z$. Hãy viết $x=\dots=y$, bắt đầu từ $x=x+O$ và thay $O$ bằng $z+(-z)$.</div>`,
            say: "Cách một, tính chất ba, giản ước. Em hãy dừng video và thử làm theo cách này trước. Gợi ý theo đề: cộng vector đối của z vào hai vế. Cụ thể, bắt đầu từ x bằng x cộng vector không, thay vector không bằng z cộng vector đối của z, rồi dùng tính kết hợp để ghép x cộng z. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Từ $x$ đi đến $(x+z)+(-z)$:</span></div>$$x\overset{(V3)}=x+O\overset{(V4)}=x+(z+(-z))\overset{(V2)}=(x+z)+(-z)$$`,
            say: "Bước một. Bắt đầu từ x. Dấu bằng thứ nhất, tiên đề V ba: x bằng x cộng vector không. Dấu bằng thứ hai, tiên đề V bốn áp dụng cho z: vector không bằng z cộng vector đối của z. Dấu bằng thứ ba, tiên đề V hai, kết hợp: x cộng, z cộng vector đối của z, bằng, x cộng z, rồi cộng vector đối của z." },
          { html: R`<div class="step"><b class="n">2</b><span>Thay giả thiết $x+z=y+z$:</span></div>$$(x+z)+(-z)\overset{\text{gt}}=(y+z)+(-z)$$`,
            say: "Bước hai. Dùng giả thiết x cộng z bằng y cộng z, thay vào trong ngoặc. Ta được y cộng z, rồi cộng vector đối của z. Đây là bước duy nhất dùng giả thiết của bài." },
          { html: R`<div class="step"><b class="n">3</b><span>Đi ngược đến $y$:</span></div>$$(y+z)+(-z)\overset{(V2)}=y+(z+(-z))\overset{(V4)}=y+O\overset{(V3)}=y$$<div class="box sum"><span class="lbl">Kết luận (3)</span>$x=y$. $\square$</div>`,
            say: "Bước ba. Dùng V hai để kết hợp lại: y cộng, z cộng vector đối của z. Dùng V bốn: trong ngoặc bằng vector không. Dùng V ba: y cộng vector không bằng y. Ghép ba bước lại: x bằng y. Chứng minh xong, chuỗi dài bảy dấu bằng, dấu nào cũng có lý do. Tính chất ba này sẽ được dùng cho (5b) ngay sau đây." }
        ]}
      ]},

      /* ================= CÁCH 1 — (4) ================= */
      { sec: "Cách 1 — Chuỗi đẳng thức: tính chất (4) chuyển vế", title: "Ch. III §1.1 (≈ 1,5 phút)", scenes: [
        { title: "Tính chất (4) — giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — (4)</span>Giả sử $x+y=z$. Cộng $-y$ vào hai vế, rồi rút gọn vế trái bằng (V2), (V4), (V3).</div>`,
            say: "Tính chất bốn, chuyển vế. Em hãy dừng video và thử làm theo cách này trước. Từ x cộng y bằng z, cộng vector đối của y vào bên phải hai vế. Vế trái rút gọn được về x nhờ ba tiên đề V hai, V bốn, V ba. Vế phải chính là z trừ y theo ký hiệu. Làm xong em bấm tiếp để đối chiếu.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Cộng $-y$ vào bên phải hai vế của $x+y=z$:</span></div>$$(x+y)+(-y)=z+(-y)$$`,
            say: "Bước một. Từ giả thiết x cộng y bằng z. Hai vector bằng nhau thì cộng cùng một vector vào, kết quả vẫn bằng nhau. Cộng vector đối của y vào bên phải hai vế: x cộng y rồi cộng vector đối của y, bằng z cộng vector đối của y." },
          { html: R`<div class="step"><b class="n">2</b><span>Rút gọn vế trái:</span></div>$$(x+y)+(-y)\overset{(V2)}=x+(y+(-y))\overset{(V4)}=x+O\overset{(V3)}=x$$`,
            say: "Bước hai. Rút gọn vế trái. Dấu thứ nhất, V hai kết hợp: x cộng, y cộng vector đối của y. Dấu thứ hai, V bốn: y cộng vector đối của y bằng vector không. Dấu thứ ba, V ba: x cộng vector không bằng x. Vậy vế trái bằng x." },
          { html: R`<div class="step"><b class="n">3</b><span>Vế phải: $z+(-y)=z-y$ theo ký hiệu.</span></div><div class="box sum"><span class="lbl">Kết luận (4)</span>$x=z-y$. $\square$</div>`,
            say: "Bước ba. Vế phải là z cộng vector đối của y, đúng bằng z trừ y theo quy ước. Ghép lại: x bằng z trừ y. Chứng minh xong. Đây chính là phép chuyển vế mà em quen dùng, nhưng giờ có chứng minh từ tiên đề nên được phép dùng trong không gian vector bất kỳ." }
        ]}
      ]},

      /* ================= CÁCH 1 — (5b) ================= */
      { sec: "Cách 1 — Chuỗi đẳng thức: tính chất (5b) αO = O", title: "Ch. III §1.1 (≈ 1,5 phút)", scenes: [
        { title: "Tính chất (5b) — giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — (5b)</span>Viết $O=O+O$ rồi khai triển $\alpha(O+O)$ bằng (V6). Sau đó dùng (3) để giản ước.</div>`,
            say: "Tính chất năm b. Em hãy dừng video và thử làm theo cách này trước. Gợi ý của đề: lăm-đa nhân vector không bằng lăm-đa nhân, vector không cộng vector không. Khai triển bằng tiên đề V sáu, ta được một đẳng thức dạng a bằng a cộng a. Rồi dùng tính chất ba, giản ước, để kết luận. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>$O+O=O$ (V3 với $x=O$). Do đó:</span></div>$$\alpha O\overset{(V3)}=\alpha(O+O)\overset{(V6)}=\alpha O+\alpha O$$`,
            say: "Bước một. Theo V ba áp dụng cho x bằng vector không: vector không cộng vector không bằng vector không. Nên lăm-đa nhân vector không bằng lăm-đa nhân, vector không cộng vector không. Rồi tiên đề V sáu, phân phối theo tổng vector: bằng lăm-đa vector không cộng lăm-đa vector không. Gọi a là lăm-đa nhân vector không, ta có a bằng a cộng a." },
          { html: R`<div class="step"><b class="n">2</b><span>Cũng có $O+\alpha O\overset{(V1)}=\alpha O+O\overset{(V3)}=\alpha O$. Vậy:</span></div>$$\alpha O+\alpha O=\alpha O=O+\alpha O$$`,
            say: "Bước hai. Ta cũng có vector không cộng a bằng a cộng vector không, theo V một, giao hoán, và bằng a, theo V ba. Vậy a cộng a bằng a, và a cũng bằng vector không cộng a. Do đó hai tổng a cộng a và vector không cộng a bằng nhau, và cùng có số hạng a ở bên phải." },
          { html: R`<div class="step"><b class="n">3</b><span>Áp dụng (3) với $x=\alpha O$, $y=O$, $z=\alpha O$: $x+z=y+z\Rightarrow x=y$.</span></div><div class="box sum"><span class="lbl">Kết luận (5b)</span>$\alpha O=O$. $\square$</div>`,
            say: "Bước ba. Áp dụng tính chất ba, giản ước, với x bằng a, y bằng vector không, z bằng a. Giả thiết x cộng z bằng y cộng z đã có ở bước hai. Kết luận: a bằng vector không, tức lăm-đa nhân vector không bằng vector không. Chứng minh xong. Chú ý ta không được nói bằng cách trừ hai vế, vì phép trừ chỉ có sau khi chứng minh tính chất bốn và ba." },
          { html: R`<div class="callout">Sơ đồ: (V3) ⇒ (V6) ⇒ $a=a+a$ ⇒ (V1), (V3) ⇒ (3) giản ước ⇒ $\alpha O=O$.</div>`,
            say: "Tóm tắt sơ đồ của chứng minh này để em nhớ. Dùng V ba và V sáu để được a bằng a cộng a. Dùng V một và V ba để viết a bằng vector không cộng a. Dùng tính chất ba để giản ước a ở bên phải. Đây là mẫu chứng minh hay gặp: gặp a bằng a cộng a, hãy giản ước." }
        ]}
      ]},

      /* ================= CÁCH 1 — (6) ================= */
      { sec: "Cách 1 — Chuỗi đẳng thức: tính chất (6) (−1)x = −x", title: "Ch. III §1.1 (≈ 1,5 phút)", scenes: [
        { title: "Tính chất (6) — giải chậm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — (6)</span>Tính $x+(-1)x$ bằng (V8), (V5), (5a). Rồi dùng tính duy nhất của vector đối.</div>`,
            say: "Tính chất sáu. Em hãy dừng video và thử làm theo cách này trước. Tính x cộng, trừ một nhân x, bằng cách viết x thành một nhân x, rồi gom bằng tiên đề V năm, và dùng không nhân x bằng vector không. Sau đó dùng tính duy nhất của vector đối để kết luận. Làm xong em bấm tiếp để đối chiếu.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Tính $x+(-1)x$:</span></div>$$x+(-1)x\overset{(V8)}=1x+(-1)x\overset{(V5)}=(1+(-1))x=0x\overset{(5a)}=O$$`,
            say: "Bước một. Tính x cộng, trừ một nhân x. Dấu thứ nhất, V tám: x bằng một nhân x. Dấu thứ hai, V năm, đọc ngược: một nhân x cộng bêta nhân x bằng, một cộng bêta, nhân x, với bêta bằng trừ một. Dấu thứ ba: một cộng trừ một bằng không, trong trường số. Dấu thứ tư: tính chất năm a, không nhân x bằng vector không." },
          { html: R`<div class="step"><b class="n">2</b><span>Vậy $(-1)x$ thỏa $x+(-1)x=O$, tức là một vector đối của $x$.</span></div><div class="step"><b class="n">3</b><span>Theo (2), vector đối của $x$ là <b>duy nhất</b> ⇒ $(-1)x=-x$.</span></div><div class="box sum"><span class="lbl">Kết luận (6)</span>$(-1)x=-x$. $\square$</div>`,
            say: "Bước hai. Kết quả cho thấy vector trừ một nhân x cộng với x ra vector không, tức nó thỏa định nghĩa của vector đối của x. Bước ba. Theo tính chất hai, vector đối của x là duy nhất, nên vector trừ một nhân x phải trùng với vector đối của x. Vậy trừ một nhân x bằng vector đối của x. Chứng minh xong cả bốn tính chất theo cách một." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Trình bày khác cho (5b) và (6)", title: "Ch. III §1.1, dùng (5a) và (V7) (≈ 3 phút)", scenes: [
        { title: "(5b) và (6) — không cần giản ước, không cần tính duy nhất", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>(5b): dùng (5a) với $x=O$ để viết $O=0O$, rồi (V7). (6): cộng $-x$ vào bên trái đẳng thức $x+(-1)x=O$.</div>`,
            say: "Cách hai, trình bày khác cho tính chất năm b và sáu. Em hãy dừng video và thử làm theo cách này trước. Với năm b: dùng không nhân x bằng vector không, thay x bằng vector không, rồi nhớ tiên đề V bảy. Với sáu: cộng vector đối của x vào bên trái đẳng thức đã có, rồi rút gọn. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>(5a) với $x=O$: $0O=O$. Thay $O$ bởi $0O$:</span></div>$$\alpha O=\alpha(0O)\overset{(V7)}=(\alpha\cdot0)O=0O\overset{(5a)}=O$$`,
            say: "Tính chất năm b, cách hai. Theo tính chất năm a với x bằng vector không, không nhân vector không bằng vector không. Nên lăm-đa nhân vector không bằng lăm-đa nhân, không nhân vector không. Theo V bảy, bằng tích lăm-đa nhân không, rồi nhân vector không. Tích lăm-đa nhân không bằng không trong trường số. Cuối cùng, theo năm a, không nhân vector không bằng vector không." },
          { html: R`<div class="callout">Cách 2 cho (5b): <b>3 dấu “=”</b>, không cần (3) giản ước; chỉ cần (5a) đã có.</div>`,
            say: "Nhận xét. Cách hai cho tính chất năm b chỉ có ba dấu bằng, không cần giản ước, vì ta đã dùng sẵn kết quả năm a. So với cách một dùng V ba, V sáu, V một, rồi giản ước, cách hai ngắn hơn một nửa. Điều kiện là em phải chắc là được phép dùng năm a, và trong bài này, năm a đã chứng minh trong lý thuyết." },
          { html: R`<div class="step"><b class="n">2</b><span>(6): đã có $x+(-1)x=O$ (bước 1 của Cách 1). Cộng $-x$ vào <b>bên trái</b>:</span></div>$$(-x)+\big(x+(-1)x\big)=(-x)+O=-x$$`,
            say: "Tính chất sáu, cách hai. Ta đã có x cộng, trừ một nhân x, bằng vector không, từ bước một của cách một. Cộng vector đối của x vào bên trái hai vế. Vế phải: vector đối của x cộng vector không, bằng vector đối của x, theo V ba và V một. Vế trái là vector đối của x cộng, x cộng trừ một nhân x. Giờ ta rút gọn vế trái." },
          { html: R`<div class="step"><b class="n">3</b><span>Rút gọn vế trái:</span></div>$$(-x)+(x+(-1)x)\overset{(V2)}=((-x)+x)+(-1)x\overset{(V1),(V4)}=O+(-1)x\overset{(V1),(V3)}=(-1)x$$`,
            say: "Rút gọn vế trái. Dấu thứ nhất, V hai, kết hợp. Dấu thứ hai: vector đối của x cộng x bằng x cộng vector đối của x, theo V một, và bằng vector không, theo V bốn. Dấu thứ ba: vector không cộng một vector bằng chính vector đó, theo V một và V ba. Vậy vế trái bằng trừ một nhân x." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận (6) — Cách 2</span>$(-1)x=-x$. Không cần viện dẫn tính duy nhất (2).</div>`,
            say: "Ghép hai vế: trừ một nhân x bằng vector đối của x. Cách hai cho tính chất sáu không cần dùng tính duy nhất của vector đối, nhưng phải rút gọn thêm bằng ba tiên đề V hai, V một, V ba. Hai cách cho cùng kết luận, độ dài tương đương, nên với tính chất sáu em chọn cách nào nhớ kỹ hơn thì dùng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH NÀO ================= */
      { sec: "Chọn cách nào?", title: "So sánh hai cách trình bày — cách tối ưu khi thi", scenes: [
        { title: "So sánh hai cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Chương</th><th>Thời gian</th><th>Khi nào dùng</th></tr><tr><td>1 Chuỗi đẳng thức</td><td>III §1.1</td><td>≈ 6 phút (4 tính chất)</td><td>mọi tính chất</td></tr><tr><td>2 Dùng (5a), (V7)</td><td>III §1.1</td><td>≈ 3 phút (5b, 6)</td><td>(5b) ngắn hơn</td></tr></table>`,
            say: "Bảng so sánh. Cách một, chuỗi đẳng thức ghi tiên đề, chương ba mục một chấm một, khoảng sáu phút cho cả bốn tính chất, dùng được cho mọi tính chất. Cách hai, dùng năm a và V bảy, cũng chương ba mục một chấm một, khoảng ba phút cho hai tính chất năm b và sáu, ngắn hơn ở năm b. Cả hai chỉ dùng tiên đề của không gian vector." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn cho bài này</span>Bài chỉ có <b>một hướng</b>: điểm nằm ở việc <b>ghi tên tiên đề</b> trên mỗi dấu “=” (Cách 1). Cách 2 ngắn hơn cho (5b) khi đã có (5a).</div>`,
            say: "Cách nên chọn khi thi cho bài này. Bài chỉ có một hướng, nên điểm số nằm ở chỗ em ghi tên tiên đề trên mỗi dấu bằng. Dùng cách một cho tính chất ba và bốn, vì chỉ có cách đó. Với năm b, dùng cách hai nếu em chắc năm a được phép dùng, chỉ ba dấu bằng, ít sai sót. Với sáu, hai cách ngang nhau, chọn cách em nhớ rõ hơn." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung</span>Chứng minh từ tiên đề: (i) viết chuỗi đẳng thức từ vế này đến vế kia; (ii) ghi tên tiên đề trên <b>mỗi</b> dấu “=”; (iii) làm các tính chất theo thứ tự phụ thuộc.</div>`,
            say: "Quy tắc chung cho mọi bài chứng minh từ tiên đề. Một: viết chuỗi đẳng thức đi từ vế này đến vế kia. Hai: ghi tên tiên đề hay giả thiết trên mỗi dấu bằng, không bỏ dấu nào. Ba: sắp xếp các tính chất theo thứ tự phụ thuộc, tính chất nào làm trước thì được dùng cho các tính chất sau, như ở đây tính chất ba được dùng cho năm b." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Mẹo 1 — thứ tự làm</span>Làm <b>(3) trước</b> — (5b) dùng giản ước. (4) và (6) độc lập với nhau.</div><div class="box ex"><span class="lbl">Mẹo 2 — mẫu</span>Gặp $a=a+a$ hoặc $a+z=b+z$ ⇒ <b>giản ước</b> bằng (3).</div>`,
            say: "Mẹo thứ nhất. Làm tính chất ba trước, vì năm b dùng giản ước; bốn và sáu thì độc lập. Mẹo thứ hai. Khi gặp đẳng thức dạng a bằng a cộng a, hoặc a cộng z bằng b cộng z, đó là dấu hiệu dùng giản ước theo tính chất ba. Gặp x cộng một thứ gì đó bằng vector không, đó là dấu hiệu dùng tính duy nhất của vector đối." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại 10–30 giây</span>Trong $\mathbb R^2$: $x=(1,2)$ ⇒ $(-1)x=(-1,-2)=-x$ ✔; $\alpha O=\alpha(0,0)=(0,0)$ ✔. Chỉ để kiểm <b>tính đúng</b>, không thay chứng minh.</div>`,
            say: "Cách thử lại trong mười đến ba mươi giây. Lấy một ví dụ cụ thể trong R hai: x bằng một, hai thì trừ một nhân x bằng trừ một, trừ hai, đúng là vector đối của x. Lăm-đa nhân vector không, không bằng vector không, không. Ví dụ chỉ giúp em tin rằng mệnh đề đúng, và dò xem có ghi nhầm dấu hay không. Nó không thay thế chứng minh, vì đề yêu cầu cho không gian vector bất kỳ." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — “chuyển vế đổi dấu”, “chia cho $\alpha$”</span>Chưa được dùng trước khi chứng minh (4); $K$ có phép chia nhưng $V$ thì không có phép chia vector.</div>`,
            say: "Bẫy thứ nhất, lỗi phổ biến nhất. Viết chuyển vế đổi dấu hay chia hai vế cho lăm-đa khi chưa chứng minh. Trong không gian vector, chỉ có phép nhân vector với số, không có chia vector. Phép chuyển vế chỉ được phép sau khi chứng minh xong tính chất bốn; ở các bước trước phải cộng vector đối vào từng vế một cách tường minh." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — nhầm tên tiên đề</span>(V3): $x+O=x$ (vector <b>không</b>). (V4): $x+(-x)=O$ (vector <b>đối</b>). Ghi nhầm hai cái này mất điểm.</div><div class="box warn"><span class="lbl">Bẫy 3 — kết hợp ngầm</span>Đổi $(x+y)+z$ thành $x+(y+z)$ phải ghi (V2); đổi thứ tự phải ghi (V1).</div>`,
            say: "Bẫy thứ hai: nhầm tên tiên đề V ba với V bốn. V ba nói x cộng vector không bằng x, V bốn nói x cộng vector đối bằng vector không. Bẫy thứ ba: đổi ngoặc hay đổi thứ tự một cách ngầm. Mỗi lần dịch ngoặc phải ghi V hai, mỗi lần đổi chỗ hai vector phải ghi V một. Giám khảo của loại bài này đếm từng dấu bằng." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Nhắc lại những điều cần nhớ", scenes: [
        { title: "Tổng kết bài lt1", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Kết quả</span>(3) giản ước, (4) chuyển vế, (5b) $\alpha O=O$, (6) $(-1)x=-x$ — đều chứng minh từ (V1)–(V8).</div><div class="chips"><span class="chip c1">C1: chuỗi đẳng thức ≈ 6 phút</span><span class="chip c2">C2: dùng (5a), (V7) ≈ 3 phút</span></div>`,
            say: "Tổng kết. Bốn tính chất đã được chứng minh từ tám tiên đề: giản ước, chuyển vế, lăm-đa nhân vector không bằng vector không, và trừ một nhân x bằng vector đối của x. Hai cách trình bày: chuỗi đẳng thức cho cả bốn, và cách hai ngắn hơn cho năm b và sáu, nhờ năm a và V bảy. Cả hai chỉ dùng tiên đề." },
          { html: R`<div class="box thm"><span class="lbl">Ba điều nhớ</span>1. Ghi tiên đề trên <b>mỗi</b> dấu “=”.<br>2. Làm (3) trước; $a=a+a$ ⇒ giản ước.<br>3. Không “chuyển vế”, không “chia” trước khi chứng minh.</div>`,
            say: "Ba điều cần nhớ. Một: ghi tên tiên đề trên mỗi dấu bằng. Hai: làm tính chất ba trước, và gặp a bằng a cộng a thì giản ước. Ba: không chuyển vế, không chia hai vế khi chưa chứng minh tính chất bốn. Em hãy tự viết lại chứng minh tính chất sáu không nhìn video, ghi đủ tên tiên đề. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
