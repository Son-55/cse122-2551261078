# Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) — Bài 24

## Description
Trang web **"Bảng giá khoá học"** trình bày 3 gói dịch vụ (**Starter**, **Pro**, **Team**) sử dụng **CSS thuần** (không dùng Bootstrap). Áp dụng CSS Grid 3 cột (`repeat(3, 1fr)`), Flexbox dọc bên trong từng thẻ để 3 nút bấm thẳng hàng ở đáy, và làm nổi bật gói **Pro** ở giữa bằng viền `#4f46e5`, `translateY(-10px)` và `box-shadow`.

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex24/](https://son-55.github.io/cse122-2551261078/ex24/)
- Bài tập không sử dụng tài nguyên ảnh ngoài.

## Features
- **3 gói dịch vụ đầy đủ:**
  1. **Starter (`CƠ BẢN`):** `0 đ` — 12 bài HTML/CSS, Video hướng dẫn, Hỗ trợ qua email, nút `Bắt đầu`.
  2. **Pro (`PHỔ BIẾN NHẤT`):** `499 k/tháng` — 30 bài HTML/CSS/JS, **Bootstrap 6**, Chấm bài + phản hồi, Hỗ trợ 1-1, nút `Đăng ký ngay` màu `#4f46e5`.
  3. **Team (`NÂNG CAO`):** `1.2 tr/tháng` — Mọi quyền lợi gói Pro, Dự án nhóm, Mentor riêng, nút `Liên hệ`.
- **Thẻ cao bằng nhau & Nút thẳng hàng ở đáy:** Sử dụng `align-items: stretch` trên `.plans`, `display: flex; flex-direction: column;` trên `.plan` và `flex: 1;` trên `.features`.
- **Responsive & Dark Mode:** Dưới `768px` chuyển thành 1 cột và bỏ `translateY` của gói Pro; hỗ trợ `prefers-color-scheme: dark`.

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex24
   ```

## Usage
- Mở tệp `index.html` bằng trình duyệt web bất kỳ hoặc chạy qua Live Server trong VS Code.

## Project Structure & Code Examples
```text
ex24/
├── css/
│   └── style.css
├── .gitignore
├── index.html
└── README.md
```

Ví dụ làm nổi bật gói Pro trong `css/style.css`:
```css
.plans {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    align-items: stretch;
}

.plan.hot {
    border: 2px solid #4f46e5;
    transform: translateY(-10px);
    box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22);
}
```

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
