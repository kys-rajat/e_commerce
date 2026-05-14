/**
 * Wishlist Logic
 */

class WishlistManager {
    constructor() {
        this.wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        this.products = [];
        this.init();
    }

    async init() {
        await this.fetchProducts();
        this.renderWishlist();
    }

    async fetchProducts() {
        try {
            const res = await fetch('data/products.json');
            this.products = await res.json();
        } catch (err) {
            console.error(err);
        }
    }

    renderWishlist() {
        const grid = document.getElementById('wishlist-grid');
        const emptyState = document.getElementById('wishlist-empty');
        if (!grid) return;

        if (this.wishlist.length === 0) {
            grid.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        const wishlistProducts = this.products.filter(p => this.wishlist.includes(p.id));
        
        grid.innerHTML = wishlistProducts.map(p => `
            <div class="product-card animate-fade-up">
                <div class="product-image-wrapper">
                    <img src="${p.images[0]}" alt="${p.name}" class="product-image">
                    <div class="product-wishlist" onclick="removeFromWishlist(${p.id})">
                        <i class="bi bi-heart-fill" style="color: var(--secondary-color);"></i>
                    </div>
                </div>
                <div class="product-info">
                    <p class="product-category">${p.category}</p>
                    <a href="product-details.html?id=${p.id}"><h3 class="product-name">${p.name}</h3></a>
                    <div class="product-price-wrapper">
                        <span class="product-price">$${p.price.toFixed(2)}</span>
                    </div>
                    <div class="flex gap-10" style="margin-top: 20px;">
                        <button class="btn btn-primary" onclick="moveToCart(${p.id})" style="flex: 1;">Move to Cart</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

window.removeFromWishlist = (id) => {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlist = wishlist.filter(item => item !== id);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    window.wishlistManager.wishlist = wishlist;
    window.wishlistManager.renderWishlist();
    updateBadges();
};

window.moveToCart = (id) => {
    window.addToCart(id);
    window.removeFromWishlist(id);
};

document.addEventListener('DOMContentLoaded', () => {
    window.wishlistManager = new WishlistManager();
});
