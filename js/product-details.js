/**
 * Product Details Logic
 */

class ProductDetails {
    constructor() {
        this.productId = new URLSearchParams(window.location.search).get('id');
        this.product = null;
        this.init();
    }

    async init() {
        if (!this.productId) {
            window.location.href = 'products.html';
            return;
        }

        await this.fetchProduct();
        if (this.product) {
            this.renderDetails();
            this.renderRelated();
        }
    }

    async fetchProduct() {
        try {
            const res = await fetch('data/products.json');
            const products = await res.json();
            this.product = products.find(p => p.id == this.productId);
        } catch (err) {
            console.error(err);
        }
    }

    renderDetails() {
        const container = document.getElementById('product-details-content');
        if (!container) return;

        document.getElementById('breadcrumb-current').textContent = this.product.name;
        document.title = `${this.product.name} | EVOLVE`;

        container.innerHTML = `
            <div class="product-gallery animate-fade-in">
                <div class="main-image">
                    <img id="current-image" src="${this.product.images[0]}" alt="${this.product.name}">
                </div>
                <div class="thumbnails">
                    ${this.product.images.map((img, i) => `
                        <div class="thumb ${i === 0 ? 'active' : ''}" onclick="changeImage('${img}', this)">
                            <img src="${img}" alt="Thumbnail">
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="product-details-info animate-fade-up">
                <p class="product-category" style="font-size: 16px;">${this.product.brand} | ${this.product.category}</p>
                <h1 style="font-size: 40px; margin-bottom: 15px;">${this.product.name}</h1>
                
                <div class="product-rating" style="font-size: 18px; margin-bottom: 25px;">
                    ${this.generateStars(this.product.rating)}
                    <span style="color: var(--gray-text); margin-left: 10px;">(48 Reviews)</span>
                </div>

                <div class="product-price-wrapper" style="margin-bottom: 30px;">
                    <span class="product-price" style="font-size: 32px;">₹${(this.product.price * 80).toLocaleString('en-IN')}</span>
                    ${this.product.oldPrice ? `<span class="product-old-price" style="font-size: 24px;">₹${(this.product.oldPrice * 80).toLocaleString('en-IN')}</span>` : ''}
                </div>

                <p class="product-desc" style="margin-bottom: 40px; font-size: 18px; color: var(--gray-text);">
                    ${this.product.description}
                </p>

                <div class="actions flex gap-20" style="margin-bottom: 40px;">
                    <div class="qty-selector">
                        <button class="qty-btn" onclick="updateDetailQty(-1)">-</button>
                        <input type="text" value="1" class="qty-input" id="detail-qty" readonly>
                        <button class="qty-btn" onclick="updateDetailQty(1)">+</button>
                    </div>
                    <button class="btn btn-primary" style="flex: 1; padding: 18px;" onclick="addToCartWithQty(${this.product.id})">
                        <i class="bi bi-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn btn-outline" style="padding: 18px;" onclick="addToWishlist(${this.product.id})">
                        <i class="bi bi-heart"></i>
                    </button>
                </div>

                <div class="specs" style="border-top: 1px solid var(--border-color); padding-top: 30px;">
                    <p style="margin-bottom: 10px;"><strong>Availability:</strong> <span style="color: ${this.product.stock > 0 ? '#28a745' : '#dc3545'}">${this.product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></p>
                    <p style="margin-bottom: 10px;"><strong>Category:</strong> ${this.product.category}</p>
                    <p><strong>Free Delivery:</strong> Orders over ₹10,000</p>
                </div>
            </div>
        `;
    }

    async renderRelated() {
        const relatedContainer = document.getElementById('related-products');
        if (!relatedContainer) return;

        try {
            const res = await fetch('data/products.json');
            const products = await res.json();
            const related = products
                .filter(p => p.category === this.product.category && p.id !== this.product.id)
                .slice(0, 4);

            if (related.length === 0) {
                relatedContainer.closest('section').style.display = 'none';
                return;
            }

            relatedContainer.innerHTML = related.map(p => this.createProductCard(p)).join('');
        } catch (err) {
            console.error(err);
        }
    }

    createProductCard(product) {
        return `
            <div class="product-card animate-fade-up">
                <div class="product-image-wrapper">
                    <img src="${product.images[0]}" alt="${product.name}" class="product-image">
                </div>
                <div class="product-info">
                    <p class="product-category">${product.category}</p>
                    <a href="product-details.html?id=${product.id}"><h3 class="product-name">${product.name}</h3></a>
                    <div class="product-price-wrapper">
                        <span class="product-price">₹${(product.price * 80).toLocaleString('en-IN')}</span>
                    </div>
                </div>
            </div>
        `;
    }

    generateStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            stars += `<i class="bi bi-star${i <= rating ? '-fill' : (i - 0.5 <= rating ? '-half' : '')}" style="color: #ffc107;"></i>`;
        }
        return stars;
    }
}

window.changeImage = (src, thumb) => {
    document.getElementById('current-image').src = src;
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
};

window.updateDetailQty = (delta) => {
    const input = document.getElementById('detail-qty');
    let val = parseInt(input.value) + delta;
    if (val < 1) val = 1;
    input.value = val;
};

window.addToCartWithQty = (id) => {
    const qty = parseInt(document.getElementById('detail-qty').value);
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({ id, quantity: qty });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateBadges();
    showToast(`Added ${qty} item(s) to cart!`);
};

document.addEventListener('DOMContentLoaded', () => {
    new ProductDetails();
});
