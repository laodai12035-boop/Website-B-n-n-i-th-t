import React, { useEffect, useState } from 'react';
import { Sun, Moon, Type } from 'lucide-react';
import { Button } from './Button';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [fontScale, setFontScale] = useState<number>(1);

  useEffect(() => {
    const savedTheme = (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const adjustFontScale = (delta: number) => {
    const nextScale = Math.min(Math.max(fontScale + delta, 0.9), 1.25);
    setFontScale(nextScale);
    document.documentElement.style.setProperty('--font-scale', nextScale.toString());
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
        title={`Chuyển sang ${theme === 'light' ? 'Giao diện tối' : 'Giao diện sáng'}`}
      >
        {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
      </Button>

      <div className="flex items-center border border-[var(--border-color)] rounded-md px-2 py-1 gap-1 text-xs text-[var(--text-primary)]">
        <Type className="w-3.5 h-3.5" />
        <button
          onClick={() => adjustFontScale(-0.05)}
          className="hover:text-[var(--accent-primary)] px-1"
          title="Giảm cỡ chữ"
          aria-label="Decrease font size"
        >
          A-
        </button>
        <span>|</span>
        <button
          onClick={() => adjustFontScale(0.05)}
          className="hover:text-[var(--accent-primary)] px-1"
          title="Tăng cỡ chữ"
          aria-label="Increase font size"
        >
          A+
        </button>
      </div>
    </div>
  );
};
