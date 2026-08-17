/**
 * ==========================================================================
 * MUHURT JAISWAL - AI/ML DEVELOPER PORTFOLIO JAVASCRIPT
 * Collapsible Left Sidebar • Neural Canvas • Modals • Filters & Validation
 * ==========================================================================
 */

function initPortfolio() {

  // ==================== 1. NEURAL PARTICLE CANVAS ====================
  const canvas = document.getElementById('neuralCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 65);
    const maxDistance = 140;

    const mouse = {
      x: null,
      y: null,
      radius: 120
    };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.radius = Math.random() * 1.8 + 0.8;
        this.color = Math.random() > 0.4 ? 'rgba(16, 185, 129,' : 'rgba(6, 182, 212,';
        this.alpha = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Subtle mouse repulsion
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= (dx / dist) * force * 1.5;
            this.y -= (dy / dist) * force * 1.5;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${this.color} ${this.alpha})`;
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function connectParticles() {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const opacity = (1 - dist / maxDistance) * 0.25;
            ctx.strokeStyle = `rgba(16, 185, 129, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      connectParticles();
      requestAnimationFrame(animate);
    }

    initParticles();
    animate();
  }

  // ==================== 2. TOP NAVBAR NAVIGATION & MOBILE MENU ====================
  const topNavbar = document.getElementById('topNavbar');
  const navMenu = document.getElementById('navMenu');
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const navBackdrop = document.getElementById('navBackdrop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTopBtn');

  // Mobile Menu Toggle
  function openMobileMenu() {
    if (navMenu) navMenu.classList.add('mobile-open');
    if (navBackdrop) navBackdrop.classList.add('active');
    if (mobileNavToggle) {
      mobileNavToggle.classList.add('active');
      mobileNavToggle.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (navMenu) navMenu.classList.remove('mobile-open');
    if (navBackdrop) navBackdrop.classList.remove('active');
    if (mobileNavToggle) {
      mobileNavToggle.classList.remove('active');
      mobileNavToggle.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('mobile-open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMobileMenu);
  }

  // Close mobile drawer when clicking navigation links
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 991) {
        closeMobileMenu();
      }
    });
  });

  // Close mobile menu on window resize > 991px
  window.addEventListener('resize', () => {
    if (window.innerWidth > 991 && navMenu && navMenu.classList.contains('mobile-open')) {
      closeMobileMenu();
    }
  });

  // ==================== 3. ACTIVE SCROLL SPY & NAVBAR BLUR ====================
  function handleScroll() {
    const scrollPos = window.scrollY;

    // Navbar Scrolled Glass Shadow
    if (topNavbar) {
      if (scrollPos > 30) {
        topNavbar.classList.add('scrolled');
      } else {
        topNavbar.classList.remove('scrolled');
      }
    }

    // Back to top visibility
    if (backToTopBtn) {
      if (scrollPos > 400) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.pointerEvents = 'auto';
      } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.pointerEvents = 'none';
      }
    }

    // Active Section Spy
    let currentSectionId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==================== HERO QR CODE GENERATOR ====================
  function initHeroQrCode() {
    const qrContainer = document.getElementById('heroQrContainer');
    if (!qrContainer) return;

    let targetUrl = 'https://jaismuhurt-cloud.github.io/my-portfolio/connect.html';

    // If running on a live domain (e.g. custom domain or GitHub pages / Vercel), use actual canonical target URL
    if (typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http')) {
      const host = window.location.hostname;
      if (host !== 'localhost' && host !== '127.0.0.1') {
        try {
          targetUrl = new URL('connect.html', window.location.href).href;
        } catch (e) {
          targetUrl = window.location.origin + '/connect.html';
        }
      }
    }

    if (typeof generateQRCodeSvg === 'function') {
      try {
        qrContainer.innerHTML = generateQRCodeSvg(targetUrl, 0);
      } catch (err) {
        console.warn('Dynamic QR code generation fallback:', err);
      }
    }
  }

  initHeroQrCode();

  // ==================== 4. SKILLS FILTER TABS ====================
  const tabBtns = document.querySelectorAll('[data-skill-tab]');
  const skillCards = document.querySelectorAll('.skill-category-card');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const targetTab = btn.getAttribute('data-skill-tab');

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (targetTab === 'all' || category === targetTab) {
          card.style.display = 'block';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ==================== 5. PROJECTS FILTERING ====================
  const filterBtns = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCat === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ==================== 6. PROJECT DETAILS MODAL & CARD CLICKS ====================
  const projectData = {
    'ai-spam-detector': {
      title: 'AI Email Spam Detector',
      category: 'AI / Machine Learning',
      desc: 'A machine learning application that classifies emails as spam or legitimate using TF-IDF feature extraction and a trained machine learning model.',
      architecture: 'Constructed using an end-to-end Python pipeline. Cleans and stems raw incoming text, generates sparse matrix TF-IDF vectors, and performs high-accuracy classification using Scikit-learn with Joblib serialization and Streamlit UI.',
      features: [
        'Text preprocessing with punctuation removal, lowercase conversion & tokenization',
        'TF-IDF (Term Frequency-Inverse Document Frequency) vectorization',
        'Trained Scikit-learn ML model with 98%+ precision and high recall',
        'Joblib model serialization for fast inference runtime',
        'Interactive Streamlit web interface for immediate testing'
      ],
      tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TF-IDF', 'Streamlit', 'Joblib'],
      github: 'https://github.com/jaismuhurt-cloud/AI-Email-Spam-Detector',
      demo: 'https://ml-ai-email-spam-detector.streamlit.app/'
    },
    'weather-dashboard': {
      title: 'Weather Dashboard',
      category: 'Web Application',
      desc: 'A responsive weather dashboard that retrieves real-time weather information using a weather API and displays it through a clean interactive interface.',
      architecture: 'Utilizes asynchronous JavaScript fetch requests against OpenWeatherMap API, parses dynamic JSON weather data, and renders current temperatures, atmospheric conditions, and a 5-day forecast.',
      features: [
        'Dynamic location search with instant API response handling',
        'Displays humidity, wind velocity, cloud coverage, and atmospheric pressure',
        'Multi-day weather forecasting stream with condition icons',
        'Responsive layout optimized for mobile and desktop screens',
        'Graceful error handling for invalid locations or network errors'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'REST API', 'JSON'],
      github: 'https://github.com/jaismuhurt-cloud/Weather-Dashboard',
      demo: 'https://weather-dashboard-teal-nu.vercel.app/'
    },
    'saffron-restaurant': {
      title: 'Saffron Royal Indian Cuisine',
      category: 'Frontend / UI',
      desc: 'A responsive restaurant website developed with a focus on modern UI, responsive design, and interactive frontend elements for a luxury dining experience.',
      architecture: 'Designed around royal heritage gastronomy branding with warm amber and saffron accents. Built with pure semantic HTML5, CSS Grid/Flexbox, and vanilla JavaScript for interactive menu filtering and table reservation flows.',
      features: [
        'Heritage luxury culinary aesthetic with gold & saffron accents',
        'Interactive categorized dish menu with pricing and dietary tags',
        'Reservation request interface with date/time pickers',
        'Fully responsive mobile navigation and sticky header',
        'Optimized performance with zero heavy external UI dependencies'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
      github: 'https://github.com/jaismuhurt-cloud/Saffron-Royal-Indian-Cuisine',
      demo: 'https://saffron-royal-indian-cuisine.vercel.app/'
    },
    'devlens-portfolio': {
      title: 'DevLens',
      category: 'Frontend / Developer Tool',
      desc: 'A modern developer portfolio project focused on presenting projects, technical skills, and developer identity through an engaging web interface.',
      architecture: 'Crafted as a sleek dark-mode portfolio template for developers and engineers. Employs modern CSS custom properties, subtle glassmorphic panels, and smooth scroll animations without any third-party bloated libraries.',
      features: [
        'Minimalist, futuristic developer branding and typography',
        'Modular section architecture (Hero, About, Skills, Projects, Contact)',
        'Custom interactive project modals and dynamic skill filtering',
        'CSS glassmorphism and soft neon border glows',
        'Comprehensive mobile responsiveness and SEO metadata'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Glassmorphism', 'Vanilla JS'],
      github: 'https://github.com/jaismuhurt-cloud/DevLens',
      demo: 'https://github.com/jaismuhurt-cloud/DevLens'
    }
  };

  const projectModal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalContent = document.getElementById('modalContent');

  function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data || !projectModal || !modalContent) return;

    const techTagsHtml = data.tech.map((t) => `<span>${t}</span>`).join('');
    const featuresHtml = data.features.map((f) => `<li><i class="fa-solid fa-check"></i> <span>${f}</span></li>`).join('');

    const hasDistinctDemo = data.demo && data.demo !== data.github && data.demo !== '#';

    modalContent.innerHTML = `
      <div class="modal-proj-meta">
        <span class="project-badge aiml-badge">${data.category}</span>
      </div>
      <h2 class="modal-proj-title">${data.title}</h2>
      <p class="project-description">${data.desc}</p>
      
      <h3 class="modal-section-title">Architecture &amp; Implementation</h3>
      <p class="project-description">${data.architecture}</p>

      <h3 class="modal-section-title">Key Capabilities &amp; Highlights</h3>
      <ul class="modal-features-list">
        ${featuresHtml}
      </ul>

      <h3 class="modal-section-title">Tech Stack</h3>
      <div class="project-tech-tags">
        ${techTagsHtml}
      </div>

      <div class="modal-actions">
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
          <i class="fa-brands fa-github"></i> ${hasDistinctDemo ? 'Source Code' : 'View on GitHub'}
        </a>
        ${hasDistinctDemo ? `
          <a href="${data.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Application
          </a>
        ` : ''}
      </div>
    `;

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Handle Project Details Modal Triggers
  document.querySelectorAll('[data-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projId = btn.getAttribute('data-modal');
      openProjectModal(projId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  // Card Click: Open main destination in a new tab when clicking anywhere on the card
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      // If click originated from or inside a button, link, or modal trigger, do not trigger card navigation
      if (e.target.closest('a') || e.target.closest('button')) {
        return;
      }
      const targetUrl = card.getAttribute('data-project-url');
      if (targetUrl) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      }
    });
  });

  // Stop propagation on action buttons to guarantee no double-triggering
  document.querySelectorAll('.project-actions a, .project-actions button').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });

  // ==================== 7. CERTIFICATE LIGHTBOX MODAL ====================
  const certLightboxModal = document.getElementById('certLightboxModal');
  const certLightboxBackdrop = document.getElementById('certLightboxBackdrop');
  const certLightboxCloseBtn = document.getElementById('certLightboxCloseBtn');
  const certLightboxImg = document.getElementById('certLightboxImg');
  const certLightboxTitle = document.getElementById('certLightboxTitle');
  const certLightboxOpenTab = document.getElementById('certLightboxOpenTab');

  function openCertLightbox(imgSrc, title) {
    if (!certLightboxModal || !certLightboxImg) return;
    certLightboxImg.src = imgSrc;
    certLightboxImg.alt = title;
    if (certLightboxTitle) certLightboxTitle.textContent = title;
    if (certLightboxOpenTab) certLightboxOpenTab.href = imgSrc;

    certLightboxModal.classList.add('active');
    certLightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCertLightbox() {
    if (!certLightboxModal) return;
    certLightboxModal.classList.remove('active');
    certLightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.cert-image-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const imgSrc = link.getAttribute('href');
      const title = link.getAttribute('data-cert-title') || link.querySelector('.cert-name')?.textContent || 'Certificate';
      openCertLightbox(imgSrc, title);
    });
  });

  if (certLightboxCloseBtn) certLightboxCloseBtn.addEventListener('click', closeCertLightbox);
  if (certLightboxBackdrop) certLightboxBackdrop.addEventListener('click', closeCertLightbox);
  if (certLightboxModal) {
    certLightboxModal.addEventListener('click', (e) => {
      if (e.target === certLightboxModal || e.target === certLightboxBackdrop) {
        closeCertLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certLightboxModal && certLightboxModal.classList.contains('active')) {
      closeCertLightbox();
    }
  });

  // ==================== 8. GITHUB ACTIVITY HEATMAP SIMULATION ====================
  const activityGrid = document.getElementById('activityGrid');
  if (activityGrid) {
    activityGrid.innerHTML = '';
    const totalWeeks = 52;
    const daysPerWeek = 7;

    for (let w = 0; w < totalWeeks; w++) {
      for (let d = 0; d < daysPerWeek; d++) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell';

        const rand = Math.random();
        let level = 0;
        if (w > 20) {
          if (rand > 0.8) level = 4;
          else if (rand > 0.6) level = 3;
          else if (rand > 0.35) level = 2;
          else if (rand > 0.15) level = 1;
        } else {
          if (rand > 0.85) level = 3;
          else if (rand > 0.65) level = 2;
          else if (rand > 0.4) level = 1;
        }

        cell.classList.add(`lvl-${level}`);
        cell.title = `Activity Week ${w + 1}, Day ${d + 1}`;
        activityGrid.appendChild(cell);
      }
    }
  }

  // ==================== 9. EMAIL COPY TO CLIPBOARD ====================
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const myEmailText = document.getElementById('myEmailText');
  const copyEmailLabel = document.getElementById('copyEmailLabel');

  if (copyEmailBtn && myEmailText) {
    copyEmailBtn.addEventListener('click', () => {
      const email = myEmailText.textContent.trim();
      navigator.clipboard.writeText(email).then(() => {
        copyEmailLabel.textContent = 'Copied!';
        copyEmailBtn.style.background = 'var(--emerald)';
        copyEmailBtn.style.color = '#03140e';
        showToast('Copied to Clipboard', 'Email address copied to your clipboard!');

        setTimeout(() => {
          copyEmailLabel.textContent = 'Copy';
          copyEmailBtn.style.background = '';
          copyEmailBtn.style.color = '';
        }, 2500);
      }).catch(() => {
        showToast('Notice', 'Press Ctrl+C to copy email: ' + email);
      });
    });
  }

  // ==================== 10. CONTACT FORM VALIDATION & FEEDBACK ====================
  const contactForm = document.getElementById('contactForm');
  const submitFormBtn = document.getElementById('submitFormBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('userName');
      const emailInput = document.getElementById('userEmail');
      const messageInput = document.getElementById('userMessage');

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        nameInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        nameInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
        emailInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        emailInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Message (min 10 chars)
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        messageInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        messageInput.closest('.form-group').classList.remove('has-error');
      }

      if (isValid) {
        const originalBtnText = submitFormBtn.innerHTML;
        submitFormBtn.disabled = true;
        submitFormBtn.innerHTML = `
          <i class="fa-solid fa-circle-notch fa-spin"></i>
          <span>Sending Message...</span>
        `;

        setTimeout(() => {
          submitFormBtn.disabled = false;
          submitFormBtn.innerHTML = originalBtnText;
          contactForm.reset();

          showToast('Message Sent!', 'Thank you for reaching out! I will get back to you shortly.');
        }, 1200);
      }
    });

    // Clear error on input
    ['userName', 'userEmail', 'userMessage'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          el.closest('.form-group').classList.remove('has-error');
        });
      }
    });
  }

  // ==================== 11. TOAST NOTIFICATION UTILITY ====================
  const toast = document.getElementById('toastNotification');
  const toastTitle = document.getElementById('toastTitle');
  const toastDesc = document.getElementById('toastDesc');
  let toastTimeout;

  function showToast(title, message) {
    if (!toast) return;
    clearTimeout(toastTimeout);

    if (toastTitle) toastTitle.textContent = title;
    if (toastDesc) toastDesc.textContent = message;

    toast.classList.add('active');

    toastTimeout = setTimeout(() => {
      toast.classList.remove('active');
    }, 4000);
  }

  // ==================== 12. SCROLL REVEAL (INTERSECTION OBSERVER) ====================
  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('revealed'));
  }

  // ==================== 13. ROTATING HERO TAGLINE ====================
  initHeroTagline();

}

function initHeroTagline() {
  const heroTaglineEl = document.getElementById('heroTagline');
  if (!heroTaglineEl) return;
  if (heroTaglineEl.dataset.typewriterActive === 'true') return;
  heroTaglineEl.dataset.typewriterActive = 'true';

  const phrases = [
    'Build with AI and Code',
    'Full-Stack Developer',
    'AI/ML Enthusiast',
    'Data Analytics Explorer',
    'Machine Learning Learner'
  ];

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      heroTaglineEl.textContent = currentPhrase.substring(0, charIndex);
    } else {
      charIndex++;
      heroTaglineEl.textContent = currentPhrase.substring(0, charIndex);
    }

    let delta = isDeleting ? 35 : 75;

    if (!isDeleting && charIndex === currentPhrase.length) {
      // Hold completed phrase for 2.5 seconds
      delta = 2500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      // Brief pause before typing next phrase
      delta = 350;
    }

    setTimeout(typeLoop, delta);
  }

  // Start rotation after initial display of the first phrase (2.5 seconds)
  setTimeout(() => {
    isDeleting = true;
    typeLoop();
  }, 2500);
}

// Resilient initialization: execute on DOMContentLoaded or immediately if DOM is already ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
  initPortfolio();
}
