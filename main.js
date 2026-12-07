// Small enhancements only: the page works fully without JavaScript.
const root = document.documentElement;
root.classList.add('js');
const store = {
  get: k => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode: not remembered */ } },
};

// Light / dark
const themeBtn = document.getElementById('theme');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const syncThemeLabel = () => themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
themeBtn.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  store.set('theme', root.dataset.theme);
  syncThemeLabel();
});
syncThemeLabel();

// "Explain it simply / technically"
const readBtns = document.querySelectorAll('.reader button');
const setRead = mode => {
  root.dataset.read = mode;
  readBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.read === mode)));
};
setRead(root.dataset.read === 'tech' ? 'tech' : 'simple');
readBtns.forEach(b => b.addEventListener('click', () => {
  setRead(b.dataset.read); store.set('read', b.dataset.read);
  document.querySelectorAll('.s mark, .t mark').forEach(m => m.classList.add('on')); // text that just appeared is already in view
}));

// Header border once scrolled; highlight the current section in the nav
const bar = document.getElementById('bar');
const onScroll = () => bar.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const navLinks = [...document.querySelectorAll('.nav a')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('here', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && spy.observe(s));

// Highlighter marks and gentle reveals as things scroll into view
document.querySelectorAll('.case, .research, .services li, .process li, .cv-block').forEach(el => el.classList.add('rise'));
const seen = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); seen.unobserve(e.target); } });
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('mark, .rise').forEach(el => seen.observe(el));

// Copy email
const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copy.dataset.email); copy.textContent = 'Copied ✓'; }
  catch { location.href = 'mailto:' + copy.dataset.email; }
  setTimeout(() => (copy.textContent = 'Copy'), 2000);
});

// Local time in Belfort, so people in other time zones know when I'll answer
const clock = document.getElementById('clock');
const tick = () => { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' }).format(new Date()); };
tick(); setInterval(tick, 30000);
document.getElementById('year').textContent = new Date().getFullYear();
