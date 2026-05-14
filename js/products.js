/**
 * Products Management & Rendering
 */

class ProductManager {
    constructor() {
        this.products = [];
        this.categories = [];
        this.init();
    }

    async init() {
        await this.fetchData();
        this.renderCategories();
        this.renderFeaturedProducts();
        this.renderAllProducts();
    }

    async fetchData() {
        try {
            const [productsRes, categoriesRes] = await Promise.all([
                fetch('data/products.json'),
                fetch('data/categories.json')
            ]);
            
            this.products = await productsRes.json();
            this.categories = await categoriesRes.json();
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }

    renderCategories() {
        const categoryGrid = document.querySelector('.category-grid');
        if (!categoryGrid) return;

        categoryGrid.innerHTML = this.categories.map(cat => `
            <a href="products.html?category=${cat.slug}" class="category-card animate-fade-up">
                <i class="bi ${cat.icon} category-icon"></i>
                <h3>${cat.name}</h3>
            </a>
        `).join('');
    }

    renderFeaturedProducts() {
        const featuredContainer = document.getElementById('featured-products');
        if (!featuredContainer) return;

        const featured = this.products.filter(p => p.featured);
        featuredContainer.innerHTML = featured.map(p => this.createProductCard(p)).join('');
    }

    renderAllProducts() {
        const productGrid = document.getElementById('all-products-grid');
        if (!productGrid) return;

        // Filtering logic would go here
        productGrid.innerHTML = this.products.map(p => this.createProductCard(p)).join('');
    }

    createProductCard(product) {
        const hasLifestyle = product.images && product.images.length > 1;
        return `
            <div class="product-card boutique-card ${hasLifestyle ? 'has-lifestyle' : ''} animate-fade-up">
                <div class="boutique-reveal-bg"></div>
                ${product.oldPrice ? `<span class="boutique-badge">Selection</span>` : ''}
                <div class="product-image-wrapper">
                    <img src="${product.images[0]}" alt="${product.name}" class="product-image main-img">
                    ${hasLifestyle ? `<img src="${product.images[1]}" alt="${product.name}" class="product-image lifestyle-img">` : ''}
                    <div class="product-wishlist" onclick="addToWishlist(${product.id}, event)">
                        <i class="bi bi-heart"></i>
                    </div>
                </div>
                <div class="product-info boutique-info">
                    <div class="boutique-header">
                        <p class="product-category">${product.category}</p>
                        <h3 class="product-name">${product.name}</h3>
                    </div>
                    <div class="boutique-footer">
                        <div class="product-price-wrapper">
                            <span class="product-price">₹${(product.price * 80).toLocaleString('en-IN')}</span>
                            ${product.oldPrice ? `<span class="product-old-price">₹${(product.oldPrice * 80).toLocaleString('en-IN')}</span>` : ''}
                        </div>
                        <div class="boutique-actions flex gap-10">
                            <button class="boutique-add-btn" onclick="addToCart(${product.id}, event)" title="Add to Bag">
                                <i class="bi bi-bag-plus"></i>
                            </button>
                            <button class="boutique-buy-btn" onclick="quickBuy(${product.id})">
                                Quick Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    generateStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                stars += '<i class="bi bi-star-fill"></i>';
            } else if (i - 0.5 <= rating) {
                stars += '<i class="bi bi-star-half"></i>';
            } else {
                stars += '<i class="bi bi-star"></i>';
            }
        }
        return stars;
    }
}

// Global helper functions (accessible from HTML onclick)
window.addToCart = (id, event) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!cart.find(item => item.id === id)) {
        cart.push({ id, quantity: 1 });
        localStorage.setItem('cart', JSON.stringify(cart));
        if (typeof updateBadges === 'function') updateBadges();
        if (typeof triggerCartAnimation === 'function' && event) triggerCartAnimation(event.currentTarget);
        if (typeof showToast === 'function') showToast('Added to bag!');
    } else {
        if (typeof showToast === 'function') showToast('Item already in bag', 'info');
    }
};

window.addToWishlist = (id, event) => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    if (!wishlist.includes(id)) {
        wishlist.push(id);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        if (typeof updateBadges === 'function') updateBadges();
        if (typeof triggerWishlistAnimation === 'function' && event) triggerWishlistAnimation(event.currentTarget);
        if (typeof showToast === 'function') showToast('Added to wishlist!');
    } else {
        if (typeof showToast === 'function') showToast('Already in wishlist', 'info');
    }
};

window.quickBuy = (id) => {
    const cart = [{ id, quantity: 1 }];
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = 'checkout.html';
};

document.addEventListener('DOMContentLoaded', () => {
    window.productManager = new ProductManager();
});
