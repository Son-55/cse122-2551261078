# Kiểm tra dữ liệu biểu mẫu (Form Validation) — Bài 17

## Description
Trang web **"Đăng ký tài khoản"** minh họa kỹ thuật kiểm tra dữ liệu đầu vào phía trình duyệt (Client-side Form Validation) bằng JavaScript thuần. Hỗ trợ kiểm tra theo thời gian thực khi người dùng gõ (`input` event) và khi gửi biểu mẫu (`submit` event), phản hồi trực quan qua viền xanh (`#16a34a`) / viền đỏ (`#dc2626`) và thông báo chi tiết dưới từng trường.

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex17/](https://son-55.github.io/cse122-2551261078/ex17/)
- Bài tập không sử dụng tài nguyên ảnh ngoài. Giao diện gồm khung biểu mẫu bo góc `12px` trên nền kem cam `#fff7ed`, nút `Đăng ký` màu `#c2410c` và thông báo trạng thái trực tiếp dưới mỗi ô nhập.

## Features
- **Họ và tên:** Bắt buộc nhập, tối thiểu 2 ký tự (sau khi loại bỏ khoảng trắng thừa).
- **Email:** Kiểm tra định dạng email chuẩn bằng Regular Expression (`^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`), thông báo rõ lỗi thiếu `@` hoặc thiếu tên miền.
- **Mật khẩu:** Tối thiểu 6 ký tự; tự động kiểm tra lại ô Xác nhận mật khẩu nếu đã nhập trước đó.
- **Xác nhận mật khẩu:** Không được để trống và phải khớp chính xác với mật khẩu.
- **Phản hồi trực quan & Accessibility:**
  - Hợp lệ: viền xanh `#16a34a`, thông báo `✓ Hợp lệ`.
  - Lỗi: viền đỏ `#dc2626`, nền hồng nhạt `#fef2f2`, thông báo `✗ [Lý do lỗi cụ thể]`.
  - Tự động focus vào ô lỗi đầu tiên khi bấm `Đăng ký`, hỗ trợ `aria-invalid`, `aria-describedby`, `aria-live="polite"` và dark mode (`prefers-color-scheme: dark`).

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex17
   ```
   *(Không cần cài đặt thêm thư viện hay dependencies bên ngoài.)*

## Usage
- Mở `index.html` bằng trình duyệt web bất kỳ hoặc chạy qua Live Server trong VS Code.
- Nhập dữ liệu vào các trường `Họ và tên`, `Email`, `Mật khẩu`, `Xác nhận mật khẩu` để xem phản hồi trực tiếp, sau đó nhấn `Đăng ký`.

## Project Structure & Code Examples
```text
ex17/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

Ví dụ hàm kiểm tra Email bằng Regex trong `js/script.js`:
```js
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validateEmail = () => {
    const value = emailInput.value.trim();
    if (!value) return setFieldState(emailInput, false, "Email không được để trống");
    if (!value.includes("@")) return setFieldState(emailInput, false, "Email không hợp lệ (thiếu ký tự @)");
    if (!EMAIL_REGEX.test(value)) return setFieldState(emailInput, false, "Email không hợp lệ (thiếu tên miền)");
    return setFieldState(emailInput, true);
};
```

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
