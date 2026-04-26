# Portfolio de Baye Abdoulaye Chimére Touré

Développeur Web Fullstack basé à Dakar, Sénégal.

## 🚀 Fonctionnalités

- **Design moderne** : Thème sombre avec accents verts, effets 3D et animations fluides.
- **Responsive** : Optimisé pour mobile, tablette et desktop.
- **Performance** : Chargement différé des images, animations adaptées aux appareils.
- **Sections** :
  - Accueil avec statistiques animées
  - À propos avec photo et informations
  - Certificats (affichage toggle)
  - Compétences avec onglets (Frontend, Backend, Outils, Soft skills)
  - Projets avec filtrage
  - Services proposés
  - Contact avec formulaire

## 📱 Optimisations de Performance

### ✅ Optimisations appliquées

#### 1. **Chargement des ressources**
- Polices Google Fonts chargées de manière asynchrone avec fallback
- Font Awesome avec intégrité et crossorigin
- Scripts chargés en defer pour éviter le blocage du rendu
- Preload des ressources critiques

#### 2. **Images et médias**
- `loading="lazy"` sur toutes les images
- Optimisation automatique des images avec imagemin
- WebP support avec fallbacks
- Compression des assets

#### 3. **CSS et JavaScript**
- Minification automatique avec clean-css et terser
- Séparation des styles critiques et non-critiques
- Animations optimisées avec `will-change` et `transform`
- Réduction des repaints/reflows

#### 4. **Performance JavaScript**
- Chargement différé des animations non-critiques
- Intersection Observer pour les animations au scroll
- Throttling des événements de scroll
- Nettoyage automatique des event listeners

#### 5. **Optimisations réseau**
- Compression GZIP/Deflate
- Cache HTTP optimisé (1 an pour les assets statiques)
- Service Worker pour le cache offline
- Préchargement des ressources critiques

#### 6. **SEO et accessibilité**
- Meta tags Open Graph complets
- Structured data pour les moteurs de recherche
- Navigation au clavier améliorée
- Scores de contraste optimisés

#### 7. **Monitoring et analytics**
- Core Web Vitals tracking
- Error handling global
- Performance monitoring
- Lighthouse integration

## 🛠️ Installation et développement

### Prérequis
- Node.js 14+
- NPM ou Yarn

### Installation
```bash
# Cloner le repository
git clone https://github.com/yourusername/portfolio-baye-toure.git
cd portfolio-baye-toure

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

### Build de production
```bash
# Minifier et optimiser tous les assets
npm run build

# Tester les performances
npm run lighthouse
```

### Scripts disponibles
```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm run minify-css   # Minifier le CSS
npm run minify-js    # Minifier le JS
npm run optimize-images # Optimiser les images
npm run lighthouse   # Audit de performance
```

## 📊 Scores de performance cibles

- **Lighthouse Performance** : > 90
- **First Contentful Paint** : < 1.5s
- **Largest Contentful Paint** : < 2.5s
- **Cumulative Layout Shift** : < 0.1
- **Total Blocking Time** : < 200ms

## 🚀 Déploiement

### 🚀 Déploiement Express sur Netlify

#### Option 1: Script Automatique (Recommandé)
```bash
# Lancer le déploiement automatisé
npm run deploy-netlify

# Suivre les instructions à l'écran
```

#### Option 2: Déploiement Manuel
```bash
# 1. Build de production
npm run build

# 2. Créer un repository GitHub
git init
git add .
git commit -m "Portfolio Baye Touré - Version optimisée"
git branch -M main
git remote add origin https://github.com/votreusername/portfolio-baye-toure.git
git push -u origin main

# 3. Déployer sur Netlify
# Aller sur netlify.com > New site from Git > Sélectionner votre repo
# Build settings: npm run build / Publish directory: .
```

1. **Créer un repository GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio Baye Touré"
   git branch -M main
   git remote add origin https://github.com/votreusername/portfolio-baye-toure.git
   git push -u origin main
   ```

2. **Connecter à Netlify**
   - Aller sur [netlify.com](https://netlify.com)
   - Se connecter avec GitHub
   - Cliquer "New site from Git"
   - Sélectionner votre repository

3. **Configuration du Build**
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `.` (racine du projet)

4. **Variables d'environnement** (optionnel)
   - Ajouter `NODE_VERSION = 18`

#### Méthode 2: Déploiement Manuel (Drag & Drop)

1. **Build local**
   ```bash
   npm run build
   ```

2. **Créer un dossier `dist`**
   ```bash
   mkdir dist
   cp * dist/ 2>/dev/null || true
   cp -r images dist/
   cp -r app dist/ 2>/dev/null || true
   ```

3. **Déployer sur Netlify**
   - Aller dans le dashboard Netlify
   - Glisser-déposer le dossier `dist` dans "Deploy manually"
   - Attendre la fin du déploiement

#### Configuration Netlify Incluse

Le fichier `netlify.toml` est déjà configuré avec :
- ✅ Build automatique
- ✅ SPA redirects (pour React Router si ajouté plus tard)
- ✅ Headers de sécurité (HSTS, CSP, X-Frame-Options)
- ✅ Cache optimisé (1 an pour assets statiques)
- ✅ Compression GZIP automatique

#### URL Personnalisée

1. **Domaine personnalisé**
   - Dans Netlify Dashboard > Site settings > Domain management
   - Ajouter votre domaine personnalisé
   - Configurer les DNS selon les instructions

2. **Sous-domaine Netlify gratuit**
   - Format: `votre-nom.netlify.app`
   - Automatiquement généré lors du déploiement

### Vercel

#### Configuration rapide
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Configuration
# Build Command: npm run build
# Output Directory: .
# Install Command: npm install
```

### GitHub Pages

#### Configuration
```bash
# Build pour production
npm run build

# Déployer
git add .
git commit -m "Deploy to GitHub Pages"
git push origin main

# Activer GitHub Pages dans Settings > Pages
# Source: Deploy from a branch
# Branch: main
# Folder: / (root)
```

### 📊 Monitoring Post-Déploiement

#### Outils recommandés :
- **Google Lighthouse** : Test de performance
- **Google Analytics** : Trafic et comportement
- **Google Search Console** : SEO et indexation
- **Netlify Analytics** : Métriques de performance

#### Métriques à surveiller :
- Core Web Vitals (LCP, FID, CLS)
- Temps de chargement des pages
- Taux de conversion du formulaire
- Erreurs JavaScript (console)

## 🔧 Structure du projet

```
portfolio/
├── index.html              # Page principale
├── style.css              # Styles CSS (source)
├── style.min.css          # Styles minifiés
├── script.js              # JavaScript (source)
├── script.min.js          # JavaScript minifié
├── performance.js         # Optimisations performance
├── manifest.json          # Manifest PWA
├── .htaccess              # Configuration Apache
├── package.json           # Métadonnées projet
├── README.md              # Documentation
├── images/                # Images optimisées
│   ├── photo-de-chimere.jpeg
│   ├── certificat-dev.jpeg
│   └── favicon.svg
├── portfolio-next/        # Version Next.js
└── node_modules/          # Dépendances
```

## 🎨 Personnalisation

### Couleurs
Modifier les variables CSS dans `style.css` :
```css
:root {
  --green: #00ff88;
  --dark: #050a0e;
  /* ... autres variables */
}
```

### Contenu
- Modifier `index.html` pour le contenu
- Images dans le dossier `images/`
- Informations de contact dans la section contact

### Animations
- Ajuster les timings dans `style.css`
- Désactiver certaines animations dans `script.js`

## 📈 Monitoring

### Métriques à surveiller
- Core Web Vitals (Lighthouse)
- Taux de conversion du formulaire
- Temps de chargement des pages
- Erreurs JavaScript (console)

### Outils recommandés
- Google Lighthouse
- WebPageTest
- GTmetrix
- Google Analytics

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Distribué sous la licence MIT. Voir `LICENSE` pour plus d'informations.

## 📞 Contact

**Baye Abdoulaye Chimére Touré**
- Email : chimeretoure4@gmail.com
- LinkedIn : [Votre profil LinkedIn]
- GitHub : [Votre GitHub]
- Téléphone : +221 77 704 14 94

---

⭐ **N'hésitez pas à donner une étoile si ce portfolio vous plaît !**

### Responsive Design
- Breakpoints : 1100px, 900px, 600px, 480px
- Grilles adaptatives pour projets, services, etc.
- Navigation mobile avec menu burger
- Formulaires et stats optimisés pour petits écrans

## 🚀 Déploiement

### GitHub Pages
1. Poussez le code sur GitHub
2. Allez dans Settings > Pages
3. Sélectionnez la branche main et le dossier root

### Netlify
1. Connectez votre repo GitHub à Netlify
2. Le fichier `_redirects` gère les redirections SPA

### Vercel
1. Importez le repo sur Vercel
2. Configurez le domaine personnalisé

## 🎨 Assets

### Favicons
- `favicon.svg` : Favicon vectoriel avec le logo BACT
- Pour ajouter un favicon ICO : Utilisez un outil en ligne comme [Favicon.io](https://favicon.io/) avec votre logo

### Images
- Optimisez les images avec des outils comme TinyPNG
- Formats recommandés : WebP pour le web, JPEG/PNG pour la compatibilité

## 📧 Contact

- **Email** : chimeretoure4@gmail.com
- **Téléphone** : +221 77 704 14 94
- **LinkedIn/GitHub** : Liens dans le portfolio

---

Fait avec ❤️ à Dakar, Sénégal</content>
<parameter name="filePath">c:\Users\SAMBA\Desktop\mon portfolio personnel\README.md
