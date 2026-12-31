import { useState } from 'react';
import { ArrowUpRight, BookOpen, Check } from 'lucide-react';
import {
  filterTreatments,
  TREATMENTS,
  UI_COPY,
  type TreatmentArticle,
  type TreatmentCategory,
} from '../data/editorialContent';
import { TREATMENT_IMAGES } from '../data/treatmentMedia';
import { buildWhatsAppUrl, type LanguageCode } from '../utils/jakartaTime';

interface TreatmentFeatureGridProps {
  lang: LanguageCode;
  onOpenArticle: (article: TreatmentArticle) => void;
}

const FILTER_ORDER: TreatmentCategory[] = [
  'all',
  'restorative',
  'heritage',
  'therapeutic',
  'sensory',
];

export function TreatmentFeatureGrid({
  lang,
  onOpenArticle,
}: TreatmentFeatureGridProps) {
  const [activeFilter, setActiveFilter] = useState<TreatmentCategory>('all');
  const copy = UI_COPY[lang];
  const section = copy.treatmentsSection;
  const visibleTreatments = filterTreatments(TREATMENTS, activeFilter);

  return (
    <section
      id="treatments"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-stone-300 dark:border-stone-800"
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-stone-200 dark:border-stone-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400 mb-2">
            {section.sectionKicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
            {section.sectionTitle}
          </h2>
          <p className="mt-3 text-base text-stone-700 dark:text-stone-300 leading-relaxed">
            {section.sectionIntro}
          </p>
        </div>

        <p className="text-xs text-stone-600 dark:text-stone-400 max-w-sm leading-relaxed">
          {section.noPricingNotice}
        </p>
      </div>

      {/* Interactive Category Tabs */}
      <div
        role="tablist"
        aria-label={section.sectionKicker}
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        {FILTER_ORDER.map((categoryKey) => {
          const isActive = activeFilter === categoryKey;
          return (
            <button
              key={categoryKey}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(categoryKey)}
              className={`px-4 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                isActive
                  ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-amber-300 dark:text-stone-950 dark:border-amber-300'
                  : 'bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:border-stone-800 dark:hover:border-stone-400'
              }`}
            >
              {section.filters[categoryKey]}
            </button>
          );
        })}
      </div>

      {/* Editorial Feature Articles Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {visibleTreatments.map((item) => {
          const waHref = buildWhatsAppUrl(item.whatsappMessage[lang]);
          const imageSrc = TREATMENT_IMAGES[item.id];
          return (
            <article
              key={item.id}
              data-testid={`treatment-card-${item.id}`}
              className="flex flex-col bg-white dark:bg-[#181715] border border-stone-200 dark:border-stone-800 p-5 sm:p-6"
            >
              {/* 4:3 Editorial Photograph */}
              <div className="relative aspect-[4/3] w-full bg-stone-200 dark:bg-stone-800 overflow-hidden border border-stone-200 dark:border-stone-800">
                <img
                  src={imageSrc}
                  alt={item.figureCaption[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="mt-2 text-xs font-serif italic text-stone-500 dark:text-stone-400">
                {item.figureCaption[lang]}
              </p>

              {/* Unboxed Metadata */}
              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
                <span className="font-semibold text-amber-800 dark:text-amber-400 uppercase tracking-wider">
                  {item.kicker[lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span>{item.readTime[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{item.therapistAvailability[lang]}</span>
              </div>

              <h3 className="mt-2.5 font-serif text-2xl sm:text-[1.75rem] font-semibold leading-snug text-stone-950 dark:text-stone-50 text-balance">
                {item.title[lang]}
              </h3>

              <p className="mt-1 text-sm font-medium text-stone-800 dark:text-stone-200 leading-snug">
                {item.headline[lang]}
              </p>

              {/* Long-Form Editorial Prose Preview */}
              <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3 text-[14.5px] leading-[1.7] text-stone-700 dark:text-stone-300">
                {item.longParagraphs[lang].slice(0, 2).map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              <ul className="mt-4 space-y-1.5 text-xs text-stone-600 dark:text-stone-400">
                {item.ritualNotes[lang].map((note, nIdx) => (
                  <li key={nIdx} className="flex items-start gap-2">
                    <Check
                      className="w-3.5 h-3.5 mt-0.5 text-amber-800 dark:text-amber-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold bg-stone-900 text-stone-50 dark:bg-amber-300 dark:text-stone-950 hover:bg-stone-800 dark:hover:bg-amber-200 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{copy.ctaBookThisTreatment}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenArticle(item)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:border-stone-900 dark:hover:border-stone-400 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.ctaReadFullArticle}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
