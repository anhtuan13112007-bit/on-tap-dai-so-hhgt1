/* Video giải bài — Chương 1, lt3: Bài tập trong lý thuyết (mục 3.6) — đẳng thức về độ dài tích hữu hướng */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["1/lt3"] = {
    id: "g-lt3", title: "Bài tập lý thuyết mục 3.6 — Chứng minh công thức độ dài tích hữu hướng: khai triển tọa độ, định thức Gram và ý nghĩa diện tích", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<h3>Bài tập lý thuyết — mục 3.6</h3><div class="box q"><span class="lbl">Đề bài</span>Chứng minh$$\|\vec u\times\vec v\|=\sqrt{\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2}$$và suy ra $\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\||\sin\varphi|$, $\varphi=(\widehat{\vec u,\vec v})$.</div>`,
            say: "Chào em. Đây là video bài tập lý thuyết ở mục ba chấm sáu, chương một. Đề yêu cầu chứng minh: độ dài tích hữu hướng của u và v bằng căn của bình phương độ dài u nhân bình phương độ dài v, trừ bình phương tích vô hướng. Sau đó suy ra công thức với sin của góc giữa hai vector." },
          { html: R`<div class="chips"><span class="chip c1">Phần 1: đẳng thức tọa độ</span><span class="chip c2">Phần 2: “suy ra” với $\sin\varphi$</span></div><div class="callout">Ta xuất phát từ <b>công thức tọa độ</b> của $\vec u\times\vec v$.</div>`,
            say: "Thầy gạch chân. Có hai phần, phần chứng minh và phần suy ra. Một điều phải nói rõ ngay từ đầu: ta xuất phát từ cái gì. Video này lấy công thức tọa độ của tích hữu hướng làm điểm xuất phát, không dùng sẵn công thức độ dài, vì độ dài chính là điều cần chứng minh." },
          { html: R`<div class="box thm"><span class="lbl">Đích đến (bình phương hai vế)</span>$$\|\vec u\times\vec v\|^2=\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2$$</div>`,
            say: "Cả hai vế đều không âm, nên chứng minh đẳng thức có căn tương đương với chứng minh đẳng thức sau khi bình phương: bình phương độ dài tích hữu hướng bằng tích hai bình phương độ dài trừ bình phương tích vô hướng. Làm việc với bình phương thì không còn dấu căn nào, chỉ còn đa thức." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Bài chứng minh đẳng thức vector", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Dạng 4: tích hữu hướng</span><span class="chip c2">Kiểu bài: chứng minh đẳng thức</span></div><div class="callout">Cách tự nhiên: viết <b>cả hai vế</b> theo tọa độ rồi so sánh.</div>`,
            say: "Nhận diện. Bài thuộc dạng bốn về tích hữu hướng, nhưng là bài chứng minh. Với đẳng thức vector đúng cho mọi u và v, hướng tự nhiên nhất là đặt tọa độ tổng quát, khai triển hai vế thành đa thức, rồi đối chiếu từng nhóm số hạng. Đẳng thức này có tên là đẳng thức Lagrange." },
          { html: R`<div class="chips"><span class="chip c1">Cách 1: khai triển tọa độ — Ch. I §3.3, §3.5, §3.6</span><span class="chip c2">Cách 2: định thức — Ch. I §3.7, Ch. V §2.1, §2.3</span><span class="chip c3">Cách 3: diện tích hình bình hành (ý nghĩa)</span></div>`,
            say: "Có ba cách nhìn. Cách một: khai triển tọa độ hai vế, chỉ cần hằng đẳng thức lớp tám. Cách hai: dùng định thức ở chương năm, gọn và đẹp. Cách ba: ý nghĩa diện tích hình bình hành, giúp nhớ công thức, nhưng thầy sẽ giải thích rõ khi nào nó không được coi là chứng minh." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Công cụ cho ba cách", scenes: [
        { title: "Tọa độ, độ dài, tích vô hướng, định thức", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.6 — tọa độ</span>Đặt $\vec w=\vec u\times\vec v$:<br>$w_1=u_2v_3-u_3v_2$<br>$w_2=u_3v_1-u_1v_3$<br>$w_3=u_1v_2-u_2v_1$</div>`,
            say: "Công cụ thứ nhất, công thức tọa độ. Đặt w bằng u nhân hữu hướng v. Thành phần một: u hai v ba trừ u ba v hai. Thành phần hai: u ba v một trừ u một v ba. Thành phần ba: u một v hai trừ u hai v một. Trong đó u một, u hai, u ba là tọa độ của u, tương tự với v." },
          { html: R`<div class="box thm"><span class="lbl">Ch. I §3.3 — độ dài</span>$\|\vec u\|^2=u_1^2+u_2^2+u_3^2$</div><div class="box thm"><span class="lbl">Ch. I §3.5 — tích vô hướng</span>$\langle\vec u,\vec v\rangle=u_1v_1+u_2v_2+u_3v_3$<br>$\langle\vec u,\vec v\rangle=\|\vec u\|\|\vec v\|\cos\varphi$</div>`,
            say: "Công cụ thứ hai. Bình phương độ dài bằng tổng bình phương các tọa độ. Tích vô hướng có hai dạng: dạng tọa độ là tổng các tích cùng vị trí, dạng hình học là tích hai độ dài nhân cos góc giữa hai vector. Dạng tọa độ dùng cho phần một, dạng hình học dùng cho phần suy ra." },
          { html: R`<div class="box thm"><span class="lbl">Lớp 8 và lớp 10</span>$(a-b)^2=a^2-2ab+b^2$<br>$(a+b+c)^2$ $=a^2+b^2+c^2+2(ab+bc+ca)$<br>$1-\cos^2\varphi=\sin^2\varphi$</div>`,
            say: "Ba công thức phổ thông. Bình phương một hiệu: a trừ b tất cả bình bằng a bình trừ hai a b cộng b bình. Bình phương tổng ba số: tổng ba bình phương cộng hai lần tổng ba tích đôi một. Và một trừ cos bình bằng sin bình. Cách một chỉ cần đúng ba công thức này." },
          { html: R`<div class="box thm"><span class="lbl">Cho Cách 2</span>Ch. I §3.7: $(\vec u,\vec v,\vec w)=\langle\vec u\times\vec v,\vec w\rangle$ $=\det M$, $M$ có 3 dòng $\vec u,\vec v,\vec w$.<br>Ch. V §2.1: $\det{}^tM=\det M$.<br>Ch. V §2.3: $\det(AB)=\det A\,\det B$.</div>`,
            say: "Công cụ cho cách hai. Tích hỗn hợp của u, v, w bằng tích vô hướng của u nhân hữu hướng v với w, và bằng định thức của ma trận M có ba dòng là ba vector đó. Ở chương năm: định thức của ma trận chuyển vị không đổi, và định thức của một tích bằng tích các định thức." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Khai triển tọa độ hai vế", title: "Vế trái: 6 bình phương và 3 tích chéo (≈ 5 phút)", scenes: [
        { title: "Vế trái", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Khai triển vế trái $w_1^2+w_2^2+w_3^2$. Khai triển vế phải. So sánh.</div>`,
            say: "Cách một, khai triển tọa độ hai vế. Em hãy dừng video và thử làm theo cách này trước. Viết bình phương độ dài w thành tổng ba bình phương, khai triển từng cái. Sau đó khai triển vế phải. Mẹo: ghi các số hạng bình phương thành một nhóm, các tích chéo thành một nhóm.", wait: 180 },
          { html: R`$$\|\vec u\times\vec v\|^2=w_1^2+w_2^2+w_3^2$$<div class="callout">Khai triển <b>từng bình phương một</b>, mỗi cái được 3 số hạng.</div>`,
            say: "Bắt đầu với vế trái. Theo công thức độ dài, bình phương độ dài của w bằng w một bình cộng w hai bình cộng w ba bình. Mỗi w là một hiệu, nên mỗi bình phương khai triển ra ba số hạng: hai số hạng bình phương và một số hạng tích chéo mang dấu trừ. Ta làm lần lượt ba lần." },
          { html: R`<div class="step"><b class="n">1</b><span>$w_1^2=(u_2v_3-u_3v_2)^2$</span></div>$$u_2^2v_3^2+u_3^2v_2^2$$$$-\,2\,u_2v_2u_3v_3$$`,
            say: "Thành phần thứ nhất: u hai v ba trừ u ba v hai, tất cả bình phương. Được u hai bình v ba bình, cộng u ba bình v hai bình, trừ hai lần tích của u hai v ba với u ba v hai. Trong tích chéo, thầy sắp lại thành u hai v hai nhân u ba v ba, để lát nữa dễ so sánh." },
          { html: R`<div class="step"><b class="n">2</b><span>$w_2^2=(u_3v_1-u_1v_3)^2$</span></div>$$u_3^2v_1^2+u_1^2v_3^2$$$$-\,2\,u_1v_1u_3v_3$$`,
            say: "Thành phần thứ hai: u ba v một trừ u một v ba, tất cả bình phương. Được u ba bình v một bình, cộng u một bình v ba bình, trừ hai lần u một v một nhân u ba v ba. Tích chéo lần này ghép chỉ số một với chỉ số ba." },
          { html: R`<div class="step"><b class="n">3</b><span>$w_3^2=(u_1v_2-u_2v_1)^2$</span></div>$$u_1^2v_2^2+u_2^2v_1^2$$$$-\,2\,u_1v_1u_2v_2$$`,
            say: "Thành phần thứ ba: u một v hai trừ u hai v một, tất cả bình phương. Được u một bình v hai bình, cộng u hai bình v một bình, trừ hai lần u một v một nhân u hai v hai. Vậy ba thành phần đã khai triển xong, tổng cộng chín số hạng." },
          { html: R`<div class="box sum"><span class="lbl">Nhóm A — 6 bình phương</span>$u_1^2v_2^2$, $u_1^2v_3^2$<br>$u_2^2v_1^2$, $u_2^2v_3^2$<br>$u_3^2v_1^2$, $u_3^2v_2^2$<br>Đúng là mọi $u_i^2v_j^2$ với $i\neq j$.</div>`,
            say: "Gom nhóm. Nhóm A là sáu số hạng bình phương. Thầy sắp theo chỉ số của u: u một đi với v hai và v ba, u hai đi với v một và v ba, u ba đi với v một và v hai. Đó đúng là tất cả các tích u i bình v j bình mà i khác j, không thiếu và không thừa cái nào." },
          { html: R`<div class="box sum"><span class="lbl">Nhóm B — 3 tích chéo, hệ số $-2$</span>$u_1v_1u_2v_2$<br>$u_1v_1u_3v_3$<br>$u_2v_2u_3v_3$</div><div class="callout">Vế trái $=A-2B$, với $A,B$ là tổng từng nhóm.</div>`,
            say: "Nhóm B là ba tích chéo, đều mang hệ số trừ hai: tích ghép chỉ số một và hai, một và ba, hai và ba. Gọi tổng nhóm sáu bình phương là A, tổng ba tích chéo là B. Vậy vế trái bằng A trừ hai B. Ta nhớ kết quả này rồi sang vế phải." }
        ]},
        { title: "Vế phải và kết luận", kind: "practice", steps: [
          { html: R`$$\|\vec u\|^2\|\vec v\|^2$$$$=(u_1^2+u_2^2+u_3^2)(v_1^2+v_2^2+v_3^2)$$<div class="callout">Nhân phân phối: $3\times3=9$ số hạng.</div>`,
            say: "Vế phải có hai phần. Phần đầu là tích của hai bình phương độ dài, tức tổng ba bình phương của u nhân tổng ba bình phương của v. Nhân phân phối, mỗi số hạng bên trái nhân với ba số hạng bên phải, được ba nhân ba bằng chín số hạng, mỗi số hạng có dạng u i bình v j bình." },
          { html: R`<div class="box sum"><span class="lbl">Tách 9 số hạng</span>3 số hạng có $i=j$:$$C=u_1^2v_1^2+u_2^2v_2^2+u_3^2v_3^2$$6 số hạng có $i\neq j$: chính là $A$.<br>Vậy $\|\vec u\|^2\|\vec v\|^2=C+A$.</div>`,
            say: "Trong chín số hạng, ba số hạng có hai chỉ số bằng nhau: u một v một, u hai v hai, u ba v ba, đều bình phương. Gọi tổng của chúng là C. Sáu số hạng còn lại có hai chỉ số khác nhau, đó đúng là nhóm A ở vế trái. Vậy tích hai bình phương độ dài bằng C cộng A." },
          { html: R`$$\langle\vec u,\vec v\rangle^2=(u_1v_1+u_2v_2+u_3v_3)^2$$$$=C+2B$$`,
            say: "Phần thứ hai là bình phương tích vô hướng, tức bình phương của tổng ba số u một v một, u hai v hai, u ba v ba. Theo hằng đẳng thức bình phương tổng ba số, được ba bình phương, chính là C, cộng hai lần ba tích đôi một, chính là nhóm B. Vậy bằng C cộng hai B." },
          { html: R`$$\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2$$$$=(C+A)-(C+2B)$$$$=A-2B$$`,
            say: "Lấy hiệu. C cộng A trừ đi C cộng hai B. Hai số hạng C triệt tiêu nhau, còn lại A trừ hai B. Đó đúng là vế trái đã tính. Vậy bình phương độ dài tích hữu hướng bằng tích hai bình phương độ dài trừ bình phương tích vô hướng, đúng với mọi u và v." },
          { html: R`<div class="box pf"><span class="lbl">Lấy căn</span>Vế trái $\ge0$ nên vế phải cũng $\ge0$; khai căn hai vế:$$\|\vec u\times\vec v\|=\sqrt{\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2}$$ $\square$</div>`,
            say: "Cuối phần một, khai căn. Vế trái là một bình phương nên không âm, do đó vế phải cũng không âm và căn có nghĩa. Độ dài tích hữu hướng không âm, nên lấy căn hai vế được đúng đẳng thức đề yêu cầu. Phần chứng minh thứ nhất xong." }
        ]}
      ]},

      /* ================= SUY RA ================= */
      { sec: "Suy ra — công thức với sin", title: "Thay tích vô hướng bằng dạng cos", scenes: [
        { title: "Ba dòng suy ra", kind: "proof", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Thay $\langle\vec u,\vec v\rangle$ bằng dạng cos vào đẳng thức vừa chứng minh. Xét riêng trường hợp có vector $\vec O$.</div>`,
            say: "Đến phần suy ra. Em hãy dừng video và thử làm trước. Thay tích vô hướng bằng tích độ dài nhân cos vào đẳng thức vừa chứng minh, đặt nhân tử chung, rồi dùng công thức lượng giác. Đừng quên xét trường hợp một trong hai vector bằng vector không.", wait: 90 },
          { html: R`Với $\vec u,\vec v\neq\vec O$: $\langle\vec u,\vec v\rangle=\|\vec u\|\|\vec v\|\cos\varphi$.$$\|\vec u\times\vec v\|^2$$$$=\|\vec u\|^2\|\vec v\|^2-\|\vec u\|^2\|\vec v\|^2\cos^2\varphi$$`,
            say: "Giả sử u và v đều khác vector không, khi đó góc phi giữa chúng xác định. Tích vô hướng bằng độ dài u nhân độ dài v nhân cos phi. Bình phương lên rồi thay vào: vế phải thành bình phương u nhân bình phương v, trừ đi chính tích đó nhân cos bình phi." },
          { html: R`$$=\|\vec u\|^2\|\vec v\|^2(1-\cos^2\varphi)$$$$=\|\vec u\|^2\|\vec v\|^2\sin^2\varphi$$`,
            say: "Đặt nhân tử chung là tích hai bình phương độ dài, trong ngoặc còn một trừ cos bình phi. Theo hệ thức lượng giác, một trừ cos bình bằng sin bình. Vậy bình phương độ dài tích hữu hướng bằng tích hai bình phương độ dài nhân sin bình phi." },
          { html: R`<div class="box sum"><span class="lbl">Khai căn</span>$$\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\||\sin\varphi|$$Nếu $\vec u=\vec O$ hoặc $\vec v=\vec O$: hai vế đều bằng $0$. $\square$</div>`,
            say: "Khai căn hai vế. Căn của sin bình là trị tuyệt đối của sin, được công thức đề yêu cầu. Góc giữa hai vector nằm từ không đến một trăm tám mươi độ nên sin không âm, trị tuyệt đối viết cũng được. Nếu một vector bằng không thì tích hữu hướng bằng vector không, hai vế đều bằng không." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Định thức", title: "Tính định thức của M nhân M chuyển vị (≈ 4 phút)", scenes: [
        { title: "Dùng Ch. V", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>$M$ có ba dòng $\vec u,\vec v,\vec w=\vec u\times\vec v$. Tính $\det M$ và $M\,{}^tM$ rồi so sánh.</div>`,
            say: "Cách hai, định thức. Em hãy dừng video và thử làm theo cách này trước. Lập ma trận M cấp ba có ba dòng là u, v và w bằng u nhân hữu hướng v. Tính định thức của M theo tích hỗn hợp, rồi tính ma trận M nhân M chuyển vị, và so sánh hai định thức.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Tính $\det M$ qua tích hỗn hợp.</span></div>$$\det M=\langle\vec u\times\vec v,\vec w\rangle$$$$=\langle\vec w,\vec w\rangle=\|\vec w\|^2$$`,
            say: "Bước một. Định thức của M là tích hỗn hợp của u, v, w, bằng tích vô hướng của u nhân hữu hướng v với w. Nhưng u nhân hữu hướng v chính là w, nên ta được tích vô hướng của w với w, bằng bình phương độ dài của w. Rất gọn, không phải khai triển gì." },
          { html: R`<div class="step"><b class="n">2</b><span>$\langle\vec w,\vec u\rangle=0$, $\langle\vec w,\vec v\rangle=0$</span></div>$$u_1w_1+u_2w_2+u_3w_3=0$$<div class="callout">Thay $w_i$ vào: sáu số hạng triệt tiêu từng cặp.</div>`,
            say: "Bước hai: w vuông góc với u và với v. Để không dùng vòng quanh định nghĩa, ta kiểm bằng tọa độ: thay w một, w hai, w ba vào tổng u một w một cộng u hai w hai cộng u ba w ba, được sáu số hạng triệt tiêu nhau từng cặp. Làm tương tự với v." },
          { html: R`<div class="step"><b class="n">3</b><span>Phần tử $(i,j)$ của $M\,{}^tM$ là tích vô hướng dòng $i$ với dòng $j$.</span></div>Đặt $a=\|\vec u\|^2$, $b=\langle\vec u,\vec v\rangle$, $c=\|\vec v\|^2$, $d=\|\vec w\|^2$:$$M\,{}^tM=\begin{pmatrix}a&b&0\\b&c&0\\0&0&d\end{pmatrix}$$`,
            say: "Bước ba: nhân M với ma trận chuyển vị của nó. Phần tử hàng i cột j là tích vô hướng của dòng i và dòng j của M. Đặt a là bình phương độ dài u, b là tích vô hướng của u và v, c là bình phương độ dài v, d là bình phương độ dài w. Các phần tử ghép w với u hoặc v đều bằng không." },
          { html: R`<div class="step"><b class="n">4</b><span>Khai triển theo dòng 3</span></div>$$\det(M\,{}^tM)=d\,(ac-b^2)$$<div class="step"><b class="n">5</b><span>$\det(M\,{}^tM)=(\det M)^2=d^2$</span></div>`,
            say: "Bước bốn: khai triển theo dòng ba, chỉ có phần tử d khác không, được d nhân a c trừ b bình. Bước năm: mặt khác, định thức của tích bằng tích định thức, và chuyển vị không đổi định thức, nên định thức đó bằng bình phương định thức M, tức d bình." },
          { html: R`$$d^2=d\,(ac-b^2)$$<div class="box pf"><span class="lbl">Khi $\vec w\neq\vec O$</span>$d\gt0$, chia hai vế cho $d$: $d=ac-b^2$, tức$$\|\vec w\|^2=\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2$$</div>`,
            say: "Vậy d bình bằng d nhân a c trừ b bình. Nếu w khác vector không thì d dương, ta được phép chia hai vế cho d, còn lại d bằng a c trừ b bình. Viết lại theo ký hiệu ban đầu chính là đẳng thức cần chứng minh. Nhưng chưa xong: còn trường hợp d bằng không." },
          { html: R`<div class="box warn"><span class="lbl">Khi $\vec w=\vec O$ — không được chia</span>Nếu $\vec u=\vec O$: $ac-b^2=0$. Nếu $u_1\neq0$: đặt $k=\dfrac{v_1}{u_1}$.<br>$w_3=0$ ⇒ $v_2=ku_2$; $\ w_2=0$ ⇒ $v_3=ku_3$.</div>`,
            say: "Trường hợp w bằng vector không, ta không được chia cho không, phải chứng minh riêng vế phải bằng không. Nếu u bằng vector không thì hiển nhiên. Nếu u khác không, chẳng hạn u một khác không, đặt k bằng v một chia u một. Từ w ba bằng không suy ra v hai bằng k u hai, từ w hai bằng không suy ra v ba bằng k u ba." },
          { html: R`$\vec v=k\vec u$ ⇒ $b=ka$, $c=k^2a$:$$ac-b^2=k^2a^2-k^2a^2=0$$<div class="callout">Cả hai vế bằng $0$: đẳng thức vẫn đúng.<br>$u_2\neq0$ hoặc $u_3\neq0$: làm tương tự. $\square$</div>`,
            say: "Vậy v bằng k lần u, hai vector cùng phương. Khi đó b bằng k a, c bằng k bình a. Vế phải a c trừ b bình bằng k bình a bình trừ k bình a bình, bằng không. Vế trái cũng bằng không. Như vậy đẳng thức đúng trong mọi trường hợp. Trường hợp u hai hoặc u ba khác không làm tương tự." }
        ]}
      ]},

      /* ================= CÁCH 3 ================= */
      { sec: "Cách 3 — Ý nghĩa hình học", title: "Diện tích hình bình hành: để nhớ công thức (≈ 1 phút)", scenes: [
        { title: "Nhìn bằng diện tích", kind: "concept", steps: [
          { html: R`<div class="box q"><span class="lbl">Em tự làm trước</span>Hình bình hành dựng trên $\vec u,\vec v$ có $S=\;?$ Bình phương lên và viết theo tích vô hướng. Lập luận này dựa vào giả thiết nào?</div>`,
            say: "Cách ba, ý nghĩa hình học. Em hãy dừng video và thử làm theo cách này trước. Viết diện tích hình bình hành dựng trên u và v bằng đáy nhân cao, bình phương lên, đổi về tích vô hướng. Rồi tự hỏi: muốn kết luận cho tích hữu hướng thì mình đã dùng giả thiết gì.", wait: 60 },
          { html: R`$$S=\|\vec u\|\cdot\|\vec v\|\sin\varphi$$$$S^2=\|\vec u\|^2\|\vec v\|^2(1-\cos^2\varphi)$$$$S^2=\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2$$`,
            say: "Đáy là độ dài u, chiều cao là độ dài v nhân sin phi, nên diện tích bằng tích của chúng. Bình phương lên, thay sin bình bằng một trừ cos bình, rồi nhân vào: số hạng thứ hai chính là bình phương tích vô hướng. Ta được đúng vế phải của đẳng thức cần chứng minh." },
          { html: R`$$S^2=\begin{vmatrix}\langle\vec u,\vec u\rangle&\langle\vec u,\vec v\rangle\\\langle\vec v,\vec u\rangle&\langle\vec v,\vec v\rangle\end{vmatrix}$$<div class="callout">Định thức <b>Gram</b> (Ch. V §4.5).</div>`,
            say: "Viết gọn hơn: bình phương diện tích bằng định thức cấp hai của ma trận gồm các tích vô hướng đôi một giữa u và v. Đó là định thức Gram, chương năm, mục bốn chấm năm. Công thức này còn dùng được trong không gian nhiều chiều, nơi không có tích hữu hướng." },
          { html: R`<div class="box warn"><span class="lbl">Cẩn thận lập luận vòng quanh</span>Chỉ kết luận được khi <b>đã chấp nhận</b> $\|\vec u\times\vec v\|=S$ là định nghĩa. Nếu chưa, đây <b>không</b> phải chứng minh. Không được lấy công thức sin để chứng minh đẳng thức đầu rồi lại “suy ra” chính nó.</div>`,
            say: "Cảnh báo quan trọng. Cách này chỉ cho kết luận về tích hữu hướng khi em đã chấp nhận độ dài của nó bằng diện tích hình bình hành là định nghĩa. Nếu chưa chấp nhận thì đây không phải chứng minh. Dùng công thức sin để chứng minh đẳng thức đầu, rồi lại từ đó suy ra công thức sin, là lập luận vòng quanh." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh và quy tắc", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td><b>Kiến thức</b></td><td><b>Thời gian</b></td><td><b>Khi nào</b></td></tr><tr><td>1 khai triển</td><td>Ch. I</td><td>≈ 5 phút</td><td>🏆 bài thi</td></tr><tr><td>2 định thức</td><td>Ch. V §2</td><td>≈ 4 phút</td><td>đã học Ch. V</td></tr><tr><td>3 diện tích</td><td>Ch. V §4.5</td><td>≈ 1 phút</td><td>để nhớ</td></tr></table>`,
            say: "Bảng so sánh. Cách một, khai triển, khoảng năm phút, chỉ dùng kiến thức chương một, là cách nên viết trong bài thi. Cách hai, định thức, khoảng bốn phút, đẹp nhưng cần chương năm và phải xét riêng trường hợp w bằng không. Cách ba, diện tích, một phút, dùng để nhớ công thức chứ không thay cho chứng minh." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Cho bài này</span><b>Cách 1</b>: nhóm bình phương trước, nhóm tích chéo sau, rồi so sánh. Phần “suy ra”: thay dạng cos, dùng $1-\cos^2\varphi=\sin^2\varphi$.</div>`,
            say: "Cho bài này, cách nên chọn là cách một. Nó chắc chắn được điểm, chỉ cần khai triển có thứ tự: viết nhóm bình phương trước, nhóm tích chéo sau, khai triển vế phải thành C cộng A và C cộng hai B, rồi trừ. Phần suy ra chỉ hai dòng, thay tích vô hướng bằng dạng cos." },
          { html: R`<div class="box warn"><span class="lbl">Quy tắc chung: chứng minh đẳng thức vector</span>• Tách nhóm số hạng và <b>đặt tên</b> cho nhóm.<br>• Tính hai vế riêng, không biến đổi từ điều cần chứng minh.<br>• Chia cho đại lượng nào phải xét nó bằng $0$.</div>`,
            say: "Quy tắc chung cho các bài chứng minh đẳng thức vector. Một: gom số hạng thành nhóm và đặt tên cho từng nhóm, đỡ phải chép lại những dòng dài. Hai: tính riêng từng vế rồi so sánh, đừng giả sử điều cần chứng minh. Ba: mỗi khi chia cho một đại lượng, phải xét riêng trường hợp đại lượng đó bằng không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Đếm số hạng, thử bằng số, lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và cách thử lại", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">⚡ Đếm để khỏi sót</span>Vế trái: $3\times2=6$ bình phương và $3$ tích chéo.<br>$\|\vec u\|^2\|\vec v\|^2$: $9$ số hạng, bỏ $3$ số hạng $u_i^2v_i^2$ còn $6$.</div>`,
            say: "Mẹo thứ nhất: đếm. Vế trái có ba thành phần, mỗi cái cho hai bình phương, tổng sáu bình phương, và ba tích chéo hệ số trừ hai. Vế phải: chín số hạng, bỏ ba số hạng có chỉ số trùng nhau thì còn đúng sáu. Nếu số đếm không khớp thì em đã sót hoặc chép sai ở đâu đó." },
          { html: R`<div class="box ex"><span class="lbl">⚡ Thử bằng số</span>$\vec u=(1,0,1)$, $\vec v=(0,1,1)$:<br>$\vec u\times\vec v=(-1,-1,1)$, bình phương độ dài $3$.<br>Vế phải: $2\cdot2-1^2=3$ ✔</div>`,
            say: "Mẹo thứ hai: thử bằng số. Lấy u bằng một, không, một và v bằng không, một, một. Tích hữu hướng bằng trừ một, trừ một, một, bình phương độ dài bằng ba. Vế phải: hai nhân hai trừ một bình, bằng ba. Khớp. Thử bằng số không phải chứng minh, nhưng giúp phát hiện ngay công thức nhớ sai." },
          { html: R`<div class="box thm"><span class="lbl">⚡ Hệ quả miễn phí</span>Vế phải $\ge0$ nên $|\langle\vec u,\vec v\rangle|\le\|\vec u\|\,\|\vec v\|$ (Cauchy–Schwarz). Dấu “=” khi $\vec u\times\vec v=\vec O$.</div>`,
            say: "Mẹo thứ ba, một hệ quả không tốn công. Vế phải bằng bình phương một độ dài nên không âm. Suy ra trị tuyệt đối của tích vô hướng không vượt quá tích hai độ dài, đó là bất đẳng thức Cauchy Schwarz. Dấu bằng xảy ra khi tích hữu hướng bằng vector không, tức hai vector cùng phương." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy hay gặp</span>• Giáo trình tr. 25 in <b>thiếu bình phương</b> ở vế trái của đẳng thức này.<br>• Nhầm $\langle\vec u,\vec v\rangle^2$ với $\|\vec u\|^2\|\vec v\|^2$.<br>• Lập luận vòng quanh qua $\sin\varphi$.</div>`,
            say: "Các bẫy. Một: giáo trình trang hai mươi lăm in thiếu dấu bình phương ở vế trái, đừng chép theo; phải là bình phương độ dài, hoặc độ dài bằng căn. Hai: bình phương tích vô hướng nói chung không bằng tích hai bình phương độ dài, chỉ bằng khi cùng phương. Ba: tránh lập luận vòng quanh qua sin." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Ghi nhớ đẳng thức Lagrange", scenes: [
        { title: "Tóm tắt", kind: "recap", steps: [
          { html: R`<div class="box sum"><span class="lbl">Đã chứng minh</span>$$\|\vec u\times\vec v\|^2=\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2$$$$\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\||\sin\varphi|$$</div>`,
            say: "Tóm tắt. Bình phương độ dài tích hữu hướng bằng tích hai bình phương độ dài trừ bình phương tích vô hướng. Từ đó, thay tích vô hướng bằng dạng cos, được độ dài tích hữu hướng bằng tích hai độ dài nhân trị tuyệt đối của sin. Công thức thứ nhất còn cho ta cách tính diện tích chỉ bằng tích vô hướng." },
          { html: R`<div class="callout">🎯 Bài thi: $A-2B$ ở vế trái · $(C+A)-(C+2B)$ ở vế phải · rồi thay $\cos\varphi$. Áp dụng: <b>Dạng 4</b> và <b>Bài bổ sung 1</b>.</div>`,
            say: "Sơ đồ để nhớ khi thi: vế trái là A trừ hai B, vế phải là C cộng A trừ C cộng hai B, hai bên bằng nhau, rồi thay cos để ra sin. Em hãy tự viết lại chứng minh ra giấy, sau đó xem video dạng bốn và bài bổ sung một để thấy công thức này giúp tính diện tích nhanh thế nào." }
        ]}
      ]}
    ]
  };
})();
