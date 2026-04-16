// Productos
const products = [
  { id: 1, name: 'Kingston DataTraveler 100 G3', capacity: '32 GB', price: 8.99,  img: 'img/usb_32gb.png',  speed: '100MB/s' },
  { id: 2, name: 'Kingston DataTraveler Exodia', capacity: '64 GB', price: 13.99, img: 'img/usb_64gb.png',  speed: '130MB/s' },
  { id: 3, name: 'Kingston DataTraveler Max',    capacity: '128 GB', price: 22.99, img: 'img/usb_128gb.png', speed: '170MB/s' },
  { id: 4, name: 'Kingston DataTraveler Kyson',  capacity: '256 GB', price: 38.99, img: 'img/usb_256gb.png', speed: '200MB/s' },
];

// Renderizar tarjetas
const grid = document.getElementById('productsGrid');
products.forEach(p => {
  const card = document.createElement('div');
  card.className = 'product-card glass';
  card.innerHTML = `
    <img src="${p.img}" alt="${p.name}" loading="lazy" />
    <div class="capacity">${p.capacity}</div>
    <h3>${p.name}</h3>
    <p class="price">USB 3.0 · ${p.speed} &nbsp;|&nbsp; <strong>$${p.price}</strong></p>
    <button class="add-btn" data-id="${p.id}">Agregar al carrito</button>
  `;
  grid.appendChild(card);
});

// Carrito
let cart = [];

function getCount() { return cart.reduce((s, i) => s + i.qty, 0); }
function updateBadge() { document.getElementById('cartCount').textContent = getCount(); }

grid.addEventListener('click', e => {
  if (!e.target.classList.contains('add-btn')) return;
  const pid = +e.target.dataset.id;
  const prod = products.find(p => p.id === pid);
  const item = cart.find(i => i.id === pid);
  item ? item.qty++ : cart.push({ ...prod, qty: 1 });
  updateBadge();
  e.target.textContent = '✓ Añadido';
  setTimeout(() => e.target.textContent = 'Agregar al carrito', 1200);
});

// Modal carrito
const modal = document.getElementById('cartModal');
document.getElementById('cartBtn').addEventListener('click', () => {
  renderCart();
  modal.classList.add('open');
});
document.getElementById('closeCart').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });

function renderCart() {
  const container = document.getElementById('cartItems');
  if (!cart.length) { container.innerHTML = '<p style="color:var(--muted)">Tu carrito está vacío.</p>'; document.getElementById('cartTotal').textContent = ''; return; }
  container.innerHTML = cart.map(i =>
    `<div class="cart-item"><span>${i.capacity} – ${i.name}</span><span>x${i.qty} · $${(i.price * i.qty).toFixed(2)}</span></div>`
  ).join('');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = `Total: $${total.toFixed(2)}`;
}

document.getElementById('checkoutBtn').addEventListener('click', () => {
  alert('¡Gracias por tu compra! Nos pondremos en contacto contigo pronto. 🎉');
  cart = [];
  updateBadge();
  modal.classList.remove('open');
});

// Formulario contacto
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('formMsg').textContent = '✅ ¡Mensaje enviado! Te responderemos pronto.';
  e.target.reset();
  setTimeout(() => document.getElementById('formMsg').textContent = '', 4000);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.background =
    window.scrollY > 50 ? 'rgba(5,6,15,0.85)' : 'rgba(255,255,255,0.06)';
});

// Intersection Observer – animación entrada
const observer = new IntersectionObserver(entries => {
  entries.forEach(el => {
    if (el.isIntersecting) { el.target.style.opacity = 1; el.target.style.transform = 'translateY(0)'; }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .feat-card').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});
