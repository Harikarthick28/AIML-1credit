// ══════════════════════════════════════════
//  PARTICLE CANVAS
// ══════════════════════════════════════════
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function randBetween(a, b) { return a + Math.random() * (b - a); }

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = randBetween(0, W);
    this.y  = randBetween(0, H);
    this.vx = randBetween(-0.18, 0.18);
    this.vy = randBetween(-0.18, 0.18);
    this.r  = randBetween(1, 2.2);
    this.a  = randBetween(0.2, 0.7);
    this.da = randBetween(-0.003, 0.003);
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    this.a += this.da;
    if (this.a <= 0.05 || this.a >= 0.8) this.da *= -1;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,212,255,${this.a})`;
    ctx.fill();
  }
}

// init 120 particles
for (let i = 0; i < 120; i++) particles.push(new Particle());

// draw connecting lines between nearby particles
function drawLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 110) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,212,255,${0.12 * (1 - dist / 110)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  drawLines();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ══════════════════════════════════════════
//  CUSTOM CURSOR
// ══════════════════════════════════════════
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  spawnTrail(mx, my);
});

(function followRing() {
  rx += (mx - rx) * 0.13;
  ry += (my - ry) * 0.13;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(followRing);
})();

// hover classes
document.querySelectorAll('a, button, .project-card, .skill-card, .cert-card, .edu-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

// click burst
document.addEventListener('click', e => {
  const b = document.createElement('div');
  b.className = 'click-burst';
  b.style.left = e.clientX + 'px'; b.style.top = e.clientY + 'px';
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 600);
});

// trail
const TRAIL_LEN = 10;
const trailPool = [];
for (let i = 0; i < TRAIL_LEN; i++) {
  const t = document.createElement('div');
  t.className = 'trail';
  t.style.opacity = (1 - i / TRAIL_LEN) * 0.4;
  t.style.width = t.style.height = (6 - i * 0.4) + 'px';
  document.body.appendChild(t);
  trailPool.push({ el: t, x: 0, y: 0 });
}
const trailHistory = [];
function spawnTrail(x, y) {
  trailHistory.unshift({ x, y });
  if (trailHistory.length > TRAIL_LEN) trailHistory.pop();
  trailPool.forEach((t, i) => {
    const pos = trailHistory[i] || { x, y };
    t.el.style.left = pos.x + 'px'; t.el.style.top = pos.y + 'px';
  });
}

// ══════════════════════════════════════════
//  COUNTER ANIMATION
// ══════════════════════════════════════════
function animateCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = Math.ceil(target / 40);
    const t = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + '+';
      if (current >= target) clearInterval(t);
    }, 40);
  });
  document.querySelectorAll('[data-count-float]').forEach(el => {
    const target = parseFloat(el.dataset.countFloat);
    let current = 0;
    const t = setInterval(() => {
      current = Math.min(current + 0.12, target);
      el.textContent = current.toFixed(2);
      if (current >= target) { el.textContent = target; clearInterval(t); }
    }, 30);
  });
}
// trigger when hero stats come into view
const statsObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateCounters(); statsObs.disconnect(); }
}, { threshold: 0.5 });
statsObs.observe(document.querySelector('.hero-stats'));

// ══════════════════════════════════════════
//  SCROLL REVEAL
// ══════════════════════════════════════════
const reveals = document.querySelectorAll('.reveal');
const revObs = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => revObs.observe(el));

// ══════════════════════════════════════════
//  ACTIVE NAV HIGHLIGHT
// ══════════════════════════════════════════
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 80) current = s.id; });
  navLinks.forEach(a => { a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : ''; });
});

// ══════════════════════════════════════════
//  NAV TOGGLE
// ══════════════════════════════════════════
function toggleNav() { document.getElementById('navLinks').classList.toggle('open'); }
function closeNav() { document.getElementById('navLinks').classList.remove('open'); }

// ══════════════════════════════════════════
//  DOWNLOAD RESUME
// ══════════════════════════════════════════
function downloadResume(e) {
  e.preventDefault();
  const btn = document.getElementById('downloadBtn');
  btn.textContent = '⏳ Preparing...';

  const resumeFile = '/Harikarthick_Resume.pdf';
  const a = document.createElement('a');
  a.href = resumeFile;
  a.download = 'Harikarthick_Resume.pdf';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  setTimeout(() => { btn.textContent = '✓ Downloaded!'; btn.style.color = 'var(--accent3)'; }, 400);
  setTimeout(() => { btn.textContent = '⬇ Download Resume'; btn.style.color = ''; }, 2800);
}

// ══════════════════════════════════════════
//  FORM
// ══════════════════════════════════════════
async function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type=submit]');
  const originalText = btn.textContent;
  const name = e.target.querySelector('input[name="name"]').value;
  const email = e.target.querySelector('input[name="email"]').value;
  const message = e.target.querySelector('textarea[name="message"]').value;

  btn.disabled = true;
  btn.textContent = '⏳ Sending...';
  btn.style.background = 'var(--accent2)';

  try {
    const response = await fetch('https://formsubmit.co/ajax/harikarthik1846@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `New message from ${name}`,
        _captcha: 'false',
        _template: 'table',
        _replyto: email
      })
    });

    if (!response.ok) throw new Error('Failed to send');

    btn.textContent = '✓ Thanks for reaching out!';
    btn.style.background = 'var(--accent3)';
    e.target.reset();
  } catch (error) {
    btn.textContent = '⚠ Could not send. Please email directly.';
    btn.style.background = 'var(--accent3)';
  } finally {
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = originalText;
      btn.style.background = '';
    }, 4000);
  }
}
