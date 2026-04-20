// ── Cursor ──────────────────────────────────────────────
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

// ── Confetti on click ────────────────────────────────────
document.addEventListener('click', e => {
  const colors = ['#e8547a', '#f7c5d5', '#d4a853', '#c03060', '#fde8f0', '#ff9eb5'];
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('div');
    el.classList.add('confetti-piece');
    el.style.left       = e.clientX + 'px';
    el.style.top        = e.clientY + 'px';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    const angle = (Math.PI * 2 / 12) * i;
    const dist  = 60 + Math.random() * 80;
    el.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    el.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
});

// ── Falling petals ───────────────────────────────────────
const petalsContainer = document.getElementById('petals');
const petalEmojis     = ['🌸', '🌺', '🌷', '💗', '✿', '❀'];

function createPetal() {
  const p = document.createElement('div');
  p.className   = 'petal';
  p.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
  p.style.left            = Math.random() * 100 + 'vw';
  p.style.fontSize        = (0.8 + Math.random() * 1.2) + 'rem';
  p.style.animationDuration = (6 + Math.random() * 8) + 's';
  p.style.animationDelay  = (Math.random() * 4) + 's';
  petalsContainer.appendChild(p);
  setTimeout(() => p.remove(), 14000);
}

setInterval(createPetal, 800);
for (let i = 0; i < 8; i++) createPetal();

// ── Quote carousel ───────────────────────────────────────
let currentQuote  = 0;
const quotes      = document.querySelectorAll('.quote-card');
const dots        = document.querySelectorAll('.dot');

function goToQuote(idx) {
  quotes[currentQuote].classList.remove('active');
  dots[currentQuote].classList.remove('active');
  currentQuote = idx;
  quotes[currentQuote].classList.add('active');
  dots[currentQuote].classList.add('active');
}

// Expose globally so inline onclick handlers work
window.goToQuote = goToQuote;

setInterval(() => goToQuote((currentQuote + 1) % quotes.length), 4000);

// ── Scroll-triggered animations ──────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), Number(delay));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.card').forEach((el, i) => {
  el.dataset.delay = i * 100;
  observer.observe(el);
});

document.querySelectorAll('.friend-card').forEach((el, i) => {
  el.dataset.delay = i * 80;
  observer.observe(el);
});

['bigWord', 'beautifulDesc', 'sparkleRow', 'closingTitle', 'closingText'].forEach(id => {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});
