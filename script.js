/* =============================================
   SS CREATION – JavaScript
   ============================================= */

// ── NAVBAR ──
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── ACTIVE NAV LINK ──
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll(
  '.service-card, .g-item, .testi-card, .about-grid, .cinfo-item, .video-card, .why-item, .contact-form-wrap'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, (entry.target.dataset.index || 0) * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ── GALLERY FILTER ──
const filterBtns = document.querySelectorAll('.gf-btn');
const galleryItems = document.querySelectorAll('.g-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      const cat = item.dataset.cat;
      if (filter === 'all' || cat === filter) {
        item.classList.remove('hidden');
        item.style.animation = 'fadeInUp .4s ease both';
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// ── LIGHTBOX ──
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');

let currentLbIndex = 0;
let visibleItems = [];

function openLightbox(index) {
  visibleItems = [...document.querySelectorAll('.g-item:not(.hidden)')];
  currentLbIndex = index;
  showLbImage(currentLbIndex);
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function showLbImage(index) {
  const item = visibleItems[index];
  if (!item) return;
  const img = item.querySelector('img');
  const caption = item.querySelector('.g-overlay span');
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCaption.textContent = caption ? caption.textContent : '';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  lbImg.src = '';
}

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    const visible = [...document.querySelectorAll('.g-item:not(.hidden)')];
    const visIndex = visible.indexOf(item);
    openLightbox(visIndex);
  });
});

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

lbPrev.addEventListener('click', () => {
  currentLbIndex = (currentLbIndex - 1 + visibleItems.length) % visibleItems.length;
  showLbImage(currentLbIndex);
});

lbNext.addEventListener('click', () => {
  currentLbIndex = (currentLbIndex + 1) % visibleItems.length;
  showLbImage(currentLbIndex);
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbPrev.click();
  if (e.key === 'ArrowRight') lbNext.click();
});

// ── CONTACT FORM ──
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  // Simulate submission
  setTimeout(() => {
    contactForm.reset();
    formSuccess.classList.add('show');
    btn.textContent = 'Send Enquiry ✦';
    btn.disabled = false;
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1200);
});

// ── VIDEO CARDS (placeholder alert) ──
document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => {
    alert('🎥 Video playback coming soon!\nContact us on WhatsApp to see our event highlight reels.');
  });
});

// ── SMOOTH SCROLL for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;
      window.scrollTo({
        top: target.offsetTop - offset,
        behavior: 'smooth'
      });
    }
  });
});

// ── HERO VIDEO FALLBACK ──
const heroVideo = document.getElementById('heroVideo');
if (heroVideo) {
  heroVideo.addEventListener('error', () => {
    const wrap = document.querySelector('.hero-video-wrap');
    if (wrap) wrap.style.background = 'linear-gradient(160deg, #1a0f00 0%, #3d1f00 50%, #6b2a00 100%)';
    heroVideo.style.display = 'none';
  });
  // Also handle when no source loads
  heroVideo.addEventListener('stalled', () => {
    // Try to reload once
    heroVideo.load();
  });
}

// ── COUNTER ANIMATION ──
function animateCounter(el, target, duration = 1500) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target + (el.dataset.suffix || '');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
    }
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = entry.target.querySelectorAll('.stat-num');
      statNums.forEach(el => {
        const text = el.textContent;
        const num = parseInt(text.replace(/\D/g, ''));
        const suffix = text.replace(/[0-9]/g, '');
        el.dataset.suffix = suffix;
        animateCounter(el, num);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

console.log('✦ SS Creation website loaded successfully!');