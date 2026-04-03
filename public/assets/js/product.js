document.addEventListener('DOMContentLoaded', () => {
  const query = new URLSearchParams(window.location.search);
  const product = SITE_DATA.products.find(item => String(item.id) === query.get('id')) || SITE_DATA.products[0];
  const mount = document.getElementById('product-page');
  if (!mount || !product) return;

  let quantity = 1;
  let selectedImage = 0;

  function render() {
    mount.innerHTML = `
      <div class="container page-main">
        <div class="product-layout">
          <div>
            <div class="gallery-main"><img src="assets/img/${product.images[selectedImage]}" alt="${product.name}"></div>
            <div class="thumb-row">${product.images.map((image, index) => `<button class="thumb ${index === selectedImage ? 'active' : ''}" type="button" data-thumb="${index}"><img src="assets/img/${image}" alt="${product.name} thumbnail ${index + 1}"></button>`).join('')}</div>
          </div>
          <aside class="card product-panel">
            <div class="badge">${product.category}</div>
            <h1>${product.name}</h1>
            <p class="mb-2">${product.description}</p>
            <div class="meta-row mb-3"><span class="trust-chip">★ ${product.rating} / 5</span><span class="trust-chip">${product.reviewCount} reviews</span><span class="trust-chip">Fast EU shipping</span></div>
            <div class="price-row"><span class="price">${money(product.price)}</span><span class="compare-price">${money(product.comparePrice)}</span></div>
            <ul class="feature-list">${product.features.map(item => `<li><span style="color:var(--primary)">${ICONS.check}</span><span>${item}</span></li>`).join('')}</ul>
            <div class="qty-row"><strong>Quantity</strong><div class="qty-control"><button type="button" data-minus>${ICONS.minus}</button><span>${quantity}</span><button type="button" data-plus>${ICONS.plus}</button></div></div>
            <div class="inline-actions"><button class="btn btn-primary" type="button" data-buy-now>Add to cart</button><a class="btn btn-outline" href="shop.html">Back to shop</a></div>
            <div class="trust-row mt-3"><span class="trust-chip">${ICONS.truck} Free shipping over €50</span><span class="trust-chip">${ICONS.rotate} 30-day returns</span><span class="trust-chip">${ICONS.shield} Secure checkout</span></div>
          </aside>
        </div>
        <section class="section-sm"><div class="section-heading"><h2>You may also like</h2><p>More styles from the AVINO Vision collection.</p></div><div class="products-grid" id="related-products"></div></section>
      </div>`;

    mount.querySelectorAll('[data-thumb]').forEach(btn => btn.addEventListener('click', () => { selectedImage = Number(btn.getAttribute('data-thumb')); render(); }));
    mount.querySelector('[data-minus]')?.addEventListener('click', () => { quantity = Math.max(1, quantity - 1); render(); });
    mount.querySelector('[data-plus]')?.addEventListener('click', () => { quantity += 1; render(); });
    mount.querySelector('[data-buy-now]')?.addEventListener('click', () => addToCart(product.id, quantity));

    const related = document.getElementById('related-products');
    if (related) {
      related.innerHTML = SITE_DATA.products.filter(item => item.id !== product.id).slice(0, 3).map(productCard).join('');
      bindAddToCart(related);
    }
  }

  render();
});
