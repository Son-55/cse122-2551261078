# Trang địa danh “Mũi Né – Huyền bí và quyến rũ” — Bài 19

## Description
Trang web giới thiệu địa danh **"Mũi Né – Huyền bí và quyến rũ"** (Phan Thiết, Bình Thuận) sử dụng bố cục 2 cột ảnh trái (`300px`) – chữ phải (`1fr`), tiêu đề vàng đồng có bóng đổ kép (`text-shadow`), khung nội dung viền nét đứt màu cam (`2px dashed #E07B00`) và tô nổi bật từ khóa địa danh.

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex19/](https://son-55.github.io/cse122-2551261078/ex19/)

## Features
- **Bố cục 2 cột (`300px 1fr`):** Cột trái hiển thị ảnh `images/muine.jpg` bo góc `8px` có `box-shadow` và khai báo `width="1772" height="1181"`; cột phải chứa tiêu đề và khung nội dung.
- **Tiêu đề nổi khối:** Màu vàng đồng `#C9A227`, cỡ `28px`, hiệu ứng bóng đổ kép `text-shadow`.
- **Khung nội dung nét đứt:** Viền `2px dashed #E07B00`, bo góc `8px`, làm nổi bật các từ khóa địa danh (`Phan Thiết`, `Hòn Rơm`).
- **Responsive & Dark Mode:** Tự động chuyển thành bố cục 1 cột trên màn hình nhỏ (`<= 720px`) và hỗ trợ chế độ tối (`prefers-color-scheme: dark`).

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex19
   ```

## Usage
- Mở trực tiếp tệp `index.html` bằng trình duyệt web bất kỳ hoặc chạy qua Live Server trong VS Code.

## Project Structure & Code Examples
```text
ex19/
├── css/
│   └── style.css
├── images/
│   └── muine.jpg
├── .gitignore
├── index.html
└── README.md
```

Ví dụ CSS Grid và `text-shadow` trong `css/style.css`:
```css
.place-layout {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 28px;
}

.place-title {
    color: var(--gold-title);
    font-size: 28px;
    text-shadow: var(--title-shadow);
}
```

## Screenshots
Hình ảnh minh họa đồi cát Mũi Né trong bài viết:

![Đồi cát Mũi Né](images/muine.jpg)

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
