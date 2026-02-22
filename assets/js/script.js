// RudrAyur - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function () {

    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function () {
            mobileMenu.classList.toggle('hidden');
            const icon = menuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fa fa-bars';
            } else {
                icon.className = 'fa fa-times';
            }
        });
    }

    // Hero Section Animations
    function initHeroAnimations() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        // Animate floating badges on load
        setTimeout(() => {
            const floatingBadges = document.querySelectorAll('.floating-badge');
            floatingBadges.forEach((badge, index) => {
                setTimeout(() => {
                    badge.style.opacity = '1';
                    badge.style.transform = 'translateX(0)';
                }, index * 200);
            });
        }, 1000);

        // Parallax effect for hero background
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroBackground = document.querySelector('.hero-background');
            if (heroBackground) {
                heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });

        // Hero image hover effects
        const heroImageWrapper = document.querySelector('.hero-image-wrapper');
        if (heroImageWrapper) {
            heroImageWrapper.addEventListener('mouseenter', () => {
                const centerIcon = document.querySelector('.center-icon');
                const imageGlow = document.querySelector('.image-glow');
                if (centerIcon) centerIcon.style.opacity = '0';
                if (imageGlow) imageGlow.style.opacity = '0.8';
            });

            heroImageWrapper.addEventListener('mouseleave', () => {
                const centerIcon = document.querySelector('.center-icon');
                const imageGlow = document.querySelector('.image-glow');
                if (centerIcon) centerIcon.style.opacity = '1';
                if (imageGlow) imageGlow.style.opacity = '0.5';
            });
        }
    }

    // Initialize hero animations
    initHeroAnimations();

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Scroll Animation Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-animate class
    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });

    // Product Category Filter
    const categoryButtons = document.querySelectorAll('.category-btn');
    const productCards = document.querySelectorAll('.product-card');

    categoryButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.dataset.category;

            productCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                    card.classList.add('animate-fade-up');
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Add to Cart Animation
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            // Create animation element
            const animationEl = document.createElement('div');
            animationEl.innerHTML = '<i class="fas fa-check"></i> Added!';
            animationEl.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--primary-green);
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 600;
                z-index: 1000;
                animation: fadeInUp 0.3s ease;
            `;

            // Add to button
            this.style.position = 'relative';
            this.appendChild(animationEl);

            // Remove after animation
            setTimeout(() => {
                animationEl.remove();
            }, 1500);

            // Button feedback
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Added';
            this.style.background = 'var(--primary-green)';

            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 2000);
        });
    });

    // Newsletter Subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const button = this.querySelector('button');

            if (email) {
                button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
                button.style.background = 'var(--primary-green)';

                setTimeout(() => {
                    button.innerHTML = 'Subscribe';
                    button.style.background = '';
                    this.querySelector('input[type="email"]').value = '';
                }, 3000);
            }
        });
    }

    // Counter Animation
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + (element.dataset.suffix || '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + (element.dataset.suffix || '');
            }
        }, 16);
    }

    // Trigger counter animation when in view
    const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    });

    document.querySelectorAll('.counter').forEach(counter => {
        counterObserver.observe(counter);
    });

    // Product Image Hover Effect
    document.querySelectorAll('.product-card').forEach(card => {
        const img = card.querySelector('.product-image img');
        if (img) {
            card.addEventListener('mouseenter', function () {
                img.style.transform = 'scale(1.1)';
            });

            card.addEventListener('mouseleave', function () {
                img.style.transform = 'scale(1)';
            });
        }
    });

    // Sticky Header
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Loading Animation
    window.addEventListener('load', function () {
        document.querySelectorAll('.loading').forEach(element => {
            element.classList.add('loaded');
        });
    });

    // Search Functionality (if needed)
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const searchTerm = this.value.toLowerCase();
            const products = document.querySelectorAll('.product-card');

            products.forEach(product => {
                const title = product.querySelector('.product-title').textContent.toLowerCase();
                const category = product.querySelector('.category').textContent.toLowerCase();

                if (title.includes(searchTerm) || category.includes(searchTerm)) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
            });
        });
    }

    // Tooltip Functionality
    document.querySelectorAll('[data-tooltip]').forEach(element => {
        element.addEventListener('mouseenter', function () {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.dataset.tooltip;
            tooltip.style.cssText = `
                position: absolute;
                background: var(--dark-gray);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 1000;
                top: -40px;
                left: 50%;
                transform: translateX(-50%);
                opacity: 0;
                animation: fadeInUp 0.3s ease forwards;
            `;

            this.style.position = 'relative';
            this.appendChild(tooltip);
        });

        element.addEventListener('mouseleave', function () {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });

});

// Utility Functions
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

function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}


// Wellness Solutions Carousel
function initWellnessCarousel() {
    // Check if Swiper is loaded
    if (typeof Swiper === 'undefined') {
        console.warn('Swiper library not loaded');
        return;
    }

    const wellnessSwiper = new Swiper('.wellness-swiper', {
        slidesPerView: 'auto',
        spaceBetween: 30,
        centeredSlides: false,
        loop: true,
        grabCursor: true,
        pagination: {
            el: '.wellness-pagination',
            clickable: true,
            dynamicBullets: true,
            dynamicMainBullets: 1,
        },
        navigation: {
            nextEl: '.wellness-swiper-button-next',
            prevEl: '.wellness-swiper-button-prev',
        },
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        speed: 600,
        effect: 'slide',
        breakpoints: {
            320: {
                slidesPerView: 1,
                spaceBetween: 20,
                centeredSlides: true,
            },
            480: {
                slidesPerView: 1.5,
                spaceBetween: 20,
                centeredSlides: true,
            },
            640: {
                slidesPerView: 2,
                spaceBetween: 25,
                centeredSlides: false,
            },
            768: {
                slidesPerView: 2.5,
                spaceBetween: 25,
                centeredSlides: false,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
                centeredSlides: false,
            },
            1280: {
                slidesPerView: 4,
                spaceBetween: 30,
                centeredSlides: false,
            },
            1536: {
                slidesPerView: 4.5,
                spaceBetween: 30,
                centeredSlides: false,
            },
        },
        on: {
            init: function () {
                console.log('Wellness carousel initialized');
            },
        },
    });
}

// Initialize wellness carousel when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWellnessCarousel);
} else {
    // DOM is already ready
    initWellnessCarousel();
}


// Contact Form Functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    // Form validation and submission
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(this);
        const submitBtn = this.querySelector('.form-submit-btn');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Success state
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #4CAF50, #388E3C)';

            // Show success message
            showNotification('Thank you! Your message has been sent successfully.', 'success');

            // Reset form
            contactForm.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        }, 2000);
    });

    // Real-time validation
    const inputs = contactForm.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('blur', function () {
            validateInput(this);
        });

        input.addEventListener('input', function () {
            if (this.classList.contains('error')) {
                validateInput(this);
            }
        });
    });
}

// Input validation
function validateInput(input) {
    const value = input.value.trim();
    const type = input.type;
    const name = input.name;

    let isValid = true;
    let errorMessage = '';

    if (input.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    } else if (type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    } else if (type === 'tel' && value) {
        const phoneRegex = /^[\d\s\+\-\(\)]+$/;
        if (!phoneRegex.test(value) || value.length < 10) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }

    if (!isValid) {
        input.classList.add('error');
        input.style.borderColor = '#ef4444';
        showInputError(input, errorMessage);
    } else {
        input.classList.remove('error');
        input.style.borderColor = '';
        removeInputError(input);
    }

    return isValid;
}

// Show input error
function showInputError(input, message) {
    removeInputError(input);

    const errorDiv = document.createElement('div');
    errorDiv.className = 'input-error-message';
    errorDiv.style.cssText = `
        color: #ef4444;
        font-size: 0.75rem;
        margin-top: 0.25rem;
        animation: fade-in 0.3s ease;
    `;
    errorDiv.textContent = message;

    input.parentElement.appendChild(errorDiv);
}

// Remove input error
function removeInputError(input) {
    const errorDiv = input.parentElement.querySelector('.input-error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #4CAF50, #388E3C)' : 'linear-gradient(135deg, #3B6BA5, #2E5C8A)'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slide-in-right 0.3s ease;
        max-width: 400px;
    `;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.75rem;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}" style="font-size: 1.5rem;"></i>
            <span>${message}</span>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fade-out 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Language toggle
function initLanguageToggle() {
    const langButtons = document.querySelectorAll('.contact-lang-btn');

    langButtons.forEach(button => {
        button.addEventListener('click', function () {
            langButtons.forEach(btn => btn.classList.remove('contact-lang-active'));
            this.classList.add('contact-lang-active');

            const lang = this.dataset.lang;
            // Here you would implement actual language switching
            console.log('Language switched to:', lang);
        });
    });
}

// Initialize contact page features
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
        initContactForm();
        initLanguageToggle();
    });
} else {
    initContactForm();
    initLanguageToggle();
}

// Add fade-out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fade-out {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(20px);
        }
    }
`;
document.head.appendChild(style);


// Navigation Active State Management
function updateNavActiveState() {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.nav-link-mobile');

    // Remove active class from all links
    navLinks.forEach(link => link.classList.remove('active'));
    mobileNavLinks.forEach(link => link.classList.remove('active'));

    // Add active class to current page link
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href) {
            const linkPath = href.replace('./', '');
            const pageName = currentPage.split('/').pop() || 'index.html';

            if (linkPath.includes(pageName) || (pageName === '' && linkPath.includes('index.html'))) {
                link.classList.add('active');
            }
        }
    });

    mobileNavLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href) {
            const linkPath = href.replace('./', '');
            const pageName = currentPage.split('/').pop() || 'index.html';

            if (linkPath.includes(pageName) || (pageName === '' && linkPath.includes('index.html'))) {
                link.classList.add('active');
            }
        }
    });
}

// Initialize navigation on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateNavActiveState);
} else {
    updateNavActiveState();
}

