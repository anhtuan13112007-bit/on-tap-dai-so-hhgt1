/* Video giải bài — Chương 5, d14: Dạng 14 — ví dụ mẫu (hướng, diện tích, thể tích, ma trận Gram; Wronskian) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["5/d14"] = {
    id: "g-d14", title: "Dạng 14 — hướng, diện tích, thể tích, ma trận Gram và Wronskian: diện tích hình bình hành bằng bốn cách (ví dụ mẫu)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mẫu của Dạng 14</h3><div class="box q"><span class="lbl">Đề bài (ví dụ tr. 78)</span>Tính diện tích hình bình hành tạo bởi $a_1=(3,1,0)$ và $a_2=(1,3,2)$.</div>`,
            say: "Chào em. Đây là video của dạng mười bốn, dạng cuối cùng của chương năm: hướng, diện tích, thể tích, ma trận Gram và Wronskian. Ví dụ mẫu lấy ở trang bảy mươi tám của giáo trình. Đề cho hai vectơ: a một bằng ba, một, không; a hai bằng một, ba, hai. Yêu cầu: tính diện tích hình bình hành do hai vectơ này tạo ra." },
          { html: R`<div class="chips"><span class="chip c1">Không gian $\mathbb R^3$ ($n=3$)</span><span class="chip c2">Chỉ có $k=2$ vectơ</span><span class="chip c3">Số nguyên nhỏ</span></div><div class="callout">$k=2\lt n=3$ ⇒ ma trận các vectơ cỡ $3\times2$ <b>không vuông</b> ⇒ không có định thức để tính ngay. Cần công thức khác.</div>`,
            say: "Thầy gạch chân ba điều. Một: các vectơ nằm trong không gian ba chiều. Hai: chỉ có hai vectơ, nên ma trận ghép chúng lại có ba dòng, hai cột, không phải ma trận vuông. Ba: số liệu nguyên, nhỏ. Điều thứ hai là mấu chốt: ma trận không vuông thì không có định thức, vì vậy em không thể lấy trị tuyệt đối định thức. Ta cần một công thức khác, và có tới bốn cách." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Dạng 14 và bốn cách giải", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Dạng 14 — khi nào nhận ra</span>① Hai cơ sở / bộ vectơ <b>cùng hướng</b> hay không.<br>② Diện tích hình bình hành, thể tích hình hộp, tứ diện.<br>③ Phép biến đổi $T$ làm diện tích, thể tích nhân lên bao nhiêu lần.<br>④ Chứng minh hệ hàm độc lập tuyến tính bằng Wronskian.</div>`,
            say: "Dạng mười bốn gồm bốn loại câu hỏi. Một: hỏi hai cơ sở hoặc một bộ vectơ có cùng hướng hay không. Hai: tính diện tích hình bình hành, thể tích hình hộp hay tứ diện. Ba: cho một phép biến đổi tuyến tính và hỏi diện tích, thể tích bị nhân lên bao nhiêu lần. Bốn: chứng minh một hệ hàm độc lập tuyến tính bằng Wronskian. Ví dụ mẫu của chúng ta thuộc loại hai." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: ma trận Gram — Ch. V §4.5</span><span class="chip c2">Cách 2: tích có hướng — Ch. I §3.6</span><span class="chip c3">Cách 3: $\|a\|^2\|b\|^2-\langle a,b\rangle^2$ — Ch. I</span><span class="chip c4">Cách 4: định thức con — Cauchy–Binet (để kiểm)</span></div>`,
            say: "Bài này giải được bằng bốn cách. Cách một: ma trận Gram, mục bốn chấm năm chương năm, đây là cách của giáo trình. Cách hai: tích có hướng, chương một mục ba chấm sáu, chỉ dùng trong không gian ba chiều. Cách ba: độ dài bình phương hai vectơ nhân với nhau, trừ tích vô hướng bình phương, cũng của chương một. Cách bốn: tổng bình phương các định thức con cấp hai, gọi là công thức Cauchy–Binet, nằm ngoài giáo trình, em chỉ dùng để kiểm tra." },
          { html: R`<div class="box warn"><span class="lbl">Dấu hiệu chọn cách</span>• Trong $\mathbb R^3$, hai vectơ ⇒ tích có hướng, 1 phút.<br>• Trong $\mathbb R^n$ với $n\ge4$ hoặc $k\ge3$ vectơ không vuông ⇒ chỉ còn Gram.<br>• $n$ vectơ trong $\mathbb R^n$ ⇒ $|\det|$, không cần Gram.</div>`,
            say: "Dấu hiệu để chọn cách. Trong không gian ba chiều với hai vectơ, tích có hướng là nhanh nhất, khoảng một phút. Nếu không gian có từ bốn chiều trở lên, hoặc có nhiều vectơ mà ma trận không vuông, thì tích có hướng không dùng được, chỉ còn Gram. Còn nếu số vectơ đúng bằng số chiều thì ma trận vuông, chỉ cần trị tuyệt đối của định thức, không cần Gram." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại ngắn cả dạng, rồi riêng cho từng cách", scenes: [
        { title: "Hướng, thể tích và hệ số co dãn", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. V §4.4 — Hướng</span>Hai cơ sở <b>cùng hướng</b> $\iff\det P>0$ ($P$: ma trận chuyển).<br>Trong $\mathbb R^n$: $(e_1,\dots,e_n)$ cùng hướng chính tắc $\iff\det(e_1,\dots,e_n)>0$.<br>Trong $\mathbb R^3$: $(u,v,w)$ <b>thuận</b> $\iff\det(u,v,w)>0$.</div>`,
            say: "Lý thuyết thứ nhất, chương năm, mục bốn chấm bốn: hướng. Hai cơ sở cùng hướng khi định thức của ma trận chuyển cơ sở dương, ngược hướng khi âm. Trong không gian R n, bộ n vectơ cùng hướng chính tắc khi định thức của chúng dương. Riêng trong không gian ba chiều, bộ ba u, v, w gọi là thuận khi định thức của ba vectơ đó dương. Tóm lại, hướng chỉ là dấu của định thức." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.5 — $n$ vectơ trong $\mathbb R^n$</span>$$\text{tt}(a_1,\dots,a_n)=|\det(a_1,\dots,a_n)|$$Ảnh qua $T$ có ma trận $A$ vuông: $V(T(P))=|\det A|\cdot V(P)$. Bảo toàn hướng nếu $\det A>0$, đảo hướng nếu $\det A\lt0$.</div>`,
            say: "Lý thuyết thứ hai, mục bốn chấm năm. Thể tích hình hộp tạo bởi n vectơ trong không gian n chiều bằng trị tuyệt đối định thức của chúng. Nếu cho hình qua phép biến đổi tuyến tính T có ma trận vuông A, thì diện tích hay thể tích bị nhân với trị tuyệt đối định thức A. Dấu của định thức A cho biết T giữ nguyên hay đảo hướng." },
          { html: R`<div class="box q"><span class="lbl">Ví dụ nhanh về hệ số co dãn</span>Nếu $\det T=-3$: $T$ <b>đảo hướng</b> và nhân diện tích với $|-3|=3$.<br>Nếu $\det T=\frac12$: giữ hướng, diện tích giảm còn một nửa.</div>`,
            say: "Một ví dụ nhanh để nhớ. Giả sử định thức của T bằng trừ ba. Dấu trừ cho biết T đảo hướng. Trị tuyệt đối ba cho biết mọi diện tích hay thể tích được nhân với ba. Còn nếu định thức bằng một phần hai thì giữ nguyên hướng và diện tích giảm đi một nửa. Em chỉ cần nhớ: dấu cho hướng, trị tuyệt đối cho tỉ lệ." },
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.5 — ma trận Gram (cho $k\lt n$ vectơ)</span>$A=(a_1\ \cdots\ a_k)$ cỡ $n\times k$ (các cột là vectơ).$$V_k=\sqrt{\det\big(\,{}^tA\,A\big)}$$Phần tử $(i,j)$ của $\,{}^tAA$ là $\langle a_i,a_j\rangle$.</div>`,
            say: "Lý thuyết thứ ba, mục bốn chấm năm, ma trận Gram, đây là lý thuyết cho cách một. Khi số vectơ k nhỏ hơn số chiều n, ta xếp các vectơ thành các cột của ma trận A cỡ n nhân k. Thể tích k chiều của hình hộp tạo bởi chúng bằng căn bậc hai của định thức ma trận chuyển vị của A nhân A. Phần tử dòng i cột j của ma trận này chính là tích vô hướng của a i và a j." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 78)</span>Giáo trình in $\sqrt{140-60}$; đúng là $\sqrt{140-36}$ vì $\det=10\cdot14-6^2$. Kết quả $2\sqrt{26}$ in đúng.</div>`,
            say: "Một lưu ý nhỏ về giáo trình. Ở trang bảy mươi tám, lời giải ví dụ này in căn của một trăm bốn mươi trừ sáu mươi. Số sáu mươi là in nhầm. Đúng là một trăm bốn mươi trừ ba mươi sáu, vì sáu bình phương bằng ba mươi sáu. Kết quả cuối cùng hai căn hai mươi sáu thì giáo trình in đúng. Lát nữa em sẽ thấy ta tính ra đúng con số này." }
        ]},
        { title: "Wronskian và các công thức cho cách 2, 3, 4", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. V §4.6 — Wronskian</span>$$W(f_0,\dots,f_n)(x)=\begin{pmatrix}f_0&\cdots&f_n\\f_0'&\cdots&f_n'\\\vdots&&\vdots\\f_0^{(n)}&\cdots&f_n^{(n)}\end{pmatrix}$$$\det W(x_0)\neq0$ tại <b>một</b> điểm $x_0$ ⇒ hệ hàm ĐLTT.</div>`,
            say: "Lý thuyết thứ tư, mục bốn chấm sáu, Wronskian, cho loại câu hỏi thứ tư của dạng này. Em lập ma trận mà dòng đầu là các hàm, dòng hai là đạo hàm cấp một, dòng ba là đạo hàm cấp hai, và cứ thế. Nếu định thức của ma trận này khác không tại chỉ một điểm x không nào đó, thì cả hệ hàm độc lập tuyến tính. Em chú ý chữ: chỉ cần một điểm, em chọn điểm nào dễ tính nhất." },
          { html: R`<div class="box warn"><span class="lbl">Không có chiều ngược lại!</span>$\det W(x_0)\neq0\ \Rightarrow\ $ ĐLTT.<br>Nhưng $\det W\equiv0$ <b>không</b> suy ra phụ thuộc tuyến tính. Đây là điều kiện <b>đủ</b>, không phải điều kiện cần (xem bài lt2).</div>`,
            say: "Điều quan trọng nhất cần nhớ về Wronskian: chỉ có một chiều. Wronskian khác không tại một điểm thì hệ độc lập tuyến tính. Nhưng nếu Wronskian bằng không thì không kết luận được gì, hệ có thể vẫn độc lập. Nói cách khác, đây là điều kiện đủ chứ không phải điều kiện cần. Câu hỏi này xuất hiện ngay ở bài lý thuyết lt hai của chương này." },
          { html: R`<div class="box def"><span class="lbl">Ch. I §3.6 — tích có hướng (cách 2)</span>$\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\||\sin\varphi|=$ diện tích hình bình hành.<br>$\vec u\times\vec v=\big(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1\big)$</div>`,
            say: "Lý thuyết cho cách hai, chương một mục ba chấm sáu. Độ dài tích có hướng của hai vectơ bằng tích hai độ dài nhân giá trị tuyệt đối sin góc giữa chúng, và đó chính là diện tích hình bình hành. Tọa độ tích có hướng: thành phần thứ nhất là u hai v ba trừ u ba v hai. Thành phần thứ hai là u ba v một trừ u một v ba. Thành phần thứ ba là u một v hai trừ u hai v một." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I — đẳng thức Lagrange (cách 3)</span>$$\|\vec u\times\vec v\|^2=\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2$$Vì $\langle u,v\rangle^2=\|u\|^2\|v\|^2\cos^2\varphi$ nên $\|u\|^2\|v\|^2\sin^2\varphi=\|u\|^2\|v\|^2-\langle u,v\rangle^2$.</div>`,
            say: "Lý thuyết cho cách ba, vẫn từ chương một, gọi là đẳng thức Lagrange. Bình phương độ dài tích có hướng bằng bình phương độ dài của u nhân bình phương độ dài của v, trừ bình phương tích vô hướng. Lý do rất đơn giản: tích vô hướng bình phương bằng hai bình phương độ dài nhân cô sin bình phương, và một trừ cô sin bình phương là sin bình phương. Đẳng thức này đúng trong cả không gian R n, chứ không chỉ ba chiều." },
          { html: R`<div class="box thm"><span class="lbl">Cauchy–Binet (cách 4 — ngoài giáo trình)</span>$A$ cỡ $n\times2$, gọi $M_{ij}$ là định thức con cấp 2 gồm dòng $i$, $j$ của $A$: $$\det({}^tAA)=\sum_{i\lt j}M_{ij}^2$$ Với $n=3$: ba định thức con.</div>`,
            say: "Cuối cùng là công thức Cauchy–Binet cho cách bốn, nằm ngoài giáo trình. Với ma trận A có n dòng và hai cột, định thức của chuyển vị A nhân A bằng tổng bình phương của mọi định thức con cấp hai, mỗi định thức con lấy từ hai dòng của A. Khi n bằng ba thì có ba định thức con. Em đừng viết cách này vào bài thi, chỉ dùng nó để tự kiểm tra." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Ma trận Gram", title: "Tính định thức ma trận Gram rồi lấy căn (≈ 2 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Lập ma trận $A$ có hai cột $a_1,a_2$. Tính $\,{}^tAA$ (các tích vô hướng), lấy định thức, rồi lấy căn.</div>`,
            say: "Cách một, ma trận Gram. Em hãy dừng video và thử làm theo cách này trước. Em xếp a một và a hai thành hai cột của một ma trận ba nhân hai. Rồi tính ma trận Gram, gồm bốn tích vô hướng, lấy định thức và cuối cùng lấy căn bậc hai. Cẩn thận: định thức Gram là bình phương diện tích, đừng quên lấy căn. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Xếp các vectơ làm cột: $$A=\begin{pmatrix}3&1\\1&3\\0&2\end{pmatrix}$$</span></div>`,
            say: "Bước một. Ma trận A có hai cột. Cột thứ nhất là a một: ba, một, không. Cột thứ hai là a hai: một, ba, hai. Vậy A có ba dòng, hai cột. Ma trận chuyển vị A có hai dòng, ba cột, dòng đầu là ba, một, không, dòng hai là một, ba, hai." },
          { html: R`<div class="step"><b class="n">2</b><span>$\langle a_1,a_1\rangle=3^2+1^2+0^2=9+1+0=10$</span></div>`,
            say: "Bước hai, tính tích vô hướng của a một với chính nó. Ba bình phương là chín, một bình phương là một, không bình phương là không. Cộng lại: chín cộng một cộng không bằng mười. Đây sẽ là phần tử góc trên trái của ma trận Gram." },
          { html: R`<div class="step"><b class="n">3</b><span>$\langle a_2,a_2\rangle=1^2+3^2+2^2=1+9+4=14$</span></div>`,
            say: "Bước ba, tích vô hướng của a hai với chính nó. Một bình phương là một, ba bình phương là chín, hai bình phương là bốn. Một cộng chín cộng bốn bằng mười bốn. Đây là phần tử góc dưới phải." },
          { html: R`<div class="step"><b class="n">4</b><span>$\langle a_1,a_2\rangle=3\cdot1+1\cdot3+0\cdot2=3+3+0=6$</span></div>`,
            say: "Bước bốn, tích vô hướng của a một và a hai. Ba nhân một bằng ba. Một nhân ba bằng ba. Không nhân hai bằng không. Cộng lại bằng sáu. Tích vô hướng có tính đối xứng, nên a hai nhân a một cũng bằng sáu, và ta điền sáu vào cả hai ô chéo phụ." },
          { html: R`$$\,{}^tAA=\begin{pmatrix}10&6\\6&14\end{pmatrix}$$<div class="callout">Ma trận Gram luôn <b>đối xứng</b> — đây là cách kiểm nhanh.</div>`,
            say: "Ghép bốn số lại, ma trận Gram là mười, sáu ở dòng trên, sáu, mười bốn ở dòng dưới. Em để ý nó đối xứng qua đường chéo chính. Nếu em tính ra một ma trận Gram không đối xứng, chắc chắn đã nhầm ở đâu đó. Cỡ của nó là hai nhân hai, bằng số vectơ, chứ không phải ba nhân ba." },
          { html: R`$$\det\,{}^tAA=10\cdot14-6\cdot6=140-36=104$$`,
            say: "Bước năm, tính định thức cấp hai. Mười nhân mười bốn bằng một trăm bốn mươi. Sáu nhân sáu bằng ba mươi sáu. Một trăm bốn mươi trừ ba mươi sáu bằng một trăm lẻ bốn. Em nhớ là trừ ba mươi sáu, giống như giáo trình đã in nhầm sáu mươi." },
          { html: R`$$\text{dt}=\sqrt{104}=\sqrt{4\cdot26}=2\sqrt{26}$$`,
            say: "Bước sáu, lấy căn bậc hai, vì định thức Gram là bình phương diện tích. Một trăm lẻ bốn bằng bốn nhân hai mươi sáu. Căn của bốn là hai, nên diện tích bằng hai căn hai mươi sáu. Hai mươi sáu bằng hai nhân mười ba, không có thừa số chính phương, nên không rút gọn thêm được." },
          { html: R`<div class="box sum"><span class="lbl">Cách 1 — đáp số</span>$2\sqrt{26}\approx10{,}198$ (đơn vị diện tích).<br>Ưu điểm: dùng được trong $\mathbb R^n$ <b>bất kỳ</b>, với $k$ vectơ bất kỳ.</div>`,
            say: "Đáp số cách một: hai căn hai mươi sáu, xấp xỉ mười phẩy một chín tám. Cách này mất khoảng hai phút, hơi dài vì phải tính bốn tích vô hướng. Nhưng ưu điểm lớn là nó dùng được trong không gian bất kỳ, với số vectơ bất kỳ, nên đây là cách tổng quát mà giáo trình dạy." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Tích có hướng", title: "Chỉ dùng trong không gian ba chiều, nhanh nhất (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Tính $a_1\times a_2$ theo công thức chương I, rồi tính độ dài của nó.</div>`,
            say: "Cách hai, tích có hướng. Em hãy dừng video và thử làm theo cách này trước. Tính tích có hướng a một nhân có hướng a hai bằng ba thành phần theo công thức của chương một, rồi tính độ dài vectơ thu được. Độ dài đó chính là diện tích. Làm xong em bấm tiếp để đối chiếu.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Thành phần 1: $u_2v_3-u_3v_2=1\cdot2-0\cdot3=2$</span></div>`,
            say: "Bước một, thành phần thứ nhất. Lấy u hai nhân v ba, trừ u ba nhân v hai. Ở đây u là a một và v là a hai. U hai bằng một, v ba bằng hai, một nhân hai bằng hai. U ba bằng không nên không nhân ba bằng không. Vậy thành phần thứ nhất bằng hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Thành phần 2: $u_3v_1-u_1v_3=0\cdot1-3\cdot2=-6$</span></div>`,
            say: "Bước hai, thành phần thứ hai. Lấy u ba nhân v một, trừ u một nhân v ba. U ba bằng không, nên số hạng đầu bằng không. U một bằng ba, v ba bằng hai, ba nhân hai bằng sáu. Không trừ sáu bằng trừ sáu. Em chú ý thành phần giữa có thứ tự đảo, u ba v một rồi mới đến u một v ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần 3: $u_1v_2-u_2v_1=3\cdot3-1\cdot1=8$</span></div>`,
            say: "Bước ba, thành phần thứ ba. U một nhân v hai bằng ba nhân ba bằng chín. U hai nhân v một bằng một nhân một bằng một. Chín trừ một bằng tám. Vậy a một nhân có hướng a hai bằng hai, trừ sáu, tám." },
          { html: R`$$a_1\times a_2=(2,-6,8)$$<div class="callout">Kiểm nhanh: vuông góc với $a_1$: $3\cdot2+1\cdot(-6)+0\cdot8=0$ ✔; với $a_2$: $1\cdot2+3\cdot(-6)+2\cdot8=0$ ✔.</div>`,
            say: "Trước khi tính độ dài, em kiểm tra ngay: tích có hướng phải vuông góc với cả hai vectơ ban đầu. Với a một: ba nhân hai cộng một nhân trừ sáu cộng không nhân tám, bằng sáu trừ sáu bằng không, đạt. Với a hai: một nhân hai cộng ba nhân trừ sáu cộng hai nhân tám, bằng hai trừ mười tám cộng mười sáu bằng không, đạt. Hai phép thử này mất mười giây và bắt được hầu hết lỗi dấu." },
          { html: R`$$\|a_1\times a_2\|=\sqrt{2^2+(-6)^2+8^2}=\sqrt{4+36+64}=\sqrt{104}$$`,
            say: "Bước bốn, tính độ dài. Hai bình phương là bốn. Trừ sáu bình phương là ba mươi sáu. Tám bình phương là sáu mươi bốn. Cộng lại: bốn cộng ba mươi sáu cộng sáu mươi bốn bằng một trăm lẻ bốn. Vậy độ dài là căn một trăm lẻ bốn, giống hệt cách một." },
          { html: R`<div class="box sum"><span class="lbl">Cách 2 — đáp số</span>$\sqrt{104}=2\sqrt{26}$. Mất ≈ 1 phút, <b>chỉ</b> trong $\mathbb R^3$.</div>`,
            say: "Đáp số cách hai: căn một trăm lẻ bốn, bằng hai căn hai mươi sáu, khớp cách một. Cách này nhanh hơn vì chỉ có sáu phép nhân và một phép lấy căn, ít hơn hẳn việc tính ba tích vô hướng và một định thức. Hạn chế duy nhất: tích có hướng chỉ có trong không gian ba chiều." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Độ dài và tích vô hướng", title: "Đẳng thức Lagrange (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Dùng đẳng thức Lagrange: tính $\|a_1\|^2$, $\|a_2\|^2$, $\langle a_1,a_2\rangle$ rồi thay vào.</div>`,
            say: "Cách ba, dùng đẳng thức Lagrange. Em hãy dừng video và thử làm theo cách này trước. Tính bình phương độ dài của a một, bình phương độ dài của a hai và tích vô hướng của chúng, rồi thay vào công thức. Em sẽ thấy số mình tính ra quen thuộc. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>$\|a_1\|^2=10$, $\ \|a_2\|^2=14$, $\ \langle a_1,a_2\rangle=6$</span></div>`,
            say: "Bước một. Bình phương độ dài a một là ba bình phương cộng một bình phương cộng không, bằng mười. Bình phương độ dài a hai là một cộng chín cộng bốn, bằng mười bốn. Tích vô hướng là ba cộng ba cộng không, bằng sáu. Em đã thấy cả ba số này ở cách một: chúng chính là ba phần tử của ma trận Gram." },
          { html: R`$$S^2=\|a_1\|^2\|a_2\|^2-\langle a_1,a_2\rangle^2=10\cdot14-6^2=104$$`,
            say: "Bước hai, thay vào đẳng thức Lagrange. Bình phương diện tích bằng mười nhân mười bốn trừ sáu bình phương, tức một trăm bốn mươi trừ ba mươi sáu, bằng một trăm lẻ bốn. Đây thực chất chính là định thức ma trận Gram viết khác đi, nên hai cách này giống nhau về bản chất." },
          { html: R`<div class="box sum"><span class="lbl">Cách 3 — đáp số</span>$S=\sqrt{104}=2\sqrt{26}$. ≈ 1 phút, đúng trong $\mathbb R^n$ mọi $n$ (cho <b>hai</b> vectơ).</div>`,
            say: "Lấy căn, diện tích bằng căn một trăm lẻ bốn, bằng hai căn hai mươi sáu. Cách ba chỉ mất khoảng một phút. Nó không cần nhớ tọa độ tích có hướng, và dùng được trong không gian bất kỳ, nhưng chỉ cho đúng hai vectơ. Với ba vectơ trở lên em phải dùng Gram." }
        ]}
      ]},

      /* ================= CÁCH 4 ================= */
      { sec: "Cách 4 — Định thức con (Cauchy–Binet)", title: "Tổng bình phương các định thức con cấp 2, để kiểm (≈ 1 phút)", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Với $M=\begin{pmatrix}3&1&0\\1&3&2\end{pmatrix}$, tính ba định thức con cấp 2 (chọn 2 cột trong 3) rồi cộng bình phương.</div>`,
            say: "Cách bốn, Cauchy–Binet, chỉ để kiểm tra. Em hãy dừng video và thử làm theo cách này trước. Viết ma trận hai dòng ba cột với hai dòng là a một và a hai. Có ba cách chọn hai cột, tức ba định thức con cấp hai. Tính từng cái, bình phương rồi cộng. Làm xong em bấm tiếp.", wait: 60 },
          { html: R`<div class="step"><b class="n">1</b><span>Cột 1, 2: $\begin{vmatrix}3&1\\1&3\end{vmatrix}=9-1=8$</span></div>`,
            say: "Bước một, chọn cột một và cột hai. Định thức là ba nhân ba trừ một nhân một, bằng chín trừ một bằng tám. Em nhận ra tám chính là thành phần thứ ba của tích có hướng ở cách hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Cột 1, 3: $\begin{vmatrix}3&0\\1&2\end{vmatrix}=6-0=6$</span></div>`,
            say: "Bước hai, chọn cột một và cột ba. Định thức là ba nhân hai trừ không nhân một, bằng sáu. Số sáu này là thành phần thứ hai của tích có hướng, chỉ khác dấu." },
          { html: R`<div class="step"><b class="n">3</b><span>Cột 2, 3: $\begin{vmatrix}1&0\\3&2\end{vmatrix}=2-0=2$</span></div>`,
            say: "Bước ba, chọn cột hai và cột ba. Định thức là một nhân hai trừ không nhân ba, bằng hai. Đây là thành phần thứ nhất của tích có hướng. Vậy ba định thức con chính là ba thành phần của tích có hướng, bỏ dấu. Đó là lý do cách bốn đúng." },
          { html: R`$$8^2+6^2+2^2=64+36+4=104$$<div class="callout">Khớp $\sqrt{104}$ ⇒ diện tích $=2\sqrt{26}$.</div>`,
            say: "Cộng bình phương: sáu mươi bốn cộng ba mươi sáu cộng bốn bằng một trăm lẻ bốn. Căn là hai căn hai mươi sáu, khớp ba cách trước. Cách này tuy gọn nhưng vì nằm ngoài giáo trình nên khi thi em chỉ nên dùng làm cách kiểm, không dùng làm bài giải chính." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1. Gram</td><td>Ch. V §4.5</td><td>≈ 2 phút</td><td>$\mathbb R^n$ bất kỳ, nhiều vectơ</td></tr><tr><td>2. Tích có hướng</td><td>Ch. I §3.6</td><td>≈ 1 phút</td><td>$\mathbb R^3$, 2 vectơ</td></tr><tr><td>3. Lagrange</td><td>Ch. I</td><td>≈ 1 phút</td><td>2 vectơ, mọi $n$</td></tr><tr><td>4. Định thức con</td><td>Cauchy–Binet</td><td>≈ 1 phút</td><td>Chỉ để kiểm</td></tr></table>`,
            say: "Bảng so sánh. Cách một, Gram, khoảng hai phút, dùng được mọi không gian và mọi số vectơ. Cách hai, tích có hướng, khoảng một phút, chỉ cho không gian ba chiều. Cách ba, Lagrange, khoảng một phút, cho hai vectơ trong không gian bất kỳ. Cách bốn, định thức con, khoảng một phút nhưng ngoài giáo trình, chỉ dùng để kiểm." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span>$\mathbb R^3$, hai vectơ ⇒ <b>tích có hướng</b> (Cách 2) hoặc Cách 3: 1 phút. Nếu đề ghi “bằng ma trận Gram” ⇒ bắt buộc Cách 1. Cách 4 chỉ để kiểm.</div>`,
            say: "Cho bài này, thầy khuyên dùng tích có hướng, hoặc cách ba, đều khoảng một phút. Tuy nhiên có một ngoại lệ: nếu đề thi ghi rõ là tính bằng ma trận Gram thì em phải trình bày cách một, nếu không sẽ mất điểm. Cách bốn chỉ để kiểm lại, không nên đưa vào bài làm chính." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung cho cả dạng</span>① Diện tích trong $\mathbb R^3$ ⇒ tích có hướng.<br>② $n$ vectơ trong $\mathbb R^n$ (thể tích) ⇒ $|\det|$.<br>③ $n\ge4$ hoặc nhiều vectơ ⇒ Gram.<br>④ Hướng ⇒ dấu $\det$.<br>⑤ Hệ hàm ĐLTT ⇒ Wronskian tại một điểm dễ tính (thường $x=0$).</div>`,
            say: "Quy tắc chung cho cả dạng mười bốn. Một: diện tích trong không gian ba chiều thì dùng tích có hướng. Hai: n vectơ trong không gian n chiều, tức thể tích, thì lấy trị tuyệt đối định thức. Ba: từ bốn chiều trở lên, hoặc nhiều vectơ mà không vuông, thì dùng Gram. Bốn: hỏi hướng thì xét dấu định thức. Năm: chứng minh hệ hàm độc lập thì dùng Wronskian tại một điểm dễ tính, thường là x bằng không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Thử lại trong 10–30 giây và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Thử lại 15 giây: hai cách khác nhau</span>Tích có hướng ra $\sqrt{104}$ và Gram ra $\sqrt{104}$ ⇒ hai cách độc lập trùng nhau, rất đáng tin. Hoặc kiểm $a_1\times a_2$ vuông góc với $a_1$ và $a_2$.</div>`,
            say: "Mẹo thử lại thứ nhất, mười lăm giây. Nếu em có hai cách khác nhau cùng ra căn một trăm lẻ bốn thì kết quả rất đáng tin. Còn nếu chỉ làm một cách bằng tích có hướng, em kiểm tra tích có hướng có vuông góc với hai vectơ đầu hay không, như thầy đã làm ở cách hai. Phép thử này bắt được gần như mọi lỗi dấu và lỗi nhân." },
          { html: R`<div class="box sum"><span class="lbl">⚡ Ước lượng độ lớn</span>$\|a_1\|=\sqrt{10}\approx3{,}16$, $\|a_2\|=\sqrt{14}\approx3{,}74$ ⇒ diện tích $\le3{,}16\cdot3{,}74\approx11{,}8$. Đáp số $\approx10{,}2\le11{,}8$ ✔ (và gần nên hai vectơ gần vuông góc).</div>`,
            say: "Mẹo thứ hai, ước lượng độ lớn. Diện tích hình bình hành không bao giờ vượt quá tích hai độ dài cạnh. Căn mười xấp xỉ ba phẩy mười sáu, căn mười bốn xấp xỉ ba phẩy bảy bốn, nhân lại khoảng mười một phẩy tám. Đáp số mười phẩy hai nhỏ hơn mười một phẩy tám, hợp lý. Và vì hai con số gần nhau, hình bình hành gần với một hình chữ nhật." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 1 — quên căn</span>$\det({}^tAA)=104$ là <b>bình phương</b> diện tích. Đáp số là $\sqrt{104}$, không phải $104$.</div>`,
            say: "Bẫy thứ nhất, và là lỗi phổ biến nhất: quên lấy căn. Định thức Gram là bình phương của diện tích. Nếu em dừng ở con số một trăm lẻ bốn thì sai. Hãy tập thói quen viết dòng cuối: diện tích bằng căn của định thức Gram." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 2 — Gram sai thứ tự</span>Phải là $\,{}^tAA$ (cỡ $2\times2$, các tích vô hướng), <b>không phải</b> $A\,{}^tA$ (cỡ $3\times3$ và có định thức $0$).</div>`,
            say: "Bẫy thứ hai: nhân sai thứ tự. Ma trận A cỡ ba nhân hai, chuyển vị A nhân A cho ma trận hai nhân hai chứa các tích vô hướng, đúng là ma trận Gram. Còn A nhân chuyển vị A cho ma trận ba nhân ba, định thức luôn bằng không vì hạng chỉ là hai. Nếu em tính ra định thức bằng không cho hai vectơ không cùng phương, em đã nhân ngược." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy 3 — Wronskian và hướng</span>• Wronskian $=0$ ⇒ <b>không</b> kết luận được phụ thuộc.<br>• Thuận/nghịch phụ thuộc <b>thứ tự</b> các vectơ: đổi chỗ hai vectơ ⇒ đổi dấu $\det$.<br>• Tứ diện $=\frac16$ hộp; tam giác $=\frac12$ hình bình hành.</div>`,
            say: "Bẫy thứ ba gồm ba điều nhỏ. Wronskian bằng không không cho phép kết luận hệ phụ thuộc. Hướng phụ thuộc vào thứ tự các vectơ, đổi chỗ hai vectơ thì định thức đổi dấu, thuận thành nghịch. Và đừng quên hệ số: tứ diện bằng một phần sáu hình hộp, tam giác bằng một nửa hình bình hành. Đề hỏi hình nào thì nhân đúng hệ số của hình đó." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ Dạng 14", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đáp số</span>$$\text{dt}(a_1,a_2)=\sqrt{104}=2\sqrt{26}$$</div><div class="callout">Gram: $\sqrt{140-36}$ · Tích có hướng: $\|(2,-6,8)\|$ · Lagrange: $10\cdot14-6^2$ · Định thức con: $8^2+6^2+2^2$ — cả bốn cùng $104$.</div>`,
            say: "Tóm tắt dạng mười bốn. Đáp số của ví dụ: diện tích bằng căn một trăm lẻ bốn, tức hai căn hai mươi sáu. Gram cho căn của một trăm bốn mươi trừ ba mươi sáu. Tích có hướng cho độ dài của vectơ hai, trừ sáu, tám. Lagrange cho mười nhân mười bốn trừ sáu bình phương. Định thức con cho tám bình phương cộng sáu bình phương cộng hai bình phương. Bốn cách cùng ra một trăm lẻ bốn." },
          { html: R`<div class="callout">🎯 Đề thi: <b>hướng</b> = dấu $\det$; <b>thể tích</b> = $|\det|$; <b>ảnh qua $T$</b> nhân $|\det T|$; <b>diện tích trong $\mathbb R^3$</b> = tích có hướng; <b>Gram</b> khi nhiều vectơ hoặc đề yêu cầu; <b>Wronskian</b> $\neq0$ tại một điểm ⇒ ĐLTT, <b>không có chiều ngược</b>.</div>`,
            say: "Chiến lược thi cho cả dạng. Hỏi hướng thì xét dấu định thức. Hỏi thể tích thì lấy trị tuyệt đối định thức. Hỏi ảnh qua phép biến đổi thì nhân với trị tuyệt đối định thức của phép biến đổi. Diện tích trong không gian ba chiều thì dùng tích có hướng. Gram khi nhiều vectơ hoặc khi đề yêu cầu. Và hệ hàm: Wronskian khác không tại một điểm thì độc lập, nhưng không có chiều ngược lại. Các bài x năm, x bảy và lt hai sẽ luyện từng loại." }
        ]}
      ]}
    ]
  };
})();
