const toggleBtn = document.getElementById("theme-toggle");
const statusText = document.getElementById("theme-status");
const STORAGE_KEY = "ex22-theme";

const applyTheme = (isDark) => {
    document.body.classList.toggle("dark-theme", isDark);

    if (toggleBtn) {
        toggleBtn.setAttribute("aria-checked", String(isDark));
    }

    if (statusText) {
        statusText.textContent = isDark
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (mặc định).";
    }
};

const savedTheme = localStorage.getItem(STORAGE_KEY);
if (savedTheme === "dark") {
    applyTheme(true);
}

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        const isDark = !document.body.classList.contains("dark-theme");
        applyTheme(isDark);
        localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    });
}
