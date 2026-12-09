const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceSort = document.getElementById("priceSort");
let products = [];
let cart = [];
priceSort.addEventListener("change", filterProducts);

async function getProducts() {
    const response = await fetch("./data/product.json");
    products = await response.json();

    renderProducts(products);
}

function renderProducts(productsArray) {
    const productCards = productsArray.map(product => {
        return `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <span>${product.price} $</span>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
    });

    document.getElementById("productsContainer").innerHTML =
        productCards.join("");
}


function filterProducts() {
    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        return (
            product.name.toLowerCase().includes(searchValue) &&
            (categoryValue === "" || product.category === categoryValue)
        );
    });
   if (priceSort.value === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
}

if (priceSort.value === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
} 

    renderProducts(filteredProducts);
}


searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
document.getElementById("productsContainer").addEventListener("click", function(event) {
    if (event.target.classList.contains("add-to-cart")) {
        const productId = Number(event.target.dataset.id);
        addToCart(productId);
    }
});
function addToCart(productId) {
    const selectedProduct = products.find(product => product.id === productId);
    cart.push(selectedProduct);
    localStorage.setItem("cart", JSON.stringify(cart));
    document.getElementById("cartCount").textContent = cart.length;
    console.log("Saved cart:", cart);
}

getProducts();


