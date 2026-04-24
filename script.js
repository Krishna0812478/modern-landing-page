// 1. Navbar Toggle & Scroll Effect
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');

// Toggle Mobile Menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });
}

// Change Navbar background on Scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

// 2. Typing Effect with a slight delay for better feel
const textElement = document.querySelector('.hero h1');
const heroText = "Building Seamless Digital Experiences"; // Direct text string safer hai
textElement.innerText = '';
let i = 0;

function typeWriter() {
    if (i < heroText.length) {
        textElement.innerHTML += heroText.charAt(i);
        i++;
        setTimeout(typeWriter, 60); 
    }
}

// 3. Reveal Elements on Scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px" // Thoda pehle hi reveal start kar dega
};

const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

// Target sections and cards
document.querySelectorAll('.card, .hero p, .btn, .footer-content').forEach(el => {
    el.classList.add('reveal-init'); 
    revealOnScroll.observe(el);
});

// 4. Smooth Scrolling & Menu Auto-Close
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            // Mobile menu close on click
            navLinks.classList.remove('active');
            
            window.scrollTo({
                top: target.offsetTop - 80, // Navbar height offset
                behavior: 'smooth'
            });
        }
    });
});

// Initializing everything on load
window.addEventListener('DOMContentLoaded', () => {
    typeWriter();
});