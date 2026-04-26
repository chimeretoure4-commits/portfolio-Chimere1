#!/bin/bash

# ============================================
# BUILD SCRIPT - BAYE TOURE PORTFOLIO
# ============================================

echo "🚀 Starting build process for Baye Touré Portfolio..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if required tools are installed
check_dependencies() {
    echo -e "${YELLOW}Checking dependencies...${NC}"

    if ! command -v node &> /dev/null; then
        echo -e "${RED}❌ Node.js is not installed. Please install Node.js 14+ first.${NC}"
        exit 1
    fi

    if ! command -v npm &> /dev/null; then
        echo -e "${RED}❌ NPM is not installed. Please install NPM first.${NC}"
        exit 1
    fi

    echo -e "${GREEN}✅ Dependencies OK${NC}"
}

# Install dependencies
install_deps() {
    echo -e "${YELLOW}Installing build dependencies...${NC}"

    if [ ! -d "node_modules" ]; then
        npm install
        if [ $? -ne 0 ]; then
            echo -e "${RED}❌ Failed to install dependencies${NC}"
            exit 1
        fi
    else
        echo -e "${GREEN}✅ Dependencies already installed${NC}"
    fi
}

# Minify CSS
minify_css() {
    echo -e "${YELLOW}Minifying CSS...${NC}"

    if command -v cleancss &> /dev/null; then
        cleancss -o style.min.css style.css
        cleancss -o premium-effects.min.css premium-effects.css
        echo -e "${GREEN}✅ CSS minified${NC}"
    else
        echo -e "${YELLOW}⚠️  clean-css-cli not found, copying original files${NC}"
        cp style.css style.min.css
        cp premium-effects.css premium-effects.min.css
    fi
}

# Minify JavaScript
minify_js() {
    echo -e "${YELLOW}Minifying JavaScript...${NC}"

    if command -v terser &> /dev/null; then
        terser script.js -o script.min.js --compress --mangle
        echo -e "${GREEN}✅ JavaScript minified${NC}"
    else
        echo -e "${YELLOW}⚠️  terser not found, copying original files${NC}"
        cp script.js script.min.js
    fi
}

# Optimize images
optimize_images() {
    echo -e "${YELLOW}Optimizing images...${NC}"

    if [ -d "images" ] && command -v imagemin &> /dev/null; then
        mkdir -p images/optimized
        imagemin images/* --out-dir=images/optimized --plugin=mozjpeg --plugin=pngquant --plugin=svgo
        echo -e "${GREEN}✅ Images optimized${NC}"
    else
        echo -e "${YELLOW}⚠️  imagemin not found or images directory missing${NC}"
    fi
}

# Update HTML to use minified files
update_html() {
    echo -e "${YELLOW}Updating HTML references...${NC}"

    # Update CSS references
    sed -i 's/style\.css/style.min.css/g' index.html
    sed -i 's/premium-effects\.css/premium-effects.min.css/g' index.html

    # Update JS references
    sed -i 's/script\.js/script.min.js/g' index.html

    echo -e "${GREEN}✅ HTML updated${NC}"
}

# Generate performance report
performance_report() {
    echo -e "${YELLOW}Generating performance report...${NC}"

    if command -v lighthouse &> /dev/null; then
        echo "Starting local server for testing..."
        python3 -m http.server 8000 &
        SERVER_PID=$!

        sleep 3

        lighthouse http://localhost:8000 --output html --output-path ./lighthouse-report.html --quiet

        kill $SERVER_PID

        echo -e "${GREEN}✅ Performance report generated: lighthouse-report.html${NC}"
    else
        echo -e "${YELLOW}⚠️  Lighthouse not found, skipping performance report${NC}"
    fi
}

# Calculate file sizes
calculate_sizes() {
    echo -e "${YELLOW}File sizes:${NC}"

    if [ -f "style.min.css" ]; then
        CSS_SIZE=$(stat -f%z style.min.css 2>/dev/null || stat -c%s style.min.css 2>/dev/null || echo "unknown")
        echo -e "CSS: ${CSS_SIZE} bytes"
    fi

    if [ -f "script.min.js" ]; then
        JS_SIZE=$(stat -f%z script.min.js 2>/dev/null || stat -c%s script.min.js 2>/dev/null || echo "unknown")
        echo -e "JavaScript: ${JS_SIZE} bytes"
    fi

    HTML_SIZE=$(stat -f%z index.html 2>/dev/null || stat -c%s index.html 2>/dev/null || echo "unknown")
    echo -e "HTML: ${HTML_SIZE} bytes"
}

# Main build process
main() {
    echo -e "${GREEN}🔨 Building Baye Touré Portfolio${NC}"
    echo "================================="

    check_dependencies
    install_deps
    minify_css
    minify_js
    optimize_images
    update_html
    calculate_sizes

    echo ""
    echo -e "${GREEN}✅ Build completed successfully!${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Test locally: python -m http.server 8000"
    echo "2. Deploy to your hosting platform"
    echo "3. Run performance tests: npm run lighthouse"
    echo ""
    echo -e "${YELLOW}🚀 Ready for deployment!${NC}"
}

# Run main function
main "$@"
