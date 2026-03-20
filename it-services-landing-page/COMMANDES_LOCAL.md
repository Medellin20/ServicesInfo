# Commandes pour lancer le projet en local

## Installation et démarrage

### 1. Installer les dépendances
```bash
cd it-services-landing-page
pnpm install
```

### 2. Lancer le serveur de développement
```bash
pnpm dev
```

Le serveur démarre sur `http://localhost:3000`

---

## Commandes disponibles

| Commande | Description |
|----------|-------------|
| `pnpm dev` | Lance le serveur de développement avec hot reload |
| `pnpm build` | Compile le projet pour la production |
| `pnpm preview` | Prévisualise la version de production en local |
| `pnpm check` | Vérifie les erreurs TypeScript |
| `pnpm format` | Formate le code avec Prettier |

---

## Structure du projet

```
it-services-landing-page/
├── client/
│   ├── public/              # Fichiers statiques (favicon, robots.txt)
│   ├── src/
│   │   ├── components/      # Composants React réutilisables
│   │   ├── pages/           # Pages principales
│   │   ├── App.tsx          # Routeur principal
│   │   ├── main.tsx         # Point d'entrée React
│   │   └── index.css        # Styles globaux et variables CSS
│   └── index.html           # Template HTML
├── server/                  # Configuration serveur (Express)
└── package.json             # Dépendances et scripts
```

---

## Composants principaux

- **Navigation.tsx** - Barre de navigation fixe avec menu responsive
- **HeroSection.tsx** - Section d'accueil avec CTA
- **ProblemSection.tsx** - Présentation des défis
- **SolutionSection.tsx** - Solutions proposées
- **ServicesSection.tsx** - Services détaillés
- **PortfolioSection.tsx** - Portfolio et témoignages
- **PricingSection.tsx** - Tarification
- **ContactSection.tsx** - Formulaire de contact
- **Footer.tsx** - Pied de page

---

## Personnalisation

### Modifier les couleurs
Les couleurs sont définies dans `client/src/index.css` :
- Bleu marine : `#1A365D`
- Teal : `#0D9488`
- Ambre : `#F59E0B`

### Modifier le contenu
Éditez directement les composants dans `client/src/components/`

### Ajouter des images
Uploadez vos images via `manus-upload-file --webdev` et utilisez les URLs CDN retournées.

---

## Dépannage

### Le serveur ne démarre pas
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules
pnpm install
pnpm dev
```

### Erreurs TypeScript
```bash
pnpm check
```

### Formater le code
```bash
pnpm format
```

---

## Déploiement

Pour publier votre site, cliquez sur le bouton **Publish** dans l'interface Manus (après avoir créé un checkpoint).

Vous pouvez également :
- Configurer un domaine personnalisé dans les paramètres
- Exporter le code vers GitHub
- Utiliser les outils de gestion depuis le dashboard
