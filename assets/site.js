const pages = [
  ['index.html', 'Home'],
  ['essentials.html', 'Essentials (draft)'],
  ['reference.html', 'Quick Reference'],
  ['verbs.html', 'Verb Conjugations'],
  ['vocabulary.html', 'Vocabulary'],
  ['tips.html', 'Tips & Patterns'],
];

// Runs in <head>, before first paint, so the page never flashes the wrong theme.
const saved = localStorage.getItem('theme');
const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.dataset.theme = saved || (prefersDark ? 'dark' : 'light');

function buildNav() {
  const current = location.pathname.split('/').pop() || 'index.html';
  const nav = document.createElement('nav');
  const list = document.createElement('ul');
  for (const [href, label] of pages) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    if (href === current) link.setAttribute('aria-current', 'page');
    const item = document.createElement('li');
    item.append(link);
    list.append(item);
  }

  const toggle = document.createElement('button');
  toggle.id = 'theme-toggle';
  toggle.type = 'button';
  const update = () => {
    toggle.textContent = document.documentElement.dataset.theme === 'dark' ? 'Light Mode' : 'Dark Mode';
  };
  toggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
    update();
  });
  update();

  nav.append(list, toggle);
  document.body.prepend(nav);
}

addEventListener('DOMContentLoaded', buildNav);
