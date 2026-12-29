/* =====================================================================
   CẤU HÌNH PHẦN MỀM – quản trị viên có thể sửa trực tiếp trên GitHub
   (bấm biểu tượng ✏️ "Edit this file" → sửa → Commit changes).
   - backend: 'local' (lưu trên từng máy, KHÔNG cần máy chủ) | 'firebase' (dùng chung nhiều trường) | 'sheets'
   - fb: cấu hình Firebase MỚI, dành riêng cho bản Vật lí THPT (xem HUONG_DAN.md).
     Điền apiKey, projectId, super (email quản trị tổng, nhiều người cách nhau bằng dấu phẩy) rồi đổi backend thành 'firebase'.
     KHÔNG dùng lại project Firebase của các bản THCS.
   - settings: testMinutes (phút làm bài kiểm tra), practiceMinutes, graceSec (số giây
     được phép rời màn hình trước khi tự động thu bài), fullscreen, showAnswers, source
   - pubUrl: địa chỉ trang web sau khi đăng GitHub Pages
   ===================================================================== */
window.APP_CFG = {
  "backend": "firebase",
  "sheetUrl": "",
  "fb": {
    "apiKey": "AIzaSyBqRTGPFD-x6Ur5ETv2wpP6-Y1mdL3JP-M",
    "projectId": "physic-thpt",
    "super": "cannv1974@gmail.com, anhhanguyenthi@gmail.com"
  },
  "settings": {
    "testMinutes": 50,
    "showAnswers": false,
    "graceSec": 6,
    "fullscreen": true,
    "practiceMinutes": 50,
    "source": "both"
  },
  "pubUrl": "https://thcsthanhthuyhue-ai.github.io/thpt-nguyen-truong-to-physic/"
};

/* Đề do giáo viên soạn (null = không có) và danh sách học sinh nhúng sẵn */
window.GV_BANK_EMB = null;
window.ROSTER_EMB = [];
