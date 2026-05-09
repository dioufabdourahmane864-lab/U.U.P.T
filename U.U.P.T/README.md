# 🎓 U.U.P.T - Union des Universités Privées de Thiès

## 📋 Vue d'ensemble

**U.U.P.T** est une plateforme web moderne et complète conçue pour réunir, connecter et engager les étudiants des universités privées de Thiès. Le site offre un espace de collaboration, de communication et d'organisation pour la communauté estudiantine.

---

## ✨ Fonctionnalités Principales

### 🔐 Système d'Authentification et Rôles

- **Connexion sécurisée** avec gestion des rôles
- **3 niveaux d'accès**:
  - 👥 **Membre**: Accès général à la plateforme
  - 📋 **Bureau**: Gestion des activités et contenus
  - 👑 **Président**: Accès administrateur complet

### 📱 Pages Principales

#### 1. **Accueil** (`index.html`)

- Présentation générale de l'U.U.P.T
- Section héro avec appel à l'action
- À propos, statistiques, activités
- Bureau exécutif
- Formulaire de connexion intégré

#### 2. **Tableau de Bord** (`dashboard.html`)

- Espace personnel pour les membres connectés
- Statistiques personnelles
- Système de publication (texte, photos, PDF)
- Fil d'actualité avec votes et commentaires
- Accès rapide aux fonctionnalités

#### 3. **Panneau Président** (`president.html`)

- Dashboard administratif complet
- Gestion des membres
- Modération des contenus
- Gestion des activités
- Gestion des rôles
- Composition du bureau exécutif

#### 4. **Bureau Exécutif** (`bureau.html`)

- Aperçu des activités
- Gestion des membres du bureau
- Système de tâches
- Calendrier des réunions
- Rapports et statistiques

#### 5. **Activités** (`activites.html`)

- Calendrier interactif des événements
- Liste des activités par type
- Filtrage par catégorie (conférences, débats, événements, formations)
- Inscription aux événements
- Partage d'activités

#### 6. **Universités** (`universites.html`)

- Liste des 5 universités partenaires
- Informations détaillées par université
- Programme d'études
- Contact et localisation
- Recherche et filtrage

#### 7. **Messagerie** (`messages.html`)

- Conversations privées entre membres
- Interface de chat en temps réel
- Historique des messages
- Création de nouvelles conversations
- Suppression de conversations

---

## 🛠️ Système Technique

### Architecture

```
U.U.P.T/
├── index.html          # Page d'accueil
├── dashboard.html      # Tableau de bord utilisateur
├── president.html      # Panneau du président
├── bureau.html         # Gestion du bureau
├── activites.html      # Calendrier et événements
├── universites.html    # Universités partenaires
├── messages.html       # Messagerie privée
├── style.css           # Styles CSS principaux
└── index.js            # Logique JavaScript principale
```

### Gestion des Données

- **Stockage Local** (`localStorage`)
  - Authentification utilisateur
  - Publications et contenus
  - Système de votes
  - Messagerie
  - Données utilisateur

### Système de Rôles (RBAC)

```javascript
ROLES = {
  PRESIDENT: "president", // Accès administrateur complet
  BUREAU: "bureau", // Gestion des contenus
  MEMBRE: "membre", // Accès général
  GUEST: "guest", // Sans connexion
};
```

---

## 📊 Classes et Gestionnaires

### `AuthManager` - Authentification

```javascript
// Méthodes principales
-login(email, password, role) -
  logout() -
  isLoggedIn() -
  hasRole(role) -
  canManageMembers() -
  canDeleteContent();
```

### `Publication` - Publications

```javascript
// Système de publications avec:
- Création de contenu (texte, photos, PDF)
- Système de votes
- Commentaires
- Gestion d'auteur
```

### `PublicationManager` - Gestion des publications

```javascript
// Méthodes
-createPublication() - deletePublication() - getPublications();
```

### `VoteSystem` - Système de vote

```javascript
// Pour élections et décisions:
-vote() - hasVoted() - getVoteCount();
```

### `MessageManager` - Messagerie

```javascript
// Conversations privées:
-sendMessage() - getConversation() - markAsRead();
```

---

## 🎨 Design et Interface

### Palette de Couleurs

- **Bleu Foncé** (`#0A1931`): Couleur principale
- **Bleu Secondaire** (`#1E3A5F`): Accents
- **Orange** (`#FF6B35`): Couleur d'accentuation
- **Blanc** (`#FFFFFF`): Texte principal

### Responsive Design

- ✅ Mobile (< 480px)
- ✅ Tablette (480px - 768px)
- ✅ Desktop (> 768px)

### Animations

- Fade-in / Fade-out
- Slide transitions
- Hover effects
- Scale animations

---

## 🚀 Guide d'Utilisation

### Pour un Nouveau Visiteur

1. Accédez à `index.html`
2. Cliquez sur "Connexion"
3. Sélectionnez un rôle (Membre par défaut)
4. Entrez email et mot de passe
5. Explorez le tableau de bord

### Pour un Président

1. Connectez-vous avec le rôle "Président"
2. Accédez au "Panneau Président" depuis la barre de navigation
3. Gérez les membres, contenus et activités
4. Consultez les statistiques

### Pour un Membre du Bureau

1. Connectez-vous avec le rôle "Bureau"
2. Accédez à la "Gestion du Bureau"
3. Gérez les tâches et événements
4. Coordonnez avec les autres membres

---

## 🔧 Configuration

### Pour tester les rôles

```
Email: test@uupt.sn
Mot de passe: password123
Rôles disponibles:
- Membre (accès général)
- Bureau (gestion partielle)
- Président (accès complet)
```

### Données par défaut

Le système initialise automatiquement:

- 1500+ membres
- 5 universités partenaires
- 50+ activités
- 230 publications d'exemple

---

## 📝 Fonctionnalités Futures (Phase 2)

### Base de Données

- Migration vers **MySQL** pour stockage persistant
- Tables principales:
  - `utilisateurs`
  - `messages`
  - `événements`
  - `votes`
  - `publications`

### Améliorations

- ✅ Upload de fichiers (photos, documents)
- ✅ Notifications en temps réel
- ✅ Système de statistiques avancé
- ✅ Export de rapports (PDF, Excel)
- ✅ API RESTful complète
- ✅ Système de paiement
- ✅ App mobile

---

## 🔒 Sécurité

### Mesures Implémentées

- ✅ Validation des formulaires
- ✅ Gestion des rôles pour accès contrôlé
- ✅ Stockage sécurisé des données
- ✅ Protection contre XSS

### À Implémenter (Phase 2)

- [ ] Hachage des mots de passe (bcrypt)
- [ ] JWT tokens
- [ ] HTTPS obligatoire
- [ ] Rate limiting
- [ ] CSRF protection

---

## 📞 Support et Contact

### Channels de Communication

- 📧 Email: `info@uupt.sn`
- 📱 Téléphone: `+221 77 XXX XXXX`
- 🐦 Twitter: `@uupt`
- 📘 Facebook: `U.U.P.T Officiel`
- 📷 Instagram: `@uupt_thiès`

### Contributions

Les contributions sont bienvenues! Pour participer:

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Ce projet est sous licence MIT. Consultez le fichier `LICENSE` pour plus de détails.

---

## 🙏 Remerciements

- **Équipe de Développement**: Pour la création et le design
- **Partenaires Universitaires**: Pour la collaboration
- **Étudiants**: Pour leur retour et suggestions

---

**Dernière mise à jour**: May 9, 2026  
**Version**: 2.0 - Système complet avec rôles et fonctionnalités avancées

---

## 🎯 Prochaines Étapes

1. ✅ **Implémentation de base** (Complétée)
2. 🔄 **Phase 2**: Base de données et API
3. 🔄 **Phase 3**: Application mobile
4. 🔄 **Phase 4**: Système de paiement
5. 🔄 **Phase 5**: Intelligence artificielle

---

_Pour toute question, veuillez contacter l'équipe de développement à `dev@uupt.sn`_
