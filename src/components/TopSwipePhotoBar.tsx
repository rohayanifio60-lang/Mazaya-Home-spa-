import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  TREATMENTS,
  UI_COPY,
  type TreatmentArticle,
} from '../data/editorialContent';
import { TREATMENT_IMAGES } from '../data/treatmentMedia';
import {
  computeTargetScrollLeft,
  getNextSlideIndex,
  getPrevSlideIndex,
} from '../utils/galleryScroll';
import type { LanguageCode } from '../utils/jakartaTime';

interface TopSwipePhotoBarProps {
  lang: LanguageCode;
  onSelectArticle: (article: TreatmentArticle) => void;
}

const AUTO_SCROLL_INTERVAL_MS = 2000;

export function TopSwipePhotoBar({
  lang,
  onSelectArticle,
}: TopSwipePhotoBarProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const copy = UI_COPY[lang];

  const scrollToSlide = (targetIndex: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const slideWidth = firstCard ? firstCard.offsetWidth : 248;
    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = computeTargetScrollLeft(targetIndex, slideWidth, 12, maxScrollLeft);
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = getNextSlideIndex(prev, TREATMENTS.length);
        scrollToSlide(next);
        return next;
      });
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleManualStep = (direction: 'prev' | 'next') => {
    setActiveIndex((prev) => {
      const next =
        direction === 'prev'
          ? getPrevSlideIndex(prev, TREATMENTS.length)
          : getNextSlideIndex(prev, TREATMENTS.length);
      scrollToSlide(next);
      return next;
    });
  };

  return (
    <section
      aria-label={copy.topGallery.label}
      data-testid="top-swipe-gallery"
      data-active-index={activeIndex}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      className="border-b border-stone-200 dark:border-stone-800 bg-[#fbf9f5] dark:bg-[#141312]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4 mb-2.5">
          <div className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
            <span className="font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              {copy.topGallery.label}
            </span>
            <span aria-hidden="true">·</span>
            <span>{copy.topGallery.hint}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleManualStep('prev')}
              aria-label={copy.topGallery.prevAria}
              className="inline-flex items-center justify-center w-9 h-9 border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 hover:border-stone-900 dark:hover:border-amber-300 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleManualStep('next')}
              aria-label={copy.topGallery.nextAria}
              className="inline-flex items-center justify-center w-9 h-9 border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 hover:border-stone-900 dark:hover:border-amber-300 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory touch-pan-x scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TREATMENTS.map((item, idx) => {
            const imageSrc = TREATMENT_IMAGES[item.id];
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  onSelectArticle(item);
                }}
                data-testid={`top-gallery-item-${item.id}`}
                className={`group relative w-[196px] sm:w-[248px] shrink-0 snap-start overflow-hidden border bg-stone-200 dark:bg-stone-800 text-left cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 ${
                  isActive
                    ? 'border-amber-800 dark:border-amber-300 ring-1 ring-amber-800 dark:ring-amber-300'
                    : 'border-stone-200 dark:border-stone-800'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={imageSrc}
                    alt={item.title[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-2.5">
                  <p className="text-[11px] font-medium text-amber-200 truncate">
                    {item.therapistAvailability[lang]}
                  </p>
                  <p className="font-serif text-base font-semibold text-white leading-tight truncate">
                    {item.title[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
