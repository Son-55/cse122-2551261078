function dinhDangThu(nam, thang, ngay) {
    const ngayDate = new Date(nam, thang - 1, ngay);
    const formatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });
    return formatter.format(ngayDate);
}

function hienThiLoiChao() {
    const gio = new Date().getHours();
    let loiChao;
    if (gio < 12) {
        loiChao = 'Chào buổi sáng!';
    } else if (gio < 18) {
        loiChao = 'Chào buổi chiều!';
    } else {
        loiChao = 'Chào buổi tối!';
    }
    document.getElementById('loi-chao').textContent = loiChao;
}

function inLich(nam, thang, ngay) {
    document.getElementById('o-nam').textContent = nam;
    document.getElementById('o-thang').textContent = 'Tháng ' + thang;
    document.getElementById('o-ngay').textContent = ngay;
    document.getElementById('o-thu').textContent = dinhDangThu(nam, thang, ngay);
}

hienThiLoiChao();

document.getElementById('form-lich').addEventListener('submit', function (event) {
    event.preventDefault();

    const ngay = parseInt(document.getElementById('ngay').value, 10);
    const thang = parseInt(document.getElementById('thang').value, 10);
    const nam = parseInt(document.getElementById('nam').value, 10);

    inLich(nam, thang, ngay);
});
