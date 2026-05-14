/**
 * Search Functionality
 */

class SearchManager {
    constructor() {
        this.searchInput = document.querySelector('.search-input');
        this.resultsContainer = document.querySelector('.search-results');
        this.init();
    }

    init() {
        if (!this.searchInput) return;

        this.searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (query.length < 2) {
                this.resultsContainer.innerHTML = '';
                return;
            }
            this.performSearch(query);
        });
    }

    performSearch(query) {
        const products = window.productManager?.products || [];
        const results = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.brand.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query)
        );

        this.renderResults(results);
    }

    renderResults(results) {
        if (results.length === 0) {
            this.resultsContainer.innerHTML = '<p style="color: white; padding: 20px;">No results found.</p>';
            return;
        }

        this.resultsContainer.innerHTML = results.map(p => `
            <a href="product-details.html?id=${p.id}" class="search-item flex align-center gap-15" style="padding: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); color: white;">
                <img src="${p.images[0]}" alt="${p.name}" style="width: 50px; height: 50px; border-radius: 4px; object-fit: cover;">
                <div>
                    <h4 style="font-size: 14px;">${p.name}</h4>
                    <p style="font-size: 12px; opacity: 0.7;">$${p.price.toFixed(2)}</p>
                </div>
            </a>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new SearchManager();
});
