// Menu toggle
const menuIcon = document.querySelector(".menu i");
const navLinks = document.querySelector("nav .nav-links");
menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuIcon.classList.toggle("fa-bars");
  menuIcon.classList.toggle("fa-xmark");
});
document.querySelectorAll("nav .nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks.classList.contains("active")) {
      navLinks.classList.remove("active");
      menuIcon.classList.add("fa-bars");
      menuIcon.classList.remove("fa-xmark");
    }
  });
});

// Cart functionality
const cartContainer = document.querySelector(".cart-container");
const cartDropdown = document.getElementById("cartDropdown");
let cartCount = 0;

cartContainer.addEventListener("click", (e) => {
  e.stopPropagation();
  cartDropdown.classList.toggle("show");
});
document.body.addEventListener("click", () => {
  cartDropdown.classList.remove("show");
});

// Add to Cart
document.querySelectorAll(".product-card .btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const productCard = e.target.closest(".product-card");
    const name = productCard.dataset.name;
    const price = productCard.dataset.price;
    const img = productCard.querySelector("img").src;

    cartCount++;
    document.getElementById("cartCount").textContent = cartCount;

    const emptyText = cartDropdown.querySelector(".empty-cart");
    if (emptyText) emptyText.style.display = "none";

    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");
    cartItem.innerHTML = `<img src="${img}" alt="${name}"><div class="cart-info"><p>${name}</p><p>$${price}</p></div><button class="remove-item">&times;</button>`;
    cartDropdown.appendChild(cartItem);

    cartItem.querySelector(".remove-item").addEventListener("click", () => {
      cartItem.remove();
      cartCount--;
      document.getElementById("cartCount").textContent = cartCount;
      if (cartCount === 0) {
        const p = document.createElement("p");
        p.classList.add("empty-cart");
        p.textContent = "Your cart is empty";
        cartDropdown.appendChild(p);
      }
    });
  });
});

// Search & Filter
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const priceValue = document.getElementById("priceValue");
const productCards = document.querySelectorAll(".product-card");

priceFilter.addEventListener("input", () => {
  priceValue.textContent = `$${priceFilter.value}`;
  filterProducts();
});
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

function filterProducts() {
  const search = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const maxPrice = parseFloat(priceFilter.value);

  productCards.forEach((card) => {
    const name = card.dataset.name.toLowerCase();
    const cat = card.dataset.category;
    const price = parseFloat(card.dataset.price);

    if (
      name.includes(search) &&
      (category === "all" || cat === category) &&
      price <= maxPrice
    ) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
