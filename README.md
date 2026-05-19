# TimeTravel Agency

## Description

**TimeTravel Agency** est une landing page moderne, immersive et premium pour une agence fictive de voyages temporels de luxe.

Le site met en avant une experience mobile-first en dark mode, avec une direction artistique cinematographique, des effets glassmorphism, des accents ambres lumineux et une galerie de destinations historiques.

## Technologies Utilisees

### Frontend

- **React** : construction de l'interface utilisateur.
- **Vite** : environnement de developpement et outil de build.
- **JavaScript / JSX** : logique des composants React.

### Styling

- **Tailwind CSS** : mise en page responsive et systeme de design.
- **PostCSS** : integration de Tailwind dans la chaine CSS.
- **Autoprefixer** : compatibilite CSS entre navigateurs.

### UI et Assets

- **Lucide React** : icones de l'interface.
- **Video locale** : arriere-plan hero via `/hero.mp4`.
- **Images locales** : cartes destinations via `/Paris.png`, `/Jurassic.png` et `/Renaissance.png`.

## Fonctionnalites

### Header Fixe

- Navigation fixe en haut de page.
- Effet glassmorphism avec `backdrop-blur`.
- Logo, liens de navigation et bouton d'appel a l'action.

### Hero Section

- Section plein ecran.
- Video immersive en arriere-plan.
- Overlay sombre pour garantir la lisibilite.
- Titre premium : **Explore the Past. Redefine the Present.**
- Bouton CTA principal en accent ambre.

### Galerie des Destinations

- Grille responsive mobile-first.
- Une colonne sur mobile, trois colonnes sur desktop.
- Cartes haut de gamme avec image, titre, description et effet de survol.
- Destinations disponibles :
  - Paris 1889, Exposition Universelle
  - Cretaceous Era, environ 70 Ma
  - Renaissance Florence, 1500

### IA Concierge

- Bouton flottant en bas a droite.
- Icone Lucide React.
- Effet de pulsation ambre pour suggerer une assistance intelligente.

## Design System

- **Theme** : dark mode exclusif.
- **Fond principal** : Deep Teal `#0F3D4C`.
- **Accents** : Warm Amber `#E1A15B`.
- **Texte** : Soft Off-White `#F5F3EF`.
- **Style visuel** : cinematographique, elegant, glassmorphism, glow subtil et grain fin.

## Installation

```bash
npm install
```

## Lancer le Projet

```bash
npm run dev
```

Le serveur de developpement Vite demarre en local.

## Build de Production

```bash
npm run build
```

Les fichiers optimises sont generes dans le dossier `dist`.

## Preview du Build

```bash
npm run preview
```

## Structure Principale

```text
.
|-- public/
|   |-- hero.mp4
|   |-- Paris.png
|   |-- Jurassic.png
|   `-- Renaissance.png
|-- src/
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- index.html
|-- package.json
|-- postcss.config.js
`-- tailwind.config.js
```

## Outils IA Utilises

- **Codex** : generation et integration du code React/Tailwind.
- **Gemini** : generation des assets visuels et video.

## Credits

- **Design et concept** : ALLEGRE Alix
- **Assets visuels** : generes par intelligence artificielle
