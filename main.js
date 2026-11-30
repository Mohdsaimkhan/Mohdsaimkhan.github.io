// Local time in Belfort, the gallery lights, and copy-email. Nothing else runs on this page.
const clock = document.getElementById('clock');
const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' });
const tick = () => { clock.textContent = fmt.format(new Date()); };
tick();
setInterval(tick, 15000);

const root = document.documentElement;
const lights = document.getElementById('lights');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const sync = () => lights.setAttribute('aria-pressed', String(isDark()));
sync();
lights.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('lights', root.dataset.theme); } catch (e) {}
  sync();
});

const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.email);
    copy.textContent = 'Copied';
  } catch (e) {
    copy.textContent = 'Select and copy';
  }
  setTimeout(() => { copy.textContent = 'Copy'; }, 1800);
});

document.getElementById('year').textContent = new Date().getFullYear();
