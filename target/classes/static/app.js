/* ===== i18n ===== */
const i18n = {
    ru: {
        'nav.home': 'Главная',
        'nav.actions': 'Эко-акции',
        'nav.rewards': 'Награды',
        'nav.partners': 'Партнёры',
        'nav.profile': 'Профиль',
        'nav.login': 'Войти',
        'nav.register': 'Регистрация',
        'nav.logout': 'Выйти',
        'home.badge': '🌱 Экологическая платформа',
        'home.title': 'Делай добро —\nполучай награды',
        'home.subtitle': 'Участвуй в эко-акциях, зарабатывай EcoTokens и обменивай их на реальные призы от партнёров',
        'home.cta': 'Начать сейчас',
        'home.explore': 'Смотреть акции →',
        'home.stat.users': 'Участников',
        'home.stat.actions': 'Эко-акций',
        'home.stat.rewards': 'Наград',
        'home.stat.partners': 'Партнёров',
        'home.how': 'Как это работает',
        'home.f1.title': 'Регистрируйся',
        'home.f1.desc': 'Создай аккаунт и присоединись к сообществу экоактивистов',
        'home.f2.title': 'Участвуй в акциях',
        'home.f2.desc': 'Выполняй экологические задания и получай EcoTokens за каждое действие',
        'home.f3.title': 'Получай награды',
        'home.f3.desc': 'Обменивай токены на скидки, подарки и привилегии от партнёров',
        'actions.title': 'Эко-акции',
        'actions.subtitle': 'Участвуй и зарабатывай EcoTokens',
        'actions.search': 'Поиск акций...',
        'actions.tokens': 'токенов',
        'actions.join': 'Участвовать',
        'rewards.title': 'Награды',
        'rewards.subtitle': 'Обменяй EcoTokens на реальные призы',
        'rewards.search': 'Поиск наград...',
        'rewards.price': 'токенов',
        'rewards.claim': 'Получить',
        'rewards.left': 'осталось',
        'partners.title': 'Партнёры',
        'partners.subtitle': 'Компании, которые заботятся о природе',
        'profile.title': 'Профиль',
        'profile.district': 'Район:',
        'profile.history': 'История транзакций',
        'profile.noHistory': 'Нет транзакций',
        'auth.login': 'Войти',
        'auth.register': 'Регистрация',
        'auth.email': 'Email',
        'auth.password': 'Пароль',
        'auth.name': 'Имя',
        'auth.district': 'Район',
        'auth.loginBtn': 'Войти',
        'auth.registerBtn': 'Зарегистрироваться',
        'loading': 'Загрузка...',
        'empty.actions': 'Акций пока нет',
        'empty.rewards': 'Наград пока нет',
        'empty.partners': 'Партнёров пока нет',
        'toast.loginOk': 'Добро пожаловать!',
        'toast.registerOk': 'Аккаунт создан!',
        'toast.logoutOk': 'Вы вышли из системы',
        'toast.loginRequired': 'Войдите в аккаунт',
        'toast.joinOk': 'Вы присоединились к акции!',
        'toast.claimOk': 'Награда получена!',
        'err.invalidCreds': 'Неверный email или пароль',
        'err.emailExists': 'Email уже используется',
        'err.generic': 'Что-то пошло не так',
    },
    en: {
        'nav.home': 'Home',
        'nav.actions': 'Eco Actions',
        'nav.rewards': 'Rewards',
        'nav.partners': 'Partners',
        'nav.profile': 'Profile',
        'nav.login': 'Login',
        'nav.register': 'Sign Up',
        'nav.logout': 'Logout',
        'home.badge': '🌱 Eco Platform',
        'home.title': 'Do good —\nearn rewards',
        'home.subtitle': 'Join eco actions, earn EcoTokens and exchange them for real prizes from partners',
        'home.cta': 'Get Started',
        'home.explore': 'Browse Actions →',
        'home.stat.users': 'Members',
        'home.stat.actions': 'Eco Actions',
        'home.stat.rewards': 'Rewards',
        'home.stat.partners': 'Partners',
        'home.how': 'How it works',
        'home.f1.title': 'Sign Up',
        'home.f1.desc': 'Create an account and join the eco-activist community',
        'home.f2.title': 'Join Actions',
        'home.f2.desc': 'Complete eco tasks and earn EcoTokens for every action',
        'home.f3.title': 'Get Rewards',
        'home.f3.desc': 'Exchange tokens for discounts, gifts and perks from partners',
        'actions.title': 'Eco Actions',
        'actions.subtitle': 'Participate and earn EcoTokens',
        'actions.search': 'Search actions...',
        'actions.tokens': 'tokens',
        'actions.join': 'Join',
        'rewards.title': 'Rewards',
        'rewards.subtitle': 'Exchange EcoTokens for real prizes',
        'rewards.search': 'Search rewards...',
        'rewards.price': 'tokens',
        'rewards.claim': 'Claim',
        'rewards.left': 'left',
        'partners.title': 'Partners',
        'partners.subtitle': 'Companies that care about nature',
        'profile.title': 'Profile',
        'profile.district': 'District:',
        'profile.history': 'Transaction History',
        'profile.noHistory': 'No transactions yet',
        'auth.login': 'Login',
        'auth.register': 'Sign Up',
        'auth.email': 'Email',
        'auth.password': 'Password',
        'auth.name': 'Name',
        'auth.district': 'District',
        'auth.loginBtn': 'Login',
        'auth.registerBtn': 'Create Account',
        'loading': 'Loading...',
        'empty.actions': 'No actions yet',
        'empty.rewards': 'No rewards yet',
        'empty.partners': 'No partners yet',
        'toast.loginOk': 'Welcome back!',
        'toast.registerOk': 'Account created!',
        'toast.logoutOk': 'Logged out',
        'toast.loginRequired': 'Please log in',
        'toast.joinOk': 'You joined the action!',
        'toast.claimOk': 'Reward claimed!',
        'err.invalidCreds': 'Invalid email or password',
        'err.emailExists': 'Email already in use',
        'err.generic': 'Something went wrong',
    }
};

/* ===== STATE ===== */
const state = {
    lang: localStorage.getItem('lang') || 'ru',
    theme: localStorage.getItem('theme') || 'light',
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    currentPage: 'home',
};

/* ===== TRANSLATE ===== */
function t(key) {
    return i18n[state.lang][key] || key;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = t(key);
        if (el.tagName === 'INPUT') {
            el.placeholder = text;
        } else {
            el.textContent = text;
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
    document.getElementById('langToggle').textContent = state.lang.toUpperCase();
}

/* ===== THEME ===== */
function applyTheme() {
    document.body.classList.toggle('dark', state.theme === 'dark');
    document.getElementById('themeToggle').textContent = state.theme === 'dark' ? '☀️' : '🌙';
}

/* ===== ROUTER ===== */
function navigate(page) {
    if (page === 'profile' && !state.token) {
        showToast(t('toast.loginRequired'), 'error');
        openModal('login');
        return;
    }
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    const pageEl = document.getElementById('page-' + page);
    if (pageEl) pageEl.classList.add('active');

    const navLink = document.querySelector(`.nav-link[data-page="${page}"]`);
    if (navLink) navLink.classList.add('active');

    state.currentPage = page;

    if (page === 'actions') loadActions();
    if (page === 'rewards') loadRewards();
    if (page === 'partners') loadPartners();
    if (page === 'profile') loadProfile();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== API ===== */
const API = '/api';

async function apiRequest(method, path, body = null, auth = false) {
    const headers = { 'Content-Type': 'application/json' };
    if (auth && state.token) headers['Authorization'] = 'Bearer ' + state.token;
    const res = await fetch(API + path, {
        method,
        headers,
        body: body ? JSON.stringify(body) : null,
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw { status: res.status, message: err.message || '' };
    }
    return res.status === 204 ? null : res.json();
}

/* ===== AUTH ===== */
function openModal(tab = 'login') {
    document.getElementById('authModal').classList.add('open');
    switchTab(tab);
}

function closeModal() {
    document.getElementById('authModal').classList.remove('open');
    document.getElementById('loginError').textContent = '';
    document.getElementById('registerError').textContent = '';
}

function switchTab(tab) {
    const isLogin = tab === 'login';
    document.getElementById('loginForm').style.display = isLogin ? 'flex' : 'none';
    document.getElementById('registerForm').style.display = isLogin ? 'none' : 'flex';
    document.getElementById('tabLogin').classList.toggle('active', isLogin);
    document.getElementById('tabRegister').classList.toggle('active', !isLogin);
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errEl = document.getElementById('loginError');
    errEl.textContent = '';
    try {
        const data = await apiRequest('POST', '/auth/login', { email, password });
        onAuthSuccess(data.token);
        closeModal();
        showToast(t('toast.loginOk'), 'success');
    } catch (err) {
        errEl.textContent = err.status === 401 ? t('err.invalidCreds') : t('err.generic');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const district = document.getElementById('regDistrict').value;
    const errEl = document.getElementById('registerError');
    errEl.textContent = '';
    try {
        const data = await apiRequest('POST', '/auth/register', { name, email, password, district });
        onAuthSuccess(data.token);
        closeModal();
        showToast(t('toast.registerOk'), 'success');
    } catch (err) {
        if (err.message && err.message.includes('email.exists')) {
            errEl.textContent = t('err.emailExists');
        } else {
            errEl.textContent = t('err.generic');
        }
    }
}

function onAuthSuccess(token) {
    state.token = token;
    localStorage.setItem('token', token);
    const payload = parseJwt(token);
    state.user = { email: payload.sub };
    localStorage.setItem('user', JSON.stringify(state.user));
    updateNavAuth();
}

function logout() {
    state.token = null;
    state.user = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    updateNavAuth();
    navigate('home');
    showToast(t('toast.logoutOk'));
}

function updateNavAuth() {
    const loggedIn = !!state.token;
    document.getElementById('loginBtn').style.display = loggedIn ? 'none' : '';
    document.getElementById('registerBtn').style.display = loggedIn ? 'none' : '';
    document.getElementById('logoutBtn').style.display = loggedIn ? '' : 'none';
    document.getElementById('profileLink').style.display = loggedIn ? '' : 'none';
}

function parseJwt(token) {
    try {
        return JSON.parse(atob(token.split('.')[1]));
    } catch {
        return {};
    }
}

/* ===== LOAD DATA ===== */
async function loadActions() {
    const grid = document.getElementById('actionsGrid');
    grid.innerHTML = loadingHTML();
    try {
        const actions = await apiRequest('GET', '/actions', null, true);
        renderActions(actions || []);
    } catch {
        renderActions([]);
    }
}

function renderActions(actions) {
    const grid = document.getElementById('actionsGrid');
    const search = document.getElementById('actionsSearch').value.toLowerCase();
    const filtered = actions.filter(a => !search || a.title?.toLowerCase().includes(search) || a.description?.toLowerCase().includes(search));
    if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state">🌿 ${t('empty.actions')}</div>`;
        return;
    }
    grid.innerHTML = filtered.map(a => `
        <div class="action-card">
            <div class="card-header">
                <div class="card-title">${esc(a.title || '—')}</div>
                <span class="badge badge-green">${esc(a.type || '')}</span>
            </div>
            <div class="card-desc">${esc(a.description || '')}</div>
            <div class="card-footer">
                <div class="token-reward">🪙 ${a.tokenReward || 0} ${t('actions.tokens')}</div>
                <button class="btn btn-primary" onclick="joinAction(${a.id})">${t('actions.join')}</button>
            </div>
        </div>
    `).join('');
}

async function joinAction(id) {
    if (!state.token) { showToast(t('toast.loginRequired'), 'error'); openModal(); return; }
    try {
        await apiRequest('POST', `/actions/${id}/join`, null, true);
        showToast(t('toast.joinOk'), 'success');
    } catch {
        showToast(t('err.generic'), 'error');
    }
}

async function loadRewards() {
    const grid = document.getElementById('rewardsGrid');
    grid.innerHTML = loadingHTML();
    try {
        const rewards = await apiRequest('GET', '/rewards', null, true);
        renderRewards(rewards || []);
    } catch {
        renderRewards([]);
    }
}

function renderRewards(rewards) {
    const grid = document.getElementById('rewardsGrid');
    const search = document.getElementById('rewardsSearch').value.toLowerCase();
    const filtered = rewards.filter(r => !search || r.title?.toLowerCase().includes(search));
    if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state">🎁 ${t('empty.rewards')}</div>`;
        return;
    }
    grid.innerHTML = filtered.map(r => `
        <div class="reward-card">
            <div class="card-header">
                <div class="card-title">${esc(r.title || '—')}</div>
                <span class="badge badge-green">${r.availableQuantity} ${t('rewards.left')}</span>
            </div>
            <div class="card-desc">${esc(r.description || '')}</div>
            <div class="card-footer">
                <div class="token-reward">🪙 ${r.tokenPrice || 0} ${t('rewards.price')}</div>
                <button class="btn btn-primary" onclick="claimReward(${r.id})">${t('rewards.claim')}</button>
            </div>
        </div>
    `).join('');
}

async function claimReward(id) {
    if (!state.token) { showToast(t('toast.loginRequired'), 'error'); openModal(); return; }
    try {
        await apiRequest('POST', `/rewards/${id}/claim`, null, true);
        showToast(t('toast.claimOk'), 'success');
        loadRewards();
    } catch {
        showToast(t('err.generic'), 'error');
    }
}

async function loadPartners() {
    const grid = document.getElementById('partnersGrid');
    grid.innerHTML = loadingHTML();
    try {
        const partners = await apiRequest('GET', '/partners', null, true);
        renderPartners(partners || []);
    } catch {
        renderPartners([]);
    }
}

function renderPartners(partners) {
    const grid = document.getElementById('partnersGrid');
    if (!partners.length) {
        grid.innerHTML = `<div class="empty-state">🤝 ${t('empty.partners')}</div>`;
        return;
    }
    grid.innerHTML = partners.map(p => `
        <div class="partner-card">
            <div style="display:flex;gap:16px;align-items:center">
                <div class="partner-avatar">🤝</div>
                <div class="partner-info">
                    <div class="card-title">${esc(p.name || '—')}</div>
                    <div class="partner-email">${esc(p.contactEmail || '')}</div>
                </div>
            </div>
            <div class="card-desc">${esc(p.description || '')}</div>
        </div>
    `).join('');
}

async function loadProfile() {
    if (!state.token) return;
    try {
        const user = await apiRequest('GET', '/users/me', null, true);
        document.getElementById('profileName').textContent = user.name || '—';
        document.getElementById('profileEmail').textContent = user.email || '—';
        document.getElementById('profileTokens').textContent = user.ecoTokens ?? 0;
        document.getElementById('profileDistrict').textContent = user.district || '—';
        document.getElementById('profileRole').textContent = user.role || '—';
        document.getElementById('profileAvatar').textContent = getAvatarEmoji(user.role);
    } catch {
        // profile load failed silently
    }

    try {
        const txs = await apiRequest('GET', '/users/me/transactions', null, true);
        renderTransactions(txs || []);
    } catch {
        renderTransactions([]);
    }
}

function renderTransactions(txs) {
    const list = document.getElementById('transactionsList');
    if (!txs.length) {
        list.innerHTML = `<div class="empty-state">${t('profile.noHistory')}</div>`;
        return;
    }
    list.innerHTML = txs.map(tx => `
        <div class="transaction-item">
            <div class="tx-info">
                <div class="tx-title">${esc(tx.description || tx.type || '—')}</div>
                <div class="tx-date">${tx.createdAt ? new Date(tx.createdAt).toLocaleDateString(state.lang === 'ru' ? 'ru-RU' : 'en-US') : ''}</div>
            </div>
            <div class="tx-amount ${tx.amount > 0 ? 'positive' : 'negative'}">
                ${tx.amount > 0 ? '+' : ''}${tx.amount} 🪙
            </div>
        </div>
    `).join('');
}

function getAvatarEmoji(role) {
    if (role === 'ADMIN') return '👑';
    if (role === 'PARTNER') return '🤝';
    return '🌿';
}

/* ===== HOME STATS ===== */
async function loadHomeStats() {
    try {
        const [actions, rewards, partners] = await Promise.allSettled([
            apiRequest('GET', '/actions'),
            apiRequest('GET', '/rewards'),
            apiRequest('GET', '/partners'),
        ]);
        if (actions.status === 'fulfilled') animateCount('statActions', actions.value?.length || 0);
        if (rewards.status === 'fulfilled') animateCount('statRewards', rewards.value?.length || 0);
        if (partners.status === 'fulfilled') animateCount('statPartners', partners.value?.length || 0);
    } catch {}
}

function animateCount(id, target) {
    const el = document.getElementById(id);
    if (!el) return;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 30));
    const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(timer);
    }, 40);
}

/* ===== HELPERS ===== */
function loadingHTML() {
    return `<div class="loading-state"><div class="spinner"></div><span>${t('loading')}</span></div>`;
}

function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

let toastTimer;
function showToast(msg, type = '') {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = 'toast show' + (type ? ' ' + type : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ===== INIT ===== */
function init() {
    applyTheme();
    applyTranslations();
    updateNavAuth();
    navigate('home');
    loadHomeStats();

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', () => {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', state.theme);
        applyTheme();
    });

    // Lang toggle
    document.getElementById('langToggle').addEventListener('click', () => {
        state.lang = state.lang === 'ru' ? 'en' : 'ru';
        localStorage.setItem('lang', state.lang);
        applyTranslations();
        if (state.currentPage === 'actions') loadActions();
        if (state.currentPage === 'rewards') loadRewards();
        if (state.currentPage === 'partners') loadPartners();
        if (state.currentPage === 'profile') loadProfile();
    });

    // Nav links
    document.querySelectorAll('.nav-link[data-page]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            navigate(link.getAttribute('data-page'));
            document.getElementById('navLinks').classList.remove('open');
        });
    });

    // Burger
    document.getElementById('burger').addEventListener('click', () => {
        document.getElementById('navLinks').classList.toggle('open');
    });

    // Auth buttons
    document.getElementById('loginBtn').addEventListener('click', () => openModal('login'));
    document.getElementById('registerBtn').addEventListener('click', () => openModal('register'));
    document.getElementById('heroRegisterBtn').addEventListener('click', () => openModal('register'));
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Hero explore button
    document.querySelector('.btn-ghost[data-page="actions"]')?.addEventListener('click', () => navigate('actions'));

    // Modal
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('authModal').addEventListener('click', e => {
        if (e.target === document.getElementById('authModal')) closeModal();
    });
    document.getElementById('tabLogin').addEventListener('click', () => switchTab('login'));
    document.getElementById('tabRegister').addEventListener('click', () => switchTab('register'));

    // Forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);

    // Search
    document.getElementById('actionsSearch').addEventListener('input', () => {
        const cached = window._actionsCache;
        if (cached) renderActions(cached);
    });
    document.getElementById('rewardsSearch').addEventListener('input', () => {
        const cached = window._rewardsCache;
        if (cached) renderRewards(cached);
    });
}

// Cache loaded data for search filtering
const _origLoadActions = loadActions;
const _origLoadRewards = loadRewards;

document.addEventListener('DOMContentLoaded', init);
