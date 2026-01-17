// ========================================
// CORE Mobile - Main JavaScript
// ========================================

// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
    
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
});

// ========================================
// Navigation
// ========================================

// Handle scroll effect on navbar
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Toggle mobile menu
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');
    
    mobileMenu.classList.toggle('active');
    
    if (mobileMenu.classList.contains('active')) {
        menuIcon.style.display = 'none';
        closeIcon.style.display = 'block';
    } else {
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    }
    
    // Re-render icons
    lucide.createIcons();
}

// Smooth scroll to section
function scrollToSection(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');
    
    if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
        lucide.createIcons();
    }
}

// ========================================
// Scroll Animations
// ========================================

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

// Observe elements when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Observe section headers
    document.querySelectorAll('.section-header, .product-card, .service-card, .contact-card, .stat-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// ========================================
// Card Hover Effects
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Add hover sound effect (optional - commented out)
    // const cards = document.querySelectorAll('.product-card, .service-card');
    // cards.forEach(card => {
    //     card.addEventListener('mouseenter', () => {
    //         // Add subtle hover effect
    //     });
    // });
});

// ========================================
// Utility Functions
// ========================================

// Debounce function for scroll events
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

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

let currentLang = "en";

const translations = {
    en: {
        "nav.about": "About",
        "nav.products": "Products",
        "nav.repairs": "Repairs",
        "nav.contact": "Contact",

        "hero.badge": "Your Trusted Mobile Partner in Nabatieh",
        "hero.title": "CORE Mobile",
        "hero.subtitle": "Phones · Accessories · Repairs",
        "hero.description":
            "Everything your phone needs in one place. Quality products, expert repairs, and friendly service you can trust.",
        "hero.call": "Call Now",
        "hero.visit": "Visit Our Store",

        "about.title": "About CORE Mobile",
        "about.text":
            "CORE Mobile is your trusted local phone store in Kfarjoz, Nabatieh. We offer quality phones, accessories, and professional repair services.",

        "products.title": "Our Products",
        "repairs.title": "Repair Services",
        "contact.title": "Contact Us",

        "footer.text": "© CORE Mobile — All rights reserved"
    },

    ar: {
        "nav.about": "من نحن",
        "nav.products": "المنتجات",
        "nav.repairs": "الصيانة",
        "nav.contact": "اتصل بنا",

        "hero.badge": "شريكك الموثوق للهواتف في النبطية",
        "hero.title": "كور موبايل",
        "hero.subtitle": "هواتف · إكسسوارات · صيانة",
        "hero.description":
            "كل ما يحتاجه هاتفك في مكان واحد. منتجات عالية الجودة، صيانة احترافية، وخدمة يمكنك الوثوق بها.",
        "hero.call": "اتصل الآن",
        "hero.visit": "زيارة المتجر",

        "about.title": "عن كور موبايل",
        "about.text":
            "كور موبايل هو متجرك المحلي الموثوق في كفرجوز – النبطية. نوفر هواتف عالية الجودة، إكسسوارات، وخدمات صيانة احترافية.",

        "products.title": "منتجاتنا",
        "repairs.title": "خدمات الصيانة",
        "contact.title": "تواصل معنا",

        "footer.text": "© كور موبايل — جميع الحقوق محفوظة"
    }
};

function applyLanguage() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.textContent = translations[currentLang][key];
    });

    if (currentLang === "ar") {
        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";
        document.body.style.fontFamily = "'Cairo', sans-serif";
    } else {
        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";
        document.body.style.fontFamily = "'Poppins', sans-serif";
    }

    localStorage.setItem("lang", currentLang);
}

function toggleLanguage() {
    currentLang = currentLang === "en" ? "ar" : "en";
    applyLanguage();
}

// Load saved language
const savedLang = localStorage.getItem("lang");
if (savedLang) currentLang = savedLang;

applyLanguage();

