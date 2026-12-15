// ===== SETTINGS — change these =====
// WhatsApp number in international format, digits only (Ghana 054 581 3731 -> 233545813731)
const WHATSAPP_NUMBER = '233545813731';
// ===================================

// WhatsApp links: every element with class "js-wa" opens a chat with its data-msg pre-filled
document.querySelectorAll('.js-wa').forEach(a => {
  a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(a.dataset.msg || '')}`;
  a.target = '_blank';
  a.rel = 'noopener';
});

document.getElementById('yr').textContent = new Date().getFullYear();

// Header background after scrolling
const header = document.querySelector('header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, {passive: true});
onScroll();

// Mobile menu
const menu = document.getElementById('menu');
const menuBtn = document.querySelector('.menu-btn');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? '✕' : '☰';
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = '☰';
}));

// Fade-in on scroll
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), {threshold: .12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}

// Send form via contact.php without leaving the page
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!form.checkValidity()) {
    msg.className = 'form-msg err';
    msg.textContent = 'Please fill in your name, a valid email and a message.';
    return;
  }
  const btn = form.querySelector('button');
  btn.disabled = true; btn.textContent = 'Sending…';
  try {
    const r = await fetch(form.action, {method: 'POST', body: new FormData(form)});
    const d = await r.json();
    msg.className = 'form-msg ' + (d.ok ? 'ok' : 'err');
    msg.textContent = d.message;
    if (d.ok) form.reset();
  } catch {
    msg.className = 'form-msg err';
    msg.textContent = 'Sorry, something went wrong. Please message us on WhatsApp instead.';
  }
  btn.disabled = false; btn.textContent = 'Send message';
});
