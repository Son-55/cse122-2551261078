# Form đăng ký CLB Lập trình Web với Bootstrap 6 — Bài 26

## Description
Biểu mẫu **"Đăng ký Câu lạc bộ Lập trình Web"** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh và JavaScript. Minh họa các lớp mới của Bootstrap 6 như `md:col-6`, `form-field`, `form-control` trên `<select>`, `.radio` / `.check`, `btn-solid theme-success`, `data-bs-validate` (`:user-invalid`) và hộp thông báo `.alert.theme-success`.

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex26/](https://son-55.github.io/cse122-2551261078/ex26/)
- Bài tập không sử dụng tài nguyên ảnh ngoài.

## Features
- **Card Bootstrap 6 (`.club-card`):** `max-width: 720px`, header nền xanh lá `.bg-success.fg-contrast-success`, thân `.card-body.p-7`.
- **Lưới biểu mẫu (`form.row.g-5` + `data-bs-validate`):**
  - Hàng 1–2 (`.md:col-6.form-field`): `Họ và tên`, `Mã sinh viên`, `Email`, `Lớp` (`64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`).
  - Hàng 3: 3 nút radio nằm ngang (`HTML5 / CSS3` mặc định, `JavaScript`, `Bootstrap 6`).
  - Hàng 4–6: `Mục tiêu tham gia` (`textarea`), checkbox cam kết (`.check`), nút `Nhập lại` (`.btn-solid.theme-secondary`) và `Đăng ký ngay` (`.btn-solid.theme-success`).
- **Xử lý JavaScript (`js/script.js`):** Chặn tải lại trang, kiểm tra `checkValidity()`, hiển thị kết quả vào `#ketQua` dạng `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …` và ẩn lại khi bấm `Nhập lại`.

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex26
   ```

## Usage
- Mở tệp `index.html` bằng trình duyệt web (cần kết nối Internet để tải CDN Bootstrap `6.0.0-alpha.2`).
- Điền đầy đủ thông tin và nhấn **Đăng ký ngay** để xem thông báo kết quả, hoặc nhấn **Nhập lại** để đặt lại biểu mẫu.

## Project Structure & Code Examples
```text
ex26/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

Ví dụ xử lý sự kiện gửi biểu mẫu trong `js/script.js`:
```js
formClb.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!formClb.checkValidity()) {
        formClb.reportValidity();
        return;
    }
    ketQuaBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQuaBox.classList.remove("d-none");
});
```

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
