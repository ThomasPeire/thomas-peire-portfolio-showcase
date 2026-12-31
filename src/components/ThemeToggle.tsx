import { useHydrated } from '@/hooks/use-hydrated';
import { useTranslate } from '@/lib/language';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

const ThemeToggle = () => {
  const t = useTranslate();
  const { theme, setTheme } = useTheme();
  const mounted = useHydrated();
  const nextTheme = mounted && theme === 'dark' ? 'light' : 'dark';
  const Icon = nextTheme === 'light' ? Sun : Moon;

  return (
    <button
      className="theme-toggle"
      disabled={!mounted}
      aria-label={nextTheme === 'light'
        ? t('Switch to light mode', 'Licht thema inschakelen')
        : t('Switch to dark mode', 'Donker thema inschakelen')}
      onClick={() => setTheme(nextTheme)}
    >
      <Icon size={21} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
