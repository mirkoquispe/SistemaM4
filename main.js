// Menú móvil
const menu = document.querySelector('#nav-list');
const openBtn = document.querySelector('.nav__menu');
const closeBtn = document.querySelector('.nav__close');

openBtn.addEventListener('click', () => menu.classList.add('nav__list--show'));
closeBtn.addEventListener('click', () => menu.classList.remove('nav__list--show'));
menu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => menu.classList.remove('nav__list--show'))
);

// Slider (con flechas y cambio automático)
const slides = [...document.querySelectorAll('.testimony__body')];
let current = 0;
let timer;

function showSlide(index) {
    slides[current].classList.remove('testimony__body--show');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('testimony__body--show');
}

function autoPlay() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 7000);
}

document.querySelector('#next').addEventListener('click', () => { showSlide(current + 1); autoPlay(); });
document.querySelector('#before').addEventListener('click', () => { showSlide(current - 1); autoPlay(); });
autoPlay();

// Aparición al hacer scroll
const items = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    items.forEach((el, i) => {
        el.style.transitionDelay = (i % 3) * 90 + 'ms';
        observer.observe(el);
    });
} else {
    items.forEach(el => el.classList.add('visible'));
}
