import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { UI_COPY } from '../data/editorialContent';
import type { LanguageCode } from '../utils/jakartaTime';

interface ScrollToTopButtonProps {
  lang: LanguageCode;
}

export function ScrollToTopButton({ lang }: ScrollToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label={copy.scrollToTopLabel}
      title={copy.scrollToTopLabel}
      data-testid="scroll-to-top-btn"
      className="fixed right-4 md:right-6 bottom-[138px] md:bottom-24 z-40 inline-flex items-center justify-center w-11 h-11 rounded-full bg-stone-900 text-stone-50 dark:bg-amber-300 dark:text-stone-950 border border-stone-700/40 dark:border-amber-200 shadow-lg shadow-stone-950/20 hover:bg-stone-800 dark:hover:bg-amber-200 transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-amber-300"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
