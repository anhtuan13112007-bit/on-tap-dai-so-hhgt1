/* =========================================================
   CHƯƠNG 4 — VIDEO BÀI GIẢNG 3: KHÔNG GIAN ĐỐI NGẪU (mục 3.1 – 3.4)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[4];
  C.videos.push({
    id: "bg3", title: "3. Không gian đối ngẫu", icon: "🪪",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Những “cái máy đo” tuyến tính", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>3. Không gian đối ngẫu</h3><div class="box ex"><span class="lbl">Đời sống</span>Giỏ hàng $x=(x_1,x_2,x_3)$ (kg gạo, kg thịt, lít dầu), bảng giá $(20,\ 150,\ 40)$ nghìn đồng/đơn vị ⇒ tiền phải trả $\varphi(x)=20x_1+150x_2+40x_3$.</div><div class="callout">$\varphi$ biến <b>vector</b> thành <b>một số</b>, và $\varphi(x+y)=\varphi(x)+\varphi(y)$, $\varphi(\alpha x)=\alpha\varphi(x)$.</div>`,
            say: "Chào em, chào mừng em đến với video cuối của chương bốn: không gian đối ngẫu. Thầy bắt đầu bằng một ví dụ đời sống. Một giỏ hàng gồm x một ki lô gam gạo, x hai ki lô gam thịt, x ba lít dầu. Bảng giá là hai mươi, một trăm năm mươi, bốn mươi nghìn đồng mỗi đơn vị. Số tiền phải trả là hai mươi x một cộng một trăm năm mươi x hai cộng bốn mươi x ba. Đây là một ánh xạ biến một vectơ thành một con số, và nó tuyến tính: mua hai giỏ thì trả tiền gấp đôi, gộp hai giỏ thì cộng hai hóa đơn." },
          { html: R`<div class="callout">💡 Mỗi bảng giá là một <b>phiếm hàm tuyến tính</b>. Tập mọi bảng giá cũng là một không gian vector — <b>không gian đối ngẫu</b> $V^*$.</div><div class="chips"><span class="chip c1">3.1 Định nghĩa</span><span class="chip c2">3.2 Cơ sở đối ngẫu</span><span class="chip c3">3.3 Ánh xạ liên hợp</span><span class="chip c4">3.4 Ma trận chuyển vị</span></div>`,
            say: "Mỗi bảng giá như vậy gọi là một phiếm hàm tuyến tính. Điều thú vị là ta cũng cộng được hai bảng giá, nhân được một bảng giá với một số, ví dụ khi giảm giá mười phần trăm. Vậy tập mọi bảng giá cũng là một không gian vectơ, gọi là không gian đối ngẫu. Video gồm bốn mục nhỏ: ba chấm một định nghĩa; ba chấm hai cơ sở đối ngẫu; ba chấm ba ánh xạ liên hợp; ba chấm bốn ma trận của ánh xạ liên hợp là ma trận chuyển vị." }
        ]}
      ]},

      /* ================= 3.1 ================= */
      { sec: "3.1", title: "Không gian đối ngẫu, phiếm hàm tuyến tính", scenes: [
        { title: "Tích vô hướng với một vector cố định", kind: "hook", steps: [
          { html: R`<h3>Ví dụ: “chiếu” lên một hướng cố định</h3><div class="box ex">Cố định $\vec a=(2;-1;3)$. Ánh xạ $\varphi(\vec x)=\vec a\cdot\vec x=2x-y+3z$ biến mỗi vector thành một số. $\varphi(\vec x+\vec y)=\vec a\cdot\vec x+\vec a\cdot\vec y$ ✔, $\varphi(k\vec x)=k\,\vec a\cdot\vec x$ ✔.</div>`,
            say: "Ví dụ mở đầu từ lớp mười và chương một. Cố định vectơ a bằng hai, trừ một, ba. Ánh xạ phi biến mỗi vectơ x thành tích vô hướng a chấm x, bằng hai x trừ y cộng ba z. Nhờ tính chất phân phối của tích vô hướng, phi của tổng bằng tổng các phi, phi của k x bằng k nhân phi của x. Vậy phi là một ánh xạ tuyến tính từ R ba vào R. Mỗi vectơ cố định a cho một phiếm hàm tuyến tính như vậy." }
        ]},
        { title: "Gợi nhớ: L_K(V,V') là không gian vector", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 1.1, 2.3</span>Phiếm hàm tuyến tính = ánh xạ tuyến tính $V\to K$. $L_K(V,V')$ là không gian vector với $(f+g)(x)=f(x)+g(x)$, $(\alpha f)(x)=\alpha f(x)$; $\dim L_K(V,V')=\dim V\cdot\dim V'$.</div>`,
            say: "Gợi nhớ. Ở mục một chấm một em đã biết: ánh xạ tuyến tính vào chính trường K gọi là phiếm hàm tuyến tính. Ở mục hai chấm ba: tập các ánh xạ tuyến tính từ V vào V phẩy là một không gian vectơ, với phép cộng và nhân số định nghĩa theo từng điểm, và có số chiều bằng tích hai số chiều. Áp dụng với V phẩy bằng K có số chiều một, ta đoán được ngay số chiều của không gian đối ngẫu." }
        ]},
        { title: "Định nghĩa 3.1", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.1 Định nghĩa</span>$$V^*=L_K(V,K)$$ gọi là <b>không gian đối ngẫu</b> của $V$. Mỗi $\varphi\in V^*$ là một <b>phiếm hàm tuyến tính</b> (dạng tuyến tính).</div><div class="box ex"><span class="lbl">Ví dụ (giáo trình)</span>a) Phép chiếu $pr_i=e_i^*:K^n\to K$, $pr_i(x_1,\dots,x_n)=x_i$.<br>b) Hàm Dirac $\delta:F(\mathbb R)\to\mathbb R$, $\delta(f)=f(0)$.</div>`,
            say: "Định nghĩa ba chấm một. Không gian đối ngẫu của V, ký hiệu V sao, là không gian L K của V, K gồm mọi ánh xạ tuyến tính từ V vào K. Mỗi phần tử của nó là một phiếm hàm tuyến tính. Ví dụ a: phép chiếu lấy tọa độ thứ i, biến x một đến x n thành x i. Ví dụ b: hàm Dirac, biến mỗi hàm số f thành giá trị f của không. Hàm Dirac tuyến tính vì giá trị tại không của f cộng g bằng f của không cộng g của không." },
          { html: R`<div class="box ex"><span class="lbl">Thêm ví dụ</span>Trên $K^n$: mọi $\varphi\in(K^n)^*$ có dạng $\varphi(x)=a_1x_1+\cdots+a_nx_n$ (một <b>dòng</b> $1\times n$). Trên $C[a,b]$: $\varphi(f)=\int_a^bf(x)dx$. Trên $Mat_K(n)$: vết $\operatorname{tr}A=a_{11}+\cdots+a_{nn}$.</div>`,
            say: "Thêm vài ví dụ. Trên K mũ n, theo mục hai chấm hai, mọi phiếm hàm tuyến tính là nhân với một ma trận một dòng n cột, tức có dạng a một x một cộng đến a n x n, giống hệt bảng giá. Trên không gian hàm liên tục, tích phân từ a đến b là một phiếm hàm tuyến tính. Trên ma trận vuông, vết, tức tổng các phần tử trên đường chéo chính, cũng là phiếm hàm tuyến tính." }
        ]},
        { title: "Tóm tắt 3.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>$V^*=L_K(V,K)$: các ánh xạ tuyến tính vào <b>số</b>.</li><li>Trên $K^n$: $\varphi(x)=a_1x_1+\cdots+a_nx_n$ — “một dòng”.</li><li>Ví dụ: chiếu tọa độ, Dirac, tích phân, vết.</li></ul></div>`,
            say: "Tóm tắt mục ba chấm một. Không gian đối ngẫu gồm các ánh xạ tuyến tính biến vectơ thành số. Trên K mũ n, mỗi phiếm hàm là một biểu thức bậc nhất thuần nhất, tương ứng một ma trận dòng. Các ví dụ cần nhớ: phép chiếu lấy tọa độ, hàm Dirac, tích phân và vết." }
        ]},
        { title: "Luyện tập dạng 1, 14", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Luyện tập</span>Ánh xạ nào thuộc $V^*$?<br>a) $\varphi:\mathbb R_n[X]\to\mathbb R$, $\varphi(P)=P(1)$.<br>b) $\psi:\mathbb R^2\to\mathbb R$, $\psi(x,y)=x+y+1$.<br>c) $\tau:Mat_{\mathbb R}(2)\to\mathbb R$, $\tau(A)=\det A$.<br>d) $I:C[0,1]\to\mathbb R$, $I(f)=\int_0^1xf(x)\,dx$.</div>`,
            say: "Luyện tập. Trong bốn ánh xạ sau, ánh xạ nào là phiếm hàm tuyến tính? a: P biến thành P của một, trên đa thức. b: x cộng y cộng một trên R hai. c: định thức trên ma trận vuông cấp hai. d: tích phân từ không đến một của x nhân f của x. Em hãy dừng lại kiểm tra từng câu.", wait: 50 },
          { html: R`<div class="step"><b class="n">a)</b><span>✔ $(\alpha P+\beta Q)(1)=\alpha P(1)+\beta Q(1)$.</span></div><div class="step"><b class="n">b)</b><span>✘ $\psi(0,0)=1\neq0$.</span></div><div class="step"><b class="n">c)</b><span>✘ $\det(2I)=4\neq2\det I=2$.</span></div><div class="step"><b class="n">d)</b><span>✔ tích phân tuyến tính: $\int_0^1x(\alpha f+\beta g)=\alpha\int_0^1xf+\beta\int_0^1xg$.</span></div>`,
            say: "Lời giải. Câu a đúng: giá trị tại một của tổ hợp bằng tổ hợp các giá trị, giống hàm Dirac. Câu b sai: psi của không, không bằng một, khác không. Câu c sai: định thức của hai I bằng bốn nhưng hai lần định thức của I bằng hai; định thức không tuyến tính, em sẽ học kỹ ở chương năm. Câu d đúng: tích phân có tính tuyến tính, nhân với hàm x cố định không làm hỏng điều đó." }
        ]}
      ]},

      /* ================= 3.2 ================= */
      { sec: "3.2", title: "Cơ sở đối ngẫu", scenes: [
        { title: "Máy đọc tọa độ", kind: "hook", steps: [
          { html: R`<h3>Ví dụ: đọc tọa độ theo một cơ sở</h3><div class="box ex">Cơ sở $e_1=(1,1)$, $e_2=(1,2)$ của $\mathbb R^2$. Vector $x=(3,5)=1\cdot e_1+2\cdot e_2$. Cần hai “cái máy”: máy thứ nhất đọc ra số $1$, máy thứ hai đọc ra số $2$ — với <b>mọi</b> $x$.</div>`,
            say: "Ví dụ mở đầu. Trong R hai lấy cơ sở e một bằng một, một và e hai bằng một, hai. Vectơ x bằng ba, năm viết được là một nhân e một cộng hai nhân e hai, nên tọa độ của x là một, hai. Bây giờ thầy muốn chế tạo hai cái máy: đưa bất kỳ vectơ x nào vào, máy thứ nhất trả ra tọa độ thứ nhất, máy thứ hai trả ra tọa độ thứ hai. Hai cái máy đó là gì? Chúng có tuyến tính không? Mục ba chấm hai trả lời." }
        ]},
        { title: "Gợi nhớ: delta Kronecker, ma trận nghịch đảo", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương II</span>$\delta_{ij}=1$ nếu $i=j$, $=0$ nếu $i\neq j$ — các phần tử của $I$. $QP=I$ nghĩa là (dòng $i$ của $Q$)·(cột $j$ của $P$) $=\delta_{ij}$; với $P$ vuông khả nghịch thì $Q=P^{-1}$.</div>`,
            say: "Gợi nhớ chương hai. Ký hiệu delta Kronecker, delta i j, bằng một nếu i bằng j và bằng không nếu i khác j; đó chính là các phần tử của ma trận đơn vị. Đẳng thức Q nhân P bằng I có nghĩa là dòng thứ i của Q nhân với cột thứ j của P bằng delta i j. Nếu P vuông và khả nghịch thì Q chính là P nghịch đảo. Ta sẽ dùng nhận xét này để tính cơ sở đối ngẫu." }
        ]},
        { title: "Định lý 3.2", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.2 Cơ sở đối ngẫu</span>$\mathcal B=(e_1,\dots,e_n)$ cơ sở của $V$. Định nghĩa $e_i^*\in V^*$ bởi $e_i^*(e_j)=\delta_{ij}$. Khi đó $\mathcal B^*=(e_1^*,\dots,e_n^*)$ là <b>cơ sở</b> của $V^*$ — <b>cơ sở đối ngẫu</b> của $\mathcal B$, và $$\varphi=\varphi(e_1)e_1^*+\cdots+\varphi(e_n)e_n^*.$$ <b>Nhận xét:</b> $\dim V^*=\dim V$.</div>`,
            say: "Định lý ba chấm hai. Cho B gồm e một đến e n là một cơ sở của V. Với mỗi i, định nghĩa phiếm hàm e i sao bằng cách cho giá trị trên cơ sở: e i sao của e j bằng delta i j. Theo mục hai chấm một, phiếm hàm này tồn tại duy nhất. Khi đó các e i sao lập thành một cơ sở của V sao, gọi là cơ sở đối ngẫu của B. Hơn nữa mọi phiếm hàm phi viết được là phi của e một nhân e một sao cộng đến phi của e n nhân e n sao. Hệ quả: V sao có cùng số chiều với V." },
          { html: R`<div class="box"><span class="lbl">Ý nghĩa</span>$x=\sum x_je_j$ ⇒ $e_i^*(x)=\sum_jx_j\delta_{ij}=x_i$: <b>$e_i^*$ đọc tọa độ thứ $i$</b> theo cơ sở $\mathcal B$.</div><div class="box ex"><span class="lbl">Cách tính trong $K^n$</span>$P$ có <b>cột</b> $e_1,\dots,e_n$ ⇒ $e_i^*$ = <b>dòng $i$ của $P^{-1}$</b>.<br>$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $P^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$ ⇒ $e_1^*(x,y)=2x-y$, $e_2^*(x,y)=-x+y$.</div>`,
            say: "Ý nghĩa: nếu x bằng tổng x j e j, thì e i sao của x bằng tổng x j nhân delta i j, chỉ còn x i. Vậy e i sao chính là cái máy đọc tọa độ thứ i theo cơ sở B, đúng thứ ta cần ở ví dụ mở đầu. Cách tính trong K mũ n: lập ma trận P có các cột là các vectơ cơ sở. Điều kiện e i sao của e j bằng delta i j nghĩa là ma trận các dòng e i sao nhân P bằng I, nên các e i sao là các dòng của P nghịch đảo. Với ví dụ đầu video: P nghịch đảo bằng hai, trừ một, trừ một, một. Vậy e một sao bằng hai x trừ y, e hai sao bằng trừ x cộng y. Thử với ba, năm: sáu trừ năm bằng một, trừ ba cộng năm bằng hai. Đúng tọa độ một, hai." }
        ]},
        { title: "Chứng minh", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Giáo trình tr. 62–63</span><b>Sinh:</b> với $f\in V^*$, $x=\sum x_ie_i$: $$f(x)=\sum x_if(e_i)=\sum f(e_i)\,e_i^*(x)\ \Rightarrow\ f=\sum f(e_i)e_i^*.$$ <b>Duy nhất / ĐLTT:</b> $f$ xác định duy nhất bởi các giá trị $f(e_1),\dots,f(e_n)$ (mục 2.1); cụ thể nếu $\sum c_ie_i^*=0$ thì áp vào $e_j$: $c_j=0$. $\square$</div>`,
            say: "Chứng minh. Hệ sinh: lấy f bất kỳ trong V sao và x bằng tổng x i e i. Do f tuyến tính, f của x bằng tổng x i f của e i. Mà x i chính là e i sao của x, nên f của x bằng tổng f của e i nhân e i sao của x, với mọi x. Hai ánh xạ bằng nhau tại mọi điểm, vậy f bằng tổng f của e i nhân e i sao. Độc lập tuyến tính: giả sử tổng c i e i sao bằng phiếm hàm không. Áp hai vế vào vectơ e j: vế trái bằng tổng c i delta i j bằng c j, vế phải bằng không. Vậy mọi c j bằng không." }
        ]},
        { title: "Tóm tắt 3.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>$e_i^*(e_j)=\delta_{ij}$; $e_i^*(x)$ = tọa độ thứ $i$.</li><li>$\varphi=\sum\varphi(e_i)e_i^*$; $\dim V^*=\dim V$.</li><li>Trong $K^n$: $e_i^*$ = dòng $i$ của $P^{-1}$.</li></ul></div>`,
            say: "Tóm tắt mục ba chấm hai. Cơ sở đối ngẫu được định nghĩa bởi e i sao của e j bằng delta i j, và e i sao đọc tọa độ thứ i. Mọi phiếm hàm phi bằng tổng phi của e i nhân e i sao, nên tọa độ của phi trong cơ sở đối ngẫu là các giá trị phi của e i. Không gian đối ngẫu có cùng số chiều với V. Trong K mũ n, cơ sở đối ngẫu là các dòng của P nghịch đảo." }
        ]},
        { title: "Luyện tập dạng 14", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Dạng 14</span>Cơ sở $e_1=(1,1)$, $e_2=(1,2)$. Viết $\varphi(x,y)=3x+5y$ theo $e_1^*,e_2^*$.</div>`,
            say: "Luyện tập dạng mười bốn. Với cơ sở e một bằng một, một, e hai bằng một, hai, hãy viết phiếm hàm phi của x, y bằng ba x cộng năm y theo cơ sở đối ngẫu e một sao, e hai sao. Gợi ý: dùng công thức phi bằng phi của e một nhân e một sao cộng phi của e hai nhân e hai sao.", wait: 40 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\varphi(e_1)=3+5=8$, $\varphi(e_2)=3+10=13$.</span></div><div class="step"><b class="n">B2</b><span>$\varphi=8e_1^*+13e_2^*$. Thử: $8(2x-y)+13(-x+y)=3x+5y$ ✔.</span></div>`,
            say: "Lời giải. Phi của e một bằng ba cộng năm bằng tám; phi của e hai bằng ba cộng mười bằng mười ba. Vậy phi bằng tám e một sao cộng mười ba e hai sao. Thử lại: tám nhân hai x trừ y cộng mười ba nhân trừ x cộng y bằng mười sáu x trừ tám y trừ mười ba x cộng mười ba y, bằng ba x cộng năm y. Đúng." },
          { html: R`<div class="box q"><span class="lbl">Bài 2</span>Tìm cơ sở đối ngẫu của $e_1=(1,0,1)$, $e_2=(0,1,1)$, $e_3=(1,1,0)$ trong $\mathbb R^3$.</div>`,
            say: "Bài thứ hai, khó hơn một chút. Tìm cơ sở đối ngẫu của ba vectơ một, không, một; không, một, một; một, một, không trong R ba. Em lập ma trận P có ba cột này, rồi tìm P nghịch đảo bằng Gauss Jordan.", wait: 70 },
          { html: R`<div class="step"><b class="n">B1</b><span>$P=\begin{pmatrix}1&0&1\\0&1&1\\1&1&0\end{pmatrix}$; Gauss–Jordan $(P\mid I_3)\to(I_3\mid P^{-1})$ (hoặc dùng công cụ “Cơ sở đối ngẫu” trong Phòng thí nghiệm).</span></div><div class="ans-line">$P^{-1}=\frac12\begin{pmatrix}1&-1&1\\-1&1&1\\1&1&-1\end{pmatrix}$</div><div class="step"><b class="n">✔</b><span>$e_1^*=\frac{x-y+z}2$, $e_2^*=\frac{-x+y+z}2$, $e_3^*=\frac{x+y-z}2$.</span></div>`,
            say: "Lời giải. Ma trận P đối xứng, có các cột là ba vectơ đã cho. Ghép với ma trận đơn vị rồi khử Gauss Jordan: lấy dòng ba trừ dòng một, rồi dòng ba trừ dòng hai, ta được phần tử trụ thứ ba bằng trừ hai; chia cho trừ hai và khử ngược lên trên. Em có thể kiểm tra bằng công cụ cơ sở đối ngẫu trong phòng thí nghiệm. Kết quả P nghịch đảo bằng một phần hai nhân ma trận một, trừ một, một; trừ một, một, một; một, một, trừ một. Ba dòng cho ba phiếm hàm: e một sao bằng x trừ y cộng z chia hai; e hai sao bằng trừ x cộng y cộng z chia hai; e ba sao bằng x cộng y trừ z chia hai. Thử: e một sao của e một bằng một trừ không cộng một chia hai bằng một; e một sao của e hai bằng không trừ một cộng một chia hai bằng không. Đúng." }
        ]}
      ]},

      /* ================= 3.3 ================= */
      { sec: "3.3", title: "Ánh xạ liên hợp", scenes: [
        { title: "Đổi đơn vị tiền tệ của giỏ hàng", kind: "hook", steps: [
          { html: R`<h3>Ví dụ: công thức pha chế và bảng giá</h3><div class="box ex">Mỗi phần bánh cần $f(s)=(2s,\ s)$: $s$ phần bánh dùng $2s$ kg bột, $s$ kg đường. Bảng giá nguyên liệu $u(a,b)=10a+20b$. Giá vốn của $s$ phần bánh: $u(f(s))=40s$ — một bảng giá mới cho <b>bánh</b>.</div><div class="callout">$f$: bánh → nguyên liệu. Bảng giá đi <b>ngược</b>: giá nguyên liệu → giá bánh.</div>`,
            say: "Ví dụ mở đầu. Một tiệm bánh: mỗi phần bánh cần hai ki lô gam bột và một ki lô gam đường. Ánh xạ f biến số phần bánh s thành lượng nguyên liệu hai s, s. Bảng giá nguyên liệu là u của a, b bằng mười a cộng hai mươi b nghìn đồng. Giá vốn của s phần bánh là u của f của s bằng hai mươi s cộng hai mươi s bằng bốn mươi s. Như vậy từ bảng giá nguyên liệu, ta tạo ra một bảng giá cho bánh: u hợp f. Chú ý chiều: f đi từ bánh sang nguyên liệu, nhưng bảng giá đi ngược lại, từ nguyên liệu về bánh." }
        ]},
        { title: "Gợi nhớ: hợp hai ánh xạ tuyến tính", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.3</span>Hợp hai ánh xạ tuyến tính là tuyến tính. $f:V\to V'$, $u:V'\to K$ ⇒ $u\circ f:V\to K$ thuộc $V^*$. Chuyển vị: $\,{}^t(AB)={}^tB\,{}^tA$ (đảo thứ tự).</div>`,
            say: "Gợi nhớ mục hai chấm ba: hợp của hai ánh xạ tuyến tính là ánh xạ tuyến tính. Nếu f đi từ V vào V phẩy và u là phiếm hàm trên V phẩy, thì u hợp f đi từ V vào K, là một phiếm hàm trên V. Gợi nhớ chương hai: chuyển vị của tích bằng tích các chuyển vị theo thứ tự ngược lại. Lát nữa em sẽ thấy hai điều này liên quan mật thiết." }
        ]},
        { title: "Định nghĩa 3.3", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.3 Định nghĩa</span>$f\in L_K(V,V')$. <b>Ánh xạ liên hợp</b> với $f$: $$\,{}^tf:V'^*\to V^*,\qquad {}^tf(u)=u\circ f.$$</div><div class="box thm"><span class="lbl">Tính chất</span>(i) $\,{}^t(f+g)={}^tf+{}^tg$ (ii) $\,{}^t(\alpha f)=\alpha\,{}^tf$ (iii) $\,{}^t(h\circ f)={}^tf\circ{}^th$ (iv) $\,{}^t(f^{-1})=({}^tf)^{-1}$.</div>`,
            say: "Định nghĩa ba chấm ba. Cho f là ánh xạ tuyến tính từ V vào V phẩy. Ánh xạ liên hợp với f, ký hiệu t f, đi từ đối ngẫu của V phẩy về đối ngẫu của V, biến mỗi phiếm hàm u thành u hợp f. Tính chất: liên hợp của tổng bằng tổng các liên hợp; liên hợp của alpha f bằng alpha nhân liên hợp của f; liên hợp của h hợp f bằng liên hợp f hợp liên hợp h, đảo thứ tự; và liên hợp của f ngược bằng nghịch đảo của liên hợp f." },
          { html: R`<div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 63)</span>Tính chất (i) in “$\,{}^t(f+g)={}^tf+6\,{}^tg$”; số 6 là lỗi in. Đúng: $\,{}^t(f+g)={}^tf+{}^tg$, vì $u\circ(f+g)=u\circ f+u\circ g$ (do $u$ tuyến tính).</div>`,
            say: "Lưu ý về giáo trình. Tính chất i in là liên hợp của f cộng g bằng liên hợp f cộng sáu lần liên hợp g. Con số sáu là lỗi in. Đúng ra liên hợp của tổng bằng tổng hai liên hợp, vì u hợp f cộng g, áp vào x, bằng u của f của x cộng g của x, bằng u của f của x cộng u của g của x, do u tuyến tính." },
          { html: R`<div class="box ex"><span class="lbl">Vì sao (iii) đảo thứ tự?</span>$\,{}^t(h\circ f)(u)=u\circ h\circ f=(u\circ h)\circ f={}^tf(u\circ h)={}^tf\big({}^th(u)\big)$.</div>`,
            say: "Vì sao tính chất ba đảo thứ tự? Áp liên hợp của h hợp f vào u: được u hợp h hợp f. Nhóm lại thành u hợp h, rồi hợp f. Mà u hợp h chính là liên hợp h của u, và hợp thêm f là áp liên hợp f. Vậy kết quả là liên hợp f của liên hợp h của u: liên hợp h làm trước, liên hợp f làm sau. Thứ tự đảo ngược, giống hệt chuyển vị của tích ma trận." }
        ]},
        { title: "Tóm tắt 3.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>$\,{}^tf(u)=u\circ f$, đi <b>ngược chiều</b> $f$: $V'^*\to V^*$.</li><li>Tuyến tính theo $f$; $\,{}^t(h\circ f)={}^tf\circ{}^th$.</li></ul></div>`,
            say: "Tóm tắt mục ba chấm ba. Ánh xạ liên hợp biến phiếm hàm u thành u hợp f, và đi ngược chiều với f: từ đối ngẫu của không gian đích về đối ngẫu của không gian nguồn. Phép lấy liên hợp tuyến tính theo f, và đảo thứ tự của phép hợp." }
        ]},
        { title: "Luyện tập dạng 14", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài bổ sung x5</span>$f:\mathbb R^3\to\mathbb R^2$, $f(x,y,z)=(x+y,\ y-z)$; $u(a,b)=a+2b$. Tính $\,{}^tf(u)$.</div>`,
            say: "Luyện tập. Cho f từ R ba vào R hai, f của x, y, z bằng x cộng y, y trừ z. Cho phiếm hàm u của a, b bằng a cộng hai b trên R hai. Tính liên hợp f của u. Gợi ý: chỉ cần thay f vào u.", wait: 40 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\,{}^tf(u)(x,y,z)=u(f(x,y,z))=u(x+y,\ y-z)$.</span></div><div class="step"><b class="n">B2</b><span>$=(x+y)+2(y-z)=x+3y-2z$.</span></div><div class="ans-line">$\,{}^tf(u)=x+3y-2z\in(\mathbb R^3)^*$</div>`,
            say: "Lời giải. Liên hợp f của u, áp vào x, y, z, bằng u của f của x, y, z, tức u của x cộng y, y trừ z. Thay vào công thức của u: x cộng y cộng hai lần y trừ z, bằng x cộng ba y trừ hai z. Đây là một phiếm hàm trên R ba, đúng như mong đợi: liên hợp đưa phiếm hàm trên R hai về phiếm hàm trên R ba." },
          { html: R`<div class="box q"><span class="lbl">Câu hỏi</span>Với tiệm bánh ở đầu mục: $f(s)=(2s,s)$, $u(a,b)=10a+20b$. Nếu giá đường tăng thành $30$, $\,{}^tf(u)$ thay đổi thế nào?</div><div class="step"><b class="n">✔</b><span>$u'(a,b)=10a+30b$ ⇒ $\,{}^tf(u')(s)=20s+30s=50s$. Giá vốn tăng $10$ nghìn mỗi phần — đúng bằng $1\text{ kg}\times10$.</span></div>`,
            say: "Một câu hỏi vui để kết thúc mục. Ở tiệm bánh, nếu giá đường tăng từ hai mươi lên ba mươi nghìn, giá vốn mỗi phần bánh thay đổi thế nào? Bảng giá mới u phẩy bằng mười a cộng ba mươi b. Liên hợp f của u phẩy là hai mươi s cộng ba mươi s bằng năm mươi s. Giá vốn tăng mười nghìn mỗi phần, đúng bằng một ki lô gam đường nhân mười nghìn tiền tăng. Ánh xạ liên hợp chính là công cụ chuyển giá nguyên liệu thành giá sản phẩm." }
        ]}
      ]},

      /* ================= 3.4 ================= */
      { sec: "3.4", title: "Ma trận của ánh xạ liên hợp", scenes: [
        { title: "Bảng giá là một dòng", kind: "hook", steps: [
          { html: R`<h3>Ví dụ: nhân “dòng giá” với ma trận</h3><div class="box ex">$u=(1\ \ 2)$ (dòng), $A=\begin{pmatrix}1&1&0\\0&1&-1\end{pmatrix}$: $\ u\,A=(1\ \ 3\ \ -2)$ — chính là $\,{}^tf(u)=x+3y-2z$!<br>Viết dạng cột: $\,{}^tA\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}1\\3\\-2\end{pmatrix}$.</div>`,
            say: "Ví dụ mở đầu. Viết bảng giá u bằng a cộng hai b thành ma trận dòng một, hai. Nhân dòng này với ma trận A của f, có dòng một là một, một, không và dòng hai là không, một, trừ một. Kết quả là dòng một, ba, trừ hai, chính là liên hợp f của u bằng x cộng ba y trừ hai z ở bài vừa rồi. Nếu thích viết dạng cột như thường lệ, ta chuyển vị: chuyển vị của A nhân cột một, hai bằng cột một, ba, trừ hai. Ma trận chuyển vị xuất hiện một cách tự nhiên." }
        ]},
        { title: "Gợi nhớ: ma trận biểu diễn, tọa độ phiếm hàm", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 2.2, 3.2</span>Cột $j$ của $M_{\mathcal B}^{\mathcal B'}(f)$ là $f(e_j)_{\mathcal B'}$. Tọa độ của $\varphi$ trong $\mathcal B^*$ là $(\varphi(e_1),\dots,\varphi(e_n))$.</div>`,
            say: "Gợi nhớ. Ma trận biểu diễn của f có cột thứ j là tọa độ của f của e j trong cơ sở đích. Và ở mục ba chấm hai: tọa độ của một phiếm hàm phi trong cơ sở đối ngẫu là các giá trị phi của e một đến phi của e n. Kết hợp hai điều này ta tìm được ma trận của ánh xạ liên hợp." }
        ]},
        { title: "Định lý 3.4", kind: "concept", steps: [
          { html: R`<div class="box thm"><span class="lbl">3.4</span>$\mathcal B,\mathcal B'$ cơ sở của $V,V'$; $\mathcal B^*,\mathcal B'^*$ các cơ sở đối ngẫu. $$M_{\mathcal B'^*}^{\mathcal B^*}({}^tf)={}^t\Big(M_{\mathcal B}^{\mathcal B'}(f)\Big).$$</div><div class="callout">“Liên hợp ↔ chuyển vị”: $\,{}^tf$ có ma trận $\,{}^tA$ — đó là lý do ký hiệu $\,{}^tf$.</div>`,
            say: "Định lý ba chấm bốn. Cho B, B phẩy là cơ sở của V, V phẩy, và B sao, B phẩy sao là các cơ sở đối ngẫu tương ứng. Khi đó ma trận của ánh xạ liên hợp, từ cơ sở B phẩy sao sang cơ sở B sao, bằng chuyển vị của ma trận của f từ B sang B phẩy. Đây chính là lý do ánh xạ liên hợp được ký hiệu bằng chữ t nhỏ phía trên bên trái, giống ký hiệu ma trận chuyển vị." }
        ]},
        { title: "Chứng minh", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Giáo trình tr. 63</span>$f(e_j)=\sum_{i=1}^ma_{ij}f_i$. Cần tìm $\bar a_{jk}$ với $\,{}^tf(f_k^*)=\sum_j\bar a_{jk}e_j^*$. Ta có $$\,{}^tf(f_k^*)(e_j)=f_k^*(f(e_j))=\sum_ia_{ij}f_k^*(f_i)=a_{kj}.$$ Theo 3.2: $\,{}^tf(f_k^*)=\sum_ja_{kj}e_j^*$ ⇒ $\bar a_{jk}=a_{kj}$. $\square$</div>`,
            say: "Chứng minh. Gọi a i j là các phần tử của ma trận f, tức f của e j bằng tổng a i j f i. Ta cần tìm các phần tử a ngang j k của ma trận liên hợp, tức là tọa độ của liên hợp f của f k sao trong cơ sở e sao. Theo mục ba chấm hai, tọa độ đó là các giá trị tại e j. Tính: liên hợp f của f k sao, áp vào e j, bằng f k sao của f của e j, bằng tổng a i j nhân f k sao của f i, chỉ còn lại số hạng i bằng k, tức a k j. Vậy a ngang j k bằng a k j: phần tử hàng j cột k của ma trận mới bằng phần tử hàng k cột j của ma trận cũ. Đó là chuyển vị." }
        ]},
        { title: "Tóm tắt 3.4", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ</span><ul><li>Ma trận của $\,{}^tf$ trong các cơ sở đối ngẫu là $\,{}^tA$, cỡ $n\times m$.</li><li>Phiếm hàm trên $K^m$ là một dòng $u$ ⇒ $\,{}^tf(u)=uA$.</li><li>$\,{}^t(h\circ f)={}^tf\circ{}^th$ ↔ $\,{}^t(BA)={}^tA\,{}^tB$.</li></ul></div>`,
            say: "Tóm tắt mục ba chấm bốn. Ma trận của ánh xạ liên hợp trong các cơ sở đối ngẫu là ma trận chuyển vị, có cỡ n nhân m. Nếu viết phiếm hàm thành dòng, thì liên hợp f của u bằng u nhân A. Và tính chất đảo thứ tự của phép hợp tương ứng với tính chất đảo thứ tự của chuyển vị của tích." }
        ]},
        { title: "Luyện tập dạng 14", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Luyện tập</span>$f:\mathbb R^2\to\mathbb R^3$, $f(x,y)=(x,\ x+y,\ 2y)$. Tìm ma trận của $\,{}^tf$ trong các cơ sở đối ngẫu chính tắc, và tính $\,{}^tf(e_1^*-e_3^*)$.</div>`,
            say: "Luyện tập cuối cùng. Cho f từ R hai vào R ba, f của x, y bằng x, x cộng y, hai y. Tìm ma trận của ánh xạ liên hợp trong các cơ sở đối ngẫu chính tắc, rồi tính liên hợp f của e một sao trừ e ba sao. Em làm theo hai cách: dùng ma trận và dùng định nghĩa.", wait: 60 },
          { html: R`<div class="step"><b class="n">B1</b><span>$A=\begin{pmatrix}1&0\\1&1\\0&2\end{pmatrix}$ ⇒ $M({}^tf)={}^tA=\begin{pmatrix}1&1&0\\0&1&2\end{pmatrix}$.</span></div><div class="step"><b class="n">B2</b><span>Tọa độ của $u=e_1^*-e_3^*$: $(1,0,-1)$ ⇒ $\,{}^tA\begin{pmatrix}1\\0\\-1\end{pmatrix}=\begin{pmatrix}1\\-2\end{pmatrix}$ ⇒ $\,{}^tf(u)=e_1^*-2e_2^*$.</span></div><div class="step"><b class="n">B3</b><span>Kiểm tra: $u(a,b,c)=a-c$ ⇒ $u(f(x,y))=x-2y$ ✔.</span></div>`,
            say: "Lời giải. Bước một: ma trận chuẩn của f có cột là f của e một bằng một, một, không và f của e hai bằng không, một, hai. Chuyển vị được ma trận hai dòng ba cột: một, một, không và không, một, hai. Bước hai: u bằng e một sao trừ e ba sao có tọa độ một, không, trừ một. Nhân chuyển vị của A với cột này được một, trừ hai, nên liên hợp f của u bằng e một sao trừ hai e hai sao, tức phiếm hàm x trừ hai y. Bước ba, kiểm tra bằng định nghĩa: u của a, b, c bằng a trừ c, thay f vào được x trừ hai y. Hai cách cho cùng kết quả." },
          { html: R`<div class="box q"><span class="lbl">Đúng hay sai?</span>a) $\dim V^*=\dim V$. b) $e_1^*$ chỉ phụ thuộc vào $e_1$. c) $\,{}^t(h\circ f)={}^th\circ{}^tf$. d) Ma trận của $\,{}^tf$ có cỡ bằng cỡ của ma trận của $f$.</div>`,
            say: "Câu hỏi đúng sai để tổng kết. a: số chiều của V sao bằng số chiều của V. b: e một sao chỉ phụ thuộc vào vectơ e một. c: liên hợp của h hợp f bằng liên hợp h hợp liên hợp f. d: ma trận của liên hợp f có cùng cỡ với ma trận của f. Em hãy trả lời.", wait: 35 },
          { html: R`<div class="step"><b class="n">a)</b><span>Đúng (Nhận xét 3.2).</span></div><div class="step"><b class="n">b)</b><span>Sai: $e_1^*$ là dòng 1 của $P^{-1}$, phụ thuộc <b>cả cơ sở</b>. Ví dụ $(1,0),(0,1)$ cho $e_1^*=x$; $(1,0),(1,1)$ cho $e_1^*=x-y$.</span></div><div class="step"><b class="n">c)</b><span>Sai: $\,{}^t(h\circ f)={}^tf\circ{}^th$.</span></div><div class="step"><b class="n">d)</b><span>Sai: $A$ cỡ $m\times n$ thì $\,{}^tA$ cỡ $n\times m$.</span></div>`,
            say: "Đáp án. Câu a đúng. Câu b sai, và đây là cái bẫy hay gặp: e một sao phụ thuộc vào cả cơ sở. Ví dụ cùng e một bằng một, không, nhưng nếu e hai bằng không, một thì e một sao bằng x, còn nếu e hai bằng một, một thì e một sao bằng x trừ y. Câu c sai vì thứ tự phải đảo. Câu d sai vì chuyển vị đổi cỡ m nhân n thành n nhân m." }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn mục 3 và cả chương", scenes: [
        { title: "Ôn tập", kind: "recap", steps: [
          { html: R`<table class="grid-t"><tr><th>Mục</th><th>Điều cần nhớ</th></tr><tr><td>3.1</td><td>$V^*=L_K(V,K)$: phiếm hàm tuyến tính</td></tr><tr><td>3.2</td><td>$e_i^*(e_j)=\delta_{ij}$; $\varphi=\sum\varphi(e_i)e_i^*$; $\dim V^*=\dim V$</td></tr><tr><td>3.3</td><td>$\,{}^tf(u)=u\circ f$; $\,{}^t(h\circ f)={}^tf\circ{}^th$</td></tr><tr><td>3.4</td><td>Ma trận của $\,{}^tf$ là $\,{}^tA$</td></tr></table>`,
            say: "Tổng ôn mục ba. Ba chấm một: không gian đối ngẫu gồm các phiếm hàm tuyến tính. Ba chấm hai: cơ sở đối ngẫu định nghĩa bởi delta Kronecker, mỗi e i sao đọc tọa độ thứ i, và V sao có cùng số chiều với V. Ba chấm ba: ánh xạ liên hợp biến u thành u hợp f, đi ngược chiều và đảo thứ tự phép hợp. Ba chấm bốn: ma trận của ánh xạ liên hợp là ma trận chuyển vị." },
          { html: R`<div class="callout">🏁 Cả chương IV: <b>tuyến tính</b> (giữ tổ hợp) → <b>Ker, Im</b> (định lý số chiều) → <b>ma trận biểu diễn</b> (hợp ↔ tích, đổi cơ sở) → <b>hạng</b> → <b>đối ngẫu</b> (chuyển vị).</div><div class="chips"><span class="chip c1">Chương V: Định thức</span><span class="chip c2">khả nghịch ⇔ det ≠ 0</span></div>`,
            say: "Nhìn lại cả chương bốn. Ta bắt đầu từ định nghĩa ánh xạ tuyến tính, giữ mọi tổ hợp tuyến tính. Ta đo nó bằng nhân và ảnh, gắn với nhau bởi định lý số chiều, và áp dụng vào hệ phương trình. Khi chọn cơ sở, ánh xạ trở thành ma trận, hợp trở thành tích, đổi cơ sở cho P nghịch đảo A P. Hạng của ánh xạ là hạng ma trận. Cuối cùng, không gian đối ngẫu và ánh xạ liên hợp giải thích ý nghĩa của phép chuyển vị. Chương năm sẽ học định thức, công cụ để biết một ánh xạ tuyến tính có khả nghịch hay không chỉ bằng một con số. Em hãy làm các bài bổ sung x bốn, x năm trong phần luyện tập. Chúc em học tốt, hẹn gặp lại." }
        ]}
      ]}
    ]
  });
})();
