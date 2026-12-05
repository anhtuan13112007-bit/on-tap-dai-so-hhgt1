# ĐSTT·Lab — Ôn tập Đại số & Hình học giải tích 1

Web ôn tập môn **Đại số và Hình học giải tích 1 (TN1105)**, Trường Đại học Đà Lạt. Nội dung được tóm tắt theo giáo trình của Tạ Lê Lợi.

## Tính năng (Chương 0 đã hoàn thành)

| Mục | Nội dung |
|---|---|
| 🎬 Video bài giảng | 5 bài; slide động, giọng đọc tiếng Việt (Web Speech API), phụ đề, chỉnh tốc độ, phím tắt |
| 📘 Lý thuyết tóm tắt | 10 mục: định nghĩa, định lý, công thức, **mẹo nhớ**, **bẫy hay gặp** |
| 🧭 Dạng bài | 14 dạng; mỗi dạng có cách nhận diện, các bước giải, ví dụ mẫu |
| 🧪 Phòng thí nghiệm | Mặt phẳng phức, căn bậc n, chia đa thức/Horner, Euclid mở rộng (UCLN + Bézout), nghiệm hữu tỉ, Cardano |
| 🃏 Flashcard | 33 thẻ, hộp Leitner (lặp lại ngắt quãng) |
| 🎯 Luyện tập 4 dạng | 32 trắc nghiệm · 12 đúng/sai · 22 trả lời ngắn · 30 tự luận có gợi ý và lời giải |
| ⚡ Mini game | Thử thách 60 giây (câu hỏi sinh ngẫu nhiên), Ghép cặp, Đúng/Sai siêu tốc |
| ⏱️ Đề kiểm tra | Đề tính giờ theo cấu trúc THPT 2025, chấm điểm tự động |
| 📒 Sổ lỗi sai · 🏆 Thành tích | Câu làm sai được ghi lại để luyện lại; XP, cấp độ, chuỗi ngày học, 17 huy hiệu |
| 📄 PDF | Bài giảng tóm tắt soạn bằng LaTeX (`bai-giang/chuong0.pdf`), kèm giáo trình gốc |

## Chạy trên máy

Mở file `index.html` bằng Microsoft Edge hoặc Chrome. Không cần cài đặt hay kết nối mạng, vì KaTeX đã có sẵn trong thư mục `vendor/`.

> Giọng đọc tiếng Việt: Edge có sẵn giọng HoaiMy/NamMinh, Chrome có giọng Google Tiếng Việt. Nếu trình duyệt không có giọng tiếng Việt, video vẫn chạy với phụ đề.

Tiến độ học được lưu trong trình duyệt (localStorage). Vào **Thành tích**, chọn **Xuất file tiến độ** để chuyển tiến độ sang máy khác.

## Cấu trúc

```
index.html              trang chính (SPA, điều hướng bằng #hash)
assets/css/style.css    giao diện tối/sáng
assets/js/core.js       lưu tiến độ, XP, huy hiệu, phân số BigInt, đa thức, số phức
assets/js/widgets.js    các công cụ tương tác
assets/js/video.js      trình phát video bài giảng
assets/js/app.js        các trang và chức năng
data/c0-content.js      Chương 0: lý thuyết, dạng bài, video, flashcard
data/c0-exercises.js    Chương 0: ngân hàng câu hỏi
bai-giang/chuong0.tex   bài giảng LaTeX (biên dịch bằng XeLaTeX 2 lần)
```

Để thêm chương mới, tạo `data/cN-content.js` và `data/cN-exercises.js` theo cùng cấu trúc, rồi khai báo trong `index.html`.
