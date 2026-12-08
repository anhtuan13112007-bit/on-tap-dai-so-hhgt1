/* BÀI TẬP MẪU — VIDEO GIẢI CHI TIẾT ĐỀ SỐ 2 */
(function () {
  const R = String.raw;
  const E = window.DSTT.exams.find((e) => e.id === 2);
  E.video = {
    id: "de2", title: "Giải chi tiết Đề số 2", icon: "🎬",
    parts: [
      /* ================= MỞ ĐẦU ================= */
      { sec: "Mở đầu", title: "Cấu trúc đề và chiến lược 90 phút", scenes: [
        { title: "Lời chào", kind: "intro", steps: [
          { html: R`<h3>Giải chi tiết Đề số 2</h3><div class="chips"><span class="chip c1">Câu 1 · Chương 1</span><span class="chip c2">Câu 2 · Chương 0</span><span class="chip c3">Câu 3 · Chương 3</span><span class="chip c4">Câu 4 · Chương 2</span><span class="chip c5">Câu 5 · Chương 5</span><span class="chip c1">Câu 6 · Chương 4</span></div><div class="callout">6 câu · 10 điểm · 90 phút · tự luận</div>`,
            say: "Chào em. Đây là video giải chi tiết đề số hai. Đề gồm sáu câu, mười điểm, chín mươi phút. Câu một thuộc chương một, câu hai chương không, câu ba chương ba, câu bốn chương hai, câu năm chương năm, câu sáu chương bốn. Thứ tự chương được xáo trộn, nên em phải tự nhận ra dạng bài. Video giải thật chậm, từng phép tính, và giải thích vì sao ta làm như vậy." }
        ]},
        { title: "Phân bổ thời gian", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td><b>Câu</b></td><td><b>Điểm</b></td><td><b>Thời gian gợi ý</b></td></tr><tr><td>1</td><td>1,5</td><td>12 phút</td></tr><tr><td>2</td><td>1,5</td><td>12 phút</td></tr><tr><td>3</td><td>2</td><td>17 phút</td></tr><tr><td>4</td><td>2</td><td>17 phút</td></tr><tr><td>5</td><td>1,5</td><td>13 phút</td></tr><tr><td>6</td><td>1,5</td><td>13 phút</td></tr><tr><td colspan="2"><b>Soát lại</b></td><td>6 phút</td></tr></table>`,
            say: "Phân bổ thời gian: khoảng tám đến chín phút cho mỗi điểm. Câu một và câu hai, mười hai phút. Hai câu hai điểm là câu ba và câu bốn, mười bảy phút mỗi câu. Câu năm và câu sáu, mười ba phút. Tổng tám mươi tư phút, chừa sáu phút để soát lại." },
          { html: R`<div class="box warn"><span class="lbl">Chiến lược</span>① Làm câu dễ trước; câu kẹt quá 3 phút thì bỏ qua.<br>② Trình bày đủ bước: chấm theo <b>từng ý</b>.<br>③ Luôn <b>thử lại</b>.</div>`,
            say: "Ba lời khuyên: làm câu dễ trước, câu kẹt quá ba phút thì bỏ qua; trình bày đủ bước vì chấm theo từng ý; và luôn thử lại kết quả." }
        ]}
      ]},

      /* ================= CÂU 1 ================= */
      { sec: "Câu 1", title: "Tứ diện: tích hỗn hợp, thể tích, đường cao, hình chiếu, đối xứng", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 1 (1,5 điểm)</span>Trong không gian $Oxyz$ cho bốn điểm $A(1;0;2)$, $B(3;1;0)$, $C(1;2;0)$, $D(3;5;5)$.<br>a) Chứng minh rằng $A,B,C,D$ không đồng phẳng. Tính thể tích tứ diện $ABCD$ và độ dài đường cao kẻ từ $D$.<br>b) Tìm tọa độ hình chiếu vuông góc $H$ của $D$ lên mặt phẳng $(ABC)$ và tọa độ điểm $D'$ đối xứng với $D$ qua mặt phẳng $(ABC)$.</div>`,
            say: "Câu một, một phẩy năm điểm. Trong không gian cho bốn điểm: A một, không, hai; B ba, một, không; C một, hai, không; D ba, năm, năm. Câu a: chứng minh bốn điểm không đồng phẳng, tính thể tích tứ diện và độ dài đường cao kẻ từ D. Câu b: tìm hình chiếu vuông góc H của D lên mặt phẳng A B C, và điểm D phẩy đối xứng với D qua mặt phẳng đó." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="chips"><span class="chip c1">Tích hữu hướng 3.6</span><span class="chip c2">Tích hỗn hợp 3.7</span><span class="chip c3">Khoảng cách 4.3</span></div><div class="box thm"><span class="lbl">Chương 1</span>$A,B,C,D$ đồng phẳng $\iff[\overrightarrow{AB},\overrightarrow{AC}]\cdot\overrightarrow{AD}=0$.<br>$V=\dfrac16\big|[\overrightarrow{AB},\overrightarrow{AC}]\cdot\overrightarrow{AD}\big|$; $S_{ABC}=\dfrac12\big\|[\overrightarrow{AB},\overrightarrow{AC}]\big\|$; $h=\dfrac{3V}{S_{ABC}}$.<br>$[\overrightarrow{AB},\overrightarrow{AC}]$ là vector pháp tuyến của $(ABC)$.</div>`,
            say: "Dạng chương một. Bốn điểm đồng phẳng khi tích hỗn hợp của A B, A C, A D bằng không. Thể tích tứ diện bằng một phần sáu trị tuyệt đối của tích hỗn hợp. Diện tích tam giác A B C bằng một nửa độ dài tích hữu hướng, và đường cao bằng ba lần thể tích chia diện tích đáy. Tích hữu hướng của A B và A C còn là vectơ pháp tuyến của mặt phẳng A B C." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu a — tự làm trước</span>Tính $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$, tích hữu hướng, tích hỗn hợp, $V$, $h$.</div>`,
            say: "Em hãy dừng lại tự làm câu a: tính ba vectơ A B, A C, A D, tích hữu hướng, tích hỗn hợp, rồi thể tích và đường cao. Làm xong bấm Tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Tọa độ vector bằng điểm cuối trừ điểm đầu:</span></div>$$\overrightarrow{AB}=(2;1;-2),\ \overrightarrow{AC}=(0;2;-2),\ \overrightarrow{AD}=(2;5;3)$$`,
            say: "Bước một: A B bằng ba trừ một, một trừ không, không trừ hai, tức hai, một, trừ hai. A C bằng một trừ một, hai trừ không, không trừ hai, tức không, hai, trừ hai. A D bằng ba trừ một, năm trừ không, năm trừ hai, tức hai, năm, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Tích hữu hướng $[\overrightarrow{AB},\overrightarrow{AC}]$:</span></div>$$\begin{vmatrix}1&-2\\2&-2\end{vmatrix}=-2+4=2,\qquad\begin{vmatrix}2&1\\0&2\end{vmatrix}=4$$$$\text{giữa: }\begin{vmatrix}-2&2\\-2&0\end{vmatrix}=0+4=4\ \Rightarrow\ [\overrightarrow{AB},\overrightarrow{AC}]=(2;4;4)$$`,
            say: "Bước hai: tích hữu hướng. Thành phần đầu là định thức của y và z: một nhân trừ hai trừ trừ hai nhân hai, bằng hai. Thành phần cuối là định thức của x và y: hai nhân hai trừ một nhân không, bằng bốn. Thành phần giữa, chú ý, là định thức của cột z rồi cột x: trừ hai nhân không trừ hai nhân trừ hai, bằng bốn. Vậy tích hữu hướng bằng hai, bốn, bốn." },
          { html: R`<div class="step"><b class="n">3</b><span>Tích hỗn hợp:</span></div>$$[\overrightarrow{AB},\overrightarrow{AC}]\cdot\overrightarrow{AD}=2\cdot2+4\cdot5+4\cdot3=36\neq0$$<div class="box ok">⇒ $A,B,C,D$ <b>không đồng phẳng</b>.</div>`,
            say: "Bước ba: nhân vô hướng với A D: hai nhân hai, cộng bốn nhân năm, cộng bốn nhân ba, bằng bốn cộng hai mươi cộng mười hai, bằng ba mươi sáu. Khác không, nên bốn điểm không đồng phẳng." },
          { html: R`<div class="step"><b class="n">4</b><span>Thể tích tứ diện $=\frac16$ thể tích hình hộp:</span></div>$$V_{ABCD}=\dfrac16\cdot|36|=6$$`,
            say: "Bước bốn: tích hỗn hợp cho thể tích hình hộp dựng trên ba cạnh. Tứ diện bằng một phần sáu hình hộp, nên thể tích bằng ba mươi sáu chia sáu bằng sáu." },
          { html: R`<div class="step"><b class="n">5</b><span>Diện tích đáy rồi đường cao:</span></div>$$S_{ABC}=\dfrac12\sqrt{2^2+4^2+4^2}=\dfrac12\cdot6=3$$$$h_D=\dfrac{3V}{S_{ABC}}=\dfrac{18}{3}=6$$`,
            say: "Bước năm: diện tích tam giác A B C bằng một nửa căn của bốn cộng mười sáu cộng mười sáu, bằng một nửa căn ba mươi sáu, bằng ba. Đường cao từ D bằng ba lần thể tích chia diện tích đáy, tức mười tám chia ba bằng sáu. Vậy thể tích bằng sáu, đường cao bằng sáu." },
          { html: R`<div class="box q"><span class="lbl">Câu b — tự làm trước</span>Viết phương trình $(ABC)$, đường thẳng qua $D$ vuông góc $(ABC)$, tìm giao điểm $H$.</div>`,
            say: "Sang câu b. Ý tưởng: viết phương trình mặt phẳng A B C, viết đường thẳng qua D vuông góc với mặt phẳng, giao điểm của chúng là H. Em thử tự làm.", wait: 30 },
          { html: R`<div class="step"><b class="n">6</b><span>Pháp tuyến $\vec n=\frac12(2;4;4)=(1;2;2)$; qua $A(1;0;2)$:</span></div>$$(x-1)+2y+2(z-2)=0\iff x+2y+2z-5=0$$<div class="callout">Thử $B$: $3+2+0-5=0$ ✓. Thử $C$: $1+4+0-5=0$ ✓.</div>`,
            say: "Bước sáu: lấy pháp tuyến n bằng một nửa tích hữu hướng, tức một, hai, hai, cho số gọn. Mặt phẳng qua A: x trừ một cộng hai y cộng hai nhân z trừ hai bằng không, khai triển được x cộng hai y cộng hai z trừ năm bằng không. Thử B: ba cộng hai cộng không trừ năm bằng không. Thử C: một cộng bốn cộng không trừ năm bằng không. Cả hai đúng." },
          { html: R`<div class="step"><b class="n">7</b><span>Kiểm tra đường cao bằng công thức khoảng cách:</span></div>$$d(D,(ABC))=\dfrac{|3+10+10-5|}{\sqrt{1+4+4}}=\dfrac{18}{3}=6\ ✓$$`,
            say: "Bước bảy: kiểm tra chéo kết quả câu a bằng công thức khoảng cách từ D đến mặt phẳng: ba cộng mười cộng mười trừ năm bằng mười tám, chia căn chín bằng ba, được sáu. Khớp với đường cao đã tính, nên phương trình mặt phẳng đúng." },
          { html: R`<div class="step"><b class="n">8</b><span>Đường thẳng qua $D$ vuông góc $(ABC)$ nhận $\vec n$ làm vector chỉ phương:</span></div>$$x=3+k,\quad y=5+2k,\quad z=5+2k$$`,
            say: "Bước tám: đường thẳng qua D vuông góc với mặt phẳng nhận pháp tuyến một, hai, hai làm vectơ chỉ phương. Phương trình tham số: x bằng ba cộng k, y bằng năm cộng hai k, z bằng năm cộng hai k." },
          { html: R`<div class="step"><b class="n">9</b><span>Thế vào phương trình mặt phẳng để tìm $k$:</span></div>$$(3+k)+2(5+2k)+2(5+2k)-5=18+9k=0\Rightarrow k=-2$$`,
            say: "Bước chín: thế vào mặt phẳng. Hằng số: ba cộng mười cộng mười trừ năm bằng mười tám. Hệ số k: một cộng bốn cộng bốn bằng chín. Vậy mười tám cộng chín k bằng không, suy ra k bằng trừ hai." },
          { html: R`<div class="step"><b class="n">10</b><span>Thay $k=-2$: $H(3-2;\,5-4;\,5-4)=H(1;1;1)$.</span></div><div class="step"><b class="n">11</b><span>$H$ là trung điểm $DD'$ ⇒ $D'=2H-D$:</span></div>$$D'=(2-3;\ 2-5;\ 2-5)=(-1;-3;-3)$$`,
            say: "Bước mười: thay k bằng trừ hai, H bằng một, một, một. Bước mười một: điểm đối xứng với D qua mặt phẳng thì H là trung điểm của D D phẩy, nên D phẩy bằng hai H trừ D, tức hai trừ ba, hai trừ năm, hai trừ năm, bằng trừ một, trừ ba, trừ ba." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>a) Không đồng phẳng; $V=6$; $h_D=6$.<br>b) $H(1;1;1)$, $D'(-1;-3;-3)$.</div>`,
            say: "Đáp số: câu a, thể tích bằng sáu, đường cao bằng sáu. Câu b, H bằng một, một, một; D phẩy bằng trừ một, trừ ba, trừ ba." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Tính đúng $[\overrightarrow{AB},\overrightarrow{AC}]$</td><td>0,25</td></tr><tr><td>Tích hỗn hợp $\ne0$ ⇒ không đồng phẳng</td><td>0,25</td></tr><tr><td>$V=6$, $h=6$</td><td>0,25</td></tr><tr><td>Phương trình $(ABC)$</td><td>0,25</td></tr><tr><td>Tìm $H$</td><td>0,25</td></tr><tr><td>Tìm $D'$</td><td>0,25</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Sai dấu thành phần giữa của tích hữu hướng. ② Quên hệ số $\frac16$ (thể tích tứ diện). ③ Nhầm $D'=H-D$ thay vì $2H-D$.</div>`,
            say: "Thang điểm: sáu ý, mỗi ý không phẩy hai mươi lăm: tích hữu hướng, tích hỗn hợp khác không, thể tích và đường cao, phương trình mặt phẳng, điểm H, điểm D phẩy. Ba bẫy: sai dấu thành phần giữa của tích hữu hướng; quên hệ số một phần sáu của thể tích tứ diện; và tính D phẩy bằng H trừ D thay vì hai H trừ D." }
        ]}
      ]},

      /* ================= CÂU 2 ================= */
      { sec: "Câu 2", title: "Số phức: dạng lượng giác, de Moivre, căn bậc n", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 2 (1,5 điểm)</span>a) Tính $w=\left(\dfrac{1+i\sqrt3}{1-i}\right)^{24}$.<br>b) Giải phương trình $z^4=-8+8\sqrt3\,i$ trên $\mathbb C$ (viết các nghiệm dưới dạng đại số) và cho biết các điểm biểu diễn nghiệm tạo thành hình gì trên mặt phẳng phức.</div>`,
            say: "Câu hai, một phẩy năm điểm. Câu a: tính w bằng một cộng i căn ba chia một trừ i, tất cả mũ hai mươi bốn. Câu b: giải phương trình z mũ bốn bằng trừ tám cộng tám căn ba i trên tập số phức, viết nghiệm dưới dạng đại số, và cho biết các điểm biểu diễn nghiệm tạo thành hình gì trên mặt phẳng phức." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chương 0 — mục 2.3, 2.4, 2.5</span>$z=r(\cos\varphi+i\sin\varphi)$, $r=|z|$.<br>Chia: chia modul, <b>trừ</b> argument. De Moivre: $z^n=r^n(\cos n\varphi+i\sin n\varphi)$.<br>Căn bậc $n$: $\sqrt[n]r\Big(\cos\dfrac{\varphi+k2\pi}n+i\sin\dfrac{\varphi+k2\pi}n\Big)$, $k=0,\dots,n-1$.</div>`,
            say: "Dạng chương không về số phức. Lũy thừa bậc cao thì đổi sang dạng lượng giác: chia hai số phức thì chia modul và trừ argument; công thức de Moivre cho z mũ n bằng r mũ n nhân cos n phi cộng i sin n phi. Căn bậc n của số phức có đúng n giá trị, modul là căn bậc n của r, argument là phi cộng k hai pi chia n, với k từ không đến n trừ một." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu a — tự làm trước</span>Đổi $1+i\sqrt3$ và $1-i$ sang dạng lượng giác, chia, rồi nâng lũy thừa 24.</div>`,
            say: "Em hãy dừng lại tự làm câu a: đổi tử và mẫu sang dạng lượng giác, chia, rồi dùng de Moivre với số mũ hai mươi bốn. Làm xong bấm Tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>$1+i\sqrt3$: modul $\sqrt{1+3}=2$, $\cos\varphi=\frac12$, $\sin\varphi=\frac{\sqrt3}2$:</span></div>$$1+i\sqrt3=2\Big(\cos\frac\pi3+i\sin\frac\pi3\Big)$$`,
            say: "Bước một: số một cộng i căn ba có modul căn của một cộng ba bằng hai. Chia phần thực và phần ảo cho modul: cos phi bằng một phần hai, sin phi bằng căn ba trên hai, nên phi bằng pi trên ba." },
          { html: R`<div class="step"><b class="n">2</b><span>$1-i$: modul $\sqrt2$, $\cos\varphi=\frac1{\sqrt2}$, $\sin\varphi=-\frac1{\sqrt2}$:</span></div>$$1-i=\sqrt2\Big(\cos\big(-\frac\pi4\big)+i\sin\big(-\frac\pi4\big)\Big)$$`,
            say: "Bước hai: số một trừ i có modul căn hai. Cos phi bằng một trên căn hai, sin phi bằng trừ một trên căn hai, nên argument bằng trừ pi trên bốn. Chú ý dấu trừ, vì điểm này nằm ở góc phần tư thứ tư." },
          { html: R`<div class="step"><b class="n">3</b><span>Chia: chia modul, <b>trừ</b> argument (mục 2.4):</span></div>$$\frac{1+i\sqrt3}{1-i}=\sqrt2\Big(\cos\big(\tfrac\pi3+\tfrac\pi4\big)+i\sin\big(\tfrac\pi3+\tfrac\pi4\big)\Big)=\sqrt2\Big(\cos\frac{7\pi}{12}+i\sin\frac{7\pi}{12}\Big)$$`,
            say: "Bước ba: chia. Modul bằng hai chia căn hai bằng căn hai. Argument bằng pi trên ba trừ trừ pi trên bốn, tức pi trên ba cộng pi trên bốn, quy đồng bằng bảy pi trên mười hai." },
          { html: R`<div class="step"><b class="n">4</b><span>De Moivre với mũ $24$:</span></div>$$w=(\sqrt2)^{24}\Big(\cos\big(24\cdot\tfrac{7\pi}{12}\big)+i\sin\big(24\cdot\tfrac{7\pi}{12}\big)\Big)=2^{12}(\cos14\pi+i\sin14\pi)$$<div class="box ok">$14\pi$ là bội của $2\pi$ ⇒ $\cos14\pi=1$, $\sin14\pi=0$ ⇒ $w=4096$.</div>`,
            say: "Bước bốn: căn hai mũ hai mươi bốn bằng hai mũ mười hai bằng bốn nghìn không trăm chín mươi sáu. Argument mới bằng hai mươi bốn nhân bảy pi trên mười hai, bằng mười bốn pi. Mười bốn pi là bội của hai pi nên cos bằng một, sin bằng không. Vậy w bằng bốn nghìn không trăm chín mươi sáu." },
          { html: R`<div class="box q"><span class="lbl">Câu b — tự làm trước</span>Đổi $-8+8\sqrt3 i$ sang dạng lượng giác rồi dùng công thức căn bậc 4.</div>`,
            say: "Câu b. Em thử đổi vế phải sang dạng lượng giác, rồi viết công thức căn bậc bốn với k bằng không, một, hai, ba.", wait: 30 },
          { html: R`<div class="step"><b class="n">5</b><span>$|-8+8\sqrt3 i|=\sqrt{64+192}=16$; $\cos\varphi=-\frac12$, $\sin\varphi=\frac{\sqrt3}2$ ⇒ $\varphi=\frac{2\pi}3$.</span></div>$$-8+8\sqrt3\,i=16\Big(\cos\frac{2\pi}3+i\sin\frac{2\pi}3\Big)$$`,
            say: "Bước năm: modul bằng căn của sáu mươi tư cộng một trăm chín mươi hai, bằng căn hai trăm năm mươi sáu, bằng mười sáu. Cos phi bằng trừ một phần hai, sin phi bằng căn ba trên hai: điểm nằm ở góc phần tư thứ hai, phi bằng hai pi trên ba." },
          { html: R`<div class="step"><b class="n">6</b><span>Căn bậc 4 (mục 2.5): $\sqrt[4]{16}=2$, argument $\dfrac{\frac{2\pi}3+k2\pi}4$:</span></div>$$z_k=2\Big(\cos\big(\tfrac\pi6+\tfrac{k\pi}2\big)+i\sin\big(\tfrac\pi6+\tfrac{k\pi}2\big)\Big),\ k=0,1,2,3$$`,
            say: "Bước sáu: áp dụng công thức căn bậc bốn. Modul bằng căn bậc bốn của mười sáu bằng hai. Argument bằng hai pi trên ba cộng k hai pi, tất cả chia bốn, bằng pi trên sáu cộng k pi trên hai. Vậy bốn nghiệm cách đều nhau pi trên hai." },
          { html: R`<div class="step"><b class="n">7</b><span>$k=0$: góc $\frac\pi6$; $k=1$: góc $\frac{2\pi}3$:</span></div>$$z_0=2\Big(\frac{\sqrt3}2+\frac12i\Big)=\sqrt3+i,\qquad z_1=2\Big(-\frac12+\frac{\sqrt3}2i\Big)=-1+\sqrt3\,i$$`,
            say: "Bước bảy: với k bằng không, góc pi trên sáu, cos bằng căn ba trên hai, sin bằng một nửa, nên z không bằng căn ba cộng i. Với k bằng một, góc hai pi trên ba, cos bằng trừ một nửa, sin bằng căn ba trên hai, nên z một bằng trừ một cộng căn ba i." },
          { html: R`<div class="step"><b class="n">8</b><span>$k=2$: góc $\frac{7\pi}6$; $k=3$: góc $\frac{5\pi}3$:</span></div>$$z_2=2\Big(-\frac{\sqrt3}2-\frac12i\Big)=-\sqrt3-i,\qquad z_3=2\Big(\frac12-\frac{\sqrt3}2i\Big)=1-\sqrt3\,i$$`,
            say: "Bước tám: với k bằng hai, góc bảy pi trên sáu, cos bằng trừ căn ba trên hai, sin bằng trừ một nửa, nên z hai bằng trừ căn ba trừ i. Với k bằng ba, góc năm pi trên ba, cos bằng một nửa, sin bằng trừ căn ba trên hai, nên z ba bằng một trừ căn ba i. Để ý z hai bằng trừ z không, z ba bằng trừ z một." },
          { html: R`<div class="step"><b class="n">9</b><span>Thử lại $z_0$:</span></div>$$(\sqrt3+i)^2=2+2\sqrt3\,i,\qquad(2+2\sqrt3\,i)^2=4-12+8\sqrt3\,i=-8+8\sqrt3\,i\ ✓$$`,
            say: "Bước chín: thử lại với z không. Bình phương căn ba cộng i bằng ba trừ một cộng hai căn ba i, tức hai cộng hai căn ba i. Bình phương tiếp được bốn trừ mười hai cộng tám căn ba i, bằng trừ tám cộng tám căn ba i. Đúng bằng vế phải." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số</span>$w=4096$; $z\in\{\sqrt3+i;\ -1+\sqrt3 i;\ -\sqrt3-i;\ 1-\sqrt3 i\}$: cùng modul $2$, argument cách đều $\frac\pi2$ ⇒ <b>bốn đỉnh một hình vuông</b> nội tiếp đường tròn tâm $O$ bán kính $2$ (cạnh $2\sqrt2$).</div>`,
            say: "Kết luận. Bốn nghiệm có cùng modul bằng hai và argument cách đều nhau pi trên hai, nên là bốn đỉnh của một hình vuông nội tiếp đường tròn tâm O bán kính hai, cạnh dài hai căn hai. Đáp số: w bằng bốn nghìn không trăm chín mươi sáu, và bốn nghiệm như trên màn hình." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Dạng lượng giác của $1+i\sqrt3$ và $1-i$</td><td>0,25</td></tr><tr><td>de Moivre, $w=4096$</td><td>0,5</td></tr><tr><td>Dạng lượng giác của $-8+8\sqrt3i$, công thức căn bậc 4</td><td>0,25</td></tr><tr><td>Bốn nghiệm dạng đại số đúng</td><td>0,25</td></tr><tr><td>Nhận xét hình vuông</td><td>0,25</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Quên dấu trừ của argument của $1-i$. ② Chọn sai argument khi $\cos\lt0$ (góc phần tư 2, 3). ③ Chỉ ghi $k=0$, thiếu nghiệm.</div>`,
            say: "Thang điểm: dạng lượng giác của tử và mẫu không phẩy hai mươi lăm; de Moivre ra bốn nghìn không trăm chín mươi sáu không phẩy năm; dạng lượng giác của vế phải và công thức căn không phẩy hai mươi lăm; bốn nghiệm đại số không phẩy hai mươi lăm; nhận xét hình vuông không phẩy hai mươi lăm. Bẫy: quên dấu trừ argument của một trừ i; chọn sai argument ở góc phần tư hai, ba; và chỉ ghi một nghiệm." }
        ]}
      ]},

      /* ================= CÂU 3 ================= */
      { sec: "Câu 3", title: "Tổng và giao của hai không gian con", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 3 (2 điểm)</span>Trong $\mathbb R^4$ cho $W_1=L(a_1,a_2,a_3)$ với $a_1=(1,-1,0,2)$, $a_2=(3,0,3,3)$, $a_3=(5,-2,3,7)$ và$$W_2=\{(x_1,x_2,x_3,x_4)\in\mathbb R^4:\ x_1+x_2-x_3=0,\ x_2-x_4=0\}.$$a) Tìm một cơ sở và số chiều của $W_1$ và của $W_2$.<br>b) Tìm một cơ sở và số chiều của $W_1+W_2$ và của $W_1\cap W_2$.</div>`,
            say: "Câu ba, hai điểm. Trong R bốn cho W một là không gian sinh bởi ba vectơ: a một bằng một, trừ một, không, hai; a hai bằng ba, không, ba, ba; a ba bằng năm, trừ hai, ba, bảy. W hai là tập các vectơ thỏa hai phương trình: x một cộng x hai trừ x ba bằng không, và x hai trừ x bốn bằng không. Câu a: tìm cơ sở và số chiều của W một và W hai. Câu b: cơ sở và số chiều của tổng và giao." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chương 3 — mục 1.2, 1.3, 2.6, 3.1, 3.2</span>• Cho bằng <b>hệ sinh</b> ⇒ khử Gauss các dòng, đếm dòng khác 0.<br>• Cho bằng <b>phương trình</b> ⇒ giải hệ thuần nhất, ẩn tự do sinh cơ sở.<br>• $W_1+W_2=L(\text{cơ sở }W_1\cup\text{cơ sở }W_2)$.<br>• $\dim(W_1\cap W_2)=\dim W_1+\dim W_2-\dim(W_1+W_2)$.</div>`,
            say: "Dạng chương ba. Không gian cho bằng hệ sinh thì khử Gauss các dòng, số dòng khác không là số chiều. Không gian cho bằng phương trình thì giải hệ thuần nhất, các ẩn tự do sinh ra cơ sở. Tổng của hai không gian là không gian sinh bởi hợp hai cơ sở. Và công thức số chiều: số chiều của giao bằng tổng hai số chiều trừ số chiều của tổng." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu a — tự làm trước</span>Khử Gauss ba vector của $W_1$; giải hệ của $W_2$.</div>`,
            say: "Em hãy dừng lại làm câu a: khử Gauss ba vectơ sinh của W một, và giải hệ phương trình xác định W hai để tìm cơ sở. Làm xong bấm Tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Xếp $a_1,a_2,a_3$ thành dòng, trụ là $a_1$:</span></div>$$D_2-3D_1=(0,3,3,-3),\qquad D_3-5D_1=(0,3,3,-3)$$`,
            say: "Bước một: xếp ba vectơ thành dòng. Dòng hai trừ ba lần dòng một: ba trừ ba bằng không, không cộng ba bằng ba, ba trừ không bằng ba, ba trừ sáu bằng trừ ba. Dòng ba trừ năm lần dòng một: năm trừ năm, trừ hai cộng năm bằng ba, ba, bảy trừ mười bằng trừ ba. Hai kết quả giống nhau." },
          { html: R`<div class="step"><b class="n">2</b><span>$D_3-D_2=0$ ⇒ hạng $=2$ và $a_3=2a_1+a_2$.</span></div><div class="box ok">$W_1=L(a_1,a_2)$, $a_1,a_2$ không tỉ lệ ⇒ ĐLTT ⇒ cơ sở $\{(1,-1,0,2),(3,0,3,3)\}$, $\dim W_1=2$.</div>`,
            say: "Bước hai: dòng ba trừ dòng hai bằng không, nên hạng bằng hai, và a ba bằng hai a một cộng a hai. Thử: hai nhân một, trừ một, không, hai, cộng ba, không, ba, ba, bằng năm, trừ hai, ba, bảy. Đúng. Vậy W một có cơ sở a một, a hai, vì hai vectơ này không tỉ lệ, số chiều bằng hai." },
          { html: R`<div class="step"><b class="n">3</b><span>$W_2$: từ hệ, $x_4=x_2$ và $x_3=x_1+x_2$ với $x_1,x_2$ tự do:</span></div>$$(x_1,x_2,x_1+x_2,x_2)=x_1(1,0,1,0)+x_2(0,1,1,1)$$`,
            say: "Bước ba: giải hệ cho W hai. Hai phương trình, bốn ẩn, nên có hai ẩn tự do là x một và x hai. Từ phương trình thứ hai, x bốn bằng x hai. Từ phương trình thứ nhất, x ba bằng x một cộng x hai. Tách theo x một và x hai." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số a)</span>$W_1$: cơ sở $\{(1,-1,0,2),(3,0,3,3)\}$, $\dim=2$.<br>$W_2$: cơ sở $\{b_1=(1,0,1,0),\ b_2=(0,1,1,1)\}$ (ĐLTT vì nhìn hai tọa độ đầu), $\dim=2$.</div>`,
            say: "Đáp số câu a: W một có cơ sở a một, a hai, số chiều hai. W hai có cơ sở b một bằng một, không, một, không, và b hai bằng không, một, một, một. Hai vectơ độc lập tuyến tính vì nhìn hai tọa độ đầu. Số chiều bằng hai." },
          { html: R`<div class="box q"><span class="lbl">Câu b — tự làm trước</span>Khử Gauss hệ $a_1,a_2,b_1,b_2$ để tìm $\dim(W_1+W_2)$.</div>`,
            say: "Câu b. Em thử khử Gauss bốn vectơ a một, a hai, b một, b hai để tìm số chiều của tổng.", wait: 30 },
          { html: R`<div class="step"><b class="n">4</b><span>$W_1+W_2=L(a_1,a_2,b_1,b_2)$. Dòng: $a_1$, $\frac13(a_2-3a_1)=(0,1,1,-1)$, $b_1$, $b_2$.</span></div>$$b_1-a_1=(0,1,1,-2)$$`,
            say: "Bước bốn: tổng sinh bởi bốn vectơ. Lấy a một làm trụ. Vectơ a hai trừ ba a một chia ba bằng không, một, một, trừ một. Còn b một trừ a một bằng không, một, một, trừ hai." },
          { html: R`<div class="step"><b class="n">5</b><span>Trụ mới $(0,1,1,-1)$:</span></div>$$(0,1,1,-2)-(0,1,1,-1)=(0,0,0,-1),\qquad b_2-(0,1,1,-1)=(0,0,0,2)$$$$(0,0,0,2)+2(0,0,0,-1)=0$$`,
            say: "Bước năm: trừ cho vectơ trụ không, một, một, trừ một. Vectơ thứ nhất còn không, không, không, trừ một. Vectơ b hai trừ trụ còn không, không, không, hai. Cộng hai lần vectơ trước vào, được không. Hạng bằng ba." },
          { html: R`<div class="step"><b class="n">6</b><span>$\dim(W_1+W_2)=3$, cơ sở $\{a_1,a_2,b_1\}$. Công thức số chiều (mục 3.2):</span></div>$$\dim(W_1\cap W_2)=2+2-3=1$$`,
            say: "Bước sáu: số chiều của tổng bằng ba, một cơ sở là a một, a hai, b một. Theo công thức số chiều, giao có số chiều hai cộng hai trừ ba bằng một. Bây giờ ta tìm một vectơ cụ thể của giao." },
          { html: R`<div class="step"><b class="n">7</b><span>$x\in W_1\iff x=\alpha a_1+\beta a_2$:</span></div>$$x=(\alpha+3\beta,\ -\alpha,\ 3\beta,\ 2\alpha+3\beta)$$`,
            say: "Bước bảy: vectơ tùy ý của W một là anpha a một cộng bêta a hai, có tọa độ: anpha cộng ba bêta, trừ anpha, ba bêta, hai anpha cộng ba bêta. Ép nó thỏa hai phương trình của W hai." },
          { html: R`<div class="step"><b class="n">8</b><span>Thế vào hai phương trình của $W_2$:</span></div>$$x_1+x_2-x_3=(\alpha+3\beta)-\alpha-3\beta=0\ \text{(luôn đúng)}$$$$x_2-x_4=-\alpha-(2\alpha+3\beta)=-3(\alpha+\beta)=0\iff\beta=-\alpha$$`,
            say: "Bước tám: phương trình thứ nhất: anpha cộng ba bêta trừ anpha trừ ba bêta bằng không, luôn đúng. Phương trình thứ hai: trừ anpha trừ hai anpha trừ ba bêta, bằng trừ ba nhân anpha cộng bêta, bằng không, suy ra bêta bằng trừ anpha." },
          { html: R`<div class="step"><b class="n">9</b><span>$x=\alpha(a_1-a_2)=\alpha(-2,-1,-3,-1)$ ⇒ cơ sở $(2,1,3,1)$.</span></div><div class="callout">Thử: $2+1-3=0$ ✓, $1-1=0$ ✓.</div>`,
            say: "Bước chín: với bêta bằng trừ anpha, x bằng anpha nhân a một trừ a hai, bằng anpha nhân trừ hai, trừ một, trừ ba, trừ một. Lấy anpha bằng trừ một, được hai, một, ba, một. Thử vào hai phương trình: hai cộng một trừ ba bằng không, một trừ một bằng không. Đúng." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số b)</span>$\dim(W_1+W_2)=3$, cơ sở $\{a_1,a_2,b_1\}$; $\dim(W_1\cap W_2)=1$, cơ sở $\{(2,1,3,1)\}$.</div><div class="callout">💡 Mọi $a_1,a_2,b_1,b_2$ đều thỏa $x_1+x_2-x_3=0$ ⇒ $W_1+W_2$ là siêu phẳng $\{x_1+x_2-x_3=0\}$ (3 chiều).</div>`,
            say: "Đáp số câu b. Một cách kiểm tra nhanh: cả bốn vectơ đều thỏa x một cộng x hai trừ x ba bằng không, nên tổng nằm trong siêu phẳng này, mà siêu phẳng có số chiều ba bằng số chiều của tổng, nên trùng nhau." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Cơ sở, số chiều $W_1$</td><td>0,5</td></tr><tr><td>Cơ sở, số chiều $W_2$</td><td>0,5</td></tr><tr><td>Cơ sở, số chiều $W_1+W_2$</td><td>0,5</td></tr><tr><td>Cơ sở, số chiều $W_1\cap W_2$</td><td>0,5</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Lấy cả $a_1,a_2,a_3$ làm cơ sở mà không phát hiện $a_3$ phụ thuộc. ② Cho $W_1\cap W_2$ chỉ bằng $\{0\}$ khi chưa tính. ③ Quên thử lại vào phương trình của $W_2$.</div>`,
            say: "Thang điểm: bốn ý, mỗi ý nửa điểm: W một, W hai, tổng, giao, mỗi ý gồm cả cơ sở và số chiều. Ba bẫy: lấy cả ba vectơ a một, a hai, a ba làm cơ sở mà không phát hiện a ba phụ thuộc; cho giao bằng không mà chưa tính; và quên thử vectơ vào hai phương trình của W hai." }
        ]}
      ]},

      /* ================= CÂU 4 ================= */
      { sec: "Câu 4", title: "Ma trận ngược bằng Gauss–Jordan – phương trình ma trận", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 4 (2 điểm)</span>Cho các ma trận $A=\begin{pmatrix}1&1&0&2\\2&3&1&4\\1&2&2&3\\0&1&2&2\end{pmatrix}$ và $B=\begin{pmatrix}1&0&1&0\\0&1&0&1\end{pmatrix}$.<br>a) Chứng minh $A$ khả nghịch và tìm $A^{-1}$ bằng phương pháp Gauss–Jordan.<br>b) Tìm ma trận $X$ thỏa mãn $XA=B$.</div>`,
            say: "Câu bốn, hai điểm. Cho ma trận A cấp bốn nhân bốn, các dòng là: một, một, không, hai; hai, ba, một, bốn; một, hai, hai, ba; không, một, hai, hai. Và ma trận B cấp hai nhân bốn: một, không, một, không; không, một, không, một. Câu a: chứng minh A khả nghịch và tìm A nghịch đảo bằng Gauss Jordan. Câu b: tìm ma trận X thỏa X nhân A bằng B." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chương 2 — mục 2.4, 3.7</span>Gauss–Jordan: biến đổi sơ cấp <b>dòng</b> trên $(A\mid I_4)$ đến khi vế trái là $I_4$ ⇒ vế phải là $A^{-1}$. Nếu xuất hiện dòng 0 ở vế trái thì $A$ không khả nghịch.</div><div class="callout">$XA=B$: nhân <b>bên phải</b> với $A^{-1}$ ⇒ $X=BA^{-1}$ (phép nhân ma trận không giao hoán).</div>`,
            say: "Dạng chương hai. Gauss Jordan: viết ma trận ghép A với I, dùng biến đổi sơ cấp theo dòng đưa vế trái về ma trận đơn vị, khi đó vế phải là A nghịch đảo. Nếu giữa chừng vế trái có dòng không thì A không khả nghịch. Với phương trình X A bằng B, ta nhân bên phải hai vế với A nghịch đảo, được X bằng B nhân A nghịch đảo. Phép nhân ma trận không giao hoán, nên thứ tự rất quan trọng." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu a — tự làm trước</span>Lập $(A\mid I_4)$ và khử từng cột (Gauss–Jordan). Thử tự tìm $A^{-1}$.</div>`,
            say: "Em hãy dừng lại làm câu a: lập ma trận ghép A với I bốn, khử từng cột, rồi đọc A nghịch đảo. Bài này khá dài, em cứ làm chắc từng cột. Làm xong bấm Tiếp để đối chiếu.", wait: 150 },
          { html: R`<div class="step"><b class="n">1</b><span>Ma trận ghép $(A\mid I)$:</span></div>$$\left(\begin{array}{cccc|cccc}1&1&0&2&1&0&0&0\\2&3&1&4&0&1&0&0\\1&2&2&3&0&0&1&0\\0&1&2&2&0&0&0&1\end{array}\right)$$`,
            say: "Bước một: viết ma trận ghép. Bên trái là A, bên phải là ma trận đơn vị cấp bốn. Từ giờ chỉ dùng biến đổi sơ cấp theo dòng. Ta khử từng cột, bắt đầu với trụ ở dòng một." },
          { html: R`<div class="step"><b class="n">2</b><span>Cột 1: $D_2-2D_1$</span></div>$$D_2:\ (0\ \ 1\ \ 1\ \ 0\mid-2\ \ 1\ \ 0\ \ 0)$$`,
            say: "Bước hai: dòng hai trừ hai lần dòng một. Phần trái: không, một, một, không. Phần phải: không trừ hai bằng trừ hai, một, không, không." },
          { html: R`<div class="step"><b class="n">3</b><span>$D_3-D_1$</span></div>$$D_3:\ (0\ \ 1\ \ 2\ \ 1\mid-1\ \ 0\ \ 1\ \ 0)$$<div class="callout">Dòng 4 đã có cột 1 bằng 0, giữ nguyên.</div>`,
            say: "Bước ba: dòng ba trừ dòng một. Phần trái: không, một, hai, một. Phần phải: trừ một, không, một, không. Dòng bốn đã có số không ở cột một nên giữ nguyên. Cột một đã xong." },
          { html: R`<div class="step"><b class="n">4</b><span>Cột 2, trụ ở $D_2$. $D_1-D_2$</span></div>$$D_1:\ (1\ \ 0\ -1\ \ 2\mid3\ -1\ \ 0\ \ 0)$$`,
            say: "Bước bốn: khử cột hai với trụ là dòng hai. Dòng một trừ dòng hai: phần trái một, không, trừ một, hai; phần phải ba, trừ một, không, không." },
          { html: R`<div class="step"><b class="n">5</b><span>$D_3-D_2$</span></div>$$D_3:\ (0\ \ 0\ \ 1\ \ 1\mid1\ -1\ \ 1\ \ 0)$$`,
            say: "Bước năm: dòng ba trừ dòng hai. Phần trái: không, không, một, một. Phần phải: trừ một trừ trừ hai bằng một, không trừ một bằng trừ một, một, không." },
          { html: R`<div class="step"><b class="n">6</b><span>$D_4-D_2$</span></div>$$D_4:\ (0\ \ 0\ \ 1\ \ 2\mid2\ -1\ \ 0\ \ 1)$$$$\left(\begin{array}{cccc|cccc}1&0&-1&2&3&-1&0&0\\0&1&1&0&-2&1&0&0\\0&0&1&1&1&-1&1&0\\0&0&1&2&2&-1&0&1\end{array}\right)$$`,
            say: "Bước sáu: dòng bốn trừ dòng hai: phần trái không, không, một, hai; phần phải không trừ trừ hai bằng hai, trừ một, không, một. Đây là ma trận sau khi khử xong cột hai. Tiếp theo trụ ở dòng ba." },
          { html: R`<div class="step"><b class="n">7</b><span>Cột 3, trụ ở $D_3$. $D_1+D_3$</span></div>$$D_1:\ (1\ \ 0\ \ 0\ \ 3\mid4\ -2\ \ 1\ \ 0)$$`,
            say: "Bước bảy: dòng một cộng dòng ba. Phần trái: một, không, không, ba. Phần phải: ba cộng một bằng bốn, trừ một trừ một bằng trừ hai, một, không." },
          { html: R`<div class="step"><b class="n">8</b><span>$D_2-D_3$</span></div>$$D_2:\ (0\ \ 1\ \ 0\ -1\mid-3\ \ 2\ -1\ \ 0)$$`,
            say: "Bước tám: dòng hai trừ dòng ba. Phần trái: không, một, không, trừ một. Phần phải: trừ hai trừ một bằng trừ ba, một trừ trừ một bằng hai, trừ một, không." },
          { html: R`<div class="step"><b class="n">9</b><span>$D_4-D_3$</span></div>$$D_4:\ (0\ \ 0\ \ 0\ \ 1\mid1\ \ 0\ -1\ \ 1)$$$$\left(\begin{array}{cccc|cccc}1&0&0&3&4&-2&1&0\\0&1&0&-1&-3&2&-1&0\\0&0&1&1&1&-1&1&0\\0&0&0&1&1&0&-1&1\end{array}\right)$$`,
            say: "Bước chín: dòng bốn trừ dòng ba. Phần trái: không, không, không, một. Phần phải: hai trừ một bằng một, trừ một trừ trừ một bằng không, không trừ một bằng trừ một, một. Cột ba đã xong; còn lại cột bốn với trụ ở dòng bốn." },
          { html: R`<div class="step"><b class="n">10</b><span>Cột 4, trụ ở $D_4$. $D_1-3D_4$</span></div>$$D_1:\ (1\ 0\ 0\ 0\mid1\ -2\ \ 4\ -3)$$`,
            say: "Bước mười: dòng một trừ ba lần dòng bốn. Phần phải: bốn trừ ba bằng một, trừ hai trừ không bằng trừ hai, một cộng ba bằng bốn, không trừ ba bằng trừ ba." },
          { html: R`<div class="step"><b class="n">11</b><span>$D_2+D_4$</span></div>$$D_2:\ (0\ 1\ 0\ 0\mid-2\ \ 2\ -2\ \ 1)$$`,
            say: "Bước mười một: dòng hai cộng dòng bốn. Phần phải: trừ ba cộng một bằng trừ hai, hai cộng không bằng hai, trừ một cộng trừ một bằng trừ hai, không cộng một bằng một." },
          { html: R`<div class="step"><b class="n">12</b><span>$D_3-D_4$</span></div>$$D_3:\ (0\ 0\ 1\ 0\mid0\ -1\ \ 2\ -1)$$$$\left(\begin{array}{cccc|cccc}1&0&0&0&1&-2&4&-3\\0&1&0&0&-2&2&-2&1\\0&0&1&0&0&-1&2&-1\\0&0&0&1&1&0&-1&1\end{array}\right)$$`,
            say: "Bước mười hai: dòng ba trừ dòng bốn. Phần phải: một trừ một bằng không, trừ một trừ không bằng trừ một, một trừ trừ một bằng hai, không trừ một bằng trừ một. Vế trái đã là ma trận đơn vị." },
          { html: R`<div class="box ok"><span class="lbl">Kết luận a)</span>Vế trái thành $I_4$ ⇒ $A$ khả nghịch (mục 3.7), và$$A^{-1}=\begin{pmatrix}1&-2&4&-3\\-2&2&-2&1\\0&-1&2&-1\\1&0&-1&1\end{pmatrix}$$</div><div class="callout">Thử một phần tử: dòng 1 của $A$ nhân cột 1 của $A^{-1}$: $1\cdot1+1\cdot(-2)+0\cdot0+2\cdot1=1$ ✓.</div>`,
            say: "Kết luận câu a: vế trái đã thành ma trận đơn vị, nên A khả nghịch, và vế phải là A nghịch đảo. Kiểm tra một phần tử: dòng một của A nhân cột một của kết quả: một nhân một, cộng một nhân trừ hai, cộng không nhân không, cộng hai nhân một, bằng một. Đúng." },
          { html: R`<div class="box q"><span class="lbl">Câu b — tự làm trước</span>$XA=B$: nhân bên nào với $A^{-1}$? Cấp của $X$ là bao nhiêu?</div>`,
            say: "Câu b. Em thử nghĩ: nhân A nghịch đảo vào bên trái hay bên phải? Và ma trận X có cấp bao nhiêu?", wait: 30 },
          { html: R`<div class="step"><b class="n">13</b><span>$B$ cấp $2\times4$, $A$ cấp $4\times4$ ⇒ $X$ cấp $2\times4$. Nhân bên <b>phải</b>:</span></div>$$XAA^{-1}=BA^{-1}\Rightarrow X=BA^{-1}$$<div class="callout">Viết $A^{-1}B$ là sai, thậm chí không xác định.</div>`,
            say: "Bước mười ba: B cấp hai nhân bốn, A cấp bốn nhân bốn, nên X cấp hai nhân bốn. Nhân hai vế với A nghịch đảo ở bên phải: X A A nghịch đảo bằng B A nghịch đảo, tức X bằng B nhân A nghịch đảo. Nếu viết A nghịch đảo nhân B thì sai, và còn không nhân được vì số cột của A nghịch đảo là bốn, số dòng của B là hai." },
          { html: R`<div class="step"><b class="n">14</b><span>Dòng $i$ của $BA^{-1}$ = tổ hợp các dòng của $A^{-1}$ với hệ số là dòng $i$ của $B$:</span></div>$$\text{dòng 1}=D_1+D_3\ (\text{của }A^{-1})=(1,-2,4,-3)+(0,-1,2,-1)=(1,-3,6,-4)$$$$\text{dòng 2}=D_2+D_4=(-2,2,-2,1)+(1,0,-1,1)=(-1,2,-3,2)$$`,
            say: "Bước mười bốn: nhân theo dòng. Dòng một của B là một, không, một, không nên dòng một của X bằng dòng một cộng dòng ba của A nghịch đảo: một, trừ hai, bốn, trừ ba, cộng không, trừ một, hai, trừ một, được một, trừ ba, sáu, trừ bốn. Dòng hai của B là không, một, không, một nên dòng hai của X bằng dòng hai cộng dòng bốn: được trừ một, hai, trừ ba, hai." },
          { html: R`<div class="step"><b class="n">15</b><span>Thử lại dòng 1 của $XA$: nhân với cột 1 của $A$ là $(1,2,1,0)$ và cột 2 là $(1,3,2,1)$:</span></div>$$1-6+6-0=1\ ✓,\qquad1-9+12-4=0\ ✓$$<div class="box ok"><span class="lbl">Đáp số b)</span>$X=\begin{pmatrix}1&-3&6&-4\\-1&2&-3&2\end{pmatrix}$</div>`,
            say: "Bước mười lăm: thử lại. Dòng một của X nhân cột một của A: một, trừ sáu, cộng sáu, cộng không, bằng một, đúng với phần tử một một của B. Nhân cột hai của A: một trừ chín cộng mười hai trừ bốn bằng không, đúng với phần tử một hai của B. Đáp số: X bằng một, trừ ba, sáu, trừ bốn; trừ một, hai, trừ ba, hai." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Gauss–Jordan đúng các bước, kết luận khả nghịch</td><td>0,75</td></tr><tr><td>$A^{-1}$ đúng</td><td>0,5</td></tr><tr><td>Lập luận $X=BA^{-1}$ (nhân bên phải)</td><td>0,25</td></tr><tr><td>Tính đúng $X$</td><td>0,5</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Sai số học ở nửa phải của ma trận ghép; hãy kiểm tra $AA^{-1}=I$. ② Nhân sai bên: $X=A^{-1}B$. ③ Dùng biến đổi theo cột lẫn với biến đổi theo dòng.</div>`,
            say: "Thang điểm: Gauss Jordan đúng các bước và kết luận khả nghịch không phẩy bảy mươi lăm; A nghịch đảo đúng không phẩy năm; lập luận X bằng B nhân A nghịch đảo không phẩy hai mươi lăm; tính đúng X không phẩy năm. Ba bẫy: sai số học ở nửa phải của ma trận ghép, nên luôn nhân thử A với A nghịch đảo; nhân sai bên; và trộn lẫn biến đổi theo cột với biến đổi theo dòng." }
        ]}
      ]},

      /* ================= CÂU 5 ================= */
      { sec: "Câu 5", title: "Định thức cấp n: tách cột, truy hồi", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 5 (1,5 điểm)</span>Cho định thức cấp $n$:$$D_n=\begin{vmatrix}1+a_1&1&1&\cdots&1\\1&1+a_2&1&\cdots&1\\1&1&1+a_3&\cdots&1\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&1&1&\cdots&1+a_n\end{vmatrix}.$$a) Tính $D_n$ theo $a_1,a_2,\dots,a_n$.<br>b) Giải phương trình $D_n=0$ (ẩn $x$) khi $a_1=a_2=\cdots=a_n=x$.</div>`,
            say: "Câu năm, một phẩy năm điểm. Cho định thức cấp n mà mọi phần tử bằng một, riêng phần tử trên đường chéo thứ i bằng một cộng a i. Câu a: tính D n theo a một, a hai, đến a n. Câu b: giải phương trình D n bằng không, ẩn x, khi tất cả a i đều bằng x." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chương 5 — mục 2.2, 3.1</span>(D1): định thức <b>tuyến tính theo từng cột</b>: nếu cột $n=u+v$ thì $\det=\det(\dots,u)+\det(\dots,v)$. Khai triển theo cột; ma trận tam giác có định thức bằng tích đường chéo.</div><div class="callout">Cột cuối $=(1,\dots,1)^T+(0,\dots,0,a_n)^T$ ⇒ tách thành hai định thức.</div>`,
            say: "Dạng chương năm. Định thức tuyến tính theo từng cột: nếu một cột bằng tổng của hai cột thì định thức bằng tổng hai định thức. Ở đây cột cuối bằng cột toàn số một cộng cột không, không, đến a n. Ta tách thành hai định thức, một cái khai triển theo cột cuối, một cái đưa về ma trận tam giác." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu a — tự làm trước</span>Tách cột cuối; tìm công thức truy hồi cho $D_n$.</div>`,
            say: "Em hãy dừng lại thử tách cột cuối thành hai cột, rồi tìm công thức truy hồi của D n theo D n trừ một. Làm xong bấm Tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Tách cột $n$ (tính chất (D1), mục 2.2):</span></div>$$D_n=\Delta_n+\begin{vmatrix}1+a_1&\cdots&1&0\\\vdots&&\vdots&\vdots\\1&\cdots&1+a_{n-1}&0\\1&\cdots&1&a_n\end{vmatrix}$$<div class="callout">$\Delta_n$ = định thức giống $D_n$ nhưng cột cuối toàn số $1$.</div>`,
            say: "Bước một: cột cuối của D n là một, một, đến một cộng a n. Viết thành cột toàn một cộng cột không, không, đến a n. Theo tính tuyến tính theo cột, D n bằng tổng của hai định thức: Delta n có cột cuối toàn số một, và định thức thứ hai có cột cuối chỉ còn a n ở dưới cùng." },
          { html: R`<div class="step"><b class="n">2</b><span>Định thức thứ hai: khai triển theo cột cuối (chỉ có $a_n$):</span></div>$$=a_n\cdot D_{n-1}$$`,
            say: "Bước hai: định thức thứ hai có cột cuối chỉ có một phần tử khác không là a n ở góc dưới bên phải, dấu cộng. Khai triển theo cột này, phần còn lại chính là D n trừ một. Vậy bằng a n nhân D n trừ một." },
          { html: R`<div class="step"><b class="n">3</b><span>$\Delta_n$: lấy cột $j$ trừ cột $n$ với mọi $j\lt n$ (không đổi định thức):</span></div>$$\text{cột }j\ \to\ (0,\dots,a_j,\dots,0)^T$$`,
            say: "Bước ba: tính Delta n. Lấy mỗi cột j nhỏ hơn n trừ cột cuối. Cột j ban đầu có số một ở mọi dòng và một cộng a j ở dòng j; cột cuối toàn số một; hiệu chỉ còn a j ở dòng j và không ở nơi khác. Phép biến đổi này không làm đổi định thức." },
          { html: R`<div class="step"><b class="n">4</b><span>Ma trận trở thành <b>tam giác trên</b>, đường chéo $a_1,\dots,a_{n-1},1$:</span></div>$$\Delta_n=a_1a_2\cdots a_{n-1}$$`,
            say: "Bước bốn: sau phép biến đổi, các cột từ một đến n trừ một chỉ có phần tử trên đường chéo, còn cột cuối toàn số một. Ma trận tam giác trên với đường chéo a một, a hai, đến a n trừ một, và một. Định thức bằng tích đường chéo, tức a một a hai đến a n trừ một." },
          { html: R`<div class="box sum"><span class="lbl">Truy hồi</span>$$D_n=a_nD_{n-1}+a_1a_2\cdots a_{n-1},\qquad D_1=1+a_1$$</div><div class="callout">Thử $n=2$: $D_2=a_2(1+a_1)+a_1=a_1a_2+a_1+a_2$ — khớp $(1+a_1)(1+a_2)-1$ ✓.</div>`,
            say: "Vậy D n bằng a n nhân D n trừ một cộng a một đến a n trừ một, với D một bằng một cộng a một. Thử n bằng hai: a hai nhân một cộng a một, cộng a một, bằng a một a hai cộng a một cộng a hai. Tính trực tiếp một cộng a một nhân một cộng a hai trừ một cũng ra như vậy." },
          { html: R`<div class="step"><b class="n">5</b><span>Quy nạp: giả sử $D_{n-1}=a_1\cdots a_{n-1}+\sum_{i=1}^{n-1}\prod_{j\neq i,\,j\le n-1}a_j$. Khi đó</span></div>$$D_n=a_1\cdots a_n+\sum_{i=1}^{n-1}\prod_{j\neq i}a_j+a_1\cdots a_{n-1}$$`,
            say: "Bước năm: chứng minh công thức bằng quy nạp. Giả sử D n trừ một bằng tích tất cả cộng tổng các tích bỏ đi một thừa số. Nhân với a n: tích tất cả a một đến a n, và các tích bỏ một thừa số i từ một đến n trừ một nhưng vẫn giữ a n. Cộng thêm tích a một đến a n trừ một, chính là tích bỏ đi thừa số a n." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số a)</span>$$D_n=a_1a_2\cdots a_n+\sum_{i=1}^{n}a_1\cdots a_{i-1}a_{i+1}\cdots a_n$$</div><div class="callout">Nếu mọi $a_i\neq0$: $D_n=a_1\cdots a_n\Big(1+\dfrac1{a_1}+\cdots+\dfrac1{a_n}\Big)$.</div>`,
            say: "Kết luận câu a: D n bằng tích a một đến a n, cộng tổng, với i chạy từ một đến n, của các tích bỏ đi thừa số a i. Khi mọi a i khác không, viết gọn là tích nhân một cộng tổng các nghịch đảo." },
          { html: R`<div class="step"><b class="n">6</b><span>Thay $a_i=x$: $a_1\cdots a_n=x^n$; có $n$ tích bỏ một thừa số, mỗi tích bằng $x^{n-1}$:</span></div>$$D_n=x^n+nx^{n-1}=x^{n-1}(x+n)$$`,
            say: "Câu b. Thay mọi a i bằng x. Tích tất cả bằng x mũ n. Có đúng n tích bỏ đi một thừa số, mỗi tích bằng x mũ n trừ một. Vậy D n bằng x mũ n cộng n nhân x mũ n trừ một, bằng x mũ n trừ một nhân x cộng n.", wait: 30 },
          { html: R`<div class="step"><b class="n">7</b><span>$D_n=0\iff x=-n$ hoặc $x^{n-1}=0$.</span></div><div class="box ok"><span class="lbl">Đáp số b)</span>$n=1$: $D_1=1+x$ ⇒ $x=-1$.<br>$n\ge2$: $x\in\{0;\ -n\}$.</div>`,
            say: "Giải D n bằng không: x bằng trừ n, hoặc x mũ n trừ một bằng không. Với n lớn hơn hoặc bằng hai, x mũ n trừ một bằng không cho x bằng không, nên có hai nghiệm là không và trừ n. Với n bằng một, D một bằng một cộng x, chỉ có nghiệm x bằng trừ một. Đừng quên xét riêng trường hợp n bằng một." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Tách cột, lập được $D_n=a_nD_{n-1}+a_1\cdots a_{n-1}$</td><td>0,5</td></tr><tr><td>Quy nạp ra công thức đúng</td><td>0,5</td></tr><tr><td>Câu b đúng, xét đủ trường hợp</td><td>0,5</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Viết $D_n=\Delta_n+a_nD_{n-1}$ nhưng tính sai $\Delta_n$ (quên cột cuối toàn 1). ② Quên trường hợp $n=1$ ở câu b. ③ Chia cho $a_i$ khi chưa biết $a_i\ne0$.</div>`,
            say: "Thang điểm: tách cột và lập truy hồi không phẩy năm; quy nạp ra công thức không phẩy năm; câu b đúng và xét đủ trường hợp không phẩy năm. Ba bẫy: tính sai Delta n do quên cột cuối toàn số một; quên trường hợp n bằng một ở câu b; và chia cho a i khi chưa biết a i khác không, nên đáp số câu a viết dạng tổng, không viết dạng chia." }
        ]}
      ]},

      /* ================= CÂU 6 ================= */
      { sec: "Câu 6", title: "Ma trận của ánh xạ tuyến tính trong cặp cơ sở – Ker, Im", scenes: [
        { title: "Đọc đề", kind: "hook", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu 6 (1,5 điểm)</span>Cho ánh xạ tuyến tính $f:\mathbb R^3\to\mathbb R^2$, $f(x,y,z)=(x+2y-z,\ 2x-y+z)$.<br>a) Tìm ma trận của $f$ đối với cặp cơ sở $\mathcal B=\{u_1=(1,1,0),\ u_2=(0,1,1),\ u_3=(1,0,1)\}$ của $\mathbb R^3$ và $\mathcal B'=\{v_1=(1,1),\ v_2=(1,2)\}$ của $\mathbb R^2$.<br>b) Tìm một cơ sở của $\operatorname{Ker}f$ và của $\operatorname{Im}f$.<br>c) Dùng ma trận ở câu a), tìm tọa độ của $f(v)$ trong cơ sở $\mathcal B'$, với $v=(2,3,1)$.</div>`,
            say: "Câu sáu, một phẩy năm điểm. Cho ánh xạ tuyến tính f từ R ba vào R hai, f của x, y, z bằng x cộng hai y trừ z, và hai x trừ y cộng z. Câu a: tìm ma trận của f đối với cặp cơ sở B gồm u một, u hai, u ba của R ba, và cơ sở B phẩy gồm v một, v hai của R hai, các vectơ như trên màn hình. Câu b: tìm cơ sở của nhân và của ảnh. Câu c: dùng ma trận ở câu a để tìm tọa độ của f của v trong cơ sở B phẩy, với v bằng hai, ba, một." }
        ]},
        { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [
          { html: R`<div class="box thm"><span class="lbl">Chương 4 — mục 1.3, 2.2, 2.3</span>Cột $j$ của $M_{\mathcal B}^{\mathcal B'}(f)$ là <b>tọa độ của $f(u_j)$ trong $\mathcal B'$</b>.<br>$[f(v)]_{\mathcal B'}=M_{\mathcal B}^{\mathcal B'}(f)\,[v]_{\mathcal B}$.<br>Định lý số chiều: $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim\mathbb R^3=3$.</div>`,
            say: "Dạng chương bốn. Ma trận của f trong cặp cơ sở có cột thứ j là tọa độ của f của u j trong cơ sở đích. Nếu có ma trận, tọa độ của f của v trong cơ sở đích bằng ma trận nhân tọa độ của v trong cơ sở nguồn. Còn nhân và ảnh liên hệ bởi định lý số chiều: số chiều của nhân cộng số chiều của ảnh bằng ba." }
        ]},
        { title: "Giải từng bước", kind: "practice", steps: [
          { html: R`<div class="box q"><span class="lbl">Câu a — tự làm trước</span>Tính $f(u_1),f(u_2),f(u_3)$, viết tọa độ trong $\mathcal B'$, xếp theo <b>cột</b>.</div>`,
            say: "Em hãy dừng lại tự làm câu a: tính f của ba vectơ cơ sở, tìm tọa độ mỗi ảnh trong cơ sở B phẩy rồi xếp thành cột. Làm xong bấm Tiếp.", wait: 120 },
          { html: R`<div class="step"><b class="n">1</b><span>Ảnh các vector cơ sở:</span></div>$$f(u_1)=f(1,1,0)=(3,1),\ f(u_2)=f(0,1,1)=(1,0),\ f(u_3)=f(1,0,1)=(0,3)$$`,
            say: "Bước một: f của một, một, không bằng một cộng hai trừ không, hai trừ một cộng không, tức ba, một. F của không, một, một bằng không cộng hai trừ một, không trừ một cộng một, tức một, không. F của một, không, một bằng một cộng không trừ một, hai trừ không cộng một, tức không, ba." },
          { html: R`<div class="step"><b class="n">2</b><span>Tọa độ của $(a,b)$ trong $\mathcal B'$: $(a,b)=\alpha(1,1)+\beta(1,2)$:</span></div>$$\alpha+\beta=a,\ \ \alpha+2\beta=b\iff\beta=b-a,\ \ \alpha=2a-b$$`,
            say: "Bước hai: ta lập công thức tọa độ một lần cho cả ba ảnh. Viết a, b bằng anpha nhân một, một, cộng bêta nhân một, hai. Ta có anpha cộng bêta bằng a, và anpha cộng hai bêta bằng b. Trừ hai phương trình: bêta bằng b trừ a, rồi anpha bằng hai a trừ b." },
          { html: R`<div class="step"><b class="n">3</b><span>Áp dụng:</span></div>$$(3,1)\to(\alpha,\beta)=(5,-2),\quad(1,0)\to(2,-1),\quad(0,3)\to(-3,3)$$`,
            say: "Bước ba: áp dụng công thức. Với ba, một: anpha bằng hai nhân ba trừ một bằng năm, bêta bằng một trừ ba bằng trừ hai. Với một, không: anpha bằng hai, bêta bằng trừ một. Với không, ba: anpha bằng trừ ba, bêta bằng ba." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số a)</span>Xếp các tọa độ thành <b>cột</b>:$$M_{\mathcal B}^{\mathcal B'}(f)=\begin{pmatrix}5&2&-3\\-2&-1&3\end{pmatrix}$$</div><div class="callout">Thử: $5v_1-2v_2=(5-2,\ 5-4)=(3,1)$ ✓.</div>`,
            say: "Bước bốn: xếp các tọa độ thành các cột. Ma trận bằng năm, hai, trừ ba ở dòng trên, và trừ hai, trừ một, ba ở dòng dưới. Thử: năm v một trừ hai v hai bằng năm trừ hai, năm trừ bốn, tức ba, một. Đúng với f của u một." },
          { html: R`<div class="box q"><span class="lbl">Câu b — tự làm trước</span>Giải $f(x,y,z)=0$; dùng định lý số chiều để tìm $\operatorname{Im}f$.</div>`,
            say: "Câu b. Em thử giải hệ f của x, y, z bằng không để tìm nhân, rồi dùng định lý số chiều suy ra ảnh.", wait: 30 },
          { html: R`<div class="step"><b class="n">5</b><span>$\operatorname{Ker}f$: $\begin{cases}x+2y-z=0\\2x-y+z=0\end{cases}$. Cộng hai phương trình: $3x+y=0$.</span></div>$$y=-3x,\qquad z=x+2y=-5x$$`,
            say: "Bước năm: nhân của f là nghiệm của hệ hai phương trình ba ẩn. Cộng hai phương trình, z triệt tiêu, còn ba x cộng y bằng không, nên y bằng trừ ba x. Từ phương trình thứ nhất, z bằng x cộng hai y, bằng x trừ sáu x, bằng trừ năm x." },
          { html: R`<div class="step"><b class="n">6</b><span>$\operatorname{Ker}f=\{(x,-3x,-5x)\}=L\big((1,-3,-5)\big)$, $\dim\operatorname{Ker}f=1$.</span></div><div class="step"><b class="n">7</b><span>Số chiều (mục 1.3): $\dim\operatorname{Im}f=3-1=2=\dim\mathbb R^2$ ⇒ $\operatorname{Im}f=\mathbb R^2$.</span></div>`,
            say: "Bước sáu: nhân của f là đường thẳng sinh bởi một, trừ ba, trừ năm, số chiều bằng một. Bước bảy: theo định lý số chiều, ảnh có số chiều ba trừ một bằng hai, bằng số chiều của R hai, nên ảnh là cả R hai, f là toàn ánh. Cơ sở của ảnh có thể lấy là cơ sở chính tắc một, không và không, một." },
          { html: R`<div class="box ok"><span class="lbl">Đáp số b)</span>$\operatorname{Ker}f$: cơ sở $\{(1,-3,-5)\}$; $\operatorname{Im}f=\mathbb R^2$, cơ sở $\{(1,0),(0,1)\}$.</div><div class="box q"><span class="lbl">Câu c</span>Tìm $[v]_{\mathcal B}$ rồi nhân với $M$.</div>`,
            say: "Đáp số câu b như trên màn hình. Sang câu c: ta phải tìm tọa độ của v trong cơ sở B, rồi nhân với ma trận M. Em thử tự làm." },
          { html: R`<div class="step"><b class="n">8</b><span>$v=au_1+bu_2+cu_3$ với $v=(2,3,1)$:</span></div>$$a+c=2,\quad a+b=3,\quad b+c=1$$$$\text{cộng cả ba: }a+b+c=3\Rightarrow b=1,\ c=0,\ a=2$$`,
            say: "Bước tám: viết v bằng a u một cộng b u hai cộng c u ba. Tọa độ thứ nhất: a cộng c bằng hai. Tọa độ thứ hai: a cộng b bằng ba. Tọa độ thứ ba: b cộng c bằng một. Cộng cả ba phương trình, hai nhân a cộng b cộng c bằng sáu, nên a cộng b cộng c bằng ba. Suy ra b bằng ba trừ hai bằng một, c bằng ba trừ ba bằng không, a bằng ba trừ một bằng hai." },
          { html: R`<div class="step"><b class="n">9</b><span>$[f(v)]_{\mathcal B'}=M\,[v]_{\mathcal B}$:</span></div>$$\begin{pmatrix}5&2&-3\\-2&-1&3\end{pmatrix}\begin{pmatrix}2\\1\\0\end{pmatrix}=\begin{pmatrix}12\\-5\end{pmatrix}$$`,
            say: "Bước chín: nhân ma trận với cột tọa độ. Dòng một: năm nhân hai cộng hai nhân một cộng trừ ba nhân không, bằng mười hai. Dòng hai: trừ hai nhân hai, trừ một nhân một, cộng ba nhân không, bằng trừ năm. Vậy tọa độ của f của v trong cơ sở B phẩy là mười hai, trừ năm." },
          { html: R`<div class="step"><b class="n">10</b><span>Kiểm tra trực tiếp: $f(v)=(2+6-1,\ 4-3+1)=(7,2)$ và $12(1,1)-5(1,2)=(7,2)$ ✓.</span></div><div class="box ok"><span class="lbl">Đáp số c)</span>$[f(v)]_{\mathcal B'}=(12;\,-5)$</div>`,
            say: "Bước mười: kiểm tra trực tiếp. F của hai, ba, một bằng hai cộng sáu trừ một, bốn trừ ba cộng một, tức bảy, hai. Mà mười hai nhân một, một, trừ năm nhân một, hai, cũng bằng bảy, hai. Khớp, nên kết quả đúng." }
        ]},
        { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [
          { html: R`<table class="mini"><tr><td>Tính $f(u_j)$ và công thức tọa độ trong $\mathcal B'$</td><td>0,25</td></tr><tr><td>Ma trận đúng (xếp theo cột)</td><td>0,5</td></tr><tr><td>Ker, Im đúng</td><td>0,5</td></tr><tr><td>Câu c đúng</td><td>0,25</td></tr></table><div class="box warn"><span class="lbl">Bẫy</span>① Xếp tọa độ thành <b>dòng</b> thay vì cột. ② Dùng tọa độ của $v$ trong cơ sở chính tắc thay vì $\mathcal B$ khi nhân với $M$. ③ Quên đổi tọa độ trong $\mathcal B'$, giữ nguyên $f(u_j)$.</div>`,
            say: "Thang điểm: tính f của u j và công thức tọa độ không phẩy hai mươi lăm; ma trận đúng, xếp theo cột, không phẩy năm; nhân và ảnh không phẩy năm; câu c không phẩy hai mươi lăm. Ba bẫy: xếp tọa độ thành dòng thay vì cột; nhân ma trận với tọa độ chính tắc của v thay vì tọa độ trong cơ sở B; và quên đổi f của u j sang tọa độ trong B phẩy." }
        ]}
      ]},

      /* ================= TỔNG KẾT ================= */
      { sec: "Tổng kết", title: "Tổng ôn cả đề", scenes: [
        { title: "Những điều cần nhớ", kind: "recap", steps: [
          { html: R`<table class="mini"><tr><td><b>Câu</b></td><td><b>Kỹ thuật chính</b></td><td><b>Đáp số</b></td></tr><tr><td>1</td><td>Tích hỗn hợp, hình chiếu</td><td>$V=6$, $h=6$; $H(1;1;1)$, $D'(-1;-3;-3)$</td></tr><tr><td>2</td><td>Lượng giác, de Moivre</td><td>$w=4096$; 4 nghiệm, hình vuông</td></tr><tr><td>3</td><td>Tổng, giao, số chiều</td><td>$\dim=2,2,3,1$; giao $=L(2,1,3,1)$</td></tr><tr><td>4</td><td>Gauss–Jordan, $X=BA^{-1}$</td><td>$X=\begin{pmatrix}1&-3&6&-4\\-1&2&-3&2\end{pmatrix}$</td></tr><tr><td>5</td><td>Tách cột, truy hồi</td><td>$x^{n-1}(x+n)$</td></tr><tr><td>6</td><td>Ma trận theo cột</td><td>$[f(v)]_{\mathcal B'}=(12;-5)$</td></tr></table>`,
            say: "Tổng kết đề số hai. Câu một: tích hỗn hợp bằng ba mươi sáu, thể tích sáu, đường cao sáu, hình chiếu một, một, một. Câu hai: de Moivre cho w bằng bốn nghìn không trăm chín mươi sáu, và bốn nghiệm là bốn đỉnh hình vuông. Câu ba: số chiều hai, hai, ba, một. Câu bốn: Gauss Jordan ra A nghịch đảo, X bằng B nhân A nghịch đảo. Câu năm: tách cột, truy hồi. Câu sáu: ma trận xếp theo cột, tọa độ mười hai, trừ năm." },
          { html: R`<div class="box warn"><span class="lbl">Những lỗi hay gặp nhất của đề này</span>① Sai dấu thành phần giữa của tích hữu hướng; quên $\frac16$.<br>② Quên dấu của argument, thiếu nghiệm.<br>③ Không phát hiện vectơ phụ thuộc khi lấy cơ sở.<br>④ Nhân sai bên trong phương trình ma trận.<br>⑤ Xếp tọa độ thành dòng thay vì cột.<br>⑥ Không thử lại.</div>`,
            say: "Những lỗi hay gặp. Một, sai dấu thành phần giữa của tích hữu hướng, quên một phần sáu. Hai, quên dấu argument, thiếu nghiệm. Ba, không phát hiện vectơ phụ thuộc khi chọn cơ sở. Bốn, nhân sai bên trong phương trình ma trận. Năm, xếp tọa độ thành dòng thay vì cột. Sáu, không thử lại." },
          { html: R`<div class="callout">Việc nên làm ngay sau video: <b>tự làm lại cả đề</b> trong 90 phút, không nhìn lời giải. Câu nào sai, xem lại đúng phần của câu đó.</div>`,
            say: "Việc cuối cùng: sau video, em hãy tự làm lại cả đề trong chín mươi phút mà không nhìn lời giải, câu nào sai thì xem lại đúng phần đó. Chúc em ôn tập tốt." }
        ]}
      ]}
    ]
  };
})();
