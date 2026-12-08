/* BÀI TẬP MẪU — VIDEO GIẢI CHI TIẾT ĐỀ SỐ 3 */
(function () {
  const R = String.raw;
  const E = window.DSTT.exams.find((e) => e.id === 3);
  const ST = (n, h) => '<div class="step"><b class="n">' + n + '</b><span>' + h + '</span></div>';
  const QB = (lbl, h) => '<div class="box q"><span class="lbl">' + lbl + '</span>' + h + '</div>';
  const WT = (h) => '<div class="callout">⏸ ' + h + '</div>';
  const ANS = (h) => '<div class="box sum"><span class="lbl">Đáp số</span>' + h + '</div>';
  const RB = (rows, total) => '<table class="mini"><tr><th>Ý chấm</th><th>Điểm</th></tr>' +
    rows.map((r) => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>').join('') +
    '<tr><td><b>Tổng</b></td><td><b>' + total + '</b></td></tr></table>';

  E.video = {
    id: "de3", title: "Giải chi tiết Đề số 3", icon: "🎬",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Cấu trúc đề và chiến lược 90 phút", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Giải chi tiết Đề số 3</h3><table class="mini"><tr><th>Câu</th><th>Chương</th><th>Nội dung</th><th>Điểm</th></tr><tr><td>1</td><td>2</td><td>Hạng ma trận có tham số, hệ thuần nhất</td><td>1,5</td></tr><tr><td>2</td><td>5</td><td>Hệ Cramer theo tham số</td><td>2</td></tr><tr><td>3</td><td>0</td><td>Đa thức, nghiệm bội, số dư</td><td>1,5</td></tr><tr><td>4</td><td>4</td><td>Ánh xạ tuyến tính trên đa thức</td><td>2</td></tr><tr><td>5</td><td>1</td><td>Đường thẳng và mặt phẳng</td><td>1,5</td></tr><tr><td>6</td><td>3</td><td>Hệ vector có tham số</td><td>1,5</td></tr></table>`,
            say: "Chào em. Hôm nay mình giải thật chậm đề số ba của môn Đại số và Hình học giải tích một. Đề có sáu câu, làm trong chín mươi phút, tổng mười điểm. Câu một, chương hai, hạng ma trận, một phẩy năm điểm. Câu hai, chương năm, định thức và công thức Cramer, hai điểm. Câu ba, chương không, đa thức, một phẩy năm điểm. Câu bốn, chương bốn, ánh xạ tuyến tính, hai điểm. Câu năm, chương một, đường thẳng và mặt phẳng, một phẩy năm điểm. Câu sáu, chương ba, không gian vector, một phẩy năm điểm." },
          { html: R`<div class="callout">Với mỗi câu, em <b>tự làm trước</b> trong thời gian chờ, rồi mới đối chiếu từng bước. Chỗ nào sai thì dừng lại sửa ngay.</div><div class="chips"><span class="chip c1">Đề bài</span><span class="chip c2">Dạng &amp; kiến thức</span><span class="chip c3">Giải từng bước</span><span class="chip c4">Thang điểm &amp; bẫy</span></div>`,
            say: "Mỗi câu mình đi qua bốn phần: đọc đề, nhận diện dạng bài và kiến thức cần dùng, giải từng bước có thời gian chờ để em tự làm trước, và cuối cùng là thang điểm cùng những bẫy hay gặp. Em nhớ tự làm trước khi xem lời giải nhé." }
        ]},
        { title: "Phân bổ thời gian", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><th>Câu</th><th>Điểm</th><th>Thời gian gợi ý</th></tr><tr><td>1</td><td>1,5</td><td>12 phút</td></tr><tr><td>2</td><td>2</td><td>16 phút</td></tr><tr><td>3</td><td>1,5</td><td>12 phút</td></tr><tr><td>4</td><td>2</td><td>16 phút</td></tr><tr><td>5</td><td>1,5</td><td>12 phút</td></tr><tr><td>6</td><td>1,5</td><td>12 phút</td></tr><tr><td colspan="2"><b>Cộng</b></td><td><b>80 phút</b></td></tr></table>`,
            say: "Gợi ý phân bổ thời gian: mỗi điểm khoảng tám phút. Câu một điểm rưỡi mười hai phút, câu hai điểm mười sáu phút. Cộng cả sáu câu là tám mươi phút. Mười phút còn lại: năm phút đầu đọc lướt cả đề, năm phút cuối soát lại." },
          { html: R`<div class="box sum"><span class="lbl">Chiến lược</span><div class="step"><b class="n">1</b><span>5 phút đầu: đọc cả đề, đánh dấu câu chắc điểm (câu 5, câu 3, câu 1).</span></div><div class="step"><b class="n">2</b><span>Làm câu chắc điểm trước; câu dài (câu 2, 4) làm sau nhưng <b>không bỏ trống</b>.</span></div><div class="step"><b class="n">3</b><span>5 phút cuối: <b>thử lại nghiệm</b>, soát dấu, soát đủ các ý a), b), c).</span></div></div>`,
            say: "Về chiến lược: làm câu chắc điểm trước, như câu năm, câu ba, câu một. Câu dài như câu hai và câu bốn làm sau, nhưng đừng bỏ trống, vì thang điểm chia nhỏ, làm đúng bước nào được điểm bước đó. Năm phút cuối dành để thử lại nghiệm vào đề bài." }
        ]}
      ]},

      /* ================= CÂU 1 ================= */
      { sec: "Câu 1", title: "Biện luận hạng ma trận theo tham số – hệ thuần nhất", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: QB("Câu 1 · 1,5 điểm · Chương 2", R`Cho ma trận $A=\begin{pmatrix}1&2&-1&1\\2&5&1&3\\1&3&m+1&m+1\\3&8&m+2&m^2-2m+6\end{pmatrix}$ ($m$ là tham số thực).<br>a) Biện luận hạng của $A$ theo $m$.<br>b) Với $m=2$, giải hệ phương trình $AX=0$.`),
            say: "Câu một, chương hai. Cho ma trận A cấp bốn. Dòng một: một, hai, trừ một, một. Dòng hai: hai, năm, một, ba. Dòng ba: một, ba, m cộng một, m cộng một. Dòng bốn: ba, tám, m cộng hai, m bình trừ hai m cộng sáu. Câu a: biện luận hạng của A theo tham số m. Câu b: với m bằng hai, giải hệ A X bằng không." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c2">Chương 2 · mục 2.8, 2.9</span><span class="chip c2">mục 3.6</span></div><div class="box thm"><span class="lbl">Dạng bài</span>Ma trận có <b>tham số</b>: khử Gauss về <b>bậc thang</b>, rồi biện luận hạng; sau đó giải hệ thuần nhất $AX=0$.</div><div class="box"><span class="lbl">Cần nhớ</span>• $\operatorname{rank}A$ = số dòng khác 0 của dạng bậc thang (mục 2.9).<br>• Hệ $n$ ẩn, hạng $r$ ⇒ $n-r$ ẩn tự do (mục 3.6).</div><div class="box warn"><span class="lbl">Nguyên tắc vàng</span><b>Không chia</b> cho biểu thức chứa $m$ (có thể bằng 0). Chỉ dùng $D_i-kD_j$ với $k$ là số.</div>`,
            say: "Dạng bài quen thuộc: ma trận có tham số, hỏi hạng. Ta khử Gauss đưa về dạng bậc thang, mục hai chấm tám và hai chấm chín. Hạng bằng số dòng khác không của dạng bậc thang. Câu b dùng mục ba chấm sáu: hệ n ẩn, hạng r thì có n trừ r ẩn tự do. Nguyên tắc vàng khi có tham số: tuyệt đối không chia cho biểu thức chứa m, vì nó có thể bằng không. Em chỉ trừ dòng cho một số nguyên lần dòng khác." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: WT("Em hãy tự làm câu a: khử cột 1, rồi cột 2, rồi cột 3.") + QB("Gợi ý", R`Dùng $D_2-2D_1$, $D_3-D_1$, $D_4-3D_1$; rồi dòng 2 làm dòng trụ.`),
            say: "Em hãy dừng lại và tự làm câu a trước. Khử lần lượt cột một, cột hai, cột ba, và nhớ không chia cho biểu thức có m. Làm xong em bấm tiếp để đối chiếu.", wait: 120 },
          { html: ST(1, R`<b>Khử cột 1, dòng 2:</b> $D_2-2D_1=(2,5,1,3)-2(1,2,-1,1)=(0,\,1,\,3,\,1)$.`),
            say: "Bước một. Dòng hai trừ hai lần dòng một. Ta được không, một, ba, một. Chú ý ba vì một trừ hai nhân trừ một bằng ba." },
          { html: ST(2, R`<b>Dòng 3:</b> $D_3-D_1=(1,3,m+1,m+1)-(1,2,-1,1)=(0,\,1,\,m+2,\,m)$.`),
            say: "Bước hai. Dòng ba trừ dòng một. Cột ba: m cộng một trừ trừ một, bằng m cộng hai. Cột bốn: m cộng một trừ một, bằng m." },
          { html: ST(3, R`<b>Dòng 4:</b> $D_4-3D_1=(3,8,m+2,m^2-2m+6)-(3,6,-3,3)=(0,\,2,\,m+5,\,m^2-2m+3)$.`),
            say: "Bước ba. Dòng bốn trừ ba lần dòng một, tức trừ ba, sáu, trừ ba, ba. Được không, hai, m cộng năm, và m bình trừ hai m cộng ba." },
          { html: ST(4, R`<b>Khử cột 2</b> (trụ ở dòng 2, bằng 1): $D_3-D_2=(0,0,\,m-1,\,m-1)$ và $D_4-2D_2=(0,0,\,m-1,\,m^2-2m+1)=(0,0,\,m-1,\,(m-1)^2)$.`),
            say: "Bước bốn. Phần tử trụ ở dòng hai bằng một, nên không phải chia. Dòng ba trừ dòng hai được không, không, m trừ một, m trừ một. Dòng bốn trừ hai lần dòng hai được không, không, m trừ một, và m bình trừ hai m cộng một, chính là m trừ một bình phương." },
          { html: ST(5, R`<b>Khử cột 3:</b> $D_4-D_3=\big(0,0,0,(m-1)^2-(m-1)\big)=\big(0,0,0,(m-1)(m-2)\big)$.`) + R`<div class="callout">Ta <b>trừ</b> $D_3$, không chia cho $m-1$ — vì $m-1$ có thể bằng $0$.</div>`,
            say: "Bước năm. Khử cột ba bằng dòng bốn trừ dòng ba, vẫn là trừ chứ không chia cho m trừ một. Cột bốn: m trừ một bình phương trừ m trừ một. Đặt m trừ một làm thừa số, còn lại m trừ hai. Vậy phần tử cuối là m trừ một nhân m trừ hai." },
          { html: R`<div class="box ex"><span class="lbl">Dạng bậc thang</span>$\begin{pmatrix}1&2&-1&1\\0&1&3&1\\0&0&m-1&m-1\\0&0&0&(m-1)(m-2)\end{pmatrix}$</div><div class="callout">Hạng phụ thuộc hai phần tử trụ cuối: $m-1$ và $(m-1)(m-2)$.</div>`,
            say: "Đây là dạng bậc thang. Hai dòng đầu luôn khác không. Dòng ba và dòng bốn phụ thuộc m: phần tử trụ dòng ba là m trừ một, phần tử trụ dòng bốn là m trừ một nhân m trừ hai. Ta xét khi nào chúng bằng không." },
          { html: ST(6, R`<b>$m\neq1$, $m\neq2$:</b> 4 dòng khác 0 ⇒ $\operatorname{rank}A=4$.`) + ST(7, R`<b>$m=2$:</b> dòng 3 $=(0,0,1,1)\neq0$, dòng 4 $=0$ ⇒ $\operatorname{rank}A=3$.`) + ST(8, R`<b>$m=1$:</b> dòng 3 và dòng 4 đều $=0$ ⇒ $\operatorname{rank}A=2$.`),
            say: "Ba trường hợp. Một: m khác một và khác hai, cả bốn dòng khác không, hạng bằng bốn. Hai: m bằng hai, dòng ba là không, không, một, một, còn dòng bốn bằng không, hạng bằng ba. Ba: m bằng một, cả dòng ba và dòng bốn đều bằng không, hạng bằng hai." },
          { html: R`<div class="box pf"><span class="lbl">Đối chiếu</span>Các phép $D_i-kD_j$ không đổi định thức: $\det A=1\cdot1\cdot(m-1)\cdot(m-1)(m-2)=(m-1)^2(m-2)$, bằng 0 đúng tại $m=1$, $m=2$ ✓.</div>` + ANS(R`a) $\operatorname{rank}A=4$ nếu $m\notin\{1;2\}$; $=3$ nếu $m=2$; $=2$ nếu $m=1$.`) + WT("Câu b: $m=2$, giải $AX=0$. Em tự làm trước, dùng luôn dạng bậc thang."),
            say: "Kiểm tra bằng định thức: các phép trừ dòng không đổi định thức nên định thức A bằng m trừ một bình phương nhân m trừ hai, bằng không đúng tại m bằng một và hai, khớp kết quả. Đáp số câu a: hạng bốn, ba, hai tương ứng ba trường hợp. Bây giờ câu b: m bằng hai, giải A X bằng không. Em dừng lại tự làm nhé, dùng luôn dạng bậc thang.", wait: 30 },
          { html: ST(1, R`$m=2$, bỏ dòng 0: $$\begin{cases}x_1+2x_2-x_3+x_4=0\\x_2+3x_3+x_4=0\\x_3+x_4=0\end{cases}$$`) + R`<div class="callout">Hạng $3\lt4$ ẩn ⇒ 1 ẩn tự do (mục 3.6): cột 4 không có trụ, đặt $x_4=t$.</div>`,
            say: "Thay m bằng hai vào dạng bậc thang, bỏ dòng không, ta có ba phương trình. Hạng ba, bốn ẩn, nên có một ẩn tự do. Ẩn tự do ứng với cột không có phần tử trụ, là cột bốn, ta đặt x bốn bằng t." },
          { html: ST(2, R`Phương trình 3: $x_3=-t$. Phương trình 2: $x_2=-3x_3-x_4=3t-t=2t$.`) + ST(3, R`Phương trình 1: $x_1=-2x_2+x_3-x_4=-4t-t-t=-6t$.`),
            say: "Giải từ dưới lên. Phương trình ba cho x ba bằng trừ t. Phương trình hai: x hai bằng trừ ba x ba trừ x bốn, bằng ba t trừ t, được hai t. Phương trình một: x một bằng trừ hai x hai cộng x ba trừ x bốn, bằng trừ bốn t trừ t trừ t, được trừ sáu t." },
          { html: R`<div class="box pf"><span class="lbl">Thử lại với dòng 4 của $A$ ($m=2$): $(3,8,4,6)$</span>$3(-6t)+8(2t)+4(-t)+6t=-18t+16t-4t+6t=0$ ✓</div>` + ANS(R`b) $X=t\,(-6;\ 2;\ -1;\ 1)$, $t\in\mathbb R$.`),
            say: "Thử lại bằng dòng bốn của A, dòng này chưa dùng đến. Với m bằng hai nó là ba, tám, bốn, sáu. Trừ mười tám t, cộng mười sáu t, trừ bốn t, cộng sáu t, bằng không. Đúng. Nghiệm tổng quát: X bằng t nhân vector trừ sáu, hai, trừ một, một, với t thuộc tập số thực." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB([[R`Khử Gauss đúng đến dạng bậc thang`, "0,5"], [R`Biện luận đủ 3 trường hợp`, "0,5"], [R`Câu b: nghiệm tổng quát đúng`, "0,5"]], "1,5") + R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Chia cả dòng cho $m-1$ rồi quên xét riêng $m=1$.<br>② Chỉ nêu trường hợp tổng quát, quên hạng tại $m=1$, $m=2$.<br>③ Câu b: không viết nghiệm tổng quát có tham số $t$.</div>`,
            say: "Thang điểm câu một: khử Gauss đúng đến dạng bậc thang, không phẩy năm; biện luận đủ ba trường hợp, không phẩy năm; nghiệm tổng quát câu b, không phẩy năm. Bẫy hay gặp: chia cả dòng cho m trừ một rồi quên xét riêng m bằng một; chỉ nêu trường hợp tổng quát mà quên hạng tại hai giá trị đặc biệt; và ở câu b chỉ ghi một nghiệm cụ thể thay vì nghiệm tổng quát có tham số t." }
        ]}
      ]},

      /* ================= CÂU 2 ================= */
      { sec: "Câu 2", title: "Hệ Cramer theo tham số – công thức Cramer", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: QB("Câu 2 · 2 điểm · Chương 5", R`Cho hệ $\begin{cases}mx+y+z=1\\x+my+z=m\\x+y+mz=m^2\end{cases}$ ($m$ là tham số).<br>a) Tìm $m$ để hệ là hệ Cramer và giải hệ bằng công thức Cramer trong trường hợp đó.<br>b) Giải hệ khi $m=1$ và khi $m=-2$.`),
            say: "Câu hai, chương năm. Cho hệ ba phương trình ba ẩn: m x cộng y cộng z bằng một; x cộng m y cộng z bằng m; x cộng y cộng m z bằng m bình. Câu a: tìm m để hệ là hệ Cramer và giải bằng công thức Cramer. Câu b: giải hệ khi m bằng một và khi m bằng trừ hai." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c5">Chương 5 · mục 3.1</span><span class="chip c5">mục 4.2</span></div><div class="box thm"><span class="lbl">Công thức Cramer (mục 4.2)</span>Hệ vuông $Ax=b$ là <b>hệ Cramer</b> khi $\det A\neq0$; nghiệm duy nhất $x_i=\dfrac{\det A_i}{\det A}$, với $A_i$ là $A$ thay <b>cột $i$</b> bằng cột vế phải $b$.</div><div class="box"><span class="lbl">Mẹo (mục 3.1)</span>Tổng mỗi dòng bằng nhau ⇒ cộng các cột vào cột 1, đặt thừa số chung.</div><div class="box warn"><span class="lbl">Bẫy</span>$\det A=0$: <b>không</b> kết luận ngay “vô nghiệm”, phải thay giá trị $m$ vào giải riêng.</div>`,
            say: "Dạng bài: hệ vuông có tham số, mục bốn chấm hai chương năm. Hệ là hệ Cramer khi định thức A khác không, khi đó x i bằng định thức A i chia định thức A, A i là A thay cột i bởi cột vế phải. Nhớ tử số là A i, mẫu số là A. Mẹo tính định thức: nếu tổng mỗi dòng bằng nhau thì cộng các cột vào cột một. Và bẫy: định thức bằng không thì không được kết luận ngay vô nghiệm, phải thay m vào và giải riêng." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: WT(R`Em hãy tự làm câu a: tính $\det A$, rồi $\det A_1,\det A_2,\det A_3$.`) + QB("Gợi ý", R`Tổng mỗi dòng của ma trận hệ số đều bằng $m+2$.`),
            say: "Em dừng lại tự làm câu a. Tính định thức A bằng mẹo cộng cột, rồi ba định thức A một, A hai, A ba, mỗi cái thay một cột bằng cột vế phải. Làm xong thì bấm tiếp.", wait: 120 },
          { html: ST(1, R`$\det A=\begin{vmatrix}m&1&1\\1&m&1\\1&1&m\end{vmatrix}$: tổng mỗi dòng đều $=m+2$. Cộng cột 2, cột 3 vào cột 1 rồi đặt $(m+2)$ ra ngoài: $\det A=(m+2)\begin{vmatrix}1&1&1\\1&m&1\\1&1&m\end{vmatrix}$.`),
            say: "Bước một. Mỗi dòng có tổng các phần tử bằng m cộng hai. Cộng cột hai và cột ba vào cột một, cột một mới toàn m cộng hai. Đặt m cộng hai làm thừa số, còn lại định thức có cột một toàn số một." },
          { html: ST(2, R`$D_2-D_1$, $D_3-D_1$: $\det A=(m+2)\begin{vmatrix}1&1&1\\0&m-1&0\\0&0&m-1\end{vmatrix}=(m+2)(m-1)^2$.`) + R`<div class="callout">Hệ Cramer $\iff\det A\neq0\iff m\neq1$ và $m\neq-2$.</div>`,
            say: "Bước hai. Dòng hai và dòng ba trừ dòng một, được định thức tam giác với đường chéo một, m trừ một, m trừ một. Vậy định thức A bằng m cộng hai nhân m trừ một bình phương. Hệ là hệ Cramer khi và chỉ khi m khác một và m khác trừ hai." },
          { html: ST(3, R`$\det A_1=\begin{vmatrix}1&1&1\\m&m&1\\m^2&1&m\end{vmatrix}=1(m^2-1)-1(m^2-m^2)+1(m-m^3)$`) + R`<div class="callout">$=(m^2-1)-m(m^2-1)=(m^2-1)(1-m)=-(m-1)^2(m+1)$.</div>`,
            say: "Bước ba. Định thức A một: thay cột một bởi một, m, m bình, khai triển theo dòng một. Số hạng giữa bằng không. Còn m bình trừ một cộng m trừ m mũ ba. Nhóm lại: m bình trừ một, trừ m nhân m bình trừ một, bằng m bình trừ một nhân một trừ m. Kết quả: trừ m trừ một bình phương nhân m cộng một." },
          { html: ST(4, R`$\det A_2=\begin{vmatrix}m&1&1\\1&m&1\\1&m^2&m\end{vmatrix}=m(m^2-m^2)-1(m-1)+1(m^2-m)=(m-1)^2$.`),
            say: "Bước bốn. Định thức A hai, thay cột hai. Khai triển dòng một: số hạng đầu bằng không; trừ m trừ một; cộng m bình trừ m, tức m nhân m trừ một. Tổng bằng m trừ một nhân m trừ một, là m trừ một bình phương." },
          { html: ST(5, R`$\det A_3=\begin{vmatrix}m&1&1\\1&m&m\\1&1&m^2\end{vmatrix}=m(m^3-m)-1(m^2-m)+1(1-m)=m^4-2m^2+1=(m-1)^2(m+1)^2$.`),
            say: "Bước năm. Định thức A ba, thay cột ba. Khai triển dòng một: m nhân m mũ ba trừ m, trừ m bình trừ m, cộng một trừ m. Các số hạng m triệt tiêu, còn m mũ bốn trừ hai m bình cộng một, chính là m bình trừ một bình phương, tức m trừ một bình phương nhân m cộng một bình phương." },
          { html: ST(6, R`$x=-\dfrac{m+1}{m+2}$, $\quad y=\dfrac1{m+2}$, $\quad z=\dfrac{(m+1)^2}{m+2}$ (rút gọn $(m-1)^2$ vì $m\neq1$).`) + R`<div class="callout">Thử phương trình 1: $\dfrac{-m(m+1)+1+(m+1)^2}{m+2}=\dfrac{m+2}{m+2}=1$ ✓</div>`,
            say: "Bước sáu. Chia từng định thức cho định thức A, rút gọn m trừ một bình phương vì m khác một. Ta được x bằng trừ m cộng một trên m cộng hai, y bằng một trên m cộng hai, z bằng m cộng một bình phương trên m cộng hai. Thử vào phương trình một: tử số trừ m bình trừ m cộng một cộng m bình cộng hai m cộng một, bằng m cộng hai. Chia cho m cộng hai bằng một. Đúng." },
          { html: ANS(R`a) Hệ Cramer $\iff m\notin\{1;-2\}$; nghiệm $\left(-\dfrac{m+1}{m+2};\ \dfrac1{m+2};\ \dfrac{(m+1)^2}{m+2}\right)$.`) + WT(R`Câu b: hai giá trị làm $\det A=0$. Em thay từng giá trị vào hệ và quan sát.`),
            say: "Đáp số câu a vừa ghi trên màn hình. Sang câu b: m bằng một và m bằng trừ hai là hai giá trị làm định thức bằng không, công thức Cramer không dùng được. Em thay từng giá trị vào hệ, quan sát và tự giải nhé.", wait: 30 },
          { html: ST(1, R`<b>$m=1$:</b> cả ba phương trình đều là $x+y+z=1$ ⇒ một phương trình, 3 ẩn ⇒ vô số nghiệm: $y=s$, $z=t$, $x=1-s-t$.`),
            say: "Với m bằng một, cả ba phương trình đều là x cộng y cộng z bằng một. Chỉ còn một phương trình cho ba ẩn: chọn y bằng s, z bằng t tùy ý thì x bằng một trừ s trừ t. Hệ có vô số nghiệm." },
          { html: ST(2, R`<b>$m=-2$:</b> $\begin{cases}-2x+y+z=1\\x-2y+z=-2\\x+y-2z=4\end{cases}$. Cộng ba phương trình: vế trái $0$, vế phải $1-2+4=3$ ⇒ $0=3$ vô lý ⇒ vô nghiệm.`) + ANS(R`b) $m=1$: vô số nghiệm $(1-s-t;\,s;\,t)$; $\ m=-2$: vô nghiệm.`),
            say: "Với m bằng trừ hai, ba phương trình là trừ hai x cộng y cộng z bằng một; x trừ hai y cộng z bằng trừ hai; x cộng y trừ hai z bằng bốn. Cộng cả ba: hệ số của mỗi ẩn đều bằng không, vế phải bằng ba, ta được không bằng ba, vô lý. Hệ vô nghiệm. Hai giá trị cùng làm định thức bằng không nhưng cho hai kết quả khác nhau." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB([[R`Tính đúng $\det A=(m+2)(m-1)^2$`, "0,5"], [R`Tính đúng $\det A_1,\det A_2,\det A_3$`, "0,5"], [R`Nghiệm theo Cramer`, "0,5"], [R`Hai trường hợp $m=1$, $m=-2$`, "0,5"]], "2") + R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Gặp $\det A=0$ là kết luận “vô nghiệm” cho cả $m=1$ — sai.<br>② Viết ngược $x_i=\dfrac{\det A}{\det A_i}$.<br>③ Rút gọn $(m-1)^2$ mà không ghi $m\neq1$.</div>`,
            say: "Thang điểm câu hai, mỗi ý không phẩy năm: định thức A; ba định thức A một, A hai, A ba; nghiệm theo Cramer; và hai trường hợp đặc biệt. Bẫy lớn nhất: định thức bằng không thì kết luận ngay vô nghiệm cho cả hai giá trị, trong khi m bằng một cho vô số nghiệm. Bẫy khác: viết ngược công thức Cramer, hoặc rút gọn m trừ một bình phương mà không ghi điều kiện m khác một." }
        ]}
      ]},

      /* ================= CÂU 3 ================= */
      { sec: "Câu 3", title: "Đa thức: Horner, nghiệm bội, phân tích, số dư", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: QB("Câu 3 · 1,5 điểm · Chương 0", R`Cho $P(x)=x^4+ax^3+bx^2-5x+2$.<br>a) Tìm $a,b$ để $P(x)$ chia hết cho $(x-1)^2$. Với $a,b$ vừa tìm, phân tích $P(x)$ thành tích các đa thức bất khả quy trên $\mathbb R$ và trên $\mathbb C$.<br>b) Tìm số dư khi chia $x^{2026}$ cho $(x-1)^2(x+1)$.`),
            say: "Câu ba, chương không. Cho đa thức P của x bằng x mũ bốn cộng a x mũ ba cộng b x bình trừ năm x cộng hai. Câu a: tìm a, b để P chia hết cho x trừ một bình phương, rồi phân tích P thành các đa thức bất khả quy trên tập số thực và trên tập số phức. Câu b: tìm số dư khi chia x mũ hai nghìn không trăm hai mươi sáu cho x trừ một bình phương nhân x cộng một." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Chương 0 · mục 3.3</span><span class="chip c1">3.5</span><span class="chip c1">3.6 · 3.7</span></div><div class="box thm"><span class="lbl">Nghiệm bội (mục 3.5)</span>$(x-1)^2\mid P\iff$ chia $P$ cho $x-1$ <b>hai lần liên tiếp</b> (Horner) đều dư $0$.</div><div class="box"><span class="lbl">Chia Euclid (mục 3.3)</span>Số dư có bậc $\lt$ bậc số chia.</div><div class="box"><span class="lbl">Bất khả quy</span>Trên $\mathbb R$: bậc 1, hoặc bậc 2 có $\Delta\lt0$ (mục 3.7). Trên $\mathbb C$: chỉ bậc 1 (mục 3.6).</div>`,
            say: "Dạng bài: đa thức có tham số, nghiệm bội, phân tích và số dư, mục ba chấm ba đến ba chấm bảy chương không. Đa thức P chia hết cho x trừ một bình phương khi chia P cho x trừ một bằng Horner hai lần liên tiếp, cả hai lần đều dư không. Phép chia Euclid cho biết số dư có bậc nhỏ hơn số chia. Trên tập số thực, bất khả quy là bậc nhất hoặc bậc hai có delta âm; trên tập số phức chỉ có bậc nhất." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: WT("Em hãy tự làm câu a: Horner hai lần với nghiệm $x=1$.") + QB("Gợi ý", R`Hệ số của $P$: $1,\ a,\ b,\ -5,\ 2$. Cả hai lần dư phải bằng $0$.`),
            say: "Em dừng lại tự làm câu a. Lập sơ đồ Horner chia P cho x trừ một với các hệ số một, a, b, trừ năm, hai. Số dư bằng không. Rồi chia tiếp thương cho x trừ một, số dư cũng bằng không. Ta có hai phương trình cho a và b.", wait: 120 },
          { html: ST(1, R`<b>Horner lần 1</b> (nghiệm 1): $b_0=1$; $b_1=a+1$; $b_2=a+b+1$; $b_3=-5+(a+b+1)=a+b-4$; số dư $r_1=2+(a+b-4)=a+b-2$.`) + R`<div class="callout">$x-1\mid P\iff r_1=0\iff a+b=2$ (Bézout, mục 3.5).</div>`,
            say: "Bước một. Horner lần một: hạ số một; a cộng một; b cộng a cộng một; trừ năm cộng a cộng b cộng một, bằng a cộng b trừ bốn; số dư hai cộng a cộng b trừ bốn, bằng a cộng b trừ hai. Theo định lý Bézout, P chia hết cho x trừ một thì số dư bằng không, tức a cộng b bằng hai." },
          { html: ST(2, R`Thương $Q_1=x^3+(a+1)x^2+(a+b+1)x+(a+b-4)$. <b>Horner lần 2:</b> số dư là $Q_1(1)=1+(a+1)+(a+b+1)+(a+b-4)=3a+2b-1$.`) + R`<div class="callout">Nghiệm bội $\ge2$ cần thêm $Q_1(1)=0\iff3a+2b=1$.</div>`,
            say: "Bước hai. Chia tiếp thương Q một cho x trừ một. Số dư chính là Q một tại x bằng một, bằng một cộng a cộng một cộng a cộng b cộng một cộng a cộng b trừ bốn, tức ba a cộng hai b trừ một. Điều kiện thứ hai: số dư này cũng bằng không, nên ba a cộng hai b bằng một." },
          { html: ST(3, R`$\begin{cases}a+b=2\\3a+2b=1\end{cases}$: $b=2-a$ ⇒ $3a+4-2a=1\Rightarrow a=-3$, $b=5$.`),
            say: "Bước ba. Giải hệ. Từ a cộng b bằng hai, b bằng hai trừ a. Thế vào ba a cộng hai b bằng một: ba a cộng bốn trừ hai a bằng một, suy ra a bằng trừ ba, và b bằng năm." },
          { html: ST(4, R`$Q_1=x^3-2x^2+3x-2$; Horner (hệ số $1,-2,3,-2$): $1,\ -1,\ 2,\ \mathbf0$ ⇒ $P=(x-1)^2(x^2-x+2)$.`) + R`<div class="callout">Kiểm tra: $(x^2-2x+1)(x^2-x+2)=x^4-3x^3+5x^2-5x+2$ ✓.</div>`,
            say: "Bước bốn. Thay a, b, thương Q một là x mũ ba trừ hai x bình cộng ba x trừ hai. Horner tiếp: hạ một; trừ hai cộng một bằng trừ một; ba trừ một bằng hai; trừ hai cộng hai bằng không. Thương là x bình trừ x cộng hai, nên P bằng x trừ một bình phương nhân x bình trừ x cộng hai. Nhân lại ra đúng đa thức ban đầu." },
          { html: ST(5, R`$x^2-x+2$: $\Delta=1-8=-7\lt0$ ⇒ <b>bất khả quy trên $\mathbb R$</b>; trên $\mathbb C$: nghiệm $x=\dfrac{1\pm i\sqrt7}2$.`) + ANS(R`a) $a=-3$, $b=5$. Trên $\mathbb R$: $P=(x-1)^2(x^2-x+2)$. Trên $\mathbb C$: $P=(x-1)^2\Big(x-\dfrac{1+i\sqrt7}2\Big)\Big(x-\dfrac{1-i\sqrt7}2\Big)$.`) + WT("Câu b: số dư khi chia $x^{2026}$ cho $(x-1)^2(x+1)$. Số dư có dạng gì? Thay những giá trị nào?"),
            say: "Bước năm. Tam thức x bình trừ x cộng hai có delta bằng một trừ tám, bằng trừ bảy, âm, nên bất khả quy trên tập số thực; trên tập số phức có hai nghiệm một cộng trừ i căn bảy, chia hai. Đáp số câu a ghi trên màn hình. Câu b: số chia bậc ba thì số dư có dạng gì, và vì một là nghiệm kép nên cần thêm gì? Em dừng lại suy nghĩ.", wait: 45 },
          { html: ST(1, R`Số chia bậc 3 ⇒ số dư bậc $\le2$ (mục 3.3): $x^{2026}=(x-1)^2(x+1)Q(x)+\alpha x^2+\beta x+\gamma$.`) + ST(2, R`$x=1$: $\alpha+\beta+\gamma=1$. $\quad x=-1$: $(-1)^{2026}=1$ nên $\alpha-\beta+\gamma=1$.`),
            say: "Bước một. Số dư bậc không quá hai: anpha x bình cộng beta x cộng gamma. Bước hai. Thay x bằng một, phần có thừa số x trừ một biến mất, ta có anpha cộng beta cộng gamma bằng một. Thay x bằng trừ một, trừ một mũ chẵn bằng một, phần có thừa số x cộng một biến mất, ta có anpha trừ beta cộng gamma bằng một." },
          { html: ST(3, R`Đạo hàm hai vế: $2026x^{2025}=\big[(x-1)^2(x+1)Q\big]'+2\alpha x+\beta$. Số hạng đầu còn thừa số $x-1$ ⇒ bằng 0 tại $x=1$ ⇒ $2\alpha+\beta=2026$.`),
            say: "Bước ba. Một là nghiệm kép nên cần thêm phương trình từ đạo hàm. Đạo hàm hai vế: hai nghìn không trăm hai mươi sáu x mũ hai nghìn không trăm hai mươi lăm bằng đạo hàm của phần chia hết, cộng hai anpha x cộng beta. Đạo hàm của x trừ một bình phương nhân một đa thức vẫn còn thừa số x trừ một, nên tại x bằng một bằng không. Vậy hai anpha cộng beta bằng hai nghìn không trăm hai mươi sáu." },
          { html: ST(4, R`Trừ hai phương trình đầu: $2\beta=0\Rightarrow\beta=0$; $2\alpha=2026\Rightarrow\alpha=1013$; $\gamma=1-1013=-1012$.`) + ANS(R`b) Số dư là $1013x^2-1012$.`),
            say: "Bước bốn. Trừ hai phương trình đầu: hai beta bằng không, beta bằng không. Khi đó hai anpha bằng hai nghìn không trăm hai mươi sáu, anpha bằng một nghìn không trăm mười ba, và gamma bằng một trừ một nghìn không trăm mười ba, bằng trừ một nghìn không trăm mười hai. Số dư là một nghìn không trăm mười ba x bình trừ một nghìn không trăm mười hai." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB([[R`Horner hai lần / lập hệ điều kiện`, "0,25"], [R`$a=-3$, $b=5$`, "0,25"], [R`Phân tích trên $\mathbb R$ và $\mathbb C$`, "0,5"], [R`Số dư $1013x^2-1012$`, "0,5"]], "1,5") + R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Chỉ dùng $P(1)=0$ rồi dừng: thiếu điều kiện thứ hai của nghiệm <b>bội</b>.<br>② Câu b: chỉ thay $x=1,-1$ (2 phương trình, 3 ẩn) — phải thêm đạo hàm.<br>③ Trên $\mathbb C$ thiếu một nghiệm liên hợp.</div>`,
            say: "Thang điểm câu ba: Horner hai lần, không phẩy hai mươi lăm; a bằng trừ ba, b bằng năm, không phẩy hai mươi lăm; phân tích trên tập số thực và số phức, không phẩy năm; số dư, không phẩy năm. Bẫy: chỉ dùng P của một bằng không rồi dừng, thiếu điều kiện thứ hai của nghiệm bội; ở câu b chỉ có hai phương trình cho ba ẩn nên phải dùng đạo hàm; và phân tích trên tập số phức mà thiếu một nghiệm liên hợp." }
        ]}
      ]},

      /* ================= CÂU 4 ================= */
      { sec: "Câu 4", title: "Ánh xạ tuyến tính trên không gian đa thức", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: QB("Câu 4 · 2 điểm · Chương 4", R`Cho $f:\mathbb R_3[X]\to\mathbb R_3[X]$, $f(p)=p(X+1)-p(X)$ ($\mathbb R_3[X]$: đa thức hệ số thực bậc $\le3$).<br>a) Chứng minh $f$ tuyến tính. Tìm ma trận của $f$ trong cơ sở $\{1,X,X^2,X^3\}$.<br>b) Tìm một cơ sở và số chiều của $\operatorname{Ker}f$, $\operatorname{Im}f$.<br>c) Tìm $p$ thỏa $p(0)=0$ và $f(p)=X^2$. Từ đó suy ra công thức tính $1^2+2^2+\cdots+n^2$.`),
            say: "Câu bốn, chương bốn. Cho ánh xạ f trên không gian đa thức bậc nhỏ hơn hoặc bằng ba, f của p bằng p của x cộng một trừ p của x. Câu a: chứng minh f tuyến tính và tìm ma trận trong cơ sở chính tắc. Câu b: tìm cơ sở và số chiều của hạt nhân và ảnh. Câu c: tìm đa thức p có p của không bằng không và f của p bằng x bình, từ đó suy ra công thức tổng bình phương một đến n." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c4">Chương 4 · mục 1.1</span><span class="chip c4">1.3</span><span class="chip c4">2.2</span></div><div class="box thm"><span class="lbl">Ma trận của $f$ (mục 2.2)</span>Tính $f$ của từng vector cơ sở; <b>tọa độ</b> của ảnh viết thành <b>cột</b>.</div><div class="box"><span class="lbl">Ker, Im (mục 1.3)</span>$\operatorname{Ker}f=\{p:f(p)=0\}$; $\operatorname{Im}f=L\big(f(\text{cơ sở})\big)$; $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim\mathbb R_3[X]=4$.</div><div class="box"><span class="lbl">Nền</span>$(X+1)^2=X^2+2X+1$; $(X+1)^3=X^3+3X^2+3X+1$; $\sum_{k=1}^n(u_{k+1}-u_k)=u_{n+1}-u_1$.</div>`,
            say: "Dạng bài: ánh xạ tuyến tính trên không gian đa thức. Chứng minh tuyến tính là kiểm tra f của anpha p cộng beta q bằng anpha f của p cộng beta f của q, mục một chấm một. Ma trận lập bằng cách tính f của từng vector cơ sở rồi xếp tọa độ ảnh thành cột, mục hai chấm hai. Mục một chấm ba: hạt nhân là các p có f của p bằng không, ảnh sinh bởi ảnh của cơ sở, và hai số chiều cộng lại bằng bốn. Câu c dùng tổng xếp ống lồng." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: WT("Em hãy tự làm câu a: chứng minh tuyến tính, tính $f(1),f(X),f(X^2),f(X^3)$, lập ma trận.") + QB("Gợi ý", R`Dùng $(X+1)^2$, $(X+1)^3$. Ma trận lập theo <b>cột</b>.`),
            say: "Em dừng lại tự làm câu a. Chứng minh tuyến tính từ định nghĩa, tính ảnh bốn vector cơ sở bằng hằng đẳng thức, rồi xếp tọa độ ảnh thành cột. Làm xong em bấm tiếp.", wait: 120 },
          { html: ST(1, R`$f(\alpha p+\beta q)=(\alpha p+\beta q)(X+1)-(\alpha p+\beta q)(X)=\alpha\big[p(X+1)-p(X)\big]+\beta\big[q(X+1)-q(X)\big]=\alpha f(p)+\beta f(q)$. Ngoài ra $\deg f(p)\le3$ nên $f$ đi vào $\mathbb R_3[X]$ ⇒ $f$ tuyến tính.`),
            say: "Bước một. Lấy hai đa thức p, q và hai số anpha, beta. Giá trị của anpha p cộng beta q tại x cộng một trừ tại x bằng anpha nhân p tại x cộng một trừ p tại x, cộng beta nhân q tại x cộng một trừ q tại x. Đó là anpha f của p cộng beta f của q. Và f của p vẫn bậc không quá ba, nên f đi vào cùng không gian. Vậy f tuyến tính." },
          { html: ST(2, R`$f(1)=0$; $\ f(X)=(X+1)-X=1$; $\ f(X^2)=(X+1)^2-X^2=2X+1$; $\ f(X^3)=(X+1)^3-X^3=3X^2+3X+1$.`),
            say: "Bước hai. Tính ảnh của bốn vector cơ sở. f của một bằng không. f của x bằng một. f của x bình bằng x cộng một bình trừ x bình, bằng hai x cộng một. f của x mũ ba bằng ba x bình cộng ba x cộng một." },
          { html: ST(3, R`Tọa độ theo $\{1,X,X^2,X^3\}$ xếp thành <b>cột</b>: cột 1 $=(0,0,0,0)$; cột 2 $=(1,0,0,0)$; cột 3 $=(1,2,0,0)$; cột 4 $=(1,3,3,0)$.`) + ANS(R`a) $M=\begin{pmatrix}0&1&1&1\\0&0&2&3\\0&0&0&3\\0&0&0&0\end{pmatrix}$.`) + WT("Câu b: tìm $\\operatorname{Ker}f$, $\\operatorname{Im}f$."),
            say: "Bước ba. Viết tọa độ từng ảnh thành một cột: ảnh của một có tọa độ toàn không; ảnh của x là một, không, không, không; ảnh của x bình là một, hai, không, không; ảnh của x mũ ba là một, ba, ba, không. Ghép lại được ma trận tam giác trên như trên màn hình. Câu b: em dừng lại tự tìm hạt nhân và ảnh nhé. Gợi ý: hạt nhân là nghiệm của M nhân tọa độ bằng không.", wait: 30 },
          { html: ST(1, R`$p=a_0+a_1X+a_2X^2+a_3X^3\in\operatorname{Ker}f\iff\begin{cases}a_1+a_2+a_3=0\\2a_2+3a_3=0\\3a_3=0\end{cases}\iff a_1=a_2=a_3=0$.`) + R`<div class="callout">$\operatorname{Ker}f=\{a_0\}=L(1)$ (đa thức hằng): cơ sở $\{1\}$, $\dim=1$.</div>`,
            say: "Bước một. Đa thức p thuộc hạt nhân khi M nhân vector tọa độ bằng không, cho ba phương trình. Giải từ dưới lên: ba a ba bằng không nên a ba bằng không; rồi a hai bằng không; rồi a một bằng không; còn a không tự do. Hạt nhân gồm các đa thức hằng, cơ sở là đa thức một, số chiều một. Hợp lý vì tịnh tiến không làm đổi hằng số." },
          { html: ST(2, R`$\operatorname{Im}f=L\big(1,\ 2X+1,\ 3X^2+3X+1\big)$ (bỏ $f(1)=0$). Ba đa thức bậc $0,1,2$ khác nhau ⇒ ĐLTT ⇒ cơ sở; $\dim\operatorname{Im}f=3$, $\operatorname{Im}f=\mathbb R_2[X]$.`) + R`<div class="callout">Kiểm tra mục 1.3: $1+3=4=\dim\mathbb R_3[X]$ ✓.</div>` + ANS(R`b) $\operatorname{Ker}f=L(1)$, $\dim=1$; $\operatorname{Im}f=\mathbb R_2[X]$, cơ sở $\{1,\,2X+1,\,3X^2+3X+1\}$, $\dim=3$.`) + WT("Câu c: $p(0)=0$, $f(p)=X^2$; đặt $p=aX^3+bX^2+cX$."),
            say: "Bước hai. Ảnh sinh bởi ảnh của cơ sở, bỏ f của một bằng không. Ba đa thức còn lại có bậc không, một, hai, khác nhau nên độc lập tuyến tính, là cơ sở của ảnh, số chiều ba, và ảnh chính là không gian đa thức bậc không quá hai. Kiểm tra: một cộng ba bằng bốn. Câu c: p của không bằng không nên p có dạng a x mũ ba cộng b x bình cộng c x. Em dừng lại tự làm nhé.", wait: 45 },
          { html: ST(1, R`Theo câu a: $f(p)=a(3X^2+3X+1)+b(2X+1)+c=3aX^2+(3a+2b)X+(a+b+c)$. Đồng nhất với $X^2$: $3a=1$; $3a+2b=0$; $a+b+c=0$.`),
            say: "Bước một. Dùng ảnh đã tính ở câu a: f của p bằng a nhân ba x bình cộng ba x cộng một, cộng b nhân hai x cộng một, cộng c. Gom lại: ba a x bình, cộng ba a cộng hai b nhân x, cộng a cộng b cộng c. Đồng nhất với x bình: hệ số x bình bằng một, hệ số x và hằng số bằng không. Ta có ba a bằng một; ba a cộng hai b bằng không; a cộng b cộng c bằng không." },
          { html: ST(2, R`$a=\dfrac13$; $\ 1+2b=0\Rightarrow b=-\dfrac12$; $\ \dfrac13-\dfrac12+c=0\Rightarrow c=\dfrac16$. $\ p=\dfrac{2X^3-3X^2+X}6=\dfrac{X(X-1)(2X-1)}{6}$.`),
            say: "Bước hai. Từ ba a bằng một, a bằng một phần ba. Thế vào phương trình hai: một cộng hai b bằng không, b bằng trừ một phần hai. Phương trình ba: một phần ba trừ một phần hai cộng c bằng không, c bằng một phần sáu. Quy đồng: p bằng hai x mũ ba trừ ba x bình cộng x, chia sáu, và phân tích được thành x nhân x trừ một nhân hai x trừ một, chia sáu." },
          { html: ST(3, R`Với mỗi số nguyên $k$: $k^2=f(p)(k)=p(k+1)-p(k)$. Cộng $k=1$ đến $n$, các số hạng triệt tiêu xen kẽ: $$1^2+2^2+\cdots+n^2=p(n+1)-p(1)=\dfrac{(n+1)n(2n+1)}6-0.$$`) + ANS(R`c) $p=\dfrac{X(X-1)(2X-1)}6$; $\ 1^2+2^2+\cdots+n^2=\dfrac{n(n+1)(2n+1)}6$.`),
            say: "Bước ba. Vì f của p bằng x bình, thay x bằng số nguyên k: k bình bằng p của k cộng một trừ p của k. Cộng với k từ một đến n, các số hạng ở giữa triệt tiêu, chỉ còn p của n cộng một trừ p của một. p của một bằng không. p của n cộng một bằng n cộng một nhân n nhân hai n cộng một, chia sáu. Ta thu được công thức quen thuộc: tổng bình phương bằng n nhân n cộng một nhân hai n cộng một, chia sáu." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB([[R`Chứng minh tuyến tính`, "0,25"], [R`Ma trận đúng`, "0,5"], [R`$\operatorname{Ker}f$ đúng`, "0,25"], [R`$\operatorname{Im}f$ đúng`, "0,25"], [R`Tìm đúng $p$`, "0,5"], [R`Suy ra công thức tổng`, "0,25"]], "2") + R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Xếp tọa độ ảnh thành <b>dòng</b> thay vì <b>cột</b> (ma trận bị chuyển vị).<br>② Quên rằng $\operatorname{Ker}f$ là các hằng số, nên phải ép $p(0)=0$ để $p$ duy nhất.<br>③ Không ghi rõ “thay $X=k$ rồi cộng $k=1..n$”.</div>`,
            say: "Thang điểm câu bốn, tổng hai điểm: chứng minh tuyến tính không phẩy hai mươi lăm; ma trận không phẩy năm; hạt nhân không phẩy hai mươi lăm; ảnh không phẩy hai mươi lăm; tìm đúng p không phẩy năm; suy ra công thức tổng không phẩy hai mươi lăm. Bẫy: xếp tọa độ ảnh thành dòng thay vì cột; quên rằng hạt nhân là các hằng số nên phải ép p của không bằng không; và quên ghi rõ bước thay x bằng k rồi cộng." }
        ]}
      ]},

      /* ================= CÂU 5 ================= */
      { sec: "Câu 5", title: "Đường thẳng và mặt phẳng: giao điểm, góc, hình chiếu", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: QB("Câu 5 · 1,5 điểm · Chương 1", R`Trong $Oxyz$ cho $d:\ \dfrac{x-1}{2}=\dfrac{y+1}{1}=\dfrac{z-2}{-1}$ và $(P):\ x+2y+z-4=0$.<br>a) Chứng minh $d$ cắt $(P)$. Tìm giao điểm $I$ và góc giữa $d$ và $(P)$.<br>b) Viết phương trình hình chiếu vuông góc $d'$ của $d$ lên $(P)$.<br>c) Viết phương trình đường thẳng $\Delta$ nằm trong $(P)$, đi qua $I$ và vuông góc với $d$.`),
            say: "Câu năm, chương một. Trong không gian Oxyz cho đường thẳng d: x trừ một trên hai bằng y cộng một trên một bằng z trừ hai trên trừ một, và mặt phẳng P: x cộng hai y cộng z trừ bốn bằng không. Câu a: chứng minh d cắt P, tìm giao điểm I và góc giữa d với P. Câu b: viết phương trình hình chiếu vuông góc d phẩy của d lên P. Câu c: viết phương trình đường thẳng denta nằm trong P, đi qua I và vuông góc với d." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Chương 1 · mục 3.5, 3.6</span><span class="chip c1">4.1 · 4.2 · 4.3</span></div><div class="box thm"><span class="lbl">Vị trí, góc (mục 4.3)</span>$\vec u$: chỉ phương của $d$; $\vec n$: pháp tuyến của $(P)$. $d$ cắt $(P)\iff\vec u\cdot\vec n\neq0$; góc đường–mặt: $\sin\varphi=\dfrac{|\vec u\cdot\vec n|}{\|\vec u\|\|\vec n\|}$.</div><div class="box"><span class="lbl">Tích hữu hướng (mục 3.6)</span>$[\vec a,\vec b]=(a_2b_3-a_3b_2;\ a_3b_1-a_1b_3;\ a_1b_2-a_2b_1)\perp\vec a,\vec b$.</div><div class="callout"><b>$d'$</b> = $(P)\cap(Q)$, với $(Q)\supset d$, $(Q)\perp(P)$, pháp tuyến của $(Q)$ là $[\vec u,\vec n]$.</div>`,
            say: "Dạng bài: vị trí tương đối, góc và hình chiếu đường thẳng lên mặt phẳng, mục bốn chấm một đến bốn chấm ba chương một. Đường thẳng cắt mặt phẳng khi tích vô hướng u với n khác không. Sin của góc giữa đường và mặt bằng giá trị tuyệt đối tích vô hướng chia tích hai độ dài. Tích hữu hướng cho vector vuông góc với cả hai vector. Hình chiếu d phẩy là giao tuyến của P với mặt phẳng Q chứa d và vuông góc P, pháp tuyến của Q là tích hữu hướng u với n." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: WT("Em hãy tự làm câu a: chứng minh cắt, tìm $I$, tính góc.") + QB("Gợi ý", R`$\vec u$ lấy từ mẫu số của $d$, $\vec n$ từ hệ số của $(P)$. Thế tham số vào $(P)$.`),
            say: "Em dừng lại tự làm câu a. Lấy vector chỉ phương và vector pháp tuyến, tính tích vô hướng. Viết d dạng tham số rồi thế vào phương trình mặt phẳng để tìm giao điểm. Cuối cùng dùng công thức sin để tìm góc.", wait: 120 },
          { html: ST(1, R`$d$ qua $A(1;-1;2)$, $\vec u=(2;1;-1)$; $(P)$ có $\vec n=(1;2;1)$. $\vec u\cdot\vec n=2+2-1=3\neq0$ ⇒ $d$ cắt $(P)$.`),
            say: "Bước một. Đường thẳng d đi qua A một, trừ một, hai, chỉ phương u bằng hai, một, trừ một. Mặt phẳng P có pháp tuyến n bằng một, hai, một. Tích vô hướng bằng hai cộng hai trừ một, bằng ba, khác không, nên d không song song và không nằm trong P, tức d cắt P." },
          { html: ST(2, R`$x=1+2t,\ y=-1+t,\ z=2-t$. Thế vào $(P)$: $(1+2t)+2(-1+t)+(2-t)-4=3t-3=0\Rightarrow t=1\Rightarrow I(3;0;1)$.`),
            say: "Bước hai. Viết d dạng tham số rồi thế vào P. Hệ số của t: hai cộng hai trừ một bằng ba. Hằng số: một trừ hai cộng hai trừ bốn bằng trừ ba. Vậy ba t trừ ba bằng không, t bằng một. Giao điểm I là ba, không, một. Thử vào P: ba cộng không cộng một trừ bốn bằng không, đúng." },
          { html: ST(3, R`$\|\vec u\|=\|\vec n\|=\sqrt6$; $\ \sin\varphi=\dfrac{|\vec u\cdot\vec n|}{\|\vec u\|\|\vec n\|}=\dfrac3{\sqrt6\cdot\sqrt6}=\dfrac12\Rightarrow\varphi=30^\circ$.`) + ANS(R`a) $I(3;0;1)$; góc $(d,(P))=30^\circ$.`) + WT("Câu b: lập $(Q)$ rồi lấy giao tuyến với $(P)$."),
            say: "Bước ba. Hai vector u và n đều có độ dài căn sáu. Sin của góc bằng ba chia căn sáu nhân căn sáu, bằng một phần hai, nên góc bằng ba mươi độ. Nhớ dùng sin chứ không dùng cos. Câu b: em dừng lại tự lập mặt phẳng Q chứa d vuông góc P, rồi lấy giao tuyến với P.", wait: 45 },
          { html: ST(1, R`$[\vec u,\vec n]=\big(1\cdot1-(-1)\cdot2;\ (-1)\cdot1-2\cdot1;\ 2\cdot2-1\cdot1\big)=(3;-3;3)$ ⇒ chọn $\vec n_Q=(1;-1;1)$.`) + ST(2, R`$(Q)$ qua $A(1;-1;2)$: $(x-1)-(y+1)+(z-2)=0\iff x-y+z-4=0$.`),
            say: "Bước một. Tích hữu hướng u với n: thành phần một là một nhân một trừ trừ một nhân hai, bằng ba; thành phần hai là trừ một trừ hai, bằng trừ ba; thành phần ba là bốn trừ một, bằng ba. Chọn pháp tuyến của Q là một, trừ một, một. Bước hai. Mặt phẳng Q đi qua A: x trừ một, trừ y cộng một, cộng z trừ hai bằng không, tức x trừ y cộng z trừ bốn bằng không." },
          { html: ST(3, R`Chỉ phương $d'$: $[\vec n,\vec n_Q]=\big(2\cdot1-1\cdot(-1);\ 1\cdot1-1\cdot1;\ 1\cdot(-1)-2\cdot1\big)=(3;0;-3)\parallel(1;0;-1)$. $I\in d\subset(Q)$ và $I\in(P)$ ⇒ $d'$ qua $I$.`) + ANS(R`b) $d':\ \begin{cases}x=3+t\\y=0\\z=1-t\end{cases}$`),
            say: "Bước ba. Hình chiếu d phẩy nằm trong cả P lẫn Q nên chỉ phương vuông góc với cả hai pháp tuyến. Tích hữu hướng n với n Q ra ba, không, trừ ba, song song với một, không, trừ một. Điểm I nằm trên d, mà d nằm trong Q, và I nằm trong P, nên I thuộc d phẩy. Vậy x bằng ba cộng t, y bằng không, z bằng một trừ t." },
          { html: ST(4, R`<b>Kiểm tra bằng cách khác:</b> hình chiếu của $A$ lên $(P)$: $H=A-\dfrac{\vec n\cdot A-4}{\|\vec n\|^2}\vec n=\Big(\tfrac32;0;\tfrac52\Big)$ nằm trên $d'$ với $t=-\tfrac32$ ✓.`) + WT(R`Câu c: $\Delta\subset(P)$, $I\in\Delta$, $\Delta\perp d$. Chỉ phương của $\Delta$ vuông góc với những vector nào?`),
            say: "Kiểm tra bằng cách khác: hình chiếu của A lên P là H ba phần hai, không, năm phần hai, và nó nằm trên d phẩy ứng với t bằng trừ ba phần hai. Khớp. Câu c: chỉ phương của denta phải vuông góc với những vector nào? Em dừng lại suy nghĩ rồi tìm nó.", wait: 30 },
          { html: ST(1, R`$\Delta\subset(P)$ ⇒ chỉ phương $\perp\vec n$; $\Delta\perp d$ ⇒ chỉ phương $\perp\vec u$ ⇒ chọn $[\vec u,\vec n]\parallel(1;-1;1)$. $\Delta$ qua $I(3;0;1)$.`) + R`<div class="callout">Kiểm tra: $(3+t)+2(-t)+(1+t)-4=0$ ✓; $(1,-1,1)\cdot(2,1,-1)=0$ ✓.</div>` + ANS(R`c) $\Delta:\ \dfrac{x-3}{1}=\dfrac{y}{-1}=\dfrac{z-1}{1}$.`),
            say: "Denta nằm trong P nên chỉ phương vuông góc với n; denta vuông góc d nên chỉ phương vuông góc với u. Vậy chỉ phương là tích hữu hướng u với n, đã tính ở câu b, song song với một, trừ một, một. Denta đi qua I ba, không, một. Kiểm tra: điểm ba cộng t, trừ t, một cộng t thỏa phương trình P, và tích vô hướng với u bằng không. Đúng." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB([[R`Chứng minh cắt, tìm $I$`, "0,25"], [R`Góc $30^\circ$`, "0,25"], [R`Mặt phẳng $(Q)$`, "0,25"], [R`Phương trình $d'$`, "0,5"], [R`Phương trình $\Delta$`, "0,25"]], "1,5") + R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Dùng $\cos$ thay $\sin$ ở góc đường–mặt (ra $60^\circ$).<br>② Viết chỉ phương của $d'$ mà quên nêu điểm đi qua.<br>③ Nhầm hình chiếu của đường thẳng là một điểm.</div>`,
            say: "Thang điểm câu năm: chứng minh cắt và tìm I, góc ba mươi độ, mặt phẳng Q, mỗi ý không phẩy hai mươi lăm; phương trình d phẩy không phẩy năm; phương trình denta không phẩy hai mươi lăm. Bẫy: dùng cos thay cho sin, ra sáu mươi độ; viết chỉ phương của hình chiếu mà quên nêu điểm đi qua; và nhầm hình chiếu của một đường thẳng là một điểm, trong khi nó là một đường thẳng." }
        ]}
      ]},

      /* ================= CÂU 6 ================= */
      { sec: "Câu 6", title: "Hệ vector có tham số: độc lập tuyến tính, hạng, bổ sung cơ sở", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: QB("Câu 6 · 1,5 điểm · Chương 3", R`Trong $\mathbb R^4$ cho $a_1=(1,1,0,1)$, $a_2=(1,2,1,0)$, $a_3=(2,3,1,m)$, $a_4=(1,0,m,2)$.<br>a) Tìm $m$ để $\{a_1,a_2,a_3,a_4\}$ là một cơ sở của $\mathbb R^4$.<br>b) Với $m=1$: tìm hạng và một cơ sở của $L(a_1,a_2,a_3,a_4)$, chỉ ra một hệ thức phụ thuộc tuyến tính; bổ sung cơ sở đó thành cơ sở của $\mathbb R^4$.`),
            say: "Câu sáu, chương ba. Trong R bốn cho bốn vector: a một bằng một, một, không, một; a hai bằng một, hai, một, không; a ba bằng hai, ba, một, m; a bốn bằng một, không, m, hai. Câu a: tìm m để bốn vector là một cơ sở của R bốn. Câu b: với m bằng một, tìm hạng và một cơ sở của không gian sinh, chỉ ra một hệ thức phụ thuộc, và bổ sung thành cơ sở của R bốn." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c3">Chương 3 · mục 2.2</span><span class="chip c3">2.4</span><span class="chip c3">2.6</span><span class="chip c3">3.2</span></div><div class="box thm"><span class="lbl">Mệnh đề 2.4</span>$n$ vector trong không gian $n$ chiều: <b>cơ sở $\iff$ ĐLTT $\iff$ hạng $=n$</b>. Hạng của hệ vector = số dòng khác 0 sau khử Gauss (mục 2.6).</div><div class="box"><span class="lbl">Mẹo</span>• Khử Gauss, <b>ghi lại</b> mỗi dòng mới là tổ hợp của $a_i$ nào; dòng triệt tiêu ⇒ <b>hệ thức phụ thuộc</b>.<br>• Bổ sung thành cơ sở: thêm $e_j$ ở những <b>cột không có phần tử trụ</b>.</div>`,
            say: "Dạng bài: hệ vector có tham số trong R bốn. Mệnh đề hai chấm bốn: n vector trong không gian n chiều là cơ sở khi và chỉ khi độc lập tuyến tính, khi và chỉ khi hạng bằng n. Hạng bằng số dòng khác không sau khử Gauss khi xếp vector thành dòng. Hai mẹo: khi khử Gauss hãy ghi lại mỗi dòng mới là tổ hợp của những a i nào, dòng triệt tiêu cho ta hệ thức phụ thuộc; và để bổ sung thành cơ sở, thêm vector chính tắc ở cột không có phần tử trụ." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: WT("Em hãy tự làm câu a: xếp thành dòng, khử Gauss, kết luận theo $m$.") + QB("Gợi ý", R`Dùng $a_1$ làm dòng trụ; ghi chú mỗi dòng mới là tổ hợp nào của $a_i$.`),
            say: "Em dừng lại tự làm câu a. Xếp bốn vector thành bốn dòng, khử Gauss, và ghi lại mỗi dòng mới biểu diễn qua các vector ban đầu như thế nào. Làm xong em bấm tiếp.", wait: 120 },
          { html: ST(1, R`Trụ $a_1=(1,1,0,1)$: $a_2-a_1=(1,2,1,0)-(1,1,0,1)=(0,\,1,\,1,\,-1)$.`),
            say: "Bước một. Dòng trụ là a một. A hai trừ a một: một trừ một bằng không, hai trừ một bằng một, một trừ không bằng một, không trừ một bằng trừ một. Được không, một, một, trừ một." },
          { html: ST(2, R`$a_3-2a_1=(2,3,1,m)-(2,2,0,2)=(0,\,1,\,1,\,m-2)$.`),
            say: "Bước hai. A ba trừ hai lần a một. Hai lần a một là hai, hai, không, hai. Trừ ra: không, một, một, m trừ hai." },
          { html: ST(3, R`$a_4-a_1=(1,0,m,2)-(1,1,0,1)=(0,\,-1,\,m,\,1)$.`),
            say: "Bước ba. A bốn trừ a một, được không, trừ một, m, một." },
          { html: ST(4, R`<b>Khử cột 2</b> (trụ $(0,1,1,-1)=a_2-a_1$): $(a_3-2a_1)-(a_2-a_1)=a_3-a_1-a_2=(0,0,0,\,m-1)$.`),
            say: "Bước bốn. Khử cột hai. Lấy dòng của a ba trừ dòng trụ, tức a hai trừ a một. Kết quả là a ba trừ a một trừ a hai. Số học: không, không, một trừ một bằng không, và m trừ hai cộng một bằng m trừ một. Được không, không, không, m trừ một." },
          { html: ST(5, R`$(a_4-a_1)+(a_2-a_1)=a_4+a_2-2a_1=(0,0,\,m+1,\,0)$.`),
            say: "Bước năm. Với dòng của a bốn, cột hai là trừ một nên ta cộng dòng trụ. Kết quả là a bốn cộng a hai trừ hai a một, bằng không, không, m cộng một, không." },
          { html: R`<div class="box ex"><span class="lbl">Dạng bậc thang (đổi chỗ hai dòng cuối)</span>$\begin{pmatrix}1&1&0&1\\0&1&1&-1\\0&0&m+1&0\\0&0&0&m-1\end{pmatrix}$, $\ \det=-(m+1)(m-1)$.</div>` + ST(6, R`Cơ sở $\iff$ hạng $4\iff(m+1)(m-1)\neq0\iff m\neq\pm1$ (Mệnh đề 2.4).`) + ANS(R`a) $m\neq1$ và $m\neq-1$.`) + WT("Câu b: $m=1$. Tìm hạng, cơ sở, hệ thức phụ thuộc, bổ sung thành cơ sở."),
            say: "Đổi chỗ hai dòng cuối để có dạng bậc thang, hai phần tử trụ cuối là m cộng một và m trừ một. Bốn vector trong không gian bốn chiều là cơ sở khi hạng bằng bốn, tức cả hai phần tử trụ khác không: m khác một và m khác trừ một. Câu b: với m bằng một. Em dừng lại tự làm, nhìn lại các phép biến đổi đã ghi chú.", wait: 30 },
          { html: ST(1, R`$m=1$: dòng $a_3-a_1-a_2=(0,0,0,m-1)=\mathbf0$ ⇒ hệ thức $\boxed{a_3=a_1+a_2}$. Thử: $(1,1,0,1)+(1,2,1,0)=(2,3,1,1)$ ✓.`) + ST(2, R`Còn các dòng $(1,1,0,1),(0,1,1,-1),(0,0,2,0)$ khác 0, dạng bậc thang ⇒ $\operatorname{rank}=3$.`),
            say: "Với m bằng một, dòng a ba trừ a một trừ a hai bằng không hoàn toàn, nên a ba bằng a một cộng a hai. Thử: một, một, không, một cộng một, hai, một, không, bằng hai, ba, một, một, đúng bằng a ba. Còn lại ba dòng khác không ở dạng bậc thang, nên hạng bằng ba." },
          { html: ST(3, R`Ba dòng đó là $a_1,\ a_2-a_1,\ a_4+a_2-2a_1$ ⇒ cùng sinh $L(a_1,a_2,a_4)$, hạng 3 ⇒ <b>cơ sở $\{a_1,a_2,a_4\}$</b> (loại $a_3$ vì phụ thuộc).`),
            say: "Ba dòng khác không lần lượt là a một, a hai trừ a một, và a bốn cộng a hai trừ hai a một. Chúng cùng sinh ra không gian sinh bởi a một, a hai, a bốn và có hạng ba. Vậy a một, a hai, a bốn độc lập tuyến tính và là một cơ sở. Vector a ba bị loại vì phụ thuộc a một và a hai." },
          { html: ST(4, R`Phần tử trụ ở cột 1, 2, 3 ⇒ cột 4 chưa có trụ ⇒ thêm $e_4=(0,0,0,1)$: $(1,1,0,1),(0,1,1,-1),(0,0,2,0),(0,0,0,1)$ bậc thang, $\det=2\neq0$.`) + ANS(R`b) Hạng $3$; cơ sở $\{a_1,a_2,a_4\}$; $a_3=a_1+a_2$; bổ sung $e_4$ được cơ sở $\{a_1,a_2,a_4,e_4\}$ của $\mathbb R^4$.`),
            say: "Bổ sung thành cơ sở. Phần tử trụ nằm ở cột một, hai, ba nên cột bốn chưa có trụ, ta thêm e bốn bằng không, không, không, một. Bốn dòng khi đó ở dạng bậc thang với bốn phần tử trụ, định thức bằng hai, khác không, nên a một, a hai, a bốn, e bốn là một cơ sở của R bốn. Tóm lại câu b: hạng ba, cơ sở a một a hai a bốn, hệ thức a ba bằng a một cộng a hai." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: RB([[R`Khử Gauss đúng, điều kiện $m\neq\pm1$`, "0,5"], [R`Hạng 3, cơ sở và hệ thức khi $m=1$`, "0,5"], [R`Bổ sung thành cơ sở có giải thích`, "0,5"]], "1,5") + R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>① Chỉ loại $m=1$, quên $m=-1$ (dòng $(0,0,m+1,0)$ bằng 0 khi $m=-1$).<br>② Chọn cơ sở $\{a_1,a_2,a_3\}$ khi $m=1$ — sai vì $a_3=a_1+a_2$.<br>③ Bổ sung $e_j$ trùng cột đã có trụ.</div><div class="callout">💡 Với $m=-1$: $a_4+a_2-2a_1=0$ ⇒ $a_4=2a_1-a_2$.</div>`,
            say: "Thang điểm câu sáu, mỗi ý không phẩy năm: khử Gauss và điều kiện m khác cộng trừ một; hạng, cơ sở và hệ thức khi m bằng một; bổ sung thành cơ sở có giải thích. Bẫy: chỉ loại m bằng một mà quên m bằng trừ một; chọn cơ sở a một, a hai, a ba khi m bằng một là sai vì a ba bằng a một cộng a hai; và bổ sung vector chính tắc trùng cột đã có phần tử trụ. Nhân tiện, với m bằng trừ một, cùng cách đọc cho a bốn bằng hai a một trừ a hai." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Tổng ôn cả đề", scenes: [
        { title: "Những điều cần nhớ", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><th>Câu</th><th>Ý chính cần nhớ</th></tr><tr><td>1 · C2</td><td>Tham số: chỉ trừ dòng, không chia cho biểu thức chứa $m$; xét riêng giá trị làm trụ bằng 0.</td></tr><tr><td>2 · C5</td><td>$x_i=\dfrac{\det A_i}{\det A}$; $\det A=0$ ⇒ xét riêng (vô số nghiệm hoặc vô nghiệm).</td></tr><tr><td>3 · C0</td><td>Nghiệm bội: Horner hai lần hoặc $P(1)=P'(1)=0$; số dư bậc nhỏ hơn số chia.</td></tr></table>`,
            say: "Tổng ôn. Câu một, chương hai: có tham số thì chỉ trừ dòng, không chia cho biểu thức chứa m, rồi xét riêng các giá trị làm phần tử trụ bằng không. Câu hai, chương năm: Cramer có tử là định thức A i, mẫu là định thức A; định thức bằng không thì xét riêng. Câu ba, chương không: nghiệm bội dùng Horner hai lần hoặc đạo hàm; số dư có bậc nhỏ hơn số chia." },
          { html: R`<table class="mini"><tr><th>Câu</th><th>Ý chính cần nhớ</th></tr><tr><td>4 · C4</td><td>Tọa độ ảnh xếp thành <b>cột</b>; $\dim\operatorname{Ker}+\dim\operatorname{Im}=\dim$ không gian.</td></tr><tr><td>5 · C1</td><td>$\sin\varphi=\dfrac{|\vec u\cdot\vec n|}{\|\vec u\|\|\vec n\|}$; $d'=(P)\cap(Q)$, pháp tuyến $(Q)$ là $[\vec u,\vec n]$.</td></tr><tr><td>6 · C3</td><td>Khử Gauss ghi chú tổ hợp ⇒ hệ thức phụ thuộc; bổ sung $e_j$ ở cột không trụ.</td></tr></table><div class="callout">Cuối giờ: <b>luôn thử lại</b> nghiệm vào đề bài.</div>`,
            say: "Câu bốn, chương bốn: tọa độ của ảnh xếp thành cột, hai số chiều hạt nhân và ảnh cộng lại bằng số chiều không gian. Câu năm, chương một: dùng sin cho góc đường và mặt, hình chiếu là giao tuyến của P với mặt phẳng chứa d vuông góc P. Câu sáu, chương ba: khử Gauss kèm ghi chú để đọc hệ thức phụ thuộc, bổ sung vector chính tắc ở cột không có trụ. Cuối cùng, hãy luôn thử lại nghiệm. Chúc em làm bài tốt." }
        ]}
      ]}
    ]
  };
})();
