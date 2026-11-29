// Hazel Nuts sample menu — edit names, prices, photos and descriptions here.
const items = [
  {
    name: "Chocolate Fudge Cake",
    category: "CAKES & DESSERTS",
    description: "Rich cocoa sponge with a smooth chocolate finish.",
    price: 450,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    alt: "Rich chocolate layer cake"
  },
  {
    name: "Butter Croissant",
    category: "FRESHLY BAKED",
    description: "Flaky, buttery layers with a delicate golden crust.",
    price: 110,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    alt: "Golden flaky croissants"
  },
  {
    name: "Artisan Sourdough",
    category: "BREADS",
    description: "A rustic loaf with a crisp crust and airy centre.",
    price: 180,
    image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=900&q=85",
    alt: "Fresh artisan sourdough loaf"
  },
  {
    name: "Vanilla Cupcake",
    category: "CAKES & DESSERTS",
    description: "Soft vanilla sponge topped with silky buttercream.",
    price: 85,
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85",
    alt: "Vanilla cupcake with frosting"
  },
  {
    name: "Chocolate Chip Cookies",
    category: "COOKIES",
    description: "Golden edges, soft centres and plenty of chocolate.",
    price: 160,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85",
    alt: "Fresh chocolate chip cookies"
  },
  {
    name: "Classic Glazed Donut",
    category: "SWEET TREATS",
    description: "A soft, fluffy favourite with a simple sweet glaze.",
    price: 95,
    image: "https://images.unsplash.com/photo-1551024506-0bcf9d?auto=format&fit=crop&w=900&q=85",
    alt: "Glazed bakery donut"
  }
];

const quantities = {};
const products = document.getElementById("products");

items.forEach((item, index) => {
  const card = document.createElement("article");
  card.className = "item";
  card.innerHTML = `
    <img class="item-image" src="${item.image}" alt="${item.alt}" loading="lazy">
    <div class="item-info">
      <p class="item-category">${item.category}</p>
      <h3>${item.name}</h3>
      <p class="item-description">${item.description}</p>
      <div class="item-bottom">
        <span class="item-price">₹${item.price}</span>
        <button class="add-button" type="button" data-index="${index}">Add to order +</button>
      </div>
    </div>`;
  products.appendChild(card);
});

function showCart() {
  const cart = document.getElementById("cart");
  let total = 0;
  cart.innerHTML = "";

  for (const index in quantities) {
    const item = items[index];
    const quantity = quantities[index];
    const cost = item.price * quantity;
    total += cost;

    const li = document.createElement("li");
    const itemName = document.createElement("span");
    const itemCost = document.createElement("strong");
    itemName.textContent = `${item.name} × ${quantity}`;
    itemCost.textContent = `₹${cost}`;
    li.append(itemName, itemCost);
    cart.appendChild(li);
  }

  if (total === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-cart";
    empty.textContent = "Your basket is waiting for something lovely.";
    cart.appendChild(empty);
  }
  document.getElementById("total").textContent = total;
}

products.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  const index = button.dataset.index;
  quantities[index] = (quantities[index] || 0) + 1;
  showCart();
});

document.getElementById("clearCart").addEventListener("click", () => {
  Object.keys(quantities).forEach((index) => delete quantities[index]);
  showCart();
});

// Demo form: displays a confirmation only; it does not send/store messages.
document.getElementById("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  document.getElementById("reply").textContent =
    `Thank you, ${name}! This is a demo form, so no message was sent.`;
  event.target.reset();
});

showCart();
