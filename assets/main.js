// Reveal on scroll with a short stagger inside each group; nothing moves unless you look at it.
document.documentElement.classList.add('js');
const els = document.querySelectorAll('.reveal, .giant');
document.querySelectorAll('.moments, .ledger, .grow').forEach((group) => {
  group.querySelectorAll('.reveal').forEach((el, i) => el.style.setProperty('--d', `${i * 50}ms`));
});
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  els.forEach((el) => io.observe(el));
  // mollo only breathes while the hero is visible
  const hero = document.querySelector('.hero');
  if (hero) new IntersectionObserver(([e]) => hero.classList.toggle('still', !e.isIntersecting)).observe(hero);
} else {
  els.forEach((el) => el.classList.add('in'));
}
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
// ?chemin=pause (or ?path=mindful) opens the home page on that path, for links from the guides
const want = new URLSearchParams(location.search).get('chemin') || new URLSearchParams(location.search).get('path');
const radio = want && document.querySelector(`.fork input[value="${CSS.escape(want)}"]`);
if (radio) radio.checked = true;
