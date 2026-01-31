let cart = [];
let products = [];

async function loadProducts() {
  const response = await fetch('products.json');
  products = await response.json();
  displayProducts();
}

function displayProducts() {
  const productSection = document.getElementById('products');
  productSection.innerHTML = '';
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
    `;
    productSection.appendChild(div);
  });
}

function addToCart(product, price) {
  cart.push({product, price});
  displayCart();
}

function displayCart() {
  const cartList = document.getElementById('cart-items');
  cartList.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    let li = document.createElement('li');
    li.textContent = `${item.product} - $${item.price}`;
    cartList.appendChild(li);
    total += item.price;
  });
  document.getElementById('cart-total').textContent = `Total: $${total}`;
}

loadProducts();