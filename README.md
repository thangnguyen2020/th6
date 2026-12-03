# Tin học 6 cùng Bông

App học Tin học lớp 6 (SGK Kết nối tri thức): đủ 17 bài của sách, xếp theo 6 chủ đề. Đề kiểm tra HKI bám đề cương (Bài 5, 15, 16; có nhãn 🎯 trên trang chính).
Web tĩnh, chạy trên iPad Safari, không cần máy chủ. Điểm, sao, sticker và lịch sử lưu ngay trên iPad, riêng cho từng hồ sơ người học.

## Chức năng
- Nhiều hồ sơ người học trên một iPad (mỗi bạn có điểm, sao, sticker, lịch sử riêng)
- Học bài theo chặng (mỗi bài): 4 chặng chính khoảng 20 phút (lý thuyết chi tiết theo SGK, ví dụ, hình minh hoạ, câu kiểm tra nhanh),
  Chặng 5 "Thử thách của Bông" (10 câu), chặng thưởng: Em có biết?, trò chơi, thẻ ghi nhớ. Mỗi chặng được tối đa 3 sao.
- Trò chơi mỗi bài: Phân loại siêu tốc (Bài 1, 2, 4–10, 14), Vẽ tranh bằng bit (Bài 3), Thợ trang trí văn bản (Bài 11),
  Kiến trúc sư bảng (Bài 12), Phù thuỷ thay chữ (Bài 13), Lập trình cho Bông (Bài 15), Bông vượt chướng ngại (Bài 16), Xếp khối Scratch (Bài 17)
- Tóm tắt bài: con số vàng, ý chính, hình khối sơ đồ, sơ đồ rẽ nhánh/lặp
- Kiểm tra 25 phút: 19 câu rút từ đề cương, 5 phần, thang 15
- Thi thử như thật: 35 câu, 35 phút, 5 phần (24/4/2/3/2), thang 15, mức độ ~30/30/20/20
- Đề ôn thêm 25 phút: câu hỏi mới ngoài đề cương, cùng cấu trúc
- Full đề cương: đủ 38 câu, 60 phút
- Làm lại luôn đảo thứ tự câu hỏi và đáp án
- Sau khi nộp: điểm, sao, sticker, điểm từng phần, câu sai kèm giải thích, gợi ý mục SGK cần ôn
- Xem lại 15 bài gần nhất và biểu đồ điểm

## Đưa lên GitHub Pages
1. Vào github.com → New repository → đặt tên (ví dụ `tin-hoc-6-bong`) → chọn **Public** → Create.
2. Trong repo vừa tạo, bấm **uploading an existing file**, kéo thả TOÀN BỘ nội dung thư mục này
   (index.html, manifest.webmanifest, sw.js, README.md và 3 thư mục css, js, img) → Commit changes.
3. Vào **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, thư mục `/ (root)` → Save.
4. Chờ 1–2 phút, link sẽ là `https://<tên-tài-khoản>.github.io/tin-hoc-6-bong/`.
5. Trên iPad: mở link bằng Safari → nút Chia sẻ → **Thêm vào MH chính**. App có biểu tượng Bông và mở được cả khi mất mạng.

## Sửa / thêm câu hỏi
Câu hỏi kiểm tra và tóm tắt Bài 5, 15, 16 nằm trong `js/data.js`, lý thuyết theo chặng của 3 bài này trong `js/lessons.js`.
Các bài còn lại (tóm tắt, chặng học, câu hỏi luyện) nằm trong `js/lessons2.js`; câu hỏi ở đó KHÔNG vào đề kiểm tra HKI.
Trò chơi nằm trong `js/games.js` và `js/games2.js`.
Sau khi sửa, mở `sw.js` và tăng số phiên bản `bong-tin6-v5` → `bong-tin6-v6` để iPad tải bản mới.

## Lưu ý
- Dữ liệu lưu trong Safari của từng iPad. Nếu xoá lịch sử/dữ liệu Safari thì điểm và sticker sẽ mất.
- Đáp án 38 câu đề cương do Claude tự giải (đề cương không kèm đáp án), phụ huynh nên xem lại.
