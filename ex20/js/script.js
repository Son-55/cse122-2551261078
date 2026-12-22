const previewImage = document.getElementById("preview-image");
const buttonBar = document.getElementById("effect-buttons");
const statusEl = document.getElementById("effect-status");
const copyrightEl = document.getElementById("copyright");

const EFFECT_CLASSES = [
    "effect-gray",
    "effect-xray",
    "effect-invert",
    "effect-fliph",
    "effect-flipv",
    "effect-glow",
    "effect-shadow",
    "effect-bold-shadow",
    "effect-drop-shadow",
    "effect-blur",
    "effect-wave",
    "effect-mask",
    "effect-alpha"
];

const applyEffect = (effectName, labelText) => {
    if (!previewImage) return;

    previewImage.classList.remove(...EFFECT_CLASSES);
    previewImage.classList.add(`effect-${effectName}`);

    if (statusEl) {
        statusEl.textContent = `Hiệu ứng đang chọn: ${labelText}`;
    }
};

const setActiveButton = (targetBtn) => {
    if (!buttonBar) return;
    const buttons = buttonBar.querySelectorAll(".effect-btn");
    buttons.forEach((btn) => {
        const isActive = btn === targetBtn;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
    });
};

if (buttonBar) {
    buttonBar.addEventListener("click", (event) => {
        const btn = event.target.closest(".effect-btn");
        if (!btn) return;

        const effectName = btn.dataset.effect;
        if (!effectName) return;

        setActiveButton(btn);
        applyEffect(effectName, btn.textContent.trim());
    });
}

if (copyrightEl) {
    copyrightEl.textContent = `© ${new Date().getFullYear()} CSS3 & SVG Filter Lab`;
}
