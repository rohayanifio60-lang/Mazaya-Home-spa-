import { ArrowUpRight } from 'lucide-react';
import { UI_COPY } from '../data/editorialContent';
import { buildWhatsAppUrl, type LanguageCode } from '../utils/jakartaTime';

interface TopHeaderProps {
  lang: LanguageCode;
}

export function TopHeader({ lang }: TopHeaderProps) {
  const copy = UI_COPY[lang];
  const waHref = buildWhatsAppUrl(copy.generalWhatsAppMessage);

  return (
    <header className="sticky top-0 z-30 h-[52px] md:h-16 bg-[#fbf9f5]/95 dark:bg-[#111110]/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        <a
          href="#front-page"
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-950 dark:text-stone-50 whitespace-nowrap shrink-0"
        >
          {copy.brandName}
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-300"
        >
          <a
            href="#front-page"
            className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.home}
          </a>
          <a
            href="#treatments"
            className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.services}
          </a>
          <a
            href="#dispatch"
            className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.journal}
          </a>
          <a
            href="#standards"
            className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.standards}
          </a>
          <a
            href="#contact"
            className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.contact}
          </a>
        </nav>

        <div className="shrink-0">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-stone-900 text-stone-50 dark:bg-amber-300 dark:text-stone-950 hover:bg-stone-800 dark:hover:bg-amber-200 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <span>{copy.ctaBookWhatsApp}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
