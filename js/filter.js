/**
 * Filtering & Sorting Logic
 */

class FilterManager {
    constructor() {
        this.categoryFilter = document.getElementById('category-filter');
        this.priceRange = document.getElementById('priceRange');
        this.priceValue = document.getElementById('priceValue');
        this.sortSelect = document.getElementById('sort-products');
        this.searchInput = document.getElementById('shop-search');
        this.applyBtn = document.getElementById('apply-filters-btn');
        this.init();
    }

    async init() {
        await this.loadCategories();
        this.setupEventListeners();
    }

    async loadCategories() {
        if (!this.categoryFilter) return;
        try {
            const res = await fetch('data/categories.json');
            const categories = await res.json();
            
            this.categoryFilter.innerHTML = `
                <li><label class="filter-checkbox"><input type="radio" name="category" value="all" checked> All Categories</label></li>
                ${categories.map(cat => `
                    <li><label class="filter-checkbox"><input type="radio" name="category" value="${cat.slug}"> ${cat.name}</label></li>
                `).join('')}
            `;
        } catch (err) { console.error(err); }
    }

    setupEventListeners() {
        if (this.priceRange) {
            this.priceRange.addEventListener('input', (e) => {
                this.priceValue.textContent = `$${e.target.value}`;
                // Removed auto-apply
            });
        }

        if (this.sortSelect) {
            this.sortSelect.addEventListener('change', () => this.applyFilters());
        }

        if (this.searchInput) {
            this.searchInput.addEventListener('input', () => this.applyFilters());
        }

        if (this.applyBtn) {
            this.applyBtn.addEventListener('click', () => {
                this.applyFilters();
                // Scroll to top of products on mobile for better UX
                if (window.innerWidth < 992) {
                    document.querySelector('.shop-content').scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
    }

    applyFilters() {
        const searchTerm = this.searchInput?.value.toLowerCase() || '';
        const category = document.querySelector('input[name="category"]:checked')?.value || 'all';
        const maxPrice = this.priceRange?.value || 1000;
        const sort = this.sortSelect?.value || 'latest';

        let filtered = [...window.productManager.products];

        // Search Filter
        if (searchTerm) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(searchTerm) || 
                p.category.toLowerCase().includes(searchTerm)
            );
        }

        // Category Filter
        if (category !== 'all') {
            filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }

        filtered = filtered.filter(p => p.price <= maxPrice);

        // Sorting
        if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
        if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
        if (sort === 'popular') filtered.sort((a, b) => b.rating - a.rating);

        this.renderFiltered(filtered);
    }

    renderFiltered(products) {
        const grid = document.getElementById('all-products-grid');
        const count = document.getElementById('product-count');
        if (!grid) return;

        count.textContent = `Showing ${products.length} products`;
        grid.innerHTML = products.length > 0 
            ? products.map(p => window.productManager.createProductCard(p)).join('')
            : '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found matching your filters.</p>';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.filterManager = new FilterManager();
    }, 500); // Wait for products.js to load products
});
