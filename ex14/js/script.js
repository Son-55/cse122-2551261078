const wonders = [
    {
        name: "Vịnh Hạ Long",
        image: "images/1-vinh-ha-long.jpg",
        description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
        name: "Hang Sơn Đoòng",
        image: "images/2-son-doong.jpg",
        description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
        name: "Thác Bản Giốc",
        image: "images/3-thac-ban-gioc.jpg",
        description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
        name: "Fansipan",
        image: "images/4-fansipan.jpg",
        description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
        name: "Đồng bằng sông Cửu Long",
        image: "images/5-mekong.jpg",
        description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
        name: "Động Phong Nha",
        image: "images/6-phong-nha.jpg",
        description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
];

function renderWonders() {
    const container = document.getElementById("wonders-list");
    if (!container) {
        return;
    }

    container.innerHTML = "";
    const fragment = document.createDocumentFragment();

    wonders.forEach(function (item, index) {
        if (!item || !item.name || !item.image || !item.description) {
            return;
        }

        const card = document.createElement("article");
        card.className = "wonder-card";
        card.tabIndex = 0;
        card.setAttribute("aria-label", (index + 1) + ". " + item.name);

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;
        img.loading = "lazy";

        const title = document.createElement("h2");
        title.textContent = (index + 1) + ". " + item.name;

        const desc = document.createElement("p");
        desc.textContent = item.description;

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(desc);
        fragment.appendChild(card);
    });

    container.appendChild(fragment);
}

renderWonders();
