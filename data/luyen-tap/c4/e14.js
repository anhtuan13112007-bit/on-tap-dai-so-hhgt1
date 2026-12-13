/* Video giải bài — Chương 4, e14: Bài 14 — Giáo trình (đúng/sai về đẳng cấu) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/e14"] = {
    id: "g-e14", title: "Bài 14 — Đúng hay sai về đẳng cấu tuyến tính", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 14 — Giáo trình</span>Cho $f:\mathbb R^n\to\mathbb R^n$ là đẳng cấu tuyến tính. Các phát biểu sau đúng hay sai:<br>a) $\operatorname{Ker}f=0$ b) $\dim\operatorname{Im}f=n$ c) $\dim\operatorname{Ker}f^{-1}=\dim\operatorname{Im}f$.</div>`,
            say: "Chào em. Bài mười bốn trong giáo trình là bài đúng sai về đẳng cấu. Cho f từ R n vào R n là đẳng cấu tuyến tính. Hỏi ba phát biểu sau đúng hay sai. Phát biểu a: nhân của f bằng không. Phát biểu b: số chiều của ảnh của f bằng n. Phát biểu c: số chiều của nhân của f nghịch đảo bằng số chiều của ảnh của f." },
          { html: R`<div class="chips"><span class="chip c1">$f$ <b>đẳng cấu</b></span><span class="chip c2">$\mathbb R^n\to\mathbb R^n$ (cùng chiều)</span><span class="chip c3">có cả $f^{-1}$ trong ý c</span></div><div class="callout">Từ khóa là <b>đẳng cấu</b>: song ánh + tuyến tính, và $f^{-1}$ cũng đẳng cấu.</div>`,
            say: "Gạch chân dữ kiện. Một: f là đẳng cấu, tức là ánh xạ tuyến tính và song ánh. Hai: không gian nguồn và đích đều là R n, cùng số chiều. Ba: ở phát biểu c xuất hiện ánh xạ ngược f mũ trừ một, và hai vế của phát biểu c nói về hai đối tượng khác nhau: nhân của f nghịch đảo, và ảnh của f. Đây là chỗ dễ nhầm nhất." },
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Em <b>dừng video</b>, tự quyết định đúng/sai cho a), b), c) và ghi <b>lý do</b> một dòng.</div>`,
            say: "Em hãy dừng video và tự quyết định đúng hay sai cho từng phát biểu, nhớ ghi lý do một dòng, vì đề thi tự luận chấm cả lập luận chứ không chỉ chấm đáp án đúng sai. Sau đó thầy sẽ giải bằng ba cách để em so sánh.", wait: 75 }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng đúng/sai về đơn ánh – toàn ánh – đẳng cấu", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Nhận diện — Dạng 6 (và Dạng 12)</span>Đề cho các phát biểu về <b>đơn ánh, toàn ánh, đẳng cấu</b>, $\operatorname{Ker}$, $\operatorname{Im}$, số chiều ⇒ dùng <b>định nghĩa + Mệnh đề 1.3 + Định lý số chiều</b>.</div>`,
            say: "Nhận diện: bài có các phát biểu đúng sai về đơn ánh, toàn ánh, đẳng cấu, nhân, ảnh và số chiều. Đây là dạng sáu của chương bốn, gắn với dạng mười hai về đẳng cấu. Công cụ chính là định nghĩa, mệnh đề một chấm ba về nhân và ảnh, và định lý số chiều." },
          { html: R`<div class="step"><b class="n">1</b><span>Đơn ánh $\iff\operatorname{Ker}f=\{O\}$; toàn ánh $\iff\operatorname{Im}f=V'$.</span></div><div class="step"><b class="n">2</b><span>$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$.</span></div><div class="step"><b class="n">3</b><span>Phát biểu sai: đưa một <b>phản ví dụ</b> nhỏ.</span></div>`,
            say: "Ba bước chung. Một: đơn ánh khi và chỉ khi nhân bằng không, toàn ánh khi và chỉ khi ảnh là cả không gian đích. Hai: số chiều của ảnh cộng số chiều của nhân bằng số chiều của không gian nguồn. Ba: gặp phát biểu sai thì đưa ra một phản ví dụ nhỏ, như ánh xạ không hoặc ánh xạ đồng nhất." },
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Ý tưởng</b></td><td><b>Kiến thức</b></td></tr><tr><td>1</td><td>định nghĩa + Mệnh đề 1.3</td><td>Ch. IV §1.3, 1.5</td></tr><tr><td>2</td><td>qua ma trận khả nghịch</td><td>Ch. II, IV §2.3</td></tr><tr><td>3</td><td>phản ví dụ cho ý sai</td><td>—</td></tr></table>`,
            say: "Bài này có ba cách. Cách một: dùng định nghĩa đẳng cấu và mệnh đề một chấm ba, chương bốn. Cách hai: đi qua ma trận của f, khả nghịch, dùng chương hai và mục hai chấm ba. Cách ba: phản ví dụ, chỉ dùng cho phát biểu sai. Thầy sẽ làm cả ba, rồi so sánh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại lý thuyết cho từng cách", scenes: [
        { title: "Đẳng cấu, Ker, Im, ma trận", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV, mục 1.5</span>$f:V\to V'$ là <b>đẳng cấu</b> nếu $f$ <b>song ánh</b> và $f,f^{-1}$ tuyến tính. Nhận xét: $f$ song ánh, tuyến tính ⇒ $f^{-1}$ <b>tự động</b> tuyến tính, nên $f^{-1}$ cũng là đẳng cấu.</div>`,
            say: "Lý thuyết một, mục một chấm năm. Ánh xạ f là đẳng cấu nếu f song ánh, f và f nghịch đảo đều tuyến tính. Nhận xét quan trọng: nếu f song ánh và tuyến tính thì f nghịch đảo tự động tuyến tính. Do đó f nghịch đảo cũng là một đẳng cấu, và mọi tính chất của đẳng cấu đúng cho cả f lẫn f nghịch đảo." },
          { html: R`<div class="box thm"><span class="lbl">Ch. IV, mục 1.3 — Mệnh đề</span>$\operatorname{Ker}f=\{O\}\iff f$ đơn ánh; $\operatorname{Im}f=V'\iff f$ toàn ánh.</div><div class="box thm"><span class="lbl">Định lý số chiều</span>$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$.</div>`,
            say: "Lý thuyết hai, mục một chấm ba. Nhân của f bằng chỉ gồm vectơ không khi và chỉ khi f đơn ánh. Ảnh của f bằng cả không gian đích khi và chỉ khi f toàn ánh. Và định lý số chiều: số chiều của ảnh cộng số chiều của nhân bằng số chiều của không gian nguồn. Đây là ba công cụ chính của cả bài." },
          { html: R`<div class="box thm"><span class="lbl">Ch. II · Ch. IV §2.3</span>$f$ đẳng cấu $\iff$ ma trận biểu diễn $A$ <b>khả nghịch</b> ($\det A\neq0$, $\operatorname{rank}A=n$), và $f^{-1}$ có ma trận $A^{-1}$.</div>`,
            say: "Lý thuyết ba, cho cách hai, từ chương hai và mục hai chấm ba. Ánh xạ f là đẳng cấu khi và chỉ khi ma trận biểu diễn A của nó khả nghịch, tức định thức khác không hay hạng bằng n. Khi đó ánh xạ ngược f nghịch đảo có ma trận là A nghịch đảo. Vì hợp của f nghịch đảo và f là ánh xạ đồng nhất, ma trận của nó là ma trận đơn vị." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Định nghĩa + Mệnh đề 1.3", title: "Trích đúng mệnh đề của giáo trình", scenes: [
        { title: "Giải chậm từng ý", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Cách 1: với mỗi ý, tìm <b>mệnh đề</b> của mục 1.3 hoặc 1.5 cho kết luận. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách một. Với mỗi phát biểu, tìm xem mệnh đề nào của mục một chấm ba hoặc một chấm năm cho ra kết luận trực tiếp. Em dừng video và thử trước. Cách này nhanh vì các phát biểu a, b chính là hai nửa của định nghĩa đẳng cấu.", wait: 75 },
          { html: R`<div class="step"><b class="n">a)</b><span>$f$ đẳng cấu ⇒ $f$ song ánh ⇒ <b>đơn ánh</b>.</span></div><div class="step"><b class="n">•</b><span>Mệnh đề 1.3: đơn ánh $\iff\operatorname{Ker}f=\{O\}$.</span></div><div class="callout">a) <b>Đúng</b>: $\operatorname{Ker}f=0$.</div>`,
            say: "Phát biểu a. Đẳng cấu là song ánh, nên f đơn ánh. Theo mệnh đề một chấm ba, f đơn ánh khi và chỉ khi nhân của f chỉ có vectơ không. Vậy nhân của f bằng không, phát biểu a đúng. Chú ý: viết nhân bằng không nghĩa là nhân bằng tập chỉ gồm vectơ không." },
          { html: R`<div class="step"><b class="n">b)</b><span>$f$ song ánh ⇒ <b>toàn ánh</b> ⇒ $\operatorname{Im}f=\mathbb R^n$.</span></div><div class="step"><b class="n">•</b><span>$\dim\operatorname{Im}f=\dim\mathbb R^n=n$.</span></div><div class="callout">b) <b>Đúng</b>.</div>`,
            say: "Phát biểu b. Đẳng cấu là song ánh nên toàn ánh. Theo mệnh đề một chấm ba, toàn ánh nghĩa là ảnh của f bằng cả R n. Số chiều của R n là n, vậy số chiều của ảnh bằng n. Phát biểu b đúng." },
          { html: R`<div class="callout">Kiểm tra chéo bằng định lý số chiều: $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=n+0=n=\dim\mathbb R^n$ ✔</div>`,
            say: "Kiểm tra chéo hai phát biểu bằng định lý số chiều: số chiều của ảnh cộng số chiều của nhân bằng n cộng không, bằng n, đúng bằng số chiều của không gian nguồn R n. Hai kết quả a và b nhất quán với nhau." },
          { html: R`<div class="step"><b class="n">c)</b><span>$f^{-1}$ cũng là đẳng cấu (nhận xét mục 1.5) ⇒ áp dụng ý a) cho $f^{-1}$: $\operatorname{Ker}f^{-1}=\{O\}$.</span></div><div class="step"><b class="n">•</b><span>Do đó $\dim\operatorname{Ker}f^{-1}=0$.</span></div>`,
            say: "Phát biểu c. Vì f nghịch đảo cũng là đẳng cấu, ta áp dụng chính kết quả ý a cho f nghịch đảo: nhân của f nghịch đảo chỉ gồm vectơ không. Suy ra số chiều của nhân của f nghịch đảo bằng không. Đây là vế trái của phát biểu c." },
          { html: R`<div class="step"><b class="n">•</b><span>Vế phải: $\dim\operatorname{Im}f=n$ (ý b), mà $n\ge1$.</span></div><div class="callout">$0\neq n$ ⇒ c) <b>Sai</b>.</div><div class="box ex"><span class="lbl">Sửa lại cho đúng</span>$\dim\operatorname{Ker}f^{-1}=\dim\operatorname{Ker}f\,(=0)$ hoặc $\dim\operatorname{Im}f^{-1}=\dim\operatorname{Im}f\,(=n)$.</div>`,
            say: "Vế phải của phát biểu c là số chiều của ảnh của f, theo ý b bằng n, với n lớn hơn hoặc bằng một. Vế trái bằng không, vế phải bằng n khác không, nên phát biểu c sai. Phát biểu đúng gần giống là: số chiều nhân của f nghịch đảo bằng số chiều nhân của f, cùng bằng không; hoặc số chiều ảnh của f nghịch đảo bằng số chiều ảnh của f, cùng bằng n." },
          { html: R`<div class="ans-line">a) Đúng · b) Đúng · c) Sai</div>`,
            say: "Kết luận cách một: phát biểu a đúng, phát biểu b đúng, phát biểu c sai. Cách này chỉ cần trích dẫn mệnh đề, khoảng một phút cho cả ba ý, và là cách ngắn nhất, rất hợp để trình bày trong bài thi tự luận." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Qua ma trận khả nghịch", title: "Dùng ma trận A khả nghịch", scenes: [
        { title: "Giải chậm từng ý", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Cách 2: gọi $A$ là ma trận của $f$; $f$ đẳng cấu ⇒ $A$ khả nghịch. Hãy trả lời a), b), c) bằng $A$. Em <b>dừng video</b> và thử.</div>`,
            say: "Cách hai. Gọi A là ma trận biểu diễn của f trong cơ sở chính tắc. Vì f đẳng cấu nên A khả nghịch. Hãy trả lời ba phát biểu bằng ngôn ngữ ma trận. Em dừng video và thử trước, nhớ rằng nhân của f chính là tập nghiệm của hệ A x bằng không.", wait: 75 },
          { html: R`<div class="step"><b class="n">B1</b><span>$f$ đẳng cấu ⇒ $A$ khả nghịch (§2.3) ⇒ $\operatorname{rank}A=n$, $\det A\neq0$.</span></div>`,
            say: "Bước một: f đẳng cấu thì ma trận A khả nghịch, theo mục hai chấm ba. Ma trận vuông cấp n khả nghịch thì hạng bằng n và định thức khác không. Hai điều này là điểm xuất phát cho các ý a, b, c." },
          { html: R`<div class="step"><b class="n">a)</b><span>$\operatorname{Ker}f=\{x:Ax=0\}$. Nhân hai vế với $A^{-1}$: $x=A^{-1}\cdot0=0$.</span></div><div class="callout">$\operatorname{Ker}f=\{0\}$ ⇒ a) <b>Đúng</b>.</div>`,
            say: "Ý a. Nhân của f là tập các x thỏa A nhân x bằng không. Nhân cả hai vế với A nghịch đảo từ bên trái, ta được x bằng A nghịch đảo nhân không, tức x bằng không. Vậy hệ chỉ có nghiệm không, nhân của f chỉ có vectơ không, phát biểu a đúng." },
          { html: R`<div class="step"><b class="n">b)</b><span>$\operatorname{Im}f=L(\text{các cột của }A)$; hạng $n$ ⇒ $n$ cột <b>độc lập tuyến tính</b>.</span></div><div class="callout">$\dim\operatorname{Im}f=\operatorname{rank}A=n$ ⇒ b) <b>Đúng</b>.</div>`,
            say: "Ý b. Ảnh của f là không gian sinh bởi các cột của A. Vì hạng của A bằng n, cả n cột độc lập tuyến tính, nên chúng sinh ra không gian n chiều, tức cả R n. Số chiều của ảnh bằng hạng của A, bằng n. Phát biểu b đúng." },
          { html: R`<div class="step"><b class="n">c)</b><span>$f^{-1}$ có ma trận $A^{-1}$ — cũng khả nghịch, vì $(A^{-1})^{-1}=A$.</span></div><div class="step"><b class="n">•</b><span>$A^{-1}x=0\Rightarrow x=A\cdot0=0$ ⇒ $\operatorname{Ker}f^{-1}=\{0\}$, $\dim=0$.</span></div><div class="callout">$0\neq n=\dim\operatorname{Im}f$ ⇒ c) <b>Sai</b>.</div>`,
            say: "Ý c. Ánh xạ f nghịch đảo có ma trận A nghịch đảo, và A nghịch đảo cũng khả nghịch với nghịch đảo là A. Giải A nghịch đảo nhân x bằng không, nhân hai vế với A, được x bằng không. Nhân của f nghịch đảo chỉ gồm vectơ không, số chiều bằng không, khác n là số chiều của ảnh của f. Phát biểu c sai." },
          { html: R`<div class="ans-line">a) Đúng · b) Đúng · c) Sai</div><div class="callout">Cách 2 mất khoảng 1 phút; chỉ nên dùng khi đề đã cho sẵn ma trận $A$.</div>`,
            say: "Cùng một kết luận: a đúng, b đúng, c sai. Cách hai mất khoảng một phút, dài hơn cách một một chút, nên chỉ nên dùng khi đề đã cho sẵn ma trận A hoặc khi em quen suy nghĩ bằng ma trận hơn bằng ánh xạ." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Phản ví dụ cho ý sai", title: "Chỉ cần một ví dụ cụ thể", scenes: [
        { title: "Phản ví dụ cho ý c)", kind: "practice", steps: [
          { html: R`<div class="box warn"><span class="lbl">Tự làm trước</span>Cách 3: để chứng tỏ c) sai, chỉ cần <b>một</b> đẳng cấu $f$ cụ thể mà $\dim\operatorname{Ker}f^{-1}\neq\dim\operatorname{Im}f$. Em <b>dừng video</b> và tìm.</div>`,
            say: "Cách ba, dùng cho phát biểu sai. Để chứng tỏ phát biểu c sai, em chỉ cần đưa ra một đẳng cấu f cụ thể sao cho số chiều nhân của f nghịch đảo khác số chiều ảnh của f. Em dừng video và thử tìm một ví dụ đơn giản nhất có thể.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>Chọn $f=\mathrm{id}_{\mathbb R^n}$ (ví dụ $n=2$: $f(x,y)=(x,y)$). Song ánh, tuyến tính ⇒ đẳng cấu.</span></div><div class="step"><b class="n">B2</b><span>$f^{-1}=\mathrm{id}$ ⇒ $\operatorname{Ker}f^{-1}=\{O\}$ ⇒ $\dim=0$.</span></div>`,
            say: "Chọn f là ánh xạ đồng nhất của R n, chẳng hạn với n bằng hai, f của x, y bằng x, y. Nó tuyến tính và song ánh nên là đẳng cấu. Ánh xạ ngược của nó cũng là ánh xạ đồng nhất, và nhân của ánh xạ đồng nhất chỉ gồm vectơ không, nên số chiều của nhân của f nghịch đảo bằng không." },
          { html: R`<div class="step"><b class="n">B3</b><span>$\operatorname{Im}f=\mathbb R^n$ ⇒ $\dim\operatorname{Im}f=n$ (ví dụ $n=2$: bằng 2).</span></div><div class="callout">$0\neq2$ ⇒ c) <b>Sai</b> (phản ví dụ).</div>`,
            say: "Ảnh của ánh xạ đồng nhất là cả R n, số chiều bằng n, với n bằng hai thì bằng hai. Không bằng hai khác hai, nên phát biểu c không đúng cho ánh xạ đồng nhất. Một phản ví dụ cụ thể là đủ để kết luận phát biểu c sai." },
          { html: R`<div class="box ex"><span class="lbl">Thêm một phản ví dụ không tầm thường</span>$f(x,y)=(x+y,\ y)$, $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $\det A=1$; $f^{-1}(u,v)=(u-v,\ v)$ có $\operatorname{Ker}=\{0\}$ ($\dim0$), còn $\dim\operatorname{Im}f=2$.</div>`,
            say: "Để chắc chắn không phải trường hợp đặc biệt của ánh xạ đồng nhất, lấy thêm ví dụ f của x, y bằng x cộng y, phẩy, y. Ma trận một, một, không, một có định thức bằng một, khác không, nên f là đẳng cấu. Ánh xạ ngược là u trừ v, phẩy, v, và nhân của nó chỉ gồm vectơ không, số chiều bằng không, trong khi số chiều ảnh của f bằng hai." },
          { html: R`<div class="callout">Lưu ý: phản ví dụ chỉ <b>bác bỏ</b> được ý sai. Ý <b>đúng</b> như a), b) phải được <b>chứng minh</b> (Cách 1 hoặc 2); ví dụ minh họa không chứng minh được.</div>`,
            say: "Một lưu ý quan trọng. Phản ví dụ chỉ dùng để bác bỏ phát biểu sai. Với phát biểu đúng như a và b, thử vài ví dụ rồi kết luận là không đủ, em phải chứng minh tổng quát bằng cách một hoặc cách hai. Đây là lỗi mất điểm rất phổ biến khi làm bài đúng sai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Chương</b></td><td><b>Thời gian</b></td><td><b>Dùng khi</b></td></tr><tr><td>1 mệnh đề</td><td>IV §1.3, 1.5</td><td>≈ 1′</td><td>ý <b>đúng</b></td></tr><tr><td>2 ma trận</td><td>II, IV §2.3</td><td>≈ 1′</td><td>đề cho $A$</td></tr><tr><td>3 phản ví dụ</td><td>—</td><td>≈ 20″</td><td>ý <b>sai</b></td></tr></table>`,
            say: "Bảng so sánh. Cách một, trích mệnh đề, chương bốn mục một chấm ba và một chấm năm, khoảng một phút, dùng cho phát biểu đúng. Cách hai, qua ma trận, chương hai và mục hai chấm ba, cũng khoảng một phút, dùng khi đề cho sẵn ma trận A. Cách ba, phản ví dụ, chỉ khoảng hai mươi giây, dùng cho phát biểu sai." },
          { html: R`<div class="box sum"><span class="lbl">Nhanh nhất cho Bài 14</span>Ý đúng (a, b): <b>Cách 1</b>, trích mệnh đề. Ý sai (c): <b>Cách 3</b>, phản ví dụ $f=\mathrm{id}$ — đủ điểm.</div><div class="callout">Quy tắc: <b>đúng ⇒ chứng minh</b>, <b>sai ⇒ phản ví dụ</b>.</div>`,
            say: "Cách tối ưu cho bài mười bốn: hai ý đúng a và b dùng cách một, trích đúng mệnh đề của giáo trình. Ý sai c dùng cách ba, đưa phản ví dụ ánh xạ đồng nhất, vẫn đủ điểm. Quy tắc chung cho mọi bài đúng sai: phát biểu đúng thì chứng minh, phát biểu sai thì đưa phản ví dụ. Đừng cố chứng minh một phát biểu sai." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, thử lại, lỗi hay gặp", scenes: [
        { title: "Mẹo và bẫy", kind: "summary", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mẹo nhìn nhanh</span>Với đẳng cấu $f:V\to V$: $\operatorname{Ker}f=\operatorname{Ker}f^{-1}=\{O\}$ và $\operatorname{Im}f=\operatorname{Im}f^{-1}=V$. Nhìn <b>“Ker” và “bằng 0”</b>, <b>“Im” và “bằng $n$”</b> là khớp ngay.</div>`,
            say: "Mẹo nhìn nhanh: với một đẳng cấu từ không gian V vào chính nó, cả f lẫn f nghịch đảo đều có nhân chỉ gồm vectơ không, và ảnh là cả không gian. Nên khi thấy chữ nhân thì nghĩ đến không, khi thấy chữ ảnh thì nghĩ đến n. Phát biểu nào so sánh nhân với ảnh, tức không với n, gần như chắc chắn sai." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span><ul><li>Phát biểu c) so sánh <b>chéo</b> $\operatorname{Ker}f^{-1}$ với $\operatorname{Im}f$ — hai vế không cùng loại.</li><li>Quên $n\ge1$ khi kết luận $0\neq n$.</li><li>Chỉ thử ví dụ rồi kết luận ý <b>đúng</b>.</li></ul></div>`,
            say: "Ba bẫy hay gặp. Một: phát biểu c so sánh chéo nhân của f nghịch đảo với ảnh của f, hai vế không cùng loại, đọc lướt rất dễ tưởng đúng. Hai: quên rằng n lớn hơn hoặc bằng một khi kết luận không khác n. Ba: chỉ thử vài ví dụ rồi kết luận một phát biểu đúng, đó không phải là chứng minh." }
        ]},
        { title: "Thử sức: năm phát biểu tương tự", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Thử sức</span>$f:\mathbb R^n\to\mathbb R^n$ là đẳng cấu. Đúng hay sai?<br>1) $\dim\operatorname{Ker}f^{-1}=\dim\operatorname{Ker}f$<br>2) $\dim\operatorname{Im}f^{-1}=\dim\operatorname{Im}f$<br>3) $\operatorname{Ker}f=0\Rightarrow f$ là đẳng cấu<br>4) $g:\mathbb R^n\to\mathbb R^{n+1}$ đơn ánh ⇒ $g$ đẳng cấu<br>5) $\det A=0$</div>`,
            say: "Thử sức với năm phát biểu tương tự, trong đó f từ R n vào R n là đẳng cấu. Một: số chiều nhân của f nghịch đảo bằng số chiều nhân của f. Hai: số chiều ảnh của f nghịch đảo bằng số chiều ảnh của f. Ba: nếu nhân của f bằng không thì f là đẳng cấu. Bốn: ánh xạ g đơn ánh từ R n vào R n cộng một là đẳng cấu. Năm: định thức của ma trận f bằng không. Em dừng video và thử trước.", wait: 90 },
          { html: R`<div class="step"><b class="n">1)</b><span><b>Đúng</b>: $0=0$.</span></div><div class="step"><b class="n">2)</b><span><b>Đúng</b>: $n=n$.</span></div><div class="step"><b class="n">3)</b><span><b>Đúng</b> (cùng chiều $n$; Hệ quả 1, §1.3: $\operatorname{Ker}=0$ ⇒ song ánh).</span></div><div class="step"><b class="n">4)</b><span><b>Sai</b>: $\dim\operatorname{Im}g=n\lt n+1$ ⇒ không toàn ánh.</span></div><div class="step"><b class="n">5)</b><span><b>Sai</b>: đẳng cấu ⇒ $\det A\neq0$.</span></div>`,
            say: "Đáp án. Một đúng, vì cả hai bằng không. Hai đúng, vì cả hai bằng n. Ba đúng: hai không gian cùng số chiều n, nhân bằng không thì f đơn ánh, và theo hệ quả một của mục một chấm ba thì f cũng toàn ánh, nên song ánh, tức đẳng cấu. Bốn sai: ảnh của g có số chiều n, nhỏ hơn n cộng một, nên g không thể toàn ánh. Năm sai: đẳng cấu thì ma trận khả nghịch, định thức khác không." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tóm tắt Bài 14", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>Đẳng cấu ⇒ $\operatorname{Ker}=\{O\}$, $\operatorname{Im}=$ cả không gian ⇒ a) Đúng, b) Đúng.</li><li>$\dim\operatorname{Ker}f^{-1}=0\neq n=\dim\operatorname{Im}f$ ⇒ c) <b>Sai</b>.</li><li>Ý đúng: trích mệnh đề · ý sai: phản ví dụ.</li></ul></div>`,
            say: "Tóm tắt Bài mười bốn. Đẳng cấu thì nhân chỉ gồm vectơ không, ảnh là cả không gian, nên a đúng và b đúng. Số chiều nhân của f nghịch đảo bằng không, khác n là số chiều ảnh của f, nên c sai. Cách làm tối ưu: ý đúng thì trích mệnh đề của giáo trình, ý sai thì đưa phản ví dụ như ánh xạ đồng nhất." },
          { html: R`<div class="callout">Luyện thêm: <b>Bài 17</b> (7 phát biểu đúng/sai về ánh xạ tuyến tính, đơn ánh, toàn ánh) và <b>Dạng 12</b> (số chiều). Nhớ ghi <b>lý do</b> dưới mỗi đáp án.</div>`,
            say: "Em hãy luyện thêm Bài mười bảy, gồm nhiều phát biểu đúng sai về ánh xạ tuyến tính, đơn ánh và toàn ánh, và xem lại dạng mười hai về số chiều. Nhớ ghi lý do dưới mỗi đáp án vì đề thi tự luận chấm cả lập luận. Hẹn gặp em ở video sau." }
        ]}
      ]}
    ]
  };
})();
