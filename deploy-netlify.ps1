# ============================================
# NETLIFY DEPLOYMENT SCRIPT - PowerShell Version
# Portfolio Baye Touré
# ============================================

param(
    [string]$GitHubUsername = "",
    [switch]$SkipBuild
)

Write-Host "🚀 Déploiement Netlify - Portfolio Baye Touré" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# Variables
$REPO_NAME = "portfolio-baye-toure"
$BRANCH = "main"

# Fonction d'affichage
function Write-Info {
    param([string]$Message)
    Write-Host "ℹ️  $Message" -ForegroundColor Blue
}

function Write-Success {
    param([string]$Message)
    Write-Host "✅ $Message" -ForegroundColor Green
}

function Write-Warning {
    param([string]$Message)
    Write-Host "⚠️  $Message" -ForegroundColor Yellow
}

function Write-Error {
    param([string]$Message)
    Write-Host "❌ $Message" -ForegroundColor Red
}

# Vérifier les prérequis
function Test-Prerequisites {
    Write-Info "Vérification des prérequis..."

    # Vérifier Git
    if (!(Get-Command git -ErrorAction SilentlyContinue)) {
        Write-Error "Git n'est pas installé. Veuillez l'installer d'abord."
        Write-Info "Téléchargez Git depuis : https://git-scm.com/downloads"
        exit 1
    }

    # Vérifier Node.js
    if (!(Get-Command node -ErrorAction SilentlyContinue)) {
        Write-Error "Node.js n'est pas installé. Veuillez l'installer d'abord."
        Write-Info "Téléchargez Node.js depuis : https://nodejs.org/"
        exit 1
    }

    # Vérifier npm
    if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
        Write-Error "npm n'est pas installé. Veuillez l'installer d'abord."
        exit 1
    }

    Write-Success "Prérequis OK"
}

# Build de production
function Invoke-ProductionBuild {
    Write-Info "Build de production en cours..."

    if (!$SkipBuild) {
        # Installer les dépendances
        npm install
        if ($LASTEXITCODE -ne 0) {
            Write-Error "Échec de l'installation des dépendances"
            exit 1
        }
    }

    # Build
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Échec du build"
        exit 1
    }

    Write-Success "Build terminé"
}

# Initialiser/configurer Git
function Initialize-GitRepo {
    Write-Info "Configuration Git..."

    # Vérifier si c'est déjà un repo Git
    if (!(Test-Path ".git")) {
        git init
        Write-Success "Repository Git initialisé"
    } else {
        Write-Info "Repository Git déjà existant"
    }

    # Configurer Git
    git config user.name "Baye Abdoulaye Chimére Touré"
    git config user.email "chimeretoure4@gmail.com"

    Write-Success "Git configuré"
}

# Créer le repository GitHub (instructions)
function Show-GitHubInstructions {
    Write-Info "Instructions pour créer le repository GitHub :"
    Write-Host ""
    Write-Host "1. Ouvrez https://github.com/new dans votre navigateur" -ForegroundColor Yellow
    Write-Host "2. Repository name: $REPO_NAME" -ForegroundColor Yellow
    Write-Host "3. Description: Portfolio personnel de Baye Abdoulaye Chimére Touré - Développeur Fullstack" -ForegroundColor Yellow
    Write-Host "4. Visibilité: Public" -ForegroundColor Yellow
    Write-Host "5. NE PAS cocher 'Add a README file'" -ForegroundColor Yellow
    Write-Host "6. NE PAS cocher 'Add .gitignore'" -ForegroundColor Yellow
    Write-Host "7. Cliquer 'Create repository'" -ForegroundColor Yellow
    Write-Host ""
    $response = Read-Host "Appuyez sur Entrée quand le repository est créé"
}

# Push vers GitHub
function Push-ToGitHub {
    param([string]$GitHubUsername)

    Write-Info "Push vers GitHub..."

    # Demander le nom d'utilisateur si non fourni
    if ([string]::IsNullOrEmpty($GitHubUsername)) {
        $GitHubUsername = Read-Host "Entrez votre nom d'utilisateur GitHub"
    }

    # Vérifier si remote existe
    $remoteExists = git remote get-url origin 2>$null
    if ($LASTEXITCODE -ne 0) {
        git remote add origin "https://github.com/$GitHubUsername/$REPO_NAME.git"
    }

    # Add, commit, push
    git add .
    git commit -m "🚀 Deploy to Netlify - Portfolio Baye Touré

✨ Performance optimisée (Lighthouse 90+)
🎨 3D Effects avancés (SKILLS & SERVICES)
📱 Responsive design complet
🔍 SEO & Accessibilité améliorés
⚡ Build automatisé avec minification
🎯 Core Web Vitals optimisés"

    git branch -M main
    git push -u origin main

    if ($LASTEXITCODE -ne 0) {
        Write-Error "Échec du push GitHub"
        Write-Info "Vérifiez que le repository existe et que vos credentials sont corrects"
        exit 1
    }

    Write-Success "Push GitHub réussi"
    Write-Info "Repository: https://github.com/$GitHubUsername/$REPO_NAME"
}

# Instructions Netlify
function Show-NetlifyInstructions {
    Write-Info "Instructions de déploiement Netlify :"
    Write-Host ""
    Write-Host "🌐 Étape 1: Ouvrez https://netlify.com dans votre navigateur" -ForegroundColor Cyan
    Write-Host "🔗 Étape 2: Connectez-vous avec votre compte GitHub" -ForegroundColor Cyan
    Write-Host "📦 Étape 3: Cliquez 'Add new site' > 'Import an existing project'" -ForegroundColor Cyan
    Write-Host "📁 Étape 4: Sélectionnez le repository '$REPO_NAME'" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "⚙️  Configuration du build (devrait être automatique):" -ForegroundColor Yellow
    Write-Host "   • Branch to deploy: main" -ForegroundColor Yellow
    Write-Host "   • Build command: npm run build" -ForegroundColor Yellow
    Write-Host "   • Publish directory: ." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "🚀 Étape 5: Cliquez 'Deploy site'" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "⏱️  Le déploiement prendra 2-3 minutes" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "🎉 Une fois déployé, vous recevrez une URL du type:" -ForegroundColor Green
    Write-Host "   https://amazing-site-name.netlify.app" -ForegroundColor Green
    Write-Host ""
    Write-Host "💡 Astuce: Vous pouvez personnaliser l'URL dans Site settings > Domain management" -ForegroundColor Blue
    Write-Host ""
}

# Fonction principale
function Main {
    Write-Host "🚀 Déploiement Netlify - Portfolio Baye Touré" -ForegroundColor Green
    Write-Host "=============================================" -ForegroundColor Green
    Write-Host ""

    Test-Prerequisites
    Invoke-ProductionBuild
    Initialize-GitRepo
    Show-GitHubInstructions
    Push-ToGitHub -GitHubUsername $GitHubUsername
    Show-NetlifyInstructions

    Write-Host ""
    Write-Success "Préparation au déploiement terminée !"
    Write-Host ""
    Write-Info "Suivez les instructions ci-dessus pour finaliser le déploiement sur Netlify"
    Write-Host ""
    Write-Info "Votre portfolio sera bientôt en ligne ! 🎉"
    Write-Host ""
    Write-Host "📞 Support: chimeretoure4@gmail.com" -ForegroundColor Magenta
}

# Exécuter le script
Main
