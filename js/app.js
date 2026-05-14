/**
 * Core Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

async function initApp() {
    // Load common components
    await loadComponent('header-placeholder', 'components/navbar.html');
    await loadComponent('footer-placeholder', 'components/footer.html');
    await loadComponent('loader-placeholder', 'components/loader.html');

    // Initialize UI Features
    initDarkMode();
    initMobileMenu();
    initSearch();
    updateBadges();
    hideLoader();

    // Check auth state
    checkAuthStatus();
}

/**
 * Loads HTML components into placeholders
 */
async function loadComponent(id, file) {
    const placeholder = document.getElementById(id);
    if (!placeholder) return;

    try {
        const response = await fetch(file);
        const html = await response.text();
        placeholder.innerHTML = html;
        
        // Mark active link and handle banner visibility
        if (id === 'header-placeholder') {
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            const isHomePage = currentPage === 'index.html' || currentPage === '';
            
            // Handle Promo Banner visibility
            const promoBanner = placeholder.querySelector('.nav-promo-banner');
            if (promoBanner && !isHomePage) {
                promoBanner.style.display = 'none';
            }

            // Global Body Padding Fix
            // 100px (Navbar) + 35px (Banner if home)
            document.body.style.paddingTop = isHomePage ? '135px' : '100px';

            const navLinks = placeholder.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                if (link.getAttribute('href') === currentPage) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    } catch (error) {
        console.error(`Error loading component ${file}:`, error);
    }
}

/**
 * Dark Mode Toggle Logic
 */
function initDarkMode() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;

    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener('click', () => {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-toggle i');
    if (!icon) return;
    if (theme === 'dark') {
        icon.className = 'bi bi-sun';
    } else {
        icon.className = 'bi bi-moon-stars';
    }
}

/**
 * Mobile Menu Logic
 */
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const menu = document.querySelector('.nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
        const icon = toggle.querySelector('i');
        icon.className = menu.classList.contains('active') ? 'bi bi-x-lg' : 'bi bi-list';
    });
}

/**
 * Search Overlay Logic
 */
function initSearch() {
    const trigger = document.querySelector('.search-trigger');
    const overlay = document.querySelector('.search-overlay');
    const close = document.querySelector('.search-close');
    
    if (!trigger || !overlay || !close) return;

    trigger.addEventListener('click', () => {
        overlay.style.display = 'block';
        document.querySelector('.search-input').focus();
    });

    close.addEventListener('click', () => {
        overlay.style.display = 'none';
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.style.display = 'none';
    });
}

/**
 * Update Cart/Wishlist Badges
 */
function updateBadges() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    const cartBadge = document.querySelector('.cart-count');
    const wishlistBadge = document.querySelector('.wishlist-count');

    if (cartBadge) cartBadge.textContent = cart.length;
    if (wishlistBadge) wishlistBadge.textContent = wishlist.length;
}

/**
 * Hide Page Loader
 */
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 500);
        }, 1000);
    }
}

/**
 * Kinetic Feedback Animations
 */
function animateToTarget(button, targetSelector, iconClass) {
    const target = document.querySelector(targetSelector);
    if (!target || !button) return;

    // Create flying icon
    const flyIcon = document.createElement('i');
    flyIcon.className = `bi ${iconClass} fly-item`;
    
    const btnRect = button.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    // Set start position
    flyIcon.style.left = `${btnRect.left + btnRect.width / 2}px`;
    flyIcon.style.top = `${btnRect.top + btnRect.height / 2}px`;

    // Calculate relative target position
    const targetX = targetRect.left - btnRect.left;
    const targetY = targetRect.top - btnRect.top;
    
    flyIcon.style.setProperty('--target-x', `${targetX}px`);
    flyIcon.style.setProperty('--target-y', `${targetY}px`);

    document.body.appendChild(flyIcon);

    // Add floating "+1" to button
    const float = document.createElement('span');
    float.className = 'floating-confirmation';
    float.textContent = '+1';
    button.style.position = 'relative';
    button.appendChild(float);

    // Clean up
    flyIcon.addEventListener('animationend', () => {
        flyIcon.remove();
        target.classList.add('pulse-animation');
        setTimeout(() => target.classList.remove('pulse-animation'), 600);
    });

    setTimeout(() => float.remove(), 1200);
}

window.triggerCartAnimation = (button) => animateToTarget(button, '.bi-bag', 'bi-bag-fill');
window.triggerWishlistAnimation = (button) => animateToTarget(button, '.bi-heart', 'bi-heart-fill');

/**
 * Simple Toast Notification
 */
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }, 100);
}

/**
 * Check User Auth Status
 */
function checkAuthStatus() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const profileLink = document.querySelector('.profile-link');
    if (user && profileLink) {
        profileLink.setAttribute('href', 'profile.html');
        profileLink.innerHTML = `<i class="bi bi-person-check-fill" style="color: var(--primary-color)"></i>`;
    }
}
