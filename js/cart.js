/**
 * Shopping Cart Logic
 */

class CartManager {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.products = [];
        this.init();
    }

    async init() {
        await this.fetchProducts();
        this.renderCart();
    }

    async fetchProducts() {
        try {
            const res = await fetch('data/products.json');
            this.products = await res.json();
        } catch (err) {
            console.error(err);
        }
    }

    renderCart() {
        const cartList = document.getElementById('cart-items-list');
        if (!cartList) return;

        if (this.cart.length === 0) {
            cartList.innerHTML = '<p style="text-align: center; padding: 40px;">Your cart is empty.</p>';
            this.updateSummary(0);
            return;
        }

        let subtotal = 0;
        cartList.innerHTML = this.cart.map(item => {
            const product = this.products.find(p => p.id === item.id);
            if (!product) return '';
            
            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;

            return `
                <div class="cart-item flex align-center justify-between" style="padding: 20px 0; border-bottom: 1px solid var(--border-color);">
                    <div class="flex align-center gap-20">
                        <img src="${product.images[0]}" alt="${product.name}" style="width: 80px; height: 80px; border-radius: var(--radius-md); object-fit: cover;">
                        <div>
                            <h4 style="margin-bottom: 5px;">${product.name}</h4>
                            <p style="color: var(--gray-text); font-size: 14px;">₹${(product.price * 80).toLocaleString('en-IN')}</p>
                        </div>
                    </div>
                    
                    <div class="flex align-center gap-30">
                        <div class="qty-selector">
                            <button class="qty-btn" onclick="updateQty(${product.id}, -1)">-</button>
                            <span class="qty-input">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQty(${product.id}, 1)">+</button>
                        </div>
                        <p style="font-weight: 700; width: 100px; text-align: right;">₹${(itemTotal * 80).toLocaleString('en-IN')}</p>
                        <button class="btn-icon" onclick="removeFromCart(${product.id})" style="color: var(--secondary-color); font-size: 20px; background: none;">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        this.updateSummary(subtotal);
    }

    updateSummary(subtotal) {
        const subtotalEl = document.getElementById('cart-subtotal');
        const shippingEl = document.getElementById('cart-shipping');
        const totalEl = document.getElementById('cart-total');

        if (!subtotalEl) return;

        const shippingThreshold = 10000;
        const shippingCost = 500;
        const shipping = (subtotal * 80) > shippingThreshold || subtotal === 0 ? 0 : shippingCost;
        const total = (subtotal * 80) + shipping;

        subtotalEl.textContent = `₹${(subtotal * 80).toLocaleString('en-IN')}`;
        shippingEl.textContent = shipping === 0 ? 'Free' : `₹${shipping.toLocaleString('en-IN')}`;
        totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
    }
}

window.updateQty = (id, delta) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity < 1) item.quantity = 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        window.cartManager.cart = cart;
        window.cartManager.renderCart();
        updateBadges();
    }
};

window.removeFromCart = (id) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    window.cartManager.cart = cart;
    window.cartManager.renderCart();
    updateBadges();
    showToast('Item removed from cart', 'info');
};

document.addEventListener('DOMContentLoaded', () => {
    window.cartManager = new CartManager();
});
