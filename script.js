const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Mobile menu
const menu = $('#menu'), links = $('#links');
const setMenu = (open) => { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
$$('#links a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Theme (storage may be blocked, so guard it)
const setTheme = (t) => document.documentElement.dataset.theme = t;
let saved; try { saved = localStorage.getItem('theme'); } catch {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#theme').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next); try { localStorage.setItem('theme', next); } catch {}
});

// Project filter
$$('.filters button').forEach(btn => btn.addEventListener('click', () => {
  $$('.filters button').forEach(b => b.setAttribute('aria-pressed', b === btn));
  $$('.project').forEach(p => p.hidden = btn.dataset.filter !== 'all' && p.dataset.type !== btn.dataset.filter);
}));

// Contact form validation
const rules = {
  name: v => v.length >= 2 ? '' : 'Please enter your name (at least 2 characters).',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter a valid email address.',
  subject: v => v ? '' : 'Please select a subject.',
  message: v => v.length >= 10 ? '' : 'Message must be at least 10 characters.'
};
const check = (id) => {
  const field = $('#' + id), error = rules[id](field.value.trim());
  $('#' + id + '-error').textContent = error;
  field.setAttribute('aria-invalid', Boolean(error));
  return !error;
};
Object.keys(rules).forEach(id => $('#' + id).addEventListener('input', () => {
  $('#status').textContent = '';
  if ($('#' + id).getAttribute('aria-invalid') === 'true') check(id);
}));
$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const failed = Object.keys(rules).filter(id => !check(id));
  if (failed.length) { $('#' + failed[0]).focus(); return; }
  const val = (id) => $('#' + id).value.trim();
  const body = `${val('message')}\n\nFrom: ${val('name')} (${val('email')})`;
  location.href = `mailto:ananyappoojary06@gmail.com?subject=${encodeURIComponent(val('subject'))}&body=${encodeURIComponent(body)}`;
  $('#status').textContent = 'Your email app should open. Press Send there to deliver the message. If nothing opens, email me directly.';
});

$('#year').textContent = new Date().getFullYear();
