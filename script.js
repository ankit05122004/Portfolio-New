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

// Scroll animations for cards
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

// Apply animation to all cards
document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    
    // Get all sections
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Check if section is in viewport
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    // Update active link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.color = '#fff';
        if (link.getAttribute('href').substring(1) === current) {
            link.style.color = '#ec4899';
        }
    });
});

// Add parallax effect to hero section (optional)
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add typing effect to hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment below to enable typing effect on page load
// window.addEventListener('load', () => {
//     const heroTitle = document.querySelector('.hero h1');
//     const originalText = heroTitle.textContent;
//     typeWriter(heroTitle, originalText, 150);
// });

// Mobile menu toggle (if you want to add mobile menu later)
function createMobileMenu() {
    const nav = document.querySelector('nav .container');
    const menuBtn = document.createElement('button');
    menuBtn.classList.add('mobile-menu-btn');
    menuBtn.innerHTML = '☰';
    menuBtn.style.display = 'none';
    menuBtn.style.fontSize = '1.5rem';
    menuBtn.style.background = 'transparent';
    menuBtn.style.border = 'none';
    menuBtn.style.color = '#fff';
    menuBtn.style.cursor = 'pointer';
    
    nav.appendChild(menuBtn);
    
    menuBtn.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Show mobile menu button on small screens
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
            menuBtn.style.display = 'block';
        } else {
            menuBtn.style.display = 'none';
            document.querySelector('.nav-links').style.display = 'flex';
        }
    });
    
    // Initial check
    if (window.innerWidth <= 768) {
        menuBtn.style.display = 'block';
    }
}

// Initialize mobile menu
createMobileMenu();

// Add cursor trail effect (optional)
document.addEventListener('mousemove', (e) => {
    // You can add custom cursor effects here if desired
});

// Console message for visitors
console.log('%c👋 Hello there!', 'font-size: 20px; color: #ec4899; font-weight: bold;');
console.log('%cWelcome to Ankit Dubey\'s Portfolio', 'font-size: 14px; color: #6366f1;');
console.log('%cInterested in the code? Feel free to reach out!', 'font-size: 12px; color: #8b5cf6;');