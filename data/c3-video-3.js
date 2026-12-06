/* =========================================================
   CHƯƠNG 3 — VIDEO BÀI GIẢNG 3: TỔNG – TÍCH – THƯƠNG (mục 3.1 – 3.4)
   ========================================================= */
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[3];
  C.videos.push({
    id: "bg3", title: "3. Tổng – Tích – Thương các không gian vector", icon: "➕",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Ghép và chia các không gian", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Mục 3. Tổng – Tích – Thương</h3><div class="chips"><span class="chip c1">3.1 Tổng, tổng trực tiếp</span><span class="chip c2">3.2 Phần bù, công thức số chiều</span><span class="chip c3">3.3 Tích</span><span class="chip c4">3.4 Thương</span></div><div class="callout">Từ những không gian đã có, tạo ra không gian mới — và <b>tính được số chiều</b> của chúng.</div>`,
            say: "Chào em, đây là video cuối của chương ba, mục ba: Tổng, tích và thương các không gian vectơ. Ở hai video trước ta đã có không gian, không gian con, cơ sở và số chiều. Bây giờ ta học cách tạo ra không gian mới từ những không gian đã có: cộng hai không gian con, nhân hai không gian, và chia một không gian cho một không gian con. Điều quan trọng nhất là tính được số chiều của các không gian mới đó." },
          { html: R`<div class="two"><div class="box ex"><span class="lbl">Tổng</span>Hai đường thẳng qua gốc ⇒ mặt phẳng chứa chúng.</div><div class="box ex"><span class="lbl">Thương</span>Mặt phẳng “chia” cho một đường thẳng ⇒ tập các đường thẳng song song.</div></div>`,
            say: "Hai hình ảnh để nhớ. Tổng hai đường thẳng qua gốc trong không gian là mặt phẳng chứa hai đường thẳng đó. Thương của mặt phẳng cho một đường thẳng qua gốc là tập tất cả các đường thẳng song song với đường thẳng ấy: mỗi đường thẳng song song được xem như một điểm của không gian mới. Ta sẽ đi qua bốn mục nhỏ ba chấm một đến ba chấm bốn." }
        ]}
      ]},

      /* ================= 3.1 ================= */
      { sec: "3.1", title: "Tổng – tổng trực tiếp", scenes: [
        { title: "Hai trục tọa độ", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: $\mathbb R^2$ = trục hoành “+” trục tung</h3><div class="box ex">Mọi $(a,b)=(a,0)+(0,b)$ — tổng một vector trên $Ox$ và một vector trên $Oy$, và cách viết là <b>duy nhất</b>.<br>Nhưng $\mathbb R^3=$ mặt phẳng $Oxy$ “+” mặt phẳng $Oyz$: $(1,1,1)=(1,1,0)+(0,0,1)=(1,0,0)+(0,1,1)$ — <b>không duy nhất</b>.</div>`,
            say: "Ví dụ mở đầu. Mọi vectơ a, b trong mặt phẳng là tổng của a, không trên trục hoành và không, b trên trục tung, và cách viết là duy nhất. Còn trong không gian, nếu lấy hai mặt phẳng O x y và O y z, mọi vectơ cũng là tổng của một vectơ trên mặt này và một vectơ trên mặt kia, nhưng cách viết không duy nhất: vectơ một, một, một vừa bằng một, một, không cộng không, không, một, vừa bằng một, không, không cộng không, một, một. Sự khác nhau nằm ở phần chung: hai trục chỉ chung gốc, còn hai mặt phẳng chung cả trục O y." }
        ]},
        { title: "Gợi nhớ", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Mục 1.2 – 1.3</span>Giao hai không gian con là không gian con; hợp nói chung không. $L(A)$ = không gian con bé nhất chứa $A$.</div>`,
            say: "Gợi nhớ mục một: giao hai không gian con là không gian con, nhưng hợp thì nói chung không. Vậy nếu muốn một không gian con chứa cả V một và V hai, ta không lấy hợp mà lấy không gian sinh bởi hợp, tức là không gian con bé nhất chứa cả hai. Đó chính là tổng." }
        ]},
        { title: "3.1 Tổng", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.1 Định nghĩa</span>$$V_1+V_2=\{x_1+x_2:x_1\in V_1,x_2\in V_2\}=L(V_1\cup V_2).$$ <b>Tổng trực tiếp</b> $V_1\oplus V_2$ nếu $V_1\cap V_2=\{O\}$.</div><div class="box thm"><span class="lbl">Mệnh đề</span>$V_1+V_2$ trực tiếp ⇔ mọi $x\in V_1+V_2$ có <b>duy nhất</b> cách viết $x=x_1+x_2$, $x_i\in V_i$.</div>`,
            say: "Định nghĩa ba chấm một. Tổng của hai không gian con V một và V hai là tập các vectơ dạng x một cộng x hai với x một trong V một, x hai trong V hai. Tập này đúng bằng không gian sinh bởi hợp của V một và V hai, nên là không gian con. Tổng gọi là tổng trực tiếp, ký hiệu dấu cộng trong vòng tròn, nếu giao của V một và V hai chỉ gồm vectơ không. Mệnh đề: tổng là trực tiếp khi và chỉ khi mỗi vectơ của tổng có duy nhất một cách phân tích thành x một cộng x hai." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ</span>Tổng 2 đường thẳng qua gốc (khác nhau) trong không gian là mặt phẳng chứa chúng — và là tổng trực tiếp.<br>Tổng quát: $V_1+\cdots+V_s=\{x_1+\cdots+x_s\}$; trực tiếp $\bigoplus V_i$ nếu mọi $x$ có biểu diễn duy nhất.</div>`,
            say: "Ví dụ trong giáo trình: tổng của hai đường thẳng qua gốc khác nhau là mặt phẳng chứa chúng; vì hai đường thẳng chỉ chung gốc nên đây là tổng trực tiếp. Tổng quát, tổng của s không gian con gồm các tổng x một cộng đến x s, và là trực tiếp nếu mọi vectơ có biểu diễn duy nhất. Chú ý: với ba không gian trở lên, điều kiện trực tiếp là biểu diễn duy nhất, không chỉ là giao từng đôi bằng không." }
        ]},
        { title: "Chứng minh mệnh đề", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">(⇒)</span>$x=x_1+x_2=y_1+y_2$ ⇒ $x_1-y_1=y_2-x_2$; vế trái $\in V_1$, vế phải $\in V_2$ ⇒ thuộc $V_1\cap V_2=\{O\}$ ⇒ $x_1=y_1$, $x_2=y_2$.</div><div class="box pf"><span class="lbl">(⇐)</span>$x\in V_1\cap V_2$ có hai cách viết $x=x+O$ ($x\in V_1$, $O\in V_2$) và $x=O+x$ ($O\in V_1$, $x\in V_2$). Duy nhất ⇒ $x=O$. $\square$</div>`,
            say: "Chứng minh. Chiều thuận: giả sử x có hai cách viết x một cộng x hai bằng y một cộng y hai. Chuyển vế được x một trừ y một bằng y hai trừ x hai. Vế trái thuộc V một, vế phải thuộc V hai, nên vectơ này thuộc giao, mà giao chỉ có vectơ không. Vậy x một bằng y một, x hai bằng y hai. Chiều ngược: lấy x trong giao. Ta có hai cách viết: x bằng x cộng O, với x trong V một và O trong V hai; và x bằng O cộng x, với O trong V một và x trong V hai. Vì cách viết duy nhất, hai cách này trùng nhau, nên x bằng O. Vậy giao chỉ gồm vectơ không." }
        ]},
        { title: "Tóm tắt mục 3.1", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.1</span>$V_1+V_2=L(V_1\cup V_2)$ (≠ hợp). Trực tiếp ⇔ $V_1\cap V_2=\{O\}$ ⇔ biểu diễn duy nhất. Hệ sinh của tổng = hợp hai hệ sinh.</div>`,
            say: "Tóm tắt mục ba chấm một: tổng là không gian sinh bởi hợp, khác với hợp. Tổng trực tiếp khi giao chỉ gồm vectơ không, tương đương mọi vectơ có biểu diễn duy nhất. Muốn có hệ sinh của tổng, chỉ cần gộp hai hệ sinh lại." }
        ]},
        { title: "Luyện tập mục 3.1", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài bổ sung x5 (dạng 13)</span>$S$ = ma trận đối xứng, $T$ = ma trận phản xứng trong $Mat_{\mathbb R}(2)$. Chứng minh $Mat_{\mathbb R}(2)=S\oplus T$.</div>`,
            say: "Bài luyện tập dạng mười ba. Gọi S là tập ma trận đối xứng, chuyển vị bằng chính nó; T là tập ma trận phản xứng, chuyển vị bằng trừ chính nó, trong không gian ma trận vuông cấp hai. Chứng minh không gian ma trận là tổng trực tiếp của S và T. Gợi ý: viết A thành một nửa của A cộng chuyển vị A, cộng một nửa của A trừ chuyển vị A.", wait: 75 },
          { html: R`<div class="step"><b class="n">B1</b><span>$A=\frac12(A+{}^tA)+\frac12(A-{}^tA)$; phần đầu đối xứng, phần sau phản xứng ⇒ $Mat(2)=S+T$.</span></div><div class="step"><b class="n">B2</b><span>$A\in S\cap T$ ⇒ $A={}^tA=-A$ ⇒ $2A=O$ ⇒ $A=O$ ⇒ trực tiếp.</span></div><div class="ans-line">$Mat_{\mathbb R}(2)=S\oplus T$; $\dim S=3$, $\dim T=1$, $3+1=4$ ✔.</div>`,
            say: "Lời giải. Bước một: mọi ma trận A bằng một nửa A cộng chuyển vị A, cộng một nửa A trừ chuyển vị A. Chuyển vị phần đầu ta được chính nó, nên phần đầu đối xứng; chuyển vị phần sau ta được trừ nó, nên phần sau phản xứng. Vậy mọi ma trận nằm trong S cộng T. Bước hai: nếu A vừa đối xứng vừa phản xứng thì A bằng chuyển vị A bằng trừ A, nên hai A bằng không, A bằng không. Giao chỉ gồm ma trận không, tổng là trực tiếp. Kiểm tra số chiều: S có ba chiều, T có một chiều, cộng lại bốn, đúng bằng số chiều không gian ma trận hai nhân hai." },
          { html: R`<div class="box q"><span class="lbl">Luyện thêm (dạng 13)</span>Trong $\mathbb R^3$: $V_1=L\big((1,0,0)\big)$, $V_2=L\big((0,1,0),(1,1,1)\big)$. Tổng $V_1+V_2$ có trực tiếp không? Có bằng $\mathbb R^3$ không?</div>`,
            say: "Bài luyện thêm dạng mười ba. V một sinh bởi một, không, không. V hai sinh bởi không, một, không và một, một, một. Tổng có phải tổng trực tiếp không, và có bằng cả R ba không? Gợi ý: tính hạng của hợp ba vectơ.", wait: 45 },
          { html: R`<div class="step"><b class="n">B1</b><span>Ma trận dòng $\begin{pmatrix}1&0&0\\0&1&0\\1&1&1\end{pmatrix}$: $D_3-D_1-D_2=(0,0,1)$ ⇒ hạng 3 ⇒ $\dim(V_1+V_2)=3$ ⇒ $V_1+V_2=\mathbb R^3$.</span></div><div class="step"><b class="n">B2</b><span>$\dim V_1+\dim V_2=1+2=3=\dim(V_1+V_2)$ ⇒ $\dim(V_1\cap V_2)=0$ ⇒ trực tiếp.</span></div><div class="ans-line">$\mathbb R^3=V_1\oplus V_2$.</div>`,
            say: "Lời giải. Bước một: xếp ba vectơ thành dòng, lấy dòng ba trừ dòng một trừ dòng hai được không, không, một. Ba dòng khác không, hạng bằng ba, nên tổng có số chiều ba, tức bằng cả R ba. Bước hai: số chiều V một cộng số chiều V hai bằng một cộng hai bằng ba, đúng bằng số chiều tổng, nên theo công thức số chiều, giao có số chiều không, tức giao chỉ gồm vectơ không. Vậy R ba là tổng trực tiếp của V một và V hai. Ta đã dùng trước công thức số chiều của mục ba chấm hai, ngay sau đây sẽ chứng minh." }
        ]}
      ]},

      /* ================= 3.2 ================= */
      { sec: "3.2", title: "Phần bù đại số – công thức số chiều", scenes: [
        { title: "Hai mặt phẳng cắt nhau", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: hai mặt phẳng qua gốc trong $\mathbb R^3$</h3><div class="box ex">$P_1:z=0$, $P_2:x=0$. $\dim P_1=\dim P_2=2$, $P_1+P_2=\mathbb R^3$ ($\dim3$), $P_1\cap P_2$ = trục $Oy$ ($\dim1$). $\quad 3=2+2-1$.</div>`,
            say: "Ví dụ mở đầu. Hai mặt phẳng qua gốc: mặt O x y có phương trình z bằng không, mặt O y z có phương trình x bằng không. Mỗi mặt có số chiều hai. Tổng của chúng là cả R ba, số chiều ba. Giao của chúng là trục O y, số chiều một. Để ý: ba bằng hai cộng hai trừ một. Đây không phải trùng hợp, mà là công thức số chiều." }
        ]},
        { title: "Gợi nhớ: đếm phần tử lớp 10", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10</span>$|A\cup B|=|A|+|B|-|A\cap B|$ — phần chung bị đếm hai lần.<br><span class="lbl">🔁 Mục 2.4</span>(iv) Hệ ĐLTT bổ sung được thành cơ sở.</div>`,
            say: "Gợi nhớ lớp mười: số phần tử của hợp hai tập bằng tổng số phần tử trừ số phần tử phần chung, vì phần chung bị đếm hai lần. Gợi nhớ mục hai chấm bốn: một hệ độc lập luôn bổ sung được thành cơ sở. Hai ý này là chìa khóa của mục ba chấm hai." }
        ]},
        { title: "3.2 Phần bù, công thức số chiều", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.2 Phần bù đại số</span>Với mọi không gian con $V_1$ tồn tại $V_2$ sao cho $V=V_1\oplus V_2$. $V_2$ gọi là một <b>phần bù đại số</b> của $V_1$. Phần bù <b>không duy nhất</b>; nhưng $\dim V_2=\dim V-\dim V_1$ không đổi, gọi là <b>số đối chiều</b> $\operatorname{codim}V_1$.</div>`,
            say: "Mục ba chấm hai. Với mọi không gian con V một của V, luôn có không gian con V hai sao cho V là tổng trực tiếp của V một và V hai. V hai gọi là một phần bù đại số của V một. Phần bù không duy nhất: chẳng hạn trong mặt phẳng, phần bù của một đường thẳng qua gốc là bất kỳ đường thẳng qua gốc nào khác nó. Nhưng số chiều của phần bù thì luôn bằng số chiều V trừ số chiều V một, gọi là số đối chiều của V một." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề ($V$ hữu hạn chiều)</span>$$\text{(i)}\ \dim(V_1+V_2)=\dim V_1+\dim V_2-\dim(V_1\cap V_2)$$ $$\text{(ii)}\ \dim V=\dim V_1+\operatorname{codim}V_1.$$</div><div class="callout">Tổng trực tiếp ⇔ $\dim(V_1+V_2)=\dim V_1+\dim V_2$.</div>`,
            say: "Mệnh đề cho không gian hữu hạn chiều. Một: số chiều của tổng bằng tổng hai số chiều trừ số chiều của giao. Hai: số chiều V bằng số chiều V một cộng số đối chiều của V một. Hệ quả: tổng là trực tiếp khi và chỉ khi số chiều của tổng bằng tổng hai số chiều." }
        ]},
        { title: "Chứng minh", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Tồn tại phần bù</span>Cơ sở $\mathcal B_1$ của $V_1$, bổ sung thành cơ sở $\mathcal B$ của $V$ (Mệnh đề 2.4 iv). Đặt $V_2=L(\mathcal B\setminus\mathcal B_1)$ ⇒ $V=V_1\oplus V_2$.</div><div class="box pf"><span class="lbl">Công thức (i)</span>Cơ sở $\{a_i\}$ của $V_1\cap V_2$; bổ sung thành $\{a_i,b_j\}$ của $V_1$ và $\{a_i,c_k\}$ của $V_2$. Chứng minh $\mathcal B=\{a_i,b_j,c_k\}$ là cơ sở của $V_1+V_2$: sinh ✔. ĐLTT: $\sum\alpha_ia_i+\sum\beta_jb_j+\sum\gamma_kc_k=O$ ⇒ $\sum\gamma_kc_k=-\sum\alpha_ia_i-\sum\beta_jb_j\in V_1\cap V_2=L(a_i)$ ⇒ (vì $\{a_i,c_k\}$ ĐLTT) $\sum\gamma_kc_k=O$, mọi $\gamma_k=0$ ⇒ còn $\sum\alpha_ia_i+\sum\beta_jb_j=O$ ⇒ mọi $\alpha_i,\beta_j=0$.</div><div class="callout">Đếm: $\dim(V_1+V_2)=m+n_1+n_2=(m+n_1)+(m+n_2)-m$.</div>`,
            say: "Chứng minh. Tồn tại phần bù: lấy cơ sở B một của V một, bổ sung thành cơ sở B của V theo mệnh đề hai chấm bốn, rồi lấy V hai là không gian sinh bởi các vectơ đã bổ sung. Công thức số chiều: lấy cơ sở a i của phần giao, bổ sung thành cơ sở a i, b j của V một, và thành cơ sở a i, c k của V hai. Ta chứng minh hệ gộp a i, b j, c k là cơ sở của tổng. Nó sinh ra tổng là rõ. Để chứng minh độc lập, giả sử một tổ hợp bằng không. Chuyển phần c sang một vế: tổng gamma k c k bằng trừ phần a và phần b, nên vừa thuộc V hai vừa thuộc V một, tức thuộc giao, nên là tổ hợp của các a i. Vì hệ a i, c k độc lập, các gamma bằng không. Còn lại tổ hợp của a i và b j bằng không, hệ này độc lập nên mọi hệ số bằng không. Cuối cùng đếm: số chiều tổng là m cộng n một cộng n hai, đúng bằng số chiều V một cộng số chiều V hai trừ m." }
        ]},
        { title: "Tóm tắt mục 3.2", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.2</span>Phần bù luôn tồn tại, không duy nhất; $\operatorname{codim}V_1=\dim V-\dim V_1$. $\dim(V_1+V_2)=\dim V_1+\dim V_2-\dim(V_1\cap V_2)$ — tính $\dim(V_1+V_2)$ bằng hạng hợp hai hệ sinh, rồi suy ra $\dim$ giao.</div>`,
            say: "Tóm tắt mục ba chấm hai: phần bù đại số luôn tồn tại, không duy nhất, nhưng số chiều của nó cố định, gọi là số đối chiều. Công thức số chiều của tổng giống công thức đếm phần tử. Trong bài tập, ta thường tính số chiều của tổng bằng hạng của hợp hai hệ sinh, rồi suy ra số chiều của giao." }
        ]},
        { title: "Luyện tập mục 3.2", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài bổ sung x2 (dạng 13)</span>$U=L\big((1,0,1,0),(0,1,0,1)\big)$, $W=L\big((1,1,0,0),(0,0,1,1)\big)$ trong $\mathbb R^4$. Tìm $\dim(U+W)$, $\dim(U\cap W)$, cơ sở của $U\cap W$.</div>`,
            say: "Bài luyện tập dạng mười ba. U sinh bởi một, không, một, không và không, một, không, một; W sinh bởi một, một, không, không và không, không, một, một. Tìm số chiều của tổng, của giao, và một cơ sở của giao.", wait: 90 },
          { html: R`<div data-widget="gauss" data-m="1 0 1 0;0 1 0 1;1 1 0 0;0 0 1 1"></div><div class="step"><b class="n">B1</b><span>Hạng của 4 vector là 3 ⇒ $\dim(U+W)=3$.</span></div><div class="step"><b class="n">B2</b><span>$\dim U=\dim W=2$ ⇒ $\dim(U\cap W)=2+2-3=1$.</span></div><div class="step"><b class="n">B3</b><span>$u_1+u_2=(1,1,1,1)=w_1+w_2$ ⇒ cơ sở của $U\cap W$: $(1,1,1,1)$.</span></div>`,
            say: "Lời giải. Bước một: xếp bốn vectơ thành bốn dòng và khử Gauss, bấm để xem: còn ba dòng khác không, nên số chiều của tổng bằng ba. Bước hai: mỗi không gian sinh bởi hai vectơ không tỉ lệ nên có số chiều hai. Theo công thức, số chiều giao bằng hai cộng hai trừ ba bằng một. Bước ba: để tìm cụ thể, để ý u một cộng u hai bằng một, một, một, một, và w một cộng w hai cũng bằng một, một, một, một. Vectơ này khác không, nằm trong cả hai không gian, nên là cơ sở của giao. Tổng không phải tổng trực tiếp." },
          { html: R`<div class="box q"><span class="lbl">Luyện thêm (dạng 14)</span>Bổ sung $a=(1,1,0,0)$, $b=(0,1,1,0)$ thành cơ sở của $\mathbb R^4$ và chỉ ra một phần bù của $L(a,b)$.</div><div class="step"><b class="n">✔</b><span>Thêm $(0,0,1,0)$, $(0,0,0,1)$: ma trận tam giác trên, đường chéo 1 ⇒ cơ sở. Phần bù $L\big((0,0,1,0),(0,0,0,1)\big)$, $\operatorname{codim}=2$.</span></div>`,
            say: "Bài luyện thêm dạng mười bốn: bổ sung a và b thành cơ sở của R bốn. Thêm hai vectơ đơn vị e ba và e bốn; xếp bốn vectơ thành dòng được ma trận tam giác trên với đường chéo toàn số một, hạng bốn, nên là cơ sở. Theo chứng minh vừa rồi, không gian sinh bởi hai vectơ bổ sung là một phần bù của L a b, và số đối chiều bằng bốn trừ hai bằng hai.", wait: 30 }
        ]}
      ]},

      /* ================= 3.3 ================= */
      { sec: "3.3", title: "Tích các không gian vector", scenes: [
        { title: "Ghép tọa độ", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: $\mathbb R^2\times\mathbb R=\mathbb R^3$</h3><div class="box ex">Một điểm trên bản đồ $(x,y)$ ghép với độ cao $z$ ⇒ điểm trong không gian $(x,y,z)$. Cộng, nhân số <b>theo từng thành phần</b>.</div>`,
            say: "Ví dụ mở đầu. Một vị trí trên bản đồ là cặp x, y. Ghép thêm độ cao z, ta được một điểm trong không gian x, y, z. Đó là tích của R hai với R. Phép cộng và nhân số được làm riêng trên từng thành phần, giống như khi em cộng hai vectơ tọa độ." }
        ]},
        { title: "Gợi nhớ: tích Descartes", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Lớp 10 / Chương 0</span>Tích Descartes $A\times B=\{(a,b):a\in A,b\in B\}$; $|A\times B|=|A|\cdot|B|$. Mặt phẳng tọa độ $\mathbb R\times\mathbb R$.</div>`,
            say: "Gợi nhớ: tích Descartes của hai tập A và B là tập các cặp a, b; số phần tử của tích bằng tích số phần tử. Mặt phẳng tọa độ chính là R nhân R. Nhưng với không gian vectơ, số chiều của tích không phải tích mà là tổng, như ta sẽ thấy." }
        ]},
        { title: "3.3 Tích", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.3 Định nghĩa</span>$V_1,V_2$ trên cùng $K$: $V_1\times V_2=\{(x_1,x_2)\}$ với $$(x_1,x_2)+(y_1,y_2)=(x_1+y_1,x_2+y_2)$$ $$\alpha(x_1,x_2)=(\alpha x_1,\alpha x_2).$$ Tổng quát $V_1\times\cdots\times V_s=(V_1\times\cdots\times V_{s-1})\times V_s$.</div><div class="box thm"><span class="lbl">Mệnh đề</span>$\dim\prod_{i=1}^sV_i=\sum_{i=1}^s\dim V_i$. Ví dụ $K^n=K\times\cdots\times K$.</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 50)</span>In $(V_1\times V_{s-1})\times V_s$; đúng là $(V_1\times\cdots\times V_{s-1})\times V_s$.</div>`,
            say: "Định nghĩa ba chấm ba. Cho V một, V hai là hai không gian trên cùng trường K. Tích V một nhân V hai là tập các cặp x một, x hai, với phép cộng và phép nhân số làm theo từng thành phần. Dễ kiểm tra đây là không gian vectơ. Tích của nhiều không gian định nghĩa bằng quy nạp. Mệnh đề: số chiều của tích bằng tổng các số chiều. Ví dụ K mũ n là tích của n bản sao K, số chiều n. Lưu ý giáo trình in thiếu dấu ba chấm trong công thức quy nạp." }
        ]},
        { title: "Chứng minh", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh</span>$e_1,\dots,e_n$ cơ sở của $V_1$, $f_1,\dots,f_m$ cơ sở của $V_2$. Hệ $(e_1,O),\dots,(e_n,O),(O,f_1),\dots,(O,f_m)$:<br>• sinh: $(x_1,x_2)=(\sum a_ie_i,\sum b_jf_j)=\sum a_i(e_i,O)+\sum b_j(O,f_j)$;<br>• ĐLTT: $\sum a_i(e_i,O)+\sum b_j(O,f_j)=(\sum a_ie_i,\sum b_jf_j)=(O,O)$ ⇒ mọi $a_i,b_j=0$.<br>⇒ $\dim(V_1\times V_2)=n+m$; quy nạp theo $s$. $\square$</div>`,
            say: "Chứng minh. Lấy cơ sở e một đến e n của V một và f một đến f m của V hai. Xét hệ gồm các cặp e i, O và O, f j. Hệ này sinh ra tích: mỗi cặp x một, x hai, viết x một theo các e và x hai theo các f, rồi tách ra. Hệ này độc lập: tổ hợp bằng cặp không nghĩa là phần thứ nhất, tổ hợp các e i, bằng không, và phần thứ hai, tổ hợp các f j, bằng không; hai cơ sở độc lập nên mọi hệ số bằng không. Vậy tích có số chiều n cộng m. Với nhiều không gian thì quy nạp." }
        ]},
        { title: "Tóm tắt mục 3.3", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.3</span>Tích = ghép thành cặp, phép toán theo thành phần. $\dim(V_1\times V_2)=\dim V_1+\dim V_2$ (cộng, <b>không</b> nhân).</div>`,
            say: "Tóm tắt mục ba chấm ba: tích là ghép thành cặp, phép toán theo từng thành phần, và số chiều của tích là tổng, không phải tích, các số chiều." }
        ]},
        { title: "Luyện tập mục 3.3", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Luyện tập (dạng 14)</span>Tính $\dim\big(\mathbb R_2[X]\times Mat_{\mathbb R}(2)\big)$ và chỉ ra một cơ sở.</div>`,
            say: "Bài luyện tập dạng mười bốn: tính số chiều của tích không gian đa thức bậc không quá hai với không gian ma trận vuông cấp hai, và chỉ ra một cơ sở.", wait: 40 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\dim\mathbb R_2[X]=3$ (cơ sở $1,X,X^2$), $\dim Mat(2)=4$ (cơ sở $E_{11},E_{12},E_{21},E_{22}$).</span></div><div class="step"><b class="n">B2</b><span>Cơ sở của tích: $(1,O),(X,O),(X^2,O),(0,E_{11}),(0,E_{12}),(0,E_{21}),(0,E_{22})$.</span></div><div class="ans-line">$\dim=3+4=7$.</div>`,
            say: "Lời giải. Không gian đa thức bậc không quá hai có số chiều ba, cơ sở một, X, X bình. Không gian ma trận vuông cấp hai có số chiều bốn, cơ sở là bốn ma trận E i j. Theo chứng minh, cơ sở của tích gồm ba cặp đa thức ghép với ma trận không, và bốn cặp đa thức không ghép với E i j. Tổng cộng bảy vectơ, số chiều bằng bảy." }
        ]}
      ]},

      /* ================= 3.4 ================= */
      { sec: "3.4", title: "Không gian thương", scenes: [
        { title: "Đồng hồ và đồng dư", kind: "hook", steps: [
          { html: R`<h3>Ví dụ mở đầu: đồng dư</h3><div class="box ex">Trên đồng hồ, 13 giờ và 1 giờ “như nhau”: $13-1=12$ chia hết cho 12. Ta <b>coi các bội của 12 như bằng 0</b>.<br>Trong mặt phẳng, coi mọi vector trên đường thẳng $W$ qua gốc như bằng 0: hai điểm “như nhau” nếu nằm trên cùng một đường thẳng song song $W$.</div>`,
            say: "Ví dụ mở đầu. Trên mặt đồng hồ, mười ba giờ và một giờ được coi là như nhau, vì hiệu của chúng là mười hai. Ta coi các bội của mười hai như bằng không. Đó là phép đồng dư modulo mười hai mà em gặp trong số học. Bây giờ làm điều tương tự trong mặt phẳng: lấy một đường thẳng W qua gốc và coi mọi vectơ nằm trên W như bằng không. Hai điểm được coi là như nhau nếu hiệu của chúng nằm trên W, tức chúng nằm trên cùng một đường thẳng song song với W." }
        ]},
        { title: "Gợi nhớ: quan hệ tương đương", kind: "recall", steps: [
          { html: R`<div class="box"><span class="lbl">🔁 Chương 0</span>Quan hệ tương đương: phản xạ, đối xứng, bắc cầu ⇒ chia tập thành các <b>lớp tương đương</b> rời nhau. Ví dụ $\mathbb Z_n$: các lớp đồng dư modulo $n$.</div>`,
            say: "Gợi nhớ: một quan hệ tương đương có ba tính chất phản xạ, đối xứng, bắc cầu, và nó chia tập hợp thành các lớp tương đương rời nhau. Ví dụ quen thuộc là Z n, tập các lớp đồng dư modulo n, trên đó ta vẫn cộng và nhân được." }
        ]},
        { title: "3.4 Thương", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">3.4 Định nghĩa</span>$W$ không gian con của $V$. $x\equiv y\pmod W\iff x-y\in W$ — quan hệ tương đương, lớp $[x]=x+W$. $$V/W=\{[x]=x+W:x\in V\}$$ $$[x]+[y]=[x+y],\ \ \alpha[x]=[\alpha x].$$</div><div class="box thm"><span class="lbl">Nhận xét</span>Định nghĩa <b>hợp cách</b> (không phụ thuộc đại diện): $[x]=[x'],[y]=[y']$ ⇒ $[x+y]=[x'+y']$, $[\alpha x]=[\alpha x']$. $V/W$ là không gian vector, vector không là $[O]=W$.</div>`,
            say: "Định nghĩa ba chấm bốn. Cho W là không gian con của V. Ta nói x đồng dư y modulo W nếu x trừ y thuộc W. Đây là quan hệ tương đương, lớp của x là tập x cộng W, gồm mọi vectơ x cộng w. Không gian thương V trên W là tập các lớp này, với phép cộng lớp x cộng lớp y bằng lớp x cộng y, và alpha nhân lớp x bằng lớp alpha x. Định nghĩa hợp cách: kết quả không phụ thuộc việc chọn đại diện trong lớp. Vectơ không của không gian thương là lớp của O, chính là W." },
          { html: R`<div class="box thm"><span class="lbl">Mệnh đề</span>$V$ hữu hạn chiều ⇒ $\dim V/W=\dim V-\dim W=\operatorname{codim}W$.</div><div class="box ex"><span class="lbl">Ví dụ (giáo trình)</span>$W$ đường thẳng qua gốc trong $\mathbb R^2$: $[x]$ = đường thẳng qua $x$ song song $W$; $\mathbb R^2/W$ = tập các đường thẳng song song $W$; $\dim=1$.</div>`,
            say: "Mệnh đề: nếu V hữu hạn chiều thì số chiều của V trên W bằng số chiều V trừ số chiều W, cũng là số đối chiều của W. Ví dụ trong giáo trình: W là đường thẳng qua gốc trong mặt phẳng. Lớp của x là đường thẳng qua x song song với W. Không gian thương là tập các đường thẳng song song với W; mỗi phần tử của nó là một đường thẳng chứ không phải một điểm. Số chiều bằng hai trừ một bằng một: thật vậy, các đường thẳng song song được đánh số bởi một tham số, chẳng hạn giao điểm với một trục." }
        ]},
        { title: "Chứng minh", kind: "proof", steps: [
          { html: R`<div class="box pf"><span class="lbl">Chứng minh</span>Lấy $e_1,\dots,e_m$ là cơ sở của một phần bù của $W$ ($V=L(e_i)\oplus W$, $m=\operatorname{codim}W$). Mọi $x$ viết duy nhất $x=x_1e_1+\cdots+x_me_m+y$, $y\in W$ ⇒ $[y]=[O]$ ⇒ $[x]=x_1[e_1]+\cdots+x_m[e_m]$, biểu diễn duy nhất ⇒ $[e_1],\dots,[e_m]$ là cơ sở của $V/W$. $\square$</div><div class="box warn"><span class="lbl">Lưu ý về giáo trình (tr. 51)</span>Tổng cuối in $x_1[e_1]+\cdots+x_n[e_n]$; đúng là $x_1[e_1]+\cdots+x_m[e_m]$.</div>`,
            say: "Chứng minh. Lấy e một đến e m là cơ sở của một phần bù của W, với m là số đối chiều. Mọi x viết duy nhất thành x một e một cộng đến x m e m cộng y, với y thuộc W. Vì y thuộc W nên lớp của y là lớp không. Do đó lớp của x bằng x một lớp e một cộng đến x m lớp e m, và biểu diễn này duy nhất. Vậy các lớp e một đến e m là cơ sở của không gian thương, có m phần tử. Lưu ý giáo trình in chỉ số n ở tổng cuối, đúng phải là m." }
        ]},
        { title: "Tóm tắt mục 3.4", kind: "summary", steps: [
          { html: R`<div class="box sum"><span class="lbl">Cần nhớ — 3.4</span>$[x]=[y]\iff x-y\in W$; $[x]=[O]\iff x\in W$. $V/W$ = “coi $W$ như 0”. $\dim V/W=\dim V-\dim W$; cơ sở: lớp của cơ sở một phần bù.</div>`,
            say: "Tóm tắt mục ba chấm bốn: hai lớp bằng nhau khi hiệu đại diện thuộc W; lớp của x bằng không khi x thuộc W. Không gian thương là coi W như bằng không. Số chiều bằng hiệu hai số chiều, và cơ sở là lớp của cơ sở một phần bù." }
        ]},
        { title: "Luyện tập mục 3.4", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài bổ sung x3 (dạng 14)</span>$W=\{p\in\mathbb R_3[X]:p(1)=0\}$. Tìm cơ sở, $\dim W$, một phần bù, $\operatorname{codim}W$ và $\dim\mathbb R_3[X]/W$.</div>`,
            say: "Bài luyện tập dạng mười bốn. W là tập các đa thức bậc không quá ba triệt tiêu tại một. Tìm cơ sở và số chiều của W, một phần bù, số đối chiều và số chiều của không gian thương.", wait: 75 },
          { html: R`<div class="step"><b class="n">B1</b><span>$p(1)=a_0+a_1+a_2+a_3=0$ ⇒ $a_0=-a_1-a_2-a_3$ ⇒ $p=a_1(X-1)+a_2(X^2-1)+a_3(X^3-1)$.</span></div><div class="step"><b class="n">B2</b><span>$X-1,X^2-1,X^3-1$ có bậc khác nhau ⇒ ĐLTT ⇒ cơ sở, $\dim W=3$.</span></div><div class="step"><b class="n">B3</b><span>Thêm đa thức hằng $1$ ⇒ cơ sở của $\mathbb R_3[X]$ ⇒ phần bù $L(1)$.</span></div><div class="ans-line">$\operatorname{codim}W=\dim\mathbb R_3[X]/W=4-3=1$.</div>`,
            say: "Lời giải. Bước một: điều kiện p của một bằng không nghĩa là tổng các hệ số bằng không, nên a không bằng trừ a một trừ a hai trừ a ba. Thay vào, p bằng a một nhân X trừ một, cộng a hai nhân X bình trừ một, cộng a ba nhân X ba trừ một. Bước hai: ba đa thức này có bậc một, hai, ba khác nhau nên độc lập, là cơ sở, số chiều W bằng ba. Bước ba: thêm đa thức hằng một thì sinh ra được một, X, X bình, X ba, nên được cơ sở của cả không gian; vậy L của một, tức các đa thức hằng, là một phần bù. Số đối chiều và số chiều không gian thương đều bằng bốn trừ ba bằng một. Ý nghĩa: mỗi lớp được xác định bởi đúng một số, là giá trị p tại một." },
          { html: R`<div class="box q"><span class="lbl">Luyện thêm (dạng 14)</span>$W=L\big((1,1,0)\big)\subset\mathbb R^3$. Tính $\dim\mathbb R^3/W$. Hai lớp $[(2,3,1)]$ và $[(0,1,1)]$ có bằng nhau không?</div>`,
            say: "Bài luyện thêm. W là đường thẳng sinh bởi một, một, không trong R ba. Tính số chiều không gian thương, và cho biết lớp của hai, ba, một và lớp của không, một, một có bằng nhau không.", wait: 40 },
          { html: R`<div class="step"><b class="n">B1</b><span>$\dim\mathbb R^3/W=3-1=2$.</span></div><div class="step"><b class="n">B2</b><span>$(2,3,1)-(0,1,1)=(2,2,0)=2(1,1,0)\in W$ ⇒ $[(2,3,1)]=[(0,1,1)]$.</span></div><div class="ans-line">$\dim=2$; hai lớp bằng nhau.</div>`,
            say: "Lời giải. Số chiều không gian thương bằng ba trừ một bằng hai. Để so sánh hai lớp, lấy hiệu hai đại diện: hai, ba, một trừ không, một, một bằng hai, hai, không, bằng hai lần một, một, không, thuộc W. Vậy hai lớp bằng nhau, dù hai vectơ khác nhau. Đó đúng là tinh thần coi W như bằng không." }
        ]}
      ]},

      /* ================= TỔNG ÔN ================= */
      { sec: "Tổng ôn", title: "Tổng ôn chương III", scenes: [
        { title: "Ôn tập", kind: "recap", steps: [
          { html: R`<table class="grid-t"><tr><th>Không gian mới</th><th>Số chiều</th></tr><tr><td>$V_1+V_2$</td><td>$\dim V_1+\dim V_2-\dim(V_1\cap V_2)$</td></tr><tr><td>$V_1\oplus V_2$</td><td>$\dim V_1+\dim V_2$</td></tr><tr><td>phần bù của $V_1$</td><td>$\operatorname{codim}V_1=\dim V-\dim V_1$</td></tr><tr><td>$V_1\times V_2$</td><td>$\dim V_1+\dim V_2$</td></tr><tr><td>$V/W$</td><td>$\dim V-\dim W$</td></tr></table>`,
            say: "Tổng ôn mục ba. Số chiều của tổng bằng tổng hai số chiều trừ số chiều giao. Tổng trực tiếp thì không phải trừ. Phần bù có số chiều bằng số đối chiều. Tích có số chiều bằng tổng. Thương có số chiều bằng hiệu." },
          { html: R`<div class="box sum"><span class="lbl">Toàn chương III</span>8 tiên đề → không gian con ($\alpha x+\beta y$) → $L(A)$ → ĐLTT (hạng = số vector) → cơ sở & $\dim$ → tọa độ (Gauss–Jordan) → hạng hệ vector (xếp dòng) → tổng, phần bù, tích, thương.</div><div class="callout">🧭 Chương IV: <b>ánh xạ tuyến tính</b> giữa các không gian vector — ma trận của ánh xạ, Ker, Im, định lý số chiều.</div>`,
            say: "Tổng ôn toàn chương ba. Bắt đầu từ tám tiên đề, ta có không gian con với tiêu chuẩn alpha x cộng beta y, không gian sinh, độc lập tuyến tính kiểm bằng hạng, cơ sở và số chiều, tọa độ tính bằng Gauss Jordan, hạng của hệ vectơ tính bằng cách xếp dòng, và cuối cùng là tổng, phần bù, tích, thương. Chương bốn sẽ nghiên cứu ánh xạ tuyến tính giữa các không gian vectơ, nơi mọi khái niệm của chương này được dùng lại liên tục. Em hãy làm các bài tập bổ sung và đề kiểm tra của chương ba. Chúc em học tốt!" }
        ]}
      ]}
    ]
  });
})();
