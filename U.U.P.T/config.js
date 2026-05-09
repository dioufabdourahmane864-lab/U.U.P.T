/**
 * Configuration données - U.U.P.T
 * Données statiques et constantes de l'application
 */

// ===== UNIVERSITÉS PARTENAIRES =====
const UNIVERSITIES = [
    {
        id: 1,
        name: "Institut Supérieur de Thiès (IST)",
        shortName: "IST",
        logo: "🏫",
        type: "private",
        founded: 2010,
        students: 400,
        programs: ["Informatique", "Commerce", "Gestion"],
        location: "Centre-Ville, Thiès",
        contact: "info@ist.sn",
        phone: "+221 77 123 45 67",
        website: "www.ist.sn",
        description: "L'IST est une institution leader en informatique et commerce."
    },
    {
        id: 2,
        name: "Université Privée de Thiès (UPT)",
        shortName: "UPT",
        logo: "📚",
        type: "private",
        founded: 2012,
        students: 350,
        programs: ["Droit", "Lettres", "Sciences Humaines"],
        location: "Quartier Nord, Thiès",
        contact: "contact@upt.sn",
        phone: "+221 77 234 56 78",
        website: "www.upt.sn",
        description: "UPT excelle dans les formations juridiques et humanitaires."
    },
    {
        id: 3,
        name: "Institut de Management et Affaires (IMA)",
        shortName: "IMA",
        logo: "💼",
        type: "private",
        founded: 2015,
        students: 280,
        programs: ["Management", "Marketing", "RH"],
        location: "Thiès Centre, Thiès",
        contact: "hello@ima.sn",
        phone: "+221 77 345 67 89",
        website: "www.ima.sn",
        description: "IMA forme les futurs leaders du management sénégalais."
    },
    {
        id: 4,
        name: "École Supérieure d'Ingénierie (ESI)",
        shortName: "ESI",
        logo: "⚙️",
        type: "private",
        founded: 2008,
        students: 320,
        programs: ["Génie Civil", "Électronique", "Mécanique"],
        location: "Zone Industrielle, Thiès",
        contact: "info@esi.sn",
        phone: "+221 77 456 78 90",
        website: "www.esi.sn",
        description: "ESI prépare les ingénieurs de demain avec excellence."
    },
    {
        id: 5,
        name: "Campus International de Thiès (CIT)",
        shortName: "CIT",
        logo: "🌍",
        type: "private",
        founded: 2011,
        students: 380,
        programs: ["Commerce International", "Langues", "Tourisme"],
        location: "Plateau, Thiès",
        contact: "contact@cit.sn",
        phone: "+221 77 567 89 01",
        website: "www.cit.sn",
        description: "CIT offre une formation tournée vers l'international."
    }
];

// ===== TYPES D'ACTIVITÉS =====
const ACTIVITY_TYPES = {
    CONFERENCE: 'conference',
    DEBATE: 'debate',
    EVENT: 'event',
    FORMATION: 'formation',
    NETWORKING: 'networking',
    COMPETITION: 'competition'
};

// ===== PERMISSIONS PAR RÔLE =====
const ROLE_PERMISSIONS = {
    president: {
        canManageUsers: true,
        canDeleteUsers: true,
        canDeleteContent: true,
        canManageRoles: true,
        canManageActivities: true,
        canViewStatistics: true,
        canManageBureau: true,
        canApproveContent: true
    },
    bureau: {
        canManageUsers: false,
        canDeleteUsers: false,
        canDeleteContent: true,
        canManageRoles: false,
        canManageActivities: true,
        canViewStatistics: true,
        canManageBureau: true,
        canApproveContent: true
    },
    membre: {
        canManageUsers: false,
        canDeleteUsers: false,
        canDeleteContent: false,
        canManageRoles: false,
        canManageActivities: false,
        canViewStatistics: false,
        canManageBureau: false,
        canApproveContent: false
    },
    guest: {
        canManageUsers: false,
        canDeleteUsers: false,
        canDeleteContent: false,
        canManageRoles: false,
        canManageActivities: false,
        canViewStatistics: false,
        canManageBureau: false,
        canApproveContent: false
    }
};

// ===== BUREAUX EXÉCUTIFS =====
const EXECUTIVE_BOARD_POSITIONS = [
    {
        id: 1,
        position: "Président",
        icon: "👑",
        description: "Leadership et vision stratégique",
        responsibilities: ["Gestion générale", "Représentation", "Décisions stratégiques"],
        user: null
    },
    {
        id: 2,
        position: "Vice-Président",
        icon: "📋",
        description: "Soutien et coordination",
        responsibilities: ["Assistance au président", "Coordination des événements", "Relations publiques"],
        user: null
    },
    {
        id: 3,
        position: "Secrétaire",
        icon: "📄",
        description: "Communication et documentation",
        responsibilities: ["Secrétariat général", "Correspondances", "Procès-verbaux"],
        user: null
    },
    {
        id: 4,
        position: "Trésorier",
        icon: "💰",
        description: "Gestion financière",
        responsibilities: ["Gestion des finances", "Budget", "Comptabilité"],
        user: null
    }
];

// ===== MODÈLES DE TÂCHES =====
const TASK_TEMPLATES = [
    {
        title: "Organiser la conférence mensuelle",
        priority: "high",
        dueDate: "2024-05-25",
        assignedTo: "Bureau"
    },
    {
        title: "Valider les publications des membres",
        priority: "medium",
        dueDate: "2024-05-20",
        assignedTo: "Bureau"
    },
    {
        title: "Préparer le rapport mensuel",
        priority: "medium",
        dueDate: "2024-05-30",
        assignedTo: "Président"
    },
    {
        title: "Mettre à jour la liste des membres",
        priority: "low",
        dueDate: "2024-05-18",
        assignedTo: "Secrétaire"
    }
];

// ===== ÉVÉNEMENTS PAR DÉFAUT =====
const DEFAULT_EVENTS = [
    {
        id: 1,
        title: "Conférence: Innovation Technologique",
        type: ACTIVITY_TYPES.CONFERENCE,
        date: new Date(2024, 4, 15),
        time: "14:00",
        location: "Amphithéâtre ISM",
        participants: 250,
        description: "Une conférence sur les dernières innovations technologiques et leur impact sur l'éducation.",
        icon: "🎤"
    },
    {
        id: 2,
        title: "Débat: L'Avenir de l'Éducation",
        type: ACTIVITY_TYPES.DEBATE,
        date: new Date(2024, 4, 18),
        time: "16:00",
        location: "Salle de Conférence ISM",
        participants: 150,
        description: "Débat entre des experts en éducation sur les défis et opportunités futures.",
        icon: "💬"
    },
    {
        id: 3,
        title: "Soirée Intégration",
        type: ACTIVITY_TYPES.EVENT,
        date: new Date(2024, 4, 22),
        time: "19:00",
        location: "Jardin ISM",
        participants: 400,
        description: "Une soirée festive pour favoriser l'intégration et la convivialité entre étudiants.",
        icon: "🎉"
    },
    {
        id: 4,
        title: "Formation: Communication Professionnelle",
        type: ACTIVITY_TYPES.FORMATION,
        date: new Date(2024, 4, 25),
        time: "10:00",
        location: "Laboratoire ISM",
        participants: 80,
        description: "Atelier pratique sur les techniques de communication professionnelle.",
        icon: "📚"
    }
];

// ===== MESSAGES D'ERREUR =====
const ERROR_MESSAGES = {
    INVALID_EMAIL: "L'email est invalide",
    INVALID_PASSWORD: "Le mot de passe est invalide",
    PASSWORD_TOO_SHORT: "Le mot de passe doit contenir au moins 6 caractères",
    USER_NOT_FOUND: "Utilisateur non trouvé",
    UNAUTHORIZED: "Vous n'êtes pas autorisé à effectuer cette action",
    CONTENT_NOT_FOUND: "Le contenu n'a pas été trouvé",
    REQUIRED_FIELD: "Ce champ est obligatoire"
};

// ===== MESSAGES DE SUCCÈS =====
const SUCCESS_MESSAGES = {
    LOGIN_SUCCESS: "Connexion réussie",
    LOGOUT_SUCCESS: "Déconnexion réussie",
    PUBLICATION_CREATED: "Publication créée avec succès",
    PUBLICATION_DELETED: "Publication supprimée",
    MESSAGE_SENT: "Message envoyé",
    VOTE_RECORDED: "Vote enregistré",
    ACTIVITY_JOINED: "Inscription confirmée"
};

// ===== PARAMÈTRES DE L'APPLICATION =====
const APP_CONFIG = {
    appName: "U.U.P.T",
    appVersion: "2.0",
    maxUploadSize: 5 * 1024 * 1024, // 5MB
    publicationsPerPage: 10,
    eventsPerPage: 12,
    sessionTimeout: 24 * 60 * 60 * 1000, // 24 heures
    notificationDuration: 4000, // 4 secondes
    enableAnalytics: true,
    maintenanceMode: false
};

// ===== PALETTES DE COULEURS =====
const COLORS = {
    primary: "#0A1931",
    secondary: "#1E3A5F",
    accent: "#FF6B35",
    text: "#FFFFFF",
    lightText: "#AAA",
    borderColor: "#333",
    success: "#4CAF50",
    error: "#f44336",
    warning: "#FF9800",
    info: "#2196F3"
};

// ===== STATISTIQUES PAR DÉFAUT =====
const DEFAULT_STATISTICS = {
    totalMembers: 1547,
    activeMembers: 1250,
    totalPublications: 382,
    totalActivities: 52,
    totalVotes: 1203,
    universityCount: 5,
    bureauMembers: 4,
    growthThisMonth: 150
};

// ===== FONCTIONS UTILITAIRES =====

/**
 * Obtenir les permissions d'un rôle
 * @param {string} role - Le rôle de l'utilisateur
 * @returns {object} Les permissions du rôle
 */
function getPermissions(role) {
    return ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS.guest;
}

/**
 * Vérifier une permission spécifique
 * @param {string} role - Le rôle de l'utilisateur
 * @param {string} permission - La permission à vérifier
 * @returns {boolean} True si autorisé
 */
function hasPermission(role, permission) {
    const permissions = getPermissions(role);
    return permissions[permission] || false;
}

/**
 * Obtenir une université par ID
 * @param {number} universityId - L'ID de l'université
 * @returns {object} Les données de l'université
 */
function getUniversityById(universityId) {
    return UNIVERSITIES.find(u => u.id === universityId);
}

/**
 * Obtenir un événement par ID
 * @param {number} eventId - L'ID de l'événement
 * @returns {object} Les données de l'événement
 */
function getEventById(eventId) {
    return DEFAULT_EVENTS.find(e => e.id === eventId);
}

/**
 * Formater une date
 * @param {Date} date - La date à formater
 * @param {string} format - Le format (fr-FR par défaut)
 * @returns {string} La date formatée
 */
function formatDate(date, format = 'fr-FR') {
    return new Date(date).toLocaleDateString(format);
}

/**
 * Obtenir un message d'erreur
 * @param {string} key - La clé du message
 * @returns {string} Le message d'erreur
 */
function getErrorMessage(key) {
    return ERROR_MESSAGES[key] || "Une erreur est survenue";
}

/**
 * Obtenir un message de succès
 * @param {string} key - La clé du message
 * @returns {string} Le message de succès
 */
function getSuccessMessage(key) {
    return SUCCESS_MESSAGES[key] || "Opération réussie";
}

// ===== INITIALISATION DES DONNÉES =====
console.log("📊 Configuration U.U.P.T chargée");
console.log(`📚 ${UNIVERSITIES.length} universités disponibles`);
console.log(`📅 ${DEFAULT_EVENTS.length} événements par défaut`);
console.log(`⚙️ Application v${APP_CONFIG.appVersion}`);
