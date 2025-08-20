// 1. Datos iniciales

const products = [
  { id: 1, name: "JBL_Quantum_TWS", price: 159.990 },
  { id: 2, name: "JBL_QUANTUM_DUO", price: 249.990 },
  { id: 3, name: "JBL_QUANTUM_610", price: 189.990 },
  { id: 4, name: "JBL_QUANTUM_STREAM", price: 99.990 },
  { id: 5, name: "JBL_Quantum_350_Wireless", price: 129.990 },
  { id: 6, name: "JBL_Quantum_Stream_Talk", price: 59.990 },
];

let cart = [];
console.log(cart);
// 2. Referencias al DOM
const showCartBtn = document.getElementById("show-cart");
const cartCount = document.getElementById("cart-count");
const shopSection = document.getElementById("shop-section");
const cartSection = document.getElementById("cart-section");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("total-price");

// 3. Funciones de UI
function updateCartCount() {
  cartCount.innerText = cart.length;
}


function renderShop() {
  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = btn.closest(".product");
      const prod = {
        id: product.dataset.id,
        name: product.dataset.name,
        price: Number(product.dataset.price),
      };
      console.log(prod);
      cart.push(prod);
      updateCartCount();
    });
  });
}

function renderCart() {
  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML = `<li class="empty">Tu carrito está vacío.</li>`;
    cartTotal.innerText = "0";
    return;
  }

  console.log(cart);

  let total = 0;
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
    ${item.name} - $${item.price}
    <button class="remove-btn" data-index="${index}"><i class="bi bi-x-circle"></i></button>
    `;
    cartItems.appendChild(li);
    total += item.price;
    console.log(item);
  });
  cartTotal.innerText = total;

  //listener para eliminar
  cartItems.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      cart.splice(Number(btn.dataset.index), 1);
      updateCartCount();
      renderCart();
    });
  });
}
// 4. Mostrar carrito

if (showCartBtn) {
  const toastBootstrap = bootstrap.Toast.getOrCreateInstance(cartSection)
  showCartBtn.addEventListener('click', () => {
    toastBootstrap.show()
  })
}

updateCartCount();
renderShop();