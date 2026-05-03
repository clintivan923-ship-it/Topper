const THEMES = [
  { id: 'teal',   label: 'Teal',   color: '#00e5c3' },
  { id: 'purple', label: 'Purple', color: '#a855f7' },
  { id: 'blue',   label: 'Blue',   color: '#3b82f6' },
  { id: 'amber',  label: 'Amber',  color: '#f59e0b' },
  { id: 'rose',   label: 'Rose',   color: '#f43f5e' },
];

function applyTheme(id) {
  document.documentElement.setAttribute('data-theme', id === 'teal' ? '' : id);
  localStorage.setItem('nv-theme', id);
  document.querySelectorAll('.theme-dot').forEach(d =>
    d.classList.toggle('active', d.dataset.theme === id)
  );
}

function buildSwitcher() {
  const saved = localStorage.getItem('nv-theme') || 'teal';

  const wrapper = document.createElement('div');
  wrapper.className = 'theme-switcher';

  const palette = document.createElement('div');
  palette.className = 'theme-palette';

  THEMES.forEach(t => {
    const dot = document.createElement('div');
    dot.className = 'theme-dot';
    dot.dataset.theme = t.id;
    dot.innerHTML = `<span class="theme-dot-swatch" style="background:${t.color}"></span>${t.label}`;
    dot.addEventListener('click', () => {
      applyTheme(t.id);
      palette.classList.remove('open');
    });
    palette.appendChild(dot);
  });

  const btn = document.createElement('button');
  btn.className = 'theme-toggle-btn';
  btn.setAttribute('aria-label', 'Change theme');
  btn.textContent = '🎨';
  btn.addEventListener('click', () => palette.classList.toggle('open'));

  document.addEventListener('click', e => {
    if (!wrapper.contains(e.target)) palette.classList.remove('open');
  });

  wrapper.appendChild(palette);
  wrapper.appendChild(btn);
  document.body.appendChild(wrapper);

  applyTheme(saved);
}

document.addEventListener('DOMContentLoaded', buildSwitcher);
