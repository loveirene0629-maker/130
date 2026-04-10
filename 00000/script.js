// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation (Simple Observer)
const revealElements = document.querySelectorAll('.timeline-item, .stat-item, .info-card');

const revealOnScroll = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};

const observerOptions = {
    threshold: 0.15
};

const observer = new IntersectionObserver(revealOnScroll, observerOptions);

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)';
    observer.observe(el);
});

// Smooth Scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70, // Adjust for sticky navbar
                behavior: 'smooth'
            });
        }
    });
});

// "Register Now" Click Handler (Example)
const ctaButtons = document.querySelectorAll('.nav-cta, .btn-primary');
ctaButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if(btn.getAttribute('href') === '#register') {
            console.log('Registration flow triggered');
            // Here you could trigger a modal or redirect
        }
    });
});
