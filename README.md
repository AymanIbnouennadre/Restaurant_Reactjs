# 🍽️ Plate Planner - Application de Livraison de Repas

Application web de livraison de repas multi-rôles développée avec React, TypeScript et Vite.

---

## 📋 Table des Matières

1. [Description du Projet](#-description-du-projet)
2. [Installation et Lancement](#-installation-et-lancement)
3. [Guide d'Utilisation de la Plateforme](#-guide-dutilisation-de-la-plateforme)
4. [Arborescence Complète du Projet](#-arborescence-complète-du-projet)
5. [Description Détaillée de Chaque Fichier](#-description-détaillée-de-chaque-fichier)
6. [Guide pour l'Intégrateur API](#-guide-pour-lintégrateur-api)
7. [Comptes de Test](#-comptes-de-test)
8. [Routes de l'Application](#-routes-de-lapplication)
9. [Endpoints Backend Suggérés](#-endpoints-backend-suggérés)

---

## 📋 Description du Projet

**Plate Planner** est une plateforme complète de commande et livraison de repas qui gère **4 types d'utilisateurs** :

| Rôle | Description |
|------|-------------|
| 🧑‍💼 **Client** | Parcourir les restaurants, ajouter des plats au panier, passer commande |
| 🍕 **Restaurant** | Gérer son menu, voir les commandes entrantes, mettre à jour les statuts |
| 🛵 **Livreur** | Voir les livraisons disponibles, accepter des courses, consulter ses gains |
| 👨‍💻 **Admin** | Administration globale de la plateforme *(à implémenter)* |

---

## 🚀 Installation et Lancement

### Prérequis
- **Node.js** version 18 ou supérieure
- **npm** ou **bun** comme gestionnaire de paquets
- **Git** pour cloner le projet

### Étape 1 : Cloner le projet

Ouvre un terminal et exécute :

```bash
git clone https://github.com/AymanIbnouennadre/plate-planner.git
```

### Étape 2 : Accéder au dossier du projet

```bash
cd plate-planner
```

### Étape 3 : Installer les dépendances

```bash
npm install
```

Cette commande va télécharger toutes les bibliothèques nécessaires (React, Tailwind, shadcn/ui, etc.) dans le dossier `node_modules/`.

### Étape 4 : Lancer l'application

```bash
npm run dev
```

### Étape 5 : Ouvrir dans le navigateur

L'application sera accessible à l'adresse :
```
http://localhost:5173
```

---

## 📖 Guide d'Utilisation de la Plateforme

### 🏠 Page d'Accueil

Quand tu ouvres l'application, tu arrives sur la **page d'accueil** qui affiche :
- Une barre de recherche pour trouver des restaurants
- Des filtres par type de cuisine (Burgers, Japonais, Italien, etc.)
- Une liste de restaurants avec leurs informations (note, temps de livraison, frais)
- Les restaurants en promotion sont mis en avant

### 👤 Connexion / Inscription

**Pour se connecter :**
1. Clique sur le bouton "Connexion" dans le header
2. Entre un email et mot de passe (voir les comptes de test plus bas)
3. Tu seras redirigé vers le dashboard correspondant à ton rôle

**Pour s'inscrire :**
1. Clique sur "S'inscrire"
2. Remplis le formulaire (nom, email, mot de passe, téléphone)
3. Choisis ton rôle : Client, Restaurant ou Livreur
4. Si tu choisis "Restaurant", tu devras aussi entrer le nom et l'adresse du restaurant
5. Si tu choisis "Livreur", tu devras choisir ton type de véhicule

### 🍔 Parcours Client

1. **Explorer les restaurants** : Va sur `/restaurants` pour voir tous les restaurants
2. **Voir le menu** : Clique sur un restaurant pour voir ses plats
3. **Ajouter au panier** : Clique sur "+" pour ajouter un plat au panier
4. **Voir le panier** : Clique sur l'icône panier dans le header
5. **Commander** : Valide ta commande avec tes informations de livraison

### 🍕 Espace Restaurant

Après connexion en tant que restaurant, tu as accès à :
- **Dashboard** : Vue d'ensemble (commandes du jour, revenus, statistiques)
- **Commandes** : Liste des commandes à traiter avec possibilité de changer le statut
- **Menu** : Gestion des plats (ajouter, modifier, activer/désactiver)

### 🛵 Espace Livreur

Après connexion en tant que livreur, tu as accès à :
- **Dashboard** : Vue d'ensemble (livraisons du jour, statut disponible/occupé)
- **Commandes** : Livraisons disponibles à accepter et en cours
- **Gains** : Historique des gains et statistiques

---

## 🗂️ Arborescence Complète du Projet

```
plate-planner/
│
├── 📄 index.html              # Point d'entrée HTML
├── 📄 package.json            # Dépendances et scripts npm
├── 📄 vite.config.ts          # Configuration de Vite
├── 📄 tailwind.config.ts      # Configuration de Tailwind CSS
├── 📄 tsconfig.json           # Configuration TypeScript
├── 📄 components.json         # Configuration shadcn/ui
├── 📄 postcss.config.js       # Configuration PostCSS
├── 📄 eslint.config.js        # Configuration ESLint
│
├── 📁 public/                 # Fichiers statiques
│   └── robots.txt
│
└── 📁 src/                    # Code source de l'application
    │
    ├── 📄 main.tsx            # Point d'entrée React
    ├── 📄 App.tsx             # Composant racine + routes
    ├── 📄 App.css             # Styles globaux
    ├── 📄 index.css           # Styles Tailwind
    ├── 📄 vite-env.d.ts       # Types Vite
    │
    ├── 📁 components/         # Tous les composants React
    │   │
    │   ├── 📄 NavLink.tsx     # Composant de lien de navigation
    │   │
    │   ├── 📁 ui/             # Composants shadcn/ui (réutilisables)
    │   │   ├── button.tsx
    │   │   ├── card.tsx
    │   │   ├── dialog.tsx
    │   │   ├── input.tsx
    │   │   ├── form.tsx
    │   │   └── ... (40+ composants)
    │   │
    │   ├── 📁 features/       # Composants métier spécifiques
    │   │   ├── CuisineFilter.tsx
    │   │   ├── MenuItemCard.tsx
    │   │   └── RestaurantCard.tsx
    │   │
    │   └── 📁 layout/         # Composants de mise en page
    │       ├── Header.tsx
    │       ├── LivreurLayout.tsx
    │       └── RestaurantLayout.tsx
    │
    ├── 📁 contexts/           # Contexts React (état global)
    │   ├── AuthContext.tsx    # 🔴 Gestion authentification
    │   └── CartContext.tsx    # 🔴 Gestion du panier
    │
    ├── 📁 data/               # Données
    │   └── mockData.ts        # 🔴 Données fictives
    │
    ├── 📁 hooks/              # Hooks personnalisés
    │   ├── use-mobile.tsx
    │   └── use-toast.ts
    │
    ├── 📁 lib/                # Utilitaires
    │   └── utils.ts
    │
    ├── 📁 pages/              # Pages de l'application
    │   ├── Index.tsx          # Page d'accueil
    │   ├── Restaurants.tsx    # Liste des restaurants
    │   ├── RestaurantMenu.tsx # Menu d'un restaurant
    │   ├── Cart.tsx           # Page panier
    │   ├── Login.tsx          # Page connexion
    │   ├── Register.tsx       # Page inscription
    │   ├── Profile.tsx        # Profil utilisateur
    │   ├── NotFound.tsx       # Page 404
    │   │
    │   ├── 📁 restaurant/     # Pages espace restaurant
    │   │   ├── Dashboard.tsx
    │   │   ├── Menu.tsx
    │   │   └── Orders.tsx
    │   │
    │   └── 📁 livreur/        # Pages espace livreur
    │       ├── Dashboard.tsx
    │       ├── Orders.tsx
    │       └── Earnings.tsx
    │
    └── 📁 types/              # Types TypeScript
        └── index.ts
```

---

## 📝 Description Détaillée de Chaque Fichier

### 📁 Fichiers Racine

| Fichier | Rôle |
|---------|------|
| `index.html` | Page HTML de base, contient la div `#root` où React injecte l'app |
| `package.json` | Liste des dépendances, scripts npm (`dev`, `build`, `lint`) |
| `vite.config.ts` | Configuration du bundler Vite (alias `@/` vers `src/`) |
| `tailwind.config.ts` | Configuration Tailwind (couleurs, thème, plugins) |
| `tsconfig.json` | Configuration TypeScript (compilation, alias de chemins) |
| `components.json` | Configuration de shadcn/ui (où installer les composants) |

---

### 📁 src/ - Code Source Principal

#### Fichiers d'entrée

| Fichier | Rôle |
|---------|------|
| `main.tsx` | Point d'entrée React, monte `<App />` dans le DOM |
| `App.tsx` | **Fichier central** : configure les providers, définit toutes les routes |
| `index.css` | Importe Tailwind CSS et définit les styles de base |

---

### 📁 src/components/

#### 📁 components/ui/ - Composants UI Réutilisables

Ce dossier contient **40+ composants** de shadcn/ui. **Tu n'as pas besoin de les modifier** sauf si tu veux personnaliser leur apparence.

| Composant | Utilisation |
|-----------|-------------|
| `button.tsx` | Boutons de l'application |
| `card.tsx` | Cartes (restaurants, plats, statistiques) |
| `dialog.tsx` | Modales/popups |
| `input.tsx` | Champs de saisie |
| `form.tsx` | Gestion des formulaires avec validation |
| `select.tsx` | Listes déroulantes |
| `toast.tsx` | Notifications |
| `table.tsx` | Tableaux de données |
| `tabs.tsx` | Onglets |
| `badge.tsx` | Badges (statuts, catégories) |

#### 📁 components/features/ - Composants Métier

| Fichier | Rôle | Où l'intégrer |
|---------|------|---------------|
| `RestaurantCard.tsx` | Affiche une carte de restaurant avec image, note, temps de livraison | Utilisé dans `Restaurants.tsx` et `Index.tsx` |
| `MenuItemCard.tsx` | Affiche un plat avec son prix et bouton d'ajout au panier | Utilisé dans `RestaurantMenu.tsx` |
| `CuisineFilter.tsx` | Barre de filtres par type de cuisine | Utilisé dans `Restaurants.tsx` |

#### 📁 components/layout/ - Mises en Page

| Fichier | Rôle |
|---------|------|
| `Header.tsx` | Barre de navigation principale (logo, liens, panier, profil) |
| `RestaurantLayout.tsx` | Layout avec sidebar pour l'espace restaurant |
| `LivreurLayout.tsx` | Layout avec sidebar pour l'espace livreur |

---

### 📁 src/contexts/ - État Global 🔴 IMPORTANT POUR L'INTÉGRATION

| Fichier | Rôle | Ce qu'il faut modifier |
|---------|------|------------------------|
| `AuthContext.tsx` | Gère la connexion, inscription, déconnexion, infos utilisateur | Remplacer les appels mock par des vraies APIs |
| `CartContext.tsx` | Gère le panier (ajouter, supprimer, quantités, total) | Optionnel : synchroniser avec le backend |

---

### 📁 src/data/ 🔴 À REMPLACER

| Fichier | Rôle | Ce qu'il faut faire |
|---------|------|---------------------|
| `mockData.ts` | Contient toutes les données fictives (utilisateurs, restaurants, plats, commandes) | Ce fichier sera inutile une fois l'API intégrée. Remplacer les imports par des appels API |

---

### 📁 src/hooks/ - Hooks Personnalisés

| Fichier | Rôle |
|---------|------|
| `use-mobile.tsx` | Détecte si l'écran est mobile (responsive) |
| `use-toast.ts` | Hook pour afficher des notifications toast |

---

### 📁 src/lib/ - Utilitaires

| Fichier | Rôle |
|---------|------|
| `utils.ts` | Fonction `cn()` pour combiner des classes CSS conditionnellement |

**💡 C'est ici que tu peux créer `api.ts`** pour centraliser tous les appels API.

---

### 📁 src/pages/ - Pages de l'Application

#### Pages Publiques

| Fichier | Route | Rôle |
|---------|-------|------|
| `Index.tsx` | `/` | Page d'accueil avec restaurants en vedette |
| `Restaurants.tsx` | `/restaurants` | Liste complète des restaurants avec filtres |
| `RestaurantMenu.tsx` | `/restaurant/:id` | Affiche le menu d'un restaurant spécifique |
| `Cart.tsx` | `/cart` | Page du panier avec récapitulatif et validation |
| `Login.tsx` | `/login` | Formulaire de connexion |
| `Register.tsx` | `/register` | Formulaire d'inscription |
| `Profile.tsx` | `/profile` | Profil utilisateur (client) |
| `NotFound.tsx` | `*` | Page 404 |

#### 📁 pages/restaurant/ - Espace Restaurant

| Fichier | Route | Rôle |
|---------|-------|------|
| `Dashboard.tsx` | `/restaurant/dashboard` | Tableau de bord avec stats et commandes récentes |
| `Orders.tsx` | `/restaurant/orders` | Liste des commandes à traiter |
| `Menu.tsx` | `/restaurant/menu` | Gestion du menu (CRUD des plats) |

#### 📁 pages/livreur/ - Espace Livreur

| Fichier | Route | Rôle |
|---------|-------|------|
| `Dashboard.tsx` | `/livreur/dashboard` | Vue d'ensemble du livreur |
| `Orders.tsx` | `/livreur/orders` | Livraisons disponibles et en cours |
| `Earnings.tsx` | `/livreur/earnings` | Historique et stats des gains |

---

### 📁 src/types/ - Types TypeScript

| Fichier | Rôle |
|---------|------|
| `index.ts` | Définit tous les types : `User`, `Restaurant`, `MenuItem`, `Order`, `OrderStatus`, etc. |

**💡 Important** : Ces types doivent correspondre aux données renvoyées par ton API backend.

---

## 🎯 Guide pour l'Intégrateur API

### Fichiers à Modifier (par ordre de priorité)

| Priorité | Fichier | Modification |
|----------|---------|--------------|
| 1️⃣ | `src/lib/api.ts` | **À créer** - Centraliser tous les appels API |
| 2️⃣ | `src/contexts/AuthContext.tsx` | Remplacer `login()` et `register()` par des vrais appels |
| 3️⃣ | `src/pages/Restaurants.tsx` | Remplacer l'import de `mockData` par un hook useQuery |
| 4️⃣ | `src/pages/RestaurantMenu.tsx` | Charger le menu depuis l'API |
| 5️⃣ | `src/pages/Cart.tsx` | Envoyer la commande à l'API |
| 6️⃣ | `src/pages/restaurant/Orders.tsx` | Charger les commandes du restaurant depuis l'API |
| 7️⃣ | `src/pages/livreur/Orders.tsx` | Charger les livraisons disponibles depuis l'API |

### Variable d'Environnement

Créer un fichier `.env` à la racine :

```
VITE_API_URL=http://localhost:3000/api
```

---

## 🔐 Comptes de Test

*Actuellement avec les données mock (mot de passe : `demo123`)*

| Rôle | Email | Ce que tu verras |
|------|-------|------------------|
| Client | client@demo.com | Page d'accueil, restaurants, panier |
| Restaurant | restaurant@demo.com | Dashboard restaurant, commandes, menu |
| Livreur | livreur@demo.com | Dashboard livreur, livraisons, gains |
| Admin | admin@demo.com | Dashboard admin (à implémenter) |

---

## 🛤️ Routes de l'Application

| Route | Page | Accès |
|-------|------|-------|
| `/` | Accueil | 🌍 Public |
| `/restaurants` | Liste restaurants | 🌍 Public |
| `/restaurant/:id` | Menu restaurant | 🌍 Public |
| `/cart` | Panier | 🌍 Public |
| `/login` | Connexion | 🚫 Non connecté |
| `/register` | Inscription | 🚫 Non connecté |
| `/profile` | Profil | 🔒 Client |
| `/restaurant/dashboard` | Dashboard | 🔒 Restaurant |
| `/restaurant/orders` | Commandes | 🔒 Restaurant |
| `/restaurant/menu` | Gestion menu | 🔒 Restaurant |
| `/livreur/dashboard` | Dashboard | 🔒 Livreur |
| `/livreur/orders` | Livraisons | 🔒 Livreur |
| `/livreur/earnings` | Gains | 🔒 Livreur |
| `/admin/dashboard` | Admin | 🔒 Admin |

---

## 📞 Endpoints Backend Suggérés

### Authentification
```
POST   /api/auth/login          → Connexion
POST   /api/auth/register       → Inscription
POST   /api/auth/refresh        → Rafraîchir le token
GET    /api/auth/me             → Infos utilisateur connecté
```

### Restaurants
```
GET    /api/restaurants         → Liste des restaurants
GET    /api/restaurants/:id     → Détails d'un restaurant
GET    /api/restaurants/:id/menu → Menu d'un restaurant
POST   /api/restaurants         → Créer un restaurant
PATCH  /api/restaurants/:id     → Modifier un restaurant
```

### Menu (pour les restaurateurs)
```
POST   /api/menu                → Ajouter un plat
PATCH  /api/menu/:id            → Modifier un plat
DELETE /api/menu/:id            → Supprimer un plat
```

### Commandes
```
POST   /api/orders              → Créer une commande
GET    /api/orders              → Liste des commandes (filtrée par rôle)
GET    /api/orders/:id          → Détails d'une commande
PATCH  /api/orders/:id/status   → Mettre à jour le statut
```

### Livraisons
```
GET    /api/deliveries/available   → Livraisons disponibles
POST   /api/deliveries/:id/accept  → Accepter une livraison
PATCH  /api/deliveries/:id/complete → Terminer une livraison
```

### Statistiques
```
GET    /api/stats/restaurant    → Stats pour le restaurateur
GET    /api/stats/livreur       → Stats pour le livreur
```

---

## 🛠️ Stack Technique

| Technologie | Usage |
|-------------|-------|
| **React 18** | Framework UI |
| **TypeScript** | Typage statique |
| **Vite** | Build tool & serveur de dev |
| **React Router v6** | Navigation |
| **TanStack Query** | Gestion des requêtes API (déjà installé) |
| **Tailwind CSS** | Styles |
| **shadcn/ui** | Composants UI |
| **Lucide React** | Icônes |
| **React Hook Form** | Formulaires |
| **Zod** | Validation |

---

## ✅ Checklist d'Intégration

- [ ] Cloner le projet
- [ ] Installer les dépendances (`npm install`)
- [ ] Créer le fichier `.env` avec l'URL de l'API
- [ ] Créer `src/lib/api.ts`
- [ ] Modifier `AuthContext.tsx` pour l'authentification
- [ ] Intégrer les restaurants depuis l'API
- [ ] Intégrer le menu des restaurants
- [ ] Intégrer la création de commandes
- [ ] Intégrer l'espace restaurant
- [ ] Intégrer l'espace livreur
- [ ] Tester tous les parcours utilisateurs

---

**Bon courage pour l'intégration ! 🚀**
