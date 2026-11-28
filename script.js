const menuButton=document.querySelector('.hamburger');const mobileNav=document.querySelector('.mobile-nav');
menuButton?.addEventListener('click',()=>{const open=mobileNav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.mobile-nav a').forEach(link=>link.addEventListener('click',()=>mobileNav.classList.remove('open')));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element));
const sections=document.querySelectorAll('main section[id]');const navLinks=document.querySelectorAll('.nav nav a');
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`));}),{rootMargin:'-35% 0px -55%'});sections.forEach(section=>sectionObserver.observe(section));

const themeToggle=document.querySelector('.theme-toggle');
const themeKey='tatawe-theme';
const savedTheme=localStorage.getItem(themeKey);
if(savedTheme==='dark')document.documentElement.dataset.theme='dark';
const updateThemeButton=()=>{const dark=document.documentElement.dataset.theme==='dark';themeToggle?.setAttribute('aria-pressed',String(dark));if(themeToggle){themeToggle.querySelector('.theme-icon').textContent=dark?'☀':'☾';themeToggle.querySelector('.theme-label').textContent=dark?'نهاري':'ليلي';themeToggle.setAttribute('aria-label',dark?'تفعيل الوضع النهاري':'تفعيل الوضع الداكن');}};
themeToggle?.addEventListener('click',()=>{const dark=document.documentElement.dataset.theme==='dark';document.documentElement.dataset.theme=dark?'light':'dark';localStorage.setItem(themeKey,dark?'light':'dark');updateThemeButton();});
updateThemeButton();
