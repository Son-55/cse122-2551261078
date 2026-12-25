const menuLinks = document.querySelectorAll(".menu-link");
const subLinks = document.querySelectorAll(".sub-link");
const sectionTitleEl = document.getElementById("section-title");
const panelIntroEl = document.getElementById("panel-intro");
const panelDemoEl = document.getElementById("panel-demo");

const TOPIC_CONTENT = {
    html: {
        title: "Bài tập HTML cơ bản",
        intro: "Thiết kế trang web có nội dung như sau:",
        lines: [
            "Trung Tâm Tin học – ĐH KHTN",
            "Chào mừng các bạn đến với ngôn ngữ HTML"
        ]
    },
    javascript: {
        title: "Bài tập Ngôn ngữ JavaScript",
        intro: "Thực hành xử lý biến, câu điều kiện và hàm trong JavaScript:",
        lines: [
            "Lập trình tương tác phía Client",
            "Xử lý sự kiện và thao tác DOM cơ bản"
        ]
    },
    objects: {
        title: "Các đối tượng trong JavaScript",
        intro: "Làm việc với các đối tượng dựng sẵn Date, Math và String:",
        lines: [
            "Đối tượng String, Array và Date",
            "Ứng dụng vào các bài toán thực tế trên Web"
        ]
    },
    css: {
        title: "CSS và bố cục hiện đại",
        intro: "Xây dựng bố cục cổng thông tin bằng CSS Grid Areas:",
        lines: [
            "grid-template-areas: \"banner banner banner\" \"menu main qc\"",
            "Tương thích linh hoạt trên cả máy tính và điện thoại"
        ]
    }
};

const TOOL_CONTENT = {
    reverse: {
        intro: "Thiết kế trang web có nội dung như sau:",
        lines: [
            "Trung Tâm Tin học – ĐH KHTN",
            "Chào mừng các bạn đến với ngôn ngữ HTML"
        ]
    },
    analyze: {
        intro: "Ví dụ bài tập Phân tích chuỗi ký tự:",
        lines: [
            "Đếm số ký tự, số từ và tách chuỗi theo khoảng trắng",
            "Chuỗi mẫu: \"Lập trình Web cơ bản\""
        ]
    },
    replace: {
        intro: "Ví dụ bài tập Tìm và thay thế chuỗi:",
        lines: [
            "Tìm từ khóa trong đoạn văn bản và thay bằng nội dung mới",
            "Hỗ trợ thay thế toàn bộ các lần xuất hiện"
        ]
    }
};

const renderPanel = (introText, lines) => {
    if (panelIntroEl) {
        panelIntroEl.textContent = introText;
    }
    if (panelDemoEl) {
        panelDemoEl.innerHTML = "";
        lines.forEach((line) => {
            const p = document.createElement("p");
            p.textContent = line;
            panelDemoEl.appendChild(p);
        });
    }
};

menuLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        menuLinks.forEach((item) => {
            const isActive = item === link;
            item.classList.toggle("is-active", isActive);
            if (isActive) {
                item.setAttribute("aria-current", "page");
            } else {
                item.removeAttribute("aria-current");
            }
        });

        const topic = link.dataset.topic || "html";
        const content = TOPIC_CONTENT[topic];
        if (content) {
            if (sectionTitleEl) {
                sectionTitleEl.textContent = content.title;
            }
            renderPanel(content.intro, content.lines);
        }
    });
});

subLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
        subLinks.forEach((item) => {
            const isActive = item === btn;
            item.classList.toggle("is-active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });

        const tool = btn.dataset.tool || "reverse";
        const content = TOOL_CONTENT[tool];
        if (content) {
            renderPanel(content.intro, content.lines);
        }
    });
});
