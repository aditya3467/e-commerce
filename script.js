const products = [
  { name: "Smartphone", price: 15000, rating: 4.5, category: "Electronics" },
  { name: "Laptop", price: 55000, rating: 4.7, category: "Electronics" },
  { name: "Headphones", price: 2500, rating: 4.2, category: "Electronics" },
  { name: "Smart Watch", price: 5000, rating: 4.0, category: "Electronics" },
  { name: "Bluetooth Speaker", price: 3000, rating: 4.3, category: "Electronics" },

  { name: "T-Shirt", price: 800, rating: 4.1, category: "Clothing" },
  { name: "Jeans", price: 2000, rating: 4.4, category: "Clothing" },
  { name: "Jacket", price: 3500, rating: 4.6, category: "Clothing" },
  { name: "Sneakers", price: 4000, rating: 4.5, category: "Clothing" },
  { name: "Cap", price: 500, rating: 3.9, category: "Clothing" },

  { name: "Novel Book", price: 450, rating: 4.2, category: "Books" },
  { name: "Science Book", price: 900, rating: 4.6, category: "Books" },
  { name: "Comics", price: 300, rating: 4.0, category: "Books" },
  { name: "Biography", price: 700, rating: 4.3, category: "Books" },
  { name: "History Book", price: 850, rating: 4.1, category: "Books" },

  { name: "Table Lamp", price: 1200, rating: 4.2, category: "Home" },
  { name: "Wall Clock", price: 900, rating: 4.0, category: "Home" },
  { name: "Cushion Set", price: 1500, rating: 4.4, category: "Home" },
  { name: "Curtains", price: 2200, rating: 4.3, category: "Home" },
  { name: "Bed Sheet", price: 1800, rating: 4.5, category: "Home" }
];

const productContainer = document.getElementById("productContainer");
const sortSelect = document.getElementById("sortSelect");
const categorySelect = document.getElementById("categorySelect");

let filteredProducts = [...products];

// Display products
function renderProducts(list) {
  productContainer.innerHTML = "";

  list.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <h3>${product.name}</h3>
      <span class="price">₹${product.price}</span>
      <p class="rating">${product.rating}/5</p>
      <span class="category">${product.category}</span>
    `;

    productContainer.appendChild(div);
  });
}

// Sorting logic
sortSelect.addEventListener("change", () => {
  const value = sortSelect.value;

  filteredProducts.sort((a, b) => {
    switch (value) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "rating-asc":
        return a.rating - b.rating;
      case "rating-desc":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  renderProducts(filteredProducts);
});

// Filtering logic
categorySelect.addEventListener("change", () => {
  const category = categorySelect.value;

  filteredProducts = category === "all"
    ? [...products]
    : products.filter(p => p.category === category);

  renderProducts(filteredProducts);
});

// Initial render
renderProducts(filteredProducts);
