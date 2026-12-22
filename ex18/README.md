# Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột — Bài 18

## Description
Trang web bài viết ẩm thực **"Bông điên điển – Món ngon mùa nước nổi"** kèm hộp chuyên đề **"Hương vị miền Nam"** chia danh sách đặc sản thành 2 cột. Bài tập minh họa các kỹ thuật CSS3 hiện đại gồm CSS Grid (`2fr 1fr`), Drop Cap với `:first-of-type::first-letter` và bố cục đa cột (`columns: 2`).

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex18/](https://son-55.github.io/cse122-2551261078/ex18/)

## Features
- **Tiêu đề 2 dòng:** `<h1>` màu cam đậm `#E65100`, dòng phụ `<span>` cỡ `0.6em`, nét thường.
- **Bố cục bài báo 2 cột (`2fr 1fr`):** Cột trái chứa 2 đoạn văn bản, cột phải hiển thị ảnh `images/Diendien.jpg` bo góc `8px` có khai báo `width="554" height="554"`.
- **Drop Cap đoạn đầu tiên:** Chỉ áp dụng chữ cái đầu phóng to `3rem` màu `#E65100` cho đoạn văn đầu nhờ `.article-content p:first-of-type::first-letter`.
- **Hộp phụ `<aside>`:** Viền `2px solid #2E7D32`, nền `#f4fbf4`, danh sách 7 món đặc sản miền Nam chia thành 2 cột (`columns: 2`).
- **Responsive & Dark Mode:** Hỗ trợ co giãn trên tablet/mobile (`<= 768px` và `<= 560px`) và chế độ tối (`prefers-color-scheme: dark`).

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex18
   ```

## Usage
- Mở trực tiếp tệp `index.html` bằng trình duyệt web bất kỳ hoặc chạy qua Live Server trong VS Code.

## Project Structure & Code Examples
```text
ex18/
├── css/
│   └── style.css
├── images/
│   └── Diendien.jpg
├── .gitignore
├── index.html
└── README.md
```

Ví dụ CSS Grid và Drop Cap trong `css/style.css`:
```css
.article-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
}

.article-content p:first-of-type::first-letter {
    color: var(--accent-orange);
    font-size: 3rem;
    float: left;
}
```

## Screenshots
Hình ảnh minh họa trong bài viết:

![Bông điên điển mùa nước nổi](images/Diendien.jpg)

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
