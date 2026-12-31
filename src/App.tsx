import { useCallback, useEffect, useState } from 'react';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { EditionUtilityBar } from './components/EditionUtilityBar';
import { HeroBroadsheet } from './components/HeroBroadsheet';
import { InternationalDispatch } from './components/InternationalDispatch';
import {
  MobileBottomNav,
  type MobileNavTab,
} from './components/MobileBottomNav';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { SplashScreen } from './components/SplashScreen';
import { TopHeader } from './components/TopHeader';
import { TopSwipePhotoBar } from './components/TopSwipePhotoBar';
import { TreatmentFeatureGrid } from './components/TreatmentFeatureGrid';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { UI_COPY, type TreatmentArticle } from './data/editorialContent';
import {
  getJakartaTimeInfo,
  type LanguageCode,
  type ThemeMode,
} from './utils/jakartaTime';

function getInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem('mazaya_lang');
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access failures in restricted frames
  }
  return 'id';
}

function getThemeFromJakartaTime(date: Date = new Date()): ThemeMode {
  return getJakartaTimeInfo(date, 'id').isNightInJakarta ? 'night' : 'day';
}

function shouldSkipSplash(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(getInitialLanguage);
  const [now, setNow] = useState<Date>(() => new Date());
  const [manualTheme, setManualTheme] = useState<ThemeMode | null>(null);
  const [showSplash, setShowSplash] = useState<boolean>(() => !shouldSkipSplash());
  const [activeArticle, setActiveArticle] = useState<TreatmentArticle | null>(null);
  const [activeMobileTab, setActiveMobileTab] = useState<MobileNavTab>('front-page');

  const theme: ThemeMode = manualTheme ?? getThemeFromJakartaTime(now);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('mazaya_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const isDark = theme === 'night';
    document.documentElement.classList.toggle('dark', isDark);
  }, [theme]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sectionIds: MobileNavTab[] = [
      'front-page',
      'treatments',
      'dispatch',
      'contact',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveMobileTab(entry.target.id as MobileNavTab);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleCompleteSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  const jakartaTime = getJakartaTimeInfo(now, lang);
  const copy = UI_COPY[lang];

  return (
    <div className="min-h-screen bg-[#fbf9f5] dark:bg-[#111110] text-stone-900 dark:text-stone-100 transition-colors duration-200">
      {showSplash && (
        <SplashScreen lang={lang} onComplete={handleCompleteSplash} />
      )}

      <TopHeader lang={lang} />

      <main className="pb-24 md:pb-12">
        <EditionUtilityBar
          lang={lang}
          onChangeLang={setLang}
          theme={theme}
          onToggleTheme={(nextTheme) => setManualTheme(nextTheme)}
          jakartaTime={jakartaTime}
        />

        <TopSwipePhotoBar
          lang={lang}
          onSelectArticle={(article) => setActiveArticle(article)}
        />

        <HeroBroadsheet lang={lang} />

        <TreatmentFeatureGrid
          lang={lang}
          onOpenArticle={(article) => setActiveArticle(article)}
        />

        <InternationalDispatch lang={lang} jakartaTime={jakartaTime} />
      </main>

      <footer className="border-t border-stone-300 dark:border-stone-800 bg-[#f4efe6] dark:bg-[#171614] pb-24 md:pb-8 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
          <p className="font-medium text-stone-800 dark:text-stone-200">
            {copy.footer.copyright}
          </p>
          <p>{copy.footer.editionNote}</p>
        </div>
      </footer>

      <MobileBottomNav
        lang={lang}
        activeTab={activeMobileTab}
        onSelectTab={setActiveMobileTab}
      />

      <ScrollToTopButton lang={lang} />

      <WhatsAppFloatingButton lang={lang} />

      <ArticleReaderModal
        article={activeArticle}
        lang={lang}
        onClose={() => setActiveArticle(null)}
      />
    </div>
  );
}
