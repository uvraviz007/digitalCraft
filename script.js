// Sticky Navbar Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Simple reveal on scroll
const revealElements = document.querySelectorAll('.card, .section-title, .contact-text, .contact-form');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    revealObserver.observe(el);
});

// Theme Toggle Logic
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

const enableLightMode = () => {
    document.body.classList.add('light-mode');
    themeIcon.textContent = '☀️';
    localStorage.setItem('theme', 'light');
};

const enableDarkMode = () => {
    document.body.classList.remove('light-mode');
    themeIcon.textContent = '🌙';
    localStorage.setItem('theme', 'dark');
};

// Check saved theme
if (localStorage.getItem('theme') === 'light') {
    enableLightMode();
}

themeBtn.addEventListener('click', () => {
    if (document.body.classList.contains('light-mode')) {
        enableDarkMode();
    } else {
        enableLightMode();
    }
});

document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('h3').innerText;
        // Transform title to match filename exactly (e.g. "AI Agents" -> "ai-agents")
        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        const isSubpage = window.location.pathname.includes('/services/');
        
        if (isSubpage) {
            window.location.href = `${slug}.html`;
        } else {
            window.location.href = `services/${slug}.html`;
        }
    });
});
