const API = 'https://api.freeapi.app/api/v1/users';

// Token helpers
const getToken   = () => sessionStorage.getItem('token');
const saveToken  = (t) => sessionStorage.setItem('token', t);
const clearToken = () => sessionStorage.removeItem('token');

const headers = (auth = false) => ({
    'Content-Type': 'application/json',
    ...(auth && getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

// DOM refs
const $ = (id) => document.getElementById(id);

const authContainer  = $('authContainer');
const dashContainer  = $('dashboardContainer');
const loginForm      = $('loginForm');
const registerForm   = $('registerForm');
const msgBox         = $('messageContainer');
const dashMsgBox     = $('dashboardMessageContainer');

const loginFormEl    = $('loginFormElement');
const registerFormEl = $('registerFormElement');

let currentUser = null;

// ── Bootstrap ────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    $('toRegisterBtn').addEventListener('click', showRegisterForm);
    $('toLoginBtn').addEventListener('click', showLoginForm);
    loginFormEl.addEventListener('submit', handleLogin);
    registerFormEl.addEventListener('submit', handleRegister);
    $('logoutBtn').addEventListener('click', handleLogout);
    $('refreshBtn').addEventListener('click', fetchCurrentUser);
    checkAuthStatus();
});

async function checkAuthStatus() {
    if (!getToken()) { showAuthForms(); return; }
    try {
        const res = await fetch(`${API}/current-user`, { headers: headers(true) });
        if (res.ok) {
            currentUser = (await res.json()).data;
            showDashboard();
            return;
        }
    } catch { /* fall through */ }
    clearToken();
    showAuthForms();
}

// ── Auth Handlers ─────────────────────────────────────────────────────────────

async function handleLogin(e) {
    e.preventDefault();
    const username = $('loginUsername').value.trim();
    const password = $('loginPassword').value.trim();
    if (!username || !password) return toast('Please fill in all fields', 'error', msgBox);

    loading('loginBtn', 'loginBtnText', 'loginSpinner', true);
    msgBox.innerHTML = '';
    try {
        const res  = await fetch(`${API}/login`, { method: 'POST', headers: headers(), body: JSON.stringify({ username, password }) });
        const data = await res.json();
        if (!res.ok) return toast(data.message || 'Login failed', 'error', msgBox);
        saveToken(data.data?.accessToken);
        currentUser = data.data?.user ?? data.data;
        toast('Login successful!', 'success', msgBox);
        setTimeout(showDashboard, 500);
    } catch { toast('Network error — please try again', 'error', msgBox); }
    finally  { loading('loginBtn', 'loginBtnText', 'loginSpinner', false); }
}

async function handleRegister(e) {
    e.preventDefault();
    const username = $('registerUsername').value.trim();
    const email    = $('registerEmail').value.trim();
    const password = $('registerPassword').value.trim();
    const role     = $('registerRole').value;

    if (!username || !email || !password) return toast('Please fill in all fields', 'error', msgBox);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast('Please enter a valid email', 'error', msgBox);

    loading('registerBtn', 'registerBtnText', 'registerSpinner', true);
    msgBox.innerHTML = '';
    try {
        const res  = await fetch(`${API}/register`, { method: 'POST', headers: headers(), body: JSON.stringify({ username, email, password, role }) });
        const data = await res.json();
        if (!res.ok) return toast(data.message || 'Registration failed', 'error', msgBox);
        toast('Account created! Please log in.', 'success', msgBox);
        setTimeout(() => { registerFormEl.reset(); showLoginForm(); }, 800);
    } catch { toast('Network error — please try again', 'error', msgBox); }
    finally  { loading('registerBtn', 'registerBtnText', 'registerSpinner', false); }
}

async function handleLogout() {
    loading('logoutBtn', 'logoutBtnText', 'logoutSpinner', true);
    try { await fetch(`${API}/logout`, { method: 'POST', headers: headers(true) }); } catch { /* best-effort */ }
    finally { loading('logoutBtn', 'logoutBtnText', 'logoutSpinner', false); }
    clearToken();
    currentUser = null;
    toast('Logged out.', 'success', dashMsgBox);
    setTimeout(() => { showAuthForms(); dashMsgBox.innerHTML = ''; }, 500);
}

async function fetchCurrentUser() {
    loading('refreshBtn', 'refreshBtnText', 'refreshSpinner', true);
    dashMsgBox.innerHTML = '';
    try {
        const res  = await fetch(`${API}/current-user`, { headers: headers(true) });
        const data = await res.json();
        if (!res.ok) return toast(data.message || 'Failed to fetch profile', 'error', dashMsgBox);
        currentUser = data.data;
        renderProfile();
        toast('Profile refreshed!', 'success', dashMsgBox);
    } catch { toast('Network error — please try again', 'error', dashMsgBox); }
    finally  { loading('refreshBtn', 'refreshBtnText', 'refreshSpinner', false); }
}

// ── View Helpers ──────────────────────────────────────────────────────────────

function showAuthForms()   { authContainer.classList.remove('hidden'); dashContainer.classList.add('hidden'); showLoginForm(); }
function showDashboard()   { authContainer.classList.add('hidden'); dashContainer.classList.remove('hidden'); renderProfile(); msgBox.innerHTML = ''; }
function showLoginForm()   { loginForm.classList.remove('hidden'); registerForm.classList.add('hidden'); msgBox.innerHTML = ''; }
function showRegisterForm(){ loginForm.classList.add('hidden'); registerForm.classList.remove('hidden'); msgBox.innerHTML = ''; }

function loading(btnId, textId, spinnerId, on) {
    $(btnId).disabled = on;
    $(textId).classList.toggle('hidden', on);
    $(spinnerId).classList.toggle('hidden', !on);
}

function renderProfile() {
    if (!currentUser) return;
    const name = currentUser.username || '—';
    $('profileAvatar').textContent   = name.charAt(0).toUpperCase();
    $('profileUsername').textContent = name;
    $('profileEmail').textContent    = currentUser.email || '—';
    $('profileRole').textContent     = currentUser.role  || '—';
    $('profileStatus').textContent   = currentUser.isEmailVerified ? '✓ Verified' : 'Pending Verification';
    $('profileCreatedAt').textContent = currentUser.createdAt
        ? new Date(currentUser.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        : '—';
}

// ── Toast ─────────────────────────────────────────────────────────────────────

function toast(message, type, container) {
    const cfg = {
        error:   { bg: '#fff1f0', border: '#fca5a5', color: '#b91c1c', d: 'M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z' },
        success: { bg: '#f0fdf4', border: '#86efac', color: '#15803d', d: 'M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z' },
        info:    { bg: '#fff5ee', border: '#ffcda6', color: '#c73b0d', d: 'M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z' },
    }[type] || cfg.info;

    const div = document.createElement('div');
    div.className = 'p-4 rounded-xl text-sm font-medium slide-in';
    div.style.cssText = `background:${cfg.bg};border:1px solid ${cfg.border};color:${cfg.color}`;
    div.innerHTML = `<div class="flex items-center gap-3"><svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="${cfg.d}" clip-rule="evenodd"/></svg><span>${message}</span></div>`;
    container.innerHTML = '';
    container.appendChild(div);
    setTimeout(() => div.isConnected && div.remove(), 5000);
}

