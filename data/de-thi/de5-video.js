/* BÀI TẬP MẪU — VIDEO GIẢI CHI TIẾT ĐỀ SỐ 5 */
(function () {
  const R = String.raw;
  const E = window.DSTT.exams.find((e) => e.id === 5);
  const Q = (i) => '<div class="box q"><span class="lbl">Câu ' + E.q[i].n + " · " + E.q[i].pts + " điểm</span>" + E.q[i].q + "</div>";
  const T = (n, t) => '<div class="step"><b class="n">' + n + "</b><span>" + t + "</span></div>";
  const RB = (i) => '<table class="mini">' + E.q[i].rubric.map((r) => "<tr><td>" + r[0] + "</td><td><b>" + r[1] + "</b></td></tr>").join("") + "</table>";
  E.video = {
    id: "de5", title: "Giải chi tiết Đề số 5", icon: "🎬",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Cấu trúc đề và chiến lược 90 phút", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Đề số 5 — 90 phút, 6 câu, 10 điểm</h3><div class="chips"><span class="chip c1">Câu 1 · Chương 4 · 2đ</span><span class="chip c2">Câu 2 · Chương 2 · 1,5đ</span><span class="chip c3">Câu 3 · Chương 1 · 1,5đ</span><span class="chip c4">Câu 4 · Chương 5 · 1,5đ</span><span class="chip c5">Câu 5 · Chương 3 · 2đ</span><span class="chip c1">Câu 6 · Chương 0 · 1,5đ</span></div>`,
            say: "Chào em, hôm nay ta giải thật chậm đề số năm. Đề có sáu câu, chín mươi phút, tổng cộng mười điểm. Câu một thuộc chương bốn, ánh xạ tuyến tính, hai điểm. Câu hai thuộc chương hai, hệ phương trình, một rưỡi điểm. Câu ba thuộc chương một, hình học giải tích, một rưỡi điểm. Câu bốn thuộc chương năm, định thức, một rưỡi điểm. Câu năm thuộc chương ba, không gian vectơ, hai điểm. Câu sáu thuộc chương không, số phức và đa thức, một rưỡi điểm." },
          { html: R`<div class="callout"><b>Cách dùng video:</b> mỗi câu có 4 phần — đọc đề · nhận diện dạng · giải từng bước · thang điểm và bẫy. Ở phần giải, video sẽ <b>dừng</b> cho em tự làm trước, rồi mới đối chiếu.</div>`,
            say: "Mỗi câu gồm bốn phần: đọc đề, nhận diện dạng bài, giải từng bước, rồi thang điểm và bẫy hay gặp. Ở phần giải, mình sẽ dừng lại để em tự làm trước. Em đừng bỏ qua phần tự làm nhé." }
        ]},
        { title: "Phân bổ thời gian", kind: "summary", steps: [
          { html: R`<h3>Gợi ý chia 90 phút</h3><table class="mini"><tr><td>Câu 1 (2đ)</td><td><b>17 phút</b></td></tr><tr><td>Câu 2 (1,5đ)</td><td><b>13 phút</b></td></tr><tr><td>Câu 3 (1,5đ)</td><td><b>13 phút</b></td></tr><tr><td>Câu 4 (1,5đ)</td><td><b>13 phút</b></td></tr><tr><td>Câu 5 (2đ)</td><td><b>17 phút</b></td></tr><tr><td>Câu 6 (1,5đ)</td><td><b>12 phút</b></td></tr><tr><td>Soát lại</td><td><b>5 phút</b></td></tr></table>`,
            say: "Gợi ý phân bổ thời gian. Mỗi điểm khoảng tám rưỡi phút. Vậy câu hai điểm làm trong mười bảy phút, câu một rưỡi điểm làm trong mười ba phút, riêng câu sáu mười hai phút, và chừa năm phút cuối để soát lại. Tổng là chín mươi phút. Nếu bí một câu quá mười phút so với kế hoạch, em hãy sang câu khác, quay lại sau." },
          { html: R`<div class="box warn"><span class="lbl">Nguyên tắc</span>① Làm câu chắc điểm trước. ② Luôn <b>thử lại</b> đáp số (thay vào đề). ③ Trình bày rõ từng bước — thang điểm chấm theo bước.</div>`,
            say: "Ba nguyên tắc khi làm bài. Một, làm trước những câu em chắc chắn. Hai, luôn thử lại đáp số bằng cách thay vào đề, chỉ mất một phút mà tránh được nhiều lỗi tính toán. Ba, trình bày rõ từng bước, vì thang điểm chấm theo từng bước chứ không chỉ chấm đáp số." }
        ]}
      ]},

      /* ================= CÂU 1 ================= */
      { sec: "Câu 1", title: "Đổi cơ sở cho tự đồng cấu, lũy thừa ma trận", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(0),
            say: "Câu một, hai điểm. Cho ánh xạ tuyến tính f trên R ba như trên màn hình. Ý a: chứng minh ba vectơ u một, u hai, u ba là một cơ sở B của R ba, rồi tìm ma trận của f trong cơ sở B. Ý b: tính f mũ n, tức hợp f với chính nó n lần." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Mục 2.2</span>Ma trận của $f$ trong cơ sở $\mathcal B$: <b>cột $j$</b> là tọa độ của $f(u_j)$ <b>trong cơ sở $\mathcal B$</b>.</div><div class="box thm"><span class="lbl">Mục 2.3</span>Hợp ánh xạ ↔ tích ma trận: ma trận của $f^n$ là lũy thừa $n$ của ma trận của $f$.</div>`,
            say: "Đây là dạng bài đổi cơ sở cho tự đồng cấu, chương bốn, mục hai chấm hai và hai chấm ba. Hai điều cần nhớ. Thứ nhất, ma trận của f trong cơ sở B có cột thứ j là tọa độ của f của u j, tính theo cơ sở B, không phải theo cơ sở chính tắc. Thứ hai, hợp ánh xạ tương ứng với tích ma trận, nên ma trận của f mũ n là lũy thừa n của ma trận của f." },
          { html: R`<div class="callout">💡 <b>Ý tưởng:</b> nếu chọn được cơ sở mà các $f(u_j)$ chỉ là bội của $u_j$ thì ma trận mới là <b>đường chéo</b> ⇒ lũy thừa rất dễ: $\operatorname{diag}(\lambda_i)^n=\operatorname{diag}(\lambda_i^n)$. Sau đó trở về cơ sở chính tắc bằng $A^n=P\,D^n\,P^{-1}$.</div>`,
            say: "Ý tưởng của cả bài. Nếu ảnh của mỗi vectơ cơ sở chỉ là một bội của chính nó, thì ma trận mới là ma trận đường chéo, và lũy thừa ma trận đường chéo chỉ là lũy thừa từng phần tử trên đường chéo. Sau đó ta quay về cơ sở chính tắc bằng công thức A mũ n bằng P nhân D mũ n nhân P nghịch đảo." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm trước ý a):</b> chứng minh $\mathcal B$ là cơ sở và tìm $M_{\mathcal B}(f)$.<br>Gợi ý: tính $f(u_1),f(u_2),f(u_3)$ rồi so với $u_1,u_2,u_3$.</div>`,
            say: "Bây giờ em hãy dừng lại và tự làm ý a trong khoảng hai phút. Gợi ý: tính ảnh f của từng vectơ u một, u hai, u ba, rồi xem ảnh đó liên hệ thế nào với chính các vectơ của cơ sở. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: T(1, R`Ghép ba vector thành các <b>cột</b>: $P=\begin{pmatrix}1&1&1\\1&-1&0\\1&0&-1\end{pmatrix}$. Khai triển $\det P$ theo dòng 1:`) + R`$$\det P=1\,(1-0)-1\,(-1-0)+1\,(0+1)$$`,
            say: "Bước một: ba vectơ trong R ba là cơ sở khi định thức của ma trận P, ghép chúng thành các cột, khác không. Khai triển theo dòng một: một nhân, một trừ không; trừ một nhân, trừ một trừ không; cộng một nhân, không cộng một." },
          { html: R`$$\det P=1+1+1=3\neq0$$ ⇒ $\mathcal B$ là cơ sở của $\mathbb R^3$ <span class="why">(3 vector, định thức khác 0 ⇒ ĐLTT; đủ số chiều 3).</span>`,
            say: "Tính ra: một cộng một cộng một bằng ba, khác không. Vậy ba vectơ độc lập tuyến tính, mà R ba có số chiều bằng ba, nên B là một cơ sở. Xong phần chứng minh cơ sở." },
          { html: T(2, R`Tính $f(u_1)=f(1,1,1)$:`) + R`$$f(1,1,1)=(2+1+1,\ 1+2+1,\ 1+1+2)=(4,4,4)=4u_1$$`,
            say: "Bước hai: tính ảnh. Với u một bằng một một một, thay vào công thức: hai cộng một cộng một bằng bốn; một cộng hai cộng một bằng bốn; một cộng một cộng hai bằng bốn. Vậy f của u một bằng bốn bốn bốn, chính là bốn lần u một." },
          { html: T(3, R`Tính $f(u_2)=f(1,-1,0)$:`) + R`$$f(1,-1,0)=(2-1+0,\ 1-2+0,\ 1-1+0)=(1,-1,0)=u_2$$`,
            say: "Với u hai bằng một, trừ một, không: tọa độ thứ nhất hai trừ một bằng một; tọa độ thứ hai một trừ hai bằng trừ một; tọa độ thứ ba một trừ một bằng không. Vậy f của u hai bằng chính u hai." },
          { html: T(4, R`Tính $f(u_3)=f(1,0,-1)$:`) + R`$$f(1,0,-1)=(2+0-1,\ 1+0-1,\ 1+0-2)=(1,0,-1)=u_3$$`,
            say: "Với u ba bằng một, không, trừ một: hai trừ một bằng một; một trừ một bằng không; một trừ hai bằng trừ một. Vậy f của u ba cũng bằng chính u ba." },
          { html: T(5, R`Tọa độ trong $\mathcal B$: $f(u_1)=4u_1+0u_2+0u_3$, $f(u_2)=0u_1+1u_2+0u_3$, $f(u_3)=0u_1+0u_2+1u_3$. Xếp thành <b>cột</b>:`) + R`$$M_{\mathcal B}(f)=\begin{pmatrix}4&0&0\\0&1&0\\0&0&1\end{pmatrix}$$`,
            say: "Bước ba: lập ma trận. Tọa độ của f của u một trong cơ sở B là bốn, không, không. Tọa độ của f của u hai là không, một, không. Tọa độ của f của u ba là không, không, một. Xếp ba bộ tọa độ này thành ba cột, ta được ma trận đường chéo với các phần tử bốn, một, một." },
          { html: T(6, R`Đối chiếu bằng công thức đổi cơ sở (kiểm tra, không bắt buộc): với $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$, $P^{-1}=\dfrac13\begin{pmatrix}1&1&1\\1&-2&1\\1&1&-2\end{pmatrix}$ thì $P^{-1}AP=\operatorname{diag}(4,1,1)$ ✓.`),
            say: "Để chắc ăn, đối chiếu bằng công thức đổi cơ sở: ma trận mới bằng P nghịch đảo nhân A nhân P, cũng ra ma trận đường chéo bốn, một, một. Ý a xong." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> tính $f^n(x,y,z)$.<br>Gợi ý: lũy thừa ma trận đường chéo, rồi quay về cơ sở chính tắc.</div>`,
            say: "Sang ý b. Em dừng lại một chút và thử tự tính f mũ n. Gợi ý: trong cơ sở B ma trận là đường chéo, lũy thừa rất dễ; sau đó quay về cơ sở chính tắc.", wait: 30 },
          { html: T(7, R`Mục 2.3: hợp ánh xạ ↔ tích ma trận ⇒`) + R`$$M_{\mathcal B}(f^n)=\big(M_{\mathcal B}(f)\big)^n=\operatorname{diag}(4^n,1,1)$$`,
            say: "Bước bảy: ma trận của f mũ n trong cơ sở B bằng lũy thừa n của ma trận của f. Vì là ma trận đường chéo, ta chỉ lũy thừa từng phần tử: bốn mũ n, một, một." },
          { html: T(8, R`Trở về cơ sở chính tắc: $A^n=P\,D^n\,P^{-1}$. Viết $D^n=I+(4^n-1)E_{11}$ (chỉ phần tử $(1,1)$ khác 1). Khi đó`) + R`$$A^n=I+(4^n-1)\,P\,E_{11}\,P^{-1}$$`,
            say: "Bước tám: quay về cơ sở chính tắc, A mũ n bằng P nhân D mũ n nhân P nghịch đảo. Để gọn, viết D mũ n bằng ma trận đơn vị cộng bốn mũ n trừ một nhân E một một, trong đó E một một chỉ có phần tử dòng một cột một bằng một. Khi đó A mũ n bằng I cộng bốn mũ n trừ một nhân P E một một P nghịch đảo." },
          { html: T(9, R`$P\,E_{11}$ chỉ giữ <b>cột 1</b> của $P$, tức $u_1=(1,1,1)^T$; rồi nhân với <b>dòng 1</b> của $P^{-1}$, tức $\frac13(1,1,1)$:`) + R`$$P\,E_{11}\,P^{-1}=\tfrac13\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}=\tfrac13J$$`,
            say: "Bước chín: P nhân E một một chỉ giữ lại cột một của P, là vectơ một một một. Nhân tiếp với P nghịch đảo thì ta lấy cột một một một nhân dòng một của P nghịch đảo, là một phần ba nhân một một một. Kết quả là một phần ba ma trận J, gồm toàn số một." },
          { html: T(10, R`Vậy`) + R`$$A^n=I+\dfrac{4^n-1}{3}\,J$$` + R`Kiểm tra $n=1$: $I+\dfrac{4-1}{3}J=I+J=A$ ✓.`,
            say: "Vậy A mũ n bằng I cộng bốn mũ n trừ một, chia ba, nhân J. Kiểm tra n bằng một: được I cộng J, đúng bằng ma trận A có đường chéo hai, ngoài đường chéo một." },
          { html: T(11, R`Nhân với $(x,y,z)^T$: $J(x,y,z)^T=(s,s,s)^T$ với $s=x+y+z$. Do đó`) + R`$$f^n(x,y,z)=\Big(x+\tfrac{4^n-1}{3}s,\ y+\tfrac{4^n-1}{3}s,\ z+\tfrac{4^n-1}{3}s\Big)$$`,
            say: "Bước cuối: nhân A mũ n với cột x y z. J nhân cột x y z cho ba lần tổng s bằng x cộng y cộng z. Vậy mỗi tọa độ của f mũ n bằng tọa độ cũ cộng bốn mũ n trừ một chia ba nhân s. Ý nghĩa: u một bị kéo dãn bốn lần, còn mọi vectơ trong mặt phẳng x cộng y cộng z bằng không được giữ nguyên." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(0) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Lập ma trận theo <b>dòng</b> thay vì cột. ② Ghi tọa độ của $f(u_j)$ trong cơ sở <b>chính tắc</b> (4,4,4) thay vì trong $\mathcal B$. ③ Quên kiểm tra $n=1$.</div>`,
            say: "Thang điểm câu một, hai điểm. Chứng minh B là cơ sở: không phẩy hai mươi lăm. Tính ảnh và lập ma trận trong B: không phẩy bảy mươi lăm. Ma trận của f mũ n trong B: không phẩy hai mươi lăm. Chuyển về cơ sở chính tắc ra f mũ n: không phẩy bảy mươi lăm. Bẫy hay gặp: viết tọa độ của f của u một là bốn bốn bốn, quên tính trong cơ sở B; và xếp tọa độ thành dòng thay vì cột." }
        ]}
      ]},

      /* ================= CÂU 2 ================= */
      { sec: "Câu 2", title: "Điều kiện có nghiệm của hệ tuyến tính", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(1),
            say: "Câu hai, một rưỡi điểm. Hệ bốn phương trình bốn ẩn, vế phải là các tham số a, b, c, d. Ý a: tìm điều kiện để hệ có nghiệm. Ý b: với a bằng một, b bằng ba, c bằng hai, d bằng bốn, giải hệ, chỉ ra một nghiệm riêng và một hệ nghiệm cơ bản của hệ thuần nhất." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 3.6</span>Hệ có nghiệm $\iff\operatorname{rank}A=\operatorname{rank}(A\mid b)$.</div><div class="box thm"><span class="lbl">Mục 3.5</span>Nghiệm tổng quát = <b>một nghiệm riêng</b> + nghiệm tổng quát của hệ thuần nhất. Số ẩn tự do $=n-\operatorname{rank}A$.</div><div class="callout"><b>Mẹo:</b> khử Gauss ma trận bổ sung và <b>mang theo</b> $a,b,c,d$ ở cột cuối. Dòng nào vế trái bằng 0 thì vế phải phải bằng 0.</div>`,
            say: "Đây là bài điều kiện có nghiệm của hệ tuyến tính, chương hai, theo mục ba chấm năm và ba chấm sáu của giáo trình. Hệ có nghiệm khi và chỉ khi hạng của ma trận hệ số bằng hạng của ma trận bổ sung. Nghiệm tổng quát bằng một nghiệm riêng cộng nghiệm tổng quát của hệ thuần nhất. Mẹo: khử Gauss ma trận bổ sung, mang theo a, b, c, d; dòng nào có vế trái bằng không thì vế phải cũng phải bằng không, đó chính là điều kiện có nghiệm." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> khử Gauss ma trận bổ sung có các tham số $a,b,c,d$, rồi đọc điều kiện từ các dòng 0.</div>`,
            say: "Em hãy dừng lại và tự khử Gauss ma trận bổ sung, giữ nguyên các chữ a, b, c, d ở cột cuối. Sau khi khử, nhìn các dòng có vế trái bằng không để đọc điều kiện. Em làm trong khoảng hai phút.", wait: 120 },
          { html: T(1, R`Ma trận bổ sung:`) + R`$$\left(\begin{array}{cccc|c}1&2&-1&1&a\\2&5&1&3&b\\1&3&2&2&c\\3&7&0&4&d\end{array}\right)$$`,
            say: "Bước một: lập ma trận bổ sung, bốn cột hệ số và cột vế phải gồm a, b, c, d. Dùng số một ở dòng một để khử các phần tử bên dưới." },
          { html: T(2, R`$D_2\to D_2-2D_1$:`) + R`$$(2,5,1,3\mid b)-2(1,2,-1,1\mid a)=(0,1,3,1\mid b-2a)$$`,
            say: "Bước hai: dòng hai trừ hai lần dòng một. Hai trừ hai bằng không; năm trừ bốn bằng một; một cộng hai bằng ba; ba trừ hai bằng một; vế phải b trừ hai a." },
          { html: T(3, R`$D_3\to D_3-D_1$:`) + R`$$(1,3,2,2\mid c)-(1,2,-1,1\mid a)=(0,1,3,1\mid c-a)$$`,
            say: "Bước ba: dòng ba trừ dòng một. Ba trừ hai bằng một; hai cộng một bằng ba; hai trừ một bằng một; vế phải c trừ a." },
          { html: T(4, R`$D_4\to D_4-3D_1$:`) + R`$$(3,7,0,4\mid d)-3(1,2,-1,1\mid a)=(0,1,3,1\mid d-3a)$$`,
            say: "Bước bốn: dòng bốn trừ ba lần dòng một. Bảy trừ sáu bằng một; không cộng ba bằng ba; bốn trừ ba bằng một; vế phải d trừ ba a. Lúc này ba dòng cuối có vế trái giống hệt nhau là không, một, ba, một, nên ta dùng dòng hai để khử hai dòng cuối." },
          { html: T(5, R`$D_3\to D_3-D_2$:`) + R`$$(0,0,0,0\mid (c-a)-(b-2a))=(0,0,0,0\mid a-b+c)$$`,
            say: "Bước năm: dòng ba trừ dòng hai. Vế trái bằng không hết. Vế phải: c trừ a, trừ b trừ hai a, bằng c trừ a trừ b cộng hai a, tức a trừ b cộng c." },
          { html: T(6, R`$D_4\to D_4-D_2$:`) + R`$$(0,0,0,0\mid (d-3a)-(b-2a))=(0,0,0,0\mid d-a-b)$$`,
            say: "Bước sáu: dòng bốn trừ dòng hai. Vế trái bằng không. Vế phải: d trừ ba a, trừ b trừ hai a, bằng d trừ a trừ b." },
          { html: R`$$\left(\begin{array}{cccc|c}1&2&-1&1&a\\0&1&3&1&b-2a\\0&0&0&0&a-b+c\\0&0&0&0&d-a-b\end{array}\right)$$` + R`<div class="box ok"><span class="lbl">Kết luận a)</span>$\operatorname{rank}A=2$. Hệ có nghiệm $\iff\operatorname{rank}(A\mid b)=2\iff a-b+c=0$ và $d=a+b$.</div>`,
            say: "Bước bảy: ma trận hệ số có hai dòng khác không nên hạng bằng hai. Để hạng ma trận bổ sung cũng bằng hai, hai số ở cột vế phải của hai dòng không phải bằng không. Vậy hệ có nghiệm khi và chỉ khi a trừ b cộng c bằng không, và d bằng a cộng b." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> thay $a=1,b=3,c=2,d=4$, tìm nghiệm tổng quát.</div>`,
            say: "Ý b. Em dừng lại, thay số vào, kiểm tra điều kiện rồi viết nghiệm tổng quát theo hai ẩn tự do. Làm xong thì đối chiếu với lời giải.", wait: 45 },
          { html: T(7, R`Kiểm tra điều kiện: $1-3+2=0$ ✓ và $4=1+3$ ✓ ⇒ có nghiệm. Hệ rút gọn (từ hai dòng đầu, với $b-2a=3-2=1$):`) + R`$$x_1+2x_2-x_3+x_4=1,\qquad x_2+3x_3+x_4=1$$`,
            say: "Thay số: một trừ ba cộng hai bằng không, đúng; bốn bằng một cộng ba, đúng. Vậy hệ có nghiệm. Hai dòng đầu cho hệ rút gọn: x một cộng hai x hai trừ x ba cộng x bốn bằng một; và x hai cộng ba x ba cộng x bốn bằng b trừ hai a, tức ba trừ hai bằng một." },
          { html: T(8, R`Ẩn tự do (hai ẩn, vì $4-2=2$): $x_3=s$, $x_4=t$. Từ phương trình 2:`) + R`$$x_2=1-3s-t$$`,
            say: "Bước chín: hạng bằng hai, có bốn ẩn nên có hai ẩn tự do. Ta chọn hai ẩn cuối làm ẩn tự do: x ba bằng s, x bốn bằng t. Từ phương trình hai, x hai bằng một trừ ba s trừ t." },
          { html: T(9, R`Thế vào phương trình 1: $x_1=1-2x_2+x_3-x_4$`) + R`$$x_1=1-2(1-3s-t)+s-t=-1+7s+t$$`,
            say: "Bước mười: thế x hai vào phương trình một. x một bằng một trừ hai nhân, một trừ ba s trừ t, cộng s trừ t, khai triển bằng trừ một cộng bảy s cộng t." },
          { html: T(10, R`Viết dạng vector, tách theo $s$ và $t$:`) + R`$$(x_1,x_2,x_3,x_4)=(-1,1,0,0)+s\,(7,-3,1,0)+t\,(1,-1,0,1)$$` + R`<div class="box ok"><span class="lbl">Kết luận b)</span>Nghiệm riêng $(-1;1;0;0)$ (cho $s=t=0$); hệ nghiệm cơ bản $\{(7,-3,1,0),\ (1,-1,0,1)\}$.</div>`,
            say: "Bước mười một: tách theo s và t. Phần không chứa s, t là nghiệm riêng trừ một, một, không, không. Hệ số của s là bảy, trừ ba, một, không; hệ số của t là một, trừ một, không, một. Hai vectơ này là hệ nghiệm cơ bản của hệ thuần nhất." },
          { html: T(11, R`Thử: nghiệm riêng vào phương trình 3: $-1+3=2=c$ ✓; vào phương trình 4: $-3+7=4=d$ ✓; $(7,-3,1,0)$ vào phương trình thuần nhất 2: $14-15+1=0$ ✓.`),
            say: "Bước cuối: thử lại. Nghiệm riêng vào phương trình ba: trừ một cộng ba bằng hai, đúng. Vào phương trình bốn: trừ ba cộng bảy bằng bốn, đúng. Vectơ bảy, trừ ba, một, không vào phương trình thuần nhất hai: mười bốn trừ mười lăm cộng một bằng không, đúng." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(1) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Quên <b>mang theo</b> $a,b,c,d$ khi khử (hoặc tính sai vế phải ở dòng 0). ② Chỉ ghi một điều kiện, thiếu điều kiện thứ hai. ③ Trừ nhầm dấu ở $D_4-3D_1$.</div>`,
            say: "Thang điểm câu hai, một rưỡi điểm. Khử Gauss đúng và mang theo a, b, c, d: nửa điểm. Hai điều kiện có nghiệm: một phần tư. Nghiệm tổng quát đúng: nửa điểm. Nghiệm riêng và hệ nghiệm cơ bản: một phần tư. Bẫy hay gặp: tính sai vế phải ở các dòng không; và chỉ ghi một điều kiện trong khi có hai dòng không, phải có hai điều kiện." }
        ]}
      ]},

      /* ================= CÂU 3 ================= */
      { sec: "Câu 3", title: "Hai mặt phẳng: góc, giao tuyến, mặt phân giác", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(2),
            say: "Câu ba, một rưỡi điểm, hình học giải tích, cho hai mặt phẳng P và Q như trên màn hình. Ý a: chứng minh P và Q cắt nhau, tính góc giữa chúng và viết giao tuyến Delta dạng tham số. Ý b: viết mặt phẳng R chứa Delta và vuông góc với mặt phẳng S. Ý c: viết các mặt phẳng phân giác của P và Q." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 4.1–4.2</span>$\cos\varphi=\dfrac{|\vec n_P\cdot\vec n_Q|}{\|\vec n_P\|\,\|\vec n_Q\|}$. Chỉ phương giao tuyến $=[\vec n_P,\vec n_Q]$ (tích có hướng, mục 3.5–3.6).</div><div class="box thm"><span class="lbl">Mục 4.3</span>Khoảng cách từ $M$ đến mặt phẳng $ax+by+cz+d=0$: $\dfrac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$. Mặt phân giác = tập điểm cách đều hai mặt phẳng.</div>`,
            say: "Kiến thức cần dùng. Góc giữa hai mặt phẳng là góc giữa hai pháp tuyến, nên cos phi bằng giá trị tuyệt đối của tích vô hướng hai pháp tuyến, chia tích hai độ dài. Giao tuyến có chỉ phương là tích có hướng của hai pháp tuyến, vì chỉ phương này vuông góc với cả hai. Mặt phân giác là tập các điểm cách đều hai mặt phẳng, nên ta dùng công thức khoảng cách từ một điểm đến mặt phẳng." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> chứng minh cắt nhau, tính góc, viết giao tuyến $\Delta$.</div>`,
            say: "Em dừng lại và tự làm ý a: chứng minh hai mặt phẳng cắt nhau, tính góc giữa chúng và viết phương trình tham số của giao tuyến. Khoảng hai phút.", wait: 120 },
          { html: T(1, R`$\vec n_P=(1;-1;2)$, $\vec n_Q=(2;1;1)$. Hai vector <b>không tỉ lệ</b> (vì $\tfrac12\neq\tfrac{-1}{1}$) ⇒ $(P)$, $(Q)$ cắt nhau.`),
            say: "Bước một: pháp tuyến của P là một, trừ một, hai; pháp tuyến của Q là hai, một, một. Hai vectơ này không tỉ lệ, vì tỉ số các tọa độ đầu là một phần hai, còn tỉ số các tọa độ thứ hai là trừ một. Vậy hai mặt phẳng không song song, tức là cắt nhau." },
          { html: T(2, R`Tích vô hướng và độ dài: $\vec n_P\cdot\vec n_Q=2-1+2=3$; $\|\vec n_P\|=\sqrt{1+1+4}=\sqrt6$; $\|\vec n_Q\|=\sqrt{4+1+1}=\sqrt6$.`) + R`$$\cos\varphi=\dfrac{3}{\sqrt6\cdot\sqrt6}=\dfrac12\ \Rightarrow\ \varphi=60^\circ$$`,
            say: "Bước hai: tính góc. Tích vô hướng: một nhân hai, cộng trừ một nhân một, cộng hai nhân một, bằng ba. Độ dài mỗi pháp tuyến bằng căn sáu. Vậy cos phi bằng ba chia sáu, bằng một phần hai, suy ra góc phi bằng sáu mươi độ." },
          { html: T(3, R`Chỉ phương của $\Delta$: tích có hướng, tính ba định thức con:`) + R`$$\left(\begin{vmatrix}-1&2\\1&1\end{vmatrix};\ \begin{vmatrix}2&1\\1&2\end{vmatrix};\ \begin{vmatrix}1&-1\\2&1\end{vmatrix}\right)=(-3;\ 3;\ 3)\parallel(-1;1;1)$$`,
            say: "Bước ba: chỉ phương của giao tuyến là tích có hướng của hai pháp tuyến. Thành phần thứ nhất: trừ một nhân một trừ hai nhân một, bằng trừ ba. Thành phần thứ hai: hai nhân hai trừ một nhân một, bằng ba. Thành phần thứ ba: một nhân một trừ trừ một nhân hai, bằng ba. Vậy vectơ trừ ba, ba, ba, và ta rút gọn thành trừ một, một, một." },
          { html: T(4, R`Một điểm của $\Delta$: cho $z=0$ thì $x-y=1$ và $2x+y=5$. Cộng hai phương trình: $3x=6$.`) + R`$$x=2,\ y=1\ \Rightarrow\ M(2;1;0)$$` + R`<div class="box ok"><span class="lbl">Kết luận a)</span>$\varphi=60^\circ$; $\ \Delta:\ x=2-t,\ y=1+t,\ z=t$.</div>`,
            say: "Bước bốn: tìm một điểm của giao tuyến. Cho z bằng không, hệ còn x trừ y bằng một và hai x cộng y bằng năm. Cộng hai phương trình được ba x bằng sáu, nên x bằng hai, y bằng một. Điểm M hai, một, không thuộc giao tuyến. Vậy giao tuyến Delta có phương trình tham số x bằng hai trừ t, y bằng một cộng t, z bằng t." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> $(R)\supset\Delta$ và $(R)\perp(S)$. Pháp tuyến của $(R)$ vuông góc với những vector nào?</div>`,
            say: "Ý b. Em dừng lại suy nghĩ: pháp tuyến của mặt phẳng R phải vuông góc với những vectơ nào? Gợi ý: R chứa Delta, và R vuông góc với S.", wait: 45 },
          { html: T(5, R`$(R)\supset\Delta\Rightarrow\vec n_R\perp(-1;1;1)$; $(R)\perp(S)\Rightarrow\vec n_R\perp\vec n_S=(1;2;3)$. Vậy $\vec n_R$ là tích có hướng:`) + R`$$\vec n_R=\left(\begin{vmatrix}1&1\\2&3\end{vmatrix};\ \begin{vmatrix}1&-1\\3&1\end{vmatrix};\ \begin{vmatrix}-1&1\\1&2\end{vmatrix}\right)=(1;\ 4;\ -3)$$`,
            say: "Bước năm: R chứa Delta nên pháp tuyến của R vuông góc với chỉ phương trừ một, một, một. R vuông góc với S nên pháp tuyến của R vuông góc với pháp tuyến của S là một, hai, ba. Vậy pháp tuyến của R là tích có hướng của hai vectơ đó. Thành phần thứ nhất: một nhân ba trừ một nhân hai, bằng một. Thứ hai: một nhân một trừ trừ một nhân ba, bằng bốn. Thứ ba: trừ một nhân hai trừ một nhân một, bằng trừ ba." },
          { html: T(6, R`$(R)$ qua $M(2;1;0)$:`) + R`$$(x-2)+4(y-1)-3z=0\iff x+4y-3z-6=0$$` + R`<div class="box ok"><span class="lbl">Kết luận b)</span>$(R):\ x+4y-3z-6=0$. Thử điểm $t=1$ của $\Delta$ là $(1;2;1)$: $1+8-3-6=0$ ✓.</div>`,
            say: "Bước sáu: mặt phẳng R đi qua M hai, một, không với pháp tuyến một, bốn, trừ ba. Phương trình: x trừ hai, cộng bốn nhân y trừ một, trừ ba z bằng không, rút gọn thành x cộng bốn y trừ ba z trừ sáu bằng không. Thử bằng điểm ứng với t bằng một trên Delta, là một, hai, một: một cộng tám trừ ba trừ sáu bằng không, đúng." },
          { html: T(7, R`Hai mẫu cùng bằng $\sqrt6$ nên:`) + R`$$\frac{|x-y+2z-1|}{\sqrt6}=\frac{|2x+y+z-5|}{\sqrt6}\iff x-y+2z-1=\pm(2x+y+z-5)$$`,
            say: "Ý c: điểm M cách đều P và Q. Khoảng cách đến P là giá trị tuyệt đối của x trừ y cộng hai z trừ một, chia căn sáu; khoảng cách đến Q cũng chia căn sáu. Hai mẫu bằng nhau nên hai biểu thức ở tử phải bằng nhau hoặc đối nhau." },
          { html: T(8, R`Dấu <b>+</b>: $x-y+2z-1=2x+y+z-5$. Chuyển vế phải sang trái:`) + R`$$-x-2y+z+4=0\iff x+2y-z-4=0$$`,
            say: "Trường hợp dấu cộng: x trừ y cộng hai z trừ một bằng hai x cộng y cộng z trừ năm. Chuyển hết sang vế trái: trừ x trừ hai y cộng z cộng bốn bằng không. Nhân hai vế với trừ một, ta được x cộng hai y trừ z trừ bốn bằng không." },
          { html: T(9, R`Dấu <b>−</b>: $x-y+2z-1=-2x-y-z+5$. Chuyển vế:`) + R`$$3x+3z-6=0\iff x+z-2=0$$` + R`<div class="box ok"><span class="lbl">Kết luận c)</span>$x+2y-z-4=0$ và $x+z-2=0$.</div>`,
            say: "Trường hợp dấu trừ: x trừ y cộng hai z trừ một bằng trừ hai x trừ y trừ z cộng năm. Chuyển vế: ba x cộng không y cộng ba z trừ sáu bằng không, chia ba được x cộng z trừ hai bằng không. Hai mặt phân giác là x cộng hai y trừ z trừ bốn bằng không và x cộng z trừ hai bằng không." },
          { html: T(10, R`Kiểm tra: cả hai chứa $M(2;1;0)$: $2+2-0-4=0$ ✓, $2+0-2=0$ ✓. Pháp tuyến $(1;2;-1)\cdot(1;0;1)=1+0-1=0$ ⇒ hai mặt phân giác vuông góc nhau ✓.`),
            say: "Kiểm tra: điểm M hai, một, không nằm trên giao tuyến nên phải thuộc cả hai mặt phân giác: hai cộng hai trừ không trừ bốn bằng không, đúng; hai cộng không trừ hai bằng không, đúng. Ngoài ra hai mặt phân giác của một cặp mặt phẳng luôn vuông góc: tích vô hướng hai pháp tuyến một, hai, trừ một và một, không, một bằng một trừ một bằng không, đúng." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(2) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Quên <b>giá trị tuyệt đối</b> trong $\cos\varphi$ (góc giữa hai mặt phẳng không tù). ② Khi bỏ dấu giá trị tuyệt đối ở ý c) quên mất trường hợp dấu “−” (thiếu một mặt phân giác). ③ Tính sai một thành phần của tích có hướng.</div>`,
            say: "Thang điểm câu ba. Cắt nhau và góc sáu mươi độ: một phần tư điểm. Giao tuyến: một phần tư điểm. Mặt phẳng R: nửa điểm. Hai mặt phân giác: nửa điểm. Bẫy hay gặp: quên giá trị tuyệt đối ở cos phi nên ra góc tù; và ở ý c chỉ xét một dấu nên thiếu một mặt phân giác." }
        ]}
      ]},

      /* ================= CÂU 4 ================= */
      { sec: "Câu 4", title: "Định thức cấp n có phần tử |i − j|", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(3),
            say: "Câu bốn, một rưỡi điểm. Ma trận vuông cấp n có phần tử dòng i cột j bằng giá trị tuyệt đối của i trừ j. Ý a: tính định thức cấp bốn D bốn. Ý b: tính D n với n tổng quát." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 2.2</span>Cộng bội của một dòng (cột) vào dòng (cột) khác: <b>định thức không đổi</b>.</div><div class="box thm"><span class="lbl">Mục 3.1–3.2</span>Khai triển theo một cột: $\det A=\sum_i(-1)^{i+j}a_{ij}\det A_{ij}$. Ma trận tam giác: định thức = tích đường chéo.</div><div class="callout"><b>Ý tưởng:</b> hai dòng kề nhau của ma trận này khác nhau rất “đều” — lấy dòng trừ dòng kế dưới để chỉ còn các số $\pm1$.</div>`,
            say: "Đây là dạng tính định thức cấp n bằng biến đổi sơ cấp, chương năm. Hai công cụ chính: cộng bội của một dòng hay một cột vào dòng hay cột khác không làm đổi định thức; và khai triển theo một cột có nhiều số không. Ý tưởng riêng của bài này: hai dòng kề nhau khác nhau rất đều, nên nếu lấy mỗi dòng trừ dòng kế bên dưới, các phần tử sẽ chỉ còn là cộng một hoặc trừ một." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> tính $D_4$. Thử lấy $D_1-D_2$, $D_2-D_3$, $D_3-D_4$.</div>`,
            say: "Em dừng lại và tự tính D bốn. Gợi ý: lấy dòng một trừ dòng hai, dòng hai trừ dòng ba, dòng ba trừ dòng bốn, rồi cộng cột bốn vào các cột còn lại.", wait: 120 },
          { html: T(1, R`Viết $D_4$:`) + R`$$D_4=\begin{vmatrix}0&1&2&3\\1&0&1&2\\2&1&0&1\\3&2&1&0\end{vmatrix}$$`,
            say: "Bước một: viết ra định thức cấp bốn. Phần tử dòng i cột j bằng giá trị tuyệt đối i trừ j. Dòng một là không, một, hai, ba; dòng hai là một, không, một, hai; dòng ba là hai, một, không, một; dòng bốn là ba, hai, một, không." },
          { html: T(2, R`Lần lượt $D_1\to D_1-D_2$, $D_2\to D_2-D_3$, $D_3\to D_3-D_4$ (luôn dùng dòng dưới <b>chưa</b> bị đổi). Ba dòng mới:`) + R`$$D_1:(-1,1,1,1),\quad D_2:(-1,-1,1,1),\quad D_3:(-1,-1,-1,1)$$`,
            say: "Bước hai: dòng một trừ dòng hai: trừ một, một, một, một. Dòng hai trừ dòng ba: trừ một, trừ một, một, một. Dòng ba trừ dòng bốn: trừ một, trừ một, trừ một, một. Dòng bốn giữ nguyên là ba, hai, một, không. Ta làm từ trên xuống, mỗi lần dùng dòng bên dưới chưa bị thay đổi. Ba dòng đầu giờ chỉ gồm cộng trừ một." },
          { html: T(3, R`Cộng cột 4 vào cột 1, 2, 3 (định thức không đổi — mục 2.2):`) + R`$$D_4=\begin{vmatrix}0&2&2&1\\0&0&2&1\\0&0&0&1\\3&2&1&0\end{vmatrix}$$`,
            say: "Bước ba: cộng cột bốn vào các cột một, hai, ba. Dòng một: không, hai, hai, một. Dòng hai: không, không, hai, một. Dòng ba: không, không, không, một. Dòng bốn có cột bốn bằng không nên giữ nguyên ba, hai, một, không." },
          { html: T(4, R`Cột 1 chỉ có phần tử $3$ ở dòng 4, dấu $(-1)^{4+1}=-1$. Khai triển theo cột 1:`) + R`$$D_4=-3\begin{vmatrix}2&2&1\\0&2&1\\0&0&1\end{vmatrix}$$`,
            say: "Bước bốn: khai triển theo cột một. Cột một chỉ còn số ba ở dòng bốn. Dấu là trừ một mũ bốn cộng một, tức trừ một. Định thức con thu được bằng cách bỏ dòng bốn cột một." },
          { html: T(5, R`Định thức con là tam giác trên ⇒ bằng tích đường chéo $2\cdot2\cdot1=4$.`) + R`<div class="box ok"><span class="lbl">Kết luận a)</span>$D_4=-3\cdot4=-12$.</div>`,
            say: "Bước năm: định thức con là ma trận tam giác trên, nên bằng tích đường chéo: hai nhân hai nhân một bằng bốn. Vậy D bốn bằng trừ ba nhân bốn bằng trừ mười hai." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> làm lại các bước trên với $n$ tổng quát. Dòng $D_i-D_{i+1}$ trông thế nào?</div>`,
            say: "Ý b. Em hãy thử làm lại đúng các bước của câu a nhưng với n tổng quát. Hãy xem dòng i trừ dòng i cộng một có dạng gì.", wait: 45 },
          { html: T(6, R`Với $i=1,\dots,n-1$ lấy $D_i-D_{i+1}$. Dòng mới $i$ có phần tử thứ $j$ là $|i-j|-|i+1-j|$:`) + R`$$=\begin{cases}-1&\text{nếu }j\le i\\+1&\text{nếu }j\ge i+1\end{cases}$$` + R`Dòng $n$ giữ nguyên $(n-1,n-2,\dots,1,0)$.`,
            say: "Bước sáu: với i từ một đến n trừ một, lấy dòng i trừ dòng i cộng một. Phần tử thứ j của dòng mới bằng trừ một nếu j nhỏ hơn hoặc bằng i, và bằng một nếu j lớn hơn hoặc bằng i cộng một. Dòng cuối giữ nguyên." },
          { html: T(7, R`Cộng cột $n$ vào mọi cột $j\lt n$. Dòng $i\lt n$ có phần tử cuối $=1$: các vị trí $j\le i$ thành $-1+1=0$, các vị trí $i\lt j\lt n$ thành $1+1=2$. Dòng $n$ có phần tử cuối $0$ nên giữ nguyên:`) + R`$$\text{dòng }i:\ (\underbrace{0,\dots,0}_{i},2,\dots,2,1),\qquad \text{dòng }n:\ (n-1,\dots,1,0)$$`,
            say: "Bước bảy: cộng cột n vào các cột đứng trước. Ở dòng i nhỏ hơn n, phần tử cuối bằng một nên các số trừ một thành không, các số một thành hai. Vậy dòng i có i số không đầu tiên, rồi các số hai, cuối cùng là một. Dòng n có phần tử cuối bằng không nên không đổi." },
          { html: T(8, R`Khai triển theo cột 1: chỉ dòng $n$ còn phần tử $n-1$, dấu $(-1)^{n+1}$. Định thức con (bỏ dòng $n$, cột 1) là ma trận <b>tam giác trên</b> cấp $n-1$ có đường chéo $\underbrace{2,\dots,2}_{n-2},1$:`) + R`$$D_n=(-1)^{n+1}(n-1)\cdot2^{n-2}$$`,
            say: "Bước tám: khai triển theo cột một. Cột một chỉ còn phần tử n trừ một ở dòng cuối, dấu trừ một mũ n cộng một. Định thức con là ma trận tam giác trên cấp n trừ một, đường chéo gồm n trừ hai số hai và một số một ở cuối, nên bằng hai mũ n trừ hai." },
          { html: T(9, R`Kiểm tra: $n=2$: $(-1)\cdot1\cdot1=-1=\begin{vmatrix}0&1\\1&0\end{vmatrix}$ ✓. $n=3$: $(+1)\cdot2\cdot2=4$. $n=4$: $(-1)\cdot3\cdot4=-12$ ✓ khớp câu a).`) + R`<div class="box ok"><span class="lbl">Kết luận b)</span>$D_n=(-1)^{n-1}(n-1)\,2^{n-2}$.</div>`,
            say: "Kiểm tra bằng các trường hợp nhỏ. Với n bằng hai: trừ một nhân một nhân một bằng trừ một, đúng bằng định thức không, một, một, không. Với n bằng ba được bốn. Với n bằng bốn: trừ một nhân ba nhân bốn bằng trừ mười hai, khớp với kết quả câu a. Đáp số: D n bằng trừ một mũ n trừ một, nhân n trừ một, nhân hai mũ n trừ hai." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(3) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Dùng nhầm dòng <b>đã bị đổi</b> để trừ — phải dùng dòng dưới còn nguyên. ② Sai dấu khai triển $(-1)^{i+j}$. ③ Không kiểm tra lại bằng $n=2,3,4$.</div>`,
            say: "Thang điểm câu bốn, một rưỡi điểm. Câu a, D bốn bằng trừ mười hai có trình bày: nửa điểm. Biến đổi dòng đúng cho cấp n: nửa điểm. Biến đổi cột, khai triển và ra công thức: nửa điểm. Bẫy hay gặp: sai dấu trừ một mũ i cộng j khi khai triển, và dùng nhầm dòng đã bị thay đổi. Hãy kiểm tra công thức bằng n bằng hai, ba, bốn." }
        ]}
      ]},

      /* ================= CÂU 5 ================= */
      { sec: "Câu 5", title: "Không gian con của R₃[X]: cơ sở, bổ sung, tọa độ", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(4),
            say: "Câu năm, hai điểm. Trong không gian các đa thức bậc không quá ba, W gồm các đa thức p thỏa p của một bằng không và p của hai bằng p của không. Ý a: chứng minh W là không gian con, tìm cơ sở và số chiều. Ý b: bổ sung cơ sở của W thành cơ sở của cả không gian. Ý c: chứng minh đa thức q thuộc W và tìm tọa độ của q." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 1.2</span>$W$ là không gian con $\iff0\in W$ và $W$ đóng với tổ hợp tuyến tính $\alpha p+\beta q$.</div><div class="box thm"><span class="lbl">Mục 2.2–2.5</span>Cơ sở = hệ sinh + ĐLTT. Trong không gian $n$ chiều, $n$ vector ĐLTT là cơ sở (Mệnh đề 2.4). Bổ sung cơ sở: thêm vector sao cho ma trận tọa độ có dạng <b>bậc thang</b>.</div>`,
            say: "Đây là dạng không gian con của không gian đa thức, chương ba. Chứng minh không gian con: đa thức không thuộc W, và W đóng với tổ hợp tuyến tính. Trong không gian n chiều, n vectơ độc lập tuyến tính là một cơ sở, theo mệnh đề hai chấm bốn. Để bổ sung cơ sở, ta thêm vectơ sao cho ma trận tọa độ có dạng bậc thang." },
          { html: R`<div class="callout"><b>Đa thức:</b> với $p=a+bX+cX^2+dX^3$: $p(0)=a$, $p(1)=a+b+c+d$, $p(2)=a+2b+4c+8d$. Mỗi điều kiện là một <b>phương trình tuyến tính</b> theo $a,b,c,d$.</div>`,
            say: "Nhắc lại kiến thức lớp chín, mười: nếu p bằng a cộng b X cộng c X bình cộng d X ba thì p của không bằng a, p của một bằng a cộng b cộng c cộng d, p của hai bằng a cộng hai b cộng bốn c cộng tám d. Như vậy mỗi điều kiện trong định nghĩa W là một phương trình tuyến tính theo bốn hệ số." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> chứng minh $W$ là không gian con; viết điều kiện theo $a,b,c,d$; tìm cơ sở.</div>`,
            say: "Em dừng lại và tự làm ý a. Trước hết kiểm tra W là không gian con, sau đó viết hai điều kiện theo các hệ số a, b, c, d và giải ra cơ sở. Em làm khoảng hai phút.", wait: 120 },
          { html: T(1, R`$0\in W$: đa thức $0$ có $0(1)=0$ và $0(2)=0(0)$ ✓.`),
            say: "Bước một: đa thức không thỏa cả hai điều kiện: giá trị tại một bằng không, và giá trị tại hai bằng giá trị tại không, cùng bằng không. Vậy đa thức không thuộc W." },
          { html: T(2, R`Với $p,q\in W$, $\alpha,\beta\in\mathbb R$: $(\alpha p+\beta q)(1)=\alpha p(1)+\beta q(1)=0$ và`) + R`$$(\alpha p+\beta q)(2)-(\alpha p+\beta q)(0)=\alpha\big(p(2)-p(0)\big)+\beta\big(q(2)-q(0)\big)=0$$` + R`⇒ $\alpha p+\beta q\in W$ ⇒ $W$ là không gian con (mục 1.2).`,
            say: "Bước hai: lấy p và q thuộc W, và hai số thực alpha, beta. Giá trị của alpha p cộng beta q tại một bằng alpha nhân p của một cộng beta nhân q của một, bằng không. Hiệu giá trị tại hai và tại không bằng alpha nhân p của hai trừ p của không, cộng beta nhân q của hai trừ q của không, cũng bằng không. Vậy W là không gian con." },
          { html: T(3, R`$p=a+bX+cX^2+dX^3$: $p(1)=0$ và $p(2)-p(0)=0$ cho`) + R`$$\begin{cases}a+b+c+d=0\\2b+4c+8d=0\end{cases}$$`,
            say: "Bước ba: viết hai điều kiện theo hệ số. Điều kiện một: a cộng b cộng c cộng d bằng không. Điều kiện hai: p của hai trừ p của không bằng hai b cộng bốn c cộng tám d, bằng không. Đây là hệ thuần nhất hai phương trình, bốn ẩn." },
          { html: T(4, R`Chia phương trình 2 cho 2: $b+2c+4d=0$. Ẩn tự do $c,d$:`) + R`$$b=-2c-4d,\qquad a=-b-c-d=2c+4d-c-d=c+3d$$`,
            say: "Bước bốn: giải hệ. Chia phương trình hai cho hai được b cộng hai c cộng bốn d bằng không, nên b bằng trừ hai c trừ bốn d. Hạng bằng hai, bốn ẩn, nên có hai ẩn tự do là c và d. Từ phương trình một: a bằng trừ b trừ c trừ d, thay b vào được a bằng c cộng ba d." },
          { html: T(5, R`Thay vào $p$ rồi gom theo $c$ và $d$:`) + R`$$p=c\,(1-2X+X^2)+d\,(3-4X+X^3)$$`,
            say: "Bước năm: thay a, b vào đa thức p: hệ số tự do c cộng ba d; hệ số X là trừ hai c trừ bốn d; X bình có hệ số c; X ba có hệ số d. Gom theo c và d: p bằng c nhân, một trừ hai X cộng X bình, cộng d nhân, ba trừ bốn X cộng X ba." },
          { html: T(6, R`Đặt $p_1=X^2-2X+1$ và $p_2=X^3-4X+3$. Chúng <b>sinh</b> ra $W$ (theo bước 5) và <b>ĐLTT</b> (bậc khác nhau: $p_2$ có $X^3$, $p_1$ không).`) + R`<div class="box ok"><span class="lbl">Kết luận a)</span>Cơ sở $\{X^2-2X+1,\ X^3-4X+3\}$, $\dim W=2$.</div>`,
            say: "Bước sáu: p một và p hai sinh ra W theo bước năm. Chúng độc lập tuyến tính vì p hai có số hạng X ba còn p một thì không. Vậy chúng là một cơ sở của W, số chiều của W bằng hai." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> viết tọa độ $p_1,p_2$ theo $(X^3,X^2,X,1)$ rồi chọn thêm hai đa thức đơn giản.</div>`,
            say: "Ý b. Em dừng lại: viết tọa độ của p một, p hai theo thứ tự X ba, X bình, X, một. Rồi thử chọn thêm hai đa thức đơn giản để ma trận có dạng bậc thang.", wait: 30 },
          { html: T(7, R`Tọa độ theo $(X^3,X^2,X,1)$: $p_2\to(1,0,-4,3)$, $p_1\to(0,1,-2,1)$. Thêm $X\to(0,0,1,0)$ và $1\to(0,0,0,1)$.`),
            say: "Bước bảy: tọa độ của p hai là một, không, trừ bốn, ba; tọa độ của p một là không, một, trừ hai, một. Ta thêm hai đa thức đơn giản là X, tọa độ không, không, một, không; và đa thức hằng một, tọa độ không, không, không, một." },
          { html: T(8, R`Ma trận bốn dòng $\begin{pmatrix}1&0&-4&3\\0&1&-2&1\\0&0&1&0\\0&0&0&1\end{pmatrix}$ là <b>tam giác trên</b> với đường chéo toàn 1 ⇒ bốn vector ĐLTT ⇒ (không gian 4 chiều) là cơ sở.`) + R`<div class="box ok"><span class="lbl">Kết luận b)</span>$\{X^2-2X+1,\ X^3-4X+3,\ X,\ 1\}$.</div>`,
            say: "Bước tám: bốn dòng này lập thành ma trận tam giác trên với đường chéo toàn số một, nên độc lập tuyến tính. Không gian có bốn chiều, nên đây là một cơ sở." },
          { html: T(9, R`Ý c): $q=X^3+2X^2-8X+5$. $q(1)=1+2-8+5=0$; $q(0)=5$; $q(2)=8+8-16+5=5$ ⇒ $q(2)=q(0)$ ⇒ $q\in W$.`),
            say: "Ý c. Tính q của một: một cộng hai trừ tám cộng năm bằng không. Tính q của không bằng năm. Tính q của hai: tám cộng tám trừ mười sáu cộng năm bằng năm, bằng q của không. Cả hai điều kiện thỏa, nên q thuộc W." },
          { html: T(10, R`Tìm $c,d$ với $q=c\,p_1+d\,p_2$: so hệ số $X^3$: $d=1$; so hệ số $X^2$: $c=2$.`) + R`$$2(X^2-2X+1)+(X^3-4X+3)=X^3+2X^2-8X+5=q\ \checkmark$$` + R`<div class="box ok"><span class="lbl">Kết luận c)</span>Tọa độ $[q]=(2;\,1)$ trong cơ sở $\{p_1,p_2\}$.</div>`,
            say: "Bước cuối: viết q bằng c nhân p một cộng d nhân p hai. So hệ số X ba: chỉ p hai có X ba, nên d bằng một. So hệ số X bình: chỉ p một có X bình, nên c bằng hai. Thử lại: hai p một cộng p hai ra đúng q. Tọa độ của q là hai, một." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(4) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Chỉ kiểm tra $0\in W$ mà quên kiểm tra <b>đóng với tổ hợp tuyến tính</b>. ② Tìm được 2 ẩn tự do nhưng quên chứng minh 2 đa thức ĐLTT. ③ Ở ý b) thêm vector làm ma trận <b>không</b> có dạng bậc thang.</div>`,
            say: "Thang điểm câu năm, hai điểm. Chứng minh không gian con: nửa điểm. Cơ sở và số chiều của W: ba phần tư điểm. Bổ sung thành cơ sở: một phần tư điểm. Q thuộc W và tọa độ: nửa điểm. Bẫy hay gặp: chỉ kiểm tra đa thức không thuộc W mà quên tính đóng; và quên chứng minh độc lập tuyến tính của cơ sở." }
        ]}
      ]},

      /* ================= CÂU 6 ================= */
      { sec: "Câu 6", title: "Phương trình bậc hai phức, phân tích phân thức", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: Q(5),
            say: "Câu sáu, một rưỡi điểm, kiến thức chuẩn bị. Ý a: giải phương trình bậc hai hệ số phức như trên màn hình. Ý b: phân tích phân thức F của x thành tổng các phân thức đơn giản, trên R và trên C." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Mục 3.6</span>Bậc hai phức: $\Delta=b^2-4ac$, $z=\dfrac{-b\pm w}{2a}$ với $w^2=\Delta$. Tìm $w=u+iv$: $u^2-v^2=\operatorname{Re}\Delta$, $2uv=\operatorname{Im}\Delta$, $u^2+v^2=|\Delta|$.</div><div class="box thm"><span class="lbl">Mục 3.9</span>Trên $\mathbb R$: thừa số bậc nhất và bậc hai bất khả quy. Phân tích: $\frac{A}{x-1}+\frac{B}{(x-1)^2}+\frac{Cx+D}{x^2+1}$.</div>`,
            say: "Bài này gồm hai dạng. Dạng một: phương trình bậc hai hệ số phức, công thức nghiệm vẫn là trừ b cộng trừ w, chia hai a, với w là căn bậc hai phức của delta. Với w bằng u cộng i v, ta có u bình trừ v bình bằng phần thực của delta, hai u v bằng phần ảo, và u bình cộng v bình bằng môđun của delta. Dạng hai: phân tích phân thức hữu tỉ thành phân thức đơn giản, mục ba chấm chín." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="callout">⏸ <b>Tự làm ý a):</b> tính $\Delta$, tìm căn bậc hai phức, rồi hai nghiệm; thử lại bằng Viète.</div>`,
            say: "Em dừng lại và tự giải ý a: tính delta, tìm căn bậc hai phức của delta, rồi tìm hai nghiệm và thử lại bằng định lý Viète. Khoảng hai phút.", wait: 120 },
          { html: T(1, R`Hệ số: $a=1$, $b=-(3+4i)$, $c=-1+7i$. $\Delta=(3+4i)^2-4(-1+7i)$. Tính từng phần:`) + R`$$(3+4i)^2=9+24i-16=-7+24i,\qquad -4(-1+7i)=4-28i$$`,
            say: "Bước một: a bằng một, b bằng trừ ba cộng bốn i, c bằng trừ một cộng bảy i. Delta bằng ba cộng bốn i bình, trừ bốn nhân trừ một cộng bảy i. Ba cộng bốn i bình bằng chín cộng hai mươi bốn i trừ mười sáu, tức trừ bảy cộng hai mươi bốn i. Và trừ bốn nhân trừ một cộng bảy i bằng bốn trừ hai mươi tám i." },
          { html: T(2, R`Cộng lại:`) + R`$$\Delta=(-7+24i)+(4-28i)=-3-4i$$`,
            say: "Bước hai: cộng phần thực: trừ bảy cộng bốn bằng trừ ba. Cộng phần ảo: hai mươi bốn trừ hai mươi tám bằng trừ bốn. Vậy delta bằng trừ ba trừ bốn i." },
          { html: T(3, R`Tìm $w=u+iv$ với $w^2=\Delta$: $u^2-v^2=-3$, $2uv=-4$, $u^2+v^2=|\Delta|=\sqrt{9+16}=5$. Cộng, trừ hai phương trình đầu và cuối:`) + R`$$u^2=1,\quad v^2=4$$`,
            say: "Bước ba: tìm w bằng u cộng i v. Ta có u bình trừ v bình bằng trừ ba, hai u v bằng trừ bốn, và u bình cộng v bình bằng môđun của delta, bằng căn của chín cộng mười sáu, bằng năm. Cộng hai phương trình đầu và cuối, hai u bình bằng hai, nên u bình bằng một, suy ra v bình bằng bốn." },
          { html: T(4, R`$uv=-2\lt0$: $u,v$ trái dấu ⇒ $w=1-2i$ (hoặc $-1+2i$). Thử: $(1-2i)^2=1-4i-4=-3-4i$ ✓.`),
            say: "Bước bốn: tích u v bằng trừ hai, âm, nên u và v trái dấu. Chọn u bằng một, v bằng trừ hai, ta có w bằng một trừ hai i. Thử lại: một trừ hai i bình bằng một trừ bốn i trừ bốn, bằng trừ ba trừ bốn i, đúng bằng delta." },
          { html: T(5, R`$z=\dfrac{(3+4i)\pm(1-2i)}{2}$:`) + R`$$z_1=\dfrac{4+2i}{2}=2+i,\qquad z_2=\dfrac{2+6i}{2}=1+3i$$`,
            say: "Bước năm: z bằng trừ b cộng trừ w, chia hai a, với trừ b bằng ba cộng bốn i. Dấu cộng: bốn cộng hai i, chia hai, được hai cộng i. Dấu trừ: hai cộng sáu i, chia hai, được một cộng ba i." },
          { html: T(6, R`Viète: $z_1+z_2=3+4i$ ✓; $z_1z_2=(2+i)(1+3i)=2+6i+i-3=-1+7i$ ✓.`) + R`<div class="box ok"><span class="lbl">Kết luận a)</span>$z\in\{2+i;\ 1+3i\}$.</div>`,
            say: "Bước sáu: thử bằng định lý Viète. Tổng hai nghiệm: hai cộng i cộng một cộng ba i bằng ba cộng bốn i, đúng bằng trừ b. Tích: hai cộng i nhân một cộng ba i bằng hai cộng sáu i cộng i trừ ba, bằng trừ một cộng bảy i, đúng bằng c. Vậy hai nghiệm đúng." },
          { html: R`<div class="callout">⏸ <b>Tự làm ý b):</b> viết dạng phân tích trên $\mathbb R$, quy đồng, rồi tìm $A,B,C,D$ bằng các giá trị đặc biệt của $x$.</div>`,
            say: "Ý b. Em dừng lại, viết dạng phân tích trên R, quy đồng mẫu rồi tìm các hệ số bằng cách thay giá trị đặc biệt của x.", wait: 60 },
          { html: T(7, R`Trên $\mathbb R$, $x^2+1$ bất khả quy ⇒ $F=\dfrac{A}{x-1}+\dfrac{B}{(x-1)^2}+\dfrac{Cx+D}{x^2+1}$. Quy đồng:`) + R`$$3x^2+1=A(x-1)(x^2+1)+B(x^2+1)+(Cx+D)(x-1)^2$$`,
            say: "Bước bảy: trên R, x bình cộng một vô nghiệm thực nên bất khả quy. Dạng phân tích là A chia x trừ một, cộng B chia x trừ một bình, cộng C x cộng D chia x bình cộng một. Quy đồng và so tử số như trên màn hình." },
          { html: T(8, R`Thay $x=1$: vế trái $=4$, vế phải $=B\cdot2$ ⇒ $B=2$.`),
            say: "Bước tám: thay x bằng một. Vế trái bằng ba cộng một bằng bốn. Ở vế phải, số hạng A và số hạng có C x cộng D đều chứa thừa số x trừ một nên bằng không, chỉ còn B nhân hai. Vậy hai B bằng bốn, B bằng hai." },
          { html: T(9, R`So hệ số $x^3$: vế trái $0$, vế phải $A+C$ ⇒ $C=-A$. Thay $x=0$: $1=-A+B+D\Rightarrow D=A-1$.`),
            say: "Bước chín: hệ số của x ba ở vế trái bằng không, ở vế phải là A cộng C. Vậy C bằng trừ A. Thay x bằng không: vế trái bằng một, vế phải bằng trừ A cộng B cộng D, với B bằng hai, suy ra D bằng A trừ một." },
          { html: T(10, R`Thay $x=-1$: $4=-4A+2B+4(-C+D)$. Với $B=2$, $C=-A$: $4=-4A+4+4(A+D)=4+4D$ ⇒ $D=0$ ⇒ $A=1$, $C=-1$.`),
            say: "Bước mười: thay x bằng trừ một, vế trái bằng bốn. Thay B bằng hai và C bằng trừ A, vế phải bằng trừ bốn A cộng bốn cộng bốn nhân A cộng D, tức bốn cộng bốn D. Vậy D bằng không, suy ra A bằng một và C bằng trừ một." },
          { html: T(11, R`Trên $\mathbb R$:`) + R`$$F=\dfrac{1}{x-1}+\dfrac{2}{(x-1)^2}-\dfrac{x}{x^2+1}$$` + R`Thử $x=0$: $F(0)=1$ và $-1+2-0=1$ ✓.`,
            say: "Kết quả trên R: F bằng một chia x trừ một, cộng hai chia x trừ một bình, trừ x chia x bình cộng một. Thử tại x bằng không: F của không bằng một, còn tổng ba số hạng là trừ một cộng hai trừ không bằng một, đúng." },
          { html: T(12, R`Trên $\mathbb C$: $x^2+1=(x-i)(x+i)$. Che thừa số rồi thay nghiệm:`) + R`$$\alpha=\dfrac{-x}{x+i}\Big|_{x=i}=\dfrac{-i}{2i}=-\dfrac12,\qquad \beta=\dfrac{-x}{x-i}\Big|_{x=-i}=\dfrac{i}{-2i}=-\dfrac12$$` + R`<div class="box ok"><span class="lbl">Kết luận b) trên $\mathbb C$</span>$F=\dfrac1{x-1}+\dfrac2{(x-1)^2}-\dfrac{1/2}{x-i}-\dfrac{1/2}{x+i}$</div>`,
            say: "Bước cuối: trên C, x bình cộng một bằng x trừ i nhân x cộng i. Viết trừ x chia x bình cộng một thành alpha chia x trừ i, cộng beta chia x cộng i. Che thừa số x trừ i và thay x bằng i: alpha bằng trừ i chia hai i, bằng trừ một nửa. Che thừa số x cộng i và thay x bằng trừ i: beta bằng i chia trừ hai i, bằng trừ một nửa. Hai phân thức này cộng lại cho đúng trừ x chia x bình cộng một." },
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB(5) + R`<div class="box warn"><span class="lbl">Bẫy</span>① Ghép sai dấu của $u,v$ (phải có $2uv=\operatorname{Im}\Delta$). ② Quên $|\Delta|$ khi tìm $u^2,v^2$. ③ Ghi $\frac{C}{x^2+1}$ thay vì $\frac{Cx+D}{x^2+1}$.</div>`,
            say: "Thang điểm câu sáu, một rưỡi điểm. Delta và căn bậc hai: một phần tư. Hai nghiệm đúng: một phần tư. Dạng phân tích trên R: một phần tư. Tìm đúng A, B, C, D: nửa điểm. Phân tích trên C: một phần tư. Bẫy hay gặp: quên môđun của delta nên không giải được u bình, v bình; và với thừa số bậc hai bất khả quy thì tử phải là C x cộng D, không phải một hằng số." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Tổng ôn cả đề", scenes: [
        { title: "Những điều cần nhớ", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ theo câu</span><b>Câu 1:</b> ma trận trong cơ sở mới — cột là tọa độ của $f(u_j)$ trong $\mathcal B$; lũy thừa nhờ ma trận đường chéo.<br><b>Câu 2:</b> khử Gauss mang theo tham số; dòng 0 cho điều kiện có nghiệm.<br><b>Câu 3:</b> góc từ $\cos\varphi=\frac{|\vec n_P\cdot\vec n_Q|}{\|\vec n_P\|\|\vec n_Q\|}$; chỉ phương giao tuyến là tích có hướng; phân giác có <b>hai</b> mặt phẳng.</div>`,
            say: "Tổng kết đề số năm. Câu một: ma trận trong cơ sở mới có các cột là tọa độ của f của u j trong chính cơ sở đó; lũy thừa dễ nhờ ma trận đường chéo. Câu hai: khử Gauss mang theo tham số, dòng không cho điều kiện có nghiệm. Câu ba: góc dùng giá trị tuyệt đối của tích vô hướng; giao tuyến là tích có hướng; có hai mặt phân giác." },
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ theo câu</span><b>Câu 4:</b> trừ dòng kề nhau, cộng cột, rồi khai triển theo cột có một số khác 0; kiểm tra bằng $n=2,3,4$.<br><b>Câu 5:</b> không gian con = $0\in W$ + đóng với tổ hợp tuyến tính; điều kiện tuyến tính ⇒ hệ thuần nhất ⇒ cơ sở; bổ sung cơ sở bằng ma trận bậc thang.<br><b>Câu 6:</b> bậc hai phức cần căn bậc hai phức ($|\Delta|$!); phân thức: thừa số bậc hai bất khả quy có tử bậc nhất.</div>`,
            say: "Câu bốn: trừ các dòng kề nhau, cộng cột, khai triển theo cột chỉ còn một số khác không, rồi kiểm tra bằng n nhỏ. Câu năm: không gian con cần đa thức không và tính đóng; điều kiện tuyến tính dẫn tới hệ thuần nhất, giải ra cơ sở. Câu sáu: bậc hai phức cần căn bậc hai phức, nhớ môđun của delta; thừa số bậc hai bất khả quy thì tử bậc nhất." },
          { html: R`<div class="callout">✅ <b>Trước khi nộp bài:</b> thử lại đáp số vào đề · kiểm tra dấu · đọc lại đề xem đã trả lời đủ các ý a), b), c) chưa.</div>`,
            say: "Cuối cùng, trước khi nộp bài, em dành năm phút để thử lại đáp số vào đề, kiểm tra dấu, và xem đã trả lời đủ các ý a, b, c hay chưa. Chúc em làm bài thật chắc tay." }
        ]}
      ]}
    ]
  };
})();
