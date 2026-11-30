const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !expanded);
  document.body.classList.toggle('menu-open', !expanded);
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('open');
  document.body.classList.remove('menu-open');
}));
document.getElementById('year').textContent = new Date().getFullYear();
if (window.gsap && window.ScrollTrigger && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.hero-enter', { y: 32, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', clearProps: 'all' });
  gsap.from('.contact-section h2', { y: 65, opacity: 0, duration: 1.1, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: '.contact-section', start: 'top 70%', once: true } });
}
