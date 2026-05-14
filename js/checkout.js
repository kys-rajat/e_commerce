/**
 * Checkout Logic
 */

class CheckoutManager {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.products = [];
        this.init();
    }

    async init() {
        if (this.cart.length === 0) {
            window.location.href = 'cart.html';
            return;
        }
        await this.fetchProducts();
        this.renderSummary();
    }

    async fetchProducts() {
        try {
            const res = await fetch('data/products.json');
            this.products = await res.json();
        } catch (err) { console.error(err); }
    }

    renderSummary() {
        const container = document.getElementById('checkout-items');
        if (!container) return;

        let subtotal = 0;
        container.innerHTML = this.cart.map(item => {
            const product = this.products.find(p => p.id === item.id);
            if (!product) return '';
            
            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;

            return `
                <div class="flex justify-between align-center" style="margin-bottom: 15px;">
                    <div class="flex align-center gap-10">
                        <span style="font-weight: 600;">${item.quantity}x</span>
                        <p style="font-size: 14px;">${product.name}</p>
                    </div>
                    <span style="font-size: 14px; font-weight: 600;">₹${(itemTotal * 80).toLocaleString('en-IN')}</span>
                </div>
            `;
        }).join('');

        const subtotalInINR = subtotal * 80;
        const shippingThreshold = 10000;
        const shippingCost = 500;
        const shipping = subtotalInINR > shippingThreshold ? 0 : shippingCost;
        const total = subtotalInINR + shipping;

        document.getElementById('summary-subtotal').textContent = `₹${subtotalInINR.toLocaleString('en-IN')}`;
        document.getElementById('summary-shipping').textContent = shipping === 0 ? 'Free' : `₹${shipping.toLocaleString('en-IN')}`;
        document.getElementById('summary-total').textContent = `₹${total.toLocaleString('en-IN')}`;
    }
}

window.placeOrder = () => {
    // Fake order processing
    showToast('Processing your order...', 'info');
    
    setTimeout(() => {
        showToast('Order placed successfully!', 'success');
        localStorage.removeItem('cart');
        
        // Redirect to a success page or home
        setTimeout(() => {
            window.location.href = 'orders.html';
        }, 1500);
    }, 2000);
};

document.addEventListener('DOMContentLoaded', () => {
    new CheckoutManager();
});
