import { ArrowUpRight, Clock, ShieldCheck, UserCheck } from 'lucide-react';
import { UI_COPY } from '../data/editorialContent';
import { HERO_IMAGE } from '../data/treatmentMedia';
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
  type LanguageCode,
} from '../utils/jakartaTime';

interface HeroBroadsheetProps {
  lang: LanguageCode;
}

export function HeroBroadsheet({ lang }: HeroBroadsheetProps) {
  const copy = UI_COPY[lang];
  const hero = copy.hero;
  const waHref = buildWhatsAppUrl(copy.generalWhatsAppMessage);

  return (
    <section
      id="front-page"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 border-b border-stone-300 dark:border-stone-800"
    >
      {/* Front-Page Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Lead Story Column */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400 mb-2">
              {hero.kicker}
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.08] tracking-tight text-stone-950 dark:text-stone-50 text-balance">
              {hero.headline}
            </h1>

            <p className="mt-3 text-base text-stone-700 dark:text-stone-300 leading-relaxed max-w-2xl">
              {hero.deck}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
              <span>{hero.byline}</span>
              <span aria-hidden="true">·</span>
              <span>{copy.onCallBadge}</span>
            </div>

            <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3 max-w-prose text-[15px] leading-[1.65] text-stone-800 dark:text-stone-200">
              {hero.leadParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="mt-4 py-3 border-y border-stone-200 dark:border-stone-800 font-serif italic text-lg sm:text-xl text-stone-800 dark:text-stone-100 leading-snug max-w-2xl">
              {hero.pullQuote}
            </blockquote>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-stone-950 text-stone-50 dark:bg-amber-300 dark:text-stone-950 hover:bg-stone-800 dark:hover:bg-amber-200 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>{copy.ctaBookThisTreatment}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#treatments"
              className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:border-stone-900 dark:hover:border-stone-400 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>{copy.nav.services}</span>
            </a>
          </div>
        </div>

        {/* Right Lead Visual Column */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] lg:max-h-[560px] bg-stone-200 dark:bg-stone-800 overflow-hidden border border-stone-200 dark:border-stone-800">
            <img
              src={HERO_IMAGE}
              alt={hero.figureCaption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-xs font-serif italic text-stone-600 dark:text-stone-400">
            {hero.figureCaption}
          </p>
        </div>
      </div>

      {/* Full-Width Operational Utility Strip */}
      <div className="mt-10 pt-5 border-t border-stone-200 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="flex items-start gap-2.5 text-stone-700 dark:text-stone-300">
          <Clock className="w-4 h-4 mt-0.5 text-amber-800 dark:text-amber-400 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold text-stone-900 dark:text-stone-100">
              {lang === 'id' ? 'Operasional 24 Jam' : 'Open 24 Hours'}
            </p>
            <p className="text-stone-600 dark:text-stone-400">
              {lang === 'id' ? 'Siap melayani panggilan siang & malam' : 'Ready for day & night outcall service'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 text-stone-700 dark:text-stone-300">
          <ShieldCheck className="w-4 h-4 mt-0.5 text-amber-800 dark:text-amber-400 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold text-stone-900 dark:text-stone-100">
              {lang === 'id' ? 'Khusus Panggilan Privat' : 'Exclusively On-Call'}
            </p>
            <p className="text-stone-600 dark:text-stone-400">
              {lang === 'id' ? 'Hotel, apartemen & rumah Jakarta' : 'Hotels, residences & private homes'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 text-stone-700 dark:text-stone-300">
          <UserCheck className="w-4 h-4 mt-0.5 text-amber-800 dark:text-amber-400 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold text-stone-900 dark:text-stone-100">
              {lang === 'id' ? 'Terapis Pria & Wanita' : 'Men & Women Therapists'}
            </p>
            <p className="text-stone-600 dark:text-stone-400">
              {lang === 'id' ? 'Profesional & ramah tamu asing' : 'Professional & bilingual hospitality'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 text-stone-700 dark:text-stone-300">
          <ArrowUpRight className="w-4 h-4 mt-0.5 text-amber-800 dark:text-amber-400 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold text-stone-900 dark:text-stone-100">
              WhatsApp {WHATSAPP_DISPLAY}
            </p>
            <p className="text-stone-600 dark:text-stone-400">
              {lang === 'id' ? 'Konsultasi langsung tanpa daftar harga' : 'Direct booking without rate-card clutter'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
