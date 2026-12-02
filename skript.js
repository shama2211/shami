
const shoes = [
    {
        id: 1,
        name: "Nike Air Max",
        category: "Кроссовки",
        price: 850,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 2,
        name: "Adidas Sneakers",
        category: "Кроссовки",
        price: 750,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600"
    },
    {
        id: 3,
        name: "Классические туфли",
        category: "Туфли",
        price: 950,
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600"
    },
    {
        id: 4,
        name: "Кожаные ботинки",
        category: "Ботинки",
        price: 1100,
        image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600"
    },
    {
        id: 5,
        name: "Зимние сапоги",
        category: "Сапоги",
        price: 1200,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
    },
    {
        id: 6,
        name: "Летние сандалии",
        category: "Сандалии",
        price: 400,
        image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600"
    },
    {
        id: 7,
        name: "Спортивные кроссовки",
        category: "Кроссовки",
        price: 900,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600"
    },
    {
        id: 8,
        name: "Мужские туфли",
        category: "Туфли",
        price: 1000,
        image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600"
    },
    {
        id: 9,
        name: "Женские сапоги",
        category: "Сапоги",
        price: 1300,
        image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600"
    }
];

let cart = [];
let currentCategory = "Все";

const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");

function showProducts() {
    const searchText = searchInput.value.toLowerCase();

    const filtered = shoes.filter(shoe => {
        const matchesCategory =
            currentCategory === "Все" ||
            shoe.category === currentCategory;

        const matchesSearch =
            shoe.name.toLowerCase().includes(searchText) ||
            shoe.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    productsContainer.innerHTML = "";

    if (filtered.length === 0) {
        productsContainer.innerHTML = "<p>Обувь не найдена.</p>";
        return;
    }

    filtered.forEach(shoe => {
        productsContainer.innerHTML += `
            <div class="product">
                <img src="${shoe.image}" alt="${shoe.name}">
                <div class="product-info">
                    <p class="category-name">${shoe.category}</p>
                    <h3>${shoe.name}</h3>
                    <p class="price">${shoe.price} сомони</p>
                    <button class="add-btn"
                        onclick="addToCart(${shoe.id})">
                        Добавить в корзину
                    </button>
                </div>
            </div>
        `;
    });
}

function filterProducts(category) {
    currentCategory = category;

    document.querySelectorAll(".categories button").forEach(button => {
        button.classList.toggle(
            "active",
            button.textContent.trim() === category
        );
    });

    showProducts();
}

function addToCart(id) {
    const shoe = shoes.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...shoe, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");

    document.getElementById("cartCount").textContent =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    cartItems.innerHTML = cart.length
        ? cart.map(item => `
            <div class="cart-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>${item.price * item.quantity} сом.</span>
                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    ✕
                </button>
            </div>
        `).join("")
        : "<p>Корзина пустая.</p>";

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    document.getElementById("total").textContent = total;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function openCart() {
    document.getElementById("cart").classList.add("open");
    document.getElementById("overlay").classList.add("show");
}

function closeCart() {
    document.getElementById("cart").classList.remove("open");
    document.getElementById("overlay").classList.remove("show");
}

function checkout() {
    if (cart.length === 0) {
        alert("Сначала добавь обувь в корзину!");
        return;
    }

    alert("Спасибо! Это учебный проект. Реальная оплата не подключена.");
}

searchInput.addEventListener("input", showProducts);

showProducts();
updateCart();
