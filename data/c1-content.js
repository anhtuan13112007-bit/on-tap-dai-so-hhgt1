/* =========================================================
   CHƯƠNG 1 — KHÔNG GIAN VECTOR HÌNH HỌC  (nội dung lý thuyết, dạng bài, video ôn nhanh)
   Nguồn: Giáo trình Đại số và Hình học giải tích 1 — Tạ Lê Lợi (ĐH Đà Lạt), trang 15–26
   ========================================================= */
(function () {
  const R = String.raw;
  window.DSTT = window.DSTT || { chapters: {} };

  window.DSTT.chapters[1] = {
    id: 1,
    code: "C1",
    title: "Không gian vector hình học",
    subtitle: "Vector · Tọa độ Descartes · Ba phép nhân vector · Đường thẳng & mặt phẳng",
    color: "#2dd4bf",
    sourcePdf: "Chương 1.pdf",
    lecturePdf: "bai-giang/chuong1.pdf",
    /* Các mục nhỏ của giáo trình → mục lý thuyết (t) + video bài giảng (v) */
    sections: {
      "1.1": { title: "Vector: định nghĩa, bằng nhau, vector không, vector đối", t: "t1", v: "bg1" },
      "1.2": { title: "Cộng vector, hệ thức Chasles", t: "t1", v: "bg1" },
      "1.3": { title: "Nhân vector với số", t: "t2", v: "bg1" },
      "2.1": { title: "Hệ cơ sở Descartes", t: "t3", v: "bg2" },
      "2.2": { title: "Tọa độ điểm, tọa độ vector", t: "t3", v: "bg2" },
      "2.3": { title: "Mô tả đối tượng hình học bằng phương trình, phương trình tham số", t: "t4", v: "bg2" },
      "3.1": { title: "Công thức cộng vector", t: "t5", v: "bg3" },
      "3.2": { title: "Công thức nhân vector với số", t: "t5", v: "bg3" },
      "3.3": { title: "Công thức tính độ dài", t: "t5", v: "bg3" },
      "3.4": { title: "Công thức tính khoảng cách", t: "t5", v: "bg3" },
      "3.5": { title: "Tích vô hướng", t: "t6", v: "bg3" },
      "3.6": { title: "Tích hữu hướng (tích vector)", t: "t7", v: "bg3" },
      "3.7": { title: "Tích hỗn hợp", t: "t7", v: "bg3" },
      "4.1": { title: "Phương trình đường thẳng", t: "t8", v: "bg4" },
      "4.2": { title: "Phương trình mặt phẳng", t: "t8", v: "bg4" },
      "4.3": { title: "Một số bài toán: vị trí, góc, khoảng cách, vuông góc chung", t: "t9", v: "bg4" }
    },
    goals: [
      R`Hiểu vector là <b>đoạn thẳng định hướng</b>; cộng vector theo quy tắc <b>hình bình hành / tam giác</b>, hệ thức <b>Chasles</b>, nhân vector với số.`,
      R`Dùng <b>hệ cơ sở Descartes</b> $(O;\vec e_1,\vec e_2,\vec e_3)$ để đại số hóa: tọa độ điểm, tọa độ vector, độ dài, khoảng cách.`,
      R`Thành thạo <b>ba phép nhân</b>: tích vô hướng (góc, vuông góc, hình chiếu), tích hữu hướng (diện tích, vector pháp), tích hỗn hợp (thể tích, đồng phẳng).`,
      R`Lập <b>phương trình tham số, chính tắc</b> của đường thẳng và <b>phương trình tổng quát</b> của mặt phẳng.`,
      R`Giải 7 bài toán cơ bản: <b>vị trí tương đối</b>, <b>góc</b>, <b>khoảng cách</b> (điểm–mặt, điểm–đường, đường–đường), <b>đường vuông góc chung</b>.`
    ],

    /* ---------- BẢN ĐỒ TƯ DUY ---------- */
    mindmap: {
      center: "Chương I",
      branches: [
        { name: "Vector hình học", t: "t1", color: "#2dd4bf", items: ["Đoạn thẳng định hướng", "Bằng nhau ⇔ hình bình hành", "Quy tắc hình bình hành / tam giác", "Chasles", "Nhân với số αv"] },
        { name: "Tọa độ Descartes", t: "t3", color: "#fb923c", items: ["(O; e₁, e₂, e₃)", "OM = x e₁ + y e₂ + z e₃", "Độ dài: Pythagore", "Khoảng cách AB", "Phương trình & tham số"] },
        { name: "Ba phép nhân", t: "t6", color: "#34d399", items: ["Vô hướng ⟨u,v⟩ → góc", "Hữu hướng u×v → diện tích", "Hỗn hợp (u,v,w) → thể tích", "⊥ ⇔ ⟨u,v⟩=0", "đồng phẳng ⇔ (u,v,w)=0"] },
        { name: "Đường & mặt", t: "t8", color: "#fbbf24", items: ["Đường: M₀ + t v", "Chính tắc (x−x₀)/a = …", "Mặt: Ax+By+Cz+D=0", "Vector pháp n = u×v", "Mặt qua 3 điểm"] },
        { name: "Bài toán 1–7", t: "t9", color: "#f472b6", items: ["Vị trí tương đối", "Góc: |cos|, sin", "d(M,P), d(M,Δ)", "d(Δ₁,Δ₂) chéo nhau", "Đường vuông góc chung"] }
      ]
    },

    /* ---------- PHÒNG THÍ NGHIỆM ---------- */
    lab: [
      { icon: "🧊", title: "Vector trong không gian 3D", desc: R`Nhập $\vec u,\vec v$; kéo để xoay hình. Xem $\vec u+\vec v$ (hình bình hành), $\vec u\times\vec v$ (vuông góc, độ dài = diện tích), hình chiếu của $\vec u$ lên $\vec v$.`, widget: "vec3d", opts: { u: "2,1,0", v: "0,1,2" } },
      { icon: "🧮", title: "Máy tính ba phép nhân vector", desc: R`Tính $\langle\vec u,\vec v\rangle$, $\vec u\times\vec v$ (khai triển 3 định thức cấp 2), $(\vec u,\vec v,\vec w)$, góc, diện tích, thể tích — kết quả <b>chính xác</b> (phân số, căn).`, widget: "vecops" },
      { icon: "📐", title: "Lập phương trình mặt phẳng & đường thẳng", desc: R`Mặt phẳng qua 3 điểm hoặc qua 1 điểm với 2 vector chỉ phương; đường thẳng là giao của 2 mặt phẳng (tìm điểm + vector chỉ phương).`, widget: "planeline" },
      { icon: "🔀", title: "Xét vị trí tương đối", desc: R`Hai mặt phẳng, đường thẳng – mặt phẳng, hai đường thẳng (cắt / song song / trùng / chéo nhau), có ghi từng bước kiểm tra.`, widget: "relpos" },
      { icon: "📏", title: "Khoảng cách, góc & đường vuông góc chung", desc: R`Điểm – mặt phẳng (kèm hình chiếu $H$), điểm – đường thẳng, hai đường thẳng chéo nhau (kèm chân đường vuông góc chung).`, widget: "dist3" }
    ],

    /* ---------- LÝ THUYẾT TÓM TẮT ---------- */
    theory: [
      {
        id: "t1", icon: "🏹", title: "Vector hình học — định nghĩa và phép cộng",
        blocks: [
          { type: "def", title: "Định nghĩa 1.1", html: R`Trong không gian Euclid $E_3$, một <b>vector</b> là một <b>đoạn thẳng được định hướng</b> $\overrightarrow{AB}$. Ký hiệu $\overrightarrow{AB}=\vec v$.
            <ul><li>$A$: điểm <b>gốc</b>, $B$: điểm <b>ngọn</b>.</li><li>Đường thẳng $AB$: <b>phương</b>; chiều từ $A$ đến $B$: <b>hướng</b>.</li><li>Độ dài đoạn $AB$: $\|\overrightarrow{AB}\|$.</li></ul>` },
          { type: "def", title: "Bằng nhau, vector không, vector đối", html: R`$\overrightarrow{AB}=\overrightarrow{CD}$ nếu chúng <b>cùng độ dài và cùng hướng</b>, tức $ABDC$ là hình bình hành.<br><b>Vector không</b> $\vec O$: gốc trùng ngọn. <b>Vector đối</b>: $-\overrightarrow{AB}=\overrightarrow{BA}$.` },
          { type: "note", title: "Vector tự do và vector buộc", html: R`Ở đây hai vector bằng nhau được xem là <b>một</b> (có thể “tịnh tiến” vector đi bất cứ đâu) — gọi là vector tự do. Khái niệm <b>vector buộc</b> thì xem hai vector có gốc khác nhau là khác nhau (như lực tác dụng tại một điểm trong vật lý).` },
          { type: "def", title: "1.2 Cộng vector", html: R`$\vec u+\vec v$ xác định bởi <b>quy tắc hình bình hành</b> (đặt chung gốc, lấy đường chéo) hay <b>quy tắc tam giác</b> (nối ngọn $\vec u$ với gốc $\vec v$): $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.` },
          { type: "thm", title: "Tính chất của phép cộng", html: R`Với mọi $\vec u,\vec v,\vec w$: $\ \vec u+\vec v=\vec v+\vec u$; $\ (\vec u+\vec v)+\vec w=\vec u+(\vec v+\vec w)$; $\ \vec v+\vec O=\vec v$; $\ \vec v+(-\vec v)=\vec O$.<br>⇒ Tập các vector với phép cộng là một <b>nhóm Abel</b> (Chương 0, mục 1.2).` },
          { type: "formula", title: "Hệ thức Chasles", html: R`$$\overrightarrow{A_0A_1}+\overrightarrow{A_1A_2}+\cdots+\overrightarrow{A_{n-1}A_n}=\overrightarrow{A_0A_n}$$` },
          { type: "tip", title: "Mẹo nhớ: Chasles = “nối đuôi”", html: R`Ngọn vector trước trùng gốc vector sau thì “xóa” điểm ở giữa: $\overrightarrow{A\color{#f472b6}B}+\overrightarrow{\color{#f472b6}B\color{#fb923c}C}+\overrightarrow{\color{#fb923c}CD}=\overrightarrow{AD}$. Muốn <b>chèn</b> điểm $M$ bất kỳ: $\overrightarrow{AB}=\overrightarrow{AM}+\overrightarrow{MB}$; muốn <b>trừ</b>: $\overrightarrow{AB}=\overrightarrow{MB}-\overrightarrow{MA}$.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`$\overrightarrow{AB}=\overrightarrow{CD}$ ⇔ $ABDC$ (<b>không phải</b> $ABCD$) là hình bình hành — chú ý thứ tự đỉnh. Và nói chung $\|\vec u+\vec v\|\neq\|\vec u\|+\|\vec v\|$ (chỉ bằng khi $\vec u,\vec v$ cùng hướng).` }
        ]
      },
      {
        id: "t2", icon: "✖️", title: "Nhân vector với số — cùng phương",
        blocks: [
          { type: "def", title: "1.3 Nhân vector với số", html: R`$\alpha\vec v$ là vector có <b>độ dài $|\alpha|\,\|\vec v\|$</b>, <b>cùng hướng</b> $\vec v$ nếu $\alpha>0$, <b>ngược hướng</b> $\vec v$ nếu $\alpha<0$, và $0\vec v=\vec O$.` },
          { type: "thm", title: "Tính chất", html: R`$\alpha(\beta\vec v)=(\alpha\beta)\vec v$; $\ (\alpha+\beta)\vec v=\alpha\vec v+\beta\vec v$; $\ \alpha(\vec u+\vec v)=\alpha\vec u+\alpha\vec v$; $\ 1\vec v=\vec v$.<br>Cùng với 4 tính chất của phép cộng, đây là <b>8 tiên đề</b> mà Chương III sẽ dùng để định nghĩa <b>không gian vector</b> tổng quát.` },
          { type: "def", title: "Cùng phương (song song)", html: R`$\vec u\parallel\vec v$ nếu chúng nằm trên hai đường thẳng song song (hoặc trùng nhau). Với $\vec v\neq\vec O$: $\ \vec u\parallel\vec v\iff\vec u=k\vec v$ với một số $k$.<br>Ba điểm $A,B,C$ <b>thẳng hàng</b> $\iff\overrightarrow{AC}=k\overrightarrow{AB}$.` },
          { type: "ex", title: "Ví dụ", html: R`$M$ là trung điểm $AB$ ⇔ $\overrightarrow{MA}+\overrightarrow{MB}=\vec O$ ⇔ $\overrightarrow{OM}=\frac12\left(\overrightarrow{OA}+\overrightarrow{OB}\right)$ với mọi điểm $O$. $G$ là trọng tâm tam giác $ABC$ ⇔ $\overrightarrow{OG}=\frac13\left(\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}\right)$.` },
          { type: "tip", title: "Mẹo nhớ", html: R`Số $\alpha$ là “<b>núm chỉnh</b>”: $|\alpha|$ chỉnh độ dài, <b>dấu</b> của $\alpha$ chỉnh hướng. $\alpha=-1$ cho vector đối, $\alpha=0$ cho vector không.` },
          { type: "warn", title: "Bẫy", html: R`Độ dài của $\alpha\vec v$ là $|\alpha|\|\vec v\|$ chứ <b>không</b> phải $\alpha\|\vec v\|$: ví dụ $\|-3\vec v\|=3\|\vec v\|$.` }
        ]
      },
      {
        id: "t3", icon: "🧭", title: "Hệ cơ sở Descartes — Tọa độ",
        blocks: [
          { type: "def", title: "2.1 Hệ cơ sở Descartes", html: R`Bộ bốn $(O;\vec e_1,\vec e_2,\vec e_3)$ gồm <b>gốc</b> $O$ và các <b>vector cơ sở</b> thỏa:
            <ul><li>(i) $\vec e_1,\vec e_2,\vec e_3$ vuông góc với nhau từng đôi;</li><li>(ii) $\|\vec e_1\|=\|\vec e_2\|=\|\vec e_3\|=1$;</li><li>(iii) $(\vec e_1,\vec e_2,\vec e_3)$ tạo thành <b>tam diện thuận</b>.</li></ul>Các đường thẳng qua $O$ theo $\vec e_1,\vec e_2,\vec e_3$ là các trục $Ox,Oy,Oz$. Đồng nhất $E_2$ với mặt phẳng $Oxy$.` },
          { type: "tip", title: "Tam diện thuận — quy tắc bàn tay phải", html: R`Duỗi bàn tay phải: <b>ngón cái</b> chỉ $\vec e_1$ ($Ox$), <b>ngón trỏ</b> chỉ $\vec e_2$ ($Oy$) thì <b>ngón giữa</b> (gập vuông góc) chỉ $\vec e_3$ ($Oz$). Hoặc: nhìn từ ngọn $\vec e_3$ xuống, quay $\vec e_1$ đến $\vec e_2$ một góc $90^\circ$ <b>ngược chiều kim đồng hồ</b>.` },
          { type: "def", title: "2.2 Tọa độ điểm, tọa độ vector", html: R`Mỗi điểm $M\in E_3$ ứng với <b>duy nhất</b> bộ ba $(x,y,z)$ (nhờ chiếu vuông góc lên các trục):
            $$\overrightarrow{OM}=x\vec e_1+y\vec e_2+z\vec e_3 .$$ Mỗi vector $\vec v$, đặt gốc tại $O$ có ngọn $A$: $\vec v=\overrightarrow{OA}=v_1\vec e_1+v_2\vec e_2+v_3\vec e_3$, viết $\vec v=(v_1,v_2,v_3)$.` },
          { type: "note", title: "Nhận xét — đại số hóa", html: R`Khi chọn hệ cơ sở, ta <b>đồng nhất $E_3$ với $\mathbb R^3$</b>: mỗi điểm, mỗi vector là một bộ ba số. Bài toán hình học trở thành bài toán <b>tính toán với số</b> — đó là ý tưởng của <b>Hình học giải tích</b> (Descartes, Fermat).` },
          { type: "ex", title: "Ví dụ", html: R`$\vec e_1=(1,0,0)$, $\vec e_2=(0,1,0)$, $\vec e_3=(0,0,1)$, $O=(0,0,0)$. Điểm $M(2,-1,3)$ ⇔ $\overrightarrow{OM}=2\vec e_1-\vec e_2+3\vec e_3$. Hình chiếu của $M$ lên mặt $Oxy$ là $(2,-1,0)$, lên trục $Oz$ là $(0,0,3)$.` },
          { type: "warn", title: "Bẫy", html: R`Tọa độ vector $\overrightarrow{AB}$ là <b>ngọn trừ gốc</b>: $\overrightarrow{AB}=(b_1-a_1,b_2-a_2,b_3-a_3)$, không phải “gốc trừ ngọn”.` }
        ]
      },
      {
        id: "t4", icon: "〰️", title: "Mô tả đối tượng hình học bằng phương trình",
        blocks: [
          { type: "def", title: "2.3 Phương trình của một tập điểm", html: R`Tập $X=\{M: M\text{ thỏa điều kiện }(P)\}$ được cho bởi <b>phương trình</b> $F(x,y,z)=0$ nếu: $\ M$ thỏa $(P)\iff$ tọa độ $(x,y,z)$ của $M$ thỏa $F(x,y,z)=0$.<br>Nhiều điều kiện $(P_1),\dots,(P_k)$ ⇒ $X$ là <b>giao</b> ⇒ cho bởi <b>hệ phương trình</b> $F_1=0,\dots,F_k=0$.` },
          { type: "ex", title: "Ví dụ trong giáo trình", html: R`Đường tròn tâm $A(a,b)$ bán kính $R$ (trong mặt phẳng): $(x-a)^2+(y-b)^2-R^2=0$.<br>Mặt cầu tâm $A(a,b,c)$ bán kính $R$: $(x-a)^2+(y-b)^2+(z-c)^2-R^2=0$.<br>Hệ $(x-a)^2+(y-b)^2+(z-c)^2=R^2,\ z=0$: giao của mặt cầu và mặt phẳng — một <b>đường tròn</b> trên $Oxy$ (nếu khác rỗng).` },
          { type: "def", title: "Phương trình tham số", html: R`<b>Đường cong</b> $C$: $M\in C\iff x=f(t),\ y=g(t),\ z=h(t)$, $t\in I\subset\mathbb R$ (<b>1 tham số</b>).<br><b>Mặt cong</b> $S$: $x=f(s,t),\ y=g(s,t),\ z=h(s,t)$, $(s,t)\in D\subset\mathbb R^2$ (<b>2 tham số</b>).` },
          { type: "formula", title: "Hai ví dụ tham số", html: R`Đường tròn: $\begin{cases}x=a+R\cos t\\ y=b+R\sin t\end{cases}$, $t\in[0,2\pi]$ ($t$ là góc quay).
            $$\text{Mặt cầu: }\begin{cases}x=a+R\cos s\sin t\\ y=b+R\sin s\sin t\\ z=c+R\cos t\end{cases},\ (s,t)\in[0,\pi]\times[0,2\pi]$$` },
          { type: "tip", title: "Mẹo nhớ: đếm tham số", html: R`<b>Số tham số = số “chiều tự do”</b>: đường (1 chiều) cần 1 tham số; mặt (2 chiều) cần 2 tham số. Ngược lại, trong không gian: <b>1 phương trình</b> thường cho một <b>mặt</b>, <b>hệ 2 phương trình</b> thường cho một <b>đường</b>.` },
          { type: "warn", title: "Bẫy", html: R`Trong <b>không gian</b>, phương trình $(x-a)^2+(y-b)^2=R^2$ (thiếu $z$) <b>không</b> phải đường tròn mà là một <b>mặt trụ</b>: $z$ tùy ý. Muốn có đường tròn phải thêm phương trình mặt phẳng, ví dụ $z=0$.` }
        ]
      },
      {
        id: "t5", icon: "📏", title: "Công thức tọa độ: cộng, nhân số, độ dài, khoảng cách",
        blocks: [
          { type: "formula", title: "3.1 – 3.3 Công thức", html: R`Với $\vec u=(u_1,u_2,u_3)$, $\vec v=(v_1,v_2,v_3)$:
            $$\vec u+\vec v=(u_1+v_1,\,u_2+v_2,\,u_3+v_3),\qquad \alpha\vec v=(\alpha v_1,\alpha v_2,\alpha v_3)$$
            $$\|\vec v\|=\sqrt{v_1^2+v_2^2+v_3^2}\quad\text{(công thức Pythagore)}$$` },
          { type: "formula", title: "3.4 Khoảng cách hai điểm", html: R`$A(a_1,a_2,a_3)$, $B(b_1,b_2,b_3)$: $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}=(b_1-a_1,b_2-a_2,b_3-a_3)$,
            $$d(A,B)=\|\overrightarrow{AB}\|=\sqrt{(b_1-a_1)^2+(b_2-a_2)^2+(b_3-a_3)^2}.$$` },
          { type: "warn", title: "Lưu ý về giáo trình (trang 19)", html: R`Công thức 3.4 trong giáo trình in thiếu một dấu ngoặc ở số hạng cuối: “$b_3-a_3)^2$”. Đúng là $(b_3-a_3)^2$.` },
          { type: "ex", title: "Ví dụ", html: R`$A(1,2,3)$, $B(3,-1,9)$: $\overrightarrow{AB}=(2,-3,6)$, $AB=\sqrt{4+9+36}=7$. Trung điểm $I=\left(\frac{1+3}2,\frac{2-1}2,\frac{3+9}2\right)=\left(2,\frac12,6\right)$.` },
          { type: "tip", title: "Mẹo: Pythagore hai lần", html: R`Vì sao có $\sqrt{v_1^2+v_2^2+v_3^2}$? Đường chéo đáy hình hộp: $\sqrt{v_1^2+v_2^2}$; rồi Pythagore lần nữa với chiều cao $v_3$: $\sqrt{(v_1^2+v_2^2)+v_3^2}$.` },
          { type: "note", title: "Trung điểm, trọng tâm, thẳng hàng", html: R`Trung điểm $AB$: trung bình cộng tọa độ. Trọng tâm tam giác: trung bình cộng 3 đỉnh. $A,B,C$ thẳng hàng ⇔ $\overrightarrow{AB},\overrightarrow{AC}$ có tọa độ <b>tỉ lệ</b> ⇔ $\overrightarrow{AB}\times\overrightarrow{AC}=\vec O$ (mục 3.6).` }
        ]
      },
      {
        id: "t6", icon: "🎯", title: "Tích vô hướng",
        blocks: [
          { type: "def", title: "3.5 Định nghĩa", html: R`Tích vô hướng của $\vec u,\vec v$ là <b>một số</b>:
            $$\langle\vec u,\vec v\rangle=\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\widehat{\vec u,\vec v}).$$` },
          { type: "formula", title: "Công thức qua tọa độ", html: R`$$\langle\vec u,\vec v\rangle=u_1v_1+u_2v_2+u_3v_3$$
            Hệ quả: $\ \cos(\widehat{\vec u,\vec v})=\dfrac{u_1v_1+u_2v_2+u_3v_3}{\sqrt{u_1^2+u_2^2+u_3^2}\sqrt{v_1^2+v_2^2+v_3^2}}$, $\quad\vec u\perp\vec v\iff\langle\vec u,\vec v\rangle=0$.` },
          { type: "thm", title: "Chứng minh (giáo trình)", html: R`Gọi $\vec u=\overrightarrow{OA}$, $\vec v=\overrightarrow{OB}$. Tính $\|\overrightarrow{AB}\|^2=\|\vec v-\vec u\|^2$ hai cách:<br>• bằng tọa độ: $u_1^2+u_2^2+u_3^2+v_1^2+v_2^2+v_3^2-2(u_1v_1+u_2v_2+u_3v_3)$;<br>• bằng <b>định lý hàm cos</b> trong tam giác $OAB$: $OA^2+OB^2-2\,OA\,OB\cos\widehat{AOB}$.<br>So sánh hai vế ⇒ $\|\vec u\|\|\vec v\|\cos=u_1v_1+u_2v_2+u_3v_3$. $\square$` },
          { type: "thm", title: "Tính chất", html: R`$\langle\vec u,\vec v\rangle=\langle\vec v,\vec u\rangle$; $\ \langle\alpha\vec u+\beta\vec v,\vec w\rangle=\alpha\langle\vec u,\vec w\rangle+\beta\langle\vec v,\vec w\rangle$; $\ \langle\vec v,\vec v\rangle=\|\vec v\|^2\ge0$, và $\langle\vec v,\vec v\rangle=0\iff\vec v=\vec O$.` },
          { type: "formula", title: "Hình chiếu vuông góc (bài tập trong giáo trình)", html: R`Hình chiếu vuông góc của $\vec u$ lên phương $\vec v\ (\neq\vec O)$:
            $$\operatorname{pr}_{\vec v}\vec u=\frac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\,\vec v .$$` },
          { type: "tip", title: "Mẹo nhớ: dấu của tích vô hướng", html: R`$\langle\vec u,\vec v\rangle>0$: góc <b>nhọn</b>; $=0$: <b>vuông</b>; $<0$: góc <b>tù</b>. “Nhân tương ứng rồi cộng” — giống lớp 10 nhưng thêm thành phần thứ ba.` },
          { type: "warn", title: "Bẫy", html: R`$\langle\vec u,\vec v\rangle=0$ <b>không</b> suy ra $\vec u=\vec O$ hay $\vec v=\vec O$ (ví dụ $\langle\vec e_1,\vec e_2\rangle=0$). Tích vô hướng là <b>số</b>, không phải vector — viết $\langle\vec u,\vec v\rangle\vec w$ là một vector, còn $\langle\langle\vec u,\vec v\rangle,\vec w\rangle$ vô nghĩa.` }
        ]
      },
      {
        id: "t7", icon: "🧲", title: "Tích hữu hướng và tích hỗn hợp",
        blocks: [
          { type: "def", title: "3.6 Tích hữu hướng (tích vector)", html: R`$\vec u\times\vec v=\vec u\wedge\vec v$ là <b>vector</b> thỏa:
            <ul><li>$\vec u\times\vec v$ <b>vuông góc</b> với mặt phẳng $(\vec u,\vec v)$;</li><li>$(\vec u,\vec v,\vec u\times\vec v)$ là <b>tam diện thuận</b>;</li><li>$\|\vec u\times\vec v\|=\|\vec u\|\|\vec v\||\sin(\widehat{\vec u,\vec v})|=\sqrt{\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2}$.</li></ul>
            Quy ước $\vec u\times\vec v=\vec O$ nếu một vector bằng $\vec O$ hoặc $\vec u\parallel\vec v$. Hình học: $\|\vec u\times\vec v\|$ = <b>diện tích hình bình hành</b> tạo bởi $\vec u,\vec v$.` },
          { type: "formula", title: "Công thức qua tọa độ", html: R`$$\vec u\times\vec v=\begin{vmatrix}\vec e_1&\vec e_2&\vec e_3\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}=\left(\begin{vmatrix}u_2&u_3\\v_2&v_3\end{vmatrix},\ -\begin{vmatrix}u_1&u_3\\v_1&v_3\end{vmatrix},\ \begin{vmatrix}u_1&u_2\\v_1&v_2\end{vmatrix}\right)$$
            $=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$.` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`$\vec e_1\times\vec e_1=\vec O$, $\ \vec e_1\times\vec e_2=\vec e_3$, $\ \vec e_1\times\vec e_3=-\vec e_2$. Theo vòng $1\to2\to3\to1$: $\vec e_2\times\vec e_3=\vec e_1$, $\vec e_3\times\vec e_1=\vec e_2$.` },
          { type: "thm", title: "Tính chất", html: R`$\vec u\times\vec v=-\,\vec v\times\vec u$ (<b>phản giao hoán</b>); $\ (\alpha\vec u+\beta\vec v)\times\vec w=\alpha\,\vec u\times\vec w+\beta\,\vec v\times\vec w$; $\ \vec u\times\vec u=\vec O$.` },
          { type: "tip", title: "Mẹo tính nhanh: “che cột”", html: R`Viết hai hàng $\begin{matrix}u_1&u_2&u_3\\v_1&v_2&v_3\end{matrix}$. Thành phần thứ $k$ = định thức cấp 2 khi <b>che cột $k$</b>, và <b>đổi dấu thành phần giữa</b> (dấu $+,-,+$). Kiểm tra lại: kết quả phải có tích vô hướng bằng $0$ với cả $\vec u$ và $\vec v$.` },
          { type: "def", title: "3.7 Tích hỗn hợp", html: R`$(\vec u,\vec v,\vec w)=\langle\vec u\times\vec v,\vec w\rangle$ — một <b>số</b>.
            $$(\vec u,\vec v,\vec w)=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}$$
            $|(\vec u,\vec v,\vec w)|$ = <b>thể tích hình hộp</b> tạo bởi $\vec u,\vec v,\vec w$ (diện tích đáy × chiều cao). $(\vec u,\vec v,\vec w)>0$: hệ <b>thuận</b>; $<0$: hệ <b>nghịch</b>.` },
          { type: "thm", title: "Ba tiêu chuẩn quan trọng (ví dụ trong giáo trình)", html: R`a) $\vec u\perp\vec v\iff\langle\vec u,\vec v\rangle=0$.<br>b) $\vec u\parallel\vec v\iff\vec u\times\vec v=\vec O$.<br>c) $\vec u,\vec v,\vec w$ <b>đồng phẳng</b> $\iff(\vec u,\vec v,\vec w)=0$.` },
          { type: "tip", title: "Mẹo nhớ: 3 tích ↔ 3 “kích thước”", html: R`<b>Vô hướng → góc</b> (1 số, đo độ “cùng hướng”); <b>hữu hướng → diện tích</b> (1 vector vuông góc); <b>hỗn hợp → thể tích</b> (1 số có dấu). Thể tích tứ diện $=\dfrac16|(\vec u,\vec v,\vec w)|$, diện tích tam giác $=\dfrac12\|\vec u\times\vec v\|$.` },
          { type: "warn", title: "Bẫy", html: R`$\vec u\times\vec v\neq\vec v\times\vec u$ (đổi thứ tự thì đổi dấu). Quên đổi dấu thành phần thứ hai là lỗi phổ biến nhất. Tích hỗn hợp đổi chỗ hai vector thì đổi dấu: $(\vec v,\vec u,\vec w)=-(\vec u,\vec v,\vec w)$.` }
        ]
      },
      {
        id: "t8", icon: "📐", title: "Phương trình đường thẳng và mặt phẳng",
        blocks: [
          { type: "def", title: "4.1 Đường thẳng", html: R`Đường thẳng qua $M_0(x_0,y_0,z_0)$ có <b>vector chỉ phương</b> $\vec v=(a,b,c)\neq\vec O$: $\ \Delta=\{M: \overrightarrow{M_0M}\parallel\vec v\}$, tức $M\in\Delta\iff\overrightarrow{M_0M}=t\vec v$, $t\in\mathbb R$.` },
          { type: "formula", title: "Phương trình tham số và chính tắc", html: R`$$\begin{cases}x=x_0+ta\\ y=y_0+tb\\ z=z_0+tc\end{cases}\ (t\in\mathbb R)\qquad\qquad \frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}\ \ (a,b,c\neq0)$$` },
          { type: "def", title: "4.2 Mặt phẳng", html: R`Mặt phẳng qua $M_0$ có hai <b>vector chỉ phương</b> không song song $\vec u,\vec v$: $\ P=\{M:\overrightarrow{M_0M},\vec u,\vec v\ \text{đồng phẳng}\}$, tức $\overrightarrow{M_0M}=s\vec u+t\vec v$.<br>Tham số: $x=x_0+su_1+tv_1,\ y=y_0+su_2+tv_2,\ z=z_0+su_3+tv_3$.` },
          { type: "formula", title: "Phương trình tổng quát", html: R`$M\in P\iff(\overrightarrow{M_0M},\vec u,\vec v)=\langle\overrightarrow{M_0M},\vec u\times\vec v\rangle=0$, cho
            $$Ax+By+Cz+D=0,\qquad \vec n=\vec u\times\vec v=(A,B,C)\neq\vec O\ \text{là vector pháp (}\perp P\text{)}.$$
            Cụ thể: $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$.` },
          { type: "ex", title: "Ví dụ", html: R`Mặt phẳng qua $A(4,-1,3)$, $B(3,2,1)$, $C(-1,3,2)$: $\overrightarrow{AB}=(-1,3,-2)$, $\overrightarrow{AC}=(-5,4,-1)$, $\vec n=\overrightarrow{AB}\times\overrightarrow{AC}=(5,9,11)$ ⇒ $5x+9y+11z-44=0$.` },
          { type: "tip", title: "Mẹo nhớ: “đường cần 1 vector, mặt cần 2 vector”", html: R`Đường thẳng = <b>1 điểm + 1 vector chỉ phương</b>. Mặt phẳng = <b>1 điểm + 2 vector chỉ phương</b> = <b>1 điểm + 1 vector pháp</b> ($\vec n=\vec u\times\vec v$). Mặt phẳng chắn ba trục tại $a,b,c\ne0$: $\dfrac xa+\dfrac yb+\dfrac zc=1$.` },
          { type: "note", title: "Đường thẳng là giao hai mặt phẳng", html: R`Hệ $\begin{cases}A_1x+B_1y+C_1z+D_1=0\\A_2x+B_2y+C_2z+D_2=0\end{cases}$ ($\vec n_1\nparallel\vec n_2$) là một đường thẳng có vector chỉ phương $\vec v=\vec n_1\times\vec n_2$; tìm một điểm bằng cách cho một ẩn một giá trị rồi giải hai ẩn còn lại.` },
          { type: "warn", title: "Bẫy", html: R`Phương trình chính tắc có mẫu bằng $0$ (ví dụ $c=0$) thì phải hiểu là tử bằng $0$: $z=z_0$. Đừng “chia cho 0”. Và một đường thẳng có <b>vô số</b> phương trình (đổi điểm, nhân $\vec v$ với số khác 0) — đáp án khác nhau vẫn có thể cùng đúng.` }
        ]
      },
      {
        id: "t9", icon: "🔀", title: "Vị trí tương đối và góc (Bài toán 1–3)",
        blocks: [
          { type: "thm", title: "Bài toán 1: hai mặt phẳng $P_1,P_2$", html: R`Xét hệ hai phương trình $A_ix+B_iy+C_iz+D_i=0$:
            <ul><li>$P_1\cap P_2$ là một đường thẳng (cắt nhau) $\iff A_1B_2-A_2B_1,\ B_1C_2-B_2C_1,\ C_1A_2-C_2A_1$ không đồng thời bằng $0$ ($\iff\vec n_1\times\vec n_2\ne\vec O$);</li><li>$P_1\parallel P_2\iff A_1:A_2=B_1:B_2=C_1:C_2\neq D_1:D_2$;</li><li>$P_1\equiv P_2\iff A_1:A_2=B_1:B_2=C_1:C_2=D_1:D_2$.</li></ul>` },
          { type: "thm", title: R`Bài toán 2: đường thẳng $\Delta$ và mặt phẳng $P$`, html: R`$\Delta$ qua $M_0$, chỉ phương $\vec v=(a,b,c)$; $P: Ax+By+Cz+D=0$. Thay $M=M_0+t\vec v$: $(Aa+Bb+Cc)t+Ax_0+By_0+Cz_0+D=0$.
            <ul><li>$\Delta$ cắt $P$ $\iff Aa+Bb+Cc\neq0$;</li><li>$\Delta\parallel P\iff Aa+Bb+Cc=0,\ Ax_0+By_0+Cz_0+D\neq0$;</li><li>$\Delta\subset P\iff Aa+Bb+Cc=0,\ Ax_0+By_0+Cz_0+D=0$.</li></ul>` },
          { type: "thm", title: "Hai đường thẳng (dùng tích hỗn hợp)", html: R`$\Delta_1$ qua $M_1$, chỉ phương $\vec v_1$; $\Delta_2$ qua $M_2$, chỉ phương $\vec v_2$.
            <ul><li><b>Đồng phẳng</b> $\iff(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})=0$; khi đó <b>cắt nhau</b> nếu $\vec v_1\times\vec v_2\neq\vec O$, <b>song song/trùng</b> nếu $\vec v_1\times\vec v_2=\vec O$ (trùng khi thêm $M_2\in\Delta_1$).</li><li><b>Chéo nhau</b> $\iff(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})\neq0$.</li></ul>` },
          { type: "formula", title: "Bài toán 3: góc", html: R`$$\cos(P_1,P_2)=|\cos(\vec n_1,\vec n_2)|=\frac{|A_1A_2+B_1B_2+C_1C_2|}{\sqrt{A_1^2+B_1^2+C_1^2}\sqrt{A_2^2+B_2^2+C_2^2}}$$
            $$\sin(\Delta,P)=|\cos(\vec v,\vec n)|=\frac{|Aa+Bb+Cc|}{\sqrt{A^2+B^2+C^2}\sqrt{a^2+b^2+c^2}},\qquad \cos(\Delta_1,\Delta_2)=|\cos(\vec v_1,\vec v_2)|.$$` },
          { type: "tip", title: "Mẹo nhớ: “đường–mặt dùng sin”", html: R`Góc giữa đường và mặt phụ với góc giữa $\vec v$ và pháp tuyến $\vec n$ ($\alpha+\beta=90^\circ$) nên <b>cos đổi thành sin</b>. Mọi góc giữa đường/mặt đều thuộc $[0^\circ,90^\circ]$ ⇒ luôn có <b>trị tuyệt đối</b>.` },
          { type: "warn", title: "Bẫy", html: R`Hai mặt phẳng song song cần <b>cả</b> tỉ lệ $A:B:C$ bằng nhau <b>và</b> khác tỉ lệ $D$. Đường song song mặt cần $\vec v\perp\vec n$ <b>và</b> một điểm của đường không nằm trên mặt — thiếu điều kiện sau thì đường có thể nằm trong mặt.` }
        ]
      },
      {
        id: "t10", icon: "📏", title: "Khoảng cách và đường vuông góc chung (Bài toán 4–7)",
        blocks: [
          { type: "formula", title: "Bài toán 4: điểm – mặt phẳng", html: R`Hình chiếu của $M_0$ lên $P$: $\ H=(x_0,y_0,z_0)-\dfrac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}(A,B,C)$,
            $$d(M_0,P)=\|\overrightarrow{M_0H}\|=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}.$$` },
          { type: "warn", title: "Lưu ý về giáo trình (trang 24)", html: R`Giáo trình ghi “Suy ra $t=\dfrac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}$”. Thay $H=M_0+t\vec n$ vào phương trình $P$: $(Ax_0+By_0+Cz_0+D)+t(A^2+B^2+C^2)=0$ nên đúng là $t=-\dfrac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}$ (thiếu dấu trừ). Công thức của $H$ và của khoảng cách ngay sau đó vẫn đúng.` },
          { type: "formula", title: "Bài toán 5, 6: điểm – đường, đường – đường", html: R`$$d(M,\Delta)=\frac{\|\overrightarrow{M_0M}\times\vec v\|}{\|\vec v\|}\quad\left(=\frac{\text{diện tích hình bình hành}}{\text{đáy}}\right)$$
            $$d(\Delta_1,\Delta_2)=\frac{|(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})|}{\|\vec v_1\times\vec v_2\|}\quad\left(=\frac{\text{thể tích hình hộp}}{\text{diện tích đáy}}\right)$$` },
          { type: "thm", title: "Bài toán 7: đường vuông góc chung", html: R`Tìm $A_1\in\Delta_1$, $A_2\in\Delta_2$ với $\overrightarrow{A_1A_2}\perp\Delta_1$, $\overrightarrow{A_1A_2}\perp\Delta_2$. Đặt $\overrightarrow{M_1A_1}=x\vec v_1$, $\overrightarrow{M_2A_2}=y\vec v_2$ ⇒ $\overrightarrow{A_1A_2}=\overrightarrow{M_1M_2}+y\vec v_2-x\vec v_1$, và
            $$\begin{cases}\|\vec v_1\|^2x-\langle\vec v_1,\vec v_2\rangle y=\langle\overrightarrow{M_1M_2},\vec v_1\rangle\\ \langle\vec v_1,\vec v_2\rangle x-\|\vec v_2\|^2y=\langle\overrightarrow{M_1M_2},\vec v_2\rangle\end{cases}$$
            Khi $\Delta_1\nparallel\Delta_2$ hệ có nghiệm duy nhất ⇒ có <b>duy nhất</b> một đường vuông góc chung $D=A_1A_2$.<br><b>Cách 2:</b> $\vec v=\vec v_1\times\vec v_2$; $D=P_1\cap P_2$ với $P_1$ qua $M_1$ chứa $\vec v_1,\vec v$ và $P_2$ qua $M_2$ chứa $\vec v_2,\vec v$: $\ (\overrightarrow{M_1M},\vec v_1,\vec v)=0,\ (\overrightarrow{M_2M},\vec v_2,\vec v)=0$.` },
          { type: "warn", title: "Lưu ý về giáo trình (trang 25)", html: R`Bài toán 7 in “$\overrightarrow{A_1A_2}\perp\Delta_1,\ \overrightarrow{A_1A_2}\perp\Delta_1$” — điều kiện thứ hai phải là $\perp\Delta_2$. Phần nhận xét in $\|\vec v_1\times\vec v_2\|=\|\vec v_1\|^2\|\vec v_2\|^2-\langle\vec v_1,\vec v_2\rangle^2$ — đúng ra vế trái là $\|\vec v_1\times\vec v_2\|^{\color{#f87171}2}$ (đẳng thức Lagrange). Hệ phương trình và kết luận vẫn đúng.` },
          { type: "tip", title: "Mẹo nhớ: “chia cho đáy”", html: R`Khoảng cách = <b>chiều cao</b> = (diện tích hoặc thể tích) ÷ đáy. Điểm–đường: <b>diện tích ÷ cạnh</b>. Đường–đường: <b>thể tích ÷ diện tích</b>. Điểm–mặt: thay tọa độ vào phương trình rồi <b>chia cho $\|\vec n\|$</b>.` },
          { type: "note", title: "Mặt phân giác của hai mặt phẳng", html: R`Tập điểm cách đều $P_1,P_2$: $\dfrac{|A_1x+B_1y+C_1z+D_1|}{\|\vec n_1\|}=\dfrac{|A_2x+B_2y+C_2z+D_2|}{\|\vec n_2\|}$ ⇒ hai mặt phẳng (bỏ trị tuyệt đối với dấu $\pm$).` }
        ]
      }
    ],

    /* ---------- DẠNG BÀI ---------- */
    methods: [
      { id: "d1", tag: "Vector", title: "Biến đổi vector: quy tắc hình bình hành, Chasles, nhân với số",
        when: R`Rút gọn tổng vector, chứng minh đẳng thức vector, nhận biết hình bình hành, trung điểm, trọng tâm (chưa cần tọa độ).`,
        steps: [R`Chèn điểm bằng Chasles: $\overrightarrow{AB}=\overrightarrow{AM}+\overrightarrow{MB}$; ghép các vector “nối đuôi”.`, R`Dùng quy tắc hình bình hành: $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$ khi $ABCD$ là hình bình hành.`, R`Dùng vector đối $-\overrightarrow{AB}=\overrightarrow{BA}$ và tính chất nhân số để gom về một vector.`],
        example: { q: R`Rút gọn $\overrightarrow{AB}+\overrightarrow{CD}+\overrightarrow{BC}+\overrightarrow{DA}$.`, a: R`Sắp lại cho nối đuôi: $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}+\overrightarrow{DA}=\overrightarrow{AA}=\vec O$.` },
        related: ["lt3", "x1"] },
      { id: "d2", tag: "Tọa độ", title: "Tọa độ vector, độ dài, khoảng cách, thẳng hàng",
        when: R`Cho tọa độ điểm/vector; tính $\overrightarrow{AB}$, $\|\vec v\|$, $AB$, trung điểm, kiểm tra 3 điểm thẳng hàng.`,
        steps: [R`$\overrightarrow{AB}=$ <b>ngọn − gốc</b>; cộng, nhân số theo từng tọa độ (mục 3.1, 3.2).`, R`$\|\vec v\|=\sqrt{v_1^2+v_2^2+v_3^2}$, $AB=\|\overrightarrow{AB}\|$ (mục 3.3, 3.4).`, R`Thẳng hàng: $\overrightarrow{AC}=k\overrightarrow{AB}$ (tọa độ tỉ lệ).`],
        example: { q: R`Tìm $m$ để $A(1,2,3)$, $B(2,4,5)$, $C(m,8,9)$ thẳng hàng.`, a: R`$\overrightarrow{AB}=(1,2,2)$, $\overrightarrow{AC}=(m-1,6,6)=3(1,2,2)$ ⇒ $m-1=3$ ⇒ $m=4$.` },
        related: ["x1"] },
      { id: "d3", tag: "Tích vô hướng", title: "Tích vô hướng: góc, vuông góc, hình chiếu",
        when: R`Tính góc giữa hai vector, điều kiện vuông góc, hình chiếu của vector lên một phương.`,
        steps: [R`$\langle\vec u,\vec v\rangle=u_1v_1+u_2v_2+u_3v_3$.`, R`$\cos(\widehat{\vec u,\vec v})=\dfrac{\langle\vec u,\vec v\rangle}{\|\vec u\|\|\vec v\|}$; vuông góc ⇔ tích vô hướng $=0$.`, R`Hình chiếu: $\dfrac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\vec v$.`],
        example: { q: R`Tính góc giữa $\vec u=(1,0,1)$ và $\vec v=(0,1,1)$.`, a: R`$\langle\vec u,\vec v\rangle=1$, $\|\vec u\|=\|\vec v\|=\sqrt2$ ⇒ $\cos=\frac12$ ⇒ góc $60^\circ$.` },
        related: ["lt1", "x6"] },
      { id: "d4", tag: "Tích hữu hướng", title: R`Tích hữu hướng: tính $\vec u\times\vec v$, diện tích, vector vuông góc hai vector`,
        when: R`Cần vector vuông góc với 2 vector, diện tích tam giác/hình bình hành, kiểm tra cùng phương.`,
        steps: [R`Viết 2 hàng tọa độ, “che cột” lấy 3 định thức cấp 2, <b>đổi dấu thành phần giữa</b>.`, R`Kiểm tra: $\langle\vec u\times\vec v,\vec u\rangle=\langle\vec u\times\vec v,\vec v\rangle=0$.`, R`$S_{\text{hbh}}=\|\vec u\times\vec v\|$, $S_{\triangle ABC}=\frac12\|\overrightarrow{AB}\times\overrightarrow{AC}\|$.`],
        example: { q: R`Tính diện tích tam giác $A(1,0,0)$, $B(0,2,0)$, $C(0,0,2)$.`, a: R`$\overrightarrow{AB}=(-1,2,0)$, $\overrightarrow{AC}=(-1,0,2)$, tích $=(4,2,2)$, độ dài $2\sqrt6$ ⇒ $S=\sqrt6$.` },
        related: ["lt2", "lt3", "x1"] },
      { id: "d5", tag: "Tích hỗn hợp", title: "Tích hỗn hợp: đồng phẳng, thể tích, hướng thuận/nghịch",
        when: R`Kiểm tra 3 vector (4 điểm) đồng phẳng; tính thể tích hình hộp, tứ diện; xét hệ thuận/nghịch.`,
        steps: [R`$(\vec u,\vec v,\vec w)=$ định thức cấp 3 các tọa độ (hoặc $\langle\vec u\times\vec v,\vec w\rangle$).`, R`Đồng phẳng ⇔ bằng $0$. Bốn điểm $A,B,C,D$: xét $(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})$.`, R`$V_{\text{hộp}}=|(\vec u,\vec v,\vec w)|$, $V_{\text{tứ diện}}=\frac16|(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})|$.`],
        example: { q: R`Tìm $m$ để $\vec u=(1,1,m)$, $\vec v=(0,1,1)$, $\vec w=(1,0,2)$ đồng phẳng.`, a: R`$\begin{vmatrix}1&1&m\\0&1&1\\1&0&2\end{vmatrix}=1\cdot2-1\cdot(-1)+m\cdot(-1)=3-m=0$ ⇒ $m=3$.` },
        related: ["x4", "x6"] },
      { id: "d6", tag: "Mặt phẳng", title: "Lập phương trình mặt phẳng",
        when: R`Mặt phẳng qua 1 điểm + 2 vector chỉ phương, qua 3 điểm, qua 1 điểm + vector pháp, song song mặt cho trước, chứa đường thẳng.`,
        steps: [R`Tìm <b>một điểm</b> $M_0$ và <b>vector pháp</b> $\vec n$: thường $\vec n=\vec u\times\vec v$ (hai vector chỉ phương) hoặc $\overrightarrow{AB}\times\overrightarrow{AC}$.`, R`Viết $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$, khai triển ra $Ax+By+Cz+D=0$.`, R`Thử lại: thay các điểm đã cho vào phương trình.`],
        example: { q: R`Lập phương trình mặt phẳng qua $M_0(3,-1,4)$, có chỉ phương $\vec u=(1,3,-1)$, $\vec v=(-1,2,2)$.`, a: R`$\vec n=\vec u\times\vec v=(8,-1,5)$ ⇒ $8(x-3)-(y+1)+5(z-4)=0$ ⇔ $8x-y+5z-45=0$.` },
        related: ["e1", "e9", "x7"] },
      { id: "d7", tag: "Đường thẳng", title: "Lập phương trình đường thẳng; đổi qua lại giữa các dạng",
        when: R`Đường qua 1 điểm + chỉ phương, qua 2 điểm, giao tuyến hai mặt phẳng (tìm điểm và chỉ phương), viết dạng tham số/chính tắc.`,
        steps: [R`Có $M_0$ và $\vec v$: viết tham số $M_0+t\vec v$ hoặc chính tắc.`, R`Giao hai mặt phẳng: $\vec v=\vec n_1\times\vec n_2$; tìm một điểm bằng cách <b>cho một ẩn một giá trị</b> (ví dụ $z=0$) rồi giải hệ 2 ẩn.`, R`Dạng “$x=\alpha z+\beta,\ y=\gamma z+\delta$” (như trong bài tập): đặt $z=t$ ⇒ $\vec v=(\alpha,\gamma,1)$, điểm $(\beta,\delta,0)$.`],
        example: { q: R`Tìm một điểm và chỉ phương của $D:\ 2x-y+3z-1=0,\ x+y-4z-6=0$.`, a: R`$\vec v=(2,-1,3)\times(1,1,-4)=(1,11,3)$. Cho $z=-1$: $2x-y=4$, $x+y=2$ ⇒ $x=2,y=0$ ⇒ $M_0(2,0,-1)$.` },
        related: ["e2", "e3", "e8", "x3", "x8"] },
      { id: "d8", tag: "Vị trí", title: "Vị trí tương đối; điều kiện tham số; điều kiện đại số ⇔ hình học",
        when: R`Xét hai mặt phẳng / đường–mặt / hai đường thẳng; tìm tham số để song song, đồng phẳng, cắt nhau; viết điều kiện thẳng hàng, đồng quy bằng định thức.`,
        steps: [R`Viết đủ: điểm + chỉ phương cho đường, vector pháp cho mặt.`, R`Hai mặt: so sánh tỉ lệ $A:B:C:D$. Đường–mặt: xét $\langle\vec v,\vec n\rangle$ rồi thử điểm $M_0$. Hai đường: xét $\vec v_1\times\vec v_2$ và $(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})$.`, R`Có tham số: lập điều kiện, giải, rồi <b>kiểm tra loại trường hợp trùng</b>.`],
        example: { q: R`Tìm $a$ để $D:\ x=2z-3,\ y=az+1$ song song với $P:\ x+2y-4z+5=0$.`, a: R`$\vec v=(2,a,1)$, $\vec n=(1,2,-4)$: $2+2a-4=0$ ⇒ $a=1$. Điểm $(-3,1,0)\in D$: $-3+2+5=4\neq0$ ⇒ không nằm trong $P$ ⇒ song song.` },
        related: ["e4", "e5", "e6", "e12"] },
      { id: "d9", tag: "Mặt phẳng", title: "Giao các mặt phẳng; cặp mặt phẳng song song chứa hai đường",
        when: R`Giao của 2 hay 3 mặt phẳng; chứng minh hai mặt phẳng cắt nhau và tìm giao tuyến; dựng hai mặt phẳng song song chứa hai đường chéo nhau.`,
        steps: [R`Giải hệ phương trình (khử dần ẩn). Ba mặt có thể giao nhau tại <b>1 điểm</b>, theo <b>1 đường thẳng</b>, hoặc rỗng.`, R`Giao tuyến hai mặt: chỉ phương $\vec n_1\times\vec n_2$ + một nghiệm riêng.`, R`Hai đường chéo nhau $D,D'$: $\vec n=\vec v\times\vec v'$; $P$ qua điểm của $D$, $P'$ qua điểm của $D'$, cùng pháp tuyến $\vec n$.`],
        example: { q: R`Tìm giao của $P_1: x-2y+z+3=0$, $P_2: 2x+y-z-2=0$, $P_3: 4x-3y+z+4=0$.`, a: R`Khử: $P_1+P_2$: $3x-y+1=0$; $P_3-P_1$: $3x-y+1=0$ — trùng ⇒ hệ có vô số nghiệm. Giao là đường thẳng $x=t$, $y=1+3t$, $z=-1+5t$.` },
        related: ["e7", "e8", "e9"] },
      { id: "d10", tag: "Góc", title: "Góc giữa hai mặt phẳng, hai đường thẳng, đường thẳng và mặt phẳng",
        when: R`Bài hỏi góc; đường cho dưới dạng giao hai mặt phẳng.`,
        steps: [R`Tìm vector pháp các mặt, chỉ phương các đường (đường là giao tuyến: $\vec n_1\times\vec n_2$).`, R`Mặt–mặt, đường–đường: $\cos=\dfrac{|\langle\cdot,\cdot\rangle|}{\|\cdot\|\|\cdot\|}$. Đường–mặt: $\sin=\dfrac{|\langle\vec v,\vec n\rangle|}{\|\vec v\|\|\vec n\|}$.`, R`Đổi ra độ (hoặc để dạng $\arccos$, $\arcsin$).`],
        example: { q: R`Góc giữa $P: x+y+z=3$ và $P': 2x+y-z=4$.`, a: R`$\cos=\dfrac{|2+1-1|}{\sqrt3\sqrt6}=\dfrac{2}{3\sqrt2}=\dfrac{\sqrt2}{3}$ ⇒ góc $=\arccos\frac{\sqrt2}3\approx61{,}87^\circ$.` },
        related: ["e14", "x6"] },
      { id: "d11", tag: "Khoảng cách", title: "Khoảng cách điểm – mặt phẳng; hình chiếu; mặt phân giác",
        when: R`Khoảng cách từ điểm đến mặt; hình chiếu, điểm đối xứng qua mặt; mặt phân giác; khoảng cách hai mặt song song.`,
        steps: [R`Đưa mặt về dạng $Ax+By+Cz+D=0$ (nếu cho bằng điểm + 2 chỉ phương thì tính $\vec n$ trước).`, R`$d=\dfrac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$; hình chiếu $H=M_0-\dfrac{Ax_0+\cdots+D}{A^2+B^2+C^2}\vec n$.`, R`Mặt phân giác: $\dfrac{A_1x+\cdots+D_1}{\|\vec n_1\|}=\pm\dfrac{A_2x+\cdots+D_2}{\|\vec n_2\|}$.`],
        example: { q: R`Khoảng cách từ $A(3,-1,2)$ đến $P: 2x+6y-z=7$.`, a: R`$d=\dfrac{|6-6-2-7|}{\sqrt{4+36+1}}=\dfrac{9}{\sqrt{41}}$.` },
        related: ["e13", "e15", "x2"] },
      { id: "d12", tag: "Khoảng cách", title: "Khoảng cách điểm – đường thẳng, giữa hai đường thẳng",
        when: R`Khoảng cách từ điểm đến đường; khoảng cách hai đường chéo nhau (hoặc song song).`,
        steps: [R`Điểm–đường: $d=\dfrac{\|\overrightarrow{M_0M}\times\vec v\|}{\|\vec v\|}$.`, R`Hai đường chéo nhau: $d=\dfrac{|(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})|}{\|\vec v_1\times\vec v_2\|}$.`, R`Hai đường song song: khoảng cách từ một điểm của đường này đến đường kia.`],
        example: { q: R`Khoảng cách từ $A(4,-3,2)$ đến $D$ qua $(1,0,-1)$, chỉ phương $\vec v=(2,-1,3)$.`, a: R`$\overrightarrow{M_0A}=(3,-3,3)$, $\overrightarrow{M_0A}\times\vec v=(-6,-3,3)$, độ dài $3\sqrt6$; $\|\vec v\|=\sqrt{14}$ ⇒ $d=\dfrac{3\sqrt6}{\sqrt{14}}=\dfrac{3\sqrt{21}}7$.` },
        related: ["e16", "e17", "x5", "x6"] },
      { id: "d13", tag: "Vuông góc chung", title: "Đường vuông góc chung của hai đường chéo nhau",
        when: R`Lập phương trình đường vuông góc chung; tìm hai chân đường vuông góc chung.`,
        steps: [R`$A_1=M_1+s\vec v_1$, $A_2=M_2+t\vec v_2$; $\vec w=\overrightarrow{A_1A_2}$.`, R`Giải $\langle\vec w,\vec v_1\rangle=0$, $\langle\vec w,\vec v_2\rangle=0$ (hệ 2 ẩn $s,t$).`, R`Đường vuông góc chung là $A_1A_2$; kiểm tra $\|\overrightarrow{A_1A_2}\|$ bằng $d(\Delta_1,\Delta_2)$. (Cách 2: giao của hai mặt phẳng chứa $\vec v_1\times\vec v_2$.)`],
        example: { q: R`$\Delta_1$: trục $Ox$; $\Delta_2$: $x=0,\ z=2$. Tìm đường vuông góc chung.`, a: R`$A_1=(s,0,0)$, $A_2=(0,t,2)$, $\vec w=(-s,t,2)$. $\perp(1,0,0)$ ⇒ $s=0$; $\perp(0,1,0)$ ⇒ $t=0$. Đường $A_1A_2$ nối $(0,0,0)$, $(0,0,2)$: trục $Oz$; khoảng cách $2$.` },
        related: ["e18"] },
      { id: "d14", tag: "Đường thẳng", title: "Đường thẳng cắt các đường cho trước và thỏa thêm điều kiện",
        when: R`Tìm đường cắt 2–3 đường cho trước, song song mặt phẳng/phương cho trước, hoặc tạo góc bằng nhau.`,
        steps: [R`Tham số hóa giao điểm: $A=M_1+s\vec v_1\in D_1$, $B=M_2+t\vec v_2\in D_2$, …`, R`Viết điều kiện: song song mặt $P$ ⇔ $\langle\overrightarrow{AB},\vec n\rangle=0$; cắt $D_3$ ⇔ $\overrightarrow{AC}\parallel\overrightarrow{AB}$; góc bằng nhau ⇔ $|\cos|$ bằng nhau…`, R`Giải hệ theo $s,t,\dots$, kết luận (có thể nhiều đường hoặc một họ đường).`],
        example: { q: R`Tìm đường song song với $xOy$ và cắt $D: y=x+2,z=x$; $D': y=2x+1,z=2x-1$; trục $Oz$.`, a: R`Đường nằm trong mặt $z=h$: cắt $D$ tại $(h,h+2,h)$, cắt $D'$ tại $(\frac{h+1}2,h+2,h)$, cắt $Oz$ tại $(0,0,h)$; thẳng hàng ⇔ $(h+2)(h-1)=0$. Đáp số: $\{y=3x,z=1\}$ và $\{y=0,z=-2\}$.` },
        related: ["e10", "e11", "e19"] }
    ],

    /* video bài giảng dài nằm ở c1-video-1.js … c1-video-4.js */
    videos: [],
    quickVideos: [
      {
        id: "v1", title: "Vector hình học trong 6 phút", icon: "🏹",
        scenes: [
          { title: "Vector là gì?", steps: [
            { html: R`<h3>Vector = đoạn thẳng định hướng</h3><div class="big">$\overrightarrow{AB}=\vec v$</div><div class="chips"><span class="chip c1">gốc A</span><span class="chip c2">ngọn B</span><span class="chip c3">phương: đường AB</span><span class="chip c4">hướng: A → B</span></div>`, say: "Chào em. Ở lớp mười em đã quen với vectơ trong mặt phẳng. Chương một đưa vectơ lên không gian ba chiều. Một vectơ là một đoạn thẳng có định hướng A B: A là gốc, B là ngọn, đường thẳng A B cho phương, chiều từ A đến B cho hướng." },
            { html: R`<div class="box"><span class="lbl">Bằng nhau</span>$\overrightarrow{AB}=\overrightarrow{CD}$ ⇔ cùng độ dài, cùng hướng ⇔ $ABDC$ là hình bình hành.</div>`, say: "Hai vectơ bằng nhau khi cùng độ dài và cùng hướng, tức là tứ giác A B D C là hình bình hành. Chú ý thứ tự đỉnh là A, B, D, C chứ không phải A, B, C, D." },
            { html: R`<div class="chips"><span class="chip c5">Vector không $\vec O$: gốc ≡ ngọn</span><span class="chip c1">Vector đối: $-\overrightarrow{AB}=\overrightarrow{BA}$</span></div>`, say: "Vectơ không có gốc trùng ngọn. Vectơ đối của A B là B A, cùng độ dài nhưng ngược hướng." }
          ]},
          { title: "Cộng vector & Chasles", steps: [
            { html: R`<div data-widget="vec3d" data-u="2,1,0" data-v="0,1,2" data-show="sum"></div>`, say: "Để cộng hai vectơ, ta đặt chúng chung gốc rồi lấy đường chéo của hình bình hành, hoặc nối đuôi: ngọn của vectơ thứ nhất là gốc của vectơ thứ hai. Hình đang xoay cho em thấy hình bình hành trong không gian." },
            { html: R`<div class="big">$\overrightarrow{A_0A_1}+\overrightarrow{A_1A_2}+\cdots+\overrightarrow{A_{n-1}A_n}=\overrightarrow{A_0A_n}$</div>`, say: "Hệ thức Chasles: cộng các vectơ nối đuôi nhau thì được vectơ đi từ điểm đầu tiên đến điểm cuối cùng. Các điểm ở giữa bị xóa đi." },
            { html: R`<div class="callout">Phép cộng: giao hoán, kết hợp, có $\vec O$, có vector đối ⇒ <b>nhóm Abel</b> (nhớ Chương 0!)</div>`, say: "Phép cộng vectơ có tính giao hoán, kết hợp, có vectơ không và vectơ đối. Như vậy tập các vectơ với phép cộng là một nhóm Abel, đúng khái niệm em đã học ở chương không." }
          ]},
          { title: "Nhân với số", steps: [
            { html: R`<h3>$\alpha\vec v$</h3><ul><li>độ dài $|\alpha|\,\|\vec v\|$</li><li>$\alpha>0$: cùng hướng; $\alpha<0$: ngược hướng; $0\vec v=\vec O$</li></ul>`, say: "Nhân vectơ v với số alpha: độ dài được nhân với giá trị tuyệt đối của alpha; alpha dương thì giữ hướng, alpha âm thì đảo hướng, alpha bằng không thì được vectơ không." },
            { html: R`<div class="box sum"><span class="lbl">8 tính chất = 8 tiên đề</span>4 tính chất của phép cộng + $\alpha(\beta\vec v)=(\alpha\beta)\vec v$, $(\alpha+\beta)\vec v=\alpha\vec v+\beta\vec v$, $\alpha(\vec u+\vec v)=\alpha\vec u+\alpha\vec v$, $1\vec v=\vec v$.</div>`, say: "Bốn tính chất của phép cộng cùng bốn tính chất của phép nhân với số tạo thành tám tiên đề. Đến chương ba, ta sẽ lấy chính tám tiên đề này để định nghĩa không gian vectơ tổng quát. Vì vậy chương một được gọi là mô hình hình học của không gian vectơ." }
          ]}
        ]
      },
      {
        id: "v2", title: "Tọa độ Descartes: đại số hóa không gian", icon: "🧭",
        scenes: [
          { title: "Hệ cơ sở Descartes", steps: [
            { html: R`<h3>$(O;\vec e_1,\vec e_2,\vec e_3)$</h3><div class="chips"><span class="chip c1">vuông góc từng đôi</span><span class="chip c2">độ dài 1</span><span class="chip c3">tam diện thuận</span></div>`, say: "Descartes đại số hóa không gian bằng một hệ trục tọa độ: điểm gốc O và ba vectơ cơ sở e một, e hai, e ba vuông góc với nhau từng đôi, có độ dài bằng một và tạo thành tam diện thuận." },
            { html: R`<div class="callout">✋ Bàn tay phải: cái → $Ox$, trỏ → $Oy$, giữa → $Oz$</div>`, say: "Để nhớ tam diện thuận, dùng bàn tay phải: ngón cái chỉ trục O x, ngón trỏ chỉ trục O y, thì ngón giữa gập vuông góc sẽ chỉ trục O z." }
          ]},
          { title: "Tọa độ", steps: [
            { html: R`<div class="big">$\overrightarrow{OM}=x\vec e_1+y\vec e_2+z\vec e_3\iff M(x,y,z)$</div>`, say: "Mỗi điểm M ứng với đúng một bộ ba số x, y, z sao cho vectơ O M bằng x e một cộng y e hai cộng z e ba. Ta gọi đó là tọa độ của điểm M." },
            { html: R`<div class="box"><span class="lbl">Ngọn trừ gốc</span>$\overrightarrow{AB}=(b_1-a_1,\ b_2-a_2,\ b_3-a_3)$, $\quad AB=\sqrt{(b_1-a_1)^2+(b_2-a_2)^2+(b_3-a_3)^2}$</div>`, say: "Tọa độ vectơ A B bằng tọa độ ngọn trừ tọa độ gốc. Độ dài của nó, cũng là khoảng cách giữa A và B, tính bằng căn của tổng bình phương ba hiệu tọa độ, đó là công thức Pythagore dùng hai lần." },
            { html: R`<div class="box ex"><span class="lbl">Ví dụ</span>$A(1,2,3),\ B(3,-1,9)$: $\overrightarrow{AB}=(2,-3,6)$, $AB=\sqrt{4+9+36}=7$.</div>`, say: "Ví dụ: A bằng một, hai, ba và B bằng ba, âm một, chín. Vectơ A B bằng hai, âm ba, sáu. Độ dài bằng căn của bốn cộng chín cộng ba mươi sáu, bằng căn bốn mươi chín, tức là bảy." }
          ]},
          { title: "Phương trình & tham số", steps: [
            { html: R`<div class="two"><div class="box"><span class="lbl">Phương trình</span>Mặt cầu: $(x-a)^2+(y-b)^2+(z-c)^2=R^2$</div><div class="box"><span class="lbl">Tham số</span>Đường tròn: $x=a+R\cos t,\ y=b+R\sin t$</div></div>`, say: "Khi đã có tọa độ, mỗi đối tượng hình học được mô tả bằng phương trình hoặc phương trình tham số. Mặt cầu tâm A bán kính R có phương trình tổng bình phương bằng R bình. Đường tròn có thể viết dạng tham số với tham số t là góc quay." },
            { html: R`<div class="callout">Đường: <b>1 tham số</b> · Mặt: <b>2 tham số</b></div>`, say: "Mẹo nhớ: đường cong là đối tượng một chiều nên cần một tham số, mặt cong hai chiều nên cần hai tham số." }
          ]}
        ]
      },
      {
        id: "v3", title: "Ba phép nhân vector", icon: "🧲",
        scenes: [
          { title: "Tích vô hướng → góc", steps: [
            { html: R`<div class="big">$\langle\vec u,\vec v\rangle=\|\vec u\|\|\vec v\|\cos\varphi=u_1v_1+u_2v_2+u_3v_3$</div>`, say: "Phép nhân thứ nhất là tích vô hướng. Nó là một số, bằng tích hai độ dài nhân cô sin góc xen giữa, và tính bằng tọa độ là nhân tương ứng rồi cộng lại." },
            { html: R`<div class="chips"><span class="chip c2">$>0$: nhọn</span><span class="chip c3">$=0$: vuông góc</span><span class="chip c5">$<0$: tù</span></div>`, say: "Dấu của tích vô hướng cho biết góc: dương là góc nhọn, bằng không là vuông góc, âm là góc tù." }
          ]},
          { title: "Tích hữu hướng → diện tích", steps: [
            { html: R`<div data-widget="vec3d" data-u="2,0,0" data-v="1,2,0" data-show="cross"></div>`, say: "Phép nhân thứ hai là tích hữu hướng, u nhân có hướng v. Kết quả là một vectơ vuông góc với cả u và v, ba vectơ u, v, u nhân v tạo thành tam diện thuận, và độ dài của nó bằng diện tích hình bình hành tạo bởi u và v." },
            { html: R`<div class="big">$\vec u\times\vec v=\left(\begin{vmatrix}u_2&u_3\\v_2&v_3\end{vmatrix},-\begin{vmatrix}u_1&u_3\\v_1&v_3\end{vmatrix},\begin{vmatrix}u_1&u_2\\v_1&v_2\end{vmatrix}\right)$</div>`, say: "Tính bằng tọa độ: che lần lượt cột một, cột hai, cột ba để được ba định thức cấp hai, và nhớ đổi dấu thành phần ở giữa." },
            { html: R`<div class="box warn"><span class="lbl">Bẫy</span>$\vec v\times\vec u=-\,\vec u\times\vec v$ (phản giao hoán)</div>`, say: "Cẩn thận: tích hữu hướng không giao hoán. Đổi thứ tự hai vectơ thì kết quả đổi dấu." }
          ]},
          { title: "Tích hỗn hợp → thể tích", steps: [
            { html: R`<div class="big">$(\vec u,\vec v,\vec w)=\langle\vec u\times\vec v,\vec w\rangle=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}$</div>`, say: "Phép nhân thứ ba là tích hỗn hợp của ba vectơ: lấy tích hữu hướng của hai vectơ đầu rồi nhân vô hướng với vectơ thứ ba. Bằng tọa độ, nó là định thức cấp ba của ba hàng tọa độ." },
            { html: R`<div data-widget="vec3d" data-u="2,0,0" data-v="0.6,1.8,0" data-w="0.5,0.4,1.6" data-show="box"></div>`, say: "Giá trị tuyệt đối của tích hỗn hợp bằng thể tích hình hộp tạo bởi ba vectơ. Ba vectơ đồng phẳng khi và chỉ khi tích hỗn hợp bằng không, vì khi đó hình hộp bị bẹp, thể tích bằng không." }
          ]}
        ]
      },
      {
        id: "v4", title: "Phương trình đường thẳng & mặt phẳng", icon: "📐",
        scenes: [
          { title: "Đường thẳng", steps: [
            { html: R`<div class="two"><div class="box">$\begin{cases}x=x_0+ta\\y=y_0+tb\\z=z_0+tc\end{cases}$</div><div class="box">$\dfrac{x-x_0}a=\dfrac{y-y_0}b=\dfrac{z-z_0}c$</div></div>`, say: "Đường thẳng qua điểm M không, có vectơ chỉ phương v bằng a, b, c. Điểm M thuộc đường thẳng khi vectơ M không M bằng t lần v. Từ đó có phương trình tham số, và khi a, b, c khác không, khử t ta được phương trình chính tắc." },
            { html: R`<div class="callout">Giao hai mặt phẳng: $\vec v=\vec n_1\times\vec n_2$, cho $z=0$ để tìm một điểm.</div>`, say: "Nếu đường thẳng cho bằng giao của hai mặt phẳng, chỉ phương là tích hữu hướng hai vectơ pháp, còn một điểm thì cho một ẩn một giá trị rồi giải hai ẩn còn lại." }
          ]},
          { title: "Mặt phẳng", steps: [
            { html: R`<div class="big">$Ax+By+Cz+D=0,\quad\vec n=\vec u\times\vec v=(A,B,C)$</div>`, say: "Mặt phẳng qua M không với hai vectơ chỉ phương u và v. Điểm M thuộc mặt phẳng khi ba vectơ M không M, u, v đồng phẳng, tức là tích hỗn hợp bằng không. Khai triển ra được phương trình tổng quát A x cộng B y cộng C z cộng D bằng không, với vectơ pháp n bằng u nhân có hướng v." },
            { html: R`<div class="box ex"><span class="lbl">Ví dụ (Bài 1a)</span>$M_0(3,-1,4)$, $\vec u=(1,3,-1)$, $\vec v=(-1,2,2)$ ⇒ $\vec n=(8,-1,5)$ ⇒ $8x-y+5z-45=0$.</div>`, say: "Ví dụ bài một a: điểm ba, âm một, bốn và hai vectơ chỉ phương. Tích hữu hướng cho vectơ pháp tám, âm một, năm. Phương trình mặt phẳng là tám x trừ y cộng năm z trừ bốn mươi lăm bằng không." }
          ]},
          { title: "Vị trí tương đối", steps: [
            { html: R`<table class="mini"><tr><td>Hai mặt</td><td>so sánh tỉ lệ $A:B:C:D$</td></tr><tr><td>Đường – mặt</td><td>$Aa+Bb+Cc$ khác 0 ⇒ cắt; bằng 0 ⇒ song song hoặc nằm trong</td></tr><tr><td>Hai đường</td><td>$(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})\ne0$ ⇒ chéo nhau</td></tr></table>`, say: "Tóm tắt vị trí tương đối. Hai mặt phẳng: so sánh tỉ lệ các hệ số. Đường và mặt: xét tích vô hướng của chỉ phương với pháp tuyến; khác không thì cắt, bằng không thì song song hoặc nằm trong, phân biệt bằng cách thử một điểm. Hai đường thẳng: tích hỗn hợp khác không thì chéo nhau." }
          ]}
        ]
      },
      {
        id: "v5", title: "Góc & khoảng cách: 5 công thức vàng", icon: "📏",
        scenes: [
          { title: "Góc", steps: [
            { html: R`<div class="two"><div class="box">$\cos(P_1,P_2)=\dfrac{|\langle\vec n_1,\vec n_2\rangle|}{\|\vec n_1\|\|\vec n_2\|}$</div><div class="box">$\sin(\Delta,P)=\dfrac{|\langle\vec v,\vec n\rangle|}{\|\vec v\|\|\vec n\|}$</div></div>`, say: "Công thức vàng thứ nhất và thứ hai: cô sin góc giữa hai mặt phẳng bằng trị tuyệt đối cô sin góc giữa hai vectơ pháp. Sin góc giữa đường và mặt bằng trị tuyệt đối cô sin góc giữa chỉ phương và pháp tuyến." }
          ]},
          { title: "Khoảng cách", steps: [
            { html: R`<div class="big">$d(M_0,P)=\dfrac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$</div>`, say: "Công thức thứ ba: khoảng cách từ điểm đến mặt phẳng. Thay tọa độ điểm vào vế trái phương trình mặt phẳng, lấy trị tuyệt đối rồi chia cho độ dài vectơ pháp." },
            { html: R`<div class="two"><div class="box">$d(M,\Delta)=\dfrac{\|\overrightarrow{M_0M}\times\vec v\|}{\|\vec v\|}$</div><div class="box">$d(\Delta_1,\Delta_2)=\dfrac{|(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})|}{\|\vec v_1\times\vec v_2\|}$</div></div>`, say: "Công thức thứ tư và thứ năm. Khoảng cách từ điểm đến đường thẳng là chiều cao của hình bình hành: diện tích chia cho đáy. Khoảng cách giữa hai đường chéo nhau là chiều cao của hình hộp: thể tích chia cho diện tích đáy." },
            { html: R`<div class="callout">🧠 Khoảng cách = chiều cao = (diện tích hoặc thể tích) ÷ đáy</div>`, say: "Chỉ cần nhớ một câu: khoảng cách chính là chiều cao, bằng diện tích hoặc thể tích chia cho đáy. Chúc em học tốt!" }
          ]}
        ]
      }
    ],

    /* ---------- FLASHCARD ---------- */
    flashcards: [
      { f: R`Vector hình học là gì?`, b: R`Một đoạn thẳng được định hướng $\overrightarrow{AB}$: gốc $A$, ngọn $B$, phương là đường $AB$, hướng từ $A$ đến $B$.` },
      { f: R`$\overrightarrow{AB}=\overrightarrow{CD}$ khi nào?`, b: R`Cùng độ dài và cùng hướng, tức $ABDC$ là hình bình hành.` },
      { f: R`Hệ thức Chasles`, b: R`$\overrightarrow{A_0A_1}+\overrightarrow{A_1A_2}+\cdots+\overrightarrow{A_{n-1}A_n}=\overrightarrow{A_0A_n}$.` },
      { f: R`Độ dài và hướng của $\alpha\vec v$`, b: R`Độ dài $|\alpha|\|\vec v\|$; cùng hướng nếu $\alpha>0$, ngược hướng nếu $\alpha<0$; $0\vec v=\vec O$.` },
      { f: R`Ba điều kiện của hệ cơ sở Descartes`, b: R`(i) $\vec e_i$ vuông góc từng đôi; (ii) $\|\vec e_i\|=1$; (iii) $(\vec e_1,\vec e_2,\vec e_3)$ là tam diện thuận.` },
      { f: R`Tọa độ của điểm $M$`, b: R`Bộ $(x,y,z)$ duy nhất với $\overrightarrow{OM}=x\vec e_1+y\vec e_2+z\vec e_3$.` },
      { f: R`Tọa độ $\overrightarrow{AB}$`, b: R`Ngọn trừ gốc: $(b_1-a_1,\ b_2-a_2,\ b_3-a_3)$.` },
      { f: R`$\|\vec v\|$ với $\vec v=(v_1,v_2,v_3)$`, b: R`$\sqrt{v_1^2+v_2^2+v_3^2}$ (Pythagore).` },
      { f: R`Phương trình mặt cầu tâm $(a,b,c)$, bán kính $R$`, b: R`$(x-a)^2+(y-b)^2+(z-c)^2=R^2$.` },
      { f: R`Đường cong / mặt cong cần mấy tham số?`, b: R`Đường: 1 tham số $t$. Mặt: 2 tham số $(s,t)$.` },
      { f: R`Định nghĩa tích vô hướng`, b: R`$\langle\vec u,\vec v\rangle=\|\vec u\|\|\vec v\|\cos(\widehat{\vec u,\vec v})$ — một <b>số</b>.` },
      { f: R`Tích vô hướng qua tọa độ`, b: R`$u_1v_1+u_2v_2+u_3v_3$.` },
      { f: R`Hình chiếu vuông góc của $\vec u$ lên phương $\vec v$`, b: R`$\dfrac{\langle\vec u,\vec v\rangle}{\|\vec v\|^2}\vec v$.` },
      { f: R`$\vec u\perp\vec v$ ⇔ ?`, b: R`$\langle\vec u,\vec v\rangle=0$.` },
      { f: R`Ba tính chất xác định $\vec u\times\vec v$`, b: R`Vuông góc với $\vec u,\vec v$; $(\vec u,\vec v,\vec u\times\vec v)$ thuận; độ dài $\|\vec u\|\|\vec v\||\sin\varphi|$.` },
      { f: R`$\vec u\times\vec v$ qua tọa độ`, b: R`$(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1)$ — che cột, đổi dấu thành phần giữa.` },
      { f: R`$\vec e_1\times\vec e_2$, $\ \vec e_1\times\vec e_3$, $\ \vec e_1\times\vec e_1$`, b: R`$\vec e_3$, $\ -\vec e_2$, $\ \vec O$.` },
      { f: R`$\|\vec u\times\vec v\|$ có ý nghĩa hình học gì?`, b: R`Diện tích hình bình hành tạo bởi $\vec u,\vec v$. Tam giác: lấy một nửa.` },
      { f: R`$\vec u\parallel\vec v$ ⇔ ?`, b: R`$\vec u\times\vec v=\vec O$.` },
      { f: R`Đẳng thức Lagrange`, b: R`$\|\vec u\times\vec v\|^2=\|\vec u\|^2\|\vec v\|^2-\langle\vec u,\vec v\rangle^2$.` },
      { f: R`Tích hỗn hợp $(\vec u,\vec v,\vec w)$`, b: R`$\langle\vec u\times\vec v,\vec w\rangle$ = định thức cấp 3 các tọa độ; trị tuyệt đối = thể tích hình hộp.` },
      { f: R`Ba vector đồng phẳng ⇔ ?`, b: R`$(\vec u,\vec v,\vec w)=0$.` },
      { f: R`Thể tích tứ diện $ABCD$`, b: R`$\dfrac16\left|(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})\right|$.` },
      { f: R`Phương trình tham số đường thẳng qua $M_0$, chỉ phương $(a,b,c)$`, b: R`$x=x_0+ta,\ y=y_0+tb,\ z=z_0+tc$, $t\in\mathbb R$.` },
      { f: R`Phương trình tổng quát mặt phẳng qua $M_0$, chỉ phương $\vec u,\vec v$`, b: R`$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$ với $(A,B,C)=\vec u\times\vec v$.` },
      { f: R`Mặt phẳng chắn $Ox,Oy,Oz$ tại $a,b,c$ ($abc\ne0$)`, b: R`$\dfrac xa+\dfrac yb+\dfrac zc=1$.` },
      { f: R`Hai mặt phẳng song song (không trùng)`, b: R`$A_1:A_2=B_1:B_2=C_1:C_2\neq D_1:D_2$.` },
      { f: R`$\Delta\parallel P$ ⇔ ?`, b: R`$Aa+Bb+Cc=0$ và $Ax_0+By_0+Cz_0+D\neq0$.` },
      { f: R`Hai đường thẳng chéo nhau ⇔ ?`, b: R`$(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})\neq0$.` },
      { f: R`Công thức $\sin(\Delta,P)$`, b: R`$\dfrac{|Aa+Bb+Cc|}{\sqrt{A^2+B^2+C^2}\sqrt{a^2+b^2+c^2}}$.` },
      { f: R`$d(M_0,P)$`, b: R`$\dfrac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$.` },
      { f: R`$d(M,\Delta)$`, b: R`$\dfrac{\|\overrightarrow{M_0M}\times\vec v\|}{\|\vec v\|}$.` },
      { f: R`$d(\Delta_1,\Delta_2)$ (chéo nhau)`, b: R`$\dfrac{|(\vec v_1,\vec v_2,\overrightarrow{M_1M_2})|}{\|\vec v_1\times\vec v_2\|}$.` },
      { f: R`Đường vuông góc chung: điều kiện xác định $A_1,A_2$`, b: R`$\langle\overrightarrow{A_1A_2},\vec v_1\rangle=0$ và $\langle\overrightarrow{A_1A_2},\vec v_2\rangle=0$.` }
    ],

    /* ---------- GHÉP CẶP ---------- */
    match: [
      [R`$\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}$`, R`$\overrightarrow{AD}$`],
      [R`$\|(2,-3,6)\|$`, R`$7$`],
      [R`$\langle(1,2,-1),(3,0,4)\rangle$`, R`$-1$`],
      [R`$\vec e_1\times\vec e_2$`, R`$\vec e_3$`],
      [R`$\vec e_1\times\vec e_3$`, R`$-\vec e_2$`],
      [R`$(1,2,3)\times(0,1,-1)$`, R`$(-5,1,1)$`],
      [R`$(\vec e_1,\vec e_2,\vec e_3)$`, R`$1$`],
      [R`$\vec u\perp\vec v$`, R`$\langle\vec u,\vec v\rangle=0$`],
      [R`$\vec u\parallel\vec v$`, R`$\vec u\times\vec v=\vec O$`],
      [R`$\vec u,\vec v,\vec w$ đồng phẳng`, R`$(\vec u,\vec v,\vec w)=0$`],
      [R`Vector pháp của $2x-y+3z-5=0$`, R`$(2,-1,3)$`],
      [R`$d\big(O,\ 2x-y+2z-9=0\big)$`, R`$3$`],
      [R`Góc giữa $(1,0,1)$ và $(0,1,1)$`, R`$60^\circ$`],
      [R`Thể tích tứ diện $O,\,(2,0,0),\,(0,3,0),\,(0,0,4)$`, R`$4$`]
    ]
  };
})();
