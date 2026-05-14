/**
 * Admin Logic
 */

class AdminManager {
    constructor() {
        this.productList = document.getElementById('admin-product-list');
        this.init();
    }

    async init() {
        await this.loadProducts();
    }

    async loadProducts() {
        if (!this.productList) return;
        try {
            const res = await fetch('data/products.json');
            const products = await res.json();
            
            this.productList.innerHTML = products.map(p => `
                <tr>
                    <td>
                        <div class="flex align-center gap-10">
                            <img src="${p.images[0]}" style="width: 40px; height: 40px; border-radius: 4px; object-fit: cover;">
                            <span>${p.name}</span>
                        </div>
                    </td>
                    <td>${p.category}</td>
                    <td>$${p.price.toFixed(2)}</td>
                    <td>${p.stock}</td>
                    <td><span style="color: ${p.stock > 0 ? '#28a745' : '#dc3545'}">${p.stock > 0 ? 'Active' : 'Out of Stock'}</span></td>
                    <td>
                        <div class="flex gap-10">
                            <button class="btn-icon" style="color: var(--primary-color); background: none;"><i class="bi bi-pencil-square"></i></button>
                            <button class="btn-icon" style="color: var(--secondary-color); background: none;"><i class="bi bi-trash"></i></button>
                        </div>
                    </td>
                </tr>
            `).join('');
        } catch (err) { console.error(err); }
    }
}

window.openProductModal = () => {
    document.getElementById('product-modal').style.display = 'flex';
};

window.closeProductModal = () => {
    document.getElementById('product-modal').style.display = 'none';
};

document.addEventListener('DOMContentLoaded', () => {
    new AdminManager();
});
