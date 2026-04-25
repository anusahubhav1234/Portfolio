/* ========================================
   ANUBHAV SAHU — PORTFOLIO SCRIPTS
   Interactions, Animations, Effects
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initStickers();
    initCursorGlow();
    initNavigation();
    initTypewriter();
    initScrollAnimations();
    initActiveSection();
    initCounterAnimation();
});

/* ========================================
   THEME STICKERS BACKGROUND
   ======================================== */
function initStickers() {
    const container = document.getElementById('stickerContainer');
    if (!container) return;

    // Tech/AI themed icons for the stickers
    const icons = [
        'fab fa-html5', 'fab fa-css3-alt', 'fab fa-js', 'fab fa-python',
        'fab fa-react', 'fab fa-node-js', 'fas fa-brain', 'fas fa-database', 
        'fas fa-robot', 'fas fa-code', 'fas fa-laptop-code', 'fas fa-chart-line', 
        'fas fa-microchip', 'fas fa-network-wired', 'fab fa-github', 'fas fa-chart-pie'
    ];

    const colors = [
        '#60a5fa', // blue
        '#a78bfa', // purple
        '#f472b6', // pink
        '#34d399', // green
        '#fbbf24', // yellow
        '#fb923c'  // orange
    ];

    // Determine number of stickers based on screen size
    const screenArea = window.innerWidth * window.innerHeight;
    const numStickers = Math.min(Math.floor(screenArea / 40000), 25);

    for (let i = 0; i < numStickers; i++) {
        const sticker = document.createElement('div');
        sticker.className = 'bg-sticker';
        
        const icon = document.createElement('i');
        icon.className = icons[Math.floor(Math.random() * icons.length)];
        sticker.appendChild(icon);
        container.appendChild(sticker);

        // Randomize properties
        const size = Math.random() * 35 + 35; // 35px to 70px
        const posX = Math.random() * 95; // 0 to 95vw (keep somewhat contained)
        const posY = Math.random() * 95; // 0 to 95vh
        const duration = Math.random() * 15 + 20; // 20s to 35s
        const delay = Math.random() * -30; // negative delay to start immediately at random animation states
        const rotationDirection = Math.random() > 0.5 ? 1 : -1;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const maxOpacity = Math.random() * 0.15 + 0.05; // 0.05 to 0.20

        // Apply styles
        sticker.style.width = `${size}px`;
        sticker.style.height = `${size}px`;
        sticker.style.left = `${posX}vw`;
        sticker.style.top = `${posY}vh`;
        sticker.style.color = color;
        
        // CSS Variables for animation
        const tx = (Math.random() - 0.5) * 300; // -150px to 150px
        const ty = (Math.random() - 0.5) * 300; // -150px to 150px
        const r = rotationDirection * (Math.random() * 180 + 90); // 90deg to 270deg
        
        sticker.style.setProperty('--tx', `${tx}px`);
        sticker.style.setProperty('--ty', `${ty}px`);
        sticker.style.setProperty('--r', `${r}deg`);
        sticker.style.setProperty('--duration', `${duration}s`);
        sticker.style.setProperty('--max-opacity', maxOpacity);
        sticker.style.animationDelay = `${delay}s`;
    }
}

/* ========================================
   CURSOR GLOW EFFECT
   ======================================== */
function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow || window.innerWidth < 768) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateGlow() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';
        requestAnimationFrame(updateGlow);
    }

    updateGlow();
}

/* ========================================
   NAVIGATION
   ======================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        navbar.classList.toggle('scrolled', currentScroll > 50);
        lastScroll = currentScroll;
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') &&
            !navMenu.contains(e.target) &&
            !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* ========================================
   TYPEWRITER EFFECT
   ======================================== */
function initTypewriter() {
    const element = document.getElementById('typewriter');
    if (!element) return;

    const roles = [
        'Web Developer',
        'AI Enthusiast',
        'Data Analytics Learner',
        'UI/UX Designer',
        'Problem Solver'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
        const currentRole = roles[roleIndex];

        if (!isDeleting) {
            element.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentRole.length) {
                isDeleting = true;
                typingSpeed = 2000; // Pause before deleting
            } else {
                typingSpeed = 80 + Math.random() * 40;
            }
        } else {
            element.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 400; // Pause before typing new word
            } else {
                typingSpeed = 40;
            }
        }

        setTimeout(type, typingSpeed);
    }

    // Start after a short delay
    setTimeout(type, 1000);
}

/* ========================================
   SCROLL ANIMATIONS (Intersection Observer)
   ======================================== */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

/* ========================================
   ACTIVE SECTION HIGHLIGHT
   ======================================== */
function initActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.dataset.section === sectionId);
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72}px 0px -40% 0px`
    });

    sections.forEach(section => observer.observe(section));
}

/* ========================================
   COUNTER ANIMATION
   ======================================== */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.dataset.count);
                animateCounter(target, count);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const duration = 1500;
    const stepTime = duration / target;

    const timer = setInterval(() => {
        current++;
        element.textContent = current;
        if (current >= target) {
            clearInterval(timer);
        }
    }, stepTime);
}

/* ========================================
   CAROUSEL FUNCTIONALITY
   ======================================== */
window.moveCarousel = function(carouselId, direction) {
    const carousel = document.getElementById(carouselId);
    if (!carousel) return;
    
    // Auto-pause simple implementation bounds check if desired, but here we do infinite loop
    const images = carousel.querySelectorAll('.carousel-img');
    const indicators = carousel.querySelectorAll('.indicator');
    if (images.length === 0) return;
    
    let activeIndex = 0;
    images.forEach((img, index) => {
        if (img.classList.contains('active')) {
            activeIndex = index;
            img.classList.remove('active');
            if (indicators[index]) indicators[index].classList.remove('active');
        }
    });
    
    activeIndex = (activeIndex + direction + images.length) % images.length;
    
    images[activeIndex].classList.add('active');
    if (indicators[activeIndex]) indicators[activeIndex].classList.add('active');
};

window.setCarousel = function(carouselId, index) {
    const carousel = document.getElementById(carouselId);
    if (!carousel) return;
    
    const images = carousel.querySelectorAll('.carousel-img');
    const indicators = carousel.querySelectorAll('.indicator');
    if (images.length === 0 || !images[index]) return;
    
    images.forEach((img, i) => {
        img.classList.remove('active');
        if (indicators[i]) indicators[i].classList.remove('active');
    });
    
    images[index].classList.add('active');
    if (indicators[index]) indicators[index].classList.add('active');
};
