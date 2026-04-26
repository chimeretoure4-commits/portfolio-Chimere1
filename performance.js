/* ============================================
   PERFORMANCE OPTIMIZATIONS - BAYE TOURE PORTFOLIO
   ============================================ */

// ---- DEFERRED LOADING ----
document.addEventListener('DOMContentLoaded', function() {
  // Defer non-critical animations
  setTimeout(() => {
    initDeferredAnimations();
  }, 1000);

  // Lazy load images
  initLazyLoading();

  // Optimize scroll performance
  initScrollOptimization();
});

// ---- LAZY LOADING IMAGES ----
function initLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

// ---- SCROLL OPTIMIZATION ----
function initScrollOptimization() {
  let ticking = false;

  function updateScroll() {
    // Throttle scroll events
    if (!ticking) {
      requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  }

  function handleScroll() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    // Parallax effect for background elements
    const parallaxElements = document.querySelectorAll('.parallax-element');
    parallaxElements.forEach(el => {
      el.style.transform = `translateY(${rate}px)`;
    });
  }

  window.addEventListener('scroll', updateScroll, { passive: true });
}

// ---- DEFERRED ANIMATIONS ----
function initDeferredAnimations() {
  // Animate elements that are not immediately visible
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements for deferred animation
  const deferredElements = document.querySelectorAll('.deferred-animation');
  deferredElements.forEach(el => observer.observe(el));
}

// ---- PERFORMANCE MONITORING ----
function initPerformanceMonitoring() {
  // Monitor Core Web Vitals
  if ('web-vitals' in window) {
    import('https://unpkg.com/web-vitals@3.1.1/dist/web-vitals.es5.min.js').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(console.log);
      getFID(console.log);
      getFCP(console.log);
      getLCP(console.log);
      getTTFB(console.log);
    });
  }

  // Monitor loading performance
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perfData = performance.getEntriesByType('navigation')[0];
      console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
    }, 0);
  });
}

// ---- MEMORY MANAGEMENT ----
function initMemoryOptimization() {
  // Clean up event listeners on page unload
  window.addEventListener('beforeunload', () => {
    // Clear intervals and timeouts
    const highestId = window.setTimeout(() => {}, 0);
    for (let i = 0; i < highestId; i++) {
      window.clearTimeout(i);
      window.clearInterval(i);
    }
  });

  // Optimize canvas rendering
  const canvases = document.querySelectorAll('canvas');
  canvases.forEach(canvas => {
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      // Handle WebGL context loss
    });
  });
}

// ---- NETWORK OPTIMIZATION ----
function initNetworkOptimization() {
  // Service Worker for caching (if needed)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      // Register service worker for caching
      navigator.serviceWorker.register('/sw.js').then(registration => {
        console.log('SW registered');
      }).catch(error => {
        console.log('SW registration failed');
      });
    });
  }

  // Preload critical resources
  const criticalResources = [
    'style.min.css',
    'script.min.js',
    'images/hero-bg.jpg'
  ];

  criticalResources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = resource;
    link.as = resource.endsWith('.css') ? 'style' : resource.endsWith('.js') ? 'script' : 'image';
    document.head.appendChild(link);
  });
}

// ---- ACCESSIBILITY IMPROVEMENTS ----
function initAccessibilityImprovements() {
  // Improve keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // Close modals, menus, etc.
      const openElements = document.querySelectorAll('[aria-expanded="true"]');
      openElements.forEach(el => {
        el.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Improve focus management
  const focusableElements = document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  focusableElements.forEach(el => {
    el.addEventListener('focus', () => {
      el.style.outline = '2px solid var(--green)';
    });
    el.addEventListener('blur', () => {
      el.style.outline = '';
    });
  });
}

// ---- ERROR HANDLING ----
function initErrorHandling() {
  window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // Send error to monitoring service if available
  });

  window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
    // Send error to monitoring service if available
  });
}

// ---- INITIALIZE ALL OPTIMIZATIONS ----
function initOptimizations() {
  initPerformanceMonitoring();
  initMemoryOptimization();
  initNetworkOptimization();
  initAccessibilityImprovements();
  initErrorHandling();
}

// Initialize optimizations after main script loads
setTimeout(initOptimizations, 100);
