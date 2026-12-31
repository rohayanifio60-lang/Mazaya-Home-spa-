import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { MazayaLogo } from './MazayaLogo';
import type { LanguageCode } from '../utils/jakartaTime';
import { UI_COPY } from '../data/editorialContent';

interface SplashScreenProps {
  lang: LanguageCode;
  onComplete: () => void;
}

export function SplashScreen({ lang, onComplete }: SplashScreenProps) {
  const [fading, setFading] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1700);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2050);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      data-testid="splash-screen"
      aria-label={copy.brandName}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 bg-[#fbf9f5] dark:bg-[#111110] text-stone-900 dark:text-stone-100 transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="max-w-md w-full flex flex-col items-center text-center">
        <div className="mb-5 text-amber-900 dark:text-amber-300">
          <MazayaLogo className="w-20 h-20" />
        </div>

        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400 mb-2">
          {copy.splash.tagline}
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
          {copy.brandName}
        </h1>

        <p className="mt-3 text-sm text-stone-600 dark:text-stone-300 leading-relaxed max-w-sm">
          {copy.splash.subline}
        </p>

        <div className="w-48 h-[2px] bg-stone-200 dark:bg-stone-800 mt-6 overflow-hidden">
          <div className="h-full bg-amber-800 dark:bg-amber-400 w-full origin-left animate-[pulse_1.1s_ease-in-out_infinite]" />
        </div>

        {/* Customer Privacy & Discretion Notice during loading */}
        <div
          data-testid="splash-privacy-notice"
          className="mt-6 w-full border border-stone-200 dark:border-stone-800 bg-[#f4efe6] dark:bg-[#181715] px-4 py-3.5 text-left flex items-start gap-3"
        >
          <ShieldCheck
            className="w-5 h-5 mt-0.5 text-amber-800 dark:text-amber-400 shrink-0"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold text-stone-900 dark:text-stone-100">
              {copy.splash.privacyTitle}
            </p>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
              {copy.splash.privacyDescription}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="mt-6 px-5 py-2.5 text-xs font-medium tracking-wide border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-900 hover:text-white dark:hover:bg-stone-100 dark:hover:text-stone-950 transition-colors cursor-pointer min-h-[44px]"
        >
          {copy.splash.enterNow}
        </button>
      </div>
    </div>
  );
}
