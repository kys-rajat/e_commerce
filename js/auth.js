/**
 * Authentication Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    initAuth();
});

function initAuth() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const togglePass = document.getElementById('toggle-password');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleLogin();
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleSignup();
        });
    }

    // Initialize Social Buttons
    initSocialLogin();

    if (togglePass) {
        togglePass.addEventListener('click', () => {
            const passInput = document.getElementById('password');
            const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passInput.setAttribute('type', type);
            togglePass.classList.toggle('bi-eye');
            togglePass.classList.toggle('bi-eye-slash');
        });
    }
}

/**
 * Initialize Social Login Listeners
 */
function initSocialLogin() {
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const provider = btn.innerText.trim();
            handleSocialLogin(provider);
        });
    });
}

/**
 * Simulate Social Login Process
 */
function handleSocialLogin(provider) {
    showToast(`Connecting to ${provider}...`, 'success');
    
    // Simulate a brief loading delay for auth provider
    setTimeout(() => {
        const mockUser = {
            id: Date.now(),
            name: `${provider} User`,
            email: `social.${provider.toLowerCase()}@example.com`,
            role: 'user',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100',
            provider: provider
        };
        
        localStorage.setItem('currentUser', JSON.stringify(mockUser));
        showToast(`Successfully logged in with ${provider}!`, 'success');
        
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 1200);
    }, 1500);
}

function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simple fake validation
    if (email && password.length >= 6) {
        const user = {
            id: Date.now(),
            name: email.split('@')[0],
            email: email,
            role: 'user'
        };
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        showToast('Login successful! Redirecting...', 'success');
        
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 1500);
    } else {
        showToast('Invalid email or password (min 6 chars)', 'error');
    }
}

function handleSignup() {
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPass = document.getElementById('confirm-password').value;

    if (password !== confirmPass) {
        showToast('Passwords do not match!', 'error');
        return;
    }

    if (fullname && email && password.length >= 6) {
        const user = {
            id: Date.now(),
            name: fullname,
            email: email,
            role: 'user'
        };
        
        // In a real app, we'd save to users.json via backend
        // Here we just set current user
        localStorage.setItem('currentUser', JSON.stringify(user));
        showToast('Account created successfully!', 'success');
        
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 1500);
    } else {
        showToast('Please fill all fields correctly', 'error');
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}
