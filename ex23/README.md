# Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom — Bài 23

## Description
Trang web **"Thư viện ảnh — Hiệu ứng Hover"** hiển thị 6 bức ảnh danh thắng Việt Nam trên lưới 3 cột CSS Grid, sử dụng `overflow: hidden` để cắt tràn khung, phóng to ảnh mượt mà khi rê chuột (`transform: scale(1.12)`) và lớp phủ tên địa danh ở đáy ảnh bằng `position: absolute` kết hợp `linear-gradient`.

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex23/](https://son-55.github.io/cse122-2551261078/ex23/)

## Features
- **Lưới 3 cột (`repeat(3, 1fr)`):** Khung tối đa `1000px`, khoảng cách `16px`.
- **Ô ảnh (`<figure class="photo-card">`):** Bo góc `12px`, đổ bóng mềm, `overflow: hidden`, ảnh cao `180px` (`object-fit: cover`).
- **Hiệu ứng Hover Zoom:** Ảnh mặc định `scale(1.02)`, khi rê chuột phóng to mượt lên `scale(1.12)` trong `0.4s ease`.
- **Lớp phủ đáy ảnh (`<figcaption class="photo-overlay">`):** Chữ trắng `#ffffff`, nền `linear-gradient(transparent, rgba(0, 0, 0, 0.75))` định vị bằng `position: absolute; inset: auto 0 0 0;`.
- **Responsive & Dark Mode:** Tự động chuyển 2 cột (`<= 820px`) và 1 cột (`<= 540px`), hỗ trợ `prefers-color-scheme: dark`.

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex23
   ```

## Usage
- Mở tệp `index.html` bằng trình duyệt web bất kỳ hoặc chạy qua Live Server trong VS Code.
- Rê chuột qua từng bức ảnh để xem hiệu ứng phóng to mượt trong khung bo góc.

## Project Structure & Code Examples
```text
ex23/
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── .gitignore
├── index.html
└── README.md
```

Ví dụ CSS Hover Zoom và lớp phủ đáy ảnh trong `css/style.css`:
```css
.photo-card {
    position: relative;
    border-radius: 12px;
    overflow: hidden;
}

.photo-card:hover img {
    transform: scale(1.12);
}

.photo-overlay {
    position: absolute;
    inset: auto 0 0 0;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
}
```

## Screenshots
Một số hình ảnh trong thư viện:

| Vịnh Hạ Long | Hang Sơn Đoòng | Thác Bản Giốc |
| :---: | :---: | :---: |
| ![Vịnh Hạ Long](images/1-vinh-ha-long.jpg) | ![Hang Sơn Đoòng](images/2-son-doong.jpg) | ![Thác Bản Giốc](images/3-thac-ban-gioc.jpg) |

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
