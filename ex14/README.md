# 6 Kỳ quan thiên nhiên Việt Nam (Bài 14)

## Description
Trang web giới thiệu **6 kỳ quan thiên nhiên nổi tiếng của Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha). Giao diện sử dụng HTML5 ngữ nghĩa, CSS Grid responsive hỗ trợ đa thiết bị (desktop, tablet, mobile) cùng JavaScript render danh sách thẻ động và hỗ trợ khả năng truy cập (accessibility).

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex14
   ```
   *(Không cần cài đặt thêm thư viện hay dependencies bên ngoài — dự án chạy thuần HTML, CSS, JavaScript.)*

## Usage
- Mở trực tiếp tệp `index.html` bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...), hoặc chạy qua **Live Server** trong VS Code.
- Trên màn hình desktop, trang hiển thị dạng lưới 3 cột; trên tablet tự động chuyển sang 2 cột và trên điện thoại chuyển sang 1 cột.
- Hỗ trợ điều hướng bằng bàn phím (`Tab`) và hiệu ứng hover/focus trên từng thẻ kỳ quan.

## Project Structure & Code Examples
```text
ex14/
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

Ví dụ dữ liệu và hàm render thẻ động trong `js/script.js`:
```js
const wonders = [
    {
        name: "Vịnh Hạ Long",
        image: "images/1-vinh-ha-long.jpg",
        description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    }
    // ...
];

renderWonders();
```

## Screenshots
Hình ảnh minh họa sử dụng trong trang được lưu trong thư mục `images/`:

| Vịnh Hạ Long | Hang Sơn Đoòng | Thác Bản Giốc |
| :---: | :---: | :---: |
| ![Vịnh Hạ Long](images/1-vinh-ha-long.jpg) | ![Hang Sơn Đoòng](images/2-son-doong.jpg) | ![Thác Bản Giốc](images/3-thac-ban-gioc.jpg) |

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
