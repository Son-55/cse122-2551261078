# Bố cục cổng thông tin 4 vùng với CSS Grid Areas — Bài 21

## Description
Trang cổng thông tin **"Hệ thống bài tập Lập trình Web"** chia bố cục thành **4 vùng rõ rệt** bằng `grid-template-areas` (`"banner banner banner" "menu main qc"`) thay thế hoàn toàn thẻ `<frameset>` lỗi thời, kèm quy tắc `@media` tự động gộp về 1 cột trên thiết bị di động.

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex21/](https://son-55.github.io/cse122-2551261078/ex21/)

## Features
- **Vùng Banner (`grid-area: banner`):** Kéo dài suốt 3 cột, nền đỏ `#C62828` kết hợp `images/Nen_banner.jpg`, bên trái là `images/LogoTT.gif` và tiêu đề chính.
- **Vùng Menu dọc (`grid-area: menu`, rộng `200px`):** Nền chuyển sắc `#C62828 → #8E0000` gồm 4 liên kết (`Ngôn ngữ HTML`, `Ngôn ngữ JavaScript`, `Các đối tượng trong JavaScript`, `CSS và bố cục hiện đại`).
- **Vùng Nội dung chính (`grid-area: main`, rộng `1fr`):** Tiêu đề `Bài tập HTML cơ bản`, hộp màu vàng `#FFE082` chứa menu con (`Đảo chuỗi`, `Phân tích chuỗi`, `Tìm và thay thế`) cùng công cụ tương tác trực tiếp bên dưới.
- **Vùng Quảng cáo (`grid-area: qc`, rộng `160px`):** Hiển thị 2 banner dọc `images/Qcao01.gif` và `images/Qcao02.gif`.
- **Responsive & Dark Mode:** Chuyển sang bố cục 1 cột dưới `820px` và hỗ trợ chế độ tối (`prefers-color-scheme: dark`).

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex21
   ```

## Usage
- Mở tệp `index.html` bằng trình duyệt web bất kỳ hoặc chạy qua Live Server trong VS Code.
- Bấm các mục ở menu trái hoặc các tab màu vàng (`Đảo chuỗi`, `Phân tích chuỗi`, `Tìm và thay thế`) để trải nghiệm tương tác.

## Project Structure & Code Examples
```text
ex21/
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   └── Qcao02.gif
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

Ví dụ khai báo `grid-template-areas` trong `css/style.css`:
```css
.portal-grid {
    display: grid;
    grid-template-columns: 200px 1fr 160px;
    grid-template-areas:
        "banner banner banner"
        "menu main qc";
}
```

## Screenshots
Tài nguyên hình ảnh sử dụng trong cổng thông tin:

| Logo | Quảng cáo 1 | Quảng cáo 2 |
| :---: | :---: | :---: |
| ![Logo](images/LogoTT.gif) | ![Quảng cáo 1](images/Qcao01.gif) | ![Quảng cáo 2](images/Qcao02.gif) |

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
