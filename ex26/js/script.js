const formClb = document.getElementById("frmClb");
const hoTenInput = document.getElementById("hoTen");
const maSvInput = document.getElementById("maSv");
const lopSelect = document.getElementById("lop");
const ketQuaBox = document.getElementById("ketQua");

if (formClb) {
    formClb.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!formClb.checkValidity()) {
            formClb.reportValidity();
            return;
        }

        const hoTen = hoTenInput ? hoTenInput.value.trim() : "";
        const maSv = maSvInput ? maSvInput.value.trim() : "";
        const lop = lopSelect ? lopSelect.value : "";
        const selectedSkill = formClb.querySelector('input[name="kn"]:checked');
        const kyNang = selectedSkill ? selectedSkill.value : "HTML5 / CSS3";

        if (ketQuaBox) {
            ketQuaBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
            ketQuaBox.classList.remove("d-none");
        }
    });

    formClb.addEventListener("reset", () => {
        if (ketQuaBox) {
            ketQuaBox.textContent = "";
            ketQuaBox.classList.add("d-none");
        }
    });
}
