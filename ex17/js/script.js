const form = document.getElementById("register-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const formStatus = document.getElementById("form-status");
const copyrightEl = document.getElementById("copyright");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const setFieldState = (input, isValid, message) => {
    if (!input) return false;
    const msgEl = document.getElementById(`${input.id}-msg`);

    input.classList.remove("is-valid", "is-error");
    input.classList.add(isValid ? "is-valid" : "is-error");
    input.setAttribute("aria-invalid", String(!isValid));

    if (msgEl) {
        msgEl.classList.remove("is-valid", "is-error");
        msgEl.classList.add(isValid ? "is-valid" : "is-error");
        msgEl.textContent = isValid ? "✓ Hợp lệ" : `✗ ${message}`;
    }

    return isValid;
};

const validateFullName = () => {
    if (!fullNameInput) return false;
    const value = fullNameInput.value.trim();

    if (!value) {
        return setFieldState(fullNameInput, false, "Họ và tên không được để trống");
    }
    if (value.length < 2) {
        return setFieldState(fullNameInput, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return setFieldState(fullNameInput, true);
};

const validateEmail = () => {
    if (!emailInput) return false;
    const value = emailInput.value.trim();

    if (!value) {
        return setFieldState(emailInput, false, "Email không được để trống");
    }
    if (!value.includes("@")) {
        return setFieldState(emailInput, false, "Email không hợp lệ (thiếu ký tự @)");
    }
    if (!EMAIL_REGEX.test(value)) {
        return setFieldState(emailInput, false, "Email không hợp lệ (thiếu tên miền)");
    }
    return setFieldState(emailInput, true);
};

const validatePassword = () => {
    if (!passwordInput) return false;
    const value = passwordInput.value;

    if (!value) {
        return setFieldState(passwordInput, false, "Mật khẩu không được để trống");
    }
    if (value.length < 6) {
        return setFieldState(passwordInput, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return setFieldState(passwordInput, true);
};

const validateConfirmPassword = () => {
    if (!confirmPasswordInput || !passwordInput) return false;
    const value = confirmPasswordInput.value;

    if (!value) {
        return setFieldState(confirmPasswordInput, false, "Vui lòng nhập lại mật khẩu");
    }
    if (value !== passwordInput.value) {
        return setFieldState(confirmPasswordInput, false, "Mật khẩu xác nhận không khớp");
    }
    return setFieldState(confirmPasswordInput, true);
};

const showFormStatus = (isSuccess, text) => {
    if (!formStatus) return;
    formStatus.classList.remove("is-success", "is-error");
    formStatus.classList.add(isSuccess ? "is-success" : "is-error");
    formStatus.textContent = text;
};

const validateAll = () => {
    const results = [
        validateFullName(),
        validateEmail(),
        validatePassword(),
        validateConfirmPassword()
    ];
    return results.every(Boolean);
};

const handleSubmit = (event) => {
    event.preventDefault();
    const isFormValid = validateAll();

    if (isFormValid) {
        showFormStatus(true, "✓ Đăng ký tài khoản thành công!");
    } else {
        showFormStatus(false, "✗ Vui lòng kiểm tra lại các thông tin chưa hợp lệ.");
        const firstInvalid = form ? form.querySelector(".is-error") : null;
        if (firstInvalid) {
            firstInvalid.focus();
        }
    }
};

if (fullNameInput) {
    fullNameInput.addEventListener("input", validateFullName);
}

if (emailInput) {
    emailInput.addEventListener("input", validateEmail);
}

if (passwordInput) {
    passwordInput.addEventListener("input", () => {
        validatePassword();
        if (confirmPasswordInput && confirmPasswordInput.value.length > 0) {
            validateConfirmPassword();
        }
    });
}

if (confirmPasswordInput) {
    confirmPasswordInput.addEventListener("input", validateConfirmPassword);
}

if (form) {
    form.addEventListener("submit", handleSubmit);
}

if (copyrightEl) {
    copyrightEl.textContent = `© ${new Date().getFullYear()} Form Validation`;
}
