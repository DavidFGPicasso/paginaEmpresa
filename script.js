// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('header');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 255, 136, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card, .category-card, .pricing-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// CTA Button Click Handler
document.querySelector('.cta-button').addEventListener('click', () => {
    // Scroll to pricing section
    document.querySelector('#precios').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
});

// Plan Button Click Handlers
document.querySelectorAll('.plan-button').forEach(button => {
    button.addEventListener('click', function() {
        const planName = this.closest('.pricing-card').querySelector('h3').textContent;
        
        // Simple alert - in production this would open a signup form
        if (planName === 'Free') {
            alert('¡Genial! Redirigiendo al registro gratuito de TournamentEx...');
        } else if (planName === 'Enterprise') {
            alert('Gracias por tu interés en el plan Enterprise. Un especialista te contactará pronto.');
        } else {
            alert(`Iniciando registro para el plan ${planName}...`);
        }
        
        // In production, this would redirect to a signup page or open a modal
        // window.location.href = '/signup?plan=' + planName.toLowerCase();
    });
});

// Add particle effect on mouse move (optional enhancement)
let particles = [];
const particleCount = 30;

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `rgba(0, 255, 136, ${Math.random()})`;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.size > 0.1) this.size -= 0.05;
    }
}

// Easter egg: Konami code
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    // Add rainbow effect to the logo
    const logo = document.querySelector('.logo h1');
    logo.style.animation = 'rainbow 2s linear infinite';
    
    // Add CSS for rainbow animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { color: #ff0000; }
            16% { color: #ff8800; }
            33% { color: #ffff00; }
            50% { color: #00ff00; }
            66% { color: #0088ff; }
            83% { color: #8800ff; }
            100% { color: #ff0000; }
        }
    `;
    document.head.appendChild(style);
    
    alert('🎮 ¡Código secreto activado! ¡Eres un verdadero gamer! 🏆');
    
    // Reset after 5 seconds
    setTimeout(() => {
        logo.style.animation = '';
    }, 5000);
}

// Console message for developers
console.log('%c🎮 TournamentEx', 'font-size: 30px; color: #00ff88; font-weight: bold;');
console.log('%cBienvenido al código fuente. ¿Buscas unirte al equipo? Envíanos un mensaje!', 'font-size: 14px; color: #a8b2d1;');
