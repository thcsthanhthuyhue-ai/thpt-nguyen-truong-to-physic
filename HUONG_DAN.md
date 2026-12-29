# Đưa phần mềm lên mạng: GitHub mới và Firebase mới

Làm theo thứ tự A, B, C. Chỉ dùng repository và project Firebase **tạo mới** cho Vật lí THPT, không mở các bản THCS.
Muốn chạy riêng trên một máy, không cần máy chủ: đổi `"backend"` trong `js/cau-hinh.js` thành `"local"`.

## A. GitHub

1. Mã nguồn nằm ở https://github.com/thcsthanhthuyhue-ai/thpt-nguyen-truong-to-physic
2. Vào **Settings → Pages**. Ở Source chọn **Deploy from a branch**, Branch chọn **main** và **/ (root)**, bấm **Save**.
3. Đợi 1 đến 2 phút, mở https://thcsthanhthuyhue-ai.github.io/thpt-nguyen-truong-to-physic/

## B. Firebase (khoảng 15 phút)

1. Vào console.firebase.google.com, mở project mới `physic-thpt` (đã tạo).
2. **Authentication → Get started → Sign-in method**: bật **Email/Password** và **Anonymous**.
3. **Authentication → Settings → Authorized domains → Add domain**: gõ `thcsthanhthuyhue-ai.github.io`.
4. **Firestore Database → Create database**: chọn vị trí **asia-southeast1 (Singapore)**, chọn **production mode**.
5. Mở `firestore.rules` trong gói bằng Notepad (email quản trị tổng đã điền sẵn). Sao chép toàn bộ, dán đè vào **Firestore → Rules**, bấm **Publish**.
6. `apiKey`, `projectId`, email quản trị tổng của `physic-thpt` đã điền sẵn trong `js/cau-hinh.js`.
7. Phần mềm đã để sẵn chế độ dùng chung (`"backend": "firebase"` trong `js/cau-hinh.js`).

## C. Tài khoản đầu tiên

1. Mở trang web, bấm **🔐 Quản trị**, nhập mật khẩu vòng ngoài (cùng mật khẩu với bản KHTN 6).
2. Chọn **Đăng ký tài khoản**, tích **Tôi là quản trị tổng**, dùng đúng email đã khai báo. Mở hộp thư để xác nhận, đăng nhập rồi đổi mật khẩu.
3. Vào **🛠 Kết nối & GitHub**, bấm **🔌 Kiểm tra kết nối**.
4. Vào **🏫 Trường & danh sách GV**: tải danh sách trường, danh sách giáo viên. Sau đó giáo viên tự đăng ký.
5. Vào **👥 Học sinh**: tải danh sách học sinh.

Trang trên điện thoại: chấm thẻ là `gv.html`, chấm phiếu tô là `cham.html`.
