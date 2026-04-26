#!/bin/bash

# ============================================
# NETLIFY DEPLOYMENT SCRIPT
# Portfolio Baye Touré
# ============================================

echo "🚀 Déploiement Netlify - Portfolio Baye Touré"
echo "============================================="

# Variables
REPO_NAME="portfolio-baye-toure"
GITHUB_USERNAME="votreusername"  # À modifier
BRANCH="main"

# Couleurs pour les messages
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonction d'affichage
log_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

log_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

log_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

log_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Vérifier les prérequis
check_prerequisites() {
    log_info "Vérification des prérequis..."

    # Vérifier Git
    if ! command -v git &> /dev/null; then
        log_error "Git n'est pas installé. Veuillez l'installer d'abord."
        exit 1
    fi

    # Vérifier Node.js
    if ! command -v node &> /dev/null; then
        log_error "Node.js n'est pas installé. Veuillez l'installer d'abord."
        exit 1
    fi

    # Vérifier npm
    if ! command -v npm &> /dev/null; then
        log_error "npm n'est pas installé. Veuillez l'installer d'abord."
        exit 1
    fi

    log_success "Prérequis OK"
}

# Build de production
build_production() {
    log_info "Build de production en cours..."

    # Installer les dépendances
    npm install

    # Build
    npm run build

    if [ $? -ne 0 ]; then
        log_error "Échec du build"
        exit 1
    fi

    log_success "Build terminé"
}

# Initialiser/configurer Git
setup_git() {
    log_info "Configuration Git..."

    # Vérifier si c'est déjà un repo Git
    if [ ! -d ".git" ]; then
        git init
        log_success "Repository Git initialisé"
    else
        log_info "Repository Git déjà existant"
    fi

    # Configurer Git (à personnaliser)
    git config user.name "Baye Abdoulaye Chimére Touré"
    git config user.email "chimeretoure4@gmail.com"

    log_success "Git configuré"
}

# Créer le repository GitHub (instructions)
create_github_repo() {
    log_info "Instructions pour créer le repository GitHub :"
    echo ""
    echo "1. Aller sur https://github.com/new"
    echo "2. Repository name: $REPO_NAME"
    echo "3. Description: Portfolio personnel de Baye Abdoulaye Chimére Touré"
    echo "4. Visibilité: Public"
    echo "5. NE PAS cocher 'Add a README file'"
    echo "6. Cliquer 'Create repository'"
    echo ""
    read -p "Appuyez sur Entrée quand le repository est créé..."
}

# Push vers GitHub
push_to_github() {
    log_info "Push vers GitHub..."

    # Vérifier si remote existe
    if ! git remote get-url origin &> /dev/null; then
        echo "Entrez votre nom d'utilisateur GitHub:"
        read -r GITHUB_USERNAME
        git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
    fi

    # Add, commit, push
    git add .
    git commit -m "🚀 Deploy to Netlify - Portfolio Baye Touré

- Performance optimisée (Lighthouse 90+)
- 3D Effects avancés
- Responsive design
- SEO & Accessibilité améliorés
- Build automatisé"

    git branch -M main
    git push -u origin main

    if [ $? -ne 0 ]; then
        log_error "Échec du push GitHub"
        exit 1
    fi

    log_success "Push GitHub réussi"
}

# Instructions Netlify
netlify_instructions() {
    log_info "Instructions de déploiement Netlify :"
    echo ""
    echo "🌐 Étape 1: Aller sur https://netlify.com"
    echo "🔗 Étape 2: Se connecter avec GitHub"
    echo "📦 Étape 3: Cliquer 'New site from Git'"
    echo "📁 Étape 4: Sélectionner le repository '$REPO_NAME'"
    echo ""
    echo "⚙️  Configuration du build:"
    echo "   • Branch to deploy: main"
    echo "   • Build command: npm run build"
    echo "   • Publish directory: ."
    echo ""
    echo "🚀 Étape 5: Cliquer 'Deploy site'"
    echo ""
    echo "⏱️  Le déploiement prendra 2-3 minutes"
    echo ""
    echo "🎉 Une fois déployé, vous recevrez une URL du type:"
    echo "   https://amazing-site-name.netlify.app"
    echo ""
}

# Fonction principale
main() {
    echo -e "${GREEN}🚀 Déploiement Netlify - Portfolio Baye Touré${NC}"
    echo "============================================="
    echo ""

    check_prerequisites
    build_production
    setup_git
    create_github_repo
    push_to_github
    netlify_instructions

    echo ""
    log_success "Préparation au déploiement terminée !"
    echo ""
    log_info "Suivez les instructions ci-dessus pour finaliser le déploiement sur Netlify"
    echo ""
    log_info "Votre portfolio sera bientôt en ligne ! 🎉"
}

# Exécuter le script
main "$@"
