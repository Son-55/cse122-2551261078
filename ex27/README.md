# Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6) — Bài 27

## Description
Trang web **"Danh lam thắng cảnh"** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: **Card** (`.row.g-7` + `sm:col-6 lg:col-4`), **Dialog** (`<dialog class="dialog" id="md">`) và **Accordion** (`<details class="accordion-item" name="ac">`).

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex27/](https://son-55.github.io/cse122-2551261078/ex27/)

## Features
- **Lưới 3 thẻ địa danh (`.row.g-7`):** Hiển thị 1 cột trên điện thoại, 2 cột từ `sm` (`576px`), 3 cột từ `lg` (`1024px`). Ảnh `.card-img-top` cao `175px` (`object-fit: cover`).
- **Hộp thoại chi tiết (`<dialog id="md">`):** Mở bằng `data-bs-toggle="dialog" data-bs-target="#md"`, lắng nghe sự kiện `show.bs.dialog` trong `<script type="module">` để đọc `data-title` / `data-info` từ `event.relatedTarget` và cập nhật vào `#mdTitle`, `#mdBody`.
- **Accordion thuần HTML (`<details name="ac">`):** Gồm 2 mục (`Kinh nghiệm du lịch` mặc định mở, `Chi phí dự kiến` mặc định đóng), tự động đóng mục kia khi mở mục mới nhờ thuộc tính `name="ac"`.

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex27
   ```

## Usage
- Mở tệp `index.html` bằng trình duyệt web (cần Internet để tải CDN Bootstrap `6.0.0-alpha.2`).
- Bấm nút **Chi tiết** trên từng thẻ để xem lịch trình và giá vé trong hộp thoại Dialog, hoặc bấm các mục câu hỏi thường gặp bên dưới.

## Project Structure & Code Examples
```text
ex27/
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── .gitignore
├── index.html
└── README.md
```

Ví dụ lắng nghe sự kiện `show.bs.dialog` trong `index.html`:
```js
dialogEl.addEventListener("show.bs.dialog", (event) => {
    const triggerBtn = event.relatedTarget;
    if (!triggerBtn) return;
    titleEl.textContent = triggerBtn.getAttribute("data-title");
    bodyEl.textContent = triggerBtn.getAttribute("data-info");
});
```

## Screenshots
Hình ảnh 3 danh thắng sử dụng trong trang:

| Hang Sơn Đoòng | Đồng bằng sông Cửu Long | Động Phong Nha |
| :---: | :---: | :---: |
| ![Hang Sơn Đoòng](images/2-son-doong.jpg) | ![Đồng bằng sông Cửu Long](images/5-mekong.jpg) | ![Động Phong Nha](images/6-phong-nha.jpg) |

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
