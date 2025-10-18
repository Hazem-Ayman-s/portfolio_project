// Language and RTL support with localStorage
const langToggle = document.getElementById('langToggle');
const body = document.body;

// Get saved language preference or default to 'en'
const savedLang = localStorage.getItem('language') || 'en';
let currentLang = savedLang;

// Apply saved language on page load
function applyLanguage(lang) {
    if (lang === 'ar') {
        body.setAttribute('dir', 'rtl');
        body.classList.remove('font-poppins');
        body.classList.add('font-cairo');
        langToggle.innerHTML = '<span class="font-semibold text-sm">English</span>';

        // Update all text content to Arabic
        document.querySelectorAll('[data-ar]').forEach(element => {
            element.textContent = element.getAttribute('data-ar');
        });
    } else {
        body.setAttribute('dir', 'ltr');
        body.classList.remove('font-cairo');
        body.classList.add('font-poppins');
        langToggle.innerHTML = '<span class="font-semibold text-sm">العربية</span>';

        // Update all text content to English
        document.querySelectorAll('[data-en]').forEach(element => {
            element.textContent = element.getAttribute('data-en');
        });
    }
}

// Apply the saved language on page load
applyLanguage(currentLang);

function toggleLanguage() {
    if (currentLang === 'en') {
        currentLang = 'ar';
    } else {
        currentLang = 'en';
    }

    // Apply the new language
    applyLanguage(currentLang);

    // Save the language preference to localStorage
    localStorage.setItem('language', currentLang);
}

langToggle.addEventListener('click', toggleLanguage);

// Dark Mode Toggle with localStorage support
const darkModeToggle = document.getElementById('darkModeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to 'light'
const savedTheme = localStorage.getItem('theme') || 'light';
let currentTheme = savedTheme;

// Apply the saved theme on page load
if (currentTheme === 'dark') {
    html.classList.add('dark');
}

// Toggle dark mode and save preference
darkModeToggle.addEventListener('click', () => {
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        currentTheme = 'light';
    } else {
        html.classList.add('dark');
        currentTheme = 'dark';
    }

    // Save the current theme preference to localStorage
    localStorage.setItem('theme', currentTheme);
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking on links
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.remove('opacity-0', 'invisible');
    } else {
        backToTopBtn.classList.add('opacity-0', 'invisible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scrolling for navigation links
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

// Animate on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Contact Form
const contactForm = document.getElementById('contactForm');
const submitText = document.getElementById('submitText');
const submitIcon = document.getElementById('submitIcon');
const loadingSpinner = document.getElementById('loadingSpinner');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Show loading state
    submitText.textContent = 'Sending...';
    submitIcon.classList.add('hidden');
    loadingSpinner.classList.remove('hidden');

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simulate form submission (in real app, this would be an API call)
    setTimeout(() => {
        // Create mailto link
        const subject = encodeURIComponent('Portfolio Contact from ' + name);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoLink = `mailto:tarek@example.com?subject=${subject}&body=${body}`;

        // Open email client
        window.location.href = mailtoLink;

        // Reset form
        contactForm.reset();

        // Reset button state
        submitText.textContent = currentLang === 'en' ? 'Message Sent!' : 'تم إرسال الرسالة!';
        loadingSpinner.classList.add('hidden');
        submitIcon.classList.remove('hidden');
        submitIcon.className = 'fas fa-check ml-2 rtl:mr-2 rtl:ml-0';

        // Reset button after 3 seconds
        setTimeout(() => {
            submitText.textContent = currentLang === 'en' ? 'Send Message' : 'إرسال الرسالة';
            submitIcon.className = 'fas fa-paper-plane ml-2 rtl:mr-2 rtl:ml-0';
        }, 3000);

    }, 1500);
});

// Download Resume Function
function downloadResume() {
    // In a real application, this would download an actual PDF file
    // For demo purposes, we'll create a simple alert
    alert('Resume download feature would be implemented here. In a real application, this would download Tarek\'s actual resume PDF file.');

    // Simulate download by creating a dummy PDF link
    // In production, replace with actual resume file path
    const link = document.createElement('a');
    link.href = '#'; // Replace with actual PDF file path
    link.download = 'Tarek_Zinhom_Teleb_Resume.pdf';
    link.style.display = 'none';
    document.body.appendChild(link);
    // link.click(); // Uncomment when actual file is available
    document.body.removeChild(link);
}

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', function () {
    // Add hover effect to skill cards
    const skillCards = document.querySelectorAll('.bg-white.dark\\:bg-gray-800, .bg-white.dark\\:bg-gray-700');
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px)';
        });
        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add typing effect to hero tagline
    const tagline = document.querySelector('section#home p');
    if (tagline) {
        let originalText = tagline.getAttribute('data-en');
        tagline.textContent = '';
        let i = 0;

        function typeWriter() {
            const textToType = currentLang === 'en' ?
                tagline.getAttribute('data-en') :
                tagline.getAttribute('data-ar');

            if (i < textToType.length) {
                tagline.textContent += textToType.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }

        // Start typing effect after hero animation
        setTimeout(typeWriter, 1000);
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.getElementById('home');
    const rate = scrolled * -0.5;

    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add interactive navigation highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-primary', 'dark:text-success', 'font-semibold');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-primary', 'dark:text-success', 'font-semibold');
        }
    });
});

// Add loading animation for page
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add smooth reveal animation for stats or counters (if needed in future)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }

    updateCounter();
}

// Initialize tooltips for social icons
const socialIcons = document.querySelectorAll('footer a, .flex.space-x-4 a, .flex.rtl\\:space-x-reverse a');
socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-2px)';
    });
    icon.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Update form submission text based on language
function updateFormSubmissionText() {
    const submitText = document.getElementById('submitText');
    if (submitText) {
        submitText.textContent = currentLang === 'en' ? 'Sending...' : 'جاري الإرسال...';
    }
}

// Enhanced language toggle with smooth transitions
function updateLanguageContent() {
    // Add fade effect during language switch
    document.body.style.transition = 'opacity 0.3s ease';
    document.body.style.opacity = '0.8';

    setTimeout(() => {
        // Update all translatable elements
        document.querySelectorAll('[data-en][data-ar]').forEach(element => {
            const newText = currentLang === 'ar' ?
                element.getAttribute('data-ar') :
                element.getAttribute('data-en');
            element.textContent = newText;
        });

        // Reset opacity
        document.body.style.opacity = '1';
    }, 150);
}

// Override the original toggle function to include content updates
langToggle.addEventListener('click', function () {
    toggleLanguage();
    updateLanguageContent();
});

// Improved RTL support for animations and interactions
function adjustRTLAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        if (currentLang === 'ar') {
            element.style.transformOrigin = 'right center';
        } else {
            element.style.transformOrigin = 'left center';
        }
    });
}

// Call RTL adjustments when language changes
const originalToggle = langToggle.onclick;
langToggle.onclick = function () {
    toggleLanguage();
    updateLanguageContent();
    adjustRTLAnimations();
};

// Initialize RTL adjustments on page load
document.addEventListener('DOMContentLoaded', adjustRTLAnimations);

// Enhanced mobile menu for RTL
const mobileMenuItems = document.querySelectorAll('#mobileMenu a');
mobileMenuItems.forEach(item => {
    item.addEventListener('click', () => {
        // Close menu with appropriate slide direction based on language
        const menu = document.getElementById('mobileMenu');
        if (currentLang === 'ar') {
            menu.style.animationDirection = 'reverse';
        }
        menu.classList.add('hidden');
    });
});

// Add keyboard navigation support for RTL
document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
        // Adjust tab navigation for RTL
        if (currentLang === 'ar' && e.shiftKey) {
            // Handle RTL tab navigation if needed
        }
    }
});

// Smooth scroll behavior for RTL
function smoothScrollToSection(targetId) {
    const target = document.getElementById(targetId.replace('#', ''));
    if (target) {
        const offsetTop = target.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Override default anchor behavior for better RTL support
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        smoothScrollToSection(targetId);

        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobileMenu');
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    });
});