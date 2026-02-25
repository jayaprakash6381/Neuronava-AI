/* ═══════════════════════════════════════
   NeuroNova AI — main.js v3
   (Spline robot replaces neural canvas)
═══════════════════════════════════════ */


// ── Navbar scroll ─────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Mobile menu ────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.createElement('div');
mobileMenu.className = 'mobile-menu';
mobileMenu.innerHTML = `
  <a href="#services">Services</a>
  <a href="#about">About</a>
  <a href="#work">Our Work</a>
  <a href="#contact">Contact</a>
  <a href="#contact" class="cta-btn" style="margin-top:8px;align-self:flex-start">Get Started</a>
`;
document.body.appendChild(mobileMenu);

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── Thumbnail strip ────────────────────
const thumbs = document.querySelectorAll('.thumb');
thumbs.forEach(t => {
    t.addEventListener('click', () => {
        thumbs.forEach(x => x.classList.remove('active'));
        t.classList.add('active');
    });
});

// ── Scroll reveal ──────────────────────
const revealTargets = document.querySelectorAll(
    '.service-card, .stat-card, .work-card, .about-left, .about-right, .contact-card, .section-header'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay || 0);
            setTimeout(() => entry.target.classList.add('visible'), delay * 90);
            revealObs.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealTargets.forEach((el, i) => {
    el.dataset.delay = i % 6;
    revealObs.observe(el);
});

// ── Counter animation ──────────────────
function animateCounter(el) {
    const raw = el.textContent.trim();
    const num = parseFloat(raw);
    if (isNaN(num)) return;
    const suffix = raw.replace(/[\d.]/g, '');
    const dur = 1600;
    const t0 = performance.now();
    function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = (Math.round(e * num * 10) / 10) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = raw;
    }
    requestAnimationFrame(tick);
}

const cntObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
        if (e.isIntersecting) { animateCounter(e.target); obs.unobserve(e.target); }
    });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => cntObs.observe(el));

// ── Smooth scroll ──────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const tgt = document.querySelector(a.getAttribute('href'));
        if (!tgt) return;
        e.preventDefault();
        window.scrollTo({
            top: tgt.getBoundingClientRect().top + window.scrollY - 75,
            behavior: 'smooth'
        });
    });
});

// ── Hero title parallax ────────────────
// (Spline viewer handles its own 3D depth tracking automatically)
const heroGhost = document.querySelector('.hero-title-ghost');
const heroMain = document.querySelector('.hero-title-main');

window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (sy > window.innerHeight) return;
    if (heroGhost) heroGhost.style.transform = `translateY(${sy * 0.07}px)`;
    if (heroMain) heroMain.style.transform = `translateY(${sy * 0.13}px)`;
}, { passive: true });

// ── Cursor-follow glow on hero bg ──────
const heroSection = document.querySelector('.hero');
const heroLight = document.querySelector('.hero-bg-light');
if (heroSection && heroLight) {
    heroSection.addEventListener('mousemove', e => {
        const r = heroSection.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
        const y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
        heroLight.style.background = `
      radial-gradient(ellipse 45% 55% at ${x}% ${y}%, rgba(185,25,45,0.45) 0%, transparent 65%),
      radial-gradient(ellipse 25% 30% at 20% 80%, rgba(90,8,18,0.4) 0%, transparent 60%)
    `;
    });
}

// ── Contact form ───────────────────────
function handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('cf-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
        btn.textContent = '✓ Message Sent!';
        btn.style.background = '#16a34a';
        e.target.reset();
        setTimeout(() => {
            btn.textContent = 'Send Message →';
            btn.style.background = '';
            btn.disabled = false;
        }, 3200);
    }, 1200);
}
