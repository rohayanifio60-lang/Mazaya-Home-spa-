import { Clock, Globe, Moon, Sun } from 'lucide-react';
import { UI_COPY } from '../data/editorialContent';
import type {
  JakartaTimeInfo,
  LanguageCode,
  ThemeMode,
} from '../utils/jakartaTime';

interface EditionUtilityBarProps {
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  theme: ThemeMode;
  onToggleTheme: (nextTheme: ThemeMode) => void;
  jakartaTime: JakartaTimeInfo;
}

export function EditionUtilityBar({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  jakartaTime,
}: EditionUtilityBarProps) {
  const copy = UI_COPY[lang];

  return (
    <section
      aria-label="Edition utility bar"
      className="border-b border-stone-300 dark:border-stone-800 bg-[#f4efe6] dark:bg-[#171614]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-700 dark:text-stone-300">
          <span className="font-semibold text-stone-900 dark:text-stone-100">
            {copy.editionBadge}
          </span>
          <span aria-hidden="true" className="text-stone-400">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-stone-800 dark:text-amber-200">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span data-testid="jakarta-clock">
              {jakartaTime.formattedTime} WIB
            </span>
          </span>
          <span aria-hidden="true" className="text-stone-400">
            ·
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-stone-600 dark:text-stone-400">
            {jakartaTime.timezoneLabel}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-stone-400">
            ·
          </span>
          <span className="hidden sm:inline text-stone-600 dark:text-stone-400">
            {jakartaTime.formattedDate}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label={copy.languageLabel}
            className="inline-flex items-center border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-0.5"
          >
            <span className="px-2 text-stone-500 dark:text-stone-400" aria-hidden="true">
              <Globe className="w-3.5 h-3.5" />
            </span>
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              aria-pressed={lang === 'id'}
              className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                lang === 'id'
                  ? 'bg-stone-900 text-stone-50 dark:bg-amber-300 dark:text-stone-950'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                lang === 'en'
                  ? 'bg-stone-900 text-stone-50 dark:bg-amber-300 dark:text-stone-950'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <div
            role="group"
            aria-label={copy.themeLabels.toggleAria}
            className="inline-flex items-center border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-0.5"
          >
            <button
              type="button"
              onClick={() => onToggleTheme('day')}
              aria-pressed={theme === 'day'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                theme === 'day'
                  ? 'bg-amber-700 text-white'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.themeLabels.day}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme('night')}
              aria-pressed={theme === 'night'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                theme === 'night'
                  ? 'bg-stone-100 text-stone-950'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.themeLabels.night}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
