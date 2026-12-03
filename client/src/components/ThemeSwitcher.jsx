import { useEffect, useState } from 'react';

const root = document.documentElement;

const save = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    /* storage can be blocked, the choice still works for this visit */
  }
};

// Light / dark toggle.
// The saved choice is applied by a small script in index.html, so the page never flashes the wrong theme.
export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(root.getAttribute('data-theme') || 'light');

  // The colour palette picker was removed: reset any saved palette back to the default (Indigo)
  useEffect(() => {
    root.removeAttribute('data-palette');
    try {
      localStorage.removeItem('ts-palette');
    } catch (err) {
      /* ignore */
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-fade');
    window.setTimeout(() => root.classList.remove('theme-fade'), 500);
    root.setAttribute('data-theme', next);
    save('ts-theme', next);
    setTheme(next);
  };

  return (
    <div className="theme-tools">
      <button
        className="tool-btn"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      >
        <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </button>
    </div>
  );
}