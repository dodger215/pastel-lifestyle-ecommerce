import './style.css';

AOS.init({ duration: 1000, once: true });
lucide.createIcons();

const API = 'https://dummyjson.com/products';

async function initProducts() {
  const grid = document.getElementById('productGrid');
  try {
    const res = await fetch(`${API}/category/fragrances?limit=4`);
    const res2 = await fetch(`${API}/category/womens-bags?limit=4`);
    const data1 = await res.json();
    const data2 = await res2.json();
    
    const products = [...data1.products, ...data2.products].sort(() => 0.5 - Math.random());
    
    grid.innerHTML = products.map((p, i) => `
      <div class="pastel-card" data-aos="fade-up" data-aos-delay="${(i%4) * 100}">
        <img src="${p.thumbnail}" alt="${p.title}" class="card-img">
        <p style="font-size:0.75rem; color:var(--text-light); text-transform:uppercase; letter-spacing:1px; margin-bottom:0.5rem">${p.category.replace('-',' ')}</p>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-price">$${p.price}</p>
        <button class="btn-soft" style="width:100%; padding:0.6rem; font-size:0.875rem">Add to Bag</button>
      </div>
    `).join('');
  } catch (e) {
    grid.innerHTML = '<p style="text-align:center; width:100%">Could not load collection.</p>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initProducts();
});
