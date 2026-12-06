/* =========================================================
   CHƯƠNG 1 — VIDEO BÀI GIẢNG 3: CÔNG THỨC ĐẠI SỐ CỦA CÁC PHÉP TOÁN TRÊN VECTOR (mục 3.1 – 3.7)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[1];
  C.videos.push({
    id: "bg3", title: "3. Công thức đại số của các phép toán trên vector", icon: "🧲",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Tọa độ biến hình vẽ thành phép tính", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>3. Công thức đại số của các phép toán trên vector</h3><div class="chips"><span class="chip c1">3.1 Cộng</span><span class="chip c1">3.2 Nhân số</span><span class="chip c2">3.3 Độ dài</span><span class="chip c2">3.4 Khoảng cách</span><span class="chip c3">3.5 Tích vô hướng</span><span class="chip c4">3.6 Tích hữu hướng</span><span class="chip c5">3.7 Tích hỗn hợp</span></div>`,
            say: "Chào em, đây là bài giảng thứ ba của chương một, cũng là bài giảng trọng tâm nhất. Ta cố định một hệ cơ sở Descartes và cho ba vectơ u, v, w bằng tọa độ. Bảy mục nhỏ của bài: ba chấm một công thức cộng, ba chấm hai nhân với số, ba chấm ba độ dài, ba chấm bốn khoảng cách, rồi ba phép nhân quan trọng: ba chấm năm tích vô hướng, ba chấm sáu tích hữu hướng, ba chấm bảy tích hỗn hợp." },
          { html: R`<div class="box">Trong $E_3$ cố định hệ cơ sở Descartes $(O;\vec e_1,\vec e_2,\vec e_3)$. Cho $$\vec u=(u_1,u_2,u_3),\quad\vec v=(v_1,v_2,v_3),\quad\vec w=(w_1,w_2,w_3).$$</div><div class="callout">🎯 Mục tiêu: mọi câu hỏi “dài bao nhiêu, góc bao nhiêu, diện tích, thể tích” ⇒ <b>cộng, trừ, nhân các tọa độ</b>.</div>`,
            say: "Ký hiệu chung cho cả bài: u có tọa độ u một, u hai, u ba; v có tọa độ v một, v hai, v ba; w có tọa độ w một, w hai, w ba. Mục tiêu của bài là: mọi câu hỏi hình học như dài bao nhiêu, góc bao nhiêu, diện tích, thể tích bằng bao nhiêu, đều trả lời được bằng cách cộng, trừ, nhân các tọa độ." }
        ]}
      ]},

      /* ================= 3.1 CỘNG ================= */
      { sec: "3.1", title: "Công thức cộng vector", scenes: [
        { title: "Hai lần dời chỗ", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Drone bay theo $\vec u$: 3 m về Đông, 1 m về Bắc, lên 2 m. Sau đó bay theo $\vec v$: 1 m về Đông, 4 m về Bắc, xuống 1 m.<br>Tổng cộng: $4$ m Đông, $5$ m Bắc, lên $1$ m ⇒ $\vec u+\vec v=(4,5,1)$.</div>`,
            say: "Ví dụ mở đầu. Một chiếc drone bay theo vectơ u: ba mét về phía Đông, một mét về phía Bắc, lên cao hai mét. Sau đó bay tiếp theo vectơ v: một mét về Đông, bốn mét về Bắc, hạ xuống một mét. Tổng cộng drone đã dời bốn mét về Đông, năm mét về Bắc, và lên cao một mét. Không cần vẽ hình bình hành, chỉ cần cộng từng thành phần." }
        ]},
        { title: "Gợi nhớ tọa độ tổng lớp 10", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10</span>$\vec a=(a_1;a_2)$, $\vec b=(b_1;b_2)$ ⇒ $\vec a+\vec b=(a_1+b_1;\ a_2+b_2)$, $\ k\vec a=(ka_1;ka_2)$.</div>`,
            say: "Ở lớp mười, trong mặt phẳng tọa độ, tổng hai vectơ có tọa độ bằng tổng các tọa độ tương ứng, và k nhân vectơ a có tọa độ k a một, k a hai. Trong không gian chỉ cần thêm thành phần thứ ba." }
        ]},
        { title: "Công thức 3.1", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.1 Công thức cộng vector</span>$$\vec u+\vec v=(u_1+v_1,\ u_2+v_2,\ u_3+v_3)$$</div><div class="box"><span class="lbl">Vì sao?</span>$\vec u+\vec v=(u_1\vec e_1+u_2\vec e_2+u_3\vec e_3)+(v_1\vec e_1+v_2\vec e_2+v_3\vec e_3)=(u_1+v_1)\vec e_1+(u_2+v_2)\vec e_2+(u_3+v_3)\vec e_3$ — dùng giao hoán, kết hợp (1.2) và phân phối $(\alpha+\beta)\vec v=\alpha\vec v+\beta\vec v$ (1.3).</div>`,
            say: "Công thức ba chấm một: u cộng v có tọa độ u một cộng v một, u hai cộng v hai, u ba cộng v ba. Vì sao? Viết u và v theo ba vectơ cơ sở, cộng lại, rồi gom các hạng tử theo e một, e hai, e ba nhờ tính giao hoán, kết hợp của phép cộng và tính phân phối của phép nhân với số. Hệ số của e một là u một cộng v một, và tương tự cho hai thành phần còn lại." }
        ]},
        { title: "Tóm tắt mục 3.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.1</span>Cộng (trừ) vector = cộng (trừ) <b>từng tọa độ</b>. $\vec u-\vec v=(u_1-v_1,u_2-v_2,u_3-v_3)$.</div>`,
            say: "Tóm tắt: cộng hay trừ vectơ thì cộng hay trừ từng tọa độ tương ứng." }
        ]},
        { title: "Luyện tập mục 3.1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (dạng 2)</span>Cho $A(1,0,2)$, $B(3,1,0)$, $C(0,2,1)$. Tìm $D$ để $ABCD$ là hình bình hành.</div>`,
            say: "Bài luyện tập dạng hai. Cho A bằng một, không, hai; B bằng ba, một, không; C bằng không, hai, một. Tìm điểm D để A B C D là hình bình hành. Gợi ý: A B C D hình bình hành thì vectơ A B bằng vectơ D C.", wait: 25 },
          { html: R`<div class="step"><b class="n">B1</b><span>$ABCD$ hình bình hành ⇔ $\overrightarrow{AB}=\overrightarrow{DC}$ (mục 1.1: $ABCD$ là hbh ⇔ $\overrightarrow{AB}=\overrightarrow{DC}$).</span></div><div class="step"><b class="n">B2</b><span>$\overrightarrow{AB}=(2,1,-2)$; $\overrightarrow{DC}=\overrightarrow{OC}-\overrightarrow{OD}$ ⇒ $\overrightarrow{OD}=\overrightarrow{OC}-\overrightarrow{AB}=(0-2,\ 2-1,\ 1+2)$.</span></div><div class="ans-line">$D(-2,1,3)$ (kiểm tra: $A,B,C$ không thẳng hàng vì $\overrightarrow{AC}=(-1,2,-1)$ không tỉ lệ với $\overrightarrow{AB}$).</div>`,
            say: "Lời giải. Bước một: A B C D là hình bình hành khi và chỉ khi vectơ A B bằng vectơ D C. Bước hai: vectơ A B bằng ngọn trừ gốc: ba trừ một, một trừ không, không trừ hai, bằng hai, một, trừ hai. Vectơ D C bằng O C trừ O D, nên O D bằng O C trừ A B, tức không trừ hai, hai trừ một, một cộng hai, bằng trừ hai, một, ba. Kết luận D bằng trừ hai, một, ba. Đừng quên kiểm tra A, B, C không thẳng hàng, nếu không thì hình bình hành bị suy biến." }
        ]}
      ]},

      /* ================= 3.2 NHÂN SỐ ================= */
      { sec: "3.2", title: "Công thức nhân vector với số", scenes: [
        { title: "Phóng to bản vẽ", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Bản vẽ tỉ lệ 1:100: vector trên giấy $(2;\,3;\,1{,}5)$ cm ⇒ ngoài thực tế $100\cdot(2;3;1{,}5)=(200;300;150)$ cm. Nhân mọi tọa độ với cùng một số.</div>`,
            say: "Ví dụ mở đầu: một bản vẽ kiến trúc tỉ lệ một phần trăm. Một vectơ trên giấy có tọa độ hai, ba, một phẩy năm xăng ti mét, ngoài thực tế nó dài gấp một trăm lần, mọi thành phần đều nhân với một trăm. Phóng to hay thu nhỏ một vectơ là nhân mọi tọa độ với cùng một số." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10</span>$k\vec a=(ka_1;ka_2)$. Hai vectơ cùng phương ⇔ tọa độ <b>tỉ lệ</b>: $\frac{b_1}{a_1}=\frac{b_2}{a_2}$ (khi mẫu khác 0).</div>`,
            say: "Gợi nhớ lớp mười: k nhân a có tọa độ k a một, k a hai, và hai vectơ cùng phương khi tọa độ tỉ lệ với nhau." }
        ]},
        { title: "Công thức 3.2", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.2 Công thức nhân vector với số</span>$$\alpha\vec v=(\alpha v_1,\ \alpha v_2,\ \alpha v_3)$$ (do $\alpha(v_1\vec e_1+v_2\vec e_2+v_3\vec e_3)=\alpha v_1\vec e_1+\alpha v_2\vec e_2+\alpha v_3\vec e_3$ — tính chất 1.3).</div><div class="box"><span class="lbl">Hệ quả</span>$\vec u\parallel\vec v\ (\vec v\ne\vec O)\iff\vec u=k\vec v\iff$ ba tọa độ <b>tỉ lệ</b>. Trung điểm $I$ của $AB$: $\left(\frac{a_1+b_1}2,\frac{a_2+b_2}2,\frac{a_3+b_3}2\right)$; trọng tâm tam giác: trung bình cộng 3 đỉnh.</div>`,
            say: "Công thức ba chấm hai: alpha v có tọa độ alpha v một, alpha v hai, alpha v ba, nhờ tính phân phối ở mục một chấm ba. Hệ quả: u song song v khi và chỉ khi ba tọa độ tỉ lệ. Trung điểm của A B có tọa độ là trung bình cộng tọa độ hai đầu mút; trọng tâm tam giác là trung bình cộng tọa độ ba đỉnh. Đây chính là các đẳng thức vectơ ở bài một, giờ viết bằng tọa độ." }
        ]},
        { title: "Tóm tắt mục 3.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.2</span>$\alpha\vec v$: nhân <b>từng tọa độ</b> với $\alpha$. Cùng phương ⇔ tọa độ tỉ lệ. Trung điểm, trọng tâm: trung bình cộng.</div>`,
            say: "Tóm tắt: nhân vectơ với số là nhân từng tọa độ. Cùng phương thì tọa độ tỉ lệ. Trung điểm và trọng tâm là trung bình cộng." }
        ]},
        { title: "Luyện tập mục 3.2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (trắc nghiệm m8, m9)</span>a) $\vec u=(2,-1,3)$, $\vec v=(1,4,-2)$. Tính $2\vec u-3\vec v$.<br>b) Tìm $m$ để $A(1,2,3)$, $B(2,4,5)$, $C(m,8,9)$ thẳng hàng.</div>`,
            say: "Bài luyện tập gồm hai câu trắc nghiệm m tám và m chín. Câu a: cho u bằng hai, trừ một, ba và v bằng một, bốn, trừ hai. Tính hai u trừ ba v. Câu b: tìm m để ba điểm A, B, C thẳng hàng.", wait: 30 },
          { html: R`<div class="step"><b class="n">a</b><span>$2\vec u=(4,-2,6)$, $3\vec v=(3,12,-6)$ ⇒ $2\vec u-3\vec v=(1,-14,12)$.</span></div><div class="step"><b class="n">b</b><span>$\overrightarrow{AB}=(1,2,2)$, $\overrightarrow{AC}=(m-1,6,6)$. Thẳng hàng ⇔ tỉ lệ: $\frac{6}{2}=\frac62=3$ ⇒ $m-1=3\cdot1$ ⇒ $m=4$.</span></div><div class="ans-line">a) $(1,-14,12)$; b) $m=4$.</div>`,
            say: "Câu a: hai u bằng bốn, trừ hai, sáu; ba v bằng ba, mười hai, trừ sáu. Trừ từng tọa độ: bốn trừ ba bằng một, trừ hai trừ mười hai bằng trừ mười bốn, sáu trừ trừ sáu bằng mười hai. Kết quả một, trừ mười bốn, mười hai. Chú ý dấu khi trừ số âm. Câu b: vectơ A B bằng một, hai, hai; vectơ A C bằng m trừ một, sáu, sáu. Thẳng hàng khi hai vectơ tỉ lệ. Tỉ số ở hai tọa độ sau là sáu trên hai bằng ba, nên tọa độ đầu cũng phải gấp ba: m trừ một bằng ba, suy ra m bằng bốn." }
        ]}
      ]},

      /* ================= 3.3 ĐỘ DÀI ================= */
      { sec: "3.3", title: "Công thức tính độ dài", scenes: [
        { title: "Đường chéo căn phòng", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Căn phòng dài $4$ m, rộng $3$ m, cao $12$ m (một hội trường cao!). Sợi dây căng từ góc sàn đến góc trần đối diện dài bao nhiêu?<br>Đường chéo sàn: $\sqrt{4^2+3^2}=5$; đường chéo phòng: $\sqrt{5^2+12^2}=13$ m.</div>`,
            say: "Ví dụ mở đầu. Một hội trường dài bốn mét, rộng ba mét và cao mười hai mét. Căng một sợi dây từ góc sàn đến góc trần đối diện thì dây dài bao nhiêu? Đầu tiên tính đường chéo của sàn: căn của bốn bình cộng ba bình, bằng năm. Sau đó đường chéo sàn, chiều cao và sợi dây tạo thành một tam giác vuông, nên sợi dây dài căn của năm bình cộng mười hai bình, bằng mười ba mét. Dùng định lý Pythagore hai lần." }
        ]},
        { title: "Gợi nhớ Pythagore", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 8 và lớp 10</span>Pythagore: tam giác vuông có $c^2=a^2+b^2$.<br>Lớp 10: $\vec a=(a_1;a_2)$ ⇒ $|\vec a|=\sqrt{a_1^2+a_2^2}$.</div>`,
            say: "Gợi nhớ định lý Pythagore lớp tám: bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông. Lớp mười: độ dài vectơ a một, a hai bằng căn của a một bình cộng a hai bình." }
        ]},
        { title: "Công thức 3.3", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.3 Công thức tính độ dài</span>$$\|\vec v\|=\sqrt{v_1^2+v_2^2+v_3^2}\qquad\text{(công thức Pythagore)}$$</div><div class="box"><span class="lbl">Giải thích</span>Đặt $\vec v=\overrightarrow{OA}$; hình chiếu $A'$ của $A$ lên $Oxy$ có $OA'^2=v_1^2+v_2^2$; tam giác $OA'A$ vuông tại $A'$ với $A'A=|v_3|$ ⇒ $OA^2=v_1^2+v_2^2+v_3^2$. (Cần $\vec e_1,\vec e_2,\vec e_3$ vuông góc, độ dài 1!)</div>`,
            say: "Công thức ba chấm ba: chuẩn của v bằng căn của v một bình cộng v hai bình cộng v ba bình, giáo trình gọi là công thức Pythagore. Giải thích giống ví dụ hội trường: đặt v bằng O A, chiếu A xuống mặt O x y được A phẩy, thì O A phẩy bình bằng v một bình cộng v hai bình. Tam giác O A phẩy A vuông tại A phẩy, cạnh A phẩy A dài bằng giá trị tuyệt đối của v ba. Áp dụng Pythagore lần nữa. Lưu ý: công thức đẹp này có được là nhờ ba vectơ cơ sở vuông góc và có độ dài một." }
        ]},
        { title: "Tóm tắt mục 3.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.3</span>$\|\vec v\|=\sqrt{v_1^2+v_2^2+v_3^2}$. Vector đơn vị cùng hướng $\vec v$: $\dfrac{\vec v}{\|\vec v\|}$.</div>`,
            say: "Tóm tắt: độ dài vectơ bằng căn tổng bình phương ba tọa độ. Chia vectơ cho độ dài của nó ta được vectơ đơn vị cùng hướng." }
        ]},
        { title: "Luyện tập mục 3.3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài (trả lời ngắn s1)</span>Tính $\|\vec u\|$ với $\vec u=(2,-3,6)$ và tìm vector đơn vị cùng hướng với $\vec u$.</div>`,
            say: "Bài luyện tập, câu trả lời ngắn s một. Tính độ dài của u bằng hai, trừ ba, sáu, và tìm vectơ đơn vị cùng hướng với u.", wait: 20 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\|\vec u\|=\sqrt{4+9+36}=\sqrt{49}=7$.</span></div><div class="step"><b class="n">B2</b><span>Vector đơn vị: $\frac17\vec u=\left(\frac27,-\frac37,\frac67\right)$; kiểm tra $\frac{4+9+36}{49}=1$ ✔.</span></div><div class="ans-line">$\|\vec u\|=7$; $\ \left(\frac27,-\frac37,\frac67\right)$.</div>`,
            say: "Bước một: bình phương từng tọa độ: bốn, chín, ba mươi sáu, cộng lại bằng bốn mươi chín, căn bằng bảy. Chú ý trừ ba bình bằng chín dương. Bước hai: vectơ đơn vị bằng một phần bảy u, tức hai phần bảy, trừ ba phần bảy, sáu phần bảy. Kiểm tra lại độ dài của nó bằng một." }
        ]}
      ]},

      /* ================= 3.4 KHOẢNG CÁCH ================= */
      { sec: "3.4", title: "Công thức tính khoảng cách", scenes: [
        { title: "Khoảng cách hai drone", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Drone 1 ở $A(1,2,3)$, drone 2 ở $B(3,-1,9)$ (đơn vị: m). Chúng cách nhau bao xa? Cần một công thức tính từ tọa độ hai điểm.</div>`,
            say: "Ví dụ mở đầu. Hai drone đang bay, một chiếc ở điểm A một, hai, ba và chiếc kia ở điểm B ba, trừ một, chín, đơn vị mét. Chúng cách nhau bao xa? Phần mềm điều khiển cần một công thức tính khoảng cách chỉ từ tọa độ hai điểm." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10</span>$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$; $\ \overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$ (quy tắc trừ).</div>`,
            say: "Gợi nhớ lớp mười: khoảng cách A B bằng căn tổng bình phương các hiệu tọa độ, và vectơ A B bằng O B trừ O A theo quy tắc trừ." }
        ]},
        { title: "Công thức 3.4", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.4 Công thức tính khoảng cách</span>Cho $A(a_1,a_2,a_3)$, $B(b_1,b_2,b_3)$: $$d(A,B)=\|\overrightarrow{AB}\|=\sqrt{(b_1-a_1)^2+(b_2-a_2)^2+(b_3-a_3)^2}.$$</div>`,
            say: "Công thức ba chấm bốn. Cho hai điểm A và B. Khoảng cách giữa chúng là độ dài vectơ A B, bằng căn tổng bình phương ba hiệu tọa độ: b một trừ a một, b hai trừ a hai, b ba trừ a ba." }
        ]},
        { title: "Lập luận của giáo trình", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh (giáo trình)</span>Khoảng cách là độ dài vector $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$ (Chasles: $\overrightarrow{OA}+\overrightarrow{AB}=\overrightarrow{OB}$).<br>Theo 3.1: $\overrightarrow{AB}=(b_1-a_1,\ b_2-a_2,\ b_3-a_3)$. Theo 3.3: lấy căn tổng bình phương. $\square$</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (trang 19)</span>Công thức in thiếu dấu ngoặc: “$b_3-a_3)^2$”. Đúng là $(b_3-a_3)^2$.</div>`,
            say: "Lập luận của giáo trình rất ngắn. Theo Chasles, O A cộng A B bằng O B, nên A B bằng O B trừ O A. Theo công thức trừ ở mục ba chấm một, tọa độ của A B là ngọn trừ gốc. Rồi áp dụng công thức độ dài ở mục ba chấm ba. Một lưu ý nhỏ: giáo trình ở trang mười chín in thiếu một dấu mở ngoặc ở số hạng cuối, đúng phải là b ba trừ a ba, tất cả bình phương." }
        ]},
        { title: "Tóm tắt mục 3.4", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.4</span>$\overrightarrow{AB}$ = ngọn − gốc; $AB=\|\overrightarrow{AB}\|$. Bình phương nên thứ tự trừ không ảnh hưởng: $AB=BA$.</div>`,
            say: "Tóm tắt: tọa độ vectơ A B bằng ngọn trừ gốc, và khoảng cách A B là độ dài vectơ đó. Vì có bình phương, đổi thứ tự hai điểm không ảnh hưởng đến khoảng cách." }
        ]},
        { title: "Luyện tập mục 3.4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài</span>Cho $A(1,2,3)$, $B(3,-1,9)$, $C(-1,5,-3)$. a) Tính $AB$. b) Chứng minh $A$ là trung điểm $BC$.</div>`,
            say: "Bài luyện tập. Cho A một, hai, ba; B ba, trừ một, chín; C trừ một, năm, trừ ba. Câu a: tính A B. Câu b: chứng minh A là trung điểm của B C.", wait: 30 },
          { html: R`<div class="step"><b class="n">a</b><span>$\overrightarrow{AB}=(2,-3,6)$ ⇒ $AB=\sqrt{4+9+36}=7$.</span></div><div class="step"><b class="n">b</b><span>Trung điểm $BC$: $\left(\frac{3-1}2,\frac{-1+5}2,\frac{9-3}2\right)=(1,2,3)=A$ ✔. (Hoặc $\overrightarrow{AC}=(-2,3,-6)=-\overrightarrow{AB}$.)</span></div><div class="ans-line">$AB=7$; $A$ là trung điểm $BC$ (nên $BC=14$).</div>`,
            say: "Câu a: vectơ A B bằng hai, trừ ba, sáu, nên A B bằng căn bốn mươi chín bằng bảy. Đây chính là khoảng cách hai drone ở ví dụ mở đầu. Câu b: trung điểm của B C có tọa độ là trung bình cộng: ba cộng trừ một chia hai bằng một, trừ một cộng năm chia hai bằng hai, chín cộng trừ ba chia hai bằng ba. Đúng bằng A. Cách khác: vectơ A C bằng trừ hai, ba, trừ sáu, đúng bằng trừ vectơ A B. Từ đó B C bằng mười bốn." }
        ]}
      ]},

      /* ================= 3.5 TÍCH VÔ HƯỚNG ================= */
      { sec: "3.5", title: "Tích vô hướng", scenes: [
        { title: "Công của một lực", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu (Vật lý 10)</h3><div class="box ex">Kéo vali bằng lực $F=50$ N, dây hợp với mặt đường góc $60^\circ$, vali đi được $s=10$ m.<br>Công: $A=F\cdot s\cdot\cos60^\circ=50\cdot10\cdot\frac12=250$ J.<br>Chỉ phần lực <b>dọc theo</b> hướng đi mới sinh công.</div>`,
            say: "Ví dụ mở đầu từ vật lý lớp mười. Em kéo một chiếc vali bằng lực năm mươi niu tơn, dây kéo hợp với mặt đường một góc sáu mươi độ, vali đi được mười mét. Công của lực là F nhân s nhân cô sin của góc xen giữa, bằng năm mươi nhân mười nhân một phần hai, bằng hai trăm năm mươi jun. Chỉ phần lực dọc theo hướng đi mới sinh công. Con số F s cô sin góc chính là tích vô hướng của vectơ lực và vectơ độ dời." }
        ]},
        { title: "Gợi nhớ tích vô hướng lớp 10", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10</span>$\vec a\cdot\vec b=|\vec a||\vec b|\cos(\vec a,\vec b)$; $\ \vec a\cdot\vec b=a_1b_1+a_2b_2$; $\ \vec a\perp\vec b\iff\vec a\cdot\vec b=0$.<br>Định lý cosin: $c^2=a^2+b^2-2ab\cos C$.</div>`,
            say: "Gợi nhớ lớp mười. Tích vô hướng a chấm b bằng tích hai độ dài nhân cô sin góc giữa chúng. Theo tọa độ, a chấm b bằng a một b một cộng a hai b hai. Hai vectơ vuông góc khi tích vô hướng bằng không. Và định lý cô sin trong tam giác: c bình bằng a bình cộng b bình trừ hai a b cô sin C. Định lý này sẽ dùng trong chứng minh ngay sau đây." }
        ]},
        { title: "Định nghĩa và công thức 3.5", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.5 Tích vô hướng</span>$\langle\vec u,\vec v\rangle=\vec u\cdot\vec v$ là <b>một số</b> được định nghĩa: $$\langle\vec u,\vec v\rangle=\|\vec u\|\,\|\vec v\|\cos(\widehat{\vec u,\vec v}).$$</div><div class="box thm"><span class="lbl">Công thức qua tọa độ</span>$$\langle\vec u,\vec v\rangle=u_1v_1+u_2v_2+u_3v_3$$</div>`,
            say: "Định nghĩa ba chấm năm. Tích vô hướng của u và v, giáo trình ký hiệu bằng cặp ngoặc nhọn u, v, hoặc u chấm v, là một số, bằng chuẩn u nhân chuẩn v nhân cô sin góc giữa u và v. Công thức qua tọa độ: u một v một cộng u hai v hai cộng u ba v ba. Nhân tương ứng rồi cộng lại." }
        ]},
        { title: "Chứng minh công thức tọa độ", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh (giáo trình)</span>Gọi $\vec u=\overrightarrow{OA}$, $\vec v=\overrightarrow{OB}$. Tính $\|\overrightarrow{AB}\|^2$ theo hai cách.<br><b>Cách 1 (tọa độ):</b> $\|\overrightarrow{AB}\|^2=\|\vec v-\vec u\|^2=\sum(v_i-u_i)^2=u_1^2+u_2^2+u_3^2+v_1^2+v_2^2+v_3^2-2(u_1v_1+u_2v_2+u_3v_3)$.</div>`,
            say: "Chứng minh trong giáo trình rất đẹp. Gọi u bằng O A, v bằng O B. Ta tính bình phương độ dài A B theo hai cách. Cách một, dùng tọa độ: A B bằng v trừ u, bình phương độ dài là tổng các v i trừ u i bình phương. Khai triển mỗi bình phương bằng hằng đẳng thức, ta được tổng các u i bình, cộng tổng các v i bình, trừ hai lần u một v một cộng u hai v hai cộng u ba v ba." },
          { html: R`<div class="box pf"><b>Cách 2 (định lý cosin cho tam giác $OAB$):</b> $\|\overrightarrow{AB}\|^2=\|\overrightarrow{OA}\|^2+\|\overrightarrow{OB}\|^2-2\|\overrightarrow{OA}\|\|\overrightarrow{OB}\|\cos\widehat{AOB}$.<br>Mà $\|\overrightarrow{OA}\|^2=u_1^2+u_2^2+u_3^2$, $\|\overrightarrow{OB}\|^2=v_1^2+v_2^2+v_3^2$.<br><b>So sánh hai vế:</b> $\|\vec u\|\|\vec v\|\cos(\widehat{\vec u,\vec v})=u_1v_1+u_2v_2+u_3v_3$. $\square$</div>`,
            say: "Cách hai, dùng định lý cô sin cho tam giác O A B: A B bình bằng O A bình cộng O B bình trừ hai O A nhân O B nhân cô sin góc A O B. Theo công thức độ dài, O A bình chính là tổng các u i bình, O B bình là tổng các v i bình. So sánh hai biểu thức của A B bình, các tổng bình phương triệt tiêu, còn lại: chuẩn u nhân chuẩn v nhân cô sin góc bằng u một v một cộng u hai v hai cộng u ba v ba. Đó là điều phải chứng minh." }
        ]},
        { title: "Tính chất và hình chiếu", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Tính chất (giáo trình)</span>Với mọi $\vec u,\vec v,\vec w$ và $\alpha,\beta$:<br>$\langle\vec u,\vec v\rangle=\langle\vec v,\vec u\rangle$ (đối xứng)<br>$\langle\alpha\vec u+\beta\vec v,\vec w\rangle=\alpha\langle\vec u,\vec w\rangle+\beta\langle\vec v,\vec w\rangle$ (tuyến tính)<br>$\langle\vec v,\vec v\rangle=\|\vec v\|^2\ge0$, và $\langle\vec v,\vec v\rangle=0\iff\vec v=\vec O$ (xác định dương)</div>`,
            say: "Ba tính chất của tích vô hướng. Đối xứng: đổi chỗ u và v không đổi kết quả. Tuyến tính: tích vô hướng của alpha u cộng beta v với w bằng alpha nhân tích u với w cộng beta nhân tích v với w. Xác định dương: tích của v với chính nó bằng chuẩn v bình phương, luôn không âm, và bằng không chỉ khi v là vectơ không. Ba tính chất này ở các chương sau sẽ dùng để định nghĩa tích vô hướng trừu tượng." },
          { html: R`<div class="box thm"><span class="lbl">Hình chiếu vuông góc (bài tập trong giáo trình)</span>Hình chiếu vuông góc của $\vec u$ lên phương $\vec v$ là $$\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\,\vec v.$$ <b>Lý do:</b> hình chiếu là $k\vec v$ với $\vec u-k\vec v\perp\vec v$ ⇒ $\langle\vec u,\vec v\rangle-k\|\vec v\|^2=0$.</div><div data-widget="vec3d" data-u="2,1,2" data-v="2,0,0" data-show="proj"></div>`,
            say: "Giáo trình nêu một bài tập: hình chiếu vuông góc của u lên phương v bằng tích vô hướng u, v chia cho chuẩn v bình, nhân với v. Lý do: hình chiếu phải có dạng k lần v, và phần còn lại u trừ k v phải vuông góc với v. Lấy tích vô hướng với v, dùng tính tuyến tính, ta được tích u, v trừ k nhân chuẩn v bình bằng không, suy ra k. Hình minh họa: mũi tên màu cam là hình chiếu, đường nét đứt vuông góc với v." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span><ul><li>$\langle\vec u,\vec v\rangle=0$ <b>không</b> suy ra $\vec u=\vec O$ hay $\vec v=\vec O$.</li><li>Tích vô hướng là <b>số</b>: $(1,2,-1)\cdot(3,0,4)=-1$, không phải $(3,0,-4)$.</li><li>Hình chiếu chia cho $\|\vec v\|^{\mathbf 2}$, không phải $\|\vec v\|$.</li></ul></div>`,
            say: "Ba bẫy. Một: tích vô hướng bằng không không có nghĩa một trong hai vectơ bằng không, chúng có thể vuông góc. Hai: tích vô hướng là một số, đừng nhầm thành nhân từng tọa độ rồi để nguyên thành vectơ. Ba: công thức hình chiếu chia cho bình phương độ dài v." }
        ]},
        { title: "Tóm tắt mục 3.5", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.5</span><ul><li>$\langle\vec u,\vec v\rangle=\|\vec u\|\|\vec v\|\cos\varphi=u_1v_1+u_2v_2+u_3v_3$.</li><li>$\cos\varphi=\dfrac{\langle\vec u,\vec v\rangle}{\|\vec u\|\|\vec v\|}$; $\ \vec u\perp\vec v\iff\langle\vec u,\vec v\rangle=0$.</li><li>Dấu: $>0$ nhọn, $=0$ vuông, $<0$ tù.</li><li>Hình chiếu: $\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\vec v$.</li></ul></div>`,
            say: "Tóm tắt mục ba chấm năm. Tích vô hướng bằng tích độ dài nhân cô sin góc, và bằng nhân tương ứng rồi cộng. Từ đó suy ra cô sin góc giữa hai vectơ, và điều kiện vuông góc. Dấu của tích vô hướng cho biết góc nhọn, vuông hay tù. Và công thức hình chiếu." }
        ]},
        { title: "Luyện tập mục 3.5", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 1 (dạng 3)</span>Tính góc giữa $\vec u=(1,0,1)$ và $\vec v=(0,1,1)$.</div>`,
            say: "Bài một, ví dụ mẫu của dạng ba. Tính góc giữa u bằng một, không, một và v bằng không, một, một.", wait: 20 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\langle\vec u,\vec v\rangle=1\cdot0+0\cdot1+1\cdot1=1$.</span></div><div class="step"><b class="n">B2</b><span>$\|\vec u\|=\|\vec v\|=\sqrt2$.</span></div><div class="step"><b class="n">B3</b><span>$\cos\varphi=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12$ ⇒ $\varphi=60^\circ$.</span></div><div class="ans-line">$60^\circ$</div>`,
            say: "Bước một: tích vô hướng bằng một nhân không cộng không nhân một cộng một nhân một, bằng một. Bước hai: mỗi vectơ có độ dài căn hai. Bước ba: cô sin góc bằng một chia căn hai nhân căn hai, bằng một phần hai, nên góc bằng sáu mươi độ." },
          { html: R`<div class="box q"><span class="lbl">Bài 2 (m12)</span>Tìm $m$ để $\vec u=(m,2,-1)\perp\vec v=(3,m,4)$.</div>`,
            say: "Bài hai, câu trắc nghiệm m mười hai. Tìm m để u bằng m, hai, trừ một vuông góc với v bằng ba, m, bốn.", wait: 15 },
          { html: R`<div class="step"><b class="n">B1</b><span>Vuông góc ⇔ $\langle\vec u,\vec v\rangle=0$: $3m+2m-4=0$.</span></div><div class="ans-line">$m=\frac45$</div>`,
            say: "Vuông góc khi tích vô hướng bằng không: m nhân ba cộng hai nhân m cộng trừ một nhân bốn, bằng năm m trừ bốn, bằng không. Vậy m bằng bốn phần năm." },
          { html: R`<div class="box q"><span class="lbl">Bài 3 (m13)</span>Tìm hình chiếu vuông góc của $\vec u=(2,3,1)$ lên phương $\vec v=(1,1,0)$.</div>`,
            say: "Bài ba, câu m mười ba. Tìm hình chiếu vuông góc của u bằng hai, ba, một lên phương v bằng một, một, không.", wait: 20 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\langle\vec u,\vec v\rangle=2+3+0=5$, $\|\vec v\|^2=2$.</span></div><div class="step"><b class="n">B2</b><span>$\frac52\vec v=\left(\frac52,\frac52,0\right)$. Kiểm tra: $\vec u-\left(\frac52,\frac52,0\right)=\left(-\frac12,\frac12,1\right)\perp\vec v$ ✔.</span></div><div class="ans-line">$\left(\frac52,\frac52,0\right)$</div>`,
            say: "Bước một: tích vô hướng u, v bằng năm, bình phương độ dài v bằng hai. Bước hai: hình chiếu bằng năm phần hai nhân v, bằng năm phần hai, năm phần hai, không. Kiểm tra: u trừ hình chiếu bằng trừ một phần hai, một phần hai, một, có tích vô hướng với v bằng không, đúng là vuông góc." }
        ]}
      ]},

      /* ================= 3.6 TÍCH HỮU HƯỚNG ================= */
      { sec: "3.6", title: "Tích hữu hướng (tích vector)", scenes: [
        { title: "Vặn ốc vít", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Vặn một con ốc bằng cờ lê: tay đặt ở vị trí $\vec r$ (từ tâm ốc), lực $\vec F$.<br>Ốc tiến <b>vuông góc</b> với mặt phẳng chứa $\vec r,\vec F$; vặn càng xa tâm, lực càng vuông góc với cờ lê thì càng mạnh: $\|\vec r\|\|\vec F\|\sin\varphi$.<br>Vật lý gọi đó là <b>mô-men lực</b> $\vec r\times\vec F$.</div>`,
            say: "Ví dụ mở đầu. Em dùng cờ lê vặn một con ốc: tay đặt ở vị trí r tính từ tâm ốc, tác dụng một lực F. Con ốc tiến vào hoặc lùi ra theo phương vuông góc với mặt phẳng chứa r và F. Tay càng xa tâm, lực càng vuông góc với cờ lê thì vặn càng mạnh: hiệu quả tỉ lệ với chuẩn r nhân chuẩn F nhân sin góc. Trong vật lý, đại lượng đó gọi là mô men lực, là một vectơ vuông góc với cả r và F. Phép toán tạo ra nó gọi là tích hữu hướng." }
        ]},
        { title: "Gợi nhớ tích có hướng lớp 12", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Toán 12 (chương trình mới) / Vật lý</span>Tích có hướng $[\vec a,\vec b]$: vector vuông góc với $\vec a,\vec b$; dùng tìm vectơ pháp tuyến của mặt phẳng, tính diện tích, thể tích.<br>Diện tích hình bình hành $=ab\sin\varphi$ (lớp 10).</div>`,
            say: "Gợi nhớ: ở lớp mười hai em đã gặp tích có hướng, ký hiệu ngoặc vuông a, b, là một vectơ vuông góc với cả a và b, dùng để tìm vectơ pháp tuyến của mặt phẳng và tính diện tích, thể tích. Còn từ lớp mười: diện tích hình bình hành có hai cạnh a, b và góc xen giữa phi bằng a nhân b nhân sin phi." }
        ]},
        { title: "Định nghĩa 3.6", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.6 Tích hữu hướng</span>$\vec u\times\vec v=\vec u\wedge\vec v$, gọi là <b>tích vector</b> của $\vec u,\vec v$ (theo đúng thứ tự đó), là vector:<ul><li>$\vec u\times\vec v$ <b>vuông góc</b> với mặt phẳng $(\vec u,\vec v)$;</li><li>$(\vec u,\vec v,\vec u\times\vec v)$ là <b>tam diện thuận</b>;</li><li>$\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\||\sin(\widehat{\vec u,\vec v})|=\sqrt{\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2}$.</li></ul></div>`,
            say: "Định nghĩa ba chấm sáu. Tích hữu hướng u nhân v, còn viết u nêm v, gọi là tích vectơ của u và v theo đúng thứ tự đó, là vectơ thỏa ba điều kiện. Một: nó vuông góc với mặt phẳng chứa u và v. Hai: ba vectơ u, v, u nhân v tạo thành tam diện thuận, tức là theo quy tắc bàn tay phải. Ba: độ dài của nó bằng chuẩn u nhân chuẩn v nhân giá trị tuyệt đối sin góc, cũng bằng căn của chuẩn u bình nhân chuẩn v bình trừ bình phương tích vô hướng." },
          { html: R`<div data-widget="vec3d" data-u="2,0,0" data-v="1,2,0" data-show="cross,sum"></div><div class="box"><span class="lbl">Ý nghĩa hình học</span>$\|\vec u\times\vec v\|$ = <b>diện tích hình bình hành</b> tạo bởi $\vec u,\vec v$. Quy ước: $\vec u\times\vec v=\vec O$ nếu một vector bằng $\vec O$ hoặc $\vec u\parallel\vec v$.</div>`,
            say: "Ý nghĩa hình học: độ dài của u nhân v bằng diện tích hình bình hành tạo bởi u và v, vì diện tích bằng đáy nhân chiều cao, và chiều cao chính là chuẩn v nhân sin góc. Trên hình, mũi tên tím đứng thẳng là u nhân v, vuông góc với hình bình hành màu xanh. Để định nghĩa chặt chẽ, quy ước u nhân v bằng vectơ không khi một trong hai vectơ bằng không hoặc hai vectơ song song, vì khi đó hình bình hành bị bẹp." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ (giáo trình)</span>$\vec e_1\times\vec e_1=\vec O$, $\quad\vec e_1\times\vec e_2=\vec e_3$, $\quad\vec e_1\times\vec e_3=-\vec e_2$.</div>`,
            say: "Ví dụ trong giáo trình. e một nhân e một bằng vectơ không, vì song song. e một nhân e hai bằng e ba: vuông góc với cả hai, độ dài bằng một nhân một nhân sin chín mươi độ bằng một, và e một, e hai, e ba là tam diện thuận. e một nhân e ba bằng trừ e hai: phải là trừ e hai, vì bộ e một, e ba, e hai là tam diện nghịch, nên ta cần đảo dấu để được tam diện thuận." },
          { html: R`<div class="box thm"><span class="lbl">Công thức qua tọa độ</span>$$\vec u\times\vec v=\begin{vmatrix}\vec e_1&\vec e_2&\vec e_3\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}=\begin{vmatrix}u_2&u_3\\v_2&v_3\end{vmatrix}\vec e_1-\begin{vmatrix}u_1&u_3\\v_1&v_3\end{vmatrix}\vec e_2+\begin{vmatrix}u_1&u_2\\v_1&v_2\end{vmatrix}\vec e_3$$</div><div class="callout">Mẹo “che cột”: thành phần $k$ = định thức cấp 2 khi che cột $k$; <b>đổi dấu thành phần giữa</b>. Định thức cấp 2: $\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$.</div>`,
            say: "Công thức qua tọa độ, giáo trình viết dưới dạng một định thức cấp ba hình thức, có hàng đầu là ba vectơ cơ sở. Khai triển theo hàng đầu, ta được ba định thức cấp hai. Mẹo che cột: viết hai hàng tọa độ của u và v. Thành phần thứ nhất là định thức cấp hai khi che cột một; thành phần thứ hai là định thức khi che cột hai, nhưng nhớ đổi dấu; thành phần thứ ba là định thức khi che cột ba. Định thức cấp hai a, b, c, d bằng a d trừ b c, chéo chính trừ chéo phụ. Chương năm sẽ học kỹ về định thức." }
        ]},
        { title: "Chứng minh công thức tọa độ", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh (giáo trình)</span>Gọi $\vec u\times\vec v=(x,y,z)$. Từ các tính chất $\vec u\times\vec v\perp\vec u$, $\vec u\times\vec v\perp\vec v$, $\|\vec u\times\vec v\|^2=\|\vec u\|^2\|\vec v\|^2\sin^2(\widehat{\vec u,\vec v})$ ta có hệ:<br>$u_1x+u_2y+u_3z=0$<br>$v_1x+v_2y+v_3z=0$<br>$x^2+y^2+z^2=(u_1v_2-u_2v_1)^2+(u_1v_3-u_3v_1)^2+(u_2v_3-u_3v_2)^2$</div>`,
            say: "Chứng minh trong giáo trình. Gọi u nhân v có tọa độ x, y, z. Từ ba tính chất của định nghĩa: vuông góc với u nên tích vô hướng với u bằng không, cho phương trình thứ nhất. Vuông góc với v cho phương trình thứ hai. Bình phương độ dài bằng chuẩn u bình nhân chuẩn v bình nhân sin bình góc, mà theo đẳng thức Lagrange, đại lượng này bằng tổng bình phương ba định thức cấp hai, cho phương trình thứ ba." },
          { html: R`<div class="box pf">Hai phương trình đầu ⇒ $(x,y,z)$ tỉ lệ với $\left(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1\right)$ (thử lại: thay vào phương trình đầu được $0$).<br>Phương trình thứ ba ⇒ hệ số tỉ lệ là $\pm1$. Điều kiện <b>tam diện thuận</b> chọn dấu $+$ (kiểm tra với $\vec e_1\times\vec e_2=\vec e_3$). $\square$</div><div class="box"><span class="lbl">Đẳng thức Lagrange (dùng ở trên)</span>$\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2=(u_1v_2-u_2v_1)^2+(u_1v_3-u_3v_1)^2+(u_2v_3-u_3v_2)^2$ — khai triển hai vế là thấy (bài lt3).</div>`,
            say: "Giải hệ. Hai phương trình tuyến tính đầu cho thấy x, y, z tỉ lệ với bộ ba định thức u hai v ba trừ u ba v hai, u ba v một trừ u một v ba, u một v hai trừ u hai v một. Em có thể thử lại: thay bộ đó vào phương trình thứ nhất, các số hạng triệt tiêu hết. Phương trình thứ ba cho biết hệ số tỉ lệ bằng cộng hoặc trừ một. Cuối cùng, điều kiện tam diện thuận chọn dấu cộng, kiểm tra với trường hợp e một nhân e hai bằng e ba. Đẳng thức dùng ở phương trình thứ ba gọi là đẳng thức Lagrange, chứng minh bằng cách khai triển hai vế, có trong bài tập lt ba." }
        ]},
        { title: "Tính chất", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">Tính chất (giáo trình)</span>$\vec u\times\vec v=-\,\vec v\times\vec u$ &nbsp;(phản giao hoán)<br>$(\alpha\vec u+\beta\vec v)\times\vec w=\alpha\,\vec u\times\vec w+\beta\,\vec v\times\vec w$ &nbsp;(tuyến tính)</div><div class="box warn"><span class="lbl">Bẫy</span>Đổi thứ tự thì <b>đổi dấu</b>. Quên đổi dấu thành phần giữa là lỗi phổ biến nhất. Luôn <b>kiểm tra</b>: $\langle\vec u\times\vec v,\vec u\rangle=\langle\vec u\times\vec v,\vec v\rangle=0$.</div>`,
            say: "Hai tính chất. Phản giao hoán: v nhân u bằng trừ u nhân v. Đổi thứ tự thì đổi dấu, vì tam diện thuận trở thành nghịch. Tuyến tính theo từng biến. Bẫy lớn nhất khi tính toán: quên đổi dấu thành phần ở giữa. Cách tự kiểm tra rất nhanh: kết quả phải có tích vô hướng bằng không với cả u và v." }
        ]},
        { title: "Tóm tắt mục 3.6", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.6</span><ul><li>$\vec u\times\vec v$: vuông góc $\vec u,\vec v$; thuận; độ dài $=\|\vec u\|\|\vec v\||\sin\varphi|$ = diện tích hình bình hành.</li><li>Tọa độ: $(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$ — che cột, đổi dấu giữa.</li><li>$\vec u\parallel\vec v\iff\vec u\times\vec v=\vec O$; $\ S_\triangle=\frac12\|\overrightarrow{AB}\times\overrightarrow{AC}\|$.</li></ul></div>`,
            say: "Tóm tắt mục ba chấm sáu. Tích hữu hướng là một vectơ vuông góc với u và v, tạo tam diện thuận, có độ dài bằng diện tích hình bình hành. Công thức tọa độ theo mẹo che cột, đổi dấu thành phần giữa. Hai vectơ song song khi tích hữu hướng bằng không. Diện tích tam giác bằng một nửa độ dài tích hữu hướng hai cạnh." }
        ]},
        { title: "Luyện tập mục 3.6", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 1 (m15)</span>Tính $(1,2,3)\times(0,1,-1)$.</div>`,
            say: "Bài một, câu m mười lăm. Tính một, hai, ba nhân có hướng với không, một, trừ một.", wait: 25 },
          { html: R`<div class="step"><b class="n">B1</b><span>Hai hàng: $\begin{matrix}1&2&3\\0&1&-1\end{matrix}$.</span></div><div class="step"><b class="n">B2</b><span>Che cột 1: $2\cdot(-1)-3\cdot1=-5$. Che cột 2, <b>đổi dấu</b>: $-(1\cdot(-1)-3\cdot0)=1$. Che cột 3: $1\cdot1-2\cdot0=1$.</span></div><div class="step"><b class="n">B3</b><span>Kiểm tra: $\langle(-5,1,1),(1,2,3)\rangle=-5+2+3=0$ ✔; $\langle(-5,1,1),(0,1,-1)\rangle=0$ ✔.</span></div><div class="ans-line">$(-5,1,1)$</div>`,
            say: "Bước một: viết hai hàng một, hai, ba và không, một, trừ một. Bước hai: che cột một, còn lại hai, ba ở hàng trên và một, trừ một ở hàng dưới: hai nhân trừ một trừ ba nhân một bằng trừ năm. Che cột hai, còn một, ba và không, trừ một: một nhân trừ một trừ ba nhân không bằng trừ một, đổi dấu thành một. Che cột ba, còn một, hai và không, một: một nhân một trừ hai nhân không bằng một. Bước ba: kiểm tra tích vô hướng với u: trừ năm cộng hai cộng ba bằng không; với v: không cộng một trừ một bằng không. Kết quả trừ năm, một, một." },
          { html: R`<div class="box q"><span class="lbl">Bài 2 (dạng 4 — ví dụ mẫu)</span>Tính diện tích tam giác $A(1,0,0)$, $B(0,2,0)$, $C(0,0,2)$.</div>`,
            say: "Bài hai, ví dụ mẫu của dạng bốn. Tính diện tích tam giác có ba đỉnh A một, không, không; B không, hai, không; C không, không, hai.", wait: 30 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\overrightarrow{AB}=(-1,2,0)$, $\overrightarrow{AC}=(-1,0,2)$.</span></div><div class="step"><b class="n">B2</b><span>$\overrightarrow{AB}\times\overrightarrow{AC}=(2\cdot2-0\cdot0,\ -((-1)\cdot2-0\cdot(-1)),\ (-1)\cdot0-2\cdot(-1))=(4,2,2)$.</span></div><div class="step"><b class="n">B3</b><span>$\|(4,2,2)\|=\sqrt{24}=2\sqrt6$ = diện tích hình bình hành ⇒ tam giác bằng một nửa.</span></div><div class="ans-line">$S_{ABC}=\sqrt6\approx2{,}45$</div>`,
            say: "Bước một: hai vectơ cạnh chung đỉnh A: A B bằng trừ một, hai, không; A C bằng trừ một, không, hai. Bước hai: tích hữu hướng. Che cột một: hai nhân hai trừ không nhân không bằng bốn. Che cột hai: trừ một nhân hai trừ không nhân trừ một bằng trừ hai, đổi dấu thành hai. Che cột ba: trừ một nhân không trừ hai nhân trừ một bằng hai. Được bốn, hai, hai. Bước ba: độ dài bằng căn của mười sáu cộng bốn cộng bốn, căn hai mươi bốn bằng hai căn sáu. Đó là diện tích hình bình hành; tam giác bằng một nửa, tức căn sáu, xấp xỉ hai phẩy bốn lăm." },
          { html: R`<div class="box q"><span class="lbl">Bài 3 (m17)</span>Không tính, cho biết $(2,-4,6)\times(-1,2,-3)$ bằng bao nhiêu? Vì sao?</div>`,
            say: "Bài ba. Không cần tính, em cho biết hai, trừ bốn, sáu nhân có hướng với trừ một, hai, trừ ba bằng bao nhiêu? Vì sao?", wait: 15 },
          { html: R`<div class="step"><b class="n">B1</b><span>$(2,-4,6)=-2\cdot(-1,2,-3)$ ⇒ hai vector <b>cùng phương</b>.</span></div><div class="step"><b class="n">B2</b><span>Góc $180^\circ$ ⇒ $\sin=0$ ⇒ độ dài tích bằng $0$ (hình bình hành bẹp).</span></div><div class="ans-line">$\vec O$ (giáo trình: $\vec u\parallel\vec v\iff\vec u\times\vec v=\vec O$).</div>`,
            say: "Ta thấy hai, trừ bốn, sáu bằng trừ hai lần trừ một, hai, trừ ba, nên hai vectơ cùng phương, ngược hướng. Góc giữa chúng là một trăm tám mươi độ, sin bằng không, hình bình hành bị bẹp, diện tích bằng không. Vậy tích hữu hướng là vectơ không. Đây chính là ví dụ b ở mục ba chấm bảy: hai vectơ song song khi và chỉ khi tích hữu hướng bằng không." }
        ]}
      ]},

      /* ================= 3.7 TÍCH HỖN HỢP ================= */
      { sec: "3.7", title: "Tích hỗn hợp", scenes: [
        { title: "Thể tích chiếc hộp nghiêng", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu</h3><div class="box ex">Một hộp quà bị đè nghiêng thành <b>hình hộp xiên</b> dựng trên ba cạnh $\vec u,\vec v,\vec w$. Thể tích = diện tích đáy × chiều cao.<br>Diện tích đáy: $\|\vec u\times\vec v\|$ (mục 3.6). Chiều cao: hình chiếu của $\vec w$ lên phương vuông góc với đáy, tức phương $\vec u\times\vec v$.</div>`,
            say: "Ví dụ mở đầu. Một hộp quà bị đè nghiêng thành hình hộp xiên, dựng trên ba cạnh u, v, w. Thể tích bằng diện tích đáy nhân chiều cao. Diện tích đáy là độ dài u nhân v theo mục ba chấm sáu. Chiều cao là độ dài hình chiếu của w lên phương vuông góc với đáy, mà phương đó chính là phương của u nhân v. Kết hợp lại, ta được một phép nhân của ba vectơ: tích hỗn hợp." }
        ]},
        { title: "Gợi nhớ thể tích", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 12</span>Hình hộp: $V=S_{\text{đáy}}\cdot h$. Tứ diện (chóp tam giác): $V=\frac13S_{\text{đáy}}\cdot h$ ⇒ tứ diện $ABCD$ bằng $\frac16$ hình hộp dựng trên $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$.</div>`,
            say: "Gợi nhớ lớp mười hai. Thể tích hình hộp bằng diện tích đáy nhân chiều cao. Thể tích hình chóp bằng một phần ba diện tích đáy nhân chiều cao. Tứ diện A B C D có đáy là tam giác, bằng nửa hình bình hành, lại có hệ số một phần ba, nên bằng một phần sáu thể tích hình hộp dựng trên ba cạnh A B, A C, A D." }
        ]},
        { title: "Định nghĩa 3.7", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.7 Tích hỗn hợp</span>Tích hỗn hợp của ba vector $\vec u,\vec v,\vec w$ là <b>số</b> $$(\vec u,\vec v,\vec w)=\langle\vec u\times\vec v,\vec w\rangle.$$</div><div class="box thm"><span class="lbl">Về mặt hình học</span>$|(\vec u,\vec v,\vec w)|=\|\vec u\times\vec v\|\,\|\vec w\|\,|\cos(\vec u\times\vec v,\vec w)|$ = diện tích đáy × chiều cao = <b>thể tích hình hộp</b> tạo bởi $\vec u,\vec v,\vec w$.</div>`,
            say: "Định nghĩa ba chấm bảy. Tích hỗn hợp của ba vectơ u, v, w là một số, bằng tích vô hướng của u nhân v với w. Về mặt hình học, giá trị tuyệt đối của nó bằng độ dài u nhân v, nhân độ dài w, nhân giá trị tuyệt đối cô sin góc giữa u nhân v và w. Thừa số đầu là diện tích đáy; hai thừa số sau là chiều cao. Vậy giá trị tuyệt đối của tích hỗn hợp bằng thể tích hình hộp tạo bởi u, v, w." },
          { html: R`<div data-widget="vec3d" data-u="2,0,0" data-v="0.6,1.8,0" data-w="0.5,0.4,1.6" data-show="box,cross"></div>`,
            say: "Hình minh họa: hình hộp xiên màu vàng dựng trên u, v, w. Mũi tên tím là u nhân v, vuông góc với đáy. Thể tích bằng độ dài mũi tên tím nhân với phần của w chiếu lên phương mũi tên tím." },
          { html: R`<div class="box thm"><span class="lbl">Công thức qua tọa độ</span>$$(\vec u,\vec v,\vec w)=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}$$ (thay hàng $\vec e_1,\vec e_2,\vec e_3$ trong công thức $\vec u\times\vec v$ bằng $w_1,w_2,w_3$).</div><div class="box"><span class="lbl">Hướng</span>$(\vec u,\vec v,\vec w)>0$ ⇔ $\cos(\vec u\times\vec v,\vec w)>0$: hệ <b>thuận</b>. $(\vec u,\vec v,\vec w)<0$: hệ <b>nghịch</b>.</div>`,
            say: "Công thức qua tọa độ: tích hỗn hợp bằng định thức cấp ba có ba hàng là tọa độ của u, v, w. Lý do: tích vô hướng của u nhân v với w là w một nhân thành phần thứ nhất, cộng w hai nhân thành phần thứ hai, cộng w ba nhân thành phần thứ ba, đúng bằng khai triển định thức khi thay hàng e một, e hai, e ba bằng w một, w hai, w ba. Dấu của tích hỗn hợp cho biết hướng: dương thì bộ ba u, v, w là thuận, âm là nghịch." },
          { html: R`<div class="box thm"><span class="lbl">Ví dụ (giáo trình) — ba tiêu chuẩn vàng</span>a) $\vec u\perp\vec v\iff\langle\vec u,\vec v\rangle=0$.<br>b) $\vec u\parallel\vec v\iff\vec u\times\vec v=\vec O$.<br>c) $\vec u,\vec v,\vec w$ <b>đồng phẳng</b> $\iff(\vec u,\vec v,\vec w)=0$.</div>`,
            say: "Giáo trình kết thúc mục ba bằng ba ví dụ, ta gọi là ba tiêu chuẩn vàng. a: hai vectơ vuông góc khi tích vô hướng bằng không. b: hai vectơ song song khi tích hữu hướng bằng vectơ không. c: ba vectơ đồng phẳng khi tích hỗn hợp bằng không, vì khi đó hình hộp bị bẹp, thể tích bằng không. Ba tiêu chuẩn này dùng xuyên suốt mục bốn." },
          { html: R`<div class="box warn"><span class="lbl">Bẫy</span>Đổi chỗ hai vector thì tích hỗn hợp <b>đổi dấu</b>: $(\vec v,\vec u,\vec w)=-(\vec u,\vec v,\vec w)$. Thể tích lấy <b>trị tuyệt đối</b>. Tứ diện: nhớ hệ số $\frac16$.</div>`,
            say: "Bẫy: đổi chỗ hai vectơ thì tích hỗn hợp đổi dấu, nên thể tích phải lấy giá trị tuyệt đối. Với tứ diện, nhớ nhân thêm một phần sáu." }
        ]},
        { title: "Tóm tắt mục 3.7", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.7</span><ul><li>$(\vec u,\vec v,\vec w)=\langle\vec u\times\vec v,\vec w\rangle$ = định thức 3 hàng tọa độ.</li><li>$|\cdot|$ = thể tích hình hộp; tứ diện $=\frac16|\cdot|$.</li><li>Dấu: $>0$ thuận, $<0$ nghịch; $=0$ đồng phẳng.</li></ul></div>`,
            say: "Tóm tắt mục ba chấm bảy. Tích hỗn hợp bằng tích vô hướng của u nhân v với w, tính bằng định thức ba hàng tọa độ. Giá trị tuyệt đối là thể tích hình hộp; tứ diện bằng một phần sáu. Dấu cho biết thuận hay nghịch, và bằng không khi ba vectơ đồng phẳng." }
        ]},
        { title: "Luyện tập mục 3.7", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài 1 (dạng 5 — ví dụ mẫu)</span>Tìm $m$ để $\vec u=(1,1,m)$, $\vec v=(0,1,1)$, $\vec w=(1,0,2)$ đồng phẳng.</div>`,
            say: "Bài một, ví dụ mẫu dạng năm. Tìm m để ba vectơ u bằng một, một, m; v bằng không, một, một; w bằng một, không, hai đồng phẳng.", wait: 30 },
          { html: R`<div class="step"><b class="n">B1</b><span>Đồng phẳng ⇔ $(\vec u,\vec v,\vec w)=0$ (ví dụ c).</span></div><div class="step"><b class="n">B2</b><span>Khai triển hàng 1: $1\begin{vmatrix}1&1\\0&2\end{vmatrix}-1\begin{vmatrix}0&1\\1&2\end{vmatrix}+m\begin{vmatrix}0&1\\1&0\end{vmatrix}=2-(-1)+m(-1)=3-m$.</span></div><div class="ans-line">$m=3$</div>`,
            say: "Bước một: ba vectơ đồng phẳng khi tích hỗn hợp bằng không. Bước hai: khai triển định thức theo hàng một với dấu cộng, trừ, cộng. Số một nhân định thức một, một, không, hai bằng hai. Trừ một nhân định thức không, một, một, hai bằng không trừ một, tức trừ một, nên trừ trừ một thành cộng một. Cộng m nhân định thức không, một, một, không bằng trừ một, được trừ m. Tổng cộng ba trừ m. Cho bằng không, m bằng ba." },
          { html: R`<div class="box q"><span class="lbl">Bài 2 (s9)</span>Tính thể tích tứ diện $A(0,0,0)$, $B(1,2,0)$, $C(0,1,3)$, $D(2,0,1)$.</div>`,
            say: "Bài hai, câu trả lời ngắn s chín. Tính thể tích tứ diện A không, không, không; B một, hai, không; C không, một, ba; D hai, không, một.", wait: 30 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\overrightarrow{AB}=(1,2,0)$, $\overrightarrow{AC}=(0,1,3)$, $\overrightarrow{AD}=(2,0,1)$.</span></div><div class="step"><b class="n">B2</b><span>$\begin{vmatrix}1&2&0\\0&1&3\\2&0&1\end{vmatrix}=1(1-0)-2(0-6)+0=13$.</span></div><div class="step"><b class="n">B3</b><span>$V=\frac16|13|=\frac{13}6$.</span></div><div class="ans-line">$V=\frac{13}6\approx2{,}17$</div>`,
            say: "Bước một: ba vectơ cạnh chung đỉnh A, vì A là gốc tọa độ nên chúng có tọa độ đúng bằng tọa độ B, C, D. Bước hai: định thức. Một nhân một nhân một trừ ba nhân không bằng một; trừ hai nhân không nhân một trừ ba nhân hai, tức trừ hai nhân trừ sáu bằng mười hai; cộng không. Tổng mười ba. Bước ba: thể tích tứ diện bằng một phần sáu giá trị tuyệt đối, bằng mười ba phần sáu, xấp xỉ hai phẩy một bảy." },
          { html: R`<div class="box q"><span class="lbl">Bài 3</span>Bộ $(\vec e_2,\vec e_1,\vec e_3)$ là thuận hay nghịch? Kiểm tra bằng tích hỗn hợp.</div>`,
            say: "Bài ba, quay lại câu hỏi ở bài hai. Bộ e hai, e một, e ba là thuận hay nghịch? Hãy kiểm tra bằng tích hỗn hợp.", wait: 15 },
          { html: R`<div class="step"><b class="n">B1</b><span>$(\vec e_2,\vec e_1,\vec e_3)=\begin{vmatrix}0&1&0\\1&0&0\\0&0&1\end{vmatrix}=0-1\cdot(1-0)+0=-1<0$.</span></div><div class="ans-line">Hệ nghịch — khớp với quy tắc bàn tay phải ở bài 2.</div>`,
            say: "Tích hỗn hợp bằng định thức các hàng không, một, không; một, không, không; không, không, một. Khai triển hàng một: chỉ còn số hạng giữa, trừ một nhân định thức một, không, không, một bằng trừ một. Kết quả âm, nên hệ là nghịch, khớp với kết luận bằng bàn tay phải ở video trước. Tích hỗn hợp cho ta một cách kiểm tra hướng bằng con số." }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn bài 3", scenes: [
        { title: "Bảng công thức", kind: "recap", steps: [
          { html: R`<table class="grid-t"><tr><th>Mục</th><th>Công thức</th><th>Ý nghĩa</th></tr><tr><td>3.1–3.2</td><td>cộng, nhân số theo từng tọa độ</td><td>dời chỗ, co giãn</td></tr><tr><td>3.3–3.4</td><td>$\sqrt{v_1^2+v_2^2+v_3^2}$; $\overrightarrow{AB}$ = ngọn − gốc</td><td>độ dài, khoảng cách</td></tr><tr><td>3.5</td><td>$u_1v_1+u_2v_2+u_3v_3$</td><td>góc, vuông góc, hình chiếu</td></tr><tr><td>3.6</td><td>che cột, đổi dấu giữa</td><td>vector pháp, diện tích</td></tr><tr><td>3.7</td><td>định thức cấp 3</td><td>thể tích, đồng phẳng</td></tr></table>`,
            say: "Tổng ôn bài ba. Cộng và nhân với số tính theo từng tọa độ. Độ dài là căn tổng bình phương; khoảng cách là độ dài của ngọn trừ gốc. Tích vô hướng nhân tương ứng rồi cộng, dùng cho góc, vuông góc, hình chiếu. Tích hữu hướng tính bằng mẹo che cột đổi dấu giữa, cho vectơ pháp và diện tích. Tích hỗn hợp là định thức cấp ba, cho thể tích và điều kiện đồng phẳng." },
          { html: R`<div class="callout">🧠 <b>Vô hướng → góc · Hữu hướng → diện tích · Hỗn hợp → thể tích</b><br>⊥ ⇔ $\langle\cdot,\cdot\rangle=0$ · ∥ ⇔ $\times=\vec O$ · đồng phẳng ⇔ $(\cdot,\cdot,\cdot)=0$</div>`,
            say: "Một câu để nhớ cả bài: vô hướng cho góc, hữu hướng cho diện tích, hỗn hợp cho thể tích. Và ba tiêu chuẩn vàng: vuông góc khi tích vô hướng bằng không, song song khi tích hữu hướng bằng không, đồng phẳng khi tích hỗn hợp bằng không." },
          { html: R`<div class="box warn"><span class="lbl">5 bẫy</span><ol><li>Tích vô hướng là <b>số</b>.</li><li>Quên đổi dấu thành phần giữa của $\vec u\times\vec v$.</li><li>$\vec v\times\vec u=-\vec u\times\vec v$.</li><li>Hình chiếu chia $\|\vec v\|^2$.</li><li>Tứ diện: $\frac16$, tam giác: $\frac12$, lấy trị tuyệt đối.</li></ol></div>`,
            say: "Năm bẫy: tích vô hướng là số; quên đổi dấu thành phần giữa; tích hữu hướng phản giao hoán; công thức hình chiếu chia bình phương độ dài; và tứ diện nhân một phần sáu, tam giác nhân một phần hai, nhớ lấy giá trị tuyệt đối." },
          { html: R`<div style="text-align:center"><div style="font-size:54px">🎉</div><h3>Hoàn thành bài 3!</h3><p>Tiếp theo: <b>Video 4 — Đường thẳng và mặt phẳng</b>: dùng ba phép nhân để lập phương trình, xét vị trí, tính góc và khoảng cách.</p></div>`,
            say: "Chúc mừng em đã hoàn thành bài trọng tâm của chương. Hãy vào phòng thí nghiệm, dùng máy tính ba phép nhân để tự kiểm tra các bài vừa làm. Ở video cuối của chương, ta dùng chính ba phép nhân này để lập phương trình đường thẳng, mặt phẳng, xét vị trí tương đối, tính góc và khoảng cách. Hẹn gặp lại em!" }
        ]}
      ]}
    ]
  });
})();
