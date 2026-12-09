let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function renderCart() {
    cartItems.innerHTML = cart.map((product, index) => {
        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price} $</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    }).join("");

    const total = cart.reduce((sum, product) => {
        return sum + Number(product.price);
    }, 0);

    cartTotal.textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();
}

renderCart();
