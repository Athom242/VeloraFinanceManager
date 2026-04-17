# 💰 VeloraFinanceManager

VeloraFinanceManager est une application de gestion financière personnelle permettant de suivre ses dépenses, gérer son budget et analyser ses habitudes financières afin d’améliorer le contrôle de son argent au quotidien.

Le projet est conçu avec une architecture modulaire évolutive comprenant une interface web moderne, une TUI (terminal) et une base logique réutilisable.

---

## 🚀 Objectif du projet

VeloraFinanceManager a pour objectif de permettre aux utilisateurs de :

- Suivre leurs dépenses quotidiennes
- Gérer leur budget mensuel
- Analyser leurs habitudes financières
- Identifier les dépenses inutiles et abonnements
- Améliorer leur gestion financière globale

---

## 🧠 Vision du projet

VeloraFinanceManager vise à évoluer vers une plateforme complète de gestion financière intelligente comprenant :

- une application web moderne
- une interface terminal (TUI)
- une API backend robuste
- une future application mobile

> Objectif final : devenir un assistant financier intelligent capable d’aider l’utilisateur à prendre de meilleures décisions financières.

---

## 🏗️ Architecture du projet
```
velora-finance-manager/
│
├── core/
│ ├── models/
│ ├── services/
│ ├── finance/
│ └── database/
│
├── tui/
│ ├── main.py
│ ├── menu.py
│ └── views.py
│
├── web/
│ ├── frontend/
│ │ ├── src/
│ │ │ ├── pages/
│ │ │ ├── components/
│ │ │ ├── routes/
│ │ │ ├── services/
│ │ │ └── App.tsx
│ │ └── package.json
│ │
│ └── backend/
│ ├── app/
│ │ ├── routes/
│ │ ├── models/
│ │ ├── services/
│ │ └── main.py
│ └── requirements.txt
│
├── docs/
├── tests/
└── README.md
```

---

## 💻 Stack technique

### Frontend
- React ⚛️
- Vite ⚡
- TypeScript
- React Router

### Backend (future)
- Python 🐍
- FastAPI 🚀

### TUI (prototype)
- Python
- Rich / Textual

### Base de données
- SQLite (début)
- PostgreSQL (évolution)

---

## 📦 Installation

### 1. Cloner le projet
```bash
git clone https://github.com/ton-utilisateur/velora-finance-manager.git
cd velora-finance-manager
```

### 2. Installer le frontend
```bash
cd web/frontend
npm install
```

### 3. Lancer le frontend
```bash
npm run dev
```

### 4. Lancer le backend (future API)
```bash
uvicorn app.main:app --reload
```
### 5. Lancer la TUI
```bash
python tui/main.py
```

# 📊 Fonctionnalités
## ✅ Actuel
- Architecture frontend React
- Navigation entre pages
- Structure modulaire du projet
## 🚧 En développement
- Ajout de dépenses
- Gestion de budget
- Historique financier
- Analyse des dépenses
## 🔮 À venir
- Graphiques financiers
- Détection des abonnements
- Conseils financiers intelligents
- Synchronisation bancaire (Open Banking)
- Application mobile
## 🎯 Objectifs à long terme
- Système multi-utilisateurs
- API sécurisée
- Intelligence financière (IA)
- Analyse prédictive des dépenses
- Assistant financier personnel
## 🔐 Sécurité

### VeloraFinanceManager traite des données sensibles :

- Chiffrement des données
- Authentification utilisateur
- Sécurisation des API
- Protection des données financières
## 🧠 Concepts clés
- Architecture modulaire
- Clean architecture
- API REST
- Gestion d’état frontend
- Séparation des responsabilités
## 👨‍💻 Auteur

Développé Anthony Moussavou

## 📌 Statut du projet

🚧 En développement actif

## 💡 Inspiration

### VeloraFinanceManager s’inspire des applications modernes de gestion financière et des fintechs :

- applications de budget personnel
- dashboards financiers modernes
- plateformes d’analyse intelligente



# 📈 Vision finale

** "Donner à chaque utilisateur un contrôle total, simple et intelligent sur ses finances personnelles." **


# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```