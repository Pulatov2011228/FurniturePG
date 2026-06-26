// Global til holati va qidiruv kaliti
let currentLang = 'uz';
let currentCategory = 'all';
let searchQuery = '';

// Tarjimalar lug'ati (Sinf tizimi)
const i18n = {
    uz: {
        searchPlaceholder: "Mebellarni qidirish...", auth: "Kirish",
        heroTitle: "Premium Global Uy Jihozlari", heroDesc: "Sizning uyingiz uchun mo'ljallangan dunyo miqyosidagi barcha premium jihozlar va dekorlar.",
        buy: "Savatga", loc: "Toshkent shahri, Amir Temur ko'chasi, 105-uy", hoursTitle: "Ish vaqti", hours: "Har kuni: 09:00 - 21:00", rights: "Barcha huquqlar himoyalangan.",
        cats: { all: "Barchasi", divan: "Divanlar", stul: "Stullar & Kreslolar", shkaf: "Shkaflar & Komodlar", oshxona: "Oshxona jihozlari", yoruglik: "Yoritish jihozlari", dekor: "Uy dekoratsiyasi" },
        materials: ["Eman daraxti", "Eko-charm", "Marmar & Metall", "Suyuq Shisha", "Yumshoq Velur"]
    },
    ru: {
        searchPlaceholder: "Поиск мебели...", auth: "Войти",
        heroTitle: "Премиальная Мебель для Дома", heroDesc: "Все виды премиальной мебели и декора со всего мира для вашего идеального интерьера.",
        buy: "В корзину", loc: "г. Ташкент, ул. Амира Темура, 105", hoursTitle: "Рабочее время", hours: "Ежедневно: 09:00 - 21:00", rights: "Все права защищены.",
        cats: { all: "Все", divan: "Диваны", stul: "Стулья и Кресла", shkaf: "Шкафы и Комоды", oshxona: "Кухонная утварь", yoruglik: "Освещение", dekor: "Декор для дома" },
        materials: ["Дубовое дерево", "Эко-кожа", "Мрамор и Металл", "Жидкое стекло", "Мягкий велюр"]
    },
    en: {
        searchPlaceholder: "Search furniture...", auth: "Sign In",
        heroTitle: "Premium Home Furnishings", heroDesc: "All premium furniture and decors from around the world for your absolute comfort.",
        buy: "Add to Cart", loc: "Tashkent city, Amir Temur street, 105", hoursTitle: "Working Hours", hours: "Everyday: 09:00 - 21:00", rights: "All rights reserved.",
        cats: { all: "All", divan: "Sofas", stul: "Chairs & Armchairs", shkaf: "Wardrobes & Cabinets", oshxona: "Kitchenware", yoruglik: "Lighting", dekor: "Home Decor" },
        materials: ["Oak Wood", "Eco-Leather", "Marble & Metal", "Liquid Glass", "Soft Velour"]
    },
    zh: {
        searchPlaceholder: "搜索家具...", auth: "登录",
        heroTitle: "高端全 kit 家居设计", heroDesc: "来自世界各地的所有优质家具和装饰品，为您打造完美的室内空间。",
        buy: "加入购物车", loc: "塔什干市, 阿米尔·铁木尔路, 105号", hoursTitle: "营业时间", hours: "每天: 09:00 - 21:00", rights: "版权所有.",
        cats: { all: "全部", divan: "沙发系列", stul: "椅子与扶手椅", shkaf: "衣柜与储物柜", oshxona: "厨房家具", yoruglik: "灯具照明", dekor: "家居装饰" },
        materials: ["橡木原木", "环保皮革", "大理石与金属", "钢化玻璃", "高级天鹅绒"]
    }
};

// Dunyodagi barcha jihozlar bazasini simulyatsiya qilish (Har bir tur uchun kengaytirilgan ro'yxat)
const baseItems = [
    { cat: 'divan', img: '🛋️', uz: 'Chesterfield Divan', ru: 'Диван Честерфилд', en: 'Chesterfield Sofa', zh: '切斯特菲尔德沙发', price: 8500000 },
    { cat: 'divan', img: '🛋️', uz: 'U burchakli katta divan', ru: 'Угловой большой диван', en: 'Large U-Shaped Sofa', zh: '大型U型沙发', price: 12000000 },
    { cat: 'stul', img: '🪑', uz: 'Skandinavcha premium stul', ru: 'Скандинавский стул', en: 'Scandinavian Chair', zh: '北欧高级椅子', price: 750000 },
    { cat: 'stul', img: '👑', uz: 'Qirollik kreslosi', ru: 'Королевское кресло', en: 'Royal Armchair', zh: '皇家扶手椅', price: 3400000 },
    { cat: 'shkaf', img: '🚪', uz: 'Kupe Garderob Shkaf', ru: 'Шкаф-купе Гардероб', en: 'Sliding Wardrobe', zh: '推拉门衣柜', price: 6200000 },
    { cat: 'shkaf', img: '🗄️', uz: 'Premium Kitob Javoni', ru: 'Премиум Книжный шкаф', en: 'Premium Bookcase', zh: '高档书柜', price: 4100000 },
    { cat: 'oshxona', img: '🍽️', uz: 'Marmar sirtli Stol to\'plami', ru: 'Обеденный стол из мрамора', en: 'Marble Dining Table Set', zh: '大理石餐桌组合', price: 9800000 },
    { cat: 'oshxona', img: '🍷', uz: 'Premium Bar jihozi', ru: 'Премиальная барная стойка', en: 'Luxury Bar Cabinet', zh: '奢华吧台柜', price: 5500000 },
    { cat: 'yoruglik', img: '💡', uz: 'Xrustal Lyustra Premium', ru: 'Хрустальная люстра', en: 'Crystal Chandelier', zh: '水晶吊灯', price: 3800000 },
    { cat: 'yoruglik', img: '🏮', uz: 'Zamonaviy Torsher', ru: 'Современный торшер', en: 'Modern Floor Lamp', zh: '现代落地灯', price: 1200000 },
    { cat: 'dekor', img: '🖼️', uz: 'Abstrakt devor surati', ru: 'Абстрактная картина', en: 'Abstract Wall Art', zh: '抽象壁画', price: 1500000 },
    { cat: 'dekor', img: '🏺', uz: 'Antik uslubdagi Vaza', ru: 'Античная ваза', en: 'Antique Ceramic Vase', zh: '古董陶瓷花瓶', price: 900000 }
];

// 20 tadan ko'p variant hosil qilish uchun dinamik massiv yaratamiz
const productsData = [];
baseItems.forEach((item, index) => {
    for(let i = 1; i <= 6; i++) {
        productsData.push({
            id: `${item.cat}-${index}-${i}`,
            category: item.cat,
            img: item.img,
            names: { uz: `${item.uz} v-${i}`, ru: `${item.ru} v-${i}`, en: `${item.en} v-${i}`, zh: `${item.zh} v-${i}` },
            price: item.price + (i * 150000),
            matIndex: (index + i) % 5
        });
    }
});

// Yuklanganda ishga tushadi
document.addEventListener("DOMContentLoaded", () => {
    updateStaticTexts();
    renderProducts();
});

// Matnlarni tanlangan tilga qarab yangilash
function updateStaticTexts() {
    const t = i18n[currentLang];
    document.getElementById("searchInput").placeholder = t.searchPlaceholder;
    document.getElementById("authBtn").innerText = t.auth;
    document.getElementById("heroTitle").innerText = t.heroTitle;
    document.getElementById("heroDesc").innerText = t.heroDesc;
    document.getElementById("fLoc").innerText = t.loc;
    document.getElementById("fHoursTitle").innerText = t.hoursTitle;
    document.getElementById("fHours").innerText = t.hours;
    document.getElementById("fRights").innerText = t.rights;

    // Kategoriya tugmalarini tarjima qilish
    const navButtons = document.querySelectorAll(".category-nav .nav-btn");
    navButtons.forEach(btn => {
        const catKey = btn.getAttribute("data-cat");
        if(t.cats[catKey]) btn.innerText = t.cats[catKey];
    });
}

// Qidiruv funksiyasi (Input o'zgarganda)
function handleSearch() {
    searchQuery = document.getElementById("searchInput").value.toLowerCase();
    renderProducts();
}

// Kategoriya bo'yicha saralash
function filterCategory(category) {
    currentCategory = category;
    const buttons = document.querySelectorAll(".category-nav .nav-btn");
    buttons.forEach(btn => btn.classList.remove("active"));
    
    const activeBtn = Array.from(buttons).find(btn => btn.getAttribute("data-cat") === category);
    if(activeBtn) activeBtn.classList.add("active");

    renderProducts();
}

// Tilni o'zgartirish
function changeLanguage() {
    currentLang = document.getElementById("langSelect").value;
    updateStaticTexts();
    renderProducts();
}

// Mahsulotlarni chiqarish
function renderProducts() {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = "";
    const t = i18n[currentLang];

    const filtered = productsData.filter(p => {
        const matchCategory = currentCategory === 'all' || p.category === currentCategory;
        const nameInLang = p.names[currentLang].toLowerCase();
        const matchSearch = nameInLang.includes(searchQuery);
        return matchCategory && matchSearch;
    });

    filtered.forEach(p => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        const materialText = t.materials[p.matIndex];
        const formattedPrice = p.price.toLocaleString(currentLang === 'uz' ? 'uz-UZ' : 'ru-RU') + (currentLang === 'en' ? ' UZS' : currentLang === 'zh' ? ' 苏姆' : " so'm");

        card.innerHTML = `
            <div class="img-container">${p.img}</div>
            <h3>${p.names[currentLang]}</h3>
            <div class="material">${materialText}</div>
            <div class="card-footer">
                <span class="price">${formattedPrice}</span>
                <button class="buy-btn" onclick="alert('Added to cart!')">${t.buy}</button>
            </div>
        `;
        grid.appendChild(card);
    });
}