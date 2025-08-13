// ===== VIBRANT THEME JAVASCRIPT =====
// Enhanced interactions and animations for the vibrant theme

// ===== MOBILE MENU TOGGLE =====
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Show menu with enhanced animations
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
        
        // Enhanced hamburger animation
        const toggleInner = navToggle.querySelector('.nav__toggle-inner');
        toggleInner.style.transform = 'rotate(45deg)';
        toggleInner.style.background = 'var(--gradient-primary)';
        
        // Animate menu items with stagger
        const menuItems = navMenu.querySelectorAll('.nav__link');
        menuItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.transition = 'all 0.3s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    });
}

// Hide menu with animations
if (navClose) {
    navClose.addEventListener('click', () => {
        closeMenu();
    });
}

function closeMenu() {
    navMenu.classList.remove('show-menu');
    document.body.style.overflow = 'auto';
    
    // Reset hamburger animation
    const toggleInner = navToggle.querySelector('.nav__toggle-inner');
    toggleInner.style.transform = 'none';
    toggleInner.style.background = '';
}

// Close menu when clicking on nav links
const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMenu();
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('show-menu') && 
        !navMenu.contains(e.target) && 
        !navToggle.contains(e.target)) {
        closeMenu();
    }
});

// ===== ENHANCED SMOOTH SCROLLING =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const sectionTop = section.offsetTop - headerHeight;
        
        // Add scroll animation with easing
        const startPosition = window.pageYOffset;
        const distance = sectionTop - startPosition;
        const duration = 1000;
        let start = null;
        
        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }
        
        function easeInOutCubic(t, b, c, d) {
            t /= d/2;
            if (t < 1) return c/2*t*t*t + b;
            t -= 2;
            return c/2*(t*t*t + 2) + b;
        }
        
        requestAnimationFrame(animation);
    }
}

// Add smooth scrolling to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        if (targetId) {
            scrollToSection(targetId);
        }
    });
});

// ===== ENHANCED HEADER EFFECTS =====
const header = document.getElementById('header');
let lastScrollY = window.scrollY;
let ticking = false;

function updateHeader() {
    const currentScrollY = window.scrollY;
    
    // Enhanced header styling based on scroll
    if (currentScrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        header.style.borderBottom = '1px solid rgba(99, 102, 241, 0.2)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.9)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.boxShadow = 'none';
        header.style.borderBottom = '1px solid var(--border-color)';
    }
    
    // Hide/show header with enhanced animation
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
        header.style.transform = 'translateY(-100%)';
        header.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    } else {
        header.style.transform = 'translateY(0)';
        header.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    }
    
    lastScrollY = currentScrollY;
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
    }
});

// ===== ENHANCED INTERSECTION OBSERVER =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            
            // Enhanced staggered animations
            if (entry.target.classList.contains('solution-card') || 
                entry.target.classList.contains('plan-card') ||
                entry.target.classList.contains('feature-highlight')) {
                const siblings = Array.from(entry.target.parentElement.children);
                const index = siblings.indexOf(entry.target);
                
                entry.target.style.animationDelay = `${index * 0.15}s`;
                entry.target.style.animation = 'slideInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards';
            }
            
            // Special animations for hero elements
            if (entry.target.classList.contains('hero__stat')) {
                const siblings = Array.from(entry.target.parentElement.children);
                const index = siblings.indexOf(entry.target);
                
                entry.target.style.animationDelay = `${index * 0.2}s`;
                entry.target.style.animation = 'bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards';
            }
        }
    });
}, observerOptions);

// ===== ENHANCED COUNTER ANIMATION =====
function animateCounter(element, target, duration = 2500, suffix = '', prefix = '') {
    let start = 0;
    const increment = target / (duration / 16);
    const isDecimal = target % 1 !== 0;
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            const value = isDecimal ? start.toFixed(1) : Math.floor(start);
            element.textContent = prefix + value.toLocaleString() + suffix;
            requestAnimationFrame(updateCounter);
        } else {
            const finalValue = isDecimal ? target.toFixed(1) : target;
            element.textContent = prefix + finalValue.toLocaleString() + suffix;
        }
    }
    
    updateCounter();
}

// Enhanced counter observer with more dynamic animations
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const text = counter.textContent;
            
            // Add pulsing effect during counting
            counter.style.animation = 'pulse-counter 0.5s ease-in-out infinite';
            
            // Extract number and animate based on content
            if (text.includes('15K+')) {
                animateCounter(counter, 15000, 2500, '+');
            } else if (text.includes('50K+')) {
                animateCounter(counter, 50000, 3000, '+');
            } else if (text.includes('R$ 2M+')) {
                animateCounter(counter, 2000000, 3500, '+', 'R$ ');
            } else if (text.includes('99.9%')) {
                animateCounter(counter, 99.9, 2000, '%');
            } else if (text.includes('100%')) {
                animateCounter(counter, 100, 1500, '%');
            } else if (text.includes('< 1s')) {
                counter.textContent = '< 1s';
            }
            
            // Remove pulsing after animation
            setTimeout(() => {
                counter.style.animation = '';
            }, 3000);
            
            counterObserver.unobserve(counter);
        }
    });
});

// ===== ENHANCED FORM HANDLING =====
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm(this)) {
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            
            // Enhanced loading animation
            submitButton.innerHTML = `
                <div class="loading-spinner"></div>
                Enviando...
            `;
            submitButton.disabled = true;
            submitButton.style.background = 'var(--gradient-secondary)';
            
            // Add CSS for spinner
            if (!document.querySelector('#spinner-styles')) {
                const spinnerStyles = document.createElement('style');
                spinnerStyles.id = 'spinner-styles';
                spinnerStyles.textContent = `
                    .loading-spinner {
                        width: 16px;
                        height: 16px;
                        border: 2px solid rgba(255, 255, 255, 0.3);
                        border-top: 2px solid white;
                        border-radius: 50%;
                        animation: spin 1s linear infinite;
                    }
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `;
                document.head.appendChild(spinnerStyles);
            }
            
            setTimeout(() => {
                submitButton.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 16px; height: 16px;">
                        <polyline points="20,6 9,17 4,12"/>
                    </svg>
                    Mensagem Enviada!
                `;
                submitButton.style.background = 'var(--gradient-secondary)';
                
                // Add success animation
                submitButton.style.animation = 'success-bounce 0.5s ease-out';
                
                setTimeout(() => {
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                    submitButton.style.background = '';
                    submitButton.style.animation = '';
                    this.reset();
                }, 3000);
            }, 2500);
        }
    });
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        const value = input.value.trim();
        const errorElement = input.parentNode.querySelector('.error-message');
        
        // Remove previous error styling
        input.classList.remove('error');
        if (errorElement) {
            errorElement.remove();
        }
        
        // Enhanced validation
        if (!value) {
            showError(input, 'Este campo é obrigatório');
            isValid = false;
        } else if (input.type === 'email' && !isValidEmail(value)) {
            showError(input, 'Por favor, insira um email válido');
            isValid = false;
        } else if (input.type === 'tel' && !isValidPhone(value)) {
            showError(input, 'Por favor, insira um telefone válido');
            isValid = false;
        }
    });
    
    return isValid;
}

function showError(input, message) {
    input.classList.add('error');
    input.style.borderColor = 'var(--error-color)';
    input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: var(--error-color);
        font-size: var(--font-size-sm);
        margin-top: var(--spacing-xs);
        display: block;
        animation: slideInDown 0.3s ease-out;
    `;
    
    input.parentNode.appendChild(errorElement);
    
    // Enhanced error removal
    input.addEventListener('input', function() {
        this.classList.remove('error');
        this.style.borderColor = '';
        this.style.boxShadow = '';
        const error = this.parentNode.querySelector('.error-message');
        if (error) {
            error.style.animation = 'slideOutUp 0.3s ease-out';
            setTimeout(() => error.remove(), 300);
        }
    }, { once: true });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// ===== ENHANCED PARALLAX EFFECTS =====
let parallaxElements = [];

function initParallax() {
    parallaxElements = [
        { element: document.querySelector('.hero__dashboard'), speed: 0.5 },
        { element: document.querySelectorAll('.floating-card'), speed: 0.3 },
        { element: document.querySelectorAll('.bg-shape'), speed: 0.2 }
    ];
}

function updateParallax() {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(({ element, speed }) => {
        if (element) {
            if (element.length) {
                // Multiple elements
                element.forEach((el, index) => {
                    const yPos = -(scrolled * (speed + index * 0.1));
                    el.style.transform = `translateY(${yPos}px)`;
                });
            } else {
                // Single element
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            }
        }
    });
}

// ===== ENHANCED BUTTON INTERACTIONS =====
function enhanceButtons() {
    const buttons = document.querySelectorAll('.btn, .nav__cta, .contact__action, .plan-card__cta');
    
    buttons.forEach(button => {
        // Add ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                z-index: 1;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
        
        // Enhanced hover effects
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ===== ENHANCED CARD INTERACTIONS =====
function enhanceCards() {
    const cards = document.querySelectorAll('.solution-card, .plan-card, .contact__card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) rotateX(5deg)';
            this.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0)';
            this.style.boxShadow = '';
        });
        
        // Add tilt effect based on mouse position
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `translateY(-12px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    });
}

// ===== ENHANCED LOADING ANIMATIONS =====
function initLoadingAnimations() {
    // Add loading states to elements
    const animatedElements = document.querySelectorAll(
        '.solution-card, .plan-card, .feature-highlight, .hero__stat, .contact__item'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('loading');
        observer.observe(el);
    });
    
    // Observe counters
    document.querySelectorAll('.hero__stat-number, .floating-card__value').forEach(counter => {
        counterObserver.observe(counter);
    });
}

// ===== ENHANCED SCROLL ANIMATIONS =====
function addScrollAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(40px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes bounceIn {
            0% {
                opacity: 0;
                transform: scale(0.3) translateY(40px);
            }
            50% {
                opacity: 1;
                transform: scale(1.05) translateY(-10px);
            }
            70% {
                transform: scale(0.9) translateY(0);
            }
            100% {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
        
        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideOutUp {
            from {
                opacity: 1;
                transform: translateY(0);
            }
            to {
                opacity: 0;
                transform: translateY(-20px);
            }
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes pulse-counter {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
            }
        }
        
        @keyframes success-bounce {
            0%, 20%, 60%, 100% {
                transform: translateY(0);
            }
            40% {
                transform: translateY(-10px);
            }
            80% {
                transform: translateY(-5px);
            }
        }
        
        .loading {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .loaded .loading,
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// ===== ENHANCED PERFORMANCE OPTIMIZATIONS =====
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== ENHANCED ACCESSIBILITY =====
function enhanceAccessibility() {
    // Keyboard navigation for mobile menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
            closeMenu();
            navToggle.focus();
        }
    });
    
    // Focus management
    navToggle?.addEventListener('click', () => {
        setTimeout(() => {
            const firstLink = navMenu.querySelector('.nav__link');
            firstLink?.focus();
        }, 100);
    });
    
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Pular para o conteúdo principal';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--gradient-primary);
        color: var(--white-color);
        padding: 8px 16px;
        text-decoration: none;
        border-radius: 8px;
        z-index: 1000;
        transition: top 0.3s ease;
        font-weight: 600;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Enhanced focus indicators
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    focusableElements.forEach(el => {
        el.addEventListener('focus', function() {
            this.style.outline = '3px solid rgba(99, 102, 241, 0.5)';
            this.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
}

// ===== ENHANCED ANALYTICS TRACKING =====
function trackEvent(eventName, eventData = {}) {
    
    // Enhanced event data
    const enhancedData = {
        ...eventData,
        timestamp: new Date().toISOString(),
        page_title: document.title,
        user_agent: navigator.userAgent,
        screen_resolution: `${screen.width}x${screen.height}`,
        viewport_size: `${window.innerWidth}x${window.innerHeight}`
    };
    
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, enhancedData);
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, enhancedData);
    }
}

// Enhanced event tracking
function initEventTracking() {
    // Track enhanced button clicks
    document.querySelectorAll('.btn, .nav__cta, .contact__action, .plan-card__cta').forEach(button => {
        button.addEventListener('click', (e) => {
            const buttonText = e.target.textContent.trim();
            const section = e.target.closest('section');
            trackEvent('enhanced_button_click', {
                button_text: buttonText,
                section_id: section?.id || 'unknown',
                button_type: e.target.className,
                click_position: {
                    x: e.clientX,
                    y: e.clientY
                }
            });
        });
    });
    
    // Track scroll depth with more granular tracking
    let maxScrollDepth = 0;
    const scrollMilestones = [10, 25, 50, 75, 90, 100];
    const trackedMilestones = new Set();
    
    window.addEventListener('scroll', throttle(() => {
        const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        
        if (scrollDepth > maxScrollDepth) {
            maxScrollDepth = scrollDepth;
            
            scrollMilestones.forEach(milestone => {
                if (scrollDepth >= milestone && !trackedMilestones.has(milestone)) {
                    trackedMilestones.add(milestone);
                    trackEvent('enhanced_scroll_depth', {
                        depth: milestone,
                        time_to_depth: Date.now() - pageLoadTime
                    });
                }
            });
        }
    }, 1000));
    
    // Track time on page
    let pageLoadTime = Date.now();
    let timeOnPageTracked = false;
    
    setTimeout(() => {
        if (!timeOnPageTracked) {
            trackEvent('time_on_page', {
                duration: 30000,
                engagement_level: 'medium'
            });
            timeOnPageTracked = true;
        }
    }, 30000);
    
    // Track page visibility
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            trackEvent('page_hidden', {
                time_visible: Date.now() - pageLoadTime
            });
        } else {
            pageLoadTime = Date.now();
            trackEvent('page_visible');
        }
    });
}

// ===== ENHANCED ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Enhanced JavaScript error:', e.error);
    
    trackEvent('javascript_error', {
        error_message: e.error?.message || 'Unknown error',
        error_stack: e.error?.stack || 'No stack trace',
        error_filename: e.filename || 'Unknown file',
        error_line: e.lineno || 'Unknown line',
        error_column: e.colno || 'Unknown column'
    });
});


    
    // Initialize all enhanced features
    initParallax();
    addScrollAnimations();
    enhanceButtons();
    enhanceCards();
    initLoadingAnimations();
    enhanceAccessibility();
    initEventTracking();
    
    // Add enhanced loading class to hero elements
    const heroElements = document.querySelectorAll('.hero__badge, .hero__title, .hero__description, .hero__actions, .hero__stats');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Enhanced preload for critical resources
    const criticalImages = [
        // Add any critical image URLs here
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
    
    // Initialize enhanced parallax on scroll
    window.addEventListener('scroll', throttle(updateParallax, 16));
    
    // Add enhanced resize handler
    window.addEventListener('resize', debounce(() => {
        // Recalculate parallax elements
        initParallax();
        
        // Track viewport changes
        trackEvent('viewport_resize', {
            new_size: `${window.innerWidth}x${window.innerHeight}`
        });
    }, 250));
;

// ===== ENHANCED LOADING COMPLETION =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Enhanced performance monitoring
    if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0];
        const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
        const domContentLoadedTime = perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart;
        
        trackEvent('enhanced_page_performance', {
            load_time: loadTime,
            dom_content_loaded_time: domContentLoadedTime,
            total_page_size: perfData.transferSize || 0,
            dns_lookup_time: perfData.domainLookupEnd - perfData.domainLookupStart,
            connection_time: perfData.connectEnd - perfData.connectStart
        });
    }

});

// ===== SERVICE WORKER REGISTRATION =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Enhanced SW registered: ', registration);
                trackEvent('service_worker_registered');
            })
            .catch(registrationError => {
                console.log('Enhanced SW registration failed: ', registrationError);
                trackEvent('service_worker_failed', {
                    error: registrationError.message
                });
            });
    });
}

// ===== ENHANCED THEME DETECTION =====
if (window.matchMedia) {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    // Track user preferences
    trackEvent('user_preferences', {
        prefers_dark_mode: darkModeQuery.matches,
        prefers_reduced_motion: reducedMotionQuery.matches,
        color_gamut: window.matchMedia('(color-gamut: p3)').matches ? 'p3' : 'srgb'
    });
    
    // Respect reduced motion preference
    if (reducedMotionQuery.matches) {
        document.documentElement.style.setProperty('--transition-fast', '0.01ms');
        document.documentElement.style.setProperty('--transition-normal', '0.01ms');
        document.documentElement.style.setProperty('--transition-slow', '0.01ms');
        console.log('Reduced motion mode activated');
    }
}

// ===== ENHANCED INTERSECTION OBSERVER POLYFILL FALLBACK =====
if (!('IntersectionObserver' in window)) {
    console.warn('IntersectionObserver not supported, loading polyfill...');
    
    // Fallback for older browsers
    const elements = document.querySelectorAll('.loading');
    elements.forEach(el => {
        el.classList.add('loaded');
    });
    
    // Simple fallback for counter animations
    document.querySelectorAll('.hero__stat-number, .floating-card__value').forEach(counter => {
        const text = counter.textContent;
        if (text.includes('K+') || text.includes('M+') || text.includes('%')) {
            // Keep original values for unsupported browsers
        }
    });
}

// ===== ENHANCED EXPORT FOR TESTING =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        scrollToSection,
        animateCounter,
        validateForm,
        isValidEmail,
        isValidPhone,
        trackEvent
    };
}

