/* Video giải bài — Chương 0, lt3: Bài tập trong lý thuyết (tr. 12) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["0/lt3"] = {
    id: "g-lt3", title: "Bài tập lý thuyết trang 12 — Phương trình bậc bốn: ba cách giải và mẹo tách phần chẵn, phần lẻ", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<h3>Bài tập trong lý thuyết (tr. 12)</h3><div class="box q"><span class="lbl">Đề bài</span>Tìm các nghiệm hữu tỉ của$$3x^4+5x^3+x^2+5x-2=0$$</div>`,
            say: "Chào em. Đây là bài tập nằm ngay trong phần lý thuyết, trang mười hai của giáo trình: tìm các nghiệm hữu tỉ của phương trình ba x mũ bốn, cộng năm x mũ ba, cộng x bình, cộng năm x, trừ hai, bằng không. Video này đi thẳng vào giải và đặt ba cách cạnh nhau để so tốc độ." },
          { html: R`<div class="chips"><span class="chip c1">bậc 4</span><span class="chip c2">$a_4=3$, $a_0=-2$</span><span class="chip c3">hệ số $5$ xuất hiện 2 lần</span></div><div class="callout">Hai hệ số lẻ bằng nhau ($5x^3$ và $5x$) là một manh mối đáng để ý.</div>`,
            say: "Gạch chân dữ kiện. Phương trình bậc bốn, hệ số cao nhất là ba, hệ số tự do là trừ hai. Có một chi tiết đáng ngờ: hệ số năm xuất hiện hai lần, ở x mũ ba và ở x. Hai số hạng bậc lẻ có cùng hệ số, đó là manh mối để tìm đường tắt." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 11 và ba con đường", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 11: nghiệm hữu tỉ</span></div><div class="box def"><span class="lbl">Ch. 0 §3.8</span>Nghiệm $\dfrac pq$ tối giản ⇒ $p\mid a_0$, $q\mid a_n$.</div>`,
            say: "Đây là dạng mười một, tìm nghiệm hữu tỉ. Công cụ gốc ở mục ba chấm tám: nếu phân số tối giản p trên q là nghiệm của đa thức hệ số nguyên thì p chia hết hệ số tự do và q chia hết hệ số cao nhất. Phần chứng minh đã có trong video ví dụ của dạng." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ứng viên + Horner</span></div><div class="chips"><span class="chip c2">Cách 2: lọc bằng $P(\pm1)$ rồi thử</span></div><div class="chips"><span class="chip c3">Cách 3: tách chẵn – lẻ</span></div>`,
            say: "Ba con đường. Con đường thứ nhất đi đúng sách: viết ứng viên rồi thử bằng Horner. Con đường thứ hai thêm một bộ lọc bằng giá trị tại một và trừ một. Con đường thứ ba không thử số nào cả mà phân tích thẳng bằng cách gom số hạng theo bậc chẵn, bậc lẻ." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công cụ cho từng cách", scenes: [
        { title: "Horner, bộ lọc, chẵn lẻ", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. 0 §3.5 — cho Cách 1</span>Horner: nhân với $c$, cộng hệ số kế. Dư $0$ ⇒ $P=(x-c)Q$.</div><div class="box warn"><span class="lbl">Ngoài giáo trình — cho Cách 2</span>$(p-q)\mid P(1)$<br>$(p+q)\mid P(-1)$</div>`,
            say: "Cách một cần sơ đồ Horner ở mục ba chấm năm: nhân với c, cộng hệ số kế tiếp, dư bằng không thì đa thức chia hết cho x trừ c. Cách hai cần thêm một kết quả ngoài giáo trình: nghiệm p trên q phải có p trừ q chia hết giá trị tại một, và p cộng q chia hết giá trị tại trừ một." },
          { html: R`<div class="box def"><span class="lbl">Cho Cách 3</span>$P=E+O$, với $E$ là phần bậc chẵn, $O$ phần bậc lẻ.<br>Nếu $D\mid E$ và $D\mid O$ thì $D\mid P$.</div><div class="callout">$E=A(x^2)$, $O=x\,B(x^2)$: tìm ƯCLN của $A(t)$, $B(t)$ (§3.4).</div>`,
            say: "Cách ba dựa trên một điều hiển nhiên: một đa thức chia hết cả phần chẵn lẫn phần lẻ thì chia hết tổng. Phần chẵn là một đa thức theo x bình, phần lẻ là x nhân một đa thức theo x bình. Vậy chỉ cần tìm ước chung lớn nhất của hai đa thức theo t bằng x bình, đúng công cụ mục ba chấm bốn." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ứng viên và Horner", title: "Đi đúng sách (≈ 3 phút)", scenes: [
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 1</span>Viết đủ ứng viên, thử bằng Horner, hạ bậc đến bậc 2. Bấm giờ.</div>`,
            say: "Cách một. Em hãy dừng video và thử làm theo cách này trước, nhớ bấm giờ để lát nữa so với hai cách kia. Viết đủ danh sách ứng viên, thử bằng Horner, và hạ bậc cho tới khi còn bậc hai.", wait: 90 },
          { html: R`$$p\mid2$$$$q\mid3$$$$\pm1,\ \pm2,\ \pm\tfrac13,\ \pm\tfrac23$$<div class="callout">Thử số nguyên trước, phân số sau.</div>`,
            say: "Tử số chia hết hai, mẫu số chia hết ba, ta có tám ứng viên: cộng trừ một, cộng trừ hai, cộng trừ một phần ba, cộng trừ hai phần ba. Thứ tự thử nên là số nguyên trước vì tính nhẩm dễ, phân số để sau, khi đa thức đã hạ bậc." },
          { html: R`$$P(1)=12$$$$P(-1)=-8$$$$P(2)=48+40+4+10-2=100$$$$P(-2)=48-40+4-10-2=0$$`,
            say: "Tại một được mười hai, tại trừ một được trừ tám, tại hai được bốn mươi tám cộng bốn mươi cộng bốn cộng mười trừ hai, bằng một trăm. Đến trừ hai: bốn mươi tám trừ bốn mươi cộng bốn trừ mười trừ hai bằng không. Gặp nghiệm đầu tiên." },
          { html: R`<table class="mini"><tr><th></th><th>3</th><th>5</th><th>1</th><th>5</th><th>−2</th></tr><tr><td>$c=-2$</td><td>3</td><td>−1</td><td>3</td><td>−1</td><td>0</td></tr></table>$$Q=3x^3-x^2+3x-1$$`,
            say: "Chia cho x cộng hai bằng Horner: hàng kết quả lần lượt là ba, trừ một, ba, trừ một, dư không. Thương là ba x mũ ba, trừ x bình, cộng ba x, trừ một. Từ đây làm việc với thương, hệ số tự do chỉ còn trừ một." },
          { html: R`$$Q=x^2(3x-1)+(3x-1)$$$$Q=(3x-1)(x^2+1)$$<div class="box sum"><span class="lbl">Nghiệm hữu tỉ</span>$x=-2$, $x=\dfrac13$.</div>`,
            say: "Thương bậc ba này nhóm được ngay: x bình nhân ba x trừ một, cộng thêm ba x trừ một, tức là ba x trừ một nhân x bình cộng một. Ngoặc x bình cộng một luôn dương. Vậy các nghiệm hữu tỉ là trừ hai và một phần ba." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Lọc rồi thử", title: "Bớt công tính (≈ 2 phút)", scenes: [
        { title: "Lọc bằng P(1), P(−1)", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 2</span>Dùng $P(1)=12$, $P(-1)=-8$ để gạch bớt, rồi chỉ thử số còn lại.</div>`,
            say: "Cách hai. Em hãy dừng video và thử làm theo cách này trước. Dùng hai số mười hai và trừ tám để gạch bớt ứng viên, sau đó chỉ thử những số sống sót. Một và trừ một đã biết không phải nghiệm.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Lọc $(p+q)\mid8$: loại $2$ (tổng $3$), loại $\frac23$ (tổng $5$).</span></div><div class="step"><b class="n">2</b><span>Lọc $(p-q)\mid12$: loại $-\frac23$ (hiệu $-5$).</span></div>`,
            say: "Lọc bằng tổng trước, vì tổng phải chia hết tám. Số hai có tổng tử và mẫu là ba, loại. Hai phần ba có tổng năm, loại. Sau đó lọc bằng hiệu, phải chia hết mười hai: trừ hai phần ba có hiệu trừ năm, loại. Ba cú gạch, không phải tính lũy thừa nào." },
          { html: R`<div class="chips"><span class="chip c1">còn $-2$</span><span class="chip c2">còn $\frac13$</span><span class="chip c3">còn $-\frac13$</span></div>$$P(-2)=0$$$$P\left(\tfrac13\right)=0$$$$P\left(-\tfrac13\right)=-\tfrac{100}{27}$$`,
            say: "Còn ba số: trừ hai, một phần ba, trừ một phần ba. Thay vào, trừ hai cho không, một phần ba cho không, còn trừ một phần ba cho trừ một trăm phần hai mươi bảy. Kết quả giống cách một, nhưng số lần phải thay số ít đi hẳn." },
          { html: R`<div class="callout">Trong bài làm: vẫn ghi đủ 8 ứng viên và trình bày phép thử của hai nghiệm. Bộ lọc dùng ở nháp.</div>`,
            say: "Khi viết bài thi, em vẫn ghi đủ tám ứng viên theo định lý, rồi trình bày phép thử cho hai nghiệm tìm được. Bộ lọc nên dùng ngoài nháp để khỏi thử vô ích, vì nó không nằm trong giáo trình. Nếu muốn ghi vào bài thì phải kèm lời chứng minh ngắn." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Tách phần chẵn và phần lẻ", title: "Đường tắt (≈ 1 phút)", scenes: [
        { title: "Giải bằng cách gom nhóm", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước — Cách 3</span>$E=3x^4+x^2-2$, $O=5x^3+5x$. Tìm nhân tử chung.</div>`,
            say: "Cách ba, đường tắt. Em hãy dừng video và thử làm theo cách này trước. Đặt phần chẵn là ba x mũ bốn cộng x bình trừ hai, phần lẻ là năm x mũ ba cộng năm x. Tìm nhân tử chung của hai phần.", wait: 75 },
          { html: R`<div class="step"><b class="n">1</b><span>Nhìn phần <b>lẻ</b> trước vì nó dễ hơn:</span></div>$$O=5x(x^2+1)$$<div class="callout">Ứng cử viên cho nhân tử chung: $x^2+1$.</div>`,
            say: "Mẹo đầu tiên: phân tích phần lẻ trước, vì nó luôn đặt được x ra ngoài, phần còn lại có bậc thấp hơn. Ở đây phần lẻ bằng năm x nhân x bình cộng một. Vậy nếu có nhân tử chung bậc hai thì chỉ có thể là x bình cộng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Kiểm $E$: thay $x^2=-1$</span></div>$$3\cdot(-1)^2+(-1)-2=0\ ✔$$`,
            say: "Bước hai, không cần chia đa thức. Muốn biết phần chẵn có chia hết cho x bình cộng một không, em coi x bình bằng trừ một rồi thay vào: ba nhân một bằng ba, cộng trừ một, trừ hai, bằng không. Vậy phần chẵn chứa nhân tử x bình cộng một." },
          { html: R`$$E=(x^2+1)(3x^2-2)$$$$P=E+O$$$$P=(x^2+1)(3x^2+5x-2)$$`,
            say: "Viết phần chẵn thành x bình cộng một nhân ba x bình trừ hai, thừa số thứ hai suy ra từ hệ số đầu và hệ số tự do. Cộng với phần lẻ và đặt nhân tử chung ra ngoài, trong ngoặc còn ba x bình trừ hai cộng năm x, tức ba x bình cộng năm x trừ hai." },
          { html: R`$$\Delta=25+24=49$$$$x=\frac{-5\pm7}{6}$$<div class="box sum"><span class="lbl">Kết luận</span>$x=\dfrac13$, $x=-2$.</div>`,
            say: "Giải tam thức: delta bằng hai mươi lăm cộng hai mươi bốn, bằng bốn mươi chín. Nghiệm bằng trừ năm cộng trừ bảy, chia sáu, tức một phần ba và trừ hai. Còn x bình cộng một không có nghiệm thực. Bài xong trong khoảng một phút, không thử ứng viên nào." }
        ]},
        { title: "Vì sao đường tắt này chạy được", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Cách nhìn 1 — Euclid (§3.4)</span>Đặt $t=x^2$: $A(t)=3t^2+t-2$, $B(t)=5t+5$.</div>$$A(t)=(t+1)(3t-2)$$$$\gcd(A,B)=t+1$$`,
            say: "Tại sao x bình cộng một lại xuất hiện? Cách nhìn thứ nhất: đặt t bằng x bình, phần chẵn thành ba t bình cộng t trừ hai, phần lẻ sau khi bỏ x thành năm t cộng năm. Ước chung lớn nhất của hai đa thức theo t là t cộng một. Nhờ vậy nhân tử chung được tìm ra có hệ thống, không phải đoán." },
          { html: R`<div class="box thm"><span class="lbl">Cách nhìn 2 — nghiệm $i$ (§3.6, §3.7)</span></div>$$P(i)=3-5i-1+5i-2=0$$<div class="callout">Hệ số thực ⇒ $-i$ cũng là nghiệm ⇒ $x^2+1$ là nhân tử.</div>`,
            say: "Cách nhìn thứ hai, qua số phức. Thay x bằng i: ba nhân i mũ bốn bằng ba, năm nhân i mũ ba bằng trừ năm i, i bình bằng trừ một, rồi cộng năm i trừ hai. Tổng đúng bằng không. Đa thức hệ số thực nên trừ i cũng là nghiệm, và tích hai nhân tử tương ứng là x bình cộng một." },
          { html: R`<div class="box ex"><span class="lbl">Khi nào đường tắt <b>không</b> chạy?</span>$2x^3-3x^2-3x+2$:<br>$E=-3x^2+2$, $O=2x^3-3x$<br>không có nhân tử chung ⇒ quay lại Cách 1.</div>`,
            say: "Đường tắt không phải lúc nào cũng có. Lấy đa thức hai x mũ ba trừ ba x bình trừ ba x cộng hai: phần chẵn là trừ ba x bình cộng hai, phần lẻ là x nhân hai x bình trừ ba. Hai phần không có nhân tử chung, dù đa thức vẫn có ba nghiệm hữu tỉ. Khi đó quay lại cách một." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Đặt ba cách cạnh nhau", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Cách</th><th>Số lần thử</th><th>Thời gian</th><th>Rủi ro</th></tr><tr><td>1. Horner</td><td>tối đa 8</td><td>≈ 3 phút</td><td>tính nhầm</td></tr><tr><td>2. Lọc</td><td>3</td><td>≈ 2 phút</td><td>nhớ sai dấu</td></tr><tr><td>3. Chẵn – lẻ</td><td>0</td><td>≈ 1 phút</td><td>không phải lúc nào cũng có</td></tr></table>`,
            say: "Đặt ba cách cạnh nhau. Cách một có thể phải thử tới tám số, khoảng ba phút, rủi ro chính là tính nhầm. Cách hai chỉ thử ba số, khoảng hai phút, rủi ro là nhớ lẫn tổng với hiệu. Cách ba không thử số nào, khoảng một phút, nhưng không phải bài nào cũng có nhân tử chung." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 3</b> khi thấy hệ số lặp ở các bậc lẻ. Không thấy thì <b>Cách 1</b>: số nguyên trước, phân số sau.</div>`,
            say: "Kết luận cho bài này: chọn cách ba, vì hệ số năm lặp lại ở x mũ ba và x là tín hiệu rõ. Gặp bài tương tự mà không thấy tín hiệu gì, đừng mất quá nửa phút tìm đường tắt, hãy làm cách một, thử số nguyên trước, phân số sau, và hạ bậc ngay khi gặp nghiệm." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Nhận ra đường tắt trong 20 giây", scenes: [
        { title: "Mẹo, thử lại và bẫy", kind: "summary", steps: [
          { html: R`<div class="box ex"><span class="lbl">⚡ Phép thử 20 giây</span>① Phân tích phần lẻ, được $x^2-m$.<br>② Thay $x^2=m$ vào phần chẵn.<br>③ Ra $0$ ⇒ có nhân tử $x^2-m$.</div>`,
            say: "Ghi lại phép thử hai mươi giây. Một: phân tích phần lẻ để lộ ra một nhân tử dạng x bình trừ m. Hai: thay x bình bằng m vào phần chẵn. Ba: nếu ra không thì cả đa thức chia hết cho x bình trừ m. Mẹo này còn dùng được cho bài mười lăm và bài mười sáu." },
          { html: R`<div class="box ex"><span class="lbl">Thử lại bằng Viète (§3.6)</span>4 nghiệm: $-2,\ \frac13,\ i,\ -i$<br>Tổng $=-\dfrac53$ ✔<br>Tích $=-\dfrac23$ ✔</div>`,
            say: "Thử lại bằng định lý Viète. Bốn nghiệm của phương trình là trừ hai, một phần ba, i và trừ i. Tổng bằng trừ năm phần ba, đúng bằng trừ hệ số bậc ba chia hệ số đầu. Tích bằng trừ hai nhân một phần ba nhân một, là trừ hai phần ba, đúng bằng hệ số tự do chia hệ số đầu." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Kết luận cả $\pm i$ là nghiệm <b>hữu tỉ</b>.<br>• Đảo $p$, $q$ ⇒ ứng viên $\pm\frac32$ (sai).<br>• Chia mất nhân tử $3$: phải là $(3x-1)$ hoặc $3\left(x-\frac13\right)$.</div>`,
            say: "Ba bẫy. Một: liệt kê cả i và trừ i vào đáp số, trong khi đề chỉ hỏi nghiệm hữu tỉ. Hai: đảo vai p và q, sinh ra những ứng viên như ba phần hai, hoàn toàn sai. Ba: khi viết dạng phân tích mà quên hệ số ba; phải viết ba x trừ một, hoặc ba nhân x trừ một phần ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Đáp số và bài học", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$P=(3x-1)(x+2)(x^2+1)$<br>Nghiệm hữu tỉ: $\dfrac13$ và $-2$.</div>`,
            say: "Đáp số: đa thức phân tích thành ba x trừ một, nhân x cộng hai, nhân x bình cộng một. Các nghiệm hữu tỉ là một phần ba và trừ hai. Cả ba cách đều dẫn tới kết quả này." },
          { html: R`<div class="callout">🎯 Ba bước nghĩ: nhìn hệ số tìm đường tắt → lọc → Horner. Đường tắt chỉ là phần thưởng, quy trình chuẩn mới là chỗ dựa.</div>`,
            say: "Bài học mang theo: trước tiên liếc qua hệ số xem có đường tắt không, sau đó lọc ứng viên, rồi mới thử bằng Horner. Đường tắt là phần thưởng khi may mắn, còn quy trình chuẩn mới là chỗ dựa chắc chắn trong phòng thi. Cảm ơn em đã xem." }
        ]}
      ]}
    ]
  };
})();
