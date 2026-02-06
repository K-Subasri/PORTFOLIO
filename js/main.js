// ===== NAVIGATION TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when clicking nav link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== DARK MODE TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);

// Update icon based on current theme
function updateThemeIcon() {
    const icon = themeToggle?.querySelector('i');
    if (icon) {
        if (htmlElement.getAttribute('data-theme') === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

updateThemeIcon();

// Theme toggle functionality
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon();
        
        // Add animation to the toggle
        themeToggle.style.transform = 'rotate(360deg) scale(1.2)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 300);
    });
}

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
});

// ===== TYPING ANIMATION =====
const typingText = document.querySelector('.typing-text');
if (typingText) {
    const phrases = [
        'Full Stack Developer',
        'Problem Solver',
        'Creative Thinker'
    ];
    let phraseIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeText() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, letterIndex - 1);
            letterIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentPhrase.substring(0, letterIndex + 1);
            letterIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && letterIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
        } else if (isDeleting && letterIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }

        setTimeout(typeText, typingSpeed);
    }

    // Start typing animation
    setTimeout(typeText, 1000);
}

// ===== SMOOTH SCROLL =====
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

// ===== SCROLL REVEAL ANIMATION (EXCLUDE SKILLS) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all elements with scroll-reveal class, but exclude skills sections
document.querySelectorAll('.scroll-reveal').forEach(element => {
    // Don't apply scroll reveal to these sections - they should always be visible
    if (!element.closest('.skills-section') && 
        !element.closest('.tech-icons-section') &&
        !element.closest('.soft-skills-section') &&
        !element.closest('.experience-section') &&
        !element.closest('.services-section') &&
        !element.classList.contains('skill-category') &&
        !element.classList.contains('soft-skill-card') &&
        !element.classList.contains('tech-icon') &&
        !element.classList.contains('timeline-item') &&
        !element.classList.contains('service-card') &&
        !element.classList.contains('skills-container')) {
        observer.observe(element);
    }
});

// ===== SKILL BARS (KEEP VISIBLE) =====
// Set the target widths immediately so the bars don't collapse or flash away after refresh.
document.querySelectorAll('.skill-progress').forEach(bar => {
    const width = bar.style.width || bar.getAttribute('data-width') || '0';
    bar.style.width = width;
});

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ===== SCROLL TO TOP BUTTON =====
const createScrollTopButton = () => {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-top-btn';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
        z-index: 999;
    `;
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            button.style.display = 'flex';
        } else {
            button.style.display = 'none';
        }
    });
    
    document.body.appendChild(button);
};

// Create scroll to top button
createScrollTopButton();

// ===== LAZY LOADING IMAGES =====
const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
};

// Initialize lazy loading
lazyLoadImages();

// ===== FORM VALIDATION =====
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

// ===== FLOATING PARTICLES EFFECT =====
const createFloatingParticles = () => {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(99, 102, 241, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    document.body.appendChild(particlesContainer);
    
    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0% {
                transform: translateY(0) translateX(0) scale(1);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
};

createFloatingParticles();

// ===== MOUSE MOVE PARALLAX EFFECT =====
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX / window.innerWidth - 0.5) * 20;
    const moveY = (e.clientY / window.innerHeight - 0.5) * 20;
    
    document.querySelectorAll('.hero-image, .about-image').forEach(element => {
        element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        element.style.transition = 'transform 0.5s ease-out';
    });
});

// ===== CONSOLE MESSAGE =====
console.log('%c👋 Welcome to my Portfolio! ', 'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 20px; padding: 10px; border-radius: 8px; font-weight: bold;');
console.log('%cInterested in the code? Check out the GitHub repo!', 'color: #6366f1; font-size: 14px;');

// ===== PRELOADER (Optional) =====
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});

// ===== ACTIVE PAGE HIGHLIGHT =====
const setActivePage = () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop();
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
};

setActivePage();

// ===== CURSOR TRAIL EFFECT (Optional, can be removed if not desired) =====
const createCursorTrail = () => {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // This is optional and can be commented out if you don't want the effect
};

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    parallaxElements.forEach(element => {
        const speed = element.dataset.parallax || 0.5;
        const yPos = -(window.scrollY * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// ===== MAGNETIC BUTTONS EFFECT =====
const addMagneticEffect = () => {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0)';
        });
    });
};

// ===== TILT EFFECT FOR CARDS =====
const addTiltEffect = () => {
    document.querySelectorAll('.project-card, .service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
};

// ===== INITIALIZE ANIMATIONS =====
const initAnimations = () => {
    // Add scroll-reveal class to elements that should animate on scroll
    const animateElements = document.querySelectorAll(
        '.project-card, .service-card, .skill-category, .soft-skill-card, .timeline-item'
    );
    
    animateElements.forEach((element, index) => {
        element.classList.add('scroll-reveal');
        element.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // Initialize magnetic and tilt effects
    setTimeout(() => {
        addMagneticEffect();
        addTiltEffect();
    }, 1000);
};

// ===== PROJECTS CAROUSEL =====
function initProjectsCarousel() {
    const track = document.getElementById('carouselTrack');
    const items = document.querySelectorAll('.carousel-item');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    
    if (!track || items.length === 0) return;
    
    let currentIndex = 0;
    let autoRotateInterval;
    let visibleItems = 3; // Default to 3 items
    let itemsPerSlide = 1; // How many items to scroll by
    
    // Determine visible items based on screen size
    function updateVisibleItems() {
        if (window.innerWidth < 768) {
            visibleItems = 1;
            itemsPerSlide = 1;
        } else if (window.innerWidth < 1200) {
            visibleItems = 2;
            itemsPerSlide = 1;
        } else {
            visibleItems = 3;
            itemsPerSlide = 1;
        }
    }
    
    updateVisibleItems();
    window.addEventListener('resize', updateVisibleItems);
    
    // Create indicators based on number of slides
    function createIndicators() {
        indicatorsContainer.innerHTML = '';
        const numSlides = Math.ceil((items.length - visibleItems) / itemsPerSlide) + 1;
        
        for (let i = 0; i < numSlides; i++) {
            const indicator = document.createElement('button');
            indicator.className = `carousel-indicator ${i === 0 ? 'active' : ''}`;
            indicator.setAttribute('data-index', i);
            indicator.addEventListener('click', () => goToSlide(i));
            indicatorsContainer.appendChild(indicator);
        }
    }
    
    createIndicators();
    
    function updateCarousel() {
        // Calculate the offset - shift the track by current index
        const offset = -(currentIndex * (100 / visibleItems));
        track.style.transform = `translateX(${offset}%)`;
        
        // Update indicators
        document.querySelectorAll('.carousel-indicator').forEach((indicator, index) => {
            indicator.classList.toggle('active', index === Math.floor(currentIndex / itemsPerSlide));
        });
    }
    
    function goToSlide(index) {
        const maxIndex = Math.max(0, items.length - visibleItems);
        currentIndex = Math.min(Math.max(index * itemsPerSlide, 0), maxIndex);
        updateCarousel();
        resetAutoRotate();
    }
    
    function nextSlide() {
        const maxIndex = Math.max(0, items.length - visibleItems);
        if (currentIndex < maxIndex) {
            currentIndex = Math.min(currentIndex + itemsPerSlide, maxIndex);
        } else {
            currentIndex = 0;
        }
        updateCarousel();
        resetAutoRotate();
    }
    
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex = Math.max(currentIndex - itemsPerSlide, 0);
        } else {
            currentIndex = Math.max(0, items.length - visibleItems);
        }
        updateCarousel();
        resetAutoRotate();
    }
    
    function startAutoRotate() {
        autoRotateInterval = setInterval(nextSlide, 5000); // Auto-rotate every 5 seconds
    }
    
    function resetAutoRotate() {
        clearInterval(autoRotateInterval);
        startAutoRotate();
    }
    
    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Pause on hover, resume on mouse leave
    track.parentElement.addEventListener('mouseenter', () => clearInterval(autoRotateInterval));
    track.parentElement.addEventListener('mouseleave', startAutoRotate);
    
    // Initial update
    updateCarousel();
    startAutoRotate();
}

// ===== PROJECTS DISPLAY - PERMANENT GRID =====
// All projects displayed permanently via CSS grid
// No carousel or auto-rotation functionality

// Initialize on page load
document.addEventListener('DOMContentLoaded', initAnimations);
