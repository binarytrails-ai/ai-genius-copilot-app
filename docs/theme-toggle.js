(function() {
    // A saved choice wins; otherwise use the page's default (lab pages set data-default-theme="light").
    const html = document.documentElement;
    const theme = localStorage.getItem('theme') || html.getAttribute('data-default-theme');
    if (theme) {
        html.setAttribute('data-theme', theme);
    }
})();

function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateToggleIcon();
}

function updateToggleIcon() {
    const btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    btn.innerHTML = isLight ? '🌙 Dark' : '☀️ Light';
}

document.addEventListener('DOMContentLoaded', updateToggleIcon);
