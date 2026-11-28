const mobileMenuButton = document.querySelector('.menu-toggle');
const mobileNavigation = document.querySelector('.mobile-nav');
const navigationLinks = document.querySelectorAll('.mobile-nav a');
const revealElements = document.querySelectorAll('.reveal');
const toast = document.querySelector('.toast');

function toggleMobileNavigation() {
    const isOpen = mobileNavigation.classList.toggle('open');
    mobileMenuButton.setAttribute('aria-expanded', String(isOpen));
    mobileNavigation.setAttribute('aria-hidden', String(!isOpen));
}

function closeMobileNavigation() {
    mobileNavigation.classList.remove('open');
    mobileMenuButton.setAttribute('aria-expanded', 'false');
    mobileNavigation.setAttribute('aria-hidden', 'true');
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 3600);
}

function revealOnScroll(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        }
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}

if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', toggleMobileNavigation);
    navigationLinks.forEach(link => link.addEventListener('click', closeMobileNavigation));
}

const observer = new IntersectionObserver(revealOnScroll, { threshold: 0.12 });
revealElements.forEach(element => observer.observe(element));

document.querySelectorAll('a[href^="https://wa.me"]').forEach(link => {
    link.addEventListener('click', () => showToast('جاري فتح واتساب مركز التطاوي...'));
});

const sectionLinks = document.querySelectorAll('.desktop-nav a');
const sections = document.querySelectorAll('main section[id]');
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        }
        sectionLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));
