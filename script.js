/* ============================================
   BAYE ABDOULAYE CHIMÉRE TOURÉ - PORTFOLIO
   JavaScript - Interactions & Animations
   ============================================ */

'use strict';

// ---- LOADER ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    document.body.style.cursor = window.innerWidth >= 768 ? 'none' : 'auto';
    initAll();
  }, 1800);
});

function initAll() {
  if (window.innerWidth >= 768) {
    initCursor();
  }
  initNavbar();
  initTyping();
  initTerminalTyping();
  if (window.innerWidth >= 768) {
    initParticles();
  }
  initAvatarCard3D();
  initAboutCard3D();
  initCounters();
  initSkillsTabs();
  initSkillBars();
  initProjectFilters();
  initScrollReveal();
  initBackToTop();
  initContactForm();
  initAssistantWidget();
  initMobileMenu();
  initActiveNavLink();
  initCertificateToggle();
}

// ---- CUSTOM CURSOR ----
function initCursor() {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverEls = document.querySelectorAll('a, button, .skill-card, .project-card, .service-card, .tool-badge');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('expand'));
    el.addEventListener('mouseleave', () => ring.classList.remove('expand'));
  });
}

// ---- NAVBAR ----
function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    updateBackToTop();
  });
}

// ---- MOBILE MENU ----
function initMobileMenu() {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  burger.addEventListener('click', () => {
    menu.classList.toggle('open');
    const spans = burger.querySelectorAll('span');
    if (menu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

// ---- ACTIVE NAV LINK ----
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  });
}

// ---- CERTIFICATE TOGGLE ----
function initCertificateToggle() {
  const btn = document.getElementById('toggleCertificateBtn');
  const img = document.querySelector('.certificate-featured-img');
  const previewText = document.querySelector('.certificate-preview-text');
  if (!btn || !img || !previewText) return;

  btn.addEventListener('click', () => {
    const isVisible = img.classList.contains('certificate-visible');
    if (isVisible) {
      img.classList.remove('certificate-visible');
      img.classList.add('certificate-hidden');
      previewText.textContent = 'Cliquez sur le bouton pour afficher le certificat complet.';
      btn.textContent = 'Afficher le certificat';
    } else {
      img.classList.remove('certificate-hidden');
      img.classList.add('certificate-visible');
      previewText.textContent = 'Voici votre certificat officiel.';
      btn.textContent = 'Masquer le certificat';
    }
  });
}

// ---- TYPING EFFECT ----
function initTyping() {
  const roles = [
    'Développeur Fullstack',
    'React / Vue.js Developer',
    'Node.js / Express Expert',
    'MongoDB / MySQL Pro',
    'UI/UX Enthusiast',
    'Problem Solver 🚀',
  ];
  const el = document.getElementById('typed');
  if (!el) return;

  let roleIndex = 0, charIndex = 0, isDeleting = false;

  function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      el.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 50 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  type();
}

// ---- TERMINAL TYPING ANIMATION ----
function initTerminalTyping() {
  const skills = [
    'React.js, Vue.js, Node.js',
    'Express, MongoDB, MySQL',
    'HTML5, CSS3, JavaScript ES6+',
    'Git, Docker, REST APIs',
    'UI/UX Design, Responsive Web'
  ];

  const el = document.getElementById('terminalSkills');
  if (!el) return;

  let skillIndex = 0, charIndex = 0, isDeleting = false;

  function typeTerminal() {
    const currentSkill = skills[skillIndex];
    if (isDeleting) {
      el.textContent = currentSkill.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = currentSkill.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === currentSkill.length) {
      delay = 3000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      skillIndex = (skillIndex + 1) % skills.length;
      delay = 500;
    }
    setTimeout(typeTerminal, delay);
  }

  // Start typing after a delay
  setTimeout(typeTerminal, 2000);
}

// ---- PARTICLE CANVAS ----
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const NUM = window.innerWidth < 768 ? 30 : 60;

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.size = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 255, 136, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < NUM; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 255, 136, ${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
}

// ---- 3D TILT - HERO CARD ----
function initAvatarCard3D() {
  const card = document.getElementById('avatarCard');
  if (!card) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotX = -(y / rect.height) * 18;
    const rotY = (x / rect.width) * 18;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    card.style.transition = 'transform 0.6s ease';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
}

// ---- 3D TILT - ABOUT CARD ----
function initAboutCard3D() {
  const card = document.getElementById('aboutCard');
  if (!card) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotX = -(y / rect.height) * 12;
    const rotY = (x / rect.width) * 12;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
    card.style.transition = 'transform 0.6s ease';
  });
}

// ---- COUNTER ANIMATION ----
function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const step = target / 50;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current);
          }
        }, 30);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ---- SKILLS TABS ----
function initSkillsTabs() {
  const tabs = document.querySelectorAll('.skills-tab');
  const panes = document.querySelectorAll('.tab-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById('tab-' + tab.dataset.tab);
      if (target) {
        target.classList.add('active');
        // Animate skill bars on tab switch
        animateSkillBars(target);
      }
    });
  });
}

// ---- SKILL BARS ----
function initSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkillBars(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const skillsSection = document.getElementById('skills');
  if (skillsSection) observer.observe(skillsSection);
}

function animateSkillBars(container) {
  const bars = container.querySelectorAll('.skill-fill');
  bars.forEach((bar, i) => {
    setTimeout(() => {
      bar.style.width = bar.dataset.w + '%';
    }, i * 80);
  });
}

// ---- PROJECT FILTERS ----
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.style.display = '';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = '';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });
}

// ---- SCROLL REVEAL ----
function initScrollReveal() {
  // Add reveal class to elements
  const targets = document.querySelectorAll(
    '.about-content, .about-visual, .certificate-card, .skill-card, .service-card, .project-card, .soft-card, .tool-badge, .contact-info, .contact-form-container'
  );

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  targets.forEach(el => observer.observe(el));
}

// ---- BACK TO TOP ----
function initBackToTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function updateBackToTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 400);
}

// ---- CONTACT FORM ----
function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    btn.innerHTML = '<span>Envoi en cours...</span> <i class="fas fa-spinner fa-spin"></i>';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.innerHTML = '<span>Envoyer le message</span> <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 4000);
    }, 1800);
  });
}

// ---- SMOOTH SCROLL for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.offsetTop - 70;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

// ---- PROJECT CARDS 3D TILT ----
document.querySelectorAll('.project-card, .service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotX = -(y / rect.height) * 8;
    const rotY = (x / rect.width) * 8;
    card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
});

// ---- GLITCH EFFECT on logo hover ----
const logo = document.querySelector('.nav-logo');
if (logo) {
  logo.addEventListener('mouseenter', () => {
    logo.style.textShadow = '2px 0 #00ff88, -2px 0 #ff0066';
    setTimeout(() => { logo.style.textShadow = ''; }, 300);
  });
}

function initAssistantWidget() {
  const widget = document.getElementById('assistantWidget');
  const button = document.getElementById('assistantBtn');
  const panel = document.getElementById('assistantPanel');
  const closeBtn = document.getElementById('assistantClose');
  const form = document.getElementById('assistantForm');
  const input = document.getElementById('assistantInput');
  const messages = document.getElementById('assistantMessages');
  const quickItems = Array.from(document.querySelectorAll('.assistant-quick button'));
  if (!widget || !button || !panel || !closeBtn || !form || !input || !messages) return;

  const replies = {
    'qui es-tu ?': "Je suis l'assistant virtuel du portfolio de Baye. Je peux te présenter son profil, ses compétences et ses projets.",
    'qui es-tu': "Je suis l'assistant virtuel du portfolio de Baye. Je peux te présenter son profil, ses compétences et ses projets.",
    'quelles sont tes compétences ?': "Baye maîtrise le développement Fullstack : React, Vue.js, Node.js, Express, MongoDB, MySQL, PHP/Laravel, et des interfaces modernes.",
    'quelles sont tes compétences': "Baye maîtrise le développement Fullstack : React, Vue.js, Node.js, Express, MongoDB, MySQL, PHP/Laravel, et des interfaces modernes.",
    'comment te contacter ?': "Tu peux le contacter par email à chimeretoure4@gmail.com, via LinkedIn ou WhatsApp. Le formulaire de contact est aussi disponible sur la page.",
    'comment te contacter': "Tu peux le contacter par email à chimeretoure4@gmail.com, via LinkedIn ou WhatsApp. Le formulaire de contact est aussi disponible sur la page.",
    'quels sont tes projets ?': "Parmi ses projets : SUNUMARKET, EduLearn, FinBank, TrackHub et SalesHub. Tous sont des applications web performantes et modernes.",
    'quels sont tes projets': "Parmi ses projets : SUNUMARKET, EduLearn, FinBank, TrackHub et SalesHub. Tous sont des applications web performantes et modernes.",
    'télécharger mon cv': "Tu peux télécharger le CV depuis le bouton ‘Télécharger CV’ dans l'en-tête ou utiliser ce lien : cv-baye-touré.pdf.",
    'telecharger mon cv': "Tu peux télécharger le CV depuis le bouton ‘Télécharger CV’ dans l'en-tête ou utiliser ce lien : cv-baye-touré.pdf.",
    'envoyer un message': "Tu peux envoyer un message via le formulaire de contact ou par email à chimeretoure4@gmail.com. Je te recommande de scroller jusqu'à la section Contact.",
  };

  // OpenAI API configuration
  const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY'; // Remplacez par votre clé API OpenAI
  const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

  async function getAIReply(message) {
    const cleaned = message.toLowerCase().trim();
    // Check for preset replies first
    if (replies[cleaned]) {
      return replies[cleaned];
    }

    // If no preset, use AI
    try {
      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'Tu es un assistant virtuel pour le portfolio de Baye Abdoulaye Chimére Touré, un développeur web fullstack. Réponds de manière professionnelle et utile aux questions sur son profil, compétences, projets et contact. Si la question n\'est pas liée, redirige poliment vers ces sujets.'
            },
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 150,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error('Erreur API');
      }

      const data = await response.json();
      return data.choices[0].message.content.trim();
    } catch (error) {
      console.error('Erreur lors de l\'appel à l\'API OpenAI:', error);
      return 'Désolé, je rencontre un problème technique. Tu peux me poser des questions sur Baye, ses compétences ou ses projets.';
    }
  }

  function appendMessage(text, role) {
    const bubble = document.createElement('div');
    bubble.className = `assistant-message ${role}`;
    bubble.innerHTML = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  async function sendMessage(text) {
    const content = text.trim();
    if (!content) return;
    appendMessage(content, 'user');
    input.value = '';

    // Show typing indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'assistant-message bot typing';
    typingIndicator.innerHTML = '<span class="typing-dots"><span></span><span></span><span></span></span>';
    messages.appendChild(typingIndicator);
    messages.scrollTop = messages.scrollHeight;

    const reply = await getAIReply(content);

    // Remove typing indicator
    messages.removeChild(typingIndicator);

    appendMessage(reply, 'bot');
  }

  button.addEventListener('click', () => {
    panel.classList.toggle('open');
    const isOpen = panel.classList.contains('open');
    panel.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) input.focus();
  });

  closeBtn.addEventListener('click', () => {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });

  quickItems.forEach(button => {
    button.addEventListener('click', () => {
      sendMessage(button.textContent || '');
    });
  });

  appendMessage('Salut ! Je suis l’assistant virtuel de Baye. Pose-moi une question rapide.', 'bot');
}

console.log(`
 ╔═══════════════════════════════════════╗
 ║  Baye Abdoulaye Chimére Touré         ║
 ║  Développeur Web Fullstack            ║
 ║  Formé à GoMyCode Sénégal             ║
 ║  Dakar, Sénégal 🇸🇳                   ║
 ╚═══════════════════════════════════════╝
 > Ouvert aux opportunités !
`);
