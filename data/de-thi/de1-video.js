/* BÀI TẬP MẪU — VIDEO GIẢI CHI TIẾT ĐỀ SỐ 1 */
(function () {
  const R = String.raw;
  const E = window.DSTT.exams.find((e) => e.id === 1);
  E.video = {
    id: "de1", title: "Giải chi tiết Đề số 1", icon: "🎬",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Cấu trúc đề và chiến lược 90 phút", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Giải chi tiết Đề số 1</h3><div class="chips"><span class="chip c1">Câu 1 · Chương 0</span><span class="chip c2">Câu 2 · Chương 1</span><span class="chip c3">Câu 3 · Chương 2</span><span class="chip c4">Câu 4 · Chương 3</span><span class="chip c5">Câu 5 · Chương 4</span><span class="chip c1">Câu 6 · Chương 5</span></div><div class="callout">6 câu · 10 điểm · 90 phút · tự luận</div>`,
            say: "Chào em. Đây là video giải chi tiết đề số một. Đề gồm sáu câu, mười điểm, làm trong chín mươi phút, mỗi câu thuộc đúng một chương: câu một chương không, câu hai chương một, và cứ thế đến câu sáu chương năm. Video giải thật chậm, từng phép tính một, và giải thích vì sao ta làm như vậy." },
        ]},
        { title: "Phân bổ thời gian", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Câu</b></td><td><b>Điểm</b></td><td><b>Thời gian gợi ý</b></td></tr><tr><td>1</td><td>1,5</td><td>12 phút</td></tr><tr><td>2</td><td>1,5</td><td>12 phút</td></tr><tr><td>3</td><td>2</td><td>17 phút</td></tr><tr><td>4</td><td>2</td><td>17 phút</td></tr><tr><td>5</td><td>2</td><td>17 phút</td></tr><tr><td>6</td><td>1</td><td>10 phút</td></tr><tr><td colspan="2"><b>Soát lại</b></td><td>5 phút</td></tr></table>`,
            say: "Gợi ý phân bổ thời gian: khoảng tám đến chín phút cho mỗi điểm. Câu một và câu hai, mỗi câu mười hai phút. Ba câu hai điểm, mỗi câu mười bảy phút. Câu sáu một điểm, mười phút vì phải nghĩ ra công thức truy hồi. Tổng cộng tám mươi lăm phút, chừa năm phút cuối để soát lại dấu và phép tính." },
          { html: R`<div class="box warn"><span class="lbl">Chiến lược</span>① Làm câu dễ trước, câu nào kẹt quá 3 phút thì đánh dấu, bỏ qua.<br>② Trình bày đủ bước: giám khảo chấm theo <b>từng ý</b>.<br>③ Luôn <b>thử lại</b> khi có thể: mất 1 phút, tránh mất cả điểm.</div>`,
            say: "Ba lời khuyên: làm câu dễ trước, câu kẹt quá ba phút thì bỏ qua; trình bày đủ bước vì chấm theo từng ý; và luôn thử lại." }
        ]}
      ]},

      /* ================= CÂU 1 ================= */
      { sec: "Câu 1", title: "Thuật toán Euclid – đẳng thức Bézout", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 1 (1,5 điểm)</span>Tìm các đa thức $U,V$ sao cho $UP+VQ=GCD(P,Q)$, trong đó: $P=4x^4-5x^2-2x-1$ và $Q=2x^3+x^2-3x-2$.</div>`,
            say: "Câu một, một phẩy năm điểm. Tìm các đa thức U và V sao cho U nhân P cộng V nhân Q bằng ƯCLN của P và Q, trong đó P bằng bốn x mũ bốn trừ năm x bình trừ hai x trừ một, và Q bằng hai x mũ ba cộng x bình trừ ba x trừ hai." },
          { html: R`<div class="callout">Câu này thuộc <b>Chương 0</b> (mục 3.3, 3.4). Ba việc phải làm: <b>chia đa thức</b> → <b>tìm GCD</b> → <b>đi ngược</b> để ra $U,V$.</div>`,
            say: "Đây là dạng tìm ƯCLN và hệ số Bézout. Ba việc theo thứ tự: chia đa thức liên tiếp, đọc ra ƯCLN, rồi đi ngược các phép chia." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box def"><span class="lbl">Thuật toán Euclid (mục 3.4)</span>$P=Q\cdot T+R_1$, $\deg R_1\lt\deg Q$ ⇒ $GCD(P,Q)=GCD(Q,R_1)$. Lặp lại đến khi dư $=0$: <b>số dư khác 0 cuối cùng</b> (đưa về hệ số cao nhất bằng 1) là $GCD$.</div><div class="box thm"><span class="lbl">Bézout</span>Đi ngược các đẳng thức chia để viết $GCD=UP+VQ$.</div>`,
            say: "Mục ba chấm bốn: chia P cho Q được dư R một có bậc nhỏ hơn bậc Q, và ƯCLN của P và Q bằng ƯCLN của Q và R một. Lặp lại đến khi dư bằng không; số dư khác không cuối cùng, chuẩn hóa hệ số cao nhất bằng một, là ƯCLN. Rồi đi ngược các đẳng thức để có đẳng thức Bézout." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em hãy tự làm trước</span>Chia $P$ cho $Q$, rồi chia tiếp, tìm $GCD$, sau đó đi ngược tìm $U,V$.</div>`,
            say: "Bây giờ là phần giải. Trước khi xem, em hãy dừng video và tự làm: chia P cho Q, tiếp tục thuật toán Euclid để tìm ƯCLN, rồi đi ngược tìm U và V. Cứ viết nháp từng phép chia. Khi làm xong hoặc bị kẹt, bấm Tiếp để xem thầy làm từng bước.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Chia $P$ cho $Q$: $4x^4:2x^3=2x$.</span></div>$$2x\cdot Q=4x^4+2x^3-6x^2-4x$$$$P-2xQ=-2x^3+x^2+2x-1$$`,
            say: "Bước một: chia P cho Q. Hạng tử cao nhất của P là bốn x mũ bốn, của Q là hai x mũ ba, thương là hai x. Nhân hai x với Q được bốn x mũ bốn cộng hai x mũ ba trừ sáu x bình trừ bốn x. Lấy P trừ đi, bốn x mũ bốn triệt tiêu, còn trừ hai x mũ ba cộng x bình cộng hai x trừ một. Chú ý đổi dấu toàn bộ khi trừ đa thức." },
          { html: R`<div class="step"><b class="n">2</b><span>Bậc còn $3$, chưa nhỏ hơn bậc $Q$ nên chia tiếp: $-2x^3:2x^3=-1$.</span></div>$$(-2x^3+x^2+2x-1)-(-Q)=2x^2-x-3$$$$\Rightarrow P=(2x-1)\,Q+R_1,\quad R_1=2x^2-x-3$$`,
            say: "Bước hai: phần còn lại vẫn có bậc ba, chưa nhỏ hơn bậc của Q nên chia tiếp. Trừ hai x mũ ba chia hai x mũ ba bằng trừ một, ta lấy phần còn lại trừ đi trừ Q, được hai x bình trừ x trừ ba. Bậc hai nhỏ hơn ba nên dừng. Vậy P bằng hai x trừ một nhân Q, cộng R một, với R một bằng hai x bình trừ x trừ ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia $Q$ cho $R_1$: $2x^3:2x^2=x$.</span></div>$$x\cdot R_1=2x^3-x^2-3x$$$$Q-xR_1=2x^2-2$$`,
            say: "Bước ba: chia Q cho R một. Hai x mũ ba chia hai x bình bằng x. Nhân x với R một được hai x mũ ba trừ x bình trừ ba x. Lấy Q trừ đi: hai x mũ ba triệt tiêu, x bình trừ trừ x bình thành hai x bình, trừ ba x trừ trừ ba x bằng không, còn lại trừ hai. Kết quả: hai x bình trừ hai." },
          { html: R`<div class="step"><b class="n">4</b><span>Bậc vẫn là $2$: chia tiếp, $2x^2:2x^2=1$.</span></div>$$(2x^2-2)-R_1=x+1$$$$\Rightarrow Q=(x+1)\,R_1+R_2,\quad R_2=x+1$$`,
            say: "Bước bốn: dư hai x bình trừ hai vẫn bậc hai, chia tiếp cho R một, thương là một. Lấy hai x bình trừ hai trừ đi R một, bằng x cộng một. Bậc một nhỏ hơn bậc hai, dừng. Vậy Q bằng x cộng một nhân R một, cộng R hai, với R hai bằng x cộng một." },
          { html: R`<div class="step"><b class="n">5</b><span>Chia $R_1$ cho $R_2$: $2x^2-x-3=(x+1)(2x-3)$, dư $0$.</span></div><div class="callout">Thử: $x=-1$ là nghiệm của $R_1$ vì $2+1-3=0$.</div>`,
            say: "Bước năm: chia R một cho R hai. Hai x bình trừ x trừ ba phân tích được thành x cộng một nhân hai x trừ ba, nên dư bằng không. Em thử nhanh: thay x bằng trừ một vào R một được hai cộng một trừ ba bằng không, đúng, nên x cộng một là một nhân tử." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận GCD</span>Số dư khác 0 cuối cùng là $R_2=x+1$, hệ số cao nhất đã bằng $1$ ⇒ $\boxed{GCD(P,Q)=x+1}$.</div>`,
            say: "Vậy số dư khác không cuối cùng là x cộng một. Hệ số cao nhất đã bằng một nên không cần chuẩn hóa. ƯCLN của P và Q bằng x cộng một. Xong nửa đầu của câu hỏi, bây giờ đến phần đi ngược." },
          { html: R`<div class="box q"><span class="lbl">Tự làm</span>Từ các đẳng thức chia, rút $R_2$ rồi thế $R_1$ để có $x+1=UP+VQ$.</div>`,
            say: "Phần hai: đi ngược. Em hãy thử tự làm trong một phút: từ phép chia thứ hai rút R hai theo Q và R một, rồi thế R một từ phép chia thứ nhất.", wait: 30 },
          { html: R`<div class="step"><b class="n">6</b><span>Từ phép chia thứ hai $Q=(x+1)R_1+R_2$ rút ra:</span></div>$$x+1=Q-(x+1)\,R_1$$`,
            say: "Bước sáu: từ phép chia thứ hai, Q bằng x cộng một nhân R một cộng R hai, ta chuyển vế được x cộng một bằng Q trừ x cộng một nhân R một. Bây giờ vế phải còn R một, cần thay R một bằng biểu thức theo P và Q." },
          { html: R`<div class="step"><b class="n">7</b><span>Từ phép chia thứ nhất: $R_1=P-(2x-1)Q$. Thế vào:</span></div>$$x+1=Q-(x+1)\big[P-(2x-1)Q\big]$$`,
            say: "Bước bảy: từ phép chia thứ nhất, R một bằng P trừ hai x trừ một nhân Q. Thế vào đẳng thức trước. Em để ý dấu: có dấu trừ ở ngoài ngoặc vuông nên khi phá ngoặc phải đổi dấu cả hai số hạng bên trong." },
          { html: R`<div class="step"><b class="n">8</b><span>Phá ngoặc, gom theo $P$ và $Q$:</span></div>$$x+1=-(x+1)P+\big[1+(x+1)(2x-1)\big]Q$$`,
            say: "Bước tám: phá ngoặc. Số hạng chứa P là trừ x cộng một nhân P. Số hạng chứa Q gồm một nhân Q, và cộng x cộng một nhân hai x trừ một nhân Q. Gom lại, hệ số của Q là một cộng x cộng một nhân hai x trừ một." },
          { html: R`<div class="step"><b class="n">9</b><span>Tính hệ số của $Q$:</span></div>$$(x+1)(2x-1)=2x^2+x-1\;\Rightarrow\;1+2x^2+x-1=2x^2+x$$`,
            say: "Bước chín: tính hệ số của Q. Nhân x cộng một với hai x trừ một được hai x bình cộng x trừ một. Cộng thêm một, số một và trừ một triệt tiêu, còn hai x bình cộng x." },
          { html: R`<div class="box ok"><span class="lbl">Kết quả</span>$$-(x+1)\,P+(2x^2+x)\,Q=x+1$$ $U=-x-1,\qquad V=2x^2+x$</div>`,
            say: "Kết quả: trừ x cộng một nhân P, cộng hai x bình cộng x nhân Q, bằng x cộng một. Vậy U bằng trừ x trừ một, V bằng hai x bình cộng x." },
          { html: R`<div class="step"><b class="n">10</b><span>Thử lại: $P=(x+1)(4x^3-4x^2-x-1)$, $Q=(x+1)(2x^2-x-2)$.</span></div>$$-(x+1)P+x(2x+1)Q=(x+1)\big[-P+(4x^4-5x^2-2x)\big]=(x+1)\cdot1$$`,
            say: "Bước mười: thử lại. P và Q đều chia hết cho x cộng một. Đặt x cộng một làm thừa số chung, trong ngoặc là trừ P cộng x nhân hai x cộng một nhân hai x bình trừ x trừ hai. Tích đó bằng bốn x mũ bốn trừ năm x bình trừ hai x, nên trừ P cộng tích này bằng đúng một. Vậy vế trái bằng x cộng một. Đáp số khớp." },
          { html: R`<div class="callout">💡 $U,V$ <b>không duy nhất</b>: $U'=U+T\dfrac{Q}{x+1}$, $V'=V-T\dfrac{P}{x+1}$ ($T$ tùy ý) cũng thỏa. Cặp ở trên là cặp “nhỏ nhất” do thuật toán sinh ra.</div>`,
            say: "Nhận xét: U và V không duy nhất, ta có thể cộng vào U một bội của Q chia x cộng một và trừ đi ở V bội tương ứng của P chia x cộng một. Đáp án trên là cặp có bậc nhỏ nhất, cũng là đáp án chuẩn." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Chia đúng $P$ cho $Q$ (thương $2x-1$, dư $2x^2-x-3$)</td><td>0,25</td></tr><tr><td>Chia đúng $Q$ cho $R_1$ và $R_1$ cho $R_2$</td><td>0,25</td></tr><tr><td>Kết luận $GCD=x+1$</td><td>0,25</td></tr><tr><td>Đi ngược, được $U=-x-1$, $V=2x^2+x$</td><td>0,5</td></tr><tr><td>Thử lại / trình bày chặt</td><td>0,25</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Quên đổi dấu khi trừ đa thức. ② Quên đi ngược hoặc để lẫn $R_1$ trong kết quả cuối.</div>`,
            say: "Thang điểm câu một: hai phép chia đầu đúng được nửa điểm, kết luận ƯCLN được không phẩy hai mươi lăm, đi ngược ra đúng U và V được không phẩy năm, thử lại không phẩy hai mươi lăm. Bẫy hay gặp: quên đổi dấu khi trừ đa thức, và để sót R một trong kết quả cuối." }
        ]}
      ]},

      /* ================= CÂU 2 ================= */
      { sec: "Câu 2", title: "Hai đường thẳng chéo nhau – khoảng cách – vuông góc chung", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 2 (1,5 điểm)</span>Trong không gian $Oxyz$ cho hai đường thẳng $d_1:\ \dfrac{x-2}{1}=\dfrac{y-3}{1}=\dfrac{z-2}{2}$; $\quad d_2:\ \dfrac{x-1}{2}=\dfrac{y-5}{-1}=\dfrac{z+3}{1}$.<br>a) Chứng minh rằng $d_1$ và $d_2$ chéo nhau. Tính khoảng cách giữa $d_1$ và $d_2$.<br>b) Lập phương trình đường vuông góc chung của $d_1$ và $d_2$.</div>`,
            say: "Câu hai, một phẩy năm điểm. Trong không gian cho hai đường thẳng. Đường d một: x trừ hai chia một bằng y trừ ba chia một bằng z trừ hai chia hai. Đường d hai: x trừ một chia hai bằng y trừ năm chia trừ một bằng z cộng ba chia một. Câu a: chứng minh d một và d hai chéo nhau, rồi tính khoảng cách giữa chúng. Câu b: lập phương trình đường vuông góc chung của hai đường thẳng." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Tích hữu hướng — mục 3.6</span><span class="chip c2">Tích hỗn hợp — mục 3.7</span><span class="chip c3">Khoảng cách — mục 4.3</span></div><div class="box thm"><span class="lbl">Chéo nhau &amp; khoảng cách</span>$d_i$ qua $M_i$, vector chỉ phương $\vec u_i$. Chéo nhau $\iff[\vec u_1,\vec u_2]\cdot\overrightarrow{M_1M_2}\neq0$.<br>$$d(d_1,d_2)=\dfrac{\big|[\vec u_1,\vec u_2]\cdot\overrightarrow{M_1M_2}\big|}{\big\|[\vec u_1,\vec u_2]\big\|}$$</div>`,
            say: "Dạng chương một, các mục ba chấm sáu, ba chấm bảy, bốn chấm ba. Hai đường chéo nhau khi tích hỗn hợp của hai vectơ chỉ phương và vectơ nối hai điểm khác không. Khoảng cách bằng trị tuyệt đối của tích hỗn hợp chia độ dài tích hữu hướng, tức thể tích hình hộp chia diện tích đáy." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu a — tự làm trước</span>Đọc điểm, vector chỉ phương; tính tích hỗn hợp; kết luận; tính khoảng cách.</div>`,
            say: "Em hãy dừng lại tự làm câu a: đọc điểm và vectơ chỉ phương của mỗi đường, tính tích hữu hướng, tích hỗn hợp, kết luận chéo nhau rồi tính khoảng cách. Xong thì bấm Tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Đọc từ phương trình chính tắc (mục 4.1): mẫu số là vector chỉ phương, số bị trừ ở tử là tọa độ điểm.</span></div>$$d_1:\ M_1(2;3;2),\ \vec u_1=(1;1;2)$$$$d_2:\ M_2(1;5;-3),\ \vec u_2=(2;-1;1)$$`,
            say: "Bước một: đọc dữ kiện. Với d một, các số bị trừ ở tử là hai, ba, hai nên M một bằng hai, ba, hai; các mẫu số là một, một, hai nên vectơ chỉ phương u một bằng một, một, hai. Với d hai, tử là x trừ một, y trừ năm, z cộng ba, nên M hai bằng một, năm, trừ ba. Chú ý z cộng ba là z trừ trừ ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Tích hữu hướng: thành phần đầu và thành phần cuối:</span></div>$$\begin{vmatrix}1&2\\-1&1\end{vmatrix}=1\cdot1-2\cdot(-1)=3,\qquad\begin{vmatrix}1&1\\2&-1\end{vmatrix}=-1-2=-3$$`,
            say: "Bước hai: tính tích hữu hướng của u một và u hai. Thành phần thứ nhất là định thức của các thành phần y và z: một nhân một trừ hai nhân trừ một, bằng một cộng hai bằng ba. Thành phần thứ ba là định thức của các thành phần x và y: một nhân trừ một trừ một nhân hai, bằng trừ một trừ hai bằng trừ ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Thành phần giữa: định thức của cột $z$, cột $x$.</span></div>$$\begin{vmatrix}2&1\\1&2\end{vmatrix}=4-1=3\ \Rightarrow\ [\vec u_1,\vec u_2]=(3;3;-3)\neq\vec0$$`,
            say: "Bước ba: thành phần giữa. Em chú ý, đây là chỗ hay nhầm dấu: ta lấy định thức của cột z rồi cột x, tức là hai nhân hai trừ một nhân một bằng ba. Vậy tích hữu hướng bằng ba, ba, trừ ba, khác vectơ không, nên u một và u hai không cùng phương, hai đường thẳng không song song." },
          { html: R`<div class="step"><b class="n">4</b><span>$\overrightarrow{M_1M_2}=(1-2;\,5-3;\,-3-2)=(-1;2;-5)$.</span></div>$$[\vec u_1,\vec u_2]\cdot\overrightarrow{M_1M_2}=3\cdot(-1)+3\cdot2+(-3)(-5)=-3+6+15=18$$`,
            say: "Bước bốn: vectơ nối M một với M hai bằng một trừ hai, năm trừ ba, trừ ba trừ hai, tức trừ một, hai, trừ năm. Tích vô hướng với tích hữu hướng: ba nhân trừ một bằng trừ ba, cộng ba nhân hai bằng sáu, cộng trừ ba nhân trừ năm bằng mười lăm. Tổng bằng mười tám, khác không." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận</span>Tích hỗn hợp $=18\neq0$ ⇒ ba vector $\vec u_1,\vec u_2,\overrightarrow{M_1M_2}$ không đồng phẳng ⇒ $d_1,d_2$ <b>chéo nhau</b>.</div><div class="callout">Nếu cắt nhau hoặc song song thì hai đường cùng nằm trong một mặt phẳng ⇒ tích hỗn hợp $=0$.</div>`,
            say: "Kết luận: tích hỗn hợp khác không, nên ba vectơ không đồng phẳng, hai đường thẳng chéo nhau. Vì sao? Nếu hai đường cắt nhau hoặc song song, chúng cùng nằm trong một mặt phẳng, khi đó ba vectơ đồng phẳng và tích hỗn hợp phải bằng không. Mà ta được mười tám, nên hai đường không thể như vậy." },
          { html: R`<div class="step"><b class="n">5</b><span>$\big\|[\vec u_1,\vec u_2]\big\|=\sqrt{9+9+9}=3\sqrt3$.</span></div>$$d(d_1,d_2)=\dfrac{18}{3\sqrt3}=\dfrac6{\sqrt3}=2\sqrt3$$`,
            say: "Bước năm: khoảng cách. Độ dài của ba, ba, trừ ba bằng căn của chín cộng chín cộng chín, bằng căn hai mươi bảy, tức ba căn ba. Khoảng cách bằng mười tám chia ba căn ba, bằng sáu chia căn ba, nhân cả tử và mẫu với căn ba được hai căn ba." },
          { html: R`<div class="box q"><span class="lbl">Câu b — tự làm trước</span>Tham số hóa $M\in d_1$, $N\in d_2$; ép $\overrightarrow{MN}\perp\vec u_1$ và $\overrightarrow{MN}\perp\vec u_2$.</div>`,
            say: "Sang câu b. Ý tưởng: lấy điểm M tùy ý trên d một theo tham số t, điểm N tùy ý trên d hai theo tham số s, rồi bắt vectơ MN vuông góc với cả hai vectơ chỉ phương. Em thử tự lập hệ hai phương trình hai ẩn s và t.", wait: 30 },
          { html: R`<div class="step"><b class="n">6</b><span>Tham số hóa hai điểm:</span></div>$$M(2+t;\,3+t;\,2+2t)\in d_1,\qquad N(1+2s;\,5-s;\,-3+s)\in d_2$$$$\overrightarrow{MN}=(-1+2s-t;\ 2-s-t;\ -5+s-2t)$$`,
            say: "Bước sáu: M thuộc d một nên M bằng hai cộng t, ba cộng t, hai cộng hai t. N thuộc d hai nên N bằng một cộng hai s, năm trừ s, trừ ba cộng s. Vectơ MN bằng N trừ M: thành phần x là một cộng hai s trừ hai trừ t, bằng trừ một cộng hai s trừ t. Thành phần y là hai trừ s trừ t. Thành phần z là trừ năm cộng s trừ hai t." },
          { html: R`<div class="step"><b class="n">7</b><span>$\overrightarrow{MN}\cdot\vec u_1=0$ với $\vec u_1=(1;1;2)$:</span></div>$$(-1+2s-t)+(2-s-t)+2(-5+s-2t)=3s-6t-9=0\iff s-2t=3$$`,
            say: "Bước bảy: MN vuông góc u một, tích vô hướng bằng không. Hằng số: trừ một cộng hai trừ mười bằng trừ chín. Hệ số s: hai trừ một cộng hai bằng ba. Hệ số t: trừ một trừ một trừ bốn bằng trừ sáu. Vậy ba s trừ sáu t trừ chín bằng không, chia ba được s trừ hai t bằng ba." },
          { html: R`<div class="step"><b class="n">8</b><span>$\overrightarrow{MN}\cdot\vec u_2=0$ với $\vec u_2=(2;-1;1)$:</span></div>$$2(-1+2s-t)-(2-s-t)+(-5+s-2t)=6s-3t-9=0\iff2s-t=3$$`,
            say: "Bước tám: MN vuông góc u hai. Nhân với hai, trừ một, một. Hằng số: trừ hai trừ hai trừ năm bằng trừ chín. Hệ số s: bốn cộng một cộng một bằng sáu. Hệ số t: trừ hai cộng một trừ hai bằng trừ ba. Vậy sáu s trừ ba t trừ chín bằng không, chia ba được hai s trừ t bằng ba." },
          { html: R`<div class="step"><b class="n">9</b><span>Giải hệ: $s=2t+3$ thế vào $2s-t=3$:</span></div>$$4t+6-t=3\Rightarrow t=-1,\qquad s=2(-1)+3=1$$`,
            say: "Bước chín: giải hệ. Từ phương trình thứ nhất, s bằng hai t cộng ba. Thế vào phương trình thứ hai: hai nhân hai t cộng ba trừ t bằng ba, tức ba t cộng sáu bằng ba, suy ra t bằng trừ một. Khi đó s bằng hai nhân trừ một cộng ba bằng một." },
          { html: R`<div class="step"><b class="n">10</b><span>Thay $t=-1$ vào $M$, $s=1$ vào $N$:</span></div>$$M(1;2;0),\quad N(3;4;-2),\quad\overrightarrow{MN}=(2;2;-2)=2(1;1;-1)$$`,
            say: "Bước mười: thay vào. M bằng một, hai, không. N bằng ba, bốn, trừ hai. Vectơ MN bằng hai, hai, trừ hai, bằng hai lần một, một, trừ một, cùng phương với tích hữu hướng ba, ba, trừ ba, đúng lý thuyết. Kiểm tra: độ dài MN bằng căn mười hai, tức hai căn ba, đúng bằng khoảng cách ở câu a." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>Đường vuông góc chung qua $M(1;2;0)$, vector chỉ phương $(1;1;-1)$:$$\Delta:\ \dfrac{x-1}{1}=\dfrac{y-2}{1}=\dfrac{z}{-1}$$</div>`,
            say: "Đáp số câu b: đường vuông góc chung đi qua M một, hai, không, với vectơ chỉ phương một, một, trừ một. Phương trình chính tắc: x trừ một chia một bằng y trừ hai chia một bằng z chia trừ một." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Xác định điểm, vector chỉ phương; tính $[\vec u_1,\vec u_2]$</td><td>0,25</td></tr><tr><td>Tích hỗn hợp $\ne0$ ⇒ chéo nhau</td><td>0,25</td></tr><tr><td>Khoảng cách $2\sqrt3$</td><td>0,25</td></tr><tr><td>Lập hệ vuông góc, tìm $t=-1$, $s=1$</td><td>0,5</td></tr><tr><td>Viết phương trình đường vuông góc chung</td><td>0,25</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Sai dấu thành phần giữa của tích hữu hướng. ② Đọc nhầm điểm: $z+3$ ứng với $z_0=-3$. ③ Quên kiểm tra $MN$ bằng khoảng cách.</div>`,
            say: "Thang điểm câu hai: điểm, vectơ chỉ phương và tích hữu hướng không phẩy hai mươi lăm; chứng minh chéo nhau không phẩy hai mươi lăm; khoảng cách không phẩy hai mươi lăm; lập hệ và tìm t, s không phẩy năm; phương trình đường vuông góc chung không phẩy hai mươi lăm. Bẫy: sai dấu thành phần giữa của tích hữu hướng, đọc nhầm điểm khi mẫu có z cộng ba." }
        ]}
      ]},

      /* ================= CÂU 3 ================= */
      { sec: "Câu 3", title: "Giải và biện luận hệ phương trình theo tham số", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 3 (2 điểm)</span>Giải và biện luận hệ phương trình sau ($m$ là tham số):$$\begin{cases}x_1-x_2+x_3+2x_4=1\\2x_1-x_2+4x_3+3x_4=4\\x_1+x_2+6x_3+mx_4=6\\x_1+x_2+7x_3+(m^2+2m-4)x_4=m+5\end{cases}$$</div>`,
            say: "Câu ba, hai điểm. Giải và biện luận hệ bốn phương trình bốn ẩn x một đến x bốn, có tham số m. Phương trình một: x một trừ x hai cộng x ba cộng hai x bốn bằng một. Phương trình hai: hai x một trừ x hai cộng bốn x ba cộng ba x bốn bằng bốn. Phương trình ba và bốn có hệ số x bốn là m và m bình cộng hai m trừ bốn, như trên màn hình." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chương 2 — mục 3.6</span>Khử Gauss trên $(A\mid b)$; so sánh $\operatorname{rank}A$ và $\operatorname{rank}(A\mid b)$:<br>• $\operatorname{rank}A=\operatorname{rank}(A\mid b)=n$ (số ẩn) ⇒ nghiệm duy nhất;<br>• bằng nhau nhưng $\lt n$ ⇒ vô số nghiệm;<br>• khác nhau ⇒ vô nghiệm.</div><div class="callout">Mẹo: khử sao cho tham số $m$ <b>dồn xuống dòng cuối</b>, chỉ chia cho $m$ ở bước cuối.</div>`,
            say: "Dạng giải và biện luận hệ có tham số, mục ba chấm sáu. Khử Gauss trên ma trận bổ sung rồi so sánh hạng. Hai hạng bằng nhau và bằng số ẩn: nghiệm duy nhất; bằng nhau nhưng nhỏ hơn số ẩn: vô số nghiệm; khác nhau: vô nghiệm. Mẹo: dồn tham số m xuống dòng cuối, đừng chọn m làm trụ." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước</span>Lập ma trận bổ sung và khử Gauss đến dạng bậc thang; xem dòng cuối.</div>`,
            say: "Em hãy dừng lại, lập ma trận bổ sung và khử Gauss đến dạng bậc thang. Chỉ cần đến khi thấy dòng cuối chứa m. Sau đó tự biện luận. Thầy cho em hai phút rưỡi.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận bổ sung $(A\mid b)$:</span></div>$$\left(\begin{array}{cccc|c}1&-1&1&2&1\\2&-1&4&3&4\\1&1&6&m&6\\1&1&7&m^2+2m-4&m+5\end{array}\right)$$`,
            say: "Bước một: viết ma trận bổ sung. Bốn dòng, bốn cột hệ số, một cột vế phải. Dòng một: một, trừ một, một, hai, bằng một. Dòng hai: hai, trừ một, bốn, ba, bằng bốn. Dòng ba: một, một, sáu, m, bằng sáu. Dòng bốn: một, một, bảy, m bình cộng hai m trừ bốn, bằng m cộng năm." },
          { html: R`<div class="step"><b class="n">2</b><span>Khử cột 1, dùng $D_1$ làm trụ. $D_2-2D_1$:</span></div>$$D_2:\ (2\ -1\ 4\ 3\mid4)-2(1\ -1\ 1\ 2\mid1)=(0\ \ 1\ \ 2\ -1\mid2)$$`,
            say: "Bước hai: khử cột một, dùng dòng một làm trụ vì phần tử đầu bằng một, rất thuận tiện. Dòng hai trừ hai lần dòng một: hai trừ hai bằng không; trừ một trừ hai nhân trừ một bằng một; bốn trừ hai bằng hai; ba trừ bốn bằng trừ một; vế phải bốn trừ hai bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3-D_1$:</span></div>$$(1\ 1\ 6\ m\mid6)-(1\ -1\ 1\ 2\mid1)=(0\ \ 2\ \ 5\ \ m-2\mid5)$$`,
            say: "Bước ba: dòng ba trừ dòng một. Một trừ một bằng không; một trừ trừ một bằng hai; sáu trừ một bằng năm; m trừ hai; vế phải sáu trừ một bằng năm." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_4-D_1$:</span></div>$$(1\ 1\ 7\ m^2+2m-4\mid m+5)-(1\ -1\ 1\ 2\mid1)=(0\ \ 2\ \ 6\ \ m^2+2m-6\mid m+4)$$`,
            say: "Bước bốn: dòng bốn trừ dòng một. Cột một bằng không; cột hai bằng hai; cột ba bảy trừ một bằng sáu; cột bốn m bình cộng hai m trừ bốn trừ hai bằng m bình cộng hai m trừ sáu; vế phải m cộng năm trừ một bằng m cộng bốn." },
          { html: R`<div class="step"><b class="n">·</b><span>Sau khi khử cột 1:</span></div>$$\left(\begin{array}{cccc|c}1&-1&1&2&1\\0&1&2&-1&2\\0&2&5&m-2&5\\0&2&6&m^2+2m-6&m+4\end{array}\right)$$`,
            say: "Ta có ma trận sau khi khử cột một. Cột một chỉ còn một ở trên cùng. Bây giờ chuyển sang cột hai, trụ là phần tử một ở dòng hai." },
          { html: R`<div class="step"><b class="n">5</b><span>Khử cột 2, trụ ở $D_2$. $D_3-2D_2$:</span></div>$$(0\ 2\ 5\ m-2\mid5)-2(0\ 1\ 2\ -1\mid2)=(0\ 0\ \ 1\ \ m\mid1)$$`,
            say: "Bước năm: khử cột hai. Dòng ba trừ hai lần dòng hai. Hai trừ hai bằng không; năm trừ bốn bằng một; m trừ hai cộng hai bằng m; vế phải năm trừ bốn bằng một. Ta được dòng không, không, một, m, bằng một." },
          { html: R`<div class="step"><b class="n">6</b><span>$D_4-2D_2$:</span></div>$$(0\ 2\ 6\ m^2+2m-6\mid m+4)-2(0\ 1\ 2\ -1\mid2)=(0\ 0\ \ 2\ \ m^2+2m-4\mid m)$$`,
            say: "Bước sáu: dòng bốn trừ hai lần dòng hai. Sáu trừ bốn bằng hai; m bình cộng hai m trừ sáu cộng hai bằng m bình cộng hai m trừ bốn; vế phải m cộng bốn trừ bốn bằng m." },
          { html: R`<div class="step"><b class="n">7</b><span>Khử cột 3, trụ ở $D_3$. $D_4-2D_3$:</span></div>$$(0\ 0\ 2\ m^2+2m-4\mid m)-2(0\ 0\ 1\ m\mid1)=(0\ 0\ 0\ \ m^2-4\mid m-2)$$`,
            say: "Bước bảy: khử cột ba, dòng bốn trừ hai lần dòng ba. Hai trừ hai bằng không; m bình cộng hai m trừ bốn trừ hai m bằng m bình trừ bốn; vế phải m trừ hai. Đây chính là dòng chứa tham số mà ta dồn xuống cuối." },
          { html: R`<div class="box sum"><span class="lbl">Hệ bậc thang</span>$$\begin{cases}x_1-x_2+x_3+2x_4=1\\x_2+2x_3-x_4=2\\x_3+mx_4=1\\(m-2)(m+2)\,x_4=m-2\end{cases}$$</div>`,
            say: "Hệ tương đương dạng bậc thang. Phương trình cuối: m bình trừ bốn nhân x bốn bằng m trừ hai. Em phân tích m bình trừ bốn thành m trừ hai nhân m cộng hai. Mọi biện luận sẽ dựa vào phương trình cuối này, vì hệ số của x bốn có thể bằng không." },
          { html: R`<div class="step"><b class="n">8</b><span>$m\neq\pm2$: $\operatorname{rank}A=\operatorname{rank}(A\mid b)=4$ ⇒ nghiệm duy nhất. Giải ngược từ dưới lên:</span></div>$$x_4=\dfrac{m-2}{(m-2)(m+2)}=\dfrac1{m+2}$$$$x_3=1-mx_4=\dfrac{m+2-m}{m+2}=\dfrac2{m+2}$$`,
            say: "Bước tám: m khác cộng trừ hai thì chia được, hạng bằng bốn, nghiệm duy nhất. Giải ngược từ dưới lên. x bốn bằng m trừ hai chia m trừ hai nhân m cộng hai, bằng một chia m cộng hai. x ba bằng một trừ m x bốn, quy đồng được hai chia m cộng hai." },
          { html: R`<div class="step"><b class="n">9</b><span>$x_2=2-2x_3+x_4=2-\dfrac4{m+2}+\dfrac1{m+2}=\dfrac{2m+1}{m+2}$.</span></div>$$x_1=1+x_2-x_3-2x_4=\dfrac{(m+2)+(2m+1)-2-2}{m+2}=\dfrac{3m-1}{m+2}$$`,
            say: "Bước chín: x hai bằng hai trừ hai x ba cộng x bốn, tức hai trừ bốn trên m cộng hai, cộng một trên m cộng hai, bằng hai m cộng một trên m cộng hai. Rồi x một bằng một cộng x hai trừ x ba trừ hai x bốn; quy đồng, tử số bằng m cộng hai, cộng hai m cộng một, trừ bốn, bằng ba m trừ một." },
          { html: R`<div class="step"><b class="n">10</b><span>$m=-2$: dòng cuối là $0\cdot x_4=-4$ (vì $m-2=-4$).</span></div><div class="box bad"><span class="lbl">Vô nghiệm</span>$\operatorname{rank}A=3\neq\operatorname{rank}(A\mid b)=4$ ⇒ hệ <b>vô nghiệm</b>.</div>`,
            say: "Bước mười: m bằng trừ hai. Khi đó m bình trừ bốn bằng không, còn vế phải m trừ hai bằng trừ bốn. Dòng cuối là không nhân x bốn bằng trừ bốn, một mâu thuẫn. Hạng của ma trận hệ số bằng ba, nhỏ hơn hạng của ma trận bổ sung bằng bốn, nên hệ vô nghiệm." },
          { html: R`<div class="step"><b class="n">11</b><span>$m=2$: dòng cuối là $0=0$ ⇒ bỏ đi. $\operatorname{rank}A=\operatorname{rank}(A\mid b)=3\lt4$ ⇒ vô số nghiệm, một ẩn tự do $x_4=t$.</span></div>$$x_3=1-2t$$`,
            say: "Bước mười một: m bằng hai. Dòng cuối là không bằng không, bỏ đi. Còn ba phương trình cho bốn ẩn, hai hạng cùng bằng ba, nhỏ hơn số ẩn, nên vô số nghiệm với một ẩn tự do. Đặt x bốn bằng t. Từ phương trình ba, x ba bằng một trừ m x bốn, với m bằng hai, bằng một trừ hai t." },
          { html: R`<div class="step"><b class="n">12</b><span>$x_2=2-2x_3+x_4=2-2(1-2t)+t=5t$</span></div>$$x_1=1+x_2-x_3-2x_4=1+5t-(1-2t)-2t=5t$$`,
            say: "Bước mười hai: x hai bằng hai trừ hai x ba cộng x bốn, thay vào bằng hai trừ hai nhân một trừ hai t, cộng t, bằng năm t. x một bằng một cộng x hai trừ x ba trừ hai x bốn, bằng một cộng năm t trừ một cộng hai t trừ hai t, bằng năm t." },
          { html: R`<div class="step"><b class="n">13</b><span>Thử lại ($m=2$: phương trình 4 là $x_1+x_2+7x_3+4x_4=7$):</span></div>$$5t+5t+7(1-2t)+4t=10t+7-14t+4t=7\ ✓$$`,
            say: "Bước cuối: thử lại với m bằng hai trên phương trình thứ tư, lúc này hệ số x bốn là bốn và vế phải là bảy. Thế vào: năm t cộng năm t cộng bảy nhân một trừ hai t cộng bốn t, bằng bảy. Các số hạng chứa t triệt tiêu, đúng bằng bảy." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>• $m\neq\pm2$: nghiệm duy nhất $\left(\dfrac{3m-1}{m+2};\ \dfrac{2m+1}{m+2};\ \dfrac{2}{m+2};\ \dfrac{1}{m+2}\right)$.<br>• $m=-2$: vô nghiệm.<br>• $m=2$: vô số nghiệm $(5t;\ 5t;\ 1-2t;\ t)$, $t\in\mathbb R$.</div>`,
            say: "Tóm lại. M khác cộng trừ hai: nghiệm duy nhất như trên màn hình. M bằng trừ hai: vô nghiệm. M bằng hai: vô số nghiệm năm t, năm t, một trừ hai t, t, với t thực tùy ý." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Khử Gauss đúng, dòng cuối $(m^2-4)x_4=m-2$</td><td>0,75</td></tr><tr><td>$m\ne\pm2$: nghiệm duy nhất đúng</td><td>0,5</td></tr><tr><td>$m=-2$: vô nghiệm (lập luận hạng)</td><td>0,25</td></tr><tr><td>$m=2$: nghiệm tổng quát đúng</td><td>0,5</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Chia hai vế cho $m-2$ khi chưa xét $m=2$. ② Quên một trường hợp ($m=2$ hoặc $m=-2$). ③ Sai số học ở cột vế phải; nên thử lại một phương trình.</div>`,
            say: "Thang điểm câu ba: khử Gauss đúng đến dòng cuối không phẩy bảy mươi lăm; nghiệm duy nhất không phẩy năm; vô nghiệm không phẩy hai mươi lăm; vô số nghiệm không phẩy năm. Bẫy lớn nhất: chia hai vế cho m trừ hai trước khi xét m bằng hai. Hãy luôn tách trường hợp trước khi chia." }
        ]}
      ]},

      /* ================= CÂU 4 ================= */
      { sec: "Câu 4", title: "Chứng minh cơ sở – tọa độ của vector theo cơ sở", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 4 (2 điểm)</span>Trong $\mathbb R^4$ cho tập: $B=\{(1,0,1,1);\ (-1,2,3,1);\ (-1,1,3,0);\ (1,2,-1,1)\}$.<br>a) Chứng minh rằng $B$ là cơ sở của $\mathbb R^4$.<br>b) Tìm tọa độ của vector $x=(3,3,1,4)$ trong cơ sở trên.</div>`,
            say: "Câu bốn, hai điểm. Trong không gian R bốn cho tập B gồm bốn vectơ: một, không, một, một; trừ một, hai, ba, một; trừ một, một, ba, không; và một, hai, trừ một, một. Câu a: chứng minh B là cơ sở của R bốn. Câu b: tìm tọa độ của vectơ x bằng ba, ba, một, bốn trong cơ sở B." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chương 3 — mục 2.4, 2.6</span>$\dim\mathbb R^4=4$. Trong không gian $n$ chiều, <b>$n$ vector độc lập tuyến tính</b> là một cơ sở (Mệnh đề 2.4). ĐLTT ⇔ hạng của hệ bằng số vector; hạng tính bằng khử Gauss.</div><div class="callout">Tọa độ của $x$: các hệ số $\alpha,\beta,\gamma,\delta$ trong $x=\alpha b_1+\beta b_2+\gamma b_3+\delta b_4$ ⇒ giải một hệ phương trình.</div>`,
            say: "Dạng chương ba. R bốn có số chiều bốn, B có đúng bốn vectơ, nên chỉ cần chứng minh độc lập tuyến tính theo mệnh đề hai chấm bốn. Độc lập tuyến tính nghĩa là hạng bằng số vectơ, tính bằng khử Gauss. Tọa độ của x là các hệ số khi viết x thành tổ hợp tuyến tính của cơ sở." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu a — tự làm trước</span>Xếp 4 vector thành 4 dòng, khử Gauss, đếm số dòng khác 0.</div>`,
            say: "Em hãy dừng lại làm câu a: xếp bốn vectơ thành bốn dòng của một ma trận, khử Gauss, đếm số dòng khác không. Làm xong bấm Tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Xếp các vector thành dòng:</span></div>$$\begin{pmatrix}1&0&1&1\\-1&2&3&1\\-1&1&3&0\\1&2&-1&1\end{pmatrix}$$`,
            say: "Bước một: xếp bốn vectơ thành bốn dòng. Em có thể xếp thành cột, kết quả hạng không đổi, nhưng xếp dòng thì tiện thao tác." },
          { html: R`<div class="step"><b class="n">2</b><span>Dùng $D_1$ làm trụ: $D_2+D_1$, $D_3+D_1$, $D_4-D_1$:</span></div>$$\begin{pmatrix}1&0&1&1\\0&2&4&2\\0&1&4&1\\0&2&-2&0\end{pmatrix}$$`,
            say: "Bước hai: khử cột một bằng dòng một. Dòng hai cộng dòng một được không, hai, bốn, hai. Dòng ba cộng dòng một được không, một, bốn, một. Dòng bốn trừ dòng một được không, hai, trừ hai, không." },
          { html: R`<div class="step"><b class="n">3</b><span>Đổi chỗ $D_2\leftrightarrow D_3$ để có trụ bằng $1$:</span></div>$$\begin{pmatrix}1&0&1&1\\0&1&4&1\\0&2&4&2\\0&2&-2&0\end{pmatrix}$$`,
            say: "Bước ba: đổi chỗ dòng hai và dòng ba để trụ ở cột hai bằng một, tính cho dễ. Đổi chỗ hai dòng chỉ đổi dấu định thức, không ảnh hưởng đến hạng." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3-2D_2$ và $D_4-2D_2$:</span></div>$$\begin{pmatrix}1&0&1&1\\0&1&4&1\\0&0&-4&0\\0&0&-10&-2\end{pmatrix}$$`,
            say: "Bước bốn: khử cột hai. Dòng ba trừ hai lần dòng hai: không, không, bốn trừ tám bằng trừ bốn, hai trừ hai bằng không. Dòng bốn trừ hai lần dòng hai: không, không, trừ hai trừ tám bằng trừ mười, không trừ hai bằng trừ hai." },
          { html: R`<div class="step"><b class="n">5</b><span>$D_4-\frac52D_3$: dòng cuối thành $(0\ 0\ 0\ -2)$.</span></div>$$\begin{pmatrix}1&0&1&1\\0&1&4&1\\0&0&-4&0\\0&0&0&-2\end{pmatrix}$$`,
            say: "Bước năm: khử cột ba. Dòng bốn trừ năm phần hai lần dòng ba. Trừ mười trừ năm phần hai nhân trừ bốn bằng trừ mười cộng mười bằng không, và phần tử cuối vẫn là trừ hai. Ta được ma trận tam giác trên với bốn phần tử trên đường chéo đều khác không: một, một, trừ bốn, trừ hai." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận a)</span>4 dòng khác 0 ⇒ hạng $=4$ ⇒ 4 vector <b>ĐLTT</b> (biến đổi sơ cấp dòng không đổi hạng — mục 2.6). Vì $4=\dim\mathbb R^4$ nên $B$ là cơ sở (Mệnh đề 2.4).</div>`,
            say: "Kết luận câu a: có bốn dòng khác không, hạng bằng bốn, nên bốn vectơ độc lập tuyến tính, vì biến đổi sơ cấp dòng không làm đổi hạng. Mà số vectơ bằng số chiều của R bốn, theo mệnh đề hai chấm bốn, B là một cơ sở. Em nhớ ghi rõ cả hai lý do này vào bài thi: đủ bốn vectơ, và độc lập tuyến tính." },
          { html: R`<div class="box q"><span class="lbl">Câu b — tự làm trước</span>Lập hệ $x=\alpha b_1+\beta b_2+\gamma b_3+\delta b_4$ và giải.</div>`,
            say: "Câu b. Em thử tự lập hệ bốn phương trình bốn ẩn alpha, beta, gamma, delta rồi giải. Gợi ý: lấy phương trình bốn trừ phương trình một, nhiều ẩn sẽ triệt tiêu.", wait: 30 },
          { html: R`<div class="step"><b class="n">6</b><span>So sánh từng tọa độ của $x=\alpha b_1+\beta b_2+\gamma b_3+\delta b_4$:</span></div>$$\begin{cases}\alpha-\beta-\gamma+\delta=3&(1)\\2\beta+\gamma+2\delta=3&(2)\\\alpha+3\beta+3\gamma-\delta=1&(3)\\\alpha+\beta+\delta=4&(4)\end{cases}$$`,
            say: "Bước sáu: so sánh từng tọa độ. Tọa độ thứ nhất: alpha trừ beta trừ gamma cộng delta bằng ba. Tọa độ thứ hai: hai beta cộng gamma cộng hai delta bằng ba. Tọa độ thứ ba: alpha cộng ba beta cộng ba gamma trừ delta bằng một. Tọa độ thứ tư: alpha cộng beta cộng delta bằng bốn, vì vectơ thứ ba có tọa độ thứ tư bằng không." },
          { html: R`<div class="step"><b class="n">7</b><span>$(4)-(1)$: $2\beta+\gamma=1$. Đối chiếu với $(2)$: $1+2\delta=3$ ⇒ $\delta=1$.</span></div>`,
            say: "Bước bảy: lấy phương trình bốn trừ phương trình một. Alpha triệt tiêu, delta triệt tiêu, còn hai beta cộng gamma bằng một. Thế vào phương trình hai: hai beta cộng gamma cộng hai delta bằng ba, tức một cộng hai delta bằng ba, suy ra delta bằng một." },
          { html: R`<div class="step"><b class="n">8</b><span>$(3)-(1)$: $4\beta+4\gamma-2\delta=-2$. Với $\delta=1$: $4\beta+4\gamma=0\Rightarrow\gamma=-\beta$.</span></div>$$2\beta+\gamma=1\Rightarrow2\beta-\beta=1\Rightarrow\beta=1,\ \gamma=-1$$`,
            say: "Bước tám: lấy phương trình ba trừ phương trình một: bốn beta cộng bốn gamma trừ hai delta bằng trừ hai. Với delta bằng một, bốn beta cộng bốn gamma bằng không, nên gamma bằng trừ beta. Thế vào hai beta cộng gamma bằng một, được beta bằng một, gamma bằng trừ một." },
          { html: R`<div class="step"><b class="n">9</b><span>Từ $(4)$: $\alpha=4-\beta-\delta=4-1-1=2$.</span></div><div class="step"><b class="n">10</b><span>Thử lại:</span></div>$$2(1,0,1,1)+(-1,2,3,1)-(-1,1,3,0)+(1,2,-1,1)=(3,3,1,4)\ ✓$$`,
            say: "Bước chín: từ phương trình bốn, alpha bằng bốn trừ beta trừ delta bằng hai. Bước mười: thử lại, bốn tọa độ của hai b một cộng b hai trừ b ba cộng b bốn lần lượt là ba, ba, một, bốn, đúng bằng x." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>a) $B$ là cơ sở của $\mathbb R^4$.<br>b) $[x]_B=(2;\ 1;\ -1;\ 1)$.</div>`,
            say: "Đáp số: câu a, B là cơ sở của R bốn. Câu b, tọa độ của x trong cơ sở B là hai, một, trừ một, một." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Lập luận: đủ 4 vector, cần chứng minh ĐLTT</td><td>0,25</td></tr><tr><td>Khử Gauss đúng, hạng $4$ ⇒ ĐLTT ⇒ cơ sở</td><td>0,75</td></tr><tr><td>Lập đúng hệ tìm tọa độ</td><td>0,25</td></tr><tr><td>Giải đúng $(2,1,-1,1)$ và thử lại</td><td>0,75</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Chỉ nói “hạng 4” mà không nêu số vector bằng $\dim\mathbb R^4$. ② Sai ma trận hệ số khi viết hệ tìm tọa độ (nhầm dòng với cột). ③ Không thử lại.</div>`,
            say: "Thang điểm câu bốn: lập luận đủ bốn vectơ không phẩy hai mươi lăm; khử Gauss và kết luận cơ sở không phẩy bảy mươi lăm; lập đúng hệ tọa độ không phẩy hai mươi lăm; giải đúng và thử lại không phẩy bảy mươi lăm. Bẫy: quên nêu số vectơ bằng số chiều, nhầm dòng với cột, không thử lại." }
        ]}
      ]},

      /* ================= CÂU 5 ================= */
      { sec: "Câu 5", title: "Im f, Ker f, định lý số chiều, tổng trực tiếp", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 5 (2 điểm)</span>Cho $f:\mathbb R^4\to\mathbb R^4$ là ánh xạ tuyến tính xác định bởi:$$f(x_1,x_2,x_3,x_4)=(x_1+2x_2+x_3-x_4;\ x_1+x_2-x_3+2x_4;\ x_2+2x_3-3x_4;\ 3x_1+4x_2-x_3+3x_4).$$a) Tìm $\operatorname{Im}f$ và $\operatorname{Ker}f$.<br>b) Tính $\dim\operatorname{Ker}f$, $\dim\operatorname{Im}f$ và chứng minh rằng $\mathbb R^4=\operatorname{Im}f\oplus\operatorname{Ker}f$.</div>`,
            say: "Câu năm, hai điểm. Cho ánh xạ tuyến tính f từ R bốn vào R bốn, cho bởi bốn thành phần như trên màn hình. Thành phần đầu: x một cộng hai x hai cộng x ba trừ x bốn. Thành phần thứ hai: x một cộng x hai trừ x ba cộng hai x bốn. Câu a: tìm ảnh và nhân của f. Câu b: tính số chiều của hai không gian đó và chứng minh R bốn là tổng trực tiếp của ảnh và nhân." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chương 4 — mục 1.3, 2.4</span>• $\operatorname{Im}f=L\big(f(e_1),\dots,f(e_4)\big)$ = không gian sinh bởi các <b>cột</b> của ma trận $A$.<br>• $\operatorname{Ker}f=\{x:AX=0\}$.<br>• Định lý số chiều: $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim\mathbb R^4=4$.</div><div class="callout">Tổng trực tiếp $V=U\oplus W$ ⇔ $U+W=V$ và $U\cap W=\{0\}$ ⇔ ghép cơ sở của $U$ và $W$ ra cơ sở của $V$.</div>`,
            say: "Dạng chương bốn. Ảnh của f là không gian sinh bởi các cột của ma trận A, nhân của f là nghiệm của hệ A X bằng không, và số chiều của nhân cộng số chiều của ảnh bằng bốn. Tổng trực tiếp cần tổng bằng toàn bộ không gian và giao chỉ có vectơ không; ta sẽ ghép cơ sở của hai không gian rồi kiểm tra." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Im f</span>Viết $f(e_1),\dots,f(e_4)$, xếp thành dòng, khử Gauss.</div>`,
            say: "Em dừng lại làm phần ảnh của f: viết ảnh bốn vectơ cơ sở chính tắc, xếp thành dòng, khử Gauss để tìm cơ sở của ảnh. Bấm Tiếp khi xong.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận $A$ của $f$ (mỗi hàng là hệ số của một thành phần):</span></div>$$A=\begin{pmatrix}1&2&1&-1\\1&1&-1&2\\0&1&2&-3\\3&4&-1&3\end{pmatrix}$$`,
            say: "Bước một: lập ma trận A. Mỗi dòng của A là hệ số của một thành phần của f. Dòng một: một, hai, một, trừ một. Dòng hai: một, một, trừ một, hai. Dòng ba: không, một, hai, trừ ba. Dòng bốn: ba, bốn, trừ một, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Ảnh của vector cơ sở là các <b>cột</b> của $A$:</span></div>$$f(e_1)=(1,1,0,3),\ f(e_2)=(2,1,1,4)$$$$f(e_3)=(1,-1,2,-1),\ f(e_4)=(-1,2,-3,3)$$`,
            say: "Bước hai: ảnh của e một là cột một của A, tức một, một, không, ba. Ảnh của e hai là cột hai: hai, một, một, bốn. Ảnh của e ba: một, trừ một, hai, trừ một. Ảnh của e bốn: trừ một, hai, trừ ba, ba. Ảnh của f là không gian sinh bởi bốn vectơ này, theo mục một chấm ba." },
          { html: R`<div class="step"><b class="n">3</b><span>Khử Gauss, trụ là $f(e_1)$. $D_2-2D_1$:</span></div>$$(2,1,1,4)-2(1,1,0,3)=(0,-1,1,-2)$$`,
            say: "Bước ba: dùng f của e một làm trụ. Dòng hai trừ hai lần dòng một: hai trừ hai bằng không, một trừ hai bằng trừ một, một trừ không bằng một, bốn trừ sáu bằng trừ hai. Được không, trừ một, một, trừ hai." },
          { html: R`<div class="step"><b class="n">4</b><span>$D_3-D_1$ và $D_4+D_1$:</span></div>$$(1,-1,2,-1)-(1,1,0,3)=(0,-2,2,-4)=2(0,-1,1,-2)$$$$(-1,2,-3,3)+(1,1,0,3)=(0,3,-3,6)=-3(0,-1,1,-2)$$`,
            say: "Bước bốn: dòng ba trừ dòng một được không, trừ hai, hai, trừ bốn, chính là hai lần vectơ không, trừ một, một, trừ hai. Dòng bốn cộng dòng một được không, ba, trừ ba, sáu, bằng trừ ba lần vectơ đó. Cả hai đều tỉ lệ với dòng hai mới, nên khử tiếp sẽ ra dòng không." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Im f</span>Còn đúng 2 dòng khác 0 ⇒ $\operatorname{Im}f=L\big((1,1,0,3),(0,1,-1,2)\big)$, $\dim\operatorname{Im}f=2$.</div><div class="callout">Mô tả bằng phương trình: $y_3=y_1-y_2$ và $y_4=y_1+2y_2$.</div>`,
            say: "Kết luận: còn hai dòng khác không, ảnh của f có cơ sở là một, một, không, ba và không, một, trừ một, hai, số chiều bằng hai. Ta đã đổi dấu một vectơ, không ảnh hưởng không gian sinh. Mô tả bằng phương trình: y ba bằng y một trừ y hai, y bốn bằng y một cộng hai y hai." },
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Ker f</span>Giải hệ $AX=0$: khử Gauss, tìm ẩn tự do.</div>`,
            say: "Phần nhân của f. Em thử tự giải hệ thuần nhất A X bằng không, chỉ ra các ẩn tự do và tìm cơ sở của nghiệm.", wait: 30 },
          { html: R`<div class="step"><b class="n">5</b><span>$AX=0$:</span></div>$$\begin{cases}x_1+2x_2+x_3-x_4=0\\x_1+x_2-x_3+2x_4=0\\x_2+2x_3-3x_4=0\\3x_1+4x_2-x_3+3x_4=0\end{cases}$$`,
            say: "Bước năm: x thuộc nhân của f khi và chỉ khi A X bằng không. Đó chính là bốn phương trình, mỗi thành phần của f bằng không." },
          { html: R`<div class="step"><b class="n">6</b><span>$D_2-D_1$: $-x_2-2x_3+3x_4=0$ (chính là $-D_3$).</span></div><div class="step"><b class="n">7</b><span>$D_4-3D_1$: $-2x_2-4x_3+6x_4=0$ (là $-2D_3$).</span></div>`,
            say: "Bước sáu: phương trình hai trừ phương trình một cho trừ x hai trừ hai x ba cộng ba x bốn bằng không, đúng là trừ một lần phương trình ba. Bước bảy: phương trình bốn trừ ba lần phương trình một cho trừ hai lần phương trình ba. Vậy hai phương trình thừa, hệ còn hai phương trình độc lập." },
          { html: R`<div class="step"><b class="n">8</b><span>Hai ẩn tự do $x_3,x_4$:</span></div>$$x_2=-2x_3+3x_4$$$$x_1=-2x_2-x_3+x_4=3x_3-5x_4$$`,
            say: "Bước tám: còn hai phương trình, bốn ẩn, nên x ba và x bốn là ẩn tự do. x hai bằng trừ hai x ba cộng ba x bốn. x một bằng trừ hai x hai trừ x ba cộng x bốn, thế vào được ba x ba trừ năm x bốn." },
          { html: R`<div class="step"><b class="n">9</b><span>Tách theo ẩn tự do:</span></div>$$(x_1,x_2,x_3,x_4)=x_3(3,-2,1,0)+x_4(-5,3,0,1)$$<div class="box ok">$\operatorname{Ker}f=L\big((3,-2,1,0),\,(-5,3,0,1)\big)$, ĐLTT nhờ hai tọa độ cuối ⇒ cơ sở.</div>`,
            say: "Bước chín: tách theo ẩn tự do. Hệ số của x ba là vectơ ba, trừ hai, một, không. Hệ số của x bốn là trừ năm, ba, không, một. Hai vectơ này độc lập tuyến tính vì nhìn hai tọa độ cuối, một vectơ là một, không và vectơ kia là không, một. Vậy đây là cơ sở của nhân, số chiều bằng hai." },
          { html: R`<div class="box q"><span class="lbl">Câu b — tự làm trước</span>Kiểm tra định lý số chiều. Rồi: ghép 4 vector của cơ sở $\operatorname{Im}f$ và $\operatorname{Ker}f$ — có là cơ sở của $\mathbb R^4$ không?</div>`,
            say: "Câu b. Số chiều đã có rồi: hai và hai. Em thử nghĩ cách chứng minh tổng trực tiếp: ghép bốn vectơ của hai cơ sở, rồi kiểm tra chúng có độc lập tuyến tính không bằng khử Gauss." },
          { html: R`<div class="step"><b class="n">10</b><span>$\dim\operatorname{Ker}f=2$, $\dim\operatorname{Im}f=2$, và $2+2=4=\dim\mathbb R^4$ ✓ (định lý số chiều).</span></div>`,
            say: "Bước mười: số chiều của nhân bằng hai, số chiều của ảnh bằng hai, tổng bằng bốn, đúng bằng số chiều của R bốn, khớp với định lý số chiều. Đây là phép kiểm tra tốt cho các kết quả ở câu a." },
          { html: R`<div class="step"><b class="n">11</b><span>Xếp $u_1,u_2,v_1,v_2$ thành dòng, khử Gauss:</span></div>$$\begin{pmatrix}1&1&0&3\\0&1&-1&2\\3&-2&1&0\\-5&3&0&1\end{pmatrix}\to\begin{pmatrix}1&1&0&3\\0&1&-1&2\\0&-5&1&-9\\0&8&0&16\end{pmatrix}$$`,
            say: "Bước mười một: lấy bốn vectơ u một, u hai của ảnh và v một, v hai của nhân, xếp thành dòng. Khử cột một: dòng ba trừ ba lần dòng một được không, trừ năm, một, trừ chín. Dòng bốn cộng năm lần dòng một được không, tám, không, mười sáu." },
          { html: R`<div class="step"><b class="n">12</b><span>Khử cột 2: $D_3+5D_2$, $D_4-8D_2$:</span></div>$$\begin{pmatrix}1&1&0&3\\0&1&-1&2\\0&0&-4&1\\0&0&8&0\end{pmatrix}\to\begin{pmatrix}1&1&0&3\\0&1&-1&2\\0&0&-4&1\\0&0&0&2\end{pmatrix}$$`,
            say: "Bước mười hai: khử cột hai. Dòng ba cộng năm lần dòng hai được không, không, trừ bốn, một. Dòng bốn trừ tám lần dòng hai được không, không, tám, không; rồi cộng hai lần dòng ba được không, không, không, hai. Đường chéo một, một, trừ bốn, hai đều khác không, định thức khác không, giá trị tuyệt đối bằng tám." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận</span>4 vector ĐLTT ⇒ là cơ sở của $\mathbb R^4$ ⇒ $\mathbb R^4=\operatorname{Im}f+\operatorname{Ker}f$. Vì $\dim\operatorname{Im}f+\dim\operatorname{Ker}f=4$ nên giao chỉ có $\{0\}$ (công thức $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$).</div>`,
            say: "Kết luận. Bốn vectơ độc lập tuyến tính nên chúng là cơ sở của R bốn, suy ra R bốn bằng tổng của ảnh và nhân. Dùng công thức số chiều của tổng: bốn bằng hai cộng hai trừ số chiều của giao, nên số chiều của giao bằng không, giao chỉ có vectơ không. Vậy R bốn là tổng trực tiếp của ảnh f và nhân f." },
          { html: R`<div class="box warn"><span class="lbl">⚠️ Bẫy</span>Định lý số chiều <b>không</b> tự cho $V=\operatorname{Im}f\oplus\operatorname{Ker}f$. Ví dụ $f(x,y)=(y,0)$ có $\operatorname{Im}f=\operatorname{Ker}f=L(e_1)$.</div>`,
            say: "Một bẫy quan trọng: tổng số chiều bằng bốn chưa đủ để kết luận tổng trực tiếp. Ví dụ f của x, y bằng y, không có ảnh và nhân trùng nhau, cùng là đường thẳng sinh bởi e một. Phải kiểm tra giao bằng không, hoặc ghép cơ sở như ta đã làm." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Tìm đúng cơ sở $\operatorname{Im}f$</td><td>0,5</td></tr><tr><td>Tìm đúng cơ sở $\operatorname{Ker}f$</td><td>0,5</td></tr><tr><td>Số chiều + định lý số chiều</td><td>0,25</td></tr><tr><td>Chứng minh giao $=\{0\}$ (hoặc ghép cơ sở) ⇒ tổng trực tiếp</td><td>0,75</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Nhầm cột/dòng khi tìm $\operatorname{Im}f$ (ảnh sinh bởi <b>cột</b> của $A$). ② Cho rằng định lý số chiều đủ để có tổng trực tiếp.</div>`,
            say: "Thang điểm câu năm: cơ sở của ảnh không phẩy năm, cơ sở của nhân không phẩy năm, số chiều không phẩy hai mươi lăm, chứng minh tổng trực tiếp không phẩy bảy mươi lăm. Bẫy: nhầm cột với dòng khi tìm ảnh, và cho rằng tổng số chiều bằng bốn là đủ." }
        ]}
      ]},

      /* ================= CÂU 6 ================= */
      { sec: "Câu 6", title: "Định thức cấp n ba đường chéo — công thức truy hồi", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 6 (1 điểm)</span>Hãy tính định thức cấp $n$:$$D_n=\begin{vmatrix}x+3&3&0&\cdots&0&0\\x&x+3&3&\cdots&0&0\\0&x&x+3&\cdots&0&0\\\vdots&\vdots&\vdots&\ddots&\vdots&\vdots\\0&0&0&\cdots&x+3&3\\0&0&0&\cdots&x&x+3\end{vmatrix}_n,\quad x\in\mathbb R.$$</div>`,
            say: "Câu sáu, một điểm. Tính định thức cấp n, mà đường chéo chính gồm toàn x cộng ba, đường chéo ngay phía trên gồm toàn số ba, đường chéo ngay phía dưới gồm toàn x, các vị trí còn lại bằng không. Đây là ma trận ba đường chéo, và x là số thực." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chương 5 — mục 3.2</span>Khai triển định thức theo một dòng (hoặc cột): $\det A=\sum_ja_{ij}(-1)^{i+j}\det A_{ij}$.</div><div class="callout">Ma trận <b>ba đường chéo</b> ⇒ khai triển theo dòng 1 ⇒ <b>công thức truy hồi</b> $D_n=(x+3)D_{n-1}-3x\,D_{n-2}$. Phương trình đặc trưng $r^2-(x+3)r+3x=0$ có nghiệm $r=x$, $r=3$.</div>`,
            say: "Dạng chương năm: định thức cấp n tổng quát, ta dùng công thức truy hồi. Khai triển theo dòng một, mục ba chấm hai, được D n bằng x cộng ba nhân D n trừ một, trừ ba x nhân D n trừ hai. Phương trình đặc trưng có hai nghiệm x và ba, gợi ý tách thành hai cấp số nhân." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước</span>Khai triển theo dòng 1 để tìm công thức truy hồi; tính $D_1$, $D_2$.</div>`,
            say: "Em hãy dừng lại và thử khai triển theo dòng một để tìm công thức truy hồi cho D n, tính thêm D một và D hai. Bấm Tiếp khi xong.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Khai triển theo dòng 1: chỉ có hai phần tử khác 0.</span></div>$$D_n=(x+3)\,D_{n-1}-3\cdot\det M_{12}$$`,
            say: "Bước một: dòng một chỉ có hai phần tử khác không là x cộng ba ở cột một và ba ở cột hai. Phần tử x cộng ba, bỏ dòng một cột một, còn lại đúng định thức cùng dạng cấp n trừ một, tức D n trừ một. Phần tử ba ở vị trí một hai mang dấu trừ, nhân với định thức con M một hai là ma trận bỏ dòng một và cột hai." },
          { html: R`<div class="step"><b class="n">2</b><span>Cột đầu của $M_{12}$ là $(x,0,\dots,0)^T$. Khai triển tiếp theo cột này:</span></div>$$\det M_{12}=x\,D_{n-2}$$`,
            say: "Bước hai: ma trận M một hai có cột đầu chỉ có một phần tử khác không là x ở trên cùng, các phần tử còn lại bằng không. Khai triển theo cột này, ta được x nhân định thức còn lại là định thức cùng dạng cấp n trừ hai, tức x nhân D n trừ hai." },
          { html: R`<div class="box sum"><span class="lbl">Công thức truy hồi</span>$$D_n=(x+3)D_{n-1}-3x\,D_{n-2}\quad(n\ge3)$$$$D_1=x+3,\qquad D_2=(x+3)^2-3x=x^2+3x+9$$</div>`,
            say: "Vậy D n bằng x cộng ba nhân D n trừ một, trừ ba x nhân D n trừ hai, với n lớn hơn hoặc bằng ba. Điều kiện đầu: D một bằng x cộng ba. D hai là định thức hai nhân hai: x cộng ba bình trừ ba nhân x, bằng x bình cộng sáu x cộng chín trừ ba x, tức x bình cộng ba x cộng chín." },
          { html: R`<div class="step"><b class="n">3</b><span>Viết lại thành dãy cấp số nhân (công bội $3$):</span></div>$$D_n-xD_{n-1}=3\,(D_{n-1}-xD_{n-2})$$`,
            say: "Bước ba: dựa vào hai nghiệm x và ba, ta chuyển x D n trừ một sang vế trái. Kiểm tra: vế trái bằng x cộng ba D n trừ một trừ ba x D n trừ hai trừ x D n trừ một, tức ba D n trừ một trừ ba x D n trừ hai, bằng vế phải. Vậy dãy D n trừ x D n trừ một là cấp số nhân công bội ba." },
          { html: R`<div class="step"><b class="n">4</b><span>Số hạng đầu: $D_2-xD_1=(x^2+3x+9)-x(x+3)=9$. Do đó</span></div>$$D_n-xD_{n-1}=3^{n-2}\cdot9=3^n$$`,
            say: "Bước bốn: số hạng đầu của cấp số nhân là D hai trừ x D một, bằng x bình cộng ba x cộng chín trừ x bình trừ ba x, bằng chín. Số hạng thứ n bằng ba mũ n trừ hai nhân chín, tức ba mũ n. Vậy D n trừ x D n trừ một bằng ba mũ n." },
          { html: R`<div class="step"><b class="n">5</b><span>Đổi vai trò hai nghiệm:</span></div>$$D_n-3D_{n-1}=x\,(D_{n-1}-3D_{n-2})$$$$D_n-3D_{n-1}=x^{n-2}(D_2-3D_1)=x^{n-2}\cdot x^2=x^n$$`,
            say: "Bước năm: đổi vai trò của x và ba. D n trừ ba D n trừ một bằng x nhân D n trừ một trừ ba D n trừ hai, cũng đúng. Dãy này là cấp số nhân công bội x, số hạng đầu D hai trừ ba D một bằng x bình cộng ba x cộng chín trừ ba x trừ chín, bằng x bình. Do đó D n trừ ba D n trừ một bằng x mũ n." },
          { html: R`<div class="step"><b class="n">6</b><span>Trường hợp $x\neq3$: trừ hai đẳng thức theo vế:</span></div>$$(3-x)\,D_{n-1}=3^n-x^n\Rightarrow D_{n-1}=\dfrac{3^n-x^n}{3-x}$$`,
            say: "Bước sáu: trường hợp x khác ba. Lấy đẳng thức D n trừ x D n trừ một bằng ba mũ n, trừ đi đẳng thức D n trừ ba D n trừ một bằng x mũ n. D n triệt tiêu, vế trái còn ba trừ x nhân D n trừ một, vế phải bằng ba mũ n trừ x mũ n. Chia cho ba trừ x, vì khác không." },
          { html: R`<div class="box ok">$D_n=\dfrac{3^{n+1}-x^{n+1}}{3-x}$ khi $x\neq3$.</div><div class="callout">Thử: $n=1$: $\dfrac{9-x^2}{3-x}=x+3$ ✓. $n=2$: $\dfrac{27-x^3}{3-x}=x^2+3x+9$ ✓.</div>`,
            say: "Thay n bằng n cộng một, ta được D n bằng ba mũ n cộng một trừ x mũ n cộng một, chia ba trừ x. Thử với n bằng một: chín trừ x bình chia ba trừ x, bằng ba cộng x, đúng D một. Với n bằng hai: hai mươi bảy trừ x lập phương chia ba trừ x bằng x bình cộng ba x cộng chín, đúng D hai." },
          { html: R`<div class="step"><b class="n">7</b><span>Trường hợp $x=3$: $D_n-3D_{n-1}=3^n$. Chia hai vế cho $3^n$:</span></div>$$\dfrac{D_n}{3^n}-\dfrac{D_{n-1}}{3^{n-1}}=1$$`,
            say: "Bước bảy: trường hợp x bằng ba, không chia được cho ba trừ x nên phải xét riêng. Đẳng thức thứ hai cho D n trừ ba D n trừ một bằng ba mũ n. Chia hai vế cho ba mũ n, được D n chia ba mũ n, trừ D n trừ một chia ba mũ n trừ một, bằng một. Tức dãy D n chia ba mũ n là cấp số cộng công sai một." },
          { html: R`<div class="step"><b class="n">8</b><span>$\dfrac{D_n}{3^n}=\dfrac{D_1}{3}+(n-1)=\dfrac63+n-1=n+1$</span></div><div class="box ok">$x=3$: $D_n=(n+1)\,3^n$.</div>`,
            say: "Bước tám: số hạng đầu là D một chia ba, với x bằng ba D một bằng sáu, nên bằng hai. Số hạng thứ n bằng hai cộng n trừ một, bằng n cộng một. Vậy D n bằng n cộng một nhân ba mũ n." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>$$D_n=\sum_{k=0}^{n}x^k3^{n-k}=\begin{cases}\dfrac{3^{n+1}-x^{n+1}}{3-x},&x\neq3\\[2mm](n+1)\,3^n,&x=3\end{cases}$$</div>`,
            say: "Đáp số: D n bằng tổng từ k bằng không đến n của x mũ k nhân ba mũ n trừ k. Cụ thể bằng ba mũ n cộng một trừ x mũ n cộng một chia ba trừ x khi x khác ba, và bằng n cộng một nhân ba mũ n khi x bằng ba. Lưu ý x bằng ba chính là giới hạn của công thức đầu khi x tiến tới ba." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Khai triển, lập đúng công thức truy hồi và $D_1$, $D_2$</td><td>0,5</td></tr><tr><td>Giải truy hồi đúng cả hai trường hợp $x\ne3$, $x=3$</td><td>0,5</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Sai dấu ở số hạng thứ hai khi khai triển (vị trí $(1,2)$ mang dấu trừ). ② Quên trường hợp $x=3$ khi chia cho $3-x$. ③ Không kiểm tra lại với $n=1,2$.</div>`,
            say: "Thang điểm câu sáu: lập đúng công thức truy hồi cùng D một, D hai được nửa điểm; giải đúng cả hai trường hợp x khác ba và x bằng ba được nửa điểm. Bẫy: sai dấu số hạng thứ hai khi khai triển, quên trường hợp x bằng ba." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Tổng ôn cả đề", scenes: [
        { title: "Những điều cần nhớ", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Câu</b></td><td><b>Kỹ thuật chính</b></td><td><b>Đáp số</b></td></tr><tr><td>1</td><td>Euclid, đi ngược</td><td>$GCD=x+1$; $U=-x-1$, $V=2x^2+x$</td></tr><tr><td>2</td><td>Tích hỗn hợp, vuông góc chung</td><td>$d=2\sqrt3$; $\Delta$ qua $(1;2;0)$, $\vec u=(1;1;-1)$</td></tr><tr><td>3</td><td>Khử Gauss, biện luận</td><td>$m\ne\pm2$; $m=-2$ vô nghiệm; $m=2$ vô số</td></tr><tr><td>4</td><td>ĐLTT, tọa độ</td><td>$[x]_B=(2;1;-1;1)$</td></tr><tr><td>5</td><td>$\operatorname{Im}$, $\operatorname{Ker}$, $\oplus$</td><td>$\dim=2$ và $2$</td></tr><tr><td>6</td><td>Truy hồi</td><td>$\dfrac{3^{n+1}-x^{n+1}}{3-x}$; $(n+1)3^n$</td></tr></table>`,
            say: "Tổng kết đề số một. Câu một: Euclid rồi đi ngược, ƯCLN bằng x cộng một. Câu hai: tích hỗn hợp mười tám, khoảng cách hai căn ba. Câu ba: khử Gauss và biện luận theo hệ số của x bốn. Câu bốn: bốn vectơ độc lập tuyến tính, tọa độ hai, một, trừ một, một. Câu năm: ảnh và nhân đều có số chiều hai, tổng trực tiếp. Câu sáu: truy hồi, hai trường hợp x khác ba và x bằng ba." },
          { html: R`<div class="box warn"><span class="lbl">Những lỗi hay gặp nhất của đề này</span>① Sai dấu khi trừ đa thức / trừ dòng.<br>② Sai dấu thành phần giữa của tích hữu hướng.<br>③ Chia cho biểu thức chứa tham số mà chưa xét trường hợp bằng 0.<br>④ Chỉ kiểm tra số chiều mà quên giao $=\{0\}$.<br>⑤ Không thử lại kết quả.</div>`,
            say: "Năm lỗi hay gặp nhất. Một, sai dấu khi trừ đa thức hoặc trừ dòng. Hai, sai dấu thành phần giữa của tích hữu hướng. Ba, chia cho biểu thức chứa tham số mà chưa xét trường hợp bằng không. Bốn, quên kiểm tra giao bằng không khi chứng minh tổng trực tiếp. Năm, không thử lại kết quả." },
          { html: R`<div class="callout">Việc nên làm ngay sau video: <b>tự làm lại cả đề</b> trong 90 phút, không nhìn lời giải. Câu nào sai, quay lại xem đúng phần của câu đó.</div>`,
            say: "Việc cuối cùng: sau video, em hãy tự làm lại cả đề trong chín mươi phút mà không nhìn lời giải, câu nào sai thì xem lại đúng phần đó. Chúc em ôn tập tốt." }
        ]}
      ]}
    ]
  };
})();
