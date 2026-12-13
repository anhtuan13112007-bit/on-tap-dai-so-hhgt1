/* Video giải bài — Chương 4, x6: Bài bổ sung (chứng minh rank(AB) ≤ min(rank A, rank B)) */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["4/x6"] = {
    id: "g-x6", title: "Bài bổ sung — Chứng minh rank(AB) ≤ min(rank A, rank B)", icon: "🎥",
    parts: [
      /* ================= ĐỀ BÀI ================= */
      { sec: "Đề bài", title: "Đọc đề và gạch chân dữ kiện", scenes: [
        { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Bài bổ sung</span>Chứng minh $\operatorname{rank}(AB)\le\min\big(\operatorname{rank}A,\ \operatorname{rank}B\big)$ với $A\in Mat_K(m,n)$, $B\in Mat_K(n,p)$.</div>`,
            say: "Chào em. Hôm nay là một bài chứng minh, rất đáng học vì bất đẳng thức này được dùng ở khắp nơi. Đề yêu cầu: chứng minh hạng của tích A B nhỏ hơn hoặc bằng số nhỏ nhất trong hai số, hạng của A và hạng của B. Trong đó A là ma trận cỡ m nhân n và B là ma trận cỡ n nhân p. Thầy sẽ đi thật chậm, từng dòng, và chỉ ra hai cách chứng minh khác nhau." },
          { html: R`<div class="chips"><span class="chip c1">$A$: $m\times n$</span><span class="chip c2">$B$: $n\times p$</span><span class="chip c3">$AB$: $m\times p$</span></div><div class="callout">“$\le\min(a,b)$” nghĩa là <b>cả hai</b>: $\operatorname{rank}AB\le\operatorname{rank}A$ <b>và</b> $\operatorname{rank}AB\le\operatorname{rank}B$. Phải chứng minh đủ hai bất đẳng thức.</div>`,
            say: "Thầy gạch chân dữ kiện. Số cột của A bằng n và số dòng của B bằng n, nên tích A B xác định và có cỡ m nhân p. Chú ý chữ min: nhỏ hơn hoặc bằng số nhỏ nhất của hai số nghĩa là nhỏ hơn hoặc bằng cả hai số. Vậy ta phải chứng minh hai bất đẳng thức riêng biệt: hạng A B nhỏ hơn hoặc bằng hạng A, và hạng A B nhỏ hơn hoặc bằng hạng B. Thiếu một trong hai là mất điểm." },
          { html: R`<div class="box sum"><span class="lbl">Trong video này</span>Hai cách chứng minh:<br>① qua <b>ánh xạ tuyến tính</b> (Ch. IV §2.4, §1.3, Ch. III)<br>② <b>cột theo $A$, dòng theo $B$</b> (Ch. II, Ch. III)<br>Rồi ví dụ số, cách chọn nhanh nhất và các mẹo.</div>`,
            say: "Trong video này, thầy trình bày hai cách chứng minh. Cách một đi qua ánh xạ tuyến tính, dùng hạng của tích bằng số chiều của ảnh của hợp hai ánh xạ, và định lý số chiều. Cách hai đi theo ma trận: mỗi cột của A B là tổ hợp các cột của A, mỗi dòng của A B là tổ hợp các dòng của B. Sau đó là ví dụ số, so sánh để em biết chọn cách nào khi thi, và các mẹo." }
        ]}
      ]},

      /* ================= NHẬN DIỆN ================= */
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [
        { title: "Nhận ra hướng chứng minh", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Dấu hiệu</span>“Chứng minh $\operatorname{rank}(\cdot)\le\cdots$” với <b>tích</b> ma trận ⇒ Dạng 13 (hạng của tích). Hai ý tưởng chủ đạo:<br>• “ảnh của hợp ⊂ ảnh của ánh xạ ngoài”,<br>• “cột của $AB$ ∈ không gian cột của $A$”.</div>`,
            say: "Dấu hiệu nhận ra hướng chứng minh. Đề yêu cầu chứng minh một bất đẳng thức về hạng của một tích ma trận, đó là dạng mười ba, hạng của tích. Có hai ý tưởng chủ đạo. Thứ nhất, nhìn tích như hợp của hai ánh xạ, ảnh của hợp nằm trong ảnh của ánh xạ ngoài. Thứ hai, nhìn tích theo cột và theo dòng: các cột của A B nằm trong không gian sinh bởi các cột của A." },
          { html: R`<table class="mini"><tr><td><b>Cách 1</b></td><td>Qua ánh xạ tuyến tính</td><td>Ch. IV §2.4, §1.3</td></tr><tr><td><b>Cách 2</b></td><td>Cột theo $A$, dòng theo $B$</td><td>Ch. II, Ch. III</td></tr></table>`,
            say: "Vậy bài này có hai cách. Cách một dùng kiến thức chương bốn: mục hai chấm bốn về hạng, mục một chấm ba về ảnh, nhân và định lý số chiều. Cách hai dùng cách nhân ma trận theo cột và theo dòng của chương hai, và tính chất hạng dòng bằng hạng cột của chương ba. Cả hai cách cùng chứng minh hai bất đẳng thức, nhưng khác nhau ở độ dài và công cụ." },
          { html: R`<div class="box warn"><span class="lbl">Liên hệ Dạng 13</span>Bất đẳng thức này là <b>cơ sở</b> cho: “nhân với ma trận khả nghịch không đổi hạng” và $\operatorname{rank}(P^{-1}AP)=\operatorname{rank}A$.</div>`,
            say: "Một liên hệ quan trọng. Bài này là cơ sở lý thuyết cho dạng mười ba. Từ bất đẳng thức này, em suy ra được rằng nhân với ma trận khả nghịch không đổi hạng, và hạng của P mũ trừ một A P bằng hạng của A. Cách suy ra thầy đã trình bày ở video của dạng mười ba. Vì vậy em nên hiểu thật kỹ chứng minh hôm nay." }
        ]}
      ]},

      /* ================= LÝ THUYẾT ================= */
      { sec: "Lý thuyết cần dùng", title: "Nhắc lại đủ lý thuyết cho cả hai cách", scenes: [
        { title: "Lý thuyết cho Cách 1 (ánh xạ)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. IV, 1.3 &amp; 2.4</span>$L_A:K^n\to K^m$, $L_A(x)=Ax$; $\operatorname{Im}L_A=L(a_1,\dots,a_n)$ (các cột);$$\operatorname{rank}A=\dim\operatorname{Im}L_A$$</div><div class="box thm"><span class="lbl">Ch. IV, 2.3</span>$L_A\circ L_B=L_{AB}$ (tích ma trận ↔ hợp ánh xạ).</div>`,
            say: "Lý thuyết cho cách một. Mục một chấm ba và hai chấm bốn: với ma trận A cỡ m nhân n, ánh xạ L A biến x trong K n thành A x trong K m. Ảnh của L A là không gian sinh bởi các cột của A, và hạng của A bằng số chiều của ảnh. Mục hai chấm ba: tích ma trận ứng với hợp ánh xạ, L A hợp L B bằng L của A B. Từ đó hạng của A B bằng số chiều của ảnh của L A hợp L B." },
          { html: R`<div class="box thm"><span class="lbl">Định lý số chiều (Ch. IV, 1.3)</span>$f:V\to V'$ tuyến tính, $V$ hữu hạn chiều:$$\dim\operatorname{Im}f+\dim\operatorname{Ker}f=\dim V$$</div><div class="box def"><span class="lbl">Ch. III</span>$U\subset W$ không gian con ⇒ $\dim U\le\dim W$. Ảnh của không gian con qua ánh xạ tuyến tính là không gian con.</div>`,
            say: "Hai công cụ nữa. Định lý số chiều: nếu f là ánh xạ tuyến tính từ V, hữu hạn chiều, thì số chiều của ảnh cộng số chiều của nhân bằng số chiều của V. Và một kiến thức của chương ba: nếu U là không gian con của W thì số chiều của U nhỏ hơn hoặc bằng số chiều của W. Cũng nhớ rằng ảnh của một không gian con qua ánh xạ tuyến tính vẫn là một không gian con." }
        ]},
        { title: "Lý thuyết cho Cách 2 (cột và dòng)", kind: "concept", steps: [
          { html: R`<div class="box def"><span class="lbl">Ch. II — Nhân ma trận theo cột</span>Cột $j$ của $AB$ là $A\cdot b_j$ ($b_j$ = cột $j$ của $B$), và$$A\,b_j=b_{1j}a_1+b_{2j}a_2+\cdots+b_{nj}a_n$$ là một <b>tổ hợp tuyến tính các cột $a_k$ của $A$</b>.</div>`,
            say: "Lý thuyết cho cách hai. Chương hai: khi nhân ma trận theo cột, cột thứ j của A B bằng A nhân cột thứ j của B. Nếu b j là cột thứ j của B thì A nhân b j bằng b một j nhân a một, cộng b hai j nhân a hai, cộng, cộng, b n j nhân a n, trong đó a k là các cột của A. Nghĩa là mỗi cột của A B là một tổ hợp tuyến tính của các cột của A, với hệ số lấy từ cột của B." },
          { html: R`<div class="box def"><span class="lbl">Ch. II — Nhân ma trận theo dòng</span>Dòng $i$ của $AB$ $=\sum_{k=1}^{n}a_{ik}\cdot(\text{dòng }k\text{ của }B)$: một <b>tổ hợp tuyến tính các dòng của $B$</b>.</div><div class="box thm"><span class="lbl">Ch. III</span>Hạng dòng = hạng cột $=\operatorname{rank}$.</div>`,
            say: "Tương tự theo dòng: dòng thứ i của A B bằng tổng, với k chạy từ một đến n, của a i k nhân dòng thứ k của B. Tức là mỗi dòng của A B là một tổ hợp tuyến tính của các dòng của B. Cuối cùng, kiến thức của chương ba: hạng theo dòng, tức là số dòng độc lập tuyến tính tối đại, bằng hạng theo cột, và cả hai bằng hạng của ma trận. Ta sẽ cần điều này để so sánh với hạng của B." }
        ]}
      ]},

      /* ================= CÁCH 1 ================= */
      { sec: "Cách 1 — Qua ánh xạ tuyến tính", title: "$\\operatorname{rank}AB=\\dim L_A(\\operatorname{Im}L_B)$ rồi so sánh", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 1</span>Viết $\operatorname{rank}AB=\dim L_A(W)$ với $W=\operatorname{Im}L_B$. Chứng minh $\dim L_A(W)\le\dim\operatorname{Im}L_A$ và $\dim L_A(W)\le\dim W$.</div>`,
            say: "Cách một: qua ánh xạ tuyến tính. Em hãy dừng video và thử làm theo cách này trước. Viết hạng của A B bằng số chiều của L A của W, với W là ảnh của L B. Sau đó chứng minh hai bất đẳng thức: số chiều của L A của W nhỏ hơn hoặc bằng số chiều của ảnh L A, và nhỏ hơn hoặc bằng số chiều của W. Em cho mình hai phút.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Hai ánh xạ nối tiếp: $K^p\xrightarrow{L_B}K^n\xrightarrow{L_A}K^m$; hợp của chúng là $L_{AB}$.</span></div>$$L_A\circ L_B=L_{AB}:K^p\to K^m$$`,
            say: "Bước một: dựng hai ánh xạ nối tiếp. L B đi từ K p vào K n, vì B có cỡ n nhân p. L A đi từ K n vào K m, vì A có cỡ m nhân n. Số n khớp nhau nên hợp được. Hợp L A hợp L B đi từ K p vào K m và, theo mục hai chấm ba, chính là L của A B. Đây là lý do tích A B xác định và có cỡ m nhân p." },
          { html: R`<div class="step"><b class="n">2</b><span>Hạng của tích là số chiều của ảnh của hợp:</span></div>$$\operatorname{rank}AB=\dim\operatorname{Im}(L_A\circ L_B)=\dim L_A(\operatorname{Im}L_B)$$<div class="callout">Đặt $W=\operatorname{Im}L_B\subset K^n$. Khi đó $\dim W=\operatorname{rank}B$.</div>`,
            say: "Bước hai: hạng của A B bằng số chiều của ảnh của hợp. Ảnh của L A hợp L B là tập các L A của L B của x, tức là L A của ảnh của L B. Đặt W bằng ảnh của L B, là một không gian con của K n. Số chiều của W chính là hạng của B, theo định nghĩa. Vậy hạng của A B bằng số chiều của L A của W. Từ đây ta so sánh với hạng A và hạng B." },
          { html: R`<div class="step"><b class="n">3</b><span>$W\subset K^n$ ⇒ $L_A(W)\subset L_A(K^n)=\operatorname{Im}L_A$.</span></div>$$\operatorname{rank}AB=\dim L_A(W)\le\dim\operatorname{Im}L_A=\operatorname{rank}A$$`,
            say: "Bước ba: chứng minh bất đẳng thức thứ nhất. Vì W nằm trong K n nên ảnh của W qua L A nằm trong ảnh của toàn bộ K n qua L A, và đó chính là ảnh của L A. Hai không gian con lồng nhau thì số chiều của không gian nhỏ hơn không vượt quá số chiều của không gian lớn. Vậy hạng của A B nhỏ hơn hoặc bằng số chiều ảnh của L A, tức là hạng của A." },
          { html: R`<div class="step"><b class="n">4</b><span>Hạn chế $L_A$ trên $W$: $g=L_A|_W:W\to K^m$. Nhân của $g$:</span></div>$$\operatorname{Ker}g=\{x\in W:Ax=0\}=W\cap\operatorname{Ker}L_A$$<div class="callout">Ảnh của $g$ chính là $L_A(W)$.</div>`,
            say: "Bước bốn: chứng minh bất đẳng thức thứ hai. Xét ánh xạ g là L A bị hạn chế trên không gian W, từ W vào K m. Ảnh của g chính là L A của W. Nhân của g gồm các x thuộc W mà A x bằng không, tức là giao của W với nhân của L A. Ánh xạ g là tuyến tính và W hữu hạn chiều, nên ta áp dụng được định lý số chiều cho g." },
          { html: R`<div class="step"><b class="n">5</b><span>Định lý số chiều cho $g$:</span></div>$$\dim L_A(W)+\dim(W\cap\operatorname{Ker}L_A)=\dim W$$$$\dim L_A(W)=\dim W-\dim(W\cap\operatorname{Ker}L_A)\le\dim W=\operatorname{rank}B$$`,
            say: "Bước năm: định lý số chiều cho g nói rằng số chiều ảnh của g cộng số chiều nhân của g bằng số chiều của W. Chuyển vế: số chiều của L A của W bằng số chiều của W trừ số chiều của giao W với nhân L A. Số chiều không âm nên ta trừ đi một số không âm, kết quả nhỏ hơn hoặc bằng số chiều của W, mà số chiều của W là hạng của B. Vậy hạng A B nhỏ hơn hoặc bằng hạng B." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 1</span>$\operatorname{rank}AB\le\operatorname{rank}A$ <b>và</b> $\operatorname{rank}AB\le\operatorname{rank}B$ ⇒ $$\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$$Thời gian ≈ <b>3 phút</b>.</div>`,
            say: "Kết luận cách một. Ta có hai bất đẳng thức: hạng A B nhỏ hơn hoặc bằng hạng A, và hạng A B nhỏ hơn hoặc bằng hạng B. Một số nhỏ hơn hoặc bằng cả hai số thì nhỏ hơn hoặc bằng số nhỏ hơn trong hai số. Vậy hạng của A B nhỏ hơn hoặc bằng min của hạng A và hạng B. Cách này chặt chẽ và dùng đúng kiến thức chương bốn, mất khoảng ba phút." }
        ]}
      ]},

      /* ================= CÁCH 2 ================= */
      { sec: "Cách 2 — Cột theo A, dòng theo B", title: "Cột của $AB$ ∈ không gian cột của $A$; dòng của $AB$ ∈ không gian dòng của $B$", scenes: [
        { title: "Giải chậm từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Tự làm trước — Cách 2</span>Chứng minh mỗi cột của $AB$ là tổ hợp các cột của $A$ ⇒ $\operatorname{rank}AB\le\operatorname{rank}A$. Rồi làm tương tự với dòng để được $\operatorname{rank}AB\le\operatorname{rank}B$.</div>`,
            say: "Cách hai: cột theo A, dòng theo B. Em hãy dừng video và thử làm theo cách này trước. Chứng minh mỗi cột của A B là tổ hợp tuyến tính của các cột của A, từ đó suy ra hạng A B nhỏ hơn hoặc bằng hạng A. Rồi làm tương tự với các dòng để được hạng A B nhỏ hơn hoặc bằng hạng B. Câu thần chú: A B, cột theo A, dòng theo B. Em cho mình một phút rưỡi.", wait: 90 },
          { html: R`<div class="step"><b class="n">1</b><span>Cột $j$ của $AB$ là tổ hợp các cột $a_1,\dots,a_n$ của $A$:</span></div>$$(AB)_{\text{cột }j}=A\,b_j=b_{1j}a_1+\cdots+b_{nj}a_n$$`,
            say: "Bước một: lấy một cột bất kỳ của A B, cột thứ j. Theo chương hai, nó bằng A nhân b j, với b j là cột thứ j của B. Và A nhân b j bằng b một j nhân a một cộng, cộng, b n j nhân a n, trong đó a k là các cột của A. Vậy mỗi cột của A B là một tổ hợp tuyến tính của các cột của A, hệ số là các phần tử của cột j của B." },
          { html: R`<div class="step"><b class="n">2</b><span>Do đó mọi cột của $AB$ nằm trong $L(a_1,\dots,a_n)$ ⇒ các không gian sinh lồng nhau:</span></div>$$L(\text{cột của }AB)\subset L(a_1,\dots,a_n)$$$$\operatorname{rank}AB\le\operatorname{rank}A$$`,
            say: "Bước hai: mọi cột của A B đều nằm trong không gian sinh bởi các cột của A. Suy ra không gian sinh bởi các cột của A B là không gian con của không gian sinh bởi các cột của A. Không gian con thì có số chiều nhỏ hơn hoặc bằng. Mà hạng bằng số chiều của không gian sinh bởi các cột. Vậy hạng của A B nhỏ hơn hoặc bằng hạng của A. Bất đẳng thức thứ nhất xong." },
          { html: R`<div class="step"><b class="n">3</b><span>Dòng $i$ của $AB$ là tổ hợp các dòng $r_1,\dots,r_n$ của $B$:</span></div>$$(AB)_{\text{dòng }i}=a_{i1}r_1+a_{i2}r_2+\cdots+a_{in}r_n$$`,
            say: "Bước ba: bây giờ nhìn theo dòng. Dòng thứ i của A B bằng a i một nhân dòng một của B, cộng a i hai nhân dòng hai của B, cộng, cộng, a i n nhân dòng n của B. Ở đây r k là dòng thứ k của B, và hệ số là các phần tử của dòng thứ i của A. Vậy mỗi dòng của A B là một tổ hợp tuyến tính của các dòng của B." },
          { html: R`<div class="step"><b class="n">4</b><span>Không gian dòng của $AB$ ⊂ không gian dòng của $B$ ⇒ hạng dòng $AB\le$ hạng dòng $B$. Mà hạng dòng = hạng cột (Ch. III):</span></div>$$\operatorname{rank}AB\le\operatorname{rank}B$$`,
            say: "Bước bốn: mọi dòng của A B nằm trong không gian sinh bởi các dòng của B, nên hạng theo dòng của A B nhỏ hơn hoặc bằng hạng theo dòng của B. Theo chương ba, hạng theo dòng bằng hạng theo cột, và bằng hạng của ma trận. Do đó hạng của A B nhỏ hơn hoặc bằng hạng của B. Bất đẳng thức thứ hai xong. Chú ý bước này dùng đúng kết quả hạng dòng bằng hạng cột." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận Cách 2</span>$$\operatorname{rank}(AB)\le\operatorname{rank}A\ \text{ và }\ \operatorname{rank}(AB)\le\operatorname{rank}B\ \Rightarrow\ \operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$$Không cần định lý số chiều. Thời gian ≈ <b>2 phút</b>.</div>`,
            say: "Kết luận cách hai: hạng A B nhỏ hơn hoặc bằng hạng A, và nhỏ hơn hoặc bằng hạng B, nên nhỏ hơn hoặc bằng min của hai hạng. Cách này không cần ánh xạ tuyến tính, không cần định lý số chiều. Chỉ cần nhìn tích ma trận theo cột và theo dòng. Mất khoảng hai phút và rất dễ nhớ, vì chỉ có một câu thần chú duy nhất: A B, cột theo A, dòng theo B." }
        ]}
      ]},

      /* ================= MINH HỌA SỐ ================= */
      { sec: "Minh họa bằng ví dụ số", title: "Kiểm tra bất đẳng thức với số cụ thể", scenes: [
        { title: "Ba ví dụ nhỏ", kind: "practice", steps: [
          { html: R`<div class="box ex"><span class="lbl">Ví dụ 1 — dấu “=”</span>$A=\begin{pmatrix}1&0\\2&0\end{pmatrix}$ (hạng 1), $B=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ (hạng 2):$$AB=\begin{pmatrix}1&2\\2&4\end{pmatrix}$$Cột 1 của $AB$ $=1\cdot a_1+3\cdot a_2=(1,2)$ ✓. Dòng 2 của $AB$ $=2\cdot r_1+0\cdot r_2=(2,4)$ ✓.</div>`,
            say: "Ví dụ một. A là ma trận một, không; hai, không, có hạng một vì cột hai toàn không. B là ma trận một, hai; ba, bốn, có hạng hai. Tích A B bằng một, hai; hai, bốn. Kiểm tra tổ hợp cột: cột một của A B bằng một nhân a một cộng ba nhân a hai, bằng một nhân một, hai, cộng ba nhân không, không, bằng một, hai. Dòng hai của A B bằng hai nhân dòng một của B cộng không nhân dòng hai của B, bằng hai, bốn." },
          { html: R`<div class="box ok"><span class="lbl">Kiểm tra bất đẳng thức</span>$AB=\begin{pmatrix}1&2\\2&4\end{pmatrix}$: dòng 2 $=2\times$ dòng 1 ⇒ $\operatorname{rank}AB=1$.$$1\le\min(1,2)=1$$Ở đây xảy ra dấu <b>bằng</b>.</div>`,
            say: "Hạng của A B: dòng hai bằng hai lần dòng một nên chỉ có một dòng độc lập, hạng bằng một. So với min của hạng A bằng một và hạng B bằng hai, tức là bằng một. Bất đẳng thức một nhỏ hơn hoặc bằng một đúng, và ở đây xảy ra dấu bằng. Em thấy bất đẳng thức không phải lúc nào cũng chặt, nhưng cũng không phải lúc nào cũng thành dấu bằng." },
          { html: R`<div class="box ex"><span class="lbl">Ví dụ 2 — dấu “$\lt$” nghiêm ngặt</span>$N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $\operatorname{rank}N=1$:$$N\cdot N=\begin{pmatrix}0&0\\0&0\end{pmatrix},\qquad\operatorname{rank}(NN)=0\lt1=\min(1,1)$$</div><div class="callout">Hạng <b>không nhân tính</b> và có thể giảm mạnh.</div>`,
            say: "Ví dụ hai, cho thấy bất đẳng thức có thể chặt, tức là nhỏ hơn thật sự. Ma trận N có dòng một là không, một và dòng hai là không, không, hạng một. Tính N nhân N: dòng một là không nhân không cộng một nhân không bằng không, và không nhân một cộng một nhân không bằng không. Vậy N bình phương bằng ma trận không, hạng không, nhỏ hơn min một một bằng một. Hạng không nhân tính và có thể giảm." },
          { html: R`<div class="box thm"><span class="lbl">Ví dụ 3 — nhân khả nghịch</span>$B$ khả nghịch ($n\times n$, $\operatorname{rank}B=n$) ⇒ $\operatorname{rank}AB\le\min(\operatorname{rank}A,n)=\operatorname{rank}A$.<br>Áp dụng thêm cho $A=(AB)B^{-1}$ ⇒ $\operatorname{rank}A\le\operatorname{rank}AB$ ⇒ <b>dấu bằng</b>.</div>`,
            say: "Ví dụ ba, nối với dạng mười ba. Nếu B khả nghịch cỡ n nhân n thì hạng B bằng n. Bất đẳng thức cho hạng A B nhỏ hơn hoặc bằng hạng A. Mặt khác A bằng A B nhân B mũ trừ một, áp dụng bất đẳng thức lần nữa cho hạng A nhỏ hơn hoặc bằng hạng A B. Hai chiều cho dấu bằng: hạng A B bằng hạng A. Đây chính là mệnh đề nhân với ma trận khả nghịch không đổi hạng." }
        ]}
      ]},

      /* ================= CHỌN CÁCH ================= */
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [
        { title: "Bảng so sánh hai cách", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Cách</b></td><td>Chương</td><td>Thời gian</td><td>Khi nào dùng</td></tr><tr><td>① Ánh xạ</td><td>IV §2.4, §1.3, III</td><td>≈ 3 phút</td><td>Đề nhắc Im, Ker, ánh xạ</td></tr><tr><td>② Cột/dòng</td><td>II, III</td><td>≈ 2 phút</td><td>Chứng minh $\operatorname{rank}AB$</td></tr></table>`,
            say: "Bảng so sánh hai cách. Cách một, qua ánh xạ, dùng kiến thức chương bốn và chương ba, khoảng ba phút, thích hợp khi đề nhắc đến ảnh, nhân hay ánh xạ tuyến tính. Cách hai, cột theo A dòng theo B, dùng chương hai và chương ba, khoảng hai phút. Cách hai ngắn hơn, không cần định lý số chiều và cũng dễ nhớ hơn, nên đây là cách nhanh nhất cho bài này." },
          { html: R`<div class="box sum"><span class="lbl">🏆 Nên chọn khi thi</span><b>Cách 2</b>: ngắn, không cần định lý số chiều, dễ nhớ — “$AB$: cột theo $A$, dòng theo $B$”.<br>Dùng <b>Cách 1</b> khi đề yêu cầu làm theo ngôn ngữ ánh xạ ($\operatorname{Im}$, $\operatorname{Ker}$).</div><div class="callout">Nếu quên “hạng dòng = hạng cột”: chuyển vị! $\operatorname{rank}AB=\operatorname{rank}(\,{}^tB\,{}^tA)\le\operatorname{rank}\,{}^tB=\operatorname{rank}B$.</div>`,
            say: "Cách tối ưu khi thi: cách hai, vì ngắn và không cần định lý số chiều. Chỉ cần nhớ câu thần chú: A B, cột theo A, dòng theo B. Dùng cách một khi đề yêu cầu làm theo ngôn ngữ ánh xạ, hoặc khi em muốn viết chặt chẽ nhất. Một mẹo thêm: chỉ cần chứng minh một bất đẳng thức bằng cột, bất đẳng thức kia suy ra bằng chuyển vị, vì hạng A B bằng hạng của chuyển vị B nhân chuyển vị A, nhỏ hơn hoặc bằng hạng chuyển vị B bằng hạng B." },
          { html: R`<div class="box thm"><span class="lbl">Quy tắc chung cho bài tương tự</span>• Chứng minh bất đẳng thức hạng của <b>tích</b> ⇒ nhìn cột/dòng (Cách 2).<br>• Đề có $\operatorname{Im}$, $\operatorname{Ker}$, $\dim$ ⇒ ngôn ngữ ánh xạ (Cách 1).<br>• Muốn <b>dấu bằng</b> ⇒ cần ma trận khả nghịch.</div>`,
            say: "Quy tắc chung cho bài tương tự. Gặp bài chứng minh bất đẳng thức hạng của tích ma trận, nhìn theo cột và theo dòng, cách hai. Gặp đề có ảnh, nhân, số chiều, dùng ngôn ngữ ánh xạ, cách một. Và nhớ rằng muốn có dấu bằng, em cần thêm giả thiết như một trong hai ma trận khả nghịch. Chỉ với giả thiết thông thường, bất đẳng thức thôi, chưa chắc có dấu bằng, như ví dụ N bình phương bằng không." }
        ]}
      ]},

      /* ================= MẸO & BẪY ================= */
      { sec: "Mẹo & bẫy", title: "Mẹo nhìn nhanh, cách thử lại và lỗi hay gặp", scenes: [
        { title: "Mẹo nhìn nhanh và lỗi hay gặp", kind: "summary", steps: [
          { html: R`<div class="box warn"><span class="lbl">Mẹo 1 — câu thần chú</span>“$AB$ — <b>cột theo $A$</b>, <b>dòng theo $B$</b>”: cột của tích sống trong không gian cột của $A$; dòng của tích sống trong không gian dòng của $B$.</div><div class="box pf"><span class="lbl">Mẹo 2 — thử lại 15 giây</span>Cho $B=I_n$: $\operatorname{rank}A\le\min(\operatorname{rank}A,n)$ ✓ (đúng vì $\operatorname{rank}A\le n$). Cho $B=O$: $0\le\min(\cdot,0)=0$ ✓.</div>`,
            say: "Mẹo thứ nhất: nhớ câu thần chú A B, cột theo A, dòng theo B. Cột của tích nằm trong không gian cột của A, dòng của tích nằm trong không gian dòng của B. Mẹo thứ hai để thử lại trong mười lăm giây: lấy B bằng ma trận đơn vị, khi đó A B bằng A, bất đẳng thức thành hạng A nhỏ hơn hoặc bằng min của hạng A và n, đúng vì hạng A không vượt quá n. Lấy B bằng ma trận không thì cả hai vế đều bằng không, cũng đúng." },
          { html: R`<div class="box bad"><span class="lbl">Lỗi hay gặp</span>① Chỉ chứng minh $\le\operatorname{rank}A$, quên $\le\operatorname{rank}B$.<br>② Viết $\operatorname{rank}AB=\operatorname{rank}A\cdot\operatorname{rank}B$ hay $=\min$ (sai: ví dụ $N^2$).<br>③ Dùng “hạng dòng = hạng cột” mà không nêu (Cách 2, bước 4).<br>④ Ghi $\dim L_A(W)\le\dim\operatorname{Ker}L_A$ (nhầm với $\operatorname{Im}$).</div>`,
            say: "Bốn lỗi hay gặp. Một: chỉ chứng minh hạng A B nhỏ hơn hoặc bằng hạng A rồi dừng, quên bất đẳng thức với hạng B. Hai: viết hạng A B bằng tích hai hạng, hoặc bằng min của hai hạng. Cả hai đều sai, ví dụ N bình phương có hạng không. Ba: ở cách hai dùng hạng dòng bằng hạng cột mà không nêu rõ. Bốn: ở cách một viết số chiều L A của W nhỏ hơn số chiều nhân của L A, lẫn giữa ảnh và nhân. Em nhớ định lý số chiều: ảnh cộng nhân bằng số chiều của không gian nguồn." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Kết luận và ba điều cần nhớ", scenes: [
        { title: "Tổng kết", kind: "recap", steps: [
          { html: R`<div class="box ok"><span class="lbl">Kết luận</span>$$\operatorname{rank}(AB)\le\operatorname{rank}A\quad\text{và}\quad\operatorname{rank}(AB)\le\operatorname{rank}B$$$$\Rightarrow\ \operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$$</div>`,
            say: "Tổng kết. Ta đã chứng minh hạng của A B nhỏ hơn hoặc bằng hạng của A, và hạng của A B nhỏ hơn hoặc bằng hạng của B. Do đó hạng của A B nhỏ hơn hoặc bằng min của hạng A và hạng B. Cách một đi qua ánh xạ tuyến tính và định lý số chiều. Cách hai đi qua cột của A và dòng của B. Hai cách cho cùng một kết luận." },
          { html: R`<div class="box sum"><span class="lbl">Ba điều cần nhớ</span>① Phải chứng minh <b>hai</b> bất đẳng thức, không chỉ một.<br>② “$AB$: cột theo $A$, dòng theo $B$” — cách nhanh nhất (Ch. II, III).<br>③ Chỉ là “$\le$”, dấu bằng cần ma trận khả nghịch (liên hệ Dạng 13: $\operatorname{rank}(P^{-1}AP)=\operatorname{rank}A$).</div>`,
            say: "Ba điều cần nhớ. Một: bất đẳng thức với min có hai vế, phải chứng minh đủ cả hai. Hai: câu thần chú A B, cột theo A, dòng theo B, là cách nhanh nhất, dùng kiến thức chương hai và chương ba. Ba: đây chỉ là bất đẳng thức, muốn có dấu bằng cần thêm ma trận khả nghịch, và đó chính là cách ta tính hạng của P mũ trừ một A P ở dạng mười ba. Chúc em làm tốt dạng bài này. Hẹn gặp em ở video tiếp theo." }
        ]}
      ]}
    ]
  };
})();
