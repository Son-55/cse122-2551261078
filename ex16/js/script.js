const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const formError = document.getElementById("form-error");
const todoList = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
const todoCount = document.getElementById("todo-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const copyrightEl = document.getElementById("copyright");

let todos = [
    { id: 1, title: "Ôn tập HTML5 & CSS3 Grid", done: true },
    { id: 2, title: "Hoàn thành bài thực hành JavaScript Todo List", done: false },
    { id: 3, title: "Kiểm tra giao diện responsive trên di động", done: false }
];

let nextId = 4;
let currentFilter = "all";

const updateStats = () => {
    if (!todoCount) return;
    const remaining = todos.filter((item) => !item.done).length;
    todoCount.textContent = `Còn ${remaining} việc chưa hoàn thành`;
};

const showError = (message) => {
    if (formError) {
        formError.textContent = message;
    }
};

const getFilteredTodos = () => {
    if (currentFilter === "active") {
        return todos.filter((item) => !item.done);
    }
    if (currentFilter === "done") {
        return todos.filter((item) => item.done);
    }
    return todos;
};

const toggleTodo = (id) => {
    todos = todos.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
    );
    renderTodos();
};

const deleteTodo = (id) => {
    todos = todos.filter((item) => item.id !== id);
    renderTodos();
};

const createTodoItem = (todo) => {
    const li = document.createElement("li");
    li.className = todo.done ? "todo-item done" : "todo-item";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "todo-toggle";
    toggleBtn.setAttribute("aria-pressed", String(todo.done));
    toggleBtn.setAttribute(
        "aria-label",
        `${todo.done ? "Bỏ đánh dấu hoàn thành" : "Đánh dấu hoàn thành"}: ${todo.title}`
    );
    toggleBtn.addEventListener("click", () => toggleTodo(todo.id));

    const checkBox = document.createElement("span");
    checkBox.className = "todo-check";
    checkBox.setAttribute("aria-hidden", "true");

    const titleSpan = document.createElement("span");
    titleSpan.className = "todo-title";
    titleSpan.textContent = todo.title;

    toggleBtn.appendChild(checkBox);
    toggleBtn.appendChild(titleSpan);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Xoá";
    deleteBtn.setAttribute("aria-label", `Xoá công việc: ${todo.title}`);
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    li.appendChild(toggleBtn);
    li.appendChild(deleteBtn);
    return li;
};

const renderTodos = () => {
    if (!todoList) return;

    todoList.innerHTML = "";
    const filtered = getFilteredTodos();
    const fragment = document.createDocumentFragment();

    filtered.forEach((todo) => {
        fragment.appendChild(createTodoItem(todo));
    });

    todoList.appendChild(fragment);

    if (emptyState) {
        emptyState.hidden = filtered.length > 0;
    }

    updateStats();
};

const handleAddTodo = (event) => {
    event.preventDefault();
    if (!todoInput) return;

    const title = todoInput.value.trim();
    if (!title) {
        showError("Vui lòng nhập tên công việc trước khi thêm.");
        todoInput.focus();
        return;
    }

    showError("");
    todos = [...todos, { id: nextId++, title, done: false }];
    todoInput.value = "";
    todoInput.focus();
    renderTodos();
};

if (todoForm) {
    todoForm.addEventListener("submit", handleAddTodo);
}

if (todoInput) {
    todoInput.addEventListener("input", () => {
        if (todoInput.value.trim()) {
            showError("");
        }
    });
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter || "all";
        filterButtons.forEach((item) => {
            const isActive = item === btn;
            item.classList.toggle("is-active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });
        renderTodos();
    });
});

if (copyrightEl) {
    copyrightEl.textContent = `© ${new Date().getFullYear()} To-do List`;
}

renderTodos();
