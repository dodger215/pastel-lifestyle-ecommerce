import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const cartItems = document.getElementById('cartItems');
const subTotal = document.getElementById('subTotal');
const totalAmt = document.getElementById('totalAmt');

function render() {
  const cart = cartStore.getCart();
  if (!cart.length) {
    cartItems.innerHTML = '<div style="text-align:center; padding:4rem; background:white; border-radius:24px;"><p style="font-size:1.125rem; color:var(--text-light); margin-bottom:1.5rem;">Your bag is empty.</p><a href="/products.html" class="btn-soft">Continue Shopping</a></div>';
    document.getElementById('cartLayout').children[1].style.display = 'none';
    return;
  }
  
  document.getElementById('cartLayout').children[1].style.display = 'block';

  let sub = 0;
  cartItems.innerHTML = cart.map(item => {
    sub += item.price * item.quantity;
    return `
      <div style="display:flex; align-items:center; gap:1.5rem; padding:1.5rem; background:white; border-radius:20px; margin-bottom:1rem; box-shadow:0 5px 15px rgba(229,174,188,0.05);">
        <img src="${item.thumbnail}" style="width:80px; height:80px; object-fit:contain; mix-blend-mode:multiply;">
        <div style="flex:1">
          <h3 style="font-weight:600; font-size:1.1rem; color:var(--text-main); margin-bottom:0.25rem;">${item.title}</h3>
          <p class="card-price" style="margin-bottom:0; font-size:1.1rem;">$${item.price}</p>
        </div>
        <div style="display:flex; align-items:center; background:var(--blush); border-radius:999px; padding:0.25rem;">
          <button onclick="window.updateQty(${item.id}, ${item.quantity-1})" class="btn-icon-soft" style="width:2rem; height:2rem; background:transparent;"><i data-lucide="minus"></i></button>
          <span style="width:2rem; text-align:center; font-weight:600; color:var(--text-main);">${item.quantity}</span>
          <button onclick="window.updateQty(${item.id}, ${item.quantity+1})" class="btn-icon-soft" style="width:2rem; height:2rem; background:transparent;"><i data-lucide="plus"></i></button>
        </div>
        <button onclick="window.removeItem(${item.id})" class="btn-icon-soft" style="background:white; color:var(--text-light);"><i data-lucide="x"></i></button>
      </div>
    `;
  }).join('');
  lucide.createIcons();
  
  subTotal.textContent = `$${sub.toFixed(2)}`;
  totalAmt.textContent = `$${sub.toFixed(2)}`;
}

window.updateQty = (id, q) => { if(q>=1) { cartStore.updateQuantity(id, q); render(); }};
window.removeItem = id => { cartStore.removeFromCart(id); render(); };

document.addEventListener('DOMContentLoaded', render);
