/* ========================================
   BINGLE - MODERN APP JS
   ======================================== */

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initMobileMenu();
    initCounterAnimation();
    initTestimonialSlider();
    initCarousel();
    initPricingToggle();
    initBackToTop();
    initSmoothScroll();
    initFormSubmit();
});

/* ========== NAVBAR ========== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ========== MOBILE MENU ========== */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    document.addEventListener('click', function(event) {
        if (!navMenu.contains(event.target) && !hamburger.contains(event.target)) {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });
}

/* ========== COUNTER ANIMATION ========== */
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-count]');
    let hasAnimated = false;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (counters.length > 0) {
        observer.observe(counters[0]);
    }

    function animateCounters() {
        counters.forEach(element => {
            const target = parseInt(element.getAttribute('data-count'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    if (element.getAttribute('data-count') === '49') {
                        element.textContent = '4.9';
                    } else {
                        element.textContent = formatNumber(target);
                    }
                    clearInterval(timer);
                } else {
                    element.textContent = formatNumber(Math.floor(current));
                }
            }, 16);
        });
    }
}

/* ========== TESTIMONIAL SLIDER ========== */
function initTestimonialSlider() {
    const slider = document.querySelector('.testimonials-slider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (!slider) return;

    let currentPosition = 0;
    const cards = slider.querySelectorAll('.testimonial-card');
    const cardWidth = cards[0].offsetWidth + 32;
    const visibleCards = getVisibleCards();

    function getVisibleCards() {
        const screenWidth = window.innerWidth;
        if (screenWidth >= 1024) return 4;
        if (screenWidth >= 768) return 2;
        return 1;
    }

    function updateSlider() {
        const maxScroll = Math.max(0, (cards.length - visibleCards) * cardWidth);
        currentPosition = Math.min(currentPosition, maxScroll);
        slider.style.transform = `translateX(-${currentPosition}px)`;
    }

    prevBtn.addEventListener('click', () => {
        currentPosition = Math.max(0, currentPosition - cardWidth);
        updateSlider();
    });

    nextBtn.addEventListener('click', () => {
        const maxScroll = (cards.length - visibleCards) * cardWidth;
        currentPosition = Math.min(currentPosition + cardWidth, maxScroll);
        updateSlider();
    });

    // Auto-scroll
    setInterval(() => {
        const maxScroll = (cards.length - visibleCards) * cardWidth;
        if (currentPosition >= maxScroll) {
            currentPosition = 0;
        } else {
            currentPosition += cardWidth;
        }
        updateSlider();
    }, 5000);
}

/* ========== CAROUSEL ========== */
function initCarousel() {
    const dots = document.querySelectorAll('.carousel-dot');
    const items = document.querySelectorAll('.screenshot-item');

    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            
            items.forEach(item => item.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            
            items[slideIndex].classList.add('active');
            this.classList.add('active');
        });
    });

    // Auto rotate
    let currentSlide = 0;
    setInterval(() => {
        currentSlide = (currentSlide + 1) % items.length;
        items.forEach(item => item.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        items[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }, 5000);
}

/* ========== PRICING TOGGLE ========== */
function initPricingToggle() {
    const toggle = document.getElementById('priceToggle');
    const monthlyLabels = document.querySelectorAll('.monthly-label');
    const yearlyLabels = document.querySelectorAll('.yearly-label');
    const monthlyPrices = document.querySelectorAll('.monthly-price');
    const yearlyPrices = document.querySelectorAll('.yearly-price');

    let isYearly = false;

    toggle.addEventListener('click', function() {
        isYearly = !isYearly;
        toggle.classList.toggle('active');

        monthlyPrices.forEach(price => {
            price.style.display = isYearly ? 'none' : 'inline';
        });

        yearlyPrices.forEach(price => {
            price.style.display = isYearly ? 'inline' : 'none';
        });
    });
}

/* ========== BACK TO TOP ========== */
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ========== SMOOTH SCROLL ========== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ========== FORM SUBMIT ========== */
function initFormSubmit() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We\'ll get back to you soon.');
            this.reset();
        });
    }

    // Download button
    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Redirecting to app store...');
        });
    });
}

/* ========== UTILITY FUNCTIONS ========== */
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/* ========== SCROLL ANIMATIONS ========== */
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });
});

console.log('✨ Bingle Modern App loaded successfully');
