// ===== Change your real details here =====
const CONFIG = {
  whatsapp: '919876543210',           // country code + number, digits only
  phone: '+91 98765 43210',
  email: 'info@aurainstitute.in',
  social: { facebook: 'https://facebook.com', instagram: 'https://instagram.com',
            youtube: 'https://youtube.com', linkedin: 'https://linkedin.com' }
};

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

// Contact links
$('.whatsapp').href = waLink('Hello AURA, I want to know about the Digital Marketing with AI course.');
$$('a[href^="tel:"]').forEach(a => { a.href = 'tel:' + CONFIG.phone.replace(/\s/g, ''); a.textContent = CONFIG.phone; });
$$('a[href^="mailto:"]').forEach(a => { a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; });
$$('[data-social]').forEach(a => { a.href = CONFIG.social[a.dataset.social]; a.target = '_blank'; a.rel = 'noopener'; });

// Mobile menu
const menu = $('.menu'), nav = $('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Highlight the current section in the navigation
const sections = ['home', 'learn', 'benefits', 'pricing', 'contact'];
function highlight() {
  let current = 'home';
  sections.forEach(id => { if (document.getElementById(id).getBoundingClientRect().top < 200) current = id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = 'contact';
  $$('nav a:not(.btn)').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
}
addEventListener('scroll', highlight, { passive: true });
highlight();

// Form validation
const form = $('#form'), success = $('#success');
const rules = {
  name: v => /^[\p{L}\p{M} .'-]{2,60}$/u.test(v) ? '' : 'Enter your full name (letters only).',
  mobile: v => /^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid 10-digit mobile number.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email, like name@example.com.'
};
function check(id) {
  const input = document.getElementById(id);
  const error = rules[id](input.value.trim());
  input.setAttribute('aria-invalid', Boolean(error));
  document.getElementById(id + '-err').textContent = error;
  return !error;
}
Object.keys(rules).forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener('blur', () => { if (input.value) check(id); });
  input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(id); });
});
form.addEventListener('input', () => { success.hidden = true; });
form.addEventListener('submit', e => {
  e.preventDefault();
  const bad = Object.keys(rules).filter(id => !check(id));
  success.hidden = bad.length > 0;
  if (bad.length) return document.getElementById(bad[0]).focus();
  const d = Object.fromEntries(new FormData(form));
  success.querySelector('p').textContent = `Thank you, ${d.name.trim()}. Your details are valid. To reach us, send them on WhatsApp.`;
  success.querySelector('a').href = waLink(
    `New course enquiry\nName: ${d.name}\nMobile: ${d.mobile}\nEmail: ${d.email}\nMode: ${d.mode || 'Not selected'}\nMessage: ${d.message || '-'}`);
});
