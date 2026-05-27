import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const container = document.getElementById('productContainer');
const id = new URLSearchParams(window.location.search).get('id');
let qty = 1;

async function load() {
  if (!id) return;
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const p = await res.json();
    document.title = `${p.title} - Fleur & Co`;
    
    const pJson = JSON.stringify(p).replace(/'/g, "&#39;");
    
    container.innerHTML = `
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:4rem; align-items:center;">
        <div style="background:white; border-radius:24px; padding:3rem; box-shadow:0 10px 30px rgba(229,174,188,0.1); position:relative;">
          <img src="${p.thumbnail}" alt="${p.title}" style="width:100%; mix-blend-mode:multiply; animation: float-soft 6s infinite;">
        </div>
        <div>
          <p style="font-size:0.75rem; color:var(--text-light); text-transform:uppercase; letter-spacing:2px; margin-bottom:1rem;">${p.category}</p>
          <h1 class="serif" style="font-size:2.5rem; color:var(--text-main); margin-bottom:1rem; line-height:1.2;">${p.title}</h1>
          <p class="card-price" style="font-size:2rem; margin-bottom:1.5rem;">$${p.price}</p>
          <p style="color:var(--text-light); line-height:1.8; margin-bottom:2.5rem;">${p.description}</p>
          
          <div style="display:flex; gap:1.5rem; align-items:center;">
            <div style="display:flex; align-items:center; background:white; border-radius:999px; padding:0.5rem; box-shadow:0 5px 15px rgba(229,174,188,0.1);">
              <button onclick="window.updateQty(-1)" class="btn-icon-soft" style="width:2rem; height:2rem; background:transparent"><i data-lucide="minus"></i></button>
              <span id="qtyDisplay" style="width:2.5rem; text-align:center; font-weight:600; color:var(--text-main);">1</span>
              <button onclick="window.updateQty(1)" class="btn-icon-soft" style="width:2rem; height:2rem; background:transparent"><i data-lucide="plus"></i></button>
            </div>
            <button onclick='window.addToCart(${pJson})' class="btn-soft" style="flex:1; display:flex; justify-content:center; align-items:center; gap:0.5rem; height:3rem;">
              <i data-lucide="shopping-bag" style="width:18px"></i> Add to Bag
            </button>
          </div>
        </div>
      </div>
    `;
    lucide.createIcons();
  } catch (e) {
    container.innerHTML = '<p>Error loading product</p>';
  }
}

window.updateQty = d => { qty = Math.max(1, qty + d); document.getElementById('qtyDisplay').textContent = qty; };
window.addToCart = p => { cartStore.addToCart(p, qty); qty = 1; document.getElementById('qtyDisplay').textContent = 1; };

document.addEventListener('DOMContentLoaded', load);
