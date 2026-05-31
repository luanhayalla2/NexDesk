function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/pages/login.html';
}

function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/pages/login.html';
        return;
    }
    
    const userStr = localStorage.getItem('user');
    if (userStr) {
        const user = JSON.parse(userStr);
        if (user.perfil === 'admin' || user.perfil === 'tecnico') {
            document.querySelectorAll('.admin-only').forEach(el => el.classList.remove('d-none'));
        }
    }
}

// Call checkAuth on page load if not on login page
if (!window.location.pathname.includes('login.html')) {
    checkAuth();
}
