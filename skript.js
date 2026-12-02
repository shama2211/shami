
// ===============================
// SHOPIX — ТОВАРЫ
// ===============================

const products = [
    {
        id: 1,
        name: "Nova Phone Pro",
        category: "phones",
        description: "Мощный смартфон нового поколения",
        price: 8990,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600"
    },
    {
        id: 2,
        name: "AirSound Max",
        category: "audio",
        description: "Премиальные беспроводные наушники",
        price: 2490,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 3,
        name: "Watch Ultra",
        category: "accessories",
        description: "Умные часы для каждого дня",
        price: 3290,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 4,
        name: "Studio Buds",
        category: "audio",
        description: "Компактные беспроводные наушники",
        price: 1190,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600"
    },
    {
        id: 5,
        name: "Nova Phone Air",
        category: "phones",
        description: "Стильный и тонкий смартфон",
        price: 6490,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    },
    {
        id: 6,
        name: "Power Bank 20K",
        category: "accessories",
        description: "Портативная зарядка большой ёмкости",
        price: 590,
        image: "https://images.unsplash.com/photo-1609592806596-b43bada2f4c7?w=600"
    },
    {
        id: 7,
        name: "Sound Mini",
        category: "audio",
        description: "Портативная Bluetooth колонка",
        price: 890,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 8,
        name: "Smart Lens",
        category: "accessories",
        description: "Современный стильный аксессуар",
        price: 1590,
        image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600"
    }
];


// ===============================
// ПЕРЕМЕННЫЕ
// ===============================

let cart = JSON.parse(
    localStorage.getItem("shopixCart") || "[]"
);

let currentCategory = "all";

let searchText = "";

const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cartItems");
const cartElement = document.getElementById("cart");
const overlay = document.getElementById("overlay");


// ===============================
// ФОРМАТ ЦЕНЫ
// ===============================

function formatPrice(price) {
    return new Intl.NumberFormat("ru-RU").format(price)
        + " сомони";
}


// ===============================
// ПОКАЗ ТОВАРОВ
// ===============================

function renderProducts() {

    let filteredProducts = products.filter(product => {

        const categoryMatch =
            currentCategory === "all" ||
            product.category === currentCategory;

        const searchMatch =
            product.name.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;

    });

    if (filteredProducts.length === 0) {
        productsContainer.innerHTML =
            "<p>Товары не найдены.</p>";
        return;
    }

    productsContainer.innerHTML = filteredProducts.map(product => {

        return `
            <div class="product">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <div class="product-info">

                    <small>SHOPIX COLLECTION</small>

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <div class="product-bottom">

                        <span class="price">
                            ${formatPrice(product.price)}
                        </span>

                        <button
                            class="add-button"
                            onclick="addToCart(${product.id})"
                            aria-label="Добавить в корзину"
                        >
                            +
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");

}


// ===============================
// ДОБАВЛЕНИЕ В КОРЗИНУ
// ===============================

function addToCart(id) {

    const existingProduct = cart.find(
        item => item.id === id
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    saveCart();
    renderCart();

    showMessage("Товар добавлен в корзину!");
}


// ===============================
// СОХРАНЕНИЕ КОРЗИНЫ
// ===============================

function saveCart() {

    localStorage.setItem(
        "shopixCart",
        JSON.stringify(cart)
    );

}


// ===============================
// ПОКАЗ КОРЗИНЫ
// ===============================

function renderCart() {

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div style="text-align:center;padding:35px 5px;color:#888">
                <h3>Корзина пуста</h3>
                <p style="margin-top:10px;font-size:12px">
                    Добавьте понравившиеся товары.
                </p>
            </div>
        `;

    } else {

        cartContainer.innerHTML = cart.map(item => {

            const product = products.find(
                p => p.id === item.id
            );

            if (!product) return "";

            const itemTotal = product.price * item.quantity;

            total += itemTotal;
            count += item.quantity;

            return `

                <div class="cart-item">

                    <img src="${product.image}" alt="${product.name}">

                    <div class="cart-item-info">

                        <h4>${product.name}</h4>

                        <p>${formatPrice(itemTotal)}</p>

                        <div class="quantity">

                            <button onclick="changeQuantity(${product.id}, -1)">
                                −
                            </button>

                            <span>${item.quantity}</span>

                            <button onclick="changeQuantity(${product.id}, 1)">
                                +
                            </button>

                        </div>

                    </div>

                    <button
                        class="remove"
                        onclick="removeFromCart(${product.id})"
                    >
                        ×
                    </button>

                </div>

            `;

        }).join("");

    }

    document.getElementById("cartCount").textContent = count;

    document.getElementById("total").textContent =
        formatPrice(total);

}


// ===============================
// ИЗМЕНЕНИЕ КОЛИЧЕСТВА
// ===============================

function changeQuantity(id, amount) {

    const item = cart.find(
        product => product.id === id
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(
            product => product.id !== id
        );

    }

    saveCart();
    renderCart();

}


// ===============================
// УДАЛЕНИЕ ТОВАРА
// ===============================

function removeFromCart(id) {

    cart = cart.filter(
        product => product.id !== id
    );

    saveCart();
    renderCart();

}


// ===============================
// ОТКРЫТИЕ КОРЗИНЫ
// ===============================

document.getElementById("openCart").onclick = function() {

    cartElement.classList.add("open");
    overlay.classList.add("show");

};


// ===============================
// ЗАКРЫТИЕ КОРЗИНЫ
// ===============================

function closeCart() {

    cartElement.classList.remove("open");
    overlay.classList.remove("show");

}

document.getElementById("closeCart").onclick = closeCart;

overlay.onclick = closeCart;


// ===============================
// ФИЛЬТРЫ КАТЕГОРИЙ
// ===============================

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory = this.dataset.category;

        renderProducts();

    });

});


// ===============================
// ПОИСК
// ===============================

document.getElementById("searchInput").addEventListener(
    "input",
    function() {

        searchText = this.value.toLowerCase().trim();

        renderProducts();

    }
);


// ===============================
// ОФОРМЛЕНИЕ ЗАКАЗА
// ===============================

document.getElementById("checkout").onclick = function() {

    if (cart.length === 0) {

        showMessage("Сначала добавьте товары!");

        return;

    }

    showMessage(
        "Демо-магазин: подключите оформление заказа."
    );

};


// ===============================
// УВЕДОМЛЕНИЯ
// ===============================

function showMessage(message) {

    let notification = document.getElementById("notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "notification";

        notification.style.cssText = `
            position:fixed;
            bottom:25px;
            left:50%;
            transform:translateX(-50%);
            background:#171717;
            color:white;
            padding:15px 25px;
            border-radius:30px;
            font-size:12px;
            z-index:100;
            box-shadow:0 10px 30px #0002;
            text-align:center;
            max-width:90%;
        `;

        document.body.appendChild(notification);

    }

    notification.textContent = message;
    notification.style.display = "block";

    clearTimeout(window.notificationTimer);

    window.notificationTimer = setTimeout(() => {
        notification.style.display = "none";
    }, 2500);

}


// ===============================
// ЗАПУСК МАГАЗИНА
// ===============================

renderProducts();
renderCart();
