/* ===== SYSTÈME D'AUTHENTIFICATION ET RÔLES ===== */
const ROLES = {
    PRESIDENT: 'president',
    BUREAU: 'bureau',
    MEMBRE: 'membre',
    GUEST: 'guest'
};

class AuthManager {
    constructor() {
        this.currentUser = this.loadUser();
    }

    login(email, password, role = ROLES.MEMBRE) {
        const user = {
            id: Date.now(),
            email: email,
            name: email.split('@')[0],
            role: role,
            loginTime: new Date().toISOString()
        };
        localStorage.setItem('uuptCurrentUser', JSON.stringify(user));
        this.currentUser = user;
        return user;
    }

    logout() {
        localStorage.removeItem('uuptCurrentUser');
        this.currentUser = null;
    }

    loadUser() {
        const user = localStorage.getItem('uuptCurrentUser');
        return user ? JSON.parse(user) : null;
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }

    canManageMembers() {
        return this.currentUser && (this.currentUser.role === ROLES.PRESIDENT || this.currentUser.role === ROLES.BUREAU);
    }

    canDeleteContent() {
        return this.currentUser && this.currentUser.role === ROLES.PRESIDENT;
    }
}

const auth = new AuthManager();

/* ===== GESTION DU MENU RESPONSIVE ===== */
function toggleMenu() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('active');
}

// Fermer le menu en cliquant sur un lien
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav').classList.remove('active');
    });
});

/* ===== GESTION DU MODAL DE CONNEXION ===== */
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Fermer le modal en cliquant en dehors
window.addEventListener('click', (event) => {
    const modal = document.getElementById('loginModal');
    if (event.target === modal) {
        closeLoginModal();
    }
});

/* ===== GESTION DE LA CONNEXION ===== */
function handleLogin(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelector('input[type="password"]').value;
    const roleSelect = event.target.querySelector('select[name="role"]');
    const role = roleSelect ? roleSelect.value : ROLES.MEMBRE;

    // Validation simple
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Email invalide', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('Mot de passe trop court', 'error');
        return;
    }

    // Connexion de l'utilisateur
    const user = auth.login(email, password, role);
    showNotification(`Bienvenue ${user.name}! (${user.role})`, 'success');
    closeLoginModal();
    event.target.reset();
    updateUIBasedOnRole();
}

/* ===== SCROLL VERS UNE SECTION ===== */
function scrollToSection(selector) {
    const section = document.querySelector(selector);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ===== ANIMATIONS AU SCROLL ===== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Ajouter l'animation d'apparition aux cards
document.querySelectorAll('.card, .activite-card, .stat-card, .membre-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

/* ===== NAVBAR FIXED AU SCROLL ===== */
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.boxShadow = 'none';
    }
});

/* ===== COMPTEUR D'ANIMATIONS (optionnel) ===== */
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 50);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (target > 100 ? '%' : '+');
        }
    }, 50);
}

// Animer les statistiques quand elles sont visibles
document.querySelectorAll('.stat-number').forEach(element => {
    const text = element.textContent.trim();
    const target = parseInt(text);

    if (!isNaN(target)) {
        element.addEventListener('inview', () => {
            animateCounter(element, target);
        }, { once: true });
    }
});

/* ===== VALIDATION DES FORMULAIRES ===== */
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('.modal-content form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            const email = loginForm.querySelector('input[type="email"]').value;
            const password = loginForm.querySelector('input[type="password"]').value;

            // Validation de l'email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Veuillez entrer un email valide');
                e.preventDefault();
                return false;
            }

            // Vérifier le mot de passe
            if (password.length < 6) {
                alert('Le mot de passe doit contenir au moins 6 caractères');
                e.preventDefault();
                return false;
            }
        });
    }
});

/* ===== LISSAGE DU SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

/* ===== GESTION DES ÉVÉNEMENTS TACTILES ===== */
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swipe vers la gauche
        console.log('Swipe gauche détecté');
    }
    if (touchEndX > touchStartX + 50) {
        // Swipe vers la droite
        console.log('Swipe droite détecté');
    }
}

/* ===== NOTIFICATION DE SESSION ===== */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : type === 'warning' ? '#FF9800' : '#2196F3'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: bold;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

/* ===== SYSTÈME DE PUBLICATIONS ===== */
class Publication {
    constructor(author, content, type = 'texte') {
        this.id = Date.now();
        this.author = author;
        this.content = content;
        this.type = type; // texte, photo, pdf
        this.timestamp = new Date().toISOString();
        this.votes = 0;
        this.comments = [];
        this.userVoted = false;
    }

    vote() {
        if (!this.userVoted) {
            this.votes++;
            this.userVoted = true;
            return true;
        }
        return false;
    }

    addComment(comment) {
        this.comments.push({
            id: Date.now(),
            text: comment,
            timestamp: new Date().toISOString()
        });
    }
}

class PublicationManager {
    constructor() {
        this.publications = this.loadPublications();
    }

    createPublication(author, content, type = 'texte') {
        const pub = new Publication(author, content, type);
        this.publications.unshift(pub);
        this.savePublications();
        return pub;
    }

    deletePublication(pubId) {
        this.publications = this.publications.filter(p => p.id !== pubId);
        this.savePublications();
    }

    getPublications() {
        return this.publications;
    }

    savePublications() {
        localStorage.setItem('uuptPublications', JSON.stringify(this.publications));
    }

    loadPublications() {
        const data = localStorage.getItem('uuptPublications');
        return data ? JSON.parse(data) : [];
    }
}

const pubManager = new PublicationManager();

function createPublication() {
    if (!auth.isLoggedIn()) {
        showNotification('Vous devez être connecté', 'warning');
        return;
    }

    const content = prompt('Quel est votre publication?');
    if (content) {
        pubManager.createPublication(auth.currentUser.name, content, 'texte');
        showNotification('Publication créée avec succès!', 'success');
    }
}

function deletePublication(pubId) {
    if (auth.canDeleteContent()) {
        pubManager.deletePublication(pubId);
        showNotification('Publication supprimée', 'success');
    } else {
        showNotification('Vous n\'avez pas la permission', 'error');
    }
}

/* ===== SYSTÈME DE VOTE ===== */
class VoteSystem {
    constructor() {
        this.votes = this.loadVotes();
    }

    vote(itemId, userId, choice) {
        const vote = {
            id: Date.now(),
            itemId: itemId,
            userId: userId,
            choice: choice,
            timestamp: new Date().toISOString()
        };
        this.votes.push(vote);
        this.saveVotes();
        return vote;
    }

    getVoteCount(itemId) {
        return this.votes.filter(v => v.itemId === itemId).length;
    }

    hasVoted(itemId, userId) {
        return this.votes.some(v => v.itemId === itemId && v.userId === userId);
    }

    saveVotes() {
        localStorage.setItem('uuptVotes', JSON.stringify(this.votes));
    }

    loadVotes() {
        const data = localStorage.getItem('uuptVotes');
        return data ? JSON.parse(data) : [];
    }
}

const voteSystem = new VoteSystem();

function castVote(itemId, choice) {
    if (!auth.isLoggedIn()) {
        showNotification('Connectez-vous pour voter', 'warning');
        return;
    }

    if (voteSystem.hasVoted(itemId, auth.currentUser.id)) {
        showNotification('Vous avez déjà voté', 'info');
        return;
    }

    voteSystem.vote(itemId, auth.currentUser.id, choice);
    showNotification('Vote enregistré!', 'success');
}

/* ===== SYSTÈME DE MESSAGERIE ===== */
class Message {
    constructor(from, to, content) {
        this.id = Date.now();
        this.from = from;
        this.to = to;
        this.content = content;
        this.timestamp = new Date().toISOString();
        this.read = false;
    }
}

class MessageManager {
    constructor() {
        this.messages = this.loadMessages();
    }

    sendMessage(from, to, content) {
        const msg = new Message(from, to, content);
        this.messages.push(msg);
        this.saveMessages();
        return msg;
    }

    getConversation(user1, user2) {
        return this.messages.filter(m => 
            (m.from === user1 && m.to === user2) || 
            (m.from === user2 && m.to === user1)
        );
    }

    getUnreadCount(user) {
        return this.messages.filter(m => m.to === user && !m.read).length;
    }

    markAsRead(messageId) {
        const msg = this.messages.find(m => m.id === messageId);
        if (msg) {
            msg.read = true;
            this.saveMessages();
        }
    }

    saveMessages() {
        localStorage.setItem('uuptMessages', JSON.stringify(this.messages));
    }

    loadMessages() {
        const data = localStorage.getItem('uuptMessages');
        return data ? JSON.parse(data) : [];
    }
}

const msgManager = new MessageManager();

function sendMessage(to, content) {
    if (!auth.isLoggedIn()) {
        showNotification('Connectez-vous d\'abord', 'warning');
        return;
    }

    msgManager.sendMessage(auth.currentUser.name, to, content);
    showNotification('Message envoyé!', 'success');
}

/* ===== GESTION DE L'INTERFACE BASÉE SUR LES RÔLES ===== */
function updateUIBasedOnRole() {
    if (!auth.isLoggedIn()) {
        document.querySelectorAll('[data-role="logged-in"]').forEach(el => {
            el.style.display = 'none';
        });
        return;
    }

    // Afficher les éléments réservés aux utilisateurs connectés
    document.querySelectorAll('[data-role="logged-in"]').forEach(el => {
        el.style.display = '';
    });

    // Afficher les éléments réservés au président
    if (auth.hasRole(ROLES.PRESIDENT)) {
        document.querySelectorAll('[data-role="president"]').forEach(el => {
            el.style.display = '';
        });
    }

    // Afficher les éléments réservés au bureau
    if (auth.canManageMembers()) {
        document.querySelectorAll('[data-role="bureau"]').forEach(el => {
            el.style.display = '';
        });
    }

    // Mettre à jour les informations utilisateur
    const userInfo = document.querySelector('[data-user-info]');
    if (userInfo) {
        userInfo.textContent = `${auth.currentUser.name} (${auth.currentUser.role})`;
    }
}

function logout() {
    auth.logout();
    showNotification('Déconnexion réussie', 'success');
    updateUIBasedOnRole();
    window.location.reload();
}

/* ===== INITIALISATION ===== */
document.addEventListener('DOMContentLoaded', () => {
    console.log('U.U.P.T Platform chargée avec succès!');
    console.log('Version: 2.0 - Système de rôles actif');
    
    // Initialiser l'application
    initializeApp();
});

function initializeApp() {
    // Vérifier si l'utilisateur est connecté
    const user = auth.loadUser();
    if (user) {
        console.log('Utilisateur détecté:', user.email);
        showNotification(`Bienvenue de retour, ${user.name}!`, 'success');
    }

    // Initialiser les événements
    attachEventListeners();
    updateUIBasedOnRole();
}

function attachEventListeners() {
    // Animer les boutons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    console.log('Événements attachés');
}

/* ===== STYLES D'ANIMATION EN CSS ===== */
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
