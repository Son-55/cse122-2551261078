function datSo(id, n) {
    document.getElementById(id).src = "images/0" + n + ".gif";
}

function capNhat() {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();

    datSo("gio-chuc",  Math.floor(h / 10));
    datSo("gio-donvi", h % 10);
    datSo("phut-chuc", Math.floor(m / 10));
    datSo("phut-donvi", m % 10);
    datSo("giay-chuc", Math.floor(s / 10));
    datSo("giay-donvi", s % 10);

    hienLoiChao(h);
}

function hienLoiChao(h) {
    let loiChao;
    if (h < 12)      loiChao = "Chào buổi sáng!";
    else if (h < 18) loiChao = "Chào buổi chiều!";
    else             loiChao = "Chào buổi tối!";
    document.getElementById("loi-chao").textContent = loiChao;
}

capNhat();
setInterval(capNhat, 1000);
