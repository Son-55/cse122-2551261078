# Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS — Bài 22

## Description
Trang web minh họa kỹ thuật **Dark / Light Theme** hiện đại bằng CSS Custom Properties (`:root` và `body.dark-theme`), nút gạt hình viên thuốc (`64px × 32px`) điều khiển bằng JavaScript và hiệu ứng chuyển màu mượt `transition`.

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex22/](https://son-55.github.io/cse122-2551261078/ex22/)
- Bài tập không sử dụng tài nguyên ảnh ngoài. Giao diện gồm thanh đầu trang với nút gạt trượt tròn, 3 thẻ thông tin giải thích nguyên lý và dòng trạng thái chế độ Sáng/Tối ở cuối trang.

## Features
- **Biến màu CSS ngữ nghĩa (`:root` & `body.dark-theme`):** `--bg`, `--text`, `--card-bg`, `--border`, `--accent`, `--text-muted`.
- **Nút gạt viên thuốc (`64px × 32px`):** Chấm tròn trắng `::after` trượt mượt bằng `transform: translateX(32px)`, hỗ trợ `role="switch"` và `aria-checked`.
- **Chuyển màu mượt & Lưu trạng thái:** Toàn bộ nền, chữ, viền dùng `transition: 0.3s ease` và lưu lựa chọn người dùng vào `localStorage`.
- **Responsive & Accessibility:** Co giãn tốt trên màn hình nhỏ (`<= 560px`), hỗ trợ `aria-live="polite"` và `:focus-visible`.

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex22
   ```

## Usage
- Mở tệp `index.html` bằng trình duyệt web bất kỳ hoặc chạy qua Live Server trong VS Code.
- Bấm nút gạt ở góc trên bên phải để chuyển qua lại giữa chế độ Sáng và chế độ Tối.

## Project Structure & Code Examples
```text
ex22/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

Ví dụ khai báo biến màu và nút gạt trong `css/style.css`:
```css
:root {
    --bg: #ffffff;
    --text: #0f172a;
    --card-bg: #f1f5f9;
    --border: #e2e8f0;
    --accent: #2563eb;
}

body.dark-theme {
    --bg: #0f172a;
    --text: #e2e8f0;
    --card-bg: #1e293b;
    --border: #334155;
    --accent: #60a5fa;
}
```

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
