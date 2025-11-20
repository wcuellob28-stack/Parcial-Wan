// script.js - Carrito básico y menú móvil
let cartCount = 0;

function addToCart() {
  cartCount++;
  document.getElementById('cart-count').textContent = cartCount;
  alert('¡Producto añadido al carrito!');
}

// Menú móvil
document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav ul').classList.toggle('active');
});