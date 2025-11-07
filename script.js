// Typed.js Animation
var typed = new Typed(".text", {
    strings: ["Desenvolvedora", "Estudante de TI", "Pesquisadora", "Técnica em Informática"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// Sticky Header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
});

// Active Navigation Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', function() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Smooth Scroll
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

// Back to Top Button
const backToTopButton = document.querySelector('.top');

window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        backToTopButton.style.display = 'block';
    } else {
        backToTopButton.style.display = 'none';
    }
});

backToTopButton.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Radial Bars Animation
const radialBars = document.querySelectorAll('.radial-bar .path');

const setRadialBarProgress = () => {
    radialBars.forEach(bar => {
        const percentage = bar.parentElement.querySelector('.percentage').textContent;
        const progress = 502 - (502 * parseInt(percentage)) / 100;
        bar.style.setProperty('--target', progress);
    });
};

// Initialize animations when page loads
window.addEventListener('load', function() {
    setRadialBarProgress();
    
    // Add fade-in animation to elements
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.services-list div, .bar, .radial-bar, .row');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }
        });
    };

    // Set initial state for animation
    const animatedElements = document.querySelectorAll('.services-list div, .bar, .radial-bar, .row');
    animatedElements.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
        element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load
});

// Project Modal Functionality (optional enhancement)
document.querySelectorAll('.row').forEach(row => {
    row.addEventListener('click', function() {
        const layer = this.querySelector('.layer');
        const link = layer.querySelector('a');
        if (link && link.href) {
            window.open(link.href, '_blank');
        }
    });
});

// Form Submission (if you add a form later)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Add form submission logic here
        alert('Obrigada pelo contato! Retornarei em breve.');
        this.reset();
    });
}

// Mobile Menu Toggle (optional enhancement)
const createMobileMenu = () => {
    const header = document.querySelector('header');
    const mobileMenuBtn = document.createElement('div');
    mobileMenuBtn.innerHTML = '<i class="bx bx-menu"></i>';
    mobileMenuBtn.className = 'mobile-menu-btn';
    header.appendChild(mobileMenuBtn);

    mobileMenuBtn.addEventListener('click', function() {
        const navbar = document.querySelector('.navbar');
        navbar.classList.toggle('active');
    });
};

// Initialize mobile menu on small screens
if (window.innerWidth <= 768) {
    createMobileMenu();
}

// Add CSS for mobile menu
const mobileMenuCSS = `
@media (max-width: 768px) {
    .mobile-menu-btn {
        display: block;
        font-size: 24px;
        cursor: pointer;
        color: var(--main-color);
    }
    
    .navbar {
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: var(--bg-color);
        flex-direction: column;
        padding: 20px;
        display: none;
    }
    
    .navbar.active {
        display: flex;
    }
    
    .navbar a {
        margin: 10px 0;
        padding: 10px;
        border-bottom: 1px solid rgba(255,255,255,0.1);
    }
}
`;

// Inject mobile menu CSS
const style = document.createElement('style');
style.textContent = mobileMenuCSS;
document.head.appendChild(style);