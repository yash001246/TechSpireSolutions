import { useEffect, useRef, useState } from 'react';

const LANGS = [
  { code: 'en', label: 'English', short: 'EN', regions: 'US · UK · Canada' },
  { code: 'fr', label: 'Français', short: 'FR', regions: 'Canada · France' },
  { code: 'zh-CN', label: '中文', short: 'ZH', regions: 'China' },
  { code: 'hi', label: 'हिन्दी', short: 'HI', regions: 'India' },
  { code: 'es', label: 'Español', short: 'ES', regions: 'Spain · Latin America' }
];

const CODES = LANGS.map((l) => l.code).join(',');

function getLang() {
  const m = document.cookie.match(/googtrans=\/en\/([A-Za-z-]+)/);
  return m ? m[1] : 'en';
}

function setLang(code) {
  const host = window.location.hostname;
  const expire = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
  // clear any old choice
  document.cookie = `googtrans=; ${expire}; path=/`;
  document.cookie = `googtrans=; ${expire}; path=/; domain=${host}`;
  if (code !== 'en') {
    document.cookie = `googtrans=/en/${code}; path=/`;
    document.cookie = `googtrans=/en/${code}; path=/; domain=${host}`;
  }
  window.location.reload();
}

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [current] = useState(getLang);
  const wrapRef = useRef(null);

  // load the Google Translate engine once
  useEffect(() => {
    document.documentElement.lang = current;
    if (document.getElementById('gt-script')) return;
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        { pageLanguage: 'en', includedLanguages: CODES, autoDisplay: false },
        'google_translate_element'
      );
    };
    const s = document.createElement('script');
    s.id = 'gt-script';
    s.async = true;
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(s);
  }, [current]);

  // close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => wrapRef.current && !wrapRef.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const active = LANGS.find((l) => l.code === current) || LANGS[0];

  return (
    <div className="lang-switcher notranslate" translate="no" ref={wrapRef}>
      <button
        type="button"
        className="tool-btn lang-btn"
        aria-label="Change language"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        <span className="lang-code">{active.short}</span>
      </button>

      {open && (
        <div className="palette-menu lang-menu" role="menu">
          <h4>Language</h4>
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              role="menuitem"
              className="palette-option"
              aria-pressed={l.code === current}
              onClick={() => (l.code === current ? setOpen(false) : setLang(l.code))}
            >
              <span className="lang-item">
                <span className="lang-name">{l.label}</span>
                <span className="lang-regions">{l.regions}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Google's engine needs this element; it stays hidden */}
      <div id="google_translate_element" style={{ display: 'none' }} />
    </div>
  );
}