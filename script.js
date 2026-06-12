/* ============================================================
   EduPrime Academy — Premium JavaScript
   ============================================================ */

'use strict';

/* ---------- Loader ---------- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1800);
});

/* ---------- DOM Ready ---------- */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Theme Toggle ---- */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const html = document.documentElement;

  const savedTheme = localStorage.getItem('eduprime-theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('eduprime-theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  /* ---- Navbar Scroll & Active Link ---- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Scrolled class
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Active nav link
    let currentSection = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) currentSection = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });

    // Scroll-top button
    const scrollTopBtn = document.getElementById('scrollTop');
    if (window.scrollY > 400) {
      scrollTopBtn?.classList.add('visible');
    } else {
      scrollTopBtn?.classList.remove('visible');
    }
  });

  /* ---- Hamburger Menu ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksEl?.classList.toggle('open');
  });

  // Close on nav link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      navLinksEl?.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar?.contains(e.target)) {
      hamburger?.classList.remove('open');
      navLinksEl?.classList.remove('open');
    }
  });

  /* ---- Scroll-Top Button ---- */
  document.getElementById('scrollTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- Scroll Reveal Animation ---- */
  const revealElements = document.querySelectorAll('[data-reveal], [data-reveal-right]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = [...entry.target.parentElement.querySelectorAll('[data-reveal], [data-reveal-right]')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ---- Animated Counters ---- */
  const counters = document.querySelectorAll('.stat-num');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(easeOut(step / steps) * target), target);
      el.textContent = formatNum(current);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
  }

  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function formatNum(n) {
    if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'K';
    return n.toString();
  }

  /* ---- Course Filter ---- */
  const filterBtns = document.querySelectorAll('.courses-filter .filter-btn');
  const courseCards = document.querySelectorAll('.course-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      courseCards.forEach((card, i) => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;

        if (show) {
          card.classList.remove('hidden');
          card.style.animationDelay = `${i * 0.06}s`;
          card.style.animation = 'none';
          requestAnimationFrame(() => {
            card.style.animation = 'filterIn 0.4s ease forwards';
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Inject filter animation
  injectCSS(`
    @keyframes filterIn {
      from { opacity: 0; transform: scale(0.95) translateY(16px); }
      to   { opacity: 1; transform: scale(1) translateY(0); }
    }
  `);

  /* ---- Gallery Filter (Bento) ---- */
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter .filter-btn');

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-gfilter');
      const items  = document.querySelectorAll('.gb-item');

      items.forEach(item => {
        const cat = item.getAttribute('data-gcat');
        const show = filter === 'all' || cat === filter;
        item.style.display = show ? '' : 'none';
      });
    });
  });

  /* ---- FAQ Accordion ---- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(fi => {
        fi.classList.remove('open');
        fi.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- Testimonials Carousel ---- */
  const track = document.getElementById('testimonialsTrack');
  const dotsContainer = document.getElementById('testiDots');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');

  if (track) {
    const cards = [...track.querySelectorAll('.testi-card')];
    const visibleCount = getVisibleCount();
    let current = 0;
    let totalPages = Math.ceil(cards.length / visibleCount);
    let autoTimer;

    // Build dots
    buildDots();

    function getVisibleCount() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function buildDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      totalPages = Math.ceil(cards.length / getVisibleCount());
      for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('button');
        dot.className = `testi-dot${i === 0 ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Page ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      }
    }

    function updateDots() {
      document.querySelectorAll('.testi-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
      });
    }

    function goTo(page) {
      current = page;
      const vc = getVisibleCount();
      const offset = current * vc;

      cards.forEach((card, i) => {
        const visible = i >= offset && i < offset + vc;
        card.style.display = visible ? '' : 'none';
      });
      updateDots();
    }

    function next() {
      const vc = getVisibleCount();
      current = (current + 1) % Math.ceil(cards.length / vc);
      goTo(current);
    }

    function prev() {
      const vc = getVisibleCount();
      const pages = Math.ceil(cards.length / vc);
      current = (current - 1 + pages) % pages;
      goTo(current);
    }

    prevBtn?.addEventListener('click', () => { prev(); resetAuto(); });
    nextBtn?.addEventListener('click', () => { next(); resetAuto(); });

    function startAuto() {
      autoTimer = setInterval(next, 4500);
    }
    function resetAuto() {
      clearInterval(autoTimer);
      startAuto();
    }

    // Init
    goTo(0);
    startAuto();

    window.addEventListener('resize', () => {
      buildDots();
      goTo(0);
    });
  }

  /* ---- Student Registration Form Validation ---- */
  const studentForm = document.getElementById('studentForm');

  studentForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Name
    const name = document.getElementById('fullName');
    const nameErr = document.getElementById('nameError');
    if (!name.value.trim() || name.value.trim().length < 2) {
      showError(name, nameErr, 'Please enter your full name (min 2 characters).');
      valid = false;
    } else { clearError(name, nameErr); }

    // Email
    const email = document.getElementById('email');
    const emailErr = document.getElementById('emailError');
    if (!isValidEmail(email.value)) {
      showError(email, emailErr, 'Please enter a valid email address.');
      valid = false;
    } else { clearError(email, emailErr); }

    // Phone
    const phone = document.getElementById('phone');
    const phoneErr = document.getElementById('phoneError');
    const phoneClean = phone.value.replace(/\D/g, '');
    if (phoneClean.length < 10) {
      showError(phone, phoneErr, 'Please enter a valid 10-digit phone number.');
      valid = false;
    } else { clearError(phone, phoneErr); }

    // Course
    const course = document.getElementById('course');
    const courseErr = document.getElementById('courseError');
    if (!course.value) {
      showError(course, courseErr, 'Please select a course.');
      valid = false;
    } else { clearError(course, courseErr); }

    if (valid) {
      const submitBtn = document.getElementById('submitBtn');
      const formSuccess = document.getElementById('formSuccess');

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';

      // Simulate API call
      setTimeout(() => {
        studentForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Submit Application</span><i class="fas fa-paper-plane"></i>';
        formSuccess?.classList.add('visible');

        setTimeout(() => formSuccess?.classList.remove('visible'), 6000);
      }, 1500);
    }
  });

  // Real-time validation
  ['fullName', 'email', 'phone', 'course'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      const errId = id === 'fullName' ? 'nameError'
                  : id === 'email' ? 'emailError'
                  : id === 'phone' ? 'phoneError'
                  : 'courseError';
      clearError(document.getElementById(id), document.getElementById(errId));
    });
  });

  /* ---- Contact Form ---- */
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      setTimeout(() => {
        btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        btn.style.background = '';
        btn.disabled = false;
        e.target.reset();
      }, 3000);
    }, 1200);
  });

  /* ---- Smooth Scroll for Anchor Links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - parseInt(getComputedStyle(html).getPropertyValue('--nav-height'));
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- Input Focus Animations ---- */
  document.querySelectorAll('.input-wrapper input, .input-wrapper textarea, .input-wrapper select').forEach(el => {
    el.addEventListener('focus', () => {
      el.closest('.input-wrapper')?.classList.add('focused');
    });
    el.addEventListener('blur', () => {
      el.closest('.input-wrapper')?.classList.remove('focused');
    });
  });

  /* ---- Helpers ---- */
  function showError(input, errEl, msg) {
    if (errEl) errEl.textContent = msg;
    input?.closest('.input-wrapper')?.classList.add('error');
  }
  function clearError(input, errEl) {
    if (errEl) errEl.textContent = '';
    input?.closest('.input-wrapper')?.classList.remove('error');
  }
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }
  function injectCSS(css) {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* ---- Hero Canvas Particle System ---- */
  (function initParticles() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [], animId;

    const COLORS = ['#f97316', '#fb923c', '#0ea5e9', '#f59e0b', '#fed7aa'];
    const COUNT  = 55;

    function resize() {
      const hero = canvas.parentElement;
      W = canvas.width  = hero.offsetWidth;
      H = canvas.height = hero.offsetHeight;
    }

    class Particle {
      constructor() { this.reset(true); }
      reset(init) {
        this.x    = Math.random() * W;
        this.y    = init ? Math.random() * H : H + 10;
        this.r    = Math.random() * 1.8 + 0.4;
        this.vx   = (Math.random() - 0.5) * 0.35;
        this.vy   = -(Math.random() * 0.55 + 0.2);
        this.alpha = 0;
        this.maxA = Math.random() * 0.55 + 0.2;
        this.life  = 0;
        this.maxLife = Math.random() * 320 + 180;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        const half = this.maxLife / 2;
        this.alpha = this.life < half
          ? (this.life / half) * this.maxA
          : ((this.maxLife - this.life) / half) * this.maxA;
        if (this.life >= this.maxLife) this.reset(false);
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.shadowColor = this.color;
        ctx.shadowBlur  = 8;
        ctx.fillStyle   = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function init() {
      resize();
      particles = Array.from({ length: COUNT }, () => new Particle());
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Draw faint connection lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / 120) * 0.12;
            ctx.strokeStyle = particles[i].color;
            ctx.lineWidth   = 0.6;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      particles.forEach(p => { p.update(); p.draw(); });
      animId = requestAnimationFrame(draw);
    }

    init();
    draw();

    window.addEventListener('resize', () => {
      cancelAnimationFrame(animId);
      init();
      draw();
    });

    // Pause when tab hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(animId);
      else draw();
    });
  })();


  window.addEventListener('mousemove', throttle((e) => {
    const beams = document.querySelectorAll('.orb');
    const xPct = (e.clientX / window.innerWidth  - 0.5) * 2;

    beams.forEach((beam, i) => {
      const speed = (i + 1) * 4;
      beam.style.marginLeft = `${xPct * speed}px`;
    });
  }, 40));

  function throttle(fn, delay) {
    let last = 0;
    return (...args) => {
      const now = Date.now();
      if (now - last >= delay) { last = now; fn(...args); }
    };
  }

  /* ---- Card Tilt Effect ---- */
  document.querySelectorAll('.course-card, .intern-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ---- Navbar Logo Hover ---- */
  document.querySelector('.nav-logo')?.addEventListener('mouseenter', () => {
    document.querySelector('.logo-icon i')?.classList.add('fa-bounce');
  });
  document.querySelector('.nav-logo')?.addEventListener('mouseleave', () => {
    document.querySelector('.logo-icon i')?.classList.remove('fa-bounce');
  });

  /* ---- Numbers in Stats (format nicely) ---- */
  // Already handled by animateCounter above

  /* ---- Initial trigger for elements in viewport ---- */
  setTimeout(() => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add('visible');
      }
    });
  }, 200);

}); // END DOMContentLoaded

/* ---- Subject Tabs (Study Plans page) ---- */
document.querySelectorAll('.subj-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.subj-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.subj-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.getAttribute('data-tab');
    const panel = document.getElementById('tab-' + tab);
    if (panel) {
      panel.classList.add('active');
      // Re-trigger reveal on newly shown panel
      panel.querySelectorAll('[data-reveal],[data-reveal-right]').forEach(el => {
        el.classList.remove('visible');
        setTimeout(() => el.classList.add('visible'), 80);
      });
    }
  });
});

/* ---- Active nav link based on current page ---- */
(function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();
