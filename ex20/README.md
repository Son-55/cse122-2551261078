# Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter — Bài 20

## Description
Ứng dụng thử nghiệm **13 hiệu ứng ảnh** nâng cấp từ IE Filter cũ sang chuẩn **CSS3 Filter, Transform, Mask và SVG Filter** hiện đại. Hiển thị ảnh hoa hồng trên khung tối `#1c2226` kèm dòng chữ nghệ thuật ánh kim `Special For You` (`background-clip: text`) và thanh 13 nút chuyển đổi hiệu ứng mượt mà.

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex20/](https://son-55.github.io/cse122-2551261078/ex20/)

## Features
- **Khung trưng bày ảnh (`.showcase-card`):** Nền tối `#1c2226`, bo góc `12px`, hiển thị `images/hoahong.gif` (`width="1000" height="1000"`) và chữ nghiêng vàng ánh kim `Special For You` bằng `linear-gradient` + `background-clip: text`.
- **13 hiệu ứng tương tác:** `Gray` (mặc định), `Xray`, `Invert`, `FlipH` (`scaleX(-1)`), `FlipV` (`scaleY(-1)`), `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave` (`<svg><filter id="wave-filter">`), `Mask` (`mask-image: radial-gradient(...)`), `Alpha` (`opacity`).
- **Phản hồi & Accessibility:** Nút đang chọn sáng màu xanh `#0d6efd` với `aria-pressed="true"`, thông báo trạng thái `aria-live="polite"`, chuyển động mượt (`transition: 0.35s ease`) và responsive trên màn hình nhỏ.

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex20
   ```

## Usage
- Mở tệp `index.html` bằng trình duyệt web bất kỳ hoặc chạy qua Live Server trong VS Code.
- Bấm vào bất kỳ nút nào trong 13 nút hiệu ứng để xem hiệu ứng áp dụng trực tiếp lên bức ảnh.

## Project Structure & Code Examples
```text
ex20/
├── css/
│   └── style.css
├── images/
│   └── hoahong.gif
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

Ví dụ bộ lọc SVG Wave và chữ ánh kim:
```css
.art-caption {
    background: linear-gradient(135deg, #f6e27a 0%, #d4af37 45%, #fff1a8 70%, #b8860b 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.effect-wave {
    filter: url(#wave-filter);
}
```

## Screenshots
Hình ảnh sử dụng trong phòng thí nghiệm hiệu ứng:

![Hoa hồng](images/hoahong.gif)

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
