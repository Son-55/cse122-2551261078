# Máy tính bỏ túi đơn giản (Calculator) — Bài 15

## Description
Ứng dụng **Máy tính bỏ túi (Calculator)** xây dựng bằng HTML5, CSS3 và JavaScript thuần. Giao diện sử dụng CSS Grid 4 cột × 5 hàng với nút số `0` chiếm 2 cột, hỗ trợ chế độ sáng/tối, thiết kế responsive và bộ đánh giá biểu thức toán học an toàn (Shunting-yard / RPN — **không dùng `eval()`**).

## Features
- Màn hình hiển thị 2 dòng nền xanh rêu tối (`#022c22`), chữ xanh lá sáng (`#4ade80`), phông monospace:
  - Dòng trên hiển thị biểu thức đang nhập (ví dụ `12 + 8 × 3`).
  - Dòng dưới hiển thị kết quả cỡ lớn `34px`.
- Bàn phím lưới `4 × 5`: số `0–9`, `.`, nút `0` kéo dài 2 cột (`grid-column: span 2`), các phép tính `+`, `−`, `×`, `÷`, `%`, `( )`, nút `C` và `=`.
- Tính toán an toàn bằng bộ tách token + thuật toán **Shunting-yard (RPN)**, hỗ trợ ưu tiên phép tính, ngoặc đơn, số âm và phần trăm.
- Kiểm tra dữ liệu đầu vào & thông báo lỗi thân thiện khi chia cho `0` hoặc nhập biểu thức không hợp lệ.
- Hỗ trợ chuột, bàn phím (`0-9`, `.`, `+ - * / %`, `( )`, `Enter`/`=`, `Backspace`, `Esc`/`C`), `aria-label`, `aria-live="polite"` và trạng thái hover/focus/active.

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex15
   ```
   *(Không cần cài đặt thư viện hay dependencies bên ngoài.)*

## Usage
- Mở tệp `index.html` bằng trình duyệt web bất kỳ (hoặc Live Server trong VS Code).
- Bấm các nút trên màn hình hoặc dùng bàn phím để nhập biểu thức và nhấn `=` / `Enter` để tính kết quả.
- Nhấn `C` / `Esc` để xóa toàn bộ, `Backspace` để xóa từng ký tự.

## Project Structure & Code Examples
```text
ex15/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

Ví dụ đánh giá biểu thức an toàn trong `js/script.js`:
```js
const tokens = tokenize("12+8×3");
const rpn = toRPN(tokens);
const result = evaluateRPN(rpn); // 36
```

## Screenshots
Bài tập không sử dụng tài nguyên ảnh ngoài. Giao diện hiển thị máy tính nền tối (`#111827`), màn hình xanh rêu (`#022c22`) với chữ xanh lá (`#4ade80`), bàn phím 4 cột × 5 hàng khi mở `index.html` trên trình duyệt.

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
