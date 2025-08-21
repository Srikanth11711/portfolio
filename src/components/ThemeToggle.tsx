import { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

type Theme = 'light' | 'dark';

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark';
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem('theme') as Theme | null;
  return saved ?? getSystemTheme();
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const getCssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      const bg = getCssVar('--bg') || (theme === 'light' ? '#f8fafc' : '#0f172a');
      meta.setAttribute('content', bg);
    }
  }, [theme]);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: light)');
    const handler = () => {
      const saved = window.localStorage.getItem('theme');
      if (!saved) setTheme(getSystemTheme());
    };
    mql.addEventListener?.('change', handler);
    return () => mql.removeEventListener?.('change', handler);
  }, []);

  const isLight = theme === 'light';
  const next = isLight ? 'dark' : 'light';

  return (
    <button
      className="icon-btn"
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      onClick={() => setTheme(next)}
    >
      {isLight ? <FiMoon /> : <FiSun />}
    </button>
  );
}


