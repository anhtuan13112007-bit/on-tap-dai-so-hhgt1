/* Video giải bài — Chương 0, e18: Bài 18 — Giáo trình (hệ số của phân thức đơn giản tại nghiệm đơn) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/e18"] = {
    id: "g-e18", title: "Bài 18 — Hệ số tại nghiệm đơn: chứng minh công thức A bằng P(a) chia Q′(a)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài 18 — Giáo trình</h3><div class="box q"><span class="lbl">Đề bài</span>Cho $f=\dfrac PQ$, $a$ là <b>nghiệm đơn</b> của $Q$. Chứng minh: nếu $\dfrac A{X-a}$ là phân thức trong phân tích $f$ thành phân thức đơn giản thì</div>$$A=\dfrac{P(a)}{Q'(a)}$$`,
            say: "Chào em. Đây là video bài mười tám, một bài chứng minh. Cho f bằng P chia Q, và a là nghiệm đơn của Q. Cần chứng minh rằng hệ số A của phân thức A chia X trừ a trong phân tích của f bằng P của a chia Q phẩy tại a." },
          { html: R`<div class="chips"><span class="chip c1">$a$ nghiệm <b>đơn</b></span><span class="chip c2">$\dfrac{A}{X-a}$ có trong phân tích</span><span class="chip c3">$Q'(a)$</span></div><div class="callout">Phải giải thích vì sao <b>đạo hàm của mẫu</b> lại xuất hiện.</div>`,
            say: "Gạch chân ba điều. Một: a là nghiệm đơn, giả thiết này sẽ được dùng nhiều lần, phải chỉ ra chỗ dùng. Hai: A là hệ số của đúng phân thức có mẫu X trừ a. Ba: kết quả có đạo hàm Q phẩy, nên trong lời giải ta phải làm nó xuất hiện." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Một ý chính, ba cách trình bày", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 13 — Phân thức đơn giản</span>Đây là chứng minh cho công thức “che nhân tử”.</div><div class="callout">Ý chính duy nhất: tách riêng nhân tử $X-a$ của $Q$, rồi “giết” mọi số hạng khác tại $X=a$.</div>`,
            say: "Bài thuộc dạng mười ba, và nó chính là phép chứng minh cho kỹ thuật che nhân tử mà em vẫn dùng. Thầy nói thẳng: bài chỉ có một ý chính, là tách riêng nhân tử X trừ a của mẫu rồi làm mọi số hạng khác biến mất tại X bằng a." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: nhân $X-a$, thay $X=a$ — §3.9, §3.5</span></div><div class="chips"><span class="chip c2">Cách 2: đẳng thức đa thức — §3.3, §3.5</span></div><div class="chips"><span class="chip c3">Cách 3: giới hạn — Giải tích</span></div>`,
            say: "Ba cách sau đây thực chất là ba cách trình bày của cùng một ý. Cách một nhân hai vế với X trừ a rồi thay. Cách hai chỉ dùng đẳng thức đa thức và định lý Bézout. Cách ba dùng giới hạn của môn Giải tích, ngắn nhưng phạm vi hẹp hơn." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nghiệm đơn, dạng phân tích, đạo hàm của tích", scenes: [
        { title: "Ba công cụ", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. 0 §3.5 — Bézout, nghiệm đơn</span>$Q(a)=0\iff Q=(X-a)Q_1$.<br>Nghiệm <b>đơn</b>: thêm $Q_1(a)\neq0$.</div>`,
            say: "Công cụ một, chương không mục ba chấm năm. Theo định lý Bézout, a là nghiệm của Q khi và chỉ khi Q chia hết cho X trừ a, viết được Q bằng X trừ a nhân Q một. Nghiệm đơn nghĩa là bội đúng bằng một, tức Q một tại a khác không." },
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.9 — Dạng phân tích</span>Nghiệm đơn $a$ chỉ cho <b>một</b> số hạng:</div>$$f=\dfrac{A}{X-a}+g,\quad g=\dfrac GH$$<div class="callout">$g$ gồm mọi số hạng còn lại (và phần nguyên), $H(a)\neq0$.</div>`,
            say: "Công cụ hai, mục ba chấm chín. Vì a là nghiệm đơn, trong phân tích chỉ có đúng một số hạng có mẫu là lũy thừa của X trừ a, đó là A chia X trừ a. Gộp phần còn lại thành g bằng G chia H, với H tại a khác không. Đây là chỗ dùng giả thiết nghiệm đơn." },
          { html: R`<div class="box thm"><span class="lbl">Đạo hàm của tích (lớp 11)</span></div>$$\big((X-a)Q_1\big)'=Q_1+(X-a)Q_1'$$<div class="callout">Đạo hàm của $X-a$ bằng $1$.</div>`,
            say: "Công cụ ba là đạo hàm của tích đã học ở lớp mười một. Đạo hàm của X trừ a nhân Q một bằng đạo hàm của X trừ a, tức một, nhân Q một, cộng X trừ a nhân đạo hàm của Q một. Chính công thức này sẽ đưa Q phẩy vào bài." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Nhân X − a rồi thay X = a", title: "Đúng tinh thần giáo trình (≈ 3 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết $Q=(X-a)Q_1$, nhân phân tích của $f$ với $X-a$, thay $X=a$, rồi so $Q_1(a)$ với $Q'(a)$.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước. Viết Q theo Q một, nhân cả đẳng thức phân tích với X trừ a, thay X bằng a để tìm A, rồi so sánh Q một tại a với Q phẩy tại a.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$a$ nghiệm đơn ⇒ $Q=(X-a)Q_1$ với $Q_1(a)\neq0$.</span></div>`,
            say: "Bước một. a là nghiệm đơn của Q nên theo mục ba chấm năm, Q bằng X trừ a nhân Q một, trong đó Q một tại a khác không. Câu khác không này phải viết ra, vì lát nữa ta chia cho Q một của a." },
          { html: R`<div class="step"><b class="n">2</b><span>Phân tích (§3.9):</span></div>$$\dfrac{P}{(X-a)Q_1}=\dfrac{A}{X-a}+\dfrac{G}{H}$$<div class="callout">$H(a)\neq0$.</div>`,
            say: "Bước hai. Viết phân tích: P chia X trừ a nhân Q một bằng A chia X trừ a, cộng G chia H, trong đó H tại a khác không. G chia H là tổng của tất cả các phần còn lại, gồm cả phần nguyên nếu có." },
          { html: R`<div class="step"><b class="n">3</b><span>Nhân hai vế với $X-a$:</span></div>$$\dfrac{P}{Q_1}=A+(X-a)\dfrac{G}{H}$$`,
            say: "Bước ba, nhân hai vế với X trừ a. Vế trái rút được X trừ a, còn P chia Q một. Vế phải, số hạng đầu thành hằng số A, số hạng sau mang thêm thừa số X trừ a." },
          { html: R`<div class="step"><b class="n">4</b><span>Thay $X=a$. Được vì $Q_1(a)\neq0$, $H(a)\neq0$:</span></div>$$\dfrac{P(a)}{Q_1(a)}=A+0$$`,
            say: "Bước bốn, thay X bằng a. Ta được phép thay vì hai mẫu Q một và H đều khác không tại a. Số hạng có thừa số X trừ a trở thành không. Vậy A bằng P của a chia Q một của a. Đây chính là quy tắc che nhân tử." },
          { html: R`<div class="step"><b class="n">5</b><span>Đạo hàm của $Q=(X-a)Q_1$:</span></div>$$Q'=Q_1+(X-a)Q_1'$$$$Q'(a)=Q_1(a)$$`,
            say: "Bước năm, làm xuất hiện đạo hàm. Lấy đạo hàm hai vế của Q bằng X trừ a nhân Q một, được Q phẩy bằng Q một cộng X trừ a nhân Q một phẩy. Thay a, số hạng sau bằng không, còn Q phẩy tại a bằng Q một tại a." },
          { html: R`<div class="box sum"><span class="lbl">Kết luận</span></div>$$A=\dfrac{P(a)}{Q'(a)}\qquad\square$$<div class="callout">$Q'(a)=Q_1(a)\neq0$ nên phép chia hợp lệ.</div>`,
            say: "Kết luận: A bằng P của a chia Q phẩy tại a. Nhớ ghi rằng Q phẩy tại a bằng Q một tại a khác không, nên phân số có nghĩa. Bài làm gọn trong năm dòng, khoảng ba phút khi thi." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Đẳng thức đa thức", title: "Không cần thay vào phân thức (≈ 3 phút)", scenes: [
        { title: "Trừ đi số hạng A rồi đòi rút gọn được", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Xét $f-\dfrac{A}{X-a}$. Với $A$ nào thì mẫu của nó không còn $X-a$ sau khi rút gọn?</div>`,
            say: "Cách hai: chỉ dùng đa thức. Em hãy dừng video và thử làm theo cách này trước. Lấy f trừ A chia X trừ a, quy đồng, rồi hỏi: với số A nào thì nhân tử X trừ a ở mẫu biến mất sau khi rút gọn.", wait: 90 },
          { html: R`$$f-\dfrac{A}{X-a}=\dfrac{P-AQ_1}{(X-a)Q_1}$$<div class="callout">Phần này phải bằng $g$, mà mẫu của $g$ không chứa $X-a$.</div>`,
            say: "Quy đồng với mẫu chung là X trừ a nhân Q một: f trừ A chia X trừ a bằng P trừ A nhân Q một, tất cả chia X trừ a nhân Q một. Theo cấu trúc phân tích, hiệu này chính là g, có mẫu không chứa X trừ a." },
          { html: R`<div class="step"><b class="n">1</b><span>Vì $Q_1(a)\neq0$, $X-a$ ở mẫu chỉ mất khi tử chia hết cho $X-a$.</span></div><div class="step"><b class="n">2</b><span>Bézout: điều đó $\iff P(a)-AQ_1(a)=0$.</span></div>`,
            say: "Q một không chia hết cho X trừ a, vì Q một tại a khác không. Vậy X trừ a ở mẫu chỉ có thể bị rút đi nhờ tử. Nghĩa là tử chia hết cho X trừ a, mà theo định lý Bézout, điều này tương đương với giá trị của tử tại a bằng không." },
          { html: R`$$A=\dfrac{P(a)}{Q_1(a)}=\dfrac{P(a)}{Q'(a)}$$<div class="callout">Thêm một kết luận: $A$ <b>tồn tại và duy nhất</b>.</div>`,
            say: "Từ P của a trừ A nhân Q một của a bằng không, suy ra A bằng P của a chia Q một của a, rồi bằng P của a chia Q phẩy tại a như ở cách một. Cách này cho thấy thêm: A tồn tại và chỉ có một giá trị duy nhất." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Giới hạn", title: "Ngắn, chỉ dùng trên ℝ hoặc ℂ (≈ 1 phút)", scenes: [
        { title: "Nhìn A như một giới hạn", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>Tính $\lim\limits_{X\to a}(X-a)f$ theo hai cách.</div>`,
            say: "Cách ba: giới hạn, dùng kiến thức Giải tích ngoài giáo trình. Em hãy dừng video và thử làm theo cách này trước. Tính giới hạn khi X tiến đến a của X trừ a nhân f, theo hai cách rồi so sánh.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Từ dạng phân tích:</span></div>$$(X-a)f=A+(X-a)g\ \to\ A$$<div class="callout">$g$ liên tục gần $a$ vì $H(a)\neq0$.</div>`,
            say: "Cách tính thứ nhất: X trừ a nhân f bằng A cộng X trừ a nhân g. Vì H tại a khác không nên g bị chặn gần a, do đó số hạng sau tiến về không. Vậy giới hạn bằng A." },
          { html: R`<div class="step"><b class="n">2</b><span>Vì $Q(a)=0$:</span></div>$$(X-a)f=\dfrac{P(X)}{\dfrac{Q(X)-Q(a)}{X-a}}$$$$\to\ \dfrac{P(a)}{Q'(a)}$$`,
            say: "Cách tính thứ hai: X trừ a nhân P chia Q. Vì Q của a bằng không, ta viết thành P chia tỉ số Q của X trừ Q của a trên X trừ a. Tỉ số đó tiến về đạo hàm Q phẩy tại a, khác không. Vậy giới hạn bằng P của a chia Q phẩy tại a." },
          { html: R`$$A=\dfrac{P(a)}{Q'(a)}$$<div class="box warn"><span class="lbl">Phạm vi</span>Cần khái niệm giới hạn: chỉ đúng khi $K=\mathbb R$ hoặc $\mathbb C$.</div>`,
            say: "Hai giới hạn là một nên A bằng P của a chia Q phẩy tại a. Cách này đẹp và dễ nhớ, nhưng dựa vào giới hạn, nên chỉ đúng khi trường K là R hoặc C. Với trường bất kỳ của giáo trình thì dùng cách một hoặc cách hai." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh các cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Kiến thức</th><th>Thời gian</th></tr><tr><td>1. Nhân $X-a$</td><td>Ch. 0 §3.5, §3.9</td><td>3 phút</td></tr><tr><td>2. Đa thức</td><td>Ch. 0 §3.3, §3.5</td><td>3 phút</td></tr><tr><td>3. Giới hạn</td><td>Giải tích</td><td>1 phút</td></tr></table>`,
            say: "Chọn cách nào? Cách một dùng mục ba chấm năm và ba chấm chín, khoảng ba phút. Cách hai thêm phép chia đa thức ở mục ba chấm ba, cũng ba phút. Cách ba chỉ một phút nhưng mượn kiến thức Giải tích." },
          { html: R`<div class="box sum"><span class="lbl">Nên chọn khi thi: Cách 1</span>Đúng tinh thần giáo trình, đủ chặt.<br>Cách 3 để <b>nhớ</b> công thức.</div><div class="callout">Quy tắc chung: muốn lấy một hệ số ⇒ nhân với nhân tử tương ứng rồi thay nghiệm.</div>`,
            say: "Kết luận: đi thi viết cách một, vì đúng tinh thần giáo trình và đủ chặt. Cách ba dùng để nhớ công thức. Ý tưởng chung cho các bài tương tự: muốn lấy riêng một hệ số, hãy nhân với nhân tử tương ứng rồi thay nghiệm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử công thức, ứng dụng và lỗi hay gặp", scenes: [
        { title: "Thử trên ví dụ", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">Thử công thức</span>$f=\dfrac{2}{(X-1)(X-2)(X-3)}$, $a=2$:<br>$Q'(2)=(2-1)(2-3)=-1$<br>$A=\dfrac{2}{-1}=-2$ ✔</div>`,
            say: "Mẹo thử công thức mười giây bằng một ví dụ quen. Với tử bằng hai và mẫu có ba nghiệm một, hai, ba, tại a bằng hai thì Q phẩy bằng một nhân trừ một, tức trừ một. Suy ra A bằng trừ hai, trùng với che nhân tử." },
          { html: R`<div class="box def"><span class="lbl">Ứng dụng đẹp: $Q=X^n-1$</span>Nghiệm đơn $\omega$, $Q'=nX^{n-1}$, $\omega^n=1$:</div>$$A_\omega=\dfrac{1}{n\omega^{n-1}}=\dfrac{\omega}{n}$$`,
            say: "Ứng dụng đẹp của công thức: phân tích một chia X mũ n trừ một. Mỗi nghiệm omega là căn bậc n của đơn vị, đều đơn. Đạo hàm là n nhân X mũ n trừ một, và omega mũ n bằng một, nên hệ số bằng omega chia n. Không phải che gì cả." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>• Quên nói $Q_1(a)\neq0$.<br>• Nghiệm bội: $Q'(a)=0$, công thức vô nghĩa.<br>• $(X-1)^2$: $Q'=2(X-1)$, tại $1$ bằng $0$.</div>`,
            say: "Ba bẫy. Một: không nói Q một tại a khác không, mất điểm vì đã chia cho nó. Hai: với nghiệm bội thì Q phẩy tại a bằng không, công thức vô nghĩa. Ba: ví dụ Q là bình phương của X trừ một, đạo hàm hai nhân X trừ một bằng không tại một." },
          { html: R`<div class="callout">Giả thiết <b>nghiệm đơn</b> được dùng ở: ① $Q_1(a)\neq0$; ② phân tích chỉ có <b>một</b> số hạng chứa $X-a$; ③ $Q'(a)\neq0$.</div>`,
            say: "Tóm lại giả thiết a là nghiệm đơn được dùng ở ba chỗ. Một, Q một tại a khác không nên chia được. Hai, trong phân tích chỉ có đúng một số hạng chứa X trừ a, nên phần còn lại biến mất khi nhân và thay. Ba, Q phẩy tại a khác không." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Những điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Khung bài làm</span>① $Q=(X-a)Q_1$, $Q_1(a)\neq0$.<br>② $f=\dfrac{A}{X-a}+\dfrac GH$, $H(a)\neq0$.<br>③ Nhân $X-a$, thay $X=a$.<br>④ $Q'(a)=Q_1(a)$.</div>`,
            say: "Tổng kết khung bài làm bốn dòng. Một: viết Q bằng X trừ a nhân Q một. Hai: viết dạng phân tích, tách riêng số hạng A. Ba: nhân với X trừ a rồi thay X bằng a. Bốn: đạo hàm của tích cho Q phẩy tại a bằng Q một tại a." },
          { html: R`<div class="box q"><span class="lbl">Đã chứng minh</span></div>$$A=\dfrac{P(a)}{Q'(a)}$$<div class="callout">Áp dụng ngay ở Bài 19.</div>`,
            say: "Điều phải chứng minh: A bằng P của a chia Q phẩy tại a. Em sẽ dùng ngay công thức này ở bài mười chín, khi phân tích bảy phân thức. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
