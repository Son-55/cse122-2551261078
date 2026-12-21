# Ứng dụng Quản lý danh sách việc cần làm (To-do List) — Bài 16

## Description
Ứng dụng **Danh sách việc cần làm (To-do List)** xây dựng bằng HTML5, CSS3 và JavaScript thuần. Cho phép thêm công việc mới, đánh dấu hoàn thành/chưa hoàn thành, lọc theo trạng thái (`Tất cả`, `Chưa xong`, `Đã xong`), xóa công việc và tự động đếm số việc chưa hoàn thành.

## Demo
- **GitHub Pages (nếu đã bật):** [https://son-55.github.io/cse122-2551261078/ex16/](https://son-55.github.io/cse122-2551261078/ex16/)
- Giao diện chính gồm khung ứng dụng bo góc `12px`, đầu trang nền tím `#6d28d9`, thanh nhập liệu dùng `<form>`, danh sách công việc với viền nét đứt `#ede9fe`, nút `Xoá` (`#fde2e2` / `#b91c1c`) và bộ đếm tự động ở chân trang. Bài tập không sử dụng ảnh ngoài.

## Features
- **Thêm công việc mới:** Nhập tên việc và bấm nút `Thêm` hoặc nhấn `Enter`, tự động xóa trắng ô nhập và báo lỗi thân thiện nếu để trống.
- **Đánh dấu hoàn thành:** Bấm vào ô vuông `.todo-check` hoặc tên công việc để bật/tắt trạng thái `.done` (ô vuông tô tím `#6d28d9`, chữ gạch ngang màu `#9ca3af`).
- **Lọc công việc:** Hỗ trợ lọc `Tất cả`, `Chưa xong`, `Đã xong` bằng `Array.prototype.filter()`.
- **Xoá công việc:** Xoá từng mục khỏi mảng trạng thái và cập nhật lại DOM ngay lập tức.
- **Bộ đếm tự động:** Cập nhật chính xác dòng `"Còn X việc chưa hoàn thành"` sau mỗi thao tác.
- **Responsive & Accessibility:** Co giãn tốt trên desktop và mobile (`<= 640px`), hỗ trợ dark mode (`prefers-color-scheme: dark`), `aria-label`, `aria-live="polite"`, `aria-pressed` và điều hướng bàn phím hoàn chỉnh.

## Installation
1. Clone repository về máy:
   ```bash
   git clone https://github.com/Son-55/cse122-2551261078.git
   ```
2. Di chuyển vào thư mục bài tập:
   ```bash
   cd ex16
   ```
   *(Không cần cài đặt thư viện hay dependencies bên ngoài.)*

## Usage
- Mở `index.html` bằng trình duyệt web hoặc chạy qua Live Server trong VS Code.
- Nhập tên công việc vào ô input và nhấn `Enter` hoặc bấm `Thêm`.
- Bấm vào công việc để đánh dấu hoàn thành/chưa hoàn thành, hoặc bấm `Xoá` để loại bỏ.

## Project Structure & Code Examples
```text
ex16/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

Ví dụ các hàm mũi tên xử lý trạng thái trong `js/script.js`:
```js
const toggleTodo = (id) => {
    todos = todos.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
    );
    renderTodos();
};

const updateStats = () => {
    const remaining = todos.filter((item) => !item.done).length;
    todoCount.textContent = `Còn ${remaining} việc chưa hoàn thành`;
};
```

## Author / Contact
- **Repository:** [https://github.com/Son-55/cse122-2551261078](https://github.com/Son-55/cse122-2551261078)
- **GitHub:** [@Son-55](https://github.com/Son-55)
