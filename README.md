# Phòng học đa năng thông minh Vật lí THPT

Vật lí 10, 11, 12, theo sách Kết nối tri thức với cuộc sống. Mô phỏng, tóm tắt, luyện tập, kiểm tra, trộn đề, chấm phiếu tô, chấm thẻ tương tác.

Phát triển từ mã nguồn Phòng học đa năng thông minh KHTN 6, bản giáo viên. © 2026 Nguyễn Văn Cần, Phạm Văn Giáp, Trần Thị Diễm Thùy.

- Đưa lên mạng: đọc [HUONG_DAN.md](HUONG_DAN.md).
- Cách dùng cho giáo viên: mở `huong-dan-giao-vien.html`.
- Chạy thử trên máy: nháy đúp `index.html`.

## Cấu trúc đề và thang điểm

18 câu nhiều lựa chọn (0,25 điểm mỗi câu), 4 câu đúng sai (đúng 1 ý 0,1; 2 ý 0,25; 3 ý 0,5; 4 ý 1 điểm), 6 câu trả lời ngắn (0,25 điểm mỗi câu). Tổng 10 điểm. Tất cả nằm trong một file: `js/cau-truc-de.js`.

## File nào để làm gì

| File, thư mục | Nội dung | Giáo viên sửa? |
|---|---|---|
| `js/cau-hinh.js` | Firebase, thời gian, địa chỉ web | Quản trị sửa |
| `js/cau-truc-de.js` | Số câu, điểm từng phần, thời gian | Có |
| `lop10/`, `lop11/`, `lop12/` | Tóm tắt, câu hỏi, ô chữ; mỗi chương một file | Có |
| `js/de-tong-hop.js` | Phạm vi bài của đề giữa kì, cuối kì | Có |
| `js/danh-sach-chuong.js` | Các file chương được nạp | Khi thêm chương |
| `js/mo-phong.js`, `bai-hoc.html` | 24 mô phỏng và trang bài học | Người lập trình |
| `js/hinh-vat-li.js` | Đồ thị, hình vẽ trong câu hỏi | Người lập trình |
| `js/cong-thuc.js` | Đọc và ghi công thức Equation, số mũ, chỉ số dưới của Word | Người lập trình |
| `js/mathtype.js` | Đọc công thức MathType, Equation 3.0 và trường EQ trong file Word | Người lập trình |
| `js/ngan-hang.js` | Bộ đọc file chương, có mô tả cách viết câu hỏi | Người lập trình |
| `firestore.rules` | Luật bảo mật dán vào Firebase | Thay email quản trị |

## Thêm, sửa câu hỏi

Mở file chương trên GitHub (ví dụ `lop10/chuong2.js`), bấm ✏️, sửa rồi **Commit changes**. Mỗi bài bắt đầu bằng dòng `@`. Thêm câu mới thì viết nối vào cuối bài.

```
? H Một vật rơi tự do từ độ cao 20 m, lấy $g = 10$ m/s². Thời gian rơi là
+ 2 s.
- 1 s.
- 4 s.
- 0,5 s.
! $t = \sqrt{2h/g} = 2$ s.

# Một ô tô bắt đầu chạy nhanh dần đều, sau 10 s đạt 20 m/s.
Đ B Gia tốc của xe là 2 m/s². ! a = 20/10.
S H Quãng đường đi được trong 10 s là 200 m. ! s = 100 m.
Đ H Sau 5 s, vận tốc của xe là 10 m/s. ! v = 2·5 = 10 m/s.
S V Vận tốc trung bình trong 10 s là 20 m/s. ! 10 m/s.

= V 2,5 | Vật đi 10 m trong 4 s. Tốc độ trung bình là bao nhiêu m/s? ! 10/4 = 2,5.
```

- `?` nhiều lựa chọn: `+` là phương án đúng, `-` là ba phương án sai, `!` là lời giải. Máy tự đảo phương án.
- `#` đúng sai: đủ 4 dòng bắt đầu bằng `Đ` hoặc `S`.
- `=` trả lời ngắn: đáp án tối đa 4 kí tự gồm chữ số, dấu phẩy, dấu trừ.
- `B`, `H`, `V` là Biết, Hiểu, Vận dụng.
- Sửa xong, tăng số trong dòng `var V = '?v=…'` ở `index.html`, `gv.html`, `cham.html`, `bai-hoc.html` để máy học sinh tải bản mới.

## Thẻ tương tác theo lớp (khuyên dùng)

- 🔐 Quản trị → 🪪 **Lớp học tương tác** → **Thẻ tương tác theo lớp**.
- Tải danh sách từng lớp theo mẫu **STT, Họ và tên, SBD (= STT), Lớp, Trường** (hoặc lấy từ danh sách của phần mềm).
- In **thẻ trống số 1 → 50** (không ghi tên, dùng chung mọi lớp); dưới mỗi thẻ có **bảng mã hàng – cột** cho câu trả lời ngắn. Học sinh **STT n** giữ **thẻ số n**.
- Khi tạo phiên, danh sách học sinh được **chốt vào phiên** (`s.hs`) và gửi kèm cho điện thoại (link/QR hoặc Firebase) → tên, SBD, điểm luôn khớp đúng thẻ.

## Thẻ trả lời A–B–C–D theo khối (thẻ tương tác nhiều lớp)

- Mỗi khối (10, 11, 12) có bộ thẻ riêng, tối đa **1000 thẻ/khối** (`CARD.MAXID` trong `js/lop-tuong-tac.js`). Góc thẻ ghi `K10·25` = khối 10, thẻ số 25. Thẻ số 1–400 có hình giống hệt bản cũ.
- Khối lấy từ con số đầu tiên trong cột Lớp (`10/1`, `10A1` → khối 10).
- Danh sách học sinh có cột **Số thẻ** (không bắt buộc). Còn trống thì phần mềm tự cấp; khi tải danh sách mới, em đã có số (cùng họ tên + SBD + khối) giữ số cũ, em mới nhận số kế tiếp của khối.
- Phiên chấm chọn một lớp hoặc cả khối.

## Bảo mật

- Mã nguồn công khai trên GitHub nên **không chứa mật khẩu hay mã băm mặc định**.
- Chế độ một máy: vào 🔐 Quản trị bằng mật khẩu vòng ngoài dùng chung (mã nguồn chỉ có mã băm PBKDF2-SHA256 có muối); mật khẩu cấp cao do giáo viên tự đặt cho máy đó. Mật khẩu chỉ bảo vệ dữ liệu trên chính máy đó.
- Chế độ thành phố: quyền do tài khoản giáo viên Firebase và **luật bảo mật Firestore** quyết định. Sau khi cập nhật phần mềm, quản trị tổng sao chép lại luật bảo mật (🔐 Quản trị → Kết nối Firebase → 📋 Sao chép luật) và dán vào Firebase Console → Firestore → Rules → Publish.
- `apiKey` của Firebase trong `js/cau-hinh.js` là mã định danh công khai, không phải mật khẩu.

## Lỗi „RESOURCE_EXHAUSTED" (máy chủ hết lượt miễn phí)

Gói Firebase miễn phí (Spark) cho **50 000 lượt đọc / 20 000 lượt ghi mỗi ngày**. Khi hết, máy chủ trả về `RESOURCE_EXHAUSTED` đến khoảng **15 giờ chiều (giờ Việt Nam)** hôm sau mới cấp lại.

Phần mềm đã giảm số lượt đọc: danh sách trường lưu sẵn trên máy 12 giờ (đọc 1 tài liệu `config/schools` thay vì cả bộ sưu tập), bảng xếp hạng chỉ đọc đúng bài/chế độ và lưu tạm 10 phút, máy chiếu – máy quét chỉ hỏi máy chủ khi đang mở.
Khi hết hạn mức, học sinh **vẫn luyện tập được** (tự chuyển sang „Thí sinh tự do", dùng câu hỏi có sẵn). Dùng cho nhiều trường cùng lúc thì nên chuyển dự án Firebase sang gói **Blaze** (trả theo mức dùng, có hạn mức miễn phí như cũ).

## Tài khoản demo

- Thêm `?giamkhao=1` vào sau địa chỉ trang web để vào thẳng bản demo, có 4 vai: học sinh, giáo viên, quản trị trường, quản trị tổng.
- Demo dùng dữ liệu giả trong trình duyệt, không đọc và không ghi dữ liệu thật.
- Đổi mật khẩu hoặc tắt demo: sửa `TK`, `MK`, `BAT` ở đầu `js/giam-khao.js`.
