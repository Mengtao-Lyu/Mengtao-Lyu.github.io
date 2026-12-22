// MOAT Lab — shared behaviour (prototype v0.2)

// ---- theme: restore before paint (this file is loaded in <head> without defer) ----
(function () {
  const saved = localStorage.getItem('moat-theme');
  if (saved !== 'light') {   // dark is the default; light only when the visitor chose it
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;

  // theme toggle
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';
  const tbtn = document.getElementById('theme-btn');
  const paint = () => { if (tbtn) tbtn.innerHTML = root.dataset.theme === 'dark' ? sun : moon; };
  paint();
  tbtn && tbtn.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    dark ? root.setAttribute('data-theme', 'dark') : root.removeAttribute('data-theme');
    localStorage.setItem('moat-theme', dark ? 'dark' : 'light');
    paint();
  });

  // mobile menu
  const mbtn = document.getElementById('menu-btn');
  mbtn && mbtn.addEventListener('click', () => document.querySelector('.nav-links').classList.toggle('open'));

  // "More news" expander
  const more = document.getElementById('more-news');
  more && more.addEventListener('click', () => {
    const hidden = document.querySelectorAll('.news li.hidden');
    const opening = hidden.length > 0;
    document.querySelectorAll('.news li[data-extra]').forEach(li => li.classList.toggle('hidden', !opening));
    more.textContent = opening ? 'Less news ▴' : 'More news ▾';
  });

  // photo carousel
  document.querySelectorAll('.carousel').forEach(c => {
    const slides = c.querySelectorAll('.slide');
    const count = c.querySelector('[data-count]');
    let i = 0;
    const show = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === i));
      if (count) count.textContent = `${slides[i].dataset.caption} · ${i + 1} of ${slides.length}`;
    };
    c.querySelector('[data-prev]').addEventListener('click', () => show(i - 1));
    c.querySelector('[data-next]').addEventListener('click', () => show(i + 1));
    show(0);
  });

  // tag filter (research page)
  const chips = document.querySelectorAll('[data-filter]');
  chips.forEach(ch => ch.addEventListener('click', () => {
    chips.forEach(x => x.classList.toggle('on', x === ch));
    const f = ch.dataset.filter;
    document.querySelectorAll('[data-tags]').forEach(el => {
      el.style.display = (f === 'all' || el.dataset.tags.split(' ').includes(f)) ? '' : 'none';
    });
  }));
});
