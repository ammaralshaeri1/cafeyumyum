/* ===================================================
   CAFE YUMYUM — Interactive JavaScript
   Leeds, Brewery Wharf · LS10 1NE
   =================================================== */

'use strict';

/* ===== PRELOADER ===== */
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => preloader.classList.add('hidden'), 600);
    }
    initParticles();
    initCounters();
});

/* ===== SCROLL PROGRESS BAR ===== */
window.addEventListener('scroll', () => {
    const scrollEl = document.getElementById('scroll-progress');
    if (scrollEl) {
        const scrollPct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        scrollEl.style.width = Math.min(scrollPct, 100) + '%';
    }
    handleNavScroll();
    handleBackToTop();
}, { passive: true });

/* ===== NAVBAR SCROLL BEHAVIOUR ===== */
function handleNavScroll() {
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 60);
}

/* ===== BACK TO TOP ===== */
function handleBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    btn.classList.toggle('visible', window.scrollY > 400);
}
document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== HERO PARTICLES ===== */
function initParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    const count = window.innerWidth < 768 ? 12 : 22;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('hero-particle');
        const size = Math.random() * 40 + 10;
        p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 14 + 10}s;
      animation-delay:${Math.random() * -15}s;
      opacity:${Math.random() * 0.4 + 0.05};
    `;
        container.appendChild(p);
    }
}

/* ===== SMOOTH SCROLL NAV LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        // Close mobile menu if open
        const navMenu = document.getElementById('navMenu');
        const bsCollapse = bootstrap.Collapse.getInstance(navMenu);
        if (bsCollapse) bsCollapse.hide();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

/* ===== ANIMATED COUNTERS ===== */
function initCounters() {
    const counters = document.querySelectorAll('.stat-num');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            const isDecimal = 'decimal' in el.dataset;
            const duration = 1800;
            const step = target / (duration / 16);
            let current = 0;
            const tick = setInterval(() => {
                current = Math.min(current + step, target);
                el.textContent = isDecimal
                    ? (current / 10).toFixed(1)
                    : Math.floor(current);
                if (current >= target) clearInterval(tick);
            }, 16);
            observer.unobserve(el);
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

/* ===== SCROLL REVEAL ===== */
(function initReveal() {
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => observer.observe(el));
})();

/* ===== MENU FILTER ===== */
(function initMenuFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            menuItems.forEach((item, idx) => {
                const match = filter === 'all' || item.dataset.category === filter;
                if (match) {
                    item.style.display = '';
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, idx * 40);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => { item.style.display = 'none'; }, 300);
                }
            });
        });
    });
})();

/* ===== GALLERY LIGHTBOX ===== */
(function initLightbox() {
    const items = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const imgEl = document.getElementById('lightboxImg');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    if (!lightbox || !imgEl) return;

    const srcs = Array.from(items).map(item => item.dataset.src);
    let current = 0;

    function open(idx) {
        current = idx;
        imgEl.src = srcs[current];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function close() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    function showPrev() { current = (current - 1 + srcs.length) % srcs.length; imgEl.src = srcs[current]; }
    function showNext() { current = (current + 1) % srcs.length; imgEl.src = srcs[current]; }

    items.forEach((item, idx) => item.addEventListener('click', () => open(idx)));
    closeBtn?.addEventListener('click', close);
    prevBtn?.addEventListener('click', showPrev);
    nextBtn?.addEventListener('click', showNext);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });
})();

/* ===== REVIEWS SLIDER ===== */
(function initReviewsSlider() {
    const track = document.getElementById('reviewsTrack');
    const dotsContainer = document.getElementById('sliderDots');
    const prevBtn = document.getElementById('prevReview');
    const nextBtn = document.getElementById('nextReview');
    if (!track) return;

    const cards = track.querySelectorAll('.review-card');
    const total = cards.length;
    let current = 0;
    let autoTimer;

    // Determine visible cards per viewport
    function getVisible() {
        if (window.innerWidth >= 992) return 3;
        if (window.innerWidth >= 640) return 2;
        return 1;
    }

    // Build dots
    function buildDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        const pages = total - getVisible() + 1;
        for (let i = 0; i < Math.max(pages, 1); i++) {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            dot.setAttribute('aria-label', `Review ${i + 1}`);
            if (i === current) dot.classList.add('active');
            dot.addEventListener('click', () => goTo(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        dotsContainer?.querySelectorAll('.slider-dot').forEach((d, i) => {
            d.classList.toggle('active', i === current);
        });
    }

    function getCardWidth() {
        const card = cards[0];
        const rect = card.getBoundingClientRect();
        // gap = 24px (1.5rem)
        return Math.round(rect.width) + 24;
    }

    function goTo(idx) {
        const maxIdx = Math.max(0, total - getVisible());
        current = Math.max(0, Math.min(idx, maxIdx));
        const offset = current * (getCardWidth() + 24); // 24px = gap
        track.style.transform = `translateX(-${offset}px)`;
        updateDots();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    prevBtn?.addEventListener('click', () => { clearInterval(autoTimer); prev(); startAuto(); });
    nextBtn?.addEventListener('click', () => { clearInterval(autoTimer); next(); startAuto(); });

    function startAuto() {
        autoTimer = setInterval(() => {
            const maxIdx = total - getVisible();
            goTo(current >= maxIdx ? 0 : current + 1);
        }, 5000);
    }

    window.addEventListener('resize', () => { buildDots(); goTo(0); }, { passive: true });

    // Touch/swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    });

    buildDots();
    startAuto();
})();

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
(function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + entry.target.id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.35 });

    sections.forEach(s => observer.observe(s));
})();

/* ===== LAZY IMAGE POLYFILL ===== */
if (!('loading' in HTMLImageElement.prototype)) {
    const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
    const ioLazy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                ioLazy.unobserve(img);
            }
        });
    });
    lazyImgs.forEach(img => ioLazy.observe(img));
}
