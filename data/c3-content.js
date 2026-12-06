/* =========================================================
   CHƯƠNG 3 — KHÔNG GIAN VECTOR  (nội dung lý thuyết, dạng bài, video ôn nhanh)
   Nguồn: Giáo trình Đại số và Hình học giải tích 1 — Tạ Lê Lợi (ĐH Đà Lạt), trang 41–51
   ========================================================= */
(function () {
  const R = String.raw;
  window.DSTT = window.DSTT || { chapters: {} };

  window.DSTT.chapters[3] = {
    id: 3,
    code: "C3",
    title: "Không gian vector",
    subtitle: "Không gian con · Độc lập tuyến tính · Cơ sở – Số chiều – Tọa độ · Hạng · Tổng – Tích – Thương",
    color: "#fbbf24",
    sourcePdf: "Chương 3.pdf",
    lecturePdf: "bai-giang/chuong3.pdf",
    /* Các mục nhỏ của giáo trình → mục lý thuyết (t) + video bài giảng (v) */
    sections: {
      "1.1": { title: "Định nghĩa không gian vector (8 tiên đề), tính chất", t: "t1", v: "bg1" },
      "1.2": { title: "Không gian vector con", t: "t2", v: "bg1" },
      "1.3": { title: "Không gian con sinh bởi một tập con", t: "t3", v: "bg1" },
      "2.1": { title: "Tổ hợp tuyến tính, hệ sinh, hữu hạn chiều", t: "t3", v: "bg2" },
      "2.2": { title: "Độc lập – phụ thuộc tuyến tính, cơ sở", t: "t4", v: "bg2" },
      "2.3": { title: "Định lý cơ sở, số chiều", t: "t5", v: "bg2" },
      "2.4": { title: "Mệnh đề về hệ vector trong không gian n chiều", t: "t5", v: "bg2" },
      "2.5": { title: "Tọa độ theo một cơ sở", t: "t6", v: "bg2" },
      "2.6": { title: "Hạng của hệ vector", t: "t7", v: "bg2" },
      "3.1": { title: "Tổng, tổng trực tiếp", t: "t8", v: "bg3" },
      "3.2": { title: "Phần bù đại số, số đối chiều, công thức số chiều", t: "t8", v: "bg3" },
      "3.3": { title: "Tích các không gian vector", t: "t9", v: "bg3" },
      "3.4": { title: "Không gian thương", t: "t9", v: "bg3" }
    },
    goals: [
      R`Hiểu định nghĩa <b>không gian vector</b> bằng <b>8 tiên đề</b> và nhận ra các mô hình: $K^n$, $Mat_K(m,n)$, $K[X]$, $K_n[X]$, không gian hàm, không gian dãy số.`,
      R`Kiểm tra một tập con là <b>không gian con</b> bằng tiêu chuẩn “$\alpha x+\beta y\in W$”, và biết đưa <b>phản ví dụ</b> khi không phải (thiếu vector $O$, không đóng với phép cộng/nhân số).`,
      R`Thành thạo <b>tổ hợp tuyến tính</b>, <b>không gian sinh</b> $L(A)$, <b>độc lập / phụ thuộc tuyến tính</b> — quy về hệ phương trình thuần nhất và thuật toán Gauss (Chương II).`,
      R`Nắm vững <b>cơ sở</b>, <b>số chiều</b> ($\dim K^n=n$, $\dim Mat_K(m,n)=mn$, $\dim K_n[X]=n+1$), Mệnh đề 2.4, <b>tọa độ</b> theo cơ sở bằng sơ đồ $(e_1\cdots e_n\mid x)\to(I_n\mid x_{\mathcal B})$.`,
      R`Tính <b>hạng hệ vector</b>, tìm cơ sở và số chiều của $L(a_1,\dots,a_m)$; hiểu <b>tổng, tổng trực tiếp</b>, công thức $\dim(V_1+V_2)=\dim V_1+\dim V_2-\dim(V_1\cap V_2)$, <b>tích</b> và <b>thương</b>.`
    ],

    /* ---------- BẢN ĐỒ TƯ DUY ---------- */
    mindmap: {
      center: "Chương III",
      branches: [
        { name: "Không gian vector", t: "t1", color: "#fbbf24", items: ["8 tiên đề V1–V8", "Kⁿ, Mat(m,n)", "K[X], Kₙ[X]", "không gian hàm", "0x = O, (−1)x = −x"] },
        { name: "Không gian con", t: "t2", color: "#22d3ee", items: ["αx + βy ∈ W", "luôn chứa O", "nghiệm Ax = O", "giao là KG con", "hợp: nói chung không"] },
        { name: "Độc lập tuyến tính", t: "t4", color: "#a78bfa", items: ["tổ hợp tuyến tính", "L(A) bé nhất chứa A", "Σxᵢeᵢ = O ⇒ xᵢ = 0", "hệ thuần nhất", "rank = số vector"] },
        { name: "Cơ sở – Số chiều", t: "t5", color: "#34d399", items: ["hệ sinh + ĐLTT", "dim Kⁿ = n", "dim Kₙ[X] = n + 1", "n vector ĐLTT ⇒ cơ sở", "tọa độ x_B duy nhất"] },
        { name: "Tổng – Tích – Thương", t: "t8", color: "#f472b6", items: ["V₁ + V₂ = L(V₁ ∪ V₂)", "V₁ ⊕ V₂: V₁ ∩ V₂ = O", "dim(V₁+V₂) = …", "dim ΠVᵢ = Σ dim Vᵢ", "dim V/W = codim W"] }
      ]
    },

    /* ---------- PHÒNG THÍ NGHIỆM ---------- */
    lab: [
      { icon: "🔗", title: "Độc lập tuyến tính & hạng hệ vector", desc: R`Nhập các vector của $K^n$ hoặc các <b>đa thức</b>: công cụ lập ma trận cột, <b>khử Gauss từng bước</b>, tính hạng, kết luận ĐLTT/PTTT và khi phụ thuộc thì chỉ ra <b>hệ thức liên hệ</b> cụ thể (Bài 8, 10) cùng hệ con độc lập tuyến tính tối đại.`, widget: "linind" },
      { icon: "🧱", title: "Cơ sở & số chiều của không gian sinh", desc: R`Xếp các vector thành dòng, khử Gauss: các dòng khác 0 là một <b>cơ sở</b> của $L(S)$, $\dim L(S)=\operatorname{rank}S$ (mục 2.6). Kiểm tra thêm một vector $x$ có thuộc $L(S)$ không và viết $x$ thành tổ hợp tuyến tính.`, widget: "spanbasis" },
      { icon: "📍", title: "Tọa độ theo một cơ sở", desc: R`Sơ đồ mục 2.5: $(e_1\cdots e_n\mid x)\xrightarrow{\text{Gauss–Jordan}}(I_n\mid x_{\mathcal B})$. Tự báo khi hệ <b>không phải cơ sở</b> (thiếu vector hoặc phụ thuộc). Có sẵn Bài 15, 16, 20.`, widget: "coords" },
      { icon: "🔀", title: "Ma trận chuyển cơ sở (mở rộng)", desc: R`Cho hai cơ sở $(e)$, $(e')$: tìm ma trận $T$ có cột $j$ là tọa độ của $e'_j$ trong $(e)$ và kiểm chứng $x_{(e)}=T\,x_{(e')}$. Đây là kiến thức <b>mở rộng</b> của mục 2.5, sẽ dùng nhiều ở Chương IV.`, widget: "chbasis" },
      { icon: "➕", title: "Tổng & giao hai không gian con", desc: R`Nhập hệ sinh của $U$ và $W$: tính $\dim U$, $\dim W$, cơ sở của $U+W$ và $U\cap W$, kiểm chứng <b>công thức số chiều</b> (mục 3.2) và cho biết tổng có <b>trực tiếp</b> không (mục 3.1).`, widget: "sumint" }
    ],

    /* ---------- LÝ THUYẾT TÓM TẮT ---------- */
    theory: [
      {
        id: "t1", icon: "🧩", title: "Không gian vector — 8 tiên đề và các mô hình",
        blocks: [
          { type: "def", title: "1.1 Định nghĩa", html: R`Cho trường $K$ ($K=\mathbb R$ hay $\mathbb C$). Một <b>không gian vector</b> (không gian tuyến tính) trên $K$ là bộ ba $(V,+,\cdot)$, $V\neq\varnothing$, với <b>phép cộng</b> $V\times V\to V$, $(x,y)\mapsto x+y$ và <b>phép nhân với số</b> $K\times V\to V$, $(\alpha,x)\mapsto\alpha x$ thỏa, với mọi $x,y,z\in V$, $\alpha,\beta\in K$:
            <table class="mini"><tr><td>(V1)</td><td>$x+y=y+x$</td><td>(V5)</td><td>$(\alpha+\beta)x=\alpha x+\beta x$</td></tr><tr><td>(V2)</td><td>$(x+y)+z=x+(y+z)$</td><td>(V6)</td><td>$\alpha(x+y)=\alpha x+\alpha y$</td></tr><tr><td>(V3)</td><td>$\exists O: x+O=x$</td><td>(V7)</td><td>$\alpha(\beta x)=(\alpha\beta)x$</td></tr><tr><td>(V4)</td><td>$\exists -x: x+(-x)=O$</td><td>(V8)</td><td>$1x=x$</td></tr></table>
            Phần tử của $V$ gọi là <b>vector</b>, phần tử của $K$ gọi là <b>vô hướng</b> (số). Phép trừ: $x-y=x+(-y)$.` },
          { type: "ex", title: "Ví dụ (các mô hình quan trọng)", html: R`<ul><li>a) Không gian vector hình học (Chương I) — mô hình trực quan.</li><li>b) $K^n=\{(x_1,\dots,x_n):x_i\in K\}$, cộng và nhân số <b>theo từng tọa độ</b> (viết dạng cột khi làm với ma trận).</li><li>c) $Mat_K(m,n)$ với phép cộng ma trận và nhân số với ma trận (Chương II).</li><li>d) $K[X]$ các đa thức, $K_n[X]$ các đa thức bậc $\le n$.</li><li>e) Không gian hàm: $F[a,b]$ (mọi hàm trên $[a,b]$), $C[a,b]$ (liên tục), $C^k(a,b)$ (khả vi liên tục đến cấp $k$), $R[a,b]$ (khả tích).</li></ul>` },
          { type: "thm", title: "Mệnh đề (tính chất)", html: R`Với mọi $x,y,z\in V$, $\alpha\in K$: (1) $O$ là vector <b>duy nhất</b> thỏa $O+x=x+O=x$; (2) $-x$ <b>duy nhất</b>; (3) <b>giản ước</b>: $x+z=y+z\Rightarrow x=y$; (4) <b>chuyển vế</b>: $x+y=z\Rightarrow x=z-y$; (5) $0x=O$ và $\alpha O=O$; (6) $(-1)x=-x$.<br><i>Chứng minh (1):</i> nếu $O'$ cũng có tính chất như $O$ thì $O'\overset{(V3)}=O'+O\overset{(gt)}=O$.<br><i>Chứng minh (5):</i> $x\overset{(V8)}=1x=(1+0)x\overset{(V5)}=1x+0x=x+0x$, giản ước ⇒ $0x=O$. $\square$` },
          { type: "tip", title: "Mẹo nhớ: “4 cho phép cộng, 4 cho phép nhân”", html: R`(V1)–(V4) chỉ nói về <b>phép cộng</b>: giao hoán, kết hợp, có $O$, có đối — giống hệt nhóm Abel ở Chương 0. (V5)–(V8) nói về <b>phép nhân số</b>: hai luật phân phối, “kết hợp” $\alpha(\beta x)=(\alpha\beta)x$ và $1x=x$. Mọi thứ em làm được với vector tọa độ ở lớp 10 đều làm được trong một không gian vector bất kỳ.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>Muốn chứng minh một tập <b>là</b> không gian vector phải kiểm <b>đủ 8 tiên đề</b> (và hai phép toán phải <b>đóng</b> trong $V$). Muốn chứng minh <b>không phải</b> chỉ cần <b>một</b> tiên đề sai với <b>một</b> ví dụ cụ thể.</li><li>“Vector không” $O$ của không gian hàm là <b>hàm hằng 0</b>; của $Mat_K(m,n)$ là ma trận không; của $K[X]$ là đa thức 0 — không phải số $0$.</li></ul>` }
        ]
      },
      {
        id: "t2", icon: "🪆", title: "Không gian vector con",
        blocks: [
          { type: "def", title: "1.2 Định nghĩa", html: R`Tập con khác trống $W\subset V$ là <b>không gian vector con</b> của $V$ nếu $W$ là không gian vector với các phép toán của $V$ hạn chế trên $W$. Tương đương:
            $$\forall x,y\in W,\ \forall\alpha,\beta\in K:\ \alpha x+\beta y\in W.$$
            (tức là $W$ <b>đóng</b> với phép cộng và phép nhân với số).` },
          { type: "note", title: "Nhận xét", html: R`Mọi không gian con đều chứa vector $O$ (lấy $\alpha=\beta=0$). Mọi $V$ có hai <b>không gian con tầm thường</b>: $V$ và $\{O\}$.` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`<ul><li>a) Không gian con của $\mathbb R^3$ hình học: gốc $O$, <b>đường thẳng qua gốc</b>, <b>mặt phẳng qua gốc</b>, cả $\mathbb R^3$.</li><li>b) Tập nghiệm của hệ thuần nhất $Ax=O$, $A\in Mat_K(m,n)$, là không gian con của $K^n$.</li><li>c) $K_n[X]$ là không gian con của $K[X]$.</li><li>d) $C^k[a,b]\subset C[a,b]\subset R[a,b]\subset F[a,b]$.</li><li>e) Tập nghiệm của phương trình vi phân tuyến tính $a_ny^{(n)}+\cdots+a_0y=0$ là không gian con của $C^n(a,b)$.</li></ul>` },
          { type: "thm", title: "Mệnh đề", html: R`<b>Giao</b> của một họ không gian con là một không gian con.<br><i>Chứng minh:</i> nếu $x,y\in W=\bigcap_{i\in I}W_i$ thì $\alpha x+\beta y\in W_i$ với mọi $i$ (vì mỗi $W_i$ là không gian con), nên $\alpha x+\beta y\in W$. $\square$<br><b>Nhận xét:</b> <b>hợp</b> hai không gian con nói chung <b>không</b> là không gian con (hợp hai đường thẳng qua gốc trong mặt phẳng).` },
          { type: "tip", title: "Mẹo nhớ: “3 câu hỏi kiểm tra không gian con”", html: R`① Có chứa $O$ không? (Không ⇒ dừng, <b>không phải</b>.) ② Cộng hai phần tử có còn ở trong không? ③ Nhân một số (kể cả số âm, phân số) có còn ở trong không? Điều kiện dạng “<b>= 0</b>”, “tuyến tính, thuần nhất” thường cho không gian con; điều kiện dạng “$=1$”, “$\ge0$”, “là số nguyên”, “tích bằng 0”, “bậc đúng bằng $k$” thường <b>không</b>.` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>$x_1+\cdots+x_n=1$: không chứa $O$ ⇒ không phải (Bài 5b). $x_1x_2\cdots x_n=0$: chứa $O$, đóng với nhân số nhưng <b>không đóng với phép cộng</b> (Bài 5c).</li><li>Hàm không âm: đóng với phép cộng nhưng nhân với $-1$ thì hỏng (Bài 1b). Ma trận hệ số nguyên: nhân với $\frac12$ thì hỏng (Bài 3b).</li><li>Câu “$x+y\in W\Rightarrow x,y\in W$” là <b>sai</b> (Bài 22a): $x=v\notin W$, $y=-v$ cho $x+y=O\in W$.</li></ul>` }
        ]
      },
      {
        id: "t3", icon: "🧶", title: "Tổ hợp tuyến tính, không gian sinh, hệ sinh",
        blocks: [
          { type: "def", title: "1.3 Không gian con sinh bởi một tập", html: R`Cho $A\subset V$, $A\neq\varnothing$. Tồn tại duy nhất <b>không gian con bé nhất chứa $A$</b>, ký hiệu $L(A)$ — <b>không gian sinh bởi $A$</b>; nó là giao của mọi không gian con chứa $A$. Nếu $A=\{e_1,\dots,e_n\}$ thì
            $$L(A)=\{x_1e_1+\cdots+x_ne_n:\ x_i\in K\}.$$
            Nếu $A$ vô hạn: $L(A)$ gồm các tổng <b>hữu hạn</b> $\sum x_ie_i$ ($e_i\in A$).` },
          { type: "def", title: "2.1 Tổ hợp tuyến tính · hệ sinh · hữu hạn chiều", html: R`Vector $x=x_1e_1+\cdots+x_ne_n$ ($x_i\in K$) gọi là <b>tổ hợp tuyến tính</b> (biểu diễn tuyến tính) của $e_1,\dots,e_n$.<br>$A$ là <b>hệ sinh</b> của $V$ ($A$ sinh ra $V$) nếu $L(A)=V$. $V$ <b>hữu hạn chiều</b> nếu có một hệ sinh hữu hạn; ngược lại $V$ <b>vô hạn chiều</b> (ví dụ $K[X]$, $F[a,b]$).` },
          { type: "thm", title: "Nhận xét (cách kiểm tra trong $K^n$)", html: R`$b$ là tổ hợp tuyến tính của $a_1,\dots,a_n\in K^n$ $\iff$ hệ phương trình $x_1a_1+\cdots+x_na_n=b$ <b>có nghiệm</b> — giải bằng Gauss trên ma trận mở rộng $(a_1\ \cdots\ a_n\mid b)$ với $a_i$ là <b>cột</b>.` },
          { type: "ex", title: "Ví dụ (giáo trình, tr. 44–45)", html: R`$b=(7,6,1)$ có là tổ hợp tuyến tính của $a_1=(1,2,3)$, $a_2=(-2,-5,2)$? $$\left(\begin{array}{rr|r}1&-2&7\\2&-5&6\\3&2&1\end{array}\right)\to\left(\begin{array}{rr|r}1&-2&7\\0&-1&-8\\0&8&-20\end{array}\right)\to\left(\begin{array}{rr|r}1&-2&7\\0&-1&-8\\0&0&-84\end{array}\right)$$ Dòng cuối $0=-84$ ⇒ vô nghiệm ⇒ $b$ <b>không</b> là tổ hợp tuyến tính của $a_1,a_2$.` },
          { type: "tip", title: "Mẹo nhớ", html: R`$L(e)$ = <b>đường thẳng</b> qua gốc (nếu $e\neq O$); $L(e_1,e_2)$ = <b>mặt phẳng</b> qua gốc (nếu $e_1,e_2$ không cùng phương). “Sinh ra” = “lấy mọi tổ hợp tuyến tính” = “mọi điểm đi tới được bằng cách đi theo các hướng $e_i$ với bước tùy ý”.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>Muốn chứng minh $L(A)=L(B)$: chỉ cần chỉ ra <b>mỗi vector của $A$</b> thuộc $L(B)$ và <b>mỗi vector của $B$</b> thuộc $L(A)$ (vì $L$ là không gian con bé nhất) — Bài 12.</li><li>Xếp $a_i$ thành <b>cột</b> khi giải $x_1a_1+\cdots=b$; xếp thành <b>dòng</b> khi tính hạng / tìm cơ sở của $L$ (mục 2.6). Đừng lẫn.</li></ul>` }
        ]
      },
      {
        id: "t4", icon: "🔗", title: "Độc lập tuyến tính – phụ thuộc tuyến tính",
        blocks: [
          { type: "def", title: "2.2 Định nghĩa", html: R`Hệ $e_1,\dots,e_n$ <b>phụ thuộc tuyến tính</b> (PTTT) nếu có $x_1,\dots,x_n\in K$ <b>không đồng thời bằng 0</b> sao cho $x_1e_1+\cdots+x_ne_n=O$. Ngược lại hệ <b>độc lập tuyến tính</b> (ĐLTT):
            $$x_1e_1+\cdots+x_ne_n=O\ \Longrightarrow\ x_1=\cdots=x_n=0.$$` },
          { type: "thm", title: "Nhận xét (giáo trình)", html: R`<ul><li>Hệ PTTT $\iff$ có một $e_i$ là <b>tổ hợp tuyến tính của các vector còn lại</b>.</li><li>Hệ ĐLTT <b>không chứa</b> vector $O$.</li><li>Hệ con của một hệ ĐLTT là ĐLTT (ngược lại: hệ chứa một hệ con PTTT thì PTTT).</li><li>Trong $K^n$: $a_1,\dots,a_p$ ĐLTT $\iff$ hệ thuần nhất $x_1a_1+\cdots+x_pa_p=O$ chỉ có <b>nghiệm tầm thường</b> $\iff\operatorname{rank}(a_1\cdots a_p)=p$.</li></ul>` },
          { type: "ex", title: "Ví dụ (giáo trình, tr. 45–46)", html: R`$a_1=(1,-2,-1)$, $a_2=(-1,1,0)$, $a_3=(1,0,1)$: hệ $x_1a_1+x_2a_2+x_3a_3=O$ có nghiệm không tầm thường $x_1=1,x_2=2,x_3=1$ (kiểm tra: $a_1+2a_2+a_3=(0,0,0)$) ⇒ PTTT, tức ba vector <b>đồng phẳng</b>.` },
          { type: "formula", title: "Hình học (Chương I) ↔ đại số", html: R`$$\begin{array}{ll}\text{2 vector PTTT}&\iff\text{cùng phương (song song)}\\ \text{3 vector PTTT}&\iff\text{đồng phẳng}\\ \text{trong }\mathbb R^3:\ u,v,w\text{ ĐLTT}&\iff[u,v,w]=(u\times v)\cdot w\neq0\end{array}$$` },
          { type: "tip", title: "Mẹo nhớ: “ĐLTT = không ai thừa”", html: R`Một hệ ĐLTT là hệ mà <b>không vector nào biểu diễn được qua các vector khác</b> — không ai “thừa”. Kiểm tra trong $K^n$: lập ma trận, khử Gauss, đếm số dòng khác 0: <b>bằng số vector</b> ⇒ ĐLTT; <b>nhỏ hơn</b> ⇒ PTTT. Có $n$ vector trong $K^n$: ĐLTT $\iff$ định thức $\neq0$ (Chương V).` },
          { type: "warn", title: "Bẫy hay gặp", html: R`<ul><li>“$x_1e_1+\cdots=O$ với $x_1=\cdots=0$” thì <b>hệ nào cũng đúng</b> — ĐLTT nghĩa là đó là <b>cách duy nhất</b>.</li><li>Số vector $\le n$ trong $K^n$ <b>chưa chắc</b> ĐLTT (Bài 22b: $e_1=e_2$). Số vector $>n$ thì <b>chắc chắn</b> PTTT (Bài 22c).</li><li>Hợp hai hệ ĐLTT có thể PTTT (Bài 22e).</li><li>Với hàm số: đẳng thức phải đúng <b>với mọi $x$</b> — được phép thay nhiều giá trị $x$ hoặc lấy đạo hàm (Bài 13).</li></ul>` }
        ]
      },
      {
        id: "t5", icon: "🏛️", title: "Cơ sở và số chiều",
        blocks: [
          { type: "def", title: "Cơ sở (mục 2.2)", html: R`Tập $\mathcal B\subset V$ là một <b>cơ sở</b> của $V$ nếu (B1) $\mathcal B$ là <b>hệ sinh</b>: $L(\mathcal B)=V$; và (B2) $\mathcal B$ <b>độc lập tuyến tính</b> (mọi họ hữu hạn vector của $\mathcal B$ ĐLTT).<br>Ví dụ: <b>cơ sở chính tắc</b> $e_1=(1,0,\dots,0),\dots,e_n=(0,\dots,0,1)$ của $K^n$; $\{1,X,\dots,X^n\}$ của $K_n[X]$; $\{1,X,X^2,\dots\}$ của $K[X]$.` },
          { type: "thm", title: "2.3 Định lý (cơ sở)", html: R`(i) Mọi không gian vector $V\neq\{O\}$ đều có cơ sở. (ii) Mọi cơ sở của $V$ có <b>cùng số phần tử</b>. Từ đó định nghĩa <b>số chiều</b>: $$\dim_KV=\text{số phần tử của một cơ sở},\qquad \dim_K\{O\}=0.$$ <b>Bổ đề (thay thế):</b> nếu $\{e_1,\dots,e_n\}$ là cơ sở và $f_1,\dots,f_m$ ĐLTT thì $m\le n$.` },
          { type: "formula", title: "Số chiều cần thuộc", html: R`$$\dim K^n=n,\quad \dim Mat_K(m,n)=mn\ (\text{cơ sở }E_{ij}),\quad \dim_{\mathbb R}\mathbb C=2\ (\text{cơ sở }1,i),\quad \dim K_n[X]=n+1.$$` },
          { type: "thm", title: "2.4 Mệnh đề ($\dim V=n$)", html: R`(i) Mọi hệ sinh của $V$ đều <b>chứa</b> một cơ sở. (ii) Mọi hệ <b>$>n$ vector</b> đều PTTT. (iii) Mọi hệ <b>$n$ vector ĐLTT</b> là cơ sở. (iv) Mọi hệ ĐLTT <b>$\lt n$ vector</b> đều <b>bổ sung</b> được thành cơ sở. (v) $W$ là không gian con ⇒ $\dim W\le\dim V$, dấu “=” $\iff W=V$.` },
          { type: "ex", title: "Ví dụ (giáo trình): đa thức triệt tiêu ma trận", html: R`$\dim Mat_K(n)=n^2$ nên $n^2+1$ ma trận $I,A,\dots,A^{n^2}$ PTTT ⇒ có đa thức $P_A(X)=a_0+a_1X+\cdots+a_kX^k\neq0$, $k\le n^2$, với $P_A(A)=a_0I+a_1A+\cdots+a_kA^k=0$. Nếu $a_0\neq0$: $$A^{-1}=-\frac1{a_0}\left(a_1I+a_2A+\cdots+a_kA^{k-1}\right).$$` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 46–47)", html: R`<ul><li>Bổ đề tr. 46: giáo trình in $e_1=x_1^{-1}(f_1-x_2e_2+\cdots+x_ne_n)$; đúng là $e_1=x_1^{-1}(f_1-x_2e_2-\cdots-x_ne_n)$. Bước hai in $e_2=y_2^{-1}(f_2-y_1f_1-y_2e_2+\cdots+y_ne_n)$; đúng là $e_2=y_2^{-1}(f_2-y_1f_1-y_3e_3-\cdots-y_ne_n)$.</li><li>Mệnh đề 2.4(v) in “$\dim W\le V$”; đúng là $\dim W\le\dim V$.</li><li>Công thức $A^{-1}$ tr. 47 in thiếu dấu trừ: từ $a_0I+a_1A+\cdots+a_kA^k=0$ suy ra $A\cdot\left(a_1I+\cdots+a_kA^{k-1}\right)=-a_0I$, nên phải có $-\frac1{a_0}$ (đúng như Bài 19b của file bài tập). Đã kiểm tra bằng SymPy.</li></ul>` },
          { type: "tip", title: "Mẹo nhớ: “đủ người + không ai thừa”", html: R`Cơ sở = hệ sinh (đủ người làm việc) + ĐLTT (không ai thừa). Khi <b>đã biết $\dim V=n$</b> và hệ có đúng $n$ vector, chỉ cần kiểm <b>một</b> trong hai điều: ĐLTT <b>hoặc</b> sinh ra $V$ (Mệnh đề 2.4 iii). $\dim K_n[X]=n+1$ (đừng quên đơn thức $1=X^0$!).` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>$\dim\mathbb C$ phụ thuộc trường: $\dim_{\mathbb C}\mathbb C=1$ nhưng $\dim_{\mathbb R}\mathbb C=2$.</li><li>Hệ $<n$ vector <b>không thể</b> sinh ra $V$ (Bài 22d); hệ $>n$ vector <b>không thể</b> ĐLTT — nên cơ sở luôn có đúng $n$ vector (Bài 20: $\{X+4,X^2-1,X^3-X\}$ chỉ có 3 vector trong $\mathbb R_3[X]$ nên không là cơ sở).</li></ul>` }
        ]
      },
      {
        id: "t6", icon: "📍", title: "Tọa độ theo một cơ sở",
        blocks: [
          { type: "def", title: "2.5 Định nghĩa", html: R`Cho $\mathcal B=(e_1,\dots,e_n)$ là cơ sở <b>được sắp thứ tự</b> của $V$. Với mọi $x\in V$ có <b>duy nhất</b> $(x_1,\dots,x_n)\in K^n$ với $x=x_1e_1+\cdots+x_ne_n$. Ký hiệu
            $$x_{\mathcal B}=\begin{pmatrix}x_1\\\vdots\\x_n\end{pmatrix}:\ \text{tọa độ của }x\text{ theo }\mathcal B.$$
            <i>Tồn tại</i> vì $\mathcal B$ là hệ sinh; <i>duy nhất</i> vì $\mathcal B$ ĐLTT. Tọa độ <b>phụ thuộc thứ tự</b> các vector trong cơ sở.` },
          { type: "thm", title: "Nhận xét: $(e_1,\dots,e_n)$ là cơ sở của $K^n$ $\iff$", html: R`<ul><li>với mọi $b\in K^n$, phương trình $x_1e_1+\cdots+x_ne_n=b$ có <b>duy nhất</b> nghiệm;</li><li>Gauss–Jordan đưa được $(e_1\cdots e_n)\to I_n$;</li><li>$\operatorname{rank}(e_1\cdots e_n)=n$;</li><li>ma trận $A=(e_1\cdots e_n)$ <b>khả nghịch</b>.</li></ul>` },
          { type: "formula", title: "Sơ đồ tìm tọa độ (giáo trình)", html: R`$$(e_1\ e_2\cdots e_n\mid x)\ \xrightarrow{\ \text{Gauss–Jordan}\ }\ (I_n\mid x_{\mathcal B})\qquad(e_i,\ x\text{ viết thành cột}).$$` },
          { type: "ex", title: "Ví dụ (giáo trình, tr. 48)", html: R`Trong $K^2$ với $f_1=(1,1)$, $f_2=(-1,1)$: $x=X_1f_1+X_2f_2\iff\begin{cases}x_1=X_1-X_2\\x_2=X_1+X_2\end{cases}$ ⇒ $x_{\mathcal B}=\dfrac12\begin{pmatrix}x_1+x_2\\x_2-x_1\end{pmatrix}$. Chẳng hạn $x=(3,5)$ có tọa độ $(4,1)$.` },
          { type: "thm", title: "Mệnh đề (tọa độ “tuyến tính”)", html: R`$(x+y)_{\mathcal B}=x_{\mathcal B}+y_{\mathcal B}$, $\ (\alpha x)_{\mathcal B}=\alpha x_{\mathcal B}$. Do đó khi cố định cơ sở, $V$ ($n$ chiều) tương ứng 1–1 với $K^n$: $x\leftrightarrow x_{\mathcal B}$, phép toán trên $V$ ↔ phép toán trên tọa độ. $K^n$ là “<b>bản sao</b>” của $V$.` },
          { type: "note", title: "Mở rộng: ma trận chuyển cơ sở (dùng ở Chương IV)", html: R`Cho hai cơ sở $(e)$, $(e')$. Ma trận $T$ có <b>cột $j$ = tọa độ của $e'_j$ trong $(e)$</b> gọi là ma trận chuyển từ $(e)$ sang $(e')$; khi đó $x_{(e)}=T\,x_{(e')}$. Tính bằng $(e_1\cdots e_n\mid e'_1\cdots e'_n)\to(I_n\mid T)$ — xem công cụ trong Phòng thí nghiệm.` },
          { type: "tip", title: "Mẹo nhớ", html: R`Với đa thức trong $K_n[X]$ và ma trận trong $Mat_K(m,n)$: đổi ngay sang <b>vector hệ số</b> theo cơ sở chính tắc ($1,X,\dots,X^n$ hoặc $E_{ij}$) rồi làm như trong $K^n$. Ví dụ $p=1+X+X^2$ trong $\{1,X,X^2,X^3\}$ có tọa độ $(1,1,1,0)$.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>Các $e_i$ phải xếp thành <b>cột</b> trong sơ đồ (vì $x=x_1e_1+\cdots$ là tổ hợp các cột).</li><li>Đổi thứ tự cơ sở thì đổi thứ tự tọa độ; tọa độ theo cơ sở chính tắc mới trùng với “các số trong ngoặc”.</li><li>Phải kiểm tra hệ <b>là cơ sở</b> trước khi nói “tọa độ”.</li></ul>` }
        ]
      },
      {
        id: "t7", icon: "📶", title: "Hạng của hệ vector",
        blocks: [
          { type: "def", title: "2.6 Định nghĩa", html: R`$$\operatorname{rank}(a_1,\dots,a_m)=\dim L(a_1,\dots,a_m)=\text{số vector ĐLTT cực đại của hệ.}$$` },
          { type: "thm", title: "Mệnh đề (biến đổi sơ cấp giữ nguyên không gian sinh)", html: R`Với $i\neq j$, $\alpha\in K\setminus\{0\}$: (1) đổi chỗ $a_i\leftrightarrow a_j$; (2) thay $a_i$ bởi $\alpha a_i$; (3) thay $a_i$ bởi $a_i+\alpha a_j$ — đều <b>không làm đổi</b> $L(a_1,\dots,a_m)$. Suy ra hạng của hệ không đổi qua các biến đổi sơ cấp.` },
          { type: "formula", title: "Sơ đồ tính hạng hệ $a_1,\dots,a_m\in K^n$", html: R`<b>Bước 1:</b> lập ma trận $A$ mà <b>mỗi dòng</b> là tọa độ một vector. <b>Bước 2:</b> thuật toán Gauss ⇒ $\operatorname{rank}A=\operatorname{rank}(a_1,\dots,a_m)$; các <b>dòng khác 0</b> của dạng bậc thang là một <b>cơ sở</b> của $L(a_1,\dots,a_m)$.` },
          { type: "ex", title: "Ví dụ (giáo trình, tr. 49 — đã tính lại)", html: R`$a_1=(1,0,2,2)$, $a_2=(1,-1,3,-2)$, $a_3=(2,-1,5,0)$:
            $$\begin{pmatrix}1&0&2&2\\1&-1&3&-2\\2&-1&5&0\end{pmatrix}\xrightarrow{D_2-D_1,\ D_3-2D_1}\begin{pmatrix}1&0&2&2\\0&-1&1&-4\\0&-1&1&-4\end{pmatrix}\xrightarrow{D_3-D_2}\begin{pmatrix}1&0&2&2\\0&-1&1&-4\\0&0&0&0\end{pmatrix}$$
            ⇒ $\operatorname{rank}=2$; một cơ sở của $L(a_1,a_2,a_3)$: $(1,0,2,2)$, $(0,1,-1,4)$.` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 49)", html: R`Giáo trình in ma trận trung gian là $\begin{pmatrix}1&0&2&2\\0&1&1&4\\0&1&-1&4\end{pmatrix}$ và kết luận cơ sở $(1,0,2,2)$, $(0,1,1,4)$. Tính đúng thì sau $D_2-D_1$, $D_3-2D_1$ <b>cả hai dòng dưới đều là $(0,-1,1,-4)$</b>; vector $(0,1,1,4)$ <b>không thuộc</b> $L(a_1,a_2,a_3)$, cơ sở đúng là $(1,0,2,2)$, $(0,1,-1,4)$. Kết luận hạng bằng 2 vẫn đúng (đã kiểm tra bằng SymPy; ví dụ này trùng ví dụ tr. 34 của Chương II).` },
          { type: "tip", title: "Mẹo nhớ: “dòng để tính hạng, cột để giải hệ”", html: R`Hạng hệ vector = hạng ma trận (Chương II) — xếp dòng hay cột đều cho <b>cùng hạng</b>. Xếp <b>dòng</b> thì dạng bậc thang cho ngay cơ sở của $L$. Xếp <b>cột</b> thì các cột có trụ chỉ ra những vector <b>gốc</b> tạo thành cơ sở, và cột không trụ cho hệ thức liên hệ.` },
          { type: "warn", title: "Bẫy", html: R`Các dòng khác 0 sau khi khử là cơ sở của $L$ nhưng <b>không phải</b> là các vector gốc. Muốn chọn cơ sở <b>trong chính hệ đã cho</b>, hãy xếp vector thành cột và lấy các vector ứng với cột có trụ (Bài 17b: $L(e_1,e_2,e_3)$ có cơ sở $e_1,e_2$ vì $e_3=2e_1+e_2$).` }
        ]
      },
      {
        id: "t8", icon: "➕", title: "Tổng, tổng trực tiếp, phần bù, công thức số chiều",
        blocks: [
          { type: "def", title: "3.1 Tổng và tổng trực tiếp", html: R`Cho $V_1,V_2$ là không gian con của $V$. $$V_1+V_2=\{x_1+x_2:\ x_1\in V_1,x_2\in V_2\}=L(V_1\cup V_2).$$ Tổng gọi là <b>tổng trực tiếp</b>, ký hiệu $V_1\oplus V_2$, nếu $V_1\cap V_2=\{O\}$. Tổng hai không gian con là không gian con.` },
          { type: "thm", title: "Mệnh đề", html: R`$V_1+V_2$ là tổng trực tiếp $\iff$ mọi $x\in V_1+V_2$ có <b>duy nhất</b> cách viết $x=x_1+x_2$, $x_1\in V_1$, $x_2\in V_2$.<br><i>Chứng minh:</i> nếu $x_1+x_2=y_1+y_2$ thì $x_1-y_1=y_2-x_2\in V_1\cap V_2$; khi $V_1\cap V_2=\{O\}$ suy ra $x_1=y_1$, $x_2=y_2$. Ngược lại, $x\in V_1\cap V_2$ có hai cách viết $x=x+O=O+x$, duy nhất ⇒ $x=O$. $\square$` },
          { type: "def", title: "3.2 Phần bù đại số · số đối chiều", html: R`Với mọi không gian con $V_1$ của $V$ tồn tại $V_2$ sao cho $V=V_1\oplus V_2$ — $V_2$ là một <b>phần bù đại số</b> (lấy cơ sở $\mathcal B_1$ của $V_1$, bổ sung thành cơ sở $\mathcal B$ của $V$, đặt $V_2=L(\mathcal B\setminus\mathcal B_1)$). Phần bù <b>không duy nhất</b>, nhưng $\dim V_2=\dim V-\dim V_1$ không đổi, gọi là <b>số đối chiều</b> $\operatorname{codim}V_1$.` },
          { type: "formula", title: "Công thức số chiều (Mệnh đề tr. 50)", html: R`$$\dim(V_1+V_2)=\dim V_1+\dim V_2-\dim(V_1\cap V_2),\qquad \dim V=\dim V_1+\operatorname{codim}V_1.$$ Ý chứng minh: lấy cơ sở $\{a_i\}$ của $V_1\cap V_2$, bổ sung thành $\{a_i,b_j\}$ của $V_1$ và $\{a_i,c_k\}$ của $V_2$; khi đó $\{a_i,b_j,c_k\}$ là cơ sở của $V_1+V_2$.` },
          { type: "tip", title: "Mẹo nhớ: công thức “bao hàm – loại trừ”", html: R`Giống đếm phần tử hai tập hợp ở lớp 10: $|A\cup B|=|A|+|B|-|A\cap B|$ — phần chung bị đếm hai lần nên trừ đi một lần. Tổng trực tiếp ⇔ phần chung chỉ là $\{O\}$ ⇔ $\dim(V_1+V_2)=\dim V_1+\dim V_2$.` },
          { type: "warn", title: "Bẫy", html: R`<ul><li>$V_1+V_2$ <b>khác</b> $V_1\cup V_2$ (hợp thường không là không gian con).</li><li>Tổng trực tiếp đòi hỏi giao bằng $\{O\}$, <b>không phải</b> giao bằng rỗng (giao hai không gian con luôn chứa $O$).</li><li>Cơ sở của $V_1+V_2$ <b>không phải</b> luôn là hợp hai cơ sở — phải loại phần phụ thuộc (dùng hạng).</li></ul>` }
        ]
      },
      {
        id: "t9", icon: "✖️", title: "Tích và không gian thương",
        blocks: [
          { type: "def", title: "3.3 Tích", html: R`$V_1\times V_2=\{(x_1,x_2):x_1\in V_1,x_2\in V_2\}$ với phép toán <b>theo từng thành phần</b>: $(x_1,x_2)+(y_1,y_2)=(x_1+y_1,x_2+y_2)$, $\alpha(x_1,x_2)=(\alpha x_1,\alpha x_2)$. Tổng quát $V_1\times\cdots\times V_s=(V_1\times\cdots\times V_{s-1})\times V_s$.<br><b>Mệnh đề:</b> $\dim\prod_{i=1}^sV_i=\sum_{i=1}^s\dim V_i$ (cơ sở $(e_i,O)$, $(O,f_j)$). Ví dụ $K^n=K\times\cdots\times K$.` },
          { type: "def", title: "3.4 Không gian thương", html: R`Cho $W$ là không gian con của $V$. Quan hệ <b>đồng dư modulo $W$</b>: $x\equiv y\pmod W\iff x-y\in W$ — là quan hệ tương đương, chia $V$ thành các lớp $[x]=x+W$. $$V/W=\{[x]=x+W:\ x\in V\},\qquad [x]+[y]=[x+y],\ \ \alpha[x]=[\alpha x].$$ Định nghĩa hợp cách, $V/W$ là không gian vector; vector không của $V/W$ là $[O]=W$.` },
          { type: "thm", title: "Mệnh đề", html: R`$V$ hữu hạn chiều ⇒ $\dim V/W=\dim V-\dim W=\operatorname{codim}W$. (Nếu $e_1,\dots,e_m$ là cơ sở của một phần bù của $W$ thì $[e_1],\dots,[e_m]$ là cơ sở của $V/W$.)` },
          { type: "ex", title: "Ví dụ (giáo trình)", html: R`$W$ là đường thẳng qua gốc trong $\mathbb R^2$: $[x]$ = đường thẳng qua $x$ <b>song song</b> với $W$; $\mathbb R^2/W$ = tập các đường thẳng song song với $W$ (mỗi “vector” của nó là một đường thẳng!), $\dim\mathbb R^2/W=2-1=1$.` },
          { type: "warn", title: "Lưu ý về giáo trình (tr. 50–51)", html: R`Tr. 50 in $V_1\times\cdots\times V_s=(V_1\times V_{s-1})\times V_s$, đúng là $(V_1\times\cdots\times V_{s-1})\times V_s$. Tr. 51 (chứng minh $\dim V/W$) in tổng cuối $x_1[e_1]+\cdots+x_n[e_n]$, đúng là $x_1[e_1]+\cdots+x_m[e_m]$ (cơ sở có $m$ phần tử).` },
          { type: "tip", title: "Mẹo nhớ", html: R`Thương = “<b>coi mọi vector của $W$ như bằng 0</b>” (giống đồng dư modulo $n$ ở số học: coi mọi bội của $n$ như bằng 0). Chiều “mất đi” đúng bằng $\dim W$. Tích = “<b>ghép tọa độ</b>”: chiều cộng lại.` },
          { type: "warn", title: "Bẫy", html: R`$[x]=[y]$ <b>không</b> có nghĩa $x=y$, mà là $x-y\in W$. Trong $V/W$: $[x]=[O]$ $\iff x\in W$.` }
        ]
      }
    ],

    /* ---------- DẠNG BÀI ---------- */
    methods: [
      { id: "d1", tag: "Tiên đề", title: "Chứng minh một tập là không gian vector (kiểm 8 tiên đề)",
        when: R`Cho tập $V$ với phép cộng, nhân số (thường là phép toán “theo từng thành phần”, “theo từng điểm”): hàm số, dãy số, ma trận, đa thức… Hỏi $V$ có là không gian vector trên $K$ không.`,
        steps: [R`Kiểm tra hai phép toán <b>đóng</b> trong $V$ (kết quả còn thuộc $V$).`, R`Kiểm (V1)–(V8) (mục 1.1): thường quy về tính chất của số thực/phức áp dụng <b>tại từng điểm</b> (từng tọa độ, từng số hạng).`, R`Chỉ rõ vector không $O$ và vector đối $-x$ cụ thể.`],
        example: { q: R`Chứng minh tập $S$ các dãy số thực với $(u_n)+(v_n)=(u_n+v_n)$, $\alpha(u_n)=(\alpha u_n)$ là không gian vector trên $\mathbb R$ (Bài 4).`, a: R`Hai phép toán cho kết quả là dãy số thực. Các tiên đề đúng vì đúng <b>với từng số hạng</b> (tính chất của $\mathbb R$). Vector không là dãy $(0,0,\dots)$, vector đối là $(-u_n)$.` },
        related: ["e1", "e4", "e18", "lt1"] },
      { id: "d2", tag: "Không gian con", title: "Kiểm tra tập con là không gian con (hoặc đưa phản ví dụ)",
        when: R`Cho $W\subset V$ xác định bởi một điều kiện (phương trình, bất đẳng thức, tính liên tục, bậc đa thức…). Hỏi $W$ có là không gian con.`,
        steps: [R`Kiểm $O\in W$ — nếu không ⇒ <b>không phải</b> (Nhận xét mục 1.2).`, R`Lấy $x,y\in W$, $\alpha,\beta\in K$ tùy ý, chứng minh $\alpha x+\beta y$ thỏa điều kiện (mục 1.2).`, R`Nếu nghi ngờ: tìm <b>phản ví dụ cụ thể</b> (nhân với $-1$, $\frac12$; cộng hai phần tử “lệch nhau”).`],
        example: { q: R`Trong $K^n$ ($n\ge2$), $W=\{x:x_1x_2\cdots x_n=0\}$ có là không gian con? (Bài 5c)`, a: R`$O\in W$, đóng với nhân số. Nhưng $x=(1,0,\dots,0)\in W$, $y=(0,1,\dots,1)\in W$ mà $x+y=(1,1,\dots,1)$ có tích bằng $1\neq0$ ⇒ <b>không</b> là không gian con.` },
        related: ["e1", "e2", "e3", "e4", "e5", "e6", "e22"] },
      { id: "d3", tag: "Tổ hợp tuyến tính", title: R`Biểu diễn tuyến tính: $x$ có thuộc $L(a_1,\dots,a_m)$ không?`,
        when: R`Hỏi $x$ có là tổ hợp tuyến tính của các vector cho trước; tìm các hệ số; tìm tham số để $x\in L(\dots)$.`,
        steps: [R`Viết $x=\alpha_1a_1+\cdots+\alpha_ma_m$; so sánh từng tọa độ ⇒ hệ phương trình ẩn $\alpha_i$ (Nhận xét mục 2.1).`, R`Lập ma trận mở rộng $(a_1\cdots a_m\mid x)$ (các $a_i$ là <b>cột</b>), khử Gauss (Chương II).`, R`Hệ có nghiệm ⇔ $x\in L(a_1,\dots,a_m)$; nghiệm cho hệ số.`],
        example: { q: R`Trong $\mathbb R^3$: $a=(1,1,0)$, $b=(0,1,1)$, $x=(2,6,4)$. $x$ có là tổ hợp tuyến tính của $a,b$? (Bài 7)`, a: R`$\alpha a+\beta b=(\alpha,\alpha+\beta,\beta)=(2,6,4)$ ⇒ $\alpha=2$, $\beta=4$, và $\alpha+\beta=6$ ✔. Vậy $x=2a+4b$.` },
        related: ["e7", "x6"] },
      { id: "d4", tag: "ĐLTT", title: R`Xét độc lập / phụ thuộc tuyến tính của hệ vector trong $K^n$`,
        when: R`Cho các vector cụ thể trong $K^n$ (hoặc đa thức, ma trận — đổi ra vector hệ số). Hỏi ĐLTT hay PTTT.`,
        steps: [R`Lập ma trận (dòng hoặc cột là các vector), khử Gauss, tính hạng $r$ (mục 2.6).`, R`$r=$ số vector ⇔ ĐLTT; $r\lt$ số vector ⇔ PTTT (mục 2.2, Ví dụ a).`, R`Nếu số vector $>n$ ⇒ PTTT ngay (Mệnh đề 2.4 ii). Nếu đúng $n$ vector: ĐLTT ⇔ định thức $\neq0$.`],
        example: { q: R`Xét $a_1=(1,-2,-1)$, $a_2=(-1,1,0)$, $a_3=(1,0,1)$ (ví dụ giáo trình tr. 45).`, a: R`Khử Gauss ma trận cột ⇒ hạng 2 $\lt3$ ⇒ PTTT; hệ thức: $a_1+2a_2+a_3=O$.` },
        related: ["e9", "e17", "lt4"] },
      { id: "d5", tag: "Tham số", title: "Tìm tham số để hệ ĐLTT / PTTT, tìm hệ thức liên hệ",
        when: R`Các vector chứa tham số $m,\alpha,\beta$; hỏi giá trị tham số để hệ ĐLTT (PTTT), rồi viết hệ thức liên hệ.`,
        steps: [R`Đúng $n$ vector trong không gian $n$ chiều: tính định thức ma trận tọa độ, ĐLTT ⇔ $\det\neq0$ (hoặc khử Gauss, xét trụ chứa tham số).`, R`Ít vector hơn: khử Gauss, PTTT ⇔ hạng $\lt$ số vector ⇔ các dòng “thừa” triệt tiêu ⇒ phương trình theo tham số.`, R`Thay giá trị tham số, giải hệ thuần nhất để có hệ thức $\sum\alpha_ia_i=O$ (mục 2.2).`],
        example: { q: R`Tìm $m$ để $p=2X^2+X+1$, $q=X^2+3X+1$, $r=-2X^2+X+m$ ĐLTT trong $\mathbb R_2[X]$ (Bài 10).`, a: R`Tọa độ theo $(1,X,X^2)$: $(1,1,2)$, $(1,3,1)$, $(m,1,-2)$. $\det=-5m-3$. ĐLTT ⇔ $m\neq-\frac35$.` },
        related: ["e8", "e10"] },
      { id: "d6", tag: "Hệ trừu tượng", title: R`ĐLTT của hệ biểu diễn qua một hệ ĐLTT; mệnh đề lý thuyết đúng/sai`,
        when: R`Cho $e_1,e_2,e_3$ ĐLTT (không biết tọa độ), xét các hệ như $e_1+e_2,\ e_2+e_3,\dots$; hoặc các phát biểu tổng quát về ĐLTT, hệ sinh, không gian con.`,
        steps: [R`Giả sử $\sum\lambda_if_i=O$, khai triển theo $e_j$, gom hệ số.`, R`Vì $e_j$ ĐLTT, mỗi hệ số bằng 0 ⇒ hệ phương trình thuần nhất ẩn $\lambda_i$; chỉ có nghiệm 0 ⇔ ĐLTT (tức ma trận hệ số có định thức $\neq0$).`, R`Phát biểu sai: đưa phản ví dụ nhỏ trong $\mathbb R^2$, $\mathbb R^3$.`],
        example: { q: R`$e_1,e_2,e_3$ ĐLTT. Xét $e_1+e_2$, $e_2+e_3$, $e_3+e_1$ (Bài 9b).`, a: R`$\lambda_1(e_1+e_2)+\lambda_2(e_2+e_3)+\lambda_3(e_3+e_1)=O$ ⇒ $\lambda_1+\lambda_3=\lambda_1+\lambda_2=\lambda_2+\lambda_3=0$ ⇒ cộng lại $2(\lambda_1+\lambda_2+\lambda_3)=0$ ⇒ mọi $\lambda_i=0$ ⇒ ĐLTT.` },
        related: ["e9", "e11", "e22", "lt5"] },
      { id: "d7", tag: "Hàm số", title: "Độc lập tuyến tính trong không gian hàm; không gian sinh bởi các hàm",
        when: R`Hệ hàm $e^{x},e^{2x},\sin x,\cos x,\cos kx,\cos^kx$…: chứng minh ĐLTT, hoặc chứng minh hai không gian sinh bằng nhau.`,
        steps: [R`Giả sử $\sum\alpha_if_i(x)=0$ <b>với mọi $x$</b> (đó là vector không của không gian hàm — mục 1.1).`, R`Thay các giá trị $x$ đặc biệt, hoặc <b>lấy đạo hàm</b> nhiều lần, hoặc chia cho hàm tăng nhanh nhất rồi cho $x\to+\infty$ ⇒ hệ phương trình cho $\alpha_i$.`, R`Không gian sinh: dùng công thức lượng giác biểu diễn mỗi hàm của hệ này qua hệ kia (mục 1.3).`],
        example: { q: R`Chứng minh $e^x,e^{2x},e^{3x}$ ĐLTT trong $C[a,b]$ (Bài 13a).`, a: R`$\alpha e^x+\beta e^{2x}+\gamma e^{3x}=0$; chia $e^x$: $\alpha+\beta e^x+\gamma e^{2x}=0$; đạo hàm: $\beta e^x+2\gamma e^{2x}=0$ ⇒ $\beta+2\gamma e^x=0$; đạo hàm: $2\gamma e^x=0$ ⇒ $\gamma=0$ ⇒ $\beta=0$ ⇒ $\alpha=0$.` },
        related: ["e12", "e13"] },
      { id: "d8", tag: "Cơ sở", title: "Chứng minh một hệ là cơ sở; tìm cơ sở và số chiều của không gian quen thuộc",
        when: R`Hỏi hệ cho trước có là cơ sở của $K^n$, $K_n[X]$, $Mat_K(m,n)$; tìm $\dim$ của các không gian này.`,
        steps: [R`Đếm số vector, so với $\dim V$ (mục 2.3): khác ⇒ <b>không</b> là cơ sở.`, R`Đúng $n$ vector: chỉ cần chứng minh ĐLTT (Mệnh đề 2.4 iii) — bằng hạng/định thức, hoặc lập luận bậc (đa thức).`, R`Với không gian chưa biết chiều: chỉ ra hệ sinh + ĐLTT trực tiếp (ví dụ $E_{ij}$, $1,X,\dots,X^n$).`],
        example: { q: R`$(a,b)$, $(c,d)$ là cơ sở của $\mathbb R^2$ khi nào? (Bài 14)`, a: R`Hai vector trong không gian 2 chiều: là cơ sở ⇔ ĐLTT ⇔ hệ $x(a,b)+y(c,d)=O$ chỉ có nghiệm tầm thường ⇔ $ad-bc\neq0$.` },
        related: ["e14", "e18", "e20", "e21", "lt3", "lt4"] },
      { id: "d9", tag: "Tọa độ", title: "Tìm tọa độ của vector theo một cơ sở",
        when: R`Cho cơ sở $\mathcal B$ và vector $x$ (trong $K^n$, đa thức, ma trận…), tìm $x_{\mathcal B}$.`,
        steps: [R`Kiểm $\mathcal B$ là cơ sở (Mệnh đề 2.4 iii).`, R`Lập $(e_1\cdots e_n\mid x)$, Gauss–Jordan đưa về $(I_n\mid x_{\mathcal B})$ (sơ đồ mục 2.5).`, R`Thử lại: $x=x_1e_1+\cdots+x_ne_n$.`],
        example: { q: R`$e_1=(1,1,1)$, $e_2=(1,1,2)$, $e_3=(1,2,3)$, $x=(6,9,14)$ (Bài 15b).`, a: R`$x_1+x_2+x_3=6$, $x_1+x_2+2x_3=9$, $x_1+2x_2+3x_3=14$ ⇒ $x_3=3$, $x_2=2$, $x_1=1$. Vậy $x_{\mathcal B}=(1,2,3)$.` },
        related: ["e15", "e16", "e20", "e21", "x4"] },
      { id: "d10", tag: "Hạng", title: R`Tính hạng hệ vector; tìm cơ sở và số chiều của $L(a_1,\dots,a_m)$`,
        when: R`Cho hệ vector cụ thể, hỏi hạng, cơ sở và số chiều của không gian sinh, hệ con ĐLTT cực đại.`,
        steps: [R`Xếp mỗi vector thành một <b>dòng</b>, khử Gauss (sơ đồ mục 2.6).`, R`Hạng = số dòng khác 0 = $\dim L$; các dòng khác 0 là một cơ sở.`, R`Muốn cơ sở gồm vector <b>gốc</b>: xếp cột, lấy các cột có trụ.`],
        example: { q: R`$e_1=(1,0,2,1)$, $e_2=(1,2,1,0)$, $e_3=(3,2,5,2)$. Tìm hạng, cơ sở và $\dim L(e_1,e_2,e_3)$ (Bài 17).`, a: R`$D_2-D_1$, $D_3-3D_1$: $(0,2,-1,-1)$, $(0,2,-1,-1)$ ⇒ $D_3-D_2$ cho dòng 0 ⇒ hạng 2; $e_3=2e_1+e_2$; cơ sở $e_1,e_2$; $\dim=2$.` },
        related: ["e17", "x1", "x7"] },
      { id: "d11", tag: "Không gian nghiệm", title: "Cơ sở và số chiều của không gian con cho bởi điều kiện (hệ thuần nhất)",
        when: R`$W=\{x\in K^n: Ax=O\}$, $W=\{p\in K_n[X]:p(1)=0\}$, ma trận đối xứng, vết bằng 0…: tìm cơ sở, $\dim W$.`,
        steps: [R`Viết điều kiện thành hệ thuần nhất theo tọa độ (Ví dụ b mục 1.2).`, R`Khử Gauss, chọn ẩn tự do; số ẩn tự do $=n-\operatorname{rank}A=\dim W$.`, R`Cho lần lượt một ẩn tự do bằng 1, các ẩn tự do khác bằng 0 ⇒ các vector cơ sở.`],
        example: { q: R`$W=\{x\in\mathbb R^4:x_1+x_2+x_3+x_4=0\}$. Tìm $\dim W$.`, a: R`Hạng 1, 4 ẩn ⇒ 3 ẩn tự do $x_2,x_3,x_4$; cơ sở $(-1,1,0,0)$, $(-1,0,1,0)$, $(-1,0,0,1)$; $\dim W=3$.` },
        related: ["x1", "x3", "x5", "x8"] },
      { id: "d12", tag: "Đa thức ma trận", title: R`Đa thức triệt tiêu ma trận và ma trận nghịch đảo (Bài 19)`,
        when: R`Chứng minh tồn tại đa thức $P$ với $P(A)=0$; dùng hệ thức $a_0I+a_1A+\cdots+a_kA^k=0$ để tìm $A^{-1}$.`,
        steps: [R`$\dim Mat_K(n)=n^2$ (mục 2.3) ⇒ $n^2+1$ ma trận $I,A,\dots,A^{n^2}$ PTTT (Mệnh đề 2.4 ii).`, R`Hệ thức PTTT chính là $P(A)=0$ với $P\neq0$, $\deg P\le n^2$.`, R`$a_0\neq0$: chuyển vế $A(a_1I+\cdots+a_kA^{k-1})=-a_0I$ ⇒ $A^{-1}=-\frac1{a_0}(a_1I+\cdots+a_kA^{k-1})$.`],
        example: { q: R`$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ thỏa $A^2-5A-2I=0$. Tìm $A^{-1}$.`, a: R`$a_0=-2$, $a_1=-5$, $a_2=1$: $A^{-1}=-\frac1{-2}(-5I+A)=\frac12(A-5I)=\frac12\begin{pmatrix}-4&2\\3&-1\end{pmatrix}$.` },
        related: ["e19"] },
      { id: "d13", tag: "Tổng & giao", title: "Tổng, giao, tổng trực tiếp; công thức số chiều",
        when: R`Cho $U=L(\dots)$, $W=L(\dots)$ (hoặc cho bởi phương trình): tìm $\dim(U+W)$, $\dim(U\cap W)$, cơ sở; hỏi tổng có trực tiếp.`,
        steps: [R`$U+W=L(\text{hợp hai hệ sinh})$: xếp dòng, khử Gauss ⇒ $\dim(U+W)$ (mục 3.1, 2.6).`, R`$\dim(U\cap W)=\dim U+\dim W-\dim(U+W)$ (mục 3.2); muốn cơ sở của giao: giải $\sum a_iu_i=\sum b_jw_j$.`, R`Trực tiếp ⇔ $U\cap W=\{O\}$ ⇔ $\dim(U+W)=\dim U+\dim W$.`],
        example: { q: R`$U=L((1,0,1,0),(0,1,0,1))$, $W=L((1,1,0,0),(0,0,1,1))$ trong $\mathbb R^4$.`, a: R`Bốn vector có hạng 3 ⇒ $\dim(U+W)=3$, $\dim(U\cap W)=2+2-3=1$; $U\cap W=L((1,1,1,1))$; tổng không trực tiếp.` },
        related: ["x2", "x5"] },
      { id: "d14", tag: "Bù – Tích – Thương", title: "Bổ sung thành cơ sở, phần bù đại số, tích, không gian thương",
        when: R`Bổ sung một hệ ĐLTT thành cơ sở; tìm một phần bù, $\operatorname{codim}$; tính $\dim(V_1\times V_2)$, $\dim V/W$; mô tả các lớp $[x]$.`,
        steps: [R`Bổ sung (Mệnh đề 2.4 iv): thêm vector chính tắc sao cho ma trận các dòng vẫn có dạng bậc thang đủ $n$ trụ.`, R`Phần bù của $V_1$ = không gian sinh bởi các vector đã bổ sung (mục 3.2); $\operatorname{codim}V_1=\dim V-\dim V_1$.`, R`$\dim\prod V_i=\sum\dim V_i$ (mục 3.3); $\dim V/W=\dim V-\dim W$, cơ sở $[e_1],\dots,[e_m]$ với $e_i$ là cơ sở phần bù (mục 3.4).`],
        example: { q: R`Bổ sung $(1,1,0,0)$, $(0,1,1,0)$ thành cơ sở của $\mathbb R^4$.`, a: R`Thêm $(0,0,1,0)$, $(0,0,0,1)$: bốn dòng tạo ma trận tam giác trên có đường chéo $1,1,1,1$ ⇒ hạng 4 ⇒ cơ sở. Phần bù: $L((0,0,1,0),(0,0,0,1))$.` },
        related: ["x3", "x7", "lt6"] }
    ],

    videos: [],
    quickVideos: [
      {
        id: "v1", title: "Không gian vector & không gian con trong 6 phút", icon: "🧩",
        scenes: [
          { title: "Từ vector hình học đến không gian vector", steps: [
            { html: R`<h3>Không gian vector = tập có phép cộng và nhân số “ngoan”</h3><div class="chips"><span class="chip c1">$K^n$</span><span class="chip c2">$Mat_K(m,n)$</span><span class="chip c3">$K_n[X]$</span><span class="chip c4">hàm số</span></div>`, say: "Chào em. Ở chương một em đã cộng vectơ và nhân vectơ với một số. Chương ba trừu tượng hóa điều đó: bất kỳ tập nào có phép cộng và phép nhân với số thỏa tám tiên đề đều gọi là không gian vectơ. Các ví dụ quen thuộc: K mũ n, các ma trận cùng cấp, các đa thức, và cả các hàm số." },
            { html: R`<div class="box def"><span class="lbl">8 tiên đề</span>(V1)–(V4): cộng giao hoán, kết hợp, có $O$, có $-x$. (V5)–(V8): $(\alpha+\beta)x=\alpha x+\beta x$, $\alpha(x+y)=\alpha x+\alpha y$, $\alpha(\beta x)=(\alpha\beta)x$, $1x=x$.</div>`, say: "Tám tiên đề chia làm hai nhóm. Bốn tiên đề đầu nói về phép cộng: giao hoán, kết hợp, có vectơ không và có vectơ đối. Bốn tiên đề sau nói về phép nhân với số: hai luật phân phối, luật kết hợp alpha nhân beta x, và một nhân x bằng x." }
          ]},
          { title: "Không gian con", steps: [
            { html: R`<div class="big">$W$ là không gian con $\iff\ \alpha x+\beta y\in W\ \ \forall x,y\in W$</div><div class="callout">Luôn chứa $O$. Trong $\mathbb R^3$: gốc, đường thẳng qua gốc, mặt phẳng qua gốc, cả $\mathbb R^3$.</div>`, say: "Không gian con là tập con đóng với phép cộng và phép nhân với số, tức là mọi tổ hợp alpha x cộng beta y vẫn nằm trong nó. Nó luôn chứa vectơ không. Trong không gian ba chiều, các không gian con là: gốc tọa độ, các đường thẳng qua gốc, các mặt phẳng qua gốc và toàn bộ không gian." },
            { html: R`<div class="two"><div class="box ok">✔ $x_1+\cdots+x_n=0$<br>✔ nghiệm của $Ax=O$<br>✔ hàm liên tục</div><div class="box warn">✘ $x_1+\cdots+x_n=1$ (không chứa $O$)<br>✘ $x_1x_2=0$ (không đóng với $+$)<br>✘ hàm không âm (nhân $-1$)</div></div>`, say: "Điều kiện tuyến tính thuần nhất, như tổng các tọa độ bằng không, hay tập nghiệm của hệ thuần nhất, cho không gian con. Còn tổng bằng một thì không chứa vectơ không; tích bằng không thì cộng hai phần tử có thể ra ngoài; hàm không âm thì nhân với trừ một là hỏng." }
          ]},
          { title: "Không gian sinh", steps: [
            { html: R`<div class="big">$L(e_1,\dots,e_n)=\{x_1e_1+\cdots+x_ne_n\}$</div><div class="callout">Không gian con <b>bé nhất</b> chứa $e_1,\dots,e_n$.</div>`, say: "Cho một số vectơ, tập mọi tổ hợp tuyến tính của chúng gọi là không gian sinh, ký hiệu L. Đó là không gian con bé nhất chứa các vectơ ấy. Một vectơ khác không sinh ra một đường thẳng; hai vectơ không cùng phương sinh ra một mặt phẳng." },
            { html: R`<div class="callout">🧠 Tóm tắt: <b>8 tiên đề</b> · không gian con: <b>chứa $O$ + đóng</b> · $L(A)$ = mọi tổ hợp tuyến tính.</div>`, say: "Tóm tắt: không gian vectơ được định nghĩa bởi tám tiên đề; không gian con phải chứa vectơ không và đóng với hai phép toán; không gian sinh là tập mọi tổ hợp tuyến tính. Hẹn em ở video tiếp theo." }
          ]}
        ]
      },
      {
        id: "v2", title: "Độc lập tuyến tính trong 6 phút", icon: "🔗",
        scenes: [
          { title: "Định nghĩa", steps: [
            { html: R`<div class="box def"><span class="lbl">ĐLTT</span>$x_1e_1+\cdots+x_ne_n=O\ \Rightarrow\ x_1=\cdots=x_n=0$</div><div class="callout">PTTT ⇔ có một vector là tổ hợp tuyến tính của các vector còn lại.</div>`, say: "Hệ vectơ độc lập tuyến tính nếu cách duy nhất để tổ hợp chúng thành vectơ không là cho mọi hệ số bằng không. Ngược lại là phụ thuộc tuyến tính, nghĩa là có một vectơ biểu diễn được qua các vectơ còn lại: vectơ đó là thừa." },
            { html: R`<table class="grid-t"><tr><th>Hình học</th><th>Đại số</th></tr><tr><td>2 vector cùng phương</td><td>PTTT</td></tr><tr><td>3 vector đồng phẳng</td><td>PTTT</td></tr></table>`, say: "Liên hệ với chương một: hai vectơ phụ thuộc tuyến tính khi và chỉ khi cùng phương; ba vectơ phụ thuộc tuyến tính khi và chỉ khi đồng phẳng." }
          ]},
          { title: "Cách kiểm tra trong Kⁿ", steps: [
            { html: R`<div class="box ex"><span class="lbl">Ví dụ giáo trình</span>$a_1=(1,-2,-1)$, $a_2=(-1,1,0)$, $a_3=(1,0,1)$<div data-widget="linind" data-mini="1" data-m="1_-2_-1;-1_1_0;1_0_1"></div></div>`, say: "Trong K mũ n, ta giải hệ thuần nhất có ma trận hệ số với các cột là các vectơ, bằng thuật toán Gauss. Nếu hạng bằng số vectơ thì chỉ có nghiệm tầm thường: độc lập. Ví dụ trên màn hình: hạng bằng hai, nhỏ hơn ba, nên phụ thuộc, và hệ thức là a một cộng hai a hai cộng a ba bằng không." },
            { html: R`<div class="box warn"><span class="lbl">Bẫy</span>Số vector $>n$ trong $K^n$ ⇒ <b>chắc chắn</b> PTTT. Số vector $\le n$ ⇒ <b>chưa chắc</b> ĐLTT.</div>`, say: "Hai bẫy cần nhớ: nhiều vectơ hơn số chiều thì chắc chắn phụ thuộc. Nhưng ít vectơ thì chưa chắc độc lập, ví dụ hai vectơ trùng nhau." }
          ]},
          { title: "Hệ trừu tượng", steps: [
            { html: R`<div class="box ex"><span class="lbl">Bài 9b</span>$e_1,e_2,e_3$ ĐLTT ⇒ $e_1+e_2,\ e_2+e_3,\ e_3+e_1$?<br>$\lambda_1+\lambda_3=0,\ \lambda_1+\lambda_2=0,\ \lambda_2+\lambda_3=0$ ⇒ $\lambda_i=0$ ⇒ <b>ĐLTT</b>.</div>`, say: "Khi không có tọa độ, ta giả sử tổ hợp bằng không, gom hệ số theo e một, e hai, e ba, rồi dùng tính độc lập của hệ e để cho mỗi hệ số bằng không. Với bài chín b, ta được ba phương trình, cộng lại suy ra mọi lambda bằng không. Hệ mới độc lập tuyến tính." },
            { html: R`<div class="callout">🧠 Tóm tắt: ĐLTT ⇔ hệ thuần nhất chỉ có nghiệm 0 ⇔ <b>hạng = số vector</b>.</div>`, say: "Tóm tắt: độc lập tuyến tính tương đương với hệ thuần nhất chỉ có nghiệm không, tương đương với hạng bằng số vectơ." }
          ]}
        ]
      },
      {
        id: "v3", title: "Cơ sở – Số chiều trong 6 phút", icon: "🏛️",
        scenes: [
          { title: "Cơ sở", steps: [
            { html: R`<div class="big">Cơ sở = hệ sinh + ĐLTT</div><div class="chips"><span class="chip c1">$\dim K^n=n$</span><span class="chip c2">$\dim Mat_K(m,n)=mn$</span><span class="chip c3">$\dim K_n[X]=n+1$</span><span class="chip c4">$\dim_{\mathbb R}\mathbb C=2$</span></div>`, say: "Cơ sở là một hệ vừa sinh ra cả không gian, vừa độc lập tuyến tính: đủ người và không ai thừa. Mọi cơ sở có cùng số phần tử, gọi là số chiều. Nhớ bốn con số: K mũ n có n chiều, ma trận m nhân n có m nhân n chiều, đa thức bậc không quá n có n cộng một chiều, và C trên R có hai chiều." }
          ]},
          { title: "Mệnh đề 2.4", steps: [
            { html: R`<div class="box thm"><span class="lbl">$\dim V=n$</span>$>n$ vector ⇒ PTTT · $n$ vector ĐLTT ⇒ cơ sở · ĐLTT $\lt n$ vector ⇒ bổ sung được · $\dim W\le\dim V$.</div>`, say: "Mệnh đề hai chấm bốn: trong không gian n chiều, nhiều hơn n vectơ thì phụ thuộc; đúng n vectơ độc lập là cơ sở; ít hơn n vectơ độc lập thì bổ sung được thành cơ sở; và không gian con có số chiều không vượt quá n." },
            { html: R`<div class="box ex"><span class="lbl">Bài 20</span>$\{X+4,X^2-1,X^3-X\}$: chỉ 3 vector trong $\mathbb R_3[X]$ ($\dim=4$) ⇒ <b>không</b> là cơ sở.</div>`, say: "Ví dụ bài hai mươi: hệ X cộng bốn, X bình trừ một, X mũ ba trừ X chỉ có ba vectơ, trong khi không gian đa thức bậc không quá ba có bốn chiều. Vậy không thể là cơ sở." }
          ]},
          { title: "Tọa độ", steps: [
            { html: R`<div class="big">$(e_1\cdots e_n\mid x)\to(I_n\mid x_{\mathcal B})$</div><div class="box ex">Bài 15b: $e_1=(1,1,1)$, $e_2=(1,1,2)$, $e_3=(1,2,3)$, $x=(6,9,14)$ ⇒ $x_{\mathcal B}=(1,2,3)$.</div>`, say: "Tọa độ của x theo cơ sở B là bộ hệ số duy nhất trong cách viết x thành tổ hợp tuyến tính của cơ sở. Để tính, lập ma trận có các cột là e một đến e n và x, rồi dùng Gauss Jordan. Ví dụ bài mười lăm b cho tọa độ một, hai, ba." },
            { html: R`<div class="callout">🧠 Tóm tắt: đếm số vector so với $\dim$ trước, rồi mới kiểm ĐLTT; tọa độ: Gauss–Jordan.</div>`, say: "Tóm tắt: muốn biết có phải cơ sở, hãy đếm số vectơ và so với số chiều trước; rồi kiểm độc lập tuyến tính. Muốn tìm tọa độ, dùng Gauss Jordan." }
          ]}
        ]
      },
      {
        id: "v4", title: "Hạng hệ vector trong 5 phút", icon: "📶",
        scenes: [
          { title: "Định nghĩa và sơ đồ", steps: [
            { html: R`<div class="big">$\operatorname{rank}(a_1,\dots,a_m)=\dim L(a_1,\dots,a_m)$</div><div class="box"><span class="lbl">Sơ đồ</span>Mỗi vector một <b>dòng</b> → Gauss → số dòng khác 0.</div>`, say: "Hạng của một hệ vectơ là số chiều của không gian sinh bởi hệ, cũng là số vectơ độc lập tuyến tính tối đại. Để tính, xếp mỗi vectơ thành một dòng, khử Gauss và đếm số dòng khác không. Biến đổi sơ cấp không làm đổi không gian sinh nên không làm đổi hạng." },
            { html: R`<div class="box ex"><span class="lbl">Ví dụ giáo trình tr. 49</span><div data-widget="gauss" data-mini="1" data-m="1_0_2_2;1_-1_3_-2;2_-1_5_0"></div></div>`, say: "Ví dụ trang bốn mươi chín: ba vectơ trong K mũ bốn. Bấm từng bước để xem: sau khi khử, còn hai dòng khác không, hạng bằng hai. Chú ý giáo trình in sai ma trận trung gian; cơ sở đúng là một, không, hai, hai và không, một, trừ một, bốn." }
          ]},
          { title: "Hạng và độc lập tuyến tính", steps: [
            { html: R`<div class="big">$a_1,\dots,a_m$ ĐLTT $\iff\operatorname{rank}(a_1,\dots,a_m)=m$</div><div class="box ex">$(1,2),(2,4),(3,6)$: hạng $1\lt3$ ⇒ PTTT; một cơ sở của $L$ là $(1,2)$.</div>`, say: "Hạng còn cho ta cách kiểm tra độc lập tuyến tính nhanh nhất: hệ m vectơ độc lập khi và chỉ khi hạng bằng m. Ví dụ ba vectơ một, hai; hai, bốn; ba, sáu đều cùng phương, hạng bằng một, nhỏ hơn ba, nên phụ thuộc; không gian sinh là đường thẳng có cơ sở một, hai." },
            { html: R`<div class="box warn"><span class="lbl">Bẫy</span>Các dòng khác 0 sau khi khử là cơ sở của $L$, nhưng <b>không</b> phải là các vector gốc.</div>`, say: "Bẫy cần nhớ: các dòng khác không sau khi khử Gauss là một cơ sở của không gian sinh, nhưng chúng thường không phải là các vectơ ban đầu. Nếu đề yêu cầu chọn cơ sở trong chính hệ đã cho, hãy xếp các vectơ thành cột." }
          ]},
          { title: "Bài 17", steps: [
            { html: R`<div class="box ex"><span class="lbl">Bài 17</span>$e_1=(1,0,2,1)$, $e_2=(1,2,1,0)$, $e_3=(3,2,5,2)$, $e_4=(6,6,9,2)$.<br>$\operatorname{rank}\{e_1,e_2\}=2$, $\operatorname{rank}\{e_1,e_2,e_3\}=2$ ($e_3=2e_1+e_2$), $\operatorname{rank}\{e_2,e_3,e_4\}=3$.</div>`, say: "Bài mười bảy: hạng của e một, e hai bằng hai. Thêm e ba thì hạng vẫn bằng hai, vì e ba bằng hai e một cộng e hai. Còn hệ e hai, e ba, e bốn có hạng ba. Do đó L của e một, e hai, e ba bằng L của e một, e hai, có số chiều hai." },
            { html: R`<div class="callout">🧠 Tóm tắt: <b>dòng</b> để tính hạng & cơ sở của $L$; <b>cột</b> để giải hệ, chọn vector gốc, tìm hệ thức.</div>`, say: "Tóm tắt: xếp dòng để tính hạng và cơ sở của không gian sinh; xếp cột khi cần giải hệ, chọn ra các vectơ gốc, hoặc tìm hệ thức liên hệ." }
          ]}
        ]
      },
      {
        id: "v5", title: "Tổng – Tích – Thương trong 6 phút", icon: "➕",
        scenes: [
          { title: "Tổng và tổng trực tiếp", steps: [
            { html: R`<div class="big">$V_1+V_2=L(V_1\cup V_2)$, $\quad V_1\oplus V_2:\ V_1\cap V_2=\{O\}$</div>`, say: "Tổng của hai không gian con là tập mọi tổng x một cộng x hai, cũng là không gian sinh bởi hợp của chúng. Tổng gọi là trực tiếp khi giao chỉ gồm vectơ không, và khi đó mỗi vectơ của tổng có duy nhất một cách phân tích." },
            { html: R`<div class="box thm"><span class="lbl">Công thức số chiều</span>$\dim(V_1+V_2)=\dim V_1+\dim V_2-\dim(V_1\cap V_2)$</div><div class="box ex">Hai mặt phẳng qua gốc khác nhau trong $\mathbb R^3$: $3=2+2-1$ — giao là một đường thẳng.</div>`, say: "Công thức số chiều giống công thức đếm phần tử của hợp hai tập hợp: số chiều tổng bằng tổng hai số chiều trừ số chiều phần giao. Ví dụ hai mặt phẳng qua gốc khác nhau trong không gian: tổng là cả không gian ba chiều, nên giao có số chiều hai cộng hai trừ ba bằng một, đó là một đường thẳng." }
          ]},
          { title: "Một ví dụ tính số chiều", steps: [
            { html: R`<div class="box ex"><span class="lbl">Ví dụ</span>$U=L\big((1,0,1,0),(0,1,0,1)\big)$, $W=L\big((1,1,0,0),(0,0,1,1)\big)$. Hạng 4 vector $=3$ ⇒ $\dim(U+W)=3$ ⇒ $\dim(U\cap W)=2+2-3=1$; $U\cap W=L\big((1,1,1,1)\big)$.</div>`, say: "Một ví dụ tính toán. U và W mỗi không gian sinh bởi hai vectơ không tỉ lệ, nên đều có số chiều hai. Gộp bốn vectơ, khử Gauss được hạng ba, nên tổng có số chiều ba. Theo công thức, giao có số chiều hai cộng hai trừ ba bằng một. Thật vậy, tổng hai vectơ sinh của U bằng một, một, một, một, cũng bằng tổng hai vectơ sinh của W. Giao khác không nên tổng không trực tiếp." }
          ]},
          { title: "Phần bù, tích, thương", steps: [
            { html: R`<div class="box def"><span class="lbl">Phần bù</span>$V=V_1\oplus V_2$; $\operatorname{codim}V_1=\dim V-\dim V_1$.</div><div class="box def"><span class="lbl">Tích</span>$\dim(V_1\times V_2)=\dim V_1+\dim V_2$.</div><div class="box def"><span class="lbl">Thương</span>$[x]=x+W$, $\dim V/W=\dim V-\dim W$.</div>`, say: "Mọi không gian con đều có phần bù đại số, nhưng phần bù không duy nhất; số chiều của nó gọi là số đối chiều. Tích hai không gian có số chiều bằng tổng hai số chiều. Không gian thương V trên W gồm các lớp x cộng W, có số chiều bằng số chiều V trừ số chiều W." },
            { html: R`<div class="callout">🧠 Tóm tắt: tổng ⇒ trừ phần giao; tích ⇒ cộng số chiều; thương ⇒ trừ số chiều.</div>`, say: "Tóm tắt: với tổng, nhớ trừ phần giao; với tích, cộng số chiều; với thương, lấy hiệu số chiều. Chúc em học tốt chương ba!" }
          ]}
        ]
      }
    ],

    /* ---------- FLASHCARD ---------- */
    flashcards: [
      { f: R`Không gian vector trên $K$ là gì?`, b: R`Tập $V\neq\varnothing$ với phép cộng $V\times V\to V$ và nhân số $K\times V\to V$ thỏa 8 tiên đề (V1)–(V8).` },
      { f: R`Bốn tiên đề của phép cộng`, b: R`(V1) giao hoán; (V2) kết hợp; (V3) có vector không $O$; (V4) mỗi $x$ có vector đối $-x$.` },
      { f: R`Bốn tiên đề của phép nhân số`, b: R`(V5) $(\alpha+\beta)x=\alpha x+\beta x$; (V6) $\alpha(x+y)=\alpha x+\alpha y$; (V7) $\alpha(\beta x)=(\alpha\beta)x$; (V8) $1x=x$.` },
      { f: R`$0x=?$, $\alpha O=?$, $(-1)x=?$`, b: R`$0x=O$, $\alpha O=O$, $(-1)x=-x$ (Mệnh đề mục 1.1).` },
      { f: R`Tiêu chuẩn không gian con`, b: R`$W\neq\varnothing$ và $\alpha x+\beta y\in W$ với mọi $x,y\in W$, $\alpha,\beta\in K$.` },
      { f: R`Không gian con của $\mathbb R^3$ hình học`, b: R`$\{O\}$, đường thẳng qua gốc, mặt phẳng qua gốc, $\mathbb R^3$.` },
      { f: R`Giao / hợp hai không gian con`, b: R`Giao luôn là không gian con; hợp nói chung <b>không</b>.` },
      { f: R`$L(e_1,\dots,e_n)$`, b: R`$\{x_1e_1+\cdots+x_ne_n:x_i\in K\}$ — không gian con bé nhất chứa $e_1,\dots,e_n$.` },
      { f: R`Hệ sinh của $V$`, b: R`Tập $A$ với $L(A)=V$: mọi vector của $V$ là tổ hợp tuyến tính của các vector thuộc $A$.` },
      { f: R`Không gian hữu hạn chiều`, b: R`Có một hệ sinh gồm hữu hạn vector. Ví dụ vô hạn chiều: $K[X]$, $F[a,b]$.` },
      { f: R`Định nghĩa ĐLTT`, b: R`$x_1e_1+\cdots+x_ne_n=O\Rightarrow x_1=\cdots=x_n=0$.` },
      { f: R`PTTT tương đương với?`, b: R`Có một vector là tổ hợp tuyến tính của các vector còn lại.` },
      { f: R`Hệ chứa vector $O$ thì?`, b: R`Luôn PTTT ($1\cdot O=O$ với hệ số $1\neq0$).` },
      { f: R`ĐLTT trong $K^n$ kiểm tra thế nào?`, b: R`Hệ thuần nhất $\sum x_ia_i=O$ chỉ có nghiệm 0 ⇔ hạng ma trận các vector = số vector.` },
      { f: R`Cơ sở`, b: R`(B1) hệ sinh + (B2) ĐLTT.` },
      { f: R`$\dim K^n$, $\dim Mat_K(m,n)$, $\dim K_n[X]$`, b: R`$n$; $mn$; $n+1$.` },
      { f: R`$\dim_{\mathbb R}\mathbb C$ và $\dim_{\mathbb C}\mathbb C$`, b: R`$2$ (cơ sở $1,i$) và $1$.` },
      { f: R`Mệnh đề 2.4: hệ $>n$ vector, hệ $n$ vector ĐLTT`, b: R`$>n$ vector ⇒ PTTT; $n$ vector ĐLTT ⇒ cơ sở.` },
      { f: R`Mệnh đề 2.4 (iv), (v)`, b: R`Hệ ĐLTT $\lt n$ vector bổ sung được thành cơ sở; $W\subset V$ ⇒ $\dim W\le\dim V$, “=” ⇔ $W=V$.` },
      { f: R`Bổ đề thay thế`, b: R`$\{e_1,\dots,e_n\}$ cơ sở, $f_1,\dots,f_m$ ĐLTT ⇒ $m\le n$.` },
      { f: R`Tọa độ $x_{\mathcal B}$`, b: R`Bộ $(x_1,\dots,x_n)$ duy nhất với $x=x_1e_1+\cdots+x_ne_n$ ($\mathcal B$ sắp thứ tự).` },
      { f: R`Sơ đồ tìm tọa độ trong $K^n$`, b: R`$(e_1\cdots e_n\mid x)\to(I_n\mid x_{\mathcal B})$ bằng Gauss–Jordan.` },
      { f: R`$(e_1,\dots,e_n)$ là cơ sở của $K^n$ ⇔`, b: R`$\operatorname{rank}(e_1\cdots e_n)=n$ ⇔ ma trận $(e_1\cdots e_n)$ khả nghịch ⇔ $x_1e_1+\cdots+x_ne_n=b$ có nghiệm duy nhất với mọi $b$.` },
      { f: R`Hạng của hệ vector`, b: R`$\operatorname{rank}(a_1,\dots,a_m)=\dim L(a_1,\dots,a_m)$ = số vector ĐLTT cực đại.` },
      { f: R`Sơ đồ tính hạng hệ vector`, b: R`Mỗi vector một dòng → Gauss → số dòng khác 0; các dòng khác 0 là cơ sở của $L$.` },
      { f: R`Tổng $V_1+V_2$`, b: R`$\{x_1+x_2\}=L(V_1\cup V_2)$.` },
      { f: R`Tổng trực tiếp $V_1\oplus V_2$`, b: R`$V_1\cap V_2=\{O\}$ ⇔ mỗi $x$ có duy nhất cách viết $x_1+x_2$.` },
      { f: R`Công thức số chiều của tổng`, b: R`$\dim(V_1+V_2)=\dim V_1+\dim V_2-\dim(V_1\cap V_2)$.` },
      { f: R`Phần bù đại số, $\operatorname{codim}$`, b: R`$V=V_1\oplus V_2$; $\operatorname{codim}V_1=\dim V-\dim V_1$ (phần bù không duy nhất).` },
      { f: R`$\dim(V_1\times\cdots\times V_s)$`, b: R`$\dim V_1+\cdots+\dim V_s$.` },
      { f: R`Không gian thương $V/W$`, b: R`Các lớp $[x]=x+W$, $[x]=[y]\iff x-y\in W$; $\dim V/W=\dim V-\dim W$.` },
      { f: R`Đa thức triệt tiêu $A\in Mat_K(n)$`, b: R`Có $P\neq0$, $\deg P\le n^2$, $P(A)=0$; nếu $a_0\neq0$: $A^{-1}=-\frac1{a_0}(a_1I+\cdots+a_kA^{k-1})$.` }
    ],

    /* ---------- GHÉP CẶP ---------- */
    match: [
      [R`$\dim\mathbb R^5$`, R`$5$`],
      [R`$\dim Mat_K(2,3)$`, R`$6$`],
      [R`$\dim\mathbb R_3[X]$`, R`$4$`],
      [R`$\dim_{\mathbb R}\mathbb C$`, R`$2$`],
      [R`$\{x\in\mathbb R^3:x_1+x_2+x_3=1\}$`, R`không chứa $O$`],
      [R`$\{x\in\mathbb R^2:x_1x_2=0\}$`, R`không đóng với phép cộng`],
      [R`3 vector đồng phẳng`, R`phụ thuộc tuyến tính`],
      [R`4 vector trong $\mathbb R^3$`, R`luôn PTTT`],
      [R`$n$ vector ĐLTT trong không gian $n$ chiều`, R`là một cơ sở`],
      [R`$\operatorname{rank}\{(1,2),(2,4)\}$`, R`$1$`],
      [R`$V_1\cap V_2=\{O\}$`, R`tổng trực tiếp`],
      [R`$\dim V/W$`, R`$\dim V-\dim W$`],
      [R`Tọa độ của $1+X+X^2$ theo $(1,X,X^2,X^3)$`, R`$(1,1,1,0)$`],
      [R`$\dim(V_1\times V_2)$`, R`$\dim V_1+\dim V_2$`]
    ]
  };
})();
