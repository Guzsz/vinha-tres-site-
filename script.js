(function() {
    // ── DOM Elements ──────────────────
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const carouselTrack = document.getElementById('carouselTrack');
    const carouselPrev = document.getElementById('carouselPrev');
    const carouselNext = document.getElementById('carouselNext');
    const allNavLinks = document.querySelectorAll('.nav-links a[data-section]');
    const fadeElements = document.querySelectorAll('.fade-in');

    // ── Navbar Scroll Effect ──────────────────
    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    // ── Mobile Menu ──────────────────
    function openMobileMenu() {
        mobileMenu.classList.add('open');
        mobileOverlay.classList.add('active');
        hamburger.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close Mobile Menu
    function closeMobileMenu() {
        mobileMenu.classList.remove('open');
        mobileOverlay.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        if (mobileMenu.classList.contains('open')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    mobileOverlay.addEventListener('click', closeMobileMenu);
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
            closeMobileMenu();
        }
    });

    // ── Active Nav Link on Scroll ──────────────────
    const sections = {};
    allNavLinks.forEach(link => {
        const sectionId = link.getAttribute('data-section');
        const section = document.getElementById(sectionId);
        if (section) {
            sections[sectionId] = section;
        }
    });

    function updateActiveLink() {
        const scrollPos = window.scrollY + window.innerHeight / 3;
        let activeSection = null;

        for (const [id, section] of Object.entries(sections)) {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            if (scrollPos >= top && scrollPos < bottom) {
                activeSection = id;
                break;
            }
        }
        // If near the very bottom of the page, highlight the last section
        if (!activeSection && window.scrollY + window.innerHeight >= document.body.offsetHeight - 100) {
            activeSection = 'contato';
        }

        allNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === activeSection) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();

    // ── Testimonial Carousel ──────────────────
    function getCardWidth() {
        const card = carouselTrack.querySelector('.testimonial-card');
        if (!card) return 350;
        const cardStyle = window.getComputedStyle(card);
        const cardWidth = card.offsetWidth;
        const gap = parseInt(cardStyle.marginRight || 0) + parseInt(cardStyle.marginLeft || 0) +
            (parseFloat(window.getComputedStyle(carouselTrack).gap) || 28);
        return cardWidth + gap;
    }

    function scrollCarousel(direction) {
        const scrollAmount = getCardWidth();
        const currentScroll = carouselTrack.scrollLeft;
        const target = direction === 'next' ?
            currentScroll + scrollAmount :
            currentScroll - scrollAmount;

        carouselTrack.scrollTo({
            left: target,
            behavior: 'smooth'
        });
    }

    carouselPrev.addEventListener('click', () => scrollCarousel('prev'));
    carouselNext.addEventListener('click', () => scrollCarousel('next'));

    // Keyboard navigation for carousel
    carouselTrack.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            scrollCarousel('next');
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            scrollCarousel('prev');
        }
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    carouselTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    carouselTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 60) {
            scrollCarousel(diff > 0 ? 'next' : 'prev');
        }
    });

    // ── Scroll-triggered Fade-in Animation ──────────────────
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.12
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // ── Smooth scroll for all anchor links ──────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = parseInt(getComputedStyle(document.documentElement)
                    .getPropertyValue('--nav-height')) || 80;
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Initial check for visible elements ──────────────────
    setTimeout(() => {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('visible');
            }
        });
    }, 200);

    console.log('%c🍷 Vinha Três %c· %cVinhos, Chocolates & Cafés %c· Joinville, SC',
        'font-family:Playfair Display,serif;font-size:1.3em;color:#D4AF37;',
        '',
        'color:#4A0E17;font-weight:500;',
        'color:#6b5e5a;');
    console.log('%c✨ Experiência premium carregada com sucesso.',
        'color:#5a4d48;font-style:italic;');
})();
