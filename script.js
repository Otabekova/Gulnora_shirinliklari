// Mobile Menu Toggle
const navLinks = document.querySelector('.nav-links');
const menuBtn = document.createElement('div');
menuBtn.className = 'menu-btn';
menuBtn.innerHTML = '☰';
document.querySelector('.navbar').appendChild(menuBtn);

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Smooth scroll reveal animation
const elements = document.querySelectorAll('.cat-card, .hero .title, .hero .subtitle, .btn');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  elements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();