#!/usr/bin/env node

/**
 * Performance Test Runner
 * Tests the portfolio against performance targets
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const config = JSON.parse(fs.readFileSync('performance-config.json', 'utf8'));

class PerformanceTester {
  constructor() {
    this.results = {};
    this.passed = true;
  }

  log(message, type = 'info') {
    const colors = {
      info: '\x1b[36m',
      success: '\x1b[32m',
      warning: '\x1b[33m',
      error: '\x1b[31m',
      reset: '\x1b[0m'
    };

    console.log(`${colors[type]}${message}${colors.reset}`);
  }

  async runLighthouse() {
    this.log('Running Lighthouse audit...', 'info');

    try {
      const output = execSync('npx lighthouse http://localhost:8000 --output json --quiet', {
        encoding: 'utf8',
        timeout: 60000
      });

      const results = JSON.parse(output);
      this.results.lighthouse = results.categories;

      // Check against targets
      const targets = config.performance.targets.lighthouse;
      for (const [category, target] of Object.entries(targets)) {
        const score = Math.round(results.categories[category].score * 100);
        if (score < target) {
          this.log(`❌ ${category}: ${score}/${target}`, 'error');
          this.passed = false;
        } else {
          this.log(`✅ ${category}: ${score}/${target}`, 'success');
        }
      }

    } catch (error) {
      this.log('Lighthouse test failed: ' + error.message, 'error');
      this.passed = false;
    }
  }

  checkFileSizes() {
    this.log('Checking file sizes...', 'info');

    const files = [
      { path: 'style.min.css', maxSize: 50000 },
      { path: 'script.min.js', maxSize: 100000 },
      { path: 'index.html', maxSize: 50000 }
    ];

    for (const file of files) {
      if (fs.existsSync(file.path)) {
        const size = fs.statSync(file.path).size;
        const sizeKB = (size / 1024).toFixed(1);

        if (size > file.maxSize) {
          this.log(`❌ ${file.path}: ${sizeKB}KB (too large)`, 'error');
          this.passed = false;
        } else {
          this.log(`✅ ${file.path}: ${sizeKB}KB`, 'success');
        }
      } else {
        this.log(`⚠️  ${file.path} not found`, 'warning');
      }
    }
  }

  checkOptimizations() {
    this.log('Checking optimizations...', 'info');

    // Check if minified files exist
    const minifiedFiles = ['style.min.css', 'script.min.js'];
    for (const file of minifiedFiles) {
      if (fs.existsSync(file)) {
        this.log(`✅ ${file} exists`, 'success');
      } else {
        this.log(`❌ ${file} missing`, 'error');
        this.passed = false;
      }
    }

    // Check HTML for optimization features
    if (fs.existsSync('index.html')) {
      const html = fs.readFileSync('index.html', 'utf8');

      const checks = [
        { name: 'Lazy loading', pattern: /loading="lazy"/ },
        { name: 'Preload fonts', pattern: /rel="preload"/ },
        { name: 'Defer scripts', pattern: /defer/ },
        { name: 'Minified CSS', pattern: /style\.min\.css/ },
        { name: 'Minified JS', pattern: /script\.min\.js/ }
      ];

      for (const check of checks) {
        if (check.pattern.test(html)) {
          this.log(`✅ ${check.name}`, 'success');
        } else {
          this.log(`❌ ${check.name} missing`, 'error');
          this.passed = false;
        }
      }
    }
  }

  async run() {
    this.log('🚀 Starting Performance Tests', 'info');
    this.log('================================', 'info');

    // Start local server
    this.log('Starting local server...', 'info');
    const server = execSync('python -m http.server 8000', {
      stdio: 'ignore',
      detached: true
    });

    // Wait for server to start
    await new Promise(resolve => setTimeout(resolve, 3000));

    try {
      await this.runLighthouse();
      this.checkFileSizes();
      this.checkOptimizations();

      this.log('', 'info');
      if (this.passed) {
        this.log('🎉 All performance tests passed!', 'success');
        process.exit(0);
      } else {
        this.log('❌ Some performance tests failed', 'error');
        process.exit(1);
      }

    } finally {
      // Kill server
      try {
        process.kill(-server);
      } catch (e) {
        // Server might already be dead
      }
    }
  }
}

// Run tests
const tester = new PerformanceTester();
tester.run().catch(error => {
  console.error('Test runner failed:', error);
  process.exit(1);
});
